/* ==========================================================
   ELEVGUIDEN – SVENSKA ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: lasa-och-skriva === */
/* === OMRÅDE: lasa-och-skriva === */
/* Alla berättelser är egna. Fakta om ekorren, tornseglaren och kardborrebandet är kontrollerade 2026-12-23. */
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

/* ---------- Del 1: Läsdetektiven (svenska-ak4-forutspa-fraga) ---------- */
const EK = FIG.lastext('Ekorren i trädet', [
  'Ekorren bor i skogar och parker. Den kan bygga ett runt bo av kvistar. Boet ligger ofta högt upp i ett träd.',
  'På hösten gömmer ekorren nötter och kottar. Den äter av maten på vintern.',
  'Ekorren sover inte hela vintern. Men när vädret är dåligt kan den stanna i boet i flera dagar.']);
const KB = FIG.lastext('En promenad som blev en uppfinning', [
  'En dag på 1940-talet var George de Mestral ute med sin hund. Han var ingenjör och bodde i Schweiz. När de kom hem satt det kardborrar i hundens päls.',
  'George undrade varför de satt så hårt. Han tittade på dem i ett mikroskop. Då såg han massor av små krokar.',
  'Krokarna gav George en idé. Han ville göra ett band som fastnar på samma sätt. Det tog många år innan bandet fungerade bra.',
  'I dag finns kardborreband på skor, jackor och väskor.']);
const TS = FIG.lastext('Fågeln som sällan landar', [
  'Tornseglaren är en mörk fågel med långa, smala vingar. Den kommer till Sverige i maj. Många bygger bo under takpannor.',
  'Efter sommaren flyger fåglarna till Afrika. Forskare i Lund undrade hur ofta de vilar på vägen. De satte små mätare på några fåglar.',
  'Mätarna gav svar. Fåglarna var i luften nästan hela tiden i tio månader. Några av dem landade inte en enda gång.',
  'Tornseglaren äter insekter som den fångar när den flyger. Forskarna tror att den också sover i luften. Exakt hur det går till vet de inte.']);

const F1 = [
  V('Rubriken är ”Så bygger myran sin stack”. Vilken gissning passar bäst?', 'Hur en myrstack blir till',
    [['Hur man ritar en myra','Står det något om att rita i rubriken? Vad gör myran där?'],['Hur myror klarar vintern i stacken','Nämner rubriken vintern? Vad gör myran där?']],
    ['Vad gör myran i rubriken?','Leta efter ett ord som säger vad någon gör.'],
    'Rubriken säger att myran bygger sin stack. Därför kan vi vänta oss att få veta hur det går till.'),
  V('Rubriken är ”Våren hos räven”. Bilden visar en räv med tre små ungar. Vad handlar texten troligen om?', 'Hur ungarna har det på våren',
    [['Hur räven jagar i djup snö','Vilken årstid står i rubriken?'],['Hur man tar fina foton av djur','Vilka ser du på bilden? Vad säger rubriken om dem?']],
    ['Vad ser du på bilden? Vilken årstid nämns?','En bra gissning passar till både rubriken och bilden.'],
    'Rubriken nämner våren och bilden visar ungar. Gissningen passar till båda.'),
  T('Omar undrar något. Svaret är: ”I skogar och parker.” Vilket frågeord saknas? ”___ bor ekorren?”', 'var', [],
    ['Är svaret en tid, en person eller en plats?','Tänk på frågeorden vem, vad, när och var. Vilket frågar efter en plats?'],
    'Skogar och parker är platser. Frågeordet för en plats är ”var”.', 'Svaret är en plats. Vilket frågeord hör till en plats?', { instr:'Skriv ett frågeord.' }),
  V('Var ligger ekorrens bo ofta?', 'Högt upp i ett träd',
    [['Under en stor sten','Nämns någon sten i texten? Vad står det om boet?'],['I en grop i marken','Titta på textens rubrik. Vad står det om boet?']],
    ['I vilket stycke står det om boet?','Leta efter ordet ”bo” i början av texten.'],
    'I det första stycket står det att boet ofta ligger högt upp i ett träd.', { figure:EK }),
  M('Hiba frågar: ”Vad gömmer ekorren på hösten?” Vilken mening svarar på frågan?', 3,
    [[1,'Den meningen säger var ekorren bor. Vilken mening handlar om att gömma något?'],[2,'Den meningen säger vad boet är gjort av. Vilken mening handlar om att gömma något?'],[4,'Den meningen handlar om vintern. Vilken årstid frågar Hiba om?']],
    ['Vilka viktiga ord finns i Hibas fråga?','Leta efter samma ord i meningarna.'],
    'Mening 3 har orden ”på hösten” och ”gömmer”. Där står svaret: nötter och kottar.',
    { figure:RADER('Ekorren bor i skogar och parker.','Boet är byggt av kvistar.','På hösten gömmer ekorren nötter och kottar.','Den äter av maten på vintern.') }),
  V('Vilken fråga svarar texten om ekorren inte på?', 'Hur många ungar får ekorren?',
    [['Vad kan boet vara byggt av?','Läs om boet i det första stycket. Får du svar?'],['Vad gömmer ekorren på hösten?','Läs det andra stycket. Får du svar?']],
    ['Vilka frågor kan du hitta svar på i texten?','Pröva en fråga i taget. Leta efter frågans ord i texten.'],
    'Texten berättar om boet och om maten. Den säger inget om ungar.', { figure:EK }),
  O('Hur arbetar en läsdetektiv? Ordna stegen.', ['Jag läser texten och ställer frågor.','Jag tittar på rubriken och bilden.','Jag jämför med min gissning.'], 'BAC',
    ['Vad kan du göra innan du har läst något?','Tänk före, under och efter läsningen.'],
    'Först tittar du på rubriken och bilden (B). Sedan läser du och frågar (A). Sist jämför du (C).', 'Vad gör du före, under och efter läsningen?'),
  V('Före läsningen trodde Omar att ekorren sover hela vintern. Vad märker Omar när texten är läst?', 'Texten säger något annat.',
    [['Texten säger samma sak.','Vad står det om vintern i det sista stycket?'],['Texten säger inget om vintern.','Leta efter ordet ”vintern”. I vilka stycken finns det?']],
    ['Vad står det om ekorrens vinter?','Läs det sista stycket. Jämför det med Omars gissning.'],
    'Det står att ekorren inte sover hela vintern. Omar får ändra sin gissning, och det är så man lär sig nytt.', { figure:EK }),
  V('Din gissning stämde inte med faktatexten. Vad gör en läsdetektiv då?', 'Ändrar sin gissning efter det som står',
    [['Slutar att gissa före läsningen','En gissning får vara fel. Vad kan du ha den till?'],['Hoppar över det i texten som inte stämde','Där finns något nytt att lära. Vad kan du göra med gissningen?']],
    ['Är det farligt att gissa fel?','Du vet mer efter läsningen än före. Hur kan du använda det?'],
    'En gissning behöver inte vara rätt. Du jämför den med texten och ändrar det som inte stämde.')
];

const F2 = [
  V('Rubriken är ”En promenad som blev en uppfinning”. Bilden visar en hund. Vilken gissning har bäst stöd?', 'Någon får en idé på en hundpromenad.',
    [['Någon lär sin hund att gå fint i koppel.','Hunden finns med på bilden. Vilket ord i rubriken har du inte använt än?'],['Någon uppfinner något hemma i sitt kök.','En uppfinning nämns i rubriken. Vilket ord har du inte använt än?']],
    ['Vilka två viktiga ord finns i rubriken?','Gissningen ska passa till båda orden och till bilden.'],
    'Gissningen använder promenaden, uppfinningen och hunden. Därför har den bäst stöd.'),
  V('George ställde en fråga. Vad undrade han om kardborrarna?', 'Varför sitter de så hårt?',
    [['Hur gamla kan de bli?','Står det något om ålder? Vad märkte George i hundens päls?'],['Vilka djur äter dem?','Står det något om att äta? Vad märkte George i hundens päls?']],
    ['Vad gjorde George nyfiken?','Leta efter ordet ”undrade”.'],
    'George undrade varför kardborrarna satt så hårt. Frågan ledde till en uppfinning.', { figure:KB }),
  T('Vad använde George för att se de små krokarna?', 'mikroskop', ['ett mikroskop','mikroskopet','i ett mikroskop'],
    ['Krokarna är små. Vad behöver man för att se dem?','Läs det andra stycket.'],
    'I det andra stycket står det att George tittade i ett mikroskop.', 'Leta i det andra stycket. Vad tittade George i?', { figure:KB }),
  M('Du undrar: ”Gick det snabbt att göra bandet?” I vilket stycke finns svaret?', 3,
    [[1,'Det stycket berättar om promenaden. Var står det om bandet?'],[2,'Det stycket berättar om krokarna. Var står det hur lång tid något tog?'],[4,'Det stycket berättar om i dag. Var står det hur lång tid arbetet tog?']],
    ['Vilket ord i texten kan ha med tid att göra?','Läs den första meningen i varje stycke. Var börjar George med bandet?'],
    'I stycke 3 står det att det tog många år innan bandet fungerade bra.', { figure:KB, instr:'Skriv styckets nummer.' }),
  V('Vilken fråga måste du leta svar på i en annan text?', 'Vilken färg hade det första bandet?',
    [['Vad satt i hundens päls?','Läs det första stycket. Finns svaret där?'],['Var finns kardborreband i dag?','Läs det sista stycket. Finns svaret där?']],
    ['Vilka frågor kan den här texten svara på?','Pröva en fråga i taget och leta i texten.'],
    'Texten berättar inte om någon färg. De andra två frågorna får svar.', { figure:KB }),
  V('Du läser: ”Det blir mörkt. Fladdermusen vaknar. Nu är den hungrig.” Vad handlar nästa stycke troligen om?', 'Hur fladdermusen hittar mat',
    [['Hur fladdermusen somnar','Har fladdermusen sovit klart? Vad behöver den nu?'],['Hur fladdermusen får ungar','Nämns ungar här? Vad behöver fladdermusen nu?']],
    ['Vad får du veta i den sista meningen?','Tänk på vad du själv gör när du är hungrig.'],
    'Fladdermusen är hungrig. Då är det troligt att texten fortsätter med maten. Man kan förutspå mitt i en text också.'),
  V('En text om fyrar har tre mellanrubriker. Du undrar vem som skötte fyren förr. Var letar du först?', 'Under ”Att arbeta i en fyr”',
    [['Under ”Så långt når ljuset”','Vad handlar det stycket troligen om? Du söker en person.'],['Under ”Så målas en fyr”','Vad handlar det stycket troligen om? Du söker någon som skötte fyren.']],
    ['Vad betyder det att sköta något?','Vilken mellanrubrik handlar om människor och deras jobb?'],
    'Att sköta fyren var ett arbete. Mellanrubrikerna hjälper dig att förutspå var svaret finns.'),
  O('I vilken ordning får frågorna svar i texten?', ['Var används bandet i dag?','Vad fastnade i pälsen?','Vad syntes i mikroskopet?'], 'BCA',
    ['Vilken fråga får svar redan i första stycket?','Leta upp svaret på varje fråga. Se vilket stycke det står i.'],
    'Pälsen nämns i stycke 1 (B), mikroskopet i stycke 2 (C) och bandet i dag i stycke 4 (A).', 'Leta upp svaren ett i taget. Vilket står först i texten?', KB),
  V('Svaret i texten är: ”För att de har små krokar.” Vilken fråga hör ihop med svaret?', 'Varför fastnar kardborrar?',
    [['När är kardborrar mogna?','”När” frågar efter en tid. Vad ger svaret i stället?'],['Var kan kardborrar växa?','”Var” frågar efter en plats. Vad ger svaret i stället?']],
    ['Vad berättar svaret: en tid, en plats eller en orsak?','Svaret börjar med ”För att”. Vilket frågeord passar till det?'],
    '”För att” ger en orsak. Frågeordet för orsaker är ”varför”.')
];

const F3 = [
  V('Rubriken är ”Fågeln som sällan landar”. Sara gissar: ”Fågeln kan inte flyga.” Varför har gissningen dåligt stöd?', 'Den som sällan landar är mest i luften.',
    [['En rubrik säger aldrig vad en text handlar om.','Rubriken brukar hjälpa läsaren. Vad betyder ”sällan landar”?'],['En gissning måste vara rätt från början.','Man får gissa fel. Vad betyder ”sällan landar”?']],
    ['Var är en fågel när den inte har landat?','Jämför orden ”sällan landar” med orden ”kan inte flyga”.'],
    'För att landa måste man först flyga. Rubriken pekar alltså på en fågel som flyger mycket.'),
  V('Vilken fråga kan du få svar på i texten om tornseglaren?', 'Var bygger många tornseglare bo?',
    [['Hur många ägg lägger tornseglaren?','Leta efter ordet ”ägg”. Vad säger texten om boet?'],['Hur länge lever en tornseglare?','Tio månader handlar om något annat. Vad mätte forskarna?']],
    ['Vilka ord i frågorna finns också i texten?','Leta efter ägg, bo och ålder. Vad hittar du?'],
    'I det första stycket står det att många bygger bo under takpannor. Ägg och ålder nämns inte.', { figure:TS }),
  V('Vad är forskarna inte säkra på?', 'Hur fågeln sover i luften',
    [['Vad fågeln äter när den flyger','Läs det sista stycket. Står det rakt ut vad den äter?'],['Hur länge fågeln är i luften','Vad visade mätarna? Var står det att något är oklart?']],
    ['Vilka ord visar att någon inte är säker?','Leta efter ”tror” och ”vet de inte”.'],
    'Det står att forskarna tror att den sover i luften, men att de inte vet exakt hur. En faktatext kan också visa vad vi inte vet.', { figure:TS }),
  V('Varför behöver tornseglaren inte landa för att äta? Läs mellan raderna.', 'Maten finns uppe i luften.',
    [['Den äter sig mätt i Sverige först.','Hur länge är fågeln i luften? När fångar den maten?'],['Den bär med sig mat från boet.','Står det något om att bära mat? När fångar den maten?']],
    ['Vad äter fågeln, och var finns det?','Läs om insekterna i det sista stycket.'],
    'Fågeln fångar insekter medan den flyger. Då kan den äta utan att landa.', { figure:TS }),
  M('Hur tog forskarna reda på hur länge fåglarna flyger? I vilket stycke står det vad de gjorde?', 2,
    [[1,'Det stycket beskriver fågeln. Var nämns forskarna första gången?'],[3,'Där står resultatet. Var står det vad forskarna gjorde först?'],[4,'Där står vad forskarna tror. Var står det vad de gjorde?']],
    ['Vad behövde forskarna fästa på fåglarna?','Skilj på vad forskarna gjorde och vad de fick veta.'],
    'I stycke 2 står det att de satte små mätare på några fåglar. Resultatet kommer i stycke 3.', { figure:TS, instr:'Skriv styckets nummer.' }),
  V('Du undrar hur mycket en tornseglare väger. Texten svarar inte. Var letar du helst?', 'I en faktabok om fåglar',
    [['I en saga där en fågel kan tala','En saga är påhittad. Var finns säkra fakta?'],['I en annan faktatext om flygplan','Den har fakta, men om vad? Var finns fakta om fåglar?']],
    ['Vad är det du söker fakta om?','Källan ska ha fakta, och den ska handla om rätt sak.'],
    'En faktabok om fåglar har både fakta och rätt ämne.'),
  O('Så läste Elias en faktatext. Ordna det som hände.', ['Elias ser att gissningen stämde.','Elias läser rubriken ”Livet i djuphavet”.','Elias läser att en del fiskar där kan lysa.','Elias gissar att texten handlar om djur.'], 'BDCA',
    ['Vad behöver Elias se innan det går att gissa?','Tänk rubrik, gissning, läsning och jämförelse.'],
    'Elias läser rubriken (B), gissar (D), läser texten (C) och jämför sist (A).', 'Vad kan Elias göra före läsningen, och vad går bara att göra efter?'),
  V('Rubriken är ”Vulkanen vaknar”. Bilden visar rök över ett berg. Vems gissning har stöd i både rubriken och bilden?', 'Hiba: Vulkanen kan få ett utbrott.',
    [['Noah: Skogen på berget brinner.','Röken passar till bilden. Passar gissningen till rubriken också?'],['Maja: Berget är högst i världen.','Berget finns på bilden. Vad säger rubriken om berget?']],
    ['Vad kan det betyda att en vulkan vaknar?','Pröva varje gissning två gånger: mot rubriken och mot bilden.'],
    '”Vaknar” och röken pekar åt samma håll: något händer i vulkanen.'),
  V('Vilken mellanrubrik passar bäst till det sista stycket?', 'Mat och sömn i luften',
    [['Den långa resan till Afrika','Vilket stycke berättar om resan? Vad tar det sista stycket upp?'],['Ett bo under takpannorna','Vilket stycke berättar om boet? Vad tar det sista stycket upp?']],
    ['Vilka två saker handlar det sista stycket om?','En bra mellanrubrik hjälper läsaren att förutspå hela stycket.'],
    'Stycket handlar om att fågeln äter och sover när den flyger.', { figure:TS, instr:'Välj en mellanrubrik.' })
];

/* ---------- Del 2: Början, problem, lösning (svenska-ak4-berattelse-skrivplan) ---------- */
const DRAKE = FIG.lastext('Draken', [
  'Hiba och Elias flög drake på ängen. Plötsligt gick snöret av, och draken fastnade högt upp i ett träd.',
  'Elias hoppade men nådde inte. Då tog vinden tag i draken. Den lossnade och dök mot en stor lerpöl!',
  'Hiba sprang och fångade den precis i tid. De knöt ihop snöret och flög igen.']);
const NALLE = FIG.lastext('Bruno är borta', [
  'På lördagen var det loppis på skolan. Sara sålde gamla leksaker ur en brun låda. Bredvid lådan låg Saras väska.',
  'Vid lunch letade Sara efter sin nalle Bruno i väskan. Den var tom! Hade Bruno hamnat bland leksakerna?',
  'Då såg Sara en liten pojke på väg mot utgången. Han bar på en påse. Ett brunt öra stack upp!',
  'Sara sprang fram och förklarade. Pojken tittade länge på nallen. Sedan räckte han över den och fick en tygräv i stället.',
  'På kvällen satt Bruno i fönstret igen.']);
const LJUD = FIG.lastext('Knack, knack', [
  'Knack, knack, knack! Omar satte sig upp i sängen. Där var ljudet igen!',
  'Kvällen före hade allt varit tyst. Omar och lillasyster Lina hade lagt nötter på fönsterblecket. Sedan hade de somnat.',
  'Nu var klockan sex på morgonen. Lina vaknade också.',
  '– Det är någon i väggen, viskade Lina.',
  'Omar drog sakta upp rullgardinen. Hjärtat slog hårt. Ljuset föll in, och knackandet slutade.',
  'På fönsterblecket stod en liten fågel med en nöt i näbben. Den tittade på dem och knackade vidare.',
  '– En frukostgäst! skrattade Lina.']);
const DEL = { instr:'Välj rätt del av berättelsen.' };

const B1 = [
  V('”Det var tisdag. Noah satt i skolans bibliotek och läste.” Vilken del av en berättelse är det?', 'Början',
    [['Problem','Har något gått fel än? Vad får vi veta om vem och var?'],['Lösning','Finns det något att lösa än? Vad får vi veta om vem och var?']],
    ['Vad får du veta: vem, var, när eller vad som går fel?','Tänk på var i en berättelse man brukar få veta vem den handlar om.'],
    'Vi får veta vem (Noah), var (biblioteket) och när (tisdag). Det hör till början.', DEL),
  V('Vilket är problemet i berättelsen om draken?', 'Draken fastnar i ett träd.',
    [['Det finns en lerpöl på ängen.','Var hamnar draken när snöret går av?'],['Hiba springer efter draken.','Hiba försöker hjälpa till. Vad var det som gick fel?']],
    ['Vad är det som går fel?','Leta efter ordet ”Plötsligt”. Vad händer sedan?'],
    'Snöret går av och draken fastnar. Det är problemet som barnen måste lösa.', { figure:DRAKE }),
  V('Hur blir draken räddad?', 'Hiba fångar den i luften.',
    [['Elias klättrar upp och hämtar den.','Vad gör Elias i texten: klättrar eller hoppar?'],['En vuxen kommer med en stege.','Finns det någon vuxen i texten? Vem springer?']],
    ['Vad händer när draken dyker mot lerpölen?','Läs det sista stycket.'],
    'Hiba springer och fångar draken innan den landar i lerpölen. Det är lösningen.', { figure:DRAKE }),
  O('Ordna händelserna till en berättelse: början, problem, lösning.', ['Sara kom hem från skolan.','Sara hittade nyckeln i jackans foder.','Nyckeln låg inte i fickan.'], 'ACB',
    ['Var får vi veta vem det handlar om?','Vad måste hända innan en nyckel kan bli hittad?'],
    'Först kommer Sara hem (A). Sedan är nyckeln borta (C). Till slut hittas den i fodret (B).', 'Vilken mening är problemet, och vilken är lösningen?'),
  T('En skrivplan har fem delar: början – problem – höjdpunkt – ___ – slut. Vilken del saknas?', 'lösning', ['lösningen','en lösning'],
    ['Vad händer med problemet efter höjdpunkten?','Vad vill läsaren veta när det är som mest spännande?'],
    'Efter höjdpunkten kommer lösningen. Då ordnar sig problemet.', 'Titta på ordningen. Vad behöver hända med problemet före slutet?'),
  M('I vilken mening börjar problemet?', 3,
    [[1,'Där får vi veta vem och var. Går något fel?'],[2,'Där får vi veta när. Går något fel?'],[4,'Där får vi veta hur vädret är. Går något fel?']],
    ['Vilken mening berättar om något som går fel?','Fundera på vilken mening som gör att Omar måste göra något.'],
    'I mening 3 går väskan sönder. Då måste Omar göra något.',
    { figure:RADER('Omar var på väg till skolan.','Det var fredag morgon.','Plötsligt gick väskan sönder.','Solen sken på taken.') }),
  V('Du gör en skrivplan. Vilka stödord passar i rutan Början?', 'Maja, stranden, en lördag',
    [['hunden försvinner i dimman','Går något fel där? I vilken ruta hör det hemma?'],['hittar hunden, alla glada','Är problemet löst där? I vilken ruta hör det hemma?']],
    ['Vad ska läsaren få veta i början?','Leta efter stödord för vem, var och när.'],
    'Början berättar vem (Maja), var (stranden) och när (en lördag).'),
  V('Berättelsen börjar: ”Liam skulle spela piano på festen.” Vilken mening ger berättelsen ett problem?', 'Noterna låg kvar på bussen.',
    [['Festen började klockan sex.','Där får vi veta tiden. Vad kan gå fel för Liam?'],['Pianot var svart och blankt.','Där får vi veta hur pianot ser ut. Vad kan gå fel för Liam?']],
    ['Vad behöver Liam för att kunna spela?','Ett problem gör att personen måste göra något.'],
    'Utan noterna blir det knepigt att spela. Nu vill läsaren veta hur det går.'),
  V('”Amiras katt var borta hela dagen. På kvällen hittade Amira den i garderoben.” Vilket slut passar?', 'Nu tittar Amira alltid i garderoben först.',
    [['Amira letade efter katten under sängen.','Är katten fortfarande borta? Vad kan hända när allt är löst?'],['Katten smet in i garderoben på morgonen.','När hände det: före eller efter att katten hittades?']],
    ['Är problemet löst när slutet kommer?','Slutet berättar hur det blev efteråt.'],
    'Katten är hittad. Slutet visar vad Amira har lärt sig av det.')
];

const B2 = [
  V('Vilket är problemet i berättelsen om Sara?', 'Saras nalle Bruno är försvunnen.',
    [['Ingen köper leksakerna.','Står det att ingen köper något? Vad letar Sara efter?'],['Sara har glömt sin lunch.','Står det något om mat? Vad letar Sara efter?']],
    ['Vad är det som går fel för Sara?','Läs vad som händer vid lunch.'],
    'Bruno ligger inte i väskan. Det är problemet som driver berättelsen.', { figure:NALLE }),
  V('Var är berättelsen om Bruno som mest spännande?', 'När ett öra sticker upp ur påsen',
    [['När loppisen börjar på lördagen','Har något gått fel då? När undrar läsaren mest hur det ska gå?'],['När Bruno sitter i fönstret igen','Är problemet löst då? När undrar läsaren mest hur det ska gå?']],
    ['När vill du som mest veta vad som händer sedan?','Höjdpunkten kommer precis före lösningen.'],
    'Bruno är på väg ut genom dörren. Hinner Sara fram? Det är höjdpunkten.', { figure:NALLE }),
  M('I vilket stycke löses problemet?', 4,
    [[2,'Där börjar problemet. När får Sara tillbaka Bruno?'],[3,'Där är det som mest spännande. När får Sara tillbaka Bruno?'],[5,'Där får vi veta hur det blev efteråt. När fick Sara tillbaka Bruno?'],[1,'Där får vi veta vem och var. När får Sara tillbaka Bruno?']],
    ['Vad måste hända för att Saras problem ska vara löst?','Lösningen kommer efter höjdpunkten men före slutet.'],
    'I stycke 4 räcker pojken över nallen. Stycke 5 är slutet.', { figure:NALLE, instr:'Skriv styckets nummer.' }),
  O('Ordna meningarna till en berättelse.', ['Till slut satt alla torra där inne.','Klassen byggde en koja av grenar.','Regnet öste ner, och vattnet rann in.','De spände en presenning över taket.'], 'BCDA',
    ['Vad måste finnas innan vattnet kan rinna in?','Leta efter problemet. Vad gör klassen åt det?'],
    'Kojan byggs (B), vattnet rinner in (C), presenningen spänns upp (D) och alla blir torra (A).', 'Vilken mening är problemet, och vad gör klassen åt det?'),
  V('Klassen går en karttävling med sin lärare. Elias tappar kartan. Vilken mening gör problemet större?', 'Dimman gör att stigen knappt syns.',
    [['Läraren har en karta till i fickan.','Blir det knepigare eller enklare då?'],['Skogen är full av höga gröna tallar.','Den meningen beskriver platsen. Vad gör det knepigare att hitta?']],
    ['Vad gör det ännu knepigare att hitta rätt?','Före höjdpunkten brukar problemet växa.'],
    'Utan karta behöver klassen se stigen. När dimman kommer blir problemet större.'),
  T('Vilket ord visar att något oväntat händer? ”Klassen sjöng i aulan. Plötsligt slocknade alla lampor. Musiken tystnade.”', 'plötsligt', ['plötsligt slocknade'],
    ['I vilken mening förändras allt?','Ordet står före det som händer. Det betyder ungefär ”helt utan förvarning”.'],
    '”Plötsligt” visar läsaren att något oväntat händer. Det passar bra när problemet börjar.', 'Leta i meningen där något förändras. Vilket ord visar att ingen väntade sig det?'),
  V('Problemet är: ”Däcket på cykeln är platt, och träningen börjar snart.” Vilken lösning hänger ihop med problemet?', 'Liam lånar en pump av grannen.',
    [['Liam får en ny fotboll av mormor.','Hjälper fotbollen mot ett platt däck?'],['Liam tvättar cykeln tills den blänker.','Kommer Liam fram till träningen då?']],
    ['Vad behöver Liam för att komma i väg?','Lösningen ska ta bort just det problem som finns.'],
    'Med en pump går det att fylla däcket. Då är problemet löst.'),
  V('En skrivplan: Början: klassen åker buss på utflykt. Lösning: chauffören vänder om. Vad passar i rutan Problem?', 'matsäckarna står kvar på skolan',
    [['alla sjunger i bussen','Behöver chauffören vända då? Vad kan ha gått fel?'],['framme vid badhuset','Är resan slut då? Vad kan ha gått fel på vägen?']],
    ['Varför kan en chaufför behöva vända?','Problemet och lösningen ska höra ihop.'],
    'Om matsäckarna står kvar på skolan måste chauffören vända. Problem och lösning hör ihop.'),
  V('”Hiba tappade sin ring i sanden. Hiba letade överallt. Sedan åkte Hiba hem och åt middag.” Vad saknar läsaren?', 'Hur det gick med ringen',
    [['Vad det är som går fel','Vad händer i den första meningen?'],['Vem berättelsen handlar om','Vems ring är det?']],
    ['Vilken fråga har du kvar när du har läst klart?','Gå igenom delarna: början, problem, lösning. Vilken hittar du inte?'],
    'Vi får veta vem och vad problemet är. Men lösningen saknas: hittades ringen?')
];

const B3 = [
  V('Hur börjar berättelsen om Omar och Lina?', 'Mitt i något som händer',
    [['Med hur rummet ser ut','Vad är det första läsaren får veta: hur något ser ut eller låter?'],['Med problemets lösning','Vet läsaren redan vad som knackar?']],
    ['Vad hör du i den första meningen?','Får läsaren en lugn beskrivning, eller kastas den rakt in?'],
    'Det knackar redan i den första meningen. Läsaren undrar direkt vad det är.', { figure:LJUD }),
  V('Slutet är oväntat men ändå rimligt. Vilken händelse har förberett det?', 'Syskonen lade ut nötter.',
    [['Omar satte sig upp i sängen.','Förklarar det varför en fågel kommer? Vad lockar en fågel?'],['Lina viskade om väggen.','Det får läsaren att gissa fel. Vad lockar en fågel?']],
    ['Varför kom fågeln just dit?','Vad har fågeln i näbben? Leta efter samma sak tidigare i texten.'],
    'Nötterna nämns redan i det andra stycket. Därför går slutet att tro på.', { figure:LJUD }),
  V('Vilken händelse är höjdpunkten i ”Knack, knack”?', 'Omar drar upp rullgardinen.',
    [['Syskonen somnar på kvällen.','Är det spännande då? När är svaret alldeles nära?'],['Lina skrattar åt sin gäst.','Då är gåtan löst. Vad händer precis före?']],
    ['När är det som mest spännande?','Leta efter stället där Omars hjärta slår hårt.'],
    'Hjärtat slår hårt, och snart får vi veta vad som knackar. Efter det kommer lösningen.', { figure:LJUD }),
  V('Vilken början kastar läsaren rakt in i handlingen?', 'Tårtan gled mot bordets kant.',
    [['Det var en gång en stor tårta.','Så börjar många sagor. Händer det något än?'],['En dag bakade Maja en tårta.','Där får vi veta vem och vad. Händer det något spännande just nu?']],
    ['Vilken mening får dig att vilja veta vad som händer i nästa sekund?','Leta efter något som redan är i gång.'],
    'Tårtan glider redan. Läsaren vill genast veta om den ramlar.'),
  O('En berättelse kan hoppa tillbaka i tiden. I vilken ordning hände sakerna på riktigt?', ['Rullgardinen dras upp.','Omar vaknar av ett ljud.','Nötterna läggs ut.'], 'CBA',
    ['Vilket ord i det andra stycket visar att något hände tidigare?','Leta efter ”Kvällen före”. Vad gjorde syskonen då?'],
    'Nötterna läggs ut kvällen före (C). På morgonen vaknar Omar (B) och drar upp rullgardinen (A).', 'Vad hände redan kvällen före?', LJUD),
  M('Vilken mening hör inte ihop med berättelsen och kan strykas?', 2,
    [[1,'Där börjar problemet. Vilken mening handlar om något annat?'],[3,'Den visar hur mörkt det blev. Vilken mening handlar om något annat?'],[4,'Där försöker Elias lösa problemet. Vilken mening handlar om något annat?']],
    ['Vad är problemet i berättelsen?','Pröva att stryka en mening i taget. Vilken saknar du inte?'],
    'Kusinens häst har inget med mörkret i tältet att göra.',
    { figure:RADER('Lampan i tältet slocknade med ett klick.','Elias kusin har en brun häst.','Nu var det alldeles svart.','Elias trevade efter ficklampan.') }),
  V('Farfar sover över hos Maja. På natten hör Maja ett mullrande ljud. Vilket slut är oväntat men rimligt?', 'Det är farfar som snarkar.',
    [['Det är en drake från månen.','Finns det något i början som förbereder en drake?'],['Det var aldrig något ljud alls.','Vad hör Maja? Får läsaren då ett svar?']],
    ['Vad får vi veta redan i den första meningen?','Ett rimligt slut bygger på något som läsaren redan känner till.'],
    'Farfar nämns i början. Därför kan läsaren tro på slutet, även om det är oväntat.'),
  V('Noahs mössa försvinner. I slutet visar det sig att hunden tog den. Vilken rubrik lockar utan att avslöja slutet?', 'Mysteriet med mössan',
    [['Hunden som tog mössan','Vad får läsaren veta redan i den rubriken?'],['En helt vanlig måndag','Blir läsaren nyfiken på mössan då?']],
    ['Vad ska läsaren inte få veta i förväg?','Rubriken ska handla om problemet men inte ge lösningen.'],
    '”Mysteriet” gör läsaren nyfiken, och lösningen är fortfarande hemlig.', { instr:'Välj en rubrik.' }),
  V('Planen: Problem: Sara har glömt sin läxa. Lösning: Sara hittar ett guldmynt. Vad behöver ändras?', 'Lösningen ska handla om läxan.',
    [['Problemet ska stå efter lösningen.','Kan något lösas innan det har gått fel?'],['Sara ska hitta två guldmynt.','Hjälper det Sara med läxan?']],
    ['Är Saras problem borta när Sara har hittat ett mynt?','Jämför rutorna. Handlar de om samma sak?'],
    'Myntet löser inte problemet. Lösningen måste ha med den glömda läxan att göra.')
];

omrade({
  arskurs: 4, amne: 'svenska', omrade: 'lasa-och-skriva', namn: 'Läsa och skriva',
  vadKanDu: [
    { del:'svenska-ak4-forutspa-fraga', spar:1, uppgift:F1[0] },
    { del:'svenska-ak4-berattelse-skrivplan', spar:1, uppgift:B1[5] },
    { del:'svenska-ak4-forutspa-fraga', spar:2, uppgift:F2[1] },
    { del:'svenska-ak4-berattelse-skrivplan', spar:2, uppgift:B2[6] },
    { del:'svenska-ak4-berattelse-skrivplan', spar:2, uppgift:B2[3] },
    { del:'svenska-ak4-forutspa-fraga', spar:3, uppgift:F3[3] },
    { del:'svenska-ak4-berattelse-skrivplan', spar:3, uppgift:B3[6] }
  ],
  delar: {
    'svenska-ak4-forutspa-fraga': {
      titel: 'Läsdetektiven',
      forklaring: [
        'En läsdetektiv tänker före, under och efter läsningen.',
        'Före: titta på rubriken och bilden. Sedan kan du [[förutspå]] vad texten handlar om.',
        'Under: ställ frågor med ord som vad, var, hur och varför. Leta efter svaren i din [[faktatext]].',
        'Efter: jämför med din gissning. Vad stämde? Vilka frågor fick inget svar?'
      ],
      exempel: { titel: 'Exempel: en text om svalor', steg: [
        'Jag läser rubriken: ”Så bygger svalan sitt bo”.',
        'Jag förutspår: Jag tror att jag får veta vad boet är gjort av.',
        'Jag ställer en fråga: Var bygger svalan?',
        'Jag läser: ”Ladusvalan bygger ofta sitt bo inne i en lada. Boet är gjort av lera och strå.”',
        'Jag jämför: Boet är av lera och strå, så min gissning stämde. Min fråga fick svar: i en lada.'
      ] },
      ord: {
        'förutspå': 'Att gissa vad som kommer. Du använder rubriken, bilden och det du redan vet.',
        'faktatext': 'En text som berättar hur något är på riktigt.'
      },
      antal: 8,
      spar: { 1: F1, 2: F2, 3: F3 },
      skriv: {
        uppgift: 'Du ska snart läsa en faktatext. Rubriken är ”Natten i skogen”. Bilden visar en uggla som sitter på en gren med öppna ögon.\n\nVad tror du att texten handlar om? Vad undrar du? Skriv 3–5 meningar.',
        checklista: ['Jag har skrivit vad jag tror att texten handlar om.','Jag har förklarat vad i rubriken eller bilden som fick mig att tro det.','Jag har skrivit minst en fråga med frågetecken.','Jag har skrivit 3–5 meningar.'],
        exempel: 'Jag tror att texten handlar om … Det tror jag för att …',
        modell: {
          1: 'Jag tror att texten handlar om en uggla. Det tror jag för att det sitter en uggla på bilden. Vad äter ugglan?',
          2: 'Jag tror att texten handlar om djur som är vakna på natten. Rubriken är ”Natten i skogen”, och ugglan på bilden är vaken. Vilka andra djur är vakna då? Hur hittar ugglan mat i mörkret?',
          3: 'Jag tror att texten handlar om hur djur klarar sig i mörkret. Rubriken nämner natten, och på bilden är ugglan vaken. Jag vet redan att många ugglor jagar på natten. Hur kan de hitta en mus när det är mörkt? Om texten inte svarar letar jag i en faktabok om fåglar.'
        }
      }
    },
    'svenska-ak4-berattelse-skrivplan': {
      titel: 'Början, problem, lösning',
      forklaring: [
        'En berättelse blir spännande när något går fel. Det kallas [[problem]].',
        'Berättelsen har fem delar: början, problem, [[höjdpunkt]], [[lösning]] och slut.',
        'I början får läsaren veta vem, var och när. I slutet får läsaren veta hur det blev.',
        'Gör en [[skrivplan]] innan du skriver. Då vet du vart berättelsen är på väg.'
      ],
      exempel: { titel: 'Exempel: en skrivplan med stödord', steg: [
        'Början: Ali, köket, en söndag.',
        'Problem: ska baka till klassfesten, äggen är slut.',
        'Höjdpunkt: affären är stängd, festen börjar om två timmar.',
        'Lösning: grannen Berit har höns och ger Ali fyra ägg.',
        'Slut: kakan blir klar, och Berit får den första biten.'
      ] },
      ord: {
        'problem': 'Något som går fel i berättelsen, så att personen måste göra något.',
        'höjdpunkt': 'Den mest spännande delen av berättelsen.',
        'lösning': 'Hur problemet ordnar sig.',
        'skrivplan': 'Rutor eller rader med stödord som du fyller i innan du skriver.'
      },
      antal: 8,
      spar: { 1: B1, 2: B2, 3: B3 },
      skriv: {
        uppgift: 'Skriv en kort berättelse på 3–5 meningar. Välj en idé eller hitta på en egen.\n\n– en hatt som byter färg\n– en hiss som stannar\n– två väskor som ser likadana ut\n\nTänk ut början, problemet och lösningen innan du skriver.',
        checklista: ['Läsaren får veta vem det handlar om och var det händer.','Något går fel. Det är ett tydligt problem.','Problemet löser sig.','Jag har skrivit 3–5 meningar.'],
        exempel: 'Maja klev in i hissen med mormors tårta i händerna. Plötsligt …',
        modell: {
          1: 'Ali stod i skolans kapprum. Väskan på kroken var inte Alis. Då kom Liam med en likadan väska, och de bytte med varandra.',
          2: 'Maja köpte en gul hatt på loppis. På bussen hem blev hatten plötsligt grön. Sedan blinkade den rött, och alla tittade! Då hittade Maja en liten knapp inuti hatten och tryckte på den. Hatten blev gul igen, och Maja skrattade hela vägen hem.',
          3: 'Med ett ryck stannade hissen mellan två våningar. Omar tryckte på larmknappen, men det enda som hördes var ett pip från mormors kasse. Pipet blev högre och högre, och lampan började blinka. Då sa en röst i högtalaren att hjälpen var på väg, och snart gled hissen upp igen. I kassen låg mormors nya väckarklocka och pep hela vägen hem.'
        }
      }
    }
  }
});
})();
/* === SLUT: lasa-och-skriva === */

/* === OMRÅDE: tala-lyssna-och-samtala === */
/* === OMRÅDE: tala-lyssna-och-samtala === */
/* Alla berättelser och samtal är egna. */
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

/* ---------- Del 1: Jag lyssnar – du berättar (svenska-ak4-lyssna-aterberatta) ---------- */
const MOSSA = FIG.lastext('Mössan', [
  'Ali och farfar åkte färja till en ö. Det blåste hårt på däck. Plötsligt flög farfars mössa i väg!',
  'Den landade på en mås. Måsen blev så förvånad att den satt helt stilla.',
  'Sedan skakade den på sig, och mössan ramlade ner på däck. Ali satte snabbt foten på den. Nu har farfar ett snöre i mössan.']);
const BAR = FIG.lastext('Vem tar jordgubbarna?', [
  'Klass 4 odlade jordgubbar i en låda på skolgården. På måndagen räknade de tolv röda bär. På tisdagen var det bara sju kvar.',
  'Hiba fick en idé. När skoldagen var slut strödde klassen mjöl runt lådan.',
  'Nästa morgon syntes små fotavtryck i mjölet. De ledde till häcken. Där satt en koltrast och tittade på dem.',
  'Klassen spände ett tätt nät över lådan. Men varje dag lade Hiba två bär vid häcken.']);
const CELLO = FIG.lastext('Lådan på bussen', [
  'Regnet smattrade mot rutorna när buss 4 stannade vid torget. Amira steg på med en enorm, svart låda på ryggen.',
  'Bussen var full. Lådan slog i en stolpe, och någon suckade. Amira tittade ner i golvet.',
  '– Ställ den här framme, sa chauffören. Jag spelade också cello när jag var liten.',
  'Amira log. Vid varje rött ljus pratade de om stråkar och strängar.',
  'Vid musikskolan höll chauffören dörren öppen länge.',
  '– Lycka till på lektionen, sa chauffören.']);
const LYSS = { instr:'Lyssna på texten eller läs den. Välj sedan.' };

const L1 = [
  V('Vem handlar berättelsen om mössan om?', 'Ali och farfar',
    [['Ali och mormor','Vems mössa är det?'],['Farfar och en kapten','Nämns någon kapten? Vem sätter foten på mössan?']],
    ['Vilka åker till ön?','Lyssna på början av berättelsen en gång till.'],
    'Berättelsen börjar med att Ali och farfar åker till en ö. Det svarar på frågan Vem?', { figure:MOSSA, ...LYSS }),
  T('Var är Ali och farfar när mössan blåser i väg? De är på en …', 'färja', ['färjan','en färja','båt','båten','en båt','på en färja','på färjan'],
    ['Vad åker man med till en ö?','Lyssna på början av berättelsen. Hur tar de sig till ön?'],
    'De åker färja. Det svarar på frågan Var?', 'Vad åker Ali och farfar för att komma till ön?', { figure:MOSSA }),
  V('Vad är det viktigaste som händer?', 'Farfars mössa blåser bort.',
    [['Ali och farfar ser en ö.','Är det en ö som ställer till det? Vad händer plötsligt?'],['Måsen sitter helt stilla.','Det är en rolig detalj. Vad är det som sätter igång allt?']],
    ['Vad måste vara med för att en kompis ska förstå?','Leta efter det som går fel.'],
    'Utan mössan som blåser bort blir det ingen berättelse. Det måste vara med.', { figure:MOSSA, ...LYSS }),
  V('Hur slutar berättelsen om mössan?', 'Ali får tag på mössan.',
    [['Mössan hamnar i havet.','Var ramlar mössan ner? Vad gör Ali sedan?'],['Farfar köper en ny mössa.','Vad har farfar satt fast i mössan? Är den ny?']],
    ['Vad händer när måsen skakar på sig?','Lyssna på det sista stycket.'],
    'Mössan ramlar ner på däck, och Ali sätter foten på den. Det svarar på frågan Hur slutade det?', { figure:MOSSA, ...LYSS }),
  O('Du ska återberätta. Sätt händelserna i rätt ordning.', ['Ali sätter foten på mössan.','Mössan landar på en mås.','Mössan blåser i väg.'], 'CBA',
    ['Vad händer allra först med mössan?','Följ mössan genom berättelsen. Var är den, och var hamnar den sedan?'],
    'Mössan blåser i väg (C), landar på en mås (B) och hamnar till slut under Alis fot (A).', 'Följ mössan. Var hamnar den först, och var hamnar den sist?', MOSSA),
  V('Du hör: ”Noah tappade sin handske på torget.” Vilka stödord är bäst?', 'Noah – handske – torget',
    [['sin – på – tappade','Vet du vem och var om du bara läser de orden?'],['Noah tappade sin handske på torget','Det är hela meningen. Hinner du skriva allt när du lyssnar?']],
    ['Hur många ord behöver du för att minnas?','Stödord är några få, viktiga ord. Leta efter vem, vad och var.'],
    'Tre ord räcker för att minnas vem, vad och var. Då hinner du lyssna samtidigt.'),
  M('Någon återberättar en utflykt. Vilken mening ska komma först?', 2,
    [[1,'Ordet ”Sedan” visar att något har hänt innan. Vilket ord visar början?'],[3,'”Till slut” passar sist. Vilket ord visar början?']],
    ['Vilka ord visar ordningen?','Titta på det första ordet i varje mening.'],
    '”Först” visar början. Sedan kommer ”Sedan” och sist ”Till slut”.',
    { figure:RADER('Sedan åt vi lunch på en bänk.','Först åkte vi buss till museet.','Till slut åkte vi hem igen.') }),
  V('Din kompis berättar något. Hur lyssnar du aktivt?', 'Jag letar efter det viktiga.',
    [['Jag tänker ut vad jag ska säga.','Var är dina tankar då: hos kompisen eller hos dig?'],['Jag väntar tills det är klart.','Då hör du kanske, men vad kan du göra med det du hör?']],
    ['Vad gör dina tankar när du verkligen lyssnar?','Tänk på de fyra frågorna: vem, var, vad hände och hur slutade det.'],
    'Att lyssna aktivt är att tänka på det som sägs och leta efter det viktiga.'),
  V('Du hör: ”I tisdags såg Sara en igelkott bakom skolan.” Vilka stödord svarar på frågan Var?', 'bakom skolan',
    [['i tisdags','Är det en plats eller en tid?'],['Sara, igelkott','Är det en plats, eller är det de som är med?']],
    ['Vad frågar ”var” efter?','Leta efter en plats i meningen.'],
    '”Var” frågar efter en plats. Platsen är bakom skolan.')
];

const L2 = [
  V('Vilken mening berättar det viktigaste i berättelsen om jordgubbarna?', 'Bär försvann, och klassen löste gåtan.',
    [['Hiba och klassen strödde ut mjöl vid en låda.','Förstår en kompis varför de gjorde det? Vad var gåtan?'],['Klassen räknade till tolv röda bär en måndag.','Det är början. Vad hände sedan?']],
    ['Vad skulle du säga om du bara fick säga en mening?','Den ska handla om både problemet och hur det gick.'],
    'Meningen har med problemet och hur det gick. De andra två är delar på vägen.', { figure:BAR, ...LYSS }),
  O('I vilken ordning händer det här i berättelsen?', ['Klassen följer fotavtryck till häcken.','Klassen spänner ett nät över lådan.','Några bär försvinner.','Klassen strör ut mjöl.'], 'CDAB',
    ['Varför strör klassen ut mjöl? Vad har hänt innan?','Leta upp nätet. Kommer det tidigt eller sent?'],
    'Bären försvinner (C), klassen strör mjöl (D), följer fotavtrycken (A) och spänner nätet (B).', 'Vad var det som fick klassen att börja undra?', BAR),
  V('Vilka stödord passar i rutan Hur slutade det?', 'nät, två bär varje dag',
    [['måndag, tolv röda bär','Är det början eller slutet av berättelsen?'],['mjöl, fotavtryck, häcken','Är gåtan löst när klassen strör ut mjöl?']],
    ['Vad gör klassen när de vet vem som tar bären?','Lyssna på det sista stycket.'],
    'Klassen spänner ett nät, och Hiba delar med sig av bären. Så slutar det.', { figure:BAR, ...LYSS }),
  T('Vem tog jordgubbarna?', 'koltrast', ['en koltrast','koltrasten','fågel','en fågel','fågeln','trast','en trast','trasten'],
    ['Vart ledde fotavtrycken?','Vem satt vid häcken?'],
    'Fotavtrycken ledde till häcken, och där satt en koltrast.', 'Följ fotavtrycken i det tredje stycket. Vem hittade klassen?', { figure:BAR }),
  V('Du ska återberätta kort. Vad kan du hoppa över?', 'Att bären först var tolv stycken',
    [['Att bären försvann ur lådan','Förstår kompisen berättelsen utan det?'],['Att det var en koltrast','Det är svaret på gåtan. Kan det vara borta?']],
    ['Vad förstår kompisen ändå, även om du inte säger det?','Pröva att ta bort en sak i taget. Vad saknar du?'],
    'Berättelsen går att förstå utan det exakta antalet. Gåtan och svaret måste vara med.', { figure:BAR, ...LYSS }),
  M('Den numrerade texten är en återberättelse. Vilken mening stämmer inte med berättelsen?', 3,
    [[1,'Var odlade klassen? Den meningen stämmer. Jämför de andra.'],[2,'Hur många bär var kvar på tisdagen? Den meningen stämmer.'],[4,'Vem satt vid häcken? Den meningen stämmer.']],
    ['Vad gjorde klassen för att ta reda på vem det var?','Jämför en mening i taget med berättelsen.'],
    'Klassen strödde mjöl, inte sand. När man återberättar ska det stämma.',
    { figure: BAR + RADER('Klass 4 odlade jordgubbar på skolgården.','Några bär försvann.','Klassen strödde sand runt lådan.','Fotavtryck ledde till en koltrast.') }),
  V('”Först packade vi väskan. ___ gick vi till bussen. Till slut var vi framme.” Vilket ord passar?', 'Sedan',
    [['Allra först','Vad gjorde de allra först? Vad kommer efter det?'],['Allra sist','Vad hände allra sist? Var står luckan?']],
    ['Är luckan i början, i mitten eller i slutet?','Leta efter ett tidsord som binder ihop början med det som kommer efter.'],
    '”Sedan” visar att något kommer efter det första. Tidsord hjälper den som lyssnar.', { instr:'Välj ett tidsord.' }),
  V('Elias återberättar om jordgubbarna men glömmer mjölet. Vad kan du säga?', 'Hur kom klassen på vem det var?',
    [['Nu kan jag berätta resten själv.','Får Elias chansen att minnas då? Hur kan en fråga hjälpa?'],['Vad var det klassen odlade?','Det har Elias redan berättat om. Vilken del saknas?']],
    ['Vad behöver Elias komma ihåg?','Ställ en fråga som leder till den del som saknas.'],
    'Frågan leder till mjölet utan att du säger svaret. Så hjälper en bra lyssnare till.', { figure:BAR }),
  V('Du ska berätta hemma vad läraren sa. Vad behöver inte vara med?', 'Att klassen var på museum',
    [['Att bussen går klockan nio','Vad händer om ingen hemma vet tiden?'],['Att du behöver en handduk','Vad händer om ingen hemma vet vad du ska ha med?']],
    ['Vad behöver de veta hemma inför torsdagen?','Skilj på det som ska hända och det som redan har hänt.'],
    'Museet var förra året. Tiden och sakerna behövs för att torsdagen ska fungera.',
    { figure:FIG.lastext('Lärarens meddelande', ['På torsdag åker vi till badhuset. Ta med badkläder, handduk och matsäck. Bussen går klockan nio. Det blir säkert lika roligt som museet förra året.']), ...LYSS })
];

const L3 = [
  V('Varför tittar Amira ner i golvet? Det står inte rakt ut.', 'Amira känner sig i vägen.',
    [['Amira har tappat sin biljett.','Nämns någon biljett? Vad hände precis före?'],['Amira är trött efter skolan.','Nämns det att Amira är trött? Vad hände precis före?']],
    ['Vad händer precis innan Amira tittar ner?','Hur kan det kännas när lådan slår i och någon suckar?'],
    'Lådan slår i en stolpe och någon suckar. Då är det troligt att Amira känner sig i vägen.', { figure:CELLO, ...LYSS }),
  T('Vad finns i den svarta lådan?', 'cello', ['en cello','cellon'],
    ['Vart är Amira på väg?','Lyssna på chaufförens första replik. Vad betyder ordet ”också”?'],
    'Chauffören säger ”Jag spelade också cello”. Ordet ”också” visar att det är en cello i lådan.', 'Vad säger chauffören om sig själv? Vad har det med lådan att göra?', { figure:CELLO }),
  V('Någon återberättar: ”Jag såg genast vad som fanns i lådan. Jag lät den stå framme hos mig.” Vem berättar?', 'Chauffören',
    [['Amira','Vem ställer lådan, och vem säger att den får stå där?'],['Den som suckade','Vad vet vi om den personen? Vem erbjuder en plats?']],
    ['Vem kunde bestämma var lådan fick stå?','Tänk dig bussen. Vem sitter längst fram?'],
    'Chauffören känner igen lådan och erbjuder platsen längst fram.', { figure:CELLO, ...LYSS }),
  V('Vilken mening återberättar det viktigaste i ”Lådan på bussen”?', 'Amira får hjälp med sin cello på en full buss.',
    [['Buss 4 stannar vid torget en dag när det regnar.','Får vi veta vad som hände Amira?'],['Chauffören spelade cello för länge sedan.','Är det huvudsaken, eller en förklaring till något?']],
    ['Vem handlar det om, vad var problemet och hur gick det?','Meningen ska ha med både problemet och lösningen.'],
    'Meningen säger vem, var, vad problemet var och att det löste sig.', { figure:CELLO, ...LYSS }),
  T('Här är fem stödord: Amira – cello – full – regn – chauffören. Vilket kan du stryka utan att något viktigt försvinner?', 'regn', ['regnet','regnar'],
    ['Vad händer i berättelsen om du tar bort ett av orden?','Fyra av orden behövs för problemet eller lösningen. Pröva ett i taget.'],
    'Regnet är en detalj om vädret. De andra orden behövs för att förstå vad som gick fel och hur det löste sig.', 'Pröva att berätta utan ditt ord. Förstår man ändå vad som gick fel och hur det löste sig?', { figure:CELLO }),
  O('I vilken ordning hände sakerna på riktigt?', ['Liam övar framför spegeln.','Liam bugar, och alla klappar.','Liam vågar inte visa sin trollkonst.'], 'CAB',
    ['Vilka ord i texten visar tiden?','Leta efter ”I går” och ”i morse”. Vad kom först?'],
    'I går vågade Liam inte (C). I morse övade Liam (A). Nu bugar Liam (B).', 'Titta på tidsorden. Vad hände i går?',
    FIG.lastext('Trollkonsten', ['Liam bugade, och hela klassen klappade. I går hade Liam inte vågat visa trollkonsten för någon. Men i morse övade Liam framför spegeln.'])),
  V('En kompis berättar: ”Vi var i en grotta med pappa, och då slocknade lampan!” Vilken fråga visar att du lyssnar?', 'Vad gjorde ni när det blev mörkt?',
    [['Vet du att jag har en egen lampa?','Vem handlar frågan om: kompisen eller du?'],['Vem var det som var med dig?','Har kompisen redan berättat det?']],
    ['Vad vill du veta mer om efter det som sades?','En bra fråga bygger på det du just har hört.'],
    'Frågan bygger på att lampan slocknade. Då märker kompisen att du har lyssnat.'),
  M('Du ska göra återberättelsen kortare. Vilken mening kan du ta bort?', 4,
    [[1,'Där får vi veta vem och vad. Går det att förstå resten utan den?'],[2,'Går mening 3 att förstå om kartan är borta?'],[3,'Där får vi veta hur det slutade. Kan det vara borta?']],
    ['Vilken mening är bara en detalj?','Ta bort en mening i taget. Hänger resten fortfarande ihop?'],
    'Färgen på glaset är en detalj. De andra meningarna behövs för att hänga med.',
    { figure:RADER('Sara hittade en flaskpost på stranden.','I flaskan låg en karta.','Kartan ledde till Saras egen brygga.','Flaskan var av grönt glas.') }),
  V('Varför är stödord bättre än hela meningar när du lyssnar?', 'Du hinner lyssna medan du skriver.',
    [['Du slipper lyssna på slutet av texten.','Vilken viktig fråga får du inte svar på då?'],['Du får med vartenda ord som sägs.','Är det stödord eller hela meningar som ger alla ord?']],
    ['Vad händer med lyssnandet om du skriver långa meningar?','Tänk på vad som tar mest tid.'],
    'Den som skriver hela meningar missar ofta det som sägs under tiden. Några få ord går snabbt att skriva.')
];

/* ---------- Del 2: Bygga vidare (svenska-ak4-samtalsregler) ---------- */
const HORNA = FIG.lastext('Samtal: Vår läshörna', [
  '1. Elias: Jag tycker att vi ska ha kuddar i läshörnan.',
  '2. Amira: Jag håller med, för då sitter man skönt.',
  '3. Noah: Om vi tar kuddarna kan vi också sätta upp ett tält.',
  '4. Hiba: Jag tänker annorlunda om tältet, för det blir mörkt där inne.',
  '5. Noah: Då kan vi hänga upp en lampa i det.']);
const BOK = FIG.lastext('Samtal: Vår högläsningsbok', [
  '1. Samtalsledaren: Vilken bok ska vi läsa högt i klassen?',
  '2. Sara: Jag vill ha en bok med ett mysterium, för då får man gissa.',
  '3. Ali: Ja, och vi kan skriva upp gissningarna på tavlan.',
  '4. Liam: Jag vill ha en bok om hästar.',
  '5. Samtalsledaren: Kan en bok handla om både hästar och ett mysterium?',
  '6. Sara: Ja! En häst som försvinner en natt.']);
const REPLIK = { instr:'Välj en replik.' };

const S1 = [
  V('Klassen planerar en utflykt. Hiba säger: ”Vi kan åka till ett museum.” Vilken replik bygger vidare?', 'Ja, och där kan vi rita av saker.',
    [['Jag har nya skor på mig i dag.','Handlar det om Hibas idé?'],['Vad ska vi äta till lunch sedan?','Handlar det om museet? Vad kan man lägga till?']],
    ['Vilken replik handlar om samma sak som Hibas?','Att bygga vidare är att svara och lägga till något nytt.'],
    '”Där” pekar på museet. Repliken svarar på Hibas idé och lägger till något nytt: att rita.', REPLIK),
  V('”Jag håller med, ___ då får alla vara med.” Vilket ord passar?', 'för',
    [['men','”Men” visar att något talar emot. Vad kommer efter luckan?'],['eller','”Eller” används när man väljer. Vad kommer efter luckan?']],
    ['Vad berättar orden efter luckan?','Du ska förklara varför du håller med. Vilket ord brukar komma före en förklaring?'],
    '”För” visar att det kommer en förklaring. Då vet de andra hur du tänker.', { instr:'Välj det ord som passar.' }),
  V('Vilken mening är en åsikt?', 'Jag tycker att katter är roligast.',
    [['De flesta katter har fyra tassar och en svans.','Går det att kontrollera, eller är det vad någon tycker?'],['Vår grannes katt heter Sune.','Går det att kontrollera, eller är det vad någon tycker?']],
    ['Vad betyder ordet åsikt?','En åsikt är det någon tycker. Andra kan tycka annorlunda.'],
    '”Jag tycker att” visar att det är en åsikt. Någon annan kan tycka att hundar är roligast.'),
  O('Hur bygger man vidare i ett samtal? Ordna stegen.', ['Jag lägger till något nytt.','Jag lyssnar på en kompis.','Jag svarar på det kompisen sa.'], 'BCA',
    ['Vad måste du göra innan du kan svara?','Du kan bara svara på det du har hört.'],
    'Lyssna först (B), svara på det som sades (C) och lägg till något nytt (A).', 'Vad måste komma före ett svar?'),
  M('Gruppen väljer en klassmaskot. Vilken replik bygger vidare på Majas idé?', 3,
    [[1,'Den frågan startar samtalet. Vad kommer efter Majas idé?'],[2,'Det är Majas egen idé. Vem lägger till något till den?'],[4,'Den frågan handlar om att skriva. Vem lägger till något om ugglan?']],
    ['Vad är Majas idé?','Leta efter en replik som handlar om ugglan och har något nytt.'],
    'Liam håller fast vid ugglan och lägger till glasögon.',
    { instr:'Skriv replikens nummer.', figure:RADER('Omar: Vilken maskot ska vi ha?','Maja: Jag tycker att vi ska ha en uggla.','Liam: Ja, och ugglan kan ha glasögon.','Sara: Ska jag skriva upp förslagen?') }),
  V('Två i gruppen börjar prata samtidigt. Vad kan du säga?', 'Vi tar en i taget. Vem börjar?',
    [['Jag pratar högst, så jag börjar.','Får alla säga sitt då?'],['Då säger ingen av er något mer.','Får gruppen höra idéerna då?']],
    ['Hur kan båda få säga sin idé?','Turordning betyder att en i taget pratar.'],
    'När en i taget pratar hör alla vad som sägs. Det kallas turordning.', REPLIK),
  V('Någon vill ha en hund som maskot. Du vill hellre ha en katt. Hur kan du säga det?', 'Jag tänker annorlunda, för katter är smidiga.',
    [['Hund är den tråkigaste idén som någon har sagt.','Hur känns det att höra? Får de andra veta varför du vill ha en katt?'],['Vi tar en katt, för nu har jag bestämt det.','Får de andra vara med och välja?']],
    ['Får de andra veta varför du tycker så?','Säg vad du tycker och ge ett skäl. Låt den andras idé vara i fred.'],
    'Frasen visar att du har lyssnat men tycker något annat. Skälet gör att samtalet kan fortsätta.', REPLIK),
  T('Vilket frågeord saknas? ”___ tycker du så?” Kompisen svarar: ”För att det är roligt.”', 'varför', [],
    ['Svaret börjar med ”För att”. Vad har kompisen fått frågan om?','Kompisen ger ett skäl. Vilket frågeord frågar efter skäl?'],
    '”Varför” frågar efter ett skäl. Med den frågan visar du att du är nyfiken på hur andra tänker.', 'Kompisen svarar med ett skäl. Vilket frågeord passar då?', { instr:'Skriv ett frågeord.' }),
  V('Vad gör en samtalsledare?', 'Ser till att alla får säga något',
    [['Bestämmer vad gruppen ska tycka','Vems idéer behövs i ett samtal? Vad kan en ledare hjälpa till med?'],['Pratar mer än alla andra i gruppen','Hur går det för dem som inte hinner säga något?']],
    ['Vad behöver en grupp hjälp med när många vill prata?','Tänk på turordningen.'],
    'Samtalsledaren hjälper gruppen att hålla sig till ämnet och låter alla komma till tals.')
];

const S2 = [
  M('I vilken replik håller någon med och ger ett skäl?', 2,
    [[1,'Där kommer den första idén. Vem håller med om den?'],[3,'Där kommer en ny idé. Vem säger rakt ut att den håller med?'],[4,'Där tänker någon annorlunda. Vem håller med?'],[5,'Där kommer en lösning. Vem säger rakt ut att den håller med?']],
    ['Vilken fras visar att man tycker likadant?','Efter frasen ska det komma ett skäl, ofta med ordet ”för”.'],
    'Amira säger ”Jag håller med” och ger skälet att man sitter skönt.', { figure:HORNA, instr:'Skriv replikens nummer.' }),
  V('Hur bygger Noah vidare i replik 3?', 'Noah använder kuddarna i en ny idé.',
    [['Noah byter kuddarna mot något annat.','Vad säger Noah om kuddarna? Är de kvar?'],['Noah säger samma sak som Elias.','Vad är nytt i Noahs replik?']],
    ['Vad av Elias idé finns kvar hos Noah?','Leta efter ordet ”också”. Vad visar det?'],
    'Noah börjar med Elias kuddar och lägger till ett tält. Båda idéerna får vara med.', { figure:HORNA }),
  V('Hiba tycker att tältet blir mörkt. Vad gör Noah då, i replik 5?', 'Hittar på något som löser det',
    [['Tar bort idén om ett tält','Var ska lampan hänga? Finns tältet kvar?'],['Säger att Hiba tänker fel','Står det i repliken? Vad föreslår Noah?']],
    ['Vad behövs när det är mörkt?','Jämför replik 4 och replik 5. Hur hör de ihop?'],
    'Noah lyssnar på Hibas skäl och föreslår en lampa. Så kan ett samtal gå framåt när man tycker olika.', { figure:HORNA }),
  V('Samtalet om läshörnan ska fortsätta efter replik 5. Vilken replik bygger vidare?', 'Bra, och lampan kan ha en egen knapp.',
    [['Jag vill att vi har gympa oftare i skolan.','Handlar det om läshörnan?'],['Jag tycker att vi ska ha kuddar i läshörnan.','Vem har redan sagt det? Vad är nytt?']],
    ['Vad handlade den sista repliken om?','Repliken ska passa till lampan och ha något nytt.'],
    'Repliken svarar på idén om lampan och lägger till en knapp.', { figure:HORNA, ...REPLIK }),
  V('En kompis säger: ”Vi borde ha en temadag om rymden.” Vilken följdfråga hjälper samtalet?', 'Vad skulle vi göra den dagen?',
    [['Var det du som sa det där?','Får ni veta mer om idén då?'],['Ska vi ha gympa i morgon?','Handlar frågan om temadagen?']],
    ['Vad behöver ni veta för att kunna planera?','En följdfråga handlar om det någon just har sagt.'],
    'Frågan får kompisen att berätta mer om idén. Sedan kan andra bygga vidare.', { instr:'Välj en följdfråga.' }),
  V('Någon säger: ”Alla borde få välja bok själva.” Vilket svar visar att du har lyssnat?', 'Så du menar att ingen annan ska välja åt oss?',
    [['Jag har faktiskt läst sju böcker den här hösten.','Handlar det om förslaget, eller om dig?'],['Nu är det väl min tur att säga något?','Får kompisen veta att du har förstått?']],
    ['Hur kan du visa att du har förstått?','Pröva att säga kompisens idé med egna ord.'],
    'Du säger kompisens idé med egna ord och frågar om du har förstått rätt.', REPLIK),
  O('Ordna replikerna så att var och en bygger på den före.', ['Ja, och där kan vi sälja bullar.','Vi borde ha en musikkväll.','Bra! Ska bullarna ha kanel eller kardemumma?'], 'BAC',
    ['Vilken replik kan stå först, utan något före?','Titta på orden ”där” och ”bullarna”. Vad pekar de tillbaka på?'],
    'Musikkvällen kommer först (B). ”Där” pekar på den (A). ”Bullarna” måste vara nämnda innan (C).', 'Vad pekar ordet ”där” tillbaka på?'),
  V('Någon vill ha picknick ute i november. ”Jag tänker annorlunda, för …” Vilken fortsättning ger ett skäl?', 'marken är ofta blöt då.',
    [['jag tänker inte likadant.','Säger det något nytt? Varför tänker du annorlunda?'],['det var ju ditt förslag.','Handlar det om idén eller om personen?']],
    ['Vad kan vara knepigt med picknick i november?','Ett skäl förklarar varför och handlar om idén.'],
    'Den blöta marken är ett skäl. De andra i gruppen kan svara på det, till exempel med ett förslag om bänkar.', { instr:'Välj ett slut på meningen.' }),
  T('Vilken roll skriver upp gruppens bästa idéer och läser upp dem? Välj bland: tidhållaren, frågeställaren, sammanfattaren.', 'sammanfattaren', ['sammanfattare','en sammanfattare'],
    ['Vad gör var och en av rollerna? Titta på början av ordet.','En av rollerna säger det viktigaste kort. Vad kallas det?'],
    'Att sammanfatta är att säga det viktigaste kort. Det gör sammanfattaren.', 'Titta på början av ordet: tid, fråga eller samman. Vilket passar till att samla idéer?')
];

const S3 = [
  V('Vad gör samtalsledaren i replik 5?', 'Binder ihop två idéer med en fråga',
    [['Väljer den idé som är bäst','Vilken idé blir vald? Eller finns båda kvar?'],['Byter ämne för att alla är klara','Vad handlar frågan om? Har den nämnts förut?']],
    ['Vilka två idéer finns med i frågan?','Leta upp vem som sa mysterium och vem som sa hästar.'],
    'Sara ville ha ett mysterium och Liam ville ha hästar. Frågan låter båda idéerna vara med.', { figure:BOK }),
  M('Vilken replik börjar på en ny idé, utan att knyta an till repliken före?', 4,
    [[2,'Vad svarar Sara på? Titta på replik 1.'],[3,'Ali säger ”Ja, och”. Vad bygger Ali på?'],[5,'Vilka idéer finns med i frågan? Är de nya?'],[6,'Vad svarar Sara på? Titta på replik 5.'],[1,'Det är samtalets första replik. Vilken av de andra börjar på något nytt?']],
    ['Vilka repliker hänger ihop med den före?','Jämför varje replik med den som står precis innan.'],
    'Ali pratar om gissningar. Sedan kommer hästarna som en helt ny idé i replik 4. Nya idéer behövs också, och ledaren knyter ihop dem.', { figure:BOK, instr:'Skriv replikens nummer.' }),
  V('Liam vill både prata om hästar och bygga vidare på Alis replik. Vad kan Liam säga?', 'Ja, och vi kan gissa var en häst är gömd.',
    [['Jag har läst väldigt många böcker om hästar.','Knyter det an till gissningarna på tavlan?'],['Hästar är bättre än alla mysterier i världen.','Bygger det på Alis idé, eller tävlar det med den?']],
    ['Vad föreslår Ali?','Repliken ska ha med både Alis gissningar och hästarna.'],
    'Repliken börjar i Alis gissningar och lägger till hästen.', { figure:BOK, ...REPLIK }),
  V('Vilken sammanfattning av samtalet stämmer bäst?', 'Vi vill ha ett mysterium med en häst.',
    [['Vi kunde inte enas om någon bok.','Vad säger Sara i den sista repliken?'],['Vi ska skriva en egen bok om hästar.','Skulle klassen skriva eller läsa?']],
    ['Vad kom gruppen fram till?','Titta på hur samtalet slutar.'],
    'I slutet möts idéerna: en häst som försvinner en natt.', { figure:BOK, instr:'Välj en sammanfattning.' }),
  V('En i gruppen har inte sagt något än. Vad kan samtalsledaren säga?', 'Vill du lägga till något, eller vänta lite?',
    [['Varför är du alltid så tyst när vi pratar?','Hur känns den frågan att få? Bjuder den in?'],['Du är tyst, så du tycker nog som vi andra.','Kan man veta det utan att fråga?']],
    ['Hur kan man bjuda in någon utan att pressa?','Leta efter en replik där personen själv får välja.'],
    'Frågan bjuder in, och det är okej att vänta. Alla behöver olika lång tid att tänka.', REPLIK),
  V('Gruppen planerar en cykeldag, men samtalet har stannat. Vilken fråga ger mest att prata om?', 'Vad kan vi göra om det regnar?',
    [['Gillar alla förslaget?','Hur långt blir svaret på den frågan?'],['Är det en bra dag?','Räcker det att svara ja eller nej?']],
    ['Vilka frågor kan man svara ja eller nej på?','En fråga som börjar med vad, hur eller varför brukar ge längre svar.'],
    'Den frågan går inte att svara ja eller nej på. Den ger nya idéer.', { instr:'Välj en fråga.' }),
  O('Samtalet är som en kedja. Ordna replikerna så att kedjan håller.', ['Vi kan ha en friluftsdag.','Elden får läraren sköta, och vi hämtar ved.','Ja, och då kan vi grilla korv över eld.'], 'ACB',
    ['Vilken replik behöver ingen före sig?','Leta efter ord som återkommer. Vem nämner elden första gången?'],
    'Friluftsdagen kommer först (A). Sedan kommer korven och elden (C). Sist bygger någon vidare på elden (B).', 'Vilken replik nämner elden första gången, och vilken svarar på den?'),
  V('Någon föreslår disco en hel skoldag. Du är tveksam. Vilken replik för samtalet framåt?', 'En hel dag blir lång. Vad sägs om en timme?',
    [['Det där går inte, och det vet du nog redan.','Får de andra ett skäl eller ett nytt förslag?'],['Du föreslår alltid saker som ingen vill ha.','Handlar det om idén eller om personen?']],
    ['Vilken replik har både ett skäl och ett nytt förslag?','Prata om idén, inte om personen.'],
    'Repliken ger ett skäl och ett förslag som de andra kan svara på.', REPLIK),
  V('Varför är ”Jag håller med, för …” bättre än bara ”Jag håller med”?', 'De andra får veta hur du tänker.',
    [['Du får prata längre än de andra.','Är det viktigt i ett samtal? Vad kommer efter ”för”?'],['Samtalet blir klart lite snabbare.','Tar samtalet slut, eller får det något nytt?']],
    ['Vad kommer efter ordet ”för”?','Vad kan de andra göra när de har hört ditt skäl?'],
    'Efter ”för” kommer ett skäl. Då har de andra något att bygga vidare på.')
];

omrade({
  arskurs: 4, amne: 'svenska', omrade: 'tala-lyssna-och-samtala', namn: 'Tala, lyssna och samtala',
  vadKanDu: [
    { del:'svenska-ak4-lyssna-aterberatta', spar:1, uppgift:L1[5] },
    { del:'svenska-ak4-samtalsregler', spar:1, uppgift:S1[0] },
    { del:'svenska-ak4-lyssna-aterberatta', spar:2, uppgift:L2[1] },
    { del:'svenska-ak4-samtalsregler', spar:2, uppgift:S2[4] },
    { del:'svenska-ak4-lyssna-aterberatta', spar:2, uppgift:L2[8] },
    { del:'svenska-ak4-lyssna-aterberatta', spar:3, uppgift:L3[7] },
    { del:'svenska-ak4-samtalsregler', spar:3, uppgift:S3[5] }
  ],
  delar: {
    'svenska-ak4-lyssna-aterberatta': {
      titel: 'Jag lyssnar – du berättar',
      forklaring: [
        'Att lyssna aktivt är att tänka på det du hör. Leta efter svar på fyra frågor: Vem? Var? Vad hände? Hur slutade det?',
        'Skriv några [[stödord]] medan du lyssnar. Då minns du det viktiga.',
        'När du ska [[återberätta]] tar du det viktigaste i rätt ordning. [[Tidsord|tidsord]] som först, sedan och till slut hjälper den som lyssnar.',
        'Här kan du trycka på ”Lyssna på texten” eller läsa den själv.'
      ],
      exempel: { titel: 'Exempel: från berättelse till stödord', steg: [
        'Jag hör: ”Maja skulle mata kaninen i trädgården. Men buren var tom! Kaninen satt i landet och åt sallad. Maja lockade tillbaka den med en morot.”',
        'Vem? Maja, kaninen. Var? Trädgården.',
        'Vad hände? Buren tom. Hur slutade det? Morot, tillbaka.',
        'Jag återberättar: Först skulle Maja mata kaninen, men buren var tom. Till slut lockade Maja tillbaka kaninen med en morot.'
      ] },
      ord: {
        'stödord': 'Några få, viktiga ord som hjälper dig att minnas.',
        'återberätta': 'Att med egna ord berätta något du har hört eller läst.',
        'tidsord': 'Ord som visar i vilken ordning saker händer.'
      },
      antal: 8,
      spar: { 1: L1, 2: L2, 3: L3 },
      skriv: {
        uppgift: 'Läs berättelsen. Återberätta den sedan med egna ord, i 3–5 meningar. Du får låtsas att du är vaktmästaren om du vill.\n\nEn måndag i april ringde inte skolklockan. Ingen visste när rasten började. Vaktmästaren hämtade en stege och tittade efter. En kaja hade byggt bo bakom klockan! Vaktmästaren lät boet vara i fred. I stället fick klass 4 gå runt med en liten handklocka. Först när ungarna hade flugit ut ringde den stora klockan igen.',
        checklista: ['Jag berättar vem det handlar om och vad som hände.','Det viktigaste kommer i rätt ordning.','Jag berättar hur det slutade.','Jag har 3–5 meningar och minst ett tidsord, till exempel sedan.'],
        exempel: 'En dag var skolklockan tyst. Sedan upptäckte vaktmästaren att …',
        modell: {
          1: 'Skolklockan ringde inte. Vaktmästaren hittade ett fågelbo bakom den. Klass 4 fick ringa i en handklocka. Till slut flög ungarna ut, och klockan ringde igen.',
          2: 'En dag var skolklockan tyst. Sedan upptäckte vaktmästaren att en kaja hade byggt bo bakom den. Boet fick vara kvar, så klass 4 gick runt med en handklocka. Till slut hade ungarna flugit ut. Då hördes den stora klockan igen.',
          3: 'Jag är vaktmästare, och en måndag var skolans klocka helt tyst. Först trodde jag att den var trasig, men sedan såg jag ett fågelbo bakom den. Jag ville inte störa fåglarna, så jag lät boet vara. Under tiden gick klass 4 runt med en handklocka. När ungarna till slut hade flugit ut ringde den stora klockan igen.'
        }
      }
    },
    'svenska-ak4-samtalsregler': {
      titel: 'Bygga vidare',
      forklaring: [
        'I ett bra samtal bygger ni något tillsammans. Du lyssnar, svarar på det någon sa och lägger till något nytt. Det kallas att [[bygga vidare]].',
        'Använd fraser som ”Jag håller med, för …”, ”Jag tänker annorlunda, för …” och ”Kan du säga mer om …?”',
        'Alla får ha en egen [[åsikt]]. Prata om idén, inte om personen.',
        'Håll [[turordning]], så att alla hörs.'
      ],
      exempel: { titel: 'Exempel: klassens utflykt', steg: [
        'Sara säger: ”Jag tycker att vi ska åka till skogen.”',
        'Jag lyssnar: Sara vill till skogen.',
        'Jag svarar på det: ”Jag håller med, för där finns mycket att upptäcka.”',
        'Jag lägger till något nytt: ”Vi kan ta med luppar och titta på småkryp.”'
      ] },
      ord: {
        'bygga vidare': 'Att lägga till något till det som någon annan har sagt.',
        'åsikt': 'Det man tycker.',
        'turordning': 'Att en i taget får prata.'
      },
      antal: 8,
      spar: { 1: S1, 2: S2, 3: S3 },
      skriv: {
        uppgift: 'Klassen ska planera en dag utomhus. En kompis säger: ”Jag tycker att vi ska ha en tipspromenad.”\n\nVad kan du säga för att bygga vidare? Skriv 3–5 meningar.',
        checklista: ['Jag svarar på kompisens idé.','Jag ger ett skäl med ordet för eller eftersom.','Jag lägger till något nytt.','Jag slutar med en fråga till gruppen.'],
        exempel: 'Jag håller med, för … Vi kan också …',
        modell: {
          1: 'Jag håller med, för det är roligt att gissa. Vi kan göra frågorna själva. Vad tycker ni?',
          2: 'Jag håller med om tipspromenaden, för då får alla röra på sig. Vi kan också ha frågor om djuren i skogen. Då lär vi oss något nytt. Ska vi skriva frågorna i par?',
          3: 'Jag gillar tipspromenaden, men jag tänker annorlunda om en sak. Det behövs mer än frågor, för annars är vi snart klara. Om vi lägger till ett litet uppdrag vid varje fråga räcker promenaden längre. Man kan till exempel leta efter löv från tre olika träd. Vilka uppdrag kommer ni på?'
        }
      }
    }
  }
});
})();
/* === SLUT: tala-lyssna-och-samtala === */

/* === OMRÅDE: texter === */
/* === OMRÅDE: texter === */
/* Svenska åk 4. Alla berättelser och faktatexter är egna. Fakta om igelkott, bäver, daggmask, skata,
   kungsfiskaren och tåget och blixtlås är kontrollerade i december 2026. */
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

/* ---------- Del 1: Miljö, personer, handling ---------- */
const NYCKEL = FIG.lastext('Nyckeln i snön', [
  'Det var lördag morgon. Snön låg djup på skolgården. Hiba och Omar byggde en snögubbe.',
  'Då stannade Hiba. Nyckeln var borta! Den hade legat i fickan.',
  'De letade runt snögubben. Plötsligt blänkte något. Nyckeln satt fast i snögubbens mage.']);
const KOK = FIG.lastext('Ljudet i köket', [
  'Det var natt i lägenheten. Elias vaknade av ett ljud. Klirr! Det kom från köket.',
  'Elias väckte sin syster Sara. De smög dit tillsammans och tände lampan.',
  'På bordet satt katten Sigge med tassen i en skål.']);
const KARTA = FIG.lastext('Kartan på vinden', [
  'Det var en varm söndag i maj. Solen sken in genom ett litet takfönster. Maja och Ali letade bland gamla lådor på farmors vind.',
  '– Titta, en karta! viskade Maja.',
  'Kartan visade farmors trädgård. I ena hörnet fanns ett rött kryss. De sprang ut och grävde i hörnet vid äppelträdet. Spaden slog i något hårt. Det var bara en sten. Ali suckade.',
  'Då vände Maja på kartan. De hade hållit den upp och ner!',
  'I det andra hörnet hittade de en burk. I den låg en lapp från farmor: ”Bra letat! Nu är det er tur att gömma något.”']);
const SKUGGA = FIG.lastext('Skuggan på tältet', [
  'Det var en mörk kväll i augusti. Noah och Hiba skulle sova i tält bakom huset. Ute i gräset låg ficklampan kvar. Den lyste mot tältet.',
  'Noah drog upp sovsäcken till näsan. Hiba låg och nynnade.',
  'Plötsligt växte en stor skugga fram på tältduken. Den hade långa horn och rörde sig sakta uppåt.',
  '– Vad är det där? viskade Noah.',
  'Hiba öppnade dragkedjan och kröp ut. Det blev tyst en stund. Sedan hördes ett skratt.',
  '– Kom och hälsa på vårt monster! ropade Hiba.',
  'På ficklampans glas satt en liten snigel.']);
const ORDNA = { instr:'Välj rätt ordning.' };

const B1 = [
  T('Vilken veckodag händer berättelsen?', 'lördag', ['lördagen','på lördag','på lördagen','lördag morgon','en lördag'],
    ['När händer berättelsen?','Dagen står i början av texten.'],
    'Berättelsen händer på en lördag. När något händer är en del av miljön.',
    'Inte riktigt. Läs början av texten igen. Vilken dag var det?', { figure:NYCKEL }),
  V('”Snön låg djup på skolgården.” Vilken byggsten är det?', 'Miljö',
    [['Personer','Nämns det någon person i meningen? Vad är det som beskrivs?'],['Handling','Händer det något i meningen? Vad är det som beskrivs?']],
    ['Vad får du veta: vem, var eller vad som händer?','Skolgården är en plats. Vilken byggsten berättar om platsen?'],
    'Meningen berättar hur det ser ut på platsen. Det är miljö.', { instr:'Välj rätt byggsten.' }),
  V('Vad är problemet i berättelsen?', 'Hibas nyckel är borta.',
    [['Snögubben har ramlat.','Står det i texten? Vad är det Hiba saknar?'],['Omar vill gå hem.','Står det i texten? Varför börjar de leta?']],
    ['Vad är det som går fel?','Varför slutar Hiba att bygga?'],
    'Hiba upptäcker att nyckeln är borta. Då måste de leta. Det är problemet.', { figure:NYCKEL }),
  V('I vilken ordning händer det här?\n\nA. Något blänker i snögubben.\nB. De bygger en snögubbe.\nC. Hiba saknar sin nyckel.', 'B – C – A',
    [['C – B – A','Vad gör Hiba och Omar innan nyckeln är borta?'],['B – A – C','Varför börjar de leta? Vad måste hända före det?']],
    ['Vad gör Hiba och Omar allra först?','När börjar de leta: före eller efter att något blänker?'],
    'Först bygger de. Sedan är nyckeln borta. Till sist blänker den i snögubben.', { figure:NYCKEL, ...ORDNA }),
  V('Vilka två personer smyger till köket?', 'Elias och Sara',
    [['Elias och mamma','Finns det någon mamma i texten? Vem är det Elias väcker?'],['Sara och Sigge','Vem är Sigge? Och vem var det som vaknade först?']],
    ['Vem vaknar av ljudet? Vem blir väckt?','Leta efter namnen i texten. Vilka av dem går tillsammans?'],
    'Elias vaknar och väcker sin syster Sara. De smyger dit tillsammans.', { figure:KOK }),
  V('Hur får barnen veta vad som låter?', 'De tänder lampan i köket.',
    [['De ropar på en granne.','Finns det en granne i texten? Vad gör de när de kommer fram?'],['De väntar till morgonen.','Går de till köket på natten eller på morgonen?']],
    ['Vad gör Elias och Sara när de kommer till köket?','När kan de se katten?'],
    'De tänder lampan och ser katten. Då är problemet löst.', { figure:KOK }),
  N('Vilken mening berättar om miljön?\n\n1. Amira tyckte om att måla.\n2. Rummet låg högst upp i ett gammalt hus.\n3. Plötsligt välte burken med färg.', 2,
    [[1,'Den meningen berättar om en person. Vilken mening berättar om en plats?'],[3,'Där händer något. Vilken mening berättar om en plats?']],
    ['Miljö är var och när. Vilken mening svarar på det?','Pröva en mening i taget: är det vem, var eller vad som händer?'],
    'Mening 2 berättar var berättelsen händer. Mening 1 är om en person. Mening 3 är handling.'),
  V('Vilka frågor svarar miljön på?', 'Var och när',
    [['Vem och hur','Vem är med? Det hör till personerna. Vad behöver du veta om platsen?'],['Vad och varför','Vad händer? Det hör till handlingen. Vad behöver du veta om platsen?']],
    ['Tänk på en skog en höstkväll. Vad har du fått veta?','En del av miljön är platsen. Vad är den andra delen?'],
    'Miljön berättar var och när det händer. Ett exempel är en skog på hösten.'),
  V('Noah planerar en berättelse. Något har hamnat i fel ruta. Vilken ruta är det?\n\nMiljö: en båt på sjön\nPersoner: Noah och farfar\nHandling: tidigt på morgonen', 'Handling',
    [['Miljö','En båt på sjön är en plats. Stämmer det med miljö?'],['Personer','Noah och farfar är med i berättelsen. Är de personer?']],
    ['Läs en ruta i taget. Stämmer orden med rutans namn?','Handling är det som händer. I vilken ruta händer det ingenting?'],
    '”Tidigt på morgonen” säger när det är. Det hör till miljön. I rutan Handling ska det stå vad som händer.', { instr:'Hitta felet.' })
];

const B2 = [
  V('Vilket problem får Maja och Ali i trädgården?', 'De gräver på fel ställe.',
    [['Farmor vill ha sin karta.','Är farmor arg på dem? Vad hittar de när de gräver?'],['Spaden går sönder.','Står det att spaden går sönder? Vad hittar de när de gräver?']],
    ['Vad hoppas de hitta? Vad hittar de?','Varför suckar Ali?'],
    'De gräver i hörnet vid äppelträdet, men där finns bara en sten. De letar på fel ställe.', { figure:KARTA }),
  V('Hur löser de problemet?', 'Maja vänder på kartan.',
    [['Ali hämtar en ny spade.','Byter de spade i texten? Vad var fel med kartan?'],['Farmor pekar ut platsen.','Är farmor med och letar? Vad är det Maja upptäcker?']],
    ['Vad förändras efter att Ali har suckat?','Krysset sitter rätt. Vad är det då som har varit fel hela tiden?'],
    'Maja vänder kartan åt rätt håll. Då ser de att krysset gäller det andra hörnet.', { figure:KARTA }),
  T('Var i huset hittar Maja kartan?', 'vinden', ['vind','på vinden','på farmors vind','farmors vind','en vind'],
    ['Var är Maja och Ali när berättelsen börjar?','Rummet ligger högst upp i huset, nära taket.'],
    'Berättelsen börjar på farmors vind. Det är en del av miljön.',
    'Inte riktigt. Läs första stycket igen. I vilket rum står lådorna?', { figure:KARTA }),
  V('”Ali suckade.” Vad får vi veta om Ali då?', 'Ali är besviken.',
    [['Ali är stolt.','Suckar man när man är stolt? Vad hade Ali hoppats på?'],['Ali är törstig.','Står det något om törst? Vad hade Ali hoppats på?']],
    ['När brukar man sucka?','Vad låg i jorden, och vad ville Ali hitta?'],
    'Ali ville hitta något spännande men fick en sten. Sucken visar att Ali är besviken.', { figure:KARTA }),
  V('I vilken ordning händer det här?\n\nA. De läser en lapp.\nB. Spaden slår i en sten.\nC. De hittar en karta.', 'C – B – A',
    [['A – C – B','Var låg lappen? Vad måste de hitta före den?'],['C – A – B','Hittar de burken eller stenen först?']],
    ['Vad får dem att börja gräva?','De gräver på två ställen. Vad hittar de först?'],
    'Först hittar de kartan. Sedan slår spaden i stenen. Till sist hittar de burken med lappen.', { figure:KARTA, ...ORDNA }),
  N('Vilken mening visar problemet?\n\n1. Det var söndag kväll i köket.\n2. Sara och Liam ville baka bullar.\n3. Då upptäckte de att jästen var slut.\n4. De bakade kakor i stället.', 3,
    [[1,'Den meningen är miljö. Var går något fel?'],[2,'Där får du veta vad de vill göra. Vad är det som hindrar dem?'],[4,'Det är lösningen. Vad var det som gick fel innan?']],
    ['Vad vill Sara och Liam? Vad är det som hindrar dem?','En mening är miljö och en är lösning. Vilken mening berättar att något går fel?'],
    'Utan jäst kan de inte baka bullarna. Därför är mening 3 problemet.'),
  V('En berättelse händer på en båt mitt på havet. Vilket problem passar i den miljön?', 'Motorn stannar när dimman kommer.',
    [['Bussen är sen när skolan börjar.','Finns det bussar mitt på havet? Vad kan gå fel på en båt?'],['Hissen fastnar mellan två våningar.','Var brukar det finnas hissar? Vad kan gå fel på en liten båt?']],
    ['Vad finns på en båt? Vad kan gå fel där?','Pröva varje problem: kan det hända ute på havet?'],
    'En motor och dimma hör ihop med en båt på havet. Bussen och hissen hör hemma på andra platser.'),
  V('”Omar och Hiba skulle spela match. Men bollen var borta! De fick låna en av det andra laget.”\n\nVad får läsaren inte veta?', 'Var matchen spelas',
    [['Vilka som är med','Vilka namn står det i texten? Vad saknas?'],['Vad som går fel','Vad är det som är borta? Vad saknas i texten?']],
    ['Leta efter alla tre byggstenarna. Vilken hittar du inte?','Du vet vem och vad som händer. Vilken fråga är kvar?'],
    'Personerna är Omar och Hiba. Problemet är att bollen är borta. Men platsen saknas, alltså en del av miljön.'),
  V('Vilken mening berättar hur en person är?', 'Elias glömde alltid sin mössa.',
    [['Mörkret kom tidigt den kvällen.','Den säger när det är. I vilken mening lär du känna någon?'],['Plötsligt föll hela hyllan ner.','Där händer något. I vilken mening lär du känna någon?']],
    ['I vilken mening får du lära känna någon?','Personer kan visas genom det de brukar göra.'],
    'Vi får veta att Elias är glömsk. De andra meningarna är miljö och handling.')
];

const B3 = [
  V('Varför är det viktigt för handlingen att det är mörkt?', 'Annars hade skuggan knappt synts.',
    [['Annars hade snigeln inte kommit fram.','Säger texten att snigeln behöver mörker? Vad är det som skrämmer Noah?'],['Annars hade Hiba inte vågat nynna.','Kan man nynna när det är ljust också? Vad är det som skrämmer Noah?']],
    ['Vad är det som skrämmer Noah?','Tänk dig samma kväll i starkt solljus. Vad hade varit annorlunda?'],
    'Ficklampans sken syns tydligt i mörkret. Därför blir skuggan stor och skrämmande. Miljön hjälper handlingen.', { figure:SKUGGA }),
  V('Vilken mening visar att Hiba är lugn?', '”Hiba låg och nynnade.”',
    [['”Noah drog upp sovsäcken till näsan.”','Vem handlar den meningen om? Vad gör Hiba då?'],['”Ute i gräset låg ficklampan kvar.”','Den meningen är miljö. Vad gör Hiba i tältet?']],
    ['Känslan står inte rakt ut. Vad gör Hiba?','Vad kan man göra när man känner sig trygg?'],
    'Den som nynnar är oftast lugn. Författaren visar det genom vad Hiba gör.', { figure:SKUGGA }),
  V('Vilken mening sammanfattar handlingen bäst?', 'En skrämmande skugga visar sig vara en snigel.',
    [['Två barn har glömt en ficklampa i gräset.','Det är en detalj. Vad är problemet, och hur löser det sig?'],['Det är en mörk och ganska sen kväll i augusti.','Det är miljön. Vad är det som händer?']],
    ['Vad är problemet? Vad är lösningen?','En sammanfattning ska ha med både det som skrämmer och svaret.'],
    'Problemet är skuggan, och lösningen är att den kommer från en snigel. Båda finns med i sammanfattningen.', { figure:SKUGGA }),
  V('Du flyttar berättelsen till en strand mitt på dagen. Vad måste du byta ut?', 'Det som skrämmer Noah',
    [['Namnen på personerna','Kan Noah och Hiba vara på en strand? Vad fungerar inte i solsken?'],['Hur många som är med','Kan två personer vara på en strand? Vad fungerar inte i solsken?']],
    ['Vad i berättelsen fungerar bara när det är mörkt?','Tänk dig varje del av berättelsen i starkt solljus. Vad skulle inte synas?'],
    'Skuggan från ficklampan syns inte i solsken. En ny miljö kan alltså kräva ett nytt problem.', { figure:SKUGGA }),
  V('Författaren berättar tidigt att ficklampan ligger kvar ute. Varför?', 'Det förklarar slutet.',
    [['Det beskriver Hiba.','Får vi veta något om Hiba då? Var sitter snigeln?'],['Det är problemet.','Oroar sig någon för lampan? När blir lampan viktig igen?']],
    ['När kommer ficklampan tillbaka i berättelsen?','Läs sista meningen. Hade du förstått den utan att veta var lampan låg?'],
    'Snigeln sitter på ficklampan. Eftersom vi vet att lampan lyser mot tältet förstår vi skuggan.', { figure:SKUGGA }),
  N('En mening passar inte i miljön. Vilken?\n\n1. Rymdstationen svävade tyst ovanför jorden.\n2. Sara tittade ut genom det runda fönstret.\n3. En röd lampa började blinka på väggen.\n4. Utanför föll regnet på gräsmattan.', 4,
    [[1,'Den meningen säger var vi är. Vilken mening hör till en helt annan plats?'],[2,'Kan det finnas fönster på en rymdstation? Vilken mening hör till en annan plats?'],[3,'Kan det finnas lampor på en rymdstation? Vilken mening hör till en annan plats?']],
    ['Var är vi? Vad kan finnas på den platsen?','Tänk dig att du tittar ut från en rymdstation. Vad ser du inte?'],
    'I rymden finns varken regn eller gräsmattor. Mening 4 hör till en annan miljö.', { instr:'Hitta felet. Skriv numret.' }),
  V('I vilken början finns alla tre byggstenarna?', 'Elias satt på biblioteket när alla lampor slocknade.',
    [['Det var en mörk och kylig kväll på biblioteket.','Där finns miljö. Finns det någon person?'],['Elias var nyfiken och läste alltid tjocka böcker.','Där finns en person. Var är Elias, och går något fel?']],
    ['Leta i varje början: vem, var och vad händer?','I två av meningarna saknas något. Vilken har allt?'],
    'Elias är personen och biblioteket är miljön. Lamporna som slocknar är ett problem.'),
  V('Maja och Omar har byggt en lådbil. Den går inte att styra. Vilket slut löser problemet?', 'De satte fast ett rep och kunde svänga bilen.',
    [['De målade bilen röd och gav den namnet Blixten.','Bilen blev finare. Men går den att styra nu?'],['De bar upp bilen och åkte en gång till.','Vad händer med problemet? Går bilen att styra nu?']],
    ['Vad är problemet med lådbilen?','Pröva varje slut: går bilen att styra efteråt?'],
    'Problemet är att bilen inte går att styra. Med repet kan de svänga. Då hör slutet ihop med problemet.'),
  V('Ali säger: ”Miljö i en berättelse betyder natur.” Vad är det bästa svaret?', 'Nej, ett klassrum kan också vara en miljö.',
    [['Ja, miljön är alltid en skog eller en sjö.','Kan en berättelse hända i en hiss? Vad är miljön då?'],['Nej, miljö betyder vem som är med i berättelsen.','Vad heter byggstenen som handlar om vem? Vad är miljö?']],
    ['Kan en berättelse hända inomhus?','Miljö är var och när. Vilka platser kan det vara?'],
    'Miljön är var och när det händer. Det kan vara en skog. Det kan också vara ett klassrum eller en buss.')
];

/* ---------- Del 2: Hur är en faktatext byggd? ---------- */
/* fakta(...): en faktatext med delarna utmärkta. nr:true ger ett nummer framför varje del. */
const fakta = ({ rubrik, ingress, avsnitt, bild, bildtext, ruta }, nr = false) => {
  let i = 0; const n = () => nr ? `(${++i}) ` : '';
  const rad = t => `<p>${esc(t)}</p>`, fet = t => `<p><strong>${esc(t)}</strong></p>`;
  let h = `<div class="lastext"><h3>${esc(n() + rubrik)}</h3>${fet(n() + ingress)}`;
  avsnitt.forEach(([m, t]) => { h += `<p style="margin:14px 0 2px"><strong>${esc(n() + m)}</strong></p>${rad(t)}`; });
  h += `<p style="border:1.5px dashed currentColor;border-radius:8px;padding:12px;text-align:center">${esc(`Bild: ${bild}`)}</p><p><em>${esc(n() + bildtext)}</em></p>`;
  if (ruta) h += `<p style="border:1.5px solid currentColor;border-radius:8px;padding:10px 12px">${esc(n() + ruta)}</p>`;
  return h + '</div>';
};
const IGELKOTT_DATA = { rubrik:'Igelkotten', ingress:'Igelkotten är liten, men den har ett smart skydd.',
  avsnitt:[['Taggar på ryggen','Igelkotten har tusentals taggar. När den blir rädd kan den rulla ihop sig till en boll.'],
    ['Mat på natten','Igelkotten letar mat när det är mörkt. Den äter till exempel skalbaggar och maskar.']],
  bild:'en igelkott i gräset', bildtext:'En igelkott letar mat i gräset.' };
const IGELKOTT = fakta(IGELKOTT_DATA), IGELKOTT_NR = fakta(IGELKOTT_DATA, true);
const TAGET = fakta({ rubrik:'Ett tåg med näbb', ingress:'Ett snabbt tåg i Japan fick en lång, spetsig nos. Idén kom från en fågel.',
  avsnitt:[['Smällen i tunneln','Förr lät de snabba tågen mycket i tunnlar. När ett tåg åkte ut ur en tunnel hördes ibland en smäll. Den störde dem som bodde nära.'],
    ['En fågel som dyker','Ingenjören Eiji Nakatsu tyckte om att titta på fåglar. Han visste att kungsfiskaren dyker nästan utan plask. Näbben är lång och spetsig.'],
    ['Så fungerar nosen','Den långa nosen trycker undan luften lite i taget. Då blir tåget tystare. Det behöver också mindre el.']],
  bild:'en kungsfiskare på en gren', bildtext:'Kungsfiskaren har en lång och spetsig näbb.' });
const BAVER_DATA = { rubrik:'Bävern bygger om', ingress:'Bävern fäller träd med tänderna och bygger dammar. Så förändrar den hela landskapet.',
  avsnitt:[['Vassa verktyg','Bäverns framtänder växer hela livet. De slits när bävern gnager på träd.'],
    ['Ett hem vid vattnet','Bävern bor ofta i en hydda av grenar och lera. Ingången ligger under vattnet. Där kommer få fiender in.'],
    ['Därför bygger den dammar','En damm är en vägg av grenar, stenar och lera. Den gör att vattnet blir djupare. Då göms hyddans ingång.']],
  bild:'en bäver vid en trädstam', bildtext:'Bävern gnager runt stammen tills trädet faller.',
  ruta:'Visste du? Bävern kan slå svansen i vattnet för att varna andra bävrar.' };
const BAVER = fakta(BAVER_DATA), BAVER_NR = fakta(BAVER_DATA, true);

const F1 = [
  T('Vilken rubrik har texten?', 'Igelkotten', ['igelkott'],
    ['Var brukar rubriken stå?','Rubriken är textens namn. Den har störst bokstäver.'],
    'Rubriken är ”Igelkotten”. Den står överst och säger vad hela texten handlar om.',
    'Inte riktigt. Titta allra överst i texten. Vad står det där?', { figure:IGELKOTT }),
  V('Vad gör en bildtext?', 'Den förklarar vad bilden visar.',
    [['Den säger vad hela texten heter.','Vad kallas textens namn? Var står bildtexten?'],['Den räknar upp alla nya ord.','Var står en bildtext? Vad kan den hjälpa dig att förstå?']],
    ['Var brukar bildtexten stå?','Tänk på en bild där du undrar vad du ser. Vad vill du veta?'],
    'Bildtexten står vid bilden och förklarar vad den visar.'),
  V('Under vilken mellanrubrik får du veta vad igelkotten äter?', 'Mat på natten',
    [['Taggar på ryggen','Vad handlar det avsnittet om? Vilken mellanrubrik handlar om att äta?'],['Igelkotten','Det är rubriken för hela texten. Vilken liten rubrik handlar om att äta?']],
    ['En mellanrubrik säger vad stycket under handlar om. Vilken passar?','Läs bara de små rubrikerna. Var skulle du leta?'],
    'Mellanrubriken ”Mat på natten” visar att stycket handlar om vad igelkotten äter.', { figure:IGELKOTT }),
  N('Delarna i texten har nummer. Vilket nummer har bildtexten?', 5,
    [[1,'Det är rubriken. Vilken del hör till bilden?'],[2,'Det är ingressen. Vilken del hör till bilden?'],[3,'Det är en mellanrubrik. Vilken del hör till bilden?'],[4,'Det är en mellanrubrik. Vilken del hör till bilden?']],
    ['Vad gör en bildtext?','Leta först upp bilden. Vilken text hör till den?'],
    'Nummer 5 står under bilden och förklarar vad den visar. Det är bildtexten.', { figure:IGELKOTT_NR }),
  V('Vilken mening passar i en faktatext?', 'Igelkotten sover hela vintern.',
    [['Igelkotten Kurre packade väskan.','Kan en igelkott göra det på riktigt? Vad ska en faktatext berätta?'],['– Vem där? viskade igelkotten.','Kan en igelkott prata på riktigt? Vad ska en faktatext berätta?']],
    ['En faktatext berättar hur något är på riktigt. Vilken mening gör det?','Pröva varje mening: kan det hända i verkligheten?'],
    'Igelkottar sover på vintern på riktigt. De andra meningarna hör till berättelser.'),
  V('Vad kallas den korta texten direkt under rubriken?', 'Ingress',
    [['Bildtext','Var står en bildtext? Vad kallas textens korta början?'],['Faktaruta','En faktaruta är en egen ruta. Vad kallas textens korta början?']],
    ['Den säger kort vad hela texten handlar om. Vad heter den?','Den står i början, före den första mellanrubriken.'],
    'Ingressen står under rubriken. Den säger kort vad texten handlar om.', { instr:'Välj rätt del.' }),
  V('I vilken ordning står delarna, uppifrån och ner?', 'Rubrik – ingress – mellanrubrik',
    [['Ingress – rubrik – mellanrubrik','Vad står allra överst i en faktatext?'],['Rubrik – mellanrubrik – ingress','Var får du kort veta vad texten handlar om?']],
    ['Vad är det första du ser i en faktatext?','Ordet ”mellan” säger något om platsen. Var står en mellanrubrik?'],
    'Rubriken står överst. Sedan kommer ingressen. Mellanrubrikerna står inne i texten.', ORDNA),
  V('Vilken mellanrubrik passar till det här stycket?\n\n”När det blir kallt bygger igelkotten ett bo av löv. Där sover den tills våren kommer.”', 'Vila på vintern',
    [['Skydd mot fiender','Handlar stycket om fiender? Vad gör igelkotten i boet?'],['Mat på natten','Handlar stycket om mat? Vad gör igelkotten i boet?']],
    ['Vad handlar båda meningarna om?','Vad gör igelkotten, och när gör den det?'],
    'Stycket handlar om att igelkotten sover när det är kallt. Därför passar ”Vila på vintern”.'),
  V('Ämnesord hör ihop med ämnet i en text. Vilket ord är ett ämnesord i en text om igelkottar?', 'taggar',
    [['också','Det ordet kan stå i vilken text som helst. Vilket ord säger något om igelkottar?'],['ibland','Det ordet kan stå i vilken text som helst. Vilket ord säger något om igelkottar?']],
    ['Vilket ord får dig att tänka på djuret?','Två av orden kan stå i nästan alla texter. Vilket kan det inte?'],
    '”Taggar” hör ihop med igelkottar. ”Också” och ”ibland” kan stå i alla sorters texter.')
];

const F2 = [
  V('Varför har faktatexter mellanrubriker?', 'Så att läsaren hittar rätt snabbt',
    [['Så att texten ser längre ut','Hjälper det läsaren? Vad kan du göra om du bara letar efter en sak?'],['Så att man slipper ha bilder','Kan en text ha både och? Vad visar en mellanrubrik?']],
    ['Tänk dig en lång text utan små rubriker. Vad blir knepigt?','En mellanrubrik visar vad stycket under handlar om. Hur hjälper det dig?'],
    'Mellanrubrikerna visar vad varje stycke handlar om. Då hittar du det du söker utan att läsa allt.'),
  V('Vad gör ingressen i den här texten?', 'Den säger kort vad texten handlar om.',
    [['Den förklarar vad som syns på bilden.','Vad heter texten vid en bild? Var står ingressen?'],['Den beskriver smällen steg för steg.','Var i texten står det om smällen? Vad står i ingressen?']],
    ['Leta upp texten direkt under rubriken. Vad får du veta?','Får du veta allt i ingressen, eller bara lite?'],
    'Ingressen säger att texten handlar om ett tåg. Idén kom från en fågel. Detaljerna kommer sedan.', { figure:TAGET }),
  V('Du vill veta varför tåget blev tystare. Vilken mellanrubrik letar du under?', 'Så fungerar nosen',
    [['Smällen i tunneln','Där får du veta vad som var fel. Vilken mellanrubrik lovar en förklaring?'],['En fågel som dyker','Där får du veta något om fågeln. Vilken mellanrubrik handlar om tågets form?']],
    ['Vad lovar varje mellanrubrik?','Du söker en förklaring, inte problemet eller fågeln.'],
    'Stycket under ”Så fungerar nosen” förklarar varför. Nosen trycker undan luften lite i taget.', { figure:TAGET }),
  N('Maja skriver en faktatext. En mening hör hemma i en berättelse. Vilken?\n\n1. Kungsfiskaren är en fågel.\n2. – Se upp, nu dyker jag! ropade Kurre.\n3. Näbben är lång och spetsig.\n4. Fågeln äter mest små fiskar.', 2,
    [[1,'Det stämmer på riktigt. Vilken mening har en påhittad person eller ett påhittat djur?'],[3,'Det stämmer på riktigt. Vilken mening är hittad på?'],[4,'Det stämmer på riktigt. Vilken mening är hittad på?']],
    ['Vilken mening kan inte hända på riktigt?','Leta efter något som ofta finns i berättelser.'],
    'En kungsfiskare kan inte prata. Mening 2 hör till en berättelse. De andra meningarna är fakta.', { instr:'Hitta felet. Skriv numret.' }),
  T('Vilken fågel gav idén till tågets nos?', 'kungsfiskaren', ['kungsfiskare','en kungsfiskare','kungfiskare','kungfiskaren'],
    ['Under vilken mellanrubrik står det om en fågel?','Fågeln kan dyka nästan utan plask.'],
    'Idén kom från kungsfiskaren. Den har en lång och spetsig näbb, precis som tågets nos är lång och spetsig.',
    'Inte riktigt. Leta under mellanrubriken om en fågel. Vad heter den?', { figure:TAGET }),
  V('En bild visar en kungsfiskare med en fisk i näbben. Vilken bildtext är bäst?', 'Kungsfiskaren har fångat en fisk.',
    [['Fågeln är finast i hela världen.','Är det fakta eller en åsikt? Vad visar bilden?'],['Här får du veta mer om tåg.','Förklarar den texten bilden? Vad har fågeln i näbben?']],
    ['Vad behöver läsaren veta om bilden?','En bildtext förklarar det som syns. Vilken text gör det?'],
    'Bildtexten ska förklara vad bilden visar. Här är det fågeln och fisken.'),
  V('”Visste du? Daggmasken har inga ögon.”\n\nTexten står i en egen ruta vid sidan om. Vad kallas den delen?', 'Faktaruta',
    [['Ingress','Var står ingressen? Den här texten är skild från resten.'],['Mellanrubrik','En mellanrubrik är namnet på ett stycke. Är det här ett namn?'],['Bildtext','Hör texten till en bild? Vad är det runt texten?']],
    ['Var står texten? Vad är det runt den?','Delen ger en kort och intressant kunskap vid sidan om resten.'],
    'En faktaruta är en egen ruta med lite mer fakta. Den börjar ibland med ”Visste du?”.', { instr:'Välj rätt del.' }),
  V('Omar säger: ”Smällen i tunneln är textens rubrik.” Vad är det bästa svaret?', 'Nej, den gäller bara ett stycke.',
    [['Ja, för den säger vad allt handlar om.','Handlar alla stycken om smällen? Vad står överst i texten?'],['Nej, den är en text om en bild.','Står den vid en bild? Vad står direkt under den?']],
    ['Vad står allra överst i texten?','Gäller orden hela texten eller en del av den?'],
    '”Smällen i tunneln” är en mellanrubrik. Rubriken är ”Ett tåg med näbb” och gäller hela texten.', { figure:TAGET }),
  V('En mellanrubrik är ”Så bygger skatan sitt bo”. Vilken mening passar i stycket under?', 'Skatan samlar kvistar och lera.',
    [['Skatan är svart och vit.','Det är fakta, men handlar det om boet?'],['Skatan äter gärna insekter.','Det är fakta, men handlar det om boet?']],
    ['Vad lovar mellanrubriken att du ska få veta?','Alla meningarna är fakta. Vilken handlar om att bygga?'],
    'Mellanrubriken lovar något om bygget. Kvistar och lera är det som skatan bygger av.')
];

const F3 = [
  V('Vilken ny ingress stämmer och gör läsaren nyfiken?', 'Vilket djur kan fälla träd med sina tänder?',
    [['Bävern är det allra största djuret i hela världen!','Den låter spännande, men stämmer den?'],['Bävern är ett djur. Den finns i naturen.','Det stämmer. Men blir du nyfiken på mer?']],
    ['Två saker ska stämma. Vilka är det?','Pröva varje ingress: är den sann, och vill du läsa vidare?'],
    'Frågan gör läsaren nyfiken, och den stämmer med texten. En ingress får locka men måste vara sann.', { figure:BAVER }),
  V('En bild visar en bäver som gnager på en gren. Vilken bildtext lär läsaren mest?', 'Bävern äter barken på grenen.',
    [['Här är en fin bild på en bäver.','Får läsaren veta något om hur bävern gör eller är?'],['Bävern har en gren.','Det syns redan på bilden. Vilken text berättar något mer?']],
    ['Vad får du veta av varje bildtext?','En bra bildtext säger mer än det du ser direkt.'],
    'Texten berättar varför bävern gnager: den äter barken. De andra säger nästan inget nytt.'),
  V('Du läser en faktatext och en berättelse om bävrar. Vad är den viktigaste skillnaden?', 'Allt i faktatexten ska stämma på riktigt.',
    [['Faktatexten har alltid färre ord än berättelsen.','Finns det långa faktatexter? Vad är viktigast med fakta?'],['Berättelsen har aldrig några bilder.','Har du sett en berättelse med bilder? Vad är viktigast med fakta?']],
    ['Varför läser man en faktatext? Varför läser man en berättelse?','Får en författare hitta på i båda texterna?'],
    'I en berättelse får man hitta på. En faktatext ska berätta hur något är på riktigt.'),
  N('Du vill lägga till en mening:\n\n”Inne i hyddan är det torrt.”\n\nVilket nummer har mellanrubriken som den passar under?', 4,
    [[1,'Det är rubriken för hela texten. Vilken mellanrubrik handlar om bäverns hem?'],[2,'Det är ingressen. Vilken mellanrubrik handlar om bäverns hem?'],[3,'Där står det om tänderna. Var står det om hyddan?'],[5,'Där står det mest om dammen. Var beskrivs själva hyddan?'],[6,'Det är bildtexten. Vilken mellanrubrik handlar om bäverns hem?'],[7,'Det är faktarutan. Vilken mellanrubrik handlar om bäverns hem?']],
    ['Vad är en hydda? Vilket stycke beskriver den?','Läs mellanrubrikerna. Vilken lovar något om var bävern bor?'],
    'Nummer 4 är ”Ett hem vid vattnet”. Där beskrivs hyddan, så meningen hör hemma där.', { figure:BAVER_NR }),
  V('En mellanrubrik är ”Bäverns mat”. Vilken mening hör inte hemma där?', 'Svansen är platt och har fjäll.',
    [['På sommaren äter den mycket blad.','Handlar meningen om mat? Vilken mening handlar om något annat?'],['På vintern äter den mer bark.','Handlar meningen om mat? Vilken mening handlar om något annat?']],
    ['Alla meningarna är fakta. Vad ska stycket handla om?','Håller varje mening det som mellanrubriken lovar?'],
    'Meningen om svansen är sann, men den handlar inte om mat. Den behöver stå under en annan mellanrubrik.', { instr:'Hitta felet.' }),
  V('Varför står det om svansen i en egen faktaruta?', 'Resten av texten handlar om annat.',
    [['Det är viktigast och ska läsas först.','Var står det viktigaste i en faktatext? Var står rutan?'],['Det är ett skämt och inte riktiga fakta.','Får en faktatext ha sådant som inte stämmer?']],
    ['Nämns svansen någon annanstans i texten?','Förstår du resten av texten även om du inte läser rutan?'],
    'Texten handlar om tänder, hydda och dammar. Svansen är intressant men passar inte i de styckena.', { figure:BAVER }),
  V('Vilken mening passar inte i en faktatext?', 'Bävern är det roligaste djuret.',
    [['Bävern kan simma under vatten.','Går det att ta reda på om det stämmer?'],['Bävern bor nära sjöar och åar.','Går det att ta reda på om det stämmer?']],
    ['Vilken mening säger vad någon tycker?','Pröva varje mening: kan man kontrollera den?'],
    'Vilket djur som är roligast är en åsikt. En faktatext ska ha sådant som går att kontrollera.'),
  T('Vilket ämnesord i texten är namnet på bäverns hem?', 'hydda', ['hyddan','en hydda','hyddans'],
    ['Under vilken mellanrubrik står det om bäverns hem?','Hemmet är byggt av grenar och lera. Vad kallas det?'],
    'Bäverns hem kallas hydda. Texten förklarar ordet genom att säga vad den är byggd av.',
    'Inte riktigt. En damm är en vägg i vattnet. Var bor bävern?', { figure:BAVER }),
  V('En text har de här mellanrubrikerna:\n\nSå fröna på våren\nVattna på sommaren\nSkörda på hösten\n\nVilken rubrik passar till hela texten?', 'Odla egna morötter',
    [['Regn och torka i juli','Passar den till våren och hösten också?'],['Dags att gräva upp','Passar den till när man sår och vattnar också?']],
    ['Vad har alla tre mellanrubrikerna gemensamt?','Rubriken gäller hela texten, från vår till höst.'],
    'Att så, vattna och skörda är delar av att odla. De andra rubrikerna passar bara till en del.')
];

omrade({ arskurs:'4', amne:'svenska', omrade:'texter', namn:'Texter',
  vadKanDu:[
    { del:'svenska-ak4-berattelsens-delar', spar:1, uppgift:B1[1] },
    { del:'svenska-ak4-faktatextens-drag', spar:1, uppgift:F1[1] },
    { del:'svenska-ak4-berattelsens-delar', spar:1, uppgift:B1[2] },
    { del:'svenska-ak4-faktatextens-drag', spar:2, uppgift:F2[2] },
    { del:'svenska-ak4-berattelsens-delar', spar:2, uppgift:B2[5] },
    { del:'svenska-ak4-faktatextens-drag', spar:3, uppgift:F3[4] },
    { del:'svenska-ak4-berattelsens-delar', spar:3, uppgift:B3[6] }
  ],
  delar:{
'svenska-ak4-berattelsens-delar': {
  titel:'Miljö, personer, handling',
  forklaring:[
    'En berättelse är byggd av tre delar. [[Miljön|miljö]] är var och när det händer. [[Personerna|personer]] är de som är med. [[Handlingen|handling]] är det som händer.',
    'I handlingen finns ofta ett [[problem]]. Något går fel, och personerna försöker lösa det.',
    'Miljön är inte bara natur. Ett kök, en buss eller en rymdstation kan också vara en miljö.'
  ],
  exempel:{ titel:'Exempel: Hitta byggstenarna', steg:[
    'Läs: ”Bussen var full den där fredagen. Amira höll hårt i sin tårta. Då bromsade bussen.”',
    'Var och när? På en buss, en fredag. Det är miljön.',
    'Vem? Amira. Det är personen.',
    'Vad händer? Bussen bromsar när Amira håller i en tårta. Det är handlingen, och här börjar problemet.'] },
  ord:{
    'miljö':'Var och när berättelsen händer.',
    'personer':'De som är med i berättelsen. Det kan också vara djur.',
    'handling':'Det som händer i berättelsen.',
    'problem':'Något som går fel eller ställer till det för personerna.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'Skriv en kort berättelse på 3–5 meningar. Välj var den händer: på ett bibliotek, på en camping eller i ett växthus.',
    checklista:['Står det var berättelsen händer?','Finns det minst en person eller ett djur med ett namn?','Är det något som går fel?','Får problemet en lösning?'],
    exempel:'Maja var på biblioteket. Boken om rymden var borta.',
    modell:{
      1:'Maja var på biblioteket. Boken om rymden var borta. Maja letade länge och hittade den under soffan.',
      2:'Det var morgon på campingen vid havet. Ali och Sara skulle äta fil. Men alla skedar låg kvar hemma! Sara hittade två musselskal och tvättade dem noga. Det blev sommarens bästa frukost.',
      3:'Solen gassade mot växthusets glastak, och det luktade tomatblad. Noah räknade tomaterna, precis som varje morgon. Tre stora tomater var borta, och på golvet syntes röda fläckar. Noah följde fläckarna ända till regntunnan. Där låg hunden Bosse och sov, röd om hela nosen.'
    }
  }
},
'svenska-ak4-faktatextens-drag': {
  titel:'Hur är en faktatext byggd?',
  forklaring:[
    'En faktatext berättar hur något är på riktigt. Den är byggd så att du snabbt ska hitta och förstå.',
    'Överst står [[rubriken|rubrik]]. Sedan kommer [[ingressen|ingress]], som kort säger vad texten handlar om. Inne i texten finns [[mellanrubriker|mellanrubrik]].',
    'Bilder har ofta en [[bildtext]]. Ibland finns det en [[faktaruta]]. I texten finns också [[ämnesord]], alltså ord som hör till just det ämnet.'
  ],
  exempel:{ titel:'Exempel: Hitta svaret utan att läsa allt', steg:[
    'Du undrar: Vad äter ekorren?',
    'Läs rubriken: ”Ekorren”. Texten handlar om rätt djur.',
    'Läs bara mellanrubrikerna: ”Så ser den ut”, ”Mat i skogen” och ”Ungarna föds”.',
    '”Mat i skogen” handlar om att äta. Läs stycket under den.'] },
  ord:{
    'rubrik':'Textens namn. Den står överst.',
    'ingress':'En kort text i början. Den säger vad hela texten handlar om.',
    'mellanrubrik':'En liten rubrik inne i texten. Den säger vad stycket under handlar om.',
    'bildtext':'En kort text som förklarar vad bilden visar.',
    'faktaruta':'En egen ruta med lite mer fakta.',
    'ämnesord':'Ord som hör ihop med ämnet, till exempel ”krater” i en text om vulkaner.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{
    uppgift:'Skriv en kort faktatext på 3–5 meningar om något du kan mycket om. Det kan vara ett djur, en sport eller en sak. Skriv också en rubrik och en mellanrubrik.',
    checklista:['Står det en rubrik överst?','Säger första meningen vad texten handlar om?','Finns det en mellanrubrik som passar till stycket under?','Stämmer allt på riktigt?'],
    exempel:'Rubrik: Fotboll. Första meningen: Fotboll är ett lagspel med boll.',
    modell:{
      1:'Fotboll\nFotboll är ett lagspel med boll.\n\nMålvakten\nMålvakten vaktar målet. Målvakten får ta bollen med händerna i sitt eget straffområde.',
      2:'Daggmasken\nDaggmasken är liten, men den gör jorden bättre.\n\nGångar i jorden\nMasken gräver långa gångar. Genom dem kommer luft och vatten ner i jorden. Den drar också ner gamla löv i gångarna och äter dem.',
      3:'Blixtlåset\nHur kan ett blixtlås hålla ihop en jacka?\n\nSå fungerar det\nTänderna sitter på två band. När du stänger blixtlåset hakar tänderna i varandra. När du öppnar det släpper de taget igen.\n\nVem låg bakom?\nIngenjören Gideon Sundbäck, som föddes i Sverige, var med och utvecklade det moderna blixtlåset.'
    }
  }
}
  }
});
})();
/* === SLUT: texter === */

/* === OMRÅDE: sprakbruk === */
/* === OMRÅDE: sprakbruk === */
/* Svenska åk 4: synonymer och ordklasser (substantiv, verb och adjektiv). Alla meningar är egna. */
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

/* ---------- Del 1: Säg det på ett annat sätt ---------- */
const S1 = [
  V('”Saften var bra.” Vilket ord kan du byta ”bra” mot?', 'god',
    [['snäll','Kan saft vara snäll? Vad säger man om något som smakar bra?'],['modig','Kan saft vara modig? Vad säger man om något som smakar bra?']],
    ['Vad menar man när man säger att saft är bra?','Läs meningen högt med varje ord. Vilket ord handlar om smak?'],
    '”God” säger att något smakar bra. ”Snäll” och ”modig” passar om personer och djur.', { instr:'Välj det ord som passar.' }),
  V('”Vägen till skolan är inte lång.”\n\nVilket ord är motsatsen till ”lång” här?', 'kort',
    [['bred','Är ”bred” motsatsen till ”lång” eller till ”smal”?'],['rak','Är ”rak” motsatsen till ”lång” eller till ”krokig”?']],
    ['Vad är vägen om den inte är lång?','Hur säger du om det bara tar en minut att gå?'],
    '”Kort” är motsatsen till ”lång”. ”Bred” hör ihop med ”smal”, och ”rak” med ”krokig”.', { instr:'Välj motsatsordet.' }),
  T('Skriv ett motsatsord till ”full”.\n\nMuggen är full. Sedan dricker Noah upp allt. Då är muggen ___.', 'tom', ['tomt','helt tom'],
    ['Finns det något kvar i muggen?','Vad kallar du en mugg som inte har något i sig?'],
    '”Tom” är motsatsen till ”full”.',
    'Inte riktigt. Noah har druckit upp allt. Hur är muggen då?'),
  V('”Hunden sprang fort över ängen.” Vad betyder ”fort”?', 'snabbt',
    [['högt','Handlar ”fort” om ljud eller om fart?'],['länge','Handlar ”fort” om tid eller om fart?']],
    ['Vad får du veta om hur hunden sprang?','Tänk på någon som vinner ett lopp. Hur springer den?'],
    '”Fort” och ”snabbt” betyder ungefär samma sak. De är synonymer.', { instr:'Välj det ord som betyder ungefär samma sak.' }),
  V('I vilket par betyder orden ungefär samma sak?', 'börja – starta',
    [['börja – sluta','Vad händer när något slutar? Är det samma sak som att det börjar?'],['börja – vänta','Har något börjat om man fortfarande väntar?']],
    ['Tänk på en match. Vilka två ord kan du använda om samma stund?','Pröva: ”Matchen ska börja nu.” Byt sedan ut ”börja”.'],
    'En match kan börja eller starta. Det betyder ungefär samma sak. ”Sluta” är motsatsen.', { instr:'Välj rätt par.' }),
  T('Ett beskrivande ord kommer tre gånger. Vilket?\n\n”Det var en fin dag. Vi åkte till en fin sjö. På kvällen såg vi en fin solnedgång.”', 'fin', [],
    ['Vad får du veta om dagen, sjön och solnedgången?','Titta på ordet precis före ”dag”, ”sjö” och ”solnedgång”.'],
    '”Fin” upprepas tre gånger. Byt till exempel till ”solig dag” och ”klar sjö”. Då säger texten mer.',
    'Inte riktigt. Vilket ord beskriver både dagen, sjön och solnedgången?'),
  V('Vad är en synonym?', 'Ett ord som betyder ungefär samma sak',
    [['Ett ord som betyder precis tvärtom','Det kallas motsatsord. Hur är det med ”glad” och ”lycklig”?'],['Ett ord som har lika många bokstäver','Handlar synonymer om hur ord ser ut eller vad de betyder?']],
    ['Tänk på ”glad” och ”lycklig”. Hur hör de ihop?','En synonym kan ofta byta plats med det första ordet.'],
    'Synonymer betyder ungefär samma sak, till exempel ”glad” och ”lycklig”.'),
  V('”Katten gick så tyst att ingen hörde den.”\n\nVilket ord säger att någon går tyst?', 'smög',
    [['stampade','Hörs det när någon stampar?'],['rusade','Säger ”rusade” något om ljud, eller om fart?']],
    ['Hur går du om ingen får höra dig?','Vilket ord passar i en kurragömma där du inte vill bli hittad?'],
    '”Smög” betyder att gå tyst och försiktigt. Ett enda ord säger det som ”gick tyst” säger.', { instr:'Välj det ord som passar.' }),
  N('Du vill byta ”bra” mot ”skön”. I vilken mening passar det?\n\n1. Kartan är bra.\n2. Fåtöljen är bra.\n3. Lösningen är bra.', 2,
    [[1,'Använder man ordet ”skön” om en karta? Vad kan vara skönt för kroppen?'],[3,'Använder man ordet ”skön” om en lösning? Vad kan vara skönt för kroppen?']],
    ['Vad brukar man kalla skönt?','Vilken av sakerna känns bra för kroppen?'],
    'En fåtölj kan vara skön att sitta i. En karta eller en lösning är bra på ett annat sätt.')
];

const S2 = [
  V('”En hård vind blåste från havet.”\n\nVilket ord passar bäst i stället för ”hård”?', 'stark',
    [['kantig','En sten kan vara kantig. Kan en vind vara det?'],['stel','En kall hand kan vara stel. Kan en vind vara det?']],
    ['Vad menar man med en hård vind?','Pröva varje ord före ”vind”. Vilket brukar man säga?'],
    '”Hård” betyder olika saker. Om vind betyder det stark. Därför måste synonymen passa i meningen.', { instr:'Välj det ord som passar.' }),
  V('”Vi måste skynda oss till bussen.” Vad betyder ”skynda oss”?', 'raska på',
    [['vila oss','Hinner man med bussen om man vilar?'],['sakta ner','Går det fortare eller långsammare då?']],
    ['Vad gör du om bussen snart går?','Betyder det att gå fortare eller långsammare?'],
    'Att raska på är att skynda sig. ”Sakta ner” betyder motsatsen.'),
  V('”– Akta, bollen kommer! ___ Elias över hela planen.” Vilket ord passar bäst?', 'ropade',
    [['viskade','Hörs en viskning över hela planen?'],['mumlade','Hör någon varningen om Elias mumlar?']],
    ['Ska det höras långt eller bara nära?','Elias varnar någon som står långt bort. Hur låter det då?'],
    'Varningen ska höras över hela planen. Då passar ”ropade”. Det säger mer än ”sa”.', { instr:'Välj det ord som passar i luckan.' }),
  V('Ordet ”rolig” kommer två gånger:\n\n”Vi hade en rolig dag. Vi åkte en rolig karusell.”\n\nVad passar bäst i stället för ”rolig” före ”karusell”?', 'häftig',
    [['god','Vad är det man säger är gott? Passar det om en karusell?'],['trogen','En vän kan vara trogen. Passar det om en karusell?']],
    ['Vad kan man säga om en karusell som man gillar?','Läs meningen högt med varje ord. Vilket låter rätt?'],
    '”En häftig karusell” låter naturligt, och du slipper upprepa ”rolig”.', { instr:'Välj det ord som passar.' }),
  N('Du vill byta ”bra” mot ”nyttig”. I vilken mening passar det?\n\n1. Filmen var bra.\n2. Pennan är bra.\n3. Soppan är bra för kroppen.', 3,
    [[1,'Vad menar man när en film är bra? Är det något för kroppen?'],[2,'En penna kan vara bra att skriva med. Vad kan vara nyttigt för kroppen?']],
    ['Vad betyder ”nyttig”?','Vad brukar man kalla nyttigt: något man ser, skriver med eller äter?'],
    '”Nyttig” betyder ungefär bra för kroppen. Därför passar det om soppan.'),
  V('Vilken mening säger tydligast hur det lät?', 'Grinden gnisslade i vinden.',
    [['Grinden lät mycket i vinden.','Du får veta att den lät. Men vet du vilket ljud det var?'],['Grinden hördes i vinden.','Du får veta att den hördes. Men vet du vilket ljud det var?']],
    ['I vilken mening kan du nästan höra ljudet?','Jämför orden efter ”Grinden”. Vilket är namnet på ett särskilt ljud?'],
    '”Gnisslade” är ett särskilt ljud. ”Lät” och ”hördes” kan vara vilket ljud som helst.', { instr:'Jämför meningarna.' }),
  V('”Majas röst är ljus, men pappas röst är ___.” Vilket motsatsord passar?', 'mörk',
    [['svart','Ljus och svart kan vara färger. Men vad säger man om en röst?'],['smal','Är ”smal” motsatsen till ”ljus” eller till ”bred”?']],
    ['Hur låter en röst som inte är ljus?','Pröva varje ord före ”röst”. Vilket brukar man säga?'],
    'En låg röst kallas mörk. Motsatsordet måste också passa i meningen.', { instr:'Välj det ord som passar i luckan.' }),
  T('Skriv motsatsordet till ”tidigt”.\n\n”Vi kom inte tidigt till festen. Vi kom ___.”', 'sent', ['försent','för sent','sen','sena'],
    ['Hade festen redan börjat när de kom?','Vad är motsatsen till att vara tidig?'],
    '”Sent” är motsatsen till ”tidigt”.',
    'Inte riktigt. De kom inte i god tid. Vad är motsatsen till ”tidigt”?'),
  V('Noah byter ut ord i sin text. Vilket byte blev konstigt?', '”Glassen var god” blev ”Glassen var snäll”.',
    [['”Huset var stort” blev ”Huset var enormt”.','Säger man så om hus? Betyder orden ungefär samma sak?'],['”Hunden var glad” blev ”Hunden var lycklig”.','Kan man säga så om en hund? Betyder orden ungefär samma sak?']],
    ['Läs varje ny mening högt. Vilken låter fel?','”God” kan betyda olika saker. Vad betyder det om mat?'],
    'En god person är snäll, men en god glass smakar bra. Därför måste du pröva ordet i meningen.', { instr:'Hitta felet.' })
];

const S3 = [
  V('Vilken rad går från lite blöt till mycket blöt?', 'fuktig – blöt – genomblöt',
    [['blöt – fuktig – genomblöt','Vilket är blötast: något fuktigt eller något blött?'],['genomblöt – blöt – fuktig','Åt vilket håll går den raden: mot mer eller mindre vatten?']],
    ['Vilket ord använder du om en handduk som nästan har torkat?','”Genom” betyder att vattnet har gått hela vägen in. Var ska det ordet stå?'],
    '”Fuktig” är lite blöt. ”Genomblöt” är så blöt det går. Synonymer kan vara olika starka.', { instr:'Välj rätt ordning.' }),
  V('Vad är skillnaden mellan att viska och att mumla?', 'Att viska är tyst, att mumla är otydligt.',
    [['Att viska är otydligt, att mumla är högt.','Hörs ett mumlande långt bort? Hur pratar du när du viskar?'],['Att viska är argt, att mumla är glatt.','Måste man vara arg för att viska? Hur låter orden när någon mumlar?']],
    ['När viskar du? När är det någon som mumlar?','Kan man höra varje ord när någon mumlar?'],
    'Den som viskar pratar med svag röst. Den som mumlar pratar så att orden hörs dåligt.'),
  V('Du skriver om en lugn kväll vid sjön: ”Vågorna ___ mot bryggan.” Vilket ord passar till stämningen?', 'kluckade',
    [['dånade','Hur låter något som dånar? Känns det lugnt?'],['dundrade','Hur låter något som dundrar? Känns det lugnt?']],
    ['Ska vågorna vara stora eller små?','Säg orden högt. Vilket låter mjukt och stilla?'],
    '”Kluckade” är ett litet och mjukt ljud. ”Dånade” och ”dundrade” hör till en storm.', { instr:'Välj det ord som passar i luckan.' }),
  V('Vilken mening gör skeppet kusligt?', 'Golvet knarrade i det dunkla skeppet.',
    [['Golvet var nyputsat i det vackra skeppet.','Vilken känsla ger ”nyputsat” och ”vackra”?'],['Golvet var gjort av trä i det stora skeppet.','Får du någon särskild känsla av orden, eller bara fakta?']],
    ['Vilka ord får dig att bli på din vakt?','Tänk på ljud och ljus. Vad brukar finnas i en kuslig berättelse?'],
    '”Knarrade” och ”dunkla” ger ett läskigt ljud och lite ljus. Ordvalet skapar stämningen.', { instr:'Jämför meningarna.' }),
  N('Att spana är att titta noga efter något. I vilken mening passar det att byta ”tittade” mot ”spanade”?\n\n1. Kaptenen tittade efter land från däcket.\n2. Sara tittade på en film i soffan.\n3. Omar tittade på sina nya skor.', 1,
    [[2,'Letar Sara efter något, eller följer Sara en film?'],[3,'Letar Omar efter skorna? Vem är det som söker något långt borta?']],
    ['Vem är det som letar efter något?','Den som spanar har inte sett det än. I vilken mening är det så?'],
    'Kaptenen letar med blicken efter land. Sara och Omar ser redan det de tittar på.'),
  V('Ali säger: ”Synonymer betyder exakt samma sak. Man kan alltid byta dem.” Vad är det bästa svaret?', 'Nej, ordet måste passa i meningen.',
    [['Ja, det gör ingen skillnad alls vilket ord man väljer.','Kan du säga både ”en god kaka” och ”en snäll kaka”?'],['Nej, synonymer betyder alltid motsatsen till varandra.','Vad kallas ord som betyder motsatsen?']],
    ['Tänk på ordet ”god”. Kan du alltid byta det mot ”snäll”?','Synonymer betyder ungefär samma sak. Vad säger ordet ”ungefär”?'],
    'Synonymer liknar varandra, men de är sällan helt lika. Därför prövar man ordet i meningen.'),
  V('”Cyklisten bromsade före den skarpa kurvan.”\n\nVilket ord passar bäst i stället för ”skarpa”?', 'tvära',
    [['vassa','En skarp kniv är vass. Säger man så om en kurva?'],['starka','En skarp smak kan vara stark. Säger man så om en kurva?']],
    ['Hur ser kurvan ut om man måste bromsa?','”Skarp” kan betyda olika saker. Vad betyder det om en kurva?'],
    'En skarp kurva svänger mycket. Då säger man ”tvär”. En skarp kniv är däremot vass.', { instr:'Välj det ord som passar.' }),
  T('Orden handlar om värme. Vilket är starkast?\n\nvarm – het – ljummen', 'het', ['hett','heta'],
    ['Vilket ord passar om vatten som nästan kokar?','Ordna orden från minst varmt till varmast. Vilket kommer sist?'],
    'Ljummen är lite varm. Varm är mer. Het är så varmt att man kan bränna sig.',
    'Inte riktigt. Vilket ord använder du om något som du kan bränna dig på?'),
  V('”Sara gick till stranden. Sara gick över sanden. Sara gick ut i vattnet.”\n\nByt ut ”gick” i den sista meningen. Vilket ord betyder att gå i vatten?', 'vadade',
    [['strosade','Att strosa är att gå långsamt. Vilket ord hör ihop med vatten?'],['trippade','Att trippa är att gå med små steg. Vilket ord hör ihop med vatten?']],
    ['Vad gör man när man går i vatten som når till knäna?','Tänk på stövlar och en bäck. Vad gör du när du går över?'],
    'Att vada är att gå i vatten. Ett exakt ord säger mer och gör att du slipper upprepa ”gick”.', { instr:'Välj det ord som passar.' })
];

/* ---------- Del 2: Ordens jobb ---------- */
const VERB = { instr:'Välj rätt ord.' };
const O1 = [
  V('Vilket ord är ett substantiv?\n\n”Ali målar en båt.”', 'båt',
    [['målar','Går det att säga ”en målar”? Vad gör Ali?'],['en','Är ”en” namnet på en sak? Vad är det Ali målar?']],
    ['Vilket ord är namnet på en sak?','Pröva testfrasen ”en ___” med orden.'],
    'Man kan säga ”en båt”. En båt är en sak. Därför är ”båt” ett substantiv.', VERB),
  V('Vilket ord är ett verb?\n\n”Farfar bakar varma bullar.”', 'bakar',
    [['bullar','Bullar är saker. Vad gör farfar?'],['varma','”Varma” säger hur bullarna är. Vad gör farfar?']],
    ['Vad är det farfar gör?','Pröva testfrasen ”jag ___” med orden.'],
    'Man kan säga ”jag bakar”. Det är något man gör. Därför är ”bakar” ett verb.', VERB),
  V('Vilket ord är ett adjektiv?\n\n”Den gröna grodan hoppar.”', 'gröna',
    [['grodan','Grodan är ett djur. Vilket ord säger hur den är?'],['hoppar','”Hoppar” är något grodan gör. Vilket ord säger hur den är?']],
    ['Hur är grodan?','Leta efter ordet som beskriver. Vad säger det om grodan?'],
    '”Gröna” säger hur grodan är. Därför är det ett adjektiv.', VERB),
  T('Vilket ord är ett verb?\n\n”Fåglarna sjunger i trädet.”', 'sjunger', ['sjunga'],
    ['Vad gör fåglarna?','Pröva testfrasen ”jag ___” med varje ord.'],
    'Man kan säga ”jag sjunger”. Det är något man gör, alltså ett verb.',
    'Inte riktigt. Pröva ordet efter ”jag”. Vad är det fåglarna gör?'),
  V('Vilket ord passar i testfrasen ”en ___ häst”?', 'pigg',
    [['stol','En stol är en sak. Vilket ord säger hur hästen är?'],['springer','”Springer” är något hästen gör. Vilket ord säger hur den är?']],
    ['Vad kan man säga om hur en häst är?','Läs högt: ”en stol häst”, ”en pigg häst”, ”en springer häst”.'],
    '”En pigg häst” låter rätt. ”Pigg” säger hur hästen är. Det är ett adjektiv.', VERB),
  V('Vad berättar ett adjektiv?', 'Hur något är',
    [['Vad någon gör','Det berättar ett verb. Tänk på ”röd” och ”mjuk”. Vad säger de?'],['Vad en sak heter','Det berättar ett substantiv. Tänk på ”röd” och ”mjuk”. Vad säger de?']],
    ['Tänk på orden ”röd”, ”mjuk” och ”liten”. Vad säger de?','Pröva: ”en mjuk katt”. Vad får du veta om katten?'],
    'Adjektiv beskriver. De säger hur något är, till exempel röd, mjuk eller liten.'),
  N('I vilken rad är alla tre orden verb?\n\n1. stol – måne – sked\n2. rund – mjuk – glad\n3. läsa – hoppa – skriva', 3,
    [[1,'Pröva ”jag stol”. Låter det rätt? Vilka ord är saker man gör?'],[2,'De orden säger hur något är. Vilka ord är saker man gör?']],
    ['Vilka ord är något man kan göra?','Sätt ”att” före orden, till exempel ”att stol”. Var låter det rätt?'],
    'Man kan säga ”att läsa”, ”att hoppa” och ”att skriva”. De är verb. Rad 1 är substantiv och rad 2 är adjektiv.'),
  V('Vilket ord är inte ett substantiv?', 'skriva',
    [['lampa','Går det att säga ”en lampa”? Vad säger det om ordet?'],['fönster','Går det att säga ”ett fönster”? Vad säger det om ordet?']],
    ['Vilka ord är namn på saker?','Sätt ”en” eller ”ett” före varje ord. Vilket låter fel?'],
    'Man säger ”en lampa” och ”ett fönster”, men inte ”en skriva”. ”Skriva” är ett verb.', VERB),
  V('Omar sorterar tre ord. Ett har hamnat fel. Vilket?\n\nSubstantiv: cykel\nVerb: simma\nAdjektiv: gaffel', 'gaffel',
    [['cykel','Går det att säga ”en cykel”? Vad är det för ordklass?'],['simma','Går det att säga ”att simma”? Vad är det för ordklass?']],
    ['Pröva varje ord i sin testfras. Vilket låter fel?','Adjektiv passar i ”en ___ katt”. Pröva det.'],
    'Man kan inte säga ”en gaffel katt”. Man säger ”en gaffel”. Ordet är ett substantiv.', { instr:'Hitta felet.' })
];

const O2 = [
  V('Vilka två ord är adjektiv?\n\n”Den ivriga valpen gräver en djup grop.”', 'ivriga och djup',
    [['valpen och grop','Valpen är ett djur och gropen en sak. Vilka ord säger hur de är?'],['gräver och djup','Ett av orden säger hur något är. Men vad gör valpen?']],
    ['Hur är valpen? Hur är gropen?','Leta efter ordet som står precis före ”valpen” och före ”grop”.'],
    '”Ivriga” beskriver valpen och ”djup” beskriver gropen. Båda är adjektiv.', VERB),
  T('Vilket ord är ett substantiv?\n\n”Vi spelar på en gammal gitarr.”', 'gitarr', ['en gitarr','gitarren'],
    ['Vilket ord är namnet på en sak?','Pröva ”en ___” med ett ord i taget. Vilket passar utan något mer efter?'],
    'Man kan säga ”en gitarr”. Det är en sak, alltså ett substantiv.',
    'Inte riktigt. Leta efter namnet på en sak. Vad är det de spelar på?'),
  V('Vilket ord är ett substantiv?\n\n”Vi har en rolig idé.”', 'idé',
    [['rolig','”Rolig” beskriver något. Vad är det som är roligt?'],['har','Pröva ”jag har” och ”en har”. Vilken ordklass passar?']],
    ['Man kan inte ta på allt som är substantiv. Vad är det de har?','Pröva ”en ___”. Vilket ord kan stå där och sedan punkt?'],
    'Man kan säga ”en idé”. Substantiv är inte bara saker man kan ta på. De kan också vara tankar.', VERB),
  N('Vilken mening har inget adjektiv?\n\n1. Den röda draken flyger över taket.\n2. En liten mus äter ost.\n3. Pojken öppnar ett fönster.\n4. Vi har en ny cykel.', 3,
    [[1,'Hur är draken? I vilken mening finns inget sådant ord?'],[2,'Hur är musen? I vilken mening finns inget sådant ord?'],[4,'Hur är cykeln? I vilken mening finns inget sådant ord?']],
    ['Leta efter ett beskrivande ord i varje mening. Var hittar du inget?','Fråga ”hur är den?” om draken, musen, fönstret och cykeln.'],
    'I de andra meningarna finns ”röda”, ”liten” och ”ny”. I mening 3 får vi inte veta hur något är.'),
  V('Vilken mening har mönstret adjektiv – substantiv – verb?', 'Hungriga getter äter.',
    [['Getter äter gräs.','Vilket är första ordet? Säger det hur något är?'],['Getterna är hungriga.','Var i meningen står adjektivet? Var ska det stå?']],
    ['Vilken sorts ord ska komma först?','Fråga om varje ord: är det hur något är, vad det heter eller vad det gör?'],
    '”Hungriga” är adjektiv, ”getter” är substantiv och ”äter” är verb.', { instr:'Välj rätt mening.' }),
  V('Vilket ord är ett verb?\n\n”Månen är rund.”', 'är',
    [['rund','”Rund” säger hur månen ser ut. Vilket ord passar efter ”jag”?'],['månen','Månen är något man kan se. Vilket ord passar efter ”jag”?']],
    ['Verb är inte bara saker man gör. Vilket ord passar i ”jag ___”?','Låtsas att det var i går. Vilket ord byts då ut?'],
    'Man kan säga ”jag är”. I går heter det ”var”. Därför är ”är” ett verb.', VERB),
  V('Du vill ändra hur huset är. Vilket ord byter du ut?\n\n”Ett mysigt hus ligger vid sjön.”', 'mysigt',
    [['hus','Då blir det något annat än ett hus. Vilket ord beskriver huset?'],['ligger','Det är verbet. Vilket ord beskriver huset?']],
    ['Vilken ordklass säger hur något är?','Tänk dig att huset blir läskigt i stället. Vilket ord försvinner då?'],
    '”Mysigt” är adjektivet. Byter du det mot ”läskigt” blir huset helt annorlunda.', VERB),
  V('Vilket ord är varken substantiv, verb eller adjektiv?\n\n”Den lilla båten gungar.”', 'den',
    [['båten','Pröva ”en båt”. Vilken ordklass är det?'],['gungar','Pröva ”jag gungar”. Vilken ordklass är det?'],['lilla','”Lilla” beskriver båten. Vilken ordklass är det?']],
    ['Pröva testfraserna på varje ord. Vilket passar inte i någon av dem?','Leta efter ett kort ord. Säger det vad något heter, gör eller är?'],
    '”Den” passar inte i någon testfras. Det hör till en annan ordklass, som du får lära dig senare.', VERB),
  V('Elias säger: ”Simhall är ett verb. Man simmar ju där.” Vad är det bästa svaret?', 'Nej, det heter ”en simhall”.',
    [['Ja, för det handlar om att simma.','Går det att säga ”jag simhall”? Vad är en simhall?'],['Nej, det säger hur något är.','Går det att säga ”en simhall katt”? Vad är en simhall?']],
    ['Är en simhall något man gör, eller är det en plats?','Pröva ”en simhall”, ”jag simhall” och ”en simhall katt”.'],
    'En simhall är en plats, och man säger ”en simhall”. Därför är det ett substantiv. Verbet är ”simma”.', { instr:'Hitta felet i det Elias säger.' })
];

const O3 = [
  T('Substantivet ”regn” har ett verb som är släkt med det. Skriv verbet i luckan.\n\n”Ta med paraplyet, för det ___ ute.”', 'regnar', [],
    ['Vad gör regnet just nu?','Ordet börjar likadant som ”regn”. Vilket slut behövs?'],
    '”Regn” är ett substantiv och ”regnar” är ett verb. Orden liknar varandra men har olika jobb.',
    'Inte riktigt. Börja med ”regn” och lägg till ett slut. Hur säger du att det pågår nu?'),
  N('I vilken mening är ”ringar” ett substantiv?\n\n1. Omar ringar in rätt svar.\n2. Sara har två ringar på handen.\n3. Läraren ringar in datumet.', 2,
    [[1,'Där gör Omar något. Var är ”ringar” namnet på saker?'],[3,'Där gör läraren något. Var är ”ringar” namnet på saker?']],
    ['Samma ord kan ha olika jobb. Var är det en sak?','Pröva att sätta ”flera” före ”ringar”. I vilken mening går det?'],
    'I mening 2 är ringar saker: en ring, flera ringar. I de andra meningarna är det något man gör, alltså verb.'),
  V('Adjektiv ändrar form. Vilket ord passar i luckan?\n\nen snäll hund – ett snällt djur – flera ___ hundar', 'snälla',
    [['snäll','Den formen passar efter ”en”. Vad säger du när det är flera?'],['snällt','Den formen passar efter ”ett”. Vad säger du när det är flera?']],
    ['Hur många hundar är det i luckan?','Pröva samma sak med ”glad”: en glad, ett glatt, flera …'],
    'När det är flera slutar adjektivet ofta på -a: flera snälla hundar.', { instr:'Välj det ord som passar i luckan.' }),
  V('Hiba säger: ”Glädje är ett adjektiv. Det betyder ju glad.”\n\nHur visar du att ”glädje” är ett substantiv?', 'Man kan säga ”en stor glädje”.',
    [['Man kan säga ”jag glädje”.','Säg det högt. Låter det rätt? Vilken testfras hör till substantiv?'],['Man kan säga ”en glädje katt”.','Säg det högt. Låter det rätt? Vilken testfras hör till substantiv?']],
    ['Vilken testfras hör till substantiv?','Säg alla tre högt. Vilken låter som riktig svenska?'],
    '”Glädje” är namnet på en känsla. Det kan stå efter ”en stor”. Adjektivet är ”glad”, som i ”en glad katt”.'),
  V('Vilken mening har mönstret adjektiv – substantiv – verb – adjektiv – substantiv?', 'Trötta kor äter färskt gräs.',
    [['Kor äter grönt gräs på ängen.','Vilken sorts ord är först? Vilken sort ska det vara?'],['Trötta kor vilar på ängen.','Starten stämmer. Vilka två sorters ord ska komma efter verbet?']],
    ['Vilket slags ord ska meningen börja med?','Kontrollera ett ord i taget. Hur många adjektiv ska det vara?'],
    'Trötta (adjektiv) kor (substantiv) äter (verb) färskt (adjektiv) gräs (substantiv).', { instr:'Välj rätt mening.' }),
  N('Hur många adjektiv finns det i meningen?\n\n”Den pigga hästen galopperar över det våta fältet mot ett rött stall.”', 3,
    [[1,'Du har hittat ett, men det finns fler. Hur är hästen, fältet och stallet?'],[2,'Du är nära. Hur är hästen, fältet och stallet?'],[4,'Något ord för mycket. Vilka ord säger hur något är?']],
    ['Hur är hästen? Hur är fältet? Hur är stallet?','Skriv upp substantiven först. Vilket ord beskriver varje substantiv?'],
    'Adjektiven är pigga, våta och rött. De beskriver hästen, fältet och stallet.', { instr:'Skriv svaret som ett tal.' }),
  V('”Boken ligger på bordet.”\n\nMaja säger: ”Där finns inget verb. Ingen rör sig ju.” Vad är det bästa svaret?', 'Nej, man kan säga ”jag ligger”.',
    [['Ja, för verb är alltid rörelser.','Pröva ”jag sover”. Är det en rörelse? Är det ett verb?'],['Nej, för ”bordet” är verbet.','Pröva ”ett bord”. Vilken ordklass är det?']],
    ['Måste man röra sig för att ett ord ska vara ett verb?','Pröva testfrasen ”jag ___” med varje ord i meningen om boken.'],
    'Man kan säga ”jag ligger”, och i går heter det ”låg”. Därför är ”ligger” ett verb. Verb behöver inte vara rörelse.'),
  V('Amira sorterar ord från en mening. Ett ord har hamnat fel. Vilket?\n\n”Den kloka ugglan vaktar boet.”\n\nSubstantiv: ugglan, boet\nVerb: vaktar, kloka', 'kloka',
    [['vaktar','Pröva ”jag vaktar”. Står ordet i rätt grupp?'],['boet','Pröva ”ett bo”. Står ordet i rätt grupp?']],
    ['Pröva testfraserna på varje ord. Vilket står i fel grupp?','Vad får du veta om ugglan? Vilken ordklass beskriver?'],
    '”Kloka” säger hur ugglan är. Man kan säga ”en klok katt”. Det är ett adjektiv.', { instr:'Hitta felet.' }),
  V('Så här är meningen från början: ”En trött pilot landar.”\n\nI vilken mening är det bara substantivet som är utbytt?', 'En trött mås landar.',
    [['En pigg pilot landar.','Vilket ord är nytt? Säger det hur någon är, eller vem det är?'],['En trött pilot sover.','Vilket ord är nytt? Säger det vad någon gör, eller vem det är?']],
    ['Vilket ord i den första meningen är substantivet?','Jämför ett ord i taget. Vilket ord är nytt i varje mening?'],
    '”Pilot” är substantivet. Det har bytts mot ”mås”. I de andra meningarna är adjektivet eller verbet utbytt.', { instr:'Jämför meningarna.' })
];

omrade({ arskurs:'4', amne:'svenska', omrade:'sprakbruk', namn:'Språkbruk',
  vadKanDu:[
    { del:'svenska-ak4-synonymer', spar:1, uppgift:S1[4] },
    { del:'svenska-ak4-ordklasser', spar:1, uppgift:O1[1] },
    { del:'svenska-ak4-synonymer', spar:1, uppgift:S1[8] },
    { del:'svenska-ak4-ordklasser', spar:2, uppgift:O2[0] },
    { del:'svenska-ak4-synonymer', spar:2, uppgift:S2[2] },
    { del:'svenska-ak4-ordklasser', spar:2, uppgift:O2[3] },
    { del:'svenska-ak4-synonymer', spar:3, uppgift:S3[6] },
    { del:'svenska-ak4-ordklasser', spar:3, uppgift:O3[1] }
  ],
  delar:{
'svenska-ak4-synonymer': {
  titel:'Säg det på ett annat sätt',
  forklaring:[
    '[[Synonymer|synonym]] är ord som betyder ungefär samma sak. Två exempel är ”glad” och ”lycklig”. Ett [[motsatsord]] betyder tvärtom, till exempel ”varm” och ”kall”.',
    'Synonymer är sällan helt lika. ”Ledsen” och ”förtvivlad” liknar varandra, men ”förtvivlad” är mycket starkare.',
    'När samma ord kommer många gånger kallas det [[upprepning]]. Byt ut några av orden. Läs meningen högt och lyssna om det nya ordet passar.'
  ],
  exempel:{ titel:'Exempel: Byt ut ”bra”', steg:[
    'Meningen är: ”Sången är bra.”',
    'Vad menar jag? Den är fin att lyssna på.',
    'Jag prövar ”nyttig sång”. Det låter konstigt.',
    'Jag prövar ”vacker sång”. Det passar, och det säger mer.'] },
  ord:{
    'synonym':'Ett ord som betyder ungefär samma sak som ett annat ord.',
    'motsatsord':'Ett ord som betyder tvärtom.',
    'upprepning':'När samma ord kommer många gånger.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    uppgift:'Skriv 3–5 meningar om en plats där du har varit, till exempel ett badhus, en marknad eller en skog. Orden ”bra”, ”fin” och ”rolig” får inte vara med. Välj ord som säger mer.',
    checklista:['Har du skrivit 3–5 meningar?','Är texten fri från ”bra”, ”fin” och ”rolig”?','Finns det minst två ord som beskriver hur något är?','Har du undvikit att upprepa samma ord i onödan?'],
    exempel:'Vi åkte till badhuset. Vattnet var varmt och skönt.',
    modell:{
      1:'Vi åkte till badhuset. Vattnet var varmt och skönt. Jag susade ner i den långa rutschkanan.',
      2:'I lördags gick vi till marknaden på torget. Det doftade nybakat bröd överallt. Försäljarna ropade ut sina priser. Jag valde en saftig melon och bar den hela vägen hem.',
      3:'Skogen vaknade sakta. Dimman smög mellan stammarna, och en hackspett trummade långt borta. Morfar hällde upp ångande choklad i våra muggar. Vi satt tysta på den mjuka mossan och lyssnade. Sedan bröt solen igenom, och allt började glittra.'
    }
  }
},
'svenska-ak4-ordklasser': {
  titel:'Ordens jobb',
  forklaring:[
    'Ord har olika jobb i en mening. Ord med samma jobb hör till samma [[ordklass]].',
    '[[Substantiv]] är namn på saker, djur, personer och platser. Testa med ”en” eller ”ett”: en boll, ett hus.',
    '[[Verb]] berättar vad någon gör eller vad som händer. Testa med ”jag”: jag hoppar. [[Adjektiv]] berättar hur något är. Testa med ”en ___ katt”: en mjuk katt.',
    'Några ord, till exempel ”och”, passar inte i något av testerna. De hör till andra ordklasser.'
  ],
  exempel:{ titel:'Exempel: Testa orden i en mening', steg:[
    'Meningen är: ”En snabb hare korsar vägen.”',
    '”en hare” och ”en väg” går att säga. ”Hare” och ”vägen” är substantiv.',
    '”jag korsar” går att säga. ”Korsar” är ett verb.',
    '”en snabb katt” går att säga. ”Snabb” är ett adjektiv.'] },
  ord:{
    'ordklass':'En grupp ord som har samma jobb.',
    'substantiv':'Namn på saker, djur, personer och platser. Testa: en/ett ___.',
    'verb':'Ord för vad någon gör, är eller vad som händer. Testa: jag ___.',
    'adjektiv':'Ord som säger hur något är. Testa: en ___ katt.'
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
/* Böckerna, registren, träfflistorna och webbadresserna är egna. Adresserna slutar på .example. */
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
/* N(fråga, sidnummer, [[fel tal, förklaring]], ledtrådar, lösning, övrigt): eleven skriver ett sidnummer */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () =>
  numQ({ instr:'Skriv sidnumret.', prompt, answer, wrongs, hints, solution, ...mer });

const ruta = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
/* En lista ur en bok: [[ord, sidor]] blir en rad per ord */
const lista = (rubrik, rader) => FIG.lastext(rubrik, rader.map(([o, s]) => `${o} ... ${s}`));
const bok = (...delar) => ({ figure: delar.join('') });

/* ---------- Böckerna ---------- */
const VADER_I = lista('Innehåll: Boken om väder', [['Moln och regn', 4], ['Snö och is', 12], ['Blixt och dunder', 20], ['Vind och storm', 28], ['Register', 36]]);
const VADER_R = lista('Register: Boken om väder', [['blixt', 21], ['dimma', 8], ['hagel', 14], ['istapp', 17], ['kuling', 30], ['regnbåge', 10], ['snöflinga', 13], ['tromb', 33], ['åska', 22]]);
const VIKING_I = lista('Innehåll: Vikingarnas liv', [['Hemma på gården', 6], ['Mat och dryck', 14], ['Skepp och resor', 22], ['Hantverk och handel', 32], ['Gudar och sagor', 42], ['Register', 52]]);
const VIKING_R = lista('Register: Vikingarnas liv', [['ankare', 25], ['bröd', 16], ['hus', 8], ['kläder', 11], ['mynt', 39], ['Oden', 44], ['segel', 27], ['silver', 38], ['smed', 34], ['Tor', 46], ['åror', 26], ['ärtor', 17]]);
const RYMD_I = lista('Innehåll: Ut i rymden', [['Solen och månen', 4], ['Planeterna', 14], ['Stjärnor', 30], ['Resor i rymden', 40], ['Register', 52]]);
const RYMD_R = lista('Register: Ut i rymden', [['astronaut', '42, 47'], ['Jupiter', 22], ['kikare', 36], ['krater', '10, 17'], ['Mars', '20, 45'], ['måne', '8, 23'], ['raket', 41], ['rymddräkt', 47], ['rymdstation', 46], ['Saturnus', 24], ['stjärnbild', 33]]);

/* ---------- Del 1: Hitta snabbt (svenska-ak4-soka-i-faktabok) ---------- */
const F = {
  /* Spår 1 */
  kapitel: N('På vilken sida börjar kapitlet Blixt och dunder?', 20,
    [[12, 'Där börjar ett annat kapitel. Vilket tal står på samma rad som Blixt och dunder?'],
     [28, 'Där börjar kapitlet efter. Vilket tal står på samma rad som Blixt och dunder?']],
    ['Vad visar talen i listan?', 'Leta upp kapitlets namn. Följ raden åt höger med fingret.'],
    'På raden Blixt och dunder står talet 20. Kapitlet börjar på sidan 20.', bok(VADER_I)),
  regnbage: N('Du vill läsa om regnbågen. Vilken sida visar registret?', 10,
    [[30, 'Det talet hör till ordet kuling. Vilket tal står efter regnbåge?'],
     [13, 'Det talet hör till ordet snöflinga. Vilket tal står efter regnbåge?']],
    ['Vilken bokstav börjar ordet på? Var i alfabetet finns den?', 'Orden står i bokstavsordning. Gå nedåt i listan tills du ser R.'],
    'Regnbåge står bland orden på R. Efter ordet står talet 10, så du slår upp sidan 10.', bok(VADER_R)),
  ordnat: V('Titta på registret. Hur är orden ordnade?', 'I bokstavsordning',
    [['Efter sidnumren', 'Läs talen uppifrån och ner. Blir de större för varje rad?'],
     ['Efter hur långa orden är', 'Jämför regnbåge och tromb. Står det kortaste ordet först?']],
    ['Vad händer med den första bokstaven när du går nedåt?', 'Läs bara första bokstaven i varje ord. Jämför med alfabetet.'],
    'Registret börjar med ord på B och slutar med ett ord på Å. Orden följer alfabetet.', bok(VADER_R)),
  forstOrd: V('Tre ord ska stå i ett register. Vilket ord kommer först?', 'is',
    [['moln', 'Säg alfabetet från början. Kommer du till M före de andra bokstäverna?'],
     ['vind', 'V finns långt bak i alfabetet. Vilka bokstäver kommer före?']],
    ['Vilken bokstav börjar varje ord på?', 'Säg alfabetet tyst. Stanna vid den första bokstaven som passar ett av orden.'],
    'I kommer före M och V i alfabetet. Därför står is först.'),
  vart: V('Du vill se vilka kapitel en bok har. Var tittar du?', 'I innehållsförteckningen',
    [['I bokens register', 'Där står många enstaka ord. Vilken lista visar kapitlen?'],
     ['På bokens framsida', 'Där står oftast bara titel och författare. Vilken lista visar kapitlen?']],
    ['Vilken lista följer bokens delar från början till slut?', 'Listan finns ofta i början av boken.'],
    'Innehållsförteckningen visar bokens kapitel i ordning. Registret visar enstaka ord.'),
  frost: V('Ordet frost ska in i registret. Var ska det stå?', 'Mellan dimma och hagel',
    [['Mellan blixt och dimma', 'De orden börjar på B och D. Kommer F mellan de bokstäverna?'],
     ['Mellan hagel och istapp', 'De orden börjar på H och I. Kommer F mellan de bokstäverna?']],
    ['Vilken bokstav börjar frost på?', 'Vilka bokstäver kommer precis före och efter F i alfabetet? Jämför med orden i listan.'],
    'F kommer efter D och före H. Därför ska frost stå mellan dimma och hagel.', bok(VADER_R)),
  slaUpp: V('Du undrar: ”Varför blir det dimma på morgonen?” Vilket ord letar du efter i registret?', 'dimma',
    [['varför', 'Många frågor börjar så. Vad handlar just den här frågan om?'],
     ['morgonen', 'Det berättar när det händer. Men vad är det du vill veta något om?']],
    ['Vad handlar frågan om?', 'Hela boken handlar om väder. Vilket ord är ett slags väder?'],
    'Frågan handlar om dimma. Det ordet leder dig till rätt sida.'),
  helaSno: N('Edvin vill läsa ett helt kapitel om snö. På vilken sida börjar det?', 12,
    [[4, 'Där börjar ett kapitel om annat väder. Vilket kapitel har snö i namnet?'],
     [20, 'Där har kapitlet om snö tagit slut. Var börjar det?']],
    ['Vilket kapitel handlar om det Edvin vill läsa?', 'Läs kapitlens namn först. Titta sedan på talet på samma rad.'],
    'Kapitlet Snö och is handlar om snö. Det börjar på sidan 12.', bok(VADER_I)),
  skumlas: V('Du letar efter ordet istapp på en sida med mycket text. Vad gör du först?', 'Letar snabbt med ögonen efter ordet',
    [['Läser hela sidan noga från början', 'Det går, men det tar lång tid. Hur kan du hitta ordet snabbare?'],
     ['Bläddrar vidare till nästa sida', 'Registret visade den här sidan. Hur kan du hitta ordet här?']],
    ['Behöver du läsa allt för att hitta ett enda ord?', 'Tänk på hur du hittar ditt eget namn på en klasslista.'],
    'Du skumläser: ögonen glider över texten tills du ser ordet. Sedan läser du noga just där.'),

  /* Spår 2 */
  segel: N('Du undrar vad ett segel var gjort av. Vilken sida leder registret dig till?', 27,
    [[22, 'Där börjar hela kapitlet om skepp. Vilken sida visar registret för segel?'],
     [38, 'Det talet hör till ordet silver. Vilket tal står efter segel?'],
     [34, 'Det talet hör till ordet smed. Vilket tal står efter segel?']],
    ['Vilket ord i frågan kan stå i ett register?', 'Flera ord börjar på S. Titta även på den andra bokstaven.'],
    'Det viktiga ordet är segel. I registret står segel med sidan 27.', bok(VIKING_I, VIKING_R)),
  allaMat: V('Du vill läsa mycket om vikingarnas mat. Vilken lista passar bäst?', 'Innehållet, för det visar ett helt kapitel',
    [['Registret, för där står orden bröd och ärtor', 'Då hittar du två enstaka sidor. Var hittar du flera sidor om mat i rad?'],
     ['Registret, för där står alla kapitel i ordning', 'Titta på registret igen. Är det kapitel som står där?']],
    ['Vill du hitta ett enda ord eller en större del av boken?', 'Jämför listorna. Vilken av dem visar bokens stora delar?'],
    'Innehållet visar kapitlet Mat och dryck. Där finns flera sidor om mat efter varandra.', bok(VIKING_I, VIKING_R)),
  nal: V('Vilken rad står i rätt bokstavsordning?', 'mynt – nyckel – nål',
    [['mynt – nål – nyckel', 'Två ord börjar på N. Kommer Å eller Y först i alfabetet?'],
     ['nyckel – nål – mynt', 'Titta på ordens första bokstav. Kommer M före eller efter N?']],
    ['Vad gör du när två ord börjar på samma bokstav?', 'Jämför den andra bokstaven i orden på N. Tänk på hur alfabetet slutar.'],
    'M kommer före N. Sedan jämför du y och å i nyckel och nål. Y kommer före Å.'),
  slade: V('Ett ord står på fel plats i det här registret. Vilket?', 'släde',
    [['smycke', 'Jämför smycke med spjut. Kommer M före P i alfabetet?'],
     ['svärd', 'Vilka bokstäver kommer efter S i orden? Är V sist av dem?']],
    ['Alla ord börjar på S. Vad jämför du då?', 'Skriv upp den andra bokstaven i varje ord. Följer de alfabetet hela vägen?'],
    'De andra bokstäverna är k, m, p, l, v. L ska komma före m, så släde ska stå efter sköld.',
    bok(lista('Ur ett register', [['sköld', 35], ['smycke', 36], ['spjut', 33], ['släde', 29], ['svärd', 41]]))),
  hamn: V('Ordet hamn finns inte i bokens register. I vilket kapitel börjar du leta?', 'Skepp och resor',
    [['Hemma på gården', 'Vad gör man i en hamn? Hör det ihop med en gård?'],
     ['Gudar och sagor', 'Där står det mest om vad vikingarna trodde på. Vad finns i en hamn?']],
    ['Vad brukar finnas i en hamn?', 'Välj det kapitel som handlar om nästan samma sak.'],
    'I en hamn finns skepp. Därför är kapitlet Skepp och resor en bra plats att börja på.', bok(VIKING_I)),
  tor: T('Du undrar: ”Vilket vapen hade guden Tor?” Vilket ord i registret slår du upp?', 'Tor', ['guden Tor'],
    ['Vem handlar frågan om?', 'Leta i registret efter ett ord som också finns i frågan.'],
    'Frågan handlar om Tor, och namnet finns i registret. Orden guden och vapen finns inte där.',
    'Jämför frågan med registret. Vilket ord finns på båda ställena?', { instr:'Skriv ett ord ur registret.', ...bok(VIKING_R) }),
  silver: V('Registret visar att silver finns på sidan 38. I vilket kapitel ligger den sidan?', 'Hantverk och handel',
    [['Skepp och resor', 'Kapitlet börjar på sidan 22. Vilken är den sista sidan innan nästa kapitel börjar?'],
     ['Gudar och sagor', 'På vilken sida börjar det kapitlet? Är 38 före eller efter?']],
    ['Mellan vilka två tal i listan ligger 38?', 'Ett kapitel slutar precis innan nästa kapitel börjar.'],
    'Hantverk och handel börjar på sidan 32. Nästa kapitel börjar på sidan 42. Sidan 38 ligger mellan dem.', bok(VIKING_I)),
  sked: V('Ordet sked ska in i registret. Var ska det stå?', 'Mellan silver och smed',
    [['Mellan segel och silver', 'Jämför den andra bokstaven: e, k och i. Kommer K före I?'],
     ['Mellan smed och Tor', 'Jämför den andra bokstaven i smed och sked. Vilken kommer först?']],
    ['Flera ord börjar på S. Vilken bokstav jämför du då?', 'Titta på den andra bokstaven i segel, silver och smed. Var passar k in?'],
    'Den andra bokstaven avgör: i, k, m. Därför står sked efter silver och före smed.', bok(VIKING_R)),
  narRegister: V('När är registret snabbare än innehållsförteckningen?', 'När du letar efter ett visst ord',
    [['När du vill se alla kapitel', 'Står kapitlen i registret? Vilken lista visar bokens delar?'],
     ['När du vill läsa hela boken', 'Då börjar du på första sidan. När behöver du hitta en enda sida?']],
    ['Vad står på varje rad i ett register?', 'Tänk på vad du redan måste veta för att kunna leta i bokstavsordning.'],
    'Registret visar ord och sidnummer. Vet du vilket ord du söker kommer du direkt till rätt sida.'),

  /* Spår 3 */
  tvaTal: V('I registret står två tal efter Mars. Vad betyder det?', 'Mars tas upp på två olika sidor',
    [['Mars tas upp på alla sidor från 20 till 45', 'Då skulle det stå 20–45. Vilket tecken står mellan talen här?'],
     ['Mars har ett kapitel som är 45 sidor långt', 'Vad visar talen i ett register: antal sidor eller sidnummer?']],
    ['Vad visar ett tal i ett register?', 'Titta på tecknet mellan talen. Jämför med andra ord som har två tal.'],
    'Kommatecknet skiljer två sidnummer åt. Det står om Mars på sidan 20 och på sidan 45.', bok(RYMD_R)),
  storst: V('Du vill veta vilken planet som är störst. Vilken plan passar bäst för den här boken?', 'Skumläsa kapitlet Planeterna',
    [['Slå upp störst i registret', 'Leta bland orden på S. Finns ordet med?'],
     ['Slå upp planet i registret', 'Leta efter ordet i registret. Vad gör du om det inte finns?']],
    ['Vilka av frågans ord finns i någon av listorna?', 'Pröva varje plan i listorna. Vilken leder till en sida?'],
    'Varken störst eller planet står i registret. Kapitlet Planeterna handlar om alla planeter, så där kan du jämföra dem.', bok(RYMD_I, RYMD_R)),
  klader: N('Du vill veta vad astronauter har på sig utanför rymdskeppet. Vilken enda sida verkar bäst?', 47,
    [[42, 'Där står det om astronauter. Finns det en sida som också handlar om deras kläder?'],
     [46, 'Den sidan handlar om en rymdstation. Vilket ord i registret handlar om kläder?'],
     [41, 'Den sidan handlar om en raket. Vilket ord i registret handlar om kläder?']],
    ['Vilka två ord i registret hör ihop med frågan?', 'Jämför sidnumren för de två orden. Finns något tal på båda raderna?'],
    'Astronaut finns på sidorna 42 och 47. Rymddräkt finns på sidan 47. Där tas båda upp.', bok(RYMD_R)),
  felTal: V('Ett sidnummer i registret måste vara fel. Vilket ord hör det till?', 'stjärnbild',
    [['Jupiter', 'I vilket kapitel ligger sidan 22? Passar Jupiter där?'],
     ['Venus', 'I vilket kapitel ligger sidan 18? Passar Venus där?']],
    ['I vilket kapitel borde varje ord stå?', 'Kontrollera ett ord i taget. Var börjar och slutar kapitlet?'],
    'Kapitlet Stjärnor är sidorna 30–39. Sidan 43 ligger i själva registret, så talet för stjärnbild är fel.',
    bok(lista('Innehåll: Natthimlen', [['Solen och månen', 4], ['Planeterna', 14], ['Stjärnor', 30], ['Register', 40]]),
        lista('Register: Natthimlen', [['Jupiter', 22], ['månen', 8], ['stjärnbild', 43], ['Venus', 18]]))),
  stjarnord: V('Fyra ord börjar nästan likadant. Vilken rad står i bokstavsordning?', 'stjärna – stjärnbild – stjärnfall – stjärnklar',
    [['stjärna – stjärnbild – stjärnklar – stjärnfall', 'Jämför de två sista orden. Kommer K före F?'],
     ['stjärnbild – stjärna – stjärnfall – stjärnklar', 'Jämför de två första orden. Vilken bokstav kommer efter stjärn?']],
    ['Vilken är den första bokstaven som skiljer orden åt?', 'Täck över stjärn i varje ord. Jämför bokstaven som kommer sedan.'],
    'Efter stjärn kommer a, b, f och k. De bokstäverna avgör ordningen.'),
  angmaskin: V('Lo hittar inte ångmaskin i ett register. Lo har letat bland orden på A. Vad behöver Lo veta?', 'Orden på Å står efter orden på Z',
    [['Orden på Å står direkt före orden på B', 'Säg slutet av alfabetet. Var hamnar Å?'],
     ['Orden på Å står aldrig med i ett register', 'Många svenska ord börjar på Å. Var i alfabetet finns bokstaven?']],
    ['Är A och Å samma bokstav?', 'Säg alfabetet från X till slutet.'],
    'Å är en egen bokstav. Alfabetet slutar X, Y, Z, Å, Ä, Ö. Lo ska leta nästan längst bak.'),
  flera: V('Omar vill hitta alla sidor där boken tar upp månar. Vad ska Omar göra?', 'Slå upp måne i registret',
    [['Läsa kapitlet Solen och månen', 'Det är en bra början. Men kan månar tas upp i andra kapitel också?'],
     ['Läsa kapitlet Planeterna', 'Där kan det stå om månar. Men är det enda stället?']],
    ['Kan samma sak tas upp i flera kapitel?', 'Vilken av listorna kan visa flera sidnummer för samma ord?'],
    'Registret visar måne på sidorna 8 och 23. De ligger i två olika kapitel, så ett kapitel räcker inte.', bok(RYMD_I, RYMD_R)),
  vilkenFraga: V('Vilken fråga får du snabbast svar på i innehållsförteckningen?', 'Vilket kapitel är längst?',
    [['Står det något om kikare?', 'Kikare är ett enstaka ord. I vilken lista står sådana ord?'],
     ['Var står det om Saturnus?', 'Saturnus är ett enda namn. Vilken lista visar sidan för ett visst ord?']],
    ['Vilken fråga handlar om bokens stora delar?', 'Kikare, Saturnus eller kapitel: vad står på raderna i en innehållsförteckning?'],
    'Med kapitlens sidnummer kan du räkna ut hur långa de är. Kikare och Saturnus slår du upp i registret.'),
  stegen: V('Du vill veta hur en raket startar. Vilken ordning är bäst?', 'välj ord – registret – sidan – skumläs',
    [['registret – välj ord – skumläs – sidan', 'Hur vet du vad du ska leta efter i registret?'],
     ['välj ord – sidan – registret – skumläs', 'Hur vet du vilken sida du ska slå upp?']],
    ['Vad måste du veta innan du kan leta i registret?', 'Fråga vid varje steg: Vad behöver jag ha gjort före det här?'],
    'Först väljer du ordet raket. Registret ger sidnumret. Du slår upp sidan och skumläser efter ordet.')
};

/* ---------- Del 2: Bra sökord (svenska-ak4-sokord) ---------- */
const DRAKE = ruta('Sökning: bygga drake',
  'Bygg en egen drake. Vi visar steg för steg. hobbyklubben.example',
  'Drakar till halva priset! Köp före söndag. drakaffaren.example',
  'Drakar förr i tiden. Läs om hur de såg ut. drakmuseet.example');
const SPARK = ruta('Sökning: sparkcykel',
  'Sparkcykelns historia. Så såg de första ut. hjulmuseet.example',
  'Nya sparkcyklar! Fri frakt i dag. sparkaffaren.example',
  'Jag tycker att sparkcykel är roligare än allt annat! lovesblogg.example');

const S = {
  /* Spår 1 */
  honung: V('Du undrar: ”Hur gör bin honung?” Vilka sökord är bäst?', 'bin honung',
    [['hur gör', 'Läs bara de orden. Vet du då vad frågan handlar om?'],
     ['gör bin', 'Ett viktigt ord saknas. Vad är det bina gör?']],
    ['Vilka ord berättar vad frågan handlar om?', 'Stryk ord som kan stå i nästan vilken fråga som helst.'],
    'Bin och honung berättar vad frågan handlar om. Orden hur och gör passar i många frågor.'),
  stryk: V('Någon söker med fyra ord. Vilket ord behövs inte?', 'egentligen',
    [['giraff', 'Stryk ordet i tanken. Vet du då vilket djur det gäller?'],
     ['hals', 'Stryk ordet i tanken. Vet du då vad på djuret det gäller?']],
    ['Vilket ord säger ingenting om djuret?', 'Stryk ett ord i taget. När är det fortfarande tydligt vad personen vill veta?'],
    'Giraff, hals och längd visar vad personen vill veta. Ordet egentligen berättar inget nytt.',
    ruta('Sökrutan', 'giraff hals längd egentligen')),
  vilkenReklam: V('Vilken av träffarna är reklam?', 'drakaffaren.example',
    [['hobbyklubben.example', 'Vad vill den sidan visa dig? Vill den sälja något?'],
     ['drakmuseet.example', 'Den sidan berättar om gamla drakar. Vilken träff vill att du köper något?']],
    ['Vilken sida vill att du ska köpa en vara?', 'Leta efter ord som handlar om pengar.'],
    'Orden halva priset och köp visar att sidan vill sälja drakar. Då är det reklam.', DRAKE),
  valjDrake: V('Du vill bygga en drake själv. Vilken träff väljer du?', 'hobbyklubben.example',
    [['drakaffaren.example', 'Där finns färdiga drakar. Vad är det du vill göra?'],
     ['drakmuseet.example', 'Där får du läsa om gamla drakar. Vad är det du vill göra?']],
    ['Vad vill du kunna göra när du har läst sidan?', 'Läs vad varje sida handlar om. Jämför med det du vill veta.'],
    'Hobbyklubben visar steg för steg hur man bygger. De andra sidorna svarar inte på din fråga.', DRAKE),
  traff: V('Du söker och får en lista med sidor. Vad kallas varje sida i listan?', 'en träff',
    [['en sökruta', 'Det är platsen där du skriver. Vad kallas det du får fram?'],
     ['ett sökord', 'Det är vad du skriver när du söker. Vad kallas det du får fram?']],
    ['Är det något du skriver eller något du får?', 'Ordet används också när en pil hamnar på en piltavla.'],
    'En sida som sökmotorn visar kallas en träff. Sökordet skriver du själv i sökrutan.'),
  asikt: V('Vilken mening är en åsikt?', 'Innebandy är roligare än fotboll.',
    [['Innebandy spelas med klubba och boll.', 'Går det att kontrollera? Vad är det för sorts mening då?'],
     ['En fotbollsmatch har två halvlekar.', 'Går det att kontrollera? Vad är det för sorts mening då?']],
    ['Vilken mening kan två personer tycka olika om?', 'Fakta går att kontrollera. En åsikt är vad någon tycker.'],
    'Vad som är roligast tycker människor olika om. De andra meningarna går att kontrollera.'),
  tomater: V('Alvas sökning är lång. Vilka ord räcker?', 'odla tomater',
    [['jag undrar', 'Läs bara de orden. Vad vill Alva veta något om?'],
     ['hur man', 'Så kan många frågor börja. Vad vill Alva göra?']],
    ['Vad vill Alva lära sig?', 'Välj ett ord för det Alva vill göra och ett för växten.'],
    'Odla och tomater är de viktiga orden. Resten av orden behövs inte.',
    ruta('Alvas sökning', 'hej jag undrar hur man kan odla tomater')),
  fluga: V('Ines vill läsa om flugor som surrar. Sökordet fluga ger träffar om finkläder. Vilket ord lägger Ines till?', 'insekt',
    [['kostym', 'Vilken sorts fluga hör ihop med en kostym?'],
     ['knyta', 'Vilken sorts fluga kan man knyta?']],
    ['Ordet fluga betyder två saker. Vilken menar Ines?', 'Välj ett ord som bara passar ihop med djuret.'],
    'Fluga är både ett djur och något man har till skjorta. Ordet insekt visar att Ines menar djuret.'),
  hjalm: V('Vad vill den här sidan att du ska göra?', 'Köpa en hjälm',
    [['Lära dig trafikregler', 'Står det något om regler på sidan? Vilket ord säger vad du ska göra?'],
     ['Lämna tillbaka en hjälm', 'Är hjälmarna nya eller använda? Vilket ord säger vad du ska göra?']],
    ['Vem har gjort sidan, och varför?', 'Vad händer när man beställer något i en butik?'],
    'Sidan kommer från en butik som vill att du beställer. Den är reklam.',
    ruta('En träff', 'Nya cykelhjälmar i åtta färger. Beställ i dag! hjalmbutiken.example')),

  /* Spår 2 */
  vikt: V('Du undrar: ”Hur tungt är ett flygplan?” Vilka sökord är bäst?', 'flygplan vikt',
    [['hur tungt', 'Ett viktigt ord saknas. Vad är det du vill veta något om?'],
     ['ett flygplan', 'Då kan du få allt om flygplan. Vad är det du vill veta om dem?']],
    ['Vilket ord säger vad det gäller, och vilket säger vad du vill veta?', 'Du får byta ut ett ord i frågan mot ett annat.'],
    'Flygplan visar vad det gäller. Vikt är ett bra ord för hur tungt något är.'),
  ost: V('Vera undrar varför det är hål i vissa ostar. Sökordet hål ger träffar om golf. Vilken sökning är bättre?', 'ost hål',
    [['varför hål', 'Kan golf fortfarande komma med? Vilket ord visar vad Vera menar?'],
     ['runda hål', 'Finns det runda hål även på en golfbana? Vad är det Vera undrar över?']],
    ['Vad är det hålen finns i?', 'Välj det ord som inte har med golf att göra.'],
    'Hål finns i mycket. Med ordet ost blir det tydligt vilka hål Vera menar.'),
  blogg: V('Vad innehåller träffen från Loves blogg?', 'En åsikt',
    [['Fakta', 'Går det att kontrollera vad som är roligast?'],
     ['Reklam', 'Försöker Love sälja något till dig?']],
    ['Berättar Love hur något är, eller vad Love känner?', 'Läs meningens första ord. Vad brukar komma efter de orden?'],
    'Orden jag tycker visar att det är en åsikt. Andra kan tycka något annat.', SPARK),
  historia: V('Du undrar när de första sparkcyklarna kom. Vilken träff väljer du, och varför?', 'Museet, för sidan handlar om förr i tiden',
    [['Affären, för den har många olika sparkcyklar', 'Affären visar nya sparkcyklar. Vad vill du veta?'],
     ['Loves blogg, för Love gillar sparkcyklar mest', 'Love berättar vad Love tycker. Får du svar på din fråga?']],
    ['Vilken sida handlar om samma sak som din fråga?', 'Fråga om varje träff: Vem har gjort sidan, och varför?'],
    'Museet vill berätta om sparkcykelns historia. Affären vill sälja, och Love skriver vad Love tycker.', SPARK),
  baklanges: V('Någon har sökt på: vulkan utbrott Island. Vilken fråga hör till sökorden?', 'När hade en vulkan utbrott på Island?',
    [['Hur många människor bor det på Island?', 'Bara ett av sökorden passar. Vad handlar de andra orden om?'],
     ['Hur hög är den högsta vulkanen i världen?', 'Vilka sökord finns inte med i den frågan?']],
    ['Vilka av sökorden finns i varje fråga?', 'Pricka av de tre sökorden mot en fråga i taget.'],
    'Bara den frågan handlar om vulkan, utbrott och Island på samma gång.'),
  begrepp: T('Vad kallas en text eller bild som vill få dig att köpa något?', 'reklam', ['annons','en annons','annonser','reklamen'],
    ['Vad ser du ofta på busshållplatser och före filmer?', 'Den kan finnas i en tidning, på en skylt eller på internet.'],
    'Det kallas reklam. Den som gör reklam vill sälja något.',
    'Tänk på det som visas mellan två program på tv. Vad kallas det?'),
  dragkedja: V('Samir vill laga en dragkedja men får konstiga träffar. Vilka sökord är bättre?', 'laga dragkedja',
    [['trasig jacka', 'Det kan handla om hål också. Vad på jackan är trasigt?'],
     ['laga grej', 'Vet någon annan vilken grej Samir menar?']],
    ['Vilka ord i sökningen är otydliga?', 'Byt ut grej mot det som saken heter.'],
    'Ordet grej kan betyda vad som helst. Laga och dragkedja säger precis vad Samir behöver.',
    ruta('Samirs sökning', 'grej på jacka sönder')),
  avsandare: V('Du vill veta vem som har gjort en sida. Vad gör du?', 'Letar efter ett namn på sidan',
    [['Räknar bilderna på sidan', 'Säger antalet bilder något om vem som har gjort sidan?'],
     ['Tittar på sidans färger', 'Kan två olika personer välja samma färger? Vad skiljer dem åt?']],
    ['Vad behöver du veta om den som har skrivit?', 'Det står ofta högst upp, längst ner eller under rubriken Om oss.'],
    'Det kan vara en person, en förening eller ett företag. Namnet visar vem som står bakom sidan.'),
  pennor: V('En pennbutik skriver: ”Våra pennor är bäst i världen!” Varför räcker det inte som fakta?', 'Butiken vill sälja sina pennor',
    [['Texten är för kort för att vara sann', 'Kan en kort mening vara sann? Titta på vem som har skrivit.'],
     ['Butiker får inte skriva om pennor', 'Butiker skriver ofta om det de säljer. Vad vill de att du ska göra?']],
    ['Vem har skrivit meningen?', 'Vad händer om många tror på butikens mening?'],
    'Butiken tjänar pengar om du tror på meningen. Vad som är bäst är dessutom något man kan tycka olika om.'),

  /* Spår 3 */
  slott: V('Kim vill veta vad man åt på slott på medeltiden. Sökordet slott ger träffar om hotell. Vilken sökning är bäst?', 'slott mat medeltiden',
    [['slott mat hotell', 'Vilka träffar vill Kim bli av med? Hjälper ordet hotell?'],
     ['gamla slott medeltiden', 'Tiden är med. Men vad vill Kim veta om slotten?']],
    ['Vilka tre saker handlar Kims fråga om?', 'Kontrollera varje sökning: Finns platsen, tiden och det Kim undrar över med?'],
    'Slott är platsen, medeltiden är tiden och mat är det Kim undrar över. Alla tre behövs.'),
  tunga: V('Adam vill veta hur tungan känner smak. Sökordet tunga ger träffar om tunga vikter. Vad är problemet?', 'Ordet tunga betyder två saker',
    [['Ordet tunga är felstavat', 'Jämför stavningen med Adams fråga. Är den likadan?'],
     ['Ordet tunga behöver ett frågetecken', 'Skulle tecknet visa vilken tunga Adam menar?']],
    ['Vad betyder tunga i Adams fråga, och vad betyder det i träffarna?', 'Säg två meningar med ordet tunga. Betyder det samma sak i båda?'],
    'Tunga kan vara en del av munnen eller betyda att något väger mycket. Sökningen tunga smak är tydligare.'),
  kudde: V('Vad är den här träffen?', 'Reklam som liknar en faktasida',
    [['En faktasida utan reklam', 'Läs hela träffen. Vem har gjort sidan, och vad vill den?'],
     ['En åsikt från en kund', 'Är det en kund som skriver? Titta på orden ”vår” och adressen.']],
    ['Vad lovar början av träffen, och vad vill slutet?', 'Fråga dig vem som tjänar pengar på att du läser.'],
    'Rubriken lovar fakta om sömn. Men sidan kommer från en affär som vill sälja sin kudde.',
    ruta('En träff', 'Fem fakta om sömn – och varför du behöver vår nya kudde! kuddaffaren.example')),
  olika: V('Två faktasidor ger olika svar på din fråga. Vad är bäst att göra?', 'Jämföra med en faktasida till',
    [['Välja det svar du gillar mest', 'Blir ett svar sant för att du gillar det? Hur kan du kontrollera?'],
     ['Ta svaret som stod högst upp', 'Visar platsen i listan vilket svar som stämmer?']],
    ['Hur kan du ta reda på vilket svar som stämmer?', 'Tänk på vad du gör när två kompisar berättar olika om samma sak.'],
    'Med en tredje sida ser du om något av svaren får stöd. En bok eller en bibliotekarie kan också hjälpa.'),
  husdjur: V('Nora söker på: bästa husdjuret. Nora får nästan bara åsikter. Varför?', 'Människor tycker olika om vad som är bäst',
    [['Det finns inga fakta om olika husdjur', 'Kan man ta reda på vad ett husdjur äter? Vilket ord i sökningen handlar om tycke?'],
     ['Nora skulle ha skrivit en längre fråga', 'Titta på orden i stället för antalet. Vilket av dem handlar om tycke?']],
    ['Vilket av de två orden går inte att mäta?', 'Jämför med sökningen husdjur mat. Vad är det för skillnad?'],
    'Ordet bästa handlar om vad någon tycker. Sökord som husdjur mat eller husdjur skötsel passar bättre för fakta.'),
  tvaFragor: V('Vilken fråga behöver två olika sökningar?', 'Hur görs papper och vem uppfann saxen?',
    [['Hur görs nytt papper av gamla tidningar?', 'Hur många saker vill personen veta? Kan en enda sida ge svaret?'],
     ['Vem uppfann saxen och när hände det?', 'Båda delarna handlar om samma sak. Kan en enda sida ge svaret?']],
    ['Vilken fråga handlar om två helt olika saker?', 'Välj sökord till varje fråga. När passar orden inte ihop?'],
    'Papper och saxens uppfinnare är två olika ämnen. Sök på dem var för sig.'),
  istapp: V('Milo söker på: is som hänger från taket. I en träff ser Milo ordet istapp. Vad är smartast nu?', 'Söka igen med ordet istapp',
    [['Söka igen med samma ord', 'Vad har Milo lärt sig av träffen? Hur kan det användas?'],
     ['Söka igen med ännu fler småord', 'Hjälper småord? Vad heter det som Milo letar efter?']],
    ['Vad fick Milo veta av träffen?', 'Ett ord som säger precis vad saken heter kan ersätta många andra ord.'],
    'Milo hittade det rätta namnet. Med istapp kan Milo få träffar som handlar om just det.'),
  hopprep: V('Reklam kan också innehålla fakta. Vilken mening i reklamen går att kontrollera?', 'Repet är 3 meter långt.',
    [['Det är roligast på rasten.', 'Kan två personer tycka olika om det?'],
     ['Alla kommer att älska det.', 'Kan butiken veta vad alla kommer att tycka?']],
    ['Vilken mening kan du pröva själv?', 'Tänk dig att du har repet framför dig. Vad kan du ta reda på med ett verktyg?'],
    'Längden går att mäta. De andra meningarna handlar om vad någon tycker eller tror.',
    ruta('Hopprepet Studs', 'Repet är 3 meter långt. Det är roligast på rasten. Alla kommer att älska det. studsbutiken.example')),
  snygg: V('Theo säger: ”Sidan är snygg, så den måste vara sann.” Vilket svar till Theo är bäst?', 'Nej, för utseendet visar inte vad som är sant',
    [['Nej, för snygga sidor är alltid reklam', 'Kan ett museum ha en snygg sida? Vad säger utseendet egentligen?'],
     ['Ja, för ingen lägger ner tid på något som är fel', 'Kan någon lägga ner tid på något som inte stämmer?']],
    ['Vad berättar färger och bilder om innehållet?', 'Tänk dig en sida med fel fakta. Kan den ändå vara fin?'],
    'Även en sida med fel fakta kan vara snygg. Theo behöver ta reda på vem som har skrivit och varför.')
};

omrade({
  arskurs: 4, amne: 'svenska', omrade: 'informationssokning-och-kallkritik', namn: 'Informationssökning och källkritik',
  vadKanDu: [
    { del:'svenska-ak4-soka-i-faktabok', spar:1, uppgift:F.kapitel },
    { del:'svenska-ak4-sokord', spar:1, uppgift:S.honung },
    { del:'svenska-ak4-soka-i-faktabok', spar:2, uppgift:F.segel },
    { del:'svenska-ak4-sokord', spar:2, uppgift:S.historia },
    { del:'svenska-ak4-soka-i-faktabok', spar:2, uppgift:F.nal },
    { del:'svenska-ak4-sokord', spar:2, uppgift:S.ost },
    { del:'svenska-ak4-soka-i-faktabok', spar:3, uppgift:F.storst },
    { del:'svenska-ak4-sokord', spar:3, uppgift:S.kudde }
  ],
  delar: {
    'svenska-ak4-soka-i-faktabok': {
      titel: 'Hitta snabbt',
      forklaring: [
        'Du behöver inte läsa en hel faktabok för att få svar på en fråga. Boken har två listor som hjälper dig.',
        '[[Innehållsförteckningen|innehållsförteckning]] finns ofta i början. Den visar bokens [[kapitel]] i ordning. Ibland står det bara Innehåll.',
        '[[Registret|register]] finns ofta i slutet. Det visar ord i [[bokstavsordning]] med [[sidnummer]]. Börjar två ord på samma bokstav? Jämför då nästa bokstav.',
        'När du har hittat sidan kan du [[skumläsa]] tills du ser ditt ord.'
      ],
      exempel: { titel: 'Exempel: Hur fungerar en broms på en cykel?', steg: [
        'Välj det viktigaste ordet i frågan: broms.',
        'Leta efter B i registret. Där står: bagagehållare 30, broms 18, däck 12.',
        'Slå upp sidan 18.',
        'Skumläs sidan tills du ser ordet broms. Läs noga just där.'
      ] },
      ord: {
        'innehållsförteckning': 'En lista med bokens kapitel i ordning.',
        'kapitel': 'En del av en bok med en egen rubrik.',
        'register': 'En lista med ord i bokstavsordning. Den visar vilka sidor orden finns på.',
        'bokstavsordning': 'Samma ordning som alfabetet, från A till Ö. Å, Ä och Ö kommer sist.',
        'sidnummer': 'Numret på en sida i boken.',
        'skumläsa': 'Titta snabbt över en text för att hitta ett ord.'
      },
      antal: 8,
      spar: {
        1: [F.kapitel, F.regnbage, F.ordnat, F.forstOrd, F.vart, F.frost, F.slaUpp, F.helaSno, F.skumlas],
        2: [F.segel, F.allaMat, F.nal, F.slade, F.hamn, F.tor, F.silver, F.sked, F.narRegister],
        3: [F.tvaTal, F.storst, F.klader, F.felTal, F.stjarnord, F.angmaskin, F.flera, F.vilkenFraga, F.stegen]
      }
    },
    'svenska-ak4-sokord': {
      titel: 'Bra sökord',
      forklaring: [
        'När du söker på internet skriver du [[sökord]] i en [[sökmotor]]. Välj två eller tre viktiga ord. Småord som hur, är och det behövs sällan.',
        'Blir [[träffarna|träff]] fel? Byt ut ett ord eller lägg till ett som visar vad du menar.',
        'Alla träffar är inte fakta. En del är [[reklam]]. Andra visar någons [[åsikt]]. Fråga dig: Vem har gjort sidan, och varför?'
      ],
      exempel: { titel: 'Exempel: Hur byggs en bro över vatten?', steg: [
        'Stryk ord som inte behövs. Kvar blir: bro bygga vatten.',
        'En träff säger: ”Köp en modellbro i trä!” Den sidan vill sälja. Det är reklam.',
        'En annan säger: ”Jag tycker att broar är vackra.” Det är en åsikt.',
        'En tredje kommer från ett bromuseum och visar hur broar byggs. Den svarar på frågan.'
      ] },
      ord: {
        'sökord': 'De viktiga ord du skriver när du söker.',
        'sökmotor': 'En tjänst på internet som hjälper dig att hitta sidor.',
        'träff': 'En sida som sökmotorn visar när du har sökt.',
        'reklam': 'Text eller bild som vill få dig att köpa något.',
        'åsikt': 'Vad någon tycker. Andra kan tycka något annat.'
      },
      antal: 8,
      spar: {
        1: [S.honung, S.stryk, S.vilkenReklam, S.valjDrake, S.traff, S.asikt, S.tomater, S.fluga, S.hjalm],
        2: [S.vikt, S.ost, S.blogg, S.historia, S.baklanges, S.begrepp, S.dragkedja, S.avsandare, S.pennor],
        3: [S.slott, S.tunga, S.kudde, S.olika, S.husdjur, S.tvaFragor, S.istapp, S.hopprep, S.snygg]
      }
    }
  }
});

})();
/* === SLUT: informationssokning-och-kallkritik === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler === */
/* Svenska åk 4: dubbelteckning, och stor bokstav med punkt, frågetecken och utropstecken.
   Eget område (finns inte i Lektionsguiden, se innehall/egna-omraden.js). Alla meningar är egna.
   Appens svarsjämförelse bortser från stor/liten bokstav och . ! ? sist. Därför skriver eleven aldrig
   svar där det avgör: del 2 har bara val, antal och radnummer. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, ord, [andra godkända svar], ledtrådar, lösning, felförklaring, tillägg): eleven skriver ett ord */
const T = (prompt, answer, accept, hints, solution, fel, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => String(raw).trim() ? fel : null, ...mer });
/* N(fråga, tal, [[feltal, förklaring], …], ledtrådar, lösning, tillägg): eleven skriver ett nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv numret.', prompt, answer, wrongs, hints, solution, ...mer });
const ANTAL = { instr:'Skriv antalet som en siffra.' };
const LUCKA = { instr:'Välj det som passar i luckan.' };
const LUCKOR = { instr:'Välj orden som passar i luckorna.' };
const HELA = { instr:'Skriv hela ordet, även bokstäverna i luckan.' };
const rader = (...r) => ({ figure: FIG.lastext(null, r) });

/* ---------- Del 1: Dubbelteckning ---------- */
const D1 = [
  V('I vilket ord är den första vokalen lång?', 'apa',
    [['kappa','Två p följer efter a. Vad säger det om vokalen?'],['natt','Två t följer efter a. Vad säger det om vokalen?']],
    ['I vilket ord kan du dra ut på a när du säger det?','Titta efter vokalen a. Hur många konsonanter följer i varje ord?'],
    'I ”apa” är det första a långt. Då skrivs p en gång. I ”kappa” och ”natt” är a kort, och konsonanten är dubbel.'),
  V('”Amira höll ett ___ på scenen. Utanför stod en hög ___.”', 'tal – tall',
    [['tall – tal','Vad gör man på en scen? Vad kan vara högt och stå ute?'],['tall – tall','Det ena ordet är ett träd. Kan man hålla det på scenen?']],
    ['Vad betyder orden? Ett av dem är ett träd.','Trädet har kort a. Vad händer då med l?'],
    'Ett tal är något man säger inför andra. Det har långt a och ett l. En tall är ett träd. Det har kort a och två l.', LUCKOR),
  T('Djuret säger mjau och jagar möss. Ordet har fyra bokstäver och börjar på ”ka”. Vad heter djuret?', 'katt', ['en katt'],
    ['Låter a långt eller kort i ordet?','Två bokstäver är kvar. Bara ett konsonantljud hörs efter a. Hur visar du det?'],
    'Det är en katt. A är kort och bara ett konsonantljud följer. Därför skrivs t dubbelt.',
    'Inte riktigt. Ordet ska ha fyra bokstäver. Hur skriver du konsonanten efter ett kort a?'),
  T('”Noah sprang till bu_en, men den hade redan åkt.”\n\nI luckan ska det stå s eller ss. Vilket ord är det?', 'bussen', [],
    ['Vad var det som hade åkt?','Man kan busa med någon. Där är u långt. Är u långt eller kort i ordet här?'],
    'Det är bussen. U är kort och bara ett konsonantljud följer. Därför skrivs s dubbelt.',
    'Inte riktigt. Jämför med ”busa”, där u är långt. Hur låter u i ordet här, och hur syns det?', HELA),
  V('I vilket ord hörs två olika konsonanter efter vokalen?', 'kant',
    [['boll','Där står två bokstäver, men är de olika?'],['mugg','Där står två bokstäver, men är de olika?']],
    ['Vilka bokstäver står efter vokalen i varje ord?','Leta efter ordet där de två sista bokstäverna inte är likadana.'],
    'I ”kant” hörs både n och t efter a. Då skrivs de en gång var. I ”boll” och ”mugg” är det samma konsonant två gånger.'),
  N('I hur många av orden är den första vokalen kort?\n\nsol\nhatt\npenna\nbil\nkudde', 3,
    [[2,'Du har hittat några. I ”penna” är det den första vokalen du ska titta på. Vad följer efter den?'],[5,'Jämför ”bil” med ”sill”. I vilket av dem är vokalen lång?'],[4,'Titta på konsonanterna efter vokalen. I vilka ord är de dubbla?']],
    ['Vad brukar stå efter en kort vokal?','Titta på den första vokalen i varje ord. Vilka ord har dubbel konsonant efter den?'],
    'Det är tre ord: hatt, penna och kudde. Där är konsonanten dubbel. ”Sol” och ”bil” har lång vokal och en konsonant.', ANTAL),
  V('”Hiba tittade på sin ___. Den visade halv åtta.”', 'klocka',
    [['klokka','Du har hört att o är kort. Men dubbelt k skrivs på ett eget sätt. Hur är det i ”tack”?'],['kloka','Det ordet betyder smarta. Är o långt eller kort i ordet som visar tiden?']],
    ['Hur skrivs dubbelt k i svenska ord?','Tänk på hur ”tack” och ”jacka” skrivs.'],
    'O är kort i ”klocka”. Dubbelt k skrivs ck. ”Kloka” har långt o och betyder smarta.', LUCKA),
  T('”Maja hade glömt boken hemma. Därför gick Maja he_ och hämtade den.”\n\nI luckan ska det stå m eller mm. Vilket ord är det?', 'hem', [],
    ['Vad brukar hända med m när det står sist i ett ord?','Tänk på hur du skriver ”rum”. Det slutar på samma sätt.'],
    'Det är hem. M skrivs oftast enkelt sist i ett ord, fast vokalen är kort. I ”hemma” är e kort och m står mellan två vokaler. Då skrivs det dubbelt.',
    'Inte riktigt. Luckan står sist i ordet. Hur brukar m skrivas där?', HELA),
  V('I vilket ordpar kommer den långa vokalen först?', 'sil – sill',
    [['tack – tak','Vilket av de två orden har ck? Hur låter vokalen före ck?'],['buss – bus','Vilket av de två orden har dubbelt s? Hur låter vokalen där?']],
    ['Hur många konsonanter står efter en lång vokal?','Titta på det första ordet i varje par. Vilket slutar med en enda konsonant?'],
    '”Sil” har långt i och ett l. ”Sill” har kort i och två l. I de andra paren står ordet med kort vokal först.')
];

const D2 = [
  V('”Elias cyklade på en smal ___. Cykeln fick stå lutad mot en ___.”', 'väg – vägg',
    [['vägg – väg','Vad cyklar man på, och vad kan en cykel luta mot?'],['väg – väg','Kan en cykel stå lutad mot det man cyklar på?']],
    ['Vilket av orden är en del av ett hus?','Delen av huset har kort ä. Hur skrivs g då?'],
    'Man cyklar på en väg. Ordet har långt ä och ett g. En vägg är en del av ett hus. Ordet har kort ä och två g.', LUCKOR),
  T('”I dag läcker kranen lite. I går ___ den mycket.”\n\nSkriv ”läcker” i dåtid.', 'läckte', [],
    ['Vad ändras när något hände i går?','Börja med läck- och lägg till en ändelse. Behåll stavningen från ”läcker”.'],
    'Läcker blir läckte. Ck finns kvar när ordet böjs, även om t kommer efter.',
    'Inte riktigt. Ordet ska passa efter ”i går”. Ser början ut som i ”läcker”?'),
  V('Varför skrivs ”sand” med bara ett n?', 'Efter a hörs två olika konsonanter.',
    [['A är långt i ordet.','Jämför med ”sal”. Låter a likadant i båda orden?'],['N skrivs aldrig dubbelt.','Hur skriver du ”penna” och ”tunna”?']],
    ['Vilka ljud hörs efter a?','Jämför med ”lampa” och ”vante”. Vad har de gemensamt med ”sand”?'],
    'A är kort, men både n och d hörs efter det. När två olika konsonanter följer skrivs de oftast en gång var.'),
  V('I vilket ordpar skrivs m enkelt sist men dubbelt mellan två vokaler?', 'rum – rummet',
    [['lampa – lampor','Titta på vad som står efter m. Är det en vokal?'],['larm – larmet','Hur många m finns i det andra ordet?']],
    ['I vilket par ändras antalet m?','Titta på det andra ordet i varje par. Var står m mellan två vokaler?'],
    'I ”rum” står m sist och skrivs enkelt. I ”rummet” är u kort och m står mellan två vokaler. Då skrivs det dubbelt. Så är det också i hem – hemma.'),
  N('I en av raderna saknas en konsonant. Ett ord betyder därför något annat. Vilken rad är det?', 3,
    [[1,'I den raden säger alla ord det de ska. Vilken rad låter konstig om du läser precis det som står?'],[2,'”Letade” har långt e, så ett t räcker. Vilken rad låter konstig om du läser precis det som står?'],[4,'”Gott” har kort å-ljud och dubbelt t. Vilken rad låter konstig om du läser precis det som står?']],
    ['Vilken rad låter konstig om du läser precis det som står?','Titta på korta ord. Vad skulle ordet betyda om den sista konsonanten var dubbel?'],
    'I rad 3 står ”hat”, som är en känsla. Det ska vara ”hatt”. A är kort, så t skrivs dubbelt.',
    { instr:'Skriv radens nummer.', ...rader('1. Kattungen Sot var försvunnen.','2. Maja letade bakom varje buske.','3. I skjulet låg en gammal hat.','4. Där sov Sot gott.') }),
  V('”Sara gjorde sin ___ vid köksbordet.”', 'läxa',
    [['läxxa','Du har hört att ä är kort. Men finns det några ord med dubbelt x?'],['läcksa','Så låter det. Vilken enda bokstav har just de ljuden?']],
    ['Vilken bokstav låter som k och s tillsammans?','Tänk på hur du skriver ”yxa” och ”växa”.'],
    'Det heter läxa. X låter som två ljud, k och s. Det skrivs aldrig dubbelt i vanliga svenska ord.', LUCKA),
  T('”Vi fick le_a länge innan vi hittade nyckeln.”\n\nI luckan ska det stå t eller tt. Vilket ord är det?', 'leta', [],
    ['Vad gör man när något är borta?','Jämför med ”veta” och ”heta”. Är e långt eller kort där?'],
    'Det är leta. E är långt, precis som i ”veta” och ”heta”. Då skrivs t en gång.',
    'Inte riktigt. Jämför med ”veta”. Låter e likadant, och hur många t har det ordet?', HELA),
  V('Hiba skriver: ”Korgen är ful av äpplen.”\n\nHiba menar att inga fler får plats. Vad behöver ändras?', 'Skriv ”full” i stället för ”ful”.',
    [['Skriv ”korrgen” i stället för ”korgen”.','Efter o hörs både r och ett ljud till. Behövs då två r?'],['Skriv ”äplen” i stället för ”äpplen”.','Är ä långt eller kort i äpple? Vad händer då med p?']],
    ['Vad säger meningen om korgen just nu?','Vilket ord är motsatsen till ”tom”? Jämför med det som står.'],
    'Ful är motsatsen till vacker. Full är motsatsen till tom. Full har kort u och därför två l. ”Korgen” och ”äpplen” var redan rätt stavade.'),
  V('I vilken rad är ordningen kort – lång – kort vokal?', 'tupp – gris – häst',
    [['gris – tupp – häst','Det första ordet ska ha kort vokal. Hur låter i här?'],['tupp – häst – gris','Det sista ordet ska ha kort vokal. Hur låter i här?']],
    ['Vilket av de tre djuren har lång vokal i namnet?','Titta på konsonanterna efter vokalen. Vilket ord har bara en?'],
    '”Tupp” har dubbel konsonant och ”häst” har två olika konsonanter. Båda har kort vokal. ”Gris” har en konsonant och lång vokal.')
];

const D3 = [
  V('”Känna” har två n, men ”kände” har ett. Vad är den bästa förklaringen?', 'N skrivs enkelt när d följer.',
    [['Ä är långt i ”kände”.','Säg ”känna” och ”kände”. Låter ä olika?'],['I dåtid skrivs konsonanten alltid en gång.','Pröva med hoppa – hoppade. Hur många p finns i dåtid?']],
    ['Vilken bokstav står direkt efter n i de två orden?','Jämför med bränna – brände och känna – känt. Vad är likadant?'],
    'Ä är kort i båda orden. Men när ett ord böjs och n hamnar före d eller t skrivs det enkelt: kände, brände, känt.'),
  T('”En sann historia, ett sant svar.”\n\n”En tunn filt, ett ___ täcke.”\n\nSkriv rätt form av ”tunn”.', 'tunt', [],
    ['Vad händer med ”fin” när det står efter ”ett”?','Jämför ”sann” och ”sant”. Vad händer med n när t läggs till?'],
    'En tunn filt, ett tunt täcke. När t läggs till skrivs n enkelt, precis som i sann – sant.',
    'Inte riktigt. Det ska heta ”ett … täcke”. Vad läggs till sist, och vad händer med n då?'),
  V('I vilket ord är vokalen kort fast det bara står en konsonant efter?', 'den',
    [['ben','Säg ”ben” långsamt. Går det att dra ut på e?'],['tält','Vokalen är kort, men räkna konsonanterna efter ä. Hur många är de?']],
    ['Vilka av orden har kort vokal?','Räkna konsonanterna efter vokalen i de ord som har kort vokal.'],
    '”Den” har kort e men bara ett n. Några vanliga småord är undantag: den, han, hon, men, min. Dem får man lära sig.'),
  N('Alla luckor ska ha p eller pp. Hur många av orden ska ha pp?', 2,
    [[1,'Du är på väg. Finns det ett ord till med kort vokal före luckan?'],[3,'I ett av orden är vokalen lång. Pröva att dra ut på den. Vilket är det?'],[4,'Säg ”ropa” och ”hoppa”. I vilket av dem är vokalen lång? Vilka luckor är likadana?']],
    ['Är vokalen före luckan lång eller kort?','Jämför varje ord med ”ropa” och ”hoppa”. Vilket av dem liknar det?'],
    'Trappan och kappan har kort a och ska ha pp. Sopade och ropade har lång vokal och ska ha ett p.',
    { ...ANTAL, ...rader('Vi sprang uppför tra_an.','Farmor so_ade golvet.','Ta på dig ka_an, det blåser!','Ali ro_ade på hunden.') }),
  V('I vilken mening får klassen se svaret?', 'Läraren viste svaret för klassen.',
    [['Läraren visste svaret före klassen.','Ordet hör ihop med ”veta”. Får någon annan se svaret då?'],['Läraren visste att klassen kunde svaret.','Ordet hör ihop med ”veta”. Vad gör läraren med svaret här?']],
    ['Vad heter verben i grundform? Det ena är ”visa”.','Titta på antalet s. Vilket ord har långt i, som ”visa”?'],
    'Viste kommer av visa och har långt i. Visste kommer av veta och har kort i. Ett enda s ändrar vad som händer.'),
  V('I ”byggde” hörs både g och d efter y. Varför skrivs det ändå med två g?', 'Ordet är en form av ”bygga”.',
    [['Y är långt i ”byggde”.','Jämför med y i ”by”. Låter det likadant?'],['Alla verb i dåtid har dubbel konsonant.','Pröva med ”lekte” och ”läste”. Stämmer det?']],
    ['Vad heter verbet i grundform?','Jämför med hoppa – hoppade och läcka – läckte. Vad finns kvar när orden böjs?'],
    'Byggde är en form av bygga. Dubbla konsonanter brukar finnas kvar när ett ord böjs. Men m och n är undantag: glömma – glömde, känna – kände.'),
  V('Omar säger: ”Efter kort vokal skrivs alltid dubbel konsonant.”\n\nVilket ord visar att det inte alltid stämmer?', 'vind',
    [['snö','Kommer det någon konsonant efter vokalen här?'],['sol','Är vokalen lång eller kort? Omar talar bara om den ena sorten.']],
    ['Vilket ord måste ha kort vokal för att kunna motbevisa Omar?','Hitta ordet med kort vokal. Vilka konsonanter följer?'],
    'I ”vind” är i kort, men n och d är två olika konsonanter. Då skrivs de en gång var. ”Sol” och ”snö” har lång vokal och säger inget om Omars regel.'),
  V('Vilket ordpar visar att en enda konsonant kan ge ett helt nytt ord?', 'mata – matta',
    [['rum – rummet','Ett m till kom med. Men betyder orden olika saker?'],['hoppa – hoppade','Är det två olika ord, eller samma ord i två tider?']],
    ['I vilket par betyder orden helt olika saker?','Förklara varje ord för dig själv. Vilka två hör inte ihop?'],
    'Man kan mata en fågel, och en matta ligger på golvet. De andra paren är samma ord i olika former.'),
  V('”Vi väntade på bussen vid fel ___.”\n\nTänk på vilka två ord som det långa ordet är byggt av.', 'hållplats',
    [['hålplats','Då är det byggt av ”hål” och ”plats”. Vad gör bussen på platsen?'],['hållplatts','Början stämmer. Men hur många olika konsonanter hörs efter a i ”plats”?']],
    ['Vad gör bussen på platsen?','Skriv de två orden var för sig. Sätt sedan ihop dem utan att ändra något.'],
    'Ordet är byggt av ”håll” och ”plats”. Bussen håller, alltså stannar, där. I ”plats” är t och s två olika konsonanter, så inget skrivs dubbelt.', LUCKA)
];

/* ---------- Del 2: Stor bokstav, punkt och frågetecken ---------- */
const TECKEN = { instr:'Välj det tecken som passar bäst.' };
const P1 = [
  V('Vilket tecken ska stå sist?\n\n”Var är min cykelhjälm”', 'Frågetecken',
    [['Punkt','Punkt passar när man berättar något. Vad vill personen här?'],['Komma','Ett komma står inne i en mening. Vad ska stå när meningen är slut?']],
    ['Berättar personen något, eller vill den veta något?','Titta på det första ordet. Vad brukar man göra när man börjar så?'],
    'Personen vill ha ett svar. ”Var” är ett frågeord, och meningen är en fråga. Då ska det stå frågetecken sist.', TECKEN),
  N('Punkterna och de stora bokstäverna är borta. Hur många meningar är det?\n\n”lampan blinkade dörren gnisslade ingen var där”', 3,
    [[1,'Hur många saker händer? Pröva att stanna efter varje sak.'],[2,'Du har hittat en gräns. Läs delarna igen. Finns det två tankar i någon av dem?'],[4,'Läs varje del högt. Finns det någon del som inte är en hel mening?']],
    ['Vad är det första som händer? Var slutar det?','Sätt ett streck varje gång det börjar handla om något nytt.'],
    'Det är tre meningar: Lampan blinkade. Dörren gnisslade. Ingen var där.', ANTAL),
  V('Efter vilket ord slutar den första meningen?\n\n”liam tappade sin macka en kråka tog den”', 'macka',
    [['tappade','Får du veta vad Liam tappade om det blir punkt där?'],['kråka','Då börjar nästa mening med ”tog den”. Vem är det som tar?']],
    ['Vad får du veta om Liam?','Läs högt och pröva att stanna efter olika ord. När är båda delarna hela?'],
    'Liam tappade sin macka. En kråka tog den. Efter ”macka” börjar en ny mening, som handlar om kråkan.', { instr:'Välj det ord som passar.' }),
  V('Alla ord här är skrivna med liten bokstav. Vilket av dem ska ha stor bokstav även mitt i en mening?', 'malmö',
    [['stad','Det finns många städer. Är ordet ett namn på en av dem?'],['torg','Det finns många torg. Är ordet ett namn på ett av dem?']],
    ['Vilket ord är ett namn?','Pröva att sätta ”en” eller ”ett” framför. Vilket ord går det inte med?'],
    'Malmö är namnet på en bestämd stad. Namn på platser har stor bokstav. ”Stad” och ”torg” är vanliga substantiv.'),
  V('I vilken mening är alla stora bokstäver rätt?', 'Vi åker till Gotland i juli.',
    [['Vi åker till gotland i juli.','Titta på platsen. Vad gäller för namn på platser?'],['Vi åker till Gotland i Juli.','Titta på månaden. Hur skrivs månader på svenska?']],
    ['Vilket ord i meningen är namnet på en plats?','Titta på två ord: platsen och månaden. Det ena ska ha stor bokstav.'],
    'Gotland är namnet på en ö och har stor bokstav. Månader skrivs med liten bokstav på svenska: juli.', { instr:'Läs noga och välj en mening.' }),
  V('”___ börjar filmen?”\n\nSvaret är: klockan sju. Vilket frågeord passar?', 'När',
    [['Var','Det ordet frågar efter en plats. Är ”klockan sju” en plats?'],['Vem','Det ordet frågar efter en person. Är ”klockan sju” en person?']],
    ['Vad berättar svaret: en tid, en plats eller en person?','Läs frågan högt med ett frågeord i taget. Passar svaret?'],
    '”När” frågar efter en tid. Klockan sju är en tid.', LUCKA),
  N('Tecknen sist i meningarna är borta. Vilken rad är en fråga?', 2,
    [[1,'Den raden berättar var tältet står. Vilken rad väntar på ett svar?'],[3,'Den raden berättar vad vi ska göra. Vilken rad väntar på ett svar?'],[4,'Den raden berättar hur vädret är. Vilken rad väntar på ett svar?']],
    ['På vilken rad vill någon ha ett svar?','Pröva att svara ”ja” eller ”nej” efter varje rad. Var passar det?'],
    'Rad 2 är en fråga: Har du packat ficklampan? Den har inget frågeord, men man kan svara ja eller nej.',
    { instr:'Skriv radens nummer.', ...rader('1. Tältet står bakom huset','2. Har du packat ficklampan','3. Vi steker pannkakor i kväll','4. Regnet har slutat') }),
  V('Tecknen är borta. Var passar utropstecken bäst?', 'Se upp för bollen',
    [['Vilken färg har bollen','Vill personen varna någon, eller få ett svar?'],['Bollen ligger i förrådet','Är det bråttom, eller berättar personen bara var något är?']],
    ['Vilken av meningarna skulle du ropa?','Tänk att det är bråttom. Vad behöver någon höra direkt?'],
    'Se upp för bollen! Det är en varning som man ropar. Då passar utropstecken.'),
  V('”I går hittade Sara en groda.”\n\nVarför har ”Sara” stor bokstav?', 'Det är ett namn.',
    [['Det står först i meningen.','Vilket ord är det allra första i meningen?'],['Det är ett viktigt ord.','Grodan är också viktig här. Hur börjar ordet ”groda”?']],
    ['Vad är ”Sara” för slags ord?','Byt ut ordet mot ”Omar”. Vad har de två orden gemensamt?'],
    'Sara är ett namn på en person. Namn har stor bokstav var de än står i meningen.')
];

const P2 = [
  N('Punkterna och de stora bokstäverna är borta. Hur många meningar är det?\n\n”bussen stannade alla tittade ut en svan satt på vägen chauffören väntade”', 4,
    [[3,'Du har hittat nästan alla gränser. Läs varje del igen. Handlar någon av dem om två saker?'],[2,'Vem gör något? Leta efter flera: bussen, alla, svanen och en till.'],[5,'Någon av dina delar är nog inte en hel mening. Får du veta både vem och vad i alla?']],
    ['Vem eller vad handlar det om i början? När byter det?','Sätt ett streck varje gång någon ny gör något.'],
    'Det är fyra meningar: Bussen stannade. Alla tittade ut. En svan satt på vägen. Chauffören väntade.', ANTAL),
  V('Vilken fråga har inget frågeord?', 'Har hunden ätit?',
    [['Varför skäller hunden?','Titta på det första ordet. Frågar det efter något särskilt?'],['Hur gammal är hunden?','Titta på det första ordet. Frågar det efter något särskilt?']],
    ['Vilka ord brukar frågor börja med?','Vilken fråga går att svara ja eller nej på?'],
    '”Har hunden ätit?” börjar med ett verb. Det är ändå en fråga och ska ha frågetecken. Varför och hur är frågeord.'),
  V('”På fredag ska Elias åka till Kiruna och prata Finska med mormor.”\n\nVilket ord ska ha liten bokstav i stället?', 'Finska',
    [['Kiruna','Är det ett vanligt ord eller namnet på en plats?'],['Elias','Är det ett vanligt ord eller namnet på en person?']],
    ['Vilka av orden är namn på en person eller en plats?','Ett av orden är ett språk. Hur skrivs språk på svenska?'],
    'Det ska stå finska. Språk skrivs med liten bokstav på svenska. Elias och Kiruna är namn och har stor bokstav.'),
  V('Var går gränsen mellan meningarna?\n\n”vi letade efter nyckeln på bordet låg en lapp”', 'Vi letade efter nyckeln. På bordet låg en lapp.',
    [['Vi letade efter nyckeln på bordet. Låg en lapp.','Läs bara den andra meningen. Får du veta var lappen låg?'],['Vi letade. Efter nyckeln på bordet låg en lapp.','Läs bara den andra meningen. Kan en lapp ligga ”efter nyckeln på bordet”?']],
    ['Låter båda meningarna hela när du läser dem var för sig?','Täck över den första meningen. Går den andra att förstå ensam?'],
    'Båda delarna ska vara hela meningar. ”På bordet låg en lapp” berättar både vad som låg där och var.', { instr:'Välj den uppdelning som fungerar.' }),
  N('Allt är skrivet med små bokstäver. Hur många ord ska börja med stor bokstav?\n\n”i lördags åkte maja och hunden pluto till örebro.”', 4,
    [[3,'Du har hittat nästan alla. Vad gäller för det första ordet i en mening? Och har husdjuret ett namn?'],[5,'Något ord har fått stor bokstav i onödan. Hur skrivs veckodagar på svenska?'],[2,'Leta efter tre namn: en person, ett djur och en plats. Vad gäller för det första ordet?']],
    ['Vilka ord är namn? Och vad gäller för början av meningen?','Skriv upp alla namn. Lägg sedan till det första ordet.'],
    'Det är fyra ord: I, Maja, Pluto och Örebro. ”I” står först, och de andra är namn. Veckodagar som lördag har liten bokstav.', ANTAL),
  V('Vilka tecken ska stå sist på rad 1, 2 och 3?', 'utropstecken – frågetecken – punkt',
    [['punkt – frågetecken – utropstecken','Vilken rad ropar någon ut när det är bråttom?'],['frågetecken – utropstecken – punkt','Vilken rad börjar med ett frågeord?']],
    ['Vilken rad är ett rop, vilken är en fråga och vilken berättar?','Börja med raden som har ett frågeord.'],
    'Hjälp, tältet blåser bort! Vem har pinnarna? Vi fick låna nya av grannen. Först kommer ett rop, sedan en fråga och sist något som berättas.',
    { instr:'Välj rätt ordning.', ...rader('1. Hjälp, tältet blåser bort','2. Vem har pinnarna','3. Vi fick låna nya av grannen') }),
  V('En av raderna är inte en hel mening. Vilken?', 'När tåget stannade.',
    [['Då stannade tåget.','Vad händer här? Väntar du på en fortsättning?'],['Tåget stannade plötsligt.','Vad händer här? Väntar du på en fortsättning?']],
    ['Efter vilken rad vill du fråga ”vad hände då?”','Läs varje rad ensam. Vilken känns som början på något längre?'],
    '”När tåget stannade” är bara en del av en mening. Den behöver en fortsättning: När tåget stannade gick vi av.'),
  N('En av raderna har fel tecken sist. Vilken?', 3,
    [[1,'Den raden berättar något. Vilket tecken passar då?'],[2,'Den raden berättar vad Amira har gjort. Vilket tecken passar då?'],[4,'Den raden berättar var filmen visas. Vilket tecken passar då?']],
    ['Vill någon ha ett svar på någon av raderna?','Titta på det första ordet på varje rad. Är något av dem ett frågeord?'],
    'Rad 3 börjar med ”vem” och är en fråga. Den ska sluta med frågetecken: Vem kan poppa popcorn?',
    { instr:'Skriv radens nummer.', ...rader('1. Klass 4 ska ha filmkväll i maj.','2. Amira har redan gjort en affisch.','3. Vem kan poppa popcorn.','4. Filmen visas i matsalen.') }),
  V('Ordet ”björn” ska ha stor bokstav i en av meningarna. Vilken?', 'Vår granne björn spelar trumma.',
    [['En hungrig björn letade efter blåbär.','Vad är björnen här: ett djur eller någon som heter så?'],['På bilden syns en björn och en älg.','Vad är björnen här: ett djur eller någon som heter så?']],
    ['I vilken mening är ”björn” ett namn?','Pröva att byta ”björn” mot ”Liam”. I vilken mening går det?'],
    'Grannen heter Björn. Då är ordet ett namn och ska ha stor bokstav. I de andra meningarna är björn ett djur.')
];

const P3 = [
  V('Tecknen är borta. Två av raderna är frågor. Vilken ska sluta med punkt?', 'Jag undrar var fjärrkontrollen är',
    [['Var har du lagt fjärrkontrollen','Det första ordet är ett frågeord. Väntar personen på ett svar?'],['Har du sett fjärrkontrollen någonstans','Går det att svara ja eller nej? Vad är meningen då?']],
    ['Vilken rad berättar något om den som talar?','Titta på hur raderna börjar. Vilka ord brukar en fråga börja med?'],
    '”Jag undrar var fjärrkontrollen är.” Meningen berättar vad jag gör: jag undrar. Därför slutar den med punkt, fast den handlar om en fråga.'),
  N('Punkterna och de stora bokstäverna är borta. Hur många meningar är det?\n\n”det skrapade i källaren bakom lådorna satt en padda den blinkade”', 3,
    [[2,'Du har hittat en gräns. Vem är det som blinkar? Kan det bli en egen mening?'],[4,'En av dina delar är nog inte hel. Hör ”bakom lådorna” ihop med det som kommer före eller efter?'],[1,'Hur många saker får du veta? Pröva att stanna efter varje.']],
    ['Var satt paddan?','”Bakom lådorna” kan höra till det som står före eller efter. Pröva båda. När blir alla meningar hela?'],
    'Det är tre meningar: Det skrapade i källaren. Bakom lådorna satt en padda. Den blinkade.', ANTAL),
  V('Tre kompisar skickar nästan samma meddelande. Vem är osäker på om du kommer?', 'Hiba: ”Du kommer i kväll?”',
    [['Ali: ”Du kommer i kväll.”','Punkten visar att något är klart. Låter Ali osäker?'],['Maja: ”Du kommer i kväll!”','Utropstecknet visar en stark känsla. Låter Maja osäker?']],
    ['Orden är likadana. Vad skiljer meddelandena åt?','Läs meddelandena högt och låt tecknet styra rösten. Vem vill ha ett svar?'],
    'Hiba använder frågetecken och vill ha ett svar. Ali slår fast det med punkt. Maja verkar ivrig eller glad. Tecknet ändrar hur läsaren förstår orden.', { instr:'Titta noga på tecknet sist och välj.' }),
  V('Noah har delat texten så här:\n\n”Vi badade i sjön på kvällen. Grillade vi korv.”\n\nVarför fungerar det inte?', 'Den andra delen låter som en fråga.',
    [['Den första meningen är för lång.','Den har sex ord. Finns det någon regel om hur lång en mening får vara?'],['Man får inte sluta med ”kvällen”.','Pröva: ”Vi ses på kvällen.” Går det bra?']],
    ['Vilken av delarna låter konstig när du läser den ensam?','Titta på vilket ord som kommer först i den andra delen. I vilka meningar brukar verbet stå först?'],
    '”Grillade vi korv” börjar med verbet, precis som en fråga. Flytta gränsen: Vi badade i sjön. På kvällen grillade vi korv.'),
  V('Varför skrivs ”Spanien” med stor bokstav men ”spanska” med liten?', 'Bara landet räknas som ett namn.',
    [['Länder är viktigare än språk.','Handlar stor bokstav om vad som är viktigt? Tänk på ”måndag” och ”Maja”.'],['Stor bokstav är bara till för länder.','Hur skrivs ”Sara” och ”Malmö”? Är de länder?']],
    ['Vad har ”Spanien”, ”Malmö” och ”Sara” gemensamt?','Tänk på vad som gäller för namn på platser. Vad gäller för språk?'],
    'Spanien är namnet på en plats. Språk räknas inte som namn i svenskan, så de har liten bokstav: spanska, svenska, arabiska.'),
  N('På en av raderna har två meningar råkat hamna ihop. Vilken?', 4,
    [[1,'Hur många gör något på den raden? Räcker en punkt?'],[2,'Där finns två delar, men ett ord binder ihop dem. Vilket?'],[3,'”När” binder ihop de två delarna. På vilken rad finns inget sådant ord?']],
    ['På vilken rad händer två saker utan att något ord binder ihop dem?','Leta efter ord som ”men” och ”när”. Vilken rad saknar ett sådant ord men borde delas?'],
    'Rad 4 ska delas: Omar skrattade. Sara tog en bild. På rad 2 och 3 binder ”men” och ”när” ihop delarna.',
    { instr:'Skriv radens nummer.', ...rader('1. Vi byggde en båt av mjölkkartonger.','2. Den var sned, men den flöt.','3. När vinden kom snurrade båten runt.','4. Omar skrattade Sara tog en bild.') }),
  V('”Vi såg en räv och den stod still och den tittade på oss.”\n\nTexten har många ”och”. Vilken version är bäst?', 'Vi såg en räv. Den stod still och tittade på oss.',
    [['Vi såg. En räv stod still och den tittade. På oss.','Läs bara den sista delen. Är den en hel mening?'],['Vi såg en räv och. Den stod still och. Den tittade på oss.','Vad händer när ”och” står sist i en mening? Vad väntar du på då?']],
    ['I vilken version är varje mening hel?','Läs en mening i taget och stanna vid varje punkt. Var hakar det upp sig?'],
    'Punkten står där den första tanken är klar. Ett ”och” får vara kvar, eftersom räven gör två saker samtidigt.', { instr:'Läs högt för dig själv och välj.' }),
  N('Alla tecken och stora bokstäver är borta. Hur många frågetecken behövs?\n\n”vad är det som surrar är det ett bi det är fläkten i fönstret”', 2,
    [[1,'Du har hittat en fråga. En fråga kan också börja med ett verb. Finns det en sådan?'],[3,'Läs den sista meningen. Frågar den något, eller ger den ett svar?']],
    ['Hur många meningar är det? Vilka av dem väntar på ett svar?','Dela först upp texten i meningar. Titta sedan på hur varje mening börjar.'],
    'Vad är det som surrar? Är det ett bi? Det är fläkten i fönstret. De två första är frågor, och den sista är svaret.', ANTAL),
  V('Elias sätter utropstecken efter varje mening i en berättelse. Vilket råd är bäst?', 'Spara det till rop och starka känslor.',
    [['Sätt två när något är viktigt.','Om alla meningar ropar, vad händer om några ropar ännu mer?'],['Byt alla utropstecken mot frågetecken.','Är alla meningar i en berättelse frågor?']],
    ['Hur låter en text där varje mening ropas ut?','Tänk på en spännande plats i en berättelse. Hur ska läsaren märka just den?'],
    'Om allt ropas ut märks inget särskilt. Med punkt i de flesta meningar får ett enda utropstecken mer kraft.')
];

omrade({ arskurs:'4', amne:'svenska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'svenska-ak4-dubbelteckning', spar:1, uppgift:D1[1] },
    { del:'svenska-ak4-stor-bokstav-punkt', spar:1, uppgift:P1[2] },
    { del:'svenska-ak4-dubbelteckning', spar:2, uppgift:D2[6] },
    { del:'svenska-ak4-stor-bokstav-punkt', spar:2, uppgift:P2[4] },
    { del:'svenska-ak4-dubbelteckning', spar:2, uppgift:D2[2] },
    { del:'svenska-ak4-stor-bokstav-punkt', spar:3, uppgift:P3[0] },
    { del:'svenska-ak4-dubbelteckning', spar:3, uppgift:D3[2] }
  ],
  delar:{
'svenska-ak4-dubbelteckning': {
  titel:'Dubbelteckning',
  forklaring:[
    '[[Vokalerna|vokal]] är a, o, u, å, e, i, y, ä och ö. De andra bokstäverna är [[konsonanter|konsonant]]. En vokal kan vara lång, som i ”glas”, eller kort, som i ”glass”.',
    'Efter en kort vokal som är [[betonad]] skrivs konsonanten oftast dubbelt: glass, villa. Det kallas [[dubbelteckning]]. Men om två olika konsonanter följer skrivs de oftast en gång var: hund, fest.',
    'Några bokstäver har egna regler. Dubbelt k skrivs ck: tack. X skrivs aldrig dubbelt: yxa. Efter kort vokal skrivs m oftast enkelt sist i ett ord: hem. Mellan två vokaler skrivs det dubbelt: hemma. Några småord har bara ett n: han, men, min.',
    'Är du osäker? Jämför med ett ord du redan kan stava. Du kan också [[böja|böja]] ordet. Dubbla konsonanter brukar finnas kvar: hoppa, hoppar, hoppade.'
  ],
  exempel:{ titel:'Exempel: Ett eller två s?', steg:[
    'Meningen är: ”Elias har en röd mö_a på huvudet.”',
    'Vokalen före luckan är ö. Den är kort.',
    'Efter ö hörs bara ett konsonantljud, s. Då skriver jag det dubbelt: mössa.',
    'Jag jämför med ”lösa”. Där är ö långt, och s skrivs en gång. Det stämmer.'] },
  ord:{
    'vokal':'Bokstäverna a, o, u, å, e, i, y, ä och ö.',
    'konsonant':'Alla bokstäver som inte är vokaler, till exempel b, k, s och t.',
    'betonad':'Den del av ordet som du säger starkast. I ”kalas” är det den sista delen.',
    'dubbelteckning':'Att en konsonant skrivs två gånger, till exempel tt i ”katt”.',
    'böja':'Att ändra ett ord så att det passar i meningen, till exempel hoppa – hoppade.'
  },
  antal:8,
  spar:{ 1:D1, 2:D2, 3:D3 }
},
'svenska-ak4-stor-bokstav-punkt': {
  titel:'Stor bokstav, punkt och frågetecken',
  forklaring:[
    'En [[mening]] börjar med stor bokstav och slutar med punkt, frågetecken eller utropstecken. Läs högt. Där en tanke är klar och nästa börjar går gränsen.',
    'Punkt passar när du berättar något. Frågetecken visar att du frågar. Många frågor börjar med ett [[frågeord]]: Var är boken? Andra börjar med ett [[verb]]: Kommer du i morgon?',
    'Utropstecken passar när någon ropar eller känner något starkt: Akta dig! Använd det sällan, så märks det bättre.',
    'Namn på personer, husdjur och platser har stor bokstav: Amira, Malmö. Veckodagar, månader och språk har liten bokstav på svenska: måndag, maj, engelska.'
  ],
  exempel:{ titel:'Exempel: Hitta gränsen', steg:[
    'Texten är: ”det knakade på taket en mås hade landat där”',
    'Det första jag får veta är att det knakade på taket. Där är tanken klar.',
    'Sedan börjar en ny tanke, om en mås.',
    'Jag läser delarna var för sig. Båda är hela.',
    'Nu skriver jag: Det knakade på taket. En mås hade landat där.'] },
  ord:{
    'mening':'Några ord som hör ihop och säger något helt. Den börjar med stor bokstav.',
    'frågeord':'Ord som man frågar med, till exempel vem, vad, var, när, hur och varför.',
    'verb':'Ord för det man gör eller det som händer, till exempel springer, är och har.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{
    uppgift:'Klassen har hittat en låst låda i kapprummet. Skriv en lapp till skolans anslagstavla, 3–5 meningar.\n\nBerätta vad ni har hittat och var den finns nu. Ställ också en fråga till den som läser. Ta med minst ett namn på en person eller en plats.',
    checklista:['Varje mening börjar med stor bokstav och slutar med punkt, frågetecken eller utropstecken.','Minst en mening är en fråga med frågetecken.','Alla namn har stor bokstav.','Jag har skrivit 3–5 meningar.'],
    exempel:'Vi har hittat en låst låda i kapprummet. Den är …',
    modell:{
      1:'Vi har hittat en låst låda. Den står hos Amira i klass 4. Är den din?',
      2:'I måndags hittade vi en låst låda i kapprummet. Den är blå och ganska tung. Vet du vems den är? Prata med Omar i klass 4, som har lådan nu.',
      3:'Hjälp oss att lösa en gåta! I tisdags stod en låst låda under bänken i kapprummet. På locket finns ett klistermärke från Göteborg. Vem har varit där, och vem har nyckeln? Lådan väntar hos Hiba i klass 4.'
    }
  }
}
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
