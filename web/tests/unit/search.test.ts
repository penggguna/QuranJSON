import { describe, expect, it } from "vitest";
import {
  matchesSurah,
  normalize,
  searchAyahs,
  snippet,
  type AyahIndexEntry,
  type SurahSearchable,
} from "../../lib/search";

const surah: SurahSearchable = {
  number: 1,
  name: "Al-Fatiha",
  arabic: "الفاتحة",
  english: "The Opening",
  indonesian: "Pembukaan",
};

describe("normalize", () => {
  it("lowercases, strips diacritics and collapses spaces", () => {
    expect(normalize("  Al-Fâtiha   Al  ")).toBe("al fatiha al");
    expect(normalize("بِسْمِ")).toBe("بسم");
  });
});

describe("matchesSurah", () => {
  it("matches every token across names, numbers and translations", () => {
    expect(matchesSurah(surah, ["fatiha"])).toBe(true);
    expect(matchesSurah(surah, ["opening"])).toBe(true);
    expect(matchesSurah(surah, ["1"])).toBe(true);
    expect(matchesSurah(surah, ["pembukaan"])).toBe(true);
    expect(matchesSurah(surah, ["فاتحة"])).toBe(true);
    expect(matchesSurah(surah, ["opening", "fatiha"])).toBe(true);
    expect(matchesSurah(surah, ["opening", "cow"])).toBe(false);
  });
});

describe("searchAyahs", () => {
  const index: AyahIndexEntry[] = [
    { s: 1, a: 1, t: "in the name of allah the entirely merciful" },
    { s: 2, a: 255, t: "allah there is no deity except him the living" },
    { s: 112, a: 1, t: "say he is allah the one" },
  ];

  it("returns only matching ayahs and respects the limit", () => {
    expect(searchAyahs(index, "allah")).toHaveLength(3);
    expect(searchAyahs(index, "allah the")).toHaveLength(3);
    expect(searchAyahs(index, "allah living")).toHaveLength(1);
    expect(searchAyahs(index, "allah", 2)).toHaveLength(2);
    expect(searchAyahs(index, "  ")).toHaveLength(0);
    expect(searchAyahs(index, "nonexistent")).toHaveLength(0);
  });
});

describe("snippet", () => {
  it("centers on the first match and marks truncation", () => {
    const text = "a".repeat(200) + " needle " + "b".repeat(200);
    const cut = snippet(text, "needle", 80);
    expect(cut).toContain("needle");
    expect(cut.startsWith("…")).toBe(true);
    expect(cut.endsWith("…")).toBe(true);
  });
});
