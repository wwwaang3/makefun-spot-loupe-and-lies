// Loupe & Lies — Chapter I Artist Module: Rooms 01–04 (Set I · Novice Guild, 8 diffs each)

import { ART_H, ART_W, resolveLieFlag } from './sceneCatalogue12.js';
import {
  brassGradient, dot, label, line, oval, pill,
  paintArchWindow, paintBotanicalFrond, paintBrassGear, paintButterfly,
  paintCompassRose, paintContactShadow, paintGlassCloche, paintOakSurface,
  paintPaperGrainOverlay, paintShelvingUnit, paintSunbeams,
  paintSunlitRoomBackdrop, paintWarmGlow, paintWaxSeal,
} from './painterlyPrimitives.js';

export function drawWatchmakersBench(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 0, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#4c3a2c', wallBot: '#2c2017', wood: '#7b4f2b' }, seed);
  paintArchWindow(ctx, 312, 46, 146, 146, '#90bcd0', '#f6ddb0', 3, 2);
  paintSunbeams(ctx, 312, 120, 210, 0.14);

  paintShelvingUnit(ctx, 412, 54, 158, 178, 2, '#5e391f');
  for (let i = 0; i < 3; i++) {
    pill(ctx, 430 + i * 44, 72, 24, 34, 4, 'rgba(215, 238, 245, 0.38)', 'rgba(245, 250, 255, 0.65)', 1.4);
    ctx.fillStyle = '#e8d4a2'; ctx.fillRect(434 + i * 44, 84, 16, 12);
    ctx.fillStyle = i === 1 ? '#d79b3c' : '#9c5a2c';
    ctx.fillRect(434 + i * 44, 67, 16, 6);
  }
  pill(ctx, 424, 128, 52, 24, 3, '#c89b44', '#5c3c12', 1.4);
  dot(ctx, 514, 138, 12, '#9c4e28', '#d8a644', 1.5);

  paintOakSurface(ctx, 0, 326, ART_W, 264, '#8b5932', '#472a15');
  paintContactShadow(ctx, 300, 396, 130, 62, 0.35);
  pill(ctx, 198, 344, 204, 108, 10, '#244b38', '#d7ad56', 2.4);
  pill(ctx, 205, 351, 190, 94, 7, null, 'rgba(245, 224, 162, 0.36)', 1.2);
  for (const [rx, ry] of [[208, 354], [392, 354], [208, 442], [392, 442]]) dot(ctx, rx, ry, 2.5, '#e8be66');

  // 1. Wall Regulator Clock (150, 122)
  {
    const x = 150, y = 122, f = lie(1);
    paintContactShadow(ctx, x, y + 6, 48, 52, 0.35);
    pill(ctx, x - 44, y - 54, 88, 132, 12, '#4f2c17', '#c89b44', 2.2);
    dot(ctx, x, y - 6, 33, '#f6ecd2', '#8b6424', 2);
    label(ctx, f ? 'IX' : 'XII', x, y - 27, 'bold 11px Georgia, serif', '#2b1e16');
    label(ctx, 'VI', x, y + 16, 'bold 11px Georgia, serif', '#2b1e16');
    label(ctx, 'III', x + 21, y - 6, 'bold 11px Georgia, serif', '#2b1e16');
    label(ctx, 'IX', x - 21, y - 6, 'bold 11px Georgia, serif', '#2b1e16');
    line(ctx, x, y - 6, x + 14, y - 16, '#1f1610', 2.4);
    line(ctx, x, y - 6, x - 10, y + 8, '#1f1610', 2.4);
    ctx.fillStyle = brassGradient(ctx, x - 14, y + 36, x + 14, y + 64);
    ctx.fillRect(f ? x + 6 : x - 14, y + 38, 10, 26);
    ctx.fillRect(f ? x - 14 : x + 6, y + 48, 10, 18);
  }

  // 8. Window Sill Moth (312, 162)
  {
    const f = lie(7);
    paintButterfly(ctx, 312, 162, 1.15, f ? '#68c2b8' : '#e87e2e', f ? '#f4fff8' : '#fff0b0');
  }

  // 5. Emerald Banker's Lamp (468, 215)
  {
    const x = 468, y = 215, f = lie(4);
    paintWarmGlow(ctx, x, y + 18, 68, '#ffda7d', 0.34);
    paintContactShadow(ctx, x, y + 108, 36, 10, 0.38);
    const bg = brassGradient(ctx, x - 24, y + 96, x + 24, y + 108);
    oval(ctx, x, y + 102, 26, 8, 0, bg);
    ctx.fillStyle = bg;
    ctx.fillRect(x - 4, y + 12, 8, 88);
    const sg = ctx.createLinearGradient(x - 42, y - 18, x + 42, y + 16);
    sg.addColorStop(0, '#55ad6f');
    sg.addColorStop(0.5, '#2b7345');
    sg.addColorStop(1, '#1a492b');
    pill(ctx, x - 42, y - 18, 84, 34, 14, sg, '#e5be64', 2);
    if (!f) {
      line(ctx, x - 20, y + 16, x - 20, y + 48, '#f2cc6c', 2);
      dot(ctx, x - 20, y + 52, 5.5, '#f5d276');
    } else {
      dot(ctx, x, y - 21, 5, '#6f8b75');
    }
  }

  // 6. Blueprint Scroll (132, 326)
  {
    const x = 132, y = 326, f = lie(5);
    paintContactShadow(ctx, x, y + 18, 66, 28, 0.34);
    pill(ctx, x - 62, y - 42, 124, 84, 6, '#efe0bc', '#8b683e', 2);
    ctx.fillStyle = '#d7c194';
    ctx.fillRect(x - 62, y - 42, 12, 84);
    ctx.strokeRect(x - 62, y - 42, 12, 84);
    line(ctx, x - 44, y - 34, x + 50, y - 34, 'rgba(45, 78, 120, 0.35)', 1);
    line(ctx, x - 44, y + 34, x + 20, y + 34, 'rgba(45, 78, 120, 0.35)', 1);
    for (let t = -36; t <= 40; t += 10) line(ctx, x + t, y - 36, x + t, y - 32, 'rgba(45, 78, 120, 0.4)', 1);
    for (const r of (f ? [14, 28] : [11, 21, 31])) dot(ctx, x + 4, y, r, null, '#2d4e78', 1.6);
    paintWaxSeal(ctx, x + 40, y + 24, 10, '#a82a2a', f ? 'star' : 'crown');
  }

  // 0. Ornate Pocket Watch (300, 382) — 3:15 vs 9:45
  {
    const x = 300, y = 382, f = lie(0);
    paintContactShadow(ctx, x, y + 32, 46, 14, 0.42);
    dot(ctx, x, y - 54, 11, null, brassGradient(ctx, x - 16, y - 64, x + 16, y - 40), 4);
    ctx.fillStyle = '#d4a341';
    ctx.fillRect(x - 5, y - 47, 10, 10);
    dot(ctx, x, y, 44, brassGradient(ctx, x - 44, y - 44, x + 44, y + 44), '#4c320b', 2);
    dot(ctx, x, y, 36, '#fbf4e2', '#a07834', 1.5);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      line(ctx, x + Math.cos(a) * 28, y + Math.sin(a) * 28, x + Math.cos(a) * 33, y + Math.sin(a) * 33, '#241a14', i % 3 === 0 ? 2.4 : 1.1);
    }
    dot(ctx, x, y + 16, 9, null, '#8b6a38', 1);
    ctx.lineCap = 'round';
    if (f) {
      line(ctx, x, y, x - 20, y - 5, '#18110c', 3.4);
      line(ctx, x, y, x - 28, y + 2, '#18110c', 2.2);
    } else {
      line(ctx, x, y, x + 20, y + 3, '#18110c', 3.4);
      line(ctx, x, y, x + 29, y - 3, '#18110c', 2.2);
    }
    dot(ctx, x, y, 3.4, '#c83e32');
  }

  // 2. Brass Escapement Gear Tray (422, 360)
  {
    const x = 422, y = 360, f = lie(2);
    paintContactShadow(ctx, x, y + 26, 44, 15, 0.36);
    pill(ctx, x - 44, y - 34, 88, 68, 8, '#472a16', '#cf9e44', 2);
    paintBrassGear(ctx, x, y, 27, f ? 10 : 12, f ? '#2c7ad6' : '#d62e2e', f ? 6 : 5);
  }

  // 3. Screwdriver & Screw Tray (170, 468)
  {
    const x = 170, y = 468, f = lie(3);
    paintContactShadow(ctx, x, y + 18, 64, 18, 0.35);
    pill(ctx, x - 62, y - 26, 124, 52, 7, '#382213', '#b9893a', 2);
    const cols = f ? ['#3c75b5', '#b93c3c'] : ['#b93c3c', '#3c75b5'];
    for (let i = 0; i < 2; i++) {
      const sy = y - 10 + i * 20;
      pill(ctx, x - 50, sy - 5, 36, 10, 4, cols[i]);
      ctx.fillStyle = '#d4dde2';
      ctx.fillRect(x - 14, sy - 1.5, 30, 3);
    }
    for (const i of (f ? [0, 2] : [0, 1, 2])) {
      const sy = y - 14 + i * 14;
      dot(ctx, x + 36, sy, 5, '#ecc86c');
      line(ctx, x + 33, sy, x + 39, sy, '#3d280c', 1.4);
    }
  }

  // 6. Brass Watchmaker Oil Can (492, 465)
  {
    const x = 492, y = 465, f = lie(6);
    paintContactShadow(ctx, x, y + 26, 36, 10, 0.38);
    line(ctx, x, y - 16, f ? x - 30 : x + 30, y - 34, '#d9a845', 4);
    ctx.fillStyle = brassGradient(ctx, x - 24, y - 16, x + 24, y + 26);
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 16); ctx.lineTo(x + 14, y - 16);
    ctx.lineTo(x + 24, y + 24); ctx.lineTo(x - 24, y + 24);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4c320d'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = f ? '#2968b3' : '#b8322a';
    ctx.fillRect(x - 18, y + 2, 36, 8);
  }

  // Ornate brass calipers & boxwood rule on front bench
  line(ctx, 240, 520, 396, 520, '#b98842', 8);
  for (let tx = 250; tx <= 386; tx += 12) line(ctx, tx, 516, tx, 521, '#3b2410', 1.2);
  line(ctx, 322, 476, 304, 514, '#e2b85c', 3);
  line(ctx, 322, 476, 340, 514, '#e2b85c', 3);
  dot(ctx, 322, 476, 4.5, '#f2cc6c', '#4a310a', 1.2);
  paintPaperGrainOverlay(ctx);
}

export function drawBotanicalConservatory(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 1, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#c5dfc9', wallBot: '#6f967c', wood: '#5b4231' }, seed);

  for (let i = 0; i <= 4; i++) line(ctx, 75 + i * 112, 0, 75 + i * 112, 340, '#364d3e', 6);
  ctx.strokeStyle = '#364d3e'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(300, 220, 260, Math.PI, 0, false); ctx.stroke();
  paintSunbeams(ctx, 300, 50, 260, 0.16);

  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 10; c++) {
      ctx.fillStyle = ((r + c) & 1) === 0 ? '#d8cfb8' : '#738577';
      ctx.fillRect(c * 60, 398 + r * 40, 60, 40);
      ctx.strokeStyle = 'rgba(255, 250, 232, 0.14)'; ctx.lineWidth = 1;
      ctx.strokeRect(c * 60 + 1, 399 + r * 40, 58, 38);
    }
  }
  paintBotanicalFrond(ctx, 186, 36, 48, 2.2, '#347440', '#6db86a', 4);
  paintBotanicalFrond(ctx, 412, 38, 48, 0.9, '#347440', '#6db86a', 4);
  paintOakSurface(ctx, 0, 390, ART_W, 14, '#7d6247', '#4a3625');

  // 0. Glasshouse Apex Stained Diamond (300, 106)
  {
    const x = 300, y = 106, f = lie(0);
    ctx.fillStyle = f ? '#3aa8a4' : '#d85568';
    ctx.beginPath();
    ctx.moveTo(x, y - 34); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 34); ctx.lineTo(x - 26, y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2d3b32'; ctx.lineWidth = 3.5; ctx.stroke();
    dot(ctx, x, y, 8, f ? '#baf4f2' : '#ffd2a8');
  }

  // 7. Left Fern Fronds + Ladybug (108, 176)
  {
    const f = lie(7);
    paintBotanicalFrond(ctx, 48, 250, 132, -0.78, '#2f723c', '#74c26f', 7);
    paintBotanicalFrond(ctx, 42, 272, 118, -0.45, '#3b8348', '#83d17a', 6);
    if (!f) {
      dot(ctx, 108, 176, 8, '#e59d28');
      dot(ctx, 104, 173, 2, '#1f1612');
      dot(ctx, 111, 178, 2, '#1f1612');
    } else {
      ctx.strokeStyle = '#7ad46b'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(108, 176, 9, 0, Math.PI * 1.5); ctx.stroke();
    }
  }

  // 3. Hanging Brass Birdcage & Finch (472, 158)
  {
    const x = 472, y = 158, f = lie(3);
    line(ctx, x, 0, x, y - 48, '#d4a644', 2.4);
    ctx.fillStyle = 'rgba(255, 248, 224, 0.14)';
    ctx.beginPath(); ctx.arc(x, y - 12, 34, Math.PI, 0, false); ctx.lineTo(x + 34, y + 32); ctx.lineTo(x - 34, y + 32); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = '#d4a546'; ctx.lineWidth = 2.6; ctx.stroke();
    for (let bx = -20; bx <= 20; bx += 10) line(ctx, x + bx, y - 38, x + bx, y + 32, '#d4a546', 2.2);

    ctx.save(); ctx.translate(x, y + 6); ctx.scale(f ? -1 : 1, 1);
    oval(ctx, 0, 0, 12, 8, -0.2, '#4784c4');
    dot(ctx, 9, -6, 6, '#4784c4');
    ctx.fillStyle = '#f2b846';
    ctx.beginPath(); ctx.moveTo(14, -7); ctx.lineTo(20, -5); ctx.lineTo(14, -3); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (!f) {
      ctx.fillStyle = '#ecc66b';
      ctx.beginPath(); ctx.moveTo(x - 8, y + 48); ctx.lineTo(x + 8, y + 48); ctx.lineTo(x + 4, y + 36); ctx.lineTo(x - 4, y + 36); ctx.closePath(); ctx.fill();
    }
  }

  // 5. Side Cloche Specimen Stand (174, 286)
  {
    const x = 174, y = 286, f = lie(5);
    paintOakSurface(ctx, x - 44, y + 26, 88, 12, '#6f482c', '#3b2414');
    ctx.fillStyle = '#4f331d'; ctx.fillRect(x - 6, y + 38, 12, 92);
    paintGlassCloche(ctx, x, y + 24, 62, 76);
    for (const s of [-1, 1]) {
      for (const ly of [-12, -4, 4]) line(ctx, x + s * 8, y + ly, x + s * 17, y + ly + 3, '#1f1812', 1.8);
    }
    oval(ctx, x, y - 4, 11, 15, 0, f ? '#df8428' : '#26a66c', '#14241b', 2);
    dot(ctx, x, y - 18, 5, '#1f241f');
  }

  // Center Marble Pedestal & 6. Sundial Plinth (310, 486)
  paintContactShadow(ctx, 304, 514, 72, 16, 0.36);
  ctx.fillStyle = '#dfd9cc'; ctx.fillRect(256, 368, 96, 134);
  ctx.strokeStyle = '#9b9485'; ctx.lineWidth = 2; ctx.strokeRect(256, 368, 96, 134);
  pill(ctx, 232, 352, 144, 20, 4, '#ece6d9', '#9b9485', 2);
  {
    const f = lie(6);
    pill(ctx, 270, 462, 68, 32, 4, '#c9bfa8', '#736a58', 2);
    label(ctx, f ? 'VI' : 'IV', 304, 478, 'bold 18px Georgia, serif', '#2d241b');
  }

  // 1. Center Orchid Pot & Bloom (294, 312)
  {
    const x = 294, y = 312, f = lie(1);
    ctx.fillStyle = '#b45c3c';
    ctx.beginPath(); ctx.moveTo(x - 24, y + 18); ctx.lineTo(x + 24, y + 18); ctx.lineTo(x + 18, y + 48); ctx.lineTo(x - 18, y + 48); ctx.closePath(); ctx.fill();
    paintBotanicalFrond(ctx, x - 4, y + 18, 48, -2.1, '#317540', '#63b462', 4);
    paintBotanicalFrond(ctx, x + 4, y + 18, 48, -1.0, '#317540', '#63b462', 4);
    line(ctx, x, y + 18, x, y - 22, '#336c3e', 3);
    const petals = f ? 6 : 5;
    for (let i = 0; i < petals; i++) {
      const a = (i * Math.PI * 2) / petals - Math.PI / 2;
      oval(ctx, x + Math.cos(a) * 14, y - 16 + Math.sin(a) * 14, 11, 7, a, f ? '#e678c4' : '#f28b79');
    }
    dot(ctx, x, y - 16, 7, f ? '#6e238e' : '#ffd858');
  }

  // 2. Brass Watering Can (138, 418)
  {
    const x = 138, y = 418, f = lie(2);
    paintContactShadow(ctx, x, y + 42, 44, 12, 0.36);
    ctx.strokeStyle = '#cf963c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x - 22, y - 2, 22, Math.PI * 0.4, Math.PI * 1.6); ctx.stroke();
    line(ctx, x + 18, y + 12, x + 48, y - 20, '#d9a446', 7);
    if (!f) oval(ctx, x + 51, y - 22, 11, 7, -0.7, brassGradient(ctx, x + 42, y - 32, x + 60, y - 12));
    pill(ctx, x - 24, y - 14, 48, 52, 6, brassGradient(ctx, x - 26, y - 16, x + 26, y + 36), '#5c3c12', 1.6);
  }

  // 4. Terracotta Planter (446, 448)
  {
    const x = 446, y = 448, f = lie(4);
    paintContactShadow(ctx, x, y + 46, 46, 12, 0.38);
    paintBotanicalFrond(ctx, x - 10, y - 12, 74, -2.0, '#2e723d', '#69bc68', 5);
    paintBotanicalFrond(ctx, x + 10, y - 12, 72, -1.1, '#398448', '#7dd179', 5);
    if (f) oval(ctx, x, y - 30, 8, 16, 0, '#9be870');
    ctx.fillStyle = '#c4643f';
    ctx.beginPath(); ctx.moveTo(x - 36, y - 12); ctx.lineTo(x + 36, y - 12); ctx.lineTo(x + 26, y + 44); ctx.lineTo(x - 26, y + 44); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#682c17'; ctx.lineWidth = 1.8; ctx.stroke();
    pill(ctx, x - 40, y - 22, 80, 14, 3, '#d4744d', '#682c17', 1.8);
    if (!f) {
      ctx.strokeStyle = '#fff0d6'; ctx.lineWidth = 2; ctx.beginPath();
      for (let cx = x - 30; cx <= x + 22; cx += 12) { ctx.moveTo(cx, y - 12); ctx.lineTo(cx + 6, y - 19); ctx.lineTo(cx + 12, y - 12); }
      ctx.stroke();
    }
  }
  paintPaperGrainOverlay(ctx);
}

export function drawCornerPatisserie(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 2, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#f3dfb9', wallBot: '#cfac80', wood: '#7b492c' }, seed);
  paintSunbeams(ctx, 210, 40, 220, 0.14);

  for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) {
    ctx.fillStyle = ((r + c) & 1) === 0 ? '#f8f2e4' : '#e6dcc5';
    ctx.fillRect(c * 50, 190 + r * 32, 50, 32);
  }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    ctx.fillStyle = ((r + c) & 1) === 0 ? '#f4ecd8' : '#3a3430';
    ctx.fillRect(c * 60, 442 + r * 38, 60, 38);
  }

  paintOakSurface(ctx, 40, 356, 520, 102, '#915734', '#552f18');
  pill(ctx, 32, 344, 536, 18, 4, '#f4efe6', '#b4a592', 2);

  // 2. Striped Canopy Awning (300, 74)
  {
    const f = lie(2);
    for (let i = 0; i < 10; i++) {
      const sx = i * 60;
      const isC = i === 4 || i === 5;
      ctx.fillStyle = (isC && f ? (i & 1) !== 0 : (i & 1) === 0) ? '#c63d39' : '#fbf2de';
      ctx.fillRect(sx, 0, 60, 68);
      ctx.beginPath(); ctx.arc(sx + 30, 68, 30, 0, Math.PI, false); ctx.fill();
      ctx.strokeStyle = '#6f231f'; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }

  // 0. Menu Chalkboard (130, 158)
  {
    const x = 130, y = 158, f = lie(0);
    paintContactShadow(ctx, x, y + 6, 54, 44, 0.25);
    pill(ctx, x - 52, y - 44, 104, 88, 6, '#252b2a', '#734425', 6);
    label(ctx, 'BRIOCHE', x, y - 16, 'bold 13px Georgia, serif', '#f6efd8');
    label(ctx, f ? '9€' : '4€', x, y + 14, 'bold 24px Georgia, serif', '#ffd57e');
  }

  // 5. Hanging Copper Skillets (454, 128)
  {
    const f = lie(5);
    line(ctx, 376, 98, 534, 98, '#33241d', 4);
    for (const px of (f ? [404, 504] : [404, 454, 504])) {
      line(ctx, px, 98, px, 128, '#c86c3b', 4);
      dot(ctx, px, 146, 20, '#d97a46', '#6c2e14', 2);
    }
  }

  // 3. Croissant Glass Cloche (170, 344)
  {
    const x = 170, y = 344, f = lie(3);
    paintGlassCloche(ctx, x, y, 86, 86);
    for (let i = 0; i < (f ? 2 : 3); i++) oval(ctx, x - 18 + i * 18, y - 18 - (i === 1 ? 14 : 0), 13, 8, 0.2, '#d98f3a', '#7e4813', 1.4);
  }

  // 1. Tiered Cake Stand & Macaron (300, 316)
  {
    const x = 300, y = 316, f = lie(1);
    paintContactShadow(ctx, x, y + 32, 46, 10, 0.35);
    ctx.fillStyle = '#f5f0e6'; ctx.fillRect(x - 5, y - 34, 10, 62);
    for (const [py, pw] of [[y + 16, 86], [y - 12, 64], [y - 38, 44]]) oval(ctx, x, py, pw * 0.5, 7, 0, '#fbf7ed', '#c5b89f', 1.4);
    oval(ctx, x, y - 50, 16, 9, 0, f ? '#5ec293' : '#e66c85');
    ctx.fillStyle = '#fff5dc'; ctx.fillRect(x - 15, y - 51, 30, 3);
    dot(ctx, x, y - 62, 5.5, f ? '#ffd84c' : '#c6232f');
  }

  // 4. Brass Espresso Machine (468, 302)
  {
    const x = 468, y = 302, f = lie(4);
    paintContactShadow(ctx, x, y + 46, 46, 10, 0.38);
    const bg = brassGradient(ctx, x - 34, y - 34, x + 34, y + 42);
    pill(ctx, x - 34, y - 24, 68, 66, 8, bg, '#5c3b11', 2);
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(x, y - 24, 30, Math.PI, 0, false); ctx.fill(); ctx.stroke();
    dot(ctx, x, y + 4, 15, '#fff8e6', '#5c3b11', 2);
    line(ctx, x, y + 4, f ? x + 10 : x - 10, y - 4, '#c6322b', 2.6);
  }

  // 6. Porcelain Saucer & Teapot (346, 452)
  {
    const x = 346, y = 452, f = lie(6);
    paintContactShadow(ctx, x, y + 24, 52, 12, 0.36);
    oval(ctx, x, y + 12, 42, 14, 0, '#fbf7ed');
    if (f) oval(ctx, x, y + 12, 34, 10, 0, null, '#d4a644', 3);
    else for (let i = 0; i < 8; i++) dot(ctx, x + Math.cos((i * Math.PI) / 4) * 33, y + 12 + Math.sin((i * Math.PI) / 4) * 9, 2.5, '#2d5ea6');
    dot(ctx, x, y - 6, 18, '#f8f2e4', '#b4a592', 1.6);
  }

  // 7. Flour Sack Crest (126, 492)
  {
    const x = 126, y = 492, f = lie(7);
    paintContactShadow(ctx, x, y + 34, 42, 12, 0.4);
    pill(ctx, x - 34, y - 34, 68, 68, 16, '#e5d4b2', '#8b714e', 2);
    label(ctx, 'FARINE', x, y - 12, 'bold 10px Georgia, serif', '#9c362e');
    if (f) {
      ctx.fillStyle = '#38629c'; ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6, r = (i & 1) === 0 ? 15 : 6;
        if (i === 0) ctx.moveTo(x + Math.cos(a) * r, y + 10 + Math.sin(a) * r);
        else ctx.lineTo(x + Math.cos(a) * r, y + 10 + Math.sin(a) * r);
      }
      ctx.closePath(); ctx.fill();
    } else {
      oval(ctx, x, y + 10, 6, 15, 0.3, '#c98428');
      oval(ctx, x, y + 10, 6, 15, -0.3, '#c98428');
    }
  }
  paintPaperGrainOverlay(ctx);
}

export function drawHarborLighthouse(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 3, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#6c8aa3', wallBot: '#364d63', wood: '#694730' }, seed);
  paintArchWindow(ctx, 136, 56, 124, 154, '#8ec2de', '#f7dfb2', 2, 2);
  paintArchWindow(ctx, 472, 56, 124, 154, '#8ec2de', '#f7dfb2', 2, 2);
  paintOakSurface(ctx, 0, 392, ART_W, 198, '#835633', '#432814');

  // 0. Fresnel Lantern Prism (300, 144)
  {
    const x = 300, y = 144, f = lie(0);
    paintWarmGlow(ctx, x, y, 108, '#ffe284', 0.42);
    pill(ctx, x - 46, y - 52, 92, 104, 14, brassGradient(ctx, x - 48, y - 54, x + 48, y + 54), '#47300c', 2.4);
    for (let i = f ? 2 : 4; i >= 1; i--) {
      dot(ctx, x, y, i * 10, (i & 1) === 0 ? 'rgba(255,248,212,0.92)' : 'rgba(182,226,240,0.85)', '#a47928', 1.6);
    }
  }

  // 4. Perched Seagull (136, 158)
  {
    const f = lie(4);
    ctx.save(); ctx.translate(136, 158); ctx.scale(f ? -1 : 1, 1);
    oval(ctx, 0, 6, 20, 11, -0.1, '#f5f2ea');
    dot(ctx, 14, -8, 8, '#f5f2ea');
    oval(ctx, -4, 5, 13, 6, -0.2, f ? '#34414f' : '#96a5b2');
    ctx.fillStyle = '#e59d28'; ctx.beginPath(); ctx.moveTo(21, -8); ctx.lineTo(31, -5); ctx.lineTo(21, -3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 1. Signal Pennant Flags (472, 146)
  {
    const x = 472, y = 146, f = lie(1);
    line(ctx, x - 16, y - 42, x - 16, y + 42, '#362417', 3);
    ctx.fillStyle = f ? '#c93832' : '#eef5f8';
    ctx.beginPath(); ctx.moveTo(x - 16, y - 34); ctx.lineTo(x - 16 + (f ? -42 : 42), y - 20); ctx.lineTo(x - 16, y - 6); ctx.closePath();
    ctx.fill(); ctx.strokeStyle = '#241a14'; ctx.lineWidth = 1.6; ctx.stroke();
    if (!f) { ctx.fillStyle = '#c93832'; ctx.fillRect(x - 14, y - 25, 16, 10); }
  }

  // 6. Wall Brass Barometer (432, 294)
  {
    const x = 432, y = 294, f = lie(6);
    dot(ctx, x, y, 30, brassGradient(ctx, x - 30, y - 30, x + 30, y + 30));
    dot(ctx, x, y, 23, '#f8f0d8');
    line(ctx, x, y, f ? x - 14 : x + 14, y - 10, '#1d1714', 2.6);
  }

  // 3. Ship's Telegraph Pedestal (130, 332)
  {
    const x = 130, y = 332, f = lie(3);
    paintContactShadow(ctx, x, y + 66, 36, 10, 0.38);
    ctx.fillStyle = brassGradient(ctx, x - 14, y, x + 14, y + 66);
    ctx.fillRect(x - 10, y + 10, 20, 56);
    dot(ctx, x, y, 28, brassGradient(ctx, x - 28, y - 28, x + 28, y + 28));
    dot(ctx, x, y, 22, '#f8eed2');
    line(ctx, x, y, f ? x - 28 : x + 28, y - 24, '#241a14', 4);
    dot(ctx, f ? x - 30 : x + 30, y - 26, 6, '#8b2420');
  }

  // 2. Nautical Chart Table (280, 392)
  {
    const x = 280, y = 392, f = lie(2);
    paintContactShadow(ctx, x, y + 48, 96, 18, 0.36);
    pill(ctx, x - 88, y - 48, 176, 96, 6, '#e8d8b2', '#735834', 2.4);
    paintCompassRose(ctx, x, y, 28, f ? '#2864b8' : '#c8342e', !f);
  }

  // 7. Storm Deck Lantern (148, 486)
  {
    const x = 148, y = 486, f = lie(7);
    paintContactShadow(ctx, x, y + 34, 28, 9, 0.38);
    ctx.fillStyle = f ? '#52b898' : '#f4b84c';
    ctx.fillRect(x - 16, y - 22, 32, 44);
    ctx.strokeStyle = '#33251b'; ctx.lineWidth = 2.6; ctx.strokeRect(x - 16, y - 22, 32, 44);
    for (const bx of (f ? [-12, 0, 12] : [-12, -4, 4, 12])) line(ctx, x + bx, y - 22, x + bx, y + 22, '#33251b', 2.4);
    ctx.fillStyle = '#47301e'; ctx.fillRect(x - 20, y + 22, 40, 10); ctx.fillRect(x - 20, y - 30, 40, 8);
  }

  // 5. Rope Coil & Brass Shackle (486, 472)
  {
    const x = 486, y = 472, f = lie(5);
    paintContactShadow(ctx, x, y + 26, 48, 14, 0.38);
    for (let r = 34; r >= 12; r -= 7) oval(ctx, x, y + 8, r, r * 0.48, 0, null, r % 14 === 0 ? '#c49d5a' : '#a88142', 6);
    if (!f) dot(ctx, x - 28, y + 18, 9, null, '#e5bd62', 3.5);
  }
  paintPaperGrainOverlay(ctx);
}
