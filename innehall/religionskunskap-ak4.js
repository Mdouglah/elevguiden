/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 4: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const FARET = TEXT('Det borttappade fåret', 'I Bibeln berättar Jesus om en herde. En herde vaktar får.', 'Herden har hundra får. En kväll saknas ett. Herden lämnar de andra och letar. Till slut hittar herden fåret och bär hem det. Herden blir så glad att grannarna bjuds in.');
const FOTTER = TEXT('Kvällen före', 'I Bibeln berättas om Jesus sista kväll med sina vänner. De ska äta tillsammans. Vägarna är dammiga, och alla har smutsiga fötter.',
  'På den tiden var det ofta en tjänare som tvättade gästernas fötter. Men nu reser sig Jesus. Han hämtar vatten och en handduk. Sedan tvättar han vännernas fötter, en efter en.',
  'Petrus blir förvånad. Ska Jesus, som är deras lärare, göra det här? Jesus säger att de ska göra likadant mot varandra.');
const SACK = TEXT('Mannen i trädet', 'I Bibeln berättas om Sackaios. Han samlar in skatt och är rik. Många tycker illa om honom, för han tar mer betalt än reglerna säger.',
  'En dag kommer Jesus till staden. Sackaios är kort och ser inget. Därför klättrar han upp i ett träd. Jesus stannar under trädet och vill följa med honom hem.',
  'Människorna muttrar. Varför går Jesus till just honom? Men Sackaios ändrar sig. Han lovar att ge hälften av det han äger till de fattiga. Han ska också betala tillbaka det han har tagit.');

const K1 = [
  V('Elsa vill läsa en berättelse om Jesus. I vilken del av Bibeln ska Elsa leta?', 'Nya testamentet',
    [['Gamla testamentet','Vilken tid handlar den delen om, enligt tabellen?'],['Lika mycket i båda delarna','Titta på båda raderna. Var står Jesus namn?']],
    ['Vad handlar varje del om?','Läs den mittersta kolumnen, en rad i taget.'],
    'Tabellen visar att Nya testamentet handlar om Jesus och de första kristna.',
    TABELL('Bibelns två delar', ['Del','Handlar om','Läses av'], [['Gamla testamentet','tiden före Jesus','judar, kristna'],['Nya testamentet','Jesus, de första kristna','kristna']])),
  V('Många kristna ser herden som en bild av Gud. Vad kan berättelsen då vilja säga?', 'Varje människa är viktig.',
    [['Man ska alltid ha många djur.','Tänk på att herden är en bild av Gud. Vad är fåren då en bild av?'],['Den som går bort får klara sig själv.','Vad gjorde herden när ett får saknades?']],
    ['Om herden är en bild av Gud, vad är fåren då?','Tänk på hur mycket ett enda får betyder för herden.'],
    'Herden letar efter ett enda får, fast det finns många andra. Många kristna tänker att Gud bryr sig om varje människa på samma sätt.', FARET),
  V('Kärleksbudet säger att man ska älska sin nästa. Vem menas med ordet ”nästa”?', 'Alla människor man möter',
    [['Bara den egna familjen','Kärleksbudet är större än så. Vilka fler kan man vara snäll mot?'],['Den som står näst på tur','Ordet låter så. Men handlar budet om en kö?']],
    ['Vilka kan man möta under en dag?','”Nästa” är ett gammalt ord i Bibeln. Det betyder inte tur i en kö.'],
    'I Bibeln betyder ”nästa” en medmänniska. Det kan vara vem som helst, även någon man inte känner.'),
  V('Ett barn är nytt i kyrkans barnkör och känner ingen. Vad passar bäst med kärleksbudet?', 'Tomas hälsar och visar var man sitter.',
    [['Tomas väntar tills barnet säger något.','Hur känns det att vara ny och vänta själv? Vad kan Tomas göra?'],['Tomas sjunger högt så att alla hör.','Vem hjälper det? Vad behöver barnet som är nytt?']],
    ['Vad säger kärleksbudet om andra människor?','Tänk på hur du själv vill bli mött när du är ny.'],
    'Kärleksbudet säger att man ska älska sin nästa som sig själv. Tomas gör något som hjälper det nya barnet.'),
  T('Många kristna tänder ett ljus på söndagen, fyra söndagar i rad. De väntar på julen. Vad kallas den tiden?', 'advent', ['adventstiden','adventet','adventstid'],
    [['jul','Julen är det man väntar på. Vad kallas tiden före?'],['fastan','Fastan är före påsken. Vad kallas tiden före julen?']],
    ['Vad kallas ljusstaken med fyra ljus?','Ordet börjar på a.'],
    'Tiden heter advent. Den börjar fyra söndagar före jul.', 'Tänk på december. Vad kallas de fyra söndagarna före jul?'),
  V('Det är tre veckor kvar till påsk. Jonas är kristen och äter inget kött just nu. Jonas gör sig redo för påsken. Vilken tid på kyrkoåret är det?', 'Fastan',
    [['Pingsten','Pingsten firas sju veckor efter påsk. Är påsken redan förbi här?'],['Advent','Vilken högtid väntar man på under advent?']],
    ['Har påsken varit, eller ska den komma?','Tänk på vad Jonas gör med maten. Vad kallas en tid när man avstår från något?'],
    'Fastan kommer före påsk. En del kristna avstår från viss mat då. Andra ber mer eller gör inget särskilt.'),
  O('I Bibeln berättas om den första påsken. Ordna det som händer.', ['Jesus dör på ett kors.','Jesus äter en måltid med sina vänner.','Några kvinnor går till graven. Den är tom.'], 'BAC',
    ['Vad gör vännerna medan de ännu är tillsammans?','Börja med måltiden. Fundera sedan på när en grav kan vara med i berättelsen.'],
    'Först äter de tillsammans (B). Sedan dör Jesus (A). Därefter är graven tom (C). Många kristna tror att Jesus uppstod, alltså blev levande igen.', 'När behövs en grav i berättelsen?'),
  V('Vad visar tabellen?', 'Samma högtid kan firas på olika sätt.',
    [['Kyrkorna firar helt olika högtider.','Läs rubriken. Vilken högtid gäller alla raderna?'],['Bara en av kyrkorna firar påsk.','Hur många rader i tabellen handlar om påsken?']],
    ['Vilken högtid handlar alla rader om?','Jämför raderna. Vad är lika, och vad är olika?'],
    'Alla tre firar påsk. Men de gör det på olika sätt. Det finns många olika kyrkor i kristendomen.',
    TABELL('Påsk i tre kyrkor', ['Kyrka','Vanligt på påsken'], [['Ortodox kyrka','röda ägg och gudstjänst på natten'],['Katolsk kyrka','ett stort ljus tänds i mörkret'],['Svenska kyrkan','glada psalmer och gula blommor']])),
  V('Många kyrkor har ett kors på taket eller på väggen. Vad påminner korset om?', 'Berättelsen om Jesus',
    [['Hur gammalt huset är','Nya kyrkor kan också ha ett kors. Vem är viktig för många kristna?'],['Vem som har byggt huset','Korset finns på kyrkor i hela världen. Vem är viktig för många kristna?']],
    ['Vad berättar Bibeln om ett kors?','Tänk på vad som händer i berättelsen om påsken.'],
    'I Bibeln berättas att Jesus dog på ett kors. Därför har korset blivit kristendomens symbol.')
];
const K2 = [
  V('Varför blir Petrus förvånad?', 'Jesus gör ett arbete som tjänare brukade göra.',
    [['Jesus vill äta innan de har tvättat sina fötter.','Vad gör Jesus med vattnet och handduken?'],['Jesus ber Petrus att tvätta de andras fötter åt honom.','Vem är det som tvättar i berättelsen?']],
    ['Vem brukade tvätta fötter på den tiden?','Jämför det vanliga med det som Jesus gör.'],
    'Jesus var deras lärare. Ändå gjorde han det som en tjänare brukade göra. Det väntade sig inte Petrus.', FOTTER),
  V('Vad kan berättelsen vilja lära den som läser?', 'Även en ledare ska hjälpa andra.',
    [['En ledare ska få hjälp av alla andra.','Vem får hjälp, och vem ger hjälp i berättelsen?'],['Fötterna måste vara rena när man äter.','Det händer i berättelsen. Men vad säger Jesus att vännerna ska göra sedan?']],
    ['Vad säger Jesus att vännerna ska göra mot varandra?','Tänk på vem Jesus är för dem. Och vad gör han?'],
    'Jesus är lärare och ledare, men han hjälper de andra. Många kristna ser det som ett exempel att följa.', FOTTER),
  V('Många kristna hoppas att döden inte är slutet. Vilken högtid hör den tanken mest ihop med?', 'Påsken',
    [['Julen','Vad i livet handlar julens berättelse om, början eller slutet?'],['Advent','Under advent väntar man. Vad är det man väntar på?']],
    ['I vilken berättelse är en grav tom?','Tänk på vad som firas vid varje högtid.'],
    'På påsken firar många kristna att Jesus uppstod. Det ger dem hopp. Därför är påsken den viktigaste högtiden för många.'),
  V('En ortodox kyrka och Svenska kyrkan ligger på samma gata. De firar ofta påsk på olika dagar. Varför?', 'De räknar datumet med olika kalendrar.',
    [['De firar olika händelser i Bibeln på påsken.','Båda firar att Jesus uppstod. Vad kan då vara olika?'],['De vill inte fira påsk på samma gata samtidigt.','Kyrkor kan fira samtidigt. Hur vet man vilken dag det är påsk?']],
    ['Hur bestämmer man vilken dag påsken är?','Påsken har inget fast datum. Den räknas ut varje år.'],
    'De firar samma sak. Men de flesta ortodoxa kyrkor räknar ut påsken med en äldre kalender. Några år blir det samma dag.'),
  V('Jämför raderna. Vad är lika, och vad är olika?', 'Alla har dop, men inte vid samma ålder.',
    [['Alla döper bara barn, men på olika platser.','Läs raden om Pingstkyrkan. Vem väljer där?'],['Bara två av kyrkorna har dop i tabellen.','Hur många rader säger något om när man döps?']],
    ['Vad handlar alla tre raderna om?','Läs sedan den högra kolumnen. Står det samma sak?'],
    'Dopet finns i alla tre kyrkorna. I Pingstkyrkan väntar man tills personen själv väljer. Pingstkyrkan är en frikyrka.',
    TABELL('När döps många?', ['Kyrka','Vanligast'], [['Svenska kyrkan','som små barn'],['Katolska kyrkan','som små barn'],['Pingstkyrkan','när de själva väljer']])),
  O('Det här händer under ett kyrkoår. Ordna från början till slut.', ['Fastan börjar.','Det första adventsljuset tänds.','Pingsten firas.','Jesus födelse firas.'], 'BDAC',
    ['Vilken tid börjar kyrkoåret med?','Fastan är före påsk. Pingsten är sju veckor efter påsk.'],
    'Kyrkoåret börjar med advent (B). Sedan kommer jul (D). Fastan börjar före påsk (A). Pingsten är efter påsk (C).', 'Kyrkoåret börjar inte i januari. När börjar det?'),
  V('Långfredagen är en röd dag i almanackan. Då är de flesta lediga. Varför är den dagen speciell för många kristna?', 'De minns dagen då Jesus dog.',
    [['De firar att kyrkoåret börjar.','Kyrkoåret börjar med advent. När på året är långfredagen?'],['De firar att våren har kommit.','Dagen är på våren. Men vilken högtid hör den till?']],
    ['Vilken högtid ligger långfredagen precis före?','Tänk på vad Bibeln berättar om påsken.'],
    'Långfredagen är två dagar före påskdagen. Då minns många kristna att Jesus dog på korset. Många andra är också lediga.'),
  V('Kärleksbudet handlar om att älska Gud och om att älska sin nästa. Vilken handling visar mest att man älskar sin nästa?', 'Ella bär grannens matkasse.',
    [['Samir ber en bön på kvällen.','Vem vänder sig Samir till i bönen?'],['Mika tackar Gud i en psalm.','Vem tackar Mika?']],
    ['Vilken av de tre gör något för en annan människa?','Ordet ”nästa” betyder medmänniska.'],
    'Ella hjälper en annan människa. Samir och Mika vänder sig till Gud. Många kristna tycker att båda delarna hör ihop.'),
  V('Lo säger: ”Kristna går i kyrkan varje söndag.” Vad är fel med det?', 'Det gäller en del kristna, inte alla.',
    [['Kyrkorna har inga gudstjänster på söndagar.','Många kyrkor har gudstjänst just då. Vilka menar Lo när Lo säger ”kristna”?'],['Kristna går i kyrkan bara när det är jul.','Det är också för enkelt sagt. Gör alla kristna likadant?']],
    ['Gör alla som är kristna på samma sätt?','Vilket ord skulle Lo kunna lägga till före ”kristna”?'],
    'En del kristna går till kyrkan varje vecka. Andra går ibland eller nästan aldrig. Det är bra att säga ”många” eller ”en del”.')
];
const K3 = [
  V('Människorna muttrar när Jesus går hem till Sackaios. Vilket skäl kan de ha?', 'Sackaios har varit orättvis mot dem.',
    [['Sackaios har klättrat upp i deras träd.','Varför tyckte människorna illa om honom redan innan?'],['Sackaios har lovat att ge bort sina saker.','När lovar han det, före eller efter att de muttrar?']],
    ['Vad gjorde Sackaios i sitt arbete?','Leta i det första stycket efter varför han inte är omtyckt.'],
    'Sackaios tog mer betalt än reglerna sa. Därför kan människorna tycka att han inte är värd ett besök.', SACK),
  V('Vad är det troligaste skälet till att Sackaios ändrar sig?', 'Att någon bryr sig om honom',
    [['Att människorna muttrar åt honom','De har tyckt illa om honom länge. Vad är nytt den här dagen?'],['Att han får mer pengar av Jesus','Vem ger bort pengar i berättelsen?']],
    ['Vad gör Jesus som ingen annan i staden gör?','Jämför hur Jesus gör med hur de andra gör mot honom.'],
    'De andra muttrar, men Jesus vill följa med honom hem. Efter det vill Sackaios göra rätt. Många kristna läser det som att alla kan få en ny chans.', SACK),
  V('Två berättelser i Bibeln: En herde letar efter ett får som är borta. Jesus går hem till en man som ingen tycker om. Vad har de gemensamt?', 'Någon söker upp den som är ensam.',
    [['Någon blir straffad för det den har gjort.','Får fåret eller mannen något straff i berättelserna?'],['Någon hittar hem helt på egen hand.','Vem är det som letar eller kommer på besök?']],
    ['Vem är borta eller utanför i varje berättelse?','Fråga sedan: Vad gör den andra då?'],
    'Fåret är borta, och mannen står utanför. I båda berättelserna kommer någon till dem. Det är en viktig tanke för många kristna.'),
  V('Elin besöker en kyrka. På väggen hänger ikoner, alltså målade heliga bilder. Prästen säger att påven inte är ledare här. Vilken kyrka är det troligen?', 'En ortodox kyrka',
    [['En katolsk kyrka','Vad säger prästen om påven? Stämmer det med raden?'],['En kyrka i Svenska kyrkan','Ledaren kan stämma. Vad säger tabellen om bilderna?']],
    ['Vilka två saker får Elin veta?','Båda sakerna ska stämma med samma rad.'],
    'Ikoner är vanliga i ortodoxa kyrkor. Ledaren är inte påven. Bara raden om den ortodoxa kyrkan passar med båda.',
    TABELL('Tre kyrkor', ['Kyrka','Ledare','Vanligt i rummet'], [['Katolsk','påven','statyer av helgon'],['Ortodox','patriarker','ikoner'],['Svenska kyrkan','ärkebiskop','altartavla']])),
  N('Man säger att fastan är 40 dagar. Men då räknar man inte med söndagarna. Det finns 6 söndagar i fastan. Hur många dagar blir det med söndagarna?', 46,
    [[40,'Det är dagarna utan söndagarna. Vad behöver du lägga till?'],[34,'Du har tagit bort söndagarna. Är de redan med i de 40 dagarna?'],[240,'Du har räknat gånger. Ska söndagarna läggas till eller upprepas?']],
    ['Är söndagarna med i de 40 dagarna?','Läs den andra meningen igen. Vad saknas i talet 40?'],
    '40 + 6 = 46. Från fastans början till påsk är det 46 dagar.'),
  V('Noel frågar tio personer om de firar jul. Nio svarar ja. Noel säger: ”Då är nio av tio kristna.” Vad har Noel missat?', 'Man kan fira jul utan att vara kristen.',
    [['Man måste gå i kyrkan för att få fira jul.','Vad frågade Noel om? Nämnde Noel någon kyrka?'],['Julen har inget alls med kristendomen att göra.','Vad berättar Bibeln om julen? Hur kan man ändå fira på olika sätt?']],
    ['Vad frågade Noel, och vad drog Noel för slutsats?','Kan människor ha olika skäl att fira samma dag?'],
    'Många firar jul för traditionen, maten eller för att träffa andra. Frågan om jul säger inte vad en människa tror.'),
  V('En kyrka har fått en gåva på 5 000 kronor. Några vill laga soppa åt dem som vill ha sällskap. Vilket skäl bygger på kärleksbudet?', '”Då kan ingen behöva äta ensam.”',
    [['”Då blir köket i kyrkan mer använt.”','Det kan vara sant. Men vem handlar kärleksbudet om?'],['”Då slipper vi bestämma något annat.”','Vem blir hjälpt av det skälet?']],
    ['Vad säger kärleksbudet?','Leta efter skälet som handlar om hur andra människor har det.'],
    'Kärleksbudet handlar om att bry sig om sin nästa. Det gör skälet om att ingen ska behöva äta ensam.'),
  V('Den första delen av Bibeln är också helig för judar. Jesus själv var jude. Vad förklarar det?', 'Att religionerna delar flera berättelser',
    [['Att judendom och kristendom är samma religion','De delar en del. Vad är det bara kristna som har i sin Bibel?'],['Att judendomen är yngre än kristendomen','Jesus var jude. Vilken religion måste då ha funnits först?']],
    ['Vad har de två religionerna tillsammans?','Tänk på vad det betyder att läsa samma texter.'],
    'Kristendomen växte fram ur judendomen. Därför finns samma berättelser i båda. Men det är två olika religioner.'),
  V('Klassen skriver om kristendomen. Vilken mening är mest noggrann?', 'Många kristna ber till Gud på olika sätt.',
    [['Alla kristna ber till Gud varje dag.','Vet vi vad alla kristna gör varje dag?'],['Kristna ber bara när de är i kyrkan.','Kan man be på andra platser också?']],
    ['Vilka meningar säger att alla gör likadant?','Små ord som ”alla” och ”bara” kan göra en mening fel. Leta efter dem.'],
    'Ordet ”många” visar att kristna kan göra olika. Då stämmer meningen, och ingen blir beskriven fel.')
];

omrade({ arskurs:4, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak4-kristendomen', spar:1, uppgift:K1[2] }, { del:'religion-ak4-kristendomen', spar:1, uppgift:K1[5] },
    { del:'religion-ak4-kristendomen', spar:2, uppgift:K2[2] }, { del:'religion-ak4-kristendomen', spar:2, uppgift:K2[8] },
    { del:'religion-ak4-kristendomen', spar:3, uppgift:K3[3] }, { del:'religion-ak4-kristendomen', spar:3, uppgift:K3[5] }
  ],
  delar:{
    'religion-ak4-kristendomen': {
      titel:'Kristendomen',
      forklaring:[
        'Kristendomen är världens största religion. Kristendomen lär att det finns en Gud. Många kristna tror att [[Jesus]] är Guds son. Den heliga boken heter [[Bibeln]].',
        'Jesus lärde ut [[kärleksbudet]]. Det säger att man ska älska Gud och sin [[nästa]] som sig själv.',
        'Kristna har många [[högtider|högtid]]. Många följer [[kyrkoåret]], som börjar med advent. På jul firas att Jesus föddes. [[Fastan]] kommer före [[påsk]]. På påsken firar många att Jesus [[uppstod]]. På pingsten firar många den heliga anden. Många kristna tänker att Gud är nära människor genom anden.',
        'Det finns många olika kyrkor, till exempel katolska, ortodoxa och protestantiska. Svenska kyrkan är protestantisk. En [[frikyrka]] är också kristen. Kristna tror och firar på olika sätt.'
      ],
      exempel:{ titel:'Exempel: Vad kan en berättelse vilja säga?', steg:[
        'I Bibeln berättas att många hungriga människor lyssnar på Jesus. Ett barn har fem bröd och två fiskar.',
        'Fråga först: Vad händer? Barnet ger bort sin mat, och till slut får alla äta sig mätta.',
        'Fråga sedan: Vad är viktigt i berättelsen? Någon delar med sig, fast det är lite.',
        'Många kristna tolkar det så här: Också en liten gåva kan betyda mycket.'] },
      ord:{ 'jesus':'Den viktigaste personen i kristendomen. Många kristna tror att Jesus är Guds son.', 'bibeln':'Kristendomens heliga bok. Den har två delar: Gamla testamentet och Nya testamentet.',
        'kärleksbudet':'Att älska Gud och sin nästa som sig själv.', 'nästa':'Ett gammalt ord för en annan människa, en medmänniska.', 'högtid':'En viktig dag eller tid som firas.',
        'kyrkoåret':'Kyrkans eget år med högtider. Det börjar med advent.', 'fastan':'Tiden före påsk. En del kristna avstår från viss mat då.', 'påsk':'Högtiden då många kristna firar att Jesus uppstod.',
        'ikon':'En målad helig bild som är vanlig i ortodoxa kyrkor.', 'patriark':'En hög ledare i en ortodox kyrka. Det finns flera.', 'helgon':'En person som många kristna ser som en särskild förebild.', 'altartavla':'En tavla vid altaret, längst fram i kyrkan.', 'uppstod':'Blev levande igen efter döden.', 'frikyrka':'En kristen kyrka som har bildats vid sidan av Svenska kyrkan, till exempel Pingstkyrkan.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Välj jul eller påsk. Förklara vad många kristna firar då. Berätta också hur man kan fira på olika sätt. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad högtiden firar.','Jag ger två exempel på hur man kan fira.','Jag använder ”många” eller ”en del”.','Jag har skrivit 3–5 meningar.'],
        exempel:'På påsken firar många kristna att …',
        modell:{
          1:'På julen firar många kristna att Jesus föddes. En del går till kyrkan. En del sjunger julsånger hemma.',
          2:'På påsken firar många kristna att Jesus uppstod. En del ortodoxa kristna målar ägg röda. I andra kyrkor sjunger man glada psalmer. Högtiden är densamma, men man firar på olika sätt.',
          3:'Påsken är den viktigaste högtiden för många kristna. Då firar de att Jesus uppstod, och det ger dem hopp. I en ortodox kyrka kan gudstjänsten vara mitt i natten. I Svenska kyrkan går en del till kyrkan på påskdagens morgon. Många som inte är kristna är också lediga och äter ägg, men då firar de av andra skäl.'
        }
      }
    }
  }
});

})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 4: Religion och samhälle. Fakta kontrollerade 2026-12-25. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const KOKET = TEXT('Ur en dagbok från 1840 (skriven för övningen)', 'I dag kom prästen till vår gård. Grannarna satt i köket. Alla fick läsa högt, en i taget.', 'Prästen lyssnade och skrev något i sin stora bok. När alla var klara åt vi gröt tillsammans.');
const KERSTIN = TEXT('Kerstin berättar om år 1835 (skriven för övningen)', 'Jag var tio år när prästen skulle komma. Hela veckan läste jag för mormor vid spisen. Hon rättade mig när det blev fel.',
  'På torsdagen fylldes vårt kök med folk från byn. Vår granne Olof läste först. Hans röst darrade. Sedan ropade prästen upp mitt namn.',
  'Jag läste ett stycke ur katekesen. Prästen nickade och skrev i boken. Efteråt var mina händer alldeles kalla. Men mormor log. Då kände jag mig stolt.');
const TVA = TEXT('Två källor om samma dag (skrivna för övningen)', 'Prästen skriver: ”Tolv personer kom till förhöret i Norrby. De flesta läste väl. Alla var nöjda med dagen.”',
  'Stina, som arbetar på en gård, skriver: ”Jag sov inte på hela natten. Tänk om jag skulle läsa fel inför alla! Min vän Per fick sitta kvar och öva. Per var ledsen när vi gick hem.”');
const LASTAVLA = TABELL('Veckan i en kyrka i dag (skrivet för övningen)', ['Dag','Vad händer?'], [['Måndag','barnkören övar'],['Onsdag','soppa och samtal'],['Lördag','konsert med gitarr'],['Söndag','gudstjänst']]);

const C1 = [
  V('Vad gjorde prästen på gården?', 'Prästen kontrollerade hur folk läste.',
    [['Prästen lärde barnen att räkna.','Vad fick alla göra högt, en i taget?'],['Prästen sålde böcker till byn.','Vad gjorde prästen med sin stora bok?']],
    ['Vad fick alla i köket göra?','Läs vad prästen gjorde medan de andra läste högt.'],
    'Alla läste högt, och prästen lyssnade. Sedan skrev prästen upp hur det gick.', KOKET),
  V('En källa är något som berättar om förr. Vad är det här för slags källa?', 'En persons egna anteckningar',
    [['En lag som kyrkan har skrivit','Säger texten vad man måste göra, eller vad som hände en dag?'],['En sida ur prästens stora bok','Vem är det som skriver ”vår gård”?']],
    ['Vem berättar i texten?','Läs rubriken och den första meningen. Titta på ordet ”vår”.'],
    'I en dagbok skriver en person om sin egen dag. Den kan visa hur det var för vanliga människor.', KOKET),
  T('Förr kom prästen hem till byarna. Prästen kontrollerade att alla kunde läsa och kunde sin kristendom. Vad kallades det?', 'husförhör', ['ett husförhör','husförhöret','husförhören'],
    [['gudstjänst','Gudstjänsten är i kyrkan. Vad kallades det när prästen kom hem till folk?'],['läxförhör','Du är nära. Var hölls det här förhöret?'],['förhör','Du är nära. Lägg till ordet för platsen. Var hölls förhöret?']],
    ['Var träffades man, och vad skulle man svara på?','Ordet är två ord ihop. Det första är en byggnad.'],
    'Det kallades husförhör. Prästen förhörde folk hemma i ett hus i byn.', 'Tänk på vad det heter när någon hör om du kan din läxa. Var hölls det?'),
  V('Vem i kyrkboken är yngst?', 'Karin',
    [['Anna','När föddes Anna? Finns det någon som föddes senare?'],['Nils','Nils har det minsta årtalet. Vad betyder det?']],
    ['Vilket årtal säger hur gammal en person är?','Läs i kolumnen ”Född”. Den som är yngst föddes sist.'],
    'Karin föddes 1844, efter de andra. Prästen skrev upp när människor föddes, flyttade och gifte sig.',
    TABELL('Ur en kyrkbok (skriven för övningen)', ['Namn','Född','Vad hände?'], [['Anna','1821','flyttade hit 1840'],['Nils','1818','gifte sig 1843'],['Karin','1844','döptes 1844']])),
  V('Ines bor i Sverige i dag. Ines är inte med i någon kyrka. Vilket ord förklarar att det är tillåtet?', 'Religionsfrihet',
    [['Reformationen','Den hände på 1500-talet. Fick människor välja själva då?'],['Husförhör','Vad gjorde prästen vid ett husförhör? Handlar det om att välja?']],
    ['Vem bestämmer i dag vad Ines tror på?','Leta efter ordet som handlar om att vara fri att välja.'],
    'Religionsfrihet betyder att man själv väljer vad man tror, eller att inte tro. Så var det inte för 300 år sedan.'),
  V('En familj flyttar till en ny stad i dag. Vem ska få veta deras nya adress?', 'Skatteverket',
    [['Prästen i den nya staden','Så var det förr. Är det kyrkan som skriver upp alla i dag?'],['Kungen','Kungen styrde kyrkan förr. Vilken myndighet har listan över alla i dag?']],
    ['Vem har listan över alla som bor i Sverige i dag?','Förr var det kyrkan. I dag är det en myndighet, alltså en del av staten.'],
    'Skatteverket skriver upp var alla bor. Det kallas folkbokföring. Före 1991 var det kyrkan som skötte den.'),
  O('Så kunde ett husförhör gå till. Ordna det som händer.', ['Prästen skriver upp hur det gick.','Prästen kommer till gården.','Prästen hör hur var och en läser.'], 'BCA',
    ['Vad måste hända innan någon kan läsa för prästen?','Prästen kan bara skriva om det som prästen redan har hört.'],
    'Prästen kommer (B), lyssnar (C) och skriver (A).', 'Kan prästen skriva hur det gick innan någon har läst?'),
  V('Vad visar anslaget om kyrkan i dag?', 'Folk kommer dit av olika skäl.',
    [['Alla måste komma på söndagen.','Står det något om att man måste? Hur är det med religionsfrihet i dag?'],['Kyrkan används bara till gudstjänst.','Hur många av dagarna har något annat än gudstjänst?']],
    ['Vad kan man göra i kyrkan under veckan?','Jämför måndag, onsdag och lördag med söndag.'],
    'Någon kommer för att sjunga, någon för att få sällskap och någon för att be. Man väljer själv.', LASTAVLA),
  V('Före reformationen var påven i Rom kyrkans ledare. Vem blev ledare för kyrkan i Sverige sedan?', 'Kungen',
    [['Prästen i varje by','Prästerna arbetade i byarna. Men vem bestämde över hela landets kyrka?'],['Skatteverket','Skatteverket finns i vår tid. Vem styrde Sverige på 1500-talet?']],
    ['Vem hade mest makt i Sverige på 1500-talet?','Tänk på hela landet, inte bara på en by.'],
    'Kung Gustav Vasa bröt med påven. Kungen blev kyrkans ledare. Kyrkan och staten hörde ihop länge efter det.')
];
const C2 = [
  V('Varför övade Kerstin hela veckan?', 'Prästen skulle höra henne läsa inför byn.',
    [['Mormor skulle lära sig läsa av Kerstin.','Vem rättade vem vid spisen?'],['Olof behövde hjälp att läsa för prästen.','Vem läste Kerstin för hela veckan?']],
    ['Vad väntade på torsdagen?','Läs det andra stycket. Vems namn ropas upp?'],
    'Vid husförhöret läste man högt inför prästen och grannarna. Därför ville Kerstin kunna sin text.', KERSTIN),
  V('Vad kan Kerstins berättelse visa som en gammal lag inte visar?', 'Hur ett husförhör kunde kännas',
    [['Att det fanns regler om husförhör','Vad är det som brukar stå i en lag?'],['Hur många husförhör som hölls i landet','Hur många förhör berättar Kerstin om?']],
    ['Vad berättar Kerstin om sina händer och om mormor?','En lag säger vad man ska göra. Vad kan en person berätta?'],
    'Kerstin berättar om kalla händer och om att vara stolt. Sådant står inte i en lag. Olika källor visar olika saker.', KERSTIN),
  N('Titta i kyrkboken. Nils fyllde år före bröllopet. Hur många år var Nils när han gifte sig?', 25,
    [[23,'Vilka två årtal har du räknat med? Är båda från raden om Nils?'],[35,'Räkna tiotalen en gång till. Hur långt är det från 1818 till 1843?'],[22,'Du har räknat med Annas flytt. Vad står på raden om Nils?']],
    ['Vilka två årtal på raden om Nils behöver du?','Räkna från året då han föddes till året då han gifte sig.'],
    '1843 − 1818 = 25. Nils var 25 år. Med en kyrkbok kan man räkna ut hur gamla människor var.',
    TABELL('Ur en kyrkbok (skriven för övningen)', ['Namn','Född','Vad hände?'], [['Anna','1821','flyttade hit 1840'],['Nils','1818','gifte sig 1843'],['Karin','1844','döptes 1844']])),
  V('Många i Sverige kunde läsa redan innan alla socknar hade en skola. Hur kan husförhören ha hjälpt till?', 'Folk övade för att kunna läsa för prästen.',
    [['Prästen delade ut pengar till dem som läste bra.','Vad gjorde prästen vid ett husförhör? Handlade det om pengar?'],['Husförhöret var en skola som barnen gick till varje dag.','Hur ofta tror du att prästen hann till varje gård?']],
    ['Vad skulle man visa för prästen?','Vad gör man gärna innan man ska visa vad man kan?'],
    'När prästen skulle höra alla läsa behövde man öva. Föräldrar och andra lärde barnen hemma. En socken var området runt en kyrka.'),
  V('Vad visar diagrammet om medlemmarna i Svenska kyrkan?', 'En mindre del var medlemmar 2025 än 1973.',
    [['Nästan ingen var medlem år 2025.','Hur lång är stapeln för 2025? Är den nära noll?'],['Medlemmarna har blivit fler varje år.','Jämför den översta stapeln med den nedersta. Vilken är längst?']],
    ['Vad händer med staplarna uppifrån och ner?','Jämför 1973 med 2025.'],
    'År 1973 var nästan alla medlemmar. I slutet av 2025 var det ungefär hälften. Kyrkan är alltså fortfarande stor.',
    STAPLAR('Medlemmar i Svenska kyrkan', 'av 100 personer', 100, 25, [['1973', 95],['1990', 91],['2025', 51]])),
  V('Förr hade kyrkan listan över alla som bodde i landet. År 1991 tog en myndighet över. Vilket är ett bra skäl för det?', 'Många som bor här är inte med i kyrkan.',
    [['Kyrkan slutade med dop och begravningar.','Har kyrkan dop och begravningar i dag?'],['Ingen behöver veta vem som bor i landet.','Vad händer med skola och vård om ingen vet vilka som bor här?']],
    ['Vilka ska vara med på listan?','Tänk på religionsfrihet. Hör alla till samma kyrka?'],
    'Listan gäller alla som bor i Sverige, vad de än tror. Då passar det att en myndighet sköter den.'),
  O('Ordna det som hände. Börja med det som hände först.', ['Skatteverket tar över listan över alla som bor i landet.','Kungen blir kyrkans ledare i stället för påven.','Man får lämna Svenska kyrkan och inte gå med i någon annan.','Prästerna börjar hålla husförhör i hela landet.'], 'BDCA',
    ['Vad hände redan på 1500-talet?','Religionsfriheten kom på 1950-talet. Skatteverket tog över ungefär 40 år senare.'],
    'Kungen blev ledare på 1500-talet (B). Husförhören spreds i slutet av 1600-talet och på 1700-talet (D). Från 1952 fick man fritt lämna kyrkan (C). Skatteverket tog över 1991 (A).', 'Vilken händelse hör till Gustav Vasas tid?'),
  V('Vad har inte ändrats, enligt tabellen?', 'Kyrkan har dop och begravningar.',
    [['Kyrkan kontrollerar att alla läser.','Läs den raden från vänster till höger. Står det samma sak två gånger?'],['Kyrkan skriver upp alla i landet.','Läs den raden från vänster till höger. Vad står det under ”I dag”?']],
    ['På vilka rader står det samma sak i båda kolumnerna?','Leta efter ”ja” två gånger på samma rad.'],
    'Dop och begravning finns både förr och nu. Allt ändras inte, även om mycket gör det.',
    TABELL('Vad gjorde kyrkan?', ['Uppgift','År 1800','I dag'], [['Skriva upp alla','ja','nej'],['Dop','ja','ja'],['Kontrollera läsning','ja','nej'],['Begravning','ja','ja']])),
  V('År 2000 skildes Svenska kyrkan från staten. Vad betyder det?', 'Kyrkan sköter sig själv, som andra trossamfund.',
    [['Kyrkorna stängdes och blev museer eller bibliotek.','Finns det kyrkor med gudstjänst i dag?'],['Alla i landet blev medlemmar i kyrkan samma dag.','Vad säger religionsfriheten om att vara medlem?']],
    ['Vem bestämde över kyrkan före år 2000?','Att skiljas betyder att inte höra ihop längre.'],
    'Förr hörde kyrkan och staten ihop. Nu är kyrkan ett trossamfund bland andra. Ett trossamfund är en grupp som har en religion tillsammans.')
];
const C3 = [
  V('Ebba säger: ”År 1750 gick nästan alla till kyrkan. Då var alla lika troende.” Vad har Ebba missat?', 'Vi vet vad de gjorde, inte vad alla tänkte.',
    [['Det fanns inga kyrkor i Sverige år 1750.','Kyrkor hade byggts i hundratals år. Vad kan man veta om människors tankar?'],['Folk gick till kyrkan bara när de själva ville.','Vad kunde hända om man inte kom? Fick man välja fritt då?']],
    ['Varför gick människor till kyrkan år 1750?','Var det frivilligt? Kan man se på någon vad hen tror?'],
    'Alla skulle gå i kyrkan. Det var en regel. Därför säger det inte vad varje människa trodde eller tänkte.'),
  V('Prästen skriver att alla var nöjda med dagen. Vilken mening hos Stina visar tydligast att det inte stämmer?', 'Per var ledsen när vi gick hem.',
    [['Jag sov inte på hela natten.','Det var natten före. Hur kände sig folk när dagen var slut?'],['Min vän Per fick sitta kvar och öva.','Den säger vad Per gjorde. Vilken mening säger hur någon kände sig?']],
    ['Vad påstår prästen om alla som var där?','Pröva en mening i taget. Handlar den om hur någon kände sig efter förhöret?'],
    'Per var ledsen efteråt. Då var inte alla nöjda. Prästen kanske inte såg det. Därför är det bra att ha två källor.', TVA),
  V('En klass vill veta hur husförhör brukade vara i hela Sverige. Vad behöver de mer än de två källorna?', 'Källor från fler byar och fler år',
    [['En källa till från samma dag i Norrby','Den säger mer om Norrby. Vad behövs för att veta något om hela landet?'],['En bild av hur kyrkan i Norrby ser ut nu','Bilden är från i dag. Vad säger den om husförhör förr?']],
    ['Hur många byar berättar källorna om?','Kan det ha varit annorlunda på andra platser?'],
    'Två källor från en by visar hur det kunde vara där. För att veta vad som var vanligt behöver man jämföra många.', TVA),
  V('Här är tre förändringar. Vilken gav människor mest frihet att välja själva?', 'Man fick lämna kyrkan utan att byta till en annan.',
    [['Skatteverket tog över kyrkans lista över alla i landet.','Vad blev annorlunda för en familj när listan bytte plats? Fick de välja mer?'],['Prästen började skriva upp var alla i socknen bodde.','Fick människorna bestämma något när de skrevs upp?']],
    ['Vad kunde en vanlig person bestämma efter varje förändring?','Leta efter förändringen som handlar om vad man vill tro på.'],
    'När man fritt fick lämna kyrkan kunde var och en välja sin tro, eller ingen tro. De andra två handlar om vem som håller i listor.'),
  V('Forskaren Liv vill veta var en familj bodde år 1830. Liv letar i gamla kyrkböcker. Varför just där?', 'Prästen skrev upp var alla bodde.',
    [['Familjen byggde kyrkan där boken ligger.','Vad skrev prästen i kyrkböckerna? Gällde det bara några få?'],['Skatteverket skrev böckerna åt kyrkan då.','När tog Skatteverket över, före eller efter 1830?']],
    ['Vem hade ordning på vilka som bodde i byn då?','Tänk på vilken uppgift kyrkan hade fram till 1991.'],
    'Fram till 1991 skötte kyrkan folkbokföringen. Därför är kyrkböcker viktiga källor om vanliga människor.'),
  V('I slutet av 2025 var ungefär 51 av 100 i Sverige medlemmar i Svenska kyrkan. Omar säger: ”Då har de andra ingen religion.” Vad är fel?', 'De andra kan ha en annan religion.',
    [['51 av 100 är mycket mindre än hälften.','Hur mycket är hälften av 100? Är 51 mer eller mindre?'],['Alla medlemmar går i kyrkan varje vecka.','Det säger talet inget om. Vilka är det Omar pratar om?']],
    ['Finns det bara en religion i Sverige i dag?','Vad vet vi om dem som inte är medlemmar? Vad vet vi inte?'],
    'En del är muslimer, katoliker, judar, buddhister eller något annat. En del har ingen religion. Talet säger bara vilka som är medlemmar.'),
  V('Förr skrev prästen upp alla. Prästen kontrollerade också att barn kunde läsa. Vilka har tagit över de två uppgifterna?', 'Skatteverket och skolan',
    [['Kungen och riksdagen','Riksdagen bestämmer lagar. Men vem har listan, och vem lär barn läsa?'],['Biblioteket och sjukhuset','Där finns böcker och bebisar. Men vem har listan över alla, och vem ser till att barn kan läsa?']],
    ['Vilka två uppgifter handlar det om?','Ta en uppgift i taget. Vem gör den i dag?'],
    'Skatteverket sköter folkbokföringen. Skolan lär barn att läsa. Kyrkan hade mer makt förr, för den hade fler uppgifter.'),
  V('Svenska kyrkan skildes från staten år 2000. Vilket skäl för det handlar om att behandla religioner lika?', '”Staten ska inte ha en egen kyrka.”',
    [['”Kyrkan har många gamla och vackra hus.”','Det är sant. Men vad säger det om andra religioner?'],['”Kyrkan har funnits i Sverige länge.”','Är det ett skäl för att skiljas eller för att höra ihop?']],
    ['Hur är det för den som har en annan religion om staten har en egen kyrka?','Leta efter skälet som handlar om vad staten gör.'],
    'Om staten hör ihop med en enda kyrka får den kyrkan en särskild plats. När de skildes blev religionerna mer lika inför staten.'),
  V('Du ska jämföra kyrkan förr och nu. Vilken fråga hjälper dig mest?', 'Varför kom folk till kyrkan då, och varför nu?',
    [['Vad hette prästen i Norrby för 200 år sedan?','Vad får du veta om svaret är ett namn? Går det att jämföra?'],['Var det mycket bättre förr än vad det är nu?','Det är en åsikt. Vilken fråga handlar om vad som har ändrats?']],
    ['Vilken fråga handlar om båda tiderna?','En bra jämförelse ställer samma fråga om förr och nu, utan att döma.'],
    'Frågan handlar om båda tiderna och går att ta reda på. Då syns både det som har ändrats och det som är likt.')
];

omrade({ arskurs:4, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak4-kyrkan-forr-och-nu', spar:1, uppgift:C1[0] }, { del:'religion-ak4-kyrkan-forr-och-nu', spar:1, uppgift:C1[4] },
    { del:'religion-ak4-kyrkan-forr-och-nu', spar:2, uppgift:C2[3] }, { del:'religion-ak4-kyrkan-forr-och-nu', spar:2, uppgift:C2[7] },
    { del:'religion-ak4-kyrkan-forr-och-nu', spar:3, uppgift:C3[3] }, { del:'religion-ak4-kyrkan-forr-och-nu', spar:3, uppgift:C3[5] }
  ],
  delar:{
    'religion-ak4-kyrkan-forr-och-nu': {
      titel:'Kyrkan i Sverige förr och nu',
      forklaring:[
        'På 1500-talet kom [[reformationen]] till Sverige. Kungen blev kyrkans ledare i stället för [[påven]]. Kyrkan och [[staten]] hörde ihop, och alla skulle tillhöra kyrkan.',
        'Prästen skrev upp alla i [[socknen|socken]] i [[kyrkböcker]]. Prästen höll också [[husförhör]]. Då skulle alla visa att de kunde läsa och kunde sin [[katekes]].',
        'Sedan ändrades mycket. Från 1952 fick man fritt lämna kyrkan. Det är en del av vår [[religionsfrihet]]. År 1991 tog [[Skatteverket]] över [[folkbokföringen]]. År 2000 skildes [[Svenska kyrkan]] från staten.',
        'I dag väljer man själv. I slutet av 2025 var ungefär hälften av alla i Sverige medlemmar i Svenska kyrkan. Här finns också många andra religioner, och många som inte har någon religion.'
      ],
      exempel:{ titel:'Exempel: Ett barn föds, förr och nu', steg:[
        'Fråga: Vem skriver upp ett nyfött barn?',
        'År 1820: Prästen skriver barnets namn i kyrkboken.',
        'I dag: Sjukhuset meddelar Skatteverket att ett barn är fött.',
        'Jämför: Barnet skrivs upp båda gångerna. Men uppgiften har flyttat från kyrkan till en myndighet.'] },
      ord:{ 'reformationen':'När Sverige bröt med påven på 1500-talet och fick en egen, luthersk kyrka.', 'påven':'Ledaren för den katolska kyrkan. Påven bor i Rom.', 'staten':'De som styr och sköter hela landet.',
        'socken':'Förr: området runt en kyrka med alla gårdar och byar.', 'kyrkböcker':'Böcker där prästen skrev upp vilka som föddes, flyttade, gifte sig och dog.',
        'husförhör':'När prästen kom till byn och kontrollerade att alla kunde läsa och kunde katekesen.', 'katekes':'En liten bok med frågor och svar om kristendomen.',
        'religionsfrihet':'Att var och en får välja sin tro, eller att inte tro.', 'skatteverket':'En svensk myndighet. Den håller reda på vilka som bor i landet och samlar in skatt.', 'folkbokföringen':'Listan över alla som bor i Sverige och var de bor.',
        'svenska kyrkan':'Sveriges största kristna kyrka. Den är luthersk.' },
      antal:8, spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{
        uppgift:'Jämför kyrkans roll i en by för 200 år sedan med kyrkans roll i dag. Skriv 3–5 meningar.',
        checklista:['Jag skriver något som kyrkan gjorde förr.','Jag skriver hur det är i dag.','Jag skriver något som har ändrats.','Jag har skrivit 3–5 meningar.'],
        exempel:'För 200 år sedan skrev prästen upp …',
        modell:{
          1:'Förr skrev prästen upp alla i byn. Alla skulle gå till kyrkan. I dag väljer man själv om man vill gå dit.',
          2:'För 200 år sedan höll prästen husförhör i byn. Då skulle alla visa att de kunde läsa. I dag är det skolan som lär barn att läsa. Kyrkan har fortfarande gudstjänster, men nu är det frivilligt att komma.',
          3:'För 200 år sedan hade kyrkan många uppgifter i byn. Prästen skrev upp alla och kontrollerade att folk kunde läsa. I dag har Skatteverket och skolan tagit över de uppgifterna. Vi har också religionsfrihet, så alla väljer själva vad de tror. Dop, begravningar och gudstjänster finns kvar, och därför är kyrkan fortfarande viktig för många.'
        }
      }
    }
  }
});

})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 4: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const FEST = TEXT('Den hemliga festen', 'Vaktmästaren Rut ska sluta på skolan. Klassen planerar en fest för henne på fredag. Alla har lovat att hålla det hemligt, för det ska bli en överraskning.',
  'På torsdagen kommer Rut in när Kasper målar ett stort plakat. Kasper lägger snabbt en tidning över.',
  '– Vad gör du som är så spännande? frågar Rut.',
  'Kasper blir varm om kinderna. Kasper tycker inte om att ljuga. Men klassen har ju lovat varandra. Vad ska Kasper svara?');
const PLAN = TEXT('Vem ska få planen?', 'Några i fyran spelar match på bollplanen. Det är oavgjort. Då kommer tre elever från tvåan. Enligt schemat är det deras tur.',
  '– Vi har bestämt ett schema, och det gäller i dag också, säger Leila.',
  '– Men om vi får spela klart blir tio personer nöjda, säger Anton.',
  '– Hur hade vi själva velat ha det när vi gick i tvåan? undrar Jasmin.',
  'Eleverna i tvåan står vid kanten och väntar.');

const E1 = [
  V('Idris har lånat en bok av Vera. Den har blivit våt av regn. Vad är en trolig följd om Idris berättar det direkt?', 'Vera vet vad som har hänt.',
    [['Ingen märker att boken är våt.','Vad har Idris just berättat? Vem vet om det nu?'],['Boken blir som ny igen.','Kan ord ändra hur boken ser ut? Vad kan de ändra?']],
    ['Vad händer med det Vera vet när Idris berättar?','En följd är det som händer efter något man gör.'],
    'När Idris berättar vet Vera hur det gick till. Då kan de två prata om vad de ska göra.'),
  V('Alice bär in bollen efter rasten. Alice säger: ”Vi har bestämt att den som tar ut bollen bär in den.” Vad tänker Alice på?', 'En regel',
    [['En följd','Säger Alice något om vad som kan hända sedan?'],['Den gyllene regeln','Den handlar om hur man själv vill bli behandlad. Vad säger Alice i stället?']],
    ['Vilket ord säger att klassen är överens om något?','Alice pratar om något som gäller för alla som tar ut bollen.'],
    'Klassen har bestämt något som alla ska följa. Det är en regel. Alice använder regeln som skäl.'),
  V('Love har tappat sin jacka på golvet. Nour säger till. Nour tänker: ”Jag vill själv att någon säger till mig.” Vad använder Nour?', 'Den gyllene regeln',
    [['En regel i skolan','Säger Nour något om vad skolan har bestämt?'],['Ett löfte till Love','Har Nour lovat något? Vad tänker Nour på?']],
    ['Hur tänker Nour på sig själv och på Love?','Leta efter orden om vad Nour själv vill.'],
    'Den gyllene regeln säger: behandla andra så som du själv vill bli behandlad. Så tänker Nour.'),
  T('Tariq säger: ”Jag kommer klockan tre. Det kan du lita på!” Vad har Tariq gett?', 'löfte', ['ett löfte','löftet','löften','ett löfte om att komma'],
    [['regel','En regel gäller för flera. Vad kallas det när en person säger att något är säkert?'],['skäl','Ett skäl säger varför. Vad har Tariq sagt om klockan tre?']],
    ['Vad kallas det när man lovar något?','Ordet börjar på l och liknar ordet lova.'],
    'Tariq har gett ett löfte. När man lovar kan andra lita på en. Därför kan löften vara viktiga när man väljer.', 'Tänk på ordet lova. Vad ger man då?'),
  V('Nils tycker att man ska turas om vid gungan. Vilket är ett skäl för det?', '”Då hinner alla prova.”',
    [['”Jag bara tycker så.”','Förklarar det varför? Vad händer när man turas om?'],['”Jag vill gunga nu.”','Det säger vad Nils vill. Men säger det varför alla ska turas om?']],
    ['Vilket av svaren förklarar varför?','Prova att säga ”därför att” före varje svar.'],
    'Ett skäl säger varför man tycker något. ”Då hinner alla prova” berättar om en bra följd av att turas om.'),
  O('Så kan man tänka när det är knepigt att veta vad som är rätt. Ordna stegen.', ['Jag väljer och säger varför.','Jag ser vad som har hänt.','Jag tänker på vad som kan hända sedan.'], 'BCA',
    ['Vad behöver du veta innan du kan tänka på följderna?','Valet kommer sist, när du har tänkt klart.'],
    'Först tar man reda på vad som har hänt (B). Sedan tänker man på följder (C). Sist väljer man och ger skäl (A).', 'Kan man välja bra innan man vet vad som har hänt?'),
  V('Theo delar ut spelkort till alla vid bordet utom Mira. Theo har glömt. Vad är en trolig följd?', 'Mira känner sig utanför.',
    [['Mira tycker att det är rättvist.','Får Mira lika mycket som de andra?'],['Mira vet att Theo har glömt.','Kan Mira se vad Theo tänker?']],
    ['Hur kan det vara att bli utan när alla andra får?','Tänk på vad Mira ser, inte på vad Theo menade.'],
    'Mira ser bara att alla andra får kort. Då kan det kännas ledsamt, även när någon bara har glömt. Mira kan säga till, och Theo kan ge Mira kort.'),
  V('Vilka påverkas av vad Tuva väljer?', 'Både Tuva och laget',
    [['Bara Tuva','Läs kolumnen om laget. Blir det samma sak för dem båda gångerna?'],['Bara laget','Läs kolumnen om Tuva. Blir det samma sak båda gångerna?']],
    ['Ändras något för laget? Ändras något för Tuva?','Läs en kolumn i taget, uppifrån och ner.'],
    'Både Tuva och laget får olika följder. När man väljer är det bra att tänka på sig själv och på andra.',
    TABELL('Tuva väljer efter träningen', ['Tuva väljer','För Tuva','För laget'], [['stannar och plockar undan','blir lite sen','blir klara fort'],['går direkt','kommer hem tidigt','får göra mer']])),
  V('Sam och Hiba har tänkt på samma knepiga situation. De väljer olika, men båda förklarar varför. Vad stämmer?', 'Båda kan ha bra skäl.',
    [['En av dem måste ljuga.','Kan två personer tycka olika och ändå vara ärliga?'],['Den som svarade först har rätt.','Blir ett svar bättre för att det kommer snabbt? Vad gör ett svar bra?']],
    ['Finns det alltid bara ett svar på vad som är rätt?','Tänk på vad Sam och Hiba gör förutom att välja.'],
    'Människor kan tänka olika om vad som är rätt. Det viktiga är att lyssna och att ge skäl.')
];
const E2 = [
  V('Vilka två saker är viktiga för Kasper men går emot varandra här?', 'Att vara ärlig och att hålla sitt löfte',
    [['Att måla färdigt och att gömma plakatet','Det är saker Kasper gör. Men varför är det knepigt att svara Rut?'],['Att vara snäll mot Rut och att få komma på festen','Är någon av de två i fara? Vad tycker Kasper inte om att göra?']],
    ['Vad tycker Kasper inte om? Och vad har klassen gjort tillsammans?','Läs det sista stycket. Där finns två tankar.'],
    'Kasper vill inte ljuga för Rut. Men Kasper vill hålla det klassen har lovat. När två viktiga saker krockar blir det knepigt.', FEST),
  V('Vilket svar håller hemligheten utan att vara en lögn?', '”Det kan jag inte berätta just nu.”',
    [['”Jag gör ingenting särskilt alls.”','Är det sant att Kasper inte gör något?'],['”Det är ett plakat till din fest.”','Är det sant? Vad händer då med det klassen har lovat?']],
    ['Vilket svar är sant och avslöjar ändå inget om festen?','Pröva varje svar två gånger. Är det sant? Är hemligheten kvar?'],
    'Kasper säger som det är: det går inte att berätta nu. Då behöver Kasper inte ljuga, och överraskningen är kvar.', FEST),
  V('En elev säger: ”Vi plockar upp stenarna på stigen, så att ingen snubblar.” Vad bygger skälet på?', 'Vad som kan hända sedan',
    [['Vad skolan har för regler','Nämner eleven någon regel?'],['Vad någon har lovat','Har eleven gett ett löfte? Vad kan hända om stenarna ligger kvar?']],
    ['Vad vill eleven undvika?','Titta på orden efter ”så att”.'],
    'Eleven tänker på en följd: någon kan snubbla. Skäl kan bygga på följder, regler, löften eller den gyllene regeln.'),
  V('Tankarna i tabellen liknar varandra. Vad har de gemensamt?', 'Man ska tänka sig in i hur andra har det.',
    [['Man ska hjälpa andra bara om de har hjälpt en själv.','Står det något om att få hjälp först?'],['Man ska hjälpa dem som har samma religion som man själv.','Står det vilka ”andra” är? Är någon borttagen?']],
    ['Vilket ord finns på alla raderna?','Läs en rad i taget. Vem ska man jämföra med sig själv?'],
    'Alla säger att man ska tänka på andra som på sig själv. Det är den gyllene regeln. Den finns i flera religioner, och många humanister använder den också.',
    TABELL('Samma tanke på flera håll (med enkla ord)', ['Var?','Tanken'], [['Kristendom','Gör det för andra som du vill att de gör för dig.'],['Judendom','Gör inte mot andra det som du själv tycker illa om.'],['Islam','Önska andra det som du önskar dig själv.'],['Humanister','Behandla andra som du själv vill ha det.']])),
  V('Elliot vill ta den sista bullen. Elliot tänker: ”Jag är hungrig, så jag tar den.” Vad saknas i tanken?', 'Hur det blir för de andra',
    [['Vad Elliot själv vill ha','Elliot vill ha bullen. Vem har Elliot inte tänkt på?'],['Varför Elliot vill ha den','Elliot säger att hungern är orsaken. Vem har Elliot inte tänkt på?']],
    ['Vem tänker Elliot på?','Fråga: Vad händer sen, för alla runt bordet?'],
    'Elliot har bara tänkt på sig själv. Kanske har någon annan inte fått en bulle. Elliot kan fråga de andra först.'),
  O('Klassen odlar tomater. Ordna orsak och följder.', ['Plantorna får torr jord och slokar.','Agnes glömmer att det är hennes tur att vattna.','Klassen får färre tomater att smaka på.'], 'BAC',
    ['Vilken händelse är orsak till de andra två?','En planta behöver vatten innan den kan ge tomater.'],
    'Agnes glömmer (B). Jorden blir torr och plantorna slokar (A). Då blir tomaterna färre (C). Alla kan glömma. Klassen kan hjälpas åt att minnas.', 'Vad händer innan jorden blir torr?'),
  V('Klassen ska se film. Ivan ser dåligt på långt håll och får sitta längst fram. Vilket skäl passar bäst?', 'Då kan alla i klassen se filmen.',
    [['Ivan ska alltid få välja plats före alla andra.','Gäller det bara den här filmen, eller varje gång? Varför sitter Ivan långt fram nu?'],['Det är rättvist bara när alla får precis likadant.','Kan Ivan se filmen från samma plats som de andra?']],
    ['Vad behöver Ivan för att kunna se?','Rättvist kan ibland betyda att man får det man behöver.'],
    'Alla ska kunna se filmen. Ivan behöver sitta nära för det. Att göra rättvist är inte alltid att göra precis lika.'),
  V('Wilma tog två päron ur skålen. Det fanns ett till var och en. Wilma säger: ”Ingen såg det, så det gjorde inget.” Vad har Wilma missat?', 'Någon annan blir utan päron.',
    [['Alla såg att Wilma tog två.','Wilma säger att ingen såg. Vad händer ändå när alla ska ta sina?'],['Päronen räckte till två var.','Hur många päron fanns det till varje person?']],
    ['Hur många päron fanns det till var och en?','Tänk på den som kommer sist till skålen.'],
    'Ett päron saknas nu. Följden finns även om ingen såg det. Wilma kan säga som det är och lägga tillbaka ett.'),
  V('På skolan får högst tre klättra i ställningen samtidigt. Vad är det troligaste skälet till regeln?', 'Att färre ska ramla ner och göra sig illa',
    [['Att de som klättrar bäst ska få vara där','Säger regeln något om vem som får klättra?'],['Att de flesta ska tröttna på att klättra','Vad kan hända när det är trångt högt upp?']],
    ['Vad kan hända om tio klättrar samtidigt?','Många regler finns för att undvika en dålig följd.'],
    'När det är trångt är det större risk att någon ramlar. Regeln finns för att skydda. Den hänger ihop med en följd.')
];
const E3 = [
  V('Malik tycker om stora fester. Därför bjuder Malik tjugo gäster till Ellens födelsedag. Men Ellen har sagt att det är skönast med två eller tre vänner. Vad bör Malik tänka på?', 'Vad Ellen själv tycker om',
    [['Vad Malik själv tycker om','Det har Malik redan tänkt på. Är Ellen likadan?'],['Vad de flesta tycker om','Festen är inte till för de flesta. Vem är den till för?']],
    ['Vill Malik och Ellen samma sak?','Den gyllene regeln börjar med vad du själv vill. Vad kan man behöva lägga till?'],
    'Människor är olika. Den gyllene regeln hjälper mest om man också frågar vad den andra vill. Malik kan fråga Ellen.'),
  V('Vem i texten använder den gyllene regeln?', 'Jasmin',
    [['Leila','Leila pratar om schemat. Vilket slags skäl är det?'],['Anton','Anton räknar hur många som blir nöjda. Vilket slags skäl är det?']],
    ['Vem försöker tänka sig in i hur de yngre har det?','Leta efter den som ställer en fråga om sig själv och de andra.'],
    'Jasmin undrar hur de själva hade velat ha det. Leila tänker på en regel. Anton tänker på en följd.', PLAN),
  V('Vilket förslag följer schemat och låter ändå matchen bli klar?', 'Tvåan får planen nu, och fyran spelar klart en annan dag.',
    [['Fyran spelar klart nu, och tvåan får vänta till nästa vecka.','Vems tur är det enligt schemat i dag?'],['Ingen får planen i dag, så att det blir lika för alla elever.','Blir matchen klar då? Och får tvåan sin tur?']],
    ['Vems tur är det i dag?','Pröva varje förslag mot två saker: schemat och matchen.'],
    'Då får tvåan sin tur, och matchen kan avgöras senare. Ibland går det att ta hänsyn till flera skäl på samma gång.', PLAN),
  V('En kompis berättar att någon ofta är elak mot hen. Kompisen säger: ”Lova att du inte säger det till någon!” Vilket skäl talar starkast för att ändå berätta för en vuxen?', 'Kompisen behöver få hjälp.',
    [['Löften är inte viktiga för någon.','Är löften oviktiga? Eller finns det något här som är ännu viktigare?'],['Andra i klassen är nyfikna på det.','Vem ska få hjälp av att du berättar?']],
    ['Vad är viktigast när någon far illa?','Tänk på följderna. Vad händer om ingen vuxen får veta?'],
    'Löften är viktiga, men en människas trygghet är viktigare. En vuxen kan hjälpa till. Säg gärna till kompisen att du berättar, och varför.'),
  V('Kim råkar snubbla och välter ett torn av klossar. Robin välter ett annat torn med flit. Båda tornen faller. Vad är det som skiljer?', 'Vad de ville skulle hända',
    [['Vad som hände med tornen','Hur gick det för tornen? Är det olika?'],['Vad de som byggde blev av med','Förlorade byggarna olika saker? Vad är olika mellan Kim och Robin?']],
    ['Vilka ord berättar om Kim och Robin gjorde det med mening?','Följden är densamma. Vad mer kan man tänka på?'],
    'Kim ville inte välta tornet. Det ville Robin. När vi tänker på rätt och fel kan vi tänka på följden. Vi kan också tänka på vad någon ville. Båda kan hjälpa till att bygga igen.'),
  V('Klassen har 300 kronor och ska välja. Vilket är ett skäl för att välja glass?', 'Alla i klassen får del av den.',
    [['Den räcker under en längre tid.','Läs raden om glassen. Hur länge räcker den?'],['De som spelar basket blir nöjda.','Vilket av valen handlar det om?']],
    ['Vad står det på raden om glass?','Jämför båda kolumnerna. I vilken av dem är glassen bättre?'],
    'Glassen är till alla, men räcker bara en dag. Bollarna räcker länge, men alla spelar inte. Det finns skäl för båda valen.',
    TABELL('Klassens två val', ['Val','För vem?','Hur länge?'], [['Glass','alla i klassen','en dag'],['Två basketbollar','de som spelar','flera år']])),
  V('Rasmus säger: ”Nästan alla går före i matkön. Alltså är det rätt att göra det.” Vad är fel i tanken?', 'Att många gör något visar inte att det är rätt.',
    [['Det är rätt bara om precis alla i skolan gör det.','Blir något rätt av att ännu fler gör det? Vad händer med dem som blir omsprungna?'],['Rasmus har räknat fel på hur många som gör det.','Säg att Rasmus har räknat rätt. Är tanken bra då?']],
    ['Vilket skäl ger Rasmus?','Pröva en av de andra vägarna: följder, regler eller den gyllene regeln.'],
    'Hur många som gör något säger inte om det är rätt. Man kan i stället fråga vad som händer med dem som väntar på sin tur.'),
  V('Hanna hittar Pauls teckning i papperskorgen. Hanna tycker att den är fin och vill sätta upp den på väggen. Vilken fråga är viktigast att ställa först?', '”Vill Paul att andra ser den?”',
    [['”Är teckningen tillräckligt fin?”','Hanna tycker redan det. Men vems teckning är det?'],['”Finns det plats på väggen?”','Det är bra att veta sedan. Men vem kan bli ledsen eller glad?']],
    ['Vem har gjort teckningen?','Hur skulle det vara om någon satte upp något som du hade slängt?'],
    'Paul kan ha haft ett skäl att slänga den. Hanna vill väl, men behöver fråga Paul. En snäll tanke kan ändå bli fel för någon annan.'),
  V('Regeln är att man inte springer i korridoren. En elev har ramlat, och Zoe springer för att hämta en vuxen. Vilken tanke väger både regeln och följderna?', '”Regeln är bra, men nu var det bråttom med hjälp.”',
    [['”Regeln är onödig, så ingen behöver bry sig om den.”','Varför finns regeln? Har den tanken med det?'],['”Regeln gäller, så det spelar ingen roll vad som hände.”','Vad kan hända om hjälpen dröjer? Har den tanken med det?']],
    ['Vilken tanke säger något om båda sakerna?','Leta efter ordet som knyter ihop två olika skäl.'],
    'Tanken visar att regeln har en mening, men att något annat var viktigare just då. Så kan man väga två skäl mot varandra.')
];

omrade({ arskurs:4, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak4-ratt-och-fel', spar:1, uppgift:E1[0] }, { del:'religion-ak4-ratt-och-fel', spar:1, uppgift:E1[2] },
    { del:'religion-ak4-ratt-och-fel', spar:2, uppgift:E2[4] }, { del:'religion-ak4-ratt-och-fel', spar:2, uppgift:E2[8] },
    { del:'religion-ak4-ratt-och-fel', spar:3, uppgift:E3[0] }, { del:'religion-ak4-ratt-och-fel', spar:3, uppgift:E3[6] }
  ],
  delar:{
    'religion-ak4-ratt-och-fel': {
      titel:'Vad är rätt och fel?',
      forklaring:[
        '[[Etik]] är att tänka på vad som är rätt och fel. Då kan tre frågor hjälpa dig. Den första är: Vad händer sen? Det som händer kallas [[följder|följd]]. Tänk på hur det blir för dig och för andra.',
        'Den andra frågan är: Finns det en [[regel]] eller ett [[löfte]]?',
        'Den tredje frågan är: Hur skulle jag själv vilja ha det? Det är [[den gyllene regeln]]. Den finns i flera religioner. Många [[humanister|humanist]] använder den också.',
        'Människor kan komma fram till olika svar. Det viktiga är att lyssna och att ge [[skäl]]. Om någon far illa ska en vuxen få veta det.'
      ],
      exempel:{ titel:'Exempel: Det glömda paraplyet', steg:[
        'Rana har lånat ett paraply av sin granne. Rana glömmer det på bussen. Vad kan Rana göra?',
        'Följder: Om Rana berättar kan de ringa till bussbolaget tillsammans. Annars letar grannen i onödan.',
        'Regel eller löfte: Rana har lovat att lämna tillbaka paraplyet.',
        'Den gyllene regeln: Rana skulle själv vilja få veta om något var borta.',
        'Rana väljer att berätta. Rana har nu tre skäl.'] },
      ord:{ 'etik':'Att tänka och prata om vad som är rätt och fel.', 'följd':'Det som händer efter något man gör.', 'regel':'Något som man har bestämt att alla ska följa.', 'löfte':'När man säger att man säkert ska göra något.',
        'den gyllene regeln':'Behandla andra så som du själv vill bli behandlad.', 'humanist':'Här: en person som tänker att människor kan leva ett gott liv utan en gud.', 'skäl':'Det som förklarar varför man tycker eller gör något.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'En klass brukar spela ett kortspel på rasten. Nu har Emre börjat i klassen. Emre kan inte reglerna. Vad tycker du att klassen ska göra, och varför? Skriv 3–5 meningar.',
        checklista:['Jag skriver vad klassen kan göra.','Jag ger minst ett skäl.','Jag skriver hur det kan bli för Emre.','Jag har skrivit 3–5 meningar.'],
        exempel:'Jag tycker att klassen ska … Ett skäl är att …',
        modell:{
          1:'Jag tycker att klassen ska visa Emre reglerna. Då kan Emre vara med. Emre blir nog glad.',
          2:'Jag tycker att klassen ska spela en runda långsamt och förklara. Ett skäl är den gyllene regeln. Om jag var ny skulle jag vilja att någon hjälpte mig. Följden blir att Emre kan vara med på fler raster.',
          3:'Jag tycker att klassen först ska fråga Emre vad Emre vill. Kanske vill Emre lära sig spelet, eller kanske visa ett eget. Ett skäl är att alla då får vara med och bestämma. Det tar lite tid från spelet, och det kan några tycka är tråkigt. Men följden blir att Emre slipper stå bredvid, och det tycker jag är viktigare.'
        }
      }
    }
  }
});

})();
/* === SLUT: etik-och-livsfragor === */
