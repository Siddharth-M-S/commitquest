# Contributing to CommitQuest

Focused bug reports, documentation edits, accessibility improvements, and tests are welcome. For changes to the XP formula, GitHub OAuth, or stored data, open an issue to discuss the behavior first.

## Local setup

Use Node.js 22.19 or later. Follow [the README](README.md#run-locally) to install dependencies and configure local credentials. Use placeholders in examples and keep real credentials in your ignored `.env.local`.

## Before opening a pull request

1. Branch from `main` and keep the changes focused.
2. Run `npx tsc --noEmit` and `npm run build`.
3. If the change affects profiles, test a public profile and an unknown username. Review the card on mobile and with keyboard navigation.
4. If it affects sign-in, Pro features, or storage, test against a throwaway OAuth app and development data.
5. Describe your verification and update affected documentation or the [changelog](CHANGELOG.md).

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Contributions are accepted under the [MIT License](LICENSE).
