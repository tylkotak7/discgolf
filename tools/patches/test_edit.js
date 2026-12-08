/* TEST: Edytor map – etap 1 (własne pola zapisane w telefonie) */
(function(){try{
const KEY='dg_mymaps',WW=W,HH=H;
const ld=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const sv=a=>{try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){try{toast('Brak miejsca na zapis')}catch(x){}return false}};
const SPEC=[['Dąb',0,'#3d7a2b','#5d9c3c'],['Sosna',1,'#2b5b33','#3f7a45'],['Brzoza',2,'#7aa847','#a3c96a'],['Świerk',3,'#1f4a35','#2f664a'],['Wierzba',4,'#6f9a42','#93bb5c'],['Klon',6,'#4c8a28','#76b043']];
const SIZE=[['Mały',10],['Średni',14],['Duży',19]];
const FWS=[['Wąski',70],['Średni',95],['Szeroki',125]];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R0=v=>Math.round(v);
const parFor=m=>m<=125?3:m<=210?4:5;
function newHole(){return{t:[180,505],b:[180,95],c:null,m:103,sc:.25,par:3,fw:95,las:1,tr:[],rd:[],rv:[],pd:[]}}
const SCS=[['Normalna',.25,'do ok. 140 m'],['Duża',.42,'do ok. 230 m']];
function syncLen(E){if(!E.sc){const d=Math.max(40,Math.hypot(E.b[0]-E.t[0],E.b[1]-E.t[1]));E.sc=(E.m||70)/d>.33?.42:.25}const m=Math.round(Math.hypot(E.b[0]-E.t[0],E.b[1]-E.t[1])*E.sc),auto=E.par==parFor(E.m);E.m=m;if(auto)E.par=parFor(m);return m}
function newMap(){const n=(typeof pname!='undefined'&&pname)||(typeof SV!='undefined'&&SV.name)||'Gracz';return{id:'m'+Date.now().toString(36),name:'Moje pole',au:String(n).slice(0,14),hs:[newHole()],ts:Date.now()}}

/* ---------- budowa dołka do gry (jak mk(), ale bez obracania – współrzędne świata) ---------- */
function chaikin(P){let q=P;for(let k=0;k<3;k++){const n=[q[0]];for(let i=0;i<q.length-1;i++){const a=q[i],e=q[i+1];n.push([a[0]*.75+e[0]*.25,a[1]*.75+e[1]*.25],[a[0]*.25+e[0]*.75,a[1]*.25+e[1]*.75])}n.push(q[q.length-1]);q=n}return q}
function riverPts(r){const P=r.p,o=[];for(let i=1;i<P.length;i++){const a=P[i-1],e=P[i],l=Math.hypot(e[0]-a[0],e[1]-a[1]),n=Math.max(1,Math.ceil(l/5));for(let k=0;k<n;k++){const f=k/n;o.push([a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f])}}if(P.length)o.push(P[P.length-1]);return o}
function mkE(E){
 const q=chaikin((E.c?[E.t,E.c,E.b]:[E.t,E.b]).map(p=>[p[0],p[1]]));
 const cum=[0];for(let i=1;i<q.length;i++)cum.push(cum[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=cum[cum.length-1]||1;
 const at=u=>{let i=1;while(i<q.length-1&&cum[i]<u)i++;const a=q[i-1],e=q[i],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1,f=Math.min(1,Math.max(0,(u-cum[i-1])/l)),tx=(e[0]-a[0])/l,ty=(e[1]-a[1])/l;return[a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f,-ty,tx,tx,ty]};
 const nearest=pt=>{let bi=0,bd=1e9;for(let i=0;i<q.length;i++){const dd=(q[i][0]-pt[0])**2+(q[i][1]-pt[1])**2;if(dd<bd){bd=dd;bi=i}}return bi};
 const rel=(u,lt)=>{if(u<=L){const a=at(Math.max(0,u));return[a[0]+a[2]*lt,a[1]+a[3]*lt]}const a=at(L);return[a[0]+a[4]*(u-L)+a[2]*lt,a[1]+a[5]*(u-L)+a[3]*lt]};
 const lat=pt=>{const i=nearest(pt),j=Math.min(q.length-1,i+1),k=Math.max(0,i-1),tx=q[j][0]-q[k][0],ty=q[j][1]-q[k][1],l=Math.hypot(tx,ty)||1;return(pt[0]-q[i][0])*(-ty/l)+(pt[1]-q[i][1])*(tx/l)};
 const fw=E.fw||95,cwf=()=>fw,d=Math.max(40,Math.hypot(E.b[0]-E.t[0],E.b[1]-E.t[1]));
 const h={tee:[E.t[0],E.t[1]],b:[E.b[0],E.b[1]],par:E.par||3,trees:(E.tr||[]).map(t=>[t[0],t[1],t[2],t[3]]),water:[],path:q,pf:cum.map(v=>v/L),cwf,cw:fw,
  roads:(E.rd||[]).filter(r=>r.p&&r.p.length>1).map(r=>({pts:r.p.map(p=>[p[0],p[1]]),w:r.w||16})),mead:[],rivers:[],extra:[],deco:[],L,rel,lat,along:pt=>cum[nearest(pt)],M:E.sc||(E.m||70)/d,ed:1};
 for(const p of E.pd||[])h.water.push([p[0]-p[2],p[1]-p[3],p[2]*2,p[3]*2]);
 for(const r of E.rv||[]){const w=r.w||12;for(const p of riverPts(r))h.water.push([p[0]-w/2,p[1]-w/2,w,w])}
 if(!E.las)h.noF=()=>true;
 return h}
window.__mkE=mkE;

/* ---------- pole w grze ---------- */
let MYH=[],CUR=null;const DEMO=mkE(newHole());
const playMap=m=>{if(typeof SV!='undefined'&&!SV.brand){try{closeAll();showView('bag');toast('Najpierw wybierz darmową firmę dysków')}catch(e){}return}
 CUR=m;MYH=m.hs.map(mkE);closeAll();try{selLayout('moje')}catch(e){}try{document.activeElement.blur()}catch(e){}
 try{pname=pname||'Gracz';applyStyle();applyBrand()}catch(e){}holes=MYH;$('menu').style.display='none';playing=true;fitScreen();start()};
const _st=start;start=function(){if(layout=='moje'){if(!MYH.length){const a=ld();if(a[0]){CUR=a[0];MYH=a[0].hs.map(mkE)}}if(MYH.length)holes=MYH}return _st.apply(this,arguments)};
const _fi=finish;finish=function(){if(layout!='moje')return _fi.apply(this,arguments);try{if(SV.ghost){delete SV.ghost.moje;delete SV.ghost.moje_w}}catch(e){}const keep={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^dg_top/.test(k))keep[k]=localStorage.getItem(k)}}catch(e){}
 const r=_fi.apply(this,arguments);try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(/^dg_top/.test(k)&&!(k in keep))localStorage.removeItem(k)}for(const k in keep)localStorage.setItem(k,keep[k])}catch(e){}
 try{if(SV.ghost){delete SV.ghost.moje;delete SV.ghost.moje_w}persist()}catch(e){}
 try{showRankBits(false)}catch(e){}
 try{const E2=$('end');E2.querySelectorAll('*').forEach(n=>{if(n.childNodes.length==1&&n.firstChild.nodeType==3&&n.firstChild.nodeValue.indexOf('Złotów DiscGolfPark')>=0)n.firstChild.nodeValue=n.firstChild.nodeValue.replace('Złotów DiscGolfPark',CUR?CUR.name:'Moja mapka')});
  const er0=$('er');if(er0)er0.querySelectorAll('.erank').forEach(n=>{if(/Top 5|ducha|Duch/.test(n.textContent))n.remove()})}catch(e){}
 try{const er=$('er');if(er)er.insertAdjacentHTML('afterbegin','<div style="background:#1f4f6e;color:#bfe6ff;border-radius:10px;padding:6px 10px;margin:0 0 8px;font:800 12px system-ui">🛠 '+(CUR&&CUR.net?'Mapka gracza':'Twoja mapka')+' „'+esc(CUR?CUR.name:'')+'” – runda nie liczy się do rekordów</div>')}catch(e){}try{afterRound()}catch(e){console.warn('mapy',e)}return r};
try{const _so=sendOnline;sendOnline=function(){if(layout=='moje')return;return _so.apply(this,arguments)}}catch(e){}
const esc=s=>String(s==null?'':s).replace(/[<>&"'`]/g,'');
CARDS.push({k:'moje',n:'🛠 Moje mapki',d:'edytor · zrób własne pole',hl:()=>MYH.length?MYH:[DEMO],bp:'50% 50%'});
const thumb=()=>{try{const i=CARDS.findIndex(c=>c.k=='moje'),b=document.querySelector('#cards [data-ci="'+i+'"]');if(!b)return;const el=b.querySelector('.th');
 if(el&&el.dataset.ed!='1'){el.dataset.ed='1';el.style.filter='none';el.style.backgroundImage='radial-gradient(circle at 70% 30%,rgba(255,255,255,.18),rgba(0,0,0,0) 40%),repeating-linear-gradient(45deg,#4f8f3a 0 14px,#4a8836 14px 28px)';el.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))">🗺️</div>')}
 b.onclick=e=>{e.preventDefault();selLayout('moje');openMgr()}}catch(e){}};
const _rc=renderCards;renderCards=function(){const r=_rc.apply(this,arguments);thumb();return r};
document.addEventListener('pointerdown',e=>{try{if(layout=='moje'&&e.target.closest&&e.target.closest('#go')){e.stopPropagation();e.preventDefault();openMgr()}}catch(x){}},true);

/* ---------- styl ---------- */
const css=document.createElement('style');css.textContent=`
#emgr .tabs{display:flex;gap:6px;margin:6px 0 10px}#emgr .tabs button{flex:1;background:#1c3a28}#emgr .tabs button.on{background:#eaf6ec;color:#0c2414}
#emgr .sorts{display:flex;gap:6px;margin:0 0 10px;overflow-x:auto}#emgr .sorts button{flex:none;padding:7px 11px;font-size:13px;background:#1c3a28}#emgr .sorts button.on{background:#3fd16a;color:#0c2414}
#emgr .pb{background:#1f4f6e;color:#d7efff}#emgr .pb.on{background:#2f7a52;color:#e8fff0}#emgr .pb.dim{opacity:.6}
#emgr .mst{display:flex;gap:12px;flex-wrap:wrap;font:700 12px system-ui;margin:-4px 0 8px;color:#ffd977}#emgr .mst i{font-style:normal;opacity:.7}#emgr .mst span:nth-child(2){color:#bfe6ff}#emgr .mst span:nth-child(3){color:#cfe8d0}
#emgr .own{font-style:normal;font:800 10px system-ui;background:#3fd16a;color:#0c2414;border-radius:6px;padding:1px 5px;vertical-align:middle}
.mtop{list-style:none;margin:8px 0 0;padding:0}.mtop li{display:flex;justify-content:space-between;font:700 13px system-ui;padding:4px 8px;border-radius:8px;background:rgba(0,0,0,.18);margin:0 0 4px}.mtop b{color:#7dff9a}
.mtop0{font:700 12px system-ui;opacity:.75;margin:8px 0 0}.mtt{font:800 13px 'Baloo 2',system-ui;margin:8px 0 2px}
.mres{background:linear-gradient(160deg,#1f4f6e,#173b52);color:#e3f4ff;border-radius:12px;padding:9px 11px;margin:0 0 8px;text-align:left}.mres .mrh{font:900 16px 'Baloo 2',system-ui}.mres small{font:600 12px system-ui;opacity:.85}
.mrate{display:flex;align-items:center;gap:4px;margin:8px 0 0;font:800 13px system-ui;color:#ffd977}.mrate span{margin-right:4px}.mrate button{background:rgba(0,0,0,.25);border:0;border-radius:9px;color:#ffd977;font-size:22px;width:38px;height:38px;padding:0;cursor:pointer}.mrate button.hv{background:#ffd34d;color:#5a3b00}
#emgr,#edt{position:fixed;inset:0;z-index:9990;display:none;flex-direction:column;background:#10251a;color:#eaf6ec;font-family:'Baloo 2',system-ui,sans-serif;touch-action:none}
#emgr.on,#edt.on{display:flex}
#emgr{overflow:auto;touch-action:pan-y;padding:max(12px,env(safe-area-inset-top)) 14px 24px}
#emgr h1{font:900 26px 'Baloo 2',system-ui;margin:4px 0 2px;display:flex;align-items:center;gap:10px}
#emgr h1,#emgr .sub{padding-right:48px}#emgr .sub{opacity:.7;font:600 13px system-ui;margin-bottom:12px}
#emgr .mi{background:linear-gradient(160deg,#21452f,#183424);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:12px;margin:0 0 10px}
#emgr .mi b{font:800 18px 'Baloo 2',system-ui}#emgr .mi small{display:block;opacity:.7;font:600 12px system-ui;margin:2px 0 8px}
#emgr .row{display:flex;gap:8px;flex-wrap:wrap}
#emgr button,#edt button{font:800 14px 'Baloo 2',system-ui;border:0;border-radius:12px;padding:9px 13px;background:#2c5a3c;color:#eaf6ec;cursor:pointer;touch-action:manipulation}
#emgr button.g,#edt button.g{background:linear-gradient(135deg,#7dff9a,#3fd16a);color:#0c2414}
#emgr button.r{background:#5a2a24;color:#ffd0c8}
#emgr .x{position:absolute;right:14px;top:max(12px,env(safe-area-inset-top));font-size:18px!important;width:42px;height:42px;padding:0!important;border-radius:50%!important}
#emgr .new{width:100%;padding:14px!important;font-size:17px!important;margin:4px 0 14px}
#edt .etop{display:flex;align-items:center;gap:6px;padding:max(8px,env(safe-area-inset-top)) 8px 6px;background:#0c1d14}
#edt .etop .tt{flex:1;min-width:0;line-height:1.05}#edt .etop .tt b{display:block;font:800 16px 'Baloo 2',system-ui;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#edt .etop .tt small{font:700 12px system-ui;opacity:.75}
#edt .etop button{padding:7px 10px}
#edt .ecw{flex:1;position:relative;min-height:0;background:#0c1d14}
#ecv{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;flex:none!important;display:block!important;border-radius:0!important;box-shadow:none!important;transform:none!important;touch-action:none}
#edt .hint{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:rgba(0,0,0,.55);padding:4px 10px;border-radius:10px;font:700 12px system-ui;white-space:nowrap;pointer-events:none}
#edt .saved{position:absolute;right:8px;top:8px;background:rgba(0,0,0,.45);padding:3px 8px;border-radius:9px;font:700 11px system-ui;opacity:0;transition:opacity .3s;pointer-events:none}
#edt .ebar{background:#0c1d14;padding:6px 6px max(8px,env(safe-area-inset-bottom))}
#edt .tools{display:flex;gap:4px;justify-content:space-between}
#edt .tools button{flex:1;padding:6px 2px;display:flex;flex-direction:column;align-items:center;font-size:11px;line-height:1.1;background:#1c3a28;min-width:0}
#edt .tools button i{font-style:normal;font-size:21px;line-height:1.2}
#edt .tools button.on{background:#3fd16a;color:#0c2414}
#edt .opts{display:flex;gap:5px;overflow-x:auto;padding:6px 0;min-height:38px;align-items:center;scrollbar-width:none}
#edt .opts button{padding:6px 10px;font-size:13px;white-space:nowrap;background:#1c3a28;flex:none}
#edt .opts button.on{background:#eaf6ec;color:#0c2414}
#edt .opts .sep{width:1px;height:22px;background:rgba(255,255,255,.2);flex:none}
#edt .opts .lbl{font:700 12px system-ui;opacity:.75;flex:none;padding:0 2px}
#edt .acts{display:flex;gap:6px}#edt .acts button{flex:1;padding:10px 4px}
#esheet,#eprev{position:absolute;inset:0;background:rgba(5,14,9,.72);display:none;align-items:flex-end;z-index:5}
#esheet.on,#eprev.on{display:flex}
#esheet .p{background:#163021;width:100%;border-radius:18px 18px 0 0;padding:14px 14px max(16px,env(safe-area-inset-bottom));max-height:85%;overflow:auto;touch-action:pan-y}
#esheet h3{margin:0 0 8px;font:900 19px 'Baloo 2',system-ui}
#esheet .f{margin:0 0 12px}#esheet .f>span{display:block;font:700 12px system-ui;opacity:.75;margin-bottom:5px}
#esheet input[type=text]{width:100%;box-sizing:border-box;font:700 16px system-ui;padding:9px 11px;border-radius:11px;border:0;background:#0f2318;color:#fff}
#esheet input[type=range]{width:100%;accent-color:#3fd16a}
#esheet .seg{display:flex;gap:6px}#esheet .seg button{flex:1;background:#1f4430}#esheet .seg button.on{background:#eaf6ec;color:#0c2414}
#eprev{align-items:center;justify-content:center;flex-direction:column;gap:10px;background:rgba(5,14,9,.9)}
#eprev canvas{flex:none!important;max-width:94%!important;max-height:78%!important;width:auto!important;height:auto!important;border-radius:12px!important;box-shadow:0 10px 30px rgba(0,0,0,.5)!important;position:static!important;transform:none!important}
#eprev .msg{font:800 16px 'Baloo 2',system-ui}
`;document.head.appendChild(css);

/* ---------- ONLINE: mapki graczy (etap 2) ---------- */
const NET={mode:null,list:null,lt:0,sort:'new',top:{}};
const sig=m=>{const s=JSON.stringify([m.name,m.hs]);let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36)};
const uidN=()=>{try{return String(UID||localStorage.getItem('dg_uid')||'x')}catch(e){return 'x'}};
const nick=()=>{try{return String(pname||(SV&&SV.nick)||'Gracz').slice(0,14)}catch(e){return 'Gracz'}};
const perm=e=>/permission|insufficient/i.test(String(e&&(e.code||e.message)));
const INC=n=>firebase.firestore.FieldValue.increment(n);
const parOf=m=>m.hs.reduce((s,h)=>s+(h.par||3),0),lenOf=m=>m.hs.reduce((s,h)=>s+(h.m||0),0);
const dl=n=>n+' '+(n==1?'dołek':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'dołki':'dołków');
async function run(f){if(typeof DB=='undefined'||!DB)throw new Error('offline');
 if(NET.mode!='b'){try{const r=await f(DB.collection('mapy'),DB.collection('mapy_sc'),'a');NET.mode='a';return r}catch(e){if(!perm(e))throw e;NET.mode='b'}}
 return f(DB.collection('kariera'),DB.collection('kariera'),'b')}
const pubId=m=>('mp-'+uidN()+'-'+m.id).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,140);
async function netPublish(m){const id=pubId(m),now=Date.now(),doc={kind:'map',mid:id,name:String(m.name).slice(0,28),au:nick(),uid:uidN(),hs:JSON.stringify(m.hs),n:m.hs.length,par:parOf(m),len:lenOf(m),at:now,sg:sig(m)};
 await run(async cm=>{const r=cm.doc(id),g=await r.get(),o=g.exists?g.data():{};await r.set(Object.assign(doc,{pl:o.pl||0,rs:o.rs||0,rn:o.rn||0,c0:o.c0||now}))});NET.list=null;return id}
async function netUnpub(id){await run(cm=>cm.doc(id).delete());NET.list=null}
async function netList(force){if(!force&&NET.list&&Date.now()-NET.lt<60e3)return NET.list;
 const L=await run(async(cm,cs,md)=>{const q=await(md=='a'?cm.limit(400):cm.where('kind','==','map').limit(400)).get();return q.docs.map(d=>d.data()).filter(x=>x&&x.kind=='map'&&x.hs&&x.mid)});NET.list=L;NET.lt=Date.now();return L}
async function netTop(mid){const L=await run(async(cm,cs)=>{const q=await cs.where('map','==',mid).limit(400).get();return q.docs.map(d=>d.data()).filter(x=>x&&x.kind=='msc')});
 const best={};for(const x of L){const k=String(x.n||'?');if(!best[k]||x.s<best[k].s||(x.s==best[k].s&&x.at<best[k].at))best[k]=x}return Object.values(best).sort((a,b)=>a.s-b.s||a.at-b.at).slice(0,5)}
async function netScore(mid,s,t){await run(async(cm,cs)=>{await cs.doc(('ms-'+mid+'-'+uidN()+'-'+Date.now().toString(36)).slice(0,300)).set({kind:'msc',map:mid,n:nick(),uid:uidN(),s,t,at:Date.now()});try{await cm.doc(mid).update({pl:INC(1)})}catch(e){}})}
const RATED=()=>{try{return JSON.parse(localStorage.getItem('dg_mrated')||'{}')}catch(e){return{}}};
async function netRate(mid,v){const R=RATED();if(R[mid])return false;await run(cm=>cm.doc(mid).update({rs:INC(v),rn:INC(1)}));R[mid]=v;try{localStorage.setItem('dg_mrated',JSON.stringify(R))}catch(e){}NET.list=null;return true}
const avg=x=>x.rn?x.rs/x.rn:0,bay=x=>((x.rs||0)+3*3)/((x.rn||0)+3);
const fromNet=x=>{let hs=[];try{hs=JSON.parse(x.hs)}catch(e){}return{id:'net-'+x.mid,name:x.name,au:x.au,hs,pub:x.mid,net:1,own:x.uid==uidN()}};
const fS=s=>s==0?'E':(s>0?'+':'')+s;
const topHtml=T=>T.length?'<ol class="mtop">'+T.map((x,i)=>'<li><span>'+['🥇','🥈','🥉','4.','5.'][i]+' '+esc(x.n)+'</span><b>'+fS(x.s)+'</b></li>').join('')+'</ol>':'<div class="mtop0">Brak wyników. Bądź pierwszy!</div>';

/* ---------- lista mapek ---------- */
const mg=document.createElement('div');mg.id='emgr';document.body.appendChild(mg);
let TAB='my';
function closeAll(){mg.classList.remove('on');ed.classList.remove('on')}
function pubBtn(m,i){const s=sig(m);if(m.pub&&m.psg==s)return '<button class="pb on" data-a="pub" data-i="'+i+'">🌍 Udostępniona ✓</button>';if(m.pub)return '<button class="pb" data-a="pub" data-i="'+i+'">🌍 Zaktualizuj</button>';return '<button class="pb'+(m.ok==s?'':' dim')+'" data-a="pub" data-i="'+i+'">🌍 Udostępnij</button>'}
function openMgr(tab){if(tab)TAB=tab;const A=ld();ed.classList.remove('on');
 let h='<button class="x" data-a="x">✕</button><h1>🗺️ Mapki</h1><div class="tabs"><button data-tab="my" class="'+(TAB=='my'?'on':'')+'">🗂 Moje</button><button data-tab="net" class="'+(TAB=='net'?'on':'')+'">🌍 Mapki graczy</button></div>';
 if(TAB=='my'){h+='<div class="sub">Zbuduj własne pole: tee, kosz, drzewa, droga, rzeka i staw. Żeby udostępnić mapkę innym, najpierw zagraj ją całą do końca.</div><button class="g new" data-a="new">＋ Nowa mapka</button>'+
  (A.length?A.map((m,i)=>'<div class="mi"><b>'+esc(m.name)+'</b><small>'+dl(m.hs.length)+' · par '+parOf(m)+' · '+lenOf(m)+' m · autor: '+esc(m.au)+(m.ok==sig(m)?' · ✅ przetestowana':'')+'</small><div class="row"><button class="g" data-a="play" data-i="'+i+'">▶ Zagraj</button><button data-a="edit" data-i="'+i+'">✏️ Edytuj</button>'+pubBtn(m,i)+'<button data-a="dup" data-i="'+i+'">⧉</button><button class="r" data-a="del" data-i="'+i+'">🗑</button></div></div>').join(''):'<div class="sub" style="text-align:center;margin-top:30px">Nie masz jeszcze żadnej mapki.</div>')}
 else{h+='<div class="sub">Mapki zbudowane przez innych graczy. Zagraj, oceń gwiazdkami i powalcz o Top 5 każdej mapki.</div><div class="sorts">'+[['new','🆕 Nowe'],['best','⭐ Najlepsze'],['pop','🔥 Popularne']].map(s=>'<button data-sort="'+s[0]+'" class="'+(NET.sort==s[0]?'on':'')+'">'+s[1]+'</button>').join('')+'</div><div id="mnet"><div class="sub" style="text-align:center;margin-top:24px">Wczytuję mapki…</div></div>';
  setTimeout(renderNet,0)}
 mg.innerHTML=h;mg.classList.add('on')}
async function renderNet(force){const el=mg.querySelector('#mnet');if(!el)return;let L;
 try{L=(await netList(force)).slice()}catch(e){el.innerHTML='<div class="sub" style="text-align:center;margin-top:24px">'+(String(e.message)=='offline'?'Brak połączenia z serwerem. Spróbuj za chwilę.':'Nie udało się wczytać mapek.')+'</div><button class="new" data-a="reload">↻ Spróbuj jeszcze raz</button>';return}
 if(!mg.querySelector('#mnet'))return;
 if(NET.sort=='best')L.sort((a,b)=>bay(b)-bay(a)||(b.rn||0)-(a.rn||0));else if(NET.sort=='pop')L.sort((a,b)=>(b.pl||0)-(a.pl||0)||b.at-a.at);else L.sort((a,b)=>(b.c0||b.at)-(a.c0||a.at));
 NET.view=L;const R=RATED(),me=uidN();
 el.innerHTML=L.length?L.slice(0,100).map((x,i)=>'<div class="mi"><b>'+esc(x.name)+(x.uid==me?' <em class="own">TWOJA</em>':'')+'</b><small>'+esc(x.au)+' · '+dl(x.n||0)+' · par '+(x.par||0)+' · '+(x.len||0)+' m</small><div class="mst"><span>'+(x.rn?'★ '+avg(x).toFixed(1)+' <i>('+x.rn+')</i>':'★ brak ocen')+'</span><span>▶ '+(x.pl||0)+' zagrań</span>'+(R[x.mid]?'<span>Twoja ocena: '+'★'.repeat(R[x.mid])+'</span>':'')+'</div><div class="row"><button class="g" data-a="nplay" data-i="'+i+'">▶ Zagraj</button><button data-a="ntop" data-i="'+i+'">🏆 Top 5</button><button data-a="ncopy" data-i="'+i+'">⧉ Do moich</button></div><div class="mtw" id="mt'+i+'"></div></div>').join(''):'<div class="sub" style="text-align:center;margin-top:24px">Nikt jeszcze nie udostępnił mapki. Zrób swoją i bądź pierwszy!</div>'}
mg.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab){openMgr(b.dataset.tab);return}if(b.dataset.sort){NET.sort=b.dataset.sort;openMgr('net');return}
 const a=b.dataset.a,i=+b.dataset.i,A=ld(),T=m=>{try{toast(m)}catch(x){}};
 if(a=='x')closeAll();
 else if(a=='reload')renderNet(true);
 else if(a=='new'){const m=newMap();A.unshift(m);sv(A);openEd(m.id)}
 else if(a=='edit')openEd(A[i].id);
 else if(a=='play')playMap(A[i]);
 else if(a=='dup'){const m=JSON.parse(JSON.stringify(A[i]));m.id='m'+Date.now().toString(36);m.name=(m.name+' (kopia)').slice(0,28);delete m.pub;delete m.psg;A.splice(i+1,0,m);sv(A);openMgr()}
 else if(a=='del'){if(b.dataset.ok!='1'){b.dataset.ok='1';b.textContent='Na pewno?';setTimeout(()=>{b.dataset.ok='';b.textContent='🗑'},2500);return}const m=A[i];A.splice(i,1);sv(A);if(m&&m.pub)netUnpub(m.pub).catch(()=>{});openMgr()}
 else if(a=='pub'){const m=A[i],s=sig(m);
  if(m.pub&&m.psg==s){if(b.dataset.ok!='1'){b.dataset.ok='1';b.textContent='Usunąć z sieci?';setTimeout(()=>{if(b.isConnected){b.dataset.ok='';b.textContent='🌍 Udostępniona ✓'}},2500);return}
   b.disabled=true;try{await netUnpub(m.pub);delete m.pub;delete m.psg;sv(A);T('Mapka usunięta z Mapek graczy')}catch(x){T('Nie udało się – sprawdź internet')}openMgr();return}
  if(m.ok!=s){T('Najpierw zagraj całą mapkę do końca – wtedy możesz ją udostępnić');return}
  if(m.hs.length<1)return;b.disabled=true;b.textContent='Wysyłam…';
  try{const id=await netPublish(m);m.pub=id;m.psg=s;sv(A);T('🌍 Mapka udostępniona! Inni gracze widzą ją w Mapkach graczy')}catch(x){T(String(x.message)=='offline'?'Brak połączenia z serwerem':'Nie udało się udostępnić – spróbuj za chwilę')}openMgr()}
 else if(a=='nplay'){const x=NET.view&&NET.view[i];if(x)playMap(fromNet(x))}
 else if(a=='ncopy'){const x=NET.view&&NET.view[i];if(!x)return;const m=fromNet(x);const c={id:'m'+Date.now().toString(36),name:(x.name+' (od '+x.au+')').slice(0,28),au:nick(),hs:m.hs,ts:Date.now()};A.unshift(c);sv(A);T('Skopiowano do Twoich mapek – możesz ją przerobić')}
 else if(a=='ntop'){const x=NET.view&&NET.view[i],w=mg.querySelector('#mt'+i);if(!x||!w)return;if(w.innerHTML){w.innerHTML='';return}w.innerHTML='<div class="mtop0">Wczytuję…</div>';try{w.innerHTML=topHtml(await netTop(x.mid))}catch(z){w.innerHTML='<div class="mtop0">Nie udało się wczytać</div>'}}});

/* ---------- po rundzie: test mapki, wynik online, ocena, Top 5 ---------- */
function afterRound(){const m=CUR;if(!m)return;const full=scores.length>=holes.length&&holes.length>0;let mid=null,tested=false;
 if(!m.net){const A=ld(),k=A.find(x=>x.id==m.id);if(k&&full){const s=sig(k);if(k.ok!=s){k.ok=s;sv(A);tested=true}if(k.pub&&k.psg==s)mid=k.pub}}else mid=full?m.pub:null;
 const er=$('er');if(!er)return;const box=document.createElement('div');box.className='mres';
 if(tested&&!mid)box.innerHTML='<div class="mrh">✅ Mapka przetestowana!</div><small>Teraz możesz ją udostępnić innym: Moje mapki → 🌍 Udostępnij.</small>';
 if(mid){try{er.querySelectorAll('div').forEach(d=>{if(/runda nie liczy się do rekordów/.test(d.textContent)&&!d.children.length)d.remove()})}catch(e){}const t=scores.reduce((a,b)=>a+b,0),s=total;const own=!m.net||m.own,R=RATED();
  box.innerHTML='<div class="mrh">🌍 '+esc(m.name)+'</div><small>Mapka gracza '+esc(m.au)+' · wynik idzie do Top 5 tej mapki</small>'+
   (!own&&!R[mid]?'<div class="mrate"><span>Oceń mapkę:</span>'+[1,2,3,4,5].map(v=>'<button data-r="'+v+'">★</button>').join('')+'</div>':'')+'<div class="mtw"><div class="mtop0">Wysyłam wynik…</div></div>';
  try{if(!own){/* 08.12: monety za rundę na cudzej mapce – raz dziennie na mapkę */const day=new Date().toISOString().slice(0,10),MC=JSON.parse(localStorage.getItem('dg_mcoin')||'{}');if(MC[mid]!==day){const N=Math.min(30,holes.length*3);MC[mid]=day;localStorage.setItem('dg_mcoin',JSON.stringify(MC));SV.coins=(SV.coins||0)+N;SV.coinsTotal=(SV.coinsTotal||0)+N;try{persist();upd()}catch(e){}box.insertAdjacentHTML('beforeend','<div class="mcoin" style="margin-top:6px;font:800 13px system-ui;color:#ffd35a">🪙 +'+N+' monet za rundę na mapce gracza</div>')}else box.insertAdjacentHTML('beforeend','<div style="margin-top:6px;font:600 11px system-ui;opacity:.7">🪙 Monety za tę mapkę już dziś odebrane – wróć jutro</div>')}}catch(e){}
  netScore(mid,s,t).catch(()=>{}).then(()=>netTop(mid)).then(T=>{const w=box.querySelector('.mtw');if(w)w.innerHTML='<div class="mtt">🏆 Top 5 mapki</div>'+topHtml(T)}).catch(()=>{const w=box.querySelector('.mtw');if(w)w.innerHTML='<div class="mtop0">Brak połączenia – wynik nie został wysłany</div>'});
  box.addEventListener('click',async e=>{const b=e.target.closest('[data-r]');if(!b)return;const v=+b.dataset.r,r=box.querySelector('.mrate');r.innerHTML='<span>Dziękujemy!</span>'+'★'.repeat(v);try{await netRate(mid,v)}catch(x){r.innerHTML='<span>Nie udało się zapisać oceny</span>'}});
  box.addEventListener('pointerover',e=>{const b=e.target.closest('[data-r]');if(!b)return;box.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('hv',+x.dataset.r<=+b.dataset.r))})}
 if(box.innerHTML)er.insertBefore(box,er.firstChild)}

/* ---------- edytor ---------- */
const ed=document.createElement('div');ed.id='edt';document.body.appendChild(ed);
ed.innerHTML='<div class="etop"><button data-a="back">←</button><div class="tt"><b id="eNm"></b><small id="eIn"></small></div><button data-a="prev">◀</button><button data-a="next">▶</button></div>'+
 '<div class="ecw"><canvas id="ecv"></canvas><div class="hint" id="eHint"></div><div class="saved" id="eSv">✓ zapisane</div>'+
 '<div id="esheet"><div class="p"></div></div><div id="eprev"><div class="msg"></div><canvas></canvas><button class="g" data-a="pclose">Wróć do edycji</button></div></div>'+
 '<div class="ebar"><div class="tools">'+[['move','✋','Przesuń'],['tree','🌳','Drzewo'],['road','🛣️','Droga'],['river','🌊','Rzeka'],['pond','💧','Staw'],['erase','🧽','Gumka'],['undo','↶','Cofnij']].map(t=>'<button data-t="'+t[0]+'"><i>'+t[1]+'</i>'+t[2]+'</button>').join('')+
 '</div><div class="opts" id="eOp"></div><div class="acts"><button data-a="set">⚙️ Dołek</button><button data-a="prevw">👁 Podgląd</button><button class="g" data-a="play">▶ Zagraj</button></div></div>';
const cv=ed.querySelector('#ecv'),g=cv.getContext('2d'),sh=ed.querySelector('#esheet'),pv=ed.querySelector('#eprev');
let MAP=null,HI=0,TOOL='move',SP=0,SZ=1,RW=16,VW=12,UND=[],S={s:1,ox:0,oy:0,dpr:1};
const HOLE=()=>MAP.hs[HI];
const HINT={move:'Przeciągnij tee, kosz, drzewo albo staw',tree:'Stuknij, żeby posadzić drzewo',road:'Rysuj palcem drogę',river:'Rysuj palcem rzekę',pond:'Przeciągnij, żeby zrobić staw',erase:'Stuknij rzecz, żeby ją usunąć'};
function openEd(id){const A=ld();MAP=A.find(m=>m.id==id);if(!MAP)return;HI=0;UND=[];mg.classList.remove('on');ed.classList.add('on');info();setTool('move');requestAnimationFrame(()=>{fit();draw()})}
let svT=0;function saveMap(){clearTimeout(svT);svT=setTimeout(()=>{const A=ld(),i=A.findIndex(m=>m.id==MAP.id);MAP.ts=Date.now();if(i>=0)A[i]=MAP;else A.unshift(MAP);if(sv(A)){const e=ed.querySelector('#eSv');e.style.opacity=1;setTimeout(()=>e.style.opacity=0,900)}},250)}
function snap(){UND.push(JSON.stringify(HOLE()));if(UND.length>40)UND.shift()}
function changed(){saveMap();info();draw()}
function info(){const E=HOLE();syncLen(E);ed.querySelector('#eNm').textContent=MAP.name;ed.querySelector('#eIn').textContent='Dołek '+(HI+1)+'/'+MAP.hs.length+' · '+E.m+' m · par '+E.par}
function setTool(t){if(t=='undo'){if(UND.length){MAP.hs[HI]=JSON.parse(UND.pop());changed()}else try{toast('Nie ma czego cofnąć')}catch(e){}return}
 TOOL=t;ed.querySelectorAll('.tools button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));ed.querySelector('#eHint').textContent=HINT[t]||'';opts();draw()}
function opts(){const o=ed.querySelector('#eOp');let h='';
 if(TOOL=='tree')h=SPEC.map((s,i)=>'<button data-sp="'+i+'" class="'+(SP==i?'on':'')+'">'+s[0]+'</button>').join('')+'<span class="sep"></span>'+SIZE.map((s,i)=>'<button data-sz="'+i+'" class="'+(SZ==i?'on':'')+'">'+s[0]+'</button>').join('');
 else if(TOOL=='road')h='<span class="lbl">Szerokość</span>'+[['Ścieżka',9],['Droga',16],['Szosa',24]].map(s=>'<button data-rw="'+s[1]+'" class="'+(RW==s[1]?'on':'')+'">'+s[0]+'</button>').join('');
 else if(TOOL=='river')h='<span class="lbl">Szerokość</span>'+[['Strumyk',8],['Rzeczka',12],['Rzeka',20]].map(s=>'<button data-vw="'+s[1]+'" class="'+(VW==s[1]?'on':'')+'">'+s[0]+'</button>').join('');
 else h='<span class="lbl">'+(TOOL=='move'?'Biały punkt na torze = zakręt (włącz w ⚙️ Dołek)':TOOL=='erase'?'Usuwa drzewa, drogi, rzeki i stawy':'Staw: przeciągnij od środka na bok')+'</span>';
 o.innerHTML=h}
ed.querySelector('#eOp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sp!=null)SP=+b.dataset.sp;if(b.dataset.sz!=null)SZ=+b.dataset.sz;if(b.dataset.rw!=null)RW=+b.dataset.rw;if(b.dataset.vw!=null)VW=+b.dataset.vw;opts()});
ed.querySelector('.tools').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setTool(b.dataset.t)});
ed.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;
 if(a=='back'){saveMap();openMgr()}
 else if(a=='prev'){if(HI>0){HI--;UND=[];info();draw()}}
 else if(a=='next'){if(HI<MAP.hs.length-1){HI++;UND=[];info();draw()}else sheet()}
 else if(a=='set')sheet();
 else if(a=='prevw')preview();
 else if(a=='pclose')pv.classList.remove('on');
 else if(a=='play'){clearTimeout(svT);const A=ld(),i=A.findIndex(m=>m.id==MAP.id);if(i>=0)A[i]=MAP;sv(A);playMap(MAP)}});

/* ---------- ustawienia dołka ---------- */
function sheet(){const E=HOLE(),p=sh.querySelector('.p');
 p.innerHTML='<h3>⚙️ Dołek '+(HI+1)+'</h3>'+
 '<div class="f"><span>Nazwa pola</span><input type="text" id="sNm" maxlength="28" value="'+esc(MAP.name)+'"></div>'+
 '<div class="f"><span>Długość dołka: <b>'+syncLen(E)+' m</b> – zmienisz ją, przesuwając tee albo kosz</span></div>'+
 '<div class="f"><span>Skala mapy (dłuższe dołki = mniejsze drzewa i rzuty na ekranie)</span><div class="seg">'+SCS.map(x=>'<button data-sc="'+x[1]+'" class="'+(E.sc==x[1]?'on':'')+'">'+x[0]+'<br><small style="font:600 11px system-ui;opacity:.75">'+x[2]+'</small></button>').join('')+'</div></div>'+
 '<div class="f"><span>Par</span><div class="seg">'+[3,4,5].map(v=>'<button data-par="'+v+'" class="'+(E.par==v?'on':'')+'">'+v+'</button>').join('')+'</div></div>'+
 '<div class="f"><span>Fairway</span><div class="seg">'+FWS.map(s=>'<button data-fw="'+s[1]+'" class="'+(E.fw==s[1]?'on':'')+'">'+s[0]+'</button>').join('')+'</div></div>'+
 '<div class="f"><span>Las dookoła</span><div class="seg"><button data-las="1" class="'+(E.las?'on':'')+'">🌲 Tak</button><button data-las="0" class="'+(!E.las?'on':'')+'">🌾 Polana</button></div></div>'+
 '<div class="f"><span>Zakręt toru</span><div class="seg"><button data-bend="0" class="'+(!E.c?'on':'')+'">Prosto</button><button data-bend="1" class="'+(E.c?'on':'')+'">Z zakrętem</button></div></div>'+
 '<div class="f"><span>Dołki ('+MAP.hs.length+'/18)</span><div class="seg"><button data-h="add">＋ Nowy dołek</button><button data-h="copy">⧉ Kopiuj ten</button><button data-h="del" style="background:#5a2a24;color:#ffd0c8">🗑 Usuń</button></div></div>'+
 '<button class="g" data-h="ok" style="width:100%;padding:12px;font-size:16px">Gotowe</button>';
 sh.classList.add('on');
 p.querySelector('#sNm').oninput=e=>{MAP.name=e.target.value.slice(0,28)||'Moje pole';saveMap();info()};
}
sh.addEventListener('click',e=>{if(e.target===sh){sh.classList.remove('on');return}const b=e.target.closest('button');if(!b)return;const E=HOLE(),d=b.dataset;
 if(d.sc){snap();E.sc=+d.sc}
 else if(d.par){snap();E.par=+d.par}
 else if(d.fw){snap();E.fw=+d.fw}
 else if(d.las!=null){snap();E.las=+d.las}
 else if(d.bend!=null){snap();if(d.bend=='1'){const mx=(E.t[0]+E.b[0])/2,my=(E.t[1]+E.b[1])/2;E.c=[cl(R0(mx+(mx>WW/2?-70:70)),20,WW-20),R0(my)]}else E.c=null}
 else if(d.h=='add'||d.h=='copy'){if(MAP.hs.length>=18){try{toast('Najwięcej 18 dołków')}catch(x){}return}const n=d.h=='copy'?JSON.parse(JSON.stringify(E)):newHole();MAP.hs.splice(HI+1,0,n);HI++;UND=[]}
 else if(d.h=='del'){if(MAP.hs.length<2){try{toast('Pole musi mieć choć 1 dołek')}catch(x){}return}if(b.dataset.ok!='1'){b.dataset.ok='1';b.textContent='Na pewno?';return}MAP.hs.splice(HI,1);HI=Math.min(HI,MAP.hs.length-1);UND=[]}
 else if(d.h=='ok'){sh.classList.remove('on');changed();return}
 changed();sheet()});

/* ---------- podgląd w grafice gry ---------- */
function preview(){const m=pv.querySelector('.msg'),c=pv.querySelector('canvas');m.textContent='Rysuję podgląd…';c.width=1;c.height=1;pv.classList.add('on');
 setTimeout(()=>{try{const h=mkE(HOLE()),s0=season;season=season=='winter'?'winter':'summer';const bg=build3(h,season=='winter');season=s0;c.width=bg.width;c.height=bg.height;const x=c.getContext('2d');x.drawImage(bg,0,0);
  const k=bg.width/WW;x.save();x.scale(k,k);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(h.b[0]+2,h.b[1]+3,7,3,0,0,7);x.fill();x.strokeStyle='#d9dde0';x.lineWidth=2;x.beginPath();x.ellipse(h.b[0],h.b[1],6,3,0,0,7);x.stroke();x.fillStyle='#ffd34d';x.fillRect(h.b[0]-.8,h.b[1]-14,1.6,14);x.beginPath();x.ellipse(h.b[0],h.b[1]-14,5.5,2.4,0,0,7);x.strokeStyle='#ffd34d';x.stroke();x.restore();
  m.textContent='Tak będzie wyglądał dołek '+(HI+1)}catch(e){m.textContent='Nie udało się narysować: '+e.message}},60)}

/* ---------- rysowanie schematu ---------- */
let TILE=null;function tile(){if(TILE)return TILE;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#4f8f3a';x.fillRect(0,0,64,64);for(let i=0;i<220;i++){x.fillStyle='rgba('+(Math.random()<.5?'255,255,200':'0,40,0')+','+(Math.random()*.08)+')';x.fillRect(Math.random()*64,Math.random()*64,1+Math.random()*2,1+Math.random()*3)}TILE=c;return c}
let FT=null;function ftile(){if(FT)return FT;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#244a24';x.fillRect(0,0,96,96);for(let i=0;i<46;i++){const px=Math.random()*96,py=Math.random()*96,r=7+Math.random()*7;for(const[dx,dy]of[[0,0],[96,0],[-96,0],[0,96],[0,-96]]){x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(px+dx+2,py+dy+3,r,0,7);x.fill();x.fillStyle=Math.random()<.5?'#2f5f2c':'#356a30';x.beginPath();x.arc(px+dx,py+dy,r,0,7);x.fill();x.fillStyle='rgba(255,255,200,.08)';x.beginPath();x.arc(px+dx-r*.3,py+dy-r*.3,r*.5,0,7);x.fill()}}FT=c;return c}
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2.5,window.devicePixelRatio||1);cv.width=Math.max(1,r.width*d|0);cv.height=Math.max(1,r.height*d|0);const s=Math.min(r.width/WW,r.height/HH);S={s,ox:(r.width-WW*s)/2,oy:(r.height-HH*s)/2,dpr:d}}
window.addEventListener('resize',()=>{if(ed.classList.contains('on')){fit();draw()}});
function line(P){g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))}
function drawTree(t,sel){const[x,y,r0,ty]=t,r=r0*1.25,sp=SPEC.find(s=>s[1]==ty)||SPEC[0];g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x+r*.25,y+r*.3,r,r*.85,0,0,7);g.fill();
 if(ty==1||ty==3){g.fillStyle=sp[2];g.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rr=i%2?r*.72:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill();g.fillStyle=sp[3];g.beginPath();for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.3,rr=i%2?r*.38:r*.58;g.lineTo(x-r*.12+Math.cos(a)*rr,y-r*.12+Math.sin(a)*rr)}g.closePath();g.fill()}
 else{g.fillStyle=sp[2];for(const[dx,dy,k]of[[-.35,.1,.62],[.35,.12,.6],[0,-.3,.62],[0,.05,.75]]){g.beginPath();g.arc(x+dx*r,y+dy*r,r*k,0,7);g.fill()}g.fillStyle=sp[3];g.beginPath();g.arc(x-r*.22,y-r*.25,r*.42,0,7);g.fill();if(ty==2){g.fillStyle='#f2f0e6';g.fillRect(x-1,y-1,2,4)}}
 if(sel){g.strokeStyle='#fff';g.lineWidth=1.5;g.setLineDash([3,3]);g.beginPath();g.arc(x,y,r+3,0,7);g.stroke();g.setLineDash([])}}
let DRAG=null,LIVE=null;
function draw(){if(!MAP||!ed.classList.contains('on'))return;try{info()}catch(e){}const E=HOLE(),d=S.dpr,s=S.s;g.setTransform(d,0,0,d,0,0);g.fillStyle='#0c1d14';g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(d*s,0,0,d*s,d*S.ox,d*S.oy);g.save();g.beginPath();g.rect(0,0,WW,HH);g.clip();
 const path=chaikin((E.c?[E.t,E.c,E.b]:[E.t,E.b]).map(p=>[p[0],p[1]]));
 g.fillStyle=g.createPattern(E.las?ftile():tile(),'repeat');g.fillRect(0,0,WW,HH);
 g.lineCap=g.lineJoin='round';
 if(E.las){g.strokeStyle=g.fillStyle=g.createPattern(tile(),'repeat');g.lineWidth=E.fw+60;line(path);g.stroke();g.beginPath();g.arc(E.t[0],E.t[1],44,0,7);g.fill();g.beginPath();g.arc(E.b[0],E.b[1],46,0,7);g.fill()}
 g.strokeStyle='rgba(150,210,110,.38)';g.lineWidth=E.fw;line(path);g.stroke();
 for(const r of E.rv.concat(LIVE&&LIVE.k=='rv'?[LIVE]:[])){if(r.p.length<2)continue;g.strokeStyle='#2c6b8f';g.lineWidth=(r.w||12)+4;line(r.p);g.stroke();g.strokeStyle='#4aa3cf';g.lineWidth=r.w||12;line(r.p);g.stroke();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.2;line(r.p);g.stroke()}
 for(const p of E.pd.concat(LIVE&&LIVE.k=='pd'?[LIVE.e]:[])){g.fillStyle='#2c6b8f';g.beginPath();g.ellipse(p[0],p[1],p[2]+3,p[3]+3,0,0,7);g.fill();g.fillStyle='#4aa3cf';g.beginPath();g.ellipse(p[0],p[1],p[2],p[3],0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(p[0]-p[2]*.25,p[1]-p[3]*.3,p[2]*.4,p[3]*.25,0,0,7);g.fill()}
 for(const r of E.rd.concat(LIVE&&LIVE.k=='rd'?[LIVE]:[])){if(r.p.length<2)continue;g.strokeStyle='#6e5a40';g.lineWidth=(r.w||16)+3;line(r.p);g.stroke();g.strokeStyle='#b89c74';g.lineWidth=r.w||16;line(r.p);g.stroke();g.strokeStyle='rgba(255,240,210,.25)';g.lineWidth=(r.w||16)*.35;line(r.p);g.stroke()}
 const a=Math.atan2(path[1][1]-E.t[1],path[1][0]-E.t[0])+Math.PI/2;g.save();g.translate(E.t[0],E.t[1]);g.rotate(a);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-8,-13,18,28);g.fillStyle='#b9b0a0';g.fillRect(-9,-15,18,28);g.strokeStyle='#6d6458';g.lineWidth=1.2;g.strokeRect(-9,-15,18,28);g.restore();
 for(const t of E.tr)drawTree(t,DRAG&&DRAG.o===t);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(E.b[0]+3,E.b[1]+4,9,4,0,0,7);g.fill();g.strokeStyle='#e6e8ea';g.lineWidth=2.2;g.beginPath();g.ellipse(E.b[0],E.b[1],8,4,0,0,7);g.stroke();g.fillStyle='#cfd3d6';g.fillRect(E.b[0]-1,E.b[1]-16,2,16);g.strokeStyle='#ffd34d';g.beginPath();g.ellipse(E.b[0],E.b[1]-16,7,3,0,0,7);g.stroke();
 if(TOOL=='move'){for(const[p,c]of[[E.t,'#7dff9a'],[E.b,'#ffd34d']]){g.strokeStyle=c;g.lineWidth=1.5;g.setLineDash([4,3]);g.beginPath();g.arc(p[0],p[1],20,0,7);g.stroke();g.setLineDash([])}
  if(E.c){g.fillStyle='#fff';g.strokeStyle='#0c1d14';g.lineWidth=2;g.beginPath();g.arc(E.c[0],E.c[1],7,0,7);g.fill();g.stroke()}}
 const mx=(E.t[0]+E.b[0])/2,my=(E.t[1]+E.b[1])/2;g.font='800 12px system-ui';g.textAlign='center';g.fillStyle='rgba(0,0,0,.5)';const tx=E.m+' m · par '+E.par,tw=g.measureText(tx).width+12;g.fillRect((E.c?E.c[0]:mx)-tw/2,(E.c?E.c[1]+12:my)-9,tw,18);g.fillStyle='#fff';g.fillText(tx,E.c?E.c[0]:mx,(E.c?E.c[1]+12:my)+4);
 g.restore()}

/* ---------- dotyk ---------- */
const W2=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-S.ox)/S.s,(e.clientY-r.top-S.oy)/S.s]};
const inW=p=>[cl(R0(p[0]),6,WW-6),cl(R0(p[1]),6,HH-6)];
const dSeg=(p,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1],l2=vx*vx+vy*vy||1,f=cl(((p[0]-a[0])*vx+(p[1]-a[1])*vy)/l2,0,1);return Math.hypot(p[0]-a[0]-vx*f,p[1]-a[1]-vy*f)};
function pick(p,all){const E=HOLE(),tol=16/Math.max(.6,S.s)+4;let best=null,bd=1e9;const c=(o,d,k)=>{if(d<bd){bd=d;best={o,k}}};
 if(!all){if(Math.hypot(p[0]-E.b[0],p[1]-E.b[1])<tol+6)c(E.b,Math.hypot(p[0]-E.b[0],p[1]-E.b[1])-6,'b');if(Math.hypot(p[0]-E.t[0],p[1]-E.t[1])<tol+8)c(E.t,Math.hypot(p[0]-E.t[0],p[1]-E.t[1])-6,'t');if(E.c&&Math.hypot(p[0]-E.c[0],p[1]-E.c[1])<tol)c(E.c,Math.hypot(p[0]-E.c[0],p[1]-E.c[1])-8,'c')}
 for(const t of E.tr){const d=Math.hypot(p[0]-t[0],p[1]-t[1]);if(d<t[2]+tol*.4)c(t,d-t[2]*.5,'tr')}
 for(const q of E.pd){const v=((p[0]-q[0])/q[2])**2+((p[1]-q[1])/q[3])**2;if(v<1.3)c(q,Math.sqrt(v)*q[2]*.5,'pd')}
 if(all){for(const r of E.rd)for(let i=1;i<r.p.length;i++){const d=dSeg(p,r.p[i-1],r.p[i]);if(d<(r.w||16)/2+tol*.5)c(r,d+4,'rd')}for(const r of E.rv)for(let i=1;i<r.p.length;i++){const d=dSeg(p,r.p[i-1],r.p[i]);if(d<(r.w||12)/2+tol*.5)c(r,d+4,'rv')}}
 return best}
cv.addEventListener('pointerdown',e=>{if(!MAP)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=W2(e),E=HOLE();
 if(TOOL=='move'){const k=pick(p);if(k){snap();DRAG={o:k.o,k:k.k,dx:k.o[0]-p[0],dy:k.o[1]-p[1],mv:0}}}
 else if(TOOL=='tree'){const k=pick(p);if(k&&k.k=='tr'){snap();DRAG={o:k.o,k:'tr',dx:k.o[0]-p[0],dy:k.o[1]-p[1],mv:0};return}
  const q=inW(p);if(Math.hypot(q[0]-E.t[0],q[1]-E.t[1])<22||Math.hypot(q[0]-E.b[0],q[1]-E.b[1])<16){try{toast('Za blisko tee albo kosza')}catch(x){}return}
  if(E.tr.length>=140){try{toast('Najwięcej 140 drzew na dołek')}catch(x){}return}snap();const t=[q[0],q[1],SIZE[SZ][1],SPEC[SP][1]];E.tr.push(t);DRAG={o:t,k:'tr',dx:0,dy:0,mv:0,nw:1};draw()}
 else if(TOOL=='road'||TOOL=='river'){LIVE={k:TOOL=='road'?'rd':'rv',p:[inW(p)],w:TOOL=='road'?RW:VW};draw()}
 else if(TOOL=='pond'){LIVE={k:'pd',c:inW(p),e:[...inW(p),12,10]};draw()}
 else if(TOOL=='erase'){const k=pick(p,1);if(!k){try{toast('Tu nie ma nic do usunięcia')}catch(x){}return}snap();const L={tr:E.tr,pd:E.pd,rd:E.rd,rv:E.rv}[k.k];L.splice(L.indexOf(k.o),1);changed()}});
cv.addEventListener('pointermove',e=>{if(!MAP)return;const p=W2(e);
 if(DRAG){const q=inW([p[0]+DRAG.dx,p[1]+DRAG.dy]);DRAG.o[0]=q[0];DRAG.o[1]=q[1];DRAG.mv=1;draw()}
 else if(LIVE&&LIVE.p){const q=inW(p),l=LIVE.p[LIVE.p.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])>=9){LIVE.p.push(q);if(LIVE.p.length>120)LIVE.p.splice(1,1);draw()}}
 else if(LIVE&&LIVE.k=='pd'){const c=LIVE.c;LIVE.e=[c[0],c[1],cl(R0(Math.abs(p[0]-c[0])),10,90),cl(R0(Math.abs(p[1]-c[1])),8,80)];if(Math.abs(p[0]-c[0])<10&&Math.abs(p[1]-c[1])<10)LIVE.e=[c[0],c[1],12,10];draw()}});
const up=e=>{if(!MAP)return;const E=HOLE();
 if(DRAG){const o=DRAG;DRAG=null;if(!o.mv&&!o.nw)UND.pop();else{if(o.k=='tr'&&(Math.hypot(o.o[0]-E.t[0],o.o[1]-E.t[1])<20||Math.hypot(o.o[0]-E.b[0],o.o[1]-E.b[1])<14)){E.tr.splice(E.tr.indexOf(o.o),1);try{toast('Drzewo za blisko tee albo kosza')}catch(x){}}
  if((o.k=='t'||o.k=='b')&&Math.hypot(E.t[0]-E.b[0],E.t[1]-E.b[1])<60){E.t[1]=cl(E.b[1]+90,6,HH-6);try{toast('Tee i kosz muszą być dalej od siebie')}catch(x){}}
  if(o.k=='t'||o.k=='b')E.tr=E.tr.filter(t=>Math.hypot(t[0]-E.t[0],t[1]-E.t[1])>=20&&Math.hypot(t[0]-E.b[0],t[1]-E.b[1])>=14)}changed();return}
 if(LIVE){const L=LIVE;LIVE=null;if(L.k=='pd'){snap();E.pd.push(L.e);if(E.pd.length>12)E.pd.shift()}
  else if(L.p.length>=2){snap();const s={p:L.p,w:L.w};(L.k=='rd'?E.rd:E.rv).push(s);const A=L.k=='rd'?E.rd:E.rv;if(A.length>10)A.shift()}else{draw();return}
  changed()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
window.__ED={openMgr,openEd,ld,mkE,playMap,NET,netList,netPublish,sig};
try{renderCards()}catch(e){}setInterval(()=>{try{thumb()}catch(e){}},1500);
}catch(e){console.warn('EDYTOR',e)}})();
