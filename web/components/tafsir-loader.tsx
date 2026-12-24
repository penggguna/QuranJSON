"use client";

import { useEffect } from "react";
import { asset } from "@/lib/site";

const cache = new Map<string, Record<string, string>>();

function extractAyahs(data: unknown): Record<string, string> | null {
  if (typeof data !== "object" || data === null || !("ayahs" in data)) {
    return null;
  }

  const { ayahs } = data as { ayahs?: unknown };
  if (typeof ayahs !== "object" || ayahs === null) {
    return null;
  }

  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(ayahs)) {
    if (typeof value === "string") {
      result[key] = value;
    }
  }

  return result;
}

async function load(surah: string, ayah: string, body: Element, details: HTMLDetailsElement) {
  let ayahs = cache.get(surah);

  if (!ayahs) {
    body.textContent = "Loading tafsir...";
    try {
      const response = await fetch(`${asset("/tafsir/")}${surah}.json`);
      if (!response.ok) {
        throw new Error(String(response.status));
      }
      const data: unknown = await response.json();
      const parsed = extractAyahs(data);
      if (!parsed) {
        throw new Error("bad tafsir payload");
      }
      ayahs = parsed;
      cache.set(surah, ayahs);
    } catch {
      body.textContent = "Could not load the tafsir.";
      details.dataset.loaded = "false";
      return;
    }
  }

  body.textContent = ayahs[ayah] ?? "No tafsir for this ayah.";
}

export function TafsirLoader() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest("summary")) {
        return;
      }

      const details = target.closest<HTMLDetailsElement>("details[data-tafsir]");
      if (!details || details.dataset.loaded === "true") {
        return;
      }

      const [surah, ayah] = (details.dataset.tafsir ?? "").split(":");
      const body = details.querySelector(".tafsir-body");
      if (!surah || !ayah || !body) {
        return;
      }

      details.dataset.loaded = "true";
      void load(surah, ayah, body, details);
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
