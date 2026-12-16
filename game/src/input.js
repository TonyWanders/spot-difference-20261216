// Mouse and keyboard input. Both panels accept guesses at the same spot.
import { W, H } from './art.js';

export function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.min(W, Math.max(0, ((event.clientX - rect.left) / rect.width) * W)),
    y: Math.min(H, Math.max(0, ((event.clientY - rect.top) / rect.height) * H)),
  };
}

export function attachPanelInput(canvas, variant, handlers) {
  canvas.addEventListener('pointermove', (event) => {
    handlers.onCursor(panelPoint(canvas, event), variant);
  });
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    handlers.onGuess(panelPoint(canvas, event), variant);
  });
}

export function attachKeyboard(handlers) {
  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 3 : 15;
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
      a: [-step, 0], d: [step, 0], w: [0, -step], s: [0, step],
    };
    if (moves[event.key]) {
      event.preventDefault();
      handlers.onMove(moves[event.key][0], moves[event.key][1]);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); handlers.onConfirm();
    } else if (event.key === 'h' || event.key === 'H') handlers.onHint();
    else if (event.key === 'p' || event.key === 'P') handlers.onPause();
    else if (event.key === 'm' || event.key === 'M') handlers.onMute();
    else if (event.key === 'r' || event.key === 'R') handlers.onRestart();
    else if (['1', '2', '3'].includes(event.key)) handlers.onLevel(Number(event.key) - 1);
  });
}
