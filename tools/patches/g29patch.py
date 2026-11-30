import sys
# G29: nowe tło menu, logo i ekran ładowania (grafiki z ChatGPT, gpt/start/)
f=sys.argv[1];s=open(f,encoding='utf8').read()
css="""<style>/* G29: grafiki startowe */
#menu{background:linear-gradient(rgba(6,16,10,.05),rgba(6,16,10,0) 22%,rgba(6,16,10,.35) 45%,rgba(6,16,10,.82) 75%,rgba(6,16,10,.95)),url(gpt/start/tlo-menu.webp) 50% 0%/cover no-repeat,#1d3522!important}
#v-main .logo h1{font-size:0!important;line-height:0!important;color:transparent!important;text-shadow:none!important;background:url(gpt/start/logo.webp) center/contain no-repeat;width:min(68vw,290px);height:calc(min(68vw,290px)*.425);margin:0 auto -4px!important;filter:drop-shadow(0 8px 18px rgba(0,0,0,.45))}
#v-main .logo h1 *{display:none!important}
#v-main .logo p{color:#fff!important;text-shadow:0 2px 6px rgba(0,0,0,.7)!important;opacity:.95}
#ld,#sload{background:linear-gradient(rgba(4,14,8,.25),rgba(4,14,8,.55) 55%,rgba(4,14,8,.85)),url(gpt/start/ladowanie.webp) center/cover no-repeat,#0d2418!important}
#ld .ldtip{backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
</style>
<link rel="preload" as="image" href="gpt/start/tlo-menu.webp"><link rel="preload" as="image" href="gpt/start/logo.webp">
"""
o2="function menuBg(){const mu=window.__MBG&&__MBG[season];"
assert s.count(o2)==1
s=s.replace(o2,"function menuBg(){try{const ms=$('menu').style;ms.setProperty('background-image','linear-gradient(rgba(6,16,10,.05),rgba(6,16,10,0) 22%,rgba(6,16,10,.35) 45%,rgba(6,16,10,.82) 75%,rgba(6,16,10,.95)),url(gpt/start/tlo-menu.webp)','important');ms.setProperty('background-size','cover','important');ms.setProperty('background-position','50% 0%','important');thumbs()}catch(e){}return;const mu=window.__MBG&&__MBG[season];")
i=s.find('</head>');assert i>0;s=s[:i]+css+s[i:]
old="CARDS.filter(c=>!c.lock&&c.k!='noc'&&!c.ev).length"
assert s.count(old)==1;s=s.replace(old,"CARDS.filter(c=>!c.lock&&c.k!='moje'&&c.k!='gpt'&&c.k!='lbnew').length")
js="<script>try{['gpt/start/ladowanie.webp'].forEach(u=>{const i=new Image();i.src=u})}catch(e){}</script>\n"
i=s.rfind('</body>');s=s[:i]+js+s[i:]
open(f,'w',encoding='utf8').write(s);print('g29 ok')
