/* BONUS: Trening putta – 10 stacji (5–25 m) na grafikach Złotowa; na 5, 10 i 18 m drzewo na linii. Stare mapy (klasyczny Złotów i Luboń) usunięte z menu. */
(function(){try{
 const K=window.__GPTK,ZH=window.__ZH;if(!K||!ZH)return;
 const U=(x,y)=>({x:x/1024*41,y:y/1536*70}),Z=n=>ZH.find(h=>h.n==n);
 /* [metry, dołek Złotowa, stacja (px obrazka), dorysowane drzewo] */
 const ST=[[5.15,3,[244,405],[255,366,34]],[7,2,[573,598]],[10,5,[320,618]],[12,3,[263,498]],[15,10,[560,707]],[18,1,[483,837]],[20,11,[497,585]],[22,2,[558,803]],[24,3,[297,659]],[25,12,[538,905]]];
 const DEF=ST.map(([m,n,st,tr],i)=>{const h=Z(n),det=h.det.slice();if(tr)det.push(tr);
  return {name:'Stacja '+(i+1)+' · '+Math.round(m)+' m',tee:U(...st),cup:U(...h.cup),par:1,distance:m,img:h.img,pad:1,
   trees:K.fromFit(det.map(([x,y,r])=>[x,y+Math.round(Math.min(50,r*.9)),x,y,r,r+6])),_tr:tr}});
 const PTRH=DEF.map(d=>{const h=K.mk(d);h._tr=d._tr;h.ptr=1;return h});window.PTRH=PTRH;
 /* dorysowane drzewo (wycinek korony z Leśnego korytarza) */
 const SRC=K.loadImg('gpt/zl5.webp');
 function paintTree(h,c){if(!(SRC.complete&&SRC.naturalWidth)){SRC.addEventListener('load',()=>paintTree(h,c),{once:true});return}{const[x0,y0,r0]=h._tr,sx=c.width/1024,sy=c.height/1536,R=r0*1.35,sr=20*1.35,P=document.createElement('canvas');P.width=P.height=160;const q=P.getContext('2d');
   q.drawImage(SRC,307-sr,585-sr,sr*2,sr*2,0,0,160,160);q.globalCompositeOperation='destination-in';const g=q.createRadialGradient(80,80,40,80,80,80);g.addColorStop(0,'#fff');g.addColorStop(.62,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,160,160);
   const x=c.getContext('2d');x.save();x.globalAlpha=.35;x.fillStyle='#0b1a08';x.beginPath();x.ellipse((x0+10)*sx,(y0+14)*sy,R*.8*sx,R*.55*sy,0,0,7);x.fill();x.restore();x.drawImage(P,(x0-R)*sx,(y0-R)*sy,R*2*sx,R*2*sy)}}
 const _b3=build3;build3=function(h,wn){const c=_b3.apply(this,arguments);try{if(h&&h.ptr&&h._tr&&c&&c.getContext)paintTree(h,c)}catch(e){console.warn('ptr tree',e)}return c};
 const _s=start;start=function(){if(layout=='ptr')holes=PTRH;return _s.apply(this,arguments)};
 const _ld=load;load=function(){const r=_ld.apply(this,arguments);try{if(layout=='ptr'){const h=holes[hi];setTimeout(()=>{try{pill('🎯 '+h.name+(h._tr||hi==2||hi==5?' · 🌳 drzewo na linii':''))}catch(e){}},900)}}catch(e){}return r};
 try{window.THB=window.THB||{};window.THB.ptr='gpt/res/thumb_ptr.webp'}catch(e){}
 try{const st=document.createElement('style');st.textContent='#end{background:linear-gradient(rgba(8,20,12,.50),rgba(8,20,12,.78)),url(gpt/res/round_bg.webp) center/cover no-repeat!important}';document.head.appendChild(st)}catch(e){}
 for(const k of ['zlotow','lubon','miedzy']){const i=CARDS.findIndex(c=>c.k==k);if(i>=0)CARDS.splice(i,1)}
 if(!CARDS.some(c=>c.k=='ptr'))CARDS.push({k:'ptr',n:'🎯 Trening putta',d:'10 stacji · 5–25 m · drzewa na 5, 10 i 18 m',hl:()=>PTRH,bp:'50% 30%'});
 try{if(['zlotow','lubon','miedzy'].includes(layout))selLayout('zlnew')}catch(e){}
 try{renderCards()}catch(e){}
}catch(e){console.warn('PTR',e)}})();
