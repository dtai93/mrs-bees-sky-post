// puzzles.js — hotspots per scene and what every verb does to them.
// The chain is story-shaped: seal the letter, shade the sunflower, pay the goat.
import { giveItem, hasItem, removeItem, stampDelivery } from './state.js';
import { finishRound, payToll, pipSays, say, talkToFarmerMole, talkToMrsBee, talkToTollGoat } from './dialogue.js';
import { itemName } from './inventory.js';

// Hotspot boxes in stage coordinates, with the label the player reads.
export const HOTSPOTS = {
  office: [
    { id: 'mrs-bee', label: 'Mrs Bee', x: 585, y: 300, w: 160, h: 220, walkX: 545 },
    { id: 'letter', label: 'Unsigned letter', x: 255, y: 400, w: 150, h: 90, walkX: 430 },
    { id: 'stamp-desk', label: 'Stamp sheets', x: 420, y: 405, w: 130, h: 85, walkX: 500 },
    { id: 'postbox', label: 'Red postbox', x: 800, y: 350, w: 120, h: 180, walkX: 770 },
    { id: 'balloon', label: 'Balloon lift to farm', x: 985, y: 105, w: 205, h: 420, walkX: 1000, labelY: 132 },
    { id: 'parcels', label: 'Parcel crates', x: 30, y: 350, w: 230, h: 180, walkX: 300 },
  ],
  farm: [
    { id: 'farmer-mole', label: 'Farmer Mole', x: 760, y: 320, w: 165, h: 205, walkX: 745 },
    { id: 'sunflower', label: 'Wilting sunflower', x: 505, y: 235, w: 185, h: 300, walkX: 520 },
    { id: 'haystack', label: 'Haystack', x: 890, y: 325, w: 245, h: 205, walkX: 905 },
    { id: 'windmill', label: 'Windmill', x: 95, y: 140, w: 210, h: 390, walkX: 330 },
    { id: 'back-lift', label: 'Balloon back', x: 1055, y: 330, w: 190, h: 200, walkX: 1060 },
  ],
  bridge: [
    { id: 'gerald', label: 'Gerald the toll goat', x: 615, y: 300, w: 175, h: 225, walkX: 600 },
    { id: 'toll-booth', label: 'Toll booth', x: 360, y: 215, w: 220, h: 320, walkX: 420 },
    { id: 'parcel-cart', label: 'Parcel cart', x: 55, y: 330, w: 230, h: 200, walkX: 320 },
    { id: 'rainbow-postbox', label: 'Rainbow postbox', x: 1015, y: 300, w: 150, h: 230, walkX: 985 },
    { id: 'back-farm', label: 'Path back to farm', x: 0, y: 430, w: 90, h: 120, walkX: 150 },
  ],
};

export function hotspotsFor(state) {
  return HOTSPOTS[state.scene];
}

export function hotspotAt(state, x, y) {
  const list = hotspotsFor(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

const LOOK_LINES = {
  'mrs-bee': 'Mrs Bee runs the Sky Post, the stamp drawer, and most of the sky\u2019s gossip.',
  letter: 'A letter for Farmer Mole. Unsigned, unsealed, and already late in spirit.',
  'stamp-desk': 'Rainbow stamps, bee stamps, one stamp that just says HURRY.',
  postbox: 'The red postbox. Collections at nine, twelve, and whenever Mrs Bee whistles.',
  balloon: 'The balloon lift to Sunflower Farm. Striped, cheerful, slightly sway-y.',
  parcels: 'Parcels for the whole sky. Every one marked FRAGILE, even the anvils.',
  'farmer-mole': 'Farmer Mole: velvet paws, straw hat, sunflower royalty.',
  sunflower: 'The prize sunflower, wilting theatrically. She needs shade, fast.',
  haystack: 'A haystack with a honey pot on top, like a golden cherry.',
  windmill: 'The farm windmill grinds clouds into weather. Mostly sunshine.',
  'back-lift': 'The balloon lift back to the Sky Post office.',
  gerald: 'Gerald the toll goat. Horns polished, sweater pressed, toll non-negotiable.',
  'toll-booth': 'The toll booth. The price list is painted, laminated, and final.',
  'parcel-cart': 'The last parcel, ribboned and ready for the far cloud.',
  'rainbow-postbox': 'The rainbow postbox. Last post before lunch, sparkles included.',
  'back-farm': 'The path back to Sunflower Farm.',
};

// One entry point for every click on a hotspot, verb and item aware.
export function interact(state, hotspot, fx) {
  const verb = state.selectedItem ? 'use-item' : state.verb;
  const id = hotspot.id;
  state.moves += 1;

  if (verb === 'use-item') return useItemOn(state, state.selectedItem, id, fx);
  if (verb === 'talk') return talkTo(state, id, fx);
  if (verb === 'take') return takeFrom(state, id, fx);
  if (verb === 'use') return useHotspot(state, id, fx);
  pipSays(state, LOOK_LINES[id] || 'Worth a look.');
}

function talkTo(state, id, fx) {
  if (id === 'mrs-bee') return talkToMrsBee(state, fx);
  if (id === 'farmer-mole') return talkToFarmerMole(state, fx);
  if (id === 'gerald') return talkToTollGoat(state, fx);
  const lines = {
    sunflower: 'Pip: "Hang on, tall friend. Shade is coming." The sunflower droops gratefully.',
    postbox: 'Pip: "Anything for me?" The postbox says nothing, professionally.',
    balloon: 'Pip: "Farm, please." The balloon sways in what might be agreement.',
    'rainbow-postbox': 'Pip: "One last parcel, coming through." The postbox sparkles.',
  };
  pipSays(state, lines[id] || LOOK_LINES[id]);
}

function takeFrom(state, id, fx) {
  if (id === 'stamp-desk' && !hasItem(state, 'stamp-sheet')) {
    giveItem(state, 'stamp-sheet');
    state.flags.stampsTaken = true;
    fx.sound('pop');
    fx.toast('Got the stamp sheet!');
    return pipSays(state, 'Rainbow stamps, acquired. For luck, mostly.');
  }
  if (id === 'letter' && !state.flags.letterSealed) {
    return pipSays(state, 'Unsealed letters do not fly. Mrs Bee\u2019s rule number one.');
  }
  if (id === 'haystack' && state.flags.sunflowerShaded && !hasItem(state, 'honey-jar') && !state.flags.tollPaid) {
    giveItem(state, 'honey-jar');
    fx.sound('pop');
    fx.toast('Got the honey jar!');
    return pipSays(state, 'Warm sunflower honey. Gerald does not stand a chance.');
  }
  pipSays(state, 'That stays where it is. Posties take letters, not scenery.');
}

function useHotspot(state, id, fx) {
  if (id === 'balloon') {
    if (!state.flags.letterSealed) {
      return say(state, 'Mrs Bee', 'Seal first, fly second, Pip! The letter is on my desk and your wax seal is in your strip.');
    }
    fx.travel('farm', 520);
    return pipSays(state, 'Balloon lift, up and over. Sunflower Farm, here I come!');
  }
  if (id === 'back-lift') { fx.travel('office', 980); return pipSays(state, 'Back to the office. Mrs Bee will want a report.'); }
  if (id === 'back-farm') { fx.travel('farm', 980); return pipSays(state, 'Back across to the farm.'); }
  if (id === 'rainbow-postbox') return deliverLastParcel(state, fx);
  if (id === 'sunflower' && state.flags.sunflowerShaded) {
    return pipSays(state, 'Standing tall in her coral shade. Best umbrella placement of my career.');
  }
  if (id === 'haystack' && state.flags.sunflowerShaded && !state.flags.tollPaid && !hasItem(state, 'honey-jar')) {
    return takeFrom(state, id, fx);
  }
  if (id === 'letter' && !state.flags.letterSealed) {
    return pipSays(state, 'It needs the wax seal. Click WAX SEAL in my strip, then the letter.');
  }
  pipSays(state, LOOK_LINES[id]);
}

function useItemOn(state, itemId, targetId, fx) {
  const f = state.flags;
  if (itemId === 'wax-seal' && targetId === 'letter' && !f.letterSealed) {
    f.letterSealed = true;
    giveItem(state, 'sealed-letter');
    stampDelivery(state);
    state.selectedItem = null;
    fx.sound('stamp');
    fx.toast('Delivery 1 of 3 stamped — letter sealed!');
    return say(state, 'Mrs Bee',
      'A perfect bee seal! Now the balloon lift to Sunflower Farm, and mind Farmer Mole\u2019s sunflower — she wilts dramatically.');
  }
  if (itemId === 'tiny-umbrella' && targetId === 'sunflower' && !f.sunflowerShaded) {
    f.sunflowerShaded = true;
    removeItem(state, 'tiny-umbrella');
    removeItem(state, 'sealed-letter');
    giveItem(state, 'honey-jar');
    giveItem(state, 'seed-packet');
    state.selectedItem = null;
    fx.sound('chime');
    fx.toast('Sunflower shaded! Got honey + seeds');
    return say(state, 'Farmer Mole',
      'SHADE! She stands! Letter received, round stamped, and here is my honey for Gerald plus seeds for spring. ' +
      'The bridge path is past the haystack, Pip — follow the sparkles!');
  }
  if (itemId === 'honey-jar' && (targetId === 'gerald' || targetId === 'toll-booth')) {
    state.selectedItem = null;
    return payToll(state, fx);
  }
  if (itemId === 'stamp-sheet' && targetId === 'gerald') {
    return say(state, 'Gerald', 'Stamps are not honey, Pip. Pretty, but not honey. The sign is painted and everything.');
  }
  if (itemId === 'seed-packet' && targetId === 'sunflower') {
    return pipSays(state, 'Next spring\u2019s seeds. This spring\u2019s sunflower needs shade first.');
  }
  if (itemId === 'sealed-letter' && targetId === 'farmer-mole') {
    return say(state, 'Farmer Mole', 'My letter! But shade my sunflower first, Pip — she is wilting by the minute!');
  }
  pipSays(state, `The ${itemName(itemId).toLowerCase()} does not help there. Story first, combining second.`);
}

function deliverLastParcel(state, fx) {
  if (!state.flags.tollPaid) {
    return say(state, 'Gerald', 'HALT. The far cloud is past MY bridge, and the toll is one honey. Painted sign, remember?');
  }
  finishRound(state, fx);
}

// After the farm, the bridge is reached from the haystack path.
export function travelTargets(state) {
  return state.scene === 'farm' && state.flags.sunflowerShaded
    ? [{ id: 'to-bridge', label: 'Path to Rainbow Bridge', x: 1080, y: 430, w: 190, h: 110, walkX: 1080 }]
    : [];
}

export function goToBridge(state, fx) {
  fx.travel('bridge', 430);
  pipSays(state, 'Rainbow Bridge ahead. Gerald, be sweet. I brought sweetness.');
}
