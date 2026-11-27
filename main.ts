// Beacon — Black Friday deal finder (make.fun black-friday-deal-finder-01).
// The entrypoint the grader runs (Node 22, standard library only). It hands
// the site in: copies app/ and screenshots/ from beside this file to /output
// and writes /output/dossier.json with the vendored make.fun library. The site
// itself is plain static files in app/ (index.html, style.css, main.js,
// views.js, filters.js, data.js) and loads nothing over the network; each deal
// links out to its store.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly, before writing anything, if the site or its screenshots are
// missing: a half-written /output would grade as a broken entry, and a clear
// error names the missing directory instead of a cryptic copy failure.
for (const dir of ['app', 'screenshots']) {
  if (!existsSync(join(here, dir))) throw new Error(`Beacon: missing ${dir}/ beside main.ts — nothing to hand in`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in app/
// or 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
