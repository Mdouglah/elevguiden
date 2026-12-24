/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 6) === */
/* Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan på svenska, alternativen på engelska. SV: även alternativen på svenska. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', optLang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): eleven skriver ett kort svar på engelska */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ordet som saknas, på engelska.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`), 'en'), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en menings nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
/* Lästexten och under den numrerade meningar */
const MED = (text, ...r) => ({ figure: text.figure + RADER(...r).figure });
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });
const TEXT = (rubrik, ...stycken) => ({ instr:'Läs texten och svara på frågan.', figure: FIG.lastext(rubrik, stycken, 'en') });

/* ---------- Del 1: Celebrations ---------- */
const KANADA = TEXT('Canada Day',
  'Canada Day is on 1 July. It is Canada’s birthday, because the country began on that day in 1867.',
  'Many people have the day off. They have picnics in the park and listen to concerts. In the evening there are often fireworks. Some people wear red and white, the colours of the Canadian flag.',
  'Canada Day has not always had that name. Until 1982, it was called Dominion Day.');
const ELD = TEXT('Fire in the winter',
  'Shetland is a group of islands in the north of Scotland. The winter nights there are long and dark. On the last Tuesday in January, the town of Lerwick has a fire festival called Up Helly Aa.',
  'One group of people dress up as Vikings. Others build a wooden ship that looks like a Viking ship. In the evening, hundreds of people carry torches through the streets and pull the ship with them.',
  'At the end, they throw their torches into the ship. The ship burns, and the party goes on all night.');
const KARNEVAL = TEXT('Two days in August',
  'Notting Hill Carnival is a big street party in London. It is on a Sunday and a Monday at the end of August. Around two million people go there.',
  'The carnival began in the 1960s. Many people from the Caribbean had moved to London, but they were not always treated fairly there. The music and the party brought people together.',
  'Today you can hear steel drums, see dancers in bright costumes and eat Caribbean food. For some families it is the best weekend of the year, because they can share the music of their grandparents.');

const C1 = [
  V('Vad firar man i Kanada den 1 juli?', 'the country’s birthday',
    [['the start of the summer','Det är sommar då, men är det skälet i texten? Läs det första stycket igen.'],['the birthday of a queen','Vems födelsedag är det enligt texten?']],
    ['Leta upp datumet i texten. Vad står det direkt efter?','”Birthday” betyder födelsedag. Vad är det som fyller år?'],
    'Kanada började som land den 1 juli 1867. Därför är dagen landets födelsedag.', KANADA),
  T('Vad hette dagen före 1982? Skriv två ord.', 'Dominion Day', ['Dominion'],
    [['canada day','Så heter dagen nu. Vad hette den förut?'],['birthday','Det berättar vad man firar. Vad var dagens gamla namn?']],
    ['I vilket stycke står det om namnet?','”It was called” betyder ”den kallades”. Vilka ord kommer efter?'],
    '”Until 1982, it was called Dominion Day.” ”Until” betyder fram till.', 'Titta i det sista stycket. Vilket namn står där, förutom det som dagen har nu?', { ...KANADA, instr:'Läs texten och skriv svaret.' }),
  N('Vilken mening berättar när högtiden är?', 2,
    [[1,'Den berättar vad barnen har på sig. Vilken mening har ett datum?'],[3,'Den berättar var pumporna står. Vilken mening har ett datum?']],
    ['Vad vill du veta när du frågar ”when”?','Leta efter en årstid eller en månad.'],
    '”It is in the autumn, on 31 October” berättar både årstiden och datumet.', RADER('Children wear funny costumes.','It is in the autumn, on 31 October.','People put pumpkins outside their doors.')),
  V('Vad finns det tusentals av på gatan?', 'lamps',
    [['flags','Säger rösten något om flaggor? Vilket ord kommer efter ”thousands of”?'],['drums','Säger rösten något om trummor? Vilket ord kommer efter ”thousands of”?']],
    ['Vilken sorts högtid är Diwali, enligt rösten?','”Thousands of” betyder tusentals. Vilket ord kommer efter?'],
    '”There are thousands of lamps on one long street.” Diwali är en ljusfest.', LJUD('Diwali is a festival of light. In Leicester, in England, there are thousands of lamps on one long street. People go there to eat and look at the lights.')),
  V('Varje år på samma dag bakar en familj samma kaka. Vad kallas det?', 'a tradition',
    [['a costume','Det är kläder man klär ut sig i. Vad kallas något man gör på samma sätt varje år?'],['a surprise','Blir någon överraskad om det händer varje år?']],
    ['Händer det en gång eller år efter år?','Det svenska ordet är nästan likadant.'],
    '”A tradition” är något man gör på samma sätt varje år.'),
  V('Vilket ord passar i luckan?', 'celebrate',
    [['celebration','Det är en sak, en högtid. Här behövs ett verb, något man gör.'],['celebrates','Det passar till en person, ”he” eller ”she”. Hur många är ”people”?']],
    ['Behövs det ett verb eller en sak i luckan?','”People” är flera. Får verbet -s då?'],
    '”Celebrate” betyder fira. ”People” är flera, så verbet får inget -s.', EN('People ___ Canada Day in July.')),
  O('Ordna en kort presentation. Berätta först vad det är, sedan när det är och sist vad man gör.', ['People have picnics and watch fireworks.','Canada Day is a celebration in Canada.','It is on 1 July.'], 'BCA',
    ['Vilken mening berättar vad det är?','Leta efter ett datum. Vilken mening ska komma efter det?'],
    'Vad det är (B), när det är (C) och vad man gör (A).', 'Läs frågan igen: vad, när och sist vad man gör. Vilken mening svarar på vad?'),
  V('Vad är lika för de två dagarna?', 'People wave flags.',
    [['They are on the same date.','Titta på datumen. Är de likadana?'],['They are both in July.','Den svenska dagen är den 6 juni. Vilken månad är det?']],
    ['Vilket ord i texten betyder båda?','Läs meningen med ”both days”. Vad gör man då?'],
    '”People wave flags on both days.” Man viftar med flaggor på båda dagarna. Datumen är olika.', TEXT('Two national days','Sweden’s National Day is on 6 June. Canada Day is on 1 July. People wave flags on both days.')),
  T('Välj ett ord i rutan och skriv det.', 'but', [],
    [['because','Det betyder eftersom. Är det ena skälet till det andra?'],['so','Det betyder så. Är det ena en följd av det andra?']],
    ['Är de två högtiderna på samma tid på året?','Du behöver ordet som visar att två saker är olika.'],
    '”But” betyder men. Det visar en skillnad: den ena är på sommaren, den andra på hösten.', 'Välj ett av de tre orden. Vilket visar en skillnad?', EN('but – because – so','Canada Day is in the summer, ___ Thanksgiving is in the autumn.'))
];

const C2 = [
  V('Varför passar det bra med en eldfest just i januari?', 'It’s dark for many hours.',
    [['It’s warm by the sea then.','Är det varmt i norra Skottland i januari? Vad skriver texten om nätterna?'],['It’s quiet in the streets.','Hundratals personer är ute. Vad skriver texten om nätterna?']],
    ['Hur är nätterna på Shetland då?','Läs den andra meningen. Vad ger elden som behövs på vintern?'],
    '”The winter nights there are long and dark.” När det är mörkt syns elden bra.', ELD),
  V('Vad är ”torches” i den här texten?', 'facklor',
    [['ficklampor','Ordet kan betyda det. Men kan en ficklampa få ett skepp att brinna?'],['trumpeter','Vad händer med skeppet när man kastar sakerna i det?']],
    ['Vad händer när de kastar ”torches” i skeppet?','”Burns” betyder brinner. Vilken sak kan tända eld?'],
    'Skeppet börjar brinna, så det måste vara facklor. ”Torch” kan också betyda ficklampa. Texten visar vilket.', { ...ELD, ...SV }),
  N('Vad händer sist av de här tre sakerna?', 2,
    [[1,'De drar skeppet på kvällen. Vad händer med det sedan?'],[3,'Utklädningen är klar innan de går ut. Vad händer sist?']],
    ['I vilket stycke står det om slutet på kvällen?','”At the end” betyder på slutet. Vad händer efter de orden?'],
    'Först klär de ut sig, sedan drar de skeppet genom stan, och på slutet brinner det.', MED(ELD,'They pull the ship through the streets.','The ship burns.','They dress up as Vikings.')),
  V('Vad gör de sist på kvällen?', 'They watch fireworks.',
    [['They have a barbecue.','Lyssna på tidsorden. Kommer grillningen före eller efter kullen?'],['They visit a cousin.','Vem är det som bor i USA? Vad gör familjen på kvällen?']],
    ['Vad gör de före middagen, och vad gör de efter?','Lyssna efter ”After dinner”. Vart går de då?'],
    '”After dinner they sit on a hill and watch the fireworks.” Grillningen kommer före.', LJUD('My cousin lives in the USA. On the fourth of July, the family has a barbecue with the neighbours. After dinner they sit on a hill and watch the fireworks.')),
  T('Skriv verbet som betyder ”fira”. Det börjar på c och har nio bokstäver.', 'celebrate', [],
    [['celebration','Det är saken, en högtid. Vad heter verbet?'],['celebrates','Den formen passar till ”he” och ”she”. Hur många är ”many countries”?'],['selebrate','Du är nära! Ljudet är rätt. Vilken bokstav börjar ordet på?'],['celebrat','Du är nära! En bokstav saknas på slutet.']],
    ['Vad gör man på en högtid?','Ordet liknar ”celebration”, men det är ett verb.'],
    '”Celebrate” betyder fira. ”Celebration” är en fest eller högtid.', 'Vilket verb hör ihop med ”celebration”?', EN('Many countries c________ a national day.')),
  V('Vilken mening jämför två högtider?', 'Both have music, but only one has a ship.',
    [['The ship in Lerwick is really beautiful.','Hur många högtider handlar meningen om?'],['Many people in Shetland love the festival.','Berättar meningen om en eller två högtider?']],
    ['Vad gör man när man jämför?','Leta efter ord som visar vad som är lika och vad som är olika.'],
    '”Both” visar vad som är lika och ”but only one” vad som är olika. Då är det en jämförelse.'),
  O('Ordna samtalet.', ['– When is it?','– Do you have a favourite celebration?','– It’s on the last Tuesday in January.','– Yes, I love Up Helly Aa.'], 'BDAC',
    ['Vilken fråga kan komma först?','I den korta frågan står ”it”. Vad måste redan vara nämnt då?'],
    'Först frågan om favoriten (B) och svaret (D). Sedan frågan om när (A) och svaret (C).', 'Para ihop varje fråga med ett svar. Vilken fråga kan stå först?'),
  V('Vad är olika i de två länderna?', 'månaden',
    [['namnet','Vad heter högtiden i Kanada och i USA?'],['middagen','Lyssna efter ”in both countries”. Vad gör man i båda?']],
    ['Vilka två månader hör du?','”In both countries” berättar vad som är lika. Vad blir kvar?'],
    'I Kanada är Thanksgiving i oktober och i USA i november. Namnet och middagen är lika.', { ...LJUD('In Canada, Thanksgiving is in October. In the USA, it’s in November. In both countries, many families eat a big dinner together.'), ...SV }),
  T('Man skriver ”1 July”. Hur säger man det? Skriv ordet som saknas.', 'first', ['1st'],
    [['one','Det är talet 1. I ett datum använder man ett ord som betyder ”den första”. Vilket?'],['1','Skriv med bokstäver. Vad heter ”den första” på engelska?'],['second','Det betyder den andra. Vilket datum är det?'],['forst','Du är nära! Vilken vokal ska det vara?']],
    ['Säger man ”den ett juli” eller ”den första juli” på svenska?','Ordet börjar på f. Man använder det också när man berättar i ordning.'],
    '”The first of July” betyder den första juli. I datum använder man first, second, third och så vidare.', 'Vad heter ”den första” på engelska?', EN('1 July = the ___ of July'))
];

const C3 = [
  V('Varför blev karnevalen viktig när den började?', 'It brought people together.',
    [['It gave everyone a job.','Står det något om arbete i det andra stycket?'],['It made London bigger.','Vad skriver texten om musiken och festen?']],
    ['Vad var det som inte fungerade bra för alla i London då?','”Not always treated fairly” betyder att de inte alltid blev rättvist behandlade. Vad gav festen dem?'],
    '”The music and the party brought people together.” Karnevalen gav gemenskap när livet inte alltid var rättvist.', KARNEVAL),
  N('Vilken mening kan du inte veta av texten?', 3,
    [[1,'I vilken månad är karnevalen? Vilken årstid är det i London då?'],[2,'När började den? Räkna fram till i dag.']],
    ['Vilka meningar kan du räkna ut, även om de inte står ordagrant?','Kontrollera en i taget: årstid, ålder och pris.'],
    'August är sommar, och 1960-talet är mer än 50 år sedan. Men texten säger inget om vad det kostar.', MED(KARNEVAL,'The carnival is in the summer.','The carnival is more than 50 years old.','It costs nothing to go to the carnival.')),
  T('Vilket ord i texten betyder ”rättvist”? Skriv det.', 'fairly', [],
    [['fair','Det betyder rättvis. I texten har ordet en ändelse. Vilken?'],['treated','Det betyder behandlade. Vilket ord berättar hur de blev behandlade?'],['always','Det betyder alltid. Vilket ord berättar hur de blev behandlade?'],['together','Det betyder tillsammans. Leta en mening tidigare.']],
    ['I vilket stycke står det om hur människor hade det?','Ordet berättar hur människor blev behandlade. Många sådana ord slutar på -ly.'],
    '”They were not always treated fairly” betyder att de inte alltid blev rättvist behandlade.', 'Leta i det andra stycket. Vilket ord berättar hur människor blev behandlade?', { ...KARNEVAL, instr:'Läs texten och skriv ordet.' }),
  V('Vilken rubrik passar det andra stycket?', 'How it began',
    [['What to eat','Maten nämns i ett annat stycke. Vad handlar det andra om?'],['How to get there','Står det något om resan dit?']],
    ['Vilken tid handlar det andra stycket om?','Läs den första meningen i stycket. Vad berättar den?'],
    'Det andra stycket handlar om 1960-talet och varför karnevalen startade: ”How it began”.', KARNEVAL),
  V('En av sakerna är en åsikt. Vilken?', 'It’s the best party in the world.',
    [['It’s at the end of August.','Går det att kontrollera i en kalender?'],['Around two million people go there.','Går det att räkna eller kontrollera?']],
    ['Vad är skillnaden mellan fakta och åsikt?','Fakta går att kontrollera. Vilken mening kan två personer tycka olika om?'],
    '”The best party in the world” är vad någon tycker. Datumet och antalet går att kontrollera.', LJUD('The carnival is at the end of August. Around two million people go there. It’s the best party in the world!')),
  V('Varför fortsätter människor att fira en gammal högtid? Vilket svar ger ett skäl?', 'It helps them remember their history.',
    [['They do it on the same day every year.','Det svarar på när. Vilket svar berättar varför?'],['They do it with music and special food.','Det svarar på hur. Vilket svar berättar varför?']],
    ['Vad frågar ”why” efter: tid, sätt eller skäl?','Pröva att sätta ”because” före varje svar.'],
    'Att minnas sin historia är ett skäl. De andra svaren berättar när och hur.'),
  O('Ordna en jämförelse. Börja med det som är lika.', ['However, one is in cold January and the other is in warm August.','Up Helly Aa and Notting Hill Carnival are both street parties.','So choose the first one if you like fire, and the second one if you like dancing.'], 'BAC',
    ['Vilken mening berättar vad högtiderna heter?','”However” betyder däremot. Vad måste ha kommit före det ordet?'],
    'Först det som är lika (B), sedan skillnaden (A) och till sist ett råd (C).', 'Vilken mening säger vad som är lika? Leta efter ”both”.'),
  T('Skriv ordet som betyder ”båda två”. Det har fyra bokstäver.', 'both', [],
    [['two','Det är talet två. Vilket ord betyder ”båda”?'],['bout','Du är nära! Kontrollera de två sista bokstäverna.'],['booth','Du är nära! Hur många o behövs?'],['also','Det betyder också. Vilket ord betyder ”båda”?']],
    ['Är högtiderna på samma årstid eller på olika?','Ordet börjar på b och slutar på två bokstäver som låter som i ”bath”.'],
    '”They are both in the autumn” betyder att båda är på hösten.', 'Vilket ord använder man när något gäller två saker på en gång?', EN('Halloween is in October, and Thanksgiving in the USA is in November. They are ___ in the autumn.')),
  V('En klasskompis berättar om en högtid som du inte känner till. Vilken fråga visar att du är intresserad?', 'What do people do on that day?',
    [['Why don’t you have a normal holiday?','Vad är en ”normal” högtid? Hur skulle det kännas att få den frågan?'],['Is it really as good as Halloween?','Då måste kompisen tävla. Vilken fråga ger ett längre svar?']],
    ['Vilken fråga får kompisen att vilja berätta mer?','Pröva hur varje fråga skulle kännas om den handlade om din egen favoritdag.'],
    'Frågan ”What do people do …?” är öppen och vänlig. Ingen högtid är mer rätt än någon annan.')
];

/* ---------- Del 2: School life ---------- */
const DEV = TEXT('Dev’s day',
  'I’m Dev, and I live in Bristol, in England. I’m in Year 5, and I’m nine. We wear a green jumper with a picture of a tree on it.',
  'In the morning, the whole school meets in the hall. It’s called assembly. We sing, and the head teacher tells us the news.',
  'On Tuesdays I eat a school dinner, because it’s curry day. On the other days, I bring a packed lunch from home. School finishes at quarter past three.');
const TVA = TEXT('Two pupils',
  'Nell lives in York, in England. She is eleven, and last September she started Year 7 at a big secondary school. Now she has a new uniform with a tie, and she has a different teacher in almost every subject.',
  'Isak lives in Umeå, in Sweden. He is twelve and in Year 6. He wears his own clothes, and he eats a free lunch at school every day. Many of his classmates started school with him when they were six.',
  'Nell and Isak both love art, and they both think that Monday mornings are too early.');
const BREV = TEXT('Should we stop wearing school uniform?',
  'Yes! There are 600 pupils here, and we all look the same. I want to choose my own clothes. My blazer is also too hot in the summer.', 'Grace, Year 8',
  'No! I don’t have to think about clothes in the morning, so I can sleep longer. But I agree that the blazer is too hot. Why don’t we leave it at home in the summer?', 'Hamza, Year 9');

const L1 = [
  V('Vad är ”assembly”?', 'en samling för hela skolan',
    [['en lektion i sång','De sjunger då. Men vilka är med, och vad gör rektorn?'],['en rast på morgonen','Vad gör eleverna i salen? Leker de?']],
    ['Vilka är med på morgonen, och var är de?','”The whole school meets in the hall.” ”Whole” betyder hela.'],
    'Hela skolan träffas i salen, sjunger och får höra nyheter. Det är en samling.', { ...DEV, ...SV }),
  V('När äter Dev mat från skolan?', 'on Tuesdays',
    [['every day','Vad har Dev med sig hemifrån de andra dagarna?'],['on Fridays and Mondays','Vilken dag är det curry? Är det någon av de dagarna?']],
    ['Vad heter skolmat i texten?','”School dinner” är lunch som skolan lagar. Vilken dag står bredvid?'],
    'På tisdagar är det curry, och då äter Dev ”a school dinner”. Annars har Dev matsäck, ”a packed lunch”.', DEV),
  T('Välj ett ord i rutan och skriv det.', 'timetable', [],
    [['uniform','Det är skolkläder. Kan kläder berätta när lektionen börjar?'],['hall','Det är en stor sal. Vad kan berätta när lektionen börjar?']],
    ['Var tittar du när du vill veta vilken lektion du har?','Ordet består av två delar. Den första delen betyder tid.'],
    '”Timetable” är schema. Där står det när lektionerna är.', 'Välj ett av de tre orden. Vad visar när du har matte?', EN('hall – timetable – uniform','My ___ says that we have maths at ten.')),
  N('Vilken mening passar till en vanlig skola i Sverige?', 3,
    [[1,'Har de flesta elever skoluniform i Sverige?'],[2,'”Reception” är en klass för barn som är fyra eller fem. När börjar man i förskoleklass i Sverige?']],
    ['Vad är annorlunda i svenska skolor om du jämför med England?','Tänk på kläder, ålder och mat. Vilken sak är likadan för alla i Sverige?'],
    'I Sverige är skollunchen gratis för alla i grundskolan. De andra två meningarna passar till England.', RADER('Most pupils wear a uniform.','Children start in reception when they are four or five.','All pupils get a free lunch.')),
  V('Vad kan man göra på rasten?', 'read a book',
    [['have lunch','Säger rösten något om mat? Vilka två saker hör du?'],['sing in the hall','Säger rösten något om sång? Vilka två platser hör du?']],
    ['Vilka två platser kan man vara på?','”Library” är bibliotek. Vad gör man där?'],
    'Man kan leka ute eller läsa i biblioteket.', LJUD('We have a break at half past ten. We can play outside or read in the library.')),
  V('Vilken mening berättar att något är lika?', 'Both schools have a library.',
    [['My school is smaller.','”Smaller” betyder mindre. Är skolorna lika stora då?'],['Only one school has a uniform.','”Only one” betyder bara en. Är det lika på båda då?']],
    ['Vilket ord betyder båda?','Två av meningarna berättar om en skillnad.'],
    '”Both schools” betyder båda skolorna. Då är det lika.'),
  O('Ordna skoldagen.', ['We eat lunch at twelve.','School finishes at quarter past three.','In the morning, we have assembly.','After lunch, we have art.'], 'CADB',
    ['Vad händer på morgonen?','”Finishes” betyder slutar. Var i ordningen hör det hemma?'],
    'Morgonsamling (C), lunch (A), bild efter lunchen (D) och slut för dagen (B).', 'Leta efter tidsorden: morning, lunch, after lunch. Vad händer när skolan slutar?'),
  V('Vilket ämne handlar det om?', 'science',
    [['history','Då lär man sig om hur det var förr. Vad står det om här?'],['PE','Det är idrott. Vad står det om här?']],
    ['Vilka tre saker lär de sig om?','I Sverige läser man om de sakerna i biologi och fysik.'],
    '”Science” är naturvetenskap, som biologi, fysik och kemi.', EN('In this subject, we learn about plants, animals and electricity.')),
  V('Alma var sex år när hon började skolan. Hur säger Alma det?', 'I started school when I was six.',
    [['I start school when I am six.','Har det redan hänt, eller händer det nu?'],['I started school in six.','Början stämmer. Hur säger man ”när jag var sex”?']],
    ['Har det redan hänt?','Då behöver båda verben stå i dåtid.'],
    'Det har redan hänt. Då blir det ”started” och ”was”.')
];

const L2 = [
  V('Vad är lika för Nell och Isak?', 'They both like art.',
    [['They both wear a tie to school.','Vad har Isak på sig i skolan?'],['They are both eleven years old.','Hur gammal är Isak?']],
    ['I vilket stycke skriver texten om båda?','Leta efter ordet ”both”. Vilka två saker är lika?'],
    '”Nell and Isak both love art.” ”Art” är bild.', TVA),
  T('Skriv ordet som saknas. Det betyder ”egna” och har tre bokstäver.', 'own', [],
    [['new','Kläderna kan vara gamla också. Ordet ska betyda ”egna”.'],['old','Kläderna kan vara nya också. Ordet ska betyda ”egna”.'],['one','Du är nära! Samma bokstäver, men i en annan ordning.'],['egna','Rätt betydelse! Vad heter ordet på engelska?']],
    ['Vem väljer kläderna när man inte har uniform?','Ordet börjar på o. Det kommer efter ”his”, ”her” eller ”my”.'],
    '”His own clothes” betyder hans egna kläder.', 'Vilket ord betyder ”egna”?', EN('Isak doesn’t wear a uniform. He wears his ___ clothes.')),
  N('Vilken mening stämmer inte med texten?', 2,
    [[1,'”A different teacher in almost every subject.” Har Nell många lärare då?'],[3,'När började Nell i Year 7? Vilken årstid är det?']],
    ['Kontrollera en mening i taget mot texten.','Vad betyder ”free”? Vem gäller det?'],
    'Isak äter ”a free lunch”. Lunchen är gratis, så Isak betalar inte.', MED(TVA,'Nell has many teachers.','Isak has to pay for his lunch.','Nell started her new school in the autumn.')),
  V('Vad ska eleverna ha med sig?', 'food from home',
    [['a school uniform','”Don’t have to” betyder ”behöver inte”. Vad behöver de inte ha?'],['money to buy lunch with','Säger rösten något om pengar? Vad är ”a packed lunch”?']],
    ['Vad säger rösten efter ”bring”?','”Packed lunch” är matsäck. Var kommer den ifrån?'],
    '”A packed lunch” är matsäck, alltså mat hemifrån.', LJUD('The school trip is on Thursday. You don’t have to wear your uniform. Wear good shoes, and bring a packed lunch.')),
  V('Vilket ord passar i luckan?', 'but',
    [['because','Det betyder eftersom. Är Sveriges lov ett skäl till Englands?'],['so','Det betyder så. Är det ena en följd av det andra?']],
    ['Är sommarloven lika långa?','Vilket ord visar en skillnad?'],
    '”But” visar skillnaden mellan de två länderna.', EN('In England, the summer holiday is about six weeks, ___ in Sweden it is about ten weeks.')),
  T('Skriv ordet i parentesen så att det passar i jämförelsen.', 'longer', [],
    [['long','Du jämför två saker. Vilken ändelse får ordet före ”than”?'],['more long','Korta ord får en ändelse i stället för ”more”. Vilken?'],['longest','Det betyder längst. Här jämför du bara två. Vilken ändelse passar före ”than”?'],['more longer','Det räcker med ändelsen. Vad kan du stryka?']],
    ['Vilket ord kommer efter luckan? Vad betyder det?','Tänk på ”small – smaller”. Gör likadant här.'],
    'När man jämför två saker får korta ord -er: ”longer than” betyder längre än.', 'Du jämför två saker. Vilken ändelse får korta ord?', EN('The summer holiday is ___ in Sweden than in England. (long)')),
  O('Ordna samtalet.', ['– Yes, we do. It’s blue and grey.','– Do you like it?','– Do you wear a uniform?','– It’s OK, but I hate the tie.'], 'CABD',
    ['Vilken fråga nämner saken som samtalet handlar om?','I en fråga står bara ”it”. Kan den komma först?'],
    'Först frågan om uniform (C) och svaret (A). Sedan ”Do you like it?” (B) och svaret (D).', 'Vilken fråga kan komma först? Vad syftar ”it” på i den andra?'),
  V('Du intervjuar en elev i England. Vilken fråga ger mest att jämföra med?', 'What do you do in your breaks?',
    [['Do you like your school in England?','Vad händer om eleven bara svarar ”yes”?'],['Is your school a very big one?','Vad händer om eleven bara svarar ”no”?']],
    ['Vilka frågor går att svara på med bara ”yes” eller ”no”?','En öppen fråga börjar ofta med what, how eller why.'],
    'På frågan med ”What” måste eleven berätta. Då får du något att jämföra med dina egna raster.'),
  V('Vad kommer efter ”primary school” i England?', 'secondary school',
    [['reception','Där är barnen fyra eller fem år. Vad kommer efter Year 6?'],['university','Dit går man som vuxen. Vilken skola kommer före den?']],
    ['Hur gammal är man när man har gått ut Year 6?','”Primary” betyder ungefär första. Vilket av svaren betyder ungefär andra?'],
    'Efter Year 6 börjar de flesta i ”secondary school”, i Year 7. Då är de elva år.', EN('In most parts of England, Year 6 is the last year of primary school.'))
];

const L3 = [
  V('Vad är Grace och Hamza överens om?', 'The blazer is too hot.',
    [['Uniforms are a good idea.','Vem av dem tycker så? Läs Graces första mening.'],['Pupils should sleep longer.','Vem skriver om att sova? Skriver den andra också om det?']],
    ['Leta efter orden ”I agree” i texten. Vem skriver det?','Vad kommer direkt efter ”I agree that”?'],
    'Hamza skriver ”I agree that the blazer is too hot”. Det tycker Grace också.', BREV),
  N('Vilken mening är ett skäl för att ha skoluniform?', 2,
    [[1,'Är det en fördel eller en nackdel att inte få välja?'],[3,'Är det skönt att vara för varm? Är det ett skäl för eller emot?']],
    ['Vilken mening beskriver något som blir bättre med uniform?','Pröva: ”Uniforms are good, because …”'],
    'Att spara tid på morgonen är en fördel. De andra två är skäl emot.', RADER('I can’t choose what to wear.','I save time in the morning.','My blazer is too warm in June.')),
  V('Vad föreslår Hamza?', 'no blazers in the summer',
    [['new and cheaper blazers','Skriver Hamza något om vad kläderna kostar?'],['no uniforms at all','Det är Grace som vill det. Vad vill Hamza ändra?']],
    ['Vilken mening är ett förslag? Den börjar med ”Why don’t we”.','”Leave it at home” betyder lämna den hemma. När?'],
    '”Why don’t we leave it at home in the summer?” är ett förslag. Hamza vill ha kvar resten av uniformen.', BREV),
  T('Skolorna är lika stora. Skriv ordet som saknas.', 'as', ['just as'],
    [['so','Så kan det bli på svenska. På engelska är det samma ord på båda sidor om ”big”. Vilket?'],['is','Verbet finns redan. Vilket litet ord står på båda sidor om ”big”?'],['like','Titta efter ”big”. Samma ord ska stå före.']],
    ['Vad betyder meningen på svenska?','Uttrycket betyder ”lika stor som”. På engelska står samma lilla ord på två ställen.'],
    '”As big as” betyder lika stor som.', 'Vilket ord står på båda sidor om ”big” när två saker är lika?', EN('My school has 300 pupils. Your school has 300 pupils, too. My school is ___ big as yours.')),
  V('Vad är bra med den nya skolan, enligt rösten?', 'The teachers know their subjects well.',
    [['There are fewer names to remember.','Hur många lärare har rösten nu? Blir det färre namn?'],['There is one teacher for everything.','Så var det i den gamla skolan. Hur är det nu?']],
    ['Vad var knepigt i början, och vad är bra?','”An expert” är någon som kan mycket. Vilka är experter här?'],
    'Rösten gillar att ha en expert i varje ämne. Det betyder att lärarna kan sitt ämne bra.', LJUD('In my old school, I had one teacher. Now I have nine! It was hard to learn all the names, but I like having an expert in every subject.')),
  V('Vilken jämförelse är mest rättvis?', 'Uniforms are common in England but not in Sweden.',
    [['Everyone in England loves uniforms, but we don’t.','Kan man veta vad alla i ett land tycker?'],['Swedish schools are normal, but English ones aren’t.','Vad är ”normalt”? Säger meningen något om hur det faktiskt är?']],
    ['Vilken mening går att kontrollera?','Se upp med ord som ”everyone” och ”normal”.'],
    '”Common” betyder vanlig. Meningen säger hur det är, utan att bestämma vad alla tycker eller vad som är bäst.'),
  O('Ordna stycket: åsikt, skäl, exempel och sist hur det blir med uniform.', ['For example, last week I looked for a clean shirt for ten minutes.','I think a uniform is a good idea.','The main reason is that it saves time.','With a uniform, I would be ready in one minute.'], 'BCAD',
    ['Vilken mening börjar med ”I think”?','”Reason” betyder skäl och ”for example” till exempel.'],
    'Åsikten (B), skälet (C), exemplet (A) och hur det blir med uniform (D).', 'Följ ordningen i frågan. Vilken mening är åsikten, och vilken är skälet?'),
  V('Dev går i Year 5 i England och är nio. I Sverige är de flesta i årskurs 5 elva år. Vad beror skillnaden på?', 'Children start school earlier in England.',
    [['Children start school later in England.','Om man börjar senare, är man då yngre eller äldre i Year 5?'],['There are more school years in Sweden.','Handlar skillnaden om hur många år man går, eller om när man börjar?']],
    ['Hur gamla är barnen när de börjar i ”reception”?','I England börjar man vid fyra eller fem. Jämför med Sverige.'],
    'I England börjar man vid fyra eller fem år. Därför är eleverna yngre i samma årskurs.'),
  N('Hur många minuter längre är Nells skoldag?', 30,
    [[60,'Nells dag slutar en timme senare. Men när börjar den?'],[390,'Så lång är hela dagen för Nell. Hur lång är Isaks?'],[90,'Nell börjar senare än Isak. Ska du lägga till eller dra ifrån den tiden?']],
    ['Hur lång är varje skoldag?','Nells dag är 6 timmar och 30 minuter. Räkna ut Isaks på samma sätt.'],
    'Nell: 8.40 till 3.10 är 6 timmar och 30 minuter. Isak: 8.10 till 2.10 är 6 timmar. Skillnaden är 30 minuter.', { ...TEXT('School hours','Nell: 8.40 a.m. to 3.10 p.m.','Isak: 8.10 a.m. to 2.10 p.m.'), instr:'Läs tiderna. Skriv svaret som ett tal.' })
];

omrade({ arskurs:'6', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak6-celebrations', spar:1, uppgift:C1[4] },
    { del:'engelska-ak6-school-life', spar:1, uppgift:L1[2] },
    { del:'engelska-ak6-celebrations', spar:1, uppgift:C1[5] },
    { del:'engelska-ak6-school-life', spar:2, uppgift:L2[5] },
    { del:'engelska-ak6-celebrations', spar:2, uppgift:C2[8] },
    { del:'engelska-ak6-school-life', spar:2, uppgift:L2[0] },
    { del:'engelska-ak6-celebrations', spar:3, uppgift:C3[0] },
    { del:'engelska-ak6-school-life', spar:3, uppgift:L3[5] }
  ],
  delar:{
'engelska-ak6-celebrations': {
  titel:'Celebrations',
  forklaring:[
    'En [[celebration]] är en högtid eller fest. En [[tradition]] är något man gör på samma sätt varje år. I engelsktalande länder finns till exempel [[Thanksgiving]], [[Bonfire Night]] och [[Pancake Day]]. Här får du möta några till.',
    'När du berättar om en högtid kan du svara på fyra frågor: What is it? When is it? What do people do? Why?',
    'När du jämför använder du [[both]] för det som är lika och [[but]] för det som är olika: ”Both days have fireworks, but one is in the winter.”',
    'Alla firar inte samma saker, och det finns inget sätt som är det rätta. Datum säger man så här: 1 July är ”the first of July”.'
  ],
  exempel:{ titel:'Exempel: Berätta om Independence Day', steg:[
    'What? ”Independence Day is a celebration in the USA.”',
    'When? ”It is on 4 July.”',
    'What do people do? ”Many people have a barbecue and watch fireworks.”',
    'Why? ”They remember that the USA became a free country.”'] },
  ord:{
    'celebration':'Högtid eller fest. Verbet är celebrate, att fira.',
    'tradition':'Något man gör på samma sätt varje år.',
    'thanksgiving':'Tacksägelsedagen. I USA är den i november och i Kanada i oktober.',
    'bonfire night':'Brasornas kväll i Storbritannien, den 5 november.',
    'pancake day':'Pannkaksdagen i Storbritannien, i februari eller mars.',
    'both':'Båda, både.',
    'but':'Men.'
  },
  antal:8,
  spar:{ 1:C1, 2:C2, 3:C3 },
  skriv:{ lang:'en',
    uppgift:'Hitta på en högtid i ett påhittat land. Skriv 5–8 meningar på engelska. Berätta vad den heter, när den är, vad man gör och varför man firar.',
    checklista:['Har du skrivit 5–8 meningar?','Står det vad högtiden heter och när den är?','Har du berättat minst två saker som man gör?','Står det varför man firar?'],
    exempel:'Sock Day is a celebration in Zipland. It is on …',
    modell:{
      1:'Sock Day is a celebration in Zipland. It is on 3 May. People wear funny socks. They eat long sandwiches. They celebrate because spring is here.',
      2:'Moon Night is a celebration on Fog Island. It is on the last Friday in October. In the evening, people turn off all the lamps and walk to the beach. They bring hot soup and tell stories. They do it because the moon helped a lost ship many years ago. The children can stay up all night!',
      3:'The Day of Small Things is a tradition in the country of Minimo. It is on the second Sunday in March. On that day, people give each other very small presents, for example a button or a dried flower. They also bake tiny cakes. It began when a poor king had nothing to give but a nice word. Some people say that the day is silly, but most people love it. Both children and adults can join in, because small things cost almost nothing.'
    }
  }
},
'engelska-ak6-school-life': {
  titel:'School life',
  forklaring:[
    'Skolan i England och skolan i Sverige är lika på många sätt, men några saker är olika. I de flesta skolor i England har eleverna [[uniform]]. Många börjar i [[reception]] när de är fyra eller fem.',
    'Lunchen kan vara [[school dinner]] eller [[packed lunch]]. I Sverige är skollunchen gratis för alla i grundskolan.',
    'I England går man först i [[primary school]] och sedan i [[secondary school]]. Year 6 är oftast det sista året i primary school.',
    'Så jämför du: ”Both schools have a library.” ”My school is smaller than yours.” ”We wear our own clothes, but they wear a uniform.” Skriv ”most” eller ”many” i stället för ”all”, för skolor är olika.'
  ],
  exempel:{ titel:'Exempel: Jämför två skolor', steg:[
    'Vad vill jag jämföra? Lunchen.',
    'Hur är det i Sverige? ”In Sweden, school lunch is free.”',
    'Hur är det i England? ”In England, many pupils bring a packed lunch.”',
    'Sätt ihop: ”School lunch is free in Sweden, but in England many pupils bring a packed lunch.”'] },
  ord:{
    'uniform':'Skolkläder som alla har likadana.',
    'reception':'Den första klassen i England, för barn som är fyra eller fem.',
    'school dinner':'Lunch som skolan lagar.',
    'packed lunch':'Matsäck hemifrån.',
    'primary school':'Skolan för de yngre barnen, oftast till och med Year 6.',
    'secondary school':'Skolan efter primary school, oftast från Year 7.'
  },
  antal:8,
  spar:{ 1:L1, 2:L2, 3:L3 },
  skriv:{ lang:'en',
    uppgift:'Jämför två skolor på engelska med 5–8 meningar. Den ena är en vanlig svensk skola. Den andra hittar du på, till exempel en skola på en ö eller under vattnet. Skriv inte vad din egen skola heter.',
    checklista:['Har du skrivit 5–8 meningar?','Har du skrivit minst en sak som är lika, med ”both”?','Har du skrivit minst två saker som är olika, till exempel med ”but”?','Har du skrivit om minst två av de här: kläder, lunch, raster, ämnen?'],
    exempel:'In Sweden, pupils wear their own clothes, but at Island School …',
    modell:{
      1:'In Sweden, pupils wear their own clothes. At Island School, they wear yellow boots. Both schools have a library. In Sweden, lunch is free, but at Island School you catch a fish. Both schools have a long break.',
      2:'Robot School is very different from a Swedish school. In Sweden, pupils wear their own clothes, but at Robot School everyone wears a silver hat. Swedish pupils eat lunch at school. The robots don’t eat, but they need electricity at twelve o’clock. Both schools have maths and music. Breaks are shorter at Robot School, because robots never get tired.',
      3:'Most Swedish pupils walk or take a bus to school, but at Deep Sea School they swim. Their uniform is a warm wetsuit, while Swedish pupils choose their own clothes. Both schools start in the morning, and both have art, science and PE. In Sweden, PE is often in a gym, but at Deep Sea School it is a race with dolphins. Lunch is free in both places. The biggest difference is the noise. A Swedish dining hall is often loud, but under the water nobody can shout.'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (engelska åk 6) === */
/* Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan på svenska, alternativen på engelska. SV: även alternativen på svenska. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', optLang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): eleven skriver ett kort svar på engelska */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ordet som saknas, på engelska.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`), 'en'), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en menings nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
/* Lästexten och under den numrerade meningar */
const MED = (text, ...r) => ({ figure: text.figure + RADER(...r).figure });
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });
const TEXT = (rubrik, ...stycken) => ({ instr:'Läs texten och svara på frågan.', figure: FIG.lastext(rubrik, stycken, 'en') });

/* ---------- Del 1: Main idea and details ---------- */
const BLACK = TEXT('A strange animal',
  'An octopus is very different from us. It has eight arms, three hearts and blue blood.',
  'The arms are clever, too. An octopus can look for food with one arm and hold a shell with another. Each arm can feel and taste things.',
  'Octopuses are also good at hiding. They can change colour very quickly, so a hungry seal swims past and sees only a rock. If that doesn’t work, the octopus shoots out a cloud of dark ink and swims away.');
const TUNNEL = TEXT('A train under the sea',
  'For a very long time, people dreamed of a tunnel between England and France. Today you can take a train under the sea, and it only takes about 35 minutes.',
  'The Channel Tunnel opened in 1994. It is about 50 kilometres long, and about 38 of them are under the sea.',
  'It was a difficult job to build it. Two teams started to dig, one in England and one in France. In 1990 they met under the sea, shook hands and swapped flags.',
  'You can’t drive a car through the tunnel. Instead, you park it inside a special train.');
const FRIMARKE = TEXT('A small piece of paper',
  'In Britain before 1840, the person who got a letter usually had to pay for it. It was expensive, and the price depended on how far the letter had travelled. Some people said no and gave the letter back.',
  'Then came a simple idea. The sender pays, and the price is the same in the whole country. To show that you had paid, you put a small piece of paper on the letter. The world’s first postage stamp was black and cost one penny.',
  'Soon people sent many more letters. A little piece of paper had changed the way people kept in touch.');
const PUNKTER = TEXT('Six dots',
  'Louis Braille lived in France about 200 years ago, and he was blind. When he was only fifteen, he made an alphabet that you read with your fingers.',
  'Every letter is made of small dots that you can feel. There are never more than six dots in a letter. Today blind people all over the world use braille.');

const M1 = [
  V('Vad handlar hela texten om?', 'Octopuses are unusual animals.',
    [['Seals can’t always find food.','Sälen är med i en enda mening. Vilket djur handlar alla stycken om?'],['Some animals have blue blood.','Det är en detalj i det första stycket. Vad handlar alla stycken om?']],
    ['Vilket djur finns med i varje stycke?','Läs den första meningen. Vad säger den om djuret?'],
    'Alla tre styckena berättar något ovanligt om bläckfisken. Det är huvudinnehållet, ”the main idea”.', BLACK),
  N('Hur många hjärtan har en bläckfisk?', 3,
    [[8,'Så många är armarna. Vilket tal står före ”hearts”?'],[1,'Så många har vi. Hur är det för djuret i texten?']],
    ['Vilket ord betyder hjärtan?','Leta efter siffrorna i det första stycket. Vilket tal hör till ”hearts”?'],
    '”Eight arms, three hearts and blue blood.” Den har tre hjärtan. Det är en detalj.', { ...BLACK, instr:'Läs texten. Skriv svaret som ett tal.' }),
  V('Vilken rubrik passar det sista stycket?', 'How it hides',
    [['What it eats','Maten nämns i ett annat stycke. Vad gör bläckfisken när sälen kommer?'],['Where it sleeps','Står det något om att sova?']],
    ['Vad säger den första meningen i det sista stycket?','Bläckfisken byter färg och skjuter ut bläck. Varför gör den det?'],
    'Stycket handlar om hur bläckfisken gömmer sig. ”Hide” betyder gömma sig.', BLACK),
  T('Vad skjuter bläckfisken ut när den måste fly? Skriv ordet på engelska.', 'ink', ['dark ink','a cloud of dark ink','a cloud of ink'],
    [['cloud','Det betyder moln. Vad består molnet av?'],['rock','Det är vad sälen tror att den ser. Vad finns i molnet?'],['blood','Det nämns i det första stycket. Vad står det i det sista?']],
    ['I vilket stycke försöker den komma undan?','”Shoots out” betyder skjuter ut. Vad består molnet av? Man kan också skriva med det.'],
    '”Ink” betyder bläck. Djuret heter ju bläckfisk på svenska.', 'Läs den sista meningen. Vad är molnet gjort av?', { ...BLACK, instr:'Läs texten och skriv svaret.' }),
  V('Vad är huvudinnehållet?', 'Bees are important for us.',
    [['Flowers have many seeds.','Rösten nämner frön. Men vad handlar alla meningarna om?'],['Apples are good for us.','Äpplen är ett exempel. Vad är de ett exempel på?']],
    ['Vilket djur handlar allt om?','Lyssna på den första meningen. Resten är exempel på den.'],
    'Den första meningen säger det viktigaste. Fröna, äpplena och bären är detaljer som visar varför.', LJUD('Bees are very important. They help flowers to make seeds. They also help us to get apples and berries. Without bees, we would have less food.')),
  N('En mening hör inte till stycket. Vilken?', 3,
    [[1,'Den säger vad stycket handlar om. Vilken mening handlar om något annat?'],[2,'Den berättar mer om kattens sömn. Vilken mening handlar om något annat?'],[4,'”They” är katterna. Vilken mening handlar om något annat?']],
    ['Vad handlar de flesta meningarna om?','Vilken mening byter djur?'],
    'Stycket handlar om att katter sover mycket. Meningen om hundar hör inte dit.', RADER('Cats sleep a lot.','Many cats sleep more than twelve hours a day.','Dogs like long walks.','They often sleep in the daytime.')),
  V('En av de här meningarna är en detalj. Vilken?', 'A giraffe’s tongue can be 45 cm long.',
    [['This text is about how giraffes live.','Den säger vad hela texten handlar om. Vilken är en liten, exakt sak?'],['Giraffes are really amazing animals.','Den säger något stort om alla giraffer. Vilken är en liten, exakt sak?']],
    ['Vad är skillnaden mellan det viktigaste och en liten fakta?','En detalj är ofta ett tal, ett namn eller en plats.'],
    'Tungans längd är en liten, exakt fakta. Det är en detalj.'),
  V('Orden kommer från en och samma text. Vad handlar texten om?', 'life in Antarctica',
    [['a day at the beach','Vilka av orden passar på en varm strand?'],['animals on a farm','Vilka djur finns på en bondgård? Finns de i listan?']],
    ['Är det varmt eller kallt på platsen?','Vilket djur finns i listan, och var lever det?'],
    'Is, snö, pingviner och kall vind hör till Antarktis. Ord som återkommer visar ofta vad en text handlar om.', EN('ice – penguins – snow – a cold wind')),
  V('Var i ett stycke i en faktatext hittar du ofta huvudinnehållet?', 'i den första meningen',
    [['i den längsta meningen','Spelar det någon roll hur lång meningen är?'],['i meningen med ett årtal','Är ett årtal det viktigaste, eller en detalj?']],
    ['Vad gör en skribent ofta när ett nytt stycke börjar?','Tänk dig ett stycke om bin. Var skulle du skriva ”Bin är viktiga för oss” om resten är exempel?'],
    'Den första meningen säger ofta vad stycket handlar om. Sedan kommer detaljerna.', { ...SV })
];

const M2 = [
  V('Vad är huvudinnehållet i hela texten?', 'A tunnel under the sea joins two countries.',
    [['Two teams of workers met and shook hands.','Det är en händelse i ett av styckena. Vad handlar alla stycken om?'],['You can park your car inside a special train.','Det är en detalj i slutet. Vad handlar alla stycken om?']],
    ['Vad finns med i varje stycke?','Fråga för varje svar: handlar hela texten om det här, eller bara ett stycke?'],
    'Alla stycken handlar om tunneln under havet. ”Join” betyder här binda ihop.', TUNNEL),
  N('Hur många kilometer av tunneln ligger under havet?', 38,
    [[50,'Så lång är hela tunneln. Hur mycket av den är under havet?'],[35,'Så många minuter tar resan. Vilket tal handlar om kilometer?'],[12,'Så mycket är inte under havet. Läs meningen en gång till.']],
    ['I vilket stycke står det hur lång tunneln är?','”Of them” syftar på kilometrarna. Vilket tal står nära ”under the sea”?'],
    'Tunneln är ungefär 50 kilometer, och ungefär 38 av dem ligger under havet.', { ...TUNNEL, instr:'Läs texten. Skriv svaret som ett tal.' }),
  V('Vilken rubrik passar det tredje stycket?', 'Digging from two sides',
    [['A flag for two countries','Flaggorna är en detalj. Vad handlar resten av stycket om?'],['How long is the tunnel?','Det står i ett annat stycke. Vad gör de två lagen?']],
    ['Vad gör de två lagen, och var börjar de?','”Dig” betyder gräva. Var började de, och var möttes de?'],
    'Stycket handlar om hur två lag grävde från var sitt land och möttes. ”Digging” är att gräva.', TUNNEL),
  T('Var står bilarna under resan? Skriv ordet som saknas.', 'train', ['trains'],
    [['tunnel','Dit åker man in. Men kör bilen själv, eller står den i något?'],['ship','Åker man på havet eller under det?'],['car','Det är bilen själv. Vad står den i?']],
    ['Får man köra själv genom tunneln?','”Park” betyder parkera. Var gör man det, enligt det sista stycket?'],
    '”You park it inside a special train.” Bilen åker med på ett tåg.', 'Läs den sista meningen. Vad parkerar man bilen i?', { figure:TUNNEL.figure + FIG.lastext(null, ['The cars are inside a special ___.'], 'en') }),
  V('Huvudinnehållet är att blinda kan läsa med fingrarna. Vilken detalj stöder det bäst?', 'You can feel the dots.',
    [['He was fifteen years old.','Det berättar om personen. Vad förklarar hur man kan läsa med fingrarna?'],['He lived in France.','Det berättar var han bodde. Vad förklarar hur man kan läsa med fingrarna?']],
    ['Vad behöver fingrarna för att kunna läsa?','Vilken detalj förklarar hur alfabetet fungerar?'],
    'Man känner punkterna med fingrarna. Den detaljen förklarar hur det går till.', PUNKTER),
  V('Vad är huvudinnehållet?', 'You can do many things at the library.',
    [['You can borrow tools from the library.','Det är ett av exemplen. Vad är alla exempel på?'],['You can see a film on Fridays.','Det är ett av exemplen. Vad är alla exempel på?']],
    ['Hur många olika saker räknar rösten upp?','Lyssna på den första meningen. ”More than a place for books” betyder mer än en plats för böcker.'],
    'Verktyg, spel, sömnad och film är detaljer. Tillsammans visar de att man kan göra mycket på biblioteket.', LJUD('Our library is more than a place for books. You can borrow tools and games. You can also learn to sew, and on Fridays there is a film.')),
  N('Vilken mening är huvudinnehållet i stycket?', 3,
    [[1,'Tomaterna är ett exempel. Vad är de ett exempel på?'],[2,'Bina är ett exempel. Vad är de ett exempel på?'],[4,'Fotbollsplanen är ett exempel. Vad är den ett exempel på?']],
    ['Tre av meningarna är exempel. Vilken är det inte?','Vilken mening passar som den första i stycket?'],
    'Tomater, bin och en fotbollsplan är exempel på hur man kan använda ett platt tak.', RADER('Some people grow tomatoes on the roof.','Others keep bees up there.','A flat roof can be useful in many ways.','One school has a football pitch on its roof.')),
  V('Vilken fråga får du inte svar på i texten?', 'How much does a ticket cost?',
    [['How long does the train take?','Leta i det första stycket. Finns det en tid där?'],['When did the two teams meet?','Leta i det tredje stycket. Finns det ett årtal där?']],
    ['Vilken detalj behöver du för varje fråga: en tid, ett årtal eller ett pris?','Leta efter den detaljen i texten, en fråga i taget.'],
    'Texten säger 35 minuter och 1990, men inget om vad biljetten kostar.', TUNNEL),
  O('Ordna faktatexten. Börja med huvudinnehållet.', ['Then the sun dries them for many days.','Finally, they go into small boxes.','Raisins are dried grapes.','First, someone picks the grapes.'], 'CDAB',
    ['Vilken mening berättar vad hela texten handlar om?','”Raisins” är russin och ”grapes” är vindruvor. Följ sedan tidsorden.'],
    'Huvudinnehållet (C), sedan plockar man (D), torkar (A) och packar (B).', 'Vilken mening saknar tidsord och förklarar vad russin är? Börja där.')
];

const M3 = [
  V('Vad är huvudinnehållet i texten?', 'A simple idea made people send more letters.',
    [['The first stamp was black and cost one penny.','Det är två detaljer om frimärket. Vad ledde det till?'],['Letters in Britain were expensive before 1840.','Så börjar texten. Vad händer sedan?']],
    ['Hur var det före, och hur blev det efter?','Huvudinnehållet ska täcka alla stycken: problemet, idén och resultatet.'],
    'Texten börjar med ett problem, berättar om idén och slutar med att fler brev skickades.', FRIMARKE),
  V('Varför lämnade en del människor tillbaka sina brev?', 'They didn’t want to pay.',
    [['They couldn’t read.','Står det något om att läsa? Vad måste mottagaren göra för att få brevet?'],['They didn’t like stamps.','Fanns det frimärken då?']],
    ['Vem betalade för brevet före 1840?','Läs meningen före ”Some people said no”. Vad var problemet?'],
    'Den som fick brevet skulle betala, och det var dyrt. Därför sa en del nej.', FRIMARKE),
  T('Vem betalar enligt den nya idén? Skriv ett ord ur texten.', 'sender', ['the sender','sender pays','the sender pays'],
    [['person','Vilken person: den som skickar eller den som får brevet?'],['people','Vilka: de som skickar eller de som får brev?'],['penny','Det är priset. Vem är det som betalar?']],
    ['I vilket stycke börjar den nya idén?','Ordet kommer av verbet ”send”.'],
    '”The sender” är den som skickar brevet. ”Send” betyder skicka.', 'Läs andra stycket. Vem gör något med pengar där?', { ...FRIMARKE, instr:'Läs texten och skriv svaret.' }),
  N('Vilken mening är den bästa sammanfattningen?', 2,
    [[1,'Den är sann men har bara med detaljer om frimärket. Vad förändrades?'],[3,'Står det i texten att människor tycker om papper?']],
    ['En sammanfattning ska ha med det viktigaste. Vad är det här?','Pröva varje mening: är den sann, och täcker den hela texten?'],
    'Den säger både vad som ändrades och vad det ledde till. Den första är bara detaljer, och den tredje står inte i texten.', MED(FRIMARKE,'The first stamp was black, and it cost one penny.','The stamp changed how people paid, so they sent more letters.','People sent letters because they liked small pieces of paper.')),
  V('Vad är huvudinnehållet i det rösten säger?', 'There are two explanations for the stones.',
    [['A giant once lived in Northern Ireland.','Det är en gammal berättelse. Vad säger forskarna?'],['Hot lava can be very dangerous for people.','Säger rösten något om fara? Hur användes ordet ”lava”?']],
    ['Vad säger den gamla berättelsen, och vad säger forskarna?','”Scientists” är forskare. Räkna hur många sätt att förklara stenarna du hör.'],
    'Den gamla berättelsen säger en jätte, och forskarna säger lava. Det är två förklaringar till samma sak.', LJUD('At the Giant’s Causeway in Northern Ireland, there are about forty thousand stone columns by the sea. An old story says that a giant built them. Scientists say that hot lava made them about sixty million years ago.')),
  V('Du ska korta texten. Vilken detalj kan du stryka utan att det viktigaste försvinner?', 'that he lived in France',
    [['that you read with your fingers','Vad är det som gör alfabetet speciellt? Går det att stryka?'],['that the letters are made of dots','Kan läsaren förstå hur det fungerar utan den detaljen?']],
    ['Vad är huvudinnehållet: platsen eller alfabetet?','Stryk en sak i taget. Förstår man ändå hur braille fungerar?'],
    'Texten handlar om hur alfabetet fungerar. Landet är intressant, men det går att stryka.', PUNKTER),
  O('Ordna meningarna till en sammanfattning av hur brev förändrades.', ['After that, the sender paid for the letter with a stamp.','Before 1840, the person who got a letter usually paid for it.','As a result, people sent many more letters.','Some people didn’t want to pay and gave it back.'], 'BDAC',
    ['Hur var det från början? Leta efter ett årtal.','I den sista meningen i listan står ”it”. Vilken mening måste komma före den?'],
    'Så var det först (B), problemet (D), den nya idén (A) och resultatet (C). ”As a result” betyder ”det ledde till att”.', 'Börja med hur det var före 1840. Vad var problemet då, och hur löstes det?'),
  V('Vilken rubrik berättar mest om innehållet i texten?', 'How a stamp changed letters',
    [['Black paper for one penny','Den låter spännande. Men vad handlar texten om, papperet eller breven?'],['A letter from my friend','Handlar texten om ett visst brev?']],
    ['Vad förändrades, och vad var orsaken?','En bra rubrik till en faktatext säger ungefär samma sak som huvudinnehållet.'],
    'Rubriken har med både frimärket och förändringen. Då vet läsaren vad texten handlar om.', FRIMARKE),
  V('Vad är huvudinnehållet i de två styckena tillsammans?', 'Animals have ways to live in dry places.',
    [['Frogs and camels often live together.','Står det att de möts? Vad har de gemensamt?'],['Sand is a big problem for all animals.','Gäller det alla djur? Vad klarar djuren i texten?']],
    ['Vad är lika för de två platserna?','Vad gör varje djur för att klara sig där?'],
    'Kamelen stänger näsan för sanden, och grodan väntar under marken på regnet. Båda klarar sig på torra platser.', TEXT(null,'In the desert, the wind is often full of sand. A camel can close its nose, so the sand can’t get in.','In parts of Australia, it doesn’t rain for months. Some frogs sleep under the ground and wait there until the rain comes.'))
];

/* ---------- Del 2: How do they feel? ---------- */
const NOUR = TEXT('The letter',
  'Nour sat by the window and looked down the street. Every five minutes she asked, “Is the post here yet?”',
  'At last there was a letter on the floor. Nour ran to the hall and opened it with shaking hands. She read it once. Then she read it again, very slowly.',
  '“Mum!” she shouted and danced around the kitchen. “They want me in the choir!”',
  'Her little brother put his fingers in his ears and went to his room.');
const THEO = TEXT('The castle cake',
  'Theo carried the cake into the hall. It looked like a real castle. “Did you make that?” asked his teacher. Theo stood up a little straighter. “Yes,” he said. “All of it.”',
  'Then a football flew in through the door. One tower fell down, and then another. Nobody said a word. Theo looked at the floor and swallowed hard.',
  'Kim came in slowly, with a red face. “It was my ball,” Kim whispered. “I’m so sorry.”',
  'Theo looked at the cake again. Then he picked up a piece of tower. “Well,” he said, and the corners of his mouth moved up, “now we can taste it.”');
const IDRIS = TEXT('The new goalkeeper',
  '“You can be in goal on Saturday,” Idris said to Saga and smiled. “You’re really good.” Saga thanked him and ran home to tell her family.',
  'Idris stayed on the bench. He tied his shoe, but it was already tied. Then he untied it and tied it again.',
  'On Saturday he stood beside the goal. “Come on, Saga!” he shouted, louder than everyone else. When she stopped the last ball, he threw his arms in the air.',
  'On the way home, his dad said, “You were a good friend today.” Idris looked out of the window for a long time. “Next Saturday I want to play,” he said.');

const K1 = [
  V('Hur känner sig Nour när hon har läst brevet?', 'happy',
    [['bored','Vad gör Nour i köket? Gör man så när man har tråkigt?'],['angry','Nour ropar. Men vad ropar hon, och vad gör hon samtidigt?']],
    ['Vad står det i brevet? Är det en bra nyhet?','Titta på vad Nour gör efter att hon har läst.'],
    'Nour dansar runt i köket och ropar att hon får vara med i kören. Hon är glad.', NOUR),
  V('Vilka ord i texten visar att Nour är glad?', 'danced around the kitchen',
    [['sat by the window and looked down the street','Då väntar hon fortfarande. Vad gör hon efter brevet?'],['went to his room','Vem är det som gör det?']],
    ['När får Nour den goda nyheten?','Leta efter något hon gör med kroppen efter att hon har läst.'],
    'Att dansa runt visar glädje. Orden i texten som visar känslan kallas ”evidence”, bevis.', NOUR),
  V('Hur känner sig Nour medan hon väntar på brevet?', 'nervous',
    [['calm','Hur ofta frågar Nour efter posten? Gör man så när man är lugn?'],['proud','Har Nour klarat något än? Vad vet hon om brevet?']],
    ['Hur ofta frågar Nour om posten?','Titta på hennes händer när hon öppnar brevet.'],
    'Hon frågar var femte minut, och händerna skakar. Hon är nervös för vad som ska stå i brevet.', NOUR),
  T('Välj ett ord i rutan och skriv det.', 'proud', [],
    [['scared','Det betyder rädd. Är det något farligt som händer?'],['bored','Det betyder uttråkad. Hur känns det när något man har kämpat med fungerar?']],
    ['Hur känns det när man har jobbat länge och lyckas?','Efter luckan står ”of it”. På svenska säger man samma sak med ”över”.'],
    '”I’m so proud of it” betyder att jag är så stolt över den.', 'Välj ett av de tre orden. Vad känner man när man har lyckats?', EN('bored – proud – scared','I worked for weeks, and now my robot can walk! I’m so ___ of it.')),
  V('Hur känner sig Viggo?', 'angry',
    [['proud','Tycker Viggo att något gick bra? Vad ropar han?'],['tired','Vad ropar Viggo, och vad gör han med väskan? Gör man så när man är trött?']],
    ['Vad tycker Viggo om det som hände?','”It’s not fair!” betyder att det är orättvist. Hur känner man sig då?'],
    'Viggo ropar att det är orättvist och kastar väskan. Det visar att han är arg.', EN('“It’s not fair!” shouted Viggo. He threw his bag on the floor.')),
  V('Hur känner sig Nina?', 'bored',
    [['scared','Är det något farligt som händer? Vad gör Nina med pennan?'],['excited','Skulle hon gäspa då?']],
    ['Vad gör Nina medan tiden går?','”Yawned” betyder gäspade. Varför tittar hon på klockan två gånger?'],
    'Nina tittar på klockan, gäspar och ritar. Det visar att hon har tråkigt.', LJUD('Nina looked at the clock. After one minute, she looked at it again. She yawned and drew a small flower on her paper.')),
  N('I vilken mening är Sam rädd?', 2,
    [[1,'Sam ler. Gör man det när man är rädd?'],[3,'Sam sover lugnt. Var gömmer han sig?']],
    ['Vad gör man när man är rädd?','”Hid” är dåtid av ”hide”, att gömma sig.'],
    'Sam gömmer sig bakom sin syster när hunden skäller. Det visar att han är rädd.', RADER('Sam smiled at the new puppy.','Sam hid behind his sister when the big dog barked.','Sam slept on the sofa next to his cat.')),
  V('Du ska berätta hur du vet. Vilket ord passar i luckan?', 'because',
    [['but','Det visar att två saker är olika. Här ska du förklara varför du tror så.'],['or','Det visar att man kan välja. Här ska du förklara varför du tror så.']],
    ['Vad berättar den sista delen av meningen?','Vilket ord betyder ”eftersom”?'],
    '”Because” betyder eftersom. Efter ordet kommer beviset från texten.', EN('I think Nour is happy ___ she dances around the kitchen.')),
  V('Varför sätter lillebror fingrarna i öronen?', 'Nour is very loud.',
    [['He doesn’t like the letter.','Vet han vad det står i brevet? Vad hör han?'],['The choir is singing.','Finns kören i köket?']],
    ['Varför sätter man fingrarna i öronen?','Vad gör Nour precis innan?'],
    'Nour ropar högt i köket. Därför håller han för öronen.', NOUR)
];

const K2 = [
  V('Hur känner sig Theo när läraren frågar om kakan?', 'proud',
    [['embarrassed','Det betyder att man skäms. Hur står Theo när han svarar?'],['jealous','Det betyder avundsjuk. Vem har gjort kakan?']],
    ['Hur ändrar sig Theos kropp när läraren frågar?','”Stood up a little straighter” betyder att han sträckte på sig. När gör man så?'],
    'Theo sträcker på sig och säger att han har gjort allt själv. Det visar att han är stolt.', THEO),
  V('Hur känner sig Theo när tornen har fallit?', 'disappointed',
    [['relieved','Det är känslan när en oro släpper. Gick det bra med kakan?'],['curious','Det betyder nyfiken. Undrar Theo över något?']],
    ['Vart tittar Theo när ingen säger något?','”Swallowed hard” betyder att han svalde hårt. När gör man så?'],
    'Theo tittar i golvet och sväljer hårt. Han är besviken, för han har jobbat med kakan och nu är den trasig.', THEO),
  T('Vilken färg har Kims ansikte, så att vi ser att Kim skäms? Skriv ordet på engelska.', 'red', ['a red face','red face'],
    [['röd','Rätt färg! Vad heter den på engelska?'],['slowly','Det berättar hur Kim går. Vilken färg står det om?']],
    ['I vilket stycke kommer Kim in?','Leta efter ”face”. Vilket ord står före?'],
    '”With a red face” betyder röd i ansiktet. Så kan det bli när man skäms eller är ledsen över något man har gjort.', 'Läs det tredje stycket. Vilket ord beskriver ansiktet?', { ...THEO, instr:'Läs texten och skriv svaret.' }),
  N('Vilken mening visar att Theo inte är arg på slutet?', 2,
    [[1,'Då har tornen just fallit. Vad händer på slutet?'],[3,'Vem visar det något om? Leta efter något som Theo gör.']],
    ['Vad säger Theo på slutet?','Vad händer med munnen när man börjar le?'],
    'Mungiporna går uppåt, alltså börjar Theo le. Sedan föreslår han att de ska smaka på kakan.', MED(THEO,'He looked at the floor.','The corners of his mouth moved up.','Nobody said a word.')),
  V('Hur känner sig pappan?', 'relieved',
    [['disappointed','Ville pappan att armen skulle vara bruten? Vad är den goda nyheten?'],['jealous','Vad skulle han vara avundsjuk på? Vad är den goda nyheten?']],
    ['Vad säger läkaren om armen?','”A long breath” är ett långt andetag. När andas man ut så?'],
    'Armen är inte bruten. Pappan andas ut och sätter sig. ”Relieved” är känslan när en oro släpper.', LJUD('The doctor smiled. “The arm isn’t broken,” she said. Dad let out a long breath and sat down.')),
  V('Vilket svar har med både en känsla och ett bevis från texten?', 'Kim is sorry, because the text says that Kim whispered.',
    [['Kim is sorry, because I would feel sorry, too.','Känslan finns. Men kommer beviset från texten eller från dig?'],['Kim comes in slowly and whispers something to Theo.','Beviset finns. Men vilken känsla visar det?']],
    ['Vilka två delar ska finnas i svaret?','Leta efter ett ord för en känsla och något som står i texten.'],
    'Svaret har känslan (sorry) och beviset (Kim whispered). ”Because the text says …” binder ihop dem.', { ...THEO, instr:'Läs texten. Välj det bästa svaret.' }),
  V('Hur känner sig Milo troligen?', 'left out',
    [['proud','Har Milo gjort något som gick bra? Vad är det han inte vet?'],['furious','Det betyder rasande. Vad gör Milo med munnen?']],
    ['Vad vet alla andra som Milo inte vet?','Milo ler, men bara av artighet. Hur känns det att inte förstå skämtet?'],
    'Alla skrattar utom Milo, som inte förstår skämtet. Då kan man känna sig utanför: ”left out”.', EN('Everyone laughed at the joke. Milo smiled politely, but he didn’t know why it was funny. He looked down at his hands.')),
  T('Skriv ordet som betyder ”besviken”. Det börjar på d.', 'disappointed', [],
    [['dissapointed','Du är nära! Hur många s och hur många p behövs?'],['disapointed','Du är nära! En bokstav ska vara dubbel. Vilken?'],['dissappointed','Du är nära! Ett av paren ska bara vara en bokstav. Vilket?'],['disappointing','Så är något som gör en besviken. Vad är personen? Titta på ändelsen.'],['sad','Det passar i betydelse, men ordet ska börja på d.']],
    ['Hur känns det när något roligt inte blir av?','Ordet börjar på ”dis-” och slutar på ”-ed”. Det finns i förklaringen i början av delen.'],
    '”Disappointed” betyder besviken. Det har ett s och två p.', 'Ordet börjar på ”dis-” och slutar på ”-ed”. Hur ser resten ut? Titta gärna i förklaringen.', { ...EN('Vera had a ticket for the show, but there was no show. She was very d___.'), instr:'Skriv hela ordet på engelska.' }),
  O('Ordna händelserna som i berättelsen.', ['Theo is proud of his cake.','Theo smiles and wants to eat the cake.','Theo is sad about the towers.','Kim says sorry.'], 'ACDB',
    ['Hur känner sig Theo i början av berättelsen?','Vad händer precis innan Kim kommer in?'],
    'Theo är stolt (A), blir ledsen (C), Kim säger förlåt (D) och Theo ler (B). Känslor ändras ofta i en berättelse.', 'Börja med hur Theo mår innan bollen kommer. Vad händer sedan?')
];
{ /* Den sista uppgiften behöver berättelsen ovanför raderna */
  const bas = K2[8]; K2[8] = () => { const q = bas(); return { ...q, figure: THEO.figure + q.figure }; };
}

const K3 = [
  V('Hur känner sig Idris troligen på bänken?', 'He is sad, but he hides it from Saga.',
    [['He is happy, because he can rest on Saturday.','Säger han något om att vila? Vad gör han med skon?'],['He is angry, because Saga took his place.','Vem erbjöd Saga platsen? Hur pratade han med henne?']],
    ['Vad gör Idris när Saga har gått?','Skon är redan knuten. Varför knyter han den en gång till?'],
    'Han ler mot Saga, men när han är ensam sitter han kvar och knyter samma sko om och om igen. Något tynger honom.', IDRIS),
  V('Vilket bevis visar att Idris tänker på något annat än skon?', 'He ties a shoe that is already tied.',
    [['He says that Saga is really good.','Då pratar han med Saga. Vad gör han när han är ensam?'],['He stands beside the goal on Saturday.','Det händer senare. Vad händer på bänken?']],
    ['I vilket stycke är Idris ensam?','Behövde han knyta skon?'],
    'Skon var redan knuten. Han gör något med händerna medan tankarna är någon annanstans.', IDRIS),
  T('Skriv ordet som saknas. Det betyder ”samma”.', 'same', [],
    [['some','Du är nära! Det betyder några. Vilken vokal ska bytas?'],['samma','Rätt betydelse! Vad heter ordet på engelska?'],['one','Ordet ska betyda ”samma”. Det börjar på s.']],
    ['Kan man vara glad för en kompis och ändå ledsen själv?','Ordet liknar det svenska ordet och slutar på e.'],
    '”At the same time” betyder samtidigt. Man kan känna två saker på en gång.', 'Vilket engelskt ord betyder ”samma”?', EN('Idris is happy for Saga, but he is also a little sad. You can feel two things at the ___ time.')),
  N('Vilken mening tolkar slutet bäst?', 2,
    [[1,'Vad säger Idris att han vill nästa lördag?'],[3,'Vad gjorde Idris när Saga stoppade bollen? Är det ilska?']],
    ['Vad säger Idris på vägen hem?','Jämför med det han gjorde under matchen. Kan båda sakerna vara sanna?'],
    'Han jublar för Saga, men han säger också att han vill spela. Båda känslorna finns.', MED(IDRIS,'Idris doesn’t like football any more.','Idris is happy for Saga, but he misses playing.','Idris is angry because Saga’s team won.')),
  V('Hur känner sig Mei egentligen?', 'She is upset, but she doesn’t say it.',
    [['She is fine, because that is what she says.','Stämmer det hon säger med det hon gör med dörren?'],['She is calm, because she closes the door.','Hur stänger hon dörren? Gör man så när man är lugn?']],
    ['Vad säger Mei, och vad gör hon?','När orden och handlingen inte stämmer: vad litar du mest på?'],
    'Mei säger att allt är bra, men hon stänger dörren så hårt att väggarna skakar. Handlingen visar något annat än orden.', EN('“Are you OK?” asked Dad. “I’m fine,” said Mei. She closed the door so hard that the walls shook.')),
  V('Hur känner sig Leo mitt i kalaset?', 'worried about his friend',
    [['angry about the cake','Säger rösten något dåligt om tårtan? Vart tittar Leo?'],['proud of the big party','Vart tittar Leo hela tiden? Vem saknas?']],
    ['Vart tittar Leo, och varför?','”Still not there” betyder fortfarande inte där. Vem gäller det?'],
    'Leo tittar på dörren gång på gång, för bästa vännen har inte kommit. Han är orolig.', LJUD('Everyone sang for Leo, and there was a big cake. Leo said thank you, but he looked at the door again and again. His best friend was still not there.')),
  V('Vilken mening visar att Ava är nervös, utan att säga det?', 'Ava dropped her notes twice before the talk.',
    [['Ava was very nervous before her long talk.','Vad händer om du letar efter känslan i meningen? Står den rakt ut?'],['Ava had a talk about volcanoes on Monday.','Säger meningen något om hur hon mår?']],
    ['I vilken mening får du själv lista ut känslan?','Vad kan hända med händerna när man är nervös?'],
    'Hon tappar sina papper två gånger. Läsaren förstår att hon är nervös, fast ordet inte står där.'),
  V('En elev skriver: ”Idris is jealous, because he shouts for Saga.” Vad är problemet med svaret?', 'Beviset passar inte till känslan.',
    [['Det finns inget bevis i svaret.','Vad kommer efter ”because”?'],['Det eleven skriver står inte i texten.','Läs om lördagen. Ropar Idris?']],
    ['”Jealous” betyder avundsjuk. Vad visar det att han hejar?','Kontrollera tre saker: finns ett bevis, står det i texten, och visar det känslan?'],
    'Idris hejar på Saga. Det visar att han vill att det ska gå bra för henne, inte att han är avundsjuk.', { ...IDRIS, ...SV }),
  O('Ordna svaret: först vad du tror, sedan beviset och sist vad beviset visar.', ['This shows that he is thinking about something else.','In the text, he ties his shoe again and again.','I think Idris is sad after he talks to Saga.'], 'CBA',
    ['Vilken mening börjar med ”I think”?','”This shows” betyder ”det här visar”. Vad måste stå före ”this”?'],
    'Vad jag tror (C), beviset (B) och vad det visar (A).', 'Vilken mening är din tolkning? Och vad syftar ”this” på?')
];

omrade({ arskurs:'6', amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak6-main-idea', spar:1, uppgift:M1[4] },
    { del:'engelska-ak6-characters-feelings', spar:1, uppgift:K1[4] },
    { del:'engelska-ak6-main-idea', spar:1, uppgift:M1[5] },
    { del:'engelska-ak6-characters-feelings', spar:2, uppgift:K2[4] },
    { del:'engelska-ak6-main-idea', spar:2, uppgift:M2[0] },
    { del:'engelska-ak6-characters-feelings', spar:2, uppgift:K2[5] },
    { del:'engelska-ak6-main-idea', spar:3, uppgift:M3[8] },
    { del:'engelska-ak6-characters-feelings', spar:3, uppgift:K3[4] }
  ],
  delar:{
'engelska-ak6-main-idea': {
  titel:'Main idea and details',
  forklaring:[
    '[[Main idea]] är huvudinnehållet: det viktigaste som texten eller stycket handlar om. [[Details]] är små fakta som visar eller förklarar det, till exempel tal, namn och platser.',
    'Så hittar du huvudinnehållet: Läs rubriken och den första meningen i varje [[paragraph]]. Fråga dig: Handlar alla meningarna om det här?',
    'Är det bara en enda mening som handlar om saken är det nog en detalj.',
    'I en [[sammanfattning]] skriver du huvudinnehållet först. Sedan tar du bara med de viktigaste detaljerna.'
  ],
  exempel:{ titel:'Exempel: Hitta huvudinnehållet', steg:[
    'Texten är: ”Bats find their way in the dark with sound. They make very high sounds. The sounds hit a tree and come back. Then the bat knows where the tree is.”',
    'Vad handlar alla meningarna om? Fladdermöss och ljud.',
    'Main idea: ”Bats find their way with sound.” Det står i den första meningen.',
    'Details: Ljuden är mycket ljusa (”high”), och de studsar mot träd.'] },
  ord:{
    'main idea':'Huvudinnehållet, det viktigaste i en text.',
    'details':'Detaljer, små fakta som visar eller förklarar.',
    'paragraph':'Stycke i en text.',
    'sammanfattning':'En kort text med bara det viktigaste. På engelska: summary.'
  },
  antal:8,
  spar:{ 1:M1, 2:M2, 3:M3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en kort faktatext på engelska om ett påhittat djur, 5–8 meningar. Börja med huvudinnehållet och berätta sedan detaljer.',
    checklista:['Har du skrivit 5–8 meningar?','Säger den första meningen vad hela texten handlar om?','Har du med minst tre detaljer, till exempel ett tal, en plats eller en färg?','Handlar alla meningarna om djuret?'],
    exempel:'The cloud mouse is a very small animal. It lives …',
    modell:{
      1:'The cloud mouse is a very small animal. It lives in the sky. It is white and soft. It eats rain. It has two small wings.',
      2:'The sofa crab is good at hiding in your home. It lives between the cushions of old sofas. It is flat and brown, and it has ten short legs. At night it comes out and looks for crumbs. One crab can eat a whole biscuit in an hour. If you lose a coin, the crab probably has it.',
      3:'The library owl helps people to find books. It is about 20 centimetres tall and lives on the top shelf, where nobody looks. During the day it sleeps between two thick books. When a visitor can’t find a book, the owl makes a soft sound near the right shelf. It never makes a loud noise, because it loves silence. Nobody knows how many library owls there are. If you hear a quiet “hoo” in the library, just say thank you.'
    }
  }
},
'engelska-ak6-characters-feelings': {
  titel:'How do they feel?',
  forklaring:[
    'En författare skriver inte alltid rakt ut hur en person känner sig. Du får lista ut det av vad personen gör, säger och hur personen ser ut.',
    'Orden i texten som visar känslan kallas [[evidence]], bevis. Så säger du det: ”I think she is [[nervous]], because the text says that her hands are shaking.”',
    'Några ord för känslor: [[proud]], [[disappointed]], [[excited]], [[scared]], [[angry]], [[bored]], [[relieved]], [[embarrassed]] och [[jealous]].',
    'Känslor kan ändras i en berättelse. Man kan också känna två saker samtidigt.'
  ],
  exempel:{ titel:'Exempel: Hitta känslan och beviset', steg:[
    'Texten är: ”Alva checked her bag for the third time. Then she checked the ticket again.”',
    'Vad gör Alva? Hon kontrollerar samma saker flera gånger.',
    'När gör man så? När man är nervös och är rädd att glömma något.',
    '”I think Alva is nervous, because she checks her bag three times.”'] },
  ord:{
    'evidence':'Bevis, orden i texten som visar något.',
    'nervous':'Nervös.',
    'proud':'Stolt.',
    'disappointed':'Besviken.',
    'excited':'Förväntansfull, glad över något som ska hända.',
    'scared':'Rädd.',
    'angry':'Arg.',
    'bored':'Uttråkad, när man har tråkigt.',
    'relieved':'När en oro släpper och det känns skönt.',
    'embarrassed':'Generad, när man skäms lite.',
    'jealous':'Avundsjuk eller svartsjuk.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en kort scen på engelska, 5–8 meningar. Hitta på en person som känner något starkt. Visa känslan med vad personen gör och säger, men skriv inte själva känsloordet.',
    checklista:['Har du skrivit 5–8 meningar?','Får läsaren veta vem personen är och var hen är?','Har du visat känslan med minst två saker som personen gör eller säger?','Har du låtit bli att skriva känsloordet?'],
    exempel:'Max stood behind the curtain. His hands …',
    modell:{
      1:'Max stood behind the curtain. His hands were wet. He drank some water. He looked at his guitar. Then he heard his name.',
      2:'Lova sat on the stairs with her boots on. It was only six o’clock in the morning.\n“Is it time to go now?” she asked.\nHer mum shook her head and yawned. Lova opened her bag and looked at her new tent again. She couldn’t sit still.',
      3:'At the art show, Hugo put his painting on the wall and took two steps back. People walked past it without a word. He moved it a little to the left. Then an old man stopped. He stood there for a long time.\n“I can almost smell the sea,” the man said.\nHugo walked home that day with his head high, and he said hello to every dog he met.'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 6) === */
/* Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan på svenska, alternativen på engelska. SV: även alternativen på svenska. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', optLang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): eleven skriver ett kort svar på engelska */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ordet som saknas, på engelska.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`), 'en'), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en menings nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
/* Lästexten och under den numrerade meningar */
const MED = (text, ...r) => ({ figure: text.figure + RADER(...r).figure });
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });
const TEXT = (rubrik, ...stycken) => ({ instr:'Läs texten och svara på frågan.', figure: FIG.lastext(rubrik, stycken, 'en') });

/* ---------- Del 1: I think … because … ---------- */
const MUSIK = TEXT('Music while we work?',
  'Ines: I think music is good when we draw, because it makes me calm.',
  'Jonas: I disagree. I can’t think when I hear a song, because I start to sing!',
  'Tuva: I agree with Ines, but I think we should use headphones. Then Jonas can work, too.');
const UTE = TEXT('An outdoor classroom',
  'Malik: I think we should have more lessons outside. We learn more there, because we can see real plants and insects, not just pictures.',
  'Stella: I see your point, but what about the rain? I don’t like writing with wet fingers.',
  'Malik: That’s true. But we could build a roof.',
  'Stella: OK. If we have a roof, I agree with you.',
  'Ruben: I’m not sure. It’s nice outside, but I can’t hear the teacher when it’s windy.');
const BY = TEXT('Village or city?',
  'I think it’s better to live in a small village than in a big city. First of all, it’s quiet. I can hear the birds in the morning, and I sleep well.',
  'Secondly, people help each other. For example, when my bike broke last spring, our neighbour mended it the same day.',
  'Some people say that a village is boring, and it’s true that we don’t have a cinema. On the other hand, we make our own fun. Last week we showed a film on the wall of a barn!',
  'So for me, the village wins. But ask me again when I’m eighteen.');

const A1 = [
  V('Vem håller inte med Ines?', 'Jonas',
    [['Tuva','Vad säger Tuva om det Ines tycker? Leta efter ”agree”.'],['nobody','Det betyder ingen. Använder någon ordet ”disagree”?']],
    ['Vilket ord betyder att man inte håller med?','”Agree” betyder hålla med. Med ”dis-” först blir det tvärtom. Vem säger det?'],
    'Jonas säger ”I disagree”. Det betyder ”jag håller inte med”.', MUSIK),
  V('Vilket skäl har Ines?', 'Music makes her calm.',
    [['Music makes her sing.','Vem är det som börjar sjunga?'],['She has headphones.','Vem är det som pratar om hörlurar?']],
    ['Efter vilket ord kommer skälet?','Leta efter ”because” i det Ines säger. Vad kommer efter?'],
    'Ines säger ”because it makes me calm”. Musiken gör henne lugn.', MUSIK),
  T('Välj ett ord i rutan och skriv det.', 'because', [],
    [['but','Det betyder men. Är det en skillnad eller ett skäl som kommer sedan?'],['or','Det betyder eller. Finns det något att välja mellan?']],
    ['Vad berättar den sista delen av meningen?','Vilket ord betyder ”eftersom”?'],
    '”Because” betyder eftersom. Efter ordet kommer skälet.', 'Välj ett av de tre orden. Vilket visar ett skäl?', EN('because – but – or','I like maths ___ it’s like solving a mystery.')),
  V('Din kompis säger: ”I think winter is great.” Du tycker likadant. Vad svarar du?', 'I agree with you.',
    [['I disagree with you.','Vad gör ”dis-” med ordet? Tycker du likadant då?'],['I don’t think so.','Tycker du likadant om du säger ”don’t”?']],
    ['Vad heter ”hålla med” på engelska?','Se upp med ”dis-” och ”don’t”. Vad gör de med meningen?'],
    '”I agree with you” betyder ”jag håller med dig”.'),
  N('Vilken mening är en åsikt?', 2,
    [[1,'Det går att kontrollera på en skylt. Vilken mening säger vad någon tycker?'],[3,'Det går att räkna träden. Vilken mening säger vad någon tycker?']],
    ['Vilken mening kan två personer tycka olika om?','En åsikt börjar ofta med ”I think”.'],
    '”I think the park is too small” är vad någon tycker. Öppettider och träd går att kontrollera.', RADER('The park opens at nine.','I think the park is too small.','There are six trees in the park.')),
  V('Varför tycker rösten om katter?', 'They are quiet and soft.',
    [['They are small and funny.','Lyssna efter ”because”. Vilka två ord kommer sedan?'],['They sleep all day.','Säger rösten något om att sova? Lyssna efter ”because”.']],
    ['Efter vilket ord kommer skälen?','Rösten säger två ord som beskriver katter. Lyssna en gång till på slutet.'],
    'Skälen kommer efter ”because”: ”they are quiet and soft”, tysta och mjuka.', LJUD('I think cats are great pets, because they are quiet and soft.')),
  O('Ordna till en mening. Börja med åsikten.', ['it’s different every time','because','I think chess is fun'], 'CBA',
    ['Vilken rad säger vad någon tycker?','”Because” binder ihop åsikten och skälet. Var ska det stå?'],
    '”I think chess is fun because it’s different every time.” Åsikt, because, skäl.', 'Vilken rad börjar med ”I think”? Vad ska stå mellan åsikten och skälet?'),
  V('Du har sagt vad du tycker. Nu vill du veta vad kompisen tycker. Vad frågar du?', 'What do you think?',
    [['What do you do?','Då får du veta vad kompisen gör. Vad heter tycka på engelska?'],['Who do you know?','Då får du veta vilka kompisen känner. Vad heter tycka på engelska?']],
    ['Vilket verb använder du när du säger din egen åsikt?','Samma verb som i ”I think” ska vara med i frågan.'],
    '”What do you think?” betyder ”Vad tycker du?”'),
  V('Du håller inte med. Vilken mening är rätt?', 'I don’t agree.',
    [['I’m not agree.','”Agree” är ett verb, som ”like”. Heter det ”I’m not like”?'],['I not agree.','Det saknas ett litet hjälpord. Hur säger man ”jag gillar inte”?']],
    ['Hur säger man ”jag gillar inte” på engelska?','Gör likadant med ”agree” som med ”like”.'],
    '”Agree” är ett verb. Då blir det ”I don’t agree”, precis som ”I don’t like”. Man kan också säga ”I disagree”.')
];

const A2 = [
  V('Vad får Stella att hålla med Malik?', 'a roof',
    [['a warm day','Vad var problemet för Stella, och hur vill Malik lösa det?'],['a new teacher','Läraren nämns av Ruben. Vad är Stellas problem?']],
    ['Vad oroar sig Stella för?','”If we have …” betyder ”om vi har …”. Vad kommer efter det?'],
    'Stella tänker på regnet. Med ett tak försvinner problemet, och då håller Stella med.', UTE),
  V('Med vilka ord visar Malik att Stella har rätt om regnet?', 'That’s true.',
    [['I’m not sure.','Vem säger det? Betyder det att man håller med?'],['I think we should.','Då säger Malik sin egen åsikt. Vad svarar han på det Stella säger?']],
    ['Vad säger Malik direkt efter att Stella har pratat om regnet?','”True” betyder sant.'],
    '”That’s true” betyder ”det stämmer”. Man kan ge någon rätt i en sak och ändå ha kvar sin åsikt.', UTE),
  T('Du förstår vad den andra menar, men du tycker något annat. Skriv ordet som saknas. Det börjar på p.', 'point', [],
    [['opinion','Det betyder åsikt. Ordet ska börja på p.'],['pont','Du är nära! En vokal saknas.'],['poing','Du är nära! Vilken bokstav slutar ordet på?'],['poäng','Rätt tänkt! Vad heter det på engelska?']],
    ['På svenska kan man säga ”du har en poäng”. Vad heter poäng på engelska?','Ordet har fem bokstäver: p, sedan två vokaler, sedan två konsonanter.'],
    '”I see your point, but …” betyder ”jag förstår hur du menar, men …”. Det är ett vänligt sätt att inte hålla med.', 'Vad heter ”poäng” på engelska?', EN('I see your p____, but I still think that we should start earlier.')),
  V('Skolan ska kanske köpa växter till klassrummen. Vilket skäl är tydligast?', 'They make the room a nicer place to work.',
    [['I think so because that is what I think.','Får du veta varför personen tycker så?'],['Plants are green, and they need some water.','Det är sant. Men är det ett skäl för att köpa växter?']],
    ['Vilket svar förklarar vad som blir bättre?','Pröva: ”We should buy plants, because …”'],
    'Skälet säger vad som blir bättre med växter. De andra förklarar inte varför skolan ska köpa dem.'),
  V('Varför vill rösten ha ett tyst rum?', 'Some pupils need a break from noise.',
    [['The playground is too small for everyone.','Vad är problemet med skolgården, storleken eller ljudet?'],['There is too much noise in the lessons.','Var är det högljutt, enligt rösten?']],
    ['Var är det ”very loud”?','”Noise” betyder oljud. Vad behöver några elever?'],
    'Skolgården är ibland mycket högljudd, och några elever behöver en paus från ljudet.', LJUD('I think we should have a quiet room at school. Sometimes the playground is very loud, and some of us need a break from the noise.')),
  V('Vilket svar är vänligt, även om du inte håller med?', 'I disagree, because it takes a long time.',
    [['That’s a silly idea, and it takes a long time.','Skälet är bra. Men hur känns det att höra ”silly idea”?'],['No way! You never think about the time.','Handlar svaret om idén eller om personen?']],
    ['Handlar svaret om idén eller om personen?','Man kan tycka olika och ändå vara snäll. Vilket svar har bara åsikt och skäl?'],
    '”I disagree, because …” säger vad du tycker och varför, utan att vara elak mot någon.'),
  O('Ordna samtalet.', ['– I see your point, but the pictures tell the story, too.','– I think comics are the best books.','– I disagree. There isn’t much to read in them.'], 'BCA',
    ['Vilken replik kan starta samtalet?','”I disagree” är ett svar på en åsikt. Och vad svarar ”I see your point” på?'],
    'Först åsikten (B), sedan den som inte håller med (C) och till sist ett svar på det (A).', 'Vilken replik säger en åsikt utan att svara på något? Börja där.'),
  T('Skriv ordet som betyder ”åsikt”. Det börjar på o.', 'opinion', [],
    [['option','Det betyder val, något man kan välja. Vilket ord betyder åsikt?'],['opinon','Du är nära! En vokal saknas.'],['oppinion','Du är nära! Hur många p behövs?'],['åsikt','Rätt betydelse! Vad heter ordet på engelska?']],
    ['Vad är det man har när man tycker något?','Ordet slutar på samma tre bokstäver som ”lion” (lejon).'],
    '”In my opinion” betyder ”enligt min åsikt”. Det är ett annat sätt att säga ”I think”.', 'Vilket ord på o betyder åsikt?', EN('In my o______, breakfast is the best meal of the day.')),
  N('Någon säger: ”I think we need more benches, because many people have to stand.” Vilket svar passar?', 1,
    [[2,'”I agree” passar. Men handlar resten om bänkar?'],[3,'Vad har åldern med bänkarna att göra?']],
    ['Vad handlar åsikten om?','Ett bra svar håller sig till ämnet och har ett skäl. Vilket gör det?'],
    'Svaret handlar om samma sak och ger ett skäl till: det är ont om plats att sitta.', RADER('I agree. I can never find a place to sit.','I agree. My favourite colour is green.','I disagree, because I’m eleven years old.'))
];

const A3 = [
  V('Vad visar exemplet med cykeln?', 'People help each other.',
    [['Bikes are easy to break.','Varför berättar skribenten om grannen?'],['The village is very quiet.','Det är det första skälet. Vilket skäl kommer precis före exemplet?']],
    ['Vad kommer precis före ”For example”?','Vem lagade cykeln, och hur snabbt?'],
    '”For example” ger ett exempel på meningen före: ”people help each other”.', BY),
  V('Vad säger de som inte håller med skribenten?', 'There isn’t much to do in a village.',
    [['There is too much noise in a village.','Vad säger skribenten om ljudet? Är det ett skäl för eller emot?'],['The people in a village are not friendly.','Vad säger texten om grannarna?']],
    ['Leta efter ”Some people say”. Vad kommer sedan?','”Boring” betyder tråkig. Vad saknas i byn?'],
    '”Some people say that a village is boring.” Det betyder att det inte finns så mycket att göra.', BY),
  T('Skriv ordet som saknas. Det är också en del av kroppen.', 'hand', ['other hand'],
    [['side','Så kan man säga på svenska. På engelska använder man en kroppsdel. Vilken?'],['foot','Rätt idé, en kroppsdel! Men vilken har man fem fingrar på?'],['way','Ordet ska vara en kroppsdel. Vilken?']],
    ['Vad betyder uttrycket på svenska? Man säger det när man visar en annan sida av saken.','På svenska säger man ”å andra sidan”. På engelska står en kroppsdel i stället för ”sida”.'],
    '”On the other hand” betyder ”å andra sidan”. Man visar en annan sida av saken.', 'Uttrycket betyder ”å andra sidan”. Vilken kroppsdel använder man på engelska?', EN('It’s cold in the winter. On the other ___, we can go skating.')),
  V('Vad visar den sista meningen i texten?', 'The writer may change opinion later.',
    [['The writer is eighteen years old now.','”When I’m eighteen” – har det hänt än?'],['The writer wants to move to a city now.','Vad vinner, enligt meningen före?']],
    ['Tycker man alltid likadant hela livet?','”Ask me again” betyder ”fråga mig igen”. Varför skulle svaret kunna bli ett annat?'],
    'Skribenten tycker om byn nu, men vet att åsikten kan ändras. ”May” betyder kanske.', BY),
  N('Åsikten är: ”We need a bigger bike stand.” Vilken mening stöder inte åsikten?', 3,
    [[1,'Fler cyklar än platser, vad behövs då? Stöder det åsikten?'],[2,'Varför hamnar cyklarna vid dörren? Stöder det åsikten?']],
    ['Vilka meningar visar ett problem?','Pröva: ”We need a bigger bike stand, because …” Vilken mening förklarar inget?'],
    'Att cyklar har två hjul är sant, men det visar inte varför skolan behöver ett större cykelställ.', RADER('There are more bikes than places.','Some bikes block the door.','Most bikes have two wheels.')),
  V('Hur har röstens åsikt om robotlärare ändrats?', 'from yes to no',
    [['from no to yes','Vad tyckte rösten ”at first”, alltså först?'],['it’s still the same','Lyssna efter ”but” och ”now”. Vad visar de orden?']],
    ['Vad tyckte rösten först?','”At first” betyder först och ”now” betyder nu. Jämför de två.'],
    'Först tyckte rösten att en robotlärare lät häftigt. Nu vill rösten ha en människa.', LJUD('At first, I thought a robot teacher was a cool idea. But a robot can’t see when you feel sad. Now I think a human teacher is better.')),
  O('Ordna stycket: åsikt, skäl, exempel och sist en uppmaning.', ['For example, my grandma and I laugh all evening when we play.','In my opinion, board games are better than computer games.','So next Friday, turn off the screen and get out the dice.','One reason is that you sit together and talk.'], 'BDAC',
    ['Vilken mening börjar med orden för ”enligt min åsikt”?','”One reason” är ett skäl, och ”For example” är ett exempel på det. ”So” kommer sist.'],
    'Åsikten (B), skälet (D), exemplet (A) och uppmaningen (C).', 'Följ ordningen i frågan. Vilken mening är åsikten, och vilken är skälet?'),
  V('Din kompis säger bara: ”I disagree.” Vad frågar du för att få veta mer?', 'Why do you think so?',
    [['Do you agree or not?','Det vet du redan. Vad vill du veta mer om?'],['Are you really sure?','Då kan kompisen svara bara ”yes”. Vilken fråga ger ett skäl?']],
    ['Vad saknas i kompisens svar?','Vilket frågeord ber om ett skäl?'],
    '”Why” ber om ett skäl. Då kan ni prata vidare om saken.'),
  V('Du vill att rektorn låter biblioteket ha öppet längre. Vilket skäl passar bäst till rektorn?', 'More pupils could read and study there.',
    [['My friends and I get bored on Tuesdays.','Det är ett skäl för er. Vad är viktigt för en rektor?'],['I really like the red sofa in there.','Det är trevligt för dig. Vad är viktigt för hela skolan?']],
    ['Vad bryr sig en rektor om?','Välj ett skäl som gäller många elever, inte bara dig.'],
    'Rektorn tänker på hela skolan. Ett skäl som gäller många elever och skolarbetet passar bäst.')
];

/* ---------- Del 2: Dear … / Hi … ---------- */
const FREJA = TEXT(null,'Hi Freja!',
  'I’m so happy that you can come on Saturday! We’re making pizza at six, and after that we can play games. Can you bring your funny card game?',
  'My new kitten is here, too. Her name is Button, and she sleeps in my shoe!',
  'See you soon,','Wilma');
const SCHACK = TEXT(null,'Dear Mr Lindgren,',
  'My name is Adam Nilsson, and I am in Year 6. I am writing to ask about the chess club on Wednesdays.',
  'Could you please tell me what time it starts? I would also like to know if I need to bring my own board.',
  'Thank you for your help.',
  'Best regards,','Adam Nilsson');
const VASKA = TEXT(null,'Hey dude!',
  'My name is Linnea Berg. I found a black bag at the bus stop yesterday. There was a library card with your name on it in the bag.',
  'I have given the bag to the woman at the library desk. You can collect it there before six o’clock.',
  'Best regards,','Linnea Berg');

const E1 = [
  V('Vem är Freja?', 'Wilma’s friend',
    [['Wilma’s teacher','Skulle man skriva ”Hi” och skämta om en katt till en lärare man inte känner så väl?'],['Wilma’s kitten','Vad heter kattungen? Vem ska komma på lördag?']],
    ['Hur börjar och slutar mejlet?','Vad ska de göra tillsammans på lördag?'],
    'Wilma skriver ”Hi” och ”See you soon”, och de ska baka pizza och spela spel. Det är ett mejl till en kompis.', { ...FREJA, instr:'Läs mejlet och svara på frågan.' }),
  V('Vad vill Wilma att Freja ska ta med sig?', 'a card game',
    [['a pizza','Vad ska de göra klockan sex?'],['a kitten','Var är kattungen redan?']],
    ['Vilken mening är en fråga?','”Bring” betyder ta med. Vad står det efter det ordet?'],
    '”Can you bring your funny card game?” Freja ska ta med sitt kortspel.', { ...FREJA, instr:'Läs mejlet och svara på frågan.' }),
  V('Du skriver till en lärare som du inte känner. Hur börjar du?', 'Dear Ms Khan,',
    [['Hey Khan!','Hur låter det om du säger så till en vuxen du inte känner?'],['Hi there, mate!','”Mate” betyder kompis. Är läraren det?']],
    ['Är det en kompis eller en vuxen du inte känner?','Leta efter en artig hälsning med titel och efternamn.'],
    '”Dear” och ”Ms” med efternamnet är en artig hälsning. ”Ms” används för en kvinna.'),
  T('Så kan ett mejl till en kompis sluta. Skriv ordet som saknas.', 'you', ['ya','you soon','you later','you there'],
    [['me','Vem är det du ska träffa: dig själv eller kompisen?'],['your','Det betyder din. Vad heter ”dig”?'],['soon','Det ordet kan komma sist. Vad kommer direkt efter ”See”?']],
    ['Vad säger man på svenska när man ska träffas igen?','Uttrycket betyder ”vi ses”. På engelska säger man ungefär ”ser dig”.'],
    '”See you!” betyder ”Vi ses!” Det passar till en kompis.', 'Vad heter ”dig” på engelska?', EN('Hi Omar! I’m at the park with Liam. Come and play! See ___!')),
  N('Vilken rad är en avslutning?', 2,
    [[1,'Så börjar man ett mejl. Vilken rad står före ditt namn på slutet?'],[3,'Det är en fråga, mitt i mejlet. Vilken rad står före ditt namn på slutet?']],
    ['Vad skriver man precis före sitt eget namn?','På svenska skriver man till exempel ”Vänliga hälsningar”.'],
    '”Best regards” betyder vänliga hälsningar. Det står på slutet, före namnet.', { instr:'Skriv radens nummer.', ...RADER('Hi Alex!','Best regards,','Can you help me?') }),
  O('Ordna mejlet.', ['See you tomorrow!','Hi Zain!','Do you want to play football after school?','Olle'], 'BCAD',
    ['Vad kommer först i ett mejl?','Hälsning, meddelande, avslutning och namn. Vilken rad är vilken?'],
    'Hälsningen (B), meddelandet (C), avslutningen (A) och namnet (D).', 'Vilken rad är hälsningen? Och var står namnet på den som skriver?'),
  V('Vad vill Vera?', 'to find her scarf',
    [['to buy a scarf','Har Vera redan en halsduk? Vad är problemet?'],['to visit a friend','Vera pratar om kompisens hus. Vad undrar hon över?']],
    ['Vad är det Vera inte kan göra?','”I can’t find” betyder ”jag hittar inte”.'],
    'Vera hittar inte sin blå halsduk och undrar om den är hos kompisen.', LJUD('Hi, it’s Vera. I can’t find my blue scarf. Is it at your house? Please write back!')),
  V('Vilken ämnesrad passar bäst till mejlet?', 'Pizza on Saturday',
    [['Hello again','Vet Freja vad mejlet handlar om då?'],['My homework','Skriver Wilma något om läxor?']],
    ['Vad är det viktigaste i mejlet?','En ämnesrad säger kort vad mejlet handlar om. Vad ska de göra, och när?'],
    '”Pizza on Saturday” säger både vad och när. Då förstår Freja direkt.', { ...FREJA, instr:'Läs mejlet och svara på frågan.' }),
  V('Vilken fråga är artig?', 'Could you help me, please?',
    [['Help me with this now!','Är det en fråga eller en order?'],['You must help me today.','”Must” betyder måste. Hur känns det att få höra det?']],
    ['Vilken mening låter den andra säga ja eller nej?','Leta efter ordet som betyder ”snälla”.'],
    '”Could you …, please?” är en artig fråga. De andra två är order.')
];

const E2 = [
  V('Varför skriver Adam?', 'He has questions about a club.',
    [['He wants to start a new club.','Finns klubben redan? Vad vill Adam veta om den?'],['He can’t come on Wednesday.','Skriver Adam att han är borta? Vad vill han veta?']],
    ['Vad står det efter ”I am writing to”?','”Ask about” betyder fråga om. Vad vill han veta?'],
    'Adam vill veta när schackklubben börjar och om han behöver ett eget bräde.', { ...SCHACK, instr:'Läs mejlet och svara på frågan.' }),
  V('Vilka ord gör Adams fråga artig?', 'Could you please',
    [['what time it starts','Det är vad han vill veta. Hur ber han om det?'],['on Wednesdays','Det är en dag. Hur ber han om hjälp?']],
    ['Leta upp meningen som är en fråga. Hur börjar den?','Vilket ord betyder ”snälla”?'],
    '”Could you please tell me …?” är ett artigt sätt att fråga.', { ...SCHACK, instr:'Läs mejlet och svara på frågan.' }),
  T('Så kan ett formellt mejl sluta. Skriv ordet som saknas.', 'regards', ['wishes'],
    [['regard','Du är nära! En bokstav saknas på slutet.'],['friend','Det passar till en kompis. Vad skriver man till någon man inte känner?'],['hälsningar','Rätt betydelse! Vad heter ordet på engelska?'],['reguards','Du är nära! En bokstav är för mycket. Vilken?']],
    ['Vad skriver man på svenska före sitt namn i ett artigt mejl?','Ordet börjar på r och slutar på -ards.'],
    '”Best regards” betyder vänliga hälsningar. ”Best wishes” går också bra.', 'Vad betyder ”hälsningar” på engelska i ett mejl?', EN('Thank you for your help.','Best ___,','Tilde Holm')),
  N('En av meningarna passar inte i ett formellt mejl. Vilken?', 2,
    [[1,'Är det artigt att tacka? Passar det till någon man inte känner?'],[3,'”I look forward to” betyder ”jag ser fram emot”. Är det artigt?']],
    ['Vilken mening skulle du bara skriva till en kompis?','Leta efter slang och förkortningar.'],
    '”Gotta go” är slang för ”I have to go”. Det passar till en kompis, inte i ett formellt mejl.', RADER('Thank you for your help.','Gotta go now, bye!','I look forward to your answer.')),
  V('Meningen är formell. Hur säger du samma sak till en kompis?', 'Do you want to see a film?',
    [['You are going to see a film.','Är det en fråga? Får kompisen välja?'],['I would like to see your film.','Vems film handlar det om? Vad frågar den formella meningen?']],
    ['Vad vill personen fråga om?','”Would like to” är ett artigt sätt att säga ”want to”.'],
    '”Do you want to …?” är vardagligt. ”I am writing to ask if you would like to …” är formellt. Båda är en inbjudan till en film.', EN('I am writing to ask if you would like to see a film with me.')),
  O('Ordna det formella mejlet.', ['Thank you for your help.','Dear Ms Olsen,','Could you please open it for me?','I left my jacket in the music room yesterday.'], 'BDCA',
    ['Vilken rad är hälsningen, och vilken passar på slutet?','I frågan står ”it”. Vilken sak måste redan vara nämnd då?'],
    'Hälsningen (B), problemet (D), frågan (C) och tacket (A). ”It” är musikrummet.', 'Berätta vad som har hänt innan du ber om hjälp. Vilken rad gör det?'),
  V('Vad behöver Adam ta med sig till schackklubben?', 'nothing',
    [['his own board','Vad säger Mr Lindgren att klubben har?'],['some money','Säger rösten något om vad det kostar?']],
    ['Vad har klubben till alla?','”Just bring yourself” betyder ”ta bara med dig själv”.'],
    'Klubben har bräden till alla. Adam behöver bara komma dit själv.', LJUD('Hello Adam. The chess club starts at half past three. We have boards for everyone, so just bring yourself. Best regards, Mr Lindgren.')),
  T('I formella mejl skriver man ofta ut hela orden. Skriv ”I’d like” utan förkortning, med tre ord.', 'I would like', ['I would like to'],
    [['i had like','”I’d” kan betyda det ibland. Men här är det en artig önskan. Vilket ord är det då?'],['i want','Det betyder nästan samma sak. Men vad är ”’d” en förkortning av?'],['i did like','Det betyder att jag tyckte om. Vilket ord blir ”’d” i en artig önskan?'],['i will like','”Will” förkortas ”’ll”. Vilket ord förkortas ”’d”?'],['would like','Du är nära! Vem är det som vill något? Skriv alla tre orden.']],
    ['Vilket ord är gömt i ”’d”?','Ordet börjar på w och slutar på d. Samma ord finns i den artiga frågan ”W____ you like some tea?”'],
    '”I’d like” är en förkortning av ”I would like”. Det är ett artigt sätt att säga ”I want”.', 'Vilket ord på w är ”’d” en förkortning av?', { ...EN('I’d like to join the club.'), instr:'Skriv tre ord på engelska.' }),
  V('Vilken ämnesrad passar till Adams mejl?', 'Question about the chess club',
    [['Hi, it’s me again, Adam!','Har Adam skrivit förut? Vet Mr Lindgren vad mejlet handlar om?'],['Please read this right now','Säger raden vad mejlet handlar om? Hur känns den att få?']],
    ['Vad behöver Mr Lindgren veta innan han öppnar mejlet?','Ämnesraden ska vara kort och tydlig och säga vad det gäller.'],
    'Raden säger precis vad mejlet gäller: en fråga om schackklubben.', { ...SCHACK, instr:'Läs mejlet och svara på frågan.' })
];

const E3 = [
  V('Linnea känner inte personen som har tappat väskan. Vad i mejlet behöver ändras?', 'the greeting',
    [['the ending','Passar ”Best regards” till någon man inte känner?'],['the information','Får personen veta var väskan är och när den går att hämta?']],
    ['Vilken del låter som om de är kompisar?','”Dude” är slang. I vilken del av mejlet står det?'],
    '”Hey dude!” är för vardagligt till en okänd person. Resten av mejlet är tydligt och artigt.', { ...VASKA, instr:'Läs mejlet och svara på frågan.' }),
  V('Vad behöver personen göra för att få tillbaka väskan?', 'go to the library',
    [['go to the bus stop','Där hittades väskan. Var är den nu?'],['meet Linnea at six','Vad betyder ”before six o’clock” här? Vem har väskan nu?']],
    ['Var är väskan nu?','”Collect” betyder hämta. Vad syftar ”there” på?'],
    'Väskan finns i bibliotekets disk. Personen kan hämta den där före klockan sex.', { ...VASKA, instr:'Läs mejlet och svara på frågan.' }),
  T('Du vet inte vad personen heter. Skriv ordet som saknas i den formella hälsningen.', 'Madam', [],
    [['miss','Det används ibland i skolan. I den här hälsningen står ett annat ord. Vilket?'],['mr','Det används med ett efternamn, till en man. Vad står bredvid ”Sir”?'],['mrs','Det används med ett efternamn. Vilket ord kan stå utan namn?'],['madame','Så skriver man på franska. Hur skriver man på engelska?'],['lady','Rätt idé, men hälsningen har ett annat ord. Det börjar på m.']],
    ['”Sir” är för en man. Vilket artigt ord finns för en kvinna?','Ordet har fem bokstäver och börjar på m. Läs gärna förklaringen i början av delen.'],
    '”Dear Sir or Madam” passar när du inte vet vem som läser mejlet.', 'Vilket artigt ord för en kvinna börjar på m?', EN('Dear Sir or ___,')),
  V('Du beställde en mössa men fick fel färg. Vilken mening är både tydlig och artig?', 'I ordered a blue hat, but I got a red one.',
    [['You always send the wrong things to people!','Vet du att det är så? Får affären veta vad som är fel?'],['There is something wrong with my order.','Den är artig. Men får affären veta vad som är fel?']],
    ['Vad behöver affären veta för att kunna hjälpa dig?','Säg vad du beställde och vad du fick, utan att skälla.'],
    'Meningen berättar exakt vad som är fel, utan att vara otrevlig.'),
  O('Ordna mejlet till affären.', ['Could you please send me a blue one?','I ordered a blue hat from your shop last week.','Thank you for your help.','Unfortunately, the hat that came was red.'], 'BDAC',
    ['Vad måste affären veta först?','”Unfortunately” betyder tyvärr. Vad har gått fel, och vad vill du att de gör?'],
    'Vad du beställde (B), vad som blev fel (D), vad du vill (A) och ett tack (C).', 'Börja med beställningen. Vad hände sedan, och vad ber du om?'),
  V('Vilket svar passar till Ellens kompis?', 'Oh no! Just tell her. She’ll understand!',
    [['Dear Sir, thank you for your letter.','Är det en kompis som skriver? Får kompisen hjälp?'],['I would like to order a new cup, please.','Vem skriver man så till? Vad vill kompisen ha hjälp med?']],
    ['Vem har skrivit, och vad vill personen ha: hjälp, en vara eller information?','Ett svar till en kompis är vardagligt och handlar om problemet.'],
    'Det är en kompis som vill ha råd. Då passar ett vardagligt och snällt svar.', LJUD('Hi Ellen! Guess what? I broke my grandma’s favourite cup. I need to tell her, but how? Please help! Love, Alma.')),
  N('På vilken rad passar hälsningen och avslutningen ihop?', 2,
    [[1,'Hälsningen är formell. Är ”See ya!” det?'],[3,'”Yours sincerely” är mycket formellt. Är ”Hey!” det?']],
    ['Vilka av orden är formella, och vilka är vardagliga?','Början och slutet ska ha samma ton.'],
    '”Dear Ms Wood” och ”Best regards” är båda formella. På de andra raderna blandas tonen.', { instr:'Skriv radens nummer.', ...RADER('Dear Ms Wood, … See ya!','Dear Ms Wood, … Best regards,','Hey! … Yours sincerely,') }),
  V('Mejlet är artigt, men något viktigt saknas. Vad?', 'what Sigge needs help with',
    [['who the email is for','Titta på den första raden. Står det ett namn?'],['when Sigge needs help','Vilket tidsord finns i frågan?']],
    ['Kan Mr Holm förbereda sig? Vad vet han, och vad vet han inte?','Leta efter vem, när och vad. Vilken av dem får man inte veta?'],
    'Sigge skriver bara ”it”. Mr Holm vet inte vad det är. Ett bra mejl är både artigt och tydligt.', { ...EN('Dear Mr Holm,','Could you please help me with it tomorrow?','Best regards,','Sigge Ek, Year 6'), instr:'Läs mejlet och svara på frågan.' }),
  V('Varför använder man hela meningar i ett mejl till någon man inte känner?', 'Då blir det tydligt och artigt.',
    [['Då blir mejlet så långt som möjligt.','Är det längden som är viktig för den som läser?'],['Då låter det som ett samtal.','Låter korta svar eller hela meningar mest som ett samtal?']],
    ['Vad vet en okänd person om dig?','Vad behöver läsaren för att förstå och känna sig respekterad?'],
    'Den som inte känner dig kan inte gissa vad du menar. Hela meningar gör mejlet tydligt och artigt.', { ...SV })
];

omrade({ arskurs:'6', amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak6-opinions', spar:1, uppgift:A1[2] },
    { del:'engelska-ak6-email', spar:1, uppgift:E1[2] },
    { del:'engelska-ak6-opinions', spar:1, uppgift:A1[3] },
    { del:'engelska-ak6-email', spar:2, uppgift:E2[3] },
    { del:'engelska-ak6-opinions', spar:2, uppgift:A2[5] },
    { del:'engelska-ak6-email', spar:2, uppgift:E2[2] },
    { del:'engelska-ak6-opinions', spar:3, uppgift:A3[4] },
    { del:'engelska-ak6-email', spar:3, uppgift:E3[3] }
  ],
  delar:{
'engelska-ak6-opinions': {
  titel:'I think … because …',
  forklaring:[
    'En [[opinion]] är en åsikt, det du tycker. Säg vad du tycker med ”[[I think]] …” och varför med ”[[because]] …”: ”I think trains are great because you can read on them.”',
    'Håller du med någon säger du ”I [[agree]]”. Håller du inte med säger du ”I [[disagree]]” eller ”I don’t agree”. ”Agree” är ett verb, så det heter inte ”I am agree”.',
    'Du kan vara vänlig fast ni tycker olika: ”[[I see your point]], but …” eller ”That’s true, but …”. Prata om idén, inte om personen.',
    'Fråga gärna: ”What do you think?” Ett bra skäl förklarar varför, och ett exempel gör det tydligare: ”For example, …” Vill du visa en annan sida av saken kan du säga ”On the other hand, …”.'
  ],
  exempel:{ titel:'Exempel: Säg din åsikt', steg:[
    'Frågan är: ”Is it better to travel by train or by car?”',
    'Åsikten: ”I think it’s better to travel by train.”',
    'Skälet: ”… because you can walk around.”',
    'Ett exempel: ”For example, you can go and buy a sandwich.”',
    'Bjud in den andra: ”What do you think?”'] },
  ord:{
    'opinion':'Åsikt, det någon tycker.',
    'i think':'Jag tycker eller jag tror.',
    'because':'Eftersom, därför att.',
    'agree':'Hålla med.',
    'disagree':'Inte hålla med.',
    'i see your point':'Jag förstår hur du menar.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'en',
    uppgift:'Vad är bäst: att bo på en båt eller i ett träd? Skriv din åsikt på engelska med 5–8 meningar. Ge minst två skäl.',
    checklista:['Har du skrivit 5–8 meningar?','Säger du vad du tycker, till exempel med ”I think” eller ”In my opinion”?','Har du minst två skäl, och är minst ett med ”because”?','Har du en mening som avslutar texten?'],
    exempel:'I think it’s better to live on a boat, because …',
    modell:{
      1:'I think it’s better to live on a boat, because you can travel. You can swim every day. I also like fish. A tree is too high for me. So I choose the boat.',
      2:'In my opinion, it’s better to live in a tree. First of all, it’s fun because you can climb every day. Secondly, you can see very far. For example, you can see when your friends are coming. A boat is nice, but it moves all the time. So for me, the tree is the best home.',
      3:'I think a boat is a better home than a tree, because you never have to say goodbye to it. When you go on holiday, your bed comes with you. Another reason is that you meet new people. For example, you can have breakfast with a new neighbour in every town. Some people say that a boat is too small, and I see their point. On the other hand, you only need one good chair if the whole sea is your garden. That’s why I choose the boat.'
    }
  }
},
'engelska-ak6-email': {
  titel:'Dear … / Hi …',
  forklaring:[
    'Tänk först på vem som ska läsa mejlet. Till en vuxen som du inte känner skriver du [[formellt|formal]]. Till en kompis skriver du [[vardagligt|informal]].',
    'Formellt: ”[[Dear]] Ms Lee,” – hela meningar – ”Could you please …?” – ”[[Best regards]],” och ditt namn. Vet du inte vad personen heter kan du skriva ”Dear Sir or Madam,”.',
    'Vardagligt: ”Hi Leo!” – korta meningar – ”Can you …?” – ”See you!”',
    'Ett mejl har en [[ämnesrad]], en hälsning, ett meddelande, en avslutning och ett namn. I formella mejl skriver man ofta ut hela orden: ”I am” i stället för ”I’m”, och ”I would like” i stället för ”I’d like”.'
  ],
  exempel:{ titel:'Exempel: Samma fråga till två personer', steg:[
    'Du undrar när simhallen öppnar.',
    'Till en kompis: ”Hi Leo! When does the pool open? See you!”',
    'Till simhallen: ”Dear Sir or Madam, Could you please tell me when the pool opens? Best regards,” och sedan namnet.',
    'Frågan är densamma, men orden passar läsaren.'] },
  ord:{
    'formal':'Formal: artigt och tydligt, till exempel till en vuxen du inte känner.',
    'informal':'Informal: vardagligt, till exempel till en kompis.',
    'dear':'Kära eller bästa. En artig hälsning i början.',
    'best regards':'Vänliga hälsningar.',
    'ämnesrad':'Raden som säger vad mejlet handlar om. På engelska: subject.'
  },
  antal:8,
  spar:{ 1:E1, 2:E2, 3:E3 },
  skriv:{ lang:'en',
    uppgift:'En påhittad person vill börja i en klubb, till exempel en trolleriklubb. Skriv personens mejl på engelska till ledaren, som personen inte känner. Skriv 5–8 meningar. Hälsningen och namnet räknas inte.',
    checklista:['Har du skrivit 5–8 meningar?','Finns det en formell hälsning och en formell avslutning?','Har du berättat vem som skriver och varför?','Har du med minst en artig fråga med ”Could you please …”?','Har du använt ett påhittat namn?'],
    exempel:'Dear Ms Star,\n\nMy name is Max Magic, and I am …',
    modell:{
      1:'Dear Ms Star,\n\nMy name is Max Magic. I am twelve years old. I would like to join the magic club. Could you please tell me when it starts? Thank you for your help.\n\nBest regards,\nMax Magic',
      2:'Dear Mr Forest,\n\nMy name is Tilly Green, and I am in Year 6. I am writing to ask about the insect club. I would like to join, because I love beetles. Could you please tell me which day you meet? I would also like to know if I need any special clothes. Thank you for your help.\n\nBest regards,\nTilly Green',
      3:'Dear Sir or Madam,\n\nMy name is Otto Bang, and I am eleven years old. I am writing because I saw your poster about the drum club at the library. I have never played the drums before, but I practise on my grandma’s pots. Could you please tell me if the club is for beginners, too? I would also like to know how long the lessons are. My neighbours hope that you have a room for me, and so do I. Thank you very much for your help.\n\nBest regards,\nOtto Bang'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 6) === */
/* Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan på svenska, alternativen på engelska. SV: även alternativen på svenska. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', optLang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): eleven skriver ett kort svar på engelska */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ordet som saknas, på engelska.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning, [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCD'[i]}. ${r}`), 'en'), hints, solution, diagnose: raw => String(raw).trim() ? fel : null }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en menings nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv meningens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
/* Lästexten och under den numrerade meningar */
const MED = (text, ...r) => ({ figure: text.figure + RADER(...r).figure });
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });
const TEXT = (rubrik, ...stycken) => ({ instr:'Läs texten och svara på frågan.', figure: FIG.lastext(rubrik, stycken, 'en') });

/* ---------- Del 1: Yesterday (dåtid) ---------- */
const DAT = { instr:'Skriv ett ord på engelska.' };
const TISDAG = TEXT('A strange Tuesday',
  'Yesterday was a strange day. My alarm clock stopped at four o’clock in the morning, so I woke up too late. I put on two different socks and ran to the bus.',
  'At school I opened my bag and found my cat’s food. My lunch was still at home! My friend Sixten gave me half of his sandwich, and we laughed all afternoon.',
  'When I came home, the cat sat next to my empty lunch box. She looked very happy.');

const Y1 = [
  V('Vilket ord passar i luckan?', 'played',
    [['play','Det är nutid. Vilket ord i meningen visar att det redan har hänt?'],['plays','Det är nutid, med ”he” eller ”she”. Vilket ord visar att det redan har hänt?']],
    ['Vad betyder ”yesterday”?','I dåtid får de flesta verb ändelsen -ed.'],
    '”Yesterday” betyder igår. Då ska verbet stå i dåtid: ”played”.', EN('Yesterday we ___ football in the park.')),
  T('Skriv verbet i parentesen i dåtid.', 'watched', [],
    [['watch','Det är nutid. Vilken ändelse visar att det hände igår kväll?'],['watches','Det är nutid med ”he” eller ”she”. Vilken ändelse visar dåtid?'],['watchd','Du är nära! En vokal saknas i ändelsen.'],['was watching','Så säger man om något som pågick. Här räcker det med ett ord. Vilket?']],
    ['När hände det?','De flesta verb får -ed i dåtid.'],
    '”Last night” betyder igår kväll. ”Watch” får -ed: ”watched”.', 'Verbet ska få ändelsen för dåtid. Vilken är den?', { ...EN('Last night I ___ a film about whales. (watch)'), ...DAT }),
  T('Skriv verbet i parentesen i dåtid.', 'danced', [],
    [['danceed','Du är nära! Verbet slutar redan på e. Vad räcker det att lägga till?'],['dance','Det är nutid. Vad lägger du till i dåtid?'],['dancd','Du är nära! Behåll e före d.']],
    ['Vilken bokstav slutar ”dance” på?','När verbet redan slutar på e behövs bara en bokstav till.'],
    '”Dance” slutar på e. Då lägger du bara till -d: ”danced”.', 'Verbet slutar på e. Vilken bokstav behöver du lägga till?', { ...EN('We ___ all evening at the party last Saturday. (dance)'), ...DAT }),
  V('Vilket ord passar i luckan?', 'went',
    [['goed','Bra tänkt med -ed, men ”go” har en egen form i dåtid. Vilken?'],['go','Det är nutid. När var resan?']],
    ['När hände det?','Några vanliga verb får inte -ed. ”Go” byter till ett helt annat ord.'],
    '”Went” är dåtid av ”go”. Den formen får man lära sig utantill.', EN('Last summer we ___ to Norway by train.')),
  V('Vilket ord passar i luckan?', 'was',
    [['were','Det passar till ”you”, ”we” och ”they”. Vilket ord står före luckan?'],['is','Det är nutid. Vilket ord visar när det var?']],
    ['Är det nu eller igår?','Titta på ordet före luckan. Är det en sak eller flera? I dåtid finns två former att välja mellan.'],
    '”Was” är dåtid av ”is”: ”It was very cold yesterday.”', EN('It ___ very cold yesterday.')),
  N('Vilken mening berättar om något som redan har hänt?', 2,
    [[1,'”Every day” visar en vana. Vilken mening har ett verb med -ed?'],[3,'”Now” betyder nu. Vilken mening har ett verb med -ed?']],
    ['Titta på verben. Vilket har en ändelse för dåtid?','”Walk” är nutid. Hur ser det ut i dåtid?'],
    '”Walked” är dåtid. ”This morning” betyder i morse.', RADER('I walk to school every day.','I walked to school this morning.','I am walking to school now.')),
  V('Vilket tidsord passar i luckan?', 'yesterday',
    [['tomorrow','Det betyder i morgon. Har det hänt då? Titta på verbet.'],['next week','Det betyder nästa vecka. Har det hänt då? Titta på verbet.']],
    ['Är ”cleaned” nutid eller dåtid?','Välj tiden som redan har varit.'],
    '”Cleaned” är dåtid, så städningen har redan hänt: ”yesterday”, igår.', EN('I cleaned my room ___.')),
  V('Vad gjorde de i söndags?', 'They made some food.',
    [['They watched a film.','Säger rösten något om en film? Vilket verb hör du först efter ”we”?'],['They went to a shop.','Vart åkte personen? Var det en affär?']],
    ['Vilka två verb hör du efter ”we”?','”Cooked” är dåtid av ”cook”. Vad gör man då?'],
    '”We cooked soup” betyder att de lagade soppa. ”Made” är dåtid av ”make”.', LJUD('I visited my uncle on Sunday. We cooked soup and played cards.')),
  T('Välj ett ord i rutan och skriv det.', 'saw', [],
    [['made','Det betyder gjorde eller lagade. Vad gör man genom ett fönster?'],['had','Det betyder hade. Vad gör man genom ett fönster?'],['see','Rätt verb, men det är nutid. Vilket ord i rutan är dåtid?']],
    ['Vad gör man med ögonen?','Verbet är ”see”. Vilket av orden i rutan är dåtid av det?'],
    '”Saw” är dåtid av ”see” och betyder såg.', 'Välj ett av de tre orden. Vilket hör ihop med ögonen?', EN('had – made – saw','I looked out of the window and ___ a fox in the snow.'))
];

const Y2 = [
  T('Skriv verbet i parentesen i dåtid.', 'stopped', [],
    [['stoped','Du är nära! Vokalen är kort. Vad händer med p?'],['stop','Det är nutid. Vad lägger du till i dåtid?'],['stoppt','Ändelsen låter som t, men den stavas med två andra bokstäver. Vilka?'],['stopt','Ändelsen låter som t, men den stavas med två andra bokstäver. Vilka?']],
    ['Vad gör du med den sista bokstaven i ett kort verb med en ensam vokal?','Jämför med ”plan – planned”. Gör likadant här.'],
    '”Stop” är kort och slutar på en vokal och en konsonant. Då dubblas konsonanten: ”stopped”.', 'Tänk på ”plan – planned”. Hur blir det här verbet?', { ...EN('The bus ___ outside the school at ten yesterday. (stop)'), ...DAT }),
  T('Skriv verbet i parentesen i dåtid.', 'studied', [],
    [['studyed','Du är nära! Vad händer med y när bokstaven före är en konsonant?'],['studyd','Du är nära! Vad händer med y när bokstaven före är en konsonant?'],['study','Det är nutid. Hur blir det i dåtid?'],['studies','Det är nutid med ”he” eller ”she”. Vad blir ändelsen i dåtid?'],['studid','Du är nära! En vokal saknas i ändelsen.']],
    ['Vilken bokstav slutar verbet på, och vad står före den?','Tänk på ”carry – carried”. Gör likadant här.'],
    'Före y står d, en konsonant. Då byts y mot i, och ändelsen blir -ied: ”studied”.', 'Tänk på ”carry – carried”. Hur blir det här verbet?', { ...EN('Milla ___ the map for an hour before the trip last week. (study)'), ...DAT }),
  V('Vad åt berättaren till lunch?', 'half a sandwich',
    [['the cat’s food','Maten fanns i väskan. Men vad gav Sixten bort?'],['nothing at all','Vad gjorde Sixten när lunchen var kvar hemma?']],
    ['Vad låg i väskan, och vad gjorde Sixten då?','”Gave” är dåtid av ”give”, att ge.'],
    '”My friend Sixten gave me half of his sandwich.” Sixten delade med sig av sin smörgås.', TISDAG),
  V('I vilken rad är alla verb i dåtid?', 'came – made – took',
    [['came – make – took','Två stämmer. Vad är dåtid av ”make”?'],['come – made – took','Två stämmer. Vad är dåtid av ”come”?']],
    ['Vad heter komma, göra och ta i dåtid?','Säg ”Yesterday I …” före varje verb. Vilket låter fel?'],
    'Come blir ”came”, make blir ”made” och take blir ”took”.'),
  N('I vilken mening är verbet fel?', 2,
    [[1,'”Bought” är dåtid av ”buy”. Vilket av de andra verben har fått en ändelse det inte ska ha?'],[3,'”Ate” är dåtid av ”eat”. Vilket av de andra verben har fått en ändelse det inte ska ha?']],
    ['Vilka av verben har en egen form i dåtid?','Alla tre är oregelbundna. Då passar inte -ed.'],
    '”Take” har en egen form: ”took”. Rätt mening är ”She took the last apple”.', RADER('We bought three apples.','She taked the last apple.','He ate it in the garden.')),
  V('Vilket ord passar i luckan?', 'were',
    [['was','Det passar till ”I”, ”he”, ”she” och ”it”. Hur många är ”my friends”?'],['are','Det är nutid. När var de på bio?']],
    ['Är det en eller flera personer, och när var det?','Byt ut ”my friends” mot ”they”. Vilken form av ”be” passar då i dåtid?'],
    '”My friends” är flera, alltså ”they”. I dåtid blir det ”were”.', EN('My friends ___ at the cinema last Friday.')),
  T('Ett verb i texten har fel form. Skriv det så som det ska vara.', 'swam', [],
    [['swimmed','Det är ordet som är fel. Verbet får inte -ed. Vilken vokal ändras?'],['swimed','”Swim” får inte -ed. Vilken vokal ändras?'],['swim','Det är nutid. Vilken vokal ändras i dåtid?'],['swum','Du är nära! Den formen behöver ”has” eller ”have”. Vilken form kan stå ensam?'],['were','Det verbet handlar om ”they”. Vad gör Ebba i den första meningen?']],
    ['Vilket av verben har fått -ed fast det inte ska ha det?','Tänk på ”sing – sang”. Gör likadant här.'],
    '”Swim” har en egen form i dåtid: ”swam”. Vokalen ändras, som i ”sing – sang”.', 'Vad gör Ebba i texten? Tänk på ”sing – sang”.', { ...EN('Last week Ebba swimmed across the lake. Her parents were in a boat next to her.'), instr:'Skriv ett ord på engelska.' }),
  O('Ordna berättelsen om brödet.', ['After an hour, the bread smelled wonderful.','First, I mixed flour, water and salt.','Then I put it all in the oven.','At last, we ate it with butter.'], 'BCAD',
    ['Vad gör man först när man bakar?','Leta efter tidsorden: first, then, after an hour, at last.'],
    'Blanda (B), in i ugnen (C), det doftar (A) och de äter (D). ”Put” ser likadant ut i nutid och dåtid.', 'Vilken mening börjar med ordet för ”först”? Vad händer sedan med degen?'),
  V('Vad åt de igår?', 'fish',
    [['soup','Vilken dag åt de soppa?'],['pasta','Vilket tidsord hör ihop med pasta?']],
    ['Vilka tre maträtter hör du, och vilken dag hör till varje?','”Had” är dåtid av ”have”. Lyssna efter ordet för igår.'],
    '”Yesterday we had fish.” Pasta äter de i dag, och soppa åt de i måndags.', LJUD('Today we’re having pasta. Yesterday we had fish, and on Monday we had soup.'))
];

const Y3 = [
  N('Hur många verb i texten har fått ändelsen -ed?', 4,
    [[3,'Du är nära! Räkna ett stycke i taget. Är det sista stycket med?'],[5,'Räkna bara verb som slutar på -ed. Är något av dina verb oregelbundet?'],[2,'Det finns fler. Titta i alla tre styckena.']],
    ['I vilka stycken finns verb som slutar på -ed?','Det första stycket har ett, och det sista har ett. Hur många finns i det i mitten?'],
    'De är ”stopped”, ”opened”, ”laughed” och ”looked”. De andra verben är oregelbundna, till exempel ”woke”, ”ran” och ”gave”.', { ...TISDAG, instr:'Läs texten. Skriv svaret som ett tal.' }),
  V('Vem åt troligen upp berättarens lunch?', 'the cat',
    [['Sixten','Var var lunchen, och var var Sixten?'],['the bus driver','Var var lunchen? Vem var hemma?']],
    ['Var var lunchen hela dagen?','Vem satt bredvid lådan, och hur såg den ut?'],
    'Lunchen var hemma. Lådan var tom, och katten satt bredvid och såg mycket nöjd ut.', TISDAG),
  V('Vilket verb ser likadant ut i nutid och dåtid?', 'put',
    [['run','Vad heter sprang på engelska? Titta på vokalen.'],['give','Vad heter gav på engelska? Titta på vokalen.']],
    ['Säg ”Yesterday I …” före varje verb. Behöver det ändras?','”Run” och ”give” byter vokal. Vilket är kvar?'],
    '”Put” är likadant: ”I put it here every day” och ”I put it here yesterday”. Run blir ”ran” och give blir ”gave”.'),
  V('Varför skriver man ”planned” med två n men ”cleaned” med ett?', '”Plan” har bara en vokal före n.',
    [['”Clean” har fler bokstäver än ”plan”.','Pröva med ”help”. Det har också fyra bokstäver men blir ”helped”. Vad är det som bestämmer?'],['”Clean” slutar inte på en konsonant.','Vilken bokstav slutar ordet på? Är den en konsonant?']],
    ['Vad står före n i de två verben?','Räkna vokalerna: a i det ena och ea i det andra.'],
    'I ”plan” står en ensam, kort vokal före n. Då dubblas n. I ”clean” står två vokaler, och då räcker ett n.', { ...SV }),
  T('Skriv de två verben i dåtid, med ett kommatecken mellan.', 'got, made', ['got made','got,made','got and made','got - made'],
    [['getted, maked','Båda verben har egna former utan -ed. Vad heter gick upp och gjorde?'],['get, make','Det är nutid. Vad blir verben i dåtid?'],['got, maked','Det första stämmer! ”Make” har en egen form. Vilken?'],['get, made','Det andra stämmer! Vad är dåtid av ”get”?']],
    ['Vilka verb står i parenteserna? Får de -ed?','Båda är oregelbundna. Det första byter vokal, och i det andra byts k mot d.'],
    'Get blir ”got” och make blir ”made”: ”Yesterday I got up at six and made breakfast.”', 'Skriv båda verben i samma ordning som i meningen. Vilken form har de i dåtid?', { ...EN('Yesterday I ___ up at six and ___ breakfast. (get, make)'), instr:'Skriv två ord på engelska.' }),
  N('Vilken mening berättar om en vana, något som händer om och om igen?', 2,
    [[1,'”Made” är dåtid, och det gäller en enda söndag. Vilken mening har verbet i nutid?'],[3,'”Went” är dåtid, och det gäller en enda söndag. Vilken mening har verbet i nutid?']],
    ['Vilket av verben står i nutid?','Jämför ”on Sunday” och ”on Sundays”. Vad gör det sista s:et?'],
    '”Makes” är nutid, och ”on Sundays” betyder på söndagar. Pappan brukar baka pannkakor då.', RADER('Dad made pancakes on Sunday.','Dad makes pancakes on Sundays.','Dad went out on Sunday.')),
  V('”Read” stavas likadant i nutid och dåtid. Vilka ord visar att det är dåtid här?', 'last year',
    [['this book','Orden säger vad någon läste. Vilka ord säger när?'],['two times','Orden säger hur många gånger. Vilka ord säger när?']],
    ['Vilka ord i meningen berättar när?','”Last” betyder förra.'],
    '”Last year” betyder förra året. Därför är ”read” dåtid här. Då uttalas det som ”red”.', EN('I read this book two times last year.')),
  V('Vem gick ut med hunden igår?', 'the brother',
    [['the speaker','Vad gjorde den som pratar igår?'],['the dentist','Det är tandläkaren. Vem gick ut med hunden medan rösten var där?']],
    ['Vem brukar gå ut med hunden, och vad var annorlunda igår?','”Walk” är nutid och ”walked” är dåtid. Vem hör ihop med ”walked”?'],
    'Rösten brukar gå ut med hunden, men igår var rösten hos tandläkaren. Då gjorde brodern det.', LJUD('I walk the dog every day. But yesterday my brother walked her, because I was at the dentist.')),
  V('Ändra meningen till dåtid. Vilken är rätt?', 'I opened the door and saw a box.',
    [['I opened the door and see a box.','Det första verbet stämmer. Vad är dåtid av ”see”?'],['I open the door and saw a box.','Det andra verbet stämmer. Vad är dåtid av ”open”?']],
    ['Hur många verb finns i meningen?','Båda verben behöver ändras. Det ena får -ed, det andra har en egen form.'],
    'Hela meningen ska vara i samma tid: ”opened” och ”saw”.', EN('I open the door and see a box.'))
];

/* ---------- Del 2: Do, does, did ---------- */
const DYKARE = TEXT('An interview with a diver',
  'Reporter: Do you work every day?',
  'Tova: No, I don’t. I only dive when the sea is calm.',
  'Reporter: Did you see anything exciting last week?',
  'Tova: Yes, I did! I saw an old anchor on the sand. A small fish lived under it.',
  'Reporter: Does your dog dive, too?',
  'Tova: No, he doesn’t. He waits in the boat and sleeps on my towel. He thinks the sea is too wet.');

const D1 = [
  V('Vilket ord passar i luckan?', 'Do',
    [['Does','Det passar till ”he”, ”she” och ”it”. Vilket ord står efter luckan?'],['Are','Meningen har redan ett verb, ”like”. Vilket hjälpord behöver det?']],
    ['Vilket ord står efter luckan: ”you” eller ”she”?','Till I, you, we och they använder man samma hjälpord.'],
    '”Do you like fish?” Till ”you” passar ”do”.', EN('___ you like fish?')),
  V('Vilket ord passar i luckan?', 'Does',
    [['Do','Det passar till ”I”, ”you”, ”we” och ”they”. Vem handlar frågan om?'],['Is','Meningen har redan ett verb, ”play”. Vilket hjälpord behöver det?']],
    ['Vem handlar frågan om?','Till he, she och it får hjälpordet en ändelse.'],
    '”Does she play the piano?” Till ”she” passar ”does”.', EN('___ she play the piano?')),
  T('Du tycker inte om regn. Skriv ordet som saknas.', 'don’t', ['do not'],
    [['not','Du är nära! Det behövs ett hjälpord också. Vilket passar till ”I”?'],['doesn’t','Det passar till ”he” och ”she”. Vad passar till ”I”?'],['no','Det betyder nej eller ingen. Vad betyder ”inte” före ett verb?'],['dont','Rätt ord! Det saknas bara ett litet tecken. Var ska det stå?'],['didn’t','Det är dåtid: tyckte inte om. Vad blir det i nutid?']],
    ['Hur säger man ”gillar inte” på engelska?','Du behöver ”do” och ”not”. De kan skrivas ihop.'],
    '”I don’t like rain.” ”Don’t” är en förkortning av ”do not”.', 'Vilket ord betyder ”inte” tillsammans med ”I” och ett verb?', EN('I ___ like rain. I like snow.')),
  V('Vilket ord passar i luckan?', 'Did',
    [['Do','Det är nutid. Vilka ord i meningen berättar när?'],['Does','Det är nutid, med ”he” eller ”she”. Vilka ord berättar när?']],
    ['Vad betyder ”last night”?','I dåtid använder man samma hjälpord till alla personer.'],
    '”Last night” är i natt som var. I dåtid blir det ”did”: ”Did you sleep well last night?”', EN('___ you sleep well last night?')),
  V('Någon frågar: ”Do you play chess?” Vilket kort svar är rätt?', 'Yes, I do.',
    [['Yes, I am.','Det passar till frågor med ”Are you”. Vilket ord börjar frågan med?'],['Yes, I play.','Man brukar ta samma hjälpord som i frågan. Vilket är det?']],
    ['Vilket ord börjar frågan med?','Använd samma hjälpord i svaret.'],
    'Frågan börjar med ”Do”, och då svarar man ”Yes, I do” eller ”No, I don’t”.'),
  T('Kusinen äter inte kött. Skriv ordet som saknas.', 'doesn’t', ['does not'],
    [['don’t','Det passar till ”I” och ”they”. Vad passar till ”he”?'],['not','Du är nära! Det behövs ett hjälpord också. Vilket passar till ”he”?'],['doesnt','Rätt ord! Det saknas bara ett litet tecken. Var ska det stå?'],['isn’t','Meningen har redan ett verb, ”eat”. Vilket hjälpord behöver det?'],['didn’t','Det är dåtid: åt inte. Vad blir det i nutid?']],
    ['Vem handlar meningen om? Byt ut ”my cousin” mot ”he”.','Du behöver ”does” och ”not”. De kan skrivas ihop.'],
    '”My cousin” är en person, här ”he”. Då blir det ”doesn’t”, som är en förkortning av ”does not”.', 'Vilket ord betyder ”inte” tillsammans med ”he” och ett verb?', EN('My cousin is a vegetarian. He ___ eat meat.')),
  O('Ordna orden till en fråga. Frågan börjar med stor bokstav.', ['he','Where','live','does'], 'BDAC',
    ['Vilket ord är frågeordet?','Efter frågeordet kommer hjälpordet, sedan personen och sist verbet.'],
    '”Where does he live?” Frågeord, hjälpord, person, verb.', 'Börja med frågeordet. Var står ”does” i en fråga?'),
  V('Vem spelar tennis?', 'the brother',
    [['the sister','Hör du ”doesn’t” eller ”does” om systern?'],['the speaker','Vad säger rösten om sig själv?']],
    ['Vilka tre personer hör du om?','”Doesn’t” betyder att någon inte gör det. Vem är då kvar?'],
    'Systern spelar inte, och inte rösten heller. ”My brother does” betyder att brodern gör det.', LJUD('My sister doesn’t play tennis, but my brother does. I don’t play any sports.')),
  N('Vilken fråga handlar om något som redan har hänt?', 2,
    [[1,'”Do” är nutid. Vilken fråga börjar med ett hjälpord i dåtid?'],[3,'”Does” är nutid. Vilken fråga börjar med ett hjälpord i dåtid?']],
    ['Vilket ord är olika i de tre frågorna?','Vad är dåtid av ”do”?'],
    '”Did” är dåtid av ”do” och ”does”. ”Did you play chess?” betyder ”Spelade du schack?”', { instr:'Skriv frågans nummer.', ...RADER('Do you play chess?','Did you play chess?','Does he play chess?') })
];

const D2 = [
  V('Vilken fråga är rätt?', 'Does he like pizza?',
    [['Does he likes pizza?','”Does” har redan -s. Behöver ”like” också ha det?'],['Do he like pizza?','Slutet stämmer. Vilket hjälpord passar till ”he”?']],
    ['Vem handlar frågan om? Vilket hjälpord passar då?','Ändelsen -s behövs bara en gång. Var sitter den?'],
    'Till ”he” passar ”does”. S:et sitter i ”does”, så ”like” får inget -s.'),
  T('Skriv verbet i parentesen så att frågan blir rätt.', 'see', [],
    [['saw','Det är dåtid. Men ”did” visar redan att det har hänt. Vilken form har verbet då?'],['seen','Den formen hör ihop med ”have”. Vilken form kommer efter ”did”?'],['sees','Verbet får ingen ändelse efter ”did”. Hur blir det?']],
    ['Vilket ord i frågan visar att det är dåtid?','Efter ”did” står verbet i sin vanliga form, utan ändelse.'],
    '”Did” visar dåtid. Då står verbet i sin vanliga form: ”Did you see the film?”', 'Hur ser verbet ut när det inte har någon ändelse?', { ...EN('Did you ___ the film yesterday? (see)'), instr:'Skriv ett ord på engelska.' }),
  V('Vilken mening är rätt?', 'She didn’t go to the party.',
    [['She didn’t went to the party.','”Didn’t” visar redan dåtid. Vilken form har ”go” då?'],['She not went to the party.','Det saknas ett hjälpord före ”not”. Vilket är det i dåtid?']],
    ['Vilket ord visar att det är dåtid?','Dåtid behövs bara på ett ställe i meningen.'],
    'Efter ”didn’t” står verbet i sin vanliga form: ”go”, inte ”went”.'),
  N('En av meningarna är fel. Vilken?', 2,
    [[1,'”Didn’t” och vanlig form av ”find”. Är något fel där?'],[3,'”They” och ”don’t”. Passar de ihop?']],
    ['Titta på verbet efter hjälpordet i varje mening. Har det en ändelse?','Efter don’t, doesn’t och didn’t har verbet sin vanliga form.'],
    'Efter ”doesn’t” står verbet i sin vanliga form: ”He doesn’t have a bike.”', RADER('We didn’t find the ball.','He doesn’t has a bike.','They don’t eat meat.')),
  T('Titta på svaret. Vilket frågeord saknas?', 'where', [],
    [['when','Då frågar man efter en tid. Vad berättar svaret?'],['who','Då frågar man efter en person. Vad berättar svaret?'],['what','Då frågar man efter en sak. Vad berättar svaret?'],['var','Rätt betydelse! Vad heter det på engelska?'],['were','Du är nära! Det betyder var i dåtid. En bokstav saknas i frågeordet.'],['wear','Det låter ungefär likadant men betyder ha på sig. Hur stavas frågeordet?']],
    ['Vad berättar svaret: en tid, en person eller en plats?','Frågeordet betyder ”vart” eller ”var”.'],
    'Svaret är en plats, stranden. Då frågar man ”Where did you go?”', 'Vad vill den som frågar veta: när, vem eller var?', EN('– ___ did you go on Saturday?','– To the beach.')),
  V('Svaret är: ”At seven o’clock.” Vilken fråga passar?', 'When does the film start?',
    [['Where does the film start?','”Where” frågar efter en plats. Vad är ”seven o’clock”?'],['Why does the film start?','”Why” frågar efter ett skäl. Vad är ”seven o’clock”?']],
    ['Är svaret en plats, en tid eller ett skäl?','Vilket frågeord betyder när?'],
    '”At seven o’clock” är en tid. Då passar ”When”.'),
  O('Ordna orden till en fråga om igår. Frågan börjar med stor bokstav.', ['did','you','What','buy'], 'CABD',
    ['Vilket ord är frågeordet?','Frågeord, hjälpord, person, verb. Vilken rad är hjälpordet?'],
    '”What did you buy?” betyder ”Vad köpte du?”', 'Börja med frågeordet. Vad kommer före ”you”?'),
  V('Varför såg rösten inte matchen?', 'The speaker was asleep.',
    [['The speaker was at work.','Säger rösten något om arbete? Vad kommer efter ”because”?'],['The TV didn’t work.','Säger rösten något om tv:n? Vad kommer efter ”because”?']],
    ['Vilket ord kommer före skälet?','”Fell asleep” är dåtid av ”fall asleep”. Vad händer med någon som är trött?'],
    '”I didn’t see it, because I fell asleep.” Rösten somnade.', LJUD('Did you see the match last night? I didn’t see it, because I fell asleep on the sofa.')),
  V('Gör meningen nekande. Vilken är rätt?', 'I don’t have a brother.',
    [['I don’t has a brother.','Början stämmer. Vilken form har verbet efter ”don’t”?'],['I not have a brother.','Det saknas ett hjälpord. Vilket passar till ”I”?']],
    ['Vad betyder nekande? Meningen ska säga att något inte är så.','Du behöver ”do” och ”not”. Vad händer med ”have”?'],
    '”I don’t have a brother.” Efter ”don’t” står verbet i sin vanliga form.', EN('I have a brother.'))
];

const D3 = [
  V('Varför svarar Tova ”Yes, I did” och inte ”Yes, I do” på den andra frågan?', 'Frågan gäller förra veckan.',
    [['Frågan gäller flera personer.','Vem får frågan? Hur många är det?'],['Frågan gäller något Tova vill.','Frågar reportern vad Tova vill, eller vad Tova har sett?']],
    ['Vilket ord börjar den andra frågan med?','Vilka ord i frågan berättar när?'],
    '”Last week” är förra veckan, alltså dåtid. Frågan börjar med ”Did”, och svaret har samma ord.', { ...DYKARE, ...SV }),
  V('Vilken fråga får du svar på i intervjun?', 'Where does the dog sleep?',
    [['Where did Tova buy the boat?','Båten nämns. Men står det något om var den kommer från?'],['When does Tova go to bed?','Vem är det som sover i texten?']],
    ['Vilka detaljer får du veta om hunden, båten och Tova?','Pröva en fråga i taget. Kan du peka på svaret i texten?'],
    'Hunden sover på Tovas handduk i båten: ”sleeps on my towel”.', DYKARE),
  T('Gör en fråga om Tova. Skriv de två orden som saknas, med ett kommatecken mellan.', 'did, see', ['did see','did,see','did and see','did - see','did, find','did find','did,find'],
    [['did, saw','Det första stämmer! Vilken form har verbet efter ”did”?'],['did saw','Det första stämmer! Vilken form har verbet efter ”did”?'],['does, see','Det andra stämmer! Men när hände det?'],['do, see','Det andra stämmer! Men när hände det?'],['does see','Det andra stämmer! Men när hände det?'],['do see','Det andra stämmer! Men när hände det?'],['does, saw','Det har redan hänt. Vilket hjälpord behövs, och vilken form har verbet då?']],
    ['När hände det, och vilket hjälpord passar då?','”Saw” är dåtid av ”see”. Vad blir det när hjälpordet redan visar dåtid?'],
    '”What did Tova see last week?” ”Did” visar dåtid, så verbet blir ”see”.', 'Först hjälpordet i dåtid, sedan verbet i sin vanliga form. Vilka blir det?', { ...EN('Tova saw an anchor last week.','What ___ Tova ___ last week?'), instr:'Skriv två ord på engelska.' }),
  V('Varför heter det ”Did she go?” och inte ”Did she went?”', '”Did” visar redan att det är dåtid.',
    [['”Go” har ingen egen form i dåtid.','Vad är ”went” då?'],['”She” gör att verbet blir nutid.','Pröva med ”they”: ”Did they go?” Blir det någon skillnad?']],
    ['Vilket ord i frågan berättar när?','Jämför med ”does she like”. Hur många ord har ändelsen där?'],
    'Dåtid behövs bara på ett ställe. ”Did” har den, och därför står ”go” i sin vanliga form.', { ...SV }),
  N('Vilken fråga är rätt?', 2,
    [[1,'Hjälpordet är rätt. Vilken form har verbet efter ”did”?'],[3,'Alla orden är rätt. Men står de i rätt ordning?']],
    ['Vilken ordning har orden i en fråga?','Frågeord, hjälpord, person eller sak och sist verbet utan ändelse.'],
    '”Why did the bus stop?” Frågeord, ”did”, saken och verbet i sin vanliga form.', { instr:'Skriv frågans nummer.', ...RADER('Why did the bus stopped?','Why did the bus stop?','Why the bus did stop?') }),
  V('Vilket ord passar i luckan?', 'Were',
    [['Did','”Did” behöver ett verb till, till exempel ”stay”. Finns det något sådant i frågan?'],['Was','Det passar till ”he” och ”she”. Vad passar till ”you”?']],
    ['Finns det något annat verb i frågan?','Med ”be” behövs inget do, does eller did. Hur blir ”are” i dåtid?'],
    'Frågan har inget annat verb. Då är ”were”, dåtid av ”are”, verbet: ”Were you at home yesterday?”', EN('___ you at home yesterday?')),
  T('”Do” kan också betyda göra. Skriv verbet så att det passar i nutid.', 'does', [],
    [['do','Det passar till ”I” och ”they”. Vem gör läxan?'],['did','Det är dåtid. Uppgiften gäller nutid, och ”every evening” visar en vana. Vilken form blir det?'],['dos','Du är nära! ”Do” får samma ändelse som ”go”. Vilken?'],['makes','Rätt form av fel verb. Verbet står i parentesen. Hur ser det ut till ”he”?'],['is doing','Så säger man om något som händer just nu. Här är det varje kväll. Skriv ett ord.']],
    ['Vem gör något, och hur ofta?','Byt ut ”my cousin” mot ”he”. Verbet får samma ändelse som ”go – goes”.'],
    'Till ”he” blir det ”does”: ”My cousin does his homework.” Här är ordet ett vanligt verb, inte ett hjälpord.', 'Verbet är ”do”, och det handlar om en person. Vilken form blir det?', { ...EN('My cousin ___ his homework in the kitchen every evening. (do)'), instr:'Skriv ett ord på engelska.' }),
  V('Vem i familjen dricker mjölk?', 'only the speaker',
    [['only the brother','Hör du ”does” eller ”doesn’t” om brodern?'],['everyone but the speaker','Hör du ”don’t” om föräldrarna? Vad betyder ”But I do”?']],
    ['Vad säger rösten om brodern, föräldrarna och sig själv?','”But I do” betyder ”men det gör jag”.'],
    'Brodern och föräldrarna dricker inte mjölk. ”But I do” betyder att rösten gör det.', LJUD('My brother doesn’t drink milk, and my parents don’t drink it. But I do! I have a big glass every morning.')),
  O('Ordna intervjun.', ['– Yes, we did. We came second!','– Did you win anything last year?','– And what did you get?','– A silver cup and a very big cake.'], 'BACD',
    ['Vilken fråga kan starta intervjun?','En fråga med ”Did” får ett svar med ”did”. Vilket svar berättar om en sak?'],
    'Frågan med ”Did” (B) och svaret (A). Sedan frågan med ”what” (C) och svaret om saken (D).', 'Para ihop varje fråga med sitt svar. Vilket svar börjar med ”Yes”?')
];

omrade({ arskurs:'6', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak6-yesterday', spar:1, uppgift:Y1[0] },
    { del:'engelska-ak6-do-does-did', spar:1, uppgift:D1[1] },
    { del:'engelska-ak6-yesterday', spar:1, uppgift:Y1[3] },
    { del:'engelska-ak6-do-does-did', spar:2, uppgift:D2[2] },
    { del:'engelska-ak6-yesterday', spar:2, uppgift:Y2[0] },
    { del:'engelska-ak6-do-does-did', spar:2, uppgift:D2[1] },
    { del:'engelska-ak6-yesterday', spar:3, uppgift:Y3[8] },
    { del:'engelska-ak6-do-does-did', spar:3, uppgift:D3[4] }
  ],
  delar:{
'engelska-ak6-yesterday': {
  titel:'Yesterday',
  forklaring:[
    'När något redan har hänt står verbet i [[dåtid]]. De flesta verb får -ed: walk – walked, play – played. Formen är likadan för alla: I walked, she walked, they walked.',
    'Stavningen ändras ibland. Slutar verbet på e lägger du bara till -d: like – liked. Konsonant och y blir -ied: carry – carried. Korta verb med en ensam vokal får dubbel konsonant: plan – planned.',
    'Några vanliga verb är [[oregelbundna]] och har en egen form: go – went, see – saw, have – had, make – made, take – took, come – came, eat – ate, buy – bought, get – got, run – ran, give – gave. ”Put” är likadant i nutid och dåtid.',
    '”Am” och ”is” blir ”was”. ”Are” blir ”were”: I was, she was, you were, they were. Ord som [[yesterday]], ”last week” och ”two days ago” visar att det är dåtid.'
  ],
  exempel:{ titel:'Exempel: Skriv ”I hop and fall” i dåtid', steg:[
    'Det finns två verb: ”hop” (hoppa) och ”fall” (ramla).',
    '”Hop” är kort med en ensam vokal. P dubblas: ”hopped”.',
    '”Fall” är oregelbundet: ”fell”.',
    'Hela meningen: ”Yesterday I hopped and fell.”'] },
  ord:{
    'dåtid':'Formen som visar att något redan har hänt. På engelska: past tense.',
    'oregelbundna':'Verb som inte får -ed, utan har en egen form.',
    'yesterday':'Igår.'
  },
  antal:8,
  spar:{ 1:Y1, 2:Y2, 3:Y3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en påhittad dagbok på engelska om en konstig dag, 5–8 meningar. Det kan vara en pirats, en katts eller en robots dagbok. Berätta vad som hände igår.',
    checklista:['Har du skrivit 5–8 meningar?','Står verben i dåtid?','Har du med minst två verb med -ed, till exempel walked eller looked?','Har du med minst två oregelbundna verb, till exempel went, saw eller had?'],
    exempel:'Dear diary, yesterday I was a very tired pirate. First, I …',
    modell:{
      1:'Yesterday I was a tired cat. I went to the kitchen. I looked at the fish. I jumped on the table. Then I ate the fish.',
      2:'Dear diary, yesterday was a bad day for a pirate. I dropped my map in the soup, and the cook laughed. Then we sailed the wrong way for three hours. At last we saw an island. I walked around and looked for gold, but I only found a goat. The goat took my hat!',
      3:'Dear diary, yesterday I tried to be a human for one day. In the morning I had breakfast, but the milk made a strange sound inside me. After that I went to the park and copied a man who fed the ducks. I threw him some bread, too, but he didn’t eat it. A little girl looked at me and asked why I had wheels. I said that they were new shoes. She smiled and said:\n“I won’t tell anyone.”\nHumans were difficult to copy, but I made a friend.'
    }
  }
},
'engelska-ak6-do-does-did': {
  titel:'Do, does, did',
  forklaring:[
    'När du frågar något på engelska behöver du ofta ett [[hjälpord]]. I nutid är det ”do” eller ”does”: Do you sing? Does he sing? ”Does” passar till he, she och it.',
    'I dåtid är det alltid ”did”: Did you sing? Did he sing?',
    'När du säger att något inte är så lägger du till ”not”. Det skrivs ofta ihop: I [[don’t]] sing. He [[doesn’t]] sing. We [[didn’t]] sing.',
    'Verbet efter hjälpordet har ingen ändelse: ”Does she sing?”, inte ”sings”. ”Did he go?”, inte ”went”. Har frågan ett frågeord står det först: ”Where do they live?” Med am, is, are, was och were behövs inget do: ”Is she tired?”'
  ],
  exempel:{ titel:'Exempel: Gör en fråga av ”Alma drew a horse”', steg:[
    '”Drew” är dåtid av ”draw”. Då behövs hjälpordet ”did”.',
    'Ordningen är hjälpord, person, verb: ”Did Alma …”',
    'Verbet får sin vanliga form efter ”did”: ”draw”.',
    'Frågan blir: ”Did Alma draw a horse?” Med frågeord: ”What did Alma draw?”'] },
  ord:{
    'hjälpord':'Ett litet verb som hjälper det andra verbet, till exempel do, does och did.',
    'don’t':'Do not. Till I, you, we och they.',
    'doesn’t':'Does not. Till he, she och it.',
    'didn’t':'Did not. I dåtid, till alla personer.'
  },
  antal:8,
  spar:{ 1:D1, 2:D2, 3:D3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en kort intervju på engelska med en påhittad person, till exempel en astronaut eller ett spöke. Skriv tre eller fyra frågor med svar. Varje fråga och varje svar börjar på en ny rad.',
    checklista:['Har du skrivit tre eller fyra frågor med svar?','Börjar minst en fråga med ”Do” eller ”Does”, eller har den ett av dem efter frågeordet?','Har minst en fråga ”did”?','Har du med minst ett av orden don’t, doesn’t och didn’t?'],
    exempel:'– Do you live in a castle?\n– Yes, I do. I live …',
    modell:{
      1:'– Do you live in a castle?\n– Yes, I do.\n– Do you like people?\n– No, I don’t. They are loud.\n– Did you sleep today?\n– Yes, I did.',
      2:'– Where do you work?\n– I work on a space station.\n– Do you like the food there?\n– No, I don’t. It comes in small bags.\n– What did you do yesterday?\n– I mended a window, and I didn’t drop anything!',
      3:'– What does a dragon do all day?\n– I guard my gold, but it doesn’t take much time.\n– Did anyone visit you last week?\n– Yes, a knight did. He didn’t want to fight, so we played cards.\n– Who won?\n– He did! Now he has half of my gold.\n– Do you want to play again?\n– Of course I do. I want my gold back.'
    }
  }
}
  }
});

})();
/* === SLUT: ord-och-sprakregler === */
