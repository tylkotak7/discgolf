/* BAG: zamiast firm dysków – 3 używane dyski od kumpla (bez licencji). Lot bez zmian, dyski bogów zostają. */
(function(){try{
 const N=['Stary Putter','Zjechany Mid','Porysowany Driver'],WEAR=['ślady zębów psa na rancie','obity rant, ale trzyma linię','porysowany jak stara płyta'];
 const old=SV.brands&&SV.brands.length?SV.brands.filter(k=>k!='kum'):[];
 for(const k of Object.keys(BR))delete BR[k];
 BR.kum={n:'Dyski od kumpla',c:[[178,188,198],[214,176,108],[190,104,92]],m:['Stary','Zjechany','Porysowany'],f:[[2,3,0,1],[5,4,-1,1],[9,5,-1,2]]};
 for(const k of Object.keys(BRS))delete BRS[k];BRS.kum='';
 const had=old.length>0,back=Math.max(0,old.length-1)*30;
 if(SV.brand!='kum'||!(SV.brands||[]).includes('kum')){SV.brands=['kum'];SV.brand='kum';if(back)SV.coins=(SV.coins||0)+back;persist()}
 try{applyBrand()}catch(e){}
 /* dyski bogów: stabilność zawsze podana, opisy z zasięgu i stabilności */
 try{const TY=['Putter','Mid','Driver'],OP={100:'prosto',95:'lekki fade',90:'fade na końcu',85:'wyraźny fade',80:'mocny fade'},
  SRC={evg:'nagroda za 1. miejsce w evencie',evs:'nagroda za 2. miejsce w evencie',evb:'nagroda za 3. miejsce w evencie',cha:'wyzwanie: 3 ACE łącznie',cht:'wyzwanie: runda -10 lub lepiej',chc:'wyzwanie: 3 rundy bez bogeya',aur:'świecąca smuga · nagroda za nocny event',kom:'świecąca smuga · nagroda za top 3 w nocnym evencie',g:'świeci w locie'};
  LTD.forEach(L=>{if(L.st==null){const me=L.t||1;L.st=Math.min(1,Math.max(.8,Math.round((me<=1?1-.05*me:.95-(me-1)/8)*20)/20))}
   const S=Math.round(L.st*100),pr=Math.round((L.v-1)*100);L.d=TY[L.sl]+(L.led?' LED':'')+' · +'+pr+'% zasięgu · stabilność '+S+'% ('+(OP[S]||'fade')+')'+(L.al?' · zawsze w sklepie':SRC[L.id]?' · '+SRC[L.id]:'')})}catch(e){console.warn('LTD opis',e)}
 /* osiągnięcie Kolekcjoner: teraz 3 dyski ze sklepu */
 try{if(AD.coll){AD.coll.d='Kup 3 dyski w sklepie.'}}catch(e){}
 setInterval(()=>{try{if((SV.ltd||[]).length>=3&&!SV.ach.coll)unlock('coll')}catch(e){}},3000);
 /* bag: bez listy firm */
 const css=document.createElement('style');css.textContent='#brands,#brands+.tip,.kcc.nocc,#spcap{display:none!important}#v-bag h4.sub.kumh{display:none!important}#dlist .wear{display:block;font:600 11px system-ui;color:#c9b48a;margin-top:1px}';document.head.appendChild(css);
 document.querySelectorAll('#v-bag h4.sub').forEach(h=>{if(/Firmy dysk/.test(h.textContent))h.classList.add('kumh')});
 const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{
  const m=$('bagmsg');if(m)m.textContent='Używane dyski od kumpla – trochę pobite, ale latają jak trzeba';
  document.querySelectorAll('#dlist .drow[data-bid=base]').forEach(row=>{const i=+row.dataset.bs;const b=row.querySelector(':scope > div > b');if(b&&N[i])b.textContent=N[i];const sm=row.querySelector(':scope > div > small');if(sm)sm.textContent=['Putter','Midrange','Driver'][i];if(sm&&WEAR[i]&&!row.querySelector('.wear'))sm.insertAdjacentHTML('afterend','<span class="wear">'+WEAR[i]+'</span>');const fn=row.querySelector('.fn');if(fn&&!fn.dataset.k){fn.dataset.k=1;fn.innerHTML='<span>+0%<small>ZASIĘG</small></span><span>95%<small>STABILNOŚĆ</small></span>'}})
 }catch(e){}return r};
 /* jednorazowe okienko: kumpel daje dyski */
 if(!localStorage.getItem('dg_kum1')){const kt=setInterval(()=>{try{if(document.getElementById('onb')||document.getElementById('kumov')||typeof playing!='undefined'&&playing)return;const mn=document.getElementById('menu');if(!mn||getComputedStyle(mn).display=='none'||mn.offsetParent===null||document.getElementById('ld')&&getComputedStyle(document.getElementById('ld')).display!='none')return;clearInterval(kt);
  localStorage.setItem('dg_kum1','1');const o=document.createElement('div');o.id='kumov';
  o.style.cssText='position:fixed;inset:0;z-index:9990;background:rgba(6,14,9,.8);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)';
  const b=BR.kum,ds=b.c.map((c,i)=>'<div style="text-align:center;flex:1">'+discSVG(c,'',b.m[i],58)+'<b style="display:block;font:800 13px system-ui;margin-top:4px">'+N[i]+'</b><small style="font:600 11px system-ui;opacity:.7">'+b.f[i].join(' | ')+'</small></div>').join('');
  o.innerHTML='<div style="max-width:400px;width:100%;background:linear-gradient(180deg,#1d3324,#10241a);border-radius:22px;padding:18px 16px 16px;color:#eaf6ec;font-family:system-ui;box-shadow:0 20px 50px rgba(0,0,0,.5)"><div style="font:900 22px \'Baloo 2\',system-ui">🎒 Kumpel rzucił Ci torbę</div><p style="font:600 14px/1.4 system-ui;margin:6px 0 12px;color:#cfe6c8">„Masz, ja i tak kupiłem nowe. Trochę pobite, ale latają.”</p><div style="display:flex;gap:6px">'+ds+'</div>'+
   (had?'<p style="font:600 12.5px/1.4 system-ui;margin:12px 0 0;color:#ffd98a">Firmy dysków zniknęły z gry. Twoje dyski latają tak samo, tylko mają nowe nazwy.'+(back?' Za dokupione firmy dostajesz zwrot: +'+back+' 🪙.':'')+'</p>':'')+
   '<p style="font:600 12px/1.4 system-ui;margin:10px 0 0;opacity:.75">Lepsze dyski (bogów) kupisz w Bagu za monety.</p><button style="margin-top:14px;width:100%;border:0;border-radius:14px;padding:12px;font:900 17px \'Baloo 2\',system-ui;background:linear-gradient(135deg,#7dff9a,#3fd16a);color:#0c2414">Dzięki, ziom!</button></div>';
  o.querySelector('button').onclick=()=>o.remove();document.body.appendChild(o)}catch(e){console.warn('kumov',e)}},1000)}
}catch(e){console.warn('BAG kumpel',e)}})();
