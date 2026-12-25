/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: imperialism-och-varldskrig-cirka-1850-1950 === */
/* Historia åk 8: Imperialism och världskrig, cirka 1850–1950. */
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

const BROD = TEXT('Kön till brödet, Malmö 1917 (skriven för övningen)',
  'Mor skickade mig till bageriet klockan sex på morgonen. Kön gick redan runt hörnet. Alla höll i sina kort, för utan kort får man inget bröd.',
  'Förra månaden fick vi 250 gram om dagen var. Nu får vi 200. ”Fartygen med säd kommer inte fram längre”, sade kvinnan framför mig. ”Och på landet finns det de som gömmer mjöl och säljer det dyrt.”',
  'När jag kom hem delade mor brödet i fem lika stora bitar. På lördag ska mor gå med i demonstrationen på Stortorget.');
const INDIEN = TEXT('Soldater från Indien',
  'År 1914 styrdes Indien av Storbritannien. När Storbritannien gick in i kriget drogs Indien också med, utan att indierna själva fick bestämma.',
  'Mer än en miljon män från Indien reste till andra länder under kriget. De tjänstgjorde i Frankrike, Östafrika och Mellanöstern. En del stred. Andra byggde vägar, skötte djur eller bar förnödenheter. De flesta hade gått med frivilligt, men en del pressades. Skälen var olika. För många betydde lönen mycket.',
  'Flera indiska ledare stödde kriget. De hoppades att Indien skulle få styra sig själv som tack för hjälpen. År 1917 lovade den brittiska regeringen att Indien steg för steg skulle få mer självstyre.',
  'Efter kriget kom en ny lag. Indier fick bestämma i några frågor, till exempel skolan. Britterna behöll makten över polisen och pengarna. Många blev besvikna, och protesterna växte.');
const TVIST = TEXT('Två historiker (skriven för övningen)',
  'Vem bar ansvaret för att det blev krig 1914? Historiker är fortfarande inte överens. Här är två sätt att tänka. De är förenklade men liknar åsikter i den riktiga debatten.',
  'Historiker A: ”Tysklands ledning bär det största ansvaret. Den lovade Österrike-Ungern sitt fulla stöd, trots att den visste att det kunde bli ett stort krig. Utan löftet hade Österrike-Ungern troligen varit mer försiktigt.”',
  'Historiker B: ”Det går inte att peka ut en enda skyldig. Ledarna i Wien, Berlin, S:t Petersburg, Belgrad, Paris och London tog alla risker. De litade inte på varandra, och ingen förstod hur stort kriget skulle bli.”',
  'Båda använder brev, telegram och dagböcker från sommaren 1914. Ändå kommer de fram till olika svar. De väljer ut olika delar av materialet. De lägger också olika stor vikt vid det som ledarna visste.');

const A1 = [
  V('Gräset är torrt efter en varm sommar. En gnista från ett tåg landar i gräset, och det börjar brinna. En historiker skulle skilja på två sorters orsaker. Vilken är den utlösande?', 'Gnistan från tåget',
    [['Det torra gräset','Hade gräset varit torrt länge? Vad var det som hände precis innan det brann?'],['Den varma sommaren','Sommaren gjorde att en brand blev möjlig. Men vad satte i gång den?']],
    ['Vad hände allra sist, precis före branden?','Skilj på det som gjorde branden möjlig och det som satte i gång den.'],
    'Gnistan är den utlösande orsaken. Värmen och det torra gräset är bakomliggande orsaker. I juni 1914 var skotten i Sarajevo gnistan. Rädsla, vapen och löften mellan länder var det torra gräset.'),
  V('Land A och land B har lovat att hjälpa varandra om någon anfaller. Nu anfaller land C land B. Vad händer troligen, om löftet hålls?', 'Land A går med i kriget mot land C.',
    [['Land A håller sig utanför och väntar.','Vad har land A lovat att göra i just det här läget?'],['Land A hjälper land C att vinna snabbt.','Vem är land A vän med enligt löftet?']],
    ['Vem har land A lovat att hjälpa?','Rita tre rutor och en linje mellan de två som har ett avtal. Vem drar i linjen?'],
    'Löftet gör att striden mellan två länder blir en strid mellan tre. Ett sådant avtal kallas allians. År 1914 fanns flera allianser i Europa. Därför kunde en konflikt på en plats växa snabbt.'),
  T('Före kriget tyckte många att det egna folket och den egna nationen var viktigare än alla andra. Vad kallas den idén? Skriv ett ord.', 'nationalism', ['nationalismen','nationalist','nationalistisk'],
    [['militarism','Den idén handlar om att lösa konflikter med en stark armé. Vilken idé handlar om den egna nationen?'],['imperialism','Den idén handlar om att styra över andra områden. Vilket ord är bildat av nation?']],
    ['Vilket ord finns gömt i svaret: armé, imperium eller nation?','Många idéer slutar på -ism. Sätt ihop det med ett ord som liknar ”nationell”.'],
    'Det kallas nationalism. Idén kunde ena människor i ett land. Den kunde också göra att andra folk sågs som fiender. Några folk som styrdes av andra använde idén för att kräva ett eget land.', 'Ordet börjar på nation. Vad kallas idén?'),
  V('Läs texten. Vilken orsak till att brödet inte räcker nämner kvinnan i kön?', 'Att spannmål inte längre kommer med fartyg',
    [['Att bagarna har slutat arbeta klockan sex','Vad händer klockan sex i texten? Säger kvinnan något om bagarna?'],['Att familjerna äter mer bröd än de gjorde förut','Får familjen mer eller mindre bröd än förra månaden?']],
    ['Vad säger kvinnan om fartygen?','Leta i det andra stycket. Vad är det som inte kommer fram?'],
    'Sverige stred inte i kriget, men handeln över havet stördes. Då kom det mindre spannmål. Kvinnan nämner också att en del gömde mjöl. En brist kan alltså ha flera orsaker på samma gång.', BROD),
  N('Våren 1917 sänkte Sverige brödransonen, alltså hur mycket bröd varje person fick köpa. Den gick från 250 till 200 gram om dagen. Hur många gram mindre bröd fick en person på en vecka?', 350,
    [[50,'Så mycket mindre blev det på en dag. Hur många dagar har en vecka?'],[1400,'Så mycket bröd fick man på en vecka efter sänkningen. Hur mycket mindre var det än förut?'],[250,'Har du räknat med fem dagar? Man åt bröd även på helgen.']],
    ['Hur mycket mindre blev det på en dag?','Räkna ut skillnaden för en dag. Ta den sedan gånger antalet dagar i en vecka.'],
    '250 − 200 = 50 gram mindre om dagen. 7 · 50 = 350 gram på en vecka. Det är ungefär ett halvt bröd. För den som mest levde på bröd märktes det tydligt.'),
  V('Under kriget reste många män i Storbritannien till fronten. Samtidigt behövde fabrikerna tillverka mer än förut. Vad ledde det till?', 'Många kvinnor fick arbeten som män hade haft.',
    [['Fabrikerna stängde tills kriget var slut.','Behövde landet mer eller mindre från fabrikerna under kriget?'],['Fabrikerna klarade sig med de män som fanns kvar.','Fabrikerna skulle tillverka mer än förut. Räckte männen som var kvar till det?']],
    ['Vilka fanns kvar hemma när männen var borta?','Fabrikerna behövde folk. Vilka kunde ta platserna?'],
    'Hundratusentals kvinnor började i fabrikerna. De fick ofta lägre lön än män, och många förlorade arbetet när kriget var slut. Men det hade blivit tydligt att kvinnor kunde göra de här arbetena.'),
  O('Ordna händelserna från första världskrigets tid, från den första till den sista.', ['Striderna upphör i november.','En ärkehertig skjuts i Sarajevo.','Tyskland måste skriva under ett fredsavtal i Versailles.','Den ryska tsaren tvingas avgå mitt under kriget.'], 'BDAC',
    ['Vilken händelse brukar kallas gnistan?','Skriver man fredsavtalet före eller efter att striderna har upphört?'],
    'Skotten i Sarajevo kom i juni 1914 (B). Tsaren avgick i mars 1917 (D). Striderna slutade i november 1918 (A), och avtalet i Versailles skrevs under i juni 1919 (C).', 'Leta efter det som måste komma först och det som måste komma sist. Vad är kvar?'),
  V('Varför kallas kriget 1914–1918 för ett världskrig, fast de flesta striderna var i Europa?', 'Människor från flera världsdelar drogs in i det.',
    [['Alla länder i världen valde att gå med i det.','Gick Sverige med? Finns det fler länder som stod utanför?'],['Det var det första kriget i världens historia.','Har det funnits krig före 1914? Vad var det nya?']],
    ['Vilka länder styrde över områden i Afrika och Asien?','När ett rike gick in i kriget, vad hände då med dess kolonier?'],
    'Storbritannien och Frankrike hade kolonier i Afrika och Asien. Därifrån kom soldater och arbetare. Strider ägde också rum i Afrika och Mellanöstern. Dessutom gick bland annat Japan och USA med.'),
  V('I december 1914 möttes kungarna i Sverige, Norge och Danmark i Malmö. Inget av länderna var med i kriget. Vad ville de visa med mötet?', 'Att de var eniga om att stå utanför',
    [['Att de skulle anfalla Tyskland ihop','Var länderna med i kriget? Vad hade hänt om de anföll någon?'],['Att de ville bli ett enda land igen','Handlade mötet om att ändra gränser? Vad oroade alla tre just då?']],
    ['Vad hade de tre länderna gemensamt?','Tänk dig att du är ledare i ett stort land som ser mötet. Vad får du veta?'],
    'Mötet var en signal till de länder som stred: vi håller ihop och vill inte dras in. Det var ovanligt, för Norge och Sverige hade gått skilda vägar bara nio år tidigare.')
];
const A2 = [
  V('Före kriget byggde Storbritannien och Tyskland allt fler krigsfartyg. Båda sade att det var för att skydda sig. Varför kände sig inget av länderna tryggare?', 'Varje nytt fartyg såg ut som ett hot för det andra landet.',
    [['Fartygen var för gamla för att kunna användas i ett krig.','Byggde länderna gamla eller nya fartyg? Vad tänkte den andra sidan när den såg dem?'],['Länderna hade lovat varandra att bara bygga handelsfartyg.','Står det något om ett löfte? Vad gjorde båda länderna?']],
    ['Hur såg Tysklands nya fartyg ut från Storbritannien, och tvärtom?','Vad gör du om grannen skaffar något som kan användas mot dig?'],
    'Det ena landet rustade, och det andra svarade med att rusta mer. Till slut hade båda fler vapen men var räddare än förut. Det kallas kapprustning och är en av de bakomliggande orsakerna till kriget.'),
  N('År 1914 tjänar en arbetare 4 kronor om dagen, och ett bröd kostar 40 öre. År 1918 är lönen 6 kronor och brödet kostar 75 öre (skrivet för övningen). Hur många färre bröd räcker en dagslön till år 1918?', 2,
    [[8,'Så många bröd räcker lönen till år 1918. Hur många var det år 1914?'],[10,'Så många bröd räckte lönen till år 1914. Hur många är det år 1918?'],[35,'Det är hur många öre dyrare brödet har blivit. Vad frågas det efter?']],
    ['Hur många öre är 4 kronor, och hur många öre är 6 kronor?','Dela lönen med priset för varje år. Jämför sedan de två svaren.'],
    '1914: 400 / 40 = 10 bröd. 1918: 600 / 75 = 8 bröd. Det är 2 färre. Lönen har stigit, men priset har stigit mer. Därför kan man inte bara titta på lönen när man undersöker hur människor hade det.'),
  V('Läs texten. Varför stödde flera indiska ledare Storbritannien i kriget?', 'De hoppades få mer självstyre i gengäld.',
    [['De hade själva röstat för att gå in i kriget.','Vad står det i första stycket om vem som bestämde?'],['De ville att britterna skulle stanna i landet.','Vad var det ledarna ville att Indien skulle få göra själv?']],
    ['Vad ville ledarna att Indien skulle få efter kriget?','Leta i det tredje stycket efter ordet hoppades.'],
    'Ledarna såg kriget som ett tillfälle att få något tillbaka. Löftet 1917 gav hopp, men lagen efter kriget gav mindre än många väntat sig. Därför blev kriget en del av Indiens väg mot självständighet.', INDIEN),
  V('En soldat skriver hem från fronten 1916: ”Allt är bra här.” Officerare läste alla brev innan de skickades. Vad bör en historiker tänka om brevet?', 'Soldaten kan ha låtit bli att skriva sådant som var förbjudet.',
    [['Brevet är värdelöst, för ingen soldat skrev sanningen.','Kan ett brev berätta något även om det är ofullständigt? Till exempel om vad man fick skriva?'],['Brevet visar att soldaterna hade det bra, för soldaten var själv där.','Vem läste brevet före familjen? Hur kan det ha påverkat orden?']],
    ['Vem visste soldaten skulle läsa brevet?','Tänk på två läsare: officeren och familjen. Vad ville soldaten att var och en av dem skulle tro?'],
    'Soldaten var på plats, men brevet lästes av andra och kanske ville soldaten inte oroa familjen. Historikern jämför därför med dagböcker och andra brev. Brevet säger ändå något: vad man fick och ville berätta.'),
  O('Sverige stod utanför kriget, men det märktes här också. Ordna händelserna från orsak till följd.', ['Människor samlas på torgen och kräver mat och rösträtt.','Kriget till havs gör att färre fartyg når Sverige.','Staten bestämmer hur mycket bröd var och en får köpa.','Det blir ont om spannmål i landet.'], 'BDCA',
    ['Vad händer långt från Sverige innan något märks i affären?','Varför börjar staten dela ut bröd? Vad måste ha hänt före det?'],
    'Kriget till havs stör handeln (B), och spannmålen tar slut (D). Då ransonerar staten brödet (C). Det räcker ändå inte, och människor protesterar (A). Många krävde samtidigt mer makt för vanligt folk.', 'Börja vid havet och sluta på torget. Vad händer däremellan?'),
  T('I november 1918 kom de som stred överens om att sluta skjuta. Något fredsavtal fanns inte än. Vad kallas en sådan överenskommelse? Skriv ett ord.', 'vapenstillestånd', ['vapenstilleståndet','ett vapenstillestånd','vapen stillestånd','vapenvila','eldupphör'],
    [['fred','Fred kom först när ett avtal var klart. Vad kallas det när vapnen bara tystnar?'],['kapitulation','Det betyder att en sida ger upp. Vilket ord säger att vapnen står stilla?']],
    ['Vad är det som ska stå stilla?','Ordet är sammansatt: vapen + ett ord som liknar ”stå stilla”.'],
    'Det kallas vapenstillestånd. Det började gälla den 11 november 1918. Fredsavtalet med Tyskland skrevs under mer än ett halvår senare. Skillnaden är viktig, för strider kan börja igen om man inte kommer överens.', 'Ordet börjar på vapen. Vad händer med vapnen?'),
  V('I Versailles 1919 bestämde segrarna villkoren. Tyskland fick inte förhandla. Landet skulle betala stora belopp, förlora områden och ta på sig ansvaret för kriget. Vilken följd fick det i Tyskland?', 'Många kände sig orättvist behandlade och ville ändra avtalet.',
    [['De flesta var nöjda, eftersom kriget äntligen var över.','Man kan vara glad att kriget är slut. Men hur känns det att inte få vara med och bestämma?'],['Landet fick tillbaka sina områden redan samma år.','Vad står det om områdena i frågan?']],
    ['Vem bestämde villkoren, och vem fick inte vara med?','Vad brukar hända när någon måste skriva under något som känns orättvist?'],
    'Ilskan över Versailles fanns i många partier. Senare använde nazisterna den för att få röster. Andra länder tyckte att avtalet var rättvist, för stora delar av Belgien och Frankrike var förstörda.'),
  V('Sverige sålde järnmalm till Tyskland under kriget. Storbritannien stoppade fartyg som var på väg till Sverige. Omar säger: ”Vi var neutrala, så stormakterna brydde sig inte om oss.” Vad är fel?', 'Handeln gjorde Sverige viktigt för båda sidor.',
    [['Sverige stred i hemlighet på Tysklands sida.','Är det samma sak att sälja malm som att strida?'],['Sverige var för litet för att ha någon handel.','Vad sålde Sverige enligt frågan?']],
    ['Vad gör man av järnmalm i ett krig?','Varför skulle Storbritannien vilja stoppa fartyg till ett land som inte stred?'],
    'Tyskland behövde järn till vapen, och Storbritannien ville hindra att varor nådde Tyskland genom Sverige. Ett neutralt land kan alltså bli pressat från två håll. Att stå utanför striderna är inte att stå utanför världen.'),
  V('Tabellen visar vad som hände med tre riken efter kriget. Vilken skillnad visar den?', 'I Europa bildades nya stater, men i Mellanöstern tog andra länder över.',
    [['Alla folk som hade tillhört ett rike fick styra sig själva efter kriget.','Läs den sista raden. Vem styrde där?'],['Inget av rikena förändrades, de fick bara nya namn på kartan.','Finns Österrike-Ungern kvar som ett land?']],
    ['Vad står det i den högra kolumnen på varje rad?','Jämför den sista raden med de två första. Vem fick makten?'],
    'Segrarna talade om folkens rätt att bestämma själva. I Europa blev det nya länder, men inte överallt efter folkens önskan. I Mellanöstern styrde Storbritannien och Frankrike i många år. Flera av dagens gränser där kommer från den tiden.',
    TABELL('Riken som föll', ['Rike','Efteråt'], [['Österrike-Ungern','bland annat Österrike, Ungern och Tjeckoslovakien'],['Ryssland i väster','bland annat Finland, Estland och Lettland'],['Osmanska riket','Turkiet, samt områden styrda av britter och fransmän']]))
];
const A3 = [
  V('Läs texten. Vad är de två historikerna egentligen oense om?', 'Om ansvaret var störst hos en regering eller delat',
    [['Om det finns brev och telegram kvar från 1914','Vad står det i sista stycket om vilket material de använder?'],['Om Tyskland gav Österrike-Ungern sitt stöd','A berättar om stödet. Säger B att det är falskt?']],
    ['Vad säger A om ansvaret, och vad säger B?','Skilj på fakta som båda godtar och slutsatser som de drar.'],
    'Båda vet att löftet gavs. De värderar det olika. A lägger mest ansvar på Tysklands ledning, medan B ser misstag hos många. Historiker kan alltså ha samma källor och ändå tolka dem olika.', TVIST),
  V('Läs texten. Någon hittar ett okänt tyskt protokoll från juli 1914. Vilket innehåll skulle ge mest stöd åt historiker A?', '”Vi vet att Ryssland kan svara med krig, men vi tar risken.”',
    [['”Ryssland, Frankrike och vi själva har alla missförstått läget.”','Pekar det ut en regering eller flera? Vem av historikerna får stöd av det?'],['”Vi har inte hört något från Wien och vet inte vad som pågår.”','A menar att ledningen visste. Stämmer det med det här protokollet?']],
    ['Vad måste A visa att Tysklands ledning visste?','Pröva varje citat: gör det Tysklands ansvar större, mindre eller delat?'],
    'A menar att ledningen förstod faran men ändå lovade stöd. Ett protokoll där risken nämns skulle stärka det. Citatet om att alla missförstod passar i stället B. En ny källa kan alltså ändra hur starkt ett argument är.', TVIST),
  V('Kriget brukar liknas vid dominobrickor som föll en efter en. Vad finns inte med i den liknelsen?', 'Att ledarna kunde ha valt att göra något annat',
    [['Att flera länder drogs in i kriget efter varandra','Är det inte just det som brickorna visar bra?'],['Att det började med en händelse på en enda plats','Vad motsvarar den första brickan? Missar liknelsen det?']],
    ['Kan en dominobricka bestämma sig för att stå kvar?','Vad finns i verkligheten men inte i en rad brickor? Tänk på vem som fattar beslut.'],
    'Brickor faller av sig själva, men krig förklaras av människor. Regeringarna kunde ha väntat eller förhandlat mer. Liknelsen visar kedjan bra men gömmer ansvaret. Därför bör man fråga vad en liknelse visar och vad den döljer.'),
  N('Kriget betalades till stor del med lån. Ett land lånar 600 miljoner till kriget. Räntan är 5 procent om året, och landet betalar inte av något på lånet (skrivet för övningen). Hur många miljoner har landet betalat i ränta efter 4 år?', 120,
    [[30,'Det är räntan för ett år. Hur många år gäller frågan?'],[720,'Du har räknat med själva lånet. Vad är bara räntan?'],[20,'Du har lagt ihop procenten. Hur mycket är 20 procent av 600?']],
    ['Hur mycket är 5 procent av 600 miljoner?','Räkna ut räntan för ett år först. Ta den sedan gånger antalet år.'],
    '5 procent av 600 är 30 miljoner om året. 4 · 30 = 120 miljoner, och hela lånet finns kvar. Efter kriget hade många länder stora skulder. De pengarna kunde inte användas till skolor, bostäder eller nya arbeten.'),
  V('Ett foto från augusti 1914 visar en folkmassa som jublar när kriget börjar. En webbsida skriver: ”Hela Europa ville ha krig.” Vilken invändning är starkast?', 'Bilden visar en enda plats, och de som var emot kriget kan ha varit någon annanstans.',
    [['Bilden är svartvit och över hundra år gammal, så den kan inte användas som källa.','Kan en gammal bild berätta något? Vad är problemet med just den här slutsatsen?'],['Bilden visar glada människor, så den måste vara falsk eftersom krig är hemskt.','Visste folk i augusti 1914 hur kriget skulle bli? Kan bilden vara äkta?']],
    ['Hur många människor får plats på ett foto, och hur många bodde i Europa?','Vilka syns inte på bilden? Var kan de ha varit samma dag?'],
    'Fotot kan vara äkta och ändå leda fel. Samma sommar demonstrerade många mot kriget, och på landsbygden var många oroliga för skörden. En bild visar det fotografen valde att ta med.'),
  O('Ordna händelserna så att de visar hur kriget påverkade Indien. Det ska bli en kedja av orsak och följd.', ['En ny lag ger indier makt i bara några få frågor.','Storbritannien behöver soldater och arbetare från Indien.','Många blir besvikna på den nya lagen, och protesterna växer.','Den brittiska regeringen lovar mer självstyre steg för steg.'], 'BDAC',
    ['Varför skulle Storbritannien lova något till Indien mitt under kriget?','Människor blir ofta besvikna när ett löfte inte hålls helt. Vad måste då komma före protesterna?'],
    'Storbritannien behövde hjälp (B) och gav ett löfte 1917 (D). Lagen 1919 gav mindre än många hoppats (A), och protesterna växte (C). Det hade varit protester redan tidigare. Indien blev självständigt 1947. Kriget var en av flera orsaker till det.', 'Leta efter löftet. Vad kom före det, och vad blev resultatet?'),
  V('På en minnessten i en fransk by står namnen på byns soldater. Omkring 140 000 arbetare från Kina grävde och byggde också i Frankrike och Belgien under kriget. De nämns sällan. Vad visar det?', 'Det vi minns beror på vilka någon har valt att hedra.',
    [['Arbetarna kom först efter kriget, så de hör inte till stenen.','När grävde och byggde arbetarna, enligt frågan?'],['Stenen ljuger, för namnen på soldaterna kan inte vara riktiga.','Kan namnen stämma och stenen ändå visa bara en del?']],
    ['Vem bestämde vad som skulle stå på stenen?','Skilj på två frågor: Är det som står där sant? Är allt viktigt med?'],
    'Stenen kan vara helt sann och ändå utelämna mycket. Byn ville minnas sina egna. Historiker letar därför också efter dem som saknas. Under senare år har de kinesiska arbetarna fått mer plats i forskningen.'),
  V('”Freden i Versailles ledde till andra världskriget.” Vilket faktum gör påståendet för enkelt?', 'Under senare delen av 1920-talet samarbetade Tyskland med sina gamla fiender.',
    [['Många tyskar tyckte att villkoren i avtalet var hårda och orättvisa.','Talar det för eller emot att avtalet skapade ilska?'],['Nazisterna talade ofta om avtalet när de försökte få röster.','Gör det sambandet mellan freden och nästa krig svagare eller starkare?']],
    ['Vilket faktum passar dåligt ihop med påståendet?','Om freden ensam ledde till krig, hur borde åren direkt efter ha sett ut?'],
    'Tyskland gick med i Nationernas förbund 1926. Det visar att en ny konflikt inte var bestämd redan 1919. Freden skapade ilska, men det behövdes mer: en ekonomisk kris och ledare som valde krig.'),
  V('En elev ska undersöka hur kriget märktes för fattiga familjer i en svensk stad. Vilken källa ger mest?', 'Stadens listor över brödkort och klagomål från 1917',
    [['Kungens tal om Sveriges neutralitet från 1914','Vem talar i den källan? Vad får man veta om vardagen?'],['En karta över hur fronten flyttades i Frankrike','Handlar kartan om Sverige? Vad vill eleven ta reda på?']],
    ['Vilka människor och vilken plats gäller frågan?','Pröva varje källa: säger den något om mat, pengar eller vardag i en svensk stad?'],
    'Listor och klagomål kommer från själva vardagen. De visar vem som saknade mat och vad folk var arga över. Kungens tal är också en källa, men till en annan fråga. En källa är alltså bra eller dålig för något bestämt.')
];

const NATT = TEXT('Papper i trapphuset (skriven för övningen)',
  'Berlin, hösten 1934. Klockan är två på natten. Paul går tyst uppför trapporna i ett stort hyreshus. Under jackan ligger trettio små papper.',
  'På papperen står det att arbetare har fängslats utan rättegång. Det står också att tidningarna inte får skriva om det. Paul lägger ett papper utanför varje dörr.',
  'Hemma vet bara Pauls syster vad som pågår. ”Om någon frågar har du varit hemma hela natten”, säger systern. Själv samlar systern in pengar till familjer där en förälder sitter i läger.');
const APRIL = TEXT('Den 1 april 1933',
  'Hitler hade varit Tysklands ledare i två månader. Nu bestämde nazistpartiet att tyskarna skulle sluta handla i affärer som ägdes av judar. Män i uniform ställde sig utanför butiker och utanför judiska läkares och advokaters kontor. De målade på fönstren och satte upp skyltar. På flera platser användes våld, och polisen gjorde sällan något.',
  'Partiet påstod att aktionen var ett svar på lögner i utländska tidningar. I själva verket ville det skrämma judar och skilja dem från andra tyskar.',
  'Många tyskar brydde sig inte om uppmaningen. De gick in och handlade som vanligt. Aktionen varade bara en dag.',
  'Men en vecka senare kom en lag. Judar och politiska motståndare skulle förlora sina arbeten hos staten. Nu räckte det inte att en granne var vänlig i affären. Förföljelsen hade blivit lag.');

const B1 = [
  V('I landet Vardia har samma ledare styrt i 20 år (skrivet för övningen). Varför räcker det inte för att säga att landet är en diktatur?', 'Folket kan ha valt ledaren på nytt i fria val.',
    [['En diktatur måste ha funnits i minst 50 år.','Handlar ordet diktatur om tid, eller om vad folket kan göra?'],['En diktator styr nästan alltid bara några få år.','Stalin styrde Sovjetunionen i mer än 20 år. Passar det med svaret?']],
    ['Vad betyder ordet diktatur?','Vad skulle du vilja veta om valen i Vardia?'],
    'Tiden avgör inte. I en diktatur kan folket inte rösta bort den som styr. I en demokrati kan en ledare sitta länge om folket väljer den gång på gång i fria val. Därför måste man undersöka hur valen går till.'),
  T('En regering läser tidningarna innan de trycks och stryker det som den inte gillar. Vad kallas det? Skriv ett ord.', 'censur', ['censuren','censurera','censurerar','censurering'],
    [['propaganda','Propaganda är att sprida budskap för att styra vad folk tycker. Vad heter det när man stoppar andras ord?'],['källkritik','Källkritik är något läsaren gör för att pröva en text. Vad heter det när staten stryker?']],
    ['Vad kallas det när staten bestämmer vad som får skrivas?','Ordet har sex bokstäver och börjar på c.'],
    'Det kallas censur. Den gömmer fel som de styrande gör. Då får folk inte veta vad de borde protestera mot. Sovjetunionen, Italien och Tyskland använde den på 1930-talet.', 'Ordet börjar på cens. Vad heter det?'),
  V('Omkring 1930 blev miljontals människor arbetslösa i Tyskland. Nazisterna skyllde på judarna. Vad var den verkliga orsaken till att så många förlorade sina arbeten?', 'En ekonomisk kris som drabbade stora delar av världen',
    [['En ny tysk lag som förbjöd fabrikerna att anställa folk','Blev folk arbetslösa bara i Tyskland? Kan en tysk lag då förklara det?'],['En lång strejk där de flesta tyskar valde att inte arbeta','Är den som strejkar arbetslös? Vad hände i andra länder samma år?']],
    ['Vad hände i USA hösten 1929?','Leta efter en orsak som kan förklara arbetslöshet i många länder samtidigt.'],
    'Krisen började i USA 1929 och spred sig. Tyska judar hade inte orsakat den, och de drabbades också själva. Att skylla ett problem på en oskyldig grupp kallas att göra den till syndabock. Det löser inget och skadar människor.'),
  O('Så kan en demokrati försvinna steg för steg i ett påhittat land. Ordna stegen.', ['Tidningar som kritiserar de nya reglerna stängs.','Ledaren vinner ett val där många partier får vara med.','Nästa val ställs in, och ingen vågar protestera.','Ledaren säger att det är kris och börjar styra utan parlamentet.'], 'BDAC',
    ['Hur fick ledaren makten från början?','Tidningarna kritiserar nya regler. Vad måste då ha hänt före det?'],
    'Ledaren vinner ett riktigt val (B) och använder en kris för att styra ensam (D). Kritiken tystas (A), och till slut försvinner valen (C). Varje steg gör nästa steg enklare. Därför är det viktigt att säga ifrån tidigt.', 'Börja med steget där allt fortfarande är tillåtet. Vilket är det?'),
  V('Läs texten. Varför delar Paul ut papperen på natten?', 'Det är farligt att sprida nyheter som staten vill gömma.',
    [['Det är billigare att trycka och dela ut papper på natten.','Står det något om pengar för tryck? Vad har hänt med arbetarna på papperet?'],['Det är meningen att ingen i huset ska läsa vad som står.','Var lägger Paul papperen? Vem hittar dem på morgonen?']],
    ['Vad kan hända Paul om någon ser vem det är?','Läs vad som står på papperen. Vem vill inte att det sprids?'],
    'Staten fängslade människor som sade emot. Ändå delade grupper av arbetare och andra ut flygblad i hemlighet. Andra gömde människor eller hjälpte fångars familjer. Motstånd kunde alltså se ut på många sätt.', NATT),
  V('I Sovjetunionen tvingade Stalin bönderna att lämna sin jord och sina djur till stora gemensamma jordbruk. Vad betydde det för en bondefamilj?', 'Den fick inte längre bestämma över sin egen skörd.',
    [['Den fick mer jord än förut och kunde sälja fritt.','Fick familjen jord, eller lämnade den ifrån sig jord?'],['Den fick välja om den ville vara med eller inte.','Vilket ord i frågan visar om det var frivilligt?']],
    ['Vem ägde jorden före, och vem styrde över den efter?','Vad äter en bondefamilj? Vad händer om någon annan tar hand om skörden?'],
    'Många bönder protesterade, och en del slaktade hellre sina djur än lämnade bort dem. Staten tog så mycket säd att det blev svält 1932–1933, bland annat i Ukraina. Miljoner människor dog. Tidningarna fick inte skriva om det.'),
  V('I Tyskland tog nazisterna över ungdomsgrupper för sport, vandring och musik. Andra grupper förbjöds. Varför brydde de sig om vad unga gjorde på fritiden?', 'De ville forma hur unga tänkte.',
    [['De ville att unga skulle vara lediga mer.','Fick de unga välja fritt mellan grupperna? Vem bestämde vad som hände där?'],['De ville hjälpa föräldrarna.','Vad har föräldrarna med förbudet att göra? Vad lär man sig i en grupp, förutom sport?']],
    ['Vem bestämmer vad som sägs i en grupp där ledarna kommer från partiet?','Vad händer om en ung person bara hör en enda åsikt, både i skolan och på fritiden?'],
    'Den som bara hör en åsikt får sämre möjlighet att tänka själv. Därför ville diktaturen styra skolan, fritiden och radion. Alla unga lät sig inte styras. En del höll fast vid sina egna grupper och sin egen musik.'),
  N('Mussolini blev Italiens regeringschef år 1922 och avsattes år 1943. Hur många år hade Mussolini då styrt landet? Räkna bara med årtalen.', 21,
    [[22,'Har du räknat med båda åren? Hur långt är det från 1922 till 1923?'],[11,'Kontrollera räkningen. Hur långt är det från 1922 till 1932, och sedan till 1943?'],[65,'Du har lagt ihop 22 och 43. Hur räknar man tiden mellan två år?']],
    ['Vilket räknesätt visar tiden mellan två årtal?','Räkna först från 1922 till 1942. Lägg sedan till det som är kvar.'],
    '1943 − 1922 = 21 år. Ett barn som föddes när Mussolini fick makten var vuxet när diktatorn avsattes. Hela skoltiden hade barnet fått höra att det bara fanns en rätt åsikt.'),
  V('I mars 1933 röstade den tyska riksdagen om en ny lag. Den lät Hitler styra utan riksdagen. Uniformerade nazister stod i salen. Alla 94 socialdemokrater som var där röstade nej. Vad visar det?', 'Att det fanns politiker som sade emot trots hotet',
    [['Att alla partier i den tyska riksdagen var emot lagen','Hur många partier nämns? Blev lagen ändå antagen?'],['Att det var riskfritt att rösta som man själv ville','Vilka stod i salen? Vad tror du att de ville uppnå med det?']],
    ['Hur kändes det troligen att rösta nej just där?','Vad gjorde de 94, och vad kunde det kosta dem?'],
    'Lagen gick igenom, för de andra partierna i salen röstade ja. Kommunisternas ledamöter hade stängts ute. Partiledaren Otto Wels höll tal mot lagen. Wels fick lämna landet, och partiet förbjöds samma sommar.')
];
const B2 = [
  V('Tabellen visar tre grupper i Tyskland omkring 1932 och varför en del av dem stödde nazisterna. Vad visar tabellen?', 'Människor med olika oro drogs till samma parti.',
    [['Alla i de tre grupperna röstade på nazisterna.','Läs frågan en gång till. Står det alla eller en del?'],['Grupperna var oroliga för samma sak.','Jämför raderna i den högra kolumnen. Är oron likadan?']],
    ['Är skälen i den högra kolumnen lika eller olika?','Tänk på vad partiet måste lova för att alla tre grupperna ska lyssna.'],
    'Nazisterna lovade olika saker till olika grupper. Många tyskar röstade aldrig på dem. Att förstå varför en del gjorde det är inte att försvara det. Partiets hat mot judar och förakt för demokratin gick att läsa redan då.',
    TABELL('Oro omkring 1932', ['Grupp','Orolig för'], [['Arbetslösa','att aldrig få arbete'],['Bönder','skulder och låga priser'],['Företagare','att kommunister skulle ta fabrikerna']])),
  O('Ordna händelserna som visar hur Italien blev en diktatur.', ['Mussolini tar all makt, och alla andra partier förbjuds.','Kungen gör Mussolini till regeringschef efter hot från väpnade fascister.','Fascisterna vinner ett val där de hotar och slår sina motståndare.','En ny vallag ger det största partiet två tredjedelar av platserna.'], 'BDCA',
    ['Vem gav Mussolini den första makten?','Vallagen måste finnas innan den kan användas i ett val. Vad kommer då efter den?'],
    'Kungen utsåg Mussolini 1922 (B). Vallagen kom 1923 (D) och valet 1924 (C). Politikern Giacomo Matteotti anklagade fascisterna för fusk och våld. Kort därefter mördade fascister Matteotti. År 1926 var alla andra partier förbjudna (A).', 'Vilken händelse gör att Mussolini kan ändra lagar? Börja där.'),
  N('Italiens vallag från 1923 gav två tredjedelar av platserna till det största partiet. Det räckte med 25 procent av rösterna. Tänk dig ett parlament med 300 platser. Hur många fler platser gav lagen än vad 25 procent av rösterna borde ge?', 125,
    [[200,'Så många platser gav lagen. Hur många borde 25 procent ge?'],[75,'Så många platser borde 25 procent ge. Hur många gav lagen?'],[25,'Du har kanske räknat med en tredjedel. Hur mycket är två tredjedelar av 300?']],
    ['Hur mycket är 25 procent av 300?','Räkna också ut två tredjedelar av 300. Jämför sedan de två talen.'],
    '25 procent av 300 är 75 platser. Två tredjedelar är 200 platser. 200 − 75 = 125 fler. Ett parti som tre av fyra väljare inte hade röstat på kunde alltså få nästan all makt. En lag kan vara beslutad på rätt sätt och ändå skada demokratin.'),
  T('Vad kallas hat och fördomar mot judar? Skriv ett ord.', 'antisemitism', ['antisemitismen','antisemitisk','antisemetism','anti-semitism','antisemitiskt','antisimitism'],
    [['rasism','Det är en form av rasism. Vilket ord gäller just judar?'],['nazism','Nazismen byggde på det här hatet. Men hatet är mycket äldre. Vad heter det?']],
    ['Vad betyder början av ordet antivirus?','Ordet börjar på anti- och slutar på samma sätt som rasism.'],
    'Det kallas antisemitism. Hatet är gammalt och bygger på lögner. I Tyskland gjorde nazisterna det till statens politik. Det finns fortfarande i dag, också i Sverige, och hets mot folkgrupp är ett brott.', 'Ordet börjar på antisemit. Hur slutar det?'),
  V('Läs texten. Varför var lagen en vecka senare allvarligare än aktionen den 1 april?', 'Nu tog staten själv ifrån människor deras arbeten.',
    [['Nu var det första gången som judar blev illa behandlade.','Vad hände utanför affärerna en vecka tidigare?'],['Nu fick de tyskar som hade handlat i affärerna ett straff.','Vilka drabbades av lagen enligt texten?']],
    ['Hur länge varade aktionen, och hur länge kan en lag gälla?','Vem ligger bakom en lag? Vem kan man klaga hos då?'],
    'Aktionen tog slut efter en dag, och många struntade i den. En lag gäller tills vidare, och domstolar och poliser följer den. När staten gör orätt till lag finns det ingen myndighet kvar som skyddar den som drabbas.', APRIL),
  V('Efter revolutionen i Ryssland hölls val hösten 1917. Tabellen visar resultatet. När de valda samlades i januari stängde Lenin församlingen efter ett enda möte. Vad är den rimligaste förklaringen?', 'Lenins parti hade förlorat valet och ville behålla makten.',
    [['Lenins parti hade vunnit valet och behövde inga fler möten.','Vilket parti fick flest röster enligt tabellen?'],['Församlingen var klar med sitt arbete efter en enda dag.','Hur lång tid tar det att skriva lagar för ett helt land?']],
    ['Hur stor del av rösterna fick Lenins parti?','Tänk dig att de valda hade fått fortsätta. Vilka hade då bestämt?'],
    'Bolsjevikerna fick ungefär en fjärdedel av rösterna. De hade redan makten i huvudstaden och ville inte lämna den ifrån sig. Sedan förbjöds andra partier. De sade att de styrde för arbetarna, men arbetarna kunde inte välja bort dem.',
    TABELL('Valet i Ryssland 1917', ['Parti','Av 100 röster'], [['Socialistrevolutionärer','ungefär 38'],['Bolsjeviker (Lenin)','ungefär 23'],['Alla andra','ungefär 39']])),
  V('I Italien ersattes valen av en omröstning. Väljarna fick säga ja eller nej till en enda lista med namn, som fascisterna hade gjort. Vad är det största problemet?', 'Den som var missnöjd kunde inte välja någon annan.',
    [['Den som var missnöjd fick inte gå till vallokalen.','Fanns det ett nej att lägga? Vad saknades i stället?'],['Det tog för lång tid att räkna ihop alla ja och nej.','Är två svar mer att räkna än många partier? Vad är skadan för väljaren?']],
    ['Vad hände om någon röstade nej? Vem skulle styra då?','Jämför med ett val där det finns fem partier. Vad kan väljaren göra där?'],
    'Ett nej ledde inte till att någon annan fick styra. Ofta kunde andra dessutom se hur man röstade. Diktaturer håller gärna sådana omröstningar för att det ska se ut som om folket bestämmer.'),
  V('Alex säger: ”Nazisterna tog över Tyskland på en natt genom att storma riksdagen med vapen.” Vad är fel?', 'Hitler utsågs av presidenten, och makten växte genom beslut och hot.',
    [['Hitler blev vald till ledare av nästan alla tyskar i ett fritt val.','Fick nazisterna någonsin mer än hälften av rösterna i ett fritt val?'],['Hitler hade ingen hjälp av våld, för allt gick lagligt till.','Vad gjorde männen i uniform? Var motståndare fria att säga vad de tyckte?']],
    ['Vem gjorde Hitler till regeringschef i januari 1933?','Tänk på två delar: hur Hitler fick posten och vad som hände månaderna efter.'],
    'Presidenten Hindenburg utsåg Hitler efter råd från andra politiker. De trodde att de kunde styra Hitler. Sedan försvann friheterna en efter en, både genom lagar och genom våld. Det tog ungefär ett halvår.'),
  V('År 1931 måste professorer i Italien lova att vara trogna fascismen. Enligt regimen, alltså de som styrde, vägrade bara tolv av omkring 1 200 professorer. Vad är säkrast att säga?', 'Det kostade mycket att vägra, så siffran visar inte vad alla tyckte.',
    [['Nästan alla professorer älskade fascismen, eftersom så få vägrade.','Vad hände med den som sade nej? Kan man skriva under något man inte tror på?'],['Siffran måste vara fel, för ingen kunde säga nej i en diktatur.','Vad gjorde tolv av dem? Var det omöjligt eller farligt?']],
    ['Vad riskerade den som inte skrev under?','Skilj på vad människor gör och vad de tycker. Vad kan siffran visa?'],
    'De som vägrade förlorade sina arbeten. Forskare tror i dag att de var några fler. En del av de andra trodde på fascismen, andra var rädda eller tänkte på sin familj. I en diktatur blir det därför osäkert vad folk egentligen tycker.')
];
const B3 = [
  V('Sovjetunionen under Stalin och Tyskland under Hitler var båda diktaturer. Vilken jämförelse är mest rättvis?', 'Båda krossade sina motståndare, men de byggde på olika idéer.',
    [['De var likadana, för i båda länderna fanns det bara ett parti.','Räcker en likhet för att två saker ska vara likadana? Vad sade de att de ville uppnå?'],['De hade inget gemensamt, för ledarna var fiender.','Kan två fiender använda samma metoder? Vad hände med motståndare i båda länderna?']],
    ['Vad gjorde ledarna med människor som sade emot?','En bra jämförelse har två delar. Vilket svar har både en likhet och en skillnad?'],
    'Båda använde ett enda parti, hemlig polis och läger. Idéerna skilde sig. Stalin sade sig bygga ett samhälle utan klasser. Hitler ville ha ett samhälle där judar och andra grupper stängdes ute. I båda länderna lät ledarna döda människor.'),
  V('En sovjetisk affisch från 1933 visar mätta, glada bönder vid ett dukat bord (beskriven för övningen). Samma år svalt människor i delar av landet. Vad är affischen en bra källa till?', 'Vad staten ville att folk skulle tro om jordbruket',
    [['Hur mycket mat bönderna faktiskt hade det året','Vem har gjort affischen? Hur väl stämmer den med svälten?'],['Vad bönderna själva berättade om sina liv','Vem talar genom affischen: bönderna eller staten?']],
    ['Vem betalade för affischen, och vad ville den uppnå?','En bild kan vara fel om en sak och ändå användbar för en annan. Vilken?'],
    'Affischen visar inte hur det var. Men den visar vad staten ville få folk att tro och vad den ville gömma. För att få veta mer om svälten behövs andra källor, till exempel brev, dagböcker och hemliga rapporter.'),
  N('I mars 1933 röstade 538 ledamöter i den tyska riksdagen om lagen som gav Hitler all makt. Det krävdes minst två tredjedelar av rösterna för ett ja. Hur många ja-röster behövdes minst?', 359,
    [[358,'Prova: är 358 av 538 minst två tredjedelar? Räkna 538 · 2 / 3 med decimaler.'],[270,'Det är mer än hälften. Hur stor del krävdes?'],[179,'Det är ungefär en tredjedel. Hur många tredjedelar behövdes?']],
    ['Hur mycket är en tredjedel av 538?','Räkna ut två tredjedelar. Blir det inget helt tal? Åt vilket håll måste du avrunda om det ska vara minst så många?'],
    '538 / 3 är ungefär 179,3. Två tredjedelar är ungefär 358,7, så det behövdes 359 röster. Det blev 444 ja och 94 nej. Nazisterna hade inte så många platser själva. De fick igenom lagen för att andra partier röstade ja, en del av rädsla.'),
  V('I januari 1933 sade några konservativa politiker ja till Hitler som regeringschef. De fick själva de flesta platserna i regeringen. Vilket misstag gjorde de?', 'De trodde att de kunde styra Hitler inifrån regeringen.',
    [['De trodde att Hitler aldrig skulle vilja vara med i en regering.','Vad hade Hitler krävt i flera månader? Vad sade politikerna ja till?'],['De trodde att nazisterna var ett litet parti som ingen röstade på.','Varför skulle de behöva Hitler om partiet var litet?']],
    ['Varför kändes det tryggt för dem att ha de flesta platserna?','Vilka platser är viktigast: de flesta eller de som styr polisen?'],
    'Nazisterna fick få platser, men några av dem gav makt över polisen. Politikerna räknade platser i stället för makt. De tog också för lite på allvar vad Hitler sade om demokratin. Några månader senare var deras egna partier borta.'),
  O('Demokratin hotades också i Finland, men där höll den. Ordna händelserna från år 1932.', ['De flesta av männen lyder och går hem.','Hundratals beväpnade män samlas i Mäntsälä och kräver en ny regering.','Rörelsen bakom upproret förbjuds.','Presidenten talar i radio och säger att ingen har rätt att göra så.'], 'BDAC',
    ['Vad är det presidenten svarar på i sitt tal?','Männen lyder någon. Vem måste då ha talat före det?'],
    'Upproret började i Mäntsälä (B). Presidenten talade i radio (D), och männen gick hem (A). Rörelsen förbjöds (C). Presidenten var själv konservativ men ställde sig på lagens sida. Ledare kan alltså välja att skydda demokratin.', 'Hitta först själva hotet. Vem svarar på det, och hur?'),
  V('Tyska skolböcker på 1930-talet delade in människor i ”raser” med olika värde. Läran var falsk. Varför fick få elever höra det i skolan?', 'Staten styrde både skolböckerna och tidningarna.',
    [['Lärarna valde böckerna själva men hann inte byta dem.','Vem bestämde över skolan i diktaturen?'],['Forskare i andra länder hade inte sagt emot läran.','Fanns det kritik utomlands? Vad fick tyska tidningar skriva om den?']],
    ['Vem bestämmer vad som trycks i en diktatur?','Tänk på en elev som undrar om boken har rätt. Var skulle eleven kunna hitta ett annat svar?'],
    'Människor går inte att dela in i raser, och alla har samma värde. Forskare i andra länder sade emot läran redan då. Men staten bestämde vad som fick stå i böcker och tidningar. Läran såg ut som vetenskap och drev på förföljelsen av bland annat judar och romer. Liknande idéer fanns även i Sverige.'),
  V('Läs texten. En tysk tidning skrev år 1934: ”Hela folket stödde aktionen den 1 april” (skrivet för övningen). Hur ska man bedöma det?', 'Tidningen var inte fri, och texten berättar att många handlade ändå.',
    [['Tidningen måste ha rätt, för den skrevs bara ett år efter aktionen.','Är närhet i tid det enda som spelar roll? Vad fick tidningar skriva 1934?'],['Det går inte att veta något, för båda källorna är mycket gamla.','Hjälper det att jämföra källorna? Vad säger texten om vanliga kunder?']],
    ['Vem bestämde vad som fick stå i tyska tidningar 1934?','Jämför med det tredje stycket i texten. Vad gjorde många den dagen?'],
    'I en diktatur trycks det som ledarna vill. Därför måste påståendet prövas mot andra källor. Texten visar att många gick in i affärerna. Men den visar också att aktionen skrämde människor, även om alla inte lydde.', APRIL),
  V('Stalin blev partiets generalsekreterare 1922. Det lät som ett tråkigt kontorsarbete. Stalin bestämde där vilka som fick viktiga arbeten i partiet. Varför gav det så stor makt?', 'De som fick arbeten blev beroende av Stalin.',
    [['De som fick arbeten visste inte vem som hade valt dem.','Vem är du tacksam mot om du får ett bra arbete? Vet du vem det är?'],['Den som har kontoret får enligt lag bestämma över landet.','Lät arbetet mäktigt? Hur kan makt växa utan att det står i en lag?']],
    ['Vad vill den som har fått ett bra arbete inte förlora?','Tänk dig en omröstning i partiet några år senare. Vilka sitter där, och vem har valt ut dem?'],
    'Steg för steg fylldes partiet av människor som Stalin hade valt. När Lenin dog kunde Stalin därför rösta bort sina rivaler. Senare fängslades och dödades många, även gamla vänner. Makt kan alltså byggas i det tysta.'),
  V('Frågan är när det var minst farligt att stoppa Hitler. Vilket resonemang är starkast?', 'Tidigt, när tidningar och partier fortfarande var fria',
    [['Sent, när alla hade sett vad diktaturen gjorde med människor','Vad hände med den som protesterade när bara ett parti fanns kvar?'],['Aldrig, eftersom historien redan var bestämd från början','Fanns det människor som fattade beslut? Kunde de ha valt annorlunda?']],
    ['Vad kunde man göra 1932 som inte gick 1934?','Gör en lista över sådant som skyddar den som säger emot. När försvann varje sak?'],
    'Före 1933 gick det att rösta, skriva och demonstrera mot nazisterna, även om våld förekom. Efter ett halvår var det livsfarligt. Vi vet hur det gick, men människor då kunde inte vara säkra. Det bör man minnas när man bedömer dem.')
];

omrade({ arskurs:'8', amne:'historia', omrade:'imperialism-och-varldskrig-cirka-1850-1950', namn:'Imperialism och världskrig, cirka 1850–1950',
  vadKanDu:[
    { del:'historia-ak8-forsta-varldskriget', spar:1, uppgift:A1[0] },
    { del:'historia-ak8-diktaturer-vaxer-fram', spar:1, uppgift:B1[2] },
    { del:'historia-ak8-forsta-varldskriget', spar:2, uppgift:A2[3] },
    { del:'historia-ak8-forsta-varldskriget', spar:2, uppgift:A2[6] },
    { del:'historia-ak8-diktaturer-vaxer-fram', spar:2, uppgift:B2[0] },
    { del:'historia-ak8-forsta-varldskriget', spar:3, uppgift:A3[2] },
    { del:'historia-ak8-diktaturer-vaxer-fram', spar:3, uppgift:B3[1] },
    { del:'historia-ak8-diktaturer-vaxer-fram', spar:3, uppgift:B3[5] }
  ],
  delar:{
    'historia-ak8-forsta-varldskriget':{
      titel:'Första världskriget',
      forklaring:[
        'Första världskriget började sommaren 1914 och slutade i november 1918. Den [[utlösande orsaken|utlösande orsak]] var att en ärkehertig från Österrike-Ungern sköts i Sarajevo. De [[bakomliggande orsakerna|bakomliggande orsak]] var äldre: [[allianser|allians]], [[nationalism]], många vapen och kamp om [[kolonier|koloni]].',
        'Allianser är löften mellan länder om att hjälpa varandra i krig. De gjorde att konflikten spred sig. Historiker är oense om vem som bar det största ansvaret.',
        'Miljoner människor från kolonier i Asien och Afrika drogs in som soldater eller arbetare. Hemma i länderna tog många kvinnor över arbeten som män hade haft.',
        'Sverige var [[neutralt|neutral]] och stred inte. Ändå blev det ont om mat, och staten införde [[ransonering]]. År 1919 skrevs fredsavtalet i Versailles. Gamla riken föll, och nya länder bildades.'
      ],
      exempel:{ titel:'Exempel: orsaker till en strejk', steg:[
        'Fråga: varför började arbetarna i en fabrik att strejka en måndag? (skrivet för övningen)',
        'Vad hände precis innan? På fredagen sade chefen upp en arbetare. Det är den utlösande orsaken.',
        'Vad hade pågått länge? Lönerna var låga och luften dålig. Det är bakomliggande orsaker.',
        'Prova: hade det blivit strejk om bara det ena hade hänt? Troligen inte.',
        'Slutsats: en bra förklaring tar med båda sorterna. Så kan man också tänka om 1914.'
      ] },
      ord:{
        'allians':'Ett avtal där länder lovar att hjälpa varandra, ofta i krig.',
        'nationalism':'Idén att den egna nationen är viktigast.',
        'koloni':'Ett område som styrs av ett annat land, ofta långt bort.',
        'utlösande orsak':'Det som sätter i gång en händelse.',
        'bakomliggande orsak':'Något som har funnits länge och gör en händelse möjlig.',
        'neutral':'Att inte ta ställning för någon sida i ett krig.',
        'ransonering':'Staten bestämmer hur mycket var och en får köpa när något inte räcker.',
        'front':'Området där arméerna strider mot varandra.',
        'självstyre':'När ett område får bestämma över sig självt.',
        'tsar':'Rysslands kejsare.',
        'spannmål':'Säd, till exempel vete och råg.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{
        uppgift:'Första världskriget påverkade också dem som inte stred. Välj två grupper, till exempel kvinnor i fabriker, familjer i Sverige eller människor i kolonierna. Förklara hur kriget förändrade livet för dem. Jämför sedan grupperna: vad var lika, och vad skilde sig åt? Skriv 6–8 meningar.',
        checklista:['Jag skriver om två grupper som inte stred.','Jag förklarar varför kriget förändrade deras liv.','Jag skriver vad som var lika och vad som var olika.','Jag har skrivit 6–8 meningar.'],
        exempel:'För kvinnor i Storbritannien betydde kriget att … Det berodde på att … I Sverige däremot …',
        modell:{
          1:'Jag har valt kvinnor i Storbritannien och familjer i Sverige. Många kvinnor började arbeta i fabriker. Det berodde på att männen var vid fronten. Familjer i Sverige fick mindre bröd, för fartygen kom inte fram. Båda grupperna fick en ny vardag fast de inte stred. Men kvinnorna fick nya arbeten, medan familjerna mest fick det sämre.',
          2:'Jag jämför kvinnor i brittiska fabriker med familjer i svenska städer. När männen reste till fronten behövde fabrikerna ny personal. Därför fick många kvinnor arbeten som de inte hade fått förut. I Sverige stördes handeln, och staten började ransonera bröd. Familjerna fick stå i kö och ändå gå hungriga. Lika var att kriget styrde vardagen långt från fronten. Olika var att kvinnorna också kunde vinna något, nämligen egen lön.',
          3:'Kriget nådde människor som aldrig såg en front. I Storbritannien fick kvinnor arbeten i fabriker, eftersom männen var borta. De fick egen lön, men den var ofta lägre än männens. Arbetare från Kina reste i stället till Europa för att bygga och gräva. Båda grupperna behövdes för att kriget skulle kunna fortsätta. Efter kriget glömdes deras insats ofta bort, och många kvinnor förlorade sina arbeten. Skillnaden var att kvinnorna fanns i sitt eget land och kunde kräva mer där. Arbetarna från Kina var långt hemifrån och hade mindre möjlighet att påverka.'
        }
      }
    },
    'historia-ak8-diktaturer-vaxer-fram':{
      titel:'Diktaturer växer fram',
      forklaring:[
        'I en [[diktatur]] har en person eller ett parti all makt. Folket kan inte rösta bort dem som styr. Efter första världskriget blev flera länder i Europa diktaturer. Många människor var fattiga, arga eller rädda, och en del lyssnade på ledare som lovade ordning.',
        'I Sovjetunionen styrde [[kommunistpartiet|kommunism]]. Staten tog över fabriker och jord, och Stalin lät fängsla och döda människor. I Italien styrde Mussolini med [[fascism]]. Nationen och ledaren skulle stå över den enskilda människan, och motståndare slogs ner.',
        'I Tyskland fick Hitler makten 1933. [[Nazismen|nazism]] brukar räknas som en form av fascism. Den bygger på hat mot judar och på falska idéer om raser. Judar, romer, politiska motståndare och andra började förföljas.',
        'Länderna var olika, men mycket gick till på liknande sätt. Först tystades kritiken, sedan förbjöds andra partier. Många blev rädda. Ändå fanns det i alla länderna människor som gjorde [[motstånd]].'
      ],
      exempel:{ titel:'Exempel: är det här ett hot mot demokratin?', steg:[
        'En regering i ett påhittat land vill själv få avskeda domare när den vill.',
        'Fråga 1: Vem får mer makt? Regeringen.',
        'Fråga 2: Vem förlorar skydd? Den som har blivit orättvist behandlad av regeringen.',
        'Fråga 3: Går det att ändra tillbaka? Chansen blir mindre när ingen vågar döma emot regeringen.',
        'Slutsats: ja, förslaget hotar demokratin, även om landet fortfarande har val.'
      ] },
      ord:{
        'diktatur':'Ett land där en person eller ett parti har all makt och inte kan röstas bort.',
        'kommunism':'En idé om att fabriker, jord och andra tillgångar ska ägas gemensamt. I Sovjetunionen blev det en diktatur där partiet styrde.',
        'fascism':'En idé som sätter nationen och en stark ledare över demokrati och människors frihet.',
        'nazism':'Brukar räknas som en form av fascism. Den bygger på hat mot judar och falska idéer om raser.',
        'antisemitism':'Hat och fördomar mot judar.',
        'motstånd':'Att kämpa emot dem som styr, öppet eller i hemlighet.',
        'parlament':'De folkvalda som beslutar om lagar. I Sverige heter det riksdagen.',
        'syndabock':'Någon som får skulden för något som den inte har gjort.',
        'bolsjevik':'Medlem i Lenins parti, som tog makten i Ryssland 1917.',
        'konservativ':'Någon som vill bevara det som finns och ändra samhället långsamt.',
        'folkvald':'En person som har fått sin uppgift genom ett val.'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{
        uppgift:'I det påhittade landet Talvia har en ledare precis vunnit ett val. Nu vill ledaren göra två saker: stänga en tidning som har kritiserat regeringen och skjuta upp nästa val i fem år. Ledaren säger att landet behöver lugn. Förklara varför förslagen är farliga för demokratin. Jämför med något som hände i Tyskland, Italien eller Sovjetunionen. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad som är farligt med båda förslagen.','Jag jämför med ett exempel från historien.','Jag skriver vad som skiljer eller vad som kan stoppa ledaren.','Jag har skrivit 6–8 meningar.'],
        exempel:'Om tidningen stängs får folk inte veta … Något liknande hände i …',
        modell:{
          1:'Förslagen är farliga för demokratin. Om tidningen stängs får folk inte veta vad regeringen gör fel. Om valet skjuts upp kan folket inte byta ledare. I Tyskland försvann pressfriheten snabbt efter att Hitler fick makten. Några månader senare var alla andra partier förbjudna. Därför måste folk i Talvia protestera nu.',
          2:'Ledaren har vunnit ett val, men det ger inte rätt att ta bort demokratin. En stängd tidning kan inte berätta om fel som regeringen gör. Utan ett nytt val kan folket inte rösta bort ledaren. I Italien ändrade Mussolini först vallagen. Sedan förbjöds de andra partierna. Det visar att ett steg ofta leder till nästa. En skillnad är att Talvia fortfarande har andra partier, så de kan rösta nej till förslagen.',
          3:'Ledaren säger att landet behöver lugn, men lugn kan också betyda att ingen vågar säga emot. Om tidningen stängs försvinner den som granskar makten. Om valet skjuts upp försvinner folkets möjlighet att byta ledare. Tillsammans är förslagen farligare än vart och ett för sig. I Tyskland 1933 togs pressfriheten bort först, och efter några månader fanns bara ett parti. Talvia är inte Tyskland, och det är inte säkert att det går likadant. Men historien visar att det är säkrast att säga ifrån tidigt. Domstolar, andra partier och vanliga medborgare kan fortfarande stoppa förslagen.'
        }
      }
    }
  } });
})();
/* === SLUT: imperialism-och-varldskrig-cirka-1850-1950 === */

/* === OMRÅDE: demokratisering-och-okad-globalisering-cirka-1900-till-nutid === */
/* Historia åk 8: Demokratisering, cirka 1900 till nutid. Årtal: riksdagen.se. Valdeltagande: SCB. */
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

const NAMN = TEXT('En lista på köksbordet (skriven för övningen)',
  'År 1913. Signe är tolv år och följer med moster Klara från dörr till dörr. Klara arbetar på en tvättinrättning och har en lista med tomma rader. Den som vill att kvinnor ska få rösta kan skriva sitt namn.',
  'I det första köket skriver tre kvinnor under direkt. I det andra säger en granne: ”Min man sköter politiken.” Klara svarar: ”Betalar du inte skatt på din lön? Då ska du väl få säga vad pengarna går till.” Grannen tänker länge. Sedan tar grannen pennan.');
const MOTE = TEXT('Debatten i skolsalen, 1912 (skriven för övningen)',
  'I kväll var skolsalen full. Handlaren Bergström talade först. ”Hemmet är kvinnans plats”, sade Bergström. ”Dessutom är de flesta kvinnor inte intresserade av politik. Ge dem rösträtt, och de stannar ändå hemma på valdagen.”',
  'Lärarinnan Ek svarade. ”Jag undervisar sextio barn och betalar skatt. Lagarna om skolan gäller mig. Ändå får jag inte vara med och välja dem som skriver lagarna. Och i vår förening har vi fler medlemmar för varje år.”',
  'En bonde längst bak reste sig. ”Jag är inte emot det”, sade bonden. ”Men låt oss vänta. Männen har just fått rösta. Vi vet inte hur det går än.”',
  'Då ropade någon: ”Vänta har vi gjort i trettio år!” En del skrattade, andra buade. Mötet slutade utan beslut.');

const S1 = [
  V('Före 1921 krävde många att rösträtten skulle vara ”allmän och lika”. Vad betyder ordet lika här?', 'Att varje persons röst räknas lika mycket',
    [['Att alla måste rösta på samma parti i valet','Vad är ett val till för, om alla måste rösta likadant?'],['Att lika många män som kvinnor måste rösta','Kan man tvinga ett visst antal att gå och rösta? Vad är det som ska vara lika?']],
    ['Vad hade hänt om en rik person fick tio röster och en fattig fick en?','Allmän handlar om vilka som får rösta. Vad handlar då lika om?'],
    'Allmän betyder att alla vuxna får vara med. Lika betyder att ingen har fler röster än någon annan. Det var inte självklart förut. I kommunala val kunde den med hög inkomst ha många röster.'),
  N('Från 1909 kunde den med hög inkomst få upp till 40 röster i kommunala val. I en by har en fabrikör 40 röster. Byns 28 arbetare har en röst var (skrivet för övningen). Hur många röster mer har fabrikören än alla arbetarna ihop?', 12,
    [[39,'Du har jämfört med en enda arbetare. Hur många arbetare finns det?'],[68,'Du har lagt ihop rösterna. Vad frågar man efter när det står ”mer än”?'],[22,'Kontrollera räkningen. Hur långt är det från 28 till 40?']],
    ['Hur många röster har de 28 arbetarna ihop?','Jämför arbetarnas röster med fabrikörens. Hur stor är skillnaden?'],
    'Arbetarna har 28 röster ihop. 40 − 28 = 12 fler för fabrikören. En enda person kunde alltså bestämma mer än alla arbetare i byn. Därför krävde många inte bara rösträtt utan också lika rösträtt.'),
  V('Omkring år 1900 användes parollen ”En man – ett gevär – en röst”. En paroll är en kort uppmaning. Vad ville de som ropade den säga?', 'Den som måste försvara landet ska få vara med och bestämma.',
    [['Den som har ett eget gevär ska få fler röster än andra.','Hur många röster står det i parollen? Vem fick geväret av staten?'],['Den som vill rösta ska först ta med sitt gevär till valet.','Är det gevär i vallokalen de vill ha? Vad jämför parollen?']],
    ['Vad var unga män tvungna att göra för staten?','Tänk på plikter och rättigheter. Vilken plikt nämns, och vilken rättighet?'],
    'Män måste göra militärtjänst, men många av dem fick inte rösta. Parollen sade att plikter ska ge rättigheter. Den hade också en svaghet: den nämnde inte kvinnorna, som hade andra plikter.'),
  O('En förening vill ändra lagen om rösträtt. Ordna det den gör.', ['Riksdagen röstar om förslaget.','De lämnar listorna med namn till politiker i Stockholm.','Några personer startar en förening i sin stad.','Medlemmarna går runt och ber folk skriva på en lista.'], 'CDBA',
    ['Vad måste finnas innan medlemmar kan gå runt?','Går det att lämna in listor som inte är skrivna? Vad ligger då före?'],
    'Först startas föreningen (C). Medlemmarna samlar namn (D), listorna lämnas in (B) och riksdagen röstar (A). Den som inte fick rösta kunde alltså ändå påverka. Det krävde mycket arbete och gav inte alltid resultat direkt.', 'Gå baklänges från omröstningen. Vad måste ha hänt precis före den?'),
  V('Läs texten. Vilket skäl för rösträtt använder Klara?', 'Den som betalar skatt bör få bestämma om pengarna.',
    [['Den som är gift bör få rösta i sin mans ställe.','Vem säger något om sin man: Klara eller grannen?'],['Den som arbetar på en tvättinrättning vet mest om politik.','Säger Klara att någon vet mer än andra? Vad frågar Klara om lönen?']],
    ['Vad frågar Klara grannen om?','Leta efter orden skatt och pengar. Vad tycker Klara att de ska leda till?'],
    'Klara kopplar ihop en plikt och en rättighet: betalar man skatt ska man få påverka. Det var ett vanligt argument. Klara utgår dessutom från grannens egen vardag i stället för att bara tala om lagar.', NAMN),
  T('Föreningen för kvinnors rösträtt gick från dörr till dörr och bad folk skriva under. År 1913 hade den fått 351 454 underskrifter. Vad kallas det när man samlar underskrifter för ett krav? Skriv ett ord.', 'namninsamling', ['namninsamlingen','en namninsamling','namnlista','namninsamlingar','namn insamling','petition','underskriftsinsamling','underskriftsinsamlingen','en underskriftsinsamling'],
    [['demonstration','I en demonstration går folk ut på gatan. Vad kallas det när de skriver under på ett papper?'],['omröstning','I en omröstning väljer man mellan ja och nej. Vad samlade föreningen in?']],
    ['Vad är det man skriver på en sådan lista?','Sätt ihop det med ordet insamling.'],
    'Det kallas namninsamling. Den visade politikerna hur många som stod bakom kravet. Det var ovanligt många underskrifter. Riksdagen sade ändå nej flera gånger till.', 'Vad är det man skriver när man skriver under? Vad gör föreningen med dem?'),
  N('I valet 1921 fick kvinnor rösta till riksdagen för första gången. Antalet som fick rösta ökade från 1 200 000 till 3 200 000. Med hur många personer ökade antalet?', 2000000,
    [[4400000,'Du har lagt ihop talen. Hur räknar man ut en ökning?'],[200000,'Kontrollera antalet nollor. Hur många miljoner skiljer det?'],[2,'Du menar kanske 2 miljoner. Hur skriver man det med alla siffror?']],
    ['Hur mycket större är det andra talet?','Räkna i miljoner först: 3,2 − 1,2. Skriv sedan ut alla nollor.'],
    '3 200 000 − 1 200 000 = 2 000 000 personer. De flesta av dem var kvinnor. Fler än varannan väljare hade alltså aldrig röstat till riksdagen förut. Siffrorna kommer från SCB.', { unit:'personer' }),
  V('Fattigvård var pengar från kommunen till den som inte klarade sig själv. Fram till 1945 kunde den som fick fattigvård förlora sin rösträtt. Vem drabbades mest av regeln?', 'En arbetare som blev sjuk och inte kunde försörja sig',
    [['En fabriksägare som betalade hög skatt till kommunen','Behövde fabriksägaren få pengar av kommunen?'],['En ung person som inte hade fyllt tjugoett år ännu','Den personen fick inte rösta av en annan orsak. Vilken?']],
    ['Vilka behövde söka hjälp hos kommunen?','Det fanns ingen riktig sjukförsäkring för alla. Vad hände den som inte kunde arbeta?'],
    'Den som hade det sämst förlorade också sin röst. Just de människorna hade stort behov av att påverka lagarna. Regeln togs bort 1945. Då blev rösträtten något man har, inte något man måste förtjäna.'),
  V('Riksdagen hade två delar, första och andra kammaren. Båda måste säga ja till en ny lag. År 1912 sade andra kammaren ja till rösträtt för kvinnor, och första kammaren sade nej. Vad hände med förslaget?', 'Det föll, och kvinnorna fick vänta.',
    [['Det gick igenom med ett ja.','Hur många kammare måste säga ja?'],['Det delades, så att hälften fick rösta.','Kan en lag gälla till hälften? Vad krävdes av båda kamrarna?']],
    ['Vad krävdes för att en ny lag skulle gälla?','Hur många ja fick förslaget? Räcker det?'],
    'Det behövdes två ja, men det blev bara ett. I första kammaren satt många rika och konservativa män. De kunde stoppa ändringar som andra kammaren ville ha. Därför handlade kampen också om hur riksdagen valdes.')
];
const S2 = [
  N('Ingrid är född i mars 1952. Från och med 1969 fick den som hade fyllt 19 år rösta. Riksdagsval hölls i september 1970, 1973 och 1976. Vilket år fick Ingrid rösta för första gången?', 1973,
    [[1970,'Hur gammal är Ingrid i september 1970? Räcker det?'],[1971,'Då fyller Ingrid 19 år. Men hölls det något val det året?'],[1976,'Fick Ingrid rösta i något val före 1976? Hur gammal är Ingrid 1973?']],
    ['Vilket år fyller Ingrid 19?','Räkna ut Ingrids ålder vid varje val. Vilket är det första där åldern räcker?'],
    'Ingrid fyller 19 år 1971. I valet 1970 är Ingrid 18 år och får inte rösta. Nästa val är 1973. Rösträttsåldern har sänkts flera gånger: från 23 till 21 år 1945 och sedan i steg till 18 år 1975.', { unit:'år', instr:'Skriv årtalet.' }),
  V('För att ändra en grundlag krävs två likadana beslut i riksdagen, med ett val emellan. Rösträtten för kvinnor beslutades 1919 och igen 1921. Vad är tanken med valet emellan?', 'Folket ska hinna säga sitt innan ändringen blir klar.',
    [['Politikerna ska få mer tid att skriva om lagens text.','De två besluten ska vara likadana. Kan texten då skrivas om? Vem får säga sitt i ett val?'],['Kvinnorna ska få prova att rösta en gång först.','Fick kvinnor rösta till riksdagen innan det andra beslutet?']],
    ['Vem kan byta ut politikerna mellan de två besluten?','Vad kan väljarna göra om de ogillar det första beslutet?'],
    'Grundlagarna är landets viktigaste lagar. De ska inte kunna ändras hastigt av dem som råkar ha makten. Regeln skyddar demokratin. Här gjorde den också att kvinnor fick vänta ytterligare två år.'),
  O('Olika grupper fick rösta till riksdagen vid olika tid. Ordna från den första till den sista.', ['Kvinnor','Vuxna som enligt en domstol inte fick styra sitt eget liv','Män som inte ägde något men betalade skatt','Människor som fick hjälp av fattigvården'], 'CADB',
    ['Vilken grupp fick rösta genom reformen 1909?','Två grupper fick vänta till efter 1921. Den ena fick vänta till 1989. Vilken grupp talades det minst om?'],
    'Reformen 1909 gällde män (C). Kvinnor röstade första gången 1921 (A). Den som fick fattigvård fick rösta från 1945 (D). De som en domstol hade stoppat fick vänta till 1989 (B). Rösträtten blev alltså inte klar på en gång, utan i steg.', 'Börja med gruppen från 1909 och sluta med den från 1989. Vilka är kvar?'),
  V('Tabellen visar när kvinnor fick rösta till parlamentet i fyra länder. Vilken slutsats går att dra?', 'Sverige var sist av de fyra länderna.',
    [['Sverige hade minst antal kvinnor av de fyra.','Finns det någon uppgift om hur många kvinnor som bodde där?'],['Finland hade det bästa styret av de fyra.','Säger ett årtal för rösträtt allt om hur ett land styrs?']],
    ['Vad visar siffrorna i tabellen?','Ordna årtalen. Vad kan du säga säkert utan att gissa?'],
    'Tabellen visar årtal, inte orsaker. Att Sverige var sist går att se. Varför måste man undersöka på annat sätt. De svenska kvinnorna använde ofta grannländerna som argument: det hade ju fungerat där.',
    TABELL('Rösträtt för kvinnor', ['Land','År'], [['Finland','1906'],['Norge','1913'],['Danmark','1915'],['Sverige','1921']])),
  V('Läs texten. Bonden längst bak är inte emot rösträtt för kvinnor. Hur kan bondens inlägg ändå hjälpa motståndarna?', 'Den som vill vänta ser till att inget ändras nu.',
    [['Bonden håller med Bergström om att hemmet är kvinnans plats.','Vad säger bonden allra först?'],['Bonden får mötet att rösta nej till förslaget.','Hur slutade mötet?']],
    ['Vad händer med lagen om alla gör som bonden säger?','Jämför med Bergström: de har olika åsikter. Men blir resultatet olika den kvällen?'],
    'Ett ”inte än” ger samma resultat som ett nej så länge väntan pågår. Därför blev någon i salen arg. Men bonden kan också övertygas, till skillnad från den som är emot. För föreningen var sådana personer viktiga.', MOTE),
  V('I maj 1902 strejkade mer än 120 000 arbetare i några dagar. De krävde rösträtt. Varför valde de att strejka i stället för att rösta fram nya politiker?', 'Många av dem hade ingen röst att använda.',
    [['Det var förbjudet att ha åsikter om riksdagen.','Kunde de visa sin åsikt genom att strejka? Vad var det de inte kunde göra?'],['De ville bara ha högre lön.','Vad står det att de krävde?']],
    ['Vilka fick rösta till riksdagen år 1902?','Vad kan den göra som inte får rösta men som behövs på en arbetsplats?'],
    'År 1902 krävdes en viss inkomst eller egendom för att få rösta. Strejken visade att samhället stannade utan arbetarna. Riksdagen sade nej den gången. Men frågan gick inte längre att gömma undan.'),
  T('Den som är vuxen enligt lagen får själv skriva avtal och bestämma över sina pengar. Gifta kvinnor i Sverige blev det först 1921. Vad är personen då? Skriv ett ord.', 'myndig', ['myndiga','är myndig','myndigt'],
    [['självständig','Det är nästan samma sak. Men lagen har ett eget ord, som också används när man fyller 18. Vilket?'],['fri','Lagen har ett bestämt ord för detta. Vad blir du när du fyller 18?']],
    ['Vad säger man att en person blir på sin 18-årsdag?','Ordet börjar på m och finns gömt i ordet myndighet.'],
    'Personen är myndig. Före 1921 bestämde mannen i lagens ögon över sin fru. Samma år fick alltså kvinnor rösta till riksdagen, och gifta kvinnor blev myndiga. De två frågorna hängde ihop.', 'Vad blir man när man fyller 18 år?'),
  V('I valet 1921 röstade 47 procent av kvinnorna och 62 procent av männen. Vilken förklaring är rimligast?', 'Många kvinnor hade fått lära sig att politik inte var för dem.',
    [['De flesta kvinnor fick fortfarande inte rösta till riksdagen.','Vad var det som ändrades just 1921?'],['Det fanns färre kvinnor än män i Sverige år 1921.','Siffrorna visar andelen i varje grupp. Ändras en andel av att gruppen är större eller mindre?']],
    ['Vad hade kvinnor fått höra om politik i hundra år?','En vana tar tid att skapa. Vad talar för det, om man jämför med senare val?'],
    'Den som länge har stängts ute behöver tid. Många kvinnor hade dessutom barn att passa på valdagen. År 1960 var skillnaden nästan borta. I valet 2018 röstade 89 procent av kvinnorna och 88 procent av männen. Det visar att det handlade om samhället, inte om att kvinnor var annorlunda.'),
  V('En del motståndare sade: ”Den som betalar mer skatt ska få bestämma mer.” Hur svarar man bäst på det argumentet?', 'Lagarna gäller alla, så alla bör få vara med och välja.',
    [['De rika betalade ingen skatt, så argumentet är påhittat.','Stämmer det att de inte betalade? Går det att svara utan att hitta på?'],['De som säger så är dumma, så man behöver inte svara.','Blir en motståndare övertygad av det? Vad är fel med själva tanken?']],
    ['Vilka måste följa lagarna: bara de som betalar mycket skatt?','Ett bra svar går på tanken, inte på personen. Vilket svar gör det?'],
    'Motståndarna menade att den som bidrar med mest pengar bör styra dem. Svaret visar att lagar handlar om mer än pengar: skola, arbete och krig. Den som drabbas av besluten har också rätt att påverka dem.')
];
const S3 = [
  N('I en stad 1921 får 3 000 kvinnor och 2 000 män rösta (skrivet för övningen). 47 procent av kvinnorna och 62 procent av männen röstar. Hur många fler kvinnor än män röstar i staden?', 170,
    [[1000,'Så många fler kvinnor fick rösta. Men hur många gjorde det?'],[2650,'Så många röstade tillsammans. Hur stor är skillnaden?'],[15,'Det är skillnaden i procent. Hur många personer är det i varje grupp?']],
    ['Hur många är 47 procent av 3 000?','Räkna ut antalet för varje grupp först. 1 procent av 3 000 är 30.'],
    '0,47 · 3 000 = 1 410 kvinnor. 0,62 · 2 000 = 1 240 män. Skillnaden är 170. En mindre andel av kvinnorna röstade, men de blev ändå fler, för gruppen var större. Andel och antal är alltså olika saker.'),
  V('Reformen 1909 kallades ”allmän rösträtt för män”. En man som fick fattigvård, inte hade betalat sin skatt eller inte hade gjort värnplikt fick ändå inte rösta. Vad visar det om ordet allmän?', 'Det användes om en grupp, fast många i den stängdes ute.',
    [['Det betydde samma sak som i dag, alltså alla vuxna i landet.','Fick kvinnor rösta genom reformen 1909? Fick alla män det?'],['Det var ett hemligt ord som bara politikerna förstod då.','Ordet stod i tidningar. Är problemet att det var hemligt eller att det lovade för mycket?']],
    ['Vilka räknades in i ”alla”, och vilka räknades inte?','Jämför namnet på reformen med reglerna. Var stämmer de inte överens?'],
    'Ordet lät större än det var. För dem som skrev det var det kanske självklart att en del inte räknades. Ord som alla och folket kan alltså gömma vilka som saknas. Det bör man tänka på i äldre texter.'),
  V('Läs texten. Bergström påstår att kvinnor inte är intresserade av politik. Vad i texten talar starkast emot det?', 'Att föreningen får fler medlemmar för varje år',
    [['Att det är många barn i lärarinnan Eks klass','Säger antalet barn något om intresset för politik?'],['Att mötet slutar utan att man har fattat beslut','Vad säger det om kvinnors intresse? Kunde mötet besluta om lagen?']],
    ['Vad skulle man se om kvinnor verkligen var ointresserade?','Leta efter ett faktum om vad kvinnor gör, inte om vad någon tycker.'],
    'Den som är ointresserad går inte med i en förening. Bergström har ett påstående, men Ek har något som går att kontrollera. Bergström kan ändå svara att de flesta inte är med. Därför behövs siffror för hela landet.', MOTE),
  V('Redan 1862 fick ogifta kvinnor som betalade skatt rösta i kommunala val. Gifta kvinnor fick det inte. Vad visar det?', 'Att inte bara kön utan också pengar och äktenskap spelade roll',
    [['Att alla kvinnor i Sverige var utan röst fram till 1921','Vad fick en del kvinnor göra från 1862?'],['Att gifta kvinnor tyckte att kommunala val var onödiga','Fick de välja själva? Vem bestämde över en gift kvinnas pengar då?']],
    ['Vad skiljer en ogift kvinna med egen inkomst från en gift kvinna, enligt lagen på den tiden?','Pröva förklaringarna: räcker det att säga ”kvinnor fick inte rösta”?'],
    'En gift kvinna var inte myndig, och mannen styrde i regel över pengarna. Därför räknades hon inte som skattebetalare. Den ogifta räknades. Därför är det för enkelt att säga att kvinnor saknade röst före 1921. Det beror på vilka kvinnor och vilket val man menar.'),
  O('Ordna stegen på vägen till kvinnors rösträtt i Sverige. Tänk på hur stödet växer.', ['De två kamrarna är oense, och förslaget faller.','Båda kamrarna säger ja, men beslutet måste upprepas.','En enda riksdagsman föreslår rösträtt för kvinnor och får nej.','Kvinnor bildar en förening i hela landet som driver frågan.'], 'CDAB',
    ['När är stödet i riksdagen som minst?','Vad kan ha gjort att en av kamrarna ändrade sig? Vad ligger då mellan det första nejet och det delade beslutet?'],
    'F. T. Borg fick nej 1884 (C). Föreningen LKPR samlade kvinnor i hela landet från 1903 (D). År 1912 var kamrarna oense (A), och 1919 sade båda ja (B). Beslutet upprepades 1921, och samma år hölls valet.', 'Ordna efter hur många i riksdagen som säger ja: en, hälften, de flesta. Var passar föreningen in?'),
  V('I dag diskuteras det ibland om 16-åringar ska få rösta. En del säger nej: ”De vet för lite om politik.” Andra säger ja: ”Lagarna gäller dem också.” Vad är likt debatten för hundra år sedan?', 'Båda sidor använder skäl som också användes då.',
    [['Bara nej-sidan använder ett skäl som fanns redan då.','Vilka skäl hade kvinnor och arbetare för att få rösta? Liknar något av dem ja-sidans skäl?'],['Samma svar måste vara rätt nu, för frågan är densamma.','Vad är olika mellan då och nu? Räcker en likhet för att avgöra frågan?']],
    ['Vad sade motståndarna för hundra år sedan, och vad svarade de som krävde rösträtt?','Pröva ett skäl i taget. Har du mött något liknande från den tiden?'],
    'Skälet om kunskap användes mot arbetare och kvinnor. Skälet om lagarna användes för dem. Men likheten avgör inte vem som har rätt i dag. En skillnad är att en 16-åring får rösta några år senare. Historien ger bra frågor men inga färdiga svar.'),
  V('En lärobok skriver: ”År 1921 gav riksdagen kvinnorna rösträtt.” Vad gömmer den formuleringen?', 'Att kvinnor själva hade kämpat för den i många år',
    [['Att riksdagen inte hade något med beslutet att göra','Vem fattade beslutet 1919 och 1921?'],['Att kvinnor i Sverige inte fick rösta det året','När röstade kvinnor till riksdagen första gången?']],
    ['Vem är det som gör något i meningen?','Skriv om meningen så att den börjar med ”Kvinnor”. Vad får du veta då?'],
    'Meningen är sann, men den låter som om rösträtten var en present. Vem som får vara den som gör något påverkar hur vi förstår historien. En bättre mening nämner både rörelsen och beslutet.'),
  V('En elev vill veta hur motståndarna i riksdagen motiverade sitt nej 1912. Vilken källa är bäst?', 'Riksdagens protokoll från debatten, där talen skrevs ner',
    [['Ett tal av en ledare för rösträttsrörelsen från samma år','Vem beskriver motståndarna där? Kan det påverka hur skälen låter?'],['En film från vår tid om de första kvinnorna i riksdagen','När gjordes filmen, och vem handlar den om?']],
    ['Vem är det eleven vill höra: motståndarna eller någon som berättar om dem?','Jämför källorna: när kom de till, och vem är det som talar?'],
    'I protokollet står motståndarnas egna ord från samma dag. Talet från rörelsen är också en bra källa, men till hur rörelsen själv tänkte.'),
  V('År 1945 fick de som levde på fattigvård rösta. År 1989 fick de som hade varit omyndigförklarade det. Vilken tanke hade segrat?', 'Rösträtten är en rättighet som man inte ska behöva förtjäna.',
    [['Rösträtten är en belöning till den som har skött sig i arbetet.','Hade de här grupperna fått rösta med den regeln?'],['Rösträtten är en plikt, och den som inte röstar får ett straff.','Straffas man i Sverige om man inte röstar?']],
    ['Vad hade grupperna gemensamt innan reglerna ändrades?','Jämför med reglerna 1909: betald skatt, värnplikt. Vad var tanken bakom dem?'],
    'År 1909 måste man visa att man hade gjort sin del. Sedan togs kraven bort ett efter ett. I dag räcker det att vara medborgare och ha fyllt 18 år för att rösta till riksdagen. Vilka som ska räknas diskuteras fortfarande.')
];

omrade({ arskurs:'8', amne:'historia', omrade:'demokratisering-och-okad-globalisering-cirka-1900-till-nutid', namn:'Demokratisering och ökad globalisering, cirka 1900 till nutid',
  vadKanDu:[
    { del:'historia-ak8-rostratt-for-alla', spar:1, uppgift:S1[0] },
    { del:'historia-ak8-rostratt-for-alla', spar:1, uppgift:S1[8] },
    { del:'historia-ak8-rostratt-for-alla', spar:2, uppgift:S2[2] },
    { del:'historia-ak8-rostratt-for-alla', spar:2, uppgift:S2[5] },
    { del:'historia-ak8-rostratt-for-alla', spar:3, uppgift:S3[1] },
    { del:'historia-ak8-rostratt-for-alla', spar:3, uppgift:S3[6] }
  ],
  delar:{
    'historia-ak8-rostratt-for-alla':{
      titel:'Rösträtt för alla',
      forklaring:[
        'År 1900 fick bara en liten del av Sveriges vuxna [[rösta till riksdagen|rösträtt]]. Man måste vara man och ha en viss inkomst eller egendom. Arbetare, kvinnor och fattiga stod utanför.',
        'Många gick samman i [[folkrörelser|folkrörelse]]. De höll möten, samlade namn, strejkade och demonstrerade. Kvinnor bildade föreningen [[LKPR|lkpr]]. Motståndarna sade till exempel att kvinnor hörde hemma i hemmet eller att fattiga visste för lite.',
        'År 1909 fick de flesta män över 24 år rösta till andra kammaren. År 1919 röstade riksdagen ja till att även kvinnor skulle få rösta. Det gällde en [[grundlag]], så beslutet måste upprepas 1921. Samma år röstade kvinnor till riksdagen för första gången.',
        'Men alla var inte med. Kravet på värnplikt försvann 1922. Fångar fick rösta 1937, de som fick [[fattigvård]] 1945 och de som var [[omyndigförklarade|omyndigförklarad]] 1989.'
      ],
      exempel:{ titel:'Exempel: pröva ett gammalt argument', steg:[
        'Argument från tiden: ”Fattiga män ska inte rösta, för de kommer att ta de rikas pengar.”',
        'Vad är talaren rädd för? Att förlora pengar och makt.',
        'Vad tar talaren för givet? Att alla fattiga tycker likadant.',
        'Vad hände sedan? Skatterna höjdes så småningom, men det skedde genom lagar och val.',
        'Slutsats: vi förstår varför talaren var orolig, men oron är inget skäl att stänga ute andra.'
      ] },
      ord:{
        'rösträtt':'Rätten att rösta i val.',
        'folkrörelse':'Många människor som går samman för att förändra något, ofta i föreningar.',
        'lkpr':'Landsföreningen för kvinnans politiska rösträtt, bildad 1903.',
        'grundlag':'En av landets viktigaste lagar. Den ändras med två beslut och ett val emellan.',
        'fattigvård':'Hjälp från kommunen till den som inte kunde försörja sig.',
        'omyndigförklarad':'En vuxen som en domstol hade bestämt inte fick styra över sitt eget liv. Så gör man inte längre.',
        'värnplikt':'Skyldighet att göra militärtjänst.',
        'kammare':'En av riksdagens två delar före 1971.',
        'reform':'En ändring av lagar eller regler i ett samhälle.',
        'argument':'Ett skäl för eller emot något.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'I en insändare, alltså en läsares text i en tidning, står det 1912: ”Kvinnor behöver inte rösta, för deras män röstar åt hela familjen.” (skrivet för övningen) Svara på insändaren. Förklara först hur skribenten tänker. Ge sedan två skäl till att det är fel. Använd minst ett faktum från historien. Skriv 6–8 meningar.',
        checklista:['Jag förklarar hur skribenten tänker.','Jag ger två skäl till att det är fel.','Jag använder minst ett faktum från historien.','Jag har skrivit 6–8 meningar.'],
        exempel:'Skribenten tror att en familj alltid … Men en kvinna kan … Dessutom finns det kvinnor som …',
        modell:{
          1:'Skribenten tror att alla i en familj tycker samma sak. Men en kvinna kan ha en egen åsikt. Då räknas den inte om bara mannen röstar. Dessutom är många kvinnor inte gifta. Vem ska rösta åt dem? Många kvinnor vill rösta, och år 1903 bildade de en egen förening för det.',
          2:'Skribenten ser familjen som en enda röst med mannen som ledare. Det var en vanlig tanke på den tiden. Men man och kvinna kan tycka olika, och då hörs bara den ena. Det andra problemet är alla kvinnor som inte är gifta. De arbetar och betalar skatt men har ingen som röstar åt dem. I Finland har kvinnor fått rösta sedan 1906, och det fungerar. Därför bör varje vuxen ha en egen röst.',
          3:'Skribenten tänker att familjen är en enhet och att mannen vet vad som är bäst för alla. Den tanken stämde med lagen, för gifta kvinnor var inte myndiga 1912. Men att lagen säger så gör den inte rättvis. För det första kan en fru tycka annorlunda än sin man, till exempel om löner eller skola. För det andra glömmer skribenten änkor och ogifta kvinnor, som försörjer sig själva. En del av dem får redan rösta i kommunala val, så de klarar uppenbarligen uppgiften. Dessutom har Finland infört rösträtt för kvinnor utan att familjerna har gått sönder. En röst ska tillhöra en person, inte ett hushåll.'
        }
      }
    }
  } });
})();
/* === SLUT: demokratisering-och-okad-globalisering-cirka-1900-till-nutid === */
