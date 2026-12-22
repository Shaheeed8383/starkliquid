# Stark Liquid: project handoff

You are helping me (Saba) continue building **Stark Liquid**. Read this whole file before suggesting changes. The full code is in the attached `starkliquid-project.zip`.

## What it is
- A **paper-trading perpetuals site** for the Starknet ecosystem. No real money.
- Theme: privacy / "Shadow terminal". Tagline area says "Shadow terminal · Starknet".
- Live: https://starkliquid.netlify.app
- Code: private GitHub repo `Shaheeed8383/starkliquid` (branch `main`)
- Hosting: Netlify, which auto-deploys on every push to `main`. Build takes about 90 seconds.
- **Netlify credits are low (about 73 left).** Each deploy costs credits, so batch changes into as few pushes as possible.

## Stack
- **Frontend:** a single file, `public/index.html` (vanilla JS, no framework). The main script is wrapped in `{ }`. Charts use TradingView Lightweight Charts. Live prices come from the Hyperliquid public API (367 markets).
- **Backend:** one Netlify Function, `netlify/functions/api.mjs`, served at `/api/*`.
  - Storage: Netlify Blobs, with a `withJSON(store, key, fn, init)` helper for conditional (safe) writes.
  - Auth: Privy JWT, verified with `jose`.
- **Scheduled function:** `netlify/functions/anchor-hourly.mjs` (cron `5 * * * *`). It calls `runAnchor()` from api.mjs. Netlify's UI has a "Run now" button for it.
- **Smart contract:** `contracts/receipt_anchor/src/lib.cairo` (Cairo), compiled builds in `netlify/functions/lib/anchor-class.mjs`.
- **Login:** Privy only (Email, Google, X). There is no wallet login and no guest mode.

## Netlify environment variables (names only. Never share the values.)
- `PRIVY_APP_ID`, `PRIVY_VERIFICATION_KEY`
- `STARK_NETWORK=sepolia` (safe default; set explicitly to `mainnet` for a reviewed mainnet cutover)
- `STARK_ACCOUNT_ADDRESS`: my Starknet wallet, which sends the anchor transactions
- `STARK_PRIVATE_KEY`: secret, which I entered myself. **Never ask me to paste it into chat.**
- Optional: `STARK_RPC`, `STARK_PUBLIC_RPC`, `STARK_ANCHOR_CONTRACT`. Mainnet anchoring now requires an already deployed contract; see `docs/starknet-mainnet-anchor.md`.

## Features (all live)
- **Trading:**
  - market and limit orders, take profit / stop loss
  - leverage up to 1000x, with max win capped at 25x collateral
  - liquidations and a refill option
- **Daily reset** at 00:00 US Eastern time. Balance resets, and there is a server-verified daily leaderboard plus the previous day's results.
- **1v1 Duels:** an invite link challenge, with a "Dark duel" option where neither player sees the other's positions until the end.
- **Time Machine:** replays of historical market moments, plus a Mystery mode where the market and date are hidden.
- **First-visit walkthrough** (stored in localStorage as `sl_tour`).
- **Privacy / Shadow features:**
  - Shadow mode: a daily random codename instead of your real name
  - Sealed trades: open positions show only a SHA-256 receipt, and the details are revealed when the trade closes
  - Signed proof links (`?proof=ID`): server-signed PnL/rank, anonymous by default
  - Stealth screen
  - Download my data, and Delete my account
  - Display name lives in the Privacy panel
- **Starknet anchoring:** see below.
- **Removed on purpose (don't add back):** "Call it" predictions, copy trading, guest/wallet login, the reset button, `netlify.toml`.

## Starknet anchoring (how it works)
1. Each sealed-trade receipt and each proof link becomes a "leaf". Leaves are grouped by UTC hour (batch id `YYYYMMDDHH`) in the Blob store `anchorleaves`.
2. Each hour, the scheduled job builds a Merkle tree:
   - leaf = sha256('sl-leaf|'+value)
   - parent = sha256(left||right)
   - a lone node moves up unchanged
   - root on-chain = '0x' + first 62 hex chars, to fit a felt
3. It calls `anchor(batch, root, count)` on the **ReceiptAnchor** contract. The contract is owner-only and write-once per batch. It only anchors finished hours, after a 3-minute settle, and the results are stored in the Blob store `anchors`.
4. On the site, the receipt modal and proof page rebuild the Merkle root in the browser. They then read `get_anchor` live from Starknet via RPC and show "✓ Anchored on Starknet".
5. The job is resumable because Netlify functions time out at 30 seconds. Progress is stored in the `meta` blob `anchorContract`.

**Live on Starknet Sepolia:**
- Contract: `0x6d50792b6ed91e189f787a50bab248658c6b3b2da61e060d29f703eeaecf51c`
- Class hash (Sierra 1.10.0, Cairo 2.22): `0x54500bd07f24e130b4ad156dfbc6472b1c83ccbbbf689d0acd67a76fd179c5c`
- Deploy tx: `0x34e22b2ed95fa955a3d7f5aabfe904c09551d5e132a506cdeb2c51b8c95b766`
- First anchor txs: `0x6dbc7ea99597b20cbc5aa8c42a6289a30e8f60ca79324febfc2c8e4722c44b8` (batch 2026121219) and `0xdcf409cd89ce02f11d54a551dc54534c31a7bcbe4e516b0b3190b5ecd0ce3e` (batch 2026121218)
- Explorer: https://sepolia.voyager.online

**Lessons learned (important):**
- Starknet Sepolia (Dec 2026) only accepted **Sierra 1.10.0** (Cairo 2.22) contract classes. Older builds were rejected with "Invalid contract class".
- PublicNode's Sepolia RPC can't compile Sierra 1.10, so the default RPC is ZAN: `https://api.zan.top/public/starknet-sepolia` (and `…/starknet-mainnet`).
- ZAN rate-limits requests per second. The code uses `tip: 0` (this stops starknet.js scanning blocks) plus a retry on rate errors. If fee estimation fails, it falls back to explicit `resourceBounds`.
- The library is `starknet@10` (starknet.js).

## How I deploy
- I usually upload a zip of the project to GitHub (repo → Add file → Upload files) and commit to `main`. Netlify then builds automatically.
- The zip contains: `public netlify src contracts package.json package-lock.json README.md .gitignore`.

## Rules for helping me
- Keep `public/index.html` as a single file, and keep the current look (dark "Shadow" theme).
- Test changes carefully before I push. Every deploy costs Netlify credits.
- Never ask for my private key or the Privy App Secret.
- Explain things simply. I'm not a full-time developer.

## Ideas still open
- Switch anchoring to Starknet **mainnet** only after reviewing `docs/starknet-mainnet-anchor.md`, setting the mainnet contract and RPC environment, and approving the gas budget.
- Grow reach in the Starknet ecosystem, for example by posting the Voyager links and the "Anchored on Starknet" proof pages on X and tagging Starknet accounts.
