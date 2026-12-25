import sys,os
# G33: dźwięki z nagrań (audio/*.mp3) zamiast syntezowanych – odtwarza test_snd.js; bez pliku zostaje stary dźwięk
f=sys.argv[1];s=open(f,encoding='utf8').read()
G="const c=aud();if(!c||!SND.on)return;"
H=lambda c:"if(window.__smp&&("+c+"))return;"
R=[(" tree(){"+G," tree(){"+G+H("__smp('drzewo_liscie')")),
   (" splash(){"+G," splash(){"+G+H("__smp('woda_plusk')")),
   # trawa tylko na trawie; śnieg, asfalt i ziemia zostają po staremu
   (" land(){"+G," land(){"+G+H("season!='winter'&&!(disc&&window.__surf&&(window.__surf(disc.x,disc.y)||{}).kind=='asph')&&__smp('ladowanie_trawa')")),
   (" thr(){"+G," thr(){"+G+H("(disc&&disc.pd!=null)?__smp('lot',.7):__smp('wyrzut_snap')&&(setTimeout(()=>__smp('lot'),120),true)")),
   (" cheer(){"+G," cheer(){"+G+H("__smp('brawa')")),
   ("if(now-last<1600)return;last=now;const t=c.currentTime;","if(now-last<1600)return;last=now;"+H("__smp('kosz_trafienie')")+"const t=c.currentTime;"),
   ("function snd(k){try{if(typeof SND!='undefined'&&!SND.on)return;","function snd(k){try{if(typeof SND!='undefined'&&!SND.on)return;"+H("__smp(k=='trunk'?'drzewo_pien':'drzewo_liscie')")),
   ("want?(playing?.09:.13):0","want?(playing?.09:window.__smpMus&&!window.__smpOff?0:.13):0"),
   # odbicie od kosza przy putcie: było ciche (chains() nie istniało w tym miejscu), a czapka brzmiała jak drzewo
   ("if(cz){try{snd('trunk')}catch(e){}","if(cz){try{sfx.cap()}catch(e){}"),
   ("else{try{chains()}catch(e){}try{CS=","else{try{sfx.chains()}catch(e){}try{CS=")]
for a,b in R:
    assert s.count(a)==1,(s.count(a),a)
    s=s.replace(a,b)
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'test_snd.js'),encoding='utf8').read()
i=s.rfind('</body>');s=s[:i]+'<script>\n'+js+'\n</script>\n'+s[i:]
open(f,'w',encoding='utf8').write(s);print('g33 ok')
