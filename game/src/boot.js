// boot.js — entry: canvas/DPR, loop, screens, panel painting, shot + selftest modes.
import { G, LAYOUT, newRun, startScene, clickPanel, useHint, update, loadProgress, saveProgress, scene } from './state.js';
import { SCENES } from './scenes.js';
import { drawFrame } from './hud.js';
import { initInput, drawReticle } from './input.js';
import { spawnSparkle, spawnRipple, spawnFloatText, spawnStamp, updateFx, drawFx } from './fx.js';
import { sfx, setMuted, startAmbience, stopAmbience } from './audio.js';
import { paintDapur } from './paint-dapur.js';
import { paintWarungPagi, paintWarungMalam } from './paint-warung.js';
import { paintGerobak } from './paint-gerobak.js';
import { paintKebun } from './paint-kebun.js';
import { paintRuangTamu } from './paint-ruangtamu.js';

const PAINTERS = {
  dapur: paintDapur, 'warung-pagi': paintWarungPagi, warungPagi: paintWarungPagi,
  gerobak: paintGerobak, kebun: paintKebun, 'ruang-tamu': paintRuangTamu, ruangTamu: paintRuangTamu,
  'warung-malam': paintWarungMalam, warungMalam: paintWarungMalam,
};
const painterFor = (s, i) => PAINTERS[s.painter] || [paintDapur, paintWarungPagi, paintGerobak, paintKebun, paintRuangTamu, paintWarungMalam][i];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = LAYOUT.W * dpr; canvas.height = LAYOUT.H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize(); window.addEventListener('resize', resize);
loadProgress(); setMuted(!!G.progress.muted);

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let frozen = false, frozenT = 2.5;

function goPlay() { G.screen = 'play'; const s = scene(); startAmbience(s.id ?? s.painter ?? G.sceneIdx + 1); }
function goTitle() { G.screen = 'title'; stopAmbience(); }
function beginScene(idx) { startScene(idx); G.screen = 'intro'; stopAmbience(); }

function onButton(id) {
  sfx('click');
  if (id.startsWith('mode-')) { G.mode = id.slice(5); return; }
  if (id.startsWith('scene-')) {
    const i = Number(id.slice(6));
    if (G.mode === 'cerita' && i >= G.progress.unlocked) { sfx('thud'); return; }
    newRun(G.mode); beginScene(i); return;
  }
  switch (id) {
    case 'start':
      if (G.screen === 'title') { const m = G.mode; newRun(m); beginScene(m === 'cerita' ? Math.min(G.progress.unlocked - 1, 5) : 0); }
      else if (G.screen === 'intro') goPlay();
      break;
    case 'howto': G.screen = 'howto'; break;
    case 'feats': G.screen = 'feats'; stopAmbience(); break;
    case 'back': goTitle(); break;
    case 'menu': goTitle(); break;
    case 'hint': doHint(); break;
    case 'pause': if (G.screen === 'play') { G.screen = 'pause'; stopAmbience(); } break;
    case 'resume': if (G.screen === 'pause') goPlay(); break;
    case 'restart': G.score = Math.max(0, G.score - G.sceneScore); startScene(G.sceneIdx); goPlay(); break;
    case 'next':
      if (G.mode === 'kilat' || G.sceneIdx >= 5) { G.screen = 'gamecomplete'; stopAmbience(); sfx('fanfare'); }
      else beginScene(G.sceneIdx + 1);
      break;
    case 'mute':
      G.progress.muted = !G.progress.muted; setMuted(G.progress.muted); saveProgress();
      if (!G.progress.muted && G.screen === 'play') startAmbience(scene().id ?? G.sceneIdx + 1);
      break;
  }
}
function doHint() {
  const d = useHint();
  if (d) { sfx('hint'); spawnSparkle(LAYOUT.panelL.x + d.x, LAYOUT.panelL.y + d.y, '#9db38a'); }
  else sfx('thud');
}
function onPanelClick(panel, px, py) {
  if (G.screen !== 'play') return;
  const origin = panel === 'L' ? LAYOUT.panelL : LAYOUT.panelR;
  const res = clickPanel(panel, px, py);
  const gx = origin.x + px, gy = origin.y + py;
  if (res.type === 'find' || res.type === 'lost') {
    sfx('pop'); sfx('chime', G.combo);
    spawnSparkle(gx, gy, res.type === 'lost' ? '#d97b4f' : '#f6c453');
    spawnRipple(gx, gy, true);
    spawnFloatText(gx, gy - 34, '+' + res.points, res.type === 'lost' ? '#c0523f' : '#2e5e57');
    if (res.type === 'lost') { sfx('stamp'); spawnStamp(1120, 690); }
    if (res.done) { stopAmbience(); sfx('fanfare'); }
  } else if (res.type === 'miss') {
    sfx('thud'); spawnRipple(gx, gy, false);
    if (G.mode !== 'santai') spawnFloatText(gx, gy - 30, '−50 · −3d', '#c0523f');
  }
}
function onKey(action) {
  if (action === 'hint' && G.screen === 'play') doHint();
  else if (action === 'pause') {
    if (G.screen === 'play') onButton('pause');
    else if (G.screen === 'pause') onButton('resume');
  } else if (action === 'mute') onButton('mute');
}
initInput(canvas, { onPanelClick, onButton, onKey });

function paintPanels(t) {
  const s = scene(), paint = painterFor(s, G.sceneIdx);
  const all = new Set(s.diffs.map((d) => d.id));
  for (const [panel, variant] of [[LAYOUT.panelL, new Set()], [LAYOUT.panelR, all]]) {
    ctx.save();
    ctx.beginPath(); ctx.rect(panel.x, panel.y, panel.w, panel.h); ctx.clip();
    ctx.translate(panel.x, panel.y);
    try { paint(ctx, variant, t); } catch (e) { ctx.fillStyle = '#fff3d6'; ctx.fillRect(0, 0, panel.w, panel.h); }
    ctx.restore();
  }
  // found markers on both panels + hint glow
  for (const d of s.diffs) {
    if (!G.found.has(d.id)) continue;
    for (const [panel, cx, cy] of [[LAYOUT.panelL, d.x, d.y], [LAYOUT.panelR, d.x2 ?? d.x, d.y2 ?? d.y]]) {
      ctx.save();
      ctx.strokeStyle = '#7d9b6a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(panel.x + cx, panel.y + cy, (d.r ?? 38) * 0.82, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(panel.x + cx, panel.y + cy, (d.r ?? 38) * 0.82 + 4, 0, 7); ctx.stroke();
      ctx.restore();
    }
  }
  if (G.hintDiff && (frozen || G.now < G.hintUntil)) {
    const d = G.hintDiff, pulse = 30 + Math.sin(t * 6) * 9;
    for (const [panel, cx, cy] of [[LAYOUT.panelL, d.x, d.y], [LAYOUT.panelR, d.x2 ?? d.x, d.y2 ?? d.y]]) {
      ctx.save();
      ctx.strokeStyle = 'rgba(246,196,83,0.95)'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(panel.x + cx, panel.y + cy, pulse + 14, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#d97b4f'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(panel.x + cx, panel.y + cy, pulse, 0, 7); ctx.stroke();
      ctx.restore();
    }
  }
}

function setupShot(name) {
  frozen = true;
  if (name === 'title') { G.screen = 'title'; return; }
  if (name === 'cover') {
    newRun('cerita'); startScene(2); G.screen = 'play';
    const diffs = scene().diffs.filter((d) => d.id !== scene().lostId).slice(0, 3);
    diffs.forEach((d) => G.found.add(d.id));
    G.combo = 3; G.bestCombo = 3; G.score = 1450; G.sceneScore = 1450; G.timeLeft = 72;
    G.expr = 'bangga'; G.line = 'Nah, ketemu lagi! Mata Nak memang jeli.';
    return;
  }
  if (name === 'finale') {
    newRun('cerita'); startScene(5); G.screen = 'play';
    scene().diffs.slice(0, 4).forEach((d) => G.found.add(d.id));
    G.combo = 2; G.bestCombo = 2; G.score = 980; G.sceneScore = 980; G.timeLeft = 95; G.hintsLeft = 2;
    G.hintDiff = scene().diffs.find((d) => !G.found.has(d.id)); G.hintUntil = Infinity;
    G.expr = 'senyum'; G.line = 'Hujan-hujan begini, yang teliti yang menang, Nak.';
    return;
  }
  if (name === 'end') {
    newRun('cerita'); startScene(5);
    G.progress.stamps = [true, true, true, true, true, true];
    G.progress.stars = [3, 3, 2, 3, 2, 2];
    G.progress.unlocked = 6;
    ['mata-elang', 'kombo-tiga', 'kombo-lima', 'tanpa-bisikan', 'buku-tamu-penuh', 'bintang-dua-belas',
     'tamat-cerita', 'barang-pertama', 'barang-tiga', 'skor-lima-ribu', 'hujan-lolos', 'pagi-sempurna']
      .forEach((id) => { G.progress.feats[id] = true; });
    G.score = 8450; G.screen = 'gamecomplete';
  }
}
if (shot) setupShot(shot);
if (params.get('selftest')) {
  import('./selftest.js').then((m) => m.runSelfTests(PAINTERS)).catch((e) => {
    document.title = 'SELFTEST FAIL import ' + e.message;
  });
}

let last = performance.now(), t = 0;
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000); last = nowMs;
  if (!frozen) { t += dt; update(dt); updateFx(dt); }
  const tt = frozen ? frozenT : t;
  ctx.fillStyle = '#fff3d6'; ctx.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  if (['play', 'pause', 'complete'].includes(G.screen)) paintPanels(tt);
  drawFrame(ctx, G, tt);
  drawFx(ctx); drawReticle(ctx, tt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
