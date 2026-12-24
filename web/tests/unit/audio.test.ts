import { describe, expect, it } from "vitest";
import { ayahAudioUrl } from "../../lib/audio";

describe("ayahAudioUrl", () => {
  it("pads the surah and ayah to three digits", () => {
    expect(ayahAudioUrl(1, 1)).toBe("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    expect(ayahAudioUrl(2, 255)).toBe("https://everyayah.com/data/Alafasy_128kbps/002255.mp3");
    expect(ayahAudioUrl(114, 6)).toBe("https://everyayah.com/data/Alafasy_128kbps/114006.mp3");
  });
});
