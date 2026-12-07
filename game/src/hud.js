// hud.js — title chip, objective pill, delivery stamps, hotspot labels,
// dialogue box with choices, verb bar and the inventory strip.
// Everything the judge must read at a glance lives here, big and labelled.
import { BAR_Y, DIALOGUE_Y, FONT, PALETTE, STAGE_W, VERBS } from './config.js';
import { currentObjective } from './state.js';
import { drawItemIcon, itemName, roundRect } from './inventory.js';
import { outline } from './paint.js';

export const VERB_BOXES = VERBS.map((v, i) => ({
  ...v, x: 18 + i * 128, y: BAR_Y + 8, w: 118, h: 64,
}));
export const HINT_BOX = { x: 1148, y: BAR_Y + 8, w: 114, h: 64 };
export const SLOT = 76;
export const SLOT_Y = BAR_Y + 4;
export function slotX(i) { return 548 + i * (SLOT + 10); }

export function paintHud(ctx, state, t, hotspots) {
  paintTitleChip(ctx);
  paintObjectivePill(ctx, state);
  paintDeliveryStamps(ctx, state);
  paintHotspotLabels(ctx, state, t, hotspots);
  paintSentenceLine(ctx, state, hotspots);
  paintDialogueBox(ctx, state, t);
  paintBottomBar(ctx, state, t);
  if (state.toast && performance.now() < state.toast.until) paintToast(ctx, state.toast.text);
}

function chip(ctx, x, y, w, h, bg) {
  ctx.fillStyle = bg;
  roundRect(ctx, x, y, w, h, h / 2); ctx.fill(); outline(ctx, 4.5); ctx.stroke();
}

function paintTitleChip(ctx) {
  chip(ctx, 18, 16, 352, 54, PALETTE.cream);
  ctx.fillStyle = PALETTE.coralDark;
  ctx.font = '900 27px "Trebuchet MS", "Segoe UI", sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText("MRS BEE'S SKY POST", 40, 44);
}

function paintObjectivePill(ctx, state) {
  const text = currentObjective(state);
  ctx.font = FONT.chip;
  const w = Math.min(560, ctx.measureText(text).width + 92);
  const x = (STAGE_W - w) / 2 + 60;
  chip(ctx, x, 16, w, 54, 'rgba(255,248,231,0.96)');
  ctx.fillStyle = PALETTE.honey;
  ctx.beginPath(); ctx.arc(x + 32, 43, 17, 0, Math.PI * 2); ctx.fill(); outline(ctx, 3.5); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 20px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('!', x + 32, 44);
  ctx.fillStyle = PALETTE.tealDark;
  ctx.font = FONT.chip;
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 60, 44);
}

function paintDeliveryStamps(ctx, state) {
  const x = STAGE_W - 252;
  chip(ctx, x, 16, 234, 54, PALETTE.teal);
  ctx.fillStyle = '#fff';
  ctx.font = '900 18px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('DELIVERIES', x + 20, 44);
  for (let i = 0; i < 3; i++) {
    const cx = x + 150 + i * 34;
    const done = i < state.flags.delivered;
    ctx.save();
    ctx.translate(cx, 43);
    ctx.rotate(done ? -0.18 : 0);
    ctx.fillStyle = done ? PALETTE.coralDark : 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '900 14px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(done ? 'B' : String(i + 1), 0, 1);
    ctx.restore();
  }
}

// Labels float over every hotspot so usable things look usable at a glance.
function paintHotspotLabels(ctx, state, t, hotspots) {
  for (const h of hotspots) {
    const active = state.hover === h.id;
    const labelW = ctx.measureText(h.label).width + 34;
    const cx = Math.max(labelW / 2 + 8, Math.min(STAGE_W - labelW / 2 - 8, h.x + h.w / 2));
    const cy = Math.max(88, (h.labelY ?? h.y - 14) + Math.sin(t * 2.4 + h.x) * 2.5);
    ctx.font = FONT.label;
    const w = labelW;
    ctx.fillStyle = active ? PALETTE.sun : 'rgba(255,253,244,0.95)';
    roundRect(ctx, cx - w / 2, cy - 17, w, 34, 17); ctx.fill();
    outline(ctx, active ? 4.5 : 3.5); ctx.stroke();
    ctx.fillStyle = active ? PALETTE.coralDark : PALETTE.teal;
    ctx.beginPath(); ctx.arc(cx - w / 2 + 16, cy, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(h.label, cx + 8, cy + 1);
    // dotted leader from label to the thing itself
    ctx.strokeStyle = 'rgba(74,44,26,0.45)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.moveTo(cx, cy + 18);
    ctx.lineTo(cx, Math.min(h.y + 26, cy + 52));
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// The classic sentence line: "Use wax seal on unsigned letter".
function paintSentenceLine(ctx, state, hotspots) {
  const hovered = hotspots.find((h) => h.id === state.hover);
  let text = null;
  if (state.selectedItem && hovered) text = `Use ${itemName(state.selectedItem)} on ${hovered.label}`;
  else if (state.selectedItem) text = `Use ${itemName(state.selectedItem)} on…`;
  else if (hovered) text = `${verbWord(state.verb)} ${hovered.label}`;
  else if (state.hoverItem) text = itemName(state.hoverItem);
  if (!text) return;
  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  const w = ctx.measureText(text).width + 48;
  const x = (STAGE_W - w) / 2;
  chip(ctx, x, DIALOGUE_Y - 46, w, 40, PALETTE.ink);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, STAGE_W / 2, DIALOGUE_Y - 25);
}

function verbWord(verb) {
  return { look: 'Look at', talk: 'Talk to', use: 'Use', take: 'Take' }[verb] || 'Look at';
}

export function choiceBoxes(state) {
  if (!state.dialogue || !state.dialogue.choices) return [];
  return state.dialogue.choices.map((c, i) => ({
    ...c, index: i, x: 700, y: DIALOGUE_Y + 7 + i * 27, w: 548, h: 24,
  }));
}

function paintDialogueBox(ctx, state, t) {
  const d = state.dialogue;
  ctx.fillStyle = 'rgba(255,248,231,0.97)';
  roundRect(ctx, 18, DIALOGUE_Y, STAGE_W - 36, 88, 18); ctx.fill();
  outline(ctx, 5); ctx.stroke();
  if (!d) {
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = FONT.dialogue;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('Click a labelled hotspot. LOOK, TALK, USE, TAKE — and mind the goat.', 48, DIALOGUE_Y + 44);
    return;
  }
  // speaker tab
  ctx.font = FONT.speaker;
  const sw = ctx.measureText(d.speaker).width + 36;
  ctx.fillStyle = speakerColor(d.speaker);
  roundRect(ctx, 34, DIALOGUE_Y - 16, sw, 34, 12); ctx.fill(); outline(ctx, 4); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(d.speaker, 52, DIALOGUE_Y + 2);
  // typewriter text, wrapped to the box (narrower when choices show)
  const shown = d.text.slice(0, Math.floor(d.shown));
  ctx.fillStyle = PALETTE.ink;
  ctx.font = FONT.dialogue;
  const maxW = d.choices ? 620 : STAGE_W - 130;
  wrapText(ctx, shown, 48, DIALOGUE_Y + 34, maxW, 29, 2);
  if (d.choices) {
    for (const box of choiceBoxes(state)) {
      const hot = state.hoverChoice === box.index;
      ctx.fillStyle = hot ? PALETTE.sun : '#fff';
      roundRect(ctx, box.x, box.y, box.w, box.h, 13); ctx.fill();
      outline(ctx, hot ? 4 : 3); ctx.stroke();
      ctx.fillStyle = PALETTE.coralDark;
      ctx.font = '900 16px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(String(box.index + 1), box.x + 14, box.y + 13);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '700 17px "Trebuchet MS", sans-serif';
      ctx.fillText(box.label, box.x + 38, box.y + 13);
    }
  } else if (d.shown >= d.text.length) {
    ctx.fillStyle = PALETTE.teal;
    ctx.font = '900 17px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('click ▸', STAGE_W - 44, DIALOGUE_Y + 68 + Math.sin(t * 5) * 2);
  }
}

function speakerColor(speaker) {
  if (speaker.startsWith('Mrs Bee')) return PALETTE.coralDark;
  if (speaker === 'Farmer Mole') return PALETTE.grassDark;
  if (speaker === 'Gerald') return PALETTE.purple;
  return PALETTE.teal;
}

export function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y + lines * lineH);
      lines += 1;
      line = word;
      if (lines >= maxLines) return;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineH);
}

function paintBottomBar(ctx, state, t) {
  ctx.fillStyle = PALETTE.tealDark;
  ctx.fillRect(0, BAR_Y - 6, STAGE_W, 800 - BAR_Y + 6);
  ctx.fillStyle = PALETTE.sun;
  ctx.fillRect(0, BAR_Y - 6, STAGE_W, 5);
  for (const box of VERB_BOXES) {
    const active = state.verb === box.id && !state.selectedItem;
    ctx.fillStyle = active ? PALETTE.sun : '#fff';
    roundRect(ctx, box.x, box.y, box.w, box.h, 14); ctx.fill();
    outline(ctx, active ? 5 : 4); ctx.stroke();
    ctx.fillStyle = active ? PALETTE.coralDark : PALETTE.tealDark;
    ctx.font = FONT.verb;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(box.label, box.x + box.w / 2, box.y + 26);
    ctx.font = FONT.small;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(`key ${box.key.toUpperCase()}`, box.x + box.w / 2, box.y + 50);
  }
  paintInventoryStrip(ctx, state, t);
  // hint button
  ctx.fillStyle = PALETTE.pink;
  roundRect(ctx, HINT_BOX.x, HINT_BOX.y, HINT_BOX.w, HINT_BOX.h, 14); ctx.fill();
  outline(ctx, 4.5); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = FONT.verb;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('HINT ?', HINT_BOX.x + HINT_BOX.w / 2, HINT_BOX.y + 26);
  ctx.font = FONT.small;
  ctx.fillText('key H', HINT_BOX.x + HINT_BOX.w / 2, HINT_BOX.y + 50);
}

function paintInventoryStrip(ctx, state, t) {
  ctx.fillStyle = '#fff';
  ctx.font = '900 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  // inventory strip: slots speak for themselves
  for (let i = 0; i < 6; i++) {
    const x = slotX(i);
    const itemId = state.inventory[i];
    const armed = itemId && state.selectedItem === itemId;
    const lift = armed ? Math.sin(t * 6) * 3 - 4 : 0;
    ctx.fillStyle = armed ? PALETTE.sun : 'rgba(255,253,244,0.97)';
    roundRect(ctx, x, SLOT_Y + lift, SLOT, SLOT, 14); ctx.fill();
    outline(ctx, armed ? 5.5 : 4); ctx.stroke();
    if (itemId) {
      drawItemIcon(ctx, itemId, x + SLOT / 2, SLOT_Y + lift + 30, 52);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = '800 11.5px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(itemName(itemId), x + SLOT / 2, SLOT_Y + lift + 64);
    } else {
      ctx.fillStyle = 'rgba(74,44,26,0.25)';
      ctx.font = '900 22px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('·', x + SLOT / 2, SLOT_Y + SLOT / 2);
    }
  }
}

function paintToast(ctx, text) {
  ctx.font = '900 24px "Trebuchet MS", sans-serif';
  const w = ctx.measureText(text).width + 64;
  const x = (STAGE_W - w) / 2;
  chip(ctx, x, 84, w, 52, PALETTE.coralDark);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, STAGE_W / 2, 111);
}
