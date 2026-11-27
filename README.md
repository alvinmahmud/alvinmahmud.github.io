# Alvin Mahmud's Portfolio

My single-page portfolio, built with React, TypeScript, and Vite and deployed to GitHub Pages.

Visit [alvinmahmud.github.io](https://alvinmahmud.github.io/).

## Development

```bash
npm install
npm run dev
```

## Featured projects

Featured projects follow the public repositories pinned on the `alvinmahmud` GitHub profile, in pin order. During deployment, `scripts/sync-pinned-repositories.mjs` queries GitHub's GraphQL API using the temporary Actions `github.token` and updates `src/pinned-repositories.json` before building. The token is only used in that workflow step and is never bundled into the site.

Local builds use the checked-in snapshot (initially matching the profile pins). Repository details still refresh through the existing public GitHub request; the snapshot also covers pins outside the account's own repository list. Private pins are excluded. API failures fail the sync before overwriting the snapshot rather than silently publishing an incorrect featured list.

After changing your GitHub pins, rerun **Deploy portfolio to GitHub Pages** or push a portfolio change to publish the new selection. Pin changes are not pushed live to the browser automatically. Deployment-generated snapshots are not committed back to Git.

Test the sync logic without credentials or network access:

```bash
node --test scripts/sync-pinned-repositories.test.mjs
```

## ReactDex demo

The Pages workflow checks out `alvinmahmud/ReactDex` at `main`, builds it with the `/ReactDex/` base path, and includes its output in `dist/ReactDex/`. The featured ReactDex card links to both the GitHub source and the live demo. ReactDex source stays in its own repository.

To preview the combined deployment locally:

```bash
git clone --depth 1 https://github.com/alvinmahmud/ReactDex.git .reactdex-build
npm ci --prefix .reactdex-build
npm run build
npm run build --prefix .reactdex-build -- --base=/ReactDex/
cp -R .reactdex-build/dist dist/ReactDex
npm run preview
```

Clone only once; on later runs, update the ignored `.reactdex-build` checkout with `git -C .reactdex-build pull --ff-only`. Copy into a freshly built portfolio `dist/` as above. Visit `/ReactDex/` on the preview server. The portfolio dev server does not build or serve ReactDex.

ReactDex changes are included on the next portfolio deployment. After updating ReactDex, rerun the portfolio's **Deploy portfolio to GitHub Pages** workflow to publish the latest demo without changing the portfolio source.

## SuperMarioSurvivors demo

The same Pages workflow builds `alvinmahmud/SuperMarioSurvivors` from `main` and publishes it at `/SuperMarioSurvivors/`. The featured card uses the existing Live Demo link styling.

The game's current source loads sprites and its logo from root-relative `/assets/` URLs. Before building, `scripts/prepare-supermario-demo.mjs` rewrites those URLs in the temporary checkout to `/SuperMarioSurvivors/assets/`, including interpolated enemy sprite paths. The original game repository is not modified. Vite's `--base` option handles the generated JavaScript and stylesheet URLs.

To preview the game alongside the portfolio:

```bash
git clone --depth 1 https://github.com/alvinmahmud/SuperMarioSurvivors.git .supermario-build
node scripts/prepare-supermario-demo.mjs
npm ci --prefix .supermario-build
npm run build
npm run build --prefix .supermario-build -- --base=/SuperMarioSurvivors/
cp -R .supermario-build/dist dist/SuperMarioSurvivors
npm run preview
```

Clone only once and visit `/SuperMarioSurvivors/` on the preview server. The portfolio dev server does not serve the game. As with ReactDex, game updates are published on the next portfolio deployment; rerun the portfolio deployment workflow after pushing game changes. Each deployment uses a fresh checkout and applies the asset-path adjustment automatically.

Run the deployment helper tests with `node --test scripts/*.test.mjs`.

## Contact form

The Contact tab uses Formspree to forward messages to your inbox. Sending stays disabled until the endpoint is configured; visitors can still use the direct email and social links.

1. Create and verify a form at [Formspree](https://formspree.io/) with your preferred receiving email.
2. Set `contactFormEndpoint` in `src/data.ts` to the form's public HTTPS endpoint.
3. Rebuild and deploy (or use the dev server), then send a test message to verify delivery and reply-to behavior.

The endpoint is public, not a secret. Never add email credentials or private API keys. Submitted names, email addresses, optional phone numbers, and messages are processed by Formspree. Free-tier limits and spam protections are managed in your Formspree account.

### Basic spam protection

The form includes Formspree's `_gotcha` honeypot and a one-minute browser-side cooldown between submission attempts. The cooldown is stored locally to cover reloads and other tabs (with an in-memory fallback if storage is blocked). Rate-limit responses from Formspree show a dedicated message.

The cooldown only discourages repeated use of the UI; it is not a security boundary and cannot block direct requests to the public endpoint. Review and enable the spam/CAPTCHA protections available in your Formspree account for server-side enforcement. No private credentials or custom backend are needed for the frontend protections.

## Checks

```bash
npm run format:check
npm run build
```

Pushing to `main` builds the app and deploys the generated `dist/` directory through GitHub Actions.
