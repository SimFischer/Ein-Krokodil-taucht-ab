import { getState } from './state.js';

// Kleine, im Browser erzeugte Geräusche – keine Audiodateien nötig.
let ctx;
function audio() {
  if (!getState().sound) return null;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch { return null; }
}

function tone(freq, duration, { type = 'sine', volume = 0.18, delay = 0, slideTo } = {}) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(gain).connect(a.destination);
  osc.start(t);
  osc.stop(t + duration + 0.05);
}

function noise(duration, { volume = 0.25, from = 1800, to = 300, delay = 0 } = {}) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + delay;
  const buffer = a.createBuffer(1, Math.ceil(a.sampleRate * duration), a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = a.createBufferSource();
  src.buffer = buffer;
  const filter = a.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.exponentialRampToValueAtTime(to, t + duration);
  const gain = a.createGain();
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(a.destination);
  src.start(t);
}

export const sfx = {
  click: () => tone(260, 0.07, { type: 'square', volume: 0.06, slideTo: 180 }),
  drip: () => tone(1500, 0.12, { volume: 0.12, slideTo: 500 }),
  right: () => { tone(660, 0.14, { type: 'triangle' }); tone(990, 0.25, { type: 'triangle', delay: 0.12 }); },
  wrong: () => tone(170, 0.4, { type: 'sawtooth', volume: 0.09, slideTo: 110 }),
  valve: () => { tone(420, 0.3, { type: 'square', volume: 0.05, slideTo: 900 }); noise(0.5, { volume: 0.15, delay: 0.15 }); },
  crack: () => { noise(0.35, { volume: 0.4, from: 4000, to: 600 }); tone(70, 0.5, { type: 'triangle', volume: 0.25, slideTo: 40 }); },
  splash: () => noise(0.9, { volume: 0.35, from: 2500, to: 200 }),
  fire: () => { noise(1.4, { volume: 0.3, from: 900, to: 120 }); tone(90, 0.8, { volume: 0.12, slideTo: 60 }); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, { type: 'triangle', delay: i * 0.13 }))
};
