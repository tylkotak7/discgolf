import sys
# G30: w menu 4 główne pola, reszta jako „Bonus” na końcu listy
f=sys.argv[1];s=open(f,encoding='utf8').read()
js="""<script>/* G30: główne pola + bonusowe */
(function(){try{
 const MAIN=['zlotow','mznew','lubon','lbnew'],BON=['z22','wrc','noc'];
 const ord=k=>{const i=MAIN.indexOf(k);if(i>=0)return i;if(k=='moje')return 50;const j=BON.indexOf(k);return j>=0?100+j:60};
 CARDS.forEach(c=>{if(BON.includes(c.k))c.bonus=1});
 const keep=CARDS.slice();CARDS.sort((a,b)=>ord(a.k)-ord(b.k)||keep.indexOf(a)-keep.indexOf(b));
 const css=document.createElement('style');css.textContent='#cards .ccard.bon .th em{background:linear-gradient(135deg,#ffd35a,#f29a1e)!important;color:#3a2200!important}#cards .ccard.bon{opacity:.96}';document.head.appendChild(css);
 const fx=()=>{try{const B=[...document.querySelectorAll('#cards .ccard')];let m=0,b=0;const nm=B.filter(x=>{const c=CARDS[+x.dataset.ci];return c&&!c.bonus&&c.k!='moje'}).length;
  B.forEach(x=>{const c=CARDS[+x.dataset.ci];if(!c)return;const em=x.querySelector('.th em');x.classList.toggle('bon',!!c.bonus);
   if(!em)return;if(c.bonus){b++;em.textContent='🎁 BONUS '+b}else if(c.k=='moje')em.textContent='EDYTOR';else{m++;em.textContent='POLE '+m+'/'+nm}})}catch(e){}};
 const _rc=renderCards;renderCards=function(){const r=_rc.apply(this,arguments);fx();return r};try{renderCards()}catch(e){}
}catch(e){console.warn('G30',e)}})();</script>
"""
i=s.rfind('</body>');assert i>0;s=s[:i]+js+s[i:]
open(f,'w',encoding='utf8').write(s);print('g30 ok')
