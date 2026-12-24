"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

const themeKey = "holy-quran:theme";

function subscribe(callback: () => void): () => void {
  window.addEventListener("holy-quran:theme", callback);
  return () => {
    window.removeEventListener("holy-quran:theme", callback);
  };
}

function getSnapshot(): string {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerSnapshot(): string {
  return "dark";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = theme === "light" ? "dark" : "light";

  function toggle() {
    document.documentElement.classList.toggle("light", next === "light");
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      return;
    }
    window.dispatchEvent(new Event("holy-quran:theme"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-white/20 hover:text-foreground"
      aria-label={`Switch to ${next} theme`}
    >
      <Icon name={theme === "light" ? "moon" : "sun"} className="size-4" />
    </button>
  );
}
