/* TEST: menu Postać – zawodnik z grafiki (przód/bok/tył), koszulka i czapka w wybranych kolorach */
(function(){try{
 /* 08.12: 8 postaci (4 kobiety, 4 mężczyzn) z GPT – biała koszulka przemalowana na wybrany kolor + numer; awatar w rogu z tej samej grafiki */
 const BB={f0:[26,94,169,248],f1:[35,105,204,260],f2:[29,112,148,253],f3:[29,98,170,245],m0:[18,101,208,284],m1:[22,95,269,321],m2:[24,105,180,271],m3:[22,93,213,281]};
 const IM={},MK={},CACHE=new Map();
 const ld=(k)=>{if(IM[k])return;IM[k]=new Image();MK[k]=new Image();IM[k].onload=MK[k].onload=()=>{CACHE.clear();try{if(IM[k].complete&&MK[k].complete){if(document.getElementById('avsvg')&&document.getElementById('avsvg').offsetParent)paint();upd()}}catch(e){}};IM[k].src='gpt/postac_'+k+'.webp';MK[k].src='gpt/postac_'+k+'_m.png'};
 Object.keys(BB).forEach(ld);
 const hex=c=>{c=String(c||'#8e44ad');if(c[0]=='#'&&c.length==7)return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];const m=c.match(/\d+/g);return m&&m.length>=3?m.slice(0,3).map(Number):[142,68,173]};
 const keyOf=ch=>{ch=ch||{};const g=ch.g=='f'?'f':'m',v=Math.max(0,Math.min(3,(ch.v|0)));return g+v};
 const ok=k=>IM[k]&&IM[k].complete&&IM[k].naturalWidth&&MK[k].complete&&MK[k].naturalWidth;
 function frame(ch){const k=keyOf(ch),sh=(typeof SHIRT!='undefined'&&SHIRT[ch.shirt])||'#8e44ad',num=ch.num==null?67:+ch.num,ck=k+'|'+sh+'|'+num;if(CACHE.has(ck))return CACHE.get(ck);if(!ok(k))return null;
  const I=IM[k],c=document.createElement('canvas');c.width=I.naturalWidth;c.height=I.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(I,0,0);
  const m=document.createElement('canvas');m.width=c.width;m.height=c.height;const mx=m.getContext('2d',{willReadFrequently:true});mx.drawImage(MK[k],0,0,c.width,c.height);
  const D=x.getImageData(0,0,c.width,c.height),a=D.data,M=mx.getImageData(0,0,c.width,c.height).data,S=hex(sh);
  for(let i=0;i<a.length;i+=4){const t=M[i]/255;if(t<.05||a[i+3]<20)continue;const L=Math.min(1.15,(a[i]+a[i+1]+a[i+2])/3/212);for(let q=0;q<3;q++)a[i+q]=a[i+q]*(1-t)+Math.min(255,S[q]*L)*t}
  x.putImageData(D,0,0);
  try{const b=BB[k],cx=(b[0]+b[2])/2,ht=(b[3]-b[1]),cy=b[1]+ht*.42,lum=(S[0]*.3+S[1]*.59+S[2]*.11);x.save();
   x.globalCompositeOperation='source-atop';x.font='900 '+Math.round(ht*.26)+'px "Arial Black",Arial,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
   const t=String(Math.max(0,Math.min(99,num|0)));x.fillStyle='rgba(0,0,0,.18)';x.fillText(t,cx+1,cy+1.5);x.fillStyle=lum>170?'#1d2a22':'#f3f1ea';x.fillText(t,cx,cy);x.restore()}catch(e){}
  CACHE.set(ck,c);if(CACHE.size>30)CACHE.delete(CACHE.keys().next().value);return c}
 function headURL(ch){const k=keyOf(ch),f=frame(ch);if(!f)return null;const ck='H'+k+(ch.shirt|0);if(CACHE.has(ck))return CACHE.get(ck);
  const b=BB[k],cx=(b[0]+b[2])/2,sz=b[1]+28,c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.drawImage(f,cx-sz/2,0,sz,sz,0,0,96,96);const u=c.toDataURL('image/png');CACHE.set(ck,u);return u}
 window.__charFrame=frame;window.__charHead=headURL;
 try{const _av=avatarSVG;avatarSVG=function(ch,head){try{ch=ch||{};if(head){const u=headURL(ch);if(u)return '<img src="'+u+'" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">'}else{const f=frame(ch);if(f)return '<img src="'+f.toDataURL('image/png')+'" alt="" style="height:100%;max-height:200px;width:auto;display:block;margin:0 auto">'}}catch(e){}return _av.apply(this,arguments)}}catch(e){}
 function paint(){const box=document.getElementById('avsvg');if(!box)return;const c=(typeof SV!='undefined'&&SV.char)||{};
  let cv=box.querySelector('canvas.zaw');if(!cv){box.innerHTML='<div class="zawwrap"><canvas class="zaw"></canvas></div>';cv=box.querySelector('canvas.zaw');for(const[k,v]of[['height','min(46vh,330px)'],['width','auto'],['max-width','100%'],['flex','none'],['aspect-ratio','auto']])cv.style.setProperty(k,v,'important')}
  const f=frame(c);if(!f)return;cv.width=f.width;cv.height=f.height;cv.getContext('2d').drawImage(f,0,0)}
 const st=document.createElement('style');st.textContent='#avsvg .zawwrap{display:flex;flex-direction:column;align-items:center}#avsvg canvas.zaw{flex:none!important;aspect-ratio:auto!important;min-height:0!important;border-radius:0!important;box-shadow:none!important;position:static!important;display:block!important;inset:auto!important;transform:none!important;z-index:1!important;height:min(46vh,330px)!important;width:auto!important;max-width:100%!important;filter:drop-shadow(0 8px 10px rgba(0,0,0,.28))}#pav img{width:100%;height:100%}#vrow .vb{flex:1 1 0;min-width:0;border:2px solid transparent;border-radius:14px;background:rgba(255,255,255,.06);padding:3px 0 0;height:74px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}#vrow .vb.on{border-color:#7dff9a;background:rgba(125,255,154,.14)}#vrow .vb img{height:70px;width:100%;object-fit:cover;object-position:50% 20%}';document.head.appendChild(st);
 function vRow(){const box=document.getElementById('chopts');if(!box)return;const old=document.getElementById('vrow');if(old)old.remove();const c=SV.char||{},g=c.g=='f'?'f':'m';
  const rows=[...box.querySelectorAll('.opt,.orow')],pr=rows.find(o=>/^postać/i.test(((o.querySelector('span')||{}).textContent||'').trim()));
  const html='<div class="opt" id="vrow"><span>Wygląd</span><div style="display:flex;gap:6px;margin-top:6px;width:100%">'+[0,1,2,3].map(i=>{const ch=Object.assign({},c,{g,v:i}),u=headURL(ch);return '<button class="vb'+((c.v|0)==i?' on':'')+'" data-v="'+i+'">'+(u?'<img src="'+u+'" alt="">':'')+'</button>'}).join('')+'</div></div>';
  if(pr)pr.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('afterbegin',html);
  document.querySelectorAll('#vrow .vb').forEach(b=>b.onpointerdown=e=>{e.stopPropagation();SV.char.v=+b.dataset.v;try{persist()}catch(x){}paint();vRow();try{upd()}catch(x){}})}
 function numRow(){const box=document.getElementById('chopts');if(!box||document.getElementById('numin'))return;const rows=[...box.querySelectorAll('.opt,.orow')],sh=rows.find(o=>/^koszul/i.test(((o.querySelector('span')||{}).textContent||'').trim()));
  const c=SV.char||{},html='<div class="opt" id="numrow"><span>Numer na koszulce</span><div class="nick"><input id="numin" type="number" inputmode="numeric" min="0" max="99" value="'+(c.num==null?67:c.num)+'"></div></div>';
  if(sh)sh.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);const inp=document.getElementById('numin');
  inp.oninput=()=>{let n=parseInt(inp.value,10);if(isNaN(n))return;n=Math.max(0,Math.min(99,n));SV.char.num=n;try{persist()}catch(e){}paint();try{upd()}catch(e){}};inp.onpointerdown=e=>e.stopPropagation()}
 function trim(){const box=document.getElementById('chopts');if(!box)return;box.querySelectorAll('.opt,.orow').forEach(o=>{const l=(o.querySelector('span')||{}).textContent||'';o.style.display=/^(nick|postać|wygląd|koszul|numer)/i.test(l.trim())?'':'none'});const ri=document.getElementById('rewinfo');if(ri)ri.style.display='none'}
 const _rc=renderChr;renderChr=function(){const r=_rc.apply(this,arguments);try{paint();vRow();numRow();trim();upd()}catch(e){console.warn('postac',e)}return r};
 /* --- Bag: animacja „Jak lata dysk” (stabilność i fade) --- */
 function flightDemo(){const bag=document.getElementById('v-bag');if(!bag||document.getElementById('fdemo'))return;const box=bag.querySelector('.bagbox');if(!box)return;
  box.insertAdjacentHTML('afterend','<div class="glass" id="fdemo" style="margin:12px 0;padding:12px 12px 10px;border-radius:22px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font:800 16px system-ui;color:#eaf6e4">🎬 Jak lata dysk</b><small style="color:#a9c79f;font:600 11px system-ui">backhand, ręka prawa</small></div><canvas id="fdc" style="display:block;width:100%;height:auto;margin-top:8px;border-radius:14px"></canvas><div id="fdb" style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"></div><div id="fdt" style="color:#cfe6c8;font:600 12px/1.35 system-ui;margin-top:8px"></div></div>');
  const cv=document.getElementById('fdc'),x=cv.getContext('2d'),Wc=340,Hc=230;for(const[k,v]of[['width','100%'],['height','auto'],['aspect-ratio','340/230'],['flex','none'],['position','static'],['max-height','none']])cv.style.setProperty(k,v,'important');cv.width=Wc*2;cv.height=Hc*2;x.scale(2,2);
  const SET=[{n:'100% stabilności',st:1,c:'#7dd3fc',d:'leci tam, gdzie celujesz, na końcu nie ucieka w bok'},{n:'85% stabilności',st:.85,c:'#fca5a5',d:'pod koniec lotu, gdy zwalnia, mocno ucieka w lewo (to jest „fade”)'}];
  const LINES=[['Prosto',0],['Hyzer',-1],['Anhyzer',1],['Flex',2]],TX={'0':'Rzut prosto. Ten sam rzut, dwa dyski:','-1':'Hyzer (dysk pochylony w lewo) – oba idą łukiem w lewo, ale 85% kończy dużo bardziej w lewo:','1':'Anhyzer (dysk pochylony w prawo) – 100% skręca w prawo do końca, 85% na końcu wraca w lewo:','2':'Flex – najpierw w prawo, potem w lewo. 85% wraca w lewo dużo mocniej:'};
  let cur=0,t0=performance.now(),paths=null;const LW=Wc/2;
  function sim(st,cv0){const D={v:10.5,dec:.984,turn:1.4},d={x:0,y:0,a:0,v:D.v*.85,v0:D.v*.85},P=[[0,0]];let n=0;
   while(d.v>=.5&&n<900){const f=1-d.v/d.v0,m=st>=.95?(1-st)/.05:1+(.95-st)*8;d.a+=D.turn*((cv0==2?(f<.5?1.1:-.45-(f-.5)*1.1):cv0)*.35*0.012*(0.3+f*1.5)-0.004*f*m);d.x+=Math.sin(d.a)*d.v;d.y-=Math.cos(d.a)*d.v;d.v*=D.dec;n++;P.push([d.x,d.y])}return P}
  function build(){paths=SET.map(s=>sim(s.st,cur));let mx=1,my=1;paths.forEach(P=>P.forEach(([a,b])=>{mx=Math.max(mx,Math.abs(a));my=Math.max(my,-b)}));const ky=(Hc-60)/my,kx=Math.min((LW/2-16)/mx,cur==0?ky*3:ky*1.2);paths=paths.map((P,i)=>P.map(([a,b])=>[LW*i+LW/2+a*kx,Hc-18+b*ky]));t0=performance.now();
   document.getElementById('fdt').innerHTML=TX[String(cur)]+'<br>'+SET.map(s=>'<span style="color:'+s.c+'">●</span> <b>'+s.n+'</b> – '+s.d).join('<br>')+'<br><span style="opacity:.75">Im niższa stabilność, tym mocniej dysk ucieka w lewo na końcu. Twoje dyski od kumpla mają ok. 95% – lekko w lewo.</span>'}
  const fb=document.getElementById('fdb');LINES.forEach(([n,v])=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='flex:1;padding:7px 0;border-radius:10px;border:0;font:800 12px system-ui;background:#1d3324;color:#cfe6c8';b.onclick=e=>{e.stopPropagation();cur=v;[...fb.children].forEach(q=>{q.style.background=q===b?'#4ade80':'#1d3324';q.style.color=q===b?'#0b2412':'#cfe6c8'});build()};fb.appendChild(b)});fb.children[0].click();
  (function loop(){if(!document.body.contains(cv))return;requestAnimationFrame(loop);if(!cv.offsetParent)return;const T=((performance.now()-t0)/2600)%1.35,pr=Math.min(1,T);
   x.clearRect(0,0,Wc,Hc);const gr=x.createLinearGradient(0,0,0,Hc);gr.addColorStop(0,'#1f3d27');gr.addColorStop(1,'#2d5a36');x.fillStyle=gr;x.fillRect(0,0,Wc,Hc);
   x.fillStyle='rgba(0,0,0,.18)';x.fillRect(LW-1,0,2,Hc);
   SET.forEach((s,i)=>{const cx=LW*i+LW/2;x.strokeStyle='rgba(255,255,255,.14)';x.setLineDash([3,5]);x.beginPath();x.moveTo(cx,Hc-18);x.lineTo(cx,34);x.stroke();x.setLineDash([]);
    x.fillStyle='#8ccf7e';x.fillRect(cx-7,Hc-14,14,10);x.fillStyle=s.c;x.font='900 14px system-ui';x.textAlign='center';x.fillText(s.n.split(' ')[0],cx,16);x.fillStyle='rgba(234,246,228,.75)';x.font='700 9px system-ui';x.fillText('stabilności',cx,27)});
   paths.forEach((P,i)=>{const n=Math.max(2,Math.floor(P.length*pr));x.strokeStyle=SET[i].c;x.lineWidth=2.6;x.globalAlpha=.95;x.beginPath();for(let j=0;j<n;j++){const[a,b]=P[j];j?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();x.globalAlpha=1;
    const[a,b]=P[n-1];x.fillStyle=SET[i].c;x.beginPath();x.ellipse(a,b,6,4.3,0,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=.8;x.stroke();
    if(pr>=1){x.font='800 11px system-ui';x.textAlign='left';x.fillStyle='#fff';const t=i?'← fade':cur==0?'prosto ✓':'';if(t)x.fillText(t,Math.min(LW*i+LW-48,a+9),b+4)}})})()}
 setInterval(()=>{try{flightDemo()}catch(e){console.warn('fdemo',e)}},800);
 window.__zaw={paint,frame};
}catch(e){console.warn('MENU test',e)}})();
