// Deterministic staging for the three screenshots: each ?shot= scene is a real
// render of the game's own code with the state set as if the player had clicked.
import { OPENING_LINE } from './state.js';

export function applyShot(state, name) {
  state.title = false;

  if (name === 'cover') {
    // Both objects collected, lens still dark, the lens ring hovered.
    state.chestOpen = true;
    state.taken.oil = true;
    state.taken.match = true;
    state.oiled = false;
    state.lit = false;
    state.selected = null;
    state.hover = 'lens';
    state.hoverItem = null;
    state.dialogue = { speaker: 'KEEPER', text: OPENING_LINE };
    state.hint = 'Click a glowing ring to look closer.';
    return state;
  }

  if (name === 'chest') {
    state.chestOpen = true;
    state.taken.oil = true;
    state.taken.match = true;
    state.oiled = false;
    state.lit = false;
    state.selected = null;
    state.hover = 'logbook';
    state.dialogue = { speaker: 'KEEPER', text: 'A matchbox and a blue oil can. M. left them for me.' };
    state.hint = 'M. wrote the order in the logbook. Oil the wick before you strike.';
    return state;
  }

  if (name === 'lit') {
    state.chestOpen = true;
    state.taken.oil = true;
    state.taken.match = true;
    state.oiled = true;
    state.lit = true;
    state.selected = null;
    state.hover = null;
    state.banner = 1;
    state.notes = ['chest', 'logbook', 'oiled', 'lit'];
    state.dialogue = { speaker: 'KEEPER', text: "The Mercy sees us. She's turning for the harbour." };
    state.hint = 'The light holds. Press R to begin the night again.';
    return state;
  }

  return state;
}
