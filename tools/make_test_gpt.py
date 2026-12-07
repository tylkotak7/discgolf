# Buduje discgolf_TEST_gpt.html = index.html + tools/patches/test_gpt.js (przed ostatnim </body>)
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s=open(os.path.join(R,'index.html'),encoding='utf-8').read()
p=open(os.path.join(R,'tools/patches/test_gpt.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_avatar.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_putt.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_life.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_menu.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_res.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_gpt_amb.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_edit.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_lubon.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_zlotow.js'),encoding='utf-8').read()+'\n</script>\n<script>\n'+open(os.path.join(R,'tools/patches/test_bag.js'),encoding='utf-8').read()
j=s.find('<script>window.__GPT_REL=1</script>')
if j>=0:
    k=s.rfind('</body>')
    s=s[:j]+s[k:]
i=s.rfind('</body>')
if i<0: i=len(s)
s=s[:i]+'<script>\n'+p+'\n</script>\n'+s[i:]
open(os.path.join(R,'discgolf_TEST_gpt.html'),'w',encoding='utf-8').write(s)
print('ok',len(s))
