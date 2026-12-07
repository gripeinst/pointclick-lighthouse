// The game's memory: what the keeper has found, which object is in hand, what
// he says about it, and the three hotspots that answer a click.

export const VIEW = { width: 1280, height: 720 };

export const HOTSPOTS = [
  { id: 'chest', label: 'CHEST', x: 195, y: 455, r: 56, hit: 82 },
  { id: 'logbook', label: 'LOGBOOK', x: 1085, y: 445, r: 50, hit: 74 },
  { id: 'lens', label: 'LENS', x: 820, y: 334, r: 76, hit: 96 },
];

// Pocket slots: click or press 1 / 2. Each slot's centre is also its hit point.
export const ITEMS = [
  { id: 'oil', name: 'Oil can', short: 'OIL CAN', slotX: 904, slotY: 620 },
  { id: 'match', name: 'Matchbox', short: 'MATCHBOX', slotX: 1080, slotY: 620 },
];

export const OPENING_LINE = "Three nights dark. If the lamp doesn't burn, the Mercy runs onto the rocks.";

const KEEPER = 'KEEPER';

export function createGameState() {
  return {
    title: true,
    chestOpen: false,
    oiled: false,
    lit: false,
    taken: { oil: false, match: false },
    selected: null,
    hover: null,
    hoverItem: null,
    dialogue: { speaker: KEEPER, text: OPENING_LINE },
    hint: 'Click a glowing ring to look closer.',
    banner: 0,
    notes: [],
    flashes: [],
  };
}

function say(state, text, speaker = KEEPER) {
  state.dialogue = { speaker, text };
}

export function computeHint(state) {
  if (state.lit) return 'The light holds. Press R to begin the night again.';
  if (state.selected === 'oil') {
    return state.oiled
      ? 'The wick is already wet. Put the can away and find a spark.'
      : 'Oil can in hand — click the LENS to oil the wick.';
  }
  if (state.selected === 'match') {
    return state.oiled
      ? 'Matchbox in hand — click the LENS to strike.'
      : 'The wick is dry. Oil it first, then strike.';
  }
  if (!state.chestOpen) return 'Click a glowing ring to look closer.';
  if (!state.oiled) return 'M. wrote the order in the logbook. Oil the wick before you strike.';
  return 'The wick is oiled. Take the matchbox and strike.';
}

export function selectItem(state, id) {
  if (!state.taken[id]) {
    state.selected = null;
    say(state, "That pocket's empty. The chest by the window might have something.");
    state.hint = computeHint(state);
    return;
  }
  state.selected = state.selected === id ? null : id;
  state.hint = computeHint(state);
  if (state.selected === 'oil') say(state, "The blue can. M.'s label is still on it: WICK FIRST.");
  if (state.selected === 'match') say(state, 'A dry matchbox, kept in the chest out of the spray.');
}

export function interact(state, id) {
  if (id === 'chest') {
    if (!state.chestOpen) {
      state.chestOpen = true;
      state.taken.oil = true;
      state.taken.match = true;
      state.notes.push('chest');
      say(state, 'A matchbox and a blue oil can. M. left them for me.');
    } else if (state.lit) {
      say(state, "M.'s kit, empty now. The sea has our answer.");
    } else if (state.oiled) {
      say(state, 'Oil in the wick, match in my pocket. M. would have smiled.');
    } else {
      say(state, "M.'s kit. Matches, and the blue can I thought I'd lost.");
    }
  } else if (id === 'logbook') {
    state.notes.push('logbook');
    if (state.lit) {
      say(state, "The last entry, and a new one under it: 'The light held.' — signed, this time, by me.");
    } else if (state.oiled) {
      say(state, "'Oil the wick before you strike.' Oiled. The rest is one match away.");
    } else {
      say(state, "Last entry: 'Oil the wick before you strike. — M.'");
    }
  } else if (id === 'lens') {
    if (state.lit) {
      say(state, "The Mercy sees us. She's turning for the harbour.");
    } else if (state.selected === 'oil') {
      state.selected = null;
      if (state.oiled) {
        say(state, 'The wick is already wet. Another drop would only drown the flame.');
      } else {
        state.oiled = true;
        state.notes.push('oiled');
        say(state, 'The wick is oiled. Now a spark.');
      }
    } else if (state.selected === 'match') {
      state.selected = null;
      if (state.oiled) {
        state.lit = true;
        state.banner = 0.001;
        state.notes.push('lit');
        say(state, "The Mercy sees us. She's turning for the harbour.");
      } else {
        say(state, 'The wick is dry. A spark would only catch the brass.');
      }
    } else if (state.oiled) {
      say(state, 'Oiled and ready. One spark now, and the sea will know us.');
    } else if (state.taken.match) {
      say(state, 'Match in my pocket, wick still dry. Oil first — M. was plain about that.');
    } else {
      say(state, 'The great lens waits, dark as the sea. It will need oil, then fire.');
    }
  } else if (id === 'window') {
    if (state.lit) say(state, "The Mercy's lights are moving. Three lamps, and every one of them ours.");
    else if (state.notes.includes('chest')) say(state, "Rain on the glass, and the Mercy's three lights low in the weather. Not long now.");
    else say(state, "The Mercy's lights. Three of them, and the sea between.");
  } else if (id === 'keeper') {
    if (state.lit) say(state, 'Three nights I kept this coat on. Tonight I can take it off.');
    else if (state.oiled) say(state, 'M. would strike it without a word. I talk too much.');
    else if (state.notes.includes('logbook')) say(state, "M.'s hand. I'd know the loop of that M. anywhere.");
    else say(state, 'The lamp is the whole job. Everything else is waiting.');
  }
  state.hint = computeHint(state);
  return state.dialogue;
}

export function resetGame(state) {
  const fresh = createGameState();
  fresh.title = false;
  fresh.dialogue = { speaker: KEEPER, text: 'Three nights dark. The chest first, then the logbook.' };
  fresh.hint = computeHint(fresh);
  Object.assign(state, fresh);
  return state;
}

export function hotspotAt(state, x, y) {
  for (const spot of HOTSPOTS) {
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.hit * spot.hit) return spot.id;
  }
  // Two quiet corners of the room also answer, without a ring.
  if (x > 70 && x < 470 && y > 60 && y < 420) return 'window';
  if (x > 555 && x < 715 && y > 240 && y < 545) return 'keeper';
  return null;
}

export function itemAt(x, y) {
  for (const item of ITEMS) {
    if (Math.abs(x - item.slotX) <= 40 && Math.abs(y - item.slotY) <= 38) return item.id;
  }
  return null;
}
