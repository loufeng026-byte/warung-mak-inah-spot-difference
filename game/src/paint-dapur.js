// paint-dapur.js — Scene 1 "Dapur Subuh" (dawn kitchen), panel 596x500.

import {
  P, box, circ, ell, tri, poly, seg, txt, jar, botol, panci, tanaman,
  lampuGantung, jendela, jamDinding, kalender, rak, meja, kursi, seededRand,
} from './paint-kit.js';
import { drawKucing } from './characters.js';

function banana(ctx, x, y, len, bend) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + bend, y + len * 0.55, x + bend * 1.7, y + len);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + bend, y + len * 0.55, x + bend * 1.7, y + len);
  ctx.strokeStyle = P.yellow; ctx.lineWidth = 12; ctx.stroke();
  circ(ctx, x + bend * 1.7, y + len, 4, P.brownD);
}

function brassKey(ctx, x, y, s, color) {
  circ(ctx, x, y - s * 0.32, s * 0.3, 'rgba(0,0,0,0)'); // ring (outline only look)
  ctx.beginPath();
  ctx.arc(x, y - s * 0.32, s * 0.3, 0, Math.PI * 2);
  ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke();
  seg(ctx, x, y - s * 0.05, x, y + s * 0.55, P.ink, 10);
  seg(ctx, x, y - s * 0.05, x, y + s * 0.55, color, 6);
  seg(ctx, x, y + s * 0.34, x + s * 0.3, y + s * 0.34, color, 6);
  seg(ctx, x, y + s * 0.55, x + s * 0.26, y + s * 0.55, color, 6);
}

export function paintDapur(ctx, variant, t) {
  const D = (id) => variant.has(id);

  // --- room shell ---
  box(ctx, 0, 0, 596, 500, P.sageL, 0); // sage wall
  // cream tile backsplash band
  box(ctx, 0, 252, 596, 118, P.cream, 0);
  ctx.save();
  ctx.strokeStyle = '#e3d3ae'; ctx.lineWidth = 2;
  for (let x = 0; x <= 596; x += 42) { ctx.beginPath(); ctx.moveTo(x, 252); ctx.lineTo(x, 370); ctx.stroke(); }
  for (let y = 252; y <= 370; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(596, y); ctx.stroke(); }
  ctx.restore();
  seg(ctx, 0, 252, 596, 252, P.ink, 4);
  // floor
  box(ctx, 0, 420, 596, 80, '#c99a68', 0);
  ctx.save();
  ctx.strokeStyle = '#a97c4e'; ctx.lineWidth = 3;
  for (let x = -40; x < 640; x += 74) { ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x + 26, 420); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 458); ctx.lineTo(596, 458); ctx.stroke();
  ctx.restore();
  seg(ctx, 0, 420, 596, 420, P.ink, 4);
  // rug
  ell(ctx, 235, 462, 185, 30, P.terra);
  ell(ctx, 235, 462, 150, 21, P.yellow);
  ell(ctx, 235, 462, 108, 13, P.tealL);

  // --- window with dawn sky (right top) ---
  jendela(ctx, 452, 34, 112, 140, '#f7c873');
  ctx.save();
  ctx.beginPath(); ctx.rect(452, 34, 112, 140); ctx.clip();
  const sunY = 150 + Math.sin(t * 0.5) * 3;
  circ(ctx, 508, sunY, 26, '#ffdf8e'); // rising sun
  ell(ctx, 478, 168, 52, 16, P.sageD); // hill
  ell(ctx, 545, 172, 46, 14, P.sage);
  // birds
  for (const [bx, by] of [[478, 62], [500, 50], [528, 70]]) {
    const flap = Math.sin(t * 6 + bx) * 3;
    seg(ctx, bx - 8, by + flap, bx, by, P.ink, 3);
    seg(ctx, bx, by, bx + 8, by + flap, P.ink, 3);
  }
  ctx.restore();
  tanaman(ctx, 478, 186, 44); // plant on sill

  // --- clock (diff: jam) ---
  jamDinding(ctx, 110, 96, 40, D('jam') ? 6 : 5, 0);
  // small framed photo + calendar
  box(ctx, 168, 52, 44, 54, P.wood, 4);
  box(ctx, 174, 58, 32, 42, '#bfe0d8', 2);
  circ(ctx, 190, 74, 8, P.yellow);
  tri(ctx, 174, 100, 190, 82, 206, 100, P.sageD);
  kalender(ctx, 52, 196, 15);

  // --- shelf with jars (diff: toples lid) ---
  rak(ctx, 222, 118, 158, 2); // boards at y=118 and y=182
  // top board items (sit on y=118)
  botol(ctx, 236, 78, 24, 40, P.tealL);
  jar(ctx, 272, 84, 32, 34, '#e8b4b8', P.pinkD);
  botol(ctx, 318, 74, 26, 44, P.terra);
  jar(ctx, 350, 86, 28, 32, '#f3d9a4', P.brown);
  // bottom board items (sit on y=182); target jar centered ~(238,150)
  jar(ctx, 220, 138, 36, 44, '#f6e3b8', D('toples') ? P.teal : P.red);
  jar(ctx, 264, 142, 32, 40, '#cfe0b8', P.sageD);
  botol(ctx, 306, 140, 24, 42, '#a8c8d8');
  jar(ctx, 338, 144, 30, 38, '#f2c9a0', P.yellowD);
  // spice tins under shelf
  for (let i = 0; i < 4; i++) {
    box(ctx, 232 + i * 34, 208, 26, 30, [P.red, P.yellow, P.tealL, P.terra][i], 4);
    box(ctx, 232 + i * 34, 208, 26, 8, P.cream, 3);
  }
  seg(ctx, 226, 240, 374, 240, P.wood, 6);

  // --- hanging bananas (diff: pisang count) ---
  seg(ctx, 392, 40, 392, 86, P.ink, 4); // string
  circ(ctx, 392, 40, 5, P.brownD); // hook
  const nBanana = D('pisang') ? 3 : 5;
  const bends = [-26, -13, 0, 13, 26];
  const pick = nBanana === 5 ? bends : [-20, 0, 20];
  for (const b of pick) banana(ctx, 392, 92, 58, b);
  box(ctx, 384, 82, 16, 14, P.brown, 4); // stem

  // --- chili string by the window ---
  seg(ctx, 434, 196, 434, 292, P.brownD, 3);
  const rndChili = seededRand(77);
  for (let i = 0; i < 7; i++) {
    const cy = 206 + i * 13, side = i % 2 ? 1 : -1;
    ell(ctx, 434 + side * 9, cy, 6, 11, i % 3 === 2 ? P.leaf : P.red);
    void rndChili;
  }

  // --- hanging lamp ---
  lampuGantung(ctx, 300, 56, 62, true);

  // --- stove with pot + steam (left) ---
  box(ctx, 36, 322, 168, 104, P.teal, 10); // stove body
  box(ctx, 36, 322, 168, 20, P.tealL, 8);
  circ(ctx, 82, 332, 15, P.ink); // burners
  circ(ctx, 158, 332, 15, P.ink);
  // flame under pot
  const fl = 1 + Math.sin(t * 9) * 0.15;
  tri(ctx, 66, 322, 98, 322, 82, 322 - 16 * fl, '#f08c3a');
  tri(ctx, 74, 322, 90, 322, 82, 322 - 11 * fl, P.yellow);
  panci(ctx, 48, 272, 72, 50); // pot on left burner
  // kettle on right burner
  poly(ctx, [[140, 322], [182, 322], [174, 288], [148, 288]], P.grey);
  seg(ctx, 174, 300, 196, 284, P.ink, 7);
  seg(ctx, 174, 300, 196, 284, P.greyD, 4);
  ctx.beginPath();
  ctx.arc(161, 288, 15, Math.PI, Math.PI * 2);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  // oven door + knobs
  box(ctx, 58, 356, 124, 52, P.night, 8);
  box(ctx, 66, 364, 108, 36, '#3d6b63', 6);
  for (let i = 0; i < 3; i++) circ(ctx, 76 + i * 44, 348, 7, P.yellow);
  // steam curls above pot
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const sx = 64 + i * 20;
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) {
      const yy = 248 - k * 7;
      const xx = sx + Math.sin(t * 2.4 + i * 1.7 + k * 0.75) * 6;
      if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
  // hanging pan + ladle on tile wall
  circ(ctx, 226, 292, 22, P.greyD);
  circ(ctx, 226, 292, 16, P.grey);
  seg(ctx, 226, 270, 226, 256, P.ink, 5);
  seg(ctx, 262, 258, 262, 300, P.brown, 6);
  ell(ctx, 262, 308, 11, 8, P.woodL);

  // --- table with teapot + cups (center) ---
  meja(ctx, 252, 336, 176, 104);
  box(ctx, 252, 336, 176, 16, P.terra, 6); // tablecloth top
  for (let i = 0; i < 6; i++) tri(ctx, 258 + i * 29, 352, 272 + i * 29, 352, 265 + i * 29, 364, P.terra);
  // teapot
  ell(ctx, 312, 318, 27, 20, P.tealL);
  tri(ctx, 336, 312, 356, 300, 338, 326, P.tealL); // spout
  ctx.beginPath();
  ctx.arc(288, 316, 12, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  circ(ctx, 312, 297, 6, P.yellowD);
  // cups
  for (const cx of [368, 398]) {
    poly(ctx, [[cx - 13, 318], [cx + 13, 318], [cx + 9, 336], [cx - 9, 336]], P.paper);
    ell(ctx, cx, 318, 13, 4, '#8a5a3b');
    ell(ctx, cx, 338, 16, 4, P.sage);
  }
  // fruit bowl
  poly(ctx, [[262, 326], [298, 326], [290, 338], [270, 338]], P.brown);
  circ(ctx, 272, 320, 9, P.orange);
  circ(ctx, 286, 316, 9, P.red);
  circ(ctx, 293, 322, 8, P.yellow);
  // mortar (cobek) on table corner
  ell(ctx, 420, 330, 17, 9, P.greyD);
  ell(ctx, 420, 327, 12, 6, P.red);
  seg(ctx, 428, 324, 440, 308, P.brown, 7);
  kursi(ctx, 282, 452, 62, P.sageD);
  kursi(ctx, 402, 452, 62, P.terra);

  // --- plates rack (right wall) ---
  box(ctx, 446, 216, 128, 12, P.woodL, 4);
  for (let i = 0; i < 4; i++) {
    ell(ctx, 466 + i * 30, 196, 13, 21, i % 2 ? '#bfe0d8' : P.paper);
    ell(ctx, 466 + i * 30, 196, 8, 14, i % 2 ? P.paper : '#f3d9a4');
  }
  jar(ctx, 452, 244, 30, 36, '#e8b4b8', P.pinkD);
  botol(ctx, 494, 246, 24, 34, P.yellowD);
  box(ctx, 528, 252, 40, 28, P.sage, 4); // tissue box
  ell(ctx, 548, 250, 12, 8, P.white);

  // --- key hook board (diff: kunci) ---
  box(ctx, 428, 316, 116, 118, P.wood, 10);
  box(ctx, 436, 324, 100, 102, P.cream2, 8);
  txt(ctx, 'KUNCI', 486, 338, 15, P.brownD);
  // side hooks with small keys (always present)
  for (const hx of [452, 520]) {
    circ(ctx, hx, 356, 5, P.brownD);
    brassKey(ctx, hx, 382, 34, hx === 452 ? P.greyD : '#b08a4f');
  }
  // center hook + the brass key (lost item)
  circ(ctx, 470, 356, 5, P.brownD);
  if (!D('kunci')) brassKey(ctx, 470, 392, 46, '#d9a83c');
  // spare hook row bottom
  for (const hx of [452, 486, 520]) circ(ctx, hx, 420, 4, P.brownD);
  seg(ctx, 452, 420, 452, 434, P.red, 5); // ribbon tag
  tri(ctx, 446, 434, 458, 434, 452, 444, P.red);

  // --- extras: broom, bucket, plant, socket ---
  seg(ctx, 22, 300, 34, 402, P.brown, 6);
  poly(ctx, [[24, 402], [46, 402], [52, 442], [18, 442]], '#d9b96a');
  poly(ctx, [[552, 446], [588, 446], [582, 486], [558, 486]], P.tealL); // bucket
  ell(ctx, 570, 446, 18, 6, '#bfe0d8');
  tanaman(ctx, 566, 420, 58);
  box(ctx, 540, 300, 22, 30, P.paper, 4); // wall socket
  circ(ctx, 547, 312, 3, P.ink);
  circ(ctx, 555, 312, 3, P.ink);

  // --- sleeping cat (diff: kucing pindah) ---
  drawKucing(ctx, D('kucing') ? 310 : 150, 446, 92, 'tidur', t);
}
