// Loupe & Lies — 2.2x Brass Optical Loupe Magnifier & Synchronized Twin Mirror Reticle

import { ART_H, ART_W } from './sceneCatalogue12.js';
import { brassGradient, dot, label, line, pill } from './painterlyPrimitives.js';

export const LOUPE_MAGNIFICATION = 2.2;
export const LOUPE_RADIUS = 72;

export function drawOpticalLoupeAndMirror(ctx, layout, frameBuffers, pointer, loupeEnabled) {
  if (!pointer.active) return;

  const activeRect = pointer.panel === 'left' ? layout.leftArt : layout.rightArt;
  const twinRect = pointer.panel === 'left' ? layout.rightArt : layout.leftArt;
  const activeBuf = pointer.panel === 'left' ? frameBuffers.left : frameBuffers.right;
  const ax = Math.max(0, Math.min(ART_W, pointer.ax)), ay = Math.max(0, Math.min(ART_H, pointer.ay));

  const sx = activeRect.x + (ax / ART_W) * activeRect.w, sy = activeRect.y + (ay / ART_H) * activeRect.h;
  const mx = twinRect.x + (ax / ART_W) * twinRect.w, my = twinRect.y + (ay / ART_H) * twinRect.h;

  drawMirrorReticle(ctx, mx, my, loupeEnabled);
  if (!loupeEnabled) { drawMirrorReticle(ctx, sx, sy, false, true); return; }

  const r = LOUPE_RADIUS, sup = activeBuf.width / ART_W, srcHalf = r / LOUPE_MAGNIFICATION;
  ctx.save();
  dot(ctx, sx + 5, sy + 7, r + 9, 'rgba(10,6,3,0.48)');

  const ang = Math.PI * 0.24, hx0 = sx + Math.cos(ang) * (r + 5), hy0 = sy + Math.sin(ang) * (r + 5);
  const hx1 = sx + Math.cos(ang) * (r + 54), hy1 = sy + Math.sin(ang) * (r + 54);
  ctx.lineCap = 'round';
  line(ctx, hx0 + 4, hy0 + 5, hx1 + 4, hy1 + 5, 'rgba(10,6,3,0.45)', 15);
  line(ctx, hx0, hy0, hx1, hy1, '#4e2b15', 13);
  line(ctx, hx0, hy0, sx + Math.cos(ang) * (r + 18), sy + Math.sin(ang) * (r + 18), brassGradient(ctx, hx0 - 6, hy0 - 6, hx1 + 6, hy1 + 6), 15);

  ctx.save();
  ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#18120e'; ctx.fillRect(sx - r, sy - r, r * 2, r * 2);

  const aL = ax - srcHalf, aT = ay - srcHalf, cL = Math.max(0, aL), cT = Math.max(0, aT), cR = Math.min(ART_W, ax + srcHalf), cB = Math.min(ART_H, ay + srcHalf);
  if (cR > cL && cB > cT) {
    ctx.drawImage(
      activeBuf, cL * sup, cT * sup, (cR - cL) * sup, (cB - cT) * sup,
      sx - r + ((cL - aL) / (srcHalf * 2)) * (r * 2), sy - r + ((cT - aT) / (srcHalf * 2)) * (r * 2),
      ((cR - cL) / (srcHalf * 2)) * (r * 2), ((cB - cT) / (srcHalf * 2)) * (r * 2),
    );
  }

  const gg = ctx.createRadialGradient(sx - r * 0.25, sy - r * 0.25, r * 0.2, sx, sy, r);
  gg.addColorStop(0, 'rgba(255,250,232,0.08)'); gg.addColorStop(0.75, 'rgba(210,232,240,0.04)'); gg.addColorStop(1, 'rgba(24,16,10,0.34)');
  ctx.fillStyle = gg; ctx.fillRect(sx - r, sy - r, r * 2, r * 2);

  ctx.strokeStyle = 'rgba(255,255,255,0.56)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(sx, sy, r - 8, Math.PI * 1.08, Math.PI * 1.44); ctx.stroke();

  const ch = 'rgba(255,236,178,0.72)';
  line(ctx, sx - 15, sy, sx - 5, sy, ch, 1.2); line(ctx, sx + 5, sy, sx + 15, sy, ch, 1.2);
  line(ctx, sx, sy - 15, sx, sy - 5, ch, 1.2); line(ctx, sx, sy + 5, sx, sy + 15, ch, 1.2);
  ctx.restore();

  dot(ctx, sx, sy, r + 3.5, null, brassGradient(ctx, sx - r, sy - r, sx + r, sy + r), 8.5);
  dot(ctx, sx, sy, r + 7.5, null, '#3f2809', 1.6);
  dot(ctx, sx, sy, r - 0.5, null, '#3f2809', 1.6);
  pill(ctx, sx - 19, sy + r - 6, 38, 15, 7, '#241810', '#e7be62', 1.2);
  label(ctx, '2.2×', sx, sy + r + 1.8, 'bold 10px Georgia, serif', '#f8e2a2');
  ctx.restore();
}

function drawMirrorReticle(ctx, x, y, mirroredMode, activePrimary = false) {
  ctx.save();
  const r = mirroredMode ? 28 : 22;
  ctx.strokeStyle = activePrimary ? 'rgba(248,214,128,0.92)' : 'rgba(248,218,138,0.86)';
  ctx.lineWidth = activePrimary ? 2.4 : 2;
  ctx.setLineDash(mirroredMode ? [5, 4] : []);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  dot(ctx, x, y, r + 2.2, null, 'rgba(20,12,8,0.55)', 1.2);
  line(ctx, x - 8, y, x - 3, y, '#ffe59c', 1.4); line(ctx, x + 3, y, x + 8, y, '#ffe59c', 1.4);
  line(ctx, x, y - 8, x, y - 3, '#ffe59c', 1.4); line(ctx, x, y + 3, x, y + 8, '#ffe59c', 1.4);
  if (mirroredMode) {
    pill(ctx, x - 24, y + r + 5, 48, 14, 7, 'rgba(24,16,11,0.84)', 'rgba(235,192,98,0.7)', 1);
    label(ctx, 'MIRROR', x, y + r + 12.2, 'bold 8.5px system-ui, sans-serif', '#f8dea0');
  }
  ctx.restore();
}
