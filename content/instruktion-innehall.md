# Instruktion för den som skriver innehåll till Elevguiden (omgång 2–14)

Du skriver innehåll för ett eller flera **områden** i nya Elevguiden. Det är en övningsapp för elever i åk 4–9. Den har ingen AI och skickar ingenting. Den anpassar sig tyst efter eleven. Allt skrivs på svenska (i engelska: uppgifterna på engelska, se nedan).

## Läs först
1. `content/plan-hela-elevguiden.md`, avsnitt C (motorn) och H (kvalitet).
2. `innehall/matematik-ak7.js`, det färdiga exemplet. Följ dess form exakt.
3. `innehall/verktyg.js`, där frågebyggarna finns: `numQ`, `choiceQ`, `textQ`, `fracQ` och `fast`, figurerna `FIG.rect`, `FIG.square`, `FIG.tri`, `FIG.tallinje` och `FIG.lastext`, samt hjälpfunktionerna `rnd`, `pick`, `shuffle`, `fmt`, `numSp`, `negStr`, `negPar`, `supStr`, `andList` och `gcd`.
4. `innehall/struktur.js`. Där finns områdets exakta **namn** och varje dels exakta **id** och **titel**. Dessa ska stå exakt likadant i din fil och i samma ordning.
5. Lektionsguidens lektion för varje del: `../LektionsGuiden/content/lektioner/<ämne>/<del-id>.json`. Läs `snabbvy` (mål, kärna), `nyckelord` och `elevmaterial`. Delen i Elevguiden ska öva **just det** som lektionen lär ut, med samma ord. Eleven ska kunna öva vidare på det klassen gick igenom.
6. För åk 7–9: titta i `gammalt/` (gamla innehållet). Finns det uppgiftsfunktioner eller fasta uppgifter som passar en del, ska du flytta in dem och anpassa dem till den nya formen. Kasta inget bra. Skriv i din rapport vad du har flyttat från `gammalt/`.

## Filen du skriver
- Skriv **en fil per område** i den mapp som står i ditt uppdrag, med namnet `<ämne>-ak<åk>-<områdes-id>.js`.
- Lägg hela filen i `(function(){ … })();` så att namnen inte krockar med andra områden. Inuti anropar du `omrade({ arskurs, amne, omrade, namn, vadKanDu:[…], delar:{…} })` en gång.
- Ändra **inga andra filer** i repot. Spara inte (ingen git commit).

## Uppbyggnaden av en del
```js
'<del-id>': {
  titel: '<exakt titel från struktur.js>',
  forklaring: ['2–4 korta stycken. Ord eleven kan trycka på skrivs [[ord]] eller [[visat ord|nyckel]].'],
  exempel: { titel: 'Exempel: …', steg: ['steg 1', 'steg 2', '…'] },
  ord: { 'nyckel': 'Kort förklaring på enkel svenska.' },   // nycklar med små bokstäver
  antal: 8,                                                 // uppgifter per omgång
  spar: { 1: [ … ], 2: [ … ], 3: [ … ] },                   // lika många i varje spår
  skriv: { … }                                              // valfritt, se nedan
}
```

### De tre spåren (eleven ser dem aldrig)
- **Spår 1:** för elever som behöver mer stöd. Det är samma innehåll som i årskursen, men mer konkret, med mindre tal, ett steg i taget och tydliga ledtrådar. Det ska inte vara barnsligt.
- **Spår 2:** det lektionen siktar på i årskursen.
- **Spår 3:** för elever som ligger före. Här finns flera steg, att resonera, att generalisera, att hitta felet och att jämföra metoder. Det ska vara högre tänkande, inte bara större tal.
- Uppgifterna ska **se likadana ut** i alla spår: samma sorts fråga, samma längd på texten och lika många uppgifter.

### Matematik
- Varje uppgift är en **funktion som slumpar nya tal**. Ha **4 funktioner per spår** (minst 3), lika många i alla spår.
- Varje uppgift har:
  - `hints`: två ledtrådar. Den första är en **ledande fråga**. Den andra är ett konkret steg.
  - `solution`: hela lösningen.
  - Vanliga fel: med `wrongs: [[felsvar, 'förklaring som slutar med en ledande fråga']]` (numQ) eller `diagnose` (choiceQ).
- choiceQ ska ha minst 3 alternativ som alla är olika, och rätt svar ska finnas bland dem.
- Svaren ska alltid vara rimliga tal. Svaret får inte bli negativt om uppgiften inte gäller negativa tal. Inga bråk med oändliga decimaler i numQ (använd fracQ). Kontrollera att filter och slump aldrig ger en tom lista.
- Så skrivs matematiken:
  - Gånger skrivs `·`. Delat skrivs som i Lektionsguiden: `/` i åk 4–6 (till exempel 24 / 6) och `:` i åk 7–9.
  - Minus i uppgiftstext skrivs `−` (eleven skriver `-`).
  - Decimaltal skrivs med komma via `fmt` och stora tal med mellanrum via `numSp`.
- fracQ kräver att eleven svarar med **förkortat** bråk. Skriv det i `instr` ("Förkorta så långt det går.") eller använd numQ eller choiceQ.
- Figurer:
  - Inline-SVG i fältet `figure`, med `viewBox`, `role="img"` och en `aria-label` som beskriver det som syns.
  - Använd bara `currentColor`, `fill="none"` och `var(--n-terracotta-soft)` som färger, så att figuren syns i nattläge.
  - Rita egna hjälpfunktioner i din fil vid behov (diagram, koordinatsystem, vinklar, klockor). Svaret får inte gå att läsa direkt i figuren om inte uppgiften är att läsa av.
- Skrivuppgift i matematik: högst en per område, och bara där det är naturligt att förklara eller motivera. Den ger inga stjärnor.

### Svenska och engelska (fasta uppgifter)
- Ha **minst 9 fasta uppgifter per spår och del**, lika många i alla spår. Skriv varje uppgift med `fast({ kind:'choice', instr, prompt, options, answer, hints, solution })`. `kind:'text'` (med `answer` och `accept: [varianter]`) går också, men bara när svaret är ett kort, entydigt ord.
- Varje uppgift har ledtrådar, där den första är en ledande fråga, och en lösning som förklarar varför.
  - Bra felförklaring: `diagnose: () => 'Titta på … Vilket ord visar …?'`.
  - Lägg `diagnose` utanför `fast` om du behöver det. `fast` kopierar alla fält.
- Lästexter:
  - Lästexter visas med `figure: FIG.lastext('Rubrik', ['stycke 1', 'stycke 2'])`. I engelska lägger du till `'en'` som tredje argument.
  - **Skriv egna texter.** Citera aldrig böcker, sångtexter eller artiklar.
  - Fakta ska vara korrekta.
  - Håll texterna korta (40–120 ord).
- I engelska:
  - `prompt`, `options` och lästexter skrivs på brittisk engelska.
  - `instr`, `hints`, `solution` och `forklaring` skrivs på enkel svenska. Ett engelskt ord får stå inom citattecken.
  - Hörövningar: fältet `audio: 'Text som läses upp på engelska.'` Om enheten saknar röst visas texten i stället, så uppgiften ska fungera även då.
- Skrivuppgift (`skriv`): ta med en i delar där lektionen handlar om att skriva eller tala (referat, argumenterande text, nyhetsartikel, formellt mejl, tal och liknande).
  ```js
  skriv: { uppgift: 'Vad eleven ska skriva, kort och tydligt (3–8 meningar).',
           checklista: ['3–5 punkter eleven kan bocka av själv'],
           exempel: 'Ett kort exempel för den som inte kommer igång (1–2 meningar).',
           modell: { 1: 'Modelltext, kort och enkel.', 2: 'Modelltext som motsvarar målet.', 3: 'Modelltext med mer djup.' } }
  ```

### "Vad kan du redan?" (`vadKanDu`)
- 6–8 frågor: `{ del:'<del-id>', spar:1|2|3, uppgift: <samma sorts funktion som i delen> }`.
- **Alla delar** i området ska vara med, och **alla tre spår**.
- Frågorna ska stå i ordning från spår 1 till spår 3, så att spåret aldrig går nedåt i listan.
- Område med 6 delar, till exempel: del1 s1, del2 s1, del3 s1, del4 s2, del5 s2, del6 s3, del1 s3, del3 s3. Område med 2 delar: som i exemplet åk 7.
- Använd gärna samma funktioner som i spåren (till exempel `R.plusGanger`).

## Språk och ton (norvay-pedagogik, avsnitt 8)
- Följande ord får **aldrig** stå i något eleven ser: lätt, lätta, lättare, lättast, svår, svåra, svårare, svårast, grund, grundnivå, fördjupning, fördjupa, utmaning, utmanande, nivå, nivån, nivåer, spår, spåret, spåren, extra, bonus. Kontrollskriptet stoppar dem. Skriv om meningen, till exempel med "knepig" eller "klurig".
- Bemöt fel lugnt: "Inte riktigt. Titta på …". Skriv aldrig "Fel!" och aldrig "Du borde kunna".
- Åk 4–6: korta meningar, och förklara ämnesord direkt.
- Åk 7–9: saklig ton, inget barnsligt beröm.
- Använd påhittade namn med blandat ursprung (Amira, Elias, Noah, Sara, Liam, Hiba, Omar, Maja och liknande). Använd inga verkliga personer, utom historiska författare och liknande i svenska.
- Känslighet:
  - Undvik exempel som pekar ut kroppar, vikt, pengabrist i familjen, död, sjukdom eller familjeformer på ett sätt som kan göra ont.
  - Neutrala vardagsexempel fungerar bäst.
- Korrekt och kort svenska. Kontrollera stavning.
- Inga nätverksanrop, inga adresser, inga externa bilder och inga personuppgifter.

## Vanliga fel från granskningen av åk 4–5 (undvik dem)
- **1 + plural:** när ett slumpat tal kan bli 1 blir det "1 kulor", "1 gånger", "1 rutor". Gör en liten hjälpfunktion i din fil, till exempel `const st = (n, en, fler) => \`${n} ${n===1?en:fler}\``. Gäller även `aria-label` i figurer. Och tal som kan bli 0 ("högst 0 gånger").
- **Orimliga tal:** kontrollera storlekar i verkligheten (ett bord på 9 m, gem som väger 10 g, en myra på 4,5 cm, 5 dl ris per person, joggning 24 km/h). Välj intervall så att svaret alltid är rimligt.
- **Ordningen på alternativen blandas:** skriv aldrig "det första alternativet/problemet" i lösningen. Beskriv det i stället.
- **Genus:** "ett tåg", "ett suddgummi". Om du slumpar substantiv, slumpa artikel och pronomen med (`['tåg','Ett','det']`).
- **Pronomen:** skriv elevens namn i stället för "hon"/"han".
- **Flyttal:** avrunda decimalsvar med `Math.round(x*100)/100` så att det inte blir 6.359999999.
- **Två rätta svar:** i choiceQ får inget felalternativ också gå att försvara som rätt (till exempel en figur som bara är vriden).
- **Samma rätta svar varje gång** (från åk 7): i choiceQ ska rätt alternativ variera mellan körningarna, annars lär sig eleven gissa. Undvik också meningar i frågan som avslöjar svaret ("linjen går inte genom origo" när bara ett alternativ har ett startvärde). Kontrollera med ditt testskript hur ofta varje svar blir rätt.
- **Onödiga steg:** skriv inte "3 / 1 = 3" i lösningar.
- Skriv inte "påhittad" om recept, tåg, affärer och liknande (beslut av Mustafa 2026-12-23). Skriv bara "Ett recept …".

## Kontrollera innan du lämnar
1. Kör `node scripts/kontrollera-elevguiden.mjs --fil <din fil>` från repots rot tills det står **"Allt godkänt."** Varningar om livstemana gör inget.
2. Skriv ett eget litet node-skript i en **egen undermapp** (till exempel med ditt områdes namn), så att du inte skriver över andra agenters filer. Det ska ladda `innehall/verktyg.js` och din fil och skriva ut 5 exempel från varje uppgiftsfunktion.
3. Läs exemplen som en lärare.
   - Stämmer svaret?
   - Är ledtrådarna hjälpsamma?
   - Är texten naturlig?
   - Kan rätt svar bli dubbelt?
   - Kan talen bli konstiga, som 0, 1 eller orimliga priser?
4. Rätta allt du hittar.

## Rapport (ditt sista svar)
- Vilka filer du har skrivit, och vilka delar varje fil har.
- Vad du har flyttat från `gammalt/` (åk 7–9).
- Frågor till Mustafa, om något måste avgöras av honom, till exempel något som eleverna ser. Skriv annars "Inga frågor".
- Max 15 rader.

## Särskilt för svenska och engelska (fasta uppgifter, från omgång 8)
- **Rätt svar får inte synas på formen.** Det rätta alternativet ska inte vara längst, mest utförligt eller det enda i fullständig mening. Skriv alternativen ungefär lika långa och med samma ton. Kontrollera med ett skript: rätt svar får vara längst i högst ungefär 40 % av uppgifterna i varje del.
- **Bara ett försvarbart svar.** Språkfrågor har ofta flera möjliga svar. Läs varje felalternativ och fråga: "Kan en svensklärare godkänna det här?" Skriv i så fall om det eller frågan.
- **Variera frågeformen** inom delen: välj i en lucktext, hitta felet, ordna delar, läs en kort text och dra en slutsats, jämför två versioner, förklara varför. Högst tre uppgifter med samma mall i ett spår.
- **Lästexter:** samma text får användas i två eller tre uppgifter, men varje uppgift ska gå att lösa för sig, eftersom ordningen kan skifta. Upprepa därför `figure` i varje uppgift som behöver texten.
- **Felförklaringar:** `diagnose: raw => …` ska svara på just det alternativ eleven valde när det går, och sluta med en ledande fråga. Den får inte avslöja rätt svar. Ledtrådarna får inte heller göra det.
- **Alternativen blandas:** hänvisa aldrig till "alternativ A" eller "det första".
- **Citattecken** i svensk text skrivs ” ” (samma tecken på båda sidor), tankstreck –. Repliker börjar med talstreck.
- **Fakta** om ord, språk, författare och källor ska vara säkra. Är du osäker, välj ett annat exempel. Webbadresser i exempel är påhittade och slutar på `.example`, utan `http`.

## Vanliga fel från granskningen av svenska åk 7 (undvik dem)
- **Modelltexten bryter mot sin egen checklista:** räkna meningarna och pröva varje punkt i checklistan mot alla tre modelltexterna. De ska också följa det som delens uppgifter lär ut.
- **Repliker i modelltexter och exempel** står på egen rad: skriv `\n` före talstrecket och efter repliken.
- **Fakta som låter säkra men är omtvistade** (djurs förmågor, ords ursprung, årtal): slå upp dem med WebSearch eller välj ett annat exempel. Skriv i rapporten vad du har slagit upp. Skicka aldrig personuppgifter i en sökning.
- **Lektionen kan ha fel.** Hittar du ett tveksamt faktum i Lektionsguidens lektion, använd ett säkert exempel här och skriv det i rapporten. Ändra inte lektionen.
- **Trygghet i berättelser:** unga följer inte med okända vuxna hem, och riskfyllt beteende belönas inte.
- **Ordningsuppgifter** (A – B – C) ska ha olika rätta svar.
- **Ledtrådar** ska inte peka ut exakt ord eller rad där svaret står.
- **Från åk 8:** lösningen ska stämma med händelsernas ordning i lästexten, och exemplet i förklaringen får inte dra slutsatser som inte går att hitta i det. Varje belägg i en modelltext ska förklaras. Modelltexter med källor har källhänvisning efter **varje** uppgift som kommer från en källa.
- **Årtal för lagar och beslut:** skilj på när något beslutades och när det började gälla.
- **Skrivuppgift med en berättelse i:** skriv instruktionen först, sedan `\n\n`, sedan berättelsen med repliker på egna rader (`\n`). Appen visar radbrytningarna.

## Särskilt för engelska (från omgång 11)
- **Språkfält:** `lang:'en'` på en uppgift betyder att `prompt` och `options` är på engelska. Är frågan på svenska men alternativen på engelska: utelämna `lang` och skriv `optLang:'en'`. Är frågan på engelska men alternativen på svenska: `lang:'en', optLang:'sv'`. Blanda inte språk inom samma fält; ett engelskt ord i en svensk mening går bra. Appen läser upp varje del med rätt röst.
- **Lästexter:** `FIG.lastext('Title', ['…'], 'en')`.
- **Hörövning:** `audio:'…'` tillsammans med `lang:'en'` (rösten följer `lang`). Texten i `audio` får inte också stå i `prompt`. Dialoger läses av en enda röst: låt repliken visa vem som talar (”Hi, it's Sam.”). En ledtråd får återge en del av det som sägs, men inte peka ut svaret.
- **Skrivuppgift:** `skriv: { lang:'en', … }`. `uppgift` och `checklista` skrivs på svenska, `exempel` och `modell` på engelska (bara engelska, inga svenska inledningar).
- **Brittisk stavning:** colour, favourite, centre, organise, travelled, programme. Datum: 5 May. Citattecken i engelsk text: ‘ ’ eller “ ”, apostrof ’ i löptext.
- **Textsvar:** ta med rimliga varianter i `accept`: med och utan artikel, sammandragen och utskriven form (don't / do not). Stor eller liten bokstav och apostrofens form spelar ingen roll.
- **Nivå enligt kursplanen:** åk 7 enkel och tydlig engelska (ungefär A2.1), åk 8 A2.2, åk 9 ungefär A2.2–B1.1. Ord över det förklaras i `ord` eller syns av sammanhanget.
- **Ledtrådarna** förklarar på svenska varför formen eller ordet passar. Skriv ut grammatikregeln kort.
- **Fler rätta svar:** engelska luckor tillåter ofta flera tempus eller ord. Se till att ett tidsord eller sammanhanget bestämmer svaret.

### Vanliga fel från granskningen av engelska åk 7
- **Tempus i verbluckor:** ”every week” och ”often” utesluter inte dåtid. Skriv tempus i instruktionen (”Skriv verbet i present simple.”) eller låt sammanhanget bestämma.
- **Artikeln avslöjar:** ”an ___” med bara ett alternativ på vokal. Lägg artikeln i alternativen i stället.
- **Pronomen:** upprepa inte namnet i varje mening (”Noah's key … Noah phoned”). Använd he/she/they när det är naturligt.
- **Could:** en enda lyckad händelse i dåtid är ”opened” eller ”managed to”, inte ”could open”.
- **Reason och example är olika saker:** ett exempel är en viss händelse eller sak, inte ett allmänt skäl.
- **Repliker i engelska modelltexter** står på egen rad (`\n`).
- **Ledtråden får inte citera meningen där svaret står** så att bara sista ordet återstår.
- **Lösningen ska säga samma sak som ljudet eller texten,** också i tempus.

### Vanliga fel från granskningen av engelska åk 8
- **Frågan ska passa det rätta svaret ordagrant** (”feeling of the busy market” när slutet beskriver en tom marknad).
- **Nyhetstexter får inte säga emot sig själva** om tid: ”after a test” när testet pågår.
- **Årtal gäller ofta bara en del av en sak** (pant på burkar 1984, plastflaskor 1994). Slå upp vad årtalet gäller.
- **Yrken och räknebara substantiv i alternativ** får artikel: ”an airline pilot”.
- **Repliken avslutas också med radbrytning** när texten fortsätter efter den.
- **Felförklaringen utgår från vad uppgiften säger,** inte från något som inte står där.
- **Exempel i mejlform** har samma tomrader som modelltexterna.
- **Whether** i stället för ”If …” i fristående alternativ, med förklaring på svenska i ledtråden.

## Särskilt för engelska åk 4–6 (från omgång 20)
Går före reglerna för engelska åk 7–9 när de säger olika. Reglerna i "Särskilt för svenska åk 4–6" om inga lektionstexter, muntliga delar, ton och trygghet gäller också, liksom alla listor "Vanliga fel".
- **Språk:** förklaring, instr, fråga, ledtrådar, felförklaringar, lösning och ordförklaringar på svenska. Lästext, ljud, alternativ och det eleven skriver på engelska. Fältet: utelämna `lang`, skriv `optLang:'en'` när alternativen är engelska. I åk 6 får korta frågor med kända ord vara på engelska (`lang:'en'`).
- **Engelska i frågan:** ett ord eller en kort mening inom citattecken går bra i en svensk fråga. En längre engelsk mening eller dialog läggs i `FIG.lastext(rubrik, […], 'en')`, så att den läses upp med engelsk röst. En lucka `___` i engelsk mening ligger också i lästexten.
- **Hörövning:** `audio:'…', audioLang:'en'` med svensk fråga. Uppgiften ska gå att lösa även när ljudet visas som text, och då inte bli meningslös. En sak i taget: högst 2 korta meningar i åk 4, 3 i åk 5, 4–5 i åk 6.
- **Nivå:** åk 4 ungefär A1, åk 5 A1–A2, åk 6 A2. Åk 4: vanliga ord, presens, meningar på högst 8 ord. Nya ord förklaras i `ord` eller syns av sammanhanget. Fråga hellre om betydelse i en situation än om ren översättning.
- **Lästexter:** åk 4 20–50 ord, åk 5 40–80, åk 6 70–120.
- **Skriva ett ord:** ordet ska vara klart bestämt av sammanhanget. Vid stavning: ge första bokstaven eller välj bland ord i en ruta. Godkänn brittisk och amerikansk stavning (colour, color), siffra och ord (7, seven) när båda är rimliga.
- **Skrivuppgift:** 2–4 meningar i åk 4, 4–6 i åk 5, 5–8 i åk 6. Checklista på svenska. Modelltexten i spår 1 ligger nära det eleven själv kan skriva. Eleven skriver om en påhittad person eller får veta att den kan hitta på.
- **Privat:** eleven uppmanas aldrig att skriva sitt riktiga namn, sin adress, sin skola eller vad familjen firar. Familjer ser olika ut: en vuxen, två mammor, mormor, bonussyskon.
- **Annat modersmål:** jämför inte bara med svenska. Visa mönstret med exempel (I am, you are, she is).
- **Ledtråden** får inte innehålla det engelska svaret.
- **Uttal:** låt aldrig ett svar bero på hur den inlästa rösten uttalar något (bara tydliga ord, inte ship/sheep).

### Vanliga fel från granskningen av engelska åk 4
- **Mat efter like:** apple, carrot och banana utan -s går att försvara (maten i sig). Använd djur och saker när -s är poängen.
- **Tider:** "three thirty" och "half three" är också riktig engelska. Säg i frågan hur tiden ska skrivas och ge vänlig förklaring.
- **Don’t you like …?** är också en fråga. Säg hur många bokstäver ordet har om bara Do ska passa.
- **His och her** i gåtor får inte kunna syfta på två personer. Använd namn.
- **Regler med "alltid"** stämmer sällan ("efter I kommer alltid am"). Skriv vad som gäller i uppgiften.
- **Färger i texten** ska stämma med färgen på bilden.
- **"Innan du lyssnar"** får bara stå där det finns ett ljud.

### Vanliga fel från granskningen av engelska åk 5
- **Ledtråden beskriver inte svaret** så att det bara går att gissa rätt ("Där köper man bröd" när svaret är bageri). Peka på ordet i ljudet eller texten i stället.
- **Felförklaringar för ord ur texten:** ta med ordet precis som det står där (feeds, inte bara feed).
- **Sista repliken** i en modelltext står på egen rad, och meningarna i repliken räknas med.

### Vanliga fel från granskningen av engelska åk 6
- **Hänvisa aldrig till en annan uppgift** eller en text som inte syns ("Tänk på stycket om bin"). Eleven får 8 av 9 uppgifter i blandad ordning.
- **Citera inte meningen runt svaret i ledtråden** ("A cloud of dark …"). Då återstår bara svaret.
- **Luckor med ett kort ord:** skriv vad ordet betyder redan i frågan om flera ord passar (own, old, new).
- **"Du" i frågan ska stämma för alla:** låt en påhittad elev ha börjat skolan vid sex år, inte läsaren.

## Särskilt för svenska åk 4–6 (från omgång 16)
Går före reglerna för åk 7–9 när de säger olika.
- **Språk:** korta meningar, vardagsord, en tanke i taget. Fråga och svarsalternativ ska gå snabbt att läsa. I åk 4: helst högst 12 ord per mening och högst 10 ord per alternativ. Ett nytt ämnesord åt gången, förklarat i `ord`.
- **Lästexter (egna):** åk 4 60–100 ord, åk 5 90–130, åk 6 120–170. I åk 4 har spår 1 texter på 25–60 ord. Återanvänd samma text till flera uppgifter i samma spår, så att eleven slipper läsa nytt varje gång. Dela i stycken. Texter ska ha något att bry sig om: en gåta, ett djur, en uppfinning, något som går fel och löser sig.
- **Inga lektionstexter:** lektionens egna texter och exempel används inte igen. Träna samma mål med nya.
- **Skrivuppgift:** 3–5 meningar i åk 4, 4–7 i åk 5, 6–10 i åk 6. 3–4 punkter i checklistan, som eleven själv kan se i sin text. Modelltexten i spår 1 är kort och ligger nära det eleven själv kan skriva.
- **Muntliga delar:** appen kan inte höra eleven. Träna på att välja, ordna och förbereda. Skrivuppgiften blir en förberedelse, till exempel stödord.
- **Inte barnsligt:** varm och rak ton, inga utropstecken i rad, inget överdrivet beröm.
- **Trygghet:** barn följer inte med, möter eller går hem till okända, är inte ute ensamma på farliga platser (is, vatten, tåg, eld) och löser inte farliga saker utan en vuxen. Hemligheter som gör ont ska berättas för en vuxen.
- **Inte samma uppgift som i åk 7–9:** sök i innehall/svenska-ak7.js till -ak9.js.

### Vanliga fel från granskningen av svenska åk 4
- **Ordningsuppgifter:** pröva alla ordningar. En händelse som berättaren kan nämna tidigare ger två rätta svar.
- **Frågan ska stå för sig själv.** Inget "även" eller "också" som syftar på en annan uppgift. "Vad kan du redan?" visar frågan utan sammanhang.
- **Ledtrådar som citerar texten** ska citera exakt.
- **Modelltexter** följer varje punkt i checklistan, även att mellanrubriken passar till hela stycket under.
- **Omtvistade årtal och siffror** tas bort eller skrivs ungefärligt.
- **Samma ämne i två delar:** varje lästext har ett eget ämne i hela årskursen.
- **Lektionens inledningar och exempelmeningar** får inte återkomma, inte ens lätt ändrade.

### Vanliga fel från granskningen av svenska åk 5
- **Skriv ett ord:** leta själv efter fler ord som passar. Finns det ett till riktigt ord ska uppgiften bytas eller ordet godkännas.
- **Vad saknas?** Bara en sak får saknas. Läs källan mening för mening och pröva varje alternativ.
- **Ledtråd som ber eleven bygga ord:** pröva vad som händer med varje ord i listan. Det får inte bli något grovt.
- **Rätt svar i egna ord** måste stämma exakt med källan, inte bara nästan.
- **Ämnesord som används i en fråga** ska finnas i förklaringen (till exempel "modellen").
- **Syftning:** "nu", "talet", "en annan sida" och "de" får inte kunna betyda två saker.
- **Spår 3 är inte spår 1 en gång till.** Det ska kräva tolkning, jämförelse eller motivering.
- **Lektionens Start- och Fortsätt-blad** räknas också som lektionens exempel. Läs dem och undvik deras ord och upplägg.
- **Checklistans krav** ska ha nämnts i förklaringen eller uppgiften.

## Gemensamt för NO, SO, teknik och moderna språk (från omgång 23)
Hela uppdraget står i `content/plan-resten.md`. Det går före äldre regler när de säger olika. Alla listor "Vanliga fel" gäller också här.
- **Varje del:** kort förklaring, ett exempel, ordförklaringar och exakt 27 fasta uppgifter (9 per spår), alla med minst två ledtrådar (den första en ledande fråga) och en lösning. `antal: 8`.
- **"Vad kan du redan?":** 6–8 frågor per område, ordnade från spår 1 till spår 3. Alla delar och alla spår är med. Har området bara en del: 6 frågor (två per spår).
- **Samma mål och ämnesord som lektionen,** men nya texter, exempel, föremål och siffror. Läs lektionens snabbvy, nyckelord, alla tre bladen och facit.
- **Spåren skiljer sig i tänkande, inte i ämne:** 1 = känna igen och använda begreppet i en konkret situation, ett steg i taget. 2 = förklara samband och använda begreppet i en ny situation. 3 = jämföra, värdera, hitta felet, dra slutsatser av flera uppgifter.
- **Högst en tredjedel rena faktafrågor** (årtal, namn, ord). Högst tre uppgifter med samma mall per spår.
- **Uppgiftstyper:** flerval, kort text, tal och ordna rader (bokstäver i rätt ordning). Rätt svar är längst i högst 40 % av flervalen i varje del. Varje felalternativ är en rimlig tanke eller en vanlig missuppfattning och får en egen felförklaring som slutar med en ledande fråga.
- **Skrivuppgift** bara där eleven ska förklara, jämföra eller resonera, högst en per del. Åk 4: 3–5 meningar. Åk 5: 4–7. Åk 6: 6–10. Åk 7–9: som i svenska åk 7–9.
- **Lästexter:** åk 4 60–100 ord (spår 1: 25–60), åk 5 90–130, åk 6 120–170, åk 7–9 högst 180.
- **Fakta** kontrolleras mot säker källa (Skolverket, SMHI, Livsmedelsverket, 1177, Riksdagen, SCB, Naturvårdsverket, FN, NE och liknande). Skriv källa och datum i rapporten. Osäkra fakta byts ut. Siffror som ändras får årtal i texten och skrivs i rapporten under "Kontrolleras varje år".
- **Fel i Lektionsguiden:** ändra inte, skriv upp det i rapporten.
- **Nivåorden är spärrade även i ämnesspråk:** skriv "väger lite" (inte lätt), "märken i snön" eller "tassavtryck" (inte spår), "därför att" (inte på grund av), "höjd" eller "hur högt vattnet står" (inte nivå).
- **Figurer:** egna enkla SVG med `viewBox`, `role="img"` och en `aria-label` som ger samma upplysningar som figuren utan att säga svaret. Bara `currentColor`, `fill="none"` och `var(--n-terracotta-soft)`. Text i figuren minst 13 i en viewBox som är 300 bred. Går figuren inte att göra tydlig och riktig används text eller tabell.
- **Tabeller** görs som HTML-tabell i `figure` med `<caption>` och `<th scope>`, högst fyra kolumner så att den får plats i mobilen (375 px).

## Särskilt för NO
- **Variera:** förutsäga vad som händer, läsa tabell och diagram, ordna steg, para ihop orsak och verkan, tolka en figur, hitta felet i en slutsats, välja rättvist försök.
- **Vanliga missuppfattningar** ligger i felalternativen (växten får sin massa från jorden, årstider beror på avståndet till solen, strömmen förbrukas i lampan, tyngre saker faller alltid fortare) och bemöts med en ledande fråga.
- **Systematiska undersökningar:** eleven planerar, tolkar resultat och drar slutsatser i appen. Appen ber aldrig eleven göra ett försök på egen hand. Skriv "Försöket gör ni i klassrummet med läraren" där det behövs.
- **Säkerhet:** inga instruktioner som går att härma farligt med eld, el, starka ämnen eller blandning av hushållskemikalier. Delarna om brand, farosymboler, elsäkerhet och labb handlar om att förebygga och om vad man gör om något händer (hämta en vuxen, ring 112). Ät aldrig svamp, bär eller växter som en vuxen inte har godkänt; smaka aldrig på okända ämnen.
- **Räkning i fysik och kemi:** enkla tal, enheten skrivs i frågan. Svar godtas med och utan enhet. Formler skrivs som i lektionen.
- **Känsliga delar:**
  - Kroppen förändras (åk 6): fakta och trygghet. Alla utvecklas i egen takt. Inga frågor om elevens egen kropp.
  - Relationer, sexualitet och samtycke (åk 9): fakta, lag och respekt. Olika sexuella läggningar och könsidentiteter är med som en självklar del. Inga frågor om egna erfarenheter, ingen skrivuppgift om det egna livet. Lagen kontrolleras. Avsluta med vem man kan prata med: elevhälsan på skolan, ungdomsmottagningen, BRIS.
  - Mat och matspjälkning: inga kalorier, ingen vikt, ingen bantning, inget "nyttigt/onyttigt".
  - Kroppens organ: utgå inte från att alla kroppar fungerar likadant. Inga exempel med sjukdom eller död.
  - Gener och arv: inga uppgifter om elevens egen familj eller släktlikhet.
  - Klimat: korrekt och tydligt, med vad samhället och människor gör. Inte skrämmande.

### Vanliga fel från granskningen av NO åk 4
- **För nära lektionen:** byt både siffror, saker och frågor. Samma mätning, blandning eller exit ticket med ett ord utbytt räcker inte.
- **Samma uppgift i flera ämnen:** "gissningen stämde inte", "ett ___ test" och "då är det inte metall" fanns i två eller tre ämnen. Läs de andra ämnenas delar innan du skriver undersökningsuppgifter.
- **Exemplet får inte vara svaret** på en uppgift i samma del, och en uppgifts figur får inte visa svaret på nästa.
- **Oförklarade ord:** rättvist, slutsats, samband, art, magnetisk, avdunsta. Förklara i delen eller skriv om. "Vad visar tabellen?" räcker ofta.
- **"Alla … inte"** kan betyda "ingen". Skriv "bara en del".
- **Verkligheten:** ett barn som vet mer får inte få fel (stålbåtar flyter, luft väger inte på en vanlig våg om den inte är hoppressad).
- **Spår 3 ska kräva mer än att läsa av en rad.** Låt eleven jämföra, förklara eller välja bort uppgifter som inte behövs.
- **"Inte riktigt."** skrivs av appen före varje felförklaring. Börja inte förklaringen med det.

### Vanliga fel från granskningen av NO åk 5
- **Ledtråd 2 var svaret** i fyra uppgifter ("Man mäter från fästet till viktens mitt"). Skriv en ledtråd som visar var eller hur man letar.
- **En uppgift får inte bygga på en annan** ("Klassen ville bara ändra …"). Skriv om hela situationen.
- **Säkerhetsråd ska vara fullständiga på alla ställen:** undantaget (rök i trapphuset) stod bara i en uppgift. Skriv också när rådet gäller.
- **Regler som barn kan ha hört:** skilj på eldningsförbud och skärpt eldningsförbud. Kontrollera ordet hos myndigheten.
- **Vardagsföremål nära en fara** (gaffel i ett glapp) byts mot något annat.
- **"X säger: … Vad är fel?"** högst tre gånger per spår, räknat över hela delen.
- **"Gånger längre"** är tvetydigt. Skriv "gånger så lång".
- **Felalternativ som är skämt** (glas, apelsinsaft) byts mot en tanke som en elev verkligen kan ha.

### Vanliga fel från granskningen av NO åk 6
- **Staplar måste gå att läsa av:** frågar uppgiften efter ett tal ska stapeln sluta på ett streck på axeln.
- **"Lika mycket" luft** kan betyda lika många kilo. Skriv "en liter varm luft väger mindre än en liter kall luft".
- **En regel med villkor** (1 grad per 100 meter) ska ha villkoret i varje uppgift, inte bara i en.
- **Godta det riktiga ämnesordet** också när vardagsordet är svaret (rost och järnoxid).
- **Kroppen:** skriv så att även den som är tidig, sen, har oregelbunden mens eller en kropp som inte passar in i två grupper får ett lugnt svar. Skriv i varje sådan uppgift vem man kan prata med.
- **Tabeller med tre kolumner:** högst cirka tio tecken per ruta i kolumn två och tre, annars går de utanför mobilskärmen.
- **Ord i frågor och lästexter** (halm, dyngbagge, ekosystem) förklaras direkt i meningen eller byts.

### Vanliga fel från granskningen av NO åk 7
- **Rätt svar av fel anledning:** pröva om en vanlig felräkning ger samma tal som facit (kubens yta 24 och skillnaden 24).
- **Uppgifter som löser varandra:** en uppgifts text får inte vara svaret på en annan i samma del.
- **Säkerhet:** skriv aldrig vilka hushållsmedel som tillsammans ger giftig gas. Vid frätande ämne i ögat: skölj direkt, ring 112 så snart det går medan sköljningen fortsätter.
- **Obekräftade yrkesmetoder** (räddning på is) byts mot en vardagssituation.
- **Miljöregler ändras:** kontrollera om en art får säljas, odlas eller transporteras innan du skriver vad människor kan göra.
- **"Alla … inte"** kan betyda ingen. Skriv "bara en del".
- **Samma figur som lektionen** räknas som upprepning, även när frågan är omskriven.
- **Felförklaringen** får inte syfta på en annan uppgift eller något som inte står i frågan ("paret").

### Vanliga fel från granskningen av NO åk 8
- **Text på färgad yta i figurer:** en yta med `var(--n-terracotta-soft)` som har text ovanpå ska ha `fill-opacity:.35`. Annars är kontrasten för låg i båda lägena.
- Kontrast i figurer: text minst 4,5:1, linjer och former minst 3:1, i båda lägena. Även linjer och prickar på orange yta kräver `fill-opacity:.35` och kantlinje. Orange punkter och bågar utan kant: `--n-terracotta`. Rutnät och hjälplinjer: opacitet minst .8. Det som är "färgat" ska också ha ränder eller märke. Ljusa kanter: `var(--t-bg,var(--n-tint))`.
- **Facit i frågan:** svaret på en räkneuppgift får inte vara ett tal som redan står i frågan.
- **Tumregeln ger svaret:** när uppgiften ska räknas på ett sätt får tumregeln (10 procent) inte ge samma tal.
- **Formler och namn i samma del:** en jon eller formel som är svaret i en uppgift får inte stå i en annan uppgifts tabell eller alternativ.
- **"Minst":** skriv om så att det inte går att läsa på två sätt ("de minsta sakerna", "det lägsta antalet").
- **Källa i ett råd:** nämn bara en myndighet om den verkligen ger just det rådet.
- **Ord som förklaras i en uppgift** måste förklaras i varje uppgift där de behövs, för uppgifterna visas blandade.

### Vanliga fel från granskningen av NO åk 9
- **Hjälp åt båda hållen:** i delar om gränser ska det finnas hjälp både för den som har blivit utsatt och för den som är orolig för att ha gått över någons gräns.
- **Lagtext får inte skrämma bort från hjälp:** skriv vem lagen riktar sig mot, och att den som är utsatt alltid kan söka hjälp.
- **Tystnadsplikt:** lova aldrig mer än vad som gäller. Nämn att det finns undantag och att man kan fråga innan man berättar.
- **Felräkning som ger facit:** pröva de vanligaste felräkningarna, till exempel bara en subtraktion, och byt tal om någon ger rätt svar.
- **Skämtsamma felalternativ:** ett svar som ingen skulle välja hjälper inte. Använd vanliga missuppfattningar.
- **Lektionens exit ticket** får inte komma tillbaka med en ny berättelse runt samma fråga.
- **Uppgift om "minst" eller "alltid" i ett råd** måste stå i källan. Skriv annars försiktigare.

## Särskilt för SO
- **Geografi:** egna enkla kartskisser, klimatdiagram och tabeller. En karta som inte går att rita riktigt ersätts med text. Rita inga omtvistade gränser.
- **Historia:** orsaker, följder, förändring och källor går före årtal. Skriv egna korta källtexter och märk dem som skrivna för övningen. Hitta aldrig på citat av verkliga personer.
- **Religionskunskap:** skriv "många kristna …", "en del muslimer …", aldrig "de tror". Visa variation inom varje religion. Samma ton och samma sorts frågor för alla religioner och för sekulära livsåskådningar. Ingen tro beskrivs som konstig, strängare eller bättre.
- **Etik och livsfrågor:** frågan har inget rätt svar när den gäller åsikter. Fråga vilket argument som passar, vad som är konsekvens eller plikt, eller vad som saknas i resonemanget.
- **Samhällskunskap:** partipolitiskt neutral. Politiska idéer beskrivs så att deras egna anhängare skulle känna igen sig. Inga nuvarande politiker eller partier.
- **Eleven får aldrig frågor** om egen tro, politisk åsikt, familjens pengar, ursprung eller varför familjen har flyttat.
- **Känsliga delar:**
  - Samerna och staten, Samisk religion förr och nu, Sveriges nationella minoriteter: säkra källor (Sametinget, Isof, minoritet.se). Levande kulturer i nutid, inte bara historia.
  - Andra världskriget och Förintelsen: sakligt och värdigt, källa Forum för levande historia. Inga spel- eller tävlingsinslag, inga uppgifter där eleven ska vara förövare eller offer, inga detaljer om våld. Inga raster, streck eller beröm som låter glatt i den delen. Kräver det en ändring i appen: fråga Mustafa.
  - Imperialismen, Migration och urbanisering: respektfullt språk. Människor på flykt är personer, inte problem eller siffror.
  - Livet och döden (åk 9): filosofiska och religiösa synsätt. Inget om självmord som exempel. Avsluta med vem man kan prata med om frågorna blir jobbiga.
  - Från brott till dom: hur rättssystemet fungerar. Inga våldsbrott som exempel.
  - Budget och sparande, Skatt och välfärd: påhittade personer, ingen skam kring att ha lite pengar.
  - Desinformation och påverkan: påhittade sidor och konton. Lär inte ut hur man gör desinformation.

### Vanliga fel från granskningen av SO åk 4
- **Ledtråden pekar på fel svar:** pröva varje ledtråd mot alla alternativ, inte bara mot det rätta.
- **Två källor om samma dag:** mallen "olika roller" får bara finnas i en del per årskurs.
- **Rätt svar är kortast:** när felalternativen är långa syns svaret på formen. Gör dem ungefär lika långa.
- **Skäl i en berättelse:** fråga efter "det troligaste skälet" när texten inte säger det rakt ut.
- **"Alla … inte"** ska vara "många … inte" också i rätt svar.
- **Mått och ord från förr** (tunna, socken, latin) förklaras i varje uppgift där de används.
- **Fakta som bara står i felförklaringen** måste stå i frågan, annars kan eleven inte utesluta svaret.
- **Lektionens siffror** (8 mm, 6 månader) får inte komma tillbaka i en ny berättelse.

### Vanliga fel från granskningen av SO åk 5
- **Felsvar om pengar i religionsdelar** kan ligga nära en stereotyp. Använd andra felsvar.
- **Övergrepp blir en räkneuppgift:** räkna aldrig på tvång eller förluster. Räkna på något från i dag i stället.
- **Vem gjorde det?** Skriv "staten tvingade samer", inte "samer tvingades". Skriv inte "väljer att flytta" om någon flydde från tvång.
- **Peka inte ut en religion** i exempel på diskriminering: skriv "barn med en viss religion". Kontrollera att exemplet verkligen är förbjudet i lag.
- **"Först" och "hela"** i tabeller kontrolleras mot en källa (till exempel den första Bibeln på ett språk).
- **Axelsiffror** med fyra siffror behöver högst fyra steg på axeln, annars krockar de i mobilen.
- **Två uppgifter med samma slutsats** i en del räknas som en upprepning även om föremålen är olika.

### Vanliga fel från granskningen av SO åk 6
- **Läs varje felsvar i livsfrågor för sig:** kan det förstås som något om att inte leva? Byt då ut det.
- **Halvvägs ger rätt svar:** i en uppgift i två steg får svaret i steg ett inte vara samma tal som facit.
- **Svaret står i nästa uppgift:** ett ord som är facit i en uppgift får inte stå i en annan uppgift i samma spår.
- **Samma berättelse med nya namn:** "barn vill ha något och kommunen röstar" räknas som en upprepning från åk 5.
- **Felsvar om stöd, språk eller religion** får inte vara fördomar (högre bidrag än lön, hemligheter, sämre människor).
- **"Saknar"** om en livsåskådning låter som en brist. Skriv "finns i de två första men inte i det sista".
- **Linje ovanpå staplar:** staplarna ska ha fill-opacity:.35, annars syns linjen dåligt i mörkt läge.

### Vanliga fel från granskningen av SO åk 7
- **Ordfrågans svar står i en grannuppgift:** sök efter facitordet i alla frågor, svar, ledtrådar och lösningar i samma spår (`node arbete/granska/lack.mjs <åk>`).
- **Skrivuppgiften kopierar delens lästext** eller en uppgift. Byt situation, inte bara namn.
- **Berättelser från tidigare årskurser kommer tillbaka** med nya namn (den hemliga festen). Sök på situationen.
- **Felsvaret är möjligt på riktigt:** fråga dig om man faktiskt kan göra så (odla mindre, behålla en slängd plånbok).
- **Skämt i spår 1** (vila, ha roligt, brunt vatten) byts mot verkliga missuppfattningar.
- **Slaveri och tvång i passiv form:** skriv vem som gjorde eller tillät det, och jämför aldrig ner det ("det var mindre än …").
- **Bara det rätta argumentet har den ena åsikten:** ge minst ett felsvar från samma sida.
- **Desinformation:** fråga varför människor blir lurade, inte varför lögnen fungerar bra.
- **Tolkningar skrivs som tolkningar:** "forskare tror", "forskare diskuterar", särskilt om forntiden.
- **"X säger … Vad talar tydligast emot?"** högst en gång per ämne och årskurs.
- **2 + 2 och 2 · 2 ger samma svar.** Välj andra tal när ytan förstoras.

### Vanliga fel från granskningen av SO åk 8
- **Ett felsvar som säger att en falsk lära var sann** får inte finnas, inte ens med bra bemötande. Fråga hur läran spreds eller vem som styrde.
- **Fördomar som felsvar i statistikfrågor** (kvinnor och politik, äldre och telefoner). Låt felsvaret vara en felläsning av siffran.
- **En nutida stridsfråga jämförd med en gammal orätt:** visa ett argument från varje sida, annars lutar frågan.
- **Exemplet, en uppgift och skrivuppgiften har samma situation.** Jämför alla tre innan du lämnar.
- **Samma slutsats flera gånger i en del.** Skriv varje uppgifts slutsats på en rad och jämför.
- **Bara rätt svar säger emot (eller håller med):** låt felsvaren ta samma ställning av fel skäl.
- **"Blev mördad", "hotas och slås":** skriv vem som gjorde det, även i ordna-rader.
- **Lösningen får inte hänvisa till svarens ordning** ("den första meningen"). Svaren blandas.
- **En ordna-uppgift ska bara ha en rimlig ordning.** Pröva att byta plats på två rader.
- **En ny lag som kan ändras** används i högst en uppgift per del, och åldern räknas när brottet begicks.
- **Förklara inte ett svårt ord i frågan om ordet bara står i rätt svar.** Skriv svaret enklare och ta ordet i lösningen.
- **Text under diagram:** högst cirka 30 tecken, annars klipps den av.

### Vanliga fel från granskningen av SO åk 9
- **Förintelsen:** ett felsvar får inte göra förföljelsen mildare, säga att "ingen märkte något" eller låta förövarna vara hjälpsamma. Bara fel om ordning, källa eller orsak.
- **Pengar som felsvar om judar** är en stereotyp, också när frågan gäller en källa.
- **Förövarnas ord** ("programmet") byts mot vad de gjorde: "nazisterna mördade".
- **Död och sorg:** läs felsvaren som den som nyss har mist någon ("bortglömd", "ingen behöver komma").
- **Arbetslöshet och funktionsnedsättning:** felsvaret får inte lägga felet på personen.
- **Skämt som felsvar** ("planen blir en badplats") lär inget. Välj ett misstag som en elev faktiskt gör.
- **Ledtråd med både början och slutet** av ordet ("en- … -kät") är svaret.
- **"Sina" och "då":** kontrollera vad orden syftar på, särskilt i meningar om övergrepp.
- **"Gånger fler"** är tvetydigt. Skriv "gånger så många".
- **Modelltexter och ordlista räknas också:** modellen får inte upprepa slutsatsen i en uppgift, och ordlistans exempel får inte vara en uppgifts uträkning.
- **Lugn ton:** en del om död, förföljelse eller sorg läggs i `LUGNA` i `index.html`. Fråga Mustafa först.

## Särskilt för teknik
- **Variera:** förstå ett system, hitta felet, välja material och motivera, läsa ritning, ordna steg i ett program, förutsäga vad programmet gör.
- **Program** visas som text eller enkla block i figuren. Eleven kör ingen kod i appen.
- **Ritning och skala:** figurerna har rätt proportioner.
- **Säker och privat på nätet, AI, data och övervakning:** kontrollera lagar och åldersgränser. Inga namn på riktiga appar som exempel på bra eller dåligt.
- **Vem passar för teknik?** Utmana stereotyper utan att upprepa dem som svar.

### Vanliga fel från granskningen av teknik åk 4–6
- **Exemplet löser den första uppgiften:** jämför exemplet med varje uppgift, också i spår 1.
- **Modelltexten följer inte det uppgifterna lär ut:** kräver en uppgift exakta instruktioner ska modellen också ha antal steg och riktning.
- **Nätsäkerhet:** ett felsvar lägger aldrig skuld på den som är lurad. Fråga vad som hjälper, inte vems fel det är.
- **Råd om koder:** skilj på när sidan ber om koden vid inloggning och när en person ber om den.
- **Hållfasthet:** ingen går eller står på en lös planka. Den sitter fast, eller så är lasten en låda.
- **El nära vatten:** skriv att det är ett litet batteri.
- **Råd ("bör") och krav ("ska")** är olika saker. Ett datum i en regel betyder inte att alla är klara då.
- **Ett felsvar om när en teknik passar** får inte vara ett läge där tekniken faktiskt används.
- **Exit ticket i ny förpackning:** "vilken del utför instruktionerna" och "visa för en annan skola" kom tillbaka med ny berättelse.
- **Samma skrivupplägg i två ämnen** (följ en pryl, ett steg och miljön): läs de andra ämnenas skrivuppgifter i årskursen.
- **"Skruv är bättre än lim"** högst en gång per del.
- **Upplysningar i ett felsvar** (vikten på däcken) måste stå i frågan eller tabellen.
- **Ordfrågor:** godta fler riktiga ord (resår, sensorer, rötgas).

### Vanliga fel från granskningen av teknik åk 7–9
- **Två grupper människor i en uppgift:** inget felsvar får rangordna dem ("kör bäst", "är bättre på").
- **Yrken:** ett felsvar nedvärderar aldrig ett yrke eller en kort utbildning, och säger inte att personen ska ändra sig.
- **Ledtråd till en tabell eller figur** nämner bara sådant som står där.
- **Beskrivningen av en figur** har samma ord som figuren, och riktningar (mot, bort från) stämmer med det ritade.
- **Lista med exempel** ("Vilket går åt andra hållet?") återanvänder inte delens andra uppgifter. Då står deras svar där.
- **Skala och tal:** exemplet, uppgiften och skrivuppgiften får inte ha samma lösning, även om föremålen är olika.
- **Räkna föremål och teman:** högst två uppgifter om samma sorts sak, och högst en tredjedel med samma budskap.
- **"Vad kan du redan?"** prövar delens huvudord, inte ett sidotema.
- **AI "tänker" inte,** inte heller i ett felsvar.
- **Diagram** har samma avgränsning som källan (tunga lastbilar, inte alla lastbilar).
- **Skydd på maskiner:** skriv vem skyddet skyddar. Två knappar skyddar den som trycker, inte alla.
- **Text längst ner i en figur** behöver cirka 8 enheters marginal, annars klipps g, p och y.
- **Jämför med alla lägre årskurser,** inte bara året före.

## Särskilt för spanska, tyska och franska
- **Språk:** förklaringar, frågor, ledtrådar och lösningar på svenska. Det eleven läser, hör, väljer och skriver är på språket. I åk 9 får korta frågor vara på språket.
- **Nivå** kontrolleras mot kursplanen i moderna språk. Åk 6 utgår från noll.
- **Samma upplägg i de tre språken men egna exempel,** inte översättningar av varandra.
- **Uppläsning** med enhetens egen röst på rätt språk. Saknas rösten visas texten med samma sorts meddelande som i engelskan ("Den här enheten har ingen spansk röst. Läs texten i stället.").
- **Tecken:** svar utan accent, tilde, ç eller omljud godkänns när ordet i övrigt är rätt, och rätt stavning visas. ae/oe/ue/ss godkänns för ä/ö/ü/ß. Undantag: när tecknet är det uppgiften övar används flerval.
- **Tyska substantiv** med liten bokstav godkänns, och rätt form visas.
- **Artikeln** skrivs ut när ett nytt substantiv lärs ut.
- **Länderna:** visa att språken talas i många länder. Kontrollera fakta, inga stereotyper.
- **Språkgranskning** av en agent som bara letar språkfel. Skriv i status.md att ingen språklärare har läst, tills Mustafa har låtit någon göra det. Fråga Mustafa före publicering om han vill vänta på den läsningen.
- **Fälten i koden:** skriven uppgift på språket har `svarLang:'es'` ('de', 'fr'). Alternativ på språket: `optLang`. Ljud: `audio` och `audioLang`. Blanda inte språk i samma fält, då läser fel röst.

### Vanliga fel från granskningen av spanska
- **Citat** i ledtråd, felförklaring och lösning ska stå ordagrant i ljudet eller texten. Kontrollera igen när texten har ändrats.
- **Ordna ord till en mening:** pröva om språket tillåter en annan ordföljd (Las arañas no me gustan). Lås i så fall första ordet i frågan.
- **Regler med "bara" och "alltid"** prövas mot alla ord i samma del.
- **Ledtråd via ett svenskt ord** som stavas nästan likadant är svaret.
- **Lektionens fasta repliker** kommer lätt tillbaka ordagrant i dialoger och modelltexter.
- **Lucktextens mening** får inte stå i en lästext i samma del.
- **De sex frågorna i "Vad kan du redan?"** läses tillsammans: ett ord eleven ska skriva får inte stå i de andra fem.
- **Lucka i spår 3** kräver en regel eller ett val, inte bara ett ord ur ordlistan.
- **Räkna teman** i berättelser och skrivuppgifter (borttappade saker, stranden, meddelande till en kompis).
- **Ord som hör ihop:** anoche – cenar, a gran altura, dentro de una hora. Översätt inte ord för ord.
- **"I landet X säger man ofta …"** kräver en källa. Skriv annars "också".
- **Repliker** på spanska har långt streck utan mellanslag (—Hola).

### Vanliga fel från granskningen av tyska
- **Samma uppgift på samma plats i ett annat språk:** jämför uppgift för uppgift (1.6 mot 1.6) med språken som är klara. Det räcker inte att byta föremål.
- **Samma fras i två årskurser** (Was bekommen Sie?): sök i de lägre årskurserna.
- **Skrivuppgiften mot delens lästexter:** samma situation räknas som en upprepning. Lektionens bild räknas också.
- **Flera rätta översättningar** (nästa = nächste eller zweite): godta alla eller lås svaret i frågan. Skriv aldrig "rätt tänkt" om ett svar som räknas som fel.
- **Svaret på en lucka** får inte stå i ljudet eller en numrerad mening i samma spår (Gestern, Deshalb).
- **Delens egen regel** (verb + gern, verbet först i uppmaningar, participet sist) ska följas i alla rätta svar och modelltexter, även i bisatser.
- **Talspråk och regionala ord:** skriv "standardtyska" i frågan och kalla inte formen omöjlig (kleiner wie).
- **"Kommer från" är inte "född i".**
- **Skriv "hör du" bara när uppgiften har ljud.**
- **Modelltext 1** ska klara minsta antalet meningar utan hälsningen.
- **"Använd fakta från övningarna" går inte att följa** när eleven skriver. Ge en lista.
- **Siffror om yta:** skriv om havet är med. **Gratis** har ofta undantag (första klass).
- **Skämtsvar** som ingen väljer räknas inte som felsvar.

### Vanliga fel från granskningen av franska
- **Fast mellanslag** (före ? ! : ;) får bara stå i texter, aldrig i svg-koden (viewBox): då skärs bilden av. Titta på konsolen.
- **Läs om hela spåret efter en rättning.** Ett nytt klockslag eller ett exempel i en lösning kan bli svaret på en annan uppgift.
- **Sök svaret även i svenska** frågor och felsvar ("den tredje dagen", "lyssnarna"), i repliker som ska ordnas och i rättningen av ett fel.
- **Två uträkningar i samma spår** får inte ha samma svar, och svaret får inte stå som ett annat tal i texten.
- **Samma idé i en annan årskurs eller ett annat språk** räknas också, inte bara på samma nummer.
- **Godkända svar provas i själva luckan:** hela meningen ska bli rätt.
- **Trygghet i modelltexter:** okända vuxna, foto utan att fråga, att vistas i gatan.
- **Modell 1** ska ha med allt som uppgiften ber om, inte bara checklistan.
- **Felsvar** får inte bygga på något som texten inte nämner.
- **Être i passé composé** gäller vissa verb, inte all förflyttning (marcher, courir, voyager tar avoir).
- **Grand-mère, tante, oncle** säger inte vilken sida av släkten: skriv båda på svenska.
- **Regionala ord:** "en del" eller "bland annat", inte "i landet X säger man".

# Livstemana (Livet i skolan, omgång 14)

Sex teman i två versioner: `innehall/livsteman-ak4-6.js` (`LIVSTEMAN['4-6'] = [ … ];`) och
`innehall/livsteman-ak7-9.js` (`LIVSTEMAN['7-9'] = [ … ];`). Formen står överst i `innehall/livsteman.js`.
Ordning och id: hjalp, vanskap, grupptryck, natet, studieteknik, vagafel. `badge`: Hj, Vä, Ne, Nä, St, Vå.
Titlarna: Att be om hjälp, Vänskap och konflikter, Grupptryck och att säga nej, Livet på nätet, Studieteknik, Våga göra fel.

**Per tema:** 3–6 faktarutor, 6 frågor (`quiz`), 5–6 situationer med 3 val, ett uppdrag (`exercise`). Kontrollskriptet kräver minst detta.
- `quiz`: första alternativet är rätt (appen blandar). `fel` har en ledande fråga för varje fel alternativ, `why` förklarar. Rätt svar får inte vara tydligt längst eller det enda rimliga. Felalternativ ska vara sådant elever faktiskt tror, inte skämt.
- `scenarios`: minst ett, gärna två val som fungerar. `good:false` är något vanligt och begripligt, inte något dumt. Svaret bekräftar känslan först och visar sedan vad som kan hända. Aldrig skam, aldrig "du borde ha". Blanda var de fungerande valen står.
- `exercise`: `reflect` { title, questions:[3] }, `message` { title, task, template, check:[4] } (hjalp), `plan` { title, min:'10–15' } (studieteknik; åk 7–9 '20–30').
- `ord`: 2–5 ordförklaringar per tema, markerade med [[ord]] i faktarutorna (bara där).

**Trygghet (viktigast av allt):**
- Vid allvarliga saker (hot, våld, övergrepp, mobbning, bilder, att må mycket dåligt) finns alltid en vuxen med i det som fungerar. Eleven ska aldrig behöva lösa det själv eller konfrontera någon farlig.
- Skulden ligger aldrig på den som är utsatt. Skriv det rakt ut där det passar.
- Lova inte för mycket: kuratorn och skolsköterskan har tystnadsplikt, men måste göra en orosanmälan om ett barn kan fara illa. Lärare har inte samma tystnadsplikt; säg det bara om det behövs. BRIS är stöd, inte larmnummer. 112 är för akut fara, 114 14 för polisen när det inte är akut.
- Utgå inte från att hemmet är tryggt eller att eleven har två föräldrar: "en vuxen som du litar på". Var försiktig med råd som "skyll på dina föräldrar".
- Inga detaljer som kan läsas som instruktioner (droger, självskada, att dölja saker). Inga skrämselbilder.
- Eleven uppmanas aldrig att skriva något privat i appen.
- Lagar och regler (skollagen om kränkande behandling, åldersgränser, brott på nätet) slås upp och skrivs enkelt och försiktigt.

**Språk:** neutrala namn, "hen" eller "din kompis" om personer utan namn. Inga nivåord (samma lista som i skolämnena: även lätt, lättare, svår, extra, grund). Typografiska citattecken ”…”.
- **Åk 4–6 (10–12 år):** korta meningar, konkreta exempel från rasten, fritids, träningen, spel och klasschatten. Lärare i stället för mentor. Inget om sex, nakenbilder eller droger i detalj: skriv "bilder på din kropp" och "något som är farligt eller förbjudet, till exempel att röka eller vejpa". Appar har ofta 13-årsgräns; påpeka inte att eleven gör fel.
- **Åk 7–9 (13–16 år):** respektfull ton utan att försöka låta ung. Får ta upp nakenbilder, snus, vejp, alkohol, skolk, svartsjuka och stress, sakligt och kort.
