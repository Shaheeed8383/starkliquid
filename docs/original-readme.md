# Stark Liquid: the private perps terminal

Paper-trade perpetual futures up to 1000x with live Hyperliquid prices. Players log in with Privy (Email, Google or X), trade under a daily codename with sealed trades, compete on a daily leaderboard, play dark duels and replay history in Time Machine. No real money.

Live: https://starkliquid.netlify.app (receipts anchored on Starknet)

## What's where

```
public/index.html            the whole website (one file)
public/privy/                Privy login bundle (already built)
public/logo.png, favicon.png, og-image.png
netlify/functions/api.mjs    server: login check, trading engine, leaderboard, privacy,
                             duels, proofs, Time Machine (historical candles are built in)
src/privy-bridge.jsx         source of the Privy login bundle
```

Every trade, duel and Time Machine move is priced and checked on the server, so results can't be faked from the browser.

## How it's deployed

The GitHub repo holds a single file, `starkliquid-project.zip`. Netlify unzips it at build time using the settings in its dashboard (Site configuration → Build & deploy):

- Build command: `(unzip -o starkliquid-project.zip || python3 -m zipfile -e starkliquid-project.zip .) && npm install --omit=dev --no-audit --no-fund`
- Publish directory: `public`
- Functions directory: `netlify/functions`

To update the site: rebuild the zip from this folder, upload it to the repo (Add file → Upload files → Commit), and Netlify redeploys in about a minute.

```
zip -qr starkliquid-project.zip public netlify src package.json package-lock.json README.md .gitignore
```

## Settings Netlify needs

Under Site configuration → Environment variables:

- `PRIVY_APP_ID`: the Privy app ID
- `PRIVY_VERIFICATION_KEY`: the public verification key from Privy (starts with `-----BEGIN PUBLIC KEY-----`; line breaks can be written as `\n`)

Optional:

- `SL_SECRET`: a long random string used to make codenames and sign proof links. If it's not set, the server creates one and keeps it in Netlify Blobs.

Never put the Privy App Secret anywhere. This project doesn't use it.

## Starknet anchoring

Every sealed-trade receipt and proof link goes into the current UTC hour's batch. Once an hour, `netlify/functions/anchor-hourly.mjs` publishes each finished batch's Merkle root to the `ReceiptAnchor` contract on Starknet. Only hashes go on-chain. Anyone can verify a receipt: the site gives out a Merkle path, the browser rebuilds the root and reads the stored root back from Starknet.

- Contract source: `contracts/receipt_anchor/src/lib.cairo` (compiled with Cairo 2.22.0 (Sierra 1.10.0) and 2.20.0 (Sierra 1.9.3); both builds are next to it and bundled in `netlify/functions/lib/anchor-class.mjs`).
- Roots are write-once: nobody, including the owner, can change an anchored hour.
- The job deploys the contract itself on its first run, using the wallet below.

Environment variables (Site configuration → Environment variables):

- `STARK_ACCOUNT_ADDRESS`: address of a dedicated Starknet wallet used only for anchoring
- `STARK_PRIVATE_KEY`: that wallet's private key (mark it as a secret)
- `STARK_NETWORK` (optional): `mainnet` (default) or `sepolia`
- `STARK_RPC` / `STARK_PUBLIC_RPC` (optional): RPC endpoints; default ZAN public nodes (`https://api.zan.top/public/starknet-mainnet` or `-sepolia`)
- `STARK_ANCHOR_CONTRACT` (optional): use an already deployed contract instead of deploying one

Keep only a few STRK in the anchoring wallet. Until the variables are set, receipts are still collected, and older hours are anchored once anchoring is switched on.

## Privy dashboard

- Login methods: Email, Google, X.
- Allowed origins: `https://starkliquid.netlify.app` (and `https://starkliquid.fun` once that domain is connected).
- Development mode allows 150 users; switch the app to production before a public launch.

## Data

All game data lives in Netlify Blobs: accounts, daily leaderboards, duels, proofs and Time Machine runs. Players can download their data or delete their account from the Privacy panel.
