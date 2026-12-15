import {readFileSync,writeFileSync} from 'node:fs';
const page='public/index.html';
let html=readFileSync(page,'utf8');
const css=readFileSync('scripts/home-products.css','utf8');
const products=readFileSync('scripts/home-products.html','utf8');
const start='<!-- home-products:start -->',end='<!-- home-products:end -->';
const a=html.indexOf(start),b=html.indexOf(end,a);
if(a<0||b<0)throw Error('Homepage product markers missing');
html=html.slice(0,a)+start+'\n'+products+'\n'+html.slice(b);
writeFileSync('public/assets/home-products.css',css);
html=html.replace(/<style id="product-showcase-styles">[\s\S]*?<\/style>/,
  '<link rel="stylesheet" href="/assets/home-products.css">');
writeFileSync(page,html);
