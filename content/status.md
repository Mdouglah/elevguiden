# Status: nya Elevguiden

Läs tillsammans med `content/plan-hela-elevguiden.md` i början av varje arbetspass. **Pågående uppdrag:** `content/plan-resten.md` (omgång 23–40: NO, SO, teknik och moderna språk, från Mustafa 2026-12-24). Uppdateras efter varje omgång.

**Senast uppdaterad:** 2026-12-30 (**omgång A5 klar och därmed hela omgång A, 485 delar. Jämförelsen av matematik, svenska och engelska åk 7–9 med Lgr22 är klar: `content/kursplan-ma-sv-en.md`. Upplägg för omgång D (20 ämnen) är godkänt: `content/plan-omgang-d.md`. Hela omgång D (D1–D6) är byggd och publicerad: 826 lektioner och 505 delar. Omgång B1 är klar och publicerad i båda apparna: Fast, flytande och gas (kemi 5), Densitet och partiklar (fysik 7), Kolhydrater, proteiner och fetter (kemi 8). Omgång B2 är klar och publicerad i båda apparna: El och magnetism (fysik 9), Klimatzoner i världen (geografi 6), Östersjöväldet (historia 6). Omgång B3 är klar och publicerad i båda apparna: Levnadsvillkor i världen (geografi 9) och Olika villkor i världen och FN (geografi 6, godkänd av Mustafa 2026-12-29). Omgång B4 är klar och publicerad i båda apparna: Hinduism och buddhism, en första bild (religionskunskap 6) och Inriktningar i kristendom, islam och judendom (religionskunskap 8, godkänd av Mustafa). Därmed är hela omgång B klar. Omgång C1 är klar och publicerad i båda apparna: Varmt och kallt (fysik 5), Var kommer energin ifrån? (fysik 6), Skal och armering (teknik 6). Omgång C2 är klar och publicerad i båda apparna: Sårbara platser (geografi 8), Skriv en teknisk rapport (teknik 8), Satelliter och navigering (teknik 9). Omgång C3 är klar och publicerad i båda apparna: Hur visas religion i film och nyheter? (religion 6), Från en kyrka till många (religion 9). Därmed är hela omgång B och C klara. Nu finns 844 lektioner och 523 delar. Inget nytt är beslutat, vänta på Mustafas klartecken**; omgång A2 klar; omgång A1 klar; engelska åk 4, 5 och 6 publicerade; NO åk 4–9, SO åk 4–9 och teknik åk 4–9 och spanska åk 6–9 publicerade; tyska åk 6–9 publicerade; franska åk 6–9 publicerade; omgång 40 klar och publicerad: uppdraget i plan-resten.md är genomfört)
**Skillen:** norvay-pedagogik 1.17 (projektkopian i LektionsGuiden).

## Var arbetet står
- ~~**Omgång 1 – hela appen**~~ (klar 2026-12-20, grenen `ny-elevguiden`). **STANNA: vänta på Mustafas synpunkter på förhandsvisningen innan omgång 2.**
  - Ramen: alla årskurser 4–9, 14 ämnen, 244 områden och 448 delar från Lektionsguiden, i samma ordning (`innehall/struktur.js`, skapas med `node scripts/bygg-struktur.mjs`). Moderna språk visas som Spanska, Tyska och Franska (åk 6–9). Praktiska ämnen är inte med (beslut A1).
  - Motorn (avsnitt C): "Vad kan du redan?", tre tysta spår per del, byte av spår efter två fel efter ledtråd eller tre rätt i rad, stjärnor efter andel gjorda uppgifter, uppläsning bara med lokala röster, ordförklaringar, skrivmodul med modelltext i tre versioner och checklista.
  - AI borttagen: `api/feedback.js`, anropen och texten om Anthropic. Meddelandet i Livet i skolan har kvar checklistan och "Kopiera texten".
  - Kontrollskriptet `scripts/kontrollera-elevguiden.mjs` – godkänner allt.
  - Exempel: matematik åk 7, Taluppfattning och tals användning – delarna *I vilken ordning räknar vi?* (med skrivuppgift) och *Räkna med negativa tal*. 4 uppgiftsfunktioner per spår och del, 8 uppgifter per omgång, 6 frågor i "Vad kan du redan?".
  - Livstemana ligger oförändrade i `innehall/livsteman.js` (görs om i omgång 14). Kontrollskriptet varnar för nivåord där tills dess.
  - Andra blicken (en agent som inte skrivit innehållet, alla uppgiftsfunktioner körda 20 000 gånger): rättat – växeluppgiften kunde ge negativt svar, Alex svar kunde råka vara rätt, appen kraschade om Lektionsguiden får en ny del (visas nu som "Kommer snart", kontrollskriptet varnar), "Visa lösningen" efter ledtråd räknas nu som signal för spåret under, tre svarsalternativ i stället för två, felförklaringarna slutar med en ledande fråga, "Försök N blev inte heller rätt" är bytt mot "Inte än". Kvar som förut: meningen om lejonet som behöver flera försök (från temat Våga göra fel) – se fråga 10.
  - Förhandsvisning testad i mobilstorlek, ljust och mörkt läge: startsidan, åk 4 (allt Kommer snart), åk 7 matematik, "Vad kan du redan?", båda delarna, byte av spår, stjärnor, resultat och skrivuppgiften. Inga fel i konsolen, inga anrop utanför appen.
  - Det gamla innehållet ligger i `gammalt/` (ak7–9, matte7–9, sprak7–9, skrivuppgifter, engelska regler). Det laddas inte av appen men används när innehållet flyttas in i omgång 2–13. Inget är slängt.
- ~~**Omgång 2 – matematik åk 4**~~ och ~~**omgång 3 – matematik åk 5**~~ (klara 2026-12-21): alla 6 områden och 36 delar per årskurs, i `innehall/matematik-ak4.js` och `innehall/matematik-ak5.js`.
  - Skrivna av underagenter som en fil per område i `arbete/delar/`, ihopslagna med `node scripts/sla-ihop.mjs` (flyttade sedan till `arbete/klara/`). `arbete/` sparas inte i git. OBS: rättningarna nedan är gjorda direkt i `innehall/`, så filerna i `arbete/klara/` är gamla och ska inte slås ihop igen.
  - Andra blicken (864 uppgiftsfunktioner, 2 000 körningar var): inga räknefel. Rättat: "1 + plural" (till exempel "1 kulor"), lösningar som sa "det första problemet" trots blandade alternativ, orimliga tal (bord 9 m på skala 1:100, gem som väger 10 g, myra 4,5 cm, 5 dl ris per person, joggning 24 km/h), "en tåg", "en suddgummi", "skola b", "hon" för namngivna elever i uppgifterna, ett programmeringsalternativ som också var rätt.
  - Appen: stora tal (1 000) bryts inte längre mellan två rader (hårt mellanrum när text visas; elevens egen text ändras inte – `esc` och `escRaw` i verktyg.js).
  - Förhandsvisning: åk 4 och 5 i mobilstorlek, ljust och mörkt läge, "Vad kan du redan?", en del med ledtråd och felsvar. Inga fel i konsolen, inga anrop utanför appen.
- ~~**Omgång 4 – matematik åk 6**~~ (klar 2026-12-22): alla 6 områden och 36 delar i `innehall/matematik-ak6.js` (432 uppgiftsfunktioner).
  - Instruktionen till underagenterna har fått avsnittet "Vanliga fel från granskningen" (plural, rimliga tal, ordning på alternativ, genus, flyttal).
  - Andra blicken (2 000 körningar per funktion): inga räknefel, alla logikpussel har exakt en lösning. Rättat: "1 grader/minuter/böcker", glas med 20 dl saft (nu "kanna"), en planka på 19,5 m, ett felalternativ (1C) som betydde samma sak som rätt svar (C1), lösningar som sa "den tredje …" trots blandade alternativ, konstiga meningar ("väntar sig sannolikheten", "i varje bord").
  - Förhandsvisning: alla 48 frågor i "Vad kan du redan?" utan fel, gradskiva och våg i ljust och mörkt läge i mobilstorlek, inga fel i konsolen.
- ~~**Omgång 5 – matematik åk 7 (resten)**~~ (klar 2026-12-22): algebra, geometri, sannolikhet och statistik, samband och förändring och problemlösning (10 delar) i `innehall/matematik-ak7.js`. Hela åk 7 har nu innehåll.
  - Flyttat från `gammalt/matte7.js`: ALG7 f1, f3, g2, g3, u2, u3 (förenkla uttryck), STAT7 g1–g3, f1, f3, u1, u2, u3 (lägesmått; u2 med huspriser i stället för veckopeng), ALG7 f2 och u1 (generalisera), samt cirkeluppgiften GEO.u2 från `gammalt/ak7.js`. Kvar i `gammalt/` utan plats: ALG7 g1 (talföljd, liknar generalisera) och STAT7 f2 (variationsbredd – finns inte i lektionen om lägesmått). Inget är slängt.
  - Cirkeln: svaren räknas med π ≈ 3,14 och uppgiften säger "avrunda inte" (lektionen avrundar till en decimal, men appen skulle annars räkna 28,3 som fel när svaret är 28,26).
  - Andra blicken: inga räknefel. Rättat bland annat: uppgifter där rätt svar alltid var detsamma (lägesmått, uthyrning, cirkel i kvadrat), en mening som avslöjade svaret, "1 bussar/biljetter/plåtar", "två krona", otydliga träddiagram för skärmläsare. Instruktionen har fått punkten "Samma rätta svar varje gång".
  - Förhandsvisning: alla 30 frågor i "Vad kan du redan?" utan fel, vinkelfigur i mörkt läge i mobilstorlek, inga fel i konsolen.
  - Smått: `sla-ihop.mjs` skriver ibland en dubbel slutmarkering, som tas bort nästa gång skriptet körs. Ofarligt.
- ~~**Omgång 6 – matematik åk 8**~~ (klar 2026-12-22): alla 6 områden och 12 delar i `innehall/matematik-ak8.js`.
  - Flyttat från `gammalt/matte8.js`: POT8 g1–g3, f1, f3, u1 (potenser), VOL8 g3, f1, f2, u1, u2 (volym), PROP8 u1–u3 (blev lösningar att granska). Från `gammalt/ak8.js`: AL u3 och f2 (formler), statistikens andel i procent och frågan om y-axel som börjar på 90 (vilseledande diagram), skoltimmen SKT g1, g2, f3, u1 och tre av frågorna (ungefär hur många).
  - Kvar i `gammalt/` utan plats: POT8 f2, u2, u3 (grundpotensform, negativ exponent – hör till åk 9, flyttas i omgång 7), VOL8:s vinkeluppgifter och PROP8 g1–f3 (täcks i åk 7), statistikens lägesmått (åk 7), SKT g3, f1, f2, u2 (skatt och nettolön), AL och EQ på åk 7-nivå. Inget är slängt.
  - Andra blicken: inga räknefel. Rättat bland annat: = där det ska vara ≈, en ledtråd som påstod "tio gånger" fel, en graf som inte gick att lösa med skärmläsare (aria-label har nu värden), dubbla felsvar, uppgifter med för få varianter, "ett djurpark", "gånga", ungefär 60 felförklaringar som nu slutar med en ledande fråga, en ledtråd i PlingPlong som nämnde tal utanför programmet.
  - Förhandsvisning: alla 36 frågor i "Vad kan du redan?" utan fel, programkort i mörkt läge och Pythagorasfigur i ljust läge i mobilstorlek, inga fel i konsolen.
- ~~**Omgång 7 – matematik åk 9**~~ (klar 2026-12-22): alla 6 områden och 12 delar i `innehall/matematik-ak9.js`. **All matematik åk 4–9 har nu innehåll** (36 områden, 144 delar).
  - Flyttat från `gammalt/matte9.js`: ROT9 g1–g3, f1, u3 (kvadratrötter), ROT9 f2, f3, u1, u2 och POT8 f2, u2, u3 (grundpotensform), PYT9 f3 och u3 (likformighet), FF9 g1, f1–f3, u1 (ränta och lån). Från `gammalt/ak9.js`: FN f1–f3, g2, g3, u1–u3 (räta linjen), SA g1, f3, u1–u3 (simulera slumpen), PL u1–u3 (välja strategi).
  - Kvar i `gammalt/` utan plats (finns redan i åk 7–8): PYT9 g1–g3, f1, f2, u1, u2 (ren Pythagoras), FF9 g2, g3, u2, u3, SA g2, g3, f1, f2, PL g1–g3, f1–f3. Inget är slängt.
  - Andra blicken hittade fem innehållsfel som är rättade: en låneavgift som kunde bli −50 kr, = där det skulle vara ≈ i en procentuppgift, en lösning som kallade √0,49 irrationell, ett motexempel som inte passade talen, "summan" om en produkt. Dessutom bland annat bindestreck som minus, × som gånger, "en träd", "grönta", "1 kaniner", ett exempel om en elev som kommer i tid (nu en busslinje) och felförklaringar utan ledande fråga.
  - Kvar (ofarligt): några uppgifter har två felsvar som råkar bli samma tal, så bara den första förklaringen visas.
  - Förhandsvisning: alla 36 frågor i "Vad kan du redan?" utan fel, figur i mörkt läge i mobilstorlek, inga fel i konsolen.
- ~~**Omgång 8 – svenska åk 7**~~ (klar 2026-12-22): alla 5 områden och 10 delar i `innehall/svenska-ak7.js`, 27 fasta uppgifter per del. Skrivuppgift i 9 delar (inte i Sök smartare).
  - Appen: ny knapp "Lyssna på texten" under lästexter (planen C5: uppläsning på all text), och radbrytningar syns i "Visa ett exempel".
  - Flyttat från `gammalt/ak7.js`: "Sista bussen" (kortad och ändrad: Margit arbetar på ett kafé, så Noah följer inte med en okänd vuxen hem), Saras tisdag, plånboken, vändpunkt, gestaltning, blandad tidsform. Från `skrivuppgifter.js`: berattande-2 (kortad). Från `sprak7.js`: choklad, stor bokstav och komma i mejl. Från `gammalt/ak8.js` källkritik: säljaren som berömmer sin egen produkt och den gamla undersökningen om mobilvanor (använd inte dem igen i åk 8).
  - Kvar i `gammalt/` utan plats: ordklasserna, uttryck (idiom), synonymer och motsatsord, tj- och j-ljud, kolon och repliker, flera läsfrågor och lasforstaelse-2, källardörren, grodan med mera. Det mesta fick plats i omgång 15.
  - Andra blicken: inget fel facit, men 17 ändringar: två faktafel om lånord (omelett är från 1800-talet, köpman är inte säkert lånat), "kloster" hade två försvarbara svar, modelltexter som inte följde sin checklista, repliker som nu står på egen rad, en omtvistad uppgift om skator.
  - Förhandsvisning: alla 270 uppgifter visade i mobilstorlek och mörkt läge utan fel, uppläsningen av lästext använder en lokal svensk röst, inga fel i konsolen.
- ~~**Omgång 9 – svenska åk 8**~~ (klar 2026-12-22): alla 5 områden och 10 delar i `innehall/svenska-ak8.js`, 27 fasta uppgifter och en skrivuppgift per del.
  - Appen: knappen Lyssna hamnade utanför kortet i mobilen när frågan hade ett långt ord. Den lägger sig nu under frågan. Radbrytningar syns i skrivuppgiftens text.
  - Flyttat från `gammalt/ak8.js`: utredande text (UT_*), källkritik (KK_*; energidryckerna blev en mobilladdare). Från `sprak8.js`: delar av TA_* (debatt, leda samtal) och bin-texten (tre korta källor). Från `gammalt/ak9.js` argumenterande: AR_GRUND tes, mening som tes, motargument, "för det första", avslutning; AR_FORD Därför-luckan, bemötande, personangrepp, rubrik; AR_UTM uppbyggnad, starkaste argument, starkaste avslutning (använd inte dem igen i åk 9). Från `sprak7.js`: två synonym- och motsatsuppgifter och tre uttryck.
  - Kvar i `gammalt/` utan plats: satsdelar (SD_*), resten av presentationerna (TA_*: blick, tempo, nervositet, bildspel; kan passa i åk 9 Hålla ett tal), övriga synonymer och uttryck. Det mesta fick plats i omgång 15.
  - Till omgång 10: "Ljuset i fönstret" i `gammalt/ak9.js` låter en ung person gå ensam hem till en okänd granne och måste skrivas om.
  - Andra blicken (två granskare): inget fel facit. 19 ändringar, bland annat två sakfel: riksdagen fattade beslutet om minoritetsspråken i december 1999 (det gäller från år 2000), och "i samarbete med" räcker inte som reklammärkning. Fakta om minoritetsspråken är kontrollerade mot språklagen, minoritetslagen och riksdagen.
  - Förhandsvisning: alla 270 uppgifter och 36 frågor i mobilstorlek och mörkt läge utan fel. Alla 2 268 uppgifter i appen kontrollerade så att inget sticker ut.
- ~~**Omgång 10 – svenska åk 9**~~ (klar 2026-12-22): alla 5 områden och 10 delar i `innehall/svenska-ak9.js`, 27 fasta uppgifter och en skrivuppgift per del. **All svenska åk 7–9 har nu innehåll.**
  - Appen: långa ord och webbadresser i lästexter bryts, så att de inte sticker ut i mobilen.
  - Flyttat från `gammalt/ak9.js`: "Ljuset i fönstret" (AN_*, omskriven: Elin går till läsecirkeln på biblioteket, inget hembesök och inget dödsfall), logos, pathos och ethos (AR_FORD), tre språkriktighetsfrågor (SV_*). Från `sprak8.js`: TA_* (blick, tempo, bildspel, öva högt, kroppsspråk). Från `sprak9.js`: motivera, jämföra och resonera (SO_*), dialekt, sociolekt, lånord och falska vänner (NO_*). Från `skrivuppgifter.js`: 9-svenska-analys-2 och 8-svenska-presentera-2.
  - Kvar i `gammalt/` utan plats: resten av språkriktigheten (var/vart, sin/hans, än/en), skolorden, grannspråken. Det mesta fick plats i omgång 15.
  - Andra blicken (två granskare): inget felmarkerat svar. 29 ändringar, bland annat fyra uppgifter där ett annat svar gick att försvara, ett svarsalternativ som stod två gånger, ett citat som var kapat så att betydelsen ändrades (just det som delen varnar för) och en uppgift som kopplade namn till hemspråk. Fakta om språkhistoria är kontrollerade med sökning.
  - Förhandsvisning: alla 270 uppgifter, 36 frågor och 10 skrivuppgifter i mobilstorlek och mörkt läge utan fel.
- ~~**Omgång 11 – engelska åk 7**~~ (klar 2026-12-22): alla 3 områden och 6 delar i `innehall/engelska-ak7.js`, 27 fasta uppgifter per del, 5 skrivuppgifter på engelska (inte i Listen for gist and detail).
  - Appen: uppläsningen byter röst mellan svenska och engelska inom samma uppgift (fältet `optLang`, språket i lästexten och `skriv.lang`), och don't och don’t räknas som samma svar.
  - Hörövningar: bara röster som finns på enheten används. Saknas engelsk röst (som på Mustafas dator) visas texten i stället. Skolans IT kan lägga till engelsk röst i Windows språkinställningar.
  - Flyttat från `gammalt/ak7.js`: "The New Girl" (kortad), delar av verbtiderna, de falska vännerna actually och eventually. Från `sprak7.js`: hörtexterna BIKE, TRIP och AHMED, do/does, frågeord och did. Från `skrivuppgifter.js`: verbtider-2 och korta-texter-2 (eleven får hitta på). Från `sprak9.js` varlden: Kanada, Storbritannien, Indien, pyjamas, lingua franca (använd inte dem igen i åk 9).
  - Kvar i `gammalt/` utan plats: orden om skola, mat, känslor och hem, övriga falska vänner, fragor-2, resten av verb- och frågeuppgifterna. Det mesta fick plats i omgång 15.
  - Andra blicken: inget felaktigt svar. 11 ändringar, bland annat två verbluckor där även dåtid var rätt, en artikel som avslöjade svaret och "could" där det ska vara "opened". Fakta om engelska i världen är kontrollerade med sökning.
  - Förhandsvisning: alla 162 uppgifter i mobilstorlek och mörkt läge, både med och utan engelsk röst, utan fel.
- ~~**Omgång 12 – engelska åk 8**~~ (klar 2026-12-22): alla 3 områden och 6 delar i `innehall/engelska-ak8.js`, 27 fasta uppgifter och en skrivuppgift på engelska per del.
  - Flyttat från `gammalt/ak8.js`: fler-verbtider (nya meningar om miljö och jobb), sömntexten (nedkortad) och beskrivande. Från `sprak8.js`: delar av hörförståelsen och de artiga fraserna. Från `skrivuppgifter.js`: faktatext-2 och beskrivande-2 (platsen får vara uppdiktad).
  - Kvar i `gammalt/` utan plats: vardagsfraser (kafé, get well soon, congratulations), uttryck som "a piece of cake", flera korta hörövningar och några verbuppgifter (ever, for five years). Det mesta fick plats i omgång 15.
  - Andra blicken: inget felaktigt svar. 13 ändringar, bland annat att panten på plastflaskor kom 1994 (burkar 1984) och en nyhetstext som sa emot sig själv. Siffrorna om pant, matsvinn, återvinning och sömn är kontrollerade med sökning. Pantsiffran gäller 2025 och kan behöva uppdateras.
  - "Vad kan du redan?"-frågorna i åk 7 och 8 är genomlästa i huvudsessionen (visa.mjs skriver inte ut dem).
  - Appen: sifferuppgifter godtar nu svar med enhet, till exempel 20 kg, 5 dl och £13 (gäller alla ämnen, även matematik). Förut räknades 20 kg som fel.
  - Appen: långa områdesnamn i sökvägen överst är vänsterställda i mobilen.
  - Förhandsvisning: alla 162 uppgifter i mobilstorlek, ljust och mörkt läge, med och utan engelsk röst, utan fel.
- ~~**Omgång 13 – engelska åk 9**~~ (klar 2026-12-23): alla 3 områden och 6 delar i `innehall/engelska-ak9.js`, 27 fasta uppgifter och en skrivuppgift på engelska per del. Därmed är alla skolämnen klara.
  - Flyttat från `gammalt/ak9.js`: argumentera, if-satser med would, jämförelser, passiv form och berättelsen om cykeln (omskriven: Omar söker inte upp en okänd person på egen hand). Från `sprak9.js`: delar av hörförståelsen, brittisk och amerikansk engelska, högtider. Från `skrivuppgifter.js`: de fyra skrivuppgifterna för åk 9.
  - Kvar i `gammalt/` utan plats: if-satser med will och med fakta (cond1, cond0), fler brittiska och amerikanska ordpar, några hörövningar och detaljfrågor. Det mesta fick plats i omgång 15.
  - Andra blicken (två granskare): 16 ändringar, bland annat en fråga där det rätta svaret inte svarade på frågan, en lucka med två möjliga svar och ett felaktigt godkänt svar. Fakta om barnkonventionen, skolår, uniform och högtider är kontrollerade med sökning. Uniform i de flesta skolor i Irland och Skottland är bara delvis bekräftat.
  - Granskningsutskriften visa.mjs tar nu med "Vad kan du redan?"-frågorna.
  - Förhandsvisning: alla 162 uppgifter i mobilstorlek, ljust och mörkt läge, med och utan engelsk röst, utan fel.
- ~~**Omgång 15 – Ord och språkregler**~~ (klar 2026-12-23, Mustafas svar på fråga 18: "Egen plats i appen"): ett eget område sist i svenska och engelska åk 7, 8 och 9, 13 delar och 354 övningar.
  - Svenska: Ordklasser, Synonymer och uttryck, Stavning med sj, tj och j (åk 7); Satsdelar, Komma, kolon och repliker (åk 8); De, dem, sin och hans, Ord som ofta blandas ihop (åk 9). Engelska: Everyday words, False friends (åk 7); Everyday phrases, English expressions (åk 8); If sentences, British and American English (åk 9).
  - Områdena finns inte i Lektionsguiden. De står i `innehall/egna-omraden.js`, som ändras för hand och laddas efter `struktur.js`. Kontrollskriptet stoppar om en ny lektion i Lektionsguiden får samma id.
  - Ämnessidan och områdessidan har en egen mening för det här området, eftersom det inte hör till en lektion.
  - Andra blicken: inget fel facit, 9 ändringar i svenskan och 23 i engelskan. Alla övningar provade i mobilstorlek i ljust läge, samma övningar före rättningarna i mörkt läge, utan fel.
  - Slås upp igen vid behov: SAOL/SO gick inte att läsa maskinellt, så uttryckens betydelser är inte kontrollerade direkt mot ordboken.
  - Kvar i `gammalt/` och inte med i appen: stor och liten bokstav (delvis i åk 7 Formellt och informellt), grannspråken, enstaka ord och hörövningar som liknar sådana som redan finns.
- ~~**Omgång 14 – livstemana**~~ (klar 2026-12-23): sex teman i två versioner, `innehall/livsteman-ak4-6.js` och `innehall/livsteman-ak7-9.js`. Gemensamt (hjälprutan, pluggplanen) i `innehall/livsteman.js`. Den gamla versionen ligger i `gammalt/livsteman.js`.
  - Eleven väljer först årskurs 4–6 eller 7–9. Valet sparas inte. Framsteg för åk 7–9 ligger kvar under samma nycklar i `progress.life`, åk 4–6 har `m-` framför.
  - Minst 6 frågor (ledande fråga vid fel svar) och 5 situationer per tema, ordförklaringar, mer uppläsning.
  - Stjärnorna: en för frågorna, en för situationerna, en för målet. Hur eleven svarar i situationerna ger inga poäng längre (beslut 5 i planen).
  - Livstemana har inga dolda spår och inget "Vad kan du redan?": personliga situationer ska inte nivåbedömas. De två åldersversionerna är anpassningen.
  - Kontrollskriptet kontrollerar nu livstemana (avsnitt 6): alla teman, svar, ordförklaringar, nivåord.
  - Andra blicken: inget farligt råd, 15 ändringar, främst att 112 och en vuxen nämns på fler ställen. Skollagen 6 kap. 10 och 10 a §§ i ny lydelse (SFS 2026:1096, från 1 augusti 2026) är läst.
  - Tillägg efter Mustafas ja till fråga 24–28 (2026-12-23): Ditt Ecpat även i åk 4–6, vad någon hemma får veta (båda), att inte vilja leva (åk 4–6), hedersförtryck och stödlinjen Rätt att välja (åk 7–9), "uppdrag" mot pengar (båda, med en egen situation i åk 7–9). Källor: polisen.se, rattattvalja.se, dittecpat.se, lästa 2026-12-23. Ditt Ecpat anger ingen nedre åldersgräns.
  - Fakta som kan ändras och bör kontrolleras varje år: Rätt att välja 020-57 70 70 (dygnet runt), BRIS 116 111, Självmordslinjen 90101, Ditt Ecpat 020-112 100 (stängt nätter och helger), Ungarelationer.se (kvällar), 114 14, skollagens regler om kränkningar.
  - Förhandsvisning: alla 12 teman genomspelade från början till mål i mobilstorlek, utan fel.

### Fyra beslut av Mustafa, införda 2026-12-23
- **Avrundning (fråga 17):** cirkeluppgifterna i åk 7–9 godkänner svar avrundade till en decimal. Instruktionen är "Använd π ≈ 3,14. Du får avrunda till en decimal." Det är den meningen som slår på regeln (`enDecimal` i `verktyg.js`, används i `isCorrect` i `index.html`).
- **Ingen engelsk röst (fråga 20):** då visas "Den här enheten har ingen engelsk röst. Läs texten i stället." ovanför hörtexten.
- **"Påhittad" (fråga 13):** ordet är borttaget ur matematiken i åk 4–5. Bussen i medelfart-uppgiften i åk 5 fick samtidigt rimliga farter (förut kunde den köra 12 km/h).
- **Snabblån (fråga 16):** tre nya uppgifter i Ränta och lån åk 9, en per spår, plus en mening i genomgången och en ordförklaring. Lånen är 2 000–6 000 kr med 18 eller 20 % ränta och månadsavgift. Ingen familj eller egen ekonomi nämns. Kostnaden är alltid lägre än lånet.

### Fyra beslut av Mustafa 2026-12-23 som inte kräver någon ändring
- **Thanksgiving (fråga 22):** meningen om sorg över förlorad mark står kvar.
- **Växelkurs åk 6 (fråga 14):** Elevguiden behåller riktiga valutor, fast lektionen har påhittade.
- **Delad skoldator (fråga 11):** ingen ändring nu. Mustafa kan fråga lärare om eleverna delar datorer.
- **Används skrivuppgifterna (fråga 12):** Umami ska inte räkna dem. Mustafa kan fråga lärare.

### Bytet är gjort 2026-12-23
- Livstemana lästes och godkändes av Mustafa, även de fem tilläggen. Därefter sa Mustafa ja till att publicera.
- Nya Elevguiden ligger på `main` (f0327b4). Den gamla versionen är a34f0bd, om vi behöver gå tillbaka. Då måste också startsidans texter tillbaka (före 17db89e), och AI-nyckeln behövs igen.
- Kontrollerat på elevguiden.norvayapp.se och norvayapp.se: ny version, ljust och mörkt läge, Umami laddas, nya texter och bilder. `content/`, `gammalt/`, `scripts/`, `README.md` och `api/feedback` går inte att öppna.
- **Kvar:** Mustafa tar bort ANTHROPIC_API_KEY i Elevguidens Vercel-projekt. Tre frågor om Lektionsguiden (19, 21, 23). Fler ämnen än matematik, svenska och engelska visas som "Kommer snart".

### Tre lektioner rättade i Lektionsguiden 2026-12-23 (fråga 19, 21 och 23)
- Lånord åk 7 (köpman, omelett och lunch bytta mot skräddare, fåtölj och jazz), The Note åk 7 (Sam berättar för bibliotekarien, mötet är på skolgården på lunchrasten) och Nya Zeeland åk 9 (engelska är officiellt språk sedan augusti 2026).
- Publicerat i Lektionsguiden (1d2c6f4) och kontrollerat på den riktiga sidan.
- Nästa: svenska åk 4–6, se `plan-svenska-ak4-6.md`.

### Omgång 16 – svenska åk 4 (klar 2026-12-23)
- Alla 5 områden och 10 delar i `innehall/svenska-ak4.js`, 27 fasta uppgifter per del, 37 frågor i "Vad kan du redan?". Skrivuppgift i 7 delar (inte i Ordens jobb, Hitta snabbt och Bra sökord).
- Skrivregler för åk 4–6 finns i `instruktion-innehall.md` ("Särskilt för svenska åk 4–6").
- Andra blicken (två granskare): inget fel facit, 17 fynd rättade, bland annat ett omtvistat årtal, en ordningsuppgift med två möjliga svar och två modelltexter som inte följde checklistan. Texten om kardborrbandet fanns i två delar; i Hur är en faktatext byggd? är den bytt mot en text om tåget och kungsfiskaren (500-serien, Eiji Nakatsu, kontrollerad via sökning).
- Inte kontrollerat mot ordbok: nyanserna i synonymerna.
- Förhandsvisning: alla 307 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel.
- Tveksamt i Lektionsguiden (inte ändrat): Läsdetektiven kallar rödlistan "en lista över arter som minskar". Ordens jobb skriver "samma ordform" om dans och dansa, som är två olika former.
- Nästa: omgång 17, svenska åk 5.

### Omgång 17 – svenska åk 5 (klar 2026-12-23)
- Alla 5 områden och 10 delar i `innehall/svenska-ak5.js`, 27 fasta uppgifter per del, 36 frågor i "Vad kan du redan?". Skrivuppgift i 9 delar (inte i Sammansatta ord).
- Andra blicken (två granskare): 33 punkter rättade. Två uppgifter hade två rätta svar (ett ord som passar på två ställen, och vad som saknas i en sammanfattning). En ledtråd kunde bilda ett grovt ord och är borta. Vikbeskrivningen av pappersflygplanet är tydligare. Några texter låg för nära lektionen eller åk 4 och är omskrivna.
- Fakta kontrollerade via sökning: bläckfisken Inky, rymdstationen, geocaching, choklad, cykelns historia, flamingon. Bara bedömda av granskaren: hajtänder, geckoödlor, popcorn, vulkaner.
- Bygg- och vikinstruktionerna är följda i tanken, inte provade med papper.
- Förhandsvisning: alla 306 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel.
- Nytt avsnitt i `instruktion-innehall.md`: vanliga fel från granskningen av åk 4.
- Nästa: omgång 18, svenska åk 6.

### Omgång 18 – svenska åk 6 (klar 2026-12-23)
- Alla 5 områden och 10 delar i `innehall/svenska-ak6.js`, 27 fasta uppgifter per del, 36 frågor i "Vad kan du redan?". Skrivuppgift i alla 10 delar.
- Andra blicken (två granskare): 46 punkter genomgångna och rättade. Inget facit pekade på fel svar, men några uppgifter hade fler försvarbara svar. "Klumpig" om mat är ändrat till "klimpig". Några exempel låg för nära lektionen, åk 4 eller åk 9 och är utbytta.
- Radbrytningar i frågor syntes inte i appen (158 uppgifter i svenska åk 4–6, 4 i engelska). Rättat i `index.html` (`white-space:pre-line` på frågan och i listan efter övningen).
- Inte bekräftat med källa: att inget kommatecken skrivs efter ? eller ! före anföringsverbet (samma regel som i lektionen), lövgrodans läte, att bara mygghonor sticks, att en gåva räknas som betalning i reklam.
- Tveksamt i Lektionsguiden (inte ändrat): Som en bild säger att "som" alltid är en liknelse. Samma sak – olika känsla använder smal/mager/slank om kroppar.
- Förhandsvisning: alla 306 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel.
- Nytt avsnitt i `instruktion-innehall.md`: vanliga fel från granskningen av åk 5.
- Nästa: omgång 19, Ord och språkregler för åk 4–6 (6 delar).

### Omgång 19 – Ord och språkregler för åk 4–6 (klar 2026-12-23)
- Nytt område sist i svenska åk 4, 5 och 6 (`innehall/egna-omraden.js`), 6 delar med 27 fasta uppgifter var, 7 frågor per årskurs i "Vad kan du redan?". Skrivuppgift i 3 delar: Stor bokstav, punkt och frågetecken; Huvudsats och bisats; Språk i Sverige och Norden.
- Bygger på kursplanen (GRGRSVE01), ingen lektion i Lektionsguiden.
- Andra blicken (två granskare): 25 punkter, 24 rättade (en fick stå kvar enligt granskaren). Ett jiddiskt ord var felstavat och är utbytt.
- Kontrollerat: svenska ord mot SAOL/SO, dubbelteckningsreglerna mot Skolverkets lärportal, danska mot ordnet.dk, norska mot ordbøkene.no, dialekter mot Isof, minoritetsspråken mot språklagen. Isländska, finska och jiddiska ord bara mot Wiktionary.
- Inte läst av någon som kan språket: de korta danska och norska meningarna.
- Förhandsvisning: alla 183 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel.
- Planen för svenska åk 4–6 är därmed klar.

### Omgång 20 – engelska åk 4 (klar 2026-12-23)
- Plan: `content/plan-engelska-ak4-6.md`. 4 områden och 8 delar i `innehall/engelska-ak4.js`, 27 fasta uppgifter per del, 31 frågor i "Vad kan du redan?", skrivuppgift i 6 delar (inte Listen for key words och Numbers, colours and family).
- Appen: fältet `audioLang` – ljudet kan vara på engelska när frågan är på svenska.
- Andra blicken (två granskare): inget fel facit, 35 punkter rättade, bland annat några frågor där två svar gick att försvara (I like carrot, eight a.m., gåtan om kusinen).
- Förhandsvisning: alla 216 uppgifter i mobilstorlek, ljust läge med röst och mörkt läge utan röst (rösten efterliknad), utan fel. Engelska åk 7 provad igen efter ändringen av ljudet, utan fel. Uppläsningen är inte avlyssnad.
- Lektionsguiden, My day åk 4: lärartexten om "half eight" kan behöva förtydligas (i brittiskt vardagstal betyder det 8.30). Tillagt 2026-12-27.

### Omgång 21 – engelska åk 5 (klar 2026-12-24)
- 4 områden och 8 delar i `innehall/engelska-ak5.js`, 27 fasta uppgifter per del, 32 frågor i "Vad kan du redan?", skrivuppgift i 5 delar (inte What does it mean?, Listen for details och One cat, two cats).
- Andra blicken (gjord i ett nytt arbetspass): inget fel facit, 6 små rättningar: två ledtrådar som avslöjade svaret, en felförklaring och tre ställen i modelltexterna.
- Förhandsvisning: alla 216 uppgifter i mobilstorlek, ljust läge med röst och mörkt läge utan röst (rösten efterliknad), utan fel. Uppläsningen är inte avlyssnad.
- Nästa: omgång 22, engelska åk 6 (8 delar).

### Omgång 22 – engelska åk 6 (klar 2026-12-24)
- 4 områden och 8 delar i `innehall/engelska-ak6.js`, 27 fasta uppgifter per del, 32 frågor i "Vad kan du redan?", skrivuppgift i alla 8 delar. Det egna området Ord och språkregler (Yesterday och Do, does, did) ligger i `innehall/egna-omraden.js`.
- Oberoende granskning (av en granskare som inte skrivit innehållet): inget fel facit, 21 mindre punkter, alla rättade.
- Förhandsvisning: alla 216 uppgifter i mobilstorlek, ljust läge med röst och mörkt läge utan röst (rösten efterliknad), utan fel. Uppläsningen är avlyssnad av Mustafa 2026-12-24.
- Därmed är planen för engelska åk 4–6 (omgång 20–22) skriven.

### Omgång 23 – NO åk 4 (klar och publicerad 2026-12-24)
- 7 områden och 12 delar i `innehall/biologi-ak4.js`, `fysik-ak4.js` och `kemi-ak4.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i alla delar.
- Två granskare som inte skrivit innehållet: inget fel facit. 14 faktapunkter och 50 språkpunkter rättade. Undantag: några uppgifter som liknade varandra i flera ämnen byttes bara i kemin, och glaset i vatten är kvar som uppgift i Luften.
- Förhandsvisning: alla 372 uppgifter (även startfrågorna) i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Källor (lästa 2026-12-24):** luftens sammansättning (snl.no, Wikipedia, UCAR), organen (1177), svalda magneter (Giftinformationscentralen, Läkartidningen), solen och ögonen (ARPANSA, NEI), rönn och skogssork (Woodland Trust), djur (Skansen, Jordbruksverket, Jägareförbundet). Mätvärden i tabeller och diagram är skrivna för övningen.
- **Osäkert:** nedbrytningstakt för olika löv och några trädkännetecken bygger på allmän kunskap och är inte uppslagna.
- **Fel i Lektionsguiden (rättade 2026-12-27):** "löser sig" förklaras som att ämnet försvinner i vattnet (kemi åk 4, två lektioner). "Flik" förklaras som hacket i bladets kant, men är delen som sticker ut (Känn igen träd och växter).
- **Egna delar i NO:** förslagen finns i `content/kursplan-no.md`. Byggs bara om Mustafa säger ja.
- **Så görs nästa omgång:** `arbete/no/huvud.txt` har hjälpfunktionerna för tabeller och staplar. **Nästa: omgång 24, NO åk 5.**

### Omgång 24 – NO åk 5 (klar och publicerad 2026-12-24)
- 7 områden och 12 delar i `innehall/biologi-ak5.js`, `fysik-ak5.js` och `kemi-ak5.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i alla delar.
- Två granskare som inte skrivit innehållet: inget fel facit. 10 faktapunkter och 27 språkpunkter rättade. Två lämnade efter granskarens råd: "slutsatsen säger mer än försöket visar" finns i tre ämnen, och Matens väg 2.9 ligger nära åk 4.
- Förhandsvisning: alla 372 uppgifter (även startfrågorna) i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-24):** 1177 (matsmältning, 112 och Giftinformation), Kemikalieinspektionen (farosymboler), Brandskyddsföreningen och Storstockholms brandförsvar (brandråd), Länsstyrelsen Stockholm (eldningsförbud), Livsmedelsverket (dricksvattenprover), SMHI (dagslängd, åska, moln), timeanddate.com (dagslängd Malmö och Umeå), Oregon State University (rädisors groningstid), Lunds universitet (tornseglaren), Smithsonian (ökenräv). Pendeltiderna är räknade med T = 2π√(L/g). Övriga mätvärden är skrivna för övningen.
- **Osäkert:** ljudfarten i helium (1 000 m/s), några djurfakta och vattenverkets steg bygger på allmän kunskap.
- **Lektionsguiden (inte ändrad):** farosymboler åk 5 har propplösare som exempel hemma. Enligt Kemikalieinspektionen behöver privatpersoner tillstånd för frätande propplösare sedan 2025. Dag, natt och årstider skriver att dagen i Stockholm vid midsommar är "ungefär 18" timmar, närmare 18,5.
- **Så görs nästa omgång:** `arbete/no/uppdrag-ak5.md` är mallen för skribenterna, `arbete/granska/byt.mjs` har `byt` och `ersatt` för rättningar. **Nästa: omgång 25, NO åk 6.** Obs: "Kroppen förändras" är en känslig del.

### Omgång 25 – NO åk 6 (klar och publicerad 2026-12-24)
- 7 områden och 12 delar i `innehall/biologi-ak6.js`, `fysik-ak6.js` och `kemi-ak6.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i alla delar.
- Två granskare som inte skrivit innehållet: inget fel facit. Två diagram som inte gick att läsa av exakt fick nya tal, och "järnoxid" godtas som svar. Fakta- och språkpunkterna är rättade.
- **"Kroppen förändras" är känslig:** Mustafa fick en läsbar version med sex punkter att ta ställning till och sa ja till publicering utan ändringar.
- Förhandsvisning: alla 372 uppgifter (även startfrågorna) i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-24):** 1177 (pubertet, mens, förkylning), UMO, Naturvårdsverket (utter, återvätning, utsläpp), Jordbruksverket (ängar), SLU (ask, rödlistan), Havs- och vattenmyndigheten (signalkräfta), SMHI (väder, åska, koldioxid), Livsmedelsverkets livsmedelsdatabas, NASA (planeterna). Övriga mätvärden är skrivna för övningen.
- **Osäkert:** kons energi (60/35/5, märkt förenklat), dyngbaggarna, svagt ljus och rödkålens exakta nyanser bygger på allmän kunskap. BRIS egen sida är inte öppnad (uppgifterna kommer från andra sidor).
- **Lektionsguiden (inte ändrad):** ordlistan i Kemiska reaktioner åk 6 förklarar gas som "bubblor, som luft". Det kan stärka tanken att bubblor alltid är en kemisk reaktion.
- **Så görs nästa omgång:** `arbete/no/uppdrag-ak6.md` är mallen för skribenterna. **Nästa: omgång 26, NO åk 7.**

### Omgång 26 – NO åk 7 (klar och publicerad 2026-12-24)
- 7 områden och 12 delar i `innehall/biologi-ak7.js`, `fysik-ak7.js` och `kemi-ak7.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i 11 delar (inte i Periodiska systemet).
- Två granskare som inte skrivit innehållet: inget fel facit. Fakta- och språkpunkterna är rättade, och sju uppgifter är utbytta. Säkerhet: uppgiften om klorin säger inte längre vilka medel som ger giftig gas, rådet om frätande ämne i ögat följer 1177, och en obekräftad uppgift om räddning på is är borttagen.
- Lämnat: Säker i labbet 1.2 och 2.1 ligger nära lektionens etikettuppgift (ämne och siffror är bytta).
- Förhandsvisning: alla 372 uppgifter (även startfrågorna) i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-24):** 1177 (ämne i ögat, brännskada), Giftinformationscentralen, Kemikalieinspektionen (märkning), Naturvårdsverket (blomsterlupin, mårdhund), Havs- och vattenmyndigheten och SLU (ålgräs, smörbult, bäver), Casini m.fl. 2008 (torsk), IUPAC (atommassor), RSC (kokpunkter).
- **Osäkert:** djurens farter, trycken för skogsmaskin, fyrhjuling och bandtraktor, några näringskedjor (skrivna med "kan") och pH för tvättsoda och saltsyra bygger på allmän kunskap.
- **Lektionsguiden (inte ändrad):** Rådet om stänk i ögat i Syror och baser och sex andra kemilektioner är rättat 2026-12-27 (112 direkt vid frätande eller okända ämnen, vid ättika bara vid besvär). Atomer och molekyler säger "när atomer sitter ihop bildar de molekyler", vilket inte gäller metaller och salt. Cellen säger att mitokondrier "gör energi" (de omvandlar energi) och nämner inte att till exempel rotceller saknar kloroplaster.
- **Så görs nästa omgång:** `arbete/no/uppdrag-ak7.md` är mallen, `arbete/granska/upp.mjs` visar källtexten för en uppgift. **Nästa: omgång 27, NO åk 8.**

### Omgång 27 – NO åk 8 (klar och publicerad 2026-12-24)
- 7 områden och 12 delar i `innehall/biologi-ak8.js`, `fysik-ak8.js` och `kemi-ak8.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i 11 delar (inte i Joner och salter).
- Två granskare som inte skrivit innehållet. Ett facit stod redan i frågan (Evolution 3.3, nya tal). Rådet vid elolycka hänvisar nu till rätt myndighet. Två uppgifter är utbytta och fyra svar avslöjas inte längre i en annan uppgift.
- Förhandsvisning: alla 372 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Kontrast i figurer:** text ovanpå orange yta hade kontrast 2,2 (mörkt) och 3,5 (ljust). Rättat i åk 8 NO med `fill-opacity:.35` (nu minst 6,1). **Samma fel finns i 54 publicerade figurer i åk 4–7 och 2 i matematik åk 8–9. Inte ändrat, Mustafa avgör.**
- **Talsvar med enhet:** rutan godtar 54 g och 75 %, men inte till exempel 3 V, 12 Ω eller 500 Hz (då visas "Skriv svaret som ett tal"). Inte ändrat, Mustafa avgör.
- **Källor (öppnade 2026-12-24):** Elsäkerhetsverket, 1177 (elolyckor, inandning av farlig gas, antibiotika, immunförsvar, feber, vacciner), Trafikverket, Myndigheten för civilt försvar, Brandskyddsföreningen, Giftinformationscentralen (pressmeddelande), Naturvårdsverket (utsläpp från uppvärmning), Open University (finkarnas näbbar).
- **Osäkert:** exakt råd när en kolmonoxidvarnare piper (appen säger gå ut och ring 112, det försiktigaste), utsläpp per kWh för stenkol, kokpunkter, densiteter och löslighet, guppyernas färger, ko och häst i släktträdet, finkarnas näbbar efter regnåret och Daphne Majors storlek bygger på allmän kunskap.
- **Lektionsguiden (inte ändrad):** inga sakfel hittade. Massan försvinner inte använder både "slutet system" och "stängt system".
- **Så görs nästa omgång:** `arbete/no/uppdrag-ak8.md` är mallen. **Nästa: omgång 28, NO åk 9.**

### Omgång 28 – NO åk 9 (klar och publicerad 2026-12-25)
- 7 områden och 12 delar i `innehall/biologi-ak9.js`, `fysik-ak9.js` och `kemi-ak9.js`: 27 fasta uppgifter per del (324), 48 frågor i "Vad kan du redan?", skrivuppgift i alla 12 delar.
- Två granskare som inte skrivit innehållet. Inget facit var fel. En vanlig felräkning gav rätt svar i en uppgift (Ekosystemen 3.5, nya tal). Två uppgifter är utbytta, och svaga svarsalternativ och ledtrådar är ändrade.
- **Relationer, sexualitet och samtycke:** granskad ur två perspektiv, den som har blivit utsatt och den som har gått över en gräns. Hjälp finns nu för båda. Fler undantag från tystnadsplikten nämns. 15-årsgränsen förklaras också för två jämnåriga (brottsbalken 6 kap. 14 §). Läsbar version för Mustafa: `arbete/las-samtycke-ak9.md` (sparas inte i git).
- Förhandsvisning: alla 372 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. All text i figurerna har kontrast minst 4,5. Uppläsningen är inte avlyssnad.
- **Källor (öppnade 2026-12-25):** brottsbalken via data.riksdagen.se, Brottsoffermyndigheten, UMO, Polisen, BRIS, Brottsofferjouren, 1177, Strålsäkerhetsmyndigheten, SCB, Global Carbon Budget 2026 (förhandsversion), Naturvårdsverket, Havs- och vattenmyndigheten, Livsmedelsverket, Läkemedelsverket, Konsumentverket, NASA.
- **Osäkert:** kolförråden 450, 1 700 och 37 000 miljarder ton (talen finns i en bild som inte gick att läsa), havsörnen och gifterna, energin för aluminium, nyttan med blöta mossar i norr och vem som prövar myggmedel (bara sökträffar). Densiteter, Venus faser och Vegas avstånd bygger på allmän kunskap. Naturvårdsverket skriver att återvinningssiffrorna troligen är för höga.
- **Lektionsguiden (inte ändrad):** elsiffrorna för 2025 i Energikällor är preliminära (41/26 procent, SCB har ungefär 40/27). I samtyckeslektionen bör källraden kontrolleras (6 kap. ändrades 2026), och den räknar asexualitet som läggning, vilket lagen inte gör.
- **Så görs nästa omgång:** en session i taget, två skrev i samma mapp samtidigt den här gången. **Nästa: omgång 29, SO åk 4.** NO är då klart för alla årskurser.

### Omgång 29 – SO åk 4 (klar och publicerad 2026-12-25)
- 10 områden och 12 delar i `innehall/geografi-ak4.js`, `historia-ak4.js`, `religionskunskap-ak4.js` och `samhallskunskap-ak4.js`: 27 fasta uppgifter per del (324), 62 frågor i "Vad kan du redan?", skrivuppgift i alla 12 delar.
- Strukturen stämmer med Lektionsguiden för hela SO åk 4–9. Jämförelsen med kursplanerna och förslag på egna delar finns i `content/kursplan-so.md`. Byggs bara om Mustafa säger ja.
- Två granskare som inte skrivit innehållet. Inget facit var fel. Ett faktafel rättat (hur tiondet delades). En ledtråd som ledde till fel svar är rättad. Uppgifter som låg för nära lektionen eller en annan del är bytta eller har fått nya tal.
- Förhandsvisning: alla 386 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. All text i de 11 ritade figurerna har kontrast minst 4,5. Uppläsningen är inte avlyssnad.
- **Källor (öppnade 2026-12-25):** SMHI, SCB (Marken i Sverige 2020), SGU, Länsstyrelsen (Kuröds skalbankar), Svenskt Vatten, Historiska museet, danska Nationalmuseet, SNL, lex.dk, tidskriften Scandia (tionde), vastsverige.com (Varnhem), Svenska kyrkan (medlemmar, kyrkböcker, kyrkoåret), Skatteverket, Umeå universitet (husförhör), Riksdagen (marknadsföringslagen 9 §), Konsumentverkets pressmeddelande, Wikipedia.
- **Osäkert:** bara sökträffar för medlemmar i Svenska kyrkan 2025 (50,7 procent), brunnsprov vart tredje år, vad som får spolas ner och kvinnor på runstenar. Allmän kunskap för stadsmurar, frälse, tabellen om kyrkorum, ränta och sparkonto. "Annat 33 liter" i vattentabellen är uträknat.
- **Lektionsguiden (inte ändrad):** Sveriges naturlandskap skriver att landhöjningen är störst i Höga kusten, men i dag är den störst vid Norra Kvarken (SMHI). Vattnet vi använder bygger på 140 liter per dygn, Svenskt Vatten anger nu 132. Kyrkan förr och nu kopplar husförhören till lagen 1686 (husförhören blev vanligare efter 1726) och bör kontrolleras.
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak4.md` är mallen. `sla-ihop.mjs` tar bort två kommentarsrader i `fysik-ak9.js`, återställ den filen efteråt. **Nästa: omgång 30, SO åk 5.** Obs: Samerna och staten är en känslig del.

### Omgång 30 – SO åk 5 (klar och publicerad 2026-12-25)
- 10 områden och 12 delar i `innehall/geografi-ak5.js`, `historia-ak5.js`, `religionskunskap-ak5.js` och `samhallskunskap-ak5.js`: 27 fasta uppgifter per del (324), 62 frågor i "Vad kan du redan?", skrivuppgift i alla 12 delar.
- Två granskare som inte skrivit innehållet. Inget facit var fel. Rättade sakfel: antal berättelser i Sanningskommissionens bok, första tryckta Bibeln på tyska, julivärdet för Luleå, kyrkan 1544, diskriminering i förening. Fyra uppgifter är utbytta.
- **Samerna och staten:** skriven efter egna regler i `arbete/so/uppdrag-ak5.md` och läst extra noga av båda granskarna. Ingen person med samisk sakkunskap har läst den. Skribenten rekommenderar det, Mustafa avgör.
- **Judendomen:** tre felsvar om pengar eller pris är borttagna, de låg nära en stereotyp.
- Förhandsvisning: alla 386 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. Uppläsningen är inte avlyssnad.
- **Källor (öppnade 2026-12-25):** Svenska kyrkans vitbok (Gunlög Fur), samer.se, minoritet.se, isof.se, Sametinget, Riksarkivet (Ingång till samisk historia), regeringen.se (Sanningskommissionen), Naturvårdsverket, SCB, SMHI, DMI, Populär Historia, Livrustkammaren, Historiska museet, Nordiska museet, SO-rummet, hebcal.com, Riksdagen, Unicef, Barnombudsmannen, bris.se, Medieombudsmannen, SKR, Avfall Sverige, Wikipedia.
- **Osäkert:** bara sökträffar för återlämnade samiska föremål, klockskatten, Dackeupproret, Peder Swarts krönika, helgdagar som togs bort (1529 och 1544), Reykjaviks temperatur och att vatten mest betalas med avgifter. Allmän kunskap för mezuza, pekaren till Toran, Helsingfors temperatur, namnsdagar, id al-fitr och diwali 2026.
- **Lektionsguiden (inte ändrad):** kommunlektionen i åk 5 säger att vatten, avlopp och sophämtning betalas med kommunalskatt. Sophämtning betalas med avgifter och vatten mest med avgifter.
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak5.md` är mallen. `sla-ihop.mjs` tar bort två kommentarsrader i `fysik-ak9.js`, återställ den filen efteråt. **Nästa: omgång 31, SO åk 6.**

### Omgång 31 – SO åk 6 (klar och publicerad 2026-12-25)
- 11 områden och 12 delar i `innehall/geografi-ak6.js`, `historia-ak6.js`, `religionskunskap-ak6.js` och `samhallskunskap-ak6.js`: 27 fasta uppgifter per del (324), 68 frågor i "Vad kan du redan?", skrivuppgift i alla 12 delar.
- Två granskare som inte skrivit innehållet. Inget facit var fel. Rättade sakfel: vad jiddisch är släkt med och var Hamburg och Antwerpen ligger. En räkneuppgift om mobiler gav rätt svar även vid en vanlig felräkning och har fått nya tal. Ett felsvar i Stora frågor om livet som kunde missförstås är utbytt.
- **Samisk religion:** inga faktafel hittade. Ingen person med samisk sakkunskap har läst den. Skribenten rekommenderar det, Mustafa avgör. Debatten om jojk i kyrkan 2022 finns med (3.5).
- Förhandsvisning: alla 392 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. Klimatdiagrammens staplar är genomskinliga så att linjen syns i mörkt läge. Uppläsningen är inte avlyssnad.
- **Källor (öppnade 2026-12-25):** samer.se, SNL, Svenska kyrkan (ursäkten, vitboken), SVT (jojk 2014 och 2022), lagen.nu (kulturmiljölagen), SO-rummet, minoritet.se, Riksdagen (lag 2009:724, val), regeringen.se, Malmö stad (rösträtt), Skatteverket (moms), Vasamuseet, SCB, Populär Historia, hhogman.se, mnhs.org, SMHI, EU:s faktasida, ICCO, USDA, Swedwatch, UNICEF/ILO, Wikipedia (Eurostats folkmängd, klimatvärden i utlandet).
- **Osäkert:** månadsvärden för Umeå, Borås och Málaga, folkmängd i Nederländerna, Irland, Kroatien och Ungern, hälften av emigranterna på förbetalda biljetter, fabrikernas arbetstid, folkinitiativ med tio procent, mobilens råvaror. Antal döda på Vasa är osäkert, och det står i delen.
- **Lektionsguiden (inte ändrad):** Så fattas beslut säger att alla som fyllt 18 röstar till alla tre delarna. Till riksdagen måste man vara svensk medborgare. Nationella minoriteter anger Länsstyrelsen för minoritet.se, uppdraget har flyttats 1 januari 2026 (Sametinget och MUCF).
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak6.md` är mallen. `sla-ihop.mjs` tar bort två kommentarsrader i `fysik-ak9.js`, återställ den filen efteråt. **Nästa: omgång 32, SO åk 7.**

### Omgång 32 – SO åk 7 (klar och publicerad 2026-12-25)
- 11 områden och 12 delar i `innehall/geografi-ak7.js`, `historia-ak7.js`, `religionskunskap-ak7.js` och `samhallskunskap-ak7.js`: 27 fasta uppgifter per del (324), 68 frågor i "Vad kan du redan?", skrivuppgift (6–8 meningar) i alla 12 delar.
- Två granskare som inte skrivit innehållet. Rättade sakfel: måttet på lertavlan från Uruk (nu krukor, inte korn) och antalet självständiga länder i Afrika 1960 (10 och 27). Byte av bland annat skrivuppgiften i Budget, berättelsen om Adam och Nora, plånboksuppgiften och flera ordfrågor vars svar stod i en annan uppgift.
- **Imperialismen:** de koloniserade folken står i centrum, idén om att européer var mer värda kallas fel, inga ursäkter och inga nedsättande ord enligt båda granskarna. Saint-Barthélemy (1.9) säger vem som tillät slaveriet. Museifrågan (3.5) tar inte ställning. Mustafa får gärna läsa dem.
- Förhandsvisning: alla 392 uppgifter i mobilstorlek, ljust och mörkt läge, utan fel. Alla åtta figurer är sedda i båda lägena. Uppläsningen är inte avlyssnad.
- **SO åk 6 rättad i samma sparande:** skrivuppgifterna bad om 5–8 meningar, planen säger 6–10. Alla 12 är ändrade, och modelltext 1 har minst sex meningar.
- **Källor (2026-12-25, öppnade om inget annat står):** WHO, Worldometers, guineenews.org, cdli.earth, Museo Egizio, Järnvägsmuseet, SNL, Uppsala universitet, Swarthmore (kakaobojkotten), Riksdagen, regeringen.se, lagen.nu, Konsumentverket, Konsumenternas, SO-rummet, Medieombudsmannen, Stanford Encyclopedia, Pew, Wikipedia. Bara sökträffar: FN:s stadsdata, WHO/UNICEF JMP 2025, FAO, SCB, National Archives, Kronofogden, Myndigheten för psykologiskt försvar, Indiens konstitution.
- **Osäkert (allmän kunskap, ingen öppnad källa):** britterna förde bort Asantes kung 1896, bojkotten i Bengalen 1905, Asantes vägar, Egyptens andel av Nilens vatten, namnet Mosi-oa-Tunya på kololo, folkmängd i Dubai, höjden för Addis Abeba.
- **Lektionsguiden (inte ändrad):** *Riksdag och regering* åk 7 behöver uppdateras före 1 april 2027. Då krävs minst två tredjedelar av ledamöterna (233 av 349) i det andra beslutet om en grundlag, och minst 175 ja i det första. "Omkring 1,2 miljarder" hinduer är inte kontrollerat.
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak7.md` är mallen. `node arbete/granska/lack.mjs 7` hittar ordfrågor vars svar står i samma spår. **Nästa: omgång 33, SO åk 8.**

### Omgång 33 – SO åk 8 (klar och publicerad 2026-12-25)
- 11 områden och 12 delar i `innehall/geografi-ak8.js`, `historia-ak8.js`, `religionskunskap-ak8.js` och `samhallskunskap-ak8.js`: 27 fasta uppgifter per del (324), 68 frågor i "Vad kan du redan?", skrivuppgift (6–8 meningar) i alla 12 delar.
- Två granskare som inte skrivit innehållet. Rättade fel: riksåklagaren överklagar till Högsta domstolen, Mussolini och partiförbudet (1926), ordningen i uppgiften om Indien, en lösning som hänvisade till svarens ordning, två fördomar och en rasidé som svarsalternativ. Sju uppgifter är helt utbytta, bland annat rösträtt för 16-åringar (nu ett skäl från varje sida).
- **Straffbarhetsåldern** (lagtexten läst hos Riksdagen 2026-12-25): i regel 15 år när brottet begicks. För brott från 10 september 2026 kan den som var 14 år få påföljd om lägsta straffet är minst fyra års fängelse, även försök, förberedelse och stämpling. Upphör 10 september 2031 (brottsbalken 1 kap. 6 §, lag 2026:1528 och 2026:1555, bet. 2025/26:JuU41). Finns i förklaringen och i uppgift 2.5 i *Från brott till dom*.
- Förhandsvisning: alla 392 uppgifter i mobilstorlek, ljust och mörkt läge, med rätt facit. Alla 14 figurer är sedda. Två diagramtexter som klipptes av är kortade. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-25, öppnade):** Riksdagen, rättegångsbalken, brottsbalken, Åklagarmyndigheten, Polisen, Domstol.se, Brottsoffermyndigheten, Brottsofferjouren, Bris, DO, lagen.nu, Forum för levande historia, USHMM, SNL, Gedenkstätte Deutscher Widerstand, soviethistory.msu.edu, bpb.de, National Army Museum, Malmö stad, Uppsala universitet, SCB, USGS, EOS, mapkibera.org, Tricycle, Stanford Encyclopedia, Wikipedia. Bara sökträffar: 444 röster 1933, Indien 1917 och 1919, valdeltagandet 1921 och 2018, UNCTAD, Costa Rica, Simeulue, Nepal, Island, de italienska professorerna.
- **Osäkert (allmän kunskap, ingen öppnad källa):** hur många dagar strejken 1902 varade (texten säger "några dagar"), hundratusentals kvinnor i brittiska fabriker, plattornas och tsunamins fart, vilka frågor indier fick bestämma om efter 1919, att en del indiska soldater pressades.
- **Lektionsguiden (inte ändrad):** *Från brott till dom* åk 8 kan lägga till att 14-årsregeln är tidsbegränsad och också gäller försök, förberedelse och stämpling.
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak8.md` är mallen. **Nästa: omgång 34, SO åk 9.**

### Omgång 34 – SO åk 9 (klar och publicerad 2026-12-25)
- 11 områden och 12 delar i `innehall/geografi-ak9.js`, `historia-ak9.js`, `religionskunskap-ak9.js` och `samhallskunskap-ak9.js`: 27 fasta uppgifter per del (324), 68 frågor i "Vad kan du redan?", skrivuppgift (6–8 meningar) i alla 12 delar.
- **Lugn ton i två delar** (Mustafas ja 2026-12-25): *Andra världskriget och Förintelsen* och *Livet och döden*. Listan `LUGNA` i `index.html`: bara "Det stämmer.", ingen konfetti, inga stjärnor, ingen skakning, "Klar" i listorna och en rad om att prata med en vuxen på resultatsidan. Delarna kommer inte med i Dagens fem (eget val av Claude, berättat för Mustafa).
- Två granskare som inte skrivit innehållet. Inget facit var fel. Ett faktafel rättat: Ringelblums arkiv grävdes ner i tre omgångar, inte på tre platser. I *Förintelsen* är tolv felsvar utbytta, de flesta för att de mildrade, ursäktade eller låg nära en stereotyp. Elva uppgifter i omgången är helt nya eller har ny fråga (tre av dem i *Förintelsen*).
- Förhandsvisning: alla 392 uppgifter i mobilstorlek, ljust och mörkt läge, med rätt facit. Alla fem figurer är sedda. Den lugna tonen är provad genom att köra delarna till slutet, och en vanlig del har kvar konfetti och stjärnor. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-25, öppnade):** USHMM (Danmark, Duckwitz, Évian, Le Chambon, von Galen), Naturvårdsverket, brottsbalken 16 kap. 8 § (SFS 2024:340), regeringsformen 2 kap., lag 2021:642, riksdagens beslut 29 maj 2024, humanisterna.se, SCB (KPIF), FAS, fn.se, bris.se. Bara sökträffar: UNHCR juni 2026, FN:s städer 2025, SMHI, WMO, IPCC, Norges elbilar, barntransporterna, Hédi Fried, 2 augusti och 1982, minnesdagarna, Lemkin, Ringelblum, Kuba, Berlin, Ungern, SOU 1994:11, Nato 2024, religionsfriheten 1860/1951, obon, styrräntan 2 procent, 46 länder i Europarådet.
- **Osäkert (ingen öppnad källa):** Sveriges erbjudande i december 1942 om judar i Norge, Svenska kyrkan 2000, Petrov 1983, Bandung 1955, Sputnik, kärnvapenavtalet 1968, Europakonventionen 1995, Churchills tal 1946 om järnridån, begravningsseder i islam, judendom och hinduism, charvaka.
- **Lektionsguiden (inte ändrad):** inga säkra fel hittade i SO åk 9.
- **Så görs nästa omgång:** `arbete/so/uppdrag-ak9.md` är mallen. **Nästa: omgång 35, teknik åk 4–6 (13 delar).** Läs avsnittet "FÖRE FÖRSTA OMGÅNGEN I VARJE ÄMNESGRUPP" i `plan-resten.md` först.

### Omgång 35 – teknik åk 4–6 (klar och publicerad 2026-12-25)
- 9 områden och 13 delar i `innehall/teknik-ak4.js`, `teknik-ak5.js` och `teknik-ak6.js`: 27 fasta uppgifter per del (351), 62 frågor i "Vad kan du redan?", skrivuppgift i alla 13 delar, 97 figurer.
- Kursplanen jämförd i `content/kursplan-teknik.md`: skal och armering samt ett enkelt produktions- eller transportsystem saknas i åk 4–6, globala system utöver internet i åk 7–9. Fyra förslag på egna delar väntar på Mustafas svar.
- Två granskare som inte skrivit innehållet. Inget facit var fel. Rättat för säkerheten: ingen går på en lös planka (Starka konstruktioner 1.4 och 2.8), och läckagelarmet har ett litet batteri. I *Säker och privat på nätet* lade två felsvar skuld på den som blivit lurad: uppgiften är ny. Fem uppgifter till, två exempel och två skrivuppgifter är utbytta därför att de låg för nära lektionen, en annan uppgift eller geografi åk 6. Omkring 30 fler ord godtas som svar.
- Förhandsvisning: alla uppgifter (413 visningar med "Vad kan du redan?") i mobilstorlek, ljust och mörkt läge, med rätt facit. Alla figurer är sedda. Robotprogrammen är körda i två olika skript. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-25, öppnade):** Naturvårdsverket (deponiförbuden 2002 och 2005, förpackningar 2024 och 2027, textil, elavfall, avfallstrappan, fossil plast), Boverket och Kjell (brandvarnare), Polisen (cykelns utrustning, nätfiske), Transportstyrelsen, Svenskt Vatten, MSVA, Stockholm Vatten och Avfall, IMY, Internetkunskap, Bris, AFS 2008:3 (nödstopp), Malmö stad. Bara sökträffar: Naturvårdsverkets rapport om reningsverken på 1970-talet, optiska brandvarnare och ånga, långa lösenord, asbest på deponi, latex.
- **Osäkert (allmän kunskap, ingen öppnad källa):** tvåhandsknappen, fakta om kugghjul och datorns delar, sopsug. Åldersgränser för sociala medier tas inte upp: ett förslag finns men inget beslut hittades.
- **Lektionsguiden (inte ändrad):** *En prylens livscykel* åk 6 säger att trasiga textilier ska till textilinsamlingen. Sedan 1 oktober 2025 får mycket trasiga eller smutsiga textilier läggas i restavfallet (Naturvårdsverket).
- **Provkod:** `arbete/granska/prov.js` (provAlla, figurer, galleri) laddas i webbläsaren med fetch och eval. `--fil` i kontrollskriptet fungerar bara innan delen är sammanslagen.
- **Så görs nästa omgång:** `arbete/teknik/uppdrag-ak4-6.md` och `granskning-ak4-6.md` är mallar. **Nästa: omgång 36, teknik åk 7–9 (15 delar).**

### Omgång 36 – teknik åk 7–9 (klar och publicerad 2026-12-26)
- 9 områden och 15 delar i `innehall/teknik-ak7.js`, `teknik-ak8.js` och `teknik-ak9.js`: 27 fasta uppgifter per del (405), 66 frågor i "Vad kan du redan?", skrivuppgift i alla 15 delar, 76 figurer. Därmed är all teknik åk 4–9 skriven.
- Två granskare som inte skrivit innehållet. Inget facit var fel. Rättat: två felsvar i *Vem passar för teknik?* som låg för nära en fördom eller nedvärderade kort utbildning, en ledtråd som hänvisade till något som inte stod i tabellen, en spegel ritad åt fel håll och antalet länder bakom rymdteleskopet (14, inte 15). Fyra uppgifter är helt utbytta därför att de upprepade teknik åk 4, en annan del eller samma tema, och en har fått ny exempellista. Figurtexter som klipptes vid kanten är flyttade.
- Förhandsvisning: alla uppgifter (471 visningar med "Vad kan du redan?") i mobilstorlek, ljust och mörkt läge, med rätt facit. Alla figurer är sedda. Köer, vägar, matriser och de flesta programmen är räknade i skript. Uppläsningen är inte avlyssnad.
- **Källor (2026-12-26, öppnade):** EU-kommissionen (AI-förordningen), Riksdagen (lag 2018:218, 13 år), IMY (kamerabevakning), PTS (kakor), SCB (el och yrkeshögskolan 2025), Naturvårdsverket (transporter och förpackningar 2025), Svenska kraftnät, ITU (sjökablar), NASA, VTI (krockdockan 2022), Svenskt kvinnobiografiskt lexikon, Holmen, RFC 5737. Årtalen i *Teknik och vetenskap*: engelska Wikipedia och sökträffar hos bland annat APS, IEEE och Nobelprize.org.
- **Osäkert:** att armeringen ligger upptill i en utkragande balkong och över ett mittstöd bygger på allmän hållfasthetslära. Automatiserade beslut, hur länge en film sparas åt polisen och hur tiden på dygnet spelar in vid kamerabevakning är inte bekräftade hos IMY. Ursprungsgarantier, utbildningsvägar och gummi i kyla är allmän kunskap. Kamkwambas examensår (2014) anges olika.
- **Lektionsguiden (inte ändrad):** internetlektionen i åk 7 skriver "mer än 99 procent", ITU skriver nu "ungefär 99 procent". Elens väg i åk 8 anger 17 000 km stamnät, vilket inte gick att bekräfta hos Svenska kraftnät (sökträffar säger 16 000–17 500).
- **Så görs nästa omgång:** `arbete/teknik/uppdrag-ak7-9.md` är mall för upplägget. **Nästa: omgång 37, moderna språk.** Läs avsnitt F i planen först: egen språkgranskare, och fråga Mustafa om en språklärare ska läsa före publicering.

### Omgång 37 – spanska åk 6–9 (klar och publicerad 2026-12-27)
- **Ingen språklärare har läst spanskan.** Mustafa valde 2026-12-27 att publicera ändå. Rätta om en språklärare hittar något.
- 12 områden med en del var i `innehall/spanska-ak6.js` till `spanska-ak9.js`: 27 fasta uppgifter per del (324), 72 frågor i "Vad kan du redan?", skrivuppgift i 11 delar (inte *Los números*), 15 figurer (klockor, kartor, väderkartor).
- **Ändrat i appen** (`index.html`, `innehall/verktyg.js`, enligt avsnitt F): fältet `svarLang` ('es', 'de', 'fr') på en skriven uppgift gör att svar utan accent, tilde, ç, omljud och ¿ ¡ godkänns, och rätt stavning visas ("Så här skrivs det: mañana"). Tyska: ae/oe/ue/ss och liten bokstav i substantiv. Uppgifter utan fältet rättas som förut. Meddelandet om saknad röst säger nu spansk, tysk eller fransk.
- Tre granskare som inte skrivit innehållet: en bara för spanskan, en för fakta och facit, en för svenska och pedagogik. Inget facit var fel. Rättat: en regel om räkneord som inte stämde, ett ordval (badminton), hänvisningar till ord som inte fanns i ljudet eller texten, ledtrådar som gav svaret, uppgifter som låg för nära lektionen eller upprepade varandra (tio nya) och tre skrivuppgifter med ny situation. Den nya spanskan är läst en gång till av språkgranskaren.
- Förhandsvisning: alla uppgifter (396 visningar) i mobilstorlek, ljust och mörkt läge, med rätt facit och utan konsolfel. **Uppläsningen är inte avlyssnad:** datorn har ingen spansk röst. Texten visas i stället, och det är provat.
- **Kursplanen:** `content/kursplan-moderna-sprak.md` visar vad ingen del täcker och har förslag på egna delar.
- **Källor (2026-12-26 och 27, öppnade):** Instituto Cervantes årsböcker 2025 och 2026, AEMET (Madrid), bogota.gov.co, Bolivias grundlag, Isof, spanska Wikipedia (Bariloche, Punta Arenas, Paraguay, Ekvatorialguinea, Costa Rica, linbanan i La Paz). Bara sökträffar: SCB, folkräkningarna i Uruguay och Costa Rica, läsåret i Uruguay, RAE (sidorna släppte inte in hämtningen).
- **Osäkert:** ordskillnader mellan länder (camión, remera, playera, mesero, talle) och vos-formerna är allmän kunskap. Folkräkningen i Costa Rica 2022 är delvis en uppskattning.
- **Så görs nästa omgång:** `arbete/sprak/uppdrag-spanska.md`, `granskning-spanska.md` och `huvud-spanska.txt` är mall. **Nästa: omgång 38, tyska.** Byt språkfälten till 'de', egna exempel, inte översättningar.

### Omgång 38 – tyska åk 6–9 (publicerad 2026-12-27)
- **Ingen språklärare har läst tyskan.** Fråga Mustafa före publicering om han vill vänta på det.
- 12 områden med en del var i `innehall/tyska-ak6.js` till `tyska-ak9.js`: 27 fasta uppgifter per del (324), 72 frågor i "Vad kan du redan?", skrivuppgift i 11 delar (inte *Die Zahlen*), 8 figurer (klockor, kartor, väderkartor).
- Appen är inte ändrad: stödet för tyska byggdes i omgång 37. Svar utan omljud eller ß (även ae/oe/ue/ss) och med liten bokstav godkänns, och rätt stavning visas. Provat med 71 skrivsätt.
- Tre granskare som inte skrivit innehållet: en bara för tyskan, en för fakta och facit, en för svenska och pedagogik. Inget facit var fel, men ett riktigt svar räknades som fel (nächste). Rättat dessutom: uppgifter som låg för nära spanskan, lektionen eller en annan årskurs (17 nya), skrivuppgiften i *Einkaufen* (ny situation), tre ställen där en uppgift gav svaret på en annan, och onaturliga uttryck. Den nya tyskan är läst en gång till av språkgranskaren.
- Förhandsvisning: alla uppgifter (396 visningar) i mobilstorlek, ljust och mörkt läge, med rätt facit och utan konsolfel. **Uppläsningen är inte avlyssnad:** datorn har ingen tysk röst.
- **Källor (2026-12-27, öppnade):** Duden, DWDS, SCB, Statistik Austria, admin.ch, gouvernement.lu, luxembourg.public.lu, luxembourg-city.com, chronicle.lu (återger STATEC), statistikportal.li (pendlare), Eurac (Sydtyrolen), belgiska folkregistret, vrt.be, suedtirol.info, oesterreich.gv.at, bundeskanzleramt.gv.at, dejure.org, riksdagen.se, Eurydice (betyg i Schweiz). Bara sökträffar: Liechtensteins invånartal och antalet tyskspråkiga kommuner i Belgien.
- **Osäkert:** ordskillnader mellan länderna (Paradeiser, Velo, Tram), föhnvinden, betygsskalan i Tyskland och andelen som bor i städer i Schweiz är allmän kunskap.
- **Så görs nästa omgång:** `arbete/sprak/uppdrag-tyska.md`, `granskning-tyska.md` och `huvud-tyska.txt` är mall. **Nästa: omgång 39, franska.** Byt språkfälten till 'fr'. Jämför uppgift för uppgift med både spanskan och tyskan.

### Omgång 39 – franska åk 6–9 (publicerad 2026-12-27)
- **Ingen språklärare har läst franskan.** Fråga Mustafa före publicering om han vill vänta på det.
- 12 områden med en del var i `innehall/franska-ak6.js` till `franska-ak9.js`: 27 fasta uppgifter per del (324), 72 frågor i "Vad kan du redan?", skrivuppgift i 11 delar (inte *Les nombres*), 10 figurer (klockor, två sorters kartor, väderbild).
- Appen är inte ändrad: stödet för franska byggdes i omgång 37. Svar utan accent, cedilj och œ godkänns, och rätt stavning visas. Provat med 107 skrivsätt.
- Tre granskare som inte skrivit innehållet: en bara för franskan, en för fakta och facit, en för svenska och pedagogik. Alla uträkningar och kartvägar stämde. Rättat: ett felsvar som gick att försvara (raisins/russin), en fråga med två rimliga svar, en skrivuppgift som inte var trygg (stolen mitt i gatan står nu på torget), sju nya uppgifter i stället för sådana som låg för nära spanskan, tyskan eller en annan årskurs, två nya för att de gav svaret på en annan uppgift, och svar som läckte i lästexter. Väderbilden var avskuren (ett fast mellanslag i svg-koden) och är hel nu. Den nya franskan är läst en gång till av språkgranskaren.
- Förhandsvisning: alla uppgifter (396 visningar) i mobilstorlek, ljust och mörkt läge, med rätt facit och utan konsolfel. **Uppläsningen är inte avlyssnad:** datorn har ingen fransk röst. Lyssna särskilt på bokstavsnamnen i *Les nombres* (1.5, 2.5, 3.6).
- **Källor (2026-12-27, öppnade):** OIF:s rapport 2026, Académie française, OQLF, Usito, franska Wikipedia (Québec, Monaco, Martinique, La Réunion, Marocko, Haiti, Gorée med flera), au-senegal.com, vacances-scolaires.com. Bara sökträffar: gästkortet i Genève, ingefärsjuice i Västafrika, "moins quart" i Québec. Avstånden från Paris är uträknade ur koordinater.
- **Osäkert:** priserna i Dakar är påhittade och rimliga, inte belagda. 9 grader i bergen på La Réunion är ett värde i en berättelse.

### Omgång 40 – helhetskontroll (klar och publicerad 2026-12-27)
- **Allt finns:** 473 av 473 delar har innehåll, inget "Kommer snart". Lektionsguiden har inga nya lektioner.
- **Prov:** alla uppgifter (cirka 12 300 visningar per läge) i mobilstorlek, ljust och mörkt läge. Rätt facit, inga felsvar godkänns, inget utanför skärmen, inga konsolfel. Bråksvar måste provas som "3/4" i prov.js.
- **Figurer:** 19 161 slumpade mattefigurer och 556 övriga genomsökta. Rättat i matematik: mått som skars av i kanten (åk 9 likformighet och sammansatta figurer), rubriken i tärningstabellen, namnen på linjerna i graferna (åk 6, står nu till höger om linjen), två linjer som kunde sluta i samma punkt (åk 6), y vid koordinatsystemet (åk 4), träddiagrammet (åk 5), cirkeldiagram, gradskiva och spegling (åk 6), årtalet i diagrammet (åk 8).
- **Lika uppgifter:** alla uppgifter jämförda med varandra. Ändrat: salt i vatten (kemi åk 4), tejp (svenska åk 9). Kvar med flit som repetition mellan årskurser: minoritetsspråken (samhällskunskap åk 6, svenska åk 6 och 8), ansvarig utgivare (åk 5 och 8), höns och kaniner (matematik åk 4 och 9), jämföra bråk.
- **Ämnesord som också står i en annan uppgift i samma spår** finns i NO, SO åk 4–6, svenska och engelska. Bara två är ändrade, där grannuppgiften skrev ut förklaringen (nederbörd, vind). Resten är vanlig repetition.
- **Hastighet** (publicerade sidan, dator sex gånger långsammare): snabbt 3G – något syns efter 1,3 s, allt klart efter 3,1 s, ett ämne öppnas på 0,8–1,5 s. Långsamt 3G – 2,3 s, 11 s och 2–3 s. Det tyngsta ämnet är matematik åk 6.
- **Kontrolleras varje år:** listan har skrivits den 23–27 december 2026. Kontrollerat igen med sökning: styrräntan 2 procent (Riksbanken 16 december), hämtning av förpackningar från 1 januari 2027, Bris, Rätt att välja (dygnet runt), straffbarhetsåldern. Övriga punkter är inte kontrollerade igen.
- Startsidans text och README är ändrade enligt `content/texter-till-plattformen-2.md` (Mustafas ja 2026-12-27).
- **Frågor till Mustafa:** de praktiska ämnena (90 lektioner i Lektionsguiden åk 4–9: bild, musik, slöjd och idrott 18 var, hem- och konsumentkunskap 18), svag kontrast i 56 figurer.

### Nytt uppdrag: fyra delar (från 2026-12-27, se `content/plan-fyra-delar.md`)
- **Del 1, kontrast: klar och publicerad 2026-12-27.** Mustafa valde alla grupper. Listan finns i `content/kontrast-figurer.md`.
  - Alla figurer åk 4–9 är mätta igen i båda lägena: ingen text under 4,5. Bara en yta når inte 3: havet i *Imperialismen* åk 7, som har en egen tydlig kantlinje.
  - 45 226 uppgiftsvarianter jämförda med förra versionen: ingen uppgift, inget facit och inga ord i figurerna har ändrats.
  - Lösningarna: ljusare orange med kant, `--n-terracotta` för punkter och bågar, rutnät .8–.9, ränder (`RANDER` överst i matematik åk 4–6) och märke på metallerna i periodiska systemet.
  - Ljusa kanter i figurer ska ha `var(--t-bg,var(--n-tint))`, eftersom frågerutan har olika färg i olika ämnen.
  - Skript (bara på datorn): `arbete/kontrast/mat.js` (mäter), `jamfor.mjs` (jämför med förra versionen) och `galleri.js` (visar figurer).
- **Del 2 (underlag till språklärare): klar 2026-12-27, Mustafa gick vidare till del 3. Väntar på svar från språklärare.** Tre Word-dokument (spanska, tyska, franska) och ett meddelande ligger i `arbete/sprakgranskning/`. Mappen finns bara på Mustafas dator, inte på GitHub eller webben. Varje dokument har frågor om osäkra ställen (26, 25 och 25), en lyssningslista (10, 11 och 12 ljud) och alla 324 uppgifter med rätt svar. Inget är skickat och inget i språken är ändrat.
- **Ändra inget i språken förrän Mustafa kommer tillbaka med lärarens svar.** Frågorna finns i `arbete/sprakgranskning/fragor.mjs`. Dokumenten byggs med `bilder.mjs` och `bygg.mjs` i samma mapp.
- **Del 3 (mindre saker i Lektionsguiden): KLAR. Elva lektioner är rättade och publicerade 2026-12-27 (Lektionsguiden 4fc6cde).** Den finns i `content/lektionsguiden-rattningar.md`: 4 sakfel, 7 saker som kan bli bättre och 3 anteckningar som inte behöver ändras (internet 99 procent, stamnätet 17 000 km, antalet hinduer). Tolv filer är ändrade i `LektionsGuiden/content` (elva lektioner och bilden sam5-kommunen.svg), och kontrollskriptet godkänner alla 794 lektioner. Elevguiden har inget av sakfelen.
- **Uppskrivet i NO, svenska och engelska** (står vid varje omgång ovan) ingår inte i del 3. Fråga Mustafa.
- **Del 4 (plan för de praktiska ämnena): planen är klar. Mustafa beslutade 2026-12-27 att VÄNTA med ämnena. Bygg inget förrän Mustafa säger till.** Den finns i `content/plan-praktiska-amnen.md`: 68 av 90 lektioner föreslås bli delar, tio omgångar (41–50), hem- och konsumentkunskap först. Åtta beslut, varav 1, 2 och 3 behövs för att börja. Inget innehåll och ingen kod är skriven.

### Uppdrag i fem delar (från 2026-12-27)
Hela uppdraget står i `content/plan-fem-delar.md`. En del i taget. Vänta på Mustafas godkännande innan något ändras och före nästa del.
- **Del 1 (stänk i ögat): KLAR och publicerad 2026-12-27 (Lektionsguiden 17b0d21).** Mustafas texter ligger ute i *Textiltryck* och *Ytbehandling av trä*, en kort rad i Snabbvyn i fyra försök, och "ring Giftinformationscentralen om ni är osäkra" i fem ättiksråd. Kontrollerat på riktiga sidan i ljust och mörkt läge. Avsnittet heter Säkerhet i kemilektionerna. *Så såg det ut före:* Rådet är rättat och publicerat i sju kemilektioner i Lektionsguiden och i kemi åk 7 i Elevguiden. De publicerade texterna är lika med filerna på datorn, och stämmer med 1177 (sidan öppnad, uppdaterad 2023-06-16). Två slöjdlektioner fick inte rådet: *Textiltryck* åk 5 säger bara "skölj med vatten och kontakta skolsköterskan" och *Ytbehandling av trä* åk 7 säger inget om ögon. Oljetrasor i *Ytbehandling av trä*: rådet finns redan på många ställen.
- **Del 2 (NO, svenska, engelska): KLAR. Mustafa godkände alla 16 punkterna, publicerade 2026-12-27 (Lektionsguiden 332b282).** Listan med gamla och nya texter finns i `content/lektionsguiden-rattningar-no-sv-en.md`. Sexton lektioner och två bilder är ändrade. Kvar att fråga om: pilen på bildordkortet för flik pekar in mot hacket, inte på fliken.
- **Del 3 (dopning och dold reklam): klar och publicerad 2026-12-27 i tre lektioner (version 1.1, Lektionsguiden 2a3c1fc).** Kontrollerad på riktiga sidan i mobilstorlek, ljust och mörkt. Utskrift på papper är inte provad. Underlag: `content/forslag-dopning-dold-reklam.md`. Dopning finns nu i Förebygga skador (idrott åk 9), dold reklam i Köp nu, betala sen? (åk 8) och i Reklam för mat (åk 5). Dopingjourens telefon är stängd sedan 2022: använd inte numret.
- **Del 4 (Kroppsideal och hälsa, idrott åk 8): KLAR. Mustafa godkände alla sex ändringarna 2026-12-31, lektionen har version 1.1 (Lektionsguiden d247b30).** Gamla och nya texter: `content/forslag-kroppsideal-och-halsa.md`. Provat i mobilstorlek i ljust och mörkt läge och som utskrift till PDF. Läsversionen `content/las-kroppsideal-och-halsa-ak8.md` visar version 1.0. Kontrolleras varje år: Ätstörningslinjen 020-20 80 18 och Närståendelinjen 0200-125 085 (friskfri.se). **Hjälpkortet (godkänt och publicerat 2026-12-31, Lektionsguiden 3725067):** Här finns hjälp är nu ett litet kort per elev, fyra per papper, i Kroppsideal och hälsa och Förebygga skador (idrott åk 9), båda version 1.2. Ny korttyp `hjalpkort` i `src/Elevmaterial.jsx`: `fyllI` ger en rad att fylla i, `akut` ger rutan längst ner. Inte provat på riktig skrivare.
- **Del 5 (Skolverkets remissförslag): planen är klar i `content/plan-remiss-2028.md`.** Ett förslag som kan ändras, inget är ändrat i apparna. Bygg inget på förslaget. Nästa avstämning: efter 14 maj 2027, när Skolverket lämnar omarbetade förslag till regeringen. Uppdraget i fem delar är därmed klart. Mustafa har inte svarat på frågorna i planens avsnitt 7.

### Omgång A (från 2026-12-27, se `content/plan-omgang-a.md`)
- **A1: KLAR och publicerad 2026-12-27.** Lektionsguiden 81f8b80 (797 lektioner), Elevguiden 068da55 (476 delar, 27 uppgifter i varje ny del).
  - Nya ämnen i båda apparna: *Demokrati och diktatur* (åk 8), *Sverige och EU* (åk 8), *Partier, val och regering* (åk 6).
  - Tillägg i befintliga delar: eldning och eldningsförbud i *Allemansrätten* (åk 5) och urbanisering i *Den industriella revolutionen* (åk 7), tre nya uppgifter i varje.
  - De fem godkända texterna om 15-årsgränsen är publicerade.
  - Granskat av två som inte skrivit texterna (fakta och facit, språk och ton). Inget markerat svar var fel. Rättat bland annat: påhittade landsnamn som låg nära verkliga, tvetydiga frågor, ledtrådar som avslöjade svaret och en uppgift om Danmarks kung.
  - Provat i mobilstorlek i ljust och mörkt läge. Tabellerna fick kortare ord så att de får plats i mobilen.
  - **Källor (öppnade 2026-12-27 om inget annat står):**
    - Valet 2026: val.se (fastställt resultat 19 september) och riksdagen.se (mandaten). Regeringen: riksdagen.se (Så bildas regeringen, omröstningen 30 november i öppna data), regeringen.se.
    - EU: riksdagen.se (EU och riksdagen 2026, En EU-lag blir till), european-union.europa.eu (Sverige), EU-kommissionen (gemensam laddare), citizens-initiative.europa.eu.
    - Demokrati: Freedom House, Freedom in the World 2026 (gäller år 2025): Finland 100, Sverige 99, Norge 99, Uruguay 97, Saudiarabien 9, Kuba 9, Belarus 7.
    - Eldning: Naturvårdsverket (Eldning) och länsstyrelsen i Jönköping. Urbanisering: SCB (Från land till stad).
  - **Ses över varje år:** poängen från Freedom House, mandat och regering (kort 6 och omröstningen i åk 6-lektionen), antal EU-länder och ledamöter.
- **A2, del 1: Sömn, stress och beroende (biologi åk 8) KLAR** (publicerad 2026-12-28, efter att Mustafa fått läsa hela texten i `content/lasversion-somn-stress-beroende.md`): lektion i Lektionsguiden och del med 27 övningar och skrivuppgift i Elevguiden, samma id `biologi-ak8-somn-stress-beroende`.
  - Texten beskriver medvetet inte hur medel används. Beroende i familjen finns bara på faktakort 5 och i övning 2.8 (Liv hos kuratorn).
  - Källor: 1177 (sömn, stress, droger, alkohol, nikotin, barn i familjer), UMO, Hjärnfonden, Livsmedelsverket 2026 (koffein), lag (2022:1257) 19 §, socialtjänstlagen (2025:400) 19 kap. 1 §, Bris, Maskrosbarn, Trygga Barnen, Sluta-röka-linjen. Kontrollera stödlinjernas nummer och öppettider varje läsår.
  - Andra blicken (två granskare): inget fel facit. Rättat bland annat tre situationer som liknade lektionen, två ordna-uppgifter med flera möjliga ordningar, felsvar som kunde såra och för starka löften om att bli fri.
- **A2, del 2: Frisk och sjuk (biologi åk 5) KLAR** (publicerad 2026-12-28): lektion med Färgsmittan (tvättbar fingerfärg) och sex sjukdomskort, och del med 27 övningar och skrivuppgift i Elevguiden, samma id `biologi-ak5-frisk-och-sjuk`.
  - Källor (öppnade 2026-12-28): 1177 (förkylning, förkylning hos barn, influensa, vinterkräksjuka, halsfluss, handtvätt, feber, astma, typ 1-diabetes, barns sömn), Folkhälsomyndigheten (vinterns smittor, vinterkräksjuka, barnvaccinationsprogrammet, vaccin mot mässling, fysisk aktivitet), Bris.
  - Andra blicken (två granskare): inget fel facit. Rättat bland annat två tvetydiga frågor, två övningar som liknade lektionen, ledtrådar som gav svaret och en fråga om känslig hud inför klassen.
  - Tid hemma efter magsjuka: 1177 säger minst ett dygn för skolbarn, Folkhälsomyndigheten minst ett par dagar efter sista symtomen. Det står i lärartexten.
  - **Ses över varje år:** vaccin i skolan (åk 1–2, 5 och 8–9).
- **A3, del 1: Migration, integration och segregation (samhällskunskap åk 9) KLAR** (publicerad 2026-12-28, efter att Mustafa fått hela texten i `content/lasversion-migration-integration-segregation.md` och gett klartecken): lektion om den påhittade staden Lindstad i Lektionsguiden, och del med 27 övningar och skrivuppgift i Elevguiden, samma id `samhallskunskap-ak9-migration-integration`. Nytt område i Elevguiden åk 9: Individer och gemenskaper.
  - Medvetna val: Lindstad delas av bostäder och inkomst, inte av ursprung. Fyra förslag utan partinamn. Ingen elev behöver säga vad den tycker. Reglerna för medborgarskap är inte med.
  - Källor (2026-12-28): SCB (befolkningen 2025, utrikes födda, asylsökande per år, flyktingar och arbete 2019), Migrationsverket (flykting, asylsökande), Boverket (Segregationsbarometern; sidan om boendesegregation och rapport 2023:23 bara som utdrag), Skolverket (pressmeddelande 2 september 2025), regeringens mål för integration, SOU 2024:12 (utdrag), DO.
  - Andra blicken (två granskare): ett facit som inte alltid stämde är rättat. Rättat också bland annat definitionerna av flykting och medborgare, och balansen mellan de fyra förslagen.
  - **Ses över varje år:** SCB:s siffror, Migrationsverkets ord för asylsökande och målet för integrationspolitiken. Siffrorna om arbete är från 2019: byt när SCB har nyare.
- **A3, del 2: Arbetsliv (åk 9) och Varför har vi lagar? (åk 5) KLART, A3 klar** (publicerat 2026-12-28): två lektioner i Lektionsguiden och två delar i Elevguiden med 27 övningar och en skrivuppgift var. Samma id: `samhallskunskap-ak9-arbetsliv` och `samhallskunskap-ak5-varfor-lagar`.
  - Två granskare som inte skrivit texten (fakta och facit, språk och ton) gick igenom båda före publicering. Viktigaste rättelsen: 88 procent av alla anställda hade kollektivavtal 2025. Siffran 83 procent gäller bara privat sektor.
  - Källor (2026-12-28): Arbetsmiljöverket (minderåriga), Medlingsinstitutet, Ekonomifakta (kollektivavtal), Riksdagen (semesterlagen, lagen om anställningsskydd, arbetstidslagen, arbetsmiljölagen, föräldrabalken, regeringsformen, brottsbalken, skadeståndslagen, trafikförordningen), DO, Sveriges Domstolar, Polisen, prop. 1985/86:62 om bilbälte (utdrag).
  - Rökförbudet på restauranger 2005 (Elevguiden åk 5, uppgift 3.7): riksdagens betänkande 2003/04:SOU8 (sökutdrag).
  - **Ses över varje år:** Arbetsmiljöverkets regler för minderåriga, andelen med kollektivavtal, böterna för cykel och åldern för straff (14 år för vissa allvarliga brott, tillfällig regel till 2031-09-10).
- **A4: Kolonisation och slavhandel och Revolutioner och nya idéer (historia åk 7) KLART** (publicerat 2026-12-28): två lektioner i Lektionsguiden och två delar i Elevguiden med 27 övningar och en skrivuppgift var. Samma id: `historia-ak7-kolonisation-slavhandel` och `historia-ak7-revolutioner`.
  - Två granskare som inte skrivit texten (fakta och facit, språk och ton) gick igenom båda före publicering.
  - Källor (2026-12-28): Forum för levande historia, SlaveVoyages, Royal Museums Greenwich, Sveriges Historia, FN, Office of the Historian (USA), National Archives (USA), Conseil constitutionnel, Château de Versailles, revolution.chnm.org (Olympe de Gouges), SO-rummet, Wikipedia (Equiano).
  - Museum of the American Revolution (kvinnors rösträtt i New Jersey till 1807) är bara läst som sökutdrag. Antalet protestlistor 1792 (519) kommer från Royal Museums Greenwich.
  - Antalet förslavade är uppskattningar från SlaveVoyages: 12,5 miljoner ombord och 10,7 miljoner som kom fram.
- **A5: Livets utveckling (biologi åk 6) och Genteknik (biologi åk 9) KLART** (publicerat 2026-12-28): två lektioner i Lektionsguiden och två delar i Elevguiden med 27 övningar och en skrivuppgift var. Samma id: `biologi-ak6-livets-utveckling` och `biologi-ak9-genteknik`.
  - Två granskare som inte skrivit texten (fakta och facit, språk och ton) gick igenom båda före publicering.
  - Källor (2026-12-28), Livets utveckling: Naturhistoriska riksmuseet, Understanding Evolution (Berkeley), Natural History Museum, Smithsonian Human Origins, University of Southampton (fossil skog på Svalbard).
  - Källor (2026-12-28), Genteknik: Gentekniknämnden, Jordbruksverket, lag (2006:351), Nobelprize.org, EMA (Casgevy), TLV, National Library of Medicine, FDA, genome.gov, SLU Artdatabanken (alm), Wikipedia (He Jiankui).
  - Bara lästa som sökutdrag: dinosaurier 230 miljoner år och djur 600 miljoner år, SGU om ortoceratit, Svalbardsskogen, TLV:s pris för Casgevy, FDA om insulin 1982, SLU om almen.
  - Kan bli gammalt: EU:s nya växtregler (gäller från sommaren 2028) och rådet till regionerna att vänta med Casgevy. Kontrollera våren 2028.

### Omgång D (från 2026-12-28, se `content/plan-omgang-d.md`)
- **D1: matematik KLART** (publicerat 2026-12-28): Dividera bråk (åk 8), Fart, kilopris och andra jämförelser (åk 8) och Pyramid, kon och klot (åk 9). Tre lektioner i Lektionsguiden och tre delar i Elevguiden med 12 uppgiftsfunktioner var. Samma id: `matematik-ak8-dividera-brak`, `matematik-ak8-harledda-enheter`, `matematik-ak9-pyramid-kon-klot`.
  - Skrivuppgift bara i Pyramid, kon och klot (högst en per område, och de två andra områdena hade redan en).
  - Kontroll: uträkningarna i lektionerna räknade om med dator, varje uppgiftsfunktion körd 1 500 gånger. Ingen separat granskare den här gången, texterna är genomlästa av den som skrev dem.
  - Källor (2026-12-28, sökutdrag): SMHI, Hur långt bort är blixten?; prisinformationslagen (2004:347); Wikipedia, Great Pyramid of Giza (mått). Priser och farter i uppgifterna är exempel.
  - Kan bli gammalt: Konsumentverkets nya föreskrifter om prisinformation (KOVFS 2026:2) gäller från 1 februari 2027. Kontrollera då ordet jämförpris och förklaringen.
  - Mallen till konen och cylindern är inte provskriven på papper. Den ska skrivas ut i 100 %.
- **D2: matematik KLART** (publicerat 2026-12-28): Gör en egen undersökning (åk 8), Kongruens och konstruktion (åk 8) och Risk och chans (åk 9). Tre lektioner och tre delar med 12 uppgiftsfunktioner var. Samma id: `matematik-ak8-egen-undersokning`, `matematik-ak8-kongruens-konstruktion`, `matematik-ak9-risk-och-chans`.
  - Momentet om parallella linjer i Vinkelsumman (åk 7) är publicerat 2026-12-29 efter Mustafas ja: lektionen version 1.1, uppgift 4 på cirkel- och fyrkantsbladet och två nya sorters uppgifter i Elevguiden. Cirkelbladet är två sidor som förut, fyrkantsbladet har gått från tre till fyra.
  - Ingen skrivuppgift, eftersom alla tre områdena redan hade en.
  - Kontroll: uträkningarna omräknade med dator, uppgifterna körda minst 1 500 gånger per sort. Ingen separat granskare.
  - Källor (2026-12-28): Trafikanalys (tågens punktlighet 2025), SMHI (sannolikhet för nederbörd), SCB (bortfall). SITA:s siffror om väskor är lästa i nyhetsartiklar, inte i SITA:s egen rapport.
  - Kan bli gammalt: siffrorna om tåg och väskor gäller 2025. Byt dem när nya kommer.
  - Mallen för konstruktion är inte provskriven på papper.
- **D3: svenska KLART** (publicerat 2026-12-29): Genrer (åk 7), Dikter (åk 8), Drama och teater (åk 9) och Författare och deras tid (åk 9). Fyra lektioner och fyra delar med 27 uppgifter och en skrivuppgift var. Samma id: `svenska-ak7-genrer`, `svenska-ak8-dikter`, `svenska-ak9-drama-och-teater`, `svenska-ak9-forfattare-och-tid`.
  - Momentet om parallellhandling i Berättartekniker (åk 9) är publicerat 2026-12-29 efter Mustafas ja: lektionen version 1.1, en fjärde rad i uppgift 4 på alla tre bladen och en ny uppgift på varje nivå i Elevguiden. Se `content/forslag-berattartekniker.md`.
  - Upphovsrätt: Södergrans Stjärnorna (1916) och första strofen av Frödings Det var dans bort i vägen (1891) är fria och ordagranna efter Wikisource. Alla andra berättelser, dikter och scener är egna.
  - ”Vad kan du redan?” i Texter åk 7, 8 och 9 har fortfarande åtta frågor. Några äldre frågor har bytts mot frågor om de nya delarna. Uppgifterna finns kvar i sina delar.
- **D4: svenska KLART** (publicerat 2026-12-29): `svenska-ak7-skriv-en-berattelse`, `svenska-ak8-spraken-i-norden` och `svenska-ak8-filmens-sprak`, med 27 uppgifter och en skrivuppgift var.
  - `svenska-ak9-yttrandefrihet-pa-natet` är publicerad 2026-12-29 efter Mustafas ja. Läsversion: `content/forslag-yttrandefrihet.md`. Mappen `content/vantar-yttrandefrihet/` är kopior och behövs inte längre. Uppgifterna om lagen och telefonnumren behöver ses över om lagen ändras.
  - Momenten i Referera en text (nyckelord och anteckningar) och Nyhetsartikeln (intervju) är publicerade 2026-12-29 efter Mustafas ja. Båda lektionerna har version 1.1. Se `content/forslag-referat-och-nyhetsartikeln.md`.
  - Källor (2026-12-29): FN:s allmänna förklaring artikel 1 och 26 på åtta språk, Bokmålsordboka, Wiktionary (danska), Wikipedia (bildutsnitt, Kulesjoveffekten). Den danska ordboken ordnet.dk gick inte att läsa. Ingen norsk- eller dansktalande har läst texten.
  - ”Vad kan du redan?” i Läsa och skriva åk 7 samt Språkbruk och Texter åk 8 har fortfarande åtta frågor. Några äldre har bytts ut.
  - Källor (2026-12-29): Wikisource, Svenskt kvinnobiografiskt lexikon, Litteraturbanken, nobelprize.org, astridlindgren.com, lex.dk (Ibsen), Wikipedia (Achebe, barnaga), National Library of New Zealand (genrer), Novellix lärarhandledning och Texas A&M University (drama).
  - Kontroll: ingen separat granskare.
- **D5: engelska KLART** (publicerat 2026-12-29): `engelska-ak7-friends-and-feelings`, `engelska-ak7-right-now` och `engelska-ak8-say-it-clearly`, med 27 uppgifter och en skrivuppgift var. Frågorna med ljud fungerar också som text när enheten saknar engelsk röst.
  - Friends and feelings publicerades efter Mustafas ja. Läsversion: `content/forslag-friends-and-feelings.md`. Mappen `content/vantar-friends-and-feelings/` är kopior och behövs inte längre.
  - Momentet om film i Reading a short story är infört (version 1.3), och delen i Elevguiden har nu 30 frågor. Underlag: `content/forslag-short-story.md`.
- **D6: engelska KLART** (publicerat 2026-12-29): `engelska-ak8-songs-and-poems`, `engelska-ak8-kinds-of-english` och `engelska-ak9-find-facts-improve-text`, med 27 uppgifter och en skrivuppgift var. Sången är egen, dikten är av R. L. Stevenson (död 1894). Affären, tidningen och personerna i källorna är påhittade.
  - **Korten i Lektionsguiden är rättade** (`src/lg.css`, 2026-12-29): radbrytningar visas på skärmen och i utskrift, och arbetskort med lång text växer i stället för att skäras av. Nio lektioner i svenska berörs. Några tar fler papper, till exempel `ak9-litteratur-forr-och-nu` 3 sidor och `ak8-dikter` 2 sidor.
  - **Bredden i mobilen är rättad** (2026-12-29) för webbadresser och konton i kortens rubriker: `ak9-citera-referera`, `ak9-kallkritik-digitalt`, `ak8-granska-en-nyhet` och `ak8-sammanstalla-kallor`. Vanliga ord delas inte.
  - **Kortens rubriker är mindre i mobilen** (2026-12-29, högst 480 px bredd), så att långa ord ryms. Alla 766 rubriker på arbetskort och stationskort är mätta i 375 och 360 px. ”Förvaltningsområden” och ”Källförteckningen” har ett osynligt avstavningstecken. Webbadressen i bildordlistan i `ak7-ange-kallor` ryms också. På mycket små mobiler (320 px) kan några långa ord fortfarande gå ut i kortets kant.

### Jämförelse mellan Lektionsguiden och Elevguiden (2026-12-27)
794 lektioner (256 i F–3, 90 praktiska i åk 4–9, 448 övriga i åk 4–9) och 473 delar (448 med samma id som en lektion, 25 egna). Ingen lektion i åk 4–9 utanför de praktiska ämnena saknar del. Luckorna mot Lgr22 är märkta "fyll nu" (30 delar, tre omgångar A–C; upplägget för omgång A är godkänt 2026-12-27, se `content/plan-omgang-a.md`) eller "vänta" i `content/plan-remiss-2028.md` avsnitt 6. **Bygg inget förrän Mustafa har svarat.**

### Kontrolleras varje år
- Franska, *La francophonie* (åk 9): OIF:s siffror (396 miljoner fransktalande, andelarna i länderna; skriv alltid "selon l'OIF", Marockos folkräkning säger lägre), folkmängderna och loven på La Réunion. *En voyage* (åk 8): gästkortet i Genève.
- Tyska, *Die deutschsprachigen Länder* (åk 9): invånartalen (Österrike 9,2, Schweiz 9,1, Luxemburg 0,7, Sverige 10,6 miljoner, Liechtenstein 41 000), rösträttsåldern i Tyskland (förslag om 16 år lades i maj 2026), pendlarna i Liechtenstein, andelarna i Sydtyrolen och att Sverige har bokstavsbetyg (ändras med nya betygssystemet). Gratis kollektivtrafik i Luxemburg och linbanans restid (12 minuter) även i *Auf Reisen* (åk 8).
- Spanska: Instituto Cervantes siffror (640 och 520 miljoner 2026) i förklaringen, 2.8 och 3.6 i *El mundo hispanohablante*, invånarantalen i 1.7 och läsåret i Uruguay (1.2 och 3.7). Ekvatorialguineas huvudstad är Ciudad de la Paz sedan januari 2026, så skriv inte att Malabo är huvudstad.
- Teknik åk 7–9: AI-förordningen (högriskreglerna är uppskjutna till december 2027 och augusti 2028) och eventuella ändringar i GDPR, 13-årsgränsen, reglerna för kamerabevakning, elen 2025 (39 av 167 TWh vind), examinerade från yrkeshögskolan 2025, utsläppen från transporter 2025, pappersåtervinningen 2025, ITU:s 99 procent och rasttiderna för lastbilsförare.
- Teknik åk 4–6: hämtningen av förpackningar från 2027, textilreglerna och undantagen, butikers mottagning av elavfall, rådet att testa brandvarnare en gång i månaden, cykelns lyktor och reflexer, Bris nummer.
- SO åk 9: styrräntan och KPIF (samhällsekonomi, förklaringen och 3.7), UNHCR:s flyktingtal, FN:s städer, Sveriges utsläpp, havshöjningen, antalet kärnvapen, Norges elbilsandel, pengar som skickas hem (Världsbanken), 46 länder i Europarådet, brottsbalken 16 kap. 8 § (en ny proposition, 2025/26:179, antogs i juni 2026). Regeringsformen 2 kap. ändras 1 januari 2027, men inte paragraferna som används.
- Samhällskunskap åk 8: straffbarhetsåldern (2.5 och förklaringen), tre veckor för överklagande, 116 006 och 116 111, sju diskrimineringsskäl. Geografi åk 8: SCB:s export, UNCTAD:s andel sjötransporter (cirka 80 procent), Costa Ricas "drygt 40 av 100 kronor" (2024).
- **1 april 2027:** Riksdag och regering åk 7, uppgift 3.6: skriv "räckte" i stället för "räcker" i sista meningen.
- Geografi åk 7: världens folkmängd, täthet och andel i städer (FN), 2,1 miljarder utan säkert dricksvatten och 106 miljoner som dricker ytvatten, jordbrukets andel av vattnet, avtalsläget för Nildammen.
- Historia åk 7: återlämnade Beninbronser. Religionskunskap åk 7: Pew-siffran 44 av 100. Samhällskunskap åk 7: valår, låneregler och kostnadstak.
- Geografi åk 6: folkmängd (2025), EU:s 27 länder och 24 språk, Elfenbenskustens kakao.
- Religionskunskap åk 6: datum för ramadan och id al-fitr (2026 och 2027).
- Samhällskunskap åk 6: momssatser (maten 6 procent till och med 2027), bokmoms, rösträttsregler, 85 kommuner i förvaltningsområden (2026).
- Geografi åk 5: allemansrättens regler och hundtiden 1 mars–20 augusti (Naturvårdsverket), invånare per km² (2024).
- Historia åk 5: vad som händer efter Sanningskommissionens rapport (september 2026), antal ledamöter i Sametinget (31).
- Religionskunskap åk 5: tabellen för rosh hashana (till 2027) och tabellen "Bibliotekets pynt 2026".
- Samhällskunskap åk 5: valåren 2026 och 2030, 290 kommuner, BRIS 116 111.
- Religionskunskap åk 4: andelen medlemmar i Svenska kyrkan (51 av 100, slutet av 2025).
- Geografi åk 4: vattenanvändning per person (132 liter, 2026) och fördelningen, markanvändning (SCB 2020), rådet om brunnsvatten.
- Samhällskunskap åk 4: reglerna om märkning av reklam (Konsumentverket).
- Biologi åk 9: brottsbalken 4, 6 och 16 kap., BRIS 116 111 och åldersgräns, Brottsofferjouren 116 006, 114 14, 1177 om test och skydd, läget för fjällräv och havsörn.
- Fysik åk 9: Sveriges elproduktion (SCB), råden om sol, solarium, radon och mobil (Strålsäkerhetsmyndigheten).
- Kemi åk 9: kolsiffrorna (Global Carbon Project), återvinning 98/92/34 procent (2025), regler för textil och batterier, myndigheternas ansvar, 010-456 67 00.
- Fysik åk 8: råden vid elolycka (Elsäkerhetsverket, 1177), test av jordfelsbrytare minst två gånger per år, vad en privatperson får göra själv med el.
- Kemi åk 8: råden om kolmonoxid och grillning, utsläppen från husens uppvärmning (0,6 miljoner ton 2024).
- Biologi åk 8: 1177:s råd om antibiotika och vaccin.
- Kemi åk 7: 112, 010-456 67 00 och 1177:s råd om ögonsköljning (Säker i labbet), antalet grundämnen (118).
- Biologi åk 7: regler för blomsterlupin (förbud sedan 15 maj 2026), mårdhunden i Sverige ("mycket få").
- Kemi åk 6, Kol i naturen: koldioxid i luften (430, år 2025) och Sveriges utsläpp (47 miljoner ton, år 2025).
- Biologi åk 6: BRIS nummer och åldersgräns, UMO:s åldrar (13–25), utterns läge i rödlistan.
- Kemi åk 5: numren 112, 010-456 67 00 (Giftinformation), 114 14 och 1177, råden om brand och reglerna om eldningsförbud.
- Kemi åk 4, Luften: koldioxid "ungefär 4 delar av 10 000".
- Fysik åk 4, Magneter: rådet om svald magnet (hämta en vuxen, den vuxna ringer 1177 eller 112).

## Så är appen byggd (för nästa arbetspass)
- `index.html` – appen. `innehall/verktyg.js` – frågebyggare (numQ, choiceQ, textQ, fracQ, fast), figurer (FIG, även `FIG.tallinje`) och registret `omrade({...})`.
- `innehall/register.js` – vilka områden som har innehåll (`'7-matematik': ['taluppfattning-och-tals-anvandning']`). Nya områden läggs till här.
- En innehållsfil per ämne och årskurs: `innehall/<ämne>-ak<årskurs>.js`. Den laddas först när eleven öppnar ämnet.
- Ett område: `omrade({ arskurs, amne, omrade, namn, vadKanDu:[{del, spar, uppgift}], delar:{ '<lektions-id>': { titel, forklaring:[…], exempel:{titel, steg}, ord:{…}, antal, spar:{1:[…],2:[…],3:[…]}, skriv:{uppgift, checklista, exempel, modell:{1,2,3}} } } })`.
  - `[[ord]]` eller `[[visat ord|nyckel]]` i förklaringen blir ett ord att trycka på. Nyckeln måste finnas i `ord` (små bokstäver).
  - Matematik: uppgiftsfunktioner som slumpar nya tal. Övriga ämnen: fasta uppgifter med `fast({...})`, minst 9 per spår.
  - "Vad kan du redan?": 6–8 frågor från spår 1 till spår 3, alla delar och alla spår med.
- Spåret efter "Vad kan du redan?": det högsta spår där eleven svarat rätt utan fel före; är första svaret fel blir det spåret under frågans spår (minst 1).
- localStorage `elevguiden-v3`: `omraden['åk|ämne|område'] = { vkd:{i, svar, klar}, delar:{ id:{ spar, i, basta, klar, skriv:{text, klar, bock, ex} } } }`, plus `last`, `daily`, `days`, `life`. Livet i skolan och övade dagar läses en gång från `elevguiden-v2` (som aldrig ändras).
- Förhandsvisning lokalt: `node scripts/forhandsvisa.mjs` (http://localhost:5180), finns i `.claude/launch.json`.

## Frågor till Mustafa
Svar 2026-12-20 på fråga 1–10 (genomförda):
1. "Börja om från noll" förblir borttagen.
2. "Vad kan du redan?" utan rätt/fel och med "Jag vet inte än": behålls.
3. Klick på en del före "Vad kan du redan?": behålls.
4. Skrivuppgift i matte utan stjärnor: behålls. Efter omgång 2–7 ska jag rapportera om eleverna gör den (se nedan).
5. Poängsiffran och "3 rätt i rad!" förblir borttagna.
6. Startsidans kort och integritetssidan ändras samma dag som bytet. Texterna är klara i `content/texter-till-plattformen.md`.
7. Ny formulering överallt: "Inget av det du gör eller skriver skickas någonstans" (sidfoten, README och texterna till plattformen). Meningen om att besök räknas utan kakor ligger i `texter-till-plattformen.md` (avsnitt 6) och läggs in på integritetssidan vid bytet, eftersom fråga 6 säger att plattformens texter ändras då.
8. Ingen text till eleven. En rad om uppläsningen finns i README och i stegen i startsidans kort (texter-till-plattformen.md).
9. Mustafa tar bort ANTHROPIC_API_KEY samma dag som bytet.
10. Lejonet är borttaget ur återkopplingen. Texten är nu "Rätt på försök N! Bra att du inte gav upp." Lejonet finns kvar i temat Våga göra fel.

Öppna frågor:
15. **(Teknik, inget beslut behövs nu)** Svar med tre decimaler: appen godkänner ett svar som ligger mycket nära rätt svar, så den som avrundar bort tredje decimalen kan få rätt. Därför har uppgifter med tre decimaler valts bort i åk 6. Kan rättas i appen om det behövs senare.

## Förslag till skillen
- Godkända 2026-12-20 och inlagda i projektkopian (LektionsGuiden/.claude/skills/norvay-pedagogik), som nu har version 1.17: mönstret tyst nivåanpassning i avsnitt 8 och skrivuppgifter utan AI i fil 19 G16.
