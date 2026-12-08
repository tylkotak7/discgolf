import sys
# G31: bez licencjonowanych nazw dysków (Destroyer, Roc3, Aviar, Buzzz, Zone) – nowe nazwy, lot bez zmian
f=sys.argv[1];s=open(f,encoding='utf8').read()
R=[("n:'Winter Destroyer'","n:'Driver Borej'"),("n:'Autumn Roc3'","n:'Mid Mokosz'"),("n:'Glow Aviar'","n:'Putter Świetlik'"),
   ("Złoty Destroyer","Złoty Borej"),("Srebrny Roc3","Srebrna Mokosz"),("Brązowy Aviar","Brązowy Janus"),("n:'Turkey Buzzz'","n:'Turkey Ares'"),
   ("'Zone na approach i putt z metra – klasyka.'","'Putter na approach i putt z metra – klasyka.'"),("'Zone w torbie, spokój w głowie.'","'Dobry putter w torbie, spokój w głowie.'")]
R.append(("const groups=['Czapki','Koszulki','Dyski'];el.innerHTML","const groups=['Koszulki','Dyski'];el.innerHTML"))
R.append(("for(const i in OUT.cap){const o=OUT.cap[i];L.push({g:'Czapki',n:o[0],d:o[1],ok:o[2](),svg:avatarSVG(Object.assign({},c0,{cap:+i,hat:0}),true)})}","/* 08.12: czapki eventowe wyłączone */"))
R.append(("<i>'+(m.pl==1?'🥇':m.pl==2?'🥈':m.pl==3?'🥉':'🎖️')+'</i>","<i>'+(m.pl>=1&&m.pl<=3?'<img src=\"gpt/res/medal_'+['gold','silver','bronze'][m.pl-1]+'.webp\" alt=\"\" style=\"height:46px;width:auto;display:block;margin:0 auto\">':'🎖️')+'</i>"))
R.append(("<i>'+md[0]+'</i>","<i>'+(pl>=1&&pl<=3?'<img src=\"gpt/res/medal_'+['gold','silver','bronze'][pl-1]+'.webp\" alt=\"\" style=\"height:110px;width:auto;display:block;margin:0 auto\">':md[0])+'</i>"))
R.append(("if(C.wk&&C.wk.s&&C.wk.s.every(v=>v!=null))unlock('c_week');","if(C.wk&&C.wk.s&&C.wk.s.slice(0,EVS.length).every(v=>v!=null))unlock('c_week');"))
# 08.12: turnieje zaplanowane (test_tur.js) – dostęp do pokoi online, do 8 graczy
R.append(("let pend=false;\n async function act(a){","let pend=false;window.__onAct=a=>act(a);window.__ONf=()=>ON;window.__onRS=RS;window.__onEnter=(c,t,h,mx)=>{ON.tour=t;ON.host=h;enter(c);ON.max=mx||4;view()};window.__onSend=f=>send(f);window.__onSh=sh;\n async function act(a){"))
R.append(("if(act.length>=4){stat('Pokój '+c+' jest pełny (4/4)',true);pend=false;return}","if(act.length>=(r.max||4)){stat('Pokój '+c+' jest pełny ('+(r.max||4)+'/'+(r.max||4)+')',true);pend=false;return}"))
R.append(("ON.tour=!!r.tour;ON.host=false;","ON.tour=!!r.tour;ON.host=false;ON.max=r.max||4;"))
R.append(("'W pokoju ('+(P.length+1)+'/4): Ty, '","'W pokoju ('+(P.length+1)+'/'+(ON.max||4)+'): Ty, '"))
R.append(("md[i]+' '+r.n","(md[i]||(i+1)+'.')+' '+r.n"))
R.append(("rv:ON.rv||null};","rv:ON.rv||null,ts:window.__tsInfo?window.__tsInfo():null};"))
R.append(("Podaj ten kod znajomym (max 4 graczy).","Podaj ten kod znajomym (max '+(ON.max||4)+' graczy)."))
for a,b in R:
    assert a in s,a
    s=s.replace(a,b)
open(f,'w',encoding='utf8').write(s)
print('g31 ok')
