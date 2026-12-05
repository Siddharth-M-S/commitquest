import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — CommitQuest",
  description: "How CommitQuest uses public GitHub data.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-300">
        <section>
          <h2 className="mb-2 text-base font-bold text-white">Public GitHub data</h2>
          <p>CommitQuest looks up public GitHub profiles using GitHub’s API. It uses public names, usernames, avatars, contribution statistics, and repository language data to generate cards and comparisons.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">Cache and leaderboard</h2>
          <p>The service caches profile results for up to six hours. It can store a public profile’s username, avatar, class, level, and XP in the public leaderboard. If configured, Upstash Redis stores this data for the service.</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-bold text-white">Contact</h2>
          <p>For questions or requests about data stored by CommitQuest, contact the maintainer through <a className="text-purple-400 hover:underline" href="https://github.com/Siddharth-M-S">GitHub</a>. GitHub controls the underlying public profile data.</p>
        </section>
      </div>
      <Link href="/terms" className="mt-8 inline-block text-sm text-purple-400 hover:underline">Terms &amp; Conditions</Link>
    </main>
  );
}
