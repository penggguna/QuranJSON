export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://globaltechinfo.github.io${basePath}`
).replace(/\/$/, "");

export const siteName = "Holy Quran";

export const siteDescription =
  "Read the Quran in Arabic with English and Indonesian translations, Kemenag tafsir and recitation audio - open JSON data and a free API.";

export const githubUrl = "https://github.com/GlobalTechInfo/QuranJSON";

export const rawBaseUrl = "https://raw.githubusercontent.com/GlobalTechInfo/QuranJSON/master";
