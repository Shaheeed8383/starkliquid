/* ---------- Shadow Zone ----------
   Shows how far this market really moved after every moment of the last 7 days, next to where the
   order on screen would be liquidated. It counts what happened. It does not predict. */
const ZQ=[.3,.4,.5,.6,.7,.8,.88,.95],ZSTEPS=12,ZBAR=3e5;
const zone={key:'',data:null,cache:new Map(),seq:0,t:null,ext:'',failed:false};
const zoneOn=()=>store.zone!==false,zoneDay=()=>store.zoneDay===true;
/* For each possible starting moment: the furthest the price fell and rose within the window. */
function zoneStats(rows,len){
 const down=Array.from({length:ZSTEPS},()=>[]),up=Array.from({length:ZSTEPS},()=>[]),every=len/ZSTEPS;
 for(let i=0;i+len<=rows.length;i++){
  if(rows[i+len-1].t-rows[i].t>(len-1)*ZBAR*1.1)continue;// skip windows with missing prices
  const from=rows[i].o;let lo=from,hi=from;
  for(let j=0;j<len;j++){const c=rows[i+j];if(c.l<lo)lo=c.l;if(c.h>hi)hi=c.h;if((j+1)%every===0){const k=(j+1)/every-1;down[k].push(1-lo/from);up[k].push(hi/from-1)}}
 }
 const sort=a=>a.sort((x,y)=>x-y);down.forEach(sort);up.forEach(sort);
 const q=a=>ZQ.map(p=>a[Math.min(a.length-1,Math.floor(p*a.length))]);
 return {n:down[0].length,down:down[ZSTEPS-1],up:up[ZSTEPS-1],qd:down.map(q),qu:up.map(q)};
}
/* Share of starting moments where the price went at least this far. */
function zoneShare(sorted,dist){let a=0,b=sorted.length;while(a<b){const m=a+b>>1;sorted[m]>=dist-1e-12?b=m:a=m+1}return sorted.length?(sorted.length-a)/sorted.length:0}
const zoneOdds=(set,side,dist)=>zoneShare(side>0?set.down:set.up,dist);
const zonePct=p=>p<=0?'0%':p<.01?'Under 1%':p>=1?'100%':Math.min(99,Math.round(p*100))+'%';
const zoneSet=()=>zone.data&&(zoneDay()?zone.data.day:zone.data.hour);
async function zoneLoad(){
 const want=cur,seq=++zone.seq,kept=zone.cache.get(want);
 zone.failed=false;zone.data=null;zone.key=want;
 if(kept&&Date.now()-kept.at<6e5){zone.data=kept;zoneRefresh();return}
 zoneRefresh();
 await new Promise(r=>setTimeout(r,450));if(seq!==zone.seq)return;
 let rows=[];const end=Date.now();
 try{rows=normalizeCandles(await post({type:'candleSnapshot',req:{coin:want,interval:'5m',startTime:end-6048e5,endTime:end}}),want,'5m')}catch{}
 if(seq!==zone.seq)return;
 const hour=zoneStats(rows,12),day=zoneStats(rows,288);
 // A new market needs at least a day of prices before a percentage means anything.
 if(hour.n<276){zone.failed=true;zoneRefresh();return}
 zone.data={at:Date.now(),hour,day:day.n>=288?day:null,days:Math.max(1,Math.round((rows[rows.length-1].t-rows[0].t)/864e5))};
 zone.cache.set(want,zone.data);if(zone.cache.size>20)zone.cache.delete(zone.cache.keys().next().value);
 zoneRefresh();
}
function zoneRefresh(){calc.signature='';calc();zoneScale();glowWake()}
/* The small mask cracks as the share of wiped-out trades grows. */
const ZCRACKS=['M52 8L47 22L55 33L49 45','M49 45L38 52L35 66M49 45L60 56','M60 56L73 60L82 74M35 66L24 71L20 84','M55 33L70 30L79 40M47 22L33 27L25 41M60 56L57 74L63 92'];
function zonePaint(t){
 const box=$('zoneCard');if(!box)return;
 const day=zoneDay(),set=zoneSet(),m=t.m,word=side>0?'long':'short',span=day?'1 day':'1 hour';
 zone.t={entry:t.entry,liq:t.liq,lev:t.lev,side};
 qa('#zoneCard [data-zone]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.zone==='day')===day)));
 const stop=t.sl&&t.err!=='Stop loss must sit between entry and liquidation'?t.sl:null;
 let big='',say='',more='',level=0;
 if(set){
  const dist=Math.abs(t.liq/t.entry-1),p=zoneOdds(set,side,dist),half=zoneOdds(set,side,dist*2);
  level=p>=.5?4:p>=.25?3:p>=.1?2:p>=.02?1:0;
  if(stop){const s=zoneOdds(set,side,Math.abs(stop/t.entry-1));big=zonePct(s);say=`of ${esc(m.short)} ${word}s would have hit your stop loss within ${span}.`;more=`Without the stop, ${zonePct(p).toLowerCase()} would have been wiped out.`;level=Math.min(level,1)}
  else{big=zonePct(p);say=`of ${t.lev}× ${esc(m.short)} ${word}s would have been wiped out within ${span}.`;more=t.lev>1&&p>0?`At half the leverage: ${zonePct(half).toLowerCase()}.`:p>0?'':'The price never moved that far. It still can.'}
 }else say=zone.failed?`Not enough price history for ${esc(m.short)} yet.`:zone.data?'This market is too new for the 1 day view.':'Checking the last 7 days…';
 box.dataset.level=level;box.classList.toggle('wait',!set);
 const html=`${big?`<b>${big}</b>`:''}<span>${say}</span>`,note=set?`${more} Real prices, last ${zone.data.days===1?'day':zone.data.days+' days'}. Not a prediction.`.trim():'';
 if(zonePaint.html!==html){zonePaint.html=html;$('zoneSay').innerHTML=html}
 if($('zoneNote').textContent!==note)$('zoneNote').textContent=note;
 const face=myMaskName();if(zonePaint.face!==face){zonePaint.face=face;$('zoneMask').innerHTML=maskSvg(face,54)+`<svg viewBox="0 0 100 100" width="54" height="54" aria-hidden="true">${ZCRACKS.map((d,i)=>`<path data-c="${i+1}" d="${d}"/>`).join('')}</svg>`}
 const key=[cur,side,t.lev,day,stop].join('|');if(zone.ext!==key){zone.ext=key;zoneScale();glowWake()}
}
/* Leave room on the right for the cloud, and keep its edge in view without flattening the candles. */
function zoneSpace(){
 if(!chart)return;const ts=chart.timeScale(),w=ts.width()||600,at=ts.logicalToCoordinate(0),to=ts.logicalToCoordinate(10),gap=at!=null&&to!=null&&to>at?(to-at)/10:ts.options().barSpacing||6;
 ts.applyOptions({rightOffset:zoneOn()?Math.ceil(Math.min(190,Math.max(92,w*.26))/gap):8});
}
function zoneScale(){cs?.applyOptions({})}
function zoneRange(original){
 const r=original(),set=zoneSet(),t=zone.t;if(!r||!r.priceRange||!zoneOn()||!set||!t||zone.key!==cur)return r;
 const {minValue:a,maxValue:b}=r.priceRange,room=(b-a)*.55,px=t.entry;if(!(px>0)||px<a-room||px>b+room)return r;
 let lo=px*(1-set.qd[ZSTEPS-1][7]),hi=px*(1+set.qu[ZSTEPS-1][7]);const pad=(b-a)*.03;
 if(t.liq>a-room&&t.liq<b+room){lo=Math.min(lo,t.liq-pad);hi=Math.max(hi,t.liq+pad)}
 return {...r,priceRange:{minValue:Math.min(a,Math.max(lo,a-room)),maxValue:Math.max(b,Math.min(hi,b+room))}};
}
function zoneDraw(g,w,h,hx){
 const set=zoneSet(),t=zone.t,W=w-hx;if(!zoneOn()||!set||!t||zone.key!==cur||W<46)return;
 const Y=p=>cs.priceToCoordinate(p),y0=Y(t.entry),yl=Y(t.liq);if(y0==null||yl==null)return;
 const X=k=>hx+W*(k+1)/ZSTEPS,shape=i=>{g.beginPath();g.moveTo(hx,y0);for(let k=0;k<ZSTEPS;k++)g.lineTo(X(k),Y(t.entry*(1+set.qu[k][i])));for(let k=ZSTEPS-1;k>=0;k--)g.lineTo(X(k),Y(t.entry*(1-set.qd[k][i])));g.closePath()};
 const fill=(rgb,a)=>{g.fillStyle=`rgba(${rgb},${a})`;for(let i=ZQ.length-1;i>=0;i--){shape(i);g.fill()}};
 g.save();g.beginPath();g.rect(hx,0,W,h);g.clip();
 fill('150,116,255',.062);shape(5);g.strokeStyle='rgba(205,189,242,.3)';g.lineWidth=1;g.stroke();
 // Everything past liquidation is where the trade no longer exists.
 const below=t.side>0,edge=Math.max(-2,Math.min(h+2,yl));
 g.save();g.beginPath();below?g.rect(hx,edge,W,h-edge+2):g.rect(hx,-2,W,edge+2);g.clip();
 const veil=g.createLinearGradient(0,edge,0,below?edge+90:edge-90);veil.addColorStop(0,'rgba(255,70,92,.16)');veil.addColorStop(1,'rgba(255,70,92,0)');g.fillStyle=veil;g.fillRect(hx,0,W,h);fill('255,62,86',.1);g.restore();
 g.font='500 10px "JetBrains Mono",Consolas,monospace';g.textBaseline='middle';g.textAlign='right';
 const tag=(text,y,rgb)=>{const m=g.measureText(text).width;g.fillStyle='rgba(9,8,13,.82)';g.fillRect(w-m-14,y-8,m+10,16);g.fillStyle=`rgb(${rgb})`;g.fillText(text,w-9,y+.5)};
 const wide=W>104,off=yl<6||yl>h-6;
 if(!off){for(const [lw,a] of [[7,.13],[3,.25],[1.2,.95]]){g.strokeStyle=`rgba(255,96,116,${a})`;g.lineWidth=lw;g.beginPath();g.moveTo(hx,yl);g.lineTo(w,yl);g.stroke()}}
 if(wide){
  tag(off?`${yl<6?'↑':'↓'} Liq ${t.lev}× is ${(Math.abs(t.liq/t.entry-1)*100).toFixed(1)}% away`.replace('.0%','%'):`Liq ${t.lev}×`,off?(yl<6?48:h-16):Math.max(14,Math.min(h-12,yl+(below?13:-13))),'255,150,162');
  // On the far side of the cloud from liquidation, clear of the open-trades badge.
  const rim=Y(t.entry*(below?1+set.qu[ZSTEPS-1][7]:1-set.qd[ZSTEPS-1][7]))??y0;
  tag(zoneDay()?'Usual move, 1 day':'Usual move, 1 hour',below?Math.min(h-14,Math.max(48,rim-12)):Math.max(48,Math.min(h-14,rim+12)),'205,189,242');
 }
 g.restore();
}
function zoneMount(){
 const b=$('zoneToggle'),show=()=>b.setAttribute('aria-pressed',String(zoneOn()));show();
 b.onclick=()=>{store.zone=!zoneOn();save();show();zoneSpace();zoneScale();glowWake()};
 $('zoneCard').onclick=e=>{const x=e.target.closest('[data-zone]');if(!x)return;store.zoneDay=x.dataset.zone==='day';save();zoneRefresh()};
 cs.applyOptions({autoscaleInfoProvider:zoneRange});zoneSpace();
 $('plot').addEventListener('marketchange',()=>{if(zone.key!==cur||zone.failed)zoneLoad()});
 if(cur&&zone.key!==cur)zoneLoad();// the first market may be chosen before the chart is ready
 // Keep the week fresh while the page stays open.
 setInterval(()=>{if(!document.hidden&&zone.data&&zone.key===cur&&Date.now()-zone.data.at>9e5)zoneLoad()},6e4);
}
/* ---------- sound switch: the sounds live in /assets/sound.js, shared with the home page ---------- */
let sfx=null;
import('/assets/sound.js?v=0').then(m=>{sfx=m;m.button($('soundBtn'));const show=()=>$('snd').checked=m.on();addEventListener('sl-sound',show);show();$('snd').onchange=()=>m.set($('snd').checked)}).catch(()=>{});
