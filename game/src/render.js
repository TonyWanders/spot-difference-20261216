// Panel rendering: scene, found markers, hint glow, miss ripple, cursor.
import { W, H, circ, sparkle } from './art.js';

function foundMarker(c, diff, index, now, fresh) {
  const r = Math.max(23, diff.r * 0.8);
  const pulse = fresh ? 1 + Math.sin(now / 90) * 0.08 : 1;
  c.save();
  c.shadowColor = 'rgba(255,205,90,0.95)'; c.shadowBlur = 14;
  c.beginPath(); c.arc(diff.x, diff.y, r * pulse, 0, Math.PI * 2);
  c.strokeStyle = '#ffd166'; c.lineWidth = 4.5; c.stroke();
  c.shadowBlur = 0;
  c.beginPath(); c.arc(diff.x, diff.y, r * pulse + 4, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2; c.stroke();
  // Numbered badge so progress reads at a glance.
  const bx = diff.x + r * 0.78, by = diff.y - r * 0.78;
  circ(c, bx, by, 11, '#e5484d');
  c.beginPath(); c.arc(bx, by, 11, 0, Math.PI * 2);
  c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.stroke();
  c.fillStyle = '#fff'; c.font = '800 12px system-ui, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(String(index + 1), bx, by + 0.5);
  if (fresh) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + now / 300;
      sparkle(c, diff.x + Math.cos(a) * (r + 12), diff.y + Math.sin(a) * (r + 12), 6);
    }
  }
  c.restore();
}

function hintRing(c, diff, now) {
  const r = Math.max(30, diff.r) + Math.sin(now / 160) * 6;
  c.save();
  const g = c.createRadialGradient(diff.x, diff.y, 0, diff.x, diff.y, r + 22);
  g.addColorStop(0, 'rgba(255,225,150,0.34)');
  g.addColorStop(1, 'rgba(255,225,150,0)');
  c.fillStyle = g;
  c.beginPath(); c.arc(diff.x, diff.y, r + 22, 0, Math.PI * 2); c.fill();
  c.setLineDash([8, 7]); c.lineDashOffset = -now / 40;
  c.beginPath(); c.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  c.strokeStyle = '#ffe9a3'; c.lineWidth = 3.5; c.stroke();
  sparkle(c, diff.x, diff.y - r - 8, 8);
  c.restore();
}

function missMark(c, miss, now) {
  const age = now - miss.at;
  if (age < 0 || age > 700) return;
  const k = age / 700;
  c.save();
  c.globalAlpha = 1 - k;
  c.strokeStyle = '#ff5d5d'; c.lineWidth = 4; c.lineCap = 'round';
  const s = 11 + k * 5;
  c.beginPath();
  c.moveTo(miss.x - s, miss.y - s); c.lineTo(miss.x + s, miss.y + s);
  c.moveTo(miss.x + s, miss.y - s); c.lineTo(miss.x - s, miss.y + s);
  c.stroke();
  c.beginPath(); c.arc(miss.x, miss.y, 16 + k * 22, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,93,93,0.7)'; c.lineWidth = 2.5; c.stroke();
  c.restore();
}

function cursorMark(c, cursor, active) {
  if (!cursor) return;
  c.save();
  c.globalAlpha = active ? 1 : 0.45;
  c.strokeStyle = '#ffffff'; c.lineWidth = 2.4;
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 4;
  c.beginPath(); c.arc(cursor.x, cursor.y, 15, 0, Math.PI * 2); c.stroke();
  c.beginPath();
  c.moveTo(cursor.x - 22, cursor.y); c.lineTo(cursor.x - 8, cursor.y);
  c.moveTo(cursor.x + 8, cursor.y); c.lineTo(cursor.x + 22, cursor.y);
  c.moveTo(cursor.x, cursor.y - 22); c.lineTo(cursor.x, cursor.y - 8);
  c.moveTo(cursor.x, cursor.y + 8); c.lineTo(cursor.x, cursor.y + 22);
  c.stroke();
  circ(c, cursor.x, cursor.y, 2.4, '#ffd166');
  c.restore();
}

export function drawPanel(canvas, game, variant, cursor, activePanel, now) {
  const c = canvas.getContext('2d');
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  game.level.draw(c, variant);
  // Soft vignette so the picture feels framed, not flat.
  const vg = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,8,30,0.28)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);

  let n = 0;
  game.level.diffs.forEach((diff) => {
    if (!game.found.has(diff.id)) return;
    const fresh = game.lastFind && game.lastFind.id === diff.id && now - game.lastFind.at < 1400;
    foundMarker(c, diff, n, now, fresh);
    n += 1;
  });
  if (game.hintTarget && now < game.hintUntil) hintRing(c, game.hintTarget, now);
  if (game.lastMiss) missMark(c, game.lastMiss, now);
  if (game.status === 'playing') cursorMark(c, cursor, activePanel === variant);
}
