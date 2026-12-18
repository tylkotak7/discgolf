/* TEST: putt z paskiem (5–25 m) – im dalej, tym szybszy wskaźnik i węższe zielone pole */
(function(){try{
 const MIN=5,MAX=25;
 const st=document.createElement('style');
 st.textContent='#ptm{position:fixed;left:50%;transform:translate(-50%,-50%);top:50%;margin-top:-20px;width:min(86vw,360px);z-index:40;display:none;background:rgba(10,24,14,.86);border:1px solid rgba(160,220,140,.35);border-radius:16px;padding:9px 12px 10px;box-shadow:0 8px 26px rgba(0,0,0,.45);animation:ptin .35s ease-out;font-family:system-ui,sans-serif;color:#eaf6e4;backdrop-filter:blur(6px)}'+
 '#ptm .pth{display:flex;justify-content:space-between;align-items:baseline;font:800 14px system-ui;margin-bottom:6px}#ptm .pth small{font:600 11px system-ui;opacity:.75}'+
 '#ptm .ptt{position:relative;height:18px;border-radius:9px;background:#13241a;border:1px solid #4d6b4a;overflow:hidden}'+
 '#ptz{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#1b7a3e 0 15%,#2fbf5a 15%,#7dff9a 50%,#2fbf5a 85%,#1b7a3e 85%);box-shadow:0 0 10px rgba(125,255,154,.6)}'+
 '#ptr2{position:absolute;top:-2px;bottom:-2px;display:none;background:repeating-linear-gradient(45deg,#e5352b 0 4px,#b51f17 4px 8px);border-radius:2px;box-shadow:0 0 6px rgba(229,53,43,.8)}#ptr{position:absolute;top:-2px;bottom:-2px;display:none;background:repeating-linear-gradient(45deg,#e5352b 0 4px,#b51f17 4px 8px);border-radius:2px;box-shadow:0 0 6px rgba(229,53,43,.8)}#ptm .pti{display:none;margin-top:6px;font:700 11.5px system-ui;color:#ffb3ad;text-align:center}'+
 '#ptc{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:rgba(255,255,255,.75)}'+
 '#ptn{position:absolute;left:0;top:-3px;bottom:-3px;width:4px;margin-left:-2px;will-change:transform;border-radius:2px;background:#fff;box-shadow:0 0 6px #fff}'+
 '#ptb{position:fixed;left:50%;top:66%;transform:translate(-50%,-50%);z-index:41;display:none;width:min(72vw,300px);height:56px;box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 0 3px rgba(10,24,14,.55);border:0;border-radius:12px;background:linear-gradient(#9ff0a8,#3fcf62);color:#0b2412;font:900 16px system-ui;letter-spacing:.12em}#ptb:active{transform:translate(-50%,-50%) scale(.96)}#ptb:not(.arm){background:linear-gradient(#fff3c4,#f0c24a)!important;color:#3a2a05!important}#ptb{font-size:19px!important}';
 st.textContent+='@keyframes ptmv{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--tw,300px),0,0)}}@keyframes ptin{from{opacity:0;transform:translate(-50%,-40%) scale(.92)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}';st.textContent+='body.notap #tapin{display:none!important}';document.head.appendChild(st);
 const el=document.createElement('div');el.id='ptm';
 el.innerHTML='<div class="pth"><span>🎯 Putt <span id="ptd"></span></span><small id="pts">zatrzymaj na zielonym</small></div><div class="ptt"><i id="ptz"></i><i id="ptr"></i><i id="ptr2" class="ptr2"></i><i id="ptc"></i><i id="ptn"></i></div><div class="pti" id="pti"></div>';
 document.body.appendChild(el);const btn=document.createElement('button');btn.id='ptb';btn.textContent='PUTT';document.body.appendChild(btn);
 const $$=id=>document.getElementById(id);
 let RW=0,RK='',PMOD='',armed=0,armT=0,prevDi=null,key='',zc=.5,zw=.2,per=1.2,t0=performance.now(),busy=0,raf=0;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const dist=()=>{try{return dm(lie)}catch(e){return 99}};
 function can(){try{return playing&&!done&&!disc&&!drag&&next===0&&holes&&holes[hi]&&!busy&&$('menu').style.display=='none'&&$('end').style.display!='flex'&&!(typeof GRP!='undefined'&&GRP.length)}catch(e){return false}}
 function windNow(){try{const b=document.querySelector('#wind b');const v=b?parseFloat(b.textContent.replace(',','.')):NaN;if(isFinite(v))return v;return typeof ws=='number'?ws:0}catch(e){return 0}}
 function blocked(){try{if(holes[hi]&&holes[hi]._tr)return true;const h=holes[hi],ax=lie.x,ay=lie.y,bx=h.b[0],by=h.b[1],vx=bx-ax,vy=by-ay,l2=vx*vx+vy*vy||1;const T=[];
   if(h.g3trees)for(const t of h.g3trees)T.push([t.x*W/41,t.y*H/70,Math.max(1.5,(t.trR||.35)*W/41*1.2),t.rx*W/41*.8]);
   for(const t of h.trees||[])T.push([t[0],t[1],2,t[2]*.8]);
   for(const[x,y,rt,rc]of T){const f=((x-ax)*vx+(y-ay)*vy)/l2;if(f<.12||f>.9)continue;const dd=Math.hypot(ax+vx*f-x,ay+vy*f-y);if(dd<Math.max(rt+1.2,rc*.55))return true}return false}catch(e){return false}}
 function setup(d){const f=cl((d-MIN)/(MAX-MIN),0,1),wv=windNow(),ob=blocked();
  const wf=cl(1-Math.max(0,wv-.8)*.075,.62,1),of=ob?.72:1;
  zw=Math.min(.17,.30-.24*f)*.95*.9*wf*of*(d>15?.9:.8);/* 08.12: -10% (15–25 m), -20% (5–15 m) */per=(1.5-.9*f)/1.05/1.1*1.3;/* 18.12: igła o 30% wolniej – okno trafienia było za krótkie (33–70 ms) */
  PMOD=(wf<.97?' · 💨 wiatr':'')+(ob?' · 🌳 przeszkoda':'');zc=zw/2+.05+Math.random()*(.9-zw);t0=performance.now();
  armed=0;armT=0;{const n=$$('ptn');n.style.animation='none';setN(0)}btn.textContent='PRZYGOTUJ';btn.classList.remove('arm');
  $$('ptz').style.left=((zc-zw/2)*100)+'%';$$('ptz').style.width=(zw*100)+'%';$$('ptc').style.left=(zc*100)+'%';$$('ptd').textContent=d.toFixed(1).replace('.',',')+' m'+PMOD;
  /* 08.12: przeszkoda albo silny wiatr – czerwony słupek na środku zielonego (trafienie = pudło) */
  RK=ob?'ob':wv>=4?'wind':'';RW=RK?zw*.09:0;const pr=$$('ptr'),p2=$$('ptr2'),pi=$$('pti');/* 08.12: dwa czerwone słupki na granicy jasnej i ciemnej zieleni */if(RK){[[pr,zc-zw*.35],[p2,zc+zw*.35]].forEach(([e,c])=>{e.style.display='block';e.style.left=((c-RW/2)*100)+'%';e.style.width=(RW*100)+'%'});pi.style.display='block';pi.textContent=RK=='ob'?'🔴 Omijaj czerwone – na linii są gałęzie':'🔴 Omijaj czerwone – wiatr zwiewa dysk z linii'}else{pr.style.display='none';p2.style.display='none';pi.style.display='none'}}
 function arm(){const n=$$('ptn'),tr=n.parentNode;TW=tr.clientWidth||TW;n.style.setProperty('--tw',TW+'px');n.style.animation='none';void n.offsetWidth;n.style.animation='ptmv '+per+'s linear infinite alternate';t0=performance.now();armed=1;armT=t0;btn.textContent='PUTT';btn.classList.add('arm')}
 let TW=0;const setN=v=>{const tr=$$('ptn').parentNode;TW=tr.clientWidth||TW;$$('ptn').style.transform='translate3d('+(v*TW)+'px,0,0)'};
 const val=now=>{if(!armed)return 0;const c=((now-t0)/1000/per)%2;return 1-Math.abs(1-c)};
 function loop(){raf=requestAnimationFrame(loop);const d=dist(),show=can()&&d>MIN&&d<=MAX;
  if(!show){if(el.style.display!='none'){el.style.display='none';btn.style.display='none'}key='';window.__pst=0;
   if(prevDi!=null&&!disc&&!busy&&d>MAX){try{di=prevDi;buildBar()}catch(e){}prevDi=null}return}
  window.__pst=1;if(di!==0){if(prevDi==null)prevDi=di;try{di=0;buildBar()}catch(e){}}
  const k=hi+':'+Math.round(lie.x)+':'+Math.round(lie.y);if(k!==key){key=k;setup(d)}
  if(el.style.display!='block'){el.style.display='block';btn.style.display='block'}}
 loop();
 /* 08.12: rant – dysk dolatuje do kosza, ale łańcuchy go wypluwają (1–3 m) albo czapka odrzuca (ok. 10 m) */
 try{const _ho=hole;hole=function(){const d=disc;try{
  if(d&&d.rim&&!d.rimDone){const h=holes[hi],MM=h.M||M,K=KSf(),dir=Math.atan2(h.b[0]-(window.__L0p||lie).x,-(h.b[1]-(window.__L0p||lie).y)),cz=d.rim==2;
   const dist=cz?7+Math.random()*4:.8+Math.random()*1.8,ang=dir+(cz?(Math.random()-.5)*1.4:(Math.random()<.5?-1:1)*(.7+Math.random()*1.3));
   d.rimDone=1;d.pm=0;d.pt=null;d.x=h.b[0];d.y=h.b[1];d.a=ang;d.v=(dist/MM)*(1-d.D.dec)+.5*K;d.v0=Math.max(d.v0||0,d.v);d.trail=[[d.x,d.y,0]];
   document.body.classList.remove('notap');try{navigator.vibrate&&navigator.vibrate([40,30,60])}catch(e){}
   if(cz){try{snd('trunk')}catch(e){}pill('🧢 Czapka! Dysk odbił się od daszka kosza')}else{try{chains()}catch(e){}try{CS={t0:performance.now(),b:h.b}}catch(e){}pill('⛓️ Wypluło z łańcuchów!')}
   return}
  if(d&&d.rimDone){if(d.v<.5*KSf()){const h=holes[hi];d.x=Math.max(6,Math.min(W-6,d.x));d.y=Math.max(6,Math.min(H-6,d.y));try{addMark(d)}catch(e){}lie={x:d.x,y:d.y};disc=null;try{hud()}catch(e){}}return}
 }catch(e){console.warn('rim',e)}return _ho.apply(this,arguments)}}catch(e){console.warn('rim hook',e)}
 function launch(d,made,err,v,rim,red){const h=holes[hi],D=discs[0];busy=1;if(made){document.body.classList.add('notap');clearTimeout(window.__ntT);window.__ntT=setTimeout(()=>document.body.classList.remove('notap'),5500)}el.style.display='none';btn.style.display='none';
  let tgt=d,lat=0,why='';
  if(!made){const e=cl(err-1,0,3),s=v<zc?-1:1;   /* lewo od zielonego = za słabo, prawo = za mocno */
   tgt=d+s*(1.2+1.6*e+Math.random()*.8);lat=(Math.random()<.5?-1:1)*(Math.max(1.7,16*M*Math.max(1,tgt/Math.max(1,d)))+1.0*e*Math.random());why=s<0?'za krótko':'za mocno'}
  else tgt=d+1.5;
  if(red){tgt=d*(red==1?.35+Math.random()*.3:.75+Math.random()*.4);lat=(Math.random()<.5?-1:1)*(red==1?1+Math.random()*1.5:2.5+Math.random()*2.5);why=red==1?'🌳 Trafiłeś w gałęzie!':'💨 Zawiało – dysk zszedł z linii!'}
  tgt=Math.max(.8,tgt);
  const a0=Math.atan2(h.b[0]-lie.x,-(h.b[1]-lie.y)),a=a0+Math.atan2(lat,Math.max(1,d));
  const pw=.09+tgt*.91/48,v0=pw*D.v*KSf()*SLK();
  try{wind.s=wind.s}catch(e){}
  throws++;window.__pa=performance.now();window.__L0p={x:lie.x,y:lie.y};
  const ux=Math.sin(a0),uy=-Math.cos(a0),pt=made?null:{x:lie.x+(ux*tgt-uy*lat)/M,y:lie.y+(uy*tgt+ux*lat)/M};
  disc={x:lie.x,y:lie.y,a,v:v0,v0,D,h:1,trail:[],pm:made?1:0,pt,g3drop:1,pd:d,perf:err<.25};
  if(rim&&disc)disc.rim=rim;
  if(!made)setTimeout(()=>{try{pill(red?why:'😬 Pudło – '+why)}catch(e){}},150);
  setTimeout(()=>{busy=0},900)}
 $$('ptb').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!can())return;const d=dist();if(!(d>MIN&&d<=MAX))return;
  if(!armed){arm();try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}return}if(performance.now()-armT<350)return;
  let v=val(performance.now());try{const n=$$('ptn'),an=n.getAnimations&&n.getAnimations()[0],lag=Math.max(0,Math.min(45,performance.now()-(e.timeStamp||performance.now())));
   if(an&&an.currentTime!=null){const ct=(an.currentTime-lag)/1000/per,c=((ct%2)+2)%2;v=cl(1-Math.abs(1-c),0,1)}
   else{const m=new DOMMatrix(getComputedStyle(n).transform),tw=n.parentNode.clientWidth;if(tw)v=cl(m.m41/tw,0,1)}window.__puttLag=lag}catch(x){}
  const twp=TW||($$('ptn').parentNode.clientWidth)||300,err=Math.abs(v-zc)*twp/(zw*twp/2+(d>=15?1:3)),made=err<=1;/* 06.12: +4 px tolerancji – igła z poświatą wizualnie wchodzi w zielone wcześniej niż jej środek */try{navigator.vibrate&&navigator.vibrate(made?[20,40,20]:30)}catch(x){}
  let rim=0,red=0;if(made&&RW&&Math.abs(Math.abs(v-zc)-zw*.35)<RW/2+2/twp)red=RK=='ob'?1:2;else if(made&&err>.72&&Math.random()<.5)rim=Math.random()<.25?2:1;/* 08.12: brzeg zielonego (złoty pasek) = 50% szans na odbicie */
  window.__puttLast={v,zc,zw,err,made,red,rim,lag:window.__puttLag,RK};
  const n=$$('ptn');n.style.animation='none';setN(v);launch(d,red?false:made,red?1.6:err,v,rim,red)},true);
 el.addEventListener('pointerdown',e=>e.stopPropagation());btn.addEventListener('click',e=>e.stopPropagation());
 /* udany putt: dysk naprowadzany na kosz, zaliczenie przy koszu */
 const _sp=step;step=function(){const d=disc;if(d&&d.pt){d.a=Math.atan2(d.pt.x-d.x,-(d.pt.y-d.y));if(Math.hypot(d.pt.x-d.x,d.pt.y-d.y)*M<.4)d.v=Math.min(d.v,.5*KSf()*1.01)}
  if(!d||!d.pm)return _sp.apply(this,arguments);const h=holes[hi];
  d.a=Math.atan2(h.b[0]-d.x,-(h.b[1]-d.y));
  if(Math.hypot(d.x-h.b[0],d.y-h.b[1])<=Math.max(14,d.v*1.6)||Math.hypot(d.x-h.b[0],d.y-h.b[1])*M<=1.1||d.v<.6*KSf()){if(d.rim&&!d.rimDone){try{hole()}catch(e){console.warn('rim',e)}return}document.body.classList.add('notap');setTimeout(()=>document.body.classList.remove('notap'),4500);disc=null;lie={x:h.b[0],y:h.b[1]};try{sfx.chains()}catch(e){}
   try{pill((d.perf?'💯 Idealny putt':'🎯 Putt')+' z '+Math.round(d.pd)+' m!')}catch(e){}try{hole()}catch(e){console.warn('putt hole',e)}return}
  return _sp.apply(this,arguments)};
 window.__puttTest={vis:()=>{const n=$$('ptn'),m=new DOMMatrix(getComputedStyle(n).transform);return m.m41/n.parentNode.clientWidth},val,get zc(){return zc},get zw(){return zw},get per(){return per},launch,can};
}catch(e){console.warn('PUTT test',e)}})();
