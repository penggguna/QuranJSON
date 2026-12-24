"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

const lastKey = "holy-quran:last-read";
const bookmarkKey = "holy-quran:bookmarks";

interface Mark {
  s: number;
  a: number;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener("holy-quran:reading", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("holy-quran:reading", callback);
  };
}

function getSnapshot(): string {
  try {
    return `${localStorage.getItem(lastKey) ?? ""}|${localStorage.getItem(bookmarkKey) ?? ""}`;
  } catch {
    return "|";
  }
}

function getServerSnapshot(): string {
  return "|";
}

function parseLast(raw: string): (Mark & { name: string }) | null {
  if (!raw) {
    return null;
  }

  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data === "object" && data !== null) {
      const record = data as Record<string, unknown>;
      if (typeof record.s === "number" && typeof record.a === "number") {
        return {
          s: record.s,
          a: record.a,
          name: typeof record.name === "string" ? record.name : "",
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}

function parseBookmarks(raw: string): Mark[] {
  if (!raw) {
    return [];
  }

  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) {
      return [];
    }

    return data.flatMap((item) => {
      if (typeof item !== "string") {
        return [];
      }
      const [s, a] = item.split(":");
      const surah = Number(s);
      const ayah = Number(a);
      return Number.isInteger(surah) && Number.isInteger(ayah) ? [{ s: surah, a: ayah }] : [];
    });
  } catch {
    return [];
  }
}

export function ReadingMemory({ names }: { names: Record<number, string> }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [lastRaw = "", bookmarksRaw = ""] = snapshot.split("|");
  const last = parseLast(lastRaw);
  const bookmarks = parseBookmarks(bookmarksRaw);

  if (!last && bookmarks.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      {last ? (
        <Link
          href={`/surah/${last.s}/#ayah-${last.a}`}
          className="group flex items-center gap-3 rounded-xl border border-accent/30 bg-accent-soft/40 px-4 py-3 transition-colors hover:border-accent/60"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Icon name="book-open" className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
              Continue reading
            </span>
            <span className="block truncate text-sm text-foreground">
              {last.name || names[last.s] || `Surah ${last.s}`} · ayah {last.a}
            </span>
          </span>
          <Icon
            name="chevron-right"
            className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      ) : null}

      {bookmarks.length > 0 ? (
        <div className="rounded-xl border border-line bg-panel px-4 py-3">
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <Icon name="bookmark" className="size-3.5 text-accent" />
            Bookmarks
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {bookmarks.slice(0, 8).map((mark) => (
              <li key={`${mark.s}:${mark.a}`}>
                <Link
                  href={`/surah/${mark.s}/#ayah-${mark.a}`}
                  className="inline-block rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {mark.s}:{mark.a}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
