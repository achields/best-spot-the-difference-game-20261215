// art.js — painterly canvas primitives shared by every Twinlight scene.
// All art is drawn in code: gradients, soft shadows, grain and vignette.

export const W = 560, H = 420;

export function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function circle(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ellipse(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
export function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
export function rrect(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function shadow(c, x, y, rx, ry, a = 0.18) {
  ellipse(c, x, y, rx, ry, `rgba(20,30,40,${a})`);
}
// Deterministic pseudo-random so both twins share identical texture.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function grain(c, seed, n, y0, y1, col, a = 0.5) {
  const r = rng(seed);
  c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    c.globalAlpha = a * (0.3 + r() * 0.7);
    c.fillRect(r() * W, y0 + r() * (y1 - y0), 2.2, 2.2);
  }
  c.globalAlpha = 1;
}
export function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,20,30,0.22)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function cloud(c, x, y, s, col = 'rgba(255,255,255,0.92)') {
  ellipse(c, x, y, 42 * s, 15 * s, col);
  ellipse(c, x - 26 * s, y + 5 * s, 28 * s, 11 * s, col);
  ellipse(c, x + 28 * s, y + 5 * s, 30 * s, 12 * s, col);
  ellipse(c, x + 2 * s, y - 10 * s, 26 * s, 13 * s, col);
}
export function sun(c, x, y, r, core = '#ffd166', glow = 'rgba(255,190,80,0.35)') {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,190,80,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, Math.PI * 2); c.fill();
  circle(c, x, y, r, core); circle(c, x - r * 0.25, y - r * 0.25, r * 0.55, 'rgba(255,255,255,0.45)');
}
export function bird(c, x, y, s, col = '#33566b') {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 13 * s, y); c.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  c.stroke();
}
export function tree(c, x, y, s, leaf = '#2e7d4f', leaf2 = '#3f9e63') {
  poly(c, [[x - 5 * s, y], [x + 5 * s, y], [x + 2.5 * s, y - 44 * s], [x - 2.5 * s, y - 44 * s]], '#6b4a2b');
  circle(c, x, y - 66 * s, 30 * s, leaf);
  circle(c, x - 24 * s, y - 48 * s, 21 * s, leaf2);
  circle(c, x + 24 * s, y - 48 * s, 21 * s, leaf);
  circle(c, x - 8 * s, y - 78 * s, 17 * s, leaf2);
  circle(c, x + 12 * s, y - 60 * s, 5 * s, 'rgba(255,255,255,0.18)');
}
export function flower(c, x, y, petal, s = 1) {
  line(c, x, y, x, y - 12 * s, '#2e7d4f', 2 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(c, x + Math.cos(a) * 5 * s, y - 14 * s + Math.sin(a) * 5 * s, 4.2 * s, petal);
  }
  circle(c, x, y - 14 * s, 3.4 * s, '#ffd166');
}
export function lampGlow(c, x, y, r) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, 'rgba(255,214,130,0.55)'); g.addColorStop(1, 'rgba(255,214,130,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function text(c, str, x, y, size, col, font = 'Georgia', align = 'center', italic = false) {
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.font = `${italic ? 'italic ' : ''}bold ${size}px ${font}, serif`;
  c.fillText(str, x, y);
}
