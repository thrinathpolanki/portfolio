// Web Audio synth: soft, low-passed noise bursts plus a short body "thock".
// Everything runs through one low-pass + compressor so nothing sounds harsh or too bright.
let ctx: AudioContext | null = null;
let out: AudioNode | null = null;
let noise: AudioBuffer | null = null;
let muted = false;
let level = 1; // per-call volume multiplier (used to play typing quieter in one place)

export const getMuted = () => {
  try { return localStorage.getItem("muted") === "1"; } catch { return false; }
};
export const setMuted = (m: boolean) => {
  muted = m;
  try { localStorage.setItem("muted", m ? "1" : "0"); } catch { /* storage unavailable */ }
};

function audio() {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4200;
    const comp = ctx.createDynamicsCompressor();
    lp.connect(comp);
    comp.connect(ctx.destination);
    out = lp;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// "running" once the browser lets this page play sound (it needs one click, tap or key press first).
export const audioState = (): string => audio()?.state ?? "none";

function hit(f: number, q: number, dur: number, vol: number, delay = 0, type: BiquadFilterType = "bandpass") {
  if (muted) return;
  const c = audio();
  if (!c || !out) return;
  if (!noise) {
    noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.25), c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + delay;
  const s = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise;
  flt.type = type;
  flt.frequency.value = f;
  flt.Q.value = q;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * level, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(flt).connect(g).connect(out);
  s.start(t, Math.random() * 0.15);
  s.stop(t + dur + 0.02);
}

function thump(freq: number, dur: number, vol: number, delay = 0) {
  if (muted) return;
  const c = audio();
  if (!c || !out) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 0.6, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol * level, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.02);
}

// Mouse click: a plastic "tk" (short resonant ring) with a soft body, then a lighter release.
export const click = () => {
  hit(1500, 5, 0.03, 0.2);
  hit(650, 0.8, 0.022, 0.12, 0, "lowpass");
  thump(130, 0.04, 0.08);
  hit(2100, 5, 0.02, 0.07, 0.075);
};

// Typing: quiet, low and rounded. Pitch and loudness vary a little on every key.
const keyRaw = (k = "") => {
  const r = Math.random();
  if (k === " ") {
    hit(900, 1, 0.07, 0.12);
    thump(95, 0.1, 0.12);
    hit(1500, 2, 0.025, 0.03, 0.09);
  } else if (k === "Enter" || k === "\n") {
    hit(800, 1, 0.08, 0.13);
    thump(80, 0.13, 0.15);
    hit(1400, 2, 0.025, 0.035, 0.1);
  } else {
    hit(1200 + r * 600, 1.3, 0.045, 0.09 + r * 0.03);
    thump(150 + r * 50, 0.06, 0.07);
    hit(2300, 3, 0.012, 0.02);
    hit(1800, 2, 0.02, 0.03, 0.075 + r * 0.02);
  }
};

export const key = (k = "", gain = 1) => {
  level = gain;
  keyRaw(k);
  level = 1;
};

export const pop = () => thump(280, 0.11, 0.045);
export const shut = () => thump(210, 0.1, 0.04);

// Paper page turn.
export const flip = () => {
  hit(1300, 0.9, 0.16, 0.09);
  hit(2400, 1.4, 0.07, 0.03, 0.05);
};

// Folder zoom whoosh: a soft band of noise that swells for ~0.12s and fades over ~0.3s.
export const whoosh = (opening = true) => {
  if (muted) return;
  const c = audio();
  if (!c || !out) return;
  if (!noise) {
    noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.25), c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise;
  s.loop = true;
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(opening ? 1500 : 2800, t);
  f.frequency.exponentialRampToValueAtTime(opening ? 2800 : 1500, t + 0.4);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.16 * level, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  s.connect(f).connect(g).connect(out);
  s.start(t);
  s.stop(t + 0.45);
};

// Dropdown chime: two quick sine notes, rising (G4 then D5) when something opens and falling when it closes.
const note = (f: number, delay: number) => {
  if (muted) return;
  const c = audio();
  if (!c || !out) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = "sine";
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.06 * level, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + 0.14);
};
export const dropdown = (open: boolean) => {
  const [a, b] = open ? [392, 587.33] : [587.33, 392];
  note(a, 0);
  note(b, 0.07);
};
