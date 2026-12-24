"use client";

import { useState } from "react";
import { Icon } from "./icons";

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
      window.setTimeout(() => {
        setState("idle");
      }, 2000);
    } catch {
      setState("error");
    }
  }

  const text = state === "copied" ? "Copied" : state === "error" ? "Copy failed" : label;

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-panel px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-white/20 hover:text-foreground"
      aria-label={
        state === "error"
          ? "Copy failed - select the text and copy it manually"
          : "Copy to clipboard"
      }
    >
      <Icon name={state === "copied" ? "check" : "copy"} className="size-3.5" />
      <span aria-live="polite" className={state === "error" ? "text-accent" : undefined}>
        {text}
      </span>
    </button>
  );
}
