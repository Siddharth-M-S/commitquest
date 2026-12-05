import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-800 bg-[#06070d]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-black tracking-tight">
          Commit<span className="text-purple-500">Quest</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-300">
          <Link href="/leaderboard" className="hover:text-purple-400">Leaderboard</Link>
          <Link href="/compare" className="hover:text-purple-400">Compare</Link>
          <Link href="/faq" className="hover:text-purple-400">FAQ</Link>
        </nav>
      </div>
    </header>
  );
}
