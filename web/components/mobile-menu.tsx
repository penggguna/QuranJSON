"use client";

import { useRef } from "react";
import { githubUrl } from "@/lib/site";
import { Icon } from "./icons";

export interface NavLink {
  href: string;
  label: string;
}

export function MobileMenu({ links }: { links: NavLink[] }) {
  const details = useRef<HTMLDetailsElement>(null);

  function close() {
    if (details.current) {
      details.current.open = false;
    }
  }

  return (
    <details ref={details} className="relative md:hidden">
      <summary
        className="grid size-9 cursor-pointer list-none place-items-center rounded-full border border-line text-muted [&::-webkit-details-marker]:hidden"
        aria-label="Open menu"
      >
        <Icon name="menu" className="size-4" />
      </summary>
      <nav
        className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-line bg-panel p-1.5 shadow-2xl"
        aria-label="Mobile"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={close}
            className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          onClick={close}
          className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
        >
          GitHub
        </a>
      </nav>
    </details>
  );
}
