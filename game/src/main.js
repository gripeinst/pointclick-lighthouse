// Boot, resize, input and the paint loop. The canvas is a fixed 1280x720
// painting, letterboxed into the window; pointer and keys speak the same
// logical coordinates, so a click always lands where the painting shows it.
import {
  VIEW,
  createGameState,
  hotspotAt,
  itemAt,
  interact,
  selectItem,
  resetGame,
} from './state.js';
import {
  buildRoom,
  buildVignette,
  paintBeam,
  paintDust,
  paintGrade,
  paintKeeperInto,
  paintWindowShafts,
  paintWindowWeather,
} from './scene.js';
import {
  drawBanner,
  drawDialogue,
  drawHandCursor,
  drawHint,
  drawHotspots,
  drawInventory,
  drawTitle,
} from './ui.js';
import { applyShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const SEED = Number(params.get('seed')) || 7;
const SHOT = params.get('shot');
const stage = document.getElementById('stage');
const ctx = stage.getContext('2d', { alpha: false });
const dpr = Math.min(2, window.devicePixelRatio || 1);

stage.width = VIEW.width * dpr;
stage.height = VIEW.height * dpr;
ctx.scale(dpr, dpr);

const state = createGameState();
if (SHOT) applyShot(state, SHOT);

let room = null;
let roomKey = '';
const vignette = buildVignette();
let started = performance.now();
let clock = 0;
let readyFrames = 0;
window.__shotReady = false;

// Exposed for play-testing with real browser input; the game never reads it.
window.__lastLight = {
  state,
  view: VIEW,
  hotspotAt: (x, y) => hotspotAt(state, x, y),
  itemAt: (x, y) => itemAt(state, x, y),
};

function fitStage() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  stage.style.width = `${Math.round(VIEW.width * scale)}px`;
  stage.style.height = `${Math.round(VIEW.height * scale)}px`;
}

function toWorld(event) {
  const rect = stage.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

function updatePointer() {
  const active = Boolean(state.hover || state.hoverItem) && !state.title;
  stage.style.cursor = active ? 'pointer' : 'default';
}

function dismissTitle() {
  if (!state.title) return false;
  state.title = false;
  state.dialogue = { speaker: 'KEEPER', text: "Three nights dark. The chest first, then the logbook." };
  state.hint = 'Click a glowing ring to look closer.';
  return true;
}

stage.addEventListener('pointermove', (event) => {
  if (state.title) {
    state.hover = null;
    state.hoverItem = null;
    updatePointer();
    return;
  }
  const p = toWorld(event);
  state.hover = hotspotAt(state, p.x, p.y);
  state.hoverItem = itemAt(p.x, p.y);
  updatePointer();
});

stage.addEventListener('pointerleave', () => {
  state.hover = null;
  state.hoverItem = null;
  updatePointer();
});

stage.addEventListener('pointerdown', (event) => {
  const p = toWorld(event);
  if (dismissTitle()) {
    // The click that lifts the title card also does what it points at.
    state.dialogue = { speaker: 'KEEPER', text: "Three nights dark. The chest first, then the logbook." };
    state.hint = 'Click a glowing ring to look closer.';
  }
  const item = itemAt(p.x, p.y);
  if (item) {
    selectItem(state, item);
    updatePointer();
    return;
  }
  const spot = hotspotAt(state, p.x, p.y);
  if (spot) {
    interact(state, spot);
    updatePointer();
    return;
  }
  // Clicking the empty room puts the object away.
  state.selected = null;
  updatePointer();
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'r') {
    resetGame(state);
    state.title = false;
    state.hint = 'Click a glowing ring to look closer.';
    return;
  }
  if (state.title) {
    state.title = false;
    return;
  }
  if (key === 'escape') state.selected = null;
  else if (key === '1') selectItem(state, 'oil');
  else if (key === '2') selectItem(state, 'match');
  updatePointer();
});

window.addEventListener('resize', fitStage);
fitStage();

function paint(t) {
  const key = `${state.chestOpen}|${state.lit}`;
  if (room === null || key !== roomKey) {
    room = buildRoom(state, SEED);
    roomKey = key;
  }

  ctx.drawImage(room, 0, 0);
  paintWindowWeather(ctx, t, SEED);
  paintWindowShafts(ctx, t);
  if (state.lit) paintBeam(ctx, t);
  paintKeeperInto(ctx, state, t);
  ctx.drawImage(vignette, 0, 0);
  paintGrade(ctx);
  paintDust(ctx, t, SEED);

  // On the title card the room is a backdrop, not a game board: no rings,
  // no pockets, no dialogue showing through the vignette.
  if (state.title) {
    drawTitle(ctx, state, t);
    return;
  }

  drawHotspots(ctx, state, t);
  drawHint(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state, t);
  drawBanner(ctx, state, t);
  drawTitle(ctx, state, t);
  if (state.selected) {
    const item = state.selected === 'oil' ? { x: 904, y: 620 } : { x: 1080, y: 620 };
    drawHandCursor(ctx, item.x - 4, item.y - 44, t);
  }
}

function loop(now) {
  // A staged screenshot is a still: a fixed moment, so its bytes are stable.
  clock = SHOT ? 0.55 : (now - started) / 1000;

  paint(clock);

  if (!state.lit) state.banner = 0;
  else if (state.banner < 1) state.banner = Math.min(1, state.banner + 0.035);

  readyFrames += 1;
  if (readyFrames === 3 && SHOT) {
    document.fonts.ready.then(() => {
      window.__shotReady = true;
    });
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
