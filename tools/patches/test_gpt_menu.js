/* TEST: menu Postać – zawodnik z grafiki (przód/bok/tył), koszulka i czapka w wybranych kolorach */
(function(){try{
 const IMGS={m:new Image(),f:new Image()};IMGS.m.src='gpt/zawodnik.webp';IMGS.f.src='gpt/zawodniczka.webp';let IMG=IMGS.m;let view=0;const CACHE=new Map();
 const hex=c=>{c=String(c||'#8e44ad');if(c[0]=='#'&&c.length==7)return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];return[142,68,173]};
 function frame(v,sh,cp,gd){IMG=IMGS[gd=='f'?'f':'m'];const k=gd+v+'|'+sh+'|'+cp;if(CACHE.has(k))return CACHE.get(k);if(!(IMG.complete&&IMG.naturalWidth))return null;
  const fw=IMG.naturalWidth/3,fh=IMG.naturalHeight,c=document.createElement('canvas');c.width=Math.round(fw);c.height=fh;const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(IMG,v*fw,0,fw,fh,0,0,fw,fh);const D=x.getImageData(0,0,c.width,c.height),a=D.data,S=hex(sh),C=hex(cp),W=c.width;
  for(let i=0;i<a.length;i+=4){if(a[i+3]<20)continue;const r=a[i],g=a[i+1],b=a[i+2],y=(i/4/W)|0;
   if(r>40&&r>g*1.35&&b>g*1.12&&b<r*1.25){const L=(r+g+b)/3/62;a[i]=Math.min(255,S[0]*L);a[i+1]=Math.min(255,S[1]*L);a[i+2]=Math.min(255,S[2]*L)}
}
  x.putImageData(D,0,0);CACHE.set(k,c);if(CACHE.size>24)CACHE.delete(CACHE.keys().next().value);return c}
 function paint(){const box=document.getElementById('avsvg');if(!box)return;const c=(typeof SV!='undefined'&&SV.char)||{};
  const sh=(typeof SHIRT!='undefined'&&SHIRT[c.shirt])||'#8e44ad',cp=(typeof CAP!='undefined'&&CAP[c.cap])||'#6b4a2b';
  let cv=box.querySelector('canvas.zaw');if(!cv){box.innerHTML='<div class="zawwrap"><canvas class="zaw"></canvas><div class="zawhint">◀ stuknij, żeby obrócić ▶</div></div>';cv=box.querySelector('canvas.zaw');
   cv.onpointerdown=e=>{e.stopPropagation();view=(view+1)%3;paint()};for(const[k,v]of[['height','min(44vh,320px)'],['width','auto'],['max-width','100%'],['flex','none'],['aspect-ratio','auto']])cv.style.setProperty(k,v,'important')}
  const f=frame(view,sh,cp,c.g);if(!f){IMG.onload=paint;return}cv.width=f.width;cv.height=f.height;cv.getContext('2d').drawImage(f,0,0)}
 const st=document.createElement('style');st.textContent='#avsvg .zawwrap{display:flex;flex-direction:column;align-items:center}#avsvg canvas.zaw{flex:none!important;aspect-ratio:auto!important;min-height:0!important;border-radius:0!important;box-shadow:none!important;position:static!important;display:block!important;inset:auto!important;transform:none!important;z-index:1!important;height:min(46vh,330px)!important;width:auto!important;max-width:100%!important;filter:drop-shadow(0 8px 10px rgba(0,0,0,.28));cursor:pointer;touch-action:manipulation}#avsvg .zawhint{font:700 11px system-ui;color:#cfe6c8;opacity:.85;margin-top:2px}';document.head.appendChild(st);
 function trim(){const box=document.getElementById('chopts');if(!box)return;box.querySelectorAll('.opt,.orow').forEach(o=>{const l=(o.querySelector('span')||{}).textContent||'';o.style.display=/^(nick|postać|koszul)/i.test(l.trim())?'':'none'});const ri=document.getElementById('rewinfo');if(ri)ri.style.display='none'}
 const _rc=renderChr;renderChr=function(){const r=_rc.apply(this,arguments);try{paint();trim()}catch(e){console.warn('zaw',e)}return r};
 IMGS.f.onload=IMGS.m.onload=()=>{try{if(document.getElementById('avsvg')&&document.getElementById('avsvg').offsetParent)paint()}catch(e){}};
 window.__zaw={paint,frame};
}catch(e){console.warn('MENU test',e)}})();
