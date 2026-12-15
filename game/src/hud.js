// hud.js — frame, HUD, bottom strip and all full screens. Rebuilds BUTTONS each draw.
import { G, LAYOUT, MODES, scene, diffsLeft } from './state.js';
import { SCENES, REGULARS, FEATS } from './scenes.js';
import { drawMakInah, drawRegular } from './characters.js';
import * as kit from './paint-kit.js';

export const BUTTONS = [];
const INK = '#3a2a1e', CREAM = '#fff3d6', SAGE = '#9db38a', SAGE_D = '#7d9b6a';
const YEL = '#f6c453', TERRA = '#d97b4f', TEAL = '#2e5e57', PAPER = '#fffaf0';
const FONT = '"Trebuchet MS","Segoe UI",sans-serif';

function rr(ctx, x, y, w, h, r) {
  if (kit.rr) { try { kit.rr(ctx, x, y, w, h, r); return; } catch (e) { /* fall through */ } }
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function box(ctx, x, y, w, h, r, fill, lw = 4) {
  rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke();
}
function text(ctx, s, x, y, size, color = INK, align = 'left', weight = 800) {
  ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
function wrap(ctx, s, x, y, maxW, size, lh, color = INK, align = 'left', weight = 700) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  const words = String(s || '').split(/\s+/); let line = '', yy = y;
  for (const w of words) {
    if (ctx.measureText(line + ' ' + w).width > maxW && line) { text(ctx, line, x, yy, size, color, align, weight); yy += lh; line = w; }
    else line = line ? line + ' ' + w : w;
  }
  if (line) text(ctx, line, x, yy, size, color, align, weight);
  return yy;
}
function button(ctx, id, x, y, w, h, label, opts = {}) {
  const { fill = YEL, color = INK, size = 24, disabled = false } = opts;
  BUTTONS.push({ id, x, y, w, h });
  ctx.save(); if (disabled) ctx.globalAlpha = 0.45;
  box(ctx, x, y + 4, w, h, 16, 'rgba(58,42,30,0.25)', 0);
  box(ctx, x, y, w, h, 16, fill, 4);
  text(ctx, label, x + w / 2, y + h / 2 + 1, size, color, 'center', 900);
  ctx.restore();
}
function star(ctx, x, y, r, filled, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.48 : r, a = -Math.PI / 2 + i * Math.PI / 5;
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fillStyle = filled ? YEL : '#e4d7b8'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
}
function mak(ctx, x, y, s, expr, t = 0) {
  // characters.js: s = total height in px, x/y = feet center; hud passes a scale factor.
  try { drawMakInah(ctx, x, y, s * 175, expr === 'bingung' ? 'mikir' : expr, t); } catch (e) {
    ctx.fillStyle = TERRA; ctx.beginPath(); ctx.arc(x, y, 40 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  }
}
function regular(ctx, x, y, s, reg, t = 0) {
  try { drawRegular(ctx, reg && (reg.id ?? reg), x, y, s * 175, 'senyum', t); } catch (e) {
    ctx.fillStyle = SAGE; ctx.beginPath(); ctx.arc(x, y, 40 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  }
}
const fmtTime = (sec) => {
  sec = Math.max(0, Math.ceil(sec));
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
};
const sceneName = (s) => s.name || s.title || 'Babak';
const regOf = (s) => { const id = s.regularId ?? s.regular; const r = Array.isArray(REGULARS) ? REGULARS.find((q) => q.id === id) : (REGULARS || {})[id]; return { ...(r || {}), id }; };

function bg(ctx, t) {
  ctx.fillStyle = CREAM; ctx.fillRect(0, 0, LAYOUT.W, LAYOUT.H);
  ctx.fillStyle = 'rgba(157,179,138,0.20)';
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc((i * 173 + 60) % 1280, 90 + (i * 97) % 600, 26 + (i % 3) * 14, 0, 7); ctx.fill(); }
  // awning scallops
  for (let x = 0; x < 1280; x += 80) {
    ctx.fillStyle = (x / 80) % 2 ? TERRA : YEL;
    ctx.beginPath(); ctx.arc(x + 40, 0, 42, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
  }
}
function stampsRow(ctx, x, y, slot = 52) {
  text(ctx, 'Buku Tamu', x + 6 * slot + 40, y - 6, 18, TEAL, 'right', 900);
  for (let i = 0; i < 6; i++) {
    const sx = x + i * (slot + 8);
    box(ctx, sx, y + 8, slot, slot, 10, PAPER, 3);
    if (G.progress.stamps[i]) {
      ctx.save(); ctx.translate(sx + slot / 2, y + 8 + slot / 2); ctx.rotate(-0.18);
      ctx.strokeStyle = '#c0523f'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, slot * 0.36, 0, 7); ctx.stroke();
      text(ctx, '✓', 0, 1, slot * 0.5, '#c0523f', 'center', 900); ctx.restore();
    } else text(ctx, String(i + 1), sx + slot / 2, y + 8 + slot / 2, 20, '#c9b98f', 'center', 900);
  }
}

function drawPlayFrame(ctx, t) {
  const s = scene();
  // top bar
  ctx.fillStyle = TEAL; ctx.fillRect(0, 0, 1280, 64);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 64); ctx.lineTo(1280, 64); ctx.stroke();
  text(ctx, `Babak ${G.sceneIdx + 1} · ${sceneName(s)}`, 24, 33, 25, CREAM, 'left', 900);
  // counter with magnifier
  box(ctx, 520, 8, 240, 48, 24, YEL, 4);
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(562, 30, 13, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(572, 40); ctx.lineTo(584, 50); ctx.stroke();
  text(ctx, `Sisa ${diffsLeft()}`, 660, 33, 34, INK, 'center', 900);
  // timer
  if (G.mode === 'santai') text(ctx, 'Santai ∞', 850, 33, 26, CREAM, 'center', 900);
  else {
    const frac = Math.max(0, G.timeLeft / Math.max(1, G.timeTotal));
    box(ctx, 790, 14, 170, 36, 18, PAPER, 3.5);
    ctx.save(); rr(ctx, 794, 18, 162, 28, 14); ctx.clip();
    ctx.fillStyle = G.timeLeft < 15 ? '#c0523f' : SAGE_D; ctx.fillRect(794, 18, 162 * frac, 28); ctx.restore();
    text(ctx, fmtTime(G.timeLeft), 875, 33, 26, G.timeLeft < 15 ? '#c0523f' : INK, 'center', 900);
  }
  text(ctx, `Skor ${G.score}`, 1256, 33, 28, CREAM, 'right', 900);
  // panel borders + labels
  for (const [p, label] of [[LAYOUT.panelL, 'ASLI'], [LAYOUT.panelR, 'BEDA']]) {
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(p.x, p.y, p.w, p.h);
    box(ctx, p.x + 12, p.y + 10, 86, 34, 10, 'rgba(255,250,240,0.92)', 3);
    text(ctx, label, p.x + 55, p.y + 28, 19, TEAL, 'center', 900);
  }
  // bottom strip
  ctx.fillStyle = '#f7e7c3'; ctx.fillRect(0, 596, 1280, 124);
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 596); ctx.lineTo(1280, 596); ctx.stroke();
  mak(ctx, 82, 714, 0.64, G.expr, t);
  // speech bubble
  box(ctx, 150, 612, 470, 92, 20, PAPER, 4);
  ctx.fillStyle = PAPER; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(152, 646); ctx.lineTo(124, 660); ctx.lineTo(152, 674); ctx.closePath(); ctx.fill(); ctx.stroke();
  wrap(ctx, G.line, 172, 634, 428, 21, 26, INK, 'left', 700);
  // buttons + combo + stamps
  const hintLabel = G.mode === 'santai' ? 'Bisikan (H) ∞' : `Bisikan (H) ×${G.hintsLeft}`;
  button(ctx, 'hint', 648, 612, 196, 52, hintLabel, { fill: SAGE, size: 22, disabled: G.mode !== 'santai' && G.hintsLeft <= 0 });
  button(ctx, 'pause', 856, 612, 118, 52, 'Jeda (P)', { fill: PAPER, size: 22 });
  button(ctx, 'mute', 986, 612, 128, 52, G.progress.muted ? 'Suara ✕' : 'Suara (M)', { fill: PAPER, size: 22 });
  // combo flame meter x1..x5
  text(ctx, 'Kombo', 648, 686, 20, TEAL, 'left', 900);
  for (let i = 1; i <= 5; i++) {
    const x = 726 + (i - 1) * 52, on = Math.min(G.combo, 5) >= i && G.combo > 0;
    ctx.save(); ctx.translate(x, 686);
    ctx.fillStyle = on ? (i >= 4 ? '#c0523f' : TERRA) : '#e4d7b8';
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(15, -2, 10, 12); ctx.quadraticCurveTo(5, 22, 0, 22);
    ctx.quadraticCurveTo(-12, 20, -11, 4); ctx.quadraticCurveTo(-10, -8, 0, -20); ctx.fill(); ctx.stroke();
    ctx.restore();
    text(ctx, '×' + i, x, 686 + 4, 16, on ? '#fff' : '#a08c5f', 'center', 900);
  }
  stampsRow(ctx, 1008, 672, 34);
}

function warungSilhouette(ctx, x, y, w) {
  ctx.save(); ctx.translate(x, y);
  const u = w / 400;
  ctx.fillStyle = '#e8b06a'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.fillRect(30 * u, 90 * u, 340 * u, 190 * u); ctx.strokeRect(30 * u, 90 * u, 340 * u, 190 * u);
  ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(0, 96 * u); ctx.lineTo(200 * u, 8 * u); ctx.lineTo(400 * u, 96 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? YEL : SAGE; ctx.beginPath(); ctx.arc((42 + i * 45) * u, 118 * u, 24 * u, 0, Math.PI); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = TEAL; ctx.fillRect(150 * u, 168 * u, 100 * u, 112 * u); ctx.strokeRect(150 * u, 168 * u, 100 * u, 112 * u);
  ctx.fillStyle = '#ffe9a8'; ctx.fillRect(52 * u, 150 * u, 74 * u, 66 * u); ctx.strokeRect(52 * u, 150 * u, 74 * u, 66 * u);
  ctx.fillRect(274 * u, 150 * u, 74 * u, 66 * u); ctx.strokeRect(274 * u, 150 * u, 74 * u, 66 * u);
  box(ctx, 70 * u, 120 * u, 260 * u, 40 * u, 10 * u, PAPER, 4);
  text(ctx, 'WARUNG MAK INAH', 200 * u, 141 * u, 22 * u, TEAL, 'center', 900);
  ctx.restore();
}

function drawTitle(ctx, t) {
  bg(ctx, t);
  warungSilhouette(ctx, 56, 120, 430);
  mak(ctx, 250, 650, 1.05, 'senyum', t);
  text(ctx, 'WARUNG MAK INAH', 856, 104, 64, TEAL, 'center', 900);
  text(ctx, 'Buka Jam Lima', 856, 158, 40, TERRA, 'center', 900);
  text(ctx, 'Spot the Difference — cari bedanya, temukan barang hilang!', 856, 200, 23, INK, 'center', 700);
  const modes = ['cerita', 'santai', 'kilat'];
  modes.forEach((m, i) => {
    const x = 556 + i * 204;
    button(ctx, 'mode-' + m, x, 228, 192, 64, MODES[m].label, { fill: G.mode === m ? YEL : PAPER, size: 30 });
    text(ctx, MODES[m].desc, x + 96, 310, 16, '#6b5636', 'center', 700);
  });
  // scene select grid
  SCENES.forEach((s, i) => {
    const x = 556 + (i % 3) * 204, y = 336 + Math.floor(i / 3) * 118;
    const locked = G.mode === 'cerita' && i >= G.progress.unlocked;
    button(ctx, 'scene-' + i, x, y, 192, 104, '', { fill: locked ? '#ddd0ae' : PAPER, disabled: locked });
    text(ctx, locked ? '🔒' : `${i + 1}. ${sceneName(s)}`, x + 96, y + 30, locked ? 34 : 20, INK, 'center', 900);
    if (!locked) {
      for (let k = 0; k < 3; k++) star(ctx, x + 62 + k * 34, y + 68, 14, G.progress.stars[i] > k);
      if (G.progress.stamps[i]) text(ctx, 'cap ✓', x + 160, y + 68, 17, '#c0523f', 'center', 900);
    }
  });
  button(ctx, 'start', 556, 584, 280, 62, '▶  MULAI MAIN', { fill: SAGE_D, color: '#fff', size: 30 });
  button(ctx, 'howto', 852, 584, 188, 62, 'Cara Main', { fill: PAPER, size: 25 });
  button(ctx, 'feats', 1056, 584, 188, 62, 'Prestasi', { fill: PAPER, size: 25 });
  text(ctx, '6 babak • 42 perbedaan • 6 barang hilang • 18 prestasi', 856, 682, 22, TEAL, 'center', 800);
  const earned = Object.keys(G.progress.feats).length;
  text(ctx, `Bintang ${G.progress.stars.reduce((a, b) => a + b, 0)}/18 · Prestasi ${earned}/18`, 250, 682, 21, '#6b5636', 'center', 800);
}

function drawIntro(ctx, t) {
  bg(ctx, t);
  const s = scene(), reg = regOf(s);
  box(ctx, 240, 92, 800, 520, 28, PAPER, 5);
  text(ctx, `Babak ${G.sceneIdx + 1} — ${sceneName(s)}`, 640, 148, 42, TEAL, 'center', 900);
  regular(ctx, 420, 442, 1.15, reg, t);
  text(ctx, reg.name || 'Pelanggan tetap', 420, 460, 26, INK, 'center', 900);
  mak(ctx, 862, 442, 1.0, 'senyum', t);
  text(ctx, 'Mak Inah', 862, 460, 26, INK, 'center', 900);
  const lostText = `Barang hilang: ${s.lostLabel || s.lostName || (s.diffs.find((d) => d.id === s.lostId) || {}).label || '???'}`;
  ctx.font = `900 23px ${FONT}`;
  const pillW = Math.min(740, ctx.measureText(lostText).width + 52);
  box(ctx, 640 - pillW / 2, 478, pillW, 48, 14, '#ffe9a8', 3.5);
  text(ctx, lostText, 640, 503, 23, INK, 'center', 900);
  wrap(ctx, s.intro || s.introLine || G.line, 640, 548, 700, 23, 30, '#6b5636', 'center', 700);
  text(ctx, `${s.diffs.length} perbedaan${G.mode === 'santai' ? ' · tanpa waktu' : ` · waktu ${fmtTime(G.timeTotal)}`}${G.mode === 'kilat' ? ' · skor ×2' : ''}`, 640, 114, 20, TERRA, 'center', 800);
  button(ctx, 'start', 520, 632, 240, 62, 'Mulai ▶', { fill: SAGE_D, color: '#fff', size: 32 });
  button(ctx, 'menu', 40, 632, 160, 56, '← Menu', { fill: PAPER, size: 24 });
}

function overlay(ctx) { ctx.fillStyle = 'rgba(58,42,30,0.55)'; ctx.fillRect(0, 0, 1280, 720); }
function drawPause(ctx, t) {
  drawPlayFrame(ctx, t); overlay(ctx); BUTTONS.length = 0;
  box(ctx, 440, 190, 400, 340, 26, PAPER, 5);
  text(ctx, 'Jeda dulu, Nak', 640, 248, 40, TEAL, 'center', 900);
  text(ctx, 'Tehnya diminum dulu…', 640, 292, 23, '#6b5636', 'center', 700);
  button(ctx, 'resume', 520, 322, 240, 58, 'Lanjut ▶', { fill: SAGE_D, color: '#fff', size: 28 });
  button(ctx, 'restart', 520, 394, 240, 54, 'Ulangi Babak', { fill: YEL, size: 25 });
  button(ctx, 'menu', 520, 460, 240, 54, 'Menu Utama', { fill: PAPER, size: 25 });
}
function drawComplete(ctx, t) {
  drawPlayFrame(ctx, t); overlay(ctx); BUTTONS.length = 0;
  const r = G.lastResult || { stars: 1, score: G.sceneScore, timeBonus: 0, lostFound: false };
  box(ctx, 340, 110, 600, 500, 28, PAPER, 5);
  text(ctx, r.timedOut ? 'Waktunya habis!' : 'Babak selesai!', 640, 162, 44, TEAL, 'center', 900);
  for (let k = 0; k < 3; k++) {
    const pop = Math.max(0, Math.min(1, t * 1.6 - k * 0.35));
    star(ctx, 540 + k * 100, 232, 42 * (0.4 + 0.6 * pop), r.stars > k, Math.sin(t * 3 + k) * 0.08);
  }
  text(ctx, `Ketemu ${r.found ?? G.found.size} dari ${r.total ?? scene().diffs.length} perbedaan`, 640, 300, 25, INK, 'center', 800);
  text(ctx, `Skor babak: ${r.score}`, 640, 342, 30, INK, 'center', 900);
  if (r.timeBonus) text(ctx, `Bonus waktu: +${r.timeBonus}`, 640, 382, 24, SAGE_D, 'center', 800);
  if (r.lostFound) {
    ctx.save(); ctx.translate(840, 200); ctx.rotate(-0.2);
    ctx.strokeStyle = '#c0523f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 37, 0, 7); ctx.stroke();
    text(ctx, 'KETEMU!', 0, 2, 15, '#c0523f', 'center', 900); ctx.restore();
    text(ctx, 'Barang hilang ketemu — cap Buku Tamu!', 640, 420, 23, '#c0523f', 'center', 900);
  }
  if (G.newFeats.length) {
    const names = G.newFeats.map((id) => (FEATS.find((f) => f.id === id) || {}).name || id).join(' · ');
    wrap(ctx, 'Prestasi baru: ' + names, 640, 448, 540, 19, 24, TERRA, 'center', 900);
  }
  const last = G.sceneIdx >= 5 || G.mode === 'kilat';
  button(ctx, 'next', 400, 492, 220, 62, last ? 'Selesai ✓' : 'Lanjut ▶', { fill: SAGE_D, color: '#fff', size: 29 });
  button(ctx, 'restart', 640, 492, 140, 62, 'Ulangi', { fill: YEL, size: 25 });
  button(ctx, 'menu', 796, 492, 124, 62, 'Menu', { fill: PAPER, size: 25 });
}
function drawGameComplete(ctx, t) {
  bg(ctx, t);
  text(ctx, 'Buku Tamu Penuh!', 640, 84, 56, TEAL, 'center', 900);
  text(ctx, 'Sehari di warung Mak Inah selesai. Terima kasih, Nak!', 640, 132, 25, INK, 'center', 700);
  box(ctx, 290, 168, 700, 300, 24, PAPER, 5);
  for (let i = 0; i < 6; i++) {
    const x = 370 + (i % 3) * 220, y = 232 + Math.floor(i / 3) * 134;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15 + (i % 3) * 0.1);
    if (G.progress.stamps[i]) {
      ctx.strokeStyle = '#c0523f'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(0, 0, 52, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.stroke();
      text(ctx, '✓', 0, 2, 44, '#c0523f', 'center', 900);
    } else { ctx.strokeStyle = '#d8c69a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 52, 0, 7); ctx.stroke(); }
    ctx.restore();
    text(ctx, sceneName(SCENES[i]), x, y + 70, 19, INK, 'center', 800);
  }
  mak(ctx, 150, 600, 1.1, 'bangga', t);
  const stars = G.progress.stars.reduce((a, b) => a + b, 0);
  const feats = Object.keys(G.progress.feats).length;
  text(ctx, `Total bintang ${stars}/18   ·   Prestasi ${feats}/18   ·   Skor ${G.score}`, 640, 522, 30, INK, 'center', 900);
  button(ctx, 'menu', 520, 576, 240, 62, 'Menu Utama', { fill: SAGE_D, color: '#fff', size: 28 });
  button(ctx, 'feats', 790, 576, 200, 62, 'Prestasi', { fill: PAPER, size: 26 });
}
function drawFeats(ctx, t) {
  bg(ctx, t);
  text(ctx, 'Papan Prestasi', 640, 70, 46, TEAL, 'center', 900);
  text(ctx, `${Object.keys(G.progress.feats).length} dari 18 terkumpul`, 640, 112, 23, '#6b5636', 'center', 800);
  FEATS.slice(0, 18).forEach((f, i) => {
    const x = 64 + (i % 3) * 392, y = 140 + Math.floor(i / 3) * 82;
    const got = !!G.progress.feats[f.id];
    box(ctx, x, y, 376, 70, 16, got ? '#ffe9a8' : 'rgba(255,250,240,0.65)', 3.5);
    star(ctx, x + 38, y + 35, 20, got);
    text(ctx, f.name || f.id, x + 70, y + 21, 21, got ? INK : '#9a8663', 'left', 900);
    wrap(ctx, f.desc || '', x + 70, y + 42, 292, 14.5, 17, '#6b5636', 'left', 600);
  });
  button(ctx, 'back', 540, 640, 200, 56, '← Kembali', { fill: YEL, size: 26 });
}
function drawHowto(ctx, t) {
  bg(ctx, t);
  box(ctx, 240, 70, 800, 560, 28, PAPER, 5);
  text(ctx, 'Cara Main', 640, 126, 46, TEAL, 'center', 900);
  const lines = [
    '1. Bandingkan gambar ASLI (kiri) dan BEDA (kanan).',
    '2. Klik perbedaannya — di gambar mana pun boleh!',
    '3. Temukan semua perbedaan sebelum waktu habis.',
    '4. Satu barang hilang di tiap babak: temukan untuk cap Buku Tamu.',
    '5. Klik beruntun tanpa salah = Kombo, skor makin besar (×1–×5).',
    '6. Salah klik: −50 skor, −3 detik, kombo putus. (Mode Santai bebas!)',
    '7. Bisikan (H): Mak menunjuk satu perbedaan, −150 skor.',
    'Tombol: H bisikan · P jeda · M suara · panah + Enter.',
  ];
  lines.forEach((l, i) => text(ctx, l, 290, 186 + i * 50, 23, INK, 'left', 700));
  mak(ctx, 990, 626, 0.72, 'senyum', t);
  button(ctx, 'back', 540, 648, 200, 54, '← Kembali', { fill: YEL, size: 26 });
}

export function drawFrame(ctx, Gstate, t) {
  BUTTONS.length = 0;
  const scr = Gstate.screen;
  if (scr === 'title') drawTitle(ctx, t);
  else if (scr === 'intro') drawIntro(ctx, t);
  else if (scr === 'play') drawPlayFrame(ctx, t);
  else if (scr === 'pause') drawPause(ctx, t);
  else if (scr === 'complete') drawComplete(ctx, t);
  else if (scr === 'gamecomplete') drawGameComplete(ctx, t);
  else if (scr === 'feats') drawFeats(ctx, t);
  else if (scr === 'howto') drawHowto(ctx, t);
  else drawTitle(ctx, t);
}
