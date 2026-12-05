# CommitQuest handbook

[Live app](https://commitquest.netlify.app/) · [Local setup](README.md#run-locally) · [Netlify deployment](DEPLOY.md)

## Application flow

1. Enter a public GitHub username to open a character sheet.
2. CommitQuest fetches public profile and repository metadata and retrieves GitHub contribution statistics by year.
3. The RPG engine calculates XP, levels, language classes, skill bars, and achievements.
4. Use the card controls to download a PNG, share a profile, or copy Markdown for a README badge.
5. Compare two usernames or browse the public leaderboard.

## Source map

| Path | Purpose |
| --- | --- |
| `src/app/[username]/` | Public character sheet |
| `src/app/compare/` | Comparison form and two-profile results |
| `src/app/leaderboard/` | Public XP leaderboard |
| `src/app/api/stats/[username]/` | JSON profile stats |
| `src/app/api/og/[username]/` | PNG share card |
| `src/app/api/badge/[username]/` | Embeddable SVG badge |
| `src/lib/github/` | Public GitHub GraphQL queries and aggregation |
| `src/lib/rpg/` | RPG formulas, class mapping, achievements, and skill calculations |
| `src/lib/cache.ts`, `src/lib/leaderboard.ts` | Public results cache and leaderboard storage |

## Runtime configuration

A server-side `GITHUB_PUBLIC_TOKEN` is required for live data. Use Upstash Redis for shared caching and leaderboard storage, or run locally with the in-memory fallback. The application and dependencies use Node.js 22.19 or later.

The cache refreshes public profiles after six hours. Leaderboard entries are refreshed when their public profile is visited. The leaderboard uses its own public data namespace so earlier ranking data cannot be mixed into current public scores.

## RPG mechanics

### XP — `src/lib/rpg/xp.ts`
```
XP = commits×10 + PRs×50 + reviews×30 + issues×15 + stars×5
   + min(repos,50)×100 + longestStreak×25 + (currentStreak>0 ? currentStreak×10 : 0)
```
PRs/reviews outweigh commits, and repo XP is capped at 50 repos — to discourage farming.

### Levels — `src/lib/rpg/levels.ts`
`xpForLevel(n) = floor(100 × n^2.2)` (fast early, demanding late). Titles:

| Min level | Title |
|-----------|-------|
| 1 | Apprentice Coder |
| 5 | Code Squire |
| 10 | Senior Dev |
| 15 | Architect |
| 20 | Principal Engineer |
| 25 | Tech Lead |
| 30 | Staff Engineer |
| 40 | Distinguished Engineer |
| 50 | 10x Mythic |

### Rarity — `src/lib/card-theme.ts`
`<10` COMMON · `≥10` RARE · `≥20` EPIC · `≥30` LEGENDARY (holo) · `≥50` MYTHIC (holo).

### Class / Skills — `src/lib/rpg/skills.ts`
30 language→class mappings (TypeScript→Ranger/DEX, Python→Wizard/INT, JavaScript→Rogue/AGI,
Rust→Paladin/DEF, Go→Monk/SPD, …); unmapped → **Wanderer (LCK)**. Skills = languages >2% of
code, top 5 by share; **primary class = most-written language** (sets the card color theme).

### Achievements — `src/lib/rpg/achievements.ts`
10 threshold-based: Month Warrior (30-day streak), Centurion (100-day), Polyglot (10+ langs),
PR Machine (100+ PRs), OSS Hero (100+ stars), Weekend Hacker, Code Tsunami (50+ in a day),
Code Sheriff (50+ reviews) — plus **Night Owl / Early Bird** which **can never unlock** (hour-of-day
data isn't exposed by GitHub).

## Maintainer recipes

- Tune XP in `src/lib/rpg/xp.ts` and add language classes in `src/lib/rpg/skills.ts`.
- Update achievement thresholds in `src/lib/rpg/achievements.ts`. Update `AchievementBadge.tsx` when a new achievement needs an icon.
- Change cache freshness in `src/lib/cache.ts`.
- Redesign the HTML card in `CharacterCard.tsx` and keep the share image in `src/app/api/og/[username]/route.tsx` visually consistent.
- Profile and comparison pages display a friendly error when GitHub data is unavailable. Route-level loading screens keep navigation responsive while requests are pending.

## Maintainer checks

Run `npx tsc --noEmit` and `npm run build`. With a development token, verify a public profile, unknown username, comparison, leaderboard, downloadable PNG, and SVG badge. Check the FAQ, privacy page, and terms with a mobile viewport.
