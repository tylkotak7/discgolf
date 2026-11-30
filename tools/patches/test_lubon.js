/* TEST: Nowy Luboń – dołki z grafiką GPT (na razie 1–5) */
(function(){try{
const K=window.__GPTK;if(!K)return;
const U=(x,y)=>({x:x/1024*41,y:y/1536*70});
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!=(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function forest(P,keep,seed){const out=[];let r=seed||1;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647};
 for(let y=-40,row=0;y<1600;y+=68,row++)for(let x=-40+(row%2)*38;x<1080;x+=76){const jx=x+(rnd()-.5)*26,jy=y+(rnd()-.5)*22;if(!inPoly(jx,jy,P))continue;if(keep.some(([kx,ky,kr])=>Math.hypot(jx-kx,jy-ky)<kr))continue;const R=38+rnd()*12;out.push([Math.round(jx),Math.round(jy),Math.round(jx),Math.round(jy-48),Math.round(R),Math.round(R+4)])}return out}
const H=[
 {name:'Przy ławkach',tee:[475,1456],cup:[792,372],m:76,img:'gpt/lb1.webp',
  solo:[[290,320,285,230,70,65],[430,350,430,290,40,45],[565,370,565,320,35,40],[500,470,500,410,45,45],[420,520,420,470,40,40],[265,500,260,440,50,50],[160,515,160,465,40,40],[430,680,430,620,35,40],[505,620,505,570,30,35],[355,885,350,796,65,60],[430,930,430,886,30,35],[410,1185,410,1116,50,50],[245,1300,240,1246,55,50]],
  woods:[[[0,0],[1024,0],[1024,90],[870,140],[860,260],[700,270],[620,240],[560,200],[450,215],[370,230],[230,255],[100,275],[0,285]],
         [[900,90],[1024,90],[1024,1536],[600,1536],[610,1330],[640,1050],[690,820],[720,560],[880,560],[890,300]]]},
 {name:'Za drogą',tee:[422,1458],cup:[685,590],m:62,img:'gpt/lb2.webp',
  solo:[[312,95,310,40,40,45],[405,145,405,95,35,40],[568,185,560,130,55,55],[168,270,160,215,50,50],[372,290,370,240,30,35],[612,300,610,262,30,35],[880,320,870,250,65,60],[182,415,178,355,50,50],[325,400,322,345,30,40],[470,400,465,340,55,55],[607,400,605,355,35,40],[748,410,742,365,45,45],[475,985,470,936,40,45],[400,880,395,846,35,35]],
  woods:[[[0,480],[450,480],[470,560],[480,700],[440,800],[400,850],[380,1000],[330,1200],[360,1400],[390,1536],[0,1536]],
         [[830,470],[1024,430],[1024,1536],[490,1536],[500,1250],[530,1050],[590,900],[650,800],[700,700],[780,680],[830,600]]]},
 {name:'Rozwidlenie',tee:[397,1458],cup:[220,252],m:102,img:'gpt/lb3.webp',
  solo:[[322,530,318,440,80,80],[550,1440,550,1376,45,55],[20,230,20,180,40,45]],
  woods:[[[330,0],[1024,0],[1024,1060],[900,1080],[800,1060],[700,1060],[600,1020],[600,900],[650,820],[620,720],[560,640],[480,560],[420,440],[400,330],[420,180],[370,60]],
         [[0,300],[60,320],[140,380],[150,500],[260,560],[270,700],[320,780],[300,900],[270,1000],[340,1150],[250,1250],[180,1300],[240,1380],[200,1536],[0,1536]]]},
 {name:'Nad stawem',tee:[510,1458],cup:[500,330],m:67,img:'gpt/lb4.webp',ponds:[[180,105,260,118],[512,105,290,118],[850,105,260,118]],
  solo:[[398,320,390,260,55,55],[415,650,410,600,45,45],[488,655,488,605,40,45]],
  woods:[[[0,500],[80,480],[200,510],[330,540],[360,600],[370,700],[390,800],[400,950],[390,1100],[370,1200],[420,1300],[440,1536],[0,1536]],
         [[600,440],[700,370],[1024,370],[1024,1536],[580,1536],[570,1300],[560,1150],[600,1000],[600,800],[600,600]]]},
 {name:'Leśna ścieżka',tee:[510,1458],cup:[500,250],m:100,img:'gpt/lb5.webp',
  solo:[[550,480,550,440,35,40],[420,640,415,580,50,50],[445,840,440,786,30,35],[480,1006,478,961,35,40],[315,1280,310,1236,35,40],[225,1265,220,1226,30,35]],
  woods:[[[560,0],[1024,0],[1024,1536],[580,1536],[570,1400],[560,1220],[600,1150],[680,1050],[700,850],[640,700],[620,500],[610,350],[590,150]],
         [[0,0],[420,0],[380,120],[300,160],[370,300],[340,450],[300,500],[320,640],[300,760],[250,830],[150,900],[80,1000],[90,1200],[150,1250],[270,1300],[250,1450],[200,1536],[0,1536]]]}
];
const DEF=H.map((h,i)=>{const keep=[[h.tee[0],h.tee[1],70],[h.cup[0],h.cup[1],60]].concat(h.solo.map(t=>[t[0],t[1],50]));
 const W=[];h.woods.forEach((P,k)=>W.push(...forest(P,keep,(i+1)*101+k*7)));
 return{name:h.name,tee:U(...h.tee),cup:U(...h.cup),par:3,distance:h.m,img:h.img,trees:K.fromFit(h.solo.concat(W)),ponds:h.ponds}});
const LBH=DEF.map(K.mk);window.LBH=LBH;LBH.forEach(h=>K.loadImg(h.img));
const _s=start;start=function(){if(layout=='lbnew')holes=LBH;return _s.apply(this,arguments)};
const _f=finish;finish=function(){if(layout!='lbnew')return _f.apply(this,arguments);const keep={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^dg_top/.test(k))keep[k]=localStorage.getItem(k)}}catch(e){}
 const r=_f.apply(this,arguments);try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(/^dg_top/.test(k)&&!(k in keep))localStorage.removeItem(k)}for(const k in keep)localStorage.setItem(k,keep[k])}catch(e){}
 try{if(SV.ghost){delete SV.ghost.lbnew;delete SV.ghost.lbnew_w}}catch(e){}
 try{const er=$('er');if(er)er.insertAdjacentHTML('afterbegin','<div style="background:#5a3a12;color:#ffd35a;border-radius:10px;padding:6px 10px;margin:0 0 8px;font:800 12px system-ui">🧪 Nowy Luboń (test, dołki 1–5) – runda nie liczy się do rekordów</div>')}catch(e){}return r};
try{const _so=sendOnline;sendOnline=function(){if(layout=='lbnew')return;return _so.apply(this,arguments)}}catch(e){}
const ci=CARDS.findIndex(c=>c.k=='lubon');CARDS.splice(ci<0?CARDS.length:ci+1,0,{k:'lbnew',n:'Nowy Luboń · TEST',d:'dołki 1–5 · nowa grafika',hl:()=>LBH,bp:'50% 40%'});
const thumb=()=>{try{const i=CARDS.findIndex(c=>c.k=='lbnew'),el=document.querySelector('#cards [data-ci="'+i+'"] .th');if(el&&!/lb4/.test(el.style.backgroundImage)){el.style.filter='none';el.style.backgroundImage='url(gpt/lb4.webp)';el.style.backgroundSize='cover';el.style.backgroundPosition='50% 30%'}}catch(e){}};
const _rc=renderCards;renderCards=function(){const r=_rc.apply(this,arguments);thumb();return r};try{renderCards()}catch(e){}setInterval(thumb,1500);
}catch(e){console.warn('LUBON',e)}})();
