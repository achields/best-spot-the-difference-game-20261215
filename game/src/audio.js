// audio.js — tiny WebAudio synth: chimes, thuds, fanfares, soft gallery ambience.
let ctx = null, master = null, muted = false, ambTimer = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
  startAmbience();
}
export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.5;
  return muted;
}
export function isMuted() { return muted; }

function tone(freq, t0, dur, type = 'sine', vol = 0.22, slideTo = null) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
const now = () => (ctx ? ctx.currentTime : 0);

// A found difference: bright two-note chime, higher with each streak step.
export function sfxFound(streak = 0) {
  const t = now(), base = 660 * Math.pow(2, Math.min(streak, 8) / 12);
  tone(base, t, 0.22, 'sine', 0.26);
  tone(base * 1.5, t + 0.07, 0.34, 'sine', 0.24);
  tone(base * 2, t + 0.14, 0.3, 'triangle', 0.12);
}
// A misclick: soft wooden thud.
export function sfxMiss() {
  const t = now();
  tone(150, t, 0.18, 'triangle', 0.3, 90);
  tone(75, t, 0.22, 'sine', 0.26, 55);
}
// Hint: a questioning little arpeggio.
export function sfxHint() {
  const t = now();
  [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.09, 0.26, 'triangle', 0.16));
}
// Clock warning tick in the last ten seconds.
export function sfxTick() { tone(980, now(), 0.07, 'square', 0.05); }
// Scene complete fanfare.
export function sfxWin() {
  const t = now();
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    tone(f, t + i * 0.13, 0.42, 'triangle', 0.22));
  tone(1319, t + 0.82, 0.7, 'sine', 0.2);
}
// Time up: gentle descending line.
export function sfxLose() {
  const t = now();
  [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.2, 0.4, 'triangle', 0.2));
}
// UI click.
export function sfxClick() { tone(720, now(), 0.08, 'triangle', 0.1); }

// Very quiet plucked-pentatonic ambience, like a music box in the next room.
function startAmbience() {
  const notes = [262, 294, 330, 392, 440, 523];
  let step = 0;
  const pluck = () => {
    if (!muted && ctx && ctx.state === 'running') {
      const f = notes[(step * 2 + (step % 3)) % notes.length];
      tone(f, now(), 1.6, 'sine', 0.035);
      tone(f * 2, now(), 0.9, 'sine', 0.012);
    }
    step++;
    ambTimer = setTimeout(pluck, 2100 + (step % 4) * 450);
  };
  ambTimer = setTimeout(pluck, 1200);
}
export function stopAmbience() { if (ambTimer) clearTimeout(ambTimer); }
