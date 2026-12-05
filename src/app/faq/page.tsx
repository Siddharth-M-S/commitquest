import Link from "next/link";

export const metadata = {
  title: "FAQ — CommitQuest",
  description: "How CommitQuest generates, compares, and shares GitHub RPG cards.",
};

const questions = [
  {
    title: "How do I create a character card?",
    answer: <>Enter a public GitHub username on the <Link className="text-purple-400 hover:underline" href="/">home page</Link> and choose Reveal.</>,
  },
  {
    title: "How are XP and classes calculated?",
    answer: <>XP combines GitHub activity such as commits, pull requests, reviews, issues, stars, and streaks. Your most-used language determines the primary class. These scores are for the game and do not measure developer skill.</>,
  },
  {
    title: "Why do my stats differ from GitHub?",
    answer: <>The app uses the contribution data available from GitHub’s public profile APIs. Time zones, contribution visibility, and a cache of up to six hours can affect when numbers change.</>,
  },
  {
    title: "How do I share or embed a card?",
    answer: <>Open a profile and choose Download PNG, Copy link, Share, or Copy README badge. The badge option copies Markdown you can paste into a GitHub README.</>,
  },
  {
    title: "Can I compare two developers?",
    answer: <>Yes. Open <Link className="text-purple-400 hover:underline" href="/compare">Compare</Link> and enter two public GitHub usernames.</>,
  },
  {
    title: "How do I appear on the leaderboard?",
    answer: <>Opening a public profile refreshes its entry. The <Link className="text-purple-400 hover:underline" href="/leaderboard">leaderboard</Link> ranks profiles by XP.</>,
  },
  {
    title: "What data does CommitQuest use?",
    answer: <>See the <Link className="text-purple-400 hover:underline" href="/privacy">privacy policy</Link> for details about public profile data, caching, and leaderboard entries.</>,
  },
];

export default function FaqPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-black tracking-tight">Frequently asked questions</h1>
      <div className="mt-7 divide-y divide-gray-800">
        {questions.map(({ title, answer }) => (
          <details key={title} className="py-4">
            <summary className="cursor-pointer font-bold text-gray-100">{title}</summary>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{answer}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
