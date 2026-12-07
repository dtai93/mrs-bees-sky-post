// dialogue.js — every conversation in the game, with choices that remember.
// NPC lines change after Pip helps: the world keeps receipts.
import { giveItem, hasItem, removeItem, stampDelivery } from './state.js';

export function say(state, speaker, text, choices = null) {
  state.dialogue = { speaker, text, choices, shown: 0, born: performance.now() };
}

export function pipSays(state, text) {
  say(state, 'Pip', text);
}

export function talkToMrsBee(state, fx) {
  const f = state.flags;
  if (!f.metMrsBee) {
    f.metMrsBee = true;
    say(state, 'Mrs Bee',
      'Morning, Pip! Three deliveries before lunch: my letter to Farmer Mole, ' +
      'a sunflower that needs help, and the last parcel over the rainbow. Seal first, fly second!',
      [
        { label: 'Seal first, fly second. Got it!', run: (s) => pipSays(s, 'Seal first, fly second. The wax seal is already in my satchel.') },
        { label: 'What if the goat is grumpy again?', run: (s) => say(s, 'Mrs Bee', 'Gerald is ALWAYS grumpy. That is why the toll is honey, dear. Sweetness melts goats.') },
        { label: 'Can I have a stamp sheet for luck?', run: (s) => {
            if (!hasItem(s, 'stamp-sheet')) {
              giveItem(s, 'stamp-sheet');
              fx.toast('Got the stamp sheet!');
            }
            say(s, 'Mrs Bee', 'Take the rainbow sheet off my desk. For luck, and for Gerald, if he asks nicely. He will not.');
          } },
      ]);
    return;
  }
  if (!f.letterSealed) {
    say(state, 'Mrs Bee', 'The letter on my desk, Pip. Wax seal, firm press, bee side up. Then the balloon lift to the farm.');
    return;
  }
  say(state, 'Mrs Bee',
    `That is ${f.delivered} of 3 stamped. The sky is clear, the sun is smiling, and lunch is getting closer. Fly, dear!`);
}

export function talkToFarmerMole(state, fx) {
  const f = state.flags;
  if (!f.sunflowerShaded) {
    say(state, 'Farmer Mole',
      'Pip! My prize sunflower is wilting in this sun, and my paws are too small for shade. ' +
      'Your letter can wait one minute — she cannot!',
      [
        { label: 'I carry shade. Tiny, coral, opens fast.', run: (s) => pipSays(s, 'Tiny umbrella, reporting for duty. Click it in my strip, then click the sunflower.') },
        { label: 'Have you tried asking the sun nicely?', run: (s) => say(s, 'Farmer Mole', 'I did. He smiled wider. The sun is a terrible negotiator.') },
        { label: 'Your letter is sealed with a bee, by the way.', run: (s) => say(s, 'Farmer Mole', 'A bee seal! Fancy. Shade my sunflower and I will stamp your round myself.') },
      ]);
    return;
  }
  say(state, 'Farmer Mole',
    'Look at her, standing tall in her coral shade. Take my honey for Gerald, and seeds for next spring. You are a proper postie, Pip.');
  void fx;
}

export function talkToTollGoat(state, fx) {
  const f = state.flags;
  if (f.tollPaid) {
    say(state, 'Gerald',
      'Honey received, barrier up, rainbow open. Tell Mrs Bee Gerald says... thank you. Do not tell anyone I said that.');
    return;
  }
  say(state, 'Gerald',
    'HALT. Rainbow Bridge toll: one honey, exactly one crossing. No honey, no crossing. ' +
    'I do not make the rules. I DO make the rules.',
    [
      { label: 'What if I fly over the bridge?', run: (s) => say(s, 'Gerald', 'Then I shall be very impressed, and still charge you on the way back.') },
      { label: 'Mrs Bee sends her regards.', run: (s) => say(s, 'Gerald', 'Mrs Bee sends regards and never honey. One honey, Pip. The sign is painted and everything.') },
      { label: hasItem(state, 'honey-jar') ? 'One honey, exactly as painted.' : 'I will fetch your honey.',
        run: (s) => {
          if (hasItem(s, 'honey-jar')) payToll(s, fx);
          else pipSays(s, 'Farmer Mole keeps honey on his haystack. Shade first, honey second.');
        } },
    ]);
}

export function payToll(state, fx) {
  if (state.flags.tollPaid) return;
  removeItem(state, 'honey-jar');
  state.flags.tollPaid = true;
  state.flags.honeyGiven = true;
  stampDelivery(state);
  fx.sound('stamp');
  fx.toast('Delivery 2 of 3 stamped — toll paid!');
  say(state, 'Gerald',
    'Sunflower honey... still warm. Barrier UP. Cross, little postie, and mind the sparkles. They tickle.');
}

export function finishRound(state, fx) {
  if (state.flags.finished) return;
  state.flags.finished = true;
  stampDelivery(state);
  fx.sound('fanfare');
  fx.toast('Delivery 3 of 3 — round complete!');
  say(state, 'Mrs Bee (by sky-mail)',
    'Three of three stamped before lunch! Letter sealed, sunflower shaded, goat sweetened, ' +
    'rainbow crossed. Pip, you are officially the Sky Post postie of the day. Lunch is on me — honey sandwiches!',
    [
      { label: 'Play the morning round again', run: (s) => fx.restart() },
      { label: 'Stay and enjoy the rainbow', run: (s) => pipSays(s, 'Best office view in the sky. Same time tomorrow, Gerald?') },
    ]);
}
