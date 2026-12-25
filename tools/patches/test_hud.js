/* v301: nowy HUD + poprawki. Ładowane jako ostatnie, żeby hooki były na wierzchu. */
(function(){try{
 const st=document.createElement('style');st.textContent=`
 /* góra */
 body #wrap #hud{opacity:1!important;gap:6px}
 body #wrap #hud .pn{background:rgba(9,24,15,.86)!important;border:1px solid rgba(255,255,255,.2)!important;min-height:52px}
 body #wrap #hud #l{background:rgba(24,92,52,.92)!important}
 body #wrap #hud b{font-size:22px!important;color:#fff!important}
 body #wrap #hud small,body #wrap #hud #h2{font-size:12px!important;font-weight:700!important;color:#e6f5ea!important;letter-spacing:0!important;opacity:1!important;white-space:nowrap}
 #hudtop{position:fixed;left:0;right:0;top:0;height:0;z-index:2;pointer-events:none;background:linear-gradient(#0c1a11,#12261a)}
 #hudtop:after{content:'';position:absolute;left:0;right:0;top:100%;height:16px;background:linear-gradient(#12261a,transparent)}
 /* dół */
 body #wrap #ctl{gap:8px!important;padding-top:8px!important}
 body #wrap #ctl #sd{height:48px!important;gap:6px!important}
 body #wrap #ctl #sd .dbtn{height:48px!important}
 body #wrap #ctl #sd .dbtn i{width:26px!important;height:26px!important}
 body #wrap #ctl #sd .dbtn span{font-size:15px!important}
 body #wrap #ctl #sd .dbtn small{font-size:12px!important;opacity:.9!important}
 body #wrap #ctl .row2{display:flex!important;gap:6px!important}
 body #wrap #ctl .row2 #sh.seg{display:none!important}
 body #wrap #ctl .row2 #sc.seg{flex:1!important;height:52px!important}
 body #wrap #ctl .row2 #sc.seg button{font-size:12.5px!important;min-height:44px!important;gap:2px!important}
 body #wrap #ctl .row2 #sc.seg button svg{width:24px!important;height:17px!important}
 body #wrap #ctl #thr{flex:0 0 92px!important;height:52px!important;display:flex!important;align-items:center;justify-content:center;gap:6px;padding:0 6px!important;border-radius:16px!important;border:1.5px solid #ffd35a!important;background:rgba(14,28,19,.92)!important;color:#fff!important;font:800 14px 'Baloo 2',system-ui!important}
 #thr b{font-size:20px;line-height:1}#thr span{display:flex;flex-direction:column;line-height:1.1;text-align:left}#thr small{font:700 12px system-ui;color:#ffd97a}
 #thrp{position:fixed;left:8px;right:8px;z-index:45;display:none;grid-template-columns:1fr 1fr;gap:8px;padding:10px;border-radius:20px;background:rgba(9,24,15,.96);border:1px solid rgba(255,255,255,.22);box-shadow:0 10px 30px rgba(0,0,0,.5)}
 #thrp.on{display:grid}
 #thrp button{min-height:64px;display:flex;align-items:center;gap:10px;text-align:left;padding:8px 10px;border-radius:14px;border:1.5px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#fff;font:800 15px 'Baloo 2',system-ui}
 #thrp button b{font-size:24px;line-height:1}#thrp button small{display:block;font:600 12px/1.25 system-ui;color:#cfe5d6}
 #thrp button.on{background:#4dff8a;border-color:#4dff8a;color:#062611}#thrp button.on small{color:#0d3a1d}
 body.thro #teemv{visibility:hidden!important}
 #pill{max-width:88vw!important;white-space:normal!important;text-align:center}
 body #wrap #ctl .row2 #sc.seg button{height:46px!important}body #wrap #ctl .row2 #sc.seg{box-sizing:border-box!important}
 #sbtn,#gbtn,#qbtn{transition:opacity .25s}body.icr #sbtn,body.icr #gbtn,body.icl #qbtn{opacity:.3!important}
 /* czytelne Opcje i Puchary */
 #menu #v-opt #optv{background:rgba(9,24,15,.88);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:6px 14px 14px}
 #menu #v-tro .cabhd{background:rgba(9,24,15,.88)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:20px!important}
 #menu #v-tro .cabhd>:first-child{background:rgba(255,255,255,.08)!important;color:#e6f5ea!important}#menu #v-tro .cabhd>:first-child *{opacity:1!important}
 `;document.head.appendChild(st);

 /* ---- rodzaj rzutu pod jednym przyciskiem ---- */
 const T=[['✋','Backhand','BH','zwykły rzut'],['🤚','Forehand','FH','skręca w drugą stronę'],['🪓','Tomahawk','Toma','leci nad drzewami'],['🛞','Roller','Roller','toczy się po ziemi']];
 const src=i=>{const s=$('sh');return s&&(i==0?s.querySelector('[data-h="1"]'):i==1?s.querySelector('[data-h="-1"]'):i==2?s.querySelector('.tomb:not(.rolb)'):s.querySelector('.rolb'))};
 const cur=()=>{try{if(window.__roll&&window.__roll())return 3;if(typeof TOMA!='undefined'&&TOMA)return 2}catch(e){}return hand<0?1:0};
 const pop=document.createElement('div');pop.id='thrp';document.body.appendChild(pop);
 pop.innerHTML=T.map((t,i)=>'<button data-t="'+i+'"><b>'+t[0]+'</b><span>'+t[1]+'<small>'+t[3]+'</small></span></button>').join('');
 const close=()=>{pop.classList.remove('on');document.body.classList.remove('thro')};
 const pick=i=>{const c=cur();if(i!=c){
   if(c==3&&i!=3)src(3).click();else if(c==2&&i!=2)src(2).click();
   if(cur()!=i)src(i).click()}
  close();thrUpd(1)};
 pop.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b)pick(+b.dataset.t)});
 let last='';
 function thrUpd(force){const r2=document.querySelector('#ctl .row2');if(!r2)return;let b=$('thr');
  if(!b){b=document.createElement('button');b.id='thr';b.setAttribute('aria-label','Rodzaj rzutu');r2.insertBefore(b,r2.firstChild);last='';
   b.addEventListener('click',e=>{e.stopPropagation();if(disc)return;const on=!pop.classList.contains('on');if(on){pop.style.bottom=(innerHeight-$('ctl').getBoundingClientRect().top+8)+'px';thrUpd(1)}pop.classList.toggle('on',on);document.body.classList.toggle('thro',on)})}
  const c=cur(),k=''+c;if(k===last&&!force)return;last=k;b.innerHTML='<b>'+T[c][0]+'</b><span>'+T[c][2]+'<small>zmień ▴</small></span>';
  [...pop.children].forEach((x,i)=>x.classList.toggle('on',i==c))}
 document.addEventListener('pointerdown',e=>{if(pop.classList.contains('on')&&!e.target.closest('#thrp,#thr'))close()},true);

 /* ---- kosz i gracz nigdy pod górnym paskiem: mapa zjeżdża niżej ---- */
 const top=document.createElement('div');top.id='hudtop';$('wrap').appendChild(top);let hs=0,hh=null,th=-1;
 let S0=0,ks=1;const _fs=fitScreen;fitScreen=function(){const r=_fs.apply(this,arguments);S0=CAM.s0;hh=null;return r};
 const box=()=>[$('hud').getBoundingClientRect().bottom+6,$('ctl').getBoundingClientRect().top-26];
 /* gdy kosz i tee nie mieszczą się między paskami, widok dołka lekko się oddala */
 const fit=h=>{const[a,b]=box(),y0=Math.min(h.b[1]-58,h.tee[1]-46),y1=Math.max(h.tee[1],h.b[1])+4;return Math.max(.84,Math.min(1,(b-a)/((y1-y0)*S0)))};
 const need=()=>{const h=holes&&holes[hi];if(!playing||!h||!lie)return 0;const s=CAM.s0,[a,b]=box(),y=Math.min(h.b[1]-58,lie.y-46)*s,low=(Math.max(h.b[1],lie.y)+4)*s;return Math.max(0,Math.min(a-y,b-low,130))};
 const _cu=camUpdate;camUpdate=function(){try{const h=holes&&holes[hi];if(!S0)S0=CAM.s0;if(playing&&h&&hh!==h){ks=fit(h);CAM.s0=S0*ks;CAM.vh=H*CAM.s0;hs=-1}}catch(e){}
  _cu.apply(this,arguments);try{thrUpd();const n=need(),h=holes[hi];if(hh!==h){hh=h;hs=n;close()}else if(!drag)hs+=(n-hs)*.1;
   if(!playing&&pop.classList.contains('on'))close();
   CAM.oy+=hs;const t=Math.max(0,Math.round(CAM.oy));if(t!==th){th=t;top.style.height=t+'px';top.style.display=t?'block':'none'}
   if(h){const bx=h.b[0]*CAM.s+CAM.ox,by=(h.b[1]-55)*CAM.s+CAM.oy,near=by<104,r=near&&bx>innerWidth-118,l=near&&bx<62;if(r!==ir){ir=r;document.body.classList.toggle('icr',r)}if(l!==il){il=l;document.body.classList.toggle('icl',l)}}}catch(e){}};
 let ir=false,il=false;
 try{thrUpd(1);fitScreen()}catch(e){}

 /* ---- pudło nie może wpaść do kosza ---- */
 const _h=hole;hole=function(){const d=disc;
  if(d&&d.pt&&!d.rim){if(d.v<.5*KSf()){lie={x:Math.max(6,Math.min(W-6,d.x)),y:Math.max(6,Math.min(H-6,d.y))};try{addMark(d)}catch(e){}disc=null;try{hud()}catch(e){}}return}
  return _h.apply(this,arguments)};

 /* ---- Puchary: znacznik nagłówka gabloty ---- */
 const _sv=showView;showView=function(v){close();const r=_sv.apply(this,arguments);try{const n=[...document.querySelectorAll('#v-tro *')].find(e=>/Twoja gablota/.test(e.textContent)&&e.children.length&&e.offsetHeight&&e.offsetHeight<220&&e.offsetWidth>280);if(n)n.classList.add('cabhd')}catch(e){}return r};
}catch(e){console.warn('HUD v301',e)}})();
