const ayahAudioBase = "https://everyayah.com/data/Alafasy_128kbps";

export function ayahAudioUrl(surah: number, ayah: number): string {
  return `${ayahAudioBase}/${String(surah).padStart(3, "0")}${String(ayah).padStart(3, "0")}.mp3`;
}
