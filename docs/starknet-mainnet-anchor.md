# Starknet mainnet receipt anchoring

Stark Liquid remains paper trading. Receipt hashes are batched hourly; the app does not submit trades on-chain. The current Worker configuration remains on Starknet Sepolia until an owner changes its environment variables.

## Configuration

The API reads `STARK_NETWORK`, `STARK_RPC`, `STARK_PUBLIC_RPC`, `STARK_ACCOUNT_ADDRESS`, `STARK_PRIVATE_KEY`, and `STARK_ANCHOR_CONTRACT` from the runtime environment. `STARK_NETWORK` accepts `mainnet`, `sepolia`, or `devnet`; an unset or unrecognized value safely selects Sepolia. Mainnet receipts link to Voyager at `https://voyager.online`; Sepolia receipts link to `https://sepolia.voyager.online`.

For a reviewed mainnet cutover, set these in the Cloudflare Worker environment:

- `STARK_NETWORK=mainnet`
- `STARK_ACCOUNT_ADDRESS` to a dedicated mainnet account address
- `STARK_ANCHOR_CONTRACT` to the already deployed mainnet receipt anchor
- `STARK_PUBLIC_RPC` to the read RPC used by the anchors panel
- `STARK_RPC` to the transaction RPC if it differs from the public read RPC
- `STARK_PRIVATE_KEY` as a Cloudflare secret only

Do not put a private key in `wrangler.json`, source control, a `.dev.vars` file that might be committed, or chat. The account address, RPC, and contract address are public identifiers; RPC URLs containing credentials should also be stored as secrets.

Example secret setup, run by the account owner after selecting the correct Worker environment:

```powershell
npx wrangler secret put STARK_PRIVATE_KEY
npx wrangler secret put STARK_RPC
```

Set the public variables in the Cloudflare Worker settings. Keep the existing hourly cron (`5 * * * *`) so closed receipt hashes continue to be batched once per hour.

## Contract deployment

There is no mainnet receipt anchor contract address in the repository configuration. Automatic anchor-contract deployment is disabled on mainnet: without a mainnet contract configured, the scheduled anchor returns a clear skipped status instead of declaring or deploying a contract. Sepolia's existing behavior is unchanged.

The prepared `scripts/deploy-anchor-mainnet.mjs` script defaults to a dry run and sends no transactions. To deploy later, the owner must:

1. Create or select a dedicated Starknet mainnet account and fund it with enough STRK for contract declaration, deployment, and hourly anchor transactions.
2. Provide `STARK_NETWORK=mainnet`, `STARK_RPC`, `STARK_ACCOUNT_ADDRESS`, and `STARK_PRIVATE_KEY` securely in a trusted local shell.
3. Run `node scripts/deploy-anchor-mainnet.mjs` to review the plan. This is read only.
4. After approving the cost, run `node scripts/deploy-anchor-mainnet.mjs --broadcast` and type `DEPLOY TO MAINNET` at the prompt.
5. Verify the deployment transaction and contract on Voyager, then set `STARK_ANCHOR_CONTRACT` in the Cloudflare Worker environment.
6. Review the Worker variables and scheduled function before deploying the Worker. This repository change has not deployed anything.

The script was not run with `--broadcast`; no declaration or deployment transaction was sent.
