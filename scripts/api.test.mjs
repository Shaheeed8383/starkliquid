import test from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {generateKeyPair,exportJWK,SignJWT} from 'jose';

// Isolated integration tests. No live tokens, cloud stores or market calls.
for(const key of Object.keys(process.env))if(/^(PRIVY_|STARK_|NETLIFY_|SL_)/.test(key))delete process.env[key];
registerHooks({resolve(specifier,context,next){
  if(specifier==='@netlify/blobs')return {shortCircuit:true,url:new URL('./memory.mjs',import.meta.url).href};
  return next(specifier,context)
}});
const {publicKey,privateKey}=await generateKeyPair('ES256');
process.env.PRIVY_APP_ID='local-fixture';
const fixtureKid='local-fixture-key';
const fixtureJwk={...await exportJWK(publicKey),kid:fixtureKid,alg:'ES256',use:'sig'};
process.env.STARK_NETWORK='sepolia';
const {default:api}=await import('../netlify/functions/api.mjs');
const token=subject=>new SignJWT({}).setProtectedHeader({alg:'ES256',kid:fixtureKid}).setSubject(subject)
  .setIssuer('privy.io').setAudience('local-fixture').setExpirationTime('10m').sign(privateKey);
const first=await token('test-player-00000001'),second=await token('test-player-00000002');
let quote=50000;
globalThis.fetch=async(url,init)=>{
 const href=typeof url==='string'?url:url.href;
 if(href==='https://auth.privy.io/api/v1/apps/local-fixture/jwks.json')return Response.json({keys:[fixtureJwk]});
 assert.equal(href,'https://api.hyperliquid.xyz/info');
 const {type}=JSON.parse(init.body);
 if(type==='allMids')return Response.json({BTC:String(quote)});
 if(type==='candleSnapshot')return Response.json([]);
 throw Error('Unexpected feed '+type)
};
async function call(path,user,body,status=200){
 const r=await api(new Request('https://fixture.invalid/api/'+path,{
   method:body?'POST':'GET',headers:user?{authorization:'Bearer '+user}:{},body:body?JSON.stringify(body):undefined
 }));
 const data=await r.json();assert.equal(r.status,status,path+' '+(data.error||''));return data;
}
const order={m:'BTC',s:1,lev:5,col:100};
test('Login required and account defaults private',async()=>{
 await call('me',null,null,401);
 const {account}=await call('me',first,{name:'Example'});
 assert.equal(account.bal,10000);
 assert.deepEqual(account.priv,{sealed:true,shadow:true});
});
test('Limit order cancellation restores available funds',async()=>{
 const placed=await call('open',first,{...order,type:'limit',px:49000});
 const cancelled=await call('cancel',first,{id:placed.account.ord[0].id});
 assert.equal(cancelled.account.ord.length,0);
 assert.equal(cancelled.account.bal,10000);
});
test('Sealed trade, public leaderboard and signed anonymous proof',async()=>{
 const p=(await call('open',first,order)).account.pos[0];
 assert.ok(p.seal);
 quote=50100;
 const closed=await call('close',first,{id:p.id});
 const h=closed.account.hist[0];
 assert.equal(h.seal,p.seal);assert.equal(h.exit,quote);
 const made=await call('proof',first,{kind:'trade',hid:h.id});
 const {proof,verified}=await call('proof/'+made.id);
 assert.ok(verified);assert.equal(proof.who,'Anonymous trader');assert.equal(proof.seal,p.seal);
 await call('open',first,order);
 const [row]=(await call('leaderboard')).rows;
 assert.equal(row.shadow,true);assert.notEqual(row.name,'Example');assert.equal(row.id,undefined);
 assert.deepEqual(row.pos,[]);assert.equal(row.seals.length,1);
});
test('Dark Duel hides both players from spectators',async()=>{
 await call('me',second,{name:'Opponent'});
 const {duel}=await call('duel/create',first,{dark:true,dur:'1h'});
 await call('duel/'+duel.id+'/join',second,{});
 const view=(await call('duel/'+duel.id)).duel;
 assert.equal(view.status,'live');assert.equal(Object.keys(view.players).length,2);
 for(const player of Object.values(view.players)){assert.ok(player.hidden);assert.deepEqual(player.pos,[])}
});
test('Legacy leaderboard and cached scores do not carry into launch',async()=>{
 const {getStore}=await import('./memory.mjs');
 const old=await token('legacy-account');
 const id='legacy-account';
 const accounts=getStore('accounts');
 const a=(await call('me',old,{})).account;
 delete a.launchScores;
 Object.assign(a,{trades:8,realized:420,wins:6,bal:10420});
 await accounts.setJSON(id,a);
 await getStore('lb-'+a.day).setJSON(id,{id,pnl:420,trades:8});
 await getStore('board').setJSON('top-'+a.day,{t:Date.now(),rows:[{id,pnl:420}]});
 await getStore('board').delete('top-launch1-'+a.day);
 const current=await call('me',old);
 assert.equal(current.account.bal,10420);
 const lb=await call('leaderboard',old);
 assert.equal(lb.rows.some(x=>x.key===current.pk||x.id===id),false);
 const active=await call('open',old,order);
 await call('close',old,{id:active.account.pos[0].id});
 await getStore('board').delete('top-launch1-'+a.day);
 const row=(await call('leaderboard',old)).rows.find(x=>x.key===current.pk);
 assert.equal(row.trades,1);assert.ok(Math.abs(row.pnl)<1);
});
