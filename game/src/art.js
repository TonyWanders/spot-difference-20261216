// Drawing primitives shared by every Lantern Row scene. Pure canvas, no assets.
export const W = 560;
export const H = 400;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}
export function skyGradient(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function starField(c, seed, count, maxY, alpha = 0.9) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * W, y = rnd() * maxY, r = 0.7 + rnd() * 1.6;
    c.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    circ(c, x, y, r, '#fff7d6');
  }
  c.globalAlpha = 1;
}
export function sparkle(c, x, y, r, col = '#ffe9a3') {
  c.save(); c.translate(x, y); c.fillStyle = col;
  c.beginPath();
  c.moveTo(0, -r); c.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
  c.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
  c.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
  c.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
  c.fill(); c.restore();
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,220,140,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function lantern(c, x, y, r, body, trim = '#7a2d1d') {
  glow(c, x, y, r * 2.5, 'rgba(255,190,90,0.34)');
  line(c, x, y - r - 16, x, y - r + 2, 'rgba(20,16,40,0.85)', 2);
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = 'rgba(90,30,20,0.45)'; c.lineWidth = 1.4;
  [-0.5, 0, 0.5].forEach((k) => {
    c.beginPath(); c.ellipse(x, y, Math.max(2, r * 0.82 * (1 - Math.abs(k))), r, 0, 0, Math.PI * 2); c.stroke();
  });
  rr(c, x - r * 0.42, y - r - 4, r * 0.84, 7, 3); c.fillStyle = trim; c.fill();
  rr(c, x - r * 0.42, y + r - 3, r * 0.84, 7, 3); c.fillStyle = trim; c.fill();
  line(c, x, y + r + 4, x, y + r + 14, '#e8b34b', 2.5);
  circ(c, x, y + r + 16, 3, '#e8b34b');
}
export function bunting(c, x1, y1, x2, y2, sag, cols, skipIndex = -1) {
  const n = 9;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.strokeStyle = 'rgba(24,20,48,0.8)'; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < n; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    poly(c, [[x - 11, y], [x + 11, y], [x, y + 22]], cols[i % cols.length]);
  }
}
export function stringLights(c, x1, y1, x2, y2, sag, count, seed) {
  const rnd = seeded(seed);
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.strokeStyle = 'rgba(20,18,44,0.75)'; c.lineWidth = 1.6; c.stroke();
  const cols = ['#ffd166', '#ff8fa3', '#8be0d4', '#fff3b0'];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const col = cols[Math.floor(rnd() * cols.length)];
    glow(c, x, y + 6, 13, 'rgba(255,205,110,0.30)');
    circ(c, x, y + 6, 3.6, col);
  }
}
export function windowPane(c, x, y, w, h, lit) {
  rr(c, x, y, w, h, 3); c.fillStyle = lit ? '#ffd98a' : '#2c3558'; c.fill();
  c.strokeStyle = 'rgba(16,14,36,0.7)'; c.lineWidth = 2; c.stroke();
  line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(16,14,36,0.55)', 1.6);
  line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(16,14,36,0.55)', 1.6);
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.1, 'rgba(255,205,110,0.22)');
}
export function cat(c, x, y, s, fur, bow) {
  ell(c, x, y, 20 * s, 13 * s, fur);                       // body
  circ(c, x + 16 * s, y - 13 * s, 11 * s, fur);             // head
  poly(c, [[x + 8 * s, y - 21 * s], [x + 11 * s, y - 31 * s], [x + 16 * s, y - 22 * s]], fur);
  poly(c, [[x + 18 * s, y - 22 * s], [x + 24 * s, y - 30 * s], [x + 25 * s, y - 19 * s]], fur);
  c.beginPath(); c.moveTo(x - 18 * s, y - 2 * s);
  c.quadraticCurveTo(x - 34 * s, y - 16 * s, x - 28 * s, y - 30 * s);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke();
  circ(c, x + 20 * s, y - 14 * s, 1.8 * s, '#1c1a2e');     // eye
  ell(c, x + 8 * s, y + 11 * s, 8 * s, 4 * s, fur);
  ell(c, x - 10 * s, y + 11 * s, 8 * s, 4 * s, fur);
  if (bow) {
    poly(c, [[x + 13 * s, y - 24 * s], [x + 4 * s, y - 30 * s], [x + 5 * s, y - 18 * s]], '#e5484d');
    poly(c, [[x + 13 * s, y - 24 * s], [x + 22 * s, y - 30 * s], [x + 21 * s, y - 18 * s]], '#e5484d');
    circ(c, x + 13 * s, y - 24 * s, 3 * s, '#b91c2e');
  }
}
export function barrel(c, x, y, s = 1) {
  rr(c, x - 15 * s, y - 30 * s, 30 * s, 34 * s, 7 * s);
  c.fillStyle = '#8a5a33'; c.fill();
  c.strokeStyle = 'rgba(60,35,16,0.8)'; c.lineWidth = 2; c.stroke();
  [-22, -8].forEach((dy) => line(c, x - 15 * s, y + dy * s, x + 15 * s, y + dy * s, '#5d3d20', 3 * s));
  ell(c, x, y - 30 * s, 15 * s, 5 * s, '#a9713f');
}
export function crate(c, x, y, s, col = '#9c6b3f') {
  rr(c, x, y, 44 * s, 36 * s, 3); c.fillStyle = col; c.fill();
  c.strokeStyle = 'rgba(70,44,20,0.85)'; c.lineWidth = 2.4; c.stroke();
  line(c, x, y, x + 44 * s, y + 36 * s, 'rgba(70,44,20,0.6)', 2);
  line(c, x + 44 * s, y, x, y + 36 * s, 'rgba(70,44,20,0.6)', 2);
}
export function flower(c, x, y, r, petal, centre = '#ffd166') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(c, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, petal);
  }
  circ(c, x, y, r * 0.5, centre);
}
export function leafyTree(c, x, y, s, greens = ['#2e6b4f', '#3a8563', '#256048']) {
  rr(c, x - 5 * s, y - 46 * s, 10 * s, 48 * s, 4 * s); c.fillStyle = '#5d4030'; c.fill();
  const blobs = [[0, -78, 34], [-26, -58, 25], [26, -58, 25], [-12, -92, 24], [14, -94, 22]];
  blobs.forEach(([dx, dy, r], i) => circ(c, x + dx * s, y + dy * s, r * s, greens[i % greens.length]));
}
export function gull(c, x, y, s, col = '#f4f1e6') {
  c.beginPath();
  c.moveTo(x - 14 * s, y);
  c.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  c.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 14 * s, y);
  c.strokeStyle = col; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
}
export function signBoard(c, x, y, w, h, text, bg, fg) {
  rr(c, x - w / 2, y - h / 2, w, h, 7); c.fillStyle = bg; c.fill();
  c.strokeStyle = 'rgba(40,24,10,0.8)'; c.lineWidth = 2.4; c.stroke();
  c.fillStyle = fg; c.font = `800 ${Math.round(h * 0.52)}px Georgia, serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x, y + 1);
}
