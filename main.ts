import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { DOSSIER_MAX_BYTES, buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const folders = ["app", "screenshots"] as const;

// Never remove the output directory itself: in the grading container it
// is a mounted volume, and removing a mount point fails. Only the two
// folders inside it are replaced, so re-runs stay safe and idempotent.
mkdirSync(outputDir, { recursive: true });

for (const folder of folders) {
  const source = join(repoDir, folder);
  const target = join(outputDir, folder);
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
  }
  cpSync(source, target, { recursive: true });
}

const indexHtml = join(outputDir, "app", "index.html");
if (!existsSync(indexHtml)) {
  throw new Error(`missing app/index.html in output directory: ${outputDir}`);
}

const dossier = await buildDossier(outputDir, {
  text_max_bytes: 163840,
  image_max_bytes: 262144,
  images_max_count: 4,
  app_max_files: 993,
  app_max_bytes: 16777216,
});

if (dossier.byteLength > DOSSIER_MAX_BYTES) {
  throw new Error(
    `dossier too large: ${dossier.byteLength} bytes exceeds ${DOSSIER_MAX_BYTES}`,
  );
}

writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`wrote dossier.json (${dossier.byteLength} bytes) to ${outputDir}`);
