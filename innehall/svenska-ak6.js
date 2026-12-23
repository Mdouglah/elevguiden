/* ==========================================================
   ELEVGUIDEN – SVENSKA ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: lasa-och-skriva === */
/* === OMRÅDE: lasa-och-skriva === */
/* Alla texter är egna. Reglerna för repliker är kontrollerade 2026-12-23 (Isofs Frågelåda, Språktidningen, Myndigheternas skrivregler). */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, fel, text): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, text = '') => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: text + FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* T(fråga, svar, [godkända varianter], [ledtrådar], lösning, fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* M(fråga, rätt nummer, [[fel nummer, förklaring], …], [ledtrådar], lösning, tillägg): en menings, rads eller repliks nummer */
const M = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const NR = r => r.map((x, i) => `${i + 1}. ${x}`);
const RADER = (...r) => FIG.lastext(null, NR(r));

/* ---------- Del 1: Läsa mellan raderna (svenska-ak6-lasa-mellan-raderna) ---------- */
const BULLE = FIG.lastext('Elva bullar', [
  'På lördagsmorgonen bakade Elias tolv bullar. De skulle räcka till hela laget efter matchen. Elias ställde plåten på köksbänken och gick för att packa sin väska.',
  'När Elias kom tillbaka låg det elva bullar på plåten.',
  '– Maja! ropade Elias.',
  'Storasyster Maja kom ut från sitt rum med stora hörlurar på huvudet.',
  '– Vad är det? sa hon. Jag har suttit i ett möte vid datorn i en timme.',
  'Elias såg sig om. En stol stod utdragen vid bänken. På sitsen låg det pärlsocker och några grå hårstrån.',
  '– Var är Sixten? frågade Elias.',
  'Under soffan stack en svans fram. Det hördes ett smaskande.',
  'Pappa stod redan i hallen och drog på sig stövlarna. Det smattrade mot rutan.',
  '– Är du klar? sa pappa. Domaren väntar inte på oss.',
  'Elias la ett lock över plåten och bar själv ut den till bilen.']);
const MALVAKT = FIG.lastext('Slitna handskar', [
  'I höstas släppte Omar in många mål. Efter matcherna satt Omar ensam kvar i omklädningsrummet och sa inte ett ord.',
  'Sedan hade laget uppehåll i flera månader. I dag var det träning igen. Vid staketet lyste de första tussilagorna.',
  'Tränaren Leila sköt lågt mot stolpen. Omar kastade sig och fick tag i bollen. Nästa skott gick högt. Omar tippade bollen över ribban.',
  '– Vad har hänt med dig? frågade Leila.',
  '– Inget särskilt, sa Omar och tittade ner på sina handskar.',
  'De hade varit nya i julas. Nu var det hål på nästan alla fingertoppar.',
  'Vid sidan av planen stod Omars storasyster Amira. Hon spelade inte i något lag, men hennes fotbollsskor var alldeles leriga. När Leila tittade ditåt böjde sig Amira snabbt ner och knöt skorna.',
  '– Vi ses på planen på söndag klockan åtta, som vanligt, viskade hon när Omar gick förbi.']);
const NOTER = FIG.lastext('Grönt bläck', [
  'Varje torsdag låg det en ny melodi på ett av skolorkesterns notställ. Den var skriven för hand med grönt bläck. Det stod inget namn, bara: ”Till er alla.”',
  '– Är det du? frågade Sara musikläraren Johan.',
  '– Nej, jag skriver alltid noter på datorn, sa Johan.',
  'Den här torsdagen kom Sara tidigt för att stämma sin cello. Noah var där och torkade av bänkarna. Noah spelade inget instrument och brukade säga att musik var tråkigt. Men nu nynnade Noah.',
  'Sara tittade på veckans notblad. Det var samma melodi, och ingen hade spelat den än.',
  '– Vad är det du nynnar på? frågade hon.',
  'Noah tystnade tvärt.',
  '– Inget. Något från radion.',
  'Noah stoppade händerna i fickorna, men Sara hade redan sett den gröna fläcken på pekfingret.',
  'Sara sa ingenting om fläcken. Hon satte sig och spelade melodin från början till slut.',
  'När hon var klar stod Noah kvar.',
  '– Den tredje takten ska gå lite långsammare, sa Noah.']);

const L1 = [
  V('Vad betyder det att läsa mellan raderna?', 'Att förstå det texten visar men inte säger',
    [['Att läsa det som står med liten stil under texten','Står det man letar efter skrivet någonstans? Vad måste du göra själv?'],['Att hoppa över varannan rad när man läser','Får du veta mer om du hoppar över rader? Vad gör ledtrådarna i en text?']],
    ['Kan du förstå något fast ingen säger det rakt ut?','Fundera på vad du gör när en vän säger ”det är bra” men ser ledsen ut.'],
    'En text säger inte allt. Du använder ledtrådar och det du redan vet för att förstå resten.'),
  V('Vem har troligen tagit den tolfte bullen?', 'Sixten',
    [['Maja','Vad har Maja gjort den senaste timmen? Vad hittade Elias på stolen?'],['Pappa','Var är pappa, och vad gör han? Vad hittade Elias på stolen?']],
    ['Vad har bulltjuven lämnat efter sig?','Titta på stolen och under soffan. Vem passar båda ledtrådarna in på?'],
    'Pärlsockret och hårstråna på stolen är en ledtråd. Smaskandet under soffan är en till. Båda pekar på Sixten.', { figure:BULLE }),
  M('Texten säger inte att Sixten är ett djur. Vilken mening är en ledtråd till det?', 2,
    [[1,'Vad får du veta om Sixten där?'],[3,'Vem handlar den meningen om?']],
    ['Vad har djur som människor inte har?','Läs en mening i taget. Fråga: Säger den något om Sixtens kropp?'],
    'Människor har ingen svans. Därför förstår du att Sixten är ett djur.',
    { figure:RADER('– Var är Sixten? frågade Elias.','Under soffan stack en svans fram.','Storasyster Maja kom ut från sitt rum.') }),
  V('Vad är det för väder när familjen ska åka?', 'Det regnar.',
    [['Det är sol.','Vad tar pappa på sig? Vad hörs mot rutan?'],['Det är dimma.','Kan man höra dimma? Vad står det om rutan?']],
    ['Vad har pappa på fötterna, och vad hörs?','Lägg ihop två ledtrådar från slutet av texten.'],
    'Pappa tar på sig stövlar, och det smattrar mot rutan. Du vet att regn låter så. Alltså regnar det.', { figure:BULLE }),
  T('Det hörs ett smaskande under soffan. Vad gör Sixten med bullen?', 'äter', ['äter den','äter upp','äter upp den','äter bullen','äter upp bullen','äta','tuggar','tuggar på den','tuggar i sig den','mumsar','mumsar på den','mumsar i sig den','smaskar','smaskar på den','smaskar i sig den','åt','käkar','käkar den','slukar','slukar den'],
    ['När brukar någon smaska?','Tänk på ljudet. Vad gör munnen då?'],
    'Man smaskar när man äter. Texten visar det med ett ljud i stället för att säga det.', 'Vad gör man med munnen när det låter som ett smaskande?', { figure:BULLE }),
  V('Varför lägger Elias ett lock över plåten och bär ut den själv?', 'För att inga fler bullar ska försvinna',
    [['För att bullarna ska hinna bli varma igen','Står det något om hur varma bullarna är? Vad har nyss hänt med dem?'],['För att Elias vill äta upp alla bullar ensam','Vilka har Elias bakat till? Läs början igen.']],
    ['Vad har hänt med bullarna tidigare på morgonen?','Vem är kvar i huset, och vad smaskar den på?'],
    'En bulle har redan försvunnit. Locket och att Elias bär själv visar att Elias tänker vakta resten.', { figure:BULLE }),
  O('Så kan man tänka när man drar en slutsats. Ordna tankarna. Börja med det som står i texten och sluta med slutsatsen.', ['Alltså är Omar trött.','Det står: ”Omar gäspade och la huvudet på bänken.”','Jag vet att man ofta gäspar när man har sovit för lite.'], 'BCA',
    ['Vilken av raderna är ett citat ur en text?','Mellan ledtråden och slutsatsen kommer det du redan vet.'],
    'Först ledtråden (B), sedan det man redan vet (C) och sist slutsatsen (A).', 'Leta först efter det som står i texten. Vad vet du om det?'),
  V('”Hiba ställde sig på tå och sträckte upp handen. Sedan gick hon och hämtade en pall.” Vad förstår du mellan raderna?', 'Något finns högt upp.',
    [['Något är tungt.','Vad gör Hiba med tårna och handen? Hjälper det mot något tungt?'],['Något har gått sönder.','Finns det något ord som visar det? Vad ska Hiba med pallen till?']],
    ['När brukar du ställa dig på tå?','Lägg ihop tårna, handen och pallen. Vad försöker Hiba göra?'],
    'Man ställer sig på tå och hämtar en pall när man inte når. Alltså finns saken högt upp.'),
  M('En av slutsatserna har inget stöd i texten. Vilken?', 3,
    [[1,'Läs vad Maja säger. Var har hon varit?'],[2,'Leta efter ordet ”domaren”. Vart är de på väg?']],
    ['Vilken slutsats kan du inte peka på en ledtråd till?','Läs en slutsats i taget. Leta sedan efter ledtrådar i texten.'],
    'Texten berättar bara om en lördag. Ingen ledtråd visar hur ofta Elias bakar. Då är det en gissning.',
    { instr:'Skriv slutsatsens nummer.', figure:BULLE + RADER('Maja har inte varit i köket på en stund.','Laget ska spela match samma dag.','Elias bakar bullar varje lördag.') })
];

const L2 = [
  V('Omar räddar skott som han inte klarade i höstas. Vad är den troligaste förklaringen?', 'Omar har tränat under uppehållet.',
    [['Omar har fått nya handskar till i dag.','Hur ser handskarna ut? Är de nya i dag?'],['Omar har fått en ny tränare som är snällare.','Står det något om att Leila är ny?']],
    ['Vad kan ha hänt under månaderna utan lagträning?','Titta på handskarna och på det Amira viskar i slutet.'],
    'Handskarna har fått hål på några månader, och Amira säger ”som vanligt”. Båda ledtrådarna visar att Omar har tränat.', { figure:MALVAKT }),
  V('Du säger: ”Omar har tränat mycket sedan jul.” Vilken ledtråd ger bäst stöd?', 'Handskarna från jul har redan hål.',
    [['Tussilagorna har kommit upp vid staketet.','Vad berättar blommorna om? Säger de något om Omar?'],['Leila skjuter både låga och höga skott.','Vem är det som gör något där? Vad visar det om Omars vinter?']],
    ['Vilken ledtråd skulle vara annorlunda om Omar inte hade tränat?','Leta efter något som har förändrats sedan jul.'],
    'Handskar slits när man använder dem. Nya handskar med hål visar att Omar har fångat många bollar.', { figure:MALVAKT }),
  T('Vad har Omar för plats i laget? Texten säger det inte rakt ut.', 'målvakt', ['målvakten','målis','keeper','goalie','mål','i mål','i målet','står i mål'],
    ['Vad gör Omar när Leila skjuter?','Lägg ihop handskarna med det Omar gör med bollen.'],
    'Omar har handskar, fångar bollen och tippar den över ribban. Det gör en målvakt.', 'Läs det tredje stycket igen. Vem i ett lag fångar bollen med händerna?', { instr:'Skriv ett ord.', figure:MALVAKT }),
  V('Vad har Amira troligen gjort under uppehållet?', 'Hjälpt Omar att träna',
    [['Spelat matcher i ett annat lag','Vad står det om Amira och lag? Varför är skorna leriga ändå?'],['Pratat med Leila','Vad gör Amira när Leila tittar ditåt? Vill hon att Leila ska veta?']],
    ['Varför har någon som inte spelar i ett lag leriga fotbollsskor?','Lägg ihop skorna med det Amira viskar.'],
    'Amira har leriga fotbollsskor fast hon inte är med i något lag. Hon säger också att de ses på planen ”som vanligt”.', { figure:MALVAKT }),
  M('Slutsatsen är: ”Amira och Omar brukar träna ihop.” Vilken mening är inte en ledtråd till den?', 1,
    [[2,'Vad betyder ”som vanligt”? Kan det vara en ledtråd?'],[3,'Hur blir skor leriga? Kan det vara en ledtråd?']],
    ['Vilken mening skulle passa lika bra om Amira aldrig hade varit på planen?','Fråga för varje mening: Handlar den om vad Amira och Omar brukar göra?'],
    'Blommorna visar årstiden. De säger inget om vad syskonen brukar göra.',
    { figure:MALVAKT + RADER('Vid staketet lyste de första tussilagorna.','Amira säger ”på söndag klockan åtta, som vanligt”.','Amiras fotbollsskor är alldeles leriga.') }),
  V('Omar svarar ”Inget särskilt”. Vad förstår läsaren?', 'Omar döljer något för Leila.',
    [['Omar har inte märkt att han är bättre.','Vad tittar Omar på när han svarar? Vad vet Omar om handskarna?'],['Omar tycker att Leila ställer dumma frågor.','Visar något ord att Omar är irriterad?']],
    ['Stämmer det Omar säger med det du vet om vintern?','Jämför Omars svar med hålen i handskarna. Vad gör Amira när Leila tittar?'],
    'Något har ju hänt: Omar har tränat. Omar tittar bort, och Amira gömmer ansiktet. De vill inte berätta.', { figure:MALVAKT }),
  V('Hur kände sig Omar troligen efter matcherna i höstas?', 'besviken',
    [['stolt','Hur gick matcherna? Vad gjorde Omar efteråt?'],['nyfiken','Vad vill en nyfiken person göra? Vad gjorde Omar efteråt?']],
    ['Vad gör Omar när matcherna är slut?','Lägg ihop resultatet med det Omar gör efteråt.'],
    'Omar släppte in många mål och satt sedan ensam kvar utan att prata. Tillsammans visar det att Omar var besviken.', { instr:'Välj det ord som passar bäst.', figure:MALVAKT }),
  V('”Sara sprang ner för trappan med tandborsten kvar i munnen. Skolbussen tutade utanför.” Vad förstår du mellan raderna?', 'Sara är sen till bussen.',
    [['Sara ska gå och sova.','Vart ska Sara? Vilket ljud hörs utanför?'],['Sara har glömt att borsta tänderna.','Vad har Sara i munnen? Vad visar det?']],
    ['Varför stannar Sara inte och borstar klart?','Lägg ihop farten, tandborsten och tutandet.'],
    'Sara springer, hinner inte borsta klart och bussen tutar. Tre ledtrådar visar samma sak.'),
  M('Meningarna ska visa att någon nyss har varit i köket. En av dem gör inte det. Vilken?', 3,
    [[1,'Hur länge är en spis varm? Vad visar det?'],[2,'Hur länge droppar det från något man har diskat? Vad visar det?'],[4,'Hur länge ryker te? Vad visar det?']],
    ['Vad i ett kök ändras bara en kort stund?','Fråga för varje mening: Kunde det ha sett ut så i flera veckor?'],
    'En almanacka hänger kvar hela året. Värme, vattendroppar och ånga försvinner snart, så de visar att någon nyss var där.',
    { figure:RADER('Plattan på spisen var fortfarande varm.','Det droppade från en stekpanna i diskstället.','På väggen hängde en almanacka.','Det rykte ur en kopp te.') })
];

const L3 = [
  V('Vilken slutsats har starkast stöd i texten?', 'Noah skriver melodierna.',
    [['Johan skriver melodierna.','Hur brukar Johan skriva sina noter? Vem kan en melodi som ingen har spelat?'],['Någon på radion skriver melodierna.','Vem är det som säger det? Stämmer det med ledtrådarna?']],
    ['Vem vet något som bara den som skrev kan veta?','Samla allt som händer efter att Sara kommer in. Vem pekar ledtrådarna på?'],
    'Noah nynnar på en melodi som ingen har spelat och har en grön fläck på fingret. Dessutom vet Noah hur takten ska låta.', { figure:NOTER }),
  V('Vilka två ledtrådar säger mest om vem som skriver melodierna?', 'Den gröna fläcken och den ospelade melodin',
    [['De torra bänkarna och musiken på radion','Kan vem som helst torka bänkar? Är det säkert att någon har lyssnat på radio?'],['Tystnaden och händerna i fickorna','Det visar att Noah döljer något. Men visar det vad?']],
    ['Vilka ledtrådar har med just de här noterna att göra?','Pröva varje par: Kan det lika gärna betyda något helt annat?'],
    'Bläcket och melodin hänger ihop med notbladen. Tystnaden visar bara att Noah döljer något, inte vad.', { figure:NOTER }),
  V('Säg att den gröna fläcken var den enda ledtråden. Varför skulle du ändå inte veta säkert vem som skriver melodierna?', 'Fläcken kan ha kommit från något annat.',
    [['Fläcken är för liten för att synas.','Vem har sett den? Vad kan man undra om den?'],['Fläcken har inte med färgen på noterna att göra.','Vilken färg har noterna? Vilken färg har fläcken?']],
    ['Vad mer kan ge en grön fläck på fingret?','Fundera på vad som händer när flera ledtrådar pekar åt samma håll.'],
    'En ensam ledtråd kan ha många förklaringar, till exempel en tuschpenna. Flera ledtrådar tillsammans gör slutsatsen säkrare.', { figure:NOTER }),
  V('Varför säger Sara ingenting om fläcken?', 'Hon märker att Noah vill ha sin hemlighet i fred.',
    [['Hon har inte sett att Noah har något på fingret.','Läs meningen om fickorna igen. Vad hann Sara se?'],['Hon är arg på Noah och vill inte prata mer med honom.','Vad gör Sara i stället? Brukar en arg person göra så?']],
    ['Vad gör Noah med händerna, och vad gör Sara sedan?','Jämför två saker: att fråga om fläcken och att spela melodin. Vilket är vänligast?'],
    'Noah gömmer händerna. Sara har sett fläcken men spelar melodin i stället. Så visar hon att den är bra utan att avslöja något.', { figure:NOTER }),
  V('Vad visar Noahs sista replik mellan raderna?', 'Noah vågar visa att melodin betyder något.',
    [['Noah har börjat spela cello i orkestern.','Vad står det om Noah och instrument? Hur kan Noah veta hur takten ska låta?'],['Noah tycker fortfarande att musik är tråkigt.','Stannar man kvar och ger råd om något tråkigt?']],
    ['Hur kan Noah veta hur den tredje takten ska låta?','Jämför repliken med det Noah sa om radion.'],
    'Bara den som har tänkt ut melodin vet hur den ska låta. Noah slutar gömma sig, men säger det inte rakt ut.', { figure:NOTER }),
  M('Noah brukar säga att musik är tråkigt. Vilken mening talar tydligast emot det?', 2,
    [[1,'Vad säger det om musik? Kan man torka bänkar utan att tycka om musik?'],[3,'Det visar att Noah blir överraskad. Vad säger det om musik?']],
    ['Vad gör man när något är tråkigt?','Leta efter en mening där Noah väljer att stanna hos musiken.'],
    'Noah hade kunnat gå men stannar och lyssnar till slutet. Det någon gör kan säga mer än det personen säger.',
    { figure:NOTER + RADER('Noah var där och torkade av bänkarna.','När hon var klar stod Noah kvar.','Noah tystnade tvärt.') }),
  O('Så tänker Sara. Ordna tankarna så att den ena leder till den andra.', ['Det betyder att bara den som har skrivit melodin kan den.','Ingen har spelat veckans melodi än.','Alltså har Noah troligen skrivit den.','Men Noah nynnar på den, så Noah kan den redan.'], 'BADC',
    ['Vilken rad går att förstå utan de andra?','Titta på hur raderna börjar: Det betyder, Men, Alltså. Vad behöver komma före?'],
    'Först det Sara vet (B) och vad det betyder (A). Sedan det hon hör (D) och till sist slutsatsen (C).', 'Vilken rad är utgångspunkten? Vad visar orden Men och Alltså?'),
  V('”Vilken skön tystnad”, sa läraren och höll för öronen. Vad förstår du mellan raderna?', 'Det är hög ljudnivå i rummet.',
    [['Det är nästan helt tyst i rummet.','Vad gör läraren samtidigt? Passar det till orden?'],['Läraren har tappat sin röst.','Vad gör läraren i första delen av meningen?']],
    ['Passar det läraren säger ihop med det läraren gör?','När ord och handling säger olika saker, vad litar du mest på?'],
    'Läraren skojar och säger tvärtom. Händerna för öronen är ledtråden som visar vad som menas.'),
  V('Stolarna i matsalen står på borden, och lampan är släckt. Någon säger: ”Matsalen har stängt för i dag.” Vilken ny ledtråd gör slutsatsen osäker?', 'Utanför dörren köar en klass med brickor.',
    [['Golvet är nytorkat och blänker.','När torkar man golvet? Passar det med att det är stängt?'],['Klockan på väggen visar halv fem.','Brukar skolmatsalar ha öppet då?']],
    ['Vad skulle du inte vänta dig att se om matsalen var stängd?','Pröva en ledtråd i taget. Stöder den slutsatsen, eller talar den emot?'],
    'Ingen köar med bricka till en stängd matsal. En ny ledtråd kan göra att du måste tänka om.')
];

/* ---------- Del 2: När personerna pratar (svenska-ak6-dialog-skiljetecken) ---------- */
const PANN = FIG.lastext('Den sista pannkakan', NR([
  'På bordet stod ett fat med en enda pannkaka.',
  '– Vem ska ha den? frågade Ali.',
  '– Jag, sa Sara. Jag har bara ätit tre.',
  '– Jag har bara ätit fyra, sa Ali.',
  '– Då delar vi på den, föreslog Sara.',
  'Medan de letade efter en kniv sträckte mormor fram sin gaffel.',
  '– Vilken pannkaka? sa mormor med munnen full.']));
const SOPPA = FIG.lastext('Salt', NR([
  '– Skulle det vara ett kryddmått salt eller en matsked? frågade Elias.',
  'Amira letade i receptet. Mitt på sidan fanns en stor fettfläck.',
  '– Kryddmått, sa hon till slut.',
  '– Är du säker?',
  '– Nästan.',
  'Elias såg ner i soppan. Måttet i hans hand var ganska stort.',
  '– Hur säker är nästan? frågade han tyst.',
  'Amira tog en sked, blåste på den och smakade. Hon blundade hårt. Sedan drack hon två glas vatten.',
  '– Vi kan kalla den havssoppa, sa hon.']));
const RADNR = { instr:'Skriv radens nummer.' };
const REPLIK = { instr:'Välj den rad som är rätt skriven.' };
const TECKEN = { instr:'Välj det tecken som ska stå i luckan.' };

const D1 = [
  V('Vad är en replik?', 'Det en person säger',
    [['Den som berättar historien','Vad kommer efter ett talstreck: en person eller några ord?'],['Ett tecken i slutet av en mening','Tänk på en teater. Vad är det skådespelarna lär sig utantill?']],
    ['Vad lär sig en skådespelare utantill?','Tänk på vad som står efter ett talstreck.'],
    'En replik är det en person säger. Flera repliker blir en dialog.'),
  V('Liam undrar om maten är klar. Vilken rad är rätt?', '– Är maten klar? frågade Liam.',
    [['– Är maten klar, frågade Liam?','Vilka ord är själva frågan? Var slutar den?'],['Är maten klar? – frågade Liam.','Vem säger de första orden? Var ska talstrecket stå då?']],
    ['Vilka ord säger Liam?','Säg bara det Liam säger. Vilket tecken hör till de orden?'],
    'Frågan är ”Är maten klar?”. Talstrecket står först, och frågetecknet står direkt efter frågan.', REPLIK),
  V('– Soppan smakar citron__ sa Maja.', 'kommatecken',
    [['punkt','Är hela meningen slut där? Vad kommer efter?'],['frågetecken','Frågar Maja något, eller berättar hon något?']],
    ['Frågar Maja, ropar hon eller berättar hon bara?','Meningen fortsätter med ”sa Maja”. Vilket tecken passar mitt i en mening?'],
    'Repliken är ett påstående. Då står det ett kommatecken före ”sa”.', TECKEN),
  V('– Backa, tårtan välter__ ropade Ali.', 'utropstecken',
    [['punkt','Hur låter det när Ali säger det? Är meningen slut?'],['frågetecken','Vill Ali veta något, eller vill Ali varna någon?']],
    ['Hur låter Alis röst?','Läs raden högt. Titta på ordet efter luckan.'],
    'Ali ropar. Utropstecknet hör till repliken och står före ”ropade”.', TECKEN),
  M('Replikerna har hamnat efter varandra: ”– Vill du ha saft? frågade Sara. – Ja, gärna, sa Omar. – Då hämtar jag glas, sa Sara.” Hur många rader ska dialogen ha?', 3,
    [[1,'Kan två personers repliker stå på samma rad?'],[2,'Det är två personer. Men hur många gånger börjar någon ny prata?']],
    ['När börjar man på en ny rad i en dialog?','Räkna hur många gånger någon ny tar över.'],
    'Först talar Sara, sedan Omar och sedan Sara igen. Varje gång någon ny pratar blir det en ny rad.', { instr:'Skriv antalet rader.' }),
  T('Vilket ord är anföringsverbet? ”– Väck inte katten, viskade Elias.”', 'viskade', ['viska','viskar'],
    ['Vilket ord berättar hur Elias pratar?','Anföringsverbet står nära namnet på den som talar.'],
    '”Viskade” visar att Elias säger något och hur det låter.', 'Titta efter repliken. Vilket ord berättar att någon säger något?'),
  V('Man kan visa repliker på två sätt. Vilken rad använder citattecken?', '”Nu börjar filmen”, sa Noah.',
    [['– Nu börjar filmen, sa Noah.','Vilket tecken står först på raden? Vad heter det?'],['Noah sa att filmen började nu.','Står Noahs egna ord där? Finns det några tecken runt dem?']],
    ['Hur ser citattecken ut?','Leta efter tecken både före och efter det Noah säger.'],
    'Citattecken står på båda sidor om repliken. Ett talstreck står bara i början.', { instr:'Välj en rad.' }),
  O('Ordna replikerna så att dialogen hänger ihop.', ['– Var hittade du den? frågade Omar.','– Ja, jag fick den i går, svarade Hiba.','– På loppisen vid torget, sa Hiba.','– Har du en ny cykel? frågade Omar.'], 'DBAC',
    ['Vilken replik går att förstå utan de andra?','Para ihop varje fråga med ett svar.'],
    'Först frågar Omar om cykeln (D), och Hiba svarar ja (B). Sedan frågar Omar var (A), och Hiba berättar det (C).', 'Leta efter den fråga som säger vad de pratar om. Vilket svar hör till den?'),
  M('Tre elever har skrivit samma dialog. I vilken version är radbytet rätt?', 3,
    [[1,'Hur många personer talar på samma rad?'],[2,'Var byts raden? Har någon ny börjat prata då?']],
    ['När ska det bli en ny rad?','Leta efter stället där Sara slutar och Ali börjar.'],
    'I version 3 har Sara en rad och Ali en rad. Då ser läsaren direkt att det är två som pratar.',
    { instr:'Skriv versionens nummer.', figure:FIG.lastext('Version 1', ['– Får jag låna ditt sudd? frågade Sara. – Visst, sa Ali.']) + FIG.lastext('Version 2', ['– Får jag låna','ditt sudd? frågade Sara. – Visst, sa Ali.']) + FIG.lastext('Version 3', ['– Får jag låna ditt sudd? frågade Sara.','– Visst, sa Ali.']) })
];

const D2 = [
  V('Varför har rad 6 inget talstreck?', 'Där berättar texten vad mormor gör.',
    [['Där säger mormor något väldigt tyst.','Säger någon något på den raden?'],['Där pratar Ali och Sara samtidigt.','Vad gör Ali och Sara på den raden? Hörs några ord?']],
    ['Säger någon något på rad 6?','Jämför rad 6 med rad 7. Vad är skillnaden?'],
    'Talstrecket visar att någon talar. På rad 6 händer det något, men ingen säger något.', { figure:PANN }),
  M('På en rad talar samma person både före och efter anföringsverbet. Vilken?', 3,
    [[2,'Vad kommer efter ”frågade Ali”? Säger Ali något mer?'],[5,'Vad kommer efter ”föreslog Sara”? Säger Sara något mer?'],[7,'”Med munnen full” berättar hur mormor pratar. Är det något mormor säger?']],
    ['Vilka rader börjar med talstreck?','Leta efter ett ”sa” som står mitt på raden. Vem säger det som kommer efter?'],
    'Sara säger först ”Jag” och fortsätter med ”Jag har bara ätit tre”. Det är samma person, så det blir ingen ny rad.', { figure:PANN, ...RADNR }),
  M('En av raderna har fel skiljetecken. Vilken?', 1,
    [[2,'Repliken är en fråga. Var står frågetecknet?'],[3,'Liam berättar något. Vilket tecken står före ”sa”?'],[4,'Pappa ropar. Var står utropstecknet?']],
    ['Vilket tecken ska stå före ”sa” när någon bara berättar något?','Läs varje rad högt. Tar meningen slut före ”sa”?'],
    'Meningen fortsätter med ”sa Liam”. Därför ska det vara ett kommatecken efter ”paj”, inte en punkt.',
    { figure:RADER('– Jag har bakat en paj. sa Liam.','– Vad är det i den? undrade pappa.','– Rabarber från trädgården, sa Liam.','– Då tar jag två bitar! ropade pappa.'), ...RADNR }),
  V('– Jag orkar inte ett steg till, ___ Noah och sjönk ner på bänken.', 'stönade',
    [['jublade','Hur låter någon som jublar? Hur mår Noah?'],['frågade','Är repliken en fråga?']],
    ['Hur låter Noah just nu?','Titta på vad Noah säger och vad Noah gör. Vilket verb passar till båda?'],
    'Noah är slut. ”Stönade” visar hur repliken låter, och det stämmer med att Noah sjunker ner.', { instr:'Välj det anföringsverb som passar bäst.' }),
  V('Maja viskar en fråga. Skriv om raden med citattecken: ”– Är du vaken? viskade Maja.”', '”Är du vaken?” viskade Maja.',
    [['”Är du vaken”? viskade Maja.','Hör frågetecknet till det Maja säger? Var ska det stå då?'],['”Är du vaken? viskade Maja.”','Säger Maja orden ”viskade Maja”?']],
    ['Vilka ord kommer ur Majas mun?','Sätt citattecken runt det Maja säger. Vilket tecken hör till de orden?'],
    'Bara Majas ord står inom citattecknen. Frågetecknet hör till frågan, så det är också innanför.', REPLIK),
  V('Elias berättar att bussen har gått. Vilken rad är rätt?', '”Bussen har gått”, sa Elias.',
    [['”Bussen har gått.” sa Elias.','Är hela meningen slut före ”sa”?'],['”Bussen har gått” sa, Elias.','Vad ska kommat skilja åt: repliken och ”sa”, eller ”sa” och namnet?']],
    ['Vad står mellan repliken och ”sa” när någon berättar något?','Leta efter raden där tecknet står direkt efter det avslutande citattecknet.'],
    'Repliken är ett påstående. Kommatecknet står efter det avslutande citattecknet, före ”sa”.', REPLIK),
  V('Vad ska strykas? ”– Kommer du snart?, frågade Amira.”', 'kommatecknet',
    [['frågetecknet','Hur ser läsaren då att Amira frågar något?'],['talstrecket','Hur ser läsaren då att någon talar?']],
    ['Hur många skiljetecken står det före ”frågade”?','Bara ett av tecknen behövs där. Vilket visar hur Amira låter?'],
    'Frågetecknet räcker. Efter ett frågetecken eller utropstecken skriver man inget kommatecken före anföringsverbet.', { instr:'Välj ett tecken.' }),
  M('På vilken rad har två personers repliker hamnat ihop?', 2,
    [[1,'Hur många talar på den raden?'],[3,'Titta efter anföringsverbet. Vem fortsätter att tala?']],
    ['Hur många namn på talare finns det på varje rad?','Räkna talstrecken på varje rad.'],
    'På rad 2 talar först Hiba och sedan Noah. Noahs replik ska få en egen rad.',
    { figure:RADER('– Bollen fastnade i häcken, sa Noah.','– Jag når den med en pinne, sa Hiba. – Akta taggarna! sa Noah.','– Ingen fara, sa Hiba. Jag har handskar.'), ...RADNR }),
  O('Maja och Liam ska sätta upp ett tält. Ordna replikerna.', ['”Vad står det först i den?” frågade Maja.','”Att man ska läsa allt innan man börjar”, läste Liam.','”Har du satt upp ett tält förut?” frågade Maja.','”Aldrig, men här är en instruktion”, sa Liam.'], 'CDAB',
    ['Vad pratar de om? Vilken replik säger det?','”Den” i Majas andra fråga betyder något som Liam har nämnt. Vad?'],
    'Maja frågar om tältet (C). Liam har en instruktion (D). Maja frågar vad som står i den (A), och Liam läser (B).', 'Vad är ”den” i Majas fråga? Vilken replik måste komma före?')
];

const D3 = [
  T('Vem säger ”Nästan” på rad 5?', 'Amira', ['det är Amira','amira säger det'],
    ['Vem frågar något på rad 4?','Följ dialogen bakåt till en rad med namn. De två turas om.'],
    'Amira talar på rad 3. Ny rad betyder ny talare, så Elias frågar på rad 4 och Amira svarar på rad 5.', 'Börja på rad 3. Vem talar där? Vad betyder det att raden byts?', { instr:'Skriv ett namn.', figure:SOPPA }),
  V('Rad 4 och 5 har inget anföringsverb. Varför fungerar det ändå?', 'De två turas om, så man vet vem som talar.',
    [['Korta repliker får aldrig ha något anföringsverb.','Titta på rad 3. Är den repliken lång?'],['Det spelar ingen roll vem som säger vad i en dialog.','Vad händer med berättelsen om man blandar ihop vem som är osäker?']],
    ['Hur många personer är med i samtalet?','Läs rad 3, 4 och 5. Hur kan du räkna ut vem som talar?'],
    'Det är bara två som talar, och varje ny rad visar att den andra tar över. Då går dialogen också fortare.', { figure:SOPPA }),
  V('Vad gör rad 8 för berättelsen?', 'Den visar hur soppan smakar utan att säga det.',
    [['Den förklarar vad som står i receptet.','Står det något om receptet på rad 8?'],['Den berättar vem som sa repliken på rad 7.','Vem frågade på rad 7? Vad gör Amira på rad 8?']],
    ['Varför dricker Amira så mycket vatten?','Berättande rader visar vad personerna gör. Vad förstår du av det Amira gör?'],
    'Amira blundar hårt och dricker två glas vatten. Då förstår läsaren att soppan är för salt, och nästa replik blir rolig.', { figure:SOPPA }),
  V('”– Det var ju kul, muttrade Sara.” Vad berättar anföringsverbet?', 'Sara menar troligen tvärtom.',
    [['Sara skrattar högt åt något.','Hur låter det när någon muttrar?'],['Sara vill veta mer om något.','Är repliken en fråga? Vad betyder muttra?']],
    ['Hur låter någon som muttrar?','Byt ”muttrade” mot ”jublade”. Vad händer med betydelsen?'],
    'Den som muttrar låter missnöjd. Verbet gör att läsaren hör repliken på ett annat sätt än orden säger.'),
  M('Vilken version följer reglerna för dialog?', 2,
    [[1,'Hur visas Liams replik, och hur visas Majas? Är det samma sätt?'],[3,'Titta på frågan. Var ska frågetecknet stå?']],
    ['Vad ska vara lika genom hela dialogen?','Kontrollera två saker: hur replikerna visas och var tecknen står.'],
    'Version 1 blandar talstreck och citattecken. I version 3 står frågetecknet efter namnet. Version 2 använder ett sätt och har tecknen på rätt plats.',
    { instr:'Skriv versionens nummer.', figure:FIG.lastext('Version 1', ['– Regnar det? frågade Liam.','”Bara lite”, sa Maja.']) + FIG.lastext('Version 2', ['”Regnar det?” frågade Liam.','”Bara lite”, sa Maja.']) + FIG.lastext('Version 3', ['– Regnar det, frågade Liam?','– Bara lite, sa Maja.']) }),
  V('Någon har skrivit: ”– Vi vann, skrek Maja!” Vilken förklaring av felet är bäst?', 'Det är Maja som skriker, inte berättaren.',
    [['Utropstecken hör hemma i rubriker och på skyltar.','Får en replik ha utropstecken? När då?'],['Skrek är inte ett anföringsverb som man kan använda.','Berättar ”skrek” hur Maja säger något?']],
    ['Vilka ord ska låta högt?','Läs raden högt med två röster: Maja och berättaren.'],
    'Utropstecknet hör till Majas ord: – Vi vann! skrek Maja. Berättarens del slutar med punkt.'),
  V('Sara vill egentligen inte låna ut sin cykel. Vilken replik visar det utan att säga det?', '– Jo, kanske … om du är försiktig, sa Sara.',
    [['– Ta den du, jag har hjälmen här! sa Sara.','Hur låter Sara: tveksam eller glad?'],['– Jag vill inte låna ut min cykel, sa Sara.','Måste läsaren läsa mellan raderna där?']],
    ['Hur låter någon som tvekar?','Leta efter en replik där orden säger ja men låter som nej.'],
    '”Kanske”, pausen och villkoret visar att Sara tvekar. En replik kan visa en känsla utan att nämna den.', { instr:'Välj en replik.' }),
  O('Ordna raderna så att dialog och berättande hänger ihop.', ['– Vilken vas? frågade Noah.','– Den som nyss stod där, sa Ali.','– Rör inte vasen! ropade Ali.','Just när Noah frågade stötte armbågen till den.'], 'CADB',
    ['Vad är det Noah frågar om? Vem har nämnt det?','Den berättande raden börjar med ”Just när Noah frågade”. Vad måste komma före?'],
    'Ali varnar (C), och Noah frågar (A). I samma stund händer olyckan (D). Då stämmer Alis svar: vasen står inte där längre (B).', 'Titta på orden ”Just när” och ”nyss”. Vad har hänt före?'),
  M('Hiba, Omar och Elias pratar. På vilken rad kan läsaren inte vara säker på vem som talar?', 3,
    [[2,'Vad står efter repliken?'],[1,'Vad står efter repliken?'],[4,'Vad står efter repliken?']],
    ['Vad behöver läsaren när fler än två pratar?','Pröva att läsa varje rad med Elias röst. Var kan det stämma?'],
    'Omar har just talat, så rad 3 kan vara Elias eller Hiba. När tre personer pratar behövs namnen oftare.',
    { figure:RADER('– Vem vill hoppa först? frågade Hiba.','– Inte jag, sa Omar.','– Inte jag heller.','– Då väntar vi väl lite, sa Omar.'), ...RADNR })
];

omrade({
  arskurs: 6, amne: 'svenska', omrade: 'lasa-och-skriva', namn: 'Läsa och skriva',
  vadKanDu: [
    { del:'svenska-ak6-lasa-mellan-raderna', spar:1, uppgift:L1[7] },
    { del:'svenska-ak6-dialog-skiljetecken', spar:1, uppgift:D1[1] },
    { del:'svenska-ak6-lasa-mellan-raderna', spar:2, uppgift:L2[1] },
    { del:'svenska-ak6-dialog-skiljetecken', spar:2, uppgift:D2[2] },
    { del:'svenska-ak6-dialog-skiljetecken', spar:2, uppgift:D2[4] },
    { del:'svenska-ak6-lasa-mellan-raderna', spar:3, uppgift:L3[1] },
    { del:'svenska-ak6-dialog-skiljetecken', spar:3, uppgift:D3[8] }
  ],
  delar: {
    'svenska-ak6-lasa-mellan-raderna': {
      titel: 'Läsa mellan raderna',
      forklaring: [
        'En text säger inte allt. När du förstår det som inte står direkt läser du [[mellan raderna|läsa mellan raderna]].',
        'Leta efter [[ledtrådar|ledtråd]]: vad personerna gör, vad de säger och hur det ser ut omkring dem. Lägg till det du redan vet. Då kan du dra en [[slutsats]].',
        'En bra slutsats har helst stöd av flera ledtrådar. Kan du inte peka på någon ledtråd är det bara en [[gissning]].'
      ],
      exempel: { titel: 'Exempel: från ledtråd till slutsats', steg: [
        'Jag läser: ”Ingen sa något på bussen hem från matchen. Tränaren frågade om de skulle stanna och köpa glass. Alla skakade på huvudet.”',
        'Jag hittar ledtrådar: ingen säger något, och ingen vill ha glass.',
        'Jag lägger till det jag vet: ett lag som har vunnit brukar prata och skratta.',
        'Jag drar en slutsats: laget har troligen förlorat.'
      ] },
      ord: {
        'läsa mellan raderna': 'Att förstå det som texten visar men inte säger rakt ut.',
        'ledtråd': 'Ett ord eller en detalj i texten som visar något.',
        'slutsats': 'Det du kommer fram till när du lägger ihop ledtrådarna med det du vet.',
        'gissning': 'Något du tror utan att ha en ledtråd som visar det.'
      },
      antal: 8,
      spar: { 1: L1, 2: L2, 3: L3 },
      skriv: {
        uppgift: 'Läs texten. Vad finns i kartongen, och varför är den där? Skriv 6–10 meningar och visa hur du vet.\n\nKartongen i hallen\nNär Amira kom hem stod det en kartong i hallen. Den hade små hål i locket. Bredvid låg en påse hö.\n– Stäng dörren försiktigt, viskade pappa.\nAmira smög närmare. Något rasslade till i kartongen.\nMamma kom ut från köket med en morot i handen.\n– Du har ju önskat så länge, sa mamma.',
        checklista: ['Jag skriver vad jag tror finns i kartongen.','Jag har med minst två ledtrådar från texten.','Jag skriver något jag redan vet som hjälper mig.','Jag har skrivit 6–10 meningar.'],
        exempel: 'Jag tror att det finns … i kartongen. En ledtråd är att …',
        modell: {
          1: 'Jag tror att det finns en kanin i kartongen. Den har hål i locket. Djur behöver luft. Det ligger hö bredvid. Jag vet att kaniner äter hö. Amira har nog önskat sig en kanin.',
          2: 'Jag tror att Amira ska få en kanin. En ledtråd är hålen i locket, för ett djur måste kunna andas. En annan ledtråd är höet och moroten. Jag vet att kaniner äter hö, och många ger dem en bit morot ibland. Något rasslar också, så det som finns där inne rör sig. Pappa viskar, och det gör man för att inte skrämma ett djur. Mamma säger att Amira har önskat länge. Därför tror jag att kaninen är en present.',
          3: 'I kartongen finns troligen ett litet djur som äter hö, till exempel en kanin eller ett marsvin. Hålen i locket visar att någon behöver luft. Rasslet visar att någon rör sig. Höet och moroten berättar vad djuret äter. En hund eller katt äter inte hö, så de passar inte. Jag kan däremot inte veta om det är en kanin eller ett marsvin, för båda äter hö. Pappas viskning visar att djuret kan bli rädd i sitt nya hem. Mammas replik förklarar varför kartongen är där. Amira har önskat sig ett djur, och i dag händer det.'
        }
      }
    },
    'svenska-ak6-dialog-skiljetecken': {
      titel: 'När personerna pratar',
      forklaring: [
        'En [[dialog]] består av [[repliker|replik]]. Visa dem med [[talstreck]] eller med [[citattecken]]. Välj ett sätt i hela texten.',
        'Ny talare får en ny rad. Då ser läsaren att någon annan pratar.',
        'Frågetecken och utropstecken står direkt efter det personen säger, före [[anföringsverbet|anföringsverb]]: – Kan du simma? undrade Ali. Är repliken ett påstående skriver du kommatecken: – Bara på rygg, sa Hiba.',
        'Med citattecken står kommatecknet efter det sista citattecknet: ”Bara på rygg”, sa Hiba. Frågetecken och utropstecken står innanför: ”Kan du simma?” undrade Ali.'
      ],
      exempel: { titel: 'Exempel: från rörigt till tydligt', steg: [
        'Rörigt: Vill du byta plats frågade Elias Gärna sa Maja',
        'Jag letar efter vem som talar: först Elias, sedan Maja. Det blir två rader.',
        'Jag sätter talstreck före varje replik.',
        'Jag väljer tecken: Elias frågar, så där blir det frågetecken. Maja berättar vad hon vill, så där blir det kommatecken.',
        'Tydligt:\n– Vill du byta plats? frågade Elias.\n– Gärna, sa Maja.'
      ] },
      ord: {
        'dialog': 'När två eller flera personer pratar med varandra.',
        'replik': 'Det en person säger.',
        'talstreck': 'Strecket – som står först när någon talar.',
        'citattecken': 'Tecknen ” ” som står på båda sidor om det någon säger.',
        'anföringsverb': 'Ett ord som visar att någon säger något, till exempel sa, frågade, ropade eller suckade.'
      },
      antal: 8,
      spar: { 1: D1, 2: D2, 3: D3 },
      skriv: {
        uppgift: 'Två personer ska komma överens om ett namn. Det kan vara till en katt, ett lag eller en robot. De tycker olika. Skriv deras dialog på 6–10 rader.\n\nLåt minst en rad berätta vad någon gör. Välj talstreck eller citattecken.',
        checklista: ['Varje ny talare har fått en ny rad.','Alla repliker har talstreck, eller så har alla citattecken.','Rätt tecken står före varje anföringsverb.','Jag har 6–10 rader, och minst en berättar vad någon gör.'],
        exempel: '– Den ska heta Skruven, sa Ali.\n– Varför då? frågade …',
        modell: {
          1: '– Vad ska katten heta? frågade Sara.\n– Tiger, sa Omar.\n– Men den är ju svart! sa Sara.\nKatten hoppade ner i Omars väska.\n– Då får den heta Väskan, sa Omar.\n– Ja! ropade Sara.',
          2: '– Laget ska heta Blixten, sa Hiba.\n– Vi är inte så snabba, sa Liam.\nHiba tittade på laget. Två spelare satt i gräset och åt banan.\n– Vad föreslår du då? frågade hon.\n– Bananerna, sa Liam.\n– Det låter inte så farligt, suckade Hiba.\n– Precis! sa Liam. Ingen kommer att ana hur bra vi är.\nHiba log och skrev upp namnet.',
          3: '”Den ska heta Einar”, sa Maja bestämt.\nNoah gick ett varv runt roboten. Ett hjul hängde löst.\n”Einar är ett namn för någon som fungerar”, sa Noah.\n”Vad vill du kalla den då?” frågade Maja.\n”Försök Sju.”\n”Det är väl inget namn!”\nRoboten pep till, rullade en halv meter och välte.\n”Försök Åtta”, sa de samtidigt.'
        }
      }
    }
  }
});
})();
/* === SLUT: lasa-och-skriva === */

/* === OMRÅDE: tala-lyssna-och-samtala === */
/* === OMRÅDE: tala-lyssna-och-samtala === */
/* Alla texter och samtal är egna. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, fel, text): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, text = '') => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: text + FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* T(fråga, svar, [godkända varianter], [ledtrådar], lösning, fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* M(fråga, rätt nummer, [[fel nummer, förklaring], …], [ledtrådar], lösning, tillägg): en menings, rads eller repliks nummer */
const M = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const NR = r => r.map((x, i) => `${i + 1}. ${x}`);
const RADER = (...r) => FIG.lastext(null, NR(r));

/* ---------- Del 1: För eller emot? (svenska-ak6-argumentera-muntligt) ---------- */
const RESA = FIG.lastext('Vart ska klassresan gå?', NR([
  'Amira: Jag tycker att vi ska åka till äventyrsbadet, för där finns något för alla. Den som inte gillar rutschkanor kan till exempel spela minigolf i trädgården.',
  'Noah: Jag förstår att badet låter roligt, men det blir trångt där på sommaren. Jag vill hellre till djurparken.',
  'Sara: Djurparken är bäst, för den är bättre än allt annat.',
  'Amira: Trångt kan det bli. Men om vi åker på en måndag är det färre gäster.',
  'Noah: Tänk på resan också. Till badet tar bussen tre timmar, men till djurparken tar den bara en. Då hinner vi vara där mycket längre.',
  'Amira: Det visste jag inte. Då röstar jag också på djurparken.']));
const FILM = FIG.lastext('Ska man få redovisa med en film?', [
  'Liam: Ja, det tycker jag. Med film kan man ta om tills man är nöjd. I höstas glömde jag slutet på min redovisning. Det hade inte hänt på film.',
  'Hiba: Jag tycker att vi ska stå framför klassen, för då kan publiken ställa frågor direkt. När jag berättade om vulkaner lärde jag mig mest av frågorna.']);
const SVAR = { instr:'Välj det svar som är bäst i ett samtal.' };

const A1 = [
  V('Frågan är: ”Ska klassen ha en hylla med spel?” Vilken mening är ett argument för?', 'Man lär känna fler när man spelar ihop.',
    [['Jag vill verkligen ha en hylla med spel.','Får du veta varför? Är det ett skäl eller en åsikt?'],['Vilka spel ska vi ha på hyllan?','Är det ett skäl, eller är det en fråga?']],
    ['Vilken mening svarar på frågan ”varför”?','Ett argument är ett skäl. Pröva att säga ”för” före varje mening.'],
    'Meningen ger ett skäl till att ha spel. Den förklarar varför det är bra.'),
  M('Elias talar om en spelhylla. Vilken mening är ett exempel ur verkligheten?', 3,
    [[1,'Vad är det Elias säger där: vad han tycker eller vad som har hänt?'],[2,'Det är ett skäl. Var berättar Elias om något som har hänt?']],
    ['Var berättar Elias om en viss händelse?','Ett exempel visar något som har hänt eller kan hända. Leta efter en tid.'],
    'Mening 1 är åsikten och mening 2 är argumentet. Mening 3 visar med en händelse att argumentet stämmer.',
    { figure:RADER('Jag tycker att vi ska ha en spelhylla.','Då har vi något att göra när vi är klara.','I går satt tre av oss och väntade i tio minuter.') }),
  V('”Vi borde ha spel i klassrummet, ___ alla kan vara med.”', 'eftersom',
    [['men','”Men” visar en motsats. Vad ska komma efter luckan: ett skäl eller en motsats?'],['fast','”Fast” visar att något talar emot. Talar slutet av meningen för eller emot spel?']],
    ['Vad berättar slutet av meningen?','Du behöver ett ord som kommer före ett skäl.'],
    '”Eftersom” visar att det kommer ett skäl. Då hör åsikten och argumentet ihop.', { instr:'Välj det ord som passar i luckan.' }),
  V('En klasskompis säger: ”Spel tar tid från lektionerna.” Vad säger du först, för att visa att du har lyssnat?', 'Jag förstår att du tänker på tiden.',
    [['Jag tycker ändå att vi ska ha spel.','Märker din klasskompis att du har hört skälet?'],['Så är det inte alls, det vet alla.','Hur känns det att få det svaret? Vad var din klasskompis orolig för?']],
    ['Vad är din klasskompis orolig för?','Säg det viktigaste ur din klasskompis mening med egna ord.'],
    'Du visar att du har hört skälet. Sedan kan du fortsätta med ”men” och ditt eget argument.', SVAR),
  O('Ordna meningarna så att du först säger vad du tycker och sedan varför. Sluta med det du vill att klassen gör.', ['Rösta därför ja till spelhyllan!','Jag tycker att klassen ska ha en spelhylla.','Man tränar nämligen på att vänta på sin tur.'], 'BCA',
    ['Vad behöver de som lyssnar få veta först?','”Därför” visar att något redan har sagts. Vad?'],
    'Först åsikten (B), sedan argumentet (C) och sist det du vill att klassen gör (A).', 'Vilken mening säger vad du tycker? Börja där.'),
  V('Du vill ha en spelhylla. Vilket motargument kan du få höra?', 'Kort och tärningar kan komma bort.',
    [['Hyllan får plats här.','Talar det för eller emot en spelhylla?'],['Många tycker om att spela.','Talar det för eller emot en spelhylla?']],
    ['Vad kan den säga som inte vill ha någon spelhylla?','Ett motargument är ett skäl för den andra sidan.'],
    'Det är ett skäl emot spelhyllan. Om du har tänkt på det i förväg kan du förbereda ett svar.'),
  V('Någon säger: ”Det blir för högljutt när ni spelar.” Vilket svar handlar om saken och inte om personen?', 'Vi kan ha en regel om att viska när vi spelar.',
    [['Du klagar alltid på allt.','Vem handlar svaret om? Vad gällde det från början?'],['Du är bara sur för att du brukar förlora.','Vem handlar svaret om? Vad gällde det från början?']],
    ['Vad gäller problemet: ljudet eller den som pratar?','Leta efter svaret som gör något åt ljudet.'],
    'Svaret tar upp ljudet och ger ett förslag. De andra svaren handlar om hur personen är.', SVAR),
  M('Vilken av meningarna är en åsikt?', 2,
    [[1,'Kan man räkna och kontrollera det?'],[3,'Kan man titta efter och kontrollera det?']],
    ['Vilken mening kan man tycka olika om?','Pröva att säga ”Jag tycker att” före varje mening. När låter det rätt?'],
    'Man kan tycka olika om vad som är roligt. De andra två går att kontrollera genom att titta på brädet.',
    { figure:RADER('Ett schackbräde har 64 rutor.','Schack är det roligaste spelet.','Rutorna är ljusa och mörka.') }),
  T('Du vill övertyga någon. Vad kallas skälet som du använder? Ordet har åtta bokstäver och börjar på a.', 'argument', ['ett argument','argumentet','argumenten'],
    ['Vad behöver du mer än en åsikt för att övertyga någon?','Ordet hör ihop med verbet argumentera.'],
    'Ett skäl kallas argument. Åsikten säger vad du tycker, och argumentet säger varför.', 'Åsikten är vad du tycker. Vad heter det som förklarar varför?')
];

const REPLIKNR = { instr:'Skriv replikens nummer.' };
const A2 = [
  M('I vilken replik finns både en åsikt, ett argument och ett exempel?', 1,
    [[2,'Där finns en åsikt och ett skäl. Finns det något exempel?'],[3,'Där finns en åsikt. Får du veta varför Sara tycker så?'],[5,'Där finns ett argument med siffror. Säger Noah vad han tycker i samma replik?']],
    ['Vad betyder de tre orden? Vilka småord brukar visa dem?','Leta efter ”jag tycker”, ”för” och ”till exempel”.'],
    'Amira säger vad hon tycker, varför hon tycker det och ger minigolfen som exempel.', { figure:RESA, ...REPLIKNR }),
  V('Vad gör Noah i replik 2?', 'Visar att han lyssnat och ger ett motargument',
    [['Säger samma sak som Amira fast med andra ord','Vill Noah och Amira till samma ställe?'],['Säger vad han tycker utan att ge något skäl','Varför vill Noah inte till badet? Står det i repliken?']],
    ['Vad betyder ”Jag förstår att … men …”?','Dela repliken vid ordet ”men”. Vad gör Noah före, och vad gör han efter?'],
    'Före ”men” visar Noah att han har hört Amira. Efter ”men” kommer hans motargument: det blir trångt.', { figure:RESA }),
  M('I vilken replik låter det som ett argument, fast det inte finns något riktigt skäl?', 3,
    [[1,'Amira säger att det finns något för alla. Är det ett skäl?'],[2,'Noah säger att det blir trångt. Är det ett skäl?'],[5,'Noah berättar om restiden. Är det ett skäl?']],
    ['Vad kommer efter ordet ”för”?','Fråga ”varför då?” efter varje replik. Var får du inget svar?'],
    'Sara säger att djurparken är bäst för att den är bättre. Det är samma åsikt två gånger, inte ett skäl.', { figure:RESA, ...REPLIKNR }),
  V('Varför byter Amira åsikt?', 'Hon får veta något nytt som väger tungt.',
    [['Hon upptäcker att de flesta är emot henne.','Vad säger Amira själv i den sista repliken?'],['Hon kommer inte på något att svara Noah.','Vad svarar Amira på det Noah sa om trängseln?']],
    ['Vad menar Amira med ”Det visste jag inte”?','Läs replik 5 och 6 tillsammans.'],
    'Amira visste inte att resorna var så olika långa. Det var ett starkt argument. Det är bra att kunna ändra sig när man hör ett bra skäl.', { figure:RESA }),
  V('Argumentet är: ”På tåget kan hela klassen umgås.” Vilket exempel stöder det bäst?', 'Förra året spelade vi kort i tre timmar på tåget.',
    [['Tåget brukar gå klockan nio.','Visar det att klassen kan umgås?'],['Jag tycker att det är mycket roligare att åka tåg än buss.','Är det ett exempel, eller är det en åsikt?']],
    ['Vad ska exemplet visa att man kan göra på tåget?','Leta efter en händelse där klassen gör något ihop.'],
    'Kortspelet visar att klassen verkligen umgicks på tåget. Därför stöder det argumentet.'),
  V('Du vill att klassen sover en natt på vandrarhem. Någon säger: ”Det blir jobbigt för lärarna.” Hur bemöter du det bäst?', 'Jag förstår. Vi kan fråga om några föräldrar vill följa med.',
    [['Jag hör dig, men det vore så kul att få sova borta en natt.','Säger svaret något om lärarna?'],['Det är faktiskt lärarnas jobb, så det behöver inte vi bry oss om.','Visar svaret att du tar skälet på allvar?']],
    ['Vad är motargumentet egentligen: tiden, priset eller arbetet?','Ett bra bemötande visar att du har förstått och svarar på just det skälet.'],
    'Svaret visar förståelse och ger ett förslag som gör det mindre jobbigt för lärarna.', SVAR),
  O('Du ska bemöta någon som vill åka buss. Ordna meningarna.', ['Det håller jag med om, för den går från skolan.','Men på tåget kan vi röra oss och prata med alla.','Du tycker alltså att bussen är enklast.'], 'CAB',
    ['Vad gör du först: säger emot eller visar att du har lyssnat?','”Det” i en av meningarna betyder något som har sagts precis före. Vad?'],
    'Först säger du vad den andra menar (C). Sedan visar du vad du håller med om (A). Sist kommer ditt eget argument (B).', 'Hur visar du att du har lyssnat? Börja med den meningen.'),
  V('Du ska föreslå att alla tar med egen matsäck på resan. Vilket motargument bör du förbereda ett svar på?', 'Maten kan bli varm och dålig på vägen.',
    [['Alla får äta det de tycker om.','Talar det för eller emot ditt förslag?'],['Vi kan äta ute i det gröna när vi blir hungriga.','Talar det för eller emot ditt förslag?']],
    ['Vad kan gå fel med ditt förslag?','Tänk som någon som hellre vill köpa mat på plats.'],
    'Det är ett skäl emot egen matsäck. Du kan till exempel svara att alla tar med en kylklamp.'),
  V('Någon säger emot dig, och du märker att du blir irriterad. Vad är klokast att göra?', 'Lyssna klart och fråga om du har förstått rätt',
    [['Säga ditt argument igen, fast högre','Blir ett argument starkare av att det sägs högre?'],['Avbryta, så att du inte hinner glömma ditt svar','Hur kan du svara på något som du inte har hört klart?']],
    ['Vad behöver du veta innan du kan svara?','Tänk på vad som gör samtalet lugnare, både för dig och för den andra.'],
    'Då får du tid att lugna dig, och du svarar på det som den andra verkligen menade.', { instr:'Välj det svar som passar bäst.' })
];

const A3 = [
  V('Hiba vill bemöta Liams argument om att man kan ta om. Vilket svar gör det bäst?', 'Det är skönt att få ta om, men vi behöver öva på att rädda ett misstag.',
    [['Jag hör vad du säger, men jag lärde mig väldigt mycket av frågorna om vulkaner.','Är det ett svar på det Liam sa, eller är det Hibas eget argument igen?'],['Du glömde ju slutet i höstas, så det är klart att du hellre vill göra en film.','Handlar svaret om argumentet eller om Liam?']],
    ['Vad är Liams argument? Vilket svar handlar om just det?','Ett bemötande tar upp den andras skäl, inte bara ens eget.'],
    'Svaret visar vad som är bra med Liams argument och förklarar sedan varför Hiba ändå tycker annorlunda.', { figure:FILM, ...SVAR }),
  M('Vilken mening behöver man kontrollera innan man litar på den?', 3,
    [[1,'Det är en åsikt. Kan man kontrollera vad någon tycker är roligast?'],[2,'Det är ett förslag. Kan ett förslag vara sant eller falskt?']],
    ['Vilken mening säger att något är på ett visst sätt?','Fråga för varje mening: Kan man ta reda på om det är sant?'],
    'Man kan fråga de andra klasserna. Stämmer det inte faller argumentet, så det är bra att veta säkert innan man säger det.',
    { figure:RADER('Jag tycker att film är roligast.','Vi kan väl pröva film en gång.','Alla andra klasser får redan redovisa med film.') }),
  V('Vilket förslag tar hänsyn till både Liams och Hibas argument?', 'Man visar en film och svarar sedan på frågor.',
    [['Man gör en film som alla ser hemma.','Vad händer med frågorna som Hiba tycker är viktiga?'],['Man står framför klassen men får ha med stödord.','Kan man ta om då, som Liam vill?']],
    ['Vad är viktigast för Liam, och vad är viktigast för Hiba?','Skriv ett nyckelord för var och en. Pröva sedan varje förslag mot båda.'],
    'Liam får ta om tills han är nöjd, och Hiba får frågor från publiken. Ett samtal kan leda till något som båda gillar.', { figure:FILM }),
  V('Frågan är: ”Ska man få redovisa med en film?” Du är för, men ska öva på den andra sidan. Vilket argument kan du använda?', 'Det tar många timmar att klippa en film.',
    [['En film kan visas flera gånger.','Vilken sida hjälper det argumentet?'],['Jag gillar film mycket mer.','Är det ett skäl? Vilken sida hjälper det?']],
    ['Vilken sida är den andra sidan?','Tänk som någon som hellre står framför klassen. Vad är krångligt med film?'],
    'Tiden är ett skäl emot film. När du övar på den andra sidan förstår du bättre hur andra tänker.'),
  V('Argumentet är: ”Film hjälper den som har en tyst röst.” Vilket exempel stöder det?', 'Ali höll mikrofonen nära, och då hördes varje ord.',
    [['Ali gjorde en film om sin kanin, och alla skrattade.','Visar det något om rösten?'],['Ali har en tyst röst och tycker inte om att redovisa.','Visar det att film hjälper?']],
    ['Vad ska exemplet visa: att filmen var rolig eller att rösten hördes?','Leta efter ett exempel där filmen löser problemet i argumentet.'],
    'Exemplet visar att en tyst röst hördes tack vare mikrofonen. Det stöder just det som argumentet säger.'),
  O('Ordna bemötandet. Börja med det den andra menade, och sluta med ett exempel.', ['Men efter en film är det få som vågar fråga.','Du menar att en film gör den som redovisar lugnare.','I våras såg vi sex filmer, och ingen ställde en enda fråga.','Det är ett bra skäl, för många blir nervösa.'], 'BDAC',
    ['Vilken mening säger tillbaka vad den andra tycker?','Leta efter ett exempel med en tid. Vilket argument hör det till?'],
    'Först det den andra menar (B) och varför det är ett bra skäl (D). Sedan motargumentet (A) och ett exempel som visar det (C).', 'Var visar du att du har lyssnat? Vilket argument stöder exemplet?'),
  V('Omar säger: ”Jag förstår dig, men du har fel som vanligt.” Varför är det inte ett respektfullt bemötande?', 'Slutet handlar om personen och inte om skälet.',
    [['Man får inte använda ordet ”men” när man bemöter.','Hur brukar man fortsätta efter ”Jag förstår att …”?'],['Omar borde ha börjat med sin egen åsikt i stället.','Vad brukar den andra vilja höra först?']],
    ['Vad får den andra veta om varför Omar tycker annorlunda?','Titta på orden ”som vanligt”. Vad handlar de om?'],
    'Början låter vänlig, men ”som vanligt” är ett påhopp. Omar säger inte heller varför han tycker annorlunda.'),
  V('Ni vill få redovisa med film. Läraren är orolig för att filmerna ska ta för lång tid på lektionen. Vilket argument passar bäst att säga till läraren?', 'En film får vara högst två minuter lång.',
    [['Med film blir det roligare för oss elever.','Är det det som läraren är orolig för?'],['I en film kan man ha musik.','Är det det som läraren är orolig för?']],
    ['Vad är viktigast för den du ska övertyga?','Välj det argument som svarar på lärarens oro.'],
    'Läraren tänker på tiden, och argumentet handlar om tiden. Välj argument efter vem som lyssnar.'),
  M('Ni tycker olika, och samtalet har stannat. Vilken mening hjälper er att komma vidare?', 2,
    [[1,'Vad händer med samtalet efter den meningen?'],[3,'Får den andra säga något nytt då?']],
    ['Vilken mening gör att den andra vill berätta mer?','Pröva att svara på varje mening. När måste den andra berätta om sina skäl?'],
    'Mening 2 visar att du är intresserad. Svaret berättar vilket skäl som är viktigast för den andra.',
    { figure:RADER('Kan vi inte bara säga att vi tycker olika?','Vad skulle behövas för att du skulle ändra dig?','Ska jag säga mitt argument en gång till, så att du förstår?') })
];

/* ---------- Del 2: Vad kom vi fram till? (svenska-ak6-sammanfatta-diskussion) ---------- */
const KLAD = FIG.lastext('När ska vi ha en klädbytardag?', NR([
  'Sara: Vi ska ordna en klädbytardag på skolan. Ska den vara på hösten eller på våren?',
  'Omar: På våren. Då rensar många i sina garderober.',
  'Maja: Jag vill ha den på hösten. Då behöver man byta till varma jackor.',
  'Ali: Såg ni matchen i går?',
  'Sara: Den kan vi ta på rasten. Elias, vad tänker du om bytardagen?',
  'Elias: Jag vet inte när den ska vara. Men kläderna måste vara hela och rena.',
  'Omar, Maja och Ali: Det håller vi med om!',
  'Sara: Bra. Då skriver vi in det i reglerna. Om tiden får hela klassen rösta.']));
const RAST = FIG.lastext('Anteckningar: Vad ska vi ordna på rasterna i vår?', NR([
  'Hiba: hopprep – många kan vara med samtidigt',
  'Liam: fotbollsturnering – lag från olika klasser',
  'Noah: orolig att turneringen bara blir för dem som redan spelar fotboll',
  'Liam: förstår Noah – lottade lag och korta matcher',
  'Amira: hopprep på måndagar, turnering på fredagar – alla säger ja',
  'Hiba: vi sexor ska hålla i allt själva',
  'Liam: vill att femmorna hjälper till – det vill inte Hiba',
  'Vi frågar femmorna vad de vill. Vi pratar igen på torsdag.']));
const VAGG = FIG.lastext('Den tomma väggen', NR([
  'Amira: Vi får bestämma vad som ska finnas på den tomma väggen i korridoren. Vad vill ni?',
  'Elias: En målning som alla gör tillsammans. Den sitter kvar i flera år.',
  'Hiba: Jag vill hellre ha en anslagstavla. Då kan vi byta innehåll varje månad.',
  'Elias: Men en anslagstavla blir snabbt rörig.',
  'Hiba: Inte om någon har ansvar för den. Jag kan ta den första månaden.',
  'Omar: Väggen är fyra meter lång. Får inte båda plats?',
  'Elias: Jo, om målningen sitter till vänster. Där är ljuset bäst.',
  'Hiba: Det går bra för mig. Men vad ska målningen föreställa?',
  'Amira: Det hinner vi inte i dag. Alla tar med en skiss på måndag, så väljer vi då.']));

const C1 = [
  V('Vad är hela gruppen överens om?', 'Att kläderna ska vara hela och rena',
    [['Att bytardagen ska vara på våren','Vem säger det? Vad säger Maja?'],['Att alla ska ta med varma jackor','Vem nämner jackor? Håller de andra med?']],
    ['I vilken replik svarar flera personer på en gång?','Leta efter ”håller vi med om”. Vad är det de håller med om?'],
    'Elias säger att kläderna ska vara hela och rena, och de andra håller med. Sara skriver in det i reglerna.', { figure:KLAD }),
  V('Vad tycker gruppen olika om?', 'När på året dagen ska vara',
    [['Hur kläderna ska se ut','Vad svarar de andra när Elias pratar om kläderna?'],['Om de ska ha en bytardag alls','Säger någon nej till dagen?']],
    ['Vad säger Omar, och vad säger Maja?','Leta efter två repliker som inte går ihop.'],
    'Omar vill ha dagen på våren, och Maja vill ha den på hösten.', { figure:KLAD }),
  M('Vilken replik handlar inte om ämnet?', 4,
    [[2,'Vilken fråga ställde Sara? Svarar Omar på den?'],[3,'Vilken fråga ställde Sara? Svarar Maja på den?'],[6,'Elias pratar om kläderna. Hör det till bytardagen?']],
    ['Vad är gruppens fråga?','Läs en replik i taget. Hör den ihop med bytardagen?'],
    'Ali frågar om en match. Det har inget med klädbytardagen att göra.', { figure:KLAD, instr:'Skriv replikens nummer.' }),
  V('Vad gör Sara i replik 5?', 'För tillbaka samtalet och släpper in Elias',
    [['Bestämmer när bytardagen ska vara','Säger Sara något om vår eller höst där?'],['Sammanfattar vad alla har sagt hittills','Berättar Sara vad Omar och Maja tycker?']],
    ['Vad har just hänt i replik 4? Vem har inte sagt något än?','Repliken har två delar. Vad gör Sara i varje del?'],
    'Först sparar Sara matchen till rasten. Sedan frågar hon Elias, som inte har sagt något.', { figure:KLAD }),
  V('Vad är en bra sammanfattning av en diskussion?', 'Det viktigaste som gruppen kom fram till',
    [['Allt som sades, från början till slut','Blir det kort? Behöver den som läser veta allt?'],['Det som du själv tycker är viktigast','Vems tankar ska vara med: dina eller hela gruppens?']],
    ['Vad vill den veta som inte var med?','Fundera på hur lång den ska vara och vems åsikter som ska vara med.'],
    'En sammanfattning är kort och gäller hela gruppen. Den säger vad ni var överens om, vad ni tyckte olika om och vad ni bestämde.'),
  V('Du märker att du har pratat mest i gruppen. Vad kan du göra?', 'Fråga vad någon annan tänker',
    [['Prata snabbare så att alla hinner','Vem är det som pratar då?'],['Sluta lyssna tills ni är klara','Hur kan du då veta vad ni kom fram till?']],
    ['Hur kan du hjälpa andra att komma in i samtalet?','Du kan göra mer än att bara vara tyst. Vad brukar få någon att börja prata?'],
    'En fråga släpper in någon annan. Fler tankar gör diskussionen bättre.'),
  O('Meningarna är en sammanfattning. Ordna dem: överens, olika åsikter, slutsats.', ['Men vi tyckte olika om vilken sport det skulle vara.','Alla ville ha en turnering på skolgården.','Därför ska vi ha både bordtennis och kubb.'], 'BAC',
    ['Vilken mening säger vad alla ville?','Titta på orden ”men” och ”därför”. Vad behöver komma före dem?'],
    'Alla ville ha en turnering (B). De tyckte olika om sporten (A). Slutsatsen blev två sporter (C).', 'Leta efter ordet ”alla”. Vilken del av sammanfattningen visar det?'),
  M('Vilken anteckning ska stå under rubriken ”Vi var överens om”?', 1,
    [[2,'Vill Liam och Hiba samma sak?'],[3,'Är det en åsikt som alla delar, eller något ni ska göra senare?']],
    ['Vad betyder det att vara överens?','Leta efter ett ord som visar att det gäller hela gruppen.'],
    'Ordet ”alla” visar att gruppen tycker samma sak. Då hör anteckningen till det ni var överens om. Anteckning 3 berättar vad ni ska göra. Den hör till slutsatsen.',
    { instr:'Skriv anteckningens nummer.', figure:RADER('Alla vill ha speglar i rummet där man provar kläder.','Liam vill ha musik, men Hiba vill ha det tyst.','Vi frågar rektorn om vi får låna aulan.') }),
  T('Hur ska tiden för bytardagen bestämmas? Fyll i ordet som Sara använder: ”Hela klassen får ___.”', 'rösta', ['rösta om det','rösta om tiden','röst','rösta om den'],
    ['Vad gör man när man tycker olika men måste välja?','Läs Saras sista replik.'],
    'Gruppen kom inte överens om tiden. Slutsatsen blev att klassen får rösta.', 'Läs den sista repliken igen. Vad får klassen göra?', { instr:'Skriv ett ord ur texten.', figure:KLAD })
];

const C2 = [
  V('Vad var alla i gruppen överens om?', 'Hopprep på måndagar och turnering på fredagar',
    [['Hopprep varje rast och turnering en gång i veckan','Hur många dagar står det i anteckning 5?'],['Att femmorna ska hjälpa till på rasterna','Vad står det om Hiba i anteckning 7?']],
    ['I vilken anteckning står det att alla säger ja?','Läs hela den anteckningen. Vad var det alla sa ja till?'],
    'Anteckning 5 säger att alla sa ja till Amiras förslag om dagarna.', { figure:RAST }),
  M('I vilken anteckning står det tydligast att gruppen tycker olika?', 7,
    [[3,'Vad händer i anteckning 4? Tycker Liam och Noah fortfarande olika?'],[6,'Där står bara vad en person tycker. Var ser du två åsikter?'],[5,'Vad betyder ”alla säger ja”?']],
    ['Var ser du två namn som inte vill samma sak?','Leta efter en oenighet som inte blir löst direkt.'],
    'Liam vill att femmorna hjälper till, men det vill inte Hiba. Det hör hemma under ”Vi tyckte olika om”.', { instr:'Skriv anteckningens nummer.', figure:RAST }),
  V('Varför föreslår Liam lottade lag?', 'För att alla ska vilja vara med, även nybörjare',
    [['För att matcherna ska bli kortare och fler ska hinna','Det är ett annat av Liams förslag. Vad var Noah orolig för?'],['För att Hiba vill att sexorna ska hålla i allt','Vilken anteckning kommer precis före Liams förslag?']],
    ['Vems oro svarar Liam på?','Läs anteckning 3 och 4 tillsammans.'],
    'Noah var orolig att turneringen bara skulle bli för dem som redan spelar. Med lottade lag kan vem som helst hamna i samma lag.', { figure:RAST }),
  V('Vilken mening passar bäst i sammanfattningen under ”Vi tyckte olika om”?', 'Vi tyckte olika om vilka som ska hålla i aktiviteterna.',
    [['Vi tyckte olika om vilka dagar det ska vara hopprep.','Vad svarade alla på Amiras förslag om dagarna?'],['Vi tyckte olika, för Hiba ville inte lyssna på Liam.','Står det i anteckningarna att Hiba inte lyssnade?']],
    ['Vad handlar anteckning 6 och 7 om?','Meningen ska säga vad det gällde, utan att någon får skulden.'],
    'Hiba ville att sexorna håller i allt, och Liam ville ha hjälp av femmorna. Meningen säger det rättvist.', { figure:RAST }),
  T('I en sammanfattning står det: ”Tyvärr ville Hiba inte ta hjälp av femmorna.” Vilket ord visar vad skribenten själv tycker?', 'tyvärr', ['ordet tyvärr'],
    ['Vilket ord kan du ta bort utan att något som hände försvinner?','Läs meningen utan ett ord i taget. När låter den neutral, alltså utan egen åsikt?'],
    '”Tyvärr” visar att skribenten är besviken. En sammanfattning ska vara neutral och bara säga vad gruppen tyckte.', 'Vilket ord berättar en känsla och inte vad Hiba ville?'),
  V('Ni pratar om rasterna. Någon säger: ”Min kusins skola har ett pingisbord.” Vilken fråga knyter det till ämnet?', 'Skulle ett pingisbord passa hos oss?',
    [['Vilken skola är det din kusin går på?','Vad kommer ni att prata om efter den frågan?'],['Brukar du vinna när ni spelar pingis?','Vad kommer ni att prata om efter den frågan?']],
    ['Vad är det gruppen ska svara på?','Välj frågan som leder tillbaka till era egna raster.'],
    'Frågan använder det som sades och för samtalet tillbaka till era raster. Då känner sig ingen avbruten.', SVAR),
  O('Ordna meningarna till en sammanfattning. Börja med frågan.', ['Därför ska vi fråga femmorna innan vi bestämmer.','Vi diskuterade vad vi ska ordna på rasterna.','Men vi tyckte olika om vilka som ska hålla i det.','Alla ville ha både hopprep och turnering.'], 'BDCA',
    ['Vad behöver den veta som inte var med?','Leta efter det ni var överens om och det ni tyckte olika om. Vad blev slutsatsen?'],
    'Först kommer frågan (B) och det alla ville (D). Sedan kommer det ni tyckte olika om (C) och slutsatsen (A).', 'Vad var det ni diskuterade? Vad kommer efter det: överens eller slutsats?'),
  V('Elias sammanfattar: ”Vi pratade om bänkar och soptunnor på skolgården.” Vad saknas?', 'Vad gruppen kom fram till',
    [['Vad diskussionen handlade om','Läs Elias mening. Vilka saker nämns där?'],['Vilken plats det gällde','Läs slutet av Elias mening. Vad står det där?']],
    ['Vet du efter meningen vad som ska hända med bänkarna?','Tänk på delarna i en sammanfattning. Vilka hittar du inte?'],
    'Meningen nämner bara ämnet. Den som läser vill veta vad ni var överens om, vad ni tyckte olika om och vad ni bestämde.'),
  M('Det är två minuter kvar. Vilken fråga hjälper gruppen fram till en slutsats?', 3,
    [[1,'Vad händer om någon har en helt ny idé när det är två minuter kvar?'],[2,'Hjälper svaret er att bli klara?']],
    ['Vad behöver gruppen ha när tiden är slut?','Leta efter en fråga som samlar ihop i stället för att börja om.'],
    'Frågan hjälper gruppen att hitta det som alla kan gå med på. Det blir en bra slutsats.',
    { instr:'Skriv frågans nummer.', figure:RADER('Har någon en helt ny idé?','Vem var det som pratade först?','Vilket förslag kan alla gå med på?') })
];

const C3 = [
  V('Vilken sammanfattning stämmer bäst?', 'Vi vill ha både målning och anslagstavla. Motivet väljer vi på måndag.',
    [['Vi blev inte överens, för Elias vill ha en målning och Hiba en anslagstavla.','Så var det i början. Vad händer efter replik 6?'],['Vi ska ha målning och anslagstavla. Nu är allt klart, och vi kan börja måla.','Vad säger Amira i den sista repliken?']],
    ['Hur slutar diskussionen?','Kontrollera två saker: vad gruppen kom överens om, och vad som inte är bestämt.'],
    'Gruppen enades om båda sakerna. En fråga är kvar, och sammanfattningen säger när den ska få sitt svar.', { figure:VAGG }),
  M('I vilken replik kommer förslaget som löser oenigheten?', 6,
    [[5,'Hiba löser problemet med att det blir rörigt. Men vill Elias och Hiba samma sak efter det?'],[7,'Elias säger ja till något. Vem kom med förslaget?'],[3,'Där börjar oenigheten. Var tar den slut?']],
    ['När slutar Elias och Hiba att välja mellan två saker?','Leta efter repliken där någon frågar om man kan göra både och.'],
    'Omar ser att båda får plats. Sedan säger både Elias och Hiba ja.', { instr:'Skriv replikens nummer.', figure:VAGG }),
  V('Elias har skrivit: ”Hibas anslagstavla blir nog rörig, men min målning kommer att bli fin.” Vad är problemet med den som sammanfattning?', 'Den visar mest vad Elias själv tycker.',
    [['Den nämner inte vilka saker de valde.','Vilka två saker nämner Elias?'],['Den tar upp något som ingen pratade om.','Läs replik 2 och 4 igen. Vad pratade de om?']],
    ['Skulle Hiba hålla med om att meningen är rättvis?','Leta efter ord som visar en åsikt.'],
    '”Rörig” och ”fin” är Elias egna åsikter. I en neutral sammanfattning beskrivs båda idéerna lika rättvist.', { figure:VAGG }),
  V('”Elias ville ha en målning, eftersom den sitter kvar i flera år. Hiba ville ha en anslagstavla, ___.” Vilket slut gör meningarna lika rättvisa?', 'eftersom man kan byta innehåll på den',
    [['men den idén var inte lika genomtänkt','Vem har bestämt det? Får du veta varför Hiba ville ha den?'],['och det sa hon flera gånger till Elias','Får läsaren veta Hibas skäl?']],
    ['Vad får läsaren veta om Elias idé?','Om Elias får med sitt skäl, vad behöver Hiba få med?'],
    'Båda får med sin idé och sitt skäl. Då kan läsaren själv jämföra dem.', { instr:'Välj det slut som passar bäst.' }),
  V('Vad är inte bestämt när diskussionen är slut?', 'Vad målningen ska föreställa',
    [['Var på väggen målningen ska sitta','Läs replik 7 och 8. Vad säger Hiba om Elias förslag?'],['Om det ska bli två saker på väggen','Läs replik 6, 7 och 8. Vad säger Elias och Hiba om Omars förslag?']],
    ['Vad ska alla ta med sig på måndag, och varför?','Läs de två sista replikerna.'],
    'Hiba ställer frågan i replik 8, och Amira skjuter upp den till måndag. Skriv alltid upp det som är kvar.', { figure:VAGG }),
  M('En klass som inte var med ska läsa sammanfattningen. Vilken mening förstår de?', 1,
    [[2,'Vet de vilka ”båda” är och vad som är till vänster?'],[3,'Vet de vad ”det” är och varför de ska vänta till måndag?']],
    ['Vilka frågor skulle någon ställa som inte var med?','Leta efter ord som ”det” och ”båda”. Förklarar meningen vad de betyder?'],
    'Meningen säger både var och vad. De andra fungerar bara för den som redan har hört diskussionen.',
    { figure:RADER('Väggen i korridoren ska få en målning och en anslagstavla.','Det blev båda, och Elias fick vänster sida.','Vi tar det på måndag, precis som Amira sa.') }),
  O('Vad händer i diskussionen? Ordna stegen.', ['En fråga sparas till nästa gång.','Någon lovar att ta ansvar.','Någon visar att båda idéerna får plats.','Två personer vill ha olika saker.'], 'DBCA',
    ['Vad är det första som Elias och Hiba säger?','Skriv replikens nummer bredvid varje steg. Vilket nummer är lägst?'],
    'Elias och Hiba vill olika (D), och Hiba lovar att ta ansvar (B). Sedan ser Omar att båda får plats (C). Sist sparar Amira en fråga (A).', 'Leta upp varje steg i diskussionen. Vilken replik hör det till?', VAGG),
  V('Fyra i gruppen röstade ja, och en röstade nej. Vilken mening ska stå i sammanfattningen?', 'De flesta av oss röstade ja, men en var emot.',
    [['Alla i gruppen var överens om att rösta ja.','Vad hände med den femte personen?'],['Fyra av oss förstod frågan, men inte den femte.','Vet du varför den femte röstade nej?']],
    ['Vad är skillnaden mellan ”alla” och ”de flesta”?','Räkna rösterna. Vilken mening stämmer med dem utan att döma någon?'],
    'Meningen stämmer med rösterna och visar att en person tyckte annorlunda. Det är rättvist mot alla.'),
  V('En grupp diskuterade i tio minuter men blev inte överens. Går det att skriva en sammanfattning?', 'Ja, man kan skriva vilka åsikter som fanns.',
    [['Nej, då har gruppen inte kommit fram till något.','Kan det vara bra att veta vad ni är oense om?'],['Ja, men då får den som skriver välja vem som hade rätt.','Vems åsikter ska vara med i en sammanfattning?']],
    ['Vad kan den som inte var med ändå vilja veta?','Tänk på delen ”Vi tyckte olika om”. Vad kan stå där?'],
    'Slutsatsen kan vara att ni inte är klara. Skriv vilka åsikter som finns och vad ni gör härnäst.')
];

omrade({
  arskurs: 6, amne: 'svenska', omrade: 'tala-lyssna-och-samtala', namn: 'Tala, lyssna och samtala',
  vadKanDu: [
    { del:'svenska-ak6-argumentera-muntligt', spar:1, uppgift:A1[0] },
    { del:'svenska-ak6-sammanfatta-diskussion', spar:1, uppgift:C1[7] },
    { del:'svenska-ak6-argumentera-muntligt', spar:2, uppgift:A2[5] },
    { del:'svenska-ak6-sammanfatta-diskussion', spar:2, uppgift:C2[1] },
    { del:'svenska-ak6-sammanfatta-diskussion', spar:2, uppgift:C2[4] },
    { del:'svenska-ak6-argumentera-muntligt', spar:3, uppgift:A3[2] },
    { del:'svenska-ak6-sammanfatta-diskussion', spar:3, uppgift:C3[7] }
  ],
  delar: {
    'svenska-ak6-argumentera-muntligt': {
      titel: 'För eller emot?',
      forklaring: [
        'En [[åsikt]] är vad du tycker. Ett [[argument]] är ett skäl som visar varför. Med ett [[exempel]] blir argumentet starkare.',
        'Den som tycker annorlunda har [[motargument]]. Fundera i förväg på vilka de kan vara.',
        'När du [[bemöter|bemöta]] ett motargument lyssnar du klart och visar att du har förstått. Sedan säger du varför du ändå tycker som du gör: ”Jag förstår att … men …”.',
        'Prata om saken, aldrig om hur personen är. Det är också okej att ändra sig.'
      ],
      exempel: { titel: 'Exempel: Ska klassen odla tomater i fönstret?', steg: [
        'Åsikt: Jag tycker att vi ska odla tomater.',
        'Argument: Då får vi se hur en växt utvecklas, vecka för vecka.',
        'Exempel: Min tomatplanta hemma växte tio centimeter på två veckor.',
        'Någon säger: ”Vem ska vattna på lovet?”',
        'Jag bemöter: Jag förstår att du undrar, men vi kan turas om att ta hem plantorna.'
      ] },
      ord: {
        'åsikt': 'Vad någon tycker.',
        'argument': 'Ett skäl till att man tycker något.',
        'exempel': 'Något som har hänt eller kan hända och som visar att argumentet stämmer.',
        'motargument': 'Ett skäl för den andra sidan.',
        'bemöta': 'Att svara på det någon annan säger.'
      },
      antal: 8,
      spar: { 1: A1, 2: A2, 3: A3 },
      skriv: {
        uppgift: 'Förbered vad du ska säga i ett samtal. Frågan är: Ska eleverna i klassen få hålla en egen lektion var?\n\nVälj om du är för eller emot. Skriv 6–10 meningar så som du vill säga dem. Öva sedan högt.',
        checklista: ['Jag säger tydligt vad jag tycker.','Jag har minst ett argument med ett exempel.','Jag bemöter ett motargument med ”Jag förstår att … men …”.','Jag har skrivit 6–10 meningar.'],
        exempel: 'Jag tycker att … eftersom … Till exempel …',
        modell: {
          1: 'Jag tycker att vi ska få hålla en lektion. Man lär sig mycket när man förklarar för andra. Till exempel lärde jag min bror ett kortspel. Då förstod jag reglerna bättre själv. Jag förstår att några blir nervösa, men man kan vara två. Därför säger jag ja.',
          2: 'Jag tycker inte att alla ska hålla en lektion. En lektion tar lång tid att förbereda. När jag skulle hålla en kort träning för mitt lag tog det en hel kväll att planera. En hel lektion är ännu längre. Jag förstår att det kan vara roligt att få bestämma, men det räcker med tio minuter. Då hinner alla förbereda sig ordentligt. Jag vill alltså hellre ha korta pass än hela lektioner.',
          3: 'Tänk er att ni får lära hela klassen något som bara ni kan. Jag tycker att alla ska få den chansen, eftersom vi vet så lite om vad andra i klassen är bra på. I våras visade Omar hur man knyter en råbandsknop. Efteråt satt halva klassen och övade på rasten. Jag förstår att någon är orolig för att vi missar viktiga lektioner, men vi behöver inte ha alla på en gång. Med en kort elevlektion i veckan hinner de flesta klasser med alla på ett läsår. Den som inte vill stå längst fram kan göra en instruktion i stället. Därför hoppas jag att ni säger ja. Vad skulle ni vilja lära oss?'
        }
      }
    },
    'svenska-ak6-sammanfatta-diskussion': {
      titel: 'Vad kom vi fram till?',
      forklaring: [
        'I en [[diskussion]] pratar flera om samma fråga. [[Håll er till ämnet|hålla sig till ämnet]] och låt alla komma in i samtalet.',
        'Glider ni bort från frågan kan någon säga: ”Hur hör det ihop med vår fråga?”',
        'När ni är klara [[sammanfattar|sammanfatta]] ni i tre delar: vad ni var [[överens]] om, vad ni tyckte olika om och vilken [[slutsats]] det blev.',
        'Sammanfattningen ska vara [[neutral]]. Allas åsikter beskrivs rättvist, även de som du inte håller med om.'
      ],
      exempel: { titel: 'Exempel: från samtal till sammanfattning', steg: [
        'Frågan var: Ska vi ha musik på klassfesten?',
        'Maja: Ja, annars blir det tyst. Ali: Ja, men inte för högt. Sara: Jag vill ha dans också. Ali: Jag vill hellre ha tävlingar.',
        'Överens: Alla vill ha musik.',
        'Olika åsikter: Sara vill ha dans, och Ali vill ha tävlingar.',
        'Slutsats: Vi har musik på festen och frågar klassen om dans och tävlingar.'
      ] },
      ord: {
        'diskussion': 'När flera pratar om en fråga och säger vad de tycker.',
        'hålla sig till ämnet': 'Att prata om den fråga som gäller och inte om annat.',
        'sammanfatta': 'Att berätta det viktigaste kort.',
        'överens': 'När alla tycker samma sak.',
        'slutsats': 'Det som gruppen kommer fram till.',
        'neutral': 'Att inte visa vad man själv tycker.'
      },
      antal: 8,
      spar: { 1: C1, 2: C2, 3: C3 },
      skriv: {
        uppgift: 'Läs diskussionen och skriv en sammanfattning på 6–10 meningar.\n\nHur ska vi tacka personalen i matsalen?\nHiba: Vi kan sjunga en låt för dem.\nNoah: Då måste det vara tyst, och det är det aldrig vid lunch. Jag vill hellre göra ett stort kort.\nSara: Ett kort är bra. Det kan de spara.\nHiba: Ja, om alla får skriva en egen rad.\nNoah: Det tycker jag också.\nLiam: Jag vill ändå sjunga. Vi kan göra det när lunchen är slut.\nNoah: Jag vill inte sjunga inför andra.\nSara: Vi gör kortet på fredag. Om sången frågar vi resten av klassen.\nAlla: Det blir bra!',
        checklista: ['Jag skriver vad gruppen var överens om.','Jag skriver vad de tyckte olika om och varför.','Jag har med slutsatsen.','Jag är neutral och har skrivit 6–10 meningar.'],
        exempel: 'Gruppen diskuterade hur … Alla var överens om att …',
        modell: {
          1: 'Gruppen pratade om hur man kan tacka personalen i matsalen. Alla ville göra ett kort. Alla i klassen ska skriva en rad. De tyckte olika om att sjunga. Liam ville sjunga efter lunchen. Noah ville inte sjunga inför andra. De ska göra kortet på fredag och fråga klassen om sången.',
          2: 'Frågan var hur vi ska tacka personalen i matsalen. Gruppen var överens om att göra ett stort kort. Alla ska få skriva en egen rad på det. Sara tyckte att ett kort är bra, eftersom personalen kan spara det. Däremot tyckte gruppen olika om att sjunga. Hiba och Liam föreslog en sång. Noah ville inte sjunga inför andra. Slutsatsen blev att kortet görs på fredag. Resten av klassen får säga vad de tycker om sången.',
          3: 'Gruppen diskuterade hur klassen kan tacka personalen i matsalen. Det fanns två förslag: en sång och ett kort. Alla enades om kortet, eftersom det går att spara och alla kan skriva en egen rad. Om sången fanns det olika åsikter. Noah tyckte att det är för hög ljudnivå vid lunch. Liam ville ändå sjunga och föreslog att de väntar tills lunchen är slut. Det löser problemet med ljudet, men inte att Noah inte vill sjunga inför andra. Därför bestämde gruppen bara det som alla ville. Kortet görs på fredag, och hela klassen får svara på frågan om sången.'
        }
      }
    }
  }
});
})();
/* === SLUT: tala-lyssna-och-samtala === */

/* === OMRÅDE: texter === */
/* === OMRÅDE: texter === */
/* Svenska åk 6. Alla insändare och berättelser är egna. Orter, tidningar och signaturer finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, ord, [andra godkända svar], ledtrådar, lösning, felförklaring, tillägg): eleven skriver ett ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* N(fråga, nummer, [[felnummer, förklaring], …], ledtrådar, lösning, tillägg): eleven skriver ett nummer */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv numret.', prompt, answer, wrongs, hints, solution, ...mer });
const ORDNA = { instr:'Välj rätt ordning.' };

/* ---------- Del 1: Tyck till! ---------- */
const LAMPOR = FIG.lastext('Tänd lamporna vid fotbollsplanen!', [
  '(1) Jag tycker att fotbollsplanen vid Norra vägen ska få lampor.',
  '(2) För det första kan vi spela längre på hösten. I november är det mörkt redan klockan fyra. Då rullar bollen in i buskarna, och ingen hittar den.',
  '(3) För det andra blir gångvägen bredvid planen ljusare. Många går där på väg hem från bussen.',
  '(4) Vissa säger att lampor drar mycket el. Men de behöver inte lysa hela natten. De kan släckas klockan åtta.',
  '(5) Därför ska kommunen sätta upp lampor vid planen. Då kan vi spela även i november.',
  'Målvakten, 12 år']);
const BAD = FIG.lastext('Öppna badhuset på söndagar!', [
  '(1) Har du stått med badväskan framför en låst dörr? Det har jag. Jag tycker att badhuset i Granfors ska ha öppet på söndagar.',
  '(2) För det första har många tid just då. På vardagar har vi läxor och träningar. På lördagar är det så fullt att man knappt kan simma en hel längd.',
  '(3) För det andra blir man en säkrare simmare av att öva ofta. Min kusin i Björkhamn simmar varje söndag. På en höst gick min kusin från 25 meter till 200.',
  '(4) Vissa säger att det blir dyrt att ha öppet en dag till. Men badhuset kan stänga på måndagar, när det nästan är tomt. Då arbetar personalen lika många dagar som nu.',
  '(5) Därför borde badhuset byta måndag mot söndag. Då får fler plats i vattnet.',
  'Vattenråttan, 12 år']);
const TORG = FIG.lastext('Två insändare om Lilla torget', [
  'Insändare 1: Stäng torget för bilar!',
  'Jag tycker att Lilla torget ska vara bilfritt på lördagar. Då är det marknad, och alla trängs mellan bilarna. Förra veckan fick en pappa med barnvagn backa hela vägen till banken. Någon säger kanske att affärerna tappar kunder. Men den som går i lugn och ro hinner titta i fler skyltfönster. Gör torget bilfritt på lördagar!',
  'Fotgängaren',
  'Insändare 2: Glöm inte oss som säljer!',
  'Fotgängaren vill ta bort bilarna från torget. Jag håller med om att det är trångt. Men min familj säljer honung på marknaden. Vi har fyrtio tunga lådor, och parkeringen vid ån ligger långt bort. Låt bilarna köra fram före klockan nio. Sedan kan torget vara bilfritt resten av dagen. Då får både säljare och fotgängare det de behöver.',
  'Honungsfamiljen']);

const I1 = [
  V('Vad vill Målvakten ändra?', 'Fotbollsplanen ska få lampor.',
    [['Bussen ska stanna vid planen.','Bussen nämns i stycke 3. Är det bussen som ska ändras?'],['Buskarna ska tas bort.','Buskarna är med i ett exempel. Vad står i det allra första stycket?']],
    ['Var brukar åsikten stå i en insändare?','Leta efter orden ”Jag tycker att”. Vad kommer sedan?'],
    'Åsikten står i stycke 1: planen ska få lampor. Den kommer igen i avslutningen.', { figure:LAMPOR }),
  N('I vilket stycke svarar Målvakten på ett motargument?', 4,
    [[1,'Där står åsikten. Var får vi höra vad andra säger?'],[2,'Där står ett argument för lamporna. Var får vi höra vad andra säger?'],[3,'Där står ett argument för lamporna. Var får vi höra vad andra säger?'],[5,'Där står avslutningen. Var får vi höra vad andra säger?']],
    ['Ett motargument är ett skäl för den andra sidan. Vad kan vara dåligt med lampor?','Leta efter ett stycke som först säger emot och sedan svarar.'],
    'Stycke 4 tar upp att lampor drar el. Sedan kommer svaret: de kan släckas klockan åtta.', { figure:LAMPOR }),
  T('Vilket ord börjar insändarens avslutning med?', 'därför', [],
    ['Var brukar avslutningen stå?','Avslutningen säger åsikten en gång till. Vilket ord står först i det stycket?'],
    'Avslutningen börjar med ”Därför”. Ordet visar att skribenten nu knyter ihop argumenten.',
    'Inte riktigt. I vilket stycke kommer åsikten en andra gång?', { figure:LAMPOR }),
  V('Sara vill att kommunen ska laga gungorna i parken. Vilken rubrik passar bäst till Saras insändare?', 'Laga våra gungor nu!',
    [['Några ord om en park','Vet läsaren vad Sara vill ändra?'],['Gungor finns i många parker','Är det något Sara vill, eller bara något som är sant?']],
    ['Vilken rubrik visar vad Sara vill?','En bra rubrik väcker intresse. Vilken får dig att undra vad som har hänt?'],
    '”Laga våra gungor nu!” är kort och visar direkt vad insändaren handlar om.'),
  V('Vilken mening är en åsikt?', 'Biblioteket borde ha öppet på lördagar.',
    [['Biblioteket ligger bredvid torget i Granfors.','Går det att kontrollera på en karta? Vad är då en åsikt?'],['Biblioteket stänger klockan fem på fredagar.','Går det att kontrollera på dörren? Vad är då en åsikt?']],
    ['Vilken mening kan man tycka olika om?','Ord som ”borde” och ”ska” visar ofta vad någon vill.'],
    'Ordet ”borde” visar vad någon tycker. De andra meningarna går att kontrollera.'),
  V('Åsikten är: ”Det ska finnas en bänk vid busshållplatsen.”\n\nVilket argument passar?', 'Då kan den som är trött sitta och vänta.',
    [['Bussen är blå och har nummer 3 på taket.','Säger det varför en bänk behövs?'],['En bänk kan vara gjord av trä eller av metall.','Det handlar om bänkar. Men säger det varför en behövs?']],
    ['Ett argument svarar på frågan ”Varför?”.','Sätt ordet ”för” mellan åsikten och varje svar. Vilket hänger ihop?'],
    'Argumentet förklarar varför bänken behövs: man kan vila medan man väntar.'),
  V('I stycke 2 står argumentet att man kan spela längre på hösten. Vilket exempel ger Målvakten i samma stycke?', 'Bollen försvinner i buskarna.',
    [['Lampor drar mycket el.','Står det i stycke 2? Är det ett skäl för eller mot lampor?'],['Många går hem från bussen.','I vilket stycke står det? Handlar det om att spela?']],
    ['Vad händer på planen när det är mörkt?','Ett exempel är något läsaren kan se framför sig.'],
    'Vi ser framför oss hur bollen rullar bort i mörkret. Exemplet gör argumentet starkare.', { figure:LAMPOR }),
  N('Vilken mening passar som avslutning i en insändare om papperskorgar?\n\n1. Vissa säger att papperskorgar kostar för mycket.\n2. För det första blir det renare vid bänkarna.\n3. Därför behöver parken fler papperskorgar.', 3,
    [[1,'Där får vi veta vad andra säger. Vad gör en avslutning?'],[2,'Efter ”för det första” väntar man sig mer. Vad gör en avslutning?']],
    ['Vad ska läsaren få höra en gång till på slutet?','Vilken mening säger rakt ut vad skribenten vill?'],
    'Mening 3 säger åsikten igen. Mening 1 är ett motargument och mening 2 är ett argument.'),
  V('Ordna meningarna till en liten insändare.\n\nA. Därför ska lekparken få en ny sandlåda.\nB. Jag tycker att lekparken ska få en ny sandlåda.\nC. För det första rinner sanden ut genom ett hål i den gamla.', 'B – C – A',
    [['A – C – B','”Därför” pekar bakåt på något man redan har sagt. Kan det stå först?'],['C – B – A','Vet läsaren vad argumentet gäller om åsikten inte har kommit än?']],
    ['Vad behöver läsaren veta först: vad du tycker eller varför?','Vilken mening knyter ihop allt? Den ska stå sist.'],
    'Först kommer åsikten, sedan argumentet och sist avslutningen med ”därför”.', ORDNA)
];

const I2 = [
  V('Hur försöker Vattenråttan väcka intresse i första meningen?', 'Med en fråga till läsaren',
    [['Med ett löfte till läsaren','Lovar Vattenråttan något? Vilket tecken slutar meningen med?'],['Med fakta om simning','Får du lära dig något om simning där? Vilket tecken slutar meningen med?']],
    ['Vem är ”du” i första meningen?','Läs meningen högt. Vill du svara på något?'],
    '”Har du stått med badväskan framför en låst dörr?” är en fråga. Läsaren börjar tänka på egna minnen.', { figure:BAD }),
  N('Vattenråttan vill lägga till: ”Till slut kan man både flyta och dyka utan att bli rädd.”\n\nI vilket stycke passar meningen bäst?', 3,
    [[1,'Där står åsikten. Vilket stycke handlar om att bli bättre på något?'],[2,'Där handlar det om när man har tid. Vilket stycke handlar om att bli bättre på något?'],[4,'Där handlar det om pengar. Vilket stycke handlar om att bli bättre på något?'],[5,'Där står avslutningen. Vilket stycke handlar om att bli bättre på något?']],
    ['Vad handlar den nya meningen om?','Varje argument har sitt eget stycke. Säg med ett ord vad stycke 2, 3 och 4 handlar om.'],
    'Stycke 3 handlar om att öva. Där hör meningen om att flyta och dyka hemma.', { figure:BAD }),
  V('Vilket motargument tar Vattenråttan upp?', 'Det blir dyrt med en öppen dag till.',
    [['Det är nästan tomt på måndagar.','Vem säger det, Vattenråttan eller de andra? Vad använder Vattenråttan det till?'],['Det är för fullt på lördagar.','Är det ett skäl för eller mot öppet på söndagar?']],
    ['Ett motargument är ett skäl för den andra sidan. Varför kan någon säga nej?','Leta efter orden ”Vissa säger”.'],
    'Motargumentet är att det blir dyrt. Vattenråttan svarar att badhuset kan stänga på måndagar i stället.', { figure:BAD }),
  V('Åsikten är: ”Hållplatsen behöver ett tak.” Någon säger: ”Det regnar ju inte varje dag.”\n\nVilket bemötande är bäst?', 'Nej, men taket skyddar mot sol och snö också.',
    [['Nej, men den som säger så förstår ingenting alls.','Svarar det på det personen säger, eller på vem personen är?'],['Nej, men bussen kommer klockan åtta varje dag.','Har klockan med taket att göra?']],
    ['Att bemöta är att svara på just det som den andra säger. Vad handlar motargumentet om?','Vilket svar visar att taket behövs även när det inte regnar?'],
    'Svaret tar motargumentet på allvar och visar att taket är till nytta även andra dagar.'),
  V('Argumentet är: ”Det är farligt att gå över Kvarngatan.”\n\nVilket exempel gör argumentet starkare?', 'I går fick jag hoppa undan för en bil.',
    [['Kvarngatan går mellan torget och ån.','Visar det att gatan är farlig?'],['Det finns trafik i nästan alla städer.','Handlar det om just den här gatan?']],
    ['Vad skulle få läsaren att se faran framför sig?','Vilken mening berättar om något som har hänt på gatan?'],
    'Ett exempel från just den gatan gör att läsaren förstår varför den är farlig.'),
  T('Vilket ord ska stå på strecket?\n\n”Vissa tycker att farthinder är onödiga, ___ de får bilarna att sakta in.”', 'men', ['fast','fastän','trots att'],
    ['Säger meningens två delar samma sak, eller säger den andra emot?','Leta efter ett kort ord som vänder på det som just har sagts.'],
    '”Men” visar att nu kommer ett svar. Mönstret ”Vissa tycker att …, men …” passar bra för att bemöta ett motargument.',
    'Inte riktigt. Vilket ord brukar komma när man ska säga emot?'),
  V('Varför skriver många en signatur under sin insändare?', 'Då syns inte det riktiga namnet i tidningen.',
    [['Tidningen läser bara texter med signatur.','Kan man skriva under med sitt eget namn också?'],['Annars räknas texten inte som en insändare.','Är det namnet eller innehållet som gör texten till en insändare?']],
    ['En signatur kan vara ett påhittat namn. Vad slipper man då?','Tänk på Pennvässaren, 12 år. Vad vet läsaren om den personen?'],
    'Med en signatur kan man tycka till utan att alla läsare får veta vem man är. Man kan också välja sitt eget namn. Tidningen kan ändå vilja veta vad du heter.'),
  V('Ordna meningarna till en liten insändare.\n\nA. Vissa säger att blommor kräver arbete, men klass 6 kan vattna.\nB. Därför ska torget få blomlådor.\nC. För det första blir torget finare att sitta vid.\nD. Jag tycker att torget ska få blomlådor.', 'D – C – A – B',
    [['D – A – B – C','Kan ett nytt argument komma efter avslutningen?'],['C – D – B – A','Vet läsaren vad det gäller om argumentet kommer före åsikten?']],
    ['Vilken mening säger åsikten för första gången?','Bemötandet kommer efter argumentet. Vad kommer allra sist?'],
    'Ordningen är åsikt, argument, bemött motargument och avslutning.', ORDNA),
  N('Elias skriver om en farlig korsning. En mening ska strykas. Vilken?\n\n1. Skylten vid korsningen är dold bakom ett träd.\n2. Därför bromsar bilarna för sent.\n3. Min cykel är grön med vita däck.\n4. Kommunen borde klippa trädet.', 3,
    [[1,'Den visar vad problemet är. Vilken mening hjälper inte Elias?'],[2,'Den visar vad som händer när skylten är dold. Vilken mening hjälper inte Elias?'],[4,'Den säger vad Elias vill. Vilken mening hjälper inte Elias?']],
    ['Vad vill Elias att läsaren ska tycka?','Ta bort en mening i taget. När håller insändaren fortfarande ihop?'],
    'Färgen på cykeln har inget med korsningen att göra. De andra meningarna behövs för att förstå problemet och förslaget.', { instr:'Hitta meningen som inte hör dit. Skriv numret.' })
];

const I3 = [
  V('Vad är de två skribenterna överens om?', 'Att det är trångt på torget',
    [['Att torget ska vara bilfritt hela dagen','Vad vill Honungsfamiljen att bilarna ska få göra på morgonen?'],['Att affärerna förlorar kunder på det','Vad svarar Fotgängaren på det? Tar Honungsfamiljen upp affärerna?']],
    ['Leta efter orden ”Jag håller med”.','Vad skriver båda om hur det är på torget i dag?'],
    'Fotgängaren skriver att alla trängs. Honungsfamiljen håller med om att det är trångt.', { figure:TORG }),
  V('Vad är Honungsfamiljens egen åsikt?', 'Bilar ska få köra fram före klockan nio.',
    [['Bilar ska få stå på torget hela lördagen.','Vad ska hända med torget resten av dagen?'],['Bilar ska alltid stå på parkeringen vid ån.','Vad skriver familjen om vägen från parkeringen?']],
    ['Ett förslag kan börja med ”Låt …”. Var finns ett sådant?','Familjen säger varken helt ja eller helt nej. Vad är tanken?'],
    'Familjen föreslår något mitt emellan. Först får bilarna köra fram, och sedan blir torget bilfritt.', { figure:TORG }),
  V('Honungsfamiljen börjar med att hålla med Fotgängaren om en sak. Hur kan det påverka läsaren?', 'Läsaren litar mer på skribenten.',
    [['Läsaren tror att skribenten har gett upp.','Vad kommer efter ordet ”Men”? Har skribenten gett upp?'],['Läsaren slipper höra några argument.','Finns det argument längre ner i texten?']],
    ['Vem lyssnar du helst på: den som bara säger emot, eller den som också lyssnar?','Vad visar det att man har läst och tänkt på vad den andra skriver?'],
    'Den som håller med om något visar att den har lyssnat. Då är det troligare att läsaren lyssnar tillbaka.', { figure:TORG }),
  N('Hiba skriver till kommunen och vill ha ett övergångsställe vid Kvarngatan. Vilket argument är starkast?\n\n1. Alla vet redan att det behövs.\n2. Vi räknade till 43 barn som gick över på en morgon.\n3. Alla andra gator har ju ett.', 2,
    [[1,'Kan Hiba veta vad alla vet? Vilket argument går att kontrollera?'],[3,'Stämmer det om alla gator? Vilket argument går att kontrollera?']],
    ['Vilket argument handlar om just Kvarngatan?','Tänk dig att kommunen frågar: ”Hur vet du det?” När har Hiba ett bra svar?'],
    'Hiba har räknat själv, och andra kan räkna igen. ”Alla vet” kan ingen kontrollera, och att alla andra gator har ett stämmer knappast.'),
  V('Du vill ha bänkar på torget och skriver till dem som har affärer där.\n\nVilket argument passar mottagarna bäst?', 'Den som kan vila stannar längre och handlar mer.',
    [['Vi elever får någonstans att prata efter skolan.','Vem har nytta av det, eleverna eller affärerna?'],['Det är skönt att sitta i solen med en god glass.','Vem har nytta av det? Vad är viktigt för den som har en affär?']],
    ['Vad är viktigt för den som har en affär?','Läs varje argument som om du stod bakom kassan.'],
    'Argumentet visar vad affärerna själva kan vinna. De andra argumenten passar bättre för andra läsare.'),
  V('I en insändare står det: ”Precis alla i Granfors hatar den nya rondellen.”\n\nVad är svagt i meningen?', 'Skribenten kan inte veta vad alla tycker.',
    [['Skribenten berättar inte vad en rondell är.','Behöver de som bor där få det förklarat? Titta på ordet ”alla”.'],['Skribenten skriver om något för litet.','Får en insändare handla om små saker? Titta på ordet ”alla”.']],
    ['Vilket ord gör att man börjar tvivla på meningen?','Räcker det att en enda person gillar rondellen för att meningen ska bli fel?'],
    'Hittar läsaren en enda person som gillar rondellen faller meningen. ”Många jag har frågat” är ärligare.'),
  V('Motargumentet är: ”En hundrastgård tar plats från parken.”\n\nVilket svar bemöter det inte?', 'Men hundar behöver få springa fritt varje dag.',
    [['Men den kan ligga på den tomma grusplanen.','Det svaret handlar om var rastgården får plats. Vilket svar gör inte det?'],['Men den behöver bara vara stor som en tennisplan.','Det svaret handlar om hur mycket plats som går åt. Vilket svar gör inte det?']],
    ['Vad handlar motargumentet om: hundarna eller platsen?','Två av svaren säger något om platsen. Vilket byter ämne?'],
    'Att hundar behöver springa kan vara ett bra argument, men det svarar inte på frågan om platsen.', { instr:'Välj svaret som inte passar.' }),
  N('En av meningarna passar inte ihop med åsikten. Vilken?\n\n1. Jag tycker att parken ska få fler papperskorgar.\n2. I dag ligger det skräp vid varje bänk.\n3. Vissa säger att någon måste tömma dem, men det görs redan varje dag.\n4. Därför måste papperskorgarna tömmas oftare.', 4,
    [[2,'Den visar varför papperskorgar behövs. Vilken mening vill något annat?'],[3,'Den bemöter ett motargument om papperskorgarna. Vilken mening vill något annat?'],[1,'Det är själva åsikten. Vilken mening vill något annat?']],
    ['Vad ska en avslutning säga?','Jämför åsikten med det som föreslås på slutet.'],
    'Åsikten är att parken ska få fler papperskorgar. Avslutningen vill något annat: att de ska tömmas oftare. Och mening 3 säger att de redan töms varje dag.', { instr:'Hitta felet. Skriv numret.' }),
  V('Omar har skrivit: ”Det är dåligt med bussen.”\n\nVilken ändring övertygar läsaren mest?', 'Bussen går en gång i timmen, så vi fryser länge.',
    [['Bussen är verkligen väldigt, väldigt, väldigt dålig.','Får läsaren veta vad som är dåligt? Blir det tydligare av fler ”väldigt”?'],['Bussen är dålig, och det tycker nog du också.','Får läsaren veta vad som är dåligt? Hur vet Omar vad läsaren tycker?']],
    ['Vad skulle läsaren fråga Omar?','I vilken mening får du veta vad som är fel med bussen?'],
    'Nu vet läsaren vad problemet är och vad det leder till. Starkare ord räcker inte om orsaken saknas.')
];

/* ---------- Del 2: Vem berättar? ---------- */
const KANIN = FIG.lastext('Två texter om Sigge', [
  'Text 1',
  'Buren stod öppen, och min kanin var borta. Jag letade under soffan och bakom gardinen. Magen kändes som en knut. Då hörde jag något i tvättkorgen. Där låg Sigge bland strumporna!',
  'Text 2',
  'Noah sprang från rum till rum och ropade på sin kanin. Han var orolig. I tvättkorgen låg Sigge på en mjuk strumpa och hade det skönt. Ute på balkongen satt farfar med sin tidning. Han undrade varför Noah ropade så högt.']);
const DORR = FIG.lastext('Kvällen då det skrapade', [
  'Omar berättar',
  'Mamma var i tvättstugan, och jag gjorde läxan vid köksbordet. Då skrapade det på ytterdörren. Det lät som naglar. Hjärtat dunkade. Jag smög fram och kikade i titthålet. Trapphuset var tomt. Skrap, skrap. Jag ringde mamma.',
  '– Öppna inte, jag kommer, sa hon.',
  'Snart hörde jag steg i trappan, och sedan ett skratt.',
  '– Men Bella, är det du? sa mamma.',
  'Fru Ek berättar',
  'Jag gick ner med soporna och lämnade dörren på glänt. När jag kom tillbaka var Bellas korg tom. Min lilla hund får plats överallt, så jag letade både under sängen och i garderoben. Sedan kom jag ihåg korvbiten. I går hade Omar gett Bella en smakbit! Jag skyndade mig en trappa ner. Där stod Omars mamma med Bella i famnen. Bakom dem stod Omar, blek men glad.']);
const KATT = FIG.lastext('Katten med två namn', [
  'Klockan sju varje morgon åt katten frukost hos Elias. Den hade dykt upp i trädgården i våras. Elias kallade den Kapten. Han tyckte att den var ovanligt kräsen, för den lämnade alltid hälften.',
  'Klockan åtta åt samma katt frukost hos Maja, tre hus bort. Där hette den Smulan. Maja undrade varför den aldrig var riktigt hungrig.',
  'En fredag blev det storm, och katten stannade inne hos Elias. Nästa dag satt det en lapp vid busshållplatsen: ”Vår katt Smulan är borta. Ring oss!”',
  'Elias tittade på bilden. Han blev kall i hela kroppen. Den katten låg ju hemma i hans soffa.',
  'Tre hus bort satt Maja vid telefonen och väntade.',
  'Katten sov. Den brydde sig inte om vad den hette.']);

const B1 = [
  V('Vilken text har en jag-berättare?', 'Text 1',
    [['Text 2','Vad kallas Noah i den texten? Säger berättaren ”jag”?'],['Båda texterna','Leta efter ordet ”jag”. Finns det i båda?']],
    ['Vilket ord använder man när man berättar om sig själv?','Leta efter ”jag” och ”min” i texterna.'],
    'I text 1 berättar Noah själv och säger ”jag” och ”min”. I text 2 berättar någon annan om Noah.', { figure:KANIN }),
  V('Vad får läsaren veta bara i text 2?', 'Vad farfar gör på balkongen',
    [['Att en kanin är borta från buren','Står det något om det i text 1 också?'],['Var kaninen ligger på slutet','Var hittar Noah kaninen i text 1?']],
    ['Vilka personer finns i varje text?','Läs text 1 igen. Vad kan Noah inte se medan han letar?'],
    'Bara text 2 berättar om farfar. Den berättaren kan vara på flera platser samtidigt.', { figure:KANIN }),
  T('Vilket ord ska stå på strecket?\n\nEn berättare säger: ”Sara hittade sin mössa.”\nNu berättar Sara själv: ”Jag hittade ___ mössa.”', 'min', [],
    ['Vems mössa är det?','Vilket ord använder du om en mössa som är din egen?'],
    'När Sara berättar själv byts ”Sara” mot ”jag” och ”sin” mot ”min”.',
    'Inte riktigt. Mössan är Saras, och nu är det Sara som pratar. Vad säger Sara om sin egen mössa?'),
  V('Vilken mening har en han/hon-berättare?', 'Omar tänkte på sin hund hela dagen.',
    [['Jag tänkte på min hund hela dagen.','Vem berättar? Vilket ord står först?'],['Hunden följde med mig till bussen.','Vilket ord visar att berättaren själv är med?']],
    ['I vilken mening berättar någon om en annan person?','Leta efter ”jag”, ”mig” och ”min”. Vilken mening saknar alla tre?'],
    'I den meningen berättar någon annan om Omar. ”Jag” och ”mig” visar att berättaren pratar om sig själv.'),
  V('”Jag hoppade upp på fönsterbrädan och slickade tassen. Människan hade glömt min mat igen.”\n\nVem berättar?', 'En katt',
    [['En fågel','Har en fågel tassar?'],['Ett barn','Skulle ett barn säga ”människan” och slicka på en tass?']],
    ['Vad gör den som säger ”jag”?','Vem brukar sitta på fönsterbrädan och få mat av människor?'],
    'Tassen och orden om människan visar att det är katten som är jag-berättare.'),
  V('Amira är jag-berättare. Hunden Tuva drar i kopplet på väg till parken. Vad kan Amira inte veta säkert?', 'Vad Tuva tänker på vägen',
    [['Hur kopplet känns i handen','Vem håller i kopplet? Kan Amira känna det?'],['Vad som hörs från parken','Har Amira egna öron? Vad finns bara i någon annans huvud?']],
    ['Vad kan man se, höra och känna själv?','Vilket svar handlar om någon annans tankar?'],
    'En jag-berättare vet vad den själv ser, hör, känner och tänker. Vad Tuva tänker kan Amira bara gissa.'),
  N('Hiba är jag-berättare. Vilken mening passar inte?\n\n1. Jag såg att Liam log mot marsvinet.\n2. Jag hörde att Liam skrattade till.\n3. Liam mindes en dröm om ett eget marsvin.', 3,
    [[1,'Kan Hiba se om någon ler? Vilken mening handlar om något som inte syns?'],[2,'Kan Hiba höra ett skratt? Vilken mening handlar om något som inte syns?']],
    ['Vad kan Hiba märka, och vad finns bara i Liams huvud?','Fråga vid varje mening: Hur kan Hiba veta det?'],
    'Drömmen finns bara i Liams huvud. Hiba kan bara berätta vad som syns och hörs.', { instr:'Hitta felet. Skriv numret.' }),
  V('Hiba säger: ”Jag matade mina fiskar.”\n\nHur säger en han/hon-berättare samma sak?', 'Hiba matade sina fiskar.',
    [['Hiba matade mina fiskar.','Vems fiskar blir det då? Är det samma sak som Hiba säger?'],['Jag matade Hibas fiskar.','Vem matar fiskarna då? Är det samma sak som Hiba säger?']],
    ['Vem matar, och vems är fiskarna?','Både ”jag” och ”mina” behöver bytas.'],
    '”Jag” blir ”Hiba” och ”mina” blir ”sina”. Det är fortfarande Hiba som matar sina egna fiskar.'),
  V('I text 1 säger Noah: ”Magen kändes som en knut.”\n\nVilken mening i text 2 berättar om samma känsla?', 'Han var orolig.',
    [['Han undrade varför Noah ropade så högt.','Vem är ”han” i den meningen? Vems känsla letar vi efter?'],['I tvättkorgen låg Sigge på en mjuk strumpa.','Handlar den om Noahs känsla eller om kaninen?']],
    ['Hur känner man sig när ett djur är borta?','Leta i början av text 2, där Noah letar.'],
    'I text 1 får vi känna hur det är i Noahs mage. I text 2 säger berättaren att Noah är orolig.', { figure:KANIN })
];

const B2 = [
  V('Vad får vi veta bara när fru Ek berättar?', 'Att en dörr stod på glänt',
    [['Att Omar satt med läxan','Vem vet vad Omar gör i sitt kök?'],['Att mamman mötte Bella','Hörs det också i Omars berättelse? Vad säger mamma där?']],
    ['Vad hände innan det skrapade på Omars dörr?','Jämför berättelserna. Vad kan Omar inte se från sitt kök?'],
    'Fru Ek vet att hennes egen dörr stod på glänt. Omar vet inte hur Bella kom ut.', { figure:DORR }),
  V('Vad kan fru Ek inte berätta om som jag-berättare?', 'Hur Omars hjärta dunkade',
    [['Hur hon letade i garderoben','Vem letade där? Kan man berätta vad man själv gör?'],['Hur Omar såg ut på slutet','Var stod fru Ek då? Kunde hon se Omar?']],
    ['Var är fru Ek när Omar står vid titthålet?','Vilket svar handlar om något som bara Omar känner?'],
    'Fru Ek kan berätta vad hon själv gör och ser. Omars hjärta kan bara Omar känna.', { figure:DORR }),
  V('Vad gör Omars berättelse spännande?', 'Vi vet inte vem som skrapar.',
    [['Vi vet att Bella är borta.','Får vi veta det i Omars berättelse, medan det skrapar?'],['Vi vet vad alla tänker.','Vems tankar får vi följa när Omar berättar?']],
    ['Vad undrar Omar när han står vid dörren?','Vet läsaren mer eller lika mycket som Omar?'],
    'Omar vet inte vem som är där, och då vet inte läsaren det heller. Vi får vänta tillsammans med Omar.', { figure:DORR }),
  T('Vilket ord ska stå på strecket?\n\nEn berättare säger: ”Fru Ek ropade, men ingen svarade henne.”\nNu berättar fru Ek själv: ”Jag ropade, men ingen svarade ___.”', 'mig', ['mej'],
    ['Vem är det som inte får något svar?','”Henne” pekar på fru Ek. Vilket ord använder man om sig själv?'],
    'När fru Ek berättar själv blir ”fru Ek” till ”jag” och ”henne” till ”mig”.',
    'Inte riktigt. Vad säger du själv: ”De hörde inte …”? Vilket ord passar där?'),
  N('Omar står innanför dörren. Vilken mening visar att berättaren vet mer än Omar?\n\n1. Omar höll andan och lyssnade.\n2. På andra sidan dörren viftade Bella på svansen.\n3. Omar undrade vem som var där.', 2,
    [[1,'Vet Omar att han håller andan? Vilken mening handlar om något Omar inte ser?'],[3,'Vet Omar vad han själv undrar? Vilken mening handlar om något Omar inte ser?']],
    ['Vad kan Omar se och höra från sin plats?','Var är berättaren i varje mening?'],
    'Omar kan inte se genom dörren. En han/hon-berättare kan däremot berätta vad som händer på båda sidorna.'),
  V('Elias berättar: ”Jag kastade pinnen, men hunden kom tillbaka med en sko.”\n\nVilken mening kan vara hundens version?', 'Pinnen var tråkig, så jag tog något bättre.',
    [['Elias kastade en pinne, och hunden hämtade en sko.','Vem är ”jag” i den meningen? Vem är det som berättar?'],['Jag kastade en pinne och fick en sko i stället.','Vem kastade pinnen? Vem är ”jag” då?']],
    ['Vem ska säga ”jag” nu?','Vad gjorde hunden i händelsen? Vad gjorde Elias?'],
    'När hunden berättar är det hunden som är ”jag”. Då får vi veta varför den valde skon.'),
  N('Berättelsen har bara en person: jag-berättaren. Vilken mening behöver ändras?\n\n1. Jag lutade mig över akvariet och räknade fiskarna.\n2. En av dem gömde sig bakom en sten.\n3. Hon knackade försiktigt på glaset.\n4. Då simmade fisken rakt mot mig.', 3,
    [[1,'Där säger berättaren ”jag”. I vilken mening byter berättaren ord för sig själv?'],[2,'Den handlar om en fisk. I vilken mening byter berättaren ord för sig själv?'],[4,'Där säger berättaren ”mig”. I vilken mening byter berättaren ord för sig själv?']],
    ['Vad kallar berättaren sig själv i varje mening?','Leta efter ett ord som inte passar ihop med ”jag” och ”mig”.'],
    'I mening 3 blir ”jag” plötsligt ”hon”. Det ska stå: ”Jag knackade försiktigt på glaset.”', { instr:'Hitta felet. Skriv numret.' }),
  V('Maja är jag-berättare. Alis undulat har flugit bort. Hur kan Maja visa vad Ali känner?', 'Ali tittade upp i trädet och bet sig i läppen.',
    [['Ali tänkte att allt var hans fel, men sa det inte.','Hur skulle Maja kunna veta det?'],['Ali var ledsen, men ingen kunde märka det på honom.','Om ingen kan märka det, hur vet Maja det då?']],
    ['Maja kan inte läsa tankar. Vad kan Maja se?','Vilken mening skulle man kunna filma?'],
    'Maja berättar det som syns. Då förstår läsaren hur Ali har det, fast Maja inte kan veta vad Ali tänker.'),
  V('Använd båda berättelserna. I vilken ordning händer det här?\n\nA. Bella skrapar på Omars dörr.\nB. Fru Ek går ner med soporna.\nC. Mamma skrattar i trappan.', 'B – A – C',
    [['A – B – C','Hur kom Bella ut i trapphuset? Vad måste hända före det?'],['B – C – A','Varför kommer mamma upp? Vad måste hända före det?']],
    ['Hur kunde Bella komma ut?','Omar ringer mamma. Vad har Omar hört då?'],
    'Fru Ek går ner och lämnar dörren på glänt. Bella smiter ut och skrapar hos Omar. Sist kommer mamma och skrattar.', { ...ORDNA, figure:DORR })
];

const B3 = [
  V('Vilken sorts berättare har ”Katten med två namn”?', 'En berättare som vet vad flera tänker',
    [['En berättare som själv är med och säger jag','Finns ordet ”jag” om berättaren någonstans?'],['En berättare som bara vet vad Maja tänker','Vad får vi veta om Elias tankar?']],
    ['Vems tankar får vi veta?','Leta efter vad Elias tycker och vad Maja undrar.'],
    'Vi får veta vad både Elias och Maja tänker, och till och med något om katten. Det är en han/hon-berättare som följer flera.', { figure:KATT }),
  V('Vad vet läsaren före stormen, som varken Elias eller Maja vet?', 'Att katten äter två frukostar',
    [['Att katten kallas Smulan','Vem har gett katten det namnet?'],['Att katten lämnar mat i skålen','Vem är det som ser skålen?']],
    ['Vad händer klockan sju, och vad händer klockan åtta?','Vad skulle Elias och Maja behöva berätta för varandra?'],
    'Elias ser bara sin frukost, och Maja ser bara sin. Läsaren får se båda och förstår därför mer än de gör.', { figure:KATT }),
  V('Tänk dig att Elias är jag-berättare hela vägen. Vad skulle försvinna ur berättelsen?', 'Att Maja sitter och väntar vid telefonen',
    [['Att Elias blir kall när han ser bilden','Vem känner det? Kan den personen berätta det själv?'],['Att katten lämnar hälften av sin frukost','Var är Elias när katten äter hos honom?']],
    ['Var är Elias medan de olika sakerna händer?','Vilken händelse kan Elias inte se?'],
    'Elias är inte hemma hos Maja. En jag-berättare kan inte berätta om det som händer på en annan plats.', { figure:KATT }),
  N('Tänk dig att Maja är jag-berättare. Hon har inte träffat Elias än. Vilken mening kan hon säga?\n\n1. Klockan sju åt min katt frukost hos Elias.\n2. Min katt luktade på maten och gick sin väg.\n3. Elias läste min lapp och blev kall i kroppen.', 2,
    [[1,'Vet Maja vad som händer hos Elias? Vad kan Maja själv se?'],[3,'Är Maja med när lappen blir läst? Vad kan Maja själv se?']],
    ['Vad händer hemma hos Maja?','Fråga vid varje mening: Hur vet Maja det?'],
    'Maja ser själv vad katten gör med maten. Det som händer hos Elias och vid busshållplatsen vet Maja inget om.', { figure:KATT }),
  V('Berättelsen slutar: ”Den brydde sig inte om vad den hette.”\n\nVad händer när vi får kattens syn på saken?', 'Slutet blir lite roligt.',
    [['Vi får veta vem som äger katten.','Säger meningen något om vems katten är?'],['Vi förstår att katten är orolig.','Vad gör katten? Gör man så när man är orolig?']],
    ['Elias och Maja är oroliga. Hur har katten det?','Vad händer när alla andra är oroliga och en sover?'],
    'Människorna är oroliga, men katten sover gott. Skillnaden gör att man ler, fast problemet inte är löst.', { figure:KATT }),
  V('Ali berättar: ”Kopplet gled liksom ur handen av sig självt. Jag hade ju telefonen i båda händerna.”\n\nVad förstår läsaren?', 'Ali höll inte ordentligt i kopplet.',
    [['Kopplet var trasigt från början.','Säger Ali något om att det var trasigt? Var hade Ali sina händer?'],['Någon annan tog kopplet från Ali.','Finns det någon annan i texten? Var hade Ali sina händer?']],
    ['Kan ett koppel glida iväg av sig självt?','Jämför det Ali påstår med det Ali råkar berätta.'],
    'Ali vill att det ska låta som en olycka, men avslöjar sig med telefonen. Man kan inte alltid lita på en jag-berättare.'),
  V('En hund gömmer alla skor i huset. Läsaren ska länge undra vem tjuven är. Vem bör berätta?', 'Maja, som letar efter sina skor',
    [['Hunden, som gömmer skorna','Vad vet hunden redan från början?'],['En berättare som följer hunden','Vad får läsaren se om berättaren följer hunden?']],
    ['Vilken berättare vet inte svaret?','Om berättaren vet vem tjuven är, vad händer då med gåtan?'],
    'Maja vet inte vem som tar skorna. Då får läsaren leta tillsammans med Maja.'),
  V('Ali: ”Jag vinkade, men Sara gick rakt förbi.”\nSara: ”Solen stack mig i ögonen. Jag såg ingenting.”\n\nVad förstår den som läser båda?', 'Att det var ett missförstånd',
    [['Att Sara är arg på Ali','Vad säger Sara själv om varför hon gick förbi?'],['Att Ali inte vinkade','Säger Sara emot Ali, eller såg Sara bara inte?']],
    ['Vad vet Ali inte om Sara?','Kan båda ha rätt?'],
    'Båda berättar sant, men var och en vet bara sin del. Läsaren får hela bilden.'),
  V('Samir skriver om två kompisar som bråkar om en hundvalp. Läsaren ska få veta vad båda tänker, hela tiden. Vilken berättare passar bäst?', 'En han/hon-berättare som följer båda',
    [['En jag-berättare som är den ena kompisen','Vems tankar får läsaren då inte veta?'],['En jag-berättare som ser dem på håll','Kan någon på håll veta vad de tänker?']],
    ['Vad kan en jag-berättare inte veta?','Vilken berättare får gå in i två personers tankar?'],
    'En han/hon-berättare kan följa båda kompisarna. En jag-berättare vet bara sina egna tankar.')
];

omrade({ arskurs:6, amne:'svenska', omrade:'texter', namn:'Texter',
  vadKanDu:[
    { del:'svenska-ak6-insandare', spar:1, uppgift:I1[4] },
    { del:'svenska-ak6-berattarperspektiv', spar:1, uppgift:B1[3] },
    { del:'svenska-ak6-insandare', spar:1, uppgift:I1[8] },
    { del:'svenska-ak6-berattarperspektiv', spar:2, uppgift:B2[7] },
    { del:'svenska-ak6-insandare', spar:2, uppgift:I2[3] },
    { del:'svenska-ak6-berattarperspektiv', spar:3, uppgift:B3[6] },
    { del:'svenska-ak6-insandare', spar:3, uppgift:I3[6] }
  ],
  delar:{
'svenska-ak6-insandare': {
  titel:'Tyck till!',
  forklaring:[
    'En [[insändare]] är en text där du vill påverka läsaren. Rubriken väcker intresse. Sedan säger du din [[åsikt]] tydligt.',
    'Skriv minst två [[argument]]. Ge gärna ett exempel, så att läsaren ser framför sig vad du menar. Skriv så att det passar din [[mottagare]].',
    'Ta också upp ett [[motargument]] och [[bemöt|bemöta]] det: ”Vissa säger att …, men …”. Då ser läsaren att du har tänkt på andra sidan.',
    'I avslutningen säger du åsikten igen. Sist kommer ditt namn eller en [[signatur]].'
  ],
  exempel:{ titel:'Exempel: Från åsikt till insändare', steg:[
    'Åsikt: ”Jag tycker att ån ska få en badbrygga.”',
    'Fråga dig: Varför? Då får du ett argument: ”För det första är det halt på stenarna.”',
    'Ge ett exempel: ”Förra sommaren halkade min bror och slog i knät.”',
    'Bemöt ett motargument: ”Vissa säger att en brygga kostar mycket, men den håller i många år.”',
    'Avsluta: ”Därför behöver vi en badbrygga.”'] },
  ord:{
    'insändare':'En text i en tidning där någon säger vad den tycker.',
    'åsikt':'Vad någon tycker.',
    'argument':'Ett skäl till varför man tycker något.',
    'mottagare':'Den som ska läsa texten.',
    'motargument':'Ett skäl för den andra sidan.',
    'bemöta':'Att svara på det som andra säger emot dig.',
    'signatur':'Namnet under texten. Det kan vara påhittat.'
  },
  antal:8,
  spar:{ 1:I1, 2:I2, 3:I3 },
  skriv:{
    uppgift:'Skriv en insändare på 6–10 meningar om något du vill ändra där du bor. Det kan gälla en väg, en park eller en hållplats. Ingen annan får se texten om du inte själv visar den.',
    checklista:['Visar rubriken vad insändaren handlar om, och finns åsikten tidigt i texten?','Har du minst två argument och ett exempel?','Tar du upp ett motargument och bemöter det?','Säger du åsikten igen på slutet och skriver en signatur?'],
    exempel:'Rubrik: Mer plats för cyklar på bron! Första meningen: Jag tycker att bron ska få en cykelbana.',
    modell:{
      1:'Sätt upp en vattenkran i parken!\n\nJag tycker att parken ska få en vattenkran. För det första blir man törstig när man spelar boll. I somras fick vi gå hem mitt i matchen för att dricka. För det andra kan hundarna också få vatten. Vissa säger att kranen kan stå och rinna, men det finns kranar som stängs av själva. Därför behöver parken en vattenkran.\n\nTörstig i parken, 12 år',
      2:'Ställ ett bokskåp vid hållplatsen!\n\nVad gör du när bussen är sen? Jag tycker att Björkhamn ska få ett bokskåp vid hållplatsen, där alla kan låna och lämna böcker. För det första blir väntan roligare. I går var bussen tolv minuter sen, och alla stirrade rakt ut i regnet. För det andra får gamla böcker nya läsare. Hemma hos oss står tre kassar som ingen öppnar. Vissa säger att böckerna blir blöta, men ett skåp med tak och dörr håller dem torra. Därför ska hållplatsen ha ett bokskåp. Nästa gång bussen är sen hinner du kanske läsa ett helt kapitel.\n\nBokmalen på linje 3',
      3:'Ploga vår väg också!\n\nKlockan sju på morgonen är bilvägen svart och ren. Gångvägen bredvid ligger under två decimeter snö. Jag tycker att kommunen ska ploga gångvägen till skolan lika tidigt som bilvägen. För det första blir skolvägen säkrare, för i dag går många ute bland bilarna i stället. Förra tisdagen såg jag elva personer göra det på en kvart. För det andra kommer fler i tid när de slipper pulsa fram. Jag förstår att plogen inte kan vara överallt samtidigt. Men gångvägen är bara fyrahundra meter lång och borde gå fort att ploga. Därför ska den vara klar samtidigt som bilvägen. En bil klarar lite snö, men det gör inte mina skor.\n\nSnöpulsaren'
    }
  }
},
'svenska-ak6-berattarperspektiv': {
  titel:'Vem berättar?',
  forklaring:[
    '[[Berättarperspektiv]] handlar om vem som berättar och vad berättaren kan veta. Samma händelse blir olika beroende på vem som berättar.',
    'En [[jag-berättare]] säger ”jag” och är själv med. Den vet bara vad den själv ser, hör, känner och tänker. Andras tankar kan den bara gissa.',
    'En [[han/hon-berättare]] berättar om andra. Den kan följa en person eller berätta vad flera tänker, även på olika platser.'
  ],
  exempel:{ titel:'Exempel: Samma händelse, två berättare', steg:[
    'Händelsen: En hund har rullat sig i lera och möter Sara i hallen.',
    'Sara är jag-berättare: ”Jag såg lera på hela golvet. Hur skulle jag hinna städa?”',
    'Kan Sara veta vad hunden tänker? Nej, bara gissa.',
    'En han/hon-berättare kan ta med båda: ”Sara stirrade på golvet. Hunden var nöjd. Den hade haft sin bästa dag på länge.”'] },
  ord:{
    'berättarperspektiv':'Vem som berättar och vad den kan veta.',
    'jag-berättare':'En person som berättar om sig själv och säger ”jag”.',
    'han/hon-berättare':'Någon som berättar om andra: han, hon, hen eller deras namn.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'Läs om händelsen. Välj Hiba eller Liam och berätta samma händelse i jag-form. Skriv 6–10 meningar.\n\nHiba är ute med sin hund Tuva i parken. Tuva sliter sig och springer iväg med kopplet efter sig. På en bänk sitter Liam och äter en macka. Tuva springer rakt till bänken. Hiba ropar och springer efter.',
    checklista:['Säger berättaren ”jag” om sig själv i hela texten?','Berättar du bara det som din person kan se, höra, känna och tänka?','Får läsaren veta vad din person känner?','Märks det vad den andra personen gör eller säger?'],
    exempel:'Hiba: Det ryckte till i handen, och kopplet var borta.\nLiam: Jag skulle just ta en tugga när jag hörde tassar.',
    modell:{
      1:'Jag satt på en bänk och åt en macka. Då kom en hund springande rakt mot mig. Jag blev stel i hela kroppen.\n– Tuva, kom hit! ropade någon.\nHunden satte sig och tittade på min macka. Då gissade jag att den bara var hungrig.',
      2:'Kopplet rycktes ur min hand, och Tuva sprang. Jag rusade efter så fort jag kunde. Längre bort satt en kille på en bänk med en macka. Tuva sprang rakt mot honom. Jag blev orolig. Tänk om han var rädd för hundar!\n– Tuva, kom hit! ropade jag.\nKillen satt alldeles stilla. När jag äntligen kom fram låg Tuva vid hans fötter och tiggde.',
      3:'Jag hade precis tagit första tuggan när något brunt kom farande över gräset. En hund! Den hade inget sällskap, bara ett koppel som studsade efter. Jag lade mackan i knät och vågade knappt andas.\n– Tuva, kom hit! ropade en röst långt borta.\nSå hunden hette Tuva. Den satte sig framför mig och lade huvudet på sned. Ville den mig något? Nej, blicken satt fast på mackan. En flicka kom springande, röd om kinderna, och jag kunde äntligen andas ut.'
    }
  }
}
  }
});
})();
/* === SLUT: texter === */

/* === OMRÅDE: sprakbruk === */
/* === OMRÅDE: sprakbruk === */
/* Svenska åk 6. Alla texter och dikter är egna. Ordens nyanser är kontrollerade i SO (svenska.se). */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, ord, [andra godkända svar], ledtrådar, lösning, felförklaring, tillägg): eleven skriver ett ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* N(fråga, nummer, [[felnummer, förklaring], …], ledtrådar, lösning, tillägg): eleven skriver ett nummer */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv numret.', prompt, answer, wrongs, hints, solution, ...mer });
const RAD = { instr:'Välj rätt ordning.' };

/* ---------- Del 1: Samma sak – olika känsla ---------- */
const LAPPAR = FIG.lastext('Två lappar i trapphuset', [
  'Lapp 1',
  'På lördag firar vi sommaren på gården! Vi bjuder på musik, lekar och doften av nybakat bröd. Ta med en kudde att sitta på. Alla är varmt välkomna.',
  'Lapp 2',
  'På lördag är det dags igen. Då blir det oväsen på gården hela dagen, och det stinker rök i trapphuset. Den som vill ha lugn och ro får åka någon annanstans. Stäng era fönster.']);
const KAFE = FIG.lastext('Vi testar Kafé Kastrullen', [
  '(1) I lördags åt vi lunch på det nya kaféet Kastrullen. Lokalen är ombonad, med röda dukar och tända ljus på borden.',
  '(2) Först kom en korg med nybakat bröd. Sedan kom tomatsoppan, som var krämig och precis lagom het. Vi ville nästan slicka skålen.',
  '(3) Tyvärr hördes det knappt vad vi sa till varandra. Kaffekvarnen förde oväsen, och någon slamrade med plåtar hela tiden. Dessutom fick vi vänta i tjugo långa minuter på notan.',
  '(4) Kaféet ligger på Ågatan 4, mellan biblioteket och stationen. Det har fjorton platser och öppet till klockan sex. På måndagar är det stängt.',
  '(5) Gå dit om du gillar soppa. Gå någon annanstans om du gillar tystnad.']);
const KVALL = FIG.lastext('Samma kväll, två meddelanden', [
  'Sara skriver till farmor',
  'Hej farmor! I går lagade hela gänget mat hemma hos oss. Vi sjöng medan grytan puttrade, och Liam uppfann en egen krydda. Köket blev lite kreativt på slutet, men alla hjälptes åt att torka golvet. Sedan åt vi tillsammans vid levande ljus. Jag önskar att du hade varit med!',
  'Nils på tredje våningen skriver till Saras mamma',
  'Hej! I går var det ett förfärligt liv hos er. Ungdomarna vrålade medan de lagade mat, och det stank vitlök i hela trappan. När jag ringde på såg jag att golvet var täckt av mjöl. De slutade först klockan åtta. Jag hade tänkt läsa en bok, men det var omöjligt. Jag hoppas att det blir lugnare nästa gång.']);

const O1 = [
  V('Vad vill lapp 2 att läsaren ska känna?', 'Att festen kommer att störa alla',
    [['Att festen kommer att bli rolig','Vad ska man göra med fönstren? Gör man så när något är roligt?'],['Att festen kommer att bli kort','Hur länge ska det hålla på enligt lappen?']],
    ['Vilka ord använder lappen om ljudet och lukten?','Skulle du vilja gå på festen om du bara hade läst lapp 2?'],
    'Orden ”oväsen” och ”stinker” är negativa. De får läsaren att tänka på festen som något störande.', { figure:LAPPAR }),
  T('Lapp 1 har ordet ”musik”. Vilket negativt ord för ljud finns i lapp 2?', 'oväsen', [],
    ['Vad kommer att höras på gården enligt lapp 2?','Leta i meningen som handlar om hela dagen.'],
    '”Oväsen” betyder starka ljud som stör. Den som tycker om ljuden kallar dem i stället musik.',
    'Inte riktigt. Leta efter ett ord för något man hör, inte något man luktar. Vad blir det på gården?', { figure:LAPPAR }),
  V('Du vill att läsaren ska bli sugen på såsen. Vilket ord passar?\n\n”Såsen är ___.”', 'krämig',
    [['kladdig','Vad händer med fingrarna när något är kladdigt? Låter det gott?'],['klimpig','Vill man ha klimpar i såsen?']],
    ['Vilket ord skulle stå på en meny?','Säg orden högt. Vilket låter gott?'],
    '”Krämig” ger en bra känsla när det gäller mat. ”Kladdig” och ”klimpig” gör att man tappar lusten.', { instr:'Välj ordet som passar.' }),
  V('Vilken rad går från negativ till positiv?', 'stank – lukt – doft',
    [['doft – lukt – stank','Vilket ord hör ihop med något som luktar illa? Var ska det stå?'],['lukt – stank – doft','Vilket ord säger bara att något luktar? Var ska det stå?']],
    ['Vilket av orden kan du använda om en blomma?','Det neutrala ordet ska stå i mitten. Vilket ord passar till vad som helst?'],
    'En stank är en otäck lukt, och en doft är oftast en god lukt. ”Lukt” är neutralt.', RAD),
  V('Vilken mening är neutral?', 'Elias drack ett glas juice.',
    [['Elias sörplade i sig sin juice.','Hur låter det när någon sörplar? Vad tycker man om det?'],['Elias njöt av sin goda juice.','Vilka ord visar att det var något bra?']],
    ['Neutral betyder varken bra eller dålig känsla. Vilken mening berättar bara vad som hände?','Leta efter ord som visar vad någon tycker.'],
    '”Drack” säger bara vad Elias gjorde. ”Sörplade” låter mindre trevligt, och ”njöt” är positivt.'),
  V('Farfar säger till dig att ta med kakburken. I vilken mening låter farfar snällast?', 'Farfar påminde mig om kakburken.',
    [['Farfar tjatade om kakburken.','Hur känns det när någon tjatar? Hur många gånger säger man det då?'],['Farfar gnällde på mig om kakburken.','Hur låter rösten när någon gnäller?']],
    ['Vilket verb använder du om någon som hjälper dig att komma ihåg?','Tänk dig farfars röst i varje mening.'],
    '”Påminde” låter hjälpsamt. ”Tjatade” och ”gnällde” gör att farfar verkar jobbig.'),
  N('Vilken mening ger en negativ känsla av köket?\n\n1. Köket är litet och mysigt.\n2. Köket är trångt och mörkt.\n3. Köket har ett bord och fyra stolar.', 2,
    [[1,'Vad säger ordet ”mysigt” om känslan?'],[3,'Där får du bara veta vad som finns. Visar den vad någon tycker?']],
    ['I vilket kök vill du helst inte laga mat?','Leta efter två ord som ger en dålig känsla.'],
    '”Trångt” och ”mörkt” ger en negativ känsla. Mening 1 är positiv och mening 3 är neutral.'),
  V('Vad är en nyans?', 'En liten skillnad i känsla',
    [['Två ord som är motsatser','Är ”doft” och ”lukt” motsatser? Vad skiljer dem åt?'],['Ett ord som stavas konstigt','Handlar det om hur ordet ser ut eller om hur det känns?']],
    ['Tänk på ”doft” och ”lukt”. Vad skiljer dem åt?','Orden betyder nästan samma sak. Vad är det som ändå är olika?'],
    'Ord kan betyda nästan samma sak men ha olika nyans. De får oss att känna olika.'),
  V('Liam skär gurkan i precis lika stora bitar. Du vill skriva något snällt om Liam. Vilket ord väljer du?', 'noggrann',
    [['petig','Skulle Liam bli glad av det ordet? Hur låter det?'],['långsam','Säger ordet något snällt om hur Liam arbetar?']],
    ['Vilket ord skulle du själv vilja få höra?','Alla tre orden kan handla om hur Liam skär. Vilket låter som beröm?'],
    '”Noggrann” är beröm. ”Petig” betyder att man är överdrivet noga, och ”långsam” berömmer inte arbetet.', { instr:'Välj ordet som passar.' })
];

const O2 = [
  N('Vilket stycke är helt neutralt och har bara fakta?', 4,
    [[1,'Vad säger ordet ”ombonad” om vad skribenten tycker?'],[2,'Vad säger ”precis lagom” och ”slicka skålen” om soppan?'],[3,'Vad säger ”Tyvärr” och ”oväsen” om känslan?'],[5,'Där får läsaren ett råd. Vad säger det om vad skribenten tycker?']],
    ['I vilket stycke märks det inte vad skribenten tycker?','Leta efter ett stycke där allt går att kontrollera eller räkna.'],
    'Stycke 4 säger var kaféet ligger, hur stort det är och när det är öppet. Det finns inga värdeladdade ord.', { figure:KAFE }),
  T('Vilket ord i stycke 1 visar att skribenten tycker om rummet?', 'ombonad', ['ombonat'],
    ['Lokalen är själva rummet. Hur beskrivs den?','Ordet betyder ungefär mysig och hemtrevlig.'],
    '”Ombonad” är ett positivt ord för ett rum som känns mysigt och bekvämt.',
    'Inte riktigt. Leta efter ordet som kommer efter ”Lokalen är”. Vad säger det om känslan?', { figure:KAFE }),
  V('Kaféet har fjorton platser. En annan gäst gillade inte det lilla rummet. Vilket ord väljer den gästen?', 'trångt',
    [['hemtrevligt','Visar ordet att gästen är nöjd eller missnöjd?'],['gulligt','Visar ordet att gästen är nöjd eller missnöjd?']],
    ['Alla orden kan handla om ett litet rum. Vilket är negativt?','Vad säger man när man knappt får plats?'],
    '”Trångt” säger att det är för lite plats. De andra orden får det lilla att låta bra.', { instr:'Välj ordet som passar.' }),
  V('Mormor dukar fram gamla dekorationer till festen. Vilken rad går från negativ till positiv?', 'krimskrams – saker – skatter',
    [['saker – krimskrams – skatter','Vilket ord säger bara att det är något? Var ska det stå?'],['skatter – saker – krimskrams','Vilket ord visar att mormor är rädd om sakerna? Var ska det stå?']],
    ['Vilket ord använder man om små prylar som inte är värda något?','Det neutrala ordet ska stå i mitten.'],
    '”Krimskrams” är småsaker utan värde, och ”skatter” är något man är rädd om. ”Saker” är neutralt.', RAD),
  V('Noah säger: ”Din paj är den godaste på hela jorden! Får jag din sista bit?”\n\nDu misstänker att Noah inte menar allvar. Vilket verb passar om det Noah gör?', 'smickrar',
    [['berömmer','Använder man det ordet när man tror att någon menar allvar?'],['tackar','Har Noah fått biten än? Vad är Noah ute efter?']],
    ['Vad vill Noah få?','Ett av orden betyder att man säger överdrivet fina saker för att få något.'],
    'Att smickra är att ge överdrivet beröm, ofta för att vinna något. ”Berömmer” låter ärligt.', { instr:'Välj ordet som passar.' }),
  V('Jämför meningarna.\n\nGrannen berättade om vår fest.\nGrannen skvallrade om vår fest.\n\nVad händer när verbet byts?', 'Vi får en sämre bild av grannen.',
    [['Vi får veta mer om hur festen var.','Får vi veta vad grannen sa? Vad är det verbet handlar om?'],['Vi får en sämre bild av festen.','Vem är det som skvallrar? Vem handlar verbet om?']],
    ['Vem gör något i meningarna?','Vad tycker du om någon som skvallrar?'],
    'Att skvallra är att prata om andra på ett sätt som inte är snällt. Det ordet säger mer om grannen än om festen.'),
  V('Ali ska skriva om sitt bröd, som blev platt och hårt. Vilken mening är positiv men ändå sann?', 'Brödet blev tunt och knaprigt.',
    [['Brödet blev högt och luftigt.','Det låter gott, men är det sant?'],['Brödet blev platt och tråkigt.','Det stämmer kanske, men är det positivt?']],
    ['Meningen ska klara två saker. Vilka?','Vilka goda ord kan man använda om ett bröd som är platt och hårt?'],
    'Ett platt bröd är tunt, och ett hårt bröd kan vara knaprigt. Ali byter känsla utan att ljuga.'),
  N('Vilken mening visar vad skribenten tycker?\n\n1. Middagen slutade klockan nio.\n2. Äntligen tog middagen slut.\n3. Middagen var slut efter två timmar.', 2,
    [[1,'Där får du ett klockslag. Märks det vad skribenten tycker?'],[3,'Där får du veta hur lång tid det tog. Märks det vad skribenten tycker?']],
    ['Vilken mening kan du höra någon säga med en suck?','Ett enda ord avslöjar känslan. Vilken mening har det?'],
    'Ordet ”äntligen” visar att skribenten har väntat på att middagen ska ta slut.'),
  V('Det är en het sommardag, och ni ska duka i källaren. Vilket ord lockar gästerna dit?', 'sval',
    [['rå','Vad tänker du på när luften är rå och fuktig? Är det lockande?'],['iskall','Vill man sitta länge i ett iskallt rum?']],
    ['Vad längtar man efter när det är hett?','Alla orden säger att det inte är varmt. Vilket är skönt?'],
    '”Sval” är skönt en het dag. ”Rå” och ”iskall” får det att låta obehagligt.', { instr:'Välj ordet som passar.' })
];

const O3 = [
  V('Vad berättar både Sara och Nils?', 'Att golvet blev smutsigt',
    [['Att det luktade gott','Vem skriver om vitlöken, och vilket ord används?'],['Att sången var för hög','Vad tycker Sara om sången?']],
    ['Bortse från vad de tycker. Vad hände på riktigt?','Sara skriver att alla hjälptes åt med något. Vad såg Nils?'],
    'Sara skriver att de fick torka golvet, och Nils såg mjölet. De är överens om vad som hände, men inte om hur det kändes.', { figure:KVALL }),
  V('Sara skriver att köket blev ”lite kreativt”. Vad är det nog Sara menar?', 'Att det blev stökigt',
    [['Att det blev nymålat','Vad behövde alla hjälpas åt med efteråt?'],['Att det blev tomt','Vad låg på golvet när Nils ringde på?']],
    ['Vad gjorde alla med golvet på slutet?','Sara vill inte att farmor ska tro att det gick dåligt. Vad låter Sara bli att säga rakt ut?'],
    'Alla fick torka golvet, så köket var stökigt. ”Kreativt” är ett snällare ord som får farmor att le.', { figure:KVALL }),
  V('Nils skriver: ”De slutade först klockan åtta.”\n\nVad gör ordet ”först” med meningen?', 'Det låter som att klockan var mycket.',
    [['Det låter som att maten blev klar fort.','Handlar meningen om maten eller om när det blev tyst?'],['Det låter som att Nils var där först.','Vad är det som händer klockan åtta? Handlar det om en tävling?']],
    ['Läs meningen utan ”först”. Vad försvinner?','Jämför med ”De slutade redan klockan åtta.” Vad är skillnaden?'],
    '”Klockan åtta” är fakta. Med ”först” låter det sent, med ”redan” låter det tidigt.', { figure:KVALL }),
  V('Du ska berätta neutralt om kvällen hos Sara. Vilken mening passar?', 'Några ungdomar lagade mat och sjöng till klockan åtta.',
    [['Några ungdomar störde hela huset ända till klockan åtta.','Vem av skribenterna låter det som? Vilket ord visar det?'],['Några ungdomar hade en underbar kväll till klockan åtta.','Vem av skribenterna låter det som? Vilket ord visar det?']],
    ['Vilken mening skulle både Sara och Nils kunna gå med på?','Leta efter ord som visar vad någon tycker.'],
    'Den neutrala meningen säger bara vad som hände och när. ”Störde” och ”underbar” visar vad någon tycker.', { figure:KVALL }),
  N('Ett företag säljer lådor med saker till fester. Vilken mening har inga värdeladdade ord?\n\n1. Lådan innehåller tolv tallrikar.\n2. Lådan gör festen magisk.\n3. Lådan är ett måste för alla kalas.', 1,
    [[2,'Går det att mäta om något är magiskt? Vad vill ordet få dig att känna?'],[3,'Måste alla ha lådan? Vad vill ordet få dig att göra?']],
    ['Vilken mening går att kontrollera genom att öppna lådan?','Två av meningarna vill att du ska känna något. Vilken gör inte det?'],
    'Man kan räkna till tolv tallrikar. ”Magisk” och ”ett måste” är ord som ska få dig att vilja köpa.'),
  V('På måndagen står det ”Bröd från i går” på en skylt i bageriet. På tisdagen står det ”Räddat bröd”.\n\nVarför har bageriet bytt ord?', 'Kunden ska känna sig riktigt hjälpsam.',
    [['Kunden ska tro att det är nybakat.','Säger ”räddat” att brödet är nytt? Vad räddas det från?'],['Kunden ska se hur det är gjort.','Säger skylten något om hur brödet bakas?']],
    ['Vad räddas brödet från?','Vilken skylt får dig att vilja köpa? Hur känns det att ”rädda” något?'],
    'Brödet är lika gammalt båda dagarna. Men ”räddat” får köpet att kännas som en god handling.'),
  V('Omar säger: ”Ordet stark är alltid positivt.”\n\nVilken mening visar att Omar har fel?', 'Såsen var så stark att ingen kunde äta den.',
    [['Repet var så starkt att det höll för oss alla.','Är det bra eller dåligt att repet är starkt?'],['Teet var starkt, som farfar vill ha det.','Är farfar nöjd eller missnöjd?']],
    ['Leta efter en mening där det är ett problem att något är starkt.','Vad händer när något är starkt i varje mening?'],
    'Såsen gick inte att äta, så här är ”stark” negativt. Samma ord kan kännas olika i olika meningar.'),
  N('Meningen är: ”Maja talade om sin tårta.”\n\nVilken version ger en sämre bild av Maja, utan att ändra vad som hände?\n\n1. Maja skröt om sin tårta.\n2. Maja kastade sin tårta.\n3. Maja berättade glatt om sin tårta.', 1,
    [[2,'Händer samma sak som i den första meningen?'],[3,'Får du en bra eller en dålig bild av Maja när hon berättar glatt?']],
    ['I vilka versioner pratar Maja fortfarande?','Vilket sätt att prata tröttnar man på att lyssna till?'],
    'Att skryta är att prata, men på ett sätt som gör att andra tröttnar. I mening 2 händer något helt annat.'),
  V('”Den hopplösa spisen vägrade bli varm.”\n\nVilken version är neutral?', 'Spisen blev inte varm.',
    [['Den usla spisen blev inte varm.','Vad visar ordet före ”spisen”?'],['Spisen var seg och blev inte varm.','Vad säger ordet ”seg” om vad skribenten tycker?']],
    ['Två ord i meningen visar vad någon känner. Vilka?','En neutral version säger bara vad som hände.'],
    'Både ”hopplösa” och ”vägrade” visar att någon är irriterad. Den neutrala versionen har inget av dem.')
];

/* ---------- Del 2: Som en bild ---------- */
const SNO = FIG.lastext('Första snön', [
  'Under natten hade det snöat. Hiba öppnade ytterdörren och stannade på trappan.',
  'Bilarna längs gatan såg ut som stora vita bullar. Gården var ett tomt papper där ingen hade skrivit något än.',
  'Hiba, som hade nya stövlar, tog det första steget. Snön knarrade som en gammal trappa.',
  'När Hiba vände sig om gick en rad med fotspår över hela gården.']);
const DIMMA = FIG.lastext('Morgonen då sjön var borta', [
  'När Liam öppnade stugans dörr var sjön borta. Dimman låg som ett tjockt täcke över vattnet. Bryggan gick rakt ut i det vita och tog slut mitt i ingenting.',
  '– Någon har suddat ut sjön, sa Liam.',
  'Farmor kom ut med två koppar te. De satte sig på trappan, som var fuktig av dagg. Allt var tyst. Bara en mås hördes någonstans högt uppe.',
  'Långsamt blev det ljusare. Solen var en blek peng bakom allt det grå.',
  'Så kom en vindpust, och täcket fick hål. Först syntes den röda båten. Sedan syntes björkarna på andra sidan.',
  '– Där är du ju, sa Liam till sjön.',
  'När teet var slut låg vattnet blankt, som om ingenting hade hänt.']);
const DIKT = FIG.lastext('Regn i natten', [
  'Regnet är tusen fingrar',
  'som knackar på vårt tak.',
  'Gatan är en flod i natten,',
  'och löven seglar bort som båtar.',
  'Här inne ligger jag och lyssnar.',
  'Mörkret är en varm tröja.']);

const S1 = [
  V('Vad i texten ser ut som stora vita bullar?', 'Bilarna',
    [['Stövlarna','Vad är det för särskilt med stövlarna? Är de täckta av snö?'],['Fotspåren','När kommer fotspåren? Vad står längs gatan?']],
    ['Vad står längs gatan?','Leta efter meningen med ordet ”bullar”. Vad handlar den om?'],
    'Bilarna är runda och vita av all snö. Därför jämförs de med bullar.', { figure:SNO }),
  V('”Gården var ett tomt papper där ingen hade skrivit något än.”\n\nVad menas?', 'Ingen hade gått i snön.',
    [['Någon hade tappat ett papper.','Finns det ett papper på riktigt? Vad är det som är vitt och tomt?'],['Det låg ingen snö på gården.','Vad hade hänt under natten?']],
    ['Hur ser ett tomt papper ut? Hur ser nysnö ut?','Vad händer med gården när Hiba tar det första steget?'],
    'Snön är vit och slät som ett papper. Fotspåren blir som den första texten på det.', { figure:SNO }),
  N('Vilken mening är en liknelse?\n\n1. Vinden var kall och stark i dag.\n2. Vinden ylade som en varg.\n3. Vinden kom från havet.', 2,
    [[1,'Där beskrivs vinden rakt av. Vilken mening jämför vinden med något?'],[3,'Där får du veta varifrån vinden kom. Vilken mening jämför vinden med något?']],
    ['I vilken mening jämförs vinden med något annat?','En liknelse jämför med hjälp av ett litet ord. Vilket?'],
    'I mening 2 jämförs vindens ljud med en varg som ylar.'),
  T('”Molnet såg ut som en kanin.”\n\nVilket ord i meningen brukar visa att det är en liknelse?', 'som', ['ordet som','såg ut som'],
    ['Vilka två saker jämförs i meningen?','Ordet binder ihop de två saker som jämförs.'],
    'Ordet ”som” binder ihop molnet och kaninen. Så ser de flesta liknelser ut.',
    'Inte riktigt. Vilket kort ord kopplar ihop molnet med kaninen?'),
  V('Vilken jämförelse visar att isen är slät?\n\n”Isen på sjön var som ___.”', 'ett blankt golv',
    [['en grusig väg','Hur känns grus under skorna? Är det slätt?'],['en hårborste','Hur känns en hårborste? Är den slät?']],
    ['Vad betyder slät? Tänk på något du kan glida på.','Stryk med handen över varje sak i tanken.'],
    'Ett blankt golv är slätt, precis som isen. Grus och borst är knottriga.', { instr:'Välj orden som passar.' }),
  V('Omar har kastat snöboll utan vantar. ”Fingrarna var som istappar.”\n\nVad menas?', 'Fingrarna var mycket kalla.',
    [['Fingrarna var gjorda av is.','Är det sant på riktigt? Vad har fingrar och istappar gemensamt här?'],['Fingrarna var ovanligt långa.','Vad händer med fingrarna när man tar i snö?']],
    ['Vad händer när man kastar snöboll utan vantar?','Vad är likt mellan fingrarna och istapparna just här?'],
    'En liknelse är inte sann på riktigt. Den visar här att fingrarna var så kalla som is.'),
  V('”Solen är en lampa på himlen.”\n\nVad har solen och en lampa gemensamt?', 'Båda ger ljus.',
    [['Båda har en knapp.','Har solen en knapp? Varför har man en lampa?'],['Båda hänger i taket.','Finns det ett tak i himlen? Varför har man en lampa?']],
    ['Vad använder man en lampa till?','Vad blir annorlunda när solen går upp?'],
    'Bilden fungerar för att både solen och lampan lyser. Resten behöver inte vara lika.'),
  N('Vilken mening är en metafor?\n\n1. Fältet var täckt av snö.\n2. Fältet var som ett vitt lakan.\n3. Fältet var ett vitt lakan.', 3,
    [[1,'Är det en bild, eller är det sant på riktigt?'],[2,'Där jämförs fältet med hjälp av ”som”. Vad kallas det?']],
    ['En metafor säger att något är något annat. Var händer det?','Mening 1 är sann på riktigt. Vad skiljer de andra två?'],
    'Mening 3 säger att fältet är ett lakan, utan ”som”. Mening 2 är en liknelse, och mening 1 är inget bildspråk.'),
  V('Vilken mening kan man förstå precis som den står?', 'Stormen välte ett träd.',
    [['Stormen var ett vilt djur.','Är en storm ett djur på riktigt?'],['Stormen röt som ett lejon.','Vad jämförs stormens ljud med?']],
    ['Vilken mening är sann på riktigt?','Två av meningarna är bilder. Vilken är det inte?'],
    'En storm kan välta träd på riktigt. Djuret och lejonet är bilder som visar hur stormen känns och låter.')
];

const S2 = [
  T('Vad jämförs dimman med i första stycket? Skriv ett ord.', 'täcke', ['ett täcke','tjockt täcke','ett tjockt täcke','täcket'],
    ['Hur ligger dimman över vattnet?','Leta efter ordet ”som”. Vilken sak kommer efter det?'],
    'Dimman ligger ”som ett tjockt täcke”. Bilden visar att den döljer allt under sig.',
    'Inte riktigt. Hitta meningen om dimman i första stycket. Vilken sak kommer efter ”som”?', { figure:DIMMA }),
  V('”Solen var en blek peng bakom allt det grå.”\n\nVarför är det en metafor?', 'Solen sägs vara en peng.',
    [['Solen lyser på en peng.','Finns det en peng på riktigt? Vad säger meningen att solen är?'],['Solen beskrivs med ”som”.','Leta efter ordet i meningen. Finns det där?']],
    ['Vad har solen och en peng gemensamt?','Finns ordet ”som” i meningen?'],
    'Meningen säger att solen är en peng, utan ”som”. Båda är runda, och genom dimman ser solen liten och blek ut.', { figure:DIMMA }),
  V('”Så kom en vindpust, och täcket fick hål.”\n\nVad händer på riktigt?', 'Dimman börjar försvinna.',
    [['Farmors filt går sönder.','Finns det en filt i texten? Vad var täcket en bild av?'],['Isen på sjön spricker.','Finns det is i texten? Vad var täcket en bild av?']],
    ['Vad är det för täcke? Läs det första stycket igen.','Vad är det Liam plötsligt kan se?'],
    'Täcket är dimman. När vinden blåser hål i den syns båten och björkarna.', { figure:DIMMA }),
  N('Alla meningar har ordet ”som”. Vilken är inte en liknelse?\n\n1. Molnen drev fram som segelbåtar.\n2. Stenen som låg vid stranden var röd.\n3. Vattnet glänste som silver.', 2,
    [[1,'Vad jämförs molnen med? Leta efter en mening utan jämförelse.'],[3,'Vad jämförs vattnet med? Leta efter en mening utan jämförelse.']],
    ['I vilken mening jämförs ingenting?','Prova att byta ”som” mot ”precis som”. Var blir det konstigt?'],
    'I mening 2 talar ”som” bara om vilken sten det är. Ingenting jämförs. ”Som” betyder alltså inte alltid liknelse.', { instr:'Hitta meningen som inte passar. Skriv numret.' }),
  V('”Trädkronorna är ett tak över stigen.”\n\nVilken mening har samma bild, men som liknelse?', 'Trädkronorna är som ett tak över stigen.',
    [['Trädkronorna är som tätast över stigen.','Vad jämförs trädkronorna med där? Betyder ”som” alltid liknelse?'],['Trädkronorna är ett grönt tak över stigen.','Vad saknas för att det ska bli en liknelse?']],
    ['Vad behöver man lägga till för att en metafor ska bli en liknelse?','Bilden av taket ska vara kvar.'],
    'Med ordet ”som” framför ”ett tak” blir metaforen en liknelse. Bilden är densamma.'),
  V('”Åskan morrade bakom bergen.”\n\nVad beskrivs åskan som?', 'Ett argt djur',
    [['Ett trött barn','Brukar barn morra när de är trötta? Vem morrar?'],['En tung vagn','En vagn kan bullra. Men kan den morra?']],
    ['Vem eller vad kan morra?','Vilken känsla får du av ett morrande?'],
    'Djur, till exempel hundar, morrar när de är arga. Därför känns åskan hotfull, fast den är långt borta.'),
  V('Samir vill beskriva ett lugnt och mjukt regn. Vilken liknelse passar?', 'Regnet föll som viskningar.',
    [['Regnet föll som småsten.','Hur känns och låter småsten? Är det mjukt?'],['Regnet föll som en vägg.','Hur mycket regn är det då? Är det lugnt?']],
    ['Hur låter ett lugnt regn?','Pröva varje bild. Vilken är tyst och mjuk?'],
    'Viskningar är tysta och mjuka. Småsten är hårda, och en vägg av regn är ett kraftigt skyfall.'),
  V('Amira har gått hem i snöstorm. ”Köket var en varm famn.”\n\nVad menas?', 'Köket kändes tryggt och skönt.',
    [['Köket var alldeles för varmt.','Hur känns det att komma in från en snöstorm? Är värmen jobbig?'],['Någon stod i köket och kramades.','Vad är det som sägs vara en famn, en person eller ett rum?']],
    ['Hur känns det att få en kram när man fryser?','Ett kök har inga armar. Vilken känsla visar bilden?'],
    'Köket jämförs med en kram. Bilden visar att det är varmt och tryggt att komma hem.'),
  N('Bilderna ska visa att något är stort eller högt. Vilken passar inte?\n\n1. Granen var hög som ett kyrktorn.\n2. Vågen reste sig som en vägg.\n3. Snöhögen var stor som ett frimärke.', 3,
    [[1,'Är ett kyrktorn högt? Vilken bild säger emot sig själv?'],[2,'Är en vägg hög? Vilken bild säger emot sig själv?']],
    ['Hur stora är sakerna som granen, vågen och snöhögen jämförs med?','Se varje sak framför dig bredvid det den jämförs med.'],
    'Ett frimärke är litet, så det visar inte att snöhögen är stor. Sakerna i en liknelse måste ha något gemensamt.', { instr:'Hitta felet. Skriv numret.' })
];

const S3 = [
  V('”Regnet är tusen fingrar som knackar på vårt tak.”\n\nVad berättar bilden om regnet?', 'Hur det låter',
    [['Hur det luktar','Vad gör fingrarna? Kan man lukta det?'],['Hur det känns på huden','Var är den som berättar? Blir den blöt?']],
    ['Vad gör fingrarna?','Den som berättar är inomhus. Hur märker den regnet?'],
    'Fingrarna knackar. Bilden får läsaren att höra dropparna mot taket.', { figure:DIKT }),
  V('Vilken rad i dikten har en liknelse?', 'och löven seglar bort som båtar.',
    [['som knackar på vårt tak.','Vad jämförs på den raden? Vad pekar ”som” på där?'],['Gatan är en flod i natten,','Säger raden att gatan är en flod, eller att den är som en flod?']],
    ['Två av raderna har ordet ”som”. I vilken jämförs något?','Vad betyder ”som” på varje rad: ”precis som” eller ”vilka”?'],
    'Löven jämförs med båtar. På raden om taket pekar ”som” bara tillbaka på fingrarna.', { figure:DIKT }),
  V('Dikten slutar: ”Mörkret är en varm tröja.”\n\nVilken känsla ger slutet?', 'Trygghet',
    [['Rädsla','Hur känns det att ta på sig en varm tröja?'],['Otålighet','Väntar jaget på något? Vad gör jaget?']],
    ['Hur känns en varm tröja?','Jämför hur det är ute och hur det är inne.'],
    'Mörker kan vara otäckt, men en varm tröja skyddar. Bilden gör natten mjuk och trygg.', { figure:DIKT }),
  V('Vad händer om sista raden i stället är ”Mörkret är en svart grop”?', 'Dikten får ett otäckt slut.',
    [['Raden blir en liknelse.','Finns ordet ”som” på den nya raden?'],['Regnet slutar att falla.','Säger den nya raden något om regnet?']],
    ['Hur skulle det kännas att ligga i en svart grop?','Bara en bild har bytts. Vad gör den med känslan?'],
    'Båda raderna är metaforer om mörkret. Men en tröja skyddar, och en grop kan man falla ner i.', { figure:DIKT }),
  V('Hiba vill hålla kvar samma bild i hela texten.\n\n”Vinden var ett vilt djur. Den röt, rev i träden och ___.”\n\nVad passar?', 'visade tänderna',
    [['spelade på en flöjt','Gör ett vilt djur så? Vilken bild började Hiba med?'],['stängde fönstret','Vem brukar stänga fönster? Vilken bild började Hiba med?']],
    ['Vad är vinden i Hibas text?','Tänk dig ett argt djur. Vad gör det för att skrämmas?'],
    'Vinden är ett djur från början till slut. Då håller bilden ihop, och läsaren ser den tydligt.', { instr:'Välj orden som passar.' }),
  N('I hur många av meningarna används ”som” för att jämföra?\n\nA. Farfar arbetar som fiskare.\nB. Havet låg som ett golv framför oss.\nC. Vi seglade ofta som små.\nD. Måsen skrek som en rostig dörr.', 2,
    [[1,'Du har hittat en. Finns det en till där två olika saker jämförs?'],[3,'Pröva varje mening: Vilka två saker jämförs? Är någon av dem ett yrke eller en ålder?'],[4,'Alla har ordet ”som”. Men är farfar bara lik en fiskare, eller är han fiskare på riktigt?']],
    ['Fråga vid varje mening: Vilka två saker jämförs?','Ett yrke eller en ålder är ingen jämförelse. Vilka meningar blir kvar?'],
    'Havet jämförs med ett golv och måsens skrik med en rostig dörr. I A och C jämförs ingenting.', { instr:'Skriv talet.' }),
  V('Två bilder av samma snö:\n\n1. Snön är ett täcke över trädgården.\n2. Snön är en mur framför dörren.\n\nVad är skillnaden?', '1 är mjuk och skyddar, 2 är ett hinder.',
    [['1 är en liknelse, 2 är en metafor.','Leta efter ordet ”som”. Finns det i någon av dem?'],['1 är en bild, 2 är sann på riktigt.','Har någon byggt en mur av sten? Vad menas?']],
    ['Vad använder man ett täcke till? Vad gör en mur?','Tänk dig att du ska ut. I vilken bild är snön ett problem?'],
    'Båda är metaforer. Den som skriver väljer bild efter vad läsaren ska känna om snön.'),
  V('”Januari är en lång tunnel, men jag ser ljuset i slutet.”\n\nVad menar den som skriver?', 'Vintern är mörk, men våren närmar sig.',
    [['Resan är lång, men tåget går snabbt.','Handlar meningen om en resa på riktigt? Vad är tunneln en bild av?'],['Januari är slut, och nu är det sommar.','Är den som skriver framme, eller på väg? Vad betyder ljuset?']],
    ['Hur är det i en tunnel? Hur är det i januari?','Vad kommer efter vintern?'],
    'Tunneln är en bild av den mörka tiden. Ljuset i slutet är våren, som man kan börja ana.'),
  V('Maja vill visa att havet är farligt i stormen. Vilken bild passar inte?', 'Havet var en vagga.',
    [['Havet var en hungrig mun.','Vad gör en hungrig mun? Känns det farligt?'],['Havet var en mur som föll.','Hur känns det när en mur faller? Är det farligt?']],
    ['Vilken känsla ger varje bild?','Två av bilderna är hotfulla. Vad använder man den tredje till?'],
    'En vagga gungar små barn till sömns. Den bilden passar bättre till ett lugnt hav.', { instr:'Välj bilden som inte passar.' })
];

omrade({ arskurs:6, amne:'svenska', omrade:'sprakbruk', namn:'Språkbruk',
  vadKanDu:[
    { del:'svenska-ak6-ords-nyanser', spar:1, uppgift:O1[3] },
    { del:'svenska-ak6-bildsprak', spar:1, uppgift:S1[2] },
    { del:'svenska-ak6-ords-nyanser', spar:1, uppgift:O1[6] },
    { del:'svenska-ak6-bildsprak', spar:2, uppgift:S2[4] },
    { del:'svenska-ak6-ords-nyanser', spar:2, uppgift:O2[6] },
    { del:'svenska-ak6-bildsprak', spar:3, uppgift:S3[7] },
    { del:'svenska-ak6-ords-nyanser', spar:3, uppgift:O3[6] }
  ],
  delar:{
'svenska-ak6-ords-nyanser': {
  titel:'Samma sak – olika känsla',
  forklaring:[
    'Ord kan betyda nästan samma sak men ge olika känsla. Den lilla skillnaden kallas [[nyans]].',
    'Ett ord kan vara [[positivt|positiv]], [[neutralt|neutral]] eller [[negativt|negativ]]. Positiva och negativa ord är [[värdeladdade|värdeladdad]]. De visar vad någon tycker.',
    'Du kan påverka läsaren genom att välja ord. Det gör andra också, till exempel i reklam. Fråga dig: Vad hände på riktigt, och vad är känsla?',
    'Samma ord kan kännas olika i olika meningar. Läs därför hela meningen.'
  ],
  exempel:{ titel:'Exempel: Ett ord i taget', steg:[
    'Neutralt: ”Gästerna åt upp tårtan.” Vi får veta vad som hände.',
    'Negativt: ”Gästerna glufsade i sig tårtan.” Nu verkar gästerna ha dåligt bordsskick.',
    'Positivt: ”Gästerna njöt av tårtan till sista smulan.” Nu verkar tårtan god.',
    'Tårtan tog slut varje gång. Det är bara känslan som ändrades.'] },
  ord:{
    'nyans':'En liten skillnad i betydelse eller känsla.',
    'positiv':'Ger en bra känsla.',
    'neutral':'Ger varken en bra eller en dålig känsla.',
    'negativ':'Ger en dålig känsla.',
    'värdeladdad':'Ett värdeladdat ord visar vad någon tycker.'
  },
  antal:8,
  spar:{ 1:O1, 2:O2, 3:O3 },
  skriv:{
    uppgift:'Skriv om samma middag två gånger, först positivt och sedan negativt. Skriv 6–10 meningar tillsammans.\n\nDet här hände: Tre personer åt ärtsoppa. Köket var litet. Radion var på. Det regnade ute.',
    checklista:['Är soppan, köket, radion och regnet med i båda texterna?','Har den första texten minst två positiva ord?','Har den andra texten minst två negativa ord?','Är det bara känslan som ändras, inte vad som hände?'],
    exempel:'Positivt: Vi tre åt varm ärtsoppa i det mysiga köket.',
    modell:{
      1:'Positivt\nVi tre åt god ärtsoppa i det mysiga lilla köket. Radion spelade härlig musik. Regnet trummade lugnt på rutan.\n\nNegativt\nVi tre åt klimpig ärtsoppa i det trånga lilla köket. Radion förde oväsen. Regnet trummade envist på rutan.',
      2:'Positivt\nÄntligen satt vi tre samlade i det lilla köket. Ärtsoppan ångade, och det doftade lök. I bakgrunden spelade radion en glad låt. Regnet utanför gjorde kvällen ännu mysigare.\n\nNegativt\nVi tre satt hopträngda i det lilla köket. Ärtsoppan var klimpig, och det stank lök. I bakgrunden skrällde radion utan paus. Regnet utanför gjorde kvällen ännu tristare.',
      3:'Positivt\nUtanför föll regnet, men i vårt lilla kök var det varmt och ombonat. Tre skedar klirrade mot tre skålar. Ärtsoppan var gyllene och mättande. Någon skruvade upp radion, och snart nynnade vi allihop. Ingen ville gå från bordet.\n\nNegativt\nUtanför föll regnet, och i vårt trånga kök var det kvavt och instängt. Tre skedar skrapade mot tre skålar. Ärtsoppan var gulgrå och tung. Någon skruvade upp radion, och snart hörde vi inte våra egna tankar. Ingen orkade ens resa sig från bordet.'
    }
  }
},
'svenska-ak6-bildsprak': {
  titel:'Som en bild',
  forklaring:[
    '[[Bildspråk]] beskriver något genom att jämföra det med något annat. Då kan läsaren se, höra eller känna det tydligare.',
    'En [[liknelse]] jämför, oftast med ordet ”som”: ”Månen hänger som en gul banan.” En [[metafor]] säger att något är något annat, utan ”som”: ”Månen är en gul banan.”',
    'Ordet ”som” betyder inte alltid liknelse. I ”katten som sover” jämförs ingenting.',
    'Fråga dig: Är det sant på riktigt? Om inte, vad har de två sakerna gemensamt? Välj bilder som passar till känslan du vill ge.'
  ],
  exempel:{ titel:'Exempel: Vad betyder bilden?', steg:[
    'Meningen är: ”I maj är ängen en gul matta.”',
    'Är det sant på riktigt? Nej, en äng är ingen matta.',
    'Vad har de gemensamt? Båda breder ut sig och är jämna och mjuka.',
    'Det betyder: Ängen är full av gula blommor.',
    'Ordet ”som” finns inte med. Alltså är det en metafor.'] },
  ord:{
    'bildspråk':'Att beskriva något genom att jämföra det med något annat.',
    'liknelse':'En jämförelse, oftast med ordet ”som”.',
    'metafor':'En bild som säger att något är något annat, utan ”som”.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    uppgift:'Beskriv ett väder eller en plats i naturen med bildspråk. Skriv 6–10 meningar.',
    checklista:['Finns det minst en liknelse med ”som”?','Finns det minst en metafor, alltså en bild utan ”som”?','Förstår läsaren vilket väder eller vilken plats det är?','Passar bilderna till känslan du vill ge?'],
    exempel:'Snön faller som fjädrar. Hela skogen är ett tyst rum.',
    modell:{
      1:'Det blåser vid havet. Vågorna är vita hästar. De springer mot stranden. Vinden drar i min jacka som en busig hund. Jag håller hårt i mössan. Det är kallt, men jag vill stanna.',
      2:'Regnet har just slutat. Skogen är ett grönt rum med droppande tak. Mossan sjunker under mina skor som en blöt svamp. På en gren hänger dropparna i rad. De är små glaskulor med en hel skog inuti. Långt borta hackar en hackspett. Det låter som en otålig gäst vid dörren. Jag står stilla och låtsas att ingen är hemma.',
      3:'Klockan tolv är stranden en stekpanna. Sanden bränner, och alla hoppar som ärtor ner mot vattnet. Luften dallrar över klipporna. Inte ett löv rör sig. Sedan händer något bakom öarna. En mörk mur av moln växer, långsamt och tyst. Den första vindpusten kommer som luften från ett öppet kylskåp. Filtar viks ihop, och någon ropar på sina barn. Åskan harklar sig. Då förstår vi att sommaren har två ansikten, och att vi just har sett det andra.'
    }
  }
}
  }
});
})();
/* === SLUT: sprakbruk === */

/* === OMRÅDE: informationssokning-och-kallkritik === */
/* === OMRÅDE: informationssokning-och-kallkritik === */
/* Avsändarna, sidorna, kontona och produkterna är egna. Adresserna slutar på .example. Fakta i källtexterna är kontrollerade i december 2026. */
(function(){

/* V(fråga, rätt svar, [[fel svar, förklaring]], ledtrådar, lösning, övrigt): en fast uppgift med alternativ */
const V = (prompt, answer, fel, hints, solution, mer = {}) => {
  const f = Object.fromEntries(fel);
  return fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt, options:[answer, ...fel.map(x => x[0])], answer, hints, solution,
    diagnose: raw => f[raw] || null, ...mer });
};
/* T(fråga, svar, godkända varianter, ledtrådar, lösning, felförklaring, övrigt): eleven skriver ett kort svar */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) =>
  fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution, diagnose: () => fel, ...mer });
/* Godkända sätt att skriva två nummer, till exempel 1 och 3 */
const tva = (a, b) => [[a, b], [b, a]].flatMap(([x, y]) => [`${x} och ${y}`, `${x}, ${y}`, `${x},${y}`, `${x} ${y}`, `${x}+${y}`, `${x} + ${y}`, `${x} & ${y}`, `källa ${x} och ${y}`, `rad ${x} och ${y}`]);
/* Godkända sätt att skriva en ordning, till exempel B–C–A */
const ordn = s => { const [a, b, c] = s; return [`${a}${b}${c}`, `${a} ${b} ${c}`, `${a}, ${b}, ${c}`, `${a},${b},${c}`, `${a}-${b}-${c}`, `${a} - ${b} - ${c}`, `${a} – ${b} – ${c}`]; };

const ruta = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });

/* ---------- Källor till del 1 ---------- */
const PLAN = ruta('Vem gräver på fotbollsplanen?',
  'På morgonen var skolans fotbollsplan full av små hål. Här är fyra källor.',
  '1. Vaktmästaren Rune Alm: ”Jag såg hålen i morse. Det var säkert en hund.”',
  '2. Viltvårdaren Amina Said: ”Jag satte upp en kamera vid planen. Två nätter i rad kom en grävling och grävde i gräset.”',
  '3. Ett inlägg utan namn: ”Jag har hört av någon att det är en varg!!”',
  '4. Boken Djur i närheten: ”Grävlingen är mest vaken på natten. Den kan gräva små hål i gräsmattor när den letar mat.”');
const BASKET = ruta('Hur gammal är basketen?',
  'Liam ska berätta om basket och har hittat fyra källor.',
  '1. Idrottsmuseet: ”Läraren James Naismith hittade på basket i december 1891. Eleverna i Springfield i USA behövde ett spel som gick att spela inomhus på vintern. Som mål använde de två persikokorgar med botten, så någon fick hämta bollen efter varje mål.” idrottsmuseet.example',
  '2. Boken Bollens väg, av sporthistorikern Nadia Ek: ”Basketen blev känd år 1892. I januari trycktes reglerna i skolans tidning. I mars spelade lärare mot elever inför publik.”',
  '3. Sidan Sportkollen: ”Basket uppfanns 1892. Det har vi läst i boken Bollens väg.” sportkollen.example',
  '4. Kontot @korgkungen: ”Vikingarna spelade basket på sina gårdar, långt innan museet påstår att spelet fanns. Det vet väl alla!”');
const GRODOR = ruta('Lövgrodorna i Norrdammen',
  'Lövgrodan är liten och grön. I Sverige finns den längst i söder. På vårkvällarna ropar hanarna högt. Man säger att de spelar. Honorna spelar inte.',
  '1. Naturklubben, maj 2022: ”Vi stod vid dammen en varm kväll och räknade alla lövgrodor som spelade. Vi hörde 40.”',
  '2. Klass 6A, maj 2026: ”Vi gick runt dammen klockan tio på förmiddagen och letade. Vi såg 6 lövgrodor.”',
  '3. Naturklubben, maj 2026: ”Vi räknade på samma sätt som år 2022. Den här gången hörde vi 55.”',
  '4. Tidningen Bynytt, juni 2026: ”Lövgrodorna försvinner! För fyra år sedan fanns det 40 i Norrdammen. Nu är bara 6 kvar. Något måste göras snart, annars blir dammen helt tyst.”');

/* ---------- Del 1: När källorna säger olika (svenska-ak6-jamfora-kallor) ---------- */
const J = {
  /* Stöd */
  settDjuret: T('Vilken källa har själv sett vem som gräver på planen? Skriv källans nummer.', '2', ['källa 2','två','2:an','nummer 2'],
    ['Vem har bara sett hålen, och vem har sett djuret?', 'Fråga vid varje källa: Hur vet den det?'],
    'Amina Said satte upp en kamera, och på bilderna syns en grävling. Rune såg bara hålen.',
    'Läs källan en gång till. Har den sett själva djuret, eller något annat?', { ...PLAN, instr:'Skriv en siffra.' }),
  gissning: V('Hur vet vaktmästaren att det var en hund?', 'Det är bara en gissning',
    [['Hunden var kvar på planen', 'Vad såg Rune på morgonen? Var det en hund?'],
     ['Boken skriver om hundar', 'Vilket djur handlar boken om? Vad såg Rune själv?']],
    ['Vad har Rune sett med egna ögon?', 'Jämför de två meningarna som Rune säger. Vilken handlar om något Rune har sett?'],
    'Rune såg hålen men inte djuret. Hunden är en gissning, även om Rune säger ”säkert”.', PLAN),
  stoder: V('Vilka två källor stöder varandra?', 'Källa 2 och 4',
    [['Källa 1 och 2', 'Vilket djur nämner källa 1? Vilket djur nämner källa 2?'],
     ['Källa 1 och 3', 'De nämner två olika djur. Vilka källor nämner samma djur?']],
    ['Vilket djur nämner varje källa?', 'Skriv upp djuret för varje källa. Vilket djur kommer två gånger?'],
    'Båda handlar om en grävling som gräver på natten. Kameran och boken har inte hämtat det från varandra, så stödet är starkt.', PLAN),
  svagast: V('Varför bör du vara försiktig med inlägget om vargen?', 'Vi vet inte vem som har skrivit det',
    [['Vargen är ett farligare djur än de andra', 'Säger djuret något om källan? Vad brukar du fråga om avsändaren?'],
     ['Inlägget är kortare än de andra', 'Kan något kort vara sant? Vad saknas i inlägget?']],
    ['Vilka frågor ställer du till en källa?', 'Fråga: Vem står bakom, och hur vet de det? Får du några svar?'],
    'Inlägget har inget namn. Den som skrev har bara hört det av ”någon”. Då går det inte att kontrollera.', PLAN),
  oberoende: T('Två källor har samma uppgift, men de har inte hämtat den från varandra. Vad kallas sådana källor? Ordet börjar på o.', 'oberoende', ['oberoende källor','oberoende av varandra'],
    ['Behöver den ena källan den andra för att veta?', 'Ordet är motsatsen till beroende.'],
    'Oberoende källor har tagit reda på saken var för sig. När de säger samma sak kan du lita mer på det.',
    'Tänk på ordet beroende. Hur säger du att något inte är beroende?'),
  ordningen: T('I vilken ordning gör du de här sakerna när källor säger olika?', 'B–C–A', ordn('BCA'),
    ['Vad upptäcker du, vad gör du åt det, och vad kan du göra allra sist?', 'Slutsatsen är det du kommer fram till. När kan du skriva den?'],
    'Du upptäcker att svaren är olika, letar efter mer hjälp och skriver sedan din slutsats.',
    'Pröva din ordning genom att läsa den från början till slut. Vad behöver du veta innan du skriver slutsatsen?',
    { ...ruta(null, 'A. Jag skriver min slutsats.', 'B. Jag upptäcker att två källor ger olika svar.', 'C. Jag letar upp en tredje källa om samma sak.'), instr:'Skriv bokstäverna i rätt ordning.' }),
  biotid: V('Sara och Elias var på samma filmvisning. Sara säger: ”Filmen var 90 minuter.” Elias säger: ”Vi satt i salongen i två timmar.” Vad är den rimligaste förklaringen?', 'Elias räknar in reklamen före filmen',
    [['Elias såg en längre film än Sara', 'De var på samma visning. Vad är det som Sara mäter, och vad mäter Elias?'],
     ['Elias klocka hade stannat', 'Kan en klocka som står stilla visa att två timmar har gått? Vad mäter var och en?']],
    ['Pratar Sara och Elias om samma sak?', 'Jämför orden ”filmen var” och ”vi satt”. Vad kan hända på en bio innan filmen börjar?'],
    'Sara berättar hur lång filmen var. Elias berättar hur länge de satt där. Båda kan ha rätt.'),
  langdhopp: V('Omar och Hiba mätte Saras längdhopp. Omar mätte från plankan och fick 3,10 meter. Hiba mätte från Saras fotavtryck, en bit före plankan, och fick 3,22 meter. Varför fick de olika svar?', 'De började mäta på olika ställen',
    [['Den ena har hittat på sin siffra', 'Båda har mätt. Titta på var de började. Vad skiljer sig?'],
     ['Sara hoppade längre andra gången', 'Hur många hopp mätte de? Titta på var de började mäta.']],
    ['Vad gjorde Omar och Hiba på olika sätt?', 'Rita hoppet på ett papper. Sätt ut plankan och fotavtrycket.'],
    'Båda har mätt noga, men från olika punkter. Därför behöver du veta hur någon har mätt.'),
  sagerEmot: V('Vilken mening säger emot den här? ”Grävlingen är mest vaken på natten.”', 'Grävlingen sover hela natten.',
    [['Grävlingen letar mat i mörkret.', 'Kan det stämma om grävlingen är vaken på natten? Vad betyder säga emot?'],
     ['Grävlingen vilar ofta på dagen.', 'Passar det ihop med ett djur som är vaket på natten? Vad betyder säga emot?']],
    ['Vilka två meningar kan inte vara sanna samtidigt?', 'Läs den första meningen tillsammans med varje förslag. När krockar det?'],
    'Den som sover hela natten är inte vaken då. De andra två passar ihop med meningen.'),

  /* Mål */
  bagge: V('Källa 1 skriver 1891 och källa 2 skriver 1892. Hur kan båda ha rätt?', 'De berättar om olika händelser',
    [['De skriver om två olika sporter', 'Vilken sport handlar båda om? Vad hände vid varje årtal?'],
     ['De räknar åren på olika sätt', 'Årtalen räknas likadant i båda källorna. Vad hände vid varje årtal?']],
    ['Vad hände 1891, och vad hände 1892?', 'Leta upp verbet nära årtalet i varje källa. Är det samma sak som händer?'],
    'Museet berättar när basket hittades på. Boken berättar när basket blev känd. Källorna säger alltså inte emot varandra.', BASKET),
  hamtat: T('Vilken källa har hämtat sin uppgift från en av de andra källorna? Skriv källans nummer.', '3', ['källa 3','tre','3:an','nummer 3'],
    ['Vilken källa berättar själv var den har läst om basket?', 'Leta efter titeln på en bok. På hur många ställen står den?'],
    'Sportkollen skriver att de har läst det i boken Bollens väg. Då är sidan och boken inte oberoende av varandra.',
    'Skriver källan att den har läst uppgiften någon annanstans? Läs varje källa till slutet.', { ...BASKET, instr:'Skriv en siffra.' }),
  felLast: V('Vad har Sportkollen gjort för fel?', 'De har läst slarvigt i boken',
    [['De har glömt att skriva var de läste det', 'Läs Sportkollens andra mening. Vad står det där?'],
     ['De har läst i fel bok', 'Vilken bok nämner Sportkollen? Finns den bland de andra källorna?']],
    ['Vad hände 1892 enligt boken?', 'Jämför två ord: ”uppfanns” hos Sportkollen och ”blev känd” i boken. Betyder de samma sak?'],
    'Boken skriver att basketen blev känd 1892, inte att den uppfanns då. En sida kan alltså ange en bra källa och ändå ha fel.', BASKET),
  bada: V('Vilken mening stämmer med både källa 1 och källa 2?', 'Basket hittades på 1891 och blev känd året efter.',
    [['Basket hittades på 1892 och blev känd samma år.', 'Vad hände 1891 enligt museet?'],
     ['Basket blev känd 1891 och fick sina regler tryckta året efter.', 'Vilket år blev basketen känd enligt boken?']],
    ['Vilket årtal hör till uppfinnandet, och vilket hör till att bli känd?', 'Pröva varje mening mot källa 1 först. Pröva sedan mot källa 2.'],
    'Museet ger årtalet 1891 och boken ger årtalet 1892. Meningen lägger ihop dem utan att ändra något.', BASKET),
  allaVet: V('@korgkungen skriver: ”Det vet väl alla!” Varför räcker inte det som skäl?', 'Det förklarar inte hur kontot vet det',
    [['Det finns människor som aldrig har spelat', 'Handlar frågan om att spela eller om att veta? Vad vill du få veta av kontot?'],
     ['Det är skrivet med ett utropstecken', 'Kan en sann mening ha utropstecken? Vad saknar du?']],
    ['Vad vill du veta om någon påstår något konstigt?', 'Jämför med museet, som ger ett namn, en plats och en tid. Vad ger kontot?'],
    'Kontot ger inget du kan kontrollera. Museet och boken visar dessutom att basket är mycket yngre än vikingarna.', BASKET),
  tidslinje: T('Lägg ihop källa 1 och källa 2. I vilken ordning hände det här?', 'C–A–B', ordn('CAB'),
    ['Vilken månad och vilket år hör till varje händelse?', 'Skriv tiden bredvid varje bokstav. Börja med det tidigaste.'],
    'Spelet hittades på i december 1891. Reglerna trycktes i januari 1892, och matchen inför publik kom i mars.',
    'Leta upp månaden för varje händelse. Vilken månad kommer först, och vilket år?',
    { figure: BASKET.figure + ruta(null, 'A. Reglerna trycks i en tidning.', 'B. En match spelas inför publik.', 'C. Naismith hittar på spelet.').figure, instr:'Skriv bokstäverna i rätt ordning.' }),
  publik: V('Klubben skriver: ”Vi sålde 800 biljetter till matchen.” Tidningen skriver: ”Ungefär 600 personer satt på läktaren under matchen.” Vilken förklaring är rimligast?', 'Alla som köpte biljett kom inte till matchen',
    [['Klubben sålde färre biljetter än den säger', 'Måste någon ha fel? Vad har klubben räknat, och vad har tidningen räknat?'],
     ['Tidningen skriver om en annan match', 'Båda skriver om samma match. Vad har var och en räknat?']],
    ['Räknar klubben och tidningen samma sak?', 'Ringa in vad som räknas i varje mening: biljetter eller personer.'],
    'Klubben räknar biljetter och tidningen räknar personer. Siffrorna kan vara olika utan att någon har fel.'),
  emot: T('Vilket ord fattas? ”Den ena källan säger ja och den andra säger nej. De säger ___ varandra.”', 'emot', ['mot'],
    ['Håller källorna med varandra eller inte?', 'Ordet har fyra bokstäver och börjar på e.'],
    'När källor säger emot varandra kan inte båda svaren stämma på samma fråga. Då undersöker du vidare.',
    'Tänk på vad du gör när du inte håller med någon. Då säger du …?'),
  slutsatsBasket: V('Tre elever har läst källorna. Vem har den bästa slutsatsen om när basket uppfanns?', 'Noah: 1891, för museet skriver det och boken säger inte emot.',
    [['Ali: 1892, för två källor har det årtalet och bara en har 1891.', 'Räcker det att räkna källor? Var har Sportkollen fått sitt årtal?'],
     ['Maja: Det går inte att veta, för källorna har olika årtal.', 'Handlar årtalen om samma händelse? Läs källa 1 och 2 igen.']],
    ['Vilken elev har läst vad varje årtal handlar om?', 'Pröva varje skäl. Stämmer det med det som står i källorna?'],
    'Noah har sett att boken och museet passar ihop. Ali räknar Sportkollen som en egen källa, men den bygger på boken.', BASKET),

  /* Vidare */
  jamforbara: T('Du vill veta om lövgrodorna har blivit fler eller färre sedan 2022. Vilka två källor ska du jämföra? Skriv deras nummer.', '1 och 3', tva(1, 3),
    ['Vilka har räknat på samma sätt?', 'Fråga om varje källa: Vem räknade, när på dygnet och hur?'],
    'Naturklubben räknade på samma sätt båda åren. Då beror skillnaden inte på hur de gjorde.',
    'Har båda dina källor räknat vid samma tid på dygnet och på samma sätt? Vad hände om den ena letade och den andra lyssnade?', { ...GRODOR, instr:'Skriv två siffror, till exempel 2 och 4.' }),
  bynyttFel: V('Vad är problemet med hur Bynytt använder siffrorna 40 och 6?', 'De har räknats på två helt olika sätt',
    [['De kommer från två olika dammar', 'Vilken damm handlar källa 1 och 2 om? Hur gick räkningen till?'],
     ['De har räknats av för få personer', 'Vet vi hur många som räknade? Vad vet vi om hur de gjorde?']],
    ['Var kommer 40 ifrån, och var kommer 6 ifrån?', 'Leta upp talen i källa 1 och 2. Jämför tid på dygnet och vad de gjorde.'],
    'Klubben lyssnade en kväll. Klassen letade på en förmiddag. Båda siffrorna är riktiga, men de går inte att jämföra.', GRODOR),
  rattaRubrik: T('Vilken källa skulle Bynytt behöva läsa för att upptäcka att rubriken är fel? Skriv källans nummer.', '3', ['källa 3','tre','3:an','nummer 3'],
    ['Vilka två källor har Bynytt redan använt?', 'Vilka tal står i Bynytts text? Vilket tal från dammen har tidningen missat?'],
    'Bynytt har använt 40 från källa 1 och 6 från källa 2. I källa 3 står det att klubben hörde 55, alltså fler än förut.',
    'Finns talet från den källan redan med i Bynytts text? Vilken uppgift saknar tidningen?', { ...GRODOR, instr:'Skriv en siffra.' }),
  sakert: V('Vad kan du säga säkert efter att ha läst källorna?', 'Klubben hörde fler lövgrodor 2026 än 2022.',
    [['Det finns exakt 55 lövgrodor i dammen nu.', 'Vilka grodor går att höra? Vet vi hur många som var tysta?'],
     ['Klass 6A räknade fel när de var vid dammen.', 'Klassen skriver hur många de såg. Säger de att det var alla?']],
    ['Vilken mening säger inte mer än källorna gör?', 'Leta efter ord som exakt och fel. Har du stöd för dem?'],
    'Meningen berättar bara vad klubben hörde. Hur många grodor som finns i dammen vet ingen källa exakt.', GRODOR),
  honor: V('Klubben hörde 55 lövgrodor. Varför finns det troligen fler än så i dammen?', 'Honorna spelar inte, så de räknades inte',
    [['Klass 6A såg sex lövgrodor som klubben hade missat', 'Vet vi att det var andra grodor? Läs om vilka grodor som hörs.'],
     ['Det var kväll, och då är lövgrodorna helt tysta', 'När ropar hanarna? Läs inledningen igen.']],
    ['Vad måste en groda göra för att bli räknad av klubben?', 'Läs inledningen före källorna. Vilka hörs, och vilka hörs inte?'],
    'Bara hanarna ropar. Klubbens siffra visar alltså hur många som hördes, inte hur många som finns.', GRODOR),
  nyRubrik: V('Bynytt vill byta rubrik. Vilken rubrik har bäst stöd i källorna?', 'Fler lövgrodor hördes i år än 2022',
    [['Lövgrodorna trivs bättre än någonsin i Sverige', 'Hur många dammar handlar källorna om? Räcker det för hela landet?'],
     ['Skolklass såg nästan inga lövgrodor kvar', 'Letade klassen vid rätt tid för att veta det? Vad hörde klubben?']],
    ['Vad vet källorna, och vad vet de inte?', 'Pröva varje rubrik. Vilken källa kan du peka på som visar att den stämmer?'],
    'Rubriken bygger på klubbens två räkningar. De andra säger mer än någon källa vet.', GRODOR),
  recept: V('Ett recept på pannkakor säger 3 deciliter mjöl. Ett annat säger 6 deciliter. Vad tar du reda på först?', 'Hur många varje recept räcker till',
    [['Vilket recept som flest har gillat', 'Säger gillningar varför mängden är olika? Vad kan skilja recepten åt?'],
     ['Vilket recept som ligger överst när du söker', 'Säger platsen varför mängden är olika? Vad kan skilja recepten åt?']],
    ['Måste ett av recepten vara fel?', 'Titta på talen. Det ena är dubbelt så stort. Vad kan det bero på?'],
    'Kanske räcker det ena till fyra personer och det andra till åtta. Då säger recepten samma sak fast talen är olika.'),
  flygplan: V('Omars pappersflygplan flög 14 meter i gympasalen. Hibas flög 9 meter ute i motvind. Hur får de veta vems plan som flyger längst?', 'De kastar båda planen på samma plats',
    [['De kastar varsitt nytt plan där de står', 'Blir det rättvist om det blåser på det ena? Vad måste vara lika?'],
     ['De frågar klassen vilket plan som ser snabbast ut', 'Visar en gissning hur långt planet flyger? Vad måste vara lika när de mäter?']],
    ['Vad skilde sig åt förutom planen?', 'Skriv upp allt som var olika. Bara en sak ska få vara olika när de jämför.'],
    'Vinden gjorde att det inte blev rättvist. När platsen är densamma beror skillnaden mer på planen.'),
  motivera: V('Alla tre elever tror att fler lövgrodor spelar nu. Vem har det bästa skälet?', 'Sara: Klubben räknade på samma sätt båda åren.',
    [['Liam: Klubben kan mer om grodor än klass 6A kan.', 'Den som kan mycket är ofta en bra källa. Men visar det att grodorna har blivit fler?'],
     ['Amira: Klubbens nya siffra är störst av alla i texten.', 'Räcker det att ett tal är stort? Vad måste stämma för att två tal ska gå att jämföra?']],
    ['Vilket skäl handlar om hur man vet?', 'Tänk dig att någon säger: ”Ni kanske räknade på ett annat sätt förra gången.” Vems skäl svarar på det?'],
    'Sara visar att de två talen går att jämföra. Kunskap är bra, men den ensam visar inte att något har ändrats.', GRODOR)
};

/* ---------- Källor till del 2 ---------- */
const ANANAS = ruta('Frukten vid marken',
  '1. Ananas växer inte på träd.',
  '2. Den växer på en låg planta nära marken.',
  '3. Det tar ofta mer än ett år innan plantan ger frukt.',
  '4. Ananas är godare än alla andra frukter.',
  '5. Beställ vår nya ananasjuice i dag, så bjuder vi på sugröret!',
  'Juicebaren Solen, juicebarensolen.example');
const PINGIS = ruta('Min träningsvecka',
  'Inlägg av Tindra på kontot @tindra_pingis',
  '1. Hej! Den här veckan har jag tränat bordtennis tre gånger. Det har varit både slitigt och härligt. På lördag är det match igen.',
  '2. En bordtennisboll väger bara 2,7 gram. Minsta vindpust kan flytta den. Därför spelar vi inomhus.',
  '3. Backhand är det roligaste slaget som finns.',
  '4. Förra månaden bytte jag till racketen Virvel. Sedan dess har jag vunnit varje match.',
  '5. Virvel är också den skönaste racket som jag har hållit i.',
  '6. Skriv koden TINDRA i butiken Virvel Sport, så får du 15 procent rabatt!',
  'Under inlägget kommer tio rader med hjärtan. Allra sist står det med små bokstäver: ”I samarbete med Virvel Sport”.');
const MYGG = ruta('Därför hittar myggorna dig',
  '1. Det är bara myggans honor som sticks. De använder blodet till sina ägg. Hanarna äter bland annat söt nektar från blommor.',
  '2. När du andas ut kommer det koldioxid i luften. Myggorna känner av den. Därför kan de hitta dig även när det är mörkt.',
  '3. Armbandet Surrfri sänder ut en ton som håller alla myggor borta i tolv timmar. Du hör den inte själv, men myggorna flyr direkt.',
  '4. Ett armband är dessutom mycket snyggare än ett myggnät.',
  '5. Tryck här och beställ Surrfri. Just nu får du två för 199 kronor.',
  'Om sidan: Myggfakta görs av företaget Surrfri. myggfakta.example');

/* ---------- Del 2: Fakta, åsikt eller reklam? (svenska-ak6-fakta-asikt-reklam) ---------- */
const F = {
  /* Stöd */
  hittaAsikt: T('Vilken mening i texten är en åsikt? Skriv meningens nummer.', '4', ['mening 4','fyra','4:an','nummer 4'],
    ['Vilken mening berättar vad någon tycker?', 'Fråga vid varje mening: Kan man mäta det eller slå upp det?'],
    'Vad som är godast tycker vi olika om. Det går inte att slå upp.',
    'Går din mening att kontrollera? Eller vill den sälja något? Leta efter en mening där någon tycker.', { ...ANANAS, instr:'Skriv en siffra.' }),
  hittaReklam: T('Vilken mening i texten vill få dig att köpa något? Skriv meningens nummer.', '5', ['mening 5','fem','5:an','nummer 5'],
    ['Vilken mening säger åt dig att göra något?', 'Leta efter ett verb som är en uppmaning, som när någon säger ”kom” eller ”spring”.'],
    'Ordet beställ är en uppmaning att köpa. Sugröret på köpet ska locka dig.',
    'Vad vill meningen att du ska göra? Leta efter en uppmaning.', { ...ANANAS, instr:'Skriv en siffra.' }),
  kollaPlanta: V('Hur kan du kontrollera att mening 2 stämmer?', 'Läsa om ananas i en bok om växter',
    [['Fråga juicebaren om juicen är god', 'Vad handlar mening 2 om: smaken eller plantan?'],
     ['Smaka på en bit ananas hemma', 'Får du veta hur plantan ser ut då? Var kan du ta reda på det?']],
    ['Vad påstår mening 2?', 'Du behöver en källa som kan mycket om hur frukter växer.'],
    'Mening 2 handlar om hur ananasplantan växer. Det går att slå upp i en bok om växter.', ANANAS),
  helaTexten: V('De tre första meningarna är fakta. Vad vill ändå hela texten?', 'Få dig att köpa juice',
    [['Lära dig att odla ananas', 'Får du veta hur du ska göra för att odla? Läs hur texten slutar.'],
     ['Få dig att äta mer frukt', 'Vad ska du beställa enligt texten? Vem är det som har skrivit den?']],
    ['Vem har skrivit texten?', 'Läs den sista meningen och namnet under. Vad tjänar avsändaren på?'],
    'Juicebaren står bakom texten, och den slutar med en uppmaning att beställa. Fakta i början ska göra dig intresserad.', ANANAS),
  asiktsord: T('Vilket ord visar att det här är en åsikt? ”Volleyboll är roligare än badminton.”', 'roligare', ['är roligare'],
    ['Vilket ord säger vad någon tycker?', 'Stryk ett ord i taget. När försvinner det som någon tycker?'],
    'Roligare går inte att mäta. En annan person kan tycka tvärtom.',
    'Ditt ord finns kanske i meningen, men visar det vad någon tycker? Leta efter ordet som jämför.', { instr:'Skriv av ordet från meningen.' }),
  faktaVolley: V('Vilken mening är fakta?', 'Ett volleybollag har sex spelare på planen.',
    [['Volleyboll är den finaste av alla lagsporter.', 'Kan du slå upp vilken sport som är finast? Vad är det då?'],
     ['Nu säljer vi volleybollar till hela laget!', 'Vad vill den som har skrivit att du ska göra?']],
    ['Vilken mening kan du kontrollera i en regelbok?', 'Pröva: Tycker någon något? Vill någon sälja? Vilken mening blir kvar?'],
    'Antalet spelare står i reglerna, så det går att kontrollera. Finaste är en åsikt, och meningen om bollar till laget vill sälja.'),
  spindel: V('”En spindel har sex ben.” Vad är det för sorts mening?', 'Ett faktapåstående som är fel',
    [['En åsikt om hur spindlar ser ut', 'Kan man tycka olika om hur många ben en spindel har? Hur tar du reda på det?'],
     ['Ett faktapåstående som är rätt', 'Hur många ben har en spindel? Räkna på en bild.']],
    ['Går det att ta reda på om meningen stämmer?', 'Bestäm sorten först. Kontrollera sedan antalet.'],
    'Det går att räkna benen, så det är ett faktapåstående. Men spindlar har åtta ben. Något som är fel blir inte en åsikt.'),
  annons: V('Du bläddrar i en app. Ovanför en bild på en glass står ordet Annons. Vad berättar det?', 'Någon har betalat för att bilden ska visas',
    [['Någon har kontrollerat att texten är sann', 'Ordet säger inget om vad som är sant. Vem vill att du ska se bilden?'],
     ['Många som använder appen har gillat bilden', 'Gillningar brukar visas på ett annat sätt. Var brukar du se annonser, och varför finns de där?']],
    ['Var har du sett ordet Annons förut?', 'Tänk på en tidning. Vem betalar för annonserna i den?'],
    'Annons betyder att det är reklam. Ett företag har betalat för att du ska se den.'),
  lappen: V('Vad vill Alis lapp?', 'Berätta vad någon tycker',
    [['Sälja en kurs i dans', 'Finns det något att köpa? Vilket ord visar vad Ali vill säga?'],
     ['Lära ut hur man dansar', 'Får du veta några steg? Vilket ord visar vad Ali vill säga?']],
    ['Vill Ali sälja, lära ut eller tycka?', 'Läs de tre första orden på lappen.'],
    'Ali skriver ”jag tycker”. Lappen är en åsikt om idrotten.', ruta('En lapp på anslagstavlan', 'Jag tycker att vi ska dansa mer på idrotten. Det blir gladare då.', 'Ali')),

  /* Mål */
  tindraVill: V('Vad vill Tindras inlägg mest av allt?', 'Att du ska köpa en racket',
    [['Att du ska träna backhand', 'Backhand nämns en gång. Vad handlar de tre sista numrerade raderna om?'],
     ['Att du ska lära dig om bollar', 'Bollen är med på en rad. Vad leder texten fram till?']],
    ['Vad ska du göra när du har läst klart?', 'Räkna raderna. Vilken sak återkommer flest gånger?'],
    'Racketen Virvel finns med på flera rader, och inlägget slutar med en rabatt i butiken. Resten av texten leder dit.', PINGIS),
  regelbok: T('En av raderna innehåller en uppgift som du kan kontrollera i bordtennisens regler. Vilken? Skriv radens nummer.', '2', ['rad 2','två','2:an','nummer 2'],
    ['Vad brukar stå i regler för en sport?', 'Regler handlar om till exempel planen, bollen och poängen. Vilken rad gör det?'],
    'Bollens vikt står i reglerna: 2,7 gram. Det är fakta som du kan kontrollera.',
    'Handlar din rad om något som gäller för alla som spelar bordtennis? Eller bara om Tindra?', { ...PINGIS, instr:'Skriv en siffra.' }),
  otydlig: V('Reklam ska märkas så att man förstår det direkt. Varför är märkningen av Tindras inlägg dålig?', 'Man ser den först när man har läst allt',
    [['Man får inte veta vilket företag det gäller', 'Vad står det allra sist? Var och hur står det?'],
     ['Man får inte skriva inlägg om rackets', 'Det får man göra. Men när får läsaren veta att det är reklam?']],
    ['Var står det att Virvel Sport är med?', 'Tänk dig att du bara läser början. Vad vet du då?'],
    'Orden står längst ner med små bokstäver. ”I samarbete med” kan också vara otydligt. Ordet Reklam överst hade varit bättre.', PINGIS),
  vunnit: V('På rad 4 står det att Tindra har vunnit varje match. Hur kan du bäst kontrollera det?', 'Läsa resultaten från matcherna',
    [['Fråga butiken om racketen är bra', 'Vad vill butiken? Vem har skrivit upp hur matcherna gick?'],
     ['Se hur många som gillar inlägget', 'Visar gillningar vem som vann? Var skrivs vinster och förluster upp?']],
    ['Är det en åsikt eller något som går att ta reda på?', 'Tänk på var man kan se poängen efter en match.'],
    'Att vinna är ett faktapåstående. Det kan stämma eller inte. Resultaten visar vilket.', PINGIS),
  koppling: V('Vilken detalj visar tydligast att Tindra och butiken arbetar ihop?', 'Rabattkoden med Tindras namn',
    [['Uppgiften om bollens vikt', 'Säger vikten något om butiken? Leta efter en detalj där båda finns med.'],
     ['Orden om det roligaste slaget', 'Det är en åsikt om ett slag. Leta efter en detalj där både Tindra och butiken finns med.']],
    ['Var i texten möts Tindra och butiken?', 'Fundera på vem som måste ha bestämt varje sak. Kan Tindra göra det ensam?'],
    'Butiken måste ha gjort en kod åt Tindra. Då har de kommit överens om något.', PINGIS),
  annonsOrd: T('Samma ord passar på båda raderna. Vilket? Ordet börjar på a.', 'annons', ['annonsen'],
    ['Vad kan man köpa plats för i en tidning?', 'Ordet har sex bokstäver. Man kan se det ovanför reklam i en app.'],
    'En annons är reklam som någon har betalat för att visa.',
    'Tänk på vad ett företag kan betala för att få in i en tidning. Vad kallas det?', ruta(null, 'Företaget köpte en ___ i tidningen.', 'Ordet ___ visar att någon har betalat.')),
  pannkaka: V('Vad innehåller meningen? ”Pannkakan uppfanns av en svensk kock år 1950, och den är godast med sylt.”', 'Ett faktapåstående och en åsikt',
    [['Två faktapåståenden efter varandra', 'Går det att ta reda på vad som är godast? Pröva varje del för sig.'],
     ['Två åsikter efter varandra', 'Går det att ta reda på när något uppfanns? Pröva varje del för sig.']],
    ['Kan du dela meningen i två?', 'Dela vid ordet ”och”. Fråga om varje del: Går den att kontrollera?'],
    'Den första delen går att kontrollera, och den är fel. Pannkakor är mycket äldre än så. Den andra delen är en åsikt.'),
  sortera: T('Skriv meningarna i ordningen fakta – åsikt – reklam.', 'B–C–A', ordn('BCA'),
    ['Vilken mening går att kontrollera, vilken tycker och vilken säljer?', 'Börja med reklamen: Vilken mening säger åt dig att göra något?'],
    'Antalet elever går att kontrollera. Finaste visar vad någon tycker. ”Ladda ner den nu” är en uppmaning från den som säljer.',
    'Pröva en mening i taget. Går den att räkna efter? Är det någons smak? Vill den ha dina pengar?',
    { ...ruta('Tre meningar om en app', 'A. Appen Läxugglan kostar bara 49 kronor. Ladda ner den nu!', 'B. 300 elever använde appen Läxugglan i maj.', 'C. Appen Läxugglan har de finaste färgerna.'), instr:'Skriv bokstäverna i rätt ordning.' }),
  gava: V('Ett företag ger Leo en mössa. Leo ska visa mössan på sitt konto i utbyte. Leo får inga pengar. Behöver Leo berätta att det är reklam?', 'Ja, för mössan fungerar som betalning',
    [['Nej, för det är bara reklam om man får pengar', 'Vad har företaget gett Leo? Vad får företaget tillbaka?'],
     ['Nej, för Leo bestämmer själv över sitt konto', 'De som tittar behöver veta en sak om mössan. Vad?']],
    ['Vad får Leo, och vad får företaget?', 'Tänk på att man kan betala med annat än pengar.'],
    'Leo får en sak i utbyte mot att visa upp den. Då är det reklam, och de som tittar ska få veta det.'),

  /* Vidare */
  santForst: V('Rad 1 och 2 stämmer. Varför har företaget troligen börjat sin text med dem?', 'Så att vi ska lita på resten också',
    [['Så att vi ska köpa ett myggnät i stället', 'Vad säger rad 4 om myggnät? Vad vill företaget sälja?'],
     ['Så att vi ska bli rädda för alla insekter', 'Nämns andra insekter? Hur känns en text som börjar med sådant som stämmer?']],
    ['Hur känns det att läsa något som du vet är sant?', 'Läs rad 1, 2 och 3 i ett svep. Vad händer på vägen?'],
    'Sanna uppgifter gör att texten känns pålitlig. Men rad 3 blir inte sann av att rad 1 och 2 är det.', MYGG),
  forkladd: T('En rad om armbandet låter som fakta, men texten visar inte att det stämmer. Vilken? Skriv radens nummer.', '3', ['rad 3','tre','3:an','nummer 3'],
    ['Vilka rader handlar om armbandet?', 'Ta bort raden som tycker och raden som säger åt dig att beställa. Vad är kvar om armbandet?'],
    'Rad 3 låter som fakta, med en siffra och allt. Men det är företaget som påstår det, och företaget vill sälja.',
    'Handlar din rad om armbandet? Och låter den som något man kan slå upp?', { ...MYGG, instr:'Skriv en siffra.' }),
  provaTon: V('Hur kan du bäst ta reda på om rad 3 stämmer?', 'Leta efter ett test som någon annan har gjort',
    [['Läsa vad företaget skriver om sina egna test', 'Vad tjänar företaget på? Vem mer kan ha provat?'],
     ['Se efter om armbandet har sålt slut i butiken', 'Kan något säljas mycket utan att fungera? Vad vill du veta om tonen?']],
    ['Vem har ingenting att vinna på svaret?', 'Vem är oberoende av företaget?'],
    'Någon som inte säljer armbandet kan testa det utan att vilja ha ett visst svar. Då är resultatet mer att lita på.', MYGG),
  sortRad3: V('Tre elever pratar om rad 3. Vem har rätt?', 'Elias: Det är ett faktapåstående, men vi vet inte om det är sant.',
    [['Hiba: Det är en åsikt, eftersom vi inte vet om det är sant.', 'Går det att undersöka om tonen fungerar? Vad är då skillnaden mot en åsikt?'],
     ['Omar: Det är sant, eftersom sidan heter Myggfakta och har siffror med.', 'Vem har valt namnet på sidan? Räcker ett namn som bevis?']],
    ['Är frågan om det går att kontrollera, eller om det stämmer?', 'Svara på två frågor: Kan man testa det? Har någon gjort det här?'],
    'Man kan testa om armbandet håller myggor borta. Därför är det ett faktapåstående. Om det är sant får ett test visa.', MYGG),
  arligare: V('Vilken ändring skulle göra sidan ärligare?', 'Skriva ordet Reklam ovanför rubriken',
    [['Ta bort raden om vem som gör sidan', 'Vet läsaren mer eller mindre då? Vad behöver läsaren veta från början?'],
     ['Lägga till fler rader om hur myggor lever', 'Ser sidan mer eller mindre ut som en faktasida då?']],
    ['Vad får läsaren veta först när sidan är slut?', 'Tänk på vad du själv hade velat veta innan du började läsa.'],
    'Sidan ser ut som en faktasida men vill sälja. Med märkningen överst förstår läsaren det direkt.', MYGG),
  utanFett: V('I en reklam för saft står det: ”Rubinsaft – helt utan fett!” Nästan all saft är utan fett. Vad gör reklamen?', 'Använder fakta så att saften ska verka speciell',
    [['Ljuger om vad saften innehåller', 'Stämmer det att saften är utan fett? Vad får du inte veta?'],
     ['Berättar vad någon tycker om saftens smak', 'Handlar orden om smak? Går det att kontrollera om saften har fett?']],
    ['Stämmer påståendet?', 'Tänk på de andra safterna i butiken. Vad kunde det stå på dem?'],
    'Påståendet stämmer, men det gäller nästan all saft. Fakta kan alltså väljas ut för att sälja.'),
  sammaMening: V('”Handboll är stans roligaste sport.” Meningen sägs av en spelare i en intervju. Den står också på klubbens affisch: ”Bli medlem!” Vad är olika?', 'Bara affischen vill få någon att gå med',
    [['Bara affischen handlar om en åsikt', 'Vad betyder roligaste? Blir det något annat när spelaren säger det?'],
     ['Bara spelaren säger något som är sant', 'Går det att avgöra vad som är roligast? Vad vill var och en?']],
    ['Vad vill spelaren, och vad vill klubben?', 'Orden är desamma. Titta på var de står och vad som står bredvid.'],
    'Meningen är en åsikt på båda ställena. Men på affischen används åsikten för att locka medlemmar. Syftet är olika.'),
  taltet: V('Tre personer skriver om tältet Kupol. Vilken text är troligen inte reklam?', 'Ali: Jag köpte det själv. Det går fort att sätta upp, men dörren läcker.',
    [['Maja: Jag fick tältet av butiken. Allt är perfekt, och länken finns här nere.', 'Vad har Maja fått? Vart leder länken?'],
     ['Leo: Vilket tält! Använd min kod i kassan före söndag, så blir det billigare.', 'Var kommer koden ifrån? Vad vill Leo att du ska göra?']],
    ['Vem har något att vinna på att du köper tältet?', 'Leta efter gåvor, koder och länkar. Titta också efter något som är mindre bra.'],
    'Ali har betalat själv, berättar om något dåligt och har ingen länk eller kod. Helt säker kan man inte vara, men det tyder på en egen åsikt.'),
  tillArbete: T('Du skriver ett arbete om myggor. Vilka två rader kan du ha nytta av, om du först kontrollerar dem? Skriv deras nummer.', '1 och 2', tva(1, 2),
    ['Vilka rader handlar om hur myggor lever?', 'Stryk varje rad som handlar om ett armband.'],
    'Rad 1 och 2 handlar om myggor och inte om armbandet. Eftersom ett företag har skrivit sidan kontrollerar du dem i en källa till.',
    'Säger båda dina rader något om hur myggor lever? Eller handlar någon av dem om armbandet?', { ...MYGG, instr:'Skriv två siffror, till exempel 3 och 4.' })
};

omrade({
  arskurs: 6, amne: 'svenska', omrade: 'informationssokning-och-kallkritik', namn: 'Informationssökning och källkritik',
  vadKanDu: [
    { del:'svenska-ak6-jamfora-kallor', spar:1, uppgift:J.stoder },
    { del:'svenska-ak6-fakta-asikt-reklam', spar:1, uppgift:F.hittaAsikt },
    { del:'svenska-ak6-fakta-asikt-reklam', spar:1, uppgift:F.spindel },
    { del:'svenska-ak6-jamfora-kallor', spar:2, uppgift:J.bagge },
    { del:'svenska-ak6-fakta-asikt-reklam', spar:2, uppgift:F.tindraVill },
    { del:'svenska-ak6-jamfora-kallor', spar:2, uppgift:J.publik },
    { del:'svenska-ak6-jamfora-kallor', spar:3, uppgift:J.bynyttFel },
    { del:'svenska-ak6-fakta-asikt-reklam', spar:3, uppgift:F.sortRad3 }
  ],
  delar: {
    'svenska-ak6-jamfora-kallor': {
      titel: 'När källorna säger olika',
      forklaring: [
        'Ibland ger källor olika svar. De kan till och med [[säga emot]] varandra. Då [[jämför|jämföra]] du dem. Fråga: Vem står bakom? Hur vet de det? Har de sett eller mätt själva, eller bara hört det?',
        'Fråga också om andra [[oberoende]] källor säger samma sak. Om en sida har hämtat allt från en bok räknas sidan och boken som en källa, inte två.',
        'Källor kan säga olika utan att någon har fel. De kan ha mätt på olika sätt, vid olika tid eller skrivit om olika saker.',
        'Sist skriver du en [[slutsats]]. Berätta vad du kan säga säkert och vad du inte vet.'
      ],
      exempel: { titel: 'Exempel: Hur djup är Lilltjärnen?', steg: [
        'Skylten vid tjärnen säger 9 meter. Fiskeklubben säger 8 meter.',
        'Hur vet de det? Båda har mätt med lina på samma plats. Skyltens mått är från i våras. Klubben mätte i augusti.',
        'Kan båda ha rätt? Ja, sommaren var torr och vattnet hade sjunkit.',
        'Min slutsats: Tjärnen är 8–9 meter djup där de mätte. Djupet beror på hur mycket det har regnat.'
      ] },
      ord: {
        'jämföra': 'Titta på vad som är lika och vad som skiljer.',
        'säga emot': 'Säga något som inte kan stämma samtidigt som det andra.',
        'oberoende': 'Källor som inte har hämtat uppgiften från varandra.',
        'slutsats': 'Det du kommer fram till när du har läst och jämfört.'
      },
      antal: 8,
      spar: {
        1: [J.settDjuret, J.gissning, J.stoder, J.svagast, J.oberoende, J.ordningen, J.biotid, J.langdhopp, J.sagerEmot],
        2: [J.bagge, J.hamtat, J.felLast, J.bada, J.allaVet, J.tidslinje, J.publik, J.emot, J.slutsatsBasket],
        3: [J.jamforbara, J.bynyttFel, J.rattaRubrik, J.sakert, J.honor, J.nyRubrik, J.recept, J.flygplan, J.motivera]
      },
      skriv: {
        uppgift: 'Hur fort flyger pilgrimsfalken? Tre källor säger olika. Jämför dem och skriv vad du kommer fram till. Skriv 6–10 meningar.\n\nKälla A: Fågelmuseet\n”När pilgrimsfalken störtdyker efter ett byte kan den komma upp i över 300 kilometer i timmen.”\n\nKälla B: Boken Rovfåglar, av fågelforskaren Ines Lind\n”När pilgrimsfalken flyger rakt fram håller den oftast under 100 kilometer i timmen.”\n\nKälla C: En sida utan namn\n”Pilgrimsfalken flyger ALLTID i 500 kilometer i timmen!!”',
        checklista: ['Jag har skrivit vad källa A och B säger och vilka som står bakom dem.','Jag har förklarat varför A och B kan säga olika.','Jag har skrivit vilken källa jag litar minst på och varför.','Jag har skrivit 6–10 meningar, och en av dem är min slutsats.'],
        exempel: 'Fågelmuseet skriver att falken … Boken Rovfåglar säger i stället att …',
        modell: {
          1: 'Fågelmuseet skriver att pilgrimsfalken kan flyga i över 300 kilometer i timmen. Ines Lind skriver i boken Rovfåglar att den oftast flyger i under 100. Båda kan ha rätt. Museet skriver om när falken dyker. Boken skriver om när den flyger rakt fram. Jag litar minst på källa C, för den har inget namn. Min slutsats är att falken är snabbast när den dyker.',
          2: 'Källorna ger tre olika svar på hur fort pilgrimsfalken flyger. Fågelmuseet säger över 300 kilometer i timmen. Fågelforskaren Ines Lind skriver i sin bok att farten oftast är under 100. Först trodde jag att en av dem hade fel. Men museet menar när falken störtdyker, och boken menar när den flyger rakt fram. Därför säger de inte emot varandra. Källa C litar jag minst på, för där står inget namn och ingen förklaring. Min slutsats är att farten beror på hur falken flyger.',
          3: 'Tre källor, tre svar: över 300, under 100 och alltid 500 kilometer i timmen. Vem har rätt? Fågelmuseet menar farten i en störtdykning, och då kan det gå fortare än 300. I boken Rovfåglar menar forskaren Ines Lind vanlig flykt rakt fram, och där stannar farten för det mesta under 100. De skriver alltså om två olika saker, och därför kan båda stämma. Källa C är jag mest tveksam till. Den har ingen avsändare, och ordet alltid går emot båda de andra källorna. Min slutsats är att pilgrimsfalken är mycket snabb när den dyker men flyger betydligt långsammare till vardags. Jag vet fortfarande inte hur någon har mätt farten, så det skulle jag vilja fråga museet om.'
        }
      }
    },
    'svenska-ak6-fakta-asikt-reklam': {
      titel: 'Fakta, åsikt eller reklam?',
      forklaring: [
        '[[Fakta]] går att [[kontrollera]]. En [[åsikt]] är vad någon tycker. [[Reklam]] vill få dig att köpa eller välja något.',
        'Ett [[faktapåstående]] kan vara fel. Det blir inte en åsikt för det, för du kan fortfarande ta reda på hur det är.',
        'Många texter blandar. Pröva en mening i taget. Fråga sedan vad hela texten vill, alltså vilket [[syfte]] den har. Fakta kan också användas för att sälja.',
        'Reklam ska märkas så att du förstår det direkt, till exempel med ordet Reklam eller Annons. Ibland är märkningen otydlig eller saknas. Leta därför efter rabattkoder, länkar till en butik och gåvor från företag.'
      ],
      exempel: { titel: 'Exempel: En text om en brödrost', steg: [
        '”En brödrost behöver ström.” Det kan jag kontrollera. Det är fakta.',
        '”Rostat bröd är godare än mjukt bröd.” Det är någons smak. Det är en åsikt.',
        '”Skynda dig att köpa brödrosten Knaper!” Någon vill sälja. Det är reklam.',
        'Vad vill hela texten? Den slutar med en uppmaning att köpa, så syftet är att sälja.'
      ] },
      ord: {
        'fakta': 'Uppgifter som går att kontrollera och som stämmer.',
        'kontrollera': 'Ta reda på om något stämmer.',
        'åsikt': 'Vad någon tycker.',
        'reklam': 'Text, bild eller film som vill få dig att köpa eller välja något.',
        'faktapåstående': 'Något som sägs som fakta. Det går att kontrollera, och det kan visa sig vara fel.',
        'syfte': 'Varför något är skrivet.'
      },
      antal: 8,
      spar: {
        1: [F.hittaAsikt, F.hittaReklam, F.kollaPlanta, F.helaTexten, F.asiktsord, F.faktaVolley, F.spindel, F.annons, F.lappen],
        2: [F.tindraVill, F.regelbok, F.otydlig, F.vunnit, F.koppling, F.annonsOrd, F.pannkaka, F.sortera, F.gava],
        3: [F.santForst, F.forkladd, F.provaTon, F.sortRad3, F.arligare, F.utanFett, F.sammaMening, F.taltet, F.tillArbete]
      },
      skriv: {
        uppgift: 'Läs texten om dammsugaren. Den blandar fakta, åsikt och reklam. Förklara för en kompis vad texten egentligen vill. Ge exempel på ett faktapåstående och en åsikt. Skriv 6–10 meningar.\n\nDammsugaren som kom med häst\n\nI början av 1900-talet byggde engelsmannen Hubert Cecil Booth en stor dammsugare. Hästar drog den till kunderna. Den stod kvar ute på gatan, och långa slangar gick in genom fönstren. I dag är dammsugare mycket finare att se på. Vår modell Susen är tystare än alla andra dammsugare i världen. Beställ den före söndag, så får du fem påsar på köpet!\n\nButiken Hemma hos Lo',
        checklista: ['Jag har skrivit ett faktapåstående från texten och hur det går att kontrollera.','Jag har skrivit en åsikt från texten och vilket ord som visar det.','Jag har förklarat vad hela texten vill och hur jag ser det.','Jag har skrivit 6–10 meningar.'],
        exempel: 'Texten börjar med fakta om … Det kan man kontrollera genom att …',
        modell: {
          1: 'Texten handlar om dammsugare. Det står att hästar drog en dammsugare till kunderna. Det är ett faktapåstående. Jag kan kontrollera det i en bok om uppfinningar. Det står också att dammsugare är finare i dag. Ordet finare visar att det är en åsikt. Texten vill sälja, för på slutet står det ”beställ”.',
          2: 'Texten låter först som en berättelse om en uppfinning. Där står att Booths dammsugare stod på gatan och hade långa slangar. Det är ett faktapåstående som man kan slå upp på ett tekniskt museums webbsida. Sedan kommer en åsikt: att dammsugare är finare att se på i dag. Ordet finare avslöjar det, för alla tycker inte likadant. Till sist vill butiken att man ska beställa Susen före söndag. Därför är hela texten reklam, även om den börjar med fakta.',
          3: 'Den som bara läser början kan tro att det här är en faktatext. Uppgiften om hästarna går att kontrollera i en bok om uppfinningar. Men avsändaren är en butik, och texten slutar med ordet ”beställ”. Då förstår jag att syftet är att sälja dammsugaren Susen. Butiken tycker också att dammsugare är finare att se på i dag. Ordet finare visar att det är en åsikt. Mest intressant är meningen om att Susen är tystare än alla andra. Den låter som fakta, men butiken visar inget test. Det är alltså ett faktapåstående som kan vara fel. Jag tror att den sanna historien i början är till för att jag ska lita på resten.'
        }
      }
    }
  }
});

})();
/* === SLUT: informationssokning-och-kallkritik === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (eget område, finns inte i Lektionsguiden) === */
/* Svenska åk 6. Ordboksuppslagen är egna och förenklade. Böjning och betydelse är kontrollerade i SAOL och SO (svenska.se).
   Danska ord: Den Danske Ordbog (ordnet.dk). Norska ord: ordbøkene.no. Isländska och finska ord: Wiktionary.
   Språk och dialekter: norden.org, isof.se, språklagen (2009:600) och Finlands grundlag 17 §. December 2026. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, ord, [andra godkända svar], ledtrådar, lösning, felförklaring, tillägg): eleven skriver ett ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* N(fråga, nummer, [[felnummer, förklaring], …], ledtrådar, lösning, tillägg): eleven skriver ett nummer */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv numret.', prompt, answer, wrongs, hints, solution, ...mer });
const RAD = { instr:'Välj rätt ordning.' };

/* ---------- Del 1: Slå upp och stava rätt ---------- */
const KRONA = FIG.lastext('krona', ['Substantiv: kronan, kronor', '(1) smycke som en kung eller drottning har på huvudet', '(2) översta delen av ett träd', '(3) svensk peng']);
const KOMPASS = FIG.lastext('kompass', ['Substantiv: kompassen, kompasser', 'Ett instrument som visar väderstreck.']);
const MUSEUM = FIG.lastext('museum', ['Substantiv: museet, museer', 'En plats där man visar en samling föremål.']);
const FIL = FIG.lastext('Fyra uppslag för ”fil”', ['(1) fil, filen, filer: ett körfält på en väg', '(2) fil, filen, filar: ett verktyg som gör ytor släta', '(3) fil, filen: syrad mjölk', '(4) fil, filen, filer: sparad text eller bild i en dator']);
const KNYTA = FIG.lastext('knyta', ['Verb: knyter, knöt, knutit', 'Göra en knut.']);
const KAK = FIG.lastext('käk', ['Substantiv: käket', 'Vardagligt: mat.']);
const SPRINGA = FIG.lastext('Två uppslag för ”springa”', ['springa, substantiv: springan, springor', 'En lång och smal öppning.', 'springa, verb: springer, sprang, sprungit', 'Röra sig framåt med snabba steg.']);
const HAMMARE = FIG.lastext('Saras uppslag', ['hammare', 'Substantiv: ett hammare, hammaren, flera hammare', 'Ett verktyg som man slår in spikar med.']);

const A1 = [
  V('Vilken rad står i bokstavsordning?', 'björn – hare – räv – uggla',
    [['björn – räv – hare – uggla','Titta på r och h. Vilken av dem kommer först i alfabetet?'],['hare – björn – uggla – räv','Titta på h och b. Vilken av dem kommer först i alfabetet?']],
    ['Vilken bokstav börjar varje ord på?','Säg alfabetet tyst för dig själv. Stanna vid varje begynnelsebokstav.'],
    'Ordningen är b, h, r, u. Så står orden också i en ordbok.', RAD),
  T('Vilket av orden kommer sist i en ordbok?\n\nåska\nzebra\nörn\näpple', 'örn', [],
    ['Vilka tre bokstäver står sist i det svenska alfabetet?','Säg slutet av alfabetet från x och framåt. Vilken bokstav säger du sist?'],
    'Alfabetet slutar med z, å, ä, ö. Därför kommer örn sist.',
    'Inte riktigt. Vilket av orden börjar på den allra sista bokstaven i alfabetet?'),
  T('”Fågeln flög över taket.”\n\nVilket uppslagsord ska du leta efter för att hitta ”flög”?', 'flyga', ['att flyga'],
    ['Vad gör fågeln? Vad heter det verbet efter ”att”?','Fyll i: Fågeln kan ___.'],
    'Verb står i grundform i ordboken: att flyga. Där står också att det heter flög.',
    'Ett verb slår man upp i grundform. Vilken form passar efter ”att”?'),
  T('”Två möss kilade över golvet.”\n\nVilket uppslagsord ska du leta efter för att hitta ”möss”?', 'mus', ['en mus'],
    ['Hur många djur handlar meningen om? Vad heter det om det bara är ett?','Fyll i: Där kilade en ___.'],
    'Substantiv står i ental i ordboken. En mus blir flera möss.',
    'Ett substantiv slår man upp i ental. Vad heter ett enda sådant djur?'),
  N('”Eken har en bred krona.”\n\nVilken betydelse har ordet här?', 2,
    [[1,'Den betydelsen handlar om något man har på huvudet. Vad är en ek?'],[3,'Den betydelsen handlar om pengar. Vad är en ek?']],
    ['Vad är en ek för något?','Byt ut ”krona” mot varje förklaring. Vilken mening blir rimlig?'],
    'En ek är ett träd. Då är kronan den översta delen, med grenar och blad.', { figure:KRONA }),
  V('Elias undrar om det heter ”en” eller ”ett” kompass. Vad visar uppslaget?', 'En, för det står ”kompassen”.',
    [['Ett, för det är ett instrument.','Ordet ”ett” hör till ”instrument”. Vilken form av ”kompass” finns i uppslaget?'],['En, för det står ”substantiv”.','Både en-ord och ett-ord är substantiv. Vilken form av ”kompass” visar skillnaden?']],
    ['Jämför: stolen och bordet. Vilket är ett en-ord?','Titta på hur ordet slutar i bestämd form, alltså när man talar om en viss sak.'],
    'En-ord slutar ofta på -n i bestämd form: stolen, kompassen. Ett-ord slutar på -t: bordet.', { figure:KOMPASS }),
  V('Hiba skrev: ”Jag åt en glas med två kulor.” Datorn markerade inget fel. Varför?', 'Glas är också ett riktigt ord.',
    [['Glas och glass betyder samma sak.','Vad dricker man ur, och vad äter man? Är det samma sak?'],['Datorn kan inga korta ord.','Vad är det datorn letar efter när den kontrollerar stavning?']],
    ['Vad skulle Hiba ha skrivit?','Finns ordet ”glas” i en ordbok?'],
    'Hiba menade glass. Glas är rätt stavat men betyder något annat. Därför måste man läsa själv också.'),
  V('Omar ska slå upp ett djur med horn. Det låter som ”jort”, men finns inte under jo. Var ska Omar leta?', 'Under hj',
    [['Under gj','Så börjar ”gjorde”. Vilken annan stum bokstav kan stå före j?'],['Under lj','Så börjar ”ljus”. Vilken annan stum bokstav kan stå före j?']],
    ['Vilka bokstäver kan stå tysta före j?','Hur stavas ”hjul”? Djurets namn börjar likadant.'],
    'Djuret stavas hjort. H hörs inte. Pröva flera sätt att börja ordet när du inte hittar det.'),
  T('Vilket ord ska stå i luckan? Ta hjälp av uppslaget.\n\n”På lovet besökte vi två ___.”', 'museer', [],
    ['Handlar luckan om en sak eller flera?','Uppslaget visar två former efter ordklassen. Vilken används om flera?'],
    'Uppslaget visar böjningen: ett museum, museet, flera museer.',
    'Titta på formerna efter ordet ”Substantiv”. Vilken form passar efter ”två”?', { figure:MUSEUM })
];

const A2 = [
  V('Vilken rad står i bokstavsordning?', 'skal – sked – skog – skåp',
    [['skal – sked – skåp – skog','Var i alfabetet står å? Är det före eller efter o?'],['sked – skal – skog – skåp','De två första orden skiljer sig i den tredje bokstaven. Vilken av dem kommer först?']],
    ['Alla ord börjar på sk. Vilken bokstav ska du då jämföra?','Skriv ner den tredje bokstaven i varje ord. Ordna sedan bokstäverna.'],
    'Den tredje bokstaven avgör: a, e, o, å. Å kommer efter z i det svenska alfabetet.', RAD),
  N('Orden står i bokstavsordning. ”Bryta” ska in i listan. Efter vilket nummer?\n\n1. broms\n2. brunn\n3. bräda\n4. bröd', 2,
    [[1,'Kommer y direkt efter o, eller finns det ord emellan i listan?'],[3,'Vilken bokstav kommer först i alfabetet, y eller ä?'],[4,'Vilken bokstav kommer först i alfabetet, y eller ö?']],
    ['Alla ord börjar på br. Vilken bokstav ska du jämföra?','Den tredje bokstaven i ”bryta” är y. Mellan vilka bokstäver i listan ska y stå?'],
    'De tredje bokstäverna är o, u, ä och ö. Y kommer efter u men före ä. Därför ska bryta stå efter brunn.'),
  T('”Grannen bjöd på saft.”\n\nVilket uppslagsord ska du leta efter för att hitta ”bjöd”?', 'bjuda', ['att bjuda'],
    ['Vad är det för ordklass, och vilken form står i ordboken?','Fyll i: Grannen tycker om att ___ på saft.'],
    'Bjöd är dåtid av bjuda. Verb står i grundform i ordboken.',
    'Meningen berättar om något som har hänt. Vilken form passar efter ”att”?'),
  N('”Snickaren köpte två filar.”\n\nVilket uppslag hör ihop med meningen?', 2,
    [[1,'Titta på hur ordet böjs där. Heter det ”filar” när körbanorna är flera?'],[3,'Kan man köpa två sådana? Vilka former visar uppslaget?'],[4,'Titta på hur ordet böjs där. Heter det ”filar” i datorn?']],
    ['Vilken form har ordet i meningen?','Leta efter samma form i uppslagen. Passar betydelsen till en snickare?'],
    'Formen ”filar” finns bara i ett uppslag, det om verktyget. Böjningen kan alltså visa vilken betydelse som gäller.', { figure:FIL }),
  T('Vilken form ska stå i luckan? Ta hjälp av uppslaget.\n\n”Har du ___ skorna?”', 'knutit', [],
    ['Vilket litet hjälpord står i början av meningen?','Jämför med ”Har du skrivit?” och ”Har du ätit?”. Vilken form i uppslaget liknar dem?'],
    'Efter ”har” kommer formen knutit. I uppslaget står formerna i ordningen nutid, dåtid och formen efter ”har”.',
    'Pröva formerna i uppslaget en i taget efter ”har du”. Vilken låter rätt?', { figure:KNYTA }),
  V('Stavningskontrollen letar bara efter ord som inte finns. Vilken mening har ett fel som den missar?', 'Tavlan hänger på vägen i hallen.',
    [['Vi plockade blåbär i skågen.','Finns ordet ”skågen”? Vad gör datorn då?'],['Katten sov hela dagen i soffan.','Leta efter ett fel i meningen. Finns det något?']],
    ['I vilken mening är alla ord riktiga ord, men ett av dem är fel?','Se varje mening framför dig. Vad ser konstigt ut?'],
    'Det ska vara väggen. Vägen är ett riktigt ord, så datorn reagerar inte.'),
  V('Amira vill slå upp ett yrke som låter som ”sjurnalist”. Det finns inte under sj. Vad är ett bra nästa steg?', 'Leta på fler ställen, som ch, g och j',
    [['Skriva sj ändå, för det är så det låter','Räcker det att lyssna? Hur många sätt kan sj-ljudet skrivas på?'],['Byta yrke i texten, för ordet finns inte','Kan ordet finnas fast det står någon annanstans?']],
    ['Kan samma ljud skrivas på flera sätt?','Tänk på choklad och giraff. Hur börjar de?'],
    'Ordet stavas journalist. Sj-ljudet kan skrivas på många sätt. Pröva ett i taget tills du hittar rätt.'),
  T('Ordet låter som ”jungel” och betyder tät skog i varma länder.\n\nHur stavas det?', 'djungel', ['en djungel'],
    ['Kan det finnas en bokstav först som inte hörs?','Hur stavas ”djur” och ”djup”?'],
    'Ordet stavas djungel. D hörs inte, precis som i djur och djup.',
    'Det saknas kanske en stum bokstav, eller så är det en annan. Hur börjar ordet ”djur”?', { instr:'Skriv ordet rätt.' }),
  V('Läs uppslaget. Var passar ordet ”käk” bäst?', 'I ett sms till en kompis',
    [['I ett brev till kommunen','Vad betyder ”vardagligt”? Hur brukar man skriva till en kommun?'],['I en faktatext om mat','Vad betyder ”vardagligt”? Vilka ord brukar en faktatext ha?']],
    ['Vilket ord i uppslaget berättar hur ordet används?','Vardagligt betyder att man säger så i avslappnat tal. Var skriver man ungefär som man talar?'],
    'Ordboken visar att ordet är vardagligt. I ett brev till kommunen eller en faktatext skriver man hellre mat.', { figure:KAK })
];

const A3 = [
  V('”Löparna värmde upp på banan.”\n\nVilket uppslagsord hör ihop med meningen?', 'bana',
    [['banan','Det är en frukt. Står löparna på en sådan?'],['banor','Det är flera. Vilken form står i ordboken?']],
    ['Vad står löparna på?','Fyll i: Löparna sprang på en ___.'],
    'Banan är här bestämd form av bana: en bana, banan. Det ser ut som frukten, men meningen visar vad som menas.'),
  T('”Hiba har satt en lapp på dörren.”\n\nVilket uppslagsord ska du leta efter för att hitta ”satt”?', 'sätta', ['att sätta'],
    ['Finns det två verb som kan bli ”satt”?','Fyll i: Hiba ska ___ en lapp på dörren.'],
    'Hiba sätter upp lappen, alltså sätta. I ”Hiba satt på stolen” hade det varit sitta.',
    'Vad gör Hiba med lappen? Vilket verb passar efter ”Hiba ska”?'),
  V('Vilken rad står i bokstavsordning?', 'tal – tala – tall – tallrik',
    [['tal – tall – tala – tallrik','Jämför den fjärde bokstaven i ”tall” och ”tala”. Vilken kommer först i alfabetet?'],['tala – tal – tall – tallrik','Det ena ordet är slut efter tre bokstäver. Ska det stå före eller efter det längre?']],
    ['Vad gör man när ett ord är början på ett annat?','Jämför bokstav för bokstav. Ett ord som tar slut kommer före ett som fortsätter.'],
    'Det kortaste ordet kommer först när resten är lika. Sedan avgör den fjärde bokstaven: a före l.', RAD),
  V('”Musen kröp in genom en springa i väggen.”\n\nHur ser du vilket uppslag som passar?', 'Ordet ”en” visar att det är ett substantiv.',
    [['Ordet ”musen” visar att någon springer fort.','Vad är det musen gör i meningen? Vilket ord är verbet?'],['Ordet ”kröp” visar att springa är ett verb.','”Kröp” är ett verb. Men vad är ”springa” i samma mening?']],
    ['Vilken ordklass har ordet i meningen?','Vad brukar komma efter ”en” eller ”ett”?'],
    'Efter ”en” kommer ett substantiv. Här är springa alltså en smal öppning.', { figure:SPRINGA }),
  V('Sara har skrivit ett eget uppslag. Ett ord behöver ändras. Vilket?', '”ett” före ”hammare”',
    [['”flera” före ”hammare”','Pröva att säga ”flera hammare”. Fungerar det?'],['”verktyg” i förklaringen','Vad använder man en hammare till? Passar ordet?']],
    ['Pröva varje form högt för dig själv. Vilken låter konstig?','Jämför med bestämd form i uppslaget. Slutar den på -n eller -t?'],
    'Det heter en hammare. Formen hammaren slutar på -n, och det visar att det är ett en-ord.', { figure:HAMMARE }),
  T('En stavningskontroll markerar bara ord som inte finns. Vilket ord markerar den här?\n\n”Vi badade fast det var kalt. Vatnet låg stila hela dagen.”', 'vatnet', ['vattnet'],
    ['Tre ord är felskrivna. Vilka av dem betyder något annat?','Ett kalt träd har inga löv. Att stila är att visa upp sig. Vilket ord är kvar?'],
    'Kalt och stila är riktiga ord med andra betydelser. Bara vatnet saknas i ordboken. Det ska stå kallt, vattnet och stilla.',
    'Fundera på om ordet kan betyda något annat. Då markeras det inte. Vilket felskrivet ord betyder ingenting?', { instr:'Skriv ordet som det står i texten.' }),
  T('Vilket verb betyder att kasta och fånga flera bollar i luften, om och om igen? En del säger det med sj-ljud i början.', 'jonglera', ['att jonglera'],
    ['Hur kan sj-ljudet skrivas i ord som har kommit från franskan?','Ordet börjar på samma bokstav som journalist.'],
    'Ordet stavas jonglera. I en del lånord skrivs sj-ljudet med j, som i journalist och jour.',
    'Rätt ord kan ha fel stavning. Pröva andra sätt att skriva det första ljudet. Hur börjar ”journalist”?', { instr:'Skriv ordet rätt.' }),
  V('Vilken förklaring av ”termos” passar bäst i en ordbok?', 'Kärl som håller drycker varma eller kalla',
    [['Kärl av plast eller metall som man kan bära med sig','Stämmer det också på en hink? Vad är speciellt med en termos?'],['Bra sak att ha med på utflykter','Är det fakta eller en åsikt? Får du veta vad saken är?']],
    ['Vad måste läsaren få veta för att förstå just det ordet?','Pröva om förklaringen passar på andra saker också. Då är den för vid.'],
    'En bra förklaring säger vad saken är och vad som skiljer den från andra saker. Den tycker ingenting.'),
  V('Noah hittar inte ordet ”skolgårdsfest” i ordlistan. Vad är klokast att göra?', 'Slå upp ”skolgård” och ”fest” var för sig',
    [['Skriva ”skolgårds fest” med mellanrum','Är det en fest eller två olika saker? Hur skriver man ”födelsedagsfest”?'],['Välja ett annat ord, för det är felaktigt','Kan ett ord vara riktigt fast det inte står i ordlistan?']],
    ['Hur är ordet byggt?','Kan alla sammansatta ord få plats i en ordlista?'],
    'Man kan bygga hur många sammansatta ord som helst. Alla får inte plats. Kontrollera delarna. Skriv sedan ihop dem med s emellan: skolgårdsfest.')
];

/* ---------- Del 2: Språk i Sverige och Norden ---------- */
const ORD4 = FIG.lastext('Samma ord på fyra språk', ['svenska: bok, häst, fisk', 'danska: bog, hest, fisk', 'isländska: bók, hestur, fiskur', 'finska: kirja, hevonen, kala']);
const NORSKA = FIG.lastext('Samma mening på två sätt', ['Bokmål: Jeg er ikke hjemme.', 'Nynorska: Eg er ikkje heime.', 'Svenska: Jag är inte hemma.']);
const ABC = FIG.lastext('Tre hemliga språk', ['Språk A: bog, hest, fisk', 'Språk B: kirja, hevonen, kala', 'Språk C: bók, hestur, fiskur']);
const HVA = FIG.lastext('Ordet ”vad” i två grannländer', ['Danska: hvad', 'Norska, bokmål: hva', 'Norska, nynorska: kva']);

const B1 = [
  V('Vilket av språken är nära släkt med svenska?', 'danska',
    [['finska','Finland är ett grannland. Men liknar finska ord som ”kirja” (bok) de svenska?'],['grönländska','Det talas på Grönland. Vilket av språken kan en svensk ofta läsa lite av?']],
    ['Vilket av språken kan du förstå en del av utan att ha lärt dig det?','På ett av språken heter häst ”hest” och fisk ”fisk”. Vilket kan det vara?'],
    'Danska, norska och svenska är nära släkt. Finska och grönländska hör till andra språkfamiljer.'),
  V('Jämför orden i rutan. Vilket språk hör till en annan språkfamilj än de andra?', 'finska',
    [['danska','Jämför ”hest” med ”häst”. Hur lika är de?'],['isländska','Jämför ”bók” med ”bok”. Hur lika är de?']],
    ['På vilket språk ser alla tre orden helt annorlunda ut?','Läs ordet för häst på varje språk. Vilket sticker ut?'],
    'De finska orden liknar inte de svenska. Finska hör till en annan språkfamilj.', { figure:ORD4 }),
  T('En dansk mening: ”Drengen spiser et æble.” (Dreng betyder pojke.)\n\nVad betyder ”æble” på svenska?', 'äpple', ['ett äpple','äpplet'],
    ['”Spiser” betyder äter. Vad kan man äta som liknar ordet ”æble”?','Byt æ mot ä. Läs sedan ordet igen.'],
    'Æble betyder äpple. Meningen är: Pojken äter ett äpple. Den danska bokstaven æ motsvarar ofta vårt ä.',
    'Tänk på något som man äter. Vilket svenskt ord liknar ”æble” om du byter æ mot ä?'),
  V('En dansk klass skriver: ”Kl. 12.00 spiser vi frokost.” Vad äter de?', 'lunch',
    [['frukost','Ordet liknar frukost. Men vilken tid står det i meningen?'],['kvällsmat','Vilken tid står det i meningen? Är det kväll då?']],
    ['Vilken tid äter klassen?','Vad kallar vi maten som man äter mitt på dagen?'],
    'På danska betyder frokost lunch. Det är en falsk vän: ordet liknar ett svenskt ord men betyder något annat.'),
  N('Hur många nationella minoritetsspråk finns det i Sverige?', 5,
    [[1,'Samiska är ett av dem. Vilka fler känner du till?'],[4,'Nästan. Har du med både finska och meänkieli?'],[6,'Nästan. Har du räknat med svenskt teckenspråk? Det nämns för sig i lagen.']],
    ['Vilka känner du till? Räkna på fingrarna.','Två av dem är finska och samiska. Vilka fler kan du komma på?'],
    'De är finska, jiddisch, meänkieli, romani chib och samiska.', { instr:'Skriv svaret som ett tal.' }),
  V('Orden ”vaja” (renhona) och ”jokk” (bäck i fjällen) har svenskan lånat från ett minoritetsspråk. Vilket?', 'samiska',
    [['jiddisch','Jiddisch växte fram i Tyskland. Vilket språk har länge talats i fjällen?'],['romani chib','Från romani chib kommer andra ord, till exempel jycke. Vilket språk har länge talats i fjällen?']],
    ['Var finns det gott om renar och fjällbäckar?','Vilket av språken har talats länge i norra Sverige?'],
    'Båda orden kommer från samiska. När människor möts lånar språken ord av varandra.'),
  T('Ett dialektord från Skåne: ”Förr malde bönderna säd till mjöl i möllan.”\n\nVad är en mölla?', 'kvarn', ['en kvarn','kvarnen','väderkvarn','en väderkvarn','vattenkvarn','en vattenkvarn'],
    ['Vad gör man i möllan enligt meningen?','Vad heter byggnaden där säd blir till mjöl?'],
    'En mölla är en kvarn. Ofta kan du förstå ett dialektord av orden runt omkring.',
    'Läs vad bönderna gjorde där. Vad kallas platsen där säd mals till mjöl?'),
  V('I vilket av länderna är svenska ett av två nationalspråk?', 'Finland',
    [['Norge','I Norge talar man norska, som liknar svenska. I vilket land bor det många som har svenska som modersmål?'],['Danmark','I Danmark talar man danska, som liknar svenska. I vilket land bor det många som har svenska som modersmål?']],
    ['Vilket land var en gång samma rike som Sverige?','Där står en del vägskyltar på två språk. Det andra språket är inte släkt med svenska.'],
    'Finland har två nationalspråk, finska och svenska. Där bor många som har svenska som modersmål.'),
  V('Vad betyder den norska meningen ”Jeg liker å lese”?', 'Jag gillar att läsa.',
    [['Jag lär mig att läsa.','Titta på ”liker”. Vilket engelskt ord liknar det?'],['Jag brukar läsa högt.','Finns det något ord för ”högt” i meningen? Vad kan ”liker” betyda?']],
    ['Vilka ord känner du igen direkt?','”Liker” liknar ett engelskt ord. Vad betyder det?'],
    'Jeg är jag, liker är gillar och å lese är att läsa. Norska och svenska är nära släkt.')
];

const B2 = [
  V('Varför kan en svensk ofta läsa norska men inte finska?', 'Svenska och norska har samma ursprung.',
    [['Norge ligger närmare Sverige än Finland gör.','Båda är grannländer. Är det avståndet som gör att orden liknar varandra?'],['Norska har färre ord och kortare meningar.','Hjälper det om orden ändå är helt främmande? Vad gör att ord liknar varandra?']],
    ['Vad menas med att två språk är släkt?','Tänk på bok: norska ”bok”, finska ”kirja”. Vad kan likheten bero på?'],
    'Svenska och norska kommer från samma äldre språk. Finska hör till en annan språkfamilj.'),
  V('En norsk väderapp skriver: ”Sjøen er rolig i dag.” Vad betyder det?', 'Havet är lugnt i dag.',
    [['Havet är kul i dag.','Skulle en väderapp skriva så? Vad kan ”ro” betyda?'],['Havet är kallt i dag.','Finns det ett ord för kyla i meningen? Vad kan ”ro” betyda?']],
    ['Vad brukar en väderapp berätta om havet?','I ”rolig” finns ordet ”ro”. Vad betyder det att ha ro?'],
    'På norska betyder rolig lugn. Det är en falsk vän, för på svenska betyder ordet kul.'),
  T('En norsk elev skriver: ”Jeg bor i en by med 100 000 innbyggere.”\n\nVad betyder ”by” här?', 'stad', ['en stad','storstad','en storstad','staden','stor stad','en stor stad'],
    ['Hur många bor på platsen? Är det ett litet eller ett stort ställe?','Vad kallar vi en plats med så många människor?'],
    'By betyder stad på norska och danska. En svensk by är mycket mindre.',
    'På svenska är en by liten. Hur många bor på den här platsen? Vad kallar vi en sådan plats?'),
  T('Norska kan skrivas på två sätt: bokmål och nynorska.\n\nVilket nynorskt ord i rutan betyder ”inte”?', 'ikkje', [],
    ['Vilken rad är skriven på nynorska?','Orden står i samma ordning på alla rader. Var i den svenska meningen står ”inte”?'],
    'Ikkje är nynorska och ikke är bokmål. Båda skriftspråken är norska.',
    'Kontrollera att du läser på raden för nynorska. Vilket ord står på samma plats som ”inte”?', { figure:NORSKA }),
  V('Samiska språk talas i flera länder. Vilka?', 'Norge, Sverige, Finland och Ryssland',
    [['Norge, Danmark, Island och Färöarna','Samernas område Sápmi ligger längst i norr på fastlandet. Vilka länder finns där?'],['Sverige, Finland, Estland och Lettland','Två av länderna stämmer. Men når Sápmi så långt söderut?']],
    ['Var ligger Sápmi, området där samer har levt länge?','Tänk dig en karta över den nordligaste delen av Norden. Vilka länder möts där?'],
    'Sápmi sträcker sig över fyra länder. Språkens gränser är alltså inte samma som ländernas.'),
  V('”Pojke” kommer från det finska ordet ”poika”. Vad visar det?', 'Finska och svenska har mötts länge.',
    [['Finska och svenska är nära släkt.','Kan ett språk låna ord av ett språk som det inte är släkt med?'],['Pojke är inte ett svenskt ord.','Används ordet i svenskan i dag? Kan ett lånat ord bli svenskt?']],
    ['Vad behöver hända för att ett ord ska flytta till ett annat språk?','Skilj på två saker: att låna ord och att vara släkt.'],
    'Ord lånas när människor möts. Språken behöver inte vara släkt. Sverige och Finland var länge samma rike.'),
  N('Raderna visar hur dialekter kan skilja sig från standardsvenska. I vilken rad är det uttalet som skiljer?\n\n1. Gotland: ”sork” betyder pojke.\n2. Norrland: ”nalta” betyder lite.\n3. Norra Skåne: ”gås” kan låta som ”gaos”.\n4. Skåne: ”rälig” betyder ful.', 3,
    [[1,'Här används ett helt annat ord. I vilken rad är ordet detsamma, men ljudet ett annat?'],[2,'Här används ett helt annat ord. I vilken rad är ordet detsamma, men ljudet ett annat?'],[4,'Här används ett helt annat ord. I vilken rad är ordet detsamma, men ljudet ett annat?']],
    ['Vad är skillnaden mellan ett eget ord och ett eget uttal?','Leta efter raden där man säger samma ord, men med andra ljud.'],
    'Gås är samma ord, men det långa å-ljudet blir två ljud. De andra raderna visar egna dialektord.'),
  N('Hur många av språken är nationella minoritetsspråk i Sverige?\n\nfinska\ndanska\njiddisch\nisländska\nmeänkieli', 3,
    [[2,'Titta en gång till. Vilket av språken hör ihop med Tornedalen?'],[4,'Ett av dem du räknade talas mest i ett annat nordiskt land. Vilket?'],[5,'Alla språken är lika mycket värda. Men är danska och isländska med bland de fem?']],
    ['Vilka fem språk är nationella minoritetsspråk?','Stryk språken som är huvudspråk i Danmark och på Island.'],
    'Finska, jiddisch och meänkieli är med. De andra två är romani chib och samiska.', { instr:'Skriv svaret som ett tal.' }),
  V('Vad betyder den danska meningen ”Pigen læser en bog om heste”?', 'Flickan läser en bok om hästar.',
    [['Flickan lånar en bok om hästar.','Titta på ”læser”. Byt æ mot ä. Vad blir det?'],['Flickan läser en bok om hösten.','Titta på ”heste”. Vilket djur liknar det?']],
    ['Vilka ord liknar svenska ord?','Jämför ”læser” och ”heste” med orden i svaren.'],
    'Pige betyder flicka. Læser är läser, bog är bok och heste är hästar.')
];

const B3 = [
  V('Nora från Norge och Emil från Danmark ska äta ”frokost” ihop. Nora kommer klockan åtta. Emil kommer klockan tolv. Varför?', 'Ordet betyder olika saker i de två språken.',
    [['Klockan är fyra timmar mer i Danmark än i Norge.','Norge och Danmark är nära varandra. Kan skillnaden vara så stor? Vad betyder ordet för var och en?'],['Emil har försovit sig och missat hela måltiden.','Kan Emil ha kommit i rätt tid för sin måltid? Vad betyder ordet för Emil?']],
    ['Vilken måltid äter man klockan åtta, och vilken klockan tolv?','Vad tänker Nora på när ordet nämns? Vad tänker Emil på?'],
    'På norska (bokmål) är frokost frukost. På danska är det lunch. Falska vänner finns alltså också mellan danska och norska.'),
  T('Jämför svenska och isländska:\n\nhund – hundur\nfisk – fiskur\nhäst – hestur\n\nVad heter troligen ”ost” på isländska?', 'ostur', [],
    ['Vad har de isländska orden gemensamt?','Vad läggs till i slutet av ”hund” och ”fisk”? Gör likadant med ”ost”.'],
    'Många isländska substantiv slutar på -ur. Ost heter ostur. Mönstret hjälper, men det gäller inte alla ord.',
    'Jämför slutet på de isländska orden. Vilka två bokstäver återkommer?'),
  V('Vilka är språken A, B och C?', 'A danska, B finska, C isländska',
    [['A isländska, B finska, C danska','Isländska ord slutar ofta på -ur. I vilken rad ser du det?'],['A danska, B isländska, C finska','Vilket språk är inte släkt med svenska? Vilken rad liknar svenska minst?']],
    ['Orden är bok, häst och fisk. Vilken rad liknar inte svenska alls?','Börja med det språk som sticker ut. Leta sedan efter ändelsen -ur.'],
    'B liknar inte svenska och är finska. C har ändelsen -ur och är isländska. Då är A danska.', { figure:ABC }),
  V('Danska, norska och svenska är så lika att många förstår varandra. Ändå räknas de som tre språk. Vad visar det?', 'Historia och politik avgör, inte bara likhet.',
    [['Språk och land hör ihop, ett språk i varje land.','Hur många språk talas i Sverige? Och i Finland?'],['Språken måste vara mer olika än man tror.','Många förstår varandra. Vad kan då ha avgjort, om det inte var hur orden ser ut?']],
    ['Vad skiljer Danmark, Norge och Sverige åt, förutom orden?','Pröva varje svar mot det du vet om Sverige. Vilket håller?'],
    'Det finns ingen skarp gräns mellan språk och dialekt. Att länderna har egen historia och eget skriftspråk spelar stor roll.'),
  V('På Gotland kan en igelkott kallas ”pinnsvin”. På norska kan djuret också heta ”pinnsvin”. Vad visar det?', 'En dialekt och ett grannspråk kan dela ord.',
    [['Gotländska är egentligen en sorts norska.','Räcker ett enda gemensamt ord för att dra den slutsatsen?'],['Ordet igelkott är fel på Gotland.','Kan det finnas två riktiga ord för samma djur?']],
    ['Hur nära släkt är svenska och norska?','Dra en slutsats som inte är större än exemplet. Det handlar om ett ord.'],
    'Svenska dialekter och norska är släkt. Därför kan de ha ord gemensamt. Ett ord räcker inte för att säga mer.'),
  V('En dansk vän skriver: ”Det er en rolig by.” Vilken översättning är bäst?', 'Det är en lugn stad.',
    [['Det är en lugn by.','Ett av orden är rätt översatt. Vad betyder det andra på danska?'],['Det är en rolig stad.','Ett av orden är rätt översatt. Vad betyder det andra på danska?']],
    ['Meningen har två falska vänner. Vilka?','I ”rolig” finns ”ro”. Och en dansk ”by” kan ha många tusen invånare.'],
    'Rolig betyder lugn, och by betyder stad. Båda ser svenska ut men betyder något annat.'),
  N('En av meningarna stämmer inte. Vilken?\n\n1. Isländska är nära släkt med färöiska.\n2. Grönländska är en dansk dialekt.\n3. Norska har två skriftspråk.\n4. Meänkieli är nära släkt med finska.', 2,
    [[1,'Isländska och färöiska kommer båda från det språk som talades i Norden på vikingatiden. Vilken annan mening kan du pröva?'],[3,'De heter bokmål och nynorska. Vilken annan mening kan du pröva?'],[4,'Båda hör till samma språkfamilj. Vilken annan mening kan du pröva?']],
    ['Vilka språk hör till samma familj?','Ett av språken är släkt med språk i norra Kanada. Vilket kan det vara?'],
    'Grönländska är ett eget språk. Det är släkt med språk i norra Kanada och Alaska, inte med danska.'),
  V('På jiddisch heter hand ”hant” och hus ”hoyz”, om man skriver med våra bokstäver. Vilken slutsats är rimligast?', 'Jiddisch och svenska är släkt med varandra.',
    [['Jiddisch är en svensk dialekt.','Räcker några lika ord för att det ska vara samma språk? Var växte jiddisch fram?'],['Jiddisch och svenska låter precis likadant.','Titta på ”hoyz” och ”hus”. Är de helt lika?']],
    ['Hur lika är orden? Är de lika, eller bara liknande?','Välj en slutsats som inte säger för mycket.'],
    'Språken har många liknande ord, för de är släkt på långt håll. Jiddisch skrivs med hebreiska bokstäver, från höger till vänster.'),
  V('Du ser frågan ”Kva er klokka?” på en skärm. Vilket skriftspråk är det?', 'nynorska',
    [['bokmål','Jämför första ordet i frågan med rutan. Hur skrivs ”vad” på bokmål?'],['danska','Jämför första ordet i frågan med rutan. Hur skrivs ”vad” på danska?']],
    ['Vilket ord i frågan betyder ”vad”?','Jämför de två första bokstäverna med raderna i rutan.'],
    'Kva är nynorska. Frågan betyder: Vad är klockan? Små ord avslöjar ofta vilket språk det är.', { figure:HVA })
];

omrade({
  arskurs:'6', amne:'svenska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'svenska-ak6-sla-upp-stava-ratt', spar:1, uppgift:A1[2] },
    { del:'svenska-ak6-sprak-sverige-norden', spar:1, uppgift:B1[3] },
    { del:'svenska-ak6-sla-upp-stava-ratt', spar:2, uppgift:A2[0] },
    { del:'svenska-ak6-sprak-sverige-norden', spar:2, uppgift:B2[7] },
    { del:'svenska-ak6-sla-upp-stava-ratt', spar:2, uppgift:A2[5] },
    { del:'svenska-ak6-sprak-sverige-norden', spar:3, uppgift:B3[5] },
    { del:'svenska-ak6-sla-upp-stava-ratt', spar:3, uppgift:A3[3] }
  ],
  delar:{
'svenska-ak6-sla-upp-stava-ratt': {
  titel:'Slå upp och stava rätt',
  forklaring:[
    'I en ordbok står orden i bokstavsordning. Är första bokstaven lika jämför du den andra, sedan den tredje. Å, ä och ö kommer sist.',
    'Leta efter [[uppslagsordet|uppslagsord]]. Verb står i [[grundform]]: ”sprang” finns under springa. [[Substantiv]] står i ental: ”böcker” finns under bok.',
    'Ett [[uppslag]] visar hur ordet stavas, hur det [[böjs|böja]] och vad det betyder. Har ordet flera betydelser väljer du den som passar i meningen. ”Vardagligt” betyder att ordet mest används i avslappnat tal.',
    'Hittar du inte ordet? Pröva andra sätt att skriva ljudet. Kom också ihåg att [[stavningskontrollen|stavningskontroll]] kan missa ett rättstavat ord som är fel i meningen.'
  ],
  exempel:{ titel:'Exempel: Vad betyder ”gav”?', steg:[
    'Meningen är: ”Trädet gav skugga.”',
    '”Gav” är ett verb i dåtid. Grundformen är: att ge.',
    'Leta under g, sedan e. Där står: ge, ger, gav, gett.',
    'Läs betydelserna. Trädet lämnar ingen present. Här betyder ordet att något skapar skugga.',
    'Läs meningen igen och pröva om betydelsen passar.'] },
  ord:{
    'uppslagsord':'Ordet som man letar efter i ordboken, i den form som står där.',
    'grundform':'Formen av verbet som passar efter ”att”: att springa.',
    'substantiv':'Ord för till exempel saker, personer, djur och platser. De kan ha ”en” eller ”ett” framför sig.',
    'uppslag':'Allt som står om ett ord i ordboken.',
    'böja':'Att ändra formen på ett ord: bok, boken, böcker.',
    'stavningskontroll':'Ett hjälpmedel i datorn som markerar ord som inte finns i dess ordlista.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 }
},
'svenska-ak6-sprak-sverige-norden': {
  titel:'Språk i Sverige och Norden',
  forklaring:[
    'Svenska, danska, norska, isländska och färöiska är släkt. De kommer från samma gamla språk. Finska, meänkieli och samiska hör till en annan [[språkfamilj]]. Grönländska hör till en tredje.',
    'Du kan ofta förstå danska och norska om du letar efter ord som liknar svenska. Se upp för [[falska vänner|falsk vän]]. Norska kan skrivas på två sätt: [[bokmål]] och [[nynorska]].',
    'Sverige har fem [[nationella minoritetsspråk|nationellt minoritetsspråk]]: finska, jiddisch, meänkieli, romani chib och samiska. Enligt lag ska samhället skydda språken och hjälpa dem att leva vidare. Svenskt teckenspråk har ett liknande skydd.',
    'En [[dialekt]] är ett sätt att tala som hör till en plats. Dialekter kan ha egna ord och eget uttal. Ingen dialekt och inget språk är finare än något annat.'
  ],
  exempel:{ titel:'Exempel: Förstå en norsk mening', steg:[
    'Meningen är: ”Gutten har en hund hjemme.”',
    'Leta efter ord som är lika: har, en, hund.',
    'Leta efter ord som liknar: ”hjemme” liknar hemma.',
    'Vad är kvar? ”Gutten” slutar på -en, som pojken eller bilen. Det är någon som har en hund.',
    'Slå upp ordet om du är osäker. Gutt betyder pojke.',
    'Svar: Pojken har en hund hemma.'] },
  ord:{
    'språkfamilj':'Språk som är släkt och kommer från samma äldre språk.',
    'falsk vän':'Ett ord som liknar ett svenskt ord men betyder något annat.',
    'bokmål':'Det vanligaste av de två sätten att skriva norska.',
    'nynorska':'Ett av de två sätten att skriva norska. Det bygger på dialekter.',
    'nationellt minoritetsspråk':'Ett av fem språk som har talats länge i Sverige och har ett särskilt skydd i lagen.',
    'dialekt':'Ett sätt att tala som hör till en plats.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'Jämför minst fyra av orden på svenska och minst två andra språk. Skriv 6–10 meningar. Berätta vad som är likt, vad som är olika och vad du tror att det visar.\n\nsvenska – danska – norska (bokmål) – finska\nhäst – hest – hest – hevonen\nbok – bog – bok – kirja\näpple – æble – eple – omena\nfisk – fisk – fisk – kala\nflicka – pige – jente – tyttö',
    checklista:['Har jag med minst fyra ord från listan?','Har jag med minst två språk förutom svenska?','Berättar jag både vad som är likt och vad som är olika?','Slutar texten med vad jag tror att det visar?'],
    exempel:'Häst heter hest på både danska och norska. På finska heter det hevonen.',
    modell:{
      1:'Jag jämför svenska, danska och norska. Häst heter hest på både danska och norska. Bok heter bog på danska och bok på norska. Fisk heter likadant på alla tre språken. Men flicka är olika: pige på danska och jente på norska. Jag tror att språken är släkt, för många ord liknar varandra.',
      2:'Jag har jämfört svenska med norska och finska. De norska orden känner jag ofta igen. Bok och fisk stavas precis som på svenska. Häst och hest skiljer sig bara i en bokstav, och eple liknar äpple. De finska orden är helt annorlunda. Bok heter kirja, häst heter hevonen och fisk heter kala. Ett norskt ord förvånade mig, för flicka heter jente. Orden visar nog att svenska är nära släkt med norska men inte med finska.',
      3:'Vad kan fyra små ord berätta om fyra språk? Jag började med fisk, som är likadant på svenska, danska och norska. Häst heter hest i båda grannländerna. För bok är skillnaden också liten: bog på danska och bok på norska. På finska heter samma saker kala, hevonen och kirja. Där hittar jag inget som liknar svenska. Flicka passar inte in i mönstret, för danskan har pige och norskan har jente. Språk som är släkt kan alltså ändå ha helt olika ord för samma sak. Jag tror att orden visar att de tre första språken har samma ursprung. Men fyra ord är få, så jag skulle vilja jämföra fler för att vara säker.'
    }
  }
}
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
