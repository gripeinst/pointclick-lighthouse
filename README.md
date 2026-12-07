# The Last Light

A short point-and-click game set in the lamp room of a lighthouse, three nights before the relief ship.

![The lamp room of The Last Light](screenshots/1-cover.jpg)

The keeper has one job: light the lamp before the *Mercy* runs onto the rocks. The chest holds a matchbox and a blue oil can. The logbook holds the order. The lens holds the light.

Play offline in a desktop browser: open `game/index.html` from any static server. Click the three hotspots, pick up the two objects in your pockets, and use them on the lens. Keyboard `1` / `2` select an object, `Esc` puts it away, `R` starts over.

## How it is made

Everything is painted on one 1280×720 canvas from gradients and paths — no images, fonts, libraries or network requests:

- `game/src/scene.js` — the stone room, arched storm window, sea and ship, Fresnel drum, keeper, chest, desk and the beam.
- `game/src/ui.js` — hotspot rings and labels, dialogue panel, pocket strip, hint line, win banner and title card.
- `game/src/state.js` — hotspots, items, state-dependent dialogue, the oil-then-match order, and the win.
- `game/src/shots.js` — deterministic staging for the three screenshots (`?shot=cover|chest|lit`).
- `game/src/brush.js`, `game/src/rng.js` — shared canvas brushes and seeded noise.
- `game/src/main.js` — the loop, pointer and keyboard input, letterboxing.
- `main.ts` — copies `game/` and `screenshots/` to the output and writes the dossier with the vendored `buildDossier`.

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/gripeinst/pointclick-lighthouse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/gripeinst/pointclick-lighthouse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

MIT licensed. No external assets, fonts, libraries or network requests: every painting is drawn by `game/src/scene.js` on a single canvas.
