"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const bookmarkKey = "holy-quran:bookmarks";

let player: HTMLAudioElement | null = null;

function getPlayer(): HTMLAudioElement {
  player ??= new Audio();
  return player;
}

function readBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(bookmarkKey);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function writeBookmarks(bookmarks: string[]): void {
  try {
    localStorage.setItem(bookmarkKey, JSON.stringify(bookmarks));
  } catch {
    return;
  }
  window.dispatchEvent(new Event("holy-quran:reading"));
}

function ayahText(item: Element, reference: string): string {
  const arabic = item.querySelector(".arabic")?.textContent.trim() ?? "";
  const english = item.querySelector(".verse-en p")?.textContent.trim() ?? "";
  const indonesian = item.querySelector(".verse-id p")?.textContent.trim() ?? "";

  return [
    arabic,
    "",
    english,
    indonesian,
    "",
    `Quran ${reference} - ${location.href.split("#")[0]}`,
  ].join("\n");
}

function flash(button: HTMLElement): void {
  button.dataset.active = "true";
  window.setTimeout(() => {
    button.dataset.active = "false";
  }, 1500);
}

async function copyText(text: string): Promise<boolean> {
  const clipboard = (navigator as unknown as { clipboard?: Clipboard }).clipboard;
  if (!clipboard) {
    return false;
  }

  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function canUseShare(): boolean {
  return (navigator as unknown as { share?: unknown }).share !== undefined;
}

async function shareAyah(
  title: string,
  text: string,
): Promise<"shared" | "cancelled" | "unsupported"> {
  if (!canUseShare()) {
    return "unsupported";
  }

  try {
    await navigator.share({ title, text });
    return "shared";
  } catch (error) {
    return error instanceof DOMException && error.name === "AbortError"
      ? "cancelled"
      : "unsupported";
  }
}

function syncBookmarkButtons(): void {
  const bookmarks = new Set(readBookmarks());
  for (const button of document.querySelectorAll<HTMLElement>("[data-ayah-bookmark]")) {
    const active = bookmarks.has(button.dataset.ayahBookmark ?? "");
    button.dataset.active = String(active);
    button.setAttribute("aria-pressed", String(active));
  }
}

function Dialog({
  label,
  children,
  onClose,
}: {
  label: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label={`Close ${label}`}
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="relative w-full max-w-lg rounded-2xl border border-line bg-panel p-5 shadow-2xl"
      >
        {children}
      </div>
    </div>
  );
}

function CopyDialog({ text, onClose }: { text: string; onClose: () => void }) {
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    areaRef.current?.focus();
    areaRef.current?.select();
  }, []);

  return (
    <Dialog label="Copy ayah text" onClose={onClose}>
      <p className="text-sm text-foreground">Clipboard access is blocked on this address.</p>
      <p className="mt-1 text-xs text-muted">
        Select the text below and copy it manually (Ctrl+C or long-press).
      </p>
      <textarea
        ref={areaRef}
        readOnly
        value={text}
        rows={6}
        className="mt-3 w-full rounded-lg border border-line bg-inset p-3 font-mono text-xs text-foreground outline-none"
      />
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent"
        >
          Done
        </button>
      </div>
    </Dialog>
  );
}

function ShareDialog({
  text,
  reference,
  url,
  onClose,
}: {
  text: string;
  reference: string;
  url: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const message = `${text}\n\n${url}`;

  const options = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(message)}` },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    },
    {
      label: "X / Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(`Quran ${reference}`)}&body=${encodeURIComponent(message)}`,
    },
  ];

  function copy() {
    void copyText(message).then((ok) => {
      if (ok) {
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
        }, 1500);
      }
    });
  }

  return (
    <Dialog label="Share ayah" onClose={onClose}>
      <p className="text-sm font-medium text-foreground">Share Quran {reference}</p>
      <p className="mt-1 text-xs text-muted">Open it in an app, or copy the text.</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {options.map((option) => (
          <a
            key={option.label}
            href={option.href}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="rounded-lg border border-line px-3 py-2 text-center text-sm text-foreground transition-colors hover:border-accent/40 hover:text-accent"
          >
            {option.label}
          </a>
        ))}
      </div>

      <textarea
        readOnly
        value={message}
        rows={4}
        className="mt-3 w-full rounded-lg border border-line bg-inset p-3 font-mono text-xs text-foreground outline-none"
      />

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={copy}
          className="rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          {copied ? "Copied" : "Copy text"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent"
        >
          Close
        </button>
      </div>
    </Dialog>
  );
}

export function AyahActions() {
  const [copyFallback, setCopyFallback] = useState<string | null>(null);
  const [shareTarget, setShareTarget] = useState<{
    text: string;
    reference: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    syncBookmarkButtons();

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const button = target.closest<HTMLElement>("[data-ayah-action]");
      if (!button) {
        return;
      }

      const item = button.closest("li[id^='ayah-']");

      if (button.dataset.ayahPlay) {
        const audio = getPlayer();
        if (!audio.paused && audio.src === button.dataset.ayahPlay) {
          audio.pause();
          button.dataset.active = "false";
          return;
        }

        audio.src = button.dataset.ayahPlay;
        void audio
          .play()
          .then(() => {
            button.dataset.active = "true";
            audio.addEventListener(
              "ended",
              () => {
                button.dataset.active = "false";
              },
              { once: true },
            );
          })
          .catch(() => undefined);
        return;
      }

      if (!item) {
        return;
      }

      const reference = button.dataset.ayahCopy ?? button.dataset.ayahShare ?? "";
      const text = ayahText(item, reference);

      if (button.dataset.ayahCopy) {
        void copyText(text).then((copied) => {
          if (copied) {
            flash(button);
          } else {
            setCopyFallback(text);
          }
        });
        return;
      }

      if (button.dataset.ayahShare) {
        void shareAyah(`Quran ${button.dataset.ayahShare}`, text).then((outcome) => {
          if (outcome === "shared") {
            flash(button);
          } else if (outcome === "unsupported") {
            const ayah = button.dataset.ayahShare?.split(":")[1] ?? "1";
            setShareTarget({
              text,
              reference: button.dataset.ayahShare ?? "",
              url: `${location.href.split("#")[0]}#ayah-${ayah}`,
            });
          }
        });
        return;
      }

      if (button.dataset.ayahBookmark) {
        const key = button.dataset.ayahBookmark;
        const bookmarks = readBookmarks();
        const next = bookmarks.includes(key)
          ? bookmarks.filter((itemKey) => itemKey !== key)
          : [...bookmarks, key];
        writeBookmarks(next);
        syncBookmarkButtons();
      }
    }

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      {copyFallback ? (
        <CopyDialog
          text={copyFallback}
          onClose={() => {
            setCopyFallback(null);
          }}
        />
      ) : null}
      {shareTarget ? (
        <ShareDialog
          text={shareTarget.text}
          reference={shareTarget.reference}
          url={shareTarget.url}
          onClose={() => {
            setShareTarget(null);
          }}
        />
      ) : null}
    </>
  );
}
