// Loupe & Lies — Main Entrypoint, 2x Supersampled Buffer Cache, Input & Deterministic Loop

import { ART_H, ART_W, ROOM_CATALOGUE } from './sceneCatalogue12.js';
import { renderRoomScene, verifyAllScenes } from './differenceValidator.js';
import { drawLivingMotionOverlay } from './livingMotionLayer.js';
import { drawOpticalLoupeAndMirror } from './opticalLoupeRenderer.js';
import { drawMarkersHintsAndVfx } from './markersHintsAndVfx.js';
import { createGameState } from './gameStateAndModes.js';
import { computeStageLayout, createSoundEngine, drawMuseumFrames, drawTopHudAndBottomJournal } from './hudNotebookAndAudio.js';

const SUPERSAMPLE = 2, BUF_W = ART_W * SUPERSAMPLE, BUF_H = ART_H * SUPERSAMPLE;
const params = new URLSearchParams(window.location.search);
const shotParam = params.get('shot');
const seedRaw = Number.parseInt(params.get('seed') ?? '1', 10);
const seed = Number.isInteger(seedRaw) && seedRaw > 0 ? seedRaw : 1;

const canvas = document.getElementById('stage'), ctx = canvas.getContext('2d'), statusEl = document.getElementById('status');
const game = createGameState(seed), audio = createSoundEngine();
const pointer = { active: true, panel: 'right', ax: ART_W * 0.5, ay: ART_H * 0.52 };
const heldKeys = new Set();
let hitRegions = [], layout = computeStageLayout(window.innerWidth, window.innerHeight);

const makeBuf = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const baseLeft = makeBuf(BUF_W, BUF_H), baseRight = makeBuf(BUF_W, BUF_H);
const frameLeft = makeBuf(BUF_W, BUF_H), frameRight = makeBuf(BUF_W, BUF_H);
let cachedRoomId = '', cachedSeed = -1;

const announce = (msg) => { if (statusEl) statusEl.textContent = msg; };

function ensureRoomBaseCached(room) {
  if (cachedRoomId === room.id && cachedSeed === game.state.seed) return;
  cachedRoomId = room.id; cachedSeed = game.state.seed;
  for (const [buf, isForgery] of [[baseLeft, false], [baseRight, true]]) {
    const bctx = buf.getContext('2d');
    bctx.setTransform(SUPERSAMPLE, 0, 0, SUPERSAMPLE, 0, 0);
    renderRoomScene(bctx, room.id, isForgery, game.state.seed);
  }
}

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2), vw = window.innerWidth, vh = window.innerHeight;
  canvas.width = Math.max(1, Math.floor(vw * dpr)); canvas.height = Math.max(1, Math.floor(vh * dpr));
  layout = computeStageLayout(vw, vh);
}

function pointInArtPanel(sx, sy) {
  for (const [panel, r] of [['left', layout.leftArt], ['right', layout.rightArt]]) {
    if (sx >= r.x && sx <= r.x + r.w && sy >= r.y && sy <= r.y + r.h) {
      return { panel, ax: ((sx - r.x) / r.w) * ART_W, ay: ((sy - r.y) / r.h) * ART_H };
    }
  }
  return null;
}

function handleAction(action, payload = null) {
  if (action === 'hint') {
    const t = game.triggerHint();
    if (t) { audio.playHint(game.state.soundEnabled); announce(`Hint illuminating ${t.sector}.`); }
  } else if (action === 'toggleLoupe') {
    game.state.loupeEnabled = !game.state.loupeEnabled;
  } else if (action === 'cycleMode') {
    game.cycleMode();
  } else if (action === 'setMode' && payload?.modeId) {
    game.setMode(payload.modeId);
  } else if (action === 'togglePause') {
    if (game.state.screen === 'play') game.state.screen = 'paused';
    else if (game.state.screen === 'paused') game.state.screen = 'play';
  } else if (action === 'toggleSound') {
    game.state.soundEnabled = !game.state.soundEnabled;
  } else if (action === 'toggleArchive') {
    game.state.archiveOpen = !game.state.archiveOpen;
  } else if (action === 'selectRoom' && typeof payload?.roomIndex === 'number') {
    game.startRoom(payload.roomIndex, false);
  } else if (action === 'nextCase') {
    game.startRoom(game.state.roomIndex + 1, game.state.mode === 'endless' || game.state.mode === 'blitz');
  } else if (action === 'replayCase') {
    game.startRoom(game.state.roomIndex, false);
  }
}

function inspectAt(ax, ay, panel) {
  const res = game.evaluateInspection(ax, ay, panel);
  if (res.ignored) return;
  if (res.hit) {
    if (res.solved) audio.playSolved(game.state.soundEnabled);
    else audio.playFind(game.state.streak, game.state.soundEnabled);
    announce(`Found ${res.diff.title}. ${game.currentRoom().diffs.length - game.state.foundList.length} remaining.`);
  } else {
    audio.playMiss(game.state.soundEnabled);
    announce('False tap. Minus 5 seconds.');
  }
}

function bindEvents() {
  window.addEventListener('resize', resizeCanvas);
  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect(), hit = pointInArtPanel(e.clientX - rect.left, e.clientY - rect.top);
    if (hit) { pointer.active = true; pointer.panel = hit.panel; pointer.ax = hit.ax; pointer.ay = hit.ay; }
  });
  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect(), sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    const vx = (sx - layout.ox) / layout.scale, vy = (sy - layout.oy) / layout.scale;
    for (let i = hitRegions.length - 1; i >= 0; i--) {
      const reg = hitRegions[i];
      if (vx >= reg.x && vx <= reg.x + reg.w && vy >= reg.y && vy <= reg.y + reg.h) { handleAction(reg.action, reg); return; }
    }
    const artHit = pointInArtPanel(sx, sy);
    if (artHit) { pointer.active = true; pointer.panel = artHit.panel; pointer.ax = artHit.ax; pointer.ay = artHit.ay; inspectAt(artHit.ax, artHit.ay, artHit.panel); }
  });
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase(); heldKeys.add(k);
    if (k === ' ' || k === 'enter') {
      e.preventDefault();
      if (game.state.screen === 'solved') handleAction('nextCase');
      else if (game.state.screen === 'timeout') handleAction('replayCase');
      else if (game.state.screen === 'play' && !game.state.archiveOpen) inspectAt(pointer.ax, pointer.ay, pointer.panel);
    } else if (k === 'm') handleAction('toggleLoupe');
    else if (k === 'h') handleAction('hint');
    else if (k === 'c') handleAction('toggleArchive');
    else if (k === 'p' || k === 'escape') { if (game.state.archiveOpen) game.state.archiveOpen = false; else handleAction('togglePause'); }
    else if (k === 'r') handleAction('replayCase');
    else if (k === 's') handleAction('toggleSound');
    else if (k === 'tab') { e.preventDefault(); pointer.panel = pointer.panel === 'left' ? 'right' : 'left'; }
    else if (k >= '1' && k <= '4') handleAction('setMode', { modeId: ['campaign', 'endless', 'blitz', 'zen'][Number(k) - 1] });
  });
  window.addEventListener('keyup', (e) => heldKeys.delete(e.key.toLowerCase()));
}

function updateKeyboardPan(dt) {
  if (game.state.screen !== 'play' || game.state.archiveOpen) return;
  const dx = (heldKeys.has('arrowright') || heldKeys.has('d') ? 1 : 0) - (heldKeys.has('arrowleft') || heldKeys.has('a') ? 1 : 0);
  const dy = (heldKeys.has('arrowdown') || heldKeys.has('s') ? 1 : 0) - (heldKeys.has('arrowup') || heldKeys.has('w') ? 1 : 0);
  if (!dx && !dy) return;
  const speed = heldKeys.has('shift') ? 130 : 280;
  pointer.active = true;
  pointer.ax = Math.max(12, Math.min(ART_W - 12, pointer.ax + dx * speed * dt));
  pointer.ay = Math.max(12, Math.min(ART_H - 12, pointer.ay + dy * speed * dt));
}

function renderFrame(animTime) {
  const room = game.currentRoom();
  ensureRoomBaseCached(room);
  for (const [fbuf, bbuf] of [[frameLeft, baseLeft], [frameRight, baseRight]]) {
    const fctx = fbuf.getContext('2d');
    fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.drawImage(bbuf, 0, 0);
    fctx.setTransform(SUPERSAMPLE, 0, 0, SUPERSAMPLE, 0, 0);
    drawLivingMotionOverlay(fctx, game.state.roomIndex, animTime);
  }

  ctx.setTransform(canvas.width / Math.max(1, window.innerWidth), 0, 0, canvas.height / Math.max(1, window.innerHeight), 0, 0);
  const shakeMag = game.state.shakeTimer > 0 ? Math.sin(animTime * 68) * 5 * (game.state.shakeTimer / 0.22) : 0;
  const shake = { x: shakeMag, y: shakeMag * 0.45 };
  drawMuseumFrames(ctx, layout, room, shake);

  ctx.save();
  ctx.translate(shake.x * layout.scale, shake.y * layout.scale);
  ctx.drawImage(frameLeft, layout.leftArt.x, layout.leftArt.y, layout.leftArt.w, layout.leftArt.h);
  ctx.drawImage(frameRight, layout.rightArt.x, layout.rightArt.y, layout.rightArt.w, layout.rightArt.h);
  drawMarkersHintsAndVfx(ctx, layout, game.state, room, animTime);
  if (game.state.screen === 'play' && !game.state.archiveOpen) {
    drawOpticalLoupeAndMirror(ctx, layout, { left: frameLeft, right: frameRight }, pointer, game.state.loupeEnabled);
  }
  ctx.restore();
  hitRegions = drawTopHudAndBottomJournal(ctx, layout, game.state, room, animTime);
}

resizeCanvas();
window.__verifyAllScenes = () => verifyAllScenes((w, h) => makeBuf(w, h).getContext('2d'));
window.__gameApi = { game, pointer, ROOM_CATALOGUE };

if (shotParam) {
  game.stageShotPreset(shotParam, pointer);
  let painted = 0;
  const paintShot = () => { renderFrame(1.4); if (++painted < 2) requestAnimationFrame(paintShot); else window.__shotReady = true; };
  requestAnimationFrame(paintShot);
} else {
  bindEvents();
  let last = performance.now(), animTime = 0;
  announce(`Loupe & Lies: ${game.currentRoom().title}. Find ${game.currentRoom().diffs.length} differences.`);
  const loop = (now) => {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now; animTime += dt;
    updateKeyboardPan(dt); game.step(dt); renderFrame(animTime);
  };
  requestAnimationFrame(loop);
}
