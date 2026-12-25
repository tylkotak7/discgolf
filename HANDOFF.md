# Discgolf PL – przekazanie do nowej rozmowy

Plik dla Claude'a w nowym oknie. Przeczytaj w całości przed pracą.

## 🔄 STAN NA 30.11.2026 (v281) – PRZECZYTAJ NAJPIERW
- v279: grafiki napisów wyników (tools/patches/test_gpt_res.js, gpt/res/*.webp).
- v280 (g28patch.py): putt szybszy o 5% i węższe zielone o 5% (test_gpt_putt.js); 47 dosadzonych drzew na dołkach 12–18 Nowego MB
  (test_gpt.js, blok „30.11: dosadzone”); dołek 2 Nowego MB par 4; Nowe MB w Top 5 menu; Świetlista noc = zwykłe pole na końcu,
  event zakończony 30.11 01:46 (NOC_END=1795999562163, rekordy od NOC_R0, nagroda Kometa liczona z okna eventu);
  kariera: tydzień 3 (od 3.12) Nowe MB, od tygodnia 4 losowe pole z ['zlotow','z22','miedzy','lubon','wrc','mznew'], seed = nr tygodnia, bez powtórki.
- v281: **Edytor map** (tools/patches/test_edit.js, wstrzykiwany przez g27patch.py): karta „🛠 Moje mapki” (layout 'moje', ostatnia).
  Mapki w localStorage `dg_mymaps` [{id,name,au,hs:[{t,b,c,m,par,fw,las,tr:[[x,y,r,typ]],rd:[{p,w}],rv:[{p,w}],pd:[[cx,cy,rx,ry]]}]}] we współrzędnych świata 360×560.
  Dołek do gry buduje `mkE()` (jak mk(), bez obracania; M = metry / odległość tee–kosz; staw/rzeka → h.water; las → forest fill, polana → h.noF).
  Rundy na mapkach nie zapisują Top 5/ducha/online (finish przywraca dg_top*). Monety za rundę nadal wpadają (do decyzji).
- v282: **Edytor etap 2 – Mapki graczy** (test_edit.js): zakładki Moje / Mapki graczy. Udostępnić można dopiero po przejściu całej mapki
  (m.ok = sig(m)); m.pub = id dokumentu, m.psg = sig wysłanej wersji. Firestore: `mapy` (doc 'mp-<uid>-<id>': kind:'map', hs jako JSON-string,
  n, par, len, au, uid, pl zagrania, rs/rn oceny, c0, sg) i `mapy_sc` (kind:'msc', map, n, s, t, at). Jeśli reguły odrzucą te kolekcje,
  fallback do `kariera` z polem kind. Oceny 1×/mapkę (localStorage dg_mrated). Top 5 mapki: najlepszy wynik na nick.
  Poprawka: pamięć dołków (IndexedDB dg_maps) pomija layout 'moje' (g28patch.py), bo klucz był layout|nr dołka.
- v283 (g29patch.py): logo, tło menu i ekran ładowania z ChatGPT (gpt/start/*.webp); menuBg() zawsze daje nowe tło (bez sezonów); licznik pól pod logo liczy też noc, bez Moich mapek.
- v284: edytor – długość dołka = odległość tee–kosz × skala E.sc (Normalna .25 / Duża .42 m na jednostkę), suwak usunięty; stare mapki bez sc przeliczane w syncLen(); mkE: M = E.sc || m/d.
- v285: stare Międzybłocie (layout 'miedzy') usunięte z CARDS w g28 (Nowe MB na jego miejscu, Top 5 i pula kariery bez niego).
  **Nowy Luboń (test)** – tools/patches/test_lubon.js (w release przez g27): layout 'lbnew', gpt/lb1–lb5.webp (obrazki 1024×1536),
  dołki 1–5 = Luboń 1–5 (te same długości). Drzewa: ręczne `solo` [pieńX,pieńY,koronaX,koronaY,rx,ry] + `DET` = korony lasu
  wykryte z obrazka (skrypt /home/claude/t/treedet2.py: tekstura std>15 ∩ wielokąty `woods`, upakowanie kół na distance transform).
  Rundy bez rekordów. Następne: obrazki Lubonia 6–18 od użytkownika → potem pełne pole jak Nowe MB.
- v287 (06.12): g30patch.py – menu: 4 główne pola (zlotow, mznew, lubon, lbnew), potem Moje mapki (EDYTOR), bonus: z22, wrc, noc (c.bonus, etykieta „🎁 BONUS n”).
  test_gpt_amb.js: promienie słońca + kurz (nakładka #sunfx, mix-blend screen), liście z trafionych drzew zostają na trawie (własny PRNG – nie ruszać Math.random przy starcie, test fizyki ma ziarno!).
  applyFit: min. wysokość drzewa max(6 m, 1+3·rxi/K) – dysk leci 4–5 m. Putt: wiatr i drzewo na linii zwężają zielone, ogólnie −10%/+10% szybciej, tolerancja +4 px, lag max 120 ms.
  test.py: czeka aż dysk stanie (wait_for_function !disc) zamiast 9 s.
- v288 (06.12): **Nowy Luboń pełne 18 dołków** (layout 'lbnew', nazwa „Luboń”, rekordy dg_toplbn, Top 5, kariera). gpt/lb6–lb18.webp, dane w test_lubon.js `H2`
  (tee/kosz dopasowane do namalowanych, drzewa z tools/treedet_lubon.py – tekstura minus woda minus ścieżki). Stary Luboń = „Luboń klasyczny” w bonusie.
  g30patch.py: w menu tylko Złotów, Luboń (lbnew), Nowe Międzybłocie + kafelek „🎁 Bonus” (okno: Luboń klasyczny, Złotów 22, WRC, Świetlista noc, Moje mapki/edytor).
  selLayout poprawiony (karty po data-ci). Kto miał wybrany stary Luboń – przełączany raz na nowy (dg_lbsw).
- v289/v290 (07.12): Luboń – pień DET na y+min(50,0.9r), filtr hitboxów na trawie; g3body: drzewo z miejsca startu ignorowane (wyrzut), 10% przelot przez koronę.
- v291 (07.12): Bonus tylko z22/wrc/noc/moje; bez Archiwum Top5; reset rekordów ARCH_T=6.12 23:55 (dg_rst1207b); kariera tygodniowa (let CRES, pula 3 głównych, lato); bez zimy/jesieni; statystyki: główne→bonus→klasyczne.
- v292 (07.12): test_bag.js – zamiast firm BR={kum} (3 używane dyski od kumpla, zwrot 30🪙 za dokupione firmy, okienko dg_kum1), g31patch – nazwy bez licencji (Borej, Mokosz, Świetlik, Janus, Ares); flightDemo 100% vs 85%; kariera: CRES stały 7.12 (rating/medale zostają), 1 turniej tygodnia na polu z puli (pick w≤3 lbnew), medal tylko top3; statystyki bez klasycznych (HID ukryte). Uwaga: make_test_gpt wycina skrypty g28/g30 – test = kopia index.html.
- v293 (07.12): test_bag.js – nazwy tylko dla .drow[data-bid=base]; dyski od kumpla 95%; LTD bez st dostają st z t (zaokr. do 5%), opisy d generowane. test_ach.js – puchary gpt/ach/<id>.webp (44 z 57, reszta emoji).
  **Nowy Złotów** (test_zlotow.js, layout 'zlnew', nazwa „Złotów”, dg_topzn, gpt/zl1–zl12.webp, woda 8/9); stary = „Złotów klasyczny” w Bonusie.
  Menu MAIN=[zlnew,lbnew,mznew], Top 5 tylko te 3; „Graj online”; #bchip ukryty gdy wybrana firma; mznew nazwa „Międzybłocie”.
  Nowy sezon rankingu: ARCH_T=Date.UTC(2026,11,6,23,45), lokalne dg_top* raz kopiowane do *_arch1207 i czyszczone (dg_rst1207).
  Putt: lag max 45 ms, tolerancja 1 px od 15 m (3 px bliżej).
- Złotów gotowy – kolejne pola w nowej grafice wg życzenia (paczki wysłane 06.12), potem Nowy Złotów jak Nowy Luboń.
- Do decyzji: monety za rundy na mapkach graczy (teraz wpadają normalnie).

## 🔄 STAN NA 29.11.2026 (v276) – PRZECZYTAJ NAJPIERW
Ta sekcja jest aktualna; niżej są starsze notatki (część opisów, np. „jeden plik z blokami PNNN”, jest już nieaktualna).

### v278 (30.11.2026): Nowe Międzybłocie 18 dołków (par 63), roller, Tap in, animacja w Bagu.

### v277 (30.11.2026) – Nowe Międzybłocie w grze
- Łatka `g27patch.py` (ostatnia w PY): wstrzykuje test_gpt*.js z `window.__GPT_REL=1`. W trybie wydania osobne pole `layout='mznew'` „Nowe Międzybłocie” (karta po Międzybłociu, miniatura gpt/miedza.webp), rekordy `dg_topmn`, ranking `sc_mznew`, statystyki CN2.mznew. Stare Międzybłocie (MZ, 18 dołków) bez zmian. Postać 3D, putt z paskiem (Przygotuj→PUTT), menu Postać (kolor koszulki, numer), chorągiewka, mniejszy dysk działają na wszystkich polach.
- Wersja testowa dalej: `python3 tools/make_test_gpt.py` → discgolf_TEST_gpt.html (pole 'gpt', bez rekordów).

### Jak budować i wypuszczać
- Źródło prawdy: `tools/base_v214.html` + łatki w `tools/patches/` (JS `pNNN.js` – każdy plik zawiera własne `<script>…</script>`; PY `*patch.py` – podmiany tekstu w gotowym HTML). Lista i kolejność jest w `tools/release.py`.
- Nigdy nie edytuj `index.html` ręcznie (poza tablicą `CHG` – patrz niżej), bo release go nadpisze.
- Szybki build do testów:
  `python3 tools/build.py OUT.html <JS z listy release.py>` potem każdy PY patch z listy po kolei na OUT (pętla w bashu czytająca listy z release.py).
- Wydanie: najpierw dopisz linię do `const CHG=[['Aktualizacja dd.mm.rrrr',[...]],…]` w `index.html` (release ją przenosi), potem
  `timeout 590 python3 tools/release.py NNN --no-chg` → buduje `_out.html`, wynosi grafiki (`tools/extract.py` → katalog `a/`), testuje (`tools/test.py` przez lokalny serwer http), podmienia `index.html`, `sw.js`, HANDOFF. Szukaj „WYNIK: ✅”.
- Commit + `git -c push.negotiate=true push origin HEAD`.
- Grafiki: od v273 wszystkie duże `data:base64` lądują w `a/<sha12>.<ext>` (sw.js: osobna pamięć `dg-assets`, cache-first). HTML ~1,3 MB.

### Zasady od użytkownika (ważne)
- Zawsze screeny przed/po i wyraźne „wypchnij/wrzuć/tak” przed pushem.
- „Co nowego”: krótko, konkretnie, bez procentów; zmiany z jednego dnia w jednym wpisie z datą.
- Najpierw sprawdź kod, potem proponuj.
- Testuje na telefonie z wersji na GitHub Pages.

### Ostatnie zmiany (v259–v276)
- Street (p196.js): 12 dołków – 10 OSiR (bieżnia, dzieciaki grające w piłkę z okrzykami), 11 Osiedle Wschód (cyrk), 12 Liceum (Fara ze stożkowym hełmem, boisko; v271 mapa przesunięta `mkP(K,235,330)`, kosz P(440,1395)). Rekwizyty ulic (`propPlan`/`drawProps`), Gang Kukiriniarzy na hulajnogach (dołki 1,3,6,10), `__nearBld` (bez liści/ptaków przy uderzeniu w dom).
- Grafika: atlas drzew z GPT (p225, `__TS`), tekstury terenu i dachów (p226 + g19, `__TX2`, logika w `window.__g19`), sprite'y (p227, `__SPR`: ławki, latarnie, kaczki, łabędź, wiewiórka, sarna, ptaki, dyski w sklepie).
- Ładowanie: animowane budowanie dołka (p219 `__ensA`), ekran przy zmianie pory roku (p218), tło menu z gotowych obrazków `__MBG` (g23, assets `tools/assets/mbg_*.w64`) – start ~2,5 s zamiast ~45 s (v272; g10 boot czeka na tło menu, nie na BGC).
- Roller ACE 5% (p220), usunięte Kronos/Weles (p223, zwrot monet), czipy online przezroczyste nad koszem (p224).
- Statystyki: Eagle/Albatros wg par (g22). Archiwum z datą wyniku (g25).
- Sezony: `ARCH_T` (g24) = 26.11.2026 05:00 od tej daty (wcześniej 17.11) – Top 5 od nowa, starsze w Archiwum; noc liczona od `NOC_T0`. Statystyki pól liczą się od `STAT_T`=17.11 i NIE zerują się z sezonem (g26; P84 zamiast archiwizować scala `SV.statsArch` z powrotem).
- Kariera: tygodnie od czwartku 05:00 (`WK0`, `wkNow()`). Sezon 3 (wkNow()==2, 26.11–03.12) = Luboń zimą, 2 turnieje (p228). Kolejny sezon trzeba dopisać podobnie (bez wpisu wraca domyślny Złotów). Kariera bierze dołki z `CARDS[k].hl()` (g24). Rating się nie zeruje.

### TEST grafiki GPT (29.11) – `discgolf_TEST_gpt.html`
- Osobny plik (index.html bez zmian). Budowa: `python3 tools/make_test_gpt.py` = index.html + `tools/patches/test_gpt.js`. Obrazki w `gpt/` (1024×1536, rozciągnięte na W×H).
- Pole `layout='gpt'` „Na miedzy · TEST” (4 dołki: MZ 1, 2, 3 „Leśny korytarz” – drzewa `forestTrees` spisane ręcznie z obrazka 29.11, oraz 5; wcześniej 3 dołki z gry od GPT, użytkownik robił je w ChatGPT na bazie zrzutów naszych dołków Międzybłocia; kolejne mapki dosyła).
- Tło: hook `build3` (h.img), bez water3/prebuild. Drzewa 3D z GPT (`firstTreeHit`: pień + korony z wysokością lo/hi) w jednostkach GPT 41×70; wysokość dysku = `altNow(d)*0.19` m. Pień: odbicie, korona: dysk spada. `h._col=[]` (bez kół 2D). Woda potoku: getter `h.water` aktywny tylko w step (nie rysuje się). Dołek 2: OB `obF` x<8.4/41·W.
- Model 3D zawodnika (29.11): `tools/patches/test_gpt_avatar.js` = avatar.js z GPT (WebGL2, `gpt/golfer.glb` 3 MB, animacje Backhand/Walk) + hook `window.__draw2v` (gra wszędzie, menu dalej 2D). Mapowanie: celowanie T=.042+.96·siła, rzut 1.0→1.25→1.70, putt/FH przez style, chód yaw=-P.A (GPT ma tu odwrócony znak), rzut yaw=π·.49−A (FH .64). Dodatki: oddech (Chest), cieszynka ręce w górę (P.cel 'up'/'fist'), kolor koszulki = SHIRT[c.shirt] (przebarwienie tekstury). `window.__old3d=1` wyłącza.
- Dołek „Nad potokiem” (29.11): dosadzone 4 drzewa na obrazku (kopie małego drzewa z tego obrazka, miękka maska + dopasowanie koloru; skrypt jednorazowy) + kolizje w streamTrees, dodany brakujący świerk [344,293]. Obrazek `gpt/potok.webp?v=2` (cache).
- Dołek „Przy stawie” (MZ 4, 29.11): obrazek `gpt/staw.webp`, 40 drzew `pondTrees`, staw = woda (elipsa px 655,98 r 225×62), par 3, 58 m; kolejność pola: Na miedzy, Przy drodze, Leśny korytarz, Przy stawie, Nad potokiem.
- Dołki 12–18 (30.11): mz12–mz18.webp (obrazki 1–7 od użytkownika = dołki 18,17,16,12,15,14,13, dopasowane korelacją z mapami). Drzewa na torze z pomiaru, ściany lasu generowane (siatka 72×68 px, granice xl/xr(y), seed=nr dołka). Na mz14 zamalowany kosz namalowany przez GPT. Pole ma 18 dołków.
- Dołki 8–11 (30.11): mz8–mz11.webp, drzewa w całości z pomiaru (fromFit → applyFit), woda: ponds[[cx,cy,rx,ry]] i brooks[[[x,y,r]…]] w px obrazka; 11 dołków w polu; auta na „Pod szosą”. Chorągiewka mała na obręczy kosza (pole 13 px, flaga 4–8 px).
- Korony z pomiaru (29.11 noc): applyFit(arr,{idx:[pieńX,pieńY,koronaX,koronaY,promX,promY]},shrink) – px obrazka 1024×1536, liczy x/y pnia, rx, lo/hi i własny klaster `t.cl` (firstTreeHit: tree.cl||profile). Zrobione: dołek 1 (5 drzew na torze), dołek 6 (19 drzew, reszta rx×0,85; pnie 31–33 były zapisane w miejscu korony). Tak robić kolejne dołki.
- Hitboxy vs perspektywa (29.11): dysk na wysokości z m jest rysowany z/0,19·1,42 ≈ 7,5 px świata wyżej; GPT-owe dołki pasują, na ręcznie spisanych (las, staw, szosa, aleja) wysokości koron były ~2× za duże → lo/hi ×0,5 (szosa ×0,55, brzozy aleja ×0,65). `?hit=1` rysuje teraz bryły koron w rzucie ekranowym; window.__HITS loguje uderzenia (do 300). Przy nowych dołkach sprawdzać skryptem hits_sweep (wachlarz rzutów + naniesienie punktów).
- Dołki 6–7 (29.11): „Przy szosie” (MZ6, par 4, 146 m, `gpt/szosa.webp`, 49 drzew szosaTrees, staw=elipsa 985,915 r150×265, auta po szosie w life) i „Brzozowa aleja” (MZ7, par 3, 68 m, `gpt/aleja.webp`, 55 drzew alejaTrees – brzozy z koroną ×0,62, strumyk `brook` łamana jako woda). Pole ma 7 dołków.
- Optymalizacja (29.11 wieczór): postać 3D – bufor gotowych klatek FR (do 90, klucz z kwantyzacją T 0,035 s, yaw 0,06), render max ~30/s; przyczyna przycięć na telefonie: „GPU stall due to ReadPixels” przy kopiowaniu WebGL→2D. Putt czytany z chwili dotyku: Animation.currentTime − (now − event.timeStamp).
- Uwagi z testu ChatGPT (29.11): wynik rzutu z przyczyną (window.__cause: pień/gałęzie/auto, dopisywane do pill „Rzut:”), woda/OB „· rzut X m”, podgląd hitboxów `?hit=1` (elipsy koron, pnie, lo–hi, wysokość dysku). Kształty lotu zmierzone: BH prosto fade w lewo, hyzer łuk w lewo, anhyzer w prawo, flex prawo→środek; FH lustrzanie (d.h=hand) – OK. Toma celowo bez drzew (leci wysoko).
- Model 3D kobiety (29.11): `gpt/golfer-female.glb` (2,6 MB, ten sam szkielet i animacje Backhand/Walk, 1 siatka). loadGolfer(URL) bierze OSTATNIĄ siatkę/skin/teksturę; runnery RUNS.m/f, kobieta ładowana leniwie przy c.g=='f', przebarwienie koszulki osobno (TF/TINT).
- Numer na koszulce (29.11): z boku zamalowywane tylko piksele cyfry (alfa bez zmian), reguła koszulki: r>14, r>g·1,22, b>g·1,15, b>r·0,5 (łapie ciemne fałdy, nie łapie czerwonego dysku). SV.char.num (0–99, domyślnie 67), pole „Numer na koszulce” w menu; stary numer zamalowany interpolacją poziomą, nowy wpisany fontem Arial Black ×0,74 (boksy NB w test_gpt_menu.js, w px klatki 259/242). Tylko menu, nie model 3D.
- 29.11 wieczór: kobieta w menu (`gpt/zawodniczka.webp`, c.g=='f'), menu Postać przycięte do Nick/Postać/Koszulka (reszta opcji ukryta, bo grafika ich nie obsługuje); chorągiewka wiatru przy koszu (drawFlag w life, wektor wx/wy, wszystkie pola w teście); teepady dorysowane w tło (h.pad, 17×25 px świata) na Na miedzy/Przy drodze/Nad potokiem; +1 drzewo na Przy drodze [291,176] (droga.webp?v=2); dymek NPC: textAlign='left' (gra zostawiała center).
- Menu Postać (29.11): `tools/patches/test_gpt_menu.js` – grafika zawodnika od użytkownika `gpt/zawodnik.webp` (3 klatki: przód/bok/tył, przezroczyste tło), koszulka przebarwiana na SHIRT[c.shirt] (fioletowe piksele), stuknięcie obraca. Czapka NIE przebarwiana (łapało twarz). Płótno: style inline !important (reguły gry `canvas{flex:1 1 0…}` ściskały do 0). Dysk w locie ×0,8 (DSC, skala wokół punktu na ziemi, al/DSC). Putt: strefa min(.17, .30−.24f).
- Życie na polu (29.11): `tools/patches/test_gpt_life.js` – auta po drogach (Przy drodze: prosta x=176 px, Nad potokiem: łamana), rysowane w hooku drawParts, 2 pasy, 35–70 km/h; dysk nisko (<1,6 m) w aucie = odbicie + klakson. NPC „Zbychu” na drodze przy Na miedzy (px 242,1150), rysowany starą postacią 2D (`window.__draw2vOld`, P musi mieć pola sw,cr,lean,hd,step,heel,idle,putt,run,showDisc,A,cel,jump,walk), dymek z tekstami o forhendzie, pokazowy zamach FH, reakcja na rzut (global `hand`<0 = FH).
- Po trafieniu w drzewo (29.11): `d.fall` – dysk nie skacze wysokością (altNow nadpisane): gałęzie = spadek z wysokości trafienia (vz −1,1), pień = małe podbicie (vz .15–.72) i opadanie; w trakcie pomijany oryginalny step. Dysk chowa się pod koronami jak u GPT (hook discAt3: łatka korony z obrazka rysowana na dysku, gdy dysk jest za pniem i niżej niż hi). Potok: +2 drzewa [219,405],[209,461], obrazek ?v=3.
- Reakcja drzew jak u GPT (29.11): pień = odbicie zależne od kąta + dźwięk „tok” (snd('trunk')) + wióry kory (PART puff) + lekkie drganie korony; gałęzie = dysk traci ~90% prędkości z losowym odchyleniem, szelest, mocne trzęsienie korony + liście (FX leaf + treeHit). Trzęsienie: wycinek obrazka tła wokół korony (crown = pień − (lo+hi)·0,47 w górę) rysowany z przesunięciem sin·exp w hooku `drawParts` (SHK, 1,2 s).
- Putt z paskiem (29.11): `tools/patches/test_gpt_putt.js`. Dwa kroki: PRZYGOTUJ (żółty, wskaźnik stoi na 0) → PUTT (zielony, wskaźnik rusza; blokada 350 ms na podwójne stuknięcie). Numer na modelu 3D odpuszczony (tekstura pocięta na fragmenty UV, „67” rozbite). Panel #ptm (wskaźnik) na środku, przycisk #ptb osobno niżej (top 66%); wskaźnik = animacja CSS ptmv (transform, alternate), wynik liczony z WIDOCZNEJ pozycji (getComputedStyle), nie z zegara. Panel przy 5–25 m (≤5 m zostaje Tap in), automatycznie putter (di=0, przywraca poprzedni po wyjściu z zasięgu) + postawa putta w 3D (`__pst`, animacja `__pa`). Strefa 30%→6%, okres 1,5→0,6 s, losowe położenie strefy. Trafienie: dysk naprowadzany na kosz (`pm`), zaliczenie ≤1,1 m. Pudło: dysk po prostej do punktu `pt` (za krótko/za mocno + bok ≥ max(1,7 m, 16px·M), bo gra łapie w koszu do 13 px!). Siła puttera: pw=.09+m·.91/48.
- Bez Top 5 (przywraca dg_topz) i bez sendOnline. Docelowo: tryb obrazka dla dołków + model drzew 3D w grze.

### Plan optymalizacji kodu (uzgodniony 24.11)
1. ✅ Grafiki do osobnych plików (v273).
2. Gotowe tła dołków jako obrazki (wejście na dołek prawie od razu) – NASTĘPNY.
3. Scalenie łatek w moduły (rysowanie świata ~53 nadpisania `drawWorld`, `load` ~39) – etapami, z testem.
4. 88 `setInterval` → jeden zegar.
5. Jeden plik źródłowy na pole.

### Narzędzia testowe (w sandboxie, poza repo)
Playwright + Chromium; skrypty robiłem w /home/claude/t (sw.py – zrzut dołka Street, tl.py – oś czasu startu). W nowej rozmowie trzeba je odtworzyć: ustaw localStorage dg_onb/dg_name/dg_chg/dg_tut/dg_tut2/dg_swok, czekaj aż zniknie `#boot`, a w grze na `$('ld').style.display=='none'&&!bgBusy&&!window.__ensBusy`.

## Projekt
- Gra: polski 2D discgolf w przeglądarce (telefon), widok z góry.
- Repo: `tylkotak7/discgolf` (GitHub Pages: https://tylkotak7.github.io/discgolf/)
- Firebase: projekt `discgolf-8c7ad` (Firestore; z sandboxa niedostępny – testy na mocku).
- Cała gra to jeden plik `index.html` (~1,3 MB). Poprawki dopisywane są jako bloki
  `<script>/* PNNN: opis */ ... </script>` przed ostatnim `</body>`, z wzorcem
  `const _x=fn; fn=function(){...}` (hooki). Ostatni numer: **P203** (P203: miejska mini mapka Street; płotki `U.fences`/`U.gates` bez kolizji; ścieżka rowerowa = road z `bike:1` (OB, czerwona, rowerzyści, dymek `__say`) – drawDGPMap/karta). P202 (P202: Street – uderzenie w dom/latarnię/parasol/Neptuna → dymek mieszkańca zamiast ptaków; hak w treeFX przez build.py) (P201: Street – wypychanie dysku z budynków; Top 5 na Start ma WRC Street przez wpis w LS w build.py) (P200: naprawa kariery – stare C.div spoza DIVS, który ma teraz tylko 'Open').
- `3d/index.html` – osobny test 3D (czysty WebGL2, własne shadery), kafelek „ZŁOTÓW 3D BETA”.

## Zasady pracy (od użytkownika)
- Odpowiadaj po polsku, krótko i konkretnie.
- Zawsze `git pull` przed edycją (użytkownik pracuje w kilku oknach).
- Każde wypchnięcie: podbij wersję w `sw.js` (`discgolf-vN`) i w
  `<meta name="dgv" content="N · dd.mm.yyyy">`. Ostatnia: **v302**.
- „Co nowego” (`const CHG=[...]`): własne, krótkie zdania, bez procentów. Nie wpisuj tam
  rzeczy, o które użytkownik prosił, by ich nie ogłaszać (np. ukryty panel 6666, teksty NPC).
- Eksperymenty / duże zmiany grafiki → najpierw plik TESTOWY (np. `discgolf_TEST_x.html`)
  + screen przed/po; wypychamy dopiero po akceptacji. Drobne poprawki map – od razu.
- Zrzuty użytkownika: czerwone = dodaj drzewa, żółte = usuń, niebieskie = ścieżka.
- Weryfikacja: Playwright (Chromium jest w sandboxie), zrzuty 390×845.
- Commit kończy się linijkami Co-Authored-By / Claude-Session z przypomnienia systemowego.

## Kluczowe elementy kodu
- Świat W=360×H=560, `h.M` = metry/piksel, `KSf()`.
- Tło dołka: `build3(h,wn)` (raytraced heightfield, RS=2), cache `BGC`, `bgOf(h,wn)`,
  `ensureBG`. Jesień: `AUT3`. Woda rysowana w `water3(h,wn)` + P186 (kaustyka, piana, kręgi).
- Pola: `ZL` (Złotów 12), `Z22`, `MZ` (Międzybłocie), `window.LB` (Luboń, dane w bloku
  „const D=[...]”), `TRN`. Event `noc` = Złotów nocą (P183–P185).
- Kafelki pól: `CARDS`, `renderCards()`, miniatury `window.THB` (lato) + P192 (jesień/zima liczone).
- Dyski: `discs[0..2]`, sklep `LTD` (pola: v=zasięg, st=stabilność, t, p=cena, ev, led).
  Plecak: do 3 kupionych na rodzaj + dysk firmy (`__bag2`, P178). Fade zależy od `D.st`.
- Roller: `rollPlan` – do +10 m vs zwykły rzut.
- OB poza mapą: rzut z miejsca wylotu (P182).
- Ciemna plansza: strażnik pętli (P191), tryb zgodności `dg_cpu` (P188–P190), diagnostyka
  `__dgDiag()` w zgłoszeniach.
- Online: `window.__ONX`, pokoje w `pokoje`, wyniki `sc_<layout>`, auto-powrót do pokoju (P179).
- Ukryty panel: Opcje → kod **6666** (statystyki, zgłoszenia z kolekcji `bugi`).
- Archiwum rankingu: `ARCH_T = 17.11.2026` (Top 5 „nowy sezon”).

## Pola w Wągrowcu (v215, beta, kod **777**)
- P195: kałuże jesienią (woda, nie pod drzewami; w mieście brak kałuż).
- P196: **Street Wągrowiec** – silnik miejski w `build3_` (hook `h.urb`, elewacje SIDE 7–12, bruk, asfalt,
  parkingi `U.lots`, trawniki `U.grass`, kamienice `rowHouses`, `bRect`, auta `parkRow`). Ulica = OB (poza `noOB`),
  ściany odbijają (`_col` z flagą `w`), fontanna = woda. Dołki 1 Rynek, 2 Bydgoska → parking Biedronki, 3 Janowiecka (Łąkowa → Netto), 4 PKP nad torami → Makaronowy Raj, 5 Kościuszki → bar Latający Smok (+ paczkomat). Tory: `U.rails`, OB-strefy: `U.obp`, napisy: `U.labels`, auta zawsze w skali rynku (`U.cs=1/U.sc`), obrócony teepad `teeA`, schody `U.stairs`, podpisy budynków `lbl`.
  Mapowanie: współrzędne px ze zrzutu Google Maps → świat przez `mkP(K,X0,Y0)`. Dołki 6 Neptun/Club Wenus (jezioro `U.lake` → paski `h.rivers`), 7 Aquapark → rondo, 8 Leśniczówka, 9 Łakin (piramida `pyr`, kolumna `col`, pomnik `statue`). Tryb parkowy `U.park` (trawnik, `paths`, `dirt`, `courts`, las z bazowego wypełnienia + `noF`). Życie (live): przechodnie/rowery/auta z `U.roads`/`U.paths`/`U.walk`, pociąg na `U.rails[1]` (odbija dysk), kaczki `U.ducks`. Rynek: latarnie `U.lamps`, parasole `U.umb`, stragany `stall`; ulica na 1 nie jest OB. v222: OB w locie `U.flyOB` (nieużywane – na 2 zamiast tego budynki), ekran ładowania Street: tabliczka „WRC Wągrowiec” z własnym emblematem, `cleanRows` usuwa kamienice wchodzące na ulice/inne budynki, kolory dachów `rc`, myjnia `wash`, dystrybutory `pump`, wigwam `wig`, ognisko `U.fire`, pomosty `U.piers`, jezioro malowane z `U.lake` (rivers tylko do gry), pomnik Neptuna i kolejka do Pączkarni rysowane na żywo, piramida schodkowa.
- P197: **Orle Wągrowiec** – 13 dołków z discmap (WRC111), `OD=[...]` (len, par, punkty px, wm = szerokość w m,
  slope (używa wbudowanego h.slope .93/1.06 + slopeTxt), mound, bigTree, road, md = mando). Rundy beta nie liczą się do Top 5 / online.

## Zadania do zrobienia (stan 22.11.2026)
1. ✅ Kałuże jesienią – zrobione (P195, v215).
2. ✅ WRC Street (Wągrowiec) – 9 dołków, od v225 bez bety, ranking od v239 od nowa: layout 'wrc' (stary 'street' migrowany), lokalnie `dg_topwrc`, online `sc_wrc` (stare sc_street/dg_topsw nieużywane). Orle Wągrowiec – 13 dołków, UKRYTE w menu (kod w P197 zostaje), opis wyżej
   w „Pola w Wągrowcu”. Dalsze poprawki wg uwag użytkownika; gdy wyjdą z bety → własny Top 5 i ranking online.
3. **Grafika** – kierunek „malarski / złota godzina” (test: złote światło, chłodne cienie);
   rozważyć Three.js dla ładniejszej grafiki (w widoku z góry / 2.5D, nie pełne 3D).
   Test „złota godzina” istnieje jako plik testowy (nie w grze).
4. ✅ **Postać** – P198 (v227): nowy model `__draw2` dla menu i gry (gra przez `__draw2v` wpięte w P90 po translate), fryzury 0–8, `ss` styl koszulki, `num`, `eye`; mruganie, miny, chód, reakcje. Patche P90 w `p90patch.py` (sesja 22.11).
5. Pomysły odłożone: tygodniowe misje, Putting League, wskaźnik celności puttów,
   pojedynek z duchem znajomego, Liga Wągrowiec, sekcja „przerwane rundy” w panelu 6666,
   (✅ v228: pasek „Aktualizacja” przeniesiony nad dolne menu, mały avatar z nowego modelu, emblemat WRC na tabliczce Street – P199).


### P204 – grafika (v242)
W build3_ (g2patch.py, nakładany po p90patch): źdźbła trawy po h.urb (wykrycie trawy po kolorze, fairway jaśniejszy i krótko skoszony), chłodne cienie (poza TREEM), saturacja + split-toning przed tone-mappingiem, słabsza nakładka złotej godziny. Wyłącznik: window.__G2=false.

### v243–v244
- p204.js: granica 'za mocno' w koszu z tee +2%.
- g3patch.py (w build3_, wyłącznik window.__G3=false): pod koronami widać pień (brzoza biała) i zacienioną trawę zamiast pionowej ściany liści.
- p206.js + g4patch.py: lądowanie wg podłoża (window.__surf: trawa/śnieg/asfalt/ziemia), bez konfetti 'puff', plusk z kręgami, ślad sunięcia (d.gnd).
- Kolejność budowy: build.py (p195–p204, p206) → p90patch → g2patch → g3patch → g4patch, potem CHG + dgv + sw.js. Przed pushem zawsze test, czy strona się ładuje (smoke.py).

### v245
- g5patch.py (wyłącznik window.__G5=false): wyostrzenie tła (unsharp luma), mocniejsza i szersza wydeptana ścieżka (WRm), przetarta trawa przy koszu (2–9 m) i przed tee, maska trawy bg._gm.
- p207.js: fale wiatru na trawie (soft-light, kierunek/siła z wa/ws), bez zimy, wieczoru i pola noc. Tylko obraz – kolizje bez zmian.
- Kolejność: build.py (p195–p204, p206, p207) → p90 → g2 → g3 → g4 → g5.

### v246
- p208.js: okno pokoju (#onsh .rm2) – kod z Kopiuj/Wyślij (link ?pokoj=KOD dołącza automatycznie), 4 miejsca graczy, własny przycisk startu #onplay2 (oryginalny #onplay ukryty), ✕ w rogu. Znajomi (#onfr, #frs): avatar ze statusem, bilans z dg_ohist (w–l), w pokoju „Zaproś”, usuwanie po przytrzymaniu.
- Kolejność: build.py (p195–p204, p206–p208) → p90 → g2 → g3 → g4 → g5.

### v247
- g6patch.py: Luboń 5 (wpis /* 5 */ w P163) – droga (roads w:8), bez drzewa [205,300], kosz innego dołka (deco bkx 58,432), kłoda logArt, teepad oldTee(46,100) w stronę kosza, przerzedzony korytarz tamtego dołka (filtr h.trees + h.noF). Kolejność: … → g5 → g6.

### v248
- g7patch.py (P209): dyski kolegów online (LV w P132) – kolor wg kolejności w ON.peers, nick, smuga (window.__PTR). Kolejność: … → g6 → g7.

### v249
- p210.js: dźwięki otoczenia (window.__AMB: kos, zięba, rudzik, kukułka, dzięcioł, wrony, wróble, gołębie, kaczki, klakson, pociąg), sfx.bird zależny od miejsca/pory, zima: wrony/dzięcioł, Street: szum miasta + pociąg (window.__trainOn z p196). p206: przywrócony sfx.land przy lądowaniu.
- Kolejność: build.py (p195–p204, p206–p208, p210) → p90 → g2 → g3 → g4 → g5 → g6 → g7.

## ⚙️ Budowanie (od v249)
Źródła łatek są w repo: `tools/` (base_v214.html, patches/, build.py, release.py, test.py, README.md). Nowa wersja: `python3 tools/release.py NNN "Tytuł" "linia"…` – buduje, testuje i dopiero wtedy podmienia index.html. Nie edytuj index.html ręcznie, bo następne zbudowanie to nadpisze – zmiany rób w łatkach.

### v252
- p213.js: następny dołek budowany w tle (asynchroniczna kopia build3_ z przerwami co ~22 ms; wynik identyczny z build3 – sprawdza test.py krok 6). Start 2,5 s po wczytaniu dołka. ensureBG czeka na trwające budowanie tego samego dołka. Przejście na kolejny dołek ~0,15 s zamiast ~5 s.

### v253
- p213: budowanie następnego dołka startuje dopiero w hole() (po trafieniu, w czasie gratulacji), kawałki po ~45 ms – w trakcie gry brak spadku FPS (zgłoszenie po v252).

### v258
- p215: rewanż z akceptacją (ON.rv {t,s:want|no,by} wysyłane w stanie gracza – g11patch dopisuje rv do send()), okienko #onrv, start przez hosta gdy wszyscy ✅ i nikt ❌.
- g11patch: wolniejsze cienie chmur (live3).
- p216: opcja „Zapamiętuj mapy w telefonie” (dg_mapcache, domyślnie off) – IndexedDB dg_maps, webp .9 + _col/_fill/_sil (RLE), max 100 dołków, klucz wersja|pole|dołek|zima|pora|pogoda.
- p213: usunięte budowanie po trafieniu (zamulało animację ACE); zostaje __b3a i __prebuild.
- v295 (08.12): Kariera bez karty nocy (.kcc.nocc ukryte); putt: rant = zewnętrzna połowa zielonego (err>.5), 50% odbicia: łańcuchy 0,8–2,6 m / czapka 7–11 m (hook w hole + step putta); zw ×0.9 (>15 m) / ×0.8 (≤15 m); 6 postaci gpt/postac_{f,m}{0-2}.webp + maska koszulki _m.png (SV.char.v), numer na piersi, avatarSVG nadpisany (głowa z grafiki); okienko kumpla tylko w menu; test.py fizyka bez losowych drzew.
- v296 (08.12): test_gpt_avatar.js – canvas 320, kontur (cull FRONT + ol=.016), toon/rim światło w fragment shaderze, animacja na żywo poza idle (LIVE), cache 60 klatek.
- v297 (08.12): putt – czerwony słupek (RW=zw*.24 na środku) gdy przeszkoda (blocked) albo wiatr ≥4 m/s → pudło (gałęzie/zawiało), info pod paskiem; test_ptr.js – Trening putta (layout ptr, 10 stacji na grafikach Złotowa, drzewo dorysowane na 5 m, naturalne na 10/18 m, BON); monety za cudzą mapkę (dg_mcoin, raz dziennie, max 30); CARDS bez zlotow/lubon/miedzy; test.py fizyka na z22 (wzorzec 433).
- v298 (08.12): 8 postaci gpt/postac_{f,m}{0-3} (zip od usera), BB zaktualizowane, Wygląd 4 przyciski; czapki eventowe wyłączone (#spcap ukryte, grupa Czapki usunięta z gabloty – g31).
- v299 (08.12): test_gpt_life.js – auta/NPC po nazwie dołka tylko gdy layout=='mznew' (Złotów 2 też ma nazwę „Przy drodze”).
- v299 (08.12, c.d.): gpt/life/car_*.webp (auta przemalowane multiply), ROAD/WALK kluczowane 'pole|nazwa', Złotów 12 droga za koszem + teksty kierowcy (CLINES), przechodnie npc_*.webp na ścieżkach; medale gpt/res/medal_*.webp (gablota+szatnia, g31); #end tło round_bg.webp; THB.ptr thumb_ptr.webp; c_week działa z 1 turniejem.
- v299: czerwone słupki putta po bokach (zc±zw/4, szer. zw*.09).
- v300 (09.12): test_tur.js – turnieje w kalendarzu (pokoje/T-KOD lub kariera/pk-T-KOD, kind:'sched', st, L, rd, ppl ≤8), lobby #tsbox, okienko #tspop od st-2min do st+15min, window.__TSch (NIE __TS – zajęte przez drzewa), wiele rund, tabela .tsend, nagrody 100/60/30 (dg_tspaid); g31 – window.__ONf/__onEnter/__onSend/__onSh/__onRS, pokój max 8 (ON.max), ts w send().
- 18.12 (test v300): putt – igła ×1.3 wolniej (okna trafienia były 33–70 ms), rant tylko zewn. 15% (err>.72), czerwone słupki na zc±.35zw; window.__puttLast do diagnostyki.
- v301 (25.12): g32patch.py + test_hud.js (musi być ostatnim skryptem). HUD: #thr/#thrp = wybór rzutu (klika ukryte przyciski #sh), #hudtop; camUpdate/fitScreen: przesunięcie hs i skala ks (min .84), żeby kosz i tee mieściły się między paskami; hole(): pudło z d.pt nie zalicza; showView: layout sprawdzany w CARDS zamiast ORD (menu odpalało stary Złotów); putt: lie ustawiane na kosz dopiero po hole().
- v302 (26.12): g33patch.py + test_snd.js – dźwięki z plików audio/*.mp3 (ElevenLabs), window.__smp(nazwa,głośność) wołane na początku sfx.* i snd(); bez pliku gra stary dźwięk syntezowany. Losowanie wersji ma własny generator (nie Math.random). Pętle: las (gra), melodia_menu (menu, zamiast MUS). Tabela głośności S i L w test_snd.js, wyłącznik window.__smpOff=1, podgląd window.__smpLog. Rant przy putcie: sfx.chains()/sfx.cap().
