// state.js — game state, scoring, timer, feats, persistence.
import { SCENES, FEATS, LINES } from './scenes.js';

export const LAYOUT = {
  W: 1280, H: 720,
  panelL: { x: 24, y: 84, w: 596, h: 500 },
  panelR: { x: 660, y: 84, w: 596, h: 500 },
};

export const MODES = {
  cerita: { id: 'cerita', label: 'Cerita', desc: '6 babak berurutan', timed: true, mult: 1, penalties: true },
  santai: { id: 'santai', label: 'Santai', desc: 'Tanpa waktu & hukuman', timed: false, mult: 1, penalties: false },
  kilat: { id: 'kilat', label: 'Kilat', desc: '60 detik · skor ×2', timed: true, mult: 2, penalties: true },
};

const KEY = 'warung-mak-inah-v1';
const blankProgress = () => ({
  unlocked: 1, stars: [0, 0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0, 0],
  stamps: [false, false, false, false, false, false], feats: {}, muted: false, clean: {},
});
export let progress = blankProgress();

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      progress = { ...blankProgress(), ...p };
      for (const k of ['stars', 'best', 'stamps']) if (!Array.isArray(progress[k]) || progress[k].length !== 6) progress[k] = blankProgress()[k];
      if (!progress.feats) progress.feats = {};
      if (!progress.clean) progress.clean = {};
    }
  } catch (e) { /* file:// may throw */ }
  G.progress = progress;
  return progress;
}
export function saveProgress() {
  try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
}

export const G = {
  screen: 'title', mode: 'cerita', sceneIdx: 0,
  found: new Set(), combo: 0, bestCombo: 0, score: 0, sceneScore: 0,
  timeLeft: 0, timeTotal: 0, hintsLeft: 3, misses: 0, hintsUsed: 0,
  line: '', expr: 'senyum', hintDiff: null, hintUntil: 0, now: 0,
  lastResult: null, progress, newFeats: [], elapsed: 0,
};

const lineIdx = {};
export function say(kind) {
  const arr = (LINES && LINES[kind]) || [];
  if (!arr.length) return;
  lineIdx[kind] = ((lineIdx[kind] ?? -1) + 1) % arr.length;
  G.line = arr[lineIdx[kind]];
}
export const scene = () => SCENES[G.sceneIdx];
export const sceneTime = (s) => s.time ?? s.timeLimit ?? s.seconds ?? 120;
export const diffsLeft = () => scene().diffs.length - G.found.size;

export function newRun(mode) {
  G.mode = MODES[mode] ? mode : 'cerita';
  G.score = 0; G.bestCombo = 0; G.newFeats = [];
}

export function startScene(idx) {
  G.sceneIdx = Math.max(0, Math.min(SCENES.length - 1, idx));
  const s = scene();
  G.found = new Set(); G.combo = 0; G.sceneScore = 0;
  G.misses = 0; G.hintsUsed = 0; G.hintsLeft = G.mode === 'santai' ? 99 : 3;
  G.timeTotal = G.mode === 'kilat' ? 60 : sceneTime(s);
  G.timeLeft = G.timeTotal; G.elapsed = 0;
  G.hintDiff = null; G.hintUntil = 0; G.lastResult = null; G.newFeats = [];
  G.expr = 'senyum';
  G.line = s.intro || s.introLine || 'Ayo, bantu Mak cari perbedaannya, Nak.';
}

function award(id) {
  if (!progress.feats[id]) { progress.feats[id] = true; G.newFeats.push(id); }
}
function addScore(n) {
  G.sceneScore = Math.max(0, G.sceneScore + n);
  G.score = Math.max(0, G.score + n);
  if (G.score >= 5000) award('skor-lima-ribu');
  if (G.score >= 10000) award('skor-sepuluh-ribu');
}

export function sceneMax(idx = G.sceneIdx) {
  const s = SCENES[idx];
  let sum = 250;
  for (let i = 0; i < s.diffs.length; i++) sum += 100 * Math.min(i + 1, 5);
  const t = G.mode === 'kilat' ? 60 : sceneTime(s);
  if (G.mode !== 'santai') sum += t * 10;
  return sum * MODES[G.mode].mult;
}

function finishScene(timedOut = false) {
  const s = scene();
  const lostFound = G.found.has(s.lostId);
  const timeBonus = (!timedOut && G.mode !== 'santai') ? Math.ceil(G.timeLeft) * 10 * MODES[G.mode].mult : 0;
  if (timeBonus) addScore(timeBonus);
  const frac = G.sceneScore / Math.max(1, sceneMax());
  let stars = timedOut ? (G.found.size > s.diffs.length / 2 ? 1 : 0) : (frac >= 0.7 ? 3 : frac >= 0.45 ? 2 : 1);
  G.lastResult = { stars, score: G.sceneScore, timeBonus, lostFound, timedOut, found: G.found.size, total: s.diffs.length };
  // progress
  progress.stars[G.sceneIdx] = Math.max(progress.stars[G.sceneIdx], stars);
  progress.best[G.sceneIdx] = Math.max(progress.best[G.sceneIdx], G.sceneScore);
  if (lostFound) progress.stamps[G.sceneIdx] = true;
  if (!timedOut && G.sceneIdx + 2 > progress.unlocked) progress.unlocked = Math.min(6, G.sceneIdx + 2);
  if (G.misses === 0 && !timedOut) progress.clean[G.sceneIdx] = true;
  // feats
  if (!timedOut) {
    if (G.misses === 0) award('mata-elang');
    if (G.hintsUsed === 0) award('tanpa-bisikan');
    if (G.mode !== 'santai' && G.timeLeft >= 30) award('kilatan');
    if (G.sceneIdx === 5) { award('hujan-lolos'); if (G.mode === 'cerita') award('tamat-cerita'); }
    if (G.sceneIdx === 0 && stars === 3) award('pagi-sempurna');
    if (G.mode === 'kilat' && G.sceneScore >= 2000) award('kilat-dua-ribu');
  }
  if (Object.keys(progress.clean).length >= 2) award('tanpa-salah-dua');
  const stampCount = progress.stamps.filter(Boolean).length;
  if (stampCount >= 1) award('barang-pertama');
  if (stampCount >= 3) award('barang-tiga');
  if (stampCount >= 6) award('buku-tamu-penuh');
  const bestTotal = progress.best.reduce((a, b) => a + b, 0);
  if (bestTotal >= 5000) award('skor-lima-ribu');
  if (bestTotal >= 10000) award('skor-sepuluh-ribu');
  const starTotal = progress.stars.reduce((a, b) => a + b, 0);
  if (starTotal >= 12) award('bintang-dua-belas');
  if (starTotal >= 18) award('bintang-delapan-belas');
  saveProgress();
  G.expr = 'bangga'; say('complete');
  G.screen = 'complete';
}

export function clickPanel(panel, px, py) {
  if (G.screen !== 'play') return { type: 'none' };
  const s = scene();
  let hit = null, bestD = Infinity;
  for (const d of s.diffs) {
    const cx = panel === 'R' ? (d.x2 ?? d.x) : d.x;
    const cy = panel === 'R' ? (d.y2 ?? d.y) : d.y;
    const dist = Math.hypot(px - cx, py - cy);
    if (dist <= (d.r ?? 38) && dist < bestD) { hit = d; bestD = dist; }
  }
  if (hit && G.found.has(hit.id)) return { type: 'none', diff: hit };
  if (hit) {
    G.found.add(hit.id);
    G.combo += 1; G.bestCombo = Math.max(G.bestCombo, G.combo);
    const mult = MODES[G.mode].mult;
    let pts = 100 * Math.min(G.combo, 5) * mult;
    const isLost = hit.id === s.lostId;
    if (isLost) pts += 250 * mult;
    addScore(pts);
    if (G.bestCombo >= 3) award('kombo-tiga');
    if (G.bestCombo >= 5) award('kombo-lima');
    if (isLost) { award('barang-pertama'); G.expr = 'kaget'; say('lost'); }
    else if (G.combo >= 3) { G.expr = 'bangga'; say('combo'); }
    else { G.expr = 'senyum'; say('find'); }
    if (G.hintDiff && G.hintDiff.id === hit.id) G.hintDiff = null;
    const done = G.found.size >= s.diffs.length;
    if (done) finishScene(false);
    return { type: isLost ? 'lost' : 'find', diff: hit, points: pts, done };
  }
  // miss
  G.misses += 1; G.combo = 0; G.expr = 'bingung'; say('miss');
  if (MODES[G.mode].penalties) { addScore(-50); G.timeLeft = Math.max(0, G.timeLeft - 3); }
  return { type: 'miss' };
}

export function useHint() {
  if (G.screen !== 'play') return null;
  if (G.mode !== 'santai' && G.hintsLeft <= 0) return null;
  const left = scene().diffs.filter((d) => !G.found.has(d.id));
  if (!left.length) return null;
  const d = left[0];
  if (G.mode !== 'santai') { G.hintsLeft -= 1; addScore(-150); }
  G.hintsUsed += 1; G.hintDiff = d; G.hintUntil = G.now + 2.6;
  award('bisikan-pertama'); saveProgress();
  G.expr = 'senyum'; say('hint');
  return d;
}

export function update(dt) {
  G.now += dt;
  if (G.screen !== 'play') return;
  G.elapsed += dt;
  if (MODES[G.mode].timed) {
    G.timeLeft -= dt;
    if (G.timeLeft <= 0) { G.timeLeft = 0; finishScene(true); }
  }
}
export { FEATS };
