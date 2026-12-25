/* Dźwięki z nagrań (audio/*.mp3, ElevenLabs). Brak pliku = zostaje stary dźwięk syntezowany. Wyłącznik: window.__smpOff=1 */
(function(){try{
 const DIR=window.__sndDir||'audio/';
 /* nazwa: [ile wersji, głośność, min. odstęp ms] */
 const S={kosz_trafienie:[4,.9,300],drzewo_pien:[4,.8,120],drzewo_liscie:[3,.55,350],wyrzut_snap:[4,.55,300],lot:[0,.3,300,[1,3]],ladowanie_trawa:[4,.45,350],woda_plusk:[3,.6,300],brawa:[0,.42,2500,[3,4]],klik_menu:[1,.3,60],dzingiel_wygrana:[1,.5,4000]};
 const B={},LAST={},T0={},LOG=window.__smpLog=[];let started=0;
 const get=async f=>{const c=aud(),r=await fetch(DIR+f+'.mp3');if(!r.ok)throw Error(f+' '+r.status);const a=await r.arrayBuffer();return new Promise((ok,no)=>c.decodeAudioData(a,ok,no))};
 /* pętla bez przerwy: koniec nagrania przenika się z początkiem */
 const seamless=(b,sec)=>{const c=SND.ctx,sr=b.sampleRate,tr=Math.round(.05*sr),n=b.length-2*tr,x=Math.round(sec*sr),o=c.createBuffer(b.numberOfChannels,n-x,sr);
  for(let k=0;k<b.numberOfChannels;k++){const s=b.getChannelData(k),d=o.getChannelData(k);for(let i=0;i<n-x;i++)d[i]=s[tr+i];for(let i=0;i<x;i++){const u=i/x*Math.PI/2;d[i]=s[tr+i]*Math.sin(u)+s[tr+n-x+i]*Math.cos(u)}}return o};
 const L={las:{f:'las',x:1,g:null,want:()=>playing&&season!='winter'&&ATM!='deszcz'&&!(holes&&holes[hi]&&holes[hi].urb),v:.55},
  mus:{f:'melodia_menu',x:1.5,g:null,want:()=>!playing&&MUS.on,v:.2}};
 async function loadAll(){if(started||!SND.on||!aud())return;started=1;
  for(const k in S){const ids=S[k][3]||Array.from({length:S[k][0]},(_,i)=>i+1);B[k]=[];for(const i of ids)get(k+'_'+i).then(b=>B[k].push(b)).catch(e=>console.warn('audio',e))}
  for(const k in L)get(L[k].f).then(b=>{L[k].b=seamless(b,L[k].x);if(k=='mus')window.__smpMus=1;loops()}).catch(e=>console.warn('audio',e))}
 window.__smp=function(k,vol){try{if(window.__smpOff||!SND.on||!S[k]||!B[k]||!B[k].length)return false;const c=aud(),now=performance.now();if(!c)return false;
   if(k=='ladowanie_trawa'&&now-(T0.kosz_trafienie||-1e9)<700)return true;/* w koszu nie ma trawy */
   if(now-(T0[k]||-1e9)<S[k][2])return true;T0[k]=now;
   let i=Math.floor(RND()*B[k].length);if(B[k].length>1&&i===LAST[k])i=(i+1)%B[k].length;LAST[k]=i;
   const s=c.createBufferSource(),g=c.createGain();s.buffer=B[k][i];s.playbackRate.value=k=='dzingiel_wygrana'?1:.97+RND()*.06;g.gain.value=S[k][1]*(vol==null?1:vol);s.connect(g);g.connect(SND.m);s.start();
   LOG.push([k,i+1,Math.round(now)]);if(LOG.length>60)LOG.shift();return true}catch(e){return false}};
 /* własny los, żeby nie ruszać Math.random gry */
 let sd=(Date.now()%2147483646)+1;const RND=()=>(sd=sd*16807%2147483647)/2147483647;
 function loops(){const c=SND.ctx;if(!c)return;for(const k in L){const l=L[k];if(!l.b)continue;let w=false;try{w=!window.__smpOff&&SND.on&&!document.hidden&&c.state=='running'&&!!l.want()}catch(e){}
   if(w&&!l.s){l.g=c.createGain();l.g.gain.value=0;l.s=c.createBufferSource();l.s.buffer=l.b;l.s.loop=true;l.s.connect(l.g);l.g.connect(SND.m);l.s.start()}
   if(!l.s)continue;l.g.gain.setTargetAtTime(w?l.v:0,c.currentTime,w?.8:.25);l.off=w?0:(l.off||performance.now());
   if(!w&&performance.now()-l.off>2500){try{l.s.stop()}catch(e){}l.s=null}}}
 window.__smpLoops=()=>Object.fromEntries(Object.keys(L).map(k=>[k,!!(L[k].s&&!L[k].off)]));
 setInterval(loops,400);document.addEventListener('visibilitychange',loops);
 for(const ev of['pointerup','click','keydown'])addEventListener(ev,()=>{try{if(SND.on){const c=aud();if(c&&c.state=='suspended')c.resume();loadAll()}}catch(e){}},{capture:true});
 /* klik przycisków (bez przycisków samego rzutu) */
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,.dbtn,.card');if(b&&!b.closest('#ptb'))__smp('klik_menu')},true);
 /* brawa po birdie i lepiej, dżingiel po rundzie na par lub lepiej */
 let sn=0;setInterval(()=>{try{const n=scores.length;if(playing&&n===sn+1&&M_()=='round'&&n<=holes.length&&scores[n-1]<holes[n-1].par)setTimeout(()=>__smp('brawa'),350);sn=n}catch(e){}},120);
 const _f=finish;finish=function(){const r=_f.apply(this,arguments);try{if(M_()=='round'&&scores.length&&total<=0)setTimeout(()=>__smp('dzingiel_wygrana'),500)}catch(e){}return r};
}catch(e){console.warn('SND smp',e)}})();
