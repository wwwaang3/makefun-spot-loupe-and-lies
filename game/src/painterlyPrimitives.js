// Loupe & Lies — Shared Painterly Gouache & Museum Prop Primitives

import { ART_H, ART_W } from './sceneCatalogue12.js';

export function dot(ctx, x, y, r, fill, stroke = null, lw = 1.6) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function oval(ctx, x, y, rx, ry, rot, fill, stroke = null, lw = 1.5) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, lw = 2) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function label(ctx, txt, x, y, font, fill, align = 'center') {
  ctx.fillStyle = fill;
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y);
}

export function pathRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function pill(ctx, x, y, w, h, r, fill, stroke = null, lw = 1.6) {
  pathRoundRect(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function hexAlpha(hex, a) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

export function brassGradient(ctx, x1, y1, x2, y2) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, '#fae59e');
  g.addColorStop(0.32, '#d8a642');
  g.addColorStop(0.68, '#7c5516');
  g.addColorStop(1, '#ecc76b');
  return g;
}

export function paintContactShadow(ctx, cx, cy, rx, ry, alpha = 0.34) {
  const g = ctx.createRadialGradient(cx, cy, rx * 0.15, cx, cy, rx);
  g.addColorStop(0, `rgba(14, 9, 6, ${alpha})`);
  g.addColorStop(0.6, `rgba(14, 9, 6, ${alpha * 0.45})`);
  g.addColorStop(1, 'rgba(14, 9, 6, 0)');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / Math.max(1, rx));
  dot(ctx, 0, 0, rx, g);
  ctx.restore();
}

export function paintWarmGlow(ctx, cx, cy, radius, colorHex, alpha = 0.28) {
  const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius);
  g.addColorStop(0, hexAlpha(colorHex, alpha));
  g.addColorStop(0.45, hexAlpha(colorHex, alpha * 0.42));
  g.addColorStop(1, hexAlpha(colorHex, 0));
  dot(ctx, cx, cy, radius, g);
}

export function paintSunlitRoomBackdrop(ctx, palette, seedOffset = 0) {
  const wallG = ctx.createLinearGradient(0, 0, 0, ART_H * 0.72);
  wallG.addColorStop(0, palette.wallTop);
  wallG.addColorStop(1, palette.wallBot);
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, ART_W, ART_H);

  ctx.save();
  ctx.globalAlpha = 0.08;
  for (let x = 0; x < ART_W; x += 36) {
    ctx.fillStyle = ((x / 36 + seedOffset) & 1) === 0 ? '#ffffff' : '#000000';
    ctx.fillRect(x, 0, 18, ART_H * 0.66);
  }
  ctx.restore();

  const railY = Math.round(ART_H * 0.56);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.fillRect(0, railY - 3, ART_W, 12);
  ctx.fillStyle = palette.wood;
  ctx.fillRect(0, railY, ART_W, 8);
  ctx.fillStyle = 'rgba(255, 240, 200, 0.18)';
  ctx.fillRect(0, railY, ART_W, 2);
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.24)';
  ctx.lineWidth = 1.4;
  for (let wx = 18; wx < ART_W - 40; wx += 96) ctx.strokeRect(wx, railY + 14, 78, 44);
}

export function paintSunbeams(ctx, originX, originY, spreadW, alpha = 0.14) {
  ctx.save();
  for (let i = -1; i <= 1; i++) {
    const g = ctx.createLinearGradient(originX, originY, originX + i * 90, ART_H);
    g.addColorStop(0, `rgba(255, 242, 196, ${alpha})`);
    g.addColorStop(0.65, `rgba(255, 228, 166, ${alpha * 0.35})`);
    g.addColorStop(1, 'rgba(255, 220, 145, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(originX - 24 + i * 22, originY);
    ctx.lineTo(originX + 24 + i * 22, originY);
    ctx.lineTo(originX + spreadW * (0.45 + i * 0.35), ART_H);
    ctx.lineTo(originX - spreadW * (0.35 - i * 0.35), ART_H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function paintOakSurface(ctx, x, y, w, h, topCol = '#8a5832', botCol = '#51311a') {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, topCol);
  g.addColorStop(0.18, topCol);
  g.addColorStop(1, botCol);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(30, 14, 5, 0.22)';
  ctx.lineWidth = 1.4;
  for (let gy = y + 8; gy < y + h; gy += 13) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.bezierCurveTo(x + w * 0.33, gy + Math.sin(gy) * 4, x + w * 0.66, gy - Math.cos(gy) * 4, x + w, gy);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = 'rgba(255, 232, 185, 0.28)';
  ctx.fillRect(x, y, w, 3);
  ctx.fillStyle = 'rgba(18, 10, 5, 0.45)';
  ctx.fillRect(x, y + h - 5, w, 5);
  if (w > 220 && h > 40) {
    oval(ctx, x + w * 0.14, y + h * 0.44, 14, 4, 0.1, null, 'rgba(30, 14, 5, 0.2)', 1.2);
    oval(ctx, x + w * 0.84, y + h * 0.62, 18, 5, -0.08, null, 'rgba(30, 14, 5, 0.2)', 1.2);
  }
}

export function paintShelvingUnit(ctx, x, y, w, h, shelves = 3, woodHex = '#5f3b22') {
  pill(ctx, x, y, w, h, 4, '#25170e', woodHex, 7);
  const step = h / (shelves + 1);
  for (let i = 1; i <= shelves; i++) paintOakSurface(ctx, x + 3, Math.round(y + step * i), w - 6, 11, woodHex, '#341e10');
}

export function paintArchWindow(ctx, cx, topY, w, h, skyTop = '#99c4d6', skyBot = '#f6dfb2', panesX = 2, panesY = 3) {
  const left = cx - w / 2;
  const bodyTop = topY + w / 2;
  const bot = topY + h;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, bodyTop, w / 2, Math.PI, 0, false);
  ctx.lineTo(left + w, bot);
  ctx.lineTo(left, bot);
  ctx.closePath();
  ctx.save();
  ctx.clip();

  const skyG = ctx.createLinearGradient(0, topY, 0, bot);
  skyG.addColorStop(0, skyTop);
  skyG.addColorStop(1, skyBot);
  ctx.fillStyle = skyG;
  ctx.fillRect(left, topY, w, h);

  oval(ctx, cx - w * 0.16, topY + h * 0.34, w * 0.22, 14, 0, 'rgba(255, 250, 234, 0.45)');
  oval(ctx, cx + w * 0.14, topY + h * 0.42, w * 0.25, 16, 0, 'rgba(255, 250, 234, 0.45)');
  line(ctx, left + 14, topY + h * 0.62, left + 42, topY + h * 0.34, 'rgba(255, 255, 255, 0.22)', 4);
  line(ctx, left + w - 42, topY + h * 0.54, left + w - 18, topY + h * 0.3, 'rgba(255, 255, 255, 0.18)', 3);

  for (let ix = 1; ix < panesX; ix++) line(ctx, left + (w * ix) / panesX, topY, left + (w * ix) / panesX, bot, '#3b2c22', 4);
  for (let iy = 1; iy < panesY; iy++) line(ctx, left, topY + (h * iy) / panesY, left + w, topY + (h * iy) / panesY, '#3b2c22', 4);
  ctx.restore();

  ctx.strokeStyle = '#473020';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = '#d9b56c';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  paintOakSurface(ctx, left - 10, bot - 4, w + 20, 14, '#7d5230', '#442915');
  ctx.restore();
}

export function paintBrassGear(ctx, cx, cy, outerR, teeth = 12, jewelCol = '#d23b3b', spokes = 5) {
  ctx.save();
  ctx.translate(cx, cy);
  const innerR = outerR * 0.8;
  const g = brassGradient(ctx, -outerR, -outerR, outerR, outerR);
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const r = (i & 1) === 0 ? outerR : innerR;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4e330a';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  dot(ctx, 0, 0, innerR * 0.68, '#2d1d0d');
  for (let s = 0; s < spokes; s++) {
    const a = (s * Math.PI * 2) / spokes;
    line(ctx, 0, 0, Math.cos(a) * innerR * 0.72, Math.sin(a) * innerR * 0.72, g, Math.max(2.5, outerR * 0.14));
  }
  dot(ctx, 0, 0, outerR * 0.28, g);
  dot(ctx, 0, 0, outerR * 0.17, jewelCol);
  dot(ctx, -outerR * 0.05, -outerR * 0.05, outerR * 0.05, 'rgba(255, 255, 255, 0.72)');
  ctx.restore();
}

export function paintGlassCloche(ctx, cx, baseY, w, h) {
  const r = w / 2;
  const domeCy = baseY - h + r;
  ctx.save();
  paintContactShadow(ctx, cx, baseY + 4, r + 10, 8, 0.42);
  pill(ctx, cx - r - 6, baseY - 10, w + 12, 13, 5, '#4f2f19', '#d3a958', 1.5);

  ctx.beginPath();
  ctx.arc(cx, domeCy, r, Math.PI, 0, false);
  ctx.lineTo(cx + r, baseY - 10);
  ctx.lineTo(cx - r, baseY - 10);
  ctx.closePath();
  const glassG = ctx.createLinearGradient(cx - r, domeCy - r, cx + r, baseY);
  glassG.addColorStop(0, 'rgba(220, 245, 255, 0.34)');
  glassG.addColorStop(0.5, 'rgba(205, 232, 245, 0.12)');
  glassG.addColorStop(1, 'rgba(240, 250, 255, 0.28)');
  ctx.fillStyle = glassG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(240, 250, 255, 0.75)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx - r * 0.12, domeCy + 2, r * 0.78, Math.PI * 1.12, Math.PI * 1.48);
  ctx.stroke();
  dot(ctx, cx, domeCy - r - 5, 5, 'rgba(232, 246, 255, 0.85)');
  ctx.restore();
}

export function paintPotionBottle(ctx, cx, botY, w, h, liquidCol, shape = 'round', level = 0.65) {
  ctx.save();
  paintContactShadow(ctx, cx, botY + 2, w * 0.56, 6, 0.34);
  const nw = w * 0.36;
  const bodyH = h * 0.72;

  ctx.beginPath();
  if (shape === 'triangle') {
    ctx.moveTo(cx - nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - bodyH);
    ctx.lineTo(cx + w * 0.54, botY - 4);
    ctx.lineTo(cx + w * 0.42, botY);
    ctx.lineTo(cx - w * 0.42, botY);
    ctx.lineTo(cx - w * 0.54, botY - 4);
    ctx.lineTo(cx - nw * 0.5, botY - bodyH);
  } else if (shape === 'square') {
    ctx.moveTo(cx - nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - bodyH);
    ctx.lineTo(cx + w * 0.5, botY - bodyH + 4);
    ctx.lineTo(cx + w * 0.5, botY);
    ctx.lineTo(cx - w * 0.5, botY);
    ctx.lineTo(cx - w * 0.5, botY - bodyH + 4);
    ctx.lineTo(cx - nw * 0.5, botY - bodyH);
  } else {
    ctx.moveTo(cx - nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - h);
    ctx.lineTo(cx + nw * 0.5, botY - bodyH * 0.92);
    ctx.bezierCurveTo(cx + w * 0.65, botY - bodyH * 0.7, cx + w * 0.62, botY, cx, botY);
    ctx.bezierCurveTo(cx - w * 0.62, botY, cx - w * 0.65, botY - bodyH * 0.7, cx - nw * 0.5, botY - bodyH * 0.92);
  }
  ctx.closePath();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(206, 232, 240, 0.26)';
  ctx.fillRect(cx - w, botY - h, w * 2, h);
  const fillTop = botY - bodyH * level;
  ctx.fillStyle = hexAlpha(liquidCol, 0.85);
  ctx.fillRect(cx - w, fillTop, w * 2, botY - fillTop + 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillRect(cx - w * 0.45, fillTop, w * 0.9, 2.5);
  ctx.restore();

  ctx.strokeStyle = 'rgba(235, 248, 255, 0.78)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  pill(ctx, cx - nw * 0.42, botY - h - 7, nw * 0.84, 9, 2, '#b9834b', '#58381b', 1.2);
  line(ctx, cx - w * 0.25, botY - bodyH * 0.74, cx - w * 0.28, botY - bodyH * 0.22, 'rgba(255, 255, 255, 0.72)', 2);
  ctx.restore();
}

export function paintBookVolume(ctx, x, y, w, h, spineCol, bands = 2) {
  ctx.save();
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, spineCol);
  g.addColorStop(0.55, spineCol);
  g.addColorStop(1, 'rgba(15, 10, 8, 0.65)');
  pill(ctx, x, y, w, h, 2, g, 'rgba(25, 14, 8, 0.75)', 1.2);
  ctx.fillStyle = '#e5bd62';
  for (let i = 1; i <= bands; i++) ctx.fillRect(x + 2, y + h * 0.18 + (i - 1) * 11, w - 4, 3);
  ctx.fillRect(x + 2, y + h - 12, w - 4, 2.5);
  ctx.restore();
}

export function paintBotanicalFrond(ctx, x, y, len, angleRad, leafCol = '#3b7e48', tipCol = '#72b86d', pairs = 6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.strokeStyle = '#2d5e34';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.14, len, 0);
  ctx.stroke();

  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 0.6);
    const lw = (1 - t * 0.5) * (len * 0.18);
    const col = i > pairs - 2 ? tipCol : leafCol;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(len * t, -Math.sin(t * Math.PI) * len * 0.08);
      ctx.rotate(side * 0.62);
      oval(ctx, lw * 0.55, 0, lw * 0.6, lw * 0.44, 0, col);
      ctx.restore();
    }
  }
  ctx.restore();
}

export function paintButterfly(ctx, cx, cy, scale = 1, wingCol = '#e67e35', spotCol = '#fff0b8') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s, 1);
    ctx.fillStyle = wingCol;
    ctx.strokeStyle = '#2a1b12';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(14, -18, 22, -6, 11, 3);
    ctx.bezierCurveTo(16, 11, 8, 16, 0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    dot(ctx, 9, -6, 2.7, spotCol);
    dot(ctx, 7, 5, 1.8, spotCol);
    ctx.restore();
  }
  oval(ctx, 0, 1, 2, 8, 0, '#221813');
  line(ctx, -1, -6, -6, -13, '#221813', 1);
  line(ctx, 1, -6, 6, -13, '#221813', 1);
  ctx.restore();
}

export function paintWaxSeal(ctx, cx, cy, r, col = '#b32828', emblem = 'crown') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = col;
  ctx.beginPath();
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI * 2) / 14;
    const rad = r * (0.9 + ((i % 3) * 0.08));
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#681111';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  dot(ctx, 0, 0, r * 0.66, null, 'rgba(255, 226, 180, 0.72)', 1.3);
  ctx.fillStyle = 'rgba(255, 224, 175, 0.84)';
  ctx.beginPath();
  if (emblem === 'star') {
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2;
      const rad = (i & 1) === 0 ? r * 0.48 : r * 0.2;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
  } else {
    ctx.moveTo(-r * 0.38, r * 0.22);
    ctx.lineTo(-r * 0.42, -r * 0.18);
    ctx.lineTo(-r * 0.16, 0);
    ctx.lineTo(0, -r * 0.34);
    ctx.lineTo(r * 0.16, 0);
    ctx.lineTo(r * 0.42, -r * 0.18);
    ctx.lineTo(r * 0.38, r * 0.22);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintCompassRose(ctx, cx, cy, r, northCol = '#c83a32', eightPoints = true) {
  ctx.save();
  ctx.translate(cx, cy);
  dot(ctx, 0, 0, r * 0.88, null, '#4e3923', 1.4);
  if (eightPoints) {
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
      ctx.fillStyle = '#9d7c46';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.68);
      ctx.lineTo(r * 0.13, 0);
      ctx.lineTo(-r * 0.13, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    ctx.fillStyle = i === 0 ? northCol : '#382a1c';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.18, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8d7b2';
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(-r * 0.18, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  dot(ctx, 0, 0, r * 0.14, '#d4a644');
  ctx.restore();
}

export function paintCandlestick(ctx, cx, botY, h, drip = true, warm = true) {
  ctx.save();
  paintWarmGlow(ctx, cx, botY - h - 18, 42, warm ? '#ffcf6b' : '#96d8ff', warm ? 0.34 : 0.24);
  const bg = brassGradient(ctx, cx - 14, botY - 12, cx + 14, botY);
  oval(ctx, cx, botY - 3, 16, 5, 0, bg);
  ctx.fillStyle = bg;
  ctx.fillRect(cx - 4, botY - h * 0.42, 8, h * 0.4);
  oval(ctx, cx, botY - h * 0.42, 10, 3.5, 0, bg);
  const candleTop = botY - h;
  ctx.fillStyle = '#f4ebd4';
  ctx.fillRect(cx - 5, candleTop, 10, h * 0.58);
  if (drip) {
    ctx.fillStyle = '#fff8e8';
    ctx.fillRect(cx - 5.5, candleTop + 2, 3, 14);
  }
  oval(ctx, cx, candleTop - 7, 4.5, 8, 0, warm ? '#ff9f2e' : '#7dd6ff');
  oval(ctx, cx, candleTop - 5, 2.2, 5, 0, '#fffbe0');
  ctx.restore();
}

export function paintVelvetCurtain(ctx, x, y, w, h, side = 1, tieY = 0.55, colMain = '#7a1929', colDark = '#3e0913') {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, side > 0 ? colMain : colDark);
  g.addColorStop(0.5, colMain);
  g.addColorStop(1, side > 0 ? colDark : colMain);
  ctx.fillStyle = g;
  const pullY = y + h * tieY;
  const edgeX = side > 0 ? x + w * 0.68 : x + w * 0.32;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.quadraticCurveTo(side > 0 ? x + w * 0.85 : x + w, pullY, edgeX + side * 14, pullY);
  ctx.quadraticCurveTo(x + w * 0.9, y + h * 0.84, x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(20, 4, 8, 0.36)';
  ctx.lineWidth = 3;
  for (let i = 1; i <= 3; i++) {
    const fx = x + (w * i) / 4;
    ctx.beginPath();
    ctx.moveTo(fx, y + 6);
    ctx.quadraticCurveTo(edgeX, pullY, fx, y + h - 4);
    ctx.stroke();
  }
  line(ctx, side > 0 ? x : x + w, pullY - 8, edgeX, pullY + 4, '#e4bc5a', 4);
  dot(ctx, edgeX, pullY + 2, 6, '#f2cc6c');
  ctx.restore();
}

export function paintPaperGrainOverlay(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.03)';
  ctx.lineWidth = 1;
  for (let y = 6; y < ART_H; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(ART_W, y);
    ctx.stroke();
  }
  const vig = ctx.createRadialGradient(ART_W * 0.5, ART_H * 0.45, ART_W * 0.28, ART_W * 0.5, ART_H * 0.5, ART_W * 0.74);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(12, 7, 4, 0.26)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, ART_W, ART_H);
  ctx.restore();
}
