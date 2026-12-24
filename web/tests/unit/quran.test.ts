import { describe, expect, it } from "vitest";
import { getSurah, getSurahMeta } from "../../lib/quran";

describe("getSurahMeta", () => {
  it("lists all 114 surahs", () => {
    const meta = getSurahMeta();
    expect(meta).toHaveLength(114);
    expect(meta[0]?.name).toBe("Al-Fatiha");
    expect(meta[113]?.number_of_surah).toBe(114);
  });
});

describe("getSurah", () => {
  it("returns the verses, translations and recitations of a surah", () => {
    const surah = getSurah(1);
    expect(surah?.number_of_ayah).toBe(7);
    expect(surah?.verses).toHaveLength(7);
    expect(surah?.verses[0]?.translation_en.length).toBeGreaterThan(0);
    expect(surah?.verses[0]?.translation_id.length).toBeGreaterThan(0);
    expect(surah?.recitations.length).toBe(3);
    expect(surah?.tafsir.id.kemenag.text["1"]?.length).toBeGreaterThan(0);
  });

  it("rejects out-of-range surahs", () => {
    expect(getSurah(0)).toBeNull();
    expect(getSurah(115)).toBeNull();
    expect(getSurah(1.5)).toBeNull();
  });
});
