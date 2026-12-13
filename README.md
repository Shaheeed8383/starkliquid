# Stark Liquid

Open this folder in Codex. The complete app and the public teaser are separate. No deployment is required to work here.

## Local preview

Use Node.js 24 or newer. Dependencies are already installed in the original workspace. For a fresh copy, run npm ci --omit=dev --ignore-scripts. The Privy browser bundle is already built.

| Command | What opens |
| --- | --- |
| npm run launch | [Coming soon](http://127.0.0.1:5210/) on port 5210 |
| npm run dev | [Full app](http://127.0.0.1:5211/) on port 5211 |
| npm test | Checks launch isolation, PWA assets and temporary storage |

Run the two previews in separate terminals. On Windows use npm.cmd if PowerShell blocks npm. Stop a server with Ctrl+C.

The preview uses the real API handler with a temporary in-memory replacement for Netlify Blobs. Local records disappear on restart. The preview clears cloud credentials and does not run scheduled jobs. Market prices, chart downloads and Privy still use external services. Sign-in and ranked actions require a configured environment. Do not add production secrets to the preview.

## Where to edit

- [Coming-soon page](coming-soon/index.html) contains its own artwork, fonts and privacy copy. Only the contents of coming-soon belong in a standalone teaser deployment.
- [Full application](public/index.html) contains the terminal, login, themes, watchlist and animated PnL cards. Keep the manifest, service worker, icons and privy bundle alongside it.
- [API](netlify/functions/api.mjs) and [hourly anchor](netlify/functions/anchor-hourly.mjs) are production functions.
- [Handoff](docs/handoff.md) and [original notes](docs/original-readme.md) are historical references. The original archive build directions do not apply to this unpacked workspace.

## Version control

The local baseline came from the supplied archive and subsequent UI work. It has independent history. The private GitHub repo is configured for fetching. It has not been synced. Pushes are disabled locally. After authentication, fetch and compare with origin/main before integrating on a separate branch. Preserve upstream history. Never force-push the baseline. The handoff reports that main auto-deploys to Netlify.

On this Windows workspace, use .\git-local.cmd status if Git is missing from PATH. The portable Git installation is local only. A source ZIP needs its own Git installation.

## Release preparation

Run node scripts/package-release.mjs from a clean Git checkout to create both releases under dist. Requires Node 24+, Git and a tar command with ZIP support, such as Windows tar. This only creates files and runs tests.

- Coming-Soon/starkliquid-project.zip matches the original archive-based build. It contains a static opening page and no function code. Use only if you intend to take the trading API and scheduled job offline on that site.
- Coming-Soon/static-only.zip contains just the static page and routing rule for a separate static host.
- Full-App/starkliquid-project.zip contains public, Netlify functions, contracts, Privy source and package files for the archive-based build.

Never mix the two identically named archives. Validate the dashboard build settings and active Git branch against docs/original-readme.md before choosing one. Keep a prior deployment available for rollback. Use an isolated staging environment with separate data, scheduled jobs disabled and no signer for authentication tests. Do not use a production account for automated testing.

## Interactive teaser

The coming-soon page now includes one standalone promotional script. After editing that script, run node scripts/refresh-teaser-hash.mjs and npm test. Do not enable unrestricted inline scripts. The teaser uses no account, PWA, storage or trading code.

Shadow names and tags are random promotional artwork. They are not reserved or associated with a trading account. The optional video button uses the browser recorder. PNG is available independently. Share on X opens a composer with text and the deployed HTTPS origin. Visitors attach the saved artwork manually. The sealed-trade example hashes fixed sample data locally. No proof is recorded on Starknet.
