# CommitQuest — Your GitHub history as an RPG character

**Turn your GitHub contributions into XP, levels, character classes, achievements, and a profile card you can share.**

[![MIT license](https://img.shields.io/badge/license-MIT-purple)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Siddharth-M-S/commitquest)](https://github.com/Siddharth-M-S/commitquest/stargazers)
[![App version](https://img.shields.io/badge/version-0.1.0-purple)](package.json)
[![TypeScript](https://img.shields.io/badge/language-TypeScript-3178c6)](tsconfig.json)
[![Last commit](https://img.shields.io/github/last-commit/Siddharth-M-S/commitquest)](https://github.com/Siddharth-M-S/commitquest/commits/main/)

[Try CommitQuest](https://commitquest.netlify.app/) · [View a sample profile](https://commitquest.netlify.app/torvalds) · [FAQ](https://commitquest.netlify.app/faq)

<!-- Demo placeholder: add a GIF or screenshot at docs/commitquest-demo.gif showing a username search and a character card. -->
<!-- ![Searching for a GitHub user and revealing their CommitQuest character card](docs/commitquest-demo.gif) -->

## Why CommitQuest?

CommitQuest takes a GitHub profile and turns its contribution history into a character sheet. Commits, pull requests, reviews, and other signals feed the XP system. A developer’s most-used language influences their class, and contribution milestones unlock achievements. Look up a public profile and share the result as a link, a PNG character card, or a profile README badge.

| Tool | Best for | What you get |
| --- | --- | --- |
| **CommitQuest** | An RPG-style view of GitHub activity | XP, levels, language-based classes, achievements, a leaderboard, and shareable cards |
| [GitHub profiles](https://docs.github.com/en/account-and-profile/concepts/profile) | The original record of GitHub activity | Contribution calendar, activity, achievements, and pinned projects |
| [GitHub Readme Stats](https://github.com/anuraghazra/github-readme-stats) | Embedding GitHub stats in a profile README | Configurable stats, top-language, and repository cards |
| [GitHub Profile Trophy](https://github.com/ryo-ma/github-profile-trophy) | Displaying milestone trophies on a profile | A themed, embeddable trophy grid |

## Features

- **Public profile lookup.** Enter a GitHub username to generate a character sheet.
- **RPG progression.** See XP, level, class, skill bars, and achievements derived from contribution history.
- **Shareable results.** Share a profile URL, download a PNG card, or embed a badge in your GitHub profile README.
- **Leaderboard and comparison.** View the leaderboard and compare two public GitHub profiles side by side.
- **Self-hosting.** Next.js App Router, TypeScript, Tailwind CSS, the GitHub GraphQL API, and optional Upstash Redis.

XP is a game mechanic. It should never be used to judge developer skill, value, or productivity.

## Try it

| To do this | What to open |
| --- | --- |
| Generate a character | Enter a GitHub username on the [home page](https://commitquest.netlify.app/). |
| See an example | Open [torvalds’s character sheet](https://commitquest.netlify.app/torvalds). Use the profile’s share controls to copy a link, download a card, or copy a README badge. |
| Compare two developers | Open [Compare](https://commitquest.netlify.app/compare) and enter two usernames. |
| Explore the rankings | View the [leaderboard](https://commitquest.netlify.app/leaderboard). |

For a profile README, replace `YOUR_USERNAME` in both URLs:

```markdown
[![CommitQuest badge](https://commitquest.netlify.app/api/badge/YOUR_USERNAME)](https://commitquest.netlify.app/YOUR_USERNAME)
```

## Run locally

Use Node.js 22.19 or later and npm. The current lockfile requires Node.js 22.19 or later through Undici.

```bash
git clone https://github.com/Siddharth-M-S/commitquest.git
cd commitquest
npm ci
cp .env.local.example .env.local
```

Set `GITHUB_PUBLIC_TOKEN` in `.env.local` using a server-side token limited to public resources.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production build, use `npm run build` followed by `npm start`.

### Configuration

| Variable | When to set it |
| --- | --- |
| `GITHUB_PUBLIC_TOKEN` | Required for public GitHub profile lookups. Keep it server-side and grant only the access your deployment needs. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional shared storage for cached stats and the public leaderboard. Without Redis, the fallback is in memory. |

The app needs a Next.js host with server routes. See the [Netlify deployment guide](DEPLOY.md) for hosting details.

### Data and output formats

CommitQuest reads GitHub contribution data through the GitHub GraphQL API. It produces a browser profile, a PNG share card, an embeddable badge, and JSON from the stats endpoint. GitHub’s API limits and cache freshness affect what appears.

## Roadmap

- Improve character-card accessibility and document how XP and achievements are calculated.
- Add tests for XP thresholds, class mapping, and achievement edge cases.
- Improve first-run setup, host configuration, and deployment diagnostics.
- Make data freshness and unavailable contribution signals clearer on profiles.

## FAQ

**Why is my card behind my GitHub profile?** Results normally refresh on a six-hour cache window. GitHub API visibility and limits affect which contributions appear.

**Can I use my card in a profile README?** Yes. Use the badge example above, or copy the sharing snippet from your profile.

## Contributing

Use the [contributing guide](CONTRIBUTING.md), [code of conduct](CODE_OF_CONDUCT.md), and [issue templates](https://github.com/Siddharth-M-S/commitquest/issues/new/choose). Report security concerns privately as described in [SECURITY.md](SECURITY.md).

## License and disclaimer

CommitQuest’s source code is available under the [MIT License](LICENSE). Third-party assets and data retain their respective terms. CommitQuest is an independent project and is unaffiliated with GitHub. Use GitHub data in accordance with its terms and respect other people’s privacy.

If CommitQuest is useful to you, [star the repository](https://github.com/Siddharth-M-S/commitquest) or share your character card.
