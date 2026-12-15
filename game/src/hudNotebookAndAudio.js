// Loupe & Lies — Museum Frames, Top HUD Fuse Bar, Evidence Journal, Solved Gallery & Web Audio Synth

import { MODES, ROOM_CATALOGUE, SETS, getSetForRoom } from './sceneCatalogue12.js';
import { brassGradient, dot, label, pill } from './painterlyPrimitives.js';

export function computeStageLayout(viewW, viewH) {
  const scale = Math.min(viewW / 1280, viewH / 720);
  const w = 1280 * scale, h = 720 * scale;
  const ox = (viewW - w) * 0.5, oy = (viewH - h) * 0.5;
  const box = (x, y, bw, bh) => ({ x: ox + x * scale, y: oy + y * scale, w: bw * scale, h: bh * scale });
  return {
    scale, ox, oy, w, h,
    topBar: box(0, 0, 1280, 46),
    leftFrame: box(10, 50, 620, 624),
    rightFrame: box(650, 50, 620, 624),
    spine: box(630, 50, 20, 624),
    leftArt: box(20, 67, 600, 590),
    rightArt: box(660, 67, 600, 590),
    bottomBar: box(0, 680, 1280, 40),
  };
}

export function drawMuseumFrames(ctx, layout, room, shakeOffset) {
  ctx.save();
  ctx.translate(layout.ox, layout.oy);
  ctx.scale(layout.scale, layout.scale);
  ctx.fillStyle = '#15100d';
  ctx.fillRect(0, 0, 1280, 720);

  ctx.save();
  ctx.translate(shakeOffset.x, shakeOffset.y);
  for (const [fx, txt, isR] of [[10, 'ORIGINAL', false], [650, 'FORGERY', true]]) {
    pill(ctx, fx, 50, 620, 624, 10, '#331e12', brassGradient(ctx, fx, 50, fx + 620, 674), 4);
    ctx.strokeStyle = '#d7ac56'; ctx.lineWidth = 1.6; ctx.strokeRect(fx + 9, 66, 602, 592);
    pill(ctx, fx + 18, 46, 108, 20, 6, isR ? '#4c181a' : '#26201a', isR ? '#ea8b74' : '#e5bd60', 1.3);
    label(ctx, txt, fx + 72, 56.5, 'bold 11px Georgia, serif', isR ? '#ffd8cf' : '#f7e5b4');
  }

  const set = getSetForRoom(room);
  pill(ctx, 1020, 46, 232, 20, 6, '#201813', set.color, 1.3);
  label(ctx, `${set.key} · ${set.label} · ${room.diffs.length} DIFFS`, 1136, 56.5, 'bold 10.5px system-ui, sans-serif', set.color);

  ctx.fillStyle = '#25160e'; ctx.fillRect(630, 54, 20, 616);
  ctx.fillStyle = brassGradient(ctx, 632, 54, 648, 670); ctx.fillRect(638, 66, 4, 592);
  for (const hy of [140, 362, 584]) dot(ctx, 640, hy, 8, '#d8a644', '#3b240b', 1.4);
  dot(ctx, 640, 362, 13, '#241710', '#f2cc6c', 1.6);
  label(ctx, 'VS', 640, 362.5, 'bold 9.5px Georgia, serif', '#f8e2a2');
  ctx.restore();
  ctx.restore();
}

export function drawTopHudAndBottomJournal(ctx, layout, state, room, animTime) {
  const hitRegions = [];
  const btn = (x, y, w, h, bg, border, action, extra) => {
    pill(ctx, x, y, w, h, 8, bg, border, 1.6);
    if (action) hitRegions.push({ action, x, y, w, h, ...(extra || {}) });
  };

  ctx.save();
  ctx.translate(layout.ox, layout.oy);
  ctx.scale(layout.scale, layout.scale);

  const topG = ctx.createLinearGradient(0, 0, 0, 46);
  topG.addColorStop(0, '#2a1c14'); topG.addColorStop(1, '#1a120d');
  ctx.fillStyle = topG; ctx.fillRect(0, 0, 1280, 46);
  ctx.fillStyle = '#c89b44'; ctx.fillRect(0, 45, 1280, 1.5);
  label(ctx, 'LOUPE & LIES', 14, 23, 'bold 15px Georgia, serif', '#f6d887', 'left');

  const set = getSetForRoom(room);
  btn(134, 8, 260, 30, '#241812', set.color, 'toggleArchive');
  label(ctx, `${room.num} · ${room.title}`, 144, 23.5, 'bold 12px Georgia, serif', '#f7ebd2', 'left');
  label(ctx, `${set.key} ▾`, 384, 23.5, 'bold 10px system-ui, sans-serif', set.color, 'right');

  const total = room.diffs.length, found = state.foundList.length;
  btn(408, 6, 252, 34, '#3a1414', '#e8b95b', null);
  label(ctx, `FOUND ${found} / ${total}  ·  ${total - found} REMAIN`, 534, 18.5, 'bold 13.5px system-ui, sans-serif', '#fff5dc');
  const pipGap = Math.min(14, 180 / total), startPx = 534 - ((total - 1) * pipGap) * 0.5;
  for (let i = 0; i < total; i++) dot(ctx, startPx + i * pipGap, 32, 3.2, i < found ? '#6fe08e' : 'rgba(255,224,150,0.28)');

  const ratio = state.mode === 'zen' ? 1 : state.timeTotal > 0 ? Math.max(0, Math.min(1, state.timeLeft / state.timeTotal)) : 1;
  const urgent = state.mode !== 'zen' && state.timeLeft <= 20;
  btn(670, 8, 150, 30, '#1f1510', urgent ? '#ff6354' : '#d8a646', null);
  label(ctx, state.mode === 'zen' ? 'ZEN ∞' : formatClock(state.timeLeft), 680, 23.5, 'bold 13px monospace', urgent ? '#ff8b7d' : '#f8e6ba', 'left');
  pill(ctx, 732, 20, 76, 7, 3.5, '#36261a');
  const fillW = Math.max(4, 76 * ratio);
  const fuseG = ctx.createLinearGradient(732, 20, 808, 20);
  fuseG.addColorStop(0, '#e64c3c'); fuseG.addColorStop(0.5, '#f29f38'); fuseG.addColorStop(1, '#ffe066');
  pill(ctx, 732, 20, fillW, 7, 3.5, fuseG);
  dot(ctx, 732 + fillW, 23.5, 4 + Math.sin(animTime * 14) * 1.1, '#fff9c4');

  const stOn = state.streak > 1;
  btn(826, 8, 82, 30, stOn ? '#472d10' : '#211812', stOn ? '#ffcf5c' : '#7a5d32', null);
  label(ctx, state.streak >= 4 ? `×${state.streak} COMBO` : `×${state.streak} STREAK`, 867, 23.5, 'bold 12px system-ui, sans-serif', stOn ? '#ffe488' : '#b79f78');

  const hAvail = state.mode === 'zen' || state.hintsLeft > 0;
  btn(916, 8, 92, 30, hAvail ? '#3d2a12' : '#241a14', hAvail ? '#f2c458' : '#66523a', 'hint');
  label(ctx, state.mode === 'zen' ? '[H] HINT ∞' : `[H] HINT ${state.hintsLeft}`, 962, 23.5, 'bold 11px system-ui, sans-serif', hAvail ? '#ffe89c' : '#85745e');

  btn(1014, 8, 88, 30, state.loupeEnabled ? '#1f442e' : '#261c16', state.loupeEnabled ? '#6ee098' : '#967648', 'toggleLoupe');
  label(ctx, state.loupeEnabled ? '[M] LOUPE' : '[M] OFF', 1058, 23.5, 'bold 11px system-ui, sans-serif', state.loupeEnabled ? '#b8f7cd' : '#cbb694');

  const modeObj = MODES.find((m) => m.id === state.mode) ?? MODES[0];
  btn(1108, 8, 92, 30, '#27202b', '#b894d6', 'cycleMode');
  label(ctx, modeObj.label, 1154, 23.5, 'bold 10.5px system-ui, sans-serif', '#ead8fc');

  btn(1206, 8, 30, 30, '#241a13', '#c89b44', 'togglePause');
  label(ctx, state.screen === 'paused' ? '▶' : 'II', 1221, 23.5, 'bold 12px system-ui, sans-serif', '#f6df9d');

  btn(1240, 8, 30, 30, state.soundEnabled ? '#241a13' : '#1b1410', state.soundEnabled ? '#c89b44' : '#6c573a', 'toggleSound');
  label(ctx, state.soundEnabled ? '♪' : '×', 1255, 23.5, 'bold 13px system-ui, sans-serif', state.soundEnabled ? '#f6df9d' : '#7b6852');

  // Bottom Evidence Journal Strip (680..720) — zero-truncation dynamic chip sizing
  ctx.fillStyle = '#1b130e'; ctx.fillRect(0, 680, 1280, 40);
  ctx.fillStyle = '#9c7732'; ctx.fillRect(0, 680, 1280, 1.4);
  label(ctx, 'EVIDENCE:', 14, 700.5, 'bold 10.5px Georgia, serif', '#d9b56c', 'left');

  const availW = 890, gap = 4, usableW = availW - gap * (total - 1);
  ctx.font = 'bold 9.5px system-ui, sans-serif';
  const unfoundW = total > 9 ? 36 : 44;
  const slots = [];
  let fixedSum = 0, reqFoundSum = 0;
  for (let i = 0; i < total; i++) {
    const e = state.foundList[i];
    if (e) {
      const txt = `#${e.num} ${e.badge || e.title}`;
      const need = Math.ceil(ctx.measureText(txt).width) + 14;
      slots.push({ e, txt, need });
      reqFoundSum += need;
    } else {
      slots.push({ e: null, txt: `#${i + 1} · ?`, need: unfoundW });
      fixedSum += unfoundW;
    }
  }
  const foundBudget = Math.max(80, usableW - fixedSum);
  const scaleFound = reqFoundSum > foundBudget ? foundBudget / reqFoundSum : 1;
  let cx = 84;
  for (const s of slots) {
    const w = s.e ? Math.floor(s.need * scaleFound) : s.need;
    if (s.e) {
      btn(cx, 687, w, 26, '#3a2216', '#e5b858', null);
      label(ctx, truncateLabel(ctx, s.txt, w - 8), cx + w * 0.5, 700.5, 'bold 9.5px system-ui, sans-serif', '#ffe59c');
    } else {
      btn(cx, 687, w, 26, '#211812', 'rgba(180,140,72,0.35)', null);
      label(ctx, s.txt, cx + w * 0.5, 700.5, 'bold 9.5px system-ui, sans-serif', 'rgba(220,196,152,0.45)');
    }
    cx += w + gap;
  }

  btn(982, 687, 98, 26, '#2f2014', '#d8a646', 'toggleArchive');
  label(ctx, '[C] 12 CASES', 1031, 700.5, 'bold 10.5px system-ui, sans-serif', '#f6df9d');
  label(ctx, 'Arrows · Space · Tab · M · H', 1268, 700.5, '10.5px system-ui, sans-serif', 'rgba(232,214,178,0.75)', 'right');

  if (state.showTutorialTip && state.screen === 'play' && !state.archiveOpen) {
    btn(392, 624, 496, 28, 'rgba(24,15,10,0.92)', '#e5bd60', null);
    label(ctx, 'Spot the lies between Original & Forgery · Click or [Space] · [M] 2.2× Loupe · [H] Hint', 640, 638.5, '12px Georgia, serif', '#faebc8');
  }

  if (state.screen === 'solved') drawCaseSolvedRightCard(ctx, state, room, btn);
  else if (state.screen === 'timeout') drawTimeoutRightCard(ctx, state, room, btn);
  else if (state.screen === 'paused') drawPausedOverlay(ctx, btn);
  if (state.archiveOpen) drawCaseArchiveDrawer(ctx, state, btn);

  ctx.restore();
  return hitRegions;
}

function drawCaseSolvedRightCard(ctx, state, room, btn) {
  ctx.fillStyle = 'rgba(10, 13, 20, 0.58)';
  ctx.fillRect(660, 67, 600, 590);
  const x = 676, y = 84, w = 568, h = 556;
  pill(ctx, x, y, w, h, 14, 'rgba(14, 18, 28, 0.96)', '#e7be62', 3);
  pill(ctx, x + 7, y + 7, w - 14, h - 14, 10, null, '#6c5024', 1.4);

  label(ctx, '★'.repeat(state.starsEarned) + '☆'.repeat(3 - state.starsEarned), x + w * 0.5, y + 40, 'bold 26px Georgia, serif', '#ffd55c');
  const tier = state.starsEarned === 3 ? '3-STAR MASTER CURATOR' : state.starsEarned === 2 ? '2-STAR ARCHIVIST' : 'CASE CLEARED';
  label(ctx, `CASE SOLVED · ${tier}`, x + w * 0.5, y + 72, 'bold 19px Georgia, serif', '#fff4d6');
  label(ctx, `${room.num} · ${room.title} (${room.subtitle})`, x + w * 0.5, y + 96, '12.5px Georgia, serif', '#d4b882');

  const acc = state.taps > 0 ? Math.round((state.foundList.length / state.taps) * 100) : 100;
  const stats = [['SCORE', String(state.score)], ['ACCURACY', `${acc}%`], ['TIME LEFT', state.mode === 'zen' ? 'ZEN' : formatClock(state.timeLeft)], ['MAX STREAK', `×${state.maxStreak}`]];
  for (let i = 0; i < 4; i++) {
    const sx = x + 24 + i * 133;
    btn(sx, y + 114, 122, 48, '#2d1e15', '#b9893a', null);
    label(ctx, stats[i][0], sx + 61, y + 129, 'bold 9.5px system-ui, sans-serif', '#d4b270');
    label(ctx, stats[i][1], sx + 61, y + 148, 'bold 16px monospace', '#fff2ce');
  }

  label(ctx, `FOUND EVIDENCE NOTES (#1–#${state.foundList.length})`, x + 28, y + 186, 'bold 11.5px Georgia, serif', '#e7be62', 'left');
  const cols = state.foundList.length > 8 ? 2 : 1, rowH = cols === 2 ? 42 : 34;
  for (let i = 0; i < state.foundList.length; i++) {
    const item = state.foundList[i], colIdx = cols === 2 ? Math.floor(i / 6) : 0, rowIdx = cols === 2 ? i % 6 : i;
    const rx = x + 24 + colIdx * 264, ry = y + 198 + rowIdx * rowH, rw = cols === 2 ? 256 : 520;
    pill(ctx, rx, ry, rw, rowH - 4, 6, '#241812', 'rgba(220,180,96,0.35)', 1);
    label(ctx, `#${item.num} ${item.title}`, rx + 10, ry + (cols === 2 ? 13 : 15.5), 'bold 11px system-ui, sans-serif', '#ffdf88', 'left');
    if (cols === 2) label(ctx, truncateLabel(ctx, item.note, rw - 18), rx + 10, ry + 27, '10px system-ui, sans-serif', '#cfc0a4', 'left');
    else label(ctx, `— ${item.note}`, rx + 174, ry + 15.5, '11px system-ui, sans-serif', '#d6c6aa', 'left');
  }

  btn(x + 54, y + 488, 220, 42, '#2d5c3a', '#7ce39c', 'nextCase');
  label(ctx, 'NEXT CASE →', x + 164, y + 509.5, 'bold 14px Georgia, serif', '#f2fff5');
  btn(x + 294, y + 488, 220, 42, '#4a2b1a', '#e5bd60', 'replayCase');
  label(ctx, 'REPLAY CASE [R]', x + 404, y + 509.5, 'bold 14px Georgia, serif', '#fff0cb');
}

function drawTimeoutRightCard(ctx, state, room, btn) {
  const x = 716, y = 196, w = 488, h = 300;
  pill(ctx, x, y, w, h, 14, 'rgba(26, 14, 14, 0.96)', '#e65c4f', 3);
  label(ctx, 'TIME EXPIRED · FORGERY ESCAPED', x + w * 0.5, y + 56, 'bold 22px Georgia, serif', '#ff988c');
  label(ctx, `Found ${state.foundList.length} of ${room.diffs.length} lies in ${room.title}`, x + w * 0.5, y + 96, '14px Georgia, serif', '#f0dec0');
  label(ctx, `Score ${state.score} · Max Streak ×${state.maxStreak}`, x + w * 0.5, y + 124, '14px Georgia, serif', '#f0dec0');
  btn(x + 54, y + 198, 176, 44, '#5c231c', '#ff8c7c', 'replayCase');
  label(ctx, 'RETRY CASE [R]', x + 142, y + 220.5, 'bold 14px Georgia, serif', '#fff2ee');
  btn(x + 258, y + 198, 176, 44, '#362618', '#e5bd60', 'toggleArchive');
  label(ctx, '12 CASES [C]', x + 346, y + 220.5, 'bold 14px Georgia, serif', '#faebc8');
}

function drawPausedOverlay(ctx, btn) {
  ctx.fillStyle = 'rgba(12, 9, 7, 0.72)'; ctx.fillRect(0, 46, 1280, 634);
  btn(450, 270, 380, 160, '#241812', '#e7be62', null);
  label(ctx, 'INSPECTION PAUSED', 640, 326, 'bold 24px Georgia, serif', '#ffe79c');
  label(ctx, 'Press [P] or Click Resume to continue', 640, 360, '13px Georgia, serif', '#e5d4b2');
  btn(560, 382, 160, 34, '#2d5c3a', '#7ce39c', 'togglePause');
  label(ctx, 'RESUME [P]', 640, 399.5, 'bold 13px Georgia, serif', '#f2fff5');
}

function drawCaseArchiveDrawer(ctx, state, btn) {
  ctx.fillStyle = 'rgba(12, 8, 6, 0.82)'; ctx.fillRect(0, 46, 1280, 634);
  const x = 96, y = 74, w = 1088, h = 576;
  pill(ctx, x, y, w, h, 14, '#221711', '#e5bd60', 3);
  label(ctx, 'CASE ARCHIVE · 12 MUSEUM DIORAMAS (120 FORGERIES)', x + 28, y + 36, 'bold 20px Georgia, serif', '#ffe59c', 'left');
  btn(x + w - 110, y + 16, 86, 30, '#4a201c', '#e88b7c', 'toggleArchive');
  label(ctx, 'CLOSE [ESC]', x + w - 67, y + 31.5, 'bold 11.5px system-ui, sans-serif', '#ffe8e2');

  label(ctx, 'MODE:', x + 28, y + 74, 'bold 11.5px system-ui, sans-serif', '#d4b882', 'left');
  for (let i = 0; i < MODES.length; i++) {
    const m = MODES[i], active = state.mode === m.id, mx = x + 84 + i * 246;
    btn(mx, y + 58, 236, 30, active ? '#3c2a14' : '#1b120d', active ? '#ffd568' : '#6c5230', 'setMode', { modeId: m.id });
    label(ctx, `[${m.key}] ${m.label}`, mx + 118, y + 73.5, 'bold 11px system-ui, sans-serif', active ? '#ffe89c' : '#cbb896');
  }

  for (let s = 0; s < SETS.length; s++) {
    const set = SETS[s], colX = x + 28 + s * 352, colY = y + 108;
    label(ctx, `${set.key} · ${set.label} (${set.diffCount} DIFFS)`, colX, colY + 12, 'bold 13px system-ui, sans-serif', set.color, 'left');
    const rooms = ROOM_CATALOGUE.filter((r) => r.setId === set.id);
    for (let rIdx = 0; rIdx < rooms.length; rIdx++) {
      const rm = rooms[rIdx], gIdx = ROOM_CATALOGUE.indexOf(rm), ry = colY + 30 + rIdx * 106;
      const isCur = state.roomIndex === gIdx, stars = state.starsByRoom[rm.id] ?? 0;
      btn(colX, ry, 330, 92, isCur ? '#3a2717' : '#1a120d', isCur ? '#ffd86b' : '#5e4527', 'selectRoom', { roomIndex: gIdx });
      label(ctx, `${rm.num} · ${rm.title}`, colX + 16, ry + 28, 'bold 15px Georgia, serif', '#fff0cb', 'left');
      label(ctx, rm.subtitle, colX + 16, ry + 50, '11.5px Georgia, serif', '#bda67e', 'left');
      label(ctx, `${rm.diffs.length} Lies · ${set.timeLimit}s`, colX + 16, ry + 72, 'bold 11px system-ui, sans-serif', set.color, 'left');
      label(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), colX + 314, ry + 72, 'bold 15px Georgia, serif', stars > 0 ? '#ffd25a' : '#594630', 'right');
    }
  }
}

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function truncateLabel(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let out = text;
  while (out.length > 3 && ctx.measureText(`${out}…`).width > maxW) out = out.slice(0, -1);
  return `${out}…`;
}

export function createSoundEngine() {
  let ac = null;
  function ensureContext() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try { ac = new Ctor(); } catch { ac = null; }
    return ac;
  }
  function tone(freq, dur, type = 'sine', gainVal = 0.08, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay, osc = c.createOscillator(), g = c.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(now); osc.stop(now + dur + 0.02);
  }
  return {
    playFind(streak, on) { if (on) { const f = 523.25 * Math.pow(1.06, Math.min(6, streak)); tone(f, 0.16, 'triangle', 0.09); tone(f * 1.25, 0.22, 'sine', 0.08, 0.06); } },
    playMiss(on) { if (on) { tone(155, 0.15, 'sawtooth', 0.06); tone(118, 0.18, 'triangle', 0.07, 0.05); } },
    playHint(on) { if (on) { tone(659.25, 0.18, 'sine', 0.07); tone(880, 0.24, 'sine', 0.06, 0.08); } },
    playSolved(on) { if (on) [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.34, 'triangle', 0.08, i * 0.09)); },
  };
}
