/* PUCHARY: grafiki pucharów z GPT (gpt/ach/<id>.webp) zamiast emoji na kubku */
(function(){try{
 const IMG=new Set('ace ace20 ace5 aceall bird250 bird50 birdie birds5 birdz12 clean eagle even far fh first holes100 holes1000 longputt lub m10 m5 mz18 nopen ob3 online1 putt20 quad r200 r50 roll_in seasons splash style toma_in tour4 tour_win tree1000 tree250 trees turkey under vet winter zlotow'.split(' '));
 try{if(AD.c_week)AD.c_week.d='Rozegraj turniej tygodnia w karierze.'}catch(e){}
 window.__achImg=k=>IMG.has(k)?'gpt/ach/'+k+'.webp':null;
 const css=document.createElement('style');css.textContent='#trov .cup .c.gi{width:66px;height:66px}#trov .cup .c.gi img{width:66px;height:66px;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}#trov .info .ai{width:44px;height:44px;vertical-align:middle;margin-right:4px}';document.head.appendChild(css);
 const fix=()=>{const el=document.getElementById('trov');if(!el)return;el.querySelectorAll('.cup[data-a]').forEach(b=>{const k=b.dataset.a,src=IMG.has(k)&&'gpt/ach/'+k+'.webp',c=b.querySelector('.c');if(src&&c&&!c.classList.contains('gi')){c.classList.add('gi');c.innerHTML='<img src="'+src+'" alt="" loading="lazy">'}});
  try{const i=el.querySelector('.info > b');if(i&&selA&&IMG.has(selA)&&!el.querySelector('.info .ai'))i.insertAdjacentHTML('beforebegin','<img class="ai" src="gpt/ach/'+selA+'.webp" alt="">')}catch(e){}};
 const _rt=renderTro;renderTro=function(){const r=_rt.apply(this,arguments);try{fix()}catch(e){}return r};
}catch(e){console.warn('ACH img',e)}})();
