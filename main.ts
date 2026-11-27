// Menyerahkan situs Dompet Keluarga: menyalin app/ dan screenshots/
// dari repositori ini ke direktori output, lalu menulis dossier.json
// dari kedua folder itu dengan buildDossier dari vendor/makefun-frontend.ts.
// Dijalankan dua kali oleh grader; kedua jalanan menulis byte yang sama.
// Pustaka standar Node saja, tanpa jaringan. Di luar grader,
// MAKEFUN_OUTPUT_DIR menggantikan /output.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DOSSIER_MAX_BYTES } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Mulai dari output kosong supaya jalanan kedua tidak mewarisi sisa jalanan pertama.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

// Situs statis dan tangkapan layarnya, apa adanya.
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });

// Dossier dibangun dari isi repositori: teks dibatasi 160 KiB seperti aturan.
const dossier = await buildDossier(repoRoot, { text_max_bytes: 163840 });
if (dossier.length > DOSSIER_MAX_BYTES) {
  throw new Error(`dossier.json ${dossier.length} byte melebihi batas ${DOSSIER_MAX_BYTES}`);
}
writeFileSync(join(outputDir, "dossier.json"), dossier);
