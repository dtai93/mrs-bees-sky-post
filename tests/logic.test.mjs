// logic.test.mjs — headless checks for the puzzle chain. Run: node tests/logic.test.mjs
import assert from 'node:assert';
import { createGameState, currentObjective, hasItem, hintFor } from '../game/src/state.js';
import { HOTSPOTS, interact } from '../game/src/puzzles.js';
import { combineItems } from '../game/src/inventory.js';

const fx = { sound() {}, toast() {}, travel(scene) { state.scene = scene; }, restart() {} };
let state = createGameState();
const hot = (scene, id) => HOTSPOTS[scene].find((h) => h.id === id);

// start: two objects in the strip, objective names the seal
assert.deepEqual(state.inventory, ['wax-seal', 'tiny-umbrella']);
assert.match(currentObjective(state), /Seal the morning letter/);
assert.match(hintFor(state), /sealed/);

// balloon refuses before sealing (story gate)
state.verb = 'use';
interact(state, hot('office', 'balloon'), fx);
assert.equal(state.scene, 'office');

// seal the letter with the wax seal
state.selectedItem = 'wax-seal';
interact(state, hot('office', 'letter'), fx);
assert.equal(state.flags.letterSealed, true);
assert.equal(state.flags.delivered, 1);
assert.ok(hasItem(state, 'sealed-letter'));

// now the balloon flies
state.verb = 'use';
interact(state, hot('office', 'balloon'), fx);
assert.equal(state.scene, 'farm');

// umbrella on the sunflower: shade, honey and seeds, letter handed over
state.selectedItem = 'tiny-umbrella';
interact(state, hot('farm', 'sunflower'), fx);
assert.equal(state.flags.sunflowerShaded, true);
assert.ok(hasItem(state, 'honey-jar'));
assert.ok(hasItem(state, 'seed-packet'));
assert.ok(!hasItem(state, 'sealed-letter'));

// postbox refuses before the toll
state.scene = 'bridge';
state.verb = 'use'; state.selectedItem = null;
interact(state, hot('bridge', 'rainbow-postbox'), fx);
assert.equal(state.flags.finished, false);

// stamps do not pay a goat; honey does
state.selectedItem = 'stamp-sheet';
interact(state, hot('bridge', 'gerald'), fx);
assert.equal(state.flags.tollPaid, false);
state.selectedItem = 'honey-jar';
interact(state, hot('bridge', 'gerald'), fx);
assert.equal(state.flags.tollPaid, true);
assert.equal(state.flags.delivered, 2);

// last parcel finishes the round at 3 of 3
state.verb = 'use'; state.selectedItem = null;
interact(state, hot('bridge', 'rainbow-postbox'), fx);
assert.equal(state.flags.finished, true);
assert.equal(state.flags.delivered, 3);
assert.match(currentObjective(state), /lunch/);

// combinations are jokes, never dead ends
assert.match(combineItems(state, 'stamp-sheet', 'wax-seal'), /bee/);
assert.match(combineItems(state, 'honey-jar', 'tiny-umbrella'), /lollipop/);

console.log('logic tests: all passed (seal -> shade -> toll -> delivered)');
