/* TEST: grafiki napisów wyników (ACE, ALBATROSS, EAGLE, BIRDIE, PAR, BOGEY, DOUBLE BOGEY, TURKEY) z ChatGPT */
(function(){try{
 const F={ace:'ace',alb:'albatross',eagle:'eagle',birdie:'birdie',par:'par',bogey:'bogey',dbl:'double-bogey',turkey:'turkey'},IM={};
 for(const k in F){const i=new Image();i.src='gpt/res/'+F[k]+'.webp';IM[k]=i}
 const st=document.createElement('style');st.textContent='#resx .rimg{position:relative;width:min(92vw,400px);margin:0 auto;text-align:center;animation:rxImg .6s cubic-bezier(.2,1.6,.4,1) both}#resx .rimg img{display:block;width:100%;height:auto;max-height:150px;object-fit:contain;filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))}#resx .rimg p{margin:-4px 0 0;font:800 15px "Baloo 2",system-ui;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.8);letter-spacing:.04em}#resx .rimg .rb2{display:inline-block;margin-top:6px;padding:4px 12px;border-radius:12px;background:#fff;color:#111;font:800 13px system-ui}#resx.out .rimg{animation:rxImgO .35s ease-in both}@keyframes rxImg{0%{transform:scale(.3) rotate(-6deg);opacity:0}100%{transform:none;opacity:1}}@keyframes rxImgO{to{transform:scale(1.15);opacity:0}}';document.head.appendChild(st);
 const _rx=rxShow;rxShow=function(k,s,sub){_rx.apply(this,arguments);try{const im=IM[k];if(!im||!im.complete||!im.naturalWidth)return;const e=$('resx'),p=e.querySelector('.bt p'),txt=p?p.textContent:'';
  e.innerHTML='<div class="rimg"><img src="'+im.src+'" alt=""><p>'+txt+'</p>'+(sub?'<div class="rb2">🎯 '+sub+'</div>':'')+'</div>'}catch(x){}};
 /* TURKEY i ACE na płótnie: obrazek zamiast napisu */
 let IN=0,drawn=0;const _fs=g.fillText.bind(g),_ss=g.strokeText.bind(g);
 const sub=(t,x,y)=>{const k=t=='TURKEY!'?'turkey':(t=='ACE!'||t=='ROLLER ACE!')?'ace':null;if(!k||!IM[k].naturalWidth)return false;if(!drawn){drawn=1;const im=IM[k],w=Math.min(W*.9,320),h=w*im.naturalHeight/im.naturalWidth;g.save();g.setTransform(g.getTransform());g.drawImage(im,x-w/2,y-h*.62,w,h);g.restore();if(t=='ROLLER ACE!'){g.save();g.font='900 20px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#5a2a00';_ss('🛞 ROLLER',x,y+h*.48);g.fillStyle='#ffe066';_fs('🛞 ROLLER',x,y+h*.48);g.restore()}}return true};
 g.fillText=function(t,x,y,m){if(IN){if(sub(t,x,y))return;if(IN==2&&(t=='🦃'||t=='🏆'||t=='🛞'))return}return m==null?_fs(t,x,y):_fs(t,x,y,m)};
 g.strokeText=function(t,x,y,m){if(IN&&sub(t,x,y))return;return m==null?_ss(t,x,y):_ss(t,x,y,m)};
 const _fx=drawFx;drawFx=function(){if(!fx)return _fx.apply(this,arguments);IN=(fx.k=='turkey'||fx.k=='ace')?2:1;drawn=0;try{return _fx.apply(this,arguments)}finally{IN=0}};
 window.__resImg=IM;
}catch(e){console.warn('RES img',e)}})();
