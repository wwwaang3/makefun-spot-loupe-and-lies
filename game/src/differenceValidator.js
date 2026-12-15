// Loupe & Lies — Automated Geometry & Pixel-Delta Verification Across All 12 Rooms (120 Diffs)

import { ART_H, ART_W, ROOM_CATALOGUE, getSetForRoom } from './sceneCatalogue12.js';
import { drawBotanicalConservatory, drawCornerPatisserie, drawHarborLighthouse, drawWatchmakersBench } from './chapter1WorkshopScenes.js';
import { drawCanalBookshop, drawCartographersStudy, drawCelestialPlanetarium, drawOrientDiningCar } from './chapter2TransitScenes.js';
import { drawAlchemistsApothecary, drawCrownlockTreasury, drawGrandOperaStage, drawRoyalTeaPavilion } from './chapter3VaultScenes.js';

const ARTIST_MAP = {
  watchmaker: drawWatchmakersBench, conservatory: drawBotanicalConservatory,
  patisserie: drawCornerPatisserie, lighthouse: drawHarborLighthouse,
  diningcar: drawOrientDiningCar, bookshop: drawCanalBookshop,
  cartographer: drawCartographersStudy, planetarium: drawCelestialPlanetarium,
  teapavilion: drawRoyalTeaPavilion, apothecary: drawAlchemistsApothecary,
  operastage: drawGrandOperaStage, treasury: drawCrownlockTreasury,
};

export function renderRoomScene(ctx, roomId, isForgery, seed = 1) {
  const fn = ARTIST_MAP[roomId];
  if (!fn) throw new Error(`Unknown roomId: ${roomId}`);
  fn(ctx, isForgery, seed);
}

function parseColor(spec) {
  if (!spec || typeof spec !== 'string') return [0, 0, 0, 255];
  if (spec[0] === '#') {
    const h = spec.slice(1);
    return h.length === 3
      ? [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16), 255]
      : [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 255];
  }
  const m = /rgba?\(([^)]+)\)/.exec(spec);
  if (!m) return [128, 128, 128, 255];
  const p = m[1].split(',').map((s) => Number(s.trim()));
  return [p[0] || 0, p[1] || 0, p[2] || 0, Math.round((p[3] ?? 1) * 255)];
}

class SoftGrad {
  constructor() { this.stops = []; }
  addColorStop(o, c) { this.stops.push([o, parseColor(c)]); }
  col() { return this.stops.length ? this.stops[Math.floor(this.stops.length / 2)][1] : [128, 128, 128, 255]; }
}

function createSoftwareContext(w, h) {
  const buf = new Uint8ClampedArray(w * h * 4), stack = [];
  let st = { m: [1, 0, 0, 1, 0, 0], alpha: 1, fill: '#000', stroke: '#000', lw: 1 }, pts = [];
  const xf = (x, y) => [st.m[0] * x + st.m[2] * y + st.m[4], st.m[1] * x + st.m[3] * y + st.m[5]];
  const colOf = (v) => (v instanceof SoftGrad ? v.col() : parseColor(v));
  const blend = (ix, iy, c) => {
    if (ix < 0 || iy < 0 || ix >= w || iy >= h) return;
    const a = (c[3] / 255) * st.alpha;
    if (a <= 0.004) return;
    const idx = (iy * w + ix) * 4, inv = 1 - a;
    buf[idx] = Math.round(c[0] * a + buf[idx] * inv);
    buf[idx + 1] = Math.round(c[1] * a + buf[idx + 1] * inv);
    buf[idx + 2] = Math.round(c[2] * a + buf[idx + 2] * inv);
    buf[idx + 3] = 255;
  };
  const fillPoly = (poly, c) => {
    if (poly.length < 3) return;
    let y0 = h, y1 = 0;
    for (const [, py] of poly) { if (py < y0) y0 = py; if (py > y1) y1 = py; }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(h - 1, Math.ceil(y1)); y++) {
      const xs = [];
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y)) xs.push(xi + ((y - yi) * (xj - xi)) / (yj - yi));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        for (let x = Math.max(0, Math.floor(xs[k])); x <= Math.min(w - 1, Math.ceil(xs[k + 1])); x++) blend(x, y, c);
      }
    }
  };
  const seg = (x0, y0, x1, y1, rad, c) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))), r = Math.max(1, Math.round(rad));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps, cx = Math.round(x0 + (x1 - x0) * t), cy = Math.round(y0 + (y1 - y0) * t);
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= r * r) blend(cx + dx, cy + dy, c);
    }
  };
  return {
    canvas: { width: w, height: h },
    get fillStyle() { return st.fill; }, set fillStyle(v) { st.fill = v; },
    get strokeStyle() { return st.stroke; }, set strokeStyle(v) { st.stroke = v; },
    get lineWidth() { return st.lw; }, set lineWidth(v) { st.lw = v; },
    get globalAlpha() { return st.alpha; }, set globalAlpha(v) { st.alpha = v; },
    set lineCap(_) {}, set font(_) {}, set textAlign(_) {}, set textBaseline(_) {}, setLineDash() {},
    save() { stack.push({ ...st, m: [...st.m] }); },
    restore() { if (stack.length) st = stack.pop(); },
    translate(tx, ty) { const [a, b, c, d, e, f] = st.m; st.m = [a, b, c, d, a * tx + c * ty + e, b * tx + d * ty + f]; },
    rotate(ang) { const co = Math.cos(ang), si = Math.sin(ang), [a, b, c, d, e, f] = st.m; st.m = [a * co + c * si, b * co + d * si, c * co - a * si, d * co - b * si, e, f]; },
    scale(sx, sy) { const [a, b, c, d, e, f] = st.m; st.m = [a * sx, b * sx, c * sy, d * sy, e, f]; },
    setTransform(a, b, c, d, e, f) { st.m = [a, b, c, d, e, f]; },
    createLinearGradient() { return new SoftGrad(); }, createRadialGradient() { return new SoftGrad(); },
    beginPath() { pts = []; },
    moveTo(x, y) { pts.push([xf(x, y)]); },
    lineTo(x, y) { if (!pts.length) pts.push([]); pts[pts.length - 1].push(xf(x, y)); },
    quadraticCurveTo(cx, cy, x, y) {
      if (!pts.length) return;
      const cur = pts[pts.length - 1], [x0, y0] = cur[cur.length - 1], [c1x, c1y] = xf(cx, cy), [x1, y1] = xf(x, y);
      for (let i = 1; i <= 6; i++) { const t = i / 6, it = 1 - t; cur.push([it * it * x0 + 2 * it * t * c1x + t * t * x1, it * it * y0 + 2 * it * t * c1y + t * t * y1]); }
    },
    bezierCurveTo(c1x, c1y, c2x, c2y, x, y) {
      if (!pts.length) return;
      const cur = pts[pts.length - 1], [x0, y0] = cur[cur.length - 1], p1 = xf(c1x, c1y), p2 = xf(c2x, c2y), p3 = xf(x, y);
      for (let i = 1; i <= 8; i++) {
        const t = i / 8, it = 1 - t;
        cur.push([it ** 3 * x0 + 3 * it ** 2 * t * p1[0] + 3 * it * t ** 2 * p2[0] + t ** 3 * p3[0], it ** 3 * y0 + 3 * it ** 2 * t * p1[1] + 3 * it * t ** 2 * p2[1] + t ** 3 * p3[1]]);
      }
    },
    arc(cx, cy, r, sa, ea, ccw = false) {
      const sub = []; let d = ea - sa;
      if (ccw && d > 0) d -= Math.PI * 2; if (!ccw && d < 0) d += Math.PI * 2;
      if (Math.abs(d) < 0.001) d = Math.PI * 2;
      for (let i = 0; i <= 16; i++) { const a = sa + (d * i) / 16; sub.push(xf(cx + Math.cos(a) * r, cy + Math.sin(a) * r)); }
      if (!pts.length) pts.push(sub); else pts[pts.length - 1].push(...sub);
    },
    ellipse(cx, cy, rx, ry, rot, sa, ea) {
      const sub = [], d = Math.abs(ea - sa) < 0.001 ? Math.PI * 2 : ea - sa, cr = Math.cos(rot), sr = Math.sin(rot);
      for (let i = 0; i <= 16; i++) { const a = sa + (d * i) / 16, lx = Math.cos(a) * rx, ly = Math.sin(a) * ry; sub.push(xf(cx + lx * cr - ly * sr, cy + lx * sr + ly * cr)); }
      if (!pts.length) pts.push(sub); else pts[pts.length - 1].push(...sub);
    },
    rect(x, y, rw, rh) { pts.push([xf(x, y), xf(x + rw, y), xf(x + rw, y + rh), xf(x, y + rh)]); },
    closePath() { if (pts.length && pts[pts.length - 1].length > 1) pts[pts.length - 1].push(pts[pts.length - 1][0]); },
    fill() { const c = colOf(st.fill); for (const p of pts) fillPoly(p, c); },
    stroke() { const c = colOf(st.stroke), r = Math.max(0.8, st.lw * 0.5); for (const p of pts) for (let i = 1; i < p.length; i++) seg(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], r, c); },
    clip() {},
    fillRect(x, y, rw, rh) { fillPoly([xf(x, y), xf(x + rw, y), xf(x + rw, y + rh), xf(x, y + rh)], colOf(st.fill)); },
    strokeRect(x, y, rw, rh) {
      const p = [xf(x, y), xf(x + rw, y), xf(x + rw, y + rh), xf(x, y + rh), xf(x, y)], c = colOf(st.stroke);
      for (let i = 1; i < p.length; i++) seg(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], st.lw * 0.5, c);
    },
    fillText(str, tx, ty) {
      const c = colOf(st.fill), [bx, by] = xf(tx, ty), startX = bx - str.length * 4;
      for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i), cx = startX + i * 8;
        for (let b = 0; b < 7; b++) if ((code >> (b % 6)) & 1) seg(cx, by - 5 + b * 1.5, cx + 5, by - 4 + ((b * 3) % 5), 1.3, c);
      }
    },
    getImageData: () => ({ data: buf }),
  };
}

export function verifyAllScenes(canvasFactory = null) {
  const failures = [];
  let totalDiffs = 0;

  for (const room of ROOM_CATALOGUE) {
    const set = getSetForRoom(room);
    if (room.diffs.length !== set.diffCount) failures.push(`${room.id}: expected ${set.diffCount} diffs`);
    totalDiffs += room.diffs.length;

    for (let i = 0; i < room.diffs.length; i++) {
      const a = room.diffs[i];
      if (a.x - a.r < 4 || a.x + a.r > ART_W - 4 || a.y - a.r < 4 || a.y + a.r > ART_H - 4) {
        failures.push(`${room.id}/${a.id}: out of bounds`);
      }
      for (let j = i + 1; j < room.diffs.length; j++) {
        const b = room.diffs[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 32) failures.push(`${room.id}: ${a.id}/${b.id} separation ${dist.toFixed(1)} < 32`);
        if (dist < a.r + b.r + 4) failures.push(`${room.id}: ${a.id}/${b.id} overlap`);
      }
    }

    const ctxL = canvasFactory ? canvasFactory(ART_W, ART_H) : createSoftwareContext(ART_W, ART_H);
    const ctxR = canvasFactory ? canvasFactory(ART_W, ART_H) : createSoftwareContext(ART_W, ART_H);
    renderRoomScene(ctxL, room.id, false, 1);
    renderRoomScene(ctxR, room.id, true, 1);
    const imgL = ctxL.getImageData(0, 0, ART_W, ART_H).data;
    const imgR = ctxR.getImageData(0, 0, ART_W, ART_H).data;

    for (const d of room.diffs) {
      let changedPixels = 0, maxDelta = 0;
      const x0 = Math.max(0, Math.floor(d.x - d.r)), x1 = Math.min(ART_W - 1, Math.ceil(d.x + d.r));
      const y0 = Math.max(0, Math.floor(d.y - d.r)), y1 = Math.min(ART_H - 1, Math.ceil(d.y + d.r));
      for (let py = y0; py <= y1; py++) {
        for (let px = x0; px <= x1; px++) {
          if ((px - d.x) ** 2 + (py - d.y) ** 2 > (d.r + 6) ** 2) continue;
          const idx = (py * ART_W + px) * 4;
          const delta = Math.abs(imgL[idx] - imgR[idx]) + Math.abs(imgL[idx + 1] - imgR[idx + 1]) + Math.abs(imgL[idx + 2] - imgR[idx + 2]);
          if (delta > 36) changedPixels++;
          if (delta > maxDelta) maxDelta = delta;
        }
      }
      if (changedPixels < 18 || maxDelta < 45) {
        failures.push(`${room.id}/${d.id}: weak pixel delta (changed=${changedPixels}, maxDelta=${maxDelta})`);
      }
    }
  }

  return { ok: failures.length === 0, rooms: ROOM_CATALOGUE.length, totalDiffs, failures };
}
