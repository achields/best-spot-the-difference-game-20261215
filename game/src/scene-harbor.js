// scene-harbor.js — Scene 1 "Harbor Dawn": lighthouse, sailboats, gulls.
// draw(c, twin) paints the original, or the twin when `twin` holds a diff id.
import { W, H, skyGrad, circle, ellipse, rect, rrect, poly, line, shadow, cloud, sun, bird, grain, vignette } from './art.js';

function boat(c, x, y, s, hull, sail, stripe) {
  shadow(c, x, y + 26 * s, 52 * s, 7 * s, 0.22);
  line(c, x, y - 78 * s, x, y + 8 * s, '#5d431a', 4 * s);
  poly(c, [[x + 4 * s, y - 76 * s], [x + 4 * s, y - 6 * s], [x + 46 * s, y - 6 * s]], sail);
  poly(c, [[x - 4 * s, y - 66 * s], [x - 4 * s, y - 6 * s], [x - 34 * s, y - 6 * s]], '#fdf6e3');
  if (stripe) poly(c, [[x + 4 * s, y - 34 * s], [x + 4 * s, y - 20 * s], [x + 28 * s, y - 20 * s], [x + 20 * s, y - 34 * s]], stripe);
  poly(c, [[x - 48 * s, y], [x + 52 * s, y], [x + 36 * s, y + 22 * s], [x - 32 * s, y + 22 * s]], hull);
  rect(c, x - 48 * s, y - 4 * s, 100 * s, 6 * s, '#f3e5c3');
  circle(c, x - 18 * s, y + 10 * s, 5 * s, '#ffe9b8');
  circle(c, x + 8 * s, y + 10 * s, 5 * s, '#ffe9b8');
}
function buoy(c, x, y, col) {
  shadow(c, x, y + 14, 20, 5, 0.2);
  poly(c, [[x - 13, y + 12], [x + 13, y + 12], [x + 7, y - 12], [x - 7, y - 12]], col);
  rect(c, x - 10, y - 2, 20, 6, '#fdf6e3');
  circle(c, x, y - 16, 4, '#ffd166');
  ellipse(c, x, y + 16, 24, 4, 'rgba(255,255,255,0.35)');
}

export const harbor = {
  id: 'harbor', name: 'Harbor Dawn', place: 'the lighthouse cove', time: 120,
  blurb: '5 differences · a gentle first light',
  diffs: [
    { id: 'gull', x: 438, y: 66, r: 30, label: 'a gull slipped away' },
    { id: 'sail', x: 322, y: 196, r: 34, label: 'the big sail lost its stripe' },
    { id: 'lamp', x: 92, y: 118, r: 30, label: 'the lighthouse lamp went dark' },
    { id: 'flag', x: 196, y: 238, r: 30, label: 'the cottage flag changed colour' },
    { id: 'buoy', x: 478, y: 338, r: 32, label: 'a buoy is missing from the water' },
  ],
  draw(c, twin) {
    skyGrad(c, [[0, '#7ec8e3'], [0.45, '#cdeef2'], [0.62, '#fdeec9'], [0.63, '#3d8fa8'], [1, '#1d5f7a']]);
    sun(c, 478, 74, 30);
    cloud(c, 150, 58, 1); cloud(c, 330, 42, 0.75); cloud(c, 500, 128, 0.6);
    bird(c, 250, 84, 1); bird(c, 292, 104, 0.8); bird(c, 388, 52, 0.9);
    if (!twin.has('gull')) bird(c, 438, 66, 1.1, '#274b5e');
    // distant headland
    poly(c, [[330, 262], [430, 214], [560, 244], [560, 268], [330, 268]], '#5e93a0');
    poly(c, [[430, 214], [560, 244], [560, 254], [452, 232]], '#74a9b2');
    // sea sparkle
    const r = (i) => ((i * 137) % 520) + 18;
    for (let i = 0; i < 46; i++) {
      const y = 272 + ((i * 53) % 128);
      line(c, r(i), y, r(i) + 16 + (i % 4) * 7, y, 'rgba(255,255,255,0.35)', 2);
    }
    ellipse(c, 478, 312, 30, 44, 'rgba(255,209,102,0.13)');
    // rocky point + lighthouse
    poly(c, [[0, 420], [0, 300], [60, 268], [150, 282], [196, 330], [210, 420]], '#5b6b73');
    poly(c, [[0, 340], [70, 306], [150, 322], [196, 366], [200, 420], [0, 420]], '#48565e');
    for (let i = 0; i < 7; i++) ellipse(c, 24 + i * 26, 356 + (i % 3) * 20, 17, 9, 'rgba(255,255,255,0.10)');
    shadow(c, 92, 292, 46, 9, 0.3);
    poly(c, [[70, 290], [114, 290], [106, 150], [78, 150]], '#fdf6e3');
    poly(c, [[75, 252], [109, 252], [107, 222], [77, 222]], '#e4572e');
    poly(c, [[79, 196], [105, 196], [104, 170], [80, 170]], '#e4572e');
    rect(c, 74, 140, 36, 12, '#33566b');
    rrect(c, 80, 106, 24, 36, 4, twin.has('lamp') ? '#33566b' : '#ffd166');
    if (!twin.has('lamp')) { circle(c, 92, 124, 7, '#fff3c4'); }
    line(c, 92, 106, 92, 142, '#33566b', 2.5);
    poly(c, [[74, 106], [110, 106], [92, 84]], '#e4572e');
    circle(c, 92, 80, 5, '#33566b');
    rrect(c, 86, 258, 13, 30, 6, '#33566b'); circle(c, 96, 274, 2, '#ffd166');
    // keeper's cottage
    shadow(c, 196, 316, 58, 8, 0.28);
    rect(c, 156, 268, 82, 46, '#fdf6e3');
    poly(c, [[148, 270], [246, 270], [197, 236]], '#b6492f');
    rect(c, 218, 242, 12, 22, '#8a8f94');
    ellipse(c, 226, 232, 7, 5, 'rgba(255,255,255,0.75)');
    ellipse(c, 234, 220, 9, 6, 'rgba(255,255,255,0.55)');
    rrect(c, 166, 282, 18, 18, 2, '#ffd166'); line(c, 175, 282, 175, 300, '#8a6428', 2);
    rrect(c, 204, 282, 18, 18, 2, '#a8d8e8'); line(c, 204, 291, 222, 291, '#8a6428', 2);
    rrect(c, 188, 288, 15, 26, 6, '#14666b');
    line(c, 196, 238, 196, 214, '#5d431a', 3);
    poly(c, [[196, 214], [220, 220], [196, 228]], twin.has('flag') ? '#14666b' : '#e4572e');
    // boats
    boat(c, 312, 268, 1.05, '#b6492f', '#fdf6e3', twin.has('sail') ? null : '#e4572e');
    boat(c, 452, 296, 0.62, '#14666b', '#ffe9b8', '#14666b');
    boat(c, 238, 330, 0.5, '#33566b', '#fdf6e3', null);
    // buoys + foreground dock
    buoy(c, 392, 356, '#f2a03d');
    if (!twin.has('buoy')) buoy(c, 478, 338, '#e4572e');
    rect(c, 0, 396, W, 24, '#6b4a2b');
    for (let i = 0; i < 9; i++) line(c, i * 66, 396, i * 66, 420, '#54381f', 3);
    rect(c, 0, 392, W, 6, '#8a6428');
    // crates, barrel, gull on a post
    rrect(c, 26, 362, 34, 32, 3, '#a9763f'); line(c, 26, 362, 60, 394, '#7d5627', 3); line(c, 60, 362, 26, 394, '#7d5627', 3);
    rrect(c, 64, 372, 26, 22, 3, '#c08b4d'); line(c, 64, 383, 90, 383, '#8a6428', 3);
    ellipse(c, 520, 394, 17, 6, '#54381f'); rect(c, 503, 362, 34, 32, '#8a5a33');
    line(c, 503, 372, 537, 372, '#5d431a', 3); line(c, 503, 386, 537, 386, '#5d431a', 3);
    rect(c, 128, 352, 8, 42, '#54381f');
    ellipse(c, 132, 344, 16, 10, '#ffffff'); circle(c, 146, 336, 7, '#ffffff');
    poly(c, [[152, 336], [164, 339], [152, 342]], '#f2a03d');
    circle(c, 148, 334, 1.8, '#22303c');
    poly(c, [[118, 340], [104, 332], [120, 350]], '#c9d8de');
    grain(c, 11, 260, 0, H, '#ffffff', 0.16);
    vignette(c);
  },
};
