// scene-bakery.js — Scene 2 "The Corner Bakery": shelves, cakes and a cat.
import { W, H, circle, ellipse, rect, rrect, poly, line, shadow, grain, vignette, lampGlow, text } from './art.js';

function jar(c, x, y, col, lid) {
  rrect(c, x - 13, y - 34, 26, 34, 6, 'rgba(220,240,245,0.75)');
  rrect(c, x - 10, y - 24, 20, 21, 4, col);
  rect(c, x - 14, y - 40, 28, 8, lid);
  rect(c, x - 8, y - 30, 4, 22, 'rgba(255,255,255,0.5)');
}
function cake(c, x, y, s, body, icing, cherries) {
  shadow(c, x, y + 6, 44 * s, 7 * s, 0.22);
  ellipse(c, x, y, 46 * s, 9 * s, '#e8e2d2'); ellipse(c, x, y - 2 * s, 40 * s, 7 * s, '#fdf8ec');
  rrect(c, x - 34 * s, y - 34 * s, 68 * s, 32 * s, 5 * s, body);
  rrect(c, x - 34 * s, y - 40 * s, 68 * s, 14 * s, 7 * s, icing);
  for (let i = 0; i < 5; i++) circle(c, x - 26 * s + i * 13 * s, y - 24 * s, 5.5 * s, icing);
  for (let i = 0; i < cherries; i++) {
    const cx = x + (i - (cherries - 1) / 2) * 22 * s;
    circle(c, cx, y - 44 * s, 6.5 * s, '#c62f3b');
    circle(c, cx - 2 * s, y - 46 * s, 2 * s, 'rgba(255,255,255,0.7)');
  }
}
function loaf(c, x, y, s, col = '#d99a4e') {
  ellipse(c, x, y, 30 * s, 15 * s, col);
  ellipse(c, x, y - 4 * s, 27 * s, 12 * s, '#e8b06a');
  for (let i = -1; i <= 1; i++) line(c, x + i * 14 * s - 5 * s, y - 12 * s, x + i * 14 * s + 3 * s, y - 5 * s, '#b97a33', 2.5 * s);
}

export const bakery = {
  id: 'bakery', name: 'The Corner Bakery', place: 'madame plum’s shop', time: 115,
  blurb: '6 differences · mind the cat',
  diffs: [
    { id: 'clock', x: 472, y: 84, r: 32, label: 'the clock tells a different time' },
    { id: 'jar', x: 182, y: 140, r: 30, label: 'a jam jar changed flavour' },
    { id: 'cherry', x: 252, y: 262, r: 32, label: 'a cherry vanished from the cake' },
    { id: 'menu', x: 352, y: 110, r: 34, label: 'the menu lost its last line' },
    { id: 'bell', x: 452, y: 330, r: 30, label: 'the cat lost its bell' },
    { id: 'shade', x: 196, y: 62, r: 32, label: 'a lampshade turned teal' },
  ],
  draw(c, twin) {
    rect(c, 0, 0, W, 316, '#f3dfC0'.toLowerCase());
    for (let i = 0; i < 8; i++) rect(c, 0, i * 42, W, 2, 'rgba(180,140,90,0.25)');
    rect(c, 0, 316, W, H - 316, '#a9763f');
    for (let i = 0; i < 10; i++) line(c, i * 62, 316, i * 62 - 24, H, '#8a5a33', 3);
    rect(c, 0, 310, W, 8, '#8a5a33');
    // window with awning light
    rrect(c, 24, 44, 118, 150, 10, '#bfe3ec');
    poly(c, [[24, 150], [86, 104], [142, 150], [142, 194], [24, 194]], '#8fc7a8');
    circle(c, 116, 72, 15, '#ffd166');
    line(c, 83, 44, 83, 194, '#7d5627', 6); line(c, 24, 119, 142, 119, '#7d5627', 6);
    c.strokeStyle = '#7d5627'; c.lineWidth = 8; c.beginPath(); c.roundRect(24, 44, 118, 150, 10); c.stroke();
    for (let i = 0; i < 6; i++) poly(c, [[18 + i * 22, 30], [40 + i * 22, 30], [36 + i * 22, 50], [22 + i * 22, 50]], i % 2 ? '#fdf6e3' : '#c62f3b');
    // shelves of jars and loaves
    for (const sy of [168, 238]) {
      rect(c, 162, sy, 196, 9, '#8a5a33'); rect(c, 162, sy + 9, 196, 4, '#6b4a2b');
      poly(c, [[176, sy + 13], [188, sy + 13], [176, sy + 30]], '#6b4a2b');
      poly(c, [[344, sy + 13], [332, sy + 13], [344, sy + 30]], '#6b4a2b');
    }
    jar(c, 182, 168, twin.has('jar') ? '#7d4fa3' : '#c62f3b', '#c49a4a');
    jar(c, 224, 168, '#f2a03d', '#14666b'); jar(c, 266, 168, '#8fc7a8', '#c62f3b');
    jar(c, 308, 168, '#e88ca0', '#c49a4a'); jar(c, 346, 168, '#c62f3b', '#14666b');
    loaf(c, 206, 224, 0.95); loaf(c, 272, 226, 0.8, '#c9853f'); loaf(c, 330, 222, 0.9);
    // hanging lamps
    for (const [lx, id] of [[196, 'shade'], [392, null]]) {
      line(c, lx, 0, lx, 40, '#5d431a', 3);
      lampGlow(c, lx, 78, 66);
      poly(c, [[lx - 30, 74], [lx + 30, 74], [lx + 13, 40], [lx - 13, 40]],
        id && twin.has(id) ? '#14666b' : '#c62f3b');
      circle(c, lx, 80, 8, '#ffe9b8');
    }
    // menu board
    rrect(c, 306, 52, 96, 118, 8, '#33566b');
    c.strokeStyle = '#c49a4a'; c.lineWidth = 4; c.beginPath(); c.roundRect(306, 52, 96, 118, 8); c.stroke();
    text(c, 'MENU', 354, 74, 17, '#ffd166');
    const items = ['sourdough', 'plum tart', 'rye loaf', 'honey bun'];
    items.forEach((it, i) => {
      if (i === 3 && twin.has('menu')) return;
      text(c, it, 354, 98 + i * 19, 13, '#fdf6e3', 'Georgia', 'center', true);
    });
    // wall clock
    shadow(c, 474, 90, 36, 36, 0.18);
    circle(c, 472, 84, 36, '#8a5a33'); circle(c, 472, 84, 30, '#fdf8ec');
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circle(c, 472 + Math.sin(a) * 24, 84 - Math.cos(a) * 24, i % 3 ? 1.8 : 3, '#33566b');
    }
    const hourA = (twin.has('clock') ? 10.2 : 4.15) * Math.PI / 6;
    const minA = (twin.has('clock') ? 2 : 10) * Math.PI / 6;
    line(c, 472, 84, 472 + Math.sin(hourA) * 15, 84 - Math.cos(hourA) * 15, '#22303c', 4);
    line(c, 472, 84, 472 + Math.sin(minA) * 22, 84 - Math.cos(minA) * 22, '#c62f3b', 3);
    circle(c, 472, 84, 4, '#c49a4a');
    // counter with cakes
    rect(c, 60, 322, 372, 74, '#7d4a2d');
    rect(c, 48, 306, 396, 18, '#a9763f'); rect(c, 48, 306, 396, 5, '#c08b4d');
    for (let i = 0; i < 4; i++) rrect(c, 82 + i * 92, 338, 68, 44, 6, '#6b3f24');
    cake(c, 140, 302, 0.95, '#f6d8a8', '#e88ca0', 3);
    cake(c, 252, 304, 1.05, '#7d4a2d', '#fdf6e3', twin.has('cherry') ? 2 : 3);
    cake(c, 362, 302, 0.9, '#fdf0d0', '#8fc7a8', 3);
    // croissant basket + plant
    poly(c, [[452, 306], [528, 306], [516, 340], [464, 340]], '#c08b4d');
    for (let i = 0; i < 4; i++) line(c, 462 + i * 18, 308, 468 + i * 15, 338, '#8a6428', 3);
    ellipse(c, 478, 298, 20, 11, '#e0a458', -0.4); ellipse(c, 506, 296, 20, 11, '#d99a4e', 0.4);
    ellipse(c, 492, 288, 20, 11, '#eab06a', 0);
    poly(c, [[36, 396], [74, 396], [68, 362], [42, 362]], '#b6492f');
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.42;
      ellipse(c, 55 + Math.cos(a) * 22, 356 + Math.sin(a) * 22, 15, 6, i % 2 ? '#2e7d4f' : '#3f9e63', a);
    }
    // the cat, sitting on a stool
    rect(c, 428, 368, 52, 8, '#6b4a2b'); rect(c, 436, 376, 7, 34, '#54381f'); rect(c, 465, 376, 7, 34, '#54381f');
    shadow(c, 454, 412, 34, 6, 0.25);
    ellipse(c, 454, 342, 27, 30, '#e88a3c');
    ellipse(c, 454, 356, 16, 18, '#fde8d0');
    circle(c, 454, 306, 21, '#f09a4a');
    poly(c, [[438, 294], [434, 274], [450, 286]], '#f09a4a');
    poly(c, [[470, 294], [474, 274], [458, 286]], '#f09a4a');
    poly(c, [[440, 291], [438, 280], [447, 287]], '#e88ca0');
    poly(c, [[468, 291], [470, 280], [461, 287]], '#e88ca0');
    for (let i = -1; i <= 1; i++) line(c, 454 + i * 8, 288, 454 + i * 8, 296, '#c46a24', 3);
    circle(c, 446, 306, 3.2, '#22303c'); circle(c, 462, 306, 3.2, '#22303c');
    poly(c, [[451, 314], [457, 314], [454, 318]], '#c62f3b');
    line(c, 428, 312, 442, 314, '#8a5a33', 1.6); line(c, 480, 312, 466, 314, '#8a5a33', 1.6);
    c.strokeStyle = '#c62f3b'; c.lineWidth = 6;
    c.beginPath(); c.arc(454, 322, 17, 0.25, Math.PI - 0.25); c.stroke();
    if (!twin.has('bell')) { circle(c, 454, 340, 7, '#ffd166'); circle(c, 454, 343, 2, '#8a6428'); }
    c.strokeStyle = '#e88a3c'; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(478, 364); c.quadraticCurveTo(508, 356, 504, 322); c.stroke();
    line(c, 500, 336, 508, 338, '#c46a24', 5);
    ellipse(c, 438, 370, 11, 6, '#fde8d0'); ellipse(c, 470, 370, 11, 6, '#fde8d0');
    grain(c, 23, 220, 0, H, '#8a6428', 0.10);
    vignette(c);
  },
};
