// scene-market.js — Scene 4 "Lantern Night Market" under a crescent moon.
import { W, H, skyGrad, circle, ellipse, rect, rrect, poly, line, shadow, grain, vignette, lampGlow, rng, text } from './art.js';

function lantern(c, x, y, s, col) {
  lampGlow(c, x, y, 44 * s);
  ellipse(c, x, y, 17 * s, 21 * s, col);
  ellipse(c, x, y, 10 * s, 20 * s, 'rgba(255,255,255,0.22)');
  ellipse(c, x, y, 4 * s, 19 * s, 'rgba(255,240,200,0.5)');
  rect(c, x - 8 * s, y - 25 * s, 16 * s, 6 * s, '#8a6428');
  rect(c, x - 8 * s, y + 19 * s, 16 * s, 6 * s, '#8a6428');
  line(c, x, y + 25 * s, x, y + 40 * s, '#e4572e', 3 * s);
  circle(c, x, y + 43 * s, 3.5 * s, '#ffd166');
}
function stall(c, x, y, w, awnA, awnB, sign, signCol) {
  shadow(c, x + w / 2, y + 158, w / 2 + 8, 11, 0.35);
  rect(c, x + 8, y + 44, w - 16, 108, '#4a3350');
  rect(c, x + 16, y + 58, w - 32, 66, '#6b4a63');
  rect(c, x, y + 118, w, 16, '#8a5a33'); rect(c, x, y + 118, w, 5, '#c08b4d');
  rect(c, x + 6, y + 134, 10, 26, '#54381f'); rect(c, x + w - 16, y + 134, 10, 26, '#54381f');
  for (let i = 0; i < 6; i++) {
    const sx = x - 8 + i * ((w + 16) / 6);
    poly(c, [[sx, y + 44], [sx + (w + 16) / 6, y + 44], [sx + (w + 16) / 6 - 8, y], [sx + 8, y]], i % 2 ? awnB : awnA);
    circle(c, sx + (w + 16) / 12, y + 44, (w + 16) / 12, i % 2 ? awnB : awnA);
  }
  rrect(c, x + w / 2 - 34, y + 52, 68, 26, 5, signCol);
  text(c, sign, x + w / 2, y + 66, 16, '#fff3c4');
}
function fruitPile(c, x, y, col, col2) {
  poly(c, [[x - 34, y], [x + 34, y], [x + 26, y + 20], [x - 26, y + 20]], '#a9763f');
  for (let i = 0; i < 4; i++) circle(c, x - 21 + i * 14, y - 4, 9, i % 2 ? col2 : col);
  for (let i = 0; i < 3; i++) circle(c, x - 14 + i * 14, y - 17, 9, i % 2 ? col : col2);
  circle(c, x, y - 29, 9, col);
  circle(c, x - 3, y - 32, 2.4, 'rgba(255,255,255,0.65)');
}

export const market = {
  id: 'market', name: 'Lantern Night Market', place: 'the old town lane', time: 105,
  blurb: '7 differences · follow the glow',
  diffs: [
    { id: 'moon', x: 492, y: 62, r: 32, label: 'the moon turned around' },
    { id: 'lantern', x: 280, y: 92, r: 32, label: 'a lantern changed colour' },
    { id: 'awning', x: 118, y: 196, r: 36, label: 'an awning swapped its stripes' },
    { id: 'fruit', x: 392, y: 330, r: 34, label: 'the oranges became plums' },
    { id: 'window', x: 75, y: 152, r: 30, label: 'a window went dark' },
    { id: 'sign', x: 392, y: 238, r: 32, label: 'the tea sign changed its word' },
    { id: 'cat', x: 168, y: 372, r: 32, label: 'the market cat opened its eyes' },
  ],
  draw(c, twin) {
    skyGrad(c, [[0, '#141c3a'], [0.55, '#2c2a55'], [0.72, '#5b3a63'], [0.73, '#3a2c44'], [1, '#241b30']]);
    const r = rng(99);
    for (let i = 0; i < 90; i++) {
      c.globalAlpha = 0.35 + r() * 0.65;
      circle(c, r() * W, r() * 210, r() * 1.7 + 0.6, '#fff8dc');
    }
    c.globalAlpha = 1;
    // crescent moon (the twin faces the other way)
    lampGlow(c, 492, 62, 78);
    circle(c, 492, 62, 27, '#fdeec9');
    circle(c, 492 + (twin.has('moon') ? -13 : 13), 54, 23, '#1d2347');
    // rooftops silhouette
    poly(c, [[0, 210], [0, 120], [52, 92], [104, 120], [104, 210]], '#232038');
    poly(c, [[420, 216], [420, 138], [486, 104], [560, 140], [560, 216]], '#201c33');
    for (const [wx, wy, lit] of [[28, 140, 1], [66, 140, 1], [28, 176, 1], [452, 158, 1], [500, 158, 1], [476, 190, 1]]) {
      const dark = wx === 66 && wy === 140 && twin.has('window');
      rrect(c, wx, wy, 18, 24, 3, dark ? '#141126' : '#ffd166');
      if (!dark) { line(c, wx + 9, wy, wx + 9, wy + 24, '#8a6428', 2); }
    }
    // strings of lanterns
    for (const [y0, sag] of [[58, 44], [118, 36]]) {
      c.strokeStyle = 'rgba(240,220,180,0.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-6, y0);
      c.quadraticCurveTo(W / 2, y0 + sag * 2, W + 6, y0 - 8); c.stroke();
    }
    const cols = ['#e4572e', '#ffd166', '#e88ca0', '#7fd1c0', '#f2a03d'];
    const row1 = [52, 128, 204, 280, 356, 432];
    row1.forEach((x, i) => {
      const y = 78 + Math.sin((x / W) * Math.PI) * 30;
      line(c, x, y - 34, x, y - 24, 'rgba(240,220,180,0.6)', 2);
      const col = x === 280 && twin.has('lantern') ? '#7d4fa3' : cols[i % cols.length];
      lantern(c, x, y, 0.92, col);
    });
    [96, 240, 384, 508].forEach((x, i) => {
      const y = 140 + Math.sin((x / W) * Math.PI) * 22;
      lantern(c, x, y, 0.68, cols[(i + 2) % cols.length]);
    });
    // cobbled lane
    rect(c, 0, 368, W, 52, '#332741');
    for (let i = 0; i < 30; i++) {
      ellipse(c, (i * 73) % 560 + 12, 380 + ((i * 29) % 34), 24, 7, 'rgba(255,220,170,0.10)');
    }
    ellipse(c, 280, 392, 190, 22, 'rgba(255,190,90,0.13)');
    // two stalls
    const swap = twin.has('awning');
    stall(c, 36, 176, 172, swap ? '#fdf6e3' : '#c62f3b', swap ? '#c62f3b' : '#fdf6e3', 'NOODLES', '#7d2a35');
    stall(c, 316, 176, 172, '#14666b', '#fdf6e3', twin.has('sign') ? 'COFFEE' : 'TEA · 茶', '#0d4a4e');
    // noodle stall goods: steamer baskets + bowls
    for (let i = 0; i < 3; i++) {
      ellipse(c, 84, 292 - i * 15, 30, 9, '#d9b96a');
      rect(c, 54, 284 - i * 15, 60, 10, '#c49a4a');
    }
    ellipse(c, 84, 248, 26, 8, '#e8cc8a');
    ellipse(c, 70, 232, 8, 13, 'rgba(255,255,255,0.5)');
    ellipse(c, 94, 226, 7, 11, 'rgba(255,255,255,0.4)');
    for (const bx of [148, 182]) {
      poly(c, [[bx - 17, 292], [bx + 17, 292], [bx + 10, 308], [bx - 10, 308]], '#fdf8ec');
      ellipse(c, bx, 292, 17, 5, '#f2a03d');
      line(c, bx + 4, 290, bx + 20, 268, '#8a5a33', 2.6);
      line(c, bx + 9, 291, bx + 26, 272, '#8a5a33', 2.6);
    }
    // tea stall goods: teapots + fruit
    for (const [tx, tc] of [[356, '#c62f3b'], [404, '#33566b']]) {
      ellipse(c, tx, 296, 19, 14, tc);
      poly(c, [[tx - 18, 292], [tx - 30, 284], [tx - 16, 300]], tc);
      circle(c, tx, 281, 5, '#ffd166');
    }
    fruitPile(c, 392, 330, twin.has('fruit') ? '#7d4fa3' : '#f28c28',
      twin.has('fruit') ? '#9a6bc0' : '#f7a94b');
    fruitPile(c, 128, 336, '#c62f3b', '#d63a47');
    fruitPile(c, 478, 336, '#8fc7a8', '#a8d8a0');
    // paper umbrella + crates between stalls
    line(c, 262, 372, 262, 268, '#8a5a33', 5);
    poly(c, [[196, 276], [328, 276], [262, 222]], '#e88ca0');
    poly(c, [[229, 276], [295, 276], [262, 222]], '#f2b8c6');
    for (let i = -2; i <= 2; i++) line(c, 262, 226, 262 + i * 31, 276, 'rgba(140,60,90,0.45)', 2);
    rrect(c, 226, 352, 40, 34, 3, '#a9763f'); line(c, 226, 352, 266, 386, '#7d5627', 3);
    rrect(c, 272, 362, 34, 26, 3, '#c08b4d');
    // sleeping cat on a cushion
    ellipse(c, 168, 388, 46, 13, '#7d2a35'); ellipse(c, 168, 383, 42, 12, '#9a3a48');
    ellipse(c, 168, 372, 38, 19, '#4a4a5e');
    circle(c, 136, 362, 17, '#55556e');
    poly(c, [[124, 352], [121, 336], [134, 346]], '#55556e');
    poly(c, [[146, 350], [150, 335], [154, 348]], '#55556e');
    if (twin.has('cat')) {
      circle(c, 130, 362, 3.4, '#ffd166'); circle(c, 143, 362, 3.4, '#ffd166');
      circle(c, 130, 362, 1.5, '#141126'); circle(c, 143, 362, 1.5, '#141126');
    } else {
      c.strokeStyle = '#22223a'; c.lineWidth = 2.4; c.lineCap = 'round';
      c.beginPath(); c.arc(130, 360, 4.5, 0.3, Math.PI - 0.3); c.stroke();
      c.beginPath(); c.arc(143, 360, 4.5, 0.3, Math.PI - 0.3); c.stroke();
    }
    poly(c, [[134, 368], [139, 368], [136, 372]], '#e88ca0');
    c.strokeStyle = '#4a4a5e'; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(202, 378); c.quadraticCurveTo(232, 384, 228, 360); c.stroke();
    line(c, 224, 368, 232, 366, '#8a8aa0', 4);
    grain(c, 41, 200, 0, H, '#ffffff', 0.08);
    vignette(c);
  },
};
