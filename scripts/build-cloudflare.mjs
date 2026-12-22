import { build } from 'esbuild';

await build({
  entryPoints:['netlify/functions/api.mjs'],
  outfile:'cloudflare/api-bundle.mjs',
  bundle:true,
  format:'esm',
  platform:'node',
  target:'es2022',
  external:['node:*'],
  alias:{'@netlify/blobs':'./cloudflare/netlify-blobs-shim.mjs'},
  banner:{js:'import {createRequire as __slRequire} from "node:module"; const require = __slRequire("/worker.js");'}
});
console.log('Built cloudflare/api-bundle.mjs');
