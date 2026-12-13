import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';

const path=new URL('../coming-soon/index.html',import.meta.url);
const page=readFileSync(path,'utf8');
const scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if(scripts.length!==1)throw Error('Expected one inline promotional script');
const digest=createHash('sha256').update(scripts[0][1].replace(/\r\n/g,'\n')).digest('base64');
const pattern=/script-src 'sha256-[A-Za-z0-9+/=]+'/;
if(!pattern.test(page))throw Error('Missing teaser script policy');
writeFileSync(path,page.replace(pattern,"script-src 'sha256-"+digest+"'"));
