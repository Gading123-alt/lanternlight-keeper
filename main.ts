// Lanternlight — the entrypoint: hand the game in. It copies game/ and
// screenshots/ from this repository into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts, so the
// gate can rebuild the same dossier byte for byte. Node 22, stdlib only.
import { chmodSync, cpSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// /output is a mount point owned by root: the grader's user (65534) cannot
// remove, rename or chmod it, so clear only the entries inside it — never
// the directory itself (rmSync(outputDir) fails EACCES and exits 1).
// /output starts empty in the grader, so this loop is a no-op there.
// Entries copied out of the read-only repo keep their 0444/0555 modes, so
// make each entry writable before removing it.
const makeWritable = (path: string): void => {
  const st = lstatSync(path);
  if (st.isDirectory()) {
    for (const entry of readdirSync(path)) makeWritable(join(path, entry));
    chmodSync(path, 0o755);
  } else if (st.isFile()) {
    chmodSync(path, 0o644);
  }
};
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  const path = join(outputDir, entry);
  makeWritable(path);
  rmSync(path, { recursive: true, force: true });
}

cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

// Files copied out of the read-only repo keep their 0444 mode and
// directories their 0555 mode; the grader reads /output as another user, so
// leave every file 0644 and every directory 0755 — dossier.json too, since
// writeFileSync follows the process umask and could land 0600/0660.
const normalizeModes = (dir: string): void => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      normalizeModes(path);
      chmodSync(path, 0o755);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
};
normalizeModes(outputDir);

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
const dossierPath = join(outputDir, 'dossier.json');
writeFileSync(dossierPath, dossier);
chmodSync(dossierPath, 0o644);
console.log(`dossier.json written (${dossier.length} bytes)`);
