// Pure game rules for Lantern Row. No DOM here, so the rules test in Node.
import { LEVELS } from './scenes.js';

export const MODES = {
  calm: { label: 'Calm', timeScale: 1.6, scoreScale: 1, mistakesCost: 0 },
  classic: { label: 'Classic', timeScale: 1, scoreScale: 1, mistakesCost: 5 },
  blitz: { label: 'Blitz', timeScale: 0.6, scoreScale: 2, mistakesCost: 8 },
};

export function createGame(levelIndex = 0, mode = 'classic') {
  const level = LEVELS[levelIndex];
  const seconds = Math.round(level.seconds * MODES[mode].timeScale);
  return {
    levelIndex, mode, level,
    found: new Set(), mistakes: 0, hintsLeft: 3, hintsUsed: 0,
    score: 0, combo: 0, bestCombo: 0,
    timeLeft: seconds, secondsTotal: seconds,
    status: 'playing', // playing | paused | won | lost
    lastFind: null, lastMiss: null, hintTarget: null, hintUntil: 0,
    message: 'Click a spot that differs between the two pictures.',
  };
}

export function remaining(game) {
  return game.level.diffs.length - game.found.size;
}

export function applyGuess(game, x, y, now = 0) {
  if (game.status !== 'playing') return { kind: 'ignored' };
  const hit = game.level.diffs.find(
    (d) => !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (hit) {
    game.found.add(hit.id);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = Math.round((100 + (game.combo - 1) * 25) * MODES[game.mode].scoreScale);
    game.score += gained;
    game.lastFind = { id: hit.id, x: hit.x, y: hit.y, at: now, gained };
    game.lastMiss = null;
    if (game.hintTarget && game.hintTarget.id === hit.id) game.hintTarget = null;
    const left = remaining(game);
    game.message = left
      ? `Found: ${hit.label}. ${left} to find.`
      : `Found: ${hit.label}. That was the last one.`;
    if (left === 0) {
      game.status = 'won';
      game.score += Math.round(game.timeLeft * 5 * MODES[game.mode].scoreScale);
    }
    return { kind: 'found', diff: hit, gained };
  }
  const already = game.level.diffs.find(
    (d) => game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (already) {
    game.message = 'That one is already circled. Keep hunting.';
    return { kind: 'already', diff: already };
  }
  game.mistakes += 1;
  game.combo = 0;
  const cost = MODES[game.mode].mistakesCost;
  game.timeLeft = Math.max(0, game.timeLeft - cost);
  game.lastMiss = { x, y, at: now };
  game.message = cost
    ? `No difference there. Minus ${cost} seconds.`
    : 'No difference there. Take your time.';
  if (game.timeLeft <= 0) game.status = 'lost';
  return { kind: 'miss', cost };
}

export function useHint(game, now = 0, pick = Math.random) {
  if (game.status !== 'playing') return null;
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left. Trust your eyes.';
    return null;
  }
  const open = game.level.diffs.filter((d) => !game.found.has(d.id));
  if (!open.length) return null;
  const target = open[Math.min(open.length - 1, Math.floor(pick() * open.length))];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.hintTarget = target;
  game.hintUntil = now + 2200;
  game.score = Math.max(0, game.score - 40);
  game.message = 'A lantern glow marks one spot for a moment.';
  return target;
}

export function tick(game, dtSeconds) {
  if (game.status !== 'playing') return game.status;
  game.timeLeft = Math.max(0, game.timeLeft - dtSeconds);
  if (game.timeLeft <= 0) {
    game.status = 'lost';
    game.message = 'Time is up. The lanterns dim, but the row is still there.';
  }
  return game.status;
}

export function starRating(game) {
  if (game.status !== 'won') return 0;
  let stars = 1;
  if (game.mistakes <= 3) stars += 1;
  if (game.hintsUsed === 0 && game.timeLeft > game.secondsTotal * 0.25) stars += 1;
  return stars;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
