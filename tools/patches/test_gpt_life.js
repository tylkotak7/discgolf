/* TEST: życie na polu – auta na drogach (Przy drodze, Nad potokiem) i NPC Zbychu na drodze przy dołku Na miedzy */
(function(){try{
 const SX=x=>x*W/1024,SY=y=>y*H/1536;
 const ROAD={
  'mznew|Przy drodze':{pts:[[176,-90],[176,1630]],lane:15,len:58,wid:23,kmh:[45,70]},
  'mznew|Pod szosą':{pts:[[400,-60],[430,-12],[1024,240],[1120,282]],lane:13,len:46,wid:19,kmh:[50,80]},
  'mznew|Przy szosie':{pts:[[118,-90],[118,0],[172,300],[225,500],[265,650],[325,900],[365,1000],[400,1250],[410,1536],[412,1640]],lane:14,len:46,wid:19,kmh:[45,75]},
  'mznew|Nad potokiem':{pts:[[85,-90],[86,0],[88,600],[110,800],[160,960],[225,1120],[270,1280],[315,1440],[338,1560],[350,1640]],lane:14,len:46,wid:19,kmh:[35,55]}
,
  'zlnew|Na rozstaju':{pts:[[-90,444],[1120,444]],lane:3,len:78,wid:32,kmh:[22,38],talk:1}
 };
 const COLS=['#c8322b','#f2f2ee','#1f2a36','#2f6fd0','#9aa3ab','#e0b020','#2e7d4f','#6b2a2a'];
 const hn=()=>{try{return (layout=='mznew'||layout=='zlnew')&&holes&&holes[hi]&&holes[hi].g3?layout+'|'+holes[hi].name:null}catch(e){return null}};/* 08.12: klucz = pole|nazwa dołka */
 /* --- geometria drogi --- */
 function prep(R){if(R.L)return R;R.P=R.pts.map(([x,y])=>[SX(x),SY(y)]);R.cum=[0];for(let i=1;i<R.P.length;i++)R.cum.push(R.cum[i-1]+Math.hypot(R.P[i][0]-R.P[i-1][0],R.P[i][1]-R.P[i-1][1]));R.L=R.cum[R.cum.length-1];return R}
 function at(R,s,side){s=Math.max(0,Math.min(R.L,s));let i=1;while(i<R.cum.length-1&&R.cum[i]<s)i++;const a=R.P[i-1],b=R.P[i],f=(s-R.cum[i-1])/((R.cum[i]-R.cum[i-1])||1),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n,o=SX(R.lane)*side;
  return {x:a[0]+dx*f-uy*o,y:a[1]+dy*f+ux*o,ang:Math.atan2(uy,ux)}}
 let CARS=[],nextCar=0,carHole=null;
 function spawn(R,now){const dir=Math.random()<.5?1:-1,k=R.kmh[0]+Math.random()*(R.kmh[1]-R.kmh[0]),M0=holes[hi].M;
  CARS.push({R,dir,s:dir>0?0:R.L,v:k/3.6/M0,col:COLS[(Math.random()*COLS.length)|0],t:now,van:Math.random()<.2})}
 function honk(){try{if(typeof SND!='undefined'&&!SND.on)return;const c=aud();if(!c)return;const t=c.currentTime,out=(typeof SND!='undefined'&&SND.m)||c.destination;
  for(const [f,d] of [[420,0],[530,0]]){const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.02);g.gain.setValueAtTime(.12,t+.32);g.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(g);g.connect(out);o.start(t+d);o.stop(t+.42)}}catch(e){}}
 /* 08.12: auta z grafiki GPT (białe, przemalowane na kolor) */
 const CIMG=['hatch','wagon','van'].map(n=>{const im=new Image();im.src='gpt/life/car_'+n+'.webp';return im}),CT=new Map();
 function tinted(t,col){const k=t+col;if(CT.has(k))return CT.get(k);const im=CIMG[t];if(!im.complete||!im.naturalWidth)return null;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='multiply';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);CT.set(k,c);return c}
 const CLINES=['Spadam na Międzybłocie – Złotów jest dla amatorów!','Uważaj na lakier, mistrzu!','Ej, kosz jest tam, nie tu!','Ładny rzut… jak na Złotów.','Co tak wolno? Rzucaj wreszcie!','Na Międzybłociu by poszło birdie!'];
 function drawCar(c,now){const R=c.R,p=at(R,c.s,c.dir),t=c.type==null?(c.type=c.van?2:Math.random()<.5?0:1):c.type,L=SX(R.len)*(t==2?1.12:t==1?1.06:1),Wd=SX(R.wid),a=p.ang+(c.dir<0?Math.PI:0);
  g.save();g.translate(p.x,p.y);
  g.save();g.translate(L*.1,Wd*.3);g.rotate(a);g.fillStyle='rgba(8,18,10,.32)';g.beginPath();g.roundRect(-L/2,-Wd/2,L,Wd,Wd*.35);g.fill();g.restore();
  g.rotate(a);const sp=tinted(t,c.col);
  if(sp){g.rotate(Math.PI/2);g.drawImage(sp,-Wd/2,-L/2,Wd,L)}else{g.fillStyle=c.col;g.beginPath();g.roundRect(-L/2,-Wd/2,L,Wd,Wd*.32);g.fill()}
  g.restore();
  if(R.talk){const f=c.s/R.L,mid=c.dir>0?f>.18&&f<.62:f<.82&&f>.38;if(mid&&!c.said){c.said=1;c.say=CLINES[(Math.random()*CLINES.length)|0];c.sayT=now+2600}
   if(c.say&&now<c.sayT){g.save();g.font='800 7.5px "Baloo 2",system-ui';const w=g.measureText(c.say).width+10,bx=Math.max(4,Math.min(W-w-4,p.x-w/2)),by=p.y-Wd-16;g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.roundRect(bx,by,w,13,6);g.fill();g.beginPath();g.moveTo(p.x-3,by+13);g.lineTo(p.x+3,by+13);g.lineTo(p.x,by+18);g.fill();g.fillStyle='#1b2a1f';g.textAlign='center';g.textBaseline='middle';g.fillText(c.say,bx+w/2,by+6.8);g.restore()}}}
 /* 08.12: przechodnie (biegacz, pan z psem, mama z wózkiem, dyskgolfista) na ścieżkach */
 const WIMG=['jogger','dog','stroller','golfer'].map(n=>{const im=new Image();im.src='gpt/life/npc_'+n+'.webp';return im});
 const WALK={'zlnew|Na rozstaju':{pts:[[333,1600],[333,447],[1120,447]],lane:0},'mznew|Przy drodze':{pts:[[176,-90],[176,1630]],lane:30},'mznew|Nad potokiem':{pts:[[85,-90],[86,0],[88,600],[110,800],[160,960],[225,1120],[270,1280],[315,1440],[338,1560],[350,1640]],lane:26}};
 let WK=[],nextW=0,wHole=null;
 function drawWalkers(n,now){if(n!==wHole){WK=[];wHole=n;nextW=now+3000+Math.random()*5000}const P=WALK[n];if(!P)return;const R=prep(P);
  if(now>nextW&&WK.length<2){const t=(Math.random()*4)|0,dir=Math.random()<.5?1:-1;WK.push({t,dir,s:dir>0?0:R.L,v:(t==0?2.8:1.3)/holes[hi].M,t0:now,side:Math.random()<.5?1:-1});nextW=now+12000+Math.random()*14000}
  for(let i=WK.length-1;i>=0;i--){const w=WK[i],dt=Math.min(.1,(now-w.t0)/1000);w.t0=now;w.s+=w.v*dt*w.dir;if(w.s<-20||w.s>R.L+20){WK.splice(i,1);continue}
   const p=at(R,w.s,w.side),im=WIMG[w.t];if(!im.complete||!im.naturalWidth)continue;const hH=SX(w.t==1?48:54),wW=hH*im.naturalWidth/im.naturalHeight,a=p.ang+(w.dir<0?Math.PI:0)+Math.PI/2,bob=Math.sin(now/(w.t==0?90:160))*.6;
   g.save();g.translate(p.x,p.y+bob);g.rotate(a);g.globalAlpha=.25;g.fillStyle='#08120a';g.beginPath();g.ellipse(2,3,wW*.35,hH*.3,0,0,7);g.fill();g.globalAlpha=1;g.drawImage(im,-wW/2,-hH/2,wW,hH);g.restore()}}
 /* --- NPC Zbychu --- */
 const NPC={name:'Zbychu',px:[242,1150],c:{skin:1,g:'m',shirt:2,pants:1,cap:2,hc:2,hair:1},say:null,until:0,next:0,i:0,swing:0};
 const LINES=['Forhend to nie wstyd, młody. Forhend to styl życia.','Nadgarstek luźny, łokieć przy ciele… i fruuu!','Ja tylko forhendem. Bekhend jest dla ludzi z czasem.','Raz forhendem przerzuciłem kombajn. Serio.',
  'Uważaj na kukurydzę. Ona dysków nie oddaje.','Ten dąb pośrodku zjadł mi trzy drivery.','Idę do sklepu. Od 2019.','Wiatr od pola. Rzucaj nisko, jak ceny w promocji.','Prosto, prosto… no, prawie prosto.','Flick to jak strzał z bicza. Tylko bez bata.'];
 const R_FH=['O! Forhend! Widzę, że czytasz moje książki.','Ładny flick! Teraz jeszcze celowanie.','Czysty forhend. Łezka mi się kręci.'];
 const R_BH=['Bekhend? No dobra, też działa…','Następnym razem forhendem, zobaczysz różnicę!','Hmm, a mówiłem: forhend.'];
 function bubble(t){NPC.say=t;NPC.until=performance.now()+4800;NPC.next=NPC.until+3500}
 function drawNPC(now){const old=window.__draw2vOld;const[x,y]=[SX(NPC.px[0]),SY(NPC.px[1])],t=now/1000;
  if(now>NPC.next&&now>NPC.until){const l=LINES[NPC.i++%LINES.length];bubble(l);if(/forhend|flick|nadgarstek/i.test(l))NPC.swing=now}
  g.save();g.translate(x,y);g.fillStyle='rgba(6,20,8,.3)';g.beginPath();g.ellipse(5,1,9,3,.32,0,7);g.fill();
  try{if(old){const A=Math.PI/2+Math.sin(t*.4)*.25,e=(now-NPC.swing)/1000;
   const P={sw:0,cr:0,lean:0,hd:-1,step:0,heel:0,idle:1,putt:false,run:0,showDisc:true,A,cel:null,jump:0,walk:null};
   if(e<1.4){P.idle=0;P.cr=Math.min(1,e*2);P.sw=e<.5?-e*2:e<.62?-1+(e-.5)/.12*2:Math.max(0,1-(e-.62)*1.3)}
   old(g,NPC.c,P,true,t,Math.sin(A),Math.cos(A),Math.cos(A)<-.35)}}catch(e){}
  g.restore();
  if(NPC.say&&now<NPC.until){const fs=7.2;g.save();g.textAlign='left';g.textBaseline='alphabetic';g.direction='ltr';g.font='700 '+fs+'px system-ui,sans-serif';const words=NPC.say.split(' '),lines=[];let cur='';
   for(const w of words){const tt=cur?cur+' '+w:w;if(g.measureText(tt).width>104&&cur){lines.push(cur);cur=w}else cur=tt}lines.push(cur);
   const bw=Math.max(...lines.map(l=>g.measureText(l).width))+12,bh=lines.length*(fs+2.5)+14,bx=x-3,by=y-52-bh+14,al=Math.min(1,(NPC.until-now)/300,(now-(NPC.until-4800))/200);
   g.globalAlpha=Math.max(0,al);g.fillStyle='rgba(255,252,240,.96)';g.strokeStyle='rgba(40,30,10,.5)';g.lineWidth=.8;g.beginPath();g.roundRect(bx,by,bw,bh,6);g.fill();g.stroke();
   g.beginPath();g.moveTo(x-2,by+bh);g.lineTo(x+4,by+bh);g.lineTo(x+1,by+bh+6);g.closePath();g.fill();
   g.fillStyle='#7a4a12';g.font='800 '+(fs-1.2)+'px system-ui';g.fillText(NPC.name,bx+6,by+8.5);g.fillStyle='#1d2a17';g.font='700 '+fs+'px system-ui';
   lines.forEach((l,i)=>g.fillText(l,bx+6,by+9+(i+1)*(fs+2.5)));g.restore()}}
 /* --- chorągiewka wiatru przy koszu --- */
 function drawFlag(now){if(typeof playing!='undefined'&&!playing)return;const h=holes&&holes[hi];if(!h||!h.b)return;
  const vx=typeof wx!='undefined'?wx:0,vy=typeof wy!='undefined'?wy:0,sp=Math.hypot(vx,vy),t=now/1000;
  const px=h.b[0]+.5,py=h.b[1]-33,top=py-17,k=Math.min(1,sp/6),L=5+5*k,dx=sp>.05?vx/sp:0,dy=sp>.05?vy/sp:1;
  g.save();
  g.strokeStyle='#e9e4d6';g.lineWidth=.7;g.beginPath();g.moveTo(px,py);g.lineTo(px,top);g.stroke();
  const fx=dx*L,fy=(dy*.55-(1-k)*.9)*L,fl=Math.sin(t*(4+8*k))*(.6+.8*k),nx=-fy/(Math.hypot(fx,fy)||1),ny=fx/(Math.hypot(fx,fy)||1);
  g.fillStyle='#ff6a1a';g.beginPath();g.moveTo(px,top);g.quadraticCurveTo(px+fx*.5+nx*fl,top+fy*.5+ny*fl+1.6,px+fx,top+fy+2.2);g.lineTo(px,top+4.5);g.closePath();g.fill();
  
  g.fillStyle='#e9e4d6';g.beginPath();g.arc(px,top,.6,0,7);g.fill();g.restore()}

 /* --- czytelny wynik rzutu: przyczyna + jasny komunikat przy wodzie --- */
 try{const _pl=pill;pill=function(t){try{if(typeof t=='string'&&t.indexOf('Rzut:')>=0&&window.__cause){t=t+' · '+window.__cause}}catch(e){}const A=[].slice.call(arguments);A[0]=t;return _pl.apply(this,A)}}catch(e){}
 try{const _sy=say;say=function(t,s,c,n){try{if(String(t).indexOf('Woda')>=0&&typeof s=='string')s=s.replace(/· (\d+) m$/,'· rzut $1 m');else if(String(t).indexOf('OB')>=0&&typeof s=='string')s=s.replace(/· (\d+) m/,'· rzut $1 m')}catch(e){}const A=[].slice.call(arguments);A[1]=s;return _sy.apply(this,A)}}catch(e){}
 /* --- podgląd hitboxów: ?hit=1 w adresie albo window.__hit=1 --- */
 try{if(/[?&]hit=1/.test(location.search))window.__hit=1}catch(e){}
 function drawHit(){const h=holes&&holes[hi];if(!window.__hit||!h||!h.g3trees)return;const sx=W/41,sy=H/70;g.save();g.lineWidth=.7;g.font='700 5px system-ui';g.textAlign='center';
  const KZ=(1+(typeof RK!='undefined'?RK:.42))/.19,CL=[[0,0,.56,.75,1,.47],[-.57,-.21,.43,.43,.69,.36],[.57,.04,.47,.43,.68,.36]];
  for(const t of h.g3trees){const x=t.x*sx,y=t.y*sy,hh=t.hi-t.lo;g.strokeStyle='rgba(255,0,255,.85)';
   for(const[tx,ty,lv,wd,dp,tl]of (t.cl||CL)){const z=t.lo+hh*lv,cx=x+((t.lean||0)+tx*t.rx)*sx,cy=y+ty*t.ry*sy-z*KZ;g.beginPath();g.ellipse(cx,cy,t.rx*wd*sx,t.ry*dp*sy+hh*tl*KZ*.5,0,0,7);g.stroke()}
   g.fillStyle='rgba(255,40,40,.9)';g.beginPath();g.arc(x,y,Math.max(1,t.r*sx*1.6),0,7);g.fill();g.fillStyle='#fff';g.fillText(t.lo.toFixed(1)+'–'+t.hi.toFixed(1)+'m',x,y+t.ry*sy+5)}
  if(disc){try{const z=altNow(disc)*.19;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(disc.x+6,disc.y-14,24,8);g.fillStyle='#7dff9a';g.fillText('z '+z.toFixed(1)+' m',disc.x+18,disc.y-8)}catch(e){}}
  if(h.water)for(const w of (h._wl||[])){}
  g.restore()}
 /* --- rysowanie (pod dyskiem) --- */
 const _dp=drawParts;drawParts=function(){try{const n=hn(),now=performance.now();
  if(n!==carHole){CARS=[];carHole=n;nextCar=now+800}
  const R=n&&ROAD[n]?prep(ROAD[n]):null;
  if(R){if(now>nextCar){spawn(R,now);nextCar=now+5000+Math.random()*7000}
   for(let i=CARS.length-1;i>=0;i--){const c=CARS[i],dt=Math.min(.1,(now-c.t)/1000);c.t=now;if(!c.stop||now>c.stop)c.s+=c.v*dt*c.dir;if(c.s<-30||c.s>c.R.L+30){CARS.splice(i,1);continue}drawCar(c,now)}}
  try{drawWalkers(n,now)}catch(e){}
  if(n==='mznew|Na miedzy')drawNPC(now)}catch(e){}try{drawFlag(performance.now())}catch(e){}try{drawHit()}catch(e){}return _dp.apply(this,arguments)};
 /* --- dysk vs auto + reakcje NPC --- */
 let lastDisc=null;
 const _st=step;step=function(){const d=disc;
  if(d&&d!==lastDisc){lastDisc=d;window.__cause=null;if(hn()==='mznew|Na miedzy'&&!d.pm&&!d.pt){setTimeout(()=>{bubble((typeof hand!='undefined'&&hand<0?R_FH:R_BH)[(Math.random()*3)|0])},700)}}
  const r=_st.apply(this,arguments);
  try{if(disc&&disc===d&&CARS.length&&!d.carHit){const zm=altNow(d)*.19;if(zm<1.6){for(const c of CARS){const p=at(c.R,c.s,c.dir),L=SX(c.R.len),Wd=SX(c.R.wid),a=p.ang,dx=d.x-p.x,dy=d.y-p.y,u=dx*Math.cos(a)+dy*Math.sin(a),v=-dx*Math.sin(a)+dy*Math.cos(a);
   if(Math.abs(u)<L/2+1.5&&Math.abs(v)<Wd/2+1.5){d.carHit=1;d.a+=Math.PI*(.6+Math.random()*.5);d.v*=.35;c.stop=performance.now()+1600;honk();window.__cause='🚗 trafił w auto';pill('🚗 Trafiłeś w auto! Kierowca trąbi…');break}}}}}catch(e){}
  return r};
 window.__life={get CARS(){return CARS},NPC,bubble};
}catch(e){console.warn('LIFE test',e)}})();
