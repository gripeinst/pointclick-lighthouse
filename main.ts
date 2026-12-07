// THE LAST LIGHT — hand-in program (Node 22, standard library only).
// Copies the playable game in game/ and its screenshots beside this file to
// /output (or $MAKEFUN_OUTPUT_DIR locally), then writes /output/dossier.json
// with the kit's vendored buildDossier. No network, no install, no build step.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(join(out, 'game'), { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const shots = join(here, 'screenshots');
if (existsSync(shots)) {
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

// The sealed scorer's caps: the same ones the kit's starter declares.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log(`The Last Light handed in: ${out}`);
