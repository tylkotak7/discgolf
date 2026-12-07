import sys
# G30: w menu 3 główne pola (Złotów, Luboń, Międzybłocie) + kafelek „Bonus” z resztą pól i edytorem
f=sys.argv[1];s=open(f,encoding='utf8').read()
a="const t=n+' PÓL · SEZON 2026'"
assert s.count(a)==1
s=s.replace(a,"const t=n+(n==1?' POLE':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?' POLA':' PÓL')+' · SEZON 2026'")
o="$('cards').querySelectorAll('.ccard').forEach((b,i)=>b.classList.toggle('on',CARDS[i].k==k));"
assert s.count(o)==1;s=s.replace(o,"$('cards').querySelectorAll('.ccard').forEach((b,i)=>b.classList.toggle('on',(CARDS[b.dataset.ci==null?-1:+b.dataset.ci]||{}).k==k));")
o2="$('cdots').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',CARDS[i].k==k))"
if s.count(o2)==1:s=s.replace(o2,"$('cdots').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',(CARDS[i]||{}).k==k))")
o3="'<b>👥 Dojedź zioma!</b>"
s=s.replace('<b>👥 Dojedź zioma!</b>','<b>👥 Graj online</b>')
s=s.replace('Graj na prawdziwych polach: Złotów i Międzybłocie.','Graj na prawdziwych polach: Złotów, Luboń i Międzybłocie.')
js="""<script>/* G30: główne pola + kafelek Bonus */
(function(){try{
 const MAIN=['zlnew','lbnew','mznew'],BON=['z22','wrc','noc','moje'],HID=['zlotow','lubon','miedzy'];
 const ord=k=>{const i=MAIN.indexOf(k);if(i>=0)return i;const j=BON.indexOf(k);return j>=0?100+j:HID.includes(k)?200:60};
 CARDS.forEach(c=>{if(BON.includes(c.k)||HID.includes(c.k))c.bonus=1});
 const keep=CARDS.slice();CARDS.sort((a,b)=>ord(a.k)-ord(b.k)||keep.indexOf(a)-keep.indexOf(b));
 const css=document.createElement('style');css.textContent=`
#cards .ccard.bonhide{display:none!important}
#cards .ccard.bontile .th{background:radial-gradient(circle at 30% 25%,rgba(255,220,120,.35),rgba(0,0,0,0) 55%),linear-gradient(135deg,#4a3410,#1c2a14)!important;display:flex;align-items:center;justify-content:center}
#cards .ccard.bontile .th em{background:linear-gradient(135deg,#ffd35a,#f29a1e)!important;color:#3a2200!important}
#cards .ccard.bontile .bico{font-size:44px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}
#bonusov{position:fixed;inset:0;z-index:9985;background:rgba(6,14,9,.82);display:none;align-items:flex-end;justify-content:center;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
#bonusov.on{display:flex}
#bonusov .p{width:100%;max-width:520px;max-height:88%;overflow:auto;background:linear-gradient(180deg,#1d3324,#10241a);border-radius:22px 22px 0 0;padding:14px 14px max(18px,env(safe-area-inset-bottom));color:#eaf6ec;font-family:'Baloo 2',system-ui,sans-serif}
#bonusov h3{margin:2px 0 2px;font:900 24px 'Baloo 2',system-ui}#bonusov .sub{opacity:.7;font:600 13px system-ui;margin-bottom:10px}
#bonusov .it{display:flex;gap:10px;align-items:stretch;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:8px;margin:0 0 8px}
#bonusov .it.on{border-color:#7dff9a;box-shadow:0 0 0 1px #7dff9a inset}
#bonusov .tb{width:78px;min-height:70px;border-radius:10px;background-size:cover;background-position:50% 40%;flex:none}
#bonusov .tx{flex:1;min-width:0}#bonusov .tx b{display:block;font:800 17px 'Baloo 2',system-ui;line-height:1.1}#bonusov .tx small{display:block;opacity:.75;font:600 12px system-ui;margin:2px 0 6px}
#bonusov .bt{display:flex;gap:6px}#bonusov button{font:800 14px 'Baloo 2',system-ui;border:0;border-radius:11px;padding:8px 12px;background:#2c5a3c;color:#eaf6ec}
#bonusov button.g{background:linear-gradient(135deg,#7dff9a,#3fd16a);color:#0c2414}#bonusov .x{float:right;border-radius:50%!important;width:38px;height:38px;padding:0!important;font-size:16px!important}`;document.head.appendChild(css);
 const ov=document.createElement('div');ov.id='bonusov';ov.innerHTML='<div class="p"></div>';document.body.appendChild(ov);
 const esc=t=>String(t==null?'':t).replace(/[<>&"]/g,'');
 const meta=c=>{try{if(c.k=='moje')return 'Twoje mapki i Mapki graczy';const H=c.hl(),n=H.length,par=H.reduce((a,h)=>a+(h.par||3),0);return n+' dołk. · par '+par}catch(e){return ''}};
 const thumbOf=k=>{try{const i=CARDS.findIndex(c=>c.k==k),el=document.querySelector('#cards [data-ci="'+i+'"] .th');return el?el.style.backgroundImage:''}catch(e){return ''}};
 function openBon(){const p=ov.querySelector('.p');
  p.innerHTML='<button class="x" data-a="x">✕</button><h3>🎁 Bonus</h3><div class="sub">Dodatkowe pola i edytor map</div>'+BON.map(k=>{const c=CARDS.find(x=>x.k==k);if(!c)return '';const on=layout==k;
   return '<div class="it'+(on?' on':'')+'"><div class="tb" style="background-image:'+esc(thumbOf(k)).replace(/"/g,"'")+'"></div><div class="tx"><b>'+esc(c.n)+'</b><small>'+esc(c.d||'')+(meta(c)?' · '+esc(meta(c)):'')+'</small><div class="bt">'+
   (k=='moje'?'<button class="g" data-a="ed">🛠 Otwórz edytor</button>':'<button class="g" data-a="go" data-k="'+k+'">▶ Graj</button><button data-a="sel" data-k="'+k+'">'+(on?'✓ Wybrane':'Wybierz')+'</button>')+'</div></div></div>'}).join('');
  ov.classList.add('on')}
 ov.addEventListener('click',e=>{if(e.target===ov){ov.classList.remove('on');return}const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a=='x'){ov.classList.remove('on');return}
  if(a=='ed'){ov.classList.remove('on');try{window.__ED&&__ED.openMgr()}catch(x){}return}
  if(a=='sel'||a=='go'){try{selLayout(b.dataset.k)}catch(x){}ov.classList.remove('on');try{renderCards()}catch(x){}
   if(a=='go')setTimeout(()=>{try{const g=$('go');g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));if(typeof g.onclick=='function')g.onclick(new Event('click'))}catch(x){}},60)}});
 const fx=()=>{try{const box=$('cards');if(!box)return;const B=[...box.querySelectorAll('.ccard:not(.bontile)')];const nm=MAIN.filter(k=>CARDS.some(c=>c.k==k)).length;let m=0;
  B.forEach(x=>{const c=CARDS[+x.dataset.ci];if(!c)return;const hid=!!c.bonus;x.classList.toggle('bonhide',hid);const em=x.querySelector('.th em');if(!hid&&em){m++;em.textContent='POLE '+m+'/'+nm}});
  let t=box.querySelector('.bontile');if(!t){t=document.createElement('button');t.className='ccard bontile';t.type='button';t.innerHTML='<div class="th"><em>🎁 BONUS</em><span class="bico">🎁</span></div><div class="in"><h2>Bonus</h2><div class="ds"></div><div class="mm"><span></span></div></div>';t.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openBon()});}
  box.appendChild(t);const sel=BON.includes(layout)?CARDS.find(c=>c.k==layout):null;t.classList.toggle('on',!!sel);
  t.querySelector('.ds').textContent=sel?'wybrane: '+sel.n:'więcej pól i edytor map';t.querySelector('.mm span').textContent=BON.filter(k=>k!='moje').length+' pola · 🛠 edytor'}catch(e){console.warn('G30 fx',e)}};
 const _rc=renderCards;renderCards=function(){const r=_rc.apply(this,arguments);fx();return r};try{renderCards()}catch(e){}
 setInterval(()=>{try{const box=$('cards');if(box&&!box.querySelector('.bontile'))fx()}catch(e){}},1500);
 try{if(layout=='zlotow'&&!localStorage.getItem('dg_zlsw')){localStorage.setItem('dg_zlsw','1');selLayout('zlnew');renderCards()}}catch(e){}
 try{if(layout=='lubon'&&!localStorage.getItem('dg_lbsw')){localStorage.setItem('dg_lbsw','1');selLayout('lbnew');renderCards()}}catch(e){}

 /* 07.12: bez Archiwum, bez zimy i jesieni, statystyki: 3 główne pola na górze */
 const css2=document.createElement('style');css2.textContent='.t5tabs{display:none!important}.wxb,#owx,[data-wx]{display:none!important}#stabs .stsep{flex-basis:100%;height:0;margin:2px 0}#stabs button.stcl{opacity:.75}';document.head.appendChild(css2);
 try{if(HID.includes(layout))selLayout('zlnew')}catch(e){}
 try{season='summer'}catch(e){}
 const _st=start;start=function(){try{season='summer'}catch(e){}return _st.apply(this,arguments)};
 try{const _rs=renderSta;renderSta=function(){const r=_rs.apply(this,arguments);try{const box=$('stabs');if(box){const B=[...box.querySelectorAll('button[data-sl]')],O=MAIN.concat(BON,HID);
   B.sort((a,b)=>{const ia=O.indexOf(a.dataset.sl),ib=O.indexOf(b.dataset.sl);return (ia<0?99:ia)-(ib<0?99:ib)});
   B.forEach(b=>{box.appendChild(b);const k=b.dataset.sl;if(HID.includes(k)){b.classList.add('stcl');const sp=b.lastChild;if(sp&&sp.nodeType==3&&!/klasyczny/.test(sp.nodeValue))sp.nodeValue=sp.nodeValue+' klasyczny'}})}}catch(e){}return r}}catch(e){}
 /* Twój bag w menu głównym tylko gdy nie wybrano jeszcze firmy */
 setInterval(()=>{try{const b=$('bchip');if(b)b.style.display=(typeof SV!='undefined'&&SV.brand)?'none':''}catch(e){}},700);
}catch(e){console.warn('G30',e)}})();</script>
"""
i=s.rfind('</body>');assert i>0;s=s[:i]+js+s[i:]
open(f,'w',encoding='utf8').write(s);print('g30 ok')
