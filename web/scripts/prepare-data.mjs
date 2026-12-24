import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const webRoot = path.resolve(import.meta.dirname, "..");
const repoRoot = path.resolve(webRoot, "..");
const publicDir = path.join(webRoot, "public");
const tafsirDir = path.join(publicDir, "tafsir");

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[’'`-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

mkdirSync(tafsirDir, { recursive: true });

const index = [];

for (let number = 1; number <= 114; number += 1) {
  const file = path.join(repoRoot, "surah", `${number}.json`);
  const surah = JSON.parse(readFileSync(file, "utf8"));
  const kemenag = surah.tafsir.id.kemenag;

  writeFileSync(
    path.join(tafsirDir, `${number}.json`),
    JSON.stringify({ name: kemenag.name, source: kemenag.source, ayahs: kemenag.text }),
  );

  for (const verse of surah.verses) {
    index.push({
      s: number,
      a: verse.number,
      t: normalize(`${verse.text} ${verse.translation_en} ${verse.translation_id}`),
    });
  }
}

writeFileSync(path.join(publicDir, "search-index.json"), JSON.stringify(index));

console.log(`Prepared tafsir for 114 surahs and ${index.length} ayahs of search index.`);
