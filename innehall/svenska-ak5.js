/* ==========================================================
   ELEVGUIDEN – SVENSKA ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: lasa-och-skriva === */
/* === OMRÅDE: lasa-och-skriva === */
/* Alla texter är egna. Fakta om hajar, bläckfiskar, rymdstationen och geocaching är kontrollerade 2026-12-23. */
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
/* M(fråga, rätt nummer, [[fel nummer, förklaring], …], [ledtrådar], lösning, tillägg): en menings eller ett styckes nummer */
const M = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const RADER = (...r) => FIG.lastext(null, r.map((x, i) => `${i + 1}. ${x}`));

/* ---------- Del 1: Det viktigaste med egna ord (svenska-ak5-sammanfatta) ---------- */
const HAJ = FIG.lastext('Hajens tänder', [
  'En haj har många tänder. De sitter i flera rader, den ena bakom den andra. Ibland lossnar en tand när hajen äter.',
  'Det gör ingenting. Bakom varje tand väntar en ny. Den flyttas fram och tar den gamla tandens plats. Så fortsätter det hela livet.',
  'Hajens skelett är också speciellt. Det består av brosk och inte av ben. Brosk är mjukt och går att böja. Du har brosk i dina öron.',
  'I marken kan man hitta hajtänder som är många miljoner år gamla. Tänderna är hårda och finns kvar. Broskskelettet försvinner nästan alltid.']);
const RYMD = FIG.lastext('En natt på rymdstationen', [
  'På rymdstationen finns inget upp och ner. Allt som är löst svävar i väg, även den som sover. Därför sover astronauterna i sovsäckar som sitter fast i väggen.',
  'Dagarna är också ovanliga. Stationen flyger ett varv runt jorden på ungefär 90 minuter. Astronauterna kan därför se solen gå upp 16 gånger på ett dygn. De följer klockan för att veta när det är natt.',
  'I rymden behöver musklerna inte bära kroppen. Då blir både muskler och skelett svagare. Därför tränar astronauterna ungefär två timmar om dagen.',
  'Även maten kräver planering. Smulor kan sväva in i maskinerna. Därför äter många tunt, mjukt bröd som smular mindre.']);
const INKY = FIG.lastext('Bläckfisken som gav sig av', [
  'Inky var en åttaarmad bläckfisk på ett akvarium i Nya Zeeland. En morgon år 2016 var tanken tom. Personalen letade överallt.',
  'På golvet syntes blöta märken. De ledde till ett avlopp, och därifrån går ett rör ut i havet. Tankens lock hade inte varit helt stängt. Genom springan hade Inky troligen klämt sig ut.',
  'Hur är det möjligt? En åttaarmad bläckfisk har inget skelett. Även en stor bläckfisk kan därför tränga sig igenom små hål.',
  'Nyheten spreds över hela världen. Ingen vet säkert vad som hände sedan. Men personalen tror att Inky tog sig hela vägen till havet.']);
const STYCKE = { instr:'Skriv styckets nummer.' };

const S1 = [
  V('Vad är en sammanfattning av en text?', 'Det viktigaste, kort berättat',
    [['Hela texten, avskriven med fin stil','Blir texten kortare då? Vad ska en sammanfattning vara?'],['Det roligaste, med många exempel','Är det roligaste alltid det viktigaste? Hur lång ska den vara?']],
    ['Vad gör du när du berättar om en film på en halv minut?','Fundera på vad som måste med och hur lång en sammanfattning ska vara.'],
    'En sammanfattning är kort och har bara med det som behövs för att förstå texten.'),
  V('Vad handlar det första stycket mest om?', 'Att hajen har rader av tänder',
    [['Att hajen äter väldigt ofta','Står det hur ofta hajen äter? Vad handlar de flesta meningarna om?'],['Att hajen har ett skelett av brosk','I vilket stycke står det? Läs det första igen. Vad handlar det om?']],
    ['Vilket ord hör alla meningarna i stycket ihop med?','Fråga dig: Om jag bara får säga en sak om stycket, vad säger jag då?'],
    'Alla meningar i stycket handlar om tänderna och hur de sitter. Det är huvudsaken.', { figure:HAJ }),
  T('Här är en sammanfattning av det andra stycket: ”När en tand lossnar kommer en ___ fram.” Vilket ord saknas?', 'ny', ['ny tand','annan','annan tand'],
    ['Vad finns bakom varje tand?','Läs det andra stycket. Vad händer med platsen där tanden satt?'],
    'En ny tand flyttas fram. Det är det viktigaste i stycket.', 'Läs det andra stycket en gång till. Vad händer när en tand har lossnat?', { figure:HAJ }),
  M('Tre elever har skrivit om hajens tänder. Vilken mening är avskriven ur texten?', 2,
    [[1,'Leta efter meningen i texten. Står den där med precis samma ord?'],[3,'Leta efter meningen i texten. Står den där med precis samma ord?']],
    ['Vad betyder det att skriva med egna ord?','Jämför en mening i taget med det andra stycket.'],
    'Mening 2 står i texten med exakt samma ord. De andra två säger samma sak på ett eget sätt.',
    { figure:HAJ + RADER('Hajen får nya tänder så länge den lever.','Bakom varje tand väntar en ny.','Tappade tänder byts ut.') }),
  V('Vilka nyckelord passar bäst till det tredje stycket?', 'skelett, brosk',
    [['också, inte, går','Säger de orden vad stycket handlar om?'],['mjukt, böja, öron','De orden beskriver något. Vad är det som är mjukt, och var finns det i hajen?']],
    ['Vad får vi veta om hajen i stycket?','Nyckelord är de viktigaste orden. Välj ord som hjälper dig att minnas hela stycket.'],
    'Stycket säger att skelettet är av brosk. De två orden räcker för att minnas det.', { figure:HAJ }),
  V('Du ska sammanfatta texten om hajen. Vilken detalj kan du hoppa över?', 'Att du har brosk i öronen',
    [['Att nya tänder flyttas fram','Vad handlar rubriken om? Kan det vara borta då?'],['Att skelettet är av brosk','Det är det viktigaste i ett helt stycke. Kan det vara borta då?']],
    ['Vad behöver man veta för att förstå något om hajar?','Leta efter det som bara är ett exempel.'],
    'Öronen är ett exempel som hjälper läsaren att förstå brosk. Sammanfattningen handlar om hajen.', { figure:HAJ }),
  O('Hur gör man en sammanfattning? Ordna stegen.', ['Jag skriver en mening om varje stycke.','Jag läser hela texten.','Jag letar nyckelord i varje stycke.'], 'BCA',
    ['Vad behöver du göra innan du kan välja ut något?','Nyckelorden hjälper dig att skriva. När behöver du ha dem?'],
    'Läs hela texten först (B). Leta sedan nyckelord (C) och skriv med hjälp av dem (A).', 'Vad måste du veta innan du kan leta efter det viktigaste?'),
  V('Elias har inte texten kvar, bara sin sammanfattning: ”Det består av brosk.” Vad behöver Elias ändra?', 'Skriva vad ”det” är',
    [['Ta bort ordet ”brosk”','Vad blir kvar av meningen då? Vad undrar läsaren?'],['Skriva meningen två gånger','Får läsaren veta något nytt då? Vad är oklart?']],
    ['Förstår den som inte har läst texten vad meningen handlar om?','Läs meningen högt. Vilken fråga vill du ställa till Elias?'],
    'Läsaren vet inte vad som består av brosk. ”Hajens skelett består av brosk” går att förstå utan texten.'),
  V('Vilken mening sammanfattar det sista stycket bäst?', 'Hajtänder kan finnas kvar i miljoner år.',
    [['Man kan hitta många olika saker i marken.','Får läsaren veta vad stycket säger om hajar?'],['En haj kan leva i flera miljoner år.','Vad är det som är så gammalt: hajen eller något annat?']],
    ['Vad är det som finns kvar i marken?','En bra mening är sann och handlar om hajar.'],
    'Meningen har med det viktigaste: vad som finns kvar och hur länge.', { figure:HAJ })
];

const S2 = [
  V('Vilken mening sammanfattar hela texten bäst?', 'Vardagen på en rymdstation är annorlunda än på jorden.',
    [['Astronauter tränar i ungefär två timmar varje dag på stationen.','Det står i ett av styckena. Vad har alla fyra styckena gemensamt?'],['Solen går upp många gånger om dagen.','Det står i ett av styckena. Vad har alla fyra styckena gemensamt?']],
    ['Vad har sömnen, dagarna, träningen och maten gemensamt?','Meningen ska passa till alla stycken, inte bara till ett.'],
    'Alla stycken visar något i vardagen som är annorlunda på rymdstationen.', { figure:RYMD }),
  M('Någon har sammanfattat ett av styckena: ”Astronauter måste röra på sig för att kroppen ska hålla sig stark.” Vilket stycke är det?', 3,
    [[1,'Det stycket handlar om sömn. Var står det om kroppens styrka?'],[2,'Det stycket handlar om dagar och nätter. Var står det om kroppens styrka?'],[4,'Det stycket handlar om mat. Var står det om kroppens styrka?']],
    ['Vilket ord i texten betyder ungefär samma sak som ”röra på sig”?','Bestäm vad varje stycke handlar om. Vilket passar till meningen?'],
    'Stycke 3 handlar om muskler, skelett och träning. Meningen säger det viktigaste med andra ord.', { figure:RYMD, ...STYCKE }),
  V('Vilken mening sammanfattar det första stycket med egna ord?', 'Sovsäcken är fäst så att ingen glider i väg.',
    [['Allt som är löst svävar i väg, även den som sover.','Jämför med texten. Är det egna ord?'],['Astronauter sover dåligt, för de har ingen säng.','Står det i texten hur bra de sover?']],
    ['Vad är det viktigaste: hur de sover, eller hur de mår?','Meningen ska stämma med texten men inte vara avskriven.'],
    'Meningen säger både hur astronauterna sover och varför, med andra ord än texten.', { figure:RYMD }),
  T('Nyckelord till det sista stycket: mat – smulor – många – bröd. Ett av orden hjälper dig inte att minnas. Vilket?', 'många', ['ordet många'],
    ['Vad handlar stycket om?','Pröva att ta bort ett ord i taget. Vilket saknar du inte?'],
    '”Många” kan handla om vad som helst. De andra tre orden berättar vad stycket tar upp.', 'Tänk på ett ord i taget. Berättar det något om vad stycket handlar om?', { figure:RYMD }),
  V('Du vill sammanfatta det andra stycket utan siffror. Vilken mening har kvar huvudsaken?', 'Solen går upp gång på gång under ett dygn.',
    [['Astronauterna har en klocka ombord.','Varför behöver de klockan? Vad är det som är ovanligt?'],['Rymdstationen flyger i 16 dygn.','Vad är det som händer 16 gånger? Läs stycket igen.']],
    ['Vad är det som är ovanligt med dagarna?','Leta efter ordet ”ovanliga”. Vad förklarar resten av stycket?'],
    'Huvudsaken är de många soluppgångarna. Siffrorna är detaljer som kan vara borta.', { figure:RYMD }),
  V('Omar skriver: ”Astronauter sover i sovsäckar på väggen. De ser solen gå upp ofta. De äter bröd som inte smular så mycket.” Omar har glömt ett helt stycke. Vad handlar det om?', 'Vad de gör för att hålla sig starka',
    [['Var de sover någonstans','Läs Omars första mening. Vad får du veta?'],['Vilken sorts bröd de äter','Läs Omars sista mening. Vad får du veta?']],
    ['Texten har fyra stycken. Hur många av dem har Omar med?','Para ihop varje mening med ett stycke. Vilket blir över?'],
    'Omar har inget med från stycket om muskler och träning. En mening per stycke gör att inget glöms bort.', { figure:RYMD }),
  V('Sara skriver i sin sammanfattning: ”Jag tror att det är mysigt att sväva.” Varför ska meningen strykas?', 'Den säger vad Sara tycker, inte vad texten säger.',
    [['Den handlar om något helt annat än rymden.','Var svävar man? Vems tanke är det?'],['Den är för kort för att vara med.','Får en mening vara kort? Vems tanke är det?']],
    ['Står det som Sara skriver någonstans i texten?','Leta efter orden ”Jag tror”. Vad visar de?'],
    'En sammanfattning berättar vad texten säger. Egna åsikter får du skriva någon annanstans.', { figure:RYMD }),
  O('Meningarna är en sammanfattning. Ordna dem så att de följer texten.', ['Kroppen behöver träning.','Maten får inte smula så mycket.','Sängen måste sitta fast.','Solen går upp ofta.'], 'CDAB',
    ['Vad handlar det första stycket om?','Skriv ett nyckelord för varje stycke. Jämför sedan med meningarna.'],
    'Texten tar upp sömnen (C), dagarna (D), träningen (A) och maten (B).', 'Vad handlar varje stycke om? Börja med det första.', RYMD),
  V('Din sammanfattning blev nästan lika lång som texten. Vad gör du?', 'Behåller det viktigaste från varje stycke',
    [['Tar bort de två sista styckena helt och hållet','Vad händer om det står något viktigt där?'],['Byter alla långa ord mot korta','Blir det färre saker att läsa då?']],
    ['Vad är det som tar plats: huvudsaker eller detaljer?','Läs en mening i taget. Förstår man texten utan den?'],
    'Stryk detaljerna men låt huvudsaken i varje stycke vara kvar. Då blir texten kort utan att något viktigt saknas.')
];

const S3 = [
  V('Vilken mening sammanfattar texten om Inky bäst?', 'En bläckfisk tog sig ut genom en springa och försvann.',
    [['Ett akvarium i Nya Zeeland hade en åttaarmad bläckfisk som hette Inky.','Får läsaren veta vad som hände?'],['En bläckfisk har inget skelett och kan tränga sig igenom små hål.','Det förklarar hur det gick till. Får läsaren veta vad som hände?']],
    ['Vad är nyheten i texten?','Skilj på bakgrund, förklaring och själva händelsen.'],
    'Händelsen är huvudsaken. Namnet är en detalj, och kroppen är en förklaring till hur det var möjligt.', { figure:INKY }),
  T('Här är en sammanfattning på bara sex ord: ”Inky rymde troligen genom ett ___.” Vilket ord saknas?', 'avlopp', ['avloppet','rör','röret','avloppsrör','ett avlopp','ett rör','hål'],
    ['Vart ledde de blöta märkena?','Läs det andra stycket. Vilken väg gick mot havet?'],
    'Märkena ledde till avloppet. Sex ord räcker för att säga vem, vad och hur.', 'Följ de blöta märkena på golvet. Var tar de slut?', { figure:INKY }),
  V('Omar sammanfattar slutet så här: ”Inky lever i havet i dag.” Vad är problemet?', 'Texten säger att ingen vet säkert.',
    [['Meningen är avskriven ur texten.','Jämför med det sista stycket. Är orden desamma?'],['Slutet hör inte till det viktiga.','Vill läsaren veta hur det gick? Vad vet man säkert?']],
    ['Vad vet man om Inky, och vad tror man?','Leta efter ord i det sista stycket som visar hur säkert något är.'],
    'Texten säger att ingen vet säkert, och att personalen tror något. En sammanfattning får inte göra en gissning till fakta.', { figure:INKY }),
  M('Sammanfattningen är för lång. Vilken mening kan du ta bort utan att händelsen blir otydlig?', 3,
    [[1,'Där får vi veta vad som hände. Vilken mening ger bara en detalj?'],[2,'Där får vi veta hur det gick till. Vilken mening ger bara en detalj?'],[4,'Där får vi veta vart bläckfisken tog vägen. Vilken mening ger bara en detalj?']],
    ['Vad behöver läsaren för att förstå händelsen från början till slut?','Stryk en mening i taget och läs resten. När fattas inget viktigt?'],
    'Landet är intressant, men händelsen går att förstå utan det.',
    { figure:RADER('En bläckfisk försvann från ett akvarium.','Den klämde sig troligen ut genom en springa.','Akvariet ligger i Nya Zeeland.','Sedan tog den sig troligen till havet genom ett avlopp.') }),
  V('Vilken mening går att förstå för den som inte har läst texten?', 'En bläckfisk utan skelett får plats i små hål.',
    [['Det är därför den kunde göra så, trots att den var stor.','Vad är ”den”, och vad är det den gjorde?'],['Personalen tror att det gick bra till slut.','Vilken personal, och vad är det som gick bra?']],
    ['Vilka frågor får du när du läser varje mening ensam?','Leta efter små ord som ”den” och ”det”. Vet läsaren vad de pekar på?'],
    'Meningen säger själv vem den handlar om och vad som gäller. Sammanfattningen måste klara sig utan originalet.', { figure:INKY }),
  M('Du ska bara sammanfatta det som gäller alla åttaarmade bläckfiskar, inte bara Inky. Vilket stycke använder du mest?', 3,
    [[1,'Vem handlar det stycket om: en bläckfisk eller alla?'],[2,'Märkena på golvet hör till en enda händelse. Var står det något som gäller alla?'],[4,'Det stycket berättar hur det gick för Inky. Var står det något som gäller alla?']],
    ['Vilket stycke skulle vara sant även om Inky aldrig hade funnits?','Leta efter meningar som inte handlar om akvariet.'],
    'Stycke 3 förklarar hur kroppen fungerar hos alla åttaarmade bläckfiskar. Vad du tar med beror på vad du ska använda sammanfattningen till.', { figure:INKY, ...STYCKE }),
  V('Korta meningen till fem ord: ”En klass i Umeå byggde en regnig fredag ett insektshotell av gamla grenar.” Vad behåller du?', 'En klass byggde ett insektshotell.',
    [['Det var en regnig fredag.','Får läsaren veta vad som hände?'],['Gamla grenar byggde ett hotell.','Vem var det som byggde? Stämmer meningen?']],
    ['Vem gjorde vad?','Tid och plats är ofta detaljer. Pröva att ta bort dem först.'],
    'Vem och vad finns kvar. Platsen, vädret och tiden går att stryka.'),
  V('Vilken rubrik säger vad som händer i texten?', 'Bläckfisk rymde från akvarium',
    [['En märklig morgon på jobbet','Vad var märkligt? Får läsaren veta det?'],['Så ser bläckfiskens åtta armar ut','Handlar texten om hur armarna ser ut?']],
    ['Vilken rubrik räcker för att förstå vad som har hänt?','Rubriken ska svara på vem och vad.'],
    'Rubriken säger vem det gäller och vad som hände. Den är en sammanfattning på fyra ord.', { figure:INKY, instr:'Välj en rubrik.' }),
  V('Hiba och Noah har sammanfattat samma text. De har inte skrivit likadant. Kan båda ha gjort rätt?', 'Ja, om båda har med huvudsaken.',
    [['Nej, bara en sammanfattning kan vara rätt.','Kan samma sak sägas med olika ord?'],['Ja, för allt i en text är lika viktigt.','Varför letar man då efter nyckelord?']],
    ['Vad händer när två personer använder egna ord?','Fundera på vad som måste vara lika och vad som får vara olika.'],
    'Orden får vara olika, men det viktigaste i texten ska finnas med hos båda.')
];

/* ---------- Del 2: Gör texten bättre (svenska-ak5-bearbeta-text) ---------- */
const JAKT = FIG.lastext('Utkast: Skattjakten', [
  '(1) Femmorna ordnade en skattjakt på skolgården. (2) Femmorna skrev ledtrådar på små lappar. (3) Femmorna gömde lapparna under bänkar och stenar. (4) Nästa dag fick ettorna leta. (5) De hittade snabbt den första lappen vid gungorna. (6) Den andra lappen var borta. (7) En skata satt på taket med något vitt i näbben. (8) Läraren skrev en ny lapp. (9) Den ledde ettorna bort från skolgården och in i biblioteket. (10) Där stod en låda med ett stort rött band. (11) I lådan låg skatten: tjugo nya böcker.']);
const NATT = FIG.lastext('Utkast: Natten i biblioteket', [
  '(1) På kvällen rullade klassen ut sina madrasser i skolbiblioteket. (2) Hyllorna såg ut som höga hus i skymningen. (3) Läraren läste högt tills alla gäspade. (4) Mitt i natten vaknade jag av ett prassel. (5) Någon bläddrade i en bok! (6) Jag väckte Amira och läraren. (7) Vi smög mot ljudet. (8) Bakom den sista hyllan stod ett fönster på glänt. (9) Vinden vände blad i en bok på golvet. (10) På morgonen ställde vi tillbaka boken. (11) Den handlade om ett spöke som älskade att läsa.']);
const LUCKA = { instr:'Välj det ord som passar i luckan.' };
const VERSION = { instr:'Välj en version.' };

const B1 = [
  V('Vad betyder det att bearbeta en text?', 'Att ändra den så att den blir bättre',
    [['Att skriva av den med fin handstil','Blir innehållet tydligare då? Vad kan du göra med orden?'],['Att bara rätta alla stavfel','Det kan vara en del. Vad mer kan göra en text bättre?']],
    ['Vad vill du att läsaren ska märka efteråt?','Fundera på om det räcker att texten ser finare ut.'],
    'När du bearbetar ändrar du ord, meningar och stycken. Läsaren ska förstå bättre och vilja läsa vidare.'),
  V('”Ali letade efter boken i hela biblioteket, ___ den var utlånad.”', 'men',
    [['eller','”Eller” visar att man kan välja. Vad hoppades Ali, och vad hände?'],['så','”Så” visar vad något leder till. Blev boken utlånad för att Ali letade?']],
    ['Gick det som Ali ville?','Du behöver ett ord som visar att något oväntat kommer.'],
    'Ali ville hitta boken, och det gick inte. ”Men” visar en motsats.', LUCKA),
  V('”Det var kallt på rasten, ___ Sara tog på sig vantarna.”', 'så',
    [['eftersom','Blev det kallt för att Sara tog på sig vantar? Vad hände först?'],['eller','”Eller” visar att man kan välja. Vad ledde kylan till?']],
    ['Vad hände först, och vad ledde det till?','Du behöver ett ord som visar vad kylan ledde till.'],
    'Kylan var orsaken. ”Så” visar vad den ledde till.', LUCKA),
  M('Texten ska ha två stycken. Vid vilken mening börjar det andra stycket?', 3,
    [[2,'Den meningen handlar fortfarande om bygget. Var börjar något nytt?'],[4,'Den meningen hör ihop med regnet i meningen före. Var börjar något nytt?'],[1,'Där börjar det första stycket. Var börjar något nytt?']],
    ['Var i texten blir det en ny tid?','Leta efter ord som säger när något händer.'],
    '”På fredagen” visar en ny tid, och något nytt händer. Där passar ett nytt stycke.',
    { figure:RADER('På måndagen byggde klassen en koja på skolgården.','Alla bar grenar och stora löv.','På fredagen kom regnet.','Men kojan höll tätt.') }),
  V('”Sedan målade vi. Sedan åt vi. Sedan gick vi ut.” Vad gör texten enformig?', 'Alla meningar börjar likadant.',
    [['Det står inte vilka som är med.','Vilket ord visar vilka det är? Titta på början av varje mening.'],['Det finns för många långa meningar.','Hur många ord har meningarna? Titta på början av varje mening.']],
    ['Läs meningarna högt. Vad hör du om och om igen?','Jämför det första ordet i varje mening.'],
    'Ordet ”sedan” kommer tre gånger i början. Då låter texten som en lista.'),
  O('Ordna meningarna med hjälp av tidsorden.', ['Sedan ställde de böckerna i en gammal garderob.','Till slut hade skolgården ett eget litet bibliotek.','Först samlade femmorna in böcker.'], 'CAB',
    ['Vilka ord visar när något händer?','Titta på det första ordet i varje mening.'],
    '”Först” (C), ”sedan” (A) och ”till slut” (B) visar ordningen.', 'Leta efter tidsorden. Vilket av dem passar i början?'),
  T('Vilket ord upprepas i början av nästan varje mening? ”Hiba har en katt. Katten heter Mio. Katten är grå. Katten sover i bokhyllan.”', 'katten', ['katt'],
    ['Läs meningarna högt. Vad hör du flera gånger?','Jämför det första ordet i mening två, tre och fyra.'],
    '”Katten” inleder tre meningar i rad. Byt några av dem mot ett annat ord.', 'Titta på början av mening två, tre och fyra. Vad är lika?'),
  V('”Hiba har en katt. ___ är grå och sover i bokhyllan.” Vilket ord gör att du slipper upprepa ”katten”?', 'Den',
    [['Det','Heter det en katt eller ett katt?'],['Dem','Hur många katter är det?']],
    ['Är det en katt eller ett katt?','Pröva orden i luckan och läs högt.'],
    'Det heter en katt, och då säger vi ”den”. Små ord som ”den” och ”de” minskar upprepningar.', LUCKA),
  V('Vilken version berättar varför alla skrattade?', 'Alla skrattade, för hunden tog lärarens hatt.',
    [['Alla skrattade, och hunden tog lärarens hatt.','”Och” lägger till något. Vilket ord ger ett skäl?'],['Alla skrattade, så hunden tog lärarens hatt.','Den säger att skrattet fick hunden att ta hatten. Vad vill du berätta?']],
    ['Vilket ord brukar komma före ett skäl?','Fråga ”varför?” efter ”Alla skrattade”. Vilken version svarar?'],
    '”För” visar att det kommer ett skäl. Då förstår läsaren vad som var roligt.', VERSION)
];

const B2 = [
  M('Ett nytt stycke passar när det blir en ny dag. Vid vilken mening händer det?', 4,
    [[2,'Vad gör femmorna där? Är det fortfarande samma dag?'],[3,'Vad gör femmorna där? Är det fortfarande samma dag?'],[9,'Där kommer ettorna till en ny plats. Var blir det en ny dag?']],
    ['Vilka ord i texten säger när något händer?','Läs början av varje mening. Leta efter ett tidsuttryck.'],
    'Mening 4 börjar med ”Nästa dag”. Den nya tiden är ett bra skäl att byta stycke.', { figure:JAKT }),
  V('Mening 1, 2 och 3 börjar med ”Femmorna”. Hur kan mening 2 låta i stället?', 'Sedan skrev de ledtrådar på små lappar.',
    [['Femmorna i skolan skrev ledtrådar på små lappar.','Hur börjar den meningen? Är upprepningen borta?'],['Den skrev ledtrådar på små lappar.','Är femmorna en eller flera?']],
    ['Vilket kort ord kan betyda ”femmorna”?','Pröva versionen direkt efter mening 1. Hur låter det?'],
    '”De” ersätter ”femmorna”, och ”sedan” visar ordningen. Då är upprepningen borta.', { figure:JAKT, ...VERSION }),
  V('Mening 5 och 6 blir en mening: ”De hittade snabbt den första lappen, ___ den andra var borta.”', 'men',
    [['för','”För” ger ett skäl. Hittade de den första för att den andra var borta?'],['så','”Så” visar vad något leder till. Försvann den andra för att de hittade den första?']],
    ['Gick det lika bra med båda lapparna?','Den första delen går bra, den andra inte. Vilket ord visar det?'],
    'Först går det bra, sedan inte. ”Men” visar läsaren att det vänder.', LUCKA),
  V('”Den andra lappen var borta. ___ skrev läraren en ny.”', 'Därför',
    [['Innan dess','Skrev läraren den nya lappen före eller efter att den andra försvann?'],['Till exempel','Är den nya lappen ett exempel på att något är borta?']],
    ['Varför skrev läraren en ny lapp?','Den första meningen är orsaken. Vilket ord visar vad den ledde till?'],
    'Den borttappade lappen är orsaken. ”Därför” visar vad den ledde till.', LUCKA),
  V('Du vill att mening 5 ska börja på ett annat sätt än med ”De”. Vilken version fungerar?', 'Vid gungorna hittade de den första lappen.',
    [['De hittade den första lappen vid gungorna.','Vilket ord kommer först? Vad ville du ändra?'],['Vid gungorna de hittade den första lappen.','Läs högt. Ligger orden i rätt ordning?']],
    ['Vad kan stå först i stället för vem?','Pröva att börja med platsen. Lyssna på ordningen mellan ”de” och ”hittade”.'],
    'Platsen kommer först, och sedan byter ”de” och ”hittade” plats. Då börjar meningarna på olika sätt.', { figure:JAKT, ...VERSION }),
  O('Tre stycken har hamnat i oordning. Så här börjar de. Vilken är rätt ordning?', ['Samma eftermiddag hängde vi upp den i eken på skolgården.','På en slöjdlektion i mars byggde vi en fågelholk.','Några veckor senare tittade en blåmes ut ur hålet.'], 'BAC',
    ['Vad pekar ordet ”den” tillbaka på?','Leta efter tidsorden i varje början.'],
    'Holken byggs (B), hängs upp samma eftermiddag (A) och får besök några veckor senare (C).', 'Vad måste finnas innan det kan hängas upp?'),
  V('Omar gör ett nytt stycke efter varje mening. Vad blir problemet?', 'Det som hör ihop delas upp.',
    [['Texten får för många sambandsord.','Kommer det nya ord när man byter rad? Vad ska ett stycke visa?'],['Läsaren får vänta för länge på slutet.','Blir texten längre? Vad ska ett stycke visa?']],
    ['Vad har meningarna i samma stycke gemensamt?','Tänk på vad ett nytt stycke säger till läsaren.'],
    'Ett nytt stycke säger att något nytt börjar. Om det sker hela tiden ser läsaren inte vad som hör ihop.'),
  T('Vilket ord passar i luckan? Välj bland: men, innan, eller. ”Vi läste texten högt ___ vi lämnade in den.”', 'innan', [],
    ['Vad gjorde de först, och vad gjorde de sedan?','Ett av orden visar tid. Pröva det i meningen.'],
    '”Innan” visar tid: läsningen kom först och inlämningen sedan.', 'Pröva orden ett i taget och läs högt. Vilket visar vad som hände först?'),
  V('Elias har skrivit ”och sedan” i varje mening. Vilket råd hjälper Elias mest?', 'Använd olika sambandsord.',
    [['Stryk alla sambandsord i texten.','Hur hänger meningarna ihop då?'],['Skriv ”men” på alla ställen i stället.','Blir det mindre enformigt? Betyder ”men” samma sak?']],
    ['Vad är det som gör texten enformig?','Orden behövs, men måste de vara likadana?'],
    'Med olika ord, till exempel ”när”, ”så” och ”till slut”, får texten variation och hänger ändå ihop.')
];

const B3 = [
  M('Texten ska få tre stycken, ett för varje tid på dygnet. Vid vilken mening börjar det tredje stycket?', 10,
    [[4,'Där börjar natten. Vilken tid kommer efter den?'],[8,'Där är det fortfarande natt. När byter texten tid nästa gång?'],[9,'Där är det fortfarande natt. När byter texten tid nästa gång?'],[11,'Där är det redan morgon. Vilken mening börjar morgonen?']],
    ['Vilka tre tider på dygnet nämns i texten?','Leta efter tidsuttryck i början av meningarna.'],
    'Kvällen är mening 1–3, natten mening 4–9 och morgonen mening 10–11.', { figure:NATT }),
  V('Vilken version visar både en motsats och en orsak på rätt sätt?', 'Jag var trött, men jag låg vaken eftersom vinden tjöt.',
    [['Jag var trött, eftersom jag låg vaken men vinden tjöt.','Vad står efter ”men”? Är det en motsats till att ligga vaken?'],['Vinden tjöt, men jag var trött eftersom jag låg vaken.','Är tröttheten en motsats till att vinden tjuter?']],
    ['Vad brukar man göra när man är trött? Vad händer här?','Pröva orden ett i taget: Kommer det en motsats efter ”men”? Kommer det en orsak efter ”eftersom”?'],
    'Den som är trött brukar somna, så att ligga vaken är motsatsen. Vinden är orsaken.', VERSION),
  V('”Vi smög, eftersom några fortfarande sov.” Vilken version betyder samma sak?', 'Några sov fortfarande. Därför smög vi.',
    [['Vi smög. Därför sov några fortfarande.','Vad är orsaken här: att ni smög eller att några sov?'],['Några sov fortfarande, men vi smög.','”Men” visar en motsats. Är det en motsats att smyga när någon sover?']],
    ['Vad är orsaken, och vad leder den till?','Efter ”eftersom” står orsaken. Vad står efter ”därför”?'],
    'Orsaken är att några sov. ”Eftersom” står före orsaken, och ”därför” står före det som orsaken leder till.', VERSION),
  V('Varför passar ett nytt stycke vid mening 4?', 'Tiden ändras, och något händer.',
    [['Stycket före har redan tre meningar.','Finns det en regel för hur många meningar ett stycke har?'],['Personen i texten byter namn.','Vem berättar i mening 4? Vad är nytt?']],
    ['Vad är annorlunda i mening 4 jämfört med mening 3?','Fundera på om det är tiden, platsen eller händelsen som är ny. Det kan vara flera.'],
    'Kvällen blir natt, och ett ljud hörs. En ny tid och en ny händelse är två bra skäl för ett nytt stycke.', { figure:NATT }),
  T('”Amira gäspade hela dagen, därför Amira hade vaknat mitt i natten.” Ordet ”därför” passar inte. Vilket ord ska stå där?', 'eftersom', ['för','för att','därför att','då'],
    ['Vad kommer efter ordet: orsaken eller det som orsaken ledde till?','Du behöver ett ord som står före en orsak.'],
    'Att vakna på natten är orsaken. Före en orsak skriver man ”eftersom” eller ”för”.', 'Det som står efter ordet är en orsak. Vilket sambandsord passar före en orsak?'),
  V('”Jag öppnade dörren. Jag såg ett ljus. Jag hörde en röst.” Vilken bearbetning är bäst?', 'När jag öppnade dörren såg jag ett ljus. Sedan hördes en röst.',
    [['Jag öppnade dörren och jag såg ett ljus och jag hörde en röst.','Hur många gånger står ”och jag” där? Är upprepningen borta?'],['Först öppnade jag dörren. Först såg jag ett ljus. Först hördes en röst.','Hur börjar meningarna nu? Kan allt hända först?']],
    ['Vad ville man bli av med i texten?','Räkna hur många gånger samma ord återkommer i varje version.'],
    'Meningarna börjar olika, och ”när” och ”sedan” visar hur händelserna hör ihop.', VERSION),
  O('Ordna meningarna till en text.', ['Men på tisdagen var alla borta.','Längs skolans vägg växte tjugo solrosor.','Därför bad lärarna om ursäkt och köpte nya frön.','De stod i en vas i lärarrummet!'], 'BADC',
    ['Vad pekar ordet ”alla” tillbaka på?','Varför bad lärarna om ursäkt? Vad måste läsaren få veta innan?'],
    'Solrosorna växer (B), försvinner (A) och hittas i lärarrummet (D). Det är orsaken till ursäkten (C).', 'Leta efter ord som pekar bakåt: ”alla”, ”de” och ”därför”. Vad pekar de på?'),
  V('Vilken ändring gör mest för att läsaren ska se hur texten hänger ihop?', 'Att dela den där något nytt börjar',
    [['Att byta ut pennan mot en dator','Ser läsaren då var något nytt börjar?'],['Att rätta ett stavfel i den sista meningen','Det är bra att göra. Men visar det vad som hör ihop?']],
    ['Vad hjälper läsaren att se vilka meningar som hör ihop?','Skilj på hur texten ser ut, hur orden stavas och hur delarna är ordnade.'],
    'Stycken visar vad som hör ihop och var något nytt börjar. Stavningen rättar du gärna sist.'),
  V('Liam ändrar ”Vi gick hem. Det var sent.” till ”Vi gick hem, men det var sent.” Vad blir konstigt?', 'Det finns ingen motsats i texten.',
    [['Sambandsord får inte stå efter ett komma.','Du har sett ”men” efter komma förut. Vad betyder ordet?'],['Meningen blev för lång för en läsare.','Den har sju ord. Vad betyder ordet Liam valde?']],
    ['Är det oväntat att gå hem när det är sent?','Vad är sambandet mellan de två meningarna?'],
    'Att det var sent är orsaken till att gå hem. Därför passar ”för” eller ”eftersom” bättre än ”men”.')
];

omrade({
  arskurs: 5, amne: 'svenska', omrade: 'lasa-och-skriva', namn: 'Läsa och skriva',
  vadKanDu: [
    { del:'svenska-ak5-sammanfatta', spar:1, uppgift:S1[0] },
    { del:'svenska-ak5-bearbeta-text', spar:1, uppgift:B1[3] },
    { del:'svenska-ak5-sammanfatta', spar:2, uppgift:S2[1] },
    { del:'svenska-ak5-bearbeta-text', spar:2, uppgift:B2[3] },
    { del:'svenska-ak5-bearbeta-text', spar:2, uppgift:B2[5] },
    { del:'svenska-ak5-sammanfatta', spar:3, uppgift:S3[0] },
    { del:'svenska-ak5-bearbeta-text', spar:3, uppgift:B3[2] }
  ],
  delar: {
    'svenska-ak5-sammanfatta': {
      titel: 'Det viktigaste med egna ord',
      forklaring: [
        'Att [[sammanfatta]] är att berätta det viktigaste i en text, kort.',
        'Läs först hela texten. Leta sedan efter ett eller några [[nyckelord]] i varje [[stycke]].',
        'Skriv en mening om varje stycke. Använd [[egna ord]], så att du inte skriver av texten.',
        'Hoppa över detaljer, till exempel siffror som läsaren klarar sig utan.'
      ],
      exempel: { titel: 'Exempel: ett stycke blir en mening', steg: [
        'Jag läser: ”Bläckfisken har tre hjärtan. Två av dem pumpar blod till gälarna. Det tredje pumpar blod till resten av kroppen. Blodet är blått, för det innehåller koppar.”',
        'Jag letar nyckelord: tre hjärtan, blått blod.',
        'Jag väljer bort detaljer: vad varje hjärta gör och varför blodet är blått.',
        'Jag skriver med egna ord: En bläckfisk har blått blod och fler hjärtan än vi.'
      ] },
      ord: {
        'sammanfatta': 'Att berätta det viktigaste kort.',
        'nyckelord': 'De viktigaste orden i ett stycke. De hjälper dig att minnas vad det handlar om.',
        'stycke': 'Några meningar som hör ihop. Mellan två stycken finns lite luft.',
        'egna ord': 'När du säger det på ditt eget sätt och inte skriver av.'
      },
      antal: 8,
      spar: { 1: S1, 2: S2, 3: S3 },
      skriv: {
        uppgift: 'Läs texten och skriv en sammanfattning på 4–6 meningar.\n\nSkattjakt med mobilen\nGeocaching är en skattjakt som finns i stora delar av världen. Någon gömmer en burk och lägger ut platsen på nätet. Andra letar med hjälp av mobilen.\n\nDen första burken gömdes år 2000 i USA. GPS hade just blivit mycket mer exakt. En man ville prova hur bra det fungerade.\n\nI burken ligger en loggbok. Den som hittar burken skriver sitt namn och datum. Sedan läggs burken tillbaka på samma plats.\n\nBurkarna kan vara pyttesmå eller stora som hinkar. Många ligger vid fina platser i naturen. Hela familjer brukar leta tillsammans.',
        checklista: ['Jag har med något viktigt från varje stycke.','Jag har skrivit med egna ord och inte skrivit av någon mening.','Jag har inte skrivit vad jag själv tycker.','Jag har skrivit 4–6 meningar.'],
        exempel: 'Geocaching är en lek där man … Det började när …',
        modell: {
          1: 'I geocaching letar man efter gömda burkar med mobilen. Det började i USA år 2000. Den som hittar en burk skriver i en bok. Burkarna är olika stora och ligger ofta där det är fint.',
          2: 'Geocaching är ett sätt att leta skatter med mobilen. En person gömmer en burk, och andra försöker hitta den. Leken började i USA år 2000, när en man testade GPS. I varje burk finns en bok där man skriver vem man är och när man var där. Burkarna har olika storlek och finns ofta på vackra ställen.',
          3: 'Över nästan hela världen letar människor efter gömda burkar med hjälp av mobilen. Leken heter geocaching. Den började år 2000, när en man i USA ville testa hur exakt GPS var. Upphittaren tar inte med sig burken utan skriver i en bok och lämnar den till nästa person. En burk kan vara liten eller stor. Ofta leder den till en vacker plats, och många letar ihop med sin familj.'
        }
      }
    },
    'svenska-ak5-bearbeta-text': {
      titel: 'Gör texten bättre',
      forklaring: [
        'Att [[bearbeta]] en text är att ändra den så att den blir tydligare och roligare att läsa.',
        '[[Sambandsord|sambandsord]] binder ihop meningar. ”Sedan” visar tid, ”men” visar en motsats och ”därför” visar vad något leder till.',
        'Börja ett nytt [[stycke]] när något nytt börjar: en ny tid, en ny plats eller en ny händelse.',
        'Leta också efter [[upprepning]]. Byt ut ord och låt meningarna börja på olika sätt.'
      ],
      exempel: { titel: 'Exempel: före och efter', steg: [
        'Före: ”Noah fick en idé. Noah byggde en bokhylla. Bokhyllan var sned. Noah ställde en sten under bokhyllan.”',
        'Jag byter ut ord som upprepas: ”bokhyllan” blir ”den”, och ett ”Noah” kan strykas.',
        'Jag lägger till sambandsord: ”men” visar att något gick snett, och ”så” visar vad det ledde till.',
        'Efter: ”Noah fick en idé och byggde en bokhylla. Men den var sned, så Noah ställde en sten under.”'
      ] },
      ord: {
        'bearbeta': 'Att göra om en text så att den blir bättre.',
        'sambandsord': 'Ord som binder ihop meningar, till exempel sedan, men, så och därför.',
        'stycke': 'Några meningar som hör ihop. Mellan två stycken finns lite luft.',
        'upprepning': 'När samma ord kommer många gånger nära varandra.'
      },
      antal: 8,
      spar: { 1: B1, 2: B2, 3: B3 },
      skriv: {
        uppgift: 'Bearbeta texten så att den blir bättre. Skriv 5–7 meningar i två stycken. Du får ändra ord och lägga till egna detaljer.\n\nKlassen skulle spela teater. Klassen var på skolgården. Klassen hade målat ett slott av kartong. Publiken kom. Publiken satte sig. Vinden tog tag i slottet. Slottet ramlade. Elias höll upp slottet. Klassen spelade klart. Publiken klappade.',
        checklista: ['Jag har använt minst tre olika sambandsord.','Texten har två stycken, och det andra börjar där något nytt händer.','Två meningar i rad börjar inte med samma ord.','Jag har skrivit 5–7 meningar.'],
        exempel: 'En blåsig dag skulle vi spela teater. Innan publiken kom …',
        modell: {
          1: 'Klassen skulle spela teater på skolgården. Först målade vi ett slott av kartong.\n\nNär publiken kom började det blåsa, så slottet ramlade. Då höll Elias upp det. Till slut kunde vi spela klart.',
          2: 'Vår klass skulle spela teater på skolgården. Först målade vi ett stort slott av kartong. Sedan ställde vi fram stolar till publiken.\n\nMitt i pjäsen kom en vindpust, och slottet föll framåt. Elias hann fånga det, men då måste Elias stå kvar och hålla i det. Till slut klappade publiken länge, både för pjäsen och för slottet.',
          3: 'I två veckor hade vi målat på vårt slott av kartong. Nu stod det mitt på skolgården, eftersom vi skulle spela teater för hela skolan. Publiken satt redan och väntade.\n\nPlötsligt tog vinden tag i det högsta tornet. Slottet lutade, men Elias kastade sig fram och höll upp det med ryggen. Därför fick kungen i pjäsen säga sina repliker till en vägg med två ben. Aldrig har en publik klappat så länge.'
        }
      }
    }
  }
});
})();
/* === SLUT: lasa-och-skriva === */

/* === OMRÅDE: tala-lyssna-och-samtala === */
/* === OMRÅDE: tala-lyssna-och-samtala === */
/* Alla presentationer och samtal är egna. */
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
/* M(fråga, rätt nummer, [[fel nummer, förklaring], …], [ledtrådar], lösning, tillägg): en menings eller ett styckes nummer */
const M = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const RADER = (...r) => FIG.lastext(null, r.map((x, i) => `${i + 1}. ${x}`));

/* ---------- Del 1: Prata med stödord (svenska-ak5-presentation-stodord) ---------- */
const DOMINO = FIG.lastext('Saras presentation: Dominobanor', [
  'Har ni hört ljudet när hundratals dominobrickor faller? Det låter som regn mot ett tak. I dag ska jag berätta hur man bygger en dominobana.',
  'Man behöver ett plant golv och mycket tid. Jag ställer brickorna ungefär två centimeter från varandra. Efter var tionde bricka lämnar jag en lucka. Då faller inte allt om jag råkar knuffa till något. Luckorna fyller jag i allra sist.',
  'Min längsta bana hade sexhundra brickor. Den tog en hel lördag att bygga. På mindre än en minut låg alla ner!',
  'Så kom ihåg: bygg långsamt och lämna luckor. Då kan ni också få höra regnet.']);
const KOJA = FIG.lastext('Amiras kort: En koja på skolgården', [
  'Kort 1: ett rum av löv – vem vill ha?',
  'Kort 2: grenar från marken – rep – inga spikar',
  'Kort 3: ja från rektorn – byggdag i maj',
  'Kort 4: rita din koja – lådan i biblioteket']);
const PRES = { instr:'Tänk dig att du ska hålla en presentation. Välj sedan.' };

const P1 = [
  V('Maja ska säga: ”I dag håller jag tre bollar i luften samtidigt.” Vilka stödord räcker för att minnas det?', 'tre bollar',
    [['i dag','Säger de orden vad Maja ska berätta?'],['jag håller tre bollar i luften samtidigt','Hur många ord är det? Vad händer när Maja ska titta upp?']],
    ['Vilket är det viktigaste i meningen?','Stödord är några få ord som får dig att minnas resten.'],
    'Två ord räcker för att Maja ska minnas hela meningen. Resten säger Maja med egna ord.'),
  O('Så här låter tre delar av en presentation. Ordna dem.', ['Tack för att ni lyssnade. Prova gärna själva!','Man börjar med en boll och lägger sedan till en i taget.','Hej! Jag ska berätta hur man lär sig jonglera.'], 'CBA',
    ['Vad behöver publiken få veta allra först?','Tänk inledning, innehåll och avslutning.'],
    'Inledningen säger vad det handlar om (C). Sedan kommer innehållet (B) och sist avslutningen (A).', 'Vilken del säger vad presentationen ska handla om?'),
  V('Du har tittat på ditt stödord. Vad gör du sedan?', 'Tittar upp och berättar',
    [['Läser nästa kort','Vad får publiken höra då?'],['Visar kortet för publiken','Vem är kortet till för?']],
    ['Vem är det du pratar med?','Kortet hjälper dig att minnas. Vad behöver publiken?'],
    'Ta en snabb titt på kortet och titta sedan upp. Då märker publiken att du pratar med dem.', PRES),
  V('Du märker att du pratar väldigt fort. Vad hjälper?', 'Att göra en kort paus mellan korten',
    [['Att hoppa över avslutningen','Då blir det kortare. Men blir det lugnare?'],['Att titta ner i golvet','Hör publiken bättre då?']],
    ['Vad kan ge både dig och publiken tid att hänga med?','Tänk på vad du kan göra när du byter kort.'],
    'I en paus hinner du andas, och publiken hinner tänka.', PRES),
  T('Vad kallas de som lyssnar på en presentation?', 'publik', ['publiken','en publik','åhörare','åhörarna','lyssnare','lyssnarna'],
    ['Vad kallas de som sitter och tittar på en teater?','Tänk på alla som klappar händerna när det är slut. Vilket ord finns för dem tillsammans?'],
    'De som lyssnar kallas publik. En bra talare tänker på vad publiken behöver.', 'Tänk på en teater eller en match. Vad kallas alla som tittar på?'),
  M('Majas tre kort har ramlat ner på golvet. Vilket kort hör till avslutningen?', 2,
    [[1,'Där står hur man gör. Hör det till början, mitten eller slutet?'],[3,'Där hälsar Maja på publiken. När gör man det?']],
    ['Vad brukar man säga allra sist?','Bestäm för varje kort: passar det i början, i mitten eller i slutet?'],
    'Kortet med ”tack” hör till slutet. Där får publiken också veta vad de själva kan göra.',
    { instr:'Skriv kortets nummer.', figure:RADER('en boll – två bollar – tre bollar','prova hemma – tack','hej – jonglering') }),
  V('Många känner sig nervösa före en presentation. Vad brukar hjälpa?', 'Att öva högt några gånger innan',
    [['Att vänta med att öva så länge som möjligt','Hur känns det att säga något för första gången?'],['Att prata så snabbt att det tar slut','Hinner publiken med? Hinner du andas?']],
    ['Vad gör att något känns mer vant?','Tänk på något annat du har lärt dig. Hur gick det till?'],
    'Det är vanligt att vara nervös. När du har sagt orden högt förut känner du igen dem.', PRES),
  V('Vilken inledning visar vad presentationen ska handla om?', 'Vet ni hur man håller tre bollar i luften?',
    [['Ja, det var allt som jag hade att berätta.','I vilken del av presentationen säger man så?'],['I morse åt jag gröt och tog sedan bussen.','Får publiken veta vad den ska få höra om?']],
    ['Vad vill publiken veta i början?','Vilken mening gör att du kan gissa ämnet?'],
    'Frågan visar att det handlar om att jonglera, och den gör publiken nyfiken.', { instr:'Välj en inledning.' }),
  V('Liam har skrivit fyra långa meningar på sitt kort. Vad händer troligen?', 'Liam läser innantill.',
    [['Liam pratar mer fritt.','Vad gör ögonen när hela texten står på kortet?'],['Liam får fler frågor.','Hänger antalet frågor ihop med kortet? Vad gör ögonen?']],
    ['Vad gör man gärna när allt står på papperet?','Jämför med ett kort som bara har tre ord.'],
    'När hela meningar står där fastnar blicken på kortet. Få ord gör det enklare att titta upp.')
];

const P2 = [
  M('På ett kort står det: ”600 – en lördag – en minut”. Vilket stycke hör kortet till?', 3,
    [[1,'Det stycket är inledningen. Står det något om 600 brickor där?'],[2,'Det stycket säger hur man bygger. Var står det om 600 brickor?'],[4,'Det stycket är avslutningen. Var står det om 600 brickor?']],
    ['Vad kan talet 600 handla om?','Leta efter alla tre stödorden i samma stycke.'],
    'I stycke 3 berättar Sara om sexhundra brickor, en hel lördag och mindre än en minut.', { figure:DOMINO, instr:'Skriv styckets nummer.' }),
  V('Vilket kort passar bäst till det andra stycket?', 'plant golv – två cm – luckor',
    [['man – tionde – något','Vad minns du av stycket om du bara ser de orden?'],['ställ brickorna ungefär två centimeter från varandra','Är det stödord? Vad i stycket är inte med?']],
    ['Vilka saker måste publiken få veta för att kunna bygga?','Ett bra kort har få ord och täcker hela stycket.'],
    'Orden täcker allt viktigt i stycket: var man bygger, hur tätt och hur man skyddar banan.', { figure:DOMINO, instr:'Välj ett kort.' }),
  V('Hur fångar Sara publiken i inledningen?', 'Med en fråga om ett ljud',
    [['Med en bild på en lång bana','Nämns det någon bild? Läs den första meningen.'],['Med ett skämt om en lördag','Var står det om lördagen? Läs den första meningen.']],
    ['Vad gör du själv i huvudet när du läser den första meningen?','Titta på skiljetecknet i slutet av den första meningen.'],
    'Sara börjar med ”Har ni hört ljudet …?” Då börjar publiken tänka efter och vill veta mer.', { figure:DOMINO }),
  V('Hur knyter Sara ihop avslutningen med inledningen?', 'Sara nämner regnet igen.',
    [['Sara ställer samma fråga igen.','Finns det något frågetecken i det sista stycket?'],['Sara säger hur många brickor det var.','I vilket stycke står det? Jämför det första och det sista.']],
    ['Vilket ord finns både i det första och i det sista stycket?','I början jämför Sara ljudet med något. Vad händer med jämförelsen i slutet?'],
    'I början låter brickorna som regn. I slutet säger Sara ”höra regnet”, och publiken förstår. Det ger en tydlig avslutning.', { figure:DOMINO }),
  T('Här är ett kort: ”golv – tid – är – luckor”. Vilket ord kan Sara stryka?', 'är', ['ordet är'],
    ['Vilket ord säger ingenting när det står ensamt?','Pröva att berätta med hjälp av ett ord i taget.'],
    'Ordet ”är” hjälper inte minnet. De andra orden påminner om var sin sak.', 'Tänk på ett ord i taget. Får det dig att minnas något om dominobanor?', { figure:DOMINO }),
  V('Sara vill att publiken ska tänka på hur mycket sexhundra brickor är. Vad kan Sara göra?', 'Göra en kort paus efter ”sexhundra”',
    [['Säga ”sexhundra” snabbt och gå vidare','Hinner publiken tänka då?'],['Säga ”sexhundra” med ryggen vänd mot klassen','Hörs det bra då? Vad behöver publiken för att hinna tänka?']],
    ['Vad behöver publiken för att hinna tänka?','Fundera på vad tystnad kan göra i en presentation.'],
    'En paus efter något viktigt ger publiken tid att förstå det.', PRES),
  V('Mitt i presentationen minns du inte vad som kommer sedan. Vad kan du göra?', 'Vara tyst en stund och läsa nästa stödord',
    [['Börja om från början en gång till','Vad händer när du kommer till samma ställe igen?'],['Säga förlåt och gå och sätta dig','Får publiken höra resten då? Vad har du i handen?']],
    ['Vad har du i handen som kan hjälpa?','En tyst stund känns längre för dig än för publiken. Vad hinner du göra då?'],
    'Det händer nästan alla som talar inför andra. Kortet finns där för just det.', PRES),
  O('Hur förbereder man en presentation? Ordna stegen.', ['Jag övar högt med mina kort.','Jag väljer ämne.','Jag skriver stödord av det jag har tagit reda på.','Jag tar reda på mer om ämnet.'], 'BDCA',
    ['Vad måste du ha bestämt innan du kan leta fakta?','Vad behöver finnas innan du kan skriva stödord, och innan du kan öva med korten?'],
    'Välj ämne (B), ta reda på mer (D), skriv stödord (C) och öva högt (A).', 'Vad behöver vara klart före varje steg?'),
  V('Var är det bäst att titta när du berättar?', 'På olika håll i publiken',
    [['På samma person hela tiden','Hur känns det för den personen, och för alla andra?'],['På korten så ofta det går','Vem pratar du med då?']],
    ['Hur kan alla känna att du pratar med dem?','Tänk på både höger sida, mitten och vänster sida av rummet.'],
    'Då känner sig fler med. Om det känns ovant kan du titta strax ovanför huvudena.', PRES)
];

const P3 = [
  V('Vad vill Amira att publiken ska göra efter presentationen?', 'Lämna in en egen ritning',
    [['Fråga rektorn om lov','Titta på kort 3. Är det redan gjort?'],['Samla grenar och spikar','Vad står det om spikar? Vilket kort kommer sist?']],
    ['På vilket kort brukar man säga vad publiken kan göra nu?','Läs det sista kortet. Vad hör ihop med lådan?'],
    'Kort 4 är avslutningen. Där får publiken en uppgift: rita och lägga ritningen i lådan.', { figure:KOJA }),
  M('Någon i publiken undrar: ”Får vi verkligen bygga här?” Vilket kort hjälper Amira att svara?', 3,
    [[1,'Det kortet ska väcka intresse. Var står det om någon som bestämmer?'],[2,'Det kortet säger vad man bygger med. Var står det om någon som bestämmer?'],[4,'Det kortet säger vad publiken kan göra. Var står det om någon som bestämmer?']],
    ['Vem bestämmer om något sådant på en skola?','Leta efter ett kort som handlar om att få lov.'],
    'På kort 3 står det att rektorn har sagt ja.', { figure:KOJA, instr:'Skriv kortets nummer.' }),
  V('Amira ska hålla samma presentation för klass 1. Vilken ändring passar bäst?', 'Visa en gren och berätta kortare',
    [['Byta ämne till något om små barn','Vill ettor också bygga kojor? Vad behöver de för att hänga med?'],['Läsa hela texten långsamt från ett papper','Vart tar blicken vägen då? Vad behöver ettor för att hänga med?']],
    ['Vad hjälper yngre barn att lyssna och förstå?','Ämnet kan vara detsamma. Hur kan Amira berätta på ett annat sätt?'],
    'Yngre barn hänger med bättre när de får se något och när det inte blir för långt.', { figure:KOJA }),
  V('Amira ska berätta för skolans lärare om en koja på skolgården. Vilken inledning passar bäst?', 'Hur kan rasterna bli roligare för fler?',
    [['Tjena allihop, gissa vad vi ska hitta på!','Vad vill lärarna veta direkt? Passar tonen?'],['Nu tänker jag prata här i fyra minuter.','Får lärarna veta vad det handlar om?']],
    ['Vad bryr sig lärare om när det gäller skolgården?','Inledningen ska passa publiken och leda in på ämnet.'],
    'Frågan handlar om något som lärarna arbetar med. Den leder också fram till kojan.', { instr:'Välj en inledning.' }),
  T('Noahs plan ser ut så här: ”Fråga till publiken. Tre saker om vår skolkör.” Sedan står det inget mer. Vilken del saknas?', 'avslutning', ['avslutningen','en avslutning','avslut','avslutet','ett avslut','slut','slutet','ett slut'],
    ['Vilka tre delar har en presentation?','Frågan är inledningen, och de tre sakerna är innehållet. Vad är kvar?'],
    'Utan avslutning tar presentationen slut mitt i. Där säger man det viktigaste en gång till.', 'Tänk på de tre delarna. Vilka två har Noah redan?', { instr:'Skriv namnet på delen.' }),
  V('Noahs presentation ska vara två minuter. När Noah övar tar den bara en halv minut. Vad är bäst att göra?', 'Lägga till ett exempel för varje kort',
    [['Prata mycket långsammare än vanligt','Får publiken veta mer då?'],['Säga samma sak fyra gånger om','Hur blir det att lyssna på?']],
    ['Vad skulle publiken vilja veta mer om?','Titta på korten. Vad kan du berätta mer om utan att upprepa dig?'],
    'Ett exempel gör presentationen både längre och mer intressant.', PRES),
  V('På Liams kort står det ”den dagen”. En vecka senare minns Liam inte vad det betyder. Vilket råd hjälper?', 'Byt till ord som väcker minnet.',
    [['Skriv samma ord med större bokstäver.','Var det storleken som var problemet?'],['Skriv ner hela berättelsen på kortet.','Vad händer med blicken om allt står där?']],
    ['Varför hjälpte inte orden Liam?','Tänk på skillnaden mellan ”den dagen” och ”regn på festen”.'],
    'Ett bra stödord är kort men säger något bestämt. Då kommer resten tillbaka av sig själv.'),
  V('Vilken avslutning får publiken att minnas det viktigaste om kojan?', 'Ett rum av löv, byggt av oss. Rita ditt i dag!',
    [['Ja, det var väl allt som jag hade att säga om det.','Vad minns publiken efter den meningen?'],['Förresten glömde jag säga att vi ska använda rep.','Är det huvudsaken? Var borde det ha sagts?']],
    ['Vad ska publiken tänka på när de går därifrån?','Avslutningen ska inte komma med nya detaljer.'],
    'Den säger det viktigaste en gång till och berättar vad publiken kan göra.', { figure:KOJA, instr:'Välj en avslutning.' }),
  O('Amira pratar fritt utifrån korten. I vilken ordning kommer meningarna?', ['Vi använder bara sådant som redan har blåst ner.','Lägg din ritning i lådan. Tack för mig!','Tänk er ett rum där väggarna är gröna.','I maj bygger vi tillsammans, för vi har fått lov.'], 'CADB',
    ['Vilket kort hör varje mening till?','Meningarna har andra ord än korten. Leta efter samma innehåll.'],
    'Det gröna rummet är kort 1 (C), grenarna kort 2 (A), byggdagen kort 3 (D) och ritningen kort 4 (B).', 'Para ihop varje mening med ett kort. Vilken hör till kort 1?', KOJA)
];

/* ---------- Del 2: Två stjärnor och en önskan (svenska-ak5-muntlig-respons) ---------- */
const BAT = FIG.lastext('Hibas presentation: Vika en båt', [
  'Hiba höll upp ett vitt papper. ”Om en minut är det här en båt”, sa Hiba. Alla blev nyfikna.',
  'Sedan vek Hiba och förklarade varje steg. Men händerna var långt ner, så de som satt längst bak såg inte.',
  'Till slut fick båten segla i en balja med vatten.']);
const TRUM = FIG.lastext('Noahs presentation: Trummor', [
  'Noah började med att knacka en rytm på bordet. Alla tystnade. ”Så låter mitt hjärta när jag springer”, sa Noah.',
  'Sedan berättade Noah om virveltrumman. På undersidan har den trådar av metall, och därför låter den vass. Noah visade en bild på trådarna.',
  'Efter det gick det fort. Noah nämnde hi-hat, puka och cymbal utan att förklara orden. Några i publiken såg frågande ut.',
  'Till sist lärde Noah ut sin rytm till hela klassen. Alla knackade tillsammans.']);
const LANE = FIG.lastext('Respons till Sara', [
  'Sara berättade om skolbiblioteket förr och nu. Sara visade sex bilder på kort tid. Så här sa fyra i klassen efteråt:',
  '1. Ali: Bilderna från förr var fina.',
  '2. Maja: När du visade det gamla lånekortet förstod jag hur man lånade då.',
  '3. Liam: Nästa gång kan du vänta lite mellan bilderna, så att vi hinner titta.',
  '4. Omar: Böcker är inget kul ämne.']);
const ONSKAN = { instr:'Välj en önskan.' };
const STJARNA = { instr:'Välj en stjärna.' };

const R1 = [
  V('Vad är en stjärna när man ger respons?', 'Något som talaren gjorde bra',
    [['Något att ändra nästa gång','Vad kallas det i modellen? Vad betyder en stjärna?'],['Ett betyg på den som pratade','Handlar respons om betyg? Vad vill talaren få veta?']],
    ['Vad vill man gärna höra först?','Modellen har två stjärnor och en önskan. Vad är skillnaden mellan dem?'],
    'Stjärnorna berättar vad som var bra. Då vet talaren vad som är värt att göra igen.'),
  V('Vilken stjärna passar till Hibas presentation?', 'Du förklarade varje steg.',
    [['Du höll båten högt.','Vad såg de som satt längst bak?'],['Du är bäst i hela klassen.','Handlar det om presentationen? Vad gjorde Hiba?']],
    ['Vad gjorde Hiba som hjälpte publiken?','En stjärna ska stämma med det som hände.'],
    'Hiba förklarade medan pappret blev en båt. Stjärnan säger precis vad som var bra.', { figure:BAT, ...STJARNA }),
  V('Vilken önskan hjälper Hiba?', 'Nästa gång kan du hålla båten högre upp.',
    [['Du höll båten på fel sätt hela tiden.','Får Hiba veta vad som går att göra i stället?'],['Nästa gång kan du berätta hur man viker.','Gjorde Hiba inte det? Läs det andra stycket.']],
    ['Vad gjorde att några inte kunde följa med?','En önskan är ett råd om något som går att göra.'],
    'Rådet är vänligt och går att använda. Då ser också de som sitter längst bak.', { figure:BAT, ...ONSKAN }),
  V('Vilken respons är mest konkret, alltså säger tydligt vad som var bra?', 'Din fråga i början gjorde mig nyfiken.',
    [['Det var jättebra och jättekul att lyssna på dig.','Vad var det som var bra? Får talaren veta det?'],['Allt du gjorde var helt perfekt från början till slut.','Vad ska talaren göra likadant nästa gång?']],
    ['Vilken respons pekar på en bestämd sak?','Tänk dig att du är talaren. Vad vet du efteråt?'],
    'Talaren får veta både vad som fungerade och hur det kändes för den som lyssnade.'),
  M('Omar ger respons med tre meningar. Vilken är önskan?', 2,
    [[1,'Berättar den meningen om något bra eller om något att prova?'],[3,'Berättar den meningen om något bra eller om något att prova?']],
    ['Vilken mening handlar om något som inte har hänt än?','En önskan är ett råd till nästa gång.'],
    'Mening 2 är ett råd om något att prova. De andra två är stjärnor.',
    { figure:RADER('Du pratade lugnt, så jag hann med.','Du kan låta oss se bilden lite längre.','Du tittade upp från dina kort.') }),
  O('Ordna Elias respons till Ali.', ['Till sist en önskan: prata gärna lite högre.','Du visade också en karta, och det hjälpte mig.','Först vill jag säga att din början var spännande.'], 'CBA',
    ['Vad börjar man med i två stjärnor och en önskan?','Titta på orden ”först”, ”också” och ”till sist”.'],
    'Först kommer en stjärna (C), sedan en stjärna till (B) och sist önskan (A).', 'Vilka små ord visar ordningen?'),
  T('Gör klart önskan: ”Nästa ___ kan du prova att visa en bild.” Vilket ord saknas?', 'gång', ['presentation','vecka'],
    ['När kan talaren använda rådet?','Man säger så om något som händer en annan dag.'],
    '”Nästa gång” visar att det är ett råd för framtiden och inte ett klagomål.', 'Rådet ska användas senare. Hur brukar man säga det?'),
  V('Du får höra: ”Nästa gång kan du prata lite långsammare.” Vad kan du svara?', 'Tack, det ska jag tänka på.',
    [['Du pratar ju fort själv.','Handlar det om din presentation? Vad ville kompisen?'],['Då håller jag aldrig mer något tal.','En önskan är ett råd. Vad kan du använda det till?']],
    ['Vad ville kompisen hjälpa dig med?','Man behöver inte försvara sig. Vad kan man säga i stället?'],
    'Du tackar och visar att du har lyssnat. Sedan kan du välja hur du vill göra.', { instr:'Välj ett svar.' }),
  V('Vilken stjärna handlar om presentationen och inte om personen?', 'Rösten hördes ända längst bak.',
    [['Du har en så fin tröja på dig.','Blev presentationen bättre av den?'],['Du är alltid så rolig och snäll.','Det är vänligt. Men vad i presentationen var bra?']],
    ['Vad kan talaren göra likadant nästa gång?','Leta efter något som hände under presentationen.'],
    'Hur rösten hörs är en del av presentationen. Det är något talaren kan använda igen.', STJARNA)
];

const R2 = [
  M('I vilket stycke hittar du något som kan bli en önskan till Noah?', 3,
    [[1,'Vad gjorde alla när Noah knackade? Låter det som något att ändra?'],[2,'Noah förklarade med en bild. Låter det som något att ändra?'],[4,'Alla fick vara med. Låter det som något att ändra?']],
    ['När hade publiken problem med att hänga med?','Leta efter hur publiken reagerar i varje stycke.'],
    'I stycke 3 kom många nya ord utan förklaring, och några såg frågande ut.', { figure:TRUM, instr:'Skriv styckets nummer.' }),
  V('Vilken stjärna är konkret och stämmer med det sista stycket?', 'Det var roligt att alla fick knacka med.',
    [['Ditt slut var väldigt bra, tycker jag.','Vad var det som var bra med slutet?'],['Det var bra att du lärde ut tre olika rytmer.','Hur många rytmer lärde Noah ut? Läs stycket igen.']],
    ['Vad gjorde klassen i slutet?','Stjärnan ska säga vad som hände, och den ska vara sann.'],
    'Noah får veta precis vad som var bra: att publiken fick vara med.', { figure:TRUM, ...STJARNA }),
  V('Vilken önskan hjälper Noah mest?', 'Nästa gång kan du förklara ord som hi-hat.',
    [['Nästa gång kan du berätta om något annat än trummor.','Var det ämnet som var problemet?'],['Du använde alldeles för många konstiga ord.','Får Noah ett råd eller bara ett klagomål?']],
    ['Varför såg några frågande ut?','Önskan ska säga vad Noah kan göra, på ett vänligt sätt.'],
    'Önskan pekar på en bestämd sak och säger vad som går att prova.', { figure:TRUM, ...ONSKAN }),
  V('Du har skrivit ”Bra bild!” till Noah. Hur gör du stjärnan tydligare?', 'Bilden visade varför trumman låter vass.',
    [['Bilden var verkligen jättebra och väldigt fin.','Det är fler ord. Men får Noah veta något mer?'],['Bilden var bättre än alla andras bilder.','Behöver man jämföra med andra? Vad gjorde bilden för dig?']],
    ['Vad förstod du tack vare bilden?','Läs det andra stycket. Vad syns på bilden?'],
    'Nu får Noah veta vad bilden hjälpte till med.', { figure:TRUM, ...STJARNA }),
  V('Elias säger till en kompis: ”Början var rörig.” Vad behöver Elias ändra?', 'Säga vad kompisen kan prova',
    [['Säga det med lite högre röst','Var det rösten som var problemet?'],['Säga att början var perfekt','Hjälper det kompisen om det inte är sant?']],
    ['Vet kompisen vad som går att göra bättre?','Jämför med en mening som börjar ”Nästa gång kan du …”.'],
    '”Rörig” säger inte vad som går att göra. Ett råd kan vara: ”Nästa gång kan du först säga vad du ska prata om.”'),
  T('Vilket ord gör meningen till ett vänligt råd? Välj bland: måste, kan, ska. ”Du ___ prova att visa bilden tidigare.”', 'kan', [],
    ['Vilket ord låter kompisen bestämma själv?','Säg meningen högt med ett ord i taget. Vilket låter som ett råd?'],
    '”Kan” ger ett förslag. ”Måste” och ”ska” låter som en order.', 'Hur låter meningen med ditt ord: som en order eller som ett förslag?'),
  V('Noah hör: ”Du kan förklara några av orden.” Noah vet inte vilka ord det gäller. Vad kan Noah säga?', 'Vilka ord vill du att jag förklarar?',
    [['Ni lyssnade nog inte så noga.','Får Noah veta mer då?'],['Okej, då tar jag bort alla ord.','Var det rådet? Vad behöver Noah ta reda på?']],
    ['Vad behöver Noah veta för att kunna använda rådet?','Man får gärna be om en förklaring när något är oklart.'],
    'Med en fråga får Noah veta mer. Att fråga visar också att man har lyssnat.', { figure:TRUM, instr:'Välj en replik.' }),
  O('Du ska ge en kompis respons. Ordna stegen.', ['Jag antecknar det jag lade märke till.','Jag säger mina stjärnor och min önskan.','Jag lyssnar på hela presentationen.','Jag väljer ut två stjärnor och en önskan.'], 'CADB',
    ['Vad behöver du göra innan du har något att skriva om?','Du kan inte välja förrän du har något att välja bland.'],
    'Lyssna (C), anteckna (A), välj ut det bästa (D) och berätta sedan (B).', 'Vad måste vara klart före varje steg?'),
  V('Du kom på fem saker som Ali kan göra annorlunda. Vad gör du?', 'Väljer den som hjälper Ali mest',
    [['Säger alla fem så att inget glöms bort','Hur många råd hinner man tänka på samtidigt?'],['Säger ingen, för Ali kan bli ledsen','Hur får Ali då hjälp? Går det att säga vänligt?']],
    ['Hur många önskningar finns det i två stjärnor och en önskan?','Tänk på hur mycket man orkar ändra till nästa gång.'],
    'Ett råd i taget går att använda. Fem på en gång blir för mycket att tänka på.')
];

const R3 = [
  M('Vilken respons säger både vad som fungerade och varför?', 2,
    [[1,'Där står att något var fint. Får Sara veta varför?'],[3,'Där står något att prova. Vilken berättar om något som redan fungerade?'],[4,'Får Sara veta något som fungerade?']],
    ['Vilka av kommentarerna är stjärnor?','Leta efter vad den som lyssnade lärde sig.'],
    'Maja pekar på lånekortet och berättar vad det ledde till. Då vet Sara varför det var värt att ha med.', { figure:LANE, instr:'Skriv kommentarens nummer.' }),
  V('Varför har Sara nytta av Liams önskan?', 'Den säger vad Sara kan göra, och varför.',
    [['Den säger att Sara gjorde fel, och hur många gånger.','Finns ordet ”fel” med? Vad börjar meningen med?'],['Den handlar om något som inte går att ändra på.','Kan Sara visa bilderna långsammare?']],
    ['Vad kan Sara göra med Liams mening?','Dela meningen i två: Vad säger den första delen, och vad säger delen efter ”så att”?'],
    'Liam ger ett råd och förklarar hur det hjälper publiken.', { figure:LANE }),
  V('Omar vill göra om sin kommentar till en önskan. Vilken blir bäst?', 'Du kan börja med något som gör oss nyfikna.',
    [['Ämnet var lite tråkigt, men det gör inte så mycket.','Vad kan Sara göra med det?'],['Nästa gång kan du prata om något annat än böcker.','Handlar rådet om hur Sara berättar, eller om ämnet?']],
    ['Vad saknade Omar kanske när Sara berättade?','Önskan ska handla om hur presentationen kan bli bättre, inte om att byta ämne.'],
    'Nu handlar det om hur Sara kan fånga publiken. Ämnet får vara kvar.', { figure:LANE, ...ONSKAN }),
  V('Hur kan Ali göra sin stjärna mer användbar?', 'Berätta vad bilderna hjälpte till med',
    [['Skriva ”jättefina” i stället','Får Sara veta mer då?'],['Säga hur många bilder det var','Vet Sara inte redan det? Vad fick Ali ut av dem?']],
    ['Vilken fråga vill Sara ställa till Ali?','Jämför Alis kommentar med Majas. Vad har Maja med?'],
    'När Ali säger vad som blev tydligt med bilderna vet Sara varför de fungerade.', { figure:LANE }),
  V('Sara håller inte med om Liams önskan. Vilket svar är både vänligt och ärligt?', 'Tack. Jag ska fundera på om jag vill göra så.',
    [['Javisst, jag ändrar allt som ni säger åt mig.','Är det ärligt om Sara inte håller med?'],['Nej, det där har du faktiskt helt fel om.','Hur känns det för Liam? Kan man säga det på ett annat sätt?']],
    ['Måste man följa alla råd?','Svaret ska visa att Sara har lyssnat, men att Sara själv bestämmer.'],
    'Den som får respons lyssnar, tackar och väljer sedan själv vad som ska användas.', { figure:LANE, instr:'Välj ett svar.' }),
  V('En kompis vill att du visar fler bilder. En annan vill ha färre. Vad gör du?', 'Frågar hur de tänkte och väljer sedan',
    [['Gör som den som sa sin önskan först','Är det alltid den första som har bäst råd?'],['Struntar i båda, för de tycker olika','Kan båda ha sett något viktigt?']],
    ['Vad kan ligga bakom de två önskningarna?','Du behöver veta mer innan du bestämmer dig.'],
    'Kanske var några bilder oklara och andra väldigt bra. När du vet varför kan du välja själv.'),
  T('Noah fick den här responsen: ”Du pratade tydligt. Din röst hördes bra. Du visade en fin modell.” Vilken del av en bra respons saknas?', 'önskan', ['en önskan','önskning','en önskning','råd','ett råd'],
    ['Räkna stjärnorna. Finns det något att prova nästa gång?','Alla tre meningarna berättar vad som var bra. Vad fattas?'],
    'Det är tre stjärnor men ingen önskan. Utan ett råd vet Noah inte vad som kan bli ännu bättre.', 'Finns det något i responsen som Noah kan prova nästa gång? Vad kallas det?'),
  O('Ordna responsen från minst till mest konkret.', ['Början var bra.','Det gick fint!','Början var bra, för din fråga fick mig att gissa svaret.'], 'BAC',
    ['Vilken respons skulle passa till vilken presentation som helst?','Fråga efter varje mening: Vad var bra? Varför?'],
    'B säger varken vad eller varför. A säger vad. C säger både vad och varför.', 'Vilken mening säger minst om vad som var bra?'),
  V('”Du var inte ett dugg nervös!” Varför är det inte en så bra stjärna?', 'Den gissar hur någon annan känner sig.',
    [['Den är för kort för att räknas som respons.','Kan en kort mening vara konkret? Hur vet man vad någon känner?'],['Den handlar om något som inte är viktigt alls.','Känslor kan vara viktiga. Men kan man se dem utifrån?']],
    ['Kan den som lyssnar veta det säkert?','Jämför med: ”Du pratade lugnt.” Vad är skillnaden?'],
    'Man kan inte se på någon hur det känns inuti. Säg hellre vad du såg eller hörde.')
];

omrade({
  arskurs: 5, amne: 'svenska', omrade: 'tala-lyssna-och-samtala', namn: 'Tala, lyssna och samtala',
  vadKanDu: [
    { del:'svenska-ak5-presentation-stodord', spar:1, uppgift:P1[0] },
    { del:'svenska-ak5-muntlig-respons', spar:1, uppgift:R1[3] },
    { del:'svenska-ak5-presentation-stodord', spar:2, uppgift:P2[7] },
    { del:'svenska-ak5-muntlig-respons', spar:2, uppgift:R2[4] },
    { del:'svenska-ak5-presentation-stodord', spar:2, uppgift:P2[1] },
    { del:'svenska-ak5-muntlig-respons', spar:3, uppgift:R3[0] },
    { del:'svenska-ak5-presentation-stodord', spar:3, uppgift:P3[4] }
  ],
  delar: {
    'svenska-ak5-presentation-stodord': {
      titel: 'Prata med stödord',
      forklaring: [
        'När du håller en [[presentation]] berättar du om något för en [[publik]].',
        'Skriv [[stödord]] på små kort i stället för hela meningar. Då kan du titta upp och prata med egna ord. Ha högst fem ord på varje kort.',
        'En presentation har tre delar: [[inledning]], innehåll och [[avslutning]]. Gör minst ett kort till varje del.',
        'Det är vanligt att vara nervös. Öva högt, andas lugnt och gör små pauser.'
      ],
      exempel: { titel: 'Exempel: från mening till stödord', steg: [
        'Jag vill säga: ”Vår skolgård har en gammal ek som är över hundra år.”',
        'Jag letar efter det viktigaste: vad det är och hur gammalt det är.',
        'Jag skriver på kortet: gammal ek – 100 år.',
        'Jag tittar på kortet, tittar upp och säger: ”Eken ute på gården är äldre än alla som går här. Den är över hundra år!”'
      ] },
      ord: {
        'presentation': 'När du berättar om något för andra.',
        'publik': 'De som lyssnar.',
        'stödord': 'Några få ord som hjälper dig att minnas vad du ska säga.',
        'inledning': 'Början. Där säger du vad du ska prata om.',
        'avslutning': 'Slutet. Där säger du det viktigaste en gång till.'
      },
      antal: 8,
      spar: { 1: P1, 2: P2, 3: P3 },
      skriv: {
        uppgift: 'Förbered en kort presentation om något du kan eller tycker om, till exempel en lek, ett djur eller en plats på skolan.\n\nSkriv inledningen och avslutningen som hela meningar, så att du vet hur du börjar och slutar. Skriv två kort med stödord till innehållet. Det blir 4–7 rader. Öva sedan högt.',
        checklista: ['Inledningen visar vad jag ska prata om.','Mina två kort har stödord och inga hela meningar.','Det är högst fem ord på varje kort.','Avslutningen säger det viktigaste en gång till.'],
        exempel: 'Inledning: Visste ni att man kan …\nKort 1: …',
        modell: {
          1: 'Inledning: Hej! Jag ska berätta om kull, en lek för alla.\nKort 1: många – en jagar\nKort 2: träd – fristad\nAvslutning: Så prova kull nästa rast, för där kan alla vara med.',
          2: 'Inledning: Vad gör man om man vill baka men inte har någon ugn?\nJag ska berätta hur man gör chokladbollar.\nKort 1: havre – smör – kakao – socker\nKort 2: rulla – kokos – kylskåp\nAvslutning: Så kom ihåg: chokladbollar behöver ingen ugn, bara ett kylskåp och lite tålamod.',
          3: 'Inledning: Blunda och tänk på den tystaste platsen på skolan.\nJag tänker på fåtöljen längst in i biblioteket, och i dag får ni veta varför.\nKort 1: regnig rast – hittade fåtöljen\nKort 2: lukt av böcker – fönstret – skator\nAvslutning: Alla behöver en lugn plats ibland. Min är en gammal fåtölj bland böckerna. Var är din?'
        }
      }
    },
    'svenska-ak5-muntlig-respons': {
      titel: 'Två stjärnor och en önskan',
      forklaring: [
        '[[Respons|respons]] är att berätta för någon vad du tyckte om en presentation. Den ska hjälpa talaren.',
        'En vanlig modell är två stjärnor och en önskan. En [[stjärna]] är något som fungerade bra. En [[önskan]] är ett råd till nästa gång.',
        'Var [[konkret]]: säg vad talaren gjorde, inte bara ”bra”. Prata om presentationen och inte om personen.',
        'När du själv får respons lyssnar du och tackar. Fråga om något är oklart. Sedan väljer du vad du vill använda.'
      ],
      exempel: { titel: 'Exempel: respons till Maja', steg: [
        'Maja har berättat om att jonglera och visat hur man gör.',
        'Jag tänker: Vad fungerade bra? Vad kan bli ännu bättre?',
        'Första stjärnan: ”Jag förstod hur man börjar när du visade med en boll.”',
        'Andra stjärnan: ”Du pratade så att det hördes i hela rummet.”',
        'Önskan: ”Nästa gång kan du stanna upp innan du visar tre bollar, så att vi hinner se.”'
      ] },
      ord: {
        'respons': 'När någon berättar vad den tyckte om det du har gjort.',
        'stjärna': 'Något som fungerade bra.',
        'önskan': 'Ett vänligt råd till nästa gång.',
        'konkret': 'Tydligt och bestämt, så att man vet precis vad som menas.'
      },
      antal: 8,
      spar: { 1: R1, 2: R2, 3: R3 },
      skriv: {
        uppgift: 'Läs om Amiras presentation. Skriv två stjärnor och en önskan till Amira. Skriv 4–6 meningar.\n\nSåpbubblor\nAmira började med att blåsa en bubbla, stor som en fotboll. Alla sa ”oj!”. Sedan berättade Amira vad man blandar: vatten, diskmedel och lite socker. Det gick så fort att ingen hann skriva upp det. Till sist gick alla ut på skolgården och blåste egna bubblor.',
        checklista: ['Jag har två stjärnor som säger vad Amira gjorde.','Jag har en önskan som är ett vänligt råd.','Jag skriver om presentationen och inte om personen.','Jag har skrivit 4–6 meningar.'],
        exempel: 'Jag blev nyfiken när du … Nästa gång kan du …',
        modell: {
          1: 'Du började med en stor bubbla. Då blev jag nyfiken. Det var också roligt att vi fick blåsa egna bubblor. Nästa gång kan du säga receptet långsammare.',
          2: 'Jag blev nyfiken direkt när du blåste den stora bubblan. Det var en bra början, för alla sa ”oj” och ville se mer. Jag tyckte också om slutet, när vi fick gå ut och prova själva. Då förstod jag hur försiktigt man måste blåsa. Nästa gång kan du skriva receptet på tavlan, så att vi hinner med.',
          3: 'Din första bubbla fungerade bättre än en lång inledning. Alla sa ”oj”, och sedan ville vi veta hur du gjorde. Slutet var också bra, för då fick alla vara med och prova på samma gång. Jag har en önskan om receptet. Du kan visa en sak i taget och göra en paus efter varje. Då hinner alla skriva upp det och kan göra egna bubblor hemma.'
        }
      }
    }
  }
});
})();
/* === SLUT: tala-lyssna-och-samtala === */

/* === OMRÅDE: texter === */
/* === OMRÅDE: texter === */
/* Svenska åk 5. Alla berättelser och instruktioner är egna. */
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

/* ---------- Del 1: Visa – berätta inte ---------- */
const PAKET = FIG.lastext('Paketet i hallen', [
  'Det ringde på dörren. Hiba hoppade upp ur soffan och sprang ut i hallen.',
  'Pappa bar in ett stort paket. Hiba kunde inte stå still. Tejpen satt hårt, och papperet prasslade.',
  '– Äntligen! ropade Hiba.',
  'I paketet låg en blå skateboard. Hiba kramade den med båda armarna.']);
const HOPP = FIG.lastext('Trampolinen', [
  'Lukten av klor låg tjock i luften. Liam klättrade uppför stegen till trampolinen. Stegen var kall och hal under fötterna.',
  '– Du behöver inte hoppa! ropade Amira från kanten.',
  'Liam svarade inte. Vattnet såg ut att ligga långt, långt ner. Knäna skakade, och hjärtat dunkade ända upp i öronen.',
  'Liam tog två steg fram. Sedan två steg tillbaka. Till slut höll Liam för näsan och klev rakt ut i luften.',
  'Plask!',
  'När Liam kom upp till ytan var det någon som skrattade högt. Det var Liam själv.',
  '– En gång till! ropade Liam och simmade mot stegen.']);
const KVALL = FIG.lastext('Skolan på kvällen', [
  'Sara hade glömt sin tröja i klassrummet. Vaktmästaren låste upp, och Sara och pappa gick in.',
  'På dagen var korridoren full av röster och springande fötter. Nu hördes bara fläkten, som ett långt andetag. Ljuset från en grön skylt låg som en pöl på golvet.',
  'Sara gick tätt bakom pappa och höll i hans jacka.',
  '– Varför viskar du? frågade pappa.',
  '– Jag viskar inte, viskade Sara.',
  'Då skrapade något inne i klassrummet. Sara stannade mitt i ett steg.',
  'Pappa tände lampan. Utanför fönstret stod ett träd, och en gren skrapade mot rutan.',
  'Sara släppte jackan och pustade ut.',
  '– Den där grenen borde någon klippa, sa Sara med sin vanliga röst.',
  'Tio minuter senare satt de i bilen.']);

const G1 = [
  V('Hur känner sig Hiba i berättelsen?', 'Glad',
    [['Arg','Vad ropar Hiba? Vad gör Hiba med skateboarden?'],['Uttråkad','Kan Hiba stå still? Vad säger det om känslan?']],
    ['Vad gör Hiba med kroppen?','Tänk på hur du själv gör när något du har väntat på kommer.'],
    'Hiba springer, ropar ”Äntligen!” och kramar sin skateboard. Det visar att Hiba är glad, fast ordet inte står i texten.', { figure:PAKET }),
  T('Papperet runt paketet ger ifrån sig ett ljud. Vilket ord i texten säger hur det låter?', 'prasslade', ['prasslar','prassla','prassel'],
    ['Var i texten försöker Hiba öppna paketet?','Leta efter ett verb som säger hur papper låter.'],
    'Papperet prasslade. Ordet gör att läsaren nästan kan höra paketet öppnas.',
    'Inte riktigt. Leta i stycket där paketet öppnas. Vilket verb handlar om papperet?', { figure:PAKET }),
  V('Vilken mening visar en känsla, utan att säga vilken känsla det är?', 'Maja stampade i golvet och korsade armarna.',
    [['Maja var riktigt arg på sin storebror i går.','Vilket ord säger känslan rakt ut?'],['Maja kände sig sur när spelet var slut.','Vilket ord säger känslan rakt ut?']],
    ['I vilken mening får du själv lista ut känslan?','Två av meningarna har ett ord för en känsla. Vilken har inget?'],
    'Vi ser vad Maja gör och förstår att Maja är arg. De andra meningarna säger ”arg” och ”sur” rakt ut.'),
  V('”Golvet var iskallt under fötterna.”\n\nVilket sinne använder meningen?', 'Känna',
    [['Höra','Finns det något ljud i meningen? Hur märker man att ett golv är kallt?'],['Smaka','Är det något man äter? Hur märker man att ett golv är kallt?']],
    ['Hur märker man att ett golv är kallt?','Vilken del av kroppen är med i meningen?'],
    'Man känner kyla med huden. Därför får läsaren känna golvet.', { instr:'Välj rätt sinne.' }),
  N('Vilken mening berättar känslan rakt ut?\n\n1. Omar var stolt över sin teckning.\n2. Omar höll upp sin teckning så att alla såg.\n3. Omar sträckte på ryggen och log.', 1,
    [[2,'Där ser vi vad Omar gör. Vilken mening har ett ord för en känsla?'],[3,'Där ser vi hur Omar står. Vilken mening har ett ord för en känsla?']],
    ['Vilken mening har ett ord för en känsla?','Två av meningarna går att filma. Vilken går inte att filma?'],
    'Mening 1 säger ordet ”stolt”. Mening 2 och 3 visar samma känsla genom det Omar gör.'),
  V('Det blåser på bryggan. Vilken mening visar det?', 'Flaggan smällde och mössan flög i vattnet.',
    [['Det var en väldigt blåsig dag på bryggan.','Den säger det rakt ut. Vilken mening låter läsaren se eller höra vinden?'],['Vattnet låg blankt som en spegel.','Hur ser vattnet ut när det blåser?']],
    ['Vad kan man se och höra när det blåser?','En mening säger ”blåsig”. Vilken visar det i stället?'],
    'Vi hör flaggan och ser mössan flyga. Då förstår vi att det blåser.'),
  V('Ali är blyg. Vilken mening visar det?', 'Ali tittade ner i golvet och viskade sitt namn.',
    [['Ali klev fram och sa sitt namn med hög röst.','Brukar den som är blyg prata högt? Hur kan rösten låta?'],['Ali åt upp sin macka och bad om en till.','Handlar det om att vara blyg eller hungrig?']],
    ['Hur låter rösten när man är blyg?','Vart kan man titta när man inte vågar möta någons blick?'],
    'Den låga rösten och blicken i golvet visar att Ali är blyg.'),
  T('Vilket ord säger känslan rakt ut?\n\n”Liam var ledsen och drog täcket över huvudet.”', 'ledsen', ['var ledsen'],
    ['Vad i meningen går inte att filma?','Att dra täcket över huvudet är något Liam gör. Vilket ord är en känsla?'],
    'Ordet är ”ledsen”. Stryker man det kan läsaren ändå gissa, för vi ser vad Liam gör med täcket.',
    'Inte riktigt. Vilket ord svarar på hur Liam känner sig?'),
  N('Elias vill visa en tyst skog. Vilken mening passar inte?\n\n1. Mossan var mjuk under skorna.\n2. Ett löv föll utan ett ljud.\n3. En motorsåg vrålade bakom träden.', 3,
    [[1,'Mjuk mossa dämpar stegen. Vilken mening förstör tystnaden?'],[2,'Där är det så tyst det kan bli. Vilken mening förstör tystnaden?']],
    ['Vad hörs i varje mening?','Hur ska skogen låta enligt Elias?'],
    'En motorsåg låter mycket. Mening 3 passar inte om skogen ska vara tyst.', { instr:'Hitta felet. Skriv numret.' })
];

const G2 = [
  V('Hur känner sig Liam uppe på trampolinen, före hoppet?', 'Rädd',
    [['Stolt','Vad gör knäna och hjärtat? Brukar det hända när man är stolt?'],['Uttråkad','Dunkar hjärtat när man har tråkigt? Vad säger kroppen?']],
    ['Vad händer i Liams kropp?','Liam går fram och sedan tillbaka. Varför?'],
    'Knäna skakar, hjärtat dunkar och Liam backar. Tillsammans visar det att Liam är rädd.', { figure:HOPP }),
  V('Vad visar att Liams känsla ändras?', 'Liam vill hoppa igen.',
    [['Liam håller för näsan.','Händer det före eller efter hoppet? Vad händer sedan?'],['Liam svarar inte Amira.','Är det i början eller i slutet? Vad gör Liam efter hoppet?']],
    ['Jämför Liam före och efter hoppet. Vad är annorlunda?','Lyssna på Liams egen replik.'],
    'Först vågar Liam knappt. Efteråt skrattar Liam och ropar ”En gång till!”. Känslan har bytts från rädsla till glädje.', { figure:HOPP }),
  T('Texten använder flera sinnen. Vad luktar det?', 'klor', ['av klor','lukten av klor','kloret'],
    ['I vilken mening får du känna en lukt?','Det är ett ämne som finns i vattnet i många simhallar.'],
    'Det luktar klor. Lukten gör att läsaren förstår var Liam är, fast ordet simhall aldrig nämns.',
    'Inte riktigt. Leta efter ordet ”lukten”. Vad står det efter det?', { figure:HOPP }),
  V('Omar har skrivit: ”Sara blev besviken.”\n\nVilken mening visar samma känsla?', 'Saras leende försvann, och axlarna sjönk.',
    [['Sara blev verkligen väldigt, väldigt besviken.','Är känslan visad, eller sägs den bara starkare?'],['Sara log stort och räckte upp båda armarna.','Vilken känsla visar det? Är det samma som besviken?']],
    ['Vad händer i ansiktet när man blir besviken?','En mening säger ordet igen. En visar en annan känsla.'],
    'Leendet försvinner och axlarna sjunker. Då ser vi att Sara blir besviken.'),
  N('Vilken mening visar platsen med två olika sinnen?\n\n1. Kaféet var trevligt men ganska litet.\n2. Gula lampor hängde över de runda borden.\n3. Det doftade kanel, och kaffemaskinen väste.', 3,
    [[1,'Där får du veta vad någon tycker. Vilket sinne använder du?'],[2,'Lamporna och borden ser du. Finns det ett sinne till?']],
    ['Vad kan du se, höra, känna, lukta eller smaka i varje mening?','Räkna sinnena i en mening i taget.'],
    'I mening 3 kan man lukta kanel och höra kaffemaskinen. Mening 2 använder bara synen.'),
  V('Majas hamster har varit borta hela dagen. Nu hittar Maja den bakom soffan. Vilken replik visar hur Maja känner sig?', '– Där är du ju, din lilla rackare!',
    [['– Soffan är grön och har fyra ben.','Säger den något om hur Maja känner sig?'],['– Hamstrar är vakna på natten.','Det är fakta. Vad säger man när man hittar någon man har saknat?']],
    ['Vad skulle du säga till ett djur du har saknat?','Två av replikerna är bara fakta.'],
    'Maja pratar kärleksfullt med hamstern. Repliken visar att Maja är glad och lugn igen.'),
  V('Läsaren ska tycka att källaren är otäck. Vilken mening passar bäst?', 'Något droppade i mörkret längst in.',
    [['Lakanen på tvättlinan doftade rent.','Hur känns en plats som doftar rent? Är det otäckt?'],['Cyklarna stod i en rak och färgglad rad.','Känns det otäckt eller ordnat och fint?']],
    ['Vad gör en plats otäck: det man vet eller det man inte vet?','Pröva varje mening. Vilken får dig att vilja vända?'],
    'Vi hör ett ljud men ser inte vad det är. Då blir källaren otäck.'),
  V('Ordna meningarna så att Amira blir lugnare och lugnare.\n\nA. Amira andades långsammare och satte sig.\nB. Amira rusade in och flämtade.\nC. Amira somnade med en bok på magen.', 'B – A – C',
    [['A – B – C','I vilken mening är Amira minst lugn? Den ska stå först.'],['C – A – B','Då blir Amira mindre och mindre lugn. Hur blir det åt andra hållet?']],
    ['Vad gör Amira i varje mening?','Vilken mening visar den lugnaste kroppen? Den ska stå sist.'],
    'Först flämtar Amira, sedan blir andetagen långsammare och till sist somnar Amira.', ORDNA),
  V('Noah har skrivit: ”Elias var nyfiken och kikade genom nyckelhålet.”\n\nVad kan Noah stryka så att läsaren själv får lista ut känslan?', 'var nyfiken och',
    [['och kikade','Då försvinner det Elias gör. Vilket ord säger känslan?'],['genom nyckelhålet','Då försvinner en detalj som visar något. Vilket ord säger känslan?']],
    ['Vilket ord är namnet på en känsla?','Pröva att läsa meningen utan orden. Kan man ändå gissa känslan?'],
    'Kvar blir ”Elias kikade genom nyckelhålet”. Läsaren förstår ändå att Elias är nyfiken.')
];

const G3 = [
  V('Varför får läsaren veta hur korridoren låter på dagen?', 'Det gör kvällens tystnad tydligare.',
    [['Det visar att Sara tycker om skolan.','Säger texten vad Sara tycker om skolan? Vad är annorlunda på kvällen?'],['Det förklarar varför tröjan är borta.','Hänger ljudet ihop med tröjan? Vad är annorlunda på kvällen?']],
    ['Vad jämför författaren?','Läs bara meningen om dagen och meningen efter. Vad händer när de står bredvid varandra?'],
    'Röster och springande fötter ställs mot en ensam fläkt. Skillnaden gör att skolan känns tom och främmande.', { figure:KVALL }),
  V('Vilken detalj visar att Sara har blivit lugn igen?', 'Sara pratar med sin vanliga röst.',
    [['Sara säger: ”Jag viskar inte.”','Hur låter rösten just då? Är Sara lugn?'],['Sara stannar mitt i ett steg.','Vad får Sara att stanna? Är det ett tecken på lugn?']],
    ['När vet Sara vad som skrapade?','Jämför hur Sara låter i början och i slutet.'],
    'Först viskar Sara. När Sara vet att det bara var en gren kommer den vanliga rösten tillbaka.', { figure:KVALL }),
  V('”Tio minuter senare satt de i bilen.”\n\nVarför räcker det att berätta här?', 'Inget viktigt händer på vägen ut.',
    [['Läsaren ska bli rädd en gång till.','Finns det något otäckt i meningen? Vad hoppar den över?'],['Bilen är den viktigaste platsen.','Hur mycket av berättelsen händer i bilen? Vad hoppar meningen över?']],
    ['Vad hoppar meningen över?','Behöver läsaren känna något särskilt just då?'],
    'Det spännande är slut. Då kan författaren berätta kort och hoppa framåt i tiden.', { figure:KVALL }),
  V('I en text står det: ”Hiba grät.” Ali säger: ”Då måste Hiba vara ledsen.”\n\nVad är det bästa svaret?', 'Inte säkert, man kan gråta av glädje också.',
    [['Jo, för tårar betyder alltid samma sak.','Har du sett någon gråta av skratt eller glädje?'],['Nej, för gråt visar aldrig någon känsla.','Gråter man utan att känna något? Vilka känslor kan det vara?']],
    ['När kan människor gråta? Hitta mer än ett tillfälle.','Behöver läsaren veta mer för att vara säker?'],
    'Samma tecken kan visa olika känslor. Därför behöver läsaren fler detaljer, till exempel vad som just har hänt.'),
  V('”Elias hjärta bultade.”\n\nVilken fortsättning visar att Elias längtar efter något?', 'Snart skulle kusinernas tåg rulla in.',
    [['Något morrade bakom häcken.','Vilken känsla får man av ett morrande?'],['Alla trapporna hade tagit på krafterna.','Varför bultar hjärtat då? Är det en känsla?']],
    ['Ett bultande hjärta kan betyda flera saker. Vad beror det på i varje fortsättning?','Vilken fortsättning handlar om något roligt som ska hända?'],
    'Hjärtat kan bulta av rädsla, av trötthet eller av längtan. Tåget med kusinerna visar att det är längtan.'),
  N('Noah vill visa att det är tidig morgon. En mening berättar det rakt ut. Vilken?\n\n1. Daggen låg kvar på cykelsadeln.\n2. Bara bageriets fönster lyste.\n3. Klockan var fem på morgonen.\n4. En ensam tidningsbil rullade förbi.', 3,
    [[1,'Dagg är något man ser och känner. Vilken mening säger tiden?'],[2,'Vi får själva lista ut varför bara bageriet lyser. Vilken mening säger tiden?'],[4,'Vi får själva lista ut när tidningar delas ut. Vilken mening säger tiden?']],
    ['I vilken mening behöver du inte lista ut något?','Tre av meningarna är ledtrådar om hur morgonen ser ut.'],
    'Mening 3 säger tiden rakt ut. De andra låter läsaren förstå att det är tidigt.'),
  V('Omar har skrivit: ”Maja log, blinkade, klappade, hoppade, vinkade, skrattade, snurrade och sjöng.”\n\nVilket råd hjälper Omar mest?', 'Välj de två bästa detaljerna.',
    [['Lägg till ännu fler verb.','Hur känns det att läsa åtta verb i rad? Blir det bättre med tio?'],['Skriv att Maja var glad.','Ska känslan sägas eller visas?']],
    ['Vad är det som gör meningen jobbig att läsa?','Tänk på en film. Hur många saker hinner du titta på samtidigt?'],
    'För många detaljer blir en lista. Två väl valda detaljer visar känslan tydligare.'),
  V('Läs om samma park två gånger.\n\n1. Gungan gnisslade i vinden, och lampan blinkade.\n2. Gungan flög högt, och det luktade nyklippt gräs.\n\nHur känns parken?', 'Kuslig i 1 och glad i 2',
    [['Glad i 1 och kuslig i 2','Vad gör gnissel och en blinkande lampa med känslan?'],['Likadan i 1 och 2','Skulle du vilja vara i båda parkerna? Vad är olika?']],
    ['Vilka ljud, ljus och lukter finns i varje text?','I vilken text verkar någon leka?'],
    'Platsen är densamma, men detaljerna är olika. Författaren styr känslan genom att välja vad läsaren får se, höra och lukta.'),
  V('”Jag är inte trött”, sa Elias. Huvudet nickade till, och ögonen föll ihop.\n\nVad förstår läsaren?', 'Elias är trött men vill inte säga det.',
    [['Elias är pigg, för det säger Elias själv.','Titta på huvudet och ögonen. Stämmer de med det Elias säger?'],['Elias är arg på den som frågade.','Finns det något i texten som visar ilska? Vad gör ögonen?']],
    ['Vad säger Elias, och vad gör kroppen?','Orden och kroppen säger olika saker. Vilket litar du mest på?'],
    'Elias säger en sak, men kroppen visar en annan. Då förstår läsaren mer än det som sägs.')
];

/* ---------- Del 2: Gör så här ---------- */
/* manual(rubrik, behov, steg): en instruktion med numrerade steg */
const manual = (rubrik, behov, steg) => `<div class="lastext"><h3>${esc(rubrik)}</h3><p><strong>Du behöver:</strong> ${esc(behov)}</p>${steg.map((s, i) => `<p>${i + 1}. ${esc(s)}</p>`).join('')}</div>`;
const BANAN = manual('Så gör du bananyoghurt', 'en banan, två deciliter yoghurt, müsli, en skål, en gaffel och en sked', [
  'Skala bananen.', 'Mosa bananen i skålen med gaffeln.', 'Häll yoghurten över bananen.', 'Rör om med skeden.', 'Strö müsli över.']);
const SOLFJADER = manual('Så viker du en solfjäder', 'ett A4-papper och en bit tejp', [
  'Lägg papperet med en kortsida närmast dig.',
  'Vik upp kanten närmast dig, ungefär två centimeter.',
  'Vänd på papperet så att baksidan kommer upp. Den vikta kanten ska fortfarande vara närmast dig.',
  'Vik en kant till, lika bred.',
  'Fortsätt att vända och vika tills hela papperet är en smal remsa.',
  'Nyp ihop remsan i ena änden.',
  'Linda tejpen runt den änden.',
  'Dra isär vecken i den andra änden.']);
const MUGG = manual('Så gör ni en muggtelefon', 'två pappersmuggar med ett litet hål i botten, fem meter snöre och två gem', [
  'Trä in snörets ena ände utifrån genom hålet i botten på den ena muggen.',
  'Knyt fast ett gem i änden som är inne i muggen.',
  'Gör likadant med den andra muggen och snörets andra ände.',
  'Ta varsin mugg.',
  'Gå isär.',
  'Prata i den ena muggen medan din kompis lyssnar i den andra.']);

const I1 = [
  V('Vad får du veta av rubriken?', 'Vad du ska göra',
    [['Hur lång tid det tar','Står det något om tid? Läs rubriken en gång till.'],['Vilka saker du behöver','Var står listan med saker? Vad säger rubriken?']],
    ['Vad blir färdigt när du har följt alla steg?','Rubriken börjar med ”Så gör du”. Vad kommer sedan?'],
    'Rubriken är ”Så gör du bananyoghurt”. Den säger vad man ska göra.', { figure:BANAN }),
  N('I vilket steg använder du gaffeln?', 2,
    [[1,'Där använder du händerna. När behövs gaffeln?'],[3,'Där häller du. När behövs gaffeln?'],[4,'Vilken sak rör du om med? När behövs gaffeln?'],[5,'Där strör du müsli. När behövs gaffeln?']],
    ['Vad kan man göra med en gaffel?','Läs ett steg i taget. Vilken sak nämns i varje steg?'],
    'I steg 2 mosar du bananen med gaffeln.', { figure:BANAN }),
  V('Vilken mening passar som ett steg i en instruktion?', 'Vik papperet på mitten.',
    [['Papperet är blått och ganska tjockt.','Säger den vad du ska göra?'],['Papper är roligt att vika.','Är det en sak att göra eller något någon tycker?']],
    ['Vilken mening kan du göra med händerna?','Titta på första ordet i varje mening. Vilket är ett verb?'],
    'Steget börjar med verbet ”Vik”. Då vet läsaren direkt vad som ska göras.'),
  V('Så planterar du en solros. Du behöver: en kruka, jord och vatten.\n\nVilken sak saknas i listan?', 'Ett solrosfrö',
    [['En karta','Behöver man en karta för att plantera? Vad ska växa?'],['En badboll','Hjälper den solrosen att växa? Vad ska ner i jorden?']],
    ['Vad är det som ska växa?','Tänk dig att du börjar nu. Vad ska du lägga i jorden?'],
    'Utan ett frö blir det ingen solros. Allt som behövs ska stå i listan.'),
  T('Vilket verb börjar steget med?\n\n”Klistra fast ögonen på påsdjuret.”', 'klistra', ['klistra fast'],
    ['Ett verb säger vad man gör. Vad ska man göra här?','Verbet står först i steget.'],
    'Verbet är ”klistra”. Det säger direkt vad man ska göra.',
    'Inte riktigt. Vilket ord säger vad man ska göra med ögonen?'),
  V('Så skickar du ett brev. I vilken ordning ska stegen stå?\n\nA. Lägg brevet i kuvertet.\nB. Skriv brevet.\nC. Klistra igen kuvertet.', 'B – A – C',
    [['A – B – C','Finns brevet när du ska lägga det i kuvertet?'],['C – B – A','Hur får du ner brevet om kuvertet redan är igenklistrat?']],
    ['Vad måste vara klart innan du kan använda kuvertet?','Tänk att du gör det på riktigt. Vad gör handen först?'],
    'Först skriver du brevet. Sedan lägger du det i kuvertet, och till sist klistrar du igen.', ORDNA),
  V('Ni ska leka kurragömma. Vilket steg innehåller bara en sak att göra?', 'Räkna högt till tjugo.',
    [['Räkna till tjugo och börja leta.','Hur många verb finns i steget?'],['Blunda, räkna och ropa.','Hur många verb finns i steget?']],
    ['Räkna verben i varje steg. Hur många är de?','Ett tydligt steg har en sak i taget.'],
    'Där finns bara ett verb: räkna. De andra stegen har två eller tre saker och borde delas upp.'),
  N('Så leker ni stoppdans. En mening är inget steg. Vilken?\n\n1. Starta musiken.\n2. Dansa tills musiken tystnar.\n3. Musik är roligt.\n4. Stå helt stilla.', 3,
    [[1,'Det är något man gör. Vilken mening talar inte om vad man ska göra?'],[2,'Det är något man gör. Vilken mening talar inte om vad man ska göra?'],[4,'Det är något man gör. Vilken mening talar inte om vad man ska göra?']],
    ['Vilka meningar börjar med ett verb?','Pröva att göra varje mening. Vilken går inte att göra?'],
    'Mening 3 är vad någon tycker. Den säger inte vad man ska göra.', { instr:'Hitta felet. Skriv numret.' }),
  V('En kompis ska rita en sol utan att se din bild. Vilket steg är tydligast?', 'Rita en sol i övre högra hörnet.',
    [['Rita en sol någonstans på papperet.','Vet kompisen var solen ska vara?'],['Rita en fin sol på ett bra ställe.','Vilket ställe är det? Vad behöver kompisen veta?']],
    ['Vad behöver kompisen veta för att solen ska hamna rätt?','Leta efter ord som säger en plats på papperet.'],
    '”I övre högra hörnet” säger precis var solen ska vara.')
];

const I2 = [
  V('Omar glömmer att vända på papperet och viker åt samma håll hela tiden. Vad händer?', 'Det blir en platt rulle utan dragspelsveck.',
    [['Tejpen blir för kort för att nå runt änden.','Blir tejpen kortare av att man viker? Vad händer med vecken?'],['Papperet blir för smalt redan från början.','Ändras papperets storlek i början? Vad händer med vecken?']],
    ['Varför ska man vända mellan varje vikning?','Tänk dig att du viker samma kant igen och igen åt samma håll.'],
    'När man vänder viks kanterna åt varsitt håll. Då blir det ett dragspel. Annars rullas papperet bara ihop.', { figure:SOLFJADER }),
  V('I steg 4 står det ”lika bred”. Hur bred ska kanten vara?', 'Ungefär två centimeter',
    [['Lika bred som hela papperet','Lika bred som vad? Vad har du redan vikt?'],['Så bred som du själv vill','”Lika bred” jämför med något. Vad har du redan vikt?']],
    ['Lika bred som vad?','Leta i ett tidigare steg efter ett mått.'],
    'Kanten ska vara lika bred som den första. Den var ungefär två centimeter.', { figure:SOLFJADER }),
  N('Ett steg innehåller två saker och borde delas. Vilket?\n\n1. Ställ krukan på ett fat.\n2. Fyll krukan med jord.\n3. Gör ett hål och lägg ner fröet.\n4. Täck fröet med jord.\n5. Vattna försiktigt.', 3,
    [[1,'Hur många verb har steg 1? Vilket steg har fler?'],[2,'Hur många verb har steg 2? Vilket steg har fler?'],[4,'Hur många verb har steg 4? Vilket steg har fler?'],[5,'Hur många verb har steg 5? Vilket steg har fler?']],
    ['Räkna verben i varje steg. Vad ser du?','Ordet ”och” kan visa att två saker har hamnat i samma steg.'],
    'I steg 3 ska man både göra ett hål och lägga ner fröet. Det är tydligare med två steg.', { instr:'Hitta felet. Skriv numret.' }),
  T('Så gör du ett bokmärke\nDu behöver: kartong, sax, penna och hålslagare.\n\n1. Klipp en remsa av kartongen.\n2. Rita ett mönster på remsan.\n3. Gör ett hål i ena änden.\n4. Trä ett snöre genom hålet.\n\nVilken sak saknas i listan?', 'snöre', ['ett snöre','snöret','ett snöre till hålet'],
    ['Vilken sak används i varje steg?','Bocka av sakerna i listan. Vad är det du inte kan bocka av?'],
    'Snöret behövs, men det står inte i listan. Då kan läsaren behöva avbryta mitt i.',
    'Inte riktigt. Gå igenom stegen. Finns saken i varje steg med i listan?', { instr:'Hitta felet. Skriv ordet som saknas.' }),
  V('Hiba skrev: ”Rita ett träd bredvid huset.” Kompisen ritade trädet på fel sida. Hur ska Hiba ändra steget?', 'Rita ett träd till vänster om huset.',
    [['Rita ett stort träd bredvid huset.','Nu vet kompisen storleken. Vet kompisen vilken sida?'],['Rita ett träd ganska nära huset.','Hur många sidor har huset? Vet kompisen vilken?']],
    ['Vad blev fel på bilden?','Vad kan ordet ”bredvid” betyda?'],
    '”Bredvid” kan vara åt båda hållen. ”Till vänster om” säger vilken sida.'),
  V('En instruktion visar hur man ställer kort mot varandra så att de blir ett torn. Vilken rubrik är tydligast?', 'Så bygger du ett korthus',
    [['Roligt med spelkort','Vet läsaren vad det ska bli? Vad ska man göra?'],['Allt om kortlekar','Handlar instruktionen om allt? Vad ska man göra?']],
    ['Vad ska vara färdigt när man har följt stegen?','En bra rubrik säger vad man ska göra. Vilken har ett verb?'],
    'Rubriken ska säga vad man ska göra. Här ska man bygga ett korthus.'),
  V('Så ordnar du en skattjakt. I vilken ordning ska stegen stå?\n\nA. Ge dina kompisar den första ledtråden.\nB. Göm skatten.\nC. Bestäm vad skatten ska vara.', 'C – B – A',
    [['B – C – A','Kan du gömma något innan du vet vad det är?'],['C – A – B','Vad händer om kompisarna börjar leta innan skatten är gömd?']],
    ['Vad måste vara klart innan kompisarna får börja leta?','Vad behöver du veta innan du kan gömma något?'],
    'Först bestämmer du skatten, sedan gömmer du den. När allt är klart får kompisarna en ledtråd.', ORDNA),
  V('Sara har skrivit: ”Du kan kanske ta och hälla i lite vatten.”\n\nVilket steg är tydligast?', 'Häll i en halv deciliter vatten.',
    [['Häll i vatten tills det blir bra.','Hur vet läsaren när det är bra?'],['En halv deciliter vatten ska vara i.','Måttet finns. Men vilket ord ska ett steg börja med?']],
    ['Vad är otydligt i Saras mening?','Ett bra steg börjar med ett verb och säger hur mycket.'],
    'Steget börjar med verbet ”Häll” och har ett mått. Då behöver läsaren inte gissa.'),
  V('Du vill veta om din instruktion fungerar. Vad är det bästa sättet?', 'Låt någon följa den utan din hjälp.',
    [['Läs den tyst för dig själv en gång till.','Du vet redan hur du menar. Vem kan upptäcka det som saknas?'],['Räkna att den har minst tio steg.','Blir en instruktion tydlig av många steg? Vad behöver prövas?']],
    ['Vem märker om något fattas: du eller någon som inte vet?','Vad händer om du står bredvid och förklarar?'],
    'Den som inte vet hur du tänkte märker var det är otydligt. Då ser du vilket steg som ska ändras.')
];

const I3 = [
  V('Hiba och Elias har följt alla steg men hör ingenting. Snöret hänger ner mot golvet. Hur ska steg 5 ändras?', 'Gå isär tills snöret är spänt.',
    [['Gå isär så tyst ni bara kan.','Blir snöret annorlunda då? Vad är det som hänger?'],['Gå isär till varsitt rum.','Vad händer med snöret när det går runt ett hörn?']],
    ['Vad är det i frågan som verkar vara fel?','Ljudet ska gå genom snöret. Hur behöver snöret vara då?'],
    'Ljudet går genom snöret, men bara om det är spänt. Det måste stå i instruktionen.', { figure:MUGG }),
  V('Varför ska man knyta fast ett gem?', 'Det hindrar snöret från att glida ut.',
    [['Det gör rösten mycket starkare.','Vad skulle hända med snöret om man drog i det utan gem?'],['Det håller ihop de båda muggarna.','Vad är det som går mellan muggarna? Var sitter gemet?']],
    ['Var sitter gemet när steget är klart?','Tänk dig att du drar i snöret. Vad händer om gemet inte finns?'],
    'Gemet är större än hålet. Därför sitter snöret kvar när man drar i det.', { figure:MUGG }),
  V('I steg 3 står det ”Gör likadant”. Vilka steg ska man göra en gång till?', 'Steg 1 och 2',
    [['Bara steg 2','Hur ska snöret komma in i den andra muggen?'],['Steg 2 och 4','Är steg 4 redan gjort när man läser steg 3?']],
    ['Vad har man gjort med den första muggen?','”Likadant” pekar bakåt i texten. Hur långt bakåt?'],
    'Den andra muggen behöver också ett snöre genom hålet och ett gem. Det är steg 1 och 2.', { figure:MUGG }),
  V('Ett steg lyder: ”Flytta springaren till ruta f3.”\n\nVem är instruktionen skriven för?', 'Någon som redan kan lite schack',
    [['Någon som aldrig har sett schack','Vet den personen vad en springare är?'],['Alla som har lärt sig att läsa','Räcker det att kunna läsa orden? Vad måste man veta?']],
    ['Vad måste man veta för att kunna göra steget?','Förklarar steget orden ”springaren” och ”f3”?'],
    'Steget förklarar inte orden. En nybörjare behöver veta att springaren är hästen och hur rutorna heter.'),
  V('Noah ska skriva hur man knyter en knop. Varför är det bra med en bild också?', 'Den visar hur snöret ska ligga.',
    [['Den visar hur lång tid det tar.','Kan man se tid på en bild av en knop? Vad kan man se?'],['Den gör att man slipper snöre.','Kan man knyta utan snöre? Vad hjälper bilden till med?']],
    ['Försök förklara en knop med bara ord. Vad blir knepigt?','Vad kan en bild visa snabbare än ord?'],
    'Med ord blir det långt: över, under, runt. En bild visar direkt hur snöret ska ligga.'),
  N('Så leker ni viskleken. Ett steg kommer för tidigt. Vilket?\n\n1. Sitt i en ring.\n2. Viska meningen till den som sitter bredvid.\n3. Hitta på en mening.\n4. Låt meningen gå runt hela ringen.\n5. Säg högt vad den sista hörde.', 2,
    [[1,'Kan ni viska runt utan att sitta i en ring? Vilket steg går inte att göra än?'],[3,'Vad behövs meningen till? Vilket steg går inte att göra utan den?'],[4,'Kan den gå runt innan någon har börjat viska? Leta tidigare i listan.'],[5,'Ska det hända sist? Leta tidigare i listan.']],
    ['Gör ett steg i taget i tanken. Var blir det stopp?','Vad måste finnas innan någon kan viska?'],
    'I steg 2 ska man viska en mening, men den hittas på först i steg 3. Steg 2 och 3 ska byta plats.', { instr:'Hitta felet. Skriv numret.' }),
  V('Så spelar ni spelet:\n\n1. Kasta tärningen.\n2. Gå så många steg som tärningen visar.\n3. Låt nästa spelare kasta.\n\nVad får spelarna inte veta?', 'Hur man vinner',
    [['Vem som kastar sedan','Vad säger steg 3?'],['Hur långt man går','Vad säger steg 2?']],
    ['Spela i tanken. När är spelet slut?','Två av svaren finns i stegen. Vilket finns inte?'],
    'Inget steg säger när spelet är slut eller vem som vinner. Det behöver finnas i spelregler.'),
  V('Maja och Ali har skrivit samma steg.\n\nMaja: Ställ krukan ljust.\nAli: Ställ krukan i ett fönster där solen skiner på morgonen.\n\nVarför är Alis steg tydligare?', 'Det säger precis var krukan ska stå.',
    [['Det är det enda som börjar med ett verb.','Vilket ord börjar Majas steg med?'],['Det innehåller flera saker att göra.','Hur många saker ska man göra i Alis steg?']],
    ['Vad måste läsaren gissa i Majas steg?','Båda stegen har samma första ord. Vad är då skillnaden?'],
    'Båda börjar med ”Ställ”. Men ”ljust” kan betyda många platser. Ali säger vilken plats det är.'),
  T('Ett ord i steget säger inte hur länge man ska vänta. Läsaren måste gissa. Vilket ord är det?\n\n”Häll två deciliter vatten i skålen och vänta lagom.”', 'lagom', ['vänta lagom','lagom länge'],
    ['Vad i steget går att mäta, och vad går inte att mäta?','Två personer kan göra helt olika. Vilket ord beror det på?'],
    '”Lagom” kan vara en minut eller en timme. Skriv en tid i stället, till exempel ”vänta i fem minuter”.',
    'Inte riktigt. Vad står det om tiden? Vilket ord är oklart där?', { instr:'Hitta ordet. Skriv det.' })
];

omrade({ arskurs:'5', amne:'svenska', omrade:'texter', namn:'Texter',
  vadKanDu:[
    { del:'svenska-ak5-gestalta', spar:1, uppgift:G1[2] },
    { del:'svenska-ak5-instruerande-text', spar:1, uppgift:I1[2] },
    { del:'svenska-ak5-gestalta', spar:1, uppgift:G1[3] },
    { del:'svenska-ak5-instruerande-text', spar:2, uppgift:I2[2] },
    { del:'svenska-ak5-gestalta', spar:2, uppgift:G2[3] },
    { del:'svenska-ak5-instruerande-text', spar:3, uppgift:I3[5] },
    { del:'svenska-ak5-gestalta', spar:3, uppgift:G3[7] }
  ],
  delar:{
'svenska-ak5-gestalta': {
  titel:'Visa – berätta inte',
  forklaring:[
    'Att [[gestalta]] betyder att visa i stället för att berätta rakt ut. Läsaren får själv lista ut hur någon känner sig.',
    'Visa vad personen gör och säger och vad som händer i kroppen. Använd dina [[sinnen]]: vad kan man se, höra, känna, lukta och smaka?',
    'En plats går också att visa. Visa det som är viktigt. När inget särskilt händer räcker det att berätta kort.'
  ],
  exempel:{ titel:'Exempel: Från berätta till visa', steg:[
    'Berätta: ”Noah var hungrig.”',
    'Fråga dig: Vad skulle en kamera se? Vad skulle man höra?',
    'Stryk ordet ”hungrig”. Skriv vad Noah gör i stället.',
    'Visa: ”Det kurrade i Noahs mage. Noah öppnade kylskåpet för tredje gången.”'] },
  ord:{
    'gestalta':'Att visa en känsla eller en plats i stället för att säga den rakt ut.',
    'sinnen':'Det vi upptäcker världen med: att se, höra, känna, lukta och smaka.'
  },
  antal:8,
  spar:{ 1:G1, 2:G2, 3:G3 },
  skriv:{
    uppgift:'Välj en känsla: stolt, besviken eller nyfiken. Skriv 4–7 meningar om en person som känner så. Visa känslan, men skriv inte vad den heter.',
    checklista:['Visar du vad personen gör eller säger?','Finns det minst två sinnen, till exempel något man ser och något man hör?','Förstår läsaren var personen är?','Är texten fri från känslans namn?'],
    exempel:'Omar stod i slöjdsalen. Det luktade nysågat trä.',
    modell:{
      1:'Omar stod i slöjdsalen. Det luktade nysågat trä. Omar höll upp sin färdiga låda och sträckte på ryggen.\n– Den har jag gjort själv, sa Omar.',
      2:'Regnet trummade mot köksfönstret. Amira stod med badväskan i handen och tittade på de svarta molnen.\n– Vi kan bada en annan dag, sa mamma.\nAmira svarade inte. Väskan gled ner på golvet med en duns.',
      3:'Dörren till farfars verkstad stod lite öppen. Där inne surrade något, och det doftade olja. Elias ställde sig på tå och försökte se genom springan. Då tystnade surret. Elias höll andan och sköt upp dörren en bit till.\n– Kom in du, skrattade farfar.\nElias var framme vid arbetsbänken innan farfar hann lägga ner sin skruvmejsel.'
    }
  }
},
'svenska-ak5-instruerande-text': {
  titel:'Gör så här',
  forklaring:[
    'En [[instruktion]] talar om hur man gör något. Rubriken säger vad man ska göra. Sedan kommer en lista med [[material]] och numrerade [[steg]].',
    'Varje steg börjar med ett [[verb]], till exempel ”Vik” eller ”Häll”. Skriv bara en sak i varje steg.',
    'Den som läser kan inte fråga dig. Skriv därför var, hur mycket och hur länge. Låt sedan någon testa. Då märker du vad som är otydligt.'
  ],
  exempel:{ titel:'Exempel: Från otydligt till tydligt', steg:[
    'Otydligt: ”Sedan kan man ta lite tejp och sätta dit svansen.”',
    'Sätt verbet först: ”Tejpa fast svansen.”',
    'Fråga dig: Vad måste läsaren gissa? Här är det var svansen ska sitta.',
    'Tydligt: ”Tejpa fast svansen mitt på påsens baksida.”'] },
  ord:{
    'instruktion':'En text som säger hur man gör något.',
    'material':'Det man behöver för att kunna göra det.',
    'steg':'En sak i taget, i rätt ordning.',
    'verb':'Ord för det man gör, till exempel vika, hälla och rita.'
  },
  antal:8,
  spar:{ 1:I1, 2:I2, 3:I3 },
  skriv:{
    uppgift:'Skriv en instruktion med 4–7 steg. Välj något du kan: vika ett pappersflygplan, plantera ett frö eller göra ett mellanmål utan värme eller vass kniv.',
    checklista:['Säger rubriken vad man ska göra?','Finns det en lista med allt som behövs?','Börjar varje steg med ett verb?','Gör man bara en sak i varje steg?'],
    exempel:'Rubrik: Så planterar du en solros. Första steget: Gör ett litet hål i jorden.',
    modell:{
      1:'Så planterar du en solros\nDu behöver: ett solrosfrö, en kruka med jord och vatten\n\n1. Gör ett litet hål i jorden.\n2. Lägg fröet i hålet.\n3. Täck fröet med jord.\n4. Vattna försiktigt.',
      2:'Så viker du ett pappersflygplan\nDu behöver: ett A4-papper\n\n1. Vik papperet på mitten så att långsidorna möts.\n2. Vik upp det igen.\n3. Vik in de två hörnen på ena kortsidan till mittlinjen.\n4. Vik in de två sneda kanterna till mittlinjen.\n5. Vik ihop planet längs mittlinjen.\n6. Vik ner den sneda kanten på varje sida till planets raka underkant.\n7. Fäll ut vingarna rakt åt sidorna.',
      3:'Så gör du en smörgåsrulle till utflykten\nDu behöver: ett mjukt tunnbröd, färskost, två salladsblad, en smörkniv och smörpapper\n\n1. Lägg brödet på ett rent bord.\n2. Bred färskost över hela brödet, ända ut i kanterna.\n3. Lägg salladsbladen mitt på brödet.\n4. Rulla ihop brödet från ena kanten till den andra.\n5. Tryck till skarven, så att osten klistrar ihop rullen.\n6. Slå in rullen i smörpapper.\n7. Ställ rullen i kylen tills det är dags att gå.'
    }
  }
}
  }
});
})();
/* === SLUT: texter === */

/* === OMRÅDE: sprakbruk === */
/* === OMRÅDE: sprakbruk === */
/* Svenska åk 5. Alla texter och samtal är egna. Orden i delen om sammansatta ord är kontrollerade i SAOL
   (svenska.se) i december 2026, liksom att "dom" och "syrra" finns där som vardagliga ord. */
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

/* ---------- Del 1: Prata eller skriva? ---------- */
const LOPPIS = FIG.lastext('Omar berättar för en kompis', [
  '”Alltså, du vet loppisen i lördags? Jag och min syrra var där, och hon skulle ha en lampa.',
  'Och så ser vi den här lampan, den var liksom, den såg ut som en flamingo! Och hon bara: den ska jag ha! Men eh, den kostade typ hundra, och vi hade sextio.',
  'Så då gick hon fram till han som sålde. Och hon frågade om vi kunde få den billigare utan sladd. Och han skrattade och sa okej!',
  'Och sen, hemma, då låg sladden i påsen ändå! Så nu står den där i fönstret och lyser, sådär rosa.”']);
const KIWI = FIG.lastext('Papegojan är hemma', [
  'Ali ringer en kompis: ”Du kommer inte tro det här. Den är tillbaka! Den satt där på staketet, typ som ingenting. Jag bara stod där. Och mamma skrek så att hela gatan hörde.”',
  'Ali sätter upp en lapp i trappan: ”Papegojan Kiwi är hemma igen! I tisdags satt Kiwi på staketet utanför huset. Då hade Kiwi varit borta i fem dagar. Nu sitter Kiwi i sin bur och pratar mer än någonsin. Tack till alla som har letat. Hälsningar Ali på våning två.”']);

const P1 = [
  V('Vilken mening låter mest som när någon pratar?', '”Eh, vi hittade den typ, asså, där borta.”',
    [['”Vi hittade katten bakom garaget.”','Finns det några småord som ”eh” eller ”typ” i meningen?'],['”Katten låg bakom garaget hela natten.”','Finns det några småord som ”eh” eller ”typ” i meningen?']],
    ['Läs meningarna högt. Vilken låter som om någon tänker medan den pratar?','Leta efter småord som man säger medan man letar efter nästa ord.'],
    '”Eh”, ”typ” och ”asså” är vanliga när vi pratar. De ger oss tid att tänka.'),
  V('Noah har sett en val på museet och säger: ”Den var så här stor!”\n\nNoah visar med armarna. Varför fungerar det?', 'Den som lyssnar ser armarna.',
    [['Den som lyssnar var också där.','Vet vi det? Vad gör Noah samtidigt som Noah pratar?'],['Den som lyssnar kan läsa det igen.','Finns orden på papper? Vad gör Noah samtidigt?']],
    ['Vad gör Noah med kroppen?','Skulle du förstå ”så här stor” om du blundade?'],
    'När vi pratar kan vi visa med kroppen. En läsare ser inte armarna och behöver få det med ord.'),
  V('Noah ska skriva om valen i skoltidningen. Vilken mening är tydligast för läsaren?', 'Valen var lika lång som en buss.',
    [['Valen var så här stor.','Kan läsaren se hur stor ”så här” är?'],['Valen var typ, du vet, jättestor.','Vet läsaren hur stor ”jättestor” är?']],
    ['Vad kan läsaren se framför sig?','Läsaren kan inte se dina händer. Vad kan du jämföra med?'],
    'Alla vet ungefär hur lång en buss är. Då kan läsaren se valen framför sig.'),
  T('Ali säger: ”Jag väntar på dej.”\n\nHur skrivs ordet ”dej” oftast i en text?', 'dig', [],
    ['Du säger ”dej”. Vilka bokstäver brukar du se i böcker?','Ordet slutar på samma sätt som ”mig” och ”sig”.'],
    'Många säger ”dej” men skriver ”dig”. Så är det med flera vanliga ord.',
    'Inte riktigt. Tänk på hur ”mig” skrivs. Hur skrivs det här ordet?'),
  T('Sara säger: ”Har du tappat nåt?”\n\nHur skrivs ordet ”nåt” när man skriver ut hela ordet?', 'något', [],
    ['Vilket längre ord är ”nåt” en kort form av?','Säg ordet långsamt och tydligt. Vilket ljud kommer fram i mitten?'],
    'I tal blir ”något” ofta ”nåt”. I en text skriver man oftast hela ordet.',
    'Inte riktigt. Säg meningen långsamt. Vilka bokstäver har försvunnit i mitten?'),
  V('På köksbordet ligger en lapp: ”Hej farmor! Jag är på biblioteket med Amira. Kommer hem klockan fem. /Elias”\n\nVem är mottagare?', 'Farmor',
    [['Elias','Vem har skrivit lappen? Vem ska läsa den?'],['Amira','Var är Amira? Vem ska läsa lappen?']],
    ['Mottagaren är den som ska läsa. Vem är det?','Vem säger Elias hej till?'],
    'Elias har skrivit lappen, och farmor ska läsa den. Farmor är mottagaren.'),
  N('En av meningarna låter mer som tal än de andra. Vilken?\n\n1. Vi cyklade till ett gammalt slott.\n2. På gården fanns en brunn.\n3. Den var liksom, eh, jättedjup.', 3,
    [[1,'Meningen är hel och har inga småord. Vilken låter som om någon pratar?'],[2,'Meningen är hel och har inga småord. Vilken låter som om någon pratar?']],
    ['Läs meningarna högt. I vilken hör du någon tveka?','Leta efter småord som man säger medan man tänker.'],
    '”Liksom” och ”eh” hör till när vi pratar. I texten räcker det att skriva: Den var mycket djup.'),
  V('Vad kan den som lyssnar på en kompis göra, men inte den som läser en bok?', 'Fråga direkt om något är oklart',
    [['Ta en paus och fortsätta sedan','Kan man ta en paus när man läser?'],['Tänka på hur det ska sluta','Kan man göra det när man läser också?']],
    ['Vem finns i närheten när du lyssnar på en kompis?','Vad gör du om du inte förstår vad en kompis säger?'],
    'Författaren är inte där när du läser. Därför måste texten vara tydlig från början.'),
  V('Många säger ”dom” när de pratar. Är det fel?', 'Nej, så låter det ofta i tal.',
    [['Ja, man måste alltid säga ”de”.','Hur brukar människor runt dig säga? Är tal och skrift alltid lika?'],['Ja, men det är okej på rasten.','Slutar vuxna att säga ”dom” på jobbet? Beror det på platsen?']],
    ['Hur låter det när folk omkring dig pratar?','Är det alltid samma sak att säga och att skriva ett ord?'],
    'Talspråk är inte fel. Många säger ”dom”, men i en text skriver man oftast ”de” eller ”dem”.')
];

const P2 = [
  V('Omar vill skriva om loppisen i klassens tidning. Vilken början passar bäst?', 'I lördags var jag och min syster på loppis.',
    [['Du vet loppisen i lördags, där var vi, jag och syrran.','Vet alla läsare vilken loppis det är? Vem är ”du”?'],['Alltså, vi var på loppis, jag och min syrra liksom.','Vilka ord hör mest till när man pratar?']],
    ['Vad behöver en läsare veta som kompisen redan vet?','Leta efter småord som passar bättre i tal.'],
    'Början säger när, vem och var i en hel mening. Den fungerar även för den som inte känner Omar.', { figure:LOPPIS }),
  V('Omar säger: ”den var liksom, den såg ut som en flamingo”. Vad är vanligt i tal här?', 'Att börja om mitt i meningen',
    [['Att läsa högt från ett papper','Låter det som något Omar har skrivit i förväg?'],['Att glömma vad man såg','Vet Omar vad lampan liknade?']],
    ['Vad händer efter ordet ”liksom”?','Räkna hur många gånger Omar säger ”den”.'],
    'När vi pratar tänker vi samtidigt. Därför börjar vi ofta om. När vi skriver hinner vi ändra innan någon läser.', { figure:LOPPIS }),
  T('Omar säger ”syrra”. Vilket ord betyder samma sak och är vanligare i en tidning?', 'syster', ['systern','en syster','min syster'],
    ['Vem i familjen är en ”syrra”?','Ordet börjar på samma två bokstäver.'],
    '”Syrra” är ett vardagligt ord för syster. Det passar bra i ett samtal. I en tidning är ”syster” vanligare.',
    'Inte riktigt. Vem handlade på loppisen tillsammans med Omar?', { figure:LOPPIS }),
  V('På skolans dörr sitter en lapp: ”Vi ses där vi brukar klockan tre!”\n\nVem förstår lappen?', 'De som vet var man brukar ses',
    [['Alla som går förbi dörren','Skulle en ny elev veta vart man ska gå?'],['Ingen alls, för tiden saknas','Vad står det sist på lappen? Vad är det som är oklart?']],
    ['Vilka ord på lappen kan man undra över?','Tänk dig att du är helt ny på skolan. Vad vet du inte?'],
    '”Där vi brukar” säger bara något till dem som redan vet. Andra läsare behöver få veta platsen.'),
  N('Vilken mening har skriftspråk hela vägen?\n\n1. Dom sprang in å stängde dörren.\n2. De sprang in och stängde dörren.\n3. De sprang in, typ, och stängde dörren.', 2,
    [[1,'Hur brukar ”dom” och ”å” skrivas i en text?'],[3,'Vilket småord hör mest till tal?']],
    ['Läs ett ord i taget. Skulle det stå så i en bok?','En mening har ett småord från tal. En annan är skriven så som den låter.'],
    'I mening 2 är alla ord skrivna så som de brukar stå i en text. Där finns inga småord från tal.'),
  V('Liam har lånat ut sin cykelpump till en granne som Liam knappt känner. Vilket meddelande passar bäst?', 'Hej! Kan jag få tillbaka cykelpumpen i kväll? /Liam i 12:an',
    [['pumpen!! behöver den nu, släng in den hos mej ok?','Vet grannen vem som skriver? Hur låter meddelandet för någon man knappt känner?'],['Hej, det är jag. Du vet vad jag vill ha tillbaka va?','Vet grannen vem ”jag” är och vilken sak det gäller?']],
    ['Vad behöver grannen få veta?','Hur skriver man till någon man inte känner så väl?'],
    'Meddelandet säger vem som skriver, vad det gäller och när. Tonen är vänlig. Det passar för en granne.'),
  T('Elias skriver så som det låter: ”Ska vi gå å bada?”\n\nVilket ord ska stå i stället för ”å” i en text?', 'och', [],
    ['Vilket litet ord binder ihop ”gå” och ”bada”?','Samma ord finns i ”du och jag”.'],
    'I tal låter ”och” ofta som ”å”. I en text skriver man ”och”.',
    'Inte riktigt. Vilket ord brukar stå mellan två saker, som i ”salt … peppar”?'),
  V('Maja skriver ”haha” och skickar glada ansikten i en chatt. Vad gör de för nytta?', 'De visar det som annars hörs i rösten.',
    [['De gör att meddelandet blir kortare.','Blir ett meddelande kortare av att man lägger till något?'],['De visar vem som är mottagare.','Säger ett glatt ansikte vem som ska läsa? Vad säger det?']],
    ['Vad märker du på en kompis röst som inte syns i text?','Tänk dig ”kom hit nu” utan något ansikte. Hur kan det låta?'],
    'I skrift hörs ingen röst. Med ”haha” och ansikten kan man visa att man skojar eller är glad.'),
  V('Hiba har berättat något och spelat in det. Nu ska det bli en text. Vad kan Hiba stryka?', 'Ord som ”eh” och ”liksom”',
    [['Namnen på personer och platser','Vad händer om läsaren inte vet vem eller var?'],['Det som hände allra sist','Hur blir berättelsen utan slut?']],
    ['Vad behöver läsaren för att förstå?','Vilka ord säger man mest medan man tänker?'],
    'Småorden hjälper den som pratar att tänka. En läsare klarar sig utan dem, men behöver veta vem, var och vad.')
];

const P3 = [
  V('Varför säger Ali bara ”den” till sin kompis?', 'Kompisen vet redan vad det gäller.',
    [['Ali minns inte vad papegojan heter.','Vad står det på lappen? Vet Ali namnet?'],['Kompisen kan se Kiwi i telefonen.','Står det att de ser varandra? Vad vet kompisen sedan tidigare?']],
    ['Skulle en okänd person förstå vad ”den” är?','Vad har Ali och kompisen troligen pratat om tidigare?'],
    'Kompisen vet att Kiwi har varit borta. Den som läser lappen kanske inte vet det. Därför står det ”Papegojan Kiwi” där.', { figure:KIWI }),
  V('Vad får man veta på lappen men inte i samtalet?', 'Vilken dag Kiwi kom hem',
    [['Var Kiwi satt någonstans','Läs vad Ali säger i telefonen. Nämns platsen?'],['Att Kiwi är tillbaka','Läs början av samtalet. Vad berättar Ali?']],
    ['Pröva varje svar: står det på båda ställena?','Leta efter tider, platser och namn på lappen. Vilka saknas i samtalet?'],
    'På lappen står det ”I tisdags”. I telefonen kan kompisen fråga, men lappen måste svara själv.', { figure:KIWI }),
  V('Omar säger: ”Allt som är skrivet låter som skriftspråk.” Vilket exempel visar att det inte stämmer?', 'Repliken ”Äh, kom nu då!” i en bok',
    [['En lång text om vulkaner i en lärobok','Låter en lärobok som när någon pratar?'],['En skylt där det står ”Ingång”','Låter det som ett samtal? Vilket exempel gör det?']],
    ['Vilket exempel låter som om någon pratar?','Finns det skrivna texter där personer pratar med varandra?'],
    'Författare skriver ofta repliker så som människor pratar. Skriven text kan alltså låta som tal.'),
  V('Varför låter en nyhetsuppläsare ofta annorlunda än en kompis som berättar?', 'Nyheterna är skrivna i förväg.',
    [['Kompisen vet alltid mindre om saken.','Beror sättet att prata på hur mycket man vet?'],['Nyheter får bara handla om allvarliga saker.','Finns det roliga nyheter också? Vad tittar uppläsaren på?']],
    ['Vad tittar uppläsaren på under sändningen?','Väljer uppläsaren orden i stunden, eller är de redan valda?'],
    'Uppläsaren läser oftast en färdig text högt. Kompisen väljer orden medan de kommer.'),
  N('Meningarna ska stå i en uppslagsbok. En av dem passar inte. Vilken?\n\n1. Giraffen är det högsta djuret på land.\n2. Den äter mest blad från träd.\n3. Och halsen, alltså, den är ju helt galet lång.\n4. En vuxen giraff kan bli över fem meter hög.', 3,
    [[1,'Meningen är tydlig och har inga småord från tal. Vilken har det?'],[2,'Meningen är tydlig och har inga småord från tal. Vilken har det?'],[4,'Meningen är tydlig och har ett mått. Vilken låter som någon som pratar?']],
    ['Läs meningarna högt. Vilken låter som om någon berättar för en kompis?','Leta efter små ord som inte ger någon ny kunskap.'],
    '”Alltså”, ”ju” och ”helt galet” låter som tal. Till en kompis passar det bra, men en uppslagsbok har en annan stil.', { instr:'Hitta felet. Skriv numret.' }),
  V('Maja ska berätta om sin hobby för klassen. På lappen står det: ”Nedan beskrivs min hobby.”\n\nVad passar bättre att säga?', 'Nu ska jag berätta om min hobby.',
    [['Här nedan följer en text om min hobby.','Vad betyder ”nedan” för den som lyssnar?'],['Min hobby beskrivs i nästa stycke.','Kan klassen se ett stycke? De lyssnar ju.']],
    ['Kan den som lyssnar se vad som står nedan?','Läs meningarna högt. Vilken skulle du säga till en grupp?'],
    '”Nedan” och ”stycke” handlar om ett papper. Klassen lyssnar, så det passar bättre att säga ”nu ska jag berätta”.'),
  V('Ali pekar och säger: ”Den ligger där borta, under den där.” Hiba förstår direkt.\n\nVad saknas om samma ord står på en lapp?', 'Vilken sak och vilken plats det är',
    [['Hur hög röst Ali har just då','Behöver man veta det för att hitta saken?'],['Om det är Hiba som ska läsa lappen','Skulle Hiba förstå lappen om ingen pekar?']],
    ['Vad gör Ali med handen, och vad säger den?','Pröva att byta ut ”den” och ”där borta” mot andra ord. Vilka behövs?'],
    'Fingret visar det som orden inte säger. På lappen kan det till exempel stå: Nyckeln ligger i hallen, under mattan.'),
  T('Omar säger: ”Dom hittade nyckeln under mattan.”\n\nVilket ord passar i en text: de eller dem?', 'de', [],
    ['Byt ut ordet mot ”vi” eller ”oss”. Vilket går att säga?','Passar ”vi” ska det vara de. Passar ”oss” ska det vara dem.'],
    'Man kan säga ”Vi hittade nyckeln” men inte ”Oss hittade nyckeln”. Därför skriver man ”De hittade nyckeln”.',
    'Inte riktigt. Pröva att byta ut ordet mot ”vi” och sedan mot ”oss”. Vilket låter rätt?', { instr:'Skriv de eller dem.' }),
  V('Liam har glömt sin jacka i idrottshallen. Kompisen vet direkt vilken jacka det är. Vad måste Liam skriva till vaktmästaren, men inte till kompisen?', 'Hur jackan ser ut',
    [['Att jackan är borta','Behöver kompisen också få veta det?'],['Att Liam vill ha hjälp','Kan det vara bra att skriva till båda?']],
    ['Vad vet kompisen redan?','Tänk dig hyllan med borttappade kläder. Vad behöver vaktmästaren veta?'],
    'Vaktmästaren har inte sett Liams jacka. Mottagaren avgör hur mycket man behöver förklara.')
];

/* ---------- Del 2: Ordbygget ---------- */
const O1 = [
  T('Ordet är ”tandkräm”. Vilket ord är efterleden?', 'kräm', ['krämen'],
    ['Efterleden är den sista delen. Vilka två ord hör du?','Vad är det för en sorts sak man klämmer ur tuben?'],
    'Tand + kräm. Efterleden är ”kräm”, för tandkräm är en sorts kräm.',
    'Inte riktigt. Dela ordet i två hela ord. Vilket kommer sist?', { instr:'Skriv efterleden.' }),
  V('Vad är en hundkoja?', 'En sorts koja',
    [['En sorts hund','Vilken del står sist i ordet? Vad är det för en sak?'],['En sorts valp','Är det ett djur eller något som ett djur bor i?']],
    ['Börja bakifrån. Vilket är det sista ordet?','Efterleden säger vad det är. Förleden säger vilken sort.'],
    'Efterleden är ”koja”. En hundkoja är en koja för en hund.'),
  V('Var ska strecket stå mellan förled och efterled?', 'paraply | ställ',
    [['para | plyställ','Är ”plyställ” ett ord? Vad ställer man i ett sådant?'],['paraplys | täll','Är ”täll” ett ord? Pröva att flytta strecket.']],
    ['Vilka två hela ord hör du?','Pröva varje delning: är båda delarna riktiga ord?'],
    'Paraply + ställ. Ett paraplyställ är ett ställ för paraplyer.', { instr:'Välj rätt delning.' }),
  V('Vad heter en kanna för vatten?', 'vattenkanna',
    [['kannvatten','Vad är det: en kanna eller vatten? Den delen ska stå sist.'],['vatten kanna','Ska ett sammansatt ord skrivas ihop eller isär?']],
    ['Är saken vatten eller en kanna?','Efterleden säger vad det är. Hur skrivs ett sammansatt ord?'],
    'Det är en kanna, så ”kanna” ska stå sist. Sammansatta ord skrivs ihop.', { instr:'Välj rätt ord.' }),
  N('Vilket ord är inte sammansatt?\n\n1. brevlåda\n2. kudde\n3. ostmacka', 2,
    [[1,'Där finns brev och låda. Vilket ord går inte att dela i två ord?'],[3,'Där finns ost och macka. Vilket ord går inte att dela i två ord?']],
    ['Försök dela varje ord i två hela ord. Vilket går inte?','I två av orden hittar du något som du kan äta eller posta.'],
    'Brev + låda och ost + macka är sammansatta. ”Kudde” går inte att dela i två ord.'),
  T('Samma ord saknas på alla tre ställena. Vilket?\n\ntak___\nfick___\nskrivbords___', 'lampa', ['lampan','lampor'],
    ['Vad kan sitta i taket och stå på ett skrivbord?','Saken på rad två kan du ha med dig när det är mörkt ute.'],
    'Taklampa, ficklampa och skrivbordslampa. Efterleden är densamma, för alla är en sorts lampa.',
    'Inte riktigt. Pröva ditt ord på alla tre raderna. Finns alla orden?'),
  V('Vad är en barnvagn?', 'En vagn som barn åker i',
    [['Ett barn som sitter i en vagn','Är det barnet eller vagnen? Vilket ord står sist?'],['Ett barn som drar en vagn','Är det barnet eller vagnen? Vilket ord står sist?']],
    ['Vilken del är efterled?','Efterleden säger vad det är. Vad säger förleden?'],
    'Efterleden är ”vagn”. Förleden ”barn” säger vilken sorts vagn det är.'),
  N('Ett sammansatt ord har blivit delat. I vilken mening?\n\n1. Solen sken hela eftermiddagen.\n2. Vi satt på en parkbänk och pratade.\n3. Till lunch åt vi fisk pinnar.', 3,
    [[1,'”Eftermiddagen” är skrivet ihop. Vilken mening har ett ord i två bitar?'],[2,'”Parkbänk” är skrivet ihop. Vilken mening har ett ord i två bitar?']],
    ['Vilka ord hör ihop och betyder en enda sak?','Läs meningarna högt. Var gör du ingen paus, fast det finns ett mellanrum?'],
    'Det ska stå ”fiskpinnar”. Det är en enda sak, så ordet skrivs ihop.', { instr:'Hitta felet. Skriv numret.' }),
  V('I vilket par har orden samma förled?', 'solros och solsken',
    [['fotboll och handboll','Vilken del är lika: den första eller den sista?'],['sommarlov och jullov','Vilken del är lika: den första eller den sista?']],
    ['Förleden är första delen. Jämför början av orden.','I två av paren är det slutet som är lika.'],
    '”Sol” är förled i båda orden. I de andra paren är efterleden lika: ”boll” och ”lov”.', { instr:'Välj rätt par.' })
];

const O2 = [
  V('Vad är skillnaden mellan ett kortspel och ett spelkort?', 'Kortspelet är ett spel, spelkortet är ett kort.',
    [['Kortspelet är ett kort, spelkortet är ett spel.','Titta på efterleden i varje ord. Vad säger den?'],['Det finns ingen skillnad, för orden är desamma.','Delarna är samma. Men vilken del står sist i varje ord?']],
    ['Vilken är efterleden i varje ord?','Efterleden säger vad det är. Använd den på båda orden.'],
    'I kortspel är ”spel” efterled. I spelkort är ”kort” efterled. När delarna byter plats får ordet en ny betydelse.'),
  V('Sätt ihop ”vardag” och ”rum”. Hur ska ordet se ut?', 'vardagsrum',
    [['vardagrum','Säg ordet högt. Hör du något mellan delarna?'],['vardags rum','Är det en sak eller två? Hur skrivs då ordet?']],
    ['Säg ordet högt. Vad hör du mellan ”vardag” och ”rum”?','Två saker ska stämma: ljudet mellan delarna och att ordet hålls ihop.'],
    'Det hörs ett s mellan delarna. Det kallas fog-s. Ordet skrivs ihop: vardagsrum.', { instr:'Välj rätt ord.' }),
  N('I vilket ord finns ett fog-s?\n\n1. solsken\n2. fågelsång\n3. tidningsartikel\n4. cykelkorg', 3,
    [[1,'Dela ordet: sol + sken. Hör s:et till det ena ordet eller sitter det emellan?'],[2,'Dela ordet: fågel + sång. Hör s:et till det ena ordet eller sitter det emellan?'],[4,'Finns det något s i ordet? Dela de andra orden.']],
    ['Dela varje ord i två hela ord. Blir det något s över?','Ett s kan vara första bokstaven i efterleden. Då är det inget fog-s.'],
    'Tidning + s + artikel. I solsken och fågelsång hör s:et till orden ”sken” och ”sång”.'),
  T('Vilket ord är efterleden?\n\n”Vattnet sprutade ur trädgårdsslangen.”', 'slangen', ['slang'],
    ['Vilket är det sammansatta ordet i meningen?','Vad är det för en sorts sak som vattnet kommer ur?'],
    'Trädgård + s + slangen. Det är en sorts slang, och den används i trädgården.',
    'Inte riktigt. Dela det längsta ordet. Vad är det för en sorts sak?', { instr:'Skriv efterleden.' }),
  V('En röd paprika är en grönsak. Är den också ”en grön sak”?', 'Nej, för då måste den ha grön färg.',
    [['Ja, för orden betyder precis samma sak.','Vilken färg har paprikan? Vad berättar ordet ”grön” när det står för sig själv?'],['Nej, för en paprika är ingen riktig sak.','Titta på färgen i stället. Vad betyder ”grön” när det står för sig själv?']],
    ['Vad betyder ordet när det är ihopskrivet?','Vad betyder ”grön” när det står ensamt?'],
    'En grönsak är en växt man äter, och den kan ha vilken färg som helst. ”En grön sak” är vad som helst som är grönt.'),
  V('Ordna orden så att efterleden blir förled i nästa ord.\n\nA. träsko\nB. bollträ\nC. fotboll', 'C – B – A',
    [['A – B – C','Träsko slutar på ”sko”. Börjar nästa ord med ”sko”?'],['B – C – A','Bollträ slutar på ”trä”. Börjar nästa ord med ”trä”?']],
    ['Vilken efterled har varje ord?','Leta efter ett ord som börjar med det som ett annat slutar på.'],
    'Fotboll – bollträ – träsko. ”Boll” och ”trä” är först efterled och sedan förled.', { instr:'Välj rätt ordning.' }),
  V('Alla tre orden har med ett yrke att göra. Vilket ord är en person?', 'busschaufför',
    [['lärarrum','Vad säger efterleden att det är?'],['polisbil','Vad säger efterleden att det är?']],
    ['Titta på den sista delen i varje ord.','Pröva: är det en sorts rum, en sorts bil eller en sorts människa?'],
    'Efterleden ”chaufför” är en person. Ett lärarrum är ett rum, och en polisbil är en bil.', { instr:'Välj rätt ord.' }),
  T('Sätt ihop orden till ett sammansatt ord:\n\ntidning + bud', 'tidningsbud', ['ett tidningsbud'],
    ['Säg ordet högt. Vad hörs mellan delarna?','Vad heter en artikel i en tidning, med ett enda ord? Vad finns mellan delarna där?'],
    'Det behövs ett fog-s: tidningsbud. Ett tidningsbud är en person som delar ut tidningar.',
    'Inte riktigt. Säg ordet högt. Behövs något mellan delarna, och skrivs ordet ihop?', { instr:'Skriv hela ordet.' }),
  V('Amira har skrivit: ”Natten var kol svart.”\n\nHur ska meningen skrivas?', 'Natten var kolsvart.',
    [['Natten var kol-svart.','Behövs det ett streck mellan delarna i ett vanligt sammansatt ord?'],['Natten var svartkol.','Vad är efterleden nu? Är natten en sorts kol?']],
    ['Hur svart var natten? Säg det som ett enda ord.','Vad gäller för ord som är byggda av två ord?'],
    '”Kolsvart” betyder svart som kol. Även beskrivande ord kan vara sammansatta, och då skrivs de ihop.')
];

const O3 = [
  V('Ordet är ”barnboksförfattare”. Var går gränsen mellan förled och efterled?', 'barnboks | författare',
    [['barn | boksförfattare','Vad skriver personen? Vilka delar hör ihop först?'],['barnbok | sförfattare','Är ”sförfattare” ett ord? Vart hör s:et?']],
    ['Vad är det för en sorts person?','Vad skriver personen? De orden hör ihop.'],
    'Det är en författare som skriver barnböcker. Förleden är själv ett sammansatt ord och har ett fog-s efter sig.', { instr:'Välj rätt delning.' }),
  V('”Vår svensklärare är från Norge.” Kan det stämma?', 'Ja, ordet betyder lärare i svenska.',
    [['Nej, ordet betyder lärare från Sverige.','Vad skulle ”en svensk lärare” i två ord betyda? Är det samma sak?'],['Nej, då måste det stå ”svensk lärare”.','Vad betyder det när orden står isär? Passar det ihop med Norge?']],
    ['Vad undervisar en svensklärare i?','Jämför med ”en svensk lärare” i två ord. Vad säger ”svensk” då?'],
    'En svensklärare undervisar i svenska och kan komma från vilket land som helst. En svensk lärare är en lärare från Sverige.'),
  V('Jämför orden:\n\nbåthamn – småbåtshamn\nvägbro – järnvägsbro\n\nVad är speciellt med förleden i orden som har fog-s?', 'Den är själv ett sammansatt ord.',
    [['Den handlar alltid om vatten.','Handlar ”järnväg” om vatten? Vad har ”småbåt” och ”järnväg” gemensamt?'],['Den har alltid en vokal sist.','Vilken bokstav slutar ”småbåt” på? Är det en vokal?']],
    ['Dela förlederna ”småbåt” och ”järnväg”. Vad händer?','Jämför med ”båt” och ”väg”. Går de att dela?'],
    'Små + båt och järn + väg. När förleden redan är byggd av två ord kommer det ofta ett fog-s efter den.'),
  N('Ett ord har tappat sitt fog-s. Vilket?\n\n1. nattbuss\n2. sommardag\n3. kvällmat\n4. bokhylla', 3,
    [[1,'Säg ordet högt. Hörs det något s mellan delarna?'],[2,'Säg ordet högt. Hörs det något s mellan delarna?'],[4,'Säg ordet högt. Hörs det något s mellan delarna?']],
    ['Säg orden högt, ett i taget. Vilket låter ofärdigt?','Pröva att lägga till ett s mellan delarna i varje ord. När blir det bättre?'],
    'Det heter kvällsmat. De andra orden ska inte ha något s mellan delarna.', { instr:'Hitta felet. Skriv numret.' }),
  V('Vad är en tandläkarstol?', 'En stol för den som får tänderna undersökta',
    [['En läkare som sitter ner och lagar tänder','Vilken del står sist? Är det en person?'],['En stol som är gjord av gamla tänder','Dela ordet: vad är förleden? Är det bara ”tand”?']],
    ['Börja bakifrån. Vad är det för en sak?','Förleden är ”tandläkar-”. Var finns en sådan stol?'],
    'Efterleden är ”stol” och förleden kommer av ”tandläkare”. Det är stolen man sitter i hos tandläkaren.'),
  V('Det heter ”en dörr” men ”ett dörrhandtag”. Varför?', 'Efterleden bestämmer: ett handtag.',
    [['Förleden bestämmer: ett dörr.','Säger man ”ett dörr”? Vilken del bestämmer då?'],['Långa ord har alltid ordet ”ett”.','Säger man ”ett ficklampa”? Vad händer om du tittar på delarna?']],
    ['Vad heter det om du bara säger den sista delen: en eller ett?','Pröva med ”en lampa” och ”ett tak”. Vad heter det om en taklampa?'],
    'Man säger ”ett handtag”. Därför heter det ”ett dörrhandtag”. Efterleden bestämmer om det blir en eller ett.'),
  T('Samma ord passar på båda ställena. Vilket?\n\nkran___\n___fall', 'vatten', ['vattnet'],
    ['Vad kan falla från en hög klippa?','Ordet är efterled på första raden och förled på den andra.'],
    'Kranvatten och vattenfall. Samma ord kan vara efterled i ett ord och förled i ett annat.',
    'Inte riktigt. Pröva ditt ord på båda raderna. Blir det ett riktigt ord varje gång?'),
  V('Vilket ord är byggt av tre ord?', 'badrumsskåp',
    [['trappräcke','Vilka ord hittar du? Räkna dem.'],['potatisodling','Vilka ord hittar du? Räkna dem.']],
    ['Dela varje ord så långt det går. Hur många hela ord får du?','Ett långt ord behöver inte ha många delar.'],
    'Bad + rum + s + skåp. Det är ett skåp i ett badrum. De andra orden har två delar: trapp + räcke och potatis + odling.', { instr:'Välj rätt ord.' }),
  N('I vilken mening är alla sammansatta ord rätt skrivna?\n\n1. Barnen byggde en snö lykta på lekplatsen.\n2. Barnen byggde en snölykta på lek platsen.\n3. Barnen byggde en snöslykta på lekplatsen.\n4. Barnen byggde en snölykta på lekplatsen.', 4,
    [[1,'Vad är det barnen byggde? Är det en sak eller två?'],[2,'Var är barnen? Är det ett ord eller två?'],[3,'Titta på det barnen byggde. Hörs det något s mellan delarna?']],
    ['Det finns två sammansatta ord i varje mening. Vilka?','Kontrollera ett av orden i alla meningar. Gör sedan likadant med det andra.'],
    'Både ”snölykta” och ”lekplatsen” är sammansatta. De skrivs ihop, utan något s mellan delarna.')
];

omrade({ arskurs:'5', amne:'svenska', omrade:'sprakbruk', namn:'Språkbruk',
  vadKanDu:[
    { del:'svenska-ak5-talsprak-skriftsprak', spar:1, uppgift:P1[0] },
    { del:'svenska-ak5-sammansatta-ord', spar:1, uppgift:O1[1] },
    { del:'svenska-ak5-talsprak-skriftsprak', spar:1, uppgift:P1[5] },
    { del:'svenska-ak5-sammansatta-ord', spar:2, uppgift:O2[1] },
    { del:'svenska-ak5-talsprak-skriftsprak', spar:2, uppgift:P2[4] },
    { del:'svenska-ak5-sammansatta-ord', spar:3, uppgift:O3[3] },
    { del:'svenska-ak5-talsprak-skriftsprak', spar:3, uppgift:P3[8] }
  ],
  delar:{
'svenska-ak5-talsprak-skriftsprak': {
  titel:'Prata eller skriva?',
  forklaring:[
    '[[Talspråk|talspråk]] är så som vi pratar. Då använder vi ofta småord som ”eh” och ”typ”. Vi börjar om, pekar och visar med kroppen.',
    '[[Skriftspråk|skriftspråk]] är så som vi oftast skriver i texter. Läsaren kan inte se dig eller fråga dig. Därför behöver texten vara tydlig.',
    'Inget av dem är fel. Tänk på vem som är [[mottagare]]. Vad vet den personen redan, och vad behöver du förklara?'
  ],
  exempel:{ titel:'Exempel: Från tal till text', steg:[
    'Sara säger: ”Eh, den bara stannade, mitt i backen liksom!”',
    'Stryk småorden: ”eh”, ”bara” och ”liksom”.',
    'Fråga dig: Vad vet inte läsaren? Här är det vad ”den” är.',
    'Text: ”Lådbilen stannade mitt i backen.”'] },
  ord:{
    'talspråk':'Så som vi pratar.',
    'skriftspråk':'Så som vi oftast skriver i en text.',
    'mottagare':'Den som ska läsa eller lyssna.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{
    uppgift:'Maja berättar för en kompis. Skriv om det till en text i klassens tidning, som om du är Maja. Skriv 4–7 meningar.\n\n”Du, i lördags, eh, då skulle vi ju sälja saft, jag å brorsan, utanför huset liksom. Å så hade vi glömt muggarna! Så han bara sprang till affären. Men dom hade stängt! Å då kom grannen med typ hundra muggar. Å saften, den tog slut på en timme!”',
    checklista:['Får läsaren veta vem, var och när?','Är småord som ”eh” och ”liksom” borta?','Är ord som ”å” och ”dom” skrivna med skriftspråk eller utbytta?','Är varje mening hel, med stor bokstav och punkt?'],
    exempel:'I lördags skulle jag och min bror sälja saft.',
    modell:{
      1:'I lördags sålde jag och min bror saft utanför vårt hus. Vi hade glömt muggarna, och affären var stängd. Då kom vår granne med ungefär hundra muggar. Saften tog slut på en timme.',
      2:'I lördags skulle jag och min bror sälja saft utanför vårt hus. När allt var klart upptäckte vi att muggarna saknades. Min bror sprang till affären, men den hade redan stängt. Då kom vår granne ut med ungefär hundra muggar. En timme senare var saften slut.',
      3:'I lördags öppnade jag och min bror ett saftstånd utanför vårt hus. Saften var kall och skylten var målad. Bara en sak saknades, och det var muggarna. Min bror sprang till affären, men den hade redan stängt. Vi trodde att vi skulle få packa ihop. Då kom vår granne ut med ungefär hundra muggar i famnen. En timme senare fanns det inte en droppe saft kvar.'
    }
  }
},
'svenska-ak5-sammansatta-ord': {
  titel:'Ordbygget',
  forklaring:[
    'Ett [[sammansatt ord]] är byggt av två eller fler ord. Den första delen kallas [[förled]] och den sista [[efterled]].',
    'Efterleden säger vad det är. En snöflinga är en sorts flinga. Förleden säger vilken sort.',
    'Ibland behövs ett [[fog-s]] mellan delarna, som i eftermiddag + fika = eftermiddagsfika. Säg ordet högt så hör du det.',
    'Sammansatta ord skrivs ihop. Skriver du isär dem kan de få en annan betydelse.'
  ],
  exempel:{ titel:'Exempel: Dela upp ett ord', steg:[
    'Ordet är ”regnkappa”. Vilka hela ord hör du? Regn + kappa.',
    'Titta på efterleden: ”kappa”. Det är en sorts kappa.',
    'Titta på förleden: ”regn”. Den säger vilken sort.',
    'En regnkappa är en kappa som man har när det regnar.'] },
  ord:{
    'sammansatt ord':'Ett ord som är byggt av två eller fler ord.',
    'förled':'Första delen av ett sammansatt ord.',
    'efterled':'Sista delen. Den säger vad det är.',
    'fog-s':'Ett s som ibland sätts mellan delarna i ett sammansatt ord.'
  },
  antal:8,
  spar:{ 1:O1, 2:O2, 3:O3 }
}
  }
});
})();
/* === SLUT: sprakbruk === */

/* === OMRÅDE: informationssokning-och-kallkritik === */
/* === OMRÅDE: informationssokning-och-kallkritik === */
/* Avsändarna, sidorna och faktabladen är egna. Adresserna slutar på .example. Fakta i källtexterna är kontrollerade. */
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

/* ---------- Källor till del 1 ---------- */
const POPCORN = ruta('Tre källor om popcorn',
  'Matmuseet: ”I ett majskorn finns lite vatten. När kornet blir hett blir vattnet till ånga. Då poppar kornet.” matmuseet.example',
  'Butiken Poppa mera: ”Våra popcorn är godast i stan. Köp tre påsar i dag!” poppamera.example',
  'Ett inlägg på nätet: ”Det finns popcorn som poppar i frysen!!”');
const GECKO = ruta('Fyra källor om geckoödlor',
  'Naturskolan: ”Många geckoödlor kan klättra på glas. Under tårna har de massor av mycket små hår som fäster mot ytan.” Skrivet av biologen Hiba Noor. naturskolan.example',
  'Affären Svans: ”Vårt terrarium är det finaste hemmet för en gecko. Beställ i dag!” svans.example',
  'Bloggen Elsas ödlor: ”Det är roligare att titta på geckoödlor än på tv.” Skrivet av Elsa, som har två geckoödlor.',
  'En affisch på en vägg: ”Geckoödlor kan bli osynliga!” Inget namn.');
const SKOR = ruta('Elever springer fortare i nya skor',
  'Tolv elever fick prova skorna Rask. Elva av dem sa att skorna kändes snabba. ”De är sköna också”, sa en av eleverna.',
  'Läs mer om skorna här. Du kan också beställa ett par.',
  'Om oss: Sidan Sportnytt för unga görs av företaget Rask Skor. sportnytt.example');

/* ---------- Del 1: Vem står bakom? (svenska-ak5-trovardig-kalla) ---------- */
const K = {
  /* Spår 1 */
  vemMuseum: V('Vem står bakom texten om vattnet i majskornet?', 'Ett museum',
    [['En butik', 'Butiken skriver om sina påsar. Vem skriver om vattnet?'],
     ['En okänd person', 'En av texterna saknar namn. Är det den om vattnet?']],
    ['Vilken text handlar om det som finns inne i kornet?', 'Leta upp texten. Namnet på den som skriver står först.'],
    'Texten börjar med namnet Matmuseet. Namnet finns också i adressen.', POPCORN),
  varforButik: V('Varför har Poppa mera skrivit sin text?', 'För att få folk att köpa popcorn',
    [['För att förklara hur popcorn poppar', 'Får du veta hur det går till i butikens text? Vad vill butiken att du ska göra?'],
     ['För att varna för heta påsar', 'Nämner butiken något farligt? Vad vill butiken att du ska göra?']],
    ['Vad vill butiken att du ska göra när du har läst?', 'Titta på textens sista mening. Vad uppmanar den dig till?'],
    'Butiken skriver att du ska köpa tre påsar. Syftet är att sälja.', POPCORN),
  saknas: V('Vad saknas i inlägget om frysen, så att du inte kan granska det ordentligt?', 'Ett namn på den som skriver',
    [['Ett pris på popcornen', 'Behöver du priset för att veta om det är sant? Jämför med de andra källorna.'],
     ['En bild på frysen', 'En bild kan också luras. Vad har de andra källorna som inlägget inte har?']],
    ['Vilka tre frågor ställer du till en källa?', 'Pröva frågorna en i taget: vem, vad och varför. Vilken får inget svar?'],
    'Du får inte veta vem som har skrivit. Då kan du inte heller veta varför inlägget finns.', POPCORN),
  vilkenFraga: V('Du undrar om en text vill berätta, tycka eller sälja. Vilken fråga ställer du då?', 'Varför?',
    [['Vem?', 'Den frågan handlar om avsändaren. Vilken fråga handlar om syftet?'],
     ['Vad?', 'Den frågan handlar om det som står i texten. Vilken fråga handlar om syftet?']],
    ['Berätta, tycka och sälja är tre olika syften. Vad är ett syfte?', 'Pröva att börja frågan med varje ord: ”… har de skrivit texten?”'],
    'Berätta, tycka och sälja är skäl till att skriva. Då frågar du varför.'),
  omOss: V('Du vill veta vem som har gjort en webbsida. Överst finns fyra knappar. Vilken trycker du på?', 'Om oss',
    [['Nyheter', 'Där står det som är nytt. Var brukar de som gör sidan berätta om sig själva?'],
     ['Bilder', 'Där finns foton. Var brukar de som gör sidan berätta om sig själva?'],
     ['Sök', 'Där kan du leta efter ord. Finns det en knapp som leder rakt till avsändaren?']],
    ['Vad vill du veta: något om innehållet eller något om avsändaren?', 'Tänk dig att de som har gjort sidan pratar. Vilken knapp handlar om dem?'],
    'Under Om oss berättar avsändaren vilka de är. Där kan det också stå varför sidan finns.',
    ruta('Knapparna', 'Nyheter – Bilder – Om oss – Sök')),
  avsandare: T('Den som har skrivit eller skickat något kallas av…', 'avsändare', ['avsändaren','en avsändare','sändare','sändaren','avsändarna'],
    ['Vad skriver man ibland på baksidan av ett brev?', 'Ordet är släkt med att sända, alltså att skicka.'],
    'Personen, föreningen eller företaget som står bakom texten är avsändare.',
    'Tänk på ett paket. Mottagaren får det. Vad kallas den som skickar?', { instr:'Skriv hela ordet.' }),
  bibliotek: V('Du vill veta när biblioteket stänger i dag. Vilken källa är bäst?', 'Bibliotekets egen webbsida',
    [['En kompis som var där i fjol', 'Kan tiderna ha ändrats sedan dess? Vem bestämmer tiderna?'],
     ['En affisch om bibliotekets bokklubb', 'Affischen handlar om något annat. Var skriver biblioteket sina tider?']],
    ['Vem vet säkert vilka tider som gäller nu?', 'Fråga om varje källa: Handlar den om rätt sak, och är den ny?'],
    'Biblioteket bestämmer sina tider och skriver dem på sin egen sida.'),
  torn: V('På en webbsida står det: ”Tornet är 30 meter högt.” Hur kan du kontrollera det?', 'Jämföra med en annan källa',
    [['Läsa samma sida en gång till', 'Då får du samma svar igen. Var kan du få ett svar från någon annan?'],
     ['Titta på hur säker texten låter', 'Kan en text låta säker och ändå ha fel? Vad behöver du mer?']],
    ['Vad gör du om du inte vill lita på bara en enda?', 'Tänk på en bok, ett museum eller en faktasida till.'],
    'Om en annan källa har samma uppgift är det större chans att den stämmer.'),
  trovardig: V('Hur slutar meningen bäst? En trovärdig källa är en källa som …', 'går att lita på',
    [['är rolig', 'En rolig text kan ha fel. Vad betyder det att tro på någon?'],
     ['har många läsare', 'Kan många läsa något som inte stämmer? Vad betyder det att tro på någon?']],
    ['Vilket kort ord gömmer sig i början av trovärdig?', 'Ordet handlar om att tro på det som står.'],
    'Trovärdig betyder att du kan lita på källan. Därför frågar du vem, vad och varför.'),

  /* Spår 2 */
  rattPar: V('Vilken rad har rätt avsändare och rätt syfte?', 'Naturskolan – berätta fakta',
    [['Affären Svans – berätta vad någon tycker', 'Läs affärens sista mening. Vad vill den att du ska göra?'],
     ['Elsas blogg – sälja', 'Finns det något att köpa hos Elsa? Vad skriver Elsa om ödlorna?']],
    ['Vad vill varje avsändare?', 'Pröva en rad i taget. Läs källan och fråga: berätta fakta, tycka eller sälja?'],
    'Naturskolan förklarar hur ödlorna klättrar. Affären vill att du beställer något. Elsa berättar vad som är roligt.', GECKO),
  bastaSkal: V('Du ska skriva om hur geckoödlor klättrar. Vilket är det bästa skälet att välja Naturskolan?', 'En biolog har skrivit texten',
    [['Texten är längre än de andra', 'Kan en text som är fel också vara lång? Vilket skäl säger mer?'],
     ['Texten står överst på sidan', 'Kan en text som är fel också stå överst? Vilket skäl säger mer?']],
    ['Vilket skäl handlar om vem, vad eller varför?', 'Fråga vid varje skäl: Kan det gälla även för en text som är fel?'],
    'En biolog har kunskap om djur. Längden och platsen säger inget om vad som är sant.', GECKO),
  elsa: V('När har du mest nytta av Elsas blogg?', 'När du vill veta vad någon tycker om ödlor',
    [['När du vill veta hur ödlor kan klättra på väggar', 'Vilken av källorna förklarar hur ödlorna klättrar?'],
     ['När du vill veta vad ett terrarium kostar', 'Skriver Elsa något om priser? Vad handlar Elsas mening om?']],
    ['Är Elsas mening fakta, reklam eller en åsikt?', 'Titta på ordet roligare. Kan man mäta det?'],
    'Elsa skriver en åsikt. Den är bra att läsa om du vill veta vad någon tycker.', GECKO),
  affisch: V('Du läser affischen om geckoödlorna. Vad är bäst att göra innan du berättar det för andra?', 'Leta efter uppgiften i en faktakälla',
    [['Fråga om någon annan har sett affischen', 'Blir det mer sant om fler har sett den? Hur kan du kontrollera det som står?'],
     ['Kolla om affischen finns på fler väggar', 'Samma affisch säger samma sak överallt. Hur kan du kontrollera det som står?']],
    ['Vad vet du om vem som har gjort affischen?', 'Du behöver någon annan som kan ämnet. Var hittar du det?'],
    'Affischen har ingen avsändare. Därför behöver du en källa som du kan granska.', GECKO),
  omar: V('Omar har granskat en källa. Vilken av de tre frågorna har Omar glömt?', 'Vad?',
    [['Vem?', 'Läs Omars första mening. Får du veta vem avsändaren är?'],
     ['Varför?', 'Läs Omars andra mening. Får du veta vilket syfte källan har?']],
    ['Vilka frågor har Omar redan svarat på?', 'Para ihop varje mening med en fråga. Vilken fråga blir över?'],
    'Omar skriver vem och varför. Nu behöver Omar fråga vad som står, och om det går att kontrollera.',
    ruta('Omars anteckning', 'Källan är gjord av Båtmuseet. De vill lära ut fakta och säljer ingenting.')),
  mattor: V('Varför är den sista raden på webbsidan viktig?', 'Den visar vem som står bakom sidan',
    [['Den visar när sidan skrevs', 'Finns det något datum på raden? Vad berättar den i stället?'],
     ['Den visar att alla råd är fel', 'Kan ett råd stämma även om ett företag har skrivit det? Vad får du veta?']],
    ['Vad får du veta på sista raden som du inte visste innan?', 'Tänk på frågorna vem, vad och varför. Vilken får ett svar?'],
    'Ett företag som säljer mattor har gjort sidan. Då vet du att syftet kan vara att sälja, och du kan jämföra med en annan källa.',
    ruta('Allt om mattor', 'Här får du tio råd om hur du väljer rätt matta till ditt rum.', 'Sidan görs av Mattbolaget, som säljer mattor. alltommattor.example')),
  buss: V('I dag är det den 2 september. Vad bör du göra när du ser den här tidtabellen?', 'Leta efter en nyare tidtabell på bolagets sida',
    [['Ta en buss tidigare för säkerhets skull', 'Vet du att den bussen går? Titta på datumet.'],
     ['Lita på tiderna, för bussbolaget vet bäst', 'Avsändaren är bra. Men gäller tiderna fortfarande?']],
    ['Vem har skrivit, och när gäller det?', 'Jämför datumet i tidtabellen med dagens datum.'],
    'Avsändaren är trovärdig, men tiderna gällde bara till den 15 juni. En bra källa kan vara för gammal.',
    ruta('Buss 4 till badet', 'Bussen går 9.10, 10.10 och 11.10.', 'Tiderna gäller till och med den 15 juni. Bussbolaget i Lillvik')),
  syfte: T('En text kan vilja berätta, tycka eller sälja. Vad kallas det som texten vill?', 'syfte', ['syftet','ett syfte','textens syfte','syften'],
    ['Vilken av de tre frågorna handlar om det: vem, vad eller varför?', 'Ordet börjar på sy och har fem bokstäver.'],
    'Textens syfte är skälet till att den är skriven. Du hittar det med frågan varför.',
    'Tänk på ett annat ord för avsikt. Vad har texten för …?'),
  motivering: V('Tre elever förklarar varför de litar på en källa om ett kyrktorn. Vem svarar på alla tre frågorna: vem, vad och varför?', 'Ida: Arkivet vill berätta om tornet, och åldern stämmer med en bok.',
    [['Ali: Arkivet vill berätta om tornet, och många turister åker dit.', 'Ali skriver vem och varför. Har Ali kontrollerat vad som står?'],
     ['Tuva: Åldern stämmer med en bok, och texten är tydligt skriven.', 'Tuva har kontrollerat vad som står. Skriver Tuva vem som har gjort källan?']],
    ['Vilka tre saker ska finnas i svaret?', 'Leta efter avsändaren, syftet och något som är kontrollerat. Pricka av för varje elev.'],
    'Ida nämner arkivet (vem) och att det vill berätta (varför). Ida har också kontrollerat åldern i en bok (vad).'),

  /* Spår 3 */
  bakomSkor: V('Vem är avsändare till texten om skorna?', 'Ett företag som vill sälja sina skor',
    [['En tidning som skriver om sport', 'Sidans namn låter så. Vad står det under Om oss?'],
     ['Tolv elever som har provat olika skor', 'Eleverna är med i texten. Men vem har gjort sidan?']],
    ['Var på sidan berättar de som har gjort den om sig själva?', 'Ett namn på en sida räcker inte. Läs hela texten till slutet.'],
    'Under Om oss står det att Rask Skor gör sidan. Namnet Sportnytt för unga låter som en tidning, men det är ett företag som vill sälja.', SKOR),
  provet: V('Vad fick man egentligen veta när eleverna provade skorna?', 'Hur skorna kändes för tolv elever',
    [['Hur fort tolv elever sprang', 'Står det något om tider i texten? Vad sa eleverna?'],
     ['Hur bra skorna är för alla elever', 'Hur många elever provade? Kan de svara för alla?']],
    ['Vad frågade man eleverna om?', 'Jämför rubriken med det första stycket. Säger de samma sak?'],
    'Eleverna sa att skorna kändes snabba. Ingen tog tid. Rubriken säger alltså mer än texten kan visa.', SKOR),
  provaSjalv: V('Du vill kontrollera rubriken om skorna. Vad behöver du?', 'Tider från lopp med och utan skorna',
    [['Fler elever som tycker om skorna', 'Rubriken handlar om fart. Visar en åsikt hur fort någon springer?'],
     ['En längre text från samma företag', 'Vad vill företaget? Behöver du mer text eller något annat?']],
    ['Vad påstår rubriken att skorna gör?', 'Tänk på hur man kan mäta det, och vad man måste jämföra med.'],
    'Rubriken säger att elever springer fortare. Då måste man mäta tiden och jämföra med andra skor.', SKOR),
  sammaKalla: V('Två webbsidor skriver att en trollkarl ska besöka staden. Varför är det inte säkrare än om en enda sida skrev det?', 'De har hämtat det från samma ställe',
    [['De skriver om samma trollkarl', 'Det måste de göra om de ska kunna jämföras. Vad står sist på båda sidorna?'],
     ['De har inte skrivit lika mycket', 'Spelar längden någon roll? Vad står sist på båda sidorna?']],
    ['Var har sidorna fått veta det?', 'Läs slutet av varje text. Hur många har tagit reda på det själva?'],
    'Båda litar på Snackbloggen. Har bloggen fel, så har alla tre fel. Du behöver någon som har tagit reda på det själv.',
    ruta('Två sidor om trollkarlen', 'Stadsnytt: ”Trollkarlen Zimbo kommer på lördag! Det skriver Snackbloggen.” stadsnytt.example',
      'Vad händer i helgen: ”Zimbo trollar här på lördag, enligt Snackbloggen.” helgen.example')),
  tvaArtal: V('Ett museum skriver på en av sina sidor att ett skepp byggdes 1720. På en annan av museets sidor står det 1702. Vad är bäst att göra?', 'Kontrollera årtalet i en källa till',
    [['Använda det årtal som du såg allra först', 'Visar ordningen vilket årtal som är rätt? Hur kan du ta reda på det?'],
     ['Sluta lita på allt från museet', 'Betyder ett skrivfel att allt annat är fel? Vad behöver du kontrollera?']],
    ['Kan en trovärdig källa göra ett misstag?', 'Du vet två årtal. Vem eller vad mer kan ge dig ett svar?'],
    'Även en trovärdig källa kan ha fel någon gång. Därför jämför du med en källa till, till exempel en bok.'),
  tvaTexter: V('Samma museum har skrivit båda texterna. Vad visar de?', 'En avsändare kan ha olika syften',
    [['Ett museum vill alltid berätta fakta', 'Läs biljettexten igen. Vad vill museet att du ska göra?'],
     ['Ett museum som säljer något har fel', 'Den ena texten säljer biljetter. Blir den andra texten fel av det?']],
    ['Vad vill varje text?', 'Fråga varför två gånger, en gång för varje text. Jämför svaren.'],
    'Den ena texten vill berätta och den andra vill sälja biljetter. Därför granskar du varje text för sig.',
    ruta('Två texter från Skeppsmuseet', 'Text 1: ”Skeppet hittades av en fiskare som hade fastnat med sitt nät.”',
      'Text 2: ”Missa inte vår nya utställning! Köp biljett före fredag.”')),
  frageMuseet: V('Skeppsmuseet skriver att ett skepp byggdes 1720. Du får ställa en fråga till museet. Vilken hjälper dig mest att pröva årtalet?', 'Hur vet ni vilket år skeppet byggdes?',
    [['Hur många läser er text om skeppet?', 'Blir årtalet säkrare av att många läser det? Vad vill du veta om årtalet?'],
     ['Hur länge har museet funnits här?', 'Det säger något om museet. Men hur får du veta mer om årtalet?']],
    ['Vad behöver du veta: något om museet eller något om årtalet?', 'Tänk dig svaret på varje fråga. Vilket svar kan du kontrollera?'],
    'Svaret visar vad årtalet bygger på, till exempel en gammal ritning. Då kan du bedöma om det håller.'),
  forrSkola: V('Hur kändes det att gå i byns lilla skola för 60 år sedan? Vem är den bästa källan till just det?', 'En person som var elev i skolan då',
    [['En forskare som skriver om skolor i dag', 'Forskaren kan mycket, men om vilken tid? Vad handlar frågan om?'],
     ['En byggfirma som ska måla om skolan', 'Firman känner till huset. Vet den hur eleverna hade det?']],
    ['Vad handlar frågan om: huset, i dag eller en upplevelse?', 'Fråga om varje källa: Var den med när det hände?'],
    'En vanlig person kan vara den bästa källan till sina egna minnen. Vad som är en bra källa beror på vad du vill veta.'),
  butikBast: V('Butiker vill sälja. Vilken uppgift är en butik ändå en bra källa till?', 'När butiken har öppet på söndag',
    [['Om butiken har stans finaste jackor', 'Vad tjänar butiken på att du tror det? Går det att kontrollera?'],
     ['Om butiken är bättre än andra butiker', 'Kan butiken vara rättvis när den jämför sig själv med andra?']],
    ['Vad vet butiken bäst själv?', 'Fråga vid varje uppgift: Är det fakta, eller något butiken vill att du ska tycka?'],
    'Butiken bestämmer själv sina öppettider. Vad som är finast eller bäst är åsikter, och där vill butiken påverka dig.')
};

/* ---------- Källor till del 2 ---------- */
const CHOKLAD = ruta('Från böna till choklad',
  '1. Choklad kommer från kakaoträdet. Det växer i länder där det är varmt och fuktigt. Frukterna sitter direkt på trädets stam. Inuti en frukt finns ofta 20–50 frön. De kallas kakaobönor.',
  '2. Färska kakaobönor är beska och smakar inte choklad. Först får de jäsa i flera dagar. Sedan ska de torka, och efter det rostas de. Då kommer smaken fram.',
  '3. Förr i tiden var choklad en dryck. Så var det i många hundra år. Chokladkakan som vi bryter i bitar kom först på 1800-talet.',
  'Faktablad från Smakmuseet');
const CYKEL = ruta('Cykelns historia',
  '1. År 1817 visade tysken Karl von Drais en ny uppfinning. Den var av trä och hade två hjul men inga pedaler. Föraren satt på en sadel och sparkade sig fram med fötterna mot marken.',
  '2. På 1860-talet fick cykeln pedaler. De satt på framhjulet. Ju större hjulet var, desto längre kom man på varje tramptag. Därför byggdes cyklar med mycket höga framhjul. De var snabba men farliga, för det var långt ner till marken.',
  '3. På 1880-talet kom en säkrare cykel. Hjulen var nästan lika stora, och en kedja drev bakhjulet. Några år senare fick cyklarna däck med luft i. Då skakade de mycket mindre.',
  'Faktablad från Cykelmuseet');
const VULKAN = ruta('Berg av eld',
  '1. Djupt under marken finns sten som är så het att den har smält. Den kallas magma. När magman når jordens yta byter den namn till lava.',
  '2. Alla utbrott är inte likadana. Ibland rinner lavan ut lugnt. Andra gånger är magman seg och full av gas. Då kan trycket bli så stort att vulkanen exploderar.',
  '3. Vid sådana utbrott kan det bildas pimpsten. Den är full av små hål efter gasbubblor. Därför kan en bit pimpsten flyta på vatten.',
  '4. Ett utbrott kan förstöra hus och vägar. Men askan kan med tiden göra jorden bördig, så att växter trivs där. Därför odlar många människor mat nära vulkaner.',
  'Ur en bok av Ines Falk');

/* ---------- Del 2: Med egna ord (svenska-ak5-anteckna-kalla) ---------- */
const A = {
  /* Spår 1 */
  stod1: V('Vilka stödord passar bäst till stycke 1?', 'kakaoträd – varmt – 20–50 frön',
    [['choklad – kommer – kallas', 'Läs bara de orden. Vad minns du då om trädet och frukten?'],
     ['Frukterna sitter direkt på trädets stam', 'Det är en hel mening ur källan. Hur kort ska ett stödord vara?']],
    ['Vilka ord hjälper dig att minnas det viktigaste?', 'Täck över texten. Pröva om du kan berätta om stycket med bara stödorden.'],
    'Orden berättar vad stycket handlar om: trädet, var det växer och vad som finns i frukten.', CHOKLAD),
  stod3: V('Vilket stödord hör till stycke 3?', 'dryck',
    [['jäsa', 'Vad händer med bönorna när de jäser? I vilket stycke står det?'],
     ['stam', 'Vad sitter på trädets stam? I vilket stycke står det?']],
    ['Vad handlar det sista stycket om?', 'Leta upp varje ord i texten. Titta på styckets nummer.'],
    'Stycke 3 berättar att choklad var en dryck förr. Jäsa hör till stycke 2 och stam till stycke 1.', CHOKLAD),
  egna2: V('Vilken mening om stycke 2 är skriven med egna ord?', 'Det krävs flera steg innan bönorna smakar gott.',
    [['Först får de jäsa i flera dagar.', 'Leta upp meningen i källan. Är något ändrat?'],
     ['Sedan får de torka, och efter det rostas de.', 'Jämför med källan ord för ord. Hur mycket är ändrat?']],
    ['Vilken mening hittar du inte i källan?', 'Jämför en mening i taget med stycke 2. Räkna orden som är lika.'],
    'Meningen berättar samma sak som stycket men på ett nytt sätt. De andra är nästan helt avskrivna.', CHOKLAD),
  laggBort: V('Du har läst källan och skrivit dina stödord. Vad gör du innan du skriver din text?', 'Lägger bort källan',
    [['Skriver av första meningen', 'Vems ord blir det då? Hur kan du se till att orden blir dina?'],
     ['Stryker alla stödorden', 'Vad ska du titta på när du skriver, om stödorden är borta?']],
    ['Vad kan locka dig att skriva av?', 'Du ska bara se dina stödord när du skriver.'],
    'När källan är borta måste du välja orden själv. Stödorden hjälper dig att minnas.'),
  kallrad: V('Din text är klar. Vilken rad skriver du sist?', 'Källa: Faktabladet ”Från böna till choklad”, Smakmuseet',
    [['Källa: ett faktablad om choklad som kommer från Smakmuseet', 'Avsändaren är med. Men vad heter faktabladet?'],
     ['Källa: Faktabladet ”Från böna till choklad”, som jag läste i skolan', 'Titeln är med. Men vem har gjort faktabladet?']],
    ['Vad behöver någon veta för att hitta faktabladet?', 'Kontrollera två saker på varje rad: titeln och vem som har gjort det.'],
    'Raden har titeln och avsändaren. Då kan läsaren hitta källan och kontrollera den.', CHOKLAD),
  varforKalla: V('Varför skriver du vilken källa du har använt?', 'Så att andra kan kontrollera fakta',
    [['Så att texten blir lite längre', 'Källan är bara en kort rad. Vem har nytta av den?'],
     ['Så att du får skriva av allt', 'Får du kopiera bara för att källan står där? Vem har nytta av raden?']],
    ['Vem har nytta av att källan står där?', 'Tänk dig att en kompis undrar: ”Stämmer det verkligen?” Vad behöver kompisen?'],
    'Källan visar var du har hittat dina fakta. Då kan läsaren själv titta där.'),
  mening20: V('Dina stödord är: frukt – 20–50 frön. Vilken mening stämmer med källan?', 'En enda frukt kan innehålla 50 frön.',
    [['Ett kakaoträd kan ha 50 frukter.', 'Vad är det som finns i ett antal av 20–50?'],
     ['En kakaofrukt väger som 50 frön.', 'Handlar talet om vikt? Läs slutet av stycke 1.']],
    ['Vad är det man har räknat?', 'Leta upp talet i källan. Läs hela meningen där det står.'],
    'I källan står det att en frukt ofta har 20–50 frön. Orden får vara dina egna, men fakta ska vara desamma.', CHOKLAD),
  ordStod: T('Vad kallas de få ord som du skriver ner för att minnas en text?', 'stödord', ['ett stödord','stödorden','stödordet','stöd ord','nyckelord'],
    ['Vad gör orden för dig när du ska skriva?', 'Ordet är sammansatt. Den andra delen är ord. Den första delen betyder ungefär hjälp.'],
    'Stödord är korta. De hjälper dig att minnas, så att du kan skriva med egna ord.',
    'Tänk på något som du kan luta dig mot. Hur blir det ihop med ord?'),
  varStar: V('Hiba skriver: ”Choklad i fast form är ganska nytt.” Vilket stycke i källan handlar om det?', 'Stycke 3',
    [['Stycke 1', 'Där står det om trädet och frukten. Var står det om chokladkakan?'],
     ['Stycke 2', 'Där står det hur bönorna får sin smak. Var står det om chokladkakan?']],
    ['Vilken choklad är i fast form: dryck eller kaka?', 'Hiba har bytt ut orden. Leta efter samma sak, inte samma ord.'],
    'Fast choklad är en chokladkaka. I stycke 3 står det att den kom på 1800-talet. Hiba har skrivit med egna ord.', CHOKLAD),

  /* Spår 2 */
  stodCykel: V('Vilka stödord fångar stycke 2 bäst?', 'pedaler – högt framhjul – farligt',
    [['1860-talet – kedja – luft', 'Ett av orden stämmer. I vilket stycke står det om kedjan och luften?'],
     ['därför – mycket – varje', 'Läs bara de orden. Vad minns du då om cykeln?']],
    ['Vad är nytt med cykeln i stycke 2, och vad blir problemet?', 'Kontrollera två saker: Står orden i rätt stycke? Berättar de något viktigt?'],
    'Orden visar vad som var nytt och vad som var problemet. Med dem kan du berätta hela stycket.', CYKEL),
  omskriv: V('Vilken mening om stycke 1 är skriven med egna ord och stämmer med källan?', 'Man fick fart genom att skjuta ifrån med benen.',
    [['Man fick fart genom att trampa runt med båda fötterna.', 'Orden är egna. Men vad saknade cykeln år 1817?'],
     ['Man satt på en sadel och sparkade sig fram.', 'Stämmer det? Ja, men jämför med källans ord. Vems är de?']],
    ['Vilka två krav ska meningen klara?', 'Pröva först om fakta stämmer. Jämför sedan orden med källan.'],
    'Cykeln hade inga pedaler, så man tog fart från marken. Meningen säger det utan att låna källans ord.', CYKEL),
  ordning: V('I vilken ordning arbetar du när du skriver med egna ord?', 'läs – stödord – lägg bort källan – skriv',
    [['stödord – läs – lägg bort källan – skriv', 'Hur vet du vilka stödord du ska välja innan du har läst?'],
     ['läs – lägg bort källan – stödord – skriv', 'Nästan. När är det bäst att välja stödord: med eller utan texten framför dig?']],
    ['Vad behöver du ha gjort innan du kan välja stödord?', 'Tänk på när du behöver se källan, och när den bara lockar dig att skriva av.'],
    'Du läser och väljer stödord ur texten. Sedan lägger du bort den och skriver. Sist skriver du källan.'),
  noah: V('Jämför Noahs text med källan. Vilka meningar är avskrivna?', 'Den första och den andra',
    [['Den andra och den tredje', 'Leta efter den tredje meningen i källan. Står den där ord för ord?'],
     ['Den första och den tredje', 'Leta efter den tredje meningen i källan. Står den där ord för ord?']],
    ['Vilka meningar kan du hitta i källan, ord för ord?', 'Ta en mening i taget. Leta i stycke 2.'],
    'De två första meningarna står exakt så i källan. Den tredje har Noah skrivit själv.',
    { figure: CYKEL.figure + FIG.lastext('Noahs text', ['På 1860-talet fick cykeln pedaler. De satt på framhjulet. Den som ville komma fram fort fick sitta riktigt högt.']) }),
  webbkalla: V('Vilken källrad ger läsaren både titeln, avsändaren och platsen?', 'Källa: Webbsidan ”Laga din cykel”, Hjulklubben, hjulklubben.example',
    [['Källa: Webbsidan ”Laga din cykel”, som jag hittade på hjulklubben.example', 'Titeln och adressen är med. Vem står bakom sidan?'],
     ['Källa: Hjulklubbens webbsida om cyklar, som finns på hjulklubben.example', 'Avsändaren och adressen är med. Vad heter sidan?']],
    ['Vilka tre saker ska finnas med?', 'Pricka av titeln, vem som står bakom och var sidan finns. Gör det för varje rad.'],
    'Raden har titeln Laga din cykel, avsändaren Hjulklubben och adressen. Då kan läsaren hitta sidan.',
    ruta('Webbsidan', 'Titel: Laga din cykel', 'Avsändare: Hjulklubben', 'Adress: hjulklubben.example')),
  saraFel: V('Sara läste stycke 3 och skrev: ”Den säkra cykeln hade luft i däcken från början.” Vad är problemet?', 'Meningen säger något annat än källan',
    [['Meningen är avskriven från källan', 'Finns Saras ord i källan? Jämför sedan när luften kom.'],
     ['Meningen är för kort för en faktatext', 'En kort mening kan vara bra. Stämmer innehållet?']],
    ['När fick cyklarna luft i däcken?', 'Läs hela stycke 3 en gång till. Lägg märke till vad som hände först och sedan.'],
    'Enligt källan kom luften några år senare. Egna ord är bra, men fakta får inte ändras.', CYKEL),
  elias: V('Källan säger: ”Då skakade de mycket mindre.” Elias skriver: ”Då skakade de väldigt mycket mindre.” Vilket råd är bäst?', 'Lägg bort källan och berätta med stödorden',
    [['Byt ut ett ord till, så är meningen din', 'Hur mycket av meningen är fortfarande källans?'],
     ['Flytta ordet ”då” till slutet av meningen', 'Blir orden Elias egna om de bara byter plats?']],
    ['Hur många av orden har Elias valt själv?', 'Tänk på vad som händer om Elias inte ser källan när meningen skrivs.'],
    'Elias har bara lagt till ett ord. Utan källan framför sig kan Elias till exempel skriva: ”Med luft i däcken blev resan mjukare.”'),
  kedja: T('Leila antecknar till stycke 3: lika stora hjul – … – luft i däcken. Ett stödord saknas. Vad var det som drev bakhjulet?', 'kedja', ['kedjan','en kedja','kedjor','cykelkedja'],
    ['Vad gjorde att bakhjulet snurrade?', 'Leta i stycke 3. Delen finns på de flesta cyklar i dag också.'],
    'En kedja drev bakhjulet. Det räcker som stödord, för det hjälper Leila att minnas resten.',
    'Läs meningen om bakhjulet i stycke 3. Vilken del på cykeln nämns där?', CYKEL),
  behall: V('Du skriver om stycke 2 med egna ord. Vilket ord kan du behålla, för att det är namnet på en sak?', 'pedaler',
    [['farliga', 'Kan du säga det på ett annat sätt, till exempel riskabla?'],
     ['snabba', 'Kan du säga det på ett annat sätt, till exempel att de gick fort?']],
    ['Vilket av orden saknar ett annat bra ord?', 'Försök byta ut varje ord. När blir det krångligt?'],
    'Pedaler är ett ämnesord. Sådana ord får du använda. Det är meningarna runt omkring som ska vara dina.', CYKEL),

  /* Spår 3 */
  jamforUtbrott: V('Vilken text om stycke 2 är både rätt och skriven med egna ord?', 'Mycket gas i seg magma kan ge en smäll. Annars kan det gå lugnt till.',
    [['Ibland rinner lavan ut lugnt. Andra gånger är magman väldigt seg.', 'Stämmer innehållet? Ja. Men jämför orden med källans ord.'],
     ['När lavan rinner lugnt samlas gasen. Då brukar det sluta med en smäll.', 'Orden är egna. Men vilket slags utbrott är det som kan explodera enligt källan?']],
    ['Vad är det som avgör om vulkanen exploderar?', 'Gör två kontroller av varje text: Stämmer fakta? Är orden egna?'],
    'Texten förklarar båda sorternas utbrott och har en annan ordning och andra ord än källan.', VULKAN),
  citat: V('Du vill använda exakt samma ord som boken. Vilket citat är rätt gjort?', 'Pimpsten är ”full av små hål” (”Berg av eld”, Ines Falk).',
    [['Pimpsten är ”full av tomma hål” (”Berg av eld”, Ines Falk).', 'Jämför orden mellan citattecknen med boken. Är alla likadana?'],
     ['Pimpsten är full av små hål efter gasbubblor (”Berg av eld”, Ines Falk).', 'Källan är med. Hur ser läsaren vilka ord som är bokens?']],
    ['Vilka två saker behövs i ett citat, utom källan?', 'Kontrollera att orden är exakt lika och att tecknen visar var de börjar och slutar.'],
    'Citattecknen står runt bokens exakta ord, och källan kommer efter. Utan citattecken ser det ut som dina egna ord.', VULKAN),
  tvaKallor: V('Kim har använt båda källorna. Vad behöver Kim lägga till?', 'Webbsidan som källa till mening 2',
    [['Webbsidan som källa till mening 1', 'Vilken källa handlar om hålen och vattnet? Finns den redan med?'],
     ['Boken som källa till mening 2', 'Står det något om hud i boken? Var har Kim läst det?']],
    ['Var har Kim hittat varje uppgift?', 'Para ihop mening 1 och mening 2 med rätt källa. Titta sedan på Kims källrad.'],
    'Mening 2 kommer från webbsidan, men den står inte bland Kims källor. Alla källor som du använder ska vara med.',
    { figure: FIG.lastext('Två källor', ['Boken ”Berg av eld”, Ines Falk: ”Den är full av små hål efter gasbubblor. Därför kan en bit pimpsten flyta på vatten.”',
        'Webbsidan ”Stenar vi använder”, Stenmuseet, stenmuseet.example: ”Med pimpsten kan man fila bort hård hud på fötterna.”']) +
      FIG.lastext('Kims text', ['(1) Pimpsten sjunker inte alltid, för det finns tomrum i den. (2) Några använder den som fotfil.', 'Källa: Boken ”Berg av eld”, Ines Falk']) }),
  samir: V('Samir antecknade till stycke 4: kan – därför – många. Nästa dag går det inte att skriva något. Varför?', 'Orden säger inte vad stycket handlar om',
    [['Orden är för få för ett helt stycke', 'Räcker tre ord om de är väl valda? Läs Samirs ord igen.'],
     ['Orden står inte med i stycket', 'Leta efter orden i stycke 4. Finns de där?']],
    ['Vad får du veta om vulkaner av Samirs ord?', 'Pröva att byta till aska – bördig – odla. Vad blir skillnaden?'],
    'Kan, därför och många passar till vad som helst. Bra stödord bär på innehållet, till exempel aska, bördig och odla.', VULKAN),
  felAnteckning: V('En av Alvas anteckningar stämmer inte med källan. Vilken?', 'lava = smält sten under marken',
    [['pimpsten = har hål, kan flyta', 'Läs stycke 3. Stämmer både hålen och att den kan flyta?'],
     ['aska = kan ge bra jord', 'Läs stycke 4. Vad betyder bördig?']],
    ['Vilka två ord för smält sten finns i källan?', 'Kontrollera en anteckning i taget mot sitt stycke.'],
    'Under marken heter det magma. Det blir lava först när det når jordens yta. Kontrollera anteckningarna innan du lägger bort källan.', VULKAN),
  egenTanke: V('Vilken mening i Ellas text kommer från Ella själv och inte från boken?', 'Mening 2',
    [['Mening 1', 'Leta i stycke 3. Finns uppgiften där, fast med andra ord?'],
     ['Mening 3', 'Leta i stycke 4. Finns uppgiften där, fast med andra ord?']],
    ['Vilken mening är ingen uppgift om vulkaner?', 'Leta efter samma innehåll i boken, även om orden är andra.'],
    'Mening 2 är Ellas egen tanke. De andra är bokens fakta med Ellas ord, och därför ska boken stå som källa.',
    { figure: VULKAN.figure + FIG.lastext('Ellas text', ['(1) En sten som flyter kan ha bildats i ett utbrott. (2) Det låter nästan som trolleri. (3) Där askan har fallit kan det senare växa bra.']) }),
  theo: V('Theo säger: ”Jag har skrivit allt med egna ord, så jag behöver ingen källa.” Vilket svar är bäst?', 'Orden är dina, men fakta kommer från boken',
    [['Det stämmer, för källan behövs bara vid citat', 'Hur ska läsaren då kunna kontrollera Theos fakta?'],
     ['Skriv källan bara om någon frågar efter den', 'Hur vet läsaren att det finns en källa att fråga om?']],
    ['Vad är Theos eget, och vad har Theo läst sig till?', 'Tänk på läsaren som undrar: ”Hur vet du det?”'],
    'Egna ord gör texten till Theos. Men kunskapen kommer från boken, och det ska läsaren få veta.'),
  forLik: V('Tre elever skriver om hålen i pimpsten. Vems mening ligger för nära källan?', 'Jon: Den är full av små håligheter efter gasbubblor.',
    [['Maryam: Gas som var instängd har lämnat tomrum i stenen.', 'Hur många ord är lika som i källan? Jämför med de andra eleverna.'],
     ['Vera: Stenen ser ut som en tvättsvamp, och det beror på gas.', 'Finns bilden med tvättsvampen i källan? Jämför med de andra eleverna.']],
    ['Vilken mening är byggd på samma sätt som källans?', 'Lägg varje mening bredvid källans mening i stycke 3. Räkna orden som är bytta.'],
    'Jon har bara bytt ut ordet hål. Maryam och Vera har byggt helt nya meningar.', VULKAN),
  fangaHela: V('Vilken mening får med det viktigaste i hela stycke 4?', 'Utbrott gör skada, men jorden kan bli bättre.',
    [['Hus och vägar kan bli förstörda av ett utbrott.', 'Det stämmer. Men vad berättar stycket efter ordet men?'],
     ['Folk odlar vid vulkaner för att jorden är varm.', 'Läs varför man odlar där. Är det värmen?']],
    ['Stycket har två sidor. Vilka är de?', 'Leta efter ordet men i stycke 4. Vad står före och vad står efter?'],
    'Meningen har med både det dåliga och det bra. De andra missar en del eller ändrar fakta.', VULKAN)
};

omrade({
  arskurs: 5, amne: 'svenska', omrade: 'informationssokning-och-kallkritik', namn: 'Informationssökning och källkritik',
  vadKanDu: [
    { del:'svenska-ak5-trovardig-kalla', spar:1, uppgift:K.varforButik },
    { del:'svenska-ak5-anteckna-kalla', spar:1, uppgift:A.stod1 },
    { del:'svenska-ak5-trovardig-kalla', spar:2, uppgift:K.bastaSkal },
    { del:'svenska-ak5-anteckna-kalla', spar:2, uppgift:A.omskriv },
    { del:'svenska-ak5-trovardig-kalla', spar:2, uppgift:K.buss },
    { del:'svenska-ak5-anteckna-kalla', spar:2, uppgift:A.webbkalla },
    { del:'svenska-ak5-trovardig-kalla', spar:3, uppgift:K.provet },
    { del:'svenska-ak5-anteckna-kalla', spar:3, uppgift:A.citat }
  ],
  delar: {
    'svenska-ak5-trovardig-kalla': {
      titel: 'Vem står bakom?',
      forklaring: [
        'Innan du litar på en [[källa]] ställer du tre frågor. Det kallas [[källkritik]].',
        'Vem står bakom? Leta efter [[avsändaren|avsändare]]: ett namn, adressen eller sidan Om oss.',
        'Vad står det? Är det fakta eller en åsikt? Fakta kan du kontrollera i en annan källa.',
        'Varför har de skrivit? Textens [[syfte]] kan vara att berätta fakta, att tycka något eller att sälja. Då vet du mer om hur [[trovärdig]] källan är.'
      ],
      exempel: { titel: 'Exempel: Kan man såga i is?', steg: [
        'En sida säger: ”Till våra isskulpturer använder vi såg.”',
        'Vem? Under Om oss står det: Isklubben i Norrvik.',
        'Vad? Att de sågar i is. Det kan jag kontrollera i en bok om isskulpturer.',
        'Varför? De vill berätta hur de arbetar. De säljer ingenting på sidan.',
        'Jag litar på källan, men jag jämför med boken också.'
      ] },
      ord: {
        'källa': 'Där informationen kommer ifrån.',
        'källkritik': 'Att granska en källa för att se om den går att lita på.',
        'avsändare': 'Den som har skrivit eller skickat något. Det kan vara en person, en förening eller ett företag.',
        'syfte': 'Varför något är skrivet.',
        'trovärdig': 'Går att lita på.'
      },
      antal: 8,
      spar: {
        1: [K.vemMuseum, K.varforButik, K.saknas, K.vilkenFraga, K.omOss, K.avsandare, K.bibliotek, K.torn, K.trovardig],
        2: [K.rattPar, K.bastaSkal, K.elsa, K.affisch, K.omar, K.mattor, K.buss, K.syfte, K.motivering],
        3: [K.bakomSkor, K.provet, K.provaSjalv, K.sammaKalla, K.tvaArtal, K.tvaTexter, K.frageMuseet, K.forrSkola, K.butikBast]
      },
      skriv: {
        uppgift: 'Du undrar hur ofta en krukväxt behöver vatten. Du hittar två källor. Vilken litar du mest på? Förklara med vem, vad och varför. Skriv 4–7 meningar.\n\nKälla A: Lillviks trädgård\n”Känn på jorden. Många krukväxter ska få vatten när jorden känns torr överst.” Skrivet av trädgårdsmästaren Ali Berg.\n\nKälla B: Butiken Gröna fingrar\n”Alla krukväxter behöver vårt växtvatten varje dag. Köp en flaska nu!”',
        checklista: ['Jag har skrivit vilken källa jag litar mest på och vem som står bakom den.','Jag har skrivit vad som står i källan och hur jag kan kontrollera det.','Jag har förklarat varför minst en av källorna är skriven.','Jag har skrivit 4–7 meningar.'],
        exempel: 'Jag litar mest på källa … Den är skriven av …',
        modell: {
          1: 'Jag litar mest på källa A. Den är skriven av en trädgårdsmästare. I källan står det att man ska känna på jorden. Butiken vill sälja sitt växtvatten. Jag kan kontrollera rådet i en bok om växter.',
          2: 'Jag litar mest på källa A, för en trädgårdsmästare har skrivit den. En sådan person arbetar med växter varje dag. Källan vill ge råd och säger att man ska vattna när jorden är torr. Källa B kommer från en butik som vill sälja flaskor. Därför kan den överdriva hur mycket vatten som behövs. För att vara säker jämför jag med en bok om krukväxter.',
          3: 'Källa A är mest trovärdig för min fråga. Trädgårdsmästaren Ali Berg kan mycket om växter och vill ge råd. Rådet är att vänta med vattnet tills det är torrt i krukan, och det kan jag känna efter själv. Butiken skriver att alla växter behöver vatten varje dag. Ordet alla gör mig tveksam, för olika växter behöver olika mycket. Dessutom tjänar butiken pengar om jag tror på det. Jag vill ändå kontrollera båda uppgifterna i en bok om krukväxter.'
        }
      }
    },
    'svenska-ak5-anteckna-kalla': {
      titel: 'Med egna ord',
      forklaring: [
        'När du använder en [[källa]] ska du inte [[kopiera]]. Läs först. [[Anteckna|anteckna]] sedan högst tre [[stödord]] till varje stycke.',
        'Lägg bort källan. Titta bara på stödorden och skriv med [[egna ord]]. Fakta ska vara desamma, men meningarna ska vara dina. Ämnesord, som pedal eller lava, får du behålla.',
        'Sist skriver du källan: titeln och vem som har gjort den. Är det en webbsida skriver du adressen också. Då kan läsaren kontrollera dina fakta.',
        'Vill du använda exakt samma ord som källan? Då sätter du citattecken runt orden och skriver källan efter. Det kallas [[citat]].'
      ],
      exempel: { titel: 'Exempel: En mening om bambu', steg: [
        'Källan säger: ”Bambu ser ut som ett träd, men växten är ett slags gräs.”',
        'Stödord: bambu – liknar träd – gräs.',
        'Jag lägger bort källan och skriver: ”Man kan tro att bambu är ett träd. Egentligen är det gräs.”',
        'Sist skriver jag: Källa: Faktabladet ”Bambu”, Växtmuseet.'
      ] },
      ord: {
        'källa': 'Där informationen kommer ifrån.',
        'kopiera': 'Skriva av exakt.',
        'anteckna': 'Skriva ner det viktigaste kort.',
        'stödord': 'Några få ord som hjälper dig att minnas.',
        'egna ord': 'När du säger något på ditt sätt och inte skriver av.',
        'citat': 'Exakt samma ord som i källan, med citattecken runt.'
      },
      antal: 8,
      spar: {
        1: [A.stod1, A.stod3, A.egna2, A.laggBort, A.kallrad, A.varforKalla, A.mening20, A.ordStod, A.varStar],
        2: [A.stodCykel, A.omskriv, A.ordning, A.noah, A.webbkalla, A.saraFel, A.elias, A.kedja, A.behall],
        3: [A.jamforUtbrott, A.citat, A.tvaKallor, A.samir, A.felAnteckning, A.egenTanke, A.theo, A.forLik, A.fangaHela]
      },
      skriv: {
        uppgift: 'Läs källan. Skriv högst tre stödord till varje stycke. Titta sedan bort från källan och skriv 4–7 meningar med egna ord. Skriv källan sist.\n\nDen rosa fågeln\n\nEn flamingounge är inte rosa. När den kläcks har den grått eller vitt dun. Färgen kommer från maten. Flamingon äter alger och små kräftdjur, och i dem finns färgämnen som gör fjädrarna rosa. Det tar flera år innan fågeln har fått sin färg.\n\nFlamingon äter på ett ovanligt sätt. Den sticker ner huvudet i vattnet så att näbben hamnar upp och ner. Näbben fungerar som en sil. Vattnet rinner ut, men maten stannar kvar.\n\nFaktablad från Fågelparken',
        checklista: ['Jag har högst tre stödord till varje stycke.','Jag har skrivit 4–7 meningar som inte är avskrivna.','Mina fakta stämmer med källan.','Källan står sist, med titel och vem som har gjort den.'],
        exempel: 'Stödord: grå unge – mat – rosa\n\nFlamingor har inte sin färg från början. Den får de av …',
        modell: {
          1: 'Stödord: grå unge – mat – rosa\nStödord: huvudet ner – näbb – sil\n\nSmå flamingor är gråa eller vita. De blir rosa av det de äter. Det tar några år. När de äter silar de vatten med näbben.\n\nKälla: Faktabladet ”Den rosa fågeln”, Fågelparken',
          2: 'Stödord: grå unge – alger – rosa\nStödord: upp och ner – näbb – sil\n\nVarför är flamingor rosa? Svaret är att det finns färg i algerna och kräftdjuren som de äter. Ungarna är gråa eller vita, och de får vänta i flera år på att bli rosa. Flamingor har också ett konstigt sätt att äta. De vänder näbben upp och ner och silar fram maten ur vattnet.\n\nKälla: Faktabladet ”Den rosa fågeln”, Fågelparken',
          3: 'Stödord: grå unge – färg i maten – flera år\nStödord: upp och ner – näbb – sil\n\nTänk dig en fågel som får färg av sin lunch. Så är det för flamingon. Algerna och kräftdjuren som den lever av färgar sakta fjädrarna. Under de första åren kan man därför se skillnad på unga och vuxna fåglar, för ungarna börjar som grå eller vita. Flamingon fångar sin lunch med huvudet nedåt. Då används näbben ungefär som ett durkslag när man har kokat pasta. Det blöta försvinner, och det goda blir kvar.\n\nKälla: Faktabladet ”Den rosa fågeln”, Fågelparken'
        }
      }
    }
  }
});

})();
/* === SLUT: informationssokning-och-kallkritik === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (eget område, finns inte i Lektionsguiden) === */
/* Svenska åk 5. Alla meningar är egna. Bisatsens ordföljd (inte före verbet) prövas bara i satser med om,
   där skrift och tal är överens. I delen om ord som ändrar form används bara ord med en godkänd form. */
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

/* ---------- Del 1: Huvudsats och bisats ---------- */
const H1 = [
  V('Vilken sats kan stå ensam som en hel mening?', 'katten gömde sig under soffan',
    [['när åskan mullrade','Sätt en punkt efter satsen. Väntar du på att få veta mer?'],['eftersom katten blev rädd','Sätt en punkt efter satsen. Får du veta vad som hände då?']],
    ['Vilken sats känns färdig när du har läst den?','Läs varje sats högt och gör en paus efter. Vilka två behöver en fortsättning?'],
    '”Katten gömde sig under soffan.” är en hel mening. Satsen är en huvudsats. De andra två är bisatser och behöver en fortsättning.', { instr:'Välj rätt sats.' }),
  V('Vilken sats är en bisats?', 'om glassen smälter',
    [['glassen är kall','Sätt en punkt efter satsen. Kan den stå ensam?'],['glassen smälter','Sätt en punkt efter satsen. Kan den stå ensam?']],
    ['Vilken sats låter som om den inte är klar?','Titta på det första ordet i varje sats. Vilket brukar börja en bisats?'],
    '”Om glassen smälter” är inte färdig. Man undrar vad som händer då. Därför är det en bisats.', { instr:'Välj rätt sats.' }),
  T('Vilket ord passar i luckan? Välj bland: att, medan, om.\n\nSara upptäckte ___ sköldpaddan hade rymt.', 'att', [],
    ['Vad var det Sara upptäckte?','Pröva orden ett i taget och läs hela meningen högt.'],
    'Sara upptäckte att sköldpaddan hade rymt. Bisatsen börjar med ”att” och berättar vad Sara upptäckte.',
    'Inte riktigt. Läs meningen högt med ditt ord. Berättar den vad Sara upptäckte?'),
  N('En av meningarna är inte färdig. Vilken?\n\n1. Vi hittade en igelkott på gården.\n2. Medan vi krattade löv vid staketet.\n3. Igelkotten rullade ihop sig direkt.', 2,
    [[1,'Den meningen berättar något helt. Vilken lämnar dig med en fråga?'],[3,'Den meningen berättar något helt. Vilken lämnar dig med en fråga?']],
    ['Läs en mening i taget. När vill du fråga ”vad hände då”?','Titta på det första ordet i varje mening. Vilket brukar börja en bisats?'],
    '”Medan vi krattade löv vid staketet” är en bisats. Den behöver höra ihop med en huvudsats: Medan vi krattade löv vid staketet hittade vi en igelkott.'),
  V('Ali har skrivit: ”Alla hoppade till. När ballongen sprack.”\n\nHur kan Ali laga texten?', 'Alla hoppade till när ballongen sprack.',
    [['Alla hoppade till. Och när ballongen sprack.','Kan ”Och när ballongen sprack” stå ensamt?'],['När alla hoppade till. Ballongen sprack.','Kan ”När alla hoppade till” stå ensamt?']],
    ['Vilken del av Alis text kan inte stå ensam?','Bisatsen behöver en huvudsats i samma mening. Vad händer med punkten?'],
    '”När ballongen sprack” är en bisats. Ta bort punkten, så hör den ihop med ”Alla hoppade till”.', { instr:'Välj den version som är rätt.' }),
  V('Hur ska meningen fortsätta?\n\nNär klockan ringde ___', 'sprang alla ut.',
    [['alla sprang ut.','Läs hela meningen högt. Vad brukar komma direkt efter bisatsen: verbet eller den som gör något?'],['ut alla sprang.','Läs hela meningen högt. Var brukar verbet stå?']],
    ['Vad kommer först i huvudsatsen när bisatsen står före?','Jämför med ”Sedan sprang alla ut”. Vilket ord kommer efter ”sedan”?'],
    'När bisatsen står först kommer verbet direkt efter: När klockan ringde sprang alla ut.'),
  V('Vilket ord binder ihop satserna bäst?\n\nElias vattnade fröet varje dag, ___ inget växte upp.', 'men',
    [['så','”Så” visar vad något leder till. Brukar vatten leda till att inget växer?'],['att','Läs meningen högt med ”att”. Hänger satserna ihop?']],
    ['Blev det som Elias hade hoppats?','Leta efter ordet som visar att något blev tvärtom.'],
    '”Men” visar en motsats. Elias vattnade, men inget växte upp. Här är det två huvudsatser som hör ihop.', { instr:'Välj rätt ord.' }),
  N('Den här meningen är delad i tre bitar. Vilken bit är en bisats?\n\n1. Hunden skällde\n2. när dörren gnisslade,\n3. och papegojan skällde tillbaka.', 2,
    [[1,'Sätt en punkt efter ”Hunden skällde”. Är det en hel mening?'],[3,'Ta bort ”och”. Kan resten stå ensamt?']],
    ['Pröva att läsa varje bit för sig. Vilken kan inte stå ensam?','Titta på det första ordet i varje bit. ”Och” binder ihop två huvudsatser.'],
    '”När dörren gnisslade” kan inte stå ensam. Det är en bisats. ”Hunden skällde” och ”papegojan skällde tillbaka” är huvudsatser.'),
  V('Sätt in ordet ”inte” i bisatsen ”om du hittar vägen”. Vad blir rätt?', 'om du inte hittar vägen',
    [['om du hittar inte vägen','Var står ”inte”: före eller efter verbet ”hittar”? Hur är det i en bisats?'],['om hittar du inte vägen','Läs högt. I vilken ordning ska ”du” och ”hittar” stå?']],
    ['Vad skulle du säga? Pröva: Ring mig om …','I en bisats står ”inte” före verbet. Vilket ord är verbet?'],
    'Verbet är ”hittar”. I en bisats står ”inte” före verbet: om du inte hittar vägen.', { instr:'Välj rätt sats.' })
];

const H2 = [
  N('Var ska ordet ”inte” stå?\n\nBoken blir försenad om Omar (1) lämnar (2) tillbaka (3) den i dag.', 1,
    [[2,'Där hamnar ”inte” efter verbet ”lämnar”. Hur brukar det vara i en bisats?'],[3,'Där hamnar ”inte” långt efter verbet. Hur brukar det vara i en bisats?']],
    ['Vilket ord är verbet i bisatsen?','I en bisats står ”inte” före verbet. Pröva platserna och läs högt.'],
    'Boken blir försenad om Omar inte lämnar tillbaka den i dag. ”Inte” står före verbet ”lämnar”, för det är en bisats.'),
  V('”Vi hittade Liams vante när snön smälte.”\n\nVilken mening säger samma sak, med bisatsen först?', 'När snön smälte hittade vi Liams vante.',
    [['När snön smälte vi hittade Liams vante.','Läs högt. Vad ska komma direkt efter bisatsen: ”vi” eller verbet?'],['När vi hittade Liams vante smälte snön.','Vilken sats börjar med ”när” i den första meningen? Är det samma här?']],
    ['Vilken del av meningen är bisatsen?','Flytta hela bisatsen till början. Vilka två ord byter plats i huvudsatsen?'],
    'Bisatsen är ”när snön smälte”. När den står först kommer verbet före ”vi”: hittade vi.', { instr:'Välj rätt mening.' }),
  V('Noah har skrivit: ”Hela tornet rasade. Eftersom jag drog ut en kloss.”\n\nVilken version lagar texten och säger samma sak?', 'Hela tornet rasade eftersom jag drog ut en kloss.',
    [['Eftersom hela tornet rasade drog jag ut en kloss.','Vad hände först? Vad är orsaken i den här versionen?'],['Eftersom hela tornet rasade. Jag drog ut en kloss.','Kan ”Eftersom hela tornet rasade” stå ensamt?']],
    ['Vad var det som gjorde att tornet rasade?','Orsaken ska stå efter ”eftersom”. Hör den ihop med en huvudsats i samma mening?'],
    'Att Noah drog ut en kloss är orsaken. Bisatsen med ”eftersom” ska sitta ihop med huvudsatsen ”Hela tornet rasade”.', { instr:'Välj den bästa versionen.' }),
  T('Vilket ord passar i luckan? Välj bland: att, eftersom, men.\n\nKlassen läste med ficklampor ___ strömmen hade gått.', 'eftersom', [],
    ['Hur hänger strömmen och ficklamporna ihop?','Fråga dig: Varför hade de ficklampor? Vilket ord visar en orsak?'],
    'Strömmen hade gått. Det är orsaken till att de behövde ficklampor. ”Eftersom” börjar en bisats som berättar varför.',
    'Inte riktigt. Vad visar ditt ord? Tänk på varför de behövde ficklampor.'),
  N('I vilken mening står bisatsen först?\n\n1. Fisken slet sig när Ali drog i linan.\n2. Ali drog i linan, men fisken slet sig.\n3. När Ali drog i linan slet fisken sig.\n4. Då slet sig fisken, och Ali skrattade.', 3,
    [[1,'Där finns en bisats. Står den först eller sist?'],[2,'Kan båda delarna stå ensamma? Finns det någon bisats?'],[4,'”Då slet sig fisken” kan stå ensamt. Är det en bisats?']],
    ['Vilka meningar har en bisats?','Titta på början av varje mening. Vilken början kan inte stå ensam?'],
    '”När Ali drog i linan” kan inte stå ensam. Den bisatsen står först i mening 3. I mening 1 står den sist.'),
  V('Vilken mening är byggd av två huvudsatser?', 'Lampan blinkade, och sedan blev det mörkt.',
    [['Lampan blinkade hela tiden medan vi läste.','Kan ”medan vi läste” stå ensamt?'],['Lampan som blinkade hängde högt uppe i hallen.','Kan ”som blinkade” stå ensamt?']],
    ['Kan du dela meningen i två hela meningar?','Pröva att sätta punkt mellan delarna. Klarar sig båda på egen hand?'],
    '”Lampan blinkade.” och ”Sedan blev det mörkt.” kan båda stå ensamma. Ordet ”och” binder ihop dem.', { instr:'Välj rätt mening.' }),
  V('”Hunden som hade en gul boll vann tävlingen.”\n\nVilken del är bisatsen?', 'som hade en gul boll',
    [['Hunden vann tävlingen','Kan den delen stå ensam som en hel mening?'],['en gul boll vann tävlingen','Var det bollen som vann? Vilka ord hör ihop?']],
    ['Vad är det viktigaste som händer? Vad är tillagt om hunden?','Ta bort den del som berättar vilken hund det är. Fungerar resten som en mening?'],
    'Huvudsatsen är ”Hunden vann tävlingen”. Bisatsen ”som hade en gul boll” berättar vilken hund det var. En bisats kan alltså stå mitt i en mening.', { instr:'Välj rätt del.' }),
  V('Ordna bitarna till en mening.\n\nA. åt vi lunch på en klippa\nB. när\nC. vi hade gått runt sjön', 'B – C – A',
    [['B – A – C','Läs högt i den ordningen. Hänger ”när åt vi lunch” ihop med slutet?'],['C – B – A','Läs högt i den ordningen. Vad händer efter ”när”?']],
    ['Vad hände först: lunchen eller promenaden?','Bygg bisatsen först. Vilken bit passar direkt efter ”när”?'],
    'När vi hade gått runt sjön åt vi lunch på en klippa. Bisatsen är B och C. Sedan kommer huvudsatsen med verbet först.', { instr:'Välj rätt ordning.' }),
  V('”Vi får spela trummor om grannen är borta.”\n\nVad berättar bisatsen?', 'Vad som krävs för att de ska få spela',
    [['Vad de gjorde när grannen kom tillbaka','Har något redan hänt i meningen? Vad betyder ”om”?'],['Vilka det är som gillar att spela trummor','Vilka ord är bisatsen? Handlar de om vem som gillar något?']],
    ['Vilken del av meningen är bisatsen?','Får de spela när grannen är hemma? Vad gör ordet ”om”?'],
    'Bisatsen är ”om grannen är borta”. Med ”om” berättar man vad som måste stämma för att det andra ska gälla.')
];

const H3 = [
  N('Första ordet saknas i varje sats. En av satserna är en bisats. Vilken?\n\n1. ___ hittade Maja inte kartan\n2. ___ kartan inte låg i väskan\n3. ___ låg kartan inte i väskan', 2,
    [[1,'Var står ”inte” när du jämför med verbet ”hittade”? Hur är det i en bisats?'],[3,'Var står ”inte” när du jämför med verbet ”låg”? Hur är det i en bisats?']],
    ['Du ser inte det första ordet. Vilket annat prov kan du använda?','Hitta verbet i varje sats. Står ”inte” före eller efter det?'],
    'I sats 2 står ”inte” före verbet ”låg”. Så är det i en bisats. Ordet som saknas kan till exempel vara ”eftersom” eller ”om”.'),
  V('Omar säger: ”Alla satser som börjar med när är bisatser.”\n\nVilket exempel visar att det inte stämmer?', 'När börjar filmen?',
    [['När filmen börjar släcks lampan.','Kan ”när filmen börjar” stå ensamt här?'],['När filmen är slut går vi hem.','Kan ”när filmen är slut” stå ensamt här?']],
    ['I vilket exempel är satsen med ”när” färdig?','Använd provet: Kan satsen med ”när” stå ensam som en hel mening?'],
    '”När börjar filmen?” är en hel fråga och kan stå ensam. Det är en huvudsats. Det räcker alltså inte att titta på det första ordet.', { instr:'Välj rätt exempel.' }),
  N('Hur många bisatser finns det i meningen?\n\n”När filmen var slut gick vi hem, och Elias sa att monstret var snällt.”', 2,
    [[1,'Du har hittat en. Pröva resten av meningen också. Vad sa Elias?'],[3,'Pröva varje sats: kan den stå ensam? Vilka två kan inte det?'],[4,'Räkna satserna en gång till. Vilka av dem kan inte stå ensamma?']],
    ['Hur många verb hittar du? Vilka satser hör de till?','Dela meningen i satser. Vilka av dem kan inte stå ensamma?'],
    'Bisatserna är ”När filmen var slut” och ”att monstret var snällt”. Huvudsatserna är ”gick vi hem” och ”Elias sa”.', { instr:'Skriv svaret som ett tal.' }),
  V('I vilken mening vet vi säkert att bussen är sen?', 'Sara ringer eftersom bussen är sen.',
    [['Sara ringer hem till oss om bussen är sen.','Vad betyder ”om” här? Har det redan hänt?'],['Om bussen är sen ringer Sara hem till oss.','Ändras betydelsen av att bisatsen står först? Har det redan hänt?']],
    ['Vad är det för skillnad på ”om” och ”eftersom”?','Fråga dig i varje mening: Kan bussen komma i tid?'],
    '”Eftersom” berättar en orsak som stämmer. ”Om” berättar vad som gäller ifall det händer. Då kan bussen lika gärna komma i tid.', { instr:'Välj rätt mening.' }),
  V('Hiba har skrivit: ”Vi skulle tälta i skogen. Men när vi kom fram. Tältet låg kvar hemma.”\n\nVad kan stå efter den första meningen?', 'Men när vi kom fram låg tältet kvar hemma.',
    [['Men när vi kom fram tältet låg kvar hemma.','Bisatsen står först. Vad ska komma direkt efter den?'],['Men vi kom fram när tältet låg kvar hemma.','Säger meningen samma sak som Hiba ville säga? Vad börjar bisatsen med nu?']],
    ['Vilken av Hibas meningar kan inte stå ensam?','Sätt ihop bisatsen med satsen efter. Hur ändras ordningen i huvudsatsen?'],
    '”När vi kom fram” är en bisats och ska höra ihop med nästa sats. Bisatsen står före, så verbet kommer direkt efter den: låg tältet.', { instr:'Välj den bästa versionen.' }),
  V('Maja säger: ”En bisats är alltid kortare än huvudsatsen.”\n\nVilken mening visar att det inte stämmer?', 'Vi log när den lilla valpen äntligen vågade hoppa.',
    [['Den lilla valpen gjorde ett enormt hopp när vi log.','Räkna orden i huvudsatsen och i bisatsen. Vilken är kortare?'],['Den lilla valpen vågade hoppa, och då log vi länge.','Finns det någon bisats i meningen? Pröva om båda delarna kan stå ensamma.']],
    ['Vilken del av varje mening kan inte stå ensam?','Räkna orden i huvudsatsen och i bisatsen. Var är bisatsen längre än huvudsatsen?'],
    'Huvudsatsen är ”Vi log”. Bisatsen har sju ord. Längden avgör inte. Det som avgör är om satsen kan stå ensam.', { instr:'Välj rätt mening.' }),
  N('Roboten stannade. Batteriet var slut.\n\nTre elever binder ihop meningarna. En av dem har bytt plats på orsaken och det som hände sedan. Vem?\n\n1. Amira: Roboten stannade eftersom batteriet var slut.\n2. Liam: Batteriet var slut eftersom roboten stannade.\n3. Hiba: Batteriet var slut, så roboten stannade.', 2,
    [[1,'Vad är orsaken i Amiras mening? Kan det stämma?'],[3,'”Så” visar vad något leder till. Vad leder till vad hos Hiba?']],
    ['Vad är troligast: att batteriet fick roboten att stanna, eller tvärtom?','Efter ”eftersom” står orsaken. Före ”så” står orsaken. Kontrollera varje mening.'],
    'I Liams mening är det robotens stopp som gör att batteriet tar slut. Det är tvärtom. Amira och Hiba säger samma sak på två sätt.'),
  V('Elias har skrivit: ”Eftersom det var halt på den långa bron över ån.”\n\nElias säger: ”Den är lång, så det måste vara en hel mening.” Vad är bästa svaret?', 'Läsaren vet inte vad som hände.',
    [['Det finns inget verb i den.','Läs orden ett i taget. Vilket ord är ett verb?'],['Den har för många ord för en mening.','Finns det en gräns för hur många ord en mening får ha?']],
    ['Vad undrar du när du har läst Elias mening?','Sätt en punkt efter. Får du veta vad halkan ledde till?'],
    'Meningen är bara en bisats. Den ger en orsak men berättar inte till vad. Så här blir den hel: Eftersom det var halt på den långa bron över ån gick vi sakta.'),
  T('”Hiba räknade stjärnor tills molnen kom.”\n\nVilket ord gör att den andra satsen inte kan stå ensam?', 'tills', [],
    ['Vilka två satser är meningen byggd av?','Den andra satsen handlar om molnen. Ta bort ett ord, så att satsen kan stå ensam. Vilket tog du bort?'],
    '”Molnen kom” kan stå ensamt, men inte ”tills molnen kom”. Ordet ”tills” gör satsen till en bisats. Det finns alltså fler sådana ord än ”när” och ”om”.',
    'Inte riktigt. Leta upp satsen om molnen. Vilket ord kan du ta bort så att resten blir en hel mening?')
];

/* ---------- Del 2: Ord som ändrar form ---------- */
const F1 = [
  T('Skriv ordet som passar i luckan.\n\nett äpple – en hel korg med ___', 'äpplen', [],
    ['Är det ett eller flera i korgen?','Jämför: ett piano – flera pianon. Vad har kommit till i slutet?'],
    'Ett äpple – flera äpplen. Många ett-ord som slutar på en vokal får -n när det är flera.',
    'Inte riktigt. Det är flera i korgen. Jämför med: ett piano – flera pianon. Hur slutar ordet?'),
  V('Vilket ord passar i luckan?\n\nI går ___ vi pannkakor vid lägerelden.', 'åt',
    [['äter','Händer det nu eller har det redan hänt?'],['ätit','Det ordet behöver ”har” eller ”hade” framför sig. Finns det i meningen?']],
    ['När hände det? Vilka ord visar det?','Det har hänt, så verbet ska stå i dåtid. Finns det något ”har” i meningen?'],
    '”I går” visar att det är dåtid. Nutid: vi äter. Dåtid: vi åt. Med har: vi har ätit.', { instr:'Välj rätt ord.' }),
  V('Vilket ord passar i luckan?\n\nVid sjön står ett ___ tält.', 'grönt',
    [['grön','Så säger man om ett en-ord, som ”en grön båt”. Är det ”en tält” eller ”ett tält”?'],['gröna','Så säger man om flera, som ”två gröna båtar”. Hur många tält är det här?']],
    ['Vilket litet ord står före luckan?','Efter ”ett” slutar adjektivet ofta på t. Vilket ord gör det?'],
    'En grön båt, ett grönt tält, två gröna tält. Adjektivet följer ordet som det beskriver.', { instr:'Välj rätt ord.' }),
  T('Skriv verbet i dåtid.\n\nI dag biter hunden på ett ben.\nI går ___ den på en pinne.', 'bet', [],
    ['När händer det på rad två?','Några verb byter vokal i dåtid, som skriver – skrev. Vilken vokal får det här verbet?'],
    'Nutid: biter. Dåtid: bet. Med har: har bitit. Vokalen byts: i – e – i.',
    'Inte riktigt. Det här verbet byter vokal i dåtid, så som skriver – skrev. Hur blir det?'),
  V('Vilket ord passar i luckan?\n\nVar är ___? Jag lade den på bordet nyss.', 'nyckeln',
    [['nycklar','Läs den andra meningen. Handlar den om en eller flera?'],['nycklarna','Läs den andra meningen. Står det ”den” eller ”dem”?']],
    ['Är det en eller flera som är borta?','Titta på ordet ”den”. Pröva att byta ut ”den” mot ditt ord.'],
    '”Den” visar att det bara är en. En nyckel – nyckeln. Formen med -n på slutet betyder att vi vet vilken det gäller.', { instr:'Välj rätt ord.' }),
  N('Vilken mening berättar om något som redan har hänt?\n\n1. Maja ritar en drake på väggen.\n2. Maja vill rita en drake på väggen.\n3. Maja ritade en drake på väggen.', 3,
    [[1,'Händer det nu eller har det redan hänt? Vilken ändelse har verbet?'],[2,'Har Maja börjat rita, eller är det något Maja vill göra?']],
    ['I vilken mening är draken redan klar?','Jämför verben: ritar, rita, ritade. Vilken ändelse visar dåtid?'],
    '”Ritade” är dåtid. Många verb slutar på -ade i dåtid: ritade, hoppade, målade.'),
  V('Vilket ord passar i luckan?\n\nEn myra är ___ än en mus.', 'mindre',
    [['minst','Det ordet använder man om den som är minst av alla. Hur många djur jämförs här?'],['litet','Titta på ordet ”än”. Vilken form behövs när man jämför två?']],
    ['Hur många djur jämförs?','Vad heter det? Liten – ___ – minst. Det är formen i mitten du behöver.'],
    'Liten – mindre – minst. Före ”än” står formen som jämför två: mindre än.', { instr:'Välj rätt ord.' }),
  T('Skriv ordet som passar i luckan.\n\nen bok – en hel hylla med ___', 'böcker', [],
    ['Finns det en eller flera på hyllan?','Ordet får en ny vokal och slutar på -er. Det blir så här med hand också: händer.'],
    'En bok – flera böcker. Några ord byter vokal när det är flera. Sådana ord får man lära sig ett i taget.',
    'Inte riktigt. Vokalen o byts ut när det är flera. Vilken vokal blir det, och hur stavas slutet?'),
  V('Vilket ord ser likadant ut när det är flera?', 'ett får',
    [['en get','Pröva: tre … Vad händer i slutet av ordet?'],['en kalv','Pröva: tre … Vad händer i slutet av ordet?']],
    ['Vad säger du om det står tre av varje på ängen?','Säg ”en eller ett” och sedan ”tre” framför varje ord. Vilket ändras inte?'],
    'Ett får – tre får. En get – tre getter. En kalv – tre kalvar. Många ett-ord får ingen ändelse när det är flera.', { instr:'Välj rätt ord.' })
];

const F2 = [
  T('Skriv rätt form av verbet ”flyga”.\n\nBuren är tom! Fågeln har ___ ut genom fönstret.', 'flugit', [],
    ['Vilket litet ord står före luckan?','Efter ”har” slutar många verb på -it, som i ”har sprungit”. Vilken vokal får ”flyga”?'],
    'Nutid: flyger. Dåtid: flög. Med har: har flugit. Vokalen byts: y – ö – u.',
    'Inte riktigt. Formen efter ”har” behövs. Jämför: bjuda – har bjudit, sjunga – har sjungit. Hur blir ”flyga”?'),
  V('Vilken rad är rätt?', 'ett öga – ögat – ögon – ögonen',
    [['ett öga – ögat – ögor – ögorna','Titta på formen för flera. Vad har du två av i ansiktet?'],['en öga – ögan – ögon – ögonen','Titta på det första ordet. Heter det ”mitt öga” eller ”min öga”?']],
    ['Vilka former säger du när du pratar om ditt eget ansikte?','Kontrollera ett led i taget: ett eller två, och sedan slutet på varje ord.'],
    'Ett öga – ögat – två ögon – ögonen. Ordet ”öra” böjs på samma sätt: ett öra – örat – öron – öronen.', { instr:'Välj rätt rad.' }),
  N('Berättelsen står i dåtid, men en mening har hamnat i nutid. Vilken?\n\n1. Klockan ringde till rast.\n2. Vi rusade ut på skolgården.\n3. Då kommer en älg ut ur skogen.\n4. Älgen åt upp allt gräs vid målet.', 3,
    [[1,'”Ringde” är dåtid. Vilket verb visar att något händer nu?'],[2,'”Rusade” är dåtid. Vilket verb visar att något händer nu?'],[4,'”Åt” är dåtid. Vilket verb visar att något händer nu?']],
    ['Vilket ord är verbet i varje mening?','Pröva att sätta ”just nu” framför varje verb. Var passar det?'],
    '”Kommer” är nutid. I dåtid blir det: Då kom en älg ut ur skogen. Håll dig till samma tid, så hänger läsaren med.', { instr:'Hitta felet. Skriv numret.' }),
  T('Skriv rätt form av ordet ”mus”.\n\nI ladan bor en katt som är rädd för små ___.', 'möss', [],
    ['Är det en eller flera?','Ordet byter vokal, precis som en gås – två gäss. Hur blir ”mus”?'],
    'En mus – två möss. Vokalen byts från u till ö, och s-ljudet stavas med två s eftersom vokalen är kort.',
    'Inte riktigt. ”Små” visar att det är flera. Vokalen byts, och den nya vokalen är kort. Hur stavas det?'),
  V('Vilket ord passar i luckan?\n\nBron är gammal. Kyrkan är ___. Slottet är äldst av alla tre.', 'äldre',
    [['gamlare','Många ord får -are, men det här ordet byter form helt. Vad säger man om ett syskon som föddes före dig?'],['äldst','Vilken byggnad är äldst? Kan två vara det?']],
    ['Vad jämförs med vad?','Du behöver formen som passar före ”än”: Kyrkan är … än bron.'],
    'Gammal – äldre – äldst. De flesta adjektiv får -are och -ast, men några vanliga har egna former.', { instr:'Välj rätt ord.' }),
  V('Omar skriver: ”Jag drömde om ett snäll lejon.” Hur ska det vara?', 'ett snällt lejon',
    [['en snällt lejon','Heter det ”lejonen” eller ”lejonet” om ett enda? Vad säger det om en och ett?'],['ett snälla lejon','Den formen passar om flera: två snälla lejon. Hur många är det här?']],
    ['Är ”lejon” ett en-ord eller ett ett-ord?','Jämför med ”ett rött hus”. Vad händer med adjektivet efter ”ett”?'],
    'Det heter ett lejon. Då får adjektivet ett t på slutet: en snäll hund, ett snällt lejon, två snälla lejon.', { instr:'Välj rätt svar.' }),
  V('Du är osäker: heter det ”en bi” eller ”ett bi”?\n\nI en bok står det: ”Biet kröp in i blomman.” Vad i ordet ”biet” hjälper dig?', 'Slutet på ordet',
    [['Antalet bokstäver','Kan både en-ord och ett-ord vara korta? Titta på hur ordet är byggt.'],['Den stora bokstaven','Varför har ordet stor bokstav? Var i meningen står det?']],
    ['Vad har kommit till när ”bi” blir ”biet”?','Jämför: huset – ett hus, båten – en båt. Vad visar vilket det är?'],
    '”Biet” slutar på -et. Då heter det ett bi. Gäller det bara en, och ordet slutar på -en eller -n, heter det en: båten – en båt.'),
  T('Skriv verbet ”frysa” i dåtid.\n\nI söndags ___ jag om fötterna hela matchen.', 'frös', [],
    ['Hände det nu eller förut?','Verbet byter vokal och får ingen ändelse, precis som krypa – kröp.'],
    'Nutid: fryser. Dåtid: frös. Med har: har frusit. Samma mönster finns i kryper – kröp och flyger – flög.',
    'Inte riktigt. Tänk på krypa – kröp. Vad händer med vokalen i ”frysa”?'),
  V('”På bänken låg fem ägg. Plötsligt rullade ___ mot kanten.”\n\nVilket ord visar att det är de fem äggen vi nyss läste om?', 'äggen',
    [['ägget','Hur många ägg låg på bänken? Hur många betyder den formen?'],['ägg','Då kan det vara vilka ägg som helst. Vilken form visar att vi vet vilka det är?']],
    ['Hur många är det, och vet vi vilka de är?','Säg de fyra formerna i ordning: ett ägg, ägget, två … Vilken kommer sist?'],
    'Ett ägg – ägget – två ägg – äggen. Den sista formen betyder flera som vi redan känner till.', { instr:'Välj rätt ord.' })
];

const F3 = [
  V('Tänk dig att någon hittar på ett nytt verb: att plonka. ”I dag plonkar jag.”\n\nHur blir det troligen i dåtid?', 'I går plonkade jag.',
    [['I går plank jag.','Några gamla verb byter vokal. Hur gör vi med nya verb, som mejla och googla?'],['I går plonkar jag.','Vilken tid är ”plonkar”? Stämmer det med ”i går”?']],
    ['Hur böjs andra nya verb, till exempel ”mejla”?','I dag mejlar jag, i går mejlade jag. Vilken ändelse visar dåtid?'],
    'Nya verb får nästan alltid -ade i dåtid: mejlade, googlade, plonkade. Det är det vanligaste mönstret.', { instr:'Välj rätt mening.' }),
  N('Tre av verben böjs efter samma mönster. Vilket gör inte det?\n\n1. hoppar – hoppade\n2. målar – målade\n3. kastar – kastade\n4. dricker – drack', 4,
    [[1,'Vad händer i slutet av ordet i dåtid? Vilka fler verb gör likadant?'],[2,'Vad händer i slutet av ordet i dåtid? Vilka fler verb gör likadant?'],[3,'Vad händer i slutet av ordet i dåtid? Vilka fler verb gör likadant?']],
    ['Vad är det som ändras från nutid till dåtid i varje par?','Jämför både vokalerna och ändelserna.'],
    'Hoppa, måla och kasta får -ade i dåtid. ”Dricka” byter vokal i stället: dricker – drack – har druckit.'),
  V('ett tåg – två tåg\nett berg – två berg\nett horn – två horn\nett piano – två pianon\n\nVilken regel stämmer med alla fyra raderna?', 'Slutar ett-ordet på vokal får det -n.',
    [['Inget ett-ord ändras när det blir flera.','Pröva regeln på varje rad. Vad händer på den sista?'],['Långa ord ändras inte när det blir flera.','Vilket av orden är längst? Vad händer med det?']],
    ['Vad skiljer ”piano” från de andra orden?','Titta på den sista bokstaven i varje ord. Pröva sedan reglerna rad för rad.'],
    'Tåg, berg och horn slutar på konsonant och ser likadana ut. Piano slutar på vokal och får -n, precis som ett äpple – två äpplen. Några ord följer inte regeln, till exempel ett bageri – två bagerier.', { instr:'Välj rätt regel.' }),
  T('Skriv rätt form av ordet ”liten”.\n\nI trädet satt en liten fågel i ett litet bo och matade tre ___ ungar.', 'små', [],
    ['Hur många ungar är det?','Ordet byter form helt när det är flera. Vad är motsatsen till ”tre stora ungar”?'],
    'En liten fågel, ett litet bo, tre små ungar. ”Liten” är speciellt, för det har ett helt eget ord för flera.',
    'Inte riktigt. Säg motsatsen till ”tre stora ungar”. Vilket ord använder du?'),
  V('”När vi kom till perrongen hade tåget gått.”\n\nI vilken ordning hände det?', 'Tåget gick innan vi kom.',
    [['Vi kom innan tåget gick.','Hann de med tåget? Vad visar ”hade gått”?'],['Tåget gick just när vi kom.','Jämför: ”När vi kom gick tåget.” Vad ändras med ”hade gått”?']],
    ['Stod tåget kvar när de kom fram?','Formen med ”hade” berättar om något som var klart redan före något annat i dåtid.'],
    '”Hade gått” visar att det redan var klart när de kom. Med verbets form kan du berätta vad som hände först.'),
  N('I en av meningarna har adjektivet fått fel form. Vilken?\n\n1. De största fiskarna simmade längst ner.\n2. Den minsta fisken gömde sig bakom en sten.\n3. Sköldpaddan var mest störst i hela dammen.\n4. Grodan var snabbare än alla andra.', 3,
    [[1,'”De största fiskarna” följer mönstret stor – större – störst. Vilken mening säger samma sak två gånger?'],[2,'”Den minsta fisken” följer mönstret liten – mindre – minst. Vilken mening säger samma sak två gånger?'],[4,'”Snabbare än” jämför två. Det stämmer. Vilken mening säger samma sak två gånger?']],
    ['Vilket ord beskriver djuret i varje mening?','Säg de tre formerna för varje adjektiv. Finns det något ord som inte behövs?'],
    '”Störst” betyder redan mest av alla. Det räcker med: Sköldpaddan var störst i hela dammen.', { instr:'Hitta felet. Skriv numret.' }),
  N('Titta noga på ordens former.\n\n”De gröna äpplena var surare än det röda.”\n\nHur många röda äpplen handlar meningen om?', 1,
    [[2,'Titta på det lilla ordet före ”röda”. Vad hade det stått om det var två?'],[0,'Läs slutet av meningen igen. Vad jämförs de gröna äpplena med?']],
    ['Vilket litet ord står före ”gröna”, och vilket står före ”röda”?','Pröva att säga hela ordet efter ”röda”. Blir det äpplet eller äpplena?'],
    '”Det röda” betyder det röda äpplet, alltså ett enda. Om det var flera hade det stått ”de röda”.', { instr:'Skriv svaret som ett tal.' }),
  V('”Ali bär in lådan, sätter sig och dricker vatten.”\n\nVilken mening är rätt skriven i dåtid?', 'Ali bar in lådan, satte sig och drack vatten.',
    [['Ali bar in lådan, satt sig och drack vatten.','Kontrollera ett verb i taget. Vad heter ”sätter” i dåtid?'],['Ali bärde in lådan, satte sig och drack vatten.','Kontrollera ett verb i taget. Vad heter ”bär” i dåtid?']],
    ['Vilka tre verb finns i meningen?','Säg ”i går” före varje verb. Tänk på att sitta och sätta är två olika verb.'],
    'Bär – bar, sätter – satte, dricker – drack. ”Satt” kommer av sitta: Ali sitter – Ali satt.', { instr:'Välj rätt mening.' }),
  V('I en bok står det: ”Kajorna skränade.”\n\nAnta att du inte kan något av orden. Vad kan du ändå se på formerna?', 'Det är flera, och det har redan hänt.',
    [['Det är en enda, och det har redan hänt.','Jämför: flickan – flickorna. Vad visar slutet -orna?'],['Det är flera, och det händer just nu.','Jämför: hoppar – hoppade. Vad visar slutet -ade?']],
    ['Vilka ändelser har de två orden?','Jämför med ord du kan: ”Flickorna ropade.” Vad berättar -orna och -ade?'],
    'Ändelsen -orna visar flera, och -ade visar dåtid. Så kan du förstå en del av en mening även när orden är nya. Kajor är fåglar, och skräna betyder att skrika och föra oväsen.')
];

omrade({ arskurs:'5', amne:'svenska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'svenska-ak5-huvudsats-bisats', spar:1, uppgift:H1[0] },
    { del:'svenska-ak5-ord-som-andrar-form', spar:1, uppgift:F1[2] },
    { del:'svenska-ak5-huvudsats-bisats', spar:2, uppgift:H2[1] },
    { del:'svenska-ak5-ord-som-andrar-form', spar:2, uppgift:F2[0] },
    { del:'svenska-ak5-ord-som-andrar-form', spar:2, uppgift:F2[4] },
    { del:'svenska-ak5-huvudsats-bisats', spar:3, uppgift:H3[2] },
    { del:'svenska-ak5-ord-som-andrar-form', spar:3, uppgift:F3[7] }
  ],
  delar:{
'svenska-ak5-huvudsats-bisats': {
  titel:'Huvudsats och bisats',
  forklaring:[
    'En [[sats]] är ord som hör ihop kring ett [[verb]]. ”Hunden skäller” är en sats. En mening kan ha en eller flera satser.',
    'En [[huvudsats]] kan stå ensam: Vi gick in. En [[bisats]] kan inte stå ensam: när det regnade. Den hör ihop med en annan sats och börjar ofta med när, om, eftersom, medan, att eller som.',
    'Pröva så här: Sätt en punkt efter satsen. Är den färdig? Du kan också sätta in ordet ”inte”. I en bisats brukar ”inte” stå före verbet: om jag inte hinner. I en huvudsats står det efter: Jag hinner inte.',
    'Bisatsen kan stå först. Då kommer verbet direkt efter den: När det regnade gick vi in. Två huvudsatser kan du binda ihop med och, men eller så.'
  ],
  exempel:{ titel:'Exempel: Laga en mening som inte är färdig', steg:[
    'Texten är: ”Vi fick springa. Eftersom bussen redan stod där.”',
    'Kan ”Vi fick springa” stå ensamt? Ja, det är en huvudsats.',
    'Kan ”Eftersom bussen redan stod där” stå ensamt? Nej, det är en bisats.',
    'Sätt ihop dem: Vi fick springa eftersom bussen redan stod där.'] },
  ord:{
    'sats':'Ord som hör ihop kring ett verb, till exempel: hunden skäller.',
    'verb':'Ord för vad någon gör eller vad som händer, till exempel springer och regnar.',
    'huvudsats':'En sats som kan stå ensam som en hel mening.',
    'bisats':'En sats som inte kan stå ensam. Den hör ihop med en annan sats.'
  },
  antal:8,
  spar:{ 1:H1, 2:H2, 3:H3 },
  skriv:{
    uppgift:'Skriv om en dag när vädret ändrade planerna. Det kan ha hänt på riktigt, eller så hittar du på. Skriv 4–7 meningar. Använd minst två bisatser, och låt en av dem stå först i sin mening.',
    checklista:['Finns det minst två bisatser, till exempel med när, om eller eftersom?','Börjar minst en mening med en bisats?','Sitter varje bisats ihop med en huvudsats?','Har varje mening stor bokstav och punkt?'],
    exempel:'Vi skulle ha picknick i parken. När vi hade dukat klart …',
    modell:{
      1:'Vi skulle cykla till badet. När vi kom ut på gården började det hagla. Vi sprang in igen eftersom haglen gjorde ont. Till slut badade jag i badkaret i stället.',
      2:'I somras skulle min kusin och jag sova i tält på gården. När vi hade krupit ner i sovsäckarna började det blåsa. Vi höll i tältduken medan regnet smattrade. Efter en stund gav vi upp och sprang in. Eftersom sovsäckarna var blöta fick vi låna varsin filt. Vi somnade på golvet i vardagsrummet.',
      3:'Klassen hade längtat efter pulkadagen i flera veckor. När jag vaknade den morgonen droppade det från taket. Snön som hade legat så fint i backen var nästan borta. Eftersom ingen kunde åka pulka fick vi hitta på något annat. Amira föreslog att vi skulle bygga båtar av bark. Medan smältvattnet rann över skolgården seglade våra båtar i kapp. Min båt välte direkt, men det blev ändå vinterns roligaste dag.'
    }
  }
},
'svenska-ak5-ord-som-andrar-form': {
  titel:'Ord som ändrar form',
  forklaring:[
    'Många ord ändrar form så att de passar i meningen. [[Substantiv|substantiv]] har ofta fyra former: ett äpple – äpplet – två äpplen – äpplena.',
    '[[Verb|verb]] visar när något händer. [[Nutid|nutid]]: jag springer. [[Dåtid|dåtid]]: jag sprang. Efter har och hade: jag har sprungit.',
    '[[Adjektiv|adjektiv]] följer ordet de beskriver: en röd båt, ett rött hus, två röda hus. De kan också jämföra: stor – större – störst.',
    'Är du osäker? Titta på orden runt omkring, till exempel ett, flera, i går och har. Lär dig nya ord som en hel rad: skriver – skrev – har skrivit. Då får du med alla former på en gång.'
  ],
  exempel:{ titel:'Exempel: Hitta rätt form', steg:[
    'Meningen är: ”I går ___ vi tre sånger.” Verbet är ”sjunga”.',
    'Leta efter ord som hjälper. ”I går” visar att det är dåtid.',
    'Säg hela raden: sjunger – sjöng – har sjungit.',
    'Det finns inget ”har” i meningen. Då blir det: I går sjöng vi tre sånger.'] },
  ord:{
    'substantiv':'Namn på saker, djur, personer och platser. Du kan ofta sätta en eller ett framför.',
    'verb':'Ord för vad någon gör eller vad som händer.',
    'adjektiv':'Ord som säger hur något är, till exempel röd eller snabb.',
    'nutid':'Formen som visar att det händer nu, till exempel hoppar.',
    'dåtid':'Formen som visar att det redan har hänt, till exempel hoppade.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 }
}
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
