// Synthesized sound only: chimes, a soft thud, a hint shimmer, a win arpeggio.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  const t = ac.currentTime + at;
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function playFind(combo = 1) {
  const base = 523.25 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  tone(base, 0, 0.35, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.14);
  tone(base * 2, 0.14, 0.5, 'triangle', 0.1);
}
export function playMiss() {
  tone(150, 0, 0.22, 'triangle', 0.14);
  tone(110, 0.05, 0.26, 'sine', 0.12);
}
export function playHint() {
  [880, 1174.66, 1567.98].forEach((f, i) => tone(f, i * 0.09, 0.5, 'sine', 0.08));
}
export function playTick() { tone(1046.5, 0, 0.08, 'square', 0.035); }
export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.13, 0.7, 'triangle', 0.15));
}
export function playLose() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.6, 'sine', 0.12));
}
export function playClick() { tone(660, 0, 0.09, 'triangle', 0.07); }
