// main.js — boot, game loop, walking, clicking, keys. Mrs Bee's Sky Post.
import { SCENE_H, STAGE_H, STAGE_W, TYPE_MS_PER_CHAR, VERBS, WALK_SPEED } from './config.js';
import { createGameState, hintFor } from './state.js';
import { goToBridge, hotspotAt, hotspotsFor, interact, travelTargets } from './puzzles.js';
import { combineItems, ITEMS } from './inventory.js';
import { pipSays, say } from './dialogue.js';
import { HINT_BOX, SLOT, SLOT_Y, VERB_BOXES, choiceBoxes, paintHud, slotX } from './hud.js';
import { paintOfficeScene } from './scene-office.js';
import { paintFarmScene } from './scene-farm.js';
import { paintBridgeScene } from './scene-bridge.js';
import { ensureAudio, playSound } from './audio.js';
import { applyShotState } from './shots.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let state = createGameState();
let lastMs = performance.now();
let travelFade = 0;

const fx = {
  sound: (name) => playSound(name),
  toast: (text) => { state.toast = { text, until: performance.now() + 3400 }; },
  travel: (scene, x) => {
    travelFade = 1;
    setTimeout(() => {
      state.scene = scene;
      state.pip.x = x;
      state.pip.targetX = null;
      state.pip.pending = null;
      state.hover = null;
      state.hintLevel = 0;
      playSound('travel');
    }, 180);
  },
  restart: () => { state = createGameState(); openingLine(); },
};

function openingLine() {
  say(state, 'Mrs Bee',
    'Morning, Pip! Three deliveries before lunch. Talk to me, seal the letter on my desk, then take the balloon lift to the farm!');
}

function allHotspots() {
  return [...hotspotsFor(state), ...travelTargets(state)];
}

function stagePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
    y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
  };
}

function inBox(p, b) {
  return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
}

function inventoryAt(p) {
  for (let i = 0; i < state.inventory.length; i++) {
    if (inBox(p, { x: slotX(i), y: SLOT_Y, w: SLOT, h: SLOT })) return state.inventory[i];
  }
  return null;
}

function onMove(event) {
  const p = stagePoint(event);
  const hot = p.y < SCENE_H ? hotspotAt(state, p.x, p.y) ||
    travelTargets(state).find((h) => inBox(p, h)) : null;
  state.hover = hot ? hot.id : null;
  state.hoverItem = inventoryAt(p);
  const choice = choiceBoxes(state).find((b) => inBox(p, b));
  state.hoverChoice = choice ? choice.index : null;
  canvas.style.cursor = hot || state.hoverItem || choice ? 'pointer' : 'default';
}

function walkThen(hotspot, action) {
  state.pip.targetX = hotspot.walkX;
  state.pip.facing = hotspot.walkX >= state.pip.x ? 1 : -1;
  state.pip.pending = action;
  if (Math.abs(hotspot.walkX - state.pip.x) < 14) {
    state.pip.pending = null;
    action();
  }
}

function onClick(event) {
  ensureAudio();
  const p = stagePoint(event);
  // dialogue choices first: they sit over the scene band edge
  const choice = choiceBoxes(state).find((b) => inBox(p, b));
  if (choice) {
    playSound('talk');
    state.dialogue = null;
    choice.run(state);
    return;
  }
  // click dialogue to finish the typewriter, then dismiss
  if (state.dialogue && p.y >= 612 && p.y < 716 && !state.dialogue.choices) {
    if (state.dialogue.shown < state.dialogue.text.length) {
      state.dialogue.shown = state.dialogue.text.length;
    } else state.dialogue = null;
    return;
  }
  const verbBox = VERB_BOXES.find((b) => inBox(p, b));
  if (verbBox) {
    state.verb = verbBox.id;
    state.selectedItem = null;
    playSound('pop');
    return;
  }
  if (inBox(p, HINT_BOX)) {
    say(state, 'Mrs Bee (hint)', hintFor(state));
    playSound('chime');
    return;
  }
  const itemId = inventoryAt(p);
  if (itemId) return clickInventoryItem(itemId);
  if (p.y >= SCENE_H) return;
  const bridgePath = travelTargets(state).find((h) => inBox(p, h));
  if (bridgePath) return walkThen(bridgePath, () => goToBridge(state, fx));
  const hot = hotspotAt(state, p.x, p.y);
  if (hot) {
    playSound('talk');
    return walkThen(hot, () => interact(state, hot, fx));
  }
  // empty sky or grass: just fly there
  state.pip.targetX = Math.max(90, Math.min(STAGE_W - 90, p.x));
  state.pip.facing = state.pip.targetX >= state.pip.x ? 1 : -1;
  state.pip.pending = null;
}

function clickInventoryItem(itemId) {
  if (state.selectedItem && state.selectedItem !== itemId) {
    const line = combineItems(state, state.selectedItem, itemId);
    state.selectedItem = null;
    playSound('pop');
    pipSays(state, line);
    return;
  }
  if (state.verb === 'look' && state.selectedItem !== itemId) {
    pipSays(state, ITEMS[itemId].look);
    state.selectedItem = itemId;
    return;
  }
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  playSound('pop');
}

function onKey(event) {
  const key = event.key.toLowerCase();
  ensureAudio();
  const verb = VERBS.find((v) => v.key === key);
  if (verb) { state.verb = verb.id; state.selectedItem = null; return; }
  if (key === 'h') { say(state, 'Mrs Bee (hint)', hintFor(state)); return; }
  if (['1', '2', '3'].includes(key)) {
    const box = choiceBoxes(state)[Number(key) - 1];
    if (box) { state.dialogue = null; box.run(state); }
    return;
  }
  if (key === 'arrowleft' || key === 'a') nudgeWalk(-1);
  if (key === 'arrowright' || key === 'd') nudgeWalk(1);
  if (key === 'escape') { state.selectedItem = null; state.dialogue = null; }
  if (key === ' ' && state.dialogue && !state.dialogue.choices) {
    event.preventDefault();
    state.dialogue.shown = state.dialogue.text.length;
  }
}

function nudgeWalk(dir) {
  state.pip.targetX = Math.max(90, Math.min(STAGE_W - 90, state.pip.x + dir * 190));
  state.pip.facing = dir;
  state.pip.pending = null;
}

function update(dt) {
  const pip = state.pip;
  if (pip.targetX !== null) {
    const dx = pip.targetX - pip.x;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      pip.x = pip.targetX;
      pip.targetX = null;
      const pending = pip.pending;
      pip.pending = null;
      if (pending) pending();
    } else {
      pip.x += Math.sign(dx) * step;
      pip.facing = Math.sign(dx);
    }
  }
  if (state.dialogue && state.dialogue.shown < state.dialogue.text.length) {
    state.dialogue.shown += (dt * 1000) / TYPE_MS_PER_CHAR;
  }
  if (travelFade > 0) travelFade = Math.max(0, travelFade - dt * 3.2);
}

function paintScene(t) {
  if (state.scene === 'office') paintOfficeScene(ctx, state, t);
  else if (state.scene === 'farm') paintFarmScene(ctx, state, t);
  else paintBridgeScene(ctx, state, t);
}

function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - lastMs) / 1000);
  lastMs = nowMs;
  update(dt);
  const t = nowMs / 1000;
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);
  paintScene(t);
  paintHud(ctx, state, t, allHotspots());
  if (travelFade > 0) {
    ctx.fillStyle = `rgba(255,248,231,${travelFade * 0.85})`;
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }
  requestAnimationFrame(frame);
}

// Boot: a ?shot= state for screenshots, otherwise the morning opening.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (!shot || !applyShotState(state, shot)) openingLine();
canvas.addEventListener('pointermove', onMove);
canvas.addEventListener('pointerdown', onClick);
window.addEventListener('keydown', onKey);
requestAnimationFrame(frame);
window.__shotReady = true;
