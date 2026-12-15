// Loupe & Lies — Found Markers, Golden Lantern Hint Aura, Streak Sparks & False-Tap Ink Blots

import { ART_H, ART_W } from './sceneCatalogue12.js';
import { dot, label, line, paintWarmGlow, pill } from './painterlyPrimitives.js';

export function drawMarkersHintsAndVfx(ctx, layout, state, room, animTime) {
  const panels = [{ key: 'left', rect: layout.leftArt }, { key: 'right', rect: layout.rightArt }];

  if (state.activeHint) {
    const diff = room.diffs.find((d) => d.id === state.activeHint.diffId);
    if (diff) {
      const pulse = 0.5 + 0.5 * Math.sin(animTime * 4.2);
      for (const p of panels) {
        const sx = p.rect.x + (diff.x / ART_W) * p.rect.w, sy = p.rect.y + (diff.y / ART_H) * p.rect.h;
        ctx.save();
        paintWarmGlow(ctx, sx, sy, diff.r + 34 + pulse * 10, '#ffd45e', 0.44 + pulse * 0.16);
        ctx.strokeStyle = `rgba(255, 224, 118, ${(0.78 + pulse * 0.2).toFixed(2)})`;
        ctx.lineWidth = 2.6; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -animTime * 22;
        ctx.beginPath(); ctx.arc(sx, sy, diff.r + 12 + pulse * 4, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        if (p.key === 'right') {
          const by = Math.max(p.rect.y + 18, sy - diff.r - 22);
          pill(ctx, sx - 56, by - 11, 112, 22, 11, 'rgba(28,19,10,0.9)', '#f5cb5c', 1.4);
          label(ctx, 'LANTERN HINT', sx, by + 0.5, 'bold 10px system-ui, sans-serif', '#ffe58f');
        }
        ctx.restore();
      }
    }
  }

  for (const entry of state.foundList) {
    const diff = room.diffs.find((d) => d.id === entry.id);
    if (!diff) continue;
    const pop = entry.age < 0.35 ? 1 + Math.sin((entry.age / 0.35) * Math.PI) * 0.18 : 1;
    for (const p of panels) {
      const sx = p.rect.x + (diff.x / ART_W) * p.rect.w, sy = p.rect.y + (diff.y / ART_H) * p.rect.h;
      const r = (diff.r + 5) * pop;
      dot(ctx, sx, sy, r, null, 'rgba(18,10,6,0.72)', 6.2);
      dot(ctx, sx, sy, r, null, '#e8443a', 3.4);
      ctx.strokeStyle = '#f7d577'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(sx, sy, r - 2.6, 0.25, Math.PI * 1.85); ctx.stroke();
      const bx = sx + Math.cos(-Math.PI * 0.25) * r, by = sy + Math.sin(-Math.PI * 0.25) * r;
      dot(ctx, bx, by, 10.5, '#c82b24', '#f8dc8c', 1.6);
      label(ctx, String(entry.num), bx, by + 0.5, 'bold 11px system-ui, sans-serif', '#fff9eb');
    }
  }

  for (const v of state.vfxBursts) {
    const rect = v.panel === 'left' ? layout.leftArt : layout.rightArt;
    const sx = rect.x + (v.ax / ART_W) * rect.w, sy = rect.y + (v.ay / ART_H) * rect.h;
    const t = Math.min(1, v.age / 0.85), alpha = 1 - t;
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10 + v.seedOffset, dist = 16 + t * 44;
      dot(ctx, sx + Math.cos(a) * dist, sy + Math.sin(a) * dist, 3.2 * (1 - t * 0.5),
        (i & 1) === 0 ? `rgba(255,224,118,${alpha})` : `rgba(242,88,72,${alpha})`);
    }
    if (v.label) {
      const ly = sy - 24 - t * 22;
      pill(ctx, sx - 44, ly - 11, 88, 22, 11, `rgba(20,13,8,${(alpha * 0.9).toFixed(2)})`);
      label(ctx, v.label, sx, ly + 0.5, 'bold 11px system-ui, sans-serif', `rgba(255,224,128,${alpha.toFixed(2)})`);
    }
  }

  for (const m of state.missMarks) {
    const rect = m.panel === 'left' ? layout.leftArt : layout.rightArt;
    const sx = rect.x + (m.ax / ART_W) * rect.w, sy = rect.y + (m.ay / ART_H) * rect.h;
    ctx.save(); ctx.globalAlpha = Math.min(1, m.timer / 0.35); ctx.lineCap = 'round';
    line(ctx, sx - 10, sy - 10, sx + 10, sy + 10, '#d9342b', 3.5);
    line(ctx, sx + 10, sy - 10, sx - 10, sy + 10, '#d9342b', 3.5);
    const bx = Math.max(rect.x + 65, Math.min(rect.x + rect.w - 65, sx)), by = Math.max(rect.y + 22, sy - 24);
    pill(ctx, bx - 57, by - 12, 114, 24, 12, 'rgba(48,12,12,0.94)', '#ff6b5e', 1.6);
    label(ctx, m.text, bx, by + 0.5, 'bold 11px system-ui, sans-serif', '#ffe5e2');
    ctx.restore();
  }
}
