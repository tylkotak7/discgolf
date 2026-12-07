import sys,os,time
# G28: Nowe Międzybłocie w Top 5 i w karierze; kariera – co tydzień losowe pole; Świetlista noc jako zwykłe pole na końcu, rekordy od nowa
f=sys.argv[1];s=open(f,encoding='utf8').read()
NOC_END=1795999562163  # koniec eventu = wydanie v280 (30.11.2026 01:46)
R=[("const CRES=Date.UTC(2026,10,13,3);","let CRES=Date.UTC(2026,11,7,0);"),
   ("const ARCH_T=Date.now()>=Date.UTC(2026,10,26,4)?Date.UTC(2026,10,26,4):Date.UTC(2026,10,17,7,40,0);","const ARCH_T=Date.UTC(2026,11,6,23,55);"),
   ("{zlotow:'Złotów',z22:'Złotów 22',miedzy:'Międzybłocie',lubon:'Luboń',wrc:'WRC Street'}",
    "{zlotow:'Złotów klasyczny',z22:'Złotów 22',miedzy:'Międzybłocie',lubon:'Luboń klasyczny',wrc:'WRC Street',mznew:'Międzybłocie',lbnew:'Luboń',zlnew:'Złotów'}"),
   ("(EVS[n].c=='z22'?'Złotów 22 · 22 dołki':EVS[n].c=='lubon'?'Luboń · 18 dołków':EVS[n].c=='miedzy'?'Międzybłocie · 18 dołków':'Złotów · 12 dołków')","__evSub(EVS[n].c)"),
   ("(ev.c=='miedzy'?'Międzybłocie · 18 dołków':'Złotów · 12 dołków')","__evSub(ev.c)"),
   ("T[0]=='noc'?e=>tOf(e)>=(window.NOC_T0||0):isNew","T[0]=='noc'?e=>tOf(e)>=(window.NOC_R0||window.NOC_T0||0):isNew"),
   ("layout=='noc'?e=>tOf(e)>=(window.NOC_T0||0):isNew","layout=='noc'?e=>tOf(e)>=(window.NOC_R0||window.NOC_T0||0):isNew"),
   ("const key=(h,wn)=>{const i=idx(h);if(i<0)return null;","const key=(h,wn)=>{const i=idx(h);if(i<0||(h&&h.ed)||layout=='moje')return null;"),
   ("const LS=[['zlotow','⛳ Złotów 12','dg_topz'],['z22','🧪 Złotów 22','dg_topz22'],['miedzy','🌲 Międzybłocie','dg_topm'],['lubon','🌳 Luboń','dg_topl'],['noc','🌙 Świetlista noc','dg_topn'],['wrc','🏙️ WRC Street','dg_topwrc']]",
    "const LS=[['zlnew','🌲 Złotów','dg_topzn'],['lbnew','🌳 Luboń','dg_toplbn'],['mznew','🌳 Międzybłocie','dg_topmn']]"),
   ("C.medals=C.medals||[];C.medals.push({w:k.w,s:wkNo(k.w),pl,n:N,dv:DIVS[before].n,p:me.p});","C.medals=C.medals||[];if(pl>=1&&pl<=3)C.medals.push({w:k.w,s:wkNo(k.w),pl,n:N,dv:DIVS[before].n,p:me.p});"),
   ("x.p+=Math.round((CPT[pl]||1)*(EVS[e].x||1))","x.p+=Math.round((CPT[pl]||1)*((EVS[e]||{}).x||1))"),
   ("toast('✅ Wszystkie '+EVS.length+' turnieje tego tygodnia rozegrane – nowy sezon w czwartek')","toast('✅ Turniej tygodnia rozegrany – nowy sezon na innym polu w czwartek')"),
   ("✅ Rozegrałeś cały tydzień! Tabela zamyka się w niedzielę o północy – w poniedziałek szatnia i nowy sezon.","✅ Turniej tygodnia rozegrany! Tabela zamyka się w czwartek rano – wtedy szatnia, medale dla top 3 i nowy sezon na innym polu."),
   ("<br>Medal trafił do gabloty w Pucharach 🏆</div>","<br>'+(pl>=1&&pl<=3?'Medal trafił do gabloty w Pucharach 🏆':'Medal do gabloty dostaje top 3 – powalcz w nowym sezonie!')+'</div>")]
for a,b in R:
  n=s.count(a);assert n==1,(n,a[:60]);s=s.replace(a,b)
# helper must exist before first use (career view renders late, but define early to be safe)
i=s.find('<script>');assert i>0
s=s[:i]+"<script>window.__evSub=function(c){try{const cc=CARDS.find(x=>x.k==c),H=cc&&cc.hl&&cc.hl(),n=H?H.length:12,nm=cc?String(cc.n).replace(/^[^A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+/,''):'Złotów';return nm+' · '+n+' '+(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'dołki':'dołków')}catch(e){return 'Złotów · 12 dołków'}};</script>\n"+s[i:]
js="""<script>/* G28: koniec eventu Świetlista noc – zwykłe pole na końcu listy, rekordy od nowa; kariera: losowe pole co tydzień */
(function(){try{
 /* 07.12: reset rekordów – nowy sezon rankingu (starsze wyniki w Archiwum) */
 try{const R0=Date.UTC(2026,11,6,23,55);window.ARCH_T=Math.max(window.ARCH_T||0,R0);if(!localStorage.getItem('dg_rst1207b')){localStorage.setItem('dg_rst1207b','1');['dg_topzn','dg_toplbn','dg_topmn','dg_topz','dg_topl','dg_topm','dg_topz22','dg_topwrc','dg_topn'].forEach(k=>{try{const v=localStorage.getItem(k);if(v)localStorage.setItem(k+'_arch1207',v);localStorage.removeItem(k)}catch(e){}})}}catch(e){}
 /* 30.11: stare Międzybłocie usunięte – Nowe MB na jego miejscu */
 try{const mi=CARDS.findIndex(c=>c.k=='miedzy');if(mi>=0){const zi=CARDS.findIndex(c=>c.k=='mznew');if(zi>=0){const z=CARDS.splice(zi,1)[0];CARDS.splice(CARDS.findIndex(c=>c.k=='miedzy'),1,z)}else CARDS.splice(mi,1)}
  if(typeof layout!='undefined'&&layout=='miedzy')selLayout('mznew');renderCards()}catch(e){}
 window.NOC_END=Math.min(window.NOC_END||Infinity,%d);window.NOC_R0=window.NOC_END;
 if(Date.now()>=window.NOC_END){
  try{if(!SV.nocRst){SV.nocRst=1;if(SV.stats){delete SV.stats.noc;delete SV.stats.noc_w}if(SV.ghost){for(const k in SV.ghost)if(/^noc/.test(k))delete SV.ghost[k]}persist()}}catch(e){}
  const i=CARDS.findIndex(c=>c.k=='noc');if(i>=0){const c=CARDS.splice(i,1)[0];delete c.ev;c.n='🌙 Świetlista noc';c.d='Złotów nocą · dyski LED · ognisko';const mi=CARDS.findIndex(x=>x.k=='moje');if(mi>=0)CARDS.splice(mi,0,c);else CARDS.push(c)}
  const fx=()=>{try{const el=$('cards');if(!el)return;const B=[...el.querySelectorAll('.ccard')];B.forEach((b,j)=>{const c=CARDS[+b.dataset.ci];if(!c)return;b.classList.remove('wide');const em=b.querySelector('.th em');if(em)em.textContent='POLE '+(j+1)+'/'+B.length})}catch(e){}};
  const _rc=renderCards;renderCards=function(){const r=_rc.apply(this,arguments);fx();return r};try{renderCards()}catch(e){}
  try{if(layout=='noc'&&$('menu').style.display!='none'){}}catch(e){}
 }
 /* kariera: od 03.12 – tydzień 3 Nowe Międzybłocie, potem co tydzień losowe pole */
 /* 07.12: kariera od zera (CRES), potem co tydzień nowy sezon na innym polu – rating i medale zostają */
 const W=wkNow();if(W>=3){
  const POOL=['zlnew','lbnew','mznew'].filter(k=>CARDS.some(c=>c.k==k));
  const rnd=n=>{let x=(n*2654435761+12345)>>>0;x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296};
  const pick=w=>{if(w<=3)return 'lbnew';let p=pick.c[w];if(p)return p;const prev=w>3?pick(w-1):null;const L=POOL.filter(k=>k!=prev);p=L[Math.floor(rnd(w*7+1)*L.length)]||'zlotow';pick.c[w]=p;return p};pick.c={};
  const c=pick(W),cc=CARDS.find(x=>x.k==c),nm=cc?String(cc.n).replace(/^[^A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+/,''):'Złotów';
  const SE=true?['summer','summer']:(()=>{const S=['summer','autumn','winter'],a=S[Math.floor(rnd(W*13+5)*3)],b=S[Math.floor(rnd(W*17+3)*3)];return[a,b]})();
  const SN={summer:'Lato',autumn:'Jesień',winter:'Zima'},IC={summer:'☀️',autumn:'🍂',winter:'❄️'};
  EVS.length=0;EVS.push({n:'Turniej tygodnia · '+nm,c,s:SE[0],i:'🏆'});
  try{if(typeof renderCareer=='function')setTimeout(()=>{try{renderCareer()}catch(e){}},50)}catch(e){}
 }
}catch(e){console.warn('G28',e)}})();</script>
"""%NOC_END
i=s.rfind('</body>');assert i>0
s=s[:i]+js+s[i:]
open(f,'w',encoding='utf8').write(s);print('g28 ok')
