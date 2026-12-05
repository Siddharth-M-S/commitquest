import Link from "next/link";
import { CompareForm } from "@/components/CompareForm";

export const runtime = "nodejs";
export const revalidate = 0;

export const metadata = {
  title: "Compare — CommitQuest",
  description: "Compare two developers' CommitQuest cards side by side.",
};

export default async function ComparePage() {
  return (
    <main className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-purple-400"
          >
            ← CommitQuest
          </Link>
          <Link
            href="/leaderboard"
            className="text-sm text-gray-500 hover:text-purple-400"
          >
            🏆 Leaderboard →
          </Link>
        </div>

        <h1 className="text-4xl font-black tracking-tight">
          ⚔ Compare Developers
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          Put two GitHub profiles head-to-head, stat for stat.
        </p>

        <CompareForm initialA="" />
      </div>
    </main>
  );
}
