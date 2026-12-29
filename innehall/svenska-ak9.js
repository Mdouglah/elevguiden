/* ==========================================================
   ELEVGUIDEN – SVENSKA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: lasa-och-skriva === */
/* === OMRÅDE: lasa-och-skriva === */
/* Alla lästexter är egna. Skolor, företag, föreningar och personer i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Respons och bearbetning (svenska-ak9-respons-bearbetning) ---------- */
const MUSIK = FIG.lastext('Liams utkast: Musik', [
  '(1) Borde skolan spela musik i korridorerna på rasten? I den här texten undersöker jag frågan.',
  '(2) Musik kan göra rasten gladare och få fler att prata med varandra. Men den som vill ha det lugnt har ingenstans att ta vägen. Min bror lyssnar mest på gamla rocklåtar.',
  '(3) Ett annat perspektiv är vem som får välja. På Ekskolan väljer en ny klass musiken varje vecka. Enligt läraren Eva Lind känner sig fler delaktiga då.',
  '(4) Ett tredje perspektiv är ljudet. Alla vet att ljudet i korridoren redan är alldeles för högt. Med musik kan det bli ännu högre.',
  '(5) Därför ska alla skolor genast börja spela musik.']);
const SPRAK = { instr:'Innehållet är klart. Nu är det dags för språket.' };

const R1 = [
  V('Vad är respons på en text?', 'Kommentarer som hjälper skribenten vidare',
    [['Ett betyg som visar hur bra texten är','Vad kan skribenten göra med ett betyg? Vad behövs för att texten ska bli bättre?'],['En sammanfattning av det som texten handlar om','Skribenten vet redan vad texten handlar om. Vad behöver skribenten höra i stället?']],
    ['Vad behöver en skribent som ska arbeta vidare med sin text?','Tänk på när du själv har fått hjälp med en text. Vad gjorde att du kom vidare?'],
    'Respons är kommentarer som hjälper skribenten att göra texten bättre. Den säger vad som fungerar och vad som kan utvecklas.'),
  V('Vilken kommentar hjälper Liam mest?', 'I stycke 2 blandas för och emot. Kan du dela upp det?',
    [['Texten är jättebra! Jag gillade att läsa den.','Det är vänligt. Men vad kan Liam göra med kommentaren?'],['Texten är rörig på många ställen, så du borde skriva om den.','Vilka ställen gäller det? Vet Liam vad som ska ändras?']],
    ['Efter vilken kommentar vet Liam precis vad som kan göras?','Leta efter en kommentar som pekar på ett ställe och ger ett förslag.'],
    'Kommentaren pekar på ett ställe, säger vad som händer där och ger ett förslag i form av en fråga. De andra är för allmänna.', { figure:MUSIK }),
  V('Vilken kommentar handlar om texten och inte om personen?', 'Rubriken visar inte vilken fråga det gäller.',
    [['Du är inte så bra på att hitta på rubriker.','Vem handlar kommentaren om? Hur kan man säga samma sak om rubriken?'],['Du brukar slarva med rubriken när du skriver.','Vem handlar kommentaren om? Hur kan man säga samma sak om rubriken?']],
    ['Hur känns det att få kommentaren?','Titta på hur varje kommentar börjar. Vem eller vad beskrivs?'],
    'Kommentaren beskriver rubriken, och den går att ändra. De andra beskriver skribenten, och det hjälper inte texten.'),
  () => numQ({ instr:'Skriv styckets nummer.', prompt:'I vilket stycke står både något som talar för musik och något som talar emot?', answer:2, figure:MUSIK,
    wrongs:[[1,'Där ställs frågan. Var kommer skälen?'],[3,'Där handlar det om vem som får välja musiken. Var finns både en fördel och en nackdel?'],[4,'Där står bara sådant som talar emot. Var finns både en fördel och en nackdel?'],[5,'Där står det vad Liam kommer fram till. Var finns både en fördel och en nackdel?']],
    hints:['Vad är en fördel med musiken, och vad är en nackdel?','Leta efter ett litet ord som visar att texten byter håll mitt i ett stycke.'],
    solution:'I stycke 2 kommer först fördelar (gladare rast) och sedan en nackdel (inget lugnt ställe). Ordet ”men” visar att texten byter håll.' }),
  V('Vilken mening i stycke 2 bör Liam ta bort?', '”Min bror lyssnar mest på gamla rocklåtar.”',
    [['”Musik kan göra rasten gladare och få fler att prata med varandra.”','Hjälper meningen till att svara på Liams fråga?'],['”Men den som vill ha det lugnt har ingenstans att ta vägen.”','Hjälper meningen till att svara på Liams fråga?']],
    ['Vilken fråga ska texten undersöka?','Pröva varje mening: säger den något om musik i skolans korridorer?'],
    'Meningen om brodern säger inget om musik på rasten. De andra två är skäl för och emot.', { figure:MUSIK }),
  V('Vad har skribenten gjort med meningen?', 'Lagt till något',
    [['Tagit bort något','Har meningen blivit kortare? Jämför slutet av meningarna.'],['Flyttat något','Står samma ord på en ny plats? Jämför slutet av meningarna.'],['Bytt ut något','Finns alla ord från den första meningen kvar? Vad är nytt?']],
    ['Vad är likadant i de två meningarna?','Stryk det som är likadant. Vad har du kvar?'],
    'Den första meningen finns kvar, men nu följer en förklaring som börjar med ”eftersom”. Skribenten har alltså lagt till något.',
    { instr:'Jämför före och efter.', figure:FIG.lastext(null, ['Före: Musik är bra på rasten.', 'Efter: Musik är bra på rasten, eftersom fler börjar prata med varandra.']) }),
  V('Vad är bäst att titta på först när man ger respons?', 'Om texten svarar på sin fråga',
    [['Om alla kommatecken sitter rätt','Är det en stor eller en liten sak i texten? Vad händer om stycket stryks sedan?'],['Om alla ord är rätt stavade','Är det en stor eller en liten sak i texten? Vad händer om stycket stryks sedan?']],
    ['Vad är viktigast för den som ska förstå texten?','Tänk på ett hus: vad bygger man innan man målar?'],
    'Man börjar med helheten: innehåll och ordning. Stavning och skiljetecken kommer sist, när texten har fått sin form.'),
  V('Du får ett förslag på din text som du inte förstår. Vad är bäst att göra?', 'Fråga vad kompisen menar med det',
    [['Säga att kompisen har fel','Kan du veta att förslaget är fel om du inte förstår det?'],['Ändra direkt som kompisen vill','Vad händer med texten om du ändrar utan att veta varför?']],
    ['Vad behöver du veta innan du kan välja?','Den som får respons lyssnar först. Vad kan man göra sedan?'],
    'Den som får respons lyssnar och frågar. När du förstår förslaget kan du själv bestämma om du vill använda det.'),
  V('Vilken mening är rätt skriven?', 'Det är viktigt att höra när det ringer in.',
    [['Det är viktigt och höra när det ringer in.','Binder ordet ihop två likadana delar? Vad står det för ord före ”höra”?'],['Det är viktigt att hörra när det ringer in.','Titta på verbet. Hur låter vokalen: lång eller kort?']],
    ['Vilket litet ord står före ett verb i grundform, som ”springa”?','Säg ”Det är viktigt … äta frukost”. Uttalet kan lura dig. Vilket ord skriver man?'],
    'Före ett verb i grundform skrivs ”att”: att höra. Ordet ”och” binder ihop två likadana delar, till exempel ”äta och dricka”.', SPRAK)
];

const R2 = [
  V('En kompis skriver bara ”Bra jobbat!” på Liams utkast. Vad saknas?', 'Vad det är som fungerar',
    [['En vänligare ton mot Liam','Är kommentaren ovänlig? Vad vet Liam efteråt som Liam inte visste förut?'],['En rad om stavfel','Är stavningen det första man tar upp? Vad vet Liam om det som är bra?']],
    ['Vad kan Liam lära sig av kommentaren?','Tänk dig att Liam frågar: ”Vad menar du?” Vad skulle kompisen kunna svara?'],
    'Beröm hjälper också, men bara om det är konkret: ”Källan i stycke 3 gör att jag tror på det.” Då vet Liam vad som är värt att behålla.'),
  V('Vilken mening i utkastet behöver stöd av en källa?', '”Alla vet att ljudet i korridoren redan är alldeles för högt.”',
    [['”Enligt läraren Eva Lind känner sig fler delaktiga då.”','Varifrån kommer den uppgiften? Finns det en mening där läsaren inte får veta det?'],['”I den här texten undersöker jag frågan.”','Är det ett påstående som någon kan säga emot?']],
    ['Var skulle en läsare kunna fråga: ”Hur vet du det?”','Leta efter ett påstående där det inte står vem som har sagt det.'],
    '”Alla vet” är inget stöd. Liam kan till exempel fråga skolsköterskan eller hänvisa till en mätning.', { figure:MUSIK }),
  V('Vilken respons passar bäst till stycke 5?', 'Du har visat för och emot. Hur leder det till ”genast”?',
    [['Stycket är kort. Kan du lägga till två helt nya perspektiv där?','Vad ska en avslutning bygga på? Var i texten hör nya perspektiv hemma?'],['Stycket är tydligt. Kan du flytta det så att det står allra först?','När kan läsaren förstå en slutsats i en utredande text?']],
    ['Vad har Liam visat i stycke 2–4?','En slutsats ska bygga på texten. Gör stycke 5 det?'],
    'Texten har visat både fördelar och nackdelar, men stycke 5 låter som en order. Frågan får Liam att se att slutsatsen inte bygger på resten.', { figure:MUSIK }),
  V('Tre kommentarer på en text ska tas i rätt ordning. Vilken ordning är bäst?', 'B – C – A',
    [['A – C – B','Vilken kommentar gäller hela texten? Ska den tas sist?'],['C – A – B','Vilken kommentar gäller hela texten? Ska den tas sist?']],
    ['Vad är störst: hela texten, en mening eller ett tecken?','Börja med det som kan förändra mest i texten.'],
    'Först innehållet (B), sedan meningarna (C) och sist skiljetecknen (A). Annars rättar man kanske sådant som ändå stryks.',
    { instr:'Välj rätt ordning.', figure:FIG.lastext(null, ['A: Det saknas ett komma i stycke 4.', 'B: Slutsatsen svarar inte på frågan i inledningen.', 'C: Tre meningar i rad i stycke 3 börjar med ”Det”.']) }),
  V('Vilket grepp har skribenten använt?', 'Flytta',
    [['Lägga till','Finns det något ord i den nya versionen som inte fanns förut?'],['Ta bort','Saknas det något i den nya versionen?'],['Byta ut','Har något ord ersatts av ett annat? Vad är det som skiljer?']],
    ['Finns samma meningar i båda versionerna?','Räkna orden före och efter. Vad har förändrats?'],
    'Meningarna är desamma, men ordningen är ny. Nu kommer orsaken före följden, och då förstår läsaren vad ”då” syftar på.',
    { instr:'Jämför före och efter.', figure:FIG.lastext(null, ['Före: Då hörs det inte när det ringer in. Musiken är ibland väldigt hög.', 'Efter: Musiken är ibland väldigt hög. Då hörs det inte när det ringer in.']) }),
  V('Liam får frågan: ”Hur vet du att ljudet är högt?” Vilken bearbetning svarar på den?', 'Enligt skolsköterskan Per Ek är ljudet högt på rasterna.',
    [['Alla vet ju att ljudet är högt på rasterna.','Får läsaren veta varifrån uppgiften kommer?'],['Ljudet på rasterna är verkligen alldeles, alldeles för högt.','Blir ett påstående säkrare av starkare ord?']],
    ['Vad vill den som frågar veta?','Leta efter en version där läsaren får veta vem som säger det.'],
    'Nu får läsaren veta vem uppgiften kommer från. Att skriva ”alla” eller ta i mer ger inget stöd.', { instr:'Välj den bästa bearbetningen.' }),
  V('”Flytta stycke 3!” låter som en order. Hur kan det bli ett förslag i stället?', 'Kan stycke 3 komma före 2? Då ser läsaren vem som väljer.',
    [['Du måste flytta stycke 3 innan du lämnar in.','Vem bestämmer om man skriver så? Hur låter det när skribenten får välja?'],['Stycke 3 står på fel plats, och det borde du ha sett på egen hand.','Handlar slutet om texten eller om personen? Hur låter ett förslag?']],
    ['Vem bestämmer över texten?','Leta efter en formulering som både öppnar för ett val och förklarar varför.'],
    'Frågan låter skribenten bestämma, och förklaringen visar vad som kan bli bättre.'),
  V('Vilken mening är rätt skriven?', 'De som satt där fick rösta, och klassen frågade dem om låtarna.',
    [['Dem som satt där fick rösta, och klassen frågade dem om låtarna.','Titta på början. Heter det ”vi som satt där” eller ”oss som satt där”?'],['De som satt där fick rösta, och klassen frågade de om låtarna.','Titta på slutet. Heter det ”klassen frågade vi” eller ”klassen frågade oss”?'],['Dem som satt där fick rösta, och klassen frågade de om låtarna.','Pröva med ”vi” och ”oss” på båda ställena. Vad passar var?']],
    ['Vad händer om du byter ut orden mot ”vi” eller ”oss”?','Passar ”vi” skriver man de. Passar ”oss” skriver man dem. Pröva på båda ställena.'],
    '”Vi som satt där” ger de. ”Klassen frågade oss” ger dem.', SPRAK),
  V('Ali vill att Liam stryker stycke 3. Hiba tycker att det är textens bästa stycke. Vad bör Liam göra?', 'Fråga båda varför och sedan välja själv',
    [['Stryka stycket, för Ali sa sitt först','Spelar det någon roll vem som var först? Vad behöver Liam veta?'],['Låta en tredje person bestämma över stycket','Vem har skrivit texten? Vem bestämmer över den?']],
    ['Vem bestämmer över en text?','Två läsare kan tycka olika. Hur kan Liam ta reda på vad som ligger bakom?'],
    'Skribenten bestämmer själv vad som ändras. Skälen är viktigare än vem som sa vad.')
];

const R3 = [
  V('Varför väntar man ofta med stavningen till sist?', 'Meningar som rättas tidigt kan ändå strykas senare.',
    [['Stavfel gör ingen skillnad för läsaren.','Hur påverkas du själv av många stavfel? Vad kan hända med en mening under arbetet?'],['Respons ska bara handla om innehållet, inte språket.','Får respons ta upp språket? Vad kan hända med en mening under arbetet?']],
    ['Vad händer med texten när man lägger till, tar bort och flyttar?','Tänk dig att du rättar varje komma i ett stycke. Vad kan hända i nästa steg?'],
    'Stavningen är viktig, men texten ändras mycket under arbetet. Det är onödigt att finputsa något som sedan tas bort.'),
  V('Vilken ny slutsats bygger bäst på Liams text?', 'Musik kan passa ibland, om den är låg och klasserna turas om att välja.',
    [['Musik är det bästa som finns, och därför borde varje skola börja på måndag.','Vad har texten visat om ljudet och om dem som vill ha det lugnt?'],['Det finns alltså mycket att säga om musik, och nu är den här texten slut.','Får läsaren veta vad Liam har kommit fram till?']],
    ['Vilka tre saker har Liam tagit upp i stycke 2–4?','En bra slutsats väger ihop perspektiven. Vilket förslag gör det?'],
    'Slutsatsen tar hänsyn till fördelarna, ljudet och frågan om vem som väljer. De andra bygger inte på det texten har visat.', { figure:MUSIK }),
  V('En kompis skriver: ”Stycke 3 är bra, för där har du en källa. Kan du skriva lite mer?” Vad i responsen kan bli bättre?', 'Förslaget säger inte vad Liam ska skriva mer om.',
    [['Berömmet säger inte vad det är som fungerar.','Läs den första meningen igen. Vad är det som gör stycket bra?'],['Kommentaren pekar inte ut något ställe i texten.','Läs början igen. Vilken del av texten gäller det?']],
    ['Bra respons är konkret. Vilken del av kommentaren är inte det?','Tänk dig att du är Liam. Vilken fråga har du kvar?'],
    'Kommentaren pekar på stycke 3 och säger varför det är bra. Men ”lite mer” är oklart. Bättre: ”Kan du berätta hur klasserna väljer?”'),
  V('Liam ändrar sig och vill skriva en argumenterande text för musik i korridoren. Vilken ändring är viktigast?', 'Tesen måste stå tydligt i inledningen.',
    [['Stycke 4 måste bort, det talar emot.','Vad kan man göra med ett motargument i en argumenterande text?'],['Källan i stycke 3 måste strykas, för den stör.','Vad gör en källa med ett argument?']],
    ['Vad vill en argumenterande text, jämfört med en utredande?','Jämför med stycke 1. Vad får läsaren veta där, och vad behöver läsaren veta nu?'],
    'En utredande text börjar med en fråga, en argumenterande med en åsikt. Det som talar emot kan stå kvar som ett motargument att bemöta.', { figure:MUSIK }),
  V('Liam har bearbetat stycke 2. Vilka två grepp har Liam använt?', 'Ta bort och lägga till',
    [['Flytta och byta ut','Står meningarna i en ny ordning? Jämför en mening i taget.'],['Flytta och ta bort','Något har försvunnit. Men har något bytt plats?'],['Byta ut och ta bort','Något har försvunnit. Men har något ord ersatts av ett annat?']],
    ['Vilka ord finns bara i den ena versionen?','Jämför först meningen om glädje, sedan resten. Vad är nytt, och vad saknas?'],
    'Exemplet ”till exempel efter ett långt prov” är tillagt, och meningen om brodern är borttagen. Resten står på samma plats.',
    { instr:'Jämför före och efter.', figure:FIG.lastext(null, ['Före: Musik kan göra rasten gladare. Men den som vill ha det lugnt har ingenstans att ta vägen. Min bror lyssnar mest på gamla rocklåtar.', 'Efter: Musik kan göra rasten gladare, till exempel efter ett långt prov. Men den som vill ha det lugnt har ingenstans att ta vägen.']) }),
  V('Liams text ska läsas av elever i åk 4. Vilken respons hjälper mest?', 'Vet en fyra vad ”delaktig” betyder? Kan du förklara det?',
    [['Fyror läser inte så bra. Kan du göra hela texten mycket kortare?','Stämmer det om alla fyror? Pekar kommentaren på något ställe?'],['Ordet ”delaktig” låter proffsigt. Kan du ta med fler sådana ord?','Vem ska läsa texten? Vad händer med läsaren om det blir fler sådana ord?']],
    ['Vad behöver mottagaren för att förstå texten?','Leta efter en kommentar som pekar på ett ställe och tänker på läsaren.'],
    'Responsen pekar på ett ord som mottagaren kanske inte kan och föreslår en lösning.'),
  V('En kompis som älskar musik vill att Liam stryker stycke 4. Varför är det klokt att behålla det?', 'Stycket visar en sida som frågan behöver.',
    [['Man ska inte ändra något efter respons.','Vad är då meningen med respons? Vad bidrar stycket med?'],['Stycket är kort och stör därför ingen.','Avgör längden om ett stycke behövs? Vad bidrar stycket med?']],
    ['Vad händer med en utredande text om bara den ena sidan är kvar?','Fundera på vad stycke 4 handlar om. Varför vill kompisen slippa det?'],
    'En utredande text ska visa flera sidor. Liam lyssnar på förslaget men kan säga nej och förklara varför.', { figure:MUSIK }),
  V('Liam skriver: ”En engelsk lärare hjälper klassen att välja låtar.” Liam menar en lärare som undervisar i engelska. Varför behöver meningen ändras?', 'Den säger att läraren kommer från England.',
    [['Den säger att läraren bara väljer engelska låtar.','Vilket ord hör ”engelsk” ihop med i meningen?'],['Den säger att klassen har mer än en lärare.','Vad betyder ”en” här? Titta på de två orden efter.']],
    ['Vad händer med betydelsen när ett sammansatt ord skrivs isär?','Jämför ”en engelsk lärare” med ”en engelsk bil”. Vad berättar ordet ”engelsk”?'],
    'Isärskrivet beskriver ”engelsk” var läraren kommer ifrån. Den som undervisar i engelska är en engelsklärare, i ett ord.', SPRAK),
  V('Uppgiften är: ”Motivera varför du ändrade stycke 2.” Vilket svar motiverar?', 'Jag delade stycket, eftersom för och emot blandades.',
    [['Jag delade stycket i två delar och strök meningen om min bror.','Det berättar vad du gjorde. Får läsaren veta varför?'],['Jag tycker att stycket har blivit bättre nu.','Det är en åsikt. Får läsaren veta vad den bygger på?']],
    ['Vilken fråga svarar man på när man motiverar?','Leta efter svaret som ger ett skäl.'],
    'Att motivera är att ge skäl. Ordet ”eftersom” visar att skälet kommer.')
];

/* ---------- Del 2: Läsa kritiskt (svenska-ak9-lasa-kritiskt) ---------- */
const APP = FIG.lastext('Äntligen slipper eleverna tunga böcker!', [
  'Reklamblad till skolor från företaget Bladvänd',
  'Nu är det slut på släpandet. Med vår läsapp får varje elev en hel bokhylla i fickan.',
  'Pappersboken har gjort sitt. Den är tung, sliten och ständigt utlånad. Vår app är modern, snabb och alltid redo.',
  '– Våra elever älskar appen, säger Rut Falk, rektor på Norra skolan, som var först med att köpa den.',
  'Appen har över 2 000 böcker och fungerar på surfplattor. Beställ före den 1 maj, så får skolan halva priset det första året!',
  'Med liten stil längst ner: Appen kräver internet. Från år två gäller fullt pris.']);
const BOK = FIG.lastext('Rädda pappersboken!', [
  'Insändare från föreningen Bokens vänner',
  'Nu vill skolan byta ut riktiga böcker mot kalla skärmar. Men en pappersbok behöver inget lösenord. Den får aldrig slut på batteri, och den går att låna ut till en kompis. Att läsa på skärm är som att stirra in i en lampa. Ingen som har öppnat en ny bok vill byta. Säg nej till läsappen!']);
const TVA = FIG.lastext('Två texter i korthet', [
  'Företaget Bladvänd, reklamblad: Pappersboken är tung och sliten. Vår läsapp är modern och snabb. Beställ i dag!',
  'Föreningen Bokens vänner, insändare: Skolan vill byta riktiga böcker mot kalla skärmar. Säg nej till läsappen!']);

const K1 = [
  V('Vem är avsändare till texten?', 'Företaget Bladvänd',
    [['Rektorn Rut Falk','Rektorn säger något i texten. Men vem är det som har gjort reklambladet?'],['Eleverna på Norra skolan','Eleverna nämns i texten. Men vem är det som har gjort reklambladet?']],
    ['Vem har något att vinna på att texten sprids?','Avsändaren är den som står bakom texten, inte den som citeras.'],
    'Det är företaget Bladvänd som har gjort reklambladet och som säljer appen. Rektorn citeras bara.', { figure:APP }),
  V('Vad är textens budskap?', 'Skolor borde köpa läsappen.',
    [['Elever borde läsa mer.','Vad uppmanar texten läsaren att göra före den 1 maj?'],['Bibliotek borde köpa nya böcker.','Vad tycker texten om pappersböcker? Vad vill den i stället?']],
    ['Vad vill texten att läsaren ska tycka eller göra?','Titta på vad läsaren uppmanas att göra mot slutet.'],
    'Allt i texten leder fram till uppmaningen att beställa appen. Det är budskapet.', { figure:APP }),
  V('Vilket ord är värdeladdat?', 'underbar',
    [['bokhylla','Visar ordet om något är bra eller dåligt, eller nämner det bara en sak?'],['torsdag','Visar ordet om något är bra eller dåligt, eller nämner det bara en dag?'],['läsa','Visar ordet om något är bra eller dåligt, eller nämner det bara vad någon gör?']],
    ['Vilket ord visar vad någon tycker?','Ett neutralt ord nämner bara saken. Vilket ord gör mer än så?'],
    '”Underbar” visar att någon tycker om något. De andra orden är neutrala.'),
  V('Vilken mening är neutral?', 'Boken har 200 sidor och ges ut i maj.',
    [['Boken är alldeles för tjock för en elev.','Vilka ord visar vad skribenten tycker?'],['Boken är en skatt som alla måste läsa.','Vilka ord visar vad skribenten tycker?']],
    ['Vilken mening går att kontrollera utan att tycka något?','Leta efter ord som låter positiva eller negativa. Vilken mening saknar sådana?'],
    'Antalet sidor och månaden går att kontrollera. ”Alldeles för tjock” och ”skatt” visar vad skribenten tycker.'),
  V('Vem blir citerad i texten?', 'En rektor',
    [['En elev','Det står vad eleverna tycker. Men vem är det som säger det?'],['En lärare','Finns det någon lärare i texten? Leta efter ett namn.']],
    ['Hur ser man att någon säger något i en text?','Leta efter ett talstreck och ett namn.'],
    'Rektorn Rut Falk säger att eleverna älskar appen. Inga elever får svara själva.', { figure:APP }),
  V('Vems röst hörs inte i reklambladet?', 'Elever som hellre läser på papper',
    [['Företaget som har gjort läsappen','Vem har skrivit texten? Hörs de?'],['Skolan som var först med appen','Vem är det som säger att eleverna älskar appen?']],
    ['Vilka får säga något i texten?','Tänk på vilka som skulle kunna ha en annan åsikt om appen.'],
    'Företaget och en rektor hörs. De som gillar pappersböcker finns inte med, och det märker man bara om man frågar sig vem som saknas.', { figure:APP }),
  V('Vad är sakprosa?', 'Texter om verkligheten, till exempel artiklar',
    [['Texter med påhittade personer, till exempel noveller','Det kallas skönlitteratur. Vad handlar en broschyr eller en insändare om?'],['Texter med rim, till exempel visor','Det kallas lyrik. Vad handlar en broschyr eller en insändare om?']],
    ['Vad har en nyhetsartikel, en broschyr och en insändare gemensamt?','Ordet sak är en ledtråd. Vad handlar texterna om?'],
    'Sakprosa är texter om verkligheten: artiklar, broschyrer, insändare och läroböcker. De kan ändå vara ensidiga.'),
  V('Två meningar: ”Fritidsgården stänger tidigare på torsdagar.” ”Fritidsgården får längre öppet på fredagar.” Kan båda vara sanna?', 'Ja, de berättar om var sin del av ändringen.',
    [['Nej, för den ena är positiv och den andra negativ.','Kan samma ändring ha både en bra och en mindre bra del?'],['Nej, för man kan inte ändra två tider.','Gäller meningarna samma dag?']],
    ['Vilken dag handlar varje mening om?','Säger meningarna emot varandra, eller tar de upp olika saker?'],
    'Meningarna gäller olika dagar. Den som väljer bara en av dem ger läsaren halva bilden, fast det som står är sant.'),
  V('Vilket ord ger en negativ bild av huset? ”I backen står ett ___ hus.”', 'förfallet',
    [['gulmålat','Säger ordet om huset är bra eller dåligt, eller hur det ser ut?'],['välskött','Är det bra eller dåligt om någon har skött huset väl?'],['ombyggt','Säger ordet om huset är bra eller dåligt, eller vad som har hänt med det?']],
    ['Vilket hus skulle du helst inte vilja bo i?','Pröva orden ett i taget. Vad känner du för huset?'],
    '”Förfallet” betyder att huset har fått förstöras. Ordet får läsaren att tycka sämre om huset.', { instr:'Välj det ord som passar i luckan.' })
];

const K2 = [
  V('Vad gör ordet ”Äntligen” i rubriken?', 'Det visar att skribenten tycker att bytet är bra.',
    [['Det visar att eleverna själva har bett om en app.','Står det i texten vad eleverna har bett om? Vem har skrivit rubriken?'],['Det visar att det har tagit lång tid att göra appen.','Står det något om hur appen gjordes? Vilken känsla ger ordet?']],
    ['När säger man ”äntligen”?','Läs rubriken utan ordet. Vad försvinner?'],
    '”Äntligen” säger man om något man har längtat efter. Ordet får läsaren att ta för givet att bytet är bra.', { figure:APP }),
  V('”Pappersboken har gjort sitt.” Vilken version är neutral?', 'Appen kan användas i stället för pappersboken.',
    [['Den gamla pappersboken är äntligen historia.','Vilka ord visar vad skribenten tycker?'],['Den trogna pappersboken får nu en välförtjänt vila.','Vilka ord visar vad skribenten tycker?']],
    ['Vad är själva saken, utan känsla?','Stryk ord som låter positiva eller negativa. Vilken version klarar sig utan?'],
    'Den neutrala versionen berättar vad som är möjligt utan att säga om det är bra eller dåligt.', { instr:'Välj den neutrala versionen.' }),
  V('Rektorn säger att eleverna ”älskar appen”. Vad behöver du veta för att kunna bedöma det?', 'Hur många elever som har fått svara',
    [['Hur länge rektorn har arbetat på skolan','Säger det något om vad eleverna tycker?'],['Hur många böcker som finns i appen','Säger det något om vad eleverna tycker?']],
    ['Hur kan rektorn veta vad eleverna tycker?','Ett påstående om en grupp behöver stöd. Vad skulle ge stöd här?'],
    'Kanske har rektorn frågat alla, kanske bara två. Utan den uppgiften vet läsaren inte hur mycket påståendet är värt.', { figure:APP }),
  V('Varför kan det som står med liten stil ha hamnat allra sist?', 'Företaget vill inte att det ska märkas så mycket.',
    [['Företaget tycker att det är viktigast.','Hur visar man att något är viktigt? Hur stor är stilen?'],['Företaget har redan förklarat samma sak i rubriken.','Vad säger rubriken? Står det något om internet eller pris där?']],
    ['Är uppgifterna längst ner bra eller mindre bra för den som ska köpa?','Tänk på vad du själv läser först i ett reklamblad. Vad hoppar du över?'],
    'Att appen kräver internet och blir dyrare är nackdelar. De finns med, men på en plats där många slutar läsa.', { figure:APP }),
  V('Ljuger reklambladet?', 'Det kan stämma men visar bara en sida.',
    [['Ja, för det tar inte med allt om appen.','Är det samma sak att ljuga och att välja ut?'],['Nej, det är allsidigt, för en rektor uttalar sig.','Vilka får inte säga något? Räcker en röst för att visa alla sidor?']],
    ['Vad är skillnaden mellan att säga något falskt och att låta bli att säga något?','Fundera på vad texten säger om pappersboken. Vad låter den bli att säga?'],
    'En text kan ha rätt i sak och ändå vara ensidig, genom vad den väljer ut, vilka ord den använder och vem som får uttala sig.', { figure:APP }),
  V('Läs texten som en skolbibliotekarie. Vad skulle bibliotekarien kunna säga att texten utelämnar?', 'Att en pappersbok kan ha fördelar',
    [['Att böcker ofta är utlånade','Står det redan något om det i texten?'],['Att appen har många böcker','Står det redan något om det i texten?']],
    ['Vad säger texten redan, och vad säger den inte?','Utelämnat är det som inte finns med. Kontrollera varje svar mot texten.'],
    'Texten säger bara negativa saker om pappersboken. Att böcker är utlånade och att appen har över 2 000 böcker står redan i texten.', { figure:APP }),
  V('Vad räknas som bra i reklambladet?', 'Det som är nytt och går fort',
    [['Det som är gammalt och tåligt','Vilka ord får det gamla i texten?'],['Det som är lugnt och tyst','Vilka ord får appen i texten?']],
    ['Vilka ord använder texten om appen?','Samla de positiva orden. Vad har de gemensamt?'],
    'Appen kallas ”modern” och ”snabb”, medan boken är ”tung” och ”sliten”. Orden visar textens värderingar.', { figure:APP }),
  V('Tre tidningar skriver om samma sak. Vilken rubrik är mest neutral?', 'Skolan byter leverantör av mat i augusti',
    [['Skolan chansar med ny leverantör av mat','Vad betyder ”chansar”? Hur låter det?'],['Skolans mat får ett rejält lyft i höst','Vad betyder ”lyft” här? Hur låter det?']],
    ['Vilken rubrik visar inte vad skribenten tycker?','Leta efter det ord i varje rubrik som ger en känsla.'],
    '”Chansar” är negativt och ”lyft” är positivt. ”Byter” säger bara vad som händer.'),
  V('Vilken mening i insändaren är en överdrift?', '”Ingen som har öppnat en ny bok vill byta.”',
    [['”Men en pappersbok behöver inget lösenord.”','Stämmer det? Leta efter ett ord som gäller precis alla människor.'],['”Den får aldrig slut på batteri …”','Har en pappersbok något batteri? Leta efter ett påstående om vad människor vill.']],
    ['Vilken mening går att motbevisa med ett enda exempel?','Leta efter ord som inte lämnar plats för undantag. Stämmer påståendet ändå?'],
    'Det räcker med en enda person som har öppnat en ny bok och ändå vill byta. De två andra citaten stämmer om pappersböcker.', { figure:BOK })
];

const K3 = [
  V('Vad har de två texterna gemensamt?', 'De visar bara det som stöder det egna budskapet.',
    [['De vill att skolan ska sluta att använda appen.','Gäller det båda? Vad vill företaget?'],['De låter den andra sidan svara på kritiken.','Får någon med en annan åsikt säga något i texterna?']],
    ['Texterna har olika budskap. Men hur arbetar de?','Titta på vilka ord det egna alternativet får och vilka ord det andra får.'],
    'Texterna vill olika saker men gör likadant: det egna får positiva ord, det andra får negativa, och motsidan får inte svara.', { figure:TVA }),
  V('Vilken inledning passar i en allsidig text om läsappar?', 'Flera skolor provar läsappar. Vad vinner eleverna, och vad förlorar de?',
    [['Flera skolor provar läsappar. Äntligen får eleverna något som är modernt!','Vilket ord visar att skribenten redan har bestämt sig?'],['Flera skolor provar läsappar. Hur kunde det få gå så långt i vårt land?','Är frågan öppen, eller visar den vad skribenten tycker?']],
    ['Vad betyder det att en text är allsidig?','Två av inledningarna pekar åt ett håll. Vilken är öppen?'],
    'Inledningen frågar efter både fördelar och nackdelar. De andra visar från början vad läsaren ska tycka.'),
  V('”Köp vår app, för den är modern!” Vilken tanke tar texten för given?', 'Att det nya är bättre än det gamla',
    [['Att det är dyrt att köpa nya appar','Nämns priset? Varför räknas ”modern” som ett skäl?'],['Att alla redan har köpt den nya appen','Varför behöver man då sälja den? Varför räknas ”modern” som ett skäl?']],
    ['Varför skulle ”modern” vara ett skäl att köpa något?','Meningen fungerar bara om läsaren håller med om något som inte står där. Vad?'],
    'Texten säger inte rakt ut att nytt är bättre, men utan den tanken blir ”modern” inget skäl. Det är en värdering mellan raderna.'),
  V('”Det har beslutats att biblioteket ska stänga på fredagar.” Vad utelämnas i meningen?', 'Vem det är som har bestämt',
    [['Vad det är som ska hända','Vad står det att biblioteket ska göra?'],['Vilken dag det är som gäller','Vilken dag nämns i meningen?']],
    ['Vilka frågor får du svar på: vem, vad, när?','Försök att skriva om meningen så att någon gör något. Vad behöver du veta?'],
    'Formen ”har beslutats” döljer vem som har fattat beslutet. Då vet läsaren inte vem man ska vända sig till.'),
  V('Hur ställer reklambladet boken och appen mot varandra?', 'Boken får negativa ord, och appen får positiva.',
    [['Boken beskrivs med siffror, och appen med känslor.','Vilken av dem får en siffra i texten? Jämför orden om dem.'],['Boken försvaras av rektorn, och appen av företaget.','Vad säger rektorn? Jämför orden om boken och appen.']],
    ['Vilka tre ord får boken, och vilka får appen?','Vilken känsla ger orden om boken? Vilken känsla ger orden om appen?'],
    '”Tung, sliten och ständigt utlånad” står mot ”modern, snabb och alltid redo”. Kontrasten gör att valet verkar självklart.', { figure:APP }),
  V('Varför har företaget troligen valt att citera just Rut Falk?', 'Den som själv har köpt appen talar gärna väl om den.',
    [['Den som är rektor måste alltid vara neutral.','Är ordet ”älskar” neutralt? Vad har rektorn gjort som andra inte har gjort?'],['Den som var först har hunnit prova alla andra läsappar.','Står det något om andra appar? Vad har rektorn gjort?']],
    ['Vad vet vi om rektorn?','Ett citat är alltid valt av någon. Vad vinner företaget på just det här?'],
    'Rektorn har valt appen till sin skola och har skäl att vara positiv. Texten säger inte om andra skolor är lika nöjda.', { figure:APP }),
  V('I en broschyr står det ”Åtta av tio är nöjda!” Längst ner står det att tio anställda på företaget har svarat. Vad är problemet?', 'De som svarade är få och hör till företaget.',
    [['Åtta av tio är för lite för att kallas många.','Hur stor del är åtta av tio? Vilka är det som har svarat?'],['Siffror är inte tillåtna i en reklambroschyr.','Finns det en sådan regel? Vilka är det som har svarat?']],
    ['Vilka tror läsaren att siffran handlar om?','Fundera på två saker: hur många som har svarat, och vilka de är.'],
    'Siffran kan stämma men säger inget om vanliga kunder. En kritisk läsare frågar vem som har svarat och hur många de är.'),
  V('Tre elever har läst reklambladet. Vem läser kritiskt?', 'Sara: Appen kan vara bra, men vad tycker lärarna?',
    [['Omar: Det är reklam, så ingenting i texten kan stämma.','Måste en text vara falsk för att den är reklam?'],['Elias: Rektorn är nöjd. Appen passar alla.','Räcker en rektor för att veta hur det är på alla skolor?']],
    ['Är det kritiskt att säga nej till allt?','Leta efter den som varken tror på allt eller avfärdar allt.'],
    'Att läsa kritiskt är att ställa frågor till texten, inte att avfärda den. Sara frågar efter en röst som saknas.'),
  V('Uppgiften är: ”Resonera om läsappar i skolan.” Vilket svar resonerar?', 'Appen är alltid med, men den kräver internet. Därför passar den bäst som ett komplement.',
    [['Läsappar finns i många skolor. De fungerar på surfplattor och har ofta väldigt många böcker.','Det är fakta. Vägs olika sidor mot varandra?'],['Läsappar är det bästa som har hänt skolan. Jag tycker att alla elever borde få en direkt.','Det är en åsikt. Vägs olika sidor mot varandra?']],
    ['Vad gör man när man resonerar?','Leta efter svaret som tar upp mer än en sida och sedan drar en slutsats.'],
    'Att resonera är att väga olika sidor mot varandra och dra en slutsats. Orden ”men” och ”därför” visar stegen.')
];

omrade({ arskurs:'9', amne:'svenska', omrade:'lasa-och-skriva', namn:'Läsa och skriva',
  vadKanDu:[
    { del:'svenska-ak9-respons-bearbetning', spar:1, uppgift:R1[2] },
    { del:'svenska-ak9-lasa-kritiskt', spar:1, uppgift:K1[2] },
    { del:'svenska-ak9-respons-bearbetning', spar:1, uppgift:R1[6] },
    { del:'svenska-ak9-lasa-kritiskt', spar:2, uppgift:K2[1] },
    { del:'svenska-ak9-respons-bearbetning', spar:2, uppgift:R2[0] },
    { del:'svenska-ak9-lasa-kritiskt', spar:2, uppgift:K2[7] },
    { del:'svenska-ak9-respons-bearbetning', spar:3, uppgift:R3[2] },
    { del:'svenska-ak9-lasa-kritiskt', spar:3, uppgift:K3[2] }
  ],
  delar:{
'svenska-ak9-respons-bearbetning': {
  titel:'Respons och bearbetning',
  forklaring:[
    '[[Respons]] som hjälper är vänlig och konkret. Den pekar på ett ställe i texten, säger vad som fungerar, ställer en fråga och ger ett förslag. Den handlar om texten, inte om personen.',
    'Börja med helheten: innehåll och ordning. Stavning och skiljetecken tar du sist.',
    'När du får respons på ditt [[utkast]] lyssnar du och frågar om något är oklart. Sedan bestämmer du själv vad du vill ändra, för det är du som är [[skribent]].',
    'Att [[bearbeta]] är mer än att rätta. Du kan lägga till, ta bort, flytta eller byta ut.'
  ],
  exempel:{ titel:'Exempel: Respons som hjälper', steg:[
    'Utkastet: ”Skolan borde ha fler klockor. Det är bra.”',
    'Det här fungerar: Åsikten är tydlig redan i den första meningen.',
    'En fråga: Vem är det bra för, och varför?',
    'Ett förslag: Du kan lägga till ett exempel på när klockorna behövs.',
    'Bearbetning: ”Skolan borde ha fler klockor. Ute på skolgården finns det ingen, och därför kommer många in för sent.”'] },
  ord:{
    'respons':'Kommentarer som hjälper skribenten att göra texten bättre.',
    'utkast':'En första version av en text som inte är färdig.',
    'skribent':'Den som skriver texten.',
    'bearbeta':'Att ändra i texten: lägga till, ta bort, flytta eller byta ut.'
  },
  antal:8,
  spar:{ 1:R1, 2:R2, 3:R3 },
  skriv:{
    uppgift:'Läs Alis utkast och skriv respons till Ali på 4–7 meningar. Börja med något som fungerar, ställ en fråga och ge minst ett förslag.\n\nBänkar\n”Skolan borde ha fler bänkar ute. I dag finns det två bänkar på hela skolgården. Min kusin har en blå bänk hemma. Med fler bänkar kan fler sitta och prata på rasten. Därför måste alla skolor köpa bänkar nu.”',
    checklista:['Börjar du med något som fungerar och säger varför?','Pekar du på minst ett bestämt ställe i texten?','Har du med minst en fråga och ett förslag?','Handlar responsen om texten och inte om Ali som person?','Tar du upp innehållet före språket?'],
    exempel:'Det fungerar bra att du berättar att det bara finns två bänkar, för då …',
    modell:{
      1:'Det fungerar bra att du skriver att det bara finns två bänkar, för då förstår jag problemet. Meningen om din kusin handlar inte om skolan. Vad vill du säga med den? Mitt förslag är att du tar bort den.',
      2:'Din text har en tydlig åsikt redan i den första meningen, så jag vet direkt vad du vill. Uppgiften om de två bänkarna är ett bra stöd, för den visar att det behövs fler. Men hur hänger din kusins bänk ihop med skolgården? Du kan byta ut den meningen mot ett exempel från en rast. I slutet skriver du om alla skolor. Kanske blir slutet starkare om det handlar om just vår skola.',
      3:'Det bästa i texten är uppgiften om de två bänkarna, för den går att kontrollera och visar varför frågan är viktig. Argumentet att fler kan sitta och prata är också bra, men det är kort. Vad händer om du lägger till ett exempel från en rast? Kusinens bänk hör inte till frågan och kan tas bort. I slutet står det ”alla skolor”, men texten har bara visat hur det är hos oss. Du kan byta ut det mot ”vår skola”, så håller slutsatsen. Sist kan du se över rubriken, för den får gärna visa vad du tycker.'
    }
  }
},
'svenska-ak9-lasa-kritiskt': {
  titel:'Läsa kritiskt',
  forklaring:[
    'Att läsa [[sakprosa]] kritiskt är att ställa fyra frågor: Vem är [[avsändare]]? Vilket är [[budskapet|budskap]]? Vilka ord visar vad som räknas som bra eller dåligt? Vems röst hörs inte?',
    '[[Värdeladdade ord|värdeladdat ord]] styr vad läsaren känner. Jämför ”en sliten park” med ”en park från 1970-talet”. Det andra uttrycket är [[neutralt|neutral]].',
    'En text kan ha rätt i sak och ändå visa bara en sida. Titta därför på vad som är [[utelämnat]], vem som får uttala sig och vad som står allra sist.',
    'Att läsa kritiskt är inte att avfärda texten, utan att se vad den gör.'
  ],
  exempel:{ titel:'Exempel: Fyra frågor till en annons', steg:[
    'Annonsen: ”Slipp trånga bussar – köp en snabb elcykel hos Cykelboden!”',
    'Avsändare: Cykelboden, en butik som säljer elcyklar.',
    'Budskap: Du borde köpa en elcykel i stället för att åka buss.',
    'Värdeladdade ord: ”slipp” och ”trånga” om bussen, ”snabb” om cykeln.',
    'Utelämnat: vad elcykeln kostar, och vad de som trivs på bussen tycker.'] },
  ord:{
    'sakprosa':'Texter om verkligheten, till exempel artiklar, broschyrer och insändare.',
    'avsändare':'Den som står bakom texten.',
    'budskap':'Det texten vill att du ska tycka eller förstå.',
    'värdeladdat ord':'Ett ord som visar om något är bra eller dåligt.',
    'neutral':'Varken positiv eller negativ.',
    'utelämnat':'Det som inte är med i texten.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{
    uppgift:'Läs texten kritiskt och skriv 5–8 meningar om avsändare, budskap, värdeladdade ord och vem som saknas.\n\nUr ett blad från företaget Studsa i Ekby:\n”Äntligen händer det något på den tråkiga, tomma ytan bakom stationen! I sommar öppnar vi en modern hall med studsmattor för hela familjen.\n– Det blir ett lyft för Ekby, säger vår chef Kim Berg.\nBoka redan i dag!”',
    checklista:['Skriver du vem som är avsändare och vad budskapet är?','Har du med minst två värdeladdade ord och förklarar vad de gör?','Nämner du någon som inte får säga något?','Förklarar du vad den personen skulle kunna tillföra?','Är din egen text saklig?'],
    exempel:'Avsändaren är företaget Studsa, som vill att … Det märks på ord som …',
    modell:{
      1:'Avsändaren är företaget Studsa. Budskapet är att hallen är bra för alla i Ekby och att man ska boka. Ordet ”tråkiga” får platsen att låta dålig. Ordet ”modern” får hallen att låta bra. De som bor nära stationen får inte säga något. De skulle kunna berätta om de använder platsen i dag.',
      2:'Avsändaren är företaget Studsa, som tjänar på att många bokar. Budskapet är att hallen är något som Ekby har väntat på. Det märks på ordet ”äntligen”, som får läsaren att känna att bytet är bra. Platsen kallas ”tråkiga, tomma ytan”, medan hallen är ”modern”. Den kontrasten gör att det gamla verkar värdelöst. Den enda som uttalar sig är företagets egen chef. Grannarna saknas, och de skulle kunna berätta vad platsen används till i dag.',
      3:'Bakom texten står företaget Studsa, och syftet är att få människor att boka. Budskapet är större än så: hallen är bra för hela Ekby. Texten bygger det med en kontrast mellan ”tråkiga, tomma” och ”modern”. Under orden finns en värdering som inte sägs rakt ut, nämligen att en plats måste fyllas med något för att vara värd något. Den enda rösten är chefen Kim Berg, som själv tjänar på hallen. En granne skulle kunna berätta om ytan verkligen är tom, och en förälder skulle kunna fråga vad det kostar, för priset nämns inte. Texten behöver inte vara falsk, men den visar bara en sida.'
    }
  }
}
  }
});

})();
/* === SLUT: lasa-och-skriva === */

/* === OMRÅDE: tala-lyssna-och-samtala === */
/* === OMRÅDE: tala-lyssna-och-samtala (svenska åk 9) === */
/* Fakta om Aristoteles, Cicero och retorikens fem steg är kontrollerade i Stanford Encyclopedia of Philosophy
   och Store norske leksikon, december 2026. Alla tal och personer är skrivna för övningarna. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Retorikens grepp (svenska-ak9-retorik) ---------- */
const MUSIK = FIG.lastext('Hibas tal: Öppna musikrummet på rasten', [
  'Minns ni känslan när en hel sal sjunger samma refräng? Tänk om den kunde finnas här, en vanlig tisdag.',
  'Jag heter Hiba och har skött skolans utlåning av instrument i två år. Jag vet vad som går sönder, och jag vet vad som håller.',
  'Musikrummet är tomt på 14 av veckans 20 raster. Samtidigt svarade 63 av 90 elever i vår enkät att de vill spela på rasten.',
  'Någon undrar kanske vem som ska ha ansvaret. Det är en bra fråga. Vi föreslår att en vuxen låser upp och att två elever sköter utlåningen.',
  'Öppna dörren. Öppna rummet. Öppna för musiken!'
]);
const ANTIKEN = FIG.lastext('En gammal konst', [
  'Retorik är läran om att tala och skriva så att man övertygar. I antikens Grekland, för mer än 2 300 år sedan, skrev filosofen Aristoteles om hur en talare kan övertyga sin publik. Han beskrev tre vägar: talarens trovärdighet, publikens känslor och själva argumenten.',
  'Senare utvecklades retoriken i Rom, bland annat av talaren Cicero. Arbetet med ett tal delades in i fem steg: hitta innehållet, ordna det, välja orden, lära sig talet och framföra det.'
]);

const R1 = [
  V('Vilken mening bygger på logos, alltså fakta och logiska skäl?', 'Den som har sovit bra kan koncentrera sig längre.',
    [['Tänk på alla trötta elever en mörk måndagsmorgon!','Vad vill meningen få dig att känna? Var finns ett skäl?'],
     ['Som rektor i tjugo år vet jag vad som är bäst.','Handlar meningen om saken eller om den som talar?']],
    ['Vilken mening förklarar hur en sak påverkar en annan?','Stryk den som vill väcka en känsla och den som handlar om talaren.'],
    'Meningen visar ett samband mellan sömn och att kunna koncentrera sig. Det är logos.'),
  V('Vilken mening bygger på pathos, alltså publikens känslor?', 'Tänk er hur skönt det vore att äta i lugn och ro!',
    [['Matsalen har 120 platser, men vi är 200 som äter samtidigt.','Är det en känsla eller en uppgift som går att räkna?'],
     ['Jag har suttit i matrådet sedan jag började sjuan.','Vad får vi veta om talaren? Är det en känsla?']],
    ['Vilken mening får dig att se något framför dig och känna något?','Pathos kan också vara en glad eller lugn känsla.'],
    '”Tänk er hur skönt” får publiken att känna efter. Det är pathos.'),
  V('Vilken mening bygger på ethos, alltså talarens trovärdighet?', 'Jag har arbetat som skolsköterska i femton år.',
    [['Sömn påverkar både minnet och humöret.','Det är ett faktaskäl. Vad får vi veta om den som talar?'],
     ['Tänk er känslan av att vakna helt utvilad!','Vad ska publiken känna? Vad får vi veta om den som talar?']],
    ['Varför skulle du lita på just den här talaren?','Leta efter en mening som visar erfarenhet.'],
    'Femton års erfarenhet gör att publiken kan lita på talaren. Det är ethos.'),
  fast({ kind:'text', instr:'Skriv ett namn.', prompt:'Vem beskrev tre vägar att övertyga en publik?', answer:'Aristoteles', accept:['aristoteles'], figure:ANTIKEN,
    hints:['I vilket land och i vilken tid börjar texten?','Texten nämner två personer. Vem av dem skrev om de tre vägarna?'],
    solution:'Aristoteles beskrev det som vi kallar ethos, pathos och logos.',
    diagnose: raw => String(raw).trim() ? 'Läs det första stycket igen. Vem skrev om de tre vägarna?' : null }),
  V('Vilken fråga är en retorisk fråga?', 'Vem vill inte ha en rolig rast?',
    [['Vilken tid börjar mötet på torsdag?','Väntar den som frågar på ett svar?'],
     ['Kan du räcka mig pennan där borta?','Vad vill den som frågar att du ska göra?']],
    ['Vilken fråga ställs utan att talaren väntar på ett svar?','Vid vilken fråga vet alla redan vad talaren tycker?'],
    'Talaren räknar med att alla tänker samma sak. En sådan fråga gör publiken delaktig.'),
  V('Vilken mening innehåller ett tretal?', 'Vi vill ha ljus, luft och lugn.',
    [['Vi har bett om det tre gånger.','Här finns ordet tre, men räknas tre saker upp?'],
     ['Vi öppnar dörrarna klockan tre.','Här finns ordet tre, men räknas tre saker upp?']],
    ['Räcker det att ordet tre finns med, eller ska något räknas upp?','Läs meningarna högt. Vilken har en rytm med tre delar?'],
    'Ett tretal är tre saker i rad. ”Ljus, luft och lugn” är kort, har rytm och är något man minns.'),
  V('Vad i talet får publiken att lita på Hiba?', 'Att Hiba har lånat ut instrument i två år',
    [['Att musikrummet är tomt på många raster','Det är ett skäl i sakfrågan. Vad får vi veta om Hiba?'],
     ['Att en hel sal kan sjunga samma refräng','Det väcker en känsla. Vad får vi veta om Hiba?']],
    ['Vad behöver en publik veta om en talare för att lita på talaren?','Leta där Hiba säger sitt namn.'],
    'Hiba visar egen erfarenhet. Det är ethos.', { figure:MUSIK }),
  V('Omar ska tala om skolbiblioteket för elever i åk 4. Vilken mening passar publiken?', 'Där finns spel, serier och en skön soffa.',
    [['Utlåningen visar en positiv trend i år.','Vilka brukar vilja höra om trender? Vad bryr sig en fyra om?'],
     ['Verksamheten främjar läsutvecklingen.','Vilka ord i meningen kan vara okända för en fyra?']],
    ['Vad vill en elev i åk 4 veta om biblioteket?','Leta efter vanliga ord och saker som går att se framför sig.'],
    'Meningen har vanliga ord och konkreta saker. Ett tal anpassas efter dem som lyssnar.'),
  V('En lyssnare tänker: ”Den här personen vet vad hen talar om.” Vad har talaren lyckats med?', 'ethos',
    [['pathos','Handlar tanken om en känsla för ämnet eller om talaren?'],
     ['logos','Handlar tanken om skälen eller om talaren?']],
    ['Vad är det lyssnaren litar på?','Vilket av de tre orden handlar om personen som talar?'],
    'Ethos är talarens trovärdighet.')
];

const R2 = [
  V('Pathos behöver inte vara sorgligt. Vilken mening väcker en glad känsla hos publiken?', 'Tänk er jublet när det sista målet går in!',
    [['Matchen spelas på lördag klockan två.','Är det en känsla eller en upplysning?'],
     ['Jag har tränat laget i fyra säsonger.','Vad bygger den meningen upp: en känsla eller förtroende för talaren?']],
    ['Vilken mening får publiken att se och höra något?','Vilka ord beskriver en stämning?'],
    '”Tänk er jublet” låter publiken känna glädjen i förväg.'),
  V('Vilken uppgift i talet är logos?', 'Rummet är tomt på 14 av 20 raster.',
    [['Hiba vet vad som brukar gå sönder.','Vad säger det om Hiba? Är det ett skäl i sakfrågan?'],
     ['En hel sal sjunger samma refräng.','Vad vill Hiba att publiken ska känna där?']],
    ['Vad i talet går att kontrollera?','Leta efter siffror som visar varför förslaget är rimligt.'],
    'Att rummet står tomt är ett skäl som går att kontrollera. Det är logos.', { figure:MUSIK }),
  V('Vilket grepp är tydligast i talets sista stycke?', 'upprepning',
    [['kontrast','En kontrast ställer två olika saker mot varandra. Gör stycket det?'],
     ['retorisk fråga','Finns det något frågetecken i det sista stycket?']],
    ['Hur börjar de tre korta meningarna?','Läs stycket högt. Vad är det du hör flera gånger?'],
    'Alla tre meningarna börjar med ”Öppna”. Upprepningen gör att budskapet fastnar.', { figure:MUSIK }),
  V('Vilken mening bygger på en kontrast?', 'I dag viskar vi i trappan, i morgon sjunger vi i kör.',
    [['Vi övar på måndagar, på onsdagar och på fredagar.','Räknas saker upp, eller ställs de mot varandra?'],
     ['Vi vill sjunga ihop, för sång gör oss glada och lugna.','Är ”glada” och ”lugna” varandras motsatser här?']],
    ['I vilken mening finns två saker som är varandras motsatser?','Leta efter ett ”förut” och ett ”sedan”.'],
    '”Viskar” ställs mot ”sjunger” och ”i dag” mot ”i morgon”. Skillnaden gör förslaget tydligt.'),
  V('Vilket ord passar i luckan? ”Musikrummet står tomt på de flesta raster. ___ bör vi öppna det.”', 'Därför',
    [['Däremot','Går den andra meningen emot den första, eller följer den av den?'],
     ['Ändå','Är det oväntat att vilja öppna ett tomt rum? Hur hänger meningarna ihop?']],
    ['Är den andra meningen en följd eller en motsats?','Vilket ord skulle du använda för att visa en slutsats?'],
    '”Därför” visar att förslaget är en följd av det som sades före. Så blir logos tydligt för den som lyssnar.'),
  V('Hiba ska hålla talet en gång till, nu bara för rektorn. Vad bör få mer plats i talet?', 'vad det kostar och vem som ansvarar',
    [['känslan när många sjunger tillsammans','Den kan vara kvar, men vad måste en rektor veta för att kunna säga ja?'],
     ['vilka låtar som eleverna helst vill spela','Påverkar det rektorns beslut?']],
    ['Vad behöver den som ska fatta beslutet veta?','Tänk på vad en rektor har ansvar för.'],
    'Rektorn ska kunna fatta ett beslut. Då behövs mer logos, till exempel kostnader och en plan.', { figure:MUSIK }),
  V('Varför säger Hiba ”Det är en bra fråga” om ansvaret?', 'För att visa respekt för den som tvekar',
    [['För att slippa svara på invändningen','Vad kommer direkt efteråt i talet? Slipper Hiba svara?'],
     ['För att publiken ska ställa fler frågor','Vad gör Hiba i nästa mening: väntar eller svarar?']],
    ['Hur känns det för den som är tveksam att höra de orden?','Läs hela stycket. Hur fortsätter Hiba?'],
    'Hiba tar invändningen på allvar och svarar sedan med ett förslag. Det stärker också ethos.', { figure:MUSIK }),
  V('Elias ska tala för en skolodling. Vilken mening stärker Elias ethos?', 'Jag har odlat tomater på balkongen i tre somrar.',
    [['Tomater behöver mycket ljus och jämn vattning.','Det är fakta om tomater. Vad får vi veta om Elias?'],
     ['Är det inte något visst med nyplockade tomater?','Det väcker en känsla. Vad får vi veta om Elias?']],
    ['Vad kan få publiken att tänka att Elias kan ämnet?','Vilken mening handlar om vad Elias själv har gjort?'],
    'Egen erfarenhet av odling gör Elias trovärdig i just den frågan.'),
  V('Ett tal ska ha ordningen pathos – ethos – logos. Hur ska meningarna stå?', 'B – C – A',
    [['B – A – C','Den första meningen väcker en känsla. Vilken mening handlar om talaren, och var ska den stå?'],
     ['C – B – A','Vilken mening väcker en känsla? Var ska den stå?']],
    ['Vilken mening handlar om känsla, vilken om talaren och vilken om fakta?','Skriv ett grekiskt ord bredvid varje mening och ordna dem sedan.'],
    'B väcker en känsla (pathos), C visar erfarenhet (ethos) och A är fakta (logos).',
    { instr:'Ordna meningarna.', figure:FIG.lastext('Tre meningar om en bakgrupp', ['A: I enkäten svarade 40 av 50 elever att de vill baka.','B: Tänk er doften av nybakat bröd i korridoren.','C: Jag har lett bakgruppen på fritidsgården i ett år.']) })
];

const R3 = [
  V('Ett tal består bara av siffror och logiska skäl. Vad är den största risken?', 'Publiken förstår men bryr sig inte.',
    [['Publiken blir rörd men får inga skäl.','Vilket av de tre greppen saknas inte i talet?'],
     ['Publiken får veta för mycket om talaren.','Finns det något om talaren i ett sådant tal?']],
    ['Vilka två av de tre greppen saknas i talet?','Vad brukar få dig att bry dig om en siffra?'],
    'Logos ensamt kan bli torrt. Ett starkt tal ger också en känsla och en talare man litar på.'),
  V('Vilken uppmaning är på väg att bli manipulation?', 'Kom på konserten, annars sviker du alla dina vänner!',
    [['Kom på konserten, för på lördag spelar tre nya band!','Vilket skäl får du? Går det att kontrollera?'],
     ['Kom på konserten och känn hur golvet gungar av bas!','Pathos är tillåtet. Pressas du till något?']],
    ['Vad är skillnaden mellan att väcka en känsla och att pressa någon med den?','Vilken uppmaning ger skuld i stället för ett skäl?'],
    'Påståendet om att svika är överdrivet och ger skuldkänslor. Att väcka lust att komma är däremot vanlig pathos.'),
  V('Omar talar om ett växthus, först för rektorn och sedan för åk 4. Vad bör vara detsamma i båda talen?', 'budskapet',
    [['ordvalen','Förstår en rektor och en fyra samma ord lika bra?'],
     ['exemplen','Blir rektorn och fyrorna intresserade av samma saker?']],
    ['Vad vill Omar uppnå, oavsett vem som lyssnar?','Vad är själva saken, och vad är sättet att säga den på?'],
    'Omar vill samma sak: att skolan ska få ett växthus. Ord, exempel och grepp byts efter publiken.'),
  V('”Jag har spelat fotboll i tio år. Därför vet jag att skolan ska byta schemaprogram.” Varför är talarens ethos svagt här?', 'Erfarenheten gäller något annat än frågan.',
    [['Tio år är för kort tid för att vara trovärdig.','Hade det blivit bättre med tjugo år av fotboll?'],
     ['En talare ska inte nämna sig själv i ett tal.','Är inte egen erfarenhet just det som kan ge ethos?']],
    ['Vad behöver man kunna något om för att uttala sig om ett schemaprogram?','Jämför erfarenheten i den första meningen med påståendet i den andra.'],
    'Ethos bygger på kunskap som hör till saken. Fotboll gör ingen till expert på schemaprogram.'),
  V('Vilket påstående har stöd i Hibas enkät?', '70 procent av dem som svarade vill spela.',
    [['70 procent av skolans elever vill spela.','Vet vi hur många som går på skolan eller vad de andra tycker?'],
     ['De som svarade nej tycker inte om musik.','Vad handlade frågan om: musik eller att spela på rasten?']],
    ['Hur många svarade, och vad fick de för fråga?','Räkna ut hur stor del 63 är av 90. Vilka gäller siffran?'],
    '63 av 90 är 70 procent, men bara av dem som svarade. Den som lyssnar bör fråga vilka en siffra gäller.', { figure:MUSIK }),
  V('Vilken slutsats kan du dra av texten?', 'Själva framförandet var ett av flera steg.',
    [['Cicero lärde Aristoteles att hålla tal.','Vem av dem levde först enligt texten?'],
     ['Talare i Grekland undvek att väcka känslor.','Vilka tre vägar beskrev Aristoteles?']],
    ['Pröva varje påstående mot texten. Vilket håller?','Räkna stegen i det sista stycket. Vad handlar de om?'],
    'Fyra av de fem stegen handlar om arbetet före talet. Framförandet kommer sist.', { figure:ANTIKEN }),
  V('Varför är version B starkare än version A?', 'Kontrasten låter publiken dra slutsatsen själv.',
    [['Den väcker känslor utan att bygga på fakta.','Vad är ”en bänk” och ”400 elever”, om inte fakta?'],
     ['Den visar att talaren är expert på skolgårdar.','Får vi veta något om talaren i version B?']],
    ['Vad ställs mot vad i version B?','Vad menar talaren med ”Räkna själva”?'],
    'En bänk mot 400 elever säger mer än ordet ”tråkig”. Logos och kontrast samarbetar.',
    { figure:FIG.lastext('Två versioner', ['A: Skolgården är tråkig, och vi vill att den ska bli mycket bättre.','B: Vi är 400 elever. Vi har en bänk. Räkna själva.']) }),
  V('En talare frågar: ”Vem vill egentligen ha tyst på bussen?” Halva publiken räcker upp handen. Vad gick fel?', 'Talaren tog svaret för givet.',
    [['Talaren glömde att räkna händerna.','Ville talaren verkligen ha en omröstning?'],
     ['Talaren använde logos i stället för pathos.','Är frågan ett faktaskäl? Vad väntade sig talaren?']],
    ['Vilket svar hade talaren tänkt sig?','När fungerar en retorisk fråga, och när gör den inte det?'],
    'En retorisk fråga fungerar när publiken redan håller med. Därför måste man känna sin publik.'),
  V('”Biblioteket har 6 000 böcker.” Vilken version lägger till pathos utan att påstå något som inte går att veta?', 'Bland 6 000 böcker kan din nästa favorit vänta.',
    [['Alla på skolan älskar bibliotekets 6 000 böcker.','Hur vet talaren vad alla på skolan tycker?'],
     ['Biblioteket har 6 000 böcker och 40 sittplatser.','Vad får publiken känna i den versionen?']],
    ['Två krav ska uppfyllas: känsla och ärlighet. Vilka versioner klarar bara ett av dem?','Titta på små ord som ”alla” och ”kan”.'],
    'Meningen väcker nyfikenhet, och ordet ”kan” gör den ärlig.')
];

/* ---------- Del 2: Hålla ett tal (svenska-ak9-halla-ett-tal) ---------- */
const STOLEN = FIG.lastext('Noahs tal på återbruksdagen, för elever och familjer', [
  'I våras stod det en stol bakom skolan. Den hade tre ben. Vaktmästaren lät mig ta med den till slöjden.',
  'Välkomna till skolans återbruksdag! Jag heter Noah, och jag hoppas att ni ska minnas en enda sak: trasigt är inte samma sak som slut.',
  'I slöjdsalen visar elever i nian hur man lagar kläder. I matsalen finns ett bytesbord. Lägg dit något du har vuxit ifrån och ta något du behöver.',
  'Hur gick det med stolen? Den har fyra ben nu. Titta hemma i kväll. Vad har ni som bara saknar ett ben?'
]);
const KORT = FIG.lastext('Noahs stödord', [
  '1. stolen – tre ben – PAUS',
  '2. välkomna, namn',
  '3. trasigt inte slut – TITTA UPP',
  '4. slöjdsalen, bytesbordet',
  '5. stolen igen – titta hemma'
]);
const PLAN = FIG.lastext('Talplan: Före matchen', [
  'Publik: skolans lag. Tillfälle: i omklädningsrummet, två minuter före avspark.',
  'Budskap: Vi gör det här tillsammans.',
  'Del 1: lagets historia sedan 1987. Del 2: alla regler för hörnor.',
  'Avslutning: Titta på den som sitter bredvid dig. Vi gör det här tillsammans!'
]);

const T1 = [
  V('Vad behöver du ta reda på först när du ska hålla ett tal?', 'vem som lyssnar och varför',
    [['hur många bilder du hinner visa','Kan du välja bilder innan du vet vad publiken behöver?'],
     ['vilka ord som låter mest avancerade','Vem ska förstå orden?']],
    ['Vad påverkar både innehållet och orden i ett tal?','Tänk dig samma tal för sjuåringar och för lärare. Vad måste du veta?'],
    'Tillfället, publiken och syftet styr allt annat i talet.'),
  V('Var är det bäst att titta när du talar?', 'på olika personer i publiken',
    [['på en och samma person hela tiden','Hur känns det för den personen, och för alla andra?'],
     ['på ditt papper så mycket som möjligt','Hur märker publiken då att du talar till dem?']],
    ['Hur visar du att du talar till alla?','Tänk på hur det känns att sitta i publiken. När känner du dig sedd?'],
    'När blicken rör sig mellan olika personer känner fler att talet är till dem. Man kan börja med dem som ser vänliga ut.'),
  V('Hemma tog Elias tal två minuter. I klassen var samma tal slut efter en minut. Vad har troligen hänt?', 'Elias talade fortare än hemma.',
    [['Elias gjorde längre pauser än hemma.','Blir ett tal längre eller kortare av pauser?'],
     ['Elias sa budskapet flera gånger.','Blir ett tal längre eller kortare av upprepning?']],
    ['Vad händer med tempot när man är nervös?','Vilken av förklaringarna gör talet kortare?'],
    'Många talar fortare när de är nervösa. Det hjälper att andas och att planera in pauser.'),
  V('Du visar en bild i ett bildspel medan du talar. Hur mycket text är lagom?', 'några få ord',
    [['hela talet','Vad gör publiken medan du talar: lyssnar eller läser?'],
     ['en halv sida','Hinner publiken läsa det och lyssna på dig samtidigt?']],
    ['Ska publiken läsa eller lyssna?','Vad är bilden till för när det är du som berättar?'],
    'Bilden ska stödja det du säger, inte ersätta det.'),
  V('Vad vill Noah att publiken ska minnas?', 'Trasiga saker går att använda igen.',
    [['Slöjdsalen är öppen för familjer.','Det är en upplysning. Vad säger Noah är den enda saken att minnas?'],
     ['Stolen stod bakom skolan i våras.','Det är berättelsen i början. Vad vill Noah säga med den?']],
    ['Vad kallas det man vill att publiken ska ta med sig hem?','Läs det andra stycket. Vad betyder det Noah säger där?'],
    'Budskapet är ”trasigt är inte samma sak som slut”. Allt annat i talet stöder det.', { figure:STOLEN }),
  V('Hur fångar Noah publiken i början?', 'med en kort berättelse',
    [['med en fråga till publiken','Finns det något frågetecken i det första stycket?'],
     ['med ett tack till skolan','Tackar Noah någon i det första stycket?']],
    ['Vad får vi veta i det första stycket?','Jämför med hur talet slutar. Vad är annorlunda?'],
    'Noah berättar om stolen med tre ben. Publiken vill veta hur det gick.', { figure:STOLEN }),
  V('Var i ett tal gör en paus mest nytta?', 'efter det viktigaste du säger',
    [['mellan två ord som hör ihop','Vad händer med meningen om den delas där?'],
     ['bara där du har glömt texten','Kan man välja en paus också? Vad ska den hjälpa publiken med?']],
    ['Vad gör publiken medan du är tyst?','När behöver publiken en stund för att tänka?'],
    'Pausen ger publiken tid att ta in det viktiga.'),
  fast({ kind:'text', instr:'Skriv ett ord.', prompt:'Vad kallas korta ord på ett kort som påminner dig om vad du ska säga?', answer:'stödord', accept:['stödorden','stöd-ord','ett stödord'],
    hints:['Vad gör orden för den som talar?','Ordet är sammansatt. Den första delen betyder ungefär hjälp.'],
    solution:'Med stödord kan du titta upp och tala fritt. Ett manus är i stället hela talet, ord för ord.',
    diagnose: raw => /manus/i.test(String(raw)) ? 'Ett manus är hela talet utskrivet. Vad kallas de korta orden?' : String(raw).trim() ? 'Tänk på vad orden ger dig när du talar. Vilket ord betyder ungefär hjälp?' : null }),
  V('Sara är nervös inför sitt tal i morgon. Vad brukar hjälpa mest?', 'att säga talet högt några gånger',
    [['att byta till ett helt nytt ämne','Hur väl kan man ett tal som man just har börjat på?'],
     ['att låta bli att tänka på talet','Hur känns det i morgon om man inte har övat?']],
    ['Vad gör att något känns bekant?','Är det skillnad på att läsa tyst och att säga orden?'],
    'Att vara nervös är vanligt, även för vana talare. Den som har hört sig själv säga talet blir tryggare.')
];

const T2 = [
  V('Hur knyter Noah ihop talet på slutet?', 'Noah går tillbaka till det som talet började med.',
    [['Noah räknar upp allt som har sagts i tur och ordning.','Nämns slöjdsalen och bytesbordet i det sista stycket?'],
     ['Noah tar upp ett nytt ämne som ingen väntade sig.','Vad handlar det sista stycket om? Var har du läst om det tidigare?']],
    ['Vad finns med både i första och sista stycket?','Läs bara det första och det sista stycket efter varandra. Vad märker du?'],
    'Stolen kommer tillbaka, nu med fyra ben. Då känns talet helt, och budskapet får ett bevis.', { figure:STOLEN }),
  V('Du säger: ”Alla är välkomna hit!” Vilket kroppsspråk stöder orden?', 'öppna händer och blicken utåt',
    [['armarna i kors och blicken mot dörren','Vad säger kroppen då? Är det samma sak som orden?'],
     ['händerna i fickan och blicken i golvet','Hur märker publiken då att du talar till dem?']],
    ['Vad skulle du göra med händerna om du bjöd in någon?','Pröva att säga meningen med varje kroppsspråk. När passar det ihop?'],
    'Kroppsspråket och orden ska säga samma sak. Man kan göra det på sitt eget sätt, stående eller sittande.'),
  V('Du ska tacka skolans kökspersonal med ett tal. Vilken mening är ett budskap?', 'Ert arbete gör våra skoldagar bättre.',
    [['Köket ligger bredvid matsalen på plan ett.','Är det något publiken behöver ta med sig hem?'],
     ['I dag ska jag tala om köket och om maten.','Det är ämnet. Vad vill du säga om det?']],
    ['Vad ska personalen känna eller tänka när talet är slut?','Skilj på ämnet och på det du vill säga om ämnet.'],
    'Ett budskap säger något om ämnet. Här får personalen veta att deras arbete betyder något.'),
  V('Ett tal har handlat om bin. Vilken avslutning stannar kvar hos publiken?', 'Så nästa gång ni äter ett äpple: tacka ett bi.',
    [['Ja, det var nog allt som jag hade om bin i dag.','Vad tar publiken med sig av det?'],
     ['Bin har förresten sex ben, det glömde jag säga.','Är det en avslutning eller en ny uppgift?']],
    ['Vilken avslutning påminner om talet även nästa dag?','Leta efter något ur publikens egen vardag.'],
    'Avslutningen kopplar ämnet till något som publiken själv gör. Då minns man talet.'),
  V('”Vi slänger 12 kilo mat om dagen.” Vilket tillägg hjälper publiken att se det framför sig?', 'Det är ungefär 30 portioner.',
    [['Det är tolvtusen gram.','Blir det tydligare med en större siffra?'],
     ['Det har köket räknat ut.','Det är bra för trovärdigheten. Men vad ser publiken framför sig?']],
    ['Vad är 12 kilo mat i en matsal?','Vilket tillägg handlar om något publiken har sett?'],
    'Alla vet hur en portion ser ut. Ett konkret exempel gör en siffra begriplig.'),
  V('Varför har Noah skrivit PAUS efter ”tre ben”?', 'Publiken ska hinna undra över stolen.',
    [['Noah ska hinna läsa igenom hela kortet.','Hur långt är kortet? Vem är pausen till för?'],
     ['Någon i publiken ska svara på en fråga.','Finns det någon fråga på rad 1?']],
    ['Vad händer hos den som lyssnar när talaren är tyst?','Varför berättar man om en stol med bara tre ben?'],
    'Pausen skapar nyfikenhet. Den är ett val, inte ett tecken på att något har gått fel.', { figure:KORT }),
  V('Meningarna är ett kort tal. Vilken ordning är bäst?', 'B – C – A',
    [['A – C – B','Vad menas med ”därför” om inget har sagts än?'],
     ['C – A – B','Vilken mening fångar publiken? Var bör den stå?']],
    ['Vilken mening väcker nyfikenhet, och vilken säger vad publiken ska göra?','Leta efter ett ord som visar att något har sagts före.'],
    'Frågan fångar publiken, exemplet svarar och uppmaningen avslutar.',
    { instr:'Ordna meningarna.', figure:FIG.lastext(null, ['A: Titta därför efter era saker före klockan fyra i dag.','B: Vet ni vad som ligger kvar i korridoren efter en skoldag?','C: I går hittade vi elva vantar, tre nycklar och en ensam sko.']) }),
  V('Skolans kör går upp på scenen om två minuter. Vilken mening passar tillfället?', 'Ni har övat hela hösten. Nu får de höra det!',
    [['Först vill jag berätta om hur kören startade.','Hur mycket hinner man lyssna på med två minuter kvar?'],
     ['Om någon sjunger fel hörs det i hela salen.','Hur känns det att höra precis före en konsert?']],
    ['Vad behöver den som strax ska upp på scenen?','Tänk på tillfälle och syfte: kort tid och mod.'],
    'Meningen är kort och ger mod. Den passar både tiden och syftet.'),
  V('En klass från ett annat land hälsar på. De har läst lite svenska. Vilken mening passar publiken?', 'Välkomna! Vi äter lunch klockan elva.',
    [['Välkomna! Vid elva intages måltiden.','Vilka ord lär man sig sent i ett nytt språk?'],
     ['Tjena! Käket brukar dra i gång vid elva.','Står slangord i en lärobok för nybörjare?']],
    ['Vilka ord lär man sig först i ett nytt språk?','Leta efter korta meningar med vanliga ord.'],
    'Vanliga ord och korta meningar gör att alla kan vara med.')
];

const T3 = [
  V('Tänk om Noah hade börjat: ”Hej, jag ska prata om återbruk.” Vad hade gått förlorat?', 'publikens nyfikenhet',
    [['upplysningen om ämnet','Vad får publiken veta av den nya meningen?'],
     ['välkomsthälsningen','Kan man inte hälsa välkommen efteråt ändå?']],
    ['Vad undrar du efter Noahs riktiga inledning? Vad undrar du efter den nya?','Jämför vad de två inledningarna gör med den som lyssnar.'],
    'Den nya meningen berättar ämnet men ger ingen anledning att lyssna. Stolen med tre ben gör att man vill veta mer.', { figure:STOLEN }),
  V('Mitt i talet minns du inte vad som kommer sedan. Vad är bäst att göra?', 'stanna, andas och titta på nästa stödord',
    [['be om ursäkt och börja om från början','Vad har publiken redan hört? Märkte den ens att något saknades?'],
     ['tala fortare tills du kommer ihåg det','Vad händer med tankarna när tempot ökar?']],
    ['Vad ser publiken om du är tyst en kort stund?','Vad har du förberett som kan hjälpa dig vidare?'],
    'För publiken ser det ut som en vanlig paus. Man kan också säga budskapet en gång till och gå vidare därifrån.'),
  V('Amira gjorde en paus på tre sekunder efter budskapet. För Amira kändes den mycket lång. Vad är mest troligt?', 'Publiken hann tänka på det som sades.',
    [['Publiken hann glömma vad talet handlade om.','Hur mycket glömmer du på tre sekunder?'],
     ['Publiken trodde att Amira var färdig och gick.','Går en publik efter tre tysta sekunder?']],
    ['För vem känns en paus längst: den som talar eller den som lyssnar?','Räkna tyst till tre. Vad hinner du göra som lyssnare?'],
    'En paus känns ofta längre för talaren än för publiken.'),
  V('Ett tal börjar med en nyckel som ingen vet vart den går. Budskapet är att biblioteket är till för alla. Vilken avslutning ger en röd tråd?', 'Ni behöver ingen nyckel. Dörren är redan öppen.',
    [['Kom till biblioteket. Vi har både böcker och spel.','Vad har hänt med det som talet började med?'],
     ['Tack för att ni har lyssnat på mitt tal i dag.','Vad tar publiken med sig om budskapet och början?']],
    ['Vad från inledningen kan komma tillbaka?','Avslutningen ska passa både bilden i början och budskapet.'],
    'Nyckeln kommer tillbaka och får en ny mening: alla är redan välkomna.'),
  V('Omar visar en bild full av text och talar om något annat samtidigt. Vad händer troligen?', 'Publiken läser och missar det Omar säger.',
    [['Publiken minns både texten och talet bättre.','Kan du läsa en text och lyssna på en annan samtidigt?'],
     ['Publiken tittar på Omar och glömmer bilden.','Vad gör ögonen när en text dyker upp på en skärm?']],
    ['Vad gör du själv när en text dyker upp på en skärm?','Texten och talet tävlar om samma sak. Vilken?'],
    'Det är knepigt att läsa och lyssna på olika saker samtidigt. En bild med få ord låter talet få plats.'),
  V('I manuset står det: ”Under hösten har vi samlat in vinterkläder till återbruket.” Vad är bäst att skriva på kortet?', 'höst, vinterkläder',
    [['Under hösten har vi','Vet du vad du ska säga om du bara ser de orden?'],
     ['samlat in till återbruket under hösten','Hur många ord ska det vara på en rad?']],
    ['Vilka ord bär innehållet i meningen?','Du ska se orden snabbt och sedan titta upp. Vad räcker?'],
    'Två innehållsord räcker som påminnelse. Resten säger du med egna ord.'),
  V('Du talar till nya elever i sjuan. Syftet är att de ska känna sig trygga. Vilken mening arbetar mot syftet?', 'Många går vilse de första veckorna.',
    [['Fråga oss i nian om ni undrar något.','Hur känns det att veta vem man kan fråga?'],
     ['Er mentor möter er här varje morgon.','Hur känns det att veta vad som ska hända?']],
    ['Vad ska publiken känna? Pröva varje mening mot det.','Något kan vara sant och ändå passa dåligt i ett visst tal.'],
    'Meningen kan vara sann, men den skapar oro. Man kan i stället säga var kartan finns och vem man kan fråga.', { instr:'Hitta meningen som inte passar.' }),
  V('Vad behöver ändras i talplanen?', 'Delarna passar inte tillfället.',
    [['Avslutningen saknar budskapet.','Läs avslutningen en gång till. Vad står det sist?'],
     ['Budskapet är för långt.','Räkna orden i budskapet. Går det att minnas?']],
    ['Vad hinner laget lyssna på, och vad behöver laget höra?','Jämför del 1 och del 2 med tiden som står i planen.'],
    'Två minuter före avspark behöver laget mod, inte historia och regler. Delarna kan i stället handla om vad laget har övat på.', { figure:PLAN }),
  V('Du har hållit ett tal för åtta personer i ett klassrum. Nu ska du hålla det för 300 i en idrottshall. Vad är viktigast att ändra?', 'göra tydligare pauser och tala lugnare',
    [['sänka rösten så att alla lyssnar noga','Vad hör den som sitter längst bak?'],
     ['byta budskap eftersom publiken är större','Är det antalet lyssnare som avgör vad du vill säga?']],
    ['Vad händer med ljudet i en stor hall?','Tänk på den som sitter längst bort. Vad behöver den personen?'],
    'Ljudet studsar i en stor hall. Lugnt tempo och tydliga pauser gör att alla hinner uppfatta orden.')
];

omrade({
  arskurs:9, amne:'svenska', omrade:'tala-lyssna-och-samtala', namn:'Tala, lyssna och samtala',
  vadKanDu:[
    { del:'svenska-ak9-retorik', spar:1, uppgift:R1[1] },
    { del:'svenska-ak9-halla-ett-tal', spar:1, uppgift:T1[4] },
    { del:'svenska-ak9-retorik', spar:2, uppgift:R2[7] },
    { del:'svenska-ak9-halla-ett-tal', spar:2, uppgift:T2[0] },
    { del:'svenska-ak9-retorik', spar:3, uppgift:R3[3] },
    { del:'svenska-ak9-halla-ett-tal', spar:3, uppgift:T3[7] }
  ],
  delar:{
    'svenska-ak9-retorik': {
      titel:'Retorikens grepp',
      forklaring:[
        '[[Retorik]] är konsten att övertyga. Redan Aristoteles i antikens Grekland beskrev tre sätt: [[ethos]] – publiken litar på talaren, [[pathos]] – talet väcker känslor, och [[logos]] – talet har fakta och logiska skäl. Ett bra tal använder alla tre.',
        'Talare använder också andra grepp: [[tretal]], upprepning, [[retoriska frågor|retorisk fråga]] och [[kontraster|kontrast]].',
        'Hur du talar beror på vem du talar till. En rektor vill kanske höra om kostnader, och en fyra vill kunna se saken framför sig.',
        'Retorik kan också användas för att lura. Fråga dig: Får jag ett skäl, eller blir jag bara pressad?'
      ],
      exempel:{ titel:'Exempel: Vilket grepp är det?', steg:[
        'Mening: ”Jag har varit med i skolans kör i tre år.”',
        'Fråga 1: Handlar den om talaren, om känslor eller om fakta i saken? Om talaren.',
        'Fråga 2: Vad gör den med publiken? Den visar erfarenhet, så att publiken litar på talaren.',
        'Svar: Det är ethos.' ] },
      ord:{
        'retorik':'Läran om hur man talar och skriver för att övertyga.',
        'ethos':'Att publiken litar på talaren.',
        'pathos':'Att talet väcker känslor hos publiken.',
        'logos':'Fakta och logiska skäl.',
        'tretal':'Tre saker i rad, till exempel ”mer ljus, mer luft, mer lugn”.',
        'retorisk fråga':'En fråga som ställs för att få publiken att tänka, inte för att få ett svar.',
        'kontrast':'Två saker som ställs mot varandra, till exempel förr och nu.'
      },
      antal:8,
      spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{
        uppgift:'Skriv inledningen till ett tal om något du vill förändra eller något du kan mycket om. Fånga publiken, visa varför den kan lita på dig och säg vad talet ska handla om. Skriv 4–8 meningar.',
        checklista:['Jag börjar med något som väcker intresse, till exempel en fråga eller en bild att tänka sig.','Jag har minst en mening med pathos.','Jag har minst en mening med ethos.','Jag säger vad jag vill eller vad talet ska handla om.','Jag har läst inledningen högt, och meningarna går att säga utan att tappa andan.'],
        exempel:'Tänk er en skolgård där det alltid finns något att göra. Jag har varit rastvärd i ett år, och jag vet vad som saknas.',
        modell:{
          1:'Har ni någon gång letat efter en ledig bänk på rasten? Tänk er att det alltid fanns en plats i solen. Jag heter Elias och har varit rastvärd i ett år. Jag har sett hur många som får stå. Därför vill jag tala om varför vi behöver fler bänkar.',
          2:'Blunda en sekund. Tänk er doften av varma kanelbullar i korridoren en grå novemberdag. Visst blir man lite gladare? Jag heter Sara och har bakat till skolans kafé varje fredag i två år. Jag vet vad det kostar, och jag vet hur snabbt bullarna tar slut. I dag ska jag berätta varför kaféet borde vara öppet två dagar i veckan.',
          3:'I min ficka ligger en skruv. Den är liten, den är billig och den saknades i fyra veckor. Under tiden stod en hel cykel stilla. Vem känner inte igen irritationen när en småsak stoppar allt? Jag har lagat cyklar med min moster sedan jag var tio, och de flesta fel vi ser går att laga på en kvart. Det som saknas är sällan kunskap. Det som saknas är en plats med rätt verktyg. Därför vill jag tala om en cykelverkstad på skolan.'
        }
      }
    },
    'svenska-ak9-halla-ett-tal': {
      titel:'Hålla ett tal',
      forklaring:[
        'Börja med tre frågor: Vilket är tillfället? Vem är [[publiken|publik]]? Vad är ditt [[budskap]], alltså det publiken ska minnas?',
        'Gör sedan en [[talplan]]: en inledning som fångar, två eller tre delar och en avslutning som knyter ihop. Du kan gå tillbaka till början, uppmana eller tacka.',
        'Tala från [[stödord]], inte från [[manus]]. Då kan du titta upp. Håll ett lugnt tempo och gör en paus efter det viktigaste.',
        'Att vara nervös är vanligt. Det hjälper att förbereda sig, att öva högt och att börja med en liten publik.'
      ],
      exempel:{ titel:'Exempel: Från idé till stödord', steg:[
        'Tillfälle och publik: invigning av skolans nya klättervägg, för hela skolan.',
        'Budskap: Man behöver inte nå toppen för att ha klättrat.',
        'Inledning: Hur högt är tre meter? Det beror på om man står på golvet eller hänger i väggen.',
        'Avslutning som knyter ihop: Tre meter är precis så högt som du själv vill i dag.',
        'Stödord: ”tre meter – PAUS”, ”inte toppen”, ”tider, hjälm”, ”tre meter igen”.' ] },
      ord:{
        'publik':'De som lyssnar på talet.',
        'budskap':'Det viktigaste, det som publiken ska komma ihåg.',
        'talplan':'En plan med talets delar i ordning.',
        'stödord':'Korta ord som påminner dig om vad du ska säga.',
        'manus':'Hela talet utskrivet, ord för ord.'
      },
      antal:8,
      spar:{ 1:T1, 2:T2, 3:T3 },
      skriv:{
        uppgift:'Skriv ett kort tal till nya elever i sjuan på deras första skoldag. Syftet är att de ska känna sig välkomna. Skriv 6–12 meningar som du kan säga högt på högst en minut.',
        checklista:['Inledningen fångar publiken, till exempel med en fråga eller en kort berättelse.','Mitt budskap står i en enda mening.','Orden passar elever som är nya på skolan.','Avslutningen knyter ihop talet, till exempel genom att gå tillbaka till början.','Jag har läst talet högt och valt var jag gör en paus.'],
        exempel:'På min första dag här gick jag till fel sal tre gånger. Tredje gången fick jag en kaka av läraren.',
        modell:{
          1:'Hur många av er har redan undrat var matsalen ligger? Det undrade jag också. Välkomna till sjuan! Ni behöver inte kunna allt i dag. Fråga oss som går i nian. Vi har gröna tröjor hela veckan. Och matsalen? Följ lukten av mat till vänster.',
          2:'På min första dag här gick jag till fel sal tre gånger. Tredje gången fick jag en kaka av läraren. Välkomna till sjuan! Jag heter Omar och går i nian. Det här vill jag att ni ska minnas: på den här skolan får man fråga. Fråga er mentor om schemat. Fråga oss i nian om allt annat. Vi känner igen känslan av att vara ny. Så om ni hamnar i fel sal i dag, gå in ändå. Det kan finnas kakor.',
          3:'Jag har en karta i handen. Den ritade jag själv på min första dag här, och nästan allting på den är fel. Biblioteket ligger på taket, och matsalen är större än hela skolan. Välkomna till sjuan! I dag får ni en riktig karta, men den visar bara rummen. Den visar inte vem som brukar skämta i kön eller vilken trappa som är bäst att sitta i. Det upptäcker ni själva, i er egen takt. Det enda ni behöver minnas i dag är att ingen här hittade rätt från början. Mentorerna hjälper er med schemat, och vi i nian hjälper er med resten. Rita gärna en egen karta i kväll. Spara den till nian. Jag lovar att ni kommer att skratta åt den.'
        }
      }
    }
  }
});

})();
/* === SLUT: tala-lyssna-och-samtala === */

/* === OMRÅDE: texter === */
/* === OMRÅDE: texter === */
/* Alla berättelser är egna, utom utdragen ur August Strindbergs Hemsöborna (1887), som är fri från upphovsrätt.
   Utdragen är ordagranna efter Lektionsguidens lektion (stavning enligt utgåvan från 1914). */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Berättartekniker (svenska-ak9-berattartekniker) ---------- */
const LJUS = FIG.lastext('Ljuset i fönstret', [
  'Varje kväll klockan sju tändes en gul lampa i bibliotekets fönster, mitt emot Elins rum. Bakom den satt några människor och läste, långsamt, som om de hade all tid i världen.',
  'Elin hade bott i huset i tre månader. Lägenheten var så tyst att kylskåpet hördes.',
  'En kväll förblev fönstret mörkt. Elin väntade. Halv åtta. Åtta.',
  'Dagen därpå gick Elin in på biblioteket för första gången.',
  '– Lampan var släckt i går, sa Elin.',
  '– Glödlampan är trasig, sa bibliotekarien och räckte fram en ny. Ingen annan på gatan har märkt det. Arvid, som leder läsecirkeln, kommer att bli glad.',
  'Elin skruvade i den. Klockan sju satt Elin själv i det gula ljuset, med en bok, bland de andra i läsecirkeln.',
  'När Elin kom hem surrade kylskåpet som vanligt. Men det kändes inte lika tyst längre.']);
const SVART = FIG.lastext('Den svarta boken', [
  'Varje gång jag fick bollen skrev Vera, vår nya tränare, något i sin svarta bok. Vera sa ingenting. Vera bara skrev.',
  'Jag passade vidare så fort jag kunde.',
  'I femman hade det hängt en lista i omklädningsrummet. Där stod alla som hade missat mål. ”Omar” stod överst i tre veckor. Efter det slutade jag skjuta.',
  'Nu var det två minuter kvar av matchen, och bollen kom till mig. Vera lyfte pennan. Jag sköt. Bollen gick i stolpen.',
  'Efteråt låg boken uppslagen på bänken. ”Omar: vågar mer för varje match”, stod det. ”Skott i dag: ett!”',
  '– Bra att du såg det, sa Vera och räckte mig pennan. Vad ska vi skriva nästa gång?']);
const BADA = FIG.lastext('Två berättelser i korthet', [
  'Ljuset i fönstret: Elin är ny i huset och ser varje kväll en lampa i bibliotekets fönster. När den slocknar går Elin dit, byter glödlampan och blir kvar i läsecirkeln.',
  'Den svarta boken: Omar vågar inte skjuta och tror att tränaren skriver upp alla misstag. Till slut skjuter Omar, och det visar sig att tränaren har skrivit beröm.']);

const B1 = [
  V('Vad är en tillbakablick?', 'När berättelsen hoppar bakåt i tiden',
    [['När berättelsen slutar där den började','Då knyts slutet ihop med början. Åt vilket håll tittar man i en tillbakablick?'],['När berättaren gissar vad som ska hända','Då handlar det om framtiden. Åt vilket håll tittar man i en tillbakablick?']],
    ['Vad gör man när man blickar tillbaka?','Dela ordet i två: tillbaka och blick.'],
    'I en tillbakablick lämnar berättelsen nuet och berättar om något som har hänt tidigare.'),
  V('Vad handlar tillbakablicken om?', 'En lista som hängde framme i femman',
    [['Ett skott som gick i stolpen i matchen','Händer det nu i berättelsen eller tidigare?'],['En bok som låg uppslagen på en bänk','Händer det nu i berättelsen eller tidigare?']],
    ['Var i texten lämnar berättelsen matchen?','Leta efter ett tidsuttryck som visar att något hände för länge sedan.'],
    '”I femman hade det hängt en lista” hoppar bakåt i tiden. Skottet och den uppslagna boken hör till matchdagen.', { figure:SVART }),
  V('Vem berättar ”Den svarta boken”?', 'Omar, som själv är med',
    [['Vera, som skriver i boken','Vem säger ”jag” i texten? Vems namn stod på listan?'],['Någon som står utanför','Finns ordet ”jag” i texten? Vad betyder det?']],
    ['Vilket ord använder berättaren om sig själv?','Berättarens namn står på två ställen i texten. Hur vet du att det är berättarens?'],
    'Berättaren säger ”jag” och är alltså en jag-berättare. Namnet Omar står på listan och i boken.', { figure:SVART }),
  V('Vilken mening har en jag-berättare?', 'Jag öppnade dörren, men där var ingen.',
    [['– Jag öppnar dörren, sa Maja till Ali.','Vem säger ”jag” där: berättaren eller en person i en replik?'],['Maja öppnade dörren och såg ingen alls.','Är det Maja som berättar, eller någon som berättar om Maja?']],
    ['Vem är det som berättar i varje mening?','Titta noga på om ordet ”jag” står i en replik eller inte.'],
    'I meningen är det berättaren själv som öppnar dörren. I en replik kan vem som helst säga ”jag”, även om berättaren står utanför.'),
  V('Vad är en symbol i en berättelse?', 'En sak som står för något mer',
    [['En person som berättar allt','Det kallas berättare. Vad kan ett hjärta eller en nyckel betyda?'],['En plats där allt utspelar sig','Det kallas miljö. Vad kan ett hjärta eller en nyckel betyda?']],
    ['Vad kan ett hjärta på ett kort betyda?','En symbol går att ta på, men den betyder också något som man inte kan ta på.'],
    'En symbol är en sak som också står för något annat. Ett hjärta kan till exempel stå för kärlek.'),
  V('Vilken sak är berättelsens viktigaste symbol?', 'Lampan',
    [['Kylskåpet','Det säger något om tystnaden. Men vilken sak är det som förändrar vad Elin gör?'],['Huset','Det är en del av miljön. Vilken sak är det som förändrar vad Elin gör?']],
    ['Vilken sak finns både i början, i mitten och i slutet?','En symbol förändras ofta. Vilken sak är inte likadan genom hela berättelsen?'],
    'Titeln handlar om lampans ljus, och lampan både slocknar och tänds igen. En sak som kommer tillbaka och förändras är ofta en symbol.', { figure:LJUS }),
  V('Vems tankar och känslor får vi följa?', 'Elins',
    [['Arvids','Får vi veta vad Arvid tänker, eller bara vad Arvid gör?'],['Bibliotekariens','Får vi veta vad bibliotekarien känner, eller bara vad som sägs?']],
    ['Vem väntar vid ett fönster?','Berättaren säger inte ”jag”, men håller sig ändå nära en person. Vem är med hela tiden?'],
    'Berättaren står utanför men följer Elin. Vi ser fönstret från Elins rum och får veta hur det känns för Elin.', { figure:LJUS }),
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'I vilken mening hoppar berättelsen bakåt i tiden?', answer:3,
    figure:FIG.lastext('Bakom scenen', ['(1) Sara stod längst fram i kön till scenen. (2) Pappret i handen var skrynkligt. (3) Två år tidigare hade Sara glömt hela texten på avslutningen. (4) Nu ropade läraren upp nästa namn.']),
    wrongs:[[1,'Där börjar berättelsen, i nuet. Var lämnar den nuet?'],[2,'Där är vi kvar i kön. Var lämnar berättelsen nuet?'],[4,'Titta på meningens första ord. Vilken tid är vi i där?']],
    hints:['Vilka ord i texten berättar om tid?','Pröva varje mening: händer det medan Sara står i kön, eller hände det före?'],
    solution:'”Två år tidigare hade Sara glömt …” berättar om något som hände före kön. ”Nu” tar oss tillbaka.' }),
  V('Vad visar meningen ”Lägenheten var så tyst att kylskåpet hördes”?', 'Att Elin saknar sällskap',
    [['Att kylskåpet måste lagas','Säger texten att något är fel på det? När lägger man märke till ett sådant ljud?'],['Att grannarna har flyttat','Står det något om grannarna? Vem är det som är i lägenheten?']],
    ['När hör man ett kylskåp surra?','Tystnaden berättar om mer än ljud. Hur kan det kännas att bo där?'],
    'Man hör kylskåpet när ingen pratar. Tystnaden visar att Elin är ensam, fast det inte står rakt ut.', { figure:LJUS }),
  V('”Nora letade efter mobilen i klassrummet. Samtidigt ringde den i en väska på bussen.” Vilken berättarteknik är det?', 'Parallellhandling',
    [['Tillbakablick','Hoppar berättelsen bakåt i tiden? Titta på ordet ”samtidigt”.'],['Symbol','Står mobilen för något mer än en mobil? Titta på ordet ”samtidigt”.']],
    ['Hur många händelser får vi följa?','Vilket ord visar när de två händelserna pågår?'],
    'Vi får följa två händelser som pågår samtidigt: Nora i klassrummet och mobilen på bussen. Det kallas parallellhandling.')
];

const B2 = [
  V('Hur påverkar tillbakablicken den som läser?', 'Vi förstår varför Omar inte vågar skjuta.',
    [['Vi får veta hur matchen kommer att sluta.','Handlar tillbakablicken om det som ska hända eller om det som har hänt?'],['Vi får se vad Vera skriver i sin bok.','Var i texten får vi läsa i boken? Är det i tillbakablicken?']],
    ['Vad hade du trott om Omar utan stycket om femman?','En tillbakablick förklarar ofta varför en person gör på ett visst sätt.'],
    'Listan i femman förklarar varför Omar passar vidare. Då känner vi med Omar i stället för att bara undra.', { figure:SVART }),
  V('Varför tror läsaren först att Vera skriver upp misstag?', 'Vi vet bara det som Omar vet.',
    [['Vera ljuger för Omar i början.','Vad säger Vera till Omar i början? Vem är det som tolkar?'],['Berättaren döljer att boken finns.','När får vi veta att boken finns? Vem är det som tolkar?']],
    ['Genom vems ögon ser vi Vera?','Omar ser att Vera skriver. Men vad kan Omar inte se?'],
    'En jag-berättare vet bara det han eller hon själv ser och tänker. Därför kan läsaren tro fel tillsammans med Omar.', { figure:SVART }),
  V('Hur förändras den svarta bokens betydelse för Omar?', 'Från ett hot till ett stöd',
    [['Från ett stöd till ett hot','Hur känner Omar för boken i början? Och i slutet?'],['Från ett skämt till ett hot','Skrattar någon åt boken? Hur känner Omar för den i slutet?']],
    ['Vad tror Omar att det står i boken?','Jämför Omars rädsla i början med det som händer när boken ligger uppslagen.'],
    'I början påminner boken om listan i femman. I slutet visar den att Vera ser det Omar vågar, och Omar får till och med hålla i pennan.', { figure:SVART }),
  V('Vad kan den gula lampan stå för?', 'Gemenskap med andra',
    [['Längtan till en annan stad','Står det något om en annan stad? Vad händer när Elin följer ljuset?'],['Rädsla för att bli sedd','Gömmer Elin sig i slutet? Vad händer när Elin följer ljuset?']],
    ['Var lyser lampan, och vilka finns där?','Vad har Elin när lampan är tänd i slutet, som Elin inte hade i början?'],
    'Lampan lyser där människor läser tillsammans. När Elin sitter i ljuset har Elin fått det som saknades.', { figure:LJUS }),
  V('Vilket ställe är det bästa belägget för att Elin förändras?', '”Dagen därpå gick Elin in på biblioteket för första gången.”',
    [['”Elin hade bott i huset i tre månader.”','Det berättar hur det har varit. Var gör Elin något nytt?'],['”Varje kväll klockan sju tändes en gul lampa i bibliotekets fönster …”','Det berättar vad som brukar hända. Var gör Elin något nytt?']],
    ['Vad gör Elin som Elin inte har gjort förut?','Leta efter ord som visar att något händer för första gången.'],
    'I tre månader har Elin bara tittat. Nu går Elin dit, och orden ”för första gången” visar förändringen.', { instr:'Välj det bästa belägget.', figure:LJUS }),
  V('Tänk dig att Arvid berättade ”Ljuset i fönstret” i jag-form. Vad skulle läsaren då kunna få veta?', 'Vad Arvid tänker när lampan inte går att tända',
    [['Vad Elin känner i sitt rum innan de har träffats','Kan Arvid veta det? Vad vet en jag-berättare?'],['Vad bibliotekarien tänker men aldrig berättar','Kan Arvid veta det? Vad vet en jag-berättare?']],
    ['Vad vet en jag-berättare, och vad vet den inte?','Pröva varje svar: skulle Arvid kunna veta det?'],
    'En jag-berättare kan bara berätta det den själv ser, tänker och får höra. Elins väntan i rummet skulle försvinna.', { figure:LJUS }),
  V('Noah står på perrongen. Vilken mening inleder en tillbakablick?', 'Förra hösten hade Noah stått på samma plats.',
    [['I morgon skulle Noah stå på samma plats.','Åt vilket håll i tiden pekar ”i morgon”?'],['Samtidigt stod Ali på en annan perrong.','Vad betyder ”samtidigt”? Hoppar tiden då?']],
    ['Vilket ord i varje mening berättar när det händer?','Leta efter en mening som handlar om det som var före nuet.'],
    '”Förra hösten” och ”hade stått” visar att berättelsen går bakåt i tiden.'),
  V('Amira och Sara är osams. Hela vintern står Amiras cykel trasig i källaren. På våren lagar de den tillsammans. Vad kan cykeln stå för?', 'Vänskapen mellan Amira och Sara',
    [['Amiras intresse för att meka med saker','Vad är det mer som är trasigt under vintern?'],['Skillnaden mellan vinter och vår i staden','Årstiden ändras, men vad är det som blir helt igen?']],
    ['Vad mer än cykeln är trasigt på vintern?','Vad händer mellan Amira och Sara samtidigt som cykeln blir hel?'],
    'Cykeln är trasig när vännerna är osams och blir hel när de möts igen. Det som händer med saken speglar det som händer mellan människorna.'),
  V('Kylskåpet surrar även i slutet. Vad är det då som har förändrats?', 'Hur Elin upplever tystnaden',
    [['Hur starkt kylskåpet låter','Vad betyder ”som vanligt”? Vilket ord visar att det gäller en känsla?'],['Hur många som bor i lägenheten','Står det att någon har flyttat in? Vilket ord visar att det gäller en känsla?']],
    ['Har ljudet ändrats?','Vad är skillnaden mellan ”det var inte lika tyst” och ”det kändes inte lika tyst”?'],
    'Ljudet är detsamma, men ordet ”kändes” visar att förändringen finns inne i Elin. Elin är inte lika ensam längre.', { figure:LJUS }),
  V('Nora letar efter sin mobil i klassrummet. Samtidigt ringer den i en väska på bussen. Varför blir det spännande när läsaren vet var mobilen är, men inte Nora?', 'Läsaren vet mer än Nora och undrar om hon hittar den.',
    [['Läsaren vet mindre än Nora och måste gissa.','Vem vet att mobilen är på bussen: Nora eller läsaren?'],['Läsaren får veta vad som hände förra året.','Pågår händelserna samtidigt, eller har den ena hänt för länge sedan?']],
    ['Vad vet läsaren som Nora inte vet?','Vad vill du veta när du har läst meningarna?'],
    'I en parallellhandling kan läsaren veta mer än personerna. Då väntar man på att de också ska få veta.')
];

const B3 = [
  V('Varför har författaren lagt tillbakablicken före det avgörande skottet?', 'Då förstår vi vad skottet betyder för Omar.',
    [['Då hinner vi glömma listan före skottet.','Varför berätta något som läsaren ska glömma?'],['Då slipper vi veta vad Vera har skrivit.','Får vi veta det till slut? Vad handlar tillbakablicken om?']],
    ['Hur hade du läst skottet om du inte hade känt till listan?','Tänk på vad ett skott är för de andra i laget, och vad det är för Omar.'],
    'Utan tillbakablicken är det bara ett skott i stolpen. Med den vet vi att Omar vågar göra det som Omar har undvikit sedan femman.', { figure:SVART }),
  V('Vad skulle gå förlorat om Vera var jag-berättare i ”Den svarta boken”?', 'Överraskningen när boken ligger uppslagen',
    [['Förklaringen till varför Vera skriver i en bok','Vem vet bäst varför Vera skriver?'],['Beskrivningen av hur Vera ser på Omar','Vem vet bäst vad Vera tycker om Omar?']],
    ['Vad vet Vera redan från början, som Omar inte vet?','Läsaren vet lika mycket som berättaren. Vilken effekt försvinner då?'],
    'Vera vet hela tiden vad som står i boken. Läsaren skulle vinna Veras tankar men förlora överraskningen.', { figure:SVART }),
  V('Någon tolkar lampan som att det är viktigt att bli sedd av andra. Vilken replik ger bäst stöd?', '”Ingen annan på gatan har märkt det.”',
    [['”Lampan var släckt i går.”','Den visar att Elin har märkt lampan. Men vilken replik säger att det är ovanligt?'],['”Glödlampan är trasig.”','Den förklarar vad som har hänt. Säger den något om att se varandra?']],
    ['Vad skiljer Elin från alla andra som går förbi fönstret?','Leta efter en replik som handlar om att lägga märke till något.'],
    'Repliken visar att Elin är den enda på gatan som har sett att något saknades. Den stöder tolkningen att det betyder något att bli sedd.', { instr:'Välj det bästa belägget.', figure:LJUS }),
  V('Tre elever tolkar lampan. Vilken tolkning saknar stöd i texten?', 'Den står för att Elin längtar tillbaka till sitt gamla hem.',
    [['Den står för den gemenskap som finns på biblioteket om kvällarna.','Vilka sitter i ljuset i slutet? Finns det en tolkning utan belägg?'],['Den står för det mod som krävs för att ta kontakt med andra.','Vad får lampan Elin att göra? Finns det en tolkning utan belägg?']],
    ['Kan du hitta ett belägg för varje tolkning?','En text kan ha flera rimliga tolkningar. Vilken av dem går inte att peka på i texten?'],
    'Texten säger inget om Elins förra hem. Gemenskapen syns i läsecirkeln och modet när Elin går in på biblioteket.', { figure:LJUS }),
  V('Uppgiften är: ”Jämför Elin och Omar.” Vilket svar jämför?', 'Båda förändras, men Elin hittar sällskap och Omar hittar modet.',
    [['Elin bor mitt emot ett bibliotek, och där finns en läsecirkel som Arvid leder.','Får du veta något om båda? Vad visar man när man jämför?'],['Omar är den mest intressanta av dem, för en match är mer spännande än en lampa.','Det är en åsikt. Vad visar man när man jämför?']],
    ['Vad ska en jämförelse innehålla?','Leta efter ett svar som visar både en likhet och en skillnad.'],
    'Att jämföra är att visa vad som är likt och vad som skiljer. ”Båda” visar likheten och ”men” skillnaden.', { figure:BADA }),
  V('Vilken mening kan inte stå i en berättelse där Omar är jag-berättare?', 'Vera tänkte i hemlighet att jag var modigast i laget.',
    [['Jag såg att Vera tryckte hårt med pennan mot pappret.','Kan Omar se det? Vilken mening kräver att berättaren vet mer än Omar?'],['Jag var säker på att Vera var besviken på mig igen.','Kan Omar tro det, även om det är fel? Vilken mening kräver att berättaren vet mer än Omar?']],
    ['Vad kan Omar veta, och vad kan Omar bara gissa?','En jag-berättare får se, höra, tänka och tro fel. Vad får den inte göra?'],
    'En jag-berättare kan inte veta vad någon annan tänker i hemlighet. Däremot kan berättaren se saker och tro fel.'),
  V('Tänk dig att det i stället hade stått ”Missar i dag: en” i boken. Hur hade symbolen förändrats?', 'Boken hade bekräftat det Omar var rädd för.',
    [['Boken hade visat att Omar äntligen vågade skjuta.','Vad säger ordet ”missar” om det Vera lägger märke till?'],['Boken hade inte längre påmint om listan i femman.','Vad stod det på listan? Hur liknar det den nya texten?']],
    ['Vad skrev någon upp i femman?','Jämför ”Skott i dag: ett!” med ”Missar i dag: en”. Vad är det som räknas?'],
    'Samma skott kan räknas som ett försök eller som ett misstag. Med ordet ”missar” hade boken blivit en ny lista, och den hade förblivit ett hot.', { figure:SVART }),
  V('En novell börjar så här: ”Vasen låg i tusen bitar. Tre timmar tidigare hade allt varit perfekt.” Vad gör början med läsaren?', 'Läsaren undrar hur det kunde gå så.',
    [['Läsaren vet från början allt som har hänt.','Vad får läsaren inte veta än?'],['Läsaren tror att vasen ska klara sig.','Vad säger den första meningen om vasen?']],
    ['Vad vet läsaren, och vad saknas?','Resultatet kommer först. Vilken fråga väcker det?'],
    'Novellen börjar med resultatet och hoppar sedan bakåt. Då läser vi inte för att få veta vad som hände, utan hur.'),
  V('I början ser Elin lampan från sitt rum. I slutet sitter Elin i ljuset från den. Vad visar bytet av plats?', 'Elin har gått från att titta på till att vara med.',
    [['Elin har gått från att läsa mycket till att läsa lite.','Vad vet vi om hur mycket Elin läste förut? Vad har Elin i handen i slutet?'],['Elin har gått från att vara nyfiken till att vara nöjd.','Slutade nyfikenheten? Vilka finns runt Elin i slutet, jämfört med i början?']],
    ['Vilka finns runt Elin i början och i slutet?','Lampan är densamma. Vad betyder det att vara utanför ljuset och att vara inne i det?'],
    'Platsen speglar förändringen: Elin var utanför gemenskapen och är nu en del av den. Så kan symbolen bära berättelsens tema.', { figure:LJUS }),
  V('En författare växlar mellan Nora, som letar efter sin mobil, och väskan där den ringer. Växlingarna sker i allt kortare stycken. Vad blir effekten?', 'Tempot ökar, och det känns som att något snart ska hända.',
    [['Tempot minskar, och läsaren får tid att vila.','Hur ofta byter berättelsen plats när styckena blir kortare?'],['Tempot är detsamma, för stycken påverkar inte läsaren.','Jämför med en film som klipper snabbare och snabbare. Vad händer med känslan?']],
    ['Hur ofta byter vi plats när styckena är korta?','Tänk på en film som klipper fram och tillbaka allt snabbare.'],
    'Korta stycken gör att berättelsen växlar oftare. Tempot ökar, och läsaren väntar sig att de två händelserna snart ska mötas.')
];

/* ---------- Del 2: Litteratur förr och nu (svenska-ak9-litteratur-forr-och-nu) ---------- */
const UR = 'Ur Hemsöborna av August Strindberg (1887)';
const KALLA = 'Källa: Strindberg, A. (1914). Hemsöborna. Albert Bonniers förlag.';
const HEM1 = FIG.lastext(UR, [
  'Han kom som ett yrväder en aprilafton och hade ett höganäskrus i en svångrem om halsen. Clara och Lotten voro inne med sköt-ekan att hämta honom på Dalarö brygga; men det dröjde evigheter, innan de kommo i båt.',
  'Ord: yrväder – oväder med yrande snö. höganäskrus – lerkrus från Höganäs. svångrem – rem av läder. sköt-eka – liten båt.', KALLA]);
const HEM2 = FIG.lastext(UR, [
  'Och så kommo de äntligen i båt, men Carlsson ville styra, och det kunde han inte, för han hade aldrig sett en råseglare förr, och därför skrek han, att de skulle hissa focken, som inte fanns.',
  'Och på tullbryggan stodo lotsar och vaktmästare och grinade åt manövern, när ekan gick över stag och länsade ner åt Saltsäcken.',
  'Ord: råseglare – båt med fyrkantigt segel. fock – ett segel längst fram. lotsar – sjömän som visar fartyg vägen. grinade – flinade, skrattade. gick över stag och länsade – vände och seglade undan med vinden.', KALLA]);
const KOK = FIG.lastext('Första dagen i köket (skriven i dag)', [
  'Samir klev in i restaurangköket med mobilen i handen. I appen stod det att praktiken började klockan nio.',
  '– Kan du starta ugnen? frågade kocken.',
  '– Ugnar kan jag allt om, sa Samir och tryckte på den största knappen. Diskmaskinen började brusa.',
  'Två i personalen skrattade.',
  '– Samma sak hände mig, sa kocken. Prova knappen bredvid.',
  'På skärmen ovanför bänken blinkade den första beställningen.']);
const PAR = FIG.lastext('Två texter i korthet', [
  'Ur Hemsöborna (1887): Carlsson är ny och vill styra segelbåten men har aldrig seglat en sådan. Männen på bryggan skrattar.',
  'Första dagen i köket (i dag): Samir är ny och säger sig kunna allt om ugnar men startar diskmaskinen. Personalen skrattar.']);

const L1 = [
  V('Vad är en tidsmarkör?', 'Något som visar när en text är skriven',
    [['Något som visar hur lång en text är','Vilket ord finns i början av ”tidsmarkör”? Vad kan en gammal lampa i en text avslöja?'],['Något som visar vem som berättar','Det kallas perspektiv. Vad kan en gammal lampa i en text avslöja?']],
    ['Vad betyder det att markera något?','Tänk på ordet ”fotogenlampa” i en text. Vad får det dig att förstå?'],
    'En tidsmarkör är något som avslöjar tiden: en sak, ett yrke, ett ord eller ett sätt att se på människor.'),
  V('Vilket ord är en tidsmarkör? ”Hon tände fotogenlampan, stängde fönstret och satte sig vid bordet.”', 'fotogenlampan',
    [['fönstret','Finns det bara i äldre texter? Vilken sak är ovanlig i ett hem i dag?'],['bordet','Finns det bara i äldre texter? Vilken sak är ovanlig i ett hem i dag?']],
    ['Vilken sak använder nästan ingen till vardags i dag?','Gå igenom sakerna en i taget: finns den hemma hos dig?'],
    'Fotogenlampor var vanliga innan hemmen fick elektriskt ljus. Fönster och bord finns både i gamla och nya texter.'),
  V('Hur skulle vi skriva meningen i dag? ”De kommo hem när solen gick ner.”', 'De kom hem när solen gick ner.',
    [['De komma hem när solen gick ner.','Säger du ”de komma” när du pratar? Vilken tid handlar meningen om?'],['De kommit hem när solen gick ner.','Vilket ord skulle behövas före ”kommit”? Vad säger du när du pratar?']],
    ['Hur skulle du säga meningen högt till en kompis?','Byt ”de” mot ”jag”. Hur låter verbet då? I dag är det likadant för alla personer.'],
    'I äldre skriven svenska fick verbet en egen form när det var flera: jag kom, de kommo. I dag skriver vi ”kom” för alla.', { instr:'Välj rätt form.' }),
  () => fast({ kind:'text', instr:'Skriv ett ord.', prompt:'Clara och Lotten ”voro inne med sköt-ekan”. Vilket ord skriver vi i dag i stället för ”voro”?', answer:'var', accept:[], figure:HEM1,
    hints:['Hur skulle du säga meningen i dag?','Det är en form av verbet ”vara”. Pröva: Clara och Lotten … inne med båten.'],
    solution:'”Voro” är en äldre pluralform av ”var”. I dag skriver vi: Clara och Lotten var inne med båten.' })(),
  V('Vad i texten visar att den är skriven i vår tid?', 'Beställningen på en skärm',
    [['Kocken som ger ett råd','Kunde en kock ge ett råd för 140 år sedan också?'],['Personalen som skrattar','Kunde någon skratta åt en nykomling för 140 år sedan också?']],
    ['Vad i texten hade en läsare från 1887 inte förstått?','Leta efter teknik som inte fanns då.'],
    'Skärmar i köket är en tidsmarkör för vår tid. Råd och skratt finns i alla tider.', { figure:KOK }),
  V('Vad är likt i de två texterna?', 'Någon ny gör fel, och andra skrattar.',
    [['Någon ny kommer med båt till sitt arbete.','I vilken av texterna finns det en båt?'],['Någon ny får hjälp av en app i mobilen.','I vilken av texterna kan det finnas en app?']],
    ['Vad händer både Carlsson och Samir?','Kontrollera varje svar mot båda texterna. Vad stämmer på båda?'],
    'Båda är nya, tar på sig något de inte kan och blir utskrattade. Båten och mobilen finns bara i var sin text.', { figure:PAR }),
  V('Vad betyder det att ett tema är tidlöst?', 'Att det passar i alla tider',
    [['Att det är väldigt gammalt','Kan något vara tidlöst även i en ny text? Vad är det som inte spelar någon roll?'],['Att det saknar ett årtal','Handlar det om vad som står i boken, eller om när det passar?']],
    ['Vad betyder ändelsen -lös, som i ”sockerlös”?','Tänk på vänskap eller mod. När passar det att skriva om det?'],
    'Ett tidlöst tema, till exempel att vara ny, går att känna igen sig i oavsett när texten skrevs.'),
  V('Hemsöborna gavs ut 1887. Vilket århundrade är det?', '1800-talet',
    [['1700-talet','Vilka årtal ingår i 1700-talet? Hur börjar årtalet 1887?'],['1900-talet','Vilka årtal ingår i 1900-talet? Hur börjar årtalet 1887?']],
    ['Vilka är de två första siffrorna i årtalet?','2015 hör till 2000-talet, och 1950 hör till 1900-talet. Hur blir det med 1887?'],
    '1887 hör till 1800-talet. August Strindberg skrev alltså romanen för ungefär 140 år sedan.'),
  V('Vad i meningen visar tiden? ”De unga gingo till torget, köpte bröd och skrattade.”', 'Formen ”gingo”',
    [['Ordet ”torget”','Finns det torg i dag? Vilket ord skriver ingen så i dag?'],['Ordet ”bröd”','Köper vi bröd i dag? Vilket ord skriver ingen så i dag?'],['Ordet ”skrattade”','Använder vi den formen i dag? Jämför med de andra verben.']],
    ['Vilket ord skulle du stava eller böja annorlunda?','Titta på verben. Ett av dem har en form som vi inte använder längre.'],
    '”Gingo” är en äldre pluralform av ”gick”. Här syns tiden i språket, inte i sakerna.')
];

const L2 = [
  V('Berättaren säger att Carlsson kom ”som ett yrväder”. Vilken bild får läsaren?', 'Carlsson kommer plötsligt och med full fart.',
    [['Carlsson kommer tyst och utan att någon märker det.','Hur är ett oväder: tyst eller fullt av rörelse?'],['Carlsson kommer genomfrusen och täckt av snö.','Är det en liknelse eller en väderrapport? Vad har ett oväder och en person gemensamt?']],
    ['Vad kännetecknar ett oväder?','Ordet ”som” visar en liknelse. Vilken egenskap förs över till Carlsson?'],
    'Liknelsen för över ovädrets kraft till Carlsson. Vi förstår direkt att det blir liv när Carlsson kommer.', { figure:HEM1 }),
  V('Vad gör scenen i båten komisk?', 'Carlsson tar befälet utan att kunna segla.',
    [['Lotsarna tar befälet utan att få det.','Var står lotsarna? Vem är det som vill styra?'],['Clara och Lotten vägrar att gå i båten.','Vilka kommer i båten? Vem är det som vill styra?']],
    ['Vad vill Carlsson, och vad kan Carlsson?','Fundera på ordern om focken. Varför går den inte att utföra?'],
    'Carlsson ger order om ett segel som inte finns. Skillnaden mellan självförtroendet och kunskapen är det komiska.', { figure:HEM2 }),
  V('Vilket verb i utdraget har en form som vi inte använder i dag?', 'stodo',
    [['skrek','Kan du skriva ”hon skrek” i dag?'],['grinade','Betydelsen kan variera, men använder vi formen i dag?'],['fanns','Kan du skriva ”den fanns” i dag?']],
    ['Vilket av orden skulle du ändra om du skrev om texten?','I äldre svenska berodde verbets form på om det var en eller flera. Vilka gör vad i texten?'],
    '”Lotsar och vaktmästare” är flera, och därför står det ”stodo”. I dag skriver vi ”stod”.', { figure:HEM2 }),
  V('”De unga togo sina hattar och gingo.” Vilken version är rätt på dagens svenska?', 'De unga tog sina hattar och gick.',
    [['De unga togo sina hattar och gick.','Har båda verben fått dagens form?'],['De unga tar sina hattar och går.','Är det samma tid som i den gamla meningen? Händer det nu eller då?']],
    ['Vilka två verb behöver ändras?','Behåll dåtid. Säg ”jag” i stället för ”de unga” och lyssna på verben.'],
    'Båda verben får dagens form men stannar i dåtid: tog och gick.', { instr:'Välj rätt version.' }),
  V('Vad skiljer de två texterna åt?', 'Vilken teknik man arbetar med',
    [['Om någon är ny på platsen','Vem är ny i den ena texten, och vem i den andra?'],['Om någon skrattar åt felet','Vilka skrattar i den ena texten, och vilka i den andra?']],
    ['Vad är tidsbundet, och vad är tidlöst?','Kontrollera varje svar: är det likt eller olikt i texterna?'],
    'Segelbåten och diskmaskinen visar olika tider. Att vara ny och bli utskrattad finns i båda.', { figure:PAR }),
  V('”Pigan tände i spisen innan herrskapet hade vaknat.” Vad visar meningen om samhället i texten?', 'Att en del arbetade i andras hem',
    [['Att alla i familjen hjälptes åt','Hör pigan till herrskapet? Vem arbetar, och vem sover?'],['Att de flesta sov länge på dagen','Vem är redan vaken? Varför är just den personen det?']],
    ['Vem arbetar, och vem sover?','Fundera på orden ”pigan” och ”herrskapet”. Vilken skillnad visar de?'],
    'En piga var anställd för att arbeta på en gård eller i ett hem. Meningen visar en skillnad mellan den som tjänar och den som blir betjänad.'),
  V('Vilket ställe visar bäst att Carlsson inte är van vid båtar?', '”… han hade aldrig sett en råseglare förr …”',
    [['”Och så kommo de äntligen i båt …”','Vad berättar det om Carlssons kunskaper?'],['”… stodo lotsar och vaktmästare …”','Vilka handlar det stället om?']],
    ['Var får läsaren veta vad Carlsson har för erfarenhet?','Ett belägg ska peka på just det du påstår. Vilket ställe handlar om Carlsson och båtar?'],
    'Berättaren säger rakt ut att Carlsson aldrig har sett en sådan båt. Därför blir ordern om focken fel.', { instr:'Välj det bästa belägget.', figure:HEM2 }),
  V('År 1906 ändrades stavningen av många svenska ord. ”Hvad” blev till exempel ”vad”. Vad tyder stavningen ”Hvad säger du?” på?', 'Att texten är från tiden före ändringen',
    [['Att texten är skriven av en liten elev','Är stavningen ett misstag, eller följer den en äldre regel?'],['Att texten är översatt från ett annat språk','Vad står det i frågan om ordet ”hvad”? På vilket språk är det?']],
    ['När skrev man ”hvad” på svenska?','Jämför årtalet i frågan med stavningen.'],
    'Stavningen med hv- användes före reformen 1906. Den är en tidsmarkör i språket. Nya utgåvor av gamla böcker kan ändå ha modern stavning.'),
  V('Uppgiften är: ”Jämför texterna.” Vilket svar gör det?', 'I båda är någon ny, men bara i den äldre seglar man.',
    [['I den äldre texten vill en man styra en segelbåt.','Får läsaren veta något om den andra texten?'],['Jag tycker att den nya texten är roligare att läsa.','Är det en jämförelse av innehållet eller en åsikt?']],
    ['Vad visar man när man jämför?','Leta efter svaret som har med både en likhet och en skillnad.'],
    'Svaret visar en likhet (”i båda”) och en skillnad (”men bara i den äldre”).', { figure:PAR })
];

const L3 = [
  V('Var ligger humorn i slutet av den första meningen, ”focken, som inte fanns”?', 'Berättaren avslöjar misstaget torrt och i förbifarten.',
    [['Berättaren låter Carlsson skratta åt sitt eget misstag.','Vilka är det som skrattar i utdraget? Förstår Carlsson att det är fel?'],['Berättaren förklarar noga vad en fock är för något.','Hur många ord får focken? Vad får läsaren veta om den?']],
    ['Vad händer med ordern när man har läst de tre sista orden?','Lägg märke till att berättaren varken skrattar eller kommenterar. Vad gör berättaren i stället?'],
    'Carlssons skrik byggs upp genom hela meningen och faller ihop på tre ord. Berättaren säger det helt sakligt, och det gör det roligt.', { figure:HEM2 }),
  V('Vad i utdraget skulle kunna hända precis likadant i dag?', 'Att någon låtsas kunna mer än den kan',
    [['Att någon seglar en råseglare till arbetet','Hur tar man sig till arbetet i dag? Vad i texten är inte bundet till tiden?'],['Att någon möter vaktmästare på tullbryggan','Är det ett vanligt möte i dag? Vad i texten är inte bundet till tiden?']],
    ['Vad är bundet till sin tid, och vad är tidlöst?','Ta bort båten och bryggan. Vad är kvar av scenen?'],
    'Råseglaren och tullbryggan hör till en äldre tid. Att vilja verka duktig när man är ny känner vi igen, och därför fungerar texten än i dag.', { figure:HEM2 }),
  V('I en bok från 1800-talet säger en person: ”En flicka behöver icke läsa vidare.” Hur kan man läsa repliken klokt?', 'Som en åsikt som fanns då och som går att ifrågasätta',
    [['Som ett bevis på att alla människor tyckte så på den tiden','Kan en enda person i en bok visa vad alla tyckte?'],['Som ett råd från författaren till dem som läser boken i dag','Är det författaren eller en person i boken som talar?']],
    ['Vem är det som säger repliken?','Äldre texter visar värderingar från sin tid. Måste läsaren hålla med?'],
    'Repliken visar en värdering som förekom, men den är en persons ord. Läsaren kan förstå tiden och ändå vara kritisk.'),
  V('En elev skriver: ”Texten är gammal, för den handlar om en bonde.” Varför är det ett svagt argument?', 'Bönder finns både förr och nu.',
    [['Bönder fanns inte på 1800-talet.','Stämmer det? Vem skötte åkrarna då?'],['Bönder är sällan med i böcker.','Stämmer det, och vad har det med textens ålder att göra?']],
    ['Vad krävs för att något ska vara en tidsmarkör?','Kan en bonde finnas i en text från i dag? Vad skulle ge starkare stöd?'],
    'En tidsmarkör måste höra till en viss tid. Starkare stöd är till exempel hur bonden arbetar eller hur verben är böjda.'),
  V('En roman utspelar sig 1887, men verben är ”var” och ”gick”, och språket är modernt. Vilken slutsats är rimligast?', 'Den kan vara skriven i dag om en äldre tid.',
    [['Den måste vara skriven 1887, när den utspelar sig.','Måste en berättelse vara skriven samma år som den utspelar sig?'],['Den kan inte handla om 1887, för verben är nya.','Kan en författare i dag skriva om förr?']],
    ['Är tiden när texten skrevs samma sak som tiden i berättelsen?','Tänk på en film om vikingar. När spelades den in?'],
    'Miljön visar när berättelsen utspelar sig, och språket kan visa när den skrevs. Här pekar de åt olika håll: det kan vara en historisk roman.'),
  V('Uppgiften är: ”Motivera varför man kan läsa Hemsöborna i dag.” Vilket svar motiverar bäst?', 'Carlsson vill verka duktig, och det känner många nya igen sig i.',
    [['Hemsöborna gavs ut 1887 och är skriven av August Strindberg.','Det är fakta. Blir det ett skäl att läsa boken i dag?'],['Hemsöborna är en viktig bok, och därför är det viktigt att läsa den.','Säger slutet något nytt? Vad är det som gör boken viktig?']],
    ['Vilken fråga svarar man på när man motiverar?','Leta efter ett skäl som bygger på något i texten.'],
    'Svaret ger ett skäl med ett exempel ur boken. Att säga att något är viktigt för att det är viktigt är att gå i cirkel.'),
  V('Du skriver en berättelse som utspelar sig på en gård 1887. Vilken mening passar inte i tiden?', 'Drängen ställde ner plasthinken vid brunnen.',
    [['Drängen ställde ner mjölkkannan vid brunnen.','Kunde det finnas en sådan på en gård 1887? Titta på vad saken är gjord av i varje mening.'],['Drängen ställde ner lyktan bredvid brunnen.','Kunde det finnas en sådan på en gård 1887? Titta på vad saken är gjord av i varje mening.']],
    ['Vilka saker fanns på en gård på 1800-talet?','Tänk på material. Vilket av dem är modernt?'],
    'Plast blev vanligt i hemmen först på 1900-talet. En sak som hamnar i fel tid kallas anakronism.'),
  V('Vad är likt i sättet att berätta i de två texterna?', 'Först kommer självförtroendet, sedan misstaget.',
    [['Först kommer misstaget, sedan en ursäkt till alla.','Ber någon om ursäkt i korttexterna? Vad händer före misstaget?'],['Först kommer skrattet, sedan ett nytt försök.','När skrattar de andra: före eller efter misstaget?']],
    ['I vilken ordning får läsaren veta saker?','Vad vill eller säger Carlsson och Samir precis innan det går fel?'],
    'I båda texterna tar någon på sig en uppgift, och direkt efteråt visar det sig att det inte gick. Den ordningen gör det komiskt, både förr och nu.', { figure:PAR }),
  V('Någon läser ”Första dagen i köket” om 100 år. Vad blir troligen en tidsmarkör?', 'Mobilen med appen',
    [['Osäkerheten den första dagen','Hör den känslan till en viss tid?'],['Skrattet när någon gör fel','Hör det till en viss tid?']],
    ['Vad i texten hör till just vår tid?','Skilj på saker som byts ut och känslor som finns kvar.'],
    'Teknik förändras snabbt, precis som råseglare och fotogenlampor. Känslan av att vara ny finns troligen kvar.', { figure:KOK })
];

/* ---------- Ny del: Drama och teater (svenska-ak9-drama-och-teater) ---------- */
const HISS = FIG.lastext('Hissen', [
  'Personer: ALMA och JOEL. Plats: En hiss som har stannat.',
  'ALMA: (trycker på larmknappen) De kommer säkert snart.',
  'JOEL: Säkert. (Han sätter sig på golvet med ryggen mot henne.)',
  'ALMA: Du kunde ha svarat på mitt sms.',
  'JOEL: Jag har haft mycket.',
  'ALMA: I tre veckor?',
  '(Tystnad. JOEL tar fram ett paket kex, bryter ett i två delar och sträcker ut handen bakåt utan att vända sig om.)',
  'JOEL: Det är de med citron. (ALMA tar biten.)',
  'ALMA: Du minns det.'
]);
const AVSKED = FIG.lastext('Avskedet', [
  'Personer: MIRO och FARMOR. Plats: Ett kök. En resväska står vid dörren.',
  'FARMOR: Har du packat vantar?',
  'MIRO: Det är maj, farmor.',
  'FARMOR: Man vet aldrig. (Hon rättar till hans krage. Den är redan rak.)',
  'MIRO: Jag är tillbaka om tre veckor.',
  'FARMOR: Jaja. Tre veckor. Det är ingenting. (Hon vänder sig mot diskbänken och diskar en ren kopp.)'
]);

const T1 = [
  V('Vad är ”Du minns det.” i scenen?', 'En replik',
    [['En scenanvisning','Säger Alma orden, eller berättar de vad hon gör?'],['En rubrik','Var står rubriken i en text? Vem säger orden?']],
    ['Vems namn står före orden?','Säger någon orden på scenen, eller gör någon något?'],
    'Alma säger orden. Det som en person säger på scenen kallas replik.', { figure:HISS }),
  V('Vad är ”JOEL tar fram ett paket kex” i scenen?', 'En scenanvisning',
    [['En replik','Säger Joel orden högt? Var i texten står de?'],['En undertext','Undertext är det man menar men inte säger. Vad beskriver orden?']],
    ['Orden står inom parentes. Vad brukar stå där?','Säger någon orden, eller berättar de vad någon gör?'],
    'Orden berättar vad Joel gör. Det kallas scenanvisning och läses inte högt för publiken.', { figure:HISS }),
  V('Vad är Alma sårad för?', 'Joel har inte svarat på hennes sms.',
    [['Joel har ätit upp hennes kex.','Vad gör Joel med kexet? Vad säger Alma om de tre veckorna?'],['Joel har stoppat hissen.','Vem har stoppat hissen? Vad säger Alma om de tre veckorna?']],
    ['Läs Almas andra replik.','Vad har hänt under tre veckor?'],
    'Alma säger ”Du kunde ha svarat på mitt sms” och ”I tre veckor?”. Hon har väntat på ett svar.', { figure:HISS }),
  V('Vad menar farmor när hon säger ”Har du packat vantar?”', 'Hon bryr sig om Miro och är orolig.',
    [['Hon tror att det är vinter ute.','Miro säger att det är maj. Tror du att farmor inte vet det?'],['Hon vill att Miro ska köpa vantar.','Säger farmor något om att köpa? Vad gör hon med kragen?']],
    ['Vad brukar man fråga någon som ska resa bort?','Titta på vad farmor gör med Miros krage.'],
    'Frågan om vantar är ett sätt att visa omtanke. Det hon menar men inte säger kallas undertext.', { figure:AVSKED }),
  V('Vad betyder undertext?', 'Det personen menar men inte säger',
    [['Texten under en bild i en tidning','Den kallas bildtext. Vad handlar det om i en pjäs?'],['Texten som står allra sist i en pjäs','Handlar det om var orden står? Vad ligger under orden?']],
    ['Dela ordet: under och text. Vad kan ligga under det någon säger?','Tänk dig att någon säger ”Det är lugnt” med tårar i ögonen.'],
    'Undertexten är tanken eller känslan bakom orden. Publiken förstår den genom det personen gör.'),
  V('Vem berättar i en pjäs vad personerna tänker?', 'Oftast ingen, så publiken får själv förstå det.',
    [['Alltid en berättare, som står vid sidan av scenen.','Har du sett en pjäs där ingen berättare fanns? Hur förstod du då?'],['Alltid regissören, som läser upp tankarna.','Vad gör regissören: spelar med eller bestämmer hur det ska spelas?']],
    ['Vad ser och hör den som sitter i publiken?','En novell kan skriva ”hon var rädd”. Hur visar en skådespelare det?'],
    'Publiken ser vad personerna gör och hör vad de säger. Av det får den själv dra slutsatser.'),
  V('Hur vet man i en pjästext vem som pratar?', 'Namnet står före repliken.',
    [['Repliken står inom citattecken.','Hur ser det ut i scenen om hissen? Finns det citattecken?'],['Repliken står inom parentes.','Vad är det som står inom parentes i scenen om hissen?']],
    ['Titta längst till vänster på raderna.','Vad står det före varje kolon?'],
    'Namnet och ett kolon visar vem som pratar. Det som står inom parentes är scenanvisningar.', { figure:HISS }),
  V('Vilken scenanvisning visar bäst att någon är nervös?', '(Hon viker servetten, vecklar ut den och viker den igen.)',
    [['(Hon viker servetten och lägger den prydligt på bordet.)','Gör hon det en gång eller många gånger? Vad visar det?'],['(Hon är nervös för mötet och tänker på det hela tiden.)','Kan publiken se en tanke? Vad kan publiken se?']],
    ['Vad gör kroppen när man är nervös?','En scenanvisning ska gå att se. I vilken finns en rörelse som inte tar slut?'],
    'Att vika samma servett om och om igen syns på scenen och visar oro. En tanke kan publiken inte se.'),
  fast({ kind:'text', instr:'Skriv ett ord.', prompt:'Vad kallas den person som bestämmer hur en pjäs ska spelas?', answer:'regissör', accept:['regissören','Regissör','regisör','regissor'],
    hints:['Samma yrke finns när man gör film.','Ordet börjar på reg-.'],
    solution:'Regissören bestämmer tillsammans med skådespelarna hur scenen ska spelas.',
    diagnose: raw => String(raw).trim() ? 'Skådespelaren spelar och dramatikern skriver. Vem leder arbetet på scenen?' : null })
];

const T2 = [
  V('Joel säger ”Jag har haft mycket”. Vilken undertext passar bäst med det han gör?', 'Jag skäms och vet inte vad jag ska säga.',
    [['Jag är stolt över allt som jag har gjort.','Hur sitter Joel? Är det så man sitter när man är stolt?'],['Jag vill berätta allt om min vecka för dig.','Berättar Joel något mer? Åt vilket håll sitter han?']],
    ['Hur sitter Joel när han säger det?','Vad kan det betyda att man inte tittar på den man pratar med?'],
    'Joel sitter med ryggen mot Alma och svarar kort. Det visar att han undviker något, troligen för att han skäms.', { figure:HISS }),
  V('Vad betyder kexet i scenen?', 'Joel försöker bli vän igen utan att säga det.',
    [['Joel är hungrig och vill äta i lugn och ro.','Vad gör Joel med den andra halvan?'],['Joel vill visa att hissen snart är lagad.','Har kexet något med hissen att göra? Vem får den andra halvan?']],
    ['Vad gör Joel med kexet, och hur gör han det?','Han kommer ihåg vilken smak Alma tycker om. Vad säger det?'],
    'Joel delar kexet och räcker det bakåt. Det är hans sätt att säga förlåt.', { figure:HISS }),
  V('Farmor diskar en kopp som redan är ren. Vad visar det?', 'Hon vill inte att Miro ska se att hon är ledsen.',
    [['Hon tycker att Miro borde ha diskat bättre.','Säger hon något om disken? Åt vilket håll vänder hon sig?'],['Hon tänker bjuda på mer kaffe innan han går.','Finns det något i scenen som visar det? Åt vilket håll vänder hon sig?']],
    ['Varför gör man något som inte behövs?','Hon säger att tre veckor är ingenting. Stämmer det med vad hon gör?'],
    'Orden säger att allt är bra. Men hon vänder sig bort och gör något onödigt. Då förstår publiken att hon är ledsen.', { figure:AVSKED }),
  V('Vad vill Alma i början av scenen?', 'Att Joel ska förklara varför han inte har svarat',
    [['Att Joel ska laga hissen före kvällen','Säger Alma något om att laga? Vad tar hon upp i stället?'],['Att Joel ska sluta prata med henne','Vem är det som börjar tala om sms:et?']],
    ['Vad är det Alma tar upp så fort hon har tryckt på larmet?','En scen drivs av att någon vill något. Vad frågar Alma efter?'],
    'Alma pressar Joel med två repliker om sms:et. Hon vill ha en förklaring, och Joel vill slippa ge den. Det är konflikten.', { figure:HISS }),
  V('Varför passar det bra att scenen utspelar sig i en hiss som har stannat?', 'De kan inte gå ifrån varandra och måste prata.',
    [['De får lära sig hur en hiss fungerar.','Pratar de om hur hissen fungerar? Vad händer med dem där inne?'],['De har gott om plats att röra sig på.','Hur stor är en hiss? Vad händer med dem där inne?']],
    ['Vad hade Joel kunnat göra om de träffats på gatan?','Vad händer med två osams personer som inte kan gå därifrån?'],
    'I en hiss går det inte att undvika någon. Platsen tvingar fram samtalet.', { figure:HISS }),
  V('Miro ska säga repliken ”Jag är tillbaka om tre veckor” så att publiken förstår att han själv är orolig. Vilken scenanvisning passar bäst?', '(tittar på resväskan, inte på farmor)',
    [['(skrattar och kastar upp väskan på axeln)','Hur känns det att skratta och slänga en väska? Är det oro?'],['(med hög och klar röst rakt mot publiken)','Vad visar en hög, klar röst? Är det oro?']],
    ['Vad gör man med blicken när något är jobbigt?','Välj det som inte riktigt stämmer med de lugna orden.'],
    'Orden är lugna, men blicken flyr. När ord och handling inte stämmer överens märks undertexten.', { figure:AVSKED }),
  V('Vad är skillnaden mellan en akt och en scen?', 'En akt är en större del och kan innehålla flera scener.',
    [['En akt är det som sägs, och en scen är det som görs.','Vad kallas det som sägs? Handlar akt och scen om pjäsens delar?'],['En akt är för barn, och en scen är för vuxna.','Har orden med publikens ålder att göra? Tänk på en bok med delar och kapitel.']],
    ['Jämför med en bok som har delar och kapitel.','Vilken av dem är störst?'],
    'Långa pjäser delas in i akter, och varje akt kan delas in i scener. Det liknar delar och kapitel i en bok.'),
  V('Hur blir den här meningen till dramatik? ”Lea blev arg och sa att hon aldrig ville se honom igen.”', 'LEA: (slår igen boken) Gå.',
    [['LEA: Jag blev arg och ville aldrig se honom.','Säger man så till någon i ett gräl? Vad skulle Lea säga just då?'],['LEA: (är arg och vill aldrig se honom igen)','Vad säger Lea på scenen? Kan publiken se vad hon vill?']],
    ['Vad skulle publiken få höra och se?','Det ska finnas något som sägs och något som görs, här och nu.'],
    'Berättelsen förklarar känslan. I pjäsen visas den genom en handling och en kort replik.'),
  V('Två skådespelare spelar farmor olika. Den ena är sträng, den andra är öm. Kan båda ha rätt?', 'Ja, om det de gör stämmer med texten.',
    [['Nej, det finns bara ett sätt som är rätt.','Står det i texten exakt hur varje replik ska låta?'],['Ja, för texten spelar ingen roll på en scen.','Vad händer om de byter ut det som står? Vad är det de tolkar?']],
    ['Vad gör en skådespelare med en text?','Jämför med att tolka en dikt. Vad behöver en tolkning?'],
    'En scen går att tolka på flera sätt. Men tolkningen måste hålla ihop med repliker och scenanvisningar.', { figure:AVSKED })
];

const T3 = [
  V('Den sista repliken i Hissen är ”Du minns det”. Vad har förändrats sedan början?', 'Alma har slutat anklaga och börjat närma sig.',
    [['Alma har vunnit grälet och är nöjd med det.','Låter repliken som en seger? Vad är det Joel minns?'],['Alma har gett upp och vill inte prata mer.','Tar hon emot kexet eller inte? Vad säger det?']],
    ['Jämför med Almas replik ”I tre veckor?”. Hur skiljer sig tonen?','Vad gör Alma precis innan hon säger det?'],
    'Alma tar emot kexet och säger något vänligt. Problemet är inte löst, men avståndet mellan dem har minskat.', { figure:HISS }),
  V('Någon vill lägga till repliken: ”JOEL: Förlåt att jag inte svarade, jag skämdes.” Vad är risken?', 'Publiken får inte längre något att tolka.',
    [['Publiken förstår inte längre vad Joel känner.','Blir känslan mer eller mindre tydlig med den repliken?'],['Publiken tror att Joel är arg på Alma.','Låter repliken arg? Vad händer med undertexten?']],
    ['Vad händer med undertexten när den sägs högt?','Vad gör kexet onödigt?'],
    'När Joel säger allt rakt ut försvinner undertexten. Kexet säger redan förlåt, och publiken får upptäcka det själv.', { figure:HISS }),
  V('Vad gör ”(Tystnad.)” i scenen?', 'Den visar att Joel inte har något bra svar.',
    [['Den visar att skådespelarna har glömt sin text.','Står tystnaden i manus eller blir den av misstag?'],['Den visar att scenen är slut och ridån går ner.','Vad händer efter tystnaden?']],
    ['Vilken fråga har Alma just ställt?','En paus kan säga lika mycket som en replik. Vad säger den här?'],
    'Alma frågar ”I tre veckor?”. Tystnaden är Joels svar: han kan inte försvara sig.', { figure:HISS }),
  V('Avskedet ska göras om till en novell. Vad kan novellen göra som scenen inte kan?', 'Berätta direkt vad farmor tänker medan hon diskar',
    [['Visa att farmor vänder sig bort när hon talar','Kan man visa det på en scen också? Vad är omöjligt att se?'],['Låta Miro och farmor prata med varandra','Finns det samtal i pjäsen redan? Vad är omöjligt att se?']],
    ['Vad kan en publik aldrig se?','Tänk på skillnaden mellan det som syns utanpå och det som finns inuti.'],
    'En novell kan gå in i en persons huvud. På en scen måste tankarna visas genom det som sägs och görs.', { figure:AVSKED }),
  V('Farmor rättar till en krage som redan är rak. Hur fungerar detaljen?', 'Den visar att hon vill hålla kvar Miro lite till.',
    [['Den visar att hon ser dåligt och borde ha glasögon.','Finns det stöd för det i scenen? Vad gör hon med koppen sedan?'],['Den visar att hon tycker att Miro är slarvig.','Kragen är redan rak. Vad är det hon egentligen gör?']],
    ['Det finns två onödiga handlingar i scenen. Vilka?','Varför rör man vid någon som snart ska gå?'],
    'Kragen och koppen är båda onödiga att göra något åt. De visar att hon vill dra ut på stunden.', { figure:AVSKED }),
  V('En regissör vill att Hissen ska kännas komisk. Vilken ändring påverkar undertexten minst?', 'Larmet spelar glad musik medan de tiger.',
    [['Joel äter upp hela kexet själv och ler.','Vad hände med Joels försök att bli vän igen?'],['Alma skrattar åt att han inte har svarat.','Vad hände med det som Alma är sårad för?']],
    ['Vad är viktigast i scenen? Vilken ändring rör inte det?','Undertexten finns i sms:et och kexet. Vilken ändring lämnar båda ifred?'],
    'Musiken gör situationen rolig, men Alma är fortfarande sårad och Joel försöker fortfarande bli vän. De andra ändringarna tar bort konflikten eller försoningen.', { figure:HISS }),
  V('Vilken replik har tydligast undertext? Situationen: Noor har inte blivit bjuden på Leos fest.', 'NOOR: Vad roligt för er. Hoppas att det inte regnar.',
    [['NOOR: Jag är ledsen för att jag inte är bjuden.','Säger Noor precis vad hon känner? Finns det något kvar under orden?'],['NOOR: Hur många kommer på festen på lördag?','Kan det vara en vanlig fråga? Vilken replik säger en sak men menar en annan?']],
    ['I vilken replik stämmer orden inte med känslan?','Vad menar man om man önskar någon tur på ett lite kallt sätt?'],
    'Orden är artiga, men de låter kyliga i situationen. Läsaren förstår att Noor är sårad utan att hon säger det.'),
  V('Varför står det oftast bara lite i scenanvisningarna?', 'Skådespelare och regissör ska få göra sin tolkning.',
    [['Publiken ska inte hinna läsa så mycket under pjäsen.','Får publiken läsa scenanvisningarna? Vilka är de skrivna för?'],['Författaren har inte bestämt vad pjäsen handlar om.','Vet författaren vad som händer i scenen? Vad lämnas åt andra?']],
    ['Vilka läser scenanvisningarna?','Tänk på att samma pjäs kan spelas på många sätt.'],
    'En pjäs blir färdig först när den spelas. Därför lämnar författaren ofta plats för andras tolkning.'),
  V('Vilken konflikt driver Avskedet?', 'Farmor vill inte visa att hon är ledsen, men det märks.',
    [['Farmor vill att Miro ska diska, men han vägrar.','Ber farmor Miro att diska? Vem är det som diskar?'],['Farmor vill följa med på resan, men får inte.','Säger farmor något om att följa med? Vad försöker hon dölja?']],
    ['Grälar de? Eller finns konflikten inuti någon?','Jämför det farmor säger med det hon gör.'],
    'Det är en inre konflikt. Farmor säger att tre veckor är ingenting, men hennes händer visar något annat.', { figure:AVSKED })
];

/* ---------- Ny del: Författare och deras tid (svenska-ak9-forfattare-och-tid) ---------- */
const LINJE = FIG.lastext('Sex verk och deras tid', [
  '1856: Hertha av Fredrika Bremer, Sverige. Ogifta kvinnor var oftast omyndiga hela livet.',
  '1879: Ett dockhem av Henrik Ibsen, Norge. I ett äktenskap var det mannen som bestämde över pengarna.',
  '1906: Nils Holgerssons underbara resa av Selma Lagerlöf, Sverige. Folkskolan ville ha en ny läsebok om landet.',
  '1940: Kallocain av Karin Boye, Sverige. Andra världskriget pågick, och flera länder i Europa var diktaturer.',
  '1945: Pippi Långstrump av Astrid Lindgren, Sverige. Barn skulle lyda, och aga var vanligt.',
  '1958: Allt går sönder av Chinua Achebe, Nigeria. Landet var fortfarande en brittisk koloni.'
]);
const HERTHA = FIG.lastext('Hertha och lagen', [
  'I mitten av 1800-talet diskuterade man i Sverige om ogifta kvinnor skulle få bestämma över sig själva. 1856 gav Fredrika Bremer ut romanen Hertha, om en kvinna som kämpar för frihet.',
  'Boken väckte stark debatt. 1858 beslutade riksdagen att ogifta kvinnor över 25 år kunde ansöka om att bli myndiga. 1863 behövde de inte längre ansöka.'
]);
const PIPPI = FIG.lastext('Pippi får kritik', [
  'Pippi Långstrump kom ut 1945. Många barn älskade den starka flickan som bestämde själv. Men 1946 kritiserade en professor boken hårt i en tidning. Han tyckte att Pippi betedde sig onormalt.',
  '1978 höll Astrid Lindgren ett känt tal mot våld mot barn. Året därpå blev barnaga förbjuden i Sverige.'
]);
const NILS = FIG.lastext('En bok på beställning', [
  'I början av 1900-talet ville folkskollärarnas förening ha en ny läsebok. Den skulle lära barnen om Sverige. Selma Lagerlöf fick frågan.',
  'Hon lät en pojke bli liten som en tumme och flyga med vildgäss över landet. Boken använde den nya stavningen, som skolan började med 1906. År 1909 fick hon Nobelpriset i litteratur, som första kvinna.'
]);

const W1 = [
  V('Vem skrev Nils Holgerssons underbara resa?', 'Selma Lagerlöf',
    [['Astrid Lindgren','Vilken bok av Astrid Lindgren finns på tidslinjen?'],['Karin Boye','Vilken bok av Karin Boye finns på tidslinjen?']],
    ['Leta efter bokens titel på tidslinjen.','Titta vid året 1906.'],
    'Selma Lagerlöf skrev boken om Nils, som flyger över Sverige med vildgässen.', { figure:LINJE }),
  V('Vad betyder det att någon var omyndig?', 'Personen fick inte bestämma själv enligt lagen.',
    [['Personen hade ingen mun och kunde inte tala.','Ordet låter så, men vad handlar det om i lagen?'],['Personen var utvald att styra landet.','Är det mer eller mindre makt? Tänk på barn i dag, som är omyndiga.']],
    ['I dag är barn omyndiga tills de fyller 18. Vad får de inte göra själva?','Tänk på pengar och avtal.'],
    'Den som är omyndig får inte själv bestämma över till exempel pengar och avtal. Någon annan gör det.'),
  V('Vad var ovanligt med Pippi 1945?', 'Hon bestämde själv i stället för att lyda.',
    [['Hon gick i skolan varje dag.','Brukar Pippi vara i skolan? Hur skulle barn vara enligt tidslinjen?'],['Hon var den första flickan i en bok.','Hur gammal är Hertha på tidslinjen? Hur skulle barn vara på 1940-talet?']],
    ['Hur skulle barn vara på den tiden?','Jämför med hur Pippi är. Vad är tvärtom?'],
    'På 1940-talet skulle barn lyda. Pippi gör som hon vill, och det var därför hon både älskades och kritiserades.', { figure:LINJE }),
  V('Vilket verk kom ut under andra världskriget och handlar om en stat som kontrollerar allt?', 'Kallocain',
    [['Ett dockhem','När kom den ut? Var det krig då?'],['Hertha','När kom den ut? Var det krig då?']],
    ['Andra världskriget var 1939–1945.','Leta efter året 1940 på tidslinjen.'],
    'Kallocain kom ut 1940. Karin Boye hade besökt både Tyskland och Sovjetunionen, som var diktaturer.', { figure:LINJE }),
  V('Vilket land kom Chinua Achebe från?', 'Nigeria',
    [['Norge','Vilken författare på tidslinjen är från Norge?'],['Storbritannien','Storbritannien styrde landet. Men var bodde författaren?']],
    ['Leta efter Allt går sönder på tidslinjen.','Landet ligger i Västafrika.'],
    'Chinua Achebe var från Nigeria, som var en brittisk koloni när boken kom ut.', { figure:LINJE }),
  V('Vad är en dystopi?', 'En berättelse om en dålig framtid',
    [['En berättelse om en lycklig barndom','Är dystopi något ljust eller mörkt? Tänk på Kallocain.'],['En berättelse om en verklig person','Vad kallas en bok om någons liv? Tänk på Kallocain.']],
    ['Kallocain är en dystopi. Hur är samhället i den?','I en dystopi har något gått fel med samhället.'],
    'I en dystopi är framtiden sämre än nutiden. Ofta är den en varning.'),
  V('Vad är en koloni?', 'Ett land som styrs av ett annat land',
    [['Ett land som ligger på en ö','Handlar ordet om var landet ligger eller om vem som bestämmer?'],['Ett land som har vunnit ett krig','Nigeria var en koloni. Vem bestämde där före 1960?']],
    ['Nigeria var en koloni till 1960. Vilka bestämde över landet?','Tänk på ordet självständig. En koloni är inte det.'],
    'En koloni styrs av ett annat land. Nigeria styrdes av Storbritannien till 1960.'),
  () => numQ({ instr:'Skriv året.', prompt:'Vilket år kom Pippi Långstrump ut?', answer:1945, figure:LINJE,
    wrongs:[[1940,'Det året kom Kallocain. Titta på raden under.'],[1958,'Det året kom Allt går sönder. Titta på raden ovanför.'],[1906,'Det året kom boken om Nils Holgersson. Leta efter Astrid Lindgren.']],
    hints:['Leta efter Astrid Lindgren på tidslinjen.','Det var samma år som andra världskriget tog slut.'],
    solution:'Pippi Långstrump kom ut 1945.' }),
  V('Vad handlar Ett dockhem om?', 'En gift kvinna som i hemlighet har lånat pengar',
    [['En liten flicka som får ett dockskåp','Vem hade makten över pengarna i ett äktenskap 1879?'],['En dockmakare som flyttar till Norge','Titeln är en bild. Vad står det på tidslinjen om äktenskap?']],
    ['Titeln är ett bildspråk. En vuxen kvinna behandlas som en docka.','På tidslinjen står det något om pengar i äktenskap.'],
    'Nora har lånat pengar för att rädda sin sjuke man. Det fick hon inte göra utan hans tillåtelse. Till slut lämnar hon hemmet.', { figure:LINJE })
];

const W2 = [
  V('Vad har Hertha och Ett dockhem gemensamt?', 'De handlar om kvinnor som inte fick bestämma själva.',
    [['De handlar om barn som skulle lära sig geografi.','Vilket verk på tidslinjen handlar om det? Läs om 1856 och 1879.'],['De handlar om länder som styrdes av andra länder.','Vilket verk på tidslinjen handlar om det? Läs om 1856 och 1879.']],
    ['Läs om tiden vid 1856 och 1879.','Vilka saknade makt enligt båda raderna?'],
    'Hertha är ogift och Nora i Ett dockhem är gift, men ingen av dem får bestämma över sitt eget liv.', { figure:LINJE }),
  V('Hur märks tiden i boken om Nils Holgersson?', 'Den skulle lära folkskolans barn om Sverige.',
    [['Den skulle varna för krig i Europa.','Står det något om krig? Vilka beställde boken?'],['Den skulle få barn att sluta lyda.','Vilken annan bok passar det bättre på? Vilka beställde den här boken?']],
    ['Vilka ville ha boken, och varför?','Varför får Nils flyga över hela landet?'],
    'Lärarna ville ha en ny läsebok om landet. Därför flyger Nils över hela Sverige, och läsaren lär sig geografi på vägen.', { figure:NILS }),
  V('Varför kan man säga att Kallocain är en varning?', 'Den visar hur det kan gå när en stat styr allt.',
    [['Den visar hur man blandar farliga ämnen.','Boken har ett påhittat medel. Men vad är det som är farligt i berättelsen?'],['Den visar hur man vinner ett världskrig.','Kom boken ut under kriget? Vad handlar den om?']],
    ['Vad hände i Europa 1940?','I boken kan staten till och med ta reda på vad människor tänker. Vad vill författaren säga med det?'],
    'Karin Boye hade sett diktaturer på nära håll. I boken drar hon ut tanken längre: där är inte ens tankarna fria.', { figure:LINJE }),
  V('Många böcker om Afrika var skrivna av européer. Vad gjorde Chinua Achebe annorlunda?', 'Han berättade från byns håll.',
    [['Han berättade från missionärernas håll.','Vilkas håll hade många böcker redan? Vad ville Achebe ändra på?'],['Han berättade om en resa i Europa.','Var utspelar sig boken? Vems perspektiv saknades i böckerna?']],
    ['Vems perspektiv saknades i böckerna?','Boken handlar om en by i igbofolket i Nigeria. Vilka får läsaren följa?'],
    'I Allt går sönder får läsaren följa människorna i byn när kolonialmakten kommer. Det perspektivet hade ofta saknats.'),
  V('Varför blev Pippi kritiserad 1946?', 'Hon bröt mot tidens syn på hur barn skulle vara.',
    [['Hon var med i en bok som ingen ville läsa.','Vad tyckte många barn om boken?'],['Hon var med i en bok som var för gammal.','När kom boken ut, och när kom kritiken?']],
    ['Vad tyckte professorn om hur Pippi betedde sig?','Jämför Pippi med hur barn skulle vara på 1940-talet.'],
    'Barn skulle lyda, och Pippi gjorde tvärtom. Kritiken säger lika mycket om tiden som om boken.', { figure:PIPPI }),
  V('Vilken mening binder ihop verket med tiden?', 'Lagerlöf skrev om hela landet, eftersom skolan ville ha en ny läsebok.',
    [['Lagerlöf skrev boken om Nils, som är både spännande och rolig att läsa.','Säger meningen något om tiden, eller bara om boken?'],['Lagerlöf föddes 1858 och dog 1940 på Mårbacka i Värmland.','Säger meningen något om verket, eller bara om författaren?']],
    ['Meningen ska ha med både boken och något om tiden.','Leta efter ett ord som visar orsak.'],
    'Ordet ”eftersom” binder ihop verket med något som hände i tiden. De andra meningarna har bara den ena delen.', { figure:NILS }),
  V('I vilken ordning kom verken ut?', 'Hertha – Kallocain – Allt går sönder',
    [['Kallocain – Hertha – Allt går sönder','Vilket av verken är från 1800-talet?'],['Hertha – Allt går sönder – Kallocain','Vilket kom först av 1940 och 1958?']],
    ['Leta upp de tre årtalen på tidslinjen.','Börja med det som är från 1800-talet.'],
    'Hertha kom 1856, Kallocain 1940 och Allt går sönder 1958.', { instr:'Välj rätt ordning.', figure:LINJE }),
  V('Vad kan du lära dig om en tid genom att läsa kritiken mot en bok?', 'Vad människor då tyckte var rätt och fel',
    [['Hur många böcker som såldes varje år','Handlar kritik om siffror eller om åsikter?'],['Hur gammal författaren var när boken kom','Var skulle du leta efter det? Vad visar kritik i stället?']],
    ['Professorn tyckte att Pippi var onormal. Vad säger det om professorns tid?','Den som kritiserar visar också vad den själv tycker är normalt.'],
    'Kritiken visar tidens värderingar. Det som retade läsare då kan kännas självklart i dag.', { figure:PIPPI }),
  V('Vad är Ett dockhem för sorts text?', 'En pjäs',
    [['En roman','Hertha och Kallocain är romaner. Var visades Ett dockhem första gången?'],['En dikt','Skrevs den i korta rader? Var visades den första gången?']],
    ['Den spelades första gången i Köpenhamn 1879.','Vad kallas en text som är skriven för att spelas?'],
    'Ett dockhem är en pjäs. Den spelas fortfarande på scener över hela världen.')
];

const W3 = [
  V('Hertha kom 1856 och lagen ändrades 1858. Vilken slutsats är rimligast?', 'Boken var en av flera röster i en debatt som redan pågick.',
    [['Boken var orsaken, för den kom före lagen.','Räcker det att något kommer före? Vad diskuterades redan?'],['Boken hade ingen betydelse, för riksdagen bestämmer lagar.','Vad hände när boken kom ut? Kan en debatt påverka dem som bestämmer?']],
    ['Läs den första meningen. När började diskussionen?','Att något händer efteråt visar inte vad det beror på.'],
    'Frågan diskuterades redan innan boken kom. Boken väckte debatt och kan ha hjälpt till, men den gjorde det inte ensam.', { figure:HERTHA }),
  V('Någon skriver: ”Astrid Lindgren förbjöd barnaga i Sverige.” Hur blir meningen mer korrekt?', 'Hon talade mot våld mot barn 1978, och 1979 ändrades lagen.',
    [['Hon skrev lagen 1979, efter att ha hållit ett tal om Pippi.','Kan en författare skriva en lag? Vad handlade talet om?'],['Hon förbjöd aga i sina böcker redan 1945, långt före lagen.','Kan man förbjuda något i en bok? Vem beslutar om lagar?']],
    ['Vem beslutar om lagar i Sverige?','Vad kan man säga säkert, och vad vore att lägga till något?'],
    'Den säkra versionen säger vad som hände och när. Den påstår inte att en person ensam ändrade lagen.', { figure:PIPPI }),
  V('Fyra av de sex författarna på tidslinjen är från Sverige. Vad betyder det för bilden vi får?', 'Vi ser mest den svenska historien och missar mycket annat.',
    [['Vi ser att de bästa böckerna alltid är svenska.','Visar ett urval vilka som är bäst, eller vilka någon har valt?'],['Vi ser att det bara fanns två författare i andra länder.','Kan sex exempel visa hur många som finns?']],
    ['Vem har valt ut de sex?','Vilka delar av världen finns inte med?'],
    'Ett urval styr vad vi får se. Med andra författare hade tidslinjen berättat en annan historia.', { figure:LINJE }),
  V('Chinua Achebe skrev på engelska. Vilket är det starkaste skälet för det valet?', 'Fler kunde läsa boken, även utanför Nigeria.',
    [['Engelska är ett vackrare språk än igbo.','Går det att visa att ett språk är vackrare? Vad fick språkvalet för följd?'],['Han kunde inte något annat språk än engelska.','Han växte upp i en igbofamilj. Vad fick språkvalet för följd?']],
    ['Vilka ville han nå?','Vem behövde få höra berättelsen från byns håll?'],
    'Med engelskan nådde han läsare i många länder, också dem som hade läst européers böcker om Afrika.'),
  V('Vad är den bästa invändningen mot att skriva på kolonialmaktens språk?', 'Den som bara kan sitt eget språk blir utan boken.',
    [['Den som läser på engelska tycker alltid sämre om boken.','Finns det något som visar det? Vilka kan inte läsa boken alls?'],['Den som skriver på engelska måste flytta till England.','Måste man det? Vilka kan inte läsa boken alls?']],
    ['Vilka i byn skulle kunna läsa boken på engelska?','Tänk på vem som får tillgång till en berättelse och vem som inte får det.'],
    'Valet gav många läsare i världen men kunde stänga ute en del av dem som boken handlar om. Båda sidorna är rimliga.'),
  V('Vad skiljer Kallocain från de fem andra verken på tidslinjen?', 'Den visar sin egen tid genom en påhittad framtid.',
    [['Den är den enda som har med tiden att göra.','Hur är det med Hertha eller Pippi? Påverkades de av sin tid?'],['Den är den enda som är skriven av en kvinna.','Vilka andra på tidslinjen är kvinnor?']],
    ['När utspelar sig berättelsen?','En dystopi handlar om framtiden. Men vad handlar den egentligen om?'],
    'Kallocain utspelar sig i framtiden men handlar om diktaturerna på 1930- och 1940-talet.', { figure:LINJE }),
  V('Vilken fråga hjälper dig mest att koppla ett verk till sin tid?', 'Vad fick människor inte göra då, och hur märks det i boken?',
    [['Hur många sidor har boken, och hur lång tid tar den att läsa?','Säger sidantalet något om tiden då boken skrevs?'],['Vad tycker jag om boken, och vill jag läsa en till?','Säger din åsikt något om tiden då boken skrevs?']],
    ['Vilken fråga har två delar: en om tiden och en om boken?','Tänk på Hertha, Nora och Pippi. Vad har de gemensamt?'],
    'Frågan söker både i tiden och i verket. Många betydelsefulla böcker handlar om just det som inte var tillåtet.'),
  V('Selma Lagerlöf fick i uppdrag att skriva en läsebok. Vilket påstående har stöd i texten?', 'En beställd bok kan också bli stor litteratur.',
    [['En beställd bok blir alltid tråkig att läsa.','Hur gick det för boken och författaren?'],['En beställd bok måste handla om fåglar.','Var det fåglar som lärarna bad om?']],
    ['Vad hände 1909?','Jämför uppdraget med hur boken blev.'],
    'Boken skrevs för skolan men blev läst långt utanför den. Tre år efter att den första delen kom ut fick Selma Lagerlöf Nobelpriset.', { figure:NILS }),
  V('En elev läser Hertha i dag och tycker att boken är onödig, för kvinnor får ju bestämma själva. Vilket svar är bäst?', 'Boken visar att det inte alltid har varit självklart.',
    [['Boken visar att ingenting har ändrats sedan dess.','Stämmer det med vad som hände 1858 och 1863?'],['Boken måste läsas, för den är gammal.','Räcker ålder som skäl? Vad kan boken visa?']],
    ['Varför är det självklart i dag? Var det självklart 1856?','Vad kan en gammal bok visa som en ny inte kan?'],
    'Den som läser äldre böcker ser att rättigheter har vuxit fram. Någon fick kämpa för det som är självklart i dag.', { figure:HERTHA })
];

omrade({ arskurs:'9', amne:'svenska', omrade:'texter', namn:'Texter',
  vadKanDu:[
    { del:'svenska-ak9-berattartekniker', spar:1, uppgift:B1[3] },
    { del:'svenska-ak9-litteratur-forr-och-nu', spar:1, uppgift:L1[1] },
    { del:'svenska-ak9-drama-och-teater', spar:1, uppgift:T1[1] },
    { del:'svenska-ak9-forfattare-och-tid', spar:1, uppgift:W1[3] },
    { del:'svenska-ak9-berattartekniker', spar:2, uppgift:B2[7] },
    { del:'svenska-ak9-litteratur-forr-och-nu', spar:2, uppgift:L2[1] },
    { del:'svenska-ak9-drama-och-teater', spar:2, uppgift:T2[2] },
    { del:'svenska-ak9-forfattare-och-tid', spar:3, uppgift:W3[0] }
  ],
  delar:{
'svenska-ak9-berattartekniker': {
  titel:'Berättartekniker',
  forklaring:[
    'Berättartekniker är val som författaren gör för att styra vad läsaren vet, känner och förstår.',
    'En [[tillbakablick]] hoppar bakåt i tiden. Den förklarar ofta varför en person gör som den gör.',
    '[[Perspektivet|perspektiv]] avgör genom vems ögon vi ser. En [[jag-berättare]] vet bara det den själv ser och tänker, så läsaren kan tro fel tillsammans med berättaren.',
    'En [[symbol]] är en sak som står för något mer. Ofta kommer saken tillbaka och förändras. När du [[tolkar|tolka]] en symbol behöver du ett [[belägg]] ur texten.',
    'I en [[parallellhandling]] växlar berättelsen mellan två händelser som pågår samtidigt. Då kan läsaren veta mer än personerna, och det blir ofta spännande.'
  ],
  exempel:{ titel:'Exempel: Tre tekniker i en mycket kort berättelse', steg:[
    'Berättelsen: ”Jag stannade vid bron. I trean hade jag vänt just här. Hiba stod på andra sidan med armarna i kors, säkert arg. – Jag väntar gärna, ropade Hiba. Jag gick över.”',
    'Tillbakablick: ”I trean hade jag vänt just här” förklarar varför jaget stannar.',
    'Perspektiv: Jaget tror att Hiba är arg, och då tror vi det också. Sedan visar repliken något annat.',
    'Symbol: Bron kan stå för att våga. Belägg: i trean vände jaget, men nu går jaget över.'] },
  ord:{
    'tillbakablick':'När berättelsen hoppar bakåt i tiden.',
    'perspektiv':'Genom vems ögon vi ser det som händer.',
    'jag-berättare':'Den som berättar är med i berättelsen och säger jag.',
    'symbol':'En sak som står för något mer än sig själv.',
    'tolka':'Att fundera ut vad något betyder.',
    'belägg':'Ett ställe i texten som visar att tolkningen stämmer.',
    'parallellhandling':'När berättelsen växlar mellan två händelser som pågår samtidigt.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'Läs berättelsen och skriv en kort analys på 5–8 meningar: Vad kan lampan stå för, och hur hänger den ihop med det berättelsen handlar om på djupet?\n\nVarje kväll klockan sju tändes en gul lampa i bibliotekets fönster, mitt emot Elins rum. Elin hade bott i huset i tre månader. Lägenheten var så tyst att kylskåpet hördes.\nEn kväll förblev fönstret mörkt. Dagen därpå gick Elin in på biblioteket för första gången.\n– Lampan var släckt i går, sa Elin.\n– Ingen annan på gatan har märkt det, sa bibliotekarien och räckte fram en ny glödlampa.\nElin skruvade i den. Klockan sju satt Elin själv i det gula ljuset, bland de andra i läsecirkeln. När Elin kom hem surrade kylskåpet som vanligt. Men det kändes inte lika tyst längre.',
    checklista:['Skriver du vad lampan kan stå för?','Skriver du vad berättelsen handlar om på djupet?','Har du med minst två belägg eller citat ur texten?','Förklarar du vad beläggen visar?','Använder du ord som visar att du tolkar, till exempel ”det kan betyda” eller ”det visar att”?'],
    exempel:'Lampan kan stå för … Det märks när …',
    modell:{
      1:'Lampan kan stå för gemenskap. I början är Elin ensam. Det märks på att lägenheten är ”så tyst att kylskåpet hördes”. Det visar att ingen pratar med Elin där. I slutet sitter Elin ”bland de andra i läsecirkeln”. Det visar att Elin har fått sällskap. Berättelsen handlar om att våga ta kontakt.',
      2:'Berättelsen handlar på djupet om ensamhet och om att hitta gemenskap. Lampan kan stå för den gemenskap som Elin saknar. I början ser Elin den bara från sitt rum, och det kan betyda att Elin står utanför. När lampan slocknar går Elin in på biblioteket ”för första gången”. Det visar att lampan har blivit viktig för Elin. I slutet sitter Elin i ljuset med andra. Kylskåpet surrar fortfarande, men tystnaden känns annorlunda, eftersom Elin inte är lika ensam.',
      3:'På ytan handlar berättelsen om en trasig glödlampa, men på djupet handlar den om att se och bli sedd. Lampan kan stå för kontakten mellan människor som inte känner varandra. Bibliotekarien säger att ”ingen annan på gatan har märkt det”, och det visar att Elins uppmärksamhet är ovanlig. Elin, som själv kan känna sig osedd i den tysta lägenheten, är den som ser. Platsen är också viktig: först tittar Elin på ljuset utifrån, sedan sitter Elin ”själv i det gula ljuset”. Det kan betyda att Elin har gått från att titta på till att vara med. Slutet stöder tolkningen, för kylskåpet låter som förut men tystnaden känns inte likadan. Man kan också tolka lampan som mod, men jag tycker att läsecirkeln gör kontakten viktigast.'
    }
  }
},
'svenska-ak9-drama-och-teater': {
  titel:'Drama och teater',
  forklaring:[
    'En [[pjäs]] är skriven för att spelas. Oftast finns det ingen berättare som säger vad personerna tänker. Publiken får förstå det själv.',
    'Det en person säger kallas [[replik]]. Namnet står före. En [[scenanvisning]] berättar vad personerna gör eller hur scenen ser ut. Den står ofta inom parentes och läses inte högt för publiken.',
    'Ofta säger personerna en sak men menar en annan. Det som ligger under orden kallas [[undertext]]. Leta efter ställen där orden inte stämmer med det personen gör.',
    'En scen drivs framåt av en [[konflikt]]: personerna vill olika saker, eller någon försöker dölja något. En [[regissör]] bestämmer hur pjäsen ska spelas, så samma scen kan bli på många sätt.'
  ],
  exempel:{ titel:'Exempel: Hitta undertexten', steg:[
    'Scenen: SAGA: (lägger ner telefonen) Det var ingen. Ska vi äta?',
    'Repliken: Saga säger att det inte var någon.',
    'Scenanvisningen: Hon lägger ner telefonen. Någon har alltså ringt eller skrivit.',
    'Stämmer det överens? Nej. Och hon byter ämne snabbt.',
    'Undertext: Jag vill inte prata om vem det var.'] },
  ord:{
    'pjäs':'En text som är skriven för att spelas.',
    'replik':'Det en person säger på scenen.',
    'scenanvisning':'Text som berättar vad personerna gör eller hur scenen ser ut.',
    'undertext':'Det personen menar men inte säger.',
    'konflikt':'När personer vill olika saker, eller när någon kämpar med sig själv.',
    'regissör':'Den som bestämmer hur en pjäs ska spelas.'
  },
  antal:8,
  spar:{ 1:T1, 2:T2, 3:T3 },
  skriv:{
    uppgift:'Skriv en kort scen med 6–10 repliker. Situationen: Två vänner sitter på en bänk och väntar på en buss. En av dem har en hemlighet men säger det inte rakt ut. Hitta på personerna.',
    checklista:['Står namnet före varje replik?','Har du med minst två scenanvisningar?','Går det du skriver inom parentes att se eller höra på en scen?','Finns det en undertext, något som inte sägs rakt ut?','Vill personerna något?'],
    exempel:'(TILDE och ISAK sitter på en bänk. TILDE tittar på tidtabellen för tredje gången.)',
    modell:{
      1:'(TILDE och ISAK sitter på en bänk.)\nISAK: Bussen är sen.\nTILDE: Mm.\nISAK: Vad är det?\nTILDE: Inget. (Hon knyter skorna, fast de redan är knutna.)\nISAK: Du kan berätta.\nTILDE: Där kommer bussen.',
      2:'(TILDE och ISAK sitter på en bänk. ISAK bläddrar i sin mobil.)\nISAK: På lördag, då. Vem står i mål?\nTILDE: (tittar på vägen) Det löser sig.\nISAK: Det är ju du som står i mål.\nTILDE: Vera är bra.\nISAK: (sänker mobilen) Vera är reserv.\nTILDE: Inte så länge till, kanske.\n(Tystnad.)\nISAK: Har du sagt det till tränaren?\nTILDE: Bussen är sen i dag.',
      3:'(En bänk i regn. ISAK håller ett paraply över dem båda. TILDE sitter lite för långt bort, så att ena axeln blir våt.)\nISAK: Du blir blöt.\nTILDE: Det gör inget.\nISAK: Du brukar klaga på regn.\nTILDE: Brukar jag? (Hon tar av sig lagets halsduk och viker den noga.) Det ska visst bli sol i helgen.\nISAK: Bra. Då spelar vi på gräs.\nTILDE: Ni spelar alltid bra på gräs.\n(ISAK ser på halsduken, sedan på TILDE.)\nISAK: Ni?\nTILDE: (lägger halsduken i hans knä) Den är ren. Jag tvättade den i går.\n(Han flyttar paraplyet så att det täcker hela henne. Hans egen axel blir våt.)'
    }
  }
},
'svenska-ak9-litteratur-forr-och-nu': {
  titel:'Litteratur förr och nu',
  forklaring:[
    'En text speglar den tid då den skrevs. Något som avslöjar tiden kallas en [[tidsmarkör]].',
    'Titta på fyra saker: saker och teknik, arbete och samhälle, språket och hur människor beskrivs. Bakom beskrivningarna finns [[värderingar]] från textens egen tid.',
    'I äldre skriven svenska fick verben en egen form när det var flera: jag gick, men de gingo. I dag skriver vi likadant för alla. Stavningen har också ändrats, till exempel hvad och vad.',
    'En del är likt trots att tiden har gått, till exempel ett [[tema]] som att vara ny. Det är [[tidlöst|tidlös]]. När du [[jämför|jämföra]] texter tar du med både det som är likt och det som skiljer.'
  ],
  exempel:{ titel:'Exempel: Jämför två meningar', steg:[
    'Äldre stil: ”Pigorna buro in ved och väntade på bref hemifrån.”',
    'I dag: ”De som sommarjobbade bar in stolar och väntade på sms hemifrån.”',
    'Skillnader: ordet ”pigorna” visar en äldre tid, och ”sms” visar vår. ”Buro” och ”bref” är äldre språk.',
    'Likhet: i båda arbetar man borta och väntar på en hälsning hemifrån. Den längtan är tidlös.'] },
  ord:{
    'tidsmarkör':'Något i en text som visar när den skrevs, till exempel en sak eller ett ord.',
    'värderingar':'Vad människor tycker är rätt, viktigt och normalt.',
    'tema':'Vad texten egentligen handlar om, en tanke om livet.',
    'tidlös':'Något som passar i alla tider.',
    'jämföra':'Att visa vad som är likt och vad som skiljer.'
  },
  antal:8,
  spar:{ 1:L1, 2:L2, 3:L3 },
  skriv:{
    uppgift:'Jämför de två texterna på 5–8 meningar. Hur syns tiden, och vad är tidlöst?\n\nUr Hemsöborna av August Strindberg (1887):\n”Och så kommo de äntligen i båt, men Carlsson ville styra, och det kunde han inte, för han hade aldrig sett en råseglare förr, och därför skrek han, att de skulle hissa focken, som inte fanns.”\n(råseglare = båt med fyrkantigt segel, fock = ett segel längst fram)\n\nFörsta dagen i köket (skriven i dag):\n– Kan du starta ugnen? frågade kocken.\n– Ugnar kan jag allt om, sa Samir och tryckte på den största knappen. Diskmaskinen började brusa. På skärmen ovanför bänken blinkade den första beställningen.',
    checklista:['Har du med minst en tidsmarkör från varje text?','Tar du upp både något som är likt och något som skiljer?','Har du med minst ett kort citat?','Använder du ord som både, men och däremot?','Skriver du vad som är tidlöst?'],
    exempel:'I texten från 1887 syns tiden i … I den nya texten finns däremot …',
    modell:{
      1:'I texten från 1887 seglar man en råseglare. I den nya texten finns däremot en diskmaskin och en skärm. Språket är också olika. I den gamla texten står det ”kommo”, men i dag skriver vi ”kom”. Både Carlsson och Samir vill visa att de kan, men det blir fel. Att vilja verka duktig är tidlöst.',
      2:'Tiden syns på flera sätt i texterna. I Hemsöborna är det segelbåten som är tidsmarkör, och i den nya texten är det skärmen med beställningen. Språket skiljer sig också. Strindberg skriver ”kommo de äntligen i båt”, men i dag skriver vi ”kom”. Den gamla meningen är dessutom mycket lång, medan den nya texten har korta repliker. Det som är likt är att både Carlsson och Samir tar på sig något de inte kan. Den känslan är tidlös, för alla är nya någon gång.',
      3:'Texterna är skrivna med ungefär 140 års mellanrum, men de berättar nästan samma historia. Tiden syns i tekniken: råseglaren hör till 1800-talet, och skärmen i köket hör till vår tid. Den syns också i språket, till exempel i pluralformen ”kommo”. Berättarna gör däremot på olika sätt. Strindbergs berättare förklarar själv att Carlsson inte kan styra, medan den nya texten låter läsaren förstå det när diskmaskinen börjar brusa. I båda texterna kommer skrytet eller viljan först och misstaget sedan, och det är det som är komiskt. Orden om focken ”som inte fanns” är roliga än i dag. Det tidlösa är alltså inte sakerna, utan att en människa hellre gör fel än erkänner att den är osäker.'
    }
  }
},
'svenska-ak9-forfattare-och-tid': {
  titel:'Författare och deras tid',
  forklaring:[
    'Alla författare lever i en viss tid. Lagar, krig, skola och synen på människor påverkar vad de skriver om. Det kallas författarens [[samtid]].',
    'Fredrika Bremer skrev Hertha (1856) när ogifta kvinnor oftast var [[omyndiga|omyndig]]. Henrik Ibsen skrev pjäsen Ett dockhem (1879) om en gift kvinna som i hemlighet har lånat pengar. Selma Lagerlöf fick i uppdrag att skriva en läsebok, och det blev Nils Holgersson (1906–1907).',
    'Karin Boye skrev [[dystopin|dystopi]] Kallocain (1940) under andra världskriget. Astrid Lindgren skrev Pippi Långstrump (1945) när barn skulle lyda. Chinua Achebe skrev Allt går sönder (1958) när Nigeria var en brittisk [[koloni]].',
    'En bok kan väcka [[debatt]] och få fler att se ett problem. Men var försiktig: att något händer efter en bok betyder inte att det beror på boken.'
  ],
  exempel:{ titel:'Exempel: Koppla ett verk till sin tid', steg:[
    'Välj ett verk: Pippi Långstrump av Astrid Lindgren, 1945.',
    'Så var tiden: Barn skulle lyda, och aga var vanligt.',
    'Det märks i boken: Pippi bor ensam, är starkast i världen och bestämmer själv.',
    'Så hände efteråt: Många barn älskade boken, men en professor kritiserade den 1946.',
    'Bind ihop: Pippi är tvärtemot hur barn skulle vara. Därför blev hon både älskad och kritiserad.'] },
  ord:{
    'samtid':'Den tid som någon lever i.',
    'omyndig':'Den som inte får bestämma själv enligt lagen.',
    'dystopi':'En berättelse om en dålig framtid, ofta som en varning.',
    'koloni':'Ett land som styrs av ett annat land.',
    'debatt':'När många diskuterar en fråga offentligt.'
  },
  antal:8,
  spar:{ 1:W1, 2:W2, 3:W3 },
  skriv:{
    uppgift:'Välj ett av verken och skriv 5–8 meningar om hur det hänger ihop med sin tid.\n\nHertha av Fredrika Bremer (1856): En kvinna kämpar för frihet. Ogifta kvinnor var oftast omyndiga hela livet. 1858 beslutade riksdagen att de kunde ansöka om att bli myndiga.\n\nKallocain av Karin Boye (1940): En kemist uppfinner ett medel som avslöjar människors tankar. Staten kontrollerar allt. Andra världskriget pågick. Karin Boye hade besökt Tyskland och Sovjetunionen, som var diktaturer.\n\nAllt går sönder av Chinua Achebe (1958): En by i Nigeria förändras när brittiska missionärer och makthavare kommer. Nigeria var en koloni till 1960. Många böcker om Afrika var skrivna av européer.',
    checklista:['Har du med författare, titel och år?','Berättar du hur det var på den tiden?','Visar du hur tiden märks i verket?','Använder du ord som eftersom, därför eller samtidigt?','Är du försiktig med att säga vad boken ledde till?'],
    exempel:'Kallocain kom ut 1940. Då var det krig, och …',
    modell:{
      1:'Jag väljer Kallocain av Karin Boye. Den kom ut 1940. Då var det krig i Europa, och flera länder var diktaturer. I boken kontrollerar staten allt. Ett medel gör att människor avslöjar sina tankar. Boken är en varning.',
      2:'Allt går sönder av Chinua Achebe kom ut 1958. Då var Nigeria fortfarande en brittisk koloni. Många böcker om Afrika var skrivna av européer, och därför saknades ofta afrikanernas eget perspektiv. Achebe berättar i stället om en by i Nigeria. Läsaren får se vad som händer när missionärer och makthavare kommer dit. På så sätt märks tiden både i det boken handlar om och i hur den berättar.',
      3:'Fredrika Bremers Hertha från 1856 handlar om en kvinna som kämpar för frihet. Det var inget ämne som kom ur tomma intet. Ogifta kvinnor var oftast omyndiga hela livet, och frågan diskuterades redan i Sverige. Romanen gav problemet ett ansikte: läsaren följer en människa och inte en paragraf. Två år senare ändrades lagen. Det är frestande att säga att boken gjorde det, men den var en av flera röster i debatten. Kanske var det bokens viktigaste uppgift att få fler att bry sig. Samtidigt visar boken i dag att rätten att bestämma själv är något som kvinnor har fått kämpa för.'
    }
  }
}
  }
});

})();
/* === SLUT: texter === */

/* === OMRÅDE: sprakbruk === */
/* === OMRÅDE: sprakbruk (svenska åk 9) === */
/* Fakta är kontrollerade i december 2026: stavningen 1906 och verbens pluralformer (Uppsala universitet, SVT/Språktidningen),
   du-reformen (SVT, Institutet för språk och folkminnen), SAOL (Göteborgs universitet), språklagen 14 § (2009:600),
   flerspråkighet (Skolverket). Dagboken och personerna är skrivna för övningarna. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });

/* ---------- Del 1: Språket förändras (svenska-ak9-spraket-forandras) ---------- */
const DAGBOK = FIG.lastext('Så kunde en dagbok låta 1895 (skriven för den här övningen)', [
  'I dag voro vi vid sjön. Vi hafva badat hela eftermiddagen. Karin, som icke kan simma, satt på bryggan och skref ett bref.',
  'Hvem kom då gående? Jo, Herr Doktorn! Mor frågade, om Herr Doktorn ville ha saft.'
]);
const TRE = FIG.lastext('Tre förändringar', [
  'År 1906 beslutade regeringen om en ny stavning i skolan. ”Hvad” blev ”vad”, ”bref” blev ”brev” och ”godt” blev ”gott”.',
  'Verben hade förr egna former i plural: ”vi äro”, ”de gingo”. I vardagligt tal hade de flesta slutat med dem långt innan de försvann ur tidningarna. År 1945 slutade nyhetsbyrån TT att använda formerna.',
  'Omkring 1970 började nästan alla säga ”du” till varandra. Tidigare användes ofta titlar, som ”Herr Doktorn”. Bytet kallas du-reformen, men ingen lag bestämde det.'
]);
const SAOL = FIG.lastext('Ordlistan som följer med sin tid', [
  'Svenska Akademiens ordlista, SAOL, kom ut första gången 1874. Den visar hur svenska ord stavas och böjs.',
  'Den femtonde upplagan kom i januari 2026. Den fick omkring 2 800 nya ord, till exempel ”laddbox”, ”klickbete” och ”QR-kod”. Omkring 1 500 ord togs bort.',
  'SAOL beskriver i första hand den svenska som används i dag. Nya ord läggs in, och föråldrade ord tas bort.'
]);

const S1 = [
  fast({ kind:'text', instr:'Skriv ett ord.', prompt:'Hur skriver vi ordet ”Hvem” i dag?', answer:'vem', accept:['Vem'], figure:DAGBOK,
    hints:['Läs ordet högt. Vilken bokstav hörs inte?','Jämför med ”hvad”, som blev ”vad”. Vad har hänt i början av ordet?'],
    solution:'”Hvem” blev ”vem”. Uttalet är detsamma. Det är bara stavningen som har ändrats.',
    diagnose: raw => String(raw).trim() ? 'Läs meningen högt. Vilken bokstav i början av ordet behövs inte i dag?' : null }),
  V('Förr skrev man ”hvit”. I dag skriver vi ”vit”. Vad har ändrats?', 'stavningen',
    [['betydelsen','Är det samma färg i båda orden?'],
     ['böjningen','Är det en annan form av ordet, som ”vitt” eller ”vita”?']],
    ['Låter ordet annorlunda, eller ser det bara annorlunda ut?','Vad är det som är borta: en bokstav eller en ändelse?'],
    'Ordet låter likadant och betyder samma sak. Bara stavningen är ny.'),
  V('Förr skrev man ”vi äro”. I dag skriver vi ”vi är”. Vad har ändrats?', 'böjningen',
    [['betydelsen','Betyder meningen något annat i dag?'],
     ['tilltalet','Talar meningen till någon med ”du” eller med en titel?']],
    ['Säger vi ordet på ett annat sätt i dag, eller stavar vi det bara annorlunda?','Verbet har fått en annan form. Vad kallas det när ett ord har olika former?'],
    '”Äro” var verbets pluralform. I dag har verbet samma form för en och för flera: jag är, vi är.'),
  V('Vilket ord i dagboken har bytts ut mot ett helt annat ord i dag?', 'icke',
    [['bref','Säg ordet högt. Hur stavar vi samma ord i dag?'],
     ['skref','Säg ordet högt. Hur stavar vi samma ord i dag?']],
    ['Vilka av orden låter likadant i dag, fast de stavas annorlunda?','Skriv meningen på dagens svenska. Var behöver du ett nytt ord?'],
    'I dag säger vi oftast ”inte” i stället för ”icke”. De andra två har bara fått ny stavning.', { figure:DAGBOK }),
  V('Mor i dagboken använder en titel. Hur skulle frågan oftast låta i dag?', 'Vill du ha saft?',
    [['Vill Herr Doktorn ha saft?','Så talar mor i dagboken. Vad ändrades omkring 1970?'],
     ['Önskar Ni saft, Doktorn?','Finns det fortfarande en titel i frågan?']],
    ['Vad säger de flesta till en läkare i dag?','Leta efter frågan utan titel.'],
    'Efter du-reformen säger nästan alla ”du” till varandra. Det som har ändrats är tilltalet.', { figure:DAGBOK }),
  V('”Rolig” betydde förr lugn. I vilket ord finns den gamla betydelsen kvar?', 'orolig',
    [['roligast','Betyder det ordet mest lugn eller mest kul i dag?'],
     ['rolighet','Betyder en rolighet ett skämt eller ett lugn i dag?']],
    ['Vilket ord betyder att någon inte är lugn?','Tänk på uttrycket ”i lugn och ro”.'],
    'Den som är orolig saknar ro. Ordet betyder inte ”tråkig”, och det visar att ”rolig” en gång betydde lugn.'),
  V('Orden ”mejl” och ”dejt” har svenskan lånat från samma språk. Vilket?', 'engelska',
    [['franska','Från franskan kommer till exempel ”paraply”. Hur stavas ”mail” och ”date” på originalspråket?'],
     ['finska','Från finskan kommer till exempel ”pojke”. Vilket språk har orden ”mail” och ”date”?']],
    ['Vilket språk möter du ofta i spel, film och på nätet?','Säg orden högt och tänk på hur de kan ha stavats från början.'],
    '”Mail” och ”date” är engelska ord. I svenskan har de fått en stavning som passar uttalet.'),
  V('Vad kan du få veta i SAOL enligt texten?', 'hur ett ord stavas och böjs',
    [['vem som hittade på ett ord','Läs det första stycket. Vad visar ordlistan?'],
     ['vilka ord som är förbjudna','Står det något om förbud i texten?']],
    ['När brukar man slå upp ett ord i en ordlista?','Svaret finns i det första stycket.'],
    'SAOL visar stavning och böjning för de ord som används i dag.', { figure:SAOL }),
  V('Varför kom ordet ”laddbox” in i svenskan?', 'En ny sak behövde ett namn.',
    [['En gammal stavning ändrades.','Fanns ordet förr med en annan stavning?'],
     ['En titel slutade att användas.','Är ”laddbox” något man kallar en person?']],
    ['Fanns det elbilar att ladda på 1950-talets parkeringar?','Vad kom först: saken eller ordet?'],
    'När något nytt uppfinns behövs ett ord för det. Det är en vanlig orsak till att språket förändras.')
];

const S2 = [
  V('”Barnen gingo hem.” Hur skriver vi meningen i dag?', 'Barnen gick hem.',
    [['Barnen går hem.','Händer det nu eller har det hänt? Vilken tid är ”gingo”?'],
     ['Barnen har gått hem.','Är det ett eller två verb i den gamla meningen?']],
    ['Är det nutid eller dåtid i den gamla meningen?','Sätt in ”jag” i stället för ”barnen”. Vilken form av verbet blir det i dåtid?'],
    '”Gingo” var pluralformen av ”gick”. I dag har vi samma form för en och för flera.'),
  V('”I dag voro vi vid sjön” skrivs nu ”I dag var vi vid sjön”. Vilken sorts förändring är det?', 'böjning: pluralformen har försvunnit',
    [['stavning: en bokstav har bytts ut','Låter orden likadant när du säger dem högt?'],
     ['betydelse: ordet betyder något annat','Var de vid sjön i båda meningarna?']],
    ['Säg ”voro” och ”var” högt. Är det bara bokstäverna som skiljer?','Hur många personer handlar meningen om?'],
    '”Voro” användes när flera personer gjorde något. Den formen finns inte kvar i vanlig svenska.', { figure:DAGBOK }),
  V('Vilken av de tre förändringarna började med ett beslut av regeringen?', 'den nya stavningen',
    [['bytet till ”du”','Vad säger texten om lagar i det sista stycket?'],
     ['de borttagna pluralformerna','Vem slutade med formerna 1945: en nyhetsbyrå eller regeringen?']],
    ['Vem låg bakom varje förändring?','Jämför hur varje förändring började: bestämde någon, eller bytte folk efter hand?'],
    'Stavningen ändrades uppifrån, genom ett beslut 1906. De andra två spred sig på andra sätt.', { figure:TRE }),
  V('Vilken orsak förklarar bäst att titlarna nästan försvann ur tilltalet?', 'Attityder: många ville tala mer jämlikt.',
    [['Lagar: det blev förbjudet att säga Ni.','Vad säger texten om lagar?'],
     ['Teknik: telefonen gjorde orden kortare.','Behöver man hoppa över en titel för att man ringer?']],
    ['Vad visar en titel om två personer som talar med varandra?','Tänk på hur samhället och människors syn på varandra ändrades.'],
    'En titel markerar avstånd. När fler ville mötas som jämlikar blev ”du” det vanliga.', { figure:TRE }),
  V('”Vilken grym konsert!” Vad har hänt med ordet ”grym”?', 'Det har fått en ny betydelse bredvid den gamla.',
    [['Det har helt förlorat sin gamla betydelse.','Vad menas med ”en grym härskare” i en historiebok?'],
     ['Det har fått en ny stavning men betyder samma.','Betyder ordet elak eller jättebra i meningen?']],
    ['Vad betyder ordet i en saga, och vad betyder det i meningen?','Kan båda betydelserna användas i dag?'],
    '”Grym” betyder fortfarande elak och hård, men sedan slutet av 1900-talet också jättebra. Sammanhanget visar vilket.'),
  V('I vilken ordning hände det här, med det äldsta först?', 'B – A – C',
    [['A – B – C','När slutade TT med pluralformerna? När kom den nya stavningen?'],
     ['B – C – A','Hör ordet ”hen” i SAOL till 1900-talet eller 2000-talet?']],
    ['Vilken förändring hör till början av 1900-talet?','Tänk på dina egna läroböcker. Vilken av händelserna är modern?'],
    'Stavningen beslutades 1906, TT slutade med pluralformerna 1945 och ”hen” kom in i SAOL 2015.',
    { instr:'Ordna händelserna.', figure:FIG.lastext(null, ['A: Nyhetsbyrån TT slutar skriva ”vi äro” och ”de gingo”.','B: Skolan får ny stavning, och ”hvad” blir ”vad”.','C: Ordet ”hen” tas in i SAOL.']) }),
  V('Engelskans ”tape” blev ”tejp” på svenska. Vad visar det om lånord?', 'De kan få en svensk stavning.',
    [['De behåller alltid sin stavning.','Stavas ordet likadant på båda språken?'],
     ['De får alltid en ny betydelse.','Är tejp något annat än ”tape”?']],
    ['Vad är lika och vad är olika hos ”tape” och ”tejp”?','Hur skulle ”tape” låta om du läste det som ett svenskt ord?'],
    'Ordet betyder samma sak men stavas så som svenskar säger det. SAOL väljer också gärna sådan stavning, som ”sprej”.'),
  V('”Paraply” kommer från franskan och ”mejl” från engelskan. Vad visar orden tillsammans?', 'Svenskan har lånat från olika språk under olika tider.',
    [['Svenskan lånade ord förr i tiden men har slutat med det.','Vilket av orden är nytt? Vad säger det?'],
     ['Svenskan lånar bara ord som liknar svenska ord från början.','Liknar ”parapluie” något gammalt svenskt ord?']],
    ['Vilket av orden är äldst i svenskan? Hur vet du det?','Vilka språk har varit viktiga i Sverige under olika tider?'],
    'Franskan hade stort inflytande förr, och i dag lånar vi mest från engelskan. Kontakt med andra språk är en orsak till förändring.'),
  V('På danska betyder ”rolig” fortfarande lugn. På svenska betyder det kul. Vad har hänt?', 'Ordet fick en ny betydelse i svenskan men inte i danskan.',
    [['Ordet lånades in i danskan, och där blev det missförstått.','Vad betydde ordet förr på svenska? Var det svenskan eller danskan som ändrade sig?'],
     ['Orden har olika ursprung och liknar varandra av en slump.','Vad betyder ”ro” på svenska? Hör det ihop med ”lugn”?']],
    ['Vad betyder den första delen, ”ro”, på svenska?','Vilket av språken har kvar den gamla betydelsen?'],
    'Orden har samma ursprung. Sådana ord, som ser lika ut men betyder olika saker, kallas falska vänner.')
];

const S3 = [
  V('”Vi hafva badat” blir ”vi har badat” i dag. Vad har ändrats från ”hafva” till ”har”?', 'både stavningen och böjningen',
    [['bara stavningen, inte böjningen','Om bara stavningen hade ändrats hade det blivit ”vi hava”. Säger vi så?'],
     ['bara betydelsen, inte formen','Har de badat i båda meningarna?']],
    ['Gör ett steg i taget. Hur stavas ”hafva” med ny stavning?','Säger vi ”vi hava badat” i dag? Vad mer måste ändras?'],
    'Först blev ”hafva” till ”hava”: ny stavning. Sedan ersattes pluralformen ”hava” av ”har”: ny böjning.', { figure:DAGBOK }),
  V('Någon säger: ”Förr kunde folk inte stava. De skrev ju ’hvad’!” Vilket svar är bäst?', 'Det var rätt stavat då. Reglerna ändrades senare.',
    [['Det var fel redan då, men ingen brydde sig om det.','Vilken stavning lärde sig eleverna i skolan före 1906?'],
     ['Det var rätt stavat, för då uttalade alla ett h i ordet.','Vad är säkert här: att uttalet ändrades eller att reglerna gjorde det?']],
    ['Vad gällde i skolan före 1906?','Skilj på att bryta mot en regel och att följa en äldre regel.'],
    'Den som skrev ”hvad” följde sin tids regler. Rätt och fel i stavning beror på vad som är bestämt just då.'),
  V('Vilken slutsats kan du dra om du jämför de tre förändringarna?', 'Både beslut och vanliga människor förändrar språket.',
    [['Språket förändras bara när regeringen har beslutat det.','Vad säger texten om du-reformen?'],
     ['Språket i tidningar ändras alltid före språket i tal.','Var försvann pluralformerna först?']],
    ['Vem låg bakom varje förändring?','Gör en lista: beslut uppifrån eller spridning mellan människor?'],
    'Stavningen styrdes av ett beslut, men ”du” spred sig utan lag. Pluralformerna försvann ur talet före skriften.', { figure:TRE }),
  V('Ett ord har tagits bort ur SAOL. Vilken är den troligaste orsaken?', 'Ordet används knappt längre.',
    [['Ordet har blivit förbjudet att skriva.','Vad är SAOL till för enligt texten: att beskriva eller att förbjuda?'],
     ['Ordet är lånat från ett annat språk.','Vilka nya ord nämns i texten? Är alla svenska från början?']],
    ['Vilken sorts svenska beskriver SAOL?','Läs det sista stycket. Vilka ord tas bort?'],
    'SAOL beskriver dagens svenska. Man får fortfarande använda ett ord som har tagits bort, men få gör det.', { figure:SAOL }),
  V('En insändare påstår: ”Svenskan blir sämre för varje år.” Vilket bemötande är starkast?', 'Språk ändras alltid. Få vill byta tillbaka till ”vi äro”.',
    [['Språk blir alltid bättre. Alla gamla ord var ju onödiga.','Går det att bevisa att alla gamla ord var onödiga?'],
     ['Språk ändras inte. Vi talar som man gjorde på 1800-talet.','Stämmer det med dagboken från 1895?']],
    ['Vilket svar går att försvara med ett exempel?','Se upp med svar som överdriver åt andra hållet.'],
    'Svaret bygger på ett exempel som läsaren kan pröva. Förändring är inte detsamma som försämring. Man kan ändå hålla med om att äldre texter blir knepigare att läsa.'),
  V('Du vill visa att talet kan ändras före skriften. Vilket exempel ur texten passar?', 'pluralformerna av verben',
    [['den nya stavningen 1906','Hördes det i talet när ”hvad” blev ”vad”?'],
     ['ordet ”Herr Doktorn”','Säger texten något om skillnaden mellan tal och skrift där?']],
    ['I vilket stycke jämförs tal och tidningar?','Vad hade de flesta slutat att säga långt innan det försvann ur tidningarna?'],
    'I talet var formerna ovanliga långt före 1945, men i tidningarna levde de kvar.', { figure:TRE }),
  V('En elev har skrivit tre meningar. Vilken har ett sakfel?', 'Du-reformen var en ny lag.',
    [['SAOL kom ut redan på 1800-talet.','Den första upplagan kom 1874. Vilken mening säger något som inte stämmer?'],
     ['TT slopade pluralformerna 1945.','Det var då nyhetsbyrån bytte. Vilken mening säger något som inte stämmer?']],
    ['Ordet ”reform” kan lura. Betyder det alltid att någon har fattat ett beslut?','Vem bestämde att alla skulle säga ”du”?'],
    'Ingen lag låg bakom du-reformen. Den spred sig mellan människor omkring 1970.', { instr:'Hitta felet.' }),
  V('I en gammal tidning står det: ”De gingo till brevlådan och voro glada.” När är texten troligen skriven?', 'på 1930-talet',
    [['på 1890-talet','Hur stavades ”brev” före 1906?'],
     ['på 1970-talet','Skrev tidningarna ”gingo” och ”voro” då?']],
    ['Titta på två saker: stavningen av ”brev” och formen av verben.','Texten är skriven efter en av förändringarna men före en annan. Vilka?'],
    '”Brev” med v visar att texten är skriven efter 1906. ”Gingo” och ”voro” visar att den troligen är skriven före 1945.'),
  V('Finns ordet ”klickbete” kvar om femtio år? Vilket resonemang är bäst underbyggt?', 'Troligen, om rubriker fortfarande lockar till klick.',
    [['Säkert, eftersom ord i SAOL aldrig tas bort.','Vad vet du om ord som har tagits bort ur SAOL?'],
     ['Nej, eftersom alla nya ord försvinner snabbt.','Finns det nya ord som har blivit kvar, till exempel ”mejl”?']],
    ['Vad gör att ett ord behövs?','Se upp med orden ”aldrig” och ”alla”.'],
    'Ett ord lever så länge vi behöver det. Resonemanget kopplar ordet till en orsak och är lagom försiktigt.')
];

/* ---------- Del 2: Språk och identitet (svenska-ak9-sprak-och-identitet) ---------- */
const SAMIRA = FIG.lastext('Samira, elektriker', [
  'Samira har vuxit upp i Skåne och arbetar i Stockholm. Med kollegorna säger Samira ”jordfelsbrytare” och ”gruppcentral”. Alla förstår direkt.',
  'Till en kund säger Samira i stället: ”Den här bryter strömmen om något blir fel.”',
  'När Samira ringer hem till sin bror hörs skånskan tydligare. Då kan en pojke bli en ”påg”.'
]);
const LIAM = FIG.lastext('Ett kort telefonsamtal', [
  'Liam ringer till ett företag för att fråga om ett sommarjobb i kundtjänst. Liam hinner säga sitt namn och två meningar.',
  '– Du låter inte som någon som passar i kundtjänst, säger personen i telefonen.',
  'Liam har skött telefonen i sin idrottsförening i två år. Det frågar ingen om.'
]);
const UNGA = FIG.lastext('Ett gemensamt sätt att tala', [
  'I stadsdelar där många språk talas har unga utvecklat ett gemensamt sätt att tala. Forskare kallar det multietniskt ungdomsspråk. Det har egna drag i uttal, ord och grammatik.',
  'Unga med olika bakgrund använder det, också de som bara talar svenska hemma. Många växlar mellan det och andra sätt att tala, beroende på vem de pratar med.'
]);
const LAG = FIG.lastext('Språklagen, med enklare ord', [
  'Den som bor i Sverige ska få möjlighet att lära sig, utveckla och använda svenska.',
  'Den som har ett annat modersmål ska också få möjlighet att utveckla och använda det.'
]);

const I1 = [
  V('Vad är en dialekt?', 'ett sätt att tala som hör till en plats',
    [['ett sätt att tala som hör till ett yrke','Yrken har ofta egna ord. Men vad visar en dialekt?'],
     ['ett sätt att tala som bara en person har','Hur många kan dela en dialekt?']],
    ['Vad kan du ibland gissa om någon som talar dialekt?','Tänk på ord som skånska och gotländska. Vad har de fått sina namn av?'],
    'Dialekter hör ihop med platser. De kan skilja sig i uttal, ord och ibland grammatik.'),
  V('Vilket är ett exempel på en sociolekt?', 'hur läkare talar med varandra',
    [['hur många talar i en viss dal','Vad förenar dem som talar så: en plats eller en grupp?'],
     ['hur just en person brukar tala','Räcker en person för att det ska vara en grupp?']],
    ['”Socio-” har att göra med grupper i samhället. Var finns en grupp?','En grupp kan ha samma ålder, yrke eller intresse.'],
    'En sociolekt hör ihop med en grupp. Här är det ett yrke som förenar.'),
  fast({ kind:'text', instr:'Skriv ett ord ur texten.', prompt:'Vilket dialektord finns i texten?', answer:'påg', accept:['påg.','en påg','”påg”','"påg"'], figure:SAMIRA,
    hints:['Med vem talar Samira mest dialekt?','Leta efter ett ord som betyder detsamma som ett annat ord i samma mening.'],
    solution:'”Påg” betyder pojke på skånska.',
    diagnose: raw => /jordfels|gruppcentral/i.test(String(raw)) ? 'Det ordet hör till yrket. Vilket ord hör till en plats?' : String(raw).trim() ? 'Läs stycket där Samira ringer hem. Vilket ord hör till en plats?' : null }),
  V('Vad kallas det när man byter sätt att tala efter situationen?', 'kodväxling',
    [['fackspråk','Det är ett yrkes egna ord. Vad kallas själva bytet?'],
     ['idiolekt','Det är en persons eget sätt att tala. Vad kallas själva bytet?']],
    ['Vilket av orden beskriver något man gör?','Leta efter ett ord där en del betyder ungefär byte.'],
    'De flesta kodväxlar varje dag, till exempel mellan kompisar och en anställningsintervju.'),
  V('Vad betyder det att vara flerspråkig?', 'att kunna använda flera språk',
    [['att ha bott i flera länder','Kan man lära sig flera språk utan att flytta?'],
     ['att kunna alla ord i två språk','Kan någon alla ord ens i ett språk?']],
    ['Vad gör en flerspråkig person i sin vardag?','Handlar det om platser, om att kunna allt eller om att använda?'],
    'Man behöver inte kunna lika mycket i alla sina språk för att vara flerspråkig.'),
  V('Vilken mening är saklig?', 'En del i Skåne säger ”påg”.',
    [['Folk i Skåne talar konstigt.','Är ”konstigt” fakta eller en värdering?'],
     ['Skånska är Sveriges finaste dialekt.','Går det att mäta vilken dialekt som är finast?']],
    ['Vilken mening beskriver utan att tycka något?','Leta efter ord som värderar, både snälla och hårda.'],
    'Den sakliga meningen beskriver vad som sägs. Den värderar inte sättet att tala.'),
  V('Vilka använder sättet att tala som texten beskriver?', 'unga med olika bakgrund',
    [['bara unga som har flera modersmål','Läs det andra stycket. Vilka fler nämns?'],
     ['alla som är unga i hela Sverige','Var har det utvecklats enligt det första stycket?']],
    ['Vad är det som förenar dem: ett språk hemma eller en gemensam miljö?','Läs den första meningen i det andra stycket.'],
    'Även unga som bara talar svenska hemma använder det. Det hör ihop med kompisar och miljö.', { figure:UNGA }),
  V('Vad bygger personen i telefonen sin åsikt på?', 'hur Liam låter',
    [['vad Liam har gjort','Frågar personen om det?'],
     ['när Liam kan arbeta','Nämns det någon tid i samtalet?']],
    ['Vad har personen fått veta efter två meningar?','Läs repliken igen. Vad har personen inte frågat om?'],
    'Personen dömer efter rösten eller sättet att tala. Det är en fördom, en åsikt som någon har bestämt sig för innan hen vet hur Liam är.', { figure:LIAM }),
  V('Du skriver till ett företag om ett sommarjobb. Vilken början passar bäst?', 'Hej! Jag söker sommarjobbet hos er.',
    [['Tja! Har ni kvar jobbet eller?','Vem brukar du skriva så till?'],
     ['Högt ärade mottagare av detta brev!','Skriver någon så i ett mejl i dag?']],
    ['Vem ska läsa, och vad vill du att läsaren ska tänka?','Leta efter en början som är artig men ändå vanlig svenska.'],
    'Meningen är tydlig och vänlig. Stilen passar mottagaren.')
];

const I2 = [
  V('Alla har ett eget sätt att tala, med egna favorituttryck. Vad kallas en persons eget sätt?', 'idiolekt',
    [['sociolekt','Hur många behövs för att det ska vara en grupp?'],
     ['dialekt','Är det en plats eller en person som frågan gäller?']],
    ['Vad skiljer de tre orden åt: en plats, en grupp eller en person?','Stryk ordet som hör till en plats och ordet som hör till en grupp.'],
    'Idiolekten är din egen blandning av det du har mött: platser, grupper och språk.'),
  V('Vad är ordet ”gruppcentral” ett exempel på i texten?', 'fackspråk',
    [['dialekt','Är det platsen eller yrket som gör att Samira använder ordet?'],
     ['slang','Är ordet vardagligt och lekfullt, eller är det ett exakt namn på en sak?']],
    ['Vilka förstår ordet direkt enligt texten?','Vad förenar Samira och de personerna?'],
    'Ordet hör till elektrikernas yrke. Fackspråk är en sorts sociolekt.', { figure:SAMIRA }),
  V('Varför säger Samira inte ”jordfelsbrytare” till kunden?', 'Kunden känner kanske inte till ordet.',
    [['Kunden skulle höra att Samira är från Skåne.','Är det ett dialektord eller ett yrkesord?'],
     ['Kunden får inte veta vad delen heter.','Är det en hemlighet, eller handlar det om att bli förstådd?']],
    ['Vad behöver kunden förstå?','Jämför med vad Samira säger i stället. Vad är det meningen förklarar?'],
    'Samira anpassar ordvalet efter mottagaren och förklarar vad delen gör.', { figure:SAMIRA }),
  V('På norska betyder ”rar” konstig. En svensk säger ”Du är rar!” till en norsk kompis, som blir förvånad. Vad visar exemplet?', 'Den som lyssnar kan höra något annat än det man menar.',
    [['Svenskar och norrmän kan inte förstå varandras språk alls.','Hur mycket av meningen förstod kompisen? Vilket ord blev fel?'],
     ['Norska ord betyder alltid motsatsen till de svenska orden.','Räcker ett ord för att säga ”alltid”?']],
    ['Vad menade svensken, och vad hörde kompisen?','Dra en slutsats som inte är större än exemplet.'],
    'Betydelsen skapas av båda: den som talar och den som lyssnar. Det gäller också inom svenskan.'),
  V('Omar skriver långa sms med hälsning. Noah svarar bara ”ok”. Omar undrar om Noah är arg. Vilken förklaring är rimligast?', 'De är vana vid olika sätt att skriva sms.',
    [['Noah är arg, för korta svar betyder alltid det.','Kan ”ok” betyda olika saker för olika personer?'],
     ['Omar skriver fel, för sms får inte vara långa.','Finns det en sådan regel?']],
    ['Vad betyder ”ok” för Noah? Vad kan det betyda för Omar?','Leta efter förklaringen som inte lägger skulden på någon.'],
    'Vanor påverkar hur vi tolkar varandra. Samma ord kan låta vänligt för den ena och kort för den andra.'),
  V('Vad visar det att många växlar mellan olika sätt att tala?', 'De väljer språk efter vem som lyssnar.',
    [['De har glömt hur man talar vanlig svenska.','Vad gör de enligt texten när de talar med andra?'],
     ['De har inget sätt att tala som är deras eget.','Kan man ha flera sätt som alla är ens egna?']],
    ['Vad måste man kunna för att växla mellan två sätt att tala?','Läs den sista meningen i texten.'],
    'Att växla kräver att man behärskar flera sätt att tala. Det är en förmåga.', { figure:UNGA }),
  V('Två syskon blandar finska och svenska i samma samtal. Vad säger forskningen om det?', 'Det är ett vanligt sätt att använda sina språk.',
    [['Det visar att de inte kan något av språken väl.','Så trodde man förr. Vad har forskare sett sedan dess?'],
     ['Det gör att båda språken försvinner till slut.','Blir ett språk svagare av att användas?']],
    ['Vad behöver man kunna för att byta språk mitt i en mening och ändå bli förstådd?','Tänk på hur man ser på kodväxling i dag.'],
    'Kodväxling mellan språk är vanligt bland flerspråkiga. Forskningen ser det inte som en brist.'),
  V('Vilket påstående om dialekt och standardsvenska stämmer?', 'Man kan tala dialekt och skriva standardsvenska.',
    [['Dialekt är standardsvenska med många uttalsfel.','Kan ett helt område göra samma fel, eller är det ett mönster?'],
     ['Den som talar dialekt kan inte byta sätt att tala.','Vad vet du om kodväxling?']],
    ['Är tal och skrift samma sak?','Pröva varje påstående mot en författare som talar dialekt.'],
    'Standardsvenska används i skrift och i till exempel nyheter. Dialekterna har egna mönster och är inte felaktig svenska.'),
  V('Tre meningar säger nästan samma sak. Vilken ger det mest formella intrycket?', 'Eleverna lämnade lokalen klockan tre.',
    [['Eleverna gick därifrån klockan tre.','Det är neutralt. Finns det en mening med mer formella ord?'],
     ['Eleverna stack därifrån klockan tre.','Skulle det stå så i ett brev från en myndighet?']],
    ['Vilken mening skulle kunna stå i en rapport?','Jämför verben. Vilket hör hemma i skrift mer än i tal?'],
    'Orden ”lämnade lokalen” är formella. Ordvalet påverkar vilket intryck läsaren får av den som skriver.')
];

const I3 = [
  V('”Den som talar dialekt verkar mindre kunnig.” Vad är felet i tanken?', 'Den blandar ihop hur någon låter med vad någon kan.',
    [['Den gäller bara vissa dialekter och inte alla som finns.','Blir tanken rättvis om den bara gäller några?'],
     ['Den glömmer att nästan ingen talar dialekt längre.','Är det antalet som gör tanken fel?']],
    ['Vad vet du säkert om en person efter att ha hört ett uttal?','Leta efter två saker i påståendet som inte hör ihop.'],
    'Ett uttal kan säga något om var någon har bott. Det säger inget om kunskap. Därför är tanken en fördom.'),
  V('Vad borde personen i telefonen ha gjort för att bedöma Liam rättvist?', 'frågat vad Liam har för erfarenhet',
    [['bett Liam att tala på ett annat sätt','Vad hade personen då fått veta om vad Liam kan?'],
     ['frågat var Liam har vuxit upp','Vad säger platsen om hur någon sköter ett arbete?']],
    ['Vad behöver man veta om någon som ska arbeta i kundtjänst?','Läs det sista stycket. Vad fick personen aldrig veta?'],
    'Liam har två års erfarenhet av att svara i telefon. Det syns först när någon frågar.', { figure:LIAM }),
  V('En insändare: ”Unga blandar in ord från andra språk. Det är inte svenska!” Vilket bemötande är sakligt och starkt?', 'Svenskan har länge lånat ord, till exempel ”paraply”.',
    [['Unga bestämmer själva, så äldre ska inte ha några åsikter.','Är det ett skäl eller ett sätt att stoppa samtalet?'],
     ['Unga lånar inga ord, så insändaren har fel från början.','Stämmer det att unga aldrig lånar ord?']],
    ['Vilket svar innehåller ett exempel som går att kontrollera?','Ett bra bemötande tar upp just det som insändaren påstår.'],
    'Exemplet visar att lånade ord kan bli helt vanliga svenska ord. Det bemöter själva påståendet.'),
  V('Ska Samira försöka dölja sin skånska på jobbet? Vilket resonemang väger två sidor mot varandra?', 'Det kan ge färre frågor, men en del av Samira göms undan.',
    [['Det är bäst att göra det, för då låter alla på jobbet likadant.','Hur många sidor av saken tas upp?'],
     ['Det är fel att göra det, för alla dialekter måste räddas nu.','Hur många sidor av saken tas upp?']],
    ['Vad kan Samira vinna, och vad kan Samira förlora?','Leta efter ett litet ord som visar att något ställs mot något annat.'],
    'Resonemanget tar upp både en fördel och en nackdel. Sedan kan man dra en egen slutsats.', { figure:SAMIRA }),
  V('En arbetsplats vill minska fördomar om hur folk låter. Vilken åtgärd lägger ansvaret på den som lyssnar?', 'De som intervjuar övar på att bedöma svaren.',
    [['De som söker jobb får kurser i uttal.','Vem ska ändra sig då: den som talar eller den som lyssnar?'],
     ['De som söker jobb får tips om hur de bör låta.','Vem ska ändra sig då: den som talar eller den som lyssnar?']],
    ['Vem är det som har fördomen?','Dela upp förslagen: vem behöver göra något i vart och ett?'],
    'Fördomen finns hos den som lyssnar. Då är det rimligt att också den personen ändrar något.'),
  V('Vilken slutsats kan du dra av texten?', 'Svenska och modersmålet får utvecklas sida vid sida.',
    [['Svenska ska med tiden ersätta alla andra modersmål.','Vad säger den andra meningen om modersmålet?'],
     ['Den som har ett annat modersmål slipper lära sig svenska.','Vilka gäller den första meningen för?']],
    ['Vad ska den som har två språk få möjlighet till?','Titta på ordet ”också” i texten. Vad visar det?'],
    'Lagen ställer inte språken mot varandra. Den som har ett annat modersmål ska få möjlighet till båda.', { figure:LAG }),
  V('Samira talar på olika sätt med kollegor, kunder och sin bror. Vad säger det om språk och identitet?', 'Man kan höra till flera grupper samtidigt.',
    [['Bara ett av sätten är äkta, resten är spelade.','Måste något vara spelat för att det är anpassat?'],
     ['Ens språk är bestämt för alltid av uppväxten.','Var har Samira lärt sig orden från yrket?']],
    ['Vilka grupper hör Samira till?','Vilket av språken är Samiras eget? Kan svaret vara fler än ett?'],
    'Samira är både elektriker, syskon och skåning. Språket kan visa olika sidor av samma person.', { figure:SAMIRA }),
  V('Vilken mening behöver skrivas om i en saklig text?', 'Unga talar slarvigt.',
    [['Många unga anpassar sitt språk.','”Många” är försiktigt. Vilken mening drar alla över en kam?'],
     ['En del unga använder nya ord.','”En del” är försiktigt. Vilken mening drar alla över en kam?']],
    ['Vilken mening både värderar och gäller en hel grupp?','Leta efter meningen utan ord som ”många” eller ”en del”.'],
    '”Slarvigt” är en värdering, och meningen gäller alla unga. En saklig version kan vara: ”En del unga talar på ett annat sätt med kompisar än i skolan.”', { instr:'Hitta meningen som inte är saklig.' }),
  V('När blir fackord ett problem?', 'när någon i samtalet inte kan orden',
    [['när orden är mer exakta än vardagsord','Är det en nackdel att vara exakt om alla förstår?'],
     ['när två kollegor behöver tala snabbt','Går det snabbare eller långsammare med ord som båda kan?']],
    ['Vad kan den känna som inte förstår?','När hjälper fackord, och när stänger de ute någon?'],
    'Fackord är snabba och exakta mellan dem som kan dem. Den som inte kan orden kan känna sig utanför.')
];

/* ---------- Ny del: Yttrandefrihet och integritet på nätet (svenska-ak9-yttrandefrihet-pa-natet) ---------- */
const HJALP = FIG.lastext('Hit kan man vända sig', [
  'En vuxen på skolan eller hemma.',
  'Bris, för alla under 18 år: 116 111.',
  'Polisen: 114 14. Vid fara: 112.']);

const Y1 = [
  V('Vad betyder yttrandefrihet?', 'Rätten att säga och skriva vad man tycker',
    [['Rätten att slippa höra andras åsikter','Gäller friheten bara det man själv gillar?'],['Rätten att skriva allt utan något ansvar','Finns det gränser i lagen? Tänk på hot.']],
    ['Yttra betyder säga eller uttrycka.','Vad är det man är fri att göra?'],
    'Vi får säga vad vi tycker, även om andra inte håller med. Men friheten har gränser i lagen.'),
  V('”Maten i skolan är för salt.” Vad är det?', 'Kritik av en sak',
    [['Ett angrepp på en person','Nämns någon person? Vad handlar meningen om?'],['Ett brott mot lagen','Får man tycka om mat? Vad handlar meningen om?']],
    ['Handlar meningen om en sak eller en person?','Vad är det som är för salt?'],
    'Meningen kritiserar maten, inte någon person. Det får man göra.'),
  V('Vilken mening är ett personangrepp?', '”Du är så pinsam.”',
    [['”Jag håller inte med dig.”','Här säger man bara att man tycker olika. Vilken mening går på vem någon är?'],['”Förslaget är inte bra.”','Den handlar om förslaget. Vilken mening går på vem någon är?']],
    ['Vilken mening handlar om hur någon är?','Man kan tycka olika utan att gå på personen.'],
    'Ett personangrepp handlar om vem någon är, inte om en sak eller en åsikt.'),
  V('Vad betyder integritet här?', 'Rätten att ha sitt privatliv i fred',
    [['Rätten att bestämma vad andra tycker','Kan man bestämma det? Vad vill man ha för sig själv?'],['Rätten att vara med på alla bilder','Får man säga nej till en bild? Vad vill man ha för sig själv?']],
    ['Tänk på sådant som är privat.','Vem bestämmer vem som får veta det?'],
    'Alla har rätt till ett privatliv. Därför behöver man tänka på vad man sprider om andra.'),
  V('Du vill lägga ut en bild på en kompis. Vad gör du först?', 'Frågar kompisen',
    [['Lägger ut den och frågar sedan','Kan man få tillbaka en bild som andra har sparat?'],['Frågar en annan kompis','Vem är med på bilden?']],
    ['Vem är med på bilden?','När är det för sent att fråga?'],
    'Fråga alltid den som är med på bilden, och fråga innan du lägger ut den.'),
  V('Någon skickar en elak bild till dig om en person i klassen. Vad är bäst?', 'Inte skicka den vidare och berätta för en vuxen',
    [['Skicka den till en enda person som du litar på','Då sprids den ändå. Vem kan hjälpa till?'],['Skratta med så att ingen blir sur','Vad händer med den som är på bilden? Vem kan hjälpa till?']],
    ['Vad händer varje gång bilden skickas?','Vem kan göra något åt det?'],
    'Även den som skickar vidare har ansvar. En vuxen kan hjälpa till att stoppa det.', { figure:HJALP }),
  V('Någon har skrivit elakt om en person på nätet. Vems fel är det?', 'Den som skrev det',
    [['Den som det handlar om','Har den personen valt att det skulle skrivas?'],['Den som gjorde appen','Vem valde orden?']],
    ['Vem valde att skriva?','Den som blir utsatt har aldrig skulden.'],
    'Ansvaret är hos den som skriver och den som sprider. Den som blir utsatt har aldrig skulden.'),
  V('Vad är bra att göra innan ett elakt inlägg tas bort?', 'Ta en skärmbild och visa en vuxen',
    [['Svara med något ännu elakare','Vad händer med bråket då? Vad kan behövas som bevis?'],['Radera sitt eget konto direkt','Finns beviset kvar då? Vad kan behövas?']],
    ['Vad kan polisen eller skolan behöva se?','Vad försvinner när inlägget tas bort?'],
    'Polisen råder oss att spara bevis. Gäller det en kränkande bild: prata med en vuxen först och skicka den inte vidare.', { figure:HJALP }),
  V('Vilket nummer går till Bris, för alla under 18 år?', '116 111',
    [['112','Det ringer man vid fara. Titta i rutan.'],['114 14','Det går till polisen när det inte är bråttom. Titta i rutan.']],
    ['Titta i rutan.','Leta efter ordet Bris.'],
    'Bris har nummer 116 111. Man kan prata om vad som helst.', { figure:HJALP })
];

const Y2 = [
  V('Någon skriver: ”Robin i 9B snor saker ur skåpen.” Vad kan det vara enligt lagen?', 'Förtal',
    [['Fri åsikt','Är det en åsikt eller en anklagelse mot en person?'],['Recension','En recension handlar om till exempel en film. Vad händer med Robin?']],
    ['Vad tänker andra om Robin när de har läst det?','Det finns ett ord för att sprida något som får andra att se ner på en person.'],
    'Att peka ut någon som brottslig kan vara förtal. Den som vet något ska i stället berätta för en vuxen eller polisen.'),
  V('Kan det vara förtal även om det man skriver är sant?', 'Ja, det kan det.',
    [['Nej, sanningen är alltid tillåten.','Tänk på att sprida något privat som är sant. Kan det skada?'],['Nej, det gäller bara i tidningar.','Gäller lagen inte på nätet?']],
    ['Vad är det lagen vill skydda?','Kan en sann uppgift göra att andra ser ner på någon?'],
    'Lagen skyddar människor mot att bli utpekade. Därför kan även en sann uppgift vara förtal.'),
  V('Vilken omskrivning behåller kritiken men tar bort angreppet? ”Den som gjorde schemat är helt dum.”', '”Schemat ger oss en timme utan lektion. Det behöver ändras.”',
    [['”Den som gjorde schemat är inte så smart.”','Handlar det fortfarande om personen?'],['”Schemat är säkert jättebra egentligen.”','Finns kritiken kvar?']],
    ['Vad är problemet med schemat?','Skriv om saken, inte om personen.'],
    'Nu handlar det om schemat och vad som är fel med det. Då går det också att göra något åt.'),
  V('Vad gör orden ”alla vet ju att …” i ett inlägg?', 'De låtsas att det finns bevis.',
    [['De visar att skribenten har frågat alla.','Har skribenten verkligen gjort det?'],['De gör texten mer saklig och tydlig.','Får vi veta vem som har sagt något?']],
    ['Vilka är ”alla”?','Får läsaren någon källa?'],
    'Orden får ett påstående att verka säkert, fast det inte finns någon källa.'),
  V('Någon gör ett konto med Tildas namn och bild och skriver elaka saker från det. Vad stämmer?', 'Det kan vara ett brott.',
    [['Det är tillåtet om det är på skoj.','Vem drabbas av det som skrivs?'],['Det är Tildas ansvar att bevisa det.','Vem har gjort något fel?']],
    ['Vem tror andra att det är som skriver?','Kan Tilda få problem av det?'],
    'Att låtsas vara någon annan så att det skadar kan vara ett brott. Det heter olovlig identitetsanvändning.'),
  V('Du delar vidare en skärmbild om någons sjukdom. ”Jag skrev det ju inte.” Vad är fel med det?', 'Den som sprider har också ett ansvar.',
    [['Det är bara fel om bilden är suddig.','Har kvaliteten med saken att göra? Vad händer när den delas?'],['Det är bara fel om man får gilla-markeringar.','Blir skadan mindre utan dem? Vad händer när den delas?']],
    ['Vad händer med uppgiften varje gång någon delar?','Vem bestämmer över uppgifter om ens hälsa?'],
    'Varje delning gör att fler ser. Enligt polisen kan också den som sprider begå ett brott.'),
  V('Är allt som sårar olagligt?', 'Nej, men det kan vara fel ändå.',
    [['Ja, allt som gör någon ledsen är brott.','Tänk på en ärlig recension. Kan den göra någon ledsen?'],['Nej, och därför är det helt okej.','Är lagen det enda som avgör vad som är schyst?']],
    ['Vad skiljer lagligt från schyst?','Vem kan bli drabbad även om det inte är ett brott?'],
    'Mycket är tillåtet men gör ont ändå. Skolan måste också stoppa kränkningar som inte är brott.'),
  V('Vilken fråga är klokast innan man lägger ut något om en annan person?', 'Skulle jag säga det här till personen?',
    [['Hur många kommer att gilla det?','Säger antalet något om hur personen mår?'],['Kan jag ta bort det om en vecka?','Vad har hänt med inlägget efter en vecka?']],
    ['Vem är viktigast att tänka på?','Vad brukar ändras när man inte ser den andra?'],
    'På nätet ser vi inte hur orden tas emot. Frågan hjälper oss att tänka på den som läser.'),
  V('Vilket inlägg är skarpast utan att gå över gränsen?', '”Beslutet är orättvist. Det drabbar dem som inte har bil.”',
    [['”Politikerna är idioter allihop, det vet alla.”','Handlar det om beslutet eller om personerna?'],['”Jag har kanske en liten åsikt om beslutet.”','Får vi veta vad skribenten tycker?']],
    ['Skarp kritik har ett tydligt skäl.','Vilket inlägg säger vad som är fel?'],
    'Kritiken är tydlig, har ett skäl och handlar om beslutet. Då är den stark på riktigt.')
];

const Y3 = [
  V('Yttrandefriheten i grundlagen skyddar oss främst mot vem?', 'Staten och myndigheter',
    [['Alla som inte håller med','Får andra säga emot dig? Vem är det som annars kan förbjuda dig?'],['Företag som äger appar','De kan ha egna regler. Vem är det grundlagen binder?']],
    ['Vem har makt att förbjuda och straffa?','Grundlagen handlar om det allmänna.'],
    'Grundlagen hindrar staten från att tysta oss. Andra människor får säga emot, och en app får ha egna regler.'),
  V('”Du får inte säga emot mig, vi har yttrandefrihet!” Vad är fel i resonemanget?', 'Den andra har också yttrandefrihet.',
    [['Yttrandefriheten gäller bara i skolan.','Gäller grundlagen bara på en plats?'],['Yttrandefriheten gäller bara vuxna.','Står det någon ålder? Vem får säga vad i samtalet?']],
    ['Vem har rätt att säga vad?','Friheten gäller båda i samtalet.'],
    'Att bli emotsagd är inte att bli tystad. Friheten gäller den som svarar också.'),
  V('”Såna som Mika gör alltid så. Jag bara säger.” Hur påverkar orden läsaren?', 'De gör ett rykte till en regel och tar bort ansvaret.',
    [['De visar att skribenten har undersökt saken noga.','Finns det något bevis i texten? Vad betyder ”jag bara säger”?'],['De gör att läsaren tycker synd om Mika.','Hur beskrivs Mika? Vad gör ”såna som”?']],
    ['Vad gör ”såna som” och ”alltid” med en enda person?','Varför skriver man ”jag bara säger”?'],
    '”Såna som” gör en person till en grupp, ”alltid” gör det till en regel, och ”jag bara säger” låtsas att ingen har ansvar.'),
  V('Vilken gräns för yttrandefriheten kan försvaras bäst i en demokrati?', 'Den som skyddar människor mot hot',
    [['Den som skyddar regeringen mot kritik','Vad händer med demokratin då?'],['Den som skyddar alla mot att bli irriterade','Hur mycket skulle man få säga då?']],
    ['Vem behöver skydd, och mot vad?','I en demokrati måste makten kunna granskas.'],
    'Hot kan tysta människor. Att förbjuda hot skyddar därför också friheten. Kritik av makten måste vara tillåten.'),
  V('Någon föreslår att alla elaka kommentarer ska bli olagliga. Vilken invändning är starkast?', 'Det är oklart vem som avgör vad som är elakt.',
    [['Det finns inga elaka kommentarer på nätet.','Stämmer det med det du vet?'],['Det skulle ta lång tid att läsa lagen.','Är det ett skäl mot själva förslaget?']],
    ['Vad händer om lagen är otydlig?','Vem skulle kunna använda en sådan lag för att slippa kritik?'],
    'En otydlig lag kan användas mot berättigad kritik. Därför är lagens gränser smalare än vad som är schyst.'),
  V('Varför får man oftast granska en minister hårdare än en klasskamrat?', 'Ministern har makt som påverkar många.',
    [['Ministern har inget privatliv alls.','Har inte alla rätt till ett privatliv?'],['Ministern läser aldrig det som skrivs.','Är det en ursäkt? Vad skiljer personerna åt?']],
    ['Vad kan en minister bestämma?','Vad är det man granskar: arbetet eller privatlivet?'],
    'Den som har makt måste tåla granskning av sitt arbete. Men även en minister har rätt till ett privatliv.'),
  V('En sida pekar ut en person med namn och bild som ”den som slog en hund”. Många delar. Vad är största risken?', 'Fel person kan drabbas, och det går inte att ta tillbaka.',
    [['Hunden kan bli igenkänd och få för mycket uppmärksamhet.','Vem är det som drabbas om uppgiften är fel?'],['Polisen får för många tips på en och samma gång.','Tips ska gå till polisen. Vad händer när de läggs ut öppet?']],
    ['Vad händer om uppgiften är fel?','Hur fort sprids en bild?'],
    'Ett utpekande kan vara förtal och kan förstöra livet för någon oskyldig. Tips ska till polisen.'),
  V('Du blir arg på ett förslag om att stänga simhallen. Vilken början har störst chans att påverka?', '”300 barn lär sig simma här varje år. Var ska de öva nu?”',
    [['”Ni som vill stänga har tydligen aldrig sett vatten.”','Vill den som läser lyssna efter det?'],['”Jag blir så trött på allting i den här kommunen.”','Vet läsaren vad du vill ändra?']],
    ['Vem vill du övertyga?','Vad händer när någon blir hånad?'],
    'En siffra och en fråga går att svara på. Hån får läsaren att försvara sig i stället för att lyssna.'),
  V('Vilken slutsats stämmer bäst om språk och yttrandefrihet?', 'Hur man säger något påverkar om friheten används väl.',
    [['Hur man säger något spelar ingen roll om man har rätt.','Vad händer med ett bra argument som läggs fram med hån?'],['Hur man säger något ska alltid godkännas av någon annan.','Finns friheten kvar då?']],
    ['Lagen säger vad man får. Vad säger den inte?','Tänk på exemplen med schemat och simhallen.'],
    'Lagen sätter de yttre gränserna. Inom dem väljer vi själva orden, och de avgör om någon lyssnar.')
];

omrade({
  arskurs:9, amne:'svenska', omrade:'sprakbruk', namn:'Språkbruk',
  vadKanDu:[
    { del:'svenska-ak9-spraket-forandras', spar:1, uppgift:S1[2] },
    { del:'svenska-ak9-sprak-och-identitet', spar:1, uppgift:I1[0] },
    { del:'svenska-ak9-yttrandefrihet-pa-natet', spar:1, uppgift:Y1[2] },
    { del:'svenska-ak9-spraket-forandras', spar:2, uppgift:S2[2] },
    { del:'svenska-ak9-sprak-och-identitet', spar:2, uppgift:I2[2] },
    { del:'svenska-ak9-yttrandefrihet-pa-natet', spar:2, uppgift:Y2[2] },
    { del:'svenska-ak9-spraket-forandras', spar:3, uppgift:S3[7] },
    { del:'svenska-ak9-sprak-och-identitet', spar:3, uppgift:I3[0] }
  ],
  delar:{
    'svenska-ak9-spraket-forandras': {
      titel:'Språket förändras',
      forklaring:[
        'Svenskan förändras hela tiden. Det gäller stavningen (”hvad” blev ”vad”), [[böjningen|böjning]] (”vi äro” blev ”vi är”), orden och deras betydelse, och [[tilltalet|tilltal]] (titlar och Ni blev du).',
        'Det finns flera orsaker: nya saker behöver namn, vi får [[lånord]] från andra språk, någon beslutar om en [[reform]], attityder ändras, och språket förenklas när det används.',
        'Ordlistan [[SAOL]] följer med. Den beskriver i första hand den svenska som används i dag.',
        'De gamla formerna var inte fel. De var rätt då. Förändring betyder inte att språket blir sämre.'
      ],
      exempel:{ titel:'Exempel: Vad har ändrats?', steg:[
        'Gammal mening: ”Hvarje dag läsa vi en bok.”',
        'Säg orden högt. ”Hvarje” låter som ”varje”. Det är stavningen som har ändrats.',
        '”Vi läsa” låter annorlunda än ”vi läser”. Det är böjningen som har ändrats.',
        'På dagens svenska: ”Varje dag läser vi en bok.”' ] },
      ord:{
        'böjning':'Ett ords olika former, till exempel är och äro eller gå, gick, gått.',
        'tilltal':'Hur man talar till någon, till exempel med du, Ni eller en titel.',
        'lånord':'Ett ord som har kommit in från ett annat språk.',
        'reform':'En större ändring. Ofta har någon beslutat om den, men inte alltid.',
        'saol':'Svenska Akademiens ordlista. Den visar hur ord stavas och böjs.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Skriv en förklarande text med rubriken ”Så förändras svenskan”. Ge minst två exempel på förändringar och förklara varför de har skett. Skriv 5–10 meningar.',
        checklista:['Jag har minst två exempel på hur svenskan har förändrats.','Exemplen är av olika sort, till exempel stavning och tilltal.','Jag förklarar en orsak till varje exempel.','Jag beskriver de gamla formerna utan att kalla dem fel.','Jag avslutar med en slutsats om varför språk förändras.'],
        exempel:'Svenskan låter och ser inte ut som för hundra år sedan. Ett exempel är stavningen.',
        modell:{
          1:'Svenskan har förändrats på flera sätt. Ett exempel är stavningen. Förr skrev man ”hvad”, men nu skriver vi ”vad”. Orsaken är att regeringen beslutade om en ny stavning i skolan 1906. Ett annat exempel är nya ord, som ”laddbox”. Ordet behövdes när elbilarna blev vanliga. Språket förändras alltså både när någon beslutar det och när det kommer nya saker.',
          2:'Svenskan ser inte ut som för hundra år sedan. Ett exempel är tilltalet. Förr sa många ”Herr Doktorn” eller ”Ni”, men omkring 1970 började nästan alla säga ”du”. Orsaken var ändrade attityder: fler ville tala med varandra som jämlikar. Ett annat exempel är lånorden. Engelskans ”tape” har blivit svenskans ”tejp”, eftersom språk som möts lånar ord av varandra. Ingen lag låg bakom de här förändringarna. De spred sig för att många människor tyckte att de fungerade.',
          3:'Vem bestämmer över svenskan? År 1906 var svaret regeringen, åtminstone i skolan. Då beslutades att ”hvad” skulle stavas ”vad” och ”bref” skulle stavas ”brev”. Men alla förändringar börjar inte med ett beslut. Verbens pluralformer, som ”vi äro”, försvann ur vardagligt tal långt innan nyhetsbyrån TT slutade skriva dem 1945. Orsaken var att språket förenklades när det användes. Ord kan också byta betydelse. ”Rolig” betydde förr lugn, och det syns fortfarande i ”orolig”. Där finns inget beslut alls, bara många små förskjutningar i hur folk använde ordet. Min slutsats är att beslut kan styra hur vi skriver, men att de som använder språket till sist avgör vad som lever kvar.'
        }
      }
    },
    'svenska-ak9-sprak-och-identitet': {
      titel:'Språk och identitet',
      forklaring:[
        'Hur vi talar formas av var vi har vuxit upp ([[dialekt]]), vilka grupper vi hör till ([[sociolekt]]) och vem vi talar med. Alla har också ett eget sätt att tala ([[idiolekt]]).',
        'De flesta byter sätt att tala efter situationen. Det kallas [[kodväxling]] och är en förmåga. Ordet används också när flerspråkiga byter mellan språk.',
        'Yrken har ofta [[fackspråk]]. Det är exakt, men den som inte kan orden kan känna sig utanför.',
        'Andra bedömer oss ibland efter hur vi låter. Det kan bli en [[fördom]], för sättet att tala säger inget om vad någon kan.'
      ],
      exempel:{ titel:'Exempel: Plats, grupp eller situation?', steg:[
        'Maja är fotbollstränare. Med laget ropar Maja korta ord som ”press!” och ”hem!”.',
        'På föräldramötet säger Maja: ”Vi övar på att försvara tillsammans.”',
        'Fråga: Är det platsen, gruppen eller situationen som ändras? Situationen: det är nya lyssnare.',
        'Svar: Maja kodväxlar. Orden som laget använder är en del av en sociolekt.' ] },
      ord:{
        'dialekt':'Ett sätt att tala som hör ihop med en plats.',
        'sociolekt':'Ett sätt att tala som hör ihop med en grupp, till exempel ålder, yrke eller kompisar.',
        'idiolekt':'En persons eget sätt att tala.',
        'kodväxling':'Att byta sätt att tala, eller språk, efter situationen.',
        'fackspråk':'Ett yrkes eller ämnes egna ord.',
        'fördom':'En åsikt om någon som man har bestämt sig för innan man vet hur personen är.'
      },
      antal:8,
      spar:{ 1:I1, 2:I2, 3:I3 },
      skriv:{
        uppgift:'Skriv en kort språkbiografi: en text om hur en person använder språket i olika situationer. Du väljer själv om den handlar om dig eller om en person som du hittar på, och du behöver inte berätta vilket. Skriv bara det du vill dela. Skriv 6–10 meningar.',
        checklista:['Jag beskriver minst två situationer där personen använder språket på olika sätt.','Jag ger exempel på ord eller uttryck.','Jag använder minst ett av orden dialekt, sociolekt, kodväxling och fackspråk.','Jag förklarar varför personen byter sätt att tala eller skriva.','Jag beskriver sakligt och kallar inget sätt att tala eller skriva för fel.'],
        exempel:'Elias talar på ett sätt i schackklubben och på ett annat hemma vid middagen.',
        modell:{
          1:'Noah spelar i ett band. När bandet övar säger Noah ord som ”stick” och ”komp”. Det är ett slags fackspråk för musiker. Hemma säger Noah i stället ”den där delen i mitten av låten”. Noah byter ord för att alla ska förstå. Det kallas kodväxling.',
          2:'Sara har två sätt att skriva. Till kompisarna blir det korta sms, som ”kmr snart”. Till arbetsledaren på sommarjobbet skriver Sara hela meningar: ”Hej! Jag är framme om tio minuter.” Innehållet är nästan detsamma, men mottagaren är en annan. Det är kodväxling. De korta orden visar att Sara hör till gruppen. De längre meningarna visar att Sara tar arbetet på allvar. Båda sätten är Saras egna.',
          3:'När Amira ringer sin kusin i Skåne hörs skånskan direkt. Ordet ”påg” dyker upp, och melodin i rösten ändras. Amira bestämmer det inte, det bara händer. I skolan i Örebro låter Amira mer som klasskamraterna. På praktiken i en verkstad har Amira dessutom lärt sig fackspråk, till exempel ”momentnyckel”. Dialekten hör ihop med en plats och fackorden med en grupp. En gång sa någon att Amira borde bestämma sig för hur hen egentligen låter. Men kodväxling är inte att låtsas. Den visar att en person kan höra hemma på flera ställen. Den som bara har hört Amira i telefon har alltså hört en del av Amira, inte hela.'
        }
      }
    },
'svenska-ak9-yttrandefrihet-pa-natet': {
  titel:'Yttrandefrihet och integritet på nätet',
  forklaring:[
    '[[Yttrandefrihet]] betyder att vi får säga och skriva vad vi tycker, också sådant som andra ogillar. Den står i grundlagen. Men den har gränser i lagen, och de gäller på nätet också.',
    '[[Förtal]] är att sprida något om en person så att andra ser ner på den. Det kan vara förtal även om det är sant. Hot, falska konton i någon annans namn och att sprida kränkande bilder kan också vara brott. Den som delar vidare har också ett ansvar.',
    '[[Integritet]] är rätten att ha sitt privatliv i fred. Fråga alltid innan du lägger ut något om någon annan.',
    'Du får vara skarp. [[Kritik]] handlar om en sak eller ett beslut. Ett [[personangrepp]] handlar om vem någon är.',
    'Den som blir utsatt har aldrig skulden. Spara en skärmbild och prata med en vuxen. Bris har nummer 116 111. Polisen har 114 14, och vid fara ringer man 112. Gäller det en kränkande bild: skicka den inte vidare, utan visa den för en vuxen.'
  ],
  exempel:{ titel:'Exempel: Från angrepp till kritik', steg:[
    'Angreppet: ”Bara idioter vill flytta matchen.”',
    'Fråga: Vad är jag egentligen emot? Att matchen flyttas till en måndag.',
    'Fråga: Varför? Många tränar något annat på måndagar.',
    'Ny text: ”Flytta inte matchen till måndag. Då missar halva laget den, eftersom många har annan träning.”',
    'Kontrollera: Är kritiken kvar? Ja. Angrips någon? Nej.'] },
  ord:{
    'yttrandefrihet':'Rätten att säga och skriva vad man tycker.',
    'förtal':'Att sprida något om en person så att andra ser ner på den.',
    'integritet':'Rätten att ha sitt privatliv i fred.',
    'kritik':'Att säga vad man tycker är dåligt med en sak.',
    'personangrepp':'Att gå på vem någon är i stället för vad det handlar om.'
  },
  antal:8,
  spar:{ 1:Y1, 2:Y2, 3:Y3 },
  skriv:{
    uppgift:'Kommunen i den påhittade staden Ekvik vill stänga simhallen. Skriv ett inlägg på 5–8 meningar där du säger vad du tycker. Du får vara skarp, men du får inte angripa någon person. Skriv inte om riktiga personer.',
    checklista:['Är åsikten tydlig?','Har du minst två skäl?','Handlar kritiken om beslutet och inte om en person?','Har du med ett förslag?','Skulle du kunna säga det här till den som bestämmer?'],
    exempel:'Stäng inte simhallen i Ekvik! …',
    modell:{
      1:'Stäng inte simhallen i Ekvik! Många barn lär sig simma där. Det finns ingen annan simhall i närheten. Därför tycker jag att beslutet är fel. Jag föreslår att simhallen har öppet färre dagar i stället.',
      2:'Att stänga simhallen i Ekvik är ett dåligt beslut. För det första lär sig barnen i alla skolor simma där. För det andra är det den enda platsen där man kan träffas inomhus utan att köpa något. Kommunen säger att det är dyrt, och det förstår jag. Men då borde den först pröva kortare öppettider. Lyssna på oss som använder simhallen innan ni bestämmer er.',
      3:'Kommunen i Ekvik vill spara pengar genom att stänga simhallen. Jag tycker att det är ett kortsiktigt beslut. Simkunnighet är inget nöje utan en trygghet i en stad vid vattnet. Den som har bil kan åka till nästa stad, men den som inte har det blir utan. Beslutet drabbar alltså människor olika hårt. Jag förstår att renoveringen är dyr, och jag begär inte att pengar ska dyka upp av sig själva. Men visa oss siffrorna och låt föreningarna vara med och räkna. Kanske räcker det att stänga två dagar i veckan. Ett beslut som gäller hela staden borde inte tas innan staden har fått svara.'
    }
  }
}
  }
});

})();
/* === SLUT: sprakbruk === */

/* === OMRÅDE: informationssokning-och-kallkritik === */
/* === OMRÅDE: informationssokning-och-kallkritik === */
/* Alla källor, konton, personer och webbadresser är egna. Adresserna slutar på .example.
   Citat, sidnummer och källhänvisning följer mallen i lektionen svenska-ak9-citera-referera:
   citat ur bok (Norling 2024, s. 18), referat (Norling 2024), webbsida utan sidnummer. */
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

/* ---------- Del 1: Citera och referera (svenska-ak9-citera-referera) ---------- */
const BOK = 'Norling, E. (2024). Gröna skolgårdar. Ekbackens förlag.';
const S18 = 'Sidan 18: ”En skolträdgård är ett klassrum utan tak. Den som odlar själv får se hela vägen från frö till mat.”';
const S19 = 'Sidan 19: ”En trädgård sköter sig inte själv. Utan en plan för sommaren torkar växterna, och då tröttnar många.”';
const S20 = 'Sidan 20: ”Det är inte skörden som är det viktiga med en skolträdgård, utan att eleverna får följa något som växer.”';
const ENKAT = 'Elevrådet Ekdalsskolan (2026). Enkät om skolgården. www.ekdalsskolan.example/elevradet [2026-10-05]: ”180 elever svarade på enkäten. 99 av dem ville ha en skolträdgård, 54 ville hellre ha fler bänkar och 27 hade ingen åsikt.”';
const TIDN = 'Lillviks Tidning (2026). Vaktmästaren: Någon måste vattna. www.lillvikstidning.example/odling [2026-10-12]: ”– Jag hjälper gärna till, men jag kan inte vattna ensam hela sommaren, säger Samir Nordin, vaktmästare på Ekdalsskolan.” Nordin föreslår att klasserna börjar med tre odlingslådor.';
const BREV = 'Lund, M. (2026). Rektorns brev i oktober. www.ekdalsskolan.example/rektorn [2026-10-19]: ”En skolträdgård är, precis som många elever har skrivit till mig, en fin idé, men den får inte ta tid från lektionerna.”';

const C = {
  /* Spår 1 */
  vilketCitat: V('Tre meningar bygger på samma sida i boken. Vilken innehåller ett citat?',
    'Norling kallar trädgården ”ett klassrum utan tak” (Norling 2024, s. 18).',
    [['Enligt Norling kan en trädgård fungera som en lektionssal utomhus (Norling 2024).', 'Jämför med källan. Är det Norlings exakta ord eller en omskrivning?'],
     ['Norling menar att den som odlar får följa maten från början (Norling 2024).', 'Står meningen så i boken? Hur skulle det i så fall synas?']],
    ['Hur ser läsaren att orden är exakt källans?', 'Leta efter ett tecken som visar var källans ord börjar och slutar.'],
    'Citattecknen visar att orden ”ett klassrum utan tak” är hämtade ordagrant ur boken. De andra två meningarna är referat: samma innehåll, men med skribentens egna ord.',
    ruta(BOK, S18)),
  markor: T('Vilket ord är referatmarkören i meningen?', 'enligt', ['ordet enligt'],
    ['Hur märker du att förslaget inte är skribentens eget?', 'Vad i meningen kopplar förslaget till vaktmästaren?'],
    '”Enligt” visar att förslaget är någon annans. Andra referatmarkörer är menar, skriver och anser.',
    'En referatmarkör visar att tanken är någon annans. Vilket ord i meningen gör det?',
    ruta('Meningen', 'Enligt vaktmästaren räcker det med tre odlingslådor i början (Lillviks Tidning 2026).')),
  sidan: V('Vad betyder s. 18 i källhänvisningen (Norling 2024, s. 18)?',
    'Att de citerade orden står på sidan 18',
    [['Att boken har 18 sidor sammanlagt', 'Vad har läsaren för nytta av den siffran? Vad vill läsaren kunna slå upp?'],
     ['Att det är det artonde citatet i texten', 'Räknar man citat i en källhänvisning? Vad kan s. vara en förkortning av?']],
    ['Vad behöver läsaren veta för att hitta orden i boken?', 'Fundera på vad bokstaven s är en förkortning av.'],
    'Sidnumret gör att läsaren kan slå upp citatet och kontrollera att det är rätt återgivet.'),
  saknas: V('Orden om att vattna är vaktmästarens egna. Vad saknas i meningen?',
    'Citattecken',
    [['Ett sidnummer', 'Källan är en webbsida. Finns det sidor att hänvisa till?'],
     ['En källhänvisning', 'Titta sist i meningen. Vad står inom parentes?']],
    ['Hur ser läsaren var vaktmästarens ord börjar och slutar?', 'Pricka av: exakta ord, tecken runt orden, källa.'],
    'Rätt: Samir Nordin säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026). Utan citattecken ser läsaren inte vilka ord som är Nordins.',
    ruta('Meningen', 'Samir Nordin säger: Jag kan inte vattna ensam hela sommaren (Lillviks Tidning 2026).', 'Källan är en artikel på tidningens webbplats.')),
  ordagrant: V('Vilket citat är rätt återgivet?',
    '”utan en plan för sommaren torkar växterna”',
    [['”utan en plan för sommaren vissnar växterna”', 'Jämför verbet med källans. Är det samma ord?'],
     ['”utan en sommarplan torkar alla växterna”', 'Läs källan ord för ord. Står det sommarplan där?']],
    ['Vad gäller för orden innanför citattecknen?', 'Jämför varje citat med källan, ett ord i taget.'],
    'Ett citat ska ha exakt samma ord som källan. Byter du ens ett ord är det inte längre ett citat. Första bokstaven får bli liten när citatet står inne i en mening.',
    ruta(BOK, S19)),
  hellreReferat: V('Du skriver en utredande text om skolträdgården. Vilken av uppgifterna är bättre att referera än att citera?',
    'Hur många som svarade på enkäten',
    [['Norlings bild av ett klassrum utan tak', 'Är det orden eller en siffra som är det viktiga där?'],
     ['Vaktmästarens egna ord om att vattna', 'Vad händer med personens hållning om du byter ut orden?']],
    ['När spelar de exakta orden roll?', 'Pröva att säga varje uppgift med egna ord. I vilken går inget förlorat?'],
    'Siffror och fakta går bra att återge med egna ord. Citat passar när formuleringen är stark eller visar vad en person tycker.'),
  egnaOrdKalla: V('Du berättar vad en bok säger, helt med egna ord. Vad behöver du ändå ha med?',
    'En källhänvisning',
    [['Citattecken runt texten', 'Vad visar citattecken? Är det källans ord eller dina?'],
     ['Ordet citat före texten', 'Är det ett citat när orden är dina egna?']],
    ['Orden är dina. Men vems är innehållet?', 'Fundera på vad läsaren behöver för att kunna hitta boken.'],
    'I ett referat är orden dina men innehållet någon annans. Därför behövs en källhänvisning, till exempel (Norling 2024).'),
  verbet: V('Vilket ord på strecket stämmer med källan?',
    'föreslår',
    [['lovar', 'Har vaktmästaren bestämt att det blir så? Titta på vad källan säger.'],
     ['förbjuder', 'Vill vaktmästaren stoppa odlingen? Läs källan en gång till.']],
    ['Vad gör vaktmästaren: bestämmer, stoppar eller kommer med en idé?', 'Pröva varje ord i meningen och jämför med källan.'],
    'En referatmarkör ska visa vad personen faktiskt gör. Vaktmästaren kommer med ett förslag, varken ett löfte eller ett förbud.',
    ruta('Källan och meningen', TIDN, 'Meningen: Samir Nordin ___ att klasserna börjar med tre odlingslådor (Lillviks Tidning 2026).')),
  parentes: V('Du citerar en mening ur boken. Vilken källhänvisning följer mallen?',
    '(Norling 2024, s. 18)',
    [['(Gröna skolgårdar, s. 18)', 'Vad står först i källhänvisningen: titeln eller den som har skrivit?'],
     ['(Norling 2024)', 'Den passar efter ett referat. Vad behövs mer när du citerar en bok?']],
    ['Vilka tre uppgifter behövs när du citerar en bok?', 'Pricka av: efternamn, årtal och sida.'],
    'Efter ett citat ur en bok skriver du efternamn, årtal och sida. Då hittar läsaren både boken i källförteckningen och orden på sidan.',
    ruta(BOK, S18)),

  /* Spår 2 */
  avskriven: V('Vilken mening i Tovas text är avskriven utan att det syns?',
    'Mening 3',
    [['Mening 1', 'Hur visar Tova vilka ord som är Norlings i den meningen?'],
     ['Mening 2', 'Står den formuleringen i enkäten, eller har Tova räknat och skrivit själv?']],
    ['Vilka ord är källans, och vilka är Tovas?', 'Jämför varje mening med källorna. Kontrollera sedan om kopierade ord har citattecken.'],
    'Mening 3 står ordagrant i boken. Källhänvisningen räcker inte: läsaren tror att orden är Tovas. Meningen behöver citattecken och sida, eller egna ord.',
    ruta('Källor och Tovas text', BOK + ' ' + S18, ENKAT, 'Tovas text: (1) Norling kallar skolträdgården ”ett klassrum utan tak” (Norling 2024, s. 18). (2) Drygt hälften av dem som svarade ville ha en trädgård (Elevrådet Ekdalsskolan 2026). (3) Den som odlar själv får se hela vägen från frö till mat (Norling 2024).')),
  raddaCitat: V('En mening ska bli ett korrekt citat. Vilken version är rätt?',
    'Norling skriver att ”den som odlar själv får se hela vägen från frö till mat” (Norling 2024, s. 18).',
    [['Norling skriver att ”den som odlar själv får följa hela vägen från frö till mat” (Norling 2024, s. 18).', 'Jämför orden innanför citattecknen med källan. Är alla likadana?'],
     ['Norling skriver att ”den som odlar själv får se hela vägen från frö till mat” (Gröna skolgårdar 2024).', 'Titta på källhänvisningen. Vad ska stå där när du citerar en bok?']],
    ['Vilka krav ställs på ett citat ur en bok?', 'Kontrollera två saker i varje version: orden innanför citattecknen och uppgifterna i parentesen.'],
    'Citatet har källans exakta ord, citattecken och en källhänvisning med efternamn, årtal och sida.',
    ruta(BOK, S18)),
  bastaReferat: V('Vilken mening är det bästa referatet av källans andra mening?',
    'Norling varnar för att många tappar lusten om ingen har planerat skötseln under sommaren (Norling 2024).',
    [['Norling skriver att växterna torkar utan en plan för sommaren, och att många tröttnar då (Norling 2024).', 'Jämför med källan. Hur många av orden är egna?'],
     ['Norling menar att skolans växter torkar varje sommar och att alla därför borde sluta odla (Norling 2024).', 'Är formuleringen egen? Ja. Men säger källan verkligen detta?']],
    ['Vad kräver ett bra referat av orden och av innehållet?', 'Pröva varje mening två gånger: Är orden dina egna? Stämmer innehållet?'],
    'Ett bra referat har nya ord men samma innehåll. En av meningarna har bara möblerat om källans ord, och en annan påstår något som Norling inte skriver.',
    ruta(BOK, S19)),
  varforCitat: V('Varför passar vaktmästarens ord bra som citat?',
    'De visar tydligt vad Nordin själv känner inför arbetet.',
    [['De innehåller fakta som bara går att återge ordagrant.', 'Är det fakta eller en persons hållning? Går fakta att skriva med egna ord?'],
     ['De är längre än ett referat och fyller därför ut texten.', 'Är det ett bra skäl för läsaren? Vad får läsaren ut av just de orden?']],
    ['Vad skulle gå förlorat om du skrev om orden?', 'Tänk på de tre vanliga skälen att citera: stark formulering, åsikt i egna ord, definition.'],
    'Citera när de exakta orden spelar roll. Här hör läsaren Nordins egen röst: viljan att hjälpa och gränsen för vad en person klarar.',
    ruta('Ur Lillviks Tidning', '– Jag hjälper gärna till, men jag kan inte vattna ensam hela sommaren, säger Samir Nordin, vaktmästare på Ekdalsskolan.')),
  hakparentes: V('Vad visar tecknet […] i citatet?',
    'Att skribenten har tagit bort ord',
    [['Att personen gjorde en paus', 'Vem har satt dit tecknet: den som talade eller den som citerar?'],
     ['Att några ord inte gick att höra', 'Jämför med originalet. Vad har hänt med orden där emellan?']],
    ['Vad skiljer citatet från originalet?', 'Lägg texterna bredvid varandra och jämför dem ord för ord.'],
    '[…] kallas utelämning. Tecknet är ärligt mot läsaren: här fanns det fler ord. Det som är kvar måste ändå betyda samma sak som i källan.',
    ruta('Originalet och citatet', 'Originalet: ”Växthuset, som byggdes av en slöjdklass för flera år sedan, behöver nya fönster.”', 'Citatet: ”Växthuset […] behöver nya fönster.”')),
  ingenSida: V('Efter citatet av vaktmästaren står det (Lillviks Tidning 2026), utan sidnummer. Varför är det rätt?',
    'Artikeln är en webbsida utan sidor',
    [['Citatet är för kort för ett sidnummer', 'Ett kort citat ur en bok har sidnummer. Vad är annorlunda med den här källan?'],
     ['Årtalet gör att sidan inte behövs', 'Boken av Norling har också årtal. Behövs sidan där?']],
    ['Vad är det för sorts källa?', 'Titta på adressen i källan. Hur skiljer den sig från en bok?'],
    'Sidnummer skrivs när källan har sidor, till exempel en bok. På en webbsida räcker avsändaren och årtalet.',
    ruta('Källan', TIDN)),
  kolon: V('Vilken mening har rätt skiljetecken?',
    'Nordin säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).',
    [['Nordin säger: Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).', 'Hur många citattecken finns det? Var börjar Nordins ord?'],
     ['”Nordin säger: Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).', 'Vilka ord står innanför citattecknen? Har Nordin sagt alla?']],
    ['Vilka ord är Nordins?', 'Citattecknen ska stå precis runt de ord som Nordin har sagt.'],
    'Efter kolon kommer citatet med stor bokstav och citattecken på båda sidor. Orden ”Nordin säger” är skribentens och står utanför.'),
  forManga: V('Vilket råd hjälper Elias mest?',
    'Referera det mesta och behåll ett citat',
    [['Ta bort källhänvisningarna så att det flyter', 'Hur ska läsaren då veta varifrån uppgifterna kommer?'],
     ['Lägg till ett citat ur enkäten som avslutning', 'Vems ord hörs mest i stycket redan nu?']],
    ['Hur mycket av stycket har Elias formulerat själv?', 'Stryk allt som står innanför citattecken. Vad är kvar?'],
    'I en utredande text bär dina egna ord innehållet. Elias kan referera två av källställena och spara citatet där orden är starkast.',
    ruta('Elias stycke', 'Norling skriver att ”en skolträdgård är ett klassrum utan tak” (Norling 2024, s. 18). Norling skriver att ”en trädgård sköter sig inte själv” (Norling 2024, s. 19). Nordin säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).')),
  vems: V('Vad får läsaren inte veta i den här meningen?',
    'Vem som har kommit med förslaget',
    [['Vilket år förslaget publicerades', 'Titta i parentesen. Vad står efter namnet?'],
     ['Hur många lådor förslaget gäller', 'Läs början av meningen. Finns antalet där?']],
    ['Låter meningen som ett faktum eller som någons idé?', 'Pröva att sätta in en referatmarkör. Vems namn skulle stå där?'],
    'Meningen låter som ett beslut, men det är vaktmästarens förslag. Tydligare: Enligt vaktmästaren Samir Nordin bör skolan börja med tre odlingslådor (Lillviks Tidning 2026).',
    ruta('Meningen', 'Skolan ska börja med tre odlingslådor (Lillviks Tidning 2026).')),

  /* Spår 3 */
  sammanhang: V('Vad är problemet med hur Tova använder citatet?',
    'Det får Norling att säga något annat än i boken',
    [['Det innehåller ett ord som inte finns i boken', 'Jämför citatet med källan, ord för ord. Skiljer något?'],
     ['Det saknar uppgift om var orden står i boken', 'Titta i parentesen. Vad behövs efter ett citat ur en bok?']],
    ['Orden kan vara rätt utan att citatet är ärligt. Vad mer behöver du pröva?', 'Läs hela meningen på sidan 20. Vad kommer efter den del som Tova har valt?'],
    'Orden är rätt återgivna, men Tova har kapat meningen. Norling menar att odlandet är viktigare än skörden, inte att trädgården är onödig. Citatet är ryckt ur sitt sammanhang.',
    ruta('Källan och Tovas mening', BOK + ' ' + S20, 'Tova skriver: Till och med Norling skriver att ”det är inte skörden som är det viktiga” (Norling 2024, s. 20), så skolan behöver ingen trädgård.')),
  arlig: V('Vilken mening återger ärligast vad Norling menar?',
    'Enligt Norling betyder det mer att eleverna får följa växandet än hur mycket de skördar (Norling 2024).',
    [['Enligt Norling är skörden helt oviktig, och därför kan skolan lika gärna välja något annat än odling (Norling 2024).', 'Vad är viktigt enligt slutet av Norlings mening? Finns det med här?'],
     ['Enligt Norling lär sig eleverna mer av att följa något som växer än av vanliga lektioner i klassrummet (Norling 2024).', 'Vad jämför Norling med: skörden eller lektionerna?']],
    ['Vilka två saker ställer Norling mot varandra?', 'Dela källans mening vid ordet utan. Vad står på varje sida?'],
    'Norling jämför skörden med att följa något som växer, och tycker att det senare är viktigast. Ett ärligt referat har med båda leden och lägger inte till något.',
    ruta(BOK, S20)),
  forkorta: V('Du vill korta rektorns mening. Vilken version är både korrekt och ärlig?',
    'Rektorn skriver att ”en skolträdgård är […] en fin idé, men den får inte ta tid från lektionerna” (Lund 2026).',
    [['Rektorn skriver att ”en skolträdgård är en fin idé, men den får inte ta tid från lektionerna” (Lund 2026).', 'Jämför med källan. Ser läsaren att något är borttaget?'],
     ['Rektorn säger ja till förslaget och skriver att ”en skolträdgård är […] en fin idé” (Lund 2026).', 'Vilket villkor har rektorn? Får läsaren veta det?']],
    ['Vad måste synas när du kortar, och vad måste finnas kvar?', 'Leta efter två saker: tecknet för utelämning och rektorns villkor.'],
    'Utelämningen markeras med […], och rektorns villkor är kvar. Utan villkoret skulle läsaren tro att rektorn redan har sagt ja.',
    ruta('Källan', BREV)),
  bada: V('Vilken mening beskriver rätt vad vaktmästaren och rektorn har gemensamt?',
    'Både Nordin och Lund är positiva men sätter en gräns (Lillviks Tidning 2026; Lund 2026).',
    [['Både Nordin och Lund vill börja med tre odlingslådor (Lillviks Tidning 2026; Lund 2026).', 'Vem av dem nämner lådorna? Kontrollera båda källorna.'],
     ['Både Nordin och Lund oroar sig för lektionstiden (Lillviks Tidning 2026; Lund 2026).', 'Vad oroar sig vaktmästaren för? Är det samma sak som rektorn?']],
    ['Vad säger var och en före och efter ordet men?', 'Skriv två stödord per person: vad är bra, och vad är problemet?'],
    'Båda är positiva men sätter en gräns: Nordin kan inte vattna ensam hela sommaren, och Lund vill inte att lektionerna får mindre tid. Lådorna och lektionstiden nämns bara av en av dem.',
    ruta('Två källor', TIDN, BREV)),
  siffror: V('Vilket referat av enkäten är korrekt?',
    'Drygt hälften av dem som svarade ville ha en skolträdgård (Elevrådet Ekdalsskolan 2026).',
    [['Drygt hälften av alla elever på Ekdalsskolan vill ha en skolträdgård (Elevrådet Ekdalsskolan 2026).', 'Vet du att alla elever på skolan har svarat?'],
     ['Nästan hälften av dem som svarade var emot en skolträdgård (Elevrådet Ekdalsskolan 2026).', 'Är den som inte har någon åsikt emot? Vad svarade de olika grupperna?']],
    ['Vilka har svarat, och vad har de svarat på?', 'Räkna: 99 av 180. Fundera sedan på vilka de 180 är.'],
    '99 av 180 är 55 procent, alltså drygt hälften av de svarande. Källan säger inte hur många elever skolan har, så resultatet får inte skrivas om till alla.',
    ruta('Källan', ENKAT)),
  blockcitat: V('Du behöver citera ett stycke på sex rader ur en bok. Hur visar du det enligt många mallar?',
    'I ett eget stycke med indrag, utan citattecken',
    [['Inne i din egen mening, med citattecken runt om', 'Så gör man med korta citat. Hur skulle meningen bli att läsa med sex rader i?'],
     ['I ett eget stycke med indrag, utan källhänvisning', 'Hur hittar läsaren orden i boken om källan inte står där?']],
    ['Hur kan läsaren se att ett långt stycke är någon annans ord?', 'Fundera på vad formen kan visa, och vad som alltid måste finnas med.'],
    'Långa citat, ofta mer än ungefär tre rader, skrivs som blockcitat. Indraget visar att orden är citerade, och källhänvisningen med sida står efteråt. Ofta är det ändå bättre att referera.'),
  tidningenISt: V('Orden är Samir Nordins. Varför står det ändå (Lillviks Tidning 2026) efter citatet?',
    'Det är i tidningen som läsaren kan hitta orden',
    [['Det är tidningen som står för åsikten i citatet', 'Vem har åsikten, och vem har bara återgett den?'],
     ['Det är Nordin som har skrivit artikeln i tidningen', 'Hur är Nordin med i artikeln: som skribent eller intervjuad?']],
    ['Vad är en källhänvisning till för?', 'Skilj på den som säger något och den text där det står.'],
    'Namnet i meningen visar vem som talar. Källhänvisningen visar var orden är publicerade, så att läsaren kan kontrollera dem.',
    ruta('Meningen', 'Samir Nordin säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).')),
  synonymbyte: V('Vad är den viktigaste kritiken mot Noahs referat?',
    'Det ligger för nära källans formulering',
    [['Det ändrar innehållet i källans mening', 'Betyder meningarna olika saker? Jämför vad de säger.'],
     ['Det visar inte vem som har tanken', 'Titta på meningens två första ord. Vad gör de?']],
    ['Vad skulle du se om du lade meningarna bredvid varandra?', 'Räkna hur många ord Noah har bytt, och titta på ordföljden.'],
    'Noah har bytt några ord men behållit hela meningens bygge. Läs källan, lägg undan den och säg innehållet högt. Skriv sedan det du sa.',
    ruta('Källan och Noahs referat', BOK + ' ' + S18, 'Noah skriver: Enligt Norling får den som planterar själv se hela resan från frö till mat (Norling 2024).')),
  versioner: V('Vad gör version B till en bättre utredande text än version A?',
    'Källorna kopplas ihop med skribentens ord',
    [['Den bygger på fler källor än version A', 'Räkna källorna i båda versionerna. Skiljer antalet?'],
     ['Den klarar sig helt utan citat', 'Titta efter citattecken i version B. Finns det några?']],
    ['Vad är lika i versionerna, och vad är annorlunda?', 'Titta på hur meningarna hänger ihop: vilka ord binder källorna till varandra?'],
    'I version A staplas två citat. I version B visar skribenten med egna ord hur källorna hänger ihop, och citatet får stå där de exakta orden betyder mest.',
    ruta('Vem ska sköta odlingen?', 'Version A: Norling skriver att ”en trädgård sköter sig inte själv” (Norling 2024, s. 19). Nordin säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).',
      'Version B: Skötseln under sommaren är den stora frågan. Norling varnar för att odlingen torkar om ingen har planerat (Norling 2024). Samma oro finns på Ekdalsskolan, där vaktmästaren säger: ”Jag kan inte vattna ensam hela sommaren” (Lillviks Tidning 2026).'))
};

/* ---------- Del 2: Källkritik i digitala miljöer (svenska-ak9-kallkritik-digitalt) ---------- */
const SAL = ruta('Lillviks Tidning granskar en bild',
  'Bilden på en säl i Lillviks simhall är skapad med AI. Klockan på väggen har tretton siffror, och skuggorna faller åt olika håll. Vi har också ringt simhallen. – Här har ingen säl badat, säger badmästaren Ida Ek.',
  'Ansvarig utgivare: Omid Falk');

const D = {
  /* Spår 1 */
  algoritm: T('Vad kallas de regler som en app följer när den väljer vad som ska visas i ditt flöde?', 'algoritm', ['algoritmen','algoritmer','en algoritm','algoritmerna','rekommendationsalgoritm','rekommendationsalgoritmer'],
    ['Ordet används också i matematik och programmering. Vilket ord är det?', 'Det är samma ord som för en steg-för-steg-metod när man räknar, till exempel med uppställning.'],
    'En algoritm är regler som en dator följer. I ett flöde räknar den till exempel på vad du har gillat, delat och tittat länge på.',
    'Tänk på programmering. Vad kallas en rad regler som datorn följer steg för steg?'),
  katter: V('Varför fylls Noors flöde av katter?',
    'Appen har märkt hur länge Noor tittar',
    [['Appen har märkt vad Noor har gillat', 'Läs texten igen. Har Noor tryckt på gilla?'],
     ['Appen visar samma videor för alla', 'Vad ser Noors syskon i samma app?']],
    ['Vad har Noor gjort i appen?', 'Jämför det Noor gör i appen med det Noor aldrig gör.'],
    'Algoritmen räknar inte bara gillningar. Även hur länge du stannar kvar är en signal om vad du vill se mer av.',
    ruta('Noors flöde', 'Noor gillar aldrig några inlägg, men i går såg Noor tre kattvideor från början till slut. I dag handlar nästan hela flödet om katter. Noors syskon använder samma app och ser mest matlagning.')),
  deepfake: V('Vad är en deepfake?',
    'En video där AI får någon att säga något den aldrig har sagt',
    [['En äkta video som är gammal men delas som om den vore helt ny', 'En sådan video kan lura, men är den ändrad med AI?'],
     ['En äkta video som har fått en rubrik som inte alls stämmer', 'Vad är falskt där: videon eller texten runt den?']],
    ['Vad i ordet visar att något är förfalskat?', 'Fake betyder falsk. I vilket fall är det själva videon som är falsk?'],
    'I en deepfake är videon eller ljudet gjort eller ändrat med AI, så att en person verkar säga eller göra något som inte har hänt.'),
  bildsok: V('Vad kan en omvänd bildsökning visa?',
    'Var bilden har publicerats tidigare',
    [['Om texten till bilden är sann', 'Kan en sökning avgöra det åt dig? Vad är det du får som träffar?'],
     ['Hur många som har gillat bilden', 'Den siffran finns i appen. Vad får du veta när du söker med själva bilden?']],
    ['Vad jämför sökmotorn din bild med?', 'Du söker med en bild i stället för med ord. Vad blir träffarna?'],
    'I en omvänd bildsökning söker du med själva bilden. Träffarna är sidor där bilden eller liknande bilder finns. Då kan du upptäcka att bilden är gammal, ändrad eller från en annan plats.'),
  finnsBoken: V('En chattbot med AI hänvisar till en bok som du inte känner till. Hur tar du bäst reda på om boken finns?',
    'Jag söker i bibliotekets katalog',
    [['Jag frågar samma chattbot igen', 'Vad händer om chattboten har fel även andra gången? Var kan du få ett svar från någon annan?'],
     ['Jag ser om titeln låter riktig', 'Kan en titel låta riktig utan att boken finns?']],
    ['Vem kan svara, förutom chattboten?', 'Leta efter det sätt som använder en annan, oberoende källa.'],
    'AI-texter kan låta säkra och ändå hänvisa till källor som inte finns. Kontrollera därför källan någon annanstans, till exempel hos biblioteket.'),
  vilkenFraga: V('Du öppnar en ny flik och ser att Lillviks Tidning inte skriver något om palmerna. Vilken av frågorna har du arbetat med?',
    'Vad säger andra källor?',
    [['Vem står bakom kontot?', 'Då skulle du ha undersökt kontot. Var letade du i stället?'],
     ['Är bilden ändrad?', 'Då skulle du ha undersökt bilden. Vad undersökte du i stället?']],
    ['Vad letade du efter i den nya fliken?', 'Pröva varje fråga: Kan tidningens webbplats ge svar på den?'],
    'Att lämna inlägget och se vad andra skriver är att läsa brett. Skriver ingen annan om en så ovanlig händelse är det ett skäl att vara försiktig.',
    ruta('Inlägg från @lillvik_live_nu', '”Nu växer det PALMER på stranden i Lillvik! Dela!”', '[Bild: tre palmer på en strand]')),
  tecken: V('Vilken del av bilden kan vara ett tecken på att den är skapad med AI?',
    'Skylten ovanför dörren',
    [['Regnet på gatan', 'Kan det se ut så på ett vanligt foto? Leta efter något som inte brukar finnas i verkligheten.'],
     ['Cyklarna vid väggen', 'Är det något konstigt med cyklarna enligt beskrivningen?']],
    ['Vad i beskrivningen skulle vara konstigt på ett vanligt foto?', 'Ta en sak i taget: Finns den så i verkligheten?'],
    'Text som inte går att läsa kan vara ett tecken på AI. Men det är inget bevis, och många AI-bilder saknar sådana fel. Kontrollera därför också avsändaren och andra källor.',
    ruta('Beskrivning av en bild', 'En gata i regn. Tre cyklar står lutade mot en vägg. Ovanför en dörr hänger en skylt med tecken som liknar bokstäver men inte bildar några ord.')),
  sponsrat: V('Varför visas inlägget om ryggsäckar i Elias flöde?',
    'Ett företag har betalat för det',
    [['En av Elias kompisar har delat det', 'Titta på hur inläggen är märkta. Vilket kommer från en kompis?'],
     ['Elias följer det kontot', 'Vilket konto följer Elias, enligt texten?']],
    ['Vad står det i början av varje rad?', 'Jämför märkningen på de tre inläggen.'],
    'Ordet Sponsrat visar att någon har betalat för att inlägget ska synas. Flödet blandar alltså reklam med sådant som algoritmen har valt och sådant du själv följer.',
    ruta('Tre inlägg i Elias flöde', 'Du följer @lillviks_basket: ”Match på lördag klockan 14.”', 'Sponsrat: ”Ryggsäcken som håller för allt.”', 'Delat av din kompis Hiba: ”Vilken fin solnedgång!”')),
  sakrast: V('Du får en video där rektorn säger att skolan börjar klockan elva i morgon. Vad ger det säkraste beskedet?',
    'Att läsa på skolans webbplats',
    [['Att titta på videon flera gånger', 'En falsk video kan se helt äkta ut. Var kan du kontrollera själva uppgiften?'],
     ['Att fråga den som skickade den', 'Vet den personen mer än du? Vem bestämmer om skoltiderna?']],
    ['Vem har ansvar för uppgiften om skolans tider?', 'Fundera på var skolan själv brukar berätta om ändringar.'],
    'Gå till den som har ansvar för uppgiften. Står det inget på skolans webbplats kan du fråga en lärare innan du skickar något vidare.'),

  /* Spår 2 */
  kanslor: V('Varför kan inlägg som gör många arga få stor spridning?',
    'Många reagerar, och algoritmen räknar det som intresse',
    [['Algoritmen har kontrollerat att det som står är viktigt', 'Vad räknar en algoritm på: om något är sant och viktigt eller vad folk gör?'],
     ['Inlägg som gör folk arga visas alltid i tidsordning', 'Hur skulle tidsordning ge just de inläggen mer spridning?']],
    ['Vad gör människor med ett inlägg som väcker känslor?', 'Fundera på vilka signaler som algoritmen kan mäta.'],
    'Kommentarer, delningar och tittartid är signaler. Algoritmen ser att folk reagerar, men inte om det de reagerar på är sant.'),
  cykelrapport: V('Vilken slutsats är rimligast?',
    'Siffran behöver stöd av en källa som går att hitta',
    [['Siffran stämmer nog, eftersom den är så noggrant angiven', 'Kan en exakt siffra vara fel? Vad har Maja upptäckt om rapporten?'],
     ['Siffran är för hög, så i verkligheten cyklar färre elever', 'Vet du det? Vad säger texten om den verkliga siffran?']],
    ['Vad vet Maja säkert efter sin sökning?', 'Skilj på tre saker: att siffran är rätt, att den är fel och att den inte går att kontrollera.'],
    'Maja vet inte om siffran är rätt eller fel, bara att källan inte går att hitta. AI-texter kan låta säkra och ändå ha källor som inte finns. Använd inte siffran förrän en annan källa stöder den.',
    ruta('Maja frågar en chattbot med AI', 'Svaret: ”Enligt Cykelrapporten 2025 cyklar 63 procent av alla niondeklassare till skolan.”', 'Maja söker på flera ställen men hittar ingen rapport med det namnet.')),
  titta: V('Varför räcker det inte att titta noga för att avgöra om en video är äkta?',
    'AI-videor kan sakna synliga fel',
    [['Äkta videor har alltid sämre bild', 'Stämmer det för alla videor du har sett?'],
     ['AI-videor är alltid mycket korta', 'Går det att säga alltid om en teknik som ändras hela tiden?']],
    ['Vad händer med de synliga felen när tekniken utvecklas?', 'Var försiktig med svar som säger alltid.'],
    'Konstiga händer eller en mun som inte följer rösten kan vara tecken. Men tekniken blir bättre, så du behöver också kontrollera avsändaren och andra källor.'),
  bubbla: T('Vad kallas det när du mest får se sådant som liknar det du redan gillar? Skriv ett sammansatt ord.', 'filterbubbla', ['filterbubblan','en filterbubbla','filterbubblor','filter bubbla','ekokammare','en ekokammare'],
    ['Något sorterar vad du får se, och du är liksom innesluten. Vilka två ord kan beskriva det?', 'Första delen är något som släpper igenom en del och stoppar resten.'],
    'Det kallas filterbubbla. Ett närliggande ord är ekokammare, när människor mest möter andra som tycker likadant. Forskare är inte överens om hur stor effekten är, men det är bra att veta att flödet inte visar allt.',
    'Ordet har två delar. Vad kallas något som bara släpper igenom en del? Och vad kan man vara innesluten i?'),
  allaTycker: V('Omar säger: ”Alla vill ha kortare sommarlov, det ser man ju.” Vilket svar är bäst?',
    'Ditt flöde är ett urval, inte en undersökning.',
    [['Ditt flöde visar vad de flesta i landet tycker.', 'Vem har valt ut det som visas för Omar?'],
     ['Ditt flöde är fel, för ingen vill ha det så.', 'Vet du att ingen vill det? Vad vet du om hur flödet väljs?']],
    ['Vilka åsikter får Omar se, och vem har valt dem?', 'Fundera på vad som skulle krävas för att veta vad alla tycker.'],
    'Algoritmen väljer efter vad Omar har gillat och tittat på. Därför säger flödet mer om Omars vanor än om vad alla tycker.',
    ruta('Omars flöde', 'Omar gillade ett inlägg om att sommarlovet borde bli kortare. En vecka senare handlar vart fjärde inlägg i flödet om det, och alla tycker likadant.')),
  bron: V('Vad visar bildsökningen?',
    'Att bilden är äldre än inlägget påstår',
    [['Att bilden är skapad med hjälp av AI', 'Säger träffarna något om hur bilden är gjord? Vad säger de om tiden?'],
     ['Att bron har rasat två gånger', 'Vilken plats handlar den äldre artikeln om?']],
    ['Vilka uppgifter skiljer sig mellan inlägget och träffen?', 'Jämför datum och plats i de två texterna.'],
    'Bilden fanns redan 2019 och visar en annan plats. En bild kan alltså vara ett vanligt foto och ändå användas för att lura någon.',
    ruta('Inlägget och träffen', 'Inlägg i dag: ”Bron i Lillvik rasade i morse! Se bilden!”', 'Träff i omvänd bildsökning, från 2019: samma bild i en artikel om en gammal bro som revs i Storvik.')),
  svagast: V('Du undrar om en bild från ett okänt konto är äkta. Vilken kontroll är svagast?',
    'Att fråga kontot om bilden är äkta',
    [['Att söka på nätet med själva bilden', 'Vad kan du få veta med en omvänd bildsökning? Är det kontot som bestämmer svaret?'],
     ['Att se om lokala medier skriver om det', 'Är medierna beroende av kontot? Vad kan de ha tagit reda på själva?']],
    ['Vem kan ha skäl att inte svara ärligt?', 'Fråga för varje kontroll: Kommer svaret från någon annan än avsändaren?'],
    'Den som vill lura dig svarar knappast ärligt. Bra kontroller går utanför kontot: bildsökning och andra, oberoende källor.'),
  kompis: V('En kompis har delat en bild på en älg i matsalen. Vilket svar är både vänligt och källkritiskt?',
    '”Kul bild! Kontot är nytt och ingen annan skriver om älgen. Ska vi söka efter bilden?”',
    [['”Hur kan du gå på det där? Alla ser att bilden är falsk. Ta bort den innan någon ser!”', 'Hur skulle kompisen känna sig? Får kompisen veta hur man kontrollerar?'],
     ['”Kul bild! Jag delar den också, så får vi se om någon annan vet om den är äkta.”', 'Vad händer med bilden om den är falsk och ni delar den?']],
    ['Vad behöver svaret innehålla för att hjälpa?', 'Pricka av: vänlig ton, ett skäl till att tvivla och ett förslag på kontroll.'],
    'Svaret har vänlig ton, två skäl att tvivla och ett förslag på vad ni kan göra tillsammans. Då kan kompisen ändra sig utan att skämmas.'),
  bryta: V('Sara tycker att flödet har blivit ensidigt. Vad gör det troligen mer varierat?',
    'Att själv söka efter andra ämnen',
    [['Att titta klart på det som visas', 'Vilken signal får algoritmen av det?'],
     ['Att kommentera att det är tråkigt', 'Kan en algoritm räkna även en sur kommentar som intresse?']],
    ['Vad lär sig algoritmen av det Sara gör?', 'Fråga för varje förslag: Visar det intresse för något nytt eller för samma sak igen?'],
    'När Sara söker efter något annat får algoritmen nya signaler. Tittartid och kommentarer på det gamla kan i stället ge mer av samma sak.'),

  /* Spår 3 */
  haller: V('Vilket av tidningens skäl hade hållit även om bilden hade varit helt utan synliga fel?',
    'Badmästarens svar',
    [['Klockans siffror', 'Hur skulle klockan se ut på en bild utan fel?'],
     ['Skuggornas riktning', 'Är det ett tecken i bilden eller en uppgift från någon annan?']],
    ['Vilka skäl handlar om bilden, och vilket handlar om verkligheten?', 'Tänk dig att bilden görs om med bättre teknik. Vilka skäl försvinner då?'],
    'Klockan och skuggorna är fel i bilden, och sådana fel kan försvinna när tekniken blir bättre. Tidningen kontrollerade också med någon på platsen. Den metoden fungerar hur bra bilden än är.', SAL),
  beskuren: V('Vilken beskrivning av inlägget om elevrådets möte stämmer bäst?',
    'Fotot är äkta, men beskärningen ger en falsk bild.',
    [['Fotot är äkta, så det som står i inlägget är sant.', 'Vad syns i hela fotot? Stämmer det med texten?'],
     ['Fotot är en deepfake, eftersom det lurar läsaren.', 'Har AI skapat eller ändrat något här? Vad har hänt med fotot?']],
    ['Vad har någon gjort med fotot innan det lades upp?', 'Pröva två frågor var för sig: Är fotot äkta? Är texten sann?'],
    'Ingenting i fotot är skapat med AI. Men när en del skärs bort ändras betydelsen. En äkta bild kan alltså vilseleda, precis som ett citat ur sitt sammanhang.',
    ruta('Två versioner av samma foto', 'Inlägget: ”Ingen kom till elevrådets möte!” Fotot visar en rad tomma stolar.', 'Hela fotot: Till höger om de tomma stolarna sitter ett trettiotal elever.')),
  sammaKalla: V('Varför blir uppgiften inte säkrare av att chattboten säger samma sak som Faktahörnan?',
    'Chattbotens svar bygger på samma sajt',
    [['Chattbotar har fel i allt de skriver', 'Stämmer det alltid? Titta på vad det här svaret bygger på.'],
     ['Faktahörnan är äldre än svaret', 'Spelar åldern roll här? Varifrån kommer uppgiften från början?']],
    ['Hur många har egentligen tagit reda på uppgiften?', 'Följ uppgiften bakåt: Vem har hämtat den från vem?'],
    'Två texter säger samma sak, men den ena bygger på den andra. De är inte oberoende av varandra, så det finns fortfarande bara en källa.',
    ruta('Två texter', 'Sajten Faktahörnan, faktahornan.example: ”Lillvik har landets äldsta glasskiosk.”', 'Svar från en chattbot med AI: ”Landets äldsta glasskiosk finns i Lillvik (källa: faktahornan.example).”')),
  skyller: V('Vad är klokast att tänka?',
    'Påståendet om AI behöver också kontrolleras.',
    [['Företaget vet bäst om videon är äkta eller inte.', 'Vad tjänar företaget på att videon är falsk?'],
     ['Videon är äkta, för den låg på företagets konto.', 'Det är ett skäl att tro det. Men räcker det? Vad kan ha hänt med ett konto?']],
    ['Vad vinner företaget på sitt svar, och vad vet du säkert?', 'Var lika kritisk mot förklaringen som mot videon.'],
    'AI gör det också möjligt att avfärda en äkta video som falsk. Leta efter fler källor: Vad stod det i kampanjen? Vad skriver tidningar eller andra kunder?',
    ruta('Vem har rätt?', 'I en video på butiken Bergos konto lovar chefen gratis frakt hela året. När kunder klagar på fraktavgiften svarar butiken: ”Videon är gjord med AI. Vi har aldrig lovat det.”')),
  ansvar: V('En falsk bild har fått stor spridning. Vilket argument handlar om plattformens ansvar?',
    'Den som väljer vad som visas kan också begränsa det.',
    [['Den som gjorde bilden visste att den inte var sann.', 'Vem gjorde bilden: plattformen eller en användare?'],
     ['Den som trycker på dela har tid att kontrollera först.', 'Vem är det som trycker på dela?']],
    ['Vad gör en plattform som en vanlig användare inte gör?', 'Byt ut ”den som” mot skaparen, delaren eller plattformen. Vad passar var?'],
    'Plattformens algoritm väljer vad som syns i flödena, och därför kan plattformen också minska spridningen. De andra argumenten gäller den som skapade bilden och den som delade den. Alla tre kan ha ett ansvar.'),
  nyanserad: V('Vilket påstående om algoritmer och flöden är mest välgrundat?',
    'Flödet kan bli ensidigt, men hur mycket det påverkar oss diskuteras.',
    [['Flödet gör att alla till slut bara möter en enda åsikt i sin vardag.', 'Möter man åsikter bara i sitt flöde? Leta efter ord som gör påståendet för stort.'],
     ['Flödet påverkar inte vad man ser, eftersom man själv väljer sin app.', 'Vem väljer ordningen på inläggen när du väl har öppnat appen?']],
    ['Vilka påståenden går för långt åt något håll?', 'Leta efter ord som alla, bara och inte. Håller påståendet även med dem?'],
    'Algoritmer påverkar vad som visas, men forskare diskuterar hur stor effekten av filterbubblor är. Ett välgrundat påstående säger både vad man vet och vad som är osäkert.'),
  experiment: V('Vilken slutsats har stöd i klassens test?',
    'Tittartiden verkar påverka flödet i den här appen.',
    [['Tittartiden påverkar flödet mer än gillningar gör.', 'Har klassen testat gillningar?'],
     ['Tittartiden styr flödet på samma sätt i alla appar.', 'Hur många appar har klassen testat?']],
    ['Vad gjorde kontona olika, och vad var lika?', 'Jämför varje slutsats med det som klassen faktiskt har prövat.'],
    'Det enda som skilde kontona åt var tittartiden, och flödena blev olika. Klassen har bara testat en app och inga gillningar. Därför passar ett försiktigt ”verkar” bra.',
    ruta('Klass 9A testar en app', 'Klassen använde två nya testkonton i samma app. Konto 1 såg klart alla videor om skateboard. Konto 2 hoppade förbi dem. Inget av kontona gillade eller sökte något.', 'Efter en timme handlade 14 av 20 videor om skateboard i flöde 1, men bara 2 av 20 i flöde 2.')),
  markning: V('En bild i ditt flöde har ingen märkning om AI. Vad kan du dra för slutsats?',
    'Ingen säker, för märkningen kan saknas ändå',
    [['Att den är ett foto, annars vore den märkt', 'Kan någon lägga upp en AI-bild utan att berätta det?'],
     ['Att den är falsk, för äkta bilder brukar märkas', 'Vad brukar en sådan märkning berätta: att bilden är äkta eller gjord med AI?']],
    ['Vad vet du om en märkning inte finns?', 'Tänk ut två olika skäl till att märkningen saknas.'],
    'En märkning är till hjälp när den finns. Att den saknas bevisar ingenting: bilden kan vara ett foto, eller en AI-bild som ingen har märkt. Kontrollera avsändaren och läs brett.'),
  annatInnehall: V('Vad visar det sig när Hiba jämför svaret med boken?',
    'Källan finns, men den stöder inte svaret',
    [['Källan finns, och den stöder svaret', 'Läs bokens mening igen. Säger Ask att antalet ökar?'],
     ['Källan finns inte, så svaret är osäkert', 'Vad har Hiba lånat på biblioteket?']],
    ['Vilka två saker behöver du kontrollera när en AI-text anger en källa?', 'Pröva först om boken finns. Jämför sedan vad den säger med vad chattboten påstår.'],
    'Det räcker inte att källan finns. Den måste också säga det som påstås. Ask skriver att man inte vet, men chattboten gör det till ett säkert faktum.',
    ruta('Svaret och boken', 'Svar från en chattbot med AI: ”Enligt Ask (2024) ökar antalet fjärilar när gräset klipps mer sällan.”', 'Hiba lånar boken. Där står det: ”Vi vet ännu inte hur klippningen påverkar antalet fjärilar i parken.”'))
};

omrade({
  arskurs: 9, amne: 'svenska', omrade: 'informationssokning-och-kallkritik', namn: 'Informationssökning och källkritik',
  vadKanDu: [
    { del:'svenska-ak9-citera-referera', spar:1, uppgift:C.vilketCitat },
    { del:'svenska-ak9-kallkritik-digitalt', spar:1, uppgift:D.katter },
    { del:'svenska-ak9-citera-referera', spar:2, uppgift:C.avskriven },
    { del:'svenska-ak9-kallkritik-digitalt', spar:2, uppgift:D.cykelrapport },
    { del:'svenska-ak9-citera-referera', spar:2, uppgift:C.bastaReferat },
    { del:'svenska-ak9-kallkritik-digitalt', spar:2, uppgift:D.svagast },
    { del:'svenska-ak9-citera-referera', spar:3, uppgift:C.sammanhang },
    { del:'svenska-ak9-kallkritik-digitalt', spar:3, uppgift:D.haller }
  ],
  delar: {
    'svenska-ak9-citera-referera': {
      titel: 'Citera och referera',
      forklaring: [
        'Ett [[citat]] återger källans exakta ord inom citattecken. Efter citatet står en [[källhänvisning]], och [[sidnummer]] om källan har sidor: (Norling 2024, s. 18).',
        'Ett [[referat]] återger innehållet med dina egna ord. En [[referatmarkör]], till exempel enligt, menar eller skriver, visar att tanken är någon annans. Källhänvisningen ska vara med även här: (Norling 2024).',
        'I en [[utredande text]] refererar du det mesta. Citera sparsamt, när de exakta orden spelar roll. Tar du bort ord i ett citat visar du det med […]. Ett citat får aldrig ändra vad källan menade.'
      ],
      exempel: { titel: 'Exempel: Samma källa på två sätt', steg: [
        'Källan: Ström, K. (2025). Läsa ute. Ekbackens förlag, sidan 7: ”En bänk i solen är skolans bästa läsplats.”',
        'Citat: Ström skriver att ”en bänk i solen är skolans bästa läsplats” (Ström 2025, s. 7).',
        'Kontroll: exakta ord, citattecken och sidnummer finns med.',
        'Referat: Enligt Ström finns det ingen plats på skolan som passar bättre för läsning än en solig sittplats utomhus (Ström 2025).',
        'Kontroll: egna ord, referatmarkör och källhänvisning finns med.'
      ] },
      ord: {
        'citat': 'Källans exakta ord, inom citattecken.',
        'referat': 'Källans innehåll återgivet med egna ord.',
        'källhänvisning': 'En kort uppgift i texten om var något kommer ifrån, till exempel (Norling 2024).',
        'sidnummer': 'Vilken sida i boken orden står på. Skrivs s. 18.',
        'referatmarkör': 'Ord som visar att det är någon annans tankar: enligt, menar, skriver, anser.',
        'utredande text': 'En text som undersöker en fråga från flera håll med hjälp av källor.'
      },
      antal: 8,
      spar: {
        1: [C.vilketCitat, C.markor, C.sidan, C.saknas, C.ordagrant, C.hellreReferat, C.egnaOrdKalla, C.verbet, C.parentes],
        2: [C.avskriven, C.raddaCitat, C.bastaReferat, C.varforCitat, C.hakparentes, C.ingenSida, C.kolon, C.forManga, C.vems],
        3: [C.sammanhang, C.arlig, C.forkorta, C.bada, C.siffror, C.blockcitat, C.tidningenISt, C.synonymbyte, C.versioner]
      },
      skriv: {
        uppgift: 'Skriv ett utredande stycke på 5–8 meningar om frågan: Ska fritidsgården Kajen ha en spelkväll varje vecka? Använd alla tre källorna. Ta med ett eller två citat och minst två referat. Avsluta med en egen slutsats.\n\nKälla 1 – Wik, T. (2023). Spela tillsammans. Ekbackens förlag.\nSidan 31: ”Vid ett spelbord är alla värda lika mycket. Den som är ny kan prata om spelet i stället för om sig själv.”\nSidan 32: ”Ett spel med krångliga regler skrämmer bort nybörjare.”\n\nKälla 2 – Fritidsgården Kajen (2026). Enkät om kvällarna. www.kajen.example/enkat [2026-09-14]\n”75 ungdomar svarade. 45 ville ha en spelkväll varje vecka och 30 ville hellre ha filmkväll.”\n\nKälla 3 – Lillviks Tidning (2026). Spelkväll på gång. www.lillvikstidning.example/spel [2026-09-21]\n”– Vi har bara råd att köpa fyra spel i höst, så vi behöver låna resten, säger Dana Roos, fritidsledare på Kajen.”',
        checklista: [
          'Jag har skrivit 5–8 meningar och använt alla tre källorna.',
          'Jag har ett eller två citat, med exakt samma ord som källan och citattecken runt orden.',
          'Jag har minst två referat med egna ord, och det syns vem som säger vad.',
          'Det står en källhänvisning efter varje uppgift, och sidnummer när jag citerar boken.',
          'Min egen slutsats står sist.'
        ],
        exempel: 'Du kan börja så här: Enligt Kajens enkät ville mer än hälften av dem som svarade ha en spelkväll (Fritidsgården Kajen 2026).',
        modell: {
          1: 'Ska Kajen ha en spelkväll varje vecka? Enligt Kajens enkät ville mer än hälften av dem som svarade ha det (Fritidsgården Kajen 2026). Wik skriver att ”vid ett spelbord är alla värda lika mycket” (Wik 2023, s. 31). Fritidsledaren Dana Roos berättar att pengarna bara räcker till fyra spel (Lillviks Tidning 2026). Jag tycker att Kajen ska börja med spelkvällar och be ungdomarna låna ut spel.',
          2: 'Frågan är om fritidsgården Kajen ska ha en spelkväll varje vecka. Intresset finns: enligt Kajens enkät ville 45 av de 75 som svarade ha det (Fritidsgården Kajen 2026). Wik menar att spel också gör det enklare för nya att komma in i samtalet (Wik 2023). Samtidigt varnar Wik för att ”ett spel med krångliga regler skrämmer bort nybörjare” (Wik 2023, s. 32). Ett annat problem är pengarna, som enligt fritidsledaren Dana Roos bara räcker till fyra spel (Lillviks Tidning 2026). Min slutsats är att Kajen bör starta med några enkla spel och låna fler.',
          3: 'Bör Kajen satsa på en spelkväll varje vecka? Enkäten pekar åt det hållet, för tre av fem som svarade ville ha det (Fritidsgården Kajen 2026). Resten ville hellre se film, så önskemålen går isär (Fritidsgården Kajen 2026). Ett skäl för spelen är gemenskapen. Wik skriver att ”vid ett spelbord är alla värda lika mycket” (Wik 2023, s. 31), och menar att den som är ny får något att prata om (Wik 2023). Hindret är ekonomin. Fritidsledaren Dana Roos säger: ”Vi har bara råd att köpa fyra spel i höst” (Lillviks Tidning 2026). Min slutsats är att en spelkväll är värd att pröva, om Kajen väljer spel med enkla regler och låter filmen få en egen kväll ibland.'
        }
      }
    },
    'svenska-ak9-kallkritik-digitalt': {
      titel: 'Källkritik i digitala miljöer',
      forklaring: [
        'Det du ser i ditt [[flöde]] väljs av en [[algoritm]]. Den räknar på vad du gillar, delar och tittar länge på. Därför ser två personers flöden olika ut, och därför kan innehåll som väcker starka känslor få stor spridning. Om du mest får se sådant som liknar det du redan gillar kallas det [[filterbubbla]].',
        'Bilder, röster och videor kan skapas eller ändras med [[AI]]. En video eller ett ljud där AI får en person att verka säga eller göra något som inte har hänt kallas [[deepfake]]. AI-texter kan låta säkra men ha fel och hänvisa till källor som inte finns.',
        'Att titta noga räcker inte alltid. Ställ fyra frågor: Vem står bakom? Var kommer bilden eller uppgiften ifrån? Vad säger andra källor? Kan den vara skapad eller ändrad? Använd [[omvänd bildsökning]] och [[läs brett|läsa brett]].',
        'Om någon sprider en ändrad bild på dig eller någon du känner: dela den inte och prata med en vuxen på skolan.'
      ],
      exempel: { titel: 'Exempel: Snö på midsommar?', steg: [
        'Kontot @vadret_i_lillvik, skapat i förrgår, skriver: ”Snöoväder på midsommarafton!” Bilden visar en snöig gata.',
        'Vem står bakom? Ett nytt konto utan namn.',
        'Var kommer bilden ifrån? En omvänd bildsökning visar samma bild i en artikel från januari 2022.',
        'Vad säger andra källor? Varken väderprognosen eller tidningen nämner snö.',
        'Kan bilden vara skapad eller ändrad? Troligen inte. Den är ett gammalt foto med en ny, falsk text.',
        'Slutsats: Inlägget stämmer inte. Dela det inte.'
      ] },
      ord: {
        'flöde': 'Listan med inlägg och videor som visas i en app.',
        'algoritm': 'Regler som en dator följer, till exempel för att välja vad du ser.',
        'ai': 'Datorprogram som bland annat kan skapa texter, bilder, röster och videor.',
        'filterbubbla': 'När en app mest visar sådant som liknar det du redan har gillat eller tittat på.',
        'deepfake': 'En video eller ett ljud som är gjort med AI, så att någon verkar säga eller göra något som inte har hänt.',
        'omvänd bildsökning': 'Att söka med en bild för att se var den har funnits tidigare.',
        'läsa brett': 'Att lämna sidan och se vad andra, oberoende källor säger.'
      },
      antal: 8,
      spar: {
        1: [D.algoritm, D.katter, D.deepfake, D.bildsok, D.finnsBoken, D.vilkenFraga, D.tecken, D.sponsrat, D.sakrast],
        2: [D.kanslor, D.cykelrapport, D.titta, D.bubbla, D.allaTycker, D.bron, D.svagast, D.kompis, D.bryta],
        3: [D.haller, D.beskuren, D.sammaKalla, D.skyller, D.ansvar, D.nyanserad, D.experiment, D.markning, D.annatInnehall]
      },
      skriv: {
        uppgift: 'En kompis har delat inlägget här nedanför. Skriv ett vänligt svar på 5–8 meningar. Förklara varför bilden kan vara falsk, varför så många ändå har sett den och hur kompisen kan kontrollera den.\n\nInlägg från @lillvik_just_nu (kontot är två veckor gammalt och har inget namn):\n”SE BILDEN: Biblioteket i Lillvik har målats ROSA i natt! Dela innan de tar bort den!”\n[Bilden: ett rosa hus. Bokstäverna på skylten bildar inga ord.]\n3 000 delningar. På bibliotekets webbplats står det ingenting om någon målning.',
        checklista: [
          'Jag har skrivit 5–8 meningar i en vänlig ton.',
          'Jag ger minst två skäl till att bilden kan vara falsk.',
          'Jag förklarar med ordet algoritm varför många har sett inlägget.',
          'Jag föreslår minst två kontroller, och minst en av dem är att se vad någon annan källa säger.'
        ],
        exempel: 'Du kan börja så här: Hej! Vilken rolig bild, men jag är inte säker på att den är äkta. Jag såg att kontot …',
        modell: {
          1: 'Hej! Kul bild, men jag tror inte att den är äkta. Kontot är bara två veckor gammalt och har inget namn. Skylten har bokstäver som inte bildar några ord. Många har delat bilden, och då visar algoritmen den för ännu fler. Du kan söka efter bilden och titta på bibliotekets webbplats. Vill du göra det tillsammans?',
          2: 'Hej! Ett rosa bibliotek vore roligt, men jag tror att bilden kan vara gjord med AI. Kontot är nytt och saknar namn, och bokstäverna på skylten går inte att läsa. Att 3 000 har delat den betyder inte att den är sann. Algoritmen visar sådant som många reagerar på, oavsett om det stämmer. Jag tittade på bibliotekets webbplats, och där står det ingenting om någon målning. Vi kan göra en omvänd bildsökning och se om Lillviks Tidning skriver något. Ska vi vänta med att dela tills vi vet?',
          3: 'Hej! Jag förstår att du delade bilden, för jag blev också nyfiken. Men jag tror inte att den stämmer. Skylten ser konstig ut, vilket kan vara ett tecken på AI, men det är inget bevis. Viktigare är att kontot är nytt och namnlöst, och att bibliotekets egen webbplats inte nämner någon målning. Inlägget säger ”dela innan de tar bort den”, och när många gör det räknar algoritmen det som intresse och sprider bilden vidare. Vi kan söka efter bilden med omvänd bildsökning och se vad lokala medier skriver. Säkrast är att fråga biblioteket, eller att gå förbi och titta!'
        }
      }
    }
  }
});

})();
/* === SLUT: informationssokning-och-kallkritik === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (eget område, finns inte i Lektionsguiden) === */
/* Reglerna följer Språkrådets Frågelåda (de/dem, sin/hans, var/vart, innan/före) och Snabba skrivregler (i dag/idag).
   Före ”som” godtas ofta både ”de” och ”dem” som objekt. Därför finns ingen sådan uppgift här. */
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
const L = { instr:'Välj det ord som ska stå i luckan.' };

/* ---------- Del 1: De, dem, sin och hans (svenska-ak9-pronomen) ---------- */
const P1 = [
  V('___ har redan gått hem.', 'De',
    [['Dem','Byt till ”oss”: ”Oss har redan gått hem.” Hur låter det?'],['Deras','”Deras” visar vem som äger något. Nämns någon sak här?']],
    ['Vilket ord skulle passa om det gällde dig och dina kompisar?','Pröva både ”vi” och ”oss” i luckan.'],
    '”Vi har redan gått hem” fungerar. Där ”vi” passar ska det vara ”de”.', L),
  V('Jag såg ___ på bussen i morse.', 'dem',
    [['de','Byt till ”vi”: ”Jag såg vi på bussen.” Hur låter det?'],['deras','”Deras” visar vem som äger något. Vad skulle de äga här?']],
    ['Vad skulle du säga om någon såg dig och din kompis: såg vi eller såg oss?','Pröva: ”Någon såg ___ på bussen.” med ”vi” och med ”oss”.'],
    '”Någon såg oss på bussen” fungerar. Där ”oss” passar ska det vara ”dem”.', L),
  V('Elias prövar: ”Läraren väntade på oss.” Det låter rätt. Vilket ord ska då stå i ”Läraren väntade på ___.”?', 'dem',
    [['de','Vilket par hör ihop: vi – de eller oss – de?'],['deras','Läraren väntade på några personer. Visar ”deras” personer eller ägande?']],
    ['Vilka ord hör ihop två och två: vi, oss, de, dem?','”Vi” och ”de” gör något. Vilka två ord är kvar?'],
    'Oss och dem är objektsformer. Passar ”oss” ska det vara ”dem”.', L),
  V('Elsa har en egen cykel. ”Elsa tog ___ cykel och åkte hem.”', 'sin',
    [['hennes','Då tror läsaren att cykeln är någon annans. Vems är den?'],['sina','Hur många cyklar är det?']],
    ['Vem äger cykeln, och vem gör något i meningen?','När det är samma person använder man ett särskilt litet ord.'],
    'Elsa är subjekt och äger cykeln. Då heter det ”sin cykel”.', L),
  V('”Kalle ringde hans mormor.” Vems mormor är det, om skribenten har valt rätt ord?', 'Någon annans mormor',
    [['Kalles egen mormor','Vilket ord hade stått om mormodern var Kalles egen?'],['Det går inte att säga','Vad är skillnaden mellan ”sin” och ”hans”?']],
    ['Vilka två ord kan man välja mellan när man visar vem som äger något?','Jämför med ”Kalle ringde sin mormor.”'],
    'Hade det varit Kalles egen mormor skulle det stå ”sin mormor”. ”Hans” pekar på en annan person.', { instr:'Tänk på betydelsen.' }),
  V('Omar städade ___ rum.', 'sitt',
    [['sin','Heter det ”en rum” eller ”ett rum”?'],['sina','Hur många rum handlar det om?']],
    ['Heter det en eller ett rum?','Jämför: min stol, mitt bord, mina böcker. Vilken form hör ihop med ”rum”?'],
    'Det heter ett rum, alltså ”sitt rum”. ”Sin” används vid en-ord och ”sina” vid flera.', L),
  V('Jag mötte ___ utanför bion.', 'henne',
    [['hon','Jämför: heter det ”Du mötte jag” eller ”Du mötte mig”? Vilken form motsvarar det?'],['hennes','”Hennes” visar vem som äger något. Vad är det man möter här?']],
    ['Vem gör något i meningen, och vem blir mött?','Tänk på paret jag och mig. Vilken av formerna hör till den som något händer?'],
    'Den som blir mött är objekt. Då används objektsformen: henne, precis som mig och dem.', L),
  T('Skriv ”de” eller ”dem”: Ska ___ också följa med?', 'de', ['”de”','"de"'],
    ['Vem är det som ska följa med: subjekt eller objekt?','Pröva samma fråga med ”vi” och ”oss”.'],
    '”Ska vi också följa med?” fungerar. Där ”vi” passar ska det vara ”de”.',
    'Byt ut ordet mot ”vi” och sedan mot ”oss”. Vilket låter rätt?', { instr:'Skriv ordet som ska stå i luckan.' }),
  V('”Sara mötte Amira. Hon hade en röd mössa.” Vad är otydligt?', 'Vem som hade mössan',
    [['Vem som mötte Amira','Titta på den första meningen. Får du veta det?'],['Vilken färg mössan hade','Titta på den andra meningen. Får du veta det?']],
    ['Vem kan ordet ”hon” peka på?','Byt ut ”hon” mot ett namn. Hur många namn går att sätta in?'],
    '”Hon” kan vara både Sara och Amira. Skriv namnet när det finns fler än en person att välja på.')
];

const P2 = [
  V('Varför heter det ”Ali och hans bror spelar fotboll” och inte ”Ali och sin bror”?', 'Ali är själv en del av subjektet.',
    [['Ali är bara en enda person.','”Ali ringde sin bror.” Där är Ali också en person. Vad är skillnaden?'],['Ordet ”bror” kräver alltid ”hans”.','”Ali ringde sin bror.” Fungerar det?']],
    ['Vem eller vilka spelar fotboll?','Ställ frågan ”Vem spelar?” och skriv ner hela svaret. Var finns Ali?'],
    'Subjektet är hela ”Ali och hans bror”. ”Sin” pekar tillbaka på subjektet och kan inte stå inne i det.', { instr:'Välj den bästa förklaringen.' }),
  V('Grannarna och ___ hund kom på festen.', 'deras',
    [['sin','Vem kom på festen? Kan ”sin” stå inne i svaret på den frågan?'],['sina','Hur många hundar är det? Och kan det ordet stå inne i subjektet?']],
    ['Vilka kom på festen? Skriv ner hela subjektet.','”Sin” pekar tillbaka på ett subjekt som redan är klart. Är det klart här?'],
    'Subjektet är ”Grannarna och deras hund”. Ägarna är en del av subjektet, och då används ”deras”.', L),
  V('___ som vill får gå ut på rast.', 'De',
    [['Dem','Byt till ”oss”: ”Oss som vill får gå ut.” Hur låter det?'],['Deras','”Deras” visar vem som äger något. Vem är det som får gå ut?']],
    ['Vem är det som får gå ut?','Pröva att byta ut ordet mot ”vi” och ”oss”.'],
    '”Vi som vill får gå ut” fungerar. Ordet är subjekt, alltså ”De”.', L),
  N('I en av meningarna är ”de” eller ”dem” fel. I vilken?', 4,
    FIG.lastext('Laget från Granstad', ['(1) De kom sent till matchen.','(2) Vi hade sparat platser åt dem.','(3) Efteråt bjöd de oss på fika.','(4) Nästa gång ska vi hämta de vid tåget.']),
    [[1,'Pröva ”Vi kom sent till matchen.” Fungerar det?'],[2,'Pröva ”Någon hade sparat platser åt oss.” Fungerar det?'],[3,'Vem bjöd? Pröva ”Efteråt bjöd vi dem på fika.” Vilken form har den som bjuder?']],
    ['Är ordet subjekt eller objekt i varje mening?','Byt ut ordet mot ”vi” eller ”oss” i en mening i taget.'],
    'I mening 4 är ordet objekt: någon ska hämta oss, alltså ska vi hämta dem.'),
  V('”Elias hämtade sin cykel.” och ”Elias hämtade hans cykel.” Vad är det som skiljer?', 'Vem som äger cykeln',
    [['Vem som hämtar cykeln','Vem är subjekt i båda meningarna?'],['Hur många cyklar det är','Står ”cykel” i ental eller flertal i meningarna?']],
    ['Vilket ord är olika, och vad berättar det ordet?','Rita en pil från ”sin” och en från ”hans”. Vem pekar pilarna på?'],
    '”Sin” pekar på subjektet, så cykeln är Elias egen. ”Hans” pekar på någon annan.', { instr:'Jämför meningarna.' }),
  V('”Maja ringde Hiba när hon kom hem.” Vilken version visar tydligt att det var Hiba som kom hem?', 'När Hiba kom hem ringde Maja.',
    [['När hon kom hem ringde Maja Hiba.','Vem kan ”hon” vara där? Har otydligheten försvunnit?'],['Maja ringde henne när hon kom hem.','Vet läsaren vilka ”henne” och ”hon” är?']],
    ['Vilket ord i meningen kan peka på två personer?','Leta efter versionen där inget ”hon” behöver tolkas.'],
    'När namnet står i stället för ”hon” finns det bara en tolkning.', { instr:'Välj den tydligaste versionen.' }),
  V('Biljetterna är till dig och ___.', 'henne',
    [['hon','Heter det ”till jag” eller ”till mig”? Vilken form motsvarar det?'],['hennes','”Hennes” visar vem som äger något. Vem är biljetterna till?']],
    ['Ta bort ”dig och”. Hur låter meningen då?','Efter ”till” säger man ”mig”, inte ”jag”. Vilken form hör ihop med det?'],
    'Efter en preposition som ”till” används objektsformen: till mig, till dig, till henne.', L),
  V('Eleverna har egna väskor. ”Eleverna packade ___ väskor och gick.”', 'sina',
    [['deras','Då tror läsaren att väskorna är några andras. Vilkas är de?'],['sin','Hur många väskor packades?']],
    ['Vem gör något, och vem äger väskorna?','Fundera på två saker: pekar ordet på subjektet, och är det en eller flera saker?'],
    'Eleverna är subjekt och äger väskorna, alltså en form av ”sin”. Väskorna är flera, så det blir ”sina”.', L),
  T('Skriv ”de” eller ”dem”: Vi satt precis bakom ___ på konserten.', 'dem', ['”dem”','"dem"'],
    ['Vilket ord skulle du använda om någon satt bakom dig och dina kompisar?','”Bakom” är en preposition. Pröva ”bakom vi” och ”bakom oss”.'],
    '”Bakom oss” fungerar, alltså ”bakom dem”. Efter en preposition används objektsformen.',
    'Byt ut ordet mot ”vi” och sedan mot ”oss”. Vilket låter rätt efter ”bakom”?', { instr:'Skriv ordet som ska stå i luckan.' })
];

const P3 = [
  V('”Sara bad Amira hämta sin jacka.” Varför bör meningen skrivas om i en viktig text?', 'Jackan kan vara Saras, men också Amiras.',
    [['Ordet ”sin” får inte användas om kläder eller andra saker.','”Amira hämtade sin jacka.” Är det något fel med den meningen?'],['Ordet ”sin” betyder att jackan tillhör en tredje person.','Vilket ord skulle peka på någon utanför meningen?']],
    ['Vem bad, och vem skulle hämta?','Två personer gör något i meningen. Vem kan ”sin” peka tillbaka på?'],
    'Sara ber och Amira hämtar, så ”sin” kan tolkas på två sätt. Det blir tydligare om man skriver ut namnet: ”Sara bad Amira hämta Saras jacka.”', { instr:'Välj den bästa förklaringen.' }),
  V('Nycklarna är Omars. ”Omar sa att Elias hade glömt ___ nycklar.”', 'hans',
    [['sina','Vem är subjekt i delen efter ”att”? Vem skulle ”sina” peka på?'],['sin','Hur många nycklar är det? Och vem skulle ordet peka på?']],
    ['Meningen har två subjekt. Vilket av dem står i samma sats som nycklarna?','”Sin” och ”sina” pekar på subjektet i den egna satsen. Vem är det efter ”att”?'],
    'I bisatsen är Elias subjekt. ”Sina” hade betytt Elias nycklar. Nycklarna är Omars, och Omar är subjekt i en annan sats, så det blir ”hans”.', L),
  V('”Maja såg att Hiba letade efter sin mobil.” Vems mobil är det?', 'Hibas',
    [['Majas','Vem är det som letar? I vilken sats står ordet ”sin”?'],['Någon annans','Vilket ord skulle peka på en person utanför satsen?']],
    ['Vilka två satser finns i meningen?','”Sin” pekar på subjektet i den egna satsen. Vem letar?'],
    '”Sin” står i bisatsen ”att Hiba letade efter sin mobil”. Där är Hiba subjekt, så mobilen är Hibas.', { instr:'Tänk på betydelsen.' }),
  V('Varför fungerar det att pröva med ”vi” och ”oss” när man väljer mellan ”de” och ”dem”?', 'Paren byter form på samma sätt.',
    [['Paren betyder ungefär samma sak.','Är ”vi” och ”de” samma personer?'],['Paren låter likadant när man talar.','Hur uttalar du ”vi” och ”oss”? Hör du någon skillnad?']],
    ['När använder man ”vi”, och när använder man ”oss”?','Tänk på subjekt och objekt. Vad har orden i varje par för uppgift?'],
    '”Vi” och ”de” är subjektsformer, ”oss” och ”dem” är objektsformer. I ”vi” och ”oss” hörs skillnaden, medan ”de” och ”dem” ofta uttalas likadant.', { instr:'Välj den bästa förklaringen.' }),
  V('”Jag hjälpte de nya eleverna.” Varför står det inte ”dem”, fast någon får hjälp?', '”De” hör till ordet ”eleverna”.',
    [['”De” är subjekt i meningen.','Vem är det som hjälper? Vad är då subjektet?'],['”De” kan alltid ersätta ”dem”.','”Jag hjälpte de.” Fungerar det i skrift?']],
    ['Vad är objektet i meningen? Skriv ner hela delen.','Jämför: ”den nya eleven”, ”det nya bordet”, ”de nya eleverna”. Vilken uppgift har det lilla ordet?'],
    'Här är ”de” en artikel, precis som ”den” i ”den nya eleven”. Artikeln heter alltid ”de”. Därför hjälper inte provet med ”vi” och ”oss” här.', { instr:'Välj den bästa förklaringen.' }),
  N('I en av meningarna är ”de” eller ”dem” fel. I vilken?', 3,
    FIG.lastext('Turneringen', ['(1) Vi träffade de andra lagen på lördagen.','(2) Domaren gav dem varsin lapp.','(3) Sedan fick dem en stund att värma upp.','(4) Vi hejade på dem hela dagen.']),
    [[1,'Vilket ord hör ”de” ihop med där? Är det ett eget pronomen eller en artikel?'],[2,'Vem gav, och vem fick? Vilken form har den som får något?'],[4,'Vilket litet ord står före? Pröva med ”oss”.']],
    ['Vem gör vad i varje mening?','Ett av orden är subjekt men har fått objektsform. Ställ frågan ”Vem …?” till varje predikat.'],
    'Vem fick en stund? De. Ordet är subjekt i mening 3: Sedan fick de en stund att värma upp. I mening 1 är ”de” en artikel till ”lagen”.'),
  V('”Omar satte lampan på hyllan, men den gick sönder.” Det var lampan som gick sönder. Vilken version är tydligast?', 'Lampan gick sönder när Omar satte den på hyllan.',
    [['Omar satte lampan på hyllan, men det var den som gick sönder.','Vad kan ”den” vara i den versionen? Finns det fortfarande två saker att välja på?'],['Den gick sönder när Omar satte lampan på hyllan.','Vet läsaren vad ”Den” är när meningen börjar?']],
    ['Vilka saker i meningen kan ordet ”den” peka på?','Vad gick sönder? Leta efter versionen som säger det med ett namn på saken, inte med ”den”.'],
    'Både ”lampan” och ”hyllan” kan ersättas med ”den”. När lampan nämns vid ”gick sönder” finns bara en tolkning.', { instr:'Välj den tydligaste versionen.' }),
  V('”Familjen tackade grannarna för deras hjälp.” Varför står det ”deras” och inte ”sin”?', 'Hjälpen kom från grannarna, som är objekt.',
    [['Hjälpen kom från familjen, som är subjekt.','Vem brukar man tacka: den som hjälpte eller den som fick hjälp?'],['Hjälpen kom från flera, och då går bara ”deras”.','”Grannarna tackade för sin present.” Kan ”sin” peka på flera personer?']],
    ['Vem hjälpte vem?','Ta reda på vem som är subjekt. Är det samma som hjälpte till?'],
    '”Sin” skulle peka på subjektet, familjen. Det var grannarna som hjälpte till, och de är objekt. Då används ”deras”.', { instr:'Välj den bästa förklaringen.' }),
  V('Varför kan man inte skriva ”Sin mobil ringde när Sara åt.”?', '”Sin” kan inte vara en del av subjektet.',
    [['”Sin” kan inte syfta på en teknisk sak.','”Sara tappade sin mobil.” Fungerar det?'],['”Sin” kan inte syfta på en enda person.','”Sara tappade sin mobil.” Hur många personer handlar det om?']],
    ['Vad är det som ringde?','Skriv ner subjektet i den första satsen. Vad ska ”sin” peka tillbaka på?'],
    'Subjektet är hela ”Sin mobil”. ”Sin” behöver ett subjekt att peka tillbaka på och kan inte stå inne i det. Skriv ”Saras mobil ringde när hon åt”.', { instr:'Välj den bästa förklaringen.' })
];

/* ---------- Del 2: Ord som ofta blandas ihop (svenska-ak9-sprakfallor) ---------- */
const F1 = [
  V('___ ska du åka i sommar?', 'Vart',
    [['Var','Skulle du svara ”där” eller ”dit”?'],['Vem','Handlar frågan om en person eller om ett resmål?']],
    ['Handlar frågan om en plats där du är, eller om en plats dit du ska?','Svara på frågan med ”där” eller ”dit”. Vilket passar?'],
    'Jag ska åka dit. Svaret är en riktning, och då heter det ”vart”.', L),
  V('___ ligger biblioteket?', 'Var',
    [['Vart','Är biblioteket på väg någonstans?'],['Vad','Handlar frågan om en sak eller om en plats?']],
    ['Rör sig något i frågan, eller står det still?','Svara på frågan med ”där” eller ”dit”. Vilket passar?'],
    'Biblioteket ligger där. Svaret är en plats, och då heter det ”var”.', L),
  V('Svaret på frågan är ”dit”. Vilket ord började frågan med?', 'Vart',
    [['Var','Vilket svar hör till ”Var är du?”: ”där” eller ”dit”?'],['När','Handlar ”dit” om en tid eller om en plats?']],
    ['Gör en egen fråga där svaret kan bli ”dit”. Vad handlar den om?','”Dit” visar en riktning. Vilket frågeord gör också det?'],
    '”Vart går du?” – ”Dit.” Ordet ”vart” frågar efter en riktning. ”Var” får svaret ”där”.'),
  V('Omar är två år äldre ___ jag.', 'än',
    [['en','”En” är ett räkneord eller en artikel, som i ”en bok”. Vad gör ordet i luckan?'],['ännu','”Ännu” kan betyda ”fortfarande”. Passar det här?']],
    ['Vad gör meningen med de två personerna?','”Äldre” är en jämförelse. Vilket ord binder ihop det som jämförs?'],
    'Två personer jämförs. Vid jämförelser som äldre, längre och bättre skriver man ”än”.', L),
  V('Jag har ___ bror och två systrar.', 'en',
    [['än','”Än” används till exempel när man jämför. Jämförs något här?'],['ännu','”Ännu” kan betyda ”fortfarande”. Hur många bröder är det?']],
    ['Vad berättar ordet i luckan om brodern?','Titta på det andra antalet i meningen.'],
    '”En” är ett antal här, precis som ”två”. ”Än” använder du när du jämför.', L),
  V('Amira började ___ skratta.', 'att',
    [['och','”Och” binder ihop två likadana delar. Har ”började” och ”skratta” samma form?'],['som','”Som” inleder en beskrivning. Beskrivs något här?']],
    ['Vilken form har verbet efter luckan?','”Skratta” är grundform. Vilket litet ord brukar stå före grundformen?'],
    'Före ett verb i grundform skriver man ”att”: att skratta, att springa.', L),
  V('Vi gick ut ___ spelade fotboll.', 'och',
    [['att','”Att” kan stå före grundform: att spela. Vilken form har ”spelade”?'],['som','”Som” inleder en beskrivning. Beskrivs något här?']],
    ['Vad gjorde vi? Räkna sakerna.','Jämför formen på ”gick” och ”spelade”. Är de likadana?'],
    'Vi gjorde två saker: gick ut och spelade. Verben har samma tidsform, och ”och” binder ihop dem.', L),
  V('Hur skrivs ordet i luckan? ”Vi möts på ___.”', 'skolgården',
    [['skol gården','Kan ”skol” stå som ett eget ord i en mening?'],['skol-gården','Skriver du bindestreck i vanliga ord som ”fotboll” och ”ryggsäck”?']],
    ['Är det en sak eller två?','Säg ordet högt. Uttalas det som ett ord eller som två?'],
    'Skola och gård bildar tillsammans namnet på en enda plats. Sammansatta ord skrivs ihop: skolgården.', { instr:'Välj det alternativ som är rätt skrivet.' }),
  V('Vi måste duka ___ gästerna kommer.', 'innan',
    [['före','”Före” kan stå före ett ord för tid, som ”före lunch”. Vad står efter luckan här?'],['förrän','”Förrän” hör ihop med ”inte”. Finns det ett ”inte” i meningen?']],
    ['Vad står efter luckan: ett ord för tid eller en hel sats?','”Gästerna kommer” har både subjekt och verb. Vilket av orden kan inleda en sådan del?'],
    '”Gästerna kommer” är en sats. ”Innan” kan inleda en sats, men det kan inte ”före” i skriftspråket.', L)
];

const F2 = [
  T('Skriv ”var” eller ”vart”: Ingen vet ___ bussen är på väg.', 'vart', ['”vart”','"vart"'],
    ['Handlar meningen om platsen där bussen är, eller om dess mål?','Svara med ”där” eller ”dit”: Bussen är på väg …'],
    'Bussen är på väg dit. Det är en riktning, alltså ”vart”.',
    'Pröva svaren: ”Bussen är på väg där” och ”Bussen är på väg dit”. Vilket passar?', { instr:'Skriv ordet som ska stå i luckan.' }),
  V('På en skylt i en butik står det: ”Vi söker kassa personal.” Vad står det egentligen att butiken vill ha?', 'Personal som är dålig',
    [['Personal som sitter i kassan','Det är nog det som menas. Men hur skrivs det ordet?'],['Personal som bär kassar','Nämns det några kassar på skylten? Vad kan ”kassa” betyda när det står ensamt?']],
    ['Vad händer med betydelsen när ordet delas?','Läs ”kassa” som ett eget ord som beskriver personalen, som ”snäll personal”.'],
    'Isärskrivet blir ”kassa” ett adjektiv som betyder dålig. Den som sitter i kassan är kassapersonal, i ett ord.', { instr:'Läs exakt det som står.' }),
  N('I ett av meddelandena är ”var” eller ”vart” fel. I vilket?', 3,
    FIG.lastext('Meddelanden', ['(1) Var är du? Jag väntar.','(2) På bussen. Vart ska vi gå sen?','(3) Vet du vart mina nycklar ligger?','(4) Ja, de ligger kvar där du satt.']),
    [[1,'Svaret skulle bli ”där”. Vilket frågeord hör till ”där”?'],[2,'Svaret skulle bli ”dit”. Vilket frågeord hör till ”dit”?'],[4,'Finns ”var” eller ”vart” i det meddelandet? Vilka meddelanden återstår?']],
    ['Vilka meddelanden handlar om en plats, och vilka om en riktning?','Svara på varje fråga med ”där” eller ”dit”.'],
    'Nycklarna ligger där. De är på en plats, så det ska vara ”var”: Vet du var mina nycklar ligger?'),
  V('Vilken mening behöver ändras i skriftspråk?', 'Stäng fönstret före du går.',
    [['Stäng fönstret före kvällen.','Vad står efter ”före”: en tid eller en sats? Går det bra?'],['Stäng fönstret innan kvällen.','”Innan” före ett ord för tid är vanligt och accepterat i dag. Vilken mening har i stället en hel sats på slutet?']],
    ['Vad står efter ”före” och ”innan” i varje mening?','Leta efter en mening där en hel sats, med subjekt och verb, följer efter ordet.'],
    '”Du går” är en sats, och den inleds med ”innan”: Stäng fönstret innan du går. Före ett ord för tid, som ”kvällen”, går både ”före” och ”innan” bra.'),
  V('I vilken mening ska det stå ”att” i luckan?', 'Glöm inte ___ ta med gympakläder.',
    [['Vi sjöng ___ dansade hela kvällen.','Titta på formen: ”sjöng” och ”dansade”. Vilket ord binder ihop två likadana former?'],['Hämta bollen ___ kom hit igen.','Det är två uppmaningar. Vilket ord binder ihop dem?']],
    ['Vilken form har verbet efter luckan?','Leta efter ett verb i grundform, som inte bara lägger till en ny handling.'],
    '”Ta med” står i grundform och berättar vad man inte ska glömma: att ta med. I de andra meningarna läggs två saker ihop med ”och”.'),
  V('Vilka ord ska stå i luckan? ”Jag åt mer ___ smörgås.”', 'än en',
    [['en än','Vilket av orden hör ihop med ”mer”, och vilket hör ihop med ”smörgås”?'],['än än','Hur många smörgåsar är det? Vilket ord visar antalet?']],
    ['Vad jämförs i meningen, och hur många smörgåsar handlar det om?','Ett ord behövs för jämförelsen och ett för antalet. Vilket kommer direkt efter ”mer”?'],
    '”Mer än” är jämförelsen, och ”en smörgås” är antalet. Tillsammans: mer än en smörgås.', { instr:'Välj de ord som ska stå i luckan.' }),
  V('”Bussen har inte kommit ___.” Vilka ord passar i luckan?', 'Både ”än” och ”ännu”',
    [['”Än” men inte ”ännu”','Läs meningen högt med ”ännu” på slutet. Är det något fel med den?'],['”Ännu” men inte ”än”','Läs meningen högt med ”än” på slutet. Är det något fel med den?']],
    ['Vad betyder luckan: en jämförelse eller ”hittills”?','Pröva orden ett i taget och lyssna.'],
    'Här betyder orden ”hittills”, och då går båda bra. Vid en jämförelse, som ”större än”, går bara ”än”.'),
  V('Vad gäller för skrivsätten ”i dag” och ”idag”?', 'Båda är rätt i vanlig text.',
    [['Bara ”i dag” är rätt numera.','Har du sett ”idag” i tidningar och böcker? Är alla de texterna fel?'],['De betyder två olika saker.','Pröva båda i ”Vi ses i dag / idag”. Ändras betydelsen?']],
    ['Vilka av skrivsätten har du sett i tidningar och böcker?','En del vanliga uttryck kan skrivas på två sätt. Tänk också på ”i går” och ”igår”.'],
    'Båda skrivsätten är accepterade, liksom ”i går” och ”igår”. Välj ett och använd det i hela texten.'),
  V('Varför skrivs ”fotbollsmatch” ihop?', 'Orden bildar ett enda begrepp.',
    [['Ordet har fler än tio bokstäver.','”Bilbana” är ett kort ord. Skrivs det isär?'],['Orden kommer från samma språk.','Skrivs ”en rolig match” ihop, om orden kommer från samma språk?']],
    ['Vad är skillnaden mellan ”en rolig match” och ”en fotbollsmatch”?','Är det en sak med ett eget namn, eller en sak och en beskrivning?'],
    'En fotbollsmatch är en viss sorts match, ett eget begrepp. Sådana sammansättningar skrivs ihop. ”Rolig” är bara en beskrivning av matchen.', { instr:'Välj den bästa förklaringen.' })
];

const F3 = [
  V('Både ”Var cyklade ni?” och ”Vart cyklade ni?” kan vara rätt. Vilket svar hör till ”Var cyklade ni?”', 'På den nya banan i skogen.',
    [['Till stranden utanför stan.','Är det en plats där man håller på, eller ett mål?'],['Hem till Sara efter skolan.','Är det en plats där man håller på, eller ett mål?']],
    ['Vad vill den som säger ”var” veta?','Kan svaret bytas ut mot ”där” eller mot ”dit”?'],
    '”Var” frågar efter platsen där cyklandet skedde: där, på banan. ”Vart” frågar efter målet: dit, till stranden eller hem.', { instr:'Tänk på betydelsen.' }),
  V('Varför heter det ”Vart tog boken vägen?” i skriftspråk, fast boken ligger still någonstans?', 'Uttrycket handlar om en rörelse bort.',
    [['Uttrycket handlar om platsen där boken ligger.','Vilket ord hade man använt i ”___ ligger boken?”'],['Uttrycket handlar om en väg på en karta.','Betyder ”ta vägen” att man väljer en gata?']],
    ['Vad betyder det att något ”tar vägen” någonstans?','Skulle du svara med ”där” eller ”dit” på frågan om vart boken försvann?'],
    '”Ta vägen” betyder ungefär försvinna eller bege sig, alltså en rörelse. Därför används ”vart”. Jämför: Var ligger boken?', { instr:'Välj den bästa förklaringen.' }),
  V('Vad beskriver orden ”en lång hårig hund”?', 'En hund som är lång och hårig',
    [['En hund som har långt hår','Hur skulle det skrivas om ”lång” beskrev håret?'],['En hund som nästan saknar hår','Vad betyder ”hårig”? Vad gör ”lång” i orden?']],
    ['Vad hör ”lång” ihop med när det står för sig självt?','Jämför med ”en stor hårig hund”. Vad är stort?'],
    'Isärskrivet beskriver ”lång” hunden. Har den långt hår är den ”långhårig”, i ett ord.', { instr:'Läs exakt det som står.' }),
  V('Vilken rad på menyn råkar betyda något annat än det som är tänkt?', 'Skum banan 10 kr',
    [['Barnmeny 60 kr','Är orden ihopskrivna? Kan de läsas på ett annat sätt?'],['Kycklinggryta 85 kr','Är orden ihopskrivna? Kan de läsas på ett annat sätt?']],
    ['Vilken rad har ett ord som har delats?','Vad betyder det delade ordets första del när den står ensam?'],
    '”Skum” som eget ord betyder konstig eller misstänkt. Godiset heter skumbanan, i ett ord.', { instr:'Hitta felet.' }),
  V('Varför blandar många ihop ”och” och ”att” när de skriver?', 'De uttalas ofta likadant, som ”å”.',
    [['De betyder ungefär samma sak.','”Vi åt och drack.” Kan du byta till ”att” där?'],['De kan byta plats i de flesta meningar.','Pröva i ”Det är roligt att sjunga.” Fungerar ”och”?']],
    ['Hur låter orden när du talar snabbt?','Säg ”Hon började att skratta” och ”Vi sjöng och dansade” i vanlig samtalston. Lyssna på de små orden.'],
    'I tal låter båda ofta som ”å”. I skrift måste man därför titta på verbet efter i stället för att lyssna.', { instr:'Välj den bästa förklaringen.' }),
  V('Vilken regel visar exemplen?', 'Grundform efter ”att”, samma form runt ”och”.',
    [['Grundform efter ”och”, samma form runt ”att”.','Titta på verbet efter ”och” i exemplen. Är det grundform?'],['Grundform efter både ”att” och ”och”.','Jämför ”skriva” och ”skrev” i exemplen. Vilket av dem är grundform?']],
    ['Vilken form har verben på varje sida om det lilla ordet?','Skriv upp verben i par: lovade – skriva, satt – skrev. Vad skiljer paren åt?'],
    '”Skriva” och ”berätta” är grundform och står efter ”att”. Runt ”och” har verben samma form: satt – skrev, ringde – berättade.',
    { instr:'Hitta regeln.', figure:FIG.lastext(null, ['Elias lovade att skriva.','Elias satt och skrev.','Hiba glömde att berätta.','Hiba ringde och berättade.']) }),
  V('Noah säger: ”Man får inte skriva innan lunch, det måste vara före lunch.” Vad stämmer?', 'Båda orden går bra framför ”lunch”.',
    [['Bara ”före” går bra framför ”lunch”.','Det är en äldre regel. Hur ser det ut i texter i dag?'],['Bara ”innan” går bra framför ”lunch”.','Pröva ”före lunch”. Är det något fel med det?']],
    ['När finns det en verklig skillnad mellan orden?','Jämför med ”innan vi äter lunch”. Där följer en hel sats. Hur är det i Noahs exempel?'],
    'Framför ett ord för tid är både ”före” och ”innan” accepterade i dag. Framför en hel sats, som ”vi äter”, används ”innan”.', { instr:'Pröva påståendet.' }),
  N('I en av meningarna finns ett språkfel. I vilken?', 1,
    FIG.lastext('Lördagen', ['(1) I dag åkte vi till en fotbolls match.','(2) Laget spelade bättre än förra gången.','(3) Innan matchen åt vi på stan.','(4) Efteråt visste ingen var bussen stod.']),
    [[2,'Vad jämförs där? Är ”än” rätt ord vid en jämförelse?'],[3,'Vad står efter ”Innan”: ett ord för tid eller en händelse? Är det accepterat?'],[4,'Skulle svaret bli ”där” eller ”dit”? Vilket frågeord hör dit?']],
    ['Vilka ord brukar blandas ihop eller skrivas fel?','Gå igenom en mening i taget: i dag, än, innan, var och sammansatta ord.'],
    '”Fotbollsmatch” är ett sammansatt ord och skrivs ihop. ”I dag” får skrivas både ihop och isär.'),
  V('”Elias gillar Omar mer än Hiba.” Varför kan meningen förstås på två sätt?', '”Hiba” kan vara subjekt eller objekt.',
    [['”Än” kan betyda ”en” eller ”ännu”.','Vad gör ”än” efter ”mer”? Kan det betyda ”en” där?'],['”Mer” kan gälla tid eller antal.','Vad är det som jämförs: tid, antal eller hur mycket någon gillar någon?']],
    ['Vem gillar vem? Finns det mer än ett svar?','Fortsätt meningen på två sätt: ”… än Hiba gör” och ”… än han gillar Hiba”.'],
    'Antingen gillar både Elias och Hiba Omar, men Elias gör det mer. Eller så gillar Elias både Omar och Hiba, men Omar mest. Ett verb efter ”än” gör det tydligt: ”än Hiba gör”.', { instr:'Välj den bästa förklaringen.' })
];

omrade({ arskurs:'9', amne:'svenska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'svenska-ak9-pronomen', spar:1, uppgift:P1[1] },
    { del:'svenska-ak9-sprakfallor', spar:1, uppgift:F1[1] },
    { del:'svenska-ak9-pronomen', spar:2, uppgift:P2[1] },
    { del:'svenska-ak9-sprakfallor', spar:2, uppgift:F2[4] },
    { del:'svenska-ak9-pronomen', spar:3, uppgift:P3[1] },
    { del:'svenska-ak9-sprakfallor', spar:3, uppgift:F3[0] }
  ],
  delar:{
    'svenska-ak9-pronomen': {
      titel:'De, dem, sin och hans',
      forklaring:[
        'Byt ut ordet mot vi eller oss när du väljer mellan de och dem. Passar vi ska det vara de ([[subjekt]]). Passar oss ska det vara dem ([[objekt]]). I uttryck som ”de nya eleverna” är ”de” en [[artikel]], och då är det alltid ”de”. Före ”som” godtas ofta båda formerna när ordet är objekt.',
        'Sin, sitt och sina pekar på subjektet i samma [[sats]]: ”Omar tog sin jacka” betyder Omars egen. Hans, hennes och deras pekar oftast på någon annan.',
        '”Sin” kan inte vara en del av subjektet. Därför heter det ”Omar och hans bror”.',
        'Ett [[pronomen]] ska ha tydlig [[syftning]]. Kan ”hon” eller ”den” peka på två, skriv namnet eller saken i stället.'
      ],
      exempel:{ titel:'Exempel: ”Hiba sa att Maja hade tappat ___ vantar.” Vantarna är Majas.', steg:[
        'Dela meningen: ”Hiba sa” och ”att Maja hade tappat ___ vantar”.',
        'Vem är subjekt i satsen med vantarna? Maja.',
        'Är vantarna subjektets egna? Ja.',
        'Då blir det en form av ”sin”. Vantarna är flera: sina.',
        'Vore vantarna Hibas skulle det stå ”hennes”.' ] },
      ord:{
        'subjekt':'Den som gör något i satsen, eller det som satsen handlar om.',
        'objekt':'Den eller det som handlingen riktas mot.',
        'artikel':'Ett litet ord som hör till ett substantiv, till exempel en, ett, den och de.',
        'sats':'En del av en mening med ett eget subjekt och predikat.',
        'pronomen':'Ord som står i stället för namn och saker, till exempel hon, de och den.',
        'syftning':'Vem eller vad ett ord pekar på.'
      },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 }
    },
    'svenska-ak9-sprakfallor': {
      titel:'Ord som ofta blandas ihop',
      forklaring:[
        'Var frågar efter en [[plats]] (svar: där). Vart frågar efter en [[riktning]] (svar: dit). I tal använder många samma ord för båda, men i skrift skiljer man på dem.',
        'Än används vid [[jämförelser|jämförelse]]: större än. En är ett antal eller en artikel: en bok. I betydelsen ”hittills” går både än och ännu bra: inte än, ännu inte.',
        'Innan kan inleda en hel sats: innan vi går. Framför ett ord för tid går både före och innan bra: före lunch, innan lunch. Att står före verb i [[grundform]], och binder ihop likadana delar.',
        '[[Sammansatta ord|sammansatt ord]] skrivs ihop: skolgård, kassapersonal. Några uttryck får skrivas på två sätt, till exempel i dag och idag.'
      ],
      exempel:{ titel:'Exempel: ”Jag undrar ___ katten har sprungit.”', steg:[
        'Välj mellan ”var” och ”vart”.',
        'Handlar det om en plats eller en riktning? Katten har sprungit iväg.',
        'Pröva svaret: Katten har sprungit dit. Det fungerar.',
        '”Dit” hör ihop med ”vart”: Jag undrar vart katten har sprungit.' ] },
      ord:{
        'plats':'Där något är eller händer.',
        'riktning':'Dit någon eller något är på väg.',
        'jämförelse':'När man visar skillnad eller likhet mellan två saker.',
        'grundform':'Verbets form efter att, till exempel springa, äta och vara.',
        'sammansatt ord':'Ett ord som är byggt av två eller flera ord, till exempel skolgård.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
