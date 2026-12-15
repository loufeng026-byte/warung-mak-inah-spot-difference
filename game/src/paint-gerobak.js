// paint-gerobak.js — Scene 3 "Gerobak Sayur" (vegetable cart), panel 596x500.

import {
  P, box, circ, ell, tri, poly, seg, txt, papan, tanaman, awan, rumput, batu,
  seededRand,
} from './paint-kit.js';
import { drawKucing } from './characters.js';

function crate(ctx, x, y, w, h, color) {
  box(ctx, x, y, w, h, color, 6);
  seg(ctx, x + 4, y + h * 0.38, x + w - 4, y + h * 0.38, P.brownD, 4);
  seg(ctx, x + 4, y + h * 0.72, x + w - 4, y + h * 0.72, P.brownD, 4);
  for (const fx of [0.18, 0.5, 0.82]) {
    seg(ctx, x + w * fx, y + 4, x + w * fx, y + h - 4, 'rgba(58,42,30,0.35)', 4);
  }
}

function carrot(ctx, x, y, s, tilt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  // leafy top
  for (const a of [-0.5, -0.15, 0.2, 0.55]) {
    seg(ctx, 0, -s * 0.1, Math.sin(a) * s * 0.5, -s * 0.1 - Math.cos(a) * s * 0.55, P.leaf, 5);
    ell(ctx, Math.sin(a) * s * 0.52, -s * 0.12 - Math.cos(a) * s * 0.58, s * 0.1, s * 0.2, P.leafL);
  }
  tri(ctx, -s * 0.24, 0, s * 0.24, 0, 0, s * 1.05, '#e87e2e');
  seg(ctx, -s * 0.14, s * 0.3, s * 0.1, s * 0.3, P.terraD, 4);
  seg(ctx, -s * 0.09, s * 0.58, s * 0.07, s * 0.58, P.terraD, 4);
  ctx.restore();
}

function leafyBundle(ctx, x, y, s) {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.45;
    ell(ctx, x + Math.cos(a) * s * 0.4, y + Math.sin(a) * s * 0.42, s * 0.22, s * 0.42,
      i % 2 ? P.leaf : P.leafL);
  }
  seg(ctx, x - s * 0.16, y + s * 0.28, x + s * 0.16, y + s * 0.28, P.terraD, 6); // tie
}

export function paintGerobak(ctx, variant, t) {
  const D = (id) => variant.has(id);

  // --- morning street background ---
  box(ctx, 0, 0, 596, 500, '#fdeec9', 0);
  circ(ctx, 56, 48, 25, P.yellow);
  awan(ctx, 150, 38, 70, P.white);
  awan(ctx, 492, 34, 62, P.white);
  // houses
  for (const [hx, hw, wall, roof] of [[-6, 132, '#f3d9a4', P.terra], [478, 128, '#dfe6c8', P.tealL]]) {
    box(ctx, hx, 196, hw, 238, wall, 4);
    poly(ctx, [[hx - 8, 200], [hx + hw / 2, 138], [hx + hw + 8, 200]], roof);
    box(ctx, hx + hw * 0.16, 238, 38, 46, '#bfe0d8', 4);
    seg(ctx, hx + hw * 0.16 + 19, 238, hx + hw * 0.16 + 19, 284, P.wood, 5);
    box(ctx, hx + hw * 0.58, 322, 44, 112, P.brown, 5);
    circ(ctx, hx + hw * 0.58 + 34, 380, 5, P.yellow);
  }
  // trees
  for (const tx of [128, 468]) {
    seg(ctx, tx, 434, tx, 330, P.brownD, 13);
    seg(ctx, tx, 368, tx - 30, 322, P.brownD, 8);
    seg(ctx, tx, 356, tx + 32, 314, P.brownD, 8);
    circ(ctx, tx - 34, 300, 36, P.sageD);
    circ(ctx, tx + 34, 296, 38, P.sage);
    circ(ctx, tx, 262, 44, P.leafL);
    circ(ctx, tx - 12, 288, 7, P.red);
    circ(ctx, tx + 22, 272, 7, P.red);
    circ(ctx, tx + 6, 308, 7, P.yellow);
  }
  // street
  box(ctx, 0, 434, 596, 66, '#d8c49a', 0);
  seg(ctx, 0, 434, 596, 434, P.ink, 4);
  for (let x = 20; x < 596; x += 96) box(ctx, x, 468, 48, 8, P.cream, 4);
  rumput(ctx, 4, 436, 110);
  rumput(ctx, 486, 436, 106);
  batu(ctx, 36, 488, 28);
  batu(ctx, 566, 490, 32);

  // --- cart umbrella (diff: payung color) ---
  const umbA = D('payung') ? '#e8913a' : P.sage;
  const umbB = D('payung') ? '#f2a95c' : P.sageL;
  seg(ctx, 298, 128, 298, 318, P.brownD, 8); // center pole
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(298, 150, 162, 92, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 8; i++) {
    box(ctx, 136 + i * 41, 40, 41, 116, i % 2 ? umbB : umbA, 0);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(298, 150, 162, 92, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4.5; ctx.stroke();
  // scalloped rim
  for (let i = 0; i < 8; i++) {
    const sx = 156 + i * 41;
    ctx.beginPath();
    ctx.arc(sx, 150, 20, 0, Math.PI);
    ctx.fillStyle = i % 2 ? umbB : umbA; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
  }
  seg(ctx, 298, 60, 298, 42, P.ink, 5);
  circ(ctx, 298, 38, 7, P.terraD); // finial
  // bird perched on umbrella
  const hop = Math.abs(Math.sin(t * 2.2)) * 3;
  ell(ctx, 392, 84 - hop, 13, 10, P.tealL);
  circ(ctx, 404, 76 - hop, 8, P.tealL);
  tri(ctx, 411, 74 - hop, 420, 77 - hop, 411, 80 - hop, P.yellowD);
  circ(ctx, 406, 74 - hop, 2.5, P.ink);
  tri(ctx, 380, 80 - hop, 366, 72 - hop, 378, 90 - hop, P.teal);

  // side poles (ribbon pole right, garlic pole left)
  seg(ctx, 176, 150, 176, 316, P.brownD, 7);
  seg(ctx, 420, 150, 420, 316, P.brownD, 7);
  // garlic braid on left pole
  seg(ctx, 176, 168, 176, 252, P.brown, 3);
  for (let i = 0; i < 5; i++) {
    ell(ctx, 176 + (i % 2 ? 8 : -8), 182 + i * 16, 9, 12, P.paper);
  }
  // pink ribbon bow on right pole (diff: pita, lost item)
  if (!D('pita')) {
    poly(ctx, [[420, 180], [392, 162], [390, 196]], P.pink);
    poly(ctx, [[420, 180], [448, 162], [450, 196]], P.pink);
    poly(ctx, [[414, 188], [404, 220], [420, 212]], P.pinkD);
    poly(ctx, [[426, 188], [436, 220], [420, 212]], P.pinkD);
    circ(ctx, 420, 180, 10, P.pinkD);
    circ(ctx, 420, 180, 4, P.yellow);
  }
  // hanging plastic bags from umbrella rim
  for (const bx of [212, 386]) {
    const sway = Math.sin(t * 1.8 + bx) * 3;
    seg(ctx, bx, 162, bx + sway, 182, P.ink, 3);
    poly(ctx, [[bx + sway - 15, 182], [bx + sway + 15, 182],
               [bx + sway + 11, 216], [bx + sway - 11, 216]], '#f6e3b8');
    circ(ctx, bx + sway, 196, 8, P.leafL);
  }
  // onion string near center pole
  seg(ctx, 322, 170, 322, 238, P.brown, 3);
  for (let i = 0; i < 4; i++) circ(ctx, 322 + (i % 2 ? 7 : -7), 186 + i * 16, 10, '#c98bb0');

  // --- cart body ---
  box(ctx, 146, 306, 310, 96, P.wood, 8); // bed
  box(ctx, 138, 292, 326, 20, P.woodL, 6); // bed rim
  for (let i = 0; i < 6; i++) seg(ctx, 186 + i * 48, 316, 186 + i * 48, 394, P.brown, 4);
  papan(ctx, 238, 356, 124, 34, 'SAYUR SEGAR', P.teal, P.cream);
  // push handles right
  seg(ctx, 456, 330, 506, 306, P.brownD, 9);
  seg(ctx, 456, 366, 506, 348, P.brownD, 9);
  seg(ctx, 506, 306, 506, 348, P.brownD, 8);
  // support legs
  seg(ctx, 176, 402, 166, 452, P.brownD, 10);
  seg(ctx, 428, 402, 438, 452, P.brownD, 10);
  // big spoked wheel
  circ(ctx, 300, 438, 47, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(300, 438, 47, 0, Math.PI * 2);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 8; ctx.stroke();
  ctx.beginPath(); ctx.arc(300, 438, 40, 0, Math.PI * 2);
  ctx.strokeStyle = P.grey; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    seg(ctx, 300, 438, 300 + Math.cos(a) * 44, 438 + Math.sin(a) * 44, P.greyD, 3.5);
  }
  circ(ctx, 300, 438, 9, P.terraD);
  // small front wheel
  circ(ctx, 452, 456, 24, 'rgba(0,0,0,0)');
  ctx.beginPath(); ctx.arc(452, 456, 24, 0, Math.PI * 2);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 7; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    seg(ctx, 452, 456, 452 + Math.cos(a) * 21, 456 + Math.sin(a) * 21, P.greyD, 3);
  }
  circ(ctx, 452, 456, 6, P.terraD);

  // --- back row crates ---
  // carrots (diff: wortel count), crate centered ~(180,300)
  const carrotXs = D('wortel') ? [142, 158, 190, 222] : [142, 158, 174, 190, 206, 222];
  carrotXs.forEach((cx, i) => carrot(ctx, cx, 272, 44, (i % 3 - 1) * 0.09));
  crate(ctx, 126, 292, 112, 52, '#c98d54');
  papan(ctx, 146, 306, 72, 24, 'WORTEL', P.cream, P.terraD);
  // leafy greens back-right
  leafyBundle(ctx, 356, 272, 52);
  leafyBundle(ctx, 398, 268, 56);
  leafyBundle(ctx, 436, 274, 48);
  crate(ctx, 332, 292, 118, 52, '#b07a4a');
  papan(ctx, 356, 306, 72, 24, 'BAYAM', P.cream, P.teal);
  // cabbage pile center-back
  circ(ctx, 262, 282, 24, '#cfe0b8');
  circ(ctx, 262, 282, 15, '#e4efc9');
  circ(ctx, 306, 286, 20, '#cfe0b8');
  circ(ctx, 306, 286, 12, '#e4efc9');

  // --- front row ---
  // chili pile front-left
  crate(ctx, 152, 346, 92, 44, '#c98d54');
  const rndChili = seededRand(31);
  for (let i = 0; i < 12; i++) {
    const cx = 164 + rndChili() * 68, cy = 338 + rndChili() * 14;
    ell(ctx, cx, cy, 5, 11, i % 4 === 3 ? P.leaf : P.red);
  }
  // tomatoes front-center (diff: tomat color), target at (300,330)
  const tomato = (tx, ty, col) => {
    circ(ctx, tx, ty, 17, col);
    tri(ctx, tx - 8, ty - 14, tx + 8, ty - 14, tx, ty - 22, P.leaf);
    ctx.save(); ctx.globalAlpha = 0.4;
    ell(ctx, tx - 6, ty - 6, 5, 4, P.white);
    ctx.restore();
  };
  tomato(266, 352, P.red);
  tomato(334, 352, P.red);
  tomato(300, 358, '#e0664f');
  tomato(266, 330, P.red);
  tomato(334, 330, '#e0664f');
  tomato(300, 330, D('tomat') ? '#7fae63' : P.red); // target tomato on top
  crate(ctx, 244, 362, 112, 34, '#b07a4a');
  papan(ctx, 268, 368, 64, 22, 'TOMAT', P.cream, P.red);
  // corn front-right
  crate(ctx, 362, 346, 92, 44, '#c98d54');
  for (let i = 0; i < 4; i++) {
    const cx = 380 + i * 20;
    ell(ctx, cx, 332, 10, 24, P.yellow);
    seg(ctx, cx - 4, 314, cx - 4, 348, P.yellowD, 3);
    seg(ctx, cx + 4, 314, cx + 4, 348, P.yellowD, 3);
    poly(ctx, [[cx - 9, 348], [cx, 330], [cx - 2, 354]], P.leafL);
    poly(ctx, [[cx + 9, 348], [cx, 330], [cx + 2, 354]], P.leaf);
  }
  // money box + towel on bed edge
  box(ctx, 448, 268, 40, 26, P.teal, 5);
  circ(ctx, 468, 281, 6, P.yellow);
  poly(ctx, [[150, 316], [178, 316], [174, 352], [154, 352]], '#bfe0d8');
  seg(ctx, 154, 330, 176, 330, P.tealL, 4);

  // --- hanging scale (diff: timbangan needle) ---
  seg(ctx, 420, 158, 504, 158, P.brownD, 7); // arm from ribbon pole
  seg(ctx, 420, 196, 492, 158, P.brownD, 5); // brace
  seg(ctx, 470, 158, 470, 226, P.ink, 4); // hanger
  circ(ctx, 470, 260, 34, P.cream); // dial
  circ(ctx, 470, 260, 34, 'rgba(0,0,0,0)');
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
    seg(ctx, 470 + Math.cos(a) * 24, 260 + Math.sin(a) * 24,
        470 + Math.cos(a) * 30, 260 + Math.sin(a) * 30, P.ink, i % 5 === 0 ? 4 : 2.5);
  }
  const needleA = D('timbangan') ? -0.5 : -2.2; // radians from center
  seg(ctx, 470, 260, 470 + Math.cos(needleA) * 26, 260 + Math.sin(needleA) * 26, P.red, 5);
  circ(ctx, 470, 260, 6, P.terraD);
  txt(ctx, 'kg', 470, 282, 13, P.brownD);
  // pan with greens below dial
  seg(ctx, 470, 294, 438, 326, P.ink, 3);
  seg(ctx, 470, 294, 502, 326, P.ink, 3);
  leafyBundle(ctx, 470, 318, 40);
  ctx.beginPath();
  ctx.ellipse(470, 330, 38, 12, 0, 0, Math.PI);
  ctx.closePath();
  ctx.fillStyle = P.grey; ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  ell(ctx, 470, 330, 38, 9, P.greyD);

  // --- ground props ---
  // woven basket (diff: keranjang)
  if (!D('keranjang')) {
    poly(ctx, [[68, 398], [152, 398], [140, 452], [80, 452]], '#cfa06e');
    for (let i = 0; i < 4; i++) {
      seg(ctx, 72 + i * 2, 412 + i * 12, 148 - i * 2, 412 + i * 12, P.brown, 4);
    }
    for (let i = 0; i < 6; i++) {
      seg(ctx, 82 + i * 12, 400, 86 + i * 10, 450, 'rgba(107,66,41,0.55)', 4);
    }
    ell(ctx, 110, 398, 42, 10, '#e8c491');
    // vegetables inside basket
    circ(ctx, 92, 390, 14, '#cfe0b8');
    circ(ctx, 122, 388, 13, P.red);
    carrot(ctx, 110, 386, 30, 0.15);
  }
  // potato sack left
  poly(ctx, [[16, 452], [22, 408], [58, 408], [64, 452]], '#b8a888');
  ell(ctx, 40, 408, 19, 8, '#9c8c6c');
  circ(ctx, 32, 402, 10, '#d9b96a');
  circ(ctx, 50, 400, 9, '#c9a85c');
  // eggplant crate right ground
  crate(ctx, 466, 428, 96, 40, '#b07a4a');
  for (let i = 0; i < 4; i++) {
    const ex = 484 + i * 22;
    ell(ctx, ex, 420, 10, 20, '#6b4a7a');
    tri(ctx, ex - 8, 404, ex + 8, 404, ex, 394, P.leaf);
  }
  // price sign on stick (diff: harga)
  seg(ctx, 520, 404, 520, 452, P.brownD, 7);
  papan(ctx, 458, 356, 124, 48, D('harga') ? 'BAYAM 4RB' : 'BAYAM 3RB', P.yellow, P.ink);
  // bucket + stool + cat
  poly(ctx, [[196, 448], [230, 448], [224, 484], [202, 484]], P.tealL);
  ell(ctx, 213, 448, 17, 6, '#bfe0d8');
  tanaman(ctx, 576, 452, 58);
  drawKucing(ctx, 392, 492, 62, 'jalan', t);
}
