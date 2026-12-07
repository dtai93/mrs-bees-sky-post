// state.js — the whole game state in one plain object, plus objective logic.
// Flags remember what Pip did; NPCs read them back, so the world remembers.
export function createGameState() {
  return {
    scene: 'office',            // office | farm | bridge
    verb: 'look',
    selectedItem: null,         // inventory item id armed for USE
    inventory: ['wax-seal', 'tiny-umbrella'],
    flags: {
      metMrsBee: false,
      letterSealed: false,
      stampsTaken: false,
      sunflowerShaded: false,
      honeyGiven: false,
      tollPaid: false,
      delivered: 0,             // stamped deliveries, goal is 3
      finished: false,
    },
    pip: { x: 640, y: 470, targetX: null, facing: 1, pending: null },
    dialogue: null,             // {speaker, text, choices:[{label, run}], shown}
    hover: null,                // hotspot id under the cursor
    hoverItem: null,
    hintLevel: 0,
    toast: null,                // {text, until}
    startedAt: Date.now(),
    moves: 0,
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function giveItem(state, itemId) {
  if (!hasItem(state, itemId)) state.inventory.push(itemId);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

export function stampDelivery(state) {
  state.flags.delivered = Math.min(3, state.flags.delivered + 1);
  return state.flags.delivered;
}

// The objective pill always names the next story beat, never a dead end.
export function currentObjective(state) {
  const f = state.flags;
  if (f.finished) return 'All three deliveries stamped — lunch at last!';
  if (!f.letterSealed) return 'Seal the morning letter for Farmer Mole';
  if (state.scene === 'office') return 'Ride the balloon lift to Sunflower Farm';
  if (!f.sunflowerShaded) return 'Help Farmer Mole with the wilting sunflower';
  if (state.scene === 'farm') return 'Cross to the Rainbow Bridge toll';
  if (!f.tollPaid) return 'Get past Gerald the toll goat';
  return 'Deliver the last parcel across the rainbow';
}

// Hints escalate: nudge, then point, then spell it out. Never a spoiler dump.
export function hintFor(state) {
  const f = state.flags;
  const lines = !f.letterSealed
    ? ['Mrs Bee keeps saying the letter must be sealed before it flies.',
       'Your wax seal is in the inventory strip. Click it, then the letter.',
       'Click WAX SEAL in the strip, then click the unsigned letter on the desk.']
    : !f.sunflowerShaded
      ? ['Farmer Mole is wilting almost as much as his sunflower.',
         'Something you carry makes shade. It is small, and it opens.',
         'Click TINY UMBRELLA in the strip, then click the wilting sunflower.']
      : !f.tollPaid
        ? ['Gerald the goat guards the bridge, and goats love a sweet toll.',
           'Farmer Mole thanked you with something golden. Offer it.',
           'Click HONEY JAR in the strip, then click Gerald the toll goat.']
        : ['The rainbow is open and the last parcel is waiting.',
           'Walk Pip across the bridge to the parcel postbox.',
           'Click the rainbow postbox on the far cloud to finish the round.'];
  const line = lines[Math.min(state.hintLevel, lines.length - 1)];
  state.hintLevel += 1;
  return line;
}
