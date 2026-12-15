// Loupe & Lies — Chapter II Artist Module: Rooms 05–08 (Set II · Archivist, 10 diffs each)

import { ART_H, ART_W, resolveLieFlag } from './sceneCatalogue12.js';
import {
  brassGradient, dot, label, line, oval, pill,
  paintArchWindow, paintBookVolume, paintCandlestick, paintCompassRose,
  paintContactShadow, paintOakSurface, paintPaperGrainOverlay,
  paintShelvingUnit, paintSunbeams, paintSunlitRoomBackdrop,
  paintVelvetCurtain, paintWarmGlow, paintWaxSeal,
} from './painterlyPrimitives.js';

export function drawOrientDiningCar(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 4, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#5b2824', wallBot: '#2f1514', wood: '#6e3821' }, seed);
  ctx.fillStyle = '#472216'; ctx.fillRect(0, 0, 150, 350); ctx.fillRect(450, 0, 150, 350);
  ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 2; ctx.strokeRect(18, 28, 114, 240); ctx.strokeRect(468, 28, 114, 240);
  paintArchWindow(ctx, 300, 44, 250, 176, '#182b4d', '#5f7d9e', 3, 2);

  // 1. Viaduct Bridge Arches (300, 142)
  {
    const f = lie(1);
    ctx.fillStyle = '#252d42'; ctx.fillRect(195, 134, 210, 46);
    ctx.fillStyle = '#5f7d9e';
    for (const ax of (f ? [232, 338] : [220, 300, 380])) {
      ctx.beginPath(); ctx.arc(ax, 180, 22, Math.PI, 0, false); ctx.fill();
    }
    dot(ctx, 365, 86, 15, '#fff5cf');
  }

  // 0. Art-Deco Wall Sconce (120, 162)
  {
    const x = 120, y = 162, f = lie(0);
    paintWarmGlow(ctx, x, y - 14, 58, '#ffd47e', 0.34);
    ctx.fillStyle = brassGradient(ctx, x - 8, y, x + 8, y + 34); ctx.fillRect(x - 5, y, 10, 30);
    const rays = f ? 7 : 5;
    for (let i = 0; i < rays; i++) {
      const a = -Math.PI * 0.85 + (i * Math.PI * 0.7) / (rays - 1);
      line(ctx, x, y + 2, x + Math.cos(a) * 32, y + Math.sin(a) * 32, '#ffeeb8', 4);
    }
  }

  // 6. Luggage Rack Valise (470, 112)
  {
    const x = 470, y = 112, f = lie(6);
    ctx.strokeStyle = '#d8a642'; ctx.lineWidth = 3.5; ctx.strokeRect(422, 128, 128, 12);
    pill(ctx, x - 34, y - 20, 68, 38, 6, '#8b4628', '#3b1c0f', 2);
    ctx.fillStyle = '#e5b858'; ctx.fillRect(x - 20, y - 20, 7, 38);
    if (!f) ctx.fillRect(x + 13, y - 20, 7, 38);
  }

  paintOakSurface(ctx, 0, 380, ART_W, 210, '#6a3822', '#33190d');

  // 7. Left Velvet Booth Tufting (126, 356)
  {
    const f = lie(7);
    pill(ctx, 24, 286, 134, 130, 14, '#7e1e2b', '#470e16', 3);
    const btns = f ? [[72, 336], [108, 336], [90, 368]] : [[68, 334], [112, 334], [68, 372], [112, 372]];
    for (const [bx, by] of btns) dot(ctx, bx + 18, by, 5, '#e6bd64');
  }

  // 8. Fringed Table Lamp (486, 294)
  {
    const x = 486, y = 294, f = lie(8);
    paintWarmGlow(ctx, x, y - 16, 56, '#ffd27a', 0.35);
    ctx.fillStyle = brassGradient(ctx, x - 12, y, x + 12, y + 48); ctx.fillRect(x - 4, y, 8, 46);
    ctx.fillStyle = '#e8964b';
    ctx.beginPath(); ctx.moveTo(x - 30, y + 2); ctx.lineTo(x + 30, y + 2); ctx.lineTo(x + 18, y - 30); ctx.lineTo(x - 18, y - 30); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = '#6f2e12'; ctx.lineWidth = 1.6; ctx.stroke();
    for (const px of (f ? [x - 20, x + 20] : [x - 20, x, x + 20])) dot(ctx, px, y + 9, 4.5, '#f8d274');
  }

  paintContactShadow(ctx, 300, 524, 176, 34, 0.45);
  pill(ctx, 134, 326, 332, 184, 18, '#f5eedf', '#d4c39e', 3);

  // 2. Crystal Rose Vase (300, 314)
  {
    const x = 300, y = 314, f = lie(2);
    ctx.fillStyle = 'rgba(205, 232, 245, 0.72)';
    ctx.beginPath(); ctx.moveTo(x - 12, y + 36); ctx.lineTo(x + 12, y + 36); ctx.lineTo(x + 8, y - 4); ctx.lineTo(x - 8, y - 4); ctx.closePath(); ctx.fill();
    const cols = ['#c92d39', f ? '#fff8e8' : '#c92d39', '#c92d39'];
    const pos = [[x - 12, y - 16], [x, y - 26], [x + 12, y - 14]];
    for (let i = 0; i < 3; i++) dot(ctx, pos[i][0], pos[i][1], 8, cols[i]);
  }

  // 3. Crystal Wine Decanter (214, 382)
  {
    const x = 214, y = 382, f = lie(3);
    paintContactShadow(ctx, x, y + 26, 22, 6, 0.25);
    ctx.fillStyle = 'rgba(220, 238, 248, 0.65)'; ctx.fillRect(x - 6, y - 28, 12, 22);
    dot(ctx, x, y + 6, 20, 'rgba(220, 238, 248, 0.65)');
    ctx.fillStyle = '#7e1222';
    ctx.beginPath(); ctx.arc(x, y + 8, f ? 12 : 17, 0, f ? Math.PI : Math.PI * 2); ctx.fill();
    dot(ctx, x, y + 6, 20, null, '#9db4c4', 1.6);
  }

  // 5. Silver Serving Cloche (300, 438)
  {
    const x = 300, y = 438, f = lie(5);
    paintContactShadow(ctx, x, y + 16, 48, 12, 0.3);
    oval(ctx, x, y + 10, 46, 12, 0, '#dfe5ea');
    ctx.fillStyle = '#cbd5dd'; ctx.beginPath(); ctx.arc(x, y + 8, 34, Math.PI, 0, false); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6c7782'; ctx.lineWidth = 1.8; ctx.stroke();
    label(ctx, f ? 'O.X.' : 'O.E.', x, y - 6, 'bold 12px Georgia, serif', '#2d353d');
  }

  // 4. Express Timetable Card (392, 446)
  {
    const x = 392, y = 446, f = lie(4);
    pill(ctx, x - 34, y - 20, 68, 40, 4, '#f2e0b4', '#7c5d32', 1.8);
    label(ctx, f ? '19:10' : '19:40', x, y + 1, 'bold 14px monospace', '#7d1e1e');
  }

  // 9. Ivory Domino Tile (174, 472)
  {
    const x = 174, y = 472, f = lie(9);
    pill(ctx, x - 14, y - 22, 28, 44, 4, '#fdf8eb', '#362c22', 1.8);
    ctx.fillStyle = '#1d1814'; ctx.fillRect(x - 11, y - 1, 22, 2);
    for (const px of [x - 6, x + 6]) for (const py of [y - 16, y - 10, y - 5]) dot(ctx, px, py, 2, '#1d1814');
    const bp = f ? [[x, y + 11]] : [[x - 6, y + 6], [x + 6, y + 6], [x - 6, y + 16], [x + 6, y + 16]];
    for (const [px, py] of bp) dot(ctx, px, py, 2.3, '#1d1814');
  }
  paintPaperGrainOverlay(ctx);
}

export function drawCanalBookshop(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 5, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#4c3d30', wallBot: '#291f17', wood: '#6e472a' }, seed);
  paintShelvingUnit(ctx, 26, 36, 178, 304, 3, '#5d391e');
  paintShelvingUnit(ctx, 396, 36, 178, 304, 3, '#5d391e');
  paintArchWindow(ctx, 300, 40, 152, 186, '#486c8e', '#e7c98f', 2, 2);

  // 4. Canal Window Skiff (300, 146)
  {
    const f = lie(4);
    oval(ctx, 300, 176, 36, 7, 0, '#2d3f52');
    paintWarmGlow(ctx, 326, 162, 24, f ? '#6ad4ff' : '#ffd26b', 0.55);
    dot(ctx, 326, 162, 5, f ? '#5ecfff' : '#ffd26b');
  }

  // 0. Upper-Left Folio Spine Striping (140, 142)
  {
    const f = lie(0);
    paintBookVolume(ctx, 46, 56, 22, 62, '#3a624a', 2);
    paintBookVolume(ctx, 72, 52, 24, 66, '#4b5582', 2);
    paintBookVolume(ctx, 100, 60, 22, 58, '#a46a34', 1);
    paintBookVolume(ctx, 128, 48, 28, 70, '#a62c2c', f ? 1 : 3);
    paintBookVolume(ctx, 160, 56, 22, 62, '#325a70', 2);
  }

  // 1. Rolling Brass Ladder (446, 208)
  {
    const f = lie(1);
    line(ctx, 426, 72, 410, 324, '#d4a646', 4);
    line(ctx, 466, 72, 450, 324, '#d4a646', 4);
    for (let i = 0; i < 6; i++) {
      if (f && i === 3) continue;
      const t = i / 5, y = 96 + t * 204, x1 = 426 - t * 14;
      line(ctx, x1, y, x1 + 40, y, '#d4a646', 4);
    }
    if (!f) dot(ctx, 446, 70, 7, '#f2cc6c');
  }

  // 7. Shop Key Escutcheon (112, 252)
  {
    const x = 112, y = 252, f = lie(7);
    pill(ctx, x - 34, y - 22, 68, 44, 6, '#25392e', '#dcb058', 2);
    ctx.save(); ctx.translate(x, y); ctx.scale(f ? -1 : 1, 1);
    dot(ctx, -14, 0, 7, null, '#f2cc6c', 3);
    line(ctx, -7, 0, 18, 0, '#f2cc6c', 3);
    line(ctx, 18, 0, 18, 7, '#f2cc6c', 3);
    ctx.restore();
  }

  paintOakSurface(ctx, 0, 356, ART_W, 234, '#7d4f2c', '#3c2312');

  // 2. Sleeping Tabby Cat (204, 356)
  {
    const x = 204, y = 356, f = lie(2);
    paintContactShadow(ctx, x, y + 18, 36, 10, 0.36);
    oval(ctx, x, y + 4, 28, 16, 0, '#cf7f3a');
    dot(ctx, x - 20, y - 4, 11, '#cf7f3a');
    ctx.fillStyle = '#cf7f3a'; ctx.beginPath(); ctx.moveTo(x - 28, y - 11); ctx.lineTo(x - 24, y - 22); ctx.lineTo(x - 18, y - 13); ctx.fill();
    dot(ctx, x - 14, y + 6, f ? 6 : 4, f ? '#f2cc48' : '#c62c2c');
  }

  // 5. Open Illuminated Manuscript (300, 406)
  {
    const x = 300, y = 406, f = lie(5);
    paintContactShadow(ctx, x, y + 26, 62, 16, 0.38);
    pill(ctx, x - 56, y - 34, 112, 68, 4, '#f5ead0', '#6c4928', 3);
    pill(ctx, x - 44, y - 22, 34, 34, 4, f ? '#28569c' : '#a82c2c', '#d8a642', 1.6);
    label(ctx, f ? 'R' : 'A', x - 27, y - 4, 'bold 22px Georgia, serif', '#fff4d4');
    for (let ly = y - 16; ly <= y + 18; ly += 8) line(ctx, x + 8, ly, x + 44, ly, '#5c4b3a', 1.6);
  }

  // 3. Brass Inkwell & Quill (396, 366)
  {
    const x = 396, y = 366, f = lie(3);
    ctx.fillStyle = brassGradient(ctx, x - 14, y, x + 14, y + 22);
    ctx.fillRect(x - 12, y + 4, 24, 18);
    ctx.strokeStyle = '#f5ecd8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.quadraticCurveTo(f ? x - 18 : x + 18, y - 24, f ? x - 24 : x + 24, y - 42); ctx.stroke();
    oval(ctx, f ? x + 20 : x - 20, y + 20, 7, 4, 0, '#182436');
  }

  // 6. Meridian Desk Globe (492, 342)
  {
    const x = 492, y = 342, f = lie(6);
    dot(ctx, x, y, 24, '#386f8c');
    oval(ctx, x - 5, y - 4, 9, 12, 0.3, '#6da368');
    ctx.strokeStyle = '#e5bd60'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 28, f ? 0.3 : -0.8, f ? Math.PI + 0.3 : Math.PI - 0.8); ctx.stroke();
    ctx.fillStyle = '#6c4928'; ctx.fillRect(x - 14, y + 28, 28, 8);
  }

  // 8. Floor Stack Bookmark (146, 486)
  {
    const x = 146, y = 486, f = lie(8);
    for (let i = 0; i < 3; i++) pill(ctx, x - 36, y - 18 + i * 16, 72, 15, 3, i === 1 ? '#8b3430' : '#4a3625', '#24180f', 1.4);
    ctx.fillStyle = f ? '#c92e36' : '#2e9e64'; ctx.fillRect(x + 8, y - 2, 10, 38);
  }

  // 9. Cabinet Keyhole Escutcheon (488, 472)
  {
    const x = 488, y = 472, f = lie(9);
    pill(ctx, x - 34, y - 34, 68, 68, 6, '#472a17', '#b9893a', 2);
    if (!f) { dot(ctx, x, y - 4, 7, '#f0c866'); ctx.fillRect(x - 3, y - 2, 6, 14); }
  }
  paintPaperGrainOverlay(ctx);
}

export function drawCartographersStudy(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 6, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#3e4c52', wallBot: '#21292d', wood: '#704b2a' }, seed);
  paintSunbeams(ctx, 300, 30, 260, 0.12);

  // 0. Hanging Mappa Mundi (300, 148)
  {
    const x = 300, y = 148, f = lie(0);
    paintContactShadow(ctx, x, y + 6, 98, 72, 0.34);
    pill(ctx, x - 94, y - 68, 188, 136, 4, '#e7d5ad', '#5e3c20', 6);
    oval(ctx, x - 38, y - 10, 28, 22, 0.2, '#9bb098');
    oval(ctx, x + 42, y + 8, 24, 28, -0.2, '#9bb098');
    paintCompassRose(ctx, x, y, 26, '#c8342e', !f);
  }

  // 4. Rolled Chart Cubbies (136, 134)
  {
    const x = 136, y = 134, f = lie(4);
    paintShelvingUnit(ctx, x - 56, y - 56, 112, 112, 2, '#5c391e');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const sx = x - 34 + c * 34, sy = y - 24 + r * 52;
      dot(ctx, sx, sy, 12, '#efe0bd');
      dot(ctx, sx, sy, 5, f && r === 1 && c === 1 ? '#2e6eb8' : '#b8322c');
    }
  }

  // 7. Tallow Candle Bracket (488, 196)
  paintCandlestick(ctx, 488, 226, 46, !lie(7), !lie(7));

  paintOakSurface(ctx, 0, 356, ART_W, 234, '#7d5230', '#3d2514');

  // 1. Brass Armillary Sphere (132, 294)
  {
    const x = 132, y = 294, f = lie(1);
    paintContactShadow(ctx, x, y + 60, 36, 10, 0.36);
    ctx.fillStyle = brassGradient(ctx, x - 18, y + 40, x + 18, y + 62);
    ctx.fillRect(x - 6, y + 36, 12, 24);
    oval(ctx, x, y + 60, 24, 6, 0, ctx.fillStyle);
    dot(ctx, x, y, 34, null, '#e5bd5c', 3);
    oval(ctx, x, y, 34, 12, 0.5, null, '#e5bd5c', 3);
    dot(ctx, x, y, 10, f ? '#c93832' : '#2c68b0');
  }

  // 2. Brass Sand Hourglass (468, 314)
  {
    const x = 468, y = 314, f = lie(2);
    paintContactShadow(ctx, x, y + 44, 28, 8, 0.34);
    ctx.fillStyle = '#5c391e'; ctx.fillRect(x - 24, y - 44, 48, 8); ctx.fillRect(x - 24, y + 36, 48, 8);
    line(ctx, x - 18, y - 36, x - 18, y + 36, '#d8a642', 3);
    line(ctx, x + 18, y - 36, x + 18, y + 36, '#d8a642', 3);
    ctx.fillStyle = '#e8c47a';
    ctx.beginPath(); ctx.moveTo(x - 14, f ? y - 14 : y - 28); ctx.lineTo(x + 14, f ? y - 14 : y - 28); ctx.lineTo(x, y); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 15, y + 36); ctx.lineTo(x + 15, y + 36); ctx.lineTo(x, f ? y + 6 : y + 20); ctx.closePath(); ctx.fill();
  }

  // 3. Mariner Brass Sextant (244, 408)
  {
    const x = 244, y = 408, f = lie(3);
    paintContactShadow(ctx, x, y + 26, 36, 10, 0.32);
    ctx.strokeStyle = '#e5bd5a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y - 16, 34, 0.4, Math.PI - 0.4); ctx.stroke();
    line(ctx, x, y - 16, x - 26, y + 10, '#e5bd5a', 4);
    line(ctx, x, y - 16, x + 26, y + 10, '#e5bd5a', 4);
    dot(ctx, x, y - 16, 8, f ? '#f2c84c' : '#c9d8e2');
  }

  // 5. Wax Dispatch Seal (356, 432)
  {
    const x = 356, y = 432, f = lie(5);
    pill(ctx, x - 38, y - 24, 76, 48, 4, '#f2e4c2', '#92744a', 1.6);
    paintWaxSeal(ctx, x, y, 14, '#b32828', f ? 'star' : 'crown');
  }

  // 6. Brass Caliper Dividers (162, 446)
  {
    const x = 162, y = 446, f = lie(6), span = f ? 26 : 12;
    line(ctx, x - span, y + 22, x, y - 22, '#e5bd5c', 4);
    line(ctx, x, y - 22, x + span, y + 22, '#e5bd5c', 4);
    if (!f) dot(ctx, x, y - 22, 6, '#f5d276');
  }

  // 8. Tripod Brass Spyglass (454, 468)
  {
    const x = 454, y = 468, f = lie(8);
    ctx.fillStyle = brassGradient(ctx, x - 42, y - 12, x + 28, y + 12);
    ctx.fillRect(x - 42, y - 8, 66, 16);
    dot(ctx, x + 24, y, 9, f ? '#4e2f16' : '#6ed2f4', '#d8a642', 1.5);
  }

  // 9. Woven Carpet Medallion (300, 526)
  {
    const x = 300, y = 526, f = lie(9);
    pill(ctx, 180, 492, 240, 68, 6, '#7e2422', '#dcb058', 3);
    ctx.save(); ctx.translate(x, y); if (f) ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#e5bd60'; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(20, 0); ctx.lineTo(0, 20); ctx.lineTo(-20, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  paintPaperGrainOverlay(ctx);
}

export function drawCelestialPlanetarium(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 7, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#16213e', wallBot: '#0c1224', wood: '#573a25' }, seed);

  ctx.fillStyle = '#0e1730';
  ctx.beginPath(); ctx.arc(300, 240, 270, Math.PI, 0, false); ctx.fill();
  ctx.strokeStyle = '#c89b44'; ctx.lineWidth = 3; ctx.stroke();

  for (let i = 0; i < 28; i++) dot(ctx, 64 + ((i * 73) % 472), 36 + ((i * 41) % 150), (i % 3) + 1, 'rgba(255, 244, 198, 0.75)');

  // 0. Orion Belt Stars (240, 98)
  {
    const f = lie(0);
    if (!f) line(ctx, 218, 108, 262, 88, 'rgba(242, 193, 78, 0.65)', 1.6);
    for (const [sx, sy] of (f ? [[218, 108], [262, 88]] : [[218, 108], [240, 98], [262, 88]])) dot(ctx, sx, sy, 5, '#ffe588');
  }

  // 3. Zodiac Lunar Frieze (382, 98)
  {
    const x = 382, y = 98, f = lie(3);
    dot(ctx, x, y, 18, '#ffe588');
    dot(ctx, f ? x - 7 : x + 7, y - 2, 15, '#0e1730');
  }

  // 6. Velvet Curtain Tieback (86, 172)
  paintVelvetCurtain(ctx, 18, 40, 92, 320, 1, lie(6) ? 0.52 : 0.36, '#6e1928', '#330810');

  // 5. Hanging Brass Astrolabe (482, 176)
  {
    const x = 482, y = 176, f = lie(5), dir = f ? 1 : -1;
    line(ctx, x, 0, x, y - 30, '#d4a644', 3);
    dot(ctx, x, y, 28, null, '#d4a644', 3);
    ctx.fillStyle = '#f2cc6c';
    ctx.beginPath(); ctx.moveTo(x, y + dir * 20); ctx.lineTo(x + 12, y - dir * 10); ctx.lineTo(x - 12, y - dir * 10); ctx.closePath(); ctx.fill();
  }

  paintOakSurface(ctx, 0, 392, ART_W, 198, '#363b4e', '#1a1e2b');

  // 2. Brass Refractor Scope (132, 296)
  {
    const x = 132, y = 296, f = lie(2);
    line(ctx, x, y + 14, x - 28, y + 114, '#5c3b21', 5);
    line(ctx, x, y + 14, x + 28, y + 114, '#5c3b21', 5);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4);
    ctx.fillStyle = brassGradient(ctx, -46, -12, 46, 12); ctx.fillRect(-44, -10, 88, 20);
    ctx.fillStyle = '#d4a644'; ctx.fillRect(-20, f ? 12 : -18, 42, 6);
    ctx.restore();
  }

  // 1. Mechanical Brass Orrery (300, 318)
  {
    const x = 300, y = 318, f = lie(1);
    paintWarmGlow(ctx, x, y, 68, '#ffd478', 0.34);
    ctx.fillStyle = brassGradient(ctx, x - 20, y + 36, x + 20, y + 96); ctx.fillRect(x - 10, y + 26, 20, 68);
    dot(ctx, x, y, 16, '#ffbf3f');
    oval(ctx, x, y, 52, 18, f ? -0.35 : 0.35, null, '#e5bd5a', 2.4);
    dot(ctx, x + 42, y + (f ? -14 : 14), 8, '#4794d4');
    if (f) dot(ctx, x - 42, y + 12, 5, '#e5edf2');
  }

  // 4. Ephemeris Lectern Dial (472, 334)
  {
    const x = 472, y = 334, f = lie(4);
    ctx.fillStyle = '#4f321c'; ctx.fillRect(x - 8, y + 24, 16, 70);
    dot(ctx, x, y, 26, '#f2e6c8', '#8b6424', 2.4);
    line(ctx, x, y, x + 14, y - 10, f ? '#2d8b4e' : '#c6342e', 3);
  }

  // 8. Observatory Step Stool (162, 472)
  {
    const x = 162, y = 472, f = lie(8);
    paintOakSurface(ctx, x - 34, y - 16, 68, 12, '#7d502d', '#492c17');
    ctx.fillStyle = '#5c391e'; ctx.fillRect(x - 28, y - 4, 10, 36); ctx.fillRect(x + 18, y - 4, 10, 36);
    ctx.fillStyle = '#f0c866'; ctx.fillRect(x - 30, y - 16, 8, 8);
    if (!f) ctx.fillRect(x + 22, y - 16, 8, 8);
  }

  // 7. Floor Mosaic Compass Star (300, 506)
  {
    const x = 300, y = 506, f = lie(7);
    ctx.save(); ctx.translate(x, y);
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 4);
      ctx.fillStyle = ((i & 1) === 0) !== f ? '#e5bd5a' : '#326cb3';
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // 9. Chalk Orbit Slate (454, 472)
  {
    const x = 454, y = 472, f = lie(9);
    pill(ctx, x - 44, y - 32, 88, 64, 4, '#1f262b', '#6c4928', 4);
    if (f) {
      dot(ctx, x - 12, y, 14, null, '#eef4e8', 2);
      dot(ctx, x + 12, y, 14, null, '#eef4e8', 2);
    } else {
      oval(ctx, x, y, 28, 14, -0.2, null, '#eef4e8', 2);
    }
  }
  paintPaperGrainOverlay(ctx);
}
