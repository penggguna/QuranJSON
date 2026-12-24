"use client";

import { useState } from "react";
import { CopyButton } from "./copy-button";
import { Icon } from "./icons";

interface Endpoint {
  path: string;
  label: string;
  hint: string;
  preview: boolean;
}

const endpoints: Endpoint[] = [
  {
    path: "/quran.json",
    label: "Surah index",
    hint: "All 114 surahs with names, ayah counts and metadata.",
    preview: true,
  },
  {
    path: "/surah/1.json",
    label: "One surah",
    hint: "Verses, translations, tafsir and recitations for a single surah.",
    preview: true,
  },
  {
    path: "/quran-complete.json",
    label: "Complete Quran",
    hint: "Everything in one ~13 MB file.",
    preview: false,
  },
];

export function ApiExplorer({ baseUrl }: { baseUrl: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function run(endpoint: Endpoint) {
    setActive(endpoint.path);
    setLoading(endpoint.path);
    setOutput("");
    setError(null);

    try {
      const response = await fetch(`${baseUrl}${endpoint.path}`);
      if (!response.ok) {
        setError(`Request failed with ${response.status}.`);
        return;
      }
      const data: unknown = await response.json();
      setOutput(JSON.stringify(data, null, 2).slice(0, 1600));
    } catch {
      setError("Network error - could not reach GitHub.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Base URL
        </span>
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-foreground">
          {baseUrl}
        </code>
        <CopyButton value={baseUrl} />
      </div>

      <div className="mt-4 space-y-3">
        {endpoints.map((endpoint) => {
          const isActive = active === endpoint.path;
          return (
            <div key={endpoint.path} className="rounded-xl border border-line bg-panel p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-emerald/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald">
                  GET
                </span>
                <code className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
                  {endpoint.path}
                </code>
                <CopyButton value={`${baseUrl}${endpoint.path}`} />
                {endpoint.preview ? (
                  <button
                    type="button"
                    onClick={() => {
                      void run(endpoint);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {loading === endpoint.path ? (
                      <span className="size-3 animate-spin rounded-full border border-accent/30 border-t-accent" />
                    ) : (
                      <Icon name="code" className="size-3.5" />
                    )}
                    Try it
                  </button>
                ) : (
                  <a
                    href={`${baseUrl}${endpoint.path}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    <Icon name="arrow-up-right" className="size-3.5" />
                    Open
                  </a>
                )}
              </div>
              <p className="mt-2 text-xs text-muted">
                <span className="text-foreground/80">{endpoint.label}</span> - {endpoint.hint}
              </p>

              {isActive && error ? (
                <p role="alert" className="mt-3 text-xs text-accent">
                  {error}
                </p>
              ) : null}

              {isActive && output ? (
                <>
                  <div className="mt-3 flex items-center gap-2 font-mono text-[10px]">
                    <span className="rounded bg-emerald/10 px-1.5 py-0.5 text-emerald">200 OK</span>
                    <span className="text-muted">application/json</span>
                  </div>
                  <pre className="mt-2 max-h-72 overflow-auto rounded-lg border border-line bg-inset p-3 font-mono text-[11px] leading-relaxed text-muted">
                    {output}
                    {"\n..."}
                  </pre>
                </>
              ) : null}
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-muted">
        Served straight from GitHub with CORS enabled, so you can call it from any browser app. No
        key required.
      </p>
    </div>
  );
}
