// scene-garden.js — Scene 3 "Picnic Under the Apple Tree".
import { W, H, skyGrad, circle, ellipse, rect, poly, line, shadow, cloud, sun, bird, tree, flower, grain, vignette } from './art.js';

function apple(c, x, y) {
  circle(c, x - 4, y, 7, '#c62f3b'); circle(c, x + 4, y, 7, '#d63a47');
  line(c, x, y - 6, x + 2, y - 12, '#6b4a2b', 2.4);
  ellipse(c, x + 7, y - 11, 6, 3, '#3f9e63', -0.5);
  circle(c, x - 4, y - 3, 2, 'rgba(255,255,255,0.7)');
}
function butterfly(c, x, y, col) {
  ellipse(c, x - 11, y - 6, 12, 8, col, -0.6); ellipse(c, x + 11, y - 6, 12, 8, col, 0.6);
  ellipse(c, x - 9, y + 7, 9, 6, col, 0.5); ellipse(c, x + 9, y + 7, 9, 6, col, -0.5);
  circle(c, x - 12, y - 7, 3, 'rgba(255,255,255,0.75)'); circle(c, x + 12, y - 7, 3, 'rgba(255,255,255,0.75)');
  ellipse(c, x, y, 3.5, 11, '#33566b');
  line(c, x, y - 10, x - 7, y - 19, '#33566b', 1.8); line(c, x, y - 10, x + 7, y - 19, '#33566b', 1.8);
}

export const garden = {
  id: 'garden', name: 'Picnic Under the Apple Tree', place: 'grandma’s orchard', time: 110,
  blurb: '7 differences · ants not included',
  diffs: [
    { id: 'apple', x: 128, y: 118, r: 30, label: 'an apple fell from the tree' },
    { id: 'kite', x: 452, y: 92, r: 34, label: 'the kite changed its colours' },
    { id: 'butterfly', x: 322, y: 176, r: 30, label: 'the butterfly changed wings' },
    { id: 'cup', x: 398, y: 332, r: 30, label: 'a teacup is missing' },
    { id: 'spot', x: 150, y: 330, r: 32, label: 'the dog lost its spot' },
    { id: 'flowers', x: 500, y: 372, r: 34, label: 'the flower patch changed colour' },
    { id: 'bow', x: 428, y: 168, r: 28, label: 'a bow fell off the kite string' },
  ],
  draw(c, twin) {
    skyGrad(c, [[0, '#8fd3f4'], [0.5, '#d8f3e3'], [0.56, '#7fbf6a'], [1, '#4d9455']]);
    sun(c, 66, 62, 27);
    cloud(c, 250, 52, 0.9); cloud(c, 470, 150, 0.55);
    bird(c, 340, 66, 0.9); bird(c, 378, 86, 0.7);
    // rolling hills + fence
    ellipse(c, 120, 300, 300, 92, '#69b364');
    ellipse(c, 500, 316, 280, 96, '#5aa75e');
    for (let i = 0; i < 12; i++) {
      const x = 268 + i * 26, y = 238 + Math.sin(i * 0.7) * 5;
      poly(c, [[x, y], [x + 13, y], [x + 13, y + 34], [x + 6, y + 26], [x, y + 34]], '#fdf6e3');
    }
    line(c, 262, 252, 560, 244, '#e8dcc0', 5); line(c, 262, 268, 560, 260, '#e8dcc0', 5);
    // apple tree
    shadow(c, 140, 330, 96, 14, 0.22);
    poly(c, [[126, 330], [154, 330], [146, 210], [134, 210]], '#6b4a2b');
    line(c, 140, 240, 92, 188, '#6b4a2b', 11); line(c, 142, 228, 196, 180, '#6b4a2b', 10);
    circle(c, 140, 142, 78, '#2e7d4f'); circle(c, 76, 176, 48, '#3f9e63');
    circle(c, 206, 172, 50, '#35915a'); circle(c, 140, 92, 48, '#3f9e63');
    circle(c, 104, 118, 34, '#4cab6e'); circle(c, 182, 116, 32, '#2e7d4f');
    const apples = [[92, 150], [168, 84], [206, 150], [120, 196], [188, 196], [66, 196], [150, 140]];
    for (const [ax, ay] of apples) apple(c, ax, ay);
    if (!twin.has('apple')) apple(c, 128, 118);
    // swing from a branch
    line(c, 196, 182, 196, 262, '#8a6428', 3); line(c, 232, 190, 232, 262, '#8a6428', 3);
    rect(c, 188, 262, 52, 8, '#a9763f');
    // kite
    c.strokeStyle = 'rgba(51,86,107,0.65)'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(452, 128); c.quadraticCurveTo(408, 210, 356, 306); c.stroke();
    const kiteCols = twin.has('kite') ? ['#14666b', '#7fd1c0'] : ['#e4572e', '#ffd166'];
    poly(c, [[452, 46], [486, 92], [452, 92]], kiteCols[0]);
    poly(c, [[452, 46], [418, 92], [452, 92]], kiteCols[1]);
    poly(c, [[418, 92], [486, 92], [452, 138]], kiteCols[0]);
    line(c, 452, 46, 452, 138, 'rgba(90,60,20,0.5)', 2); line(c, 418, 92, 486, 92, 'rgba(90,60,20,0.5)', 2);
    const bows = [[440, 150], [428, 168], [414, 190], [398, 216]];
    bows.forEach(([bx, by], i) => {
      if (i === 1 && twin.has('bow')) return;
      poly(c, [[bx, by], [bx - 11, by - 6], [bx - 11, by + 6]], i % 2 ? '#e88ca0' : '#7fd1c0');
      poly(c, [[bx, by], [bx + 11, by - 6], [bx + 11, by + 6]], i % 2 ? '#e88ca0' : '#7fd1c0');
      circle(c, bx, by, 3, '#c62f3b');
    });
    butterfly(c, 322, 176, twin.has('butterfly') ? '#7d4fa3' : '#f2a03d');
    butterfly(c, 262, 228, '#e88ca0');
    // picnic blanket
    shadow(c, 368, 372, 150, 20, 0.2);
    poly(c, [[238, 330], [470, 318], [512, 398], [262, 410]], '#fdf6e3');
    c.save();
    c.beginPath(); c.moveTo(238, 330); c.lineTo(470, 318); c.lineTo(512, 398); c.lineTo(262, 410); c.closePath(); c.clip();
    for (let i = 0; i < 7; i++) rect(c, 238 + i * 42, 310, 21, 110, 'rgba(198,47,59,0.55)');
    for (let i = 0; i < 4; i++) rect(c, 230, 322 + i * 26, 300, 13, 'rgba(198,47,59,0.45)');
    c.restore();
    // basket, teapot, cups, sandwiches, book
    poly(c, [[282, 330], [344, 330], [334, 372], [292, 372]], '#c08b4d');
    for (let i = 0; i < 4; i++) line(c, 292 + i * 15, 332, 296 + i * 13, 370, '#8a6428', 3);
    c.strokeStyle = '#8a6428'; c.lineWidth = 5;
    c.beginPath(); c.arc(313, 330, 27, Math.PI, 0); c.stroke();
    rect(c, 278, 322, 70, 11, '#a9763f');
    ellipse(c, 300, 318, 13, 9, '#e4572e'); ellipse(c, 326, 316, 13, 9, '#f2a03d');
    ellipse(c, 428, 356, 25, 19, '#14666b');
    poly(c, [[404, 350], [388, 340], [402, 362]], '#14666b');
    c.strokeStyle = '#14666b'; c.lineWidth = 6;
    c.beginPath(); c.arc(456, 354, 13, -1.1, 1.1); c.stroke();
    circle(c, 428, 336, 7, '#0d4a4e'); circle(c, 428, 330, 4, '#ffd166');
    const cup = (x, y) => {
      poly(c, [[x - 12, y - 10], [x + 12, y - 10], [x + 8, y + 6], [x - 8, y + 6]], '#fdf8ec');
      ellipse(c, x, y - 10, 12, 4, '#8a5a33');
      ellipse(c, x, y + 10, 16, 4, '#e8e2d2');
    };
    cup(368, 362);
    if (!twin.has('cup')) cup(398, 332);
    poly(c, [[352, 386], [392, 382], [398, 398], [358, 402]], '#f6d8a8');
    poly(c, [[352, 386], [392, 382], [394, 390], [356, 394]], '#8fc7a8');
    poly(c, [[446, 384], [486, 380], [492, 396], [452, 400]], '#33566b');
    poly(c, [[450, 386], [484, 382], [488, 394], [454, 398]], '#fdf8ec');
    line(c, 458, 389, 482, 386, '#b9c6cc', 2); line(c, 459, 393, 483, 390, '#b9c6cc', 2);
    // the dog
    shadow(c, 150, 368, 62, 10, 0.22);
    ellipse(c, 150, 332, 52, 30, '#f3e5c3');
    if (!twin.has('spot')) ellipse(c, 138, 324, 20, 15, '#b6492f', -0.3);
    circle(c, 202, 314, 25, '#f6ead0');
    ellipse(c, 186, 300, 10, 20, '#b6492f', 0.5);
    ellipse(c, 222, 326, 15, 11, '#f6ead0');
    circle(c, 234, 322, 5, '#22303c');
    circle(c, 206, 308, 3.6, '#22303c'); circle(c, 207, 306, 1.3, '#fff');
    ellipse(c, 224, 338, 7, 11, '#e88ca0', 0.2);
    c.strokeStyle = '#c62f3b'; c.lineWidth = 7;
    c.beginPath(); c.arc(192, 326, 18, 0.4, 2.2); c.stroke();
    c.strokeStyle = '#f3e5c3'; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(100, 322); c.quadraticCurveTo(70, 300, 76, 276); c.stroke();
    rect(c, 116, 352, 13, 22, '#f3e5c3'); rect(c, 172, 352, 13, 22, '#f3e5c3');
    ellipse(c, 122, 376, 12, 6, '#f6ead0'); ellipse(c, 178, 376, 12, 6, '#f6ead0');
    // background trees + flower beds
    tree(c, 520, 262, 0.8); tree(c, 300, 252, 0.55, '#35915a', '#4cab6e');
    const bed = twin.has('flowers') ? '#7d4fa3' : '#e4572e';
    for (let i = 0; i < 7; i++) flower(c, 462 + i * 15, 384 + (i % 2) * 12, bed, 1.05);
    for (let i = 0; i < 6; i++) flower(c, 36 + i * 16, 398 - (i % 2) * 8, i % 2 ? '#ffd166' : '#e88ca0', 0.95);
    for (let i = 0; i < 26; i++) {
      const x = (i * 83) % 540 + 10, y = 300 + ((i * 47) % 104);
      line(c, x, y, x - 3, y - 10, 'rgba(30,90,45,0.55)', 2);
      line(c, x, y, x + 4, y - 12, 'rgba(30,90,45,0.45)', 2);
    }
    grain(c, 37, 240, 0, H, '#ffffff', 0.13);
    vignette(c);
  },
};
