// Loupe & Lies — Chapter III Artist Module: Rooms 09–12 (Set III · Master Forger, 12 diffs each)

import { ART_H, ART_W, resolveLieFlag } from './sceneCatalogue12.js';
import {
  brassGradient, dot, label, line, oval, pill,
  paintArchWindow, paintContactShadow, paintGlassCloche, paintOakSurface,
  paintPaperGrainOverlay, paintPotionBottle, paintShelvingUnit, paintSunbeams,
  paintSunlitRoomBackdrop, paintVelvetCurtain, paintWarmGlow, paintWaxSeal,
} from './painterlyPrimitives.js';

export function drawRoyalTeaPavilion(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 8, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#dfd2b4', wallBot: '#9c8b70', wood: '#573620' }, seed);
  paintSunbeams(ctx, 290, 40, 240, 0.14);

  ctx.fillStyle = '#5c3921'; ctx.fillRect(0, 0, ART_W, 38); ctx.fillRect(524, 38, 30, 420);
  paintOakSurface(ctx, 0, 396, ART_W, 64, '#8d5b34', '#4d2e17');
  const pondG = ctx.createLinearGradient(0, 460, 0, ART_H);
  pondG.addColorStop(0, '#2a5a68'); pondG.addColorStop(1, '#193b47');
  ctx.fillStyle = pondG; ctx.fillRect(0, 460, ART_W, ART_H - 460);

  // 7. Bamboo Blind Cord Knot (214, 92)
  {
    const f = lie(7);
    ctx.fillStyle = '#c5a468'; ctx.fillRect(160, 38, 120, 44);
    for (let y = 44; y < 80; y += 6) line(ctx, 160, y, 280, y, '#735329', 1.6);
    line(ctx, 214, 38, 214, 102, '#c9342d', 3);
    if (!f) dot(ctx, 214, 92, 6, '#c9342d');
  }

  // 0. Silk Paper Lantern (132, 102)
  {
    const x = 132, y = 102, f = lie(0);
    paintWarmGlow(ctx, x, y, 52, '#ffcf78', 0.34);
    oval(ctx, x, y, 24, 30, 0, '#df4b39');
    ctx.fillStyle = '#241812'; ctx.fillRect(x - 14, y - 32, 28, 6); ctx.fillRect(x - 14, y + 26, 28, 6);
    if (f) { ctx.fillStyle = '#ffe59c'; ctx.fillRect(x - 6, y - 6, 12, 12); } else dot(ctx, x, y, 7, '#ffe59c');
    if (!f) dot(ctx, x, y + 40, 4.5, '#f2cc62');
  }

  // 6. Carved Lattice Fretwork Window (456, 112)
  {
    const x = 456, y = 112, f = lie(6);
    pill(ctx, x - 56, y - 48, 112, 96, 4, '#eee3c8', '#4e311c', 4);
    ctx.save(); ctx.translate(x, y); if (f) ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#6c472b'; ctx.lineWidth = 3; ctx.strokeRect(-22, -22, 44, 44);
    ctx.restore();
  }

  // 1. Crane Folding Screen (300, 172)
  {
    const x = 300, y = 172, f = lie(1);
    pill(ctx, x - 78, y - 54, 156, 108, 4, '#f2e4bd', '#6c4928', 4);
    ctx.save(); ctx.translate(x, y + 6); ctx.scale(f ? -1 : 1, 1);
    oval(ctx, 0, 6, 20, 12, -0.2, '#fbfaf5');
    ctx.strokeStyle = '#241c17'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.quadraticCurveTo(-18, -22, -12, -30); ctx.stroke();
    dot(ctx, -11, -31, 4, '#c92e2e');
    ctx.fillStyle = '#d89b38';
    ctx.beginPath(); ctx.moveTo(-15, -31); ctx.lineTo(-27, -28); ctx.lineTo(-15, -26); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 4. Pine Bonsai Shelf (478, 276)
  {
    const x = 478, y = 276, f = lie(4);
    paintOakSurface(ctx, x - 46, y + 36, 92, 12, '#694324', '#3b2412');
    ctx.fillStyle = '#33485e'; ctx.fillRect(x - 24, y + 18, 48, 18);
    ctx.strokeStyle = '#4e331f'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x, y + 18); ctx.quadraticCurveTo(x - 14, y - 6, x + 6, y - 24); ctx.stroke();
    oval(ctx, x - 16, y - 4, 20, 10, 0, '#2c6b3d');
    if (!f) oval(ctx, x + 8, y - 28, 22, 11, 0, '#2c6b3d');
  }

  // 9. Bronze Incense Censer (120, 326)
  {
    const x = 120, y = 326, f = lie(9);
    paintOakSurface(ctx, x - 34, y + 26, 68, 42, '#5c391e', '#2f1b0d');
    oval(ctx, x, y + 6, 26, 18, 0, '#7b5832');
    for (const dx of (f ? [-10, 0, 10] : [-14, -7, 0, 7, 14])) dot(ctx, x + dx, y - 4, 2.2, '#f2cc6c');
  }

  paintContactShadow(ctx, 296, 444, 112, 18, 0.36);
  paintOakSurface(ctx, 198, 376, 196, 56, '#6e211b', '#3b0f0c');

  // 2. Porcelain Teapot (256, 368) & 3. Lacquer Cup Saucer (344, 388)
  {
    const x = 256, y = 368, f = lie(2);
    dot(ctx, x, y, 22, '#f6f5f0');
    ctx.strokeStyle = '#2c5ba8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 16, 0.3, Math.PI - 0.3); ctx.stroke();
    dot(ctx, x, y - 24, 5, f ? '#2c5ba8' : '#eab848');
  }
  {
    const x = 344, y = 388, f = lie(3), p = f ? 5 : 6;
    for (let i = 0; i < p; i++) dot(ctx, x + Math.cos((i * Math.PI * 2) / p) * 14, y + Math.sin((i * Math.PI * 2) / p) * 8, 7, '#c43b3b');
    dot(ctx, x, y - 4, 10, '#f6f2e8');
  }

  // 8. Wagashi Sweet Tray (296, 446)
  {
    const x = 296, y = 446, f = lie(8);
    pill(ctx, x - 34, y - 16, 68, 32, 6, '#33221a', '#d4a644', 1.6);
    dot(ctx, x, y, 11, f ? '#5cb874' : '#f49cb8');
  }

  // 5. Koi Pond Ripples & Fish (146, 512)
  {
    const f = lie(5);
    ctx.fillStyle = '#3b8456'; ctx.beginPath(); ctx.arc(104, 518, 22, 0.2, Math.PI * 2); ctx.fill();
    for (const [kx, ky] of (f ? [[186, 502], [186, 536]] : [[186, 502], [186, 536], [150, 512]])) oval(ctx, kx, ky, 14, 6, -0.3, '#e8682c');
  }

  // 10. Garden Stepping Stone (454, 516) & 11. Pillar Medallion (536, 392)
  {
    const f = lie(10);
    oval(ctx, 454, 516, 42, 22, 0, '#8b8b80');
    dot(ctx, 454, 516, 12, null, f ? '#588c4a' : '#dfd8c0', 2.6);
  }
  {
    const x = 536, y = 392, f = lie(11);
    dot(ctx, x, y, 14, brassGradient(ctx, x - 14, y - 14, x + 14, y + 14));
    ctx.strokeStyle = '#3b240b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y + 6, 9, f ? 0.4 : 0, f ? Math.PI - 0.4 : Math.PI * 2); ctx.stroke();
  }
  paintPaperGrainOverlay(ctx);
}

export function drawAlchemistsApothecary(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 9, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#33283c', wallBot: '#1d1624', wood: '#5d3b24' }, seed);
  dot(ctx, 316, 106, 72, 'rgba(22, 18, 28, 0.65)', '#574e63', 5);
  for (let a = Math.PI; a <= Math.PI * 2; a += Math.PI / 6) {
    line(ctx, 316 + Math.cos(a) * 62, 106 + Math.sin(a) * 62, 316 + Math.cos(a) * 74, 106 + Math.sin(a) * 74, '#241e2e', 2.2);
  }
  paintArchWindow(ctx, 316, 44, 124, 160, '#2a4d6e', '#76c89a', 2, 2);

  // 9. Stained-Glass Alcove Moon & Sun (316, 128)
  {
    const f = lie(9);
    dot(ctx, 316, 108, 16, f ? '#b2e8ff' : '#ffd24c');
    ctx.fillStyle = f ? '#ffd24c' : '#b2e8ff';
    ctx.beginPath(); ctx.arc(316, 154, 12, 0.4, Math.PI * 1.6); ctx.fill();
  }

  // 0. Herb Drawer Cabinet (122, 178) — crisp centered brass nameplate fit
  {
    const x = 122, f = lie(0);
    paintShelvingUnit(ctx, 36, 78, 164, 210, 3, '#4c2f1a');
    for (let r = 0; r < 3; r++) {
      const dy = 104 + r * 58;
      pill(ctx, 48, dy, 140, 44, 4, '#6f4428', '#3c2110', 1.5);
      pill(ctx, x - 37, dy + 13, 74, 16, 2, '#e5bd62', '#825e1c', 1);
      if (r === 1) label(ctx, f ? 'MANDRAKE' : 'BELLADONNA', x, dy + 21.2, 'bold 7.2px system-ui, sans-serif', '#241810');
    }
  }

  // 6. Dried Lavender Bundles (228, 122)
  {
    const f = lie(6);
    line(ctx, 196, 98, 260, 98, '#5c3b20', 3.5);
    for (const bx of (f ? [202, 219, 236, 253] : [206, 228, 250])) {
      oval(ctx, bx, 126, 6.5, 18, 0, '#7c56a8');
      line(ctx, bx, 98, bx, 112, '#3b683b', 2);
    }
  }

  // 2. Top Phial Rack Sequence (472, 138)
  {
    const f = lie(2);
    paintOakSurface(ctx, 398, 168, 152, 12, '#694326', '#382212');
    ctx.fillStyle = '#472a16'; ctx.fillRect(410, 180, 10, 16); ctx.fillRect(528, 180, 10, 16);
    paintPotionBottle(ctx, 424, 168, 26, 48, '#46c89a', 'round', 0.72);
    paintPotionBottle(ctx, 472, 168, 28, 52, f ? '#f2a83b' : '#d83b4c', 'triangle', 0.7);
    paintPotionBottle(ctx, 518, 168, 24, 44, f ? '#d83b4c' : '#f2a83b', 'square', 0.65);
  }

  // 8. Iron Ward Key Rack (496, 266)
  {
    const f = lie(8);
    paintOakSurface(ctx, 446, 232, 104, 12, '#5c391e', '#2f1b0d');
    for (let i = 0; i < 4; i++) {
      const kx = 460 + i * 24;
      dot(ctx, kx, 250, 6, null, '#d4a644', 3);
      line(ctx, kx, 256, kx, 282, '#d4a644', 3);
      line(ctx, kx, 282, kx + (i === 1 && f ? -8 : 8), 282, '#d4a644', 3);
    }
  }

  paintOakSurface(ctx, 0, 356, ART_W, 234, '#734829', '#351e0f');

  // 3. Brass Balance Scale (184, 342)
  {
    const x = 184, y = 342, f = lie(3);
    ctx.fillStyle = brassGradient(ctx, x - 6, y - 34, x + 6, y + 40); ctx.fillRect(x - 4, y - 34, 8, 72);
    ctx.save(); ctx.translate(x, y - 28); ctx.rotate(f ? 0.22 : -0.05);
    line(ctx, -36, 0, 36, 0, '#e5bd60', 3.5);
    ctx.fillStyle = '#d4a644';
    ctx.beginPath(); ctx.arc(-32, 26, 14, 0, Math.PI, false); ctx.arc(32, 26, 14, 0, Math.PI, false); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#c89b3c';
    for (const wx of (f ? [x - 42, x - 30] : [x - 44, x - 32, x - 20])) ctx.fillRect(wx, y + 26, 8, 12);
  }

  // 1. Glowing Emerald Alembic Coil (300, 312)
  {
    const x = 300, y = 312, f = lie(1);
    paintWarmGlow(ctx, x, y + 10, 74, '#48e69a', 0.36);
    paintPotionBottle(ctx, x, y + 48, 56, 88, '#46e29c', 'round', 0.68);
    for (let i = 0; i < (f ? 3 : 4); i++) oval(ctx, x + 28, y - 14 + i * 10, 12, 4, 0, null, '#bffae0', 3);
  }

  // 4. Marble Mortar & Pestle (432, 382)
  {
    const x = 432, y = 382, f = lie(4);
    paintContactShadow(ctx, x, y + 24, 34, 9, 0.36);
    line(ctx, x, y, f ? x - 22 : x + 22, y - 28, '#dcd5c6', 7);
    ctx.fillStyle = '#e8e2d5'; ctx.beginPath(); ctx.arc(x, y + 4, 24, 0, Math.PI, false); ctx.closePath(); ctx.fill();
    dot(ctx, x, y + 2, 14, '#9c52d6');
  }

  // 5. Open Alchemical Grimoire (300, 452)
  {
    const x = 300, y = 452, f = lie(5);
    pill(ctx, x - 56, y - 30, 112, 60, 4, '#f2e4c2', '#472814', 3);
    dot(ctx, x, y, 20, null, '#8b2424', 2);
    ctx.strokeStyle = '#8b2424'; ctx.lineWidth = 2; ctx.beginPath();
    const sides = f ? 3 : 6;
    for (let i = 0; i < sides; i++) {
      const a = (i * Math.PI * 2) / sides - Math.PI / 2;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16);
      else ctx.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16);
    }
    ctx.closePath(); ctx.stroke();
  }

  // 7. Brass Owl Paperweight (112, 448)
  {
    const x = 112, y = 448, f = lie(7);
    oval(ctx, x, y + 4, 18, 22, 0, brassGradient(ctx, x - 18, y - 22, x + 18, y + 24));
    dot(ctx, x - 6, y - 6, 3.5, f ? '#38d288' : '#e03642');
    dot(ctx, x + 6, y - 6, 3.5, f ? '#38d288' : '#e03642');
  }

  // 10. Elixir Crate Stencil (158, 534)
  {
    const x = 158, y = 534, f = lie(10);
    pill(ctx, x - 44, y - 26, 88, 52, 3, '#5c3b20', '#2b180b', 2.4);
    label(ctx, f ? 'VII' : 'XII', x, y + 2, 'bold 15px Georgia, serif', '#e5bd6c');
  }

  // 11. Copper Still Valve Wheel (498, 506)
  {
    const x = 498, y = 506, f = lie(11);
    ctx.fillStyle = '#b45a32'; ctx.beginPath(); ctx.arc(x, y + 18, 36, Math.PI, 0, false); ctx.fill();
    dot(ctx, x, y - 10, 20, null, '#d4a644', 4);
    const sp = f ? 4 : 6;
    for (let i = 0; i < sp; i++) line(ctx, x, y - 10, x + Math.cos((i * Math.PI * 2) / sp) * 20, y - 10 + Math.sin((i * Math.PI * 2) / sp) * 20, '#d4a644', 3.5);
  }
  paintPaperGrainOverlay(ctx);
}

export function drawGrandOperaStage(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 10, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#4c1824', wallBot: '#210a10', wood: '#693c23' }, seed);
  ctx.fillStyle = '#273a59'; ctx.fillRect(110, 62, 380, 300);

  // 9. Painted Castle Pennant (392, 254)
  {
    const f = lie(9);
    ctx.fillStyle = '#485970'; ctx.fillRect(364, 240, 56, 98);
    ctx.fillStyle = '#c8342e';
    ctx.beginPath(); ctx.moveTo(392, 240); ctx.lineTo(392, 214); ctx.lineTo(f ? 366 : 418, 224); ctx.lineTo(392, 232); ctx.fill();
  }

  // 0. Crystal Chandelier (300, 116)
  {
    const x = 300, y = 116, f = lie(0);
    paintWarmGlow(ctx, x, y, 88, '#ffe69c', 0.42);
    line(ctx, x, 0, x, y + 26, '#e5bd5a', 3);
    oval(ctx, x, y + 10, 52, 14, 0, null, '#e5bd5a', 3);
    const flames = f ? 5 : 7;
    for (let i = 0; i < flames; i++) dot(ctx, x - 44 + (i * 88) / (flames - 1), y - 4, 5, '#fff5b8');
  }

  // 1. Proscenium Gilt Lyre (300, 212)
  {
    const x = 300, y = 212, f = lie(1), st = f ? 3 : 4;
    ctx.strokeStyle = '#f2cc6c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, 22, 0.2, Math.PI - 0.2); ctx.stroke();
    for (let i = 0; i < st; i++) line(ctx, x - 11 + (i * 22) / (st - 1), y - 16, x - 11 + (i * 22) / (st - 1), y + 20, '#f2cc6c', 1.6);
  }

  // 2. Crimson Velvet Curtain Wing (96, 204)
  paintVelvetCurtain(ctx, 12, 30, 118, 350, 1, lie(2) ? 0.38 : 0.56, '#8f1b2d', '#470a15');
  paintVelvetCurtain(ctx, 470, 30, 118, 350, -1, 0.52, '#8f1b2d', '#470a15');

  // 5. Comedy & Tragedy Masks (506, 218)
  {
    const x = 506, y = 218, f = lie(5);
    dot(ctx, x - 10, y, 14, '#f5eedc');
    dot(ctx, x + 12, y + 6, 14, '#f5eedc');
    ctx.fillStyle = f ? '#38b578' : '#c92e36'; ctx.fillRect(x + 2, y + 20, 20, 6);
  }

  paintOakSurface(ctx, 0, 362, ART_W, 228, '#8d5932', '#472914');

  // 3. Grand Piano & Pedals (208, 374)
  {
    const x = 208, y = 374, f = lie(3);
    paintContactShadow(ctx, x, y + 52, 68, 16, 0.42);
    pill(ctx, x - 54, y - 42, 108, 52, 12, '#181414');
    ctx.fillStyle = '#f7f2e8'; ctx.fillRect(x - 42, y - 4, 84, 10);
    ctx.fillStyle = '#241c1c'; ctx.fillRect(x - 36, y + 10, 6, 40); ctx.fillRect(x + 30, y + 10, 6, 40);
    ctx.fillStyle = '#e5bd5c';
    for (const px of (f ? [-6, 6] : [-12, 0, 12])) ctx.fillRect(x + px - 2, y + 44, 4, 9);
  }

  // 4. Conductor Music Stand (368, 344)
  {
    const x = 368, y = 344, f = lie(4);
    line(ctx, x, y + 16, x, y + 72, '#33251b', 4);
    pill(ctx, x - 26, y - 16, 52, 34, 3, '#f4ebd4');
    ctx.fillStyle = '#1c1814'; ctx.fillRect(x - 14, y - 4, 28, 3);
    dot(ctx, x - 10, y + 8, 4, '#1c1814');
    if (!f) dot(ctx, x + 10, y + 8, 4, '#1c1814');
  }

  // 10. Brass Floor Spotlight (102, 356)
  {
    const x = 102, y = 356, f = lie(10);
    ctx.fillStyle = brassGradient(ctx, x - 18, y - 16, x + 18, y + 16); ctx.fillRect(x - 16, y - 12, 32, 24);
    ctx.fillStyle = '#ffe58c';
    ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x + 38, f ? y + 18 : y - 18); ctx.lineTo(x + 38, f ? y + 4 : y - 4); ctx.closePath(); ctx.fill();
  }

  // 7. Open Velvet Violin Case (468, 416)
  {
    const x = 468, y = 416, f = lie(7);
    pill(ctx, x - 44, y - 22, 88, 44, 10, '#2d1c16', '#c83434', 4);
    oval(ctx, x - 8, y, 22, 11, 0, '#b45a28');
    if (!f) { ctx.fillStyle = '#e5bd5a'; ctx.fillRect(x + 22, y - 10, 12, 12); }
  }

  // 8. Opening Night Bouquet (138, 492)
  {
    const x = 138, y = 492, f = lie(8);
    dot(ctx, x, y, 24, '#2e7042');
    dot(ctx, x - 10, y - 6, 7, '#d62839');
    dot(ctx, x + 10, y - 6, 7, '#d62839');
    dot(ctx, x, y + 6, 8, f ? '#fff8eb' : '#d62839');
  }

  // 11. Stage Trapdoor Brass Ring (332, 456)
  {
    const x = 332, y = 456, f = lie(11);
    ctx.strokeStyle = '#3b2412'; ctx.lineWidth = 2.4; ctx.strokeRect(x - 28, y - 22, 56, 44);
    dot(ctx, x, y, 9, null, '#e5bd60', 3);
    if (!f) { line(ctx, x - 22, y - 14, x - 12, y - 4, '#f2ebd8', 2.4); line(ctx, x - 12, y - 14, x - 22, y - 4, '#f2ebd8', 2.4); }
  }

  // 6. Brass Stage Footlights (300, 532)
  {
    const f = lie(6);
    for (let i = 0; i < 6; i++) {
      const fx = 175 + i * 50;
      ctx.fillStyle = brassGradient(ctx, fx - 12, 522, fx + 12, 542);
      ctx.beginPath(); ctx.arc(fx, 534, 12, Math.PI, 0, false); ctx.fill();
      dot(ctx, fx, 534, 7, !(f && i === 3) ? '#ffeb94' : '#3d372e');
    }
  }
  paintPaperGrainOverlay(ctx);
}

export function drawCrownlockTreasury(ctx, isForgery, seed) {
  const lie = (idx) => resolveLieFlag(isForgery, seed, 11, idx);
  paintSunlitRoomBackdrop(ctx, { wallTop: '#313742', wallBot: '#181c22', wood: '#5c4128' }, seed);
  dot(ctx, 300, 210, 150, '#252a33', '#6c7785', 10);

  // 0. Giant Brass Vault Wheel Spokes (300, 204)
  {
    const x = 300, y = 204, f = lie(0);
    dot(ctx, x, y, 74, '#474f5c');
    dot(ctx, x, y, 56, null, '#e5bd60', 6);
    const sp = f ? 6 : 8;
    for (let i = 0; i < sp; i++) line(ctx, x, y, x + Math.cos((i * Math.PI * 2) / sp) * 56, y + Math.sin((i * Math.PI * 2) / sp) * 56, '#e5bd60', 5);
    dot(ctx, x, y, 14, '#e5bd60');
  }

  // 2. Combination Dial Ring (186, 194)
  {
    const x = 186, y = 194, f = lie(2);
    dot(ctx, x, y, 24, brassGradient(ctx, x - 24, y - 24, x + 24, y + 24));
    dot(ctx, x, y, 17, '#181c24');
    label(ctx, f ? '07' : '04', x, y + 1, 'bold 12px monospace', '#ffe59c');
  }

  // 9. Hydraulic Lock Gauge (422, 214)
  {
    const x = 422, y = 214, f = lie(9);
    dot(ctx, x, y, 22, '#f6eed8', '#d4a644', 4);
    line(ctx, x, y, f ? x + 14 : x - 14, y - 10, f ? '#c92e2e' : '#2e9e5c', 3);
  }

  // 6. Master Key Escutcheon Board (108, 262)
  {
    const x = 108, y = 262, f = lie(6);
    pill(ctx, x - 28, y - 34, 56, 68, 4, '#5c3920');
    ctx.fillStyle = '#f0c866';
    if (f) {
      ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x + 12, y - 10); ctx.lineTo(x, y + 2); ctx.lineTo(x - 12, y - 10); ctx.closePath(); ctx.fill();
    } else dot(ctx, x, y - 10, 9, '#f0c866');
    ctx.fillRect(x - 3, y, 6, 22);
  }

  // 7. Vault Cage Lantern (492, 146)
  {
    const x = 492, y = 146, f = lie(7);
    paintWarmGlow(ctx, x, y, 48, f ? '#ffd86b' : '#ff6b6b', 0.35);
    ctx.fillStyle = f ? '#f2b846' : '#c93434'; ctx.fillRect(x - 14, y - 20, 28, 40);
    ctx.strokeStyle = '#22262e'; ctx.lineWidth = 3; ctx.strokeRect(x - 14, y - 20, 28, 40);
  }

  paintOakSurface(ctx, 0, 392, ART_W, 198, '#4a4e59', '#252830');

  // 1. Imperial Crown Cloche (300, 378)
  {
    const x = 300, y = 378, f = lie(1);
    paintGlassCloche(ctx, x, y + 26, 92, 92);
    pill(ctx, x - 34, y + 2, 68, 16, 6, f ? '#28589c' : '#8f1b2d');
    ctx.fillStyle = '#f2cc5c';
    ctx.beginPath(); ctx.moveTo(x - 24, y + 2); ctx.lineTo(x - 28, y - 24); ctx.lineTo(x - 10, y - 10); ctx.lineTo(x, y - 28); ctx.lineTo(x + 10, y - 10); ctx.lineTo(x + 28, y - 24); ctx.lineTo(x + 24, y + 2); ctx.closePath(); ctx.fill();
    if (!f) dot(ctx, x, y - 12, 4.5, '#d62e36');
  }

  // 4. Sealed Vault Ledger (152, 374)
  {
    const x = 152, y = 374, f = lie(4);
    pill(ctx, x - 36, y - 26, 72, 52, 4, '#6c2420', '#d4a644', 2.4);
    paintWaxSeal(ctx, x, f ? y - 12 : y + 10, 10, '#c62828', 'crown');
  }

  // 3. Ruby Scepter Guard (446, 368)
  {
    const x = 446, y = 368, f = lie(3);
    line(ctx, x, y - 34, x, y + 34, '#f0c866', 5);
    line(ctx, x - 20, y - 14, x + 20, y - 14, '#f0c866', 5);
    if (f) oval(ctx, x, y - 14, 11, 7, 0, '#d82b3a');
    else {
      ctx.fillStyle = '#d82b3a';
      ctx.beginPath(); ctx.moveTo(x, y - 25); ctx.lineTo(x + 11, y - 14); ctx.lineTo(x, y - 3); ctx.lineTo(x - 11, y - 14); ctx.closePath(); ctx.fill();
    }
  }

  // 8. Emerald Brooch Case (176, 492)
  {
    const x = 176, y = 492, f = lie(8);
    pill(ctx, x - 34, y - 22, 68, 44, 6, '#244b3a', '#e5bd60', 2);
    dot(ctx, x, y - 4, 10, '#38d284');
    if (!f) dot(ctx, x, y + 12, 4.5, '#fff9ec');
  }

  // 5. Gold Bullion Coin Scale (416, 486)
  {
    const x = 416, y = 486, f = lie(5);
    line(ctx, x - 32, y + 14, x + 32, y + 14, '#e5bd60', 3);
    ctx.fillStyle = '#ffd55a';
    for (let i = 0; i < (f ? 3 : 5); i++) ctx.fillRect(x - 34, y + 6 - i * 6, 20, 4.5);
    ctx.fillRect(x + 14, y + 6, 20, 4.5);
  }

  // 10. Floor Marble Star Inlay (300, 528)
  {
    const x = 300, y = 528, f = lie(10);
    ctx.save(); ctx.translate(x, y); if (f) ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#d4a644'; ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, r = (i & 1) === 0 ? 28 : 11;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 11. Ironbound Bullion Chest (516, 452)
  {
    const x = 516, y = 452, f = lie(11);
    pill(ctx, x - 34, y - 24, 68, 48, 5, '#4f3320', '#8b95a2', 4);
    ctx.fillStyle = '#f0c866'; ctx.fillRect(x - 8, y - 6, 16, 16);
    if (f) { ctx.strokeStyle = '#f0c866'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 12, 7, Math.PI, 0, false); ctx.stroke(); }
  }
  paintPaperGrainOverlay(ctx);
}
