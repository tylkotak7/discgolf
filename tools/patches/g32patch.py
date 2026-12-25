import sys,os
# G32 (v301): nowy HUD (test_hud.js – musi być ostatnim skryptem) + poprawki: menu gubiło pole, zła odległość po putcie
f=sys.argv[1];s=open(f,encoding='utf8').read()
R=[("if(v=='main'&&!playing&&!ORD.includes(layout)&&layout!='trening')","if(v=='main'&&!playing&&!CARDS.some(c=>c.k==layout)&&layout!='trening')"),
   ("4500);disc=null;lie={x:h.b[0],y:h.b[1]};try{sfx.chains()}","4500);disc=null;try{sfx.chains()}"),
   ("try{hole()}catch(e){console.warn('putt hole',e)}return}","try{hole()}catch(e){console.warn('putt hole',e)}lie={x:h.b[0],y:h.b[1]};return}")]
for a,b in R:
    assert s.count(a)==1,(s.count(a),a)
    s=s.replace(a,b)
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'test_hud.js'),encoding='utf8').read()
i=s.rfind('</body>');s=s[:i]+'<script>\n'+js+'\n</script>\n'+s[i:]
open(f,'w',encoding='utf8').write(s);print('g32 ok')
