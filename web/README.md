# Holy Quran website

The website for [QuranJSON](https://github.com/GlobalTechInfo/QuranJSON): read all 114 surahs
with Arabic text, English and Indonesian translations, Kemenag tafsir and recitation audio.
Built with Next.js 16 (App Router) and Tailwind CSS 4, exported as a fully static site.

## Data

The app reads `quran.json` and `surah/*.json` from the repository root (one directory above
`web/`) at build time. Keep this folder inside the QuranJSON repository when building.

## Quick start

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
cd web
npm run build      # static site in web/out/
npm start          # serve out/ locally
```

`next.config.ts` sets `output: "export"`, so the build produces plain HTML, CSS, JS and assets in
`out/` with no server runtime. All 114 surah pages are prerendered.

## Quality checks

- `npm run lint` - ESLint with `eslint-config-next` plus `typescript-eslint` strict type-checked rules
- `npm run typecheck` - `next typegen && tsc --noEmit`
- `npm test` - Vitest unit tests for the search, Arabic and language helpers
- `npm run format` / `npm run format:check` - Prettier

## Deploy anywhere

- Vercel: import the repository, set the root directory to `web` and deploy (`vercel.json` is included).
- Netlify: set the base directory to `web`; `netlify.toml` is included (build `npm run build`, publish `out`).
- Cloudflare Pages: set the root directory to `web`, build command `npm run build`, output directory
  `out`, or run `npx wrangler pages deploy out` with the included `wrangler.toml`.
- Any static host: upload `out/` to nginx, S3, Firebase Hosting, Render, Railway or a file server.

Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://quran.example.com`) at
build time so canonical, Open Graph, sitemap and robots URLs are correct. When the site is served
from a subpath, also set `NEXT_PUBLIC_BASE_PATH` (for example `/QuranJSON`).

## Features

- Surah browser with live suggestions, keyword search and Makkiyah/Madaniyah filters
  (the filters are pure CSS and work without JavaScript)
- Reader with Arabic text and traditional ayah end markers (۝ with Arabic-Indic numbers),
  English and Indonesian translations and per-ayah Kemenag tafsir loaded on demand
- Per-ayah audio (play, copy, share, bookmark) plus three full-surah reciters
- Translation, tafsir and Arabic font-size toggles that work without JavaScript
- Full-text ayah search across all 6,236 ayahs in Arabic, English or Indonesian (`Ctrl+K`)
- Continue reading and bookmarks remembered in the browser
- Dark and paper (light) themes, sticky reading toolbar with progress and jump-to-ayah
- Installable PWA that keeps visited surahs available offline
- JSON API explorer for `quran.json`, `surah/<n>.json` and `quran-complete.json`
- Per-surah metadata, sitemap, robots, web manifest and Open Graph image

## Structure

- `app/page.tsx` - home: hero, surah browser, API explorer, about
- `app/surah/[number]/page.tsx` - the reader, prerendered for all 114 surahs
- `app/api` - none; the site is static
- `components/` - header, footer, browser, audio player, API explorer, icons
- `lib/quran.ts` - typed access to the JSON data from the repository root
- `app/fonts/` - Amiri Quran (OFL-1.1), bundled for reliable Arabic rendering

## Credits

- Quran data, translations and tafsir: [GlobalTechInfo/QuranJSON](https://github.com/GlobalTechInfo/QuranJSON) (MIT)
- Recitations: [quranicaudio.com](https://quranicaudio.com)
- Arabic font: [Amiri Quran](https://github.com/aliftype/amiri) (OFL-1.1, see `app/fonts/OFL.txt`)
