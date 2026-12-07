/* TEST: menu Postać – zawodnik z grafiki (przód/bok/tył), koszulka i czapka w wybranych kolorach */
(function(){try{
 const IMGS={m:new Image(),f:new Image()};IMGS.m.src='gpt/zawodnik.webp';IMGS.f.src='gpt/zawodniczka.webp';let IMG=IMGS.m;let view=0;const CACHE=new Map();
 const hex=c=>{c=String(c||'#8e44ad');if(c[0]=='#'&&c.length==7)return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];return[142,68,173]};
 function frame(v,sh,cp,gd,num){IMG=IMGS[gd=='f'?'f':'m'];const k=gd+v+'|'+sh+'|'+cp+'|'+num;if(CACHE.has(k))return CACHE.get(k);if(!(IMG.complete&&IMG.naturalWidth))return null;
  const fw=IMG.naturalWidth/3,fh=IMG.naturalHeight,c=document.createElement('canvas');c.width=Math.round(fw);c.height=fh;const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(IMG,v*fw,0,fw,fh,0,0,fw,fh);const D=x.getImageData(0,0,c.width,c.height),a=D.data,S=hex(sh),C=hex(cp),W=c.width;
  for(let i=0;i<a.length;i+=4){if(a[i+3]<20)continue;const r=a[i],g=a[i+1],b=a[i+2],y=(i/4/W)|0;
   if(r>14&&r>g*1.22&&b>g*1.15&&b>r*.5&&b<r*1.4&&r-g>6){const L=(r+g+b)/3/62;a[i]=Math.min(255,S[0]*L);a[i+1]=Math.min(255,S[1]*L);a[i+2]=Math.min(255,S[2]*L)}
}
  x.putImageData(D,0,0);if(num!==67&&num!=null)try{renum(x,c,v,gd=='f'?'f':'m',num)}catch(e){console.warn('zaw num',e)}CACHE.set(k,c);if(CACHE.size>24)CACHE.delete(CACHE.keys().next().value);return c}
 const NB={m:[[115,176,169,220],[171,177,177,221],[88,164,165,235]],f:[[103,179,156,225],[168,178,175,224],[85,171,156,235]]};
 function renum(x,c,v,gd,num){const b=NB[gd][v];if(!b)return;const sc=c.width/(gd=='f'?242:259),p=3,x0=Math.max(0,Math.round(b[0]*sc)-p),y0=Math.round(b[1]*sc)-p,x1=Math.min(c.width-1,Math.round(b[2]*sc)+p),y1=Math.round(b[3]*sc)+p,w=x1-x0+1,h=y1-y0+1;
  const D=x.getImageData(x0-3,y0,w+6,h),a=D.data,W2=w+6;
  if(v==1){for(let yy=0;yy<h;yy++){let L=-1;for(let xx=2;xx>=0&&L<0;xx--){const i=(yy*W2+xx)*4;if(a[i+3]>200)L=i}if(L<0)continue;const lb=a[L]+a[L+1]+a[L+2];
    for(let xx=3;xx<W2;xx++){const i=(yy*W2+xx)*4;if(a[i+3]<30)continue;const br=a[i]+a[i+1]+a[i+2],dc=Math.abs(a[i]-a[L])+Math.abs(a[i+1]-a[L+1])+Math.abs(a[i+2]-a[L+2]);if(br>lb+90||dc>70){const k=br>lb+90?Math.min(1,(br-lb-90)/120+.4):Math.min(1,(dc-70)/60+.5);for(let q=0;q<3;q++)a[i+q]=a[i+q]*(1-k)+a[L+q]*k}else if(xx>3){L=i}}}}
  else for(let yy=0;yy<h;yy++){const L=(yy*W2+1)*4,R=(yy*W2+W2-2)*4;for(let xx=3;xx<w+3;xx++){const i=(yy*W2+xx)*4,f=(xx-3)/(w-1),n=(Math.random()-.5)*6;if(a[i+3]<30)continue;for(let q=0;q<3;q++)a[i+q]=a[L+q]*(1-f)+a[R+q]*f+n}}
  x.putImageData(D,x0-3,y0);if(v==1)return;
  const t=String(Math.max(0,Math.min(99,num|0))),hh=(b[3]-b[1])*sc,cx=(b[0]+b[2])/2*sc,cy=(b[1]+b[3])/2*sc;
  x.save();x.translate(cx,cy);x.scale(.74,1);x.font='900 '+Math.round(hh*1.05)+'px "Arial Black","Arial",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='rgba(0,0,0,.18)';x.fillText(t,1.2,1.6);x.fillStyle='#f3f1ea';x.fillText(t,0,0);x.restore()}
 function paint(){const box=document.getElementById('avsvg');if(!box)return;const c=(typeof SV!='undefined'&&SV.char)||{};
  const sh=(typeof SHIRT!='undefined'&&SHIRT[c.shirt])||'#8e44ad',cp=(typeof CAP!='undefined'&&CAP[c.cap])||'#6b4a2b';
  let cv=box.querySelector('canvas.zaw');if(!cv){box.innerHTML='<div class="zawwrap"><canvas class="zaw"></canvas><div class="zawhint">◀ stuknij, żeby obrócić ▶</div></div>';cv=box.querySelector('canvas.zaw');
   cv.onpointerdown=e=>{e.stopPropagation();view=(view+1)%3;paint()};for(const[k,v]of[['height','min(44vh,320px)'],['width','auto'],['max-width','100%'],['flex','none'],['aspect-ratio','auto']])cv.style.setProperty(k,v,'important')}
  const f=frame(view,sh,cp,c.g,c.num==null?67:+c.num);if(!f){IMG.onload=paint;return}cv.width=f.width;cv.height=f.height;cv.getContext('2d').drawImage(f,0,0)}
 const st=document.createElement('style');st.textContent='#avsvg .zawwrap{display:flex;flex-direction:column;align-items:center}#avsvg canvas.zaw{flex:none!important;aspect-ratio:auto!important;min-height:0!important;border-radius:0!important;box-shadow:none!important;position:static!important;display:block!important;inset:auto!important;transform:none!important;z-index:1!important;height:min(46vh,330px)!important;width:auto!important;max-width:100%!important;filter:drop-shadow(0 8px 10px rgba(0,0,0,.28));cursor:pointer;touch-action:manipulation}#avsvg .zawhint{font:700 11px system-ui;color:#cfe6c8;opacity:.85;margin-top:2px}';document.head.appendChild(st);
 function numRow(){const box=document.getElementById('chopts');if(!box||document.getElementById('numin'))return;const rows=[...box.querySelectorAll('.opt,.orow')],sh=rows.find(o=>/^koszul/i.test(((o.querySelector('span')||{}).textContent||'').trim()));
  const c=SV.char||{},html='<div class="opt" id="numrow"><span>Numer na koszulce</span><div class="nick"><input id="numin" type="number" inputmode="numeric" min="0" max="99" value="'+(c.num==null?67:c.num)+'"></div></div>';
  if(sh)sh.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);const inp=document.getElementById('numin');
  inp.oninput=()=>{let n=parseInt(inp.value,10);if(isNaN(n))return;n=Math.max(0,Math.min(99,n));SV.char.num=n;try{persist()}catch(e){}paint()};inp.onpointerdown=e=>e.stopPropagation()}
 function trim(){const box=document.getElementById('chopts');if(!box)return;box.querySelectorAll('.opt,.orow').forEach(o=>{const l=(o.querySelector('span')||{}).textContent||'';o.style.display=/^(nick|postać|koszul|numer)/i.test(l.trim())?'':'none'});const ri=document.getElementById('rewinfo');if(ri)ri.style.display='none'}
 const _rc=renderChr;renderChr=function(){const r=_rc.apply(this,arguments);try{paint();numRow();trim()}catch(e){console.warn('zaw',e)}return r};
 IMGS.f.onload=IMGS.m.onload=()=>{try{if(document.getElementById('avsvg')&&document.getElementById('avsvg').offsetParent)paint()}catch(e){}};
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
