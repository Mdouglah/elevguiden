/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: rattigheter-och-rattsskipning === */
/* Samhällskunskap åk 9: Rättigheter och rättsskipning. Fakta kontrollerade 2026-12-25. */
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

const ONDINA = TEXT('Öppnade kuvert (skriven för övningen)', 'I det påhittade landet Kestria läser polisen breven som lärare skickar. Läraren Ondina märker det när ett kuvert kommer fram öppnat.',
  'Ingen lag tillåter det. Ondina berättar för sin fackförening, som går till domstolen och till en tidning.',
  'Två månader senare säger domstolen att polisen måste sluta.',
  '– Jag trodde att det bara gällde mig, säger Ondina. Men fyrtio lärare hade fått sina brev öppnade.');
const LUM = TEXT('Granskningen av Lumeria (skriven för övningen)', 'Det påhittade landet Lumeria har lovat FN att följa barnkonventionen. Vart femte år lämnar landet en rapport.',
  'Regeringen skriver: ”Alla barn i Lumeria går i skolan.”',
  'En förening skickar en egen rapport: ”I bergen får 300 barn undervisning bara två dagar i veckan. Det finns för få lärare.” Några unga som använder rullstol skickar en film. Den visar att skolbussen inte har någon ramp.',
  'FN:s experter läser allt och frågar ministern.',
  '– Vår siffra gäller barn som är inskrivna, medger ministern.',
  'Experterna skriver fyra råd till Lumeria. De kan inte tvinga landet. Men råden är offentliga, och en tidning trycker dem på första sidan. Nästa vår har skolbussen en ramp.');
const VELD = TEXT('Ska vi handla med Veldor? (skriven för övningen)', 'I det påhittade landet Veldor fängslar regeringen den som startar en förening. I grannlandet Norhaven debatterar man vad man kan göra.',
  'Iben: ”Sluta köpa varor från Veldor. Vår handel ger regeringen pengar. Det vi säger om rättigheter måste betyda något.”',
  'Mattis: ”Då förlorar arbetarna i Veldor sina jobb, och de har inte gjort något fel. Handla, men ställ krav på fabrikerna.”',
  'Safiya, som har flytt från Veldor: ”Fråga föreningarna där vad de vill. När jag bodde i Veldor behövde vi advokater och ett säkert sätt att nå varandra. Ingen frågade oss.”',
  'Debatten slutar utan beslut, men Safiya blir inbjuden till nästa möte.');

const M1 = [
  V('Vilken mänsklig rättighet bryter polisen i Kestria mot?', 'rätten till privatliv',
    [['rätten till utbildning','Är det skolan eller breven som polisen lägger sig i?'],['rätten att rösta fritt','Handlar texten om ett val?']],
    ['Vad gör polisen med breven?','Vad är det som ingen annan ska få se utan lov?'],
    'Den som skickar ett brev ska kunna lita på att andra inte läser det. Privatlivet skyddas både i FN:s förklaring och i Europakonventionen. Undantag måste ha stöd i lag.', ONDINA),
  V('Vad var viktigast för att brevläsningen skulle ta slut?', 'Att domstolen kunde säga nej till polisen',
    [['Att polisen själv valde att berätta om den','Vem upptäckte de öppnade breven?'],['Att Ondina höll saken hemlig för de andra','Vem berättade Ondina för?']],
    ['Vem bestämmer till slut i texten?','Följ stegen: Ondina, fackföreningen, tidningen … Vad kommer sedan?'],
    'Domstolen var fri från polisen och kunde stoppa den. Men den fick veta det för att Ondina, föreningen och tidningen berättade. Skyddet behöver flera delar.', ONDINA),
  T('En person riskerar förföljelse i sitt hemland och flyr till ett annat land. Enligt FN:s förklaring har alla rätt att söka skydd där. Vad kallas ett sådant skydd? Skriv ett ord på fyra bokstäver.', 'asyl', ['asylen','asylrätt','azyl','assyl'],
    [['flykt','Flykten är resan bort från faran. Vad kallas skyddet i det nya landet?'],['hjälp','Det är en sorts hjälp. Men lagen har ett eget ord. Vilket?']],
    ['Vad söker en person som inte kan vara trygg i sitt eget land?','Ordet börjar på as-.'],
    'Det kallas asyl. FN:s förklaring från 1948 säger att alla har rätt att söka asyl från förföljelse. Landet prövar sedan varje persons skäl.', 'Ordet har fyra bokstäver och börjar på as-. Vad söker den som flyr från förföljelse?'),
  V('Mänskliga rättigheter är främst löften från staten till människorna. När är det staten som kränker en rättighet?', 'Ett land förbjuder alla att bilda fackföreningar.',
    [['En granne spelar hög musik mitt i natten.','Är grannen en del av staten?'],['Ett syskon lånar en tröja utan att fråga.','Är det en myndighet som gör det?']],
    ['Vem gör något i varje exempel?','Leta efter ett exempel där de som styr har bestämt det.'],
    'Förbudet kommer från staten och tar bort friheten att gå samman. Grannen och syskonet kan göra fel, men det är en annan sorts problem. Staten ska också skydda människor mot varandra.'),
  V('Miro är på resa i ett land där Miro inte är medborgare. Har Miro några mänskliga rättigheter där?', 'Ja, de gäller alla människor i alla länder.',
    [['Ja, men bara om hemlandet har lovat att hjälpa till.','Är rättigheterna något man får av ett land, eller något man redan har?'],['Nej, de gäller bara för landets egna medborgare.','Vad betyder ordet ”mänskliga”?']],
    ['Vad måste man vara för att ha mänskliga rättigheter?','Ordet beskriver vem som har dem. Står det medborgare eller människa?'],
    'Man har dem för att man är människa. Några få, som att rösta i riksdagsval, är kopplade till medborgarskap. Men skydd mot till exempel godtyckligt fängslande gäller alla.'),
  V('En vallokal har bara en brant trappa. Agnieszka använder rullstol och vill rösta. Vad bör kommunen göra?', 'Välja en lokal där alla kan komma in',
    [['Be några väljare att bära upp rullstolen','Vad händer om ingen kan hjälpa till? Kan Agnieszka då rösta på samma villkor?'],['Låta Agnieszka rösta i en annan kommun','Får Agnieszka då samma möjlighet som grannarna?']],
    ['Vad är det som hindrar Agnieszka: rullstolen eller trappan?','Vad måste ändras för att rätten att rösta ska gälla på riktigt?'],
    'En rättighet på papper räcker inte. Staten och kommunerna måste också ta bort hinder. Det står i FN:s regler om rättigheter för personer med funktionsnedsättning.'),
  O('En person i Europa anser att staten har kränkt en rättighet. Ordna det som händer.', ['Europadomstolen säger att staten gjorde fel, och staten måste följa domen.','Personen går till en domstol i sitt eget land.','Personen klagar hos Europadomstolen.','Landets högsta domstol säger också nej.'], 'BDCA',
    ['Var börjar man: i sitt eget land eller i Europa?','Man måste ha prövat i sitt eget land först. Vilka två rader handlar om det?'],
    'Personen börjar hemma (B) och får nej också högst upp (D). Sedan går klagomålet till Europa (C), och domen kommer (A). Europadomstolen finns i Strasbourg och prövar klagomål mot 46 länder.', 'Vad måste man ha prövat innan man får klaga hos Europadomstolen?'),
  N('FN:s förklaring om de mänskliga rättigheterna kom 1948. Barnkonventionen kom 1989. Hur många år var det mellan dem?', 41,
    [[51,'Pröva: 1948 plus 51. Vilket år blir det?'],[31,'Pröva: 1948 plus 31. Räcker det?'],[59,'Du har nog dragit siffrorna åt fel håll. Hur långt är det från 1948 till 1950?']],
    ['Hur många år är det från 1948 till 1988?','Räkna först hela tiotal och lägg sedan till resten.'],
    '1989 − 1948 = 41. Förklaringen gäller också barn. Men barn behöver mer, till exempel rätten att bli lyssnad på. Därför skrev länderna egna regler för barn.'),
  V('I den påhittade byn Tarn får skolan inte undervisa på byns eget språk. Föräldrar samlar namn, elever skriver till ministern och en advokat hjälper dem. Vilka försvarar rättigheten här?', 'De som själva berörs, tillsammans med andra',
    [['Advokaten ensam, som är den som kan lagarna','Vad gjorde föräldrarna och eleverna?'],['FN, som alltid måste komma dit och hjälpa till','Nämns FN i berättelsen?']],
    ['Vilka gör något i berättelsen?','Räkna upp alla som handlar. Vilka av dem bor i byn?'],
    'Byborna väntar inte på att bli räddade utan driver frågan själva. Advokaten gör dem starkare. Många rättigheter har vunnits så, också i Sverige.')
];
const M2 = [
  V('Varför nöjer sig FN:s experter inte med regeringens rapport?', 'Den som granskas kan utelämna det som inte fungerar.',
    [['Regeringar skriver alltid medvetet falska rapporter.','Var ministerns siffra falsk, eller gällde den något annat?'],['Föreningar har alltid mer rätt än en regering har.','Räcker det att en rapport kommer från en förening?']],
    ['Vad fick experterna veta av de andra som regeringen inte skrev?','Jämför ”går i skolan” med ”två dagar i veckan”.'],
    'Siffran stämde för inskrivna barn men dolde ett problem. Flera källor ger en bredare bild. Också föreningens uppgifter behöver kontrolleras, och därför frågar experterna.', LUM),
  V('Experterna kan inte tvinga Lumeria. Varför fick råden ändå betydelse?', 'De blev kända, och regeringen fick press på sig.',
    [['De var hemliga, och regeringen vågade lyssna.','Var kunde man läsa råden?'],['De var lagar, och regeringen måste lyda dem.','Vad står det om att tvinga?']],
    ['Vad gjorde tidningen?','Vad kan hända med en regering när många får veta vad den borde ändra?'],
    'Offentlig kritik kan påverka väljare, medier och andra länder. Den fungerar bäst där medierna är fria. I ett land utan fria medier hade råden kanske aldrig blivit kända.', LUM),
  V('Orvia och Belmark är påhittade länder. Båda röstade ja till FN:s förklaring. Bara Belmark har anslutit sig till en konvention mot diskriminering. Båda diskriminerar en minoritet. Vad skiljer dem åt?', 'Belmark bryter också mot ett bindande löfte.',
    [['Belmark slipper kritik tack vare konventionen.','Vad har Belmark lovat att göra?'],['Orvia får behandla minoriteten hur som helst.','Vad säger förklaringen om allas lika värde?']],
    ['Vad är skillnaden mellan en förklaring och en konvention?','En av dem är juridiskt bindande för den som ansluter sig. Vilket land gäller det?'],
    'Förklaringen är ett gemensamt mål men ingen lag. Konventionen är bindande. Orvia får ändå kritik, för förklaringen visar vad alla länder borde följa.'),
  V('Vissa rättigheter kräver att staten låter bli något. Andra kräver att staten gör något. Vad passar i den tomma rutan?', 'ordnar skolor',
    [['läser alla elevers brev','Är det något staten ska göra för att skydda en rättighet?'],['låter bli att bygga skolor','Hur ska barnen då få utbildning?']],
    ['Kan alla få utbildning utan att någon ordnar den?','Jämför raderna. Vilka handlar om att låta bli, och vilka om att göra?'],
    'Staten ska ordna skolor men låta bli att läsa brev. En stat kan alltså kränka rättigheter både genom det den gör och genom det den inte gör.',
    TABELL('Vad ska staten göra?', ['Rättighet','Staten …'], [['privatliv','läser inte brev'],['utbildning','?'],['yttrandefrihet','stoppar inte åsikter'],['rättvis rättegång','har fria domstolar']])),
  T('Mänskliga rättigheter gäller för alla människor, överallt och alltid. Vilket ord beskriver det? Rättigheterna är uni…', 'universella', ['universell','universala','universiella','unviersella','universela'],
    [['unika','Unik betyder att det bara finns en. Vilket ord på uni- betyder att något gäller överallt?'],['uniform','Uniform är kläder eller något som ser lika ut. Vilket ord hör ihop med universum?']],
    ['Vilket ord på uni- betyder ”allt som finns”, med stjärnor och planeter?','Gör om det ordet till ett adjektiv i plural.'],
    'Rättigheterna är universella. FN:s förklaring heter på engelska Universal Declaration. Inget land kan säga att de inte gäller där.', 'Ordet är släkt med universum. Hur blir det som adjektiv?'),
  N('En organisation granskade beslut från en myndighet (skrivet för övningen). Ett år bröt 14 procent av besluten mot rätten att få veta skälen. Året efter hade andelen halverats. Då granskades 300 beslut. Hur många av dem var felaktiga?', 21,
    [[42,'Det är 14 procent av 300. Vad hände med andelen?'],[7,'Det är andelen i procent. Hur många beslut är det av 300?'],[150,'Du har halverat antalet beslut. Vad var det som halverades?']],
    ['Vilken är den nya andelen i procent?','Räkna ut 1 procent av 300 och använd den nya andelen.'],
    '14 / 2 = 7 procent. 1 procent av 300 är 3, och 7 · 3 = 21. Det blev bättre efter granskningen, men 21 personer fick fortfarande inte veta varför.'),
  O('Så har rättigheter stärkts i Sverige. Hemlig avlyssning av datatrafik mellan länder kallas signalspaning. Ordna det som hände.', ['Regeringen föreslår starkare regler för signalspaningen.','En svensk organisation klagar på att Sveriges regler skyddar privatlivet för dåligt.','Riksdagen röstar ja till de nya reglerna.','Europadomstolen säger 2021 att reglerna har brister.'], 'BDAC',
    ['Vad måste ha hänt innan en domstol kan döma?','Vem föreslår lagar, och vem beslutar om dem?'],
    'Organisationen klagade (B), domstolen dömde (D), regeringen föreslog (A) och riksdagen beslutade (C). Att en stat kan bli dömd och sedan rätta sig är en del av skyddet.', 'Vem gör vad? Kan regeringen svara på domen innan den har kommit?'),
  V('En tidning vill skriva vilken sjukdom en känd skådespelare har. Skådespelaren säger nej. Yttrandefrihet och privatliv krockar. Vilken bedömning är mest genomtänkt?', 'Läsarna behöver inte veta det, så privatlivet väger tyngst.',
    [['Yttrandefriheten går alltid först, så allt får skrivas.','Finns det någon rättighet som alltid slår ut de andra?'],['Privatlivet går alltid först, så kända får inte granskas.','Vad händer om en minister har gjort något olagligt?']],
    ['Har samhället nytta av att veta just detta?','Pröva ordet ”alltid”. Passar det när två rättigheter krockar?'],
    'När rättigheter krockar vägs de mot varandra i det enskilda fallet. En minister som bryter mot lagen kan behöva granskas. En sjukdom är oftast en privat sak.'),
  V('Institutet för mänskliga rättigheter är en svensk myndighet från 2022. Den undersöker hur Sverige lever upp till rättigheterna. Enligt lagen bestämmer den själv hur arbetet görs. Varför är det viktigt?', 'Den ska kunna kritisera staten utan att bli stoppad.',
    [['Den ska kunna döma politiker till olika straff.','Vem dömer i Sverige: en myndighet eller en domstol?'],['Den ska kunna ändra lagar utan att fråga riksdagen.','Vem beslutar om lagar i Sverige?']],
    ['Vem är det som granskas här?','Vad kan hända om den som granskas får styra granskningen?'],
    'Institutet granskar bland annat staten, trots att det är en statlig myndighet. Därför måste det vara självständigt. Det kan ge råd men inte döma eller stifta lagar.')
];
const M3 = [
  V('Vilken följd oroar Mattis men nämns inte av Iben?', 'Att arbetare utan skuld drabbas först',
    [['Att regeringen i Veldor får mindre pengar','Vem av dem vill att regeringen ska få mindre pengar?'],['Att varorna blir billigare i Norhaven','Säger Mattis något om priser?']],
    ['Vad händer med fabrikerna om ingen köper varorna?','Leta efter personer som Mattis nämner men inte Iben.'],
    'Iben vill inte stödja regeringen. Mattis ser att åtgärden också kan skada dem man vill hjälpa. Båda vill försvara rättigheter men väger följderna olika.', VELD),
  V('Vad tillför Safiya som de andra två inte har tänkt på?', 'Att de som berörs själva ska få säga vad som hjälper',
    [['Att rättigheter är en sak som andra ska låta bli','Vill Safiya att de andra ska sluta bry sig?'],['Att handeln är viktigare för folket än rättigheterna','Tar Safiya ställning för handeln?']],
    ['Vem talar de andra om, och vem talar Safiya om att fråga?','Läs den sista meningen i Safiyas inlägg.'],
    'Iben och Mattis pratar om människorna i Veldor. Safiya påminner om att prata med dem. De vet vilka hinder som finns och tar redan risker för sina rättigheter.', VELD),
  V('En minister i Veldor säger: ”Hur vi behandlar vårt folk är vår sak.” Veldor har anslutit sig till en konvention om rättigheter. Vilket svar är starkast?', '”Ni har själva lovat andra länder att följa reglerna.”',
    [['”Ni är ett litet land och måste lyda de större.”','Är det storleken som avgör vem som har rätt?'],['”Ni bestämmer själva, för det är ni som bor där.”','Hur blir det då med löftet som Veldor har gett?']],
    ['Vad betyder det att ansluta sig till en konvention?','Leta efter ett svar som bygger på något Veldor redan har gått med på.'],
    'Länder styr mycket själva, men en konvention är ett löfte till andra länder. Därför får de fråga och kritisera. Svaret bygger på Veldors eget beslut, inte på makt.'),
  V('Tabellen visar två påhittade länder. En minister i land B säger: ”Få klagomål visar att vi har minst problem.” Vad kan förklara siffran på ett annat sätt?', 'I land B kan det vara farligt att klaga.',
    [['I land B bor det färre människor än i A.','Vad säger tabellen om antalet invånare?'],['I land B prövas klagomålen av domstolar.','Skulle det göra att klagomålen blir färre?']],
    ['Vad krävs för att en person ska våga och kunna klaga?','Tabellen visar klagomål, inte kränkningar. Vad kan ligga mellan de två?'],
    'Få klagomål kan bero på få problem, men också på rädsla eller att ingen tar emot dem. Siffran räcker inte. Man behöver veta om människor kan klaga fritt.',
    TABELL('Klagomål på staten (skrivet för övningen)', ['Land','Invånare','Klagomål'], [['A','5 miljoner','900'],['B','5 miljoner','3']])),
  V('En smittsam sjukdom sprids. Regeringen vill begränsa hur många som får samlas. Vilken begränsning går bäst ihop med mänskliga rättigheter?', 'Den gäller alla i en månad och kan prövas i domstol.',
    [['Den gäller tills vidare, men bara för en minoritet.','Sprids smittan bara i en grupp?'],['Den gäller alla i ett år, och ingen får klaga på den.','Vad händer om regeln är fel och ingen får säga det?']],
    ['Vilka krav bör man ställa på en regel som tar bort frihet?','Pröva varje förslag: Är det lika för alla, tillfälligt och möjligt att granska?'],
    'En del rättigheter får begränsas av viktiga skäl. Men regeln ska ha stöd i lag, behövas, gälla lika och kunna granskas. Annars kan en kris bli en ursäkt för att ta makt.'),
  N('En domstol för rättigheter fick 1 200 klagomål (skrivet för övningen). 85 procent uppfyllde inte villkoren och prövades inte. I två tredjedelar av resten hade staten gjort fel. Hur många fall var det?', 120,
    [[180,'Det är fallen som prövades. I hur stor del av dem hade staten gjort fel?'],[1020,'Det är de som inte prövades. Hur många är kvar?'],[60,'Det är en tredjedel av de prövade. Hur mycket är två tredjedelar?'],[800,'Du har räknat två tredjedelar av alla. Vilka prövades?']],
    ['Hur många procent av klagomålen prövades?','Räkna ut 15 procent av 1 200. Ta sedan två tredjedelar av det.'],
    '15 procent av 1 200 är 180, och två tredjedelar av 180 är 120. Vanliga villkor är att först ha prövat saken i sitt eget land och att klaga i tid.'),
  V('En stat säger: ”Vi ger alla mat, skola och vård. Då behövs ingen yttrandefrihet.” Vad är den starkaste invändningen?', 'Utan den kan ingen berätta när maten eller vården inte räcker.',
    [['Utan den finns det ingen som vill arbeta i skolan eller vården.','Finns det något samband mellan de sakerna?'],['Mat och skola är inga rättigheter, det är bara yttrandefrihet.','Vad säger FN:s förklaring om till exempel utbildning?']],
    ['Hur får staten veta om något inte fungerar?','Tänk på hur en rättighet kan skydda de andra.'],
    'Rättigheterna hänger ihop. Den som får säga vad som är fel kan också kräva mat, skola och vård. Åt andra hållet behövs utbildning för att kunna göra sin röst hörd.'),
  O('Rätten till privatliv kan ha olika starkt skydd. Ordna från svagast skydd till starkast.', ['Rätten står i en lag, men regeringen väljer hur domarna ska döma.','Rätten står i en lag, och fria domstolar kan stoppa regeringen.','En minister säger i ett tal att privatlivet är viktigt. Ingen lag finns.'], 'CAB',
    ['Vad kan den som drabbas göra i varje fall?','Jämför de två raderna om lagar. Vem har sista ordet?'],
    'Ett tal ger inget att hänvisa till (C). En lag är bättre, men inte om regeringen styr domarna (A). Starkast är en lag med fria domstolar (B). Det räcker alltså inte att läsa ett lands lagar.', 'Vad kan man hänvisa till i varje rad? Och vem avgör om lagen har följts?'),
  V('Någon säger: ”Mänskliga rättigheter är ett problem i andra länder, inte i Sverige.” Vilken uppgift talar tydligast emot det?', 'Europadomstolen har dömt att svenska regler hade brister.',
    [['Sverige har anslutit sig till många konventioner.','Visar det att något har gått fel i Sverige?'],['Svenska organisationer arbetar i många andra länder.','Var någonstans finns problemen i det exemplet?']],
    ['Vilken uppgift handlar om ett fel i Sverige?','Att lova något är inte samma sak som att alltid lyckas. Vilken uppgift visar det?'],
    'Domar mot Sverige finns, till exempel om privatliv. Alla länder behöver granskas, också de som ofta följer reglerna. Att felen upptäcks och rättas är en styrka.')
];

omrade({ arskurs:9, amne:'samhallskunskap', omrade:'rattigheter-och-rattsskipning', namn:'Rättigheter och rättsskipning',
  vadKanDu:[
    { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:1, uppgift:M1[3] }, { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:1, uppgift:M1[4] },
    { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:2, uppgift:M2[2] }, { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:2, uppgift:M2[7] },
    { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:3, uppgift:M3[3] }, { del:'samhallskunskap-ak9-manskliga-rattigheter', spar:3, uppgift:M3[6] }
  ],
  delar:{
    'samhallskunskap-ak9-manskliga-rattigheter': {
      titel:'Mänskliga rättigheter i världen',
      forklaring:[
        '[[Mänskliga rättigheter]] gäller alla människor, i alla länder. År 1948 antog [[FN|fn]] en förklaring om dem. Den är ingen lag, men den visar vad alla länder borde följa.',
        'Efter förklaringen har länder skrivit [[konvention]]er. En konvention är bindande för de länder som ansluter sig. Det är [[stat]]en som har ansvaret. Den ska låta bli att kränka rättigheter och se till att de fungerar i verkligheten.',
        'En [[kränkning]] är när rättigheten inte respekteras. Skyddet börjar i det egna landet, med lagar och fria domstolar. I Europa kan man sedan klaga hos [[Europadomstolen|europadomstolen]]. FN granskar länder och ger råd.',
        'Regler räcker inte. Människor, organisationer och medier berättar när något är fel. Ofta är det de som själva har drabbats som driver på förändringen.'
      ],
      exempel:{ titel:'Exempel: Tre frågor om ett fall', steg:[
        'I det påhittade landet Solmark får personer utan fast adress ingen vård på sjukhusen.',
        'Vilken rättighet gäller det? Rätten till hälsa och vård. De behandlas också sämre än andra.',
        'Vem har ansvaret? Staten, för den bestämmer reglerna för sjukhusen.',
        'Vad kan skydda rättigheten? En läkare berättar för en tidning. En förening går till domstol. FN kan ställa frågor till regeringen.',
        'Slutsats: Rättighet, ansvar och skydd är tre frågor som fungerar på alla fall.'] },
      ord:{ 'asyl':'Skydd i ett annat land för den som riskerar förföljelse.', 'mänskliga rättigheter':'Rättigheter som gäller alla människor och som staten ska respektera.', 'fn':'Förenta nationerna, där nästan alla världens länder är med.', 'konvention':'En bindande överenskommelse mellan länder.', 'stat':'Ett land med dess styre: regering, myndigheter och domstolar.', 'kränkning':'När någons rättighet inte respekteras.', 'europadomstolen':'Domstol i Strasbourg som prövar klagomål mot 46 länder i Europa.',
        'europakonventionen':'Överenskommelse från 1950 om rättigheter i Europa. Svensk lag sedan 1995.', 'yttrandefrihet':'Rätten att säga och skriva vad man tycker, inom lagens gränser.', 'diskriminering':'Att någon behandlas sämre, till exempel för sin religion eller en funktionsnedsättning.', 'diktatur':'Styre där folket inte kan välja bort den som har makten.', 'fackförening':'En förening för dem som arbetar. Den förhandlar om löner och villkor.', 'minoritet':'En grupp som är mindre än resten av befolkningen.', 'universell':'Som gäller alla, överallt.', 'godtycklig':'Som sker utan regler eller rimliga skäl.', 'självständig':'Som inte styrs av någon annan.' },
      antal:8, spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{
        uppgift:'I det påhittade landet Astania stänger regeringen av internet i en del av landet veckan före ett val. Förklara vilken rättighet som kränks, vem som har ansvaret och hur rättigheten kan skyddas. Skriv 6–8 meningar.',
        checklista:['Jag säger vilken rättighet det gäller och varför den är viktig.','Jag förklarar vem som har ansvaret.','Jag beskriver minst två sätt att skydda rättigheten.','Jag har skrivit 6–8 meningar.'],
        exempel:'När internet stängs av kan människor inte … Det är … som har ansvaret, för … Ett sätt att skydda rättigheten är …',
        modell:{
          1:'I Astania kränks yttrandefriheten. När internet är avstängt kan människor inte läsa nyheter eller säga vad de tycker. Det är särskilt viktigt före ett val. Regeringen har ansvaret, för det är den som stänger av. Människor kan gå till en domstol i landet. Tidningar i andra länder kan också berätta om det som händer.',
          2:'Regeringen i Astania kränker yttrandefriheten och rätten att få information. Före ett val behöver människor kunna jämföra olika förslag. Nu får en del av landet inte samma möjlighet som resten. Staten har ansvaret, eftersom regeringen har fattat beslutet. En fri domstol i Astania kan säga att beslutet är olagligt. Om landet har anslutit sig till en konvention kan FN också ställa frågor. Då blir problemet känt, och regeringen kan inte gömma det lika enkelt.',
          3:'Avstängningen kränker flera rättigheter på samma gång. Människor kan inte yttra sig, ta emot information eller förbereda sig för ett fritt val. Regeringen kanske säger att den vill stoppa rykten. En begränsning måste ändå ha stöd i lag, vara så liten som möjligt och gå att pröva. Att stänga av allt för alla är mycket mer än så. I landet kan organisationer gå till domstol, om domstolen är fri från regeringen. Utifrån kan FN och andra länder påminna Astania om vad landet har lovat. Starkast blir skyddet när det finns både i landet och utanför.' } }
    }
  }
});
})();
/* === SLUT: rattigheter-och-rattsskipning === */

/* === OMRÅDE: samhallsresurser-och-fordelning === */
/* Samhällskunskap åk 9: Samhällsresurser och fördelning. Fakta kontrollerade 2026-12-25. */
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

const TARTA = TEXT('En tårta går runt (skriven för övningen)', 'I den påhittade kommunen Almvik köper Jens en tårta i Nours bageri. Nour betalar kvarnen för mjöl. Kvarnen betalar lön till Petra.',
  'En del av Petras lön går i skatt till kommunen. Med skatten betalar kommunen lön till lärarna i skolan. En av dem heter Jens.',
  'På fredagen köper Jens en tårta till.',
  'Samma vecka lånar Nour pengar av banken till en ny ugn. Banken kan låna ut för att många sparar där, till exempel Petra.');
const VALO = TEXT('Räntan höjs (skriven för övningen)', 'I det påhittade landet Valoria har priserna stigit med 8 procent på ett år. Centralbanken höjer därför räntan från 2 till 4 procent.',
  'Amadou har en byggfirma och tänkte låna till en ny kran. – Nu väntar jag, säger Amadou.',
  'Familjen Lindahl har ett stort bostadslån. De betalar mer till banken varje månad och köper inga nya möbler. Möbelbutiken sänker priset på sina soffor.',
  'Sigrid har pengar på ett sparkonto och får mer i ränta än förut.',
  'Ett år senare stiger priserna med bara 3 procent. Men Amadou har inte anställt någon ny, och personalen i möbelbutiken får färre timmar.');
const DEB = TEXT('Dåliga tider i Valoria (skriven för övningen)', 'I det påhittade landet Valoria är det lågkonjunktur. Två ekonomer debatterar i radio.',
  'Halima: ”Sänk skatten. Då får hushållen mer kvar och kan handla mer. De vet själva bäst vad de behöver, och det går fort.”',
  'Torsten: ”Låt staten anställa fler i vården och bygga vägar. Då vet vi att pengarna kommer ut. Vid en skattesänkning kan oroliga hushåll spara i stället.”',
  'Halima: ”En väg tar flera år att planera, och staten kan välja fel projekt.”',
  'Torsten: ”Ja, tiden är en nackdel. Men mer vård har alla nytta av.”',
  '– Är ni överens om något? undrar programledaren.',
  '– Att det måste köpas och säljas mer i landet, säger Halima.',
  '– Och att det kostar, säger Torsten. Båda förslagen gör ett hål i statens kassa.');

const E1 = [
  V('Samhällsekonomin har flera delar: hushåll, företag, banker och offentlig sektor. Vilken del är Nours bageri?', 'ett företag',
    [['ett hushåll','Bor man i bageriet, eller säljer man något där?'],['en offentlig sektor','Är det kommunen som driver bageriet?']],
    ['Vad gör bageriet för att få in pengar?','Hushåll arbetar och köper. Vilka tillverkar och säljer?'],
    'Bageriet tillverkar och säljer varor. Det är ett företag. När Nour går hem och handlar mat hör Nour till ett hushåll. Samma person kan alltså ha två roller.', TARTA),
  V('Varför talar man om ett kretslopp i ekonomin?', 'Pengarna går vidare och kommer tillbaka.',
    [['Pengarna tar slut när man har handlat.','Vad gör Nour med pengarna från tårtan?'],['Pengarna stannar hos den som säljer.','Behåller Nour alla pengar i bageriet?']],
    ['Var börjar och slutar pengarnas väg i texten?','Följ vägen: Jens, Nour, Petra, kommunen … Vem kommer sedan?'],
    'Det en person betalar blir någon annans inkomst. Jens pengar når till slut skolan, där Jens arbetar. Därför påverkas många när någon del köper mindre.', TARTA),
  T('En burk ärter, en bussbiljett och en klippning kostar mer än förra året. Nästan allt i landet har blivit dyrare. Vad kallas det när priserna stiger så? Ordet börjar på in-.', 'inflation', ['inflationen','inflasjon','inflaton','infaltion','inflations'],
    [['inkomst','Inkomst är pengar man får in. Vad kallas det när priserna stiger?'],['import','Import är att köpa från andra länder. Vilket ord handlar om priser?']],
    ['Räcker samma sedel till lika mycket som förra året?','Ordet är släkt med ett ord för att blåsa upp något.'],
    'Det är inflation. Då räcker en hundralapp till mindre. Om bara en vara blir dyrare är det inte inflation, utan en prishöjning på just den varan.', 'Tänk på ordet i nyheterna när priserna stiger i hela landet. Hur börjar det?'),
  V('Export är att sälja till andra länder. Import är att köpa från andra länder. En fabrik i Skövde säljer pumpar till Chile. Ett kafé i Skövde köper bönor från Kenya. Vad är pumparna för Sverige?', 'export',
    [['import','Åt vilket håll går pumparna: in i landet eller ut?'],['skatt','Betalar fabriken till staten, eller säljer den en vara?']],
    ['Vem får betalt för pumparna?','Följ varan. Var tillverkas den, och var hamnar den?'],
    'Pumparna lämnar Sverige och pengarna kommer hit. Det är export. Bönorna är import. Därför kan händelser i andra länder påverka jobben i Skövde.'),
  V('BNP är värdet av de varor och tjänster som produceras i ett land under ett år. Vad räknas med i Sveriges BNP?', 'En frisör i Umeå klipper en kund för 450 kronor.',
    [['En granne i Umeå målar en vägg gratis åt en vän.','Vad är tjänsten såld för?'],['En fabrik i Japan bygger en bil som säljs i Japan.','I vilket land sker produktionen?']],
    ['Vilka två saker ska du kontrollera: var och vad mer?','Leta efter något som görs i Sverige och som någon betalar för.'],
    'Klippningen görs i Sverige och har ett pris. Hjälpen mellan vänner är värdefull men syns inte i BNP. Bilen räknas i Japans BNP.'),
  V('Ett tryckeri får mycket färre beställningar än förut. Det måste säga upp sex personer. Vad förklarar bäst att de blir arbetslösa?', 'Tryckeriet säljer för lite just nu.',
    [['Tryckeriet har fått en ny ägare.','Står det något om ägaren? Vad har ändrats enligt frågan?'],['Tryckeriet har köpt nya maskiner.','Nämns maskiner? Vad står det om beställningarna?']],
    ['Vad hände före uppsägningen?','Skilj på det som gäller personerna och det som gäller företaget.'],
    'Orsaken ligger i ekonomin, inte hos personerna. Vid lågkonjunktur köper hushåll och företag mindre, och då blir fler arbetslösa. Samhället kan ge pengar och hjälp att hitta ett nytt arbete.'),
  O('Regionen har ansvar för vården och betalar den mest med skatt. Ordna hur fler jobb kan märkas i vården.', ['Regionen anställer två läkare till.','Fler i regionen får arbete och betalar skatt.','Regionen får in mer pengar.','Patienterna får vänta kortare tid.'], 'BCAD',
    ['Varifrån kommer regionens pengar?','Vad måste regionen ha innan den kan anställa?'],
    'Fler betalar skatt (B), och regionen får in mer pengar (C). Då kan den anställa (A), och väntetiden blir kortare (D). Politikerna bestämmer vad pengarna ska användas till.', 'Vad måste hända innan regionen har råd med fler läkare?'),
  N('En matkorg kostar 500 kronor. Priserna stiger med 4 procent på ett år. Hur många kronor kostar matkorgen då?', 520,
    [[20,'Det är höjningen. Vad blir hela priset?'],[504,'Du har lagt till 4 kronor. Hur mycket är 4 procent av 500?'],[700,'Du har nog räknat med 40 procent. Hur mycket är 1 procent av 500?']],
    ['Hur mycket är 1 procent av 500?','Räkna ut höjningen och lägg den till det gamla priset.'],
    '1 procent av 500 är 5, så 4 procent är 20. 500 + 20 = 520 kronor. Om lönen är densamma som förut räcker den till lite mindre.'),
  V('Den offentliga sektorn är staten, regionerna och kommunerna. Den betalas mest med skatt. Vad är ett exempel på det den gör?', 'Polisen utreder en stöld i en park.',
    [['En biograf visar en ny film i stan.','Vem betalar för att filmen visas: alla eller besökarna?'],['En bank ger ett lån till en butik.','Är banken en del av staten eller ett företag?']],
    ['Vem står bakom varje exempel?','Vad betalar vi för gemensamt, även om vi inte använder det i dag?'],
    'Polisen är en statlig myndighet. Biografen och de flesta banker är företag. Skolor kan drivas av kommuner eller företag, men de betalas ändå med skatt.')
];
const E2 = [
  V('Varför sänker möbelbutiken priset på sofforna?', 'Hushållen köper mindre när lånen kostar mer.',
    [['Centralbanken har bestämt priset på soffor.','Vad är det centralbanken bestämmer?'],['Butiken har fått billigare lån av banken.','Åt vilket håll har räntan ändrats?']],
    ['Vad händer med familjen Lindahls pengar varje månad?','Vad kan en butik göra när kunderna inte kommer?'],
    'När mer går till räntan finns mindre kvar att handla för. Då är det krångligare att höja priserna. Så kan en högre ränta bromsa prisökningarna i hela landet.', VALO),
  V('Räntan fick priserna att stiga långsammare. Vilken nackdel visar texten?', 'Det blev färre arbetstimmar och nya jobb.',
    [['Det blev sämre för den som hade sparat.','Vad hände på Sigrids konto?'],['Det blev billigare för företag att låna.','Vad säger Amadou om kranen?']],
    ['Vad hände hos Amadou och i möbelbutiken?','Läs den sista meningen. Vilka påverkas där?'],
    'Företagen satsade mindre, och det märktes på jobben. Samma beslut är bra för en del och kostar något för andra. Därför måste en centralbank väga följderna.', VALO),
  T('Ett lands ekonomi går upp och ner. I goda tider säljs mycket och många har arbete. I dåliga tider är det tvärtom. Vad kallas läget i ekonomin? Ordet börjar på kon-.', 'konjunktur', ['konjunkturen','konjunkturer','konjuktur','konjunkturläge','konjunkturläget','högkonjunktur','lågkonjunktur'],
    [['konkurs','Konkurs är när ett företag inte kan betala. Vad kallas läget i hela landets ekonomi?'],['konkurrens','Konkurrens är när företag tävlar om kunder. Vilket ord beskriver goda och dåliga tider?']],
    ['Vilket ord kan man sätta ”hög” eller ”låg” framför?','Ordet börjar som konstig men slutar som skulptur.'],
    'Ordet är konjunktur. Man talar om hög och låg. Ingen kan säga säkert när den vänder. Fler jobb och fler köp är vanliga tecken på bättre tider.', 'Man kan sätta ”hög-” eller ”låg-” före ordet. Vad heter det?'),
  V('Diagrammet visar hur mycket priserna steg varje år. Någon säger: ”År 4 blev allt billigare.” Vad visar diagrammet?', 'Priserna steg år 4, men långsammare än år 3.',
    [['Priserna sjönk år 4 och blev som de var år 1.','Visar stapeln priset eller hur mycket det har ökat?'],['Priserna stod stilla år 4 efter att ha stigit.','Hur lång hade stapeln varit om priserna stod stilla?']],
    ['Vad betyder det att stapeln för år 4 är större än noll?','En kortare stapel betyder mindre ökning. Betyder det också ett lägre pris?'],
    'År 4 steg priserna med 3 procent. Allt blev alltså dyrare, men i lugnare takt. För att priserna ska sjunka måste talet vara under noll.',
    STAPLAR('Så mycket steg priserna', 'procent (skrivet för övningen)', 8, 2, [['år 1',2],['år 2',4],['år 3',8],['år 4',3]])),
  N('Eskil tjänar 30 000 kronor i månaden. Lönen höjs med 3 procent, men priserna stiger med 5 procent. Hur många kronor till i månaden hade Eskil behövt för att kunna köpa lika mycket som förut?', 600,
    [[900,'Det är höjningen Eskil fick. Hur stor hade den behövt vara?'],[1500,'Det är höjningen som hade behövts. Hur mycket fick Eskil?'],[2400,'Du har lagt ihop procenten. Vad är skillnaden mellan dem?']],
    ['Hur mycket är 5 procent av 30 000, och hur mycket är 3 procent?','Jämför höjningen som Eskil fick med den som hade behövts.'],
    '5 procent är 1 500 kronor och 3 procent är 900 kronor. 1 500 − 900 = 600. En högre lön ger alltså inte alltid mer att handla för.'),
  V('Två påhittade länder har lika stor BNP. Land A har 2 miljoner invånare och land B har 8 miljoner. Vad vet vi?', 'BNP per person är större i land A.',
    [['Alla i land A är rikare än alla i B.','Säger BNP något om hur pengarna är fördelade?'],['Länderna är lika rika per person.','Hur många delar på samma värde i A och i B?']],
    ['Vad händer om man delar samma BNP på fler människor?','Räkna BNP per person. Fundera sedan på vad ett medelvärde inte visar.'],
    'Samma värde delat på färre blir mer per person. Men det är ett medelvärde. Det säger inte vem som får vad, och båda länderna kan ha stora skillnader.'),
  O('I dåliga tider kan centralbanken ändra räntan för att få fart på ekonomin. Ordna det som händer.', ['Fler företag lånar till maskiner och nya hus.','Centralbanken sänker sin ränta.','Fler får arbete och har lön att handla för.','Bankerna sänker räntan på sina lån.'], 'BDAC',
    ['Vem tar det första beslutet?','Vad måste ha blivit billigare innan företagen lånar mer?'],
    'Centralbanken börjar (B), bankerna följer efter (D), företagen lånar (A) och fler får arbete (C). Det tar tid. Därför försöker centralbanken se framåt när den bestämmer räntan.', 'Vem påverkar vem? Vad behöver ändras innan företagen vill låna?'),
  V('I dåliga tider vill Lo att staten lånar pengar och bygger järnväg, för då får fler jobb. Vilken invändning är starkast?', 'Lånet måste betalas tillbaka med ränta längre fram.',
    [['Staten kan aldrig låna, det får bara företag göra.','Stämmer det att en stat inte kan låna?'],['Järnvägar kan inte ge några jobb åt människor.','Vem ska bygga och köra tågen?']],
    ['Vad kostar Los förslag, och när?','En bra invändning är sann och handlar om just det här förslaget.'],
    'Skulden är ett verkligt skäl emot. Den som är för kan svara att järnvägen ger nytta länge och att arbetslöshet också kostar. Ekonomer är oense om hur mycket staten bör låna.'),
  V('En euro kostade 11 kronor och kostar nu 12 kronor. Den svenska kronan är alltså värd mindre. Vem har troligen nytta av det?', 'Ett hotell i Kalmar med gäster från Tyskland',
    [['En butik i Kalmar som köper skor från Italien','Behöver butiken fler eller färre kronor för varje sko?'],['En familj i Kalmar som ska resa till Spanien','Räcker familjens kronor till mer eller mindre i Spanien?']],
    ['Vem får betalt av personer som har euro?','Räkna: Hur många kronor får man för 100 euro före och efter?'],
    'Tyskarna får fler kronor för sina euro, så Sverige blir billigare för dem. Butiken och familjen måste betala mer. En svag krona hjälper export och turism men gör import dyrare.')
];
const E3 = [
  V('Vad är Halima och Torsten överens om?', 'Att fler köp behövs och att det kostar staten pengar',
    [['Att en lägre skatt är bättre än mer personal i vården','Vem av dem vill hellre anställa?'],['Att nya vägar är det snabbaste sättet att få fart','Vad säger Halima om tiden för en väg?']],
    ['Vad svarar de på programledarens fråga?','De vill nå samma mål på olika sätt. Vilket mål?'],
    'Båda vill få i gång köp och jobb och vet att det kostar. De är oense om vem som bäst väljer hur pengarna används: hushållen eller staten. Den frågan har inget svar i siffror.', DEB),
  V('Läs texten. Halima ser risker med Torstens förslag. Vilka?', 'Att det tar lång tid och att fel saker byggs',
    [['Att hushållen sparar pengarna i stället','Vem av dem säger det, och om vilket förslag?'],['Att det inte behövs någon mer personal i vården','Säger Halima något om vården?']],
    ['Vad svarar Halima efter Torstens första inlägg?','Leta efter ordet ”väg”. Vilka två risker nämner Halima?'],
    'Halima säger att en väg tar flera år att planera och att staten kan välja fel. Torsten ser i sin tur en risk med lägre skatt. Att känna till riskerna på båda sidor gör valet mer genomtänkt.', DEB),
  V('I ett land stiger priserna snabbt samtidigt som många är arbetslösa. Varför får centralbanken ett knepigt val?', 'En höjd ränta dämpar priserna men kan ge färre jobb.',
    [['En höjd ränta ger fler jobb men får priserna att stiga.','Blir det billigare eller dyrare för företag att låna?'],['En sänkt ränta dämpar priserna men kan ge färre jobb.','Köper hushållen mer eller mindre när lånen blir billigare?']],
    ['Vad händer med köp och lån när räntan höjs?','Pröva båda besluten: Vad händer med priserna, och vad händer med jobben?'],
    'Åtgärden mot det ena problemet kan förvärra det andra. Riksbankens mål är att priserna ska stiga med omkring 2 procent om året. Den får också ta hänsyn till jobb och produktion.'),
  V('Tabellen visar ekonomin i det påhittade landet Ostrel. Vilken slutsats stämmer?', 'Arbetslösheten kan öka även när BNP har vänt uppåt.',
    [['Arbetslösheten sjunker samma år som BNP vänder uppåt.','Vad står det om arbetslösheten år 4?'],['Arbetslösheten är lägst det år då BNP minskar mest.','Vilket år minskar BNP, och hur stor är arbetslösheten då?']],
    ['Vilket år vänder BNP från minus till plus?','Följ arbetslösheten från år 3 till år 4. Jämför med BNP.'],
    'År 4 växer BNP igen, men arbetslösheten går från 9 till 10 procent. Företag vill ofta vara säkra på att de goda tiderna håller i sig innan de anställer.',
    TABELL('Ekonomin i Ostrel (skrivet för övningen)', ['År','BNP','Arbetslösa'], [['1','+3 %','5 %'],['2','+1 %','6 %'],['3','−2 %','9 %'],['4','+1 %','10 %']])),
  V('I dåliga tider är det klokt för en familj att spara mer. Vad kan hända om alla hushåll gör det på samma gång?', 'Företagen säljer mindre, och fler blir utan arbete.',
    [['Företagen säljer mer, för hushållen är tryggare.','Vad gör ett hushåll mindre av när det sparar mer?'],['Bankerna får slut på pengar och måste stänga.','Vart går pengarna när hushållen sparar?']],
    ['En persons utgift är någon annans … vad då?','Tänk dig alla butiker i landet samma månad. Vad händer med deras kassa?'],
    'Det som är klokt för en kan ge problem när alla gör det. Det är inget fel att spara. Men därför kan staten eller centralbanken försöka hålla i gång köpen i dåliga tider.'),
  N('En möbel kostar 2 000 kronor. Priset stiger med 10 procent ett år och med 10 procent till nästa år. Hur många kronor kostar möbeln då?', 2420,
    [[2400,'Du har räknat 20 procent av 2 000. Vilket pris höjs det andra året?'],[2200,'Det är priset efter ett år. Vad händer nästa år?'],[420,'Det är höjningen. Vad är hela priset?']],
    ['Vad kostar möbeln efter det första året?','Räkna den andra höjningen på det nya priset, inte på det gamla.'],
    '2 000 + 200 = 2 200, och 10 procent av 2 200 är 220. 2 200 + 220 = 2 420 kronor. Hög inflation i flera år märks därför mer än man först tror.'),
  V('I ett land tror alla att priserna ska sjunka nästa år. Vad kan det leda till?', 'Hushållen väntar med att köpa, och företagen säljer mindre.',
    [['Hushållen köper genast, och företagen måste tillverka mer.','Skulle du köpa en dyr sak i dag om den blir billigare snart?'],['Hushållen lånar mer, och bankerna får in mer ränta på lånen.','Varför skulle någon låna till något som blir billigare?']],
    ['Vad vinner ett hushåll på att vänta?','Tänk på nästa steg: Vad gör ett företag som inte får sålt sina varor?'],
    'Väntande kunder kan ge färre jobb. Riksbankens mål är därför inte noll, utan 2 procent om året. En liten ökning ger också utrymme att sänka räntan i dåliga tider. I november 2026 var ökningen 1,9 procent.'),
  O('Priser och löner kan driva upp varandra. Ordna det som händer.', ['Företagen höjer priserna en gång till för att klara de högre lönerna.','Energin blir mycket dyrare i hela landet.','De anställda kräver mer i lön, för maten och hyran kostar mer.','Företagen höjer priserna, för det kostar mer att tillverka varor.'], 'BDCA',
    ['Vilken händelse kommer utifrån och startar kedjan?','Vad betyder ”en gång till”? Vad måste ha hänt före?'],
    'Dyr energi (B) ger högre priser (D), krav på högre lön (C) och nya prishöjningar (A). Alla gör något rimligt för egen del, men tillsammans håller de i gång inflationen.', 'Varför vill de anställda ha mer i lön just då? Vilken prishöjning kom först?'),
  V('En storm förstör många tak. Hela året lägger företagen nya tak, och BNP ökar. Vad visar exemplet om BNP?', 'Det mäter produktion, inte om livet har blivit bättre.',
    [['Det mäter hur nöjda människor är med sitt liv.','Var de som fick sina tak förstörda nöjdare än förut?'],['Det ökar bara när alla i landet har fått det bättre.','Vad hade husägarna före stormen, och vad har de efter?']],
    ['Har husägarna fått det bättre än före stormen?','Jämför det som BNP räknar med det som gick förlorat.'],
    'Arbetet med taken räknas, men förlusten av de gamla syns inte. BNP är användbart för att följa ekonomin. Den behöver kompletteras med annat, som hälsa, miljö och fördelning.')
];

const AL = 'samhallskunskap-ak9-arbetsliv';
const J1 = [
  V('Signe har en cykelverkstad och anställer Milo. Signe betalar lön till Milo varje månad. Vad kallas Signe?', 'arbetsgivare',
    [['arbetstagare','Vem är det som tar emot lönen?'],['skyddsombud','Har de som arbetar valt Signe till att bevaka säkerheten?']],
    ['Vem ger arbete till någon annan?','Dela upp orden: givare och tagare.'],
    'Signe ger arbetet och är arbetsgivare. Milo tar arbetet och är arbetstagare. Arbetsgivaren kan också vara ett företag, en kommun eller en förening.'),
  V('Lagen om semester gäller för alla som är anställda. Vad händer om ett avtal säger att man får färre semesterdagar än i lagen?', 'Lagen gäller ändå.',
    [['Avtalet gäller, för båda har skrivit på det.','Kan två personer komma överens om att en lag inte ska gälla dem?'],['Ingen av dem gäller längre.','Försvinner en lag för att någon skriver något annat på ett papper?']],
    ['Vad är lagen till för, om den går att skriva bort?','Vilket av de två gäller för hela landet?'],
    'Lagen ger rätt till 25 semesterdagar per år. Ett avtal får ge fler dagar men inte färre. Därför brukar man säga att lagen är ett golv.'),
  N('Enligt lagen har den som är anställd rätt till 25 semesterdagar per år. På ett badhus ger kollektivavtalet 28 dagar. Hur många fler dagar är det än i lagen?', 3,
    [[53,'Du har lagt ihop talen. Hur stor är skillnaden?'],[28,'Det är alla dagar på badhuset. Hur många av dem ger redan lagen?']],
    ['Vilka två tal ska du jämföra?','Räkna uppåt från 25.'],
    '28 − 25 = 3. Ett kollektivavtal kan ge mer än lagen. Det är ett skäl till att både lagen och avtalet är viktiga att känna till.'),
  T('De som arbetar kan gå med i en förening som hjälper dem med lön och villkor. Den kallas fackförbund. Vilket kort ord på fyra bokstäver säger man ofta till vardags?', 'fack', ['facket','ett fack','facken'],
    [['chef','Chefen företräder arbetsgivaren. Vad blir det om du kortar ordet fackförbund?'],['klubb','En klubb kan vara en del av det. Vilken del av ordet fackförbund kan stå själv?']],
    ['Titta på början av ordet fackförbund.','Man säger: ”Jag är med i …”'],
    'Man säger facket. Det finns olika fackförbund för olika yrken. Alla som arbetar får själva välja om de vill vara med.', 'Vilken del av ordet fackförbund kan stå själv?'),
  V('Vad är ett kollektivavtal?', 'En överenskommelse mellan ett fackförbund och en arbetsgivare',
    [['En lag som riksdagen har beslutat om löner och arbetstider','Vilka är det som kommer överens när det heter avtal?'],['Ett papper som bara gäller för en enda anställd på jobbet','Kollektiv betyder gemensam. Hur många gäller det då?']],
    ['Kollektiv betyder gemensam. Vad betyder avtal?','Vilka två sidor finns på ett jobb?'],
    'Kollektivavtalet gäller gemensamt för dem som arbetar. Där står till exempel lägsta lön, arbetstid och försäkringar.'),
  V('Linus är 15 år och går i nian. Vilket jobb kan passa enligt reglerna för den åldern?', 'Sortera böcker i en bokhandel en timme efter skolan',
    [['Sälja snus i en butik på lördagar','Vad gäller när en vara har en åldersgräns?'],['Städa på ett hotell mellan klockan 20 och 22','Hur sent får den som går i nian arbeta?']],
    ['Jobbet ska vara enkelt och ofarligt.','Titta på varorna och på klockan.'],
    'Den som är 13–15 år får ha enkla och ofarliga jobb. Man får inte sälja varor med åldersgräns och inte arbeta mellan klockan 20 och 06. En vårdnadshavare behöver också säga ja till jobbet.'),
  N('Den som går i nian får arbeta högst 12 timmar under en vecka när det är skola. Freja har arbetat 2 timmar på måndagen, 2 timmar på onsdagen och 5 timmar på lördagen. Hur många timmar till får Freja arbeta den veckan?', 3,
    [[9,'Så mycket har Freja redan arbetat. Hur mycket är kvar till 12?'],[10,'Du har bara räknat med en av dagarna. Hur mycket blir det ihop?'],[8,'Räkna med alla tre dagarna. Hur mycket blir det ihop?']],
    ['Börja med att lägga ihop de tre dagarna.','2 + 2 + 5 timmar är redan gjorda.'],
    '2 + 2 + 5 = 9 och 12 − 9 = 3. Gränsen finns för att skolan ska hinnas med. Räkna ihop alla jobb om man har mer än ett.'),
  V('På ett lager har en hylla lossnat och kan falla. Vem har ansvaret för att arbetsplatsen är säker?', 'Arbetsgivaren',
    [['Den som är nyast på jobbet','Kan den som är ny bestämma om hyllor och pengar?'],['Den som går under hyllan','Är det den som kan bli skadad som ska se till att hyllan sitter fast?']],
    ['Vem kan bestämma att hyllan ska lagas?','Vem betalar för det som finns på lagret?'],
    'Arbetsgivaren ansvarar för arbetsmiljön. Alla som arbetar där ska säga till när de ser något farligt. Skyddsombudet för de anställdas talan.'),
  O('Runa ska börja sitt första jobb på en djurpark. Ordna det som händer så att allt går rätt till.', ['Runa får en introduktion av sin handledare.','Djurparken skriver ner lön och arbetstid, och båda skriver på.','Runa matar getterna på egen hand.','Runa läser en annons och söker jobbet.'], 'DBAC',
    ['Vad måste hända innan någon kan bli anställd?','Vad behöver Runa lära sig före sin första uppgift?'],
    'Runa söker (D), skriver avtal (B), får en introduktion (A) och arbetar sedan själv (C). Den som är under 18 år ska ha en handledare att fråga.', 'När behöver Runa veta vad som gäller, och när behöver Runa få visat hur man gör?')
];
const J2 = [
  V('En arbetsplats har inget kollektivavtal. Vem bestämmer då hur hög lönen blir?', 'Arbetsgivaren och den som får jobbet kommer överens.',
    [['Riksdagen har bestämt en lägsta lön som gäller alla i hela landet.','Var brukar lägsta lönen stå i Sverige: i en lag eller i ett avtal?'],['Ett fackförbund från en annan bransch bestämmer.','Kan ett avtal gälla någon som inte har skrivit under det?']],
    ['Vilka två sidor finns kvar när kollektivavtalet saknas?','Sverige har ingen lag om lägsta lön.'],
    'Utan kollektivavtal blir det egna avtalet särskilt viktigt. Då är det bra att ta reda på vad andra med samma arbete brukar få, innan man skriver på.'),
  V('Tabellen visar tre arbetsplatser. På vilken får den som är ny minst betalt för 10 timmars arbete, och hur mycket?', 'Hotellet, 1 380 kronor',
    [['Lagret, 1 450 kronor','Vilken timlön är lägst i tabellen?'],['Badhuset, 1 520 kronor','Är det den lägsta timlönen eller den högsta?']],
    ['Leta först efter den lägsta timlönen.','Gånga sedan timlönen med 10.'],
    '138 · 10 = 1 380 kronor. Två jobb som liknar varandra kan ge olika lön. Det beror bland annat på vilket avtal som gäller.',
    TABELL('Timlön för den som är ny (påhittade siffror)', ['Arbetsplats','Timlön'], [['Badhuset','152 kr'],['Lagret','145 kr'],['Hotellet','138 kr']])),
  N('Yasin är 15 år och har ett jobb på sommarlovet. Yasin har arbetat 7 timmar per dag i 4 dagar. Gränsen på lov är 35 timmar per vecka. Hur många timmar är kvar den veckan?', 7,
    [[28,'Så mycket har Yasin arbetat. Hur mycket är kvar till 35?'],[24,'Du har räknat 35 minus 11. Hur många timmar blir 7 timmar varje dag i 4 dagar?'],[31,'Du har dragit bort antalet dagar. Hur många timmar är det?']],
    ['Räkna först ut hur mycket Yasin har arbetat.','7 · 4 är det som redan är gjort.'],
    '7 · 4 = 28 och 35 − 28 = 7. Det räcker till en dag till. På lov får man arbeta mer än under skolveckor, men det finns ändå en gräns.'),
  T('På ett sågverk har de anställda en person som ska bevaka att arbetet är säkert och säga till arbetsgivaren. Vad kallas personen? Ordet börjar på skydds-.', 'skyddsombud', ['skyddsombudet','ett skyddsombud','skyddombud','skydsombud','arbetsmiljöombud'],
    [['skyddsvakt','En vakt skyddar en plats. Vad kallas den som för andras talan?'],['skyddschef','Personen är vald av de anställda och är inte chef. Vad heter den som är ombud för andra?']],
    ['Personen ska skydda de anställda och tala för dem.','Den andra delen av ordet betyder en person som talar för andra. Den börjar på om-.'],
    'Skyddsombudet företräder de anställda i frågor om arbetsmiljön. Ansvaret för att rätta till det som är farligt är fortfarande arbetsgivarens.', 'Vad kallas den som för någon annans talan? Sätt skydds- framför.'),
  V('Ett hotell söker en receptionist. Chefen skriver: ”Vi vill ha någon under 30 år.” En person som är 54 år och har rätt erfarenhet får inte komma på intervju. Vad är det troligen?', 'Diskriminering, för åldern avgör',
    [['Tillåtet, för chefen får välja fritt','Får chefen välja bort någon för vad som helst?'],['Ett brott mot kollektivavtalet om löner','Handlar det om vad någon får betalt?']],
    ['Vad är det enda som gör att personen väljs bort?','Vilken lag skyddar mot att behandlas sämre för till exempel ålder eller kön?'],
    'Ålder är en av grunderna i diskrimineringslagen. Lagen gäller också när man söker jobb. Den som är utsatt kan få hjälp av facket eller Diskrimineringsombudsmannen, DO.'),
  V('Vilken sak är olaglig, och inte bara något som man kan tycka är tråkigt?', 'En 14-åring får ett pass som slutar klockan 22.',
    [['Chefen säger nej till att byta färg på arbetskläderna.','Finns det en regel om vilken färg kläder ska ha?'],['Den som är ny får börja med de enklaste uppgifterna.','Skadas någon av det, eller är det ett sätt att lära sig?']],
    ['I vilket fall finns det en tydlig gräns?','Hur sent får den som är 14 år arbeta?'],
    'Den som är 13–15 år får inte arbeta mellan klockan 20 och 06. Det andra kan man prata med chefen om, men det bryter inte mot någon lag.'),
  V('Kollektivavtalet på Gretas jobb ger 28 semesterdagar. Lagen ger 25. Greta är inte med i facket. Hur många semesterdagar ska Greta få?', '28 dagar, för avtalet används för alla där',
    [['25 dagar, för avtalet gäller bara medlemmar i facket','Vem är det som har lovat att följa avtalet på hela arbetsplatsen?'],['Inga dagar, för Greta måste vara med i facket först','Vad säger lagen om semester för alla som är anställda?']],
    ['Kollektiv betyder gemensam. Vad har arbetsgivaren lovat?','Skilj på att vara medlem och att arbeta på platsen.'],
    'Arbetsgivaren har skrivit under avtalet och ska använda det för alla som arbetar där och gör det som avtalet handlar om. Medlemmar kan däremot få hjälp av facket om det blir en konflikt.'),
  O('Ett fackförbund och en arbetsgivare ska komma överens om lönerna i ett nytt avtal. Ordna händelserna.', ['Båda sidor skriver under avtalet.','Det gamla avtalet ska snart sluta gälla.','De träffas och förhandlar om kraven.','Båda sidor berättar vad de vill ha.'], 'BDCA',
    ['Varför börjar de alls att prata om ett nytt avtal?','Vad behöver de veta om varandra innan de kan förhandla?'],
    'Avtalet går mot sitt slut (B), båda säger vad de vill (D), de förhandlar (C) och skriver under (A). Kommer de inte överens kan det bli konflikt, till exempel strejk. Medlingsinstitutet kan hjälpa till med medlare.', 'Vad är det som gör att det behövs ett nytt avtal? Och när kan man skriva under?'),
  V('Ingen anställd på en byggarbetsplats får hjälm, trots att det finns saker som kan falla. Chefen säger: ”Alla är vuxna och får skylla sig själva.” Vad är fel i det chefen säger?', 'Arbetsgivaren har ansvaret för säkerheten.',
    [['Bara den som är under 18 år har rätt till skydd.','Är det mindre farligt för en vuxen när något faller?'],['De anställda har skrivit på att de tar risken.','Kan man skriva bort det skydd som lagen ger?']],
    ['Vem ska minska riskerna enligt lagen?','Ändras ansvaret av att de som arbetar är vuxna?'],
    'Arbetsmiljölagen gäller alla som arbetar, oavsett ålder. Unga har dessutom ett eget skydd i reglerna. Den som ser en risk ska säga till.')
];
const J3 = [
  V('Facket kräver högre lön. Arbetsgivaren svarar att företaget då kan behöva anställa färre. Vad behöver man veta för att kunna pröva arbetsgivarens argument?', 'Hur stor del av företagets kostnader som är löner',
    [['Hur många av de anställda som gillar sin chef','Ändras företagets kostnader av vad de anställda tycker om chefen?'],['Hur många år företaget har funnits på orten','Säger företagets ålder något om vad en högre lön kostar?']],
    ['Vad händer med företagets pengar när lönen höjs?','Leta efter en uppgift som går att räkna med.'],
    'Är lönerna en stor del av kostnaderna märks en höjning mer. Man behöver också veta hur stor vinsten är och om priserna kan höjas. Samma fråga kan ställas till facket: Hur har de räknat?'),
  N('Leonora har 150 kronor i timmen. Facket och arbetsgivaren kommer överens om att höja lönen med 4 procent. Vad blir den nya timlönen i kronor?', 156,
    [[154,'Du har lagt till 4 kronor. Hur mycket är 4 procent av 150?'],[6,'Så stor är höjningen. Vad blir hela lönen?'],[210,'Du har räknat med 40 procent. Hur mycket är 1 procent av 150?']],
    ['Börja med 1 procent av 150.','1 procent är 1,50 kronor. Hur mycket är 4 procent?'],
    '1 procent är 1,50 kronor, så 4 procent är 6 kronor. 150 + 6 = 156. Om priserna stiger med 4 procent samma år kan Leonora ändå bara köpa lika mycket som förut.'),
  V('Vad är Maja och Henning oense om?', 'Vem som ska bestämma den lägsta lönen',
    [['Om det ska finnas någon lägsta lön','Vill någon av dem att lönen ska få vara hur låg som helst?'],['Om den som arbetar ska få bra betalt','Vad säger båda om att man ska kunna leva på sin lön?']],
    ['Vad vill båda uppnå?','Titta på vilka som ska fatta beslutet i de två förslagen.'],
    'Båda vill ha en lägsta lön, men Maja vill att riksdagen bestämmer den och Henning att den bestäms i avtal. Det är en politisk fråga. Olika länder har löst den på olika sätt.',
    TEXT('Två röster (skrivna för övningen)', 'Maja: ”Man ska kunna leva på sin lön. Riksdagen borde bestämma en lägsta lön. Då skyddas också den som arbetar där det inte finns något avtal.”', 'Henning: ”Man ska kunna leva på sin lön. Men facket och arbetsgivarna vet mest om sina yrken. Låt dem sätta gränsen i avtalen.”')),
  V('År 2025 omfattades 88 procent av de anställda i Sverige av kollektivavtal. En elev skriver: ”Då är 88 procent av de anställda med i facket.” Vad är fel?', 'Avtalet gäller också den som inte är medlem.',
    [['Siffran 88 procent är för gammal för att användas.','Gäller elevens fel året, eller vad siffran mäter?'],['Bara chefer räknas med när man mäter kollektivavtal.','Vilka är de anställda i den första meningen?']],
    ['Vad mäter siffran: medlemmar eller arbetsplatsens avtal?','Kan man arbeta på en plats med kollektivavtal utan att vara med i facket?'],
    'Siffran visar hur många som arbetar där det finns ett avtal. Andelen medlemmar är en annan siffra och behöver en egen källa. Kontrollera alltid vad ett tal mäter.'),
  T('Alla anställda på en fabrik lägger ner arbetet samtidigt under en tid. De vill få igenom sina krav på lön. Vad kallas det?', 'strejk', ['strejka','strejken','en strejk','strejker','streik','strejkar'],
    [['protest','En strejk är en sorts protest. Vad kallas det när man slutar arbeta?'],['lockout','Då är det arbetsgivaren som stänger ute de anställda. Vad heter det när de anställda själva slutar arbeta?']],
    ['Det är fackets starkaste sätt att sätta press på arbetsgivaren.','Ordet börjar på str-.'],
    'Det kallas strejk. Medan ett kollektivavtal gäller ska det som regel vara fred på arbetsplatsen. Därför strejkar man oftast när ett avtal har gått ut och de inte kommer överens om ett nytt.', 'Tänk på vad facket kan göra när en förhandling har kört fast.'),
  V('Oliver kör ut mat med cykel. Företaget säger: ”Du är inte anställd, du har ett eget företag.” Oliver får betalt per leverans. Vad kan Oliver gå miste om jämfört med en anställd?', 'Betald semester',
    [['Rätten att bli skyddad av polisen','Gäller polisens skydd bara den som är anställd?'],['Möjligheten att få pengar för sitt arbete','Vad får Oliver för varje leverans?']],
    ['Vilka lagar gäller bara för arbetstagare?','Vad får en anställd även en vecka när den inte arbetar?'],
    'Semesterlagen gäller den som är anställd. Den som har ett eget företag får mer frihet men tar själv större risker. Ibland är det oklart vad som gäller, och då kan en domstol få avgöra om personen egentligen är anställd.'),
  V('Diagrammet visar hur många anställda en påhittad fabrik har haft. Fabriken köpte robotar 2015. Vilken slutsats är rimlig?', 'Robotarna kan vara en orsak, men det kan finnas fler.',
    [['Robotarna är den enda orsaken till att antalet har minskat.','Vad mer kan ha hänt i fabriken eller i världen under tio år?'],['Robotar gör att alla fabriker får färre anställda.','Hur många fabriker visar diagrammet?']],
    ['Antalet minskar efter 2015. Bevisar det varför?','Vad mer kan påverka hur många en fabrik anställer?'],
    'Två saker som händer samtidigt behöver inte bero på varandra. Kunderna kan ha blivit färre, eller så kan arbetet ha flyttat. Nya maskiner kan också skapa nya jobb, till exempel för dem som sköter robotarna.',
    STAPLAR('Anställda i fabriken', 'antal personer', 200, 50, [['2010',180],['2015',175],['2020',120],['2025',95]])),
  O('En regel på jobbet kan börja med en händelse. I det här påhittade exemplet handlar det om buller. Ordna händelserna.', ['Arbetsgivaren mäter ljudet och ser att det är för högt.','Skyddsombudet tar upp problemet med arbetsgivaren.','Flera i verkstaden får ont i öronen.','Alla får hörselskydd, och den mest högljudda maskinen byts ut.'], 'CBAD',
    ['Vad är det som gör att någon reagerar?','Vad vill arbetsgivaren veta innan den köper något nytt?'],
    'Några får ont (C), skyddsombudet säger till (B), arbetsgivaren mäter (A) och rättar till det (D). Bäst är att ta bort orsaken till bullret. Hörselskydd är ett komplement.', 'Hur får arbetsgivaren veta att något är fel? Och vad behöver den undersöka innan den bestämmer vad som ska göras?'),
  V('Ett land har mycket stränga regler för när en arbetsgivare får säga upp någon. Vem kan ha nackdel av det?', 'Den som söker sitt första jobb',
    [['Den som har arbetat länge på samma plats','Blir det tryggare eller osäkrare för den personen?'],['Den som snart ska gå i pension','Vem är redan inne på arbetsplatsen, och vem står utanför?']],
    ['Hur tänker en arbetsgivare som inte vet om en ny person passar?','Skilj på den som redan har ett jobb och den som inte har det.'],
    'Stränga regler ger trygghet åt den som har ett jobb. Men en arbetsgivare kan bli försiktigare med att anställa någon ny. Hur man väger trygghet mot förändring är en politisk fråga där människor tycker olika.')
];

omrade({ arskurs:9, amne:'samhallskunskap', omrade:'samhallsresurser-och-fordelning', namn:'Samhällsresurser och fördelning',
  vadKanDu:[
    { del:'samhallskunskap-ak9-samhallsekonomi', spar:1, uppgift:E1[1] }, { del:AL, spar:1, uppgift:J1[1] },
    { del:'samhallskunskap-ak9-samhallsekonomi', spar:1, uppgift:E1[7] }, { del:AL, spar:1, uppgift:J1[4] },
    { del:'samhallskunskap-ak9-samhallsekonomi', spar:2, uppgift:E2[3] }, { del:AL, spar:2, uppgift:J2[0] },
    { del:'samhallskunskap-ak9-samhallsekonomi', spar:3, uppgift:E3[4] }, { del:AL, spar:3, uppgift:J3[3] }
  ],
  delar:{
    'samhallskunskap-ak9-samhallsekonomi': {
      titel:'Samhällsekonomins kretslopp',
      forklaring:[
        '[[Hushåll]] arbetar och får lön av företag och av den [[offentliga sektorn|offentlig sektor]]. Lönen går till varor, tjänster, skatt och sparande. Skatten betalar bland annat skola och vård. Bankerna tar emot sparande och lånar ut. Företag säljer också till andra länder, [[export]], och köper därifrån, [[import]]. Så går pengarna runt.',
        '[[BNP|bnp]] visar värdet av det som produceras i landet på ett år. När mycket köps och säljs är det [[högkonjunktur]]. I en [[lågkonjunktur]] köps mindre, och fler blir arbetslösa.',
        '[[Inflation]] är att priserna i allmänhet stiger. [[Ränta]] är priset för att låna pengar. [[Riksbanken|riksbanken]] är Sveriges centralbank. Målet är att priserna ska stiga med ungefär 2 procent om året. Stiger de för fort kan Riksbanken höja sin [[styrränta]]. I december 2026 var den 2 procent.',
        'Hur mycket skatt man ska betala och vad staten ska göra är politiska frågor. Fakta om ekonomin kan hjälpa, men svaret beror också på vad man tycker är viktigast.'
      ],
      exempel:{ titel:'Exempel: Vad lever en bank på?', steg:[
        'En bank betalar 1 procent i ränta till den som sparar. Den tar 4 procent av den som lånar.',
        'Någon sparar 100 000 kronor i ett år. Banken betalar 1 000 kronor i ränta.',
        'Banken lånar ut lika mycket till ett företag och får 4 000 kronor i ränta.',
        'Skillnaden är 3 000 kronor. Den ska räcka till personal, lokaler, vinst och lån som inte blir betalda.',
        'Slutsats: Banken binder ihop dem som sparar med dem som behöver låna, och räntan är priset.'] },
      ord:{ 'hushåll':'En eller flera personer som bor och har ekonomi tillsammans.', 'offentlig sektor':'Staten, regionerna och kommunerna.', 'export':'Att sälja varor och tjänster till andra länder.', 'import':'Att köpa varor och tjänster från andra länder.', 'bnp':'Bruttonationalprodukt: värdet av de varor och tjänster som produceras i ett land under ett år.',
        'konjunktur':'Läget i ekonomin, som växlar mellan goda och dåliga tider.', 'högkonjunktur':'Goda tider: mycket köps och säljs, och många har arbete.', 'lågkonjunktur':'Dåliga tider: mindre köps och säljs, och fler är arbetslösa.', 'inflation':'Att priserna i allmänhet stiger, så att pengarna räcker till mindre.', 'ränta':'Priset för att låna pengar.', 'riksbanken':'Sveriges centralbank. Den ska hålla prisökningarna låga och stabila.', 'centralbank':'En bank som styr räntan i landet och ger ut pengar.', 'styrränta':'Centralbankens ränta, som påverkar bankernas räntor.',
        'arbetslös':'Den som saknar arbete men söker och kan arbeta.', 'skatt':'Pengar som betalas till staten, regionerna och kommunerna.', 'ekonom':'En person som arbetar med eller forskar om ekonomi.', 'produktion':'Att tillverka varor och utföra tjänster.', 'medelvärde':'Summan delad med antalet.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'En cykelfabrik ska öppna i den påhittade kommunen Fallvik. Förklara hur minst tre delar av samhällsekonomin påverkas, till exempel hushåll, företag, bank, offentlig sektor och utlandet. Ta också med en sak som kan bli ett problem. Skriv 6–8 meningar.',
        checklista:['Jag tar med minst tre delar av samhällsekonomin.','Jag visar hur pengar går från en del till en annan.','Jag tar med något som kan bli ett problem.','Jag har skrivit 6–8 meningar.'],
        exempel:'Fabriken lånar pengar av … När den anställer får hushållen … Ett problem kan vara …',
        modell:{
          1:'Cykelfabriken är ett företag som behöver personal. Hushållen i Fallvik får lön när de arbetar där. De använder lönen till att handla i butikerna. De betalar också skatt till kommunen. Kommunen kan använda skatten till skolan. Ett problem kan vara att många blir arbetslösa om cyklarna inte går att sälja.',
          2:'Fabriken behöver pengar till maskiner och lånar dem av en bank. För lånet betalar den ränta. Sedan anställer den personal, och hushållen får löner. En del av lönen blir skatt till kommunen, som kan anställa fler i skolan och vården. Resten går till mat, hyra och nöjen, och då får andra företag fler kunder. Om fabriken exporterar cyklar kommer också pengar från utlandet. Ett problem är att räntan kan stiga, för då blir lånet dyrare.',
          3:'En ny fabrik sätter i gång flera flöden på samma gång. Banken lånar ut sparade pengar, och fabriken betalar ränta för dem. Hushållen får löner, som går vidare till butiker, sparande och skatt. Med skatten kan kommunen betala en förskola till de familjer som flyttar in. Om cyklarna exporteras kommer pengarna från andra länder. Men då blir Fallvik också beroende av hur det går där. Vid en lågkonjunktur i utlandet kan fabriken behöva säga upp personal, och butikerna förlorar kunder. Kretsloppet förstärker alltså både goda och dåliga nyheter.' } }
    },
    [AL]: {
      titel:'Arbetsliv och rättigheter på jobbet',
      forklaring:[
        'På ett jobb finns en [[arbetsgivare]], som anställer och betalar lön, och en [[arbetstagare]], som arbetar. Vad som gäller bestäms i tre lager: lagen, [[kollektivavtalet|kollektivavtal]] och det egna [[anställningsavtalet|anställningsavtal]].',
        'Lagen är golvet och gäller alla. Den ger till exempel rätt till 25 semesterdagar per år. Ett [[fackförbund]] och en arbetsgivare kan sluta ett kollektivavtal om lön och andra [[villkor]]. I Sverige finns ingen lag om lägsta lön. Den brukar stå i kollektivavtalet.',
        'Den som är 13–15 år får bara ha enkla och ofarliga jobb: högst 2 timmar på en skoldag och aldrig mellan klockan 20 och 06. Tunga lyft och farliga maskiner är inte tillåtna i den åldern. En [[vårdnadshavare]] behöver säga ja till jobbet. Den som är under 18 år ska ha en handledare.',
        'Arbetsgivaren har ansvaret för [[arbetsmiljön|arbetsmiljö]]. Är något fel kan man prata med chefen, [[skyddsombudet|skyddsombud]], facket eller Arbetsmiljöverket. Ingen får utsättas för [[diskriminering]], inte heller den som söker jobb.'
      ],
      exempel:{ titel:'Exempel: Tre frågor om ett jobb', steg:[
        'Alma, 23 år, ska börja i en möbelbutik. I avtalet står det 24 semesterdagar och 155 kronor i timmen.',
        'Vad säger lagen? Minst 25 semesterdagar. Alltså gäller 25, även om det står 24.',
        'Vad säger kollektivavtalet? Butiken har ett, och där är den lägsta lönen 149 kronor för Almas arbete. 155 kronor är mer, så det är tillåtet.',
        'Vad kan Alma själv komma överens om? Till exempel vilka dagar Alma ska arbeta.',
        'Slutsats: Ett eget avtal får ge mer än lagen och kollektivavtalet, men inte mindre.'] },
      ord:{ 'arbetsgivare':'Den som anställer och betalar lön.', 'arbetstagare':'Den som arbetar och får lön.', 'kollektivavtal':'En överenskommelse mellan ett fackförbund och en arbetsgivare om lön och andra villkor.', 'anställningsavtal':'En överenskommelse mellan dig och arbetsgivaren om vad som gäller på jobbet.', 'fackförbund':'En förening för dem som arbetar. Den hjälper sina medlemmar med lön och villkor.', 'villkor':'Det som gäller, till exempel lön och arbetstid.', 'vårdnadshavare':'En vuxen som har ansvar för ett barn, till exempel en förälder.', 'arbetsmiljö':'Allt som påverkar hur man mår och hur säkert det är på jobbet.', 'skyddsombud':'En person som facket eller de anställda har utsett. Skyddsombudet säger till arbetsgivaren om något är farligt.', 'diskriminering':'När någon behandlas sämre för till exempel kön, ålder eller religion.',
        'handledare':'En person som visar hur man gör och svarar på frågor.', 'introduktion':'När den som är ny får veta hur arbetet går till.', 'förhandla':'När två sidor pratar för att komma överens.', 'bransch':'Företag som arbetar med samma sak, till exempel hotell.', 'medlare':'En person som hjälper två sidor att komma överens.', 'försäkring':'Ett avtal som gör att man kan få pengar om något händer, till exempel en olycka.', 'argument':'Ett skäl för eller emot något.' },
      antal:8, spar:{ 1:J1, 2:J2, 3:J3 },
      skriv:{
        uppgift:'Elvin är 14 år och har fått ett jobb i en trädgårdsbutik på sommarlovet. Chefen vill att Elvin ska arbeta 9 timmar om dagen och bära tunga jordsäckar. På lov får den som är 13–15 år arbeta högst 7 timmar om dagen. Skriv ett råd till Elvin. Förklara vad som gäller, vem som har ansvaret och vad Elvin kan göra. Skriv 6–8 meningar.',
        checklista:['Jag skriver om arbetstiden och om de tunga säckarna.','Jag förklarar vem som har ansvaret.','Jag ger minst två råd om vad Elvin kan göra.','Jag har skrivit 6–8 meningar.'],
        exempel:'Hej Elvin! Den som är 14 år får … Chefen har ansvaret för … Du kan börja med att … Om det inte hjälper …',
        modell:{
          1:'Hej Elvin! På lovet får du arbeta högst 7 timmar om dagen, så 9 timmar är för mycket. Du ska inte heller bära tunga säckar, för jobbet ska vara enkelt och ofarligt. Det är chefen som har ansvaret för din säkerhet. Prata med chefen och säg vad som gäller. Hjälper det inte kan du be en vuxen hemma att ringa till butiken.',
          2:'Hej Elvin! Du har inte gjort något fel, men chefen behöver ändra två saker. Den som är 14 år får arbeta högst 7 timmar om dagen på lovet. Tunga lyft är inte heller tillåtna, för kroppen växer fortfarande. Arbetsgivaren har ansvaret och ska känna till reglerna. Börja med att visa chefen vad Arbetsmiljöverket skriver. Föreslå gärna något annat du kan göra, till exempel vattna blommor.',
          3:'Hej Elvin! Chefen kanske inte känner till reglerna, så börja med att fråga lugnt. På lovet är gränsen 7 timmar om dagen för den som är 14 år, och du ska också hinna vila. Tunga säckar kan skada ryggen, och därför är sådana lyft inte tillåtna i din ålder. Ansvaret är arbetsgivarens, även om du själv sa ja. Be en vuxen hemma att vara med när du pratar med chefen. Föreslå att ni skriver ett nytt schema tillsammans. Om butiken inte ändrar sig kan ni fråga Arbetsmiljöverket vad ni ska göra.' } }
    }
  }
});
})();
/* === SLUT: samhallsresurser-och-fordelning === */

/* === OMRÅDE: granskning-av-samhallsfragor === */
/* Samhällskunskap åk 9: Granskning av samhällsfrågor. Kontrollerad 2026-12-25. */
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

const BIBL = TEXT('Bibliotek på kvällen? (skriven för övningen)', 'Den påhittade kommunen Ekvik funderar på att ha biblioteket öppet till klockan 22, men utan personal. Man öppnar dörren med ett kort.',
  'Anki, bibliotekarie: ”Fler skulle hinna hit. Men ingen kan hjälpa den som letar efter en bok.”',
  'Farid, som arbetar kväll: ”Jag är ledig sent. I dag hinner jag aldrig dit.”',
  'Gerd, granne: ”Vem ser till att det är lugnt i huset när ingen arbetar där?”',
  'Love, ekonom i kommunen: ”Lås och larm kostar 200 000 kronor om året.”');
const STRAND = TEXT('En strand vid Lomsjön? (skriven för övningen)', 'Kommunen ska bestämma om det ska bli en badplats vid Lomsjön. Här är tre källor.',
  'Kommunens miljökontor: ”Vi mätte vattnet tio gånger i somras. Åtta gånger var det bra. För en strand måste vi ta bort 60 meter vass. Där häckar fåglar.”',
  'Föreningen Bad i Lomsjön: ”Vi är 140 medlemmar som vill ha en strand. Närmaste badplats ligger 14 kilometer bort, och alla har inte bil.”',
  'Rolf, som bor vid sjön: ”Vägen är smal. En varm dag kommer det säkert hundra bilar.”',
  'Politikerna ska fatta sitt beslut i mars. De har ännu inte fått veta vad stranden kostar.');
const GATA = TEXT('Ska Storgatan bli bilfri? (skriven för övningen)', 'I den påhittade staden Ekvik stängdes Storgatan för bilar under en festival. Nu vill några göra gatan bilfri hela sommaren.',
  'Marisol, kaféägare: ”Ja! Under festivalen sålde jag dubbelt så mycket som vanligt. Luften blev bättre, och familjer satt kvar länge.”',
  'Henrik, skomakare: ”Nej. Under festivalen kom nästan inga kunder till mig. Många har tunga väskor, och en av dem går med rullator. Den personen orkar inte gå från parkeringen.”',
  'Kommunen mätte luften. Mängden avgaser på Storgatan var 30 procent lägre än vanligt.',
  'Bilarna körde på sidogatorna i stället. Ingen har frågat dem som bor där.');

const G1 = [
  V('Man kan se på en fråga ur olika perspektiv, till exempel ekonomi, miljö, rättvisa eller trygghet. Vilket perspektiv har Gerd?', 'trygghet',
    [['ekonomi','Talar Gerd om vad något kostar?'],['miljö','Talar Gerd om natur eller utsläpp?']],
    ['Vad är Gerd orolig för?','Leta efter ett ord hos Gerd som beskriver hur det ska vara i huset.'],
    'Gerd undrar om det blir lugnt när ingen arbetar där. Det är ett trygghetsperspektiv. Love har ett ekonomiskt perspektiv. Båda behövs för att förstå hela frågan.', BIBL),
  V('Hur beskriver Anki förslaget?', 'Med en fördel och en nackdel',
    [['Med fördelar men inga nackdelar','Vad säger Anki efter ordet ”men”?'],['Med nackdelar men inga fördelar','Vad säger Anki om dem som skulle hinna dit?']],
    ['Hur många olika följder tar Anki upp?','Läs meningarna en i taget. Talar de för eller emot?'],
    'Fler hinner dit, men ingen kan hjälpa till. Att visa båda sidor gör det möjligt för andra att själva väga. Man kan göra det även om man redan har en åsikt.', BIBL),
  T('När du granskar en källa frågar du vem som står bakom den. Det kan vara en myndighet, ett företag eller en person. Vad kallas den som står bakom? Ordet börjar på av-.', 'avsändare', ['avsändaren','en avsändare','avsendare','avsändar','avsändarn'],
    [['författare','Författaren skriver texten. Vilket ord passar också på ett brev och på en myndighet?'],['avdelning','En avdelning är en del av ett företag. Vad kallas den som skickar ut budskapet?']],
    ['Vad kallas den som skickar ett brev?','Samma ord används för den som ligger bakom en annons eller en rapport.'],
    'Ordet är avsändare. Fråga inte bara vem det är. Fråga också vad den vill och hur den vet det.', 'Tänk på den som skickar ett brev. Vilket ord på av- är det?'),
  V('En samhällsfråga är en fråga där människor tycker olika om vad samhället ska göra. Vilken är en samhällsfråga?', 'Ska affärer få ha öppet på julafton?',
    [['Hur många affärer finns det i Ekvik?','Kan man ta reda på svaret genom att räkna?'],['Vilken affär har de godaste bullarna?','Är det något som samhället behöver bestämma?']],
    ['Vilken fråga kan politiker eller invånare behöva besluta om?','En fråga går att räkna fram, en gäller smak. Vilken är kvar?'],
    'Om öppettider på helgdagar finns skäl för och emot: arbetstid, frihet, traditioner och service. Antalet affärer är en faktafråga, och bullarna är en smaksak.'),
  V('En gata ska vara stängd för bilar mellan klockan 10 och 18. En konsekvens är en följd av ett beslut. Vad är en konsekvens för affärerna?', 'Varorna behöver komma tidigt på morgonen.',
    [['Politikerna röstade om gatan i början av maj.','Kom det före eller efter beslutet?'],['Gatan har funnits i staden i över hundra år.','Har det ändrats av beslutet?']],
    ['Vad blir annorlunda för affärerna när beslutet gäller?','Leta efter något som händer därför att gatan stängs.'],
    'Lastbilarna får inte köra in mitt på dagen. Därför måste leveranserna flyttas. Ett beslut kan ha följder som ingen tänkte på först, och därför frågar man dem som berörs.'),
  V('Ett ställningstagande är att säga vad man tycker i en fråga. Ett argument är ett skäl. Vilken mening har båda delarna?', 'Jag är emot förslaget, för bussen får längre väg.',
    [['Jag är för förslaget och tycker att alla borde vara det.','Får du veta varför personen är för?'],['Förslaget gäller två gator och ska prövas i ett år.','Får du veta vad personen tycker?']],
    ['Vilken mening svarar både på ”vad tycker du?” och ”varför?”','Leta efter ett ord som visar att ett skäl kommer.'],
    'Personen är emot och ger ett skäl. Ordet ”för” betyder här ”därför att”. En annan person kan vara för med ett lika bra skäl. Det som granskas är skälet, inte åsikten.'),
  O('Nermin ska granska en fråga om en ny brygga. Ordna det som Nermin gör.', ['Nermin väger skälen för och emot och tar ställning.','Nermin läser vad kommunen, en badklubb och en fågelförening skriver.','Nermin skriver ner frågan: Ska kommunen bygga en brygga i Lillsjön?','Nermin sorterar det som källorna säger: ekonomi, miljö och trygghet.'], 'CBDA',
    ['Vad måste man veta innan man kan leta efter källor?','Vad behöver finnas innan man kan sortera?'],
    'Frågan (C), källorna (B), perspektiven (D) och ställningstagandet (A). Den som tar ställning först riskerar att bara leta efter källor som håller med.', 'Vad kan man sortera innan man har läst något? När är man redo att ta ställning?'),
  N('I Ekvik vill några byta bilplatser mot cykelplatser. På en bilplats får 8 cyklar plats. Man behöver plats för 120 cyklar. Hur många bilplatser går åt?', 15,
    [[960,'Du har gett varje cykel 8 bilplatser. Behövs det fler eller färre bilplatser än cyklar?'],[112,'Du har dragit bort 8. Hur många grupper om 8 finns det i 120?'],[12,'Pröva: 12 · 8. Räcker det till 120 cyklar?']],
    ['Hur många cyklar får plats på 10 bilplatser?','Dela antalet cyklar med hur många som får plats på varje.'],
    '120 / 8 = 15. Nu vet man vad förslaget betyder. Om det är värt det är en annan fråga, där både bilister och cyklister har skäl.'),
  V('Ett företag som säljer laddstolpar skriver: ”Er kommun behöver fler laddstolpar.” Vad bör man tänka på?', 'Företaget tjänar på att kommunen köper.',
    [['Företaget ljuger, för det vill sälja.','Kan något vara sant även om någon tjänar på det?'],['Företaget vet bäst, för det kan laddstolpar.','Vad mer än kunskap kan påverka vad företaget skriver?']],
    ['Vad vill företaget uppnå med sin text?','Någon kan ha rätt och samtidigt vinna på det. Vad behöver man då göra?'],
    'Företaget kan ha rätt, men det har ett intresse i frågan. Jämför därför med en annan källa, till exempel hur ofta stolparna används i dag.')
];
const G2 = [
  V('Vilket av föreningens skäl handlar om rättvisa?', 'Alla kan inte ta sig till den andra badplatsen.',
    [['Många medlemmar i föreningen vill ha en strand.','Visar antalet att något är rättvist?'],['Vattnet i sjön var bra åtta gånger av tio.','Vem i texten säger det?']],
    ['Vilka har det sämre än andra i dag, enligt föreningen?','Rättvisa handlar om vem som får en möjlighet och vem som inte får det.'],
    'Den som inte har bil kommer inte lika enkelt till en badplats. Det är ett skäl om rättvisa. Antalet medlemmar visar intresse men inte varför stranden behövs.', STRAND),
  V('Politikerna ska fatta beslut i mars. Vilken uppgift behöver de mest innan dess?', 'Vad stranden kostar att bygga och sköta',
    [['Hur många gånger vattnet har mätts','Finns den uppgiften redan i texten?'],['Hur länge föreningen har funnits','Skulle svaret ändra vad som är klokt att göra?']],
    ['Vilket perspektiv finns inte med i de tre källorna?','Miljö, rättvisa och trafik nämns. Vad vill man också veta innan man säger ja?'],
    'Ingen har räknat på pengarna. Kanske måste något annat vänta om stranden byggs. Att märka vad som inte står i källorna är en viktig del av att granska.', STRAND),
  V('Rolf säger att det säkert kommer hundra bilar en varm dag. Hur bör man se på siffran?', 'Som en gissning som går att undersöka',
    [['Som ett faktum, för Rolf bor vid sjön','Har någon räknat bilar till en strand som inte finns?'],['Som en lögn, för Rolf är emot stranden','Vet du att Rolf försöker lura någon?']],
    ['Hur vet Rolf det Rolf säger?','Vad skulle man kunna göra för att pröva siffran?'],
    'Rolf känner vägen, så oron är värd att ta på allvar. Men siffran är inte mätt. Man kan räkna bilar vid en liknande badplats och jämföra.', STRAND),
  V('I en debatt säger någon: ”En bilfri gata gör att butikerna förlorar kunder.” Vilket svar bemöter argumentet?', '”I grannstaden sålde butikerna lika mycket efter ett år.”',
    [['”Bilar bullrar och hör inte hemma i en modern och levande stad.”','Handlar svaret om butikernas kunder?'],['”Den som säger så bryr sig nog inte om miljön.”','Svarar man på argumentet eller på personen?']],
    ['Vad handlar argumentet om?','Ett bra svar håller sig till samma sak. Vilket svar talar om butikerna?'],
    'Svaret handlar om försäljningen och går att kontrollera. Den andra sidan kan i sin tur fråga om grannstaden verkligen liknar den egna staden. Så förs en debatt framåt.'),
  T('En grupp vill ha musik på torget varje kväll. En annan vill ha tyst. De enas om musik på fredagar till klockan 21. Båda har gett efter lite. Vad kallas en sådan lösning? Ordet börjar på kom-.', 'kompromiss', ['kompromissen','en kompromiss','kompromis','komprommiss','kompromisser'],
    [['kommentar','En kommentar är något man säger. Vad kallas en lösning där båda ger efter?'],['komplimang','En komplimang är beröm. Vad kallas en överenskommelse på mitten?']],
    ['Fick någon av grupperna precis det den ville?','Ordet används ofta när partier måste komma överens.'],
    'Det är en kompromiss. Den är inte alltid bäst, men den kan göra att fler accepterar beslutet. För att hitta den måste man veta vad som är viktigast för varje sida.', 'Båda gav efter lite och möttes. Vad heter en sådan lösning på kom-?'),
  N('I Ekvik bor 6 000 personer. 240 svarade på en fråga på kommunens webbplats (skrivet för övningen). Av dem sade 180 ja till en ny lekplats. Hur många procent av alla invånare har sagt ja?', 3,
    [[75,'Det är delen av dem som svarade. Hur många är alla invånare?'],[4,'Det är delen som svarade. Sade alla av dem ja?'],[25,'Det är delen av svaren som inte var ja. Vad frågas det efter?']],
    ['Vilka två tal ska du jämföra: ja-svaren och vad?','Räkna ut hur många personer 1 procent av invånarna är.'],
    '1 procent av 6 000 är 60, och 180 / 60 = 3 procent. Rubriken ”75 procent vill ha lekplatsen” vore missvisande. De flesta har inte svarat, så vi vet inte vad de tycker.'),
  O('Någon argumenterar för att släcka en del gatlampor på natten. Ordna meningarna till ett resonemang.', ['En del säger emot: det kan kännas otryggt att gå hem i mörkret.','Kommunen bör alltså släcka lampor mellan klockan 1 och 5, men inte alla.','Kommunen kan spara el om den släcker gatlampor på natten.','Det är ett viktigt skäl, och därför bör lamporna vid gångvägar lysa.'], 'CADB',
    ['Vilken mening presenterar idén?','Vad syftar ”det” på i ”Det är ett viktigt skäl”?'],
    'Idén (C) följs av ett motargument (A), ett svar (D) och ett ställningstagande (B). Den som tar motargumentet på allvar får ofta ett bättre förslag.', 'Vilken mening svarar på en annan? Var passar ordet ”alltså”?'),
  V('En kommun vill ta 20 kronor i timmen för parkeringen vid torget. Tre personer talar om samma avgift. Vem har ett miljöperspektiv?', 'Aron: ”Fler väljer cykeln, och utsläppen minskar.”',
    [['Bea: ”Kommunen får pengar till att laga gator.”','Vad är viktigt för Bea: pengar eller natur?'],['Ciro: ”Den som tjänar lite drabbas mest av avgiften.”','Handlar det om miljön eller om skillnader mellan människor?']],
    ['Vem talar om luft, natur eller klimat?','Sätt ett ord på varje persons perspektiv.'],
    'Aron talar om miljö, Bea om ekonomi och Ciro om rättvisa. Alla tre kan ha rätt på samma gång. Därför räcker det inte att titta från ett håll.'),
  V('En undersökning frågar: ”Hur ska vi stoppa den onödiga bron?” Vad är problemet med frågan?', 'Den har redan tagit ställning åt den som svarar.',
    [['Den handlar om något som ingen tycker olika om.','Skulle den som vill ha bron hålla med om ordet ”onödiga”?'],['Den är för kort för att någon ska förstå den.','Skulle en längre fråga bli mer rättvis? Vilket ord styr svaret?']],
    ['Vilket ord visar vad den som frågar tycker?','Hur skulle den som vill ha bron kunna svara?'],
    'Orden ”stoppa” och ”onödiga” styr svaret. En öppen fråga är: Ska kommunen bygga bron? Granskningen börjar alltså med hur frågan är ställd.')
];
const G3 = [
  V('Marisol sålde dubbelt så mycket under festivalen och vill ha bilfritt hela sommaren. Vad är svagt i slutsatsen?', 'Festivalen kan ha lockat kunderna, inte den bilfria gatan.',
    [['Kaféet tjänar på förslaget, och därför räknas inte uppgiften.','Blir en uppgift falsk för att någon tjänar på den?'],['Försäljningen gällde bara kaféet, och kaféer räknas inte.','Är kaféet en del av gatan?']],
    ['Vad var annorlunda på gatan, förutom att bilarna var borta?','Två saker hände samtidigt. Vilken av dem kan ha gett fler kunder?'],
    'Bilfritt och festival kom på samma gång. Därför vet man inte vad som gav kunderna. En vanlig vecka utan bilar skulle visa mer. Också Henriks uppgift gäller just festivalen.', GATA),
  V('Kommunen vill ha en mer rättvis bild innan den bestämmer. Vad bör den göra först?', 'Fråga de boende och mäta luften på sidogatorna',
    [['Mäta luften på Storgatan en gång till i höst','Vet man redan något om luften där?'],['Fråga Marisol och Henrik en gång till om försäljningen','Har de två redan fått säga sitt?']],
    ['Vart tog bilarna vägen?','Vilka berörs men har inte fått komma till tals?'],
    'Avgaserna kan ha flyttat till sidogatorna. Då har problemet bytt plats i stället för att försvinna. Ett beslut behöver uppgifter från alla som berörs.', GATA),
  V('Vilket förslag tar mest hänsyn till både Marisols och Henriks skäl?', 'Bilfritt på helger, och alltid plats för den som behöver köra nära',
    [['Bilfritt hela sommaren, och Henriks kunder får bära sina väskor','Vad händer med kunden som har rullator?'],['Bilar som vanligt, och Marisol får vänta till nästa festival','Vad får Marisol ut av det?']],
    ['Vad är viktigast för var och en av dem?','Pröva varje förslag: Får båda något av det de behöver?'],
    'Marisol får dagar med mer folk, och Henriks kunder kan komma fram. Andra lösningar går också att försvara. Det viktiga är att förslaget svarar på skälen, inte bara på vem som ropar högst.', GATA),
  V('Kommunen vill veta hur många som går genom en tunnel på kvällen. Tabellen visar tre källor. Vilken väger tyngst i just den frågan?', 'räknaren',
    [['insändaren','Hur många kvällar kan en person berätta om?'],['byggfirman','Vad vill byggfirman få sälja, och hur vet den?']],
    ['Vilken källa har mätt det som man vill veta?','Jämför hur källorna vet det de säger.'],
    'Räknaren har mätt varje kväll i en månad. Men om frågan är hur tunneln känns är insändaren viktig, för det kan en räknare inte visa. Bästa källan beror på frågan.',
    TABELL('Tre källor om tunneln (skrivet för övningen)', ['Källa','Vet genom'], [['räknaren','mätning, 30 kvällar'],['insändaren','egen promenad'],['byggfirman','egen uppskattning']])),
  V('Rakel vill ha kvar gatlamporna och skriver: ”De som vill släcka struntar i om folk är rädda.” De som vill släcka har skrivit att gångvägarna ska vara upplysta. Vad är fel i Rakels inlägg?', 'Det förvränger vad den andra sidan har sagt.',
    [['Det tar med ett motargument i onödan.','Är det bra eller dåligt att ta upp motargument?'],['Det handlar om känslor, och de räknas inte.','Kan trygghet vara ett viktigt skäl?']],
    ['Vad har de andra egentligen föreslagit?','Skulle den andra sidan känna igen sig i Rakels mening?'],
    'Det är enklare att vinna över en åsikt som ingen har. Men då har man inte svarat på det riktiga förslaget. Ett bra test är om motståndaren kan säga: ”Ja, så menar jag.”'),
  N('En kommun kan sälja sitt bibliotekshus för 9,6 miljoner kronor. Sedan måste den hyra huset för 800 000 kronor om året. Efter hur många år har hyran kostat lika mycket som kommunen fick för huset?', 12,
    [[120,'Du har fått en nolla för mycket. Hur många gånger ryms 800 000 i 8 miljoner?'],[8,'Pröva: 8 · 800 000. Hur långt är det kvar till 9,6 miljoner?'],[10,'Pröva: 10 · 800 000 är 8 miljoner. Hur mycket är kvar?']],
    ['Hur skriver du 9,6 miljoner med siffror?','Räkna hur många år det tar till 8 miljoner. Fortsätt sedan.'],
    '9 600 000 / 800 000 = 12 år. På kort sikt får kommunen pengar, på lång sikt betalar den mer. Men den slipper också laga huset. Båda tiderna behövs i en granskning.'),
  V('Devran ville ha en strand i vassen. Sedan läser Devran att fåglar häckar där. Nu föreslår Devran den steniga sidan av sjön i stället. Vad är den bästa beskrivningen?', 'Devran använder nya fakta för att förbättra sitt förslag.',
    [['Devran ger upp sin åsikt när någon annan säger emot.','Vill Devran fortfarande ha en strand?'],['Devran visar att de första skälen för en strand var fel.','Säger fåglarna något om varför människor vill bada?']],
    ['Vad har Devran ändrat, och vad står Devran fast vid?','Skilj på målet, en strand, och platsen.'],
    'Målet är detsamma men platsen är ny. Att ändra en del av ett förslag är inte svagt. Det visar att granskningen har betydelse.'),
  O('Kommunen påstår att farthinder har fått ner farten på Skolvägen. Ordna beläggen från svagast till starkast.', ['Farten mättes före och efter, på Skolvägen och på en liknande gata utan hinder.','En granne tycker att bilarna låter långsammare nu.','Farten mättes på Skolvägen före och efter.'], 'BCA',
    ['Vilket belägg bygger på en persons intryck?','Farten kan sjunka av andra skäl, till exempel is. Vilket belägg kan upptäcka det?'],
    'Intrycket (B) är svagast. En mätning före och efter (C) är bättre. Jämförelsen med en annan gata (A) är starkast, för den visar om farten har sjunkit överallt.', 'Vad är mätt, och vad är ett intryck? Vilket belägg har något att jämföra med?'),
  V('En känd simmare säger i en annons: ”Bryggan i Lillsjön kommer att hålla i femtio år.” Hur mycket väger uttalandet?', 'Lite, för simmaren är inte expert på att bygga bryggor.',
    [['Mycket, för simmaren är känd och har varit på många bryggor.','Vet man hur något byggs för att man har använt det?'],['Inget alls, för kända personer ska inte tala om samhällsfrågor.','Får inte alla säga vad de tycker i en demokrati?']],
    ['Vad är simmaren bra på, och vad handlar påståendet om?','Vem skulle du fråga om hur länge en brygga håller?'],
    'Kunskap på ett område följer inte med till ett annat. Simmaren kan veta mycket om hur en badplats bör fungera. Om hållbarheten bör man fråga en ingenjör.')
];

omrade({ arskurs:9, amne:'samhallskunskap', omrade:'granskning-av-samhallsfragor', namn:'Granskning av samhällsfrågor',
  vadKanDu:[
    { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:1, uppgift:G1[3] }, { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:1, uppgift:G1[5] },
    { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:2, uppgift:G2[3] }, { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:2, uppgift:G2[7] },
    { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:3, uppgift:G3[3] }, { del:'samhallskunskap-ak9-granska-samhallsfraga', spar:3, uppgift:G3[4] }
  ],
  delar:{
    'samhallskunskap-ak9-granska-samhallsfraga': {
      titel:'Granska en samhällsfråga',
      forklaring:[
        'I en [[samhällsfråga]] tycker människor olika om vad samhället ska göra. Börja med att skriva en öppen fråga, till exempel: Ska gatan bli bilfri?',
        'Sök sedan fakta i flera källor. Fråga om varje källa: Vem är [[avsändare]]? Vad vill den? Hur vet den det? Fundera också på vem som inte har fått säga något.',
        'Se på frågan ur flera [[perspektiv]]: ekonomi, miljö, rättvisa och trygghet. Skriv [[argument]] för och emot. Tänk på [[konsekvens]]er både på kort och på lång sikt.',
        'Till sist gör du ett [[ställningstagande]] och motiverar det. Visa att du förstår det bästa [[motargument]]et. Åsikten har inget facit. Det som går att bedöma är hur väl du underbygger den.'
      ],
      exempel:{ titel:'Exempel: Ska kommunen släppa in hundar i parken?', steg:[
        'Frågan: Ska hundar få gå lösa i en del av Lindparken?',
        'Källor: En hundklubb vill ha en plats att träna. En förskola använder parken varje dag. Parkchefen vet vad ett staket kostar.',
        'Perspektiv: Trygghet för barnen, rättvisa för hundägarna och ekonomi för kommunen.',
        'För: Hundarna får springa. Emot: Barn som är rädda för hundar kan undvika parken.',
        'Ställningstagande: Ja, om det finns ett staket, för då kan båda grupperna använda parken. En annan person kan säga nej och tycka att pengarna behövs mer på andra ställen.'] },
      ord:{ 'samhällsfråga':'En fråga där människor tycker olika om vad samhället ska göra.', 'avsändare':'Den som står bakom en källa.', 'perspektiv':'Ett sätt att se på en fråga, till exempel ekonomi eller miljö.', 'argument':'Ett skäl för eller emot något.', 'motargument':'Ett skäl som talar emot det någon säger.', 'konsekvens':'En följd av något.', 'ställningstagande':'Att bestämma vad man tycker i en fråga och säga det.',
        'källa':'Det ställe där en uppgift kommer ifrån.', 'bemöta':'Att svara på det någon har sagt.', 'belägg':'Något som stöder ett påstående, till exempel en mätning.', 'kompromiss':'En lösning där alla ger efter lite.', 'faktafråga':'En fråga med ett svar som går att kontrollera.', 'intresse':'Här: att man kan vinna eller förlora på ett beslut.', 'vass':'Höga växter i kanten av en sjö.', 'häcka':'Att fåglar lägger ägg och föder upp ungar.', 'rullator':'Ett gåstöd med hjul.', 'kort sikt':'Den närmaste tiden.', 'lång sikt':'Flera år framåt.' },
      antal:8, spar:{ 1:G1, 2:G2, 3:G3 },
      skriv:{
        uppgift:'Den påhittade kommunen Ekvik funderar på att ha en gratis skridskobana på torget hela vintern. Banan behöver el för att hålla isen kall. Granska frågan ur minst två perspektiv och ta ställning. Du får tycka vad du vill om du motiverar det. Skriv 6–8 meningar.',
        checklista:['Jag ger ett argument för och ett argument emot.','Jag använder minst två perspektiv, till exempel ekonomi, miljö, rättvisa eller trygghet.','Jag tar ställning och svarar på ett motargument.','Jag har skrivit 6–8 meningar.'],
        exempel:'Ett argument för banan är … Ur ett … perspektiv kan man säga emot att … Jag anser att … eftersom …',
        modell:{
          1:'Frågan är om Ekvik ska ha en skridskobana på torget. Ett argument för är rättvisa, för alla kan åka utan att betala. Ett argument emot är ekonomi, för elen kostar pengar. Jag tycker att kommunen ska ha banan. Någon kan säga att pengarna behövs till annat. Då kan banan vara öppen bara under de kallaste månaderna, så blir det billigare.',
          2:'Ekvik ska bestämma om torget ska ha en skridskobana. Ur ett rättviseperspektiv är banan bra, för den är öppen för alla som bor i kommunen. Ur ett miljöperspektiv är den sämre, eftersom isen kräver mycket el. Jag anser att kommunen bör säga nej till en bana hela vintern. Den som är för kan säga att unga behöver någonstans att vara. Det håller jag med om. Därför föreslår jag att kommunen i stället spolar en bana på fotbollsplanen när det är kallt ute.',
          3:'Innan Ekvik bestämmer sig behövs svar på två frågor: Hur mycket el går åt, och hur många skulle använda banan? På kort sikt kan banan ge liv åt torget och fler kunder till kaféerna. På lång sikt blir elen en kostnad som kommer tillbaka varje vinter. Det finns också ett miljöskäl emot, för el som används här kan inte användas någon annanstans. Jag är ändå för att pröva i en vinter. Den som är emot kan säga att ett försök också kostar. Det stämmer, men då får kommunen riktiga siffror i stället för gissningar. Visar de att få åker skridskor bör banan läggas ner.' } }
    }
  }
});
})();
/* === SLUT: granskning-av-samhallsfragor === */

/* === OMRÅDE: individer-och-gemenskaper === */
/* Samhällskunskap åk 9: Individer och gemenskaper. Fakta kontrollerade 2026-12-28 (SCB, Migrationsverket, Boverket, Skolverket). */
/* Orter, personer och röster är påhittade om inget annat står. */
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

const MI = 'samhallskunskap-ak9-migration-integration';
const P1 = [
  V('Migration betyder att människor flyttar för att bo på en ny plats. Vilket är ett exempel på migration?', 'En familj lämnar Norge och bosätter sig i Sverige.',
    [['En familj åker till Norge på semester i två veckor.','Var bor familjen när semestern är slut?'],['En familj har släktingar som bor i Norge.','Är det någon som byter plats att bo på?']],
    ['Vem har fått ett nytt hem?','Skilj på att resa, att ha släkt och att flytta.'],
    'Familjen byter hem. Man kan också flytta inom ett land, till exempel från Skåne till Norrbotten. Det är också migration.'),
  T('Att flytta till ett land kallas att invandra. Vad kallas det att flytta från ett land?', 'utvandra', ['utvandrar','utvandring','att utvandra','utvandrade','emigrera','emigrerar','emigration','att emigrera'],
    [['invandra','Det är att flytta in. Vad blir det åt andra hållet?'],['flytta','Det stämmer åt båda hållen. Vilket ord liknar invandra men visar att man lämnar landet?']],
    ['Byt ut början av ordet invandra.','Vad är motsatsen till in?'],
    'Den som lämnar ett land utvandrar. Samma person invandrar till det nya landet. Ett annat ord för att utvandra är emigrera.', 'Titta på början av ordet invandra. Vilken början visar att man lämnar landet?'),
  V('Vanliga skäl att flytta är arbete, familj, studier och skydd. Selma flyttar till Finland för att bli läkare. När utbildningen är klar vill Selma flytta hem. Vilket skäl har Selma?', 'studier',
    [['arbete','Arbetar Selma redan som läkare, eller är det något som ska komma senare?'],['skydd','Finns det något farligt som Selma behöver lämna?']],
    ['Vad ska Selma göra i Finland de närmaste åren?','Skilj på det Selma gör nu och det som kommer efteråt.'],
    'Selma flyttar för att gå en utbildning. En person kan också ha flera skäl på samma gång, till exempel studier och familj.'),
  V('Asyl är skydd i ett annat land. Vem har skäl att söka asyl?', 'Mira, som riskerar fängelse för sina åsikter',
    [['Tor, som har fått ett nytt jobb på ett sjukhus','Är Tor i fara, eller är det något som lockar på den nya platsen?'],['Alva, som vill bo närmare sina barnbarn','Vad är Alvas skäl: fara eller familj?']],
    ['Vem är i fara där den bor?','Fundera på vad som händer om personen stannar.'],
    'Mira riskerar att bli förföljd för sina åsikter. Tor flyttar för arbete och Alva för familjen. I Sverige prövar Migrationsverket varje ansökan om asyl för sig.'),
  N('Ett år flyttar 900 personer till Alvhamn och 650 personer flyttar därifrån. Hur många fler är det som flyttar dit än därifrån?', 250,
    [[1550,'Du har lagt ihop talen. Hur stor är skillnaden mellan dem?'],[350,'Kontrollera hundratalen. Hur långt är det från 650 till 900?']],
    ['Vilka två tal ska du jämföra?','Börja på 650. Hur mycket fattas till 900?'],
    '900 − 650 = 250. Den som bara läser att 900 har flyttat dit får inte hela bilden. Man behöver båda talen.'),
  V('Segregation betyder att grupper lever åtskilda. Vilket är ett exempel på segregation?', 'De med hög och de med låg inkomst bor långt från varandra.',
    [['Två familjer med olika inkomst bor i samma hus och möts ofta.','Lever familjerna åtskilda?'],['En stad har fyra parker men bara ett bibliotek.','Handlar det om grupper av människor?']],
    ['Leta efter två grupper som sällan möts.','Vilka bor på olika platser?'],
    'Här är två grupper åtskilda efter inkomst. Grupper kan också vara åtskilda efter till exempel utbildning, ursprung eller ålder.'),
  V('Integration handlar om att alla kan delta i samhället. Både den som är ny och resten av samhället behöver göra något. Vad kan en chef på ett företag göra?', 'Bedöma dem som söker jobb efter vad de kan',
    [['Anställa personer som chefen redan känner','Vilken chans får den som är ny på orten?'],['Säga nej till alla som är nya i landet','Vad händer med den som är ny och är bäst på jobbet?']],
    ['Vad gör att den som är ny får samma chans som andra?','Tänk på en person som kan jobbet men inte känner någon på företaget.'],
    'Om chefen ser till vad personen kan får alla en ärlig chans. Den som är ny har också ett eget ansvar, till exempel att lära sig språket, följa lagarna och söka jobb. Därför säger man att integration går åt två håll.'),
  V('Lo föddes i Finland och flyttade till Sverige som bebis. Lo är svensk medborgare. Räknas Lo som utrikes född i statistiken?', 'Ja, för Lo är född i ett annat land.',
    [['Nej, för Lo har bott här nästan hela livet.','Handlar ordet född om var man har bott eller var man kom till världen?'],['Nej, för Lo är svensk medborgare.','Ändras platsen där man är född när man blir medborgare?']],
    ['Dela upp ordet: utrikes och född.','Vilken uppgift om Lo handlar om födelsen?'],
    'Statistiken räknar bara var man är född. År 2025 var drygt 20 procent av Sveriges invånare utrikes födda. Siffran säger inget om vilket språk de talar eller hur länge de har bott här.'),
  O('En flytt kan börja med en händelse och få följder för en hel ort. Ordna det som händer i Bruksby.', ['Skolan i Bruksby får färre elever.','Många familjer flyttar till andra orter.','Den stora fabriken i Bruksby stänger.','De som arbetade i fabriken hittar inga nya jobb i närheten.'], 'CDBA',
    ['Vilken händelse startar allt?','Varför flyttar familjerna? Det måste komma före flytten.'],
    'Fabriken stänger (C), jobben saknas (D), familjer flyttar (B) och skolan får färre elever (A). Orten som människor lämnar påverkas alltså också, inte bara orten de kommer till.', 'Varför flyttar familjerna? Och vad händer med skolan när de har flyttat?')
];
const P2 = [
  V('I staden Tegelby bor de flesta med lång utbildning i centrum. De flesta med kort utbildning bor i utkanten. Vilken typ av segregation är det?', 'Socioekonomisk',
    [['Etnisk','Säger texten något om var människorna kommer ifrån?'],['Demografisk','Säger texten något om hur gamla människorna är?']],
    ['Vad är det som skiljer grupperna åt i texten?','Leta efter samma ord i tabellen.'],
    'Uppdelningen följer utbildning. Då är den socioekonomisk. I verkligheten kan flera typer finnas på samma plats.',
    TABELL('Tre typer av segregation', ['Typ','Uppdelning efter'], [['Socioekonomisk','inkomst, utbildning eller arbete'],['Etnisk','ursprung'],['Demografisk','ålder, till exempel barnfamiljer och äldre']])),
  V('En tidning skriver att området Backen är segregerat. En forskare säger att det är hela staden som är segregerad. Hur tänker forskaren?', 'Det behövs minst två delar för att något ska vara åtskilt.',
    [['Ett enda område är för litet för att någon ska kunna mäta det.','Handlar det om storleken, eller om hur delarna förhåller sig till varandra?'],['En stad har fler problem än ett område.','Säger ordet segregation något om hur många problem som finns?']],
    ['Kan en ensam sak vara åtskild?','Vilka andra delar av staden behöver man jämföra Backen med?'],
    'Segregation beskriver ett förhållande mellan delar. Ett område med bara höga inkomster är också en del av uppdelningen, även om det sällan är det som tidningarna skriver om.'),
  N('År 2025 flyttade ungefär 89 400 personer till Sverige och 77 500 personer flyttade från Sverige. Hur många fler flyttade hit än härifrån?', 11900,
    [[166900,'Du har lagt ihop talen. Hur stor är skillnaden?'],[12900,'Kontrollera tusentalen. Hur långt är det från 77 500 till 89 400?']],
    ['Vilket räknesätt visar en skillnad?','Gå från 77 500 till 80 000 och sedan vidare till 89 400.'],
    '89 400 − 77 500 = 11 900. Många flyttar alltså åt båda hållen. Den största gruppen som flyttade hit var födda i Sverige och kom tillbaka. Källa: SCB.'),
  V('Tabellen visar hur många som sökte asyl i Sverige fyra olika år. Vilken slutsats stämmer med tabellen?', 'Antalet kan ändras mycket från ett år till ett annat.',
    [['Antalet har ökat hela tiden sedan 2013.','Jämför 2015 med 2016. Åt vilket håll går det?'],['Antalet är ungefär lika stort från år till år.','Hur många gånger större är talet för 2015 än talet för 2016?']],
    ['Jämför två rader i taget.','Hur stor är skillnaden mellan 2015 och 2016?'],
    'År 2015 var antalet mer än fem gånger så stort som 2016. Krig i andra länder och ändrade regler i Sverige och EU påverkar hur många som söker. De flesta som har flytt från Ukraina har skydd enligt ett särskilt EU-beslut och finns inte med här.',
    TABELL('Personer som sökte asyl i Sverige (avrundat, SCB)', ['År','Antal'], [['2013','54 300'],['2015','162 900'],['2016','28 900'],['2025','6 700']])),
  T('En hyresvärd säger nej till en familj som kommer från ett annat land. Det enda skälet är ursprunget. Det är förbjudet i lag. Vad kallas det? Ordet börjar på dis-.', 'diskriminering', ['diskriminera','diskriminerar','diskrimination','diskriminiering','diskriminerig','diskreminering','en diskriminering'],
    [['distans','Det betyder avstånd. Vad kallas det när någon behandlas sämre för till exempel sitt ursprung?'],['rasism','Det kan ligga bakom. Vad heter handlingen i lagen? Ordet börjar på dis-.']],
    ['Vad heter det när någon behandlas sämre för till exempel sitt ursprung, sitt kön eller sin ålder?','Myndigheten som arbetar mot det förkortas DO.'],
    'Lagen gäller bland annat när man söker jobb, bostad eller utbildning. Den som har blivit utsatt kan anmäla till Diskrimineringsombudsmannen, DO.', 'Tänk på vad D står för i DO. Vilket ord på dis- är det?'),
  V('I ett påhittat försök skickas två likadana ansökningar till 100 företag. Bara namnet är olika. Den ena får svar från 30 företag, den andra från 20. Vad tyder försöket på?', 'Att namnet kan påverka vem som får svar',
    [['Att den ena personen har bättre utbildning','Vad står det om innehållet i ansökningarna?'],['Att alla företag väljer efter namnet','Kan samma företag ha svarat på båda ansökningarna?']],
    ['Vad är det enda som skiljer ansökningarna åt?','Försöket visar en skillnad. Hur mycket kan man säga utan att gå för långt?'],
    'Allt utom namnet är lika, så namnet är den troliga förklaringen. Men försöket visar inte hur varje enskilt företag tänker. Ett försiktigt ord som ”kan” passar därför bra.'),
  V('I Tegelby vill många bo nära släkt och vänner. Ingen har bestämt att staden ska delas upp, men det blir så ändå. Vad visar exemplet?', 'Många små val kan tillsammans dela en stad.',
    [['Någon måste ha planerat uppdelningen i hemlighet.','Vad säger texten om vem som har bestämt?'],['Det är familjernas fel att staden är uppdelad.','Har varje familj gjort något fel när den vill bo nära sin släkt?']],
    ['Vad händer när tusen familjer väljer på samma sätt?','Skilj på vad en familj vill och vad resultatet blir för hela staden.'],
    'Varje val är rimligt, men resultatet blir något som ingen har valt. Egna val är en av flera orsaker. Skillnader i inkomst och var olika sorters bostäder ligger spelar också stor roll.'),
  V('Vilken mening är en åsikt och inte en faktauppgift?', 'Kommunen borde ha fler språkkurser.',
    [['Kommunens språkkurs har 240 deltagare i år.','Går det att räkna deltagarna?'],['Av deltagarna fick 60 ett arbete förra året.','Kan man ta reda på om det stämmer?']],
    ['Vilken mening kan man inte kontrollera genom att räkna?','Leta efter ett ord som visar vad någon vill.'],
    'Ordet ”borde” visar en åsikt. Man kan använda faktauppgifterna som stöd, men två personer kan läsa samma siffror och ändå vilja olika saker.'),
  O('Två skolor i Tegelby har elever från var sitt område. Ordna det som händer när kommunen vill ändra på det.', ['Kommunen beslutar att bygga en gemensam skola mitt i staden.','Elever från båda områdena lär känna varandra.','Kommunen ser i sin statistik att skolorna har elever från var sitt område.','Den nya skolan öppnar och eleverna börjar i samma klasser.'], 'CADB',
    ['Vad behöver kommunen veta innan den beslutar något?','Kan eleverna lära känna varandra innan skolan har öppnat?'],
    'Kommunen ser uppdelningen (C), beslutar (A), skolan öppnar (D) och eleverna möts (B). Alla behöver inte tycka att det är en bra lösning. Någon kan få längre väg till skolan.', 'Vad är det som gör att kommunen alls börjar fundera på en ny skola?')
];
const P3 = [
  V('Medelinkomsten i staden Ostholm har ökat med 10 procent. Kan staden ändå ha blivit mer segregerad?', 'Ja, om ökningen bara skedde där inkomsten redan var hög.',
    [['Nej, för när medelvärdet ökar har alla fått högre inkomst.','Två personer tjänar 20 och 40. Den som tjänar 40 får 60. Vad händer med medelvärdet, och vad får den andra?'],['Nej, för inkomsten har ingen betydelse för var man bor.','Vad avgör vilka bostäder en familj har råd med?']],
    ['Vad säger ett medelvärde om skillnaderna mellan områden?','Tänk dig två stadsdelar med olika inkomst. När växer skillnaden mellan dem?'],
    'Ett medelvärde döljer skillnader. För att veta något om segregation behöver man jämföra områden med varandra, inte bara se på hela staden.'),
  N('Tabellen visar två skolor. Hur många procentenheter skiljer det mellan skolorna i andelen elever som har föräldrar med högskoleutbildning?', 40,
    [[80,'Det är skillnaden i antal elever. Hur stor andel av 200 är 140? Och 60?'],[70,'Det är andelen i Norra skolan. Hur stor är den i Södra skolan?'],[30,'Det är andelen i Södra skolan. Vad ska den jämföras med?']],
    ['Räkna först ut hur många procent det är i varje skola.','140 av 200 är lika mycket som 70 av 100. Hur mycket är 60 av 200?'],
    '140 av 200 är 70 procent och 60 av 200 är 30 procent. Skillnaden är 40 procentenheter. Med andelar kan man jämföra skolor även när de är olika stora.',
    TABELL('Två skolor i Ostholm (skrivet för övningen)', ['Skola','Alla elever','Elever som har föräldrar med högskoleutbildning'], [['Norra','200','140'],['Södra','200','60']])),
  V('Enligt Skolverket beror ungefär 25 procent av ökningen av skolsegregationen mellan 1998 och 2024 på skolvalet, alltså att elever kan välja skola. En elev skriver: ”Utan skolval försvinner en fjärdedel av skolsegregationen.” Vad är fel?', 'Siffran gäller ökningen och inte hela segregationen.',
    [['Siffran är för låg, för skolvalet är den största orsaken.','Hur stor del av ökningen blir kvar om 25 procent beror på skolvalet?'],['Siffran gäller bara hur det var före 1998.','Vilka år nämner Skolverket?']],
    ['Läs orden precis före ”skolsegregationen” i den första meningen.','Fanns det segregation redan 1998?'],
    'En del av uppdelningen fanns redan 1998. Siffran förklarar det som har kommit till sedan dess. Resten av ökningen, ungefär 75 procent, beror enligt Skolverket på att vi bor mer uppdelat.'),
  V('Ett förslag är att den som söker jobb i kommunen ska vara anonym i början, så att chefen inte ser namnet. Vilken orsak till ojämlikhet vill förslaget påverka?', 'Att någon väljs bort bara för sitt namn',
    [['Att det finns för få lediga jobb i kommunen','Blir jobben fler när ansökan är anonym?'],['Att den som söker saknar rätt utbildning','Ändras personens utbildning av att namnet är dolt?']],
    ['Vad är det chefen inte får veta?','Vilket problem försvinner när just den uppgiften är dold?'],
    'Förslaget riktar sig mot en enda orsak. Den som i stället tror att problemet är språket eller utbildningen föreslår kanske kurser eller tydligare krav på att lära sig svenska. När du läser ett förslag kan du alltid fråga: Vilken orsak räknar det med?'),
  V('Många läkare flyttar från land A till land B, där lönen är högre. Vem kan förlora på det?', 'Land A, som har utbildat läkarna och behöver dem',
    [['Land B, som får fler läkare till sina sjukhus','Får land B mer eller mindre av det som behövs i vården?'],['Ingen, för läkarna får högre lön än förut','Läkarna tjänar på det. Vilka patienter blir utan läkare?']],
    ['Vad har varje land före och efter flytten?','Vem har betalat för läkarnas utbildning?'],
    'Land A kan få brist på läkare. Men bilden har flera sidor: många skickar pengar till sin familj, och en del flyttar hem igen med ny kunskap. Samma flytt kan alltså ge både vinster och förluster.'),
  V('Vad är Ada och Bo överens om?', 'Att det finns företag som saknar personal',
    [['Att fler ska få flytta hit för att arbeta','Vad säger Bo om det?'],['Att utbildning är det bästa sättet att få personal','Nämner Ada utbildning?']],
    ['Vilket problem utgår båda från?','Skilj på problemet och på lösningen.'],
    'De ser samma problem men vill lösa det på olika sätt. Hur många som ska få flytta till Sverige och vilka regler som ska gälla är politiska frågor där partierna tycker olika. Det blir ett bättre samtal om man först hittar det man är överens om.',
    TEXT('Två röster (skrivna för övningen)', 'Ada: ”Företagen hittar inte personal. Låt fler flytta hit för att arbeta.”', 'Bo: ”Företagen hittar inte personal. Men utbilda först dem som redan bor här och saknar jobb.”')),
  T('Tidningarna skriver nästan bara om brott i ett område. Någon som aldrig har varit där säger: ”Alla som bor där är likadana.” Vad kallas en sådan åsikt, som man har bestämt i förväg? Svara med ett ord på sex bokstäver. Det börjar på för-.', 'fördom', ['fördomar','en fördom','fördommar','fördomen','fördomsfull'],
    [['förtal','Det är att sprida skadliga uppgifter om en viss person. Vad kallas en åsikt om en hel grupp som man inte känner?'],['förslag','Ett förslag är något man vill göra. Vad kallas en dom som man fäller i förväg?']],
    ['Vad vet personen egentligen om dem som bor där?','Ordet används när någon dömer en hel grupp utan att känna den.'],
    'Ordet är fördom. Tidningarna kan ha rätt i det de skriver, men ett urval av händelser säger inte hur alla som bor där är.', 'Personen fäller en dom före den vet något. Vilket ord på för- är det?'),
  O('Ett dåligt rykte kan göra en stad mer uppdelad. I det här påhittade exemplet börjar det med medierna. Ordna händelserna.', ['En del av dem som bor där flyttar till andra områden.','Medierna skriver bara om problemen i området.','Affären i området får färre kunder och stänger.','Allt fler får en dålig bild av området.'], 'BDAC',
    ['Vad händer med människors bild av området när de bara läser om problem?','Vad måste ha hänt innan affären får färre kunder?'],
    'Bilden i medierna (B) sprids (D), en del flyttar (A) och affären stänger (C). Så behöver det inte gå. Många trivs och bor kvar, och kedjan kan brytas, till exempel med bra skola och service.', 'Varför flyttar en del därifrån? Och varför får affären färre kunder?'),
  V('En kommun startar läxhjälp i ett område. Året efter har betygen stigit där. Kommunen säger att det beror på läxhjälpen. Vad behöver man veta för att kunna pröva det?', 'Om betygen också har stigit där det inte finns läxhjälp',
    [['Om läxhjälpen är omtyckt av eleverna och deras föräldrar','Kan något vara omtyckt utan att höja betygen?'],['Om politikerna i kommunen är nöjda med resultatet','Visar det vad som orsakade att betygen steg?']],
    ['Vad mer kan ha hänt under samma år?','Vad kan man jämföra området med?'],
    'Om betygen steg lika mycket överallt kan något annat vara orsaken, till exempel nya lärare eller andra prov. Med en jämförelse går det att se om läxhjälpen gjorde skillnad.')
];

omrade({ arskurs:9, amne:'samhallskunskap', omrade:'individer-och-gemenskaper', namn:'Individer och gemenskaper',
  vadKanDu:[
    { del:MI, spar:1, uppgift:P1[3] }, { del:MI, spar:1, uppgift:P1[5] },
    { del:MI, spar:2, uppgift:P2[0] }, { del:MI, spar:2, uppgift:P2[7] },
    { del:MI, spar:3, uppgift:P3[0] }, { del:MI, spar:3, uppgift:P3[5] }
  ],
  delar:{
    [MI]: {
      titel:'Migration, integration och segregation',
      forklaring:[
        '[[Migration]] är att människor flyttar, inom ett land eller mellan länder. Vanliga skäl är arbete, familj, studier och skydd. En [[flykting]] riskerar förföljelse i sitt land och kan få [[asyl]] i ett annat. Många som flyttar till Sverige är födda här och kommer tillbaka.',
        '[[Integration]] handlar om att alla ska kunna delta i samhället med samma rättigheter, skyldigheter och möjligheter. Det går åt två håll. Den som är ny behöver till exempel lära sig språket. Samhället behöver ge alla en ärlig chans.',
        '[[Segregation]] är att grupper lever åtskilda. Uppdelningen kan följa inkomst och utbildning, ursprung eller ålder. Den har flera orsaker samtidigt: skillnader i inkomst, var olika sorters bostäder ligger, vad människor själva väljer och [[diskriminering]].',
        'En följd kan vara att barn går i olika skolor och sällan möts. Vad samhället bör göra är en politisk fråga där människor tycker olika. Skilj därför på [[fakta]], som går att kontrollera, och [[värdering]]ar, som visar vad någon tycker är viktigt.'
      ],
      exempel:{ titel:'Exempel: Så kan du förklara en uppdelad stad', steg:[
        'Vad ser vi? I den påhittade staden Marby bor nästan alla barnfamiljer i norr och nästan alla äldre i söder.',
        'Vilket begrepp passar? Segregation, för två grupper lever åtskilda. Uppdelningen följer ålder.',
        'Vad kan orsaken vara? I norr finns stora radhus. I söder finns små lägenheter med hiss.',
        'Vad blir följden? Barnen och de äldre möts sällan. Skolan ligger långt från dem som skulle vilja hjälpa till där.',
        'Vad kan man tycka? En vill blanda stora och små bostäder. En annan vill hellre ha en träffpunkt mitt i staden. Båda har skäl för sitt förslag.'] },
      ord:{ 'migration':'Att människor flyttar, inom ett land eller mellan länder.', 'integration':'Att alla kan delta i samhället med samma rättigheter, skyldigheter och möjligheter.', 'segregation':'Att grupper lever åtskilda.', 'flykting':'En person som har lämnat sitt land och riskerar förföljelse där.', 'asyl':'Skydd i ett annat land.', 'diskriminering':'När någon behandlas sämre för till exempel sitt ursprung, sitt kön eller sin ålder.', 'fakta':'Uppgifter som går att kontrollera.', 'värdering':'Vad någon tycker är viktigt eller rätt.',
        'förföljelse':'När någon jagas, fängslas eller skadas, till exempel för sin tro eller sina åsikter.', 'medborgare':'En person som har medborgarskap i ett land. Det ger till exempel rätt till landets pass.', 'utrikes född':'Född i ett annat land än det man bor i.', 'ursprung':'Var en person eller personens familj kommer ifrån.', 'inkomst':'Pengar som man får, till exempel lön.', 'medelinkomst':'Alla inkomster ihop, delat med antalet personer.', 'socioekonomisk':'Som har med inkomst, utbildning och arbete att göra.', 'etnisk':'Som har med ursprung och kultur att göra.', 'demografisk':'Som har med befolkningen att göra, till exempel ålder.', 'procentenhet':'Skillnaden mellan två procenttal.', 'hyresvärd':'Den som äger en bostad och hyr ut den.', 'anonym':'Utan att namnet syns.', 'statistik':'Siffror som någon har samlat in och ordnat.', 'rykte':'Vad människor säger och tror om något.' },
      antal:8, spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{
        uppgift:'I den påhittade orten Alvhamn bor de som har bott där länge i den gamla byn. De som har flyttat dit de senaste åren bor i nya hus på andra sidan järnvägen. Grupperna möts sällan. Förklara läget med begreppen segregation och integration. Ta med två orsaker, en följd och två olika åsikter om vad kommunen bör göra. Skriv 7–9 meningar.',
        checklista:['Jag använder begreppen segregation och integration.','Jag ger två orsaker och en följd.','Jag visar två olika åsikter med skäl.','Jag har skrivit 7–9 meningar.'],
        exempel:'Alvhamn är segregerat, eftersom … En orsak kan vara … En annan orsak kan vara … Det kan leda till … Några tycker att … Andra tycker att …',
        modell:{
          1:'I Alvhamn finns segregation, för två grupper bor åtskilda. En orsak är att de nya husen byggdes på andra sidan järnvägen. En annan orsak är att människor gärna bor nära dem de redan känner. En följd är att grupperna inte lär känna varandra. Då går integrationen långsamt, för alla får inte samma chans att delta i det som händer på orten. Några tycker att kommunen ska ordna en gemensam träffpunkt, för då får alla en plats att mötas på. Andra tycker att pengarna ska gå till skolan, för där möts barnen varje dag.',
          2:'Alvhamn är segregerat, eftersom de som har bott där länge och de som är nya lever på var sin sida av järnvägen. En orsak är att det bara fanns plats för nya hus på den ena sidan. En annan kan vara att bostäderna kostar olika mycket. Följden kan bli att de nya invånarna inte får veta vilka jobb och föreningar som finns. Då går integrationen långsammare. Integration går åt två håll, så både föreningarna och de nya invånarna behöver ta kontakt. Några vill att kommunen bygger en gångbro, så att vägen blir kortare. Andra säger att en bro inte räcker och vill hellre ge pengar till föreningar som värvar medlemmar på båda sidor.',
          3:'Uppdelningen i Alvhamn är ett exempel på segregation, men det behöver inte vara någon som ville ha det så. Kommunen byggde där marken var ledig, och den som flyttade in tog den bostad som fanns. När grupperna väl bor åtskilda fortsätter det, eftersom man oftast umgås med sina grannar. En följd kan bli att varje sida får fördomar om den andra. Det gör integrationen långsammare, för den bygger på att alla får samma möjligheter att delta. En åsikt är att kommunen ska blanda nya och gamla hus när den bygger nästa gång. Skälet är att vardagliga möten då sker av sig själva. En annan åsikt är att var och en ska få välja sina kontakter, och att kommunen bara ska se till att service och skola är lika bra. För att välja behöver kommunen veta om människor saknar kontakt eller är nöjda som det är.' } }
    }
  }
});
})();
/* === SLUT: individer-och-gemenskaper === */
