// scene-reef.js — Scene 6 "The Sunken Garden" (coral reef finale).
import { W, H, skyGrad, circle, ellipse, rect, rrect, poly, line, shadow, grain, vignette, rng } from './art.js';

function fish(c, x, y, s, body, fin, flip = 1, stripe = null) {
  ellipse(c, x, y, 26 * s, 14 * s, body);
  poly(c, [[x - 22 * s * flip, y], [x - 40 * s * flip, y - 15 * s], [x - 40 * s * flip, y + 15 * s]], fin);
  poly(c, [[x - 2 * s, y - 12 * s], [x + 10 * s, y - 24 * s], [x + 14 * s, y - 10 * s]], fin);
  if (stripe) {
    c.save();
    c.beginPath(); c.ellipse(x, y, 26 * s, 14 * s, 0, 0, Math.PI * 2); c.clip();
    rect(c, x - 4 * s, y - 15 * s, 9 * s, 30 * s, stripe);
    rect(c, x + 11 * s, y - 15 * s, 6 * s, 30 * s, stripe);
    c.restore();
  }
  circle(c, x + 15 * s * flip, y - 3 * s, 3.4 * s, '#12303c');
  circle(c, x + 16 * s * flip, y - 4.4 * s, 1.2 * s, '#fff');
  ellipse(c, x + 2 * s, y + 5 * s, 9 * s, 5 * s, fin, 0.5 * flip);
}
function coralBranch(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, ang, len, wdt, depth) => {
    if (depth === 0 || len < 6) { circle(c, bx, by, wdt * 0.9, col); return; }
    const nx = bx + Math.sin(ang) * len, ny = by - Math.cos(ang) * len;
    c.lineWidth = wdt; c.beginPath(); c.moveTo(bx, by); c.lineTo(nx, ny); c.stroke();
    branch(nx, ny, ang - 0.45, len * 0.72, wdt * 0.72, depth - 1);
    branch(nx, ny, ang + 0.4, len * 0.76, wdt * 0.72, depth - 1);
  };
  branch(x, y, 0, 34 * s, 11 * s, 4);
}
function seaweed(c, x, y, hgt, col, sway = 12) {
  c.fillStyle = col; c.beginPath();
  c.moveTo(x - 7, y);
  c.quadraticCurveTo(x - 14, y - hgt * 0.5, x + sway, y - hgt);
  c.quadraticCurveTo(x + 14, y - hgt * 0.5, x + 7, y);
  c.closePath(); c.fill();
}
function bubbles(c, x, y, n, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const bx = x + (r() - 0.5) * 26, by = y - i * 26 - r() * 10, br = 3 + r() * 6;
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.stroke();
    circle(c, bx - br * 0.35, by - br * 0.35, br * 0.28, 'rgba(255,255,255,0.8)');
  }
}

export const reef = {
  id: 'reef', name: 'The Sunken Garden', place: 'below the harbor', time: 95,
  blurb: '8 differences · hold your breath',
  diffs: [
    { id: 'clown', x: 150, y: 118, r: 34, label: 'the clownfish lost a stripe' },
    { id: 'turtle', x: 398, y: 110, r: 38, label: 'the turtle gained a spot' },
    { id: 'pearl', x: 96, y: 344, r: 32, label: 'the clam lost its pearl' },
    { id: 'gem', x: 452, y: 348, r: 34, label: 'the chest gem changed colour' },
    { id: 'star', x: 268, y: 376, r: 32, label: 'the starfish changed colour' },
    { id: 'octo', x: 500, y: 220, r: 36, label: 'the octopus lost its spots' },
    { id: 'bubbles', x: 322, y: 196, r: 34, label: 'a stream of bubbles stopped' },
    { id: 'coral', x: 196, y: 318, r: 36, label: 'a coral branch changed colour' },
  ],
  draw(c, twin) {
    skyGrad(c, [[0, '#7fd8e8'], [0.35, '#3da8c8'], [0.75, '#1d6f96'], [1, '#144e70']]);
    // sun rays through water
    for (let i = 0; i < 5; i++) {
      poly(c, [[60 + i * 110, 0], [110 + i * 110, 0], [60 + i * 110, 300], [0 + i * 110, 300]],
        'rgba(255,255,230,0.10)');
    }
    ellipse(c, 280, 6, 320, 26, 'rgba(255,255,255,0.35)');
    // distant reef silhouettes + sand
    poly(c, [[0, 330], [70, 268], [150, 312], [230, 262], [330, 318], [430, 272], [560, 322], [560, 420], [0, 420]], '#1a5f82');
    ellipse(c, 280, 452, 360, 78, '#ecd9a8');
    ellipse(c, 120, 430, 200, 52, '#f4e4ba');
    for (let i = 0; i < 40; i++) {
      ellipse(c, (i * 67) % 540 + 8, 388 + ((i * 31) % 26), 9, 3, 'rgba(180,150,90,0.35)');
    }
    // fish school + clownfish + angelfish
    fish(c, 150, 118, 1.05, '#f28c28', '#e4572e', 1, twin.has('clown') ? null : '#fdf6e3');
    fish(c, 248, 76, 0.72, '#ffd166', '#f2a03d', 1, '#33566b');
    fish(c, 316, 128, 0.6, '#e88ca0', '#c65b7d', -1);
    fish(c, 96, 196, 0.66, '#7fd1c0', '#2e9e8a', 1, '#14666b');
    fish(c, 220, 168, 0.5, '#a8d8e8', '#5b9ec4', 1);
    const r = rng(5);
    for (let i = 0; i < 9; i++) fish(c, 60 + r() * 440, 40 + r() * 90, 0.3, 'rgba(20,80,110,0.55)', 'rgba(20,80,110,0.55)', 1);
    // turtle
    shadow(c, 398, 158, 66, 10, 0.18);
    ellipse(c, 352, 128, 22, 10, '#5aa75e', -0.6);
    ellipse(c, 446, 128, 22, 10, '#5aa75e', 0.6);
    ellipse(c, 366, 86, 18, 9, '#69b364', 0.7);
    ellipse(c, 398, 108, 58, 36, '#2e7d4f');
    ellipse(c, 398, 104, 48, 29, '#3f9e63');
    for (const [sx, sy, sr] of [[376, 94, 11], [406, 88, 10], [424, 110, 11], [388, 118, 10], [414, 126, 8]]) {
      poly(c, [[sx - sr, sy], [sx - sr / 2, sy - sr * 0.85], [sx + sr / 2, sy - sr * 0.85],
        [sx + sr, sy], [sx + sr / 2, sy + sr * 0.85], [sx - sr / 2, sy + sr * 0.85]], '#2e7d4f');
    }
    if (twin.has('turtle')) circle(c, 398, 104, 10, '#ffd166');
    circle(c, 462, 96, 15, '#69b364');
    circle(c, 468, 92, 3.2, '#12303c'); circle(c, 469, 90.6, 1.2, '#fff');
    c.strokeStyle = '#2e7d4f'; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath(); c.arc(466, 100, 6, 0.3, 1.9); c.stroke();
    ellipse(c, 452, 106, 6, 4, 'rgba(232,140,160,0.7)');
    if (!twin.has('bubbles')) bubbles(c, 322, 252, 4, 17);
    bubbles(c, 486, 78, 3, 29);
    // octopus on a rock
    poly(c, [[452, 300], [478, 252], [528, 246], [552, 300]], '#5b6b73');
    poly(c, [[470, 300], [492, 262], [530, 266], [544, 300]], '#6b7d85');
    for (let i = 0; i < 5; i++) {
      c.strokeStyle = '#c65b7d'; c.lineWidth = 13; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(472 + i * 14, 252);
      c.quadraticCurveTo(462 + i * 17, 282, 452 + i * 22 + (i % 2) * 12, 292);
      c.stroke();
    }
    ellipse(c, 500, 216, 34, 38, '#e88ca0');
    ellipse(c, 500, 204, 27, 28, '#f2a8bc');
    if (!twin.has('octo')) {
      circle(c, 482, 192, 6, '#c65b7d'); circle(c, 514, 184, 5, '#c65b7d');
      circle(c, 520, 210, 6.5, '#c65b7d'); circle(c, 488, 224, 4.5, '#c65b7d');
    }
    circle(c, 488, 216, 5.5, '#fff'); circle(c, 512, 216, 5.5, '#fff');
    circle(c, 488, 217, 3, '#12303c'); circle(c, 512, 217, 3, '#12303c');
    c.strokeStyle = '#a34a68'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.arc(500, 228, 8, 0.4, Math.PI - 0.4); c.stroke();
    ellipse(c, 474, 230, 7, 4.5, 'rgba(198,47,59,0.4)');
    ellipse(c, 526, 230, 7, 4.5, 'rgba(198,47,59,0.4)');
    // corals, seaweed, anemone
    coralBranch(c, 52, 386, 1.15, '#e4572e');
    coralBranch(c, 196, 372, 1.3, twin.has('coral') ? '#7d4fa3' : '#e88ca0');
    coralBranch(c, 356, 388, 0.95, '#f2a03d');
    seaweed(c, 140, 400, 110, '#2e9e6a', 16);
    seaweed(c, 162, 404, 84, '#3f9e63', -10);
    seaweed(c, 416, 398, 96, '#2e7d4f', 12);
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI / 2 + (i - 5) * 0.3;
      line(c, 292, 362, 292 + Math.cos(a) * 30, 362 + Math.sin(a) * 30, '#b48ce8', 6);
      circle(c, 292 + Math.cos(a) * 32, 362 + Math.sin(a) * 32, 4.5, '#d8bcf5');
    }
    ellipse(c, 292, 366, 22, 10, '#7d4fa3');
    fish(c, 292, 330, 0.42, '#f28c28', '#e4572e', 1, '#fdf6e3');
    // giant clam with (maybe) a pearl
    shadow(c, 96, 378, 52, 9, 0.22);
    ellipse(c, 96, 366, 48, 20, '#8a7bb8');
    c.save(); c.translate(52, 352); c.rotate(-0.5);
    ellipse(c, 44, 0, 48, 19, '#a894cc');
    for (let i = 0; i < 5; i++) line(c, 8 + i * 18, -14, 14 + i * 18, 12, 'rgba(90,70,140,0.5)', 3);
    c.restore();
    ellipse(c, 96, 356, 40, 15, '#f2d8e8');
    if (!twin.has('pearl')) {
      circle(c, 96, 344, 13, '#fdf8ff');
      circle(c, 91, 339, 4.5, 'rgba(255,255,255,0.95)');
      circle(c, 101, 350, 5, 'rgba(200,180,230,0.55)');
    }
    // starfish
    const starCol = twin.has('star') ? '#2e9e8a' : '#f28c28';
    c.save(); c.translate(268, 388); c.rotate(0.35);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ellipse(c, Math.cos(a) * 17, Math.sin(a) * 17, 17, 8.5, starCol, a);
    }
    circle(c, 0, 0, 12, starCol);
    for (let i = 0; i < 8; i++) circle(c, (i % 3 - 1) * 11, (Math.floor(i / 3) - 1) * 10, 2.2, 'rgba(255,255,255,0.75)');
    c.restore();
    // treasure chest
    shadow(c, 452, 392, 58, 10, 0.25);
    rrect(c, 404, 344, 96, 46, 6, '#7d4a2d');
    for (let i = 0; i < 3; i++) line(c, 404, 358 + i * 13, 500, 358 + i * 13, '#5d3a20', 3);
    c.save(); c.translate(404, 344); c.rotate(-0.42);
    rrect(c, 0, -30, 96, 32, 14, '#8a5a33');
    rect(c, 12, -30, 10, 32, '#c49a4a'); rect(c, 74, -30, 10, 32, '#c49a4a');
    c.restore();
    ellipse(c, 452, 342, 44, 13, '#ffd166');
    for (let i = 0; i < 9; i++) circle(c, 418 + i * 9, 338 - (i % 3) * 4, 6, i % 2 ? '#f2c14e' : '#ffe08a');
    const gem = twin.has('gem') ? '#2e9e6a' : '#c62f3b';
    poly(c, [[452, 322], [464, 336], [452, 352], [440, 336]], gem);
    poly(c, [[452, 322], [458, 336], [452, 352], [446, 336]], 'rgba(255,255,255,0.4)');
    rect(c, 444, 352, 16, 20, '#c49a4a'); circle(c, 452, 360, 4, '#5d431a');
    rect(c, 414, 344, 10, 46, '#c49a4a'); rect(c, 480, 344, 10, 46, '#c49a4a');
    // shells on the sand
    for (const [sx, sy, sc] of [[180, 402, '#f2d8e8'], [330, 406, '#fde8d0'], [540, 398, '#e8cc8a']]) {
      ellipse(c, sx, sy, 15, 10, sc);
      for (let i = -2; i <= 2; i++) line(c, sx, sy + 8, sx + i * 6, sy - 8, 'rgba(160,120,90,0.6)', 2);
    }
    grain(c, 61, 260, 0, H, '#ffffff', 0.10);
    vignette(c);
  },
};
