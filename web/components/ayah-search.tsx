"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchAyahs, snippet, type AyahIndexEntry } from "@/lib/search";
import { asset } from "@/lib/site";
import { Icon } from "./icons";

let cachedIndex: AyahIndexEntry[] | null = null;

function parseIndex(data: unknown): AyahIndexEntry[] | null {
  if (!Array.isArray(data)) {
    return null;
  }

  const entries: AyahIndexEntry[] = [];
  for (const item of data) {
    if (typeof item !== "object" || item === null) {
      continue;
    }
    const record = item as Record<string, unknown>;
    if (
      typeof record.s === "number" &&
      typeof record.a === "number" &&
      typeof record.t === "string"
    ) {
      entries.push({ s: record.s, a: record.a, t: record.t });
    }
  }

  return entries;
}

async function loadIndex(): Promise<AyahIndexEntry[]> {
  if (cachedIndex) {
    return cachedIndex;
  }

  const response = await fetch(asset("/search-index.json"));
  if (!response.ok) {
    throw new Error(String(response.status));
  }

  const parsed = parseIndex(await response.json());
  if (!parsed) {
    throw new Error("bad search index");
  }

  cachedIndex = parsed;
  return parsed;
}

export function AyahSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState<AyahIndexEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    inputRef.current?.focus();
    if (index) {
      return;
    }

    let cancelled = false;
    void loadIndex()
      .then((entries) => {
        if (!cancelled) {
          setIndex(entries);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, index]);

  const results = useMemo(
    () => (index && query.trim() ? searchAyahs(index, query, 30) : []),
    [index, query],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
        }}
        className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-white/20 hover:text-foreground"
        aria-label="Search ayahs"
      >
        <Icon name="search" className="size-4" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[70] flex items-start justify-center p-4 pt-[10vh]">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => {
              setOpen(false);
            }}
            className="absolute inset-0 bg-black/60"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Ayah search"
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <Icon name="search" className="size-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                }}
                placeholder="Search the Quran..."
                aria-label="Search the Quran"
                className="h-8 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted/60"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
                esc
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto">
              {failed ? (
                <p className="p-4 text-sm text-muted">Could not load the search index.</p>
              ) : null}
              {!index && !failed ? (
                <p className="p-4 text-sm text-muted">Loading index...</p>
              ) : null}
              {index && query.trim() && results.length === 0 ? (
                <p className="p-4 text-sm text-muted">No ayah matches that search.</p>
              ) : null}
              {index && !query.trim() ? (
                <p className="p-4 text-sm text-muted">
                  Type to search all 6,236 ayahs in Arabic, English or Indonesian.
                </p>
              ) : null}

              <ul>
                {results.map((entry) => (
                  <li key={`${entry.s}-${entry.a}`}>
                    <Link
                      href={`/surah/${entry.s}/#ayah-${entry.a}`}
                      onClick={() => {
                        setOpen(false);
                      }}
                      className="block border-b border-line/50 px-4 py-2.5 transition-colors last:border-0 hover:bg-panel-2"
                    >
                      <span className="font-mono text-[10px] text-accent">
                        {entry.s}:{entry.a}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted" dir="auto">
                        {snippet(entry.t, query)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
