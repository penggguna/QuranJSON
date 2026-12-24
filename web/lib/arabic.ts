const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toArabicNumber(value: number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS.charAt(Number(digit)));
}

export function withAyahMarker(text: string, ayah: number): string {
  return `${text} ۝${toArabicNumber(ayah)}`;
}
