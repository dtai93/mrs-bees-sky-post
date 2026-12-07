// characters.js — Pip the bee postie and the neighbours, drawn big and bold.
// Every character reads by silhouette: stripes, glasses, hat, horns.
import { PALETTE } from './config.js';
import { outline, paintShadow } from './paint.js';
import { roundRect } from './inventory.js';

// Pip: round honey body, coral scarf, teal postie cap, satchel of letters.
export function drawPip(ctx, x, y, t, facing = 1, carrying = null) {
  const bob = Math.sin(t * 3.2) * 6;
  paintShadow(ctx, x, y + 96, 120);
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  drawBeeWings(ctx, t, 1);
  // legs with coral boots
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, 58); ctx.lineTo(-20, 84); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, 58); ctx.lineTo(24, 84); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  roundRect(ctx, -36, 80, 32, 15, 7); ctx.fill(); outline(ctx, 4); ctx.stroke();
  roundRect(ctx, 10, 80, 32, 15, 7); ctx.fill(); ctx.stroke();
  // body
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.ellipse(0, 8, 56, 64, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 8, 56, 64, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(-58, 22, 116, 17);
  ctx.fillRect(-58, 52, 116, 15);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(-24, -26, 20, 30, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, 8, 56, 64, 0, 0, Math.PI * 2);
  outline(ctx, 6); ctx.stroke();
  // satchel with letters peeking out
  ctx.save();
  ctx.translate(38, 34); ctx.rotate(0.1);
  ctx.fillStyle = '#fff';
  roundRect(ctx, -16, -34, 30, 24, 3); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.fillStyle = PALETTE.teal;
  roundRect(ctx, -27, -14, 54, 44, 9); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.tealDark;
  roundRect(ctx, -27, -14, 54, 17, 8); ctx.fill();
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(0, 12, 8, 0, Math.PI * 2); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.restore();
  // arm waving toward the next delivery
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(-46, 6);
  ctx.quadraticCurveTo(-76, -8, -82, -34 + Math.sin(t * 4) * 5);
  ctx.stroke();
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.arc(-82, -36 + Math.sin(t * 4) * 5, 11, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 4); ctx.stroke();
  drawBeeFace(ctx, t, { cap: true, scarf: true });
  if (carrying) drawCarriedItem(ctx, carrying);
  ctx.restore();
}

export function drawBeeWings(ctx, t, scale) {
  const flap = Math.sin(t * 26) * 0.35;
  ctx.save();
  ctx.fillStyle = 'rgba(210,245,255,0.82)';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 30 * scale, -34 * scale);
    ctx.rotate(side * (0.7 + flap));
    ctx.beginPath();
    ctx.ellipse(side * 34 * scale, 0, 40 * scale, 19 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(11,93,122,0.75)'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawBeeFace(ctx, t, opts = {}) {
  const blink = (t % 3.4) > 3.28;
  ctx.fillStyle = PALETTE.ink;
  if (blink) {
    ctx.fillRect(-24, -22, 13, 4); ctx.fillRect(12, -22, 13, 4);
  } else {
    ctx.beginPath(); ctx.arc(-17, -20, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -20, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-15, -23, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(20, -23, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(1, -8, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,120,120,0.55)';
  ctx.beginPath(); ctx.arc(-33, -6, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(35, -6, 9, 0, Math.PI * 2); ctx.fill();
  if (opts.antennae !== false) {
  // antennae with honey tips
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 4.5;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 14, -58);
    ctx.quadraticCurveTo(side * 26, -82, side * 36, -84);
    ctx.stroke();
    ctx.fillStyle = PALETTE.coral;
    ctx.beginPath(); ctx.arc(side * 37, -84, 8, 0, Math.PI * 2);
    ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  }
  }
  if (opts.scarf) {
    ctx.fillStyle = PALETTE.coral;
    roundRect(ctx, -34, 12, 68, 17, 8); ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-30, 26); ctx.lineTo(-46, 52); ctx.lineTo(-24, 54); ctx.lineTo(-14, 28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (opts.cap) {
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath(); ctx.arc(0, -52, 38, Math.PI, 0); ctx.closePath();
    ctx.fill(); outline(ctx, 5); ctx.stroke();
    ctx.fillStyle = PALETTE.tealDark;
    ctx.beginPath(); ctx.ellipse(20, -52, 42, 9, 0, 0, Math.PI * 2);
    ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.fillStyle = '#fff';
    roundRect(ctx, -13, -80, 26, 17, 3); ctx.fill(); outline(ctx, 3); ctx.stroke();
    ctx.strokeStyle = PALETTE.coralDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-13, -79); ctx.lineTo(0, -69); ctx.lineTo(13, -79); ctx.stroke();
  }
}

function drawCarriedItem(ctx, itemId) {
  ctx.save();
  ctx.translate(-84, -58);
  ctx.fillStyle = '#fff';
  roundRect(ctx, -22, -15, 44, 30, 4); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.beginPath(); ctx.arc(0, 3, 9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  void itemId;
}

// Mrs Bee: bigger, bun, round glasses, apron with a stamp pocket.
export function drawMrsBee(ctx, x, y, t) {
  const bob = Math.sin(t * 2.4 + 1) * 5;
  paintShadow(ctx, x, y + 104, 140);
  ctx.save();
  ctx.translate(x, y + bob);
  drawBeeWings(ctx, t + 0.4, 1.12);
  ctx.fillStyle = PALETTE.honeyDark;
  ctx.beginPath(); ctx.ellipse(0, 10, 66, 74, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 10, 66, 74, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(-68, 34, 136, 18);
  ctx.fillRect(-68, 64, 136, 16);
  ctx.restore();
  // apron
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(-34, -2); ctx.lineTo(34, -2); ctx.lineTo(44, 66); ctx.lineTo(-44, 66);
  ctx.closePath(); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.pink;
  roundRect(ctx, -18, 34, 36, 26, 5); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('POST', 0, 48);
  // bun + glasses
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath(); ctx.arc(0, -72, 24, 0, Math.PI * 2); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath(); ctx.arc(16, -84, 9, 0, Math.PI * 2); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  drawBeeFace(ctx, t + 2, { antennae: false });
  ctx.strokeStyle = PALETTE.tealDark; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(-17, -20, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(18, -20, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(1, -22); ctx.stroke();
  // arm holding the morning list
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(56, 14); ctx.quadraticCurveTo(88, 26, 92, 2); ctx.stroke();
  ctx.save();
  ctx.translate(96, -16); ctx.rotate(0.16);
  ctx.fillStyle = '#fff';
  roundRect(ctx, -21, -30, 42, 56, 4); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 3.5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-14, -16 + i * 12); ctx.lineTo(14, -16 + i * 12); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

// Farmer Mole: velvet-brown, straw hat, green overalls, watering can.
export function drawFarmerMole(ctx, x, y, t) {
  paintShadow(ctx, x, y + 92, 130);
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2 + 3) * 2);
  ctx.fillStyle = '#7a5230';
  ctx.beginPath(); ctx.ellipse(0, 16, 58, 70, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = '#a97c50';
  ctx.beginPath(); ctx.ellipse(0, 44, 38, 40, 0, 0, Math.PI * 2); ctx.fill();
  // overalls
  ctx.fillStyle = PALETTE.grassDark;
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(40, 30); ctx.lineTo(46, 84); ctx.lineTo(-46, 84);
  ctx.closePath(); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillRect(-38, -6, 15, 40); ctx.fillRect(23, -6, 15, 40);
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(-30, 34, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(30, 34, 6, 0, Math.PI * 2); ctx.fill();
  // snout, nose, teeth, eyes
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.ellipse(0, -18, 30, 22, 0, 0, Math.PI * 2); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.pink;
  ctx.beginPath(); ctx.ellipse(0, -30, 13, 9, 0, 0, Math.PI * 2); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.fillStyle = '#fff';
  roundRect(ctx, -9, -8, 18, 14, 3); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath(); ctx.arc(-24, -46, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -46, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,120,120,0.5)';
  ctx.beginPath(); ctx.arc(-40, -28, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(40, -28, 9, 0, Math.PI * 2); ctx.fill();
  // straw hat with a sunflower
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath(); ctx.ellipse(0, -70, 66, 15, -0.05, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -70, 36, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.fillRect(-36, -78, 72, 10);
  // paws + watering can
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-50, 22); ctx.quadraticCurveTo(-84, 40, -88, 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(50, 22); ctx.quadraticCurveTo(80, 8, 90, -16); ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(91, -18, 12, 0, Math.PI * 2); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.restore();
}

// Gerald the toll goat: white curls, big horns, coral sweater, toll bell tag.
export function drawTollGoat(ctx, x, y, t, happy) {
  paintShadow(ctx, x, y + 96, 140);
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2.2 + 5) * 2.5);
  // sweater body
  ctx.fillStyle = happy ? PALETTE.teal : PALETTE.coral;
  ctx.beginPath(); ctx.ellipse(0, 34, 58, 56, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-52, 22); ctx.quadraticCurveTo(0, 36, 52, 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-54, 52); ctx.quadraticCurveTo(0, 66, 54, 52); ctx.stroke();
  // legs + hooves
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, 80); ctx.lineTo(-28, 98); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, 80); ctx.lineTo(28, 98); ctx.stroke();
  // head
  ctx.fillStyle = '#fff7ea';
  ctx.beginPath(); ctx.ellipse(0, -34, 44, 50, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 6); ctx.stroke();
  // horns
  ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = 16;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(side * 52, -72, 30, side > 0 ? -0.4 : Math.PI + 0.4, side > 0 ? 2.4 : Math.PI - 2.4, side < 0);
    ctx.stroke();
  }
  // ears + curls
  ctx.fillStyle = '#fff7ea';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 46, -38); ctx.rotate(side * 0.7);
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 11, 0, 0, Math.PI * 2);
    ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.restore();
  }
  for (const [cx, cy, r] of [[-24, -76, 17], [0, -84, 20], [24, -76, 17]]) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#fff7ea'; ctx.fill(); outline(ctx, 4); ctx.stroke();
  }
  // face: stern brows until the honey arrives
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath(); ctx.arc(-16, -40, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(16, -40, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 5; ctx.lineCap = 'round';
  if (happy) {
    ctx.beginPath(); ctx.arc(0, -14, 14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-28, -56); ctx.lineTo(-8, -49); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, -56); ctx.lineTo(8, -49); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-11, -8); ctx.lineTo(11, -8); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.pink;
  ctx.beginPath(); ctx.ellipse(0, -22, 11, 7, 0, 0, Math.PI * 2); ctx.fill();
  // beard + toll tag
  ctx.fillStyle = '#fff7ea';
  ctx.beginPath();
  ctx.moveTo(-13, 2); ctx.lineTo(13, 2); ctx.lineTo(0, 34); ctx.closePath();
  ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.sun;
  roundRect(ctx, -24, 58, 48, 24, 8); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('TOLL', 0, 71);
  ctx.restore();
}
