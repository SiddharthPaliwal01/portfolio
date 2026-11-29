// "siddharth.fm": a tiny lofi beat synthesised live with the Web Audio API.
// No audio files, so nothing to license or download. Only starts after a click (browsers require that).

const BPM = 74;
const EIGHTH = 60 / BPM / 2;
// Fmaj7 → Em7 → Dm7 → Cmaj7, one bar each (MIDI note numbers)
const CHORDS = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 60],
  [48, 52, 55, 59],
];
const BASS = [41, 40, 38, 36];
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let noise: AudioBuffer | null = null;
let wobble: GainNode | null = null;
let timer = 0;
let next = 0;
let step = 0;

export const isRadioOn = () => ctx !== null;

export function startRadio() {
  if (ctx) return;
  ctx = new AudioContext();

  // Everything goes through a warm low-pass filter: that muffled sound is most of the "lofi".
  out = ctx.createGain();
  out.gain.value = 0;
  const warm = ctx.createBiquadFilter();
  warm.type = "lowpass";
  warm.frequency.value = 2000;
  out.connect(warm).connect(ctx.destination);
  out.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2);

  // Tape wobble: a slow wave that bends every note's pitch by a few cents.
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.45;
  wobble = ctx.createGain();
  wobble.gain.value = 7;
  lfo.connect(wobble);
  lfo.start();

  noise = makeNoise(ctx);
  startCrackle(ctx, out);

  next = ctx.currentTime + 0.15;
  step = 0;
  timer = window.setInterval(schedule, 60);
}

export function stopRadio() {
  if (!ctx || !out) return;
  const c = ctx;
  window.clearInterval(timer);
  out.gain.cancelScheduledValues(c.currentTime);
  out.gain.setValueAtTime(out.gain.value, c.currentTime);
  out.gain.linearRampToValueAtTime(0, c.currentTime + 0.5);
  window.setTimeout(() => c.close(), 600);
  ctx = out = noise = wobble = null;
}

// Look-ahead scheduler: queue the next ~0.3s of notes on the audio clock so timing stays tight.
function schedule() {
  if (!ctx) return;
  while (next < ctx.currentTime + 0.3) {
    const swing = step % 2 === 1 ? EIGHTH * 0.18 : 0;
    playStep(step, next + swing);
    next += EIGHTH;
    step = (step + 1) % 32; // 4 bars of 8 eighths
  }
}

function playStep(s: number, t: number) {
  const bar = Math.floor(s / 8);
  const e = s % 8;
  if (e === 0) CHORDS[bar].forEach((n, i) => keys(hz(n), t + i * 0.012, EIGHTH * 7.5));
  if (e === 0 || e === 3) bass(hz(BASS[bar]), t, EIGHTH * 2.5);
  if (e === 0 || e === 5) kick(t);
  if (e === 2 || e === 6) snare(t);
  hat(t, e % 2 === 0 ? 0.045 : 0.025);
}

function keys(f: number, t: number, dur: number) {
  if (!ctx || !out) return;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.06, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.025, t + 0.6);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(out);
  for (const [type, detune] of [["triangle", -4], ["sine", 5]] as const) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.detune.value = detune;
    wobble?.connect(o.detune);
    o.connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
}

function bass(f: number, t: number, dur: number) {
  if (!ctx || !out) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function kick(t: number) {
  if (!ctx || !out) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(0.55, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.4);
}

function noiseHit(t: number, filterType: BiquadFilterType, freq: number, level: number, decay: number) {
  if (!ctx || !out || !noise) return;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const f = ctx.createBiquadFilter();
  f.type = filterType;
  f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(level, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random());
  src.stop(t + decay + 0.05);
}

const snare = (t: number) => noiseHit(t, "bandpass", 1800, 0.22, 0.18);
const hat = (t: number, level: number) => noiseHit(t, "highpass", 7000, level, 0.05);

function makeNoise(c: AudioContext) {
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

// Vinyl crackle: mostly silence with random little pops, looped.
function startCrackle(c: AudioContext, dest: AudioNode) {
  const buf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 0.9 : (Math.random() * 2 - 1) * 0.004;
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const g = c.createGain();
  g.gain.value = 0.35;
  src.connect(g).connect(dest);
  src.start();
}
