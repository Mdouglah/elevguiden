/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: maktforhallanden-och-levnadsvillkor-i-norden-cirka-1500-1800 === */
/* Historia åk 5: Maktförhållanden och levnadsvillkor i Norden, cirka 1500–1800. */
/* Källtexter och påhittade personer är skrivna för övningen. Händelser, årtal och kända personer är verkliga. */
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

/* ---------- Gustav Vasa och den nya staten ---------- */
const G1 = [
  V('Förr valde mäktiga män en ny kung när den gamla dog. År 1544 bestämde riksdagen att Sverige skulle bli ett arvrike. Vad betydde det?', 'Kungens son skulle bli kung efter honom',
    [['Kungens män skulle rösta om en ny kung','Så var det i ett valrike. Vad betyder ordet arv?'],['Kungens mark skulle delas mellan bönderna','Arvet handlade om makten. Vem får ofta ta över efter en förälder?']],
    ['Vad menar man när något går i arv?','Dela ordet arvrike i två delar. Vem brukar ärva?'],
    'I ett arvrike går kronan i arv inom kungens familj. I ett valrike väljs varje ny kung. Med det nya beslutet fick Gustav Vasas familj behålla makten.'),
  V('Gustav Vasa lät skriva listor över gårdarna i landet. Varför var listorna viktiga för kungen?', 'Han kunde se vem som skulle betala skatt',
    [['Han kunde se vilka som ville bli präster','Listorna handlade om gårdar och skördar. Vad behövde kungen få in?'],['Han kunde se var folk brukade resa','Gårdarna ligger still. Vad kunde en gård ge till kungen?']],
    ['Vad kunde en bonde ge till kungen?','Tänk dig att du ska samla in något från alla. Vad måste du veta först?'],
    'Listorna kallas jordeböcker. Där stod vilka gårdar som fanns och vad de skulle betala. Med listorna blev det enklare att få in skatt från hela landet.'),
  V('Kungen kunde inte vara överallt samtidigt. Därför hade han fogdar, män som arbetade för honom i olika bygder. Vad var en fogdes uppgift?', 'Att samla in skatt och skriva till kungen',
    [['Att välja vem som skulle bli nästa kung','Fogden arbetade för kungen. Vad behövde kungen hjälp med ute i bygderna?'],['Att hjälpa bönderna att slippa skatten','Vem bestämde över fogden: bönderna eller kungen?']],
    ['Vem arbetade fogden för?','Tänk på vad kungen behövde få och vad han behövde veta.'],
    'Fogden var kungens man i bygden. Han samlade in skatten och skrev ner vad som kom in. Så kunde kungen styra också där han inte var.'),
  T('På 1500-talet kallade kungen ibland samman män från olika grupper: adel, präster, borgare och bönder. På mötet fattade de viktiga beslut. Vad heter ett sådant möte?', 'riksdag', ['riksdagen','en riksdag','riks dag','riksmöte'],
    [['ting','Tinget var ett möte i en bygd. Vad heter mötet för hela riket?'],['möte','Ja, ett möte för hela riket. Vilket ord använder vi i dag också?'],['regering','Regeringen styr landet i dag. Vad heter platsen där lagar beslutas?']],
    ['Vilket ord använder vi i dag för dem som beslutar om lagar?','Ordet börjar på samma sätt som ordet rike.'],
    'Mötet heter riksdag. Dagens riksdag väljs av folket. På 1500-talet var det kungen som kallade till mötet och bestämde mycket.', 'Mötet gällde hela riket. Hur kan ordet börja då?'),
  O('Varför höjde kungen skatterna? Ordna från orsak till följd.', ['Gustav Vasa lånar av staden Lübeck.','Bönderna får betala mer i skatt.','Gustav Vasa behöver soldater och skepp till ett krig.','Lübeck vill ha tillbaka sina pengar.'], 'CADB',
    ['Varför lånar man pengar?','Börja med det Gustav behövde. När vill den som lånar ut få betalt?'],
    'Han behövde soldater och skepp (C). Därför lånade han (A). Lübeck ville ha betalt (D). Då krävde kungen mer skatt (B).', 'Vad måste ha hänt innan någon vill ha tillbaka sina pengar?'),
  N('Gustav Vasa valdes till kung år 1523. Han var kung tills han dog år 1560. Hur många år var han kung?', 37,
    [[43,'Räkna från 1523 till 1530 först. Hur många år är det?'],[47,'Kontrollera tiotalen. Hur långt är det från 1523 till 1553?'],[27,'Kontrollera tiotalen. Hur långt är det från 1523 till 1553?']],
    ['Vad gör man för att få veta tiden mellan två årtal?','Gå först till 1530. Fortsätt sedan till 1560.'],
    '1560 − 1523 = 37 år. Under så lång tid hann mycket i landet förändras.'),
  V('I en by i Dalarna berättar folk att Gustav Vasa gömde sig i en viss källare. Ingen skrev ner det när det hände. Vad kallas en sådan berättelse?', 'En sägen',
    [['En lag','En lag säger vad man får göra. Vad heter en gammal berättelse om en plats?'],['En dagbok','En dagbok skriver man själv samma dag. Hur har den här berättelsen förts vidare?']],
    ['Hur har berättelsen kommit fram till oss?','Människor har berättat den för varandra. Är det säkert att allt i den är sant?'],
    'En sägen är en berättelse om en plats eller en person som har förts vidare från mun till mun. Den kan ha något sant i sig, men man kan inte vara säker.'),
  V('Tabellen visar vad en bondfamilj lämnade i skatt. Vad är den troligaste följden för familjen?', 'De hade mindre mat kvar att äta och sälja.',
    [['De behövde inte arbeta lika mycket som förut.','Skatten blev större. Behöver man då arbeta mer eller mindre?'],['De fick mer makt över kungens beslut.','De lämnade mer till kungen. Vad fick de bestämma i gengäld?']],
    ['Har skatten blivit större eller mindre?','Allt på listan kommer från gården. Vad händer med det som blir kvar?'],
    'Familjen lämnade både mer smör och dessutom säd. Allt kom från deras eget arbete. Då blev det mindre kvar till dem själva.',
    TABELL('Skatten från en gård (skrivet för övningen)', ['År','Smör','Säd'], [['1530','20 kg','ingen'],['1545','25 kg','40 kg']])),
  V('Adeln var rika familjer med mycket mark. År 1527 fick de ta tillbaka mark som deras släkt hade gett till kyrkan. Hur såg många i adeln troligen på beslutet?', 'De stödde kungen, för de fick mer mark.',
    [['De var emot kungen, för de miste sin mark.','Läs igen: fick de mark eller blev de av med mark?'],['De brydde sig inte, för beslutet gällde bönder.','Vilken grupp får något av beslutet?']],
    ['Vad fick adeln av beslutet?','Människor stöder ofta ett beslut som ger dem något. Vad fick de här?'],
    'Adeln fick tillbaka mark och blev rikare. Därför hade många i adeln skäl att stödja kungen. Så fick kungen hjälp att ta makt från kyrkan.')
];
const G2 = [
  V('Peder Swart var biskop och stod nära kungen. Han skrev en krönika, en berättelse om Gustav Vasas liv, medan kungen levde. Vad bör man tänka på när man läser den?', 'Den visar troligen kungen från hans bästa sida.',
    [['Den är säkert sann, för han kände kungen väl.','Han visste mycket. Men vågade och ville han skriva något dåligt om kungen?'],['Den är påhittad, så man kan inte lära sig något.','Den kan ha fel i en del. Kan den ändå visa hur kungen ville bli sedd?']],
    ['Vem skulle läsa krönikan? Vad ville han nog tycka om den?','Fråga inte bara vad författaren visste. Fråga också vad författaren ville visa.'],
    'Peder Swart var beroende av kungen. Därför ville han nog visa kungen som klok och modig. Den är ändå en viktig källa, för den visar hur kungen ville bli ihågkommen.'),
  V('Läs brevet. Vad kan det berätta om bönderna, fast de inte har skrivit det?', 'De var missnöjda och försökte påverka på flera sätt.',
    [['De var nöjda med skatten men ville slippa fogden.','Vad säger bönderna om smöret och skörden?'],['De hade redan börjat ett krig mot kungens soldater.','Nämner brevet några strider? Vad gör bönderna i stället?']],
    ['Vad gör bönderna i brevet?','Leta efter tre saker som bönderna säger eller gör. Vad visar de tillsammans?'],
    'Bönderna klagar, ber om hjälp och lämnar mindre smör än de ska. Fogden skriver för kungens skull, men man kan ändå se vad bönderna tyckte.',
    TEXT('En fogde skriver till kungen (skriven för övningen)', 'Nådige konung! Jag har samlat in skatten i fyra socknar. Från den sista kom bara hälften av smöret. Bönderna säger att korna fick för lite hö i vintras. De säger också att skatten var mindre när deras fäder levde.', 'I söndags väntade de på mig utanför kyrkan. De var många men lugna. En gammal man bad mig skriva till dig. Han vill att de ska få vänta med resten till hösten. Jag lovade ingenting.', 'Jag tror att några har gömt smör i sina bodar. Men jag vågade inte leta, för jag var ensam med min häst. Säg mig vad jag ska göra.')),
  V('Dackefejden var ett stort uppror i Småland 1542–1543. Kungen vann. Efteråt skaffade han en egen här med soldater från Sverige. Vilket är det troligaste skälet?', 'Han ville snabbt kunna stoppa nästa uppror.',
    [['Han ville tacka bönderna för hjälpen.','På vilken sida stod bönderna i upproret? Vad var kungen orolig för?'],['Han ville slippa ha kontroll över Småland.','Visar en ny här att kungen vill ha mer eller mindre kontroll?']],
    ['Vad hade kungen varit med om strax innan?','En händelse kan göra en person orolig. Vad skyddar en här mot?'],
    'Upproret visade att kungen kunde förlora makten. Med egna soldater i landet kunde han möta ett nytt uppror snabbare. Då blev kungens makt ännu starkare.'),
  V('Arvriket beslutades 1544, bara ett år efter Dackefejden. Vad ville kungen troligen undvika?', 'Att folk skulle strida om makten när han dog',
    [['Att hans söner skulle få bestämma för mycket','Vem får kronan i ett arvrike? Verkar kungen orolig för det?'],['Att bönderna skulle få betala mindre skatt','Beslutet handlade om nästa kung. Vad kan hända när ingen vet vem det blir?']],
    ['Vad kan hända i ett land när många vill bli kung?','I ett arvrike vet alla vem som ska ta över. Vad blir då mindre troligt?'],
    'När en kung ska väljas kan flera grupper vilja ha var sin kung. Då kan det bli strid. I ett arvrike är det redan bestämt, och kungens familj behåller makten.'),
  N('En gård ska lämna 36 kg smör i skatt. Ett år kräver kungen en fjärdedel till. Hur många kilo smör ska gården lämna det året?', 45,
    [[9,'Så mycket är fjärdedelen. Ska gården bara lämna den?'],[40,'En fjärdedel är inte samma sak som 4 kg. Hur mycket är 36 delat i fyra delar?'],[27,'Du har dragit bort fjärdedelen. Blev skatten större eller mindre?'],[72,'Då blir skatten dubbelt så stor. Hur mycket är en fjärdedel av 36?']],
    ['Hur mycket är en fjärdedel av 36 kg?','Dela 36 i fyra lika delar. Vad gör du med en sådan del?'],
    'En fjärdedel av 36 är 36 / 4 = 9 kg. Gården ska lämna 36 + 9 = 45 kg. Så kunde en tillfällig skatt märkas i en familj.'),
  V('År 1521 hjälpte många dalkarlar, män från Dalarna, Gustav Vasa mot den danske kungen. Några år senare gjorde många av dem uppror mot Gustav. Vad förklarar det bäst?', 'De tyckte att han krävde för mycket av dem.',
    [['De hade blivit vänner med den danske kungen.','De hade slagits mot honom. Vad ändrades när Gustav själv fick makten?'],['De ville att han skulle ta mer i skatt.','Brukar människor göra uppror för att få betala mer?']],
    ['Vad gjorde Gustav Vasa när han hade blivit kung?','Man kan stödja en person först och bli besviken sedan. Vad kan ha gjort dem besvikna?'],
    'Dalkarlarna hoppades på en kung som lyssnade på dem. I stället kom nya skatter och beslut om kyrkan. Då vände sig många mot honom.'),
  O('Så kunde ett beslut om skatt nå en gård. Ordna händelserna.', ['Fogden berättar om beslutet vid kyrkan.','Kungen bestämmer om en ny skatt.','Familjen lämnar smör och säd.','Ett brev går från kungen till fogden.'], 'BDAC',
    ['Vem visste om skatten allra först?','Följ beslutet från kungen ut till bygden. Vem fick veta det sist?'],
    'Kungen bestämmer (B) och skickar brev till fogden (D). Fogden berättar för folket (A). Sedan lämnar familjen sin skatt (C).', 'Kan fogden berätta om något som han inte har fått veta än?'),
  V('År 1560 dog Gustav Vasa. Fogdarna samlade ändå in skatt nästa år också, med hjälp av samma listor. Vad visar det?', 'Staten kunde fungera fast kungen byttes ut.',
    [['Fogdarna visste inte att kungen hade dött.','En ny kung tog över snabbt. Vad fanns kvar från den gamla kungens tid?'],['Bönderna betalade bara om de ville det.','Säger exemplet något om att det var frivilligt?']],
    ['Vad fanns kvar när kungen var borta?','Staten är mer än en person. Vilka människor och papper behövs?'],
    'En stat är de som styr landet och allt som behövs för det: fogdar, listor, lagar och soldater. Gustav Vasa byggde upp mycket av det. Därför talar man om en ny stat.'),
  V('Jämför de två åren i tabellen. Vilket mönster ser du?', 'Mer och mer makt samlades hos kungen.',
    [['Mer och mer makt delades mellan flera.','Läs kolumnen för 1550. Hur många olika bestämmer där?'],['Makten var lika fördelad båda åren.','Jämför rad för rad. Har något ändrats?']],
    ['Vem står i kolumnen för 1550?','Läs en rad i taget. Vem bestämde först, och vem bestämde sedan?'],
    'År 1500 delade flera grupper på makten. År 1550 hade kungen tagit över mycket av den. Det kallas att makten blir centraliserad, alltså samlad på ett ställe.',
    TABELL('Vem bestämde?', ['Fråga','Omkring 1500','Omkring 1550'], [['Nästa kung','mäktiga män väljer','kungens familj ärver'],['Kyrkans mark','kyrkan','kungen'],['Kyrkans ledare','påven','kungen']]))
];
const G3 = [
  V('Nora säger: ”Dalkarlarna hjälpte Gustav Vasa. Alltså ville alla i Sverige ha honom som kung.” Vad är fel i slutsatsen?', 'Man kan inte veta vad alla tyckte av vad en grupp gjorde.',
    [['Dalkarlarna hjälpte honom aldrig, så början stämmer inte.','Många dalkarlar hjälpte honom. Håller steget till ”alla i Sverige”?'],['Alla i Sverige var emot honom, så slutsatsen är tvärtom.','Vet vi vad alla tyckte? Vad kan man säga utifrån en enda grupp?']],
    ['Hur stor del av landet handlar beviset om?','Tänk på andra grupper: biskopar, småländska bönder, folk i Finland. Vet Nora vad de tyckte?'],
    'Beviset gäller bara en grupp i en del av landet. Andra grupper kan ha tyckt något annat. En slutsats får inte bli större än beviset.'),
  V('Lovisa ska skriva att en stark kung kunde vara bra för vanliga människor. Vilket argument passar bäst?', 'Med en stark kung blev det färre strider mellan stormän.',
    [['Med en stark kung kunde kungen bygga fler slott åt sig.','Vem har nytta av slotten? Vem ska argumentet handla om?'],['Med en stark kung visste sönerna att de skulle få makt.','Vem har nytta av det? Vem ska argumentet handla om?']],
    ['Vem ska ha nytta av det i Lovisas text?','Pröva varje argument: Märks det i en vanlig by?'],
    'Strider mellan stormän drabbade ofta byarna. Färre strider kunde därför vara bra för vanliga människor. De andra argumenten handlar om kungens egen familj.'),
  V('Du vill veta hur mycket skatt bönderna i en socken betalade år 1545. Vilken källa är mest användbar?', 'Fogdens lista över vad som kom in det året',
    [['En krönika om kungens liv av en biskop','Vad handlar en sådan bok mest om? Skriver den om smöret i en socken?'],['En stor målning av kungen från 1800-talet','När gjordes målningen? Kan den visa siffror från 1545?']],
    ['Vem skrev ner vad varje gård lämnade?','Den bästa källan beror på frågan. Var kan det finnas exakta tal?'],
    'Fogden skrev ner vad som kom in, år för år. Därför passar listan bäst för just den frågan. Andra källor kan vara bättre för andra frågor.'),
  V('Läs texten. Vilken slutsats om Gustav Vasas flykt är rimligast?', 'Han var i Dalarna, men vi vet inte om detaljerna stämmer.',
    [['Allt hände precis så, för det finns platser att besöka.','Kan en plats bevisa vad någon sa eller gjorde där?'],['Han var aldrig i Dalarna, för krönikan är för gammal.','Vad säger texten att forskarna är ganska säkra på?']],
    ['Vad är forskarna säkra på? Vad är de osäkra på?','Dela upp texten i två högar: det som har flera bevis och det som bara står i krönikan.'],
    'Forskarna är säkra på att han valdes till ledare i Dalarna. Men spännande detaljer om flykten finns bara i krönikan. Därför kan man inte veta om de stämmer.',
    TEXT('Flykten i Dalarna', 'Vintern 1520–1521 gömde sig Gustav Vasa för den danske kungens män. Det finns många berättelser om hur han klädde ut sig och kom undan i sista stund. I dag kan man besöka flera av platserna.', 'Detaljerna kommer mest från en krönika. Den skrevs omkring 40 år senare av en man som stod nära kungen. Ingen annan källa från den tiden berättar samma sak.', 'Forskare vet ändå en del. I januari 1521 valdes Gustav till ledare för dalkarlarna. Efter det växte upproret. Två år senare blev han kung. Det finns det många källor om.')),
  N('Gustav Vasa var kung 1523–1560. År 1544 blev Sverige ett arvrike. Hur många år längre var landet valrike än arvrike under hans tid som kung?', 5,
    [[21,'Så länge var landet ett valrike. Hur länge var det ett arvrike innan han dog?'],[16,'Så länge var landet ett arvrike. Hur länge var det ett valrike först?'],[37,'Så länge var han kung. Hur delas de åren vid 1544?']],
    ['Vilka två tider ska jämföras?','Räkna åren före 1544 och åren efter 1544. Jämför sedan talen.'],
    'Före beslutet: 1544 − 1523 = 21 år. Efter beslutet: 1560 − 1544 = 16 år. Skillnaden är 21 − 16 = 5 år.'),
  V('Gustav Vasa gav sina yngre söner egna områden att styra. Äldste sonen Erik blev kung. Efter några år stred bröderna om makten. Vad visar det?', 'En lösning kan leda till ett nytt problem.',
    [['Ett arvrike gör att ingen längre vill ha makt.','Vad gjorde bröderna? Försvann viljan att ha makt?'],['Kungen hade bestämt att bröderna skulle strida.','Vad ville kungen troligen med sina beslut? Blev det så?']],
    ['Vad hoppades kungen på, och vad hände sedan?','Arvriket skulle ge lugn när kungen dog. Vad skapade de egna områdena?'],
    'Arvriket gjorde klart vem som skulle bli kung. Men sönerna med egna områden hade också makt. Därför blev det strid inom familjen i stället.'),
  O('Ett uppror kommer sällan plötsligt. Ordna händelserna från första missnöjet till striden.', ['Flera byar möts och bestämmer att vägra betala.','Bönderna ber fogden om lägre skatt men får nej.','Kungen skickar soldater till bygden.','Skatten har höjts tre år i rad.'], 'DBAC',
    ['Vad är bönderna missnöjda med från början?','Vad brukar människor pröva först: att prata eller att vägra?'],
    'Skatten höjs (D). Bönderna ber om hjälp men får nej (B). Då går byarna ihop och vägrar (A). Kungen svarar med soldater (C).', 'Vad behöver ha hänt innan byarna bestämmer sig för att vägra?'),
  V('Läs tabellen. Vilken grupp fick först något men förlorade sedan makt?', 'Adeln',
    [['Kyrkan','Fick kyrkan något år 1527, eller miste den något?'],['Kungens familj','Vad fick kungens familj år 1544? Var det en förlust?']],
    ['Vad står det för varje grupp år 1527?','Välj den grupp som får något i en kolumn och mister något i nästa.'],
    'År 1527 fick adeln tillbaka mark. År 1544 fick de inte längre vara med och välja kung. Samma grupp kunde alltså både vinna och förlora på kungens politik.',
    TABELL('Två beslut och tre grupper', ['Grupp','1527','1544'], [['Kyrkan','mister mark','nya regler'],['Adeln','får mark','får inte välja kung'],['Kungens familj','får mark','ärver kronan']])),
  V('På 1800-talet målades flera stora bilder av Gustav Vasa som en modig hjälte. Vad kan bilderna berätta säkrast om?', 'Hur man på 1800-talet ville se på historien',
    [['Hur Gustav Vasa såg ut när han var ung','Konstnärerna levde flera hundra år senare. Hade de träffat honom?'],['Hur bönderna tänkte om kungen på 1500-talet','Vem har gjort bilderna, och när? Var bönderna med och bestämde?']],
    ['När gjordes bilderna?','En bild är en källa till sin egen tid. Vad ville människor visa då?'],
    'Bilderna gjordes 300 år efter händelserna. De visar vad 1800-talets människor tyckte var viktigt, till exempel att ha en hjälte som alla kände till.')
];
const DEL_G = {
  titel:'Gustav Vasa och den nya staten',
  forklaring:[
    'I början av 1500-talet hade Sverige och Danmark ibland samma kung. Gustav Vasa ledde ett [[uppror]] mot den danske kungen. År 1523 valdes han till kung i Sverige.',
    'Kriget hade kostat mycket. Kungen behövde pengar och ville ha mer makt. Vid en [[riksdag]] år 1527 fick han ta över mycket av kyrkans mark. Han lät också skriva listor över gårdarna. Hans [[fogdar|fogde]] samlade in [[skatt]].',
    'År 1544 blev Sverige ett [[arvrike]]. Då skulle kungens son ärva kronan. Förut var Sverige ett [[valrike]]. Så växte det fram en starkare [[stat]].',
    'Människor såg olika på kungen. En del i [[adeln|adel]] fick mark. Många bönder tyckte att skatten var för hög, och några gjorde uppror. Det mesta vi vet kommer från källor som kungens egna män skrev. Fråga därför alltid: Vem har skrivit det här?'
  ],
  exempel:{ titel:'Exempel: vad ville kungen med sina slott?', steg:[
    'Jag läser att Gustav Vasa lät bygga starka slott på flera platser.',
    'Jag frågar: Varför? Där kunde han ha soldater och förvara skatten.',
    'Jag frågar: Vad blev följden? Det blev farligare att göra uppror nära ett slott.',
    'Jag frågar: För vem var det bra? För kungen, men kanske inte för den som var missnöjd.',
    'Slutsats: Slotten gjorde kungens makt starkare.'
  ] },
  ord:{
    'uppror':'När många människor tillsammans kämpar mot dem som styr.',
    'riksdag':'Ett möte för hela riket där viktiga beslut fattas.',
    'fogde':'En man som arbetade för kungen i en bygd och samlade in skatt.',
    'skatt':'Det man måste betala till den som styr. På 1500-talet var det ofta smör och säd.',
    'arvrike':'Ett land där kronan går i arv i kungens familj.',
    'valrike':'Ett land där varje ny kung väljs.',
    'stat':'De som styr ett land och allt som behövs för det, till exempel lagar, listor och soldater.',
    'adel':'Rika familjer med mycket mark som inte betalade vanlig skatt.',
    'krönika':'En gammal berättelse om viktiga händelser, skriven i ordning.',
    'sägen':'En berättelse om en plats eller en person som har förts vidare från mun till mun.',
    'socken':'En bygd med en egen kyrka.'
  },
  antal:8,
  spar:{ 1:G1, 2:G2, 3:G3 },
  skriv:{
    uppgift:'Jämför ett valrike och ett arvrike. Vad är skillnaden? Skriv något som kan vara bra och något som kan vara dåligt med ett arvrike. Skriv 4–7 meningar.',
    checklista:['Jag förklarar vad ett valrike är.','Jag förklarar vad ett arvrike är.','Jag skriver en bra och en dålig sak med ett arvrike.','Jag har skrivit 4–7 meningar.'],
    exempel:'I ett valrike blir den kung som … I ett arvrike är det i stället …',
    modell:{
      1:'I ett valrike väljs varje ny kung. I ett arvrike blir kungens son kung. Det är bra att alla vet vem som ska ta över. Det är dåligt om sonen inte är bra på att styra.',
      2:'I ett valrike väljer mäktiga män en ny kung när den gamla dör. I ett arvrike går kronan från far till son. Sverige blev ett arvrike år 1544. En bra sak är att det blir mindre strid om vem som ska bli kung. En dålig sak är att ingen kan välja bort en kung som styr illa.',
      3:'I ett valrike väljs kungen, men i ett arvrike ärver kungens son makten. När Sverige blev ett arvrike år 1544 blev det klart vem som skulle ta över. Det kunde ge lugn, eftersom färre behövde strida om kronan. Samtidigt förlorade adeln sin chans att vara med och välja. En son som ärver makten är inte säkert den som passar bäst. Dessutom kan syskon i kungens familj börja strida med varandra. Därför kan ett arvrike vara bra för kungens familj utan att vara bra för alla.'
    }
  }
};

/* ---------- Reformationen ---------- */
const R1 = [
  V('Före reformationen fanns få sittplatser i kyrkan. Senare fylldes golvet med bänkar. Vad är den troligaste orsaken?', 'Predikan blev lång och alla skulle lyssna.',
    [['Kyrkorna användes som skolor på vardagarna.','Bänkarna kom för gudstjänsten på söndagen. Vad gjorde folk då under lång tid?'],['Kungen ville sitta tillsammans med folket.','Kungen kunde inte vara i alla kyrkor. Vad blev viktigare i gudstjänsten?']],
    ['Hur länge orkar man stå stilla och lyssna?','En predikan är prästens tal om Bibeln. Vad hände med den efter reformationen?'],
    'I den lutherska gudstjänsten blev predikan mycket viktig. Den kunde vara lång. Då behövde folk någonstans att sitta och lyssna.'),
  V('Ett helgon är en person som många katoliker ser som ett föredöme och ber till. Efter reformationen slutade kyrkan i Sverige att be till helgon. I en del kyrkor står bilder av helgon ändå kvar. Vad visar det?', 'Allt det gamla togs inte bort.',
    [['Reformationen kom aldrig hit.','Kyrkan slutade be till helgonen. Vad kan man säga om själva bilderna?'],['Bilderna är gjorda i vår tid.','Bilderna är från medeltiden. Vad har hänt med dem sedan dess?']],
    ['Är bilderna äldre eller yngre än reformationen?','Tänk på skillnaden mellan att sluta använda något och att ta bort det.'],
    'Många bilder flyttades undan, men få förstördes. En del fick stå kvar som bilder att titta på. Förändringar tar sällan bort allt på en gång.'),
  T('Katolska kyrkan finns i många länder och har en ledare i Rom. Han ledde också kyrkan i Sverige före reformationen. Vad kallas ledaren?', 'påven', ['påve','en påve','paven','påfven'],
    [['kungen','Kungen fick makten över kyrkan i Sverige efteråt. Vem hade den före, från Rom?'],['biskopen','En biskop leder kyrkan i ett område. Vem är ledare för biskoparna?'],['prästen','Prästen arbetar i en socken. Vem är högsta ledaren i Rom?']],
    ['Vem leder den katolska kyrkan i dag?','Ordet är kort och börjar på bokstaven p.'],
    'Ledaren kallas påven. Efter reformationen lydde kyrkan i Sverige under kungen i stället. Den katolska kyrkan finns kvar i dag och leds fortfarande av påven.', 'Personen bor i Rom och leder katoliker i hela världen. Vad är personens titel?'),
  V('Luther var en munk i Tyskland som ville förändra kyrkan. Hans texter trycktes i en ny sorts maskin, tryckpressen. Hur påverkade det hans idéer?', 'De nådde många länder på kort tid.',
    [['De stannade i hans egen stad länge.','Vad kan man göra med tryckta böcker som man inte kan göra med ett tal?'],['De blev hemliga och fick inte läsas.','Trycker man många exemplar av något som är hemligt?']],
    ['Vad är skillnaden mellan en bok skriven för hand och hundra tryckta?','Böcker kan bäras över gränser. Hur långt kan då en tanke komma?'],
    'Tryckpressen kunde göra många likadana texter snabbt. De såldes och bars vidare till andra länder. Så kom Luthers tankar också till Sverige.'),
  V('Ett kloster förlorar sin mark och får inte ta emot nya nunnor. Vad händer troligen under de kommande åren?', 'Klostret blir tommare och till slut stängs det.',
    [['Klostret växer och bygger fler hus.','Vad kostar det att bygga? Var får klostret pengar från?'],['Klostret fortsätter som förut i flera hundra år.','Vad händer när de som bor där blir gamla och inga nya kommer?']],
    ['Vad levde ett kloster av?','Tänk på två saker: maten från marken och människorna som bodde där.'],
    'Marken gav mat och pengar. Utan mark och utan nya nunnor blev klostren fattigare och tommare. Så försvann de ett efter ett.'),
  O('Så kom Bibeln på svenska till en kyrka. Ordna händelserna.', ['Böckerna trycks.','Prästen läser högt ur den nya boken.','Några lärda män översätter texten till svenska.','En bok skickas till socknen.'], 'CADB',
    ['Vad måste vara klart innan man kan trycka boken?','Följ texten: från ett annat språk, till papper, till kyrkan.'],
    'Först översätts texten (C). Sedan trycks böckerna (A). En bok skickas till socknen (D), och där läser prästen ur den (B).', 'Kan man trycka en svensk bok innan texten finns på svenska?'),
  N('En del av Bibeln, Nya testamentet, trycktes på svenska 1526. Hela Bibeln kom på svenska 1541. Hur många år var det emellan?', 15,
    [[25,'Kontrollera tiotalen. Hur långt är det från 1526 till 1536?'],[5,'Kontrollera tiotalen. Hur långt är det från 1526 till 1536?'],[67,'Du har lagt ihop slutet av årtalen. Vad gör man för att få tiden mellan dem?']],
    ['Vilket årtal kommer sist?','Gå först från 1526 till 1530. Fortsätt sedan till 1541.'],
    '1541 − 1526 = 15 år. Att översätta hela Bibeln var ett stort arbete för flera personer.'),
  V('Katolska präster gifter sig inte. Lutherska präster får gifta sig. Vad blev nytt i många prästgårdar, husen där prästerna bodde?', 'Där bodde ofta en hel familj.',
    [['Där bodde bara munkar.','Munkar bodde i kloster. Vilka fick en luthersk präst bo med?'],['Där bodde kungens fogde.','Fogden arbetade med skatten. Vilka fick en luthersk präst bo med?']],
    ['Vilka kunde flytta in när prästen fick gifta sig?','Tänk på vad som ofta händer när två personer gifter sig.'],
    'Nu kunde prästen ha fru och barn. Prästfrun fick en viktig roll i många bygder. Hon skötte gården och hjälpte ofta människor i socknen.'),
  V('I dag finns både katoliker och lutheraner i Sverige. Vad har de gemensamt?', 'De är kristna och läser Bibeln.',
    [['De har påven som sin ledare.','Det gäller bara den ena gruppen. Vad gäller båda?'],['De har sin gudstjänst på latin.','I dag används folkets språk i båda kyrkorna. Vad mer är gemensamt?']],
    ['Vilken religion hör båda till?','Pröva varje svar två gånger: en gång för katoliker och en gång för lutheraner.'],
    'Både katoliker och lutheraner är kristna och läser Bibeln. De skiljer sig åt i en del frågor, till exempel om vem som leder kyrkan.')
];
const R2 = [
  V('På 1500-talet hörde Finland till Sverige. Där talade de flesta finska. År 1548 trycktes Nya testamentet på finska. Varför räckte det inte med det svenska?', 'Folk skulle förstå texten på sitt eget språk.',
    [['Den svenska texten hade tagit slut i Finland.','Man hade kunnat trycka fler. Vad var problemet för den som bara kunde finska?'],['Finland hade en annan kung som ville ha en egen.','Finland hörde till Sverige då. Vad skilde människorna åt?']],
    ['Vilken tanke hos Luther handlade om språk?','Tänk dig en familj som bara talar finska. Vad hör de när prästen läser på svenska?'],
    'Luther menade att alla skulle kunna förstå Bibeln. Då räckte det inte att byta latin mot svenska. I Finland behövdes finska.'),
  V('En del kloster hade tagit hand om sjuka och gett mat åt fattiga. Vad blev en följd när klostren stängdes?', 'Någon annan måste ordna hjälpen.',
    [['Ingen blev längre sjuk eller fattig.','Försvinner behovet när hjälpen försvinner?'],['Hjälpen flyttade till påven i Rom.','Rom ligger långt bort. Vilka på orten behövde lösa det här?']],
    ['Vad fanns kvar när klostret var borta?','Människor behövde fortfarande vård och mat. Vem kunde ge det?'],
    'De sjuka och fattiga fanns kvar. Därför måste kungen, städerna och socknarna ordna hjälp på andra sätt. En förändring i kyrkan påverkade alltså mer än gudstjänsten.'),
  V('Läs texten. Vad visar bäst att förändringen gick långsamt i Karins by?', 'Karin gör som hon alltid har gjort när prästen inte ser.',
    [['Prästen läser på svenska så att alla i kyrkan förstår.','Det är något nytt i byn. Vad visar i stället att det gamla lever kvar?'],['Karins barnbarn frågar vad orden på latin betyder.','Vad visar det om barnet? Vem i texten håller fast vid något gammalt?']],
    ['Vem gör något på det gamla sättet?','Leta efter en vana som finns kvar fast prästen har sagt något annat.'],
    'Prästen har sagt att man inte ska be till helgon mer. Karin tänder ändå ett ljus för helgonet. Reglerna ändrades snabbt, men vanor ändras långsamt.',
    TEXT('Karin och Lars i kyrkan (skriven för övningen)', 'Det är söndag år 1550. Gamla Karin sitter längst bak i kyrkan med sitt barnbarn Lars. Prästen läser på svenska. Karin förstår varje ord. Det tycker hon om.', 'Men något saknas. Förr stod en bild av heliga Anna vid väggen. Nu står den i ett mörkt rum bakom altaret. Prästen säger att man inte ska be till helgon längre.', 'När de andra går hem stannar Karin kvar. Hon tänder ett litet ljus framför bilden och säger några ord på latin. ”Vad betyder det?” viskar Lars. ”Det vet jag inte säkert”, säger Karin. ”Men min mormor sa så, och hennes mor före henne.”')),
  V('Tabellen visar vad tre personer i en socken tycker. Vem är både nöjd och missnöjd?', 'Bonden Erik',
    [['Prästen Olof','Läs Olofs båda rutor. Är han missnöjd med någon av dem?'],['Nunnan Elin','Läs Elins båda rutor. Är hon nöjd med någon av dem?']],
    ['Vilka ord i tabellen visar att någon är nöjd?','Läs en person i taget. Leta efter en person med en nöjd och en missnöjd ruta.'],
    'Erik är glad att han förstår prästen men arg för att silvret togs. Samma förändring kan ha både bra och dåliga sidor för en och samma person.',
    TABELL('Tre röster (skrivet för övningen)', ['Person','Om språket','Om annat'], [['Prästen Olof','nöjd: alla lyssnar','nöjd: får gifta sig'],['Nunnan Elin','saknar sångerna på latin','arg: måste flytta'],['Bonden Erik','nöjd: förstår prästen','arg: silvret togs']])),
  V('Reformationen i Sverige hade flera orsaker. Vilken av dem handlar om tro?', 'Luther menade att alla ska kunna förstå Bibeln.',
    [['Kungen hade lån som måste betalas tillbaka.','Handlar lån om tro eller om pengar?'],['Kyrkan ägde mycket mark som gav inkomster.','Handlar marken om tro eller om rikedom?']],
    ['Vad menas med tro i den här frågan?','Dela upp orsakerna i två högar: tankar om religion och tankar om pengar.'],
    'Luthers tankar handlade om hur man ska vara kristen. Kungens lån och kyrkans mark handlade om pengar och makt. Båda sorternas orsaker behövdes för att förändringen skulle bli av.'),
  O('En följd på lång sikt var att fler lärde sig läsa. Ordna händelserna.', ['Prästen besöker hemmen och hör om alla kan läsa.','Många fler kan läsa än på 1500-talet.','Bibeln finns på svenska.','Kyrkan vill att alla ska läsa själva.'], 'CDAB',
    ['Vad behövde finnas innan folk kunde läsa på svenska?','Först kommer boken, sedan önskan. Hur tar kyrkan reda på hur det går?'],
    'Bibeln kom på svenska (C). Kyrkan ville att alla skulle läsa (D). Senare besökte prästen hemmen för att kontrollera det (A). Efter lång tid kunde många fler läsa (B).', 'Varför skulle prästen kontrollera läsningen om ingen hade bett folk att lära sig?'),
  N('En skrivare i ett kloster hinner skriva av 4 sidor om dagen. En bok har 240 sidor. Hur många dagar tar det att göra 2 böcker?', 120,
    [[60,'Så lång tid tar en bok. Hur många böcker är det?'],[30,'Du har delat en gång för mycket. Behöver två böcker mer eller mindre tid än en?'],[480,'Så många sidor är det. Hur många sidor hinner skrivaren om dagen?']],
    ['Hur lång tid tar en enda bok?','Räkna ut hur många sidor det är i två böcker. Dela med sidorna per dag.'],
    'Två böcker har 2 · 240 = 480 sidor. 480 / 4 = 120 dagar. En tryckpress kunde göra många böcker på samma tid. Det hjälpte de nya tankarna att spridas.'),
  V('Före reformationen kunde en biskop få stöd av påven om han var oense med kungen. Vad ändrades när kungen blev kyrkans ledare?', 'Det blev farligare för biskopen att säga emot kungen.',
    [['Det blev enklare för biskopen att bestämma över kungen.','Vem är biskopens ledare nu? Vem har mest makt?'],['Det blev biskopen som valde vem som skulle vara kung.','Fick kyrkan mer eller mindre makt av förändringen?']],
    ['Vem kan ge biskopen hans arbete, och vem kan ta det ifrån honom?','Tänk dig att din ledare och den du är oense med är samma person.'],
    'Nu var kungen också biskopens ledare. Biskopen hade ingen utanför landet som kunde hjälpa honom på samma sätt. Därför fick kungen mer makt över vad kyrkan sa.'),
  V('Före reformationen fanns många helgdagar till minne av helgon. Då arbetade man inte som vanligt. På 1500-talet togs många av dagarna bort. Vad ändrades för en dräng, en man som arbetade på en gård?', 'Det blev fler arbetsdagar på ett år.',
    [['Det blev fler fester i kyrkan på ett år.','Blev helgdagarna fler eller färre?'],['Det blev längre tid att vila på söndagen.','Var det söndagarna som ändrades?']],
    ['Vad gjorde drängen på en helgdag, och vad gjorde drängen på en vanlig dag?','Tänk på en enda helgdag som tas bort. Vad blir den dagen i stället?'],
    'När helgdagar togs bort blev de vanliga arbetsdagar. Reformationen märktes alltså också utanför kyrkan.')
];
const R3 = [
  V('Nina säger: ”Direkt efter 1527 såg alla kyrkor annorlunda ut inuti.” Vilken uppgift talar tydligast emot det?', 'Många gamla målningar målades över först på 1600- och 1700-talen.',
    [['Kungen fick makt över kyrkans mark och hus år 1527.','Uppgiften handlar om makt. Säger den något om hur kyrkorna såg ut inuti?'],['En del altaren för helgon flyttades undan på 1500-talet.','Det var en förändring. Vilken uppgift visar att något fanns kvar länge?']],
    ['Vad måste en uppgift visa för att gå emot ordet direkt?','Leta efter något i kyrkan som var sig likt långt efter 1527.'],
    'Målningarna från medeltiden fanns kvar i många kyrkor i hundra år eller mer. Därför stämmer inte ordet direkt. Kyrkorna förändrades steg för steg.'),
  V('I en bok står det: ”Reformationen befriade folket.” I en annan står det: ”Reformationen förstörde kyrkan.” Vilket problem har båda meningarna?', 'De värderar och visar bara en sida.',
    [['De nämner inget årtal för händelsen.','Skulle meningarna bli rättvisa om man lade till ett årtal?'],['De handlar om två olika händelser.','Båda handlar om reformationen. Vad gör orden befriade och förstörde?']],
    ['Vad tycker den som har skrivit varje mening?','Byt ut orden befriade och förstörde mot ordet förändrade. Vad blir skillnaden?'],
    'Orden visar vad författarna tycker. Olika människor såg olika på förändringen. En rättvis text berättar vad som ändrades och för vem.'),
  V('Historiker har kungens brev, riksdagens beslut och biskopars böcker från 1500-talet. Vems tankar om reformationen vet historikern minst om?', 'En pigas på landet, för hon lämnade sällan egna texter.',
    [['En biskops, för biskopar skrev bara om sin familj.','Vad handlade biskopars böcker om? Finns de kvar?'],['En kungs, för kungar fick inte skriva brev själva.','Kungens brev finns kvar. Vems texter saknas?']],
    ['Vilka kunde skriva på 1500-talet?','Jämför listan över källor med personerna i svaren. Vem finns inte med?'],
    'De flesta på landet kunde inte skriva. Deras tankar syns bara ibland, till exempel när någon annan skrev om dem. Därför vet vi mer om de mäktigas åsikter.'),
  V('Tabellen visar när den första lutherska Bibeln trycktes på folkets språk i tre länder. Luther var från Tyskland. Vilken slutsats är rimlig?', 'Samma tankar spreds från land till land.',
    [['Sverige kom på idén före de andra länderna.','Vilket land har det tidigaste årtalet?'],['Länderna gjorde likadant av en slump.','Tre grannländer gör samma sak på 16 år. Vad kan förklara det?']],
    ['Vilket land var först?','Jämför årtalen med var Luther bodde. Vad kan ha rest mellan länderna?'],
    'Luthers Bibel i Tyskland kom först. Kort därefter kom Sverige och Danmark. Böcker och studenter reste mellan länderna och tog tankarna med sig.',
    TABELL('Första lutherska Bibeln', ['Land','År'], [['Tyskland','1534'],['Sverige','1541'],['Danmark','1550']])),
  N('Ett kloster har 48 nunnor. Inga nya får börja. Tänk dig att antalet halveras vart tionde år. Hur många nunnor finns kvar efter 30 år?', 6,
    [[24,'Så många är det efter 10 år. Hur många gånger ska antalet halveras?'],[12,'Så många är det efter 20 år. Hur många år är kvar?'],[16,'Du har delat med tre. Vad betyder halveras?'],[18,'Halveras betyder att hälften försvinner varje gång. Vad blir 48, sedan 24?']],
    ['Hur många gånger hinner antalet halveras på 30 år?','Gör en tabell med tre rader: 10 år, 20 år och 30 år.'],
    'Efter 10 år: 24. Efter 20 år: 12. Efter 30 år: 6. Klostret stängs alltså inte på en dag, men till slut är nästan ingen kvar.'),
  V('Före 1540-talet fanns nästan inga böcker på finska. Prästen Mikael Agricola skrev en läsebok och översatte Nya testamentet. Han fick bestämma hur finska ord skulle stavas. Målet var att fler skulle förstå Bibeln. Vilken följd kom dessutom, långt senare?', 'Finskan kunde sedan användas i alla sorters böcker.',
    [['Fler i Finland kunde förstå texter ur Bibeln.','Det var nog det han arbetade för. Vad blev möjligt dessutom?'],['Präster i Finland fick en bok att läsa högt ur.','Det var nog det han arbetade för. Vad blev möjligt dessutom?']],
    ['Vad var hans mål med arbetet?','Stryk de följder som hör till målet. Vad finns kvar?'],
    'Målet var att sprida den kristna tron. Men nu fanns det också regler för hur finska kunde skrivas. Senare användes det till lagar, berättelser och tidningar.'),
  O('Hur kom Luthers tankar till Sverige? Ordna händelserna.', ['Studenten kommer hem och berättar om dem i kyrkan.','En svensk student läser hos Luther i Wittenberg.','Kungen låter de nya tankarna spridas i landet.','Luther skriver om sina tankar i Tyskland.'], 'DBAC',
    ['Var började tankarna?','Följ en person som reser. Vad måste hända före hemresan?'],
    'Luther skriver (D). En svensk student lär sig om tankarna (B) och tar dem med sig hem (A). Kungen ser nytta med dem och låter dem spridas (C). Olaus Petri var en sådan student.', 'Kan studenten berätta om tankarna innan han har hört dem?'),
  V('Karin är gammal och Lars är nio år i samma by år 1550. Karin saknar det gamla. Lars tycker att allt är som vanligt. Vad är den bästa förklaringen?', 'Lars har aldrig upplevt hur det var förut.',
    [['Lars har en annan religion än sin familj.','De går i samma kyrka. Vad skiljer dem åt mest?'],['Lars har fått veta att Karin minns fel.','Säger texten något om det? Hur gammal var Lars när kyrkan ändrades?']],
    ['När är Lars född, och när började förändringen?','Räkna ut Lars födelseår. Vad hade redan ändrats då?'],
    'Lars föddes omkring 1541. Då hölls redan många gudstjänster på svenska. För Lars är det nya vanligt. Därför kan en förändring ta en eller två generationer.'),
  V('Tabellen jämför en kyrka år 1500 och år 1600. Vilken slutsats passar bäst?', 'Mycket ändrades, men en del var sig likt.',
    [['Allt ändrades, för det blev en ny religion.','Läs raderna om dop och söndag. Har de ändrats?'],['Nästan inget ändrades, bara några få ord.','Räkna raderna där något har ändrats. Är det få?']],
    ['Vilka rader är lika båda åren?','Räkna både det som är nytt och det som är kvar. En bra slutsats tar med båda.'],
    'Språket, ledaren och bänkarna är nya. Dopet och söndagen är kvar. Kyrkan var fortfarande kristen. När man jämför ska man leta efter både skillnader och likheter.',
    TABELL('En kyrka förr', ['','År 1500','År 1600'], [['Språk','latin','svenska'],['Ledare','påven','kungen'],['Dop av barn','ja','ja'],['Gudstjänst','på söndagar','på söndagar'],['Bänkar','få','många']]))
];
const DEL_R = {
  titel:'Reformationen',
  forklaring:[
    'I början av 1500-talet var Sverige katolskt. [[Påven|påve]] i Rom ledde kyrkan, och [[gudstjänsten|gudstjänst]] hölls mest på latin. I Tyskland ville munken Martin [[Luther|luther]] förändra kyrkan. Han menade att alla skulle kunna förstå [[Bibeln|bibel]].',
    'Hans tankar spreds med tryckta böcker. Kung Gustav Vasa tog över makten i kyrkan i Sverige. Kyrkan blev [[luthersk]]. Den här stora förändringen kallas [[reformationen|reformation]].',
    'Språket i kyrkan blev svenska. Bibeln kom på svenska. Präster fick gifta sig. [[Klostren|kloster]] förlorade sin mark och stängdes. Kyrkan slutade be till [[helgon]].',
    'Förändringen tog flera årtionden. Människor såg olika på den. En del var glada att förstå orden, andra saknade det gamla. Den katolska kyrkan finns kvar i dag, också i Sverige.'
  ],
  exempel:{ titel:'Exempel: vad betydde förändringen för en socken?', steg:[
    'Jag läser att kungen krävde kyrkklockor från socknarna för att betala lån.',
    'Vem bestämde det? Kungen.',
    'Vem påverkades? De som bodde i socknen och hade betalat klockan.',
    'Hur kan de ha känt? Många blev arga, och i Dalarna blev det uppror.',
    'Slutsats: Reformationen handlade både om tro och om pengar och makt.'
  ] },
  ord:{
    'reformation':'Den stora förändringen på 1500-talet när kyrkan i flera länder blev luthersk.',
    'påve':'Ledaren för den katolska kyrkan. Påven bor i Rom.',
    'luther':'Martin Luther, en munk i Tyskland som ville förändra kyrkan.',
    'luthersk':'Som följer Luthers sätt att vara kristen.',
    'katolsk':'Som hör till den kyrka som leds av påven.',
    'gudstjänst':'När människor samlas för att be, sjunga och lyssna.',
    'predikan':'Prästens tal om en text ur Bibeln.',
    'bibel':'Kristendomens heliga bok. Nya testamentet är en del av den.',
    'kloster':'Ett hus där munkar eller nunnor bor, ber och arbetar.',
    'helgon':'En person som många katoliker ser som ett föredöme och ber till.',
    'latin':'Ett gammalt språk som användes i kyrkan.',
    'översätta':'Att skriva eller säga samma sak på ett annat språk.'
  },
  antal:8,
  spar:{ 1:R1, 2:R2, 3:R3 },
  skriv:{
    uppgift:'Tänk dig en by på 1500-talet där kyrkan har blivit luthersk. Förklara vad som ändrades och vad som fanns kvar. Varför tog det lång tid för människorna att vänja sig? Skriv 4–7 meningar.',
    checklista:['Jag skriver två saker som ändrades.','Jag skriver en sak som fanns kvar.','Jag förklarar varför det tog lång tid.','Jag har skrivit 4–7 meningar.'],
    exempel:'I kyrkan talade prästen nu … Men människorna fortsatte att …',
    modell:{
      1:'Prästen talade svenska i stället för latin. Klostret stängdes. Folk gick ändå till kyrkan på söndagar. Det tog lång tid att vänja sig, för de äldre var vana vid det gamla.',
      2:'Efter reformationen hölls gudstjänsten på svenska. Då förstod fler vad prästen sa. Man skulle inte heller be till helgon längre. Men barnen döptes fortfarande i kyrkan. Det tog lång tid, eftersom många hade lärt sig vanorna av sina föräldrar. En vana försvinner inte för att kungen bestämmer det.',
      3:'När kyrkan blev luthersk byttes latin mot svenska, och predikan blev viktigare. Kungen ledde kyrkan i stället för påven. Samtidigt gick folk till samma kyrka på söndagarna och döpte sina barn som förut. Beslutet togs snabbt, men vanorna ändrades långsamt. De äldre hade bett till helgon hela livet och ville inte sluta. Barnen som föddes senare hade aldrig sett det gamla. Därför blev det nya vanligt först när en ny generation hade vuxit upp.'
    }
  }
};

/* ---------- Samerna och staten ---------- */
const S1 = [
  V('Samer har levt i norr sedan länge. År 1751 drogs en gräns mellan Norge och Sverige genom området. Vad stämmer?', 'Samerna fanns där före gränsen.',
    [['Samerna kom dit när gränsen var klar.','Läs första meningen igen. Vad fanns redan när gränsen drogs?'],['Samerna bodde bara på den svenska sidan.','Gränsen gick genom området. På vilka sidor bodde då människor?']],
    ['Vad kom först: människorna eller gränsen?','Leta efter orden sedan länge. Vad säger de om tiden före 1751?'],
    'Samernas område heter Sápmi. Det ligger i dagens Norge, Sverige, Finland och Ryssland. Samerna levde där innan länderna fick sina gränser. Därför kallas de ett urfolk.'),
  V('Tabellen visar fyra samer i vår tid. Vad visar den?', 'Samer har många olika yrken.',
    [['Alla samer arbetar med renar.','Hur många av de fyra arbetar med renar?'],['Inga samer arbetar längre med renar.','Läs varje rad. Finns det någon renskötare?']],
    ['Vilka yrken står i tabellen?','Räkna raderna med renskötsel och raderna med andra yrken.'],
    'En av de fyra är renskötare. De andra har andra yrken. Renskötseln är viktig för den samiska kulturen, men de flesta samer arbetar med något annat.',
    TABELL('Fyra samer i dag (skrivet för övningen)', ['Namn','Yrke','Bor i'], [['Elle','renskötare','Kiruna'],['Nils','lärare','Umeå'],['Sara','läkare','Stockholm'],['Jon','designer','Jokkmokk']])),
  T('Sedan 1993 finns ett parlament för samer i Sverige, alltså en grupp som är vald för att besluta. Samer väljer vilka som ska sitta där. Vad heter det?', 'sametinget', ['sametinget i kiruna','same tinget','sameting','ett sameting','samiska parlamentet'],
    [['riksdagen','Riksdagen väljs av alla som får rösta i Sverige. Vad heter samernas parlament?'],['sápmi','Sápmi är namnet på området. Vad heter parlamentet?'],['regeringen','Regeringen styr hela landet. Vad heter parlamentet som samer väljer?']],
    ['Vilket gammalt ord för ett möte kan vara en del av namnet?','Namnet är ett enda ord. Det slutar på -tinget.'],
    'Det heter Sametinget. Där arbetar man bland annat med de samiska språken och kulturen. Det finns också sameting i Norge och Finland.', 'Namnet har två delar: folket och ett gammalt ord för möte. Vilka är de?'),
  V('På 1600-talet levde en del samer med renar i fjällen. De kallas fjällsamer. På sommaren flyttade många av dem till fjällen och kusten. På vintern var de i skogen. Varför flyttade de?', 'Renarna hittade mat på olika platser.',
    [['Kungen bestämde var de skulle bo varje månad.','Flytten följde årstiderna. Vad behövde djuren hela året?'],['De letade efter ett nytt land att bo i.','De kom tillbaka varje år. Vad fanns på varje plats just då?']],
    ['Vad behöver en ren på sommaren och på vintern?','Tänk på vad som växer i fjällen på sommaren och vad som finns i skogen på vintern.'],
    'Renarna betar gräs och örter på sommaren och lavar i skogen på vintern. Familjerna flyttade med dem mellan platser som de kände väl. Andra samer levde mest i skogen, med jakt och fiske.'),
  V('På 1600-talet samlades många samer på marknader varje vinter. Kungens män valde att samla in skatt just där. Varför passade marknaden bra för dem?', 'Många var på samma plats samtidigt.',
    [['Ingen annan visste om marknaden.','Många kom dit. Hur hjälpte det den som samlade in skatt?'],['Alla varor på marknaden var gratis.','Människor köpte, sålde och bytte varor. Vad behövde kungens män?']],
    ['Vad är enklast: att möta många på ett ställe eller resa till var och en?','Familjerna bodde långt från varandra. Vad ändrades när det var marknad?'],
    'Familjerna bodde utspridda över ett stort område. På marknaden kunde staten möta många på en gång. Där hölls också gudstjänst och ting, ett möte där man löste konflikter.'),
  O('Några samer på 1600-talet vill att kungen ska ändra ett beslut. Ordna det som händer.', ['Kungen läser brevet och svarar.','Ett nytt beslut gör livet sämre för familjerna.','Ett bud reser till Stockholm med brevet.','Familjerna möts och kommer överens om ett brev.'], 'BDCA',
    ['Varför behöver de skriva till kungen?','Först finns ett problem. Vad gör familjerna innan någon kan resa?'],
    'Beslutet ställer till problem (B). Familjerna enas om ett brev (D). Ett bud reser med det (C). Sist svarar kungen (A). Ett sådant brev kallas supplik.', 'Vad måste finnas innan budet kan resa till Stockholm?'),
  N('År 1977 sa riksdagen att samerna är ett urfolk. År 1993 öppnade Sametinget. Hur många år gick det emellan?', 16,
    [[26,'Kontrollera tiotalen. Hur långt är det från 1977 till 1987?'],[24,'Räkna i två steg. Hur långt är det från 1977 till 1980?'],[14,'Räkna i två steg. Hur långt är det från 1977 till 1980?']],
    ['Vad gör man för att få veta tiden mellan två årtal?','Gå från 1977 till 1980. Fortsätt sedan till 1993.'],
    '1993 − 1977 = 16 år. Båda händelserna hör till vår egen tid. Samernas historia fortsätter alltså i dag.'),
  V('På tinget löste man konflikter. Allt skrevs ner på svenska. Många samer talade samiska och behövde en tolk, en person som översätter. Vad kunde bli ett problem?', 'Något de sa kunde bli fel på svenska.',
    [['Tolken kunde inte höra vad de sa.','En tolk lyssnar och säger det på ett annat språk. Vad kan hända på vägen?'],['Domaren fick veta mer än de hade sagt.','Vad gör en tolk med orden? Kommer alla betydelser med?']],
    ['Hur många språk användes på tinget?','Tänk på ett ord som saknas i det andra språket. Vad gör tolken då?'],
    'När ord byter språk kan något försvinna eller ändras. Därför är historiker försiktiga när de läser vad samer sa på tinget enligt de svenska texterna.'),
  V('År 1619 trycktes de första böckerna på samiska. Det var en ABC-bok och en bok med sånger till gudstjänsten. En präst gjorde dem. Vad ville kyrkan troligen?', 'Sprida den kristna tron bland samer',
    [['Lära svenska barn att tala samiska','Vad skulle sångerna användas till? Vilka förstod samiska?'],['Hjälpa samer att skriva egna lagar','Vad handlade böckerna om? Vem gjorde dem?']],
    ['Var används sånger till gudstjänsten?','Titta på båda böckerna. Vad har de med kyrkan att göra?'],
    'Kyrkan ville att samer skulle bli kristna på det sätt som kyrkan bestämde. Då behövdes böcker på samiska. I dag ges det ut böcker på flera samiska språk, om alla möjliga ämnen.')
];
const S2 = [
  V('År 1674 kom staten med en ny skatt i norr. Samerna i Torne lappmark, ett område i norr, sa att de då skulle flytta till Norge. Skatten blev inte av den gången. Vad är den troligaste orsaken?', 'Staten ville inte förlora dem som betalade skatt.',
    [['Staten hade redan fått in nog med skatt det året.','Står det något om det? Vad skulle hända med skatten om familjerna flyttade?'],['Staten ville att fler skulle flytta till Norge.','Vem skulle få skatten om familjerna bodde i Norge?']],
    ['Vad hade staten blivit av med om familjerna flyttade?','Jämför två fall: lägre skatt från många, eller ingen skatt alls.'],
    'Om familjerna flyttade fick staten ingen skatt av dem. Samerna visste det och använde det. Exemplet visar att de kunde påverka statens beslut.'),
  V('Tabellen visar tre sätt att säga emot staten på 1600-talet. Vilket sätt kostade troligen familjerna mest?', 'Att flytta till Norge',
    [['Att tala på tinget','Vad står det i tabellen? Måste familjen lämna något för att tala?'],['Att skriva till kungen','Det tog tid att vänta. Men vad förlorar familjen på sista raden?']],
    ['Vad behövde familjen ge upp på varje rad?','Läs den sista kolumnen. Var är förlusten störst?'],
    'Den som flyttade lämnade platser som familjen hade använt länge. Ändå var det ett starkt sätt att säga emot, för då förlorade staten människor och skatt.',
    TABELL('Tre sätt att säga emot (förenklat)', ['Sätt','Så gjorde man','Det kostade'], [['Tinget','visade gamla brev','en dag'],['Supplik','skrev till kungen','lång väntan'],['Flytta','lämnade landet','sina platser']])),
  V('Läs brevet. Vad kan man inte få veta av det?', 'Hur familjerna själva förklarade att de inte kom',
    [['Vad prästen trodde om familjerna som stannade hemma','Vad skriver prästen i det sista stycket?'],['Hur många familjer som prästen hade väntat på','Läs första stycket igen. Finns det ett tal där?']],
    ['Vem har skrivit brevet? Vem har inte fått säga något?','Pröva varje svar: Kan du peka på en mening i brevet som berättar det?'],
    'Brevet berättar vad prästen såg och trodde. Ingen från familjerna får förklara. De kan ha haft egna skäl. En källa visar alltså ofta bara den enes syn.',
    TEXT('En präst skriver till sin biskop (skriven för övningen)', 'Marknaden är slut för i år. Jag väntade på tolv familjer från byn vid sjön. Ingen av dem kom. Kungens män blev missnöjda, för de fick ingen skatt därifrån.', 'De andra familjerna sålde skinn och torkad fisk. De köpte mjöl och tyg. Jag höll gudstjänst två gånger. Tolken arbetade hela dagen och var trött på kvällen.', 'Jag frågade en man varför grannarna stannade hemma. Han tittade bort och sa att vädret kunde vara skälet. Men vädret har varit bra. Jag tror att de inte vill betala. Kanske vill de inte heller höra mig predika. Säkert vet jag inte.')),
  V('Staten öppnade en silvergruva i Nasafjäll år 1635. Staten tvingade samer att frakta malm, sten med silver i, med sina renar. Vad blev en följd för familjerna?', 'De fick mindre tid och kraft till sitt eget arbete.',
    [['De fick större hjordar när renarna arbetade i gruvan.','Vad händer med djur som drar tunga lass? Blir de fler av det?'],['De fick bestämma vad silvret skulle användas till.','Vem ägde gruvan? Vem fick silvret?']],
    ['Vad behövde familjerna renarna till själva?','Tänk på tiden, renarna och krafterna. Vad gick åt till frakten?'],
    'Renarna behövdes för familjens eget liv. När staten krävde dem till gruvan fattades de hemma. Många höll sig undan eller flyttade till Norge.'),
  N('En familj flyttar med sina renar från skogen till kusten. Det är 240 km. De flyttar 15 km om dagen. Senare går de samma väg tillbaka. Hur många dagar flyttar de sammanlagt?', 32,
    [[16,'Så lång tid tar vägen dit. Vad gör familjen senare?'],[8,'Du har delat en gång för mycket. Blir det fler eller färre dagar när de går tillbaka också?'],[480,'Så många kilometer är det fram och tillbaka. Hur långt kommer de på en dag?']],
    ['Hur många dagar tar vägen dit?','Räkna ut hela sträckan fram och tillbaka. Dela den med sträckan per dag.'],
    'Fram och tillbaka är det 2 · 240 = 480 km. 480 / 15 = 32 dagar. Siffrorna är skrivna för övningen, men så långa flyttar fanns.'),
  O('Två samiska familjer på 1600-talet är oense om vem som får fiska i en sjö. Ordna det som händer på tinget.', ['Båda familjerna får berätta hur de har använt sjön.','Tinget bestämmer vem som får fiska där.','Familjerna tar upp konflikten på tinget.','En skrivare för in beslutet i en bok.'], 'CABD',
    ['Vad måste hända innan någon kan bestämma?','Beslutet kommer efter berättelserna. Kan det skrivas ner innan det finns?'],
    'Familjerna tar upp saken (C) och får berätta (A). Tinget bestämmer (B), och beslutet skrivs ner (D). På många ting i norr var samer med och dömde. Man följde ofta samernas egna regler.', 'Kan tinget bestämma innan familjerna har fått berätta?'),
  V('På 1600-talet ville kyrkan att samiska barn skulle gå i skola långt hemifrån. En del föräldrar gömde sina barn. Vad är den troligaste förklaringen?', 'De ville själva få uppfostra barnen hemma.',
    [['De visste inte om att det fanns någon skola.','Kan man gömma barn för något som man inte vet om?'],['De tyckte att skolan borde ta emot fler barn.','Stödde de skolan när de gömde barnen?']],
    ['Vad ändrades i familjen när ett barn skickades bort?','Tänk på vad föräldrarna kunde lära sina barn. Vem bestämde i skolan?'],
    'Barnen lärde sig arbete, språk och berättelser hemma. I skolan bestämde kyrkan. En samisk ledare bad till och med kungen om att barnen skulle få slippa skolan.'),
  V('Många samer lär sig i dag ett samiskt språk som vuxna, fast deras äldre släktingar talade det. Vilken förklaring ur historien passar bäst?', 'Staten lät länge skolan pressa undan samiskan.',
    [['Samiskan är så ny att få har hunnit lära sig den.','De äldre släktingarna talade språket. Är det då nytt?'],['Samiskan får bara talas av den som är vuxen.','I dag finns det lagar som skyddar samiskan. Vad hände i skolan förr?']],
    ['Vad kan göra att ett språk inte går vidare från förälder till barn?','Tänk på vilket språk som användes i skolan. Vem bestämde det?'],
    'Under 1900-talet fick många samiska barn inte tala samiska i skolan. Då lärde sig färre språket. I dag har samiskan stöd i lag, och många arbetar för att fler ska tala den.'),
  V('Fjällsamer, samer som levde med renar i fjällen, reste på 1600-talet mellan den norska kusten och marknader i Sverige. Titta på tabellen. Varför var de viktiga för handeln?', 'De förde varor mellan två områden.',
    [['De gjorde alla varor själva.','Finns fisken och mjölet på samma plats? Vad hände däremellan?'],['De bestämde alla priser åt kungen.','Säger tabellen något om priser? Titta på platserna.']],
    ['Var finns varje vara, och var vill någon ha den?','Följ torkad fisk från första kolumnen till den sista. Vem reste den vägen?'],
    'Fisk fanns vid kusten och mjöl i öster. Fjällsamerna reste ändå mellan områdena och kunde ta med sig varor. De arbetade alltså både med handel och med renar.',
    TABELL('Varor på väg (skrivet för övningen)', ['Vara','Kom från','Såldes i'], [['Torkad fisk','norska kusten','Sverige'],['Mjöl','Sverige','Norge'],['Skinn','fjäll och skog','båda']]))
];
const S3 = [
  V('Gamla böcker från tinget är skrivna på svenska av statens skrivare. Där finns ord som samer sa, men översatta. Hur bör en historiker använda böckerna?', 'Läsa dem kritiskt och jämföra med andra källor',
    [['Lita på dem helt, för de skrevs samma dag','Att texten är gammal är bra. Vem valde orden, och på vilket språk?'],['Låta bli dem helt, för de skrevs av staten','Finns samers ord med någonstans i böckerna? Vad förlorar man då?']],
    ['Vad är bra med böckerna? Vad är osäkert?','En källa kan vara viktig fast den har brister. Vad gör man åt bristerna?'],
    'Böckerna är viktiga, för de berättar om samers liv och ord. Men en skrivare valde vad som kom med. Därför jämför man med till exempel samiska berättelser och fynd i marken.'),
  V('En gammal lärobok har rubriken ”Sverige får nytt land i norr på 1600-talet”. Vad är den viktigaste upplysningen som fattas?', 'Att samer redan levde på och använde marken',
    [['Att vägen dit från Stockholm var mycket lång','Det är sant. Men vad blir fel med ordet nytt?'],['Att kungen hoppades på silver och mer skatt','Det förklarar statens vilja. Men för vem var landet nytt?']],
    ['För vem var landet nytt?','Byt plats: Hur skulle rubriken låta för någon vars familj redan bodde där?'],
    'Landet var bara nytt för staten. Rubriken visar händelsen från ett enda håll. Samerna, som levde där, syns inte alls. En bättre rubrik nämner båda.'),
  V('Läs texten. Varför behövde kommissionen både gamla papper och människors berättelser?', 'De visar olika sidor av det som har hänt.',
    [['Berättelserna är alltid sannare än papper.','Kan en berättelse också ha luckor? Vad finns i papperen?'],['Papperen visar redan allt som har hänt.','Vem skrev de flesta papperen? Vad kan fattas i dem?']],
    ['Vem har gjort papperen, och vem berättar?','Skriv två listor: det som staten skrev ner och det som människor minns. Vad skiljer dem åt?'],
    'Papperen visar vad staten bestämde. Berättelserna visar hur besluten kändes och vad de ledde till i familjer. Tillsammans ger de en bättre bild.',
    TEXT('En kommission om samernas historia', 'Sametinget ville att statens behandling av samerna skulle undersökas. År 2021 bestämde regeringen att en grupp skulle göra det. Gruppen kallades en sanningskommission.', 'Kommissionen läste gamla papper. Många av dem var skrivna av staten och kyrkan. Där står det vilka beslut som togs. Kommissionen lyssnade också på människor. Den fick in ungefär 300 berättelser. En del av dem finns i en egen bok.', 'I september 2026 var arbetet klart. Rapporten lämnades till regeringen, Sametinget och ett förbund för unga samer. Nu kan alla läsa vad kommissionen kom fram till. En rapport ändrar inte det som har hänt. Men den kan påverka vad som händer sedan.')),
  V('På 1600-talet tog staten och kyrkan trummor som samer använde i sin religion. En del hamnade på museer. Flera museer har på senare tid lämnat tillbaka samiska föremål. Vilket skäl för att lämna tillbaka dem bygger på det som hände förr?', 'De togs från människor som ville behålla dem.',
    [['De kan ses av fler besökare på en ny plats.','Handlar skälet om förr eller om besökare i dag?'],['De tar stor plats i museernas förråd.','Handlar skälet om förr eller om museets hus?']],
    ['Hur kom föremålen till museerna från början?','Leta efter skälet som handlar om hur föremålen kom bort från sina ägare.'],
    'Trummorna var viktiga i samernas religion. Staten och kyrkan tog dem fast ägarna ville behålla dem. Därför menar många att föremålen hör hemma hos samerna.'),
  O('Så påverkade en gruva människor i norr på 1600-talet. Ordna från orsak till följd.', ['Staten öppnar en gruva i fjället.','En del familjer flyttar till Norge.','Samer tvingas att frakta malmen med sina renar.','Staten får veta att det finns silver i Nasafjäll.'], 'DACB',
    ['Varför öppnar man en gruva just där?','När gruvan är i gång måste malmen fraktas. Vem fick göra det, och vad ledde det till?'],
    'Silvret upptäcks (D) och gruvan öppnas (A). Malmen måste fraktas, och staten tvingar samer att göra det (C). En del familjer flyttar för att slippa tvånget (B).', 'Varför skulle någon behöva frakta malm innan gruvan är öppen?'),
  V('En nybyggare, en person som ska bygga en ny gård, kommer till en sjö i juli. Där finns inga människor. Läs tabellen. Vilken slutsats vore fel att dra?', 'Ingen använder den här sjön.',
    [['Någon kan komma hit senare.','Titta på raden för hösten. Stämmer slutsatsen eller inte?'],['Familjen är på en annan plats nu.','Titta på raden för sommaren. Stämmer slutsatsen eller inte?']],
    ['Var är familjen i juli enligt tabellen?','Du söker det som är fel. Pröva varje slutsats mot alla tre raderna.'],
    'Familjen är i fjällen på sommaren men fiskar i sjön på hösten. En plats kan vara viktig fast den är tom just nu. Sådana missförstånd ledde till konflikter om mark.',
    TABELL('En familjs år (skrivet för övningen)', ['Årstid','Plats','Arbete'], [['Vinter','skogen','renar, jakt'],['Sommar','fjällen','renar'],['Höst','sjön','fiske']])),
  N('Sametinget har 31 ledamöter, alltså personer som samer har valt. Alla är på plats och röstar ja eller nej om ett förslag. Nej får 5 röster fler än ja. Hur många röstar ja?', 13,
    [[18,'Så många röstar nej. Hur många är kvar av de 31?'],[26,'Det är rösterna när du har tagit bort de 5. Vilka två grupper ska dela på dem?'],[15.5,'En röst kan inte delas. Vad ska du göra med de 5 rösterna först?']],
    ['Hur många röster skulle vara kvar om nej inte hade fått fler?','Ta först bort de 5 röster som nej har mer än ja. Dela sedan resten i två lika stora delar.'],
    '31 − 5 = 26. 26 / 2 = 13. 13 röstar ja och 18 röstar nej. Siffrorna i omröstningen är skrivna för övningen.'),
  V('Tre saker hände på 1600-talet. Samer skrev till kungen. Samer visade kungens gamla brev på tinget. Samer flyttade till Norge. Vilken slutsats passar bäst?', 'Samer försökte påverka på flera olika sätt.',
    [['Samer lät staten bestämma utan att säga emot.','Vad gör människorna i varje exempel? Är det att bara hålla med?'],['Samer fick alltid staten att ändra sina beslut.','Exemplen visar vad samer gjorde. Säger de hur det gick varje gång?']],
    ['Vem är det som handlar i alla tre exemplen?','Hitta det som är lika i exemplen. Lägg inte till något som inte står där.'],
    'I alla tre exemplen handlar samer för att skydda sitt liv och sin mark. Ibland ändrade staten sig, ibland inte. Slutsatsen får inte säga mer än exemplen visar.'),
  V('Sametinget har två uppgifter. Det är valt av samer för att tala för dem. Det är också en myndighet, som ska utföra det som staten har bestämt. Vilket problem kan det ge?', 'Väljarna och staten kan vilja olika saker.',
    [['Ingen vet vem som har valt ledamöterna.','Läs igen: Vem väljer? Vem bestämmer vad en myndighet ska göra?'],['Samer får inte rösta i val till riksdagen.','Samer kan rösta i båda valen. Vad är det för problem med två uppgifter?']],
    ['Vem ska Sametinget lyssna på enligt varje uppgift?','Tänk dig att staten säger ja till en ny gruva och att många väljare säger nej. Vad ska Sametinget göra?'],
    'Sametinget ska både tala för samer och följa statens beslut. Om de vill olika saker blir det en konflikt. Frågan om vem som får bestämma finns alltså kvar i dag.')
];
const DEL_S = {
  titel:'Samerna och staten',
  forklaring:[
    'Samerna är ett [[urfolk]]. De har levt i norr sedan länge, innan dagens gränser fanns. Området heter [[Sápmi|sápmi]] och ligger i fyra länder. På 1600-talet levde många samer av jakt, fiske, handel och [[renskötsel]].',
    'Den svenska [[staten|stat]] ville styra mer i norr. Den ville ha skatt, silver och fler gårdar. Staten lät [[nybyggare]] flytta dit utan att fråga samerna. Kyrkan och staten förbjöd samernas egen religion. Det var ett övergrepp, alltså något som de inte hade rätt att göra mot andra människor.',
    'Samer försökte påverka på många sätt. De talade på [[tinget|ting]] och skrev till kungen. En del flyttade. De flesta texter från tiden är skrivna av präster och kungens män. Fråga därför vem som skrev, och vem som inte fick skriva.',
    'Samernas historia fortsätter i dag. Det finns flera samiska språk, och samer har många olika yrken. Sedan 1993 finns [[Sametinget|sametinget]], som samer själva väljer.'
  ],
  exempel:{ titel:'Exempel: vem har skrivit, och varför?', steg:[
    'Jag hittar en text från 1600-talet om hur samer lever.',
    'Vem har skrivit? En svensk präst.',
    'Varför? Prästens ledare ville veta mer om människorna i norr.',
    'Vad kan fattas? Vad samerna själva tyckte, och ofta vad kvinnorna gjorde.',
    'Slutsats: Texten är användbar, men jag behöver fler källor.'
  ] },
  ord:{
    'urfolk':'Ett folk som levde i ett område innan dagens länder och gränser fanns.',
    'sápmi':'Samernas område i Norge, Sverige, Finland och Ryssland.',
    'renskötsel':'Att arbeta med renar, till exempel vakta dem och flytta dem till bete.',
    'stat':'De som styr ett land och allt som behövs för det, till exempel lagar och skatt.',
    'nybyggare':'En person som flyttar till en plats för att bygga en ny gård.',
    'ting':'Ett möte där man löste konflikter och dömde.',
    'supplik':'Ett brev till kungen där man ber om något.',
    'tolk':'En person som översätter när människor talar olika språk.',
    'lappmark':'Ett gammalt namn som staten använde på områden i norr där samer levde.',
    'malm':'Sten som innehåller metall, till exempel silver.',
    'sametinget':'Samernas folkvalda parlament i Sverige. Det är också en myndighet.',
    'myndighet':'En arbetsplats som utför det som staten har bestämt.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    uppgift:'Vad ville staten i norr på 1600-talet, och hur försökte samer påverka? Berätta också om något från samernas liv i dag. Skriv 4–7 meningar.',
    checklista:['Jag skriver vad staten ville.','Jag skriver hur samer försökte påverka.','Jag skriver något om samer i dag.','Jag har skrivit 4–7 meningar.'],
    exempel:'Staten ville ha … Många samer svarade med att …',
    modell:{
      1:'Staten ville ha skatt och silver från norr. Många samer tyckte inte om det. En del skrev brev till kungen. Andra flyttade till Norge. I dag finns Sametinget, som samer väljer.',
      2:'På 1600-talet ville staten styra mer i norr. Den ville ha skatt och silver. Samer försökte påverka på flera sätt. De talade på tinget och skrev till kungen. Ibland sa de att de skulle flytta till Norge, och då kunde staten ändra sig. I dag har samer ett eget parlament som heter Sametinget.',
      3:'Staten ville ha mer makt i norr, eftersom området kunde ge skatt och silver. Därför fick nybyggare flytta dit, men ingen frågade samerna. Samer använde både tinget och brev till kungen för att försvara sin rätt. När de sa att de skulle flytta till Norge kunde staten bli tvungen att lyssna. Det mesta vi vet är skrivet av präster och kungens män, så samernas egna ord är ofta borta. I dag kan samer påverka genom Sametinget. Men frågan om vem som får bestämma över marken finns kvar.'
    }
  }
};

omrade({ arskurs:'5', amne:'historia', omrade:'maktforhallanden-och-levnadsvillkor-i-norden-cirka-1500-1800', namn:'Maktförhållanden och levnadsvillkor i Norden, cirka 1500–1800',
  vadKanDu:[
    { del:'historia-ak5-gustav-vasa', spar:1, uppgift:G1[0] },
    { del:'historia-ak5-reformationen', spar:1, uppgift:R1[4] },
    { del:'historia-ak5-samerna-och-staten', spar:1, uppgift:S1[4] },
    { del:'historia-ak5-gustav-vasa', spar:2, uppgift:G2[2] },
    { del:'historia-ak5-reformationen', spar:2, uppgift:R2[4] },
    { del:'historia-ak5-samerna-och-staten', spar:2, uppgift:S2[0] },
    { del:'historia-ak5-gustav-vasa', spar:3, uppgift:G3[2] },
    { del:'historia-ak5-samerna-och-staten', spar:3, uppgift:S3[1] }
  ],
  delar:{ 'historia-ak5-gustav-vasa':DEL_G, 'historia-ak5-reformationen':DEL_R, 'historia-ak5-samerna-och-staten':DEL_S }
});

})();
/* === SLUT: maktforhallanden-och-levnadsvillkor-i-norden-cirka-1500-1800 === */
