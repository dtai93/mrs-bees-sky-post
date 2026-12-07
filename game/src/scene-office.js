// scene-office.js — the Sky Post office on its cloud island, morning shift.
// Honeycomb tower, coral awning, red postbox, balloon lift to the farm.
import { PALETTE } from './config.js';
import { outline, paintBunting, paintFlowers, paintGrassTufts, paintIsland, paintShadow, paintSign, paintSky } from './paint.js';
import { drawMrsBee, drawPip } from './characters.js';
import { roundRect } from './inventory.js';

export function paintOfficeScene(ctx, state, t) {
  paintSky(ctx, t);
  paintIsland(ctx, 640, 512, 1180);
  paintPostOfficeTower(ctx, 392, 512, t);
  paintParcelCrates(ctx, 118, 512);
  paintRedPostbox(ctx, 858, 512);
  paintBalloonLift(ctx, 1086, 512, t);
  paintBunting(ctx, 196, 214, 588, 200, 40);
  paintFlowers(ctx, [[150, 548], [640, 560], [730, 540], [960, 556], [1040, 536], [250, 566]], 2);
  paintGrassTufts(ctx, [[210, 556], [690, 566], [920, 548], [1140, 560]]);
  drawMrsBee(ctx, 660, 404, t);
  drawPip(ctx, state.pip.x, state.pip.y, t, state.pip.facing,
    state.flags.letterSealed ? 'sealed-letter' : null);
}

function paintPostOfficeTower(ctx, x, groundY, t) {
  paintShadow(ctx, x, groundY + 30, 430);
  ctx.save();
  ctx.translate(x, groundY);
  // honeycomb-yellow tower with a coral roof
  ctx.fillStyle = '#ffe29a';
  roundRect(ctx, -178, -268, 356, 268, 26); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.save();
  roundRect(ctx, -178, -268, 356, 268, 26); ctx.clip();
  ctx.strokeStyle = 'rgba(245,158,11,0.4)'; ctx.lineWidth = 4;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const hx = -168 + col * 56 + (row % 2) * 28;
      const hy = -248 + row * 52;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const px = hx + Math.cos(a) * 27;
        const py = hy + Math.sin(a) * 27;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    }
  }
  ctx.restore();
  roundRect(ctx, -178, -268, 356, 268, 26); outline(ctx, 6); ctx.stroke();
  // roof
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath();
  ctx.moveTo(-204, -258); ctx.quadraticCurveTo(0, -372, 204, -258);
  ctx.quadraticCurveTo(0, -300, -204, -258);
  ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.beginPath(); ctx.arc(0, -330, 17, 0, Math.PI * 2); ctx.fill(); outline(ctx, 4); ctx.stroke();
  // flag on the roof, waving
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -344); ctx.lineTo(0, -398); ctx.stroke();
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.moveTo(0, -398);
  ctx.quadraticCurveTo(34, -404 + Math.sin(t * 5) * 4, 62, -390);
  ctx.quadraticCurveTo(32, -378, 0, -372);
  ctx.closePath(); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('SKY', 27, -386);
  paintSign(ctx, 0, -226, 300, 56, 'SKY POST', PALETTE.teal);
  // round windows with letters inside
  for (const wx of [-108, 108]) {
    ctx.fillStyle = '#c9f2ff';
    ctx.beginPath(); ctx.arc(wx, -140, 40, 0, Math.PI * 2); ctx.fill(); outline(ctx, 6); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(wx - 20, -158); ctx.lineTo(wx + 6, -122); ctx.stroke();
    ctx.fillStyle = '#fff';
    roundRect(ctx, wx - 18, -128, 36, 24, 3); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  }
  // striped awning over the counter
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#fff' : PALETTE.coral;
    ctx.beginPath();
    ctx.moveTo(-168 + i * 42, -96);
    ctx.lineTo(-126 + i * 42, -96);
    ctx.lineTo(-118 + i * 42, -58);
    ctx.arc(-147 + i * 42, -58, 21, 0, Math.PI);
    ctx.closePath(); ctx.fill();
  }
  outline(ctx, 5);
  ctx.strokeRect(-168, -96, 336, 4);
  // counter desk with the unsigned letter on it
  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, -158, -52, 316, 52, 8); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.woodDark;
  roundRect(ctx, -158, -52, 316, 15, 7); ctx.fill();
  paintDeskLetter(ctx, -62, -66);
  paintStampStack(ctx, 74, -62);
  paintInkPot(ctx, 128, -64);
  ctx.restore();
}

function paintDeskLetter(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(-0.07);
  paintShadow(ctx, 0, 16, 120);
  ctx.fillStyle = '#fff';
  roundRect(ctx, -56, -30, 112, 46, 5); ctx.fill(); outline(ctx, 5); ctx.stroke();
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-44, -16); ctx.lineTo(18, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, -4); ctx.lineTo(30, -4); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FOR FARMER MOLE', 0, 11);
  ctx.restore();
}

function paintStampStack(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 2; i >= 0; i--) {
    ctx.fillStyle = ['#ffd6e8', '#c9f2ff', '#fff3a6'][i];
    roundRect(ctx, -30 + i * 5, -34 - i * 5, 58, 40, 4); ctx.fill(); outline(ctx, 4); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.coral;
  roundRect(ctx, -22, -28, 20, 16, 3); ctx.fill();
  ctx.fillStyle = PALETTE.teal;
  roundRect(ctx, 4, -28, 20, 16, 3); ctx.fill();
  ctx.restore();
}

function paintInkPot(ctx, x, y) {
  ctx.fillStyle = PALETTE.tealDark;
  roundRect(ctx, x - 16, y - 20, 32, 26, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(x, y - 22, 11, 0, Math.PI * 2); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
}

function paintParcelCrates(ctx, x, groundY) {
  paintShadow(ctx, x + 30, groundY + 28, 210);
  const crates = [[0, 0, 104, 76, '#e8b48c'], [18, -72, 88, 70, '#f4c98b'], [104, -6, 76, 62, '#e8b48c']];
  for (const [dx, dy, w, h, col] of crates) {
    ctx.fillStyle = col;
    roundRect(ctx, x + dx - w / 2, groundY + dy - h, w, h, 7); ctx.fill(); outline(ctx, 5); ctx.stroke();
    ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + dx, groundY + dy - h); ctx.lineTo(x + dx, groundY + dy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + dx - w / 2, groundY + dy - h / 2); ctx.lineTo(x + dx + w / 2, groundY + dy - h / 2); ctx.stroke();
    ctx.fillStyle = '#fff';
    roundRect(ctx, x + dx - 22, groundY + dy - h + 12, 44, 24, 3); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
    ctx.fillStyle = PALETTE.coralDark;
    ctx.font = '900 14px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('FRAGILE', x + dx, groundY + dy - h + 25);
  }
}

function paintRedPostbox(ctx, x, groundY) {
  paintShadow(ctx, x, groundY + 30, 130);
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = PALETTE.coralDark;
  roundRect(ctx, -44, -148, 88, 148, 20); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.coral;
  ctx.beginPath(); ctx.arc(0, -148, 44, Math.PI, 0); ctx.closePath(); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  roundRect(ctx, -30, -138, 60, 13, 6); ctx.fill();
  ctx.fillStyle = '#fff';
  roundRect(ctx, -32, -108, 64, 42, 6); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.font = '900 19px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('POST', 0, -94);
  ctx.fillStyle = PALETTE.tealDark;
  ctx.font = '800 13px "Trebuchet MS", sans-serif';
  ctx.fillText('3 a day!', 0, -76);
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath(); ctx.arc(0, -38, 15, 0, Math.PI * 2); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '900 16px "Trebuchet MS", sans-serif';
  ctx.fillText('B', 0, -37);
  ctx.restore();
}

function paintBalloonLift(ctx, x, groundY, t) {
  const sway = Math.sin(t * 0.9) * 7;
  paintShadow(ctx, x, groundY + 30, 150);
  ctx.save();
  ctx.translate(x + sway, groundY);
  // ropes + basket
  ctx.strokeStyle = PALETTE.inkSoft; ctx.lineWidth = 4;
  for (const dx of [-44, -15, 15, 44]) {
    ctx.beginPath(); ctx.moveTo(dx, -118); ctx.lineTo(dx * 0.55, -216); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, -56, -122, 112, 74, 12); ctx.fill(); outline(ctx, 6); ctx.stroke();
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 5;
  for (const dy of [-100, -78]) {
    ctx.beginPath(); ctx.moveTo(-56, dy); ctx.lineTo(56, dy); ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  roundRect(ctx, -34, -108, 68, 30, 5); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.tealDark;
  ctx.font = '900 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('TO FARM', 0, -92);
  // striped balloon
  ctx.save();
  ctx.translate(0, -300);
  const stripes = [PALETTE.coral, '#fff', PALETTE.honey, '#fff', PALETTE.teal, '#fff', PALETTE.coral];
  ctx.beginPath(); ctx.ellipse(0, 0, 88, 96, 0, 0, Math.PI * 2); ctx.clip();
  stripes.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(-88 + i * 26, -100, 26, 200);
  });
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, -300, 88, 96, 0, 0, Math.PI * 2);
  outline(ctx, 6); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(0, -300, 40, 34, 0, 0, Math.PI * 2);
  ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = PALETTE.coralDark;
  ctx.font = '900 21px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('POST', 0, -299);
  ctx.restore();
}
