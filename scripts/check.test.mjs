import {createHash} from 'node:crypto';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {getStore} from './memory.mjs';
function readApp(){
 const html=readFileSync('public/terminal.html','utf8');
 const src=html.match(/src="\/assets\/(terminal-[a-f0-9]+\.js)"/)?.[1];
 return html+(src?readFileSync('src/terminal.js','utf8'):'')
}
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
 const app=readApp();
 for(const name of ['slInstall','clipBtn','sma50','mLogin','dataFav','traderSheet'])assert.ok(app.includes(name));
 for(const asset of ['privy/bridge.js','sw.js',...JSON.parse(readFileSync('public/manifest.webmanifest')).icons.map(i=>i.src.slice(1))])assert.ok(existsSync('public/'+asset));
});
test('Local preview respects conditional writes',async()=>{
 const st=getStore('test');
 await st.setJSON('a',1);
 assert.equal((await st.setJSON('a',2,{onlyIfNew:true})).modified,false);
 assert.equal(await st.get('a'),1);
});
test('Chart library is local and ships with its license',()=>{
 const app=readApp();
 assert.ok(app.includes("/vendor/charts-4.1.3.js"));
 for(const file of ['charts-4.1.3.js','charts-LICENSE.txt','charts-NOTICE.txt'])assert.ok(existsSync('public/vendor/'+file));
});
test('Separate handles share the same named preview store',async()=>{
 const st=getStore({name:'preview'});
 await st.setJSON('user',{id:42});
 assert.equal((await getStore({name:'preview'}).get('user')).id,42);
});
test('PnL shares follow the current deployment',()=>{
 const html=readApp();
 assert.ok(html.includes('SITE=location.host'));
 assert.ok(html.includes("location.origin+'/receipt/'+id"));
 assert.ok(html.includes('encodeURIComponent(d.proof?proofUrl(d.proof):location.origin)'));
});

test('Liquid is fixed and motion controls stay accessible',()=>{
 const app=readApp()
 assert.match(app,/<html[^>]+data-skin="Liquid"/)
 assert.doesNotMatch(app,/id="skins"|class="skinBtn"|sl_theme/)
 assert.match(app,/id="still"> Reduce motion/)
 assert.match(app,/prefers-reduced-motion: reduce/)
})

test('Homepage is a small independent shell and terminal opens directly',()=>{
 const home=readFileSync('public/index.html','utf8')
 const app=readApp()
 assert.ok(Buffer.byteLength(home)<40000)
 assert.doesNotMatch(home,/<script|terminal-[a-f0-9]+\.js/)
 assert.match(home,/href="\/terminal"/)
 for(const action of ['markets','duels','passport','proof','login']) assert.ok(home.includes('/terminal?open='+action))
 assert.match(app,/<div id="hero" hidden>/)
 assert.ok(app.includes('marketReady=loadAll();hideHero(false);'))
})

test('Landing and terminal share the graphite and chrome system',()=>{
 const app=readApp()
 const manifest=JSON.parse(readFileSync('public/manifest.webmanifest','utf8'))
 assert.match(app,/<style id="theme-unity">/)
 assert.match(app,/body #tr \.go:not\(\.s\)/)
 assert.match(app,/--lpFoil:linear-gradient\(116deg/)
 assert.match(app,/--lpGlow:linear-gradient\(105deg/)
 assert.match(app,/radial-gradient\(ellipse 70% 54% at 92% -8%/)
 assert.equal(manifest.theme_color,'#080b21')
 assert.equal(manifest.background_color,'#080b21')
})

test('Homepage Shadow mask is local, touch interactive and motion accessible',()=>{
 const app=readApp()
 assert.match(app,/function drawFace\(R\)/);assert.doesNotMatch(app,/maskMode|shadow-mask\.webp|switchMask/)
 assert.match(app,/id="shadowMask"[^>]+aria-label="Illuminate the Redacted mask"/)
 assert.match(app,/pointermove/)
 assert.match(app,/\.shadowMask\.is-awake/)
 assert.match(app,/@media\(max-width:760px\)\{\.shadowStage/)
 assert.match(app,/@media\(prefers-reduced-motion:reduce\)\{\.shadowMask/)
 assert.doesNotMatch(app,/TOUCH TO TILT/)
 assert.doesNotMatch(app,/id="lp-profit"|id="lp-edit"|id="lp-seal"/)
})

test('Mobile trade controls are thumb sized with a persistent order action',()=>{
 const app=readApp()
 assert.match(app,/body\[data-v=trade\] #tr \.go\{position:fixed/)
 assert.match(app,/body\[data-v=trade\] #tr \.side button[^}]*min-height:48px/)
 assert.match(app,/body\[data-v=trade\] #tr \.sum\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/)
 assert.match(app,/env\(safe-area-inset-bottom\)/)
})

test('Homepage showcases market coverage and the actual passport artwork',()=>{
 const home=readFileSync('public/index.html','utf8')
 assert.doesNotMatch(home,/Proof Observatory|id="mBtc"/)
 assert.match(home,/open=proof/)
 for(const id of ['pMarkets','pPassport','pDuels','passFlip'])
  assert.ok(home.includes('id="'+id+'"'))
 for(const route of ['markets','passport','duels'])assert.ok(home.includes('/terminal?open='+route))
 assert.match(home,/class="coverageGrid"/)
 assert.match(home,/\/assets\/passport-etch\.svg/)
 assert.match(home,/class="lp-face lp-front"/)
})
