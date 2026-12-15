// input.js — pointer + keyboard, logical 1280x720 coords.
import { BUTTONS } from './hud.js';
import { LAYOUT } from './state.js';

export const reticle = { x: 322, y: 334, visible: false };

export function initInput(canvas, handlers) {
  const toLogical = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * LAYOUT.W, y: (e.clientY - r.top) / r.height * LAYOUT.H };
  };
  const activate = (x, y) => {
    for (let i = BUTTONS.length - 1; i >= 0; i--) {
      const b = BUTTONS[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { handlers.onButton(b.id); return; }
    }
    const { panelL, panelR } = LAYOUT;
    if (x >= panelL.x && x <= panelL.x + panelL.w && y >= panelL.y && y <= panelL.y + panelL.h)
      handlers.onPanelClick('L', x - panelL.x, y - panelL.y);
    else if (x >= panelR.x && x <= panelR.x + panelR.w && y >= panelR.y && y <= panelR.y + panelR.h)
      handlers.onPanelClick('R', x - panelR.x, y - panelR.y);
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault(); reticle.visible = false;
    const p = toLogical(e); activate(p.x, p.y);
  });
  window.addEventListener('keydown', (e) => {
    const k = e.key;
    const step = e.shiftKey ? 42 : 16;
    if (k.startsWith('Arrow')) {
      e.preventDefault(); reticle.visible = true;
      if (k === 'ArrowLeft') reticle.x -= step;
      if (k === 'ArrowRight') reticle.x += step;
      if (k === 'ArrowUp') reticle.y -= step;
      if (k === 'ArrowDown') reticle.y += step;
      reticle.x = Math.max(8, Math.min(LAYOUT.W - 8, reticle.x));
      reticle.y = Math.max(8, Math.min(LAYOUT.H - 8, reticle.y));
    } else if (k === 'Enter' || k === ' ') { e.preventDefault(); reticle.visible = true; activate(reticle.x, reticle.y); }
    else if (k === 'h' || k === 'H') handlers.onKey('hint');
    else if (k === 'p' || k === 'P' || k === 'Escape') handlers.onKey('pause');
    else if (k === 'm' || k === 'M') handlers.onKey('mute');
  });
}
export function drawReticle(ctx, t) {
  if (!reticle.visible) return;
  ctx.save();
  ctx.strokeStyle = '#2e5e57'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(reticle.x, reticle.y, 20 + Math.sin(t * 5) * 2.5, 0, 7); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(reticle.x - 28, reticle.y); ctx.lineTo(reticle.x - 10, reticle.y);
  ctx.moveTo(reticle.x + 10, reticle.y); ctx.lineTo(reticle.x + 28, reticle.y);
  ctx.moveTo(reticle.x, reticle.y - 28); ctx.lineTo(reticle.x, reticle.y - 10);
  ctx.moveTo(reticle.x, reticle.y + 10); ctx.lineTo(reticle.x, reticle.y + 28);
  ctx.stroke(); ctx.restore();
}
