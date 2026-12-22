# Erzählkarte: Schneidet aus bearbeiteten Gesamtkarten die veränderten Stellen aus.
#
# Aufruf (PowerShell, im App-Ordner):
#   .\tools\karten-teile.ps1 -Quelle "C:\Pfad\zu\den\Bearbeitungen"
#
# Im Quellordner liegen die bearbeiteten Gesamtbilder, benannt nach der Station:
#   loch.png, haus.jpg, rohre.webp, …  (png, jpg oder webp)
# Das Skript vergleicht jedes Bild mit dem Grundbild (img/karte.jpg), findet selbst,
# was sich verändert hat, und schneidet nur diese Stellen mit weichem Rand aus.
# Ergebnis: img/karte-teile/<id>.png und die Bereiche in js/karte-teile.js.

param(
  [Parameter(Mandatory = $true)][string]$Quelle,
  [string]$Grundbild = '',
  [int]$Schwelle = 75,      # ab welcher Farbabweichung (Summe R+G+B) ein Pixel als verändert gilt
  [int]$Rand = 18,          # so viele Pixel rund um jede Veränderung kommen mit dazu
  [int]$Weich = 10          # Breite des weichen Übergangs
)

$ErrorActionPreference = 'Stop'
$app = Split-Path $PSScriptRoot
if (-not $Grundbild) {
  $Grundbild = @('jpg', 'png') | ForEach-Object { Join-Path $app "img\karte.$_" } | Where-Object { Test-Path $_ } | Select-Object -First 1
  if (-not $Grundbild) { throw 'Kein Grundbild img/karte.jpg oder img/karte.png gefunden.' }
}
$ziel = Join-Path $app 'img\karte-teile'
New-Item -ItemType Directory -Force $ziel | Out-Null

Add-Type -AssemblyName PresentationCore, WindowsBase
Add-Type -ReferencedAssemblies PresentationCore, WindowsBase, System.Xaml -TypeDefinition @'
using System;
using System.IO;
using System.Windows.Media;
using System.Windows.Media.Imaging;

public static class KartenTeile3 {
  public static byte[] Lade(string pfad, int w, int h, out int bw, out int bh) {
    BitmapSource b;
    using (var fs = File.OpenRead(pfad)) {
      b = BitmapDecoder.Create(fs, BitmapCreateOptions.None, BitmapCacheOption.OnLoad).Frames[0];
    }
    if (w > 0 && (b.PixelWidth != w || b.PixelHeight != h))
      b = new TransformedBitmap(b, new ScaleTransform((double)w / b.PixelWidth, (double)h / b.PixelHeight));
    var c = new FormatConvertedBitmap(b, PixelFormats.Bgra32, null, 0);
    bw = c.PixelWidth; bh = c.PixelHeight;
    var px = new byte[bw * bh * 4];
    c.CopyPixels(px, bw * 4, 0);
    return px;
  }

  static double[] Integral(float[] a, int w, int h) {
    var s = new double[(w + 1) * (h + 1)];
    for (int y = 0; y < h; y++) {
      double row = 0;
      for (int x = 0; x < w; x++) {
        row += a[y * w + x];
        s[(y + 1) * (w + 1) + x + 1] = s[y * (w + 1) + x + 1] + row;
      }
    }
    return s;
  }

  static float[] BoxMittel(float[] a, int w, int h, int r) {
    var s = Integral(a, w, h);
    var o = new float[w * h];
    for (int y = 0; y < h; y++) {
      int y0 = Math.Max(0, y - r), y1 = Math.Min(h, y + r + 1);
      for (int x = 0; x < w; x++) {
        int x0 = Math.Max(0, x - r), x1 = Math.Min(w, x + r + 1);
        double sum = s[y1 * (w + 1) + x1] - s[y0 * (w + 1) + x1] - s[y1 * (w + 1) + x0] + s[y0 * (w + 1) + x0];
        o[y * w + x] = (float)(sum / ((x1 - x0) * (y1 - y0)));
      }
    }
    return o;
  }

  // Liefert den Ausschnitt (BGRA mit Alpha) und den Rahmen [x, y, w, h] in Pixeln; null, wenn nichts verändert ist.
  public static byte[] Ausschnitt(byte[] grund, byte[] bild, int w, int h, int schwelle, int rand, int weich, out int[] box) {
    box = null;
    // Beide Bilder leicht weichzeichnen, damit nachgezeichnete Linien und Rauschen nicht als Veränderung zählen
    int glatt = Math.Max(2, w / 600);
    var m = new float[w * h];
    for (int k = 0; k < 3; k++) {
      var ga = new float[w * h]; var ba = new float[w * h];
      for (int i = 0; i < w * h; i++) { ga[i] = grund[i * 4 + k]; ba[i] = bild[i * 4 + k]; }
      ga = BoxMittel(ga, w, h, glatt); ba = BoxMittel(ba, w, h, glatt);
      for (int i = 0; i < w * h; i++) m[i] += Math.Abs(ga[i] - ba[i]);
    }
    for (int i = 0; i < w * h; i++) m[i] = m[i] > schwelle ? 1f : 0f;
    // Einzelne Störstellen entfernen: im Umfeld müssen mindestens 40 % verändert sein
    var dicht = BoxMittel(m, w, h, glatt * 2);
    for (int i = 0; i < w * h; i++) m[i] = (m[i] > 0 && dicht[i] >= 0.4f) ? 1f : 0f;
    // Rand dazunehmen (Ausdehnen) und weich machen
    var aus = BoxMittel(m, w, h, rand);
    for (int i = 0; i < w * h; i++) aus[i] = aus[i] > 0.0001f ? 1f : 0f;
    // Nur die Hauptveränderung behalten: kleine Nebenstellen (unter 12 % der größten) fallen weg
    var label = new int[w * h]; var groesse = new System.Collections.Generic.List<int> { 0 };
    var stapel = new System.Collections.Generic.Stack<int>();
    for (int i = 0; i < w * h; i++) {
      if (aus[i] == 0f || label[i] != 0) continue;
      int nr = groesse.Count, n = 0; label[i] = nr; stapel.Push(i);
      while (stapel.Count > 0) {
        int j = stapel.Pop(); n++; int x = j % w, y = j / w;
        if (x > 0 && aus[j - 1] != 0f && label[j - 1] == 0) { label[j - 1] = nr; stapel.Push(j - 1); }
        if (x < w - 1 && aus[j + 1] != 0f && label[j + 1] == 0) { label[j + 1] = nr; stapel.Push(j + 1); }
        if (y > 0 && aus[j - w] != 0f && label[j - w] == 0) { label[j - w] = nr; stapel.Push(j - w); }
        if (y < h - 1 && aus[j + w] != 0f && label[j + w] == 0) { label[j + w] = nr; stapel.Push(j + w); }
      }
      groesse.Add(n);
    }
    int groesste = 0; foreach (int g in groesse) groesste = Math.Max(groesste, g);
    for (int i = 0; i < w * h; i++) if (label[i] != 0 && groesse[label[i]] < groesste * 0.12) aus[i] = 0f;
    var alpha = BoxMittel(BoxMittel(aus, w, h, weich), w, h, weich);
    int minx = w, miny = h, maxx = -1, maxy = -1;
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
      if (alpha[y * w + x] > 0.02f) {
        if (x < minx) minx = x; if (x > maxx) maxx = x;
        if (y < miny) miny = y; if (y > maxy) maxy = y;
      }
    }
    if (maxx < 0) return null;
    int bw = maxx - minx + 1, bh = maxy - miny + 1;
    var o = new byte[bw * bh * 4];
    for (int y = 0; y < bh; y++) for (int x = 0; x < bw; x++) {
      int si = (y + miny) * w + x + minx, di = (y * bw + x) * 4;
      o[di] = bild[si * 4]; o[di + 1] = bild[si * 4 + 1]; o[di + 2] = bild[si * 4 + 2];
      float t = Math.Min(1f, alpha[si]);
      if (t < 0.02f) t = 0f;
      o[di + 3] = (byte)(255 * t * t * (3 - 2 * t));
    }
    box = new int[] { minx, miny, bw, bh };
    return o;
  }

  public static void SpeicherePng(string pfad, byte[] px, int w, int h) {
    var b = BitmapSource.Create(w, h, 96, 96, PixelFormats.Bgra32, null, px, w * 4);
    var enc = new PngBitmapEncoder();
    enc.Frames.Add(BitmapFrame.Create(b));
    using (var fs = File.Create(pfad)) enc.Save(fs);
  }
}
'@

$gw = 0; $gh = 0
$grund = [KartenTeile3]::Lade($Grundbild, 0, 0, [ref]$gw, [ref]$gh)
$faktor = $gw / 1600
Write-Host "Grundbild: $Grundbild ($gw x $gh)"

# Vorhandene Bereiche behalten (nur für Stationen, deren Bild es gibt), neue ergänzen
$jsPfad = Join-Path $app 'js\karte-teile.js'
$bereiche = [ordered]@{}
if (Test-Path $jsPfad) {
  foreach ($m in [regex]::Matches((Get-Content -Raw -Encoding UTF8 $jsPfad), '(\w+):\s*\[([\d.]+),\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\]')) {
    if (Test-Path (Join-Path $ziel "$($m.Groups[1].Value).png")) {
      $bereiche[$m.Groups[1].Value] = "[$($m.Groups[2].Value), $($m.Groups[3].Value), $($m.Groups[4].Value), $($m.Groups[5].Value)]"
    }
  }
}

$dateien = Get-ChildItem $Quelle -File | Where-Object { $_.Extension -match '^\.(png|jpe?g|webp)$' } | Sort-Object Name
foreach ($datei in $dateien) {
  $id = $datei.BaseName.ToLower()
  if ($id -notmatch '^[a-z]+$') { Write-Warning "$($datei.Name): Name muss eine Stations-ID sein (z. B. loch.png) – übersprungen."; continue }
  $bw = 0; $bh = 0
  $bild = [KartenTeile3]::Lade($datei.FullName, $gw, $gh, [ref]$bw, [ref]$bh)
  $box = $null
  $px = [KartenTeile3]::Ausschnitt($grund, $bild, $gw, $gh, $Schwelle, $Rand, $Weich, [ref]$box)
  if ($null -eq $px) { Write-Warning "$($datei.Name): keine Veränderung gegenüber dem Grundbild gefunden – übersprungen."; continue }
  $ausgabe = Join-Path $ziel "$id.png"
  [KartenTeile3]::SpeicherePng($ausgabe, $px, $box[2], $box[3])
  $r = $box | ForEach-Object { [Math]::Round($_ / $faktor, 1).ToString([Globalization.CultureInfo]::InvariantCulture) }
  $bereiche[$id] = "[$($r -join ', ')]"
  Write-Host ("{0,-12} Bereich {1}  ({2:N0} KB)" -f $id, $bereiche[$id], ((Get-Item $ausgabe).Length / 1KB))
}

$zeilen = ($bereiche.Keys | ForEach-Object { "  ${_}: $($bereiche[$_])" }) -join ",`n"
$js = @"
// Erzählkarte: Bereiche der Karte (in Kartenkoordinaten 1600 × 900), an denen sich etwas verändert,
// sobald die Station freigeschaltet ist. [x, y, breite, höhe]
// Wird von tools/karten-teile.ps1 automatisch geschrieben (siehe BILD-PROMPTS.md, Abschnitt 7).
// Die Bilder dazu liegen in img/karte-teile/<id>.png.
export const TEILE = {
$zeilen
};
"@
[IO.File]::WriteAllText($jsPfad, $js + "`n", (New-Object Text.UTF8Encoding $false))
Write-Host "Bereiche gespeichert in js/karte-teile.js"
