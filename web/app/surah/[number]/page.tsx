import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AudioPlayer } from "@/components/audio-player";
import { ReaderTools } from "@/components/reader-tools";
import { RememberReading } from "@/components/remember-reading";
import { AyahActions } from "@/components/ayah-actions";
import { AyahIcon, AyahSprite } from "@/components/ayah-icons";
import { Icon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TafsirLoader } from "@/components/tafsir-loader";
import { withAyahMarker } from "@/lib/arabic";
import { ayahAudioUrl } from "@/lib/audio";
import { getSurah, getSurahMeta } from "@/lib/quran";
import { rawBaseUrl, siteName, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getSurahMeta().map((surah) => ({ number: String(surah.number_of_surah) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/surah/[number]">): Promise<Metadata> {
  const { number } = await params;
  const surah = getSurah(Number(number));

  if (!surah) {
    return { title: "Surah not found" };
  }

  const title = `Surah ${surah.number_of_surah}: ${surah.name} (${surah.name_translations.en})`;

  return {
    title,
    description: `Read Surah ${surah.name} - ${surah.number_of_ayah} ayahs with Arabic text, English and Indonesian translations, Kemenag tafsir and recitation audio.`,
    alternates: { canonical: `/surah/${surah.number_of_surah}/` },
    openGraph: {
      title: `${title} · ${siteName}`,
      description: `${surah.number_of_ayah} ayahs with translations, tafsir and audio.`,
      type: "article",
    },
  };
}

export default async function SurahPage({ params }: PageProps<"/surah/[number]">) {
  const { number } = await params;
  const surah = getSurah(Number(number));

  if (!surah) {
    notFound();
  }

  const meta = getSurahMeta();
  const previous = surah.number_of_surah > 1 ? meta[surah.number_of_surah - 2] : null;
  const next = surah.number_of_surah < 114 ? meta[surah.number_of_surah] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Holy Quran", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: `Surah ${surah.number_of_surah}: ${surah.name}`,
            item: `${siteUrl}/surah/${surah.number_of_surah}/`,
          },
        ],
      },
      {
        "@type": "Chapter",
        name: `${surah.name} (${surah.name_translations.en})`,
        alternateName: surah.name_translations.ar,
        position: surah.number_of_surah,
        description: `${surah.number_of_ayah} ayahs revealed in ${surah.place}.`,
        inLanguage: "ar",
        isPartOf: { "@type": "Book", name: "The Holy Quran" },
        url: `${siteUrl}/surah/${surah.number_of_surah}/`,
      },
    ],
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
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/#surahs"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
        >
          <Icon name="chevron-left" className="size-4" />
          All surahs
        </Link>

        <header className="mt-5 rounded-2xl border border-line bg-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Surah {surah.number_of_surah} · {surah.place} · {surah.type}
              </p>
              <h1 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{surah.name}</h1>
              <p className="mt-1 text-sm text-muted">
                {surah.name_translations.en} · {surah.name_translations.id}
              </p>
            </div>
            <div className="text-right">
              <p className="arabic text-4xl leading-none text-accent" lang="ar">
                {surah.name_translations.ar}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                {surah.number_of_ayah} ayahs
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <AudioPlayer recitations={surah.recitations} />
          </div>
        </header>

        <div className="reader">
          <div className="sticky top-16 z-30 mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-background/85 p-3 backdrop-blur-md">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Show
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors has-[:checked]:border-accent/50 has-[:checked]:bg-accent-soft has-[:checked]:text-foreground">
              <input id="show-en" type="checkbox" defaultChecked className="sr-only" />
              English
            </label>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors has-[:checked]:border-accent/50 has-[:checked]:bg-accent-soft has-[:checked]:text-foreground">
              <input id="show-id" type="checkbox" defaultChecked className="sr-only" />
              Indonesian
            </label>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors has-[:checked]:border-accent/50 has-[:checked]:bg-accent-soft has-[:checked]:text-foreground">
              <input id="show-tafsir" type="checkbox" className="sr-only" />
              Tafsir
            </label>

            <span className="ml-auto hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:flex">
              Size
              <label className="cursor-pointer rounded-full border border-line px-2 py-1 transition-colors has-[:checked]:border-accent/50 has-[:checked]:text-foreground">
                <input
                  type="radio"
                  name="arabic-size"
                  id="size-s"
                  className="sr-only"
                  aria-label="Small Arabic text"
                />
                A-
              </label>
              <label className="cursor-pointer rounded-full border border-line px-2 py-1 transition-colors has-[:checked]:border-accent/50 has-[:checked]:text-foreground">
                <input
                  type="radio"
                  name="arabic-size"
                  id="size-m"
                  defaultChecked
                  className="sr-only"
                  aria-label="Medium Arabic text"
                />
                A
              </label>
              <label className="cursor-pointer rounded-full border border-line px-2 py-1 transition-colors has-[:checked]:border-accent/50 has-[:checked]:text-foreground">
                <input
                  type="radio"
                  name="arabic-size"
                  id="size-l"
                  className="sr-only"
                  aria-label="Large Arabic text"
                />
                A+
              </label>
            </span>

            <ReaderTools
              totalAyahs={surah.number_of_ayah}
              previous={previous?.number_of_surah ?? null}
              next={next?.number_of_surah ?? null}
            />
          </div>

          <AyahSprite />
          <RememberReading surah={surah.number_of_surah} name={surah.name} />
          <ol className="mt-6 space-y-4">
            {surah.verses.map((verse) => {
              return (
                <li
                  key={verse.number}
                  className="rounded-2xl border border-line bg-panel p-5 sm:p-6"
                  id={`ayah-${verse.number}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-8 place-items-center rounded-full border border-accent/30 bg-accent-soft/40 font-mono text-[10px] text-accent">
                      {verse.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {surah.number_of_surah}:{verse.number}
                    </span>
                  </div>

                  <p className="arabic mt-4 text-foreground" lang="ar" dir="rtl">
                    {withAyahMarker(verse.text, verse.number)}
                  </p>

                  <div className="verse-en mt-4 border-t border-line pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald">
                      English
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {verse.translation_en}
                    </p>
                  </div>
                  <div className="verse-id mt-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      Indonesian
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {verse.translation_id}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-line pt-3">
                    <button
                      type="button"
                      data-ayah-action=""
                      data-ayah-play={ayahAudioUrl(surah.number_of_surah, verse.number)}
                      className="ayah-action"
                      aria-label={`Play ayah ${verse.number}`}
                      title={`Play ayah ${verse.number}`}
                    >
                      <AyahIcon name="play" />
                    </button>
                    <button
                      type="button"
                      data-ayah-action=""
                      data-ayah-copy={`${surah.number_of_surah}:${verse.number}`}
                      className="ayah-action"
                      aria-label={`Copy ayah ${verse.number}`}
                      title={`Copy ayah ${verse.number}`}
                    >
                      <AyahIcon name="copy" />
                    </button>
                    <button
                      type="button"
                      data-ayah-action=""
                      data-ayah-share={`${surah.number_of_surah}:${verse.number}`}
                      className="ayah-action"
                      aria-label={`Share ayah ${verse.number}`}
                      title={`Share ayah ${verse.number}`}
                    >
                      <AyahIcon name="share" />
                    </button>
                    <button
                      type="button"
                      data-ayah-action=""
                      data-ayah-bookmark={`${surah.number_of_surah}:${verse.number}`}
                      aria-pressed="false"
                      className="ayah-action"
                      aria-label={`Bookmark ayah ${verse.number}`}
                      title={`Bookmark ayah ${verse.number}`}
                    >
                      <AyahIcon name="bookmark" />
                    </button>
                  </div>

                  <details
                    className="verse-tafsir mt-3 rounded-lg border border-line bg-inset px-4 py-3 text-sm text-muted"
                    data-tafsir={`${surah.number_of_surah}:${verse.number}`}
                  >
                    <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      Tafsir · Kemenag
                    </summary>
                    <div className="tafsir-body mt-3 whitespace-pre-line leading-relaxed" />
                  </details>
                </li>
              );
            })}
          </ol>
        </div>

        <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Surah navigation">
          {previous ? (
            <Link
              href={`/surah/${previous.number_of_surah}/`}
              className="group flex items-center gap-3 rounded-xl border border-line bg-panel p-4 transition-colors hover:border-accent/40"
            >
              <Icon name="chevron-left" className="size-4 text-muted group-hover:text-accent" />
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Previous · {previous.number_of_surah}
                </span>
                <span className="block truncate text-sm text-foreground">{previous.name}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/surah/${next.number_of_surah}/`}
              className="group flex items-center justify-end gap-3 rounded-xl border border-line bg-panel p-4 text-right transition-colors hover:border-accent/40"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Next · {next.number_of_surah}
                </span>
                <span className="block truncate text-sm text-foreground">{next.name}</span>
              </span>
              <Icon name="chevron-right" className="size-4 text-muted group-hover:text-accent" />
            </Link>
          ) : null}
        </nav>

        <p className="mt-6 text-center font-mono text-[11px] text-muted">
          <a
            href={`${rawBaseUrl}/surah/${surah.number_of_surah}.json`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            View this surah as JSON
            <Icon name="arrow-up-right" className="size-3" />
          </a>
        </p>
        <AyahActions />
        <TafsirLoader />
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
