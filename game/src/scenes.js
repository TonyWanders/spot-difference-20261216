// Three hand drawn scenes. Each takes variant 0 (left picture) or 1 (right
// picture); the right picture changes exactly the spots listed in diffs.
import {
  W, H, seeded, rr, circ, ell, poly, line, skyGradient, starField, sparkle,
  glow, lantern, bunting, stringLights, windowPane, cat, barrel, crate,
  flower, leafyTree, gull, signBoard,
} from './art.js';

function cobbles(c, seed, y0, col) {
  const rnd = seeded(seed);
  c.strokeStyle = col; c.lineWidth = 1.6;
  for (let row = 0; row < 5; row++) {
    const y = y0 + row * 16;
    for (let i = 0; i < 12; i++) {
      const x = 20 + i * 46 + (row % 2) * 20 + rnd() * 8;
      c.beginPath(); c.ellipse(x, y, 20, 6.5, 0, 0.15, Math.PI - 0.15); c.stroke();
    }
  }
}
function stall(c, x, y, w, awningA, awningB, goods) {
  rr(c, x, y + 46, w, 92, 4); c.fillStyle = '#4a2f3f'; c.fill();
  rr(c, x - 6, y + 40, w + 12, 12, 4); c.fillStyle = '#7a4a2b'; c.fill();
  for (let i = 0; i < 6; i++) {
    const sx = x - 8 + i * ((w + 16) / 6);
    poly(c, [[sx, y], [sx + (w + 16) / 6, y], [sx + (w + 16) / 6 - 4, y + 34], [sx + 4, y + 34]],
      i % 2 ? awningB : awningA);
  }
  goods.forEach(([gx, gy, col], i) => {
    if (i % 3 === 2) flower(c, x + gx, y + gy + 14, 8, col);
    else circ(c, x + gx, y + gy + 14, 9, col);
  });
  // Shelf of jars and bottles inside the stall.
  rr(c, x + 12, y + 84, w - 24, 6, 3); c.fillStyle = '#7a4a2b'; c.fill();
  for (let i = 0; i < 5; i++) {
    const jx = x + 24 + i * ((w - 48) / 4);
    rr(c, jx - 7, y + 62, 14, 22, 4);
    c.fillStyle = ['#ffd166', '#8be0d4', '#ff8fa3', '#c3a6ff', '#ffb703'][i]; c.fill();
    rr(c, jx - 4, y + 56, 8, 7, 2); c.fillStyle = '#5d3d20'; c.fill();
  }
  for (let i = 0; i < 4; i++) {
    const jx = x + 34 + i * ((w - 68) / 3);
    rr(c, jx - 8, y + 104, 16, 20, 4);
    c.fillStyle = ['#e8dcc4', '#a8c0cc', '#f2c9a0', '#d9c7e7'][i]; c.fill();
  }
  line(c, x + 6, y + 34, x + 6, y + 46, '#2c1c28', 5);
  line(c, x + w - 6, y + 34, x + w - 6, y + 46, '#2c1c28', 5);
}

export function drawLanternRow(c, v) {
  const B = v === 1;
  skyGradient(c, [[0, '#171a3d'], [0.55, '#2c2a5e'], [1, '#4b3566']]);
  starField(c, 41, 90, 150);
  // Moon: crescent on the left, full on the right.
  glow(c, 478, 54, 62, 'rgba(255,240,190,0.35)');
  circ(c, 478, 54, 27, '#f7e8b8');
  if (!B) circ(c, 464, 46, 24, '#1d1f47');
  else { circ(c, 468, 46, 5, '#e3d09a'); circ(c, 488, 64, 4, '#e3d09a'); }
  // Rooftops and lit windows.
  const roofs = [[-10, 150, 130], [105, 128, 120], [215, 146, 130], [335, 122, 115], [440, 142, 130]];
  roofs.forEach(([x, y, w], i) => {
    c.fillStyle = i % 2 ? '#23204a' : '#2a2654'; c.fillRect(x, y, w, 190);
    poly(c, [[x - 6, y], [x + w / 2, y - 30], [x + w + 6, y]], '#191736');
    for (let r2 = 0; r2 < 2; r2++) for (let col = 0; col < 3; col++) {
      if ((i * 7 + r2 * 3 + col) % 4 !== 0) windowPane(c, x + 16 + col * (w / 3), y + 18 + r2 * 42, 20, 26, (i + col + r2) % 3 !== 0);
    }
  });
  bunting(c, 16, 58, 308, 44, 26, ['#ff8fa3', '#ffd166', '#8be0d4', '#c3a6ff'], B ? 4 : -1);
  stringLights(c, 250, 96, 548, 78, 22, 11, 7);
  stringLights(c, 8, 118, 250, 104, 20, 10, 13);
  // Street.
  poly(c, [[120, 400], [205, 268], [360, 268], [455, 400]], '#3d3159');
  c.fillStyle = '#332a4e'; c.fillRect(0, 330, W, 70);
  poly(c, [[120, 400], [205, 268], [360, 268], [455, 400]], '#443864');
  cobbles(c, 9, 300, 'rgba(190,170,230,0.20)');
  ell(c, 292, 372, 62, 10, 'rgba(255,205,130,0.20)');
  ell(c, 292, 372, 38, 6, 'rgba(255,225,170,0.28)');
  // Stalls. The right awning changes colour family.
  stall(c, 22, 222, 150, '#e5484d', '#ffe8d6',
    [[28, 30, '#ffb703'], [56, 28, '#ff8fa3'], [86, 30, '#8be0d4'], [116, 28, '#ffd166'], [42, 14, '#ff8fa3'], [100, 14, '#ffb703']]);
  stall(c, 392, 222, 148, B ? '#7b5ea7' : '#ff7f51', '#fff1dd',
    [[26, 30, '#ffd166'], [54, 28, '#8be0d4'], [84, 30, '#ff8fa3'], [114, 28, '#ffb703'], [40, 14, '#8be0d4'], [98, 14, '#ff8fa3']]);
  signBoard(c, 292, 150, 92, 40, B ? 'PEA' : 'TEA', '#f4d58d', '#5b3416');
  line(c, 262, 128, 262, 112, '#191736', 4); line(c, 322, 128, 322, 112, '#191736', 4);
  // Lanterns. The big one at left changes colour.
  lantern(c, 84, 168, 27, B ? '#2ec4b6' : '#e5484d');
  lantern(c, 186, 196, 19, '#ffb703');
  lantern(c, 386, 186, 18, '#ff8fa3');
  lantern(c, 508, 158, 20, '#ffb703');
  lantern(c, 292, 216, 15, '#ff8fa3');
  // Barrels at lower left: the middle one vanishes.
  barrel(c, 36, 382); if (!B) barrel(c, 68, 386); barrel(c, 100, 382);
  crate(c, 448, 356, 1); crate(c, 496, 362, 0.85, '#8a5a33');
  // Cat on a crate, bow or no bow.
  crate(c, 224, 352, 1.15);
  cat(c, 248, 338, 1.05, '#f2a65a', !B);
  // Strollers and plants.
  [[168, 318, '#8be0d4'], [352, 306, '#ffd166']].forEach(([x, y, col]) => {
    line(c, x - 4, y + 18, x - 8, y + 40, '#2c2a4e', 6);
    line(c, x + 5, y + 18, x + 10, y + 40, '#2c2a4e', 6);
    poly(c, [[x - 12, y + 22], [x - 7, y - 22], [x + 8, y - 22], [x + 13, y + 22]], col);
    line(c, x - 8, y - 12, x - 18, y + 6, col, 6);
    line(c, x + 9, y - 12, x + 18, y + 4, col, 6);
    circ(c, x, y - 33, 9.5, '#f2c9a0');
    c.beginPath(); c.arc(x, y - 36, 10, Math.PI, 0); c.fillStyle = '#3a2a4e'; c.fill();
    rr(c, x - 9, y - 26, 19, 6, 3); c.fillStyle = '#e5484d'; c.fill();
  });
  [196, 330, 372].forEach((x, i) => {
    rr(c, x, 366, 26, 22, 4); c.fillStyle = '#a34a2e'; c.fill();
    for (let k = 0; k < 5; k++) flower(c, x + 4 + k * 5, 362 - (k % 2) * 6, 5, ['#ff8fa3', '#ffd166', '#c3a6ff'][i]);
  });
  sparkle(c, 140, 84, 7); sparkle(c, 420, 44, 6); sparkle(c, 330, 250, 5, '#ffd9ec');
}

function boat(c, x, y, s, hull, sailCol) {
  poly(c, [[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 22 * s], [x - 36 * s, y + 22 * s]], hull);
  line(c, x, y, x, y - 108 * s, '#5d4030', 4 * s);
  poly(c, [[x + 4 * s, y - 104 * s], [x + 4 * s, y - 8 * s], [x + 46 * s, y - 8 * s]], sailCol);
  poly(c, [[x - 4 * s, y - 96 * s], [x - 4 * s, y - 8 * s], [x - 38 * s, y - 8 * s]], '#fff6e3');
}
export function drawHarbour(c, v) {
  const B = v === 1;
  skyGradient(c, [[0, '#8ec9e8'], [0.45, '#f7d9a8'], [0.62, '#f9c784'], [1, '#f7a072']]);
  glow(c, 104, 82, 78, 'rgba(255,220,140,0.55)');
  circ(c, 104, 82, 30, '#ffe3a3');
  // Cloud that drifts away.
  if (!B) {
    ell(c, 152, 64, 42, 16, 'rgba(255,251,240,0.95)');
    ell(c, 128, 72, 30, 13, 'rgba(255,251,240,0.95)');
    ell(c, 178, 72, 28, 12, 'rgba(255,251,240,0.95)');
  }
  ell(c, 420, 52, 46, 15, 'rgba(255,251,240,0.8)');
  ell(c, 452, 60, 30, 12, 'rgba(255,251,240,0.8)');
  gull(c, 282, 58, 1, '#37506b');
  if (!B) gull(c, 330, 76, 1.15, '#37506b');
  gull(c, 376, 52, 0.9, '#37506b');
  // Sea.
  const sea = c.createLinearGradient(0, 208, 0, H);
  sea.addColorStop(0, '#3d8fa8'); sea.addColorStop(1, '#1f5f7a');
  c.fillStyle = sea; c.fillRect(0, 208, W, H - 208);
  const rnd = seeded(23);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    const x = rnd() * W, y = 222 + rnd() * 150, w = 14 + rnd() * 30;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke();
  }
  ell(c, 104, 286, 26, 90, 'rgba(255,214,140,0.20)');
  // Distant headland and small boats.
  poly(c, [[0, 208], [90, 168], [190, 208]], '#5b7f95');
  boat(c, 150, 238, 0.55, '#7a4a2b', '#ffd9a0');
  boat(c, 392, 228, 0.45, '#31556e', '#ffe8d6');
  // Hero boat: flag colour and sail emblem change.
  boat(c, 262, 262, 1.05, '#b84a39', '#fff3d6');
  poly(c, [[262, 150], [262, 166], [288, 158]], B ? '#2ec4b6' : '#e5484d');
  if (B) { circ(c, 282, 222, 13, '#e88ca0'); circ(c, 282, 222, 6, '#fff3d6'); }
  else sparkle(c, 282, 222, 16, '#e8a13a');
  ell(c, 262, 292, 66, 8, 'rgba(255,255,255,0.25)');
  // Harbour house, one window lit or dark.
  rr(c, 34, 214, 104, 84, 4); c.fillStyle = '#f2e3c9'; c.fill();
  poly(c, [[26, 216], [86, 178], [146, 216]], '#a34a2e');
  windowPane(c, 52, 232, 24, 30, true);
  windowPane(c, 94, 232, 24, 30, !B);
  rr(c, 74, 266, 24, 32, 8); c.fillStyle = '#6b4226'; c.fill();
  [46, 86, 126].forEach((x) => { c.fillStyle = '#6b4a2f'; c.fillRect(x, 296, 8, 36); });
  // Lighthouse, middle band changes colour.
  poly(c, [[452, 318], [466, 150], [494, 150], [508, 318]], '#f7f1e3');
  c.save();
  c.beginPath(); c.moveTo(452, 318); c.lineTo(466, 150); c.lineTo(494, 150); c.lineTo(508, 318); c.closePath(); c.clip();
  c.fillStyle = '#e5484d'; c.fillRect(448, 196, 66, 30);
  c.fillStyle = B ? '#2a9d8f' : '#e5484d'; c.fillRect(448, 252, 66, 30);
  c.restore();
  rr(c, 462, 126, 36, 26, 4); c.fillStyle = '#ffd98a'; c.fill();
  c.strokeStyle = '#37506b'; c.lineWidth = 3; c.strokeRect(462, 126, 36, 26);
  poly(c, [[456, 128], [480, 104], [504, 128]], '#37506b');
  glow(c, 480, 139, 44, 'rgba(255,220,140,0.4)');
  // Pier, crates, buoy, crab.
  c.fillStyle = '#7a5a3d'; c.fillRect(0, 330, W, 16);
  for (let x = 8; x < W; x += 44) c.fillRect(x, 330, 7, 46);
  c.fillStyle = '#8a6a48'; c.fillRect(0, 326, W, 8);
  // Buoy in the water changes colours.
  ell(c, 168, 322, 20, 7, 'rgba(255,255,255,0.3)');
  poly(c, [[154, 322], [168, 292], [182, 322]], B ? '#f4c542' : '#e5484d');
  rr(c, 158, 306, 20, 7, 2); c.fillStyle = B ? '#2b2b3a' : '#ffffff'; c.fill();
  circ(c, 168, 290, 5, '#ffd166');
  crate(c, 430, 288, 0.95);
  // Crate mark: anchor or fish.
  if (B) {
    ell(c, 451, 306, 13, 7, '#37506b');
    poly(c, [[462, 306], [472, 298], [472, 314]], '#37506b');
    circ(c, 444, 304, 2, '#fff');
  } else {
    line(c, 451, 294, 451, 318, '#37506b', 3.4);
    line(c, 440, 300, 462, 300, '#37506b', 3.4);
    c.beginPath(); c.arc(451, 310, 10, 0.25, Math.PI - 0.25);
    c.strokeStyle = '#37506b'; c.lineWidth = 3.4; c.stroke();
    circ(c, 451, 292, 4, '#37506b');
  }
  barrel(c, 510, 322, 0.9);
  if (!B) { // crab on the pier
    ell(c, 356, 356, 15, 9, '#e2603f');
    circ(c, 340, 346, 7, '#e2603f'); circ(c, 372, 346, 7, '#e2603f');
    circ(c, 351, 349, 2.2, '#2b2b3a'); circ(c, 361, 349, 2.2, '#2b2b3a');
    [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) line(c, 356 + s * 13, 358 + i * 3, 356 + s * (24 + i * 3), 366 + i * 3, '#c24e32', 2.4); });
  }
  // Rope coil and gull on a post.
  c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
  [16, 11, 6].forEach((r) => { c.beginPath(); c.ellipse(250, 356, r + 6, r * 0.55, 0, 0, Math.PI * 2); c.stroke(); });
  c.fillStyle = '#6b4a2f'; c.fillRect(92, 316, 8, 20);
  ell(c, 96, 312, 12, 8, '#f4f1e6'); circ(c, 106, 304, 6, '#f4f1e6');
  poly(c, [[111, 304], [120, 307], [111, 309]], '#f4a259');
  circ(c, 107, 303, 1.6, '#2b2b3a');
}

export function drawObservatory(c, v) {
  const B = v === 1;
  skyGradient(c, [[0, '#1d2148'], [0.6, '#4a3a6e'], [1, '#7a4a6e']]);
  starField(c, 97, 110, 190);
  // Constellation with one star missing.
  const con = [[70, 46], [104, 66], [120, 42], [152, 70], [186, 54]];
  c.strokeStyle = 'rgba(255,240,200,0.55)'; c.lineWidth = 1.6;
  c.beginPath(); con.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  con.forEach(([x, y], i) => { if (!(B && i === 2)) sparkle(c, x, y, i === 2 ? 10 : 7); });
  glow(c, 508, 48, 48, 'rgba(255,240,190,0.3)');
  circ(c, 508, 48, 19, '#f7e8b8'); circ(c, 498, 42, 16, '#232452');
  // Hills and lawn.
  poly(c, [[0, 250], [150, 196], [330, 244], [470, 200], [560, 240], [560, 400], [0, 400]], '#2c4a3e');
  poly(c, [[0, 300], [560, 282], [560, 400], [0, 400]], '#35604a');
  const rnd = seeded(55);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W, y = 300 + rnd() * 94;
    flower(c, x, y, 3.4, ['#ff8fa3', '#ffd166', '#c3a6ff', '#ffffff'][i % 4]);
  }
  // Observatory tower and dome. The dome slit opens or closes.
  rr(c, 158, 196, 118, 118, 6); c.fillStyle = '#e8dcc4'; c.fill();
  c.strokeStyle = 'rgba(90,70,50,0.5)'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < 4; i++) line(c, 160, 226 + i * 24, 274, 226 + i * 24, 'rgba(160,135,100,0.55)', 2);
  c.beginPath(); c.arc(217, 198, 66, Math.PI, 0); c.closePath();
  c.fillStyle = '#5b7f95'; c.fill();
  c.strokeStyle = 'rgba(30,50,70,0.7)'; c.lineWidth = 2.4; c.stroke();
  [-40, -14, 14, 40].forEach((dx) => {
    c.beginPath(); c.moveTo(217 + dx, 198);
    c.quadraticCurveTo(217 + dx * 0.6, 150, 217, 134);
    c.strokeStyle = 'rgba(30,50,70,0.4)'; c.lineWidth = 1.8; c.stroke();
  });
  if (!B) { rr(c, 206, 132, 22, 66, 9); c.fillStyle = '#14162e'; c.fill(); }
  circ(c, 217, 128, 6, '#ffd166');
  windowPane(c, 176, 232, 26, 34, true);
  windowPane(c, 232, 232, 26, 34, true);
  rr(c, 204, 272, 28, 42, 12); c.fillStyle = '#6b4226'; c.fill();
  circ(c, 226, 294, 3, '#ffd166');
  // Tree with an owl whose eyes open or close.
  leafyTree(c, 74, 300, 1.25);
  ell(c, 74, 168, 17, 21, '#8a6a48');
  ell(c, 74, 176, 11, 13, '#e8dcc4');
  poly(c, [[60, 152], [64, 140], [70, 152]], '#8a6a48');
  poly(c, [[78, 152], [84, 140], [88, 152]], '#8a6a48');
  if (B) {
    line(c, 62, 164, 70, 164, '#2b2b3a', 2.6);
    line(c, 78, 164, 86, 164, '#2b2b3a', 2.6);
  } else {
    circ(c, 66, 164, 5, '#ffd166'); circ(c, 82, 164, 5, '#ffd166');
    circ(c, 66, 164, 2.4, '#2b2b3a'); circ(c, 82, 164, 2.4, '#2b2b3a');
  }
  poly(c, [[70, 171], [78, 171], [74, 177]], '#f4a259');
  line(c, 44, 190, 106, 190, '#5d4030', 6);
  // Signpost arrow flips direction.
  rr(c, 92, 272, 7, 62, 3); c.fillStyle = '#6b4226'; c.fill();
  if (B) poly(c, [[62, 280], [128, 280], [128, 300], [62, 300], [48, 290]], '#a9713f');
  else poly(c, [[62, 280], [128, 280], [142, 290], [128, 300], [62, 300]], '#a9713f');
  c.fillStyle = '#fff3d6'; c.font = '800 13px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('STARS', 95, 291);
  // Flower bed that changes colour.
  ell(c, 140, 356, 58, 20, '#2a4a38');
  const bed = seeded(31);
  for (let i = 0; i < 14; i++) {
    const x = 96 + bed() * 88, y = 342 + bed() * 24;
    flower(c, x, y, 7, B ? '#ffffff' : '#ff8fa3', B ? '#ffd166' : '#fff3b0');
  }
  // Path and fountain. The jet rises high or low.
  poly(c, [[238, 400], [268, 318], [306, 318], [348, 400]], '#c9b18c');
  ell(c, 292, 336, 58, 17, '#8fa8b8');
  ell(c, 292, 332, 50, 13, '#7fd4e8');
  rr(c, 284, 300, 16, 32, 5); c.fillStyle = '#8fa8b8'; c.fill();
  ell(c, 292, 300, 22, 7, '#a8c0cc');
  const jetTop = B ? 282 : 252;
  c.strokeStyle = 'rgba(180,235,255,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
  [-26, -12, 0, 12, 26].forEach((dx) => {
    c.beginPath(); c.moveTo(292, 298);
    c.quadraticCurveTo(292 + dx * 0.4, jetTop, 292 + dx * 1.7, 330); c.stroke();
  });
  sparkle(c, 292, jetTop + 6, 7, '#dff6ff');
  // Frog by the fountain.
  if (!B) {
    ell(c, 368, 362, 15, 10, '#5aa469');
    circ(c, 360, 352, 5, '#5aa469'); circ(c, 374, 352, 5, '#5aa469');
    circ(c, 360, 352, 2, '#1c2b1c'); circ(c, 374, 352, 2, '#1c2b1c');
    c.beginPath(); c.arc(367, 360, 7, 0.3, Math.PI - 0.3);
    c.strokeStyle = '#2c5a38'; c.lineWidth = 2; c.stroke();
  }
  // Path lamp, lit or dark.
  line(c, 330, 356, 330, 306, '#2b2b3a', 5);
  if (!B) glow(c, 330, 296, 40, 'rgba(255,215,140,0.5)');
  circ(c, 330, 296, 11, B ? '#4a4a66' : '#ffd98a');
  c.strokeStyle = '#2b2b3a'; c.lineWidth = 2.6;
  c.beginPath(); c.arc(330, 296, 11, 0, Math.PI * 2); c.stroke();
  poly(c, [[314, 288], [330, 276], [346, 288]], '#2b2b3a');
  // Telescope terrace. The tube tilts at a new angle.
  rr(c, 392, 252, 150, 14, 4); c.fillStyle = '#6b5a7a'; c.fill();
  rr(c, 404, 266, 12, 52, 3); c.fillStyle = '#54466a'; c.fill();
  rr(c, 516, 266, 12, 52, 3); c.fillStyle = '#54466a'; c.fill();
  const tilt = B ? -0.32 : -0.72;
  c.save(); c.translate(452, 226); c.rotate(tilt);
  rr(c, -14, -13, 96, 26, 12); c.fillStyle = '#c9a86a'; c.fill();
  c.strokeStyle = 'rgba(90,64,30,0.8)'; c.lineWidth = 2.4; c.stroke();
  rr(c, 66, -15, 18, 30, 6); c.fillStyle = '#8a6a3d'; c.fill();
  circ(c, 84, 0, 9, '#bfe8ff');
  rr(c, -30, -6, 18, 12, 5); c.fillStyle = '#5d4030'; c.fill();
  c.restore();
  line(c, 452, 232, 428, 254, '#3a3348', 6);
  line(c, 452, 232, 478, 254, '#3a3348', 6);
  circ(c, 452, 230, 8, '#3a3348');
  // Hedge arch with berries, and a watering can.
  ell(c, 492, 330, 56, 44, '#1f5240');
  ell(c, 462, 348, 34, 30, '#27624c');
  ell(c, 522, 348, 34, 30, '#1a4636');
  c.strokeStyle = 'rgba(160,230,190,0.35)'; c.lineWidth = 2.4;
  c.beginPath(); c.ellipse(492, 330, 56, 44, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  if (!B) {
    const berries = seeded(71);
    for (let i = 0; i < 16; i++) circ(c, 452 + berries() * 82, 300 + berries() * 56, 3.6, '#e5484d');
  }
  const canCol = B ? '#ff7f51' : '#2a9d8f';
  poly(c, [[464, 366], [438, 350], [444, 341], [466, 355]], canCol);
  ell(c, 441, 345, 7, 5, canCol, -0.6);
  rr(c, 462, 352, 36, 28, 7); c.fillStyle = canCol; c.fill();
  c.strokeStyle = 'rgba(40,30,20,0.45)'; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.arc(480, 352, 13, Math.PI, 0);
  c.strokeStyle = B ? '#d95f38' : '#1f7a6e'; c.lineWidth = 5; c.stroke();
  circ(c, 480, 366, 5, 'rgba(255,255,255,0.55)');
  // Fireflies.
  const flies = seeded(13);
  for (let i = 0; i < 16; i++) {
    const x = 20 + flies() * 520, y = 220 + flies() * 150;
    glow(c, x, y, 9, 'rgba(255,240,160,0.35)');
    circ(c, x, y, 2, '#fff3a3');
  }
}

export const LEVELS = [
  {
    name: 'Lantern Row', sub: 'Festival night on the old street',
    seconds: 120, draw: drawLanternRow,
    diffs: [
      { id: 'moon', x: 478, y: 54, r: 34, label: 'the moon changed shape' },
      { id: 'lantern', x: 84, y: 168, r: 34, label: 'the big lantern changed colour' },
      { id: 'bunting', x: 162, y: 92, r: 27, label: 'a bunting flag is missing' },
      { id: 'sign', x: 292, y: 150, r: 34, label: 'the tea sign now says pea' },
      { id: 'awning', x: 466, y: 240, r: 38, label: 'the stall awning changed colour' },
      { id: 'barrel', x: 68, y: 366, r: 30, label: 'a barrel is missing' },
      { id: 'bow', x: 262, y: 314, r: 30, label: 'the cat lost its bow' },
    ],
  },
  {
    name: 'Tidepool Harbour', sub: 'First light, boats waking up',
    seconds: 150, draw: drawHarbour,
    diffs: [
      { id: 'cloud', x: 152, y: 66, r: 38, label: 'a cloud drifted away' },
      { id: 'gull', x: 330, y: 76, r: 26, label: 'a gull flew off' },
      { id: 'flag', x: 275, y: 158, r: 24, label: 'the boat flag changed colour' },
      { id: 'emblem', x: 282, y: 222, r: 27, label: 'the sail mark changed' },
      { id: 'window', x: 106, y: 247, r: 27, label: 'a harbour window went dark' },
      { id: 'lighthouse', x: 480, y: 267, r: 34, label: 'a lighthouse band changed colour' },
      { id: 'buoy', x: 168, y: 308, r: 28, label: 'the buoy changed colours' },
      { id: 'crate', x: 451, y: 306, r: 28, label: 'the crate mark changed' },
      { id: 'crab', x: 356, y: 356, r: 30, label: 'the crab scuttled away' },
    ],
  },
  {
    name: 'Observatory Garden', sub: 'Dusk among the telescopes',
    seconds: 180, draw: drawObservatory,
    diffs: [
      { id: 'star', x: 120, y: 42, r: 26, label: 'a constellation star went out' },
      { id: 'owl', x: 74, y: 166, r: 30, label: 'the owl closed its eyes' },
      { id: 'dome', x: 217, y: 164, r: 36, label: 'the dome slit closed' },
      { id: 'telescope', x: 478, y: 198, r: 40, label: 'the telescope tilted' },
      { id: 'sign', x: 95, y: 290, r: 34, label: 'the sign arrow flipped' },
      { id: 'fountain', x: 292, y: 276, r: 38, label: 'the fountain jet sank' },
      { id: 'lamp', x: 330, y: 296, r: 27, label: 'the path lamp went out' },
      { id: 'flowers', x: 140, y: 354, r: 40, label: 'the flower bed changed colour' },
      { id: 'frog', x: 368, y: 358, r: 27, label: 'the frog hopped away' },
      { id: 'berries', x: 492, y: 326, r: 40, label: 'the hedge berries vanished' },
      { id: 'can', x: 472, y: 362, r: 32, label: 'the watering can changed colour' },
    ],
  },
];
