/* Klimat: promienie słońca i kurz w świetle (nakładka ekranowa) + liście spadające z trafionych drzew, które zostają na trawie */
(function(){try{
let _rs=12345;const R1=()=>{_rs=(_rs*48271)%2147483647;return _rs/2147483647};/* własny generator – nie zmienia losowań gry */
const low=()=>{try{return typeof GFXLOW=='function'&&GFXLOW()}catch(e){return false}};
const live=()=>{try{return playing&&$('menu').style.display=='none'}catch(e){return false}};
const sunny=()=>{try{return layout!='noc'&&!(window.__rain||document.body.classList.contains('rain'))}catch(e){return true}};

/* ---------- liście ---------- */
const FALL=[],LIE=[];let LH=null;
const PAL=()=>season=='autumn'?['#e0892c','#c9541f','#e8b33a','#a8461c','#d9a03a']:['#5f9e3a','#7cbf4a','#3f7f2d','#9ccf5a','#c9b23a'];
function spawn(x,y,n,hi0){if(low()||season=='winter')return;const P=PAL();for(let i=0;i<n;i++){const a=R1()*6.283,v=.15+R1()*.7;
 FALL.push({x:x+(Math.random()-.5)*10,y:y+(Math.random()-.5)*6,z:(hi0||14)+Math.random()*10,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5,vz:.1+Math.random()*.4,rot:Math.random()*6.3,vr:(Math.random()-.5)*.22,ph:Math.random()*6,c:P[i%P.length],s:.85+Math.random()*.5})}}
try{const _b=burst;burst=function(x,y,k){try{if(k=='leaf'&&!(window.__nearBld&&window.__nearBld(x,y)))spawn(x,y,10)}catch(e){}return _b.apply(this,arguments)}}catch(e){}
try{const _p=pill;pill=function(t){try{const s=String(t);if(disc&&holes[hi]&&holes[hi].g3&&/^🍃|^🌲/.test(s))spawn(disc.x,disc.y,/^🍃/.test(s)?13:5,/^🍃/.test(s)?16:8)}catch(e){}return _p.apply(this,arguments)}}catch(e){}
function leaf(q,x,y,rot,s,c,flat,a){q.save();q.translate(x,y);q.rotate(rot);if(flat)q.scale(1,.72);q.globalAlpha=a;q.fillStyle=c;q.beginPath();q.ellipse(0,0,2.3*s,1.2*s,0,0,7);q.fill();
 q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=.3;q.beginPath();q.moveTo(-2.1*s,0);q.lineTo(2.1*s,0);q.stroke();q.restore()}
const _dp=drawParts;drawParts=function(){try{const h=holes&&holes[hi];if(h!==LH){LH=h;FALL.length=0;LIE.length=0}
  if(LIE.length){for(const l of LIE){g.globalAlpha=.22;g.fillStyle='#0a1a08';g.beginPath();g.ellipse(l.x+.5,l.y+.6,2.2*l.s,.9*l.s,l.rot,0,7);g.fill();leaf(g,l.x,l.y,l.rot,l.s,l.c,1,.92)}g.globalAlpha=1}
 }catch(e){}return _dp.apply(this,arguments)};
/* spadające rysowane nad dyskiem i drzewami */
const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);try{if(FALL.length){g.save();try{worldT()}catch(e){}
  const t=performance.now()/1000,wv=(()=>{try{return{x:Math.sin(wind.a||0)*(wind.v||0)*.03,y:-Math.cos(wind.a||0)*(wind.v||0)*.015}}catch(e){return{x:0,y:0}}})();
  for(let i=FALL.length-1;i>=0;i--){const p=FALL[i];p.vz=Math.max(p.vz-.02,-.28);p.z+=p.vz;p.x+=p.vx+Math.sin(t*2.2+p.ph)*.28+wv.x;p.y+=p.vy+wv.y;p.vx*=.985;p.vy*=.985;p.rot+=p.vr;
   if(p.z<=0){FALL.splice(i,1);LIE.push({x:p.x,y:p.y,rot:p.rot,s:p.s,c:p.c});if(LIE.length>160)LIE.shift();continue}
   g.globalAlpha=.16;g.fillStyle='#061408';g.beginPath();g.ellipse(p.x+p.z*.35,p.y+1,1.8,.8,0,0,7);g.fill();
   const fl=.45+.55*Math.abs(Math.sin(t*3+p.ph));leaf(g,p.x,p.y-p.z,p.rot,p.s*(.9+.1*fl),p.c,0,1)}
  g.restore();g.globalAlpha=1}}catch(e){}return r};

/* ---------- promienie słońca i kurz ---------- */
const cv=document.createElement('canvas');cv.id='sunfx';cv.style.cssText='position:absolute!important;left:0;top:0;pointer-events:none!important;z-index:3;mix-blend-mode:screen;flex:none!important;width:0;height:0;border-radius:0!important;box-shadow:none!important';
const q=cv.getContext('2d');let host=null,DPR=1,Wc=0,Hc=0;
function place(){try{const c=$('c');if(!c)return false;if(cv.parentElement!==c.parentElement){c.parentElement.appendChild(cv)}
 const r=c.getBoundingClientRect(),pr=c.parentElement.getBoundingClientRect();DPR=Math.min(1.5,window.devicePixelRatio||1);const w=Math.round(r.width),hh=Math.round(r.height);
 if(w!==Wc||hh!==Hc){Wc=w;Hc=hh;cv.width=Math.max(1,w*DPR*.5|0);cv.height=Math.max(1,hh*DPR*.5|0);cv.style.width=w+'px';cv.style.height=hh+'px'}
 cv.style.left=(r.left-pr.left)+'px';cv.style.top=(r.top-pr.top)+'px';return true}catch(e){return false}}
let BEAM=null;function beam(){if(BEAM)return BEAM;const b=document.createElement('canvas');b.width=64;b.height=256;const x=b.getContext('2d');
 const gx=x.createLinearGradient(0,0,64,0);gx.addColorStop(0,'rgba(255,236,170,0)');gx.addColorStop(.5,'rgba(255,236,170,1)');gx.addColorStop(1,'rgba(255,236,170,0)');x.fillStyle=gx;x.fillRect(0,0,64,256);
 x.globalCompositeOperation='destination-in';const gy=x.createLinearGradient(0,0,0,256);gy.addColorStop(0,'rgba(0,0,0,1)');gy.addColorStop(.55,'rgba(0,0,0,.55)');gy.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gy;x.fillRect(0,0,64,256);BEAM=b;return b}
const BEAMS=[{x:.02,w:.24,a:.36,sp:.13,ph:0},{x:.30,w:.12,a:.26,sp:.19,ph:2},{x:.46,w:.30,a:.30,sp:.09,ph:4},{x:.74,w:.16,a:.22,sp:.16,ph:1}];
const ANG=-.42;/* słońce z lewej góry – jak cienie na obrazkach */
const MOTES=[];for(let i=0;i<70;i++)MOTES.push({x:R1(),y:R1(),r:.6+R1()*1.6,vx:(R1()-.5)*.00025,vy:(R1()-.5)*.0002,ph:R1()*6.3,tw:.6+R1()*1.6});
function beamGlow(nx,ny){let s=0;const c=Math.cos(ANG),sn=Math.sin(ANG);for(const b of BEAMS){const bx=b.x+.5*b.w;const dx=(nx-bx)-ny*Math.tan(-ANG);const d=Math.abs(dx*c)/(b.w*.5);if(d<1)s=Math.max(s,(1-d)*(1-ny*.7))}return s}
let last=0;
function frame(ts){requestAnimationFrame(frame);if(ts-last<33)return;last=ts;
 const on=live()&&sunny()&&!low();if(!on){if(cv.style.display!='none'){cv.style.display='none'}return}
 if(!place())return;cv.style.display='block';const w=cv.width,h=cv.height,t=ts/1000;q.clearRect(0,0,w,h);
 const sum=season=='winter'?.55:season=='autumn'?1.05:1;
 /* promienie */
 const B=beam();q.save();q.translate(0,-h*.05);
 for(const b of BEAMS){const a=b.a*sum*(.65+.35*Math.sin(t*b.sp*2+b.ph));const bx=(b.x+Math.sin(t*b.sp+b.ph)*.015)*w;q.save();q.translate(bx,0);q.rotate(ANG);q.globalAlpha=a;q.drawImage(B,0,0,b.w*w,h*1.35);q.restore()}
 q.restore();
 /* kurz w świetle */
 const wx=(()=>{try{return Math.sin(wind.a||0)*(wind.v||0)*.00006}catch(e){return 0}})();
 for(const m of MOTES){m.x+=m.vx+wx+Math.sin(t*.7+m.ph)*.00012;m.y+=m.vy+Math.cos(t*.5+m.ph)*.0001;if(m.x<-.02)m.x=1.02;if(m.x>1.02)m.x=-.02;if(m.y<-.02)m.y=1.02;if(m.y>1.02)m.y=-.02;
  const gl=beamGlow(m.x,m.y);const a=(.06+gl*.75)*(.55+.45*Math.sin(t*m.tw+m.ph))*sum;if(a<.03)continue;
  const px=m.x*w,py=m.y*h,r=m.r*DPR*.5*(1+gl*.6);q.globalAlpha=a;q.fillStyle='#fff3cf';q.beginPath();q.arc(px,py,r,0,7);q.fill();if(gl>.4){q.globalAlpha=a*.35;q.beginPath();q.arc(px,py,r*2.6,0,7);q.fill()}}
 q.globalAlpha=1}
requestAnimationFrame(frame);
window.__amb={spawn,LIE,FALL};
}catch(e){console.warn('AMB',e)}})();
