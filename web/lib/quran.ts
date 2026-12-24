import { readFileSync } from "node:fs";
import path from "node:path";

export interface SurahMeta {
  name: string;
  name_translations: { ar: string; en: string; id: string };
  number_of_ayah: number;
  number_of_surah: number;
  place: string;
  type: string;
}

export interface Recitation {
  name: string;
  audio_url: string;
}

export interface Verse {
  number: number;
  text: string;
  translation_en: string;
  translation_id: string;
}

interface TafsirSource {
  name: string;
  source: string;
  text: Record<string, string>;
}

export interface Surah extends SurahMeta {
  recitations: Recitation[];
  verses: Verse[];
  tafsir: {
    id: {
      kemenag: TafsirSource;
    };
  };
}

const dataRoot = path.join(process.cwd(), "..");

let metaCache: SurahMeta[] | null = null;
const surahCache = new Map<number, Surah>();

function readJson(file: string): unknown {
  try {
    return JSON.parse(readFileSync(file, "utf8")) as unknown;
  } catch {
    throw new Error(
      `Could not read ${file}. The website expects the Quran data (quran.json and surah/) in the repository root.`,
    );
  }
}

export function getSurahMeta(): SurahMeta[] {
  metaCache ??= readJson(path.join(dataRoot, "quran.json")) as SurahMeta[];
  return metaCache;
}

export function getSurah(number: number): Surah | null {
  if (!Number.isInteger(number) || number < 1 || number > 114) {
    return null;
  }

  const cached = surahCache.get(number);
  if (cached) {
    return cached;
  }

  const surah = readJson(path.join(dataRoot, "surah", `${number}.json`)) as Surah;
  surahCache.set(number, surah);
  return surah;
}
