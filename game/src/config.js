// config.js — stage size, palette and tuning for Mrs Bee's Sky Post.
// One sunny palette everywhere: sky blue, honey yellow, coral red, leaf green.
export const STAGE_W = 1280;
export const STAGE_H = 800;
export const SCENE_H = 612;          // painted scene band, HUD lives below it
export const DIALOGUE_Y = 620;       // dialogue box top
export const BAR_Y = 716;            // verb + inventory strip top

export const PALETTE = {
  ink: '#4a2c1a',        // warm brown outline, never pure black
  inkSoft: '#6b4630',
  skyTop: '#4fc3f7',
  skyMid: '#9fe3fb',
  skyLow: '#e8fbff',
  sun: '#ffd93b',
  sunCore: '#fff3a6',
  cloud: '#ffffff',
  cloudShade: '#d9f2fc',
  grass: '#7ed957',
  grassDark: '#4caf50',
  grassLight: '#b8f28d',
  honey: '#ffb703',
  honeyDark: '#f59e0b',
  coral: '#ff6b6b',
  coralDark: '#e63946',
  teal: '#118ab2',
  tealDark: '#0b5d7a',
  cream: '#fff8e7',
  paper: '#fffdf4',
  wood: '#b07d4f',
  woodDark: '#8a5a33',
  pink: '#ff9ecb',
  purple: '#9b5de5',
};

export const FONT = {
  title: '900 34px "Trebuchet MS", "Segoe UI", sans-serif',
  chip: '800 19px "Trebuchet MS", "Segoe UI", sans-serif',
  label: '800 17px "Trebuchet MS", "Segoe UI", sans-serif',
  dialogue: '600 23px "Trebuchet MS", "Segoe UI", sans-serif',
  speaker: '900 19px "Trebuchet MS", "Segoe UI", sans-serif',
  verb: '900 21px "Trebuchet MS", "Segoe UI", sans-serif',
  small: '700 15px "Trebuchet MS", "Segoe UI", sans-serif',
};

export const VERBS = [
  { id: 'look', label: 'LOOK', key: 'l', icon: 'eye' },
  { id: 'talk', label: 'TALK', key: 't', icon: 'chat' },
  { id: 'use', label: 'USE', key: 'u', icon: 'hand' },
  { id: 'take', label: 'TAKE', key: 'k', icon: 'grab' },
];

export const WALK_SPEED = 460;       // px per second, Pip flies briskly
export const BOB_AMPLITUDE = 7;      // idle hover bob
export const TYPE_MS_PER_CHAR = 14;  // dialogue typewriter
