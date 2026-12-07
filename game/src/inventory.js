// inventory.js — the objects Pip carries, drawn as big readable icons.
// Each item knows its look-line, its joke combination, and how to paint itself.
import { PALETTE } from './config.js';

export const ITEMS = {
  'wax-seal': {
    name: 'Wax seal',
    look: 'A brass seal stamped with a bee. Official, heavy, slightly sticky.',
  },
  'tiny-umbrella': {
    name: 'Umbrella',
    look: 'Coral-red, bee-sized, and proud of it. Shade wherever Pip stands.',
  },
  'stamp-sheet': {
    name: 'Stamps',
    look: 'Twelve rainbow stamps. Licking them is strictly Mrs Bee\u2019s job.',
  },
  'sealed-letter': {
    name: 'Letter',
    look: 'For Farmer Mole, sealed with a bee. It smells faintly of clover.',
  },
  'honey-jar': {
    name: 'Honey',
    look: 'Sunflower honey, still warm. The universal language of goats.',
  },
  'seed-packet': {
    name: 'Seeds',
    look: 'Sunflower seeds for next spring. Rattles like tiny applause.',
  },
};

export function itemName(itemId) {
  return ITEMS[itemId] ? ITEMS[itemId].name : itemId;
}

// Combining two carried objects: story combinations first, jokes otherwise.
export function combineItems(state, a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'stamp-sheet+wax-seal') {
    return 'Pip stamps a bee onto every rainbow. Mrs Bee would faint, happily.';
  }
  if (pair === 'honey-jar+tiny-umbrella') {
    return 'Honey on the umbrella. Now it is a lollipop with ambitions.';
  }
  if (pair === 'seed-packet+stamp-sheet') {
    return 'A stamped seed packet: next spring, delivered by post.';
  }
  if (pair === 'sealed-letter+stamp-sheet') {
    return 'Already sealed AND stamped. This letter could fly itself.';
  }
  return `The ${itemName(a).toLowerCase()} and the ${itemName(b).toLowerCase()} regard each other politely. Nothing happens.`;
}

// Paint one inventory icon centred at (x, y) inside a box of `size` px.
export function drawItemIcon(ctx, itemId, x, y, size) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineWidth = 4 / s * 0.9;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineJoin = 'round';
  if (itemId === 'wax-seal') drawWaxSeal(ctx);
  else if (itemId === 'tiny-umbrella') drawTinyUmbrella(ctx);
  else if (itemId === 'stamp-sheet') drawStampSheet(ctx);
  else if (itemId === 'sealed-letter') drawSealedLetter(ctx);
  else if (itemId === 'honey-jar') drawHoneyJar(ctx);
  else if (itemId === 'seed-packet') drawSeedPacket(ctx);
  ctx.restore();
}

function drawWaxSeal(ctx) {
  ctx.fillStyle = PALETTE.coralDark;
  ctx.beginPath(); ctx.arc(0, 8, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath(); ctx.arc(-4, 3, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('B', 0, 9);
  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, -6, -26, 12, 18, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.arc(0, -28, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

function drawTinyUmbrella(ctx) {
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.arc(0, 2, 27, Math.PI, 0);
  for (let i = 0; i < 4; i++) ctx.arc(27 - 13.5 * i - 6.75, 2, 6.75, 0, Math.PI, false);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-14, -22); ctx.quadraticCurveTo(-8, -4, -13, 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -22); ctx.quadraticCurveTo(8, -4, 13, 2); ctx.stroke();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(0, 20);
  ctx.quadraticCurveTo(0, 30, 10, 29); ctx.stroke();
}

function drawStampSheet(ctx) {
  ctx.fillStyle = PALETTE.paper;
  roundRect(ctx, -24, -26, 48, 52, 4); ctx.fill(); ctx.stroke();
  const cols = [PALETTE.coral, PALETTE.honey, PALETTE.teal, PALETTE.purple, PALETTE.grassDark, PALETTE.pink];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    ctx.fillStyle = cols[r * 2 + c];
    roundRect(ctx, -19 + c * 21, -21 + r * 16, 17, 12, 2); ctx.fill();
  }
  ctx.fillStyle = '#fff';
  ctx.font = '900 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('1st', 0, -14); ctx.fillText('1st', 0, 2); ctx.fillText('1st', 0, 18);
}

function drawSealedLetter(ctx) {
  ctx.fillStyle = '#fff';
  roundRect(ctx, -28, -18, 56, 38, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-28, -16); ctx.lineTo(0, 6); ctx.lineTo(28, -16); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.beginPath(); ctx.arc(0, 8, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('B', 0, 9);
}

function drawHoneyJar(ctx) {
  ctx.fillStyle = PALETTE.honey;
  roundRect(ctx, -19, -12, 38, 38, 9); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd93b';
  roundRect(ctx, -13, -6, 12, 26, 6); ctx.fill();
  ctx.fillStyle = PALETTE.coralDark;
  roundRect(ctx, -21, -24, 42, 13, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(0, 8, 11, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '900 10px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('HONEY', 0, 9);
}

function drawSeedPacket(ctx) {
  ctx.fillStyle = PALETTE.grass;
  roundRect(ctx, -20, -26, 40, 52, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  roundRect(ctx, -15, -20, 30, 30, 3); ctx.fill();
  ctx.fillStyle = PALETTE.honey;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * 8, -5 + Math.sin(a) * 8, 5, 3, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath(); ctx.arc(0, -5, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '900 10px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('SEEDS', 0, 18);
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
