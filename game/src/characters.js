// characters.js — chibi cast for WARUNG MAK INAH.
// x,y = feet center; s = total height px. Thick outlines, flat colors.

import { P, box, circ, ell, poly, seg, tri } from './paint-kit.js';

// ---- shared face -----------------------------------------------------------
// cx,cy = head center, r = head radius. expr: senyum|kaget|mikir|bangga|sedih
function face(ctx, cx, cy, r, expr, glasses) {
  const ex = r * 0.36, ey = cy - r * 0.02;
  // brows
  const browY = ey - r * 0.34;
  if (expr === 'kaget') {
    seg(ctx, cx - ex - r * 0.16, browY - r * 0.1, cx - ex + r * 0.16, browY - r * 0.16, P.ink, 4);
    seg(ctx, cx + ex - r * 0.16, browY - r * 0.16, cx + ex + r * 0.16, browY - r * 0.1, P.ink, 4);
  } else if (expr === 'mikir') {
    seg(ctx, cx - ex - r * 0.16, browY + r * 0.04, cx - ex + r * 0.16, browY - r * 0.08, P.ink, 4);
    seg(ctx, cx + ex - r * 0.16, browY - r * 0.08, cx + ex + r * 0.16, browY + r * 0.04, P.ink, 4);
  } else if (expr === 'sedih') {
    seg(ctx, cx - ex - r * 0.16, browY + r * 0.08, cx - ex + r * 0.16, browY - r * 0.1, P.ink, 4);
    seg(ctx, cx + ex - r * 0.16, browY - r * 0.1, cx + ex + r * 0.16, browY + r * 0.08, P.ink, 4);
  } else {
    seg(ctx, cx - ex - r * 0.15, browY, cx - ex + r * 0.15, browY - r * 0.04, P.ink, 4);
    seg(ctx, cx + ex - r * 0.15, browY - r * 0.04, cx + ex + r * 0.15, browY, P.ink, 4);
  }
  // eyes
  if (expr === 'kaget') {
    circ(ctx, cx - ex, ey, r * 0.13, P.white);
    circ(ctx, cx + ex, ey, r * 0.13, P.white);
    circ(ctx, cx - ex, ey, r * 0.055, P.ink);
    circ(ctx, cx + ex, ey, r * 0.055, P.ink);
  } else if (expr === 'bangga' || expr === 'senyum') {
    // happy arcs
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + sgn * ex, ey + r * 0.05, r * 0.13, Math.PI * 1.1, Math.PI * 1.9);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.stroke();
    }
  } else {
    circ(ctx, cx - ex, ey, r * 0.075, P.ink);
    circ(ctx, cx + ex, ey, r * 0.075, P.ink);
  }
  // nose + cheeks
  seg(ctx, cx, ey + r * 0.16, cx - r * 0.05, ey + r * 0.3, P.skinD, 3.5);
  ctx.save();
  ctx.globalAlpha = 0.55;
  ell(ctx, cx - r * 0.58, cy + r * 0.34, r * 0.16, r * 0.1, P.pink);
  ell(ctx, cx + r * 0.58, cy + r * 0.34, r * 0.16, r * 0.1, P.pink);
  ctx.restore();
  // mouth
  const my = cy + r * 0.48;
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  if (expr === 'kaget') {
    ell(ctx, cx, my + r * 0.06, r * 0.14, r * 0.18, P.terraD);
  } else if (expr === 'sedih') {
    ctx.beginPath();
    ctx.arc(cx, my + r * 0.22, r * 0.2, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (expr === 'mikir') {
    seg(ctx, cx - r * 0.14, my + r * 0.06, cx + r * 0.12, my, P.ink, 4.5);
  } else {
    ctx.beginPath();
    ctx.arc(cx, my - r * 0.08, r * 0.26, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    if (expr === 'bangga') { // open grin fill
      ctx.beginPath();
      ctx.arc(cx, my - r * 0.08, r * 0.26, Math.PI * 0.15, Math.PI * 0.85);
      ctx.closePath();
      ctx.fillStyle = '#a34a3a'; ctx.fill();
    }
  }
  if (glasses) {
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + sgn * ex, ey, r * 0.27, 0, Math.PI * 2);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    }
    seg(ctx, cx - ex + r * 0.27, ey, cx + ex - r * 0.27, ey, P.ink, 4);
    seg(ctx, cx - ex - r * 0.27, ey, cx - r * 0.98, ey - r * 0.08, P.ink, 4);
    seg(ctx, cx + ex + r * 0.27, ey, cx + r * 0.98, ey - r * 0.08, P.ink, 4);
  }
}

function arm(ctx, sx, sy, hx, hy, sleeve, w) {
  seg(ctx, sx, sy, hx, hy, P.ink, w + 5);
  seg(ctx, sx, sy, hx, hy, sleeve, w);
  circ(ctx, hx, hy, w * 0.62, P.skin);
}

function shoes(ctx, x, y, s, color) {
  ell(ctx, x - s * 0.11, y - s * 0.025, s * 0.1, s * 0.045, color);
  ell(ctx, x + s * 0.11, y - s * 0.025, s * 0.1, s * 0.045, color);
}

// ---- Mak Inah --------------------------------------------------------------
export function drawMakInah(ctx, x, y, s, expr = 'senyum', t = 0) {
  const bob = Math.sin(t * 2) * s * 0.006;
  const headR = s * 0.24;
  const headY = y - s + headR + bob;
  const hipY = y - s * 0.34;
  const shY = headY + headR * 0.95; // shoulders
  // batik sarong skirt (trapezoid + dot pattern)
  poly(ctx, [[x - s * 0.17, hipY], [x + s * 0.17, hipY],
             [x + s * 0.24, y - s * 0.05], [x - s * 0.24, y - s * 0.05]], '#7a4a63');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.17, hipY); ctx.lineTo(x + s * 0.17, hipY);
  ctx.lineTo(x + s * 0.24, y - s * 0.05); ctx.lineTo(x - s * 0.24, y - s * 0.05);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = P.yellow;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      ctx.beginPath();
      ctx.arc(x - s * 0.18 + col * s * 0.09 + (row % 2) * s * 0.045,
              hipY + s * 0.05 + row * s * 0.07, s * 0.016, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
  // kebaya top
  poly(ctx, [[x - s * 0.19, shY], [x + s * 0.19, shY],
             [x + s * 0.17, hipY + 2], [x - s * 0.17, hipY + 2]], P.teal);
  // kebaya V collar + brooch
  tri(ctx, x - s * 0.07, shY + 2, x + s * 0.07, shY + 2, x, shY + s * 0.16, P.cream);
  circ(ctx, x, shY + s * 0.17, s * 0.028, P.yellow);
  seg(ctx, x - s * 0.17, hipY - s * 0.02, x + s * 0.17, hipY - s * 0.02, P.yellowD, 5);
  // arms
  if (expr === 'bangga') {
    arm(ctx, x - s * 0.18, shY + s * 0.05, x - s * 0.3, hipY - s * 0.02, P.teal, s * 0.075);
    // thumbs-up arm raised
    const hx = x + s * 0.32, hy = shY - s * 0.1;
    arm(ctx, x + s * 0.18, shY + s * 0.05, hx, hy, P.teal, s * 0.075);
    seg(ctx, hx, hy - s * 0.02, hx, hy - s * 0.11, P.ink, s * 0.05);
    seg(ctx, hx, hy - s * 0.02, hx, hy - s * 0.11, P.skin, s * 0.032);
  } else if (expr === 'mikir') {
    arm(ctx, x - s * 0.18, shY + s * 0.05, x - s * 0.28, hipY, P.teal, s * 0.075);
    arm(ctx, x + s * 0.18, shY + s * 0.05, x + s * 0.1, headY + headR * 0.75, P.teal, s * 0.075);
  } else {
    const sway = Math.sin(t * 2) * s * 0.012;
    arm(ctx, x - s * 0.18, shY + s * 0.05, x - s * 0.29, hipY + sway, P.teal, s * 0.075);
    arm(ctx, x + s * 0.18, shY + s * 0.05, x + s * 0.29, hipY - sway, P.teal, s * 0.075);
  }
  shoes(ctx, x, y, s, P.terraD);
  // head
  circ(ctx, x, headY, headR, P.skin);
  // grey hair cap + bun
  ctx.beginPath();
  ctx.arc(x, headY - headR * 0.08, headR * 1.0, Math.PI * 1.02, Math.PI * 1.98);
  ctx.quadraticCurveTo(x, headY - headR * 0.42, x - headR, headY - headR * 0.08);
  ctx.closePath();
  ctx.fillStyle = '#cfc9bd'; ctx.fill();
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  circ(ctx, x, headY - headR * 1.02, headR * 0.42, '#cfc9bd');
  seg(ctx, x - headR * 0.3, headY - headR * 1.1, x + headR * 0.3, headY - headR * 0.95, P.greyD, 3);
  face(ctx, x, headY, headR, expr, true);
}

// ---- Regulars --------------------------------------------------------------
export function drawRegular(ctx, id, x, y, s, expr = 'senyum', t = 0) {
  if (id === 'inah') return drawMakInah(ctx, x, y, s, expr, t);
  const bob = Math.sin(t * 2 + x) * s * 0.006;
  const headR = s * 0.23;
  const headY = y - s + headR + bob;
  const hipY = y - s * 0.42;
  const shY = headY + headR * 0.95;

  const conf = {
    darma: { top: '#c96f4a', pants: '#5d6b52', skin: '#d99a68' },
    tini:  { top: P.sageD, pants: '#7a4a63', skin: P.skin },
    rara:  { top: P.pink, pants: P.pink, skin: P.skin },
    haji:  { top: P.paper, pants: '#6b7a6e', skin: '#e8b183' },
    bimo:  { top: '#e3a93d', pants: '#4a5d5a', skin: P.skin },
  }[id] || { top: P.sage, pants: P.brown, skin: P.skin };

  // legs / skirt
  if (id === 'rara') {
    poly(ctx, [[x - s * 0.15, shY], [x + s * 0.15, shY],
               [x + s * 0.26, y - s * 0.18], [x - s * 0.26, y - s * 0.18]], P.pink);
    seg(ctx, x - s * 0.09, y - s * 0.18, x - s * 0.1, y - s * 0.04, conf.skin, s * 0.07);
    seg(ctx, x + s * 0.09, y - s * 0.18, x + s * 0.1, y - s * 0.04, conf.skin, s * 0.07);
    circ(ctx, x, shY + s * 0.14, s * 0.035, P.white); // dress button flower
  } else if (id === 'tini') {
    poly(ctx, [[x - s * 0.16, hipY], [x + s * 0.16, hipY],
               [x + s * 0.22, y - s * 0.05], [x - s * 0.22, y - s * 0.05]], conf.pants);
    poly(ctx, [[x - s * 0.18, shY], [x + s * 0.18, shY],
               [x + s * 0.16, hipY + 2], [x - s * 0.16, hipY + 2]], conf.top);
  } else {
    box(ctx, x - s * 0.16, hipY, s * 0.14, y - hipY - s * 0.04, conf.pants, 5);
    box(ctx, x + s * 0.02, hipY, s * 0.14, y - hipY - s * 0.04, conf.pants, 5);
    poly(ctx, [[x - s * 0.19, shY], [x + s * 0.19, shY],
               [x + s * 0.17, hipY + 2], [x - s * 0.17, hipY + 2]], conf.top);
    if (id === 'haji') { // shirt buttons + pocket
      for (let i = 0; i < 3; i++) circ(ctx, x, shY + s * (0.1 + i * 0.11), 3, P.greyD);
      box(ctx, x + s * 0.06, shY + s * 0.08, s * 0.09, s * 0.1, P.cream, 3);
    }
    if (id === 'bimo') box(ctx, x - s * 0.09, shY + s * 0.16, s * 0.18, s * 0.07, P.teal, 3); // chest stripe
  }
  shoes(ctx, x, y, s, id === 'rara' ? P.red : P.brownD);

  // arms (darma: rolled sleeves -> skin forearms)
  const sway = Math.sin(t * 2 + x) * s * 0.012;
  if (expr === 'bangga') {
    arm(ctx, x - s * 0.18, shY + s * 0.05, x - s * 0.29, hipY, conf.top, s * 0.075);
    const hx = x + s * 0.31, hy = shY - s * 0.1;
    arm(ctx, x + s * 0.18, shY + s * 0.05, hx, hy, conf.top, s * 0.075);
    seg(ctx, hx, hy - s * 0.02, hx, hy - s * 0.11, P.skin, s * 0.035);
  } else {
    arm(ctx, x - s * 0.18, shY + s * 0.05, x - s * 0.28, hipY + sway, conf.top, s * 0.075);
    arm(ctx, x + s * 0.18, shY + s * 0.05, x + s * 0.28, hipY - sway, conf.top, s * 0.075);
  }
  if (id === 'darma') { // rolled sleeve cuffs
    circ(ctx, x - s * 0.24, (shY + hipY) / 2, s * 0.055, P.cream);
    circ(ctx, x + s * 0.24, (shY + hipY) / 2, s * 0.055, P.cream);
  }
  if (id === 'tini') { // shopping bag in right hand
    const bx = x + s * 0.3, by = hipY - sway;
    seg(ctx, bx, by, bx, by + s * 0.06, P.ink, 4);
    poly(ctx, [[bx - s * 0.11, by + s * 0.06], [bx + s * 0.11, by + s * 0.06],
               [bx + s * 0.09, by + s * 0.3], [bx - s * 0.09, by + s * 0.3]], P.yellow);
    circ(ctx, bx - s * 0.03, by + s * 0.04, s * 0.045, P.leafL); // greens poking out
    circ(ctx, bx + s * 0.04, by + s * 0.03, s * 0.04, P.red);
  }
  if (id === 'haji') { // prayer beads in left hand
    const bx = x - s * 0.28, by = hipY + sway;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      circ(ctx, bx + Math.cos(a) * s * 0.045, by + s * 0.06 + Math.sin(a) * s * 0.06, s * 0.018, P.brown);
    }
  }

  // head
  circ(ctx, x, headY, headR, conf.skin);
  if (id === 'darma') {
    // cap
    ctx.beginPath();
    ctx.arc(x, headY - headR * 0.15, headR * 1.02, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = P.teal; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    ell(ctx, x + headR * 0.85, headY - headR * 0.18, headR * 0.55, headR * 0.16, P.tealL); // brim
    // moustache
    ctx.beginPath();
    ctx.arc(x, headY + headR * 0.34, headR * 0.3, Math.PI * 0.1, Math.PI * 0.9);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.stroke();
  } else if (id === 'tini') {
    // sage hijab wrapping head + shoulders
    ctx.beginPath();
    ctx.arc(x, headY, headR * 1.12, Math.PI * 0.85, Math.PI * 2.15);
    ctx.quadraticCurveTo(x + headR * 1.25, shY + s * 0.1, x, shY + s * 0.16);
    ctx.quadraticCurveTo(x - headR * 1.25, shY + s * 0.1, x - headR * 1.12, headY);
    ctx.closePath();
    ctx.fillStyle = P.sage; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    circ(ctx, x, headY, headR * 0.82, conf.skin); // face opening
    face(ctx, x, headY, headR * 0.82, expr, false);
    return;
  } else if (id === 'rara') {
    // hair cap + twin tails
    ctx.beginPath();
    ctx.arc(x, headY - headR * 0.1, headR, Math.PI * 1.0, Math.PI * 2.0);
    ctx.quadraticCurveTo(x, headY - headR * 0.5, x - headR, headY - headR * 0.1);
    ctx.closePath();
    ctx.fillStyle = '#4a3226'; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    for (const sgn of [-1, 1]) {
      ell(ctx, x + sgn * headR * 1.15, headY + headR * 0.35, headR * 0.34, headR * 0.62, '#4a3226');
      circ(ctx, x + sgn * headR * 0.98, headY - headR * 0.28, headR * 0.2, P.pinkD); // ribbon ball
    }
  } else if (id === 'haji') {
    // white peci cap
    poly(ctx, [[x - headR * 0.92, headY - headR * 0.35], [x + headR * 0.92, headY - headR * 0.35],
               [x + headR * 0.78, headY - headR * 1.05], [x - headR * 0.78, headY - headR * 1.05]], P.white);
    seg(ctx, x - headR * 0.85, headY - headR * 0.55, x + headR * 0.85, headY - headR * 0.55, P.grey, 3);
    // grey beard hint
    ctx.beginPath();
    ctx.arc(x, headY + headR * 0.42, headR * 0.55, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = '#cfc9bd'; ctx.lineWidth = 7; ctx.stroke();
  } else if (id === 'bimo') {
    ctx.beginPath();
    ctx.arc(x, headY - headR * 0.12, headR, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(x + headR * 0.2, headY - headR * 0.55, x - headR, headY - headR * 0.12);
    ctx.closePath();
    ctx.fillStyle = '#2e2119'; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  }
  face(ctx, x, headY, headR, expr, id === 'bimo');
}

// ---- Cat -------------------------------------------------------------------
// x,y = ground center, s = body length px. pose: tidur|duduk|jalan
export function drawKucing(ctx, x, y, s, pose = 'duduk', t = 0) {
  const fur = '#e8913a', furD = '#c96f26', cream = '#ffe3c2';
  if (pose === 'tidur') {
    const breathe = Math.sin(t * 1.6) * s * 0.012;
    ell(ctx, x, y - s * 0.2 + breathe * 0.3, s * 0.52, s * 0.24 + breathe, fur); // curled body
    // tail wrapping around
    ctx.beginPath();
    ctx.arc(x - s * 0.1, y - s * 0.16, s * 0.44, Math.PI * 0.15, Math.PI * 0.95);
    ctx.strokeStyle = P.ink; ctx.lineWidth = s * 0.13; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - s * 0.1, y - s * 0.16, s * 0.44, Math.PI * 0.15, Math.PI * 0.95);
    ctx.strokeStyle = furD; ctx.lineWidth = s * 0.09; ctx.stroke();
    // stripes
    for (let i = 0; i < 3; i++) {
      seg(ctx, x - s * 0.1 + i * s * 0.16, y - s * 0.42, x - s * 0.04 + i * s * 0.16, y - s * 0.26, furD, 5);
    }
    // head resting on paws
    const hx = x + s * 0.34, hy = y - s * 0.26;
    tri(ctx, hx - s * 0.16, hy - s * 0.1, hx - s * 0.2, hy - s * 0.34, hx + s * 0.02, hy - s * 0.2, fur);
    tri(ctx, hx + s * 0.06, hy - s * 0.2, hx + s * 0.24, hy - s * 0.32, hx + s * 0.24, hy - s * 0.06, fur);
    circ(ctx, hx, hy, s * 0.24, fur);
    ell(ctx, hx + s * 0.05, hy + s * 0.1, s * 0.13, s * 0.1, cream);
    // closed eyes
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(hx + sgn * s * 0.1, hy - s * 0.04, s * 0.05, Math.PI * 0.1, Math.PI * 0.9);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 3.5; ctx.stroke();
    }
    tri(ctx, hx + s * 0.02, hy + s * 0.05, hx + s * 0.1, hy + s * 0.05, hx + s * 0.06, hy + s * 0.1, P.pinkD);
    ell(ctx, hx + s * 0.12, y - s * 0.05, s * 0.14, s * 0.06, cream); // paw
    // floating Zzz
    const zoff = (t * 0.35) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - zoff;
    ctx.font = `bold ${Math.round(s * 0.22)}px "Trebuchet MS", Verdana, sans-serif`;
    ctx.fillStyle = P.teal; ctx.textAlign = 'center';
    ctx.fillText('z', hx + s * 0.3 + zoff * s * 0.15, hy - s * 0.4 - zoff * s * 0.35);
    ctx.restore();
    return;
  }

  if (pose === 'jalan') {
    const step = Math.sin(t * 7) * s * 0.09;
    // legs
    for (const [lx, ph] of [[-0.34, 0], [-0.2, 1], [0.24, 1], [0.38, 0]]) {
      const sw = ph ? step : -step;
      seg(ctx, x + s * lx, y - s * 0.3, x + s * lx + sw, y - 2, P.ink, s * 0.11);
      seg(ctx, x + s * lx, y - s * 0.3, x + s * lx + sw, y - 2, fur, s * 0.075);
    }
    // tail up, waving
    const tw = Math.sin(t * 3.2) * s * 0.1;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.48, y - s * 0.48);
    ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.75, x - s * 0.6 + tw, y - s * 1.0);
    ctx.strokeStyle = P.ink; ctx.lineWidth = s * 0.13; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - s * 0.48, y - s * 0.48);
    ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.75, x - s * 0.6 + tw, y - s * 1.0);
    ctx.strokeStyle = fur; ctx.lineWidth = s * 0.09; ctx.stroke();
    ell(ctx, x, y - s * 0.44, s * 0.52, s * 0.27, fur); // body
    for (let i = 0; i < 3; i++) {
      seg(ctx, x - s * 0.22 + i * s * 0.18, y - s * 0.68, x - s * 0.16 + i * s * 0.18, y - s * 0.5, furD, 5);
    }
    const hx = x + s * 0.52, hy = y - s * 0.62;
    tri(ctx, hx - s * 0.18, hy - s * 0.12, hx - s * 0.22, hy - s * 0.38, hx, hy - s * 0.22, fur);
    tri(ctx, hx + s * 0.04, hy - s * 0.22, hx + s * 0.24, hy - s * 0.36, hx + s * 0.26, hy - s * 0.08, fur);
    circ(ctx, hx, hy, s * 0.26, fur);
    ell(ctx, hx + s * 0.08, hy + s * 0.11, s * 0.14, s * 0.1, cream);
    circ(ctx, hx - s * 0.08, hy - s * 0.03, s * 0.035, P.ink);
    circ(ctx, hx + s * 0.14, hy - s * 0.03, s * 0.035, P.ink);
    tri(ctx, hx + s * 0.05, hy + s * 0.06, hx + s * 0.13, hy + s * 0.06, hx + s * 0.09, hy + s * 0.11, P.pinkD);
    seg(ctx, hx + s * 0.16, hy + s * 0.08, hx + s * 0.34, hy + s * 0.04, P.ink, 2.5); // whisker
    seg(ctx, hx + s * 0.16, hy + s * 0.12, hx + s * 0.34, hy + s * 0.16, P.ink, 2.5);
    return;
  }

  // duduk (sitting, tail flicks with t)
  const flick = Math.sin(t * 2.6) * s * 0.14;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.08);
  ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.05, x - s * 0.66 + flick, y - s * 0.42);
  ctx.strokeStyle = P.ink; ctx.lineWidth = s * 0.13; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.3, y - s * 0.08);
  ctx.quadraticCurveTo(x - s * 0.72, y - s * 0.05, x - s * 0.66 + flick, y - s * 0.42);
  ctx.strokeStyle = fur; ctx.lineWidth = s * 0.09; ctx.stroke();
  circ(ctx, x - s * 0.66 + flick, y - s * 0.42, s * 0.07, cream); // tail tip
  ell(ctx, x, y - s * 0.34, s * 0.36, s * 0.38, fur); // body
  ell(ctx, x, y - s * 0.26, s * 0.2, s * 0.26, cream); // belly
  for (let i = 0; i < 2; i++) {
    seg(ctx, x - s * 0.3, y - s * (0.5 + i * 0.16), x - s * 0.16, y - s * (0.46 + i * 0.16), furD, 5);
    seg(ctx, x + s * 0.3, y - s * (0.5 + i * 0.16), x + s * 0.16, y - s * (0.46 + i * 0.16), furD, 5);
  }
  ell(ctx, x - s * 0.16, y - s * 0.05, s * 0.15, s * 0.07, fur); // front paws
  ell(ctx, x + s * 0.16, y - s * 0.05, s * 0.15, s * 0.07, fur);
  const hy = y - s * 0.88;
  tri(ctx, x - s * 0.26, hy - s * 0.14, x - s * 0.3, hy - s * 0.44, x - s * 0.02, hy - s * 0.28, fur);
  tri(ctx, x + s * 0.02, hy - s * 0.28, x + s * 0.3, hy - s * 0.44, x + s * 0.26, hy - s * 0.14, fur);
  tri(ctx, x - s * 0.22, hy - s * 0.2, x - s * 0.24, hy - s * 0.36, x - s * 0.08, hy - s * 0.26, P.pink);
  tri(ctx, x + s * 0.08, hy - s * 0.26, x + s * 0.24, hy - s * 0.36, x + s * 0.22, hy - s * 0.2, P.pink);
  circ(ctx, x, hy, s * 0.32, fur);
  ell(ctx, x, hy + s * 0.13, s * 0.17, s * 0.12, cream);
  const blink = (t % 3.4) > 3.25;
  if (blink) {
    seg(ctx, x - s * 0.17, hy - s * 0.03, x - s * 0.06, hy - s * 0.03, P.ink, 3.5);
    seg(ctx, x + s * 0.06, hy - s * 0.03, x + s * 0.17, hy - s * 0.03, P.ink, 3.5);
  } else {
    circ(ctx, x - s * 0.115, hy - s * 0.03, s * 0.045, P.ink);
    circ(ctx, x + s * 0.115, hy - s * 0.03, s * 0.045, P.ink);
  }
  tri(ctx, x - s * 0.04, hy + s * 0.08, x + s * 0.04, hy + s * 0.08, x, hy + s * 0.13, P.pinkD);
  seg(ctx, x - s * 0.14, hy + s * 0.1, x - s * 0.34, hy + s * 0.06, P.ink, 2.5);
  seg(ctx, x + s * 0.14, hy + s * 0.1, x + s * 0.34, hy + s * 0.06, P.ink, 2.5);
}
