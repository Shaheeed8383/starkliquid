import {createHash} from 'node:crypto';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {getStore} from './memory.mjs';
test('Launch page stays separate from the PWA',()=>{
 const page=readFileSync('coming-soon/index.html','utf8');
 assert.match(page,/Launching soon/i);
 assert.doesNotMatch(page,/<script\s|<form|rel="manifest"|SLPrivy|serviceWorker|localStorage|fetch\(|WebSocket|\/api\//i);
 const blocks=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 assert.equal(blocks.length,1);
 const js=blocks[0][1].replace(/\r\n/g,'\n');
 const hash=createHash('sha256').update(js).digest('base64');
 assert.ok(page.includes("script-src 'sha256-"+hash+"'"));
 assert.ok(page.includes('PROMO CARD') && page.includes('SIMULATION'));
 assert.ok(page.includes('https://x.com/intent/tweet'));
 assert.match(page,/Starknet Sepolia/);
});
test('Application and bundled assets are present',()=>{
 const app=readFileSync('public/index.html','utf8');
 for(const name of ['slInstall','clipBtn','sma50','skins','mLogin'])assert.ok(app.includes(name));
 for(const asset of ['privy/bridge.js','sw.js',...JSON.parse(readFileSync('public/manifest.webmanifest')).icons.map(i=>i.src.slice(1))])assert.ok(existsSync('public/'+asset));
});
test('Local preview respects conditional writes',async()=>{
 const st=getStore('test');
 await st.setJSON('a',1);
 assert.equal((await st.setJSON('a',2,{onlyIfNew:true})).modified,false);
 assert.equal(await st.get('a'),1);
});
test('Chart library is local and ships with its license',()=>{
 const app=readFileSync('public/index.html','utf8');
 assert.match(app,/src="\/vendor\/charts-4\.1\.3\.js"/);
 for(const file of ['charts-4.1.3.js','charts-LICENSE.txt','charts-NOTICE.txt'])assert.ok(existsSync('public/vendor/'+file));
});
test('Separate handles share the same named preview store',async()=>{
 const st=getStore({name:'preview'});
 await st.setJSON('user',{id:42});
 assert.equal((await getStore({name:'preview'}).get('user')).id,42);
});
test('PnL shares follow the current deployment',()=>{
 const html=readFileSync('public/index.html','utf8');
 assert.ok(html.includes('SITE=location.host'));
 assert.ok(html.includes('encodeURIComponent(location.origin)'));
});
