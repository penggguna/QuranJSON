"use client";

import { useEffect } from "react";

export function RememberReading({ surah, name }: { surah: number; name: string }) {
  useEffect(() => {
    const hash = window.location.hash;
    const match = /^#ayah-(\d+)$/.exec(hash);
    const ayah = match ? Number(match[1]) : 1;

    try {
      localStorage.setItem("holy-quran:last-read", JSON.stringify({ s: surah, a: ayah, name }));
    } catch {
      return;
    }

    window.dispatchEvent(new Event("holy-quran:reading"));
  }, [surah, name]);

  return null;
}
