# Schneidet aus bearbeiteten Gesamtkarten die veränderten Ausschnitte für die Erzählkarte aus.
#
# Aufruf (PowerShell):
#   .\tools\karten-teile.ps1 -Quelle "C:\Pfad\zu\den\Bildern"
#
# Im Quellordner liegen die bearbeiteten Gesamtbilder, benannt nach der Station:
#   loch.png, haus.jpg, rohre.webp, …  (png, jpg oder webp)
# Die Ausschnitte landen als PNG mit weichen Rändern in img/karte-teile/.
# Die Bereiche stehen in js/karte-teile.js.

param(
  [Parameter(Mandatory = $true)][string]$Quelle,
  [string]$Ziel = (Join-Path $PSScriptRoot '..\img\karte-teile'),
  [int]$Rand = 24
)

Add-Type -AssemblyName PresentationCore, WindowsBase
$ErrorActionPreference = 'Stop'

$teileJs = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '..\js\karte-teile.js')
$bereiche = @{}
foreach ($m in [regex]::Matches($teileJs, '(\w+):\s*\[(\d+),\s*(\d+),\s*(\d+),\s*(\d+)\]')) {
  $bereiche[$m.Groups[1].Value] = @([int]$m.Groups[2].Value, [int]$m.Groups[3].Value, [int]$m.Groups[4].Value, [int]$m.Groups[5].Value)
}
New-Item -ItemType Directory -Force $Ziel | Out-Null

function Read-Karte([string]$pfad) {
  $stream = [IO.File]::OpenRead($pfad)
  try {
    $dec = [Windows.Media.Imaging.BitmapDecoder]::Create($stream, [Windows.Media.Imaging.BitmapCreateOptions]::None, [Windows.Media.Imaging.BitmapCacheOption]::OnLoad)
    return $dec.Frames[0]
  } finally { $stream.Close() }
}

$dateien = Get-ChildItem $Quelle -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|webp)$' }
foreach ($datei in $dateien) {
  $id = $datei.BaseName.ToLower()
  if (-not $bereiche.ContainsKey($id)) { Write-Warning "$($datei.Name): keine Station mit dem Namen '$id' – übersprungen."; continue }
  $bild = Read-Karte $datei.FullName
  $verhaeltnis = $bild.PixelWidth / $bild.PixelHeight
  if ([Math]::Abs($verhaeltnis - 16 / 9) -gt 0.03) {
    Write-Warning "$($datei.Name): Das Bild ist $($bild.PixelWidth) x $($bild.PixelHeight) und nicht 16:9. Der Ausschnitt passt dann vermutlich nicht."
  }
  # Wie in der App (preserveAspectRatio slice): auf 1600 x 900 skalieren und mittig zuschneiden
  $s = [Math]::Max(1600 / $bild.PixelWidth, 900 / $bild.PixelHeight)
  $skaliert = New-Object Windows.Media.Imaging.TransformedBitmap($bild, (New-Object Windows.Media.ScaleTransform($s, $s)))
  $ox = [int][Math]::Round(($skaliert.PixelWidth - 1600) / 2)
  $oy = [int][Math]::Round(($skaliert.PixelHeight - 900) / 2)
  $b = $bereiche[$id]
  $rect = New-Object Windows.Int32Rect(($b[0] + $ox), ($b[1] + $oy), $b[2], $b[3])
  $ausschnitt = New-Object Windows.Media.Imaging.CroppedBitmap($skaliert, $rect)
  $bgra = New-Object Windows.Media.Imaging.FormatConvertedBitmap($ausschnitt, [Windows.Media.PixelFormats]::Bgra32, $null, 0)
  $w = $b[2]; $h = $b[3]; $stride = $w * 4
  $px = New-Object byte[] ($stride * $h)
  $bgra.CopyPixels($px, $stride, 0)
  # Weiche Ränder – aber nicht dort, wo der Bereich am Kartenrand liegt
  $links = if ($b[0] -le 0) { 1e9 } else { 0 }
  $oben = if ($b[1] -le 0) { 1e9 } else { 0 }
  $rechts = if ($b[0] + $w -ge 1600) { 1e9 } else { 0 }
  $unten = if ($b[1] + $h -ge 900) { 1e9 } else { 0 }
  for ($y = 0; $y -lt $h; $y++) {
    for ($x = 0; $x -lt $w; $x++) {
      $d = [Math]::Min([Math]::Min($x + $links, $w - 1 - $x + $rechts), [Math]::Min($y + $oben, $h - 1 - $y + $unten))
      if ($d -lt $Rand) {
        $t = $d / $Rand
        $px[($y * $stride) + ($x * 4) + 3] = [byte](255 * $t * $t * (3 - 2 * $t))
      }
    }
  }
  $fertig = [Windows.Media.Imaging.BitmapSource]::Create($w, $h, 96, 96, [Windows.Media.PixelFormats]::Bgra32, $null, $px, $stride)
  $enc = New-Object Windows.Media.Imaging.PngBitmapEncoder
  $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($fertig))
  $ausgabe = Join-Path $Ziel "$id.png"
  $fs = [IO.File]::Create($ausgabe); $enc.Save($fs); $fs.Close()
  Write-Host ("{0,-12} -> {1} ({2:N0} KB)" -f $id, $ausgabe, ((Get-Item $ausgabe).Length / 1KB))
}
