import sys,os
# G27: Nowe Międzybłocie – osobne pole (layout mznew, rekordy dg_topmn, ranking sc_mznew), grafika GPT, drzewa 3D, postać 3D, putt z paskiem, menu Postać, chorągiewka
f=sys.argv[1];s=open(f,encoding='utf8').read();D=os.path.dirname(os.path.abspath(__file__))
R=[("layout=='noc'?'dg_topn':'dg_topz'","layout=='noc'?'dg_topn':layout=='mznew'?'dg_topmn':layout=='lbnew'?'dg_toplbn':'dg_topz'",1),
   ("layout=='orle'?'Orle Wągrowiec':'Złotów DiscGolfPark'","layout=='orle'?'Orle Wągrowiec':layout=='mznew'?'Nowe Międzybłocie':layout=='lbnew'?'Luboń':'Złotów DiscGolfPark'",1),
   ("miedzy:['Międzybłocie',()=>MZ,'dg_topm'],","miedzy:['Międzybłocie',()=>MZ,'dg_topm'],mznew:['Nowe Międzybłocie',()=>window.GPTH||[],'dg_topmn'],lbnew:['Luboń',()=>window.LBH||[],'dg_toplbn'],",1)]
for a,b,n in R:
  c=s.count(a);assert c==n,(c,a[:50]);s=s.replace(a,b)
js=['test_gpt.js','test_gpt_avatar.js','test_gpt_putt.js','test_gpt_life.js','test_gpt_menu.js','test_gpt_res.js','test_gpt_amb.js','test_edit.js','test_lubon.js']
inj='<script>window.__GPT_REL=1</script>\n'+''.join('<script>\n'+open(os.path.join(D,n),encoding='utf8').read()+'\n</script>\n' for n in js)
i=s.rfind('</body>');assert i>0
s=s[:i]+inj+s[i:]
open(f,'w',encoding='utf8').write(s);print('g27 ok')
