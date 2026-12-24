import Link from "next/link";
import { githubUrl } from "@/lib/site";
import { Icon } from "./icons";
import { AyahSearch } from "./ayah-search";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#surahs", label: "Read" },
  { href: "#api", label: "API" },
  { href: "#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Holy Quran home">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-on-accent shadow-[0_0_20px_-4px_var(--accent)]">
            <Icon name="book-open" className="size-4" />
          </span>
          <span className="max-[359px]:hidden text-[17px] font-semibold tracking-tight">
            Holy Quran
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AyahSearch />
          <ThemeToggle />
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-white/20 hover:text-foreground sm:grid"
            aria-label="Holy Quran on GitHub"
          >
            <Icon name="github" className="size-4" />
          </a>
          <a
            href="#surahs"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3 text-sm font-medium text-on-accent transition-colors hover:bg-accent-strong sm:px-4"
          >
            <Icon name="book-open" className="size-3.5" />
            <span className="hidden min-[380px]:inline">Start reading</span>
          </a>
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
