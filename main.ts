// SakuKeluarga — program penyerahan entri (Node 22, pustaka standar saja).
//
// Tugas program ini: menyalin situs statis di app/ dan tangkapan layar di
// screenshots/ dari repositori ini ke direktori keluaran, lalu menulis
// dossier.json di sana dengan buildDossier dari vendor/makefun-frontend.ts.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Jalur tidak pernah dihitung dari direktori kerja saat ini: akar repositori
// diambil dari lokasi berkas ini sendiri (import.meta.url), dengan
// $MAKEFUN_INPUT_DIR sebagai pengganti bila disetel — supaya program tetap
// jalan apa pun direktori kerja gradernya.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = process.env.MAKEFUN_INPUT_DIR
  ? resolve(process.env.MAKEFUN_INPUT_DIR)
  : fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// Batas-batas yang dipakai scorer (lihat RULES.txt): teks dossier dibatasi
// 160 KiB; paling banyak 4 tangkapan layar, masing-masing paling besar 256 KiB;
// app/ paling banyak 993 berkas dan direktori dan 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
