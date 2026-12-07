// audio.js — tiny WebAudio chirps, no files, started on first click.
let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
}

function tone(freq, start, dur, type = 'sine', vol = 1) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playSound(name) {
  if (!ctx) return;
  if (name === 'pop') tone(660, 0, 0.12, 'triangle');
  else if (name === 'stamp') { tone(180, 0, 0.16, 'square', 0.7); tone(880, 0.1, 0.22, 'triangle'); }
  else if (name === 'chime') { tone(784, 0, 0.25); tone(988, 0.12, 0.3); tone(1175, 0.24, 0.4); }
  else if (name === 'talk') tone(520 + Math.random() * 160, 0, 0.07, 'triangle', 0.5);
  else if (name === 'travel') { tone(392, 0, 0.3, 'sine'); tone(587, 0.16, 0.35, 'sine'); }
  else if (name === 'fanfare') {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.42, 'triangle'));
  }
}
