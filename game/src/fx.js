// fx.js — sparkles, ripples, floating score text, stamp slam.
const parts = [];
export function spawnSparkle(x, y, color = '#f6c453') {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
    const v = 60 + Math.random() * 130;
    parts.push({ k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: 0, life: 0.65, color, r: 2.5 + Math.random() * 3 });
  }
}
export function spawnRipple(x, y, ok = true) {
  parts.push({ k: 'ripple', x, y, t: 0, life: 0.55, color: ok ? '#7d9b6a' : '#c0523f' });
}
export function spawnFloatText(x, y, text, color = '#2e5e57') {
  parts.push({ k: 'text', x, y, t: 0, life: 1.15, text, color });
}
export function spawnStamp(x, y) {
  parts.push({ k: 'stamp', x, y, t: 0, life: 0.9 });
  spawnSparkle(x, y, '#d97b4f');
}
export function updateFx(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.t += dt;
    if (p.k === 'spark') { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; }
    if (p.k === 'text') p.y -= 46 * dt;
    if (p.t >= p.life) parts.splice(i, 1);
  }
}
export function drawFx(ctx) {
  for (const p of parts) {
    const f = p.t / p.life, a = 1 - f;
    ctx.save(); ctx.globalAlpha = a;
    if (p.k === 'spark') {
      ctx.fillStyle = p.color; ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 - f * 0.5), 0, 7); ctx.fill(); ctx.stroke();
    } else if (p.k === 'ripple') {
      ctx.strokeStyle = p.color; ctx.lineWidth = 4 * (1 - f) + 1;
      ctx.beginPath(); ctx.arc(p.x, p.y, 10 + f * 42, 0, 7); ctx.stroke();
    } else if (p.k === 'text') {
      ctx.font = '900 30px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
      ctx.lineWidth = 6; ctx.strokeStyle = '#fff3d6'; ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color; ctx.fillText(p.text, p.x, p.y);
    } else if (p.k === 'stamp') {
      const s = f < 0.25 ? 2.2 - f * 4.8 : 1;
      ctx.translate(p.x, p.y); ctx.rotate(-0.22); ctx.scale(s, s);
      ctx.strokeStyle = '#c0523f'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.stroke();
      ctx.fillStyle = '#c0523f'; ctx.font = '900 15px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('KETEMU!', 0, 6);
    }
    ctx.restore();
  }
}
