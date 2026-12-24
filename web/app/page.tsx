import { ApiExplorer } from "@/components/api-explorer";
import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ReadingMemory } from "@/components/reading-memory";
import { SurahBrowser, type SurahSummary } from "@/components/surah-browser";
import { getSurahMeta } from "@/lib/quran";
import { rawBaseUrl, siteDescription, siteUrl } from "@/lib/site";

const stats = [
  { value: "114", label: "Surahs" },
  { value: "6,236", label: "Ayahs" },
  { value: "3", label: "Reciters" },
  { value: "2", label: "Translations" },
];

interface Dataset {
  icon: IconName;
  title: string;
  body: string;
}

const datasets: Dataset[] = [
  {
    icon: "book-open",
    title: "Arabic text",
    body: "Every ayah of all 114 surahs, in the Uthmani script.",
  },
  {
    icon: "globe",
    title: "Two translations",
    body: "English and Indonesian translation for each ayah.",
  },
  {
    icon: "book",
    title: "Kemenag tafsir",
    body: "Indonesian tafsir from the Ministry of Religious Affairs app.",
  },
  {
    icon: "headphones",
    title: "Three reciters",
    body: "Full-surah recitation audio for every surah.",
  },
];

const bismillah = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";

export default function Home() {
  const surahs: SurahSummary[] = getSurahMeta().map((surah) => ({
    number: surah.number_of_surah,
    name: surah.name,
    arabic: surah.name_translations.ar,
    english: surah.name_translations.en,
    indonesian: surah.name_translations.id,
    ayahs: surah.number_of_ayah,
    place: surah.place,
    type: surah.type,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "QuranJSON",
    url: siteUrl,
    description: siteDescription,
    inLanguage: ["ar", "en", "id"],
    isAccessibleForFree: true,
    license: "https://opensource.org/license/mit",
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-line">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="enter relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24 lg:pb-24 lg:pt-28">
            <p className="arabic text-2xl text-accent sm:text-3xl" lang="ar">
              {bismillah}
            </p>

            <div className="mt-6 flex items-center gap-3 text-accent/60" aria-hidden="true">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-accent/50" />
              <span className="text-xs">✦</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-accent/50" />
            </div>

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="size-1.5 rounded-full bg-emerald shadow-[0_0_8px_var(--emerald)]" />
              114 surahs · 6,236 ayahs · MIT
            </p>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
              Holy Quran, as <span className="text-accent">open data</span>.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Read all 114 surahs with Arabic text, English and Indonesian translations, Kemenag
              tafsir and three reciters - then use the same JSON in your own app.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#surahs"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent shadow-[0_0_24px_-6px_var(--accent)] transition-colors hover:bg-accent-strong"
              >
                <Icon name="book-open" className="size-4" />
                Start reading
              </a>
              <a
                href="#api"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-panel/60 px-5 text-sm font-medium text-foreground transition-colors hover:border-white/20 hover:bg-panel"
              >
                <Icon name="code" className="size-4" />
                Use the API
              </a>
            </div>

            <dl className="mt-12 grid w-full max-w-2xl grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse items-center gap-1">
                  <dt className="text-xs text-muted">{stat.label}</dt>
                  <dd className="font-mono text-2xl font-semibold text-foreground">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="surahs" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <SectionHeading kicker="## read" title="All 114 surahs.">
            Search by name, number or meaning, or filter by where the surah was revealed.
          </SectionHeading>
          <ReadingMemory
            names={Object.fromEntries(surahs.map((surah) => [surah.number, surah.name]))}
          />
          <div className="mt-10">
            <SurahBrowser surahs={surahs} />
          </div>
        </section>

        <section id="api" className="border-y border-line bg-panel/20">
          <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <SectionHeading kicker="## api" title="One API, zero keys.">
                Plain JSON over HTTPS, served from the repository itself. Copy an endpoint or try it
                right here.
              </SectionHeading>
              <div className="reveal min-w-0">
                <ApiExplorer baseUrl={rawBaseUrl} />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHeading kicker="## about" title="What's inside.">
            One repository with the complete Quran, translations, tafsir and audio links - free for
            any app, website or research project.
          </SectionHeading>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {datasets.map((dataset) => (
              <article
                key={dataset.title}
                className="reveal rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-accent/40"
              >
                <div className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon name={dataset.icon} className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{dataset.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{dataset.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-panel/60 p-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              MIT-licensed. Tafsir from Kemenag, recitations from quranicaudio.com, translations as
              shipped in the dataset.
            </p>
            <div className="flex shrink-0 gap-3">
              <a
                href="https://github.com/GlobalTechInfo/QuranJSON"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
              >
                <Icon name="github" className="size-4" />
                GitHub
              </a>
              <a
                href={`${rawBaseUrl}/quran.json`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent"
              >
                <Icon name="download" className="size-4" />
                quran.json
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
