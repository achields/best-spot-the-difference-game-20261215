// scene-observatory.js — Scene 5 "The Astronomer's Library".
import { W, H, circle, ellipse, rect, rrect, poly, line, shadow, grain, vignette, lampGlow, rng } from './art.js';

const BOOK_COLS = ['#c62f3b', '#14666b', '#c49a4a', '#33566b', '#7d4fa3', '#2e7d4f', '#b6492f', '#e88ca0'];
function shelf(c, x, y, w, seed, leanAt = -1) {
  rect(c, x, y + 62, w, 8, '#5d431a');
  const r = rng(seed);
  let bx = x + 6, i = 0;
  while (bx < x + w - 16) {
    const bw = 11 + r() * 8, bh = 40 + r() * 18;
    const col = BOOK_COLS[Math.floor(r() * BOOK_COLS.length)];
    if (i === leanAt) {
      c.save(); c.translate(bx, y + 62); c.rotate(-0.32);
      rrect(c, 0, -bh, bw, bh, 2, col); rect(c, 2, -bh + 7, bw - 4, 3, '#ffd166');
      c.restore(); bx += bw + 13;
    } else {
      rrect(c, bx, y + 62 - bh, bw, bh, 2, col);
      rect(c, bx + 2, y + 69 - bh, bw - 4, 3, 'rgba(255,209,102,0.8)');
      rect(c, bx + 2, y + 52, bw - 4, 2, 'rgba(255,255,255,0.35)');
      bx += bw + 2.5;
    }
    i++;
  }
}
function bottle(c, x, y, col, s = 1) {
  rrect(c, x - 9 * s, y - 30 * s, 18 * s, 30 * s, 6 * s, col);
  rect(c, x - 4 * s, y - 40 * s, 8 * s, 12 * s, col);
  rect(c, x - 5 * s, y - 45 * s, 10 * s, 7 * s, '#c49a4a');
  rect(c, x - 6 * s, y - 26 * s, 4 * s, 20 * s, 'rgba(255,255,255,0.45)');
  circle(c, x + 3 * s, y - 12 * s, 2.4 * s, 'rgba(255,255,255,0.6)');
}

export const observatory = {
  id: 'observatory', name: "The Astronomer's Library", place: 'the tower study', time: 100,
  blurb: '8 differences · read the spines',
  diffs: [
    { id: 'star', x: 452, y: 78, r: 30, label: 'a bright star went out' },
    { id: 'book', x: 96, y: 150, r: 34, label: 'a book stopped leaning' },
    { id: 'globe', x: 330, y: 250, r: 34, label: 'the globe shows another ocean' },
    { id: 'bottle', x: 508, y: 238, r: 30, label: 'a potion changed colour' },
    { id: 'owl', x: 508, y: 96, r: 32, label: 'the owl blinked' },
    { id: 'rug', x: 280, y: 388, r: 36, label: 'the rug lost its moon' },
    { id: 'candle', x: 168, y: 306, r: 30, label: 'a candle burned out' },
    { id: 'chart', x: 252, y: 96, r: 34, label: 'the star chart lost a comet' },
  ],
  draw(c, twin) {
    rect(c, 0, 0, W, 330, '#3b3355');
    for (let i = 0; i < 6; i++) rect(c, 0, i * 56, W, 2, 'rgba(255,220,170,0.07)');
    rect(c, 0, 330, W, H - 330, '#4a3350');
    for (let i = 0; i < 9; i++) line(c, i * 70, 330, i * 70 - 30, H, '#3a2840', 3);
    // arched window onto the night
    c.save();
    c.beginPath();
    c.moveTo(392, 236); c.lineTo(392, 96); c.arc(452, 96, 60, Math.PI, 0); c.lineTo(512, 236); c.closePath();
    c.clip();
    const g = c.createLinearGradient(0, 30, 0, 236);
    g.addColorStop(0, '#101736'); g.addColorStop(1, '#2c2a55');
    c.fillStyle = g; c.fillRect(386, 30, 132, 212);
    const r = rng(7);
    for (let i = 0; i < 60; i++) circle(c, 392 + r() * 120, 40 + r() * 190, r() * 1.6 + 0.5, '#fff8dc');
    if (!twin.has('star')) {
      lampGlow(c, 452, 78, 34);
      poly(c, [[452, 58], [457, 73], [472, 78], [457, 83], [452, 98], [447, 83], [432, 78], [447, 73]], '#ffd166');
    }
    circle(c, 424, 188, 14, '#e8b06a');
    c.strokeStyle = '#c49a4a'; c.lineWidth = 4;
    c.beginPath(); c.ellipse(424, 188, 25, 7.5, -0.35, 0, Math.PI * 2); c.stroke();
    poly(c, [[392, 236], [440, 196], [486, 220], [512, 204], [512, 236]], '#1c1a38');
    c.restore();
    c.strokeStyle = '#8a6428'; c.lineWidth = 9;
    c.beginPath();
    c.moveTo(392, 236); c.lineTo(392, 96); c.arc(452, 96, 60, Math.PI, 0); c.lineTo(512, 236);
    c.stroke();
    line(c, 452, 38, 452, 236, '#8a6428', 5); line(c, 392, 150, 512, 150, '#8a6428', 5);
    rect(c, 384, 236, 136, 10, '#6b4a2b');
    // bookshelves, left wall (one book leans — or doesn't)
    rect(c, 18, 52, 196, 262, '#4a3350');
    rect(c, 18, 52, 196, 10, '#6b4a2b');
    shelf(c, 24, 66, 184, 31, twin.has('book') ? -1 : 4);
    shelf(c, 24, 140, 184, 47);
    shelf(c, 24, 214, 184, 59);
    rect(c, 18, 300, 196, 14, '#6b4a2b');
    // ladder
    line(c, 196, 330, 232, 96, '#8a5a33', 7); line(c, 228, 330, 262, 96, '#8a5a33', 7);
    for (let i = 0; i < 6; i++) line(c, 202 + i * 6, 296 - i * 36, 234 + i * 6, 296 - i * 36, '#a9763f', 5);
    // star chart on the wall
    rrect(c, 196, 56, 112, 84, 4, '#f3e5c3');
    c.strokeStyle = '#c49a4a'; c.lineWidth = 4; c.beginPath(); c.roundRect(196, 56, 112, 84, 4); c.stroke();
    const pts = [[216, 118], [236, 92], [256, 104], [276, 78], [294, 92]];
    c.strokeStyle = '#33566b'; c.lineWidth = 1.8; c.beginPath();
    pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke();
    for (const [px, py] of pts) circle(c, px, py, 3.4, '#c49a4a');
    circle(c, 252, 96, 22, 'rgba(51,86,107,0.0)');
    if (!twin.has('chart')) {
      circle(c, 226, 72, 5, '#7fd1c0');
      line(c, 222, 76, 206, 92, '#7fd1c0', 3); line(c, 228, 77, 216, 96, '#a8e0d4', 2);
    }
    rect(c, 216, 126, 72, 3, '#b9a888'); rect(c, 230, 132, 44, 3, '#b9a888');
    // owl on a perch above the window-side shelf
    rect(c, 476, 140, 64, 8, '#6b4a2b');
    ellipse(c, 508, 108, 21, 26, '#8a5a33');
    ellipse(c, 508, 116, 13, 17, '#e8cc8a');
    circle(c, 508, 84, 17, '#a9763f');
    poly(c, [[494, 74], [490, 60], [502, 68]], '#8a5a33');
    poly(c, [[522, 74], [526, 60], [514, 68]], '#8a5a33');
    circle(c, 501, 84, 8, '#fdf6e3'); circle(c, 515, 84, 8, '#fdf6e3');
    if (twin.has('owl')) {
      line(c, 495, 84, 507, 84, '#5d431a', 3); line(c, 509, 84, 521, 84, '#5d431a', 3);
    } else {
      circle(c, 501, 84, 3.6, '#22303c'); circle(c, 515, 84, 3.6, '#22303c');
    }
    poly(c, [[504, 92], [512, 92], [508, 98]], '#f2a03d');
    ellipse(c, 488, 108, 7, 17, '#7d4a2d', 0.25); ellipse(c, 528, 108, 7, 17, '#7d4a2d', -0.25);
    line(c, 500, 132, 500, 140, '#f2a03d', 3); line(c, 516, 132, 516, 140, '#f2a03d', 3);
    // desk with globe, telescope, candles, papers
    rect(c, 108, 322, 330, 16, '#6b4a2b'); rect(c, 108, 322, 330, 5, '#8a5a33');
    rect(c, 122, 338, 14, 52, '#54381f'); rect(c, 410, 338, 14, 52, '#54381f');
    shadow(c, 280, 398, 190, 13, 0.35);
    // globe
    line(c, 330, 322, 330, 292, '#8a6428', 6);
    ellipse(c, 330, 324, 30, 6, '#6b4a2b');
    circle(c, 330, 250, 40, twin.has('globe') ? '#2e7d8f' : '#3d8fa8');
    ellipse(c, 314, 232, 17, 12, '#69b364', -0.4);
    ellipse(c, 348, 262, 14, 10, '#5aa75e', 0.5);
    ellipse(c, 322, 272, 10, 7, '#7fbf6a', 0.2);
    if (twin.has('globe')) ellipse(c, 352, 228, 13, 9, '#69b364', 0.3);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(330, 250, 40, 13, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(330, 250, 14, 40, 0, 0, Math.PI * 2); c.stroke();
    circle(c, 316, 232, 9, 'rgba(255,255,255,0.35)');
    // telescope aimed at the window
    line(c, 408, 322, 392, 372, '#5d431a', 6); line(c, 408, 322, 428, 372, '#5d431a', 6);
    line(c, 408, 322, 408, 374, '#5d431a', 6);
    c.save(); c.translate(408, 308); c.rotate(-0.62);
    rrect(c, -14, -58, 28, 92, 9, '#c49a4a');
    rrect(c, -17, -66, 34, 16, 6, '#8a6428');
    rect(c, -14, -20, 28, 8, '#7d2a35'); rect(c, -14, 16, 28, 8, '#7d2a35');
    ellipse(c, 0, -64, 13, 5, '#a8d8e8');
    c.restore();
    // candles + open book + inkwell
    for (const [cx, chh, id] of [[152, 34, null], [168, 46, 'candle'], [184, 28, null]]) {
      rrect(c, cx - 6, 322 - chh, 12, chh, 3, '#fdf6e3');
      rect(c, cx - 6, 322 - chh, 12, 6, '#e8dcc0');
      if (!(id && twin.has(id))) {
        lampGlow(c, cx, 314 - chh, 30);
        ellipse(c, cx, 314 - chh, 4.5, 8, '#f2a03d');
        ellipse(c, cx, 316 - chh, 2.2, 4.5, '#ffe9b8');
      } else {
        ellipse(c, cx + 3, 310 - chh, 4, 7, 'rgba(200,200,215,0.55)');
      }
    }
    poly(c, [[216, 322], [258, 312], [258, 330], [216, 338]], '#fdf8ec');
    poly(c, [[300, 322], [258, 312], [258, 330], [300, 338]], '#f3e5c3');
    for (let i = 0; i < 3; i++) {
      line(c, 224, 322 + i * 5, 250, 318 + i * 5, '#b9a888', 2);
      line(c, 266, 318 + i * 5, 292, 322 + i * 5, '#b9a888', 2);
    }
    rrect(c, 118, 302, 18, 20, 4, '#22303c'); circle(c, 127, 302, 5, '#33566b');
    // potion shelf, right
    rect(c, 452, 262, 96, 8, '#6b4a2b');
    bottle(c, 472, 262, '#2e9e6a'); bottle(c, 508, 262, twin.has('bottle') ? '#c62f3b' : '#7d4fa3', 1.15);
    bottle(c, 538, 262, '#f2a03d', 0.85);
    // armchair + rug with a moon
    ellipse(c, 280, 392, 150, 24, '#7d2a35');
    ellipse(c, 280, 392, 128, 19, '#9a3a48');
    ellipse(c, 280, 392, 100, 14, '#7d2a35');
    if (!twin.has('rug')) {
      circle(c, 280, 390, 11, '#ffd166'); circle(c, 286, 386, 9, '#7d2a35');
      circle(c, 240, 394, 2.6, '#ffd166'); circle(c, 322, 394, 2.6, '#ffd166');
    }
    rrect(c, 452, 306, 76, 66, 16, '#5b3a63');
    rrect(c, 462, 288, 56, 44, 14, '#6b4a63');
    rrect(c, 446, 330, 22, 34, 10, '#6b4a63'); rrect(c, 512, 330, 22, 34, 10, '#6b4a63');
    rrect(c, 468, 344, 44, 20, 8, '#c49a4a');
    grain(c, 53, 200, 0, H, '#ffffff', 0.07);
    vignette(c);
  },
};
