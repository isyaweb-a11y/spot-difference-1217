// Warung Sebelum Hujan — hand-in program (Node 22, standard library only).
//
// The game itself lives in game/ as one self-contained page: a canvas-drawn
// Indonesian coffee stall shown at 17:42 before the rain and 18:07 after it,
// three rounds of story differences, no network and no dependencies.
// This program copies game/ and screenshots/ to the output directory and
// writes dossier.json with the kit's vendored library, which is the summary
// the judge reads. Locally:  MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const part of ["game", "screenshots"]) {
  const from = join(root, part);
  if (!existsSync(from)) throw new Error(`missing ${part}/ beside main.ts`);
  mkdirSync(join(out, part), { recursive: true });
  cpSync(from, join(out, part), { recursive: true });
}

// Caps the sealed scorer enforces: at most 4 screenshots of 256 KiB each,
// a bounded game tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Warung Sebelum Hujan: game, screenshots and dossier written to", out);
