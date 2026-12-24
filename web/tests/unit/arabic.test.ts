import { describe, expect, it } from "vitest";
import { toArabicNumber, withAyahMarker } from "../../lib/arabic";

describe("toArabicNumber", () => {
  it("converts digits to Arabic-Indic numerals", () => {
    expect(toArabicNumber(1)).toBe("١");
    expect(toArabicNumber(255)).toBe("٢٥٥");
    expect(toArabicNumber(114)).toBe("١١٤");
  });
});

describe("withAyahMarker", () => {
  it("appends the end-of-ayah marker and number", () => {
    expect(withAyahMarker("بِسْمِ ٱللَّهِ", 1)).toBe("بِسْمِ ٱللَّهِ ۝١");
    expect(withAyahMarker("text", 286)).toBe("text ۝٢٨٦");
  });
});
