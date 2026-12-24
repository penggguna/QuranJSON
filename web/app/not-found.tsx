import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-start justify-center px-4 py-24 sm:px-6">
      <p className="font-mono text-xs tracking-[0.16em] text-accent">## 404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Surah not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        This page does not exist. Head back to the index and pick a surah between 1 and 114.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 font-mono text-sm font-medium text-on-accent transition-colors hover:bg-accent-strong"
      >
        cd /
      </Link>
    </main>
  );
}
