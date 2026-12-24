import type { ReactNode } from "react";

const symbols: Record<string, ReactNode> = {
  play: <polygon points="6 3 20 12 6 21 6 3" />,
  copy: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  share: (
    <>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </>
  ),
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
};

export function AyahSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="hidden" aria-hidden="true">
      {Object.entries(symbols).map(([name, content]) => (
        <symbol
          key={name}
          id={`ayah-icon-${name}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {content}
        </symbol>
      ))}
    </svg>
  );
}

export function AyahIcon({ name }: { name: keyof typeof symbols }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden="true">
      <use href={`#ayah-icon-${name}`} />
    </svg>
  );
}
