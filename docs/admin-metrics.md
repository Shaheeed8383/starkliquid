# Admin metrics

The dashboard is available at `/admin/metrics`. The page does not expose data without a bearer token. The Worker reads the token from the Cloudflare secret `STARK_ADMIN_TOKEN`; do not add it to `wrangler.json`, source files, or Git.

Generate and configure a token from PowerShell:

```powershell
$token = node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
$token | npx wrangler secret put STARK_ADMIN_TOKEN
Remove-Variable token
```

Wrangler asks for the secret value in the terminal. Then deploy the Worker using the project's normal release process. This repository change does not set the remote secret or deploy.

The endpoint aggregates existing account history and confirmed anchor records. It does not record new tracking events or send analytics to another service. Trade counts are limited to retained account history (currently capped by the app) plus open positions. Daily and weekly active counts include an account with an open or closed trade in that window. A confirmed receipt count includes all receipt leaves in confirmed batches, including sealed trade fingerprints and public proofs.
