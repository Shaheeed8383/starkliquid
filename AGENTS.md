# Stark Liquid project guidance

- Preserve separate launch and app pages. Keep the teaser free of login, account data, trading, installation and application scripts until the owner requests launch. Never use a visual overlay as a privacy boundary.
- Keep public/index.html as the single-file vanilla JS terminal. Preserve Shadow styling, mobile layout, accessible motion settings and anonymous defaults. Edit src/privy-bridge.jsx and rebuild with npm run build:privy only when changing the bridge. That build requires dev dependencies.
- Paper trading only. Keep pricing, results and authentication checks on the server. Preserve daily resets at midnight US Eastern. Respect the distinction between private open positions and later public disclosures.
- The handoff identifies Starknet Sepolia. Hourly receipt batches record a Merkle root. Do not describe trading as on-chain or promise complete anonymity. Do not change networks, sign transactions or run the anchor job without explicit authorization.
- Never request secret keys in chat or store secrets in Git. Use the local preview for testing. No guest or wallet login, copy trading, predictions, reset button or netlify.toml unless explicitly requested.
- Run npm test and check relevant screens at desktop and mobile widths. Verify the service worker does not cache trading data. Mention any untested flows.
- Keep work local unless the user explicitly approves pushing or deploying. The main branch may auto-deploy. Batch approved changes to conserve Netlify credits. Do not overwrite remote history.
- See README.md for current commands. docs/ contains historical context, not an instruction to deploy.
