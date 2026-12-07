// scene-farm.js — Sunflower Cloud Farm: giant sunflowers, a windmill,
// Farmer Mole, and one very dramatic wilting sunflower that needs shade.
import { PALETTE } from './config.js';
import { outline, paintBunting, paintFlowers, paintGrassTufts, paintIsland, paintShadow, paintSign, paintSky } from './paint.js';
import { drawFarmerMole, drawPip } from './characters.js';
import { roundRect } from './inventory.js';

export function paintFarmScene(ctx, state, t) {
  paintSky(ctx, t);
  paintIsland(ctx, 640, 512, 1180);
  paintWindmill(ctx, 196, 512, t);
  paintSunflowerRow(ctx, t, state.flags.sunflowerShaded);
  paintHaystack(ctx, 1010, 512);
  paintFence(ctx, 470, 512);
  paintBunting(ctx, 300, 300, 980, 286, 52);
  paintSign(ctx, 640, 168, 430, 54, 'SUNFLOWER FARM', PALETTE.grassDark);
  paintFlowers(ctx, [[360, 556], [540, 566], [760, 552], [900, 562], [1140, 548]], 4);
  paintGrassTufts(ctx, [[300, 560], [640, 566], [860, 556], [1080, 562]]);
  drawFarmerMole(ctx, 838, 418, t);
  if (state.flags.sunflowerShaded) paintShadeUmbrella(ctx, 592, 300, t);
  drawPip(ctx, state.pip.x, state.pip.y, t, state.pip.facing,
    state.flags.letterSealed && !state.flags.sunflowerShaded ? 'sealed-letter' : null);
}

export function paintSunflower(ctx, x, groundY, h, t, opts = {}) {
  const wilt = opts.wilt ? 1 : 0;
  const sway = Math.sin(t * 1.3 + x * 0.01) * (wilt ? 2 : 6);
  const headX = x + sway + wilt * 34;
  const headY = groundY - h + wilt * 44;
  ctx.strokeStyle = PALETTE.grassDark;
  ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.quadraticCurveTo(x + wilt * 10, groundY - h / 2, headX, headY + 16);
  ctx.stroke();
  // leaves
  ctx.fillStyle = wilt ? '#9db86a' : PALETTE.grass;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(x + side * 8, groundY - h * 0.42);
    ctx.rotate(side * (wilt ? 1.15 : 0.55));
    ctx.beginPath(); ctx.ellipse(side * 34, 0, 38, 16, 0, 0, Math.PI * 2);
    ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.restore();
  }
  // petals
  const R = opts.big ? 58 : 44;
  ctx.fillStyle = wilt ? '#e8c85a' : PALETTE.sun;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + Math.sin(t + i) * 0.03;
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(a + wilt * 0.35);
    ctx.beginPath();
    ctx.ellipse(R * 0.92, 0, R * 0.52, R * 0.26, 0, 0, Math.PI * 2);
    ctx.fill(); outline(ctx, 3.5); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath(); ctx.arc(headX, headY, R * 0.62, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = '#6e4525';
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4;
    const r = (i % 4) * R * 0.15 + 6;
    ctx.beginPath();
    ctx.arc(headX + Math.cos(a) * r, headY + Math.sin(a) * r, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // face: droopy when wilting, beaming in the shade
  ctx.fillStyle = '#fff';
  if (wilt) {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(headX - 18, headY - 8); ctx.lineTo(headX - 6, headY - 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(headX + 18, headY - 8); ctx.lineTo(headX + 6, headY - 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(headX, headY + 22, 11, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    // sweat drops
    ctx.fillStyle = '#7fd4f7';
    for (const [dx, dy] of [[-R - 6, -16], [R + 4, -30]]) {
      ctx.beginPath();
      ctx.moveTo(headX + dx, headY + dy - 12);
      ctx.quadraticCurveTo(headX + dx + 8, headY + dy + 4, headX + dx, headY + dy + 10);
      ctx.quadraticCurveTo(headX + dx - 8, headY + dy + 4, headX + dx, headY + dy - 12);
      ctx.fill();
    }
  } else {
    ctx.beginPath(); ctx.arc(headX - 12, headY - 6, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(headX + 12, headY - 6, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(headX, headY + 2, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  return { headX, headY };
}

function paintSunflowerRow(ctx, t, shaded) {
  paintSunflower(ctx, 392, 520, 196, t, {});
  paintSunflower(ctx, 478, 526, 152, t + 1, {});
  // the star of the scene: big, wilting, centre stage
  paintSunflower(ctx, 592, 528, 238, t + 2, { big: true, wilt: !shaded });
  paintSunflower(ctx, 712, 524, 168, t + 3, {});
}

function paintShadeUmbrella(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x + 66, y - 66 + Math.sin(t * 2) * 3);
  ctx.rotate(0.22);
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath(); ctx.arc(0, 0, 86, Math.PI, 0);
  for (let i = 0; i < 5; i++) ctx.arc(86 - 34.4 * i - 17.2, 0, 17.2, 0, Math.PI, false);
  ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 9;
  for (const dx of [-46, 0, 46]) {
    ctx.beginPath();
    ctx.moveTo(dx * 0.4, -78);
    ctx.quadraticCurveTo(dx, -34, dx * 1.25, -2);
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -86); ctx.lineTo(0, 96); ctx.stroke();
  ctx.restore();
  // cool shade pool on the grass
  ctx.fillStyle = 'rgba(17,138,178,0.20)';
  ctx.beginPath(); ctx.ellipse(x + 40, 540, 120, 22, 0, 0, Math.PI * 2); ctx.fill();
}

function paintWindmill(ctx, x, groundY, t) {
  paintShadow(ctx, x, groundY + 28, 220);
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.moveTo(-62, 0); ctx.lineTo(-38, -238); ctx.lineTo(38, -238); ctx.lineTo(62, 0);
  ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.moveTo(-52, -232); ctx.quadraticCurveTo(0, -300, 52, -232);
  ctx.closePath(); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = '#c9f2ff';
  ctx.beginPath(); ctx.arc(0, -168, 24, 0, Math.PI * 2); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, -26, -84, 52, 84, 20); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(14, -42, 6, 0, Math.PI * 2); ctx.fill();
  // sails
  ctx.save();
  ctx.translate(0, -252);
  ctx.rotate(t * 0.45);
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i / 4) * Math.PI * 2);
    ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -118); ctx.stroke();
    ctx.fillStyle = i % 2 ? PALETTE.coral : '#fff';
    roundRect(ctx, 4, -118, 44, 74, 8); ctx.fill(); outline(ctx, 4.5); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function paintHaystack(ctx, x, groundY) {
  paintShadow(ctx, x, groundY + 28, 230);
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath();
  ctx.moveTo(-104, 6);
  ctx.quadraticCurveTo(-96, -118, 0, -138);
  ctx.quadraticCurveTo(96, -118, 104, 6);
  ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.strokeStyle = '#d9a62e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[-70, -30, -30, -84], [-16, -16, 8, -104], [44, -24, 66, -80], [-88, -8, -52, -44], [20, -44, 58, -34]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, y1 - 18, x2, y2); ctx.stroke();
  }
  // a pitchfork and a honey pot waiting on top
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(84, 4); ctx.lineTo(58, -116); ctx.stroke();
  ctx.lineWidth = 5;
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath(); ctx.moveTo(58 + dx, -116); ctx.lineTo(54 + dx, -148); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.honey;
  roundRect(ctx, -30, -168, 58, 44, 12); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  roundRect(ctx, -34, -182, 66, 17, 7); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('HONEY', 0, -145);
  ctx.restore();
}

function paintFence(ctx, x, groundY) {
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 7; i++) {
    const px = x + i * 64 - 190;
    if (px > 520 && px < 680) continue; // gap where Pip lands
    roundRect(ctx, px, groundY - 58, 17, 62, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px, groundY - 58); ctx.lineTo(px + 8.5, groundY - 74); ctx.lineTo(px + 17, groundY - 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  roundRect(ctx, x - 196, groundY - 46, 560, 12, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
}
