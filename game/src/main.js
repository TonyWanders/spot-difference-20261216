// Boot, HUD wiring, the frame loop and screenshot presets for Lantern Row.
import { LEVELS } from './scenes.js';
import { createGame, applyGuess, useHint, tick, remaining, starRating, formatClock } from './state.js';
import { drawPanel } from './render.js';
import { attachPanelInput, attachKeyboard } from './input.js';
import * as sound from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('panel-a');
const canvasB = $('panel-b');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

let game = createGame(0, 'classic');
let cursor = { x: 280, y: 200 };
let activePanel = 0;
let lastSecond = -1;
let overlayShownFor = '';

function startLevel(index, mode = game.mode) {
  game = createGame(index, mode);
  cursor = { x: 280, y: 200 };
  overlayShownFor = '';
  syncChips();
  refreshHud();
}

function syncChips() {
  document.querySelectorAll('[data-level]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.level) === game.levelIndex);
  });
  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === game.mode);
  });
}

function refreshHud() {
  const left = remaining(game);
  $('remain').textContent = String(left);
  $('scene-name').textContent = game.level.name;
  $('scene-sub').textContent = game.level.sub;
  $('clock').textContent = formatClock(game.timeLeft);
  $('score').textContent = String(game.score);
  $('combo').textContent = game.combo > 1
    ? `Combo x${game.combo} streak`
    : `Found ${game.found.size} of ${game.level.diffs.length}`;
  $('hints-left').textContent = String(game.hintsLeft);
  $('message').textContent = game.message;
  const frac = game.secondsTotal ? game.timeLeft / game.secondsTotal : 0;
  $('timer-bar').style.width = `${Math.max(0, Math.min(1, frac)) * 100}%`;
  document.querySelector('.timer-cell').classList.toggle(
    'danger', game.status === 'playing' && game.timeLeft <= 30,
  );
  $('pips').innerHTML = game.level.diffs
    .map((d) => `<i class="${game.found.has(d.id) ? 'done' : ''}"></i>`).join('');
  $('pause-btn').textContent = game.status === 'paused' ? 'Resume' : 'Pause';
  updateOverlay();
}

function updateOverlay() {
  const overlay = $('overlay');
  if (game.status === 'playing') { overlay.hidden = true; return; }
  const key = `${game.status}-${game.levelIndex}-${game.score}`;
  if (overlayShownFor === key) { overlay.hidden = false; return; }
  overlayShownFor = key;
  overlay.hidden = false;
  if (game.status === 'paused') {
    $('overlay-kicker').textContent = 'Paused';
    $('overlay-title').textContent = 'The lanterns wait';
    $('overlay-stars').textContent = '';
    $('overlay-text').textContent = `${remaining(game)} shifts still hide in ${game.level.name}.`;
    $('overlay-next').textContent = 'Keep hunting';
  } else if (game.status === 'won') {
    const stars = starRating(game);
    $('overlay-kicker').textContent = 'Scene complete';
    $('overlay-title').textContent = 'Every shift found';
    $('overlay-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('overlay-text').textContent =
      `Score ${game.score}. Time to spare ${formatClock(game.timeLeft)}. ` +
      `Mistakes ${game.mistakes}. Best streak ${game.bestCombo}.`;
    $('overlay-next').textContent = game.levelIndex < LEVELS.length - 1 ? 'Next scene' : 'Back to Lantern Row';
  } else {
    $('overlay-kicker').textContent = 'Time is up';
    $('overlay-title').textContent = 'The row goes dim';
    $('overlay-stars').textContent = '';
    $('overlay-text').textContent =
      `${remaining(game)} shifts stayed hidden in ${game.level.name}. Score ${game.score}. ` +
      'Try Calm pace, or spend a hint earlier.';
    $('overlay-next').textContent = 'Try this scene again';
  }
}

function guess(point, variant) {
  cursor = point; activePanel = variant;
  const result = applyGuess(game, point.x, point.y, performance.now());
  if (result.kind === 'found') {
    sound.playFind(game.combo);
    if (game.status === 'won') sound.playWin();
  } else if (result.kind === 'miss') {
    sound.playMiss();
    if (game.status === 'lost') sound.playLose();
  }
  refreshHud();
}

function hint() {
  const target = useHint(game, performance.now());
  if (target) sound.playHint();
  refreshHud();
}

function togglePause() {
  if (game.status === 'playing') game.status = 'paused';
  else if (game.status === 'paused') game.status = 'playing';
  else return;
  sound.playClick();
  refreshHud();
}

attachPanelInput(canvasA, 0, {
  onCursor: (p, v) => { cursor = p; activePanel = v; },
  onGuess: guess,
});
attachPanelInput(canvasB, 1, {
  onCursor: (p, v) => { cursor = p; activePanel = v; },
  onGuess: guess,
});
attachKeyboard({
  onMove: (dx, dy) => {
    cursor = {
      x: Math.min(560, Math.max(0, cursor.x + dx)),
      y: Math.min(400, Math.max(0, cursor.y + dy)),
    };
  },
  onConfirm: () => guess(cursor, activePanel),
  onHint: hint,
  onPause: togglePause,
  onMute: () => toggleSound(),
  onRestart: () => startLevel(game.levelIndex),
  onLevel: (i) => startLevel(i),
});

function toggleSound() {
  sound.setMuted(!sound.isMuted());
  $('sound-btn').textContent = sound.isMuted() ? 'Sound off' : 'Sound on';
  if (!sound.isMuted()) sound.playClick();
}

document.querySelectorAll('[data-level]').forEach((btn) => {
  btn.addEventListener('click', () => { sound.playClick(); startLevel(Number(btn.dataset.level)); });
});
document.querySelectorAll('[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => { sound.playClick(); startLevel(game.levelIndex, btn.dataset.mode); });
});
$('hint-btn').addEventListener('click', hint);
$('pause-btn').addEventListener('click', togglePause);
$('sound-btn').addEventListener('click', toggleSound);
$('restart-btn').addEventListener('click', () => startLevel(game.levelIndex));
$('overlay-again').addEventListener('click', () => startLevel(game.levelIndex));
$('overlay-next').addEventListener('click', () => {
  if (game.status === 'paused') { togglePause(); return; }
  if (game.status === 'won') startLevel((game.levelIndex + 1) % LEVELS.length);
  else startLevel(game.levelIndex);
});

// Screenshot presets: real game state, frozen clock, mid hunt.
function applyShotPreset(name) {
  const presets = {
    cover: { level: 0, found: ['moon', 'lantern', 'sign'], time: 74, score: 350, combo: 3, cursor: [162, 92] },
    harbour: { level: 1, found: ['cloud', 'emblem', 'buoy', 'crab'], time: 96, score: 475, combo: 2, cursor: [330, 76] },
    garden: { level: 2, found: ['owl', 'dome', 'lamp', 'flowers'], time: 121, score: 500, combo: 4, cursor: [478, 198], hint: 'telescope' },
    won: { level: 0, found: 'all', time: 38, score: 1240, combo: 7, cursor: [292, 150] },
  };
  const preset = presets[name];
  if (!preset) return false;
  game = createGame(preset.level, 'classic');
  const ids = preset.found === 'all' ? game.level.diffs.map((d) => d.id) : preset.found;
  ids.forEach((id) => game.found.add(id));
  game.timeLeft = preset.time;
  game.score = preset.score;
  game.combo = preset.combo;
  game.bestCombo = preset.combo;
  cursor = { x: preset.cursor[0], y: preset.cursor[1] };
  activePanel = 1;
  const last = game.level.diffs.find((d) => d.id === ids[ids.length - 1]);
  game.lastFind = { id: last.id, x: last.x, y: last.y, at: 900 };
  if (preset.hint) {
    game.hintTarget = game.level.diffs.find((d) => d.id === preset.hint);
    game.hintUntil = Number.MAX_SAFE_INTEGER;
    game.hintsLeft = 2;
    game.hintsUsed = 1;
    game.message = 'A lantern glow marks one spot for a moment. 7 to find.';
  } else if (preset.found === 'all') {
    game.status = 'won';
    game.message = 'Found: the cat lost its bow. That was the last one.';
  } else {
    game.message = `Found: ${last.label}. ${remaining(game)} to find.`;
  }
  syncChips();
  refreshHud();
  return true;
}

const frozen = shot ? applyShotPreset(shot) : false;
if (!frozen) { syncChips(); refreshHud(); }

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (!frozen) {
    const before = game.status;
    tick(game, dt);
    if (before === 'playing' && game.status === 'lost') sound.playLose();
    const second = Math.ceil(game.timeLeft);
    if (game.status === 'playing' && second <= 10 && second !== lastSecond && second > 0) {
      sound.playTick();
    }
    $('timer-bar').style.width = `${Math.max(0, game.timeLeft / game.secondsTotal) * 100}%`;
    const secondChanged = second !== lastSecond;
    lastSecond = second;
    if (secondChanged || before !== game.status) refreshHud();
  }
  const renderNow = frozen ? 1200 : now;
  drawPanel(canvasA, game, 0, cursor, activePanel, renderNow);
  drawPanel(canvasB, game, 1, cursor, activePanel, renderNow);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
