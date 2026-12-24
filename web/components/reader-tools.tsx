"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function ReaderTools({
  totalAyahs,
  previous,
  next,
}: {
  totalAyahs: number;
  previous: number | null;
  next: number | null;
}) {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [ayah, setAyah] = useState("");

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.closest("input, textarea, select") || target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "j" && next) {
        router.push(`/surah/${next}/`);
      } else if (event.key === "k" && previous) {
        router.push(`/surah/${previous}/`);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [router, previous, next]);

  function jump() {
    const number = Number(ayah);
    if (!Number.isInteger(number) || number < 1 || number > totalAyahs) {
      return;
    }

    document.getElementById(`ayah-${number}`)?.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", `#ayah-${number}`);
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-0.5 bg-accent"
        style={{ width: `${progress}%` }}
      />
      <span className="flex items-center gap-1.5">
        <label htmlFor="ayah-jump" className="sr-only">
          Jump to ayah
        </label>
        <input
          id="ayah-jump"
          type="number"
          min={1}
          max={totalAyahs}
          value={ayah}
          onChange={(event) => {
            setAyah(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              jump();
            }
          }}
          placeholder="Ayah #"
          className="h-7 w-20 rounded-md border border-line bg-inset px-2 font-mono text-[11px] text-foreground outline-none transition focus:border-accent/60"
        />
        <button
          type="button"
          onClick={jump}
          className="h-7 rounded-md border border-line px-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
        >
          Go
        </button>
      </span>
    </>
  );
}
