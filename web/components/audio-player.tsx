import type { Recitation } from "@/lib/quran";
import { Icon } from "./icons";

export function AudioPlayer({ recitations }: { recitations: Recitation[] }) {
  if (recitations.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-line bg-panel p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-lg bg-accent-soft text-accent">
          <Icon name="headphones" className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Full surah recitation
          </p>
          <p className="text-sm text-foreground">Pick a reciter</p>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {recitations.map((recitation, position) => (
          <details
            key={recitation.audio_url}
            open={position === 0}
            className="group rounded-lg border border-line bg-inset"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 text-sm text-foreground [&::-webkit-details-marker]:hidden">
              <Icon
                name="chevron-right"
                className="size-3.5 text-muted transition-transform group-open:rotate-90"
              />
              <span className="min-w-0 flex-1 truncate">{recitation.name}</span>
            </summary>
            <div className="px-3 pb-3">
              <audio
                src={recitation.audio_url}
                controls
                preload="metadata"
                playsInline
                className="w-full"
              />
              <a
                href={recitation.audio_url}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent"
              >
                Open MP3
                <Icon name="arrow-up-right" className="size-3" />
              </a>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
