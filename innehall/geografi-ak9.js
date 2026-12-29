/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 9: Geografiska förhållanden, mönster och processer */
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

const GRUVA = TEXT('Orten vid gruvan',
  'Grängesberg ligger i Bergslagen. Där bröt man järnmalm i flera hundra år. På 1900-talet var gruvan en av de största i Mellansverige. Människor flyttade dit från hela Sverige, för gruvan behövde folk. Orten fick affärer, skolor och ett stort föreningsliv.',
  'I slutet av 1989 stängdes gruvan, för den gick inte längre med vinst. Många som hade arbetat där måste söka jobb på andra orter. När de flyttade fick affärerna färre kunder.',
  'I dag är gruvområdet ett besöksmål, och en del har stannat eller flyttat tillbaka.');
const GRUVA2 = TEXT('Orten vid gruvan',
  'Grängesberg ligger i Bergslagen. Där bröt man järnmalm i flera hundra år. På 1900-talet var gruvan en av de största i Mellansverige. Människor flyttade dit från hela Sverige, för gruvan behövde folk. Orten fick affärer, skolor och ett stort föreningsliv.',
  'I slutet av 1989 stängdes gruvan, för den gick inte längre med vinst. Många som hade arbetat där måste söka jobb på andra orter. När de flyttade fick affärerna färre kunder.',
  'I dag är gruvområdet ett besöksmål, och en del har stannat eller flyttat tillbaka.',
  'Samma sak har hänt på fler orter i Bergslagen. När en gruva eller ett järnverk stängde påverkades hela orten. Skolor fick färre elever, och hus blev tomma. Andra orter klarade sig bättre, för där fanns flera olika företag. När ett av dem stängde kunde människor söka arbete hos ett annat.');
const BJORKA = TEXT('Björkå blir mindre (skrivet för övningen)',
  'I kommunen Björkå bor 6 000 personer. För trettio år sedan var de 9 000. De flesta som flyttar är mellan 19 och 25 år. Nu ska kommunen bestämma hur pengarna ska användas de närmaste tio åren.',
  'Nadira i kommunstyrelsen vill locka hit nya invånare. ”Vi har billiga hus och snabbt internet. I dag kan många arbeta hemifrån. Bygger vi en ny förskola kommer barnfamiljerna.”',
  'Pelle, som sitter i samma styrelse, håller inte med. ”Vi har försökt i tjugo år. Vi borde planera för att vi blir färre. Då kan vi stänga tomma lokaler och ge god vård till dem som bor här.”',
  'Båda tycker om sin kommun. Båda har också sett samma siffror. Mötet slutar utan beslut. Styrelsen ska först ta reda på hur det har gått för andra kommuner.');

const S1 = [
  V('Ilona ska flytta från en by till Linköping. Det finns flera skäl. Vilket av dem är en skjutfaktor, alltså något som får Ilona att lämna byn?', 'Bussen till byn har slutat gå.',
    [['I Linköping bor Ilonas partner.','Finns det skälet i byn eller i staden? Skjuter det bort eller drar det till sig?'],['I Linköping finns en stor kör.','Kören finns på den nya platsen. Vad är det i byn som har ändrats?']],
    ['Vilket av skälen handlar om platsen som Ilona lämnar?','Skriv ”by” eller ”stad” bredvid varje skäl. Vilket får ordet by?'],
    'Skjutfaktorer finns på platsen man lämnar. Här är det bussen som har försvunnit. Partnern och kören är dragfaktorer, för de lockar på den nya platsen. De flesta flyttar har flera skäl på samma gång.'),
  V('Samir har fått ett jobb i Göteborg och vill flytta dit från Luleå. Mellan två platser kan det finnas hinder, alltså sådant som gör en flytt krånglig. Vad är ett hinder här?', 'Det finns inga lediga bostäder i Göteborg.',
    [['Jobbet i Göteborg verkar mer spännande.','Gör det flytten krånglig, eller är det ett skäl att flytta?'],['Samirs arbetsplats i Luleå ska stänga.','Gör det att Samir stannar, eller att Samir vill lämna Luleå?']],
    ['Vad kan stoppa Samir, även om Samir gärna vill flytta?','Pröva varje svar: får det Samir att vilja flytta, eller står det i vägen?'],
    'Samir har skäl att flytta, men utan bostad går det inte. Andra hinder kan vara avstånd, kostnader, språk eller lagar. Därför räcker det inte att titta på skjut- och dragfaktorer när man förklarar flyttningar.'),
  N('Under ett år flyttar 840 personer till kommunen Sandvik. Samma år flyttar 910 personer därifrån (skrivet för övningen). Hur många invånare förlorar kommunen på flyttningarna?', 70,
    [[1750,'Du har lagt ihop talen. Hur blir det om de som kommer vägs mot dem som lämnar?'],[910,'Så många lämnar kommunen. Men hur många kommer dit samma år?']],
    ['Vilket av talen är störst: de som kommer eller de som lämnar?','Räkna ut skillnaden mellan de två talen.'],
    '910 − 840 = 70 personer. Det flyttar alltså folk åt båda hållen hela tiden. Det är skillnaden som avgör om en kommun växer eller krymper genom flyttningar.'),
  V('Tre personer lämnar sina hemorter. Vem av dem har minst möjlighet att välja?', 'Nadia, som staten hotar med fängelse för artiklar om regeringen',
    [['Lea, som ska läsa till ingenjör vid ett universitet i en större stad','Vad händer om Lea stannar? Är Lea i fara då?'],['Erik, som har fått ett bättre betalt arbete i Oslo','Kan Erik tacka nej och fortsätta leva som förut?']],
    ['Vad händer med var och en av dem om de stannar?','Skilj på att vilja flytta och att behöva flytta för att vara trygg.'],
    'Lea och Erik kan stanna om de vill. För Nadia är det farligt att vara kvar. Flyttar man för att skydda sig från hot, krig eller förföljelse kallas det påtvingad migration. Den som flyr har sällan ett verkligt val.'),
  V('I kommunen Norrsele har många mellan 20 och 30 år flyttat till andra orter (skrivet för övningen). Vad är den troligaste följden för skolorna i Norrsele femton år senare?', 'Klasserna blir mindre, för färre barn har fötts där.',
    [['Klasserna blir större, för de äldre bor kvar.','Går de äldre invånarna i skolan? Vilka är det som brukar få barn?'],['Klasserna är lika stora, för skolorna finns kvar.','Skolhuset står kvar. Men hur många barn finns det som kan gå där?']],
    ['I vilken ålder är det vanligt att få barn?','Följ kedjan: unga vuxna flyttar, och sedan … Vad händer med antalet barn?'],
    'När unga vuxna flyttar föds deras barn någon annanstans. Därför märks flytten i skolan många år senare. En flytt påverkar alltså inte bara dem som flyttar, utan också platsen de lämnar.'),
  V('Läs texten. Vad var den viktigaste dragfaktorn, alltså det som lockade människor till Grängesberg förr?', 'Arbetet i gruvan',
    [['Affärerna på orten','Fanns affärerna där före människorna, eller växte de fram när folk hade kommit?'],['Närheten till Stockholm','Står det något om Stockholm i texten? Vad behövde gruvan?']],
    ['Varför kom människor från hela Sverige till just den orten?','Leta i det första stycket. Vad fanns det gott om där?'],
    'Gruvan behövde folk, och det drog människor till orten. Affärer, skolor och föreningar kom sedan, när många bodde där. Ett enda stort företag kan alltså få en hel ort att växa.', GRUVA),
  O('Ett företag öppnar en stor fabrik i en mindre stad. Ordna det som händer, från orsak till följd.', ['Människor från andra orter flyttar till staden.','Kommunen bygger ett nytt bostadsområde.','Företaget söker 500 personer till fabriken.','Lägenheterna räcker inte till alla som har kommit.'], 'CADB',
    ['Varför kommer människor till staden?','Man bygger nya hus när något saknas. Vad måste då ha hänt först?'],
    'Företaget söker folk (C), och människor flyttar dit (A). Då tar lägenheterna slut (D), och kommunen bygger (B). Inflyttning kan ge både nya jobb och problem som måste lösas.', 'Vad är det som sätter i gång allt? Börja där och fråga sedan: vad ledde det till?'),
  V('De flesta som flyr från ett krig stannar i sitt eget land eller i ett grannland. Vad är ett vanligt skäl till det?', 'De hoppas kunna återvända hem när det blir lugnt.',
    [['De får söka skydd bara i ett land som ligger nära.','Finns det en sådan regel? Vad finns kvar nära hemmet?'],['De vill hellre bo i en stad än på landsbygden.','Finns det städer i länder långt bort också? Vad finns kvar i det egna landet?']],
    ['Vad har den som flyr lämnat kvar?','Tänk på hus, släkt, språk och arbete. Var vill man då vara när kriget tar slut?'],
    'Många vill hem så snart det går. De kan också ha släkt i närheten eller tala språket i området. Andra har inte råd med en lång resa. I slutet av 2025 var 58 av 100 på flykt i sitt eget land (källa: UNHCR 2026).'),
  T('Stockholm har omkring en miljon invånare i kommunen. Tokyo, Kairo och São Paulo har var och en fler än 10 miljoner. Vad kallas en så stor stad? Skriv ett ord.', 'megastad', ['megastäder','en megastad','megastaden','mega stad','megacity','megacities'],
    [['storstad','Stockholm är också en storstad. Vilken förled betyder ”jättestor”?'],['huvudstad','São Paulo är inte huvudstad i Brasilien. Vad har de tre städerna gemensamt?']],
    ['Vilket kort ord betyder ”jättestor” och används i början av andra ord?','Ordet är sammansatt. Den andra halvan är ”stad”. Den första finns också i ord för många miljoner byte.'],
    'Städer med fler än 10 miljoner invånare kallas megastäder. År 1975 fanns det 8 i världen, och år 2025 fanns det 33 (källa: FN). Men de flesta som bor i städer bor i mindre städer än så.', 'Ordet slutar på -stad. Vilken förled betyder ”jättestor”?')
];
const S2 = [
  V('Läs texten. Skjutfaktorer får människor att lämna en plats, och dragfaktorer lockar dem dit. Vad visar texten om de två?', 'Samma gruva drog först till sig folk och fick dem sedan att flytta.',
    [['Gruvan drog till sig folk hela tiden, men skolorna fick dem att flytta.','Vad hände i slutet av 1989? Vad står det om skolorna?'],['Gruvan fick folk att flytta redan från början, för arbetet var farligt.','Växte orten eller krympte den när gruvan var i gång?']],
    ['Vad betydde gruvan för orten före 1989, och vad betydde den efteråt?','Jämför det första och det andra stycket. Åt vilket håll flyttade folk?'],
    'Så länge gruvan behövde folk var arbetet en dragfaktor. När den stängde blev bristen på arbete en skjutfaktor. En ort som lever på ett enda stort företag kan alltså vända snabbt.', GRUVA2),
  V('Priya arbetar på ett sjukhus i Dubai. Föräldrarna odlar ris i en by i Indien, och Priya skickar pengar dit. Varför är pengarna till störst hjälp ett år när regnet uteblir?', 'Priyas lön påverkas inte av skörden i byn.',
    [['Priyas lön höjs när riset blir dyrare i byn.','Vem betalar lönen? Har sjukhuset i Dubai något med byns ris att göra?'],['Priyas pengar gör att riset växer ändå.','Vad behöver riset för att växa? Vad kan pengarna användas till i stället?']],
    ['Vad händer med föräldrarnas egen inkomst det året?','Familjen har två inkomster. Vilken beror på vädret, och vilken gör det inte?'],
    'Familjen har två inkomster från olika platser. När den ena sviktar finns den andra kvar. Pengar som utflyttade skickar hem är viktiga för många länder. År 2024 var summan större än allt bistånd (källa: Världsbanken).'),
  N('En stad har 40 000 invånare. Under ett år flyttar 2 300 personer in och 1 900 flyttar ut. Samma år föds 420 och 370 dör (skrivet för övningen). Hur många fler invånare har staden efter året?', 450,
    [[400,'Du har räknat med dem som flyttar. Vilka fler förändringar står det om?'],[50,'Det är skillnaden mellan födda och döda. Hur blir det när flyttningarna räknas med?'],[350,'Du har dragit ifrån 50 i stället för att lägga till. Föds det fler eller färre än det dör?'],[40450,'Så många bor i staden efter året. Hur många fler är det än förut?']],
    ['På vilka två sätt kan en stad få fler invånare?','Räkna ut flyttningarna först och födda och döda sedan. Lägg ihop de två svaren.'],
    'Flyttningar: 2 300 − 1 900 = 400. Födda och döda: 420 − 370 = 50. Tillsammans 450 personer. Städer växer alltså av två skäl, men här betyder inflyttningen mest.'),
  V('På 1960-talet var det ont om arbete i delar av Norrland. Fabriker i södra Sverige sökte folk. Staten betalade flyttbidrag till arbetslösa som tog ett jobb på en annan ort. Vad gjorde bidraget?', 'Det minskade ett hinder, nämligen kostnaden för flytten.',
    [['Det skapade en ny skjutfaktor, nämligen bristen på arbete.','Fanns bristen på arbete före bidraget eller efter? Vad betalade staten för?'],['Det tvingade arbetslösa att lämna sina hem i Norrland.','Är ett erbjudande om pengar samma sak som ett tvång?']],
    ['Vad kostar det att flytta långt?','Skjutfaktorn och dragfaktorn fanns redan. Vad ändrade bidraget?'],
    'Bristen på arbete och jobben i söder fanns redan. Bidraget gjorde det billigare att resa och börja om. En del såg det som en hjälp. Andra protesterade och ville att jobben skulle komma till Norrland i stället.'),
  V('Tabellen visar åldrarna i två kommuner. Vad behöver Tallbo troligen planera för de närmaste tio åren?', 'Fler behöver omsorg, men färre kan arbeta med den.',
    [['Fler behöver förskola, men färre kan bygga den.','Hur många i Tallbo är i den ålder då man brukar få barn?'],['Lika många behöver omsorg i de båda kommunerna.','Jämför den sista kolumnen. Vad händer när de personerna blir tio år äldre?']],
    ['Vilken åldersgrupp är störst i Tallbo?','Gör alla tio år äldre i tankarna. Vilka arbetar då, och vilka har slutat arbeta?'],
    'I Tallbo är många äldre och få unga vuxna. Om tio år behöver fler hjälp samtidigt som färre är i arbetsför ålder. Det är ofta en följd av att unga har flyttat därifrån under lång tid.',
    TABELL('Av 100 invånare (skrivet för övningen)', ['Kommun','20–39 år','Över 65 år'], [['Tallbo','16','34'],['Kungsnäs','31','15']])),
  O('Klimatet kan påverka var människor bor. Ordna det som händer i en by vid kusten, från orsak till följd.', ['En i familjen tar arbete i staden under torrtiden.','Havet stiger, och saltvatten tränger in i jorden.','Hela familjen flyttar till staden för gott.','Risskördarna blir mindre varje år.'], 'BDAC',
    ['Varför blir skördarna mindre?','Många prövar en tillfällig lösning först. Vad gör familjen innan den flyttar för gott?'],
    'Saltvattnet kommer först (B) och gör skördarna mindre (D). Då arbetar en i familjen i staden en del av året (A). När det inte räcker flyttar alla (C). De flesta som flyttar när miljön ändras flyttar inom sitt eget land.', 'Vad är det i naturen som ändras först? Vad betyder det för jordbruket?'),
  T('Farida har lämnat sitt hem när det blev krig. Nu bor Farida i en annan del av samma land och har alltså inte passerat någon gräns. Vad kallas en person i den situationen? Ordet börjar på intern-.', 'internflykting', ['internflyktingar','en internflykting','intern flykting','internfördriven','internt fördriven'],
    [['flykting','Nästan. Vilken förled visar att det gäller inom landet?'],['migrant','Det ordet gäller alla som flyttar. Vilket ord visar att Farida har flytt inom sitt land?']],
    ['Vad kallas en person som har flytt från krig?','Sätt ihop förleden i frågan med det ord du tänker på.'],
    'Den som har flytt inom sitt eget land kallas internflykting. I slutet av 2025 fanns det 68,7 miljoner i världen (källa: UNHCR 2026). De har ofta lika stort behov av hjälp, men det egna landet har ansvaret.', 'Ordet har två delar. Den första är intern-. Vad kallas en person som har flytt?'),
  V('En stad växer med 200 000 invånare om året. I utkanten bygger många som har flyttat in sina egna små hus. Där saknas vattenledningar och asfalt. Vad är den bästa förklaringen?', 'Staden växer snabbare än bostäder och ledningar hinner byggas.',
    [['De som flyttar in vill hellre bo utan vattenledningar än nära stadens centrum.','Skulle någon välja bort rent vatten? Vad är det som inte räcker till?'],['Staden har slutat växa, och därför behövs inga nya ledningar.','Vad står det om hur många som flyttar dit varje år?']],
    ['Hur många nya bostäder behövs varje år om 200 000 kommer?','Jämför två hastigheter: hur fort folk kommer och hur fort staden bygger.'],
    'Behovet av bostäder ökar snabbare än staden klarar att bygga. Då löser människor problemet själva. Många områden får senare vatten, el och gator, ofta efter att invånarna har krävt det.'),
  V('Med en ny järnväg tar resan från småstaden Aspnäs till storstaden 25 minuter i stället för 70. Sedan börjar fler flytta till Aspnäs (skrivet för övningen). Vad förklarar det bäst?', 'Man kan bo i Aspnäs och ändå arbeta i storstaden.',
    [['Storstadens arbetsplatser har flyttat ut till Aspnäs.','Vad är det som har ändrats enligt texten: arbetsplatserna eller resan?'],['Tåget gör att det föds fler barn i Aspnäs än förut.','Texten säger att fler flyttar dit. Hur kan en kortare resa locka dem?']],
    ['Vad blir möjligt på 25 minuter men inte på 70?','Tänk på en person som ska till arbetet varje dag. Var kan den personen bo nu?'],
    'En kortare resa tar bort ett hinder. Den som pendlar kan ha ett jobb i staden och en billigare bostad utanför. Flyttningar går alltså inte bara från land till stad. Vägar och tåg påverkar var människor bosätter sig.')
];
const S3 = [
  N('År 1990 bodde 6 av ett lands 20 miljoner invånare i städer. År 2025 bodde 18 av 40 miljoner i städer (skrivet för övningen). Med hur många procentenheter har andelen i städer ökat? Procentenheter är skillnaden mellan två procenttal.', 15,
    [[12,'Det är hur många miljoner fler som bor i städer. Hur stor andel var det varje år?'],[200,'Så många procent fler personer bor i städer. Frågan gäller andelen av alla invånare. Hur stor var den varje år?'],[45,'Det är andelen år 2025. Hur stor var andelen år 1990?']],
    ['Hur många procent är 6 av 20?','Räkna ut andelen för varje år. Jämför sedan de två procenttalen.'],
    '6 / 20 = 30 procent, och 18 / 40 = 45 procent. 45 − 30 = 15 procentenheter. Antalet i städer blev tre gånger så stort, men andelen ökade mindre. Det beror på att hela landet fick fler invånare.'),
  V('I ett land växer städerna från 2 till 3 miljoner invånare. Landsbygden växer från 4 till 6 miljoner. Kim säger: ”Landet har urbaniserats, för städerna växer.” Vad är fel?', 'Lika stor andel som förut bor i städerna.',
    [['Färre personer än förut bor i städerna.','Jämför 2 och 3 miljoner. Har antalet minskat?'],['Landsbygden har fått fler än städerna.','Det stämmer. Men vad måste ändras för att det ska kallas urbanisering: antalet eller andelen?']],
    ['Hur stor del av alla bodde i städer före och efter?','Räkna ut alla invånare varje gång: 2 av 6 och 3 av 9. Jämför.'],
    'Urbanisering betyder att andelen som bor i städer ökar. Här är den en tredjedel både före och efter. Att det är fler på landsbygden är sant, men det förklarar inte ensamt vad som är fel. Det är andelen man måste räkna ut.'),
  V('Bereket hade en gård. Först kom tre år med torka. Sedan steg priset på mat, och en väpnad grupp tog över vägarna. Då lämnade Bereket landet. I ett formulär ska Bereket kryssa för ett enda skäl. Vad är problemet?', 'Skälen hänger ihop, så ett kryss ger en ofullständig bild.',
    [['Skälen är för gamla, så inget av dem gäller längre.','Säger texten att problemen är över? Hur påverkade de varandra?'],['Torkan var det enda skälet, så det finns inget att välja på.','Vad hände efter torkan? Skulle Bereket ha rest om bara torkan hade kommit?']],
    ['Vilket av skälen skulle du stryka utan att berättelsen ändras?','Rita pilar mellan torkan, priserna och den väpnade gruppen. Vad gör det ena med det andra?'],
    'Torka, höga priser och osäkerhet förstärkte varandra. Statistik med en enda orsak per person är enkel att räkna men gömmer sådana samband. Därför behövs också intervjuer när man vill förstå varför människor flyttar.'),
  V('I slutet av 2025 bodde 65 procent av flyktingarna i världen i ett land som gränsar till deras eget (källa: UNHCR 2026). Vad kan man säga säkert av den siffran?', 'Ungefär en av tre bodde längre bort än i ett grannland.',
    [['Ungefär en av tre hade fått flytta hem igen.','Är den som har flyttat hem fortfarande med i siffran? Vad delas flyktingarna in efter?'],['Ungefär två av tre ville stanna i grannlandet för alltid.','Mäter siffran var människor bor eller vad de önskar?']],
    ['Vad är det siffran delar upp: var människor bor eller vad de vill?','Hur många procent är kvar när du drar bort 65 från 100?'],
    '100 − 65 = 35 procent, alltså ungefär en av tre, bodde i ett land längre bort. Siffran berättar inget om vad människorna vill eller hur de har det. Den gäller inte heller dem som är på flykt inom sitt eget land.'),
  V('Läs texten. Vad är Nadira och Pelle egentligen oense om?', 'Om det går att vända utvecklingen i kommunen',
    [['Om det är sant att kommunen har blivit mindre','Vad står det i sista stycket om siffrorna?'],['Om de som bor i kommunen ska få god vård','Vad säger Pelle om vården? Säger Nadira något emot det?']],
    ['Vad tror var och en av dem om framtiden?','Skilj på fakta som båda godtar och det som de tror ska hända.'],
    'Båda vet att 9 000 har blivit 6 000. Nadira tror att nya invånare kan lockas dit. Pelle tror inte det och vill planera för färre. Det är alltså olika tankar om framtiden, inte olika fakta.', BJORKA),
  V('Läs texten. Vilken uppgift skulle vara till störst hjälp för att pröva Nadiras förslag?', 'Hur många som flyttade till liknande kommuner som byggde förskolor',
    [['Hur många barn som gick i förskolan i Björkå för trettio år sedan','Berättar det vad en ny förskola skulle leda till i dag?'],['Hur många i Björkå som tycker att förskolor är viktiga','Visar det om nya familjer skulle flytta in?']],
    ['Vad påstår Nadira ska hända om kommunen bygger?','Nadira påstår en orsak och en följd. Var kan man se om det har fungerat på riktigt?'],
    'Nadira säger att en förskola lockar barnfamiljer. Det kan prövas genom att titta på kommuner som redan har gjort så. Man bör också jämföra med liknande kommuner som inte byggde. Annars vet man inte om det var förskolan som avgjorde.', BJORKA),
  O('Utflyttning kan leda till ännu mer utflyttning. Ordna händelserna så att de visar hur det går till på en liten ort.', ['Fler familjer flyttar, för det är långt till mat och skola.','Många unga söker arbete på andra orter och flyttar.','Affären får för få kunder och stänger.','Två företag på orten slutar anställa folk.'], 'DBCA',
    ['Varför får affären färre kunder?','Ett av skeden är början på allt, och ett är en andra flytt. Vad ligger mellan de två flyttarna?'],
    'Företagen slutar anställa (D), och unga flyttar (B). Då stänger affären (C), och det får ännu fler att lämna (A). Det kallas ibland en ond cirkel. För att bryta den måste någon del av kedjan ändras.', 'Det finns två olika flyttar i kedjan. Vad ledde till den första, och vad ledde till den andra?'),
  T('FN räknar med att två tredjedelar av världens folkökning fram till 2050 sker i städer. Ingen vet säkert. FN bygger på hur det har varit och hur det ser ut nu. Vad kallas en sådan beräkning om framtiden? Skriv ett ord.', 'prognos', ['prognosen','en prognos','prognoser','framtidsprognos','befolkningsprognos'],
    [['gissning','En gissning kan man göra utan fakta. Vad kallas det när man räknar med hjälp av data?'],['hypotes','En hypotes ska prövas i en undersökning. Vilket ord används också om vädret i morgon?']],
    ['Vilket ord använder man om vädret de närmaste dagarna?','Ordet börjar på pro-, som betyder ”framåt”.'],
    'Det är en prognos. Den bygger på data men också på antaganden, till exempel om hur många barn som föds. Därför kan en prognos behöva räknas om. I diagram ritas framtiden ofta med streckad linje.', 'Tänk på väderrapporten. Vad kallas det som sägs om morgondagen?'),
  V('Land A betalar läkarnas utbildning. Många av dem flyttar sedan till land B, där lönen är högre. Vilket förslag tar hänsyn både till läkarnas frihet och till det som land A förlorar?', 'Land B betalar en del av utbildningarna i land A.',
    [['Land A förbjuder nya läkare att resa utomlands.','Vems frihet försvinner då? Vilka två saker skulle förslaget ta hänsyn till?'],['Land B höjer lönen för alla sina läkare.','Blir det fler eller färre som lämnar land A då?']],
    ['Vad förlorar land A när läkarna flyttar?','Pröva varje förslag två gånger: Får läkarna välja själva? Får land A något tillbaka?'],
    'Läkarna får fortfarande välja var de vill bo, och land A får pengar till nya utbildningar. Förslaget löser inte allt, för det kan ändå bli ont om läkare. Migration ger ofta följder som två platser behöver lösa tillsammans.')
];

omrade({ arskurs:'9', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak9-migration-urbanisering', spar:1, uppgift:S1[0] },
    { del:'geografi-ak9-migration-urbanisering', spar:1, uppgift:S1[4] },
    { del:'geografi-ak9-migration-urbanisering', spar:2, uppgift:S2[3] },
    { del:'geografi-ak9-migration-urbanisering', spar:2, uppgift:S2[7] },
    { del:'geografi-ak9-migration-urbanisering', spar:3, uppgift:S3[1] },
    { del:'geografi-ak9-migration-urbanisering', spar:3, uppgift:S3[4] }
  ],
  delar:{
    'geografi-ak9-migration-urbanisering':{
      titel:'Migration och urbanisering',
      forklaring:[
        '[[Migration]] betyder att människor flyttar för att bo på en ny plats. [[Skjutfaktorer|skjutfaktor]] får någon att lämna en plats. [[Dragfaktorer|dragfaktor]] lockar till en ny. Mellan platserna finns ofta [[hinder]], till exempel kostnader eller lagar.',
        'Människor flyttar av många skäl: arbete, studier, kärlek, klimat eller trygghet. Den som flyr från krig eller förföljelse har sällan ett verkligt val. De flesta som flyr stannar i sitt eget land eller i ett grannland.',
        'Många flyttar till en stad. När en allt större andel bor i städer kallas det [[urbanisering]]. År 1950 bodde 20 av 100 människor i städer. År 2025 var det 45 av 100 (källa: FN).',
        'En flytt får följder på två ställen. Platsen man lämnar kan få färre unga och mindre service. Platsen man kommer till kan få fler som arbetar, men också brist på bostäder.'
      ],
      exempel:{ titel:'Exempel: varför flyttar Luca från Neapel till Malmö?', steg:[
        'Skjutfaktor: i Neapel har Luca bara fått korta anställningar som kock.',
        'Dragfaktor: i Malmö bor Lucas fästman, och en restaurang söker folk.',
        'Hinder: Luca kan ingen svenska och måste lära sig språket.',
        'Följd för Neapel: en utbildad kock mindre. Följd för Malmö: en restaurang som kan ha öppet fler kvällar.',
        'Slutsats: Luca hade flera skäl, och både kärlek och arbete spelade in.'
      ] },
      ord:{
        'migration':'Att människor flyttar för att bo på en ny plats, i samma land eller i ett annat.',
        'skjutfaktor':'Något som får människor att lämna en plats.',
        'dragfaktor':'Något som lockar människor till en plats.',
        'hinder':'Något som gör en flytt krånglig eller omöjlig, till exempel kostnader eller lagar.',
        'urbanisering':'Att en allt större andel av befolkningen bor i städer.',
        'flykting':'En person som har flytt till ett annat land undan krig eller förföljelse.',
        'förföljelse':'När någon hotas eller straffas för den man är eller tycker.',
        'andel':'Hur stor del något är av det hela, ofta i procent.',
        'pendla':'Att resa mellan hemmet och arbetet på en annan ort.',
        'landsbygd':'Områden utanför städer och tätorter.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'På ön Kalvö bor 600 personer (skrivet för övningen). Färjan till staden går två gånger om dagen. Gymnasiet finns i staden. Nyligen har ett företag på ön börjat odla tång, och det söker folk. Förklara varför en del lämnar ön och varför andra kan vilja flytta dit. Ta med ett hinder. Skriv också om en följd för ön eller för staden. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför en del lämnar ön och varför andra flyttar dit.','Jag tar med ett hinder.','Jag beskriver en följd för ön eller för staden.','Jag har skrivit 6–8 meningar.'],
        exempel:'En skjutfaktor på Kalvö är att … Det gör att många unga … En dragfaktor är …',
        modell:{
          1:'Gymnasiet finns i staden. Därför lämnar många unga ön. Det är en skjutfaktor. På ön finns ett företag som odlar tång och söker folk. Det är en dragfaktor. Ett hinder är att färjan bara går två gånger om dagen. En följd för staden är att fler unga behöver en bostad där.',
          2:'En skjutfaktor på Kalvö är att det inte finns något gymnasium. Därför måste många unga flytta eller resa långt varje dag. En dragfaktor är det nya företaget, som ger arbete året om. Någon som tycker om havet kan också lockas av naturen. Färjan är ett hinder, eftersom den går så sällan. Den som har barn i staden kan ha problem att hinna hem. Samtidigt får staden fler unga som behöver någonstans att bo. Ön kan i stället få nya invånare som kommer för arbetet.',
          3:'Samma ö kan både locka och skjuta bort människor, beroende på ålder. För en sextonåring är avsaknaden av gymnasium en stark skjutfaktor. För en vuxen som söker arbete kan tångodlingen vara en dragfaktor. Färjan är ett hinder åt båda hållen, eftersom den bara går två gånger om dagen. Fler turer skulle kunna göra att unga bor kvar och reser till skolan. Företaget kan samtidigt ge ön nya invånare. En följd blir då att det behövs fler bostäder på en liten ö. Därför hänger arbete, bostäder och resor ihop.'
        }
      }
    }
  } });
})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 9: Hållbar utveckling */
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

/* Linjediagram med två tänkta framtider. Värden från IPCC 2021 (SSP1-2.6 och SSP3-7.0): 2030, 2050 och 2090. */
const FRAMTID = (() => { const X = a => 40 + (a - 2030) / 60 * 200, Y = g => 190 - g * 40, w = [[2030, 1.5, 1.5], [2050, 1.7, 2.1], [2090, 1.8, 3.6]]; let s = '';
  for (let g = 0; g <= 4; g++) s += `<line x1="40" y1="${Y(g)}" x2="245" y2="${Y(g)}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="32" y="${Y(g) + 5}" text-anchor="end">${g}</text>`;
  for (const [a] of w) s += `<text x="${X(a)}" y="212" text-anchor="middle">${a}</text>`;
  const L = (k, st) => `<polyline points="${w.map(r => X(r[0]) + ',' + Y(r[k])).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" ${st}/>`;
  s += L(1, 'stroke-dasharray="7 5"') + L(2, '');
  s += w.map(r => `<circle cx="${X(r[0])}" cy="${Y(r[2])}" r="4" fill="currentColor"/><rect x="${X(r[0]) - 4}" y="${Y(r[1]) - 4}" width="8" height="8" style="fill:var(--t-bg,var(--n-tint))" stroke="currentColor" stroke-width="1.5"/>`).join('');
  s += `<text x="252" y="${Y(3.6) + 5}">B</text><text x="252" y="${Y(1.8) + 5}">A</text>`;
  return { figure:`<svg viewBox="0 0 300 238" role="img" aria-label="Linjediagram: så mycket varmare än 1850–1900, i grader. Linje A, streckad: år 2030 1,5, år 2050 1,7, år 2090 1,8. Linje B, hel: år 2030 1,5, år 2050 2,1, år 2090 3,6."><text x="0" y="13">Grader varmare än 1850–1900</text>${s}<text x="140" y="232" text-anchor="middle">A: låga utsläpp  B: höga utsläpp</text></svg>` }; })();
const SVERIGE = STAPLAR('Sveriges utsläpp år 2025', 'miljoner ton', 20, 5, [['transporter', 17], ['industri', 14], ['jordbruk', 6], ['övrigt', 10]]);
const VARNING = TEXT('Varningen som når fram',
  'I Bangladesh kommer ibland kraftiga stormar från havet. Sedan 1970-talet finns där ett varningssystem. När en storm är på väg får omkring 76 000 volontärer besked. De går från hus till hus och berättar. De hjälper också äldre till starka hus som är byggda för stormar.',
  'Ungefär hälften av volontärerna är kvinnor. Förut spreds varningarna mest på torg och andra platser där män samlades. Då fick många kvinnor veta för sent.',
  'I dag räddar systemet många liv varje gång det stormar.');
const VARNING2 = TEXT('Varningen som når fram',
  'I Bangladesh kommer ibland kraftiga stormar från havet. Sedan 1970-talet finns där ett varningssystem. När en storm är på väg får omkring 76 000 volontärer besked. De går från hus till hus och berättar. De hjälper också äldre till starka hus som är byggda för stormar.',
  'Ungefär hälften av volontärerna är kvinnor. Förut spreds varningarna mest på torg och andra platser där män samlades. Då fick många kvinnor veta för sent.',
  'I dag räddar systemet många liv varje gång det stormar.',
  'Systemet har byggts upp under lång tid. Volontärerna övar, och de som bor vid kusten får lära sig vad signalerna betyder. Stormarna går förstås inte att stoppa. Men den som får veta i tid hinner ta med sig det viktigaste och gå till ett säkert hus.');
const HAVSNAS = TEXT('Beslutet i Havsnäs (skrivet för övningen)',
  'Orten Havsnäs ligger lågt vid havet. Trettio hus står närmast stranden. Vid två höststormar har vattnet nått fram till trapporna. Nu finns två förslag.',
  'Det ena är en vall längs stranden. Den kostar 60 miljoner kronor och måste byggas på om femtio år. Då kan alla bo kvar. Men stranden, där hela orten badar, försvinner bakom vallen.',
  'Det andra är att kommunen köper husen och låter stranden vara. Det kostar 90 miljoner kronor. De som bor där får pengar till ett nytt hem längre upp. Ingen behöver oroa sig för nästa storm.',
  '”Mitt hus är mitt hem, inte bara ett pris”, säger Ragnhild, som har bott där i fyrtio år. ”Men stranden är allas”, säger Yusuf, som är badvakt. Kommunen ska bestämma i vår.');

const S1 = [
  V('En buss går på diesel. En annan går på el från vindkraft. Varför påverkar dieselbussen klimatet mer när den kör?', 'Dieseln kommer från olja och blir till koldioxid i avgaserna.',
    [['Dieselmotorn är varm och värmer upp luften över hela jorden.','Räcker värmen från en motor till hela jorden? Vad kommer ut ur avgasröret?'],['Dieselbussen är äldre, och gamla fordon påverkar alltid klimatet mer.','Står det något om ålder i frågan? Vad är det som skiljer bränslena åt?']],
    ['Vad kommer ut ur en bil när den bränner olja?','Tänk på vad gasen gör sedan: försvinner den, eller stannar den i luften?'],
    'När diesel brinner bildas koldioxid. Det är en växthusgas, alltså en gas som håller kvar värme. Den kan stanna länge i atmosfären. Därför spelar det roll vilket bränsle vi använder, inte hur varm motorn är.'),
  V('Ett äldreboende sätter upp markiser och ordnar ett svalt rum inför varma somrar. Är det ett sätt att minska utsläppen eller att anpassa sig?', 'Att anpassa sig, för boendet klarar värmen bättre.',
    [['Att minska utsläppen, för rummen blir svalare.','Blir det mindre växthusgas i luften av en markis? Vad är det den hjälper mot?'],['Ingetdera, för en markis ändrar inte klimatet.','Det stämmer att klimatet inte ändras. Men vad kallas det när vi ändrar husen i stället?']],
    ['Angriper åtgärden orsaken eller följden?','Att minska betyder mindre växthusgas. Att anpassa betyder att klara det som händer.'],
    'Markiserna skyddar mot en följd av klimatförändringarna. Det kallas anpassning. Orsaken, växthusgaserna, är kvar. Därför arbetar många kommuner med båda delarna: de skyddar människor och minskar utsläpp.'),
  T('I ett område har det nästan inte regnat på fyra månader. Brunnarna sinar, och gräset är gult. Vad kallas en sådan lång period med för lite vatten? Skriv ett ord.', 'torka', ['torkan','en torka','torkperiod','torrperiod','långvarig torka'],
    [['värmebölja','Det är när det är ovanligt varmt. Vad är det som fattas här?'],['öken','En öken är en plats. Vilket ord beskriver en period?']],
    ['Vad fattas i brunnarna och i jorden?','Ordet liknar det som händer med tvätt på en lina.'],
    'Det kallas torka. I ett varmare klimat dunstar mer vatten från marken, och då kan torkan bli hårdare. Bönder kan anpassa sig, till exempel genom att spara regnvatten.', 'Tänk på hur jorden blir när inget regn kommer. Vilket ord har med torr att göra?'),
  N('Vid kusten i Västerbotten höjer sig landet ungefär 9 millimeter om året. Havet stiger ungefär 4 millimeter om året (avrundat, SMHI och WMO). Hur många millimeter höjer sig landet mer än havet på 10 år?', 50,
    [[5,'Det är skillnaden på ett år. Hur blir det på tio?'],[130,'Du har lagt ihop talen. Båda rör sig uppåt. Hur mycket vinner landet varje år?'],[90,'Så mycket höjer sig landet på tio år. Hur mycket stiger havet under samma tid?']],
    ['Hur mycket mer höjer sig landet än havet på ett år?','Räkna ut skillnaden för ett år. Ta den sedan gånger 10.'],
    '9 − 4 = 5 millimeter om året. 10 · 5 = 50 millimeter. Där blir stranden alltså bredare fast havet stiger. Landet höjer sig sedan istiden, när tung is tryckte ner det. I Skåne höjer sig landet mindre än 1 millimeter om året.'),
  V('Diagrammet visar ungefär varifrån Sveriges utsläpp av växthusgaser kom (källa: Naturvårdsverket 2026). Staten vill göra något åt den största delen. Vilken åtgärd passar?', 'Hjälpa fler lastbilar att gå på el i stället för diesel',
    [['Hjälpa fler bönder att använda mindre gödsel','Vilken stapel hör bönderna till? Är den längst?'],['Hjälpa fler stålverk att byta ut sitt kol','Vilken stapel hör stålverken till? Finns det en längre?']],
    ['Vilken stapel är längst?','Fråga för varje åtgärd: vilken stapel skulle bli kortare?'],
    'Transporterna är störst med ungefär 17 av 47 miljoner ton. Lastbilar hör dit. De andra åtgärderna kan också vara bra, men de gäller mindre delar. Diagrammet visar var utsläppen finns, inte vad en åtgärd kostar.', SVERIGE),
  V('På vintern gräver renar i snön för att äta lav på marken. När vintrarna blir mildare regnar det oftare på snön. Sedan blir det kallt igen. Varför är det ett problem för renarna?', 'Regnet fryser till is, så att renarna inte når laven.',
    [['Regnet gör att laven växer för fort för renarna.','Växer laven mitt i vintern? Vad händer med vattnet när det blir kallt igen?'],['Regnet värmer snön, så att renarna blir för varma.','Vad står det händer efter regnet? Vad blir vatten till då?']],
    ['Vad händer med blöt snö när det blir minusgrader?','Tänk dig ett lager av is mellan renens klöv och maten.'],
    'Isen lägger sig som ett lock över laven. Då måste renskötare flytta renarna eller ge dem annat foder. Det kostar tid och pengar. Ett varmare klimat påverkar alltså samiska renskötare på ett sätt som inte märks i en stad.'),
  V('År 2025 var nästan 96 av 100 nya personbilar i Norge elbilar. Den norska staten hade länge låtit elbilar slippa skatter som andra bilar måste betala. Vad visar exemplet?', 'Priser och regler kan ändra vad många väljer.',
    [['Människor byter bil av sig själva, utan att något ändras.','Vad gjorde staten? Hur påverkade det priset?'],['Alla bilar på vägarna i Norge går nu på el.','Vad gäller siffran: alla bilar eller de nya?']],
    ['Vad gjorde staten med priset på elbilar?','Jämför två bilar som är lika bra. Vilken köper många om den ena är mycket billigare?'],
    'Staten gjorde elbilar billigare än andra bilar, och då valde de flesta dem. Många äldre bilar går ännu på bensin och diesel. Stödet kostade också staten mycket pengar, så det har både fördelar och nackdelar.'),
  O('Följ kedjan från en skorsten till en källare vid havet. Ordna från orsak till följd.', ['Is på land smälter, och havet får mer vatten.','Mer värme hålls kvar runt jorden.','Ett kraftverk bränner kol och släpper ut koldioxid.','Vid en höststorm rinner vatten in i ett hus vid kusten.'], 'CBAD',
    ['Var börjar kedjan: vid kraftverket eller vid havet?','Vad måste hända med temperaturen innan isen smälter?'],
    'Kraftverket släpper ut koldioxid (C), och mer värme hålls kvar (B). Is på land smälter och havet stiger (A). Då når stormen längre in (D). Ett utsläpp på en plats kan alltså få följder långt därifrån.', 'Vad gör koldioxiden i luften? Och vad gör värmen med isen?'),
  V('Läs texten. Vad gör volontärerna när en storm är på väg?', 'De varnar människor och hjälper dem till säkra hus.',
    [['De bygger nya hus som klarar vinden bättre.','Hinner man bygga ett hus när stormen redan är på väg? Vad gör de från hus till hus?'],['De räknar hur många som bor nära havet.','Vad får volontärerna besked om? Vad berättar de?']],
    ['Vad händer efter att volontärerna har fått besked?','Leta i det första stycket. Vilka två saker gör de?'],
    'Volontärerna för varningen vidare och hjälper den som behöver. Varningar kräver både teknik och människor. Det är en anpassning som fungerar, för människor hinner i säkerhet innan stormen kommer.', VARNING)
];
const S2 = [
  V('Läs texten. Varför blev varningarna bättre när hälften av volontärerna var kvinnor?', 'Varningen nådde grupper som förut fick veta för sent.',
    [['Varningen kom tidigare, för stormarna började mäta längre ut.','Står det att mätningen ändrades? Vilka var det som inte fick veta i tid?'],['Varningen behövdes bara på torget, där alla brukade samlas.','Vilka samlades på torget enligt texten? Vilka var inte där?']],
    ['Vilka fick inte veta i tid förut?','Leta i det andra stycket. Var spreds varningarna, och vilka var där?'],
    'Förut nådde beskedet mest dem som var på torget. När volontärer går från hus till hus når det fler. En anpassning fungerar bäst om man frågar: Vilka missar vi? Följderna av klimatet är olika för olika grupper.', VARNING2),
  N('En stad släppte ut 200 000 ton växthusgaser år 2010. År 2025 var det 150 000 ton (skrivet för övningen). Med hur många procent har utsläppen minskat?', 25,
    [[75,'Så många procent är kvar. Hur många procent har försvunnit?'],[33,'Du har delat minskningen med 150 000. Vilket år ska du jämföra med?'],[50,'Det är 50 tusen ton. Hur stor del av de första 200 000 är det?']],
    ['Hur många ton har försvunnit?','Dela minskningen med utsläppen från det första året.'],
    '200 000 − 150 000 = 50 000 ton. 50 000 / 200 000 = 0,25 = 25 procent. Man jämför alltid med startåret. Sverige som land minskade sina utsläpp med ungefär 34 procent mellan 1990 och 2025 (källa: Naturvårdsverket).'),
  V('Is som flyter på havet och is som ligger på land smälter båda. Varför är det mest isen på land som får havet att stiga?', 'Den flytande isen tar redan plats i vattnet.',
    [['Den flytande isen är salt och blandas inte med vattnet.','Är det saltet som avgör hur högt vattnet står? Vad händer när en isbit smälter i ett fullt glas?'],['Den flytande isen smälter aldrig, för havet är så kallt.','Frågan säger att båda smälter. Vad är skillnaden mellan var de låg?']],
    ['Vad händer med vattnet i ett glas när isbitarna i det smälter?','Jämför: is som redan flyter i vattnet, och is som rinner ner i det från land.'],
    'Flytande is trycker redan undan ungefär så mycket vatten som den själv ger när den smälter. Isen på land, till exempel på Grönland, är nytt vatten för havet. Havet stiger också därför att vatten tar mer plats när det blir varmare.'),
  O('I Arktis blir det varmare snabbare än på resten av jorden. En orsak är en kedja som förstärker sig själv. Ordna den.', ['Luften blir varmare av växthusgaser från människor.','Mörkt vatten syns där det förut var vit is.','Vattnet tar upp mer solvärme än isen gjorde, och det blir ännu varmare.','En del av havsisen smälter.'], 'ADBC',
    ['Vad får isen att smälta från början?','Vit is kastar tillbaka solljus. Vad händer när den är borta?'],
    'Luften blir varmare (A), och is smälter (D). Då syns mörkt vatten (B), som tar upp mer av solens värme (C). Så blir en liten uppvärmning större. Kedjan fungerar också åt andra hållet: mindre utsläpp gör att mer is blir kvar.', 'Börja med det som människor orsakar. Vad händer sedan med det vita på havet?'),
  V('Skatten på bensin gör att det blir dyrare att släppa ut koldioxid. Alla tre argumenten är emot skatten. Vilket handlar om skillnader mellan platser?', 'Den som bor långt från en busshållplats måste ändå köra bil.',
    [['Den som driver ett åkeri får höjda kostnader varje år.','Handlar det om var åkeriet ligger, eller om vad det arbetar med?'],['Den som köper bensin vet inte vad staten gör med pengarna.','Är det en fråga om plats eller om hur staten berättar?']],
    ['Vilket argument skulle låta annorlunda i en storstad?','Jämför en by och en stad. Vilket argument gäller mest i den ena?'],
    'I en stad kan många ta bussen, men på landsbygden saknas den ofta. Därför föreslår en del att pengarna ska betalas tillbaka eller gå till bättre bussar. De som är för skatten säger att den minskar utsläppen. De tycker också att den som släpper ut bör betala.'),
  T('Kol, olja och naturgas har bildats av växter och djur under miljoner år. Vad kallas sådana bränslen? Skriv ordet som fattas: ___ bränslen.', 'fossila', ['fossil','fossilt','fossila bränslen','fosila','fossilbränslen'],
    [['förnybara','De bränslena bildas på nytt under kort tid. Hur lång tid tog det för kol och olja?'],['gamla','De är gamla, men vilket ord används också om djur som har blivit till sten?']],
    ['Vad kallas rester av djur och växter från mycket länge sedan?','Man kan hitta sådana rester i sten. Ordet börjar på fo-.'],
    'De kallas fossila bränslen. När de brinner släpps kol ut som har legat i marken i miljoner år. Därför ökar mängden koldioxid i luften. De största utsläppen i världen kommer från kol, olja och naturgas.', 'Vilket ord använder man om djur som har bevarats i sten?'),
  V('Tabellen visar tre länder. Vad kan många uppleva som orättvist?', 'Landet som släpper ut minst per person är mest utsatt.',
    [['Landet som släpper ut mest per person är mest utsatt.','Leta upp det högsta talet. Vad står det i den sista kolumnen på samma rad?'],['Alla länder är lika utsatta fast de släpper ut olika mycket.','Läs den sista kolumnen uppifrån och ner. Är orden lika?']],
    ['Vilket land har det lägsta talet, och vad står det om risken där?','Jämför den första och den sista kolumnen, en rad i taget.'],
    'Suvala släpper bara ut 1 ton per person men har hög risk. Sådana skillnader finns i verkligheten. Därför har rika länder lovat pengar till länder som behöver anpassa sig. Hur mycket är en fråga som länderna ofta är oense om.',
    TABELL('Tre länder (skrivet för övningen)', ['Land','Ton per person','Risk för översvämning'], [['Kestra','12','låg'],['Suvala','1','hög'],['Tarmo','5','medel']])),
  V('I en stad finns en fotbollsplan som ligger en meter lägre än gatorna runt om. När det regnar mycket kraftigt får den bli en damm i några timmar. Varför har staden byggt den så?', 'Vattnet samlas där det gör mindre skada än i husen.',
    [['Vattnet rinner bort fortare när planen ligger lågt.','Vart rinner vatten: uppåt eller neråt? Vad händer med det i några timmar?'],['Vattnet sparas där för att bli dricksvatten.','Hur länge ligger vattnet kvar? Vad händer annars med källarna?']],
    ['Vart skulle vattnet ta vägen om planen låg lika högt som gatan?','Vatten rinner alltid neråt. Vad finns det annars som ligger lågt i en stad?'],
    'Asfalt suger inte upp vatten. Därför rinner regnet till källare och tunnlar. En låg plan tar emot vattnet i stället, och nästa dag går det att spela igen. Samma plats får två uppgifter, och det kan bli billigare än större rör.'),
  V('Sommarens längd ökar i Sverige. Bonden Ylva kan börja så tidigare. Samtidigt kommer det fler skadeinsekter och längre perioder utan regn. Vad bör Ylva göra?', 'Prova nya grödor och planera för att spara vatten',
    [['Odla som förut, för en längre sommar ger alltid större skörd','Vad mer än tid behöver växterna? Vad kan ta en del av skörden?'],['Sluta odla, för ett varmare klimat gör all odling omöjlig','Vad står det i frågan om när Ylva kan börja så? Finns det också möjligheter?']],
    ['Vad blir bättre för Ylva, och vad blir sämre?','Skriv en plusrad och en minusrad. Vilket svar tar hänsyn till båda?'],
    'Klimatförändringarna ger Ylva både en möjlighet och nya risker. En längre säsong hjälper bara om växterna får vatten och inte äts upp. I många varmare länder är riskerna mycket större än möjligheterna.')
];
const S3 = [
  N('En stad har 100 000 invånare som släpper ut 5 ton växthusgaser var om året. Om tio år har staden 120 000 invånare som släpper ut 3 ton var (skrivet för övningen). Hur många ton mindre släpper hela staden ut då?', 140000,
    [[200000,'Du har räknat med lika många invånare båda gångerna. Hur många bor där om tio år?'],[360000,'Så mycket släpper staden ut om tio år. Hur mycket är det mindre än nu?'],[2,'Så mycket minskar varje person. Frågan gäller hela staden. Hur mycket släpper alla ut tillsammans?'],[240000,'Du har räknat med 120 000 invånare båda gångerna. Hur många bor där nu?']],
    ['Hur mycket släpper hela staden ut i dag?','Räkna ut invånare gånger ton för varje år. Jämför sedan de två svaren.'],
    'Nu: 100 000 · 5 = 500 000 ton. Om tio år: 120 000 · 3 = 360 000 ton. Skillnaden är 140 000 ton. Varje person minskar med 40 procent, men staden bara med 28 procent, för den växer. Atmosfären påverkas av det totala utsläppet.'),
  V('Två personer diskuterar vad Sverige ska göra. Åsa: ”Sverige är litet. Pengarna gör mer nytta i länder med stora utsläpp.” Milan: ”Många små länder blir stora tillsammans, och vi kan visa att det går.” Vad är de överens om?', 'Att utsläppen i världen behöver minska',
    [['Att Sverige bör göra mest hemma','Vem av dem säger det? Var vill Åsa använda pengarna?'],['Att små länder inte kan påverka något','Vad säger Milan om små länder tillsammans?']],
    ['Vad vill både Åsa och Milan uppnå?','Skilj på målet och vägen dit. Vad handlar deras oenighet om?'],
    'Båda vill minska utsläppen. De är oense om var pengarna gör störst nytta. Det är en verklig fråga i politiken, och båda argumenten används. Den som ser vad man är överens om kan ofta hitta en lösning som tar med båda.'),
  V('En kustort har byggt en hög vall mot havet. En ledare säger: ”Nu är vi skyddade och behöver inte bry oss om utsläppen.” Vilken invändning är starkast?', 'Fortsätter havet att stiga räcker vallen till slut inte.',
    [['Vallar släpper själva ut koldioxid så länge de står kvar.','Ger en färdig vall ifrån sig gaser? Vad är det vallen skyddar mot, och hur länge?'],['Vallar hjälper aldrig, för vatten går alltid igenom dem.','Finns det länder som har skyddat sig med vallar länge? Vad är det som kan ändras?']],
    ['Tar vallen bort orsaken eller skyddar den mot följden?','Tänk hundra år framåt. Vad händer om havet är en halv meter högre då?'],
    'Vallen är en anpassning och kan vara klok. Men den är byggd för en viss höjd på havet. Hur högt havet blir beror på utsläppen i hela världen. Därför behövs också minskade utsläpp, annars måste vallen byggas på gång efter gång.'),
  V('Läs texten. Vilka två värden står mot varandra i Havsnäs?', 'Rätten att bo kvar och allas tillgång till stranden',
    [['Rätten att bygga nytt och behovet av fler badvakter','Vad säger Yusuf är allas? Handlar det om arbetet som badvakt?'],['Rätten till billiga hus och oron för högre skatter','Nämner Ragnhild vad huset är värt i pengar som det viktiga? Vad säger Ragnhild om sitt hem?']],
    ['Vad är viktigast för Ragnhild, och vad är viktigast för Yusuf?','Läs de två citaten. Vad förlorar var och en om den andra får som den vill?'],
    'Vallen låter Ragnhild bo kvar men tar bort stranden. Köper kommunen husen blir stranden kvar, men trettio familjer måste flytta. Pengarna är en del av frågan. Men anpassning handlar också om vad människor tycker är värdefullt.', HAVSNAS),
  V('Läs texten. Kommunen vill jämföra kostnaderna för de två förslagen på ett rättvist sätt. Vilken uppgift saknas?', 'Vad det kostar att bygga på vallen om femtio år',
    [['Vad det kostar att köpa de trettio husen vid stranden','Leta i det tredje stycket. Finns uppgiften där?'],['Vad det kostar att bygga vallen första gången','Leta i det andra stycket. Vad står det om miljoner?']],
    ['Vilket av förslagen är inte klart efter första gången?','Läs om vallen en gång till. Vad måste hända senare, och finns det ett pris för det?'],
    'Vallen ser billigare ut: 60 miljoner mot 90. Men den måste byggas på, och det priset saknas. Den som jämför åtgärder mot ett klimat som ändras måste räkna på lång tid. Annars kan det som är billigt nu bli dyrt sedan.', HAVSNAS),
  O('Solpaneler var mycket dyra för trettio år sedan. Nu är de billiga i stora delar av världen. Ordna hur det kan gå till när ny teknik blir vanlig.', ['Fler än förut har råd att köpa, tack vare stödet.','Människor köper paneler också i länder utan stöd.','Fabrikerna tillverkar mycket fler, och varje panel blir billigare.','Några stater ger stöd till dem som köper paneler.'], 'DACB',
    ['Vem köper en dyr sak först, och vad hjälper dem?','Vad händer med priset när en fabrik gör tusen gånger fler av samma sak?'],
    'Stödet kommer först (D) och gör att fler köper (A). Då växer fabrikerna, och priset sjunker (C). Till slut köper också de som inte får stöd (B). Några länders beslut kan alltså påverka hela världen.', 'Vad behövs för att någon ska köpa medan panelerna ännu är dyra?'),
  V('Diagrammet visar två tänkta framtider (källa: IPCC 2021). Vad visar det?', 'Vad vi gör nu märks tydligast efter år 2050.',
    [['Vad vi gör nu märks tydligast före år 2030.','Hur långt från varandra ligger linjerna år 2030?'],['Vad vi gör nu märks ungefär lika mycket hela tiden.','Jämför avståndet mellan linjerna år 2050 och år 2090. Är det lika stort?']],
    ['Var ligger linjerna nära varandra, och var ligger de långt isär?','Läs av skillnaden mellan A och B för vart och ett av de tre åren.'],
    'Skillnaden är 0 grader år 2030, 0,4 grader år 2050 och 1,8 grader år 2090. Koldioxid stannar länge i luften, och därför syns skillnaden sent. Linje A är inte säker, men den är möjlig. Uppvärmningen går att bromsa.', FRAMTID),
  T('Forskarna i FN:s klimatpanel vet inte hur mycket världen kommer att släppa ut. Därför beskriver de flera tänkta framtider: en med låga utsläpp, en med höga och några däremellan. Vad kallas en sådan tänkt framtid? Skriv ett ord.', 'scenario', ['scenariot','ett scenario','scenarier','scenarion','framtidsscenario','klimatscenario'],
    [['prognos','En prognos säger vad som troligen händer. Här finns flera vägar beroende på vad vi gör. Vilket ord börjar på sc-?'],['hypotes','En hypotes ska prövas mot data. Vilket ord liknar ”scen”, där något kan spelas upp?']],
    ['Vilket ord används när man säger ”i värsta fall kan det bli så här”?','Ordet börjar som ”scen” på en teater.'],
    'Det kallas scenario. Det svarar på frågan: Vad händer om …? Det är inte ett löfte om framtiden. Politiker och företag använder olika scenarier för att se vad deras beslut kan leda till.', 'Ordet liknar ”scen”. Vad kallas en tänkt händelsekedja i framtiden?'),
  V('Det som hushåll köper och använder ger utsläpp. Den tiondel av hushållen i världen som släpper ut mest står för 34–45 procent av dem (källa: IPCC 2023). Vad betyder det?', 'Utsläppen är mycket ojämnt fördelade mellan hushåll.',
    [['Hushållen står bara för en tiondel av världens utsläpp.','Vad är det som är en tiondel: hushållen eller utsläppen?'],['En tiondel av hushållen har nästan inga utsläpp alls.','Hör den tiondelen till dem med stora eller små utsläpp?']],
    ['Vilka två delar jämförs i meningen?','Tänk dig tio hushåll och tio kakbitar. Hur många bitar tar ett av hushållen?'],
    'Om alla släppte ut lika mycket skulle en tiondel av hushållen stå för en tiondel av utsläppen. Här är det ungefär fyra gånger så mycket. Därför kan samma åtgärd vara enkel för en grupp och jobbig för en annan. Hur ansvaret ska delas är en fråga som politiker och forskare diskuterar.')
];

/* ---------- Levnadsvillkor i världen (geografi-ak9-levnadsvillkor) ---------- */
/* Siffror: Världsbanken 2024, avrundade. Påhittade platser är märkta i frågan. */
const L1 = [
  V('Du vill jämföra hur friska människor är i två länder. Vilken indikator passar bäst?', 'Medellivslängd',
    [['BNP per person','Mäter det pengar eller hälsa?'],['Landets yta','Säger storleken på landet något om hur friska människor är?']],
    ['Vilken av siffrorna påverkas direkt av vård och sjukdomar?','Tänk på vad som händer med siffran om färre blir sjuka.'],
    'Medellivslängden visar hur gamla människor blir i genomsnitt. Den påverkas av sjukdomar, vård, mat och vatten.'),
  V('Tabellen visar två länder i östra Afrika. Vad visar den?', 'Rwanda har längre medellivslängd',
    [['Kenya har både högst BNP och längst liv','Jämför talen i den sista kolumnen. Vilket är störst?'],['Rwanda har högre BNP per person','Jämför talen i den mellersta kolumnen.']],
    ['Vad står det överst i varje kolumn?','Läs en kolumn i taget. Vilket land har det högsta talet i den?'],
    'Kenya har högre BNP per person, men medellivslängden är längre i Rwanda. De två indikatorerna följs alltså inte alltid åt.', TABELL('Kenya och Rwanda 2024', ['Land','BNP per person','Medellivslängd'], [['Kenya','6 600 dollar','64 år'],['Rwanda','3 800 dollar','68 år']])),
  N('I Etiopien dog ungefär 202 av 1 000 barn före fem års ålder år 1990. År 2024 var det ungefär 45. Med hur många av 1 000 har barnadödligheten minskat?', 157, [[247,'Du har lagt ihop talen. Hur räknar man ut en minskning?'],[163,'Kontrollera entalen. Hur långt är det från 45 till 202?']],
    ['Vilket räknesätt visar skillnaden mellan två tal?','Räkna 202 − 45. Ta först bort 2, sedan 43.'],
    '202 − 45 = 157. Det är 157 färre av 1 000 barn, en mycket stor förändring på 34 år.'),
  T('I ett land får kvinnor och män samma lön, samma rätt att ärva och samma chans att studera. Vad kallas det när kvinnor och män har samma rättigheter och möjligheter?', 'jämställdhet', ['jämställt','jämställda','jämnställdhet','jamstalldhet'],
    [['jämlikhet','Det gäller alla grupper i samhället. Vilket ord handlar just om kvinnor och män?'],['rättvisa','Det är ett bredare ord. Vilket ord handlar just om kvinnor och män?']],
    ['Vilket ord i ordlistan handlar om kvinnor och män?','Ordet börjar på jäm och slutar på het.'],
    'Jämställdhet är när kvinnor och män har samma rättigheter och möjligheter.', 'Titta i ordlistan. Vilket ord handlar om kvinnor och män?'),
  N('Ett påhittat land har BNP på 600 miljarder dollar och 20 miljoner invånare. Hur stort är BNP per person i dollar?', 30000, [[30,'Du har räknat 600 : 20. Men det är miljarder delat med miljoner. Hur många miljoner är 600 miljarder?'],[12000,'Du har multiplicerat. Vad betyder ”per person”?']],
    ['Vad gör man för att få fram ett värde per person?','600 miljarder är 600 000 miljoner. Dela det med 20 miljoner.'],
    '600 000 miljoner : 20 miljoner = 30 000 dollar per person.'),
  V('Ett land får in mer skatt än förut. Vilket sätt att använda pengarna förbättrar hälsan mest direkt?', 'Bygga vårdcentraler',
    [['Byta landets flagga','Blir någon friskare av en ny flagga?'],['Flytta huvudstaden','Får fler tillgång till vård av att regeringen flyttar?']],
    ['Vad behöver människor när de blir sjuka?','Leta efter det som gör att fler får vård i tid.'],
    'Fler vårdcentraler gör att fler får hjälp i tid. Vad ett land gör med sina pengar är lika viktigt som hur mycket pengar det har.'),
  V('I Brasilien är barnadödligheten 14 av 1 000. Vad betyder det?', 'Så många dör före fem års ålder',
    [['Så många barn föds varje år i landet','Handlar ordet dödlighet om hur många som föds?'],['Så många barn är sjuka just nu','Mäter siffran hur många som är sjuka?']],
    ['Vilka två ord är barnadödlighet byggt av?','Siffran räknas per 1 000 barn som föds. Vad är det man följer upp?'],
    'Av 1 000 barn som föds dör ungefär 14 innan de har fyllt fem år.'),
  O('Hur kan en flickas utbildning påverka nästa generation? Ordna stegen.', ['Hon får ett jobb med lön','En flicka går klart skolan','Familjen har råd med läkare och bra mat','Hennes barn är oftare friska'], 'BACD',
    ['Vad kommer först i flickans liv?','Följ tiden: skolan, arbetet, familjens ekonomi och sedan barnens hälsa.'],
    'Först går hon klart skolan (B). Sedan får hon ett jobb (A). Familjen har då råd med läkare och mat (C), och barnen är oftare friska (D).', 'Vad behöver hon oftast innan hon får jobbet? Vad kan lönen användas till?'),
  V('Medellivslängden i ett land är 74 år. Vad får man inte veta av den siffran?', 'Skillnaderna inom landet',
    [['Värdet för hela landet','Är 74 år ett tal för en person eller för alla?'],['Hur länge folk lever i snitt','Vad betyder ordet medel i medellivslängd?']],
    ['Är alla i ett land lika friska?','Ett genomsnitt slår ihop alla. Vad försvinner då?'],
    'Ett genomsnitt slår ihop hela landet. Det visar inte om vissa områden eller grupper har det mycket bättre eller sämre.')
];

const L2 = [
  V('I Indien minskade barnadödligheten från 127 till 27 av 1 000 mellan 1990 och 2024. I Norge minskade den från 9 till 3. Varför kunde den inte minska lika mycket i Norge?', 'Norge låg redan lågt',
    [['Norge har sämre vård','Vilket land har lägst barnadödlighet både 1990 och 2024?'],['Norge har fler invånare','Vilket land har störst befolkning? Och spelar det roll när man räknar per 1 000?']],
    ['Hur högt var värdet i Norge år 1990?','Kan ett värde på 9 minska med 100?'],
    'I Norge dog redan 1990 bara 9 av 1 000 barn. Där fanns inte så mycket kvar att minska.'),
  V('I ett land stiger BNP per person tre år i rad. Ändå har de flesta familjer inte fått det bättre. Vad är en rimlig förklaring?', 'Vinsten har gått till få',
    [['BNP mäter hur många som bor där','Vad står förkortningen för: folk eller produktion?'],['Alla har fått mer','Skulle familjerna då inte ha märkt något?']],
    ['Säger BNP per person något om hur pengarna delas?','Genomsnittet stiger även om bara de rikaste får mer.'],
    'BNP per person är ett genomsnitt. Det kan öka även om nästan hela ökningen går till en liten grupp.'),
  N('I ett påhittat land sjönk barnadödligheten från 80 till 20 av 1 000. Hur många procent minskade den?', 75, [[60,'Det är minskningen i antal. Hur stor del är den av värdet från början?'],[25,'Det är den del som är kvar. Hur stor del har försvunnit?']],
    ['Hur stor är minskningen jämfört med värdet från början?','Räkna först ut minskningen. Dela den sedan med 80.'],
    '80 − 20 = 60. 60 : 80 = 0,75 = 75 %.'),
  V('I många länder föds färre barn per kvinna när flickor går längre i skolan. Vad är en vanlig förklaring?', 'Fler väljer att få barn senare',
    [['Skolan förbjuder giftermål','Är det ett förbud eller en möjlighet som utbildningen ger?'],['Skolor ligger långt från sjukhus','Har avståndet till sjukhus något med antalet barn att göra?']],
    ['Vad kan en ung kvinna göra i stället om hon har en utbildning?','Tänk på hur jobb, egen inkomst och kunskap påverkar valen i livet.'],
    'Med utbildning får fler egna pengar och större möjlighet att bestämma själva. Många väljer då att vänta med barn och får färre.'),
  V('Ett land får nästan alla sina inkomster från olja. Priset på olja halveras. Vad är risken?', 'Pengarna räcker inte till vård',
    [['Invånarna blir dubbelt så många','Vad har oljepriset med folkmängden att göra?'],['Oljan tar slut i marken','Är det mängden olja eller priset som har ändrats?']],
    ['Vad betalar staten med sina inkomster?','Om inkomsterna halveras måste något bort. Vad drabbar människor direkt?'],
    'När ett land lever på en enda vara blir det sårbart. Sjunker priset får staten mindre pengar till vård, skola och vägar.'),
  T('FN har ett index som väger ihop tre saker: inkomst, utbildning och en sak till, som mäts med medellivslängd. Vilken?', 'hälsa', ['hälsan','god hälsa','folkhälsa','ett långt och friskt liv'],
    [['ålder','Medellivslängd är måttet. Vad är det måttet säger något om?'],['rikedom','Det är samma sak som inkomst. Vad säger medellivslängden något om?']],
    ['Vad säger det om människor i ett land att de lever länge?','Vad får man hjälp med på en vårdcentral?'],
    'HDI väger ihop inkomst, utbildning och hälsa. Därför ger det en bredare bild än BNP.', 'Vad är bra i ett land där människor lever länge?'),
  V('I ett land är medellivslängden 55 år. Betyder det att de flesta dör när de är ungefär 55?', 'Nej, många dör som små barn',
    [['Ja, nästan alla gör det','Hur påverkas ett genomsnitt av att en del dör mycket unga?'],['Ja, men det gäller bara männen','Räknas medellivslängden bara på en grupp?']],
    ['Hur blir genomsnittet om en person dör vid 1 år och en vid 79 år?','(1 + 79) : 2 = 40. Dog någon av dem vid 40 års ålder?'],
    'Medellivslängden är ett genomsnitt. När barnadödligheten är hög dras den ner mycket, fast många vuxna blir betydligt äldre än 55.'),
  O('Så här ändrades barnadödligheten (av 1 000) mellan 1990 och 2024. Ordna länderna efter hur mycket den minskade i antal. Börja med den största minskningen.', ['Kenya: från 101 till 39','Norge: från 9 till 3','Etiopien: från 202 till 45','Brasilien: från 63 till 14'], 'CADB',
    ['Hur mycket minskade den i varje land?','Räkna ut skillnaden på varje rad. Ordna sedan skillnaderna.'],
    'Etiopien: 157 (C). Kenya: 62 (A). Brasilien: 49 (D). Norge: 6 (B).', 'Räkna ut skillnaden för varje land innan du ordnar. Vilken är störst?'),
  V('I ett påhittat land får kvinnor inte äga mark. Den som vill låna pengar till ett företag måste äga mark. Hur påverkar det landet?', 'Färre företag startas',
    [['Marken ger mindre skörd av sig själv','Är det jorden eller lagen som är problemet?'],['Alla tjänar lika','Har alla samma chans att få ett lån?']],
    ['Vilka kan inte få ett lån?','Halva befolkningen stängs ute. Vad kan de då inte göra?'],
    'Kvinnorna kan inte låna och har därför nästan ingen chans att starta företag. Landet går miste om idéer, jobb och skatteinkomster.')
];

const L3 = [
  V('I länder där många har mobiltelefon lever människor längre. Vilken slutsats är rimligast?', 'Inkomsten kan påverka båda',
    [['Mobiler gör folk friska','Skulle ett land utan vård få friskare invånare av fler mobiler?'],['Långa liv gör att folk köper mobiler','Finns det en tredje sak som påverkar både mobiler och hälsa?']],
    ['Kan en tredje sak förklara att de två följs åt?','Fundera på vad som krävs för att ha råd med både mobil och sjukvård.'],
    'Det finns ett samband, men det bevisar inte att det ena orsakar det andra. När inkomsten är högre har fler råd med både mobil och vård.'),
  V('Tabellen visar ett påhittat land. En minister säger: ”Vi lever i 73 år.” Vad döljer genomsnittet?', 'Inlandet ligger långt efter',
    [['Kusten har kortast medellivslängd','Vilket tal är högst: 78 eller 63?'],['Landet har blivit fattigare','Visar tabellen någon förändring över tid?']],
    ['Hur stor är skillnaden mellan de två områdena?','Jämför varje område med talet för hela landet.'],
    'Vid kusten är medellivslängden 78 år, i inlandet bara 63. Skillnaden på 15 år syns inte i talet för hela landet.', TABELL('Medellivslängd', ['Område','År'], [['Kusten','78'],['Inlandet','63'],['Hela landet','73']])),
  V('Högre BNP kan ge bättre hälsa. Men det kan också gå åt andra hållet. Hur?', 'Friska orkar arbeta och lära sig',
    [['Friska behöver inga pengar','Slutar man behöva pengar för att man är frisk?'],['Friska människor betalar ingen skatt till staten','Är det friska eller sjuka som oftast kan arbeta och betala skatt?']],
    ['Vad händer på en arbetsplats när många är sjuka?','Vänd på pilen: börja med hälsan och fundera på vad den gör med arbete och skola.'],
    'När människor är friska kan fler arbeta och gå i skolan. Då ökar det som produceras. Orsaken kan alltså gå åt båda hållen.'),
  N('I Kenya sjönk barnadödligheten från 101 till 39 av 1 000 mellan 1990 och 2024. Hur många procent minskade den? Avrunda till hela procent.', 61, [[62,'Det är minskningen i antal. Hur stor del är den av 101?'],[39,'Det är ungefär den del som är kvar. Hur stor del har försvunnit?']],
    ['Vad ska minskningen jämföras med: värdet från början eller från slutet?','Minskningen är 62. Dela den med värdet år 1990.'],
    '101 − 39 = 62. 62 : 101 ≈ 0,614, alltså ungefär 61 %.'),
  V('Ett land har inte räknat sin befolkning på 30 år. Hur påverkar det siffran för BNP per person?', 'Den blir osäker',
    [['Den blir alltid för hög','Vet man om befolkningen är större eller mindre än man tror?'],['Inget händer','Vad delar man med när man räknar ut värdet per person?']],
    ['Vad delar man BNP med?','Om antalet invånare är en gissning, vad blir då svaret på divisionen?'],
    'BNP delas med antalet invånare. Är det antalet osäkert blir också svaret osäkert. Därför ska man fråga hur statistiken har samlats in.'),
  V('En minister säger: ”Vi byggde skolor, och därför sjönk barnadödligheten.” Samma år kom vaccin och rent vatten till hela landet. Vad är den bästa kritiken?', 'Flera saker ändrades samtidigt',
    [['Skolor har aldrig betydelse för hälsan','Kan kunskap påverka hur föräldrar tar hand om sina barn?'],['Barnadödlighet går inte att mäta','Är det siffran eller förklaringen som är tveksam?']],
    ['Kan man veta att det var just skolorna?','Räkna hur många förändringar som hände under samma år.'],
    'Skolorna kan ha hjälpt, men vaccin och rent vatten kan ha betytt lika mycket eller mer. Man kan inte ge en enda sak hela äran.'),
  T('FN har ett index mellan 0 och 1 som visar mer om livet i ett land än bara pengar. Vilken förkortning har det?', 'HDI', ['hdi','hdi-index','human development index'],
    [['BNP','BNP mäter bara det som produceras. Vilket mått väger ihop flera saker?'],['FN','Det är organisationen. Vad heter dess mått?']],
    ['Vilket mått i förklaringen har mer än pengar i sig?','Förkortningen har tre bokstäver och börjar på H.'],
    'HDI står för Human Development Index. Ju närmare 1, desto bättre är villkoren i genomsnitt.', 'Leta i förklaringen efter måttet som väger ihop tre saker.'),
  O('Du ska undersöka varför fler flickor slutar skolan i ett område än i ett annat. Ordna stegen.', ['Jämföra siffror från samma år för båda områdena','Skriva en tydlig fråga','Dra en slutsats och säga vad som är osäkert','Hämta statistik från en känd källa'], 'BDAC',
    ['Vad måste du veta innan du letar efter statistik?','Börja med frågan. Sluta med det du kommer fram till.'],
    'Först skriver du frågan (B). Sedan hämtar du statistik (D), jämför siffrorna (A) och drar en slutsats där du också säger vad som är osäkert (C).', 'Kan du jämföra siffror innan du har hämtat dem? Vad är det allra första steget?'),
  V('Två påhittade länder har samma medellivslängd, 74 år. I land P är BNP per person 8 000 dollar. I land Q är det 30 000 dollar. Vilken slutsats är rimligast?', 'P använder pengarna bra',
    [['Q måste ha friskare invånare','Vad säger medellivslängden om de två länderna?'],['P måste ha räknat fel','Finns det verkliga länder med låg BNP och lång medellivslängd?']],
    ['Vilket land når samma resultat med mindre pengar?','Jämför pengarna med resultatet. Vad kan P ha satsat på?'],
    'P når samma medellivslängd med mycket mindre pengar. Det kan bero på att landet satsar på vård, skola och vatten för alla.')
];

omrade({ arskurs:'9', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak9-klimatforandringar', spar:1, uppgift:S1[1] },
    { del:'geografi-ak9-levnadsvillkor', spar:1, uppgift:L1[0] },
    { del:'geografi-ak9-klimatforandringar', spar:1, uppgift:S1[4] },
    { del:'geografi-ak9-levnadsvillkor', spar:2, uppgift:L2[1] },
    { del:'geografi-ak9-klimatforandringar', spar:2, uppgift:S2[2] },
    { del:'geografi-ak9-klimatforandringar', spar:3, uppgift:S3[2] },
    { del:'geografi-ak9-levnadsvillkor', spar:3, uppgift:L3[0] },
    { del:'geografi-ak9-klimatforandringar', spar:3, uppgift:S3[6] }
  ],
  delar:{
    'geografi-ak9-klimatforandringar':{
      titel:'Klimatförändringar',
      forklaring:[
        'När vi bränner kol, olja och gas ökar mängden [[växthusgaser|växthusgas]] i luften. Det gör vi också när vi hugger ner skog. Då stannar mer värme kvar, och jorden blir varmare. De senaste tio åren har varit ungefär 1,3 grader varmare än slutet av 1800-talet (källa: Naturvårdsverket).',
        'Följderna är olika på olika platser. Havet stiger, en del områden får [[torka]] och andra får kraftigare regn. De som har släppt ut minst drabbas ofta mest.',
        'Det finns två sorters lösningar. Vi kan [[minska utsläppen|utsläpp]], till exempel med el från sol och vind. Vi kan också [[anpassa|anpassning]] samhället, till exempel med varningssystem och skugga. Båda behövs.',
        'Mycket görs redan. Sveriges utsläpp var ungefär 34 procent lägre 2025 än 1990. Med [[Parisavtalet|parisavtalet]] från 2015 har världens länder lovat att hjälpas åt. Ansvaret delas av stater, företag och människor.'
      ],
      exempel:{ titel:'Exempel: en skidort med kortare vintrar', steg:[
        'Orsak: utsläpp i hela världen gör vintrarna mildare.',
        'Följd: orten har snö färre veckor, och hotellen får färre gäster.',
        'Minska: orten värmer husen med spillvärme i stället för olja.',
        'Anpassa: orten gör cykelleder, så att gäster kommer också på sommaren.',
        'Värdera: cykellederna hjälper orten snabbt. De mindre utsläppen hjälper alla, men det tar längre tid.'
      ] },
      ord:{
        'växthusgas':'En gas som håller kvar värme runt jorden, till exempel koldioxid eller metan.',
        'utsläpp':'Gaser som kommer ut i luften, till exempel från bilar och fabriker.',
        'atmosfär':'Luften runt jorden.',
        'anpassning':'Att ändra samhället så att det klarar följderna av ett ändrat klimat.',
        'torka':'En lång period med för lite vatten.',
        'parisavtalet':'Ett avtal från 2015 där världens länder lovade att begränsa uppvärmningen.',
        'volontär':'En person som hjälper till utan att få lön.',
        'vall':'En lång, hög kant av jord eller sten som stoppar vatten.',
        'ipcc':'FN:s klimatpanel. Forskare från hela världen som sammanställer vad vi vet om klimatet.',
        'värde':'Något som människor tycker är viktigt, till exempel trygghet eller frihet.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Staden Solberga har pengar till ett av två förslag (skrivet för övningen). Förslag 1: billigare bussar som går oftare. Förslag 2: träd, skugga och dricksvatten på torg och skolgårdar inför heta somrar. Förklara vad som skiljer förslagen åt. Ta med en fördel och en nackdel med vart och ett. Välj sedan ett förslag och motivera. Det finns inget rätt val. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad som skiljer förslagen: minska utsläpp eller anpassa.','Jag tar med en fördel och en nackdel med båda.','Jag väljer ett förslag och motiverar.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det första förslaget handlar om att … Det andra handlar i stället om att … En nackdel med …',
        modell:{
          1:'Bussarna minskar utsläppen, för färre åker bil. En nackdel är att de som bor långt bort kanske ändå kör. Träden är en anpassning till heta somrar. En fördel är att barn och äldre får skugga. En nackdel är att utsläppen inte minskar mycket. Jag väljer bussarna, för de hjälper mot orsaken.',
          2:'Förslagen skiljer sig åt på ett viktigt sätt. Bussarna minskar utsläppen, medan träden är en anpassning. En fördel med bussarna är att luften i staden också blir renare. En nackdel är att en enda stad inte kan stoppa uppvärmningen själv. Träden ger skugga redan om några år, och det är bra för små barn och äldre. Nackdelen är att de inte ändrar orsaken till värmen. Jag väljer träden, eftersom staden redan har varma somrar. Bussarna kan komma när det finns mer pengar.',
          3:'Bussar och träd löser olika problem. Bussarna angriper orsaken, alltså utsläppen från trafiken, och hjälper på lång sikt hela världen. Men nyttan blir liten om andra städer inte gör samma sak. Träden angriper följden och hjälper direkt dem som bor i Solberga. De behöver däremot vatten och skötsel, och de tar plats från parkeringar. Jag väljer bussarna, eftersom de också ger dem utan bil bättre möjligheter att resa. Valet betyder inte att värmen är oviktig. Staden kan börja med billig skugga på skolgårdarna, där behovet är störst.'
        }
      }
    },
    'geografi-ak9-levnadsvillkor':{
      titel:'Levnadsvillkor i världen',
      forklaring:[
        '[[Levnadsvillkor|levnadsvillkor]] är hur människor har det: hälsa, skola, bostad, vatten, inkomst och trygghet. De jämförs med [[indikatorer|indikator]], till exempel [[BNP per person|bnp per person]], [[medellivslängd]] och [[barnadödlighet]].',
        'Rikare länder har oftast längre medellivslängd, men inte alltid. Därför räcker inte BNP. FN:s index [[HDI|hdi]] väger ihop inkomst, utbildning och hälsa.',
        'Utbildning och [[jämställdhet]] spelar stor roll. När fler flickor går i skolan får fler kvinnor egna pengar, och barnen är oftare friska. Naturresurser hjälper bara om pengarna används så att de når många.',
        'Var försiktig när du drar slutsatser. Ett [[samband]] visar att två saker följs åt, men inte att den ena är orsaken. Ett genomsnitt kan dölja stora skillnader inom ett land.'
      ],
      exempel:{ titel:'Exempel: Jämför två öar', steg:[
        'Två påhittade öar har samma BNP per person: 12 000 dollar.',
        'På Nordön är barnadödligheten 9 av 1 000. På Sydön är den 60 av 1 000.',
        'Pengarna i genomsnitt är lika, så de kan inte förklara skillnaden. Jag letar efter något annat.',
        'På Nordön har alla rent vatten och gratis vård. På Sydön har bara hälften det.',
        'Slutsats: Hur pengarna används kan vara en viktig förklaring. Men det kan finnas fler, så jag skriver ”kan bero på”.'
      ] },
      ord:{
        'levnadsvillkor':'Hur människor har det, till exempel hälsa, skola, bostad och inkomst.',
        'indikator':'Något man mäter för att kunna jämföra.',
        'bnp per person':'Värdet av allt som produceras i ett land på ett år, delat med antalet invånare.',
        'medellivslängd':'Hur gamla människor blir i genomsnitt.',
        'barnadödlighet':'Hur många av 1 000 barn som dör före fem års ålder.',
        'hdi':'Ett index från FN som väger ihop inkomst, utbildning och hälsa.',
        'jämställdhet':'När kvinnor och män har samma rättigheter och möjligheter.',
        'samband':'När två saker följs åt.'
      },
      antal:8,
      spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{
        uppgift:'Här är siffror från 2024 (Världsbanken, avrundade):\n\nKenya: BNP per person 6 600 dollar, medellivslängd 64 år, barnadödlighet 39 av 1 000.\nRwanda: BNP per person 3 800 dollar, medellivslängd 68 år, barnadödlighet 38 av 1 000.\n\nJämför levnadsvillkoren i de två länderna. Vad kan skillnaderna bero på, och vad mer behöver du veta? Skriv 6–8 meningar.',
        checklista:['Jag har jämfört minst två indikatorer.','Jag har använt siffror som bevis.','Jag har skrivit något som skillnaden kan bero på.','Jag har skrivit vad mer jag behöver veta.','Jag har skrivit 6–8 meningar.'],
        exempel:'Kenya har högre BNP per person än Rwanda, men …',
        modell:{
          1:'Kenya har högre BNP per person än Rwanda. Det är 6 600 dollar i Kenya och 3 800 dollar i Rwanda. Men medellivslängden är 68 år i Rwanda och 64 år i Kenya. Barnadödligheten är nästan lika. Skillnaden kan bero på hur länderna använder pengarna till vård. Jag behöver veta hur många som har nära till en läkare.',
          2:'Kenya är rikare än Rwanda om man ser på BNP per person: 6 600 dollar mot 3 800. Ändå lever människor i Rwanda i genomsnitt fyra år längre. Barnadödligheten är nästan lika, 39 och 38 av 1 000. Det visar att BNP inte räcker för att beskriva hur människor har det. Skillnaden kan bero på hur vården fungerar och om den når alla. Den kan också bero på vilka sjukdomar som är vanliga. Jag behöver veta mer om vård, vatten och utbildning i länderna.',
          3:'BNP per person är mycket högre i Kenya som i Rwanda, 6 600 mot 3 800 dollar. Medellivslängden är ändå fyra år kortare i Kenya, medan barnadödligheten är nästan lika. Sambandet mellan pengar och hälsa finns alltså inte här. En möjlig förklaring är att Rwanda har satsat på vård som når många. En annan är att vissa sjukdomar är vanligare bland vuxna i Kenya, eftersom det är medellivslängden som skiljer och inte barnadödligheten. Men siffrorna bevisar inget av detta. De är också genomsnitt, så stora skillnader inom länderna kan vara dolda. Jag skulle vilja se siffror för olika områden, för kvinnor och män och för flera år.'
        }
      }
    }
  } });
})();
/* === SLUT: hallbar-utveckling === */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 9: Geografins metoder och verktyg */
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

/* Kartskiss: sex orter, en järnväg och en kust. Ortens tecken visar om den har fler (+) eller färre (−) invånare. */
const JARNVAG = (() => { const o = [['Alma', 40, 60, '+'], ['Berg', 110, 80, '+'], ['Dala', 185, 60, '+'], ['Ekö', 225, 165, '−'], ['Fors', 60, 160, '−'], ['Gård', 140, 175, '−']];
  let s = '<path d="M252 25 Q238 60 250 95 T248 160 T252 200" fill="none" stroke="currentColor" stroke-width="2"/><path d="M262 60 q6 -6 12 0 t12 0 M262 100 q6 -6 12 0 t12 0 M262 140 q6 -6 12 0 t12 0" fill="none" stroke="currentColor" stroke-width="1.5"/>';
  s += '<path d="M10 52 L40 60 L110 80 L185 60 L240 50" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="7 4"/>';
  for (const [n, x, y, t] of o) s += `<circle cx="${x}" cy="${y}" r="11" style="fill:var(--t-bg,var(--n-tint))"/><circle cx="${x}" cy="${y}" r="11" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><path d="M${x - 6} ${y} h12${t === '+' ? ` M${x} ${y - 6} v12` : ''}" stroke="currentColor" stroke-width="2.5" fill="none"/><text x="${x}" y="${y + 28}" text-anchor="middle">${n}</text>`;
  return { figure:`<svg viewBox="0 0 300 245" role="img" aria-label="Kartskiss med sex orter. En järnväg går genom Alma, Berg och Dala. Havet ligger till höger. Alma, Berg och Dala har ett plustecken. Ekö vid havet, Fors och Gård har ett minustecken. Plus betyder fler invånare, minus betyder färre.">${s}<text x="0" y="220">Tjock streckad linje: järnväg</text><text x="0" y="239">+ fler invånare   − färre invånare</text></svg>` }; })();
/* Två staplar där axeln börjar på 990 i stället för 0. */
const AXEL = (() => { const Y = v => 170 - (v - 990) / 20 * 130; let s = '';
  for (const v of [990, 1000, 1010]) s += `<line x1="55" y1="${Y(v)}" x2="270" y2="${Y(v)}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="48" y="${Y(v) + 5}" text-anchor="end">${fmt(v)}</text>`;
  [['2024', 994], ['2025', 1006]].forEach(([n, v], i) => { const x = 85 + i * 100; s += `<rect x="${x}" y="${Y(v)}" width="55" height="${170 - Y(v)}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><text x="${x + 27}" y="189" text-anchor="middle">${n}</text>`; });
  return { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Stapeldiagram: besökare på museet. Axeln går från 990 till 1010. År 2024: 994 besökare. År 2025: 1006 besökare. Stapeln för 2025 är fyra gånger så hög som den för 2024."><text x="0" y="14">Besökare på museet</text>${s}</svg>` }; })();
const HANDEL = TEXT('Butikerna i Lövstad (skrivet för övningen)',
  'Lina och Omid vill veta hur centrum i Lövstad har förändrats. Deras fråga är: Har det blivit färre klädbutiker sedan 2015? De tror det, för många köper kläder på nätet.',
  'De hittar en lista över butiker från 2015 i kommunens arkiv. Sedan går de själva genom centrum en eftermiddag med en lärare och räknar. År 2015 fanns det 14 klädbutiker. Nu finns det 6.',
  'De räknar också kaféer. De har gått från 5 till 11. ”Butiker har blivit kaféer”, skriver Omid.',
  'Sedan läser de listan en gång till. Den gäller hela kommunen, också köpcentret vid motorvägen. De själva har bara räknat i centrum. ”Då kan vi inte jämföra talen rakt av”, säger Lina. De bestämmer sig för att fråga kommunen vilka butiker på listan som låg i centrum.');

const S1 = [
  V('En grupp vill göra en undersökning om sin stad. Vilken fråga går att besvara med statistik?', 'Har fler cyklat på Storgatan sedan 2015?',
    [['Är Storgatan den finaste gatan i staden?','Kan man räkna vad som är finast? Skulle alla svara lika?'],['Borde fler cykla i stället för att köra bil?','Är det en fråga om hur det är eller om hur det bör vara?']],
    ['Vilket svar går att räkna eller mäta?','Tänk dig att två personer undersöker samma sak. På vilken fråga borde de få samma svar?'],
    'Antalet cyklister går att räkna och jämföra mellan år. ”Finast” och ”borde” handlar om vad människor tycker. En bra fråga är tydlig: den säger vad, var och när.'),
  V('En hypotes är det man tror innan man har undersökt, med ett skäl. Vilken mening är en hypotes?', 'Fler besöker torget på lördagar, eftersom många är lediga då.',
    [['Vi räknar besökare på torget klockan 12 på fredag och lördag.','Berättar meningen vad gruppen tror eller vad den ska göra?'],['Det kom 240 besökare till torget på lördagen och 150 på fredagen.','När vet man sådana siffror: före eller efter undersökningen?']],
    ['Vilken mening kan skrivas innan något är mätt?','Leta efter ett skäl. Vilket ord brukar visa att det kommer ett skäl?'],
    'Hypotesen säger vad gruppen tror och varför. Meningen om klockan 12 är en plan, och den med antalet besökare är ett resultat. När undersökningen är klar jämför man hypotesen med resultatet.'),
  N('En solig dag 2024 kom 200 gäster till badplatsen. En lika solig dag 2025 kom 260 (skrivet för övningen). Med hur många procent har antalet gäster ökat?', 30,
    [[60,'Så många fler gäster kom. Hur stor del av de första 200 är det?'],[23,'Du har delat med 260. Vilket år ska man jämföra med?'],[130,'Det är hela antalet 2025 jämfört med 2024. Hur stor är bara ökningen?']],
    ['Hur många fler gäster kom det 2025?','Dela ökningen med antalet från det första året.'],
    '260 − 200 = 60 fler. 60 / 200 = 0,30 = 30 procent. Man delar alltid med talet från början. Dagarna var lika soliga, och det gör jämförelsen bättre.'),
  O('En klass undersöker var det är mest buller nära skolan. Ordna arbetet.', ['De jämför mätningarna och ser att det är mest buller vid korsningen.','De bestämmer frågan: Var är det mest buller?','De skriver vad de tror: mest buller vid korsningen, för där är mest trafik.','De mäter ljudet på fyra platser vid samma tid.'], 'BCDA',
    ['Vad måste klassen veta innan den kan tro något?','Skriver man vad man tror före eller efter mätningen?'],
    'Frågan kommer först (B) och sedan hypotesen (C). Efter det samlar klassen data (D) och drar en slutsats (A). Skrev de hypotesen efteråt skulle de bara skriva av resultatet.', 'Vilken rad kan stå först, innan något annat är bestämt?'),
  V('Du vill visa hur folkmängden i en kommun har ändrats under tjugo år. Vilket sätt gör förändringen tydligast?', 'Ett linjediagram med ett värde för varje år',
    [['Ett cirkeldiagram som visar alla åldrar i år','Visar cirkeln flera år eller bara ett?'],['En karta över kommunens vägar och sjöar','Kan man se antalet invånare på den kartan?']],
    ['Vad är det som ska synas: delar, platser eller tid?','Vilket sätt låter ögat följa något från vänster till höger?'],
    'Ett linjediagram visar hur något ändras över tid. Ett cirkeldiagram passar när man vill visa delar av en helhet. En karta passar när man vill visa var något finns. Frågan bestämmer alltså vilket sätt som är bäst.'),
  V('En klass vill veta hur ofta invånarna i kommunen tränar. De frågar 30 personer utanför simhallen. Vad är problemet?', 'De som är där tränar troligen oftare än andra.',
    [['De som är där har troligen inte tid att svara.','Klassen fick ju 30 svar. Men vilka var det som svarade?'],['De som är där bor troligen i en annan stad.','Varför skulle de resa långt till en simhall? Vad vet du om dem som går dit?']],
    ['Vilka går till en simhall?','Vilka invånare träffar klassen aldrig på den platsen?'],
    'Den som aldrig tränar går sällan till simhallen. Därför blir svaret för högt. Man behöver fråga på flera platser, till exempel vid en mataffär, i biblioteket och på stationen. Vilka man frågar är lika viktigt som hur många.'),
  T('Klassen delar ut ett papper med samma åtta frågor till 100 personer. Alla fyller i sina svar själva. Vad kallas ett sådant frågeformulär? Skriv ett ord.', 'enkät', ['enkäten','en enkät','enkäter','enkätundersökning'],
    [['intervju','I en intervju pratar man med en person. Vad heter det när många svarar skriftligt?'],['prov','På ett prov finns rätta svar. Vad kallas det när man vill veta vad folk gör eller tycker?']],
    ['Vad kallas det när många får samma frågor på papper eller på nätet?','Ordet kommer från franskan och betyder ”undersökning” där.'],
    'Det kallas enkät. Fördelen är att många kan svara på kort tid och att svaren går att räkna. Nackdelen är att man inte kan ställa följdfrågor. Därför gör man ibland också några intervjuer.', 'Det är ett sätt att fråga många samtidigt, skriftligt. Vad heter det?'),
  V('Tabellen visar folkmängden i tre kommuner. Vilken slutsats stämmer med tabellen?', 'Sundet har minskat men är fortfarande störst.',
    [['Lövåsa har ökat och är nu störst av de tre.','Lövåsa har ökat. Men jämför talen i den sista kolumnen: vilket är högst?'],['Alla tre kommunerna har fler invånare än förut.','Jämför de två talen på varje rad. Finns det en rad där det andra talet är lägre?']],
    ['Vilken kommun har färre invånare 2025 än 2015?','Gör två saker: jämför talen på varje rad, och jämför sedan den sista kolumnen uppifrån och ner.'],
    'Sundet gick från 8 100 till 7 900, men ingen av de andra är större. En slutsats får bara säga det som siffrorna visar. Varför Sundet minskar kan tabellen inte svara på.',
    TABELL('Invånare (skrivet för övningen)', ['Kommun','2015','2025'], [['Ekby','5 200','5 600'],['Sundet','8 100','7 900'],['Lövåsa','3 000','3 300']])),
  V('Theo trodde att det skulle vara mest trafik på morgonen. Mätningen visade att det var mest på eftermiddagen. Vad bör Theo göra?', 'Skriva att hypotesen inte stämde och söka en förklaring',
    [['Ändra hypotesen i rapporten så att den passar resultatet','Vad får läsaren veta då om hur Theo tänkte från början?'],['Mäta på nytt tills resultatet blir som hypotesen','Vad händer om Theo bara sparar de mätningar som passar?']],
    ['Är det ett misslyckande när en hypotes inte stämmer?','Vad har Theo lärt sig som Theo inte visste förut?'],
    'En hypotes som inte stämmer är också kunskap. Kanske hämtar många barn och handlar på eftermiddagen. Då har Theo en ny fråga att undersöka. Den som ändrar hypotesen i efterhand döljer vad undersökningen visade.')
];
const S2 = [
  V('Tabellen visar antalet lekplatser i två städer. Var är det bäst med lekplatser om man räknar per invånare?', 'I Brunna, för där delar färre invånare på varje lekplats.',
    [['I Arnby, för där finns det flest lekplatser att välja på.','Hur många invånare delar på lekplatserna i Arnby? Räkna för båda städerna.'],['Lika i båda, för Arnby har fler av både och.','Dela invånarna med lekplatserna i varje stad. Blir det samma tal?']],
    ['Hur många invånare delar på en lekplats i varje stad?','Räkna invånare delat med lekplatser. Är ett högt eller lågt tal bäst här?'],
    'Arnby: 100 000 / 40 = 2 500 invånare per lekplats. Brunna: 20 000 / 10 = 2 000. När platser är olika stora måste man räkna per invånare. Annars vinner alltid den största staden.',
    TABELL('Lekplatser (skrivet för övningen)', ['Stad','Invånare','Lekplatser'], [['Arnby','100 000','40'],['Brunna','20 000','10']])),
  N('En kommun har 24 000 invånare. Under ett år lånar de 144 000 böcker på biblioteken (skrivet för övningen). Hur många böcker blir det per invånare?', 6,
    [[120000,'Du har dragit ifrån. Men böckerna ska delas lika mellan alla. Vilket räknesätt passar då?'],[60,'Kontrollera nollorna. Hur mycket är 24 000 · 60?']],
    ['Vad betyder ”per invånare”?','Dela antalet böcker med antalet invånare. Du kan stryka lika många nollor i båda talen.'],
    '144 000 / 24 000 = 6 böcker per invånare. Nu går det att jämföra med en större eller mindre kommun. Men det är ett genomsnitt: en del lånar femtio böcker och andra ingen.'),
  V('Kommunen öppnade en cykelväg till stationen. Samma år började fler åka tåg. Samir säger: ”Cykelvägen gav fler resenärer.” Vad bör Samir kontrollera först?', 'Om biljetterna blev billigare samma år',
    [['Om cykelvägen är tillräckligt bred','Kan bredden förklara varför fler åker tåg? Vad mer kan locka resenärer?'],['Om stationen har ett vackert hus','Har huset ändrats just det året? Vad skulle kunna ha ändrats samtidigt?']],
    ['Vad mer kan ha fått fler att åka tåg just det året?','Leta efter något som ändrades vid samma tid och som påverkar resor.'],
    'Två saker hände samma år. Det är ett samband men inget bevis för orsaken. Om biljetterna också blev billigare vet man inte vad som gjorde skillnad. Samir kan jämföra med en station som inte fick någon cykelväg.'),
  V('Grupp A räknar bilar en tisdag i februari, när skolorna har lov. Grupp B räknar bilar på samma gata en tisdag i maj. B får dubbelt så många. Varför kan de inte jämföra talen rakt av?', 'Mätningarna gjordes under olika förhållanden.',
    [['Mätningarna gjordes på samma veckodag.','Är det ett problem att veckodagen är densamma, eller gör det jämförelsen bättre?'],['Mätningarna gjordes av två olika grupper.','Kan två grupper räkna på samma sätt? Vad skiljer dagarna åt?']],
    ['Vad är speciellt med den ena dagen?','Gör en lista: veckodag, gata, månad, lov. Vad är lika, och vad är olika?'],
    'Under lovet kör många inte till skolan, och vädret i februari är annorlunda. Skillnaden kan alltså bero på dagen och inte på gatan. För att jämföra bör allt vara så lika som möjligt, utom det man undersöker.'),
  T('En kommun har 30 000 invånare. Ingen hinner fråga alla. Kommunen väljer ut 500 personer som ska visa vad alla tycker. Vad kallas den utvalda gruppen? Skriv ett ord.', 'urval', ['urvalet','ett urval','stickprov','stickprovet'],
    [['publik','En publik tittar på något. Vilket ord hör ihop med att välja ut?'],['befolkning','Det är alla invånare. Vad kallas den mindre gruppen som kommunen väljer?']],
    ['Vilket ord liknar ”välja ut”?','Byt plats på delarna i ”välja ut”.'],
    'Gruppen kallas urval. Ett bra urval liknar hela befolkningen: unga och gamla, från olika delar av kommunen. Då räcker det ofta med några hundra personer. Ett dåligt urval blir inte bra av att vara stort.', 'Tänk på orden ”välja ut”. Hur blir de till ett enda ord?'),
  V('Museet visar det här diagrammet och skriver: ”Besöken har ökat enormt!” (skrivet för övningen) Vad gör diagrammet missvisande?', 'Axeln börjar på 990, så skillnaden ser mycket större ut.',
    [['Axeln saknar tal, så det går inte att läsa av skillnaden.','Titta till vänster om staplarna. Vad står där?'],['Axeln visar två olika år, så staplarna kan inte jämföras.','Är det fel att jämföra två år? Vad är det för tal längst ner på axeln?']],
    ['Hur många besökare kom det varje år?','Läs talen på axeln. Vad skulle hända med staplarna om den började på 0?'],
    'Det kom 994 besökare 2024 och 1 006 år 2025. Det är 12 fler, ungefär 1 procent. Men stapeln ser fyra gånger så hög ut. Talen är rätt, men bilden ger fel intryck. Titta alltid på var axeln börjar.', AXEL),
  O('En grupp ska göra en karta som visar hur vanligt det är med elbilar i olika kommuner. Ordna arbetet.', ['De färglägger kartan med en färg för varje grupp.','De delar in kommunerna i tre grupper: få, medel och många per 100 invånare.','De hämtar antalet elbilar och invånare i varje kommun.','De räknar ut antalet elbilar per 100 invånare.'], 'CDBA',
    ['Vilka tal måste gruppen ha innan den kan räkna?','Man kan inte färglägga förrän man vet vilken grupp varje kommun hör till.'],
    'Först hämtas siffrorna (C), och sedan räknar gruppen per 100 invånare (D). Då går det att dela in kommunerna (B) och färglägga (A). Utan uträkningen skulle kartan mest visa var det bor många människor.', 'Vad behöver gruppen veta för att kunna färglägga den första kommunen?'),
  V('Kartan visar hur folkmängden har ändrats i sex orter (skrivet för övningen). Vilket mönster visar den?', 'Orterna längs järnvägen har fått fler invånare.',
    [['Orterna närmast havet har fått fler invånare.','Vilket tecken har Ekö, som ligger vid havet?'],['Orterna längst söderut har fått fler invånare.','Norr är uppåt. Vilka tecken har orterna längst ner på kartan?']],
    ['Vilka orter har ett plus?','Vad har de tre orterna gemensamt som de andra inte har?'],
    'Alma, Berg och Dala har plus, och alla ligger vid järnvägen. De tre andra har minus. Kartan visar mönstret men inte orsaken. Kanske byggdes järnvägen just där det redan bodde många.', JARNVAG),
  V('Läs texten. Vad är det viktigaste felet när Lina och Omid jämför 14 och 6 butiker?', 'Listan gäller ett större område än det de själva har räknat i.',
    [['Listan är för gammal för att kunna användas i en jämförelse.','Behöver de inte just en gammal lista för att se en förändring?'],['Listan gäller klädbutiker, men de själva har bara räknat kaféer.','Vad räknade de på sin promenad? Läs det andra stycket.']],
    ['Var räknade de själva, och vilket område gäller listan?','Leta i det sista stycket. Vad upptäcker de när de läser listan igen?'],
    'Listan från 2015 gäller hela kommunen, men de har bara räknat i centrum. Då blir det nya talet för lågt. De måste ta bort köpcentret från listan eller räkna där också. Området ska vara detsamma båda gångerna.', HANDEL)
];
const S3 = [
  V('Läs texten. Omid skriver: ”Butiker har blivit kaféer.” Vad behöver de göra för att veta om det stämmer?', 'Ta reda på vad som fanns i varje lokal förut och nu',
    [['Räkna kaféerna i centrum en gång till på en lördag','Skulle ett nytt antal visa vad som låg i samma lokal förut?'],['Fråga besökarna om de tycker bäst om kaféer eller butiker','Vad får de veta då: vad folk tycker eller vad som har hänt?']],
    ['Vad påstår Omid ska ha hänt med lokalerna?','Tänk på ett enda kafé. Vad måste man veta om just den lokalen?'],
    'Det finns fler kaféer och färre klädbutiker, men de kan ligga på olika gator. Bara genom att följa lokal för lokal ser man om det ena har ersatt det andra. Att två tal ändras samtidigt räcker inte som bevis.', HANDEL),
  N('Kommunen Ekvalla växer från 8 000 till 10 000 invånare. Kommunen Storvik växer från 40 000 till 48 000 (skrivet för övningen). Hur många procentenheter högre är ökningen i Ekvalla? Procentenheter är skillnaden mellan två procenttal.', 5,
    [[6000,'Det är skillnaden i antal personer. Hur många procent har varje kommun ökat?'],[25,'Så många procent ökade Ekvalla. Hur många ökade Storvik?'],[20,'Så många procent ökade Storvik. Hur många ökade Ekvalla?']],
    ['Hur många procent har varje kommun ökat?','Dela ökningen med invånarna från början, en kommun i taget. Jämför sedan.'],
    'Ekvalla: 2 000 / 8 000 = 25 procent. Storvik: 8 000 / 40 000 = 20 procent. 25 − 20 = 5 procentenheter. Storvik fick fler nya invånare, men Ekvalla märker förändringen mer. Båda sätten att räkna är sanna.'),
  V('En rubrik säger: ”Fagerby växer med 50 procent – snabbast i länet!” Byn har gått från 20 till 30 invånare (skrivet för övningen). Vilken invändning är bäst?', 'Procenten blir hög för att byn var så liten från början.',
    [['Procenten är felräknad, för 10 fler är 10 procent.','Dela 10 med 20. Vad blir det i procent?'],['Procenten visar att byn snart är störst i länet.','Hur många bor i byn nu? Räcker det för att vara störst?']],
    ['Hur många personer är 50 procent här?','Hur många procent skulle samma ökning vara i en stad med 20 000 invånare?'],
    'Talet är rätt räknat, men det handlar om 10 personer. En eller två familjer kan ge hela ökningen. När talen är små bör man visa både antal och procent. Annars kan läsaren tro att något stort har hänt.'),
  V('Kommunen skickar frågor om en ny idrottshall till 1 000 invånare. Bara 150 svarar, och 9 av 10 av dem är för hallen. Varför är det osäkert vad alla 1 000 tycker?', 'De som svarade kan ha varit mer intresserade än andra.',
    [['De som svarade var för få för att räkna ut en andel.','Kan man räkna ut 9 av 10 med 150 personer? Vad är det man inte vet?'],['De som svarade borde ha frågat sina grannar först.','Skulle det visa vad de andra 850 tycker? Vilka är det som brukar svara?']],
    ['Vilka brukar ta sig tid att svara på frågor om en idrottshall?','Vad vet kommunen om de 850 som inte svarade?'],
    'Den som längtar efter en hall svarar oftare än den som inte bryr sig. Därför kan 9 av 10 vara för högt. Kommunen kan påminna dem som inte har svarat eller ringa till några av dem. En rapport ska alltid berätta hur många som svarade.'),
  V('Hypotes: på sommaren är det svalare i parken än på torget. Vilken plan prövar hypotesen bäst?', 'Mäta på båda platserna samtidigt under flera dagar',
    [['Mäta i parken på morgonen och på torget vid lunch','Vad mer än platsen skiljer mätningarna åt?'],['Mäta i parken varje dag under en hel månad','Vad ska värdena från parken jämföras med?']],
    ['Vad ska vara olika mellan mätningarna, och vad ska vara lika?','Pröva varje plan: om det blir skillnad, kan den bero på något annat än platsen?'],
    'Bara platsen ska skilja. Då måste tiden vara densamma. Flera dagar gör att en ovanlig dag inte avgör allt. Många mätningar på en enda plats hjälper inte, för då finns inget att jämföra med.'),
  V('Tabellen visar folkmängden i en kommun. Moa jämför bara 2000 och 2025 och skriver: ”Kommunen krymper.” Vad har Moa missat?', 'Folkmängden har ökat sedan 2015.',
    [['Folkmängden är lika stor båda åren.','Jämför 9 000 och 8 700. Är de lika?'],['Folkmängden har minskat varje gång.','Jämför 2015 och 2020. Åt vilket håll går det?']],
    ['Vad händer mellan de två åren som Moa har valt?','Läs raderna uppifrån och ner. När vänder det?'],
    'Kommunen minskade till 7 800 år 2015 men har vuxit sedan dess. Moas tal stämmer, men slutsatsen missar vändningen. Vilka år man väljer kan ändra hela berättelsen. Därför visar man gärna flera år.',
    TABELL('Folkmängd (skrivet för övningen)', ['År','Invånare'], [['2000','9 000'],['2010','8 100'],['2015','7 800'],['2020','8 200'],['2025','8 700']])),
  O('En grupp undersöker varför många flyttar till orten Tånga. Ordna arbetet så att varje steg bygger på det förra.', ['Siffrorna visar att inflyttningen började två år före stationen.','Gruppen ställer en ny fråga: Var bostäderna billigare än i staden?','Gruppen jämför året då stationen öppnade med inflyttningen varje år.','Gruppen tror att den nya tågstationen är orsaken.'], 'DCAB',
    ['Vad måste gruppen tro innan den kan pröva det?','Varför ställer gruppen en ny fråga? Vad har den upptäckt då?'],
    'Gruppen har en hypotes (D) och prövar den med siffror (C). Resultatet talar emot hypotesen (A). Då ställer gruppen en ny fråga (B). En följd kan inte komma före sin orsak, så stationen kan inte ha startat inflyttningen.', 'Leta upp raden där gruppen gissar. Vad gör den för att pröva gissningen?'),
  T('En grupp mäter temperaturen på två gator. Den ena termometern låg i solen. Därför blev värdet för högt. Vad kallas sådant som gör ett resultat osäkert? Skriv ett ord.', 'felkälla', ['felkällor','felkällan','en felkälla','fel källa','felkällorna'],
    [['fel','Rätt tänkt, men ordet är sammansatt. Vad kallas det som felet kommer ifrån?'],['slump','Var det slumpen att termometern låg i solen? Vad kallas orsaken till ett fel?']],
    ['Var kommer felet ifrån?','Ordet är sammansatt. Den andra halvan används också om en plats där vatten kommer upp ur marken.'],
    'Det kallas felkälla. Nästan alla undersökningar har sådana. Den som skriver vilka de är gör inte sin undersökning sämre. Tvärtom kan andra då bedöma resultatet och göra om mätningen på ett bättre sätt.', 'Sätt ihop två ord: ett som betyder ”inte rätt” och ett som säger var något kommer ifrån.'),
  V('En grupp har undersökt sju kommuner. Sex av dem har både simhall och många barnfamiljer. Vilken slutsats är bäst skriven?', 'I de sju kommunerna fanns ett samband, men orsaken är inte undersökt.',
    [['En simhall gör att barnfamiljer flyttar till en kommun, visar undersökningen.','Kan det vara tvärtom: att många barn gör att det byggs en simhall?'],['Alla kommuner i Sverige med många barnfamiljer har troligen en simhall.','Hur många kommuner har gruppen undersökt? Hur många finns det?']],
    ['Vad har gruppen sett, och vad har den gissat?','Pröva varje slutsats: säger den mer än vad sju kommuner kan visa?'],
    'Sju kommuner kan visa ett samband just där. De kan inte visa vad som är orsak och vad som är följd. De räcker inte heller för hela landet, som har 290 kommuner. En försiktig slutsats kan andra lita på och bygga vidare på.')
];

omrade({ arskurs:'9', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak9-geografisk-undersokning', spar:1, uppgift:S1[1] },
    { del:'geografi-ak9-geografisk-undersokning', spar:1, uppgift:S1[5] },
    { del:'geografi-ak9-geografisk-undersokning', spar:2, uppgift:S2[0] },
    { del:'geografi-ak9-geografisk-undersokning', spar:2, uppgift:S2[7] },
    { del:'geografi-ak9-geografisk-undersokning', spar:3, uppgift:S3[2] },
    { del:'geografi-ak9-geografisk-undersokning', spar:3, uppgift:S3[4] }
  ],
  delar:{
    'geografi-ak9-geografisk-undersokning':{
      titel:'Gör en geografisk undersökning',
      forklaring:[
        'En geografisk undersökning börjar med en tydlig fråga. Sedan skriver man en [[hypotes]]: vad man tror och varför. Efter det samlar man [[data]], till exempel från SCB eller med egna mätningar.',
        'Data måste bearbetas. Man kan räkna i procent eller per invånare, rita diagram eller göra en karta. När platser är olika stora blir det mer rättvist att räkna per invånare.',
        'Sist drar man en [[slutsats]] och värderar den. Hur gjordes [[urvalet|urval]]? Finns det [[felkällor|felkälla]]? Visar siffrorna en orsak eller bara ett [[samband]]?',
        'En hypotes som inte stämmer är inget misslyckande. Då har man lärt sig något nytt och kan ställa en bättre fråga.'
      ],
      exempel:{ titel:'Exempel: slängs det mer skräp nära kiosken?', steg:[
        'Fråga: ligger det mer skräp vid kiosken än vid busstorget?',
        'Hypotes: ja, för där köper många något som har papper runt sig.',
        'Data: vi räknar skräpet på lika stora ytor, samma tid, tre dagar.',
        'Bearbeta: vid kiosken 12 bitar i genomsnitt och vid busstorget 18.',
        'Slutsats: hypotesen stämde inte. Vid kiosken finns fyra papperskorgar, vid busstorget en. Det kan vi undersöka nästa gång.'
      ] },
      ord:{
        'hypotes':'Det man tror innan man har undersökt, med ett skäl.',
        'data':'Fakta och siffror som man samlar in.',
        'slutsats':'Det man kommer fram till efter undersökningen.',
        'urval':'De personer eller platser man väljer ut för att undersöka.',
        'felkälla':'Något som kan göra resultatet fel eller osäkert.',
        'samband':'När två saker ändras eller finns tillsammans. Det behöver inte vara orsak och följd.',
        'statistik':'Siffror som beskriver många människor eller platser.',
        'per invånare':'Ett antal delat med hur många som bor på platsen.',
        'procentenhet':'Skillnaden mellan två procenttal. Från 20 till 30 procent är 10 procentenheter.',
        'scb':'Statistiska centralbyrån, den myndighet som samlar statistik om Sverige.',
        'genomsnitt':'Hur det skulle vara om allt var jämnt fördelat.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Kommunen Granvik vill veta om buss 4 behöver gå oftare (skrivet för övningen). Planera en undersökning. Skriv en tydlig fråga och en hypotes med ett skäl. Förklara vilka data som behövs och hur de ska samlas in. Berätta också om en felkälla, alltså något som kan göra resultatet osäkert. Skriv 6–8 meningar.',
        checklista:['Jag har en tydlig fråga och en hypotes med ett skäl.','Jag förklarar vilka data som behövs och hur de samlas in.','Jag tar med en felkälla.','Jag har skrivit 6–8 meningar.'],
        exempel:'Min fråga är: Hur många … Jag tror att … eftersom … För att ta reda på det …',
        modell:{
          1:'Min fråga är: Är buss 4 full på morgonen? Jag tror det, eftersom många åker till arbetet då. Jag vill räkna hur många som står upp i bussen. Det ska göras varje morgon i en vecka. Sedan jämför jag dagarna i ett diagram. En felkälla är att det kan vara lov den veckan.',
          2:'Min fråga är: Vilka tider är buss 4 så full att någon måste stå? Min hypotes är att det sker mellan klockan 7 och 8, eftersom skola och arbete börjar då. Föraren kan räkna passagerare vid varje hållplats under två veckor. Jag delar antalet med antalet sittplatser för varje tur. Resultatet visar jag i ett stapeldiagram med en stapel för varje timme. En felkälla är vädret, för fler tar bussen när det regnar. Därför skriver jag upp vädret varje dag. Då går det att jämföra dagar som liknar varandra.',
          3:'Min fråga är: Skulle fler turer med buss 4 göra att fler kan resa när de behöver? Jag tror det, eftersom bussen bara går en gång i timmen. Först behövs statistik över antalet resenärer per tur under en månad. Men den visar bara dem som redan åker, inte dem som skulle vilja. Därför vill jag också skicka frågor till ett urval av invånare längs linjen. Några av dem ska köra bil. En felkälla är att de som är missnöjda kanske svarar oftare. Om båda delarna pekar åt samma håll blir slutsatsen ändå säkrare.'
        }
      }
    }
  } });
})();
/* === SLUT: geografins-metoder-och-verktyg === */
