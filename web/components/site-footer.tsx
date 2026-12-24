import Link from "next/link";
import { githubUrl, siteName } from "@/lib/site";
import { Icon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const columns = [
  {
    title: "Read",
    links: [
      { label: "All surahs", href: "#surahs" },
      { label: "API", href: "#api" },
      { label: "About the data", href: "#about" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: githubUrl },
      { label: "Issues", href: `${githubUrl}/issues` },
      { label: "Pull requests", href: `${githubUrl}/pulls` },
    ],
  },
  {
    title: "Data",
    links: [
      {
        label: "quran.json",
        href: "https://raw.githubusercontent.com/GlobalTechInfo/QuranJSON/master/quran.json",
      },
      {
        label: "Surah JSON",
        href: "https://github.com/GlobalTechInfo/QuranJSON/tree/master/surah",
      },
      {
        label: "License (MIT)",
        href: "https://github.com/GlobalTechInfo/QuranJSON/blob/master/LICENSE",
      },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-panel/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteName} home`}>
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-on-accent">
                <Icon name="book-open" className="size-4" />
              </span>
              <span className="text-[17px] font-semibold tracking-tight">{siteName}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              The Quran as open data: Arabic text, translations, tafsir and recitations.
            </p>
            <p className="mt-4 font-mono text-xs text-muted">MIT · 114 surahs · 6,236 ayahs</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted">
              <span>Theme</span>
              <ThemeToggle />
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-foreground/80 transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© GlobalTechInfo · QuranJSON is MIT-licensed open data.</p>
          <p className="font-mono">Arabic · English · Indonesian · Kemenag tafsir</p>
        </div>
      </div>
    </footer>
  );
}
