// paint-warung.js — Scene 2 "Warung Pagi" + Scene 6 "Warung Malam Hujan".
// Panel-local coords, 596x500.

import {
  P, box, circ, ell, tri, poly, seg, txt, jar, botol, tanaman,
  lampuGantung, jendela, jamDinding, kalender, papan, kursi, awan,
  rumput, batu, seededRand,
} from './paint-kit.js';
import { drawKucing } from './characters.js';

// ===========================================================================
// Scene 2 — Warung Pagi (morning shopfront)
// ===========================================================================
export function paintWarungPagi(ctx, variant, t) {
  const D = (id) => variant.has(id);

  // sky + street
  box(ctx, 0, 0, 596, 500, '#fdeec9', 0);
  circ(ctx, 548, 44, 26, P.yellow); // sun
  ctx.save();
  ctx.strokeStyle = P.yellowD; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 0.05;
    ctx.beginPath();
    ctx.moveTo(548 + Math.cos(a) * 34, 44 + Math.sin(a) * 34);
    ctx.lineTo(548 + Math.cos(a) * 44, 44 + Math.sin(a) * 44);
    ctx.stroke();
  }
  ctx.restore();
  awan(ctx, 70, 40, 74, P.white);
  awan(ctx, 452, 30, 58, P.white);
  // power line + birds
  ctx.beginPath();
  ctx.moveTo(0, 66); ctx.quadraticCurveTo(298, 96, 596, 58);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5; ctx.stroke();
  for (const bx of [150, 186, 402]) {
    const by = 78 - Math.abs(bx - 298) * 0.05;
    ell(ctx, bx, by, 7, 6, P.teal);
    circ(ctx, bx + 6, by - 5, 4, P.teal);
    tri(ctx, bx + 9, by - 6, bx + 15, by - 4, bx + 9, by - 2, P.yellowD);
  }
  box(ctx, 0, 432, 596, 68, '#d8c49a', 0); // street
  seg(ctx, 0, 432, 596, 432, P.ink, 4);
  for (let x = 24; x < 596; x += 92) box(ctx, x, 464, 46, 8, P.cream, 4); // road dashes
  rumput(ctx, 6, 434, 90);
  rumput(ctx, 470, 434, 120);
  batu(ctx, 44, 486, 30);
  batu(ctx, 560, 492, 36);

  // building wall + roof trim
  box(ctx, 36, 96, 524, 338, P.cream, 6);
  box(ctx, 28, 88, 540, 20, P.terra, 6); // roof edge
  for (let x = 44; x < 560; x += 36) seg(ctx, x, 90, x, 106, P.terraD, 4);
  // wall base stripe
  box(ctx, 36, 398, 524, 36, P.sage, 0);
  seg(ctx, 36, 398, 560, 398, P.ink, 3);

  // big name sign + price sign (diff: papan)
  papan(ctx, 138, 8, 320, 42, 'WARUNG MAK INAH', P.teal, P.cream);
  seg(ctx, 210, 50, 226, 62, P.ink, 4);
  seg(ctx, 386, 50, 370, 62, P.ink, 4);
  papan(ctx, 208, 48, 180, 44, D('papan') ? 'KOPI 6RB' : 'KOPI 5RB', P.yellow, P.ink);

  // awning stripes with scalloped edge
  for (let i = 0; i < 8; i++) {
    const ax = 156 + i * 36;
    poly(ctx, [[ax, 108], [ax + 36, 108], [ax + 42, 148], [ax - 6, 148]],
      i % 2 ? P.cream : P.terra);
    ctx.beginPath();
    ctx.arc(ax + 18, 148, 18, 0, Math.PI);
    ctx.fillStyle = i % 2 ? P.cream : P.terra; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
  }
  seg(ctx, 156, 108, 444, 108, P.ink, 4);

  // hanging lamp (diff: lampu)
  if (!D('lampu')) lampuGantung(ctx, 90, 120, 52, true);
  // door (left) with OPEN tag
  box(ctx, 54, 196, 84, 238, P.teal, 8);
  box(ctx, 64, 208, 64, 96, '#bfe0d8', 6);
  seg(ctx, 96, 208, 96, 304, P.teal, 6);
  box(ctx, 64, 318, 64, 100, P.tealL, 6);
  circ(ctx, 126, 322, 6, P.yellow);
  papan(ctx, 66, 256, 60, 28, 'BUKA', P.cream, P.teal);
  // menu board beside door
  papan(ctx, 146, 176, 66, 92, '', P.paper, P.brown);
  txt(ctx, 'MENU', 179, 192, 15, P.terraD);
  const menu = ['KOPI', 'TEH', 'NASI', 'MIE'];
  menu.forEach((m, i) => {
    txt(ctx, m, 162, 214 + i * 15, 11, P.ink, 'left');
    txt(ctx, String(3 + i), 200, 214 + i * 15, 11, P.ink, 'right');
  });

  // window right + calendar (diff: kalender)
  jendela(ctx, 442, 178, 100, 104, '#cdeeda');
  tanaman(ctx, 468, 294, 42);
  kalender(ctx, 520, 140, D('kalender') ? 16 : 15);
  // poster left of window
  box(ctx, 392, 186, 40, 56, P.pink, 4);
  circ(ctx, 412, 206, 11, P.yellow);
  txt(ctx, 'ES', 412, 228, 13, P.ink);

  // counter with glass snack jars
  box(ctx, 196, 308, 216, 126, P.wood, 8);
  box(ctx, 188, 292, 232, 20, P.woodL, 6); // counter top
  for (let i = 0; i < 4; i++) seg(ctx, 228 + i * 52, 320, 228 + i * 52, 426, P.brown, 4);
  box(ctx, 212, 340, 184, 34, P.cream2, 6); // front panel
  txt(ctx, 'JAJANAN', 304, 358, 17, P.terraD);
  const jarCols = ['#f3d9a4', '#e8b4b8', '#cfe0b8', '#f2c9a0', '#d9c8ec'];
  jarCols.forEach((c, i) => {
    jar(ctx, 202 + i * 42, 252, 36, 40, c, [P.red, P.teal, P.yellowD, P.terra, P.sageD][i]);
    // snacks inside
    circ(ctx, 214 + i * 42, 276, 7, P.brown);
    circ(ctx, 228 + i * 42, 282, 6, P.yellowD);
  });
  // hanging sachet string under awning
  seg(ctx, 180, 162, 428, 162, P.ink, 3);
  const sach = [P.red, P.yellow, P.tealL, P.pink, P.sageD, P.terra, P.yellow, P.red];
  sach.forEach((c, i) => {
    const sx = 192 + i * 32, sway = Math.sin(t * 2 + i) * 2;
    box(ctx, sx + sway, 162, 20, 28, c, 3);
    seg(ctx, sx + sway + 3, 176, sx + sway + 17, 176, P.cream, 4);
  });
  // hanging plastic bags + scale hook on counter side
  seg(ctx, 424, 200, 424, 236, P.ink, 3);
  poly(ctx, [[410, 236], [438, 236], [434, 272], [414, 272]], '#f6e3b8');
  // bottle crate on ground
  box(ctx, 428, 404, 62, 34, P.tealL, 5);
  for (let i = 0; i < 3; i++) botol(ctx, 436 + i * 19, 382, 15, 26, [P.terra, P.yellowD, P.sageD][i]);
  // gas canister
  box(ctx, 164, 384, 30, 50, P.sageD, 9);
  box(ctx, 172, 372, 14, 14, P.greyD, 3);

  // stools (diff: bangku color) + small table
  kursi(ctx, 150, 448, 42, D('bangku') ? P.sage : P.terra);
  kursi(ctx, 232, 452, 42, P.yellowD);
  kursi(ctx, 376, 452, 42, P.tealL);
  // wallet on ground by counter (diff: dompet, lost item)
  if (!D('dompet')) {
    box(ctx, 306, 416, 48, 30, '#7a4a2b', 7);
    box(ctx, 306, 416, 48, 12, '#96603a', 6);
    circ(ctx, 342, 431, 5, P.yellow); // clasp
    seg(ctx, 312, 438, 348, 438, P.cream, 3); // stitching
  }
  // cat sitting by counter
  drawKucing(ctx, 452, 470, 58, 'duduk', t);
  tanaman(ctx, 58, 452, 66);
  tanaman(ctx, 556, 446, 74);

  // --- becak (pedicab, right) ---
  // canopy over passenger seat
  ctx.beginPath();
  ctx.arc(500, 356, 58, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(500, 316, 442, 356);
  ctx.closePath();
  ctx.fillStyle = P.sage; ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 4; i++) {
    seg(ctx, 458 + i * 28, 330 - Math.sin((i + 0.5) / 4 * Math.PI) * 22,
        458 + i * 28, 356, P.sageD, 4);
  }
  // passenger seat + backrest
  box(ctx, 528, 322, 20, 74, P.terra, 8);
  box(ctx, 452, 378, 96, 24, P.terra, 8);
  box(ctx, 452, 398, 96, 16, P.brown, 5);
  // frame to driver saddle
  seg(ctx, 470, 410, 424, 392, P.teal, 8);
  seg(ctx, 424, 392, 424, 448, P.teal, 8);
  ell(ctx, 424, 386, 20, 8, P.brownD); // saddle
  circ(ctx, 448, 432, 13, P.greyD); // pedal crank
  seg(ctx, 448, 432, 462, 446, P.ink, 5);
  box(ctx, 454, 444, 20, 7, P.ink, 3);
  // handlebar stem up to bell position
  seg(ctx, 452, 410, 480, 366, P.teal, 7);
  seg(ctx, 458, 356, 502, 356, P.ink, 6); // handlebar
  circ(ctx, 458, 356, 6, P.brownD);
  circ(ctx, 502, 356, 6, P.brownD);
  // bell (diff: bel)
  if (!D('bel')) {
    ctx.beginPath();
    ctx.arc(480, 362, 13, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = P.yellow; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    circ(ctx, 480, 346, 5, P.terraD);
    seg(ctx, 466, 362, 494, 362, P.ink, 4);
  }
  // wheels
  for (const [wx, wy, wr] of [[512, 428, 44], [424, 448, 26]]) {
    circ(ctx, wx, wy, wr, 'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(wx, wy, wr - 6, 0, Math.PI * 2);
    ctx.strokeStyle = P.grey; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      seg(ctx, wx, wy, wx + Math.cos(a) * (wr - 4), wy + Math.sin(a) * (wr - 4), P.greyD, 3);
    }
    circ(ctx, wx, wy, 7, P.terraD);
  }
  // mudguard arc over big wheel
  ctx.beginPath();
  ctx.arc(512, 428, 50, Math.PI * 1.15, Math.PI * 1.85);
  ctx.strokeStyle = P.teal; ctx.lineWidth = 8; ctx.stroke();
  // headlamp on becak front
  circ(ctx, 552, 392, 11, P.glow);
  seg(ctx, 540, 398, 528, 410, P.ink, 5);
}

// ===========================================================================
// Scene 6 — Warung Malam Hujan (rainy night finale)
// ===========================================================================
export function paintWarungMalam(ctx, variant, t) {
  const D = (id) => variant.has(id);

  // night sky (dark teal, not navy) + moon + stars
  box(ctx, 0, 0, 596, 500, P.nightSky, 0);
  const rndStar = seededRand(42);
  ctx.fillStyle = '#ffe9a8';
  for (let i = 0; i < 46; i++) {
    const sx = rndStar() * 596, sy = rndStar() * 150;
    const tw = 1.4 + Math.sin(t * 2 + i * 1.3) * 0.9;
    ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.6, tw), 0, Math.PI * 2); ctx.fill();
  }
  circ(ctx, 52, 46, 24, '#f7e3ac'); // moon
  circ(ctx, 64, 38, 20, P.nightSky); // crescent shadow
  awan(ctx, 120, 36, 84, '#2c524c');
  awan(ctx, 500, 28, 70, '#2c524c');

  // wet street
  box(ctx, 0, 430, 596, 70, '#33544e', 0);
  seg(ctx, 0, 430, 596, 430, P.ink, 4);
  ctx.save();
  ctx.globalAlpha = 0.25;
  for (let x = 24; x < 596; x += 92) box(ctx, x, 466, 46, 8, P.cream, 4);
  ctx.restore();

  // building (night teal-cream)
  box(ctx, 36, 104, 524, 328, '#3f6b62', 6);
  box(ctx, 28, 96, 540, 20, '#5d4034', 6); // roof edge
  for (let x = 44; x < 560; x += 36) seg(ctx, x, 98, x, 114, P.ink, 3);
  box(ctx, 36, 398, 524, 34, '#2e524b', 0);
  seg(ctx, 36, 398, 560, 398, P.ink, 3);

  // neon sign (diff: neon) with flicker
  box(ctx, 188, 34, 220, 64, '#243f3a', 12);
  const flick = 0.82 + 0.18 * Math.sin(t * 23) * Math.sin(t * 7.3 + 1);
  const letters = ['B', 'U', 'K', 'A'];
  letters.forEach((ch, i) => {
    const lx = 298 + (i - 1.5) * 44;
    const dark = D('neon') && ch === 'A';
    ctx.save();
    ctx.globalAlpha = dark ? 0.22 : flick;
    if (!dark) { ctx.shadowColor = '#ffb84d'; ctx.shadowBlur = 16; }
    txt(ctx, ch, lx, 68, 44, dark ? '#7a6a55' : '#ffd97a');
    ctx.restore();
  });
  seg(ctx, 230, 98, 230, 112, P.ink, 4);
  seg(ctx, 366, 98, 366, 112, P.ink, 4);

  // awning (muted stripes) + string lights
  for (let i = 0; i < 8; i++) {
    const ax = 156 + i * 36;
    poly(ctx, [[ax, 116], [ax + 36, 116], [ax + 42, 154], [ax - 6, 154]],
      i % 2 ? '#e8d9b0' : '#a85a3c');
    ctx.beginPath();
    ctx.arc(ax + 18, 154, 18, 0, Math.PI);
    ctx.fillStyle = i % 2 ? '#e8d9b0' : '#a85a3c'; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
  }
  seg(ctx, 156, 116, 444, 116, P.ink, 4);
  ctx.beginPath();
  ctx.moveTo(150, 168); ctx.quadraticCurveTo(298, 196, 446, 168);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 2.5; ctx.stroke();
  const bulbCols = [P.yellow, P.pink, '#9fd8c9', P.terra, P.yellow, P.pink, '#9fd8c9', P.terra, P.yellow];
  bulbCols.forEach((c, i) => {
    const u = i / (bulbCols.length - 1);
    const bx = 156 + u * 284;
    const by = 170 + Math.sin(u * Math.PI) * 22;
    ctx.save();
    ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.4);
    ctx.shadowColor = c; ctx.shadowBlur = 12;
    circ(ctx, bx, by + 7, 6, c);
    ctx.restore();
    seg(ctx, bx, by, bx, by + 3, P.ink, 3);
  });

  // lit window (diff: jendela) — warm glow vs dark
  const lit = !D('jendela');
  if (lit) {
    ctx.save();
    const g = ctx.createRadialGradient(110, 180, 6, 110, 180, 95);
    g.addColorStop(0, 'rgba(255,205,110,0.5)');
    g.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(110, 180, 95, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  jendela(ctx, 68, 132, 84, 96, lit ? '#ffca6a' : '#22332f');
  if (lit) { // silhouette of hanging plant + cup inside
    circ(ctx, 92, 168, 12, '#c97e35');
    seg(ctx, 92, 132, 92, 156, '#8a5a2b', 3);
    box(ctx, 118, 196, 20, 16, '#8a5a2b', 3);
  }
  // poster (diff: poster bg)
  box(ctx, 156, 130, 52, 82, D('poster') ? P.pink : P.yellow, 5);
  circ(ctx, 182, 158, 15, P.paper);
  circ(ctx, 182, 158, 9, '#8a5a3b'); // coffee cup top view
  txt(ctx, 'KOPI', 182, 192, 15, P.ink);
  seg(ctx, 166, 202, 198, 202, P.ink, 3);

  // clock (diff: jam) right top
  jamDinding(ctx, 520, 120, 34, D('jam') ? 22 : 21, 0);
  // small hanging sign right
  papan(ctx, 462, 168, 84, 34, '24 JAM', P.cream, P.teal);
  seg(ctx, 482, 168, 482, 156, P.ink, 3);
  seg(ctx, 526, 168, 526, 156, P.ink, 3);

  // serving opening with warm interior (center-right)
  box(ctx, 238, 196, 196, 150, '#f7c873', 8);
  box(ctx, 238, 196, 196, 150, 'rgba(0,0,0,0)', 8);
  // interior shelves silhouette
  seg(ctx, 252, 248, 420, 248, P.brown, 7);
  jar(ctx, 262, 212, 30, 36, '#e8b4b8', P.pinkD);
  jar(ctx, 302, 216, 28, 32, '#cfe0b8', P.sageD);
  botol(ctx, 342, 210, 24, 38, P.terra);
  jar(ctx, 376, 214, 30, 34, '#f3d9a4', P.brown);
  seg(ctx, 252, 306, 420, 306, P.brown, 7);
  for (let i = 0; i < 4; i++) {
    ell(ctx, 276 + i * 40, 292, 14, 15, i % 2 ? P.paper : '#bfe0d8');
  }
  lampuGantung(ctx, 336, 222, 44, true);
  // steam wisp from interior pot
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let k = 0; k <= 8; k++) {
    const yy = 338 - k * 6, xx = 398 + Math.sin(t * 2.2 + k * 0.8) * 5;
    if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke();
  ctx.restore();

  // counter (spoon rests on it) 
  box(ctx, 120, 388, 330, 46, P.brown, 8);
  box(ctx, 112, 372, 346, 20, P.woodL, 6); // counter top
  for (let i = 0; i < 6; i++) seg(ctx, 152 + i * 54, 396, 152 + i * 54, 428, P.brownD, 4);
  // items on counter: jars, teapot, cups, tissue
  jar(ctx, 128, 330, 34, 42, '#f3d9a4', P.red);
  jar(ctx, 268, 334, 32, 38, '#e8b4b8', P.teal);
  ell(ctx, 330, 356, 24, 17, P.tealL); // teapot
  tri(ctx, 350, 350, 368, 340, 352, 362, P.tealL);
  circ(ctx, 330, 338, 5, P.yellowD);
  for (const cx of [392, 420]) {
    poly(ctx, [[cx - 12, 356], [cx + 12, 356], [cx + 8, 372], [cx - 8, 372]], P.paper);
    ell(ctx, cx, 356, 12, 4, '#8a5a3b');
  }
  box(ctx, 224, 344, 36, 28, P.sage, 4); // tissue box
  ell(ctx, 242, 342, 11, 8, P.white);
  // legendary wooden spoon (diff: sendok, lost item)
  if (!D('sendok')) {
    ctx.save();
    ctx.translate(200, 380);
    ctx.rotate(-0.18);
    seg(ctx, -34, 0, 18, 0, P.ink, 13);
    seg(ctx, -34, 0, 18, 0, '#c98d54', 9);
    ell(ctx, 30, 0, 17, 11, '#c98d54');
    ell(ctx, 30, 0, 11, 6, '#a96f3c');
    circ(ctx, -36, 0, 6, P.terraD); // carved knob end
    ctx.restore();
  }
  // menu board left of counter
  papan(ctx, 52, 268, 62, 84, '', P.paper, P.brown);
  txt(ctx, 'MENU', 83, 284, 14, P.terraD);
  ['KOPI 5', 'TEH 3', 'MIE 8', 'NASI 10'].forEach((m, i) => {
    txt(ctx, m, 83, 304 + i * 14, 11, P.ink);
  });
  // crate + gas canister
  box(ctx, 64, 398, 54, 34, P.tealL, 5);
  for (let i = 0; i < 3; i++) botol(ctx, 72 + i * 17, 376, 14, 24, [P.terra, P.yellowD, P.sageD][i]);
  box(ctx, 462, 384, 28, 48, P.sageD, 9);
  box(ctx, 470, 372, 12, 14, P.greyD, 3);
  tanaman(ctx, 58, 452, 60);
  tanaman(ctx, 556, 448, 68);

  // bench with cat under it (diff: kucing)
  box(ctx, 252, 414, 140, 14, P.woodL, 6);
  box(ctx, 262, 428, 12, 44, P.brownD, 4);
  box(ctx, 370, 428, 12, 44, P.brownD, 4);
  box(ctx, 252, 382, 12, 36, P.brown, 4); // backrest posts
  box(ctx, 380, 382, 12, 36, P.brown, 4);
  box(ctx, 252, 378, 140, 12, P.wood, 5);
  // forgotten cup + book on bench
  poly(ctx, [[282, 400], [302, 400], [298, 414], [286, 414]], P.paper);
  box(ctx, 336, 402, 40, 12, P.red, 3);
  box(ctx, 340, 398, 32, 6, P.paper, 2);
  if (!D('kucing')) drawKucing(ctx, 320, 474, 84, 'tidur', t);

  // chair (diff: kursi pindah)
  const chairX = D('kursi') ? 472 : 420;
  box(ctx, chairX - 24, 382, 10, 52, P.brown, 4); // backrest posts
  box(ctx, chairX + 14, 382, 10, 52, P.brown, 4);
  box(ctx, chairX - 24, 382, 48, 12, P.terra, 5);
  box(ctx, chairX - 24, 404, 48, 10, P.terra, 5);
  box(ctx, chairX - 26, 428, 52, 13, P.terra, 6); // seat
  seg(ctx, chairX - 18, 441, chairX - 22, 474, P.brownD, 8);
  seg(ctx, chairX + 18, 441, chairX + 22, 474, P.brownD, 8);
  seg(ctx, chairX - 20, 460, chairX + 20, 460, P.brown, 5);

  // umbrella stand (diff: payung color)
  poly(ctx, [[502, 392], [542, 392], [536, 448], [508, 448]], P.teal);
  ell(ctx, 522, 392, 20, 7, P.tealL);
  // second (always sage-dark) umbrella behind
  seg(ctx, 532, 392, 540, 316, P.ink, 5);
  poly(ctx, [[516, 322], [564, 322], [540, 282]], '#5d7a52');
  // main umbrella, canopy centered (500,300)
  seg(ctx, 512, 392, 500, 306, P.ink, 5);
  ctx.beginPath();
  ctx.arc(500, 308, 46, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(477, 292, 454, 308);
  ctx.quadraticCurveTo(477, 296, 500, 308);
  ctx.quadraticCurveTo(523, 296, 546, 308);
  ctx.closePath();
  ctx.fillStyle = D('payung') ? P.sage : P.terra; ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  seg(ctx, 500, 262, 500, 248, P.ink, 5);
  circ(ctx, 500, 246, 5, P.yellowD);
  for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) {
    seg(ctx, 500, 266, 500 + Math.sin(a) * 44, 308 - Math.cos(a) * 6, 'rgba(58,42,30,0.35)', 3);
  }

  // puddles (diff: genangan count) with reflections
  const puddle = (px, py, pr, tint) => {
    ell(ctx, px, py, pr, pr * 0.3, '#4a7a72');
    ctx.save();
    ctx.globalAlpha = 0.55;
    ell(ctx, px - pr * 0.25, py - 2, pr * 0.42, pr * 0.12, tint);
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(px, py, pr * (0.55 + 0.12 * Math.sin(t * 2.4 + px)), pr * 0.17, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,243,214,0.5)'; ctx.lineWidth = 2.5; ctx.stroke();
  };
  puddle(84, 472, 42, '#ffd97a');
  if (!D('genangan')) puddle(150, 460, 46, '#ffb84d'); // center puddle (diff spot)
  puddle(222, 482, 38, '#9fd8c9');

  // rain streaks (deterministic, animated by t)
  const rndRain = seededRand(1234);
  ctx.save();
  ctx.strokeStyle = 'rgba(200,230,225,0.55)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const rx = rndRain() * 620 - 12;
    const speed = 340 + rndRain() * 160;
    const ry = ((rndRain() * 560 + t * speed) % 560) - 30;
    const len = 13 + rndRain() * 9;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - len * 0.28, ry + len);
    ctx.stroke();
  }
  ctx.restore();
  // splash rings on street
  const rndSplash = seededRand(99);
  ctx.save();
  ctx.strokeStyle = 'rgba(220,240,235,0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const sx = 20 + rndSplash() * 556;
    const ph = (t * 1.4 + rndSplash()) % 1;
    ctx.globalAlpha = 1 - ph;
    ctx.beginPath();
    ctx.ellipse(sx, 438 + rndSplash() * 54, 3 + ph * 9, (3 + ph * 9) * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
