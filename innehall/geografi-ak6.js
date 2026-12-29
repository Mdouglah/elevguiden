/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 6: Geografiska förhållanden, mönster och processer. Invånare: Eurostat 1 januari 2025, avrundat. Klimat: normalvärden 1991–2020 (AEMET, Ungerns vädertjänst), avrundat. Personerna är påhittade. */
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

/* Tvärsnitt från väster till öster: hav, A vid kusten, B högt på berget, C på slätten bakom. */
const SNITT = (() => { const P = (x, y, t, dx = 0, dy = -10) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/><text x="${x + dx}" y="${y + dy}" text-anchor="middle">${t}</text>`;
  return { figure:`<svg viewBox="0 0 300 165" role="img" aria-label="Skiss av ett landskap från väster till öster, ritad för övningen. Längst i väster ligger havet. A ligger lågt vid kusten. B ligger högt uppe på ett berg. C ligger lågt på en slätt öster om berget."><path d="M60 120L88 112L120 105L165 38L208 105L300 108L300 138L60 138Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><path d="M2 122q7 -6 14 0t14 0t14 0t14 0M2 132q7 -6 14 0t14 0t14 0t14 0" fill="none" stroke="currentColor" stroke-width="1.5"/>${P(88, 112, 'A')}${P(165, 38, 'B')}${P(255, 107, 'C')}<text x="28" y="108" text-anchor="middle">hav</text><text x="2" y="158">väster</text><text x="298" y="158" text-anchor="end">öster</text></svg>` }; })();
const BREV = TEXT('Två meddelanden (skrivna för övningen)',
  'Hej Dénes! Här i Málaga har vi haft tio grader och regn hela veckan. I januari är det grönt på kullarna. På sommaren är det tvärtom. Då kommer det nästan inget regn på flera månader, och gräset blir gult. Vid lunchtid är det så hett att vi stannar inne. Hur har du det i Debrecen? /Paula',
  'Hej Paula! Här ligger det is på dammen, och jag behöver tjocka vantar. Det är långt till havet från vår slätt. Du kanske tror att det alltid är kallt här, men så är det inte. I juli badar vi utomhus nästan varje dag. Då kommer det också regn, ofta som korta åskskurar. Det är bra för majsen på åkrarna. Vill du se en bild på isen? /Dénes');

const S1 = [
  V('Ett tåg går från Wien till Budapest. Från vilket land till vilket land går det? Använd tabellen.', 'Från Österrike till Ungern',
    [['Från Ungern till Österrike','Rätt länder. Men i vilken stad börjar resan?'],['Från Österrike till Kroatien','Starten stämmer. Vilket land har Budapest som huvudstad?']],
    ['Vilken stad startar tåget i?','Leta upp varje stad i kolumnen för huvudstäder. Läs sedan landet på samma rad.'],
    'Wien är huvudstad i Österrike. Budapest är huvudstad i Ungern. Tåget går alltså från Österrike till Ungern.',
    TABELL('Fyra länder i Europa', ['Land','Huvudstad'], [['Kroatien','Zagreb'],['Portugal','Lissabon'],['Ungern','Budapest'],['Österrike','Wien']])),
  V('I en stad är somrarna heta och torra. Vintrarna är milda, och då kommer det mesta av regnet. Vilket klimat har staden?', 'Medelhavsklimat',
    [['Inlandsklimat','Hur är vintern långt från havet? Passar det med texten?'],['Havsklimat','I ett havsklimat regnar det året runt. Hur är sommaren i den här staden?']],
    ['Vilken årstid är torr i staden?','Tänk på var i Europa det finns stränder och heta, soliga somrar.'],
    'Heta, torra somrar och milda, regniga vintrar är typiskt för medelhavsklimat.'),
  N('År 2025 bodde ungefär 18 miljoner människor i Nederländerna och ungefär 6 miljoner i Bulgarien. Hur många miljoner fler bodde i Nederländerna?', 12,
    [[24,'Så många bor det i båda länderna ihop. Vad räknar man ut när man frågar hur många fler?'],[3,'Du har delat talen. Vad räknar man ut när man frågar hur många fler?']],
    ['Vill du veta summan eller skillnaden?','Börja på 6 miljoner. Hur långt är det upp till 18 miljoner?'],
    'Skillnaden är 18 − 6 = 12 miljoner.'),
  V('EU är ett samarbete mellan 27 länder. Norge ligger i Europa men är inte med i EU. Vad visar det?', 'Europa och EU är inte samma sak.',
    [['Norge ligger egentligen inte i Europa.','Läs den andra meningen igen. Var ligger Norge?'],['Alla länder i Europa är med i EU.','Är Norge med? Vad betyder det för ordet alla?']],
    ['Är EU en plats eller ett samarbete?','Europa är en världsdel, alltså en stor del av jorden. Måste alla länder där vara med i EU?'],
    'Europa är en världsdel. EU är ett samarbete som en del länder i Europa har valt. Norge, Island och Schweiz är till exempel inte med.'),
  T('I Irland bor ungefär 5,4 miljoner människor. Vad heter alla människor i ett land tillsammans? Ordet börjar på bokstaven b.', 'befolkning', ['befolkningen','landets befolkning','en befolkning','befolkningar'],
    [['boende','Det ordet används ofta om människor i ett hus. Vilket ord finns inne i ordet, som betyder alla människor i ett land?'],['bybor','De bor i en by. Vad heter alla i hela landet?']],
    ['Vilket ord har med folk att göra?','Mitt i ordet finns ordet folk.'],
    'Alla människor som bor i ett land är landets befolkning. Var och en av dem är en invånare.', 'Ordet handlar om alla i landet på en gång. Vilket ord med folk i mitten passar?'),
  V('Bilden visar tre platser. De ligger lika långt norrut. Var är det troligen kallast på vintern?', 'Vid B, högt uppe på berget',
    [['Vid A, nära vattnet i väster','Vad gör havet med luften på vintern: värmer eller kyler?'],['Vid C, på slätten i öster','Där kan det bli kallt. Men vad händer med temperaturen när man kommer högre upp?']],
    ['Vad händer med luften ju högre upp man kommer?','Tänk på var i Europa det finns snö även på sommaren.'],
    'Det blir kallare ju högre upp man kommer. Därför är det oftast kallast vid B.', SNITT),
  O('Siffrorna gäller år 2025. Ordna länderna efter antal invånare. Börja med det land som har flest.', ['Kroatien, 3,9 miljoner','Nederländerna, 18,0 miljoner','Irland, 5,4 miljoner','Ungern, 9,5 miljoner'], 'BDCA',
    ['Vilket tal är störst?','Titta på talet före kommatecknet först. Det räcker för att ordna alla fyra.'],
    'Nederländerna (B) har flest, sedan Ungern (D), Irland (C) och Kroatien (A).', 'Ska listan börja med det största eller det minsta talet?'),
  V('Debrecen ligger långt från havet. Vad i tabellen visar det tydligast?', 'Det är stor skillnad mellan vinter och sommar.',
    [['Det är mycket varmare där än i Bilbao i juli.','Jämför talen för juli. Hur mycket skiljer det?'],['Det är nästan lika varmt i januari som i juli.','Läs raden för Debrecen. Är talen nästan lika?']],
    ['Vad gör havet med vintern i en stad?','Räkna ut skillnaden mellan januari och juli för varje stad.'],
    'I Debrecen skiljer det 23 grader, i Bilbao bara 11. Havet gör skillnaden mindre.',
    TABELL('Ungefärlig medeltemperatur 1991–2020, i grader', ['Stad','Januari','Juli'], [['Bilbao, Spanien','10','21'],['Debrecen, Ungern','−1','22']])),
  V('Olivträd klarar långa, torra somrar. De tål inte sträng kyla. Var i Europa odlas de mest?', 'I söder, i länderna vid Medelhavet',
    [['I öster, på de stora slätterna','Hur kalla är vintrarna långt från havet?'],['I väster, på öarna i Atlanten','Där är vintern mild. Men är somrarna torra och heta?']],
    ['Var är somrarna torra och vintrarna milda?','Vilket av klimaten i Europa passar med det trädet klarar?'],
    'Vid Medelhavet är somrarna torra och vintrarna milda. Spanien, Italien och Grekland odlar mycket oliver.')
];
const S2 = [
  V('Två byar ligger lika långt norrut och lika långt från havet. Ändå ligger snön kvar mycket längre i den ena byn. Vad är den troligaste förklaringen?', 'Den byn ligger högre upp bland bergen.',
    [['Den byn ligger i ett annat land.','Vet vädret var gränsen går? Vad i naturen kan skilja byarna åt?'],['Den byn har färre invånare.','Påverkar antalet invånare hur kallt det är? Vad i naturen kan skilja byarna åt?']],
    ['Vilka tre saker påverkar klimatet på en plats?','Läget norr–söder är lika. Avståndet till havet är lika. Vad finns kvar?'],
    'Klimatet påverkas av hur långt norrut platsen ligger, hur nära havet den är och hur högt den ligger. De två första är lika här. Då är det höjden som skiljer.'),
  V('Jämför länderna i tabellen. Var bor människor tätast, och varför?', 'I Portugal, för där delar fler på en mindre yta.',
    [['I Bulgarien, för där delar färre på en större yta.','Om färre delar på mer plats, blir det då trängre eller glesare?'],['Lika tätt, för länderna är nästan lika stora.','Ytan är ganska lika. Men titta på antalet invånare. Är det lika?']],
    ['Vad behöver man jämföra: bara invånare eller också yta?','Tänk dig att landet är ett rum. I vilket rum är det flest människor på minst golv?'],
    'Portugal har fler invånare och mindre yta än Bulgarien. Då bor människor tätare där. Det kallas att befolkningstätheten är högre.',
    TABELL('Två länder år 2025, avrundat', ['Land','Invånare','Yta'], [['Bulgarien','6,4 miljoner','111 000 km²'],['Portugal','10,7 miljoner','92 000 km²']])),
  N('I Österrike bor det i genomsnitt ungefär 110 människor på varje kvadratkilometer. Hur många människor blir det på 5 sådana kvadratkilometer?', 550,
    [[115,'Du har lagt ihop talen. Hur många finns på varje kvadratkilometer? Hur många kvadratkilometer är det?'],[22,'Du har delat. Blir det fler eller färre människor på en större yta?'],[500,'Glömde du en del? Hur mycket är 5 · 10?']],
    ['Hur många människor finns på 2 kvadratkilometer?','Räkna 5 · 100 först. Räkna sedan 5 · 10.'],
    'På varje kvadratkilometer bor ungefär 110. 5 · 110 = 550 människor.'),
  V('Floden Donau rinner genom tio länder. En fabrik nära flodens början släpper ut smutsigt vatten. Varför räcker det inte att bara det landet bryr sig?', 'Vattnet för smutsen vidare till andra länder.',
    [['Fabriken säljer sina varor i andra länder.','Det kan stämma, men frågan gäller vattnet. Vart rinner det?'],['Floden byter namn när den når en gräns.','Namnet kan vara olika på olika språk. Men vad händer med smutsen?']],
    ['Vart tar vattnet vägen efter fabriken?','Tänk på ett land som ligger längre ner längs samma flod.'],
    'Vattnet stannar inte vid gränsen. Smutsen kan nå många länder. Därför samarbetar länderna längs Donau om vattnet.'),
  V('Läs meddelandena. Vad visar tydligast att Dénes bor i ett inlandsklimat?', 'Is på vintern och bad utomhus på sommaren',
    [['Korta åskskurar som är bra för majsen','Regn på sommaren finns i fler klimat. Vad är typiskt för temperaturen långt från havet?'],['Regn och tio grader hela januari','Vem skriver om det? Var bor den personen?']],
    ['Vad är typiskt för somrar och vintrar långt från havet?','Leta efter två saker i det andra meddelandet: en om vintern och en om sommaren.'],
    'I ett inlandsklimat är det stor skillnad mellan vinter och sommar. Hos Dénes ligger isen på dammen i januari, men i juli kan man bada ute.', BREV),
  O('Öst och väst räknas i grader från en linje genom London. Ett tal med ”väst” ligger väster om linjen. Ordna städerna från väster till öster.', ['Bryssel, 4 grader öst','Bukarest, 26 grader öst','Lissabon, 9 grader väst','Wien, 16 grader öst'], 'CADB',
    ['Vilken stad ligger på andra sidan linjen än de andra tre?','Börja med den. Sedan betyder ett större tal att staden ligger längre österut.'],
    'Lissabon (C) ligger väster om linjen. Sedan kommer Bryssel (A), Wien (D) och längst i öster Bukarest (B).', 'Betyder ”väst” att staden ska stå före eller efter de andra?'),
  V('EU har 27 länder men bara 24 officiella språk, alltså språk som används i EU:s lagar. Vilken förklaring passar bäst?', 'En del språk används i flera länder.',
    [['Tre av länderna saknar ett eget språk.','I alla länder talar man något språk. Kan två länder ha samma?'],['Alla i de små länderna talar engelska.','Små länder har också egna språk, till exempel Estland. Vad kan två länder dela på?']],
    ['Vilket språk talar man i Österrike?','Jämför med Tyskland. Räknas språket en eller två gånger?'],
    'Tyska används till exempel både i Tyskland och i Österrike. Det räknas ändå bara en gång. Därför blir språken färre än länderna.'),
  V('En ö i Medelhavet får många gäster i juli och augusti. Varför kan det bli ont om vatten just då?', 'Många behöver vatten när det regnar som minst.',
    [['Vattnet i havet minskar när många badar.','Badarna tar inte vattnet. Vilket vatten är det man dricker?'],['Regnet blir saltare när det är mycket varmt.','Regn är inte salt. Hur mycket regnar det på sommaren vid Medelhavet?']],
    ['Hur är sommaren i ett medelhavsklimat?','Tänk på två saker samtidigt: hur mycket vatten som kommer och hur mycket som går åt.'],
    'I medelhavsklimat är sommaren torr. Samtidigt behöver gästerna vatten till dusch, mat och tvätt. Då kan det bli brist.'),
  V('Hamburg, Rotterdam och Antwerpen är stora hamnstäder. Alla ligger vid en stor flod, inte långt från havet. Varför växte städerna just där?', 'Varor kunde fraktas både på floden och på havet.',
    [['Marken var för blöt för att odla på.','Skulle det få fler människor att flytta dit? Vad kan ett läge vid två vattenvägar ge?'],['Flodvattnet gjorde vintrarna nästan lika varma som somrarna.','Så mycket ändrar inte en flod. Vad använde man floder till innan det fanns lastbilar?']],
    ['Hur flyttade man tunga saker förr?','Tänk på en båt med säd som kommer på floden. Vart kan säden åka sedan?'],
    'På floden kom varor från städer inne i landet. På havet gick skepp till andra länder. Där de två möttes blev det handel och arbete.')
];
const S3 = [
  V('Selma säger: ”Rumänien och Nederländerna har nästan lika många invånare. Alltså bor man lika trångt.” Vad har Selma glömt att jämföra?', 'Hur stor yta varje land har',
    [['Hur många städer varje land har','Städerna säger något. Men vad behövs för att räkna ut hur tätt hela landet bor?'],['Hur många som flyttar in varje år','Det ändrar antalet lite. Men vad mer än antal behövs för att veta hur trångt det är?']],
    ['Vad mer än antalet människor avgör om det är trångt?','Tänk dig 30 elever i ett klassrum och 30 elever på en fotbollsplan.'],
    'Rumänien är ungefär 238 000 km² och Nederländerna ungefär 42 000 km². Invånarna i Nederländerna delar alltså på en mycket mindre yta.',
    TABELL('Invånare år 2025', ['Land','Invånare'], [['Nederländerna','18,0 miljoner'],['Rumänien','19,0 miljoner']])),
  V('Tabellen visar tre städer i Europa. Ebba söker en plats med mild vinter, där det också regnar på sommaren. Vilken stad passar?', 'Stad C',
    [['Stad A','Vintern är mild där. Men hur mycket regnar det i juli?'],['Stad B','Regn i juli finns där. Men hur är januari?']],
    ['Vilka två krav har Ebba?','Pröva ett krav i taget. Stryk den stad som inte klarar det.'],
    'Stad A har nästan inget regn i juli. Stad B har kall vinter. Stad C klarar båda kraven. Den har ett havsklimat.',
    TABELL('Tre städer, medelvärden 1991–2020', ['Stad','Januari','Juli','Regn i juli'], [['A','13 °C','26 °C','0 mm'],['B','−1 °C','22 °C','68 mm'],['C','10 °C','21 °C','52 mm']])),
  N('Ett land har 6 miljoner invånare och är 120 000 km² stort (skrivet för övningen). Hur många invånare per km² blir det i genomsnitt?', 50,
    [[20,'Du har delat ytan med 6. Vad ska delas på vad när du vill veta människor per yta?'],[5,'Räkna nollorna en gång till. Hur många tusen är 6 miljoner?'],[500,'Räkna nollorna en gång till. Hur många tusen är 6 miljoner?'],[720,'Du har räknat gånger. Människorna ska delas ut på ytan. Vilket räknesätt passar då?']],
    ['Vad ska delas ut på vad: ytan på människorna eller människorna på ytan?','6 miljoner är 6 000 tusen. Ytan är 120 tusen km².'],
    '6 000 000 / 120 000 = 50. I genomsnitt bor det 50 människor på varje kvadratkilometer.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Tänk på EU som ett samarbete. Måste alla länder i Europa vara med?'],['Mening 2','Tänk på ett land med både kust och höga berg. Är klimatet lika överallt?'],['Mening 4','Tänk på tyskan. I hur många länder talas den?']],
    ['I vilken mening finns ordet alltid?','Leta efter ett exempel som går emot meningen. Det räcker med ett enda.'],
    'Mening 3 är fel. Nederländerna är till exempel mycket mindre än Bulgarien men har ungefär tre gånger så många invånare.',
    RADER('Schweiz ligger i Europa men är inte med i EU.','Ett och samma land kan ha flera klimat.','Ett litet land har alltid färre invånare än ett stort land.','Två länder kan ha samma officiella språk.')),
  O('Ordna länderna efter hur tätt människor bor. Börja med det land där de bor tätast.', ['Estland: 1,4 miljoner på 45 000 km²','Bulgarien: 6,4 miljoner på 111 000 km²','Nederländerna: 18,0 miljoner på 42 000 km²','Ungern: 9,5 miljoner på 93 000 km²'], 'CDBA',
    ['Vilket land har många invånare men liten yta?','Jämför två länder i taget. Estland och Nederländerna är nästan lika stora. Bulgarien är större än Ungern.'],
    'Nederländerna (C) har flest invånare på minst yta. Ungern (D) har fler invånare än Bulgarien (B) och är mindre. I Estland (A) bor bara ungefär 30 per km². Ordningen är C, D, B, A.', 'Räcker det att titta på antalet invånare? Vad händer om ytan är stor?'),
  V('Klassen vill undersöka hur havet påverkar vintern i Europa. Vilka två städer ska de jämföra?', 'En kuststad och en inlandsstad som ligger lika långt norrut',
    [['En kuststad i norr och en inlandsstad långt nere i söder','Då skiljer sig två saker på en gång. Hur vet man vilken som påverkar?'],['Två kuststäder som ligger olika långt norrut i Europa','Vad är det som skiljer dem åt? Är det havet?']],
    ['Vad är det enda som ska skilja sig mellan städerna?','Pröva varje par. Skriv upp allt som är olika.'],
    'Bara avståndet till havet ska vara olika. Då vet man att skillnaden troligen beror på havet. De bör också ligga lika högt.'),
  V('Österrike har i genomsnitt ungefär 110 invånare per km². I huvudstaden Wien bor flera tusen på varje km². Högt uppe i Alperna bor nästan ingen. Vad säger talet 110?', 'Hur det skulle vara om alla bodde jämnt utspridda',
    [['Hur det är på de flesta platser i landet','Stämmer det i Wien? Stämmer det uppe i Alperna?'],['Hur många som får plats på en km² mark','I Wien bor det flera tusen på samma yta. Vad gör man när man räknar ett genomsnitt?']],
    ['Finns det någon plats i texten där just 110 stämmer?','Tänk på hur man räknar: alla invånare delas på hela ytan.'],
    'Ett genomsnitt delar ut alla lika. Då syns inte att en del platser är mycket tätare och andra nästan tomma.'),
  V('I den här delen av Europa blåser vinden oftast från havet. C får mycket mindre regn än A. Vad är den bästa förklaringen?', 'Det mesta regnet faller innan luften har kommit över berget.',
    [['Det mesta regnet rinner uppför berget och samlas sedan vid B.','Åt vilket håll rinner vatten i en backe? Vad händer med luften när den måste stiga?'],['Det mesta regnet blir kvar i havet eftersom C ligger så lågt.','A ligger också lågt men får regn. Vad finns mellan A och C?']],
    ['Vad måste luften passera på vägen från havet till C?','När luft stiger blir den kallare. Då blir fukten i luften till regn. Var stiger luften?'],
    'Den fuktiga luften från havet stiger när den möter berget. Då blir den kall och regnar av sig på västra sidan. När luften når C är den torr.', SNITT),
  V('En rubrik lyder: ”450 miljoner människor bor i Europa.” Talet kommer från en tabell över EU:s medlemsländer 2025. Vad är problemet?', 'Länder i Europa som inte är med i EU saknas.',
    [['Tabellen räknar bara de största länderna i EU.','Tabellen gäller alla medlemsländer. Vilka länder i Europa är inte medlemmar?'],['Talet kan inte stämma eftersom ingen kan räkna alla.','Statistiker räknar med hjälp av register. Men vilka länder har de räknat här?']],
    ['Är Europa och EU samma sak?','Tänk på Norge, Schweiz och Storbritannien. Finns de med i tabellen?'],
    'Talet gäller EU. Många länder i Europa är inte med i EU, till exempel Norge, Schweiz och Storbritannien. Hela Europa har alltså fler invånare än 450 miljoner.')
];

/* ---------- Klimatzoner i världen (geografi-ak6-klimatzoner) ---------- */
/* Jorden med fyra zoner på norra halvan: A längst i norr, D närmast ekvatorn */
const ZONER = (() => { const r = 84, cx = 130, cy = 96, y = g => cy - r * Math.sin(g * Math.PI / 180), b = g => r * Math.cos(g * Math.PI / 180);
  const L = [66.5, 40, 23.5, -23.5, -40, -66.5].map(g => `<line x1="${(cx - b(g)).toFixed(1)}" x2="${(cx + b(g)).toFixed(1)}" y1="${y(g).toFixed(1)}" y2="${y(g).toFixed(1)}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>`).join('');
  return { figure:`<svg viewBox="0 0 300 192" role="img" aria-label="En skiss av jorden. En tjock linje i mitten är ekvatorn. Norr om ekvatorn finns fyra områden med bokstäver. A är längst i norr, sedan kommer B och C. D är närmast ekvatorn." style="font-size:15px"><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>${L}<line x1="${cx - r}" x2="${cx + r}" y1="${cy}" y2="${cy}" stroke="currentColor" stroke-width="3"/>${[['A', 73, 18], ['B', 52, 38], ['C', 31, 58], ['D', 11, 79]].map(([n, g, ty]) => `<circle cx="${(cx + b(g) * .5).toFixed(1)}" cy="${y(g).toFixed(1)}" r="2.5" fill="currentColor"/><path d="M${(cx + b(g) * .5).toFixed(1)} ${y(g).toFixed(1)}L226 ${ty - 5}" stroke="currentColor" stroke-width="1.2"/><text x="238" y="${ty}" text-anchor="middle" style="font-weight:700">${n}</text>`).join('')}<text x="${cx + r + 6}" y="${cy + 5}">ekvatorn</text></svg>` }; })();

const Z1 = [
  V('Skissen visar jorden med fyra klimatzoner. Vilken bokstav visar den tropiska zonen?', 'D',
    [['A','A är längst bort från ekvatorn. Är det varmt eller kallt där?'],['C','Den subtropiska zonen ligger bredvid den tropiska. Vilken av dem är närmast ekvatorn?']],
    ['Är den tropiska zonen varm eller kall?','Den varmaste zonen ligger närmast den tjocka linjen.'],
    'Den tropiska zonen ligger närmast ekvatorn. Det är D.', ZONER),
  V('Var på jorden står solen nästan rakt ovanför huvudet mitt på dagen?', 'Nära ekvatorn',
    [['Nära Nordpolen','Där står solen lågt på himlen. Vad gör det med värmen?'],['Överallt','Står solen lika högt i Sverige på vintern som i ett varmt land?']],
    ['Var på jorden är det varmast?','Ljus som kommer rakt uppifrån värmer mest.'],
    'Nära ekvatorn står solen högt på himlen. Ljuset kommer nästan rakt ner och värmer mycket.'),
  T('På en plats är det så kallt att inga träd växer. Där finns mossa, lavar och små buskar. Vad kallas den sortens natur?', 'tundra', ['tundran','en tundra'],
    [['öken','I en öken saknas vatten. Vad är det som saknas här: vatten eller värme?'],['barrskog','Finns det träd på platsen i frågan?']],
    ['Är det värme eller vatten som saknas på platsen?','Ordet börjar på t. Det finns i ordlistan till den här delen.'],
    'Kall mark utan träd kallas tundra. Den finns till exempel längst i norr i Ryssland och Kanada.', 'Leta efter naturen där det är för kallt för träd. Vad står det om den i förklaringen?'),
  V('På en plats är det snö i januari och varmt nog att bada i juli. På våren slår träden ut, och på hösten tappar de löven. Vilken klimatzon är det?', 'Den tempererade',
    [['Den tropiska','Finns det snö på vintern i den varmaste zonen?'],['Den polara','Växer det träd med löv i den kallaste zonen?']],
    ['Hur många årstider beskrivs i texten?','Leta efter zonen som har tydliga årstider.'],
    'Vår, sommar, höst och vinter är tydliga årstider. Det är typiskt för den tempererade zonen.'),
  V('Vad behöver en regnskog för att växa?', 'Värme och mycket regn',
    [['Värme och långa torra år','Hör du ledtråden i ordet regnskog?'],['Kyla och mycket snö','Ligger regnskogar nära ekvatorn eller nära polerna?']],
    ['Vad säger själva ordet regnskog?','Tänk på hur det är nära ekvatorn: temperaturen och regnet.'],
    'Regnskog växer där det är varmt hela året och regnar mycket. Då kan träden växa hela tiden.'),
  V('I en by nära en öken har husen tjocka väggar och små fönster. Varför är de byggda så?', 'Dagens hetta hålls ute',
    [['Regnet rinner av bättre','Regnar det mycket nära en öken?'],['Snön stannar på taket','Är snö ett vanligt problem i en het öken?']],
    ['Vad är jobbigast med vädret mitt på dagen i en öken?','Tänk på vad som händer inne i ett hus om stora fönster släpper in solen.'],
    'Tjocka väggar värms upp långsamt, och små fönster släpper in lite sol. Då blir det svalare inne på dagen.'),
  O('Du reser från ekvatorn till Nordpolen. I vilken ordning kommer klimatzonerna?', ['Tempererade zonen','Tropiska zonen','Polara zonen','Subtropiska zonen'], 'BDAC',
    ['Vilken zon är varmast och ligger vid ekvatorn?','Börja med den varmaste. Sluta med den kallaste.'],
    'Först kommer den tropiska zonen (B), sedan den subtropiska (D), den tempererade (A) och sist den polara (C).', 'Vilken zon börjar resan i? Och var är det kallast?'),
  V('Vilken växt är vanlig i barrskogen i norra Sverige och Ryssland?', 'Gran',
    [['Palm','Klarar en palm långa vintrar med stark kyla?'],['Kaktus','Kaktusar sparar vatten. Var är det viktigt?']],
    ['Vilket av träden har barr?','Tänk på ett träd som är grönt hela vintern i Sverige.'],
    'Granen har barr och klarar kalla vintrar. Därför är den vanlig i barrskogen.'),
  V('Vilken mening handlar om klimat och inte om väder?', 'Här är vintrarna milda.',
    [['I kväll blir det dimma.','Gäller meningen en enda kväll eller många år?'],['Det snöade i går.','Gäller meningen en enda dag eller många år?']],
    ['Vilken mening gäller år efter år?','Väder är det som händer en viss dag. Klimat är hur det brukar vara.'],
    '”Här är vintrarna milda” säger hur det brukar vara under många år. Det är klimat.')
];

const Z2 = [
  V('På savannen är det varmt hela året. Ändå växer det mest gräs och bara några få träd. Varför?', 'Halva året är nästan torrt',
    [['Nätterna är för kalla','Ligger savannen i en varm eller kall zon?'],['Marken är frusen under gräset','Kan marken vara frusen där det är varmt hela året?']],
    ['Vad mer än värme behöver träd?','På savannen finns en regntid och en torrtid. Hur går det för träden under torrtiden?'],
    'Savannen har regntid och torrtid. Under torrtiden räcker vattnet inte till en tät skog, men gräs klarar sig.'),
  V('Tabellen visar tre platser, påhittade för övningen. Vilken plats ligger troligen närmast ekvatorn?', 'P',
    [['Q','Titta på januari och juli. Är det lika varmt hela året på plats Q?'],['R','Hur varmt blir det på plats R i juli?']],
    ['Vad är typiskt för temperaturen nära ekvatorn?','Jämför januari med juli på varje plats. Var är skillnaden minst?'],
    'På plats P är det nästan lika varmt i januari som i juli. Så är det nära ekvatorn, för där står solen högt hela året.', TABELL('Tre platser', ['Plats','Januari','Juli'], [['P','26 °C','25 °C'],['Q','3 °C','27 °C'],['R','−25 °C','4 °C']])),
  N('En stad i den tempererade zonen har medeltemperaturen −8 °C i januari och 17 °C i juli. Hur många grader är skillnaden?', 25, [[9,'Januari är åtta grader under noll. Hur långt är det från −8 upp till 0?'],[-25,'En skillnad skrivs som ett positivt tal. Hur långt är det mellan talen?']],
    ['Hur långt är det från −8 upp till 0?','Gå först från −8 till 0. Gå sedan från 0 till 17. Lägg ihop stegen.'],
    'Från −8 till 0 är det 8 grader. Från 0 till 17 är det 17 grader. 8 + 17 = 25 grader.'),
  V('I en öken kan det vara 38 °C på dagen och nära 0 °C på natten. Varför blir det så kallt på natten?', 'Inga moln håller kvar värmen',
    [['Öknen flyttar till en kallare klimatzon','Kan en plats byta zon på en natt?'],['Sanden är blöt och kall','Regnar det mycket i en öken?']],
    ['Hur brukar himlen se ut över en öken?','Moln fungerar lite som ett täcke över marken på natten.'],
    'Luften är torr och himlen är oftast klar. Då försvinner värmen från marken ut mot rymden så fort solen har gått ner.'),
  V('En by ligger vid en oas mitt i en öken. Runt byn växer dadelpalmer. Varför bor människor just där?', 'Där når de vatten i marken',
    [['Där regnar det ofta','Är det en öken om det regnar ofta?'],['Där ligger marken i en annan klimatzon','Är solen och värmen annorlunda vid oasen?']],
    ['Vad behöver både människor och palmer som saknas i öknen?','En oas är en plats där något viktigt kommer upp ur marken.'],
    'Vid en oas finns vatten nära ytan. Det räcker till att dricka och till att odla, fast det nästan aldrig regnar.'),
  V('Siti bor i ett höghus och åker tunnelbana till jobbet. Budi odlar ris på landet. Båda bor i samma tropiska land. Vad visar det?', 'Klimatet avgör inte allt',
    [['De bor i olika zoner','Står det i frågan att de bor i olika delar av världen?'],['Klimatet påverkar ingen av dem','Skulle det gå att odla ris på samma sätt i ett kallt och torrt land?']],
    ['Vad är lika och vad är olika för Siti och Budi?','Klimatet är samma. Tänk på vad mer som styr hur människor lever, till exempel stad, land och arbete.'],
    'Klimatet är lika för båda men deras vardag är olika. Klimatet påverkar vad som går att odla, men också arbete, pengar och teknik styr hur vi lever.'),
  T('I norra Sibirien är marken under ytan frusen hela året. Vägar och hus kan sjunka om den tinar. Vad kallas den ständigt frusna marken?', 'permafrost', ['permafrosten','perma frost','ständig tjäle'],
    [['tundra','Det är namnet på naturen med mossa och buskar. Vad heter själva den frusna marken?'],['is','Is är fruset vatten. Vad heter det när jorden är frusen år efter år?']],
    ['Vilka två delar kan ett ord för ”alltid” och ”fruset” ha?','Ordet slutar på frost. Början påminner om ordet permanent.'],
    'Mark som är frusen året runt kallas permafrost. Därför byggs många hus där på pålar, så att värmen från huset inte tinar marken.', 'Leta i förklaringen efter ett ord som slutar på frost.'),
  V('En bonde i södra Sverige funderar på att odla bananer utomhus. Vad är det största hindret?', 'Kylan på vintern',
    [['Ljuset på sommaren','Är långa ljusa dagar bra eller dåligt för växter?'],['Regnet på hösten','Växer bananer i zoner med lite eller mycket regn?']],
    ['I vilken klimatzon växer bananer ute?','Jämför årets kallaste månad där med Sveriges kallaste månad.'],
    'Bananplantan behöver värme hela året. I Sverige blir det frost på vintern, och då dör plantan.'),
  O('Varför är det kallt vid polerna? Ordna meningarna så att de blir en kedja av orsaker.', ['Ljuset sprids över en större yta','Klimatet blir kallt','Solens strålar kommer in snett','Varje bit mark får mindre värme'], 'CADB',
    ['Vad händer med solens strålar innan de når marken?','Börja med strålarna. Sluta med klimatet.'],
    'Strålarna kommer in snett (C). Då sprids ljuset över en större yta (A). Varje bit mark får mindre värme (D), och klimatet blir kallt (B).', 'Vilken mening är början på allt, och vilken är slutet?')
];

const Z3 = [
  V('Kilimanjaro är ett högt berg nära ekvatorn. På toppen finns is. Vilken förklaring är bäst?', 'Luften är kallare högt upp',
    [['Toppen ligger i den polara zonen','Kan en topp ligga långt från resten av berget?'],['Solen når inte toppen','Är det mer eller mindre som skymmer solen på en bergstopp?']],
    ['Hur ändras temperaturen när man går uppåt på ett berg?','Zonen säger hur solen lyser. Fundera på vad mer som skiljer toppen från marken nedanför.'],
    'Berget ligger i den tropiska zonen, men temperaturen sjunker ju högre upp man kommer. Därför räcker det inte att veta vilken zon en plats ligger i.'),
  V('Alva säger: ”Det är varmt vid ekvatorn för att den är närmare solen.” Vilket svar är bäst?', 'Det är solens vinkel som avgör',
    [['Det stämmer, några mil gör stor skillnad','Solen är 150 miljoner kilometer bort. Hur mycket betyder några mil då?'],['Det är tvärtom, polerna är närmare solen','Skulle det i så fall vara varmt vid polerna?']],
    ['Hur långt bort är solen jämfört med hur stor jorden är?','Skillnaden i avstånd är för liten för att märkas. Vad är annorlunda med hur ljuset träffar marken?'],
    'Solen är så långt bort att avståndet nästan är lika. Skillnaden är att ljuset kommer nästan rakt ner vid ekvatorn och snett vid polerna.'),
  V('En plats har 27 °C både i januari och i juli. Det regnar bara 90 mm på ett helt år. Vilken natur finns där troligen?', 'Öken',
    [['Regnskog','Temperaturen passar. Men räcker regnet till en tät skog?'],['Barrskog','Är det kalla vintrar på platsen?']],
    ['Räcker det att titta på temperaturen?','Jämför regnet med Stockholm, som får ungefär 550 mm på ett år.'],
    'Det är varmt, men 90 mm är mycket lite regn. Områden med mindre än ungefär 250 mm om året brukar räknas som öken.'),
  V('En väderstation mäter 22 °C i januari och 9 °C i juli. Vilken slutsats är rimligast?', 'Den ligger söder om ekvatorn',
    [['Den ligger vid Nordpolen','Hur varmt är det i januari vid Nordpolen?'],['Någon har mätt fel, juli är varmast','Är juli sommar överallt på jorden?']],
    ['Vilken månad är sommar på den här platsen?','När det är vinter i Sverige är det sommar på andra halvan av jorden.'],
    'Januari är varmast, så då är det sommar. Så är det på södra halvan av jorden.'),
  V('På en förenklad karta är zonerna raka band. Men i norra Norge är havet isfritt på vintern, medan havet på samma breddgrad i Kanada fryser. Vad tar kartan inte med?', 'Varma havsströmmar',
    [['Hur många som bor där','Kan antalet människor hålla ett hav isfritt?'],['Ländernas storlek','Påverkar gränserna mellan länder vattnets temperatur?']],
    ['Vad kan göra vattnet utanför Norge varmare?','Fundera på hur vatten från varmare delar av Atlanten rör sig.'],
    'En varm havsström för med sig värme till Norges kust. Därför blir klimatet mildare än på samma breddgrad i Kanada.'),
  V('En gammal lärobok visar bara iglor när den berättar om livet i Arktis. Vad är problemet med det?', 'De flesta bor i vanliga hus',
    [['Iglor har aldrig funnits','Iglor har använts, till exempel på jaktresor. Vad är det då bilden döljer?'],['Ingen människa bor så långt norrut','Finns det städer och byar i Arktis?']],
    ['Ger bilden en sann bild av hur människor i Arktis lever i dag?','Tänk på vad som finns i en stad i norr: skolor, affärer, bostäder.'],
    'Iglor har använts som tillfälligt skydd, men människor i Arktis bor i hus, går i skolan och har internet. En enda sorts bild ger fel uppfattning.'),
  V('Ett stort område med regnskog huggs ner. Efter några år regnar det mindre där. Vilken förklaring passar bäst?', 'Träden gav luften fukt',
    [['Träden tog solljuset','Skulle mindre solljus ge mer regn? Vad lämnar bladen ifrån sig?'],['Området flyttade från ekvatorn','Kan ett område byta plats på några år?']],
    ['Vart tar vattnet vägen som träden suger upp?','Vatten avdunstar från bladen. Fundera på vad det blir av det högre upp.'],
    'Träden suger upp vatten, och en del avdunstar från bladen. Det blir moln och nytt regn. Utan träden blir luften torrare.'),
  N('En lampa lyser rakt ner på 12 rutor. Varje ruta får 30 enheter energi. Lampan lutas, och samma ljus täcker nu 36 rutor. Hur många enheter får varje ruta?', 10, [[90,'Får varje ruta mer eller mindre när ljuset ska räcka till fler rutor?'],[360,'Det är all energi från lampan. Hur många rutor ska dela på den?']],
    ['Hur mycket energi kommer från lampan totalt?','Räkna först ut den totala energin med 12 rutor. Dela den sedan på det nya antalet rutor.'],
    '12 · 30 = 360 enheter. 360 / 36 = 10 enheter per ruta. På samma sätt värmer solen mindre när ljuset kommer in snett.'),
  O('Ordna platserna efter hur stor skillnaden är mellan sommar och vinter. Börja med den största skillnaden.', ['En ö vid ekvatorn','Inlandet i Sibirien, långt från havet','En stad vid Medelhavet'], 'BCA',
    ['Var är det ungefär lika varmt hela året?','Två saker spelar roll: hur långt det är till ekvatorn och hur långt det är till havet.'],
    'I Sibiriens inland är vintrarna mycket kalla och somrarna varma (B). Vid Medelhavet är vintrarna milda och somrarna heta (C). Vid ekvatorn är det nästan samma temperatur hela året (A).', 'Börja med platsen där det nästan inte är någon skillnad. Var hamnar den?')
];

omrade({ arskurs:'6', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak6-europa', spar:1, uppgift:S1[1] },
    { del:'geografi-ak6-europa', spar:1, uppgift:S1[7] },
    { del:'geografi-ak6-klimatzoner', spar:1, uppgift:Z1[3] },
    { del:'geografi-ak6-europa', spar:2, uppgift:S2[1] },
    { del:'geografi-ak6-klimatzoner', spar:2, uppgift:Z2[0] },
    { del:'geografi-ak6-europa', spar:3, uppgift:S3[1] },
    { del:'geografi-ak6-europa', spar:3, uppgift:S3[6] },
    { del:'geografi-ak6-klimatzoner', spar:3, uppgift:Z3[4] }
  ],
  delar:{
    'geografi-ak6-europa':{
      titel:'Europa',
      forklaring:[
        'Europa är en [[världsdel]] med många länder. Varje land har en [[huvudstad]] och en [[befolkning]]. [[EU|eu]] är ett samarbete mellan 27 länder. En del länder i Europa är inte med, till exempel Norge och Schweiz.',
        '[[Klimatet|klimat]] är olika. I väster finns [[havsklimat]] med milda vintrar och regn året runt. I öster finns [[inlandsklimat]] med kalla vintrar och varma somrar. I söder finns [[medelhavsklimat]] med heta, torra somrar. I norr och högt uppe i bergen är det kallt.',
        'Tre saker påverkar klimatet: hur långt norrut platsen ligger, hur nära havet den är och hur högt den ligger.',
        'Människor bor olika tätt. [[Befolkningstäthet|befolkningstäthet]] visar hur många som bor på varje [[kvadratkilometer]] i [[genomsnitt]]. Man jämför alltså både antalet invånare och hur stort landet är.'
      ],
      exempel:{ titel:'Exempel: var bor man tätast, i Belgien eller Danmark?', steg:[
        'Jag jämför invånare år 2025. Belgien har ungefär 12 miljoner. Danmark har ungefär 6 miljoner.',
        'Jag jämför ytan. Belgien är ungefär 31 000 km². Danmark är ungefär 43 000 km².',
        'Belgien har fler människor på mindre yta.',
        'Slutsats: Man bor tätare i Belgien. Det räcker inte att bara titta på antalet invånare.'
      ] },
      ord:{
        'världsdel':'En stor del av jorden, till exempel Europa eller Afrika.',
        'huvudstad':'Landets viktigaste stad. Där finns oftast regeringen.',
        'befolkning':'Alla människor som bor i ett land.',
        'invånare':'En människa som bor på en plats.',
        'eu':'Europeiska unionen. Ett samarbete mellan 27 länder i Europa.',
        'klimat':'Hur vädret brukar vara på en plats under många år.',
        'havsklimat':'Milda vintrar, svala somrar och regn året runt. Finns nära havet.',
        'inlandsklimat':'Kalla vintrar och varma somrar. Finns långt från havet.',
        'medelhavsklimat':'Heta, torra somrar och milda vintrar. Finns runt Medelhavet.',
        'befolkningstäthet':'Hur många som bor på varje kvadratkilometer i genomsnitt.',
        'kvadratkilometer':'En yta som är 1 km lång och 1 km bred. Skrivs km².',
        'genomsnitt':'Det man får om allt delas ut lika mycket till alla.',
        'medeltemperatur':'Ett genomsnitt av många mätningar av temperaturen.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'År 2025 bodde ungefär 18 miljoner människor i Nederländerna och ungefär 6 miljoner i Bulgarien. Nederländerna är ungefär 42 000 km². Bulgarien är ungefär 111 000 km². Jämför länderna. Var bor man tätast? Förklara också hur det kan märkas i landskapet. Skriv 6–10 meningar.',
        checklista:['Jag jämför både invånare och yta.','Jag använder ordet befolkningstäthet.','Jag ger ett exempel på hur det kan märkas i landskapet.','Jag har skrivit 6–10 meningar.'],
        exempel:'Nederländerna har fler invånare än Bulgarien, men landet är … Därför är befolkningstätheten …',
        modell:{
          1:'Nederländerna har 18 miljoner invånare. Bulgarien har 6 miljoner. Men Nederländerna är ett mycket mindre land. Därför är befolkningstätheten högre där. Det kan märkas genom att städerna ligger nära varandra. I Bulgarien är det längre mellan städerna.',
          2:'I Nederländerna bor ungefär 18 miljoner människor, och i Bulgarien bor ungefär 6 miljoner. Samtidigt är Nederländerna mindre än hälften så stort. Fler människor delar alltså på en mindre yta. Därför är befolkningstätheten högre i Nederländerna. Det kan märkas genom att städerna ligger tätt och att det finns många vägar. I Bulgarien finns det mer plats mellan städerna.',
          3:'Nederländerna har ungefär tre gånger så många invånare som Bulgarien men är mindre än hälften så stort. Därför är befolkningstätheten mycket högre i Nederländerna. Där bor mer än 400 människor per km², och i Bulgarien ungefär 60. I Nederländerna måste hus, vägar och åkrar dela på platsen. Det kan märkas genom att städerna nästan växer ihop. I Bulgarien finns det mer skog och berg mellan städerna. Men talen är genomsnitt. Även i Bulgarien finns det stora städer där man bor tätt.'
        }
      }
    },
    'geografi-ak6-klimatzoner':{
      titel:'Klimatzoner i världen',
      forklaring:[
        'Jorden delas ofta in i fyra [[klimatzoner|klimatzon]]: [[tropisk]], [[subtropisk]], [[tempererad]] och [[polar]]. Den tropiska ligger vid [[ekvatorn]]. De polara ligger längst i norr och längst i söder.',
        'Vid ekvatorn kommer solens strålar nästan rakt ner och värmer mycket. Nära polerna kommer de in snett. Då sprids ljuset över en större yta och värmer mindre.',
        'Klimatet påverkar växterna. Där det är varmt och regnar mycket växer [[regnskog]]. Med torrtid blir det [[savann]], och där det nästan aldrig regnar är det [[öken]]. I den tempererade zonen finns lövskog och barrskog. Längst i norr finns [[tundra]] utan träd, ofta med [[permafrost]].',
        'Klimatet påverkar också hur människor bygger, odlar och klär sig. Men det bestämmer inte allt. Människor i samma zon kan leva på helt olika sätt.'
      ],
      exempel:{ titel:'Exempel: vilken zon ligger platsen i?', steg:[
        'En plats har 10 °C i januari och 28 °C i juli. Där växer olivträd.',
        'Vintern är mild, så det är inte den polara eller den tempererade zonen.',
        'Januari och juli är olika varma, så det är inte den tropiska zonen.',
        'Slutsats: Platsen ligger troligen i den subtropiska zonen, med heta somrar och milda vintrar.'
      ] },
      ord:{
        'klimatzon':'Ett område på jorden med liknande klimat.',
        'tropisk':'Zonen närmast ekvatorn. Där är det varmt hela året.',
        'subtropisk':'Zonen utanför den tropiska. Heta somrar och milda vintrar.',
        'tempererad':'Zonen med tydliga årstider. Större delen av Sverige hör dit.',
        'polar':'Den kallaste zonen, närmast polerna.',
        'ekvatorn':'Linjen runt jordens mitt, lika långt från båda polerna.',
        'regnskog':'Tät skog där det är varmt och regnar mycket.',
        'savann':'Grässlätt med få träd, med regntid och torrtid.',
        'öken':'Ett område där det nästan aldrig regnar.',
        'tundra':'Kall mark utan träd, med mossa, lavar och små buskar.',
        'permafrost':'Mark som är frusen under ytan hela året.'
      },
      antal:8,
      spar:{ 1:Z1, 2:Z2, 3:Z3 },
      skriv:{
        uppgift:'Du ska hjälpa till med en skärm på ett museum. Den ska jämföra två klimatzoner.\n\nVälj två zoner. Berätta hur klimatet är, vad som växer där och hur klimatet påverkar människors liv. Skriv 6–10 meningar.',
        checklista:['Jag har skrivit namnen på två klimatzoner.','Jag har skrivit hur klimatet är i båda.','Jag har skrivit vad som växer i båda.','Jag har gett exempel på hur klimatet påverkar människor.','Jag har skrivit 6–10 meningar.'],
        exempel:'I den tropiska zonen är det …',
        modell:{
          1:'I den tropiska zonen är det varmt hela året. Där det regnar mycket växer regnskog. Människor kan odla bananer och ris. I den polara zonen är det kallt hela året. Där växer mossa och små buskar, men inga träd. Människor behöver varma kläder och varma hus.',
          2:'Den tropiska zonen ligger vid ekvatorn. Där är det varmt både i januari och i juli. På en del platser växer regnskog och på andra savann. Bönder kan odla året runt om det finns vatten. Den tempererade zonen har fyra årstider. Där växer lövskog och barrskog. Bönder skördar på sommaren och hösten, för på vintern är det för kallt. Därför måste mat sparas eller köpas från andra länder.',
          3:'Jag jämför den subtropiska och den polara zonen. I den subtropiska zonen är somrarna heta och vintrarna milda. Där finns stora öknar men också kuster med olivträd. Många hus har tjocka väggar för att hålla värmen ute. I den polara zonen kommer solens strålar in snett, så det är kallt nästan hela året. Där växer mossa och lavar men inga träd. Marken är ofta frusen, och därför byggs hus på pålar. På båda platserna har människor alltså anpassat husen efter klimatet. Men de har också skolor, datorer och affärer, så klimatet bestämmer inte allt.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 6: Hållbar utveckling. Alla namn, texter och siffror är skrivna för övningen. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const AWA = TEXT('Kakao från Awas odling (skrivet för övningen)',
  'Awa har en liten odling med kakaoträd i Elfenbenskusten i Västafrika. Frukterna skördas för hand. Bönorna får ligga under stora blad i några dagar och torkas sedan i solen. Då får de smak och går att frakta.',
  'Förr sålde Awa till en man som kom med en lastbil. Han bestämde priset. Nu säljer Awa genom ett kooperativ. Det är en grupp bönder som äger och bestämmer tillsammans. De har byggt ett gemensamt lager. Där kan bönorna ligga torrt tills någon betalar bättre.',
  'Priset på kakao går upp och ner i hela världen. Ett bra år kan Awa anställa två vuxna till skörden och köpa nya plantor. Ett dåligt år räcker pengarna knappt till skolböcker. Därför har Awa också börjat odla bananer och grönsaker mellan träden.');

const S1 = [
  O('Så blir en stol av trä till. Ordna stegen i stolens varukedja, alltså alla steg från naturen till affären.', ['Sågverket sågar stockar till brädor.','En affär säljer stolen.','Ett träd fälls i skogen.','Snickeriet gör ben och sits och sätter ihop dem.'], 'CADB',
    ['Var finns träet från början?','Leta efter det som kommer från naturen. Vad måste hända med stocken innan man kan snickra?'],
    'Först fälls trädet (C). Stocken sågas till brädor (A). Snickeriet gör stolen (D). Till sist säljs den (B).', 'Kan snickaren börja innan det finns brädor?'),
  V('En råvara är något från naturen som man gör saker av. Vad är en råvara till en chokladkaka?', 'Bönorna från ett kakaoträd',
    [['Formen som chokladen hälls i','Formen används i fabriken. Finns den kvar i chokladkakan?'],['Pappret runt chokladkakan','Pappret skyddar chokladen. Är det något som själva chokladen görs av?']],
    ['Vad av detta kommer direkt från naturen?','Tänk på vad som blir en del av själva chokladen.'],
    'Bönorna växer i frukter på kakaoträdet. De mals och blir till choklad. Därför är de en råvara.'),
  V('Kakaoträd växer i länder nära ekvatorn, mitt på jorden. Varför odlar man inte kakao på åkrar i Sverige?', 'Trädet behöver värme under hela året.',
    [['Trädet behöver snö för att få frukter.','Hur mycket snö finns det nära ekvatorn?'],['Trädet växer bara där det finns fabriker.','Vad behöver en växt för att leva: maskiner eller rätt klimat?']],
    ['Hur är vintern i Sverige jämfört med nära ekvatorn?','Tänk på vad som händer med en växt från ett varmt land när det blir minusgrader.'],
    'Kakaoträdet tål inte kyla. Därför odlas kakao där det är varmt året om. Sedan fraktas bönorna till andra länder.'),
  T('En cykel har blivit för liten. Den säljs till någon annan som cyklar vidare på den. Vad gör man med cykeln? Ordet betyder att använda igen.', 'återanvända', ['återanvänder','återanvänder den','återanvänds','återanvänd','återanvändning','återbruk','återbrukar','återbruka','åter använda'],
    [['återvinna','Då smälter eller maler man ner saken och gör något nytt. Vad händer med cykeln här?'],['återvinner','Då smälter eller maler man ner saken och gör något nytt. Vad händer med cykeln här?'],['säljer','Ja, den säljs. Men vilket ord betyder att en sak får användas en gång till?']],
    ['Är cykeln fortfarande en cykel efteråt?','Ordet börjar på åter, som betyder igen.'],
    'Cykeln återanvänds. Den är fortfarande en cykel. Då behövs inga nya råvaror till en ny.', 'Ordet är sammansatt av åter och ett ord till. Vad gör den nya ägaren med cykeln?'),
  V('I en mobil finns koppar. Det är en metall som leder elektricitet. Var finns kopparn från början?', 'I malm som bryts ur berg',
    [['I plast som görs av olja','Plast och metall är olika ämnen. Var i naturen finns metaller?'],['I fabriken som gör mobiler','Fabriken får kopparn från någon annan. Var i naturen hittar man den?']],
    ['Är fabriken det första steget?','Tänk på en gruva. Vad hämtar man där?'],
    'Malm är sten som innehåller metall. Den bryts i gruvor. Sedan tar man ut kopparn och gör till exempel tunna trådar.'),
  N('En chokladkaka kostar 32 kronor. Kakaobonden får 2 kronor, fabriken 11 kronor och de som fraktar 4 kronor. Resten går till affären och till skatt. Hur många kronor är resten? (Siffrorna är skrivna för övningen.)', 15,
    [[17,'Så mycket får bonden, fabriken och de som fraktar ihop. Hur mycket är kvar av 32?'],[19,'Glömde du att dra bort någon del? Räkna bort alla tre.'],[21,'Du har bara dragit bort fabrikens del. Vilka fler ska ha betalt?']],
    ['Vad ska du dra bort från 32?','Lägg först ihop det som bonden, fabriken och de som fraktar får.'],
    '2 + 11 + 4 = 17. 32 − 17 = 15 kronor. Alla steg i varukedjan ska få betalt av samma pris.'),
  V('En cykelram görs av rör av metall. Vad händer strax före att ramen målas?', 'Rören svetsas ihop till en ram.',
    [['Metallen bryts ur ett berg i en gruva.','Det händer också före. Men är det strax före, eller mycket tidigare?'],['Cykeln packas i en låda för frakt.','Kan man måla ramen när cykeln redan ligger i lådan?']],
    ['Vad måste finnas för att man ska kunna måla en ram?','Svetsa betyder att smälta ihop metall. När görs det?'],
    'Först bryts malm och blir metall. Av metallen gör man rör. Rören svetsas ihop till en ram. Sedan målas den.'),
  V('Många varor från andra världsdelar kommer med fartyg och inte med flyg. Vad är en viktig orsak?', 'Ett fartyg kan ta väldigt många varor på en gång.',
    [['Ett fartyg kommer fram mycket fortare än ett flygplan.','Hur lång tid tar det att åka båt till Asien? Hur lång tid tar det att flyga?'],['Ett fartyg behöver inget bränsle på hela resan.','Vad driver motorn på ett stort fartyg?']],
    ['Vad är viktigt när man ska flytta tusentals cyklar?','Jämför hur mycket som får plats i ett plan och på ett stort fartyg.'],
    'Ett stort fartyg kan ta tusentals containrar, alltså stora lådor av stål. Då blir det billigt för varje vara. Resan tar längre tid än med flyg.'),
  V('Benet på en trästol har lossnat. Vad sparar mest naturresurser, alltså sådant från naturen som vi använder?', 'Att limma fast benet och behålla stolen',
    [['Att köpa en ny stol av återvunnet trä','Det är bättre än nytt trä. Men behövs det en ny stol?'],['Att köpa en likadan stol och slänga den gamla','Hur mycket nytt trä går åt då?']],
    ['I vilket fall behöver man inte tillverka en ny stol?','Tänk på allt som går åt till en ny sak: material, energi och transport.'],
    'När man lagar behövs bara lite lim. En ny stol behöver material, energi och transport, även om träet är återvunnet.')
];
const S2 = [
  V('Läs om Awas odling. Vad blev bättre för Awa med kooperativet?', 'Bönderna kan vänta tills priset är bättre.',
    [['Bönderna kan själva bestämma världens pris.','Läs det sista stycket. Vem eller vad påverkar priset på kakao?'],['Bönderna behöver inte längre torka sina bönor.','Läs det första stycket. Varför måste bönorna torkas?']],
    ['Vad har bönderna byggt tillsammans?','Vad kan man göra när bönorna ligger torrt, som man inte kan när de måste säljas direkt?'],
    'I lagret kan bönorna ligga torrt en tid. Då måste bönderna inte sälja direkt till ett lågt pris. Tillsammans har de mer att säga till om.', AWA),
  V('Läs om Awas odling. Varför är det klokt att också odla bananer och grönsaker?', 'Då finns det något att sälja även när kakaon är billig.',
    [['Då slipper Awa anställa vuxna till skörden av kakao.','Vad händer med kakaofrukterna då? Vad är problemet ett dåligt år?'],['Då går priset på kakao upp i resten av världen.','Kan en enda odling ändra priset i hela världen?']],
    ['Vad händer med Awas pengar när priset går ner?','Tänk dig att man bara säljer en enda sak. Vad blir problemet?'],
    'Priset på kakao går upp och ner. Den som säljer flera saker är inte lika beroende av ett enda pris. Dessutom kan familjen äta en del själv.', AWA),
  V('Hållbar utveckling har tre delar: miljö, människor och ekonomi. En skofabrik gör tre förändringar. Vilken handlar mest om människor?', 'Arbetarna får skydd för öronen och längre raster.',
    [['Fabriken renar vattnet innan det släpps ut i floden.','Människor har nytta av det också. Men vad är det främst som skyddas?'],['Fabriken säljer fler skor och kan betala sina lån.','Det handlar om pengar. Vilken del är det?']],
    ['Vem eller vad får det bättre i varje förändring?','Leta efter det som gäller hur de anställda har det på jobbet.'],
    'Skydd och raster gör arbetet tryggare. Det är den sociala delen, alltså den som gäller människor. Rent vatten hör mest till miljön, och försäljning hör till ekonomin.'),
  V('På en del platser har man huggit ner regnskog för att plantera fler kakaoträd. Vad blir en följd för naturen?', 'Många djur och växter förlorar sin plats.',
    [['Regnskogen växer upp igen på några veckor.','Hur lång tid tar det för ett stort träd att växa?'],['Djuren flyttar till odlingen och blir fler.','Finns det lika mycket mat och skydd när bara en sorts träd växer där?']],
    ['Vad finns det i en regnskog förutom träden?','Jämför en skog med tusentals arter och en odling med nästan bara en sort.'],
    'I regnskogen lever väldigt många arter, alltså olika sorters djur och växter. De flesta kan inte leva i en odling. En del bönder låter därför stora träd stå kvar mellan kakaoträden.'),
  N('En container är en stor låda av stål för frakt. I den får 250 cyklar plats. Hela frakten med fartyg kostar 50 000 kronor. Hur många kronor blir det för varje cykel? (Skrivet för övningen.)', 200,
    [[2000,'Räkna nollorna en gång till. Vad blir 250 · 2 000?'],[20,'Räkna nollorna en gång till. Vad blir 250 · 20?'],[49750,'Du har dragit bort. Kostnaden ska delas på alla cyklar. Vilket räknesätt passar?']],
    ['Hur många cyklar ska dela på kostnaden?','Pröva: vad kostar 250 cyklar om frakten är 100 kronor för varje?'],
    '50 000 / 250 = 200 kronor för varje cykel. När många varor delar på frakten blir den billig för var och en.'),
  O('En gammal cykel ska återvinnas. Ordna det som händer.', ['Metallen smälts i en ugn.','Cykeln lämnas på återvinningscentralen.','Av metallen görs nya rör.','Metallen skiljs från gummi och plast.'], 'BDAC',
    ['Vad måste göras innan metallen kan smältas?','Gummi och plast ska inte vara med i ugnen. När tas de bort?'],
    'Cykeln lämnas in (B). Metallen skiljs från annat material (D). Sedan smälts den (A) och blir till exempel nya rör (C).', 'Kan metallen smältas medan däcken sitter kvar?'),
  V('På en cykel står det ”Tillverkad i Portugal”. Växlarna är från Japan, däcken från Thailand och sadeln från Italien. Vad berättar märket inte?', 'Att delarna kommer från flera länder',
    [['Att cykeln har satts ihop i ett land','Läs vad det står på märket. Vilket land nämns?'],['Att cykeln är gjord i Europa','I vilken världsdel ligger Portugal? Går det att förstå av märket?']],
    ['Vad står det på märket, och vad vet du från texten?','Jämför: hur många länder nämns på märket, och hur många nämns i texten?'],
    'Märket visar var cykeln har satts ihop. Man ser inte att delar har gjorts i flera andra länder. Många varor har en varukedja genom hela världen.'),
  V('En skofabrik ska öppnas i en stad i Vietnam. Vilket förslag är bra för ekonomin men dåligt för miljön?', 'Många nya jobb men smutsigt vatten i floden',
    [['Många nya jobb och renat vatten i floden','Hur mår floden i det förslaget?'],['Få nya jobb men renat vatten i floden','Vad är bra och vad är mindre bra i det förslaget? Är det tvärtom mot frågan?']],
    ['Vad i förslagen gäller pengar och arbete? Vad gäller naturen?','Pröva två frågor på varje förslag: Får fler lön? Mår floden bra?'],
    'Nya jobb ger lön och är bra för ekonomin. Smutsigt vatten skadar djur, växter och människor längs floden. Ett hållbart förslag tänker på båda.'),
  V('Förr skickades de flesta kakaobönor från Elfenbenskusten till fabriker i andra länder. Nu mals en stor del av bönorna i landets egna fabriker. Vad kan landet vinna på det?', 'Fler får arbete, och mer av pengarna stannar där.',
    [['Fler bönor kan växa, för fabrikerna ger mer värme.','Var växer kakaon: i fabriken eller på odlingen? Vad skapar en fabrik?'],['Fler fartyg behövs, för malen kakao tar mer plats.','Skulle det vara en vinst för landet? Vad ger en fabrik till dem som bor nära?']],
    ['Vad får de som arbetar i en fabrik?','Varje steg i varukedjan ger arbete och pengar. Var hamnar pengarna om steget görs i landet?'],
    'En malen vara kan säljas dyrare än hela bönor. När fabriken ligger i landet blir det jobb och inkomster där.')
];
const S3 = [
  V('Tabellen visar hur mycket olika steg påverkar klimatet för en mobil. Vilket råd minskar påverkan mest?', 'Använd samma mobil i flera år till.',
    [['Köp en mobil som har fraktats en kort väg.','Hur stor del är transporten? Jämför med de andra raderna.'],['Ladda mobilen lite mer sällan än förut.','Hur stor del är laddningen? Finns det ett steg som är större?']],
    ['Vilket steg har det största talet?','Vad händer med det steget om man köper färre mobiler?'],
    'Tillverkningen är den klart största delen. Använder man mobilen längre behöver färre nya tillverkas. Då minskar det som påverkar mest.',
    TABELL('En mobil (skrivet för övningen)', ['Steg','Påverkan'], [['Tillverkning','60 kg'],['Transport','3 kg'],['Laddning i tre år','9 kg']])),
  N('Milo byter mobil vartannat år. Farid byter vart femte år. Hur många färre mobiler köper Farid på 20 år?', 6,
    [[3,'Du har jämfört hur ofta de byter. Hur många mobiler blir det för var och en på 20 år?'],[10,'Så många köper Milo. Hur många köper Farid?'],[4,'Så många köper Farid. Hur många köper Milo?'],[14,'Du har lagt ihop. Hur räknar man ut hur många färre det är?']],
    ['Hur många mobiler köper Milo på 20 år?','Räkna ut antalet för var och en. Jämför sedan.'],
    'Milo köper 20 / 2 = 10 mobiler. Farid köper 20 / 5 = 4 mobiler. 10 − 4 = 6 färre.'),
  V('Tomas säger: ”Om ingen köper choklad försvinner alla problem med kakao.” Vad har Tomas glömt?', 'Många bönder lever på att sälja kakao.',
    [['Kakao växer vilt i nästan alla länder.','Stämmer det? I vilket klimat växer kakao?'],['Choklad görs mest av socker från Europa.','Det finns socker i choklad. Men vem skulle märka mest om ingen köpte kakao?']],
    ['Vilka får sin inkomst från kakaon?','Tänk på bonden. Vad händer med familjens pengar om ingen köper?'],
    'Miljoner människor får inkomst av kakao. Slutar alla köpa förlorar de den. Därför arbetar många för bättre priser, skolor och skydd för skogen i stället.'),
  V('Barnarbete är arbete som skadar barn eller hindrar dem från att gå i skolan. Det är förbjudet i nästan alla länder. Ett företag förbjuder det på odlingar men betalar lika lågt pris som förut. Varför räcker det kanske inte?', 'Familjerna har fortfarande inte råd att anställa vuxna.',
    [['Familjerna får inte veta vilka regler som gäller i landet.','Det kan hända. Men vad i texten är oförändrat efter förbudet?'],['Barnen lär sig mer på odlingen än de gör i skolan.','Vad säger texten om skolan? Vad är det som gör att familjen behöver hjälp?']],
    ['Vad har företaget inte ändrat?','Tänk på varför en familj låter barnen arbeta. Vad skulle behövas i stället?'],
    'En viktig orsak till barnarbete är att familjen har låg inkomst. Bättre pris, skolor nära hemmet och kontroller tillsammans kan ge större verkan än bara ett förbud.'),
  V('I en reklam står det: ”Köp vår miljövänliga stol!” Vilken fråga hjälper dig bäst att kontrollera det?', 'Vad är bättre med stolen, och vem har kontrollerat det?',
    [['Hur många har köpt stolen, och vad tyckte de om färgen?','Visar det något om miljön?'],['Hur länge har företaget funnits, och var ligger affären?','Ett gammalt företag kan vara bra eller dåligt för miljön. Vad måste bevisas?']],
    ['Vad betyder ordet miljövänlig om ingen förklarar det?','Leta efter en fråga om bevis. Vem borde inte ensam få bestämma om det stämmer?'],
    'Ordet miljövänlig säger inte mycket ensamt. Man behöver veta vad som är bättre och om någon annan än säljaren har kontrollerat det.'),
  V('En fabrik har tre förslag. Fabriken vill att inget ska bli sämre. Vilket förslag passar?', 'Förslag C',
    [['Förslag A','Läs hela raden. Är det någon ruta där det blir sämre?'],['Förslag B','Läs hela raden. Hur blir det för de som arbetar där?']],
    ['Vad betyder det att inget blir sämre?','Stryk varje rad som har ordet sämre i någon ruta.'],
    'A är bra för miljön men sämre för ekonomin. B är sämre för människorna. C gör miljön och människornas villkor bättre utan att ekonomin blir sämre.',
    TABELL('Tre förslag (skrivet för övningen)', ['Förslag','Miljö','Människor','Ekonomi'], [['A','bättre','lika','sämre'],['B','lika','sämre','bättre'],['C','bättre','bättre','lika']])),
  V('Tabellen jämför tomater i mars. Klimatpåverkan mäts i kilo för varje kilo tomater. Vilken slutsats kan man dra?', 'Kort transport ger inte alltid lägst påverkan.',
    [['Lång transport ger alltid högst påverkan.','Lägg ihop talen på varje rad. Vilken rad har störst summa?'],['Odlingen påverkar lika mycket på båda platserna.','Jämför talen i kolumnen för odling. Är de lika?']],
    ['Vad måste man lägga ihop för att jämföra?','Räkna ut summan för varje rad. Vilken blir störst, och varför?'],
    'Växthuset nära har kort transport men behöver mycket värme i mars. Summan är 2,1 mot 0,9 kg. Man måste titta på hela varukedjan, inte bara på transporten.',
    TABELL('Tomater i mars (skrivet för övningen)', ['Plats','Odling','Transport'], [['Växthus nära, värms med gas','2,0 kg','0,1 kg'],['Åker långt bort','0,4 kg','0,5 kg']])),
  O('En ny regel säger att det ska gå att köpa reservdelar till mobiler. Ordna följderna.', ['Färre nya mobiler behöver tillverkas.','Verkstäder kan köpa skärmar och batterier.','Mindre metall behöver brytas i gruvor.','Fler lagar sin gamla mobil.'], 'BDAC',
    ['Vad blir möjligt direkt när regeln kommer?','Börja med verkstäderna. Följ sedan kedjan bakåt mot gruvan.'],
    'Verkstäderna får tag i delar (B). Då kan fler laga sin mobil (D). Färre nya behövs (A), och då behövs mindre metall från gruvor (C).', 'Vad måste finnas innan någon kan laga en mobil?'),
  V('Ett chokladföretag skriver på sin webbplats: ”Alla våra bönder har det bra.” Du vill veta om det stämmer. Vilken källa är bäst att läsa också?', 'Intervjuer med bönder från flera byar',
    [['En ny film från samma chokladföretag','Vem har gjort filmen? Vad vill företaget att du ska tro?'],['En intervju med företagets bästa bonde','Vem har valt ut bonden? Räcker det med en enda person?']],
    ['Vem vinner på att meningen låter sann?','Leta efter en källa som inte kommer från företaget och som bygger på mer än en person.'],
    'Företaget vill sälja choklad. Därför behövs röster från andra. Flera bönder från olika byar visar mer än en person som någon har valt ut.')
];

/* ---------- Olika villkor i världen och FN (geografi-ak6-olika-villkor-fn) ---------- */
const W1 = [
  V('I en by saknar några elever glasögon och ser inte tavlan. Vad kan det leda till?', 'De lär sig mindre i skolan',
    [['De ser bättre efter ett tag','Blir ögonen bättre av att man inte har glasögon?'],['De får högre lön som vuxna','Är det bra eller dåligt för framtiden att missa det som står på tavlan?']],
    ['Vad gör läraren vid tavlan?','Tänk ett steg i taget: eleven ser inte, och då missar eleven …'],
    'Den som inte ser tavlan missar en del av undervisningen. Något som verkar litet kan alltså påverka skolan och framtiden.'),
  V('Vad är FN?', 'Ett samarbete mellan länder',
    [['Ett land i Europa','Finns FN på kartan som ett eget land?'],['Ett parti i riksdagen','Arbetar FN bara i Sverige eller i hela världen?']],
    ['Vad betyder ordet förenta i Förenta nationerna?','Nationer är ett annat ord för länder. Förenta betyder att de hör ihop.'],
    'FN betyder Förenta nationerna. Nästan alla länder i världen är med och samarbetar om fred, rättigheter och bättre villkor.'),
  V('Många i en by får ont i magen. Vad kan vara en orsak?', 'Det saknas toaletter',
    [['Det finns tvål hemma','Hjälper tvål till att sprida eller stoppa smitta?'],['Det finns en läkare','Gör en läkare fler sjuka eller fler friska?']],
    ['Vad kan göra att smitta kommer i vattnet?','Fundera på vart smutsen tar vägen om den inte tas om hand.'],
    'Utan toaletter kan bajs hamna i vattnet. Då sprids sjukdomar som ger ont i magen. Tvål och läkare hjälper mot det.'),
  T('En del av FN arbetar för barns rättigheter i hela världen. Vad heter den? Namnet börjar på U.', 'UNICEF', ['unicef','fn:s barnfond','barnfonden'],
    [['WHO','WHO arbetar med hälsa. Vilken del arbetar bara för barn?'],['WFP','WFP arbetar med mat. Vilken del arbetar bara för barn?']],
    ['Vilka delar av FN står det om i förklaringen?','Den kallas också FN:s barnfond. Namnet har sex bokstäver.'],
    'UNICEF är FN:s barnfond. Den arbetar för att barn ska få skola, vård och skydd.', 'Leta i förklaringen efter namnet på den del av FN som arbetar för barn.'),
  O('En by får elljus från solceller. Ordna vad som sedan kan hända.', ['Fler elever klarar skolan','Det blir ljust hemma på kvällen','Barnen kan läsa läxor efter middagen','Fler får utbildning till ett yrke'], 'BCAD',
    ['Vad är det första som ändras när byn får el?','Börja med ljuset. Sluta med det som händer när barnen har blivit stora.'],
    'Det blir ljust på kvällen (B). Då kan barnen läsa läxor (C), fler klarar skolan (A), och fler får utbildning till ett yrke (D).', 'Vad måste hända innan barnen kan läsa läxor på kvällen?'),
  V('Var finns det människor som har för lite pengar till mat och hyra?', 'I alla länder',
    [['I varma länder','Har klimatet något att göra med om alla har råd med hyran?'],['I små länder','Har alla det lika bra i ett stort land?']],
    ['Har alla det likadant i ett rikt land?','Tänk på att det finns skillnader både mellan länder och inom länder.'],
    'Fattigdom finns i alla länder, men hur vanligt det är skiljer sig mycket. Också i rika länder finns familjer som har för lite.'),
  V('En stor storm har förstört hus och vägar på en ö. Vad behöver människorna allra först?', 'Vatten, mat och tak',
    [['Datorer till skolan','Kan datorer användas om det inte finns hus och el?'],['En ny idrottshall','Är det något man behöver för att klara de första dagarna?']],
    ['Vad behöver en människa för att klara de närmaste dagarna?','Ordna sakerna efter hur länge man klarar sig utan dem.'],
    'Först behövs det som räddar liv: vatten, mat och någonstans att bo. Sedan kan man bygga upp skolor och vägar.'),
  V('FN hjälper länder att vaccinera barn. Vad är det bra för?', 'Det skyddar mot sjukdomar',
    [['Det gör dricksvattnet rent','Får man ett vaccin i vattnet eller i kroppen?'],['Det ger barnen mer mat','Vad är det kroppen lär sig av ett vaccin?']],
    ['Vad händer i kroppen när man får ett vaccin?','Kroppen lär sig att känna igen något farligt. Vad då?'],
    'Ett vaccin lär kroppen att skydda sig mot en viss sjukdom, till exempel mässling. Då blir färre barn sjuka.'),
  N('Världens länder bestämde de globala målen år 2015. De ska nås år 2030. Hur många år fick länderna på sig?', 15, [[30,'2030 är årtalet. Hur långt är det dit från 2015?'],[45,'Du har lagt ihop. Hur räknar man ut hur lång tid det är mellan två år?']],
    ['Hur långt är det från 2015 till 2020?','Räkna i steg: till 2020, till 2025 och till 2030.'],
    '2030 − 2015 = 15. Länderna fick 15 år på sig.')
];

const W2 = [
  V('En bonde får frön som klarar sig med lite regn. Vilken orsak till fattigdom kan det minska?', 'Dåliga skördar',
    [['Krig i landet','Har fröna något att göra med om det är fred?'],['Brist på läkare','Vad växer på åkern: mat eller läkare?']],
    ['Vad händer med vanliga växter när det blir torka?','Fröna klarar torka. Tänk på vad bonden då kan få ut av åkern.'],
    'Med frön som tål torka växer det något även under torra år. Då har familjen mat och kanske något att sälja.'),
  V('I en by hämtar flickorna vatten tre timmar varje dag. Sedan får byn en vattenkran. Vad kan det betyda för flickorna?', 'De får tid till skolan',
    [['De måste gå längre','Är kranen nära eller långt bort från byn?'],['De får mindre vatten','Ger en kran i byn mer eller mindre vatten?']],
    ['Vad gjorde flickorna förut under de tre timmarna?','Räkna ut hur mycket tid som blir över varje dag. Vad kan den användas till?'],
    'När vattnet finns i byn sparas tre timmar om dagen. Den tiden kan användas till skola, läxor och lek.'),
  V('En väg byggs till en by som ligger långt från sjukhuset. Hur kan vägen ge bättre hälsa?', 'Sjuka når vården snabbare',
    [['Alla sjukdomar försvinner','Kan en väg bota en sjukdom?'],['Trafiken ger renare luft','Blir luften renare eller smutsigare av bilar?']],
    ['Vad är problemet när någon i byn blir sjuk?','En väg botar ingen, men den ändrar hur lång tid något tar.'],
    'Vägen gör att sjuka kommer till sjukhuset i tid och att vårdpersonal kan resa till byn.'),
  N('År 2026 levde ungefär 10 av 100 människor i världen i extrem fattigdom. Tänk dig en grupp på 600 människor som är som hela världen. Hur många av dem är det?', 60, [[10,'Det är antalet i varje grupp på 100. Hur många sådana grupper finns i 600?'],[6000,'Kan det vara fler än alla i gruppen? Hur många hundra är 600?']],
    ['Hur många hundra finns det i 600?','I varje hundra är det 10 människor. Räkna hur många det blir med alla hundra.'],
    '600 är 6 hundra. 6 · 10 = 60 människor.'),
  T('Röda Korset är inget land och hör inte till FN. Det är många människor som arbetar tillsammans för ett mål. Vilket ord passar? Röda Korset är en …', 'organisation', ['organisationen','en organisation','hjälporganisation','frivilligorganisation'],
    [['myndighet','En myndighet styrs av staten. Gör staten det med Röda Korset?'],['förening','Det är nära. Vilket ord i ordlistan betyder nästan samma sak men används om större grupper?']],
    ['Vilket ord i ordlistan handlar om människor som arbetar tillsammans?','Ordet börjar på o.'],
    'Röda Korset är en organisation. Många som arbetar där är frivilliga och får ingen lön.', 'Titta i ordlistan. Vilket ord passar på en grupp med ett gemensamt mål?'),
  V('En skola utan lärare får tusen böcker. Varför räcker det inte?', 'Någon måste undervisa',
    [['Böcker går inte att läsa','Vad är det eleverna behöver hjälp med?'],['Tusen är för få','Skulle tvåtusen böcker lösa problemet utan lärare?']],
    ['Vad saknas fortfarande på skolan?','Tänk på hur du själv lärde dig läsa. Räckte boken?'],
    'Böcker hjälper, men eleverna behöver också en lärare. En insats måste passa ihop med problemet, och ofta behövs flera saker samtidigt.'),
  V('En tidning skriver: ”Hjälpen kom utifrån och räddade byn.” Men byborna hade själva byggt vägen och samlat in hälften av pengarna. Vad saknas i tidningen?', 'Det byborna gjorde själva',
    [['Hur vädret var den dagen','Skulle vädret ge en sannare bild av vad som hände?'],['Vad byn heter på engelska','Skulle namnet ändra hur läsaren ser på byborna?']],
    ['Vilka var med och gjorde arbetet?','Jämför tidningens mening med det som står efter ordet ”men”.'],
    'Tidningen berättar bara om hjälpen utifrån. Då tror läsaren att byborna inte gjorde något, fast de gjorde en stor del av arbetet.'),
  O('Ordna händelserna så att de blir en kedja av orsaker.', ['Föräldrarna får ingen lön','Fabriken i staden stänger','Det blir krig i landet','Familjerna har inte råd med medicin'], 'CBAD',
    ['Vilken händelse är början på allt?','Pröva med ordet ”därför” mellan händelserna.'],
    'Det blir krig (C). Därför stänger fabriken (B). Därför får föräldrarna ingen lön (A). Därför har familjerna inte råd med medicin (D).', 'Vad måste hända innan fabriken stänger? Vad är det sista som händer?'),
  V('I ett rikt land har en del familjer inte råd med vinterkläder. Vad visar det?', 'Det är olika inom länder',
    [['Landet är inte rikt längre','Kan ett land vara rikt även om alla inte har det bra?'],['Kläder är gratis där','Skulle familjerna sakna kläder om de var gratis?']],
    ['Har alla i ett land lika mycket pengar?','Ordet ”rikt” handlar om hela landet. Fundera på vad det inte berättar.'],
    'Att ett land är rikt betyder inte att alla som bor där har det bra. Skillnader finns både mellan länder och inom länder.')
];

const W3 = [
  V('En stad drabbas av översvämning. A: Man delar ut filtar. B: Man bygger en vall mot nästa översvämning. Hur skiljer sig insatserna?', 'A hjälper nu, B längre fram',
    [['A är alltid bättre än B','Vad händer nästa gång vattnet stiger om man bara har A?'],['B hjälper bara de rika','Vilka skyddas när vattnet hålls ute från staden?']],
    ['När gör varje insats nytta?','Tänk dig två dagar: dagen efter översvämningen och samma dag om fem år.'],
    'Filtar behövs direkt när människor fryser. En vall tar tid att bygga men kan skydda många gånger. Ofta behövs båda.'),
  V('Ett land har stora gruvor med diamanter. Ändå är många som bor där fattiga. Vilken förklaring är rimligast?', 'Pengarna går till några få',
    [['Diamanter är värdelösa','Skulle någon köpa diamanter om de inte var värda något?'],['Gruvor finns bara i rika länder','Vad står det i frågan om landet?']],
    ['Vem får pengarna när diamanterna säljs?','Landet tjänar pengar. Fundera på hur de delas.'],
    'Naturresurser kan ge ett land mycket pengar. Men om de går till några få ägare eller till krig märker de flesta inget av dem.'),
  N('År 1990 dog ungefär 93 av 1 000 barn i världen före fem års ålder. År 2024 var det ungefär 37. Hur många färre av 1 000 är det?', 56, [[130,'Du har lagt ihop talen. Hur räknar man ut hur mycket något har minskat?'],[64,'Kontrollera ental och tiotal. Hur långt är det från 37 till 93?']],
    ['Hur långt är det från 37 till 93?','Gå först från 37 till 40 och sedan från 40 till 93.'],
    '93 − 37 = 56. Det är 56 färre av 1 000 barn. Vaccin, vatten och bättre vård har hjälpt till.'),
  V('Tabellen visar hur många av 100 barn som går i skolan i två områden, påhittade för övningen. Vilken slutsats stämmer?', 'Norra har ökat mest',
    [['Södra har minskat','Jämför 80 och 82. Är det mer eller mindre?'],['Båda har ökat lika mycket','Räkna ut skillnaden för varje område.']],
    ['Hur mycket har varje område ändrats?','Räkna ut skillnaden mellan 2015 och 2025 på varje rad.'],
    'Norra har ökat från 60 till 85, alltså med 25. Södra har ökat från 80 till 82, alltså med 2.', TABELL('Barn i skolan, av 100', ['Område','2015','2025'], [['Norra','60','85'],['Södra','80','82']])),
  V('Någon säger: ”Allt blir bara sämre i världen.” Vilken uppgift talar emot det?', 'Extrem fattigdom har minskat',
    [['Flera länder har krig','Är det något som har blivit bättre?'],['En del barn går inte i skolan','Visar det att något har blivit bättre, eller att något återstår?']],
    ['Vilken av uppgifterna handlar om en förbättring?','Leta efter ordet som visar en ändring åt rätt håll.'],
    'Sedan 1990 har andelen som lever i extrem fattigdom minskat mycket. Det betyder inte att allt är bra, men det är fel att allt bara blir sämre.'),
  V('En organisation vill hjälpa en by. Den börjar med att fråga dem som bor där. Varför är det klokt?', 'De vet vad som behövs',
    [['De ska betala allt','Är det pengar eller kunskap man får genom att fråga?'],['De har skapat problemet','Hjälper det att leta efter någon att skylla på?']],
    ['Vem vet mest om hur livet i byn fungerar?','Tänk dig att någon byggde något på din skola utan att fråga elever och lärare.'],
    'De som bor på platsen vet vad som är viktigast och vad som fungerar där. Då används insatsen också längre.'),
  O('Ett land vill ge fler människor vård. Ordna insatserna efter hur snabbt de kan göra nytta. Börja med den snabbaste.', ['Utbilda nya läkare','Skicka en buss med sjuksköterskor','Bygga ett nytt sjukhus'], 'BCA',
    ['Vad kan göra nytta redan i morgon?','En läkare läser på universitetet i flera år. Ett hus kan byggas på kortare tid.'],
    'Bussen kan vara framme på en dag (B). Ett sjukhus tar kanske två eller tre år att bygga (C). Att utbilda läkare tar ännu längre tid (A), men behövs för att sjukhuset ska fungera.', 'Hur lång tid tar varje sak: dagar, några år eller många år?'),
  V('En film som ska samla in pengar visar bara ledsna barn som väntar på hjälp. Vad är problemet?', 'Den visar bara en sida',
    [['Den kan inte samla in något','Kan sådana filmer få människor att skänka pengar?'],['Barn får aldrig vara på film','Är det barnen eller sättet de visas på som är problemet?']],
    ['Vad får vi inte veta om barnen?','Tänk på allt annat som finns i deras liv: vänner, skola, lek och saker de är bra på.'],
    'Filmen gör att människorna verkar hjälplösa. Den visar inte vad de själva gör eller hur vardagen annars ser ut. Då blir bilden inte rättvis.'),
  T('FN tar inte ut skatt av människor. Vilka är det som betalar det mesta av FN:s arbete?', 'länderna', ['länder','medlemsländerna','medlemsländer','länderna som är med','medlemmarna','världens länder','medlemsstaterna'],
    [['fn','FN behöver få pengarna av någon annan. Vilka är med i FN?'],['kungen','En kung styr inte FN. Vilka är med i FN?']],
    ['Vilka är med i FN?','Det finns 193 medlemmar. Vad är de för något?'],
    'Länderna som är med betalar det mesta. Därför kan FN bara göra så mycket som länderna vill och har råd med.', 'Tänk på vilka som är medlemmar i FN. Det är de som betalar.')
];

omrade({ arskurs:'6', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak6-varifran-kommer-sakerna', spar:1, uppgift:S1[0] },
    { del:'geografi-ak6-varifran-kommer-sakerna', spar:1, uppgift:S1[8] },
    { del:'geografi-ak6-olika-villkor-fn', spar:1, uppgift:W1[2] },
    { del:'geografi-ak6-varifran-kommer-sakerna', spar:2, uppgift:S2[2] },
    { del:'geografi-ak6-olika-villkor-fn', spar:2, uppgift:W2[1] },
    { del:'geografi-ak6-varifran-kommer-sakerna', spar:2, uppgift:S2[6] },
    { del:'geografi-ak6-varifran-kommer-sakerna', spar:3, uppgift:S3[0] },
    { del:'geografi-ak6-olika-villkor-fn', spar:3, uppgift:W3[1] }
  ],
  delar:{
    'geografi-ak6-varifran-kommer-sakerna':{
      titel:'Varifrån kommer våra saker?',
      forklaring:[
        'Alla saker börjar i naturen. Skog, vatten och metaller är [[naturresurser|naturresurs]]. När man gör saker av dem kallas de [[råvaror|råvara]].',
        'Vägen från naturen till affären heter [[varukedja]]. En råvara blir till delar, delarna blir till en vara, och varan [[fraktas|transport]] och säljs. Ofta sker stegen i flera länder. En del länder har mycket av en råvara, och andra har många fabriker.',
        'Varje steg påverkar miljön och de människor som arbetar där. Det kan ge arbete och inkomster. Det kan också ge smutsigt vatten, låga löner eller farligt arbete. [[Hållbar utveckling|hållbar utveckling]] betyder att man tänker på miljö, människor och ekonomi samtidigt.',
        'Företag, länder och köpare kan alla göra något. Man kan ha bättre regler och löner, rena vatten, laga saker, [[återanvända]] och [[återvinna]]. Ingen kan lösa allt ensam.'
      ],
      exempel:{ titel:'Exempel: jag följer en blyertspenna', steg:[
        'Råvaror: trä från skogen, och grafit och lera från marken. Grafit är det svarta i pennan.',
        'Tillverkning: grafit och lera blandas och blir ett stift. Stiftet limmas in mellan två bitar trä.',
        'Transport: pennorna packas i lådor och fraktas till affärer.',
        'Miljö: skogen måste få nya träd. Människor: den som arbetar i damm behöver skydd.',
        'Slutsats: Även en liten sak har en lång väg, och varje steg påverkar något.'
      ] },
      ord:{
        'naturresurs':'Något i naturen som människor använder, till exempel vatten, skog och metaller.',
        'råvara':'En naturresurs som man gör saker av, till exempel trä eller kakaobönor.',
        'varukedja':'Alla steg från naturen till den färdiga varan i affären.',
        'transport':'Att flytta varor, till exempel med fartyg eller lastbil. Kallas också frakt.',
        'hållbar utveckling':'Att leva så att både miljön, människorna och ekonomin fungerar länge.',
        'återanvända':'Att använda samma sak igen i stället för att slänga den.',
        'återvinna':'Att göra nytt material av gamla saker, till exempel genom att smälta metall.',
        'malm':'Sten som innehåller metall.',
        'kooperativ':'En grupp som äger och bestämmer över något tillsammans.',
        'barnarbete':'Arbete som skadar barn eller hindrar dem från att gå i skolan.',
        'klimatpåverkan':'Hur mycket något bidrar till att klimatet blir varmare. Mäts ofta i kilo.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Följ en mobil från gruvan till affären. Berätta om minst två steg i varukedjan. Förklara hur ett av stegen påverkar miljön och hur ett av stegen påverkar människor. Föreslå också ett sätt att göra mobiler mer hållbara. Skriv 6–10 meningar.',
        checklista:['Jag berättar om minst två steg i varukedjan.','Jag skriver om både miljö och människor.','Jag har ett förslag och förklarar varför det hjälper.','Jag har skrivit 6–10 meningar.'],
        exempel:'En mobil innehåller metaller som bryts i gruvor. I gruvan …',
        modell:{
          1:'I en mobil finns metaller från gruvor. Gruvan kan skada naturen. Sedan sätts mobilen ihop i en fabrik. Många får arbete där, men de behöver bra lön och raster. Mitt förslag är att fler lagar sin mobil. Då behövs färre nya.',
          2:'En mobil börjar som malm i en gruva. När man bryter malm blir det stora hål och mycket avfall, och vattnet kan bli smutsigt. Metallerna fraktas sedan till fabriker. Där arbetar många människor, och det ger familjer en inkomst. Men en del har långa arbetsdagar och låg lön. Ett förslag är att göra mobiler som är enkla att laga. Då kan man använda dem längre, och färre nya behöver tillverkas.',
          3:'Mobilens varukedja går ofta genom många länder. I gruvor bryts malm, och det kan förstöra mark och vatten. Samtidigt ger gruvan arbete åt dem som bor nära. I fabriken sätts delarna ihop. Där är det viktigt med rimliga arbetstider och skydd mot farliga ämnen. Jag tycker att länder ska ha en regel om att det alltid ska finnas reservdelar. Då kan både köpare och verkstäder välja att laga. En nackdel är att fabrikerna kanske säljer färre mobiler, men fler kan få jobb med att laga dem.'
        }
      }
    },
    'geografi-ak6-olika-villkor-fn':{
      titel:'Olika villkor i världen och FN',
      forklaring:[
        'Människors [[levnadsvillkor]] är olika, både mellan länder och inom länder. [[Fattigdom|fattigdom]] är att inte ha det man behöver för att leva ett bra liv. [[Extrem fattigdom|extrem fattigdom]] är att leva på mindre än ungefär 3 dollar om dagen. Det gäller ungefär en av tio människor i världen.',
        'Fattigdom och ohälsa har orsaker: krig, torka, sjukdomar, smutsigt vatten, brist på skolor och att pengar delas ojämnt. Orsakerna hänger ofta ihop i en kedja.',
        '[[FN|fn]] är ett samarbete mellan 193 länder. UNICEF arbetar för barn, WHO för hälsa och WFP med mat. Länderna har också bestämt 17 [[globala mål|globala målen]].',
        'En bra [[insats]] bryter kedjan. Den kan göras av FN, av landet, av en [[organisation]] eller av människorna på platsen. Mycket har blivit bättre sedan 1990, men mycket återstår.'
      ],
      exempel:{ titel:'Exempel: Var bryts kedjan?', steg:[
        'I en fiskeby förstörs fisken av värmen innan den hinner säljas. Därför tjänar byborna lite pengar.',
        'Då har de inte råd med avgiften till skolan, och barnen slutar tidigt.',
        'Byborna och en organisation köper ett kylrum tillsammans. Nu håller sig fisken och kan säljas.',
        'Slutsats: Kylrummet bryter kedjan i början. Därför blir också resten bättre: mer pengar och fler barn i skolan.'
      ] },
      ord:{
        'levnadsvillkor':'Hur människor har det, till exempel med mat, bostad, skola och vård.',
        'fattigdom':'Att inte ha det man behöver för att leva ett bra liv.',
        'extrem fattigdom':'Att leva på mindre än ungefär 3 dollar om dagen.',
        'fn':'Förenta nationerna. Ett samarbete mellan nästan alla länder i världen.',
        'globala målen':'17 mål för en bättre värld som länderna i FN har bestämt.',
        'insats':'Något man gör för att hjälpa eller förbättra.',
        'organisation':'En grupp människor som arbetar tillsammans för ett mål.',
        'torka':'När det regnar för lite under lång tid.'
      },
      antal:8,
      spar:{ 1:W1, 2:W2, 3:W3 },
      skriv:{
        uppgift:'Klassen ska göra en podd som heter ”Så bryts kedjan”. Du skriver det som ska sägas.\n\nVälj en orsak till fattigdom eller ohälsa: smutsigt vatten, krig eller torka. Berätta vad den leder till och hur en insats kan hjälpa. Skriv 6–10 meningar.',
        checklista:['Jag har skrivit vilken orsak jag har valt.','Jag har skrivit minst två saker som den leder till.','Jag har skrivit om en insats och vem som gör den.','Jag har förklarat hur insatsen bryter kedjan.','Jag har skrivit 6–10 meningar.'],
        exempel:'Vi ska prata om torka. När det inte regnar …',
        modell:{
          1:'Vi ska prata om torka. När det inte regnar växer det för lite på åkrarna. Då får familjerna mindre mat och mindre pengar. Barnen kan bli hungriga och orkar inte lära sig i skolan. WFP hjälper skolor att servera mat. Då kommer barnen till skolan och orkar mer.',
          2:'Vi ska prata om smutsigt vatten. I en by kommer dricksvattnet från en damm som också djuren använder. Därför blir många sjuka. Den som är sjuk kan inte arbeta eller gå i skolan. Då får familjen mindre pengar. Byborna och en organisation bygger en vattenkran med rent vatten. Kranen bryter kedjan i början. Färre blir sjuka, och därför kan fler arbeta och gå i skolan.',
          3:'Vi ska prata om krig. När det blir krig förstörs vägar, skolor och sjukhus. Många måste flytta och förlorar sina jobb. Barnen kan missa flera år i skolan. Utan utbildning är det få jobb att välja på senare. UNICEF hjälper till med tillfälliga skolor och böcker, och lärare som själva har flytt undervisar. Skolan bryter kedjan eftersom barnen fortsätter att lära sig. Men insatsen tar inte bort själva kriget. Därför behövs också länder som arbetar för fred. En enda insats räcker sällan, men den kan betyda mycket för många.'
        }
      }
    }
  }
});

})();
/* === SLUT: hallbar-utveckling === */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 6: Geografins metoder och verktyg. Umeå, Visby och Borås: SMHI normalvärden 1991–2020. Málaga och Bilbao: AEMET, Debrecen: Ungerns vädertjänst, 1991–2020. Alla värden är avrundade. Sjövik, Solby och orten söder om ekvatorn är skrivna för övningen. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

/* Klimatdiagram: temperatur från −10 till 30 °C (vänster) och nederbörd från 0 till 200 mm (höger), fyra steg på båda axlarna. */
const MAN = ['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
const KLIM = (titel, t, p) => { const x0 = 36, x1 = 260, b = (x1 - x0) / 12, yB = 204, X = i => x0 + b * (i + .5), YT = v => yB - (v + 10) * 4, YP = v => yB - v * .8, n = v => String(v).replace('-', '−'), r = v => +v.toFixed(1); let s = '';
  for (let i = 0; i <= 4; i++) { const y = yB - i * 40, nolla = i === 1; s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="currentColor" stroke-width="${nolla ? 1.6 : .7}"${nolla || !i ? '' : ' stroke-dasharray="3 3"'}/><text x="${x0 - 5}" y="${y + 5}" text-anchor="end">${n(i * 10 - 10)}</text><text x="${x1 + 5}" y="${y + 5}">${i * 50}</text>`; }
  p.forEach((v, i) => { s += `<rect x="${r(X(i) - 6)}" y="${r(YP(v))}" width="12" height="${r(v * .8)}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1"/>`; });
  s += `<path d="M${t.map((v, i) => `${r(X(i))} ${r(YT(v))}`).join('L')}" fill="none" stroke="currentColor" stroke-width="2.5"/>` + t.map((v, i) => `<circle cx="${r(X(i))}" cy="${r(YT(v))}" r="3.2" fill="currentColor"/><text x="${r(X(i))}" y="${yB + 17}" text-anchor="middle">${MAN[i][0].toUpperCase()}</text>`).join('');
  return { figure:`<svg viewBox="0 0 300 226" role="img" aria-label="Klimatdiagram, ${esc(titel)}. Linjen visar temperatur på skalan till vänster. Staplarna visar nederbörd på skalan till höger. ${MAN.map((m, i) => `${m} ${n(t[i])} °C och ${p[i]} mm`).join(', ')}."><text x="0" y="13">${esc(titel)}</text><text x="0" y="32">linje: °C</text><text x="300" y="32" text-anchor="end">staplar: mm</text>${s}</svg>` }; };
const UMEA = KLIM('Umeå 1991–2020', [-6,-7,-3,2,8,13,16,15,10,4,-1,-4], [52,42,37,34,44,52,69,77,60,71,70,64]);
const VISBY = KLIM('Visby 1991–2020', [0,0,1,5,10,14,17,17,13,8,4,2], [43,35,28,25,29,42,61,57,48,54,55,56]);
const BORAS = KLIM('Borås 1991–2020', [-1,-1,1,6,11,15,17,16,12,7,3,0], [107,83,66,56,63,88,92,109,95,117,96,122]);
const T_MAL = [13,13,15,17,20,24,26,27,24,20,16,13], P_MAL = [62,56,66,41,23,4,0,3,25,61,77,88];
const T_DEB = [-1,1,6,12,17,20,22,22,17,11,6,0], P_DEB = [24,32,30,45,59,67,68,46,47,41,41,42];
const MALAGA = KLIM('Málaga i Spanien 1991–2020', T_MAL, P_MAL), DEBRECEN = KLIM('Debrecen i Ungern 1991–2020', T_DEB, P_DEB);
const SJOVIK = KLIM('Sjövik (skrivet för övningen)', [0,0,3,7,12,17,20,19,15,10,5,2], [90,70,60,50,50,60,80,100,120,150,130,110]);
const SOLBY = KLIM('Solby (skrivet för övningen)', [10,11,13,16,21,26,30,30,25,20,15,11], [100,80,60,40,20,10,0,0,30,70,100,120]);
const LANGT = KLIM('En ort (skriven för övningen)', [23,23,21,17,14,11,10,12,14,17,19,22], [50,45,55,60,75,90,85,75,65,60,60,55]);

const S1 = [
  V('Aram vill veta hur mycket det brukar regna i maj i Sjövik. Var i diagrammet ska Aram titta?', 'På den femte stapeln och skalan till höger',
    [['På linjens femte ring och skalan till vänster','Vad visar linjen: hur varmt det är eller hur mycket det regnar?'],['På den tredje stapeln och skalan till höger','Två månader börjar på M. Vilken månad är den tredje på året?']],
    ['Visas regn med linjen eller med staplarna?','Räkna månaderna från vänster. Vilket nummer har maj?'],
    'Staplarna visar hur mycket det brukar regna och snöa. Maj är den femte månaden. Man läser av stapelns höjd mot skalan till höger.', SJOVIK),
  N('Hur många millimeter nederbörd brukar det komma i Sjövik i oktober? Nederbörd är regn och snö.', 150,
    [[10,'Så många grader är det i oktober. Vilken skala hör till staplarna?'],[120,'Det är stapeln för september. Vilket nummer har oktober?'],[130,'Det är stapeln för november. Vilket nummer har oktober?']],
    ['Är det linjen eller staplarna som visar nederbörd?','Leta upp den tionde stapeln. Gå rakt åt höger från dess topp till skalan.'],
    'Oktober är den tionde månaden. Stapeln slutar vid strecket för 150 på skalan till höger. Det är 150 mm.', SJOVIK),
  V('Titta på staplarna för Málaga. Vilken årstid är torrast?', 'Sommaren',
    [['Vintern','Titta på staplarna för december och januari. Är de höga eller låga?'],['Hösten','Titta på staplarna för oktober och november. Är de höga eller låga?']],
    ['Betyder en låg stapel mycket eller lite nederbörd?','Leta efter tre staplar i rad som nästan inte syns.'],
    'I juni, juli och augusti syns staplarna nästan inte. Då kommer det nästan inget regn.', MALAGA),
  V('En morgon regnar det hårt i Umeå och det är 4 grader. Är det väder eller klimat?', 'Väder, för det gäller en viss dag',
    [['Klimat, för det gäller en viss ort','Klimat gäller också en ort. Men hur lång tid måste man mäta för att säga något om klimatet?'],['Klimat, för man har mätt temperaturen','Man mäter både när man beskriver väder och klimat. Hur lång tid gäller det här?']],
    ['Handlar det om en enda dag eller om många år?','Klimat är hur det brukar vara. Säger en morgon hur det brukar vara?'],
    'Väder är hur det är ute just nu eller en viss dag. Klimat är hur vädret brukar vara under många år.'),
  V('När det är kallare än 0 grader kommer nederbörden oftast som snö. Vilka månader snöar det troligen mest i Umeå?', 'Januari och februari',
    [['April och maj','Var ligger linjen de månaderna: över eller under strecket för 0?'],['Juli och augusti','Staplarna är höga då. Men hur varmt är det?']],
    ['Vilken del av diagrammet visar hur varmt det är?','Leta upp strecket för 0 på skalan till vänster. Vilka ringar ligger långt under det?'],
    'I januari är medeltemperaturen ungefär −6 grader och i februari ungefär −7 grader. Då kommer nederbörden oftast som snö.', UMEA),
  T('I ett klimatdiagram räknas regn, snö och hagel ihop. Vad kallas de med ett gemensamt ord?', 'nederbörd', ['nederbörden','neder börd','nederbord','nedebörd'],
    [['väder','I ordet väder ingår också vind och sol. Vilket ord gäller bara det som faller från molnen?'],['regn','Regn är en del. Vilket ord passar för både regn och snö?'],['vatten','Snö och hagel blir vatten. Men vad heter det som faller från molnen?']],
    ['Vad har regn, snö och hagel gemensamt?','De faller alla neråt. Ordet börjar med samma tanke.'],
    'Allt vatten som faller från molnen kallas nederbörd. Det mäts i millimeter.', 'Tänk på åt vilket håll regn och snö rör sig. Vilket ord börjar så?'),
  O('Lova vill läsa av hur varmt det brukar vara i juli. Ordna det Lova gör i diagrammet.', ['Läser av talet på skalan.','Följer en vågrät linje till skalan för grader.','Hittar bokstaven för den sjunde månaden.','Går rakt upp till ringen på linjen.'], 'CDBA',
    ['Var börjar man: vid månaden eller vid skalan?','Börja längst ner i diagrammet. Åt vilket håll går man sedan?'],
    'Först hittar Lova månaden (C). Sedan går Lova upp till ringen (D) och åt sidan till skalan (B). Till sist läser Lova av talet (A).', 'Kan man läsa av ett tal innan man vet vilken ring det gäller?'),
  N('Hur många grader varmare är det i juli än i januari i Solby?', 20,
    [[40,'Du har lagt ihop talen. Vad räknar man ut när man frågar hur mycket varmare?'],[30,'Så varmt är det i juli. Hur varmt är det i januari?'],[100,'Du har läst en stapel. Vad visar temperaturen?']],
    ['Vilken skala hör till linjen?','Läs av den första och den sjunde ringen. Jämför sedan talen.'],
    'I januari är det 10 grader och i juli 30 grader. Skillnaden är 30 − 10 = 20 grader.', SOLBY),
  V('Talen i ett klimatdiagram är medelvärden, alltså genomsnitt, för 30 år. Varför räcker det inte med ett enda år?', 'Ett enda år kan vara ovanligt varmt eller torrt.',
    [['Ett enda år har för få månader att mäta.','Hur många månader har ett år? Räcker de till tolv staplar?'],['Ett enda år går inte att mäta med termometer.','Man mäter varje dag. Men är alla år lika?']],
    ['Är alla somrar lika varma?','Tänk på två somrar efter varandra. Kan den ena vara mycket regnigare?'],
    'Vädret är olika från år till år. Med medelvärden för 30 år ser man hur det brukar vara.')
];
const S2 = [
  V('Jämför diagrammen för Visby och Borås. Vad skiljer orterna åt mest?', 'Hur mycket nederbörd de får',
    [['Hur varmt det är på sommaren','Läs av linjerna för juli. Hur stor är skillnaden?'],['Vilken årstid som är kallast','Titta när linjerna är lägst. Är det olika årstider?']],
    ['Vilket liknar varandra mest: linjerna eller staplarna?','Jämför januari på båda. Läs först av linjen och sedan stapeln.'],
    'Linjerna är nästan lika. Men Borås får ungefär dubbelt så mycket nederbörd som Visby. I januari är det 107 mm mot 43 mm.', { figure: VISBY.figure + BORAS.figure }),
  V('Majs är en växt som odlas mycket runt Debrecen. Den växer på sommaren. Varför passar klimatet där?', 'Det kommer mest regn när det är som varmast.',
    [['Det kommer mest regn när det är som kallast.','Vilka staplar är högst? Vad visar linjen just då?'],['Det kommer lika mycket regn i alla månader.','Jämför stapeln för januari med stapeln för juli. Är de lika höga?']],
    ['Vad behöver en växt när den växer?','Leta upp de två högsta staplarna. Var ligger linjen i de månaderna?'],
    'I juni och juli kommer mest regn, och då är det också varmt. Växterna får både värme och vatten när de växer.', DEBRECEN),
  V('Ett av diagrammen visar en ort vid Medelhavet. Det andra visar en ort långt från havet. Vilket visar orten vid Medelhavet?', 'Diagram A, för sommaren är torr och vintern mild',
    [['Diagram B, för sommaren är varm och regnig där','Hur brukar somrarna vara vid Medelhavet: torra eller regniga?'],['Diagram B, för vintern är kall och ganska torr','Vad gör havet med vintern?']],
    ['Hur är somrar och vintrar vid Medelhavet?','Titta först på staplarna i mitten. Titta sedan på linjen i januari.'],
    'I diagram A är staplarna nästan borta på sommaren, och i januari är det ungefär 13 grader. Så är klimatet vid Medelhavet.', { figure: KLIM('Diagram A', T_MAL, P_MAL).figure + KLIM('Diagram B', T_DEB, P_DEB).figure }),
  N('Tabellen visar sommarmånaderna i Umeå. Hur många millimeter nederbörd kommer det sammanlagt under de tre månaderna?', 198,
    [[121,'Du har lagt ihop två månader. Hur många sommarmånader står i tabellen?'],[146,'Du har lagt ihop två månader. Hur många sommarmånader står i tabellen?'],[66,'Det är medelvärdet för en månad. Vad betyder ordet sammanlagt?'],[44,'Du har räknat ihop graderna. Vilken kolumn visar nederbörden?']],
    ['Vilken kolumn visar nederbörden?','Lägg ihop två av månaderna först. Lägg sedan till den tredje.'],
    '52 + 69 + 77 = 198 mm.', TABELL('Umeå, medelvärden 1991–2020', ['Månad','Temperatur','Nederbörd'], [['Juni','13 °C','52 mm'],['Juli','16 °C','69 mm'],['Augusti','15 °C','77 mm']])),
  N('En klass mäter regnet i juli fyra år i rad. Det blir 20 mm, 80 mm, 50 mm och 70 mm. Vad är medelvärdet i millimeter?', 55,
    [[220,'Så mycket regnade det alla år ihop. Hur många år ska det delas på?'],[50,'Räknade du mitt emellan det minsta och det största? Alla fyra åren ska vara med. Vad blir summan?'],[44,'Du har delat med 5. Hur många år mätte klassen?']],
    ['Hur mycket regnade det alla åren ihop?','Lägg ihop de fyra talen. Dela sedan summan på antalet år.'],
    '20 + 80 + 50 + 70 = 220. 220 / 4 = 55 mm. Det regnade aldrig just 55 mm, men så mycket blir det i genomsnitt.'),
  V('I Visby ligger linjen över alla staplar i maj. Pim säger: ”Då är det mer värme än regn.” Vad är fel?', 'Linjen och staplarna har olika skalor.',
    [['Linjen ska alltid ligga under staplarna.','Finns det någon sådan regel? Titta på talen till vänster och till höger.'],['Staplarna visar regn för ett helt år.','Hur många staplar finns det? Vad visar varje stapel?']],
    ['Går det att jämföra grader med millimeter?','Läs vad som står överst till vänster och överst till höger.'],
    'Linjen läses i grader på skalan till vänster. Staplarna läses i millimeter på skalan till höger. Grader och millimeter går inte att jämföra. Att linjen ligger högst beror bara på hur skalorna är ritade.', VISBY),
  O('Så görs ett klimatdiagram. Ordna arbetet.', ['Räknar ut ett medelvärde för varje månad.','Mäter temperatur och nederbörd i 30 år.','Ritar staplar och en linje.','Väljer skalor där de högsta talen får plats.'], 'BADC',
    ['Vad måste finnas innan man kan räkna?','Kan man välja skala innan man vet hur stora talen är?'],
    'Först mäter man i många år (B). Sedan räknar man ut medelvärden (A). När man vet talen väljer man skalor (D) och ritar (C).', 'Vad behöver man veta innan man bestämmer hur hög skalan ska vara?'),
  V('I ett klimatdiagram är linjen nästan rak och vågrät från januari till december. Vad vet du om platsen?', 'Det är ungefär lika varmt hela året.',
    [['Det regnar ungefär lika mycket varje månad.','Vad visar linjen: temperatur eller nederbörd?'],['Det är ungefär 0 grader hela året.','Vågrät betyder att linjen inte ändras. Måste den ligga vid 0?']],
    ['Vad betyder det när linjen går uppåt eller neråt?','Tänk på var på jorden det inte är någon stor skillnad mellan sommar och vinter.'],
    'Linjen visar temperaturen. Är den vågrät ändras temperaturen nästan inte. Så kan det vara nära ekvatorn, linjen mitt runt jorden.'),
  V('Ella ska åka till Umeå i övermorgon och undrar vilka kläder som behövs. Vad hjälper Ella mest?', 'En väderprognos för dagen då Ella åker',
    [['Ett klimatdiagram för de senaste 30 åren','Det visar hur det brukar vara. Vad vill Ella veta om just den dagen?'],['En tabell med årets medeltemperatur i Umeå','Är det lika varmt i januari som i juli? Vad säger ett enda tal för hela året?']],
    ['Gäller frågan en viss dag eller hur det brukar vara?','Skilj på väder och klimat. Vilket av dem behöver Ella veta?'],
    'Ella behöver veta vädret en viss dag. Det visar en prognos. Klimatdiagrammet visar bara vad som är vanligt i månaden.')
];
const S3 = [
  V('En klass vill cykla på Gotland nästa år. Månadens medeltemperatur ska vara minst 10 grader. Det ska regna så lite som möjligt. Vilken månad passar bäst enligt diagrammet?', 'Maj',
    [['April','Stapeln är lägst då. Men klarar april kravet på värme?'],['Juli','Då är det varmt nog. Men finns det en månad med mindre regn som också klarar 10 grader?']],
    ['Vilka två krav ska månaden klara?','Stryk först alla månader under 10 grader. Jämför sedan staplarna som är kvar.'],
    'I april regnar det minst, men då är det bara ungefär 5 grader. Av månaderna med minst 10 grader har maj den lägsta stapeln.', VISBY),
  V('SMHI har räknat ut medelvärden för två perioder på 30 år. I Sverige var det ungefär 1 grad varmare 1991–2020 än 1961–1990. Vad visar det?', 'Klimatet har blivit varmare mellan perioderna.',
    [['Varje år har varit varmare än året före.','Ett medelvärde döljer enskilda år. Kan ett år i den senare perioden ha varit kallt?'],['Vädret har varit ovanligt varmt ett enda år.','Kan ett enda år ändra ett medelvärde för 30 år så mycket?']],
    ['Handlar 30 år om väder eller om klimat?','Tänk på vad ett medelvärde säger, och vad det inte säger om ett enda år.'],
    'Medelvärden för 30 år beskriver klimatet. När de skiljer sig har klimatet ändrats. Enskilda år kan ändå vara kalla.'),
  V('Diagrammet visar en ort som inte ligger i Europa. Hur kan man se det?', 'Det är kallast i juli och varmast i januari.',
    [['Det regnar varje månad hela året.','Det gör det på många platser i Europa också. Vad visar linjen?'],['Det är aldrig under 0 grader på vintern.','Så är det i Málaga också. När på året är det kallast här?']],
    ['När är det sommar i Europa?','Följ linjen från januari till december. Var är den lägst?'],
    'I Europa är det varmast i juli eller augusti. Här är det tvärtom. Orten ligger söder om ekvatorn, till exempel i Australien. Där är det vinter i juli.', LANGT),
  N('Medelvärdet för regnet i maj under fyra år är 50 mm. De tre första åren kom det 40 mm, 70 mm och 30 mm. Hur många millimeter kom det fjärde året?', 60,
    [[50,'Det är medelvärdet. Hur mycket måste det ha regnat alla fyra åren ihop?'],[140,'Så mycket kom det på tre år. Hur mycket ska det bli på fyra år?'],[200,'Så mycket kom det på alla fyra åren. Hur mycket kom de tre första?'],[10,'Du har jämfört 50 med ett av åren. Hur mycket ska alla fyra åren bli ihop?']],
    ['Hur mycket regnade det alla fyra åren ihop?','Fyra år med 50 mm i genomsnitt blir 4 · 50. Dra bort det som kom de tre första åren.'],
    'Alla fyra åren ihop blir 4 · 50 = 200 mm. De tre första blir 40 + 70 + 30 = 140 mm. 200 − 140 = 60 mm.'),
  V('Vilken slutsats kan man inte dra av diagrammet för Umeå?', 'Det kommer att regna den 15 augusti nästa år.',
    [['Augusti har oftast mer nederbörd än april.','Jämför staplarna för de två månaderna. Vad visar de?'],['November brukar vara kallare än oktober.','Följ linjen från oktober till november. Åt vilket håll går den?']],
    ['Vilken mening handlar om en enda dag?','Diagrammet visar hur det brukar vara. Vad kan det inte säga?'],
    'Diagrammet visar klimatet, alltså hur det brukar vara. Det kan inte säga hur vädret blir en viss dag.', UMEA),
  V('Två orter har samma medeltemperatur för hela året. Vad får man inte veta om man bara jämför den?', 'Hur olika sommar och vinter är på orterna',
    [['Vilken av orterna som är varmast ett vanligt år','Det är just det årets medeltemperatur visar. Titta på januari och juli. Vad skiljer?'],['Om orterna har mätt lika många år i rad','Det kan vara bra att veta. Men vad visar tabellen som medeltemperaturen döljer?']],
    ['Vad är lika och vad är olika i tabellen?','Räkna ut skillnaden mellan juli och januari för varje ort.'],
    'Båda orterna har 8 grader för hela året. Men i ort 1 skiljer det 28 grader mellan januari och juli. I ort 2 skiljer det bara 10 grader. Därför behövs ett värde för varje månad.',
    TABELL('Två orter (skrivet för övningen)', ['Ort','Hela året','Januari','Juli'], [['Ort 1','8 °C','−6 °C','22 °C'],['Ort 2','8 °C','3 °C','13 °C']])),
  V('Ett resebolag gör reklam för Málaga med tabellen. Bolaget skriver: ”Här regnar det nästan aldrig!” Vad är problemet?', 'Tabellen visar bara de torraste månaderna.',
    [['Tabellen visar millimeter i stället för liter.','Nederbörd mäts alltid i millimeter. Vilka månader har bolaget valt?'],['Tabellen visar klimatet i stället för vädret.','Det är rätt att visa klimatet. Men hur mycket av året visas?']],
    ['Hur många månader finns med, och vilka är det?','Tänk på klimatet vid Medelhavet. När på året kommer regnet?'],
    'I Málaga är sommaren torr, men på vintern kommer det ofta regn. I december är det ungefär 88 mm. Den som bara visar tre månader kan lura läsaren.',
    TABELL('Nederbörd i Málaga 1991–2020', ['Månad','Nederbörd'], [['Juni','4 mm'],['Juli','0 mm'],['Augusti','3 mm']])),
  O('Ordna orterna efter hur stor skillnad det är mellan januari och juli. Börja med den största skillnaden.', ['Bilbao: 10 grader i januari, 21 i juli','Umeå: −6 grader i januari, 16 i juli','Málaga: 13 grader i januari, 26 i juli','Visby: 0 grader i januari, 17 i juli'], 'BDCA',
    ['Räcker det att titta på vem som är varmast i juli?','Räkna ut skillnaden för varje ort. För Umeå går du först upp till 0 och sedan vidare.'],
    'Umeå har 22 graders skillnad (B), Visby 17 (D), Málaga 13 (C) och Bilbao 11 (A).', 'Har du räknat skillnaden för varje ort, eller har du ordnat efter hur varmt det är?'),
  V('I två klimatdiagram slutar stapeln för juli precis mitt på skalan. I diagram A går skalan till 100 mm. I diagram B går den till 200 mm. Var kommer det mest regn i juli?', 'I ort B, för mitten av skalan är 100 mm där',
    [['I ort A, för 50 mm är hälften av hela skalan','Räkna ut mitten på båda skalorna. Vilket tal är störst?'],['Lika mycket, för staplarna är lika höga på pappret','Höjden är lika. Men betyder den samma sak på båda skalorna?']],
    ['Vad betyder mitten på varje skala?','Räkna ut hälften av 100 och hälften av 200.'],
    'I diagram A är mitten 50 mm. I diagram B är den 100 mm. Man måste alltid läsa skalan innan man jämför två diagram.')
];

omrade({ arskurs:'6', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak6-klimatdiagram', spar:1, uppgift:S1[1] },
    { del:'geografi-ak6-klimatdiagram', spar:1, uppgift:S1[3] },
    { del:'geografi-ak6-klimatdiagram', spar:2, uppgift:S2[0] },
    { del:'geografi-ak6-klimatdiagram', spar:2, uppgift:S2[4] },
    { del:'geografi-ak6-klimatdiagram', spar:3, uppgift:S3[0] },
    { del:'geografi-ak6-klimatdiagram', spar:3, uppgift:S3[2] }
  ],
  delar:{
    'geografi-ak6-klimatdiagram':{
      titel:'Läsa klimatdiagram',
      forklaring:[
        'Ett [[klimatdiagram]] visar två saker för varje månad: [[temperatur]] och [[nederbörd]]. Linjen visar temperaturen i grader. Staplarna visar nederbörden i [[millimeter]].',
        'Diagrammet har två [[skalor|skala]]. Linjen läser du mot skalan till vänster. Staplarna läser du mot skalan till höger. Månaderna står längst ner med sin första bokstav.',
        'Talen är [[medelvärden|medelvärde]] för 30 år. Därför visar diagrammet [[klimatet|klimat]], alltså hur det brukar vara. Det visar inte [[vädret|väder]] en viss dag.',
        'När du jämför två orter kan du fråga: Var är vintern kallast? Hur stor är skillnaden mellan sommar och vinter? När på året kommer regnet? Kontrollera först att skalorna är lika.'
      ],
      exempel:{ titel:'Exempel: så läser jag av mars i Borås', steg:[
        'Mars är den tredje månaden. Jag räknar bokstäverna från vänster: J, F, M.',
        'Ringen på linjen ligger strax över 0 på skalan till vänster. Det är ungefär 1 grad.',
        'Stapeln slutar mellan 50 och 100 på skalan till höger. Det är ungefär 65 mm.',
        'Jag svarar med enhet: I mars är det ungefär 1 °C och 65 mm nederbörd.'
      ] },
      ord:{
        'klimatdiagram':'Ett diagram som visar temperatur och nederbörd för varje månad.',
        'temperatur':'Hur varmt eller kallt det är. Mäts i grader (°C).',
        'nederbörd':'Regn, snö och hagel. Mäts i millimeter (mm).',
        'millimeter':'En tiondels centimeter. 10 mm nederbörd är ett lager vatten som är 1 cm högt.',
        'skala':'Raden med tal vid sidan av diagrammet.',
        'medelvärde':'Alla värden läggs ihop och delas på hur många de är. Kallas också genomsnitt.',
        'klimat':'Hur vädret brukar vara på en plats under många år.',
        'väder':'Hur det är ute just nu eller en viss dag.',
        'prognos':'En beskrivning av hur vädret troligen blir.',
        'ekvatorn':'En tänkt linje mitt runt jorden. Söder om den är det vinter i juli.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'I Umeå är det ungefär −6 grader i januari och 16 grader i juli. Nederbörden är 52 mm i januari och 69 mm i juli. I Málaga i Spanien är det ungefär 13 grader i januari och 26 grader i juli. Nederbörden är 62 mm i januari och 0 mm i juli. Jämför klimatet på orterna. Skriv 6–10 meningar.',
        checklista:['Jag jämför temperaturen på båda orterna.','Jag jämför nederbörden på båda orterna.','Jag använder minst tre av talen med enhet.','Jag har skrivit 6–10 meningar.'],
        exempel:'I januari är det kallare i Umeå än i Málaga. Där är det … grader, och i Málaga …',
        modell:{
          1:'I januari är det −6 grader i Umeå. I Málaga är det 13 grader. Málaga är varmare också i juli. I Umeå regnar det 69 mm i juli. I Málaga kommer det 0 mm regn i juli. Málaga har alltså en torrare sommar än Umeå.',
          2:'Umeå har mycket kallare vinter än Málaga. I januari är det −6 grader i Umeå men 13 grader i Málaga. I juli är det 16 grader i Umeå och 26 grader i Málaga. Nederbörden är också olika. I Umeå kommer det mer i juli än i januari. I Málaga är det tvärtom, för där är juli helt torr.',
          3:'Båda orterna är varmast i juli, men skillnaden mellan sommar och vinter är olika stor. I Umeå skiljer det 22 grader mellan januari och juli. I Málaga skiljer det bara 13 grader. Umeå ligger mycket längre norrut och har vinter med minusgrader. Därför kommer nederbörden i januari oftast som snö där. I Málaga är vintern mild, och då regnar det. I juli kommer det 69 mm i Umeå men 0 mm i Málaga. Málaga har alltså ett typiskt medelhavsklimat med torr sommar.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografins-metoder-och-verktyg === */
