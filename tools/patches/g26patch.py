import sys
# G26: statystyki pól nie zerują się z nowym sezonem rankingu (STAT_T=17.11), przywrócenie zarchiwizowanych statystyk lokalnych
f=sys.argv[1];s=open(f,encoding='utf8').read()
R=[("window.ARCH_T=ARCH_T;","window.ARCH_T=ARCH_T;window.STAT_T=Date.UTC(2026,10,17,7,40,0);",1),
 ("(window.ARCH_T||0)","(window.STAT_T||0)",4),
 ("try{const T=window.ARCH_T||0;if(SV.statsArchT!==T){SV.statsArch=Object.assign({},SV.statsArch||{},SV.stats||{});SV.stats={};SV.statsArchT=T;persist()}}",
  "try{const T=window.ARCH_T||0,A=SV.statsArch||{};if(Object.keys(A).length){SV.stats=SV.stats||{};for(const k in A){const a=A[k]||{},b=SV.stats[k]=SV.stats[k]||{rounds:0,best:null,h:{}};b.h=b.h||{};b.rounds=(b.rounds||0)+(a.rounds||0);if(a.best!=null)b.best=b.best==null?a.best:Math.min(b.best,a.best);for(const i in (a.h||{})){const x=a.h[i]||{},y=b.h[i]=b.h[i]||{n:0,s:0,a:0,b:0,p:0,g:0,d:0};for(const q in x)if(typeof x[q]=='number')y[q]=(y[q]||0)+x[q]}}SV.statsArch={}}SV.statsArchT=T;persist()}",1)]
for a,b,n in R:
  c=s.count(a);assert c==n,(c,a[:50]);s=s.replace(a,b)
open(f,'w',encoding='utf8').write(s);print('g26 ok')
