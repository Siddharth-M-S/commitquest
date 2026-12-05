# Deploying CommitQuest on Netlify

CommitQuest uses Next.js server routes for profile lookup and image generation. The public app is [commitquest.netlify.app](https://commitquest.netlify.app/).

## Deploy

1. Import this GitHub repository into Netlify.
2. Use the repository root as the base directory. The checked-in `netlify.toml` runs `npm run build` on Node.js 22 and uses Netlify’s Next.js integration. The dependency lockfile requires Node.js 22.19 or later.
3. Add `GITHUB_PUBLIC_TOKEN` in your Netlify environment variables. Use a server-side token limited to public resources.
4. Optionally set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for a shared cache and persistent public leaderboard.
5. Deploy, look up a public GitHub username, and verify the profile, PNG download, badge, and side-by-side comparison.

Keep real credentials in Netlify’s environment variables and use [the local setup](README.md#run-locally) for development.

## Troubleshooting public profiles

If a profile fails to load, check that the token has been set for the deployed context, that it has access to the public GitHub GraphQL API, and that it has not exhausted its rate limit. Inspect the Netlify logs for the relevant request. Remove credentials and tokens before sharing logs.

The app works with an in-memory fallback if Redis is unavailable or unconfigured. In-memory data does not survive a restart and can differ between hosts or instances.
