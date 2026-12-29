/* ==========================================================
   ELEVGUIDEN – SVENSKA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: lasa-och-skriva === */
/* === OMRÅDE: lasa-och-skriva === */
/* Alla lästexter är egna. Skolor och personer i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Utredande text (svenska-ak8-utredande-text) ---------- */
const PLATS = FIG.lastext('Borde eleverna ha fasta platser i klassrummet?', [
  '(1) I vissa klasser på Björkskolan väljer eleverna själva var de ska sitta. I andra klasser bestämmer läraren. Vilket fungerar bäst? I den här texten undersöker jag frågan från tre håll.',
  '(2) Det som talar för fasta platser är att lektionen kommer igång snabbare. Enligt läraren Karin Holm tar det ibland fem minuter innan alla har hittat en stol.',
  '(3) Å andra sidan vill många elever välja själva. Omar i 8A säger att det går bättre att arbeta bredvid någon som man vågar fråga.',
  '(4) Dessutom spelar uppgiften roll. Ett prov kräver lugn och ro, men i ett grupparbete behöver man kunna flytta runt.',
  '(5) Sammanfattningsvis finns det skäl både för och emot. Min slutsats är att fasta platser passar bäst vid genomgångar och prov, men att eleverna borde få välja vid grupparbeten.']);
const KORT = FIG.lastext('Källkort: Borde skolan ha en trädgård?', [
  'Kort 1, läraren i biologi: När eleverna odlar själva får de se hur ett frö blir en planta.',
  'Kort 2, vaktmästaren: Någon måste vattna på sommarlovet, när skolan är stängd.',
  'Kort 3, en elev i åk 8: En trädgård blir en lugn plats att sitta på under rasten.',
  'Kort 4, rektorn: Vi har bara en gräsyta, och den används till fotboll varje rast.']);
const BOLL = FIG.lastext('Borde skolan låna ut bollar på rasten?', [
  'Det som talar för är att fler skulle få något att göra. I dag har bara några få elever med sig en egen boll.',
  'Å andra sidan har skolan försökt förut. Då kom hälften av bollarna aldrig tillbaka, eftersom ingen visste vem som hade lånat dem.']);

const U1 = [
  V('Vad vill den som skriver en utredande text?', 'Undersöka en fråga från flera håll',
    [['Övertyga läsaren om sin åsikt','Det gör en annan sorts text. Vad gör man när man utreder något?'],['Berätta en historia som väcker känslor','Så arbetar den som skriver en novell. Vad gör man när man utreder något?']],
    ['Vad betyder ordet utreda?','Tänk på en utredare som inte vet svaret när arbetet börjar.'],
    'Att utreda är att undersöka noga. Den som skriver tittar på frågan från flera håll innan slutsatsen kommer.'),
  V('Vilken rubrik passar bäst till en utredande text?', 'Varför cyklar fler elever till skolan?',
    [['Därför måste alla börja cykla!','Har skribenten redan bestämt sig? Vilken rubrik visar att något ska undersökas?'],['Min allra bästa cykeltur till skolan i våras','Det låter som en berättelse. Vilken rubrik visar att något ska undersökas?']],
    ['Vilken rubrik visar att skribenten vill ta reda på något?','Pröva varje rubrik: vet skribenten redan svaret?'],
    'Rubriken är en fråga som går att undersöka från flera håll. De andra passar till en argumenterande text och en berättelse.'),
  () => numQ({ instr:'Skriv styckets nummer.', prompt:'I vilket stycke står slutsatsen?', answer:5, figure:PLATS,
    wrongs:[[1,'Det stycket presenterar frågan. Var får läsaren veta vad skribenten har kommit fram till?'],[2,'Det stycket tar upp skäl för. Var får läsaren veta vad skribenten har kommit fram till?'],[3,'Det stycket visar en annan sida. Var får läsaren veta vad skribenten har kommit fram till?'],[4,'Det stycket tar upp ännu ett perspektiv. Var får läsaren veta vad skribenten har kommit fram till?']],
    hints:['Vad är en slutsats, och när i texten kan den komma?','Leta efter signalord som visar att texten ska knytas ihop.'],
    solution:'Stycke 5 börjar med ”Sammanfattningsvis” och säger vad skribenten har kommit fram till. Det är slutsatsen.' }),
  V('Vad händer i stycke 3?', 'Frågan visas från ett annat håll.',
    [['Skribenten säger sin slutsats.','Får läsaren veta vad skribenten kom fram till här? Vems tankar handlar stycket om?'],['Frågan ställs för första gången.','Var står frågan i texten? Vems tankar handlar stycke 3 om?']],
    ['Vad betyder signalorden som stycket börjar med?','Jämför med stycke 2. Säger de båda styckena samma sak?'],
    '”Å andra sidan” visar att texten byter håll. Stycke 2 talar för fasta platser, och stycke 3 talar emot.', { figure:PLATS }),
  V('Vilket uttryck passar bäst i luckan? ”Mobilen kan störa koncentrationen. ___ kan den vara ett bra hjälpmedel i skolarbetet.”', 'Å andra sidan',
    [['Till exempel','Är den andra meningen ett exempel på hur mobilen stör? Hur hänger meningarna ihop?'],['Av den anledningen','Är den andra meningen en följd av att mobilen stör? Hur hänger meningarna ihop?']],
    ['Säger meningarna samma sak, eller går de åt olika håll?','Den ena meningen är negativ. Hur är den andra?'],
    'Den första meningen tar upp en nackdel och den andra en fördel. ”Å andra sidan” visar att texten byter håll.', { instr:'Välj rätt signalord.' }),
  V('Vilket ord passar i luckan? ”Många cyklar till skolan ___ bussen är full på morgonen.”', 'eftersom',
    [['däremot','Det ordet visar en motsats. Vad berättar slutet av meningen?'],['slutligen','Det ordet visar att något kommer sist. Vad berättar slutet av meningen?']],
    ['Vilken fråga svarar slutet av meningen på?','Den fulla bussen förklarar varför många cyklar. Vilket ord visar en orsak?'],
    'Den fulla bussen är orsaken till att många cyklar. ”Eftersom” visar en orsak.', { instr:'Välj rätt sambandsord.' }),
  V('Vilken mening passar bäst i en utredande text?', 'Det finns flera skäl till att elever stannar inne på rasten.',
    [['Det är helt galet att någon vill stanna inne på rasten!','Vad visar utropstecknet och ordet ”galet”? Hur låter en text som undersöker?'],['Det var en gång en elev som aldrig ville gå ut på rasten.','Vilken sorts text brukar börja så? Hur låter en text som undersöker?']],
    ['Hur låter en text som undersöker något i lugn och ro?','Leta efter en mening utan starka känslor och utan berättelse.'],
    'Meningen är saklig och öppnar för en undersökning: vilka skäl finns det? De andra är en känsloladdad åsikt och en berättelse.'),
  V('Vem säger något som talar emot en trädgård?', 'Vaktmästaren',
    [['Läraren i biologi','Läs kort 1. Är det en fördel eller ett problem som läraren berättar om?'],['Eleven i åk 8','Läs kort 3. Är det en fördel eller ett problem som eleven berättar om?']],
    ['Vad är skillnaden mellan en fördel och ett problem?','Gå igenom korten ett i taget. Blir det bättre eller krångligare med en trädgård enligt personen?'],
    'Vaktmästaren tar upp ett problem: någon måste vattna när skolan är stängd. Läraren och eleven tar upp fördelar.', { figure:KORT }),
  V('Vad ska finnas i avslutningen av en utredande text?', 'En slutsats som bygger på texten',
    [['Ett skäl som inte har nämnts förut','Var i texten ska skälen stå? Vad vill läsaren veta på slutet?'],['En fråga som inte har fått svar','Var i texten ska frågan stå? Vad vill läsaren veta på slutet?']],
    ['Vad undrar läsaren när alla skäl har kommit fram?','Avslutningen hänger ihop med frågan i inledningen. Hur?'],
    'I avslutningen svarar du på frågan från inledningen. Svaret ska bygga på det som texten har visat.')
];

const U2 = [
  V('Vilket uttryck passar bäst i luckan? ”Cykelstället ligger långt från entrén. ___ många ställer cykeln vid dörren i stället.”', 'Det leder till att',
    [['Å ena sidan','Det visar en av två sidor. Hur hänger de två meningarna ihop?'],['Det beror på att','Vad kommer först här: orsaken eller det som händer sedan?']],
    ['Vilken av meningarna är orsaken, och vilken är följden?','Pröva att läsa meningarna högt med varje uttryck.'],
    'Att cykelstället ligger långt bort är orsaken. Att cyklarna hamnar vid dörren är följden. ”Det leder till att” visar en följd.', { instr:'Välj rätt signalord.' }),
  V('En text undersöker varför fler elever cyklar till skolan. Vilken mening beskriver en konsekvens?', 'Färre bilar kör fram till skolan på morgonen.',
    [['Många vill slippa trängseln på bussen.','Är det ett skäl att cykla eller något som händer sedan? Vad är resultatet?'],['Många tycker att cykeln är snabbare än bussen.','Är det ett skäl att cykla eller något som händer sedan? Vad är resultatet?']],
    ['En konsekvens är en följd. Vad händer när fler cyklar?','Pröva att börja med ”Det leder till att …”. Vilken mening passar efter det?'],
    'När fler cyklar blir det färre bilar vid skolan. De andra meningarna är orsaker: de förklarar varför någon väljer cykeln.'),
  V('Vilken inledning passar till en utredande text?', 'Skolans bibliotek ska byggas om. Behövs det ett tyst rum? Det undersöker jag här.',
    [['Skolans bibliotek måste få ett tyst rum. I den här texten får du tre skäl till det.','Har skribenten bestämt sig innan texten börjar? Vad gör en utredande text först?'],['Skolans bibliotek har höga hyllor. Dessutom har det stora fönster mot skolgården.','Vilken fråga ska texten undersöka? Får läsaren veta det?']],
    ['Vad behöver läsaren få veta i inledningen?','Leta efter en fråga som ännu inte har fått något svar.'],
    'Inledningen säger varför ämnet är aktuellt och vilken fråga texten ska undersöka. Svaret kommer först på slutet.'),
  V('Du sorterar källkorten efter perspektiv. Vilket perspektiv hör kort 1 till?', 'Lärande',
    [['Skötsel','Det handlar om vem som tar hand om trädgården. Vad är det eleverna får göra på kort 1?'],['Trivsel','Det handlar om hur platsen känns att vara på. Vad är det eleverna får se på kort 1?'],['Utrymme','Det handlar om vad som får plats. Vad är det eleverna får se på kort 1?']],
    ['Vad är viktigt för den som talar på kortet?','Sammanfatta kortet med ett enda ord. Vilket perspektiv liknar det mest?'],
    'Läraren berättar vad eleverna kan förstå när de odlar själva. Det är ett perspektiv som handlar om lärande.', { figure:KORT, instr:'Välj rätt perspektiv.' }),
  V('Varför skriver skribenten ”Enligt läraren Karin Holm” i stycke 2?', 'Läsaren ska se vem uppgiften kommer från.',
    [['Läsaren ska förstå att uppgiften är helt säker.','Kan en person ha fel eller ha sett bara en del? Vad visar då ordet ”enligt”?'],['Läsaren ska veta vem som har skrivit hela texten.','Är det Karin Holm som säger ”jag” i texten? Vad visar ordet ”enligt”?']],
    ['Vad skulle läsaren undra om namnet inte stod där?','Tänk på vad läsaren behöver för att kunna bedöma en uppgift.'],
    'En hänvisning visar varifrån uppgiften kommer. Då kan läsaren själv bedöma hur mycket den är värd.', { figure:PLATS }),
  V('I vilken ordning ska delarna stå i en utredande text?', 'C – D – A – B',
    [['C – B – D – A','Vad är B för sorts del? Kan den komma före skälen?'],['D – A – C – B','Vad behöver läsaren veta innan skälen kommer?']],
    ['Vilken del ställer frågan?','Titta på signalorden i början av varje del. Vilken del knyter ihop texten?'],
    'Först frågan (C), sedan det som talar för (D), därefter en annan sida (A) och sist slutsatsen (B).',
    { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Å andra sidan vill en del elever ha tyst när de äter.', 'B: Sammanfattningsvis borde musiken spelas några dagar i veckan, så att båda önskemålen får plats.', 'C: Borde det spelas musik i matsalen? Det ska jag undersöka här.', 'D: Det som talar för är att många tycker att musik gör det trivsamt.']) }),
  V('Avslutningen saknas. Vilken slutsats bygger på det som texten har visat?', 'Skolan kan låna ut bollar om lånen skrivs upp.',
    [['Skolan borde bygga en ny fotbollsplan.','Handlar texten om planer? Vilket problem tar det andra stycket upp?'],['Skolan ska inte låna ut något, för ingen vill ha bollar.','Stämmer det med det första stycket? Vad vill fler ha på rasten?']],
    ['Vad talar för, och vad talar emot? Finns det en slutsats som tar hänsyn till båda?','Varför försvann bollarna förra gången? Vad skulle ha hjälpt?'],
    'Slutsatsen tar vara på fördelen (fler får något att göra) och löser problemet (ingen visste vem som hade lånat).', { figure:BOLL }),
  V('En elev skriver: ”Alla vet att grupparbete är värdelöst.” Vilken mening passar bättre i en utredande text?', 'Några i klassen säger att de lär sig mindre i grupp.',
    [['Grupparbete är tyvärr ganska värdelöst för de flesta.','Vad säger ordet ”värdelöst” om tonen? Vem är det som tycker så?'],['Precis alla elever lär sig mindre när de arbetar i grupp.','Kan skribenten veta det om precis alla? Vad behöver ändras?']],
    ['Vilka ord i elevens mening är överdrivna?','En saklig mening påstår inte mer än man vet. Den visar också vems erfarenhet det är.'],
    'Meningen är saklig: den överdriver inte, och läsaren ser vilka det gäller. ”Alla vet” och ”värdelöst” är överdrifter.'),
  V('Varför tar en utredande text upp flera perspektiv?', 'Läsaren får en rättvis bild av frågan.',
    [['Läsaren slipper få en slutsats.','Saknar en utredande text slutsats? Vad händer om bara en sida får vara med?'],['Läsaren ska förstå att en sida har fel.','Vilken sorts text vill få läsaren att välja sida? Vad händer om bara en sida får vara med?']],
    ['Vad missar läsaren om bara en sida får vara med?','Tänk dig ett bråk där du bara får höra den enas berättelse.'],
    'Med flera perspektiv ser läsaren hela frågan. Då blir slutsatsen också mer pålitlig.')
];

const U3 = [
  V('En text börjar: ”Det finns skäl både för och emot skoluniform. Vilka väger tyngst?” Hur fortsätter texten troligen?', 'Den prövar skälen och drar sedan en slutsats.',
    [['Den samlar skäl som stöder en och samma åsikt.','Vad lovar den andra meningen att texten ska göra? Räcker det med skäl från en sida?'],['Den räknar upp skälen men tar aldrig ställning.','Vad behöver finnas i avslutningen av en utredande text?']],
    ['Är det början på en utredande eller en argumenterande text?','Vad betyder det att väga skäl? Vad kommer man fram till då?'],
    'Inledningen visar att texten är utredande. Den väger skälen mot varandra och avslutas med en slutsats.'),
  V('Vilken frågeställning passar bäst till en utredande text?', 'Hur skulle längre raster påverka skoldagen?',
    [['Varför är korta raster så dåliga för alla elever?','Vad har skribenten redan bestämt i frågan? Går det att undersöka den öppet?'],['Hur många minuter är lunchrasten på vår skola?','Hur lång tid tar det att svara på den? Finns det flera perspektiv?']],
    ['En bra fråga är öppen. Vad betyder det?','Pröva: finns det flera möjliga svar, och har skribenten låtit bli att bestämma sig?'],
    'Frågan är öppen och har flera sidor. ”Varför är … så dåliga” har redan ett svar inbyggt, och antalet minuter är bara en uppgift.'),
  V('En elev avslutar texten så här: ”Min slutsats är att skolan borde köpa bekvämare stolar.” Vad är problemet?', 'Slutsatsen bygger inte på det som texten tar upp.',
    [['Slutsatsen får inte börja med orden ”Min slutsats”.','Hur börjar slutsatsen i texten? Vad har styckena 2–4 handlat om?'],['Slutsatsen måste svara antingen ja eller nej på frågan.','Är slutsatsen i texten ett rent ja eller nej? Vad har styckena 2–4 handlat om?']],
    ['Vilka tre perspektiv tar texten upp?','Jämför elevens slutsats med frågan i rubriken.'],
    'Texten handlar om vem som väljer plats, inte om stolarna. En slutsats ska svara på frågan och bygga på styckena före.', { figure:PLATS }),
  V('Hur väger slutsatsen i stycke 5 perspektiven mot varandra?', 'Den låter situationen avgöra vad som är bäst.',
    [['Den följer läraren och bortser från vad eleverna vill.','Vad får eleverna göra vid grupparbeten? Är det bara lärarens perspektiv som räknas?'],['Den räknar skälen och väljer den sida som har flest.','Står det något om antalet skäl? Vad skiljer prov från grupparbeten?']],
    ['Vad säger slutsatsen om prov? Vad säger den om grupparbeten?','Vilket av styckena 2–4 har fått störst betydelse för slutsatsen?'],
    'Slutsatsen använder perspektivet i stycke 4: uppgiften avgör. På så sätt får både lärarens och elevernas skäl plats.', { figure:PLATS }),
  V('Du undersöker om skolan kan ha en trädgård och behöver veta hur ofta växter ska vattnas. Vilken källa väger tyngst?', 'Råd från en utbildad trädgårdsmästare',
    [['En annons för ett bevattningssystem','Vad vill den som står bakom en annons? Hur påverkar det uppgifterna?'],['Ett inlägg från en okänd person i en chatt','Vet du vem som har skrivit och vad personen kan?']],
    ['Vem har kunskap om ämnet?','Fundera på vem som står bakom källan och vad den personen vill.'],
    'En trädgårdsmästare har kunskap om växter och har inget att sälja här. Annonsen vill sälja, och i chatten vet du inte vem som skriver.'),
  V('Vilken slutsats tar hänsyn till både kort 2 och kort 4?', 'Ja, om vi odlar i lådor vid väggen och ordnar vattning på lovet.',
    [['Ja, eftersom eleverna både lär sig mer och får en lugn plats.','Vilka kort bygger den slutsatsen på? Vad händer med problemen på kort 2 och 4?'],['Ja, om vi gör om gräsytan och vattnar varje dag under terminen.','Vad används gräsytan till? När är det som ingen kan vattna?']],
    ['Vilka problem tar kort 2 och kort 4 upp?','En slutsats kan vara ett villkor: ja, om … Vilket villkor löser båda problemen?'],
    'Kort 2 handlar om vattning på lovet och kort 4 om platsen. Lådor vid väggen lämnar gräsytan fri, och vattningen är löst.', { figure:KORT }),
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'En mening passar inte i en utredande text. Vilken?', answer:3,
    figure:FIG.lastext('Läxhjälp efter skolan', ['(1) Det finns både fördelar och nackdelar med läxhjälp på eftermiddagen. (2) En fördel är att det finns någon att fråga. (3) Men ärligt talat orkar ju ingen normal människa stanna kvar. (4) En nackdel är att en del missar sin buss.']),
    wrongs:[[1,'Den meningen visar vad stycket ska ta upp. Vilken mening har en annan ton än de andra?'],[2,'Den meningen tar upp ett skäl för, på ett sakligt sätt. Vilken mening har en annan ton?'],[4,'Den meningen tar upp ett skäl emot, på ett sakligt sätt. Vilken mening har en annan ton?']],
    hints:['Vilken ton ska en utredande text ha?','Leta efter ord som överdriver eller som talar illa om någon.'],
    solution:'Mening 3 är inte saklig. ”Ärligt talat” och ”ingen normal människa” är överdrifter som dömer andra.' }),
  V('En text undersöker varför fler elever äter frukost på skolans kafé. En elev skriver som orsak: ”Kaféet har fått längre köer.” Vad har blivit fel?', 'Det är en följd och ingen orsak.',
    [['Det är en åsikt och inget faktum.','Går det att se om köerna är längre? Vad kom först: köerna eller gästerna?'],['Det är ett exempel och ingen källa.','Frågan gäller orsaker. Vad kom först: köerna eller gästerna?']],
    ['Vad kom först: att fler började äta där eller att köerna blev långa?','Pröva att binda ihop meningarna med ”eftersom” och sedan med ”det leder till att”.'],
    'Köerna blev längre för att fler kom. De är alltså en konsekvens. En orsak kan vara att kaféet öppnar tidigare.'),
  V('Vad behöver läggas till före slutsatsen för att texten ska bli utredande?', 'Något som talar emot förslaget',
    [['Ännu ett skäl som talar för förslaget','Hur många skäl för finns redan? Vad har läsaren inte fått höra?'],['En mening som avslöjar slutsatsen','När ska läsaren få veta slutsatsen? Vad har läsaren inte fått höra?']],
    ['Vilka håll har frågan undersökts från?','Vad kan någon som inte vill byta platser tycka?'],
    'Texten tar bara upp fördelar. För att väga för och emot behöver läsaren också få höra den andra sidan.',
    { figure:FIG.lastext('Borde klassen byta platser varje månad?', ['Det som talar för är att alla lär känna fler. Dessutom blir det omväxling i vardagen.', 'Sammanfattningsvis borde klassen byta platser varje månad.']) })
];

/* ---------- Del 2: Tydliga meningar (svenska-ak8-meningsbyggnad) ---------- */
const T = { instr:'Välj rätt skiljetecken.' };

const M1 = [
  V('Vilken del är en hel mening?', 'Vi cyklade hem i regnet.',
    [['Eftersom cykeln var trasig.','Läs delen högt. Vad hände eftersom cykeln var trasig?'],['När regnet hade slutat.','Läs delen högt. Vad hände när regnet hade slutat?']],
    ['Vilken del låter färdig när du läser den högt?','Fundera efter varje del: väntar du på en fortsättning?'],
    '”Vi cyklade hem i regnet” kan stå ensam. De andra är bisatser och behöver en fortsättning.'),
  V('Vilken del är en bisats som står ensam?', 'Medan vi väntade på tåget.',
    [['Vi väntade länge på tåget.','Låter den delen färdig? Vad skiljer den från de andra?'],['Till slut kom tåget ändå.','Låter den delen färdig? Vad skiljer den från de andra?']],
    ['Vilken del lämnar dig med en fråga?','Bisatser börjar ofta med ord som att, om, när och medan.'],
    '”Medan vi väntade på tåget” är inte färdig. Läsaren undrar vad som hände då. Det är en bisats.'),
  V('Vilket tecken ska stå i luckan? ”Vi ville spela match__ men någon hade tagit bollen.”', 'Komma',
    [['Kolon','Kolon visar att en uppräkning eller förklaring kommer. Vad kommer här?'],['Frågetecken','Är det en fråga? Vad gör ordet ”men” i meningen?']],
    ['Vad binder ordet ”men” ihop här?','Det står en hel sats på varje sida om ”men”. Vilket tecken brukar stå mellan dem?'],
    '”Men” binder ihop två satser som kan stå själva. Då sätter man komma före ”men”.', T),
  V('Vilket tecken ska stå i luckan? ”Ta med det här__ penna, sudd och linjal.”', 'Kolon',
    [['Komma','Kommatecken skiljer sakerna i listan åt. Vad kommer efter ”det här”?'],['Utropstecken','Är meningen slut efter ”det här”? Vad kommer efter?']],
    ['Vad kommer efter ”det här”?','Vilket tecken säger till läsaren: här kommer listan?'],
    'Efter ”det här” kommer en uppräkning. Den inleds med kolon.', T),
  V('Här saknas en punkt: ”Vi åkte till badhuset det var fullt i omklädningsrummet.” Var ska punkten stå?', 'Efter ”badhuset”',
    [['Efter ”det”','Läs högt fram till ”det”. Låter det färdigt?'],['Efter ”fullt”','Hur många tankar har du hunnit läsa då? Var börjar den nya?']],
    ['Var börjar en ny tanke?','Läs meningen högt och lyssna efter var du vill andas.'],
    'Den första tanken är att vi åkte till badhuset. Sedan börjar en ny: Det var fullt i omklädningsrummet.'),
  fast({ kind:'text', instr:'Skriv ett ord.', prompt:'”Vi stannade inne eftersom det åskade.” Vilket ord börjar bisatsen?', answer:'eftersom', accept:['”eftersom”','"eftersom"'],
    hints:['Vilken del av meningen kan inte stå ensam?','Dela meningen i två delar och läs dem var för sig. Vilket ord står först i den del som inte låter färdig?'],
    solution:'”Eftersom det åskade” kan inte stå ensamt. Det är en bisats, och den börjar med ”eftersom”.',
    diagnose: raw => String(raw).trim() ? 'Dela meningen i två delar. Vilken del låter inte färdig, och vilket ord står först i den?' : null }),
  V('”Alla var hungriga. Eftersom lunchen var sen.” Hur blir det tydligare?', 'Alla var hungriga eftersom lunchen var sen.',
    [['Eftersom alla var hungriga. Lunchen var sen.','Kan den första delen stå ensam nu? Vad är orsak till vad?'],['Alla var hungriga. Eftersom. Lunchen var sen.','Kan ordet ”eftersom” stå ensamt? Vilka delar hör ihop?']],
    ['Vilken av de två delarna kan inte stå ensam?','Vad händer om bisatsen får hänga ihop med meningen före?'],
    'Bisatsen ”eftersom lunchen var sen” kan inte stå ensam. Den ska sitta ihop med ”Alla var hungriga”.', { instr:'Välj den tydligaste versionen.' }),
  V('Hur kan du testa om en del är en hel mening?', 'Läs den högt. Kan den stå ensam?',
    [['Räkna orden. Är de fler än fem?','”Vi åt.” har bara två ord. Är det en hel mening ändå?'],['Titta på slutet. Finns det en punkt?','Kan man sätta punkt på fel ställe? Vad är det som gör en mening hel?']],
    ['Kan en hel mening vara kort? Kan en del vara lång men ändå ofärdig?','Vad hör örat som ögat kan missa?'],
    'En hel mening kan stå ensam. När du läser högt hör du om något saknas.'),
  V('I vilken mening står kommat på rätt plats?', 'Hiba tog inte hissen, utan hon tog trapporna.',
    [['Hiba tog, inte hissen utan hon tog trapporna.','Vilka ord skiljs åt av kommat? Var möts de två satserna?'],['Hiba tog inte hissen utan, hon tog trapporna.','Hör ”utan” ihop med det som står före eller efter? Var möts de två satserna?']],
    ['Vilka två satser finns i meningen?','Hitta ordet som binder ihop satserna. På vilken sida om det brukar kommat stå?'],
    '”Utan” binder ihop två satser här. Kommat står före ”utan”, precis som före ”men”.')
];

const M2 = [
  V('”Biosalongen var full, vi letade en stund, det fanns två platser längst fram.” Vilken version är tydligast?', 'Biosalongen var full. Vi letade en stund och hittade två platser längst fram.',
    [['Biosalongen var full vi letade en stund det fanns två platser längst fram.','Hur vet läsaren var en tanke slutar och nästa börjar?'],['Biosalongen var full, vi letade en stund, och hittade, två platser, längst fram.','Vad gör alla kommatecken med läsningen? Var börjar en ny tanke?']],
    ['Var börjar en ny tanke?','Läs versionerna högt. I vilken kan du andas på rätt ställen?'],
    'Punkten visar var en ny tanke börjar, och ”och” binder ihop det som hör ihop.', { instr:'Välj den tydligaste versionen.' }),
  V('Vilken mening är rätt byggd?', 'När matchen var slut, åkte vi hem.',
    [['När matchen var slut, vi åkte hem.','Läs högt. I vilken ordning brukar verbet och ”vi” stå efter en bisats?'],['När matchen var slut. Åkte vi hem.','Kan den första delen stå ensam?']],
    ['Vad händer med ordföljden när bisatsen står först?','Jämför: ”Vi åkte hem när matchen var slut.” Vad byter plats när du vänder på meningen?'],
    'När bisatsen står först kommer verbet före ”vi”: åkte vi. Bisatsen måste också sitta ihop med resten av meningen.'),
  () => numQ({ instr:'Skriv numret.', prompt:'En av delarna är inte en hel mening. Vilken?', answer:3,
    figure:FIG.lastext('På stationen', ['(1) Vi skulle möta Elias vid stationen. (2) Tåget var försenat. (3) Fast det skulle ha kommit klockan tre. (4) Till slut gick vi och köpte varsin smörgås.']),
    wrongs:[[1,'Läs den ensam. Får du veta vem som gör vad? Vilken del låter ofärdig?'],[2,'Den är kort, men kan den stå ensam? Vilken del låter ofärdig?'],[4,'Läs den ensam. Får du veta vem som gör vad? Vilken del låter ofärdig?']],
    hints:['Vilken del kan inte stå ensam?','Titta på det första ordet i varje del. Vilket av orden brukar börja en bisats?'],
    solution:'”Fast det skulle ha kommit klockan tre” är en bisats. Den kan sättas ihop med mening 2.' }),
  V('Vilket ord passar i luckan? ”Skidbacken var stängd. ___ åkte vi skridskor i stället.”', 'Därför',
    [['Eftersom','Det ordet börjar en bisats. Kan den nya meningen då stå ensam?'],['Medan','Det ordet börjar en bisats. Kan den nya meningen då stå ensam?']],
    ['Hur hänger de två meningarna ihop?','Den andra meningen måste kunna stå ensam. Vilka av orden gör den till en bisats?'],
    '”Därför” visar en följd och kan inleda en huvudsats. ”Eftersom” och ”medan” börjar bisatser.', { instr:'Välj rätt sambandsord.' }),
  V('I vilken mening används kolon rätt?', 'Jag valde tre ämnen: musik, bild och slöjd.',
    [['Mina tre ämnen: är musik, bild och slöjd.','Vad skiljer kolonet åt där? Skulle du göra en paus före ”är”?'],['Musik, bild och slöjd: var mina tre ämnen.','Var står uppräkningen? Vad ska kolonet visa?']],
    ['Vad ska komma direkt efter ett kolon?','Täck över det som står efter kolonet. Låter början färdig?'],
    'Kolonet visar att en uppräkning kommer. Före kolonet står något som är färdigt: ”Jag valde tre ämnen”.'),
  V('Var saknas ett komma? ”Noah letade överallt i hallen men nyckeln låg i jackfickan.”', 'Före ”men”',
    [['Efter ”men”','På vilken sida om ”men” tar den första satsen slut?'],['Före ”låg”','Vem eller vad låg i fickan? Ska de orden skiljas åt?'],['Efter ”letade”','Var letade Noah? Ska de orden skiljas åt?']],
    ['Var möts två satser som kan stå själva?','Hitta ordet som binder ihop satserna.'],
    '”Noah letade överallt i hallen” och ”nyckeln låg i jackfickan” kan stå själva. Mellan dem står ”men”, och kommat sätts före det.'),
  V('Vilken del är bisatsen? ”Innan vi åkte packade Sara matsäcken.”', 'Innan vi åkte',
    [['packade Sara matsäcken','Pröva: ”Sara packade matsäcken.” Kan det stå ensamt?'],['Sara matsäcken','Finns det något verb i den delen? En sats behöver ett verb. Var delas meningen?']],
    ['Vilken del kan inte stå ensam?','Meningen har två verb: åkte och packade. Vilka ord hör ihop med vart och ett?'],
    '”Innan vi åkte” kan inte stå ensamt, och ”innan” börjar bisatsen. ”Sara packade matsäcken” kan stå ensamt.'),
  V('”Som vi hade lånat av grannen.” Hur blir det en hel mening?', 'Vi bar hem tältet som vi hade lånat av grannen.',
    [['Tältet som vi hade lånat av grannen förra helgen.','Vad händer med tältet? Får läsaren veta det?'],['Som vi hade lånat av grannen när vi skulle tälta.','Vad är det som ni hade lånat? Kan delen stå ensam nu?']],
    ['Vad saknas i delen? Vem gör vad?','Det räcker inte att göra delen längre. Läs varje förslag högt: väntar du på mer?'],
    'Nu finns en huvudsats: ”Vi bar hem tältet”. Bisatsen berättar vilket tält det var.', { instr:'Välj den version som är en hel mening.' }),
  V('”Vi kom fram sent, det regnade, tältet var blött, Omar hittade en presenning, allt ordnade sig.” Varför är meningen tröttsam att läsa?', 'Nya tankar hänger bara ihop med komma.',
    [['Verben står i två olika tidsformer.','Titta på verben: kom, regnade, var, hittade. Är tidsformen olika?'],['Det saknas ett kolon före uppräkningen.','Är det en lista med saker, eller flera händelser? Hur är de ihopsatta?']],
    ['Hur många tankar finns det i meningen?','Vad skulle hända om du satte punkt på några ställen?'],
    'Fem händelser hänger ihop med bara kommatecken. Sätt punkt när en ny tanke börjar, eller använd sambandsord som ”men” och ”eftersom”.')
];

const M3 = [
  V('”Cyklarna som var trasiga fick stå kvar.” Vilka cyklar fick stå kvar?', 'Bara de trasiga cyklarna',
    [['Alla cyklar, för alla var trasiga','Hur skulle meningen skrivas om den gällde alla? Vad gör ”som var trasiga” när det inte finns några kommatecken?'],['Bara de cyklar som var hela','Läs meningen igen. Vilka cyklar handlar den om?']],
    ['Vad gör bisatsen ”som var trasiga”: pekar den ut några cyklar eller lägger den till en upplysning om alla?','Jämför med: ”Cyklarna, som var trasiga, fick stå kvar.” Vad är det för skillnad?'],
    'Utan kommatecken pekar bisatsen ut vilka cyklar det gäller. Det kan alltså ha funnits hela cyklar som inte fick stå kvar.'),
  V('Vad betyder meningen med kommatecken? ”Bullarna, som Maja hade bakat, tog slut.”', 'Alla bullar var bakade av Maja.',
    [['Bara Majas bullar tog slut, inte de andra.','Så kan man förstå meningen utan kommatecken. Vad visar kommatecknen?'],['Bullarna tog slut innan Maja hann baka.','I vilken ordning hände sakerna? Titta på ”hade bakat”.']],
    ['Vad händer om du stryker det som står mellan kommatecknen?','Är ”som Maja hade bakat” en upplysning vid sidan om, eller behövs det för att veta vilka bullar det gäller?'],
    'Det som står mellan kommatecknen är en upplysning om alla bullarna. Utan kommatecken skulle meningen kunna gälla bara Majas bullar, inte andras.'),
  V('Varför är ”Ingen såg att dörren stod öppen.” en hel mening, fast den innehåller ”att”?', 'Bisatsen sitter ihop med en huvudsats.',
    [['Ordet ”att” kan aldrig börja en bisats.','Kan ”att dörren stod öppen” stå ensamt? Vad står före?'],['Meningen har tillräckligt många ord.','”Att dörren till huset stod öppen hela natten” har fler ord. Kan det stå ensamt?']],
    ['Vilken del är bisats, och vad står före den?','Vem är det som gör något i meningen? Vad gör den personen?'],
    '”Att dörren stod öppen” är en bisats, men den hör till huvudsatsen ”Ingen såg …”. Tillsammans blir de en hel mening.'),
  V('Alla kommatecken är borttagna. Vilken mening ska inte ha något komma?', 'Sara gick hem från träningen utan sin jacka.',
    [['Det snöade inte på morgonen utan det regnade.','Vad binder ”utan” ihop där? Står det en hel sats efter?'],['Elias ringde på två gånger men ingen öppnade.','Vad binder ”men” ihop där? Står det en hel sats efter?']],
    ['Vad kommer efter ”utan” och ”men” i varje mening: en hel sats eller bara några ord?','Leta efter ett verb efter ordet. Finns det något?'],
    'I meningen om Sara binder ”utan” inte ihop två satser. Det betyder bara att något saknas. I de andra möts två satser.'),
  V('Vilken version är både tydlig och varierad?', 'Det blåste kallt. När vi kom in i skogen blev det bättre, men Liam frös ändå.',
    [['Det blåste kallt. Vi kom in i skogen. Det blev bättre. Liam frös. Liam frös ändå.','Är meningarna tydliga? Hur låter rytmen när alla är lika korta?'],['Det blåste kallt, vi kom in i skogen, det blev bättre, Liam frös ändå, det var synd.','Hur är tankarna ihopsatta? Var skulle du vilja ha en punkt?']],
    ['Vad gör en text enkel att följa, men ändå levande?','Läs versionerna högt. Finns det både korta och långa meningar, och syns det hur tankarna hänger ihop?'],
    'Versionen blandar en kort mening med en längre. ”När” och ”men” visar hur tankarna hänger ihop.', { instr:'Välj den bästa versionen.' }),
  V('I en novell står det: ”Dörren gled upp. Ingen där. Bara mörker.” Varför kan det fungera, fast två av delarna inte är hela meningar?', 'Författaren gör det med flit för att öka spänningen.',
    [['Den som skriver noveller behöver inte följa skrivregler.','Skulle hela novellen gå att läsa utan regler? Vilken effekt får de korta delarna?'],['Delarna är hela meningar eftersom de slutar med punkt.','Räcker punkten för att en mening ska bli hel? Vilken effekt får de korta delarna?']],
    ['Vilken känsla får du när du läser de korta delarna?','Är det ett misstag eller ett val? Vad skulle gå förlorat med hela meningar?'],
    'Korta, ofullständiga meningar kan skapa spänning. Det fungerar när det är ett medvetet val och läsaren ändå förstår.'),
  V('Vilken mening betyder ungefär samma sak som ”Fast det regnade spelade de klart matchen.”?', 'Det regnade, men de spelade klart matchen.',
    [['Det regnade, så de spelade klart matchen.','Vad visar ”så”: en motsats eller en följd? Var regnet ett hinder?'],['Det regnade när de hade spelat klart matchen.','När regnade det i den första meningen: under matchen eller efter?']],
    ['Vad visar ordet ”fast”: en orsak, en tid eller en motsats?','Regnet var ett hinder, men vad gjorde de? Vilket ord kan binda ihop två huvudsatser på samma sätt?'],
    '”Fast” visar en motsats, och det gör ”men” också. I den nya versionen finns två huvudsatser med komma före ”men”.'),
  V('”Vi hann inte äta tåget gick om två minuter.” Den kan rättas på flera sätt. Vilket förslag fungerar inte?', 'Vi hann inte äta. Eftersom tåget gick om två minuter.',
    [['Vi hann inte äta. Tåget gick om två minuter.','Kan båda delarna stå ensamma? Då fungerar det. Vilket förslag har en ofärdig del?'],['Vi hann inte äta, för tåget gick om två minuter.','Syns det hur satserna hänger ihop? Då fungerar det. Vilket förslag har en ofärdig del?']],
    ['Vilken del kan inte stå ensam?','Pröva varje del mellan två punkter för sig. Låter den färdig?'],
    '”Eftersom tåget gick om två minuter” är en bisats och kan inte stå ensam. Med punkt mellan två huvudsatser eller med ”för” fungerar det.', { instr:'Välj det förslag som inte fungerar.' }),
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'I en av meningarna är ett skiljetecken fel. I vilken?', answer:4,
    figure:FIG.lastext('Inför vandringen', ['(1) Ta med två saker: kikare och karta. (2) Vi börjar tidigt, men vi hinner äta först. (3) Den som vill kan låna stövlar. (4) Om det regnar: går vi ändå.']),
    wrongs:[[1,'Vad kommer efter kolonet där? Då fungerar det. I vilken annan mening skiljer ett tecken åt det som hör ihop?'],[2,'Vad binder ”men” ihop? Då fungerar kommat. I vilken annan mening skiljer ett tecken åt det som hör ihop?'],[3,'Finns det något tecken mitt i den meningen, och behövs det?']],
    hints:['Vad brukar komma efter ett kolon? Vad brukar stå på båda sidor om ”, men”?','Pröva tecknen ett i taget: passar det som står efter?'],
    solution:'Efter kolon ska en uppräkning eller förklaring komma. I mening 4 står en bisats först, och då används komma eller inget tecken: Om det regnar, går vi ändå.' })
];

omrade({ arskurs:'8', amne:'svenska', omrade:'lasa-och-skriva', namn:'Läsa och skriva',
  vadKanDu:[
    { del:'svenska-ak8-utredande-text', spar:1, uppgift:U1[0] },
    { del:'svenska-ak8-meningsbyggnad', spar:1, uppgift:M1[0] },
    { del:'svenska-ak8-meningsbyggnad', spar:1, uppgift:M1[3] },
    { del:'svenska-ak8-utredande-text', spar:2, uppgift:U2[2] },
    { del:'svenska-ak8-meningsbyggnad', spar:2, uppgift:M2[1] },
    { del:'svenska-ak8-utredande-text', spar:2, uppgift:U2[6] },
    { del:'svenska-ak8-meningsbyggnad', spar:3, uppgift:M3[0] },
    { del:'svenska-ak8-utredande-text', spar:3, uppgift:U3[1] }
  ],
  delar:{
'svenska-ak8-utredande-text': {
  titel:'Utredande text',
  forklaring:[
    'En [[utredande text]] undersöker en fråga från flera håll. Du bestämmer dig inte i förväg, utan väger först och drar en slutsats sedan.',
    'Inledningen säger vilken frågan är och varför den är intressant. Huvuddelen tar upp olika [[perspektiv]], ett stycke för varje. Där visar du vad som talar [[för och emot]], med stöd från källor. Avslutningen ger en [[slutsats]] som bygger på det du har visat.',
    'Skriv [[sakligt|saklig]] och använd [[signalord]] som visar hur tankarna hänger ihop: eftersom, det leder till att, å andra sidan, dessutom och sammanfattningsvis.'
  ],
  exempel:{ titel:'Exempel: En utredande text i miniformat', steg:[
    'Fråga: Borde skolan ha fler cykelställ?',
    'För: Många cyklar till skolan, och i dag står cyklar ända fram till dörren.',
    'Emot: Å andra sidan skulle nya cykelställ ta plats från skolgården.',
    'Slutsats: Sammanfattningsvis behövs fler ställ, men de borde stå på baksidan där ingen har rast.'] },
  ord:{
    'utredande text':'En text som undersöker en fråga från flera håll och drar en slutsats.',
    'perspektiv':'Ett håll att se på frågan från, till exempel hälsa eller lärande.',
    'för och emot':'Skäl som stöder ett förslag och skäl som talar mot det.',
    'slutsats':'Det du kommer fram till när du har vägt för och emot.',
    'saklig':'Håller sig till ämnet, utan överdrifter och starka känslor.',
    'signalord':'Ord som visar hur tankarna hänger ihop, till exempel dessutom.'
  },
  antal:8,
  spar:{ 1:U1, 2:U2, 3:U3 },
  skriv:{
    uppgift:'Skriv en kort utredande text i fyra stycken, ungefär 8–12 meningar. Välj en fråga: ”Borde elever få välja sina grupper själva?” eller ”Borde mobilen få användas på rasten?”. Använd minst en källa, till exempel något som en klasskamrat eller lärare har sagt.',
    checklista:['Står frågan i inledningen?','Finns det ett stycke som talar för och ett som talar emot?','Syns det vem minst en uppgift kommer från, till exempel med ”enligt”?','Har du använt minst två signalord, till exempel å andra sidan och sammanfattningsvis?','Bygger slutsatsen på det du har skrivit?'],
    exempel:'I vår klass gör vi ofta arbeten i grupp. Ibland väljer läraren grupperna, och ibland väljer vi själva. Vad fungerar bäst?',
    modell:{
      1:'I vår klass arbetar vi ofta i grupp. Borde vi få välja grupperna själva? Det ska jag undersöka här.\n\nDet som talar för är att man känner sig trygg. Enligt Hiba i min klass vågar man fråga mer då.\n\nÅ andra sidan kan någon bli utan grupp. Dessutom pratar kompisar ibland om annat.\n\nSammanfattningsvis finns det skäl både för och emot. Min slutsats är att läraren borde välja, men att alla får önska en person.',
      2:'Många lektioner i åk 8 innehåller grupparbete. Ibland väljer läraren grupperna, och ibland väljer eleverna. Borde eleverna alltid få välja själva?\n\nDet som talar för är tryggheten. Den som känner sin grupp vågar säga vad den tycker. Enligt Elias i min klass kommer arbetet också igång snabbare.\n\nÅ andra sidan finns det en risk att någon inte blir vald. Dessutom säger vår lärare att kompisar ofta börjar prata om annat.\n\nSammanfattningsvis är trygghet viktigt, men alla måste ha en plats. Därför borde läraren göra grupperna och låta varje elev önska en person.',
      3:'När läraren säger ”dela in er i grupper” blir en del glada och andra oroliga. Borde elever få välja sina grupper själva? Frågan går att se från minst två håll.\n\nFör den som redan har vänner i klassen är valet en fördel. Enligt Amira i 8B vågar man säga halvfärdiga tankar till någon man känner, och det gör samtalet bättre.\n\nFör den som är ny i klassen ser det annorlunda ut. Då kan samma val betyda att man blir över. Dessutom får man färre nya idéer om man alltid arbetar med samma personer.\n\nSammanfattningsvis väger risken att någon hamnar utanför tyngst, eftersom den drabbar en person hårt. Min slutsats är ändå inte ett rent nej. Elever kan få välja vid korta uppgifter i par, medan läraren gör grupperna vid längre arbeten.'
    }
  }
},
'svenska-ak8-meningsbyggnad': {
  titel:'Tydliga meningar',
  forklaring:[
    'En hel mening behöver minst en [[huvudsats]], alltså en sats som kan stå ensam: Vi stannar inne. En [[bisats]] kan inte stå ensam: om det regnar. Den börjar ofta med ord som eftersom, när, om, att, fast eller som.',
    'Sätt punkt när en ny tanke börjar. Många tankar som bara hänger ihop med komma blir otydliga. Du kan också binda ihop dem med [[sambandsord]], till exempel men eller eftersom.',
    'Sätt komma före ”men” och ”utan” när de binder ihop två satser. Efter en bisats som står först kan du sätta komma om det blir tydligare. [[Kolon|kolon]] visar att en uppräkning eller förklaring kommer.'
  ],
  exempel:{ titel:'Exempel: Från otydligt till tydligt', steg:[
    'Otydligt: Bussen var full vi fick gå. Eftersom ingen annan buss kom.',
    'Var börjar en ny tanke? Efter ”full”. Där behövs en punkt.',
    'Kan ”Eftersom ingen annan buss kom” stå ensamt? Nej, det är en bisats. Sätt ihop den med meningen före.',
    'Tydligt: Bussen var full. Vi fick gå eftersom ingen annan buss kom.'] },
  ord:{
    'huvudsats':'En sats som kan stå ensam, till exempel: Vi åt.',
    'bisats':'En sats som inte kan stå ensam, till exempel: eftersom vi var hungriga.',
    'sambandsord':'Ord som visar hur meningar hänger ihop, till exempel därför och men.',
    'kolon':'Tecknet : som visar att en uppräkning eller förklaring kommer.'
  },
  antal:8,
  spar:{ 1:M1, 2:M2, 3:M3 },
  skriv:{
    uppgift:'Skriv om texten så att meningarna blir tydliga. Behåll innehållet, men ändra skiljetecken, stora bokstäver och sambandsord. ”I lördags paddlade vi kanot det var första gången för mig. Min moster hade paddlat förut, hon visade hur man håller paddeln. Vi kom ända ut till en ö. Fast det blåste. Vi hade med oss tre saker matsäck, karta och torra strumpor. På hemvägen började det regna men vi skrattade ändå.”',
    checklista:['Kan varje mening stå ensam?','Börjar varje ny tanke med en ny mening eller ett sambandsord?','Finns det ett kolon före uppräkningen?','Finns det ett komma före ”men”?','Har du kvar allt som händer i texten?'],
    exempel:'I lördags paddlade vi kanot. Det var …',
    modell:{
      1:'I lördags paddlade vi kanot. Det var första gången för mig. Min moster hade paddlat förut. Hon visade hur man håller paddeln. Vi kom ända ut till en ö, fast det blåste. Vi hade med oss tre saker: matsäck, karta och torra strumpor. På hemvägen började det regna, men vi skrattade ändå.',
      2:'I lördags paddlade vi kanot, och det var första gången för mig. Min moster hade paddlat förut och visade hur man håller paddeln. Därför kom vi ända ut till en ö, fast det blåste. Vi hade med oss tre saker: matsäck, karta och torra strumpor. På hemvägen började det regna, men vi skrattade ändå.',
      3:'När vi paddlade kanot i lördags var det första gången för mig. Min moster, som hade paddlat förut, visade hur man håller paddeln. Fast det blåste kom vi ända ut till en ö. Med oss hade vi tre saker: matsäck, karta och torra strumpor. När vi var på väg hem började det regna, men vi skrattade ändå.'
    }
  }
}
  }
});

})();
/* === SLUT: lasa-och-skriva === */

/* === OMRÅDE: tala-lyssna-och-samtala === */
/* === OMRÅDE: tala-lyssna-och-samtala (svenska åk 8) === */
/* Alla debatter och samtal är egna texter. Personerna finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Debatten (svenska-ak8-debatt) ---------- */
const PLATSER = FIG.lastext('Debatt: Vem ska bestämma platserna i klassrummet?', [
  'Ordföranden: Dagens fråga är: Ska eleverna få välja sina platser i klassrummet? Lag för börjar.',
  'Lag för: Vi anser att eleverna ska få välja sina platser. Då hamnar man bredvid någon som man vågar fråga.',
  'Lag emot: Vi anser att läraren ska bestämma platserna. Då får man arbeta med fler än sina närmaste vänner.',
  'Lag för: Ni säger att man får arbeta med fler, men det får man ändå i grupparbeten.',
  'Lag emot: Ni säger att man vågar fråga en vän, men då börjar man ofta prata om annat.'
]);

const D1 = [
  V('Vad är en tes i en debatt?', 'Det laget vill få publiken att tycka',
    [['Det laget säger för att svara på ett argument','Det kallas ett bemötande. Vad är det laget kämpar för under hela debatten?'],
     ['Det ordföranden säger för att fördela ordet','Ordföranden tar inte ställning. Vad är det laget kämpar för under hela debatten?']],
    ['Vad behöver publiken få veta allra först om ett lag?','Tesen börjar ofta med orden ”Vi anser att …”.'],
    'Tesen är lagets ståndpunkt. Alla argument ska stödja den.'),
  V('Vilken är tesen hos lag för?', 'Eleverna ska få välja sina platser.',
    [['Läraren ska bestämma platserna.','Vilket lag säger det? Vad säger lag för direkt efter ”Vi anser att”?'],
     ['Man arbetar ändå med fler i grupparbeten.','Det säger laget i sin replik. Vad säger lag för direkt efter ”Vi anser att”?']],
    ['Vilka ord brukar en tes börja med?','Läs vad lag för säger första gången. Skilj på vad laget vill och varför.'],
    'Lag för anser att eleverna ska få välja platser. Resten av det laget säger är argument och bemötande.', { figure:PLATSER }),
  V('Vilken mening är ett bemötande?', 'Ni säger att det blir stökigt, men det löser vi med regler.',
    [['Vi anser att skolans bibliotek ska vara öppet på alla raster.','Där säger laget vad det vill. Vilken mening svarar på något som det andra laget har sagt?'],
     ['För det andra behöver många en lugn plats när det är rast.','Där kommer ett eget argument. Vilken mening svarar på något som det andra laget har sagt?']],
    ['Vem talar man till när man bemöter?','I ett bemötande nämner man först motståndarens argument. Sedan svarar man på det.'],
    'Ett bemötande tar upp motståndarens argument och svarar på det: ”Ni säger att … men …”.'),
  V('Vilket argument stöder tesen ”Skolan ska ha längre lunchrast”?', 'Då hinner alla äta i lugn och ro.',
    [['Lunchen börjar halv tolv i dag.','Det är en uppgift om tiden. Säger den varför rasten ska bli längre?'],
     ['Då slutar skoldagen senare.','Vilket lag skulle vilja säga det, för eller emot?']],
    ['Vad blir bättre med en längre lunchrast?','Pröva att sätta ”eftersom” mellan tesen och varje alternativ.'],
    'Att alla hinner äta i lugn och ro är ett skäl till en längre lunchrast. Då stöder det tesen.'),
  V('I vilken ordning kommer delarna i en debatt?', 'Inledning – repliker – slutanförande',
    [['Repliker – inledning – slutanförande','Kan man svara på ett argument innan någon har sagt det? Vad måste komma först?'],
     ['Inledning – slutanförande – repliker','Vad är det man sammanfattar sist? Har alla fått svara då?']],
    ['Vad måste publiken höra innan lagen kan svara varandra?','Titta på ordet ”slutanförande”. Var hör det hemma?'],
    'Först säger lagen tes och argument. Sedan svarar de på varandra. Sist sammanfattar de.', { instr:'Välj rätt ordning.' }),
  V('Du ska hålla lagets inledning. Du vill minnas argumenten och samtidigt kunna titta på publiken. Vad är bäst att ha i handen?', 'Ett kort med några få stödord',
    [['Hela talet, skrivet ord för ord','Var hamnar blicken om du läser hela tiden? Hur mycket text behöver du för att minnas?'],
     ['En lista med publikens namn','Hjälper den dig att minnas argumenten? Vad behöver du komma ihåg?']],
    ['Vad händer med blicken när man läser innantill?','Hur mycket text räcker för att du ska komma ihåg vad du vill säga?'],
    'Några stödord räcker för att minnas argumenten. Då kan du se på publiken i stället för på papperet.'),
  fast({ kind:'text', instr:'Skriv ordet som saknas.', prompt:'Ett lag bemöter ett argument: ”Ni säger att en rast utan mobil blir tråkig, ___ det finns både bollar och spel att låna.”', answer:'men', accept:['fast'],
    hints:['Är det andra ledet en fortsättning på det första, eller säger det emot?','Vilket litet ord binder ihop två saker som står emot varandra?'],
    solution:'”Men” visar att laget nu säger emot. Mönstret är ”Ni säger att … men …”.',
    diagnose: raw => String(raw).trim() ? 'Läs hela meningen högt med ditt ord. Hörs det att laget säger emot?' : null }),
  V('En debattör säger till en motståndare: ”Du fattar ju aldrig någonting!” Vad är det?', 'Ett påhopp',
    [['Ett bemötande','Vilket argument svarar debattören på? Handlar orden om frågan eller om personen?'],
     ['En tes','Får vi veta vad laget vill? Handlar orden om frågan eller om personen?']],
    ['Vad handlar orden om: debattfrågan eller någon i det andra laget?','I en debatt angriper man argument. Görs det här?'],
    'Orden handlar om personen och säger inget om debattfrågan. Det är ett påhopp, inte ett argument.'),
  V('Vilken uppgift har ordföranden i en debatt?', 'Fördela ordet och hålla tiden',
    [['Avgöra vilket lag som tycker rätt','Ska ordföranden ta ställning? Vad behöver lagen hjälp med under debatten?'],
     ['Säga de starkaste argumenten själv','Vem ska säga argumenten? Vad behöver lagen hjälp med under debatten?']],
    ['Hör ordföranden till något av lagen?','Tänk på vad som händer om alla pratar samtidigt.'],
    'Ordföranden är neutral. Uppgiften är att säga frågan, fördela ordet och hålla tiden.')
];

const D2 = [
  V('Vilket argument svarar lag för på i sin replik?', 'Att man får arbeta med fler',
    [['Att man vågar fråga en vän','Vilket lag sa det först? Vad står direkt efter ”Ni säger att” i repliken från lag för?'],
     ['Att man pratar om annat','När i debatten sägs det? Vad står direkt efter ”Ni säger att” i repliken från lag för?']],
    ['Hur kan man höra vilket argument någon bemöter?','Hitta den andra gången lag för talar. Vad upprepar laget innan det kommer ett ”men”?'],
    'Lag för upprepar motståndarens argument, att man får arbeta med fler, och svarar att det sker i grupparbeten.', { figure:PLATSER }),
  V('Tesen är ”Skolan ska bygga tak över cykelstället”. Vilket argument är inte relevant?', 'Man måste ha lyse på cykeln när det är mörkt.',
    [['Cyklar som står torrt rostar inte lika snabbt.','Vad händer med en cykel som står i regn? Har det med taket att göra?'],
     ['Fler vill cykla om sadeln är torr på eftermiddagen.','Varför blir sadeln torr? Har det med taket att göra?']],
    ['Relevant betyder att argumentet handlar om frågan. Vad är frågan här?','Ett argument kan vara sant och ändå inte höra till. Pröva: blir det bättre med ett tak?'],
    'Det stämmer att man ska ha lyse i mörker, men det säger inget om taket. Argumentet är hållbart men inte relevant.'),
  V('Tesen är ”Biblioteket ska vara öppet på rasterna”. Vilket argument är inte hållbart?', 'Alla elever i hela landet vill läsa på rasten.',
    [['Den som vill ha det lugnt får en plats att vara på.','Går det att tänka sig att det stämmer? Vilket argument faller om någon hittar ett enda undantag?'],
     ['Fler hinner lämna tillbaka böcker i tid.','Går det att tänka sig att det stämmer? Vilket argument faller om någon hittar ett enda undantag?']],
    ['Hållbart betyder att argumentet stämmer. Vilket av dem är en överdrift?','Leta efter ord som lovar för mycket.'],
    'Det räcker med en elev som inte vill läsa på rasten för att argumentet ska falla. Ett hållbart argument tål att granskas.'),
  V('Motståndarna säger: ”Om skolan lånar ut spel på rasten kommer delar att försvinna.” Vilket är det bästa bemötandet?', 'Ni säger att delar försvinner, men lånen kan skrivas upp på en lista.',
    [['Ni säger att delar försvinner, men spel är faktiskt roligt för alla i skolan.','Laget börjar bra. Men får motståndarna svar på vad man gör åt delar som försvinner?'],
     ['Vi tycker fortfarande att skolan ska låna ut spel, precis som vi sa förut.','Där upprepas tesen. Får motståndarna något svar på sitt argument?']],
    ['Vad är motståndarna oroliga för?','Ett bra bemötande svarar på just det problem som motståndarna tar upp.'],
    'Listan är en lösning på problemet med delar som försvinner. Då får motståndarna ett riktigt svar.'),
  V('Ett lag säger: ”Sammanfattningsvis vill vi ha en lugnare matsal. Mindre buller ger alla en bättre rast.” Vilken del av debatten är det?', 'Slutanförande',
    [['Inledning','Brukar man sammanfatta innan man har börjat? Vilket ord i citatet visar var vi är?'],
     ['Replik','Svarar laget på något som motståndarna har sagt? Vilket ord i citatet visar var vi är?']],
    ['Kommer det något nytt här, eller knyts något ihop?','Titta på det första ordet i citatet.'],
    'Ordet ”sammanfattningsvis” visar att laget knyter ihop sin tes och sitt viktigaste argument på slutet.'),
  V('Vilken början väcker intresse och visar samtidigt vad laget vill?', 'När satt du senast i skuggan på skolgården? Vi vill plantera fler träd.',
    [['Hej! Vi är lag för, och vi ska prata en liten stund om skolgården nu.','Får publiken veta vad laget vill med skolgården? Vad gör dig nyfiken?'],
     ['Visste ni att det finns många sorters träd? Det tänkte vi berätta om i dag.','Frågan kan väcka intresse. Men får publiken veta vad laget vill ändra?']],
    ['En bra början gör två saker. Vilka står i frågan?','Leta först efter lagets tes. Kontrollera sedan om något gör publiken nyfiken.'],
    'Frågan får publiken att tänka på sin egen skolgård. Sedan kommer tesen direkt: laget vill plantera fler träd.'),
  V('Vilken debattfråga är neutralt ställd?', 'Ska skolan införa läxfria veckor?',
    [['Varför är läxor så onödiga?','Vad har den som frågar redan bestämt sig för? Kan båda lagen utgå från frågan?'],
     ['Visst är det bra med läxor?','Vilket svar vill den som frågar ha? Kan båda lagen utgå från frågan?']],
    ['Vilken fråga går att svara både ja och nej på utan att frågan lutar åt ett håll?','Leta efter ord som visar vad den som frågar själv tycker.'],
    'En neutral fråga tar inte ställning. Då har lag för och lag emot samma chans.'),
  V('Någon säger: ”Ni är bara lata som vill ha längre rast.” Hur kan motargumentet sägas sakligt?', 'Med längre rast slutar skoldagen senare.',
    [['Ni vill ha rast för att ni inte orkar något.','Handlar det om förslaget eller om personerna i laget?'],
     ['Ert lag vill alltid slippa arbeta, det vet alla.','Handlar det om förslaget eller om personerna i laget?']],
    ['Vad blir sämre med en längre rast?','Stryk allt som handlar om personer. Vilket alternativ har något kvar?'],
    'Det sakliga motargumentet visar en nackdel med förslaget. De andra handlar om vad motståndarna är för några.'),
  V('Ert lag vill att klassen skriver gemensamma anteckningar på nätet. Vilket motargument bör ni förbereda er på?', 'Några skriver allt och andra ingenting.',
    [['Den som var borta kan läsa ikapp.','Vilket lag har nytta av det argumentet? Vad kan det andra laget säga?'],
     ['Alla kan hjälpas åt att välja stödord.','Vilket lag har nytta av det argumentet? Vad kan det andra laget säga?']],
    ['Ett motargument talar emot ert förslag. Vad kan gå snett?','Sortera alternativen: vilka är fördelar och vilket är en nackdel?'],
    'Att arbetet kan bli ojämnt fördelat är en nackdel som motståndarna lär ta upp. Förbered ett bemötande.')
];

const D3 = [
  V('Hur bemöter lag emot det som lag för har sagt?', 'De visar en nackdel med att sitta bredvid en vän.',
    [['De säger att ingen vågar fråga en vän om hjälp.','Säger lag emot verkligen det? Läs vad som kommer efter ”men” i deras replik.'],
     ['De byter ämne och pratar om grupparbeten i stället.','Vilket lag tar upp grupparbeten? Läs vad som kommer efter ”men” i deras replik.']],
    ['Vilket argument upprepar lag emot i sin replik?','Säger laget att argumentet är falskt, eller att det får en följd?'],
    'Lag emot säger inte att argumentet är falskt. De pekar på en följd: man börjar ofta prata om annat.', { figure:PLATSER }),
  V('Lag A säger: ”Vi vill ha en lektion i veckan utan datorer.” Lag B svarar: ”Ni vill ta bort all teknik från skolan, men den behövs.” Vad är problemet med svaret?', 'Lag B svarar på något som lag A inte har sagt.',
    [['Lag B säger något elakt om personerna i lag A.','Handlar svaret om personerna? Jämför vad lag A föreslog med det lag B påstår.'],
     ['Lag B har glömt att säga ”Ni” i början av svaret.','Titta på det första ordet i svaret. Jämför sedan vad lag A föreslog med det lag B påstår.']],
    ['Vad föreslog lag A egentligen?','Jämför ”en lektion i veckan” med det som lag B upprepar.'],
    'Lag A talade om en lektion i veckan. Lag B gör om förslaget till något större och svarar på det. Då blir inget bemött.'),
  V('Ett lag vill ha en elevkiosk. Motståndarnas starkaste argument är att en vuxen måste vara där. Vilket slutanförande är starkast?', 'En vuxen behövs, men bara två raster i veckan. Därför säger vi ja till en kiosk.',
    [['Vi har sagt att det behövs en kiosk, och det säger vi igen. Skolan behöver en kiosk!','Tesen är tydlig. Men vad svarar laget på motståndarnas starkaste argument?'],
     ['En kiosk kan också sälja pennor och sudd, och det har vi glömt att säga förut i dag.','Ska det komma nya argument i ett slutanförande? Vad svarar laget om den vuxna?']],
    ['Ett starkt slutanförande gör två saker. Vilka?','Leta efter något som både bemöter och sammanfattar.'],
    'Laget tar upp motståndarnas starkaste argument, svarar på det och upprepar sin tes. Det gör slutet övertygande.'),
  V('Argumentet är: ”Man lär sig mycket av att undervisa yngre elever.” Vilken fortsättning stärker argumentet mest?', 'När vi läste med tvåorna fick vi förklara ord som vi själva var osäkra på.',
    [['Det är allmänt känt att man lär sig mycket av att undervisa andra elever.','Får publiken något nytt, eller sägs samma sak igen? Vad kan man se framför sig?'],
     ['Tvåorna har sin ingång på andra sidan skolgården, ganska nära matsalen.','Det är konkret. Men visar det att man lär sig något?']],
    ['Vad behöver publiken för att tro på argumentet?','Ett bra exempel är konkret och visar samma sak som argumentet säger.'],
    'Exemplet är konkret och visar hur lärandet går till. Att något är ”allmänt känt” bevisar ingenting.'),
  V('Du ska ge en debattör respons. Vilken respons hjälper mest?', 'Du bemötte argumentet om tiden. Titta upp mer nästa gång.',
    [['Du var väldigt bra hela tiden, och jag gillade det du sa.','Det är vänligt. Men vet debattören vad som fungerade och vad som kan ändras?'],
     ['Du borde ha sagt mycket mer, för det blev inte så bra.','Vad skulle debattören ha sagt mer av? Vad fungerade redan?']],
    ['Vad ska debattören kunna göra annorlunda nästa gång?','Bra respons är konkret. Den säger något som fungerade och ger ett tips.'],
    'Responsen pekar på en sak som fungerade och ger ett tips som går att följa.'),
  V('Ni vill att rektorn säger ja till ett studiebesök. Rektorn är orolig för att lektioner försvinner. Vilket argument passar mottagaren?', 'Besöket ersätter två lektioner om samma område.',
    [['Det är mycket roligare att åka i väg än att sitta kvar.','Det kanske övertygar klassen. Vad är rektorn orolig för?'],
     ['Andra klasser har åkt på besök, så då borde vi också få.','Svarar det på oron? Vad är rektorn orolig för?']],
    ['Vem är mottagaren, och vad tycker mottagaren är viktigt?','Välj det argument som handlar om samma sak som rektorns oro.'],
    'Rektorn tänker på lektionstiden. Argumentet visar att inget innehåll går förlorat, så det passar mottagaren.'),
  V('En debattör gör ett påhopp. Vad är bäst att ordföranden säger?', 'Håll er till frågan. Vad svarar ni på argumentet?',
    [['Så säger man inte. Nu har ert lag förlorat debatten.','Är det ordföranden som utser en vinnare? Hur kommer debatten tillbaka till frågan?'],
     ['Vi låtsas att ingen hörde det där. Nästa lag, varsågoda.','Får debattören veta vad som gäller? Hur kommer debatten tillbaka till frågan?']],
    ['Vad ska ordföranden göra: döma, tiga eller leda?','Välj det som både säger ifrån och för debatten vidare.'],
    'Ordföranden säger lugnt ifrån och för debatten tillbaka till argumenten. Ordföranden är fortfarande neutral.'),
  V('De tre meningarna ska bli en replik. Vilken ordning blir bäst?', 'B – C – A',
    [['C – B – A','Mening C börjar med ”Men”. Vad är det den säger emot?'],
     ['A – B – C','Mening A börjar med ”Därför”. Vilket skäl har publiken hört då?']],
    ['Hur brukar ett bemötande börja?','Titta på orden ”Men” och ”Därför”. Vad måste ha sagts före dem?'],
    'Först nämns motståndarens argument. Sedan kommer svaret med ”men”. Sist drar laget en slutsats med ”därför”.', { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Därför håller vårt förslag.','B: Ni säger att personalen inte hinner sköta lånen.','C: Men vi elever kan göra det i par.']) }),
  V('”Två i klassen glömde sina böcker i går. Alltså glömmer elever alltid sina böcker.” Vad är svagheten i resonemanget?', 'Det drar en slutsats om alla utifrån några få.',
    [['Det upprepar en tes utan att ge något skäl alls.','Finns det inte ett skäl i den första meningen? Räcker det för slutsatsen?'],
     ['Det svarar på ett argument som ingen har fört fram.','Vet vi vad någon annan har sagt? Jämför den första meningen med slutsatsen.']],
    ['Hur många elever handlar den första meningen om? Och den andra?','Fundera på om exemplet räcker för att visa det som påstås.'],
    'Två elever en dag säger inget om vad elever alltid gör. Slutsatsen är större än exemplet tål.')
];

/* ---------- Del 2: Leda ett samtal (svenska-ak8-leda-samtal) ---------- */
const TEMADAG = FIG.lastext('Ett gruppsamtal: Sara leder', [
  'Sara: Dagens fråga är: Vad ska klassen göra på temadagen? Vem vill börja?',
  'Elias: En tipspromenad. Då kommer alla ut.',
  'Hiba: Eller en film. Jag såg förresten en i lördags, och efteråt träffade vi …',
  'Sara: Det vill jag höra mer om på rasten. Nu går vi tillbaka till temadagen. Omar, vad tänker du? Du får vänta om du vill.',
  'Omar: Kanske något där man bygger tillsammans.',
  'Sara: Så hittills har vi tre förslag: tipspromenad, film och att bygga något. Har jag missat något?',
  'Elias: Nej. Men vi kan gå tipspromenaden på förmiddagen och bygga efter lunch.',
  'Hiba: Ja, det blir bra.',
  'Omar: Det tycker jag också.',
  'Sara: Då är vi överens. Tack!'
]);
const VAXTER = FIG.lastext('Ett samtal om klassrummet', [
  'Liam: Jag vill ha fler växter i klassrummet.',
  'Maja: Jag också, om någon vattnar dem.',
  'Omar: Jag vet inte riktigt än.',
  'Samtalsledaren: Alla vill alltså ha fler växter.'
]);
const DRAG = { instr:'Vilket drag gör samtalsledaren?' };

const S1 = [
  V('”Dagens fråga är hur vi vill möblera klassrummet. Vem börjar?”', 'Öppna',
    [['Sammanfatta','Har gruppen sagt något än som går att sammanfatta?'],['Hålla ämnet','Har samtalet hunnit glida i väg? Var i samtalet är vi?']],
    ['Var i samtalet är vi: i början, i mitten eller i slutet?','Vad får gruppen veta av den första meningen?'],
    'Samtalsledaren säger frågan och låter någon börja. Det är att öppna samtalet.', DRAG),
  V('”Noah, vad tänker du? Det går bra att vänta om du vill.”', 'Bjuda in',
    [['Avsluta','Är samtalet slut, eller ska någon få ordet?'],['Hålla ämnet','Har någon pratat om något annat? Vad får Noah möjlighet att göra?']],
    ['Vem riktar sig samtalsledaren till, och varför?','Tänk på den som inte har sagt något än.'],
    'Samtalsledaren ger Noah ordet utan att tvinga. Det är att bjuda in.', DRAG),
  V('”Så hittills har vi sagt att musik och mat är viktigast.”', 'Sammanfatta',
    [['Öppna','Är det första gången frågan tas upp? Vad betyder ”hittills”?'],['Bjuda in','Får någon särskild ordet här? Vad betyder ”hittills”?']],
    ['Säger samtalsledaren något nytt eller något gruppen redan har sagt?','Titta på ordet ”hittills”.'],
    'Samtalsledaren upprepar kort vad gruppen har kommit fram till. Det är att sammanfatta.', DRAG),
  V('Vad gör Sara när Hiba börjar berätta om något annat?', 'Sara för samtalet tillbaka till frågan.',
    [['Sara ber Hiba att berätta mer direkt.','När vill Sara höra mer? Vad säger Sara att gruppen ska göra nu?'],
     ['Sara avslutar samtalet för den dagen.','Fortsätter samtalet efteråt? Vad säger Sara att gruppen ska göra nu?']],
    ['Handlar Hibas berättelse om temadagen?','Läs Saras replik direkt efter att Hiba har börjat berätta.'],
    'Sara säger att gruppen går tillbaka till temadagen. Det draget kallas att hålla ämnet.', { figure:TEMADAG }),
  fast({ kind:'text', instr:'Skriv ett namn.', prompt:'Vem bjuder Sara in genom att säga personens namn?', answer:'Omar', accept:['omar'], figure:TEMADAG,
    hints:['Vem har inte sagt något under den första delen av samtalet?','Leta efter en replik där Sara ställer en fråga till en enda person.'],
    solution:'Sara frågar Omar, som inte har sagt något än, och säger att det går bra att vänta.',
    diagnose: raw => String(raw).trim() ? 'Läs Saras repliker en gång till. Vem får en egen fråga?' : null }),
  V('Vad betyder det att sammanfatta ett samtal?', 'Att säga det viktigaste som gruppen har sagt',
    [['Att säga vad man själv tycker om saken','Vems tankar är det som ska komma fram: ledarens eller gruppens?'],
     ['Att säga vem som hade det bästa förslaget','Ska samtalsledaren välja vinnare? Vad behöver gruppen höra?']],
    ['Vems ord är det man upprepar?','Tänk på hur du berättar om en lång film för någon på en halv minut.'],
    'Den som sammanfattar säger det viktigaste i kort form, utan att lägga till egna åsikter.'),
  V('Du bjuder in någon som svarar: ”Jag vet inte.” Vad är bäst att säga?', 'Det gör inget. Säg till om du kommer på något.',
    [['Då väntar vi alla här tills du har ett svar.','Hur känns det för den som inte vet? Får personen ett val?'],
     ['Du måste säga något, för alla andra har gjort det.','Man bjuder in, men får man tvinga någon att prata?']],
    ['Vad är skillnaden mellan att bjuda in och att tvinga?','Välj det svar som lämnar dörren öppen för senare.'],
    'Personen slipper pressen men är fortfarande välkommen att prata. Man bjuder in, men ingen tvingas.'),
  V('Hur visar en samtalsledare bäst att hen lyssnar?', 'Tittar på den som talar och ställer en följdfråga',
    [['Tittar i sina papper och letar upp nästa fråga','Vad ser den som talar? Hur märks det att orden har gått fram?'],
     ['Nickar snabbt och börjar berätta om något eget','Vem handlar samtalet om då? Hur märks det att orden har gått fram?']],
    ['Hur vill du att andra gör när du berättar något?','Tänk på både blicken och det man säger efteråt.'],
    'Blicken visar intresse, och en följdfråga visar att man har hört vad som sades.'),
  V('Vad ska en samtalsledare inte bestämma?', 'Vad gruppen ska tycka',
    [['Vem som får ordet','Att fördela ordet är en av ledarens uppgifter. Vad tillhör i stället gruppen?'],
     ['När man byter fråga','Att föra samtalet framåt är en av ledarens uppgifter. Vad tillhör i stället gruppen?']],
    ['Vad hör till att leda, och vad hör till att tycka?','Tänk på de fem dragen: öppna, bjuda in, hålla ämnet, sammanfatta, avsluta. Vad finns inte med?'],
    'Samtalsledaren leder hur samtalet går till. Vad gruppen kommer fram till är gruppens sak.')
];

const S2 = [
  V('Maja har inte sagt något på hela samtalet. Vilken replik bjuder in utan att pressa?', 'Maja, vill du lägga till något? Du kan säga pass.',
    [['Maja, nu är det din tur, för alla andra har pratat.','Kan Maja säga nej? Hur känns det att bli jämförd med de andra?'],
     ['Maja är nog trött i dag, så vi går vidare till Elias.','Fick Maja någon fråga? Vem bestämde att Maja inte ville prata?']],
    ['Vad behöver Maja för att våga, och för att få låta bli?','Leta efter en fråga som går att svara både ja och nej på.'],
    'Maja får en öppning och ett verkligt val. Då är det en inbjudan och inget krav.'),
  V('En person i gruppen pratar nästan hela tiden. Vad kan samtalsledaren säga?', 'Tack, nu har vi hört ditt förslag. Vad säger ni andra?',
    [['Nu får du sluta, för du har pratat alldeles för mycket.','Fördelar det ordet? Hur blir stämningen i gruppen efteråt?'],
     ['Fortsätt gärna, så kan vi andra säga något en annan dag.','När kommer de andra till tals då?']],
    ['Hur kan ledaren vara vänlig mot den som pratar och samtidigt släppa in fler?','Leta efter en replik som gör två saker: tar emot och lämnar över.'],
    'Ledaren visar att förslaget är hört och lämnar över ordet till de andra.'),
  V('Vad gör Sara direkt efter att ha räknat upp de tre förslagen?', 'Frågar gruppen om något saknas',
    [['Ber gruppen att rösta','Står det något om en omröstning? Vad vill Sara veta av gruppen?'],
     ['Väljer ett av förslagen','Vem kommer på hur dagen ska se ut? Vad vill Sara veta av gruppen?']],
    ['Vad är risken när man sammanfattar det andra har sagt?','Hitta stället där Sara sammanfattar. Vad svarar Elias på?'],
    'Sara frågar om något har missats. Då kan gruppen rätta sammanfattningen, och ingen blir bortglömd.', { figure:TEMADAG }),
  V('Elias vill ha ett bordtennisbord. Amira vill ha en läshörna. Noah tror att båda får plats. Vilken sammanfattning är rättvis?', 'Vi har två förslag, och kanske får båda plats.',
    [['Vi är överens om bordet, och hörnan får vänta.','Vem har sagt att läshörnan ska vänta? Är alla tre med i sammanfattningen?'],
     ['Vi är helt oense, så vi måste börja om från början.','Vad säger Noah? Är alla tre med i sammanfattningen?']],
    ['Vad har var och en sagt?','Kontrollera varje alternativ: är någon bortglömd, eller är något tillagt?'],
    'Den rättvisa sammanfattningen har med båda förslagen och Noahs tanke, utan att välja sida.'),
  V('Gruppen ska prata om hur en bra studieplats ser ut. Vilken fråga öppnar samtalet bäst?', 'Vad behöver ni för att kunna läsa i lugn och ro?',
    [['Visst är det väl bäst att sitta i skolans bibliotek?','Vad vill den som frågar höra? Hur många olika svar bjuder frågan in till?'],
     ['Har alla läst det som vi hade i läxa till i dag?','Handlar det om studieplatsen? Hur långt blir svaret?']],
    ['Vilken fråga kan ge många olika svar?','Stryk den fråga som redan har ett svar inbyggt och den som handlar om annat.'],
    'En öppen fråga som håller sig till ämnet ger alla något att bidra med.'),
  V('De tre dragen ska göras under ett samtal. Vilken ordning är rimligast?', 'C – A – B',
    [['A – C – B','Kan någon ha varit tyst innan frågan är ställd?'],
     ['C – B – A','Är alla tankar med i sammanfattningen om någon får frågan efteråt?']],
    ['Vad behöver gruppen veta allra först?','När är det bäst att sammanfatta: före eller efter att alla har fått ordet?'],
    'Först öppnar man med frågan. Sedan bjuder man in, så att allas tankar kommer med när man sammanfattar.', { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Fråga den som inte har sagt något.','B: Säga vad gruppen har kommit fram till.','C: Säga frågan och be någon börja.']) }),
  V('Samtalsledaren har ställt frågan, men ingen säger något. Vad hjälper gruppen bäst?', 'Tänk en minut var. Prata sedan två och två.',
    [['Då säger jag vad jag tycker, så kan ni hålla med.','Hur många olika tankar kommer fram då?'],
     ['Då slutar vi här, för ingen verkar vilja prata.','Kan tystnaden bero på något annat? Vad kan göra starten mindre?']],
    ['Varför blir det ofta tyst direkt efter en fråga?','Vad gör det tryggare att säga något inför hela gruppen?'],
    'Med tid att tänka och en kompis att prova på först vågar fler säga något.'),
  V('Du är observatör och ska ge samtalsledaren ett tips. Vilket är mest användbart?', 'Du sammanfattade i slutet. Prova att göra det även i mitten.',
    [['Du var en bra ledare, och alla tyckte att det var roligt.','Vad kan ledaren göra annorlunda nästa gång efter att ha hört det?'],
     ['Du glömde något viktigt, men jag minns inte riktigt vad det var.','Går det att följa ett tips när man inte vet vad det gäller?']],
    ['Vad ska ledaren kunna göra nästa gång?','Ett bra tips säger vad som hände och vad man kan prova.'],
    'Tipset säger vad ledaren gjorde och vad som är nästa steg. Då går det att använda.'),
  V('Hur vet Sara att gruppen är överens på slutet?', 'Hiba och Omar säger ja till förslaget.',
    [['Elias är den som får sista ordet.','Räcker det att en person vill något? Vad säger de andra?'],
     ['Ingen har några fler förslag.','Kan man vara tyst och ändå tycka annorlunda? Vad säger de andra?']],
    ['Vad behöver man höra för att kunna säga ”vi är överens”?','Läs replikerna mellan Elias förslag och Saras avslutning.'],
    'Både Hiba och Omar säger att de håller med Elias. Därför kan Sara säga att gruppen är överens.', { figure:TEMADAG })
];

const S3 = [
  V('Samtalsledaren börjar så här: ”Jag tycker att vi ska grilla på avslutningen. Vad säger ni?” Vilken är risken?', 'Den som tycker annorlunda kanske inte säger det.',
    [['Gruppen får alldeles för många förslag att välja på.','Hur många förslag har kommit fram? Vad kan hända med dem som vill något annat?'],
     ['Ingen kan förstå vad samtalet ska handla om i dag.','Avslutningen nämns. Vad kan hända med dem som vill något annat?']],
    ['Vad händer med gruppen när ledaren tycker till allra först?','Tänk dig att du har ett annat förslag. Hur känns det att säga det nu?'],
    'Ledarens åsikt väger ofta tungt. Kommer den först kan andra låta bli att säga emot.'),
  V('Två i gruppen är oense: en vill ha musik under arbetet och en vill ha det tyst. Vad kan samtalsledaren säga för att komma vidare?', 'Ni vill båda kunna arbeta bra. Hur får vi ihop det?',
    [['Vi röstar nu direkt, så slipper vi prata mer om det här.','Får någon förklara sig då? Vad har de två gemensamt?'],
     ['Ni får lösa det själva sedan, för vi andra hinner inte.','Vad händer med gruppens fråga då? Vad har de två gemensamt?']],
    ['Vad vill båda egentligen uppnå?','Leta efter en replik som utgår från det gemensamma och ställer en öppen fråga.'],
    'Ledaren pekar på det gemensamma målet och bjuder in till en lösning, utan att ta parti.'),
  V('Varför säger Sara till Hiba: ”Det vill jag höra mer om på rasten”?', 'Så att Hiba inte ska känna sig avvisad',
    [['Så att alla får en paus mitt i samtalet','Tar gruppen paus? Vad hade hänt om Sara bara hade avbrutit?'],
     ['Så att film ska bli gruppens val till sist','Tar Sara ställning för filmen? Vad hade hänt om Sara bara hade avbrutit?']],
    ['Jämför med att bara säga: ”Det där hör inte hit.” Vad är skillnaden?','Tänk på hur orden känns för den som blir avbruten.'],
    'Sara för tillbaka samtalet till ämnet men visar samtidigt intresse. Då vågar Hiba fortsätta att vara med.', { figure:TEMADAG }),
  V('Vad är fel med samtalsledarens sammanfattning?', 'Omar har inte bestämt sig än.',
    [['Maja vill inte ha några växter.','Vad säger Maja före kommat? Vem har inte tagit ställning?'],
     ['Liam har hunnit ändra åsikt.','Hur många gånger talar Liam? Vem har inte tagit ställning?']],
    ['Ledaren säger ”alla”. Stämmer det?','Gå igenom en person i taget. Vad har var och en sagt?'],
    'Omar säger ”Jag vet inte riktigt än”. Då kan ledaren inte säga att alla vill. Majas villkor om vattningen borde också vara med.', { figure:VAXTER }),
  V('Amira säger: ”Grupparbeten blir ofta orättvisa.” Vilken följdfråga för samtalet framåt mest?', 'Vad är det som brukar göra dem orättvisa?',
    [['Tycker du alltså illa om alla grupparbeten?','Är det vad Amira sa? Hur långt blir svaret på en sådan fråga?'],
     ['Är det någon som vill byta till en ny fråga?','Får gruppen veta mer om Amiras tanke då?']],
    ['Vilken fråga bygger på det Amira just sa?','Välj en fråga som inte går att svara ja eller nej på.'],
    'Frågan är öppen och bygger på Amiras ord. Svaret ger gruppen något att arbeta vidare med.'),
  V('Gruppen frågar samtalsledaren: ”Får vi använda idrottshallen?” Ledaren vet inte. Vilket svar är bäst?', 'Det vet jag inte. Jag frågar läraren och säger till sedan.',
    [['Det får vi säkert, så vi planerar för hallen redan från nu.','Vad händer med planen om svaret blir nej?'],
     ['Den frågan hoppar vi över, för den är inte så viktig nu.','Kan gruppen planera utan att veta? Hur känns svaret för den som frågade?']],
    ['Måste en ledare kunna svara på allt?','Vilket svar är ärligt och hjälper samtidigt gruppen vidare?'],
    'Det är ärligt att säga att man inte vet. När ledaren tar reda på svaret kan gruppen lita på det.'),
  V('Gruppen har enats om vilken dag festen ska vara, men inte om platsen. Vilken avslutning passar bäst?', 'Dagen är klar. Om platsen har vi två förslag kvar.',
    [['Nu är vi överens om allting, så då är vi klara. Tack!','Stämmer det med vad gruppen har sagt om platsen?'],
     ['Vi kom inte fram till något, så vi får göra om samtalet.','Stämmer det med vad gruppen har sagt om dagen?']],
    ['Vad är gruppen överens om, och vad återstår?','En avslutning ska vara sann. Pröva varje alternativ mot frågan.'],
    'Avslutningen visar både vad som är bestämt och vad som är kvar. Man behöver inte vara överens om allt.'),
  V('Observatören har räknat hur många gånger var och en har talat: Elias 9, Hiba 8, Liam 1 och Maja 0. Vad bör samtalsledaren ändra först?', 'Bjuda in Liam och Maja tidigare',
    [['Be Elias och Hiba att vara helt tysta','Blir samtalet bättre utan deras tankar? Hur kan fler komma till tals?'],
     ['Avsluta samtalen efter kortare tid','Hinner fler prata om tiden blir kortare? Hur kan fler komma till tals?']],
    ['Vad visar siffrorna om hur ordet har fördelats?','Vilket av de fem dragen har ledaren använt för sällan?'],
    'Två personer har nästan inte talat. Ledaren behöver fördela ordet, till exempel genom att bjuda in tidigt.'),
  V('En deltagare säger: ”Det förslaget är ju helt dumt!” Vad kan samtalsledaren säga för att få fram ett argument?', 'Vad i förslaget tror du inte fungerar?',
    [['Be om ursäkt, annars får du gå härifrån.','Hur påverkar det samtalet? Får gruppen veta varför deltagaren är emot?'],
     ['Okej, då stryker vi det från vår lista.','Har gruppen hört något skäl? Får gruppen veta varför deltagaren är emot?']],
    ['Vad saknas i det deltagaren säger?','Hur kan ledaren göra om ett omdöme till ett skäl?'],
    'Frågan flyttar samtalet från ett omdöme till själva förslaget. Då kan gruppen bemöta ett argument.')
];

omrade({
  arskurs:8, amne:'svenska', omrade:'tala-lyssna-och-samtala', namn:'Tala, lyssna och samtala',
  vadKanDu:[
    { del:'svenska-ak8-debatt', spar:1, uppgift:D1[2] },
    { del:'svenska-ak8-leda-samtal', spar:1, uppgift:S1[1] },
    { del:'svenska-ak8-debatt', spar:2, uppgift:D2[3] },
    { del:'svenska-ak8-leda-samtal', spar:2, uppgift:S2[1] },
    { del:'svenska-ak8-debatt', spar:3, uppgift:D3[1] },
    { del:'svenska-ak8-leda-samtal', spar:3, uppgift:S3[4] }
  ],
  delar:{
    'svenska-ak8-debatt': {
      titel:'Debatten',
      forklaring:[
        'I en debatt försöker två lag övertyga publiken. Varje lag har en [[tes]] och [[argument]] som stöder den. Ett bra argument är [[hållbart]] och [[relevant]].',
        'I en [[replik]] ska man [[bemöta]] det andra laget: ”Ni säger att … men …”. Man angriper argumenten, aldrig personerna.',
        'Debatten avslutas med ett [[slutanförande]]. Där sammanfattar man sin tes och sina starkaste argument. Inga nya argument kommer där.'
      ],
      exempel:{ titel:'Exempel: Bemöt ett motargument', steg:[
        'Tesen är: Skolan ska ha en bytesdag för böcker.',
        'Motståndarna säger: ”Det blir stökigt i korridoren.”',
        'Upprepa argumentet kort: ”Ni säger att det blir stökigt …”',
        'Svara på just det: ”… men vi kan vara i matsalen, där det finns plats.”',
        'Knyt an till tesen: ”Därför vill vi ha en bytesdag.”' ] },
      ord:{
        'tes':'Det man vill få publiken att tycka.',
        'argument':'Ett skäl som stöder tesen.',
        'hållbart':'Argumentet stämmer och tål att granskas.',
        'relevant':'Argumentet handlar om just den fråga man debatterar.',
        'bemöta':'Svara på det andra lagets argument.',
        'replik':'Ett kort svar i en debatt.',
        'slutanförande':'Det sista talet, där man sammanfattar.'
      },
      antal:8,
      spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{
        uppgift:'Skriv ett debattinlägg som du kan säga högt på ungefär en minut. Välj en vardaglig skolfråga, till exempel vad som behövs på skolgården eller hur en temadag ska se ut. Skriv 6–10 meningar.',
        checklista:['Jag börjar med något som väcker intresse, till exempel en fråga.','Min tes är tydlig: ”Jag anser att …”','Jag har minst två argument.','Jag bemöter ett motargument: ”Någon kanske säger … men …”','Jag avslutar med att sammanfatta, och jag har läst inlägget högt.'],
        exempel:'Hur ofta har du letat efter någonstans att sitta på rasten? Jag anser att skolgården behöver fler bänkar.',
        modell:{
          1:'Hur ofta har du letat efter någonstans att sitta på rasten? Jag anser att skolgården behöver fler bänkar. Mitt första argument är att fler får plats att sitta och prata. Mitt andra argument är att det blir mindre trångt vid ingången. Någon kanske säger att bänkar tar plats, men de kan stå längs väggen. Sammanfattningsvis behöver vi fler bänkar, så att alla får en plats.',
          2:'Vad gör du när du har glömt din penna för tredje gången? Jag anser att varje klassrum ska ha en låda med saker att låna. För det första kommer lektionen i gång snabbare. I går väntade vi i flera minuter medan två elever letade efter suddgummin. För det andra slipper man störa grannen för att få låna. Någon kanske säger att sakerna försvinner, men då kan man skriva sitt namn på en lista. Listan tar några sekunder att fylla i. Sammanfattningsvis ger en enkel låda oss mer tid till det vi är här för.',
          3:'Tänk dig att du får välja vad du vill lära dig en hel förmiddag. Vad skulle du välja? Jag anser att elever ska få hålla i passen på nästa temadag. Det viktigaste argumentet är att man lär sig mycket av att förklara för andra. När vi visade tvåorna hur man gör en stoppfilm upptäckte vi vad vi själva inte hade förstått. Dessutom blir utbudet större, eftersom vi tillsammans kan saker som inte finns på schemat. Någon kanske säger att kvaliteten blir ojämn. Det är en rimlig invändning, men om varje grupp visar sin plan för en lärare i förväg går det att rätta till. Sammanfattningsvis lär sig både den som håller i passet och den som deltar. Låt oss prova en förmiddag!'
        }
      }
    },
    'svenska-ak8-leda-samtal': {
      titel:'Leda ett samtal',
      forklaring:[
        'En [[samtalsledare]] hjälper gruppen att prata om samma sak och ser till att alla kan komma till tals. Det görs med fem drag: öppna, bjuda in, hålla ämnet, sammanfatta och avsluta.',
        'Att [[bjuda in]] är att fråga den som inte har sagt något. Man bjuder in, men ingen tvingas prata.',
        'När samtalet glider i väg för ledaren det tillbaka till frågan. Då och då behöver ledaren [[sammanfatta]] och fråga om något har missats.',
        'Samtalsledaren lyssnar mer än hen pratar och är [[neutral]]: gruppen bestämmer själv vad den tycker.'
      ],
      exempel:{ titel:'Exempel: Fem drag i ett samtal', steg:[
        'Öppna: ”Dagens fråga är vad vi ska ha på väggen i klassrummet. Vem vill börja?”',
        'Bjuda in: ”Liam, vad tänker du? Du får vänta om du vill.”',
        'Hålla ämnet: ”Det var intressant. Nu går vi tillbaka till väggen.”',
        'Sammanfatta: ”Så hittills har vi sagt karta och egna bilder.”',
        'Avsluta: ”Tiden är snart slut. Vad är vi överens om?”' ] },
      ord:{
        'samtalsledare':'Den som leder samtalet och fördelar ordet.',
        'bjuda in':'Fråga någon som inte har sagt något om hen vill säga något.',
        'sammanfatta':'Säga kort vad gruppen har sagt.',
        'neutral':'Inte ta ställning för någon sida.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Du ska leda ett samtal om frågan: Vad ska finnas i klassens spellåda? Skriv fem repliker som du kan säga, en för varje drag: öppna, bjuda in, hålla ämnet, sammanfatta och avsluta. Hitta på namn och förslag.',
        checklista:['Jag har fem repliker, en för varje drag.','Varje replik börjar på en ny rad med talstreck.','Den jag bjuder in får ett val att vänta eller säga pass.','Sammanfattningen säger vad gruppen tycker, inte vad jag tycker.','Avslutningen visar vad gruppen är överens om eller frågar efter det.'],
        exempel:'– Dagens fråga är vad som ska finnas i klassens spellåda. Vem vill börja?',
        modell:{
          1:'– Dagens fråga är vad som ska finnas i klassens spellåda. Vem vill börja?\n– Hiba, vad tänker du? Du får vänta om du vill.\n– Vi går tillbaka till spellådan.\n– Så hittills har vi sagt kortlek och schack.\n– Tiden är slut. Är vi överens om de två?',
          2:'– I dag ska vi komma fram till vad som ska finnas i klassens spellåda. Vem har ett första förslag?\n– Noah, vill du lägga till något? Det går bra att säga pass.\n– Det låter som en rolig resa, men nu går vi tillbaka till spellådan.\n– Så hittills har vi kortlek, schack och ett frågespel. Har jag missat något?\n– Vi har en minut kvar. Vi är överens om kortlek och schack, och frågespelet får vi fundera mer på.',
          3:'– Klassen ska få en spellåda. Vår fråga är vad som ska finnas i den för att många ska vilja använda den. Tänk en halv minut, sedan börjar den som vill.\n– Maja, du antecknade något förut. Vill du berätta, eller vill du vänta en stund?\n– Turneringen får gärna bli en egen fråga nästa vecka. Vad säger ni om själva lådan?\n– Om jag har förstått er rätt vill några ha snabba spel för rasten, och andra vill ha spel för hela gruppen. Stämmer det, eller har jag missat något?\n– Då avslutar vi. Ni är överens om två snabba spel. Om det större spelet finns det två förslag, och båda går vidare till klassen.'
        }
      }
    }
  }
});
})();
/* === SLUT: tala-lyssna-och-samtala === */

/* === OMRÅDE: texter === */
/* === OMRÅDE: texter === */
/* Dikterna av Edith Södergran (1916) och Gustaf Fröding (1891) är fria från upphovsrätt och ordagranna efter Wikisource. Övriga berättelser, dikter och argumenterande texter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Vad handlar det egentligen om? (svenska-ak8-tema-i-litteraturen) ---------- */
const HYLLA = FIG.lastext('Hyllan', [
  '– Jag klarar det själv, sa Hiba och bar in brädorna på rummet.',
  'Morfar stod kvar i dörren en stund med skruvmejseln i handen. Sedan gick han.',
  'Den första kvällen föll hyllan ihop. Den andra kvällen lutade den.',
  '– Jag klarar det själv, sa Hiba när morfar tittade in.',
  'Den tredje kvällen låg en skruv kvar på golvet. Hiba vände på ritningen, men det hjälpte inte. Till slut tog Hiba skruven och gick ut i köket.',
  '– Vet du var den här ska sitta?',
  'Morfar satte på sig glasögonen. De byggde tills det blev mörkt. Ibland höll Hiba i brädan, ibland morfar.',
  'Hyllan lutade fortfarande lite. Men när någon frågade vem som hade byggt den svarade Hiba:',
  '– Det gjorde vi.']);
const VASKA = FIG.lastext('Längst ner i väskan', [
  '– Vad gör du på helgerna? frågade någon den första dagen i den nya skolan.',
  '– Inget särskilt, sa Noah. Kikaren låg längst ner i väskan, under gympakläderna.',
  'På friluftsdagen stannade klassen vid en sjö. En stor fågel seglade över vattnet.',
  '– En mås! ropade Ali.',
  'Noah öppnade munnen och stängde den igen. Då dök fågeln rakt ner och kom upp med en fisk.',
  '– Det är en fiskgjuse, sa Noah.',
  'Det blev tyst. Noah kände hur det hettade i ansiktet.',
  '– Hur vet du det? frågade Ali.',
  'Noah grävde fram kikaren.',
  '– Vill du se?',
  'På bussen hem låg kikaren överst.']);
const HT = { instr:'Skilj på handling och tema.' };

const T1 = [
  V('Vad menas med temat i en berättelse?', 'Det som berättelsen egentligen handlar om',
    [['Det som händer från början till slutet av berättelsen','Det kallas handling. Vad finns under ytan?'],['Platsen och tiden där berättelsen utspelar sig','Det kallas miljö. Vad finns under ytan?']],
    ['Tänk på ett isberg. Vad syns, och vad finns under ytan?','Temat är en tanke om livet som gäller fler än personerna i texten.'],
    'Temat är det som finns under ytan: en tanke om livet. Det som händer kallas handling.'),
  V('Vilken mening beskriver handlingen i ”Hyllan”?', 'Hiba bygger en hylla på sitt rum.',
    [['Man behöver inte klara allt ensam.','Nämns någon person eller händelse? Vad är det som händer i texten?'],['Det kan ta tid att be om hjälp.','Gäller det bara den här berättelsen, eller människor i allmänhet? Vad är det som händer i texten?']],
    ['Vad skulle du kunna se om berättelsen var en film?','Handlingen är det som händer. Leta efter en person som gör något.'],
    'Handlingen är det som händer: Hiba bygger en hylla. De andra meningarna är tankar om livet, alltså teman.', { ...HT, figure:HYLLA }),
  V('Vilken mening är ett tema i ”Längst ner i väskan”?', 'Det krävs mod för att visa vem man är.',
    [['Noah börjar i en ny skola och träffar Ali.','Är det något som händer, eller en tanke om livet?'],['Klassen ser en stor fågel vid en sjö.','Är det något som händer, eller en tanke om livet?']],
    ['Vilken mening skulle kunna gälla även dig eller någon annan?','Ett tema nämner oftast inte personerna. Vilken mening passar in på det?'],
    'Meningen är en tanke om livet och gäller fler än Noah. De andra berättar vad som händer.', { ...HT, figure:VASKA }),
  V('Vad vill Hiba i början av berättelsen?', 'Bygga hyllan utan hjälp',
    [['Slippa ha en hylla på rummet','Vad bär Hiba in på rummet? Vad säger Hiba till morfar?'],['Lära morfar att läsa ritningar','Vem är det som erbjuder hjälp i dörren? Vad svarar Hiba?']],
    ['Vad säger Hiba två gånger?','Läs den första repliken. Vad säger den om vad Hiba vill?'],
    'Hiba säger: ”Jag klarar det själv.” Det Hiba vill i början är en ledtråd till temat, eftersom det förändras.', { figure:HYLLA }),
  V('Vilket föremål kommer tillbaka flera gånger och är en ledtråd till temat?', 'Kikaren',
    [['Bussen','Hur många gånger nämns bussen? Vad finns med både i början och i slutet?'],['Fisken','Hur många gånger nämns fisken? Vad finns med både i början och i slutet?'],['Gympakläderna','Hur många gånger nämns kläderna? Vad finns med både i början och i slutet?']],
    ['Vad nämns både i början och i slutet?','Leta efter något som byter plats under berättelsen.'],
    'Kikaren är gömd i början, tas fram vid sjön och ligger överst i slutet. Det som upprepas är ofta en ledtråd till temat.', { figure:VASKA }),
  V('Vad har förändrats för Noah i slutet?', 'Noah gömmer inte sitt intresse längre.',
    [['Noah har slutat att intressera sig för fåglar.','Vad gör Noah med kikaren vid sjön? Var ligger den på bussen?'],['Noah har bestämt sig för att byta skola igen.','Står det något om det? Jämför kikarens plats i början och i slutet.']],
    ['Hur svarar Noah på frågan om helgerna i början?','Jämför var kikaren ligger i början och i slutet. Vad kan det betyda?'],
    'I början säger Noah ”Inget särskilt” och gömmer kikaren. I slutet får den ligga så att alla ser den.', { figure:VASKA }),
  V('En fabel: Haren är snabb men lägger sig och vilar. Sköldpaddan går långsamt hela vägen och vinner loppet. Vad är temat?', 'Den som inte ger upp kan nå långt.',
    [['Haren lägger sig och vilar mitt i loppet.','Det är något som händer. Vad vill fabeln säga om livet?'],['Sköldpaddan kommer före haren i mål.','Det är något som händer. Vad vill fabeln säga om livet?']],
    ['Vad kan människor lära sig av fabeln?','Ett tema gäller fler än djuren i berättelsen.'],
    'Fabeln handlar på ytan om ett lopp. Under ytan handlar den om att inte ge upp, och det gäller alla.', HT),
  V('Vad är ett belägg?', 'Ett ställe i texten som stöder din tolkning',
    [['En gissning om vad som händer efter slutet','Kan en gissning visa att du har rätt? Var hittar du stöd?'],['En kort sammanfattning av hela berättelsen','En sammanfattning berättar vad som händer. Hur visar du att en tolkning stämmer?']],
    ['Hur kan du visa för en kompis att din tolkning stämmer?','Tänk på hur du fortsätter meningen: ”Det märks när …”'],
    'Ett belägg är ett ställe i texten som visar att din tolkning stämmer. Du kan peka på det.'),
  V('Temat är att våga be om hjälp. Vilket ställe i texten visar det bäst?', 'Hiba tar med sig skruven ut i köket.',
    [['Hiba bär in brädorna på rummet.','Vad säger Hiba just då? Är det att be om hjälp?'],['Hiba vänder på ritningen.','Försöker Hiba själv då, eller frågar Hiba någon?']],
    ['När förändras det som Hiba gör?','Vem finns i närheten vid varje ställe, och vad vill Hiba då?'],
    'Hiba går ut i köket för att fråga morfar om skruven. Där vågar Hiba be om hjälp.', { instr:'Välj det bästa belägget.', figure:HYLLA })
];

const T2 = [
  V('En elev skriver: ”Temat är Hibas hylla.” Vilken mening om livet passar bättre som tema?', 'Man kan vinna på att släppa in andra.',
    [['Hiba får till slut hjälp av sin morfar.','Nämns en person ur texten? Hur kan meningen gälla fler?'],['Den som bygger själv får bäst resultat.','Hur går det för Hiba de första kvällarna? Stämmer meningen med slutet?']],
    ['Kan meningen gälla någon som aldrig har byggt en hylla?','Pröva varje mening mot slutet av berättelsen. Får den stöd där?'],
    'Meningen gäller fler än Hiba och får stöd av slutet, där de bygger tillsammans.', { figure:HYLLA }),
  V('Varför svarar Noah ”Inget särskilt” på frågan om helgerna?', 'Noah är osäker på vad de andra ska tycka.',
    [['Noah har inget intresse att berätta om.','Vad ligger i väskan? Vad vet Noah om fåglar?'],['Noah har inte hört vad frågan gällde.','Passar svaret till frågan? Vad står det direkt efter svaret?']],
    ['Vad får läsaren veta direkt efter svaret?','Svaret står mellan raderna. Vilken dag är det, och hur kan det kännas?'],
    'Noah är ny i skolan och har gömt kikaren. Vi förstår mellan raderna att Noah inte vågar berätta än.', { figure:VASKA }),
  V('Vilket ställe är det bästa belägget för att det krävdes mod att säga vad fågeln hette?', '”Noah kände hur det hettade i ansiktet.”',
    [['”En stor fågel seglade över vattnet.”','Vad berättar den meningen om Noah? Var märks det hur Noah känner sig?'],['”På friluftsdagen stannade klassen vid en sjö.”','Vad berättar den meningen om Noah? Var märks det hur Noah känner sig?']],
    ['Hur märks det på en person att något känns modigt?','Leta efter ett ställe där Noahs känsla syns i kroppen.'],
    'När alla blir tysta hettar det i ansiktet på Noah. Det visar att det kändes nervöst att säga vad fågeln hette. Därför är det ett belägg för mod.', { instr:'Välj det bästa belägget.', figure:VASKA }),
  V('Hur kan titeln ”Längst ner i väskan” hänga ihop med temat?', 'Den visar att Noah döljer en del av sig själv.',
    [['Den visar att Noah är slarvig med sina saker.','Ligger kikaren där av misstag? Vad skulle Noah kunna vilja undvika?'],['Den visar att Noah längtar tillbaka till sin gamla skola.','Står det något om den gamla skolan? Vad är det som ligger längst ner?']],
    ['Vad ligger längst ner i väskan, och varför just där?','Vad säger kikaren om vem Noah är?'],
    'Kikaren hör ihop med Noahs intresse. Att den ligger längst ner visar att Noah gömmer något av sig själv.', { figure:VASKA }),
  V('Ett tema kan också skrivas som ett enda ord. Vilket ord passar inte som tema till ”Hyllan”?', 'Avundsjuka',
    [['Samarbete','Vad gör Hiba och morfar den tredje kvällen? Vilket ord saknar stöd i texten?'],['Stolthet','Vad kan ligga bakom ”Jag klarar det själv”? Vilket ord saknar stöd i texten?'],['Envishet','Hur många kvällar försöker Hiba? Vilket ord saknar stöd i texten?']],
    ['Vilka av orden kan du hitta ett belägg för?','Pröva: ”Det märks när …” Vilket ord går det inte att fortsätta med?'],
    'Ingen i texten vill ha något som en annan har. För samarbete, stolthet och envishet finns det belägg.', { instr:'Välj det ord som saknar stöd i texten.', figure:HYLLA }),
  V('Vad visar det att Hiba svarar ”Det gjorde vi” i slutet?', 'Hiba är nöjd med att ha gjort det ihop.',
    [['Hiba har glömt vem som byggde hyllan.','Hur nyligen byggde de? Jämför med vad Hiba säger i början.'],['Hiba tycker att morfar gjorde allt arbete.','Vilka ingår i ”vi”? Jämför med vad Hiba säger i början.']],
    ['Vilket ord i Hibas första replik är motsatsen till ”vi”?','Vad har förändrats mellan den första och den sista repliken?'],
    'I början säger Hiba ”själv”, i slutet ”vi”. Förändringen visar temat: det kan vara bra att göra saker tillsammans.', { figure:HYLLA }),
  V('En elev skriver: ”Temat är att våga visa vem man är.” Vilken fortsättning ger ett belägg?', 'Det märks när Noah gräver fram kikaren.',
    [['Det märks eftersom jag känner likadant.','Hittar läsaren det i berättelsen? Vad behöver ett belägg peka på?'],['Det märks för att texten är välskriven.','Vilket ställe i berättelsen handlar det om? Vad behöver ett belägg peka på?']],
    ['Var ska ett belägg komma ifrån?','Vilken fortsättning kan en kompis kontrollera genom att läsa berättelsen?'],
    'Ett belägg pekar på ett ställe i texten. När Noah gräver fram kikaren visar Noah sitt intresse för de andra.'),
  V('Sara tycker att ”Hyllan” handlar om att våga be om hjälp. Omar tycker att den handlar om att misslyckas och försöka igen. Vem har rätt?', 'Båda kan ha rätt om de visar belägg.',
    [['Bara en av dem, för en text har ett enda tema.','Finns det ställen i texten som stöder både Sara och Omar?'],['Ingen av dem, för temat står inte i texten.','Hur kan man visa ett tema som inte står rakt ut?']],
    ['Kan en berättelse ha flera teman?','Leta efter ett ställe som stöder Sara och ett som stöder Omar.'],
    'En berättelse kan ha flera teman. Sara kan peka på skruven i köket och Omar på hyllan som faller ihop och byggs igen.', { figure:HYLLA }),
  V('Vad händer med repliken ”Jag klarar det själv” under berättelsen?', 'Den byts ut mot en fråga till morfar.',
    [['Den sägs av morfar den andra kvällen.','Vem säger den när morfar tittar in? Vad säger Hiba den tredje kvällen?'],['Den upprepas varje kväll ända till slutet.','Vad säger Hiba den tredje kvällen, i köket?']],
    ['Hur många gånger säger Hiba repliken?','Jämför vad Hiba säger till morfar den andra och den tredje kvällen.'],
    'Hiba säger repliken två gånger. Den tredje kvällen frågar Hiba i stället morfar om skruven. Där blir förändringen tydlig.', { figure:HYLLA })
];

const T3 = [
  V('Hyllan lutar fortfarande i slutet. Hur kan det hänga ihop med temat?', 'Att göra det ihop är viktigare än att det blir perfekt.',
    [['Det hade blivit bättre om Hiba hade fortsatt på egen hand.','Hur gick det de två första kvällarna? Vad tycker Hiba i slutet?'],['Det är bättre att köpa färdigt än att bygga saker hemma.','Säger någon det i texten? Hur låter Hiba i den sista repliken?']],
    ['Hur reagerar Hiba på att hyllan lutar?','Vad har Hiba fått, om inte en rak hylla?'],
    'Hyllan är inte perfekt, men Hiba säger stolt ”Det gjorde vi”. Detaljen visar att gemenskapen är det viktiga.', { figure:HYLLA }),
  V('Vilket tema kan båda berättelserna ha?', 'Något bra kan hända när man släpper in andra.',
    [['Den som är skicklig behöver aldrig någon hjälp.','Hur går det för Hiba på egen hand? Vad händer när Noah tar fram kikaren?'],['Det är säkrast att inte berätta vad man tycker om.','Så tänker kanske Noah i början. Vad händer sedan?']],
    ['Vad gör både Hiba och Noah mot slutet som de inte gjorde i början?','Ett gemensamt tema måste stämma med båda sluten.'],
    'Hiba släpper in morfar i bygget, och Noah visar Ali sin kikare. I båda fallen blir det bättre än förut.',
    { figure:FIG.lastext('Två berättelser i korthet', ['Hyllan: Hiba vill bygga en hylla själv, men det går inte. Till slut frågar Hiba morfar, och de bygger klart tillsammans. Hiba är stolt.', 'Längst ner i väskan: Noah gömmer sin kikare i den nya skolan. När klassen ser en stor fågel berättar Noah vad den heter, och Ali får titta i kikaren.']) }),
  V('En elev skriver: ”Temat är mod. Det märks när fågeln dyker efter fisken.” Varför är belägget svagt?', 'Det visar inget om Noahs mod.',
    [['Det står för tidigt i berättelsen.','Spelar det någon roll var i texten ett belägg står? Vems mod gäller temat?'],['Det är inte skrivet som ett citat.','Måste ett belägg vara ett citat? Vems mod gäller temat?']],
    ['Vem är det som är modig i berättelsen?','Ett belägg behöver hänga ihop med temat. Vad säger fågelns dykning om temat?'],
    'Fågeln dyker för att den fiskar. Ett starkare belägg är att Noah först stänger munnen men sedan ändå säger vad fågeln heter.', { figure:VASKA }),
  V('Den sista meningen är ”På bussen hem låg kikaren överst.” Hur hänger den ihop med början?', 'Det som var gömt får nu synas.',
    [['Det som var borta har kommit tillbaka.','Var kikaren borta, eller visste Noah var den låg?'],['Det som var viktigt har blivit glömt.','Vad har Noah gjort med kikaren under dagen? Var ligger den nu?']],
    ['Var låg kikaren i början, och varför?','Berättelsen säger inte rakt ut vad Noah känner. Vad berättar kikarens plats?'],
    'Kikaren flyttar från botten av väskan till toppen. Den visar att Noah vågar visa sitt intresse.', { figure:VASKA }),
  V('Vilken temamening är mest träffande för ”Längst ner i väskan”?', 'Den som vågar visa sitt intresse kan få kontakt med andra.',
    [['Livet är fullt av överraskningar, och det gäller att vara beredd på allt.','Skulle meningen kunna passa till nästan vilken berättelse som helst? Vad är speciellt med den här?'],['Man ska alltid ha med sig en kikare när klassen har friluftsdag.','Är det en tanke om livet eller ett praktiskt råd?']],
    ['Ett tema får inte vara för allmänt och inte för smalt. Vad betyder det?','Vad leder det till att Noah berättar om fågeln? Vilken mening fångar det?'],
    'Meningen gäller fler än Noah men stämmer ändå med just den här berättelsen: Noah visar kikaren, och Ali blir intresserad.', { figure:VASKA }),
  V('Vilken ändring skulle ge ”Hyllan” ett annat tema?', 'Hiba skickar iväg morfar och lyckas ensam.',
    [['Hiba och morfar bygger klart redan samma eftermiddag.','Tiden ändras. Ändras också det som berättelsen säger om att be om hjälp?'],['Hiba och morfar bygger ett bord i stället för en hylla.','Föremålet ändras. Ändras också det som berättelsen säger om att be om hjälp?']],
    ['Vilken förändring i berättelsen bär temat?','Pröva att skriva en ny temamening efter varje ändring. När blir den annorlunda?'],
    'Om Hiba lyckas ensam handlar berättelsen i stället om att lita på sig själv. De andra ändringarna rör bara handlingen.', { figure:HYLLA }),
  V('Någon tycker att ett tema i berättelsen är nyfikenhet. Vilket ställe stöder det bäst?', '”Hur vet du det? frågade Ali.”',
    [['”En mås! ropade Ali.”','Undrar Ali något där, eller tror Ali sig veta?'],['”Inget särskilt, sa Noah.”','Öppnar det svaret för ett samtal, eller stänger det?']],
    ['Vad gör en person som är nyfiken?','Leta efter en replik där någon vill veta mer.'],
    'Ali ställer en fråga i stället för att skratta eller säga emot. Nyfikenheten gör att Noah vågar visa kikaren.', { instr:'Välj det bästa belägget.', figure:VASKA }),
  V('En elev tror att temat är ”Vuxna vet alltid bäst”. Vad i texten talar emot det?', 'Hyllan lutar även när morfar har hjälpt till.',
    [['Morfar tar på sig glasögonen innan de bygger.','Säger glasögonen något om vem som vet bäst? Hur blir resultatet?'],['Morfar står kvar i dörren en stund i början.','Säger det något om vem som vet bäst? Hur blir resultatet?']],
    ['En tolkning måste stämma med hela texten. Var stämmer den inte?','Hur fördelas arbetet, och hur blir hyllan?'],
    'Morfar löser inte allt. De turas om att hålla i brädan, och hyllan lutar ändå lite. Det viktiga är att de är två.', { figure:HYLLA }),
  V('Morfar står kvar i dörren med skruvmejseln i handen och går sedan. Vad säger det mellan raderna?', 'Morfar vill hjälpa till men respekterar Hibas svar.',
    [['Morfar är besviken och tänker inte hjälpa till mer.','Vad gör morfar den andra och den tredje kvällen?'],['Morfar har bråttom till något annat som ska byggas.','Står det att morfar har bråttom? Varför stannar han en stund?']],
    ['Varför har morfar skruvmejseln i handen?','Lägg ihop det med vad morfar gör den andra och den tredje kvällen.'],
    'Skruvmejseln visar att morfar är beredd att hjälpa till. Att han går visar att Hiba får bestämma. Hjälpen finns där när Hiba frågar.', { figure:HYLLA })
];

/* ---------- Del 2: Argumenterande text (svenska-ak8-argumenterande-text) ---------- */
const TAK = FIG.lastext('Bygg ett tak på skolgården', [
  '(1) När det regnar trängs hela skolan i en enda korridor. Så behöver det inte vara. Jag anser att skolan borde bygga ett tak över en del av skolgården.',
  '(2) För det första skulle fler vilja gå ut. Förra veckan regnade det tre dagar, och då stannade nästan alla i min klass inne.',
  '(3) Dessutom skulle det bli lugnare inomhus. När alla är i korridoren samtidigt går det knappt att höra vad en kompis säger.',
  '(4) Visserligen kostar ett tak pengar. Men det håller i många år, och hela skolan har nytta av det.',
  '(5) Därför borde skolan bygga ett tak på skolgården. Då kan vi ha rast utomhus i alla väder.',
  'Omar, 8C']);

const A1 = [
  V('Vad är en tes?', 'Åsikten som texten vill övertyga läsaren om',
    [['Frågan som texten undersöker från flera olika håll','Vilken sorts text undersöker en fråga? Vad vill en argumenterande text?'],['Skälen som texten räknar upp i de mittersta styckena','Skälen kallas argument. Vad är det de ska stödja?']],
    ['Vad vill den som skriver att läsaren ska tycka?','En argumenterande text har en huvudåsikt. Allt annat i texten stöder den.'],
    'Tesen är textens huvudåsikt, det du vill att läsaren ska tycka. Argumenten är skälen för den.'),
  V('Vilken mening fungerar bäst som tes?', 'Skolan borde starta en skoltidning.',
    [['Vad tycker ni om skoltidningar?','Får läsaren veta vad skribenten tycker?'],['Det finns skolor som har en skoltidning.','Är det en åsikt eller något som går att kontrollera?']],
    ['Vilken mening kan någon hålla med om eller säga emot?','Leta efter ett ord som visar vad skribenten vill.'],
    'Meningen är en tydlig åsikt, och ordet ”borde” visar vad skribenten vill. De andra är en fråga och ett faktum.'),
  () => numQ({ instr:'Skriv styckets nummer.', prompt:'I vilket stycke tar Omar upp ett motargument?', answer:4, figure:TAK,
    wrongs:[[1,'Där säger Omar sin åsikt. Var tar Omar upp något som talar emot?'],[2,'Där finns ett skäl för taket. Var tar Omar upp något som talar emot?'],[3,'Där finns ett skäl för taket. Var tar Omar upp något som talar emot?'],[5,'Där kommer åsikten tillbaka. Var tar Omar upp något som talar emot?']],
    hints:['Vad kan den som inte vill ha ett tak säga?','Titta på det första ordet i varje stycke. Vilket ord brukar visa att man ger den andra sidan lite rätt?'],
    solution:'I stycke 4 skriver Omar ”Visserligen kostar ett tak pengar”. Det talar emot taket, och sedan bemöter Omar det.' }),
  V('Vad är Omars tes?', 'Skolgården borde få ett tak.',
    [['Korridoren borde bli större.','Omar skriver om trängseln, men vilken lösning vill Omar ha?'],['Eleverna borde vara inne när det regnar.','Vill Omar att fler ska vara inne eller ute?']],
    ['Vad vill Omar att läsaren ska tycka?','Tesen brukar stå tidigt i texten. Säg den med egna ord.'],
    'I stycke 1 skriver Omar: ”Jag anser att skolan borde bygga ett tak över en del av skolgården.” Det är tesen.', { figure:TAK }),
  V('Tesen är: ”Skolan borde starta en skoltidning.” Vilken mening är ett motargument?', 'Det tar mycket tid att göra en tidning.',
    [['Fler elever får chansen att skriva för andra.','Stöder det tesen eller talar det emot den?'],['Alla får veta vad som händer på skolan.','Stöder det tesen eller talar det emot den?']],
    ['Vad kan någon säga som inte håller med?','Fråga dig vid varje mening: är det bra eller mindre bra med en tidning enligt den?'],
    'Att tidningen tar tid talar emot tesen. De andra meningarna är argument för.'),
  V('Vilket uttryck passar bäst i början av det första argumentet?', 'För det första',
    [['Sammanfattningsvis','Var i texten sammanfattar man? Var står det första argumentet?'],['Visserligen','Det ordet inleder ofta ett motargument. Vad ska inledas här?']],
    ['Hur kan läsaren förstå att det kommer fler argument sedan?','Nästa argument kan börja med ”dessutom”. Vad passar före det?'],
    '”För det första” visar att det första av flera argument kommer.', { instr:'Välj rätt sambandsord.' }),
  V('Vilket ord passar i luckan? ”Många hinner inte låna böcker på rasten. ___ borde biblioteket ha öppet efter skolan.”', 'Därför',
    [['Till exempel','Är den andra meningen ett exempel, eller något som följer av den första?'],['Trots det','Går den andra meningen emot den första, eller följer den av den?']],
    ['Hur hänger den andra meningen ihop med den första?','Den första meningen är ett skäl. Vad är den andra?'],
    'Den första meningen är skälet, och den andra är det man vill. ”Därför” visar den kopplingen.', { instr:'Välj rätt sambandsord.' }),
  V('Vad gör stycke 5 i texten?', 'Det säger tesen igen.',
    [['Det ger ett nytt argument med stöd.','Jämför med stycke 1. Är det viktigaste i stycke 5 nytt?'],['Det tar upp vad andra kan tycka.','Var i texten tar Omar upp den andra sidan? Vad vill Omar säga i stycke 5?']],
    ['Var i texten står stycket, och vad behöver läsaren minnas?','Jämför stycke 5 med stycke 1. Vad känner du igen?'],
    'Avslutningen upprepar tesen, så att läsaren minns vad Omar vill. Den visar också vad skolan vinner.', { figure:TAK }),
  V('Ett argument behöver stöd. Vad ger stöd åt argumentet att fler skulle vilja gå ut?', 'Att nästan alla stannade inne när det regnade förra veckan',
    [['Att skolan borde bygga ett tak över en del av skolgården','Det är det Omar vill. Vad visar att regnet påverkar eleverna?'],['Att ett tak kostar pengar men håller i många år framåt','Det hör till motargumentet. Vad visar att regnet påverkar eleverna?']],
    ['Vilket stycke handlar om att fler skulle gå ut?','Stöd kan vara ett exempel, en förklaring eller fakta. Leta i samma stycke som argumentet.'],
    'I stycke 2 kommer ett exempel från förra veckan direkt efter argumentet. Exemplet är stödet.', { figure:TAK })
];

const A2 = [
  V('Någon säger: ”Ingen har tid att göra en skoltidning.” Vilket bemötande är bäst?', 'Visserligen tar det tid, men flera klasser kan dela på arbetet.',
    [['Det är helt fel, för alla på skolan har hur mycket tid som helst.','Stämmer det? Hur kan man ta motargumentet på allvar?'],['Den som säger så har nog aldrig ens försökt läsa en riktig tidning.','Handlar det om tidningen eller om personen? Hur kan man svara på själva saken?']],
    ['Vad innebär det att ta ett motargument på allvar?','Ett bra bemötande erkänner det som stämmer. Vad gör det sedan?'],
    'Bemötandet erkänner att det tar tid och visar en lösning. De andra överdriver eller angriper personen.'),
  V('Tesen är: ”Biblioteket borde ha öppet efter skolan.” Vilket argument handlar om frågan?', 'Då får fler en lugn plats att läsa på.',
    [['Böckerna står sorterade efter författare.','Blir det ett skäl att ha öppet längre?'],['Många filmer bygger på kända böcker.','Vad har det med öppettiderna att göra?']],
    ['Vilken mening svarar på frågan varför?','Sätt ”eftersom” mellan tesen och varje mening. När blir det ett skäl?'],
    'En lugn plats att läsa på är ett skäl att ha öppet längre. De andra kan vara sanna men är inte relevanta.'),
  V('I vilken ordning ska delarna stå i en argumenterande text?', 'B – E – C – A – D',
    [['B – A – D – E – C','Vad är D för del? Vad ska komma före den?'],['E – C – B – A – D','Vad behöver läsaren veta innan argumenten kommer?']],
    ['Vilken del säger vad skribenten vill?','Titta på det första ordet i varje del. Vilket ord visar att något läggs till, och vilket visar att texten ska knytas ihop?'],
    'Tesen (B) kommer först, sedan två argument (E och C), motargumentet som bemöts (A) och sist avslutningen (D).',
    { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Visserligen måste någon vattna, men det kan vi turas om med.', 'B: Jag anser att varje klassrum borde ha växter.', 'C: Dessutom lär vi oss att ta hand om något.', 'D: Därför borde skolan köpa växter till alla klassrum.', 'E: För det första blir klassrummet trevligare att vara i.']) }),
  V('Vilket ord passar i luckan? ”___ kostar nya spel pengar, men de räcker i flera år.”', 'Visserligen',
    [['Dessutom','Det ordet lägger till något. Vad gör ”men” längre fram i meningen?'],['Därför','Det ordet visar en följd. Vad gör ”men” längre fram i meningen?']],
    ['Vad gör skribenten först: håller med om något eller säger emot?','Leta efter ett ord som ofta hör ihop med ”men”.'],
    '”Visserligen … men …” används när du först erkänner ett motargument och sedan bemöter det.', { instr:'Välj rätt sambandsord.' }),
  V('Argumentet är: ”Med spel på rasten kan fler vara med.” Vilken mening ger bäst stöd?', 'Till exempel kan sex elever spela samma brädspel.',
    [['Jag tycker verkligen att spel på rasten är jätteroligt.','Visar det att fler kan vara med? Vad kan stöd vara?'],['Med spel kan det alltså vara fler som är med på rasten.','Säger meningen något nytt? Vad kan stöd vara?']],
    ['Hur vet läsaren att argumentet stämmer?','Stöd är ett exempel, en förklaring eller fakta. Vilken mening ger något av det?'],
    'Meningen ger ett konkret exempel på hur fler kan vara med. De andra är en åsikt och en upprepning.'),
  V('Tesen är: ”Skolan borde starta en skoltidning.” Vilken avslutning är starkast?', 'Därför borde skolan starta en tidning. Då får fler röster höras.',
    [['Det var allt jag hade att säga om tidningar. Tack för att du läste.','Vad minns läsaren efteråt? Får läsaren veta vad skribenten vill?'],['Dessutom kan tidningen ha korsord. Den kan också ha serier och tips.','Är det en avslutning eller fler argument?']],
    ['Vad ska läsaren minnas när texten är slut?','Avslutningen hör ihop med inledningen. Vad kommer tillbaka?'],
    'Avslutningen säger tesen igen och visar vad skolan vinner. Nya argument hör hemma tidigare i texten.'),
  V('Omar vill att den första meningen ska väcka läsarens intresse. Vilken passar bäst till texten om taket?', 'Har du försökt prata i en full korridor?',
    [['Den här texten skrev jag på en lektion.','Vill läsaren veta mer efter den meningen? Vad handlar texten om?'],['Ett tak är något som finns på alla hus.','Vill läsaren veta mer efter den meningen? Vilket problem ska texten lösa?']],
    ['Vad får en läsare att vilja fortsätta?','Vilken mening får läsaren att känna igen sig i problemet?'],
    'Frågan får läsaren att tänka på en egen erfarenhet av problemet. Sedan kan tesen komma.'),
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'Varje argument ska ha ett eget stycke. Vilken mening borde börja ett nytt stycke?', answer:3,
    figure:FIG.lastext('Därför behövs en skoltidning', ['(1) För det första får fler chansen att skriva. (2) Den som gillar sport kan till exempel skriva om skolans matcher. (3) Dessutom får alla veta vad som händer på skolan. (4) I dag missar många när elevrådet har möte.']),
    wrongs:[[1,'Där börjar redan ett stycke. Var kommer nästa argument?'],[2,'Mening 2 är ett exempel. Vilket argument hör det till?'],[4,'Mening 4 är ett exempel. Vilket argument hör det till?']],
    hints:['Hur många argument finns det i texten?','Skilj på argument och stöd. Vilka meningar ger bara exempel?'],
    solution:'”Dessutom” inleder ett nytt argument. Mening 2 stöder det första argumentet, och mening 4 stöder det andra.' }),
  V('Vilken rubrik passar bäst till en argumenterande text om rastspel?', 'Ge oss spel på rasten!',
    [['Så gick rasten i går','Vilken sorts text passar den till? Vad vill skribenten?'],['Olika spel genom tiderna','Vilken sorts text passar den till? Vad vill skribenten?']],
    ['Vad vill en argumenterande text med läsaren?','Vilken rubrik visar vad skribenten vill?'],
    'Rubriken visar direkt vad skribenten vill. De andra passar till en berättelse och en faktatext.')
];

const A3 = [
  V('Tesen är: ”Skolan borde ha fler cykelställ.” Vilket argument är starkast?', 'Cyklar som står framför dörren hindrar den som ska in.',
    [['Jag skulle själv vilja ha en bättre plats för min cykel.','Hur många gäller skälet? Finns det ett skäl som rör fler?'],['Precis alla vet att det behövs mycket fler cykelställ.','Kan skribenten veta det om alla? Får läsaren något skäl?']],
    ['Vilket argument ger ett skäl som gäller många?','Kontrollera varje argument: stämmer det, och förklarar det varför?'],
    'Argumentet går att kontrollera och gäller alla som använder dörren. De andra är en egen önskan och en överdrift.'),
  V('I en debatt om rastspel är en mening ett personangrepp. Vilken?', 'Den som säger nej har inte tänkt efter.',
    [['Den lösningen skulle ta plats i korridoren.','Handlar meningen om saken eller om en person?'],['Det argumentet gäller bara några få klasser.','Handlar meningen om saken eller om en person?']],
    ['Vad riktar sig meningen mot: åsikten eller den som har den?','Vilken mening säger något nedsättande om någon?'],
    'Meningen säger att motståndaren inte har tänkt efter. Den svarar inte på åsikten. De andra är sakliga invändningar.', { instr:'Välj den mening som inte är saklig.' }),
  V('Omar vill bemöta ett motargument till. Vilket är viktigast att ta med?', 'Taket kan ta plats från bollplanen.',
    [['Ett tak är dyrt att bygga för en skola.','Läs stycke 4. Har Omar redan tagit upp det?'],['Ett tak kan målas i många olika färger.','Talar det emot taket? Vad skulle någon kunna oroa sig för?']],
    ['Vilka invändningar har Omar redan bemött?','Ett motargument måste tala emot tesen. Vilket nytt skäl gör det?'],
    'Priset finns redan i stycke 4, och färgen talar inte emot taket. Att taket tar plats är en ny och rimlig invändning.', { figure:TAK }),
  V('Du skriver till rektorn och vill att skolan köper rastspel. Vilket argument passar mottagaren bäst?', 'Lugnare raster gör att lektionerna kan börja i tid.',
    [['Vi slipper ha tråkigt, och det tycker vi är skönt.','Vad är viktigt för en rektor som ansvarar för hela skolan?'],['Jag och mina kompisar har redan valt vilka spel vi vill ha.','Varför skulle det övertyga en rektor? Vad är viktigt för hela skolan?']],
    ['Vad ansvarar en rektor för?','Vilket argument visar en vinst för hela skolan, inte bara för skribenten?'],
    'En rektor ansvarar för att hela skolan fungerar. Lektioner som börjar i tid är därför ett argument som väger tungt.'),
  V('En elev skriver: ”Nästan alla i min klass var inne när det regnade. Alltså vill ingen på skolan gå ut i regn.” Vad är svagheten?', 'En klass säger inte säkert något om hela skolan.',
    [['En klass får inte nämnas i en argumenterande text.','Får man använda egna exempel som stöd? Hur långt räcker exemplet?'],['Ett argument måste alltid innehålla en exakt siffra.','Vad kan stöd vara mer än siffror? Hur långt räcker exemplet?']],
    ['Vad vet eleven, och vad gissar eleven?','Jämför ”nästan alla i min klass” med ”ingen på skolan”.'],
    'Exemplet gäller en klass, men slutsatsen gäller alla. Då är argumentet inte hållbart. Eleven kan bara säga något om sin egen klass.'),
  V('Motargumentet är: ”Ett tak kostar för mycket.” Vilket svar bemöter det inte på riktigt?', 'Men ett tak skulle se fint ut på skolgården.',
    [['Men ett tak över en mindre del blir billigare.','Handlar svaret om kostnaden? Då är det ett bemötande. Vilket svar byter ämne?'],['Men kostnaden kan delas upp på flera år.','Handlar svaret om kostnaden? Då är det ett bemötande. Vilket svar byter ämne?']],
    ['Vad handlar motargumentet om?','Ett bemötande svarar på just den invändningen. Vilket svar gör inte det?'],
    'Invändningen gäller pengar, men svaret handlar om utseendet. De andra svaren handlar om kostnaden.', { instr:'Välj det svar som inte bemöter motargumentet.' }),
  V('Vad visar att Omars text är argumenterande och inte utredande?', 'Omar tar ställning redan i inledningen.',
    [['Omar tar upp ett skäl som talar emot.','Kan en utredande text också ta upp skäl emot? När får läsaren veta vad Omar tycker?'],['Omar delar in texten i flera stycken.','Har en utredande text också stycken? När får läsaren veta vad Omar tycker?']],
    ['När bestämmer sig den som skriver en utredande text?','Vad har de två texttyperna gemensamt, och vad skiljer dem åt?'],
    'I en utredande text kommer slutsatsen sist, när skälen har vägts. Omar säger sin tes direkt och vill övertyga.', { figure:TAK }),
  V('I vilket exempel är sambandsordet fel?', 'Skolan har få spel. Dessutom räcker de till alla.',
    [['Skolan har få spel. Därför får många vänta.','Är väntan en följd av att spelen är få? Då stämmer ordet. Var krockar meningarna?'],['Skolan har få spel. Däremot är de nästan nya.','Visar ”däremot” en motsats där? Då stämmer ordet. Var krockar meningarna?']],
    ['Vad visar vart och ett av orden: en följd, en motsats eller något som läggs till?','Läs meningarna utan sambandsordet. Hur hänger de ihop egentligen?'],
    'Att spelen räcker går emot att de är få. Då passar ”trots det” eller ”ändå”. ”Dessutom” lägger till något åt samma håll.', { instr:'Välj det exempel som inte hänger ihop.' }),
  V('Hur kan Omar göra argumentet i stycke 3 mer övertygande?', 'Fråga flera klasser om ljudet och berätta vad de svarade',
    [['Skriva att precis alla på skolan tycker att det är för högt','Kan Omar veta det? Vad händer med förtroendet om läsaren tvivlar?'],['Säga samma sak en gång till, fast med mycket starkare ord','Får läsaren något nytt skäl att tro på det?']],
    ['Vilket stöd har argumentet i dag?','Vad skulle göra att läsaren litar mer på påståendet?'],
    'Nu bygger argumentet på Omars egen erfarenhet. Svar från flera klasser är ett starkare stöd än överdrifter och upprepning.', { figure:TAK })
];

/* ---------- Ny del: Dikter (svenska-ak8-dikter) ---------- */
/* DIKT(rubrik, [[rad, rad, …], …], not): varje diktrad på egen rad, långa rader får indrag när de bryts */
const DIKT = (rubrik, strofer, not) => `<div class="lastext"><h3>${esc(rubrik)}</h3>${strofer.map(r => `<p>${r.map(x => `<span style="display:block;padding-left:1.2em;text-indent:-1.2em">${esc(x)}</span>`).join('\n')}</p>`).join('')}${not ? `<p>${esc(not)}</p>` : ''}</div>`;
const STJ = DIKT('Stjärnorna', [
  ['När natten kommer', 'står jag på trappan och lyssnar,', 'stjärnorna svärma i trädgården', 'och jag står i mörkret.',
    'Hör, en stjärna föll med en klang!', 'Gå icke ut i gräset med bara fötter;', 'min trädgård är full av skärvor.']
], 'Av Edith Södergran (1916). svärma = svärmar, icke = inte, skärvor = vassa bitar');
const DANS = DIKT('Ur Det var dans bort i vägen', [
  ['Det var dans bort i vägen på lördagsnatten', 'över nejden gick låten av spelet och skratten,', 'det var tjoh! det var hopp! det var hej!',
    'Nils Utterman, token och spelmansfanten,', 'han satt med sitt bälgspel vid landsvägskanten,', 'för dudeli! dudeli! dej!']
], 'Av Gustaf Fröding (1891). nejden = trakten, låten = ljudet, bälgspel = dragspel');
const BUSSDIKT = DIKT('Hållplats', [
  ['Bussen är en val', 'som sväljer oss en efter en.', 'Genom regnet', 'simmar den', 'mot skolan.']
]);

const D1 = [
  V('Vilka två ord i dikten rimmar?', 'spelmansfanten och landsvägskanten',
    [['Utterman och bälgspel','Säg orden högt. Låter slutet lika?'],['lördagsnatten och spelmansfanten','De börjar likna varandra, men lyssna på slutet: -natten och -fanten. Finns det ett par som låter helt lika?']],
    ['Läs dikten högt och lyssna på slutet av raderna.','Jämför de två sista stavelserna i varje ord.'],
    'Fanten och kanten låter lika på slutet. Därför rimmar orden.', { figure:DANS }),
  V('Rimmar dikten Stjärnorna?', 'Nej, orden låter inte lika på slutet.',
    [['Ja, för den är delad i korta rader.','Räcker korta rader för att det ska bli rim? Vad är ett rim?'],['Ja, för den handlar om natten.','Har rim med ämnet att göra, eller med hur orden låter?']],
    ['Läs det sista ordet på varje rad högt.','Lyssnar, trädgården, mörkret. Låter de lika på slutet?'],
    'En dikt behöver inte rimma. En dikt utan rim och fast takt kallas fri vers.', { figure:STJ }),
  V('Vad brukar bli till skärvor när det faller?', 'Glas',
    [['Snö','Blir snö vassa bitar? Vad kan man skära sig på?'],['Gräs','Går gräs sönder i vassa bitar? Vad kan man skära sig på?']],
    ['Skärvor är vassa. Vad i ett kök kan bli sådana bitar?','I dikten hörs en klang. Vilket material klingar?'],
    'Glas går sönder i skärvor. Stjärnan i dikten beskrivs alltså som om den vore av glas.', { figure:STJ }),
  V('Vad liknas bussen vid i dikten?', 'En val',
    [['En skola','Dit är bussen på väg. Vilket djur blir den i dikten?'],['Ett regn','Bussen åker genom regnet. Vilket djur blir den i dikten?']],
    ['Läs den första raden.','Vad är det som sväljer och simmar?'],
    'Bussen är en val som sväljer passagerarna och simmar genom regnet. Det är bildspråk.', { figure:BUSSDIKT }),
  V('Vad är en radbrytning?', 'Stället där en rad slutar och en ny börjar',
    [['Ett ord som har delats fel','Handlar det om stavning? Titta på hur en dikt ser ut på papperet.'],['En dikt som saknar slut','Dela ordet: rad och brytning. Vad är det som bryts?']],
    ['Dela ordet i två: rad och brytning.','Titta på en dikt. Varför når raderna inte ända ut i kanten?'],
    'Den som skriver bestämmer var raden bryts. Där stannar läsaren upp en kort stund.'),
  V('Vilken känsla passar bäst till Det var dans?', 'Glad och vild',
    [['Stilla och ensam','Hur många är på dansen? Vad ropar de?'],['Rädd och orolig','Finns det något hotfullt i dikten? Vad ropar de?']],
    ['Vilka ljud hör du i dikten?','Tänk på orden tjoh, hopp och hej.'],
    'Det är dans, musik och skratt, och ropen gör dikten glad och vild.', { figure:DANS }),
  V('Var är den som talar i Stjärnorna?', 'På en trappa på natten',
    [['I en säng på morgonen','Läs de två första raderna. Var står jaget?'],['På en väg på dagen','Läs de två första raderna. Vilken tid på dygnet är det?']],
    ['Läs den första och den andra raden.','Vilken tid är det, och vad står jaget på?'],
    'Dikten börjar med att natten kommer och att jaget står på trappan och lyssnar.', { figure:STJ }),
  V('Vilket ord rimmar på ”sol”?', 'stol',
    [['solen','Det är samma ord i en annan form. Låter slutet lika?'],['måne','Hör orden ihop genom ljudet eller genom betydelsen?']],
    ['Säg ordet högt. Lyssna på slutet: -ol.','Orden behöver låta lika på slutet. De behöver inte höra ihop på något annat sätt.'],
    'Sol och stol låter lika på slutet. Rim handlar om hur orden låter, inte om vad de betyder.', { instr:'Välj det ord som låter lika på slutet.' }),
  () => numQ({ instr:'Skriv svaret som ett tal.', prompt:'Läs den här raden högt och klappa på de betonade delarna, som är skrivna med stora bokstäver: ”det var TJOH! det var HOPP! det var HEJ!” Hur många slag har raden?', answer:3,
    wrongs:[[9,'Du har räknat alla ord. Vilka ord är starkast när du läser?'],[6,'Räknade du orden det och var? Vilka ord är starkast när du läser?']],
    hints:['Klappa bara när ordet är starkt.','Räkna orden med stora bokstäver.'],
    solution:'Tjoh, hopp och hej är betonade. Raden har alltså tre slag.' })
];

const D2 = [
  V('Vad händer om man skriver slutet av Stjärnorna som en enda lång rad?', 'Pausen före det sista försvinner.',
    [['Orden får en helt annan betydelse.','Är orden desamma? Vad är det som ändras när du läser?'],['Raden börjar plötsligt att rimma.','Ändras hur orden låter på slutet? Vad är det som ändras när du läser?']],
    ['Läs slutet på båda sätten, högt.','Var stannar du när raden bryts?'],
    'Radbrytningen ger en paus. Sedan kommer varningen om skärvorna ensam på en rad, och den får mer tyngd.', { figure:STJ }),
  V('Varför ska man inte gå barfota i gräset enligt dikten?', 'Stjärnan har gått sönder, och bitarna är vassa.',
    [['Gräset är vått och kallt på natten.','Står det något om väta i dikten? Vad är trädgården full av?'],['Stjärnorna sover och får inte väckas.','Vad hände med stjärnan som föll? Vad är trädgården full av?']],
    ['Läs den sista raden.','Vad blir kvar när något av glas faller?'],
    'Stjärnan föll med en klang och blev till skärvor. Den som går barfota kan skära sig.', { figure:STJ }),
  V('Vilket ord i Stjärnorna gör att man hör något?', 'klang',
    [['mörkret','Är mörker något man hör eller något man ser?'],['trädgården','Är det en plats eller ett ljud?']],
    ['Vilket sinne använder jaget på trappan?','Vilket ord är ett ljud?'],
    'En klang är ett klart ljud, som när glas slår mot glas. Dikten talar till hörseln, och jaget står ju och lyssnar.', { figure:STJ }),
  V('Hur hjälper rytmen till i Det var dans?', 'Den är jämn och snabb, som en dans.',
    [['Den är långsam, så att man hinner sörja.','Klappa takten. Känns den långsam?'],['Den är ojämn, så att man stannar ofta.','Klappa takten. Kommer slagen med lika stora mellanrum?']],
    ['Läs högt och klappa på de starka delarna.','Vad handlar dikten om? Passar takten till det?'],
    'Slagen kommer regelbundet, och man vill nästan röra sig. Rytmen låter som det dikten handlar om.', { figure:DANS }),
  V('Vad visar bilden av bussen som en val?', 'Att bussen är stor och att barnen försvinner in i den',
    [['Att bussen är sen och att barnen fryser','Står det något om tid eller kyla? Vad gör en val med det den sväljer?'],['Att bussen är blå och att barnen kan simma','Står det något om färg? Vem är det som simmar i dikten?']],
    ['Hur är en val jämfört med en människa?','Vad betyder det att bussen ”sväljer oss en efter en”?'],
    'En val är enorm, och den som blir svald försvinner. Bilden gör en vanlig busstur lite mäktig och lite kuslig.', { figure:BUSSDIKT }),
  V('”Snön faller över skolgården ingen har gått där än.” Vilken radbrytning ger ordet ”än” mest tyngd?', 'ingen har gått där / än',
    [['ingen har / gått där än','Vilka ord står på den sista raden? Står ”än” ensamt?'],['ingen / har gått där än','Vilket ord får stå ensamt där?']],
    ['Ett ord som står ensamt märks mer.','Leta efter det alternativ där ”än” har en egen rad.'],
    'När ”än” får en egen rad stannar läsaren vid det. Man förstår att någon snart kommer att gå där.', { instr:'Tecknet / visar var raden bryts. Välj det svar som passar bäst.' }),
  V('Vilken rad har bildspråk?', 'Lyktstolparna böjer sina nackar.',
    [['Lyktstolparna tänds klockan sju.','Kan det hända precis så på riktigt?'],['Lyktstolparna är sex meter höga.','Är det en fakta eller en bild?']],
    ['I vilken rad beskrivs saken som något annat?','Har en lyktstolpe en nacke?'],
    'Lyktstolpen beskrivs som en människa som böjer nacken. De andra raderna säger bara hur det är.'),
  V('En elev säger att Stjärnorna är en glad dikt om en vacker natt. Vilket ord i dikten talar emot det mest?', 'skärvor',
    [['trappan','Är en trappa något hotfullt? Vilket ord är vasst?'],['lyssnar','Säger ordet något om fara? Vilket ord är vasst?']],
    ['Vilket ord kan göra ont?','Läs dikten en gång till och stanna vid slutet.'],
    'Natten är vacker, men skärvorna är farliga. En tolkning behöver ta med även det som inte passar in.', { figure:STJ }),
  V('Hur kan man bäst visa att man har stöd för sin tolkning av en dikt?', 'Peka på ord i dikten och förklara vad de gör',
    [['Säga att alla i klassen tycker samma sak','Blir en tolkning bättre av att fler håller med? Var finns stödet?'],['Säga att dikten är skriven för länge sedan','Hjälper det läsaren att förstå tolkningen? Var finns stödet?']],
    ['Vad kan någon annan läsa och kontrollera?','Var finns beviset: hos dig, hos kompisarna eller i texten?'],
    'En dikt kan tolkas på flera sätt. Tolkningen blir stark när du visar vilka ord den bygger på.')
];

const D3 = [
  V('”Min trädgård är full av skärvor.” Vilken tolkning har bäst stöd i hela dikten?', 'Det vackra kan också göra ont.',
    [['Den som talar har slarvat med glaset.','Vad är det som har gått sönder i dikten? Var kom det ifrån?'],['Den som talar tycker inte om natten.','Vad gör jaget i början? Låter det som någon som vill därifrån?']],
    ['Vad är vackert i dikten, och vad är farligt?','Skärvorna kommer från en stjärna. Vad säger det?'],
    'Stjärnan är vacker men blir vass när den faller. Tolkningen tar med både början och slutet av dikten.', { figure:STJ }),
  V('Vad är skillnaden mellan hur de två dikterna låter?', 'Den ena har jämn takt och rim, den andra går långsamt och fritt.',
    [['Den ena har långa ord och rim, den andra har bara korta ord.','Titta på orden i Stjärnorna. Är alla korta? Lyssna i stället på takten.'],['Den ena har jämn takt och rim, och den andra har det också.','Pröva att klappa takten till Stjärnorna. Går det?']],
    ['Läs dikterna högt efter varandra och klappa.','Vilken kan man dansa till? Vilken får en att stanna?'],
    'Det var dans har fast rytm och rim. Stjärnorna är fri vers. Formen passar det som dikterna handlar om: en dans och en stilla natt.', { figure:DANS + STJ }),
  V('Någon vill byta ut ”svärma” mot ”lysa” i Stjärnorna. Vad går förlorat?', 'Rörelsen, för en svärm är levande',
    [['Ljuset, för en svärm är alltid lysande','Är en svärm av bin lysande? Vad gör en svärm?'],['Rimmet, för svärma rimmar på mörkret','Säg orden högt. Rimmar de? Vad gör en svärm?']],
    ['Vad tänker du på när du hör ordet svärm?','Bin och fåglar svärmar. Vad gör de som en lampa inte gör?'],
    'I en svärm rör sig många tillsammans. Med ”lysa” hade stjärnorna stått stilla.', { figure:STJ }),
  V('Vad gör ropet ”Hör, en stjärna föll med en klang!” med dikten?', 'Det bryter stillheten och varnar läsaren.',
    [['Det förklarar varför natten kom så tidigt.','Står det något om att natten är tidig? Vad händer med tystnaden?'],['Det visar att jaget pratar med stjärnorna.','Vem uppmanas att höra? Vad händer med tystnaden?']],
    ['Hur är stämningen före raden, och hur är den efter?','Utropstecknet kommer mitt i något stilla. Vad blir effekten?'],
    'Först är det tyst. Sedan händer något, och dikten vänder sig direkt till läsaren. Stämningen går från stilla till spänd.', { figure:STJ }),
  V('Varför står ”dudeli! dudeli! dej!” i Det var dans?', 'Orden härmar ljudet av dragspelet.',
    [['Orden är namnet på en by i trakten.','Vad gör Nils på raden före? Hur låter orden?'],['Orden är en hälsning till läsaren.','Vad gör Nils på raden före? Hur låter orden?']],
    ['Läs orden högt. Vad låter de som?','Vad spelar Nils på?'],
    'Orden betyder ingenting i sig. De låter som musik, och läsaren hör dragspelet.', { figure:DANS }),
  V('Du ska skriva om Hållplats så att den känns trygg i stället för lite kuslig. Vilken bild passar bäst?', 'Bussen är en brasa som vi samlas kring',
    [['Bussen är ett gap som stängs efter oss','Hur känns ett gap som stängs? Vad vill du att läsaren ska känna?'],['Bussen är en buss som vi åker med','Är det en bild, eller säger den bara hur det är?']],
    ['Vad förknippar man med trygghet?','Välj något som är varmt och samlar människor.'],
    'En brasa ger värme och samlar människor. Bilden bestämmer känslan, även när bussen är densamma.', { figure:BUSSDIKT }),
  V('En kompis säger: ”En dikt kan betyda vad som helst.” Vilket svar är bäst?', 'Den kan betyda flera saker, men tolkningen behöver stöd i orden.',
    [['Den betyder bara det som poeten själv tänkte när den skrevs.','Kan vi alltid veta vad poeten tänkte? Vad har vi framför oss?'],['Den betyder det som läraren säger att den betyder.','Har läraren ett hemligt facit? Vad har vi framför oss?']],
    ['Kan två läsare tolka olika och båda ha goda skäl?','Vad skiljer en god tolkning från en gissning?'],
    'Det finns ofta flera rimliga tolkningar. Men en tolkning som inte kan visas med ord ur dikten är bara en gissning.'),
  V('Vilken dikt använder radbrytningen för att överraska?', 'Jag öppnade dörren och där stod / ingen.',
    [['Jag öppnade dörren / och där stod ingen.','Hinner läsaren vänta sig någon innan ordet kommer?'],['Jag öppnade / dörren och där stod ingen.','Var kommer pausen? Är det före det viktiga ordet?']],
    ['Var ska pausen komma för att läsaren ska börja undra?','Läs högt och stanna där raden slutar. När väntar du mest på fortsättningen?'],
    'När raden bryts efter ”stod” väntar läsaren sig en person. Sedan kommer ”ingen”.', { instr:'Tecknet / visar var raden bryts. Välj det svar som passar bäst.' }),
  V('Varför kan fri vers passa bra i Stjärnorna?', 'Raderna kan bli korta eller långa efter vad jaget ser och hör.',
    [['Raderna måste bli lika långa, så att dikten får en fast takt.','Är raderna lika långa? Vad betyder ordet fri?'],['Raderna blir roligare, så att dikten passar på en fest.','Är stämningen festlig? Vad gör jaget på trappan?']],
    ['Jämför längden på raderna.','Den som lyssnar i mörkret vet inte vad som kommer. Hur märks det i formen?'],
    'I fri vers får innehållet styra formen. Korta rader ger stillhet, och nya intryck får ta plats när de kommer.', { figure:STJ })
];

/* ---------- Ny del: Filmens språk (svenska-ak8-filmens-sprak) ---------- */
const BILDMANUS = FIG.lastext('Bildmanus: Väskan', [
  '(1) Totalbild. En stor, tom perrong på kvällen. Långt bort står en person. Ljud: vind.',
  '(2) Halvbild. Personen tittar mot klockan. Ljud: tick, tick.',
  '(3) Närbild. Bara ansiktet. Det är alldeles tyst.',
  '(4) Detaljbild. En hand med en mobil. Där står: Inga nya sms. Ljud: ett klick.',
  '(5) En väska står ensam på en bänk. Låg musik börjar.',
  '(6) Grodperspektiv. Personen syns nerifrån med väskan i handen. Musiken blir stark.']);

const F1 = [
  V('Vad ser vi i en närbild?', 'Ansiktet',
    [['Hela platsen','Det är en totalbild. Hur nära är kameran i en närbild?'],['Hela kroppen','Det är en helbild. Hur nära är kameran i en närbild?']],
    ['Dela ordet: när och bild.','Vad vill man se på nära håll när man undrar vad någon känner?'],
    'I en närbild fyller ansiktet nästan hela bilden. Då ser vi vad personen känner.'),
  V('Varför börjar filmen med en totalbild?', 'Vi får se var vi är.',
    [['Vi får se vad personen känner.','Syns ansiktet i ruta 1? Vad syns i stället?'],['Vi får höra vad personen säger.','Finns det någon replik i ruta 1? Vad syns?']],
    ['Vad syns mest i ruta 1?','Vad behöver tittaren veta först?'],
    'En totalbild visar platsen. Här är den stor och tom, och personen ser ensam ut.', { figure:BILDMANUS }),
  V('Vad kallas bilden av bara en hand?', 'Detaljbild',
    [['Totalbild','Den visar hela platsen. Vad kallas en bild av en liten del?'],['Helbild','Den visar hela personen. Vad kallas en bild av en liten del?']],
    ['Titta på ruta 4.','En liten del av något kallas en detalj.'],
    'En detaljbild visar en liten del, till exempel en hand eller ett föremål.', { figure:BILDMANUS }),
  V('Var är kameran i ett grodperspektiv?', 'Långt ner, och tittar uppåt',
    [['Högt upp, och tittar neråt','Det kallas fågelperspektiv. Var sitter en groda?'],['Rakt framför, i ögonhöjd','Så ser vi varandra till vardags. Var sitter en groda?']],
    ['Tänk dig att du är en groda.','Hur ser en människa ut från marken?'],
    'Kameran är långt ner. Personen kan då se stor eller stark ut.'),
  V('Vad betyder klippning i film?', 'Att sätta ihop bilder i en ordning',
    [['Att skriva vad personerna ska säga','Det är att skriva manus. Vad gör man med bilderna efteråt?'],['Att välja kläder till skådespelarna','Det är ett annat jobb. Vad gör man med bilderna efteråt?']],
    ['Förr klippte man i en remsa med en sax.','Vad gör man när allt är filmat?'],
    'När man klipper bestämmer man vilken bild som kommer efter vilken.'),
  V('Ruta 5: Vad händer om musiken är glad i stället för låg och mörk?', 'Väskan känns som en rolig överraskning.',
    [['Väskan känns som något farligt.','Hur känns glad musik? Vad väntar man sig då?'],['Väskan syns inte längre i bild.','Ändrar musiken det vi ser? Vad ändrar den?']],
    ['Nynna något glatt och tänk på väskan.','Vad brukar hända i filmer när musiken är glad?'],
    'Bilden är samma, men musiken ändrar vad vi tror ska hända.', { figure:BILDMANUS }),
  V('Vad är ett bildmanus?', 'En film ritad i rutor',
    [['En lista med skådespelare','Titta på ordet: bild och manus. Vad ritar man?'],['En affisch för filmen','Den gör man för att locka publik. Vad ritar man innan man filmar?']],
    ['Dela ordet: bild och manus.','Det liknar en serietidning.'],
    'I ett bildmanus ritar man varje bild innan man filmar.'),
  V('I vilken ruta är det helt tyst?', 'Ruta 3',
    [['Ruta 2','Där hörs klockan. Leta vidare.'],['Ruta 5','Där börjar musiken. Leta vidare.']],
    ['Läs vad som står om ljudet i varje ruta.','Det är samma ruta som visar ansiktet.'],
    'I ruta 3 är det tyst. Då tittar vi noga på ansiktet.', { figure:BILDMANUS }),
  V('Vilken bild passar bäst för att visa att någon gråter lite?', 'Närbild',
    [['Totalbild','Syns en tår på långt håll?'],['Fågelperspektiv','Syns ansiktet uppifrån?']],
    ['Var syns en tår?','Hur nära måste kameran vara?'],
    'Kameran måste vara nära för att en tår ska synas.')
];

const F2 = [
  V('Först visas ett oroligt ansikte, sedan en väska. Vad tror tittaren?', 'Att personen är orolig för väskan',
    [['Att väskan är orolig för personen','En väska kan inte vara orolig. Hur hör bilderna ihop?'],['Att bilderna kommer från två filmer','Vad gör hjärnan när två bilder kommer efter varandra?']],
    ['Vad händer i huvudet när två bilder kommer efter varandra?','Ingen har sagt vad personen tänker på.'],
    'Vi kopplar ihop bilderna själva. Klippningen berättar något som ingen av dem visar ensam.', { figure:BILDMANUS }),
  V('Varför är det tyst just i ruta 3?', 'För att vi ska lägga märke till ansiktet',
    [['För att personen har stängt av ljudet','Bestämmer personen i filmen vad vi hör? Vem bestämmer?'],['För att vinden har slutat blåsa för gott','Kan det vara ett val av den som gör filmen? Vad gör tystnaden med dig?']],
    ['Vad gör du när det plötsligt blir tyst?','Vad finns det att titta på i ruta 3?'],
    'Tystnad är också ett ljudval. Den gör oss uppmärksamma och ger en känsla av väntan.', { figure:BILDMANUS }),
  V('Vilken scen vinner mest på många korta klipp?', 'En jakt genom en marknad',
    [['En farmor som somnar i en stol','Vilket tempo har den scenen?'],['En båt som glider över en stilla sjö','Vilket tempo har den scenen?']],
    ['Korta klipp höjer tempot.','Var händer mycket på kort tid?'],
    'Korta klipp ger högt tempo. Långa klipp passar när det är lugnt eller när man ska vänta.'),
  V('Personen filmas uppifrån, liten mitt på ett stort torg. Vilken känsla ger det oftast?', 'Personen verkar ensam eller utsatt.',
    [['Personen verkar mäktig och farlig.','Hur ser någon ut som man tittar ner på?'],['Personen verkar ha bråttom hem.','Säger vinkeln något om fart? Hur stor ser personen ut?']],
    ['Hur stor är personen jämfört med torget?','Hur känns det att bli sedd uppifrån?'],
    'Fågelperspektiv gör människor små. Det kan ge en känsla av ensamhet.'),
  V('Bara publiken hör den mörka musiken, inte personen i filmen. Vad gör det med oss?', 'Vi anar något som personen inte vet.',
    [['Vi vet precis vad som ska hända.','Säger musiken exakt vad som ska hända?'],['Vi slutar att bry oss om personen.','Blir man mer eller mindre orolig för personen?']],
    ['Vem blir varnad av musiken?','Hur känns det att veta mer än personen?'],
    'Musiken varnar oss. Vi vill ropa till personen, och det blir spännande.'),
  V('En person säger ”Det är lugnt” medan handen knyter ihop en servett. Vad litar tittaren på?', 'Bilden av handen',
    [['Repliken, för ord är tydligast','Varför visar filmen handen i så fall?'],['Ingenting, för det går inte att veta','Vad gör man med händerna när man är spänd?']],
    ['Stämmer orden och kroppen överens?','Varför har filmaren valt att visa handen?'],
    'När bild och ord säger olika saker tror vi oftast på bilden.'),
  V('Vad skiljer en halvbild från en närbild?', 'Halvbilden visar mer av kroppen.',
    [['Halvbilden visar bara halva ansiktet.','Halv handlar om personen. Var börjar en halvbild?'],['Halvbilden är hälften så lång i tid.','Handlar utsnitt om tid eller om hur mycket som syns?']],
    ['I en halvbild syns personen från midjan och upp.','Var är kameran närmast?'],
    'En halvbild visar personen från midjan och upp. Då syns både ansikte och kroppsspråk.'),
  V('Du byter plats på ruta 5 och ruta 1, så att väskan visas först. Vad händer?', 'Vi undrar från början vems väskan är.',
    [['Vi förstår genast att väskan är stulen.','Finns det något i bilden som visar det?'],['Vi ser inte längre någon perrong alls.','Försvinner ruta 1 om den flyttas?']],
    ['Vilken fråga väcker en ensam väska?','Ordningen bestämmer vilken fråga som kommer först.'],
    'När väskan kommer först blir den en gåta. Sedan letar vi efter ägaren i alla bilder.', { figure:BILDMANUS }),
  V('Vad kan en film göra som en bok inte kan?', 'Låta oss höra musik medan något händer',
    [['Berätta vad någon tänker, ord för ord','En bok kan göra det mycket bra. Vad kräver ljud?'],['Hoppa över flera år mellan två scener','Det kan böcker också göra. Vad kräver ljud?']],
    ['Vad behöver en film som en bok saknar?','Tänk på öronen.'],
    'Film kan använda bild, ljud och ord på samma gång. En bok får beskriva ljudet med ord.')
];

const F3 = [
  V('Filmaren Kulesjov visade samma ansikte följt av olika bilder. Publiken såg olika känslor. Vad visar det?', 'Betydelsen uppstår mellan bilderna.',
    [['Skådespelaren var ovanligt skicklig.','Ansiktet var exakt samma. Vad var det som ändrades?'],['Publiken tittade inte tillräckligt noga.','Reagerade inte de flesta likadant? Vad var det som ändrades?']],
    ['Vad var lika varje gång, och vad var olika?','Vem lade till känslan?'],
    'Ansiktet var detsamma. Tittarna kopplade ihop bilderna och fyllde i känslan själva.'),
  V('Ruta 6 är i grodperspektiv med stark musik. Vad vill filmaren troligen visa?', 'Att personen har förändrats',
    [['Att perrongen har blivit större','Vad är det som syns mest i ruta 6?'],['Att det har blivit senare på kvällen','Säger vinkeln något om tiden? Jämför ruta 1 och ruta 6.']],
    ['Hur stor ser personen ut i ruta 1? Och i ruta 6?','Vad händer med musiken?'],
    'I ruta 1 är personen liten och ensam. I ruta 6 är personen stor. Skillnaden berättar en förändring utan ord.', { figure:BILDMANUS }),
  V('Ett barn leker glatt i en park. Musiken är långsam och sorgsen. Vad blir effekten?', 'Vi anar att något inte är som det ser ut.',
    [['Vi tror att barnet spelar musiken.','Kommer musiken från parken eller från filmaren?'],['Vi slutar lägga märke till musiken.','Vad händer när bild och ljud säger olika saker?']],
    ['Stämmer bild och musik överens?','Vad börjar man undra när de krockar?'],
    'När bild och ljud krockar söker vi en förklaring. Kanske är scenen ett minne.'),
  V('Vilket påstående om grodperspektiv är mest rimligt?', 'Det kan göra någon stark, men sammanhanget avgör.',
    [['Det betyder alltid att personen är ond.','Tänk på ett barn som tittar upp på en förälder. Stämmer det?'],['Det har ingen betydelse för hur vi ser någon.','Jämför med en bild uppifrån. Känns de likadant?']],
    ['Pröva påståendena mot två olika filmer.','Är ett filmgrepp en regel eller en möjlighet?'],
    'Filmgrepp är inga regler. Samma vinkel kan visa makt, hot eller beundran.'),
  V('I en bok står det: ”Hon saknade havet.” Vilken lösning berättar det bäst på film utan ord?', 'Hon stannar vid en tavla av en strand, och vi hör vågor.',
    [['Hon säger högt till sig själv att hon saknar havet.','Det är med ord. Hur kan bild och ljud göra jobbet?'],['Hon går snabbt genom en korridor med många dörrar.','Finns havet med i scenen? Hur kan bild och ljud visa det?']],
    ['Hur kan man visa något som inte finns i rummet?','Ljud kan komma från ett minne.'],
    'Tavlan visar vad hon tänker på, och vågorna låter oss höra hennes längtan.'),
  V('En regissör låter en närbild vara i tolv sekunder utan musik. Vad är den troligaste avsikten?', 'Att vi ska hinna se hur känslan ändras',
    [['Att spara pengar på filmmusiken','Det kan hända, men vad gör det med den som tittar?'],['Att öka tempot före en jakt','Höjer långa klipp tempot?']],
    ['Vad hinner hända i ett ansikte på tolv sekunder?','Vad gör långa klipp med tempot?'],
    'Långa klipp ger tid. Utan musik får vi själva avgöra vad personen känner.'),
  V('Vad är den bästa analysen av ruta 3 och 4?', 'Närbilden visar oron, och mobilen ger oss en orsak.',
    [['Närbilden visar ett ansikte, och sedan kommer en mobil.','Det är en beskrivning. Vad gör bilderna tillsammans?'],['Närbilden är snygg, och mobilen är av en ny modell.','Hjälper det oss att förstå berättelsen?']],
    ['En analys säger vad något gör, inte bara vad det är.','Hur hänger de två bilderna ihop?'],
    'Analysen förklarar hur bilderna samspelar: först känslan, sedan orsaken.', { figure:BILDMANUS }),
  V('Reklam för en resa visar korta klipp med sol, skratt och glad musik. Vad är viktigast att fråga?', 'Vad har de valt att inte visa?',
    [['Vilken sorts kamera har de använt till filmen?','Hjälper det dig att bedöma resan?'],['Hur många klipp är det?','Antalet påverkar tempot. Men vad avgör om bilden är sann?']],
    ['Vad vill den som har gjort filmen?','Alla utsnitt lämnar något utanför bilden.'],
    'Varje bildutsnitt är ett val. Det som är utanför bilden kan vara lika viktigt.'),
  V('Två klipp av samma tal: i det ena syns en jublande publik, i det andra gäspande åhörare. Talet är detsamma. Vad visar det?', 'Klippningen kan styra vad vi tycker om talet.',
    [['Talaren måste ha hållit två olika tal.','Det står att talet är detsamma. Vad är det som skiljer?'],['Publiken på plats bestämmer om ett tal är sant eller inte.','Blir något sant för att någon jublar? Vad är det som skiljer?']],
    ['Vad har den som klippte valt att visa?','Var det samma människor som både jublade och gäspade?'],
    'Bilderna av publiken påverkar hur vi uppfattar talet. Därför är det klokt att fråga vem som har klippt och varför.')
];

omrade({ arskurs:'8', amne:'svenska', omrade:'texter', namn:'Texter',
  vadKanDu:[
    { del:'svenska-ak8-tema-i-litteraturen', spar:1, uppgift:T1[6] },
    { del:'svenska-ak8-argumenterande-text', spar:1, uppgift:A1[1] },
    { del:'svenska-ak8-dikter', spar:1, uppgift:D1[2] },
    { del:'svenska-ak8-filmens-sprak', spar:1, uppgift:F1[0] },
    { del:'svenska-ak8-dikter', spar:2, uppgift:D2[0] },
    { del:'svenska-ak8-filmens-sprak', spar:2, uppgift:F2[0] },
    { del:'svenska-ak8-tema-i-litteraturen', spar:3, uppgift:T3[0] },
    { del:'svenska-ak8-argumenterande-text', spar:3, uppgift:A3[5] }
  ],
  delar:{
'svenska-ak8-tema-i-litteraturen': {
  titel:'Vad handlar det egentligen om?',
  forklaring:[
    '[[Handlingen|handling]] är det som händer i en berättelse. [[Temat|tema]] är vad den egentligen handlar om: en tanke om livet som gäller fler än personerna i texten. Tänk på ett isberg. Handlingen syns, och temat finns under ytan.',
    'Fyra frågor hjälper dig att hitta temat: Vad vill huvudpersonen? Vad förändras? Vad upprepas? Vad säger titeln?',
    'Skriv temat som ett ord eller som en mening om livet. Visa sedan med [[belägg]] hur du har [[tolkat|tolka]] texten: ”Det märks när …” En berättelse kan ha flera teman.'
  ],
  exempel:{ titel:'Exempel: Från handling till tema', steg:[
    'Handling: Liam är rädd för att göra fel på konserten. Mitt i låten spelar Liam fel, skrattar till och spelar vidare. Publiken applåderar.',
    'Vad förändras? Före konserten är Liam rädd för att göra fel. Efteråt är rädslan borta.',
    'Tema: Ett misstag behöver inte förstöra allt.',
    'Belägg: Det märks när Liam skrattar till och spelar vidare.'] },
  ord:{
    'handling':'Det som händer i berättelsen.',
    'tema':'Vad berättelsen egentligen handlar om, en tanke om livet.',
    'belägg':'Ett ställe i texten som visar att din tolkning stämmer.',
    'tolka':'Att fundera ut vad något betyder.'
  },
  antal:8,
  spar:{ 1:T1, 2:T2, 3:T3 },
  skriv:{
    uppgift:'Läs berättelsen ”Blå färg” och skriv 4–7 meningar om temat.\n\nMaja och Amira hade målat varsin halva av affischen. På morgonen fanns det en stor blå fläck på Amiras del.\n– Någon måste ha gått förbi med en pensel, sa Maja snabbt.\nHela dagen höll Maja handen över ärmen. På eftermiddagen satt Amira och målade om. Maja ställde sig bredvid och tog bort handen. Ärmen var blå.\n– Det var jag, sa Maja.\nAmira tittade på ärmen, länge. Sedan räckte Amira över en pensel.',
    checklista:['Har du skrivit temat som en mening om livet, utan namnen Maja och Amira?','Har du med minst två belägg ur berättelsen?','Förklarar du hur beläggen visar temat?','Handlar texten mer om temat än om allt som händer?'],
    exempel:'Berättelsen ”Blå färg” handlar egentligen om att … Det märks när …',
    modell:{
      1:'Berättelsen ”Blå färg” handlar om att det är bäst att säga sanningen, även när det känns jobbigt. Det märks när Maja håller handen över ärmen hela dagen. Då måste Maja dölja något för sin vän. Det märks också när Maja säger: ”Det var jag.” Efteråt räcker Amira över en pensel. Det visar att de kan fortsätta tillsammans när sanningen är sagd.',
      2:'Temat i ”Blå färg” är att en lögn kan vara jobbigare att bära än sanningen. Det märks när Maja håller handen över ärmen hela dagen. Handen visar att Maja har dåligt samvete och är rädd för att bli upptäckt. När Maja till slut tar bort handen och säger ”Det var jag” förändras något. Amira räcker över en pensel, och det visar att vänskapen håller för sanningen.',
      3:'På ytan handlar ”Blå färg” om en förstörd affisch, men temat är att den som erkänner ett fel ger andra en chans att förlåta. Den blå ärmen är en viktig detalj. Så länge Maja döljer den finns det ett avstånd mellan vännerna. När Maja visar ärmen blir det tyst, för Amira tittar på den ”länge”. Det visar att förlåtelsen inte är självklar. Penseln på slutet är Amiras svar utan ord. Ett annat tema kan vara dåligt samvete, men jag tycker att slutet gör förlåtelsen viktigast.'
    }
  }
},
'svenska-ak8-dikter': {
  titel:'Dikter',
  forklaring:[
    'En dikt säger mycket med få ord. Den är uppdelad i rader, och den som skriver bestämmer var raden ska brytas. Vid en [[radbrytning]] stannar läsaren upp, och ordet före eller efter får mer tyngd.',
    '[[Rytm]] är hur orden rör sig, som en takt. Ord som låter lika på slutet kallas [[rim]]. En dikt utan rim och fast takt kallas [[fri vers]].',
    '[[Bildspråk]] gör att vi ser, hör och känner. Då beskrivs något som om det vore något annat, till exempel en stjärna som går sönder som glas.',
    'En dikt har inget facit. När du [[tolkar|tolka]] den visar du vilka ord din tolkning bygger på. Läs gärna dikten högt, minst två gånger.'
  ],
  exempel:{ titel:'Exempel: Läsa en kort dikt', steg:[
    'Dikten: ”Fabriken har slutat andas. / Bara fönstren / tittar efter oss.” Tecknet / visar var raden bryts.',
    'Bild: Fabriken beskrivs som något levande som har dött. Fönstren blir ögon.',
    'Radbrytning: ”Bara fönstren” står ensamt. Vi stannar och undrar vad fönstren gör.',
    'Rytm: Raderna är korta, så vi läser långsamt.',
    'Känsla: Ödsligt och lite sorgligt. Det märks på orden ”slutat andas”.'] },
  ord:{
    'radbrytning':'Stället där en rad slutar och en ny börjar.',
    'rytm':'Hur orden rör sig, som en takt.',
    'rim':'Ord som låter lika på slutet.',
    'fri vers':'En dikt utan rim och utan fast takt.',
    'bildspråk':'När man beskriver något som om det vore något annat.',
    'tolka':'Att fundera ut vad något betyder.'
  },
  antal:8,
  spar:{ 1:D1, 2:D2, 3:D3 },
  skriv:{
    uppgift:'Läs dikten Stjärnorna av Edith Södergran och skriv 5–8 meningar: Vilken känsla ger dikten, och hur skapas den?\n\nNär natten kommer\nstår jag på trappan och lyssnar,\nstjärnorna svärma i trädgården\noch jag står i mörkret.\nHör, en stjärna föll med en klang!\nGå icke ut i gräset med bara fötter;\nmin trädgård är full av skärvor.\n\n(svärma = svärmar, icke = inte, skärvor = vassa bitar)',
    checklista:['Skriver du vilken känsla dikten ger?','Tar du upp en bild i dikten?','Skriver du något om radbrytning, rytm eller ljud?','Har du med minst två citat?','Förklarar du vad citaten visar?'],
    exempel:'Dikten känns … Det beror på bilden av …',
    modell:{
      1:'Dikten känns stilla och lite farlig. Det är natt, och jaget står ”i mörkret”. Stjärnan faller ”med en klang”. Den går sönder som glas. Därför är trädgården ”full av skärvor”. Det är vackert, men man kan göra sig illa.',
      2:'Dikten går från stilla till spänd. I början står jaget ”på trappan och lyssnar”, och det är tyst. Sedan kommer ett rop: ”Hör, en stjärna föll med en klang!” Ljudet gör att stjärnan känns som glas. Den sista raden, ”min trädgård är full av skärvor”, står för sig själv. Där stannar läsaren, och varningen får mer tyngd. Det vackra har blivit något vasst.',
      3:'Känslan i dikten är dubbel: natten är vacker, men den går inte att röra vid. Stjärnorna ”svärma”, och ordet gör dem levande, som bin eller fåglar. När en av dem faller blir den plötsligt en sak av glas, som klingar och går sönder. Dikten är fri vers. Raderna är olika långa och saknar rim, så läsaren går långsamt, precis som den som lyssnar i mörkret. Uppmaningen ”Gå icke ut i gräset” vänder sig direkt till oss. Därför känns faran nära. Man kan tolka skärvorna som minnen av något vackert som har gått sönder. Jag tycker hellre att dikten säger att det som lyser starkast också kan såra.'
    }
  }
},
'svenska-ak8-filmens-sprak': {
  titel:'Filmens språk',
  forklaring:[
    'En film berättar med ord, bild och ljud på samma gång. [[Bildutsnittet|bildutsnitt]] bestämmer hur nära vi kommer. En [[närbild]] visar känslor. En [[totalbild]] visar platsen. En [[detaljbild]] visar en liten sak som är viktig.',
    'Vinkeln påverkar hur vi ser någon. I [[grodperspektiv]] tittar kameran uppåt, och personen kan se stark ut. I [[fågelperspektiv]] tittar den neråt, och personen kan se liten ut.',
    'Musik, andra ljud och tystnad ger stämning. Samma bild kan bli rolig eller kuslig beroende på musiken.',
    '[[Klippning]] är att sätta ihop bilder i en ordning. När två bilder kommer efter varandra kopplar vi ihop dem själva.'
  ],
  exempel:{ titel:'Exempel: Läsa en kort scen', steg:[
    'Scenen: En hand på ett dörrhandtag. Tystnad. Sedan ett ansikte i närbild.',
    'Utsnitt: Detaljbilden visar handen. Vi förstår att handtaget är viktigt.',
    'Ljud: Tystnaden gör att vi väntar på något.',
    'Klippning: Ansiktet kommer efter handen. Vi tror att personen tvekar inför att öppna.',
    'Slutsats: Ingen har sagt något, men vi förstår att personen är rädd för det som finns bakom dörren.'] },
  ord:{
    'bildutsnitt':'Hur mycket som syns i bilden.',
    'närbild':'En bild där vi bara ser ansiktet.',
    'totalbild':'En bild som visar hela platsen.',
    'detaljbild':'En bild av en liten del, till exempel en hand.',
    'grodperspektiv':'När kameran tittar uppåt.',
    'fågelperspektiv':'När kameran tittar neråt.',
    'klippning':'Att sätta ihop bilder i en ordning.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{
    uppgift:'Någon hittar en lapp i sin jacka. Skriv ett bildmanus med 4–6 bilder. Skriv för varje bild: vad vi ser, vilket utsnitt eller vilken vinkel det är och vad vi hör. Skriv sedan två meningar om vad du vill att tittaren ska känna. Personerna ska vara påhittade.',
    checklista:['Har varje bild ett utsnitt eller en vinkel?','Står det vad vi hör i varje bild?','Använder du minst två olika utsnitt?','Förklarar du vad tittaren ska känna?'],
    exempel:'Bild 1: Totalbild. En tom korridor. Vi hör …',
    modell:{
      1:'Bild 1: Totalbild. En tom korridor. Vi hör steg. Bild 2: Detaljbild. En hand hittar en lapp i fickan. Det är tyst. Bild 3: Närbild. Personen läser. Vi hör ett hjärta slå. Bild 4: Detaljbild. På lappen står det ”Titta upp”. Tittaren ska bli nyfiken. Därför visas texten sist.',
      2:'Bild 1: Totalbild. Ett tomt kapprum med en enda jacka kvar. Vi hör en dörr som slår igen långt bort. Bild 2: Halvbild. Lova tar på sig jackan. Kläder prasslar. Bild 3: Detaljbild. Fingrar drar upp en hopvikt lapp. Det blir tyst. Bild 4: Närbild. Lova läser och slutar andas. Bild 5: Detaljbild. Lappen: ”Det var inte jag.” En låg ton börjar. Jag vill att tittaren ska undra vad som har hänt. Därför visar jag Lovas ansikte före lappen.',
      3:'Bild 1: Detaljbild. En lapp glider ner i en jackficka. Glad musik från en fest. Bild 2: Totalbild i fågelperspektiv. Lova går ensam över en parkering i jackan. Musiken hörs svagare. Bild 3: Halvbild. Lova söker efter nycklarna. Bara vind. Bild 4: Detaljbild. Lappen vecklas ut, men vi ser bara baksidan. Bild 5: Närbild. Lovas ansikte, i tio sekunder, utan ljud. Bild 6: Totalbild. Lova vänder och går tillbaka mot ljuset. Musiken kommer tillbaka. Tittaren vet om lappen före Lova, och det skapar väntan. Jag visar aldrig texten. Då måste tittaren läsa ansiktet i stället för lappen, och det sista klippet blir svaret.'
    }
  }
},
'svenska-ak8-argumenterande-text': {
  titel:'Argumenterande text',
  forklaring:[
    'En argumenterande text vill övertyga läsaren. I inledningen står [[tesen|tes]], alltså det du vill att läsaren ska tycka.',
    'Sedan kommer två eller tre [[argument]] i var sitt stycke. Varje argument behöver [[stöd]]: ett exempel, en förklaring eller fakta.',
    'Ta också upp ett [[motargument]] och [[bemöt|bemöta]] det: ”Visserligen … men …” Då ser läsaren att du har tänkt på andra sidan. I avslutningen säger du tesen igen.',
    'Sambandsord binder ihop texten: för det första, dessutom, visserligen och därför.'
  ],
  exempel:{ titel:'Exempel: En argumenterande text i miniformat', steg:[
    'Tes: Jag anser att klassen borde ha en egen bokhylla.',
    'Argument med stöd: För det första läser man mer om böckerna finns nära. Den som är klar tidigt kan till exempel ta en bok direkt.',
    'Motargument som bemöts: Visserligen finns det böcker i biblioteket, men dit hinner man inte mitt i en lektion.',
    'Avslutning: Därför borde varje klassrum få en bokhylla.'] },
  ord:{
    'tes':'Textens huvudåsikt, det du vill att läsaren ska tycka.',
    'argument':'Ett skäl som stöder tesen.',
    'stöd':'Ett exempel, en förklaring eller fakta som visar att argumentet håller.',
    'motargument':'Ett skäl för den andra sidan.',
    'bemöta':'Att svara på ett motargument och visa varför din tes ändå håller.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{
    uppgift:'Skriv en argumenterande text i fem korta stycken. Välj en tes, för eller emot: ”Skolan borde ha spel att låna på rasten”, ”Skolan borde starta en skoltidning” eller en egen tes om något i skolan. Skriv till rektorn eller elevrådet.',
    checklista:['Står tesen i inledningen?','Har du två argument i var sitt stycke, med stöd till båda?','Tar du upp ett motargument och bemöter det?','Säger du tesen igen i avslutningen?','Är texten saklig, utan överdrifter och personangrepp?'],
    exempel:'Till elevrådet: Många vet inte vad de ska göra på rasten. Jag anser att …',
    modell:{
      1:'Till elevrådet\n\nPå rasten sitter många och väntar. Jag anser att skolan borde ha spel att låna.\n\nFör det första kan fler vara med. Till exempel kan fyra elever spela samma kortspel.\n\nDessutom lär man känna nya personer. I ett spel kan man vara med även om man inte känner alla.\n\nVisserligen kan spel försvinna, men vi kan skriva upp vem som lånar.\n\nDärför borde skolan ha spel att låna på rasten.',
      2:'Till rektorn\n\nNär vädret är dåligt fylls korridoren av elever som inte har något att göra. Jag anser att skolan borde ha spel att låna på rasten.\n\nFör det första blir rasten lugnare. Den som sitter och spelar springer inte runt.\n\nDessutom kan spel föra ihop elever från olika klasser. Till ett brädspel behövs ofta fyra personer, och då bjuder man in någon som är ledig.\n\nVisserligen kan delar försvinna eller gå sönder. Men om varje lån skrivs upp vet vi vem som ska lämna tillbaka spelet.\n\nDärför borde skolan köpa in några spel. Det är en liten sak som skulle göra rasten bättre för många.',
      3:'Till rektorn\n\nHur många elever sitter ensamma på rasten? Jag vet inte, men i min korridor ser jag några varje dag. Därför anser jag att skolan borde ha spel att låna.\n\nDet viktigaste skälet är att spel ger en anledning att prata. Att fråga ”Får jag vara med?” kräver mod, men det är enklare att fråga ”Behöver ni en till?”.\n\nEtt annat skäl är lugnet. Elever som har något att göra springer mindre i korridoren, och då kan lektionen efteråt börja i tid.\n\nVisserligen kan man invända att någon måste sköta utlåningen, och att lärarna redan har mycket att göra. Men det kan elevrådet ta ansvar för. Vi kan börja med fem spel under en månad och se hur det går.\n\nSkolan borde alltså ha spel att låna på rasten. Fungerar försöket har vi vunnit mycket, och annars har vi bara förlorat fem spel.'
    }
  }
}
  }
});

})();
/* === SLUT: texter === */

/* === OMRÅDE: sprakbruk === */
/* === OMRÅDE: sprakbruk (svenska åk 8) === */
/* Fakta om minoritetsspråken är kontrollerade mot språklagen (2009:600), lagen (2009:724) om nationella
   minoriteter och minoritetsspråk, regeringen.se och Skolverket, december 2026. Meningarna i Språken i Norden är ur FN:s
   allmänna förklaring om de mänskliga rättigheterna i FN:s översättningar, och orden är kontrollerade i Bokmålsordboka och Wiktionary. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Sveriges minoritetsspråk (svenska-ak8-minoritetssprak) ---------- */
const FEM = FIG.lastext('Fem språk med särskild ställning', [
  'Sedan år 2000 har fem språk ställning som nationella minoritetsspråk i Sverige: finska, jiddisch, meänkieli, romani chib och samiska.',
  'Finska, meänkieli och samiska har en historisk koppling till vissa områden. För de språken finns förvaltningsområden. Det är kommuner som har ett större ansvar för språket.',
  'Jiddisch och romani chib är inte knutna till något visst område. De kallas därför icke-territoriella.',
  'I hela landet ska kommuner, regioner och myndigheter skydda och främja alla fem språken.'
]);
const SAMISKA = FIG.lastext('Samiska är flera språk', [
  'Samerna är Sveriges urfolk. Sápmi, det område där samer har levt sedan lång tid, ligger i Norge, Sverige, Finland och Ryssland.',
  'I Sverige talas nordsamiska, lulesamiska, pitesamiska, umesamiska och sydsamiska. Språken är släkt med varandra, men skillnaderna kan vara stora. Den som talar nordsamiska förstår inte alltid den som talar sydsamiska.'
]);
const TECKEN = FIG.lastext('Svenskt teckenspråk', [
  'Svenskt teckenspråk är ett eget språk med egen grammatik.',
  'I språklagen står det att det allmänna, till exempel kommuner och myndigheter, ska skydda och främja svenskt teckenspråk. Den som är döv eller hörselskadad, eller som behöver teckenspråk av andra skäl, ska få möjlighet att lära sig, utveckla och använda det.',
  'Lagen räknar inte upp teckenspråket bland de nationella minoritetsspråken. Det nämns för sig, med ett liknande skydd.'
]);
const GRANS = FIG.lastext('En gräns längs älven', [
  'Fram till 1809 var Sverige och Finland samma rike. Då förlorade Sverige Finland till Ryssland, och en ny gräns drogs längs Torne älv.',
  'Människor på båda sidor om älven talade samma språk. På den svenska sidan påverkades språket sedan mycket av svenskan, medan finskan i Finland utvecklades på sitt eget håll.',
  'I dag heter språket på den svenska sidan meänkieli. Namnet betyder ”vårt språk”.'
]);
const SKOLAN = FIG.lastext('Språket i skolan', [
  'Under delar av 1900-talet fick barn på flera håll i Tornedalen inte tala finska i skolan. Det fanns inget förbud för hela landet, men det fanns lokala förbud.',
  'År 1957 beslutade riksdagen att de lokala förbuden skulle bort. Då hade de redan påverkat många familjer. En del föräldrar slutade att tala språket med sina barn.',
  'I dag är meänkieli ett eget språk med skydd i lagen.'
]);

const M1 = [
  V('Vilken rad innehåller bara nationella minoritetsspråk?', 'finska, jiddisch och samiska',
    [['finska, danska och samiska','Danska talas i ett grannland. Finns det med bland de fem?'],
     ['jiddisch, engelska och samiska','Engelska lär sig många i skolan. Finns det med bland de fem?']],
    ['Vilka fem språk har en särskild ställning i Sverige?','Gå igenom ett språk i taget på varje rad. Vilken rad håller hela vägen?'],
    'De fem är finska, jiddisch, meänkieli, romani chib och samiska. Danska och engelska hör inte dit.'),
  V('Vad är ett förvaltningsområde för ett minoritetsspråk?', 'Kommuner med ett större ansvar för språket',
    [['Platsen där språket en gång uppstod','Ett språk kan vara äldre än dagens kommuner. Vad säger ordet ”förvaltning”?'],
     ['Skolor där alla elever talar språket','Handlar det bara om skolor? Vad säger ordet ”förvaltning”?']],
    ['Förvalta betyder att sköta om något. Vem sköter om saker i samhället?','Läs det andra stycket i texten.'],
    'I förvaltningsområdena har kommunerna ett större ansvar, och de som bor där har fler rättigheter.', { figure:FEM }),
  fast({ kind:'text', instr:'Skriv ett årtal med siffror.', prompt:'Från vilket år har de fem språken ställning som nationella minoritetsspråk?', answer:'2000', accept:['år 2000'], figure:FEM,
    hints:['Vad är det för slags svar du letar efter: ett namn, en plats eller en tid?','Leta efter ordet ”ställning” i texten. Vad står det om när språken fick den?'],
    solution:'Språken har haft sin särskilda ställning sedan år 2000. De hade talats i Sverige långt före dess.',
    diagnose: raw => String(raw).trim() ? 'Leta efter ett årtal i texten. Vad står det att riksdagen gjorde då?' : null }),
  V('Vad ska gälla för minoritetsspråken i hela landet?', 'Samhället ska skydda och främja dem.',
    [['Alla elever ska lära sig ett av dem.','Står det något om att alla elever måste läsa dem? Vad ska kommuner och myndigheter göra?'],
     ['De får bara användas i norra Sverige.','Finns det någon sådan gräns i texten? Vad ska kommuner och myndigheter göra?']],
    ['Vad gäller överallt, och vad gäller bara i vissa kommuner?','Leta efter orden ”I hela landet” i texten.'],
    'Alla fem språken har skydd i hela landet. I förvaltningsområdena finns dessutom fler rättigheter.', { figure:FEM }),
  V('Vilken nationell minoritet är också Sveriges urfolk?', 'Samer',
    [['Tornedalingar','Tornedalingar är en nationell minoritet, och språket är meänkieli. Vilken grupp hör ihop med Sápmi?'],
     ['Sverigefinnar','Sverigefinnar är en nationell minoritet, och språket är finska. Vilken grupp hör ihop med Sápmi?']],
    ['Ett urfolk har levt i ett område sedan mycket lång tid. Vilket område kallas Sápmi?','De fem minoriteterna är judar, romer, samer, sverigefinnar och tornedalingar. Vilken av dem har flera egna språk som är släkt med varandra?'],
    'Samerna är både ett urfolk och en nationell minoritet.'),
  V('Vad betyder rubriken ”Samiska är flera språk”?', 'Det finns olika samiska språk som är släkt.',
    [['Alla samer kan tala minst två olika språk.','Står det något om hur många språk en person kan? Vad räknar texten upp?'],
     ['Samiskan är en blandning av andra språk.','Står det att språken är blandade? Vad räknar texten upp?']],
    ['Vad räknas upp i det andra stycket?','Titta på början av orden: nord-, lule-, pite- … Vad visar de?'],
    'I Sverige talas bland annat nordsamiska, lulesamiska och sydsamiska. De är släkt men inte likadana.', { figure:SAMISKA }),
  V('Vilket minoritetsspråk talas av tornedalingar, och har ett namn som betyder ”vårt språk”?', 'Meänkieli',
    [['Romani chib','Romani chib talas av romer. Vilket språk hör ihop med Tornedalen?'],
     ['Jiddisch','Jiddisch hör ihop med judisk kultur. Vilket språk hör ihop med Tornedalen?']],
    ['Tornedalen ligger vid gränsen mot Finland. Vilket språk är nära släkt med finska?','Två av språken är icke-territoriella, alltså inte knutna till ett visst område. Vilket är det inte?'],
    'Meän betyder ”vår” och kieli betyder ”språk”. Meänkieli är nära släkt med finska.'),
  V('Orden ”tjej” och ”lattjo” har svenskan lånat från ett av minoritetsspråken. Vilket?', 'Romani chib',
    [['Finska','Finskan har gett svenskan andra ord, till exempel pojke. Vilket av språken är inte knutet till ett visst område?'],
     ['Samiska','Från samiskan har svenskan lånat andra ord. Vilket av språken är inte knutet till ett visst område?']],
    ['Lånord visar att människor med olika språk har mötts. Vilket av de tre språken har talats på många håll i landet?','Språket talas i flera olika varianter och är icke-territoriellt.'],
    '”Tjej” och ”lattjo” kommer från romani chib, som talas av romer.'),
  V('Vad säger texten om svenskt teckenspråk?', 'Det är ett eget språk med egna regler.',
    [['Det är svenska som visas med händerna.','Läs den första meningen. Vad står det om grammatiken?'],
     ['Det är tillåtet bara för den som är döv.','Läs vilka som ska få möjlighet att lära sig det. Är det bara en grupp?']],
    ['Vad betyder det att ett språk har egen grammatik?','Läs det första stycket och jämför med varje alternativ.'],
    'Texten säger att teckenspråket är ett eget språk med egen grammatik.', { figure:TECKEN })
];

const M2 = [
  V('Vilka minoritetsspråk har förvaltningsområden?', 'finska, meänkieli och samiska',
    [['finska, jiddisch och romani chib','Två av de språken är inte knutna till något visst område. Vilka?'],
     ['jiddisch, meänkieli och samiska','Ett av de språken är inte knutet till något visst område. Vilket?']],
    ['Vilka språk har en historisk koppling till bestämda områden i Sverige?','Tänk på Tornedalen, Sápmi och platser där finskan har varit stark länge.'],
    'Finska, meänkieli och samiska har förvaltningsområden. Jiddisch och romani chib har skydd i hela landet men inga förvaltningsområden.'),
  V('En kommun ingår i förvaltningsområdet för finska. Vad har den som bor där rätt till?', 'Att tala finska med kommunen',
    [['Att få betalt för att lära sig finska','Handlar rättigheterna om pengar eller om att få använda språket?'],
     ['Att få all undervisning på finska','Det är ingen rättighet som följer med förvaltningsområdet. Var i vardagen ska språket kunna användas?']],
    ['Vad skulle göra att ett språk kan användas i vardagen?','Tänk dig att någon ringer till kommunen med en fråga. Vad är annorlunda där?'],
    'I ett förvaltningsområde får man använda språket i kontakt med kommunen, både muntligt och skriftligt.'),
  V('Vad menas med att ett minoritetsspråk är icke-territoriellt?', 'Det hör inte ihop med en särskild del av landet.',
    [['Det talas bara av människor i andra länder.','Hur kan det då vara ett minoritetsspråk i Sverige? Vad betyder ”territorium”?'],
     ['Det har inget skydd i den svenska lagen.','Hur många av de fem språken skyddas enligt texten? Vad betyder ”territorium”?']],
    ['Ett territorium är ett område. Vad betyder ”icke-” framför ett ord?','Läs vad texten säger om jiddisch och romani chib.'],
    'Icke-territoriella språk är inte knutna till ett visst område. De är skyddade i hela landet.', { figure:FEM }),
  V('Vad har de fem nationella minoritetsspråken gemensamt?', 'De har talats i Sverige under lång tid.',
    [['De är de fem största språken i Sverige.','Avgör antalet talare? Vad har språken för historia i landet?'],
     ['De är alla nära släkt med svenskan.','Är till exempel finska likt svenska? Vad har språken för historia i landet?']],
    ['Varför valde riksdagen just de fem språken?','Tänk på historien i stället för på hur stora eller lika språken är.'],
    'Språken och grupperna har en lång historia i Sverige. Därför är de en del av landets kulturarv.'),
  V('Vilken slutsats kan du dra av texten?', 'Den som kan ett samiskt språk förstår inte säkert de andra.',
    [['De samiska språken har bara funnits i Sverige och i Norge.','Vilka länder nämns i texten? Räkna dem.'],
     ['Alla som kan nordsamiska har lärt sig att förstå sydsamiska.','Vad säger den sista meningen om dem som talar nordsamiska?']],
    ['Vad säger texten om skillnaderna mellan språken?','Pröva varje alternativ mot texten. Vilket håller?'],
    'Skillnaderna kan vara stora. Den som talar nordsamiska förstår inte alltid sydsamiska.', { figure:SAMISKA }),
  V('Vilket påstående om jiddisch stämmer?', 'Det skrivs med hebreiska bokstäver.',
    [['Det har ett eget förvaltningsområde.','Vilka tre språk har förvaltningsområden? Är jiddisch ett av dem?'],
     ['Det är nära släkt med samiskan.','Jiddisch växte fram bland judar i Europa. Vilket stort språk i Europa är det släkt med?']],
    ['Vad vet du om hur jiddisch låter och ser ut?','Pröva att stryka det som gäller andra minoritetsspråk.'],
    'Jiddisch är släkt med tyska men skrivs med hebreiska bokstäver, från höger till vänster.'),
  V('En elev som tillhör en nationell minoritet vill läsa sitt minoritetsspråk som modersmål i skolan. Vad gäller?', 'Språket behöver inte talas hemma.',
    [['Minst fem elever måste vilja läsa.','Den regeln kan gälla andra språk. Har minoritetsspråken en starkare eller svagare rätt?'],
     ['Eleven måste redan kunna språket.','Många familjer har förlorat sitt språk. Hur skulle det då kunna tas tillbaka?']],
    ['Varför kan det vara så att ett barn inte har fått lära sig språket hemma?','Rätten är starkare för minoritetsspråken än för andra modersmål. Vilket alternativ passar med det?'],
    'Eleven behöver varken kunna språket eller tala det hemma. På så sätt kan ett språk tas tillbaka.'),
  V('I vilken lag står det både att svenska är huvudspråk och vilka de nationella minoritetsspråken är?', 'Språklagen',
    [['Skollagen','Den lagen handlar om förskola och skola. Vad handlar frågan om?'],
     ['Arbetsmiljölagen','Den lagen handlar om hur man har det på jobbet och i skolan. Vad handlar frågan om?']],
    ['Vad är det gemensamma ämnet i de två sakerna som står i lagen?','Lagars namn säger ofta vad de handlar om.'],
    'Språklagen från 2009 säger att svenska är huvudspråk. Där räknas också minoritetsspråken upp, och svenskt teckenspråk nämns.'),
  V('Vad är skillnaden i språklagen mellan svenskt teckenspråk och till exempel finska?', 'Teckenspråket hör inte till de fem nationella språken.',
    [['Teckenspråket har inget skydd från samhället.','Vad ska det allmänna göra enligt texten? Var i lagen nämns teckenspråket?'],
     ['Teckenspråket får bara användas i vissa skolor.','Vad står det om att lära sig och använda det? Var i lagen nämns teckenspråket?']],
    ['Vad är likadant för språken, och vad skiljer sig?','Läs det sista stycket i texten.'],
    'Båda ska skyddas och främjas. Men teckenspråket nämns för sig och hör inte till de fem nationella minoritetsspråken.', { figure:TECKEN })
];

const M3 = [
  V('Varför har jiddisch och romani chib inga förvaltningsområden?', 'De som talar språken har inte varit samlade i ett visst område.',
    [['Språken fick sitt skydd i lagen långt efter de tre andra språken.','När fick de fem språken sin ställning? Vad är ett förvaltningsområde byggt på?'],
     ['Språken används inte längre av någon som bor och lever i Sverige.','Skulle de då vara nationella minoritetsspråk? Vad är ett förvaltningsområde byggt på?']],
    ['Vad måste ett språk ha för att det ska gå att rita ut på en karta?','Läs om skillnaden mellan de tre språken och de två.'],
    'Förvaltningsområden bygger på en koppling till vissa platser. Jiddisch och romani chib har talats på många håll i landet. De skyddas i stället av reglerna för hela landet.', { figure:FEM }),
  V('En elev har skrivit tre meningar. Vilken mening har ett sakfel?', 'Alla fem språken har förvaltningsområden.',
    [['Språken fick sin ställning år 2000.','Det stämmer, reglerna började gälla då. Vilken mening säger för mycket?'],
     ['Samiska är flera språk och inte ett.','Nordsamiska och sydsamiska är två exempel. Vilken mening säger för mycket?']],
    ['Vilken mening påstår något om alla fem? Stämmer det för vart och ett av språken?','Tänk på skillnaden mellan territoriella och icke-territoriella språk.'],
    'Bara finska, meänkieli och samiska har förvaltningsområden.', { instr:'Hitta felet.' }),
  V('Du skriver en faktatext. Vilken mening är mest saklig?', 'En del samer talar samiska, andra gör det inte.',
    [['Alla samer talar samiska hemma varje dag.','Hur många undantag behövs för att meningen ska vara fel?'],
     ['Samiska är ett ovanligt och spännande språk.','Är det fakta eller en åsikt? Och är samiska ett enda språk?']],
    ['Vilken mening går att försvara om någon granskar den?','Leta efter ord som drar alla över en kam och ord som värderar.'],
    'Att höra till en grupp och att tala ett språk är inte samma sak. En saklig text undviker att säga att ”alla” i en grupp gör likadant.'),
  V('Någon säger: ”Minoritetsspråken är mer värda än andra språk, för de står i lagen.” Vilket svar är mest sakligt?', 'Språk är lika mycket värda, men de fem har en lång historia här och ett eget skydd.',
    [['Det stämmer, och därför får andra språk inte användas i skolan eller på arbetsplatser.','Finns det något sådant förbud? Vad säger lagen om andra modersmål?'],
     ['Det stämmer inte alls, för lagen nämner inga andra språk än svenskan och engelskan.','Vilka fem språk räknas upp i språklagen?']],
    ['Betyder ett särskilt skydd att något är mer värt?','Skilj på två frågor: vad är ett språk värt, och varför behöver vissa språk skydd?'],
    'Skyddet handlar om historia och om att språken riskerar att försvinna. Lagen säger också att den som har ett annat modersmål ska få möjlighet att utveckla och använda det.'),
  V('Vilken rättighet hjälper mest direkt till att små barn får ett språk med sig?', 'Förskola på språket',
    [['Beslut från kommunen på språket','Vem läser ett beslut från kommunen? Vilka ska få språket med sig i frågan?'],
     ['Äldreomsorg på språket','Det är viktigt för dem som är äldre. Vilka ska få språket med sig i frågan?']],
    ['Var tillbringar små barn mycket av sin tid?','Vilken rättighet gör att barn hör och använder språket varje dag?'],
    'I förskolan hör och använder barnen språket varje dag. Då kan det föras vidare till en ny generation.'),
  V('Vilken av rättigheterna är särskild för förvaltningsområdena?', 'Att kommunen ska erbjuda förskola på språket',
    [['Att kommunen ska informera om rättigheterna','Behöver man få veta sina rättigheter bara på vissa platser?'],
     ['Att samhället ska skydda och främja språket','Vad gäller för alla fem språken, oavsett var man bor?']],
    ['Vad gäller i hela landet, och vad kräver att kommunen har ett större ansvar?','Vilken rättighet behöver personal som kan språket på en viss plats?'],
    'Information, skydd och främjande gäller i hela landet. I ett förvaltningsområde ska kommunen dessutom erbjuda förskola på språket.'),
  V('Vad visar texten om hur språk kan utvecklas?', 'En ny gräns kan få ett språk att gå åt två håll.',
    [['Ett språk slutar att ändras när en gräns dras.','Vad hände med språket på den svenska sidan efter 1809?'],
     ['Ett nytt språk uppstår samma dag som en gräns.','Vad talade människorna precis när gränsen drogs? Hur gick förändringen till?']],
    ['Vad talade människorna före 1809? Vad hände sedan på var sida?','Vad påverkade språket på den svenska sidan?'],
    'Språket var detsamma, men efter 1809 utvecklades det på olika sätt på var sida. Med tiden blev skillnaderna större.', { figure:GRANS }),
  V('Vilken följd fick förbuden enligt texten?', 'Färre barn fick lära sig språket hemma.',
    [['Fler skolor började att undervisa på finska.','Vad fick barnen inte göra i skolan? Vad hände sedan i familjerna?'],
     ['Riksdagen förbjöd språket i hela landet.','Vad beslutade riksdagen 1957? Vad hände sedan i familjerna?']],
    ['Vad gjorde en del föräldrar?','Ett språk förs vidare från vuxna till barn. Var bröts kedjan?'],
    'En del föräldrar slutade att tala språket med sina barn. Så kan ett språk försvagas även när ett förbud är borta.', { figure:SKOLAN }),
  V('Vad har svenskt teckenspråk och de nationella minoritetsspråken gemensamt i språklagen?', 'Det allmänna ska skydda och främja dem.',
    [['De har egna förvaltningsområden i landet.','Gäller det ens alla fem minoritetsspråken? Vad säger texten om skyddet?'],
     ['De räknas upp i samma lista över språk.','Läs det sista stycket. Var nämns teckenspråket?']],
    ['Vad är samhällets ansvar för språken?','Läs det andra stycket och jämför med det du vet om de fem språken.'],
    'Ansvaret är detsamma: det allmänna ska skydda och främja. Teckenspråket står för sig i lagen, men skyddet liknar minoritetsspråkens.', { figure:TECKEN })
];

/* ---------- Del 2: Variera språket (svenska-ak8-variera-spraket) ---------- */
const MORRIS1 = FIG.lastext('Katten Morris, version 1', [
  'Morris satt vid fönstret. Morris såg en fågel. Fågeln var fin. Morris hoppade ner. Morris gick ut.'
]);
const MORRIS2 = FIG.lastext('Katten Morris, version 2', [
  'Morris satt vid fönstret och blinkade mot solen. Plötsligt rörde sig något i busken. En fågel! Katten hoppade ner från brädan och smög ut genom luckan.'
]);
const MORRIS = MORRIS1 + MORRIS2;

const O1 = [
  fast({ kind:'text', instr:'Skriv ett ord.', prompt:'Vilket ord börjar flest meningar i texten?', answer:'Morris', accept:['morris'], figure:MORRIS1,
    hints:['Vilket ord hör du om och om igen när du läser högt?','Titta bara på det första ordet i varje mening och räkna.'],
    solution:'Fyra av de fem meningarna börjar med ”Morris”. Då blir texten enformig.',
    diagnose: raw => String(raw).trim() ? 'Titta på det första ordet efter varje punkt. Vilket kommer tillbaka oftast?' : null }),
  V('”Ekorren var snabb.” Vilket ord kan du byta till utan att betydelsen ändras mycket?', 'kvick',
    [['mjuk','Hur skulle du visa att något är mjukt? Handlar det om farten?'],['långsam','Betyder det ungefär samma sak, eller tvärtom?']],
    ['Vad betyder ”snabb”? Vilket ord handlar om samma sak?','Sätt in orden i meningen. Vilket gör att läsaren ser samma ekorre?'],
    '”Kvick” och ”snabb” är synonymer. De betyder ungefär samma sak.'),
  V('Vilket ord är mest exakt i stället för ”sa” i repliken?', 'viskade',
    [['ropade','Vad händer med bebisen om Sara ropar?'],['frågade','Är repliken en fråga? Hur låter rösten när någon sover i närheten?']],
    ['Hur låter Saras röst?','Läs repliken högt så som Sara borde säga den.'],
    'Sara vill inte väcka bebisen. ”Viskade” visar hur rösten låter, och det gör inte ”sa”.', { figure:FIG.lastext(null, ['– Tyst, annars vaknar bebisen, sa Sara.']) }),
  V('”Sara gick till bussen efter skolan.” Hur blir meningen om den börjar med tiden?', 'Efter skolan gick Sara till bussen.',
    [['Efter skolan Sara gick till bussen.','Läs meningen högt. Vilket ord brukar komma direkt efter tiden?'],
     ['Till bussen gick Sara efter skolan.','Vad börjar den meningen med: en tid eller en plats?']],
    ['Vilka ord i meningen säger när det händer?','När meningen börjar med tiden byter två ord plats. Vilka?'],
    'Tiden är ”efter skolan”. När den står först kommer verbet ”gick” före ”Sara”.'),
  V('Du vill att meningen ska betyda motsatsen: ”Skolan tillåter skor inomhus.” Vilket ord byter du till?', 'förbjuder',
    [['godkänner','Får man ha skor då? Betyder ordet motsatsen eller nästan samma sak?'],['föreslår','Är det ett nej? Vad är motsatsen till att något är tillåtet?']],
    ['Vad gäller för skorna om det är tvärtom?','Tänk på en skylt med ett streck över. Vad gör den?'],
    'Motsatsen till ”tillåter” är ”förbjuder”. Synonymer och motsatsord måste väljas med omsorg, annars ändras betydelsen.'),
  V('”Soppan var bra.” Vilket ord säger mer exakt på vilket sätt soppan var bra?', 'välsmakande',
    [['underhållande','Kan man säga så om en film eller en match? Vad märker man med en soppa?'],['noggrann','Vem kan vara noggrann? Vad märker man med en soppa?']],
    ['Vilket sinne använder man mest när man äter soppa?','”Bra” kan betyda många saker. Vad passar till mat?'],
    '”Bra” kan man säga om allt. ”Välsmakande” säger att det var smaken som var bra.'),
  V('Vad betyder uttrycket ”att ha is i magen”?', 'att vara lugn och vänta',
    [['att frysa ordentligt','Uttryck betyder ofta något annat än orden för sig. När har du hört det?'],['att vara mycket hungrig','Handlar det om mat? När har du hört uttrycket?']],
    ['Handlar uttrycket om riktig is?','Pröva det här: ”Det var spännande in i det sista, men målvakten hade is i magen.” Hur var målvakten?'],
    'Den som har is i magen behåller lugnet och stressar inte. Uttryck kan variera en text om de passar.'),
  V('”Boken låg på bordet. Boken var röd.” Vilket ord kan ersätta ”Boken” i den andra meningen?', 'Den',
    [['Det','Säger man ”det boken” eller ”den boken”?'],['De','Hur många böcker handlar det om?']],
    ['Heter det ”en bok” eller ”ett bok”?','Vilket litet ord brukar du använda om en enda sak med ”en”?'],
    'Det heter ”en bok”, så ”den” passar. Då slipper man upprepa ordet, och läsaren förstår ändå.'),
  V('Vad har skribenten gjort för att variera version 2?', 'Låtit meningarna börja på olika sätt',
    [['Gjort alla meningar ungefär lika långa','Jämför den kortaste och den längsta meningen i version 2.'],
     ['Bytt ut katten mot ett helt annat djur','Vem handlar version 2 om? Titta på det första ordet i varje mening.']],
    ['Vad skiljer de två versionerna när du läser dem högt?','Skriv upp det första ordet i varje mening i båda versionerna.'],
    'I version 2 börjar meningarna med ”Morris”, ”Plötsligt”, ”En” och ”Katten”. Händelsen är densamma.', { figure:MORRIS })
];

const O2 = [
  V('Varför är det ofta bra att variera hur meningarna börjar i en berättelse?', 'Texten flyter bättre och känns inte enformig.',
    [['Texten blir längre och ser mer genomarbetad ut.','Blir en text bättre av att bli längre? Hur låter en text där varje mening börjar med ”Sen”?'],
     ['Det finns en skrivregel som säger att man måste.','Är det en regel eller ett val? Hur låter en text där varje mening börjar med ”Sen”?']],
    ['Tänk dig en text där varje mening börjar med ”Sen”. Hur låter den?','Tänk på läsaren. Vad märker läsaren när meningarna börjar olika?'],
    'När meningarna börjar på olika sätt får texten en bättre rytm. Det är ett val man gör för läsarens skull.'),
  V('I vilken mening passar uttrycket ”lägga näsan i blöt”?', 'Liam ville veta allt om grannarnas gräl.',
    [['Liam ramlade i vattnet vid bryggan.','Då blev näsan blöt på riktigt. Vad betyder uttrycket egentligen?'],
     ['Liam var snuvig i flera dagar i mars.','Då rann nog näsan på riktigt. Vad betyder uttrycket egentligen?']],
    ['Menas en riktig näsa?','Uttrycket handlar om den som är för nyfiken. Vad är personen nyfiken på?'],
    '”Att lägga näsan i blöt” är att lägga sig i andras saker.'),
  V('I en faktatext om vulkaner byter en elev ut ”lavan” mot ”sörjan”, ”massan” och ”smeten”. Vad är problemet?', 'Läsaren kan tro att det är olika saker.',
    [['Det blir för många korta meningar i texten.','Ändras meningarnas längd av att man byter ett ord? Vad ska läsaren förstå?'],
     ['Texten får alldeles för få synonymer i sig.','Har eleven använt få eller många olika ord? Vad ska läsaren förstå?']],
    ['Vad är viktigast i en faktatext?','Tänk dig en läsare som inte vet något om vulkaner. Hur många ämnen handlar texten om för den läsaren?'],
    'I en faktatext upprepar man ämnesorden. ”Lava” har en bestämd betydelse, men ”sörja” och ”smet” kan vara vad som helst.'),
  V('Vilken version blandar korta och långa meningar?', 'Vi letade i en timme, både under soffan och bakom hyllan. Ingenting. Var var nyckeln?',
    [['Vi letade i en timme. Vi letade under soffan. Vi letade bakom hyllan. Nyckeln var borta.','Räkna orden i varje mening. Skiljer sig längden mycket?'],
     ['Vi letade i en timme under soffan och bakom hyllan, men vi hittade tyvärr aldrig den lilla nyckeln.','Hur många meningar är det? Går det att blanda då?']],
    ['Hur många ord har varje mening?','Leta efter en version där en mening är mycket kortare än en annan.'],
    'En lång mening följs av ett enda ord: ”Ingenting.” Kontrasten gör att läsaren stannar upp.'),
  V('Vilket ord visar den starkaste glädjen?', 'överlycklig',
    [['belåten','Den som är belåten är nöjd på ett lugnt sätt. Vilket ord säger mest?'],['glad','Det är det vanliga ordet. Vilket ord säger mest?']],
    ['Synonymer kan vara olika starka. Vilket ord skulle du använda om det bästa som har hänt?','Ställ orden på en linje från lite glad till mycket glad.'],
    'Orden betyder ungefär samma sak men är olika starka: belåten, glad, överlycklig. Välj det som stämmer med känslan.'),
  V('Du vill börja meningen med ”När vi hade ätit”. Vilken fortsättning är rätt?', 'började vi spela brännboll.',
    [['vi började spela brännboll.','Läs hela meningen högt. Vilket ord ska komma direkt efter ”ätit”?'],
     ['brännboll vi började spela.','Läs hela meningen högt. Var brukar verbet stå?']],
    ['Jämför med ”Efter maten …”. Hur fortsätter du?','I svenskan kommer verbet på andra plats i en vanlig huvudsats. Hela ”När vi hade ätit” räknas som första plats.'],
    '”När vi hade ätit” står först. Då kommer verbet ”började” före ”vi”.'),
  V('”Räven gick tyst och försiktigt över gården.” Vilket verb säger samma sak med ett ord?', 'smög',
    [['rusade','Hur snabbt går det då? Är det försiktigt?'],['stampade','Hur låter det? Är det tyst?']],
    ['Hur rör sig någon som inte vill bli upptäckt?','Välj det verb som gör ”tyst och försiktigt” onödigt.'],
    '”Smög” betyder att gå tyst och försiktigt. Ett exakt verb kan ersätta flera ord.'),
  V('Skolans webbplats ska ha en kort notis om ett studiebesök. Vilken mening passar syftet?', 'I tisdags besökte klass 8B stadens museum.',
    [['Åh, vilken magisk dag vi fick på museet!','Den passar i ett personligt brev. Vad vill den som läser en notis veta?'],
     ['Gissa vart vi drog i tisdags, hörni!','Den passar när man pratar med kompisar. Vad vill den som läser en notis veta?']],
    ['Vad är syftet med en notis: att informera eller att underhålla?','Leta efter meningen som svarar på vem, vad, var och när.'],
    'En notis ska informera kort och sakligt. Den levande stilen passar bättre i en berättelse.'),
  V('Vilken ändring gör dialogen bättre?', 'Stryka ”sa Amira” där det ändå är tydligt',
    [['Byta alla tre ”sa” mot ”skrek” och ”vrålade”','Passar det till det som sägs? Vad händer när starka ord används för ofta?'],
     ['Lägga till ”sa” en gång till i varje replik','Blir det mer eller mindre upprepning då?']],
    ['Behöver läsaren alltid få veta vem som talar?','Två personer turas om att tala. Vilken information klarar sig läsaren utan?'],
    'När två personer turas om förstår läsaren vem som talar. Då kan man stryka ”sa” ibland i stället för att byta ut det.', { figure:FIG.lastext(null, ['– Kommer du? sa Amira.','– Snart, sa Liam.','– Skynda dig då, sa Amira.']) })
];

const O3 = [
  V('”Liam ___ att hunden hade ätit upp läxan.” Vilket verb visar att den som berättar tvivlar?', 'påstod',
    [['berättade','Det är neutralt. Vilket ord säger att det kanske inte är sant?'],['förklarade','Då låter det som att Liam har rätt. Vilket ord säger att det kanske inte är sant?']],
    ['Orden kan alla ersätta ”sa”, men de säger olika mycket om sanningen. Hur?','Pröva att lägga till ”men ingen trodde på det” efter varje ord. Var passar det bäst?'],
    '”Påstod” antyder att det inte är säkert. Ordval kan alltså avslöja vad den som skriver tycker.'),
  V('”Eleven öppnade dörren. Tolvåringen gick in. Skolungdomen hälsade på läraren.” Texten handlar om en enda person. Vad har gått fel?', 'Det låter som om tre personer är med.',
    [['Det saknas verb som visar vad som händer.','Leta efter vad som görs i varje mening. Hur många personer verkar det vara?'],
     ['Det är samma ord i början av varje mening.','Jämför det första ordet i varje mening. Hur många personer verkar det vara?']],
    ['Vad har skribenten försökt undvika?','Läs texten som om du inte visste något. Vem gör vad?'],
    'Skribenten ville undvika upprepning, men bytena gör läsaren osäker. Ett enkelt ”hen”, ”hon” eller ”han” hade varit tydligare.'),
  V('”Vi väntade. Vi väntade på bussen, vi väntade på ett sms, vi väntade på att något skulle hända.” Vad ger upprepningen för effekt?', 'Väntan känns lång för läsaren.',
    [['Väntan får ett lyckligt slut.','Berättar texten hur det går? Vad händer när du läser samma ord fyra gånger?'],
     ['Väntan går inte att minnas.','Vad fastnar mest i minnet efter läsningen? Hur många gånger kommer det?']],
    ['Tror du att skribenten har gjort så med flit? Varför?','Läs texten högt. Hur känns rytmen?'],
    'Upprepningen är medveten. När ordet kommer om och om igen känner läsaren hur tiden går långsamt.'),
  V('I vilken situation passar uttrycket ”gå som katten kring het gröt”?', 'Omar pratar om allt utom det viktiga.',
    [['Omar säger direkt vad som är problemet.','Går katten rakt på gröten eller runt den?'],
     ['Omar äter upp sin mat före alla andra.','Handlar uttrycket om riktig mat? Vad gör katten med gröten?']],
    ['Varför går katten runt gröten i stället för att äta?','Vad kan ”den heta gröten” vara i ett samtal?'],
    'Uttrycket betyder att man undviker att säga det viktiga. Man går runt det, som katten runt gröten.'),
  V('Du skriver ett mejl till kommunen: ”Vi vill ___ om lokalen är ledig.” Vilket ord passar stilen?', 'undersöka',
    [['kolla','Det ordet passar i ett sms till en kompis. Hur skriver man till någon man inte känner?'],['spana in','Det uttrycket är vardagligt. Hur skriver man till någon man inte känner?']],
    ['Vem är mottagaren?','Orden betyder ungefär samma sak men hör hemma i olika sammanhang. Vilket är mest formellt?'],
    'Synonymer kan ha olika stil. ”Undersöka” är neutralt och passar i ett formellt mejl.'),
  V('De tre meningarna ska bli en spännande avslutning. Vilken ordning blir bäst?', 'C – B – A',
    [['A – C – B','Om de redan ser stugan, varför behöver de då följa ett ljud?'],
     ['B – A – C','Mening B börjar med ”Då”. Vad pekar det ordet tillbaka på?']],
    ['Vad är problemet, vad förändras och hur slutar det?','Titta på hur meningarna börjar. Vilken behöver något före sig?'],
    'Först kommer problemet, sedan ljudet som förändrar läget och sist stugan. Meningarna börjar dessutom på tre olika sätt.', { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Framför oss lyste stugans fönster.','B: Då hördes en klocka, och vi följde ljudet.','C: I en timme hade vi gått vilse i dimman.']) }),
  V('Vad gör den korta meningen ”En fågel!” i version 2?', 'Den visar att något händer hastigt.',
    [['Den förklarar vilken art fågeln är.','Får vi veta om det är en skata eller en mes? Hur läser du en så kort mening?'],
     ['Den binder ihop två långa stycken.','Hur många stycken har texten? Hur läser du en så kort mening?']],
    ['Vad händer med tempot när du läser den högt?','Jämför med meningarna före och efter. Hur långa är de?'],
    'Efter två längre meningar kommer två ord och ett utropstecken. Tempot ökar, och läsaren upptäcker fågeln samtidigt som katten.', { figure:MORRIS2 }),
  V('Du skriver om samma skolresa två gånger: som en berättelse och som en saklig notis. Vad bör vara likadant i båda texterna?', 'Vad som hände och när det hände',
    [['Hur många detaljer som beskrivs','Hur mycket plats har en notis? Vad får inte ändras när syftet ändras?'],
     ['Vilka känslor som texten väcker','Är det syftet med en notis? Vad får inte ändras när syftet ändras?']],
    ['Vad styrs av syftet, och vad styrs av verkligheten?','Tänk på vad som händer om de två texterna säger emot varandra.'],
    'Fakta ska stämma i båda. Ordval, detaljer och känsla anpassar man efter syftet.'),
  V('”Nästan alla kom i tid.” Vilken omskrivning behåller betydelsen?', 'Bara några få var sena.',
    [['Ingen var sen den dagen.','Vad gör ordet ”nästan” med meningen?'],['Flera kom inte alls den dagen.','Säger meningen något om att någon inte kom? Vad gör ordet ”nästan”?']],
    ['Hur många var sena enligt den första meningen: ingen, några få eller många?','När man varierar får innehållet inte ändras. Pröva varje alternativ mot ”nästan alla”.'],
    'Nästan alla kom i tid, alltså var det några få som inte gjorde det. Omskrivningen säger samma sak från andra hållet.')
];

/* ---------- Ny del: Språken i Norden (svenska-ak8-spraken-i-norden) ---------- */
const KORTA = FIG.lastext('Samma mening på tre språk', [
  'Svenska: Alla människor är födda fria och lika i värde och rättigheter.',
  'Norska (bokmål): Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.',
  'Danska: Alle mennesker er født frie og lige i værdighed og rettigheder.']);
const SEXKORT = FIG.lastext('Tre språk till', [
  'A: Kaikki ihmiset syntyvät vapaina ja tasavertaisina arvoltaan ja oikeuksiltaan.',
  'B: Hver maður er borinn frjáls og jafn öðrum að virðingu og réttindum.',
  'C: Buot olbmot leat riegádan friddjan ja olmmošárvvu ja olmmošvuoigatvuođaid dáfus.']);
const NYNORSKA = FIG.lastext('Två sätt att skriva norska', [
  'Bokmål: Alle mennesker er født frie. De er utstyrt med fornuft og samvittighet.',
  'Nynorska: Alle menneske er fødde til fridom. Dei har fått fornuft og samvit.']);

const N1 = [
  V('Vad heter ”människor” på norska och danska?', 'mennesker',
    [['rettigheter','Vilket svenskt ord liknar det? Titta på ordens plats i meningen.'],['født','Det betyder född. Vilket ord kommer direkt efter ”Alle”?']],
    ['Titta på början av meningen.','På svenska står det ”Alla människor”. Vad står på samma plats?'],
    'Alle mennesker betyder alla människor. Ordet är likadant på norska och danska.', { figure:KORTA }),
  V('Vilka tre språk är så lika att vi ofta förstår varandra?', 'svenska, norska och danska',
    [['svenska, finska och samiska','Kan du läsa finska utan att ha lärt dig det?'],['svenska, isländska och grönländska','Ett av dem är inte ens släkt med svenska. Vilka språk har du kunnat läsa här?']],
    ['Vilka länder ligger väster och söder om Sverige?','Vilka språk har ord som liknar våra?'],
    'De tre språken är nära släkt. Därför kan vi ofta läsa och förstå varandra.'),
  V('Vilket språk är A?', 'finska',
    [['isländska','Isländska har bokstäver som ð. Ser du någon sådan i A?'],['danska','Danska har ord som liknar svenska. Känner du igen något ord i A?']],
    ['Titta på de dubbla vokalerna: aa, ii.','Vilket av våra grannspråk liknar inte svenska alls?'],
    'Dubbla vokaler och många ä är typiskt för finska. Orden liknar inte svenska.', { figure:SEXKORT }),
  V('Vilken bokstav finns i isländska men inte i svenska?', 'ð',
    [['ö','Den finns i svenska ord som sjö. Titta på mening B igen.'],['å','Den finns i svenska ord som båt. Titta på mening B igen.']],
    ['Titta på mening B.','Leta efter en bokstav som liknar ett d med ett streck.'],
    'Bokstaven ð finns i till exempel maður, som betyder människa eller man.', { figure:SEXKORT }),
  V('På norska och danska betyder ”by” något annat än på svenska. Vad?', 'stad',
    [['hus','”Oslo er en by.” Är Oslo ett hus?'],['skog','”Oslo er en by.” Är Oslo en skog?']],
    ['Läs meningen: ”Oslo er en by.”','Vad är Oslo?'],
    'By betyder stad. Ordet ser ut som vårt by men betyder något annat.'),
  V('Vad är en falsk vän när man pratar om språk?', 'Ett ord som ser likadant ut men betyder något annat',
    [['Ett ord som inte finns i någon ordbok','Finns ”by” i den danska ordboken? Vad är det som lurar oss?'],['Ett ord som är oartigt att säga högt','Är ”by” oartigt? Vad är det som lurar oss?']],
    ['Tänk på ordet by på svenska och danska.','Vad gör att man blir lurad?'],
    'Falska vänner lurar oss, för de ser bekanta ut men har en annan betydelse.'),
  V('Vad heter de två sätten att skriva norska?', 'bokmål och nynorska',
    [['norska och färöiska','Färöiska är ett eget språk. Vad heter de två norska skriftspråken?'],['högnorska och lågnorska','Så kallas de inte. Ett av namnen börjar med ”bok”.']],
    ['Ett av namnen börjar med ”bok”.','Det andra namnet börjar med ”ny”.'],
    'Bokmål är vanligast. Nynorska används också, till exempel i skolor och i medier.'),
  V('Norska har ”rettigheter”. Hur stavas ordet på danska?', 'rettigheder',
    [['rettigheter','Så stavas det på norska. Titta på den danska meningen.'],['rättigheter','Så stavas det på svenska. Titta på den danska meningen.']],
    ['Titta på det sista ordet på den danska raden.','En bokstav är utbytt mot en mjukare.'],
    'Danska har ofta d där norska har t: rettigheder.', { figure:KORTA }),
  V('Var talas grönländska?', 'På Grönland',
    [['På Gotland','Där talar man svenska och gotländska. Titta på ordet grönländska igen.'],['På Island','Där talar man isländska. Titta på ordet grönländska igen.']],
    ['Titta på början av ordet.','Det är världens största ö.'],
    'Grönländska talas på Grönland. Det är ett inuitspråk och är inte släkt med svenska.')
];

const N2 = [
  V('Vilket mönster ser du mellan norska och danska i ”rettigheter” och ”rettigheder”?', 'Danska har ofta d där norska har t.',
    [['Danska har ofta t där norska har d.','Titta en gång till på vilken rad som har d.'],['Danska saknar ofta slutet av orden.','Är det danska ordet kortare? Räkna bokstäverna.']],
    ['Jämför bokstav för bokstav.','Vilken bokstav skiljer?'],
    'Samma mönster finns i ”mot” och ”mod”, ”utstyrt” och ”udstyret”.', { figure:KORTA }),
  V('En norsk elev skriver: ”Læreren vår er litt rar.” Vad menar eleven?', 'Läraren är lite konstig.',
    [['Läraren är lite snäll.','Så hade det varit på danska. Vad betyder rar på norska?'],['Läraren är lite sträng i dag.','Rar har inte med stränghet att göra. Är det beröm på norska?']],
    ['Rar är en falsk vän. På norska är det inte beröm.','Tänk på något som är ovanligt.'],
    'På norska betyder rar konstig. På danska betyder det snäll eller trevlig, ungefär som på svenska.'),
  V('En dansk vän skriver: ”Jeg grinede under hele filmen.” Vad hände?', 'Vännen skrattade.',
    [['Vännen grät.','Så hade det varit på norska. Vad betyder grine på danska?'],['Vännen sov.','Grine är något som hörs. Vad betyder det på danska?']],
    ['Grine betyder olika saker på norska och danska.','På norska är man ledsen. Vad är man på danska?'],
    'På danska betyder grine skratta. På norska betyder det gråta.'),
  V('Vilka två språk hör till samma språkfamilj?', 'finska och samiska',
    [['finska och svenska','Länderna är grannar, men liknar orden varandra?'],['samiska och norska','De talas i samma land, men har de samma ursprung?']],
    ['Tänk på vilka som inte liknar svenska.','Språk kan talas nära varandra utan att vara släkt.'],
    'Finska och de samiska språken är uraliska språk. Svenska och norska är nordiska språk.'),
  V('Vilket språk är C?', 'nordsamiska',
    [['finska','Finska har inte bokstäver som đ och š i vanliga ord. Vilket språk är släkt med finska?'],['färöiska','Färöiska liknar isländska. Känner du igen något ord i C?']],
    ['Titta på bokstäverna á, š och đ.','Det talas i norra Norge, Sverige och Finland.'],
    'Bokstäverna š och đ är typiska för nordsamiska, som är det största samiska språket.', { figure:SEXKORT }),
  V('Vilket ord på nynorska betyder ”de”?', 'Dei',
    [['Alle','Det betyder alla. Titta på början av den andra meningen.'],['fødde','Det betyder födda. Titta på början av den andra meningen.']],
    ['Jämför bokmål: ”De er utstyrt …”','Vilket ord står på samma plats på nynorska?'],
    'På bokmål heter det ”de” och på nynorska ”dei”.', { figure:NYNORSKA }),
  V('Varför är falska vänner kluriga?', 'Man tror att man förstår och frågar därför inte.',
    [['Man måste slå upp vartenda ord i texten.','Slår man upp ett ord som man tror att man kan?'],['Man kan aldrig förstå hela den andra texten.','Kan sammanhanget hjälpa? Vad är det som lurar oss?']],
    ['Vad gör man när man möter ett helt okänt ord?','Vad gör man när ordet ser bekant ut?'],
    'Ett okänt ord slår man upp. En falsk vän ser bekant ut, så man märker inte misstaget.'),
  V('Du förstår inte vad en dansk säger. Vad hjälper mest?', 'Att be personen tala långsamt eller skriva ordet',
    [['Att säga samma sak en gång till med mycket högre röst','Var det ljudstyrkan som var problemet?'],['Att låtsas förstå och nicka vänligt','Vad händer om det var något viktigt?']],
    ['Danska är ofta tydligare att läsa än att höra.','Hur skulle du själv vilja att någon gjorde?'],
    'Skriven danska liknar svenska mer än talad danska gör. Att se ordet kan räcka.'),
  V('Isländska och färöiska är släkt med svenska. Varför förstår vi dem ändå inte?', 'De har förändrats på andra sätt än svenskan.',
    [['De har ett helt annat alfabet än svenskan.','Kan du läsa bokstäverna i mening B? Är det alfabetet som är problemet?'],['De är påhittade språk från vikingatiden.','De talas i dag av många människor. Vad har hänt med språken under tiden?']],
    ['Vad händer med språk under tusen år?','Öarna ligger långt ut i havet. Hur kan det påverka språket?'],
    'Språken har samma ursprung, men isländskan har behållit mycket gammalt medan svenskan har ändrats mer.', { figure:SEXKORT })
];

const N3 = [
  V('Norge styrdes länge från Danmark, och böcker skrevs på danska. Vad kan det förklara?', 'Att bokmål och danska är så lika i skrift',
    [['Att norska och danska låter exakt likadant','Låter de likadant? Vad gäller skrivna böcker?'],['Att nynorska är den äldsta formen av norska','Nynorska skapades på 1800-talet. Vilket skriftspråk påverkades av danskan?']],
    ['Vilket språk lärde sig norrmän att läsa och skriva?','Bokmål växte fram ur det språket.'],
    'Danska var skriftspråket i Norge. Bokmål växte fram ur det, och därför är de lika i skrift.'),
  V('Vad bygger nynorskan på?', 'Norska dialekter',
    [['Danska böcker','Det passar bättre på bokmål. Vad ville man utgå från i stället?'],['Isländska sagor','De är mycket äldre. Var kunde man hitta norska som människor talade?']],
    ['Nynorskan skulle bygga på hur människor talade.','Vad talar människor i olika delar av ett land?'],
    'På 1800-talet samlades ord och former från norska dialekter. Det blev nynorska.'),
  V('”Undervisningen skal være gratis, i det mindste på de elementære og grundlæggende trin.” Vad är bästa översättningen av ”trin” här?', 'stadier',
    [['trappor','Trin kan betyda trappsteg, men passar det om skolan?'],['tåg','Ordet liknar engelska train. Handlar meningen om resor?']],
    ['Meningen handlar om skolan. Vilka delar har skolan?','Tänk på lågstadiet och mellanstadiet.'],
    'Trin betyder steg. När det gäller skolan passar stadier. Sammanhanget avgör.'),
  V('Norska ”anledning” betyder ofta tillfälle. Vad betyder då ”ved en annen anledning”?', 'vid ett annat tillfälle',
    [['av en annan orsak','Så hade det kanske varit på svenska. Vad betyder anledning på norska?'],['på en annan plats','Handlar det om var eller om när?']],
    ['Byt ut ordet mot det norska betyder.','Handlar det om varför eller om när?'],
    'Anledning är en falsk vän. På norska betyder det ofta tillfälle.'),
  V('Vilket påstående om språk och släktskap håller?', 'Språk kan vara grannar utan att vara släkt.',
    [['Språk som talas i samma land är alltid släkt.','Pröva med svenska och samiska. Båda talas i Sverige.'],['Språk som lånar ord av varandra blir släkt.','Svenska har lånat ord från engelska och franska. Vad betyder släkt här?']],
    ['Pröva varje påstående mot finska och svenska.','Släktskap handlar om ursprung.'],
    'Finska och svenska har levt nära varandra länge och lånat ord, men de har olika ursprung.'),
  V('Vad talar mest för att svenska, norska och danska räknas som tre språk och inte ett?', 'Länderna har egna skriftspråk och en egen historia.',
    [['Ingen kan förstå de andra utan att ha gått kurs.','Har du förstått något här? Stämmer påståendet?'],['De har helt olika ursprung och olika alfabet.','Vad vet du om ursprunget? Hur många bokstäver skiljer?']],
    ['Likheten är stor. Vad är det då som skiljer?','Tänk på länder, skolor och böcker.'],
    'Gränsen mellan språk och dialekt handlar inte bara om likhet utan också om historia och politik.'),
  V('Vilken jämförelse visar bäst att bokmål ligger närmare danska än nynorska gör?', 'mennesker – mennesker, men menneske',
    [['fornuft – fornuft, och även fornuft','Här är alla tre lika. Vilken jämförelse visar en skillnad?'],['fridom, som liknar svenska frihet','Säger det något om danska? Du behöver jämföra alla tre.']],
    ['Du behöver ett ord där bokmål och danska är lika och nynorska avviker.','Titta på ordet för människor.'],
    'Bokmål och danska har båda mennesker, medan nynorska har menneske.', { figure:NYNORSKA }),
  V('En svensk läser ”Hun begynte å grine” och skriver: ”Hon började le.” Hur blev det fel?', 'Ordet grine liknar grina, och meningen är norsk.',
    [['Ordet begynte betyder egentligen slutade.','Begynte liknar vårt ”begynna”. Vilket ord lurade läsaren?'],['Ordet hun betyder egentligen hunden.','Hun är hon. Vilket ord lurade läsaren?']],
    ['”å” avslöjar att meningen är norsk. Danska har ”at”.','Vad betyder grine på norska?'],
    'På norska betyder grine gråta. ”Å” visar att det är norska. På danska hade det stått ”at grine”, och då hade det betytt skratta.'),
  V('Du ska läsa en dansk nyhet utan ordbok. Vilken strategi är bäst?', 'Läs hela, hitta kända ord och gissa ur sammanhanget.',
    [['Översätt ett ord i taget och läs aldrig vidare innan det är klart.','Vad händer när du fastnar på det tredje ordet?'],['Lita på alla ord som ser svenska ut och hoppa över resten.','Vad kan hända med falska vänner?']],
    ['Vad hjälper dig när ett ord är okänt?','Vilken strategi klarar även falska vänner?'],
    'Sammanhanget hjälper dig med okända ord och avslöjar när en falsk vän inte passar in.')
];

omrade({
  arskurs:8, amne:'svenska', omrade:'sprakbruk', namn:'Språkbruk',
  vadKanDu:[
    { del:'svenska-ak8-minoritetssprak', spar:1, uppgift:M1[0] },
    { del:'svenska-ak8-variera-spraket', spar:1, uppgift:O1[3] },
    { del:'svenska-ak8-spraken-i-norden', spar:1, uppgift:N1[7] },
    { del:'svenska-ak8-minoritetssprak', spar:2, uppgift:M2[0] },
    { del:'svenska-ak8-variera-spraket', spar:2, uppgift:O2[2] },
    { del:'svenska-ak8-spraken-i-norden', spar:2, uppgift:N2[1] },
    { del:'svenska-ak8-minoritetssprak', spar:3, uppgift:M3[5] },
    { del:'svenska-ak8-variera-spraket', spar:3, uppgift:O3[1] }
  ],
  delar:{
    'svenska-ak8-minoritetssprak': {
      titel:'Sveriges minoritetsspråk',
      forklaring:[
        'Sverige har fem [[nationella minoritetsspråk|nationella minoritetsspråk]]: finska, jiddisch, meänkieli, romani chib och samiska. De har talats här under lång tid och fick sin särskilda ställning år 2000. De nationella minoriteterna är judar, romer, samer, sverigefinnar och tornedalingar. Samerna är också Sveriges [[urfolk]].',
        'I hela landet ska samhället skydda och [[främja]] språken och informera om rättigheterna.',
        'För finska, meänkieli och samiska finns dessutom [[förvaltningsområden|förvaltningsområde]]. Där får man använda språket med kommunen, och kommunen ska erbjuda förskola och äldreomsorg på språket. Jiddisch och romani chib är [[icke-territoriella|icke-territoriell]] och har inga sådana områden.',
        'Svenskt teckenspråk är inte ett av de fem, men språklagen ger det ett liknande skydd.'
      ],
      exempel:{ titel:'Exempel: Gäller det i hela landet eller bara i vissa kommuner?', steg:[
        'Fråga: En kommun informerar om rättigheterna för den som talar jiddisch. Måste kommunen göra det?',
        'Tänk: Har jiddisch förvaltningsområden? Nej.',
        'Tänk: Hör information till det som gäller i hela landet? Ja.',
        'Svar: Alla kommuner ska informera om rättigheterna, för alla fem språken.' ] },
      ord:{
        'nationella minoritetsspråk':'Fem språk som har en särskild ställning i svensk lag för att de har talats här länge.',
        'urfolk':'Ett folk som levde i ett område innan dagens länder och gränser fanns.',
        'främja':'Hjälpa något att växa och utvecklas.',
        'förvaltningsområde':'Kommuner som har ett större ansvar för ett minoritetsspråk.',
        'icke-territoriell':'Inte knuten till ett visst område.'
      },
      antal:8,
      spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{
        uppgift:'Skriv en kort, saklig text som förklarar för en elev i åk 6 vad Sveriges nationella minoritetsspråk är. Skriv 5–8 meningar.',
        checklista:['Jag nämner alla fem språken.','Jag skriver något som gäller i hela landet.','Jag skriver något som gäller i förvaltningsområdena.','Jag skriver sakligt, utan att gissa vad ”alla” i en grupp gör eller tycker.','Jag förklarar minst ett ord som en yngre elev kanske inte kan.'],
        exempel:'Sverige har fem nationella minoritetsspråk. Det är språk som har talats här under lång tid.',
        modell:{
          1:'Sverige har fem nationella minoritetsspråk. De heter finska, jiddisch, meänkieli, romani chib och samiska. Språken har talats här under lång tid. I hela landet ska samhället skydda dem. Vissa kommuner är förvaltningsområden, och det betyder att de har ett större ansvar för ett språk. I ett område för samiska får man tala samiska med kommunen.',
          2:'I Sverige är svenska huvudspråk, men det finns också fem nationella minoritetsspråk. De är finska, jiddisch, meänkieli, romani chib och samiska. En minoritet är en mindre grupp i ett land. Språken har talats här under lång tid, och därför har de en särskild ställning i lagen. I hela landet ska kommuner och myndigheter skydda och främja språken. För finska, meänkieli och samiska finns dessutom förvaltningsområden. I de kommunerna ska små barn kunna få förskola på språket.',
          3:'Vilka språk hör till Sverige? Svenska är huvudspråk, men sedan år 2000 har landet också fem nationella minoritetsspråk: finska, jiddisch, meänkieli, romani chib och samiska. Det gemensamma är att de har talats här under lång tid. Samhället ska främja dem i hela landet, alltså hjälpa dem att leva vidare. Finska, meänkieli och samiska är också knutna till vissa områden. Därför finns det förvaltningsområden, kommuner där man får använda språket med myndigheter. Skyddet behövs, eftersom ett språk kan försvinna om det inte förs vidare till barnen. Under 1900-talet fick till exempel många barn i Tornedalen inte använda sitt språk i skolan.'
        }
      }
    },
'svenska-ak8-spraken-i-norden': {
  titel:'Språken i Norden',
  forklaring:[
    'Svenska, norska och danska är [[grannspråk]]. De är så nära släkt att vi ofta förstår varandra, särskilt i skrift. Isländska och färöiska har samma ursprung, men dem förstår vi oftast inte.',
    'Finska och samiska språk hör till en annan [[språkfamilj]]. Grönländska hör till en tredje.',
    'Norska kan skrivas på två sätt. [[Bokmål]] är vanligast och liknar danska i skrift. [[Nynorska]] bygger på norska dialekter.',
    'Se upp med [[falska vänner|falsk vän]]. På norska och danska betyder ”rolig” lugn. ”Grine” betyder gråta på norska men skratta på danska.'
  ],
  exempel:{ titel:'Exempel: Läsa en dansk mening', steg:[
    'Meningen: ”De bør handle mod hverandre i en broderskabets ånd.”',
    'Ord som du känner igen: de, handle, broderskab, ånd.',
    'Pröva mönstret: danskt d kan vara svenskt t. Mod blir mot.',
    'Gissa resten: hverandre står efter ”mot”. Det liknar varandra.',
    'Resultat: De bör handla mot varandra i en anda av broderskap.'] },
  ord:{
    'grannspråk':'Ett språk i ett land nära vårt.',
    'språkfamilj':'Språk som har samma ursprung.',
    'bokmål':'Det vanligaste sättet att skriva norska.',
    'nynorska':'Ett annat sätt att skriva norska, byggt på dialekter.',
    'falsk vän':'Ett ord som ser likadant ut på två språk men betyder olika saker.'
  },
  antal:8,
  spar:{ 1:N1, 2:N2, 3:N3 },
  skriv:{
    uppgift:'Jämför norska och danska med svenska. Skriv 5–8 meningar. Använd texten:\n\nNorska: Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.\nDanska: Alle mennesker er født frie og lige i værdighed og rettigheder.\nSvenska: Alla människor är födda fria och lika i värde och rättigheter.',
    checklista:['Tar du upp något som är likt?','Tar du upp något som skiljer?','Har du med minst två ord ur texten?','Ger du ett exempel på en falsk vän?'],
    exempel:'De tre språken liknar varandra. Ett exempel är …',
    modell:{
      1:'De tre språken liknar varandra. Ett exempel är ”mennesker”, som betyder människor. Alla tre har orden fria eller frie. En skillnad är att danska har ”rettigheder” med d. En falsk vän är by, som betyder stad.',
      2:'Norska, danska och svenska har många ord gemensamt. Mennesker och frie går att förstå direkt. Stavningen skiljer: där norskan har t i ”menneskerettigheter” har danskan d i ”rettigheder”. Danskan har också bokstaven æ i ”værdighed”. Man måste ändå vara försiktig. Ordet grine betyder gråta på norska men skratta på danska. Det är en falsk vän.',
      3:'Meningarna visar hur nära släkt de tre språken är. Ordningen på orden är nästan densamma, och ord som ”mennesker” och ”frie” går att förstå utan ordbok. Norska och danska ligger närmast varandra i skrift. Det kan förklaras med historien: Norge styrdes länge från Danmark, och bokmål växte fram ur skriven danska. Ändå finns det mönster som skiljer dem, till exempel t i ”rettigheter” mot d i ”rettigheder”. Likheten kan också lura oss. På svenska är en rolig person kul, men på norska och danska är den lugn. Därför räcker det inte att känna igen ett ord. Man måste också se om det passar i sammanhanget.'
    }
  }
},
    'svenska-ak8-variera-spraket': {
      titel:'Variera språket',
      forklaring:[
        'En text blir mer levande när du [[varierar|variera]]. Byt upprepade ord mot en [[synonym]] eller ett mer exakt ord: ”sa” kan bli ”viskade”, och ”bra” kan bli ”välsmakande”.',
        'Blanda korta och långa meningar. Börja meningarna på olika sätt, till exempel med tid eller plats: ”Efter skolan gick Sara hem.” Då kommer verbet före personen.',
        '[[Syftet|syfte]] avgör. I en faktatext upprepar du ämnesorden, så att läsaren vet att det är samma sak. Och ibland är en upprepning medveten, för att ge en effekt.'
      ],
      exempel:{ titel:'Exempel: Variera tre meningar', steg:[
        'Före: Vi kom till stugan. Vi öppnade dörren. Vi hörde ett bra ljud.',
        'Byt en början: ”Sent på kvällen kom vi till stugan.”',
        'Slå ihop två meningar: ”När vi öppnade dörren hördes ett ljud.”',
        'Välj ett exaktare ord än ”bra”: Var ljudet mjukt, välbekant eller sprakande?',
        'Efter: Sent på kvällen kom vi till stugan. När vi öppnade dörren hördes ett sprakande ljud. Brasan!' ] },
      ord:{
        'variera':'Göra på olika sätt, så att det inte blir likadant hela tiden.',
        'synonym':'Ett ord som betyder ungefär samma sak som ett annat.',
        'syfte':'Varför texten skrivs, till exempel för att berätta eller informera.'
      },
      antal:8,
      spar:{ 1:O1, 2:O2, 3:O3 },
      skriv:{
        uppgift:'Bearbeta texten så att språket blir varierat. Händelserna ska vara desamma. ”Vi åkte till stranden. Det var bra väder. Sen badade vi. Sen åt vi glass. Glassen var bra. Sen spelade vi kort. Sen åkte vi hem.” Skriv 5–8 meningar.',
        checklista:['Ordet ”sen” finns högst en gång.','Jag har bytt ut ”bra” mot exaktare ord.','Meningarna börjar på minst tre olika sätt.','Jag har minst en kort mening (högst fyra ord) och minst en lång.','Allt som händer i den första texten finns kvar, i samma ordning.'],
        exempel:'Tidigt på morgonen åkte vi till stranden. Himlen var alldeles blå.',
        modell:{
          1:'På morgonen åkte vi till stranden. Vädret var soligt. Först badade vi. Efter badet åt vi en krämig glass som smakade jordgubb. När glassen var slut spelade vi kort. Till sist åkte vi hem.',
          2:'Tidigt på morgonen åkte vi till stranden under en klarblå himmel. Vattnet var kallt! Ändå badade vi tills fingrarna blev skrynkliga. Efteråt satt vi på bryggan och åt glass med smak av mogna hallon. Sedan plockade Hiba fram en kortlek, och vi spelade tills skuggorna blev långa. Trötta och sandiga åkte vi hem.',
          3:'Bussen till stranden var full av badkassar och förväntan. Inte ett moln syntes. Vi sprang rakt ut i vattnet och badade tills tänderna skallrade, och först då gick vi upp. Glassen vi åt efteråt hann smälta ner över händerna, men den var söt och kall och precis vad vi behövde. I skuggan under tallen spelade vi kort. Elias vann. När solen stod lågt åkte vi hem, med sand i skorna och saltvatten i håret.'
        }
      }
    }
  }
});
})();
/* === SLUT: sprakbruk === */

/* === OMRÅDE: informationssokning-och-kallkritik === */
/* === OMRÅDE: informationssokning-och-kallkritik === */
/* Alla nyheter, konton, böcker, föreningar och webbadresser är egna. Adresserna slutar på .example.
   Källhänvisningarna följer samma mall som i åk 7 (förenklad Harvard). */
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
const ruta = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });

/* ---------- Del 1: Granska en nyhet (svenska-ak8-granska-en-nyhet) ---------- */
const SVEPET = 'Skandalsvepet (skandalsvepet.example): ”Lillöfärjan FÖRSVINNER – för alltid!!! Nu är det slut på båtturerna, enligt uppgifter. Dela om du är arg!” Skribent och datum saknas. Bredvid texten finns en annons för bilar.';
const KOMMUNEN = 'Lillviks kommun, 2 mars: ”Färjan till Lillö repareras den 1–30 april. En ersättningsbåt går på samma tider.”';
const TIDNINGEN = 'Lillviks Tidning, 3 mars, av reportern Sara Holm: ”Lillöfärjan lagas i april. Arbetet tar en månad, enligt kommunen. På varvet säger arbetsledaren till tidningen att en reservdel saknas och att det kan dra ut på tiden.” Ansvarig utgivare: Omid Falk.';
const FARJAN = ruta('Tre källor om färjan till Lillö', SVEPET, KOMMUNEN, TIDNINGEN);
const LADDARE = ruta('Tre källor om en mobilladdare',
  'Kontot @Laddblixten_Official: ”Vår nya laddare gör mobilen full på fem minuter! 20 % rabatt i dag!”',
  'Tidningen Prylprov, årets test: ”Vi köpte åtta laddare och mätte tiden tre gånger för varje. Med Laddblixten tog det 52 minuter att ladda mobilen full.”',
  'Kommentar under en video: ”Min Laddblixten känns jättesnabb, så alla deras laddare är bra.”');

const G = {
  /* Spår 1 */
  avsandare: V('Vem är avsändaren till nyheten?',
    'Lillviks Tidning',
    [['Trafikchefen Amina Lund', 'Amina Lund får uttala sig i texten. Men vem har publicerat den?'],
     ['Kommunen som bygger vägen', 'Kommunen bygger, och nyheten handlar om det. Vem berättar om bygget?']],
    ['Vem står bakom texten, och vem är bara omtalad i den?', 'Skilj på den som publicerar texten och dem som texten handlar om.'],
    'Avsändaren är den som står bakom texten. Tidningen har publicerat den. Trafikchefen är intervjuad och kommunen är det nyheten handlar om.',
    ruta('Ny cykelväg till Ekdalsskolan', 'I maj börjar kommunen bygga en cykelväg till skolan. – Den blir klar till hösten, säger trafikchefen Amina Lund.', 'Text: Jonas Ek, reporter på Lillviks Tidning')),
  syfte: V('Varför finns texten? Välj det viktigaste syftet.',
    'För att påverka',
    [['För att sälja', 'Finns det något att köpa i texten? Vad vill föreningen att du ska göra?'],
     ['För att underhålla', 'Är texten skriven för att roa dig? Titta på vad föreningen ber om.']],
    ['Vad vill avsändaren att du ska göra eller tycka?', 'Leta efter en uppmaning och en åsikt i texten.'],
    'Föreningen har en åsikt och vill att du skriver under. Syftet är att påverka. Då är det bra att även läsa vad andra säger i frågan.',
    ruta('Cykelföreningen Kedjan', 'Skolorna i Lillvik borde ha dubbelt så många cykelställ. Håller du med? Skriv på vår namninsamling i dag!')),
  klickrubrik: V('Alla rubrikerna handlar om samma skola. Vilken är en klickrubrik?',
    'Du kan INTE ana vad de hittade i skolköket!',
    [['Skolköket i Ekdal får en ny ugn under höstlovet', 'Vad får du veta redan i rubriken? Är något dolt för att locka dig?'],
     ['Skolköket i Ekdal stänger två dagar för reparation', 'Rubriken säger vad som händer och hur länge. Vilken rubrik håller inne med nyheten?']],
    ['Vilken rubrik vill göra dig nyfiken utan att berätta vad som har hänt?', 'Leta efter starka ord, versaler och utropstecken.'],
    'En klickrubrik lockar med starka ord och döljer det viktigaste, så att du måste klicka. De andra rubrikerna berättar vad som händer.'),
  utgivare: V('Vem har ansvar enligt lagen för det som en tidning publicerar?',
    'Den ansvariga utgivaren',
    [['Reportern bakom texten', 'Reportern skriver, men en person på tidningen har utsetts att svara för allt. Vad kallas den personen?'],
     ['Personen som blir intervjuad', 'Den som intervjuas bestämmer inte vad tidningen publicerar. Vem gör det?']],
    ['Vem kan svara för hela tidningen, inte bara för en text?', 'Den här personens namn brukar stå längst ner på en nyhetssajt.'],
    'En tidning har en ansvarig utgivare, en namngiven person som svarar för det som publiceras. Det gör att läsaren vet vem som har ansvaret.'),
  gilla: V('En nyhet har 50 000 gillamarkeringar. Betyder det att den är sann?',
    'Nej, det visar bara att många har reagerat',
    [['Ja, för så många människor kan inte ha fel', 'Har alla som trycker på gilla kontrollerat nyheten först?'],
     ['Ja, om den har fler gilla än arga kommentarer', 'Både gilla och kommentarer visar vad folk känner. Visar de vad som har hänt?']],
    ['Varför trycker människor på gilla?', 'Fundera på om de flesta kontrollerar en nyhet innan de reagerar på den.'],
    'Siffran visar hur många som har reagerat, inte om uppgiften stämmer. Det tar man reda på genom att granska och jämföra källor.'),
  forstahand: V('Strömmen försvann på skolan i går. Vem är en förstahandskälla?',
    'Eleven som satt i salen när det blev mörkt',
    [['Kompisen som fick höra om det på bussen hem', 'Var kompisen med när det hände, eller har någon annan berättat det?'],
     ['Sajten som återger andras inlägg', 'Sajten har fått uppgifterna av andra. Vem var på plats?']],
    ['Vad betyder ”första hand”?', 'Fråga för var och en: Var personen med själv?'],
    'En förstahandskälla har själv varit med om det som hände. De andra har fått uppgiften av någon annan, och då kan något ha ändrats på vägen.'),
  forst: V('Du ser en överraskande nyhet i ditt flöde. Vad är bäst att göra först?',
    'Jämför med vad andra källor skriver',
    [['Dela den och fråga om den stämmer', 'Om nyheten är falsk, vad händer då när du delar den?'],
     ['Titta efter om den har en bra bild', 'En bild kan höra till något helt annat. Vad visar säkrare om nyheten stämmer?']],
    ['Vad behöver du veta innan nyheten går vidare till någon annan?', 'En av källkritikens frågor handlar om att jämföra.'],
    'Kontrollera om trovärdiga och oberoende källor säger samma sak. Delar du först kan du sprida något falskt, även om du bara ställer en fråga.'),
  ordet: T('Vad kallas den som står bakom en text, till exempel en tidning, ett företag eller en privatperson?', 'avsändare', ['avsändaren','en avsändare','avsändarna'],
    ['Vilket ord använder man om den som skickar ett brev?', 'Ordet är bildat av verbet sända.'],
    'Den som står bakom en text är avsändaren. Frågan ”Vem är avsändaren?” är den första när du granskar en nyhet.',
    'Tänk på ett brev. Vad kallas den som har skickat det?'),
  datum: V('Det är december 2026 och Hiba får den här texten av en kompis. Vad visar att den inte gäller i dag?',
    'Datumet under rubriken',
    [['Ordet snö i rubriken', 'Det kan snöa i december varje år. Vilken uppgift skiljer ett år från ett annat?'],
     ['Namnet på skolan', 'Skolan kan mycket väl vara Hibas egen. Vad säger när beslutet togs?']],
    ['Hur vet du om en nyhet är ny eller gammal?', 'Jämför tiden i texten med dagen då Hiba läser den.'],
    'Texten är från 2019. Den var sann då, men säger inget om i morgon. Gamla nyheter delas ibland som om de vore nya.',
    ruta('Ekdalsskolan stänger i morgon – för mycket snö', 'Publicerad 4 december 2019', 'Bussarna kan inte köra och därför håller skolan stängt i morgon, meddelar rektorn.')),

  /* Spår 2 */
  stodjs: V('Vilket påstående får stöd av mer än en av källorna?',
    'Färjan repareras under april',
    [['Färjan slutar att gå för alltid', 'Hur många av källorna säger det? Räkna.'],
     ['Färjan kan bli klar senare än planerat', 'Vem säger det? Finns samma uppgift i någon av de andra källorna?']],
    ['Vilka källor säger vad?', 'Ta ett påstående i taget och pricka av vilka källor som tar upp det.'],
    'Både kommunen och tidningen skriver att färjan repareras i april. Att den försvinner står bara på Skandalsvepet, och risken för försening tas bara upp av tidningen.', FARJAN),
  bygger: V('Vad bygger Skandalsvepets påstående på?',
    'Det får läsaren inte veta',
    [['På intervjuer med öborna', 'Finns det någon intervjuad person i texten? Vad står det efter påståendet?'],
     ['På ett beslut i kommunen', 'Nämner sajten något beslut? Hur beskriver den sin källa?']],
    ['Vem har sagt det, enligt texten?', 'Leta efter ett namn, ett dokument eller en länk som går att kontrollera.'],
    'Det står bara ”enligt uppgifter”. Ingen person, inget dokument och ingen länk nämns, så påståendet går inte att följa till någon källa.',
    ruta('Källan', SVEPET)),
  antal: V('Hur många oberoende källor finns det till att simhallen ska säljas?',
    'En',
    [['Två', 'Varifrån har de båda sajterna fått uppgiften?'],
     ['Tre', 'Tre texter säger samma sak. Men hur många av dem har egna uppgifter?']],
    ['Var kommer uppgiften ifrån från början?', 'Rita pilar: Vem har hämtat från vem?'],
    'Båda sajterna bygger på samma inlägg. Därför finns det bara en ursprunglig källa, hur många som än upprepar den.',
    ruta('Säljs simhallen?', 'Inlägg från ett anonymt konto: ”Simhallen ska säljas!”', 'Sajten Lokalbruset: ”Simhallen säljs, enligt ett inlägg på nätet.”', 'Sajten Dagens Snack: ”Simhallen säljs, skriver Lokalbruset.”')),
  bilden: V('En bild på en översvämmad gata sägs vara tagen i går. Hur kontrollerar du bäst om den är äldre?',
    'Gör en sökning med själva bilden',
    [['Räkna hur många som har delat den', 'Även gamla bilder kan delas av många. Hur kan du se om bilden har funnits på nätet tidigare?'],
     ['Läs kommentarerna under den', 'De som kommenterar kan ha blivit lurade. Hur kan du ta reda på var bilden har synts förut?']],
    ['Vad behöver du få veta om bilden?', 'Om bilden är äldre kan den ha publicerats förut, på en annan sida.'],
    'I en omvänd bildsökning söker du med själva bilden. Då kan du se om den har publicerats tidigare, i ett annat sammanhang.'),
  konto: V('Vilken slutsats om kontot är rimligast?',
    'Det kan vara falskt eller styrt av ett program',
    [['Det är nytt och därför bättre uppdaterat än andra', 'Säger kontots ålder något om hur sant innehållet är? Titta på hur ofta det publicerar.'],
     ['Det sköts av en redaktion med många reportrar', 'Vad brukar en redaktion visa om sig själv? Finns det här?']],
    ['Vad är ovanligt med hur kontot används?', 'Räkna ut ungefär hur många inlägg det blir per dag, och jämför inläggen med varandra.'],
    'Ett helt nytt konto utan avsändare som sprider samma länk över hundra gånger om dagen kan vara falskt eller en bot. Det är inget bevis, men ett skäl att vara försiktig.',
    ruta('Kontot @nyttnu_4471', 'Skapat för sex dagar sedan. Ingen bild och ingen beskrivning.', '640 inlägg, alla med samma länk och samma text.')),
  kontrollera: V('Vilken mening ur en artikel går att kontrollera?',
    'Bron över Ekån invigdes fredagen den 4 maj.',
    [['Bron över Ekån är vackrast i länet.', 'Kan man mäta eller slå upp vad som är vackrast?'],
     ['Bron över Ekån borde ha byggts för länge sedan.', 'Ordet borde visar något. Är det en uppgift eller vad någon tycker?']],
    ['Vad är skillnaden mellan ett faktapåstående och en åsikt?', 'Fråga för varje mening: Går det att slå upp om den stämmer?'],
    'Ett datum går att kontrollera. Vad som är vackrast och vad som borde ha gjorts är åsikter.'),
  brett: V('Vad gör den som läser brett för att granska en nyhetssajt?',
    'Öppnar nya flikar och ser vad andra skriver om sajten',
    [['Läser sajtens egen text noga från början till slut', 'En falsk sajt kan vara välskriven. Var kan du få veta något som sajten inte själv berättar?'],
     ['Läser sajtens sida Om oss och litar på det som står där', 'Vem har skrivit sidan Om oss? Kan du få en annan bild någon annanstans?']],
    ['Brett är motsatsen till att stanna på ett ställe. Vad innebär det på nätet?', 'Fundera på vem som kan berätta om sajten utan att själv stå bakom den.'],
    'Att läsa brett är att lämna sidan och kontrollera avsändaren och påståendet på andra ställen. En sajt kan skriva vad som helst om sig själv.'),
  laddare: V('Du vill veta hur snabb laddaren är. Vilken källa ger det säkraste svaret?',
    'Testet i tidningen Prylprov',
    [['Inlägget från Laddblixten', 'Vad tjänar avsändaren på att du tror på siffran?'],
     ['Kommentaren under videon', 'Har personen mätt tiden, eller handlar kommentaren om en känsla?']],
    ['Vad bygger varje källa sin uppgift på?', 'Jämför hur källorna har tagit reda på tiden, och vad de vill uppnå.'],
    'Prylprov har mätt tiden flera gånger på samma sätt och säljer inte laddaren. Företaget vill sälja, och kommentaren bygger på en känsla.', LADDARE),
  samarbete: V('Texten ser ut som en nyhet. Vilka ord visar tydligast att någon har betalat för den?',
    'Annons från Bergo',
    [['Ny undersökning', 'Även vanliga nyheter handlar om undersökningar. Vad berättar vem som ligger bakom?'],
     ['Gladast på morgonen', 'De orden låter positiva, men visar de att någon har betalat?']],
    ['Vad måste en betald text berätta för läsaren?', 'Leta efter den rad som säger något om hur texten har kommit till.'],
    'Betald reklam ska vara tydligt märkt, till exempel med ordet Annons. Här har företaget som säljer väskan betalat för texten. Står det bara ”i samarbete med” är det otydligt om någon har betalat.',
    ruta('Ny undersökning: Elever med rätt ryggsäck är gladast på morgonen', 'Annons från Bergo', 'Nio av tio elever med ryggsäcken Bergo säger att de tycker om sin väska.')),

  /* Spår 3 */
  egetArbete: V('Tidningen citerar kommunen. Vilken uppgift har tidningen tagit reda på själv?',
    'Att arbetet kan dra ut på tiden',
    [['Att arbetet tar ungefär en månad', 'Vad står det precis efter den uppgiften i tidningens text?'],
     ['Att färjan repareras under april', 'Finns samma uppgift i någon av de andra källorna, publicerad dagen innan?']],
    ['Vilka uppgifter finns både hos kommunen och i tidningen?', 'Stryk det som även kommunen skriver. Titta på vad som är kvar och vem som har sagt det.'],
    'Reportern har pratat med arbetsledaren på varvet. Resten bygger på kommunens uppgifter, så där är källorna inte oberoende av varandra.', FARJAN),
  narIgen: V('Vilken mening beskriver ärligast vad källorna säger om när färjan går igen?',
    'Troligen i maj, men det kan bli senare.',
    [['I maj, för det är kommunens beslut.', 'Vad kan påverka tiden, enligt tidningen? Syns det i meningen?'],
     ['Det går inte att veta något om det.', 'Vad vet du faktiskt om hur länge arbetet är tänkt att pågå?']],
    ['Vad är planerat, och vad är osäkert?', 'Väg ihop kommunens datum med det som arbetsledaren säger.'],
    'Kommunen räknar med att arbetet är klart den 30 april, men arbetsledaren varnar för försening. En ärlig mening visar både planen och osäkerheten.', FARJAN),
  saklig: V('Vilken rubrik är saklig och stämmer med alla uppgifter från kommunen?',
    'Lillöfärjan ersätts av en annan båt i april',
    [['Lillö blir utan båt i en månad i vår', 'Titta på hela kommunens text. Står öborna verkligen utan båt?'],
     ['Så drabbas du när Lillöfärjan stoppas i vår', 'Är tonen saklig, eller vill ordvalet väcka känslor?']],
    ['Vilken rubrik är sann och samtidigt neutral?', 'Pröva två saker för varje rubrik: Stämmer den med källan? Har den laddade ord?'],
    'Kommunen skriver att en ersättningsbåt går på samma tider. Därför är ”utan båt” fel, och ”drabbas” är ett laddat ord som väcker oro.',
    ruta('Källan', KOMMUNEN)),
  sprids: V('Skandalsvepets text delas mer än kommunens. Vilken förklaring har stöd i texterna?',
    'Den väcker känslor och ber om delningar',
    [['Den har fler uppgifter än kommunens text', 'Jämför vad du får veta i de två texterna. Vilken har datum och information om båttrafiken?'],
     ['Den kom ut före kommunens text', 'Vet du när Skandalsvepets text publicerades? Kontrollera vad som står.']],
    ['Vad gör att någon trycker på dela?', 'Jämför ordvalet i de två texterna, och vad läsaren uppmanas att göra.'],
    'Versaler, utropstecken och ”Dela om du är arg!” spelar på känslor. Kommunens text är saklig och har fler uppgifter, men den väcker inte lika mycket.',
    ruta('Två av källorna', SVEPET, KOMMUNEN)),
  tendens: V('Vilken fråga hjälper dig att upptäcka en tendens?',
    'Vad vinner avsändaren på att jag tror på det?',
    [['När skrevs texten, och stämmer den fortfarande?', 'Den frågan handlar om tid. Vilken fråga gäller avsändarens vilja att påverka?'],
     ['Har källan hämtat sina uppgifter från en annan källa?', 'Den frågan handlar om beroende. Vilken fråga gäller vad avsändaren vill uppnå?']],
    ['Vad betyder det att en källa har en tendens?', 'Para ihop varje fråga med ett av orden tid, beroende och tendens.'],
    'Tendens betyder att källan vill påverka dig i en viss riktning. Fråga därför vad avsändaren vinner på att du tror på texten.'),
  bevis: V('Varför räcker inte kommentaren under videon som bevis för att alla laddare från Laddblixten är bra?',
    'Den bygger på en enda persons upplevelse',
    [['Den är skriven av laddarens säljare', 'Säljer personen något? Titta på vad kommentaren bygger på i stället.'],
     ['Den handlar om en laddare från ett annat märke', 'Vilket märke nämns i kommentaren? Hur många laddare har personen prövat?']],
    ['Hur mycket vet personen, och hur mycket påstår personen?', 'Jämför orden min och alla i kommentaren.'],
    'Personen har prövat en laddare men drar en slutsats om alla. En enda upplevelse kan vara sann utan att gälla i allmänhet.', LADDARE),
  akthet: V('Du får en länk till lillvikstidning-nyheter.example, men tidningens adress brukar vara lillvikstidning.example. Hur kontrollerar du bäst om sidan är äkta?',
    'Jag skriver in tidningens vanliga adress i en ny flik',
    [['Jag ser efter om sidan har tidningens logotyp och färger', 'Går det att kopiera en logotyp? Vad är mer knepigt att härma?'],
     ['Jag klickar på Kontakta oss på sidan och frågar om den är äkta', 'Vem svarar om sidan är falsk? Kan du kontrollera utan att gå via den?']],
    ['Vad på sidan kan en bedragare kopiera?', 'Fundera på hur du kan nå tidningen utan att använda länken.'],
    'Logotyp, färger och kontaktuppgifter kan vara falska. Går du till den vanliga adressen ser du om tidningen har nyheten där. Det här handlar om äkthet.'),
  rattelse: V('Vad är den rimligaste slutsatsen av rättelsen?',
    'Tidningen tar ansvar när något har blivit fel',
    [['Tidningen går inte att lita på, för den har haft fel', 'Alla kan göra misstag. Vad gör tidningen här som en okänd sajt kanske inte gör?'],
     ['Resten av artikeln måste vara rätt, för den är granskad', 'Vad gäller rättelsen: en uppgift eller hela artikeln?']],
    ['Vad skulle ha hänt om tidningen inte hade brytt sig?', 'Skilj på vad rättelsen visar om tidningen och vad den visar om resten av texten.'],
    'En öppen rättelse visar att tidningen bryr sig om att uppgifterna stämmer. Den bevisar inte att allt annat är rätt, så du kan fortfarande jämföra med andra källor.',
    ruta('Rättelse', 'I gårdagens artikel om skolans idrottsdag angav vi fel starttid. Rätt tid är klockan 9.30. Felet är ändrat i texten. Lillviks Tidning')),
  studien: V('Vad är problemet med rubriken?',
    'Den påstår mer än undersökningen visar',
    [['Den säger tvärtemot vad eleverna svarade', 'Vad tyckte de flesta eleverna? Går rubriken åt samma håll eller åt motsatt håll?'],
     ['Den är mer försiktig än undersökningen', 'Finns det något försiktigt ord i rubriken? Jämför med hur många som var med.']],
    ['Vad har undersökningen egentligen tagit reda på?', 'Jämför tre saker: hur många som var med, vad de fick svara på och vad rubriken lovar.'],
    'Undersökningen visar vad 24 elever tror om sig själva. Ingen har mätt betygen, så rubriken lovar något som ingen har undersökt.',
    ruta('Studie visar: Musik höjer betygen!', 'I en klass fick 24 elever svara på om de tycker att de pluggar bättre med musik. 15 av dem svarade ja.'))
};

/* ---------- Del 2: Flera källor i samma text (svenska-ak8-sammanstalla-kallor) ---------- */
const K1 = 'Källa 1 – Ask, E. (2024). Vilda bin. Ekbackens förlag: ”I Sverige finns ungefär 300 arter av bin. Humlor är också bin. När bin flyger mellan blommor för de med sig pollen. Det kallas pollinering och gör att växterna kan bilda frön och frukt.”';
const K2 = 'Källa 2 – Naturklubben Linden (2025). Hjälp bina. naturlinden.example/bin: ”Bin behöver blommor och boplatser. Låt en del av gräsmattan växa och blomma. Ett bihotell kan ge vissa vildbin en plats att bo på.”';
const K3 = 'Källa 3 – Ekdalsskolan (2026). Vi räknar bin. ekdalsskolan.example/bin: ”Klass 8B räknade bin på skolgården under tio minuter en solig dag i juni. I rutan med blommande gräs såg vi 34 bin och i den klippta rutan 6.”';
const BIN = ruta('Tre källor om bin', K1, K2, K3);
const CYKLAR = ruta('Hur många cyklar till skolan?',
  'Elevrådet (2026): ”Vi räknade cyklarna vid skolan en måndag i september. Det var 120.”',
  'Skolbladet (2026), intervju med vaktmästaren i januari: ”Just nu står det kanske ett tjugotal cyklar här på morgonen.”');

const M = {
  /* Spår 1 */
  betyder: V('Vad gör du när du sammanställer flera källor?',
    'För ihop deras uppgifter till en egen text',
    [['Kopierar ett stycke ur var och en av dem', 'Då är det källornas ord och inte dina. Vad ska du göra med uppgifterna?'],
     ['Väljer den bästa och återger bara den', 'Hur många källor finns då kvar i texten?']],
    ['Vad betyder det att ställa samman saker?', 'Tänk på vad som händer med uppgifterna och vems ord texten har till slut.'],
    'Att sammanställa är att föra ihop information från flera källor till en egen text, med egna ord och källhänvisningar.'),
  varifran: V('Vilken källa ska stå efter meningen ”Även humlor räknas som bin”?',
    '(Ask 2024)',
    [['(Naturklubben Linden 2025)', 'Läs vad Naturklubben Linden skriver. Handlar det om humlor?'],
     ['(Ekdalsskolan 2026)', 'Ekdalsskolan skriver om en räkning. Säger de något om humlor?']],
    ['I vilken källa finns uppgiften?', 'Leta efter samma uppgift i en källa i taget. Den kan vara formulerad med andra ord.'],
    'Uppgiften finns bara i boken av Ask. Meningen är skriven med egna ord, men källan ska ändå vara med.', BIN),
  ruta: V('Du fyller i en matris. Vad passar i rutan för källa 2 på raden ”Vad kan man göra?”',
    'låta gräs blomma, bihotell',
    [['pollen, frön, frukt', 'De orden handlar om varför bin behövs. Vilken delfråga gäller raden?'],
     ['34 bin mot 6 bin', 'Den uppgiften är resultatet av en räkning. Vilken källa kommer den från?']],
    ['Vilken källa och vilken delfråga gäller rutan?', 'Läs bara källa 2 och leta efter råd.'],
    'Källa 2 ger två råd: låt gräset blomma och sätt upp ett bihotell. I matrisen räcker det med stödord.', BIN),
  tom: V('Du antecknar i en matris. En källa säger inget om en av delfrågorna. Vad gör du med rutan?',
    'Lämnar den tom',
    [['Skriver en egen gissning', 'Vad händer om du senare tror att gissningen kommer från källan?'],
     ['Skriver in en annan källas svar', 'Hur ska du då veta vem som har sagt vad?']],
    ['Vad ska matrisen visa?', 'Varje ruta visar vad just den källan säger om just den frågan.'],
    'En tom ruta är också information: källan tar inte upp frågan. Fyller du i något annat blandas källorna ihop.'),
  delfraga: T('Vad kallas en mindre fråga som hjälper dig att svara på den stora frågan?', 'delfråga', ['delfrågan','en delfråga','delfrågor','underfråga','underfrågan','en underfråga'],
    ['Den stora frågan delas upp. Vad kan man kalla bitarna?', 'Ordet är sammansatt och slutar på -fråga. Början betyder en bit av något.'],
    'Det heter delfråga. ”Hur kan man hjälpa bina?” kan ha delfrågorna ”Vad behöver bin?” och ”Vad kan skolan göra?”.',
    'Tänk på ett sammansatt ord som slutar på -fråga. Vilket ord betyder en bit av något större?'),
  placering: V('Var i texten ska källhänvisningen (Ask 2024) stå?',
    'Direkt efter uppgiften från Ask',
    [['Bara en gång, allra sist i texten', 'Hur ser läsaren då vilka uppgifter som kommer från Ask?'],
     ['Överst, tillsammans med rubriken', 'Då verkar det som om allt kommer från Ask. Hur visar du vad som gör det?']],
    ['Vad ska läsaren kunna se med hjälp av källhänvisningen?', 'Tänk dig en text med uppgifter från tre källor. Hur håller läsaren isär dem?'],
    'Källhänvisningen står nära den uppgift den hör till. Då ser läsaren vad som kommer varifrån.'),
  bade: V('Två källor säger samma sak: bin behöver blommor. Vilken mening visar det?',
    'Både Ask och Linden skriver att bin behöver blommor.',
    [['Enligt Ask behöver bin blommor, medan Linden tycker något annat.', 'Vad visar ordet medan? Är källorna oense?'],
     ['Ask skriver att bin behöver blommor, och det stämmer säkert.', 'Hur många av källorna syns i meningen?']],
    ['Vilka ord visar att två källor är överens?', 'Kontrollera två saker: Är båda källorna med? Visar meningen att de säger samma sak?'],
    '”Både … och …” visar att två källor säger samma sak. ”Enligt …, medan …” passar när de säger olika.'),
  egenTanke: V('Vilken mening är skribentens egen tanke?',
    'Jag tror att ett bihotell skulle passa på vår skolgård.',
    [['Ett bihotell kan bli ett hem för vissa vildbin (Naturklubben Linden 2025).', 'Vad visar parentesen sist i meningen?'],
     ['Eleverna räknade till 34 bin i det blommande gräset (Ekdalsskolan 2026).', 'Är det en tanke eller en uppgift? Vem har räknat?']],
    ['Vilken mening kommer inte från någon källa?', 'Fråga för varje mening: Vem står för innehållet, en källa eller skribenten?'],
    '”Jag tror att” visar att tanken är skribentens. De andra meningarna är uppgifter från källor, och därför har de källhänvisningar.'),
  egnaOrd: V('Vilken mening återger källan med egna ord, utan att ändra innehållet?',
    'Pollen följer med bina till nästa blomma, och därför kan växten få frukt.',
    [['När bin flyger mellan blommor för de med sig pollen, och det kallas pollinering.', 'Jämför med källan ord för ord. Hur mycket är kopierat?'],
     ['Bin äter upp växternas frukt och sprider sedan pollen till andra blommor.', 'Meningen är omskriven, men vad säger källan om frukten?']],
    ['Vilken mening säger samma sak på ett nytt sätt?', 'Kontrollera två saker: Är formuleringen din egen? Stämmer innehållet?'],
    'Egna ord betyder ny formulering men samma innehåll. En mening är nästan kopierad, och en annan har ändrat vad källan säger.',
    ruta('Ur källa 1 (Ask 2024)', 'När bin flyger mellan blommor för de med sig pollen. Det kallas pollinering och gör att växterna kan bilda frön och frukt.')),

  /* Spår 2 */
  ordning: V('Vilken arbetsordning passar när du ska skriva med flera källor?',
    'läsa – anteckna – skriva – kontrollera källhänvisningar',
    [['läsa – skriva – anteckna – kontrollera källhänvisningar', 'Vad har du nytta av anteckningarna till? När behöver du dem?'],
     ['anteckna – läsa – kontrollera källhänvisningar – skriva', 'Vad ska du anteckna om du inte har läst?']],
    ['Vad behöver vara klart innan du börjar skriva?', 'Fråga för varje steg: Vad måste jag ha gjort före det här?'],
    'Läs alla källor först och anteckna i en matris. Skriv sedan med hjälp av matrisen. Kontrollera till sist att varje uppgift har rätt källa.'),
  disposition: V('Du ska skriva om bin med källorna Ask och Linden. Vilken plan följer rådet att skriva per delfråga?',
    'Stycke 1: varför bin behövs. Stycke 2: vad man kan göra.',
    [['Stycke 1: allt från Ask. Stycke 2: allt från Linden.', 'Vad styr styckena i den planen: frågorna eller källorna?'],
     ['Stycke 1: det jag redan visste. Stycke 2: det som var nytt för mig.', 'Vad får läsaren veta av den indelningen? Vilka frågor ska texten svara på?']],
    ['Vad ska varje stycke handla om?', 'I en matris är delfrågorna rader och källorna kolumner. Vilka av dem ska bli stycken?'],
    'Varje stycke svarar på en delfråga och kan använda flera källor. Skriver du en källa i taget får läsaren själv pussla ihop svaren.'),
  medan: V('Källorna säger olika. Vilket ord passar på strecket?',
    'medan',
    [['eftersom', 'Eftersom visar en orsak. Är den ena uppgiften orsak till den andra?'],
     ['så att', 'Så att visar en följd eller ett syfte. Vad är det du vill visa här?']],
    ['Hur hänger de två uppgifterna ihop: orsak, följd eller motsats?', 'Pröva att läsa hela meningen med varje ord.'],
    'Medan ställer två uppgifter mot varandra. ”Enligt …, medan …” visar att källorna säger olika och vem som säger vad.',
    ruta('Meningen', 'Enligt elevrådet var det 120 cyklar i september, ___ vaktmästaren talar om ett tjugotal i januari.')),
  samir: V('Vad behöver ändras i Samirs text?',
    'Mening 2 behöver en källhänvisning',
    [['Mening 1 har en källhänvisning för mycket', 'Kommer antalet arter från en källa eller från Samir själv?'],
     ['Mening 3 behöver en källhänvisning', 'Vems tanke är det i mening 3? Vilka ord visar det?']],
    ['Vilka meningar innehåller fakta från en källa?', 'Fråga för varje mening: Är det en uppgift från någon annan eller Samirs egen tanke? Syns det?'],
    'Uppgiften om bihotell kommer från Naturklubben Linden, men det syns inte. Mening 3 är Samirs egen åsikt och behöver ingen källa.',
    ruta('Samirs text', '(1) Det finns ungefär 300 arter av bin i Sverige (Ask 2024). (2) Vissa vildbin kan flytta in i ett bihotell. (3) Jag tycker att vår skola ska bygga ett.')),
  ida: V('En av källhänvisningarna i Idas text är fel. Vilken?',
    'Den i mening 2',
    [['Den i mening 1', 'Slå upp vad Ask skriver om humlor. Stämmer det?'],
     ['Den i mening 3', 'Slå upp vilka råd Naturklubben Linden ger. Stämmer det?']],
    ['Vilken källa har räknat, och vilken ger råd?', 'Ta en mening i taget och leta upp uppgiften i källorna.'],
    'Räkningen gjordes av klass 8B, så där ska det stå (Ekdalsskolan 2026). Med fel källa kan läsaren inte kontrollera uppgiften.',
    ruta('Källor och Idas text', K1, K2, K3, 'Idas text: (1) Humlor är en sorts bin (Ask 2024). (2) I blommande gräs räknades 34 bin (Naturklubben Linden 2025). (3) Man kan hjälpa bina genom att låta gräs blomma (Naturklubben Linden 2025).')),
  tvaIParentes: V('En uppgift finns hos både Ask (2024) och Naturklubben Linden (2025). Hur skriver du källhänvisningen?',
    '(Ask 2024; Naturklubben Linden 2025)',
    [['(Ask och Naturklubben Linden, 2 källor)', 'Vilken uppgift om varje källa saknas?'],
     ['(Naturklubben Linden, 2024–2025)', 'Hur många av källorna kan läsaren hitta med den parentesen?']],
    ['Vad behöver läsaren veta om varje källa?', 'En vanlig källhänvisning har namn och år. Här behövs det för två källor.'],
    'Båda källorna står i samma parentes, med namn och år för var och en. Ett semikolon skiljer dem åt.'),
  nummer: V('Varför skriver du källans nummer vid varje anteckning?',
    'För att veta var uppgiften stod',
    [['För att visa vilken källa som är bäst', 'Är källa 1 alltid bättre än källa 3? Vad berättar numret?'],
     ['För att komma ihåg vad du läste först', 'Ordningen du läste i syns inte i din text. Vad behöver du veta när du ska skriva källhänvisningen?']],
    ['Vad behöver du veta när anteckningen blir en mening i din text?', 'Tänk dig tio anteckningar från tre källor, en vecka senare.'],
    'När du skriver behöver du kunna sätta rätt källhänvisning efter varje uppgift. Numret visar varifrån anteckningen kom.'),
  tvaIhop: V('Vilken mening för ihop uppgifter från två källor på ett riktigt sätt?',
    'Linden ger rådet att låta gräs blomma, och i en sådan ruta såg klass 8B flest bin.',
    [['Linden räknade till 34 bin i en ruta med blommande gräs, och klass 8B till 6 bin.', 'Vem har räknat, enligt källorna? Var såg de 6 bin?'],
     ['Linden skriver att bin behöver blommor, och att vissa vildbin kan bo i ett bihotell.', 'Hur många av källorna används i den meningen?']],
    ['Vilka två källor ska synas, och säger de verkligen det som står?', 'Kontrollera först hur många källor meningen använder. Kontrollera sedan varje uppgift.'],
    'Rådet kommer från Naturklubben Linden och räkningen från Ekdalsskolan. Tillsammans säger de mer än var för sig. I en färdig text ska båda också ha en källhänvisning.', BIN),
  horInte: V('Stycket ska svara på delfrågan ”Vad kan man göra för bina?”. Vilken mening hör hemma i ett annat stycke?',
    'Mening 2',
    [['Mening 1', 'Ger meningen ett svar på delfrågan?'], ['Mening 3', 'Är det ett råd om vad man kan göra, eller något annat?']],
    ['Vilken fråga svarar varje mening på?', 'Ställ delfrågan före varje mening och lyssna om den passar som svar.'],
    'Antalet arter svarar inte på vad man kan göra. Uppgiften är sann och har rätt källa, men den hör till ett stycke om vilka bin som finns.',
    ruta('Stycket', '(1) Man kan låta en del av gräsmattan blomma (Naturklubben Linden 2025). (2) I Sverige finns ungefär 300 arter av bin (Ask 2024). (3) Den som vill kan också sätta upp ett bihotell (Naturklubben Linden 2025).')),

  /* Spår 3 */
  badaRatt: V('Källorna anger helt olika antal. Hur kan båda ändå ha rätt?',
    'De beskriver olika tider på året',
    [['De har räknat samma dag men avrundat', 'När gjordes räkningen, och när gjordes intervjun?'],
     ['De beskriver två olika skolor', 'Finns det något i texterna som talar om två skolor? Vad skiljer annars?']],
    ['Vad skiljer källorna åt förutom siffran?', 'Jämför när och hur varje uppgift har kommit till.'],
    'Uppgifterna gäller september och januari. När källor säger olika är det bra att kontrollera om de verkligen beskriver samma sak.', CYKLAR),
  haller: V('Vilken slutsats kan du dra av de två källorna tillsammans?',
    'Antalet cyklar verkar variera under året.',
    [['Allt färre elever cyklar för varje år.', 'Hur många år finns det uppgifter om?'],
     ['Vaktmästaren måste ha räknat fel på cyklarna.', 'Har vaktmästaren sagt en exakt siffra? Kan uppgiften stämma för januari?']],
    ['Vad vet du säkert, och vad vet du inte?', 'Pröva varje slutsats: Vilka uppgifter i källorna stöder den?'],
    'Två tidpunkter under samma år räcker för ett försiktigt ”verkar variera”, men inte för en slutsats om flera år.', CYKLAR),
  vemVadNar: V('Vilken mening visar tydligast vem som säger vad, och när det gäller?',
    'Elevrådet räknade till 120 cyklar i september, medan vaktmästaren uppskattar antalet till ett tjugotal i januari.',
    [['Enligt elevrådet och vaktmästaren står det mellan ett tjugotal och 120 cyklar vid skolan, beroende på vilken dag det är.', 'Kan läsaren se vem som har sagt vilken siffra?'],
     ['Elevrådet säger 120 cyklar, medan vaktmästaren menar att det bara är ett tjugotal, så källorna motsäger varandra helt.', 'Säger källorna emot varandra om de beskriver olika månader? Vad saknas i meningen?']],
    ['Vilka tre saker ska läsaren få veta?', 'Pricka av för varje mening: vem, hur många och när.'],
    'Meningen kopplar varje siffra till rätt källa och rätt månad. Den visar också att det ena är en räkning och det andra en uppskattning.', CYKLAR),
  grans: V('Var i texten börjar skribentens egna tankar?',
    'I mening 3',
    [['I mening 2', 'Vad står inom parentes i mening 2?'], ['I mening 4', 'Titta på meningen före. Finns påståendet där i någon källa?']],
    ['Vilka meningar har stöd i en källa?', 'En egen tanke börjar inte alltid med jag tror. Leta efter påståenden utan källhänvisning.'],
    'Mening 3 är skribentens egen förklaring. Den borde ha börjat med till exempel ”Jag tror att”, så att läsaren inte tar den för en uppgift från Ekdalsskolan.',
    ruta('Stycket', '(1) Klass 8B räknade bin i två rutor (Ekdalsskolan 2026). (2) I det blommande gräset såg de 34 bin och i det klippta 6 (Ekdalsskolan 2026). (3) Den stora skillnaden beror säkert på att bin letar mat i blommorna. (4) Jag tycker att fler skolor ska pröva samma sak.')),
  merAn: V('Vilken mening säger mer än källan har visat?',
    'Blommande gräs lockar alltid fler bin än klippt gräs.',
    [['Eleverna såg fler bin i det blommande gräset än i det klippta.', 'Jämför med siffrorna i källan. Stämmer det för just den här räkningen?'],
     ['Under tio minuter såg eleverna 34 bin i det blommande gräset.', 'Jämför med källan. Finns alla uppgifter där?']],
    ['Hur mycket kan en enda räkning visa?', 'Leta efter ett ord som gör påståendet större än själva undersökningen.'],
    'Ordet alltid gör en räkning på en skolgård till en regel för alla platser och dagar. Källan visar bara vad klassen såg under tio minuter.',
    ruta('Källan', K3)),
  beroende: V('Båda källorna uppger samma antal arter. Vilken mening är ärligast mot läsaren?',
    'Enligt Ask finns det ungefär 300 arter av bin.',
    [['Både Ask och Naturtipset har kommit fram till 300 arter.', 'Har Naturtipset tagit reda på antalet självt?'],
     ['Två oberoende källor anger att arterna är 300.', 'Varifrån har Naturtipset sin uppgift? Är källorna oberoende då?']],
    ['Hur många källor har egna uppgifter?', 'Följ siffran bakåt. Var kom den ifrån från början?'],
    'Naturtipset har hämtat siffran från Ask. Då finns det bara en källa till uppgiften, och meningen ska inte ge sken av något annat.',
    ruta('Två källor', 'Ask, E. (2024). Vilda bin: ”I Sverige finns ungefär 300 arter av bin.”', 'Naturtipset (2025). naturtipset.example: ”Det finns ungefär 300 arter av bin i Sverige, skriver Ask i boken Vilda bin.”')),
  lucka: V('I din matris har delfrågan ”Varför minskar bina?” bara en anteckning. Den kommer från ett inlägg utan avsändare. Vad är bäst att göra?',
    'Söka efter fler källor till just den frågan',
    [['Skriva stycket utan källhänvisning', 'Vad kan läsaren då inte få veta?'],
     ['Använda inlägget och kalla det för en säker uppgift', 'Vad vet du om vem som har skrivit inlägget?']],
    ['Vad berättar en nästan tom rad i matrisen?', 'Fundera på vad som saknas: ord i texten eller något att bygga texten på?'],
    'Matrisen visar var du har för lite underlag. Då söker du mer om den delfrågan, eller skriver öppet att du inte har hittat någon säker källa.'),
  helhet: V('Vilken mening passar bäst som sammanfattning av alla tre källorna?',
    'Bin pollinerar växter, och blommande gräs kan hjälpa bina.',
    [['I Sverige finns många arter av bin, och humlor är en av dem.', 'Från hur många av källorna kommer det? Vad säger de andra två?'],
     ['Klass 8B såg fler bin i högt gräs, och andra skolor gör likadant.', 'Vilka källor saknas i meningen? Finns uppgiften om andra skolor någonstans?']],
    ['Vad är det viktigaste i varje källa?', 'Skriv ett stödord per källa. Vilken mening täcker alla tre?'],
    'Pollineringen kommer från Ask, rådet om blommande gräs från Naturklubben Linden, och räkningen på Ekdalsskolan pekar åt samma håll.', BIN),
  tvaVersioner: V('Vad gör version B bättre än version A?',
    'Den samlar källorna kring samma fråga',
    [['Den använder uppgifter från fler källor', 'Räkna källorna i båda versionerna. Skiljer det?'],
     ['Den blandar in skribentens egen åsikt', 'Finns det någon åsikt i version B? Titta på hur uppgifterna är ordnade.']],
    ['Vad är likadant i versionerna, och vad skiljer?', 'Titta på vilken uppgift som står först och hur källorna binds ihop i varje version.'],
    'I A berättar skribenten om en källa i taget. I B kopplas rådet och räkningen ihop, så att läsaren ser vad källorna säger tillsammans.',
    ruta('Vad kan man göra för bina?', 'Version A: Naturklubben Linden har en sida om bin. De skriver att man kan låta gräset blomma (Naturklubben Linden 2025). Ekdalsskolan har också en sida om bin. De räknade bin i två rutor (Ekdalsskolan 2026).',
      'Version B: Ett sätt att hjälpa bina är att låta gräset blomma (Naturklubben Linden 2025). En räkning på en skolgård pekar åt samma håll: där syntes 34 bin i blommande gräs, men bara 6 i klippt (Ekdalsskolan 2026).'))
};

omrade({
  arskurs: 8, amne: 'svenska', omrade: 'informationssokning-och-kallkritik', namn: 'Informationssökning och källkritik',
  vadKanDu: [
    { del:'svenska-ak8-granska-en-nyhet', spar:1, uppgift:G.avsandare },
    { del:'svenska-ak8-sammanstalla-kallor', spar:1, uppgift:M.varifran },
    { del:'svenska-ak8-granska-en-nyhet', spar:2, uppgift:G.antal },
    { del:'svenska-ak8-sammanstalla-kallor', spar:2, uppgift:M.disposition },
    { del:'svenska-ak8-granska-en-nyhet', spar:2, uppgift:G.stodjs },
    { del:'svenska-ak8-sammanstalla-kallor', spar:2, uppgift:M.samir },
    { del:'svenska-ak8-granska-en-nyhet', spar:3, uppgift:G.egetArbete },
    { del:'svenska-ak8-sammanstalla-kallor', spar:3, uppgift:M.merAn }
  ],
  delar: {
    'svenska-ak8-granska-en-nyhet': {
      titel: 'Granska en nyhet',
      forklaring: [
        'Ställ fyra frågor innan du tror på en nyhet eller delar den: Vem är [[avsändaren|avsändare]]? Vad är [[syftet|syfte]]? Vad bygger texten på? Vad säger andra [[oberoende]] källor?',
        'En tidning har en [[ansvarig utgivare]]. En okänd sajt utan skribent och datum kan locka med en [[klickrubrik]] för att få klick. [[Läs brett|läsa brett]]: öppna nya flikar och kontrollera både avsändaren och påståendet.',
        'Fyra ord hjälper dig att förklara vad du ser. [[Äkthet|äkthet]]: är källan den som den säger sig vara? [[Tid|tid]]: när skrevs den, och gäller den fortfarande? [[Beroende|beroende]]: bygger den på en annan källa? [[Tendens|tendens]]: vill den påverka dig?'
      ],
      exempel: { titel: 'Exempel: Ett inlägg om läxor', steg: [
        'Ett konto skriver: ”Från nästa vecka slutar ALLA skolor med läxor! Dela!”',
        'Vem är avsändaren? Ett okänt konto utan namn.',
        'Vad är syftet? Troligen att få delningar. Det syns på versalerna och uppmaningen.',
        'Vad bygger det på? Inget beslut och ingen person nämns.',
        'Vad säger andra? Varken skolan, kommunen eller någon tidning skriver om det.',
        'Slutsats: Inget stöder påståendet. Dela inte inlägget.'
      ] },
      ord: {
        'avsändare': 'Den som står bakom en text, till exempel en tidning, en kommun eller en privatperson.',
        'syfte': 'Varför texten finns: för att informera, sälja, påverka eller få klick.',
        'oberoende': 'Källor som inte har hämtat uppgifterna från varandra.',
        'ansvarig utgivare': 'Den person som enligt lagen ansvarar för det en tidning publicerar.',
        'klickrubrik': 'En rubrik som ska få dig att klicka, ofta med starka ord och utropstecken.',
        'läsa brett': 'Att lämna sidan och kontrollera den på andra ställen.',
        'äkthet': 'Om källan verkligen är den som den säger sig vara.',
        'tid': 'När källan skrevs, och om uppgifterna fortfarande gäller.',
        'beroende': 'När en källa bygger på en annan källa. Då räknas de inte som två.',
        'tendens': 'När en källa vill påverka dig i en viss riktning, till exempel att köpa eller tycka något.'
      },
      antal: 8,
      spar: {
        1: [G.avsandare, G.syfte, G.klickrubrik, G.utgivare, G.gilla, G.forstahand, G.forst, G.ordet, G.datum],
        2: [G.stodjs, G.bygger, G.antal, G.bilden, G.konto, G.kontrollera, G.brett, G.laddare, G.samarbete],
        3: [G.egetArbete, G.narIgen, G.saklig, G.sprids, G.tendens, G.bevis, G.akthet, G.rattelse, G.studien]
      },
      skriv: {
        uppgift: 'Du ska skriva ett skolarbete om hur snabb mobilladdaren Laddblixten är och har hittat tre källor. Källa A är ett inlägg från företaget: ”Full mobil på fem minuter! 20 % rabatt i dag!” Källa B är årets test i tidningen Prylprov: ”Vi köpte åtta laddare och mätte tiden tre gånger för varje. Med Laddblixten tog det 52 minuter.” Källa C är en kommentar under en video: ”Min känns jättesnabb, så alla deras laddare är bra.” Skriv 4–6 meningar: Vilken källa litar du mest på, och varför? Använd minst ett av orden äkthet, tid, beroende och tendens.',
        checklista: [
          'Jag säger tydligt vilken källa jag litar mest på.',
          'Jag förklarar varför, med minst ett av orden äkthet, tid, beroende och tendens.',
          'Jag förklarar varför jag inte väljer de andra två källorna.',
          'Jag har skrivit 4–6 meningar med stor bokstav och punkt.'
        ],
        exempel: 'Du kan börja så här: Den källa jag litar mest på är … Den bygger på …',
        modell: {
          1: 'Jag litar mest på källa B. Tidningen har mätt tiden flera gånger. Källa A har en tendens, för företaget vill sälja laddaren. Källa C är bara vad en person känner.',
          2: 'Till mitt skolarbete väljer jag källa B, testet i Prylprov. Tidningen har mätt tiden tre gånger, och testet är från i år, så det klarar även frågan om tid. Källa A har en tydlig tendens, eftersom företaget tjänar pengar på att jag tror på siffran. Källa C bygger på en enda persons känsla och säger ingenting om hur många minuter det tar.',
          3: 'Källa B är den jag litar mest på, eftersom Prylprov berättar hur testet har gått till. Tidningen har själv köpt laddarna och mätt tiden tre gånger, så uppgiften verkar inte vara beroende av företaget. Källa A har däremot en tendens: rabatten visar att syftet är att sälja. Det bevisar inte att siffran är fel, men testet visar en helt annan tid. Källa C kan vara ärligt menad, men en persons känsla säger inget säkert om alla laddare. Jag skulle ändå vilja hitta ett oberoende test till innan jag är riktigt säker.'
        }
      }
    },
    'svenska-ak8-sammanstalla-kallor': {
      titel: 'Flera källor i samma text',
      forklaring: [
        'Att [[sammanställa]] är att föra ihop information från flera källor till en egen text. Läs alla källor först. Anteckna sedan i en [[matris]] med källans nummer vid varje anteckning.',
        'Skriv ett stycke per [[delfråga]], inte en källa i taget. Använd egna ord och sätt en [[källhänvisning]] efter varje uppgift.',
        'Säger källorna samma sak skriver du ”Både … och …”. Säger de olika skriver du ”Enligt …, medan …”. Dina egna tankar står för sig, till exempel ”Jag tror att …”.'
      ],
      exempel: { titel: 'Exempel: Används skolans pingisbord?', steg: [
        'Källa 1, Elevrådet (2026): I vår enkät svarade 85 elever att de spelar pingis minst en gång i veckan.',
        'Källa 2, Skolbladet (2026): Rastvärden berättar att det är kö till borden varje lunch.',
        'Matrisen, raden ”Används borden?”: 1: 85 elever varje vecka. 2: kö varje lunch.',
        'Texten: Både elevrådets enkät och rastvärden visar att borden används ofta (Elevrådet 2026; Skolbladet 2026).',
        'Egen tanke, för sig: Jag tror att ett bord till skulle göra kön kortare.'
      ] },
      ord: {
        'sammanställa': 'Föra ihop information från flera källor till en egen text.',
        'matris': 'En tabell där du antecknar vad varje källa säger om varje delfråga.',
        'delfråga': 'En mindre fråga som hjälper dig att svara på den stora frågan.',
        'källhänvisning': 'En kort uppgift i texten om var fakta kommer ifrån, till exempel (Ask 2024).'
      },
      antal: 8,
      spar: {
        1: [M.betyder, M.varifran, M.ruta, M.tom, M.delfraga, M.placering, M.bade, M.egenTanke, M.egnaOrd],
        2: [M.ordning, M.disposition, M.medan, M.samir, M.ida, M.tvaIParentes, M.nummer, M.tvaIhop, M.horInte],
        3: [M.badaRatt, M.haller, M.vemVadNar, M.grans, M.merAn, M.beroende, M.lucka, M.helhet, M.tvaVersioner]
      },
      skriv: {
        uppgift: 'Skriv 5–8 meningar om bokbytardagen på Ekdalsskolan med hjälp av tre källor. Dela in texten i två stycken: Hur gick dagen? Vad kan bli bättre? Avsluta med en egen tanke. Källa 1, Elevrådet (2026): ”210 böcker lämnades in och 160 fick en ny ägare. Flera elever tyckte att det var trångt i biblioteket.” Källa 2, Skolbladet (2026): ”– Jag hittade tre böcker, men det var så trångt att jag knappt kom fram, säger Noor i 8A. Noor vill vara i matsalen nästa gång.” Källa 3, Lund (2024), boken Byt en bok: ”Ett bokbyte blir smidigare om böckerna sorteras efter ämne innan dörrarna öppnas.”',
        checklista: [
          'Jag har skrivit 5–8 meningar, med ett stycke för varje delfråga.',
          'Jag har använt alla tre källorna och skrivit med egna ord.',
          'Det står en källhänvisning efter varje uppgift, med namn och år.',
          'Jag visar minst en gång att två källor säger samma sak, till exempel med ”både … och …”.',
          'Min egen tanke står sist, och det syns att den är min.'
        ],
        exempel: 'Du kan börja så här: Vid bokbytardagen fick 160 böcker en ny ägare (Elevrådet 2026).',
        modell: {
          1: 'På bokbytardagen lämnade eleverna in 210 böcker, och 160 av dem bytte ägare (Elevrådet 2026). Eleven Noor fick med sig tre böcker (Skolbladet 2026).\n\nBåde elevrådet och Noor berättar att det var trångt (Elevrådet 2026; Skolbladet 2026). Lund ger rådet att sortera böckerna efter ämne i förväg (Lund 2024). Noor vill vara i matsalen nästa gång (Skolbladet 2026). Jag tror att det skulle ge mer plats.',
          2: 'Bokbytardagen gav resultat. Av de 210 böcker som lämnades in fick 160 en ny ägare (Elevrådet 2026). En av dem som hittade något var Noor i 8A, som gick därifrån med tre böcker (Skolbladet 2026).\n\nDet som kan bli bättre är platsen. Både elevrådet och Noor beskriver att det var trångt i biblioteket (Elevrådet 2026; Skolbladet 2026). Det går också att förbereda mer, till exempel genom att ordna böckerna efter ämne innan man öppnar (Lund 2024). Noor vill vara i matsalen nästa gång (Skolbladet 2026). Jag tycker att skolan ska pröva det.',
          3: 'Ungefär tre av fyra böcker fick ett nytt hem under bokbytardagen: 160 av 210 (Elevrådet 2026). Noor i 8A hittade till exempel tre böcker (Skolbladet 2026).\n\nBåde elevrådet och Noor tar upp trängseln i biblioteket (Elevrådet 2026; Skolbladet 2026). Två källor pekar alltså åt samma håll. Noor föreslår en annan lokal, matsalen (Skolbladet 2026), medan Lund lyfter fram att böckerna bör sorteras efter ämne i förväg (Lund 2024). Min slutsats är att förslagen passar bra ihop. Jag tror att sorterade böcker och en annan lokal skulle ge mindre trängsel, men det vet vi först när någon har prövat.'
        }
      }
    }
  }
});

})();
/* === SLUT: informationssokning-och-kallkritik === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (eget område, finns inte i Lektionsguiden) === */
/* Kommareglerna följer Språkrådets Snabba skrivregler: komma sätts för tydlighet och är ibland valfritt.
   Uppgifterna använder bara fall där regeln är säker, eller frågar vad kommat gör med betydelsen. */
(function(){

/* V(fråga, rätt svar, [[fel svar, förklaring]], ledtrådar, lösning, övrigt): en fast uppgift med alternativ */
const V = (prompt, answer, fel, hints, solution, mer = {}) => {
  const f = Object.fromEntries(fel);
  return fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt, options:[answer, ...fel.map(x => x[0])], answer, hints, solution,
    diagnose: raw => f[raw] || null, ...mer });
};
/* T(fråga, svar, godkända varianter, ledtrådar, lösning, felförklaring, övrigt): eleven skriver ett ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) =>
  fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* N(fråga, nummer, figur, [[fel nummer, förklaring]], ledtrådar, lösning): eleven skriver meningens nummer */
const N = (prompt, answer, figure, wrongs, hints, solution) => () => numQ({ instr:'Skriv numret.', prompt, answer, figure, wrongs, hints, solution });

/* ---------- Del 1: Satsdelar (svenska-ak8-satsdelar) ---------- */
const SD = { instr:'Läs meningen och välj satsdel.' };

const S1 = [
  V('Vilken satsdel är ”Lisa” i meningen ”Lisa åt en macka.”?', 'Subjekt',
    [['Predikat','Predikatet är verbet. Är ”Lisa” ett verb?'],['Objekt','Objektet är det som handlingen riktas mot. Vad är det som blir uppätet?']],
    ['Vad händer i meningen, och vem gör det?','Ställ frågan vem eller vad + predikatet: Vem åt?'],
    'Vem åt? Lisa. Den som gör något i meningen är subjektet.', SD),
  T('Vilket ord är predikatet? ”Eleverna skrev ett prov.”', 'skrev', ['”skrev”','"skrev"'],
    ['Vilket ord visar vad som händer?','Predikatet är ett verb. Pröva att byta tid i meningen, från då till nu. Vilket ord ändras?'],
    'Predikatet är verbet, det som visar vad som händer. I dag skriver eleverna, i går skrev de.',
    'Predikatet är verbet i meningen. Vilket ord berättar vad eleverna gjorde?'),
  V('Vilken del är objektet? ”Hunden jagade katten.”', 'katten',
    [['Hunden','Hunden är den som gör något. Vem eller vad riktas jakten mot?'],['jagade','Det är verbet i meningen. Vem eller vad riktas handlingen mot?']],
    ['Vem gör något, och vem är med om det?','Ställ frågan: Vem eller vad jagade hunden?'],
    'Vad jagade hunden? Katten. Det som handlingen riktas mot är objektet.', { instr:'Välj rätt del av meningen.' }),
  V('Vilken satsdel är ”i parken” i meningen ”Vi spelade fotboll i parken.”?', 'Adverbial',
    [['Objekt','Vad var det de spelade? Berättar ”i parken” samma sak eller något annat?'],['Subjekt','Vem var det som spelade? Vad berättar ”i parken”?']],
    ['Vad får du veta av orden ”i parken”?','Pröva frågorna vem, vad och var. Vilken av dem får svaret ”i parken”?'],
    'Var spelade vi? I parken. Ett adverbial berättar till exempel hur, när, var eller varför.', SD),
  V('Vilken fråga hjälper dig att hitta subjektet i ”Min bror spelar gitarr.”?', 'Vem spelar?',
    [['Vad spelar min bror?','Vad blir svaret på den frågan? Är det den som gör något?'],['När spelar min bror?','Finns det något svar på den frågan i meningen? Vad vill du veta om subjektet?']],
    ['Vad är det subjektet brukar göra i en mening?','Frågan ska innehålla predikatet, men inte avslöja vem det gäller.'],
    'Vem spelar? Min bror. Subjektet hittar du med frågan vem eller vad + predikatet.'),
  T('Vilket ord är subjektet? ”Läraren öppnade fönstret.”', 'läraren', ['”läraren”','"läraren"'],
    ['Vem eller vad handlar meningen om?','Hitta först verbet. Fråga sedan: Vem gjorde det?'],
    'Vem öppnade? Läraren. Därför är ”Läraren” subjekt. Fönstret är det som blev öppnat, alltså objektet.',
    'Subjektet är den som gör något. Vem var det som öppnade?'),
  V('Vilken satsdel är ”min syster” i ”Jag gav min syster en present.”?', 'Indirekt objekt',
    [['Subjekt','Vem är det som ger? Är det systern?'],['Adverbial','Ett adverbial berättar hur, när, var eller varför. Vad berättar ”min syster”?']],
    ['Vilken roll har systern när presenten byter ägare?','Vem får något? Ställ frågan: Till vem gav jag en present?'],
    'Systern är mottagaren, den som får presenten. Mottagaren kallas indirekt objekt.', SD),
  V('Jämför ”Hunden jagade katten.” och ”Katten jagade hunden.” Vad har ändrats?', 'Vem som gör vad',
    [['Vilken sorts handling det är','Titta på verbet i båda meningarna. Är det olika?'],['När handlingen sker','Titta på verbets form i båda meningarna. Är tiden olika?']],
    ['Vilka ord är desamma, och vilka har bytt plats?','Ställ frågan ”Vem jagade?” till båda meningarna.'],
    'Subjekt och objekt har bytt plats. I den ena meningen jagar hunden, i den andra jagar katten. Handlingen är densamma.'),
  V('”Barnen byggde en koja.” I vilken mening har det kommit till ett adverbial som berättar när?', 'Barnen byggde en koja i lördags.',
    [['Barnen byggde en koja i skogen.','Vad berättar ”i skogen”: när, var eller hur?'],['Barnen byggde en väldigt stor koja.','Orden ”väldigt stor” beskriver kojan. Får du veta när den byggdes?']],
    ['Vilka ord är nya i varje mening?','Ställ frågan ”När byggde barnen en koja?” till varje mening.'],
    'När byggde de? I lördags. ”I skogen” är också ett adverbial, men det berättar var.')
];

const S2 = [
  T('Vilket ord är subjektet? ”På lördag åker de till Göteborg.”', 'de', ['”de”','"de"'],
    ['Står subjektet alltid först?','Hitta predikatet och ställ frågan ”Vem åker?”'],
    'Vem åker? De. Meningen börjar med ett adverbial, ”På lördag”, och då hamnar subjektet efter predikatet.',
    'Börja med verbet. Vilka är det som åker?'),
  V('Vilken satsdel är ”middag” i ”Pappa lagade middag i köket.”?', 'Objekt',
    [['Adverbial','Ordet ”middag” kan ju handla om en tid på dagen. Gör det det här, eller är det något som lagas?'],['Subjekt','Vem är det som lagar? Är det middagen?'],['Predikat','Predikatet är verbet. Vilket ord visar vad pappa gör?']],
    ['Vad gör pappa, och vad blir resultatet?','Ställ frågan: Vad lagade pappa?'],
    'Vad lagade pappa? Middag. Det som handlingen riktas mot är objektet. ”I köket” är ett adverbial.', SD),
  V('Hur många adverbial finns det i ”Katten sover ofta i fönstret.”?', 'Två',
    [['Ett','Du har hittat något. Ställ både frågan ”var” och frågan ”hur ofta”. Vad får du för svar?'],['Inget','Får du veta något om var eller hur ofta katten sover?']],
    ['Vad får du veta mer än att katten sover?','Ta bort delar av meningen, en i taget. Vilka går att stryka utan att den slutar vara en mening?'],
    '”Ofta” svarar på hur ofta, och ”i fönstret” svarar på var. En mening kan alltså ha flera adverbial.'),
  V('Vilken del är det indirekta objektet? ”Läraren visade klassen en film.”', 'klassen',
    [['Läraren','Läraren är den som visar. Vem är mottagaren?'],['en film','Det är vad läraren visade. Vem fick se det?']],
    ['Här finns två objekt. Vilket är saken, och vilket är mottagaren?','Ställ frågan: För vem visade läraren en film?'],
    'Vad visade läraren? En film, det är objektet. Klassen är mottagaren och är det indirekta objektet.', { instr:'Välj rätt del av meningen.' }),
  V('Noah har analyserat en mening. Vilken del har fått fel satsdel?', '”vi”',
    [['”Efter skolan”','Svarar ”Efter skolan” på frågan när? Vad kallas en sådan del?'],['”åt”','Är ”åt” ett verb? Vad kallas verbet i en mening?'],['”glass”','Vad var det som blev uppätet? Vad kallas den delen?']],
    ['Vilken fråga hör till varje satsdel?','Börja med predikatet. Ställ sedan frågorna vem, vad och när.'],
    'Vem åt? Vi. Därför är ”vi” subjekt, inte objekt. Subjektet står efter predikatet eftersom meningen börjar med ett adverbial.',
    { instr:'Hitta felet i analysen.', figure:FIG.lastext('”Efter skolan åt vi glass.”', ['Efter skolan: adverbial','åt: predikat','vi: objekt','glass: objekt']) }),
  V('Vad är predikatet i ”Omar har glömt nycklarna.”?', '”har glömt”',
    [['”glömt”','Pröva att säga ”Omar glömt nycklarna”. Saknas något av verben?'],['”glömt nycklarna”','Vad är det Omar har glömt? Är den delen ett verb?']],
    ['Kan ett predikat bestå av mer än ett ord?','Leta upp alla verb i meningen. Vilka hör ihop?'],
    'Båda verben hör till predikatet: ”har glömt”. Nycklarna är objektet.'),
  V('Vilken mening saknar objekt?', 'Barnen sprang snabbt hem.',
    [['Barnen hittade en nyckel.','Ställ frågan ”Vad hittade barnen?” Får du ett svar?'],['Barnen ritade kartan snabbt.','Ställ frågan ”Vad ritade barnen?” Får du ett svar?']],
    ['Vilken handling riktas inte mot någon eller något?','Ställ frågan ”Vad + predikatet + barnen?” till varje mening.'],
    '”Vad sprang barnen?” får inget svar. ”Snabbt” och ”hem” berättar hur och vart, så de är adverbial.'),
  V('Vilken del är subjektet i frågan ”Såg du filmen i går?”', 'du',
    [['filmen','Filmen är det som någon såg. Vem såg den?'],['i går','Den delen svarar på när. Vem gjorde något?']],
    ['Vad händer med ordföljden i en fråga?','Gör om frågan till ett påstående. Vem är det som ser?'],
    'Som påstående blir det ”Du såg filmen i går”. Vem såg? Du. I en ja- eller nej-fråga står predikatet först och subjektet efter.', { instr:'Välj rätt del av meningen.' }),
  V('Varför är ”hela natten” ett adverbial i ”Det snöade hela natten.”?', 'Det säger hur länge det snöade.',
    [['Det är delen som står sist i meningen.','Kan ett objekt också stå sist? Räcker platsen för att avgöra satsdelen?'],['Det är det som snön faller på.','Vad betyder ”hela natten”: en sak eller en tid?']],
    ['Vilken fråga svarar ”hela natten” på?','Adverbial kan berätta om tid. Pröva några frågor som börjar med ”hur” eller ”när”.'],
    'Hur länge snöade det? Hela natten. Det är frågan som avgör satsdelen, inte platsen i meningen. ”Det” är subjekt här.', { instr:'Välj den bästa förklaringen.' })
];

const S3 = [
  V('”Boken lånade Hiba på biblioteket.” Varför är ”Boken” objekt, fast den står först?', 'Det är boken som blir lånad.',
    [['Boken är en sak och inte en person.','”Boken låg på bordet.” Är boken objekt där också?'],['Det är alltid det första ordet i en mening.','”Hiba lånade boken.” Stämmer regeln då?']],
    ['Vem gör något i meningen?','Skriv om meningen så att den börjar med ”Hiba”. Vilken uppgift har boken då?'],
    'Vem lånade? Hiba. Vad lånade Hiba? Boken. Objektet kan stå först när man vill lyfta fram det, men uppgiften är densamma.', { instr:'Välj den bästa förklaringen.' }),
  V('”I söndags gav Ali sin hund ett ben.” Vilka satsdelar är ”Ali”, ”sin hund” och ”ett ben”, i den ordningen?', 'Subjekt – indirekt objekt – objekt',
    [['Indirekt objekt – subjekt – objekt','Vem ger, och vem får?'],['Subjekt – objekt – indirekt objekt','Vad är det Ali ger, och vem är mottagaren?'],['Objekt – subjekt – indirekt objekt','Vem är det som gör något här?']],
    ['Vem ger, vem får och vad byter ägare?','Börja med frågan ”Vem gav?”. Ta sedan reda på vad som ges, och sist vem som får det.'],
    'Vem gav? Ali, subjektet. Vad gav Ali? Ett ben, objektet. Åt vem? Sin hund, det indirekta objektet.', { instr:'Välj rätt ordning.' }),
  V('”Elias målade staketet.” blir ”Staketet målades av Elias.” Vad har hänt med ”staketet”?', 'Det har gått från objekt till subjekt.',
    [['Det har gått från subjekt till objekt.','Vem var det som målade i den ursprungliga meningen? Vad var staketet då?'],['Det är objekt i båda meningarna.','Vad handlar den nya meningen om? Ställ frågan ”Vad målades?”']],
    ['Vilken satsdel är ”staketet” i varje mening?','Ställ frågan vem eller vad + predikatet till båda meningarna: ”Vem målade?” och ”Vad målades?”'],
    'I ”Elias målade staketet” är staketet objekt. I ”Staketet målades” svarar det på frågan ”Vad målades?” och är subjekt. Formen ”målades” kallas passiv.', { instr:'Jämför meningarna.' }),
  V('En elev skriver ”Rutan krossades.” i stället för ”Jag krossade rutan.” Vad blir skillnaden för läsaren?', 'Läsaren får inte veta vem som gjorde det.',
    [['Läsaren får veta mer om när det hände.','Finns det något ord om tid i någon av meningarna?'],['Läsaren får en mening som saknar subjekt.','Ställ frågan ”Vad krossades?” Får du ett svar?']],
    ['Vilken upplysning finns bara i den ena meningen?','Leta efter den som handlar i varje mening.'],
    'I passiv form kan man utelämna den som handlar. Det kan vara praktiskt, men det kan också dölja vem som har ansvaret.', { instr:'Jämför meningarna.' }),
  V('”Henne känner jag inte.” Hur vet du att ”Henne” inte är subjektet?', 'Ordet har objektsform. Subjektet vore ”hon”.',
    [['Ordet står först, och där står alltid objektet.','”Jag känner henne inte.” Vad står först där?'],['Ordet syftar på en person som inte är med.','Kan en frånvarande person vara subjekt? Pröva: ”Hon är bortrest.”']],
    ['Vad skulle hända om du bytte till ”hon”?','Jämför formerna jag och mig, hon och henne. Vilka av dem kan göra något i en mening?'],
    '”Hon” är subjektsform och ”henne” objektsform. Därför kan objektet stå först utan att det blir otydligt vem som gör vad.', { instr:'Välj den bästa förklaringen.' }),
  V('”Elias såg en turist med kikare.” Meningen kan förstås på två sätt. Vad betyder den om ”med kikare” är ett adverbial som hör till ”såg”?', 'Elias använde en kikare.',
    [['Turisten bar på en kikare.','Så blir det om ”med kikare” beskriver turisten. Vad ändras om orden i stället berättar hur någon såg?'],['Båda två hade varsin kikare.','Hur många kikare nämns? Vem hör den ihop med om orden berättar hur någon såg?']],
    ['Vilken fråga svarar ett adverbial på?','Ställ frågan ”Hur såg Elias turisten?”'],
    'Som adverbial berättar ”med kikare” hur Elias såg. Om orden i stället beskriver turisten, är det turisten som har kikaren.', { instr:'Tänk på betydelsen.' }),
  V('”Vi såg en film i går kväll.” Flytta ”i går kväll” så att det står först. Vad händer med resten av meningen?', 'Subjektet hamnar efter predikatet.',
    [['Subjektet försvinner ur meningen.','Säg den nya meningen högt. Får du fortfarande veta vem som såg filmen?'],['Objektet hamnar före predikatet.','Säg den nya meningen högt. Var står ”en film”?']],
    ['Hur låter meningen när den börjar med tiden?','Skriv ner den nya meningen och märk ut subjekt, predikat och objekt.'],
    'I går kväll såg vi en film. I svenska påståenden står predikatet på andra plats. Därför hamnar ”vi” efter ”såg” när adverbialet flyttas fram.', { instr:'Pröva och jämför.' }),
  V('”Subjektet är alltid den som gör något”, säger Liam. Vilken mening visar att det inte stämmer?', 'Paketet skickades i måndags.',
    [['I måndags skickade Sara ett paket.','Vem är subjekt där? Gör den personen något?'],['Ett paket skickade Sara i måndags.','Vem skickade? Är det den personen som är subjekt?']],
    ['Hitta subjektet i varje mening. Vad gör det?','Leta efter ett subjekt som bara är med om något.'],
    'Vad skickades? Paketet, så det är subjekt. Men paketet gör ingenting självt. Subjektet kan också vara det som meningen handlar om.', { instr:'Pröva påståendet.' }),
  V('Vilken mening har ordningen adverbial – predikat – subjekt – objekt?', 'Efter lunch sålde Noah biljetter.',
    [['Noah sålde biljetter efter lunch.','Vilken satsdel börjar den meningen med?'],['Biljetter sålde Noah efter lunch.','Vad är det Noah säljer? Vilken satsdel börjar meningen med?']],
    ['Vilken sorts upplysning ska komma först?','Alla tre har samma delar. Märk ut vem, vad och när i varje mening.'],
    '”Efter lunch” (adverbial), ”sålde” (predikat), ”Noah” (subjekt), ”biljetter” (objekt). De andra börjar med subjektet eller objektet.')
];

/* ---------- Del 2: Komma, kolon och repliker (svenska-ak8-skiljetecken) ---------- */
const TK = { instr:'Välj rätt skiljetecken.' };
const RM = { instr:'Välj den mening som har rätt skiljetecken.' };

const K1 = [
  V('I vilken mening är uppräkningen rätt skriven?', 'Vi köpte mjölk, bröd, ost och ägg.',
    [['Vi köpte, mjölk bröd ost och ägg.','Var börjar uppräkningen? Vilka ord behöver skiljas åt?'],['Vi köpte mjölk bröd, ost och, ägg.','Vad står mellan mjölk och bröd? Hör ”och” ihop med ägg?']],
    ['Vilka saker räknas upp?','Komma skiljer sakerna åt. Mellan de två sista står ett litet ord i stället.'],
    'I en uppräkning står det komma mellan sakerna, men inte före ”och”.', RM),
  V('Vilket tecken ska stå i luckan? ”Hej Amira__ hur mår du?”', 'Komma',
    [['Kolon','Kolon visar att en uppräkning eller förklaring kommer. Vad kommer här?'],['Punkt','Efter en punkt börjar en ny mening. Med vilken bokstav börjar ”hur”?']],
    ['Vad är hälsning, och vad är fråga?','Meningen är inte slut efter namnet. Vilket tecken visar en kort paus?'],
    'Komma skiljer hälsningen från resten av meningen: Hej Amira, hur mår du?', TK),
  V('Vilken replik är rätt skriven?', '– Kom hit! ropade läraren.',
    [['Kom hit – ropade läraren!','Var ska läsaren se att någon börjar prata? Vad är det som ropas?'],['– Kom hit ropade! läraren.','Vilka ord sägs högt? Var slutar de?']],
    ['Vilka ord är det läraren säger?','Strecket visar var repliken börjar. Utropstecknet hör till det som ropas.'],
    'Repliken börjar med talstreck. Utropstecknet står direkt efter det som sägs. Sedan kommer ”ropade läraren”.', RM),
  V('Vad visar strecket i början av raden? ”– Har du sett min mobil? frågade Omar.”', 'Att någon säger något',
    [['Att något räknas upp','Hur många saker nämns på raden? Vad gör Omar?'],['Att ett ord har delats','Finns det ett halvt ord på raden? Vad gör Omar?']],
    ['Vad är det som händer på raden?','Titta på ordet ”frågade”. Vad berättar det om orden före?'],
    'Strecket kallas talstreck. Det visar att en replik börjar, alltså att någon talar.'),
  V('I vilken mening står kommat rätt?', 'Vi är trötta, för vi sov dåligt.',
    [['Vi är, trötta för vi sov dåligt.','Hör ”är” och ”trötta” ihop? Var börjar förklaringen?'],['Vi är trötta för, vi sov dåligt.','Hör ”för” till det som står före eller till förklaringen efter?']],
    ['Meningen har två delar. Var börjar den andra?','Läs högt och hör efter var du gör en paus.'],
    '”Vi är trötta” och ”vi sov dåligt” kan stå själva. ”För” binder ihop dem, och kommat står före ”för”.', RM),
  V('Vilken mening har rätt skiljetecken?', 'Jag har tre syskon: Ali, Sara och Noor.',
    [['Jag har tre syskon, Ali: Sara och Noor.','Hur många syskon räknas upp efter kolonet där?'],['Jag har: tre syskon Ali Sara och Noor.','Var börjar listan med namn? Vad skiljer namnen åt?']],
    ['Vad kommer efter ”tre syskon”?','Ett av tecknen säger ”här kommer listan”. Ett annat skiljer namnen åt.'],
    'Kolon visar att uppräkningen kommer. Komma skiljer namnen åt.', RM),
  V('Var kan man sätta ett komma i ”När vi kom hem var middagen klar.”?', 'Efter ”hem”',
    [['Efter ”vi”','Vad gjorde vi? Kan man dela på orden där?'],['Efter ”var”','Vad var klart? Hör ”var” ihop med orden före eller efter?']],
    ['Meningen har två delar. Vad berättar den första?','Läs högt. Var låter det naturligt att göra en paus?'],
    '”När vi kom hem” är en del för sig, en bisats. Man kan sätta komma efter den för att visa var den slutar.'),
  V('Vilket tecken ska stå i luckan? ”– Vill du följa med__ undrade Sara.”', 'Frågetecken',
    [['Komma','Vad är det för sorts mening Sara säger? Vilket tecken visar det?'],['Punkt','Berättar Sara något, eller vill Sara ha ett svar?']],
    ['Vad vill Sara ha av den andra personen?','Tecknet hör till Saras egna ord. Skriv dem för sig själva. Hur slutar de?'],
    'Sara ställer en fråga, så repliken slutar med frågetecken. Efter frågetecknet behövs inget komma.', TK),
  N('I en av meningarna står ett komma på fel plats. I vilken?', 4,
    FIG.lastext('Vid sjön', ['(1) Vi cyklade till sjön.','(2) Noah tog med bollen, filten och frukten.','(3) – Nu badar vi! ropade Sara.','(4) Vattnet var, kallt men skönt.']),
    [[1,'Finns det något komma i den meningen? Leta efter ett komma som skiljer åt ord som hör ihop.'],[2,'Vad skiljer kommat åt där? Är det en uppräkning?'],[3,'Den har inget komma, och utropstecknet hör till repliken. Var finns ett komma som stör?']],
    ['Vad skiljer varje komma åt?','Läs meningarna högt och gör en paus vid varje komma. När låter pausen konstig?'],
    'I mening 4 skiljer kommat ”var” från ”kallt”, men orden hör ihop: Vattnet var kallt men skönt.')
];

const K2 = [
  V('Det är Omars ord som ska citeras. Vilken mening har citattecknen på rätt plats?', 'Omar sa: ”Jag kommer snart.”',
    [['”Omar sa: Jag kommer snart.”','Vilka av orden kom ur Omars mun?'],['Omar sa ”: Jag kommer snart.”','Hör kolonet till det Omar säger, eller till orden före?']],
    ['Vilka ord är Omars egna?','Citattecken står runt det som någon har sagt, och inget annat.'],
    'Kolon visar att citatet kommer. Citattecknen står runt Omars ord och meningens punkt.', RM),
  V('Vilket tecken ska stå i luckan? ”– Vi ses i morgon__ sa Hiba.”', 'Komma',
    [['Punkt','Är meningen slut där? Titta på bokstaven i ”sa”.'],['Kolon','Kolon kan stå före en replik. Står repliken före eller efter ”sa Hiba”?']],
    ['Hur skiljer man repliken från ”sa Hiba”?','Repliken är varken en fråga eller ett utrop, och meningen fortsätter.'],
    'När repliken är ett påstående sätter man komma före ”sa Hiba”. Efter frågetecken och utropstecken behövs inget komma.', TK),
  V('I vilken mening står det en hel sats med eget subjekt på båda sidor om ”och”?', 'Bussen var sen och regnet öste ner.',
    [['Elias cyklade hem och lagade mat.','Vem är det som lagar mat? Nämns personen en gång till efter ”och”?'],['Vi köpte bröd och ost till frukosten.','Vad står på båda sidor om ”och”: satser eller saker?']],
    ['Vad binder ”och” ihop i varje mening?','Täck över allt till och med ”och”. Kan resten stå ensamt?'],
    '”Bussen var sen” och ”regnet öste ner” kan stå själva. Mellan två sådana satser brukar man sätta komma före ”och”: Bussen var sen, och regnet öste ner. När satserna är mycket korta kan man utelämna kommat.'),
  V('Vad visar kolonet? ”Till slut förstod Amira varför det var så tyst: alla hade gått hem.”', 'Att en förklaring kommer',
    [['Att en replik kommer','Säger någon något efter kolonet, eller får du veta något?'],['Att en uppräkning kommer','Hur många saker nämns efter kolonet?']],
    ['Vad undrar du när du har läst fram till kolonet?','Byt ut kolonet mot ”nämligen att”. Vad gör delen efter?'],
    'Efter kolonet får du veta varför det var tyst. Kolon kan stå före en förklaring, en uppräkning eller ett citat.'),
  V('”Vår målvakt” är ett tillägg som berättar vem Maja är. Vilken mening är rätt skriven?', 'Maja, vår målvakt, räddade straffen.',
    [['Maja, vår målvakt räddade straffen.','Var börjar tillägget, och var slutar det?'],['Maja vår, målvakt räddade straffen.','Hör ”vår” ihop med ”Maja” eller med ”målvakt”?']],
    ['Vilka ord kan du ta bort utan att meningen går sönder?','Ett inskjutet tillägg markeras på båda sidor.'],
    '”Maja räddade straffen” fungerar för sig. Tillägget ”vår målvakt” har komma både före och efter.', RM),
  N('I en av replikerna saknas ett komma. I vilken?', 3,
    FIG.lastext('På väg', ['(1) – Har du packat? frågade Sara.','(2) – Nästan, svarade Liam.','(3) – Då hinner vi bussen sa Sara.','(4) – Spring! ropade Liam.']),
    [[1,'Repliken är en fråga. Vilket tecken har den fått, och räcker det?'],[2,'Titta mellan repliken och ”svarade Liam”. Finns det ett tecken där?'],[4,'Repliken är ett utrop. Vilket tecken har den fått, och räcker det?']],
    ['Vad står mellan det som sägs och orden om vem som säger det?','Dela varje rad i två delar: repliken och resten. Finns det alltid ett tecken där delarna möts?'],
    'I rad 3 är repliken ett påstående. Då behövs ett komma före ”sa Sara”: – Då hinner vi bussen, sa Sara.'),
  V('I vilken mening talar någon till Omar?', 'Nu hjälper vi, Omar!',
    [['Nu hjälper vi Omar!','Vem är det som får hjälp i den meningen?'],['Nu hjälper Omar oss!','Vem är det som hjälper? Talar någon till den personen?']],
    ['Vem får höra meningen, och vem handlar den om?','Komma kan skilja ett tilltal från resten av meningen.'],
    'Kommat visar att ”Omar” är ett tilltal. Utan komma är Omar den som får hjälp.', { instr:'Tänk på vad kommat gör med betydelsen.' }),
  V('Vad gör kommat i meningen? ”När vi äntligen kom fram till den lilla stugan vid sjön, hade det börjat snöa.”', 'Visar var bisatsen slutar',
    [['Visar var en uppräkning börjar','Vilka saker räknas upp efter kommat?'],['Visar var en replik slutar','Är det någon som säger något i meningen?']],
    ['Vilka två delar har meningen?','Vilken av delarna kan inte stå ensam? Var tar den slut?'],
    'Meningen börjar med en lång bisats. Kommat hjälper läsaren att se var den slutar och huvudsatsen tar vid.'),
  V('Vad visar citattecknen runt ”hjälpte”?', 'Att ordet är ironiskt menat',
    [['Att ordet är stavat på fel sätt','Titta på bokstäverna i ”hjälpte”. Är något fel?'],['Att ordet är sagt av en annan person','Nämns det någon annan som talar? Vad gjorde Liam egentligen?']],
    ['Var det Liam gjorde till hjälp?','Jämför ordets vanliga betydelse med det som hände.'],
    'Citattecknen visar att ordet inte ska tas på allvar. Liam hjälpte egentligen inte till. Använd greppet sparsamt, annars tappar det sin effekt.',
    { figure:FIG.lastext(null, ['Liam ”hjälpte” till med fikat genom att äta upp bullarna.']) })
];

const K3 = [
  V('Jämför meningarna. Hur många följde med enligt mening 2?', 'Två, för Elias är kusinen',
    [['Tre, för tre personer räknas upp','Så är det i mening 1. Vad händer när det står komma även efter ”kusin”?'],['Tre, för kommat ändrar ingenting','Läs mening 2 utan orden mellan kommatecknen. Vilka är kvar?']],
    ['Vilket tecken skiljer meningarna åt?','Ett inskjutet tillägg har komma på båda sidor. I vilken mening är det så?'],
    'I mening 2 står ”min kusin” mellan två kommatecken. Det är ett tillägg som berättar vem Elias är, så det var Elias och Hiba som följde med. I mening 1 är det en uppräkning av tre personer.',
    { instr:'Tänk på vad kommat gör med betydelsen.', figure:FIG.lastext(null, ['(1) Med på resan var Elias, min kusin och Hiba.','(2) Med på resan var Elias, min kusin, och Hiba.']) }),
  V('”– Omar, sa Maja, är alltid först.” Vem är alltid först?', 'Omar',
    [['Maja','Vad gör Maja i meningen? Vad händer om du stryker det som står mellan kommatecknen?'],['Det går inte att veta','Vad är replik, och vad är berättarens ord?']],
    ['Vilka av orden säger någon högt?','Stryk ”sa Maja” och läs resten.'],
    'Maja säger: Omar är alltid först. ”Sa Maja” är inskjutet mitt i repliken. Utan kommatecken, ”Omar sa Maja är alltid först”, vet läsaren inte vem som talar om vem.', { instr:'Tänk på vad kommat gör med betydelsen.' }),
  V('Någon ropar ”Vänta, inte springa!” och en annan ropar ”Vänta inte, spring!” Vad vill den som ropar ”Vänta, inte springa!”?', 'Att du ska stanna kvar',
    [['Att du ska skynda dig','Vilket ord hör ”inte” ihop med i det ropet?'],['Att du ska vänta och sedan springa','Vad säger ropet om att springa?']],
    ['Vilket ord hör ”inte” ihop med på varje sida om kommat?','Läs ropen högt och gör en tydlig paus vid kommat.'],
    'I ”Vänta, inte springa!” hör ”inte” ihop med ”springa”. Du ska stanna. I ”Vänta inte, spring!” hör ”inte” ihop med ”vänta”, och du ska iväg.', { instr:'Jämför betydelserna.' }),
  V('Liam har skrivit: ”Om det regnar stannar vi inne.” En kompis säger att något är fel. Vad stämmer?', 'Kommat är valfritt här, för meningen är kort och tydlig.',
    [['Kommat måste finnas, för bisatsen står först i meningen.','Behöver läsaren kommat för att förstå just den här korta meningen?'],['Kommat är förbjudet, för en bisats får aldrig skiljas av.','Kan ett komma hjälpa läsaren när bisatsen är lång?']],
    ['Vad är kommat till för?','Läs meningen högt. Kan man missförstå den?'],
    'Man kan sätta komma efter en bisats som står först, särskilt om den är lång. I en kort och tydlig mening går det bra utan.', { instr:'Vem har rätt? Välj det bästa svaret.' }),
  V('Tre elever skriver om det rektorn sa. I vilken mening är citattecknen fel använda?', 'Rektorn sa att ”det blir en skog på gården”.',
    [['Rektorn sa att ”skolgården ska få fler träd”.','Jämför ord för ord med rektorns replik. Är orden desamma?'],['Rektorn sa att skolgården ska få fler träd.','Den har inga citattecken. Behövs de när man återger något med egna ord?']],
    ['Vad lovar citattecken till läsaren?','Jämför orden mellan citattecknen med det rektorn faktiskt sa.'],
    'Citattecken betyder att orden är exakt återgivna. Rektorn nämnde ingen skog. Utan citattecken är det ett referat, och då går det bra med egna ord.',
    { instr:'Jämför med källan.', figure:FIG.lastext('Från mötet', ['Rektorn: ”Skolgården ska få fler träd.”']) }),
  V('”Vi köpte en mindre, ljus lampa.” Vad betyder meningen med komma?', 'Lampan är ganska liten och ljus.',
    [['Lampan är inte särskilt ljus.','Så kan man förstå orden utan komma. Vad händer när ”mindre” och ”ljus” skiljs åt?'],['Lampan är liten men ganska mörk.','Vad säger ordet ”ljus” om lampan när det står för sig självt?']],
    ['Vad beskriver ”mindre”: lampan eller ordet ”ljus”?','Byt ut kommat mot ”och”. Vad betyder det då?'],
    'Kommat står i stället för ”och”: lampan är både mindre och ljus. Utan komma, ”en mindre ljus lampa”, kan det betyda att den inte är så ljus.', { instr:'Tänk på vad kommat gör med betydelsen.' }),
  V('Sara talar både före och efter ”ropade Sara”. Vilken replik är rätt skriven?', '– Skynda er! ropade Sara. Bussen kommer!',
    [['– Skynda er ropade Sara! Bussen kommer!','Vilka ord är det Sara ropar? Var hör utropstecknet hemma?'],['– Skynda er! Ropade Sara, bussen kommer!','Börjar en ny mening med ”ropade”? Vem gör vad?']],
    ['Vilka ord ropar Sara, och vilka är berättarens?','Skriv först Saras ord för sig, som två meningar. Skjut sedan in ”ropade Sara” mellan dem.'],
    'Saras ord är ”Skynda er!” och ”Bussen kommer!”. ”Ropade Sara” hör till den första repliken, har liten bokstav och avslutas med punkt.', RM),
  V('I vilket par kan punkten i mitten bytas mot kolon?', 'Det fanns ett problem. Nyckeln låg inne.',
    [['Vi åt lunch vid sjön. Sedan gick vi hem.','Förklarar den andra meningen den första, eller kommer den bara efter i tid?'],['Klockan ringde. Hiba packade ner boken.','Får du veta mer om klockan i den andra meningen?']],
    ['Vad gör den andra meningen i varje par?','Pröva att läsa ”nämligen” mellan meningarna. När passar det?'],
    '”Nyckeln låg inne” förklarar vilket problemet var. Då passar kolon. I de andra paren händer två saker efter varandra.'),
  V('Vilken regel stämmer med alla tre exemplen?', 'Komma skiljer tilltalet från resten av meningen.',
    [['Komma står alltid direkt efter ett namn i en mening.','Titta på det andra exemplet. Var står kommat där? Och hur blir det med ”Sara sover”?'],['Komma står alltid direkt före ett namn i en mening.','Titta på det första exemplet. Var står kommat där?']],
    ['Vad är det gemensamma med namnen i exemplen?','Vem får höra varje mening? Pröva varje regel mot alla tre.'],
    'I alla exemplen talar någon direkt till en person. Tilltalet skiljs av med komma, oavsett om det står först, sist eller i mitten.',
    { instr:'Hitta regeln.', figure:FIG.lastext(null, ['”Sara, kom hit!”','”Kan du hjälpa mig, Noah?”','”Tack, Liam, för hjälpen.”']) })
];

omrade({ arskurs:'8', amne:'svenska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'svenska-ak8-satsdelar', spar:1, uppgift:S1[0] },
    { del:'svenska-ak8-skiljetecken', spar:1, uppgift:K1[0] },
    { del:'svenska-ak8-satsdelar', spar:2, uppgift:S2[3] },
    { del:'svenska-ak8-skiljetecken', spar:2, uppgift:K2[1] },
    { del:'svenska-ak8-satsdelar', spar:3, uppgift:S3[2] },
    { del:'svenska-ak8-skiljetecken', spar:3, uppgift:K3[1] }
  ],
  delar:{
    'svenska-ak8-satsdelar': {
      titel:'Satsdelar',
      forklaring:[
        'Orden i en mening har olika uppgifter. De kallas satsdelar. Börja alltid med [[predikatet|predikat]], alltså verbet. Ställ sedan frågor för att hitta resten.',
        '[[Subjektet|subjekt]]: vem eller vad + predikatet? [[Objektet|objekt]]: vem eller vad + predikatet + subjektet? [[Det indirekta objektet|indirekt objekt]] är mottagaren: till eller åt vem?',
        'Ett [[adverbial]] berättar till exempel hur, när, var eller varför. En mening kan ha flera adverbial, eller inget alls.',
        'Platsen avgör inte satsdelen. ”I går åt vi glass” börjar med ett adverbial, och subjektet ”vi” står efter predikatet.'
      ],
      exempel:{ titel:'Exempel: ”I fredags skickade Amira sin farfar ett brev.”', steg:[
        'Hitta verbet: skickade. Det är predikatet.',
        'Vem skickade? Amira. Det är subjektet.',
        'Vad skickade Amira? Ett brev. Det är objektet.',
        'Till vem? Sin farfar. Det är det indirekta objektet.',
        'När? I fredags. Det är ett adverbial.' ] },
      ord:{
        'predikat':'Verbet i meningen, det som visar vad som händer. Det kan vara flera ord: har glömt.',
        'subjekt':'Den som gör något, eller det som meningen handlar om.',
        'objekt':'Den eller det som handlingen riktas mot.',
        'indirekt objekt':'Mottagaren, den som får något.',
        'adverbial':'En del som berättar till exempel hur, när, var eller varför.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 }
    },
    'svenska-ak8-skiljetecken': {
      titel:'Komma, kolon och repliker',
      forklaring:[
        '[[Komma]] skiljer åt saker i en uppräkning, ett tilltal från resten av meningen och två satser som kan stå själva men binds ihop med ord som och, men eller för. Efter en [[bisats]] som står först kan du sätta komma när det blir tydligare. I korta meningar går det ofta bra utan.',
        '[[Kolon]] visar att något kommer: en uppräkning, en förklaring eller ett citat.',
        'En replik kan börja med [[talstreck]]: – Vi ses, sa Omar. Sätt komma före ”sa Omar”, men inte om repliken slutar med frågetecken eller utropstecken.',
        '[[Citattecken]] står runt någons exakta ord. De kan också visa att ett ord är ironiskt menat.'
      ],
      exempel:{ titel:'Exempel: Sätt ut tecknen i en replik', steg:[
        'Utan tecken: vilken tur att du kom sa Sara',
        'Vilka ord säger Sara? Vilken tur att du kom.',
        'Visa var repliken börjar med ett talstreck.',
        'Är repliken en fråga, ett utrop eller ett påstående? Här är den ett utrop.',
        'Färdigt: – Vilken tur att du kom! sa Sara.' ] },
      ord:{
        'komma':'Tecknet , som skiljer delar åt inuti en mening.',
        'kolon':'Tecknet : som visar att en uppräkning, en förklaring eller ett citat kommer.',
        'bisats':'En sats som inte kan stå ensam, till exempel: när vi kom hem.',
        'talstreck':'Strecket som visar att en replik börjar. Det kallas också replikstreck eller pratminus.',
        'citattecken':'Tecknen ” ” som står runt någons exakta ord.'
      },
      antal:8,
      spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Skriv en kort dialog mellan två personer som ska packa inför en utflykt. Skriv 5–8 rader. Tänk på skiljetecknen.',
        checklista:['Varje replik börjar på en ny rad med talstreck.','Minst en replik slutar med frågetecken eller utropstecken.','Minst en replik är ett påstående med komma före till exempel ”sa” eller ”svarade”.','Det finns en uppräkning med komma mellan sakerna.','Det går att förstå vem som talar.'],
        exempel:'– Vad ska vi ta med oss? frågade Hiba.\n– Något att äta, svarade Elias.',
        modell:{
          1:'– Vad ska vi ta med oss? frågade Hiba.\n– Vi behöver smörgåsar, frukt och vatten, svarade Elias.\n– Jag har en filt, sa Hiba.\n– Bra! sa Elias.\n– Nu går vi, sa Hiba.',
          2:'– Hiba, har du sett kartan? ropade Elias från hallen.\n– Den ligger i ryggsäcken, svarade Hiba.\n– Vad har du mer packat?\n– Tre saker: en filt, en termos och en ficklampa.\n– Ficklampa? Klockan är ju nio på morgonen!\n– Man vet aldrig hur lång en utflykt blir, sa Hiba.',
          3:'– Du har glömt det viktigaste, sa Hiba och tittade ner i ryggsäcken.\n– Smörgåsar, frukt, vatten och karta, räknade Elias upp. Vad saknas?\n– Tänk efter.\n– Tändstickor? Regnkläder?\n– Nej, sa Hiba, något mycket viktigare.\nElias suckade. Hiba höll upp en påse med kanelbullar.\n– När vi sitter där uppe på berget, sa Hiba, kommer du att tacka mig.\n– Jag tackar dig redan nu!'
        }
      }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
