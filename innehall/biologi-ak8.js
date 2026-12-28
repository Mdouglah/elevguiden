/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 8: Natur och miljö. */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Evolution och naturligt urval ---------- */
/* Släktträd: delningen val/flodhäst är yngst, hästen skildes av först. */
const TRAD = (() => { const l = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="currentColor" stroke-width="2"/>`, t = (n, y) => `<text x="218" y="${y + 5}">${n}</text>`;
  return { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Ett släktträd med fyra djur. Den äldsta delningen skiljer hästen från de andra tre. Nästa delning skiljer kon från de andra två. Den yngsta delningen är mellan valen och flodhästen.">${l(15, 104, 50, 104)}${l(50, 63, 50, 145)}${l(50, 145, 210, 145)}${l(50, 63, 100, 63)}${l(100, 40, 100, 105)}${l(100, 105, 210, 105)}${l(100, 40, 155, 40)}${l(155, 20, 155, 65)}${l(155, 20, 210, 20)}${l(155, 65, 210, 65)}${t('val', 20)}${t('flodhäst', 65)}${t('ko', 105)}${t('häst', 145)}<text x="15" y="188">förr</text><line x1="50" y1="183" x2="205" y2="183" stroke="currentColor" stroke-width="1.5"/><path d="M198 178 L206 183 L198 188" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="218" y="188">nu</text></svg>` }; })();
const FINKAR = TEXT('Torkan på ön', 'På en liten ö i Galápagos lever en sorts markfinkar som äter frön. Ön heter Daphne Major och är mindre än en halv kvadratkilometer stor. Finkarnas näbbar är olika tjocka, och skillnaden är till stor del ärftlig. Forskare har fångat, mätt och märkt fåglarna i många år.', 'År 1977 kom nästan inget regn. Växterna satte få nya frön. De små, mjuka fröna tog snart slut. Kvar fanns mest stora, hårda frön som är jobbiga att knäcka. Bara en del av fåglarna klarade sig genom torkan.', 'Före torkan var näbbarna i genomsnitt ungefär 9,2 millimeter tjocka. Bland de fåglar som levde efter torkan var genomsnittet ungefär 9,9 millimeter. När de fick ungar året därpå hade också ungarna tjockare näbbar än fåglarna brukade ha före torkan.');

const E1 = [
  T('Alla blåmusslor på en klippa är av samma art, men skalen är olika tjocka. Vad kallas det att individerna i en art är olika?', 'variation', ['variationen','genetisk variation','ärftlig variation','variationer'],
    [['evolution','Evolution är när en art förändras över många generationer. Vad kallas skillnaderna som finns redan nu?'],['anpassning','En anpassning är en egenskap som passar miljön. Vad kallas det att individerna skiljer sig åt?'],['mutation','En mutation kan ge en ny egenskap. Vad kallas själva olikheten i gruppen?']],
    ['Vad skulle inte finnas om alla musslor var exakta kopior?','Ordet hör ihop med ”att variera”.'],
    'Det kallas variation. Utan variation kan inget naturligt urval ske, för då har ingen individ bättre chans än någon annan.', 'Vilket ord betyder att individer av samma art skiljer sig åt?'),
  V('Två hästar är olika på flera sätt. Vilken av skillnaderna kan föras vidare till ett föl?', 'Den ena är svart och den andra är brun.',
    [['Den ena har ett ärr på benet efter en gren.','Ärret kom under hästens liv. Finns det i arvsanlagen?'],['Den ena har lärt sig att öppna en grind.','Fölet kan kanske lära sig samma sak. Men föds det med kunskapen?']],
    ['Vilka egenskaper finns i hästens DNA?','Fråga för varje skillnad: Fanns den redan när hästen föddes, eller har något hänt sedan dess?'],
    'Pälsfärgen styrs av arvsanlag och är ärftlig. Ärret och kunskapen har hästen fått under sitt liv, och de finns inte i DNA.'),
  V('I en bäck lever guppyer, små fiskar där hanarna har olika starka färger. En rovfisk i bäcken upptäcker oftast de färgstarka först. Vilka hanar har störst chans att leva länge i den bäcken?', 'De som har svaga färger',
    [['De som har starka färger','Vad är det rovfisken får syn på?'],['De som har starka muskler','Står det något om styrka? Vad avgör vilken fisk som upptäcks?']],
    ['Vilken egenskap avgör vem rovfisken får syn på?','Tänk dig bäcken från rovfiskens håll.'],
    'Hanar med svaga färger upptäcks mer sällan. De lever oftare länge nog för att få många ungar, och ungarna kan ärva de svaga färgerna.'),
  N('En forskare räknar 80 ödlor på en ö. 20 av dem har breda tår. Hur många procent av ödlorna har breda tår?', 25,
    [[20,'20 är antalet ödlor. Hur stor del av alla 80 är det?'],[4,'Du har räknat 80 : 20. Vilket tal ska du dela med när du söker andelen?'],[75,'Det är andelen utan breda tår. Vilka frågar uppgiften efter?']],
    ['Hur stor del av alla ödlor är 20 stycken?','Dela delen med det hela och gör om till procent.'],
    'Andel = delen : det hela = 20 : 80 = 0,25 = 25 %. Forskare följer sådana andelar för att se om en egenskap blir vanligare.'),
  V('Vilken av förändringarna är ett exempel på evolution?', 'En fiskart får färre benplattor på sidorna under tusentals år.',
    [['En larv blir puppa och sedan en färdig skalbagge.','Hur många individer handlar det om? Ändras arten?'],['En hund får tjockare päls varje höst och tappar den på våren.','Är det hunden eller arten som ändras? Går det tillbaka?']],
    ['Är det en individ eller en hel art som förändras?','Leta efter en förändring som sker över många generationer.'],
    'Evolution är att en art förändras över många generationer. Larven och hunden förändras under sitt eget liv, och det är något annat.'),
  V('Vid en gammal gruva finns mycket koppar i jorden. De flesta gräsplantor dör där. En del plantor av gräset rödven växer ändå, för de har en ärftlig egenskap. Vilken egenskap är anpassningen?', 'Att plantan tål koppar',
    [['Att plantan behöver ljus','Det gäller nästan alla växter. Vad är särskilt med just de här plantorna?'],['Att plantan är grön','Också plantorna som dör är gröna. Vad skiljer de som lever?']],
    ['Vad skiljer plantorna som lever från dem som dör?','En anpassning passar ihop med något i miljön. Vad är ovanligt i miljön här?'],
    'Jorden har mycket koppar, så det är en fördel att tåla koppar. Egenskapen är ärftlig och passar miljön. Då är den en anpassning.'),
  V('Släktträdet visar fyra däggdjur. Vilket av de andra djuren är valens närmaste släkting?', 'Flodhästen',
    [['Kon','Följ linjerna bakåt från valen. Vilken linje möter den först?'],['Hästen','Hästens linje delade sig tidigt. Vilken linje har en delning närmare vår tid?']],
    ['Vilken linje möter valens linje först när du går bakåt i tiden?','Den delning som ligger längst till höger är den yngsta.'],
    'Valens linje möter flodhästens först. De har alltså en gemensam förfader som levde senare än den de delar med kon och hästen.', TRAD),
  V('En odlare sparar frön bara från de kålplantor som har störst blad. Efter många år har nästan alla plantor stora blad. Vad är det som väljer ut plantorna här?', 'Människan',
    [['Miljön','I naturen avgör miljön. Vem är det som bestämmer vilka frön som sås här?'],['Slumpen','Väljs fröna på måfå, eller finns det en regel?']],
    ['Vem avgör vilka plantor som får ge frön till nästa år?','Läs den första meningen igen. Vem gör något där?'],
    'Odlaren väljer vilka plantor som får avkomma. Det kallas avel. Vid naturligt urval är det i stället miljön som avgör vilka som får mest avkomma.'),
  V('En blåklocka får frön. I ett av fröna har det skett en slumpmässig ändring i DNA. Växten från det fröet får vita blommor. Vad kallas ändringen i DNA?', 'Mutation',
    [['Anpassning','Vet vi om vita blommor passar miljön bättre? Vad kallas själva ändringen?'],['Naturligt urval','Urvalet avgör vad som blir vanligt. Vad kallas det som ger något nytt?']],
    ['Vad kallas en ny ändring i arvsanlagen?','Frågan gäller hur en ny egenskap uppstår, inte om den blir vanlig.'],
    'En slumpmässig ändring i DNA kallas mutation. Den kan vara bra, dålig eller sakna betydelse. Mutationer ger ny variation.')
];
const E2 = [
  V('Varför hade fåglarna i genomsnitt tjockare näbbar efter torkan?', 'De med tjock näbb överlevde oftare.',
    [['Näbbarna växte när fåglarna knäckte hårda frön.','Forskarna hade märkt fåglarna. Var det samma fåglar som ändrades, eller blev en del av fåglarna kvar?'],['Fåglarna behövde tjockare näbbar och fick det.','Kan ett behov ändra en näbb? Vad hände med dem som inte kom åt fröna?']],
    ['Vilka fåglar kunde äta det som fanns kvar?','Ett genomsnitt kan ändras fast ingen enda näbb ändras. Fundera på hur.'],
    'Bara fåglar som klarade de hårda fröna fick mat nog. De hade ofta tjocka näbbar. När många med tunna näbbar var borta blev genomsnittet högre, fast ingen enskild näbb hade vuxit.', FINKAR),
  V('Tänk dig att det i stället kommer flera regniga år, med gott om små, mjuka frön och få stora. Vad kan hända med fåglarnas näbbar?', 'Tunnare näbbar kan bli vanligare.',
    [['Näbbarna fortsätter att bli tjockare för varje år.','Är en tjock näbb en fördel när fröna är små?'],['Näbbarna slutar att variera mellan fåglarna.','Blir alla fåglar likadana för att vädret ändras?']],
    ['Vilken näbb passar bäst när maten är små frön?','Naturligt urval har ingen bestämd riktning. Miljön avgör vad som är en fördel.'],
    'När de små fröna är vanligast kan en tunnare näbb vara en fördel. Det hände också på ön efter ett mycket regnigt år på 1980-talet. Urvalet kan alltså byta riktning.', FINKAR),
  V('Många har hört att ”den starkaste överlever”. Vilket exempel visar bäst att det inte behöver vara så?', 'En liten groda syns sämre och får flest ungar.',
    [['En stor älgtjur vinner en kamp mot en mindre tjur.','Här vinner den starka. Vilket exempel visar motsatsen?'],['En stor säl jagar bort de andra från den bästa stenen.','Vad avgör här: styrka eller något annat?']],
    ['I vilket exempel avgör något annat än kraft?','Fråga vid varje exempel: Vilken egenskap ger fördelen?'],
    'Grodan klarar sig för att den inte syns. Naturligt urval gynnar den som passar miljön och får mest avkomma. Ibland är det den starka, men ofta är det något helt annat.'),
  O('Ordna hur en musart kan bli två arter.', ['Grupperna är så olika att de inte längre kan få ungar med varandra.','Några möss driver på en stock till en ö och skiljs från de andra.','På ön och på fastlandet gynnas olika egenskaper i många generationer.','Alla möss lever i samma skog på fastlandet.'], 'DBCA',
    ['Hur var det innan något hade hänt?','Vad måste ske först: att mössen skiljs åt eller att de blir olika?'],
    'Först lever alla tillsammans (D). Sedan skiljs en grupp från de andra (B). Olika miljöer gynnar olika egenskaper (C). Till slut är grupperna två arter (A).', 'Kan grupperna bli olika medan de fortfarande lever ihop och får ungar med varandra?'),
  N('I en sjö finns 400 småfiskar. En del har många benplattor, små skydd av ben på sidorna, och andra har få. 30 procent av fiskarna har få benplattor. Många generationer senare finns det fortfarande 400 fiskar, men nu har 75 procent få benplattor. Hur många fler fiskar har få benplattor?', 180,
    [[45,'45 är skillnaden i procentenheter. Hur många fiskar är det av 400?'],[300,'Så många är de efteråt. Hur många var de från början?'],[120,'Så många var de från början. Hur många är de efteråt?']],
    ['Hur många fiskar är 30 procent av 400?','Räkna ut antalet före och antalet efter, var för sig.'],
    'Före: 0,30 · 400 = 120 fiskar. Efter: 0,75 · 400 = 300 fiskar. Skillnaden är 300 − 120 = 180 fiskar.'),
  V('Rapsbaggar är små skalbaggar som äter på raps. Odlare har sprutat med samma sorts medel i många år, och nu hjälper det sämre. Vad är förklaringen?', 'De som tålde medlet fick mest avkomma.',
    [['Varje skalbagge vande sig vid medlet, lite i taget.','En skalbagge lever ungefär ett år. Är det individen eller gruppen som har ändrats?'],['Skalbaggarna ändrade sitt DNA för att klara sig.','Kan ett djur välja sina mutationer? Vilka fanns kanske redan i gruppen?']],
    ['Vilka skalbaggar fanns kvar efter varje sprutning?','Tänk på variationen före första sprutningen. Var alla lika känsliga?'],
    'Några få skalbaggar tålde medlet från början. De överlevde och fick ungar som ärvde egenskapen. Efter många generationer tål en stor del av skalbaggarna medlet. De har blivit resistenta.'),
  V('När inlandsisen smälte kom storspiggar från havet till nya sjöar. I havet har fiskarna många benplattor på sidorna. I sjöarna har de i dag ofta få. Vad måste gälla för att naturligt urval ska kunna förklara skillnaden?', 'Antalet plattor måste vara ärftligt.',
    [['Alla fiskar måste ha haft lika många plattor.','Vad finns det att välja mellan om alla är lika?'],['Fiskarna måste ha försökt bli av med plattorna.','Kan en fisk påverka sina plattor genom att försöka?']],
    ['Vad måste hända för att nästa generation ska likna de fiskar som klarade sig?','Gå igenom villkoren för naturligt urval och se vilket som finns bland svaren.'],
    'Naturligt urval kräver att individerna är olika, att skillnaden är ärftlig och att den påverkar hur mycket avkomma de får. Annars förs egenskapen inte vidare.'),
  V('I mörka grottor i Mexiko lever fiskar som nästan saknar ögon. De härstammar från fiskar med ögon. Vilken förklaring passar ihop med det man vet om evolution?', 'Fiskar med små ögon klarade sig bra i mörkret.',
    [['Fiskarna använde inte ögonen, så ögonen krympte och ungarna ärvde det.','Ärver en unge det som händer med föräldrarnas kropp under livet?'],['Fiskarna gjorde sig av med ögonen för att spara energi.','Mindre ögon kan spara energi. Men kan en fisk bestämma det?']],
    ['Var ögonen till någon hjälp i mörkret?','Mutationer kan ge mindre ögon. Vad händer med en sådan fisk i ljus, och vad händer i mörker?'],
    'Mutationer gav ibland mindre ögon. I ljus hade det varit en nackdel. I mörkret var det ingen nackdel, och det kan ha sparat energi. Därför kunde egenskapen bli vanlig.'),
  V('Tabellen visar guppyhanar i två bäckar. Honorna väljer ofta färgstarka hanar. Hur kan skillnaden mellan bäckarna förklaras?', 'Starka färger ger både fördelar och risker.',
    [['Hanarna i bäck 1 har ännu inte hunnit bli färgstarka.','Är evolution en väg mot ett bestämt mål? Vad finns i bäck 1 som saknas i bäck 2?'],['Rovfisken har skrämt färgen ur hanarna i bäck 1.','Kan skrämsel ändra arvsanlagen? Vilka hanar blir uppätna?']],
    ['Vad vinner en färgstark hane, och vad riskerar den?','Väg fördelen mot risken i en bäck i taget.'],
    'I båda bäckarna får färgstarka hanar fler honor. I bäck 1 blir de också oftare uppätna, så där lönar det sig att synas mindre. I bäck 2 finns inte den risken.',
    TABELL('Guppyer i två bäckar', ['Bäck','Rovfisk','Färg'], [['Bäck 1','finns','svag'],['Bäck 2','saknas','stark']]))
];
const E3 = [
  V('Någon frågar: ”Om människan kommer från schimpanserna, varför finns det då schimpanser kvar?” Vad är det som blir fel i frågan?', 'Schimpansen är en släkting, inte vår förfader.',
    [['Schimpanserna har bara inte hunnit utvecklas till människor.','Har evolutionen ett mål som alla arter är på väg mot?'],['Människan kommer från gorillan och inte från schimpansen.','Gorillan lever också i dag. Kan en art som lever nu vara förfader till en annan som lever nu?']],
    ['Kan två kusiner vara förfäder till varandra?','Tänk på ett släktträd. Var sitter arter som lever i dag, och var sitter förfadern?'],
    'Människan och schimpansen har en gemensam förfader som levde för ungefär 6–8 miljoner år sedan. Den var varken människa eller schimpans. Från den har båda arterna utvecklats åt var sitt håll.'),
  V('Efter en kraftig storm på en ö mätte forskare ödlornas tår. I genomsnitt var tårna större än hos ödlorna som mättes före stormen. Kanske överlevde de med stora tår oftare. Kanske blåste det dit ödlor från en annan ö. Vad hade bäst kunnat avgöra saken?', 'Att varje ödla hade märkts före stormen',
    [['Att fler ödlor hade mätts efter stormen','Då vet man mer om läget efteråt. Men vet man var ödlorna kom ifrån?'],['Att ödlorna hade vägts efter stormen','Säger vikten om ödlan fanns på ön tidigare?']],
    ['Hur kan man veta om en ödla är en överlevare eller en nykomling?','De två förklaringarna skiljer sig i en enda sak: varifrån ödlorna kom. Vad ger svar på det?'],
    'Med märkta ödlor ser man vilka som fanns på ön före stormen och om de med stora tår klarade sig oftare. Omärkta ödlor kan ha kommit utifrån. En bra undersökning kan skilja mellan olika förklaringar.'),
  N('På en äng växer 400 plantor av samma art. 100 av dem tål torka. Efter en torr sommar lever 90 procent av de tåliga plantorna och 30 procent av de andra. Hur många procent av plantorna som lever tål torka?', 50,
    [[25,'Det var andelen före sommaren. Hur många lever av varje sort efteråt?'],[90,'90 procent av de tåliga lever. Hur stor del är de av alla plantor som lever?'],[22.5,'Du har delat med 400, alltså alla från början. Hur många lever efter sommaren?']],
    ['Hur många plantor av varje sort lever efter sommaren?','Räkna ut antalet tåliga och antalet andra. Dela sedan de tåliga med alla som lever.'],
    'Tåliga: 0,90 · 100 = 90. Andra: 0,30 · 300 = 90. Alla som lever: 90 + 90 = 180. Andel: 90 : 180 = 0,50 = 50 %. Före sommaren var det 25 %, så egenskapen har blivit vanligare på en enda sommar.'),
  V('I många olika sjöar, som inte hänger ihop, har den lilla fisken storspigg fått färre benplattor, alltså skydd av ben på sidorna. Det har skett var för sig i varje sjö. Vad är det ett stöd för?', 'Att ha färre plattor är en fördel i sjöar',
    [['Att fiskarna i sjöarna har lärt sig av varandra','Sjöarna hänger inte ihop. Och kan man lära sig antalet plattor?'],['Att det var en slump i varje enskild sjö','Hur troligt är det att slumpen ger samma resultat gång på gång?']],
    ['Vad har alla sjöarna gemensamt som havet inte har?','Om samma sak händer gång på gång finns det ofta en gemensam orsak.'],
    'När samma förändring sker om och om igen i liknande miljöer talar det för naturligt urval. Något i sötvattnet gör det till en fördel att ha få plattor. En enda sjö hade varit ett svagare belägg.'),
  V('Tabellen visar hur många av 20 plantor av gräset rödven som växer bra i två sorters jord. Varför har inte hela arten blivit koppartålig?', 'Tåligheten är en nackdel i vanlig jord.',
    [['Koppartålighet går inte att föra vidare till frön.','Hur skulle egenskapen då kunna vara vanlig vid gruvor?'],['Det vanliga gräset har slutat att utvecklas.','Kan en art sluta påverkas av sin miljö? Vad visar raden för ängsjorden?']],
    ['Vilken sorts planta klarar sig bäst i var och en av jordarna?','Läs tabellen rad för rad och fråga vilken planta som får mest frön där.'],
    'Vid gruvan klarar sig nästan bara tåliga plantor. På ängen växer de vanliga plantorna bättre, så där blir tåligheten inte vanlig. Vad som är en fördel beror på platsen.',
    TABELL('Plantor som växer bra (av 20)', ['Jord','Tåliga','Vanliga'], [['Kopparjord','17','1'],['Ängsjord','9','18']])),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Jämför en tjock vinterpäls i norr och i en öken. Är den lika bra på båda ställena?'],[2,'Vad händer om alla individer är exakt lika?'],[4,'Vad blir skillnaden efter 1 000 generationer om några får lite fler ungar varje gång?']],
    ['Vilken mening beskriver evolutionen som om den hade en plan?','Pröva varje mening på en art som du känner till, till exempel maneter i havet eller ett gräs.'],
    'Mening 3 stämmer inte. Evolutionen har inget mål. Maneter har funnits i hundratals miljoner år och är enkelt byggda, men de passar bra i sin miljö.',
    { ...RADER('Samma egenskap kan vara en fördel på en plats och en nackdel på en annan.','Naturligt urval kräver att individerna är olika.','Evolutionens mål är att göra arterna mer och mer avancerade.','En liten fördel kan få stor betydelse efter många generationer.'), instr:'Skriv meningens nummer.' }),
  V('Vilken slutsats stöder släktträdet?', 'Kon är närmare släkt med valen än med hästen.',
    [['Kon är närmast släkt med hästen, för båda har hovar eller klövar.','Trädet visar delningar, inte utseende. Vilken linje möter kons linje först?'],['Valen är en flodhäst som har flyttat ut i havet.','Båda lever i dag. Vad finns vid punkten där deras linjer delar sig?']],
    ['Vilken linje möter kons linje först när du går bakåt i tiden?','Djur som ser lika ut behöver inte vara närmast släkt. Följ linjerna i stället för utseendet.'],
    'Kons linje möter linjen till valen och flodhästen innan den möter hästens. Kon och valen har alltså en gemensam förfader som levde senare. Utseendet kan lura oss.', TRAD),
  V('Broccoli, blomkål och grönkål kommer från samma vilda kål. Människor har valt ut olika plantor i många hundra år. Vad är det som främst skiljer sådan avel från naturligt urval?', 'Vad som avgör vilka som får avkomma',
    [['Om egenskaperna måste vara ärftliga eller inte','Vad händer med avel om egenskapen inte ärvs? Är det annorlunda i naturen?'],['Om individerna måste vara olika från början eller inte','Vad skulle odlaren välja mellan om alla plantor var lika?']],
    ['Vad är lika i båda fallen, och vad är olika?','Pröva villkoren ett i taget: variation, arv, urval. Vilket går till på olika sätt?'],
    'Både avel och naturligt urval kräver ärftlig variation. Skillnaden är vad som väljer. Vid avel väljer människan. Vid naturligt urval avgör miljön vilka som får mest avkomma.'),
  V('Forskare har hittat fossil av valar med bakben. De levde för mer än 40 miljoner år sedan. Undersökningar av DNA visar att valar är nära släkt med flodhästar. Varför är slutsatsen att valar härstammar från landdjur så säker?', 'Olika sorters belägg pekar åt samma håll.',
    [['Fossilen är mycket äldre än alla människor.','Åldern berättar när djuren levde. Räcker den för att visa släktskap?'],['Valar måste upp till ytan för att andas.','Det passar med slutsatsen. Men räcker en enda uppgift för att bli så säker?']],
    ['Hur många olika slags belägg nämns i texten?','Fossil och DNA undersöks på helt olika sätt. Vad betyder det om de ger samma svar?'],
    'Fossil och DNA är oberoende av varandra. När båda leder till samma slutsats blir den mycket starkare. I vetenskapen är evolutionsteorin en förklaring som har prövats på det sättet många gånger.')
];

/* ---------- Energin i ekosystemet ---------- */
const PYRAMID = (() => { const r = (b, y, t) => `<rect x="${150 - b / 2}" y="${y}" width="${b}" height="36" ${t === 'A' ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/><text x="150" y="${y + 23}" text-anchor="middle">${t}</text>`;
  return { figure:`<svg viewBox="0 0 300 165" role="img" aria-label="En energipyramid för en sjö med fyra våningar. Längst ner ligger den bredaste våningen, märkt A. Ovanför ligger B, sedan C och överst den smalaste, D. Våningarnas bredd är inte ritad i skala.">${r(60, 8, 'D')}${r(125, 44, 'C')}${r(195, 80, 'B')}${r(270, 116, 'A')}</svg>` }; })();
const G1 = [
  V('En sparvhök fångar en blåmes. Blåmesen har ätit larver, och larverna har ätit blad på en ek. Var kommer energin i sparvhöken från allra först?', 'Från solen',
    [['Från blåmesen','Det är det sista steget. Vad ger energi åt den som börjar kedjan?'],['Från jorden','Eken får vatten och näringsämnen från jorden. Vad driver fotosyntesen?']],
    ['Vem börjar kedjan, och hur får den sin energi?','Gå bakåt ett led i taget: hök, mes, larv, ek. Vad finns före eken?'],
    'Eken fångar energi från solens ljus med fotosyntes. Sedan följer energin med när bladen, larverna och blåmesen äts.'),
  N('På en fjällhed har videbuskarna 60 000 kJ energi. Dalripor äter av buskarna. Räkna med att ungefär 10 procent av energin går vidare till riporna. Hur många kilojoule är det?', 6000,
    [[600,'Det är en hundradel. Hur stor del är 10 procent?'],[54000,'Det är energin som inte går vidare. Vilken del frågar uppgiften efter?'],[59990,'Du har dragit bort 10. Hur stor del av 60 000 är 10 procent?']],
    ['Hur stor del av det hela är 10 procent?','Tio procent är detsamma som en tiondel. Dela med 10.'],
    '10 procent är en tiondel. 60 000 : 10 = 6 000 kJ.'),
  V('Figuren visar en energipyramid för en sjö. Vilka ska stå i våning A?', 'Gröna alger',
    [['Gäddor','Gäddan är rovfisk. Finns det mycket eller lite energi för den?'],['Mörtar','Mörten äter andra levande varelser. Vilka fångar energin först?']],
    ['Vilken våning har mest energi, och vilka finns där?','Längst ner står de som fångar solens energi själva.'],
    'Algerna är producenter. De fångar solens energi, och därför finns mest energi hos dem. Mörtar och gäddor är konsumenter och står högre upp.', PYRAMID),
  V('En mört simmar hela dagen. Energin i maten används i musklerna. Vad har den energin till slut blivit?', 'Värme i vattnet',
    [['Ingenting, den är slut','Energi kan inte försvinna. Vilken form kan den ha fått?'],['Näring åt algerna','Alger tar upp näringsämnen. Men var får de sin energi ifrån?']],
    ['Kan energi försvinna, eller byter den form?','Tänk på hur din kropp känns när du har sprungit.'],
    'Energi försvinner inte, men den byter form. När musklerna arbetar blir energin till slut värme, som sprids i vattnet. Algerna kan inte använda värmen till fotosyntes.'),
  T('En larv äter ekblad och en blåmes äter larver. Båda får sin energi genom att äta andra levande varelser. Vad kallas de med ett gemensamt ord i näringskedjan?', 'konsumenter', ['konsument','konsumenten','konsumenterna'],
    [['producenter','Producenter fångar energi själva. Vad kallas de som måste äta?'],['producent','En producent fångar energi själv. Vad kallas de som måste äta?'],['rovdjur','Larven äter blad. Vilket ord passar på både den och blåmesen?'],['växtätare','Blåmesen äter larver. Vilket ord passar på båda?'],['djur','Båda är djur, men vilket ord visar deras plats i näringskedjan?']],
    ['Vad är motsatsen till en producent?','Ordet används också om människor som köper och använder saker.'],
    'De är konsumenter. En konsument får energi genom att äta andra. Eken är producent, för den fångar solens energi själv.', 'Vilket ord används om alla som måste äta för att få energi?'),
  V('Tabellen visar hur mycket energi som finns i tre grupper på samma äng. En grupp är växter, en är växtätare och en är rovdjur. Vilken grupp är rovdjuren?', 'Grupp 1',
    [['Grupp 2','Den gruppen har mest energi. Vilka har det på en äng?'],['Grupp 3','Den ligger i mitten. Var i energipyramiden finns rovdjuren?']],
    ['Vad händer med mängden energi för varje led?','Ordna grupperna från mest till minst energi och jämför med en pyramid.'],
    'Växterna har mest energi (grupp 2), sedan kommer växtätarna (grupp 3). Rovdjuren finns överst och har minst (grupp 1).',
    TABELL('Energi i tre grupper', ['Grupp','Energi (kJ)'], [['Grupp 1','900'],['Grupp 2','90 000'],['Grupp 3','9 000']])),
  O('Ordna grupperna i ett kallt hav efter hur mycket energi de har tillsammans. Börja med den som har mest.', ['Lodda, en liten fisk som äter hoppkräftor','Lunnefågel, en havsfågel som äter lodda','Kiselalger, som gör fotosyntes','Hoppkräftor, små djur som äter kiselalger'], 'CDAB',
    ['Vem fångar energin från solen?','Bygg först näringskedjan. Energin minskar för varje led.'],
    'Kedjan är kiselalger (C) → hoppkräftor (D) → lodda (A) → lunnefågel (B). Mest energi finns hos producenterna och minst längst upp.', 'Vem äter vem? Var i kedjan finns det mest energi?'),
  N('Larverna på ett träd har ätit blad med 4 000 kJ energi. 3 500 kJ har blivit värme eller lämnat larverna som bajs. Resten har larverna byggt sina kroppar av. Hur många kilojoule finns i larvernas kroppar?', 500,
    [[400,'Du har räknat med 10 procent. Vad säger talen i uppgiften?'],[7500,'Du har lagt ihop. Har larverna mer eller mindre energi kvar än de åt?'],[3500,'Det är energin som har lämnat larverna. Hur mycket är kvar?']],
    ['Vad har hänt med energin som inte finns i kroppen?','Dra bort det som har lämnat larverna från det de åt.'],
    '4 000 − 3 500 = 500 kJ. Bara den energin kan gå vidare till en fågel som äter larverna. Det är en åttondel av vad larverna åt.'),
  V('En larv äter ett blad. En del av energin följer med ut i larvens bajs, som faller till marken. Vilka använder den energin?', 'Bakterier och svampar i jorden',
    [['Trädets rötter','Rötterna tar upp vatten och näringsämnen. Var får trädet sin energi ifrån?'],['Inga, energin är förbrukad','Det finns energi kvar i bajset. Vilka kan leva av det?']],
    ['Vilka lever av döda växter, döda djur och bajs?','Tänk på gruppen nedbrytare.'],
    'Nedbrytare, som bakterier och svampar, får energi ur bajset. När de andas blir den energin också värme till slut.')
];
const G2 = [
  N('En näringskedja på fjället är vide → dalripa → jaktfalk. Videbuskarna har 250 000 kJ. Räkna med att ungefär 10 procent går vidare i varje steg. Hur många kilojoule når jaktfalkarna?', 2500,
    [[25000,'Så mycket når riporna. Hur många steg är det till falken?'],[250,'Du har tagit ett steg för mycket. Hur många pilar finns i kedjan?'],[50000,'Du har räknat med 20 procent. Vad är 10 procent av det som riporna har?']],
    ['Hur många pilar finns det i kedjan?','Räkna ett steg i taget. Skriv först hur mycket riporna får.'],
    'Ripor: 0,10 · 250 000 = 25 000 kJ. Jaktfalkar: 0,10 · 25 000 = 2 500 kJ. Det är ungefär en hundradel av energin i buskarna.'),
  N('En näringskedja är klöver → vildkanin → lodjur. Ett lodjur har fått 70 kJ från kaniner. Räkna med att ungefär 10 procent går vidare i varje steg. Hur många kilojoule klöver behövdes från början?', 7000,
    [[700,'Så mycket behövde kaninerna. Hur mycket klöver behövde kaninerna i sin tur?'],[0.7,'Du har gått uppåt i kedjan. Finns det mer eller mindre energi hos klövern?'],[1400,'Vad ska du göra med 700 för att gå ett steg till bakåt?']],
    ['Finns det mer eller mindre energi när du går bakåt i kedjan?','Om 70 är en tiondel, hur mycket är då hela? Gör samma sak en gång till.'],
    'Kaninerna: 70 · 10 = 700 kJ. Klövern: 700 · 10 = 7 000 kJ. När man går bakåt i kedjan multiplicerar man med 10 för varje steg.'),
  V('En knölval kan väga 30 ton. Den äter mest krill, små kräftdjur som lever av växtplankton. Hur kan det finnas mat nog till ett så stort djur?', 'Valen äter nära början av kedjan.',
    [['Krillen gör fotosyntes och tar aldrig slut.','Krill är djur. Vilka i kedjan gör fotosyntes?'],['Stora djur använder ingen energi till värme.','Valen är ett varmt däggdjur. Vad behöver den energi till?']],
    ['Hur många led finns det mellan växtplankton och valen?','Tänk på hur mycket energi som lämnar kedjan i varje steg.'],
    'Kedjan är kort: växtplankton → krill → val. Bara två steg har minskat energin. Därför räcker den till mycket stora djur, om de äter enorma mängder krill.'),
  V('En liten näbbmus och en liten groda väger lika mycket. Näbbmusen måste äta mycket mer varje dag. Vad är den viktigaste orsaken?', 'Den håller sin kropp varm hela tiden.',
    [['Den kan inte ta upp någon energi ur maten.','Vad skulle hända med ett djur som inte fick någon energi?'],['Den lagrar all energi i kroppen och växer.','Växer en vuxen näbbmus hela livet? Vad gör den av med?']],
    ['Vad skiljer ett däggdjur från ett groddjur när det är kallt ute?','Grodans kropp är ungefär lika varm som omgivningen. Hur är det med näbbmusens?'],
    'Näbbmusen är jämnvarm. En stor del av energin går åt till att hålla kroppen varm, och värmen lämnar djuret hela tiden. Grodan är växelvarm och klarar sig på mindre mat.'),
  V('Tabellen visar energin på en äng under ett år. Grodorna äter bara gräshoppor från ängen, och snokarna äter bara grodorna. Ett av talen måste vara fel. Vilket?', 'Talet för grodorna',
    [['Talet för gräset','Gräset är producent. Är det rimligt att det har mest?'],['Talet för snokarna','Snokarna finns överst. Är det rimligt att de har minst?']],
    ['Vad brukar hända med energin för varje led?','Jämför varje rad med raden ovanför. Kan ett led få mer energi än det som blir uppätet har?'],
    'Grodorna kan inte få mer energi än vad som finns i gräshopporna de äter. Talet 7 500 är större än 5 000 och måste vara fel. Med ungefär 10 procent hade det blivit 500 kJ.',
    TABELL('Energi under ett år', ['Led','Energi (kJ)'], [['Gräs','50 000'],['Gräshoppor','5 000'],['Grodor','7 500'],['Snokar','50']])),
  N('Forskare mätte energin i en sjö. Hinnkräftorna, som är små djurplankton, hade 12 000 kJ. Av den energin gick 1 800 kJ vidare till mörtarna. Hur många procent gick vidare?', 15,
    [[10,'10 procent är en förenkling. Vad säger de uppmätta talen?'],[85,'Det är andelen som inte gick vidare. Vilken del når mörtarna?'],[18,'Vilket tal är det hela som du ska dela med?']],
    ['Vilket av talen är det hela?','Dela energin som gick vidare med energin i hinnkräftorna.'],
    'Andel = 1 800 : 12 000 = 0,15 = 15 %. Tio procent är en förenkling. I verkligheten kan andelen vara både högre och lägre.'),
  N('En larv äter blad med 100 kJ energi. Diagrammet visar vart energin tar vägen. En blåmes äter sedan upp larven. Hur många av de 100 kilojoulen kan blåmesen som mest få i sig?', 20,
    [[100,'Så mycket åt larven. Finns allt kvar i larven när den blir uppäten?'],[30,'Den energin har blivit värme. Kan en fågel äta den?'],[50,'Den energin ligger på marken som bajs. Vilken del finns i larvens kropp?'],[70,'Värmen har lämnat larven, och bajset ligger på marken. Vilken del är det fågeln äter?']],
    ['Vilken del av energin finns kvar i larven när fågeln äter den?','Fråga vid varje stapel: Är energin kvar i larvens kropp?'],
    'Bara energin som larven har byggt sin kropp av finns kvar i den, alltså 20 kJ. Resten har lämnat larven som bajs eller värme.',
    STAPLAR('Energi från bladet', 'kJ', 50, 10, [['bajs', 50], ['värme', 30], ['egen kropp', 20]])),
  O('En sommar är det mulet i många veckor vid en sjö. Ordna följderna.', ['Mörtarna får mindre mat och växer långsammare.','Algerna fångar mindre energi och blir färre.','Mindre ljus når ner i vattnet.','Hinnkräftorna, som äter alger, får mindre mat.'], 'CBDA',
    ['Vad påverkar molnen först?','Följ energin från ljuset och uppåt i kedjan alger → hinnkräftor → mörtar.'],
    'Först kommer mindre ljus ner i vattnet (C). Då fångar algerna mindre energi (B). Hinnkräftorna får mindre mat (D), och sedan mörtarna (A). En förändring längst ner kan märkas i hela kedjan.', 'Vilka behöver ljuset direkt, och vilka märker det senare?'),
  V('Elias säger: ”I varje led tar 90 procent av energin slut.” Vad stämmer bättre?', 'Den finns kvar, men i andra former.',
    [['Den går tillbaka till växterna genom jorden.','Näringsämnen kan gå runt. Kan växter bygga socker med energi från jorden?'],['Den sparas i djuren tills någon äter dem.','Då skulle all energi gå vidare. Vad använder djuren energi till varje dag?']],
    ['Kan energi försvinna?','Tänk på vad som händer med energin när ett djur springer, håller värmen eller bajsar.'],
    'Energi försvinner aldrig. En del finns i bajs och i delar som inte äts upp, och den tar nedbrytarna hand om. Resten har djuren använt, och till slut blir det värme. Värmen går inte att äta, så den är borta för kedjan.')
];
const G3 = [
  V('På en enda ek lever 20 000 larver, och 40 blåmesar äter larver från eken. Det finns alltså fler larver än ekar. Säger det emot energipyramiden?', 'Nej, pyramiden visar energi och inte antal.',
    [['Ja, längst ner måste det finnas flest individer.','Vad är det som mäts i en energipyramid?'],['Nej, eftersom larver inte räknas som konsumenter.','Hur får larverna sin energi?']],
    ['Vad visar våningarna i en energipyramid?','Jämför hur mycket energi som finns i en stor ek och i en liten larv.'],
    'En ek är enorm och fångar mycket mer energi än vad larverna får i sig. Energin minskar för varje led, även när antalet individer ökar från träd till larver.'),
  N('Två näringskedjor börjar med samma växtplankton, 600 000 kJ. Kedja A: växtplankton → krill → knölval. Kedja B: växtplankton → krill → fisk → säl → späckhuggare. Räkna med ungefär 10 procent i varje steg. Knölvalen får mer energi än späckhuggaren. Hur många gånger så mycket?', 100,
    [[10,'Hur många steg fler har kedja B? Vad händer i vart och ett av dem?'],[2,'Kedja B har två steg till. Hur mycket minskar energin i varje steg?'],[5940,'Det är skillnaden i kilojoule. Hur många gånger så mycket är det?'],[20,'Du har räknat 10 + 10. Vad händer när en tiondel ska tas av en tiondel?']],
    ['Hur mycket energi når det sista djuret i varje kedja?','Räkna ut slutet av båda kedjorna. Dela sedan det större talet med det mindre.'],
    'Kedja A har två steg: 600 000 → 60 000 → 6 000 kJ. Kedja B har fyra steg: 600 000 → 60 000 → 6 000 → 600 → 60 kJ. 6 000 : 60 = 100. Två steg till betyder en tiondel av en tiondel, alltså en hundradel så mycket energi.'),
  V('Två djur fick mat med 1 000 kJ energi var. Det ena är en liten fågel och det andra är en gräshoppa. Tabellen visar hur mycket som blev ny kropp. Vilket djur är fågeln?', 'Djur 1, för fågeln använder mycket till värme.',
    [['Djur 2, för fåglar växer snabbare än insekter.','Vad måste en fågel använda energi till som en gräshoppa slipper?'],['Det går inte att avgöra, för de åt lika mycket.','De åt lika mycket, men vad skiljer i tabellen? Vad kan det bero på?']],
    ['Vilket av djuren är jämnvarmt?','Energi som blir värme kan inte bli ny kropp. Vem gör av med mest värme?'],
    'Fågeln är jämnvarm. Det mesta av energin går till att hålla värmen, så lite blir ny kropp. Gräshoppan är växelvarm och kan bygga mer. Därför varierar det hur mycket som går vidare i en kedja.',
    TABELL('Av 1 000 kJ mat', ['Djur','Ny kropp'], [['Djur 1','20 kJ'],['Djur 2','150 kJ']])),
  N('I en damm har algerna 40 000 kJ. En mätning visar att 20 procent av energin går vidare till hinnkräftorna och att 15 procent av hinnkräftornas energi går vidare till mörtarna. Hur många kilojoule når mörtarna?', 1200,
    [[400,'Så blir det med 10 procent i båda stegen. Vilka andelar gäller i den här dammen?'],[14000,'Du har lagt ihop procenten. Vad är de 15 procenten en del av?'],[8000,'Så mycket når hinnkräftorna. Vad händer i nästa steg?'],[6000,'Du har tagit 15 procent av algernas energi. Vilka äter mörtarna?']],
    ['Vad är 15 procent en del av i det andra steget?','Räkna först ut hinnkräftornas energi. Använd sedan det talet.'],
    'Hinnkräftor: 0,20 · 40 000 = 8 000 kJ. Mörtar: 0,15 · 8 000 = 1 200 kJ. Med förenklingen 10 procent hade svaret blivit 400 kJ. Riktiga mätningar behövs när man vill veta säkert.'),
  V('Fisk i odling kan få foder av småfisk eller foder av växter. Småfiskfodret hör till kedjan alger → djurplankton → småfisk → odlad fisk. Växtfodret hör till kedjan växter → odlad fisk. Varför går det åt mindre av producenternas energi med växtfodret?', 'Energin passerar färre led på vägen.',
    [['Växterna får sin energi från jorden i stället för solen.','Vad ger energi åt både alger och växter?'],['Den odlade fisken slutar att göra av med värme.','Fisken simmar och lever som förut. Vad är det som skiljer kedjorna åt?']],
    ['Vad skiljer de två kedjorna när du räknar pilarna?','Fundera på vad som händer med energin vid varje pil.'],
    'I kedjan med småfisk finns tre steg, i den andra bara ett. Vid varje steg går ungefär en tiondel vidare. Med färre steg räcker producenternas energi till mer fisk.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 4,
    [[1,'Nedbrytare lever av döda växter, döda djur och bajs. Vilka led kan det komma från?'],[2,'Vad driver fotosyntesen: ljus eller värme?'],[3,'Varför måste solen lysa hela tiden för att ett ekosystem ska fungera?']],
    ['Vilken mening gör en förenkling till en exakt regel?','Leta efter ord som gör att en mening gäller precis överallt.'],
    'Mening 4 stämmer inte. Tio procent är en förenkling. Andelen skiljer sig mellan djur och platser. Den är till exempel ofta lägre för djur som håller sig varma.',
    { ...RADER('Nedbrytare kan få energi från alla led i en näringskedja.','Växter kan inte använda värmen från djur till sin fotosyntes.','Energi måste hela tiden tillföras ett ekosystem utifrån.','Exakt tio procent av energin går vidare i varje led hos alla djur.'), instr:'Skriv meningens nummer.' }),
  V('En klass vägde allt plankton i en liter havsvatten en dag i juli. Djurplanktonen vägde mer än algerna. Klassen skriver: ”Här har konsumenterna mer energi än producenterna, så energipyramiden stämmer inte.” Vad har klassen missat?', 'Algerna växer till och äts upp hela tiden.',
    [['Djurplanktonen gör också fotosyntes i ljus.','Vad är skillnaden mellan en producent och en konsument?'],['Djurplanktonen gör ny energi när de rör sig.','Kan ett djur göra energi, eller byter energin bara form?']],
    ['Vad skiljer en enda dag från ett helt år?','En affär kan ha få bröd på hyllan men ändå sälja hundratals om dagen. Hur liknar algerna brödet?'],
    'Alger delar sig snabbt och blir uppätna nästan lika snabbt. En enda dag finns det få, men under ett år har de fångat mycket mer energi än djurplanktonen har fått. Energipyramiden visar energi under en tid, inte vikten en viss dag.'),
  V('I en lövskog äter djur upp ungefär en tiondel av löven medan de sitter på träden. Resten faller till marken och bryts ner. Skulle energin sluta flöda genom skogen om alla växtätare och rovdjur försvann?', 'Nej, det mesta går redan genom nedbrytarna.',
    [['Ja, utan djur som äter kan energin inte lämna löven.','Vad händer med de löv som faller till marken?'],['Nej, träden skulle använda samma energi igen och igen.','Kan energi gå runt på samma sätt som näringsämnen?']],
    ['Vart tar de flesta löven vägen i den här skogen?','Jämför hur mycket energi som går till växtätare och hur mycket som når marken.'],
    'Ungefär nio tiondelar av löven når marken. Där får svampar, bakterier och smådjur energin, och den blir värme till slut. Flödet skulle alltså fortsätta, även om skogen skulle förändras på många sätt.'),
  V('Amira vill ta reda på vilka arter i sjön som gäddan äter och vem som äter gäddan. Vad ger svar på det: en näringsväv eller en energipyramid?', 'Näringsväven, för den visar arter och pilar',
    [['Energipyramiden, för den visar alla led i ordning','Den visar leden. Men visar den vilken art som äter vilken?'],['Båda ger lika bra svar, för de visar samma sak','Vad finns i den ena modellen som saknas i den andra?']],
    ['Vad visar en energipyramid, och vad visar den inte?','Olika modeller svarar på olika frågor. Är Amiras fråga ”vem?” eller ”hur mycket?”?'],
    'Näringsväven visar vem som äter vem. Energipyramiden visar hur mycket energi som finns i varje led men inte vilka arter som hänger ihop. Man väljer modell efter frågan.')
];

const EV = 'biologi-ak8-evolution', EN = 'biologi-ak8-energin-i-ekosystemet';
omrade({ arskurs:'8', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:EV, spar:1, uppgift:E1[2] },
    { del:EN, spar:1, uppgift:G1[1] },
    { del:EN, spar:1, uppgift:G1[3] },
    { del:EV, spar:2, uppgift:E2[0] },
    { del:EV, spar:2, uppgift:E2[5] },
    { del:EN, spar:2, uppgift:G2[0] },
    { del:EV, spar:3, uppgift:E3[0] },
    { del:EN, spar:3, uppgift:G3[0] }
  ],
  delar:{
    'biologi-ak8-evolution':{
      titel:'Evolution och naturligt urval',
      forklaring:[
        'Individerna i en art är olika. Det kallas [[variation]]. En del av skillnaderna är [[ärftliga|ärftlig]], alltså kan de föras vidare till ungarna. Nya varianter uppstår genom [[mutationer|mutation]], som sker av en slump.',
        'Det föds fler ungar än som överlever. De som har egenskaper som passar miljön lever oftare länge och får mer [[avkomma]]. Då blir egenskaperna vanligare i nästa generation. Det är [[naturligt urval]]. En ärftlig egenskap som passar miljön kallas [[anpassning]].',
        '[[Evolution]] är att en art förändras över många generationer. Den enskilda individen utvecklas inte. Det som ändras är hur vanlig en egenskap är i en [[population]]. Evolutionen har ingen vilja och inget mål. Den som klarar sig bäst behöver inte vara den starkaste, för miljön avgör vad som är en fördel.',
        'Om en population delas och grupperna lever åtskilda länge kan de bli olika arter. Därför har arter som lever i dag en [[gemensam förfader]] längre bak i tiden. Det kan man visa i ett [[släktträd]].'
      ],
      exempel:{ titel:'Exempel: Maskrosor i en gräsmatta', steg:[
        'Variation: En del maskrosor har korta stjälkar och andra har långa. Skillnaden är delvis ärftlig.',
        'Miljö: Gräsmattan klipps varje vecka. Höga blommor klipps av innan fröna är klara.',
        'Urval: Maskrosor med korta stjälkar hinner oftare sprida frön.',
        'Resultat: Efter många generationer är korta stjälkar vanligare i gräsmattan. Ingen maskros har krympt eller försökt bli kort.'
      ] },
      ord:{
        'variation':'Att individerna i en art är olika.',
        'ärftlig':'Något som finns i DNA och kan föras vidare till nästa generation.',
        'mutation':'En slumpmässig ändring i DNA. Den kan ge en ny egenskap.',
        'avkomma':'Ungar eller nya plantor.',
        'naturligt urval':'Att de som passar miljön bäst oftare överlever och får mer avkomma, så att deras egenskaper blir vanligare.',
        'anpassning':'En ärftlig egenskap som passar miljön.',
        'evolution':'Att arter förändras över många generationer.',
        'population':'Alla individer av samma art som lever på en plats.',
        'gemensam förfader':'En art som levde förr och som två eller flera senare arter härstammar från.',
        'släktträd':'En bild som visar hur arter är släkt. Där linjer delar sig fanns en gemensam förfader.',
        'avel':'När människor väljer vilka djur eller växter som får avkomma.',
        'resistent':'Tål ett medel som brukar döda arten.',
        'fossil':'Rester eller avtryck av något som levde för mycket länge sedan.',
        'dna':'Ämnet i cellerna som innehåller arvsanlagen.',
        'belägg':'Något som stöder en slutsats, till exempel en mätning eller ett fynd.'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'På en strand lever snäckor med olika tjocka skal. Skalets tjocklek är till stor del ärftlig. En ny sorts krabba kommer till stranden. Den kan krossa tunna skal men inte tjocka. Förklara vad som kan hända med snäckorna under många generationer. Skriv 6–8 meningar.',
        checklista:['Jag skriver att snäckorna är olika från början.','Jag förklarar vilka som överlever oftare och varför.','Jag förklarar hur egenskapen blir vanligare i nästa generation.','Jag har skrivit 6–8 meningar.'],
        exempel:'Från början har snäckorna …',
        modell:{
          1:'Från början har snäckorna olika tjocka skal. Krabban kan krossa de tunna skalen. Därför blir snäckor med tunna skal oftare uppätna. Snäckor med tjocka skal överlever oftare och får fler ungar. Ungarna ärver ofta de tjocka skalen. Efter många generationer har fler snäckor tjocka skal. Det kallas naturligt urval.',
          2:'Snäckorna på stranden varierar, för en del har tunna skal och andra har tjocka. När krabban kommer blir ett tunt skal en nackdel. Snäckor med tunna skal blir oftare uppätna innan de hinner få ungar. De med tjocka skal lever oftare vidare och får mer avkomma. Eftersom skalets tjocklek till stor del är ärftlig får många ungar också tjocka skal. Så fortsätter det generation efter generation. Till slut är tjocka skal vanliga i populationen. Ingen enskild snäcka har gjort sitt skal tjockare för att skydda sig.',
          3:'I populationen finns en ärftlig variation i hur tjocka skalen är. Innan krabban kom kan ett tunt skal ha varit en fördel, eftersom det kostar energi att bygga ett tjockt. När krabban finns på stranden ändras det. Nu överlever snäckor med tjocka skal oftare, och de får mer avkomma som ärver egenskapen. Andelen snäckor med tjocka skal ökar därför för varje generation. Det är alltså populationen som förändras och inte den enskilda snäckan. Snäckorna har heller inte försökt få tjockare skal, för variationen fanns redan. Om krabban försvinner kan tunna skal bli vanligare igen.'
        }
      }
    },
    'biologi-ak8-energin-i-ekosystemet':{
      titel:'Energin i ekosystemet',
      forklaring:[
        'Energin i nästan alla ekosystem kommer från solen. [[Producenter|producent]], alltså växter och alger, fångar den med fotosyntes. [[Konsumenter|konsument]] får energi genom att äta. I en [[näringskedja]] visar pilen vart energin går: den betyder ”äts av”. Flera kedjor tillsammans blir en [[näringsväv]].',
        'I varje [[led]] går ungefär en tiondel, 10 procent, av energin vidare till nästa. Det är en förenkling, och den verkliga andelen kan vara både lägre och högre. Resten använder djuren till att leva, röra sig och hålla värmen, eller så lämnar den kroppen som bajs. En del blir aldrig uppätet.',
        'Energi försvinner aldrig, men den byter form. Till slut blir den värme, och värme kan växterna inte använda till fotosyntes. [[Nedbrytare|nedbrytare]] tar hand om energin i döda djur, växter och bajs. Därför måste ny energi från solen komma hela tiden.',
        'En [[energipyramid]] visar att det finns mindre energi för varje led uppåt. Det förklarar varför det finns få rovdjur och varför näringskedjor sällan är långa. Energi mäts i joule. 1 000 joule är 1 [[kilojoule]] (kJ).'
      ],
      exempel:{ titel:'Exempel: En näringskedja vid en havsklippa', steg:[
        'Kedjan är blåstång → tånggråsugga → skärsnultra (en liten fisk). Pilen betyder ”äts av”.',
        'Tången på klippan har 30 000 kJ.',
        'Tånggråsuggorna får ungefär en tiondel: 30 000 : 10 = 3 000 kJ.',
        'Skärsnultrorna får ungefär en tiondel av det: 3 000 : 10 = 300 kJ.',
        'Resten är inte borta. Det har blivit värme, eller finns i bajs och tång som ingen åt.'
      ] },
      ord:{
        'producent':'En växt eller alg som fångar solens energi med fotosyntes.',
        'konsument':'Den som får energi genom att äta andra levande varelser.',
        'näringskedja':'Visar vem som äts av vem i en rad.',
        'näringsväv':'Flera näringskedjor som hänger ihop.',
        'led':'Ett steg i näringskedjan, till exempel producenterna eller växtätarna.',
        'nedbrytare':'Till exempel svampar och bakterier, som lever av döda växter, döda djur och bajs.',
        'energipyramid':'En bild som visar hur mycket energi som finns i varje led.',
        'kilojoule':'En enhet för energi. Förkortas kJ.',
        'växtplankton':'Mycket små alger som svävar i vattnet.',
        'djurplankton':'Mycket små djur som svävar i vattnet, till exempel hinnkräftor och hoppkräftor.',
        'krill':'Små kräftdjur som lever i stora stim i havet.',
        'jämnvarm':'Håller samma temperatur i kroppen även när det är kallt ute, som fåglar och däggdjur.',
        'växelvarm':'Har ungefär samma temperatur som omgivningen, som grodor, fiskar och insekter.'
      },
      antal:8,
      spar:{ 1:G1, 2:G2, 3:G3 },
      skriv:{
        uppgift:'På fjället finns kedjan vide → dalripa → jaktfalk. Skulle det kunna finnas ett stort rovdjur som bara lever av jaktfalkar? Förklara med hjälp av energin. Skriv 6–8 meningar.',
        checklista:['Jag förklarar var energin i kedjan kommer från.','Jag skriver ungefär hur stor del av energin som går vidare i varje led.','Jag förklarar vad som händer med resten av energin.','Jag har skrivit 6–8 meningar.'],
        exempel:'Energin i kedjan kommer från solen, och …',
        modell:{
          1:'Energin kommer från solen. Videbuskarna fångar den med fotosyntes. Riporna äter buskarna och får ungefär en tiondel av energin. Falkarna får ungefär en tiondel av det som riporna har. Resten blir mest värme. Därför finns det få falkar på fjället. Ett rovdjur som bara åt falkar skulle få för lite mat.',
          2:'Videbuskarna är producenter och fångar energi från solen. För varje led går ungefär 10 procent av energin vidare. Har buskarna 100 000 kJ får riporna ungefär 10 000 kJ och falkarna ungefär 1 000 kJ. Resten har djuren använt till att röra sig och hålla värmen, eller så har den lämnat dem som bajs. Ett nytt rovdjur skulle bara få ungefär 100 kJ. Det räcker inte till ett stort djur. Dessutom finns det få jaktfalkar, och de lever långt från varandra. Därför är det inte troligt att ett sådant rovdjur finns.',
          3:'All energi i kedjan har fångats av videbuskarna från solens ljus. Riporna och falkarna är jämnvarma, så mycket av deras energi går till att hålla värmen. Därför går bara ungefär en tiondel vidare i varje led, och kanske ännu mindre. Energin är inte borta, men den har blivit värme eller finns i sådant som nedbrytarna tar hand om. Efter tre steg finns ungefär en tusendel av buskarnas energi kvar. Ett stort rovdjur som bara åt falkar skulle behöva jaga över ett enormt område, och jakten i sig kostar energi. Det skulle troligen göra av med mer än det fick. Ett rovdjur på fjället klarar sig bättre om det också äter ripor eller andra växtätare.'
        }
      }
    }
  } });
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 8: Kropp och hälsa. */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Kroppens försvar ---------- */
/* Smittämne med trekantiga utskott och tre antikroppar (Y) med olika urtag i armarnas ändar. */
const PASSAR = (() => { const s = 'fill="none" stroke="currentColor" stroke-width="2"';
  const urtag = { 1:'q0 8 7 8 q7 0 7 -8', 2:'l7 10 l7 -10', 3:'v9 h14 v-9' };
  /* Varje arm är ett rör, 22 brett, med ett urtag på 14 i toppen. */
  const Y = (x, n) => { const arm = a => `<path d="M${a} 152 v-34 h4 ${urtag[n]} h4 v34" ${s}/>`;
    return `${arm(x - 29)}${arm(x + 7)}<path d="M${x - 29} 152 v14 h18 v24 h22 v-24 h18 v-14 M${x - 7} 152 h14" ${s}/><text x="${x}" y="212" text-anchor="middle" font-weight="700">${n}</text>`; };
  const tagg = [0, 45, 90, 135, 180, 225, 270, 315].map(v => { const p = (r, d) => { const a = (v + d) * Math.PI / 180; return `${(150 + r * Math.cos(a)).toFixed(1)} ${(52 + r * Math.sin(a)).toFixed(1)}`; }; return `<path d="M${p(26, -15)} L${p(41, 0)} L${p(26, 15)} Z" fill="currentColor" stroke="currentColor"/>`; }).join('');
  return { figure:`<svg viewBox="0 0 300 220" role="img" aria-label="Överst ett runt smittämne med åtta spetsiga, trekantiga utskott. Under det finns tre Y-formade antikroppar. Antikropp 1 har runda urtag i armarna, antikropp 2 har trekantiga urtag och antikropp 3 har fyrkantiga urtag. Figuren är en modell och inte ritad i skala.">${tagg}<circle cx="150" cy="52" r="26" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>${Y(55, 1)}${Y(150, 2)}${Y(245, 3)}</svg>` }; })();
/* Antikroppar över tid: låg, långsam topp efter första mötet, hög och snabb efter andra. */
const KURVA = { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Diagram över mängden antikroppar i blodet under en längre tid. Efter det första mötet med ett smittämne stiger kurvan långsamt till en låg topp och sjunker sedan. Efter det andra mötet med samma smittämne stiger kurvan snabbt till en topp som är ungefär fyra gånger så hög."><path d="M35 25 V150 H290" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 148 C80 148 85 120 105 120 C125 120 135 141 165 142 C178 142 178 30 200 30 C225 30 245 60 285 66" fill="none" stroke="currentColor" stroke-width="3"/><line x1="50" y1="150" x2="50" y2="158" stroke="currentColor" stroke-width="2"/><line x1="165" y1="150" x2="165" y2="158" stroke="currentColor" stroke-width="2"/><text x="36" y="173">möte 1</text><text x="151" y="173">möte 2</text><text x="290" y="194" text-anchor="end">tid</text><text x="5" y="15">antikroppar</text></svg>` };

const F1 = [
  V('I luftrören finns ett slem som fångar damm och bakterier. Där finns också små flimmerhår som rör sig hela tiden. Vad är det bra för?', 'Slemmet förs uppåt, bort från lungorna.',
    [['Slemmet pressas ner i lungorna och stannar där.','Vill kroppen ha damm och bakterier i lungorna?'],['Slemmet dödar alla bakterier som fastnar i det.','Vad skulle flimmerhåren i så fall vara bra för?']],
    ['Vart vill kroppen att damm och bakterier ska ta vägen?','Tänk på vad som händer när man harklar sig.'],
    'Flimmerhåren för slemmet upp mot svalget. Där sväljs det eller hostas upp. Slemhinnorna i luftrören är en del av kroppens yttre försvar.'),
  T('I ett blodprov syns en vit blodkropp som omsluter en bakterie och bryter ner den. Vad kallas en sådan cell?', 'ätarcell', ['ätarcellen','ätarceller','makrofag','makrofager','fagocyt','fagocyter'],
    [['vit blodkropp','Det är namnet på hela gruppen. Vad kallas just de som äter upp bakterier?'],['vita blodkroppar','Det är namnet på hela gruppen. Vad kallas just de som äter upp bakterier?'],['minnescell','Minnesceller känner igen smittämnen. Vilken cell äter upp dem?'],['antikropp','En antikropp är ett ämne, inte en cell. Vilken cell äter upp bakterier?']],
    ['Vad gör cellen med bakterien?','Namnet är sammansatt och beskriver just det som cellen gör.'],
    'Cellen är en ätarcell. Den omsluter bakterier och bryter ner dem. Ätarceller är en sorts vita blodkroppar.', 'Vilka vita blodkroppar omsluter och bryter ner bakterier?'),
  V('Tabellen visar tre smittämnen. Ett av dem är ett virus. Vilket?', 'Smittämne B',
    [['Smittämne A','Det kan dela sig självt. Kan ett virus det?'],['Smittämne C','Det är störst av de tre. Är virus stora eller små jämfört med bakterier?']],
    ['Vad kan ett virus inte göra utan hjälp av en cell?','Titta efter det som skiljer en av raderna från de två andra.'],
    'Smittämne B är mycket litet och kan inte dela sig självt. Det är ett virus. A och C är bakterier, som är levande celler.',
    TABELL('Tre smittämnen (nm är miljondels millimeter)', ['Smittämne','Längd','Delar sig'], [['A','1 000 nm','ja'],['B','100 nm','nej'],['C','3 000 nm','ja']])),
  N('Figuren är en modell av ett smittämne och tre antikroppar. Vilken antikropp kan fastna på smittämnet?', 2,
    [[1,'Titta på urtagen i armarna. Vilken form har smittämnets utskott?'],[3,'Urtagen är fyrkantiga. Vilken form har smittämnets utskott?']],
    ['Vilken form har utskotten på smittämnet?','Jämför formen med urtagen längst ut på antikropparnas armar.'],
    'Antikropp 2 har trekantiga urtag som passar till de trekantiga utskotten. En antikropp passar bara till ett visst smittämne eller till sådana som är mycket lika.', { ...PASSAR, instr:'Skriv antikroppens nummer.' }),
  V('Ett vaccin förebygger en sjukdom. När gör det störst nytta?', 'Innan kroppen möter smittämnet',
    [['När kroppen redan har blivit frisk igen','Vad har immunförsvaret redan hunnit göra då?'],['När febern är som högst','Det tar några veckor för kroppen att bygga upp skyddet. När måste den börja?']],
    ['Vad betyder det att förebygga något?','Kroppen behöver tid för att bilda antikroppar och minnesceller.'],
    'Efter en vaccination tar det oftast några veckor innan skyddet är uppbyggt. Därför gör vaccinet störst nytta om man får det innan man möter smittämnet.'),
  V('Ett prov hos vården visar att en patient har ett virus i halsen. Läkaren skriver inte ut antibiotika. Varför?', 'Medlet verkar bara på bakterier.',
    [['Virus är större och tål mer än bakterier.','Vilka är störst, virus eller bakterier? Och vad är det medlet angriper?'],['Medlet verkar först efter flera veckor.','Det gäller skyddet från ett vaccin. Vad är det antibiotika kan stoppa?']],
    ['Vilken sorts smittämne kan antibiotika stoppa?','Antibiotika angriper delar som finns i en bakteriecell. Har ett virus sådana delar?'],
    'Antibiotika dödar eller stoppar bakterier. Virus är inte celler och påverkas inte. Mot de flesta virus får immunförsvaret göra jobbet, och kroppen behöver ofta vila.'),
  V('På frisk hud lever miljontals bakterier. Vad stämmer om dem?', 'De flesta är ofarliga och en del gör nytta.',
    [['De visar att huden inte har blivit tvättad.','Bakterierna finns också på nytvättad hud. Vad kan de göra för nytta?'],['De bör tas bort med hjälp av antibiotika.','När används antibiotika: vid sjukdom eller på frisk hud?']],
    ['Är alla bakterier smittämnen som gör oss sjuka?','Fundera på vad som händer med platsen på huden om den redan är upptagen.'],
    'Alla har bakterier på huden och i tarmen. De flesta är ofarliga. En del hjälper till, till exempel genom att ta plats så att skadliga bakterier får sämre chans.'),
  N('När fil görs får mjölksyrabakterier växa i mjölk. Tänk dig 100 bakterier som blir dubbelt så många varje timme. Hur många bakterier finns det efter 3 timmar?', 800,
    [[600,'Du har räknat 100 · 2 · 3. Hur många är det efter en timme, och vad händer sedan?'],[300,'Du har räknat 100 · 3. Vad händer med antalet varje timme?'],[400,'Så många är det efter 2 timmar. Hur många är det en timme senare?']],
    ['Hur många bakterier finns det efter den första timmen?','Skriv en rad för varje timme och fördubbla talet varje gång.'],
    '100 · 2 = 200, 200 · 2 = 400, 400 · 2 = 800 bakterier. Bakterier är levande celler som delar sig själva när de har näring och värme.'),
  O('Ordna hur ett vaccin kan skydda kroppen.', ['Antikropparna blir färre, men minnesceller finns kvar.','Kroppen får en ofarlig del av ett smittämne.','Vita blodkroppar tillverkar antikroppar som passar delen.','Det riktiga smittämnet kommer och stoppas snabbt.'], 'BCAD',
    ['Vad händer allra först?','Vilka celler finns kvar i kroppen när det riktiga smittämnet kommer?'],
    'Vaccinet ger en ofarlig del (B). Vita blodkroppar bildar antikroppar (C). Minnesceller stannar kvar (A). När smittämnet kommer går försvaret snabbt (D).', 'Vad måste ha hänt innan kroppen kan stoppa smittämnet snabbt?')
];
const F2 = [
  V('Diagrammet visar mängden antikroppar när kroppen möter samma smittämne två gånger. Varför går det så mycket snabbare andra gången?', 'Minnesceller känner igen smittämnet.',
    [['Smittämnet är svagare andra gången.','Det är samma smittämne. Vad har ändrats i kroppen?'],['De gamla antikropparna delar sig.','Antikroppar är ämnen och kan inte dela sig. Vilka celler blir kvar efter första mötet?']],
    ['Vad finns i kroppen vid möte 2 som inte fanns vid möte 1?','Kurvan är nästan nere igen före möte 2. Det är alltså inte antikropparna i sig som förklarar skillnaden.'],
    'Efter första mötet finns minnesceller kvar. De känner igen smittämnet och gör att många antikroppar bildas snabbt. Därför märker man ofta lite eller inget av sjukdomen andra gången.', KURVA),
  V('Vid en infektion höjer kroppen ofta sin temperatur. Hur kan feber hjälpa till?', 'Smittämnena förökar sig sämre.',
    [['Smittämnena får mer energi av värmen.','Skulle det hjälpa kroppen eller smittämnena?'],['Kroppen kan sluta bilda antikroppar.','Är feber ett tecken på att försvaret arbetar eller vilar?']],
    ['Vem är det som höjer temperaturen: kroppen eller smittämnet?','Många smittämnen trivs bäst vid kroppens vanliga temperatur.'],
    'Feber är en del av försvaret. När det blir varmare får många virus och bakterier sämre villkor, så att immunförsvaret hinner ikapp.'),
  V('I ett laboratorium läggs bakterier i en skål med näring och virus i en annan. Det finns inga andra celler i skålarna. Vad ser forskarna nästa dag?', 'Bara bakterierna har blivit fler.',
    [['Bara virusen har blivit fler.','Vad behöver ett virus för att bli fler? Finns det i skålen?'],['Både bakterierna och virusen har blivit fler.','Kan både en bakterie och ett virus dela sig på egen hand?']],
    ['Vad behöver en bakterie för att föröka sig, och vad behöver ett virus?','Läs vad som finns i skålarna. Vad saknas för den ena sorten?'],
    'Bakterier är celler. De tar upp näring och delar sig. Ett virus måste ta sig in i en cell och få den att bygga nya virus. I skålen finns inga sådana celler.'),
  N('I en skål finns 50 bakterier. De fördubblas var 30:e minut. Hur många bakterier finns det efter 2,5 timmar?', 1600,
    [[500,'Du har räknat 50 · 2 · 5. Vad händer med alla bakterier vid varje delning?'],[800,'Så många är det efter 4 fördubblingar. Hur många halvtimmar är 2,5 timmar?'],[250,'Du har räknat 50 · 5. Hur ändras antalet varje halvtimme?'],[1550,'Så många har kommit till. Hur många finns det sammanlagt?']],
    ['Hur många halvtimmar är det på 2,5 timmar?','Fördubbla talet en gång för varje halvtimme.'],
    '2,5 timmar är 5 halvtimmar. 50 → 100 → 200 → 400 → 800 → 1 600. Det blir 1 600 bakterier. I längden tar näringen slut, så ökningen kan inte fortsätta hur länge som helst.'),
  N('En bakterie är 2 mikrometer lång. Ett virus är 100 nanometer brett. 1 mikrometer = 1 000 nanometer. Hur många sådana virus får plats på rad längs bakterien?', 20,
    [[0.02,'Bakterien och viruset har olika enheter. Vad blir 2 mikrometer i nanometer?'],[10,'Så många får plats på 1 mikrometer. Hur lång är bakterien?'],[200,'Hur många nanometer är 2 mikrometer? Pröva divisionen igen.']],
    ['Vilken enhet kan du räkna båda längderna i?','Gör först om bakteriens längd till nanometer.'],
    '2 mikrometer = 2 · 1 000 = 2 000 nanometer. 2 000 : 100 = 20 virus. Virus är alltså mycket mindre än bakterier.'),
  V('Stelkramp orsakas av en bakterie. Det finns ett vaccin mot stelkramp. Vilken tanke måste man ändra när man får veta det?', 'Att vaccin bara finns mot virus',
    [['Att vaccin är till för att förebygga','Stämmer det för stelkramp också? Vad är nytt i uppgiften?'],['Att antibiotika verkar på bakterier','Säger uppgiften om stelkramp något emot det?']],
    ['Vilken sorts smittämne handlar det om här?','Pröva tankarna en i taget. Leta efter den som exemplet med stelkramp säger emot.'],
    'Vaccin finns mot både virus, till exempel polio, och bakterier, till exempel stelkramp. Immunförsvaret kan lära sig att känna igen båda sorterna.'),
  V('Vaccinet mot influensa anpassas inför varje säsong. Varför räcker det inte alltid med antikroppar från tidigare år?', 'Viruset förändras från år till år.',
    [['Influensa orsakas av nya bakterier.','Vilken sorts smittämne är influensa?'],['Immunförsvaret saknar minnesceller på vintern.','Beror minnescellerna på årstiden? Vad är det som är nytt varje säsong?']],
    ['Vad måste en antikropp göra för att fungera?','Antikroppar passar till en viss form. Vad händer om formen ändras?'],
    'Influensavirus förändras ofta lite. Då passar de gamla antikropparna sämre. Vaccinet görs om för att likna de varianter som väntas bli vanliga.'),
  V('En vanlig biverkning av antibiotika är att magen blir lös. Vad kan det bero på?', 'Nyttiga bakterier i tarmen påverkas.',
    [['Virus i tarmen växer av medlet.','Påverkar antibiotika virus? Vad finns det mycket av i tarmen?'],['Cellerna i tarmen är också bakterier.','Är människans celler bakterier? Vilka andra celler lever i tarmen?']],
    ['Kan antibiotika skilja på nyttiga och skadliga bakterier?','Fundera på vilka som lever i tarmen och hjälper till där.'],
    'Antibiotika kan också stoppa nyttiga bakterier i tarmen. Därför används medlet bara när det behövs. Den som får besvär av sin medicin kan fråga vården.'),
  V('Hemma hos Sara finns antibiotika kvar från en gammal kur. Omar har liknande besvär och undrar vad som är klokast. Vad är ett bra råd?', 'Låt vården bedöma besvären först.',
    [['Ta medicinen om besvären är likadana.','Samma besvär kan ha olika orsaker. Vem kan ta reda på vilken det är?'],['Ta hälften av det som finns kvar.','Vet man att det är rätt medel, rätt mängd och en sjukdom av bakterier?']],
    ['Vad behöver man veta innan antibiotika kan göra nytta?','Olika bakterier behöver olika medel, och ett virus påverkas inte alls.'],
    'Antibiotika tas bara när en läkare har skrivit ut det till just den personen, och på det sätt som läkaren har sagt. Man kan ringa 1177 för råd. Överbliven medicin lämnas till apoteket.')
];
const F3 = [
  V('Ett laboratorium prövar två ämnen på bakterier och på virus som växer i celler. Tabellen visar hur många fläckar med smittämnen som syns efteråt. Vilket ämne verkar som antibiotika?', 'Ämne B',
    [['Ämne A','Jämför med raden utan ämne. Vilken sorts smittämne har minskat?'],['Både A och B','Båda ämnena gör något. Men vilken sort ska antibiotika verka på?']],
    ['Vad ska antibiotika göra, och vad ska det inte göra?','Jämför varje ämne med raden ”inget”, en kolumn i taget.'],
    'Ämne B minskar bakterierna från 60 till 4 men påverkar inte virusen. Så verkar antibiotika. Ämne A minskar i stället virusen. Raden ”inget” behövs för att ha något att jämföra med.',
    TABELL('Antal fläckar med smittämnen', ['Ämne','Bakterier','Virus'], [['inget','60','40'],['A','58','5'],['B','4','41']])),
  V('I en artikel står det: ”Den som ofta tar antibiotika blir själv resistent, för kroppen vänjer sig.” Vad är fel?', 'Det är bakterierna som blir resistenta.',
    [['Det är antikropparna som blir resistenta.','Vad är det antibiotika dödar eller stoppar? Vad betyder då resistent?'],['Det är virusen som blir resistenta mot medlet.','Verkar antibiotika på virus över huvud taget?']],
    ['Vad betyder resistent?','Resistens uppstår hos något som brukar stoppas av medlet och som kan föröka sig.'],
    'Några bakterier kan ha en egenskap som gör att de tål medlet. När de andra dör kan de tåliga föröka sig och bli fler. Det är naturligt urval. Resistenta bakterier kan också spridas mellan människor.'),
  V('En del personer kan inte få ett visst vaccin, till exempel mycket små barn eller någon som får en viss behandling. Varför skyddas också de när många runt omkring dem är vaccinerade?', 'Smittan möter färre som kan föra den vidare.',
    [['Antikroppar sprids genom luften från dem som är vaccinerade.','Kan antikroppar i blodet flyttas till någon annan genom luften?'],['Smittämnet förändras och blir ofarligt när många är vaccinerade.','Är det smittämnet eller dess möjlighet att spridas som ändras?']],
    ['Hur tar sig ett smittämne från en person till en annan?','Tänk dig en kedja av personer. Vad händer med kedjan om många i den är skyddade?'],
    'Smittan behöver nya personer för att spridas. Är många skyddade bryts kedjan oftare, och färre möter smittan. Det kallas flockimmunitet.'),
  N('Tänk dig två förkylningsvirus. Med virus A smittar varje person 3 nya, med virus B 2 nya. I början har en person virus A och en annan person virus B. De smittar andra i den första omgången. I den andra omgången smittar de nya i sin tur, och så fortsätter det. Hur många fler blir smittade i den tredje omgången med virus A än med virus B?', 19,
    [[27,'Så många är det med virus A. Vad blir det med virus B?'],[3,'Du har räknat 3 · 3 − 3 · 2 eller 9 − 6. Hur många smittar var och en i den andra omgången?'],[5,'Det är skillnaden i den andra omgången. Vad händer i nästa?'],[1,'Det är skillnaden i den första omgången. Vad händer sedan?']],
    ['Hur många nya blir det i den första omgången, och hur många smittar de i sin tur?','Gör en rad för varje omgång. Multiplicera med 3 för A och med 2 för B.'],
    'Virus A: 3, 9, 27. Virus B: 2, 4, 8. Skillnaden i den tredje omgången är 27 − 8 = 19. En liten skillnad i hur en smitta sprids blir snabbt stor. Därför gör det nytta att till exempel tvätta händerna, så att färre smittas i varje omgång.'),
  V('En person möter två olika virus, A och B, på samma dag. Diagrammet visar mängden antikroppar mot varje virus fyra dagar senare. Vilken förklaring passar bäst?', 'Kroppen har mött virus A tidigare.',
    [['Virus B går inte att bilda antikroppar mot.','Finns det några antikroppar mot B i diagrammet?'],['Virus A är en bakterie och inte ett virus.','Båda är virus enligt uppgiften. Vad gör att antikroppar bildas snabbt?']],
    ['Vad gör att kroppen ibland bildar antikroppar mycket snabbt?','Jämför staplarna. Fyra dagar är kort tid. Vad måste finnas redan från början?'],
    'Mot A bildas många antikroppar snabbt. Det passar med att det finns minnesceller, antingen från ett tidigare möte eller från ett vaccin. Mot B måste kroppen börja från början, och det tar längre tid.',
    STAPLAR('Antikroppar efter fyra dagar', 'mängd', 80, 20, [['mot virus A', 80], ['mot virus B', 20]])),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Tänk på formen hos en antikropp. Kan den fastna på vad som helst?'],[2,'Vad måste ett virus ta sig in i för att bli fler?'],[4,'Är det kroppen eller smittämnet som höjer temperaturen?']],
    ['Vilken mening blandar ihop två saker som läkare använder på olika sätt?','Fråga för varje medel: Används det för att förebygga eller för att behandla?'],
    'Mening 3 stämmer inte. Ett vaccin tränar immunförsvaret i förväg. Det är antibiotika som dödar eller stoppar bakterier som redan finns i kroppen.',
    { ...RADER('En antikropp passar bara till vissa smittämnen.','Ett virus behöver en levande cell för att bli fler.','Ett vaccin dödar bakterier som redan har gjort någon sjuk.','Feber kan vara en del av kroppens försvar.'), instr:'Skriv meningens nummer.' }),
  V('På 1700-talet märkte folk att den som haft den milda sjukdomen kokoppor sällan blev sjuk i smittkoppor. Läkaren Edward Jenner använde det för att göra det första vaccinet 1796. Vilken förklaring har vi i dag?', 'De två virusen liknar varandra mycket.',
    [['Kokoppsviruset fungerar som antibiotika.','Verkar antibiotika på virus? Vad är det som lär sig något vid kokoppor?'],['Kokoppor gör huden så tjock att virus stoppas.','Var i kroppen finns minnet av ett tidigare smittämne?']],
    ['Vad måste antikropparna och minnescellerna känna igen?','Om samma antikropp fastnar på två virus, vad säger det om deras form?'],
    'Virusen har så lika ytor att antikroppar och minnesceller från det ena också känner igen det andra. Med hjälp av vaccin kunde smittkoppor utrotas i hela världen. Det blev klart 1980.'),
  V('Vid pollenallergi reagerar immunförsvaret på pollen, så att man kan bli snuvig. Vad är skillnaden mot en förkylning?', 'Försvaret reagerar på något ofarligt.',
    [['Försvaret har slutat fungera helt.','Snuvan kommer av att försvaret gör något. Vad reagerar det på?'],['Pollen förökar sig inne i kroppens celler.','Vad är det som förökar sig i celler: pollen eller virus?']],
    ['Vad sätter igång försvaret i de två fallen?','Är pollen ett smittämne? Och viruset som ger förkylning?'],
    'Vid en förkylning reagerar försvaret på ett virus. Vid allergi reagerar det på ett ämne som är ofarligt i sig. Immunförsvar fungerar lite olika hos olika människor, och vården kan hjälpa den som har besvär.'),
  V('Tre sätt att bekämpa smitta: P tar bort smittämnen innan de kommer in i kroppen. Q gör att kroppen får minnesceller. R stoppar bakterier som redan finns i kroppen. Vilken rad har rätt ord?', 'P handtvätt, Q vaccin, R antibiotika',
    [['P vaccin, Q antibiotika, R handtvätt','Var finns smittämnena när man tvättar händerna: utanpå eller inne i kroppen?'],['P handtvätt, Q antibiotika, R vaccin','Vilket av medlen tränar immunförsvaret, och vilket angriper bakterier?']],
    ['Var i kroppen, eller utanför den, verkar varje sätt?','Börja med det sätt som du är mest säker på och stryk de rader som inte passar.'],
    'Handtvätt tar bort smittämnen från huden (P). Vaccin gör att minnesceller bildas (Q). Antibiotika verkar på bakterier i kroppen (R). De tre sätten ersätter inte varandra.')
];

/* ---------- Sömn, stress och beroende ---------- */
/* Fakta kontrollerade 2026-12-28 (1177, UMO, Hjärnfonden). Inget om hur medel används. Personerna är påhittade. */
const VECKA = TEXT('Tages cup (skriven för övningen)', 'Tage spelar fyra matcher på två dagar. Laget sover i en gympasal, och Tage ligger vaken länge.',
  'Före sista matchen slår hjärtat fort, och axlarna är spända. Tage glömmer vad tränaren nyss har sagt.',
  'På måndagen är cupen över. Tage går ut med hunden, äter i lugn och ro och somnar klockan tio. På tisdagen känns huvudet klarare.');
const EBBA = TEXT('Tränaren som slutade (skriven för övningen)', 'Ebba är handbollstränare och använde nikotin i många år. ”De första veckorna utan var jag irriterad på allt”, berättar Ebba. ”Jag trodde att det var stressen på jobbet. Men på vårdcentralen sa de att hjärnan hade vant sig och behövde tid.”',
  'De gjorde en plan. En kollega tog en promenad med Ebba varje lunch. En stödlinje ringde en gång i veckan.',
  'Efter ett bakslag i mars gjorde vårdcentralen och Ebba en ny plan. ”Ingen skällde”, säger Ebba.');
const START = TEXT('Ska skolan börja senare? (skriven för övningen)', 'En skola funderar på att börja klockan nio i stället för åtta. Två personer skriver i skoltidningen.',
  '”I tonåren flyttas den inre klockan. Många somnar sent och väcks när kroppen fortfarande är inställd på natt. En senare start ger mer sömn.” Nova, elev',
  '”Då slutar skolan också senare. Bussarna går inte lika ofta, och träningarna krockar med sista lektionen. Dessutom kan alla lägga sig ännu senare.” Per, lärare');
const S1 = [
  V('Läs om Tages cup. Vilka tecken på stress märker Tage i kroppen?', 'Hjärtat slår fort, och axlarna är spända.',
    [['Huvudet känns klarare när cupen är slut.','Hände det under stressen eller efter att Tage hade vilat?'],['Tage spelar fyra matcher på två dagar.','Händer det inne i kroppen eller runt omkring Tage?']],
    ['Vad händer i kroppen före sista matchen?','Läs det andra stycket en gång till.'],
    'När vi är stressade slår hjärtat fortare och musklerna spänns. Många får också ont i magen eller huvudet. Det är kroppens sätt att reagera.', VECKA),
  V('Läs om Tages cup. Vad hjälpte Tage att återhämta sig?', 'En lugn kväll och en hel natts sömn',
    [['Att spela många matcher tätt efter varandra','Var det då Tage mådde bättre?'],['Att sova i en gympasal med laget','Hur sov Tage där?']],
    ['Vad gjorde Tage på måndagen?','Jämför måndagen med natten i gympasalen.'],
    'Efter en period med stress behöver kroppen återhämtning. Det kan vara sömn, en lugn måltid, en promenad eller något annat som ger vila.', VECKA),
  T('Kroppen har en inre klocka som styr när vi är trötta och pigga under dygnet. Vad kallas det?', 'dygnsrytm', ['dygnsrytmen','en dygnsrytm','dygnsrytmer','dygns rytm'],
    [['dygn','Ett dygn är 24 timmar. Vad kallas mönstret som upprepas varje dygn?'],['klocka','Ja, det liknar en klocka. Vad heter kroppens mönster med ett ord?'],['sömn','Sömnen är en del av det. Vad heter hela mönstret?']],
    ['Vad kallas 24 timmar med ett ord?','Lägg till ett ord som också finns i musik, för något som upprepas.'],
    'Det kallas dygnsrytm. Dagsljus hjälper kroppen att hålla rytmen. Därför är det bra att gå ut när det är ljust.', 'Ordet börjar med det som är 24 timmar långt. Vad kallas något som upprepas i samma takt?'),
  V('Hjärnan arbetar också när vi sover. Vad gör den?', 'Den sparar minnen från dagen.',
    [['Den vilar helt, precis som benen.','Vad händer i hjärnan när vi drömmer?'],['Den samlar in nya intryck.','Kommer det fler eller färre intryck när vi sover?']],
    ['Vad behöver hjärnan göra med allt som har hänt under dagen?','Tänk på varför man kan minnas bättre efter en god natt.'],
    'När vi sover sorterar hjärnan intryck och sparar minnen. Samtidigt vilar kroppen. Därför hör sömn och lärande ihop.'),
  N('Tonåringar behöver ungefär 8–10 timmars sömn per natt. Selma somnar klockan 21.30 och vaknar klockan 06.30. Hur många timmar sover Selma?', 9,
    [[15,'Du har räknat 21 − 6. Hur många timmar är det från kvällen till morgonen?'],[8,'Räkna till midnatt först. Hur långt är det från 21.30 till 24.00?']],
    ['Hur långt är det från 21.30 till midnatt?','Det är 2,5 timmar till midnatt. Lägg till timmarna efter midnatt.'],
    '2,5 timmar före midnatt och 6,5 timmar efter blir 9 timmar. Det ligger mitt i det som de flesta tonåringar behöver.'),
  O('En hund skäller plötsligt bakom Sixten. Ordna det som händer i kroppen.', ['Hjärtat slår fortare, och musklerna spänns.','Hjärnan uppfattar att något kan vara farligt.','Pulsen sjunker när Sixten ser att hunden är kopplad.','Hjärnan skickar signaler ut i kroppen.'], 'BDAC',
    ['Vad måste hjärnan göra innan kroppen kan reagera?','Vad händer när faran är över?'],
    'Hjärnan uppfattar en fara (B) och skickar signaler (D). Då slår hjärtat fortare (A). När det är lugnt igen sjunker pulsen (C). Stress har hjälpt människor att klara faror i alla tider.', 'Kan hjärtat börja slå fortare innan hjärnan har skickat några signaler?'),
  T('En person kan inte låta bli ett ämne, fast personen vill sluta. Vad kallas det?', 'beroende', ['ett beroende','beroendet','beroenden','beroendesjukdom'],
    [['vana','En vana kan man oftast ändra på själv. Vad kallas det när hjärnan har fastnat?'],['abstinens','Det är hur man mår när ämnet saknas. Vad kallas hela tillståndet?'],['missbruk','Det ordet används ibland. Vilket ord används oftast i vården i dag?']],
    ['Vilket ord säger att man inte klarar sig utan något?','Ordet börjar på be-.'],
    'Det kallas beroende. Det handlar om att hjärnan har förändrats, inte om svag vilja. Det går att få hjälp.', 'Ordet säger att man inte klarar sig utan något. Hur börjar det?'),
  V('Vem kan fastna i nikotin, så att det blir jobbigt att sluta?', 'Vem som helst',
    [['Bara vuxna','Vad vet vi om hjärnor som fortfarande utvecklas?'],['Bara den som inte vet att nikotin är farligt','Kan kunskap hindra hjärnan från att vänja sig?']],
    ['Hos vilka människor kan hjärnan vänja sig vid ett ämne?','Vad vet du om vilka som har ett belöningssystem?'],
    'Hjärnan kan vänja sig hos alla människor. Arv, hur man mår och vad som händer i livet påverkar risken. Det syns inte utanpå vem som får svårt att sluta, och ingen väljer att fastna.'),
  V('Nils har haft ont i magen före skolan i flera veckor. Vad är ett bra första steg?', 'Prata med skolsköterskan eller en vuxen hemma',
    [['Vänta och se om det går över till sommaren','Hur länge har det redan pågått?'],['Plugga längre på kvällarna för att komma ikapp','Vad händer med kroppen när den får mindre vila?']],
    ['Vem kan hjälpa Nils att ta reda på vad det beror på?','Tänk på vuxna som finns nära Nils i skolan och hemma.'],
    'Ont i magen kan bero på stress men också på annat. Därför är det bra att ta hjälp. Skolsköterskan och kuratorn är till för alla elever, och man behöver inte ha ett stort problem för att gå dit.')
];
const S2 = [
  V('Läs om Ebba. Varför blev Ebba irriterad utan nikotin?', 'Hjärnan hade vant sig vid ämnet och reagerade när det saknades.',
    [['Ebba hade för mycket att göra på jobbet och hann aldrig vila ordentligt.','Vad fick Ebba veta på vårdcentralen?'],['Ebba tyckte inte om att prata med vårdcentralen.','När blev Ebba irriterad: på mötet eller när nikotinet saknades?']],
    ['Vad trodde Ebba först, och vad fick Ebba veta sedan?','Läs en gång till vad de sa på vårdcentralen.'],
    'Det Ebba kände kallas abstinens. Det är ett tecken på att hjärnan ställer om sig. Det är jobbigt, men för de flesta blir det bättre med tiden.', EBBA),
  V('Läs om Ebba. Hur gjorde planen att Ebba inte blev ensam?', 'Flera personer följde upp hur det gick.',
    [['Ebba fick en plan att följa på egen hand.','Vilka fler är med i planen?'],['Hela handbollslaget fick veta vad som hade hänt.','Vilka är med enligt texten?']],
    ['Vilka är med i planen?','Leta efter vem som gör något varje dag och vem som gör något varje vecka.'],
    'Kollegan, stödlinjen och vårdcentralen är med. Många behöver försöka flera gånger. Då är det bra att någon hjälper till med en ny plan i stället för att skälla.', EBBA),
  V('Vilket exempel visar stress som pågår för länge?', 'Olle har för mycket att göra hela hösten och sover dåligt.',
    [['Olle får hög puls före ett lopp och vilar sedan.','Får kroppen vila efteråt?'],['Olle blir skrämd av en smäll och skrattar åt det efter en stund.','Hur länge pågår stressen?']],
    ['Hur lång tid tar det i varje exempel?','Leta efter det exempel där kroppen inte får återhämta sig.'],
    'Kort stress är inte farlig om kroppen får vila efteråt. När stressen pågår länge utan återhämtning kan man sova sämre, få ont och tappa koncentrationen. Då behövs hjälp att ändra på något.'),
  V('Tabellen visar ett reaktionstest med samma grupp vid tre tillfällen. Hur hänger sömn och reaktion ihop?', 'Med mindre sömn tar det längre tid att reagera.',
    [['Med mindre sömn går det fortare att reagera.','Är 0,38 sekunder en kortare eller längre tid än 0,25?'],['Sömnen spelar ingen roll för hur gruppen reagerar.','Är tiderna lika på de tre raderna?']],
    ['Betyder ett större tal att man är snabbare eller långsammare?','Följ tiderna uppifrån och ner medan sömnen minskar.'],
    'Tiden ökar från 0,25 till 0,38 sekunder när gruppen sover mindre. På en cykel i trafiken kan en sådan skillnad vara viktig.',
    TABELL('Reaktionstest (påhittade siffror)', ['Sömn','Tid att reagera'], [['9 timmar','0,25 s'],['7 timmar','0,29 s'],['5 timmar','0,38 s']])),
  N('Tilde vill sova i genomsnitt 8 timmar per natt under fem nätter. Måndag till torsdag sover Tilde 7, 9, 7 och 8 timmar. Hur många timmar behöver Tilde sova den femte natten?', 9,
    [[8,'Då blir det 39 timmar. Hur många timmar är 5 · 8?'],[31,'Så mycket har Tilde sovit hittills. Hur mycket fattas?'],[40,'Så mycket ska det bli på fem nätter. Hur mycket har Tilde redan sovit?']],
    ['Hur många timmar blir det på fem nätter?','Räkna ut 5 · 8 och ta bort det som Tilde redan har sovit.'],
    '5 · 8 = 40 timmar. 7 + 9 + 7 + 8 = 31. 40 − 31 = 9 timmar. Kroppen mår oftast bäst av ungefär samma sovtider varje dag, så det bästa är att fördela sömnen jämnt.'),
  O('Så kan oro och sömnbrist förstärka varandra. Ordna händelserna.', ['Majken är trött första dagen och glömmer vad hen ska göra.','Majken är nervös inför praon som börjar nästa dag.','På kvällen efter första dagen oroar sig Majken ännu mer.','Majken ligger vaken länge natten före praon.'], 'BDAC',
    ['Vad är det som startar alltihop?','Vad blir följden dagen efter en natt med lite sömn?'],
    'Oron (B) gör att Majken ligger vaken (D). Tröttheten gör det svårt att minnas (A), och då växer oron (C). Cirkeln kan brytas, till exempel om handledaren skriver en lista över dagens uppgifter.', 'Varför är Majken trött första dagen? Vad måste ha hänt före?'),
  T('Hjärnan har en del som får oss att vilja göra om sådant som känns bra. Den reagerar på god mat, skratt och musik. Vad kallas systemet?', 'belöningssystemet', ['belöningssystem','ett belöningssystem','belönings systemet','belöningsystemet','belöningsystem'],
    [['dopamin','Dopamin är ett ämne som finns i systemet. Vad heter själva systemet?'],['nervsystemet','Det är en del av nervsystemet. Vilken del handlar om att vilja göra om något?'],['hjärnan','Ja, det finns i hjärnan. Vad heter systemet?']],
    ['Vad kan man få när man har gjort något bra?','Sätt ihop det ordet med ordet systemet.'],
    'Det heter belöningssystemet. Det har hjälpt människor att äta, umgås och lära sig nytt. Nikotin, alkohol och narkotika kan ge en starkare signal i samma system, och därför kan hjärnan vänja sig.', 'Tänk på ordet för något man får som tack. Vad blir det ihop med ”systemet”?'),
  V('En vuxen i Livs familj har ett beroende. Liv pratar med kuratorn. Vad är ett bra svar från kuratorn?', '”Det är aldrig ett barns fel, och du kan få stöd.”',
    [['”Du kan få stöd när den vuxna har slutat.”','Behöver Liv vänta på någon annan för att få stöd?'],['”Vi börjar med vad du kan göra för att den vuxna ska sluta.”','Vem har ansvaret: ett barn eller vuxna?']],
    ['Vem har ansvar för att en vuxen får hjälp?','Vilket svar handlar om hur Liv själv kan få det bättre?'],
    'Ett beroende beror inte på vad ett barn har sagt eller gjort. Vuxna har ansvaret. Liv kan få stöd för egen del, också om den vuxna inte söker hjälp. Kuratorn och Bris, 116 111, finns för alla barn.'),
  V('Sovrum A är ljust med en mobil på kudden. Sovrum B är mörkt med mobilen i köket. Hur kan sovrum B hjälpa den som ska sova?', 'Det finns mindre som håller hjärnan vaken.',
    [['Dygnsrytmen slutar att fungera när det är mörkt.','Vad hjälper kroppen att förstå att det är natt?'],['Det finns mer att göra för den som inte kan somna.','Behöver hjärnan mer eller mindre att hålla reda på när man ska sova?']],
    ['Vad skiljer rummen åt?','Tänk på vad ljus och meddelanden gör med en trött hjärna.'],
    'Mörker och lugn hjälper kroppen att varva ner. 1177 rekommenderar att lägga undan skärmar ungefär en timme före läggdags och att ha mobilen i ett annat rum.')
];
const S3 = [
  V('Läs texten om skolans start. Vilket argument bygger på biologi?', 'Den inre klockan flyttas i tonåren.',
    [['Bussarna går inte lika ofta på eftermiddagen.','Handlar det om kroppen eller om trafiken?'],['Träningarna krockar med sista lektionen.','Handlar det om kroppen eller om schemat?']],
    ['Vad handlar biologi om?','Leta efter argumentet som förklarar vad som händer i kroppen.'],
    'Att dygnsrytmen flyttas i tonåren är ett biologiskt argument. Bussarna och träningarna är praktiska argument. Båda sorterna behövs när en skola ska bestämma sig.', START),
  V('Läs texten om skolans start. Vilken undersökning visar bäst vem som har rätt om sömnen?', 'Mäta elevernas sömn före och efter ändringen, och på en skola som inte ändrar',
    [['Fråga Nova och Per hur mycket de själva sover under en vanlig vecka','Räcker två personer för att säga något om en hel skola?'],['Räkna hur många elever som vill börja klockan nio och hur många som inte vill','Visar det vad eleverna tycker eller hur mycket de sover?']],
    ['Vad är det Nova och Per är oense om när det gäller sömnen?','En bra undersökning har något att jämföra med.'],
    'Per tror att elever kan börja lägga sig senare. Nova tror att sömnen ökar. Då måste man mäta sömnen före och efter. En skola utan ändring visar om något annat, till exempel årstiden, har påverkat.', START),
  V('Tabellen visar pulsen hos två elever i samband med en redovisning. Vem behöver mer tid för återhämtning?', 'Bo, för pulsen är hög en timme efteråt.',
    [['Ada, för pulsen är högst under redovisningen.','Vad har hänt med Adas puls en timme efteråt?'],['Ingen, för båda har fått högre puls av att redovisa.','Ser talen lika ut på den sista raden?']],
    ['Vilken rad visar hur kroppen mår när allt är över?','Jämför pulsen en timme efteråt med vilopulsen för var och en.'],
    'Adas puls går från 118 ner till 72, nästan som i vila. Bos puls är fortfarande 101. Hög puls under en redovisning är normalt. Det viktiga är om kroppen får lugna sig efteråt.',
    TABELL('Puls, slag per minut (påhittade siffror)', ['När?','Ada','Bo'], [['I vila','70','71'],['Under','118','112'],['En timme efter','72','101']])),
  V('I en enkät har de elever som dricker mest energidryck också sovit minst. En elev säger: ”Drycken gör att de sover för lite.” Vad behöver man också tänka på?', 'Den som sover för lite kanske dricker mer för att orka.',
    [['En enkät kan aldrig säga något om sömn.','Vad kan man få veta av många svar?'],['Alla som dricker energidryck sover för lite.','Gäller ett samband varje person i enkäten?']],
    ['Kan pilen gå åt andra hållet?','Vad kan ha kommit först: tröttheten eller drycken?'],
    'Två saker som hänger ihop behöver inte bero på varandra på det sätt man först tror. Drycken kan störa sömnen, tröttheten kan leda till drycken, eller så påverkar något tredje båda, till exempel sena kvällar. En enkät räcker inte för att avgöra det.'),
  V('God mat och ett ämne som nikotin påverkar båda belöningssystemet. Vad skiljer dem åt?', 'Ämnet ger en så stark signal att hjärnan kan anpassa sig.',
    [['Maten ger en starkare signal än ämnet.','Vilket av dem kan ge abstinens?'],['De ger lika starka signaler i hjärnan.','Varför vänjer sig hjärnan vid det ena men inte det andra?']],
    ['Vilken del av kroppen vänjer sig vid ett beroende?','Vad händer i hjärnan när den får samma ämne gång på gång?'],
    'Både mat och nikotin leder till att bland annat dopamin frisätts. Beroendeframkallande ämnen kan ge en starkare signal än vardagliga saker. När hjärnan anpassar sig kan vanliga saker kännas mindre roliga en tid.'),
  V('”När behandlingen är slut är allt klart”, säger Folke. Vad saknas i Folkes förklaring?', 'Att hjärnan kan behöva tid och stöd också efteråt',
    [['Att behandling bara kan hjälpa första gången man försöker','Vad kan man göra efter ett bakslag?'],['Att man måste klara tiden efteråt på egen hand','Vad kan stöd från andra bidra med?']],
    ['Hur lång tid kan det ta för hjärnan att ställa om sig?','Tänk på vad som kan hända efter att det har gått bra en tid.'],
    'Hjärnan har anpassat sig och behöver tid. Samtal, stöd och ibland läkemedel hjälper, och stödet kan behövas länge. Ett bakslag är vanligt och betyder inte att det är kört.'),
  O('Under lovet får Alve problem med dygnsrytmen. Ordna från orsak till följd.', ['Kroppens inre klocka ställer in sig på de nya tiderna.','På första skoldagens morgon väcks Alve klockan sju, när kroppen tror att det är natt.','Alve är uppe lite senare för varje dag på lovet.','Kvällen före första skoldagen försöker Alve somna klockan tio men kan inte.'], 'CADB',
    ['Vad gör Alve som påverkar den inre klockan?','Vad måste hända först för att Alve inte ska kunna somna klockan tio?'],
    'Alve är uppe allt senare (C), och klockan ställer om sig (A). Kvällen före skolan är kroppen inte trött (D), och morgonen kommer för tidigt (B). Dagsljus på morgonen och tidigare kvällar ställer tillbaka klockan, men det tar några dagar.', 'Varför kan Alve inte somna kvällen före skolan? Vad måste ha hänt innan?'),
  N('En skola frågar 240 elever om sömn (påhittade siffror). 35 procent sover minst 8 timmar på skolnätter. Hur många elever sover mindre än 8 timmar?', 156,
    [[84,'Så många sover minst 8 timmar. Hur många är det som inte gör det?'],[65,'Det är procenten. Hur många elever är 65 procent av 240?'],[205,'Du har tagit bort 35 elever. Men 35 är procent. Hur många elever är det?']],
    ['Hur många procent sover mindre än 8 timmar?','Dra bort 35 från 100. Hur räknar man ut så många procent av 240?'],
    '0,65 · 240 = 156 elever. När så många sover för lite räcker det inte att ge råd till en elev i taget. Då kan skolan också behöva se över läxor, prov och tider.'),
  V('Nikotin får inte säljas till den som är under 18 år. Vilket skäl har med hjärnan att göra?', 'Unga hjärnor utvecklas och är särskilt känsliga.',
    [['Vuxna hjärnor kan inte bli beroende av nikotin.','Vilka kan få ett beroende?'],['Affärer tjänar mindre pengar på yngre kunder.','Handlar det om hjärnan eller om ekonomi?']],
    ['Vad är skillnaden mellan en hjärna som är 14 år och en som är 40 år?','Leta efter ett skäl som gäller just unga.'],
    'Hjärnan fortsätter att utvecklas efter tonåren. 1177 skriver att barn och unga är särskilt känsliga för nikotin, och att det kan vara jobbigare att sluta ju yngre man är när man börjar. Åldersgränsen är till för att skydda.')
];

const FO = 'biologi-ak8-kroppens-forsvar';
const SO = 'biologi-ak8-somn-stress-beroende';
omrade({ arskurs:'8', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:FO, spar:1, uppgift:F1[2] },
    { del:SO, spar:1, uppgift:S1[3] },
    { del:FO, spar:1, uppgift:F1[5] },
    { del:SO, spar:2, uppgift:S2[2] },
    { del:FO, spar:2, uppgift:F2[2] },
    { del:SO, spar:2, uppgift:S2[6] },
    { del:FO, spar:3, uppgift:F3[1] },
    { del:SO, spar:3, uppgift:S3[4] }
  ],
  delar:{
    'biologi-ak8-kroppens-forsvar':{
      titel:'Kroppens försvar',
      forklaring:[
        'En del [[bakterier|bakterie]] och [[virus]] är [[smittämnen|smittämne]], alltså kan de göra oss sjuka. Bakterier är levande celler. De kan dela sig själva, och de flesta är ofarliga. Virus är mycket mindre och är inga celler. De måste ta sig in i en cell för att bli fler.',
        'Kroppens yttre försvar är huden och [[slemhinnorna|slemhinna]]. Kommer ett smittämne in möter det [[immunförsvarets|immunförsvar]] vita blodkroppar. [[Ätarceller|ätarcell]] omsluter smittämnen och bryter ner dem. Andra vita blodkroppar tillverkar [[antikroppar|antikropp]], som fastnar på just det smittämnet. Efteråt finns [[minnesceller|minnescell]] kvar.',
        'Ett [[vaccin]] låter kroppen lära känna en ofarlig del eller form av ett smittämne. Då bildas antikroppar och minnesceller i förväg. Vaccin förebygger, och det finns mot både virus och bakterier.',
        '[[Antibiotika|antibiotika]] är medicin som dödar eller stoppar bakterier men inte virus. Det tas bara när en läkare har skrivit ut det, och så som läkaren har sagt. Används det i onödan kan bakterier bli [[resistenta|resistent]]. Den som har frågor om sin egen hälsa kan prata med skolsköterskan eller ringa 1177.'
      ],
      exempel:{ titel:'Exempel: En bakterie följer med maten', steg:[
        'En bakterie sitter på en äppelbit. Den följer med ner i magsäcken.',
        'Yttre försvar: Syran i magsäcken dödar de flesta bakterier.',
        'Någon enstaka bakterie kommer kanske vidare till tarmen. Där är det redan fullt av nyttiga bakterier, så den får sämre plats och mindre näring.',
        'Inre försvar: Kommer den igenom tarmens slemhinna möter den vita blodkroppar.',
        'Slutsats: Försvaret har flera lager. Ett lager behöver inte stoppa allt.'
      ] },
      ord:{
        'smittämne':'Något som kan ge en smittsam sjukdom, till exempel ett virus eller en skadlig bakterie.',
        'bakterie':'En mycket liten levande cell utan cellkärna. De flesta är ofarliga.',
        'virus':'Ett mycket litet smittämne som bara kan bli fler inne i en levande cell.',
        'slemhinna':'En fuktig hinna som finns till exempel i näsan, munnen, luftrören och tarmen.',
        'immunförsvar':'Kroppens försvar mot smittämnen.',
        'ätarcell':'En vit blodkropp som omsluter smittämnen och bryter ner dem.',
        'antikropp':'Ett ämne som passar till ett visst smittämne och fastnar på det.',
        'minnescell':'En vit blodkropp som finns kvar och känner igen ett smittämne nästa gång.',
        'vaccin':'Tränar immunförsvaret i förväg, så att det känner igen ett smittämne.',
        'antibiotika':'Medicin som dödar eller stoppar bakterier. Den verkar inte på virus.',
        'resistent':'Tål ett medel som brukar stoppa bakterien.',
        'infektion':'När ett smittämne har kommit in i kroppen och förökar sig.',
        'flockimmunitet':'När så många är skyddade att en smitta har få att spridas till. Då skyddas också de som inte är vaccinerade.',
        'allergi':'När immunförsvaret reagerar på något som är ofarligt i sig, till exempel pollen.',
        'biverkning':'Något en medicin gör förutom det den ska göra.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{
        uppgift:'En skoltidning har en frågespalt. Signaturen ”Nyfiken i sexan” undrar: ”Varför får man vaccin mot en del sjukdomar men antibiotika mot andra? Är det inte samma sak?” Skriv tidningens svar. Förklara skillnaden så att en elev i sexan förstår. Skriv 6–8 meningar.',
        checklista:['Jag förklarar hur ett vaccin fungerar, med ordet minnesceller.','Jag förklarar vad antibiotika verkar på och inte verkar på.','Jag skriver när man använder vaccin och när man använder antibiotika.','Jag har skrivit 6–8 meningar.'],
        exempel:'Hej Nyfiken! Vaccin och antibiotika är inte samma sak, för …',
        modell:{
          1:'Vaccin och antibiotika är två olika saker. Ett vaccin får man innan man blir sjuk. Det visar kroppen en ofarlig del av ett smittämne. Då bildas antikroppar och minnesceller. Minnescellerna känner igen smittämnet om det kommer. Antibiotika får man när man redan är sjuk av bakterier. Det hjälper inte mot virus.',
          2:'Hej Nyfiken! Ett vaccin förebygger en sjukdom, och antibiotika behandlar en sjukdom. Vaccinet tränar kroppen med en ofarlig del av ett smittämne. Då bildas antikroppar och minnesceller, så att försvaret går snabbt om det riktiga smittämnet kommer. Antibiotika tränar inte kroppen utan stoppar bakterier som redan har gjort någon sjuk. Mot virus, till exempel vid en förkylning, verkar det inte alls. Därför är det en läkare som avgör om antibiotika behövs.',
          3:'Hej Nyfiken! Båda hjälper oss mot smittämnen, men de gör det på helt olika sätt. Ett vaccin ges i förväg och låter immunförsvaret öva på en ofarlig del av ett virus eller en bakterie. Efteråt finns minnesceller kvar, och de kan snabbt sätta igång försvaret om smittämnet dyker upp. Antibiotika ges i stället när någon har blivit sjuk av bakterier, och då är det medicinen som angriper dem. Virus är inte celler, så på dem har antibiotika ingen verkan. En annan skillnad är att bakterier kan bli resistenta om antibiotika används ofta. Därför skriver läkare bara ut det när det behövs.'
        }
      }
    },
    'biologi-ak8-somn-stress-beroende':{
      titel:'Sömn, stress och beroende',
      forklaring:[
        'När du sover vilar kroppen, och hjärnan sorterar intryck och sparar minnen. Tonåringar behöver ungefär 8–10 timmars sömn per natt. Kroppens inre klocka kallas [[dygnsrytm]]. I tonåren blir många trötta senare på kvällen än förut. Dagsljus på dagen och mindre skärm före läggdags hjälper.',
        '[[Stress]] ger kroppen kraft när något är viktigt eller farligt. Hjärtat slår fortare, och musklerna spänns. Det är inte farligt om kroppen får [[återhämtning]] efteråt. Pågår stressen länge kan man få ont, sova sämre och tappa koncentrationen.',
        'Hjärnans [[belöningssystem]] får oss att vilja göra om sådant som känns bra. [[Nikotin]], alkohol och narkotika påverkar samma system så starkt att det kommer ur balans. Då kan hjärnan vänja sig, och ett [[beroende]] kan börja. Utan ämnet mår personen dåligt en tid. Det kallas [[abstinens]]. Det handlar inte om svag vilja.',
        'Det finns bra hjälp mot beroende, och många mår bättre med rätt stöd. Det kan ta tid. Har en vuxen i familjen ett beroende är det aldrig barnets fel, och det är inte barnets uppgift att lösa det. Du kan prata med skolsköterskan, kuratorn eller en annan vuxen du litar på. Bris har öppet dygnet runt på 116 111. Är det akut fara ringer du 112.'
      ],
      exempel:{ titel:'Exempel: Vad händer i Idas kropp?', steg:[
        'Ida ska sjunga inför hela skolan. Hjärtat bultar, och händerna darrar.',
        'Vad händer? Hjärnan skickar signaler, och kroppen får mer kraft.',
        'Är det farligt? Nej. Det är kort stress, och den kan hjälpa Ida att fokusera.',
        'Vad behövs efteråt? Återhämtning. Ida sitter ner, dricker vatten och skrattar med en vän.',
        'Slutsats: Kort stress är inte farlig. Det blir ett problem först om kroppen aldrig får vila.'] },
      ord:{
        'dygnsrytm':'Kroppens inre klocka. Den styr när vi är trötta och pigga.',
        'stress':'När kroppen får mer kraft för att något är viktigt eller farligt.',
        'återhämtning':'När kroppen vilar och får ny kraft.',
        'belöningssystem':'Den del av hjärnan som får oss att vilja göra om något som känns bra.',
        'nikotin':'Ett ämne som är starkt beroendeframkallande. Får inte säljas till den som är under 18 år.',
        'beroende':'När man inte kan låta bli något, fast man vill sluta.',
        'abstinens':'Att må dåligt en tid när kroppen saknar ett ämne den har vant sig vid.',
        'dopamin':'Ett ämne i hjärnan som bland annat får oss att vilja göra om något.',
        'puls':'Hur många gånger hjärtat slår på en minut.',
        'stödlinje':'Ett telefonnummer eller en chatt där man kan få hjälp.',
        'bakslag':'När något går sämre igen efter att det har gått bra.',
        'kurator':'En person på skolan som man kan prata med om hur man mår.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Noel är en påhittad elev i åttan. Noel har sovit fem timmar per natt i två veckor och har hjärtklappning före varje lektion. Noel skriver till skoltidningen: ”Alla andra orkar. Vad är det för fel på mig?” Skriv tidningens svar till Noel, inte om dig själv. Förklara vad som händer i kroppen och ge råd. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad som händer i kroppen eller hjärnan.','Jag ger minst två råd.','Jag skriver vem Noel kan prata med.','Mitt svar är vänligt och skyller inte på Noel.','Jag har skrivit 6–8 meningar.'],
        exempel:'Hej Noel! Det är inget fel på dig. När man sover för lite …',
        modell:{
          1:'Hej Noel! Det är inget fel på dig. Det låter som att din kropp är stressad och har fått för lite sömn. Då slår hjärtat fortare. Lägg undan mobilen en timme innan du ska sova. Gå ut en stund varje dag när det är ljust. Berätta för skolsköterskan om hjärtklappningen och hur du mår. Du ska inte behöva lösa det här ensam.',
          2:'Hej Noel! Tack för att du skrev, och nej, det är inget fel på dig. Hjärtklappning kan vara ett tecken på att kroppen är stressad. När du dessutom sover fem timmar hinner kroppen inte återhämta sig, och hjärnan får det jobbigare att koncentrera sig. Försök att lägga dig lite tidigare varje kväll, så att den inre klockan hinner med. Be också din mentor om hjälp att planera skolarbetet. Prata med skolsköterskan om hjärtklappningen, för det är bra att någon undersöker den. Vi är säkra på att fler i skolan känner som du.',
          3:'Hej Noel! Du skriver att alla andra orkar, men det syns inte utanpå hur människor har det. Stress gör att hjärnan skickar signaler, och då slår hjärtat fortare. Det är meningen att det ska gå över, men utan sömn får kroppen ingen återhämtning. Då blir du mer stressad och sover ännu sämre. Cirkeln går att bryta: fasta sovtider och dagsljus hjälper dygnsrytmen, och en vuxen kan hjälpa dig att ta bort något ur schemat. Börja med att gå till skolsköterskan eller kuratorn, så att ni kan ta reda på vad hjärtklappningen beror på. Att be om hjälp är inte svagt, utan ett klokt sätt att ta hand om sig.' }
      }
    }
  } });
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 8: Systematiska undersökningar och granskning av information. */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Fältstudie ---------- */
/* Tre kartor över samma äng (88 x 88) med stig längs vänstra kanten och åtta rutor på varje. */
const KARTOR = (() => { const karta = (x, n, p) => `<rect x="${x}" y="10" width="88" height="88" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x + 10}" y1="10" x2="${x + 10}" y2="98" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>${p.map(([a, b]) => `<rect x="${x + a}" y="${10 + b}" width="8" height="8" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`).join('')}<text x="${x + 44}" y="118" text-anchor="middle">Plan ${n}</text>`;
  return { figure:`<svg viewBox="0 0 300 150" role="img" aria-label="Tre kartor över samma äng med åtta rutor på varje. En stig går längs ängens vänstra kant. I plan A ligger alla rutor på rad bredvid stigen. I plan B ligger rutorna utspridda över hela ängen. I plan C ligger alla rutor tätt i det nedre högra hörnet.">${karta(6, 'A', [[15, 4], [15, 14], [15, 24], [15, 34], [15, 44], [15, 54], [15, 64], [15, 74]])}${karta(106, 'B', [[20, 10], [48, 22], [72, 8], [30, 40], [66, 46], [18, 70], [46, 62], [74, 72]])}${karta(206, 'C', [[50, 52], [62, 52], [74, 52], [50, 64], [62, 64], [74, 64], [56, 76], [68, 76]])}<line x1="62" y1="140" x2="92" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><text x="98" y="145">stig</text><rect x="152" y="134" width="10" height="10" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><text x="168" y="145">ruta</text></svg>` }; })();
/* Ruta delad i 5 x 4 delar, sju är täckta av mossa. */
const MOSSA = (() => { const m = ['0,0', '1,0', '0,1', '1,1', '2,1', '4,2', '4,3']; let s = '';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) s += `<rect x="${60 + k * 36}" y="${8 + r * 36}" width="36" height="36" ${m.includes(`${k},${r}`) ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="1.5"/>${m.includes(`${k},${r}`) ? `<text x="${78 + k * 36}" y="${31 + r * 36}" text-anchor="middle">m</text>` : ''}`;
  return { figure:`<svg viewBox="0 0 300 160" role="img" aria-label="En ruta delad i fyra rader med fem lika stora delar i varje. Delar med mossa är märkta m. Första raden har två delar med mossa, andra raden tre, tredje raden en och fjärde raden en.">${s}</svg>` }; })();

const S1 = [
  V('En klass vill veta vilka växter som finns på en hel äng. De ska lägga åtta rutor. Figuren visar tre planer. Vilken plan ger den bästa bilden av hela ängen?', 'Plan B',
    [['Plan A','Var ligger alla rutor? Är det likadant där som mitt på ängen?'],['Plan C','Hur stor del av ängen finns med i den planen?']],
    ['Vilka delar av ängen finns med i varje plan?','Tänk på att växterna vid stigen kan vara andra än växterna längre bort.'],
    'I plan B är rutorna utspridda, så alla delar av ängen har chans att komma med. I plan A visar rutorna bara kanten vid stigen, och i plan C bara ett hörn.', KARTOR),
  N('En klass räknar tusenskönor i fyra rutor: 6, 2, 9 och 3 stycken. Hur många tusenskönor är medelvärdet per ruta?', 5,
    [[20,'Det är summan. Vad ska du göra med den?'],[4,'Så många är rutorna. Hur många blommor finns det sammanlagt?'],[4.5,'Det är mitt emellan de två mittersta talen. Vad ska man dela summan med?']],
    ['Hur många tusenskönor finns det sammanlagt?','Dela summan med antalet rutor.'],
    'Medelvärde = summan : antalet rutor = (6 + 2 + 9 + 3) : 4 = 20 : 4 = 5 tusenskönor per ruta.'),
  V('Grupp 1 letar växter i en ruta på 1 m² i en park. Grupp 2 letar i en ruta på 4 m² vid en åkerkant och hittar fler arter. Varför går det inte att säga att åkerkanten har fler arter?', 'Rutorna är olika stora.',
    [['Två grupper har räknat.','Två grupper kan räkna på samma sätt. Vad gjorde de olika?'],['Platserna är olika.','Det är platserna man vill jämföra. Vad borde ha varit lika?']],
    ['Vad måste vara lika när man jämför två platser?','Titta på talen i uppgiften. Vad skiljer mer än platsen?'],
    'I en större ruta får fler arter plats. Vi vet inte om det är platsen eller rutans storlek som ger skillnaden. Alla rutor ska vara lika stora.'),
  T('En grupp går igenom en ruta och skriver upp alla arter och hur många det finns av varje. Vad kallas det att räkna och skriva upp vad som finns på en plats?', 'inventera', ['inventering','att inventera','inventerar','inventeringen'],
    [['fältstudie','Fältstudien är hela undersökningen ute. Vad kallas det när man skriver upp vad som finns?'],['observera','Att observera är att iaktta. Vilket ord betyder att gå igenom och skriva upp allt?'],['räkna','Man räknar, men man skriver också upp arterna. Vilket ord täcker båda?']],
    ['Vad gör en affär när den går igenom allt som finns på hyllorna?','Ordet börjar på ”in”.'],
    'Det kallas att inventera. En inventering kan gälla växter, djur eller varorna i en affär.', 'Vilket ord betyder att gå igenom en plats och skriva upp allt som finns?'),
  V('I en ruta i en skogsglänta står en orkidé. Alla vilda orkidéer i Sverige är fridlysta. Vad gör gruppen?', 'Räknar den och låter den stå',
    [['Plockar den som bevis till klassen','Vad betyder fridlyst? Hur kan man visa fyndet på ett annat sätt?'],['Flyttar rutan så att den hamnar utanför','Vad händer med resultatet om man väljer bort det man hittar?']],
    ['Vad betyder det att en växt är fridlyst?','Fyndet hör till resultatet. Hur kan det komma med utan att växten skadas?'],
    'Fridlysta växter får inte plockas eller skadas. Gruppen räknar orkidén och tar gärna ett foto. Rutan ligger kvar, för annars blir resultatet inte rättvisande.'),
  V('Tabellen visar snäckor på två stränder. Vilken strand har störst artrikedom?', 'Strand 2',
    [['Strand 1','Där finns flest snäckor. Men vad betyder artrikedom?'],['De är lika','Jämför talen i kolumnen för arter. Är de lika?']],
    ['Vad räknar man när man mäter artrikedom?','En av kolumnerna visar hur många snäckor det är. Vad visar den andra?'],
    'Artrikedom är hur många olika arter som finns. Strand 2 har 9 arter och strand 1 har 3. Att strand 1 har fler snäckor ändrar inte det.',
    TABELL('Snäckor i tio rutor', ['Plats','Snäckor','Arter'], [['Strand 1','90','3'],['Strand 2','40','9']])),
  O('En klass undersöker lavar på trädstammar tillsammans med läraren. Ordna stegen.', ['Räkna ut medelvärdet för varje skogsdunge.','Skriva frågan: I vilken dunge finns flest lavar?','Räkna lavarna i varje ruta och skriva i tabellen.','Bestämma vilka stammar som ska få en ruta.','Dra en slutsats om de två dungarna.'], 'BDCAE',
    ['Vad måste klassen veta innan de kan bestämma hur de ska mäta?','Vad behövs för att kunna räkna ett medelvärde, och vad behövs för en slutsats?'],
    'Först frågan (B), sedan planen för rutorna (D). Efter det räknar man (C), räknar ut medelvärden (A) och drar en slutsats (E).', 'Vad behöver vara klart innan nästa steg går att göra?'),
  V('En klass delar in en åkerkant i 100 numrerade platser. De drar tio lappar med nummer och lägger rutorna där. Vad vinner klassen på att dra lappar?', 'Ingen kan välja de finaste ställena.',
    [['Ingen kan räkna fel i rutorna.','Kan man räkna fel också på en plats som har dragits? Vad är det lappen bestämmer?'],['Alla rutor får lika många växter.','Bestämmer lappen vad som växer på platsen?']],
    ['Vad skulle kunna hända om eleverna själva valde platserna?','Man går gärna dit det blommar mest. Vad gör det med resultatet?'],
    'När platserna slumpas styr ingen urvalet. Annars lägger man gärna rutorna där det finns mycket att se, och då verkar platsen artrikare än den är.'),
  N('Diagrammet visar antalet maskrosor i fyra rutor på en gräsmatta. Hur många fler maskrosor finns det i rutan med flest än i rutan med minst?', 8,
    [[12,'Det är rutan med flest. Hur många finns i rutan med minst?'],[4,'Det är rutan med minst. Vad ska du jämföra den med?'],[2,'Jämför du rutan med flest och rutan med minst?'],[6,'Du har jämfört med ruta 4. Finns det någon ruta med ännu färre?']],
    ['Vilken stapel är längst, och vilken är kortast?','Läs av båda på axeln och dra det mindre talet från det större.'],
    'Flest: 12 i ruta 1. Minst: 4 i ruta 2. 12 − 4 = 8 maskrosor. Skillnaden visar spridningen mellan rutorna.',
    STAPLAR('Maskrosor i fyra rutor', 'antal', 12, 2, [['ruta 1', 12], ['ruta 2', 4], ['ruta 3', 10], ['ruta 4', 6]]))
];
const S2 = [
  N('En klass räknar backsippor i tio slumpade rutor. Varje ruta är 1 m². Medelvärdet är 2,5 backsippor per ruta. Hela backen är 400 m². Ungefär hur många backsippor finns det på backen?', 1000,
    [[160,'Du har delat 400 med 2,5. Hur många rutor på 1 m² får plats på backen?'],[25,'Så många fanns i de tio rutorna. Hur många finns på hela backen?'],[10000,'Medelvärdet gäller redan en ruta. Behöver du använda antalet rutor en gång till?']],
    ['Hur många rutor på 1 m² skulle täcka hela backen?','Tänk att varje kvadratmeter har lika många backsippor som medelvärdet.'],
    '2,5 backsippor per m² · 400 m² = 1 000 backsippor. Det är en uppskattning, för klassen har bara räknat i 10 av 400 kvadratmeter.'),
  N('I fyra rutor på en äng räknar Hiba blåklockor: 0, 7, 0 och 5. Hur många blåklockor är medelvärdet per ruta?', 3,
    [[6,'Du har delat med 2. Hur många rutor har Hiba undersökt?'],[12,'Det är summan. Hur många rutor ska den delas på?'],[4,'Du har delat med 3. Räkna rutorna igen, hur många är de?']],
    ['Hur många rutor har Hiba tittat i?','En ruta utan blommor är också ett resultat.'],
    '(0 + 7 + 0 + 5) : 4 = 12 : 4 = 3 blåklockor per ruta. Rutorna med noll räknas med. Tar man bort dem verkar det finnas fler blåklockor än det gör.'),
  V('En klass vill veta hur växterna förändras från sjökanten, över strandängen och upp till skogen. Läraren är med hela tiden. Hur ska rutorna läggas?', 'Längs en rät linje från sjön till skogen',
    [['Tätt ihop på strandängen, mitt emellan sjön och skogen','Vad får klassen då veta om sjökanten och skogen?'],['På de tre ställen där det blommar mest','Vem styr urvalet då? Visar det hur växterna förändras steg för steg?']],
    ['Vad är det klassen vill se en förändring av?','Fundera på hur man kan få med alla steg, från det blöta till det torra.'],
    'Med rutor på samma avstånd längs en linje ser man hur växterna ändras när marken blir torrare och skuggigare. En sådan linje kallas transekt.'),
  V('En klass inventerar växter på två platser: i en park i april och längs en nedlagd järnväg i juni. De hittar flest arter vid järnvägen. Rutorna är lika stora och lika många. Vilken är den viktigaste felkällan?', 'I april har många växter inte kommit upp.',
    [['I båda fallen användes lika många rutor.','Är det ett problem eller en fördel när man jämför?'],['En park och en järnväg är olika platser.','Det är just platserna klassen vill jämföra. Vad mer är olika?']],
    ['Vad mer än platsen skiljer de två inventeringarna åt?','En felkälla är något som gör resultatet missvisande. Vad borde ha varit lika?'],
    'Klassen jämför två årstider på samma gång som två platser. I april syns bara en del av parkens växter. Platserna borde inventeras under samma tid på året.'),
  V('Tabellen visar antalet daggmaskar i fyra rutor på två platser. Medelvärdet är 6 på båda. För vilken plats säger medelvärdet mest om en vanlig ruta?', 'Odlingen, där rutorna liknar varandra',
    [['Rabatten, där den högsta siffran finns','Hur många rutor i rabatten ligger nära 6?'],['Lika mycket för båda, eftersom medelvärdet är 6','Titta på varje ruta för sig. Hur långt från 6 ligger de?']],
    ['Hur långt från medelvärdet ligger de olika rutorna?','Jämför spridningen, alltså skillnaden mellan högsta och lägsta värdet, på varje plats.'],
    'I odlingen ligger alla rutor mellan 5 och 7, så 6 är typiskt. I rabatten går det från 0 till 14, och ingen ruta ligger riktigt nära 6. När spridningen är stor behövs fler rutor.',
    TABELL('Daggmaskar i fyra rutor', ['Plats','Antal'], [['Odlingen','5, 6, 7, 6'],['Rabatten','0, 14, 1, 9']])),
  V('En klass lägger fem rutor på en äng, en i taget. Tabellen visar hur många nya arter de hittar i varje ruta. Vad talar tabellen för?', 'En sjätte ruta ger troligen få nya arter.',
    [['Ruta 5 innehöll inga växter alls.','Noll nya arter betyder något annat än noll växter. Vad är skillnaden?'],['Klassen har hittat varenda art på ängen.','Kan klassen vara helt säker på det? Hur stor del av ängen har de sett?']],
    ['Hur ändras talen från ruta till ruta?','En art räknas som ny bara första gången. Vilka arter fanns kanske i ruta 5?'],
    'Antalet nya arter minskar för varje ruta. Klassen har troligen hittat de flesta vanliga arterna. Men ovanliga arter kan ha missats, så de kan inte säga att de har hittat alla.',
    TABELL('Nya arter', ['Ruta','Nya arter'], [['1','8'],['2','4'],['3','2'],['4','1'],['5','0']])),
  N('Mossa är inte så praktisk att räkna styck för styck. Då mäter man i stället hur stor del av rutan den täcker. Figuren visar en ruta där delar med mossa är märkta m. Hur många procent av rutan täcks av mossa?', 35,
    [[7,'Så många delar har mossa. Hur många delar har hela rutan?'],[65,'Det är delen utan mossa. Vad frågar uppgiften efter?'],[13,'Så många delar saknar mossa. Hur stor andel har mossa?'],[20,'Så många delar har rutan. Hur stor andel av dem har mossa?']],
    ['Hur många delar är hela rutan indelad i?','Dela antalet delar med mossa med alla delar. Gör sedan om till procent.'],
    'Rutan har 4 · 5 = 20 delar. 7 av dem har mossa. 7 : 20 = 0,35 = 35 %.', MOSSA),
  V('En klass har en eftermiddag, tio rutor på 1 m² och en äng nära skolan. Vilken fråga kan de undersöka?', 'Växer det mer klöver i kanten än i mitten?',
    [['Är klöver vackrare än smörblommor?','Går det att räkna eller mäta vad som är vackrast?'],['Hur många rådjur finns det i kommunen?','Kan man räkna rådjur i rutor på 1 m²? Hur stort är området?']],
    ['Vilken fråga går att besvara genom att räkna i rutor?','Pröva varje fråga: Går det att mäta? Är platsen och tiden rimlig?'],
    'Klöver står stilla och går att räkna i rutor, och klassen hinner jämföra kanten och mitten. Vad som är vackrast går inte att mäta, och rådjur räknas på andra sätt.'),
  V('En klass lägger åtta rutor i en hage med betande får och åtta i en hage utan djur. Medelvärdet är 14 arter i den betade hagen och 8 i den andra. Den betade hagen har också torrare jord. Vad kan klassen säga säkert?', 'Den betade hagen hade fler arter i rutorna.',
    [['Fåren är orsaken till att det finns fler arter.','Vad mer än fåren skiljer hagarna åt?'],['Hagar med betande djur har alltid fler arter.','Hur många betade hagar har klassen undersökt?']],
    ['Vad har klassen räknat, och vad har de gissat?','Skilj på det som resultatet visar och på förklaringen till det.'],
    'Klassen har räknat fler arter i den betade hagens rutor. Det kan bero på fåren, men också på den torra jorden. Och två hagar räcker inte för att säga något om alla hagar.')
];
const S3 = [
  V('En klass undersöker arter i tre rutor vid ett dike och tre rutor vid en skogsväg som är stängd för bilar. Vad kan klassen säga om skillnaden?', 'Den är för liten för en säker slutsats.',
    [['Skogsvägen har säkert fler arter, för 8 är mer än 7.','Hur mycket skiljer sig rutorna på samma plats? Jämför med skillnaden mellan platserna.'],['Platserna har precis lika många arter.','Visar några få rutor exakt hur det är på hela platsen?']],
    ['Vilket är störst: skillnaden mellan platserna eller mellan rutorna på samma plats?','Räkna ut högsta minus lägsta värdet för varje plats och jämför med skillnaden mellan medelvärdena.'],
    'Medelvärdena skiljer sig bara med 1. Rutorna på samma plats skiljer sig med 4. Tre andra rutor hade kunnat ge motsatt resultat. Klassen behöver fler rutor.',
    TABELL('Arter i varje ruta', ['Plats','Rutor','Medel'], [['Diket','5, 9, 7','7'],['Vägen','8, 6, 10','8']])),
  N('En äng är 600 m². 200 m² är fuktig och resten är torr. En klass slumpar rutor på 1 m² i båda delarna. Medelvärdet är 3 smörblommor per ruta i den fuktiga delen och 0,5 i den torra. Ungefär hur många smörblommor finns det på hela ängen?', 800,
    [[1050,'Så blir det om delarna är lika stora. Hur stor är varje del?'],[2100,'Då har varje kvadratmeter fått båda medelvärdena. Vilket medelvärde hör till vilken del?'],[600,'Så många finns i den ena delen. Hur många finns i den andra?']],
    ['Hur många kvadratmeter är den torra delen?','Räkna varje del för sig, med sitt eget medelvärde.'],
    'Fuktig del: 3 · 200 = 600. Torr del: 600 − 200 = 400 m² och 0,5 · 400 = 200. Sammanlagt 600 + 200 = 800 smörblommor. Delarna är olika stora, så det går inte att använda ett vanligt medelvärde av 3 och 0,5.'),
  N('Vid en stenmur letade en grupp i 4 rutor och hittade 36 gråsuggor. I ett buskage letade en annan grupp i 10 lika stora rutor och hittade 60 gråsuggor. Hur många fler gråsuggor per ruta fanns det vid muren än i buskaget?', 3,
    [[24,'Du har jämfört summorna. Letade grupperna i lika många rutor?'],[9,'Så många var det per ruta vid muren. Hur många var det per ruta i buskaget?'],[6,'Så många var det per ruta i buskaget. Vad ska du jämföra med?']],
    ['Är det rättvist att jämföra 36 och 60?','Räkna ut medelvärdet per ruta för varje plats först.'],
    'Muren: 36 : 4 = 9 per ruta. Buskaget: 60 : 10 = 6 per ruta. 9 − 6 = 3 fler per ruta vid muren, fast det sammanlagda antalet var störst i buskaget. När antalet rutor är olika måste man jämföra per ruta.'),
  V('Tre grupper planerar att undersöka hur många växter det brukar finnas per ruta på en stor äng. Alla rutor är lika stora. I plan 1 väljer gruppen ställen där det blommar. Vilken plan ger det säkraste resultatet?', 'Plan 2',
    [['Plan 1','Den har flest rutor. Men vad händer när man väljer var de ska ligga?'],['Plan 3','Platserna är slumpade. Men räcker antalet om rutorna är olika?']],
    ['Vilka två saker skiljer planerna åt?','En bra plan behöver både tillräckligt många rutor och ett urval som ingen styr.'],
    'Plan 2 har många rutor och slumpad placering. Plan 1 har fler rutor men visar bara de rikaste ställena. Många rutor hjälper inte om urvalet är skevt. Plan 3 har för få rutor.',
    TABELL('Tre planer', ['Plan','Rutor','Plats'], [['Plan 1','20','valda'],['Plan 2','12','slumpade'],['Plan 3','2','slumpade']])),
  V('En klass har lagt tolv slumpade rutor på en äng. Tabellen visar två arter. Vad säger den om smörblommorna?', 'De växer samlade på en liten yta.',
    [['De är färre än klöverplantorna på ängen.','Jämför kolumnen med antalet plantor. Skiljer den?'],['De växer jämnt över hela ängen.','I hur många av de tolv rutorna fanns de?']],
    ['Vad är lika för de två arterna, och vad är olika?','Jämför antalet plantor med antalet rutor där arten fanns.'],
    'Båda arterna har 22 plantor, men klövern finns i 11 rutor och smörblommorna i bara 1. Smörblommorna växer alltså tätt på ett ställe. Hade den rutan hamnat någon annanstans hade de inte kommit med alls.',
    TABELL('Två arter i tolv rutor', ['Art','Plantor','I rutor'], [['Klöver','22','11'],['Smörblomma','22','1']])),
  V('En grupp lägger sex rutor på 1 m² på en äng som är 2 000 m². De hittar ingen gullviva och skriver: ”Det finns inga gullvivor på ängen.” Vad är problemet med slutsatsen?', 'Rutorna täcker bara en liten del av ängen.',
    [['Noll gullvivor kan aldrig räknas som ett resultat.','Berättar noll något om de rutor som gruppen har sett?'],['Gruppen har glömt att räkna ut ett medelvärde.','Medelvärdet blir också noll. Vad är det gruppen inte vet?']],
    ['Hur många kvadratmeter av ängen har gruppen sett?','Jämför med hela ängens yta. Vad vet man om resten?'],
    'Gruppen har sett 6 av 2 000 m², alltså mindre än en halv procent. De kan skriva: ”Vi hittade inga gullvivor i våra rutor.” Arten kan ändå finnas på ängen, till exempel om den är ovanlig.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Vad händer med resultatet om en enda ruta är ovanlig och man har få rutor?'],[3,'Måste man vara helt säker för att en slutsats ska vara användbar?'],[4,'Hur gör man om man vill följa en förändring från en plats till en annan?']],
    ['Vilken mening blandar ihop hur många det finns med hur många sorter det finns?','Tänk dig en gräsmatta med tusentals grässtrån av samma art.'],
    'Mening 2 stämmer inte. En plats kan ha väldigt många plantor av bara en eller två arter. Antal individer och artrikedom är olika saker.',
    { ...RADER('Fler slumpade rutor gör ofta slutsatsen säkrare.','Platsen med flest plantor har alltid störst artrikedom.','En slutsats kan vara rimlig fast den inte är helt säker.','Rutor kan läggas längs en linje när miljön ändras.'), instr:'Skriv meningens nummer.' }),
  V('En skola räknar växtarter i samma rutor på en äng i juni varje år. Medelvärdena var 11 arter år 1, 12 arter år 2 och 7 arter år 3. Våren år 3 var mycket torr. Någon vill skriva: ”Ängen håller på att förlora sina arter.” Vad bör skolan göra först?', 'Räkna likadant även kommande år',
    [['Ta bort år 3, eftersom talet inte passar in','Är talet fel för att det skiljer sig? Vad kan det berätta?'],['Flytta rutorna dit det finns fler arter','Vad händer med jämförelsen om man byter plats?']],
    ['Räcker ett enda avvikande år för att visa en förändring som håller i sig?','Vad var ovanligt år 3? Hur kan man ta reda på om det var orsaken?'],
    'Minskningen kan bero på torkan och vara tillfällig. Om man räknar på samma sätt i flera år ser man om arterna kommer tillbaka. Man stryker inte ett resultat bara för att det är oväntat.'),
  V('Två klasser har jämfört mossa på nordsidan och sydsidan av tio träd var. I båda klasserna var medelvärdet högre på nordsidan. I klass 1 hade alla tio träden mest mossa på nordsidan. I klass 2 hade sex träd det, men två av dem hade väldigt mycket. Varför är slutsatsen säkrare i klass 1?', 'Alla träden visar samma mönster.',
    [['Klassen har undersökt fler träd.','Hur många träd hade varje klass?'],['Medelvärdet är högst på nordsidan.','Det gäller för båda klasserna. Vad är det som skiljer dem åt?']],
    ['Vad är lika för klasserna, och vad är olika?','Ett par ovanliga träd kan dra upp ett medelvärde. I vilken klass kan det ha hänt?'],
    'I klass 1 pekar varje träd åt samma håll. I klass 2 kan två ovanliga träd ha dragit upp medelvärdet, och fyra träd visar något annat. Därför räcker det inte att bara titta på medelvärdet.')
];

const FS = 'biologi-ak8-faltstudie';
omrade({ arskurs:'8', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:FS, spar:1, uppgift:S1[0] },
    { del:FS, spar:1, uppgift:S1[1] },
    { del:FS, spar:2, uppgift:S2[3] },
    { del:FS, spar:2, uppgift:S2[4] },
    { del:FS, spar:3, uppgift:S3[4] },
    { del:FS, spar:3, uppgift:S3[5] }
  ],
  delar:{
    'biologi-ak8-faltstudie':{
      titel:'Fältstudie',
      forklaring:[
        'En [[fältstudie]] är en undersökning ute i naturen. Man kan sällan räkna allt. Därför lägger man [[rutor|ruta]] och [[inventerar|inventera]] det som finns i dem. Rutorna är ett [[urval]] som ska visa hur det ser ut på hela platsen.',
        'Ska två platser jämföras måste rutorna vara lika stora. Man räknar på samma sätt och under samma tid på året. Rutornas platser bestäms bäst av [[slumpen|slumpa]], så att ingen väljer ställen där det finns mycket att se. Har man olika många rutor jämför man [[medelvärdet|medelvärde]] per ruta.',
        'Titta också på [[spridningen|spridning]]. Skiljer sig rutorna på samma plats mycket behövs fler rutor. [[Artrikedom]] är hur många arter som finns, inte hur många individer. En bra slutsats säger vad resultatet visar, hur säkert det är och vilka [[felkällor|felkälla]] som finns.',
        'Fältstudien gör klassen tillsammans med läraren. [[Allemansrätten|allemansrätt]] låter oss vara i naturen, men vi ska inte störa och inte förstöra. Låt växter och djur vara kvar. [[Fridlysta|fridlyst]] arter får inte plockas eller skadas. Ät inget av det ni hittar.'
      ],
      exempel:{ titel:'Exempel: Gullvivor i en hage', steg:[
        'Fråga: Ungefär hur många gullvivor finns i hagen? Den är 200 m².',
        'Urval: Klassen slumpar fyra platser och lägger en ruta på 1 m² på varje.',
        'Resultat: 3, 5, 0 och 4 gullvivor. Medelvärdet är (3 + 5 + 0 + 4) : 4 = 3 per ruta.',
        'Uppskattning: 3 · 200 = 600 gullvivor.',
        'Hur säkert är det? Ganska osäkert, för rutorna är få och varierar från 0 till 5. Fler rutor hade gett ett säkrare svar.'
      ] },
      ord:{
        'fältstudie':'En undersökning ute i naturen.',
        'ruta':'En yta med bestämd storlek som man undersöker.',
        'inventera':'Gå igenom en plats och skriva upp vad som finns där.',
        'urval':'Den del man undersöker för att få veta något om det hela.',
        'slumpa':'Låta slumpen avgöra, till exempel genom att dra en lapp.',
        'medelvärde':'Summan av alla värden delad med hur många de är.',
        'spridning':'Hur mycket värdena skiljer sig åt, till exempel mellan högsta och lägsta.',
        'artrikedom':'Hur många olika arter som finns på en plats.',
        'individ':'En enda planta eller ett enda djur.',
        'felkälla':'Något som kan göra resultatet missvisande.',
        'transekt':'En linje genom naturen där man undersöker rutor på bestämda avstånd.',
        'allemansrätt':'Rätten att vara i naturen, även på mark som någon annan äger, om man inte stör eller förstör.',
        'fridlyst':'Skyddad enligt lag. Fridlysta växter och djur får inte plockas, fångas eller skadas.',
        'lav':'En svamp och en alg som lever tillsammans, ofta på sten eller bark.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'I en park finns en solig slänt och en skuggig slänt. En klass vill veta var det finns flest växtarter. Skriv en plan för fältstudien och förklara varför varje val gör resultatet säkrare. Skriv 6–8 meningar.',
        checklista:['Jag skriver hur många rutor det ska vara och hur stora de är.','Jag förklarar hur rutornas platser ska bestämmas och varför.','Jag skriver minst en sak som ska vara lika på båda platserna.','Jag har skrivit 6–8 meningar.'],
        exempel:'Klassen lägger åtta rutor på varje slänt. Rutorna …',
        modell:{
          1:'Klassen lägger åtta rutor på varje slänt. Alla rutor är 1 m². Platserna slumpas med lappar. Då väljer ingen de finaste ställena. Klassen räknar på båda slänterna samma dag. Sedan räknar de ut medelvärdet för varje slänt. Till sist jämför de medelvärdena.',
          2:'Klassen undersöker båda slänterna i början av juni, när många växter har kommit upp. De lägger tio rutor på varje slänt, och varje ruta är 1 m². Rutorna måste vara lika stora, för i en större ruta får fler arter plats. Platserna bestäms med slumptal, så att ingen väljer ställen där det blommar mycket. I varje ruta räknar klassen hur många arter som finns och skriver i en tabell. Sedan jämför de medelvärdena. Om rutorna på samma slänt skiljer sig mycket lägger de fler rutor.',
          3:'Klassen lägger tolv rutor på 1 m² på varje slänt, eftersom få rutor kan ge ett resultat som beror på slumpen. Varje slänt delas in i numrerade platser, och klassen drar lappar för att bestämma var rutorna ska ligga. Då påverkas urvalet inte av vad eleverna tycker är intressant. Båda slänterna undersöks samma vecka och av samma grupper, så att årstiden och sättet att räkna är lika. Klassen räknar ut medelvärdet och tittar på spridningen mellan rutorna. Är skillnaden mellan slänterna mindre än skillnaden mellan rutorna är slutsatsen osäker. Även ett tydligt resultat visar bara var arterna är flest, inte att solen är orsaken. Jorden kan också vara olika, och därför mäter klassen hur fuktig den är.'
        }
      }
    }
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
