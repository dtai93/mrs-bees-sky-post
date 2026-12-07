// paint.js — shared storybook painting helpers: sky, sun, clouds, islands.
// Thick warm outlines and flat saturated colour, readable at thumbnail size.
import { PALETTE, SCENE_H, STAGE_W } from './config.js';
import { roundRect } from './inventory.js';

export function outline(ctx, width = 5) {
  ctx.lineWidth = width;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
}

export function paintSky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, SCENE_H);
  paintSun(ctx, 1135, 105, t);
  paintCloud(ctx, 180 + Math.sin(t * 0.12) * 14, 92, 1.0);
  paintCloud(ctx, 560 + Math.sin(t * 0.09 + 2) * 18, 64, 0.75);
  paintCloud(ctx, 880 + Math.sin(t * 0.1 + 4) * 12, 150, 0.6);
  paintBirds(ctx, t);
}

export function paintSun(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 0.25) * 0.04);
  ctx.fillStyle = PALETTE.sun;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(52, -11); ctx.lineTo(88, 0); ctx.lineTo(52, 11);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.sun; ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.sunCore; ctx.fill();
  // a cheerful face: the sun is on the postal route too
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath(); ctx.arc(-14, -6, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(14, -6, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 4, 15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,140,140,0.65)';
  ctx.beginPath(); ctx.arc(-26, 8, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(26, 8, 8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintCloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.cloud;
  const puffs = [[-70, 14, 42], [-34, -8, 52], [14, -16, 58], [58, 2, 46], [88, 18, 34], [0, 20, 50]];
  for (const [px, py, r] of puffs) {
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = PALETTE.cloudShade;
  ctx.beginPath(); ctx.ellipse(4, 34, 96, 20, 0, 0, Math.PI); ctx.fill();
  ctx.restore();
}

export function paintBirds(ctx, t) {
  ctx.strokeStyle = PALETTE.tealDark;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  const birds = [[330, 150], [390, 128], [760, 105]];
  for (let i = 0; i < birds.length; i++) {
    const [bx, by] = birds[i];
    const flap = Math.sin(t * 6 + i * 2) * 5;
    const x = bx + Math.sin(t * 0.3 + i) * 10;
    ctx.beginPath();
    ctx.moveTo(x - 15, by + flap);
    ctx.quadraticCurveTo(x - 5, by - 7, x, by);
    ctx.quadraticCurveTo(x + 5, by - 7, x + 15, by + flap);
    ctx.stroke();
  }
}

// A floating grass island: scalloped cloud rim, green top, earthy underside.
export function paintIsland(ctx, x, y, w) {
  ctx.save();
  ctx.translate(x, y);
  // underside cone of earth and cloud
  ctx.fillStyle = '#c98d5e';
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 30, 26);
  ctx.quadraticCurveTo(0, 150, w / 2 - 30, 26);
  ctx.closePath(); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = '#a9713f';
  for (const [px, py, r] of [[-w / 4, 62, 17], [w / 6, 84, 13], [w / 3.4, 48, 11]]) {
    ctx.beginPath(); ctx.ellipse(px, py, r, r * 0.62, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  // scalloped cloud rim (behind grass)
  ctx.fillStyle = PALETTE.cloud;
  const n0 = Math.max(6, Math.floor(w / 92));
  for (let i = 0; i < n0; i++) {
    const px = -w / 2 + 44 + (i * (w - 88)) / (n0 - 1);
    ctx.beginPath(); ctx.arc(px, 52, 30, 0, Math.PI); ctx.fill();
  }
  // grass top
  ctx.fillStyle = PALETTE.grass;
  ctx.beginPath(); ctx.ellipse(0, 18, w / 2, 46, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.grassLight;
  ctx.beginPath(); ctx.ellipse(-w / 6, 4, w / 3.4, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintFlowers(ctx, spots, seed = 1) {
  const cols = [PALETTE.coral, PALETTE.pink, '#ffffff', PALETTE.honey, PALETTE.purple];
  spots.forEach(([x, y], i) => {
    const c = cols[(i + seed) % cols.length];
    ctx.strokeStyle = PALETTE.grassDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 13); ctx.stroke();
    ctx.fillStyle = c;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * 6, y - 17 + Math.sin(a) * 6, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = PALETTE.sun;
    ctx.beginPath(); ctx.arc(x, y - 17, 4.5, 0, Math.PI * 2); ctx.fill();
  });
}

export function paintGrassTufts(ctx, spots) {
  ctx.strokeStyle = PALETTE.grassDark;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (const [x, y] of spots) {
    for (const dx of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y);
      ctx.quadraticCurveTo(x + dx * 1.5, y - 14, x + dx * 2, y - 20);
      ctx.stroke();
    }
  }
}

// Bunting: a sagging string of triangle flags between two points.
export function paintBunting(ctx, x1, y1, x2, y2, sag = 42) {
  const cols = [PALETTE.coral, PALETTE.honey, PALETTE.teal, PALETTE.pink, PALETTE.grass];
  ctx.strokeStyle = PALETTE.inkSoft; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.moveTo(px - 13, py); ctx.lineTo(px + 13, py); ctx.lineTo(px, py + 26);
    ctx.closePath(); ctx.fill(); outline(ctx, 3); ctx.stroke();
  }
}

export function paintSign(ctx, x, y, w, h, text, bg = PALETTE.teal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = bg;
  roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 30px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 2);
  ctx.restore();
}

export function paintShadow(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(20,80,60,0.22)';
  ctx.beginPath(); ctx.ellipse(x, y, w / 2, w / 7, 0, 0, Math.PI * 2); ctx.fill();
}
