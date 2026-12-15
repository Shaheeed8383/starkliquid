export default {
 async fetch(req,env){
   const url=new URL(req.url);
   if(url.protocol==='http:'&&url.hostname.endsWith('.workers.dev')){url.protocol='https:';return Response.redirect(url.href,308)}
   if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req);
   if(!['GET','POST'].includes(req.method))return new Response(null,{status:405});
   globalThis.SL_ENV=env;
   try{
     const {default:api}=await import('./api-bundle.mjs');
     const response=await api(req);
     if(response instanceof Response)return response;
     return Response.json({error:'API returned an invalid response'}, {status:500});
   }catch(error){
     console.error('Stark Liquid API failed',error);
     return Response.json({error:'Account services are temporarily unavailable.'},{status:503,headers:{'cache-control':'no-store'}});
   }
 },
 async scheduled(controller,env,ctx){
   globalThis.SL_ENV=env;
   const {runAnchor}=await import('./api-bundle.mjs');
   ctx.waitUntil(runAnchor());
 }
};
