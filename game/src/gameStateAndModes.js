// Loupe & Lies — Game Modes, Campaign Progression, Streaks, Stars & Deterministic Shot Stager

import { MODES, ROOM_CATALOGUE, getSetForRoom } from './sceneCatalogue12.js';

const STORAGE_KEY = 'loupe_and_lies_stars_v1';

export function createGameState(initialSeed = 1) {
  const starsByRoom = loadStars();
  const state = {
    mode: 'campaign', roomIndex: 0, seed: initialSeed, screen: 'play',
    archiveOpen: false, loupeEnabled: true, soundEnabled: true, showTutorialTip: true,
    foundIds: new Set(), foundList: [], timeLeft: 120, timeTotal: 120,
    score: 0, streak: 1, maxStreak: 1, streakTimer: 0, taps: 0, misses: 0,
    hintsLeft: 3, activeHint: null, missMarks: [], vfxBursts: [], shakeTimer: 0,
    starsEarned: 0, starsByRoom, isShotFrozen: false,
  };

  const currentRoom = () => ROOM_CATALOGUE[state.roomIndex] ?? ROOM_CATALOGUE[0];

  function startRoom(index, preserveScore = false) {
    state.roomIndex = ((index % ROOM_CATALOGUE.length) + ROOM_CATALOGUE.length) % ROOM_CATALOGUE.length;
    const set = getSetForRoom(currentRoom());
    state.screen = 'play'; state.archiveOpen = false;
    state.foundIds = new Set(); state.foundList = [];
    state.activeHint = null; state.missMarks = []; state.vfxBursts = [];
    state.shakeTimer = 0; state.taps = 0; state.misses = 0; state.starsEarned = 0;
    if (!preserveScore) { state.score = 0; state.streak = 1; state.maxStreak = 1; state.streakTimer = 0; }
    if (state.mode === 'blitz') {
      if (!preserveScore) { state.timeTotal = 60; state.timeLeft = 60; }
      state.hintsLeft = 2;
    } else if (state.mode === 'zen') {
      state.timeTotal = 0; state.timeLeft = 0; state.hintsLeft = 99;
    } else {
      state.timeTotal = set.timeLimit; state.timeLeft = set.timeLimit; state.hintsLeft = 3;
    }
  }

  function setMode(modeId) {
    if (!MODES.some((m) => m.id === modeId)) return;
    state.mode = modeId;
    startRoom(modeId === 'campaign' ? state.roomIndex : 0, false);
  }

  function cycleMode() {
    const idx = MODES.findIndex((m) => m.id === state.mode);
    setMode(MODES[(idx + 1) % MODES.length].id);
  }

  function triggerHint() {
    if (state.screen !== 'play') return null;
    const remaining = currentRoom().diffs.filter((d) => !state.foundIds.has(d.id));
    if (!remaining.length || (state.mode !== 'zen' && state.hintsLeft <= 0)) return null;
    if (state.mode !== 'zen') state.hintsLeft -= 1;
    state.activeHint = { diffId: remaining[0].id, timer: 5.5 };
    return remaining[0];
  }

  function findDifferenceDirect(diff, panel = 'right', silent = false) {
    if (state.foundIds.has(diff.id)) return false;
    state.foundIds.add(diff.id);
    const num = state.foundList.length + 1;
    state.foundList.push({ id: diff.id, num, title: diff.title, badge: diff.badge || diff.title, note: diff.note, sector: diff.sector, age: silent ? 1 : 0 });
    if (state.activeHint?.diffId === diff.id) state.activeHint = null;
    state.streak = (state.streakTimer > 0 || state.foundList.length > 1) ? Math.min(6, state.streak + 1) : 1;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    state.streakTimer = 12;
    const gained = 100 * state.streak;
    state.score += gained;
    if (state.mode === 'blitz') state.timeLeft = Math.min(99, state.timeLeft + 4);
    if (!silent) {
      state.vfxBursts.push({ ax: diff.x, ay: diff.y, panel, age: 0, seedOffset: num * 0.7, label: `+${gained}${state.streak > 1 ? ` ×${state.streak}` : ''}` });
    }
    if (state.foundList.length >= currentRoom().diffs.length) finishRoom();
    return true;
  }

  function finishRoom() {
    const room = currentRoom(), acc = state.taps > 0 ? state.foundList.length / state.taps : 1;
    let stars = 1;
    if (acc >= 0.75 && (state.mode === 'zen' || state.timeLeft >= state.timeTotal * 0.25)) stars = 2;
    if (acc >= 0.88 && (state.mode === 'zen' || state.timeLeft >= state.timeTotal * 0.45)) stars = 3;
    state.starsEarned = stars;
    if (stars > (state.starsByRoom[room.id] ?? 0)) { state.starsByRoom[room.id] = stars; saveStars(state.starsByRoom); }
    state.screen = 'solved';
  }

  function evaluateInspection(ax, ay, panel) {
    if (state.screen !== 'play' || state.archiveOpen) return { hit: false, ignored: true };
    state.showTutorialTip = false;
    state.taps += 1;
    let best = null, bestDist = Infinity;
    for (const diff of currentRoom().diffs) {
      if (state.foundIds.has(diff.id)) continue;
      const dist = Math.hypot(ax - diff.x, ay - diff.y);
      if (dist <= diff.r + 6 && dist < bestDist) { best = diff; bestDist = dist; }
    }
    if (best) { findDifferenceDirect(best, panel, false); return { hit: true, diff: best, solved: state.screen === 'solved' }; }

    state.misses += 1; state.streak = 1; state.streakTimer = 0; state.shakeTimer = 0.22;
    if (state.mode !== 'zen') {
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      if (state.timeLeft <= 0) state.screen = 'timeout';
    }
    state.missMarks.push({ ax, ay, panel, timer: 1.65, text: state.mode === 'zen' ? '× NO LIE HERE' : '× -5s FALSE TAP' });
    return { hit: false, solved: false };
  }

  function step(dt) {
    if (state.isShotFrozen) return;
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    for (const f of state.foundList) f.age += dt;
    state.vfxBursts = state.vfxBursts.map((v) => ({ ...v, age: v.age + dt })).filter((v) => v.age < 0.9);
    state.missMarks = state.missMarks.map((m) => ({ ...m, timer: m.timer - dt })).filter((m) => m.timer > 0);
    if (state.activeHint) { state.activeHint.timer -= dt; if (state.activeHint.timer <= 0) state.activeHint = null; }
    if (state.screen === 'play' && !state.archiveOpen) {
      if (state.streakTimer > 0) { state.streakTimer -= dt; if (state.streakTimer <= 0) state.streak = 1; }
      if (state.mode !== 'zen') { state.timeLeft = Math.max(0, state.timeLeft - dt); if (state.timeLeft <= 0) state.screen = 'timeout'; }
    }
  }

  function stageShotPreset(shotName, pointer) {
    state.isShotFrozen = true; state.showTutorialTip = false;
    if (shotName === 'hint') {
      startRoom(1, false);
      const room = currentRoom();
      for (const idx of [0, 2, 3, 4, 6]) { state.taps += 1; findDifferenceDirect(room.diffs[idx], 'right', true); }
      state.streak = 4; state.maxStreak = 4; state.timeLeft = 88; state.loupeEnabled = false;
      state.activeHint = { diffId: room.diffs[7].id, timer: 4.5 }; pointer.active = false;
    } else if (shotName === 'master') {
      startRoom(9, false);
      const room = currentRoom();
      for (const idx of [0, 2, 3, 4, 6, 7, 10]) { state.taps += 1; findDifferenceDirect(room.diffs[idx], 'right', true); }
      state.taps += 1; state.misses = 1; state.streak = 1; state.timeLeft = 96; state.loupeEnabled = true;
      pointer.active = true; pointer.panel = 'right'; pointer.ax = 300; pointer.ay = 312;
      state.missMarks.push({ ax: 418, ay: 252, panel: 'right', timer: 1.5, text: '× -5s FALSE TAP' });
    } else if (shotName === 'solved') {
      startRoom(0, false);
      const room = currentRoom();
      for (let i = 0; i < room.diffs.length; i++) { state.taps += 1; findDifferenceDirect(room.diffs[i], 'left', true); }
      state.timeLeft = 74; state.maxStreak = 6; state.starsEarned = 3; state.screen = 'solved';
      state.loupeEnabled = false; pointer.active = false;
    } else {
      startRoom(0, false);
      const room = currentRoom();
      for (const idx of [1, 2, 4]) { state.taps += 1; findDifferenceDirect(room.diffs[idx], 'right', true); }
      state.streak = 3; state.maxStreak = 3; state.timeLeft = 102; state.loupeEnabled = true;
      pointer.active = true; pointer.panel = 'right'; pointer.ax = 300; pointer.ay = 382;
    }
  }

  startRoom(0, false);
  return { state, currentRoom, startRoom, setMode, cycleMode, triggerHint, evaluateInspection, step, stageShotPreset };
}

function loadStars() { try { const r = window.localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : {}; } catch { return {}; } }
function saveStars(map) { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); } catch {} }
