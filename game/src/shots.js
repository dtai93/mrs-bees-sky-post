// shots.js — screenshot states (?shot=cover|farm|bridge|ending).
// Each is a real moment reachable in play, staged with its dialogue open,
// hotspots labelled, and at least two objects in the inventory strip.
import { say } from './dialogue.js';

export function applyShotState(state, shot) {
  if (shot === 'cover') {
    state.scene = 'office';
    state.verb = 'use';
    state.selectedItem = 'wax-seal';
    state.hover = 'letter';
    state.inventory = ['wax-seal', 'tiny-umbrella', 'stamp-sheet'];
    state.pip.x = 505; state.pip.facing = -1;
    state.flags.metMrsBee = true;
    say(state, 'Mrs Bee',
      'Three deliveries before lunch, Pip! Seal my letter for Farmer Mole first — wax seal, firm press, bee side up!');
  } else if (shot === 'farm') {
    state.scene = 'farm';
    state.verb = 'talk';
    state.selectedItem = 'tiny-umbrella';
    state.hover = 'sunflower';
    state.inventory = ['tiny-umbrella', 'sealed-letter', 'stamp-sheet'];
    state.flags.letterSealed = true;
    state.flags.delivered = 1;
    state.pip.x = 470; state.pip.facing = 1;
    say(state, 'Farmer Mole',
      'Pip! My prize sunflower is wilting in this sun. Your letter can wait one minute — she cannot!',
      [
        { label: 'I carry shade. Tiny, coral, opens fast.', run: () => {} },
        { label: 'Have you tried asking the sun nicely?', run: () => {} },
        { label: 'Your letter is sealed with a bee, by the way.', run: () => {} },
      ]);
  } else if (shot === 'bridge') {
    state.scene = 'bridge';
    state.verb = 'use';
    state.selectedItem = 'honey-jar';
    state.hover = 'gerald';
    state.inventory = ['honey-jar', 'seed-packet', 'stamp-sheet'];
    state.flags.letterSealed = true;
    state.flags.sunflowerShaded = true;
    state.flags.delivered = 1;
    state.pip.x = 575; state.pip.facing = 1;
    say(state, 'Gerald',
      'HALT. Rainbow Bridge toll: one honey, exactly one crossing. I do not make the rules. I DO make the rules.',
      [
        { label: 'What if I fly over the bridge?', run: () => {} },
        { label: 'Mrs Bee sends her regards.', run: () => {} },
        { label: 'One honey, exactly as painted.', run: () => {} },
      ]);
  } else if (shot === 'ending') {
    state.scene = 'bridge';
    state.verb = 'look';
    state.hover = 'rainbow-postbox';
    state.inventory = ['seed-packet', 'stamp-sheet', 'wax-seal'];
    state.flags.letterSealed = true;
    state.flags.sunflowerShaded = true;
    state.flags.tollPaid = true;
    state.flags.honeyGiven = true;
    state.flags.delivered = 3;
    state.flags.finished = true;
    state.pip.x = 940; state.pip.facing = 1;
    say(state, 'Mrs Bee (by sky-mail)',
      'Three of three stamped before lunch! Letter sealed, sunflower shaded, goat sweetened, rainbow crossed. Lunch is on me!',
      [
        { label: 'Play the morning round again', run: () => {} },
        { label: 'Stay and enjoy the rainbow', run: () => {} },
      ]);
  } else {
    return false;
  }
  // screenshots show the full line at once, no typewriter half-text
  state.dialogue.shown = state.dialogue.text.length;
  return true;
}
