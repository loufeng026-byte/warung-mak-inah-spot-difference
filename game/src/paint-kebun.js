// paint-kebun.js — Scene 4 "Kebun Belakang" (596x500 panel-local).
// variant: Set of ACTIVE difference ids (right panel); left panel passes empty Set.
import { P, box, circ, ell, tri, poly, seg, txt, tanaman, awan, rumput, batu, seededRand } from './paint-kit.js';
import { drawKucing } from './characters.js';

function flower(ctx, x, y, r, color) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(ctx, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.52, color);
  }
  circ(ctx, x, y, r * 0.34, P.yellow);
  seg(ctx, x, y, x + r * 0.55, y - r * 0.5, P.terraD, 3);
  circ(ctx, x + r * 0.6, y - r * 0.55, r * 0.16, P.yellow);
}

function leafCluster(ctx, x, y, rx, ry, sway) {
  ell(ctx, x + sway, y, rx, ry, P.leaf);
  ell(ctx, x - rx * 0.45 + sway, y + ry * 0.25, rx * 0.62, ry * 0.7, P.sageD);
  ell(ctx, x + rx * 0.45 + sway, y + ry * 0.2, rx * 0.6, ry * 0.68, P.leafL);
  ell(ctx, x + sway, y - ry * 0.4, rx * 0.66, ry * 0.62, P.leafL);
}

function bird(ctx, x, y, t) {
  const bob = Math.sin(t * 2.4) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  // tail
  poly(ctx, [[-16, 6], [-34, 20 + Math.sin(t * 3) * 3], [-26, 24], [-10, 14]], P.teal);
  // body + belly
  ell(ctx, 0, 4, 22, 17, P.tealL);
  ell(ctx, 5, 10, 14, 10, P.cream);
  // wing
  ell(ctx, -4, 2, 13, 8, P.teal);
  seg(ctx, -13, 0, 4, 6, P.ink, 2.5);
  // head
  circ(ctx, 17, -11, 13, P.tealL);
  circ(ctx, 12, -22, 6, P.yellow); // crest tuft base
  tri(ctx, 28, -14, 42, -9, 28, -5, P.orange); // beak
  circ(ctx, 20, -13, 3, P.ink);
  circ(ctx, 21, -14, 1.2, P.white);
  ell(ctx, 24, -5, 5, 3.5, P.pink); // cheek
  // feet gripping the branch
  seg(ctx, -2, 19, -2, 27, P.orange, 3.5);
  seg(ctx, 8, 19, 8, 27, P.orange, 3.5);
  ctx.restore();
}

function butterfly(ctx, x, y, t, phase, color) {
  const bx = x + Math.sin(t * 0.9 + phase) * 22;
  const by = y + Math.cos(t * 1.3 + phase) * 12;
  const flap = 0.35 + Math.abs(Math.sin(t * 9 + phase)) * 0.65;
  ctx.save();
  ctx.translate(bx, by);
  ell(ctx, -9 * flap, -4, 10 * flap, 7, color);
  ell(ctx, 9 * flap, -4, 10 * flap, 7, color);
  ell(ctx, -7 * flap, 5, 8 * flap, 5.5, color);
  ell(ctx, 7 * flap, 5, 8 * flap, 5.5, color);
  ell(ctx, 0, 0, 3, 9, P.ink);
  seg(ctx, 0, -8, -6, -15, P.ink, 2);
  seg(ctx, 0, -8, 6, -15, P.ink, 2);
  ctx.restore();
}

function tasbih(ctx, x, y) {
  // loop of prayer beads resting on the bench seat + tassel
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    circ(ctx, x + Math.cos(a) * 25, y + Math.sin(a) * 12, 6, i % 2 ? P.brownD : P.yellowD);
  }
  circ(ctx, x + 27, y + 6, 6, P.yellowD); // imam bead
  seg(ctx, x + 30, y + 10, x + 38, y + 22, P.terraD, 4);
  tri(ctx, x + 32, y + 20, x + 45, y + 20, x + 38, y + 34, P.terra);
}

function hose(ctx, x, y, color) {
  // coiled watering hose
  for (const [rx, ry] of [[44, 21], [32, 15], [20, 9]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 12; ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.stroke();
  }
  // nozzle end snaking toward the tap
  seg(ctx, x - 42, y - 4, x - 66, y - 18, P.ink, 11);
  seg(ctx, x - 42, y - 4, x - 66, y - 18, color, 6.5);
  box(ctx, x - 78, y - 30, 16, 12, P.greyD, 4);
}

function laundryItem(ctx, x, y, w, h, color, kind, sway) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  if (kind === 'shirt') {
    poly(ctx, [[-w / 2, 8], [-w / 2 - 12, 24], [-w / 2 + 2, 34], [-w / 2 + 2, h],
               [w / 2 - 2, h], [w / 2 - 2, 34], [w / 2 + 12, 24], [w / 2, 8],
               [w * 0.22, 0], [-w * 0.22, 0]], color);
    ell(ctx, 0, 4, w * 0.2, 6, P.cream);
  } else {
    box(ctx, -w / 2, 0, w, h, color, 4);
    seg(ctx, -w / 2 + 4, h * 0.3, w / 2 - 4, h * 0.3, P.cream, 5);
    seg(ctx, -w / 2 + 4, h * 0.62, w / 2 - 4, h * 0.62, P.cream, 5);
    if (kind === 'sarong') {
      for (let i = 0; i < 4; i++) circ(ctx, -w / 2 + 12 + i * (w - 24) / 3, h * 0.46, 4, P.yellow);
    }
  }
  // pegs
  box(ctx, -w / 2 + 2, -9, 7, 14, P.woodL, 2);
  box(ctx, w / 2 - 9, -9, 7, 14, P.woodL, 2);
  ctx.restore();
}

export function paintKebun(ctx, variant, t) {
  const D = (id) => variant.has(id);
  const sway = Math.sin(t * 1.1) * 2;

  // --- sky, sun, clouds ---
  ctx.fillStyle = '#d7ecd4';
  ctx.fillRect(0, 0, 596, 500);
  ctx.fillStyle = '#e9f3d8';
  ctx.fillRect(0, 0, 596, 150);
  // afternoon sun, top-left, slow rotating rays
  ctx.save();
  ctx.translate(48, 46);
  ctx.rotate(t * 0.05);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    seg(ctx, Math.cos(a) * 34, Math.sin(a) * 34, Math.cos(a) * 46, Math.sin(a) * 46, P.yellowD, 6);
  }
  ctx.restore();
  circ(ctx, 48, 46, 29, P.yellow);
  circ(ctx, 39, 42, 3.5, P.ink);
  circ(ctx, 57, 42, 3.5, P.ink);
  ctx.beginPath(); ctx.arc(48, 50, 10, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();

  if (!D('awan')) awan(ctx, 110, 80, 56, P.white); // diff: 3 clouds -> 2
  awan(ctx, 262, 56, 48, P.white);
  awan(ctx, 198, 134, 40, P.paper);

  // distant neighbour roof behind the fence
  poly(ctx, [[318, 262], [392, 208], [466, 262]], P.terra);
  box(ctx, 336, 258, 112, 52, P.cream2, 4);
  box(ctx, 372, 272, 30, 30, P.glow, 3);
  seg(ctx, 387, 272, 387, 302, P.wood, 5);
  box(ctx, 430, 216, 18, 34, P.grey, 3); // chimney

  // --- fence ---
  box(ctx, 0, 292, 596, 12, P.brown, 3);
  box(ctx, 0, 342, 596, 12, P.brown, 3);
  for (let x = 26; x < 596; x += 43) {
    if (Math.abs(x - 540) < 24) continue; // slot for the difference plank
    box(ctx, x - 17, 252, 34, 120, (x / 43) % 2 < 1 ? P.woodL : P.wood, 7);
    circ(ctx, x, 282, 3, P.brownD);
  }
  // difference plank at (540,330): straight vs crooked
  ctx.save();
  ctx.translate(540, 372);
  if (D('pagar')) ctx.rotate(0.17);
  box(ctx, -17, -120, 34, 120, P.woodL, 7);
  circ(ctx, 0, -90, 3, P.brownD);
  circ(ctx, 0, -40, 3, P.brownD);
  ctx.restore();

  // --- ground ---
  ctx.fillStyle = P.sage;
  ctx.fillRect(0, 368, 596, 132);
  ctx.fillStyle = P.sageD;
  ctx.fillRect(0, 452, 596, 48);
  ell(ctx, 120, 402, 150, 26, '#aabd93');
  ell(ctx, 470, 398, 140, 24, '#aabd93');

  // --- big tree (right) with branch ---
  poly(ctx, [[484, 398], [492, 170], [520, 170], [532, 398], [514, 398], [506, 330], [500, 398]], P.brown);
  seg(ctx, 502, 380, 500, 230, P.brownD, 5);
  seg(ctx, 516, 360, 514, 250, P.brownD, 4);
  ell(ctx, 486, 402, 26, 10, P.brownD); // roots
  ell(ctx, 534, 402, 24, 10, P.brownD);
  // branch reaching left — the bird sits on it
  seg(ctx, 508, 152, 332, 94, P.ink, 22);
  seg(ctx, 508, 152, 332, 94, P.brown, 15);
  seg(ctx, 420, 122, 396, 92, P.brown, 8); // twig
  seg(ctx, 372, 108, 356, 82, P.brown, 7);
  leafCluster(ctx, 322, 82, 34, 24, sway);
  leafCluster(ctx, 402, 76, 30, 20, -sway);
  // canopy
  leafCluster(ctx, 452, 84, 62, 46, sway);
  leafCluster(ctx, 528, 58, 68, 50, -sway);
  leafCluster(ctx, 566, 128, 52, 42, sway);
  leafCluster(ctx, 478, 140, 48, 34, -sway);
  const rndFruit = seededRand(77);
  for (let i = 0; i < 9; i++) {
    circ(ctx, 420 + rndFruit() * 160, 34 + rndFruit() * 118, 7, P.orange);
  }
  // birdhouse on the trunk
  box(ctx, 488, 196, 34, 40, P.yellow, 4);
  tri(ctx, 482, 198, 528, 198, 505, 176, P.terra);
  circ(ctx, 505, 212, 8, P.ink);
  seg(ctx, 496, 228, 514, 228, P.brownD, 5);

  // bird: (430,110) normally, (350,96) when active
  if (D('burung')) bird(ctx, 350, 96, t); else bird(ctx, 430, 110, t);

  // --- laundry line ---
  seg(ctx, 36, 196, 36, 368, P.brownD, 9); // post
  seg(ctx, 322, 184, 322, 330, P.brownD, 9);
  ctx.beginPath();
  ctx.moveTo(36, 200);
  ctx.quadraticCurveTo(179, 224, 322, 188);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
  const swayA = Math.sin(t * 1.4) * 0.045;
  laundryItem(ctx, 86, 206, 52, 62, P.yellow, 'shirt', swayA);
  laundryItem(ctx, 152, 212, 46, 58, P.tealL, 'towel', -swayA);
  laundryItem(ctx, 216, 210, 50, 66, P.terra, 'sarong', swayA * 0.8);
  laundryItem(ctx, 278, 198, 42, 50, P.pink, 'shirt', -swayA * 0.9);

  // --- hibiscus bush (left) ---
  leafCluster(ctx, 120, 318, 88, 58, sway * 0.5);
  leafCluster(ctx, 66, 344, 48, 36, -sway * 0.5);
  leafCluster(ctx, 182, 346, 46, 34, sway * 0.5);
  flower(ctx, 62, 292, 15, P.pink);
  flower(ctx, 178, 296, 15, P.red);
  flower(ctx, 88, 350, 14, P.yellow);
  flower(ctx, 164, 344, 14, P.pink);
  flower(ctx, 120, 300, 24, D('bunga') ? P.pink : P.red); // diff flower

  // bush by the tree + small flowering shrubs
  leafCluster(ctx, 432, 352, 52, 34, -sway * 0.5);
  flower(ctx, 412, 342, 12, P.yellow);
  flower(ctx, 452, 356, 12, P.pink);
  leafCluster(ctx, 330, 366, 40, 26, sway * 0.5);
  flower(ctx, 330, 358, 11, P.red);

  // --- stone path ---
  ell(ctx, 352, 382, 30, 11, P.grey);
  ell(ctx, 344, 408, 38, 13, '#c6c0b2');
  ell(ctx, 356, 438, 46, 15, P.grey);
  ell(ctx, 344, 472, 56, 17, '#c6c0b2');
  batu(ctx, 292, 392, 40);
  batu(ctx, 560, 392, 46);

  // --- bench with Pak Haji's tasbih ---
  seg(ctx, 214, 428, 208, 474, P.brownD, 10);
  seg(ctx, 326, 428, 334, 474, P.brownD, 10);
  box(ctx, 200, 378, 140, 15, P.wood, 6); // backrest slats
  box(ctx, 200, 402, 140, 15, P.woodL, 6);
  seg(ctx, 208, 378, 208, 432, P.brownD, 9);
  seg(ctx, 332, 378, 332, 432, P.brownD, 9);
  box(ctx, 196, 426, 148, 17, P.woodL, 7); // seat
  seg(ctx, 210, 434, 330, 434, P.brown, 3);
  // folded sarong left on the bench
  box(ctx, 296, 408, 38, 20, P.teal, 5);
  seg(ctx, 300, 418, 330, 418, P.yellow, 4);
  if (!D('tasbih')) tasbih(ctx, 250, 430);

  // --- tap + coiled hose (diff: teal -> yellow) ---
  seg(ctx, 104, 398, 104, 452, P.greyD, 10);
  seg(ctx, 104, 404, 128, 404, P.greyD, 9);
  seg(ctx, 128, 404, 128, 420, P.greyD, 8);
  circ(ctx, 104, 392, 10, P.red); // tap wheel
  seg(ctx, 96, 392, 112, 392, P.ink, 4);
  hose(ctx, 180, 460, D('selang') ? P.yellow : P.tealL);

  // watering can
  poly(ctx, [[52, 446], [92, 446], [88, 482], [56, 482]], P.teal);
  seg(ctx, 56, 458, 30, 438, P.teal, 10);
  ell(ctx, 27, 435, 10, 7, P.tealL);
  ctx.beginPath(); ctx.arc(72, 446, 17, Math.PI, 0);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  seg(ctx, 92, 452, 106, 464, P.teal, 8);

  // bucket + shovel + rake leaning by the fence
  poly(ctx, [[368, 404], [404, 404], [398, 440], [374, 440]], P.terra);
  box(ctx, 365, 396, 42, 12, P.terraD, 5);
  ctx.beginPath(); ctx.arc(386, 398, 18, Math.PI, 0);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  seg(ctx, 420, 316, 404, 404, P.wood, 7); // shovel handle
  poly(ctx, [[392, 404], [416, 404], [410, 434], [398, 434]], P.greyD);
  seg(ctx, 452, 322, 440, 402, P.wood, 6); // rake
  for (let i = 0; i < 5; i++) seg(ctx, 428 + i * 6, 402, 428 + i * 6, 418, P.brownD, 4);
  seg(ctx, 426, 402, 454, 402, P.brownD, 5);

  // --- potted plants row ---
  tanaman(ctx, 36, 486, 72);
  tanaman(ctx, 352, 384, 46);
  tanaman(ctx, 408, 474, 76);
  tanaman(ctx, 448, 486, 56);
  if (!D('pot')) tanaman(ctx, 480, 476, 98); // diff pot
  tanaman(ctx, 548, 488, 62);

  // laundry basket with folded clothes
  poly(ctx, [[282, 452], [332, 452], [324, 488], [290, 488]], P.woodL);
  seg(ctx, 286, 466, 328, 466, P.brown, 4);
  seg(ctx, 289, 478, 325, 478, P.brown, 4);
  box(ctx, 290, 436, 34, 18, P.cream, 6);
  box(ctx, 300, 428, 28, 14, P.pink, 6);

  // mushrooms + fallen leaves near the tree
  for (const [mx, my] of [[462, 428], [486, 440]]) {
    box(ctx, mx - 5, my, 10, 14, P.cream, 4);
    ctx.beginPath(); ctx.arc(mx, my + 2, 15, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = P.red; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
    circ(ctx, mx - 6, my - 6, 3, P.white);
    circ(ctx, mx + 5, my - 9, 2.5, P.white);
  }
  const rndLeaf = seededRand(1234);
  for (let i = 0; i < 14; i++) {
    ell(ctx, 24 + rndLeaf() * 548, 398 + rndLeaf() * 88, 7, 3.5, i % 2 ? P.yellowD : P.terra);
  }

  // grass tufts + tiny ground flowers (deterministic)
  rumput(ctx, 6, 392, 180);
  rumput(ctx, 360, 392, 220);
  rumput(ctx, 10, 494, 240);
  rumput(ctx, 400, 494, 186);
  const rndFl = seededRand(555);
  const flColors = [P.pink, P.yellow, P.white, P.terra];
  for (let i = 0; i < 16; i++) {
    const fx = 18 + rndFl() * 560;
    const fy = 404 + rndFl() * 82;
    circ(ctx, fx, fy, 4.5, flColors[i % 4]);
    circ(ctx, fx, fy, 1.8, P.yellowD);
  }

  // cat sitting by the path, butterflies drifting
  drawKucing(ctx, 414, 488, 60, 'duduk', t);
  butterfly(ctx, 150, 250, t, 0, P.orange);
  butterfly(ctx, 300, 300, t, 2.1, P.pink);
  butterfly(ctx, 470, 270, t, 4.2, P.yellow);

  // small wooden sign nailed to the fence
  box(ctx, 238, 300, 74, 30, P.woodL, 5);
  txt(ctx, 'KEBUN', 275, 316, 16, P.brownD);
}
