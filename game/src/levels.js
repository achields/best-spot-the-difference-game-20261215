// levels.js — the campaign: six scenes, rising difference counts, shrinking clocks.
import { harbor } from './scene-harbor.js';
import { bakery } from './scene-bakery.js';
import { garden } from './scene-garden.js';
import { market } from './scene-market.js';
import { observatory } from './scene-observatory.js';
import { reef } from './scene-reef.js';

export const LEVELS = [harbor, bakery, garden, market, observatory, reef];

export const TIPS = [
  'Tip: scan in stripes — sky, middle, foreground — then compare colours.',
  'Tip: count repeating things. One of the twins is usually short by one.',
  'Tip: faces, clocks and signs hide the sneakiest changes.',
  'Tip: a hint rings the spot but costs 150 points. Spend it late.',
  'Tip: wrong guesses cost 5 seconds — be sure before you click.',
  'Tip: check the corners and edges; differences love to hide there.',
];

// Score for one find: base + streak bonus, before hint/misclick penalties.
export function findScore(streak) { return 200 + Math.min(streak, 10) * 25; }
// Stars for a finished scene, from time left and accuracy.
export function starRating(timeLeft, timeTotal, misses, hintsUsed) {
  const frac = timeLeft / timeTotal;
  if (frac > 0.45 && misses <= 1 && hintsUsed === 0) return 3;
  if (frac > 0.2 && misses <= 4) return 2;
  return 1;
}
export function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}
