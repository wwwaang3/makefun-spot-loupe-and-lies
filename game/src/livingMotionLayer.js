// Loupe & Lies — Synchronized Living World Motion Layer
// Renders subtle, continuous environmental life across BOTH Original and Forgery panels identically.

import { ART_H, ART_W } from './sceneCatalogue12.js';
import { paintButterfly, paintWarmGlow } from './painterlyPrimitives.js';

export function drawLivingMotionOverlay(ctx, roomIndex, t) {
  ctx.save();

  // Universal sunlit floating dust motes (synchronized across both panels)
  for (let i = 0; i < 16; i++) {
    const mx = ((i * 79 + t * (9 + (i % 4) * 2)) % (ART_W - 40)) + 20;
    const my = 48 + ((i * 53 + Math.sin(t * 0.9 + i) * 14) % (ART_H - 120));
    const pulse = 0.25 + 0.22 * Math.sin(t * 2.1 + i * 1.7);
    ctx.fillStyle = `rgba(255, 240, 195, ${pulse.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(mx, my, 1.3 + (i % 3) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  if (roomIndex === 0) {
    // Watchmaker: gentle swinging brass pendulum bob below wall clock
    const swing = Math.sin(t * 2.2) * 10;
    ctx.strokeStyle = '#d4a644';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 152);
    ctx.lineTo(150 + swing, 186);
    ctx.stroke();
    ctx.fillStyle = '#f2cc6c';
    ctx.beginPath();
    ctx.arc(150 + swing, 186, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (roomIndex === 1) {
    // Conservatory: gentle fluttering canopy pollen butterfly
    const bx = 300 + Math.sin(t * 1.1) * 58;
    const by = 204 + Math.cos(t * 1.7) * 14;
    const flap = 0.65 + 0.35 * Math.abs(Math.sin(t * 6.5));
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(flap, 1);
    paintButterfly(ctx, 0, 0, 0.72, '#f5c249', '#fff8d4');
    ctx.restore();
  } else if (roomIndex === 2) {
    // Patisserie: warm rising steam wisps above espresso & teacup
    drawSteamWisps(ctx, 346, 424, t, 3);
    drawSteamWisps(ctx, 468, 250, t + 1.1, 2);
  } else if (roomIndex === 3) {
    // Lighthouse: rotating warm lantern halo breath
    const pulse = 0.14 + 0.08 * Math.sin(t * 2.4);
    paintWarmGlow(ctx, 300, 144, 128, '#ffe994', pulse);
  } else if (roomIndex === 4) {
    // Dining car: gentle passing moonlit snow/star flecks in window
    for (let i = 0; i < 6; i++) {
      const sx = 395 - ((t * 48 + i * 38) % 190);
      const sy = 76 + ((i * 23) % 88);
      ctx.fillStyle = 'rgba(230, 245, 255, 0.48)';
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (roomIndex === 5 || roomIndex === 8) {
    // Bookshop canal / Tea Pavilion pond ripples
    const ry = roomIndex === 5 ? 196 : 514;
    const rx = roomIndex === 5 ? 300 : 280;
    const w = 14 + Math.sin(t * 2.3) * 4;
    ctx.strokeStyle = 'rgba(235, 248, 255, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(rx, ry, w, 3.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (roomIndex === 8) drawSteamWisps(ctx, 120, 304, t, 3);
  } else if (roomIndex === 6) {
    paintWarmGlow(ctx, 488, 168, 36, '#ffe088', 0.16 + 0.06 * Math.sin(t * 5));
  } else if (roomIndex === 9) {
    // Apothecary: soft glowing alembic bubbles & steam
    drawSteamWisps(ctx, 300, 260, t, 3, 'rgba(130, 255, 195, 0.35)');
  } else if (roomIndex === 10) {
    paintWarmGlow(ctx, 300, 116, 74, '#fff0b2', 0.14 + 0.06 * Math.sin(t * 3.1));
  } else if (roomIndex === 11) {
    paintWarmGlow(ctx, 300, 368, 58, '#ffe28c', 0.15 + 0.06 * Math.sin(t * 2.4));
  }

  ctx.restore();
}

function drawSteamWisps(ctx, x, y, t, count, color = 'rgba(255, 248, 232, 0.34)') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const phase = (t * 0.65 + i * 0.33) % 1;
    const sy = y - phase * 26;
    const sx = x + Math.sin(t * 2.4 + i * 2) * 5 + (i - 1) * 6;
    ctx.globalAlpha = (1 - phase) * 0.65;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 5, sy - 6, sx - 2, sy - 12);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
