import{a as Pt,b as Rt,c as zt,d as Ot}from"./c-PGMDZ24R.js";import{a as Cr}from"./c-3KVBQJV3.js";import{a as wr}from"./c-DVDDCKVB.js";import{a as Nt,b as Ut,c as Ft,d as Lt,e as jt,g as Ht,h as Zt,i as Jt,j as Qt}from"./c-ZSECD5IZ.js";import{a as vr}from"./c-JDPUSU3Z.js";import{a as gr}from"./c-HKC4LVNT.js";import{C as sr,E as lr,G as dr,N as ur,S as cr,T as mr,a as tr,e as Ne,f as X,h as rr,i as H,k as Ue,n as Z,r as nr,t as or,v as ar,z as ir}from"./c-M4SOINMA.js";import{a as fr,b as br,c as yr,d as j}from"./c-5ERQMFB6.js";import{a as hr}from"./c-43ZPNXN5.js";import{a as pr}from"./c-D2MP67CC.js";import{J as Vt,O as Gt,P as Kt,Q as qt,R as Xt,S as _e,T as er,b as u,k as At,n as q,o as Yt,p as Bt,u as Ie,v as Wt,w as Et,z as Mt}from"./c-WU5YVFWO.js";import"./c-AGECPKSN.js";import{a as Se,b as d}from"./c-5NMESVFD.js";import"./c-FV63ZC3L.js";import{$ as $t,H as yt,U as gt,V as vt,W as wt,Y as ce,Z as Ct,Za as xt,mb as St,oa as xe,qb as It,ra as kt,sb as _t,ta as Dt,ua as Tt}from"./c-YYPAYEHA.js";import"./c-6PQBVLMM.js";import{a as De,b as Te}from"./c-ELHS7OEO.js";import"./c-MTKYDSPD.js";import"./c-HSBYY5CE.js";import"./c-MOSKTFQY.js";import{mb as R,pb as bt}from"./c-MMQWOISV.js";import"./c-ZGKGPQLM.js";import"./c-K7K5IFKF.js";import"./c-YGPDNZMD.js";import{e as V}from"./c-7SW4JVF5.js";var o=V(Te(),1),C=V(De(),1);var Fe=V(Te(),1);var $=V(De(),1);var Ae=(0,$.createContext)(null);Ae.displayName="GroupContext";var yo=$.Fragment;function go(e){var t;let[r,n]=(0,$.useState)(null),[a,i]=Zt(),[s,l]=qt(),c=(0,$.useMemo)(()=>({switch:r,setSwitch:n}),[r,n]),m={},p=e,h=Ie();return $.default.createElement(l,{name:"Switch.Description",value:s},$.default.createElement(i,{name:"Switch.Label",value:a,props:{htmlFor:(t=c.switch)==null?void 0:t.id,onClick(v){r&&(Vt(v.currentTarget)&&v.preventDefault(),r.click(),r.focus({preventScroll:!0}))}}},$.default.createElement(Ae.Provider,{value:c},h({ourProps:m,theirProps:p,slot:{},defaultTag:yo,name:"Switch.Group"}))))}var vo="button";function wo(e,t){var r;let n=(0,Mt.useId)(),a=Lt(),i=Bt(),{id:s=a||`headlessui-switch-${n}`,disabled:l=i||!1,checked:c,defaultChecked:m,onChange:p,name:h,value:v,form:I,autoFocus:b=!1,...T}=e,S=(0,$.useContext)(Ae),[B,E]=(0,$.useState)(null),de=(0,$.useRef)(null),ue=Gt(de,t,S===null?null:S.setSwitch,E),P=Rt(m),[L,K]=Pt(c,p,P??!1),Qn=At(),[eo,ht]=(0,$.useState)(!1),ft=q(()=>{ht(!0),K?.(!L),Qn.nextFrame(()=>{ht(!1)})}),to=q(A=>{if(jt(A.currentTarget))return A.preventDefault();A.preventDefault(),ft()}),ro=q(A=>{A.key===_e.Space?(A.preventDefault(),ft()):A.key===_e.Enter&&zt(A.currentTarget)}),no=q(A=>A.preventDefault()),oo=Ht(),ao=Kt(),{isFocusVisible:io,focusProps:so}=Nt({autoFocus:b}),{isHovered:lo,hoverProps:uo}=Ut({isDisabled:l}),{pressed:co,pressProps:mo}=Ft({disabled:l}),po=Yt({checked:L,disabled:l,hover:lo,focus:io,active:co,autofocus:b,changing:eo}),ho=Wt({id:s,ref:ue,role:"switch",type:Qt(e,B),tabIndex:e.tabIndex===-1?0:(r=e.tabIndex)!=null?r:0,"aria-checked":L,"aria-labelledby":oo,"aria-describedby":ao,disabled:l||void 0,autoFocus:b,onClick:to,onKeyUp:ro,onKeyPress:no},so,uo,mo),fo=(0,$.useCallback)(()=>{if(P!==void 0)return K?.(P)},[K,P]),bo=Ie();return $.default.createElement($.default.Fragment,null,h!=null&&$.default.createElement(Ot,{disabled:l,data:{[h]:v||"on"},overrides:{type:"checkbox",checked:L},form:I,onReset:fo}),bo({ourProps:ho,theirProps:T,slot:po,defaultTag:vo,name:"Switch"}))}var Co=Et(wo),$o=go,ko=Jt,Do=Xt,$r=Object.assign(Co,{Group:$o,Label:ko,Description:Do});var kr=d.div`
  animation: ${vr} 2s linear infinite;
  border-radius: var(--privy-border-radius-sm);
  color: transparent;
`,Dr=({checked:e,...t})=>(0,Fe.jsx)(xo,{checked:e,$checked:e,...t,children:(0,Fe.jsx)(So,{$checked:e})}),Tr="2.75rem",Ye="1.125rem",Be="0.1875rem",To=`calc(${Tr} - ${Ye} - (2 * ${Be}))`,xo=d($r)`
  appearance: none;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  width: ${Tr};
  height: ${"1.5rem"};
  padding: 0;
  border: none;
  border-radius: var(--privy-border-radius-full);
  cursor: pointer;

  /* Doubled specificity to outrank cssNormalize's scoped button reset */
  && {
    background: ${({$checked:e})=>e?"var(--privy-color-accent)":"var(--privy-color-icon-default-disabled)"};
  }
  transition: background 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 0.125rem solid var(--privy-color-accent);
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,So=d.span`
  position: absolute;
  top: ${Be};
  left: ${Be};
  width: ${Ye};
  height: ${Ye};
  border-radius: var(--privy-border-radius-full);
  /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the knob is white in
     both color schemes so it reads against the accent track */
  background: #fff;
  transform: ${({$checked:e})=>e?`translateX(${To})`:"translateX(0)"};
  transition: transform 160ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;var f=V(Te(),1);var pe=V(De(),1),U=xt((()=>null)),y=(e,t)=>{let r=U.getState();r===null||r.controller.signal.aborted||t!=null&&r.flowId!==t||U.setState(e)},w=()=>{let e=U.getState();if(e===null)throw Error("No tMMF flow is open");return e};var g="\u2014",Io=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),Ur=e=>Io.format(e),_o=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),_=e=>_o.format(Number(e)),z=e=>{let t=Math.round(100*Number(e));return`${t<0?"-":""}${Dt(t)}`},ol=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",minimumFractionDigits:0,maximumFractionDigits:2});var Ar=e=>{let t=/^(.*?)([.,]\d{2}\D*)$/.exec(e);return t?[t[1]??e,t[2]??""]:[e,""]},No=new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",year:"numeric",timeZone:"UTC"}),Fr=e=>{let t=Yr(e);return t?No.format(t):e},Uo=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),Pe=e=>{let t=Yr(e);return t?Uo.format(t):e},al=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});var Yr=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})(T.*)?$/.exec(e);if(!t)return null;let[,r,n,a]=t,i=new Date(Date.UTC(Number(r),Number(n)-1,Number(a)));return i.getUTCDate()===Number(a)&&i.getUTCMonth()===Number(n)-1?i:null},Ao=new Intl.NumberFormat("en-US",{style:"percent",minimumFractionDigits:2,maximumFractionDigits:2}),Le=e=>{let t=Number(e);return e.trim()!==""&&Number.isFinite(t)?Ao.format(t):e},he=e=>e?Le(e.value):null,Br=6,Ve=({side:e,fundDetails:t})=>{if(e==="sell")return null;let r=t?.minimum_order_usd;return r&&te.test(r)?r:null},Wr=({amount:e,available:t,asset:r,minimum:n})=>He(e)?n!==null&&D(e)<D(n)?`The minimum is ${n} ${r}.`:t.status==="ready"&&D(e)>D(t.value)?`You only have ${je(t.value)} ${r} available.`:void 0:void 0,je=e=>_(R(D(e)/10n**BigInt(16),2)),Ge=({amount:e,available:t,minimum:r})=>He(e)&&(r===null||D(e)>=D(r))&&t.status==="ready"&&D(e)<=D(t.value),Ke=({side:e,orderType:t,amount:r,navUsd:n,terms:a})=>{if(!Pr(r))return"0";let i=Er({orderType:t,navUsd:n,terms:a});if(i===null)return null;let s=D(r.replace(/\.$/,"")),l=10n**BigInt(18),c=a&&te.test(a.fee_bps)?D(a.fee_bps):0n,m=p=>p-Re(p,c);return e==="sell"?R(m(s*i/l),18):i===0n?null:R(m(s)*l/i,18)},qe=({side:e,orderType:t,amount:r,navUsd:n,terms:a})=>{if(!Pr(r))return"0";if(!a||!te.test(a.fee_bps))return null;let i=D(a.fee_bps),s=D(r.replace(/\.$/,""));if(e==="buy")return R(Re(s,i),18);let l=Er({orderType:t,navUsd:n,terms:a});return l===null?null:R(Re(s*l/10n**BigInt(18),i),18)},Er=({orderType:e,navUsd:t,terms:r})=>{let n=r?.rate??null,a=e==="secondary"?n??t:t??n;return a!==null&&te.test(a)?D(a):null},Re=(e,t)=>e*t/(Fo*10n**BigInt(18)),Xe=({tradeTerms:e,side:t,orderType:r})=>e?.[r][t==="buy"?"deposit":"withdraw"]??null,Fo=10000n,Yo=({type:e,amount:t,navUsd:r,fee:n})=>{if(![t,r,n].every((l=>te.test(l))))return null;let a=D(r);if(a===0n)return null;let i=10n**BigInt(18),s=e==="tmmf_deposit"?(D(t)-D(n))*i/a:D(t)*a/i-D(n);return R(s>0n?s:0n,18)},Pr=e=>He(e.replace(/\.$/,"")),Rr=(e,t)=>{let r=D(e)-D(t);return R(r>0n?r:0n,18)},te=/^\d+(\.\d+)?$/,He=e=>/^\d+(\.\d+)?$/.test(e)&&D(e)>0n,D=e=>bt(e,18),re=(e,{navUsd:t=null}={})=>{let r=e.nav_usd??t,n=kt(e);return{sent:e.steps?.find((i=>i.type!=="wisdomtree_settlement"))?.status==="confirmed"||n?.status==="pending"||n?.status==="confirmed",settled:n?.status==="confirmed",delivered:e.status==="succeeded",received:e.received?.amount??null,expectedDelivery:r?Yo({type:e.type,amount:e.requested.amount,navUsd:r,fee:e.fee?.amount??"0"}):null}},J=class extends Error{constructor(t){super("TMMF_ORDER_FAILED"),this.name="TmmfOrderFailedError",this.order=t}},Bo=e=>({step:"trade-amount",side:e,orderType:"primary",amount:""}),ne=e=>{y({state:Bo(e)}),Ze(e)},Mr=e=>{let{state:t}=w();t.step==="trade-amount"&&y({state:{...t,orderType:e}})},Ze=async e=>{let{api:t,controller:r,flowId:n}=w();y({trade:{available:{status:"loading"}}},n);let a=()=>{let i=U.getState();return i?.flowId===n&&fe(i.state)&&i.state.side===e};try{let i=await t.getAvailable(e,r.signal);a()&&y({trade:{available:{status:"ready",value:i}}},n)}catch(i){a()&&y({trade:{available:{status:"error",error:oe(i)}}},n)}},zr=()=>{let{state:e}=w();e.step==="trade-amount"&&Ze(e.side)},Or=e=>{let{state:t}=w();t.step==="trade-amount"&&y({state:{...t,amount:e}})},Lr=()=>{let{state:e,trade:t,fundDetails:r}=w();if(e.step!=="trade-amount")return;let n=Ve({side:e.side,fundDetails:r});Ge({amount:e.amount,available:t.available,minimum:n})&&y({state:{...e,step:"trade-confirm"}})},Vr=async()=>{let e,{state:t,api:r,flowId:n}=w();if(t.step!=="trade-confirm")return;let a={side:t.side,orderType:t.orderType,amount:t.amount};y({state:{...a,step:"trade-submitting"}},n);try{e=await r.placeOrder(a)}catch(i){return void(xr(n)&&y({state:{...a,step:"trade-error",error:oe(i)}},n))}xr(n)&&(y({placedOrders:{...w().placedOrders,[a.side]:e},state:{...a,step:"trade-pending",order:e}},n),await Wo(e,a.orderType))},Wo=async(e,t)=>{let{api:r,controller:n,flowId:a}=w();await xe({operation:()=>r.getOrder(e.id,n.signal),until:i=>(Po(i,a),i.status!=="pending"||t==="primary"&&re(i).sent),interval:5e3,attempts:720,signal:n.signal})},jr=()=>{let{state:e}=w();e.step==="trade-error"&&(y({state:{step:"trade-amount",side:e.side,orderType:e.orderType,amount:e.amount}}),Ze(e.side))},Gr=()=>{let{state:e}=w();if(!fe(e))return;let t=Eo(e);t&&y({state:t})},Eo=e=>e.step==="trade-confirm"?{...e,step:"trade-amount"}:null,fe=e=>e.step.startsWith("trade-"),Po=(e,t)=>{let r=U.getState();if(!r||r.flowId!==t)return;let n=Ro(e);r.placedOrders[n]?.id===e.id&&y({placedOrders:{...r.placedOrders,[n]:e}},t);let{state:a}=r;if(a.step!=="trade-pending"||a.order.id!==e.id)return;let i={side:a.side,orderType:a.orderType,amount:a.amount};switch(e.status){case"pending":return void y({state:{...i,step:"trade-pending",order:e}},t);case"succeeded":return void y({state:{...i,step:"trade-success",order:e}},t);case"rejected":case"failed":return void y({state:{...i,step:"trade-error",error:new J(e)}},t);default:return void e.status}},xr=e=>{let t=U.getState();return t?.flowId===e&&!t.controller.signal.aborted&&t.state.step==="trade-submitting"},Ro=e=>e.type==="tmmf_deposit"?"buy":"sell",oe=e=>e instanceof Error?e:Error("tMMF request failed"),Kr=()=>{y({state:{step:"balance"}}),Je()},Je=async()=>{let{api:e,controller:t,flowId:r}=w();y({balance:{status:"loading"}},r);try{let n=await e.getPosition(t.signal);y({balance:{status:"ready",value:n}},r)}catch(n){y({balance:{status:"error",error:oe(n)}},r)}},qr=()=>{y({state:{step:"balance-dividends"}})},ae=()=>{y({state:{step:"balance"}})},Xr=async e=>{y({state:{step:"order-status",order:e}},w().flowId),await Mo(e)},Mo=async(e,{fresh:t=!1}={})=>{let{api:r,controller:n,flowId:a}=w();await xe({operation:()=>r.getOrder(e.id,n.signal),until:i=>{let s=U.getState();return s?.flowId!==a||s.state.step!=="order-status"||s.state.order.id!==e.id||(y({state:{step:"order-status",order:i}},a),i.status!=="pending")},delay:t?5e3:void 0,interval:5e3,attempts:720,signal:n.signal})},zo={"data.first_name":{label:"first name",field:"firstName"},"data.last_name":{label:"last name",field:"lastName"},"data.email":{label:"email",field:"email"},"data.phone":{label:"phone number",field:"phoneNumber"},"data.date_of_birth":{label:"date of birth",field:"dateOfBirth"},"data.identifying_information":{label:"SSN",field:"idNumber"},"data.residential_address.street_line_1":{label:"street address",field:"streetLine1"},"data.residential_address.street_line_2":{label:"street address line 2",field:"streetLine2"},"data.residential_address.city":{label:"city",field:"city"},"data.residential_address.subdivision":{label:"state",field:"subdivision"},"data.residential_address.postal_code":{label:"postal code",field:"postalCode"},"data.residential_address.country":{label:"country",field:null},"data.source_of_funds":{label:"source of funds",field:"sourceOfFunds"}},Hr=e=>{let t=Lo(e);if(!t)return null;let r=t.map((n=>zo[n]));return r.every((n=>n!==void 0))?r:null},Zr=e=>Hr(e)?.map((({label:t})=>t))??null,Jr=e=>{let t=e.length===1?"it":"them";return`WisdomTree could not verify your ${Vo(e)}. Check ${t} and try again.`},Oo=({label:e})=>`WisdomTree could not verify your ${e}.`,Lo=e=>{let t=e.data,r=typeof t=="object"&&t!==null?t.rejected_fields:void 0;return Array.isArray(r)&&r.length>0&&r.every((n=>typeof n=="string"))?r:null},Vo=e=>e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`,Qr=[{value:"Savings",label:"Savings"},{value:"Employment or business income",label:"Employment or business income"},{value:"Inheritance",label:"Inheritance"},{value:"Investment",label:"Investment"}],jo=({email:e,phone:t}={})=>({firstName:"",lastName:"",dateOfBirth:"",email:e??"",...t?Ko(t):{phoneCountry:"US",phoneNumber:""},streetLine1:"",streetLine2:"",city:"",subdivision:"",postalCode:"",idNumber:"",sourceOfFunds:null}),Q=e=>{switch(e){case"about-you":return["firstName","lastName","dateOfBirth"];case"contact":return["email","phoneNumber"];case"address":return["streetLine1","streetLine2","city","subdivision","postalCode"];case"identification":return["idNumber"];default:return[]}},Go=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i,Ko=e=>{let{countryCode:t,phone:r}=$t(e);return{phoneCountry:t,phoneNumber:ce(t).input(r.replace(/\D/g,""))}},qo=(e,t)=>{let r=e.trim();return vt(r.startsWith("+")?r:wt(r,t))},en=e=>{let t=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(e);if(!t)return null;let[r,n,a]=[Number(t[1]),Number(t[2]),Number(t[3])],i=new Date(a,r-1,n);return i.getFullYear()===a&&i.getMonth()===r-1&&i.getDate()===n&&a>=1900?i:null},tn=e=>{let t=e.replace(/\D/g,"").slice(0,8);return[t.slice(0,2),t.slice(2,4),t.slice(4,8)].filter(Boolean).join("/")},Xo=(e,t,r)=>new Date(e.getFullYear()+t,e.getMonth(),e.getDate())<=r,Ho=e=>[String(e.getFullYear()),String(e.getMonth()+1).padStart(2,"0"),String(e.getDate()).padStart(2,"0")].join("-"),M=["about-you","contact","address","identification"],rn=()=>{let{state:e}=w();e.step==="sign-up-intro"&&an({step:"sign-up-requirements"})},ie=()=>{let{state:e,kycDraft:t}=w();if(!on(e))return;let r=Zo(nn(e,t));r&&an(r)},nn=(e,t)=>e.step!=="sign-up-form"||t?e:{step:"sign-up-requirements"},Zo=e=>{switch(e.step){case"sign-up-requirements":return{step:"sign-up-intro"};case"sign-up-form":{let t=M[M.indexOf(e.page)-1];return t?{...e,page:t,errors:{}}:{step:"sign-up-requirements"}}case"sign-up-source-of-funds":return{step:"sign-up-form",page:M[M.length-1],errors:{}};default:return null}},on=e=>e.step.startsWith("sign-up-"),an=e=>y({state:e}),Qe=(e={})=>{let{state:t,kycDraft:r}=w();on(t)&&nn(t,r).step==="sign-up-requirements"&&y({kycDraft:r??jo(e),state:{step:"sign-up-form",page:"about-you",errors:{}}})},et=e=>{let{state:t,kycDraft:r}=w();if(!r)return;let n=t.step==="sign-up-form"?Object.fromEntries(Object.entries(t.errors).filter((([a])=>!(a in e)))):null;y({kycDraft:{...r,...e},...t.step==="sign-up-form"&&n?{state:{...t,errors:n}}:{}})},sn=(e=new Date)=>{let{state:t,kycDraft:r}=w();if(t.step!=="sign-up-form"||!r)return;let n=(({page:i,draft:s,now:l})=>{let c={},m=(p,h)=>{String(s[p]).trim()===""&&(c[p]=h)};for(let p of Q(i))switch(p){case"firstName":m(p,"Enter your first name.");break;case"lastName":m(p,"Enter your last name.");break;case"dateOfBirth":{let h=en(s.dateOfBirth);h?Xo(h,18,l)||(c[p]="You must be 18 or older."):c[p]="Enter your date of birth as MM/DD/YYYY.";break}case"email":Go.test(s.email.trim())||(c[p]="Enter a valid email address.");break;case"phoneNumber":gt(s.phoneNumber,s.phoneCountry)||(c[p]="Enter a valid phone number.");break;case"streetLine1":s.streetLine1.trim().length<4&&(c[p]="Enter your street address.");break;case"city":m(p,"Enter your city.");break;case"subdivision":m(p,"Choose your state or territory.");break;case"postalCode":m(p,"Enter your postal code.");break;case"idNumber":s.idNumber.length!==9&&(c[p]="Enter all 9 digits.")}return c})({page:t.page,draft:r,now:e});if(Object.keys(n).length>0)return void y({state:{...t,errors:n}});let a=M[M.indexOf(t.page)+1];y({state:a?{...t,page:a,errors:{}}:{step:"sign-up-source-of-funds",error:null}})},ln=e=>{let{state:t}=w();t.step==="sign-up-source-of-funds"&&(et({sourceOfFunds:e}),y({state:{...t,error:null}}))},Jo=()=>{let{state:e,kycDraft:t}=w();return e.step==="sign-up-source-of-funds"&&t?t.sourceOfFunds?(r=>{let n=en(r.dateOfBirth);if(!n||!r.sourceOfFunds)throw Error("The KYC draft is incomplete");let a=r.streetLine2.trim();return{first_name:r.firstName.trim(),last_name:r.lastName.trim(),email:r.email.trim(),phone:qo(r.phoneNumber,r.phoneCountry),date_of_birth:Ho(n),residential_address:{street_line_1:r.streetLine1.trim(),...a?{street_line_2:a}:{},city:r.city.trim(),subdivision:r.subdivision,postal_code:r.postalCode.trim(),country:"USA"},identifying_information:[{type:"ssn",issuing_country:"USA",number:r.idNumber}],source_of_funds:r.sourceOfFunds}})(t):(y({state:{...e,error:"Choose where your money comes from."}}),null):null},Qo=async()=>{let e,{kyc:t,flowId:r,target:n}=w();y({state:{step:"sign-up-loading"}},r);try{e=tt(await t.getStatus({environment:ot(n)}))}catch(i){return void hn(r,"sign-up-loading",me(i))}if(!ee(r,"sign-up-loading"))return;let a=rt(e);y(a?{state:a,signUpStatus:nt(e)}:{state:me(Error(`Unknown KYC status: ${String(e.status)}`))},r)},dn=(e=new Date)=>{let t=Jo();t&&mn(t,e)},un=()=>{let{state:e}=w();e.step==="sign-up-error"&&e.retry==="submit"&&y({state:ea(e.error)})},ea=e=>{let t=new Map;for(let a of Hr(e)??[])a.field&&t.set(a.field,Oo(a));let r=M.find((a=>Q(a).some((i=>t.has(i)))));if(r){let a=Q(r);return{step:"sign-up-form",page:r,errors:Object.fromEntries([...t].filter((([i])=>a.includes(i))))}}let n=t.get("sourceOfFunds");return n?{step:"sign-up-source-of-funds",error:n}:{step:"sign-up-form",page:M[0],errors:{}}},cn=()=>{let{state:e}=w();if(e.step==="sign-up-error"){if(e.retry==="status")return void Qo();mn(e.data)}},mn=async(e,t=new Date)=>{let r,n,{kyc:a,flowId:i,target:s,controller:l}=w();y({state:{step:"sign-up-submitting"}},i);try{r=await er(a.submit({data:e,environment:ot(s)}),9e4,l.signal)}catch(h){return void hn(i,"sign-up-submitting",{step:"sign-up-error",error:oe(h),retry:"submit",data:e})}if(!ee(i,"sign-up-submitting"))return;let c={...w().signUpProgress,documentsSubmittedAt:t};try{n=tt(r)}catch(h){return void y({signUpProgress:c,signUpStatus:"in_review",state:me(h)},i)}let m=n.status==="not_started"?{...n,status:"pending"}:n,p=rt(m);y({signUpProgress:c,signUpStatus:nt(m)??"in_review",state:p??me(Error(`Unknown KYC status: ${String(m.status)}`))},i)},pn=async e=>{let{kyc:t,flowId:r,target:n}=w();for(let a=0;a<180;a++){let i;if(await ta(e),e.aborted||!ee(r,"sign-up-in-review"))return;try{i=tt(await t.getStatus({environment:ot(n)}))}catch(l){console.error("[tMMF] Unable to read the KYC status",l);continue}if(e.aborted||!ee(r,"sign-up-in-review"))return;if(i.status==="pending"||i.status==="not_started")continue;let s=rt(i);if(s)return void y({state:s,signUpStatus:nt(i)},r)}},tt=e=>{if("kyc_statuses"in e){let t=e.kyc_statuses.find((r=>r.provider==="wisdomtree"));if(!t)throw Error("The KYC status response lists no WisdomTree status");return t}if(e.provider!==void 0&&e.provider!=="wisdomtree")throw Error(`The KYC status is ${e.provider}'s, not WisdomTree's`);return e},rt=({status:e,kyc:t})=>{switch(e){case"not_started":return{step:"sign-up-intro"};case"pending":return{step:"sign-up-in-review"};case"action_required":return{step:"sign-up-action-required"};case"approved":return{step:"sign-up-approved"};case"rejected":case"suspended":return{step:"sign-up-not-approved",reasons:t?.rejection_reasons??[]};default:return null}},nt=({status:e})=>{switch(e){case"not_started":default:return null;case"pending":return"in_review";case"action_required":return"action_required";case"approved":return"approved";case"rejected":case"suspended":return"rejected"}},ot=({environment:e})=>e??"production",me=e=>({step:"sign-up-error",error:oe(e),retry:"status"}),ee=(e,t)=>{let r=U.getState();return r?.flowId===e&&!r.controller.signal.aborted&&r.state.step===t},hn=(e,t,r)=>{ee(e,t)&&y({state:r},e)},ta=e=>new Promise((t=>{if(e.aborted)return t();let r=()=>{clearTimeout(n),t()},n=setTimeout((()=>{e.removeEventListener("abort",r),t()}),1e4);e.addEventListener("abort",r,{once:!0})})),fn="USDC",F="3:30 p.m.",bn=`${F} ET`,yn=`Orders placed after ${F} ET fill the next business day.`,gn=`Waiting for ${F} ET`,ra=e=>{if(e?.order_type==="secondary"){if(e.status==="pending")return"in about a minute";let r=wn(new Date(e.created_at));return r?Pe(r):g}let t=e?.expected_settlement_date??(e?.status==="pending"&&e.order_type==="primary"?vn(new Date(e.created_at)):null);return t?`${Pe(t)} at ${F} ET`:g},na=e=>{if(!e)return null;let t=e.order_type==="secondary"?wn(new Date(e.created_at)):e.expected_settlement_date??(e.status==="pending"?vn(new Date(e.created_at)):null);return t?Pe(t):null},vn=e=>{let t=Cn(e);if(!t)return null;let r=Date.UTC(Number(t.year),Number(t.month)-1,Number(t.day)),n=()=>[0,6].includes(new Date(r).getUTCDay()),a=60*Number(t.hour)+Number(t.minute);if(n()||a>=oa)do r+=aa;while(n());return new Date(r).toISOString().slice(0,10)},wn=e=>{let t=Cn(e);return t?`${t.year}-${t.month}-${t.day}`:null},Cn=e=>Number.isNaN(e.getTime())?null:Object.fromEntries(ia.formatToParts(e).map((({type:t,value:r})=>[t,r]))),oa=930,aa=864e5,ia=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),sa=1e4,la=e=>{let t=r=>r?.trim()&&Number.isFinite(Number(r))&&Number(r)>=0?Le(r):g;return`${t(e?.gross_expense_ratio)} gross / ${t(e?.expense_ratio)} net`},$n={title:"7-day yield",body:"The current yield reflects the current earnings of the Fund, while the total return reflects a specific past holding period. The 7-Day Yield is the average income return over the previous seven days, assuming the rate stays the same for one year. It is the Fund\u2019s total income net of expenses, divided by the total number of outstanding shares."},kn=(e,t)=>({title:"NAV per share",body:`${e} seeks to maintain a stable $1.00 net asset value per share, as of ${t?Fr(t):g}. You could lose money by investing in the fund.`}),at=({side:e,orderType:t,fund:r,fundDetails:n=null,order:a=null})=>{let i=(({fundDetails:l,side:c})=>{let m=l?.trade_terms?.secondary[c==="buy"?"deposit":"withdraw"],p=Number(m?.fee_bps);return m?.fee_bps.trim()&&Number.isFinite(p)&&p>=0?{rate:Le(String(p/sa)),isFree:p===0}:{rate:`${g}%`,isFree:!1}})({fundDetails:n,side:e}),s={fund:r,isPrimary:t==="primary",fillTime:ra(a),fillDay:na(a),expenseRatios:la(n),feeRate:i.rate,isInstantFree:i.isFree};switch(e){case"buy":return da(s);case"sell":return ba(s);default:throw Error(`Unknown tMMF trade side: ${String(e)}`)}},Dn=e=>e?` on ${e}`:"",Tn=({feeRate:e,isInstantFree:t})=>t?"No fee":`${e} fee`,da=e=>({icon:nr,sendAsset:fn,receiveAsset:e.fund,collapsibleDisclosures:!1,paidTo:{label:"Paid to WisdomTree",info:{title:"Paid to WisdomTree",body:"WisdomTree, the issuer of the fund, receives the payment for your trade."}},fee:null,amount:ua(e),confirm:ca(e),submitting:{title:"Submitting your purchase",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:ma(e),success:pa(e),error:{notPlaced:{title:"Your purchase did not go through",subtitle:"Your USDC is still in your wallet. Try again, or contact support if this keeps happening."},failed:{title:"Your purchase did not complete",subtitle:"WisdomTree could not complete it after your USDC left your wallet. Check your wallet balance, and contact support if the USDC does not come back."}},info:ha(e),status:fa(e)}),ua=e=>({title:`Buy ${e.fund}`,subtitle:e.isPrimary?`Pay with USDC from your wallet. Orders fill at ${F} ET each business day.`:"Pay with USDC from your wallet. Instant purchases arrive in about a minute.",cta:"Review purchase",instantLabel:"Buy instantly",instantDescription:`${Tn(e)} \xB7 Arrives in about a minute`}),ca=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your purchase",subtitle:"Check the details before you buy.",sendLabel:"You pay",settles:e?bn:"In about 1 minute",disclosure:e?yn:r?"Secondary market purchases have no fee.":`Secondary market purchases include a ${t} fee, taken from the amount you pay.`,cta:"Confirm purchase",showPaidTo:!e}),ma=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your purchase is scheduled":"Your purchase is in progress",subtitle:t?`${e} arrives ${r}. You can close this window.`:`${e} usually arrives in about a minute. You can close this window.`,sentTitle:"USDC sent",sentDescription:n=>`${n} USDC left your wallet.`,settleTitle:t?gn:"Trade confirming",settleDescription:t?`WisdomTree fills your order ${r}.`:`Buying ${e} on the secondary market.`,deliveredTitle:`${e} delivered`,deliveredDescription:n=>`${n??g} ${e} to your wallet.`}),pa=({fund:e,fillDay:t})=>({title:"Purchase complete",subtitle:({received:r})=>`You bought ${r??g} ${e}${Dn(t)}. It is now in your wallet.`,sentLabel:"You paid",receivedLabel:"You received",lastRow:"apy"}),ha=({fund:e,isPrimary:t,expenseRatios:r,feeRate:n,isInstantFree:a})=>({send:i=>({title:"What you pay",body:`You pay ${i} USDC. ${t?"There is no transaction fee.":a?"Instant purchases have no fee.":`Instant purchases include a ${n} fee.`} The expense ratio is ${r} and is charged inside the fund, not at purchase.`}),nav:i=>kn(e,i),settles:t?{title:"When your order settles",body:`Orders received by WisdomTree Securities, Inc. before ${F} ET fill and settle the same day. Later orders fill the next business day.`}:{title:"When your trade settles",body:"Instant purchases settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. Your ${e} amount is set at ${F} ET, and delivered to your wallet when the order settles.`:"This is an estimate based on the current secondary market price. The final amount is confirmed when the trade settles, usually in about a minute."},apy:$n}),fa=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Purchase scheduled":"Purchase in progress",subtitle:n=>t?`You placed this order ${n}. ${e} arrives ${r}.`:`You placed this order ${n}. ${e} usually arrives in about a minute.`,banner:n=>t?`${n} ${e} arrives ${r}. Tap to check status.`:`${n} ${e} usually arrives in about a minute. Tap to check status.`}),ba=e=>({icon:tr,sendAsset:e.fund,receiveAsset:fn,collapsibleDisclosures:!0,paidTo:{label:"Paid by WisdomTree",info:{title:"Paid by WisdomTree",body:"WisdomTree, the issuer of the fund, buys back your shares and pays you for them."}},amount:ya(e),fee:ga(e),confirm:va(e),submitting:{title:"Submitting your sale",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:wa(e),success:Ca(e),error:$a(e),info:ka(e),status:Da(e)}),ya=e=>({title:`Sell ${e.fund}`,subtitle:e.isPrimary?`Get USDC back in your wallet. WisdomTree redeems shares at ${F} ET each business day.`:"Get USDC back in your wallet. Instant sales arrive in about a minute.",cta:"Review sale",instantLabel:"Sell instantly",instantDescription:`${Tn(e)} \xB7 Arrives in about a minute`}),ga=({isPrimary:e,expenseRatios:t,feeRate:r,isInstantFree:n})=>e?{label:"Redemption fee",value:"No fee",positive:!0,info:{title:"Redemption fee",body:`There is no fee to sell. The expense ratio is ${t}.`}}:n?{label:"Sell fee",value:"No fee",positive:!0,info:{title:"Sell fee",body:"Instant sales have no fee."}}:{label:`Sell fee (${r})`,value:null,positive:!1,info:{title:"Sell fee",body:`Instant sales include a ${r} fee.`}},va=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your sale",subtitle:"Check the details before you sell.",sendLabel:"You sell",settles:e?bn:"In about 1 minute",disclosure:e?yn:r?"Secondary market sales have no fee.":`Secondary market sales include a ${t} fee, taken from the USDC you receive.`,cta:"Confirm sale",showPaidTo:!e}),wa=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your sale is scheduled":"Your sale is in progress",subtitle:t?`USDC arrives ${r}. You can close this window.`:"USDC usually arrives in about a minute. You can close this window.",sentTitle:`${e} sent`,sentDescription:n=>`${n} ${e} left your wallet.`,settleTitle:t?gn:"Trade confirming",settleDescription:t?`WisdomTree redeems your ${e} ${r}.`:`Selling ${e} on the secondary market.`,deliveredTitle:"USDC delivered",deliveredDescription:n=>`${n??g} USDC to your wallet.`}),Ca=({fund:e,fillDay:t})=>({title:"Sale complete",subtitle:({sent:r})=>`You sold ${r} ${e}${Dn(t)}. Your USDC is now in your wallet.`,sentLabel:"You sold",receivedLabel:"You received",lastRow:"remaining-balance"}),$a=({fund:e})=>({notPlaced:{title:"Your sale did not go through",subtitle:`Your ${e} is still in your wallet. Try again, or contact support if this keeps happening.`},failed:{title:"Your sale did not complete",subtitle:`WisdomTree could not complete it after your ${e} left your wallet. Check your wallet balance, and contact support if the ${e} does not come back.`}}),ka=({fund:e,isPrimary:t})=>({send:null,nav:r=>kn(e,r),settles:t?{title:"When your sale settles",body:`Sell orders received by WisdomTree Securities, Inc. before ${F} ET are redeemed and settle the same day. Later orders are redeemed the next business day.`}:{title:"When your trade settles",body:"Instant sales settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. You receive USDC at ${F} ET. ${e} redemptions settle the same day.`:"This is an estimate based on the current secondary market price. Your USDC arrives when the trade settles, usually in about a minute."},apy:$n}),Da=({isPrimary:e,fillTime:t})=>({title:e?"Sale scheduled":"Sale in progress",subtitle:r=>e?`You placed this order ${r}. USDC arrives ${t}.`:`You placed this order ${r}. USDC usually arrives in about a minute.`,banner:r=>e?`${r} USDC arrives ${t}. Tap to check status.`:`${r} USDC usually arrives in about a minute. Tap to check status.`}),xn=e=>e?Fr(e):g,it=(e,t)=>`${e?z(e):g} NAV per share as of ${xn(t)}`,be=e=>`${he(e)??g} as of ${xn(e?.date??null)}`,ye=e=>{if(!e)return g;let t=e.replaceAll("_"," ");return t.charAt(0).toUpperCase()+t.slice(1)},st=(e,t)=>at({side:e.type==="tmmf_deposit"?"buy":"sell",orderType:e.order_type,fund:t,order:e}),Sn=(e,t,r=null)=>{let n=e.reduce(((c,m)=>c&&Date.parse(c.created_at)>=Date.parse(m.created_at)?c:m),null);if(!n)return null;let a=st(n,t),{received:i,expectedDelivery:s}=re(n,{navUsd:r}),l=i??s;return{title:a.status.title,description:a.status.banner(l?_(l):g),order:n}},ge=()=>(0,f.jsx)(hr,{size:"9.75rem"}),In=({title:e,description:t,tone:r="info",onClick:n})=>{let a=(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(xa,{children:e}),(0,f.jsx)(Sa,{children:t})]});return(0,f.jsx)(Ta,n?{as:"button",type:"button",$tone:r,onClick:n,children:a}:{$tone:r,children:a})},We={info:{background:"--privy-color-info-bg",hover:"--privy-color-info-bg-hover",border:"--privy-color-border-focus"},success:{background:"--privy-color-success-bg",hover:"--privy-color-success-bg",border:"--privy-color-border-success"},warning:{background:"--privy-color-warn-bg",hover:"--privy-color-warn-bg",border:"--privy-color-border-warning"},error:{background:"--privy-color-error-bg",hover:"--privy-color-error-bg-hover",border:"--privy-color-border-error"}},Ta=d.div`
  && {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 1rem;
    border: 1px solid ${({$tone:e})=>u(We[e].border)};
    border-radius: 0.25rem;
    background: ${({$tone:e})=>u(We[e].background)};
    color: ${u("--privy-color-foreground")};
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):hover {
    background: ${({$tone:e})=>u(We[e].hover)};
  }

  &&:is(button):focus-visible {
    box-shadow: ${u("--privy-shadow-focus-ring")};
  }
`,xa=d.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
`,Sa=d.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
`,O=d.dl`
  && {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    border: 1px solid ${u("--privy-color-border-default")};
    border-radius: ${u("--privy-border-radius-md")};
    background: ${u("--privy-color-background")};
    overflow: hidden;
  }
`,x=({label:e,value:t,tone:r="default",onInfo:n,infoLabel:a})=>(0,f.jsxs)(Ia,{children:[(0,f.jsxs)(_a,{children:[e,n?(0,f.jsx)(Ua,{type:"button","aria-label":a??(typeof e=="string"?`About ${e}`:"More information"),onClick:n,children:(0,f.jsx)(H,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})}):null]}),(0,f.jsx)(Na,{$tone:r,children:t})]}),Ia=d.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 3.5rem;
  padding: 0 1rem;

  /* The divider is inset by the row padding, so it is drawn instead of using a border. */
  &::after {
    content: '';
    position: absolute;
    right: 1rem;
    bottom: 0;
    left: 1rem;
    border-bottom: 1px solid ${u("--privy-color-border-default")};
  }

  &:last-child::after {
    display: none;
  }
`,_a=d.dt`
  && {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground-2")};
    text-align: left;
  }
`,Na=d.dd`
  && {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${({$tone:e})=>u(e==="positive"?"--privy-color-icon-success":"--privy-color-foreground")};
    text-align: right;
  }
`,Ua=d.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${u("--privy-border-radius-full")};
    background: none;
    color: ${u("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${u("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${u("--privy-shadow-focus-ring")};
  }
`,Ee="https://www.wisdomtreeconnect.com/digital-funds/money-market/wtgxx",Me={prospectus:{label:"Prospectus (WTGXX)",url:"https://www.wisdomtreeconnect.com/prospectus-regulatory-reports"},fundDetails:{label:"Fund details and performance (WTGXX)",url:Ee},definitions:{label:"Definitions",url:Ee},riskInformation:{label:"Risk information",url:Ee},brokerCheck:{label:"BrokerCheck: WisdomTree Securities, Inc.",url:"https://brokercheck.finra.org/firm/summary/317624"},generalDisclosures:{label:"WisdomTree general disclosures",url:null}},ze="Yield, NAV and price information is provided by our integration partners, and may be lower or higher than quoted and may also be out of date.",_n="Performance data shown represents past performance and is no guarantee of future results. Please see the individual performance disclaimers for each product.",Nn="You could lose money by investing in WTGXX, including possible loss of principal. A money market fund seeks to preserve the value of your investment at $1.00 per share but cannot guarantee it will do so; other funds have a net asset value (NAV) that floats and will rise and fall with market conditions. An investment in a Fund is not a bank account and is not insured or guaranteed by the Federal Deposit Insurance Corporation or any other government agency. A Fund\u2019s adviser is not required to reimburse the Fund for losses, and you should not expect that the adviser will provide financial support to a Fund at any time, including during periods of market stress.",Un="WisdomTree Digital Funds are distributed by WisdomTree Securities, Inc., Member FINRA. WisdomTree is not affiliated with any other named entities.",Aa=["fundDetails","definitions","riskInformation","brokerCheck"],ve=({confirmButtonLabel:e,collapsible:t=!1})=>(0,f.jsxs)(Fa,{children:[(0,f.jsx)(Sr,{title:"Important information",collapsible:t,preview:ze,footer:(0,f.jsx)(Oe,{link:Me.prospectus,$size:"md"}),children:(0,f.jsxs)(Ea,{children:[(0,f.jsx)(N,{children:ze}),(0,f.jsx)(N,{children:_n}),(0,f.jsx)(N,{$weight:600,children:"WisdomTree"}),(0,f.jsx)(N,{children:Nn}),(0,f.jsx)(N,{children:Un})]})}),(0,f.jsx)(Sr,{title:"Additional disclosures",collapsible:t,children:(0,f.jsx)(za,{children:Aa.map((r=>(0,f.jsx)("li",{children:(0,f.jsx)(Oe,{link:Me[r],$size:"sm"})},r)))})}),(0,f.jsx)(N,{$weight:600,$tone:"default",children:"NOT FDIC INSURED | NO BANK GUARANTEE | MAY LOSE VALUE"}),e?(0,f.jsxs)(N,{children:["By tapping the \u201C",e,"\u201D button below, I acknowledge that I have carefully reviewed the terms and agree to each of the agreements listed above in connection with my Fund transactions."]}):null]}),we=({variant:e="card"})=>(0,f.jsxs)(Oa,{$variant:e,children:[(0,f.jsx)(N,{children:ze}),(0,f.jsx)(N,{children:_n}),(0,f.jsx)(Nr,{$size:"md",children:"Important information"}),(0,f.jsx)(Nr,{$size:"sm",children:"WisdomTree"}),(0,f.jsx)(N,{children:Nn}),(0,f.jsx)(N,{children:Un}),(0,f.jsx)(Oe,{link:Me.generalDisclosures,$size:"md"})]}),Sr=({title:e,collapsible:t,preview:r,footer:n,children:a})=>{let[i,s]=(0,pe.useState)(!0),l=(0,pe.useId)(),c=!t||i,m=()=>s((p=>!p));return(0,f.jsxs)(Ya,{children:[t?(0,f.jsxs)(Wa,{type:"button","aria-expanded":i,"aria-controls":l,onClick:m,children:[(0,f.jsx)(Ir,{children:e}),(0,f.jsx)(i?rr:X,{size:16,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})]}):(0,f.jsx)(Ir,{children:e}),(0,f.jsx)(Ba,{id:l,children:c?a:r?(0,f.jsxs)(Pa,{children:[(0,f.jsx)(Ra,{children:r}),(0,f.jsx)(Ma,{type:"button",tabIndex:-1,"aria-hidden":"true",onClick:m,children:"read more"})]}):null}),n]})},Oe=({link:e,$size:t})=>e.url?(0,f.jsx)(_r,{$size:t,href:e.url,target:"_blank",rel:"noopener noreferrer",children:e.label}):(0,f.jsx)(_r,{as:"span",$size:t,children:e.label}),Fa=d.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-align: left;
`,Ya=d.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
`,Ba=d.div`
  width: 100%;
  min-width: 0;
`,Ir=d.span`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${u("--privy-color-foreground")};
  text-align: left;
`,Wa=d.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${u("--privy-border-radius-xs")};
    background: none;
    color: ${u("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:focus-visible {
    box-shadow: ${u("--privy-shadow-focus-ring")};
  }
`,Ea=d.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`,N=d.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: ${({$weight:e=400})=>e};
    line-height: 1.125rem;
    color: ${({$tone:e="muted"})=>u(e==="default"?"--privy-color-foreground":"--privy-color-foreground-2")};
    text-align: left;
  }
`,Pa=d.div`
  display: flex;
  align-items: center;
  gap: 0.125rem;
  width: 100%;
`,Ra=d.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: ${u("--privy-color-foreground-2")};
  white-space: nowrap;
  text-overflow: ellipsis;
`,Ma=d.button`
  && {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.125rem;
    color: ${u("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,za=d.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`,_r=d.a`
  && {
    font-size: ${({$size:e})=>e==="md"?"0.875rem":"0.75rem"};
    font-weight: ${({$size:e})=>e==="md"?500:400};
    line-height: ${({$size:e})=>e==="md"?"1.375rem":"1.125rem"};
    color: ${u("--privy-color-foreground-interactive")};
    text-align: left;
    text-decoration: none;
  }

  &&[href]:hover {
    text-decoration: underline;
  }
`,Oa=d.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  padding: ${({$variant:e})=>e==="card"?"1rem":"0"};
  border-radius: ${u("--privy-border-radius-md")};
  background: ${({$variant:e})=>e==="card"?u("--privy-color-background-hover"):"none"};
  text-align: left;
`,Nr=d.p`
  && {
    margin: 0;
    font-size: ${({$size:e})=>e==="md"?"0.8125rem":"0.75rem"};
    font-weight: 600;
    line-height: 1.25rem;
    color: ${u("--privy-color-foreground")};
  }
`,Ce=()=>{window.location.assign("mailto:connectsupport@wisdomtree.com")};var k=({id:e,className:t,children:r,title:n,subtitle:a,icon:i,iconVariant:s,primaryCta:l,secondaryCta:c,...m})=>{let p=!(!l&&!c);return(0,o.jsx)(La,{children:(0,o.jsxs)(Va,{id:e,className:t,$hasActions:p,children:[(0,o.jsx)(ja,{children:(0,o.jsx)(j.Header,{...m})}),(0,o.jsx)(j.Title,{title:n,subtitle:a,icon:i,iconVariant:s}),r?(0,o.jsx)(j.Body,{children:r}):null,p?(0,o.jsx)(Ga,{children:(0,o.jsxs)(j.Actions,{children:[l?(0,o.jsx)(An,{cta:l,variant:"primary"}):null,c?(0,o.jsx)(An,{cta:c,variant:"secondary"}):null]})}):null]})})},An=({cta:{label:e,...t},variant:r})=>(0,o.jsx)(pr,{...t,variant:t.variant??r,style:{width:"100%",...t.style},children:e}),La=d(fr)`
  overflow: clip;
`,Va=d(br)`
  padding-bottom: ${({$hasActions:e})=>e?"0":"var(--screen-space)"};

  > ${yr} {
    gap: 1.5rem;
    /* The title sits right under the chrome, as in the shared header. */
    margin-top: calc(-1 * var(--screen-space-lg));
  }
`,ja=d.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${u("--privy-color-background")};
`,Ga=d(j.Footer)`
  && {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin-top: 0;
    padding: 0.5rem 0 var(--screen-space);
    background: ${u("--privy-color-background")};
  }
`,le=d.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
    color: ${u("--privy-color-foreground-2")};
    text-align: ${({$align:e="left"})=>e};
  }
`,Y=d.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`,Fn=z("0"),Ka=({balance:e,fund:t,sevenDayYield:r,distributionSchedule:n,onBuy:a,onSell:i,onShowDividends:s,onCheckStatus:l,onRetry:c,onClose:m})=>{let p={primaryCta:{label:"Buy",onClick:a},secondaryCta:{label:"Sell",onClick:i}};switch(e.status){case"loading":return(0,o.jsx)(k,{showClose:!0,onClose:m,...p,children:(0,o.jsxs)(Y,{"aria-busy":"true","aria-label":"Loading your balance",children:[(0,o.jsxs)(Za,{children:[(0,o.jsx)(G,{style:{width:"6rem",height:"1rem",borderRadius:lt}}),(0,o.jsx)(G,{style:{width:"11.5rem",height:"2.5rem",borderRadius:qa}}),(0,o.jsx)(G,{style:{width:"9.5rem",height:"1rem",borderRadius:lt}}),(0,o.jsx)(Ja,{children:(0,o.jsx)(G,{style:{width:"5.5rem",height:"1.5rem",borderRadius:Ha}})})]}),(0,o.jsx)(G,{style:{width:"100%",height:"10.5rem",borderRadius:Xa}}),(0,o.jsx)(G,{style:{width:"8.75rem",height:"1rem",borderRadius:lt,alignSelf:"center"}})]})});case"error":return(0,o.jsx)(k,{showClose:!0,onClose:m,icon:Z,iconVariant:"error",title:"Your balance did not load",subtitle:"Check your connection and try again. Your funds are safe in your wallet.",primaryCta:{label:"Try again",onClick:c}});case"ready":{let h=e.value,v=h?Sn(h.pending_orders,t,h.nav_usd):null;if(!h||Number(h.shares)===0){let I=h?g:Fn;return(0,o.jsx)(k,{showClose:!0,onClose:m,primaryCta:{label:`Buy ${t}`,onClick:a},children:(0,o.jsxs)(Y,{children:[(0,o.jsx)(Yn,{fund:t,valueUsd:"0",subline:`${_("0")} ${t}`}),v?(0,o.jsx)(En,{status:v,onCheckStatus:l}):null,(0,o.jsx)(Wn,{paidToDate:I,toBePaid:h?Bn(h):Fn,distributionSchedule:ye(n),sevenDayYield:be(r)}),(0,o.jsx)(we,{}),v?null:(0,o.jsxs)(le,{$align:"center",children:["Buy ",t," with USDC to start earning dividends."]})]})})}return(0,o.jsx)(k,{showClose:!0,onClose:m,...p,children:(0,o.jsxs)(Y,{children:[(0,o.jsx)(Yn,{fund:t,valueUsd:h.share_value_usd,subline:`${_(h.shares)} ${t} at ${it(h.nav_usd,h.nav_date)}`}),v?(0,o.jsx)(En,{status:v,onCheckStatus:l}):null,(0,o.jsx)(Wn,{paidToDate:g,toBePaid:Bn(h),distributionSchedule:ye(n),sevenDayYield:be(r)}),(0,o.jsx)(we,{}),v?null:(0,o.jsx)(ri,{type:"button",onClick:s,children:"View dividends"})]})})}default:return null}},Yn=({fund:e,valueUsd:t,subline:r})=>{let[n,a]=Ar(t?z(t):g);return(0,o.jsxs)(Qa,{children:[(0,o.jsxs)(Pn,{children:[e," balance"]}),(0,o.jsxs)(ei,{children:[n,a?(0,o.jsx)(ti,{children:a}):null]}),(0,o.jsx)(Pn,{children:r})]})},Bn=e=>e.pending_dividends_usd?z(e.pending_dividends_usd):g,Wn=({paidToDate:e,toBePaid:t,distributionSchedule:r,sevenDayYield:n})=>(0,o.jsxs)(O,{children:[(0,o.jsx)(x,{label:"Dividends paid to date",value:e}),(0,o.jsx)(x,{label:"Dividends to be paid",value:t}),(0,o.jsx)(x,{label:"Distribution schedule",value:r}),(0,o.jsx)(x,{label:"7-Day Yield",value:n,tone:"positive"})]}),En=({status:e,onCheckStatus:t})=>{let{order:r}=e;return(0,o.jsx)(In,{title:e.title,description:e.description,onClick:()=>t(r)})},lt=u("--privy-border-radius-xs"),qa=u("--privy-border-radius-sm"),Xa=u("--privy-border-radius-mdlg"),Ha=u("--privy-border-radius-full"),G=d(kr)`
  flex-shrink: 0;
`,Za=d.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
`,Ja=d.div`
  display: flex;
  padding-top: 0.5rem;
`,Qa=d.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
`,Pn=d.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${u("--privy-color-foreground-2")};
`,ei=d.span`
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 3rem;
  color: ${u("--privy-color-foreground")};
`,ti=d.span`
  color: ${u("--privy-color-foreground-2")};
`,ri=d.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,ni=({position:e,fund:t,sevenDayYield:r,distributionSchedule:n,onDone:a,onBack:i,onClose:s})=>{let l=e?.nav_date??null,c=be(r);return(0,o.jsx)(k,{showBack:!0,onBack:i,showClose:!0,onClose:s,title:"Dividends",subtitle:`${t} pays dividends monthly. Amounts are in USD at ${it(e?.nav_usd??null,l)}.`,primaryCta:{label:"Done",onClick:a},children:(0,o.jsxs)(Y,{children:[(0,o.jsxs)(O,{children:[(0,o.jsx)(x,{label:"Dividends paid to date",value:g}),(0,o.jsx)(x,{label:"Dividends to be paid",value:e?.pending_dividends_usd?z(e.pending_dividends_usd):g}),(0,o.jsx)(x,{label:"Distribution schedule",value:ye(n)}),(0,o.jsx)(x,{label:"7-Day Yield",value:c,tone:"positive"})]}),(0,o.jsxs)(le,{$align:"center",children:["Past performance is no guarantee of future results. 7-Day Yield ",c,"."]}),(0,o.jsx)(we,{})]})})},oi=({title:e,body:t,onClose:r})=>(0,o.jsx)(k,{showClose:!0,onClose:r,title:e,subtitle:t,primaryCta:{label:"Close",onClick:r}}),Vn=(0,C.createContext)(null),ut=()=>{let[e,t]=(0,C.useState)(null),r=(0,C.useCallback)((i=>t(i)),[]),n=(0,C.useContext)(Vn),a=e!==null;return(0,C.useEffect)((()=>{if(n&&a)return n((()=>t(null))),()=>n(null)}),[n,a]),{infoSheet:e?(0,o.jsx)(oi,{title:e.title,body:e.body,onClose:()=>t(null)}):null,showInfo:r}},jn=({onClose:e})=>(0,o.jsx)(k,{showClose:!0,onClose:e,icon:(0,o.jsx)(ai,{children:(0,o.jsx)(ge,{})}),iconVariant:"logo"}),ai=d.div`
  padding-bottom: 3.5rem;
`,ii=({onClose:e})=>(0,o.jsx)(k,{showClose:!0,onClose:e,icon:H,iconVariant:"warning",title:"WisdomTree needs more information",subtitle:"Contact support to finish your review. Your other details are saved.",primaryCta:{label:"Contact support",onClick:Ce},secondaryCta:{label:"Close",onClick:e}}),si=({apy:e,onBuy:t,onClose:r})=>(0,o.jsx)(k,{showClose:!0,onClose:r,icon:Ue,iconVariant:"success",title:"You are approved",subtitle:"Your WisdomTree account is ready. You can now buy WTGXX with USDC.",primaryCta:t?{label:"Buy WTGXX",onClick:t}:{label:"Done",onClick:r},secondaryCta:t?{label:"Not now",onClick:r}:void 0,children:(0,o.jsxs)(O,{children:[(0,o.jsx)(x,{label:"Fund",value:"WTGXX"}),(0,o.jsx)(x,{label:"Current APY",value:e??g,tone:"positive"})]})}),li=({failed:e,error:t,onRetry:r,onEditDetails:n,onClose:a})=>{let i=e==="submit"?Zr(t):null,s={label:"Try again",onClick:r},l=n?{label:"Edit details",onClick:n}:null;return(0,o.jsx)(k,{showClose:!0,onClose:a,icon:Z,iconVariant:"error",title:e==="submit"?"We could not submit your details":"We could not reach WisdomTree",subtitle:i?Gn(Jr(i)):di(e),primaryCta:i&&l?l:s,secondaryCta:i&&l?s:l??{label:"Close",onClick:a},children:(0,o.jsx)(Y,{children:(0,o.jsx)(ui,{type:"button",onClick:Ce,children:"Contact support"})})})},Gn=e=>`${e} Contact support if this keeps happening.`,di=e=>{switch(e){case"submit":return Gn("Check your details and try again.");case"status":return"Try again, or contact support if this keeps happening.";default:return""}},ui=d.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,ct=({items:e})=>(0,o.jsx)(ci,{children:e.map((t=>(0,o.jsxs)(mi,{"data-status":t.status,"aria-current":t.status==="in-progress"?"step":void 0,children:[(0,o.jsx)(pi,{"aria-hidden":"true",children:(0,o.jsx)(hi,{$status:t.status,children:t.status==="in-progress"?(0,o.jsx)(fi,{size:12,strokeWidth:3}):(0,o.jsx)(Ne,{size:12,strokeWidth:3})})}),(0,o.jsxs)(bi,{children:[(0,o.jsx)(yi,{children:t.title}),t.description?(0,o.jsx)(gi,{children:t.description}):null]})]},t.title)))}),ci=d.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0;
    padding: 0.25rem 0 0.5rem;
    list-style: none;
    text-align: left;
  }
`,mi=d.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`,pi=d.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
`,hi=d.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: ${u("--privy-border-radius-full")};
  background: ${({$status:e})=>u(e==="complete"?"--privy-color-success-bg":"--privy-color-background-2")};
  color: ${({$status:e})=>u(e==="complete"?"--privy-color-icon-success":"--privy-color-icon-muted")};
`,fi=d(sr)`
  animation: tmmf-step-spin 1s linear infinite;

  @keyframes tmmf-step-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,bi=d.span`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,yi=d.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${u("--privy-color-foreground")};
`,gi=d.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${u("--privy-color-foreground-2")};
`,vi=({appName:e,progress:t,onDone:r})=>(0,o.jsx)(k,{showClose:!0,onClose:r,icon:or,title:"WisdomTree is reviewing your details",subtitle:`Most reviews finish within 1 business day. ${e} will notify you when it is done.`,secondaryCta:{label:"Close",onClick:r},children:(0,o.jsx)(ct,{items:[{title:"Details submitted",description:t.documentsSubmittedAt?Ur(t.documentsSubmittedAt):g,status:"complete"},{title:"WisdomTree review",description:"Usually within 1 business day.",status:"in-progress"},{title:"Account ready",description:"Buy WTGXX once you are approved.",status:"incomplete"}]})}),wi=({apy:e,sevenDayApy:t,onContinue:r,onClose:n})=>{let a=e??g;return(0,o.jsx)(k,{showClose:!0,onClose:n,icon:dr,title:"Earn on your available cash",subtitle:(0,o.jsxs)(o.Fragment,{children:[`Put your USDC in WTGXX, a WisdomTree fund that holds US government securities to earn ${a} APY.`,(0,o.jsxs)(Ci,{as:"span",$align:"center",children:["Fund shares are not bank deposits, are not FDIC insured, and can lose value."," ",a," current APY | ",t??g," prior 7-day APY."]})]}),primaryCta:{label:"Get started",onClick:r}})},Ci=d(le)`
  && {
    display: block;
    margin-top: 0.75rem;
  }
`,$i=({reasons:e=[],onClose:t})=>(0,o.jsx)(k,{showClose:!0,onClose:t,icon:Z,iconVariant:"error",title:"WisdomTree could not approve your account",subtitle:"This can happen when your details do not match your documents. Contact support to learn more or ask for another review.",primaryCta:{label:"Contact support",onClick:Ce},secondaryCta:{label:"Close",onClick:t},children:e.length>0?(0,o.jsx)(ki,{"aria-label":"Reasons",children:e.map((r=>(0,o.jsx)("li",{children:r},r)))}):null}),ki=d.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: ${u("--privy-color-foreground-2")};
  font-size: 0.875rem;
  line-height: 1.375rem;
  text-align: left;
`,Rn=["requirements","about-you","contact","address","identification","sourceOfFunds"],mt=e=>({current:Rn.indexOf(e)+1,total:Rn.length+1}),Di=[{title:"Name, birth date, and contact details",description:"Your legal name as it appears on your ID, plus your email and phone."},{title:"US residential address",description:"PO boxes are not accepted."},{title:"Social Security number",description:"Used for tax reporting on your dividends."}],Mn=({onContinue:e,onBack:t,onClose:r})=>(0,o.jsx)(k,{showBack:!0,onBack:t,showClose:!0,onClose:r,step:mt("requirements"),icon:ar,title:"What you will need",subtitle:"As a US resident, have these ready. You will enter them in the next few steps.",primaryCta:{label:"Continue",onClick:e},children:(0,o.jsxs)(Y,{children:[(0,o.jsx)(ct,{items:Di.map((n=>({...n,status:"incomplete"})))}),(0,o.jsx)(le,{$align:"center",children:"Your details are encrypted and shared only with WisdomTree and Stripe."})]})}),zn=({reason:e,onClose:t})=>e==="loading"?(0,o.jsx)(jn,{onClose:t}):(0,o.jsx)(k,{showClose:!1,icon:(0,o.jsx)(ge,{}),iconVariant:"logo",title:"Submitting your details",subtitle:"WisdomTree reviews them next. Keep this window open."}),se=({id:e,label:t,optional:r,hint:n,error:a,children:i})=>{let s=`${e}-hint`,l=`${e}-error`,c=[n?s:null,a?l:null].filter(Boolean).join(" ");return(0,o.jsxs)(Ti,{children:[(0,o.jsxs)(xi,{htmlFor:e,children:[t,r?(0,o.jsx)(Si,{children:"(optional)"}):null]}),n?(0,o.jsx)(Ii,{id:s,children:n}):null,i(c||void 0),a?(0,o.jsx)(Kn,{id:l,role:"alert",children:a}):null]})},On=({id:e,value:t,options:r,onChange:n,placeholder:a,hasError:i,describedBy:s})=>(0,o.jsxs)(_i,{$hasError:i,children:[(0,o.jsxs)(Ni,{id:e,value:t,onChange:l=>n(l.target.value),"aria-invalid":i,"aria-describedby":s,children:[a?(0,o.jsx)("option",{value:"",disabled:!0,children:a}):null,r.map((l=>(0,o.jsx)("option",{value:l.value,children:l.label},l.value)))]}),(0,o.jsx)(X,{size:20,strokeWidth:2,"aria-hidden":"true"})]}),Ti=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
`,xi=d.label`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground")};
  }
`,Si=d.span`
  margin-left: 0.125rem;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${u("--privy-color-foreground-2")};
`,Ii=d.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${u("--privy-color-foreground-2")};
`,ke=d.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  height: 2.5rem;
  /* The Figma label block has 2px of bottom padding on top of the 4px field gap. */
  margin-top: 0.125rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({$hasError:e})=>u(e?"--privy-color-border-error":"--privy-color-border-default")};
  /* Figma draws tMMF inputs with a 4px radius. No theme token has this value. */
  border-radius: 4px;
  background: ${u("--privy-color-background")};

  &:focus-within {
    border-color: ${({$hasError:e})=>u(e?"--privy-color-border-error":"--privy-color-border-focus")};
  }

  > svg {
    flex-shrink: 0;
    color: ${u("--privy-color-icon-muted")};
    pointer-events: none;
  }
`,_i=d(ke)`
  border-radius: ${u("--privy-border-radius-sm")};
  box-shadow: 0 1px 3px ${u("--privy-color-shadow-elevation")};
`,pt=d.input`
  && {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    color: ${u("--privy-color-foreground")};
  }

  &&::placeholder {
    color: ${u("--privy-color-foreground-3")};
  }

  /* The box shows focus with its border, so the input drops the global focus ring. */
  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,Ni=d.select`
  && {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground")};
    appearance: none;
    cursor: pointer;
  }

  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,Kn=d.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${u("--privy-color-error")};
`,Ui=[{code:"AL",name:"Alabama"},{code:"AK",name:"Alaska"},{code:"AS",name:"American Samoa"},{code:"AZ",name:"Arizona"},{code:"AR",name:"Arkansas"},{code:"CA",name:"California"},{code:"CO",name:"Colorado"},{code:"CT",name:"Connecticut"},{code:"DE",name:"Delaware"},{code:"DC",name:"District of Columbia"},{code:"FL",name:"Florida"},{code:"GA",name:"Georgia"},{code:"GU",name:"Guam"},{code:"HI",name:"Hawaii"},{code:"ID",name:"Idaho"},{code:"IL",name:"Illinois"},{code:"IN",name:"Indiana"},{code:"IA",name:"Iowa"},{code:"KS",name:"Kansas"},{code:"KY",name:"Kentucky"},{code:"LA",name:"Louisiana"},{code:"ME",name:"Maine"},{code:"MD",name:"Maryland"},{code:"MA",name:"Massachusetts"},{code:"MI",name:"Michigan"},{code:"MN",name:"Minnesota"},{code:"MS",name:"Mississippi"},{code:"MO",name:"Missouri"},{code:"MT",name:"Montana"},{code:"NE",name:"Nebraska"},{code:"NV",name:"Nevada"},{code:"NH",name:"New Hampshire"},{code:"NJ",name:"New Jersey"},{code:"NM",name:"New Mexico"},{code:"NY",name:"New York"},{code:"NC",name:"North Carolina"},{code:"ND",name:"North Dakota"},{code:"MP",name:"Northern Mariana Islands"},{code:"OH",name:"Ohio"},{code:"OK",name:"Oklahoma"},{code:"OR",name:"Oregon"},{code:"PA",name:"Pennsylvania"},{code:"PR",name:"Puerto Rico"},{code:"RI",name:"Rhode Island"},{code:"SC",name:"South Carolina"},{code:"SD",name:"South Dakota"},{code:"TN",name:"Tennessee"},{code:"TX",name:"Texas"},{code:"UM",name:"United States Minor Outlying Islands"},{code:"UT",name:"Utah"},{code:"VT",name:"Vermont"},{code:"VI",name:"Virgin Islands, U.S."},{code:"VA",name:"Virginia"},{code:"WA",name:"Washington"},{code:"WV",name:"West Virginia"},{code:"WI",name:"Wisconsin"},{code:"WY",name:"Wyoming"}],Ai=({page:e,draft:t,errors:r,onChange:n,onContinue:a,onBack:i,onClose:s})=>{let l=Wi[e],c=b=>r[b],m=(0,C.useRef)(!1);(0,C.useEffect)((()=>{if(!m.current)return;m.current=!1;let b=Q(e).find((T=>r[T]));b&&document.getElementById(W(b))?.focus()}),[r,e]);let p=()=>{m.current=!0,a()},h=(b,T,S={})=>(0,o.jsx)(Fi,{field:b,label:T,value:String(t[b]),error:c(b),onChange:B=>n({[b]:B}),...S},b),v=(b,T,S)=>(0,o.jsx)(se,{id:W(b),label:T,hint:S.hint,error:c(b),children:B=>(0,o.jsx)(On,{id:W(b),value:String(t[b]),options:S.options,onChange:E=>n({[b]:E}),placeholder:S.placeholder??"Select",hasError:!!c(b),describedBy:B})},b),I=(()=>{switch(e){case"about-you":return[h("firstName","First name",{autoComplete:"given-name"}),h("lastName","Last name",{autoComplete:"family-name"}),h("dateOfBirth","Date of birth",{hint:"MM/DD/YYYY. You must be 18 or older.",placeholder:"MM/DD/YYYY",inputMode:"numeric",format:tn})];case"contact":return[h("email","Email",{type:"email",autoComplete:"email",inputMode:"email"}),(0,o.jsx)(Yi,{country:t.phoneCountry,number:t.phoneNumber,error:c("phoneNumber"),onChange:n},"phoneNumber")];case"address":return[(0,o.jsx)(se,{id:W("country"),label:"Country",children:()=>(0,o.jsx)(On,{id:W("country"),value:"US",options:[{value:"US",label:"United States"}],onChange:()=>{},hasError:!1})},"country"),h("streetLine1","Street address",{autoComplete:"address-line1"}),h("streetLine2","Street address line 2",{optional:!0,autoComplete:"address-line2"}),h("city","City",{autoComplete:"address-level2"}),v("subdivision","State or territory",{options:Ui.map((b=>({value:b.code,label:b.name})))}),h("postalCode","Postal code",{autoComplete:"postal-code"})];case"identification":return[h("idNumber","Social Security number",{hint:"Encrypted and shared only with WisdomTree.",inputMode:"numeric",secret:!0,format:b=>b.replace(/\D/g,"").slice(0,9),display:Pi})];default:return[]}})();return(0,o.jsx)(k,{showBack:!0,onBack:i,showClose:!0,onClose:s,step:mt(e),icon:l.icon,title:l.title,subtitle:l.subtitle,primaryCta:{label:"Continue",onClick:p},children:(0,o.jsxs)(Ri,{noValidate:!0,onSubmit:b=>{b.preventDefault(),p()},children:[I,(0,o.jsx)(Mi,{type:"submit",tabIndex:-1,"aria-hidden":"true"})]})})},Fi=({field:e,label:t,value:r,error:n,onChange:a,hint:i,optional:s,placeholder:l,type:c="text",inputMode:m="text",autoComplete:p="off",secret:h,format:v,display:I})=>{let[b,T]=(0,C.useState)(!1),S=I?I(r):r;return(0,o.jsx)(se,{id:W(e),label:t,optional:s,hint:i,error:n,children:B=>(0,o.jsx)(ke,{$hasError:!!n,children:(0,o.jsx)(pt,{id:W(e),type:c,inputMode:m,autoComplete:h?"off":p,placeholder:l,value:h&&!b?Ei(S):S,onChange:E=>a(v?v(E.target.value):E.target.value),onFocus:()=>T(!0),onBlur:()=>T(!1),"aria-invalid":!!n,"aria-describedby":B})})})},Yi=({country:e,number:t,error:r,onChange:n})=>(0,o.jsx)(se,{id:W("phoneNumber"),label:"Phone number",error:r,children:a=>(0,o.jsxs)(ke,{$hasError:!!r,children:[(0,o.jsxs)(zi,{children:[(0,o.jsx)(Oi,{"aria-hidden":"true",children:e}),(0,o.jsx)(X,{size:20,strokeWidth:2,"aria-hidden":"true"}),(0,o.jsx)(wr,{"aria-label":"Phone country code",value:e,onChange:i=>{let s=Ct.find((({code:l})=>l===i.target.value));s&&n({phoneCountry:s.code})}})]}),(0,o.jsxs)(Li,{children:[(0,o.jsx)(Vi,{"aria-hidden":"true",children:`+${yt(e)} `}),(0,o.jsx)(pt,{id:W("phoneNumber"),type:"tel",inputMode:"tel",autoComplete:"tel-national",value:t,onChange:i=>n({phoneNumber:Bi({value:i.target.value,number:t,country:e})}),"aria-invalid":!!r,"aria-describedby":a})]})]})}),Bi=({value:e,number:t,country:r})=>e.replace(/\D/g,"")===t.replace(/\D/g,"")?e:ce(r).input(e),Wi={"about-you":{icon:cr,title:"Tell us about yourself",subtitle:"Enter your name exactly as it appears on your government ID."},contact:{icon:lr,title:"How can WisdomTree reach you?",subtitle:"WisdomTree requires these to open your account and may use them to contact you about it."},address:{icon:ir,title:"What is your home address?",subtitle:"Use the address where you live. PO boxes are not accepted."},identification:{icon:ur,title:"What is your Social Security number?",subtitle:"WisdomTree uses this to verify your identity and report your dividends to the IRS."}},W=e=>`tmmf-kyc-${e}`,Ei=e=>e.replace(/\w(?=(?:\W*\w){4})/g,"\u2022"),Pi=e=>[e.slice(0,3),e.slice(3,5),e.slice(5,9)].filter(Boolean).join("-"),Ri=d.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`,Mi=d.button`
  display: none;
`,zi=d.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.25rem;

  > svg {
    flex-shrink: 0;
    color: ${u("--privy-color-icon-muted")};
    pointer-events: none;
  }

  && > select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    appearance: none;
    cursor: pointer;
  }
`,Oi=d.span`
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${u("--privy-color-foreground")};
`,Li=d.div`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
`,Vi=d.span`
  flex-shrink: 0;
  /* Keeps the trailing space, which separates the calling code from the number. */
  white-space: pre;
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${u("--privy-color-foreground")};
`,ji=({name:e,value:t,checked:r,onSelect:n,title:a})=>(0,o.jsxs)(Xi,{$state:r?"checked":"unchecked",children:[(0,o.jsx)(Hi,{type:"radio",name:e,value:t,checked:r,onChange:n}),(0,o.jsx)(Zi,{children:a})]}),Gi=d.div.attrs({role:"radiogroup"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,Ki={checked:Se`
    border-color: ${u("--privy-color-border-interactive")};
    background-color: ${u("--privy-color-info-bg")};
    color: ${u("--privy-color-foreground-interactive")};
  `,unchecked:Se`
    border-color: ${u("--privy-color-border-default")};
    background-color: ${u("--privy-color-background")};
    color: ${u("--privy-color-foreground")};
  `},qi={checked:u("--privy-color-info-bg-hover"),unchecked:u("--privy-color-background-hover")},Xi=d.label`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-height: 3.5rem;
    padding: 0 1rem;
    border: 1px solid;
    border-radius: ${u("--privy-border-radius-xs")};
    cursor: pointer;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;
    ${({$state:e})=>Ki[e]}
  }

  &:hover {
    background-color: ${({$state:e})=>qi[e]};
  }

  &:has(input:focus-visible) {
    box-shadow: ${u("--privy-shadow-focus-ring")};
  }
`,Hi=d.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,Zi=d.span`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-align: center;
`,Ln="Where does your money come from?",Ji=({sourceOfFunds:e,error:t,onSelect:r,onContinue:n,onBack:a,onClose:i})=>(0,o.jsx)(k,{showBack:!0,onBack:a,showClose:!0,onClose:i,step:mt("sourceOfFunds"),icon:mr,title:Ln,subtitle:"Choose the main source. WisdomTree uses this to meet anti-money laundering rules.",primaryCta:{label:"Continue",onClick:n},children:(0,o.jsxs)(Y,{children:[(0,o.jsx)(Gi,{"aria-label":Ln,children:Qr.map((s=>(0,o.jsx)(ji,{name:"tmmf-source-of-funds",value:s.value,checked:e===s.value,onSelect:()=>r(s.value),title:s.label},s.value)))}),t?(0,o.jsx)(Kn,{role:"alert",children:t}):null]})}),Qi=({id:e,label:t,hint:r,value:n,onChange:a,suffix:i,decimals:s,error:l,autoFocus:c})=>{let{inputRef:m,displayValue:p,handleChange:h}=es({value:n,onChange:a,decimals:s});return(0,o.jsx)(se,{id:e,label:t,hint:r,error:l,children:v=>(0,o.jsxs)(os,{$hasError:!!l,children:[(0,o.jsx)(pt,{ref:m,id:e,type:"text",inputMode:"decimal",autoComplete:"off",placeholder:"0.00",value:p,onChange:h,autoFocus:c,"aria-invalid":!!l,"aria-describedby":v}),(0,o.jsx)(as,{"aria-hidden":"true",children:i})]})})},es=({value:e,onChange:t,decimals:r})=>{let n=(0,C.useRef)(null),a=(0,C.useRef)(null),i=ts(e);return(0,C.useLayoutEffect)((()=>{let s=n.current,l=a.current;if(a.current=null,!s||l===null||s.ownerDocument.activeElement!==s)return;let c=ns(i,l);s.setSelectionRange(c,c)})),{inputRef:n,displayValue:i,handleChange:s=>{let{value:l,selectionStart:c}=s.target;a.current=rs(l.slice(0,c??l.length)),t(Cr(l,r))}}},ts=e=>{let[t="",...r]=e.split("."),n=t.replace(/\B(?=(\d{3})+(?!\d))/g,",");return r.length>0?`${n}.${r.join("")}`:n},rs=e=>e.replace(/[^\d.]/g,"").length,ns=(e,t)=>{let r=0;for(let n=0;n<e.length;n++){if(r===t)return n;/[\d.]/.test(e.charAt(n))&&r++}return e.length},os=d(ke)`
  gap: 1.5rem;
  padding-right: 0.5rem;
`,as=d.span`
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: ${u("--privy-color-foreground")};
`,qn=({fee:e,asset:t,estimate:r,onInfo:n})=>{let a=e.value??(r===null?g:`${_(r)} ${t}`);return(0,o.jsx)(x,{label:e.label,value:e.positive?(0,o.jsx)(is,{children:a}):a,onInfo:n,infoLabel:`About ${e.info.title}`})},is=d.span`
  color: ${u("--privy-color-success-dark")};
`,Xn=({paidTo:e,onInfo:t})=>(0,o.jsxs)(ss,{children:[(0,o.jsx)(ls,{children:e.label}),(0,o.jsx)(ds,{type:"button","aria-label":`About ${e.label}`,onClick:()=>t(e.info),children:(0,o.jsx)(H,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]}),ss=d.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`,ls=d.span`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${u("--privy-color-foreground-2")};
    text-align: left;
  }
`,ds=d.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${u("--privy-border-radius-full")};
    background: none;
    color: ${u("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${u("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${u("--privy-shadow-focus-ring")};
  }
`,us=({copy:e,side:t,orderType:r,amount:n,available:a,navUsd:i,tradeTerms:s,minimumAmount:l,onAmountChange:c,onOrderTypeChange:m,onReview:p,onRetryBalance:h,onBack:v,onClose:I})=>{let{infoSheet:b,showInfo:T}=ut();if(b)return b;let{fee:S}=e,B=Wr({amount:n,available:a,asset:e.sendAsset,minimum:l}),E=a.status==="ready"?je(a.value):g,de=a.status==="error",ue=Xe({tradeTerms:s,side:t,orderType:r}),P=Ke({side:t,orderType:r,amount:n,navUsd:i,terms:ue});return(0,o.jsx)(k,{showBack:!0,onBack:v,showClose:!0,onClose:I,icon:e.icon,title:e.amount.title,subtitle:e.amount.subtitle,primaryCta:de?{label:"Try again",onClick:h}:{label:e.amount.cta,onClick:p,disabled:!Ge({amount:n,available:a,minimum:l})},children:(0,o.jsxs)(Y,{children:[(0,o.jsx)(Qi,{id:"tmmf-trade-amount",label:"Amount",hint:`Balance: ${E} ${e.sendAsset}`,value:n,onChange:c,suffix:e.sendAsset,decimals:Br,error:B,autoFocus:!0}),de?(0,o.jsx)(gr,{role:"alert",children:"We could not read your balance. Try again."}):null,(0,o.jsxs)(O,{children:[S?(0,o.jsx)(qn,{fee:S,asset:e.receiveAsset,estimate:qe({side:t,orderType:r,amount:n,navUsd:i,terms:ue}),onInfo:()=>T(S.info)}):null,(0,o.jsx)(x,{label:"You receive",value:P===null?g:`${_(P)} ${e.receiveAsset}`,onInfo:()=>T(e.info.receive)})]}),(0,o.jsxs)(cs,{children:[(0,o.jsxs)(ms,{children:[(0,o.jsx)(ps,{children:e.amount.instantLabel}),(0,o.jsx)(hs,{children:e.amount.instantDescription})]}),(0,o.jsx)(Dr,{checked:r==="secondary",onChange:L=>m(L?"secondary":"primary"),"aria-label":e.amount.instantLabel})]}),(0,o.jsx)(Xn,{paidTo:e.paidTo,onInfo:T}),(0,o.jsx)(ve,{collapsible:e.collapsibleDisclosures})]})})},cs=d.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0;
  text-align: left;
`,ms=d.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,ps=d.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${u("--privy-color-foreground")};
`,hs=d.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${u("--privy-color-foreground-2")};
`,fs=({copy:e,side:t,orderType:r,amount:n,navUsd:a,tradeTerms:i,navDate:s,onConfirm:l,onBack:c,onClose:m})=>{let{infoSheet:p,showInfo:h}=ut();if(p)return p;let{fee:v}=e,I=_(n),b=e.info.send,T=Xe({tradeTerms:i,side:t,orderType:r}),S=Ke({side:t,orderType:r,amount:n,navUsd:a,terms:T});return(0,o.jsx)(k,{showBack:!0,onBack:c,showClose:!0,onClose:m,icon:Ne,title:e.confirm.title,subtitle:e.confirm.subtitle,primaryCta:{label:e.confirm.cta,onClick:l},children:(0,o.jsxs)(Y,{children:[(0,o.jsxs)(O,{children:[(0,o.jsx)(x,{label:e.confirm.sendLabel,value:`${I} ${e.sendAsset}`,onInfo:b?()=>h(b(I)):void 0}),(0,o.jsx)(x,{label:"NAV per share",value:a?z(a):g,onInfo:()=>h(e.info.nav(s))}),v?(0,o.jsx)(qn,{fee:v,asset:e.receiveAsset,estimate:qe({side:t,orderType:r,amount:n,navUsd:a,terms:T}),onInfo:()=>h(v.info)}):null,(0,o.jsx)(x,{label:"Settles",value:e.confirm.settles,onInfo:()=>h(e.info.settles)}),(0,o.jsx)(x,{label:"You receive",value:S===null?g:`${_(S)} ${e.receiveAsset}`,onInfo:()=>h(e.info.receive)})]}),(0,o.jsx)(le,{$align:t==="buy"&&r==="primary"?"center":"left",children:e.confirm.disclosure}),e.confirm.showPaidTo?(0,o.jsx)(Xn,{paidTo:e.paidTo,onInfo:h}):null,(0,o.jsx)(ve,{confirmButtonLabel:e.confirm.cta,collapsible:e.collapsibleDisclosures})]})})},Hn=({copy:e,orderFailed:t,onRetry:r,onClose:n})=>{let a=t?e.error.failed:e.error.notPlaced;return(0,o.jsx)(k,{showClose:!0,onClose:n,icon:Z,iconVariant:"error",title:a.title,subtitle:a.subtitle,primaryCta:{label:"Try again",onClick:r},secondaryCta:{label:"Close",onClick:n}})},Zn=({copy:e,navUsd:t,amount:r,order:n,heading:a,onBack:i,onDone:s,onClose:l})=>{let c=re(n,{navUsd:t}),m=c.received??c.expectedDelivery,p=m?_(m):null;return(0,o.jsx)(k,{showBack:!!i,onBack:i,showClose:!0,onClose:l,icon:e.icon,title:a?.title??e.pending.title,subtitle:a?.subtitle??e.pending.subtitle,primaryCta:{label:"Done",onClick:s},children:(0,o.jsx)(ct,{items:[{title:e.pending.sentTitle,description:e.pending.sentDescription(r?_(r):g),status:c.sent?"complete":"incomplete"},{title:e.pending.settleTitle,description:e.pending.settleDescription,status:c.settled?"complete":"incomplete"},{title:e.pending.deliveredTitle,description:e.pending.deliveredDescription(p),status:c.delivered?"complete":"incomplete"}]})})},bs=({copy:e})=>(0,o.jsx)(k,{showClose:!1,icon:(0,o.jsx)(ge,{}),iconVariant:"logo",title:e.submitting.title,subtitle:e.submitting.subtitle}),Jn=({copy:e,amount:t,order:r,apy:n,available:a,onViewBalance:i,onDone:s})=>{let{infoSheet:l,showInfo:c}=ut();if(l)return l;let{received:m}=re(r),p=m?_(m):null;return(0,o.jsx)(k,{showClose:!0,onClose:s,icon:Ue,iconVariant:"success",title:e.success.title,subtitle:e.success.subtitle({sent:_(t),received:p}),primaryCta:i?{label:"View balance",onClick:i}:{label:"Done",onClick:s},secondaryCta:i?{label:"Done",onClick:s}:void 0,children:(0,o.jsxs)(Y,{children:[(0,o.jsxs)(O,{children:[(0,o.jsx)(x,{label:e.success.sentLabel,value:`${_(t)} ${e.sendAsset}`}),(0,o.jsx)(x,{label:e.success.receivedLabel,value:p?`${p} ${e.receiveAsset}`:g}),e.success.lastRow==="apy"?(0,o.jsx)(x,{label:"Current APY",value:n??g,onInfo:()=>c(e.info.apy)}):(0,o.jsx)(x,{label:"Remaining balance",value:a.status==="ready"?`${_(Rr(a.value,t))} ${e.sendAsset}`:g})]}),(0,o.jsx)(ve,{collapsible:e.collapsibleDisclosures})]})})},ys=()=>{},dt=0,gs=e=>({email:e?.email?.address??e?.google?.email??e?.apple?.email,phone:e?.phone?.number}),$e=e=>he(e?.seven_day_effective_yield),vs=({state:e,target:t,signUpProgress:r,trade:n,balance:a,fundDetails:i,kycDraft:s,kycContact:l,appName:c,onClose:m})=>fe(e)?(0,o.jsx)(Cs,{state:e,fund:t.fund,trade:n,fundDetails:i,onBackToBalance:a?ae:void 0,onClose:m}):ks(e)?(0,o.jsx)($s,{state:e,fund:t.fund,balance:a??{status:"loading"},fundDetails:i,onBackToBalance:a?ae:void 0,onClose:m}):(0,o.jsx)(ws,{state:e,signUpProgress:r,fundDetails:i,kycDraft:s,kycContact:l,appName:c,onClose:m}),ws=({state:e,signUpProgress:t,fundDetails:r,kycDraft:n,kycContact:a,appName:i,onClose:s})=>{switch(e.step){case"sign-up-intro":return(0,o.jsx)(wi,{apy:$e(r),sevenDayApy:he(r?.seven_day_yield),onContinue:rn,onClose:s});case"sign-up-requirements":return(0,o.jsx)(Mn,{onContinue:()=>Qe(a),onBack:ie,onClose:s});case"sign-up-form":return n?(0,o.jsx)(Ai,{page:e.page,draft:n,errors:e.errors,onChange:et,onContinue:()=>sn(),onBack:ie,onClose:s}):(0,o.jsx)(Mn,{onContinue:()=>Qe(a),onBack:ie,onClose:s});case"sign-up-source-of-funds":return(0,o.jsx)(Ji,{sourceOfFunds:n?.sourceOfFunds??null,error:e.error,onSelect:ln,onContinue:()=>dn(),onBack:ie,onClose:s});case"sign-up-in-review":return(0,o.jsx)(vi,{appName:i,progress:t,onDone:s});case"sign-up-approved":return(0,o.jsx)(si,{apy:$e(r),onBuy:()=>ne("buy"),onClose:s});case"sign-up-not-approved":return(0,o.jsx)($i,{reasons:e.reasons,onClose:s});case"sign-up-action-required":return(0,o.jsx)(ii,{onClose:s});case"sign-up-loading":return(0,o.jsx)(zn,{reason:"loading",onClose:s});case"sign-up-submitting":return(0,o.jsx)(zn,{reason:"submitting",onClose:s});case"sign-up-error":return(0,o.jsx)(li,{failed:e.retry,error:e.error,onRetry:cn,onEditDetails:e.retry==="submit"?un:void 0,onClose:s});default:return null}},Cs=({state:e,fund:t,trade:r,fundDetails:n,onBackToBalance:a,onClose:i})=>{let s=at({side:e.side,orderType:e.orderType,fund:t,fundDetails:n,order:"order"in e?e.order:null});switch(e.step){case"trade-amount":return(0,o.jsx)(us,{copy:s,side:e.side,orderType:e.orderType,amount:e.amount,available:r.available,navUsd:n?.nav_usd??null,tradeTerms:n?.trade_terms??null,minimumAmount:Ve({side:e.side,fundDetails:n}),onAmountChange:Or,onOrderTypeChange:Mr,onReview:Lr,onRetryBalance:zr,onBack:a??i,onClose:i});case"trade-confirm":return(0,o.jsx)(fs,{copy:s,side:e.side,orderType:e.orderType,amount:e.amount,navUsd:n?.nav_usd??null,tradeTerms:n?.trade_terms??null,navDate:n?.nav_date??null,onConfirm:()=>{Vr()},onBack:Gr,onClose:i});case"trade-submitting":return(0,o.jsx)(bs,{copy:s});case"trade-pending":return(0,o.jsx)(Zn,{copy:s,navUsd:n?.nav_usd??null,amount:e.amount,order:e.order,onDone:i,onClose:i});case"trade-success":return(0,o.jsx)(Jn,{copy:s,amount:e.amount,order:e.order,apy:$e(n),available:r.available,onViewBalance:Kr,onDone:i});case"trade-error":return(0,o.jsx)(Hn,{copy:s,orderFailed:e.error instanceof J&&e.error.order.status==="failed",onRetry:jr,onClose:i});default:return null}},$s=({state:e,fund:t,balance:r,fundDetails:n,onBackToBalance:a,onClose:i})=>{switch(e.step){case"balance":return(0,o.jsx)(Ka,{balance:r,fund:t,sevenDayYield:n?.seven_day_yield??null,distributionSchedule:n?.distribution_schedule??null,onBuy:()=>ne("buy"),onSell:()=>ne("sell"),onShowDividends:qr,onCheckStatus:s=>{Xr(s)},onRetry:()=>{Je()},onClose:i});case"balance-dividends":return(0,o.jsx)(ni,{position:r.status==="ready"?r.value:null,fund:t,sevenDayYield:n?.seven_day_yield??null,distributionSchedule:n?.distribution_schedule??null,onDone:ae,onBack:ae,onClose:i});case"order-status":{let{order:s}=e,l=st(s,t),c=s.requested.amount;return s.status==="succeeded"?(0,o.jsx)(Jn,{copy:l,amount:c,order:s,apy:$e(n),available:{status:"loading"},onViewBalance:a,onDone:a??i}):s.status==="rejected"||s.status==="failed"?(0,o.jsx)(Hn,{copy:l,orderFailed:s.status==="failed",onRetry:()=>ne(s.type==="tmmf_deposit"?"buy":"sell"),onClose:i}):(0,o.jsx)(Zn,{copy:l,navUsd:n?.nav_usd??null,amount:c,order:s,heading:{title:l.status.title,subtitle:l.status.subtitle(Tt({unixSeconds:Date.parse(s.created_at)/1e3}))},onBack:a,onDone:a??i,onClose:i})}default:return null}},ks=e=>e.step==="balance"||e.step==="balance-dividends"||e.step==="order-status",vl={component:()=>{let{onUserCloseViaDialogOrKeybindRef:e}=It(),t=U(),r=St(),{user:n}=_t(),a=t?.close,i=(0,C.useRef)(t?.flowId);i.current=t?.flowId;let s=!(t&&(m=t.state,m.step==="trade-submitting"||m.step==="sign-up-submitting")),l=(0,C.useRef)(null),c=(0,C.useCallback)((b=>{l.current=b}),[]);var m;(0,C.useEffect)((()=>{e.current=a?s?()=>l.current?l.current():a?.():ys:null}),[e,a,s]),(0,C.useEffect)((()=>(dt+=1,()=>{dt-=1;let b=i.current;setTimeout((()=>{let T=U.getState();dt===0&&T&&T.flowId===b&&T.close()}),0)})),[]);let p=t?.state.step,h=t?.state.step==="sign-up-form"?t.state.page:null;(0,C.useEffect)((()=>{let b=document.getElementById("privy-modal-content");b&&(b.scrollTop=0)}),[t?.flowId,p,h]);let v=t?.flowId,I=t?.state.step==="sign-up-in-review";return(0,C.useEffect)((()=>{if(!I)return;let b=new AbortController;return pn(b.signal),()=>b.abort()}),[v,I]),t?t.fundLoading||t.state.step==="trade-amount"&&t.trade.available.status==="loading"?(0,o.jsx)(jn,{onClose:t.close}):(0,o.jsx)(Vn.Provider,{value:c,children:(0,o.jsx)(vs,{state:t.state,target:t.target,signUpProgress:t.signUpProgress,trade:t.trade,balance:t.balance,fundDetails:t.fundDetails,kycDraft:t.kycDraft,kycContact:gs(n),appName:r.name,onClose:t.close})}):null}};export{vl as default};
