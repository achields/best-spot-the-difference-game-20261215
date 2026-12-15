// main.js — Twinlight Atelier game logic: hunt, mark, hint, score, campaign.
import { LEVELS, TIPS, findScore, starRating, fmtTime } from './levels.js';
import { W, H } from './art.js';
import * as sfx from './audio.js';

const $ = (id) => document.getElementById(id);
const canvases = [$('canvasLeft'), $('canvasRight')];
const ctxs = canvases.map((cv) => cv.getContext('2d'));
const offscreens = [document.createElement('canvas'), document.createElement('canvas')];
offscreens.forEach((o) => { o.width = W; o.height = H; });

const S = {
  mode: 'title',           // title | play | pause | win | lose | done
  level: 0, found: new Set(), foundAt: {}, score: 0, totalScore: 0,
  streak: 0, misses: 0, hints: 3, hintsUsed: 0, timeLeft: 0, timeTotal: 0,
  hintId: null, hintUntil: 0, marks: [], sparkles: [], toastUntil: 0,
  cursor: { panel: 0, x: W / 2, y: H / 2, show: false },
  unlocked: 1, stars: {}, lastTickSec: -1, frozen: false, startedAt: 0,
};
const level = () => LEVELS[S.level];
const remaining = () => level().diffs.filter((d) => !S.found.has(d.id));

/* ---------- scene painting (cached) + marker overlay ---------- */
function paintScenes() {
  const all = new Set(level().diffs.map((d) => d.id));
  level().draw(offscreens[0].getContext('2d'), new Set());
  level().draw(offscreens[1].getContext('2d'), all);
}
function drawMarker(c, d, t) {
  const age = t - (S.foundAt[d.id] || 0);
  const pop = age < 450 ? 1 + Math.sin((age / 450) * Math.PI) * 0.45 : 1;
  const r = (d.r - 4) * pop;
  c.save();
  c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7;
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#1e9e6a'; c.lineWidth = 4.5;
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#1e9e6a';
  c.beginPath(); c.arc(d.x + r * 0.72, d.y - r * 0.72, 12, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(d.x + r * 0.72 - 5.5, d.y - r * 0.72);
  c.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4.5);
  c.lineTo(d.x + r * 0.72 + 6, d.y - r * 0.72 - 4.5);
  c.stroke();
  c.restore();
}
function drawHintRing(c, d, t) {
  const pulse = 0.5 + 0.5 * Math.sin(t / 160);
  c.save();
  c.strokeStyle = `rgba(242,160,61,${0.55 + pulse * 0.45})`;
  c.lineWidth = 4; c.setLineDash([10, 8]); c.lineDashOffset = -t / 40;
  c.beginPath(); c.arc(d.x, d.y, d.r + 8 + pulse * 7, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  c.fillStyle = '#f2a03d';
  c.beginPath(); c.arc(d.x, d.y - d.r - 22 - pulse * 5, 11, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#fff'; c.font = 'bold 15px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('?', d.x, d.y - d.r - 21 - pulse * 5);
  c.restore();
}
function render(t) {
  for (let p = 0; p < 2; p++) {
    const c = ctxs[p];
    c.drawImage(offscreens[p], 0, 0);
    for (const d of level().diffs) if (S.found.has(d.id)) drawMarker(c, d, t);
    if (S.hintId && t < S.hintUntil) {
      const d = level().diffs.find((x) => x.id === S.hintId);
      if (d && !S.found.has(d.id)) drawHintRing(c, d, t);
    }
    for (const m of S.marks) {
      if (m.panel !== p) continue;
      const a = Math.max(0, 1 - (t - m.at) / 750);
      c.save(); c.globalAlpha = a;
      c.strokeStyle = '#e4572e'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(m.x - 13, m.y - 13); c.lineTo(m.x + 13, m.y + 13);
      c.moveTo(m.x + 13, m.y - 13); c.lineTo(m.x - 13, m.y + 13);
      c.stroke(); c.restore();
    }
    for (const s of S.sparkles) {
      if (s.panel !== p) continue;
      const k = (t - s.at) / 700;
      if (k > 1) continue;
      c.save(); c.globalAlpha = 1 - k; c.fillStyle = s.col;
      c.beginPath();
      c.arc(s.x + s.vx * k * 46, s.y + s.vy * k * 46 - k * 18, 3.4 * (1 - k) + 1, 0, Math.PI * 2);
      c.fill(); c.restore();
    }
    if (S.cursor.show && S.cursor.panel === p && S.mode === 'play') {
      const { x, y } = S.cursor;
      c.save();
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 5;
      c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#14666b'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2); c.stroke();
      c.beginPath();
      c.moveTo(x - 24, y); c.lineTo(x - 8, y); c.moveTo(x + 8, y); c.lineTo(x + 24, y);
      c.moveTo(x, y - 24); c.lineTo(x, y - 8); c.moveTo(x, y + 8); c.lineTo(x, y + 24);
      c.stroke(); c.restore();
    }
    if (S.mode === 'pause') {
      c.fillStyle = 'rgba(14,33,41,0.55)'; c.fillRect(0, 0, W, H);
    }
  }
  S.marks = S.marks.filter((m) => t - m.at < 800);
  S.sparkles = S.sparkles.filter((s) => t - s.at < 750);
}

/* ---------- HUD ---------- */
function toast(msg, bad = false) {
  const el = $('toast');
  el.textContent = msg;
  el.className = 'show' + (bad ? ' bad' : '');
  S.toastUntil = performance.now() + 2400;
}
function syncHud() {
  const lv = level(), total = lv.diffs.length, left = total - S.found.size;
  $('levelName').textContent = `Scene ${S.level + 1} · ${lv.name}`;
  $('remainCount').textContent = left;
  $('remainWord').textContent = left === 1 ? 'difference' : 'differences';
  $('foundCount').textContent = S.found.size;
  $('foundTotal').textContent = `/ ${total}`;
  $('pips').innerHTML = lv.diffs.map((_, i) =>
    `<i class="${i < S.found.size ? 'on' : ''}"></i>`).join('');
  $('timeCount').textContent = fmtTime(S.timeLeft);
  const fill = $('timeFill');
  fill.style.width = `${Math.max(0, (S.timeLeft / S.timeTotal) * 100)}%`;
  fill.className = S.timeLeft <= 20 ? 'low' : '';
  $('scoreCount').textContent = S.score.toLocaleString('en-US');
  $('streakLine').textContent = S.streak > 1 ? `streak ×${S.streak} 🔥` : `streak ×${S.streak}`;
  $('hintCount').textContent = S.hints;
  $('hintBtn').disabled = S.hints <= 0 || S.mode !== 'play';
  $('progressLine').textContent =
    `Campaign: scene ${S.level + 1} of ${LEVELS.length} · ${lv.place}`;
  $('tipLine').textContent = TIPS[S.level % TIPS.length];
  $('missLine').textContent = `misclicks ${S.misses} · −5s each`;
  window.__gameState = {
    mode: S.mode, level: S.level, found: S.found.size,
    total, remaining: left, score: S.score, misses: S.misses,
    timeLeft: Math.round(S.timeLeft),
  };
}

/* ---------- flow ---------- */
function startLevel(idx, keepScore = true) {
  S.level = idx;
  S.found = new Set(); S.foundAt = {}; S.streak = 0; S.misses = 0;
  S.hints = 3; S.hintsUsed = 0; S.hintId = null; S.marks = []; S.sparkles = [];
  S.timeTotal = level().time; S.timeLeft = S.timeTotal; S.lastTickSec = -1;
  if (!keepScore) { S.score = 0; S.totalScore = 0; }
  S.mode = 'play'; S.startedAt = performance.now();
  $('overlay').classList.add('hidden');
  paintScenes(); syncHud();
  toast(`${level().name} — find ${level().diffs.length} differences!`);
}
function showOverlay({ kicker, title, body, primary, secondary, stars = 0, grid = false }) {
  $('ovKicker').textContent = kicker;
  $('ovTitle').textContent = title;
  $('ovBody').innerHTML = body;
  $('ovPrimary').textContent = primary;
  const sec = $('ovSecondary');
  sec.textContent = secondary || '';
  sec.classList.toggle('hidden', !secondary);
  $('ovStars').textContent = stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  $('levelGrid').innerHTML = grid ? LEVELS.map((lv, i) => {
    const locked = i >= S.unlocked;
    const st = S.stars[i] ? '★'.repeat(S.stars[i]) + '☆'.repeat(3 - S.stars[i]) : '';
    return `<button class="level-card ${locked ? 'locked' : ''}" data-level="${i}" ${locked ? 'disabled' : ''}>
      <b>${i + 1}. ${lv.name}</b><span>${lv.blurb}</span>
      <span class="stars">${locked ? '🔒 finish the scene before' : st}</span></button>`;
  }).join('') : '';
  $('levelGrid').style.display = grid ? 'grid' : 'none';
  $('overlay').classList.remove('hidden');
}
function showTitle() {
  S.mode = 'title';
  S.timeTotal = level().time; S.timeLeft = S.timeTotal;
  paintScenes(); syncHud();
  showOverlay({
    kicker: 'TWINLIGHT ATELIER · A SPOT-THE-DIFFERENCE GALLERY',
    title: 'Two pictures. One is lying.',
    body: 'Study the twins side by side and click every place where they disagree — ' +
      'either panel counts. Wrong guesses cost <b>5 seconds</b>. ' +
      'Hints ring one hidden difference for 150 points. Six scenes, ' +
      '<b>41 differences</b>, one sharp pair of eyes: yours.',
    primary: S.unlocked > 1 ? `Continue · scene ${Math.min(S.unlocked, 6)}` : 'Start scene 1',
    grid: true,
  });
}
function winLevel() {
  S.mode = 'win';
  const bonus = Math.round(S.timeLeft) * 10;
  S.score += bonus; S.totalScore = S.score;
  const stars = starRating(S.timeLeft, S.timeTotal, S.misses, S.hintsUsed);
  S.stars[S.level] = Math.max(S.stars[S.level] || 0, stars);
  S.unlocked = Math.max(S.unlocked, Math.min(LEVELS.length, S.level + 2));
  sfx.sfxWin(); syncHud();
  const last = S.level === LEVELS.length - 1;
  showOverlay({
    kicker: `SCENE ${S.level + 1} COMPLETE · ${level().name.toUpperCase()}`,
    title: last ? 'The gallery is yours. 🏆' : 'Every lie, found. ✨',
    body: `All <b>${level().diffs.length} differences</b> spotted with ` +
      `<b>${fmtTime(S.timeLeft)}</b> to spare (+${bonus} time bonus), ` +
      `${S.misses} misclick${S.misses === 1 ? '' : 's'}, ${S.hintsUsed} hint${S.hintsUsed === 1 ? '' : 's'}.<br>` +
      `Score <b>${S.score.toLocaleString('en-US')}</b>` +
      (last ? ' — campaign complete, master of twins!' : ` · next: ${LEVELS[S.level + 1].name}`),
    primary: last ? 'Play again from scene 1' : `Next scene · ${LEVELS[S.level + 1].name}`,
    secondary: 'Replay this scene', stars,
  });
}
function loseLevel() {
  S.mode = 'lose'; sfx.sfxLose(); syncHud();
  const left = remaining().length;
  showOverlay({
    kicker: `TIME UP · ${level().name.toUpperCase()}`,
    title: 'The twins keep their secrets…',
    body: `You found <b>${S.found.size} of ${level().diffs.length}</b> — ` +
      `${left} difference${left === 1 ? '' : 's'} still hiding. ` +
      'Scan in stripes, count the repeating things, and check the corners.',
    primary: 'Try this scene again', secondary: 'Back to the gallery',
  });
}

/* ---------- hunting ---------- */
function burst(panel, d) {
  const cols = ['#1e9e6a', '#ffd166', '#7fd1c0', '#e88ca0'];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    S.sparkles.push({
      panel, x: d.x, y: d.y, at: performance.now(),
      vx: Math.cos(a), vy: Math.sin(a), col: cols[i % cols.length],
    });
  }
}
function guess(panel, x, y) {
  if (S.mode !== 'play') return;
  sfx.ensureAudio();
  const hit = remaining().find((d) => Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  if (hit) {
    S.found.add(hit.id);
    S.foundAt[hit.id] = performance.now();
    S.streak++;
    const gained = findScore(S.streak - 1);
    S.score += gained;
    if (S.hintId === hit.id) S.hintId = null;
    burst(0, hit); burst(1, hit);
    sfx.sfxFound(S.streak);
    const left = remaining().length;
    toast(left === 0 ? `Found: ${hit.label}!` :
      `✓ ${hit.label} · +${gained} · ${left} to go`);
    syncHud();
    if (left === 0) setTimeout(winLevel, 650);
  } else {
    const already = level().diffs.some((d) =>
      S.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (already) { toast('Already found — keep hunting!'); return; }
    S.misses++; S.streak = 0;
    S.timeLeft = Math.max(0, S.timeLeft - 5);
    S.score = Math.max(0, S.score - 50);
    S.marks.push({ panel, x, y, at: performance.now() });
    const fig = panel === 0 ? $('panelLeft') : $('panelRight');
    fig.classList.remove('shake'); void fig.offsetWidth; fig.classList.add('shake');
    sfx.sfxMiss();
    toast('✗ Not there — minus 5 seconds!', true);
    syncHud();
    if (S.timeLeft <= 0) loseLevel();
  }
}
function useHint() {
  if (S.mode !== 'play' || S.hints <= 0) return;
  const pool = remaining();
  if (!pool.length) return;
  sfx.ensureAudio();
  const d = pool[Math.floor(Math.random() * pool.length)];
  S.hints--; S.hintsUsed++;
  S.score = Math.max(0, S.score - 150);
  S.hintId = d.id; S.hintUntil = performance.now() + 2600;
  sfx.sfxHint();
  toast('◉ The ringed spot hides a difference…');
  syncHud();
}
function togglePause() {
  if (S.mode === 'play') {
    S.mode = 'pause';
    showOverlay({
      kicker: 'PAUSED', title: 'Eyes resting…',
      body: `${level().name}: ${S.found.size} of ${level().diffs.length} found, ` +
        `${fmtTime(S.timeLeft)} left. The twins wait patiently.`,
      primary: 'Keep hunting', secondary: 'Restart scene',
    });
  } else if (S.mode === 'pause') {
    S.mode = 'play'; $('overlay').classList.add('hidden');
  }
  syncHud();
}

/* ---------- input ---------- */
canvases.forEach((cv, panel) => {
  cv.addEventListener('pointerdown', (e) => {
    const r = cv.getBoundingClientRect();
    guess(panel, (e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height));
  });
});
$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', () => { sfx.ensureAudio(); togglePause(); });
$('restartBtn').addEventListener('click', () => { sfx.ensureAudio(); startLevel(S.level); });
$('soundBtn').addEventListener('click', () => {
  sfx.ensureAudio();
  $('soundBtn').textContent = sfx.setMuted(!sfx.isMuted()) ? '✕' : '♪';
});
$('ovPrimary').addEventListener('click', () => {
  sfx.ensureAudio(); sfx.sfxClick();
  if (S.mode === 'title') startLevel(Math.min(S.unlocked - 1, LEVELS.length - 1), S.unlocked > 1);
  else if (S.mode === 'win') {
    if (S.level === LEVELS.length - 1) { S.unlocked = 1; S.stars = {}; startLevel(0, false); }
    else startLevel(S.level + 1);
  } else if (S.mode === 'lose') startLevel(S.level);
  else if (S.mode === 'pause') togglePause();
});
$('ovSecondary').addEventListener('click', () => {
  sfx.ensureAudio(); sfx.sfxClick();
  if (S.mode === 'lose') showTitle();
  else startLevel(S.level);
});
$('levelGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-level]');
  if (!btn || btn.disabled) return;
  sfx.ensureAudio(); sfx.sfxClick();
  startLevel(Number(btn.dataset.level), false);
});
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  sfx.ensureAudio();
  if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'r' && S.mode !== 'title') startLevel(S.level);
  else if (k === 'm') $('soundBtn').click();
  else if (k === 'tab') { e.preventDefault(); S.cursor.panel = 1 - S.cursor.panel; S.cursor.show = true; }
  else if (k.startsWith('arrow')) {
    S.cursor.show = true;
    const step = e.shiftKey ? 26 : 13;
    if (k === 'arrowleft') S.cursor.x = Math.max(8, S.cursor.x - step);
    if (k === 'arrowright') S.cursor.x = Math.min(W - 8, S.cursor.x + step);
    if (k === 'arrowup') S.cursor.y = Math.max(8, S.cursor.y - step);
    if (k === 'arrowdown') S.cursor.y = Math.min(H - 8, S.cursor.y + step);
  } else if ((k === 'enter' || k === ' ') && S.mode === 'play' && S.cursor.show) {
    guess(S.cursor.panel, S.cursor.x, S.cursor.y);
  } else if (k === 'enter' && S.mode !== 'play') {
    $('ovPrimary').click();
  }
});

/* ---------- main loop ---------- */
let lastT = performance.now();
function loop(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000);
  lastT = t;
  if (S.mode === 'play' && !S.frozen) {
    S.timeLeft -= dt;
    const sec = Math.ceil(S.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== S.lastTickSec) { S.lastTickSec = sec; sfx.sfxTick(); }
    if (S.timeLeft <= 0) { S.timeLeft = 0; syncHud(); loseLevel(); }
    else syncHud();
  }
  if (t > S.toastUntil) $('toast').className = '';
  render(t);
  requestAnimationFrame(loop);
}

/* ---------- deterministic staging for screenshots (?shot=N) ---------- */
function stageShot(n) {
  S.frozen = true;
  const stage = (lv, foundIds, score, timeLeft, streak, hintId) => {
    startLevel(lv, false);
    S.score = score; S.timeLeft = timeLeft; S.streak = streak;
    for (const id of foundIds) {
      S.found.add(id);
      S.foundAt[id] = performance.now() - 2000;
    }
    if (hintId) { S.hintId = hintId; S.hintUntil = performance.now() + 60000; S.hints = 2; S.hintsUsed = 1; }
    $('toast').className = '';
    syncHud();
  };
  if (n === 1) stage(0, ['lamp', 'flag'], 450, 83, 2);
  else if (n === 2) stage(2, ['apple', 'spot', 'cup'], 1150, 64, 3, 'butterfly');
  else if (n === 3) stage(5, ['clown', 'pearl', 'star', 'octo'], 1980, 47, 4);
  else if (n === 4) {
    stage(3, ['moon', 'lantern', 'awning', 'fruit', 'window', 'sign', 'cat'], 3020, 38, 7);
    S.mode = 'win'; S.stars[3] = 3; S.unlocked = 5;
    showOverlay({
      kicker: 'SCENE 4 COMPLETE · LANTERN NIGHT MARKET',
      title: 'Every lie, found. ✨',
      body: 'All <b>7 differences</b> spotted with <b>0:38</b> to spare (+380 time bonus), ' +
        '1 misclick, 0 hints.<br>Score <b>3,020</b> · next: The Astronomer’s Library',
      primary: 'Next scene · The Astronomer’s Library',
      secondary: 'Replay this scene', stars: 3,
    });
    syncHud();
  }
  window.__shotReady = true;
}

const params = new URLSearchParams(location.search);
if (params.has('shot')) stageShot(Number(params.get('shot')));
else if (params.has('scene')) {
  // Deep link straight into a scene, e.g. ?scene=4 for the night market.
  const idx = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('scene')) - 1));
  S.unlocked = LEVELS.length;
  startLevel(idx, false);
} else showTitle();
requestAnimationFrame(loop);
