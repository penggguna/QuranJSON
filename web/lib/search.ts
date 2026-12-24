export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[’'`-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface SurahSearchable {
  number: number;
  name: string;
  arabic: string;
  english: string;
  indonesian: string;
}

export function matchesSurah(surah: SurahSearchable, tokens: string[]): boolean {
  if (tokens.length === 0) {
    return true;
  }

  const haystack = normalize(
    `${surah.number} ${surah.name} ${surah.english} ${surah.indonesian} ${surah.arabic}`,
  );

  return tokens.every((token) => haystack.includes(token));
}

export interface AyahIndexEntry {
  s: number;
  a: number;
  t: string;
}

export function searchAyahs(
  entries: AyahIndexEntry[],
  query: string,
  limit = 30,
): AyahIndexEntry[] {
  const tokens = normalize(query)
    .split(" ")
    .filter((token) => token.length > 0);
  if (tokens.length === 0) {
    return [];
  }

  const results: AyahIndexEntry[] = [];
  for (const entry of entries) {
    if (tokens.every((token) => entry.t.includes(token))) {
      results.push(entry);
      if (results.length >= limit) {
        break;
      }
    }
  }

  return results;
}

export function snippet(text: string, query: string, length = 130): string {
  const first = normalize(query).split(" ")[0];
  const index = first ? text.indexOf(first) : -1;
  const start = Math.max(0, index - 40);
  const end = start + length;

  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}
