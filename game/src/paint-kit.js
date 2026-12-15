// paint-kit.js — shared drawing helpers for WARUNG MAK INAH.
// Flat colors, thick dark-brown outlines, warm palette. Deterministic only.

export const P = {
  ink: '#3a2a1e',
  cream: '#fff3d6',
  cream2: '#ffe9bd',
  paper: '#fffaf0',
  sage: '#9db38a',
  sageD: '#7d9b6a',
  sageL: '#c3d4ae',
  yellow: '#f6c453',
  yellowD: '#e0a63c',
  terra: '#d97b4f',
  terraD: '#b85c35',
  teal: '#2e5e57',
  tealL: '#3f7d72',
  red: '#c94f42',
  pink: '#e89bb4',
  pinkD: '#d1718f',
  brown: '#8a5a3b',
  brownD: '#6b4229',
  wood: '#b07a4a',
  woodL: '#cfa06e',
  skin: '#f2c094',
  skinD: '#e0a877',
  white: '#ffffff',
  grey: '#b9b3a8',
  greyD: '#8d877c',
  night: '#274b47',
  nightSky: '#1f3d3a',
  glow: '#ffd97a',
  orange: '#e8913a',
  leaf: '#5e8c4f',
  leafL: '#7fae63',
};

const FONT = '"Trebuchet MS", Verdana, sans-serif';

function style(ctx, fill, lw = 4) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

// Deterministic pseudo-random: seededRand(seed) -> () => [0,1)
export function seededRand(seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

export function box(ctx, x, y, w, h, fill, r = 8) {
  rr(ctx, x, y, w, h, r);
  style(ctx, fill);
  ctx.fill();
  ctx.stroke();
}

export function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  style(ctx, fill);
  ctx.fill();
  ctx.stroke();
}

export function ell(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  style(ctx, fill);
  ctx.fill();
  ctx.stroke();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  style(ctx, fill);
  ctx.fill();
  ctx.stroke();
}

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  style(ctx, fill);
  ctx.fill();
  ctx.stroke();
}

export function seg(ctx, x1, y1, x2, y2, color, w) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function txt(ctx, str, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// Glass jar with lid; x,y = top-left of body.
export function jar(ctx, x, y, w, h, bodyColor, lidColor) {
  box(ctx, x + w * 0.08, y - h * 0.16, w * 0.84, h * 0.2, lidColor, 4); // lid
  box(ctx, x, y, w, h, bodyColor, 7); // body
  // glass shine
  ctx.save();
  ctx.globalAlpha = 0.35;
  seg(ctx, x + w * 0.24, y + h * 0.18, x + w * 0.24, y + h * 0.78, P.white, Math.max(3, w * 0.12));
  ctx.restore();
}

// Bottle; x,y = top-left of body (neck rises above).
export function botol(ctx, x, y, w, h, color) {
  box(ctx, x + w * 0.32, y - h * 0.34, w * 0.36, h * 0.36, color, 3); // neck
  box(ctx, x + w * 0.26, y - h * 0.44, w * 0.48, h * 0.12, P.terraD, 3); // cap
  box(ctx, x, y, w, h, color, 6);
  box(ctx, x + w * 0.14, y + h * 0.34, w * 0.72, h * 0.36, P.cream, 3); // label
}

// Pot with lid + side handles; x,y = top-left of body.
export function panci(ctx, x, y, w, h) {
  // handles
  ctx.beginPath();
  ctx.arc(x - 2, y + h * 0.3, w * 0.13, Math.PI * 0.4, Math.PI * 1.6);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + w + 2, y + h * 0.3, w * 0.13, -Math.PI * 0.6, Math.PI * 0.6);
  ctx.stroke();
  box(ctx, x, y, w, h, P.grey, 9);
  box(ctx, x - 3, y - h * 0.16, w + 6, h * 0.2, P.greyD, 6); // lid rim
  circ(ctx, x + w / 2, y - h * 0.24, Math.max(5, w * 0.09), P.terraD); // knob
  ctx.save();
  ctx.globalAlpha = 0.3;
  seg(ctx, x + w * 0.2, y + h * 0.2, x + w * 0.2, y + h * 0.8, P.white, 6);
  ctx.restore();
}

// Potted plant; x,y = base center on ground, s = total height.
export function tanaman(ctx, x, y, s) {
  const potW = s * 0.52, potH = s * 0.34;
  // leaves
  const rnd = seededRand(Math.round(x * 7 + y));
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42 + (rnd() - 0.5) * 0.15;
    const len = s * (0.42 + rnd() * 0.24);
    const lx = x + Math.cos(a) * len, ly = y - potH - Math.sin(-a) * len * 0.9;
    ell(ctx, (x + lx) / 2, (y - potH + ly) / 2, len * 0.16, len * 0.3, i % 2 ? P.leaf : P.leafL);
  }
  poly(ctx, [[x - potW / 2, y - potH], [x + potW / 2, y - potH],
             [x + potW * 0.36, y], [x - potW * 0.36, y]], P.terra);
  box(ctx, x - potW / 2 - 3, y - potH - 8, potW + 6, 12, P.terraD, 4);
}

// Hanging lamp; x,y = bulb center, s = shade width.
export function lampuGantung(ctx, x, y, s, on = true) {
  seg(ctx, x, y - s * 1.5, x, y - s * 0.28, P.ink, 4); // cord
  if (on) {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 4, x, y, s * 1.7);
    g.addColorStop(0, 'rgba(255,217,122,0.55)');
    g.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, s * 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  poly(ctx, [[x - s / 2, y - s * 0.05], [x + s / 2, y - s * 0.05],
             [x + s * 0.2, y - s * 0.52], [x - s * 0.2, y - s * 0.52]], P.teal);
  circ(ctx, x, y + s * 0.08, s * 0.17, on ? P.glow : P.grey);
}

// Window with frame + curtains; x,y = top-left.
export function jendela(ctx, x, y, w, h, skyColor) {
  box(ctx, x - 6, y - 6, w + 12, h + 12, P.wood, 6); // outer frame
  box(ctx, x, y, w, h, skyColor, 3);
  seg(ctx, x + w / 2, y, x + w / 2, y + h, P.wood, 6);
  seg(ctx, x, y + h / 2, x + w, y + h / 2, P.wood, 6);
  // curtains
  poly(ctx, [[x, y], [x + w * 0.3, y], [x + w * 0.16, y + h * 0.55], [x, y + h * 0.7]], P.terra);
  poly(ctx, [[x + w, y], [x + w * 0.7, y], [x + w * 0.84, y + h * 0.55], [x + w, y + h * 0.7]], P.terra);
  box(ctx, x - 10, y + h + 4, w + 20, 10, P.woodL, 4); // sill
}

// Wall clock; x,y = center.
export function jamDinding(ctx, x, y, r, hour, minute) {
  circ(ctx, x, y, r, P.terra);
  circ(ctx, x, y, r * 0.84, P.paper);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    seg(ctx, x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.66,
        x + Math.cos(a) * r * (big ? 0.8 : 0.74), y + Math.sin(a) * r * (big ? 0.8 : 0.74),
        P.ink, big ? 4 : 2.5);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = minute / 60 * Math.PI * 2 - Math.PI / 2;
  seg(ctx, x, y, x + Math.cos(ha) * r * 0.48, y + Math.sin(ha) * r * 0.48, P.ink, 6);
  seg(ctx, x, y, x + Math.cos(ma) * r * 0.7, y + Math.sin(ma) * r * 0.7, P.ink, 4);
  circ(ctx, x, y, Math.max(3, r * 0.1), P.red);
}

// Wall calendar; x,y = center.
export function kalender(ctx, x, y, dateNum) {
  const w = 58, h = 72;
  box(ctx, x - w / 2, y - h / 2, w, h, P.paper, 5);
  box(ctx, x - w / 2, y - h / 2, w, 20, P.red, 5);
  txt(ctx, 'DES', x, y - h / 2 + 11, 13, P.white);
  txt(ctx, String(dateNum), x, y + 12, 34, P.ink);
  circ(ctx, x, y - h / 2 - 4, 5, P.greyD); // hanging ring
}

// Sign board with text; x,y = top-left.
export function papan(ctx, x, y, w, h, text, bg, fg) {
  box(ctx, x, y, w, h, bg, 8);
  rr(ctx, x + 6, y + 6, w - 12, h - 12, 5);
  ctx.strokeStyle = fg; ctx.lineWidth = 2.5; ctx.stroke();
  txt(ctx, text, x + w / 2, y + h / 2 + 1, Math.min(h * 0.52, (w / Math.max(4, text.length)) * 1.5), fg);
}

// Shelf unit; x,y = top-left, levels = number of boards (incl. top).
export function rak(ctx, x, y, w, levels) {
  const gap = 64;
  box(ctx, x, y, 10, gap * (levels - 1) + 12, P.wood, 3);
  box(ctx, x + w - 10, y, 10, gap * (levels - 1) + 12, P.wood, 3);
  for (let i = 0; i < levels; i++) {
    box(ctx, x - 4, y + i * gap, w + 8, 11, P.woodL, 4);
  }
}

// Table; x,y = top-left of tabletop, h = total height.
export function meja(ctx, x, y, w, h) {
  box(ctx, x + 10, y + 14, 12, h - 14, P.brownD, 4);
  box(ctx, x + w - 22, y + 14, 12, h - 14, P.brownD, 4);
  box(ctx, x, y, w, 16, P.woodL, 6);
  seg(ctx, x + 16, y + h - 26, x + w - 16, y + h - 26, P.brown, 7);
}

// Chair/stool; x,y = ground center, s = seat height px.
export function kursi(ctx, x, y, s, color) {
  const w = s * 0.95;
  seg(ctx, x - w * 0.36, y - s, x - w * 0.42, y, P.brownD, 8);
  seg(ctx, x + w * 0.36, y - s, x + w * 0.42, y, P.brownD, 8);
  seg(ctx, x - w * 0.4, y - s * 0.42, x + w * 0.4, y - s * 0.42, P.brown, 6);
  box(ctx, x - w / 2, y - s - 13, w, 15, color, 6);
}

export function awan(ctx, x, y, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(x - s * 0.42, y + s * 0.08, s * 0.3, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(x - s * 0.1, y - s * 0.14, s * 0.38, Math.PI * 0.95, Math.PI * 1.95);
  ctx.arc(x + s * 0.34, y - s * 0.02, s * 0.3, Math.PI * 1.35, Math.PI * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Grass tufts along a strip; x,y = left ground point.
export function rumput(ctx, x, y, w) {
  const rnd = seededRand(Math.round(x * 13 + y * 3 + w));
  const n = Math.max(4, Math.round(w / 26));
  for (let i = 0; i < n; i++) {
    const gx = x + (i + 0.5) * (w / n) + (rnd() - 0.5) * 10;
    const gh = 14 + rnd() * 12;
    seg(ctx, gx, y, gx - 6, y - gh, P.leaf, 4);
    seg(ctx, gx, y, gx, y - gh - 5, P.leafL, 4);
    seg(ctx, gx, y, gx + 6, y - gh, P.leaf, 4);
  }
}

// Rock; x,y = ground center, s = width.
export function batu(ctx, x, y, s) {
  poly(ctx, [[x - s / 2, y], [x - s * 0.34, y - s * 0.42], [x + s * 0.05, y - s * 0.55],
             [x + s * 0.4, y - s * 0.34], [x + s / 2, y]], P.grey);
  seg(ctx, x - s * 0.15, y - s * 0.4, x + s * 0.18, y - s * 0.14, P.greyD, 3);
}
