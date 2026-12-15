import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {registerHooks} from 'node:module';

const project=fileURLToPath(new URL('../', import.meta.url));
const coming=process.argv.includes('--launch');
const port=coming?5210:5212;
const root=path.join(project,coming?'coming-soon':'public');
const origin='http://localhost:'+port;
let api;
if(!coming){
  for(const k of Object.keys(process.env))if(/^(STARK_|SL_|NETLIFY_|PRIVY_)/.test(k))delete process.env[k];
  process.env.STARK_NETWORK='sepolia';
  registerHooks({resolve(specifier,context,next){
    if(specifier==='@netlify/blobs')return {shortCircuit:true,url:new URL('./memory.mjs',import.meta.url).href};
    return next(specifier,context);
  }});
  api=(await import('../netlify/functions/api.mjs')).default;
}
const mime={'.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.html':'text/html; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png'};
http.createServer(async(req,res)=>{
  try{
    if(req.headers.host!==new URL(origin).host){res.writeHead(403);return res.end()}
    const url=new URL(req.url,origin);
    if(url.origin!==origin){res.writeHead(400);return res.end()}
    if(!coming&&url.pathname.startsWith('/api/')){
      const r=await api(new Request(url,{method:req.method,headers:req.headers,body:req.method==='POST'?req:undefined,duplex:'half'}));
      res.writeHead(r.status,Object.fromEntries(r.headers));return res.end(Buffer.from(await r.arrayBuffer()));
    }
    const file=path.resolve(root,coming||url.pathname==='/'?'index.html':'.'+url.pathname);
    if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
    res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');
    res.setHeader('Cache-Control','no-store');
    fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(500);res.end('Preview error')}
}).listen(port,'localhost',()=>console.log((coming?'Coming soon':'Full app with temporary local data')+' '+origin));
