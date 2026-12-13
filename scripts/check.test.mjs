import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {getStore} from './memory.mjs';
test('Launch page stays separate from the PWA',()=>{
 const page=readFileSync('coming-soon/index.html','utf8');
 assert.match(page,/Launching soon/i);
 assert.doesNotMatch(page,/<script|<form|<button|rel="manifest"/i);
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
