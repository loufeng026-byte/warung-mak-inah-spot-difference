// paint-ruangtamu.js — Scene 5 "Ruang Tamu Sore" (596x500 panel-local).
// variant: Set of ACTIVE difference ids (right panel); left panel passes empty Set.
import { P, box, circ, ell, tri, poly, seg, txt, jar, botol, tanaman, lampuGantung, jamDinding, kalender, papan, seededRand } from './paint-kit.js';
import { drawKucing } from './characters.js';

function bookRow(ctx, x, yBase, n, seed) {
  const rnd = seededRand(seed);
  const colors = [P.terra, P.teal, P.yellow, P.sageD, P.red, P.brown, P.pinkD];
  let bx = x;
  for (let i = 0; i < n; i++) {
    const w = 13 + rnd() * 7;
    const h = 42 + rnd() * 14;
    const lean = i === n - 1 ? 0.16 : 0;
    ctx.save();
    ctx.translate(bx + w / 2, yBase);
    ctx.rotate(lean);
    box(ctx, -w / 2, -h, w, h, colors[i % colors.length], 3);
    seg(ctx, -w / 2 + 3, -h + 9, w / 2 - 3, -h + 9, P.cream, 3);
    seg(ctx, -w / 2 + 3, -12, w / 2 - 3, -12, P.cream, 3);
    ctx.restore();
    bx += w + 3;
  }
  return bx;
}

function bookStack(ctx, x, yBase, count) {
  const colors = [P.teal, P.terra, P.yellow, P.red];
  const widths = [62, 56, 60, 50];
  for (let i = 0; i < count; i++) {
    const w = widths[i];
    const y = yBase - (i + 1) * 20;
    const off = (i % 2 ? 3 : -3);
    box(ctx, x - w / 2 + off, y, w, 20, colors[i], 4);
    box(ctx, x - w / 2 + off + 5, y + 4, w - 16, 12, P.paper, 2);
    seg(ctx, x - w / 2 + off + 10, y + 10, x + w / 2 + off - 16, y + 10, P.grey, 2.5);
  }
}

function familyPhoto(ctx, x, y, tilted) {
  ctx.save();
  ctx.translate(x, y);
  if (tilted) ctx.rotate(-0.15);
  box(ctx, -42, -40, 84, 80, P.brownD, 5); // frame
  box(ctx, -34, -32, 68, 64, '#cfe6d2', 3); // photo sky
  ctx.save();
  ctx.beginPath(); ctx.rect(-34, -32, 68, 64); ctx.clip();
  ell(ctx, 0, 36, 42, 15, P.sage); // ground in photo
  circ(ctx, 24, -20, 8, P.yellow); // sun in photo
  // simple chibi family: father, mother, child
  const people = [
    { px: -18, h: 34, shirt: P.teal, hair: P.ink },
    { px: 2, h: 32, shirt: P.terra, hair: P.brownD },
    { px: 19, h: 22, shirt: P.yellow, hair: P.ink },
  ];
  for (const p of people) {
    box(ctx, p.px - 8, 30 - p.h, 16, p.h - 12, p.shirt, 6); // body
    circ(ctx, p.px, 24 - p.h, 10, P.skin); // head
    ctx.beginPath();
    ctx.arc(p.px, 22 - p.h, 10, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = p.hair; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.stroke();
    circ(ctx, p.px - 3.5, 25 - p.h, 1.6, P.ink);
    circ(ctx, p.px + 3.5, 25 - p.h, 1.6, P.ink);
    ctx.beginPath(); ctx.arc(p.px, 27 - p.h, 4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore(); // unclip photo contents
  ctx.restore();
}

function vaseFlowers(ctx, x, y, t) {
  // x,y = vase center; blooms sway gently
  const sway = Math.sin(t * 1.2) * 2.5;
  const blooms = [
    [-24, -58, P.red], [0, -70, P.yellow], [24, -56, P.pink],
    [-12, -44, P.terra], [14, -42, P.red],
  ];
  for (const [dx, dy] of blooms) {
    seg(ctx, x, y - 14, x + dx + sway, y + dy + 8, P.leaf, 4);
  }
  ell(ctx, x - 18 + sway, y - 34, 11, 6, P.leafL);
  ell(ctx, x + 18 + sway, y - 30, 11, 6, P.leaf);
  poly(ctx, [[x - 13, y - 18], [x + 13, y - 18], [x + 19, y + 16],
             [x + 12, y + 30], [x - 12, y + 30], [x - 19, y + 16]], P.teal);
  seg(ctx, x - 15, y + 2, x + 15, y + 2, P.yellow, 5);
  ell(ctx, x, y - 18, 14, 5, P.tealL);
  for (const [dx, dy, c] of blooms) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circ(ctx, x + dx + sway + Math.cos(a) * 7, y + dy + Math.sin(a) * 7, 6.5, c);
    }
    circ(ctx, x + dx + sway, y + dy, 4.5, P.cream);
  }
}

function glasses(ctx, x, y) {
  seg(ctx, x - 16, y - 4, x - 34, y - 12, P.ink, 4); // temples
  seg(ctx, x + 16, y - 4, x + 34, y - 12, P.ink, 4);
  circ(ctx, x - 16, y, 14, 'rgba(207,230,210,0.55)');
  circ(ctx, x + 16, y, 14, 'rgba(207,230,210,0.55)');
  ctx.beginPath(); ctx.arc(x, y - 6, 7, Math.PI * 1.1, Math.PI * 1.9);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke(); // bridge
  seg(ctx, x - 22, y + 6, x - 12, y - 7, P.white, 3.5); // glints
  seg(ctx, x + 10, y + 6, x + 20, y - 7, P.white, 3.5);
}

function teapot(ctx, x, y, t) {
  // steam curls
  ctx.save();
  ctx.globalAlpha = 0.65;
  for (let i = 0; i < 2; i++) {
    const sx = x - 6 + i * 13;
    const lift = ((t * 14 + i * 18) % 30);
    ctx.beginPath();
    ctx.arc(sx + Math.sin(t * 2 + i * 2) * 3, y - 34 - lift, 5 + lift * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = P.white; ctx.fill();
  }
  ctx.restore();
  ell(ctx, x, y, 27, 21, P.terra);
  poly(ctx, [[x - 24, y - 6], [x - 42, y - 18], [x - 38, y - 2], [x - 22, y + 6]], P.terraD); // spout
  ctx.beginPath(); ctx.arc(x + 28, y - 2, 13, -Math.PI * 0.55, Math.PI * 0.55);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke(); // handle
  ell(ctx, x, y - 19, 15, 7, P.terraD); // lid
  circ(ctx, x, y - 26, 5.5, P.yellow);
  seg(ctx, x - 20, y + 8, x + 20, y + 8, P.cream, 4);
}

function cup(ctx, x, y, color) {
  poly(ctx, [[x - 13, y - 9], [x + 13, y - 9], [x + 9, y + 10], [x - 9, y + 10]], color);
  ell(ctx, x, y - 9, 13, 4.5, '#7a4a2b'); // tea
  ctx.beginPath(); ctx.arc(x + 15, y, 7, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  ell(ctx, x, y + 13, 16, 4, P.cream); // saucer
}

export function paintRuangTamu(ctx, variant, t) {
  const D = (id) => variant.has(id);

  // --- wall + floor ---
  ctx.fillStyle = P.cream;
  ctx.fillRect(0, 0, 596, 500);
  ctx.fillStyle = P.cream2;
  ctx.fillRect(0, 0, 596, 26); // crown band
  seg(ctx, 0, 26, 596, 26, P.woodL, 5);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(0, 326, 596, 58); // wainscot
  seg(ctx, 0, 326, 596, 326, P.woodL, 6);
  for (let x = 30; x < 596; x += 74) seg(ctx, x, 334, x, 378, '#d8c9a4', 4);
  ctx.fillStyle = P.woodL;
  ctx.fillRect(0, 384, 596, 116); // floor
  for (let y = 404; y < 500; y += 24) seg(ctx, 0, y, 596, y, P.wood, 3.5);
  for (let x = 46; x < 596; x += 92) seg(ctx, x, 384, x - 14, 500, P.wood, 3);
  box(ctx, 0, 376, 596, 10, P.brown, 2); // skirting

  // afternoon light spilling from the window
  ctx.save();
  ctx.globalAlpha = 0.22;
  poly(ctx, [[30, 70], [104, 70], [300, 430], [120, 452]], P.glow);
  ctx.restore();

  // --- window (left) ---
  box(ctx, 16, 50, 92, 244, P.wood, 6);
  box(ctx, 24, 58, 76, 228, '#f7d98b', 3); // afternoon sky
  circ(ctx, 76, 96, 17, P.yellow);
  ell(ctx, 44, 250, 44, 30, P.sage);
  ell(ctx, 92, 266, 40, 26, P.sageD);
  poly(ctx, [[30, 196], [62, 168], [94, 196]], P.terra); // neighbour roof
  box(ctx, 40, 194, 44, 34, P.cream2, 3);
  seg(ctx, 62, 58, 62, 286, P.wood, 7);
  seg(ctx, 24, 172, 100, 172, P.wood, 7);
  box(ctx, 8, 292, 108, 12, P.woodL, 4); // sill
  tanaman(ctx, 40, 292, 44); // plant on the sill

  // --- wall decor ---
  kalender(ctx, 262, 112, 15);
  papan(ctx, 200, 152, 124, 40, 'NGOPI DULU', P.teal, P.cream);
  circ(ctx, 356, 92, 17, P.terra); // decorative plates
  circ(ctx, 356, 92, 10, P.cream);
  circ(ctx, 392, 126, 13, P.sageD);
  circ(ctx, 392, 126, 7, P.cream);
  // hanging plant
  seg(ctx, 416, 26, 416, 62, P.brownD, 3.5);
  poly(ctx, [[398, 62], [434, 62], [426, 88], [406, 88]], P.terra);
  for (let i = 0; i < 5; i++) {
    const vx = 402 + i * 7;
    const vl = 34 + (i % 3) * 16 + Math.sin(t * 1.3 + i) * 2;
    seg(ctx, vx, 84, vx + (i - 2) * 4, 84 + vl, P.leaf, 3.5);
    circ(ctx, vx + (i - 2) * 4, 88 + vl, 5, P.leafL);
  }
  lampuGantung(ctx, 298, 56, 56, true);

  // wall shelf with jars + radio
  box(ctx, 196, 244, 150, 11, P.woodL, 4);
  seg(ctx, 212, 255, 212, 272, P.brownD, 6);
  seg(ctx, 330, 255, 330, 272, P.brownD, 6);
  jar(ctx, 206, 206, 30, 38, P.yellow, P.terraD);
  jar(ctx, 242, 212, 26, 32, P.pink, P.teal);
  botol(ctx, 274, 210, 24, 34, P.tealL);
  box(ctx, 304, 208, 40, 36, P.terra, 6); // radio
  circ(ctx, 316, 226, 9, P.cream);
  circ(ctx, 336, 218, 4, P.yellow);
  circ(ctx, 336, 232, 4, P.yellow);
  seg(ctx, 340, 208, 362, 178, P.ink, 3.5); // antenna

  // --- wall clock (diff: 16:00 -> 17:00) ---
  jamDinding(ctx, 470, 100, 36, D('jam') ? 17 : 16, 0);

  // --- bookshelf (right) ---
  box(ctx, 470, 148, 116, 302, P.brown, 6);
  box(ctx, 479, 157, 98, 284, '#e8dcc0', 4);
  box(ctx, 470, 220, 116, 11, P.woodL, 4);
  box(ctx, 470, 294, 116, 11, P.woodL, 4);
  box(ctx, 470, 416, 116, 11, P.woodL, 4);
  bookRow(ctx, 486, 220, 5, 31);
  tanaman(ctx, 556, 220, 52);
  bookRow(ctx, 486, 294, 4, 97);
  jar(ctx, 540, 256, 28, 38, P.sageL, P.terraD);
  tanaman(ctx, 558, 420, 56); // small plant, lower shelf
  // book stack (diff: 4 -> 3), centered on (500,380)
  bookStack(ctx, 506, 420, D('buku') ? 3 : 4);

  // --- rug ---
  ell(ctx, 292, 460, 238, 40, P.terra);
  ell(ctx, 292, 460, 214, 32, '#e3a37c');
  ell(ctx, 292, 460, 182, 24, P.cream2);
  for (let i = 0; i < 7; i++) {
    const dx = 150 + i * 48;
    poly(ctx, [[dx, 448], [dx + 13, 460], [dx, 472], [dx - 13, 460]], P.teal);
  }

  // --- sofa ---
  box(ctx, 84, 282, 252, 104, P.sageD, 18); // back
  box(ctx, 96, 294, 108, 76, P.sage, 14); // back cushions
  box(ctx, 212, 294, 108, 76, P.sage, 14);
  box(ctx, 92, 366, 116, 44, '#aabd93', 12); // seat cushions
  box(ctx, 214, 366, 116, 44, '#aabd93', 12);
  box(ctx, 68, 318, 46, 112, P.sageD, 16); // arms
  box(ctx, 306, 318, 46, 112, P.sageD, 16);
  box(ctx, 84, 406, 252, 30, P.sageD, 10); // base
  seg(ctx, 104, 436, 100, 458, P.brownD, 9);
  seg(ctx, 316, 436, 320, 458, P.brownD, 9);
  // throw blanket over the right arm
  poly(ctx, [[308, 322], [348, 322], [344, 392], [330, 392], [332, 352], [314, 352]], P.yellow);
  seg(ctx, 314, 340, 346, 340, P.terra, 5);
  seg(ctx, 332, 392, 332, 404, P.terraD, 4);
  seg(ctx, 342, 392, 342, 404, P.terraD, 4);
  // cushions: diff cushion at (180,350) terracotta -> sage
  ctx.save();
  ctx.translate(180, 350); ctx.rotate(-0.07);
  box(ctx, -36, -34, 72, 68, D('bantal') ? P.sage : P.terra, 16);
  circ(ctx, 0, 0, 5, P.cream);
  seg(ctx, -28, -26, 28, 26, 'rgba(58,42,30,0.25)', 3);
  ctx.restore();
  ctx.save();
  ctx.translate(268, 352); ctx.rotate(0.08);
  box(ctx, -30, -30, 60, 60, P.yellow, 15);
  circ(ctx, 0, 0, 4.5, P.terraD);
  ctx.restore();
  // open book left on the sofa
  poly(ctx, [[112, 392], [140, 384], [140, 404], [112, 410]], P.paper);
  poly(ctx, [[168, 392], [140, 384], [140, 404], [168, 410]], P.cream2);
  seg(ctx, 140, 384, 140, 404, P.grey, 3);

  // --- side table + vase (diff: vase absent) ---
  ell(ctx, 290, 330, 42, 12, P.woodL);
  seg(ctx, 262, 336, 256, 424, P.brownD, 8);
  seg(ctx, 318, 336, 324, 424, P.brownD, 8);
  seg(ctx, 258, 398, 322, 398, P.brown, 6);
  ell(ctx, 290, 328, 30, 8, P.cream); // doily
  if (!D('vas')) vaseFlowers(ctx, 290, 300, t);
  else cup(ctx, 290, 318, P.tealL);

  // --- armchair ---
  box(ctx, 374, 300, 92, 96, P.terra, 18);
  box(ctx, 386, 312, 68, 66, '#e3a37c', 14);
  box(ctx, 380, 372, 80, 38, '#e3a37c', 12);
  box(ctx, 366, 336, 38, 92, P.terraD, 15);
  box(ctx, 436, 336, 38, 92, P.terraD, 15);
  seg(ctx, 388, 428, 384, 450, P.brownD, 8);
  seg(ctx, 452, 428, 456, 450, P.brownD, 8);
  ctx.save();
  ctx.translate(420, 352); ctx.rotate(0.1);
  box(ctx, -24, -24, 48, 48, P.teal, 13);
  circ(ctx, 0, 0, 4, P.cream);
  ctx.restore();

  // --- standing lamp ---
  ell(ctx, 452, 452, 24, 7, P.brownD);
  seg(ctx, 452, 452, 452, 244, P.brownD, 7);
  ctx.save();
  const g = ctx.createRadialGradient(452, 222, 6, 452, 222, 86);
  g.addColorStop(0, 'rgba(255,217,122,0.5)');
  g.addColorStop(1, 'rgba(255,217,122,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(452, 222, 86, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  poly(ctx, [[418, 244], [486, 244], [470, 196], [434, 196]], P.yellow);
  seg(ctx, 424, 232, 480, 232, P.terra, 5);
  circ(ctx, 452, 248, 8, P.glow);

  // --- coffee table ---
  seg(ctx, 316, 374, 310, 448, P.brownD, 10);
  seg(ctx, 442, 374, 448, 448, P.brownD, 10);
  box(ctx, 312, 424, 134, 10, P.wood, 4); // lower shelf
  box(ctx, 330, 404, 52, 20, P.teal, 4); // magazine stack below
  box(ctx, 336, 390, 44, 16, P.pink, 4);
  box(ctx, 298, 344, 162, 30, P.woodL, 8); // tabletop + apron (glasses rest at y=360)
  seg(ctx, 306, 359, 452, 359, P.wood, 3);
  // snack plate of gorengan
  ell(ctx, 322, 340, 22, 7, P.cream);
  circ(ctx, 314, 332, 8, P.yellowD);
  circ(ctx, 328, 330, 8, P.orange);
  circ(ctx, 321, 324, 7, P.yellowD);
  teapot(ctx, 420, 322, t);
  cup(ctx, 452, 338, P.sageD);
  // Mas Bimo's glasses (diff: absent)
  if (!D('kacamata')) glasses(ctx, 360, 360);

  // --- curtains + tie (diff: tie 90,220 -> 124,220) ---
  seg(ctx, 6, 44, 152, 44, P.brownD, 7); // rod
  circ(ctx, 6, 44, 8, P.yellowD);
  circ(ctx, 152, 44, 8, P.yellowD);
  const swayC = Math.sin(t * 1.1) * 2;
  // left curtain, tied back
  poly(ctx, [[18, 48], [56, 48], [44, 150], [34, 218], [52, 296], [18, 296]], P.terra);
  seg(ctx, 30, 56, 30, 288, P.terraD, 4);
  seg(ctx, 44, 56, 40, 210, P.terraD, 4);
  circ(ctx, 36, 220, 8, P.yellow); // left tie
  // right curtain: pulled to the tie point
  const tieX = D('tirai') ? 124 : 90;
  poly(ctx, [[tieX - 26, 48], [tieX + 26, 48], [tieX + 12, 150], [tieX, 220],
             [tieX + 24, 296], [tieX - 22, 296], [tieX - 10, 150]], P.terra);
  seg(ctx, tieX - 12, 56, tieX - 4, 212, P.terraD, 4);
  seg(ctx, tieX + 12, 56, tieX + 5, 212, P.terraD, 4);
  seg(ctx, tieX - 6, 228, tieX - 10 + swayC, 290, P.terraD, 4);
  // tie band + bow exactly at the difference center
  ell(ctx, tieX, 220, 13, 9, P.yellow);
  tri(ctx, tieX, 220, tieX - 18, 208, tieX - 16, 230, P.yellowD);
  tri(ctx, tieX, 220, tieX + 18, 208, tieX + 16, 230, P.yellowD);
  circ(ctx, tieX, 220, 5, P.terraD);

  // --- family photo (diff: straight -> tilted), hung beside the window ---
  familyPhoto(ctx, 150, 130, D('foto'));

  // --- floor objects ---
  tanaman(ctx, 44, 488, 84); // corner plant
  // yarn basket
  poly(ctx, [[92, 448], [140, 448], [132, 486], [100, 486]], P.woodL);
  seg(ctx, 96, 464, 136, 464, P.brown, 4);
  circ(ctx, 106, 444, 13, P.pink);
  circ(ctx, 128, 442, 12, P.tealL);
  seg(ctx, 112, 436, 96, 414, P.greyD, 3.5); // knitting needles
  seg(ctx, 122, 434, 138, 412, P.greyD, 3.5);
  ctx.beginPath(); ctx.arc(96, 452, 4, 0, Math.PI * 2); ctx.fillStyle = P.pinkD; ctx.fill();
  // slippers
  ell(ctx, 176, 470, 22, 9, P.tealL);
  ell(ctx, 182, 462, 16, 8, P.teal);
  ell(ctx, 222, 474, 22, 9, P.tealL);
  ell(ctx, 228, 466, 16, 8, P.teal);
  // cat toy ball + magazine on the rug
  circ(ctx, 536, 478, 11, P.red);
  seg(ctx, 528, 470, 544, 486, P.cream, 3.5);
  seg(ctx, 544, 470, 528, 486, P.cream, 3.5);
  box(ctx, 238, 468, 44, 12, P.yellow, 3);
  txt(ctx, 'RESEP', 260, 475, 10, P.brownD);

  // --- cat on the rug (diff: normal -> 1.5x bigger) ---
  drawKucing(ctx, 470, 486, D('kucing') ? 87 : 58, 'duduk', t);
}
