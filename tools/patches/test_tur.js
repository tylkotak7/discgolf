/* TURNIEJE W KALENDARZU: każdy gracz może zaplanować turniej (dzień, godzina, pole, liczba rund), max 8 graczy.
   O godzinie startu zapisani dostają okienko „Graj” (do 15 min po starcie) i wchodzą do wspólnego pokoju. Top 3: 100/60/30 monet. */
(function(){try{
 const MX=8,LATE=15*60000,PR=[100,60,30],MAIN=[['zlnew','🌲 Złotów'],['lbnew','🌳 Luboń'],['mznew','🌳 Międzybłocie']];
 const esc=s=>String(s==null?'':s).replace(/[<>&"]/g,'');
 const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'')||d}catch(e){return d}},LSW=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const myId=()=>{try{if(typeof UID!='undefined'&&UID)return UID}catch(e){}let i=localStorage.getItem('dg_tid');if(!i){i='t'+Math.random().toString(36).slice(2,10);localStorage.setItem('dg_tid',i)}return i};
 const myN=()=>String((typeof pname!='undefined'&&pname)||(SV&&SV.nick)||'Gracz').slice(0,12);
 const DNI=['nd','pn','wt','śr','cz','pt','sb'],when=t=>{const d=new Date(t);return DNI[d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 const pole=k=>(MAIN.find(m=>m[0]==k)||[k,k])[1];
 /* --- magazyn: pokoje/T-KOD, a zapasowo kariera/pk-T-KOD (jak pokoje online) --- */
 const SRC={};
 async function tSave(d){const id='T-'+d.code;if(SRC[d.code]!=='b'){try{await DB.collection('pokoje').doc(id).set(d);SRC[d.code]='a';return}catch(e){}}await DB.collection('kariera').doc('pk-'+id).set(Object.assign({},d,{at:d.at||Date.now()}));SRC[d.code]='b'}
 async function tGet(code){try{const s=await DB.collection('pokoje').doc('T-'+code).get();if(s.exists){SRC[code]='a';return s.data()}}catch(e){}try{const s=await DB.collection('kariera').doc('pk-T-'+code).get();if(s.exists){SRC[code]='b';return s.data()}}catch(e){}return null}
 let CACHE=[],cacheT=0;
 async function tList(force){if(!DB)return CACHE;if(!force&&Date.now()-cacheT<20000)return CACHE;const M={};
  try{const q=await DB.collection('pokoje').where('kind','==','sched').get();q.forEach(x=>{const v=x.data();M[v.code]=v;SRC[v.code]='a'})}catch(e){}
  try{const q=await DB.collection('kariera').where('kind','==','sched').get();q.forEach(x=>{const v=x.data();if(!M[v.code]){M[v.code]=v;SRC[v.code]='b'}})}catch(e){}
  CACHE=Object.values(M).filter(t=>t.st+LATE+3*3600e3>Date.now()).sort((a,b)=>a.st-b.st);cacheT=Date.now();return CACHE}
 const isIn=t=>(t.ppl||[]).some(p=>p.id===myId());
 function remember(t){const S=LS('dg_tsign',{});S[t.code]={st:t.st,L:t.L,rd:t.rd,name:t.name,code:t.code};LSW('dg_tsign',S)}
 function forget(code){const S=LS('dg_tsign',{});delete S[code];LSW('dg_tsign',S)}
 async function sign(code,on){const t=await tGet(code);if(!t){toast('Nie ma już tego turnieju');return}t.ppl=(t.ppl||[]).filter(p=>p.id!==myId());if(on){if(t.ppl.length>=MX){toast('Turniej pełny ('+MX+'/'+MX+')');return}if(Date.now()>t.st){toast('Zapisy zamknięte – turniej już wystartował');return}t.ppl.push({id:myId(),n:myN()})}await tSave(t);if(on){remember(t);toast('✅ Zapisano na turniej '+t.name)}else{forget(code);toast('Wypisano z turnieju')}cacheT=0;draw(true)}
 async function create(f){const A='ABCDEFGHJKLMNPRSTUWXYZ23456789';let c='';for(let i=0;i<4;i++)c+=A[(Math.random()*A.length)|0];
  const t={kind:'sched',code:c,name:f.name,org:myN(),orgId:myId(),st:f.st,L:f.L,rd:f.rd,max:MX,ppl:[{id:myId(),n:myN()}],at:Date.now()};
  await tSave(t);try{await window.__onRS.roomSet(c,{c:f.L,s:'summer',at:Date.now(),tour:true,max:MX,n:myN(),sched:f.st})}catch(e){console.warn('tur room',e)}remember(t);cacheT=0;toast('📅 Turniej zaplanowany: '+when(f.st));draw(true)}
 /* --- lobby: lista turniejów i formularz --- */
 const st=document.createElement('style');st.textContent='#tsbox{margin:10px 0 8px;padding:10px 10px 8px;border-radius:16px;background:rgba(255,211,90,.08);border:1px solid rgba(255,211,90,.25)}#tsbox h4{margin:0 0 6px;font:900 15px "Baloo 2",system-ui;color:#ffd35a}#tsbox .ti{display:flex;align-items:center;gap:8px;padding:7px 4px;border-top:1px solid rgba(255,255,255,.07)}#tsbox .ti:first-of-type{border-top:0}#tsbox .ti div{flex:1;min-width:0}#tsbox .ti b{display:block;font:800 13.5px system-ui;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tsbox .ti small{display:block;font:600 11px system-ui;color:#bcd6c2}#tsbox .ti button{flex:none;width:auto;margin:0;padding:7px 10px;border-radius:12px;font:800 12px system-ui}#tsbox .tb{background:#ffd35a;color:#3a2a00}#tsbox .tg{background:#4ade80;color:#0b2412}#tsbox .tx{background:rgba(255,255,255,.12);color:#e6f2e9}#tsbox .te{font:600 12px system-ui;color:#9fb8a6;text-align:center;padding:4px 0}#tsbox .tnew{margin-top:8px;width:100%;background:rgba(255,211,90,.18);color:#ffd35a;border:1px dashed rgba(255,211,90,.5)}#tsform{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}#tsform label{font:700 11px system-ui;color:#bcd6c2;display:flex;flex-direction:column;gap:3px;min-width:0}#onsh #tsform input,#onsh #tsform select{font:700 14px system-ui!important;letter-spacing:0!important;text-align:left!important;text-transform:none!important;padding:8px!important;height:auto!important;margin:0!important;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:#0f2016;color:#fff;width:100%!important;min-width:0;box-sizing:border-box}#tsform .w{grid-column:1/3}#er .tsend{margin:10px auto;max-width:360px;background:rgba(255,211,90,.1);border:1px solid rgba(255,211,90,.35);border-radius:14px;padding:8px 12px;text-align:left}#er .tsend>div{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:3px 0;font:700 14px system-ui}#er .tsend>div:first-child{display:block;border-bottom:1px solid rgba(255,255,255,.1);margin-bottom:4px;padding-bottom:5px}#er .tsend>div:first-child b{color:#ffd35a;font:900 15px "Baloo 2",system-ui;display:block}#er .tsend small{opacity:.75;font-weight:600}#tspop{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 70px);transform:translateX(-50%);z-index:9980;width:min(92vw,380px);background:linear-gradient(180deg,#2b2508,#1a1605);border:2px solid #ffd35a;border-radius:18px;padding:12px 14px;color:#fff7dc;box-shadow:0 14px 40px rgba(0,0,0,.55);font-family:system-ui;display:none}#tspop b{font:900 17px "Baloo 2",system-ui;color:#ffd35a;display:block}#tspop small{font:600 12px system-ui;opacity:.85}#tspop .r{display:flex;gap:8px;margin-top:10px}#tspop button{flex:1;border:0;border-radius:12px;padding:10px;font:900 15px "Baloo 2",system-ui}#tspop .g{background:linear-gradient(135deg,#7dff9a,#3fd16a);color:#0c2414}#tspop .x{flex:.5;background:rgba(255,255,255,.12);color:#fff}';document.head.appendChild(st);
 let formOn=false;
 function rowHTML(t){const n=(t.ppl||[]).length,me=isIn(t),now=Date.now(),live=now>=t.st&&now<t.st+LATE,past=now>=t.st+LATE;
  const info=when(t.st)+' · '+pole(t.L)+' · '+t.rd+' '+(t.rd==1?'runda':'rundy')+' · '+n+'/'+MX;
  let btn='';if(past)btn='<button class="tx" disabled>zakończony</button>';else if(live)btn=me?'<button class="tg" data-t="go" data-c="'+t.code+'">▶ Graj</button>':'<button class="tx" disabled>trwa</button>';
  else btn=me?'<button class="tx" data-t="out" data-c="'+t.code+'">✓ Zapisany</button>':(n>=MX?'<button class="tx" disabled>pełny</button>':'<button class="tb" data-t="in" data-c="'+t.code+'">Zapisz się</button>');
  return '<div class="ti"><div><b>🏆 '+esc(t.name)+'</b><small>'+info+'</small><small>organizator: '+esc(t.org)+((t.ppl||[]).length?' · '+(t.ppl||[]).slice(0,8).map(p=>esc(p.n)).join(', '):'')+'</small></div>'+btn+'</div>'}
 function formHTML(){const d=new Date(Date.now()+86400000);const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  return '<div id="tsform"><label class="w">Nazwa<input id="tsn" maxlength="24" value="Turniej '+esc(myN())+'"></label><label>Dzień<input id="tsd" type="date" value="'+ds+'"></label><label>Godzina<input id="tst" type="time" value="19:00"></label><label>Pole<select id="tsl">'+MAIN.map(m=>'<option value="'+m[0]+'">'+m[1]+'</option>').join('')+'</select></label><label>Rundy<select id="tsr"><option value="1">1 runda</option><option value="2">2 rundy</option><option value="3">3 rundy</option></select></label><button class="tg w" data-t="mk" style="width:100%;margin-top:4px">📅 Zaplanuj turniej</button><button class="tx w" data-t="cancel" style="width:100%">Anuluj</button></div>'}
 async function draw(force){const sh=window.__onSh;if(!sh||!sh.classList.contains('on'))return;const ON=window.__ONf&&window.__ONf();if(ON&&ON.code)return;const h3=sh.querySelector('h3');if(!h3||!/Gra z kolegą/.test(h3.textContent))return;
  let box=document.getElementById('tsbox');if(!box){const anchor=sh.querySelector('[data-a="tour"]');if(!anchor)return;anchor.insertAdjacentHTML('afterend','<div id="tsbox"><h4>📅 Turnieje w kalendarzu</h4><div id="tslist"><div class="te">⏳ Ładuję…</div></div><div id="tsfw"></div></div>');box=document.getElementById('tsbox');
   box.addEventListener('click',async e=>{const b=e.target.closest('button[data-t]');if(!b)return;e.stopPropagation();const k=b.dataset.t,c=b.dataset.c;
    try{if(k=='in')await sign(c,true);else if(k=='out'){if(confirmOut(b))await sign(c,false)}else if(k=='go'){const t=CACHE.find(x=>x.code==c)||LS('dg_tsign',{})[c];if(t)go(t)}else if(k=='new'){formOn=true;draw()}else if(k=='cancel'){formOn=false;draw()}
     else if(k=='mk'){const nm=(document.getElementById('tsn').value||'').replace(/[<>&"]/g,'').trim().slice(0,24)||'Turniej',dv=document.getElementById('tsd').value,tv=document.getElementById('tst').value||'19:00';const ts=new Date(dv+'T'+tv).getTime();
      if(!ts||isNaN(ts)){toast('Wybierz dzień i godzinę');return}if(ts<Date.now()+5*60000){toast('Start najwcześniej za 5 minut');return}if(ts>Date.now()+30*86400000){toast('Maksymalnie 30 dni do przodu');return}
      b.disabled=true;b.textContent='⏳ Zapisuję…';await create({name:nm,st:ts,L:document.getElementById('tsl').value,rd:+document.getElementById('tsr').value});formOn=false;draw(true)}}catch(x){console.warn('tur',x);toast('⚠️ Nie udało się – sprawdź internet')}})}
  const fw=document.getElementById('tsfw');if(fw){const want=formOn?formHTML():'<button class="tnew" data-t="new">➕ Zaplanuj turniej (dzień i godzina)</button>';if(fw._f!==formOn){fw._f=formOn;fw.innerHTML=want}}
  if(!DB){document.getElementById('tslist').innerHTML='<div class="te">Brak połączenia z serwerem</div>';return}
  const L=await tList(force),el=document.getElementById('tslist');if(!el)return;el.innerHTML=L.length?L.slice(0,8).map(rowHTML).join(''):'<div class="te">Brak zaplanowanych turniejów – zaplanuj pierwszy!</div>';
  L.forEach(t=>{if(isIn(t))remember(t)})}
 let cOut=0;function confirmOut(b){if(Date.now()-cOut<2500)return true;cOut=Date.now();b.textContent='Wypisać?';return false}
 new MutationObserver(()=>{if(!document.getElementById('tsbox'))draw()}).observe(document.body,{childList:true,subtree:false});
 setInterval(()=>{try{const sh=window.__onSh;if(sh&&sh.classList.contains('on')&&!document.getElementById('tsbox'))draw();else if(sh&&sh.classList.contains('on')&&Date.now()-cacheT>20000)draw()}catch(e){}},1500);
 /* --- start: okienko dla zapisanych --- */
 const pop=document.createElement('div');pop.id='tspop';document.body.appendChild(pop);let popFor=null,closed={};
 function go(t){pop.style.display='none';const S=LS('dg_tsdone',{});S[t.code]=1;LSW('dg_tsdone',S);
  window.__TSch={code:t.code,rd:t.rd||1,cur:1,acc:0,name:t.name,st:t.st,fin:0,rows:[]};
  try{if(typeof CAREER!='undefined'&&CAREER){const r=document.querySelector('#modeseg [data-mode=round]');if(r)r.click()}}catch(e){}
  try{document.getElementById('end').style.display='none';const m=document.getElementById('menu');if(m)m.style.display='flex';showView('main')}catch(e){}
  try{selLayout(t.L);renderCards()}catch(e){}try{season='summer'}catch(e){}
  try{window.__onEnter(t.code,true,false,MX);const ON=window.__ONf();ON.go=t.st;ON.myGo=t.st;ON.allow=1;window.__onSend(true)}catch(e){console.warn('tur enter',e)}
  try{window.__onSh.classList.remove('on')}catch(e){}

  setTimeout(()=>{try{document.getElementById('go').click()}catch(e){}},120);toast('🏆 '+t.name+' – runda 1/'+(t.rd||1))}
 setInterval(()=>{try{const S=LS('dg_tsign',{}),D=LS('dg_tsdone',{}),now=Date.now();let t=null;
  for(const c in S){const x=S[c];if(D[c]||closed[c])continue;if(now>=x.st-120000&&now<x.st+LATE){t=x;break}if(now>=x.st+LATE+3600e3)forget(c)}
  if(!t||(window.__TSch&&window.__TSch.code===t.code)){if(popFor&&!t){pop.style.display='none';popFor=null}return}
  const ready=now>=t.st,left=Math.ceil((t.st-now)/1000);popFor=t.code;
  pop.innerHTML='<b>🏆 '+esc(t.name)+'</b><small>'+pole(t.L)+' · '+(t.rd||1)+' '+((t.rd||1)==1?'runda':'rundy')+' · '+(ready?'startuje! Możesz dołączyć jeszcze '+Math.max(0,Math.ceil((t.st+LATE-now)/60000))+' min':'start za '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'))+'</small><div class="r"><button class="g"'+(ready?'':' disabled style="opacity:.5"')+'>▶ Graj</button><button class="x">Później</button></div>';
  pop.querySelector('.g').onclick=()=>{if(Date.now()>=t.st)go(t)};pop.querySelector('.x').onclick=()=>{closed[t.code]=1;pop.style.display='none'};pop.style.display='block'}catch(e){}},1000);
 /* --- w trakcie: bez czekania na innych, rundy, tabela, nagrody --- */
 window.__tsInfo=()=>{const T=window.__TSch;if(!T)return null;return {code:T.code,tt:T.acc+((typeof playing!='undefined'&&playing&&!T.fin)?total:0),r:T.cur,rd:T.rd,fin:T.fin?1:0}};
 try{const _sh=window.__syncHold;if(_sh)window.__syncHold=function(){if(window.__TSch){const w=document.getElementById('onwait');if(w)w.style.display='none';return false}return _sh.apply(this,arguments)}}catch(e){}
 const fmt=v=>v==0?'E':(v>0?'+':'')+v;
 function table(){const T=window.__TSch,ON=window.__ONf();const P=Object.values(ON.peers||{}).filter(p=>p.ts&&p.ts.code===T.code);
  const R=[{n:'Ty',tt:T.acc,done:!!T.fin,me:1,r:T.cur}].concat(P.map(p=>({n:esc(p.n),tt:p.ts.tt||0,done:!!p.ts.fin,r:p.ts.r||1})));R.sort((a,b)=>a.tt-b.tt);return R}
 function tableHTML(){const T=window.__TSch,R=table(),md=['🥇','🥈','🥉'];
  return '<div class="tsend"><div><b>🏆 '+esc(T.name)+'</b><small>'+(R.every(r=>r.done)?'wyniki końcowe':'jeszcze grają')+' · '+T.rd+' '+(T.rd==1?'runda':'rundy')+'</small></div>'+R.map((r,i)=>'<div'+(r.me?' style="color:#7dff9a"':'')+'><span>'+(md[i]||(i+1)+'.')+' '+r.n+(r.done?'':' <small>(runda '+r.r+')</small>')+'</span><b>'+fmt(r.tt)+'</b></div>').join('')+'</div>'}
 try{const _fn=finish;finish=function(){const T=window.__TSch;const r=_fn.apply(this,arguments);if(!T)return r;try{T.acc+=total;const er=document.getElementById('er');
   if(T.cur<T.rd){T.cur++;window.__onSend&&window.__onSend(true);if(er)er.insertAdjacentHTML('afterbegin','<div class="tsend tsr"><div><b>🏆 '+esc(T.name)+' · runda '+(T.cur-1)+'/'+T.rd+' za Tobą</b><small>razem '+fmt(T.acc)+' · następna runda za 6 s</small></div></div>');setTimeout(()=>{try{if(!window.__TSch)return;document.getElementById('end').style.display='none';fitScreen();start()}catch(e){}},6000)}
   else{T.fin=1;window.__onSend&&window.__onSend(true);if(er){er.querySelectorAll('.tsr').forEach(x=>x.remove());er.insertAdjacentHTML('afterbegin',tableHTML())}T.endT=Date.now();setTimeout(()=>{try{const e2=document.getElementById('er');if(e2&&!e2.querySelector('.tsend:not(.tsr)'))e2.insertAdjacentHTML('afterbegin',tableHTML())}catch(x){}},900)}}catch(e){console.warn('tur fin',e)}return r}}catch(e){}
 setInterval(()=>{try{const T=window.__TSch;if(!T||!T.fin)return;const er=document.getElementById('er'),old=er&&er.querySelector('.tsend:not(.tsr)');if(old)old.outerHTML=tableHTML();else if(er&&document.getElementById('end').style.display!='none')er.insertAdjacentHTML('afterbegin',tableHTML());
  const R=table(),all=R.every(r=>r.done);if(T.paid||(!all&&Date.now()-T.endT<30*60000))return;T.paid=1;const pl=R.findIndex(r=>r.me)+1,N=R.length;const P=LS('dg_tspaid',{});if(P[T.code])return;P[T.code]=1;LSW('dg_tspaid',P);
  if(N>=2&&pl>=1&&pl<=3){const c=PR[pl-1];SV.coins=(SV.coins||0)+c;SV.coinsTotal=(SV.coinsTotal||0)+c;try{persist();upd()}catch(e){}toast('🏆 '+pl+'. miejsce w turnieju '+T.name+'! +'+c+' 🪙')}else toast('🏁 Turniej '+T.name+' zakończony – '+pl+'. miejsce na '+N)}catch(e){}},5000);
 /* wyjście z menu kończy udział w turnieju po ostatniej rundzie */
 try{document.getElementById('eb').addEventListener('click',()=>{const T=window.__TSch;if(T&&T.fin&&T.paid)window.__TSch=null})}catch(e){}
}catch(e){console.warn('TUR',e)}})();
