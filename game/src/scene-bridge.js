// scene-bridge.js — the Rainbow Bridge toll: striped booth, Gerald the goat,
// a parcel cart, and the far cloud with the rainbow postbox.
import { PALETTE } from './config.js';
import { outline, paintBunting, paintCloud, paintFlowers, paintGrassTufts, paintIsland, paintShadow, paintSign, paintSky } from './paint.js';
import { drawPip, drawTollGoat } from './characters.js';
import { roundRect } from './inventory.js';

export function paintBridgeScene(ctx, state, t) {
  paintSky(ctx, t);
  paintRainbow(ctx, t);
  paintIsland(ctx, 330, 512, 640);
  paintIsland(ctx, 1046, 512, 470);
  paintBridgeDeck(ctx);
  paintTollBooth(ctx, 468, 512, state.flags.tollPaid);
  paintParcelCart(ctx, 150, 512);
  paintRainbowPostbox(ctx, 1086, 512, state.flags.finished, t);
  paintBunting(ctx, 560, 300, 1000, 320, 60);
  paintSign(ctx, 330, 176, 420, 54, 'RAINBOW BRIDGE', PALETTE.purple);
  paintFlowers(ctx, [[120, 552], [300, 562], [960, 554], [1180, 548]], 1);
  paintGrassTufts(ctx, [[210, 560], [540, 556], [1010, 562]]);
  drawTollGoat(ctx, 700, 416, t, state.flags.tollPaid);
  drawPip(ctx, state.pip.x, state.pip.y, t, state.pip.facing, null);
  if (state.flags.finished) paintConfetti(ctx, t);
}

function paintRainbow(ctx, t) {
  const bands = ['#ff6b6b', '#ffa94d', '#ffd93b', '#7ed957', '#4fc3f7', '#9b5de5'];
  ctx.save();
  ctx.globalAlpha = 0.92;
  bands.forEach((col, i) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(760, 560, 470 - i * 30, Math.PI * 1.02, Math.PI * 1.98);
    ctx.stroke();
  });
  ctx.restore();
  paintCloud(ctx, 300, 540, 0.85);
  paintCloud(ctx, 1220, 545, 0.8);
  // sparkles along the arc
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (1.12 + i * 0.095);
    const r = 470 - 60;
    const x = 760 + Math.cos(a) * r;
    const y = 560 + Math.sin(a) * r;
    const s = 7 + Math.sin(t * 4 + i * 1.7) * 3;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(2, -2, s, 0);
    ctx.quadraticCurveTo(2, 2, 0, s); ctx.quadraticCurveTo(-2, 2, -s, 0);
    ctx.quadraticCurveTo(-2, -2, 0, -s);
    ctx.fill();
    ctx.restore();
  }
}

function paintBridgeDeck(ctx) {
  // plank walkway from the toll island to the far cloud
  ctx.save();
  ctx.translate(0, 512);
  for (let i = 0; i < 9; i++) {
    const x = 612 + i * 46;
    const y = Math.sin((i / 8) * Math.PI) * -26;
    ctx.fillStyle = i % 2 ? '#e8b48c' : '#f4c98b';
    roundRect(ctx, x, y - 8, 42, 20, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.inkSoft; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(606, -64);
  ctx.quadraticCurveTo(800, -104, 1006, -64);
  ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const x = 612 + i * 49;
    const topY = -64 - Math.sin((i / 8) * Math.PI) * 26;
    const botY = Math.sin((i / 8) * Math.PI) * -26 - 6;
    ctx.beginPath(); ctx.moveTo(x, topY); ctx.lineTo(x, botY); ctx.stroke();
  }
  ctx.restore();
}

function paintTollBooth(ctx, x, groundY, open) {
  paintShadow(ctx, x, groundY + 28, 240);
  ctx.save();
  ctx.translate(x, groundY);
  // striped booth
  ctx.fillStyle = '#fff';
  roundRect(ctx, -82, -216, 164, 216, 16); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.save();
  roundRect(ctx, -82, -216, 164, 216, 16); ctx.clip();
  ctx.fillStyle = PALETTE.teal;
  for (let i = 0; i < 4; i++) ctx.fillRect(-82 + i * 44, -216, 22, 216);
  ctx.restore();
  roundRect(ctx, -82, -216, 164, 216, 16); outline(ctx, 6); ctx.stroke();
  // roof + sign
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.moveTo(-102, -210); ctx.quadraticCurveTo(0, -284, 102, -210);
  ctx.quadraticCurveTo(0, -240, -102, -210);
  ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  paintSign(ctx, 0, -196, 168, 46, 'TOLL', PALETTE.coralDark);
  // window with the price list
  ctx.fillStyle = '#c9f2ff';
  roundRect(ctx, -56, -160, 112, 92, 12); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = '#fff';
  roundRect(ctx, -44, -148, 88, 68, 6); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '900 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('1 HONEY', 0, -128);
  ctx.fillText('= 1 CROSSING', 0, -106);
  ctx.fillStyle = PALETTE.coralDark;
  ctx.font = '800 13px "Trebuchet MS", sans-serif';
  ctx.fillText('no refunds, says Gerald', 0, -90);
  // barrier arm: down until the toll is paid, then swung up
  ctx.save();
  ctx.translate(88, -96);
  ctx.rotate(open ? -1.15 : 0.06);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#fff' : PALETTE.coralDark;
    roundRect(ctx, i * 42, -11, 42, 22, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.arc(88, -96, 17, 0, Math.PI * 2); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.restore();
}

function paintParcelCart(ctx, x, groundY) {
  paintShadow(ctx, x + 20, groundY + 30, 220);
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = PALETTE.teal;
  roundRect(ctx, -78, -96, 168, 62, 12); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.tealDark;
  roundRect(ctx, -78, -96, 168, 18, 9); ctx.fill();
  const parcels = [[-44, -138, 72, 46], [26, -130, 62, 40], [-6, -172, 66, 42]];
  for (const [px, py, w, h] of parcels) {
    ctx.fillStyle = '#f4c98b';
    roundRect(ctx, px - w / 2, py, w, h, 6); ctx.fill(); outline(ctx, 5); ctx.stroke();
    ctx.strokeStyle = PALETTE.coralDark; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - w / 2, py + h / 2); ctx.lineTo(px + w / 2, py + h / 2); ctx.stroke();
  }
  for (const wx of [-48, 52]) {
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath(); ctx.arc(wx, -22, 27, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(wx, -22, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.coral;
    ctx.beginPath(); ctx.arc(wx, -22, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(90, -80); ctx.quadraticCurveTo(128, -70, 134, -44); ctx.stroke();
  ctx.restore();
}

function paintRainbowPostbox(ctx, x, groundY, done, t) {
  paintShadow(ctx, x, groundY + 30, 150);
  ctx.save();
  ctx.translate(x, groundY);
  const bands = ['#ff6b6b', '#ffa94d', '#ffd93b', '#7ed957', '#4fc3f7', '#9b5de5'];
  bands.forEach((col, i) => {
    ctx.fillStyle = col;
    roundRect(ctx, -52, -196 + i * 33, 104, 33, i === 0 ? 18 : 4);
    ctx.fill();
  });
  roundRect(ctx, -52, -196, 104, 198, 18); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  roundRect(ctx, -36, -178, 72, 14, 7); ctx.fill();
  ctx.fillStyle = '#fff';
  roundRect(ctx, -42, -146, 84, 52, 8); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.purple;
  ctx.font = '900 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(done ? 'DELIVERED!' : 'LAST POST', 0, -128);
  ctx.fillStyle = PALETTE.tealDark;
  ctx.font = '800 14px "Trebuchet MS", sans-serif';
  ctx.fillText(done ? '3 of 3 stamped' : 'before lunch', 0, -108);
  if (done) {
    ctx.save();
    ctx.translate(52, -196 + Math.sin(t * 3) * 4);
    ctx.rotate(0.3);
    ctx.fillStyle = PALETTE.coralDark;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '900 15px "Trebuchet MS", sans-serif';
    ctx.fillText('DONE', 0, 1);
    ctx.restore();
  }
  ctx.restore();
}

export function paintConfetti(ctx, t) {
  const cols = [PALETTE.coral, PALETTE.honey, PALETTE.teal, PALETTE.pink, PALETTE.grass, PALETTE.purple];
  for (let i = 0; i < 90; i++) {
    const seed = i * 137.5;
    const x = (seed * 7.3) % 1280;
    const y = ((seed + t * (60 + (i % 5) * 22)) % 640) - 20;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 3 + i);
    ctx.fillStyle = cols[i % cols.length];
    ctx.fillRect(-7, -4, 14, 8);
    ctx.restore();
  }
}
