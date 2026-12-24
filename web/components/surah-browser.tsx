"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { matchesSurah, normalize } from "@/lib/search";
import { Icon } from "./icons";

export interface SurahSummary {
  number: number;
  name: string;
  arabic: string;
  english: string;
  indonesian: string;
  ayahs: number;
  place: string;
  type: string;
}

const filters = [
  { id: "reveal-all", label: "All" },
  { id: "reveal-makkiyah", label: "Makkiyah" },
  { id: "reveal-madaniyah", label: "Madaniyah" },
] as const;

export function SurahBrowser({ surahs }: { surahs: SurahSummary[] }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const counts: Record<string, number> = { All: surahs.length, Makkiyah: 0, Madaniyah: 0 };
  for (const surah of surahs) {
    if (surah.type === "Makkiyah" || surah.type === "Madaniyah") {
      counts[surah.type] = (counts[surah.type] ?? 0) + 1;
    }
  }

  const tokens = useMemo(
    () =>
      normalize(query)
        .split(/\s+/)
        .filter((token) => token.length > 0),
    [query],
  );

  const filtered = useMemo(
    () => surahs.filter((surah) => matchesSurah(surah, tokens)),
    [surahs, tokens],
  );

  const suggestions = useMemo(
    () =>
      tokens.length > 0 ? surahs.filter((surah) => matchesSurah(surah, tokens)).slice(0, 6) : [],
    [surahs, tokens],
  );

  const showSuggestions = focused && tokens.length > 0 && suggestions.length > 0;

  return (
    <div className="surah-filter">
      {filters.map((option) => (
        <input
          key={option.id}
          type="radio"
          name="reveal-filter"
          id={option.id}
          defaultChecked={option.id === "reveal-all"}
          className="sr-only"
        />
      ))}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center lg:sticky lg:top-16 lg:z-30 lg:rounded-xl lg:bg-background/85 lg:p-2 lg:backdrop-blur-md">
        <div className="relative">
          <label className="relative block">
            <span className="sr-only">Search surahs</span>
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
              }}
              onFocus={() => {
                setFocused(true);
              }}
              onBlur={() => {
                setFocused(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setFocused(false);
                }
              }}
              placeholder="Search by name, number or meaning..."
              aria-label="Search surahs by name, number or meaning"
              className="h-11 w-full rounded-full border border-line bg-panel pl-10 pr-9 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                }}
                className="absolute right-2.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                aria-label="Clear search"
              >
                <span aria-hidden="true" className="text-sm leading-none">
                  ×
                </span>
              </button>
            ) : null}
          </label>

          {showSuggestions ? (
            <ul className="absolute z-40 mt-2 w-full overflow-hidden rounded-xl border border-line bg-panel shadow-2xl">
              {suggestions.map((surah) => (
                <li key={surah.number}>
                  <Link
                    href={`/surah/${surah.number}/`}
                    onMouseDown={(event) => {
                      event.preventDefault();
                    }}
                    onClick={() => {
                      setFocused(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2 transition-colors hover:bg-panel-2"
                  >
                    <span className="w-7 shrink-0 font-mono text-[11px] text-accent">
                      {String(surah.number).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">{surah.name}</span>
                      <span className="block truncate text-xs text-muted">
                        {surah.english} · {surah.indonesian}
                      </span>
                    </span>
                    <span className="arabic shrink-0 text-lg text-accent">{surah.arabic}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by revelation place">
          {filters.map((option) => (
            <label
              key={option.id}
              htmlFor={option.id}
              className="filter-chip inline-flex h-9 cursor-pointer items-center rounded-full border border-line px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted transition-colors hover:border-white/20 hover:text-foreground"
            >
              {option.label}
              <span className="ml-1.5 rounded-full bg-foreground/5 px-1.5 py-0.5 text-[10px] text-foreground">
                {counts[option.label] ?? 0}
              </span>
            </label>
          ))}
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] text-muted" aria-live="polite">
        {tokens.length > 0
          ? `${filtered.length} of ${surahs.length} matching "${query.trim()}"`
          : `${surahs.length} surahs`}
      </p>

      <ul className="surah-list mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((surah) => (
          <li key={surah.number} data-type={surah.type} className="reveal min-w-0">
            <Link
              href={`/surah/${surah.number}/`}
              className="group flex h-full min-w-0 items-center gap-4 overflow-hidden rounded-xl border border-line bg-panel p-4 transition-all hover:border-accent/40 hover:bg-panel-2 hover:shadow-[0_10px_30px_-14px_rgba(216,180,90,0.35)]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent-soft/40 font-mono text-[11px] text-accent">
                {String(surah.number).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-medium text-foreground">{surah.name}</span>
                  <span className="arabic max-w-[45%] truncate text-xl leading-none text-accent">
                    {surah.arabic}
                  </span>
                </span>
                <span className="mt-1 block truncate text-xs text-muted">
                  {surah.english} · {surah.indonesian}
                </span>
                <span className="mt-1 block font-mono text-[10px] text-muted/80">
                  {surah.ayahs} ayahs · {surah.place} · {surah.type}
                </span>
              </span>
              <Icon
                name="chevron-right"
                className="size-4 shrink-0 text-muted/50 transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">
          No surah matches that search.
        </p>
      ) : null}
    </div>
  );
}
