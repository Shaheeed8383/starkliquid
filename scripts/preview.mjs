import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {registerHooks} from 'node:module';

const project=fileURLToPath(new URL('../', import.meta.url));
const coming=process.argv.includes('--launch');
const port=coming?5210:5211;
const root=path.join(project,coming?'coming-soon':'public');
const origin='http://127.0.0.1:'+port;
let api;
if(!coming){
  const previewNetwork=String(process.env.SL_PREVIEW_STARK_NETWORK||'sepolia').toLowerCase();
  for(const k of Object.keys(process.env))if(/^(STARK_|SL_|NETLIFY_|PRIVY_)/.test(k))delete process.env[k];
  process.env.STARK_NETWORK=['mainnet','sepolia','devnet'].includes(previewNetwork)?previewNetwork:'sepolia';
  registerHooks({resolve(specifier,context,next){
    if(specifier==='@netlify/blobs')return {shortCircuit:true,url:new URL('./memory.mjs',import.meta.url).href};
    return next(specifier,context);
  }});
  api=(await import('../netlify/functions/api.mjs')).default;
}
const mime={'.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png'};
http.createServer(async(req,res)=>{
  try{
    if(req.headers.host!==new URL(origin).host){res.writeHead(403);return res.end()}
    const url=new URL(req.url,origin);
    if(url.origin!==origin){res.writeHead(400);return res.end()}
    const receipt=url.pathname.match(/^\/receipt\/([a-f0-9]{12})$/i);
    if(!coming&&receipt&&['GET','HEAD'].includes(req.method)){
      const html=fs.readFileSync(path.join(root,'receipt.html'),'utf8').replaceAll('__RECEIPT_ID__',receipt[1].toLowerCase()).replaceAll('__RECEIPT_URL__',origin+'/receipt/'+receipt[1].toLowerCase());
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=60'});return res.end(req.method==='HEAD'?undefined:html)
    }
    if(!coming&&url.pathname==='/admin/metrics')url.pathname='/admin-metrics.html';
    if(!coming&&url.pathname==='/stats')url.pathname='/stats.html';
    if(!coming&&url.pathname==='/about')url.pathname='/about.html';
    if(!coming&&url.pathname.startsWith('/api/')){
      const r=await api(new Request(url,{method:req.method,headers:req.headers,body:req.method==='POST'?req:undefined,duplex:'half'}));
      res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(Buffer.from(await r.arrayBuffer()));
    }
    let file=path.resolve(root,coming||url.pathname==='/'?'index.html':'.'+url.pathname);
    if(!coming&&!fs.statSync(file,{throwIfNoEntry:false})?.isFile()&&['GET','HEAD'].includes(req.method)&&req.headers.accept?.includes('text/html')&&!/\.[a-z0-9]{1,8}$/i.test(url.pathname)){
      const route=url.pathname.replace(/\/+$/,'')||'/';
      const views={'/leaderboard':'social','/social':'social','/markets':'markets','/trade':'markets','/passport':'passport','/duels':'duels','/challenges':'duels','/proof':'proof','/receipts':'proof','/risk':'risk','/learn':'learn'};
      if(views[route]){const target=new URL('/terminal',origin);target.search=url.search;target.searchParams.set('open',views[route]);res.writeHead(302,{Location:target.href});return res.end()}
      file=path.resolve(root,'terminal.html');
    }
    if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
    res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');
    res.setHeader('Cache-Control','no-store');
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(500);res.end('Preview error')}
}).listen(port,'127.0.0.1',()=>console.log((coming?'Coming soon':'Full app with temporary local data')+' '+origin));
