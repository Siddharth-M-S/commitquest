# Deploying CommitQuest

CommitQuest needs a host that runs Next.js server routes, such as Netlify or Vercel.

## Build settings

1. Import this GitHub repository and choose the Next.js framework preset.
2. Set the Node.js version to 22.19 or later. The current dependency lockfile requires this through Undici. For Netlify, update the `NODE_VERSION` in `netlify.toml` before building with the current lockfile.
3. Use `npm run build`. Let the host’s Next.js integration handle server routes.
4. Add the server-side variables from [the README](README.md#configuration). Keep credentials in the host’s environment settings.

For public profiles, set `GITHUB_PUBLIC_TOKEN`. Upstash Redis is recommended when you want cached profiles, preferences, and Pro state to persist across instances and redeploys.

## GitHub sign-in

Use a GitHub OAuth App configured for the exact production hostname. These settings are separate on each hosting project.

| Hostname | `NEXTAUTH_URL` | GitHub OAuth authorization callback URL |
| --- | --- | --- |
| Netlify | `https://commitquest.netlify.app` | `https://commitquest.netlify.app/api/auth/callback/github` |
| Vercel | `https://commitquest.vercel.app` | `https://commitquest.vercel.app/api/auth/callback/github` |
| Local development | `http://localhost:3000` | `http://localhost:3000/api/auth/callback/github` |

If you serve sign-in from multiple hostnames, configure a separate OAuth App for each hostname, or choose one canonical hostname for sign-in. In each deployment, use the matching OAuth App’s `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`. Set a stable `NEXTAUTH_SECRET` and redeploy after changing environment variables. [GitHub OAuth App settings](https://github.com/settings/developers)

### Troubleshoot sign-in

- **Sign-in errors before GitHub opens.** Check that the deployment has the OAuth client ID and secret, and inspect the NextAuth server log for the underlying provider error.
- **GitHub opens, then the app shows an error.** Confirm the registered callback exactly matches the deployment’s host and path. Verify that the client ID and secret are from the same GitHub OAuth App and that the callback request appears in the host’s function logs.
- **The browser sends you to a different domain.** Check `NEXTAUTH_URL`, the GitHub callback registration, and any host redirects together. Test from a fresh tab on the selected hostname.

The generic NextAuth sign-in screen may hide the provider’s reason. When asking for help, share the error code and a redacted log line. Keep authorization codes, cookies, tokens, and client secrets out of screenshots and messages.

## Pro and storage

The current app verifies a GitHub star to enable Pro. Its pricing screen does not require checkout. The Stripe placeholders in the environment template are unused by the current route set. Test Pro and GitHub sign-in with a separate OAuth App and development Redis database before changing production credentials.
