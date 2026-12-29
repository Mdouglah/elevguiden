/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 8) === */
/* Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Fråga och alternativ på engelska om inget annat sägs. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', lang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* S(…): eleven skriver ett kort svar. fel: [[felsvar i små bokstäver, förklaring], …] */
const S = (prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', lang:'en', instr:'Skriv ordet som saknas.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : null; }, ...mer });
const LUCKA = { instr:'Välj det som passar i luckan.' };
const VERB = { instr:'Välj rätt form av verbet.' };
const LYSSNA = { instr:'Lyssna och svara på frågan.' };
const LAS = { instr:'Läs texten och svara på frågan.' };

/* ---------- Del 1: Our planet ---------- */
const CYKEL = FIG.lastext('The bike shed', [
  'Many pupils at Hiba’s school would like to cycle to school. But the bike shed is old and small, and it is full before eight o’clock.',
  '“I think we should ask for a bigger shed,” says Hiba. “Then more people could leave the car at home, and there would be less traffic outside the school.”'], 'en');
const PANT = FIG.lastext('Bottles and cans in Sweden', [
  'When you buy a drink in a can or a plastic bottle in Sweden, you usually pay a small deposit too. You get the money back when you return the empty can or bottle, often to a machine in a supermarket.',
  'The deposit system for cans started in 1984, and plastic bottles were added in 1994. In 2025, people returned almost nine out of ten cans and bottles in the system.',
  'The material can become new cans and bottles. Making a can from old aluminium takes much less energy than making one from new aluminium.'], 'en');
const BIN = FIG.lastext('Flowers for the bees?', [
  'Ali: About three out of four kinds of food crops in the world need some help from bees and other animals. I think we should plant flowers next to the football pitch, because insects can’t find much food in short grass.',
  'Sara: That’s a good idea, but who will water the flowers in the summer holiday? We could choose wild plants, because many of them need less care.'], 'en');
const MAT = FIG.lastext('Who can stop food waste?', [
  'In 2022, about one fifth of the food in the world’s shops, restaurants and homes was wasted, says a report from the United Nations. Around 60 per cent of that waste came from homes.',
  'So is it all up to families? Not really. Shops decide how big the packs are, and restaurants decide how much food they put on a plate. When packs come in different sizes, it is easier for people to buy the right amount.'], 'en');

const P1 = [
  V('What does “reuse” mean?', 'Use the same thing once again',
    [['Make new material from old things','Det kallas ”recycle”. Vad händer med saken när man gör en ”reuse”?'],['Put waste in the right bin','Det är att sortera. Vad betyder ”use”, och vad kan ”re-” betyda?']],
    ['Vilket kort ord finns inuti ”reuse”?','”Re-” betyder ofta ”igen” eller ”tillbaka”. Sätt ihop det med ”use”.'],
    '”Reuse” betyder att återanvända, till exempel att fylla samma flaska många gånger. ”Recycle” betyder att göra nytt material av gamla saker.'),
  V('We could ___ the lights when we leave the classroom.', 'switch off',
    [['throw away','Vad händer med lamporna om man gör det? Behövs de i morgon?'],['fill up','Det gör man med till exempel en flaska. Vad gör man med en lampa?']],
    ['Vad kan man göra med lampor för att spara energi?','Tänk på knappen vid dörren. Vilket uttryck hör ihop med den?'],
    '”Switch off” betyder att stänga av. Lampor som är släckta använder ingen el.', LUCKA),
  V('What is the problem with the bike shed?', 'There isn’t enough room.',
    [['It is too far from the school.','Står det något om var skjulet ligger? Vad händer före klockan åtta?'],['Nobody wants to use it.','Vad skulle många elever vilja göra? Läs början av texten.']],
    ['Vilket stycke beskriver problemet, och vilket ger ett förslag?','”Shed” betyder skjul. Vad får man veta om hur skjulet är?'],
    'Skjulet är litet och fullt före klockan åtta. Det finns alltså inte plats för alla cyklar.', { ...LAS, figure:CYKEL }),
  V('What do the players do now?', 'They bring their own bottles.',
    [['They buy bigger bottles.','Det handlar om att köpa. Gör laget det nu, eller gjorde de det förut?'],['They recycle all the old bottles.','Nämner Noah återvinning? Vad har alla med sig till matchen?']],
    ['Vad gjorde laget förut, och vad gör de nu?','Lyssna efter ordet ”now”. Det visar var förändringen kommer.'],
    'Förut köpte laget vatten i plastflaskor. Nu har alla med sig en egen flaska, och därför slänger de mindre plast.',
    { ...LYSSNA, audio:'Hi, it’s Noah. Last year my football team bought water in plastic bottles for every match. Now there is a water tap next to the pitch, and everyone has a bottle from home. We throw away much less plastic.' }),
  V('Look! Some pupils ___ flowers for the bees right now.', 'are planting',
    [['plant','Så skriver man om en vana eller ett faktum. Vad säger ordet ”Look!” om när det händer?'],['planted','Så skriver man om något som är klart. Vad säger ordet ”Look!” om när det händer?']],
    ['När händer det: just nu, varje dag eller förut?','För något som pågår just nu används am, is eller are och ett verb med -ing.'],
    '”Look!” och ”right now” visar att det händer just nu. Då blir det present continuous: ”are planting”.', VERB),
  V('We usually ___ to school, but today we are taking the bus.', 'cycle',
    [['are cycling','Så skriver man om det som händer just nu. Vad visar ordet ”usually”?'],['cycles','Tiden stämmer. Men passar ändelsen -s ihop med ”we”?']],
    ['Vilket ord visar om det är en vana?','Vanor skrivs i present simple. Vilken form har verbet efter ”we”?'],
    '”Usually” visar en vana, så det blir present simple: ”We usually cycle”. Det som händer just i dag står i present continuous: ”are taking”.', VERB),
  V('Sara says: “Why don’t we swap books with each other?” Which answer says yes to the idea?', 'Good idea! I have lots of books at home.',
    [['I’m not sure. Many of my books are very old.','Vad betyder ”I’m not sure”? Är det ett ja?'],['Because we don’t have any time for that today.','Det svarar på frågan ”varför inte”. Är Saras mening en riktig fråga eller ett förslag?']],
    ['Vad betyder ”Why don’t we …?”: frågar Sara efter ett skäl, eller är det en idé?','”Swap” betyder byta. Leta efter ett svar som låter positivt.'],
    '”Why don’t we …?” är ett förslag: ”Ska vi inte …?” Ett ja kan vara ”Good idea!” och sedan gärna ett skäl.', { instr:'Välj svaret som passar till förslaget.' }),
  V('One word must go: “We could to sort our waste better.” Which word?', 'to',
    [['our','”Our waste” betyder vårt avfall, och det stämmer. Vad kommer direkt efter ”could”?'],['better','”Better” berättar hur, och det stämmer. Vad kommer direkt efter ”could”?']],
    ['Vilka ord står precis runt verbet ”sort”?','Efter could och should kommer verbet direkt, utan något ord emellan.'],
    'Efter ”could” kommer verbet utan ”to”: ”We could sort our waste better.”', { instr:'Hitta felet.' }),
  S('Food that people throw away is called food ___.', 'waste', [],
    [['rubbish','”Rubbish” betyder skräp, och du tänker rätt. Vilket annat ord brukar stå ihop med ”food”?'],['garbage','Det är ett amerikanskt ord för sopor. Vilket annat ord brukar stå ihop med ”food”?'],['trash','Det är ett amerikanskt ord för skräp. Vilket annat ord brukar stå ihop med ”food”?'],['waist','Du är nära! ”Waist” betyder midja. Hur stavas ordet för avfall?'],['wast','Du är nära! En bokstav saknas. Vilken kan komma sist?']],
    ['Vad heter ”matsvinn” eller ”matavfall” på engelska?','Ordet betyder avfall och börjar på ”w”.'],
    '”Food waste” betyder matsvinn eller matavfall. ”Waste” kan också vara ett verb: att slösa.')
];

const P2 = [
  V('Put the sentences in this order: problem – reason – suggestion.', 'C – A – B',
    [['A – C – B','Förslaget är på rätt plats. Vad syftar ordet ”That” på, och kan det då stå först?'],['C – B – A','Början stämmer. Vilken mening börjar med ”We could”, och vad visar det?'],['B – C – A','Vad visar ”We could”? Var ska den meningen stå i ordningen?']],
    ['Vilken mening beskriver något som inte fungerar bra?','Ett förslag börjar ofta med ”We could”. Skälet förklarar varför det är ett problem.'],
    'C berättar vad problemet är. A förklarar varför det är ett problem. B föreslår vad man kan göra.', { instr:'Välj rätt ordning.', figure:FIG.lastext('Three sentences', ['A. That uses electricity when nobody needs it.', 'B. We could make a list of who checks the room each day.', 'C. The screens in our classroom are often on all night.'], 'en') }),
  V('We ___ paper at our school since 2022, and we still do it.', 'have recycled',
    [['recycled','Så skriver man om något som är klart. Är det klart här, eller pågår det?'],['recycle','Det händer visserligen nu också. Men vilken form behövs när ”since” visar när det började?']],
    ['När började det, och pågår det fortfarande?','”Since” visar att något började förut och har pågått fram till nu. Då används present perfect: have eller has och verbets tredje form.'],
    '”Since 2022” och ”still” visar att det började 2022 och pågår än. Då blir det present perfect: ”have recycled”.', VERB),
  V('Our class ___ a swap day last week.', 'organised',
    [['has organised','Så skriver man när det inte sägs när något hände. Vad säger ”last week”?'],['organises','Så skriver man om en vana. Vad säger ”last week” om tiden?']],
    ['Vilka ord berättar när det hände?','När man säger exakt när något hände används past simple. ”Organise” är ett regelbundet verb.'],
    '”Last week” säger när det hände. Då blir det past simple: ”organised”.', VERB),
  V('Why is it good to make cans from old aluminium?', 'It saves a lot of energy.',
    [['It makes the drinks cheaper.','Texten säger att man får tillbaka panten. Står det något om att själva drycken blir billigare?'],['It makes cans stronger.','Står det något om hur starka burkarna är? Vad jämförs i det sista stycket?']],
    ['Vilket stycke handlar om materialet?','Texten jämför gammalt och nytt aluminium. Vad är det som skiljer?'],
    'Det går åt mycket mindre energi när man gör en burk av gammalt aluminium än när man gör en av nytt.', { ...LAS, figure:PANT }),
  V('What does Maja suggest?', 'Moving the bread to another place',
    [['Serving no bread at lunch','Vems idé är det? Vad säger Maja om den?'],['Asking the kitchen for smaller slices','Nämner Maja storleken på brödet? Vad vill Maja ändra?']],
    ['Vilka idéer nämns, och vilken är Majas egen?','Lyssna efter ”I think we should”. Det visar vems förslag det är.'],
    'Maja vill att brödet ska stå sist i kön. Att sluta servera bröd är andras idé, och den håller Maja inte med om.',
    { ...LYSSNA, audio:'Hello, this is Maja from the pupil council. A lot of bread is left on the plates in our canteen. Some pupils say we should stop serving it. I don’t agree, because many people like bread. I think we should put it at the end of the queue. Then you can see how much food you already have.' }),
  V('What about ___ a repair club after school?', 'starting',
    [['start','Så skriver man efter ”we could”. Vad behövs efter ordet ”about”?'],['to start','Så skriver man efter till exempel ”I want”. Vad behövs efter ordet ”about”?']],
    ['Vilken sorts ord är ”about”?','Efter små ord som about, in och at får verbet ändelsen -ing.'],
    'Efter ”What about” får verbet -ing: ”What about starting …?” Jämför med ”We could start …” och ”Why don’t we start …?”', LUCKA),
  V('Omar says: “We should stop all cars outside the school.” Which answer is friendly but points out a problem?', 'That’s a good idea, but some people need a car.',
    [['I agree, because the air would be much better here.','Det är vänligt. Men pekar det på något problem med förslaget?'],['No way! That will never work, so just forget about it.','Det säger nej. Men låter det vänligt, och får Omar veta vad problemet är?']],
    ['Vilka två saker ska svaret göra?','Ett vänligt svar kan börja med något positivt. Vilket litet ord visar sedan att det kommer en invändning?'],
    '”That’s a good idea, but …” visar respekt för förslaget och tar sedan upp ett problem. Då kan samtalet fortsätta.', { instr:'Välj svaret som passar bäst.' }),
  V('Which sentence has a mistake?', 'We have planted a tree last spring.',
    [['We have already planted trees.','”Already” säger inte exakt när det hände. Vilken tidsform passar då?'],['We planted some trees in April last year.','Meningen säger när det hände. Vilken tidsform passar då?']],
    ['Vilka meningar säger exakt när något hände?','Med en bestämd tid som har passerat används past simple, inte have eller has.'],
    '”Last spring” säger när det hände. Då behövs past simple: ”We planted a tree last spring.”', { instr:'Hitta meningen med ett fel.' }),
  S('My school has just ___ (buy) new lamps that use less energy.', 'bought', [],
    [['buyed','”Buy” är ett oregelbundet verb. Hur låter det i dåtid?'],['buy','Det är grundformen. Vilken form av verbet behövs efter ”has”?'],['has bought','Verbformen är rätt. Men titta före luckan: vilket ord finns redan där?'],['boght','Du är nära! En bokstav saknas. Vilken vokal hör ihop med ”o” här?'],['brought','Det kommer från ”bring”. Vilken form hör till ”buy”?']],
    ['Vilket ord före luckan visar vilken form som behövs?','Efter has kommer verbets tredje form. ”Buy” är oregelbundet, och två av formerna är likadana.'],
    'Efter ”has” kommer verbets tredje form: buy, bought, bought.', { instr:'Skriv verbet i rätt form.' })
];

const P3 = [
  V('“We should use less plastic because …” Which reason is a fact that you can check?', '… it can stay in nature for a very long time.',
    [['… plastic bags look ugly in the park, if you ask me.','Vad visar orden ”if you ask me”?'],['… paper bags are much nicer to carry than plastic ones.','Skulle alla svara likadant på vad som är ”nicer”?']],
    ['Vad är skillnaden mellan ett faktum och en åsikt?','Pröva varje skäl: kan man undersöka det, eller beror svaret på vem man frågar?'],
    'Man kan undersöka hur länge plast finns kvar i naturen. Vad som är fult eller trevligt är åsikter. Båda kan vara skäl, men ett faktum gör förslaget starkare.', { instr:'Välj det skäl som är ett faktum.' }),
  V('We ___ a repair club in 2023, and since then we ___ more than forty bikes.', 'started – have repaired',
    [['have started – repaired','Vilken lucka hör ihop med ett bestämt år, och vilken hör ihop med ”since then”?'],['started – repaired','Den första luckan stämmer. Vad visar ”since then” om tiden fram till nu?'],['have started – have repaired','Den andra luckan stämmer. Vad behövs när man säger ett bestämt år?']],
    ['Vilket tidsuttryck hör till vilken lucka?','En bestämd tid som har passerat ger past simple. ”Since” ger present perfect.'],
    '”In 2023” är en bestämd tid: ”started”. ”Since then” gäller från dess fram till nu: ”have repaired”.', { instr:'Välj rätt form av verben till båda luckorna.' }),
  V('How does Sara answer Ali’s suggestion?', 'She likes it but wants to change one part.',
    [['She is against it because flowers cost too much.','Skriver Sara om pengar? Hur börjar svaret?'],['She agrees and has nothing to add.','Hur börjar svaret, och vad händer efter ordet ”but”?']],
    ['Vad händer i Saras svar före och efter ordet ”but”?','Jämför växterna i Alis förslag med växterna i Saras. Vad är lika, och vad är nytt?'],
    'Sara tycker att idén är bra men ser ett problem med vattningen. Därför föreslår Sara vilda växter i stället.', { ...LAS, figure:BIN }),
  V('What is the writer’s main point?', 'Homes and companies can both do something.',
    [['Families have to solve the problem by themselves.','Vad svarar texten på frågan ”So is it all up to families?”'],['Shops waste more food than homes.','Hur stor del av svinnet kom från hemmen? Är det mer eller mindre än hälften?']],
    ['Vad handlar det första stycket om, och vad lägger det andra till?','Titta på vad som kommer efter ”Not really”. Vilka fler kan påverka?'],
    'Mest mat slängdes i hemmen, men texten visar att butiker och restauranger också påverkar, till exempel genom hur stora förpackningarna är.', { ...LAS, figure:MAT }),
  V('What happened to the idea about solar panels?', 'Other people have to decide about it.',
    [['The school is trying it for one month.','Vilken av de två idéerna är det som prövas? Vad gäller den?'],['The group decided that it was a bad idea.','Vad säger Hiba om hur stor skillnad idén kan göra? Vad har gruppen skickat?']],
    ['Hiba berättar om två idéer. Vilken är vilken?','”Council” betyder här kommunen. Varför skickar man en idé dit?'],
    'Gruppen har skickat idén till kommunen, som är den som kan bestämma. Det är värmen i idrottshallen som de prövar den här månaden.',
    { ...LYSSNA, audio:'Hi, it’s Hiba. My group had two ideas. The first one was solar panels on the school roof. That could make a big difference, but pupils can’t decide things like that. So we have sent the idea to the council. The second one was to turn down the heating a little in the sports hall. The caretaker liked it, and we are testing it this month.' }),
  V('Someone says: “Sorting waste takes too much time.” Which answer meets that argument best?', 'It does at first, but clear signs make it quicker.',
    [['Maybe, but I think nature is important to all of us.','Det är ett skäl att sortera. Men handlar det om samma sak som invändningen?'],['No, and everybody has to do it anyway.','Får personen något skäl? Vad säger svaret om tiden?']],
    ['Vad är det personen tycker är problemet?','Ett bra svar tar upp just den saken och visar en lösning eller ett skäl.'],
    'Invändningen gäller tiden. Det bästa svaret håller med om en del av den och visar hur det kan gå snabbare.', { instr:'Välj svaret som bemöter argumentet.' }),
  V('Which sentence promises too much?', 'If we sort our waste, the climate will be fine.',
    [['Sorting our waste is one of many things that can help.','Vad betyder ”one of many things”? Lovar det mycket eller lite?'],['If we sort our waste, more material can be used again.','Vad kan hända med papper och metall som man sorterar? Är löftet rimligt?']],
    ['Vilken mening säger att ett helt problem försvinner?','Jämför ”can” och ”will”. Vilket av orden låter helt säkert?'],
    'Sortering hjälper, men klimatet påverkas av mycket mer, till exempel hur världen får sin energi. Ord som ”can help” gör påståendet rimligt.', { instr:'Jämför meningarna.' }),
  V('“We have collected paper for two years. Last month we have filled ten boxes, and now we are planning a swap day.” Which change makes the text correct?', 'have filled → filled',
    [['have collected → are collecting','Vad visar ”for two years”? Vilken tidsform passar när något har pågått fram till nu?'],['are planning → were planning','Vilket tidsord står före ”we are planning”? Vilken tid visar det?']],
    ['Vilket tidsuttryck hör till vart och ett av de tre verben?','Leta efter en bestämd tid som har passerat. Vilken tidsform behövs då?'],
    '”Last month” är en bestämd tid som har passerat, så det blir past simple: ”Last month we filled ten boxes.”', { instr:'Hitta felet och välj rättningen.' }),
  S('Nobody has ___ (throw) away any bread today.', 'thrown', [],
    [['threw','Det är verbets andra form. Vilken form behövs efter ”has”?'],['throwed','”Throw” är ett oregelbundet verb. Hur slutar den tredje formen av till exempel ”know”?'],['throw','Det är grundformen. Vilken form behövs efter ”has”?'],['throwen','Du är nära! Det är en bokstav för mycket. Jämför med ”know”: hur slutar dess tredje form?'],['trown','Du är nära! Hur börjar ordet ”throw”?']],
    ['Vilket ord före luckan visar vilken form som behövs?','”Throw” böjs på samma sätt som ”know” och ”grow”.'],
    'Efter ”has” kommer verbets tredje form: throw, threw, thrown.', { instr:'Skriv verbet i rätt form.' })
];

/* ---------- Del 2: Jobs and the future ---------- */
const SELMA = FIG.lastext('Selma, gardener', [
  'Selma works as a gardener in a big park. She plants flowers, cuts trees and looks after the grass. She works outdoors in all kinds of weather. “You need to be strong and careful,” she says, “and you need to like plants!”',
  'This month Selma has an apprentice called Ali. Today he is learning how to cut old apple trees.'], 'en');
const MINA = FIG.lastext('Mina, sound technician', [
  'Mina works with sound at a theatre. She makes sure that everybody can hear the actors. She has worked there since 2019. Before that, she was a bus driver.',
  '“I played the drums in my free time, and I often helped other bands with their microphones,” says Mina. “I noticed that I was good at it, so I took an evening course.”',
  'You need to be calm in this job, because things sometimes go wrong in the middle of a show.'], 'en');
const IDRIS = FIG.lastext('A job that changed', [
  'Idris works in a large warehouse. Before, he lifted boxes all day. Then the company bought robots that could carry them, and some people were worried about their jobs.',
  '“My job is still here, but it is different,” says Idris. “I took a short course, and now I check the robots and solve problems when they stop.”',
  'Nobody knows exactly how people will work in twenty years. But if you are good at learning new things, that will probably be useful in many jobs.'], 'en');

const J1 = [
  V('What is a “skill”?', 'Something you are good at',
    [['Something you wear at work','Det är arbetskläder. Kan man öva sig på en ”skill”?'],['Someone you work together with','Det är en kollega. Är en ”skill” en person eller något man kan?']],
    ['Vad behöver en person kunna för att göra ett jobb bra?','Att lyssna, att räkna och att laga saker är tre exempel på ”skills”. Vad har de gemensamt?'],
    '”Skill” betyder färdighet, alltså något man kan och har övat på, till exempel att lyssna eller att lösa problem.'),
  V('I’m interested ___ animals, so I could work on a farm.', 'in',
    [['of','På svenska säger man ”intresserad av”. Men vilket litet ord använder man på engelska?'],['for','Det används i till exempel ”good for you”. Vilket ord hör ihop med ”interested”?']],
    ['Vilket litet ord brukar stå efter ”interested”?','Engelskan har ett annat litet ord än svenskans ”av”. Pröva att säga meningen högt.'],
    'På engelska heter det ”interested in”, även om man säger ”intresserad av” på svenska.', LUCKA),
  V('Which person has made a decision?', 'I’m planning to study music.',
    [['I might study music after Year 9.','”Might” betyder kanske. Har personen bestämt sig?'],['I’d like to study music some day.','”I’d like to” betyder ”jag skulle vilja”. Är det bestämt eller en önskan?']],
    ['Vad betyder might, I’d like to och I’m planning to?','Leta efter meningen som inte är ett kanske eller en önskan.'],
    '”I’m planning to” visar en plan som man har bestämt. ”I might” betyder kanske, och ”I’d like to” är en önskan.', { instr:'Jämför meningarna.' }),
  V('What is Ali doing today?', 'Learning to cut trees',
    [['Planting flowers in the park','Vem är det som planterar blommor? Vad står det om Ali?'],['Cutting the grass for Selma','Vem tar hand om gräset? Vad står det om Ali?']],
    ['Vilket stycke handlar om Ali?','”Apprentice” betyder lärling. Vad får en lärling göra på jobbet?'],
    'Ali är lärling hos Selma, och i dag lär Ali sig att beskära gamla äppelträd.', { ...LAS, figure:SELMA }),
  V('Why does Liam want to be a teacher?', 'He likes explaining things.',
    [['He wants long holidays every year.','Säger Liam något om ledighet? Vad gör Liam när kompisarna inte förstår?'],['He is the best in his class at maths.','Liam säger att matte är roligt. Men jämför Liam sig med andra?']],
    ['Vad gör Liam för sina kompisar?','Lyssna efter ”because”. Vad kommer sedan?'],
    'Liam hjälper ofta sina kompisar och tycker om när de förstår. Därför skulle Liam vilja bli lärare.',
    { ...LYSSNA, audio:'Hi, I’m Liam. I think maths is fun. When my friends don’t understand something, I often show them how to do it. I’d like to be a teacher, because it feels great when someone says: Now I get it!' }),
  V('Leyla is a baker. She ___ bread every morning.', 'makes',
    [['is making','Så skriver man om det som händer just nu. Vad visar ”every morning”?'],['make','Tiden stämmer. Men vad får verbet för ändelse efter ”she”?']],
    ['Är det en vana, eller händer det bara just nu?','Vanor skrivs i present simple. Vad händer med verbet efter he, she och it?'],
    '”Every morning” visar en vana, så det blir present simple. Efter ”she” får verbet -s: ”makes”.', VERB),
  V('What job ___ you like to try in the future?', 'would',
    [['are','”Are” hör ihop med ett verb på -ing eller ett adjektiv. Vilket ord finns i ”I’d like to”?'],['have','”Have” hör ihop med verbets tredje form. Vilket ord finns i ”I’d like to”?']],
    ['Svaret börjar med ”I’d like to”. Vad är ”I’d” kort för?','Samma hjälpord används i frågan och i svaret.'],
    '”I’d like to” är kort för ”I would like to”. Frågan blir ”What job would you like to try?”', LUCKA),
  V('One word is missing: “I’d like be a mechanic one day.” Which word comes before “be”?', 'to',
    [['for','”For” passar före till exempel en person: ”for you”. Vad behövs före ett verb här?'],['at','”At” passar före till exempel en plats: ”at school”. Vad behövs före ett verb här?']],
    ['Vad brukar komma efter ”I’d like” när nästa ord är ett verb?','Jämför med ”I hope …” och ”I’m planning …”. De har samma lilla ord före verbet.'],
    'Före verbet behövs ”to”: ”I’d like to be a mechanic one day.” Samma sak gäller ”I hope to” och ”I’m planning to”.', { instr:'Hitta ordet som saknas.' }),
  S('My cousin is very good ___ solving problems.', 'at', [],
    [['in','På engelska används ett annat litet ord efter ”good”. Vilket?'],['on','På svenska heter det ”bra på”. Men vilket litet ord använder engelskan efter ”good”?'],['with','Man kan vara ”good with people”. Men vilket ord passar när det gäller något man gör?'],['to','Efter ”to” har verbet ingen ändelse. Vilket ord passar före ”solving”?']],
    ['Hur säger man ”bra på” på engelska?','Det är inte samma lilla ord som i ”interested in”. Det har två bokstäver.'],
    '”Bra på” heter ”good at”. Efter ”at” får verbet -ing: ”good at solving problems”.', { instr:'Skriv det lilla ord som saknas.' })
];

const J2 = [
  V('What do we call someone who learns a job at a workplace, together with a skilled worker?', 'an apprentice',
    [['a customer','Det är en person som köper något. Vem är det som lär sig ett yrke?'],['an employer','Det är den som anställer andra. Vem är det som lär sig ett yrke?']],
    ['Lär sig personen, köper personen något eller anställer personen andra?','På svenska kallas personen lärling. Vilket av de engelska orden passar?'],
    '”Apprentice” betyder lärling. ”Customer” är kund och ”employer” är arbetsgivare.'),
  V('Noah hasn’t decided yet. He ___ study engineering, or he may look for a job first.', 'might',
    [['is planning to','Det säger man när man har bestämt sig. Vad säger den första meningen?'],['has to','Det betyder ”måste”. Finns det något i texten som tvingar Noah?']],
    ['Hur säker är Noah på vad som ska hända?','Den andra delen har ”may”, som betyder kanske. Vilket svar betyder ungefär samma sak?'],
    'Noah har inte bestämt sig. Då passar ”might”, som betyder kanske.', LUCKA),
  V('I hope ___ in another country one day.', 'to work',
    [['working','Så skriver man efter till exempel ”good at”. Vad behövs efter ”hope”?'],['work','Så skriver man efter ”might”. Vad behövs efter ”hope”?']],
    ['Vilken form av verbet kommer efter ”hope”?','”Hope” fungerar på samma sätt som ”I’d like” och ”I’m planning”.'],
    'Efter ”hope” kommer ”to” och verbet: ”I hope to work”. Efter ”might” kommer verbet direkt: ”I might work”.', VERB),
  V('What led Mina to her job at the theatre?', 'A hobby showed her what she was good at.',
    [['An actor at the theatre offered her a course.','Vem bestämde att Mina skulle gå en kurs? Läs det andra stycket.'],['Her old job taught her how microphones work.','Vad arbetade Mina med förut? Var lärde Mina sig om mikrofoner?']],
    ['Vad gjorde Mina på fritiden?','Leta efter ordet ”so”. Vad kommer före det, och vad kommer efter?'],
    'Mina spelade trummor och hjälpte band med mikrofoner på fritiden. Mina märkte att det gick bra och gick sedan en kurs.', { ...LAS, figure:MINA }),
  V('What is Omar’s job?', 'an aircraft mechanic',
    [['an airline pilot','Vad säger Omar om att flyga?'],['an airport security guard','Vad är det Omar kontrollerar, väskor eller något annat?']],
    ['Vad gör Omar varje dag?','”Engine” betyder motor. Vem är det som lagar motorer?'],
    'Omar kontrollerar och lagar flygplanens motorer. Omar säger också att det är andra som flyger planen.',
    { ...LYSSNA, audio:'Hello, I’m Omar, and I work at an airport. People often ask me if I fly the planes, but I don’t. I check the engines and repair them when something is wrong. You need to be very careful, so we always check each other’s work.' }),
  V('Petra ___ as a carpenter since 2021, and she still enjoys it.', 'has worked',
    [['worked','Så skriver man om något som är klart. Vad visar ”still”?'],['is working','Så skriver man om det som händer just nu. Vilken form behövs när ”since” visar när det började?']],
    ['När började Petra, och arbetar Petra kvar?','”Since” visar att något har pågått från en viss tid fram till nu. Vilken tidsform hör ihop med det?'],
    '”Since 2021” och ”still” visar att det började då och pågår än. Då blir det present perfect: ”has worked”.', VERB),
  V('My neighbour ___ jobs two years ago. Now she drives a train.', 'changed',
    [['has changed','Så skriver man när det inte sägs när något hände. Vad säger ordet ”ago”?'],['changes','Så skriver man om en vana. Vad säger ordet ”ago”?']],
    ['Vilka ord berättar när det hände?','”Ago” betyder ”för … sedan”. Med en bestämd tid i dåtid används past simple.'],
    '”Two years ago” säger när det hände. Då blir det past simple: ”changed”.', VERB),
  V('Which sentence has a mistake?', 'I’m interested in help people.',
    [['I’m good at helping people.','”At” följs av ett verb. Vilken ändelse ska det ha, och har det den?'],['I’d like to help people at work.','Efter ”to” kommer verbet. Ska det ha någon ändelse då?']],
    ['Vad står direkt före ordet ”help” eller ”helping” i varje mening?','Efter små ord som in och at får verbet -ing. Efter ”to” i ”I’d like to” får det ingen ändelse.'],
    'Efter ”in” får verbet -ing: ”I’m interested in helping people.”', { instr:'Hitta meningen med ett fel.' }),
  S('At the moment, my sister ___ (train) to be an electrician.', 'is training', ['’s training'],
    [['trains','Så skriver man om en vana. Vad betyder ”at the moment”?'],['training','Ändelsen är rätt. Vilket hjälpord saknas före?'],['are training','Ändelsen är rätt. Men passar ”are” till ”my sister”?'],['trained','Så skriver man om något som är klart. Vad betyder ”at the moment”?'],['has trained','Då är utbildningen klar. Vad betyder ”at the moment”?']],
    ['Vad betyder ”at the moment”?','Det pågår just nu. Använd am, is eller are och verbet med -ing.'],
    '”At the moment” betyder just nu. ”My sister” är en person (she), så det blir ”is training”. ”Train to be” betyder att utbilda sig till.', { instr:'Skriv verbet i rätt form. Det behövs två ord.' })
];

const J3 = [
  V('Which order goes from the least certain to the most certain?', 'B – C – A',
    [['C – B – A','Slutet stämmer. Vilket är mest osäkert, ”might” eller ”planning to”?'],['B – A – C','Början stämmer. Vad är säkrast, något man planerar eller något som redan har börjat?'],['A – C – B','Du har en tydlig ordning. Men i vilken ände ska den börja?']],
    ['Vilken mening betyder ”kanske”?','Jämför sedan en plan med något som redan har hänt. Vilket är säkrast?'],
    '”Might” betyder kanske. ”I’m planning to” är en plan, men den kan ändras. ”I have started” har redan hänt.', { instr:'Välj rätt ordning.', figure:FIG.lastext('Three sentences', ['A. I have started a course in first aid.', 'B. I might take a course in first aid.', 'C. I’m planning to take a course in first aid.'], 'en') }),
  V('Amina ___ her own company in 2020, and so far she ___ more than fifty websites.', 'started – has built',
    [['has started – built','Vilken lucka hör ihop med ett bestämt år, och vilken hör ihop med ”so far”?'],['started – built','Den första luckan stämmer. Vad betyder ”so far”, och är det slut?'],['has started – has built','Den andra luckan stämmer. Vad behövs när man säger ett bestämt år?']],
    ['Vilket tidsuttryck hör till vilken lucka?','”So far” betyder ”hittills”, alltså fram till nu. Vilken tidsform passar till det?'],
    '”In 2020” är en bestämd tid: ”started”. ”So far” gäller fram till nu: ”has built”.', { instr:'Välj rätt form av verben till båda luckorna.' }),
  V('What does the story about Idris show?', 'New technology can change the tasks in a job.',
    [['New technology takes away most jobs in the end.','Har Idris kvar sitt jobb? Vad säger texten om hur säkert man vet något om framtiden?'],['New technology is only for people with long training.','Hur lång var kursen som Idris gick?']],
    ['Vad gjorde Idris förut, och vad gör Idris nu?','Jämför arbetsuppgifterna. Vad har försvunnit, vad är nytt, och vad är kvar?'],
    'Idris har kvar sitt jobb men gör andra saker: kontrollerar robotar i stället för att lyfta lådor. Det visar att teknik kan ändra uppgifterna.', { ...LAS, figure:IDRIS }),
  V('Which word shows that the writer is not completely sure about the future?', 'probably',
    [['useful','Det betyder ”användbar”. Säger det något om hur säkert det är?'],['different','Det ordet handlar om hur jobbet är i dag. Vilket ord säger hur säkert något är?'],['still','Det betyder ”fortfarande”. Säger det något om framtiden?']],
    ['I vilket stycke skriver författaren om framtiden?','Pröva att ta bort ett ord i taget ur meningen om framtiden. När låter den plötsligt helt säker?'],
    '”Probably” betyder troligen. Med ord som probably, might och could visar man att man inte är helt säker.', { ...LAS, figure:IDRIS }),
  V('What has Noor decided to do?', 'Study construction after Year 9',
    [['Work as an artist in the future','Vilket ord använder Noor om att bli konstnär? Är det bestämt?'],['Live abroad for a year after school','Vilket ord använder Noor om året utomlands? Är det bestämt?']],
    ['Noor nämner tre saker. Vilken fras hör till vilken?','Jämför ”might”, ”planning to” och ”hope to”. Vilken av dem visar ett beslut?'],
    'Noor säger ”I’m planning to study construction”. ”I might” är ett kanske, och ”I hope to” är en förhoppning.',
    { ...LYSSNA, audio:'Hi, it’s Noor. I love drawing, so people think I’m going to be an artist. Well, I might, but I don’t know. This is what I do know. After Year 9, I’m planning to study construction, because I want to learn how houses are built. And one day I hope to live abroad for a year.' }),
  V('Sam says: “I’m interested in animals, but I don’t want to be a vet.” Which question shows that you have listened?', 'What other jobs with animals could suit you?',
    [['Why would you like to work as a vet one day?','Vad sa Sam om att bli veterinär?'],['What are you planning to do in the summer holiday?','Det är en vänlig fråga. Men hör den ihop med det Sam just berättade?']],
    ['Vilka två saker får man veta om Sam?','En bra följdfråga bygger vidare på båda. Vad kan man bli nyfiken på?'],
    'Frågan bygger på båda sakerna: Sam gillar djur men vill inte bli veterinär. Då är det naturligt att fråga om andra jobb med djur.', { instr:'Välj den bästa följdfrågan.' }),
  V('“I have applied for a summer job yesterday. I haven’t got an answer yet, but I hope to start in June.” Which change makes the text correct?', 'have applied → applied',
    [['haven’t got → don’t get','Vad visar ordet ”yet”? Vilken tidsform brukar höra ihop med det?'],['hope to start → hope starting','Vad kommer efter ”hope”: ”to” och verbet, eller ett verb på -ing?']],
    ['Vilka tidsord finns i texten, och vilket verb hör de till?','”Yesterday” och ”yet” hör ihop med olika tidsformer. Stämmer båda?'],
    '”Yesterday” säger när det hände, så det blir past simple: ”I applied for a summer job yesterday.” ”Yet” passar med ”haven’t got”.', { instr:'Hitta felet och välj rättningen.' }),
  V('Which sentence connects an interest and a skill to a job?', 'I love maps and I’m good at planning, so I could plan bus routes.',
    [['I love maps, and I’m planning to put a very big one up in my room.','Här finns ett intresse. Men finns det något yrke eller någon arbetsuppgift?'],['I could plan bus routes, because the bus office is close to my home.','Här finns ett jobb. Men är skälet ett intresse, en färdighet eller något annat?']],
    ['Vilka tre delar ska finnas i meningen?','”I love” visar ett intresse och ”I’m good at” en färdighet. Vilket litet ord kan leda vidare till ett jobb?'],
    'Meningen har alla tre delarna: ett intresse (maps), en färdighet (planning) och ett jobb (plan bus routes). ”So” binder ihop dem.', { instr:'Jämför meningarna.' }),
  S('Kim has already ___ (write) two job applications this week.', 'written', [],
    [['wrote','Det är verbets andra form. Vilken form behövs efter ”has”?'],['writed','”Write” är ett oregelbundet verb. Hur slutar den tredje formen av till exempel ”ride”?'],['writen','Du är nära! En av bokstäverna ska vara dubbel. Vilken?'],['write','Det är grundformen. Vilken form behövs efter ”has”?'],['writing','Så skriver man efter am, is och are. Vilken form behövs efter ”has”?']],
    ['Vilket hjälpord står före luckan?','”Write” böjs på samma sätt som ”ride”. Vilken är den tredje formen?'],
    'Efter ”has” kommer verbets tredje form: write, wrote, written. ”Application” betyder ansökan.', { instr:'Skriv verbet i rätt form.' })
];

omrade({ arskurs:'8', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak8-our-planet', spar:1, uppgift:P1[1] },
    { del:'engelska-ak8-jobs-and-future', spar:1, uppgift:J1[2] },
    { del:'engelska-ak8-our-planet', spar:1, uppgift:P1[4] },
    { del:'engelska-ak8-jobs-and-future', spar:2, uppgift:J2[1] },
    { del:'engelska-ak8-our-planet', spar:2, uppgift:P2[2] },
    { del:'engelska-ak8-jobs-and-future', spar:2, uppgift:J2[3] },
    { del:'engelska-ak8-our-planet', spar:3, uppgift:P3[5] },
    { del:'engelska-ak8-jobs-and-future', spar:3, uppgift:J3[1] }
  ],
  delar:{
'engelska-ak8-our-planet': {
  titel:'Our planet',
  forklaring:[
    'När du pratar om en miljöfråga på engelska kan du ta tre steg: problemet, ett [[skäl|reason]] eller ett faktum, och ett [[förslag|suggestion]].',
    'Förslag kan börja på olika sätt: ”We could …”, ”I think we should …”, ”Why don’t we …?” eller ”What about …?”. Efter could, should och ”Why don’t we” kommer verbet direkt: ”We could swap books.” Efter ”What about” får verbet -ing: ”What about swapping books?”',
    'Svara på andras förslag med ett skäl: ”I agree, because …” eller ”That’s a good idea, but …”.',
    'Tidsformen visar när något händer. Just nu: ”We are planting trees.” Vana: ”We recycle paper every week.” Från förr fram till nu: ”We have sorted our waste since 2022.” ([[present perfect]]) En bestämd tid som har passerat: ”We cleaned the beach last spring.” ([[past simple]]) Bra ord att kunna: [[waste]], [[recycle]], [[reuse]], [[swap]] och [[switch off]].'
  ],
  exempel:{ titel:'Exempel: Prata om skräp på skolgården', steg:[
    'Problemet: ”There is a lot of litter in our playground.”',
    'Skälet: ”That is a problem because birds can eat small pieces of plastic.”',
    'Förslaget: ”We could put more bins near the benches.”',
    'En kompis svarar: ”That’s a good idea, but who will empty them?”',
    'Du svarar: ”We could ask the caretaker.”'] },
  ord:{
    'reason':'Skäl, alltså varför något är som det är eller varför man tycker något.',
    'suggestion':'Förslag, alltså en idé om vad man kan göra.',
    'present perfect':'Have eller has och verbets tredje form: we have started, she has seen.',
    'past simple':'Verbformen för dåtid: we started, she saw.',
    'waste':'Avfall, sopor. Som verb: att slösa.',
    'recycle':'Återvinna, alltså göra nytt material av gamla saker.',
    'reuse':'Återanvända, alltså använda samma sak igen.',
    'swap':'Byta saker med någon.',
    'switch off':'Stänga av.',
    'deposit':'Pant, alltså pengar man får tillbaka när man lämnar in en burk eller flaska.',
    'crops':'Grödor, alltså växter som odlas till exempel till mat.',
    'council':'Kommunen, alltså de som styr en stad eller ett område. En ”pupil council” är ett elevråd.',
    'caretaker':'Vaktmästare.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 5–8 meningar på engelska om en miljöfråga på en skola eller där du bor. Berätta om problemet, ge ett skäl eller ett faktum, skriv något som redan har gjorts och kom med ett förslag. Du får hitta på en skola.',
    checklista:['Har du skrivit 5–8 meningar?','Berättar du vad problemet är, och ger du ett skäl med because?','Har du med något som har gjorts, till exempel We have started … eller Last year we planted …?','Ger du minst ett förslag med We could, I think we should, Why don’t we eller What about?','Använder du past simple när du säger exakt när något hände?'],
    exempel:'There is a problem at our school. The lights are often …',
    modell:{
      1:'There is a problem in our classroom. The lights are often on when nobody is there. That is bad because it wastes energy. We have put a small sign on the door. I think we should also choose a “light helper” every week.',
      2:'Many pupils at our school buy water in plastic bottles. That is a problem because plastic can stay in nature for a very long time. Last year the school put in a water tap, but it is hard to find. We have made a map that shows where it is. We could also sell bottles with the school’s name on them. Why don’t we ask the art class to design one?',
      3:'Our school has a big box of lost clothes, and nobody comes to collect them. This matters because it takes water and energy to make new clothes. In March we organised a swap day, and about half of the clothes got new owners. Since then, two other classes have asked us for help. I think we should have a swap day every term. Some people say that it takes too much time. That is true if one class does everything, but we could share the work. What about starting with a small group from each year?'
    }
  }
},
'engelska-ak8-jobs-and-future': {
  titel:'Jobs and the future',
  forklaring:[
    'Beskriv ett yrke med tre saker: var man arbetar, vad man gör och vad man behöver vara bra på. ”A gardener works in a park. She plants flowers. You need to be careful.”',
    'Koppla ihop ett intresse och en [[färdighet|skill]] med ett yrke: ”I’m interested in music and I’m good at explaining things, so I could …” Efter in och at får verbet -ing: ”good at fixing bikes”.',
    'Fyra fraser visar hur säker du är på framtiden. ”I’d like to …” är något du skulle vilja. ”I might …” betyder kanske. ”I hope to …” är en förhoppning. ”I’m planning to …” är något du har bestämt. Efter might kommer verbet utan to: ”I might study music.”',
    'Berätta om arbete med rätt tidsform: ”She has had this job since 2021” ([[present perfect]], det pågår än), men ”She started in 2021” ([[past simple]], en bestämd tid). Bra ord att kunna: [[workplace]], [[apprentice]] och [[company]].'
  ],
  exempel:{ titel:'Exempel: Från intresse till plan', steg:[
    'Intresse: ”Leo is interested in food.”',
    'Färdighet: ”He is good at working in a team.”',
    'Yrke: ”He could be a chef, because chefs work together in a kitchen.”',
    'Hur säker är Leo? Leo har inte bestämt sig, så ”might” passar.',
    'Framtiden: ”He might take a cooking course next year.”'] },
  ord:{
    'skill':'Färdighet, alltså något man kan och har övat på.',
    'present perfect':'Have eller has och verbets tredje form: I have worked, she has written.',
    'past simple':'Verbformen för dåtid: I worked, she wrote.',
    'workplace':'Arbetsplats.',
    'apprentice':'Lärling, alltså någon som lär sig ett yrke på en arbetsplats.',
    'company':'Företag.',
    'warehouse':'Lager, alltså en stor byggnad där man förvarar varor.',
    'carpenter':'Snickare.',
    'engine':'Motor.',
    'application':'Ansökan.',
    'construction':'Bygg, alltså att bygga hus, vägar och annat.'
  },
  antal:8,
  spar:{ 1:J1, 2:J2, 3:J3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 5–8 meningar på engelska om en person och framtiden. Du får skriva om dig själv eller hitta på en person. Berätta om ett intresse, en färdighet, ett yrke som kan passa och planer för framtiden.',
    checklista:['Har du skrivit 5–8 meningar?','Har du med ett intresse (interested in) och en färdighet (good at)?','Berättar du vad man gör i yrket eller var man arbetar?','Använder du minst två av fraserna would like to, planning to, might och hope to?','Ger du minst ett skäl med because?'],
    exempel:'Alex is interested in … and good at …, so …',
    modell:{
      1:'Alex is interested in cars and good at repairing things. He could be a mechanic. A mechanic works in a garage and repairs engines. He would like to try this job because it is practical. Next year, he might visit a garage for a day.',
      2:'I’m interested in languages, and I’m good at listening. I’d like to be an interpreter, because interpreters help people understand each other. They work in hospitals, in courts and at meetings. You need to be calm and careful in this job. I’m planning to study Spanish at upper secondary school. I also hope to spend a summer in Spain.',
      3:'Tove has always been interested in the weather, and she is good at maths. She would like to be a meteorologist, because she wants to know why storms happen. Meteorologists study data from satellites and weather stations, and they often work in teams. Last year Tove built a small weather station, and she has written down the temperature every day since then. She is planning to take science courses at upper secondary school. She might also learn programming, because computers do more and more of the calculations. She knows that her plans may change, but she hopes to work with something that makes her curious.'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception === */
/* Alla nyheter, broschyrer och scheman är egna. Personerna, orterna och händelserna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan är på engelska om inget annat anges. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', lang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
const SV = { lang:undefined };                       /* svensk fråga, svenska alternativ */
const T = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');

/* ---------- Del 1: Understanding the news (engelska-ak8-understanding-news) ---------- */
const TUNNEL = T('Pupils Paint a Grey Tunnel', [
  'Twenty-four pupils from Hillside School painted the walking tunnel under Station Road in Eastmere last Saturday.',
  'The tunnel was dark, and many younger children did not like walking through it. Two local artists helped the pupils, and the work took six hours. The town paid £600 for the paint.',
  '“It is the most beautiful place in town now,” says Ines Novak, 14.',
  'Karl Webb walks through the tunnel every day. “The colours are far too bright,” he says.',
  'In May, the town will decide if the pupils can paint a second tunnel.']);
const MATSVINN = T('School Throws Away Half as Much Food', [
  'The canteen at Park Lane School threw away half as much food last week as the week before. The reason is a new test with small tasting spoons.',
  'Pupils can now taste the food before they fill their plates. In the first week, before the test, 40 kilos of food went in the bin. In the second week, it was 20 kilos.',
  '“We weigh the leftovers every afternoon,” says Adam Osman, who works in the kitchen.',
  '“Every school should do this,” says Lily Marsh, 15. The test continues until the end of term.']);
const GATAN = T('Town Tests Car-Free Sundays', [
  'Mill Street in Eastmere was closed to cars on four Sundays in June. The council wanted to see how people would use the street.',
  'Of the 300 visitors who answered a survey in the street, 180 wanted the car-free Sundays to continue.',
  '“It was wonderful to hear voices instead of engines,” says Dina Holm, who runs the bakery. The bakery sold 15 per cent more than on a normal Sunday.',
  'Pete Lowe, who owns the furniture shop, sold less. “Nobody carries a sofa home on the bus,” he says.',
  'The council will decide on 12 September.']);
const NYHET = 'Läs nyheten och välj det svar som passar bäst.';
const TU = { instr:NYHET, figure:TUNNEL }, MA = { instr:NYHET, figure:MATSVINN }, GA = { instr:NYHET, figure:GATAN };
const POKAL = { instr:'Lyssna på radionyheten och svara på frågan.', audio:'Good evening. This is Radio Eastmere. A silver cup that disappeared from Hillside School thirty years ago is back. On Monday, a builder found it behind a wall in the old sports hall. Nobody knows how it got there. From Friday, you can see the cup in the school library.' };
const ISHALL = { instr:'Lyssna på radionyheten och svara på frågan.', audio:'This is the news from Radio Eastmere. The ice rink will open on Saturday, two weeks later than planned. The ice was ready in October, but the new lights did not work. More than two hundred people have already booked tickets for the first day. “This will be the best winter ever,” says ice hockey coach Omar Reed. The rink will be open until the end of March.' };
const TORGET = { instr:'Lyssna på reportaget och svara på frågan.', audio:'Good morning. This is Lea Brook for Radio Eastmere. The Saturday market moved from the car park to the town square last week. The council counted nine hundred visitors, compared with six hundred the week before. Flower seller Ali Moss sold everything before noon, and he hopes the market will stay in the square. I’m not so sure. For me, the old market had more charm. The council will count the visitors again next Saturday.' };

const U1 = [
  V('What is the article mainly about?', 'Pupils who have painted a tunnel',
    [['Artists who are opening a shop in town','Vad gör konstnärerna i nyheten? Vilka hjälper de?'],['A road that is closed for repairs','Vägen nämns, men vad är det som har hänt under den?']],
    ['Vilka delar av en nyhet berättar det viktigaste?','Läs rubriken och det första stycket en gång till. Vem har gjort något, och vad?'],
    'Rubriken och ingressen säger samma sak: elever har målat en tunnel. Konstnärerna och vägen är detaljer.', TU),
  V('When did the pupils paint the tunnel?', 'Last Saturday',
    [['In May','Vad ska hända i maj: har det hänt, eller är det ett beslut som kommer?'],['Every day','Vem gör något varje dag i nyheten, och vad?']],
    ['Vilket av orden who, what, where och when hör ihop med frågan?','Ingressen, det första stycket, brukar svara på när något hände.'],
    'Ingressen säger ”last Saturday”, alltså i lördags. I maj ska staden fatta ett beslut.', TU),
  V('Vad berättar ingressen (”the lead”) i en nyhetstext?', 'Det viktigaste i nyheten',
    [['Vad läsarna tycker om nyheten','Kan läsarna ha tyckt något innan de har läst? Vad behöver de veta först?'],['Vem som har tagit bilderna','Är det något som läsaren måste veta för att förstå nyheten?']],
    ['Var i en nyhet står ingressen?','Den kommer direkt efter rubriken. Vad vill en läsare veta först?'],
    'Ingressen berättar det viktigaste först: ofta vem, vad, var och när. Detaljer och citat kommer längre ner.', { ...SV, instr:'Tänk på hur en nyhet är uppbyggd.' }),
  V('Which sentence is a fact?', 'The town paid £600 for the paint.',
    [['The colours are far too bright.','Kan man mäta när en färg är ”för” stark, eller är det något någon tycker?'],['It is the most beautiful place in town now.','Skulle alla i staden hålla med om det?']],
    ['Vilken av meningarna kan du kontrollera?','En åsikt handlar om vad någon tycker. Vilka meningar skulle två personer kunna svara olika på?'],
    'Man kan kontrollera vad färgen kostade. Vad som är vackrast eller för starkt tycker människor olika om.', { instr:'Skilj på fact och opinion.' }),
  V('Which sentence is an opinion?', 'Every school should do this.',
    [['The canteen weighs the leftovers every day.','Går det att kontrollera om köket väger maten?'],['The test continues until the end of term.','Går det att ta reda på hur länge testet pågår?']],
    ['Vilken mening säger vad någon tycker?','Fråga om varje mening: ”Can I check it?” Vilken får svaret nej?'],
    '”Should” betyder borde. Meningen säger vad någon tycker att skolor ska göra. De andra två går att kontrollera.', { instr:'Skilj på fact och opinion.' }),
  V('What is the news mainly about?', 'Something lost has been found.',
    [['Something has been stolen.','När försvann pokalen? Vad har hänt med den nu?'],['A new library is opening.','Biblioteket nämns, men vad ska man kunna se där?']],
    ['Vad har hänt den här veckan i nyheten?','”Disappeared” betyder försvann. Vad betyder det att något ”is back”?'],
    'En pokal som försvann för trettio år sedan är tillbaka. Det är huvudinnehållet.', POKAL),
  V('Where was the cup found?', 'Behind a wall',
    [['In the library','Vad händer i biblioteket: hittades pokalen där, eller ska den visas där?'],['Under the floor','Hör du ordet ”floor”? Vad säger rösten om sporthallen?']],
    ['Vilken sorts svar söker du när frågan börjar med ”where”?','Två platser nämns. På vilken låg pokalen gömd, och på vilken ska den visas?'],
    'Byggnadsarbetaren hittade den ”behind a wall in the old sports hall”. I biblioteket ska den visas från och med fredag.', POKAL),
  V('You read about a film. Which sentence is a fact?', 'The film lasts 130 minutes.',
    [['The film was a bit too long.','Vad är för långt? Skulle alla svara likadant?'],['The music was amazing.','Går det att kontrollera, eller är det något någon tycker?'],['The actors were great.','Går det att bevisa, eller är det ett omdöme?']],
    ['Vilken mening kan du kontrollera?','Tre av meningarna säger vad någon tycker. Vilka ord visar det?'],
    'Filmens längd går att mäta. ”Too long”, ”amazing” och ”great” visar vad någon tycker.', { instr:'Skilj på fact och opinion.' }),
  () => numQ({ lang:'en', instr:'Läs nyheten. Skriv svaret som ett tal.', figure:MATSVINN, prompt:'How many kilos of food did the canteen throw away in the second week?', answer:20,
    wrongs:[[40,'Vilken vecka gäller det talet: veckan före testet eller veckan med testet?'],[15,'Vad är det som är 15 i nyheten: kilo eller någons ålder?']],
    hints:['Vilket ord i frågan visar vilken vecka det gäller?','Det finns flera tal i texten. ”First” och ”second” hjälper dig att välja rätt.'],
    solution:'Den andra veckan slängdes 20 kilo. Första veckan, före testet, var det 40 kilo.' })
];

const U2 = [
  V('What is the main idea of the article?', 'The school throws away less food than before.',
    [['The school has stopped serving lunch until the end of term.','Vad är det som pågår terminen ut?'],['The pupils want to cook the food in the school kitchen.','Vad får eleverna göra nu innan de tar mat?']],
    ['Vad har ändrats från den första veckan till den andra?','Läs rubriken och ingressen. Vilket alternativ säger samma sak med andra ord?'],
    'Rubriken och ingressen berättar att matsvinnet har halverats. Skedarna och vägningen är detaljer som förklarar hur.', MA),
  V('Which question does the lead (the first paragraph) not answer?', 'Why did they do it?',
    [['Where did it happen?','Nämner det första stycket någon väg eller stad?'],['When did it happen?','Nämner det första stycket någon dag?'],['Who did it?','Nämner det första stycket någon grupp eller skola?']],
    ['Vilka fyra saker brukar en ingress berätta?','Läs bara det första stycket. Pröva en fråga i taget och se om du får svar.'],
    'Ingressen säger vem, vad, var och när. Skälet kommer i nästa stycke: tunneln var mörk, och många yngre barn tyckte inte om att gå där.', TU),
  V('Which words show that Karl Webb gives an opinion?', '“far too bright”',
    [['“every day”','Går det att kontrollera hur ofta Karl går genom tunneln?'],['“a second tunnel”','Är det Karl som säger de orden? Visar de vad någon tycker?'],['“walks through”','Säger de orden vad Karl gör eller vad Karl tycker?']],
    ['Vad tycker Karl om tunneln?','Leta efter ord som värderar, alltså säger om något är bra eller dåligt.'],
    '”Far too bright” betyder alldeles för starka. Vad som är ”för” mycket är något man tycker. Att Karl går där varje dag går att kontrollera.', TU),
  V('“It is the most beautiful place in town now,” says Ines Novak. What is a fact here?', 'Ines said these words.',
    [['The tunnel is the most beautiful place.','Går det att mäta vad som är vackrast?'],['The tunnel is more beautiful than it was.','Kan alla kontrollera det, eller handlar det om vad man tycker?']],
    ['Vad kan reportern bevisa med en inspelning?','Skilj på två saker: att någon sa något, och det som personen sa.'],
    'Att Ines sa meningen är ett faktum: reportern hörde det. Det Ines säger om hur vacker tunneln är är en åsikt.', { instr:'Läs citatet och svara på frågan.' }),
  V('Which headline fits this lead best? “Eastmere’s oldest cinema will open again on 3 October after a year of repairs.”', 'Old Cinema Opens Again in October',
    [['Old Cinema Needs a Year of Repairs','Är reparationerna något som väntar, eller är de klara?'],['New Cinema Opens in Eastmere','Är biografen ny, enligt ingressen?']],
    ['Vad är nyheten: det som har varit eller det som ska hända?','Kontrollera varje ord i rubriken mot ingressen: ”old” eller ”new”, före eller efter reparationen?'],
    'Nyheten är att den gamla biografen öppnar igen den 3 oktober. Reparationerna är redan gjorda då.', { instr:'Välj den rubrik som stämmer med ingressen.' }),
  V('Why is the ice rink opening late?', 'There was a problem with the lights.',
    [['There was a problem with the ice.','När var isen klar? Vad fungerade inte?'],['Too few people had booked tickets.','Hur många har bokat, enligt nyheten? Låter det lite?']],
    ['Vilket litet ord visar att något inte gick som planerat?','Rösten säger att en sak var klar, ”but …”. Vad kommer efter ”but”?'],
    'Isen var klar i oktober, men den nya belysningen fungerade inte: ”the new lights did not work”.', ISHALL),
  V('Which piece of information is an opinion?', 'It will be the best winter ever.',
    [['People have booked tickets for Saturday.','Kan man räkna bokningarna?'],['The rink will be open until March.','Kan man slå upp när ishallen stänger?']],
    ['Vem i nyheten säger vad den personen tycker?','Två av uppgifterna går att kontrollera i ishallens schema eller bokningar. Vilken går inte att kontrollera?'],
    'Tränaren säger att det blir den bästa vintern någonsin. Vad som är bäst tycker människor olika om. Resten går att kontrollera.', ISHALL),
  V('Adam Osman says: “We weigh the leftovers every afternoon.” Fact or opinion?', 'Fact, because you can check if they do it.',
    [['Opinion, because it is something a person says.','Är allt som står i ett citat åsikter? Hur skulle du kunna kontrollera det Adam säger?'],['Opinion, because there is no number in it.','Måste ett faktum innehålla en siffra?']],
    ['Vad behöver du fråga dig för att skilja fakta från åsikt?','Tänk dig att du besöker köket en eftermiddag. Vad kan du se?'],
    'Man kan besöka köket och se om de väger maten. Ett citat kan alltså innehålla fakta, även utan siffror.', { instr:'Välj rätt svar med rätt förklaring.' }),
  V('Which sentence is the best lead for a news article?', 'Two pupils repaired forty old bikes last week.',
    [['“It was hard work, but I loved it,” says one of the pupils.','Vet läsaren vad ”it” är om texten börjar så?'],['One of the bikes was green and had a very old bell.','Är det det viktigaste i nyheten, eller en detalj?']],
    ['Vad vill läsaren veta allra först?','En ingress svarar på flera av frågorna who, what, where och when. Vilken mening svarar på flest?'],
    'Meningen säger vem (two pupils), vad (repaired forty old bikes) och när (last week). Citatet och den gröna cykeln passar längre ner.', { instr:'Välj den bästa ingressen.' })
];

const U3 = [
  V('Which headline is the most neutral?', 'Mill Street Closed to Cars on Four Sundays',
    [['Mill Street Finally Free from Noisy Cars','Vad tycker den som skriver ”finally” och ”noisy”?'],['Shops Suffer as Mill Street Shuts Out Drivers','Gick det dåligt för alla affärer i nyheten?']],
    ['Vilka ord i rubrikerna visar vad skribenten tycker?','En neutral rubrik säger vad som har hänt utan att ta ställning. Stryk ord som värderar.'],
    '”Finally” och ”noisy” tar ställning för testet, och ”suffer” tar ställning emot. Den neutrala rubriken säger bara vad som hände.', { instr:'Läs nyheten och jämför rubrikerna.', figure:GATAN }),
  V('The bakery sold 15 per cent more. What does the article not tell us?', 'Whether the car-free street was the reason',
    [['Whether that was more than on a normal Sunday','Vad jämförs försäljningen med i nyheten?'],['Whether the person who runs the bakery liked the test','Vad säger Dina Holm om ljudet på gatan?']],
    ['”Whether” betyder om (om något är så eller inte). Vad mer kan påverka hur mycket ett bageri säljer?','Att två saker händer samtidigt betyder inte att den ena orsakar den andra. Vilket samband är inte bevisat?'],
    'Försäljningen gick upp under testet, men kanske var det fint väder eller något på gång i staden. Nyheten säger inte vad som var orsaken.', GA),
  V('Why does Pete Lowe talk about a sofa?', 'To explain why his customers need cars',
    [['To show that the buses should be bigger','Vad handlar testet om: bussarna eller bilarna?'],['To get readers to come and buy a sofa','Vad har just sagts om hur mycket Petes affär sålde?']],
    ['Vad säljer Pete, och hur får kunderna hem det?','Pete säger inte rakt ut vad problemet är. Vad händer med en möbelaffär när inga bilar får köra fram?'],
    'Pete sålde mindre. Soffan är ett exempel som visar varför kunderna behöver bil för att handla hos Pete.', GA),
  V('The survey was done in the street. Whose views are probably missing?', 'People who stayed away on those Sundays',
    [['People who enjoyed walking in the street','Var fanns de personerna när frågorna ställdes?'],['People who wanted the test to continue','Vad svarade 180 av de 300?']],
    ['Var måste man vara för att få svara på frågorna?','Tänk på vilka som inte kom till gatan de söndagarna. Vad kan de tycka?'],
    'Bara de som var på gatan fick frågan. De som höll sig borta, till exempel för att de behövde bil, kom inte med. Då kan resultatet bli skevt.', GA),
  V('Which sentence contains both a fact and an opinion?', 'The test lasted four Sundays, which was too short.',
    [['The council will meet on 12 September to decide about the street.','Finns det något ord i meningen som värderar?'],['It was a wonderful idea, and the town should do it every year.','Finns det något i meningen som går att kontrollera?']],
    ['Vilken mening har en del som går att kontrollera och en del som inte gör det?','Dela varje mening i två halvor. Fråga om varje halva: ”Can I check it?”'],
    'Att testet varade fyra söndagar går att kontrollera. Att det var för kort är en åsikt.', { instr:'Skilj på fact och opinion.' }),
  V('Which is the best evidence that the article tries to be fair?', 'It quotes shop owners with different experiences.',
    [['It tells us exactly when the council will decide.','Visar ett datum att flera sidor får komma till tals?'],['It uses numbers in more than one of the paragraphs.','Kan en text med många siffror ändå vara ensidig?']],
    ['Vad menas med att en nyhet är rättvis (”fair”)?','Titta på vilka som får säga något i nyheten. Tycker de samma sak?'],
    'Bagaren tyckte om testet och möbelhandlaren sålde mindre. När flera sidor får komma till tals kan läsaren själv ta ställning.', GA),
  V('What does the reporter, Lea Brook, think?', 'The old market was nicer.',
    [['The market should stay in the square.','Är det reportern eller någon annan som hoppas på det?'],['The council counted the visitors wrongly.','Säger reportern något om att siffrorna inte stämmer?']],
    ['Var i reportaget börjar reportern tala om sig själv?','Lyssna efter ”I” och ”for me”. ”Charm” är något positivt.'],
    'Reportern säger ”I’m not so sure” och ”For me, the old market had more charm”. Det är en åsikt mitt bland fakta. Det är Ali Moss som vill att marknaden stannar på torget.', TORGET),
  V('Which piece of information can you check?', 'More people came to the square.',
    [['The old market had more charm.','Hur skulle man kunna mäta charm?'],['The square is the right place for a market.','Skulle Lea och Ali svara likadant på det?']],
    ['Vad har kommunen gjort som ger säkra uppgifter?','Lyssna efter siffror som jämförs: ”compared with”. Vad visar de?'],
    'Kommunen räknade niohundra besökare, mot sexhundra veckan före. De andra två säger vad någon tycker.', TORGET),
  V('Put the parts of the article in the usual order.', 'B – C – D – A',
    [['C – B – A – D','Vad står alltid överst i en nyhet?'],['B – A – D – C','Förstår läsaren citatet om ingressen inte har kommit än?'],['D – C – B – A','Är lappen i radion det viktigaste, eller en detalj?']],
    ['Vilken del är rubriken, och vilken är ingressen?','Efter rubriken och ingressen kommer detaljerna. Vilken del måste läsaren känna till för att förstå vem som ringde?'],
    'Rubriken (B) kommer först och sedan ingressen med det viktigaste (C). Detaljen om lappen (D) förklarar hur eleven hittade ägaren, och sist kommer ägarens citat om samtalet (A).',
    { instr:'Läs delarna och välj rätt ordning: rubrik, ingress, detalj, citat.', figure:T('Four parts of an article', ['A: “I couldn’t believe it when the phone rang,” says the owner.', 'B: Old Radio Goes Home', 'C: A pupil at Hillside School bought an old radio at a market on Sunday and gave it back to its first owner.', 'D: Inside the radio was a note with a name and a phone number, so the pupil called.']) })
];

/* ---------- Del 2: Skim and scan (engelska-ak8-skim-and-scan) ---------- */
const SOMN = T('Why Do We Need Sleep?', [
  'We spend about a third of our lives asleep. The body rests, but the brain is busy all night.',
  'Sleep helps us to remember. During the day, we take in a lot of new information. While we sleep, the brain works on it and stores parts of it. This is one reason why a good night’s sleep before a test can help.',
  'Sleep is also important for our mood. After a short night, many people get annoyed more quickly and find it harder to concentrate.',
  'Experts recommend eight to ten hours a night for teenagers. But during the teenage years, the body’s inner clock changes. Many teenagers do not feel tired until late in the evening, so it is hard to get up early.',
  'There are some simple ways to sleep better. Try to go to bed at about the same time every night. Put your phone away an hour before bedtime. Keep your bedroom dark, quiet and cool.']);
const MUSEUM = T('Eastmere Toy Museum', ['Three floors of toys from 1850 to today'])
  + T('Opening hours', ['Every day except Monday, 10.00–17.00. The café closes at 16.30.'])
  + T('Tickets', ['Adults £8, students £5. Children under six go free.'])
  + T('How to get here', ['Take bus number 12 from the station and get off at the third stop.']);
const LAGER = T('Lakeside Summer Camp – your day', [
  '8.00 Breakfast in the main hall',
  '9.30–12.00 Group A: canoeing. Group B: climbing.',
  '12.15 Lunch by the lake',
  '13.30–16.00 Group A: climbing. Group B: canoeing.',
  'Good to know: Wear good shoes for climbing. On Thursday, everybody goes to the pool after lunch, so bring your swimming things.']);
const KLUBBAR = T('After-school clubs – autumn', [
  'Pottery: Mondays 16.00–17.30. Ages 12 and up. £4 each time. Free tea and biscuits.',
  'Drone club: Tuesdays 17.00–18.30. Ages 13–16. Free. Sign up by 1 October.',
  'Comic drawing: Wednesdays 15.30–17.00. Ages 10–14. £2 each time. Bring your own pencils.',
  'Board games: Wednesdays 18.00–20.00. All ages. Free. No need to sign up.',
  'Cooking: Thursdays 16.30–18.30. Ages 13 and up. £3 each time. Bring a lunch box.']);
const LOV = T('Why Do Leaves Change Colour?', [
  'In summer, most leaves are green. The green colour comes from chlorophyll, which helps the tree to use energy from the sun.',
  'In autumn, the days get shorter and colder. The tree stops making chlorophyll, and the green colour slowly disappears.',
  'Yellow and orange have been in the leaf all the time. We just couldn’t see them, because there was so much green.',
  'Red is different. Many trees with red leaves make the red colour in autumn.']);
const SO = { instr:'Använd texten och välj det svar som passar bäst.', figure:SOMN }, MU = { instr:'Använd broschyren och välj det svar som passar bäst.', figure:MUSEUM },
  LA = { instr:'Använd schemat och välj det svar som passar bäst.', figure:LAGER }, KL = { instr:'Använd listan och välj det svar som passar bäst.', figure:KLUBBAR },
  LO = { instr:'Använd texten och välj det svar som passar bäst.', figure:LOV };

const K1 = [
  V('Skim the text for a few seconds. What is it?', 'Information for museum visitors',
    [['A story about a child and an old toy','Finns det några personer eller händelser i texten?'],['An advert for a job in a museum','Står det något om arbete eller lön? Vad säger rubrikerna?']],
    ['Vad ska du titta på när du skumläser?','Läs bara de fyra rubrikerna. Vem behöver veta öppettider och biljettpriser?'],
    'Rubrikerna ”Opening hours”, ”Tickets” och ”How to get here” räcker: det är information till den som vill besöka museet.', MU),
  () => textQ({ lang:'en', instr:'Sök i broschyren. Skriv en veckodag på engelska.', figure:MUSEUM, prompt:'On which day is the museum closed?', answer:'Monday', accept:['Mondays','on Monday','on Mondays','every Monday'],
    diagnose: raw => /sunday/i.test(raw) ? 'Står den dagen i broschyren? Under vilken rubrik ska du leta?' : 'Under vilken rubrik står öppettiderna? Vilken dag är undantaget?',
    hints:['Under vilken rubrik letar du efter öppettider?','Leta efter en veckodag. ”Except” betyder utom.'],
    solution:'”Every day except Monday” betyder alla dagar utom måndag. Då är det stängt.' }),
  V('How much is a ticket for a student?', '£5',
    [['£8','Vem betalar det priset?'],['Nothing','Vilka kommer in gratis?'],['£12','Står det talet vid ett pundtecken? Vad är det som har nummer 12?']],
    ['Vilket tecken kan ögonen leta efter när du söker ett pris?','Leta efter ordet ”students” och läs det som står alldeles bredvid.'],
    '”Students £5.” Åtta pund gäller vuxna, och barn under sex år går in gratis.', MU),
  V('Where should you get off the bus?', 'At the third stop',
    [['At the twelfth stop','Vad är det som har nummer 12: hållplatsen eller bussen?'],['At the station','Är det där resan börjar eller slutar?']],
    ['Vilken rubrik handlar om vägen till museet?','”Get off” betyder kliva av. Hitta de orden och läs hela meningen.'],
    'Man ska kliva av vid tredje hållplatsen. Bussen har nummer 12, och resan börjar vid stationen.', MU),
  V('Du vill veta vad en biljett kostar. Vad letar du efter när du sökläser?', 'Siffror med ett pundtecken',
    [['Den första meningen i varje stycke','Är det så man hittar en enda uppgift, eller helheten?'],['Namn som börjar med stor bokstav','Vilken sorts svar ska du hitta: ett namn eller ett pris?']],
    ['Hur ser svaret ut: som ett namn, en tid eller ett pris?','När du sökläser vet du i förväg hur svaret ser ut. Resten av texten hoppar du över.'],
    'Ett pris skrivs med siffror och ett tecken, till exempel £8. Det syns snabbt i en text.', { ...SV, instr:'Tänk på hur du läser.' }),
  V('You want tips for sleeping better. Skim the text. Where are the tips?', 'In the last paragraph',
    [['In the first paragraph','Vad handlar det stycket om? Ger det några råd?'],['In the second paragraph','Handlar det stycket om råd eller om vad sömnen gör för minnet?']],
    ['Vilken mening i varje stycke avslöjar ofta vad stycket handlar om?','Läs bara första meningen i varje stycke. Vilken av dem handlar om vad man kan göra?'],
    'Sista stycket börjar ”There are some simple ways to sleep better”. Första meningen visar vad stycket handlar om.', SO),
  V('How many hours of sleep do experts recommend for teenagers?', 'Eight to ten',
    [['Five to six','Hittar du de talen i texten? Vilket stycke handlar om tonåringar?'],['About a third','Vad är det som är en tredjedel i texten: antalet timmar eller en del av livet?']],
    ['Vilket ord i frågan är bra att leta efter?','Leta efter ”teenagers” och ”hours”. Läs sedan meningen runt orden.'],
    '”Experts recommend eight to ten hours a night for teenagers.” En tredjedel är hur stor del av livet vi sover.', SO),
  V('In which situation do you scan?', 'You look for your name on a list.',
    [['You choose an article to read.','Letar du efter en bestämd uppgift då, eller vill du veta vad artiklarna handlar om?'],['You check what a website is about.','Söker du en enda detalj då, eller helheten?']],
    ['Vad är skillnaden mellan att skumläsa och att sökläsa?','När du sökläser vet du exakt vad du letar efter. I vilken situation gör du det?'],
    'När du letar efter ditt namn söker du en enda sak och hoppar över resten. I de andra situationerna vill du få en bild av helheten, alltså ”skim”.', { instr:'Välj mellan skim och scan.' }),
  V('What does Group B do in the morning?', 'Climbing',
    [['Canoeing','Vilken grupp paddlar på förmiddagen? När gör grupp B det?'],['Swimming','När ska alla till poolen?']],
    ['Vilka två saker behöver du leta efter: vilken grupp och vilken tid?','”Morning” är förmiddag. Vilka klockslag i schemat är före lunch?'],
    'Klockan 9.30–12.00 står det ”Group B: climbing”. På eftermiddagen byter grupperna.', LA)
];

const K2 = [
  V('Which clubs are free?', 'Drone club and board games',
    [['Pottery, drone club and board games','Vad är det som är gratis på keramiken? Vad kostar en gång?'],['Board games and cooking','Vad står det om priset för matlagningen?']],
    ['Vilket ord ska ögonen leta efter?','När du har hittat ordet läser du orden runt omkring. Är det klubben som är gratis, eller något annat?'],
    'Drone club och Board games är gratis. På keramiken är det bara te och kex som är gratis; en gång kostar £4.', KL),
  V('Which club do you have to sign up for before it starts?', 'Drone club',
    [['Board games','Läs hela meningen med ”sign up”. Vad betyder ”no need to”?'],['Comic drawing','Står det något om anmälan där, eller om något man ska ha med sig?']],
    ['Vilka två ord i frågan kan du leta efter i listan?','”Sign up” betyder anmäla sig. Orden finns på mer än ett ställe, så läs meningen runt dem.'],
    '”Sign up by 1 October” betyder att man måste anmäla sig senast den 1 oktober. ”No need to sign up” betyder att det inte behövs.', KL),
  V('Skim the text. What is it mainly about?', 'Why trees look different in autumn',
    [['How to choose a tree for a garden','Ger texten råd om att köpa eller plantera?'],['Why some trees are green all year','Vad händer med den gröna färgen i texten?']],
    ['Vilka delar av texten räcker det att läsa när du skumläser?','Läs rubriken och första meningen i varje stycke. Vilken årstid och vad mer nämns?'],
    'Rubriken frågar varför löven byter färg, och styckena handlar om grönt, gult, orange och rött på hösten.', LO),
  V('Which heading fits the last paragraph?', 'Tips for a better night',
    [['What we dream about','Nämns drömmar i det stycket? Vad ska läsaren göra?'],['A history of the bed','Handlar stycket om förr i tiden eller om vad man kan göra nu?'],['Sleep and memory','Vilket stycke handlar om att minnas?']],
    ['Vad gör den första meningen i stycket: förklarar, berättar eller ger råd?','Meningarna börjar med ”Try to”, ”Put” och ”Keep”. Vad kallas sådana meningar?'],
    'Stycket ger råd om hur man kan sova bättre. En bra rubrik talar om det direkt, så att den som skumläser hittar rätt.', SO),
  V('You want to know when to put your phone away. Which word is best to scan for?', 'phone',
    [['sleep','Hur många gånger finns det ordet i texten? Hjälper det dig att hitta rätt snabbt?'],['night','Finns det ordet på ett enda ställe eller på flera?'],['when','Brukar frågeordet stå i svaret?']],
    ['Vad gör ett nyckelord användbart när man sökläser?','Ett bra nyckelord finns på få ställen i texten. Pröva att leta efter vart och ett.'],
    '”Phone” finns bara på ett ställe, precis där svaret står: ”an hour before bedtime”. ”Sleep” och ”night” finns nästan överallt.', SO),
  V('Why do many teenagers find it hard to get up early?', 'Their inner clock has changed.',
    [['They have too many tests at school.','Vad säger texten om prov? Handlar det om att vakna?'],['They sleep more than ten hours.','Är det vad texten säger att tonåringar gör, eller en rekommendation?']],
    ['Vilket stycke handlar om tonåringar?','Sök efter ”teenagers” och ”get up”. Vad står det strax före? Ordet ”so” visar en följd.'],
    'Den inre klockan ändras under tonåren. Många blir trötta först sent på kvällen, och då är det tufft att gå upp tidigt.', SO),
  V('When does Group A go to the pool?', 'On Thursday after lunch',
    [['Every day before lunch','Vad gör grupp A före lunch enligt schemat?'],['On Thursday before lunch','Kommer poolen före eller efter lunchen?']],
    ['Vilka ord i frågan kan du leta efter i schemat?','Uppgiften står inte vid klockslagen. ”Everybody” betyder alla, alltså båda grupperna.'],
    'På torsdagen går alla till poolen efter lunch. Då gäller det också grupp A.', LA),
  V('You need one detail from a long text. Put the steps in the right order.', 'C – A – B',
    [['A – C – B','Vad behöver du veta innan ögonen kan börja leta?'],['B – A – C','Kan du läsa runt ordet innan du har hittat det?'],['C – B – A','Vilket kommer först: att hitta ordet eller att läsa meningen runt det?']],
    ['Vad gör du redan innan du tittar i texten?','Sist kontrollerar man att man har hittat rätt. Vilket steg är det?'],
    'Först väljer du ett nyckelord ur frågan (C). Sedan letar du efter det (A). Till sist läser du meningen runt det noga (B), så att svaret verkligen stämmer.',
    { instr:'Läs stegen och välj rätt ordning.', figure:T('Three steps', ['A: Let your eyes jump through the text until you see the keyword.', 'B: Read the sentence around the keyword carefully.', 'C: Choose a keyword from the question.']) }),
  () => numQ({ lang:'en', instr:'Använd broschyren. Skriv svaret som ett tal.', figure:MUSEUM, prompt:'One adult, one student and a four-year-old child visit the museum. How many pounds do they pay?', answer:13,
    wrongs:[[21,'Vad kostar det för ett barn på fyra år? Läs alla priser under rubriken.'],[18,'Vad står det om barn som är under sex år?'],[24,'Betalar alla tre samma pris?']],
    hints:['Vilka tre uppgifter behöver du hitta?','Gå till rubriken ”Tickets”. Hitta priset för var och en och lägg ihop.'],
    solution:'En vuxen £8 och en student £5 blir £13. Barn under sex år går in gratis.' })
];

const K3 = [
  V('Nora is 12. She is busy on Mondays and doesn’t want to pay. Which club can she join?', 'Board games',
    [['Drone club','Priset stämmer, men vilken ålder gäller?'],['Comic drawing','Dagen och åldern stämmer, men vad kostar det?'],['Pottery','Vilken dag är den klubben?']],
    ['Vilka tre villkor måste stämma för Nora?','Pröva ett villkor i taget: dag, pris och ålder. Stryk klubbarna som inte passar.'],
    'Board games är på onsdagar, gratis och för alla åldrar. Drone club är gratis men börjar vid 13 år, och de andra kostar pengar.', KL),
  V('Sam is 14 and wants to do two clubs on the same day. Which day is possible?', 'Wednesday',
    [['Monday','Hur många klubbar finns det den dagen?'],['Thursday','Hur många klubbar finns det den dagen?'],['Tuesday','Hur många klubbar finns det den dagen?']],
    ['Vad ska du leta efter först: åldern, dagen eller priset?','Sök efter en veckodag som finns två gånger. Kontrollera sedan att tiderna inte krockar och att åldern stämmer.'],
    'Onsdag finns två gånger. Comic drawing slutar 17.00 och Board games börjar 18.00, och båda passar den som är 14.', KL),
  V('How is the text organised?', 'It explains why sleep matters and then gives advice.',
    [['It gives advice first and then explains how the brain works.','Vilket stycke innehåller råden: ett tidigt eller ett sent?'],['It tells us what one teenager does from morning to night.','Får vi följa en person i texten?']],
    ['Vad handlar början om, och vad handlar slutet om?','Skumläs: första meningen i varje stycke visar ordningen.'],
    'De första styckena förklarar vad sömnen gör och hur mycket som behövs. Det sista stycket ger råd.', SO),
  V('Which piece of advice is not in the text?', 'Read a book before bed.',
    [['Put your phone away.','Sök efter ”phone”. Finns ordet?'],['Keep your bedroom dark.','Sök efter ”dark”. Finns ordet?'],['Go to bed at about the same time.','Sök efter ”same time”. Finns orden?']],
    ['Vilket stycke räcker det att söka i?','Välj ett nyckelord ur varje råd och leta efter det. Vilket ord hittar du inte?'],
    'Telefonen, mörkret och sovtiden finns i sista stycket. Böcker nämns inte alls.', SO),
  V('Leo writes: “Pottery is free.” What went wrong?', 'He found a keyword but didn’t read around it.',
    [['He scanned for a word that isn’t in the list at all.','Finns ordet ”free” på raden om keramik?'],['He should have skimmed the list and guessed the price.','Hjälper skumläsning när man vill veta ett pris?']],
    ['Vilket ord har Leo troligen letat efter?','Läs hela raden om keramik. Vad är det som är gratis?'],
    'Ordet ”free” finns på raden, men det gäller teet och kexen. Att hitta nyckelordet räcker inte, man måste läsa det som står runt det.', { instr:'Använd listan. Vad blev fel?', figure:KLUBBAR }),
  V('You only need to explain why some leaves turn red. What is the best plan?', 'Scan for “red”, then read that part carefully.',
    [['Read every paragraph carefully from the first word.','Behöver du veta allt om grönt och gult för den uppgiften?'],['Skim the title and write down what you remember.','Står förklaringen i rubriken?']],
    ['Behöver du hela texten eller en del av den?','Ofta använder man två strategier efter varandra. Vad gör du när du har hittat rätt ställe?'],
    'Du behöver bara en del av texten. Sökläs för att hitta den, och läs sedan noga, eftersom du ska kunna förklara.', { instr:'Välj den bästa planen för texten.', figure:LOV }),
  V('What does the text say about yellow in summer?', 'It is in the leaf, but we can’t see it.',
    [['It is made when the days get shorter.','Vilken färg bildas på hösten enligt texten?'],['It turns into green when the sun shines.','Var kommer den gröna färgen ifrån?']],
    ['I vilket stycke står det om gult? Vilket ord letar du efter?','Texten säger inte ”summer” i det stycket. Vad betyder ”all the time”?'],
    '”Yellow and orange have been in the leaf all the time.” Då finns gult där också på sommaren, men det gröna döljer det.', LO),
  V('When do the pupils in Group B need good shoes?', 'Before lunch',
    [['After lunch','Vilken grupp klättrar på eftermiddagen?'],['All day','Vad behövs skorna till, enligt schemat?']],
    ['Vilka två ställen i schemat måste du kombinera?','Sök först efter ”shoes”. Ta reda på vad skorna behövs till, och sök sedan efter det ordet på raden för grupp B.'],
    'Skorna behövs till klättringen, och grupp B klättrar 9.30–12.00. Du behöver lägga ihop två uppgifter ur texten.', LA),
  V('Which text do you need to read carefully, word for word?', 'The steps of a chemistry experiment',
    [['The front page of a news website','Vad vill man veta där: varje ord eller vilka nyheter som finns?'],['The timetable at a large bus station','Behöver du läsa om alla bussar, eller bara om den du ska åka med?']],
    ['När kan det bli fel om du missar ett enda ord?','Välj strategi efter syftet: helheten, en detalj eller allt.'],
    'I ett kemiförsök är varje steg viktigt, också för säkerheten. En nyhetssajt kan man skumläsa, och i en tidtabell sökläser man.', { instr:'Välj rätt text för strategin.' })
];

/* ---------- Ny del: Songs and poems (engelska-ak8-songs-and-poems) ---------- */
/* Sången är skriven för Norvay. Dikten är av Robert Louis Stevenson (1850–1894), ur A Child's Garden of Verses (1885),
   kontrollerad mot Project Gutenberg. Den är fri att använda. */
const VERS = (rubrik, strofer) => `<div class="lastext" lang="en"><h3>${esc(rubrik)}</h3>${strofer.map(r => `<p>${r.map(x => `<span style="display:block;padding-left:1.2em;text-indent:-1.2em">${esc(x)}</span>`).join('\n')}</p>`).join('')}</div>`;
const SKRIV = (prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', lang:'en', instr:'Skriv ordet som saknas.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : null; }, ...mer });
const BUSS = VERS('Song: The Last Bus Home', [
  ['I’m waiting at the station, my phone is nearly dead,','The rain is playing drums upon the roof above my head.','The board says seven minutes, it said the same before,','But music from the café comes dancing through the door.'],
  ['So we’ll sing until the last bus home,','Sing until the last bus home.','Nobody here is on their own,','We’ll sing until the last bus home.'],
  ['A stranger has a paper bag and offers me a bun,','A girl is humming with me now, two voices, not just one.','The board still says it’s seven, but no one seems to mind,','The rain can keep on drumming, we leave the day behind.']]);
const SANG = VERS('Poem: Bed in Summer by Robert Louis Stevenson (1885)', [
  ['In winter I get up at night','And dress by yellow candle-light.','In summer, quite the other way,','I have to go to bed by day.'],
  ['I have to go to bed and see','The birds still hopping on the tree,','Or hear the grown-up people’s feet','Still going past me in the street.'],
  ['And does it not seem hard to you,','When all the sky is clear and blue,','And I should like so much to play,','To have to go to bed by day?']]);
const BU = { instr:'Läs sången och svara på frågan.', figure:BUSS }, BE = { instr:'Läs dikten och svara på frågan.', figure:SANG };

const SP1 = [
  V('Where is the person in the song?', 'At a bus station',
    [['Inside a small café','Musiken kommer från kaféet. Men var väntar personen?'],['At home','Vad står på tavlan, och vad väntar personen på?']],
    ['Läs den första raden.','Leta efter ordet ”station”.'],
    'Personen väntar på den sista bussen: ”I’m waiting at the station.”', BU),
  V('What is the weather like in the song?', 'It is raining.',
    [['It is sunny.','Vad är det som låter på taket?'],['It is snowing.','Läs rad två. Vad är det som ”is playing drums”?']],
    ['Något låter på taket.','Läs rad två.'],
    '”The rain is playing drums upon the roof.” Det regnar.', BU),
  V('What do you call the part of a song that comes back several times?', 'the chorus',
    [['the verse','Den delen byter ord och berättar mer. Vilken del låter likadan varje gång?'],['the title','Det är sångens namn. Vad heter delen som man ofta sjunger med i?']],
    ['På svenska heter det refräng.','Ordet börjar på ch.'],
    '”Chorus” betyder refräng. ”Verse” är vers.'),
  V('When does the child in the poem go to bed in summer?', 'When it is still light',
    [['When it is dark','Så är det på vintern. Vad kan barnet se på himlen på sommaren?'],['In the middle of the night','Vad gör fåglarna och de vuxna när barnet ligger i sängen?']],
    ['Vad betyder ”by day”?','Himlen är ”clear and blue”.'],
    '”I have to go to bed by day” betyder att barnet måste lägga sig medan det är dag.', BE),
  SKRIV('Find the word in the poem that rhymes with ”tree”: ”I have to go to bed and ___”', 'see', [],
    [['bird','Säg orden högt. Låter ”bird” och ”tree” lika på slutet?'],['sleep','Det passar med sängen, men låter det som ”tree”? Titta i slutet av raden.']],
    ['Titta på raden precis före ”the tree”.','Ordet betyder ”se”.'],
    '”See” och ”tree” rimmar. De slutar på samma ljud.', { figure:SANG }),
  V('Which word rhymes with ”day”?', 'play',
    [['down','Säg orden högt. Slutar de på samma ljud?'],['dad','Orden börjar lika. Men vad händer i slutet?']],
    ['Rim hörs i slutet av orden.','Säg ”day” och prova varje ord.'],
    '”Day” och ”play” slutar på samma ljud.', { instr:'Säg orden tyst för dig själv och välj.' }),
  V('What does the child want to do?', 'Play',
    [['Read','Leta efter ”I should like so much to …”. Vad står sedan?'],['Sleep','Tycker barnet att det är roligt att gå och lägga sig?']],
    ['Läs den sista strofen.','”I should like” betyder ”jag skulle vilja”.'],
    'Barnet säger: ”I should like so much to play.”', BE),
  V('What does ”on their own” mean?', 'ensam',
    [['hemma','Det är ”at home”. Vad gör personerna på stationen: är de tillsammans?'],['trött','Det är ”tired”. Tänk på att de sjunger tillsammans. Vad är ingen då?']],
    ['”Nobody here is on their own” är något som gör personerna glada.','De sjunger tillsammans.'],
    '”On their own” betyder ensam. Ingen på stationen är ensam.', { ...BU, optLang:'sv' }),
  V('What is Lo’s favourite part of the song?', 'The chorus',
    [['The first verse','Lyssna efter ordet ”but”. Vad säger Lo sedan?'],['The end','Säger Lo något om slutet? Lyssna efter ”my favourite part”.']],
    ['Lyssna efter ”my favourite part is …”.','Det är den del som alla kan sjunga med i.'],
    'Lo säger: ”My favourite part is the chorus.”', { instr:'Lyssna och svara på frågan.', audio:'I like this song. The first verse is a bit sad, but my favourite part is the chorus, because everybody can sing it together.' })
];

const SP2 = [
  V('What does the writer mean by ”The rain is playing drums”?', 'The rain is loud and has a rhythm.',
    [['Somebody is playing real drums in the rain.','Vem är det som spelar enligt raden? Kan det hända på riktigt?'],['The rain has stopped.','Hur låter ett tak när det regnar?']],
    ['Det är en bild. Hur låter trummor?','Tänk dig regn på ett plåttak.'],
    'Regnet kan inte spela på riktigt. Bilden säger hur det låter: starkt och med rytm.', BU),
  V('How does the feeling in the song change?', 'It becomes warmer when people do something together.',
    [['It becomes more frightening.','Vad gör personen med påsen? Är det otäckt?'],['It stays the same from beginning to end.','Jämför första raden med ”no one seems to mind”.']],
    ['Vad gör människorna i den andra versen?','Någon bjuder på en bulle, någon nynnar.'],
    'Först väntar personen ensam med en telefon som nästan är urladdad. Sedan får personen sällskap.', BU),
  V('What does ”quite the other way” mean in the poem?', 'precis tvärtom',
    [['på andra sidan vägen','”Way” kan betyda väg. Men jämför vinter och sommar i strofen. Vad passar då?'],['på ett annat sätt än du','Jämför barnet med någon annan här, eller jämförs vinter och sommar?']],
    ['Vad gör barnet på vintern? Vad gör barnet på sommaren?','På vintern är det mörkt på morgonen. På sommaren är det ljust på kvällen.'],
    'På vintern stiger barnet upp när det är mörkt. På sommaren är det precis tvärtom: då är det ljust på kvällen.', { ...BE, optLang:'sv' }),
  V('Which two words rhyme even though they are spelled differently?', 'bun – one',
    [['board – before','Säg orden högt. Slutar de på samma ljud?'],['drums – dreams','De börjar lika. Hur låter vokalen i mitten?']],
    ['Lyssna på orden i huvudet, inte på bokstäverna.','Ett av orden är en siffra.'],
    '”One” låter som ”wun” och rimmar på ”bun”. Rim handlar om ljud, inte om stavning.', { instr:'Säg orden tyst för dig själv och välj.', figure:BUSS }),
  V('Who or what does the child hear in the street?', 'Adults walking past',
    [['Children playing','Vad står det före ”feet”?'],['Birds singing','Fåglarna hoppar i trädet. Vad hör barnet från gatan?']],
    ['Leta efter ordet ”hear”.','”Grown-up people” betyder vuxna.'],
    'Barnet hör ”the grown-up people’s feet still going past me in the street”.', BE),
  SKRIV('”I should like to play” is old English. Today most people say: ”I ___ like to play.”', 'would', ['’d','I would',"'d"],
    [['will','Nästan! Vilket ord betyder ”skulle”?'],['want','”I want to play” går att säga. Men här står ”like” efter luckan. Vad passar före ”like”?']],
    ['Hur säger man ”jag skulle vilja”?','Det rimmar på ”could”.'],
    '”I would like to play” betyder ”jag skulle vilja leka”.', { figure:SANG }),
  V('Why does a song often have a chorus?', 'It brings back the main feeling or idea.',
    [['It tells a completely new story.','Är orden nya varje gång refrängen kommer?'],['It explains difficult words.','Står det förklaringar i en refräng?']],
    ['Vad händer när man hör samma rader flera gånger?','Tänk på vad man ofta minns av en sång.'],
    'Refrängen kommer tillbaka. Därför bär den ofta den viktigaste tanken eller känslan.'),
  V('What does the poet Ada say about rhymes?', 'A poem doesn’t need rhymes.',
    [['Every poem must have rhymes.','Lyssna på vad Ada säger att många tror. Håller Ada med?'],['Rhymes are only for children.','Säger Ada något om barn? Lyssna efter ”but”.']],
    ['Lyssna efter vad Ada säger efter ”but”.','Vad är viktigare än rim för Ada?'],
    'Ada säger: ”Many people think that a poem must rhyme, but it doesn’t have to.”',
    { instr:'Lyssna och svara på frågan.', audio:'My name is Ada and I write poems. Many people think that a poem must rhyme, but it doesn’t have to. For me, the pictures are more important.' }),
  V('You don’t understand every word in a song. What is a good first step?', 'Ask: Who? Where? How does it feel?',
    [['Look up every word before you go on.','Hur lång tid tar det? Vad händer med helheten?'],['Stop and choose another song.','Kan man förstå något även om några ord saknas?']],
    ['Börja med helheten.','Tänk på frågorna vem, var och hur.'],
    'Börja med helheten. Sedan hjälper den dig att gissa de ord som saknas.')
];

const SP3 = [
  V('What do the child in the poem and the person in the song have in common?', 'They cannot change the situation.',
    [['They are both alone all the time.','Vad händer i den andra versen av sången?'],['They both live in winter.','Vilken årstid klagar barnet på?']],
    ['Kan barnet bestämma sin läggtid? Kan personen få bussen att komma?','Tänk på vad de väntar på och vad de vill.'],
    'Barnet måste lägga sig och personen måste vänta på bussen. De reagerar på olika sätt.', { instr:'Läs dikten, tänk på sången och svara på frågan.', figure:SANG }),
  V('Why does the poem end with a question?', 'It makes the reader feel with the child.',
    [['The child doesn’t know what day it is.','Vad frågar barnet egentligen? Läs ”does it not seem hard to you”.'],['The poet forgot to write the answer.','Kan det vara med flit? Vem är ”you” i frågan?']],
    ['Vem är ”you”?','Frågan vänder sig till dig som läser.'],
    '”Does it not seem hard to you …?” Läsaren får svara själv och känna med barnet.', BE),
  V('”Music from the café comes dancing through the door.” What is this an example of?', 'Giving a thing human actions',
    [['Two words that rhyme','Då behövs två ord som låter lika. Vad gör musiken i raden?'],['Repeating the same line','Står raden flera gånger? Vem brukar kunna dansa?']],
    ['Vem brukar dansa: musik eller människor?','Det kallas ”personification”.'],
    'Musik kan inte dansa på riktigt. När saker gör sådant som människor gör kallas det personification, på svenska besjälning eller personifikation.', BU),
  V('”Home” and ”own” almost rhyme. Why don’t they rhyme completely?', 'The last sound is different.',
    [['The vowel sound is different.','Säg orden högt. Hur låter o i de två orden?'],['They have different numbers of letters.','Rim handlar om ljud. Vad gör munnen i slutet av orden?']],
    ['Säg orden långsamt. Stängs läpparna i båda?','Det ena slutar på m, det andra på n.'],
    'Vokalen låter likadant, men slutljuden är m och n. Det kallas ”near rhyme”.'),
  V('The board says seven minutes in both verses. What does it show?', 'Waiting matters less in the end.',
    [['The bus is leaving at seven o’clock.','Står det ett klockslag eller ett antal minuter?'],['The person can’t read the board.','Vad säger raden efter ”but”?']],
    ['Jämför raderna om tavlan. Vad har ändrats runt omkring?','”No one seems to mind” betyder att ingen verkar bry sig.'],
    'Tavlan är likadan, men människorna har fått sällskap. Därför gör väntan inte lika mycket.', BU),
  SKRIV('A group of lines in a poem is called a ___. (It starts with ”st”.)', 'stanza', ['a stanza','stanzas'],
    [['verse','Det går att säga, men här söker vi ordet som börjar på st.'],['strof','Det är det svenska ordet. Vad heter det på engelska?'],['story','Det betyder berättelse. Vad kallas en grupp rader?']],
    ['På svenska heter det strof.','Det engelska ordet slutar på -anza.'],
    '”Stanza” betyder strof. Bed in Summer har tre strofer med fyra rader i varje.'),
  V('Which sentence is the strongest comment about the poem?', 'The birds are still hopping, so the child feels that the day isn’t over.',
    [['The poem is really good, and I liked it more than other old poems.','Får man veta varför? Finns det något från dikten?'],['The poem has three stanzas with four lines each, and it also has a title.','Det är sant. Men säger det något om känslan?']],
    ['En stark kommentar har stöd i texten.','Leta efter meningen som både ger ett exempel och förklarar det.'],
    'Meningen tar ett exempel ur dikten och förklarar vad det säger om känslan.', BE),
  V('How has Mio changed the song?', 'Mio’s version sounds sadder.',
    [['Mio’s version is faster.','Lyssna efter ”slowly”. Vad betyder det?'],['Mio’s version has a new chorus.','Vad har Mio tagit bort?']],
    ['Lyssna efter vad Mio har tagit bort.','Hur känns sången om ingen får sällskap?'],
    'Mio har tagit bort versen om främlingen och sjunger långsamt. Då känns sången ensammare.',
    { instr:'Lyssna och svara på frågan.', audio:'I made my own version of the bus song. I took away the verse about the stranger and the girl, and I sing very slowly. Now the person is alone until the end.' }),
  V('You want to use song lyrics in your own video. What is true?', 'You often need permission to use them.',
    [['All lyrics are free to use online.','Vem har skrivit texten? Får andra göra vad som helst med den?'],['It is always fine if you change one word.','Vems text är det fortfarande?']],
    ['Den som skriver en text har rätt till den.','Dikten här är från 1885 och får användas fritt. Hur är det med nya låtar?'],
    'Den som har skrivit en text har upphovsrätt till den. I Sverige gäller den i 70 år efter att personen har dött. Äldre texter, som Bed in Summer, är fria.')
];

/* ---------- Ny del: Many kinds of English (engelska-ak8-kinds-of-english) ---------- */
/* Orden är kontrollerade i Cambridge Dictionary, där de är märkta med land eller område, december 2026. Personerna är påhittade. */
const SMS = T('Six messages', [
  'Isla, Glasgow, Scotland: Our flat is wee, but there is always room for friends. Are you coming on Saturday? Please say aye!',
  'Cian, Cork, Ireland: The school trip was great craic. We laughed all day. I fell in a puddle and got very wet, but I’m grand now.',
  'Priya, Mumbai, India: Our music exam has been preponed from Friday to Wednesday, so I must practise tonight.',
  'Thabo, Durban, South Africa: Turn left at the robots. Wait for green! We’re having a braai in the garden, and the meat smells great.',
  'Jack, Brisbane, Australia: Come over this arvo, around three. Dad is cooking on the barbie.',
  'Emma, Chicago, USA: Walk along the sidewalk, not in the street. My apartment is on the second floor.']);
const ME = { instr:'Läs meddelandena och svara på frågan.', figure:SMS };
const SKO = (prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', lang:'en', instr:'Skriv ordet som saknas.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : null; }, ...mer });

const KE1 = [
  V('What does Thabo mean by ”robots”?', 'Traffic lights',
    [['Machines that can walk','Vad ska man vänta på vid ”the robots”? Läs nästa mening.'],['Tall houses','Vad är det som kan bli grönt?']],
    ['Man ska svänga vid dem och vänta på grönt.','Vad finns i en korsning och byter färg?'],
    'I Sydafrika heter trafikljus ”robot”. ”Wait for green!” hjälper dig att förstå.', ME),
  V('Is Isla’s flat big or small?', 'Small',
    [['Big','Läs ordet ”but”. Varför säger Isla att det ändå finns plats?'],['We can’t know.','Vad betyder ”wee”? Titta på resten av meningen.']],
    ['”… but there is always room for friends.” Vad skulle passa före ”but”?','”Wee” är skotska för ett vanligt ord.'],
    '”Wee” betyder liten i Skottland. Lägenheten är liten, men det finns ändå plats för vänner.', ME),
  V('When does Jack want you to come?', 'In the afternoon',
    [['In the morning','Vilken tid skriver Jack? Vilken del av dagen är det?'],['At night','Klockan tre på dagen lagar pappan mat. Vilket ord liknar ”arvo”?']],
    ['Titta på tiden: ”around three”.','”Arvo” börjar på samma bokstav som det vanliga ordet.'],
    '”Arvo” betyder eftermiddag i Australien.', ME),
  V('You don’t understand a word. What can you say?', 'Sorry, what does that mean?',
    [['Sorry, what is the time?','Då får du veta klockan. Vad vill du veta om ordet?'],['You are wrong.','Är ordet fel, eller är det bara nytt för dig?']],
    ['Vilken fråga handlar om vad något betyder?','”Mean” betyder betyda.'],
    '”What does that mean?” är en vanlig och artig fråga.'),
  V('How is Cian now?', 'Fine',
    [['Very ill','Cian ramlade i en pöl. Vad kommer efter ”but”?'],['Angry','Hur låter Cian: arg eller nöjd? Läs första meningen också.']],
    ['Vad betyder ”I’m grand”? Tänk på att det kommer efter ”but”.','Cian blev blöt, men …'],
    'På Irland betyder ”I’m grand” ofta ”det är bra med mig”.', ME),
  V('Which word means the same as ”sidewalk”?', 'pavement',
    [['motorway','Där kör bilar fort. Var går man?'],['bridge','En bro går över något. Vad heter kanten av gatan där man går?']],
    ['Emma skriver: ”not in the street”.','Det brittiska ordet börjar på p.'],
    '”Sidewalk” (USA) och ”pavement” (Storbritannien) betyder trottoar.', ME),
  SKO('Traffic lights are called ___ in South Africa.', 'robots', ['robot'],
    [['stoplights','Så säger man i USA. Vad skriver Thabo i Durban?'],['lights','Det förstår alla. Men vilket särskilt ord skriver Thabo?']],
    ['Läs Thabos meddelande.','Ordet finns på svenska också, men där är det en maskin.'],
    'I Sydafrika säger man ”robot” om trafikljus.', { figure:SMS }),
  V('Which English is right?', 'More than one kind',
    [['Only British English','Är Emmas ord i Chicago fel då?'],['Only American English','Är Islas ord i Glasgow fel då?']],
    ['Engelska talas i många länder.','Finns det någon som bestämmer över alla?'],
    'Engelska ser olika ut på olika platser. Inget sätt är finare än något annat.'),
  V('Where is Sam going?', 'To a barbecue',
    [['To a toy shop','Barbie är också en docka. Men vad säger Sam om mat?'],['To school','Lyssna efter vad Sam tar med sig.']],
    ['Lyssna efter vad Sam tar med sig.','Mat som lagas utomhus.'],
    '”Barbie” är kort för ”barbecue” i Australien. Sam tar med sig korv.', { instr:'Lyssna och svara på frågan.', audio:'Hi, it’s Sam. I’m going to a barbie at the beach this afternoon. I’m bringing some sausages. Do you want to come?' })
];

const KE2 = [
  V('What has happened to Priya’s exam?', 'It is earlier than planned.',
    [['It is later than planned.','Jämför dagarna. Vilken kommer först i veckan?'],['It is cancelled.','Varför måste Priya öva i kväll då?']],
    ['Från fredag till onsdag. Åt vilket håll är det?','”Postpone” betyder skjuta upp. ”Prepone” är motsatsen.'],
    '”Prepone” används i Indien och betyder att något flyttas till en tidigare tid.', ME),
  V('Thabo writes to a pupil in London. Which message is easiest to understand there?', 'Turn left at the traffic lights. We’re having a barbecue.',
    [['Turn left at the robots. We’re having a braai.','Så skriver Thabo hemma. Vilka ord kan vara nya i London?'],['Turn left at the robots. We’re having a barbecue.','Halvvägs! Vilket ord kan fortfarande missförstås?']],
    ['Byt ut de ord som bara används på vissa platser.','Det är två ord som behöver bytas.'],
    'Traffic lights och barbecue förstås i de flesta länder.', { instr:'Läs meddelandena och välj det svar som passar bäst.', figure:SMS }),
  V('What helps you understand ”braai” in Thabo’s message?', '”garden” and ”meat smells great”',
    [['”Turn left” and ”Wait for green”','De hjälper dig med ett annat ord. Vilket?'],['”Durban” and ”South Africa”','Det säger var ordet används. Vad säger vad det betyder?']],
    ['Vad gör man i en trädgård så att kött luktar gott?','Leta efter ord om mat.'],
    'Orden runt omkring är ledtrådar. Kött som luktar gott i trädgården betyder troligen att någon grillar.', ME),
  V('What does ”craic” mean in ”The school trip was great craic”?', 'fun',
    [['a loud noise','Ordet låter som ”crack”. Men vad gjorde de hela dagen?'],['bad weather','Pölen kan lura dig. Vad säger ”We laughed all day”?']],
    ['Läs nästa mening. Vad gjorde alla hela dagen?','Man säger det om att ha roligt tillsammans.'],
    '”Craic” används på Irland om att ha roligt tillsammans.', ME),
  V('What is an accent?', 'How a person’s words sound',
    [['A list of difficult words','Handlar det om vilka ord man kan, eller om hur de låter?'],['A mistake in grammar','Har bara några personer en accent, eller har alla det?']],
    ['Det handlar om uttal.','Alla som pratar har en.'],
    'Accent är hur orden låter. Alla har en accent. Dialect är också vilka ord och vilken grammatik man använder.'),
  SKO('Britain: flat. USA: ___.', 'apartment', ['an apartment','apartments'],
    [['house','Ett hus är inte samma sak som en lägenhet. Vad skriver Emma?'],['floor','Det betyder våning. Vilket ord står precis före ”is on the second floor”?']],
    ['Leta i Emmas meddelande.','Ordet börjar på a.'],
    '”Flat” och ”apartment” betyder båda lägenhet.', { figure:SMS }),
  V('You think that your friend means ”traffic lights”, but you aren’t sure. What do you say?', 'Do you mean traffic lights?',
    [['Why do you say that?','Den frågan kan låta som kritik. Hur kontrollerar du om du har förstått?'],['I don’t like that word.','Hjälper det dig att förstå?']],
    ['Upprepa det du tror och fråga.','Börja med ”Do you mean …?”.'],
    '”Do you mean …?” kontrollerar att du har förstått rätt.'),
  V('What did the visitor from London think?', 'That a robot was a machine',
    [['That the road was closed','Lyssna efter vad besökaren letade efter.'],['That the house was too far away','Säger Lebo något om hur långt det var?']],
    ['Vad letade besökaren efter vid vägen?','Lyssna efter ”looking for”.'],
    'Besökaren letade efter en maskin, men Lebo menade ett trafikljus.',
    { instr:'Lyssna och svara på frågan.', audio:'I’m Lebo from Durban. My cousin from London came to visit. I said: Turn right at the robot. My cousin walked up and down the street, looking for a metal man with arms and legs. The traffic light was right there!' }),
  V('Which sentence about language is most careful and correct?', 'Many people in Scotland use the word ”wee”.',
    [['Everybody in Scotland says ”wee” all the time.','Stämmer ”everybody” och ”all the time” någonsin om språk?'],['Scottish people can’t say ”small”.','Kan man ordet ”small” även om man också säger ”wee”?']],
    ['Se upp med ord som ”everybody” och ”all the time”.','Vilket ord lämnar plats för att människor är olika?'],
    '”Many people” stämmer bättre än ”everybody”. Människor på samma plats talar också olika.')
];

const KE3 = [
  V('A friend from London visits Emma and goes one floor too high. Why?', 'In Britain, the second floor is two levels above the street.',
    [['In Britain, there is no second floor.','Det finns en. Men var börjar man räkna?'],['In America, the second floor is two levels above the street.','Byt plats på länderna i huvudet. Vem gick för högt upp?']],
    ['I Storbritannien heter markplanet ”ground floor”. Vad heter nästa?','I USA är markplanet ”first floor”.'],
    'I USA är markplanet ”first floor”, så ”second floor” är en trappa upp. I Storbritannien är ”second floor” två trappor upp.', ME),
  V('How can Emma write so that everybody understands?', 'My apartment is one floor up from the street.',
    [['My apartment is on the second floor, of course.','Blir det tydligare med ”of course”?'],['My apartment is on the first floor.','Då blir det rätt i London. Vad händer med en besökare från New York?']],
    ['Undvik ordet som räknas på två sätt.','Beskriv i stället var det är från gatan.'],
    'När ett ord kan betyda två saker är det bäst att beskriva: ”one floor up from the street”.'),
  V('”Prepone” is made like ”postpone”. What does ”pre-” tell you?', 'before',
    [['after','Det är ”post-”, som i ”postpone”. Vad betyder då ”pre-”?'],['again','Det är ”re-”, som i ”repeat”. Tänk på ”prehistoric”.']],
    ['Tänk på ”prehistoric”: tiden före historien.','”Post-” betyder efter. ”Pre-” är motsatsen.'],
    '”Pre-” betyder före. ”Prepone” betyder att flytta till en tidigare tid.'),
  V('Which statement is an opinion, not a fact?', 'British English sounds better than other kinds.',
    [['”Robot” can mean traffic light in South Africa.','Kan man kontrollera det i en ordbok?'],['English is spoken in many countries.','Kan man kontrollera det?']],
    ['Vad går att kontrollera, och vad är tycke?','Ordet ”better” är en ledtråd.'],
    '”Better” är en åsikt. Man kan tycka om hur något låter, men det gör inte andra sätt fel.'),
  V('You write a school text in English. Which advice about spelling is best?', 'Choose British or American spelling and keep to it.',
    [['Mix both, so that everybody is happy.','Hur blir det att läsa ”colour” och ”color” i samma text?'],['Use only American spelling, because it is newest.','Är något av sätten mer rätt än det andra?']],
    ['Båda sätten är rätt. Vad är viktigt i en och samma text?','Tänk på läsaren.'],
    'Båda är rätt, men läsaren får det bekvämare om stavningen är likadan hela vägen.'),
  SKO('More than one lakh people came to the festival in Mumbai. ”Lakh” is the number ___. (Write it with digits.)', '100000', ['100,000','100 000','a hundred thousand','one hundred thousand'],
    [['1000','Det är ”thousand”. En lakh är mycket större.'],['1000000','Det är ”million”. En lakh är en tiondel av det.'],['1,000,000','Det är ”million”. En lakh är en tiondel av det.']],
    ['En lakh är hundra gånger tusen.','Skriv en etta och fem nollor.'],
    'I Indien betyder lakh 100 000, hundra tusen.', { instr:'Skriv talet med siffror.' }),
  V('Your friend laughs at somebody’s accent. What is a good thing to say?', 'Everybody has an accent. I think it’s fine.',
    [['Don’t worry, the accent will disappear.','Då låter det som att accenten är ett problem. Är den det?'],['You sound funny too, so stop.','Blir det bättre om någon annan också blir utskrattad?']],
    ['Säg något som inte gör någon ledsen.','Vem har en accent, egentligen?'],
    'Alla har en accent. Den visar bara var man har lärt sig språket.'),
  V('What is Noor’s main point?', 'The listener should understand you.',
    [['You should sound like people in London.','Vad säger Noor om att försöka låta som i London?'],['Words from other countries are wrong.','Lyssna efter ”I use”. Vad gör Noor med orden?']],
    ['Lyssna efter vad Noor säger sist.','Vem tänker Noor på när Noor väljer ord?'],
    'Noor väljer ord efter vem som lyssnar. Det är viktigare än att låta som någon annan.',
    { instr:'Lyssna och svara på frågan.', audio:'When I was younger, I tried to sound like people in London. Now I don’t. I have lived in three countries, and I use words from all of them. But I always think about who is listening. If they understand me, my English is good.' }),
  V('A pupil writes: ”People in Australia say arvo, so we should never use it in school.” What is the problem?', 'The reason doesn’t support the conclusion.',
    [['The word ”arvo” is not used in Australia.','Vad skrev Jack i Brisbane?'],['The sentence is too short.','Handlar problemet om längden, eller om hur eleven tänker?']],
    ['Pröva: Följer den andra delen av den första?','Att ett ord används i Australien, gör det att det är förbjudet i skolan?'],
    'Att ett ord används i ett land är inget skäl mot det. Ett bättre skäl vore till exempel att läsaren kanske inte känner till ordet.')
];

omrade({
  arskurs:8, amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak8-understanding-news', spar:1, uppgift:U1[3] },
    { del:'engelska-ak8-skim-and-scan', spar:1, uppgift:K1[3] },
    { del:'engelska-ak8-songs-and-poems', spar:1, uppgift:SP1[5] },
    { del:'engelska-ak8-kinds-of-english', spar:1, uppgift:KE1[3] },
    { del:'engelska-ak8-songs-and-poems', spar:2, uppgift:SP2[6] },
    { del:'engelska-ak8-kinds-of-english', spar:2, uppgift:KE2[4] },
    { del:'engelska-ak8-understanding-news', spar:3, uppgift:U3[3] },
    { del:'engelska-ak8-skim-and-scan', spar:3, uppgift:K3[0] }
  ],
  delar:{
'engelska-ak8-understanding-news': {
  titel:'Understanding the news',
  forklaring:[
    'En nyhetstext har en rubrik, [[headline]], och en ingress, [[lead]]. Ingressen berättar det viktigaste: ofta vem, vad, var och när. Detaljer och [[citat|quote]] kommer längre ner.',
    'Ett [[faktum|fact]] går att kontrollera, till exempel ett datum, ett pris eller vad som hände. En [[åsikt|opinion]] är vad någon tycker. Ord som ”best”, ”too” och ”should” visar ofta en åsikt.',
    'Citat är lite klurigare. Att en person sa något är ett faktum, men det personen säger kan vara en åsikt.',
    'Fråga dig: ”Can I check it?” Är svaret ja har du troligen hittat ett faktum.'
  ],
  exempel:{ titel:'Exempel: Fact or opinion?', steg:[
    'Text: ”The new bridge opened on Friday. ‘It is too narrow,’ says cyclist Amir Lund.”',
    '”The new bridge opened on Friday.” Går det att kontrollera? Ja, så det är ett faktum.',
    '”It is too narrow.” Vad som är för smalt tycker människor olika om. Det är en åsikt.',
    'Amir Lund sa de orden till reportern. Det är ett faktum att Amir sa det, även om innehållet är en åsikt.'] },
  ord:{
    'headline':'Rubriken: den stora texten överst i en nyhet.',
    'lead':'Ingressen: det första stycket, som berättar det viktigaste.',
    'quote':'Ett citat: någons egna ord, inom citattecken.',
    'fact':'Ett faktum: något som går att kontrollera.',
    'opinion':'En åsikt: vad någon tycker.'
  },
  antal:8,
  spar:{ 1:U1, 2:U2, 3:U3 },
  skriv:{
    lang:'en',
    uppgift:'Skriv en kort nyhet på engelska om något vardagligt på en skola eller i en stad. Skriv en rubrik och sedan 6–8 meningar. Hitta på händelsen och personerna.',
    checklista:['Har du en rubrik och sedan 6–8 meningar?','Berättar första meningen vem, vad, var och när?','Finns det minst två fakta som går att kontrollera?','Har du med ett citat, och får läsaren veta vem som säger det?','Är din egen åsikt utelämnad, så att bara personen i citatet tycker något?'],
    exempel:'Pupils Build a Bench\nSix pupils at Park Lane School built a wooden bench in the school garden on Tuesday.',
    modell:{
      1:'Lost Cat Found at School\n\nA teacher found a grey cat in the library at Hillside School on Monday morning. The cat was asleep on a shelf. It had a small blue collar with a phone number. The teacher called the number, and the owner came at ten o’clock. The owner lives two streets from the school.\n“He is the cleverest cat in the world,” said the owner, Mina Berg.',
      2:'Pupils Open a Repair Café\n\nFive pupils at Park Lane School opened a repair café in the school canteen last Wednesday. Visitors can bring broken lamps, old bikes and torn clothes, and the pupils help to repair them. On the first afternoon, 32 people came. The pupils repaired 19 things in three hours. A retired electrician checked all the lamps.\n“It’s much more fun than buying something new,” says Yusuf Lind, 14.\nThe café will be open every Wednesday until June.',
      3:'School Band Plays on Bus 14\n\nPassengers on bus 14 in Eastmere heard live music on Thursday morning, when nine pupils from Hillside School played on their way to school. The band usually practises in the school hall, but the hall is closed for repairs until April. The bus company had agreed to the concert the week before. It lasted twelve minutes, from the station to the school.\n“Every bus should have a band,” says passenger Rosa Lim.\nAnother passenger, Erik Dahl, had hoped to read his book.\n“It was too loud for me at that time of the day,” he says.\nThe bus company will ask its passengers what they think before it plans another concert.'
    }
  }
},
'engelska-ak8-skim-and-scan': {
  titel:'Skim and scan',
  forklaring:[
    'Du behöver inte läsa alla texter ord för ord. Välj sätt att läsa efter vad du vill veta.',
    'När du skumläser, [[skim]], läser du snabbt för att se vad texten handlar om. Titta på rubriker, bilder och första meningen i varje stycke.',
    'När du sökläser, [[scan]], letar du efter en enda sak: ett tal, ett namn eller ett [[nyckelord|keyword]]. Resten hoppar du över.',
    'När du har hittat rätt ställe läser du noga just där. Annars kan du ha hittat rätt ord men få fel svar.'
  ],
  exempel:{ titel:'Exempel: Sökläs efter ett svar', steg:[
    'Text: ”Boat trips: Saturdays 11.00 and 14.00. £6. Dogs are welcome on the 14.00 trip only.”',
    'Fråga: ”Which trip can you take with a dog?” Nyckelordet är ”dog”.',
    'Låt ögonen hoppa fram till ”Dogs”. Hoppa över priset och resten.',
    'Läs hela meningen: ”on the 14.00 trip only”. ”Only” betyder bara. Svar: turen klockan 14.00.'] },
  ord:{
    'skim':'Skumläsa: läsa snabbt för att få helheten.',
    'scan':'Sökläsa: leta efter en bestämd uppgift och hoppa över resten.',
    'keyword':'Nyckelord: ordet du letar efter i texten.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{
    lang:'en',
    uppgift:'Skriv en kort broschyr på engelska till en kompis som vill sova bättre. Den ska gå snabbt att skumläsa. Skriv en titel, två mellanrubriker och 5–8 meningar.\n\nFakta du kan använda: Experter rekommenderar åtta till tio timmars sömn för tonåringar. Hjärnan sparar minnen medan vi sover. Den inre klockan ändras i tonåren, så många blir trötta sent.',
    checklista:['Har du en titel och två mellanrubriker?','Har du skrivit 5–8 meningar utöver rubrikerna?','Har du med minst två fakta om sömn?','Ger du minst två tydliga råd, till exempel med Try to … eller You can …?','Kan läsaren förstå av rubrikerna var råden står?'],
    exempel:'Sleep Well!\nWhy sleep is important\nYour brain stores memories while you sleep.',
    modell:{
      1:'Sleep Well!\n\nWhy sleep is important\nYour brain stores memories while you sleep. Experts recommend eight to ten hours a night for teenagers.\n\nWhat you can do\nTry to go to bed at the same time every night. Put your phone in another room. Keep your bedroom dark and quiet.',
      2:'A Better Night’s Sleep\n\nWhat happens at night?\nYour brain is busy while you sleep, because it stores memories from the day. This is one reason why experts recommend eight to ten hours a night for teenagers. If you don’t feel tired until late, you are not alone. The body’s inner clock changes during the teenage years.\n\nThree things to try\nTry to go to bed at about the same time, even at weekends. You can put your phone away an hour before bedtime and listen to calm music instead. Open the window for a few minutes if your room is warm.',
      3:'Tired in the Morning?\n\nIt’s not just you\nDuring the teenage years, the body’s inner clock changes, so many teenagers don’t feel tired until late. School still starts early, and the night becomes short. Experts recommend eight to ten hours for teenagers, partly because the brain stores memories while we sleep.\n\nSmall changes that can help\nYou don’t have to change everything at once. Try to choose one thing, such as putting your phone away an hour before bedtime, and do it for a week. If it helps, you can add another, for example a darker or cooler room. What works for one person may not work for another, so find your own way.'
    }
  }
},
'engelska-ak8-songs-and-poems': {
  titel:'Songs and poems',
  forklaring:[
    'Du behöver inte förstå varje ord i en sång eller dikt. Börja med tre frågor: Vem talar? Var är personen? Hur känns det?',
    'En sång har ofta verser ([[verses|verse]]) som berättar och en refräng ([[chorus]]) som kommer tillbaka. I en dikt kallas en grupp rader strof ([[stanza]]).',
    'Rim ([[rhymes|rhyme]]) hörs i slutet av orden. Lyssna på ljudet, inte på bokstäverna: bun och one rimmar.',
    'Titta efter [[bilder|image]] i språket. ”The rain is playing drums” betyder inte att det finns trummor. Det säger hur regnet låter.'
  ],
  exempel:{ titel:'Exempel: Förstå två rader', steg:[
    'Raderna: ”The moon is looking for its shoes, / the street is full of silver blues.”',
    'Var och när? Moon och street: ute på en gata på natten.',
    'Bilden: Månen kan inte leta efter skor. Det låter lite ensamt och drömmande.',
    'Rimmen: shoes – blues. De stavas olika men låter lika.',
    'Säg det med egna ord: ”It is about a quiet night in a town.”'] },
  ord:{
    'verse':'Vers: den del av en sång som berättar mer för varje gång.',
    'chorus':'Refräng: den del av en sång som kommer tillbaka.',
    'stanza':'Strof: en grupp rader i en dikt.',
    'rhyme':'Rim: ord som låter lika på slutet.',
    'image':'Bild i språket: orden får dig att se eller höra något framför dig.'
  },
  antal:8,
  spar:{ 1:SP1, 2:SP2, 3:SP3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en egen dikt eller en vers på engelska, 4–8 rader. Välj en plats, till exempel en station, en strand eller en trappa. Den behöver inte rimma.',
    checklista:['Har du skrivit 4–8 rader?','Märks det var man är?','Finns det en bild i språket?','Märks det hur det känns?','Har du läst raderna högt för dig själv?'],
    exempel:'The stairs are …',
    modell:{
      1:'The beach is quiet now.\nThe sea is blue and cold.\nI hear a bird.\nI feel calm.',
      2:'The stairs are cold and grey today,\nThe lamp is blinking, half asleep.\nSomebody laughs two floors away,\nA little sound I want to keep.',
      3:'The station holds its breath at night,\nOne clock is counting for us all.\nA paper cup rolls out of sight\nAnd talks a little to the wall.\nThen comes the train, a line of gold,\nIt opens doors and lets us in.\nThe dark outside is wide and old,\nBut here is where the songs begin.'
    }
  }
},
'engelska-ak8-kinds-of-english': {
  titel:'Many kinds of English',
  forklaring:[
    'Engelska talas i många länder. Uttal och ord skiljer sig mellan platser. Hur det låter kallas [[accent]]. En dialekt ([[dialect]]) har också egna ord och ibland egen grammatik.',
    'Samma sak kan ha olika namn. Trafikljus heter traffic lights i Storbritannien, stoplight i USA och robot i Sydafrika. Alla orden är rätt på sin plats.',
    'När du möter ett nytt ord: läs orden runt omkring, gissa och fråga. ”Sorry, what does … mean?” eller ”Do you mean …?”',
    'När du själv skriver kan du välja ord som läsaren förstår. Håll dig till brittisk eller amerikansk stavning i samma text.'
  ],
  exempel:{ titel:'Exempel: Förstå ett nytt ord', steg:[
    'Meningen: ”Put your groceries in the boot and get in the car.”',
    'Boot brukar betyda stövel. Passar det? Man lägger inte mat i en stövel.',
    'Orden runt omkring: groceries (matvaror) och car (bil).',
    'Gissning: Boot är platsen i bilen där man lägger saker.',
    'Kontroll: ”Do you mean the back of the car?” Ja. I Storbritannien heter bagageluckan boot, i USA trunk.'] },
  ord:{
    'accent':'Hur orden låter när någon pratar. Alla har en accent.',
    'dialect':'Ett sätt att tala på en plats eller i en grupp, med egna ord och ibland egen grammatik.'
  },
  antal:8,
  spar:{ 1:KE1, 2:KE2, 3:KE3 },
  skriv:{ lang:'en',
    uppgift:'En elev i ett annat land ska hälsa på i din skola. Skriv ett meddelande på engelska med 5–8 meningar. Berätta hur man hittar från en busshållplats till skolan. Hitta på platsen om du vill. Välj ord som alla förstår, och förklara ett ord som är vanligt i Sverige, till exempel fika.',
    checklista:['Har du skrivit 5–8 meningar?','Kan man följa vägen steg för steg?','Har du valt ord som förstås i många länder?','Har du förklarat ett svenskt ord?','Är stavningen brittisk eller amerikansk hela vägen?'],
    exempel:'Hi! Get off the bus at …',
    modell:{
      1:'Hi! Get off the bus at the library. Turn left at the traffic lights. Walk for five minutes. The school is a big red house. We can have fika after school. Fika means coffee or juice and something sweet.',
      2:'Hi! Get off the bus at the library and wait for the green light. Then turn left and walk along the river for about five minutes. The school is the red building with a clock. I will wait outside the main door. After school we usually have fika. It means that you sit down together with something to drink and something sweet. See you soon!',
      3:'Hi! It is easy to find us. Take bus 4 and get off at the library. Cross the road at the traffic lights, turn left and follow the river until you see a red building with a clock. My classroom is one floor up from the street, so take the stairs once. If you get lost, just ask somebody for the school by the river. Afterwards we are going to have fika. You could translate it as a coffee break, but the important thing is really to sit down and talk. If I use a word that you don’t know, please ask!'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 8) === */
/* Alla mejl, tal, platser och personer är egna och finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(instruktion, fråga, svar, [varianter], [[[felsvar, …], förklaring], …], [ledtrådar], lösning) */
const T = (instr, prompt, answer, accept, fel, hints, solution) => fast({ kind:'text', lang:'en', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].includes(norm(raw))); return f ? f[1] : null; } });
const EN = { lang:'en' };        /* fråga och svar på engelska */
const SVEN = { optLang:'en' };   /* frågan på svenska, svaren på engelska */
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');
/* N(fråga, svar, figur, [[felsvar, förklaring], …], [ledtrådar], lösning) – skriv radens nummer */
const N = (prompt, answer, figure, wrongs, hints, solution) => () => numQ({ instr:'Skriv radens nummer.', prompt, answer, figure, wrongs, hints, solution });

/* ---------- Del 1: A formal email ---------- */
const F1 = [
  V('Välj den hälsning som passar.', 'You are writing to Ms Smith, a teacher you have never met. How do you start?', 'Dear Ms Smith,',
    [['Hey Ms Smith!','Titeln är rätt. Men vem brukar man säga ”hey” till?'],['Hi there, teacher!','Känner du Ms Smith? Och hur visar du att du vet vem du skriver till?']],
    ['Känner du personen, eller är det någon du aldrig har träffat?','En formell hälsning består av ett artigt ord, titel och efternamn.'],
    '”Dear Ms Smith,” är en formell hälsning. Ms är en titel som passar för alla kvinnor, gifta eller inte.', EN),
  V('Välj rätt del av mejlet.', 'Vilken del visar vad mejlet handlar om, redan innan man öppnar det?', 'the subject line',
    [['the greeting','Det är hälsningen, till exempel ”Dear Mr Lee”. Säger den vad mejlet handlar om?'],['the sign-off','Den står allra sist, med namnet. Vad ser mottagaren först av allt?']],
    ['Vad ser du i inkorgen innan du klickar på ett mejl?','”Greeting” är hälsningen i början, och ”sign-off” är hälsningsfrasen i slutet.'],
    'The subject line är ämnesraden. Den ska vara tydlig, till exempel ”Question about the swimming course”.', SVEN),
  V('Välj den artigaste frågan.', 'You want to know the price of a course. What do you write?', 'Could you please tell me the price?',
    [['I wanna know the price, OK?','”Wanna” är talspråk. Hur skriver man till någon man inte känner?'],['Tell me the price as soon as you can!','Låter det som en fråga eller som en order?']],
    ['Vilka ord gör att en fråga låter artig på engelska?','En artig fråga börjar ofta med ett hjälpverb och har med ett ord för ”snälla” eller ”tack”.'],
    '”Could you please …?” är ett artigt sätt att fråga. ”Tell me …” är en order, och ”wanna” är talspråk.', EN),
  T('Skriv de två ord som saknas, utan förkortning.', 'Informal: ‘I’m interested in the course.’\nFormal: ‘___ interested in the course.’', 'I am', ['I am interested in the course','I am interested'],
    [[['i\'m','im'],'Det är den korta formen. Vilka två ord är den gjord av?'],[['i was'],'Det är dåtid. Vilken tid står ”I’m” i?'],[['am'],'Ett ord är rätt. Vem handlar meningen om?']],
    ['Vilka två ord har blivit ett i den informella meningen?','Apostrofen visar att en bokstav är borttagen. Sätt tillbaka den.'],
    '”I’m” är kort för ”I am”. I ett formellt mejl skriver man ut hela formen.'),
  V('Välj det slut som passar.', 'You are writing to a museum. How do you end your email?', 'Kind regards, Ella Brook',
    [['Bye bye!!! Ella Brook','Titta på utropstecknen. Vem brukar man skriva så till?'],['Love ya, Ella Brook','Vad betyder ”love ya”? Känner Ella dem som jobbar på museet?']],
    ['Vad skriver man på svenska sist i ett artigt mejl?','Hälsningsfrasen ska betyda ungefär ”Vänliga hälsningar”.'],
    '”Kind regards” betyder ”Vänliga hälsningar”. Sedan kommer hela namnet. De andra passar till någon du känner väl.', EN),
  V('Läs mejlet och svara på frågan.', 'Why is Leo writing?', 'To ask about a course',
    [['To book a place on a course','Har Leo bestämt sig, eller vill Leo veta något först?'],['To say that a course was bad','Har kursen redan varit? Läs meningen efter hälsningen.']],
    ['I vilken del av mejlet brukar syftet stå?','Titta på verbet efter ”I am writing to …”. Vad vill Leo göra?'],
    'Leo skriver: ”I am writing to ask about the pottery course.” Syftet står direkt efter hälsningen.',
    { ...EN, figure:TEXT('An email', ['Subject: Question about the pottery course','Dear Mr Khan,','I am writing to ask about the pottery course on Saturdays. Could you please tell me how much it costs? I would also like to know if I need to bring an apron.','Thank you for your help. I look forward to hearing from you.','Kind regards,','Leo Winter']) }),
  N('Mejlet går till någon Tilda inte känner. Vilken rad är för informell?', 4,
    TEXT('Tilda’s email', ['(1) Dear Mr Novak,','(2) I am writing to ask about guitar lessons.','(3) Could you please tell me how much they cost?','(4) Gonna come on Monday, is that cool?','(5) Kind regards, Tilda Moss']),
    [[1,'”Dear” + titel + efternamn är en formell hälsning. Var finns det talspråk?'],[2,'Den raden säger syftet på ett artigt sätt. Var finns det talspråk?'],[3,'”Could you please …?” är en artig fråga. Var finns det talspråk?'],[5,'”Kind regards” och hela namnet är ett formellt slut. Var finns det talspråk?']],
    ['Vilken rad låter som ett meddelande till en kompis?','Leta efter ord som man säger men inte skriver i ett formellt mejl.'],
    'Rad 4 har ”gonna” och ”cool”, som är talspråk. Formellt kan det bli: I would like to come on Monday. Would that be possible?'),
  V('Lyssna på telefonsvararen och svara på frågan.', 'What do you find out about the library?', 'It is closed on Monday.',
    [['It is closed on Tuesday.','Två dagar nämns. Vad händer på varje dag?'],['The staff are afraid of Mondays.','”I’m afraid” betyder något annat här. Handlar det om att vara rädd?']],
    ['Vilka dagar nämns, och vad sägs om varje dag?','”I’m afraid” kan betyda ”tyvärr”. Vad är det som tyvärr inte går?'],
    '”I’m afraid the library is closed on Monday” betyder ”Biblioteket är tyvärr stängt på måndag”. På tisdag är det öppet.',
    { ...EN, audio:'Hello, this is Riverside Library. Thank you for your email. I’m afraid the library is closed on Monday, but you are welcome on Tuesday from ten o’clock.' }),
  V('Sätt mejlets delar i rätt ordning.', 'I vilken ordning ska delarna stå?', 'B – D – A – C',
    [['B – A – D – C','Början och slutet stämmer. Vet mottagaren vad ”it” är om frågan kommer före syftet?'],['D – B – A – C','Vad skriver man allra först till mottagaren?']],
    ['Vilken rad är hälsningen, och vilken är hälsningsfrasen i slutet?','Säg först varför du skriver. Ställ frågan efter det.'],
    'Hälsning (B), syfte (D), fråga (A) och hälsningsfras med namn (C).',
    { figure:TEXT('A mixed-up email', ['A: Could you please tell me what time it opens?','B: Dear Ms Adams,','C: Kind regards, Noah Field','D: I am writing to ask about the climbing hall.']) })
];

const F2 = [
  V('Välj den bästa första meningen efter hälsningen.', 'You want a job as a summer helper at a zoo. Which opening is best?', 'I am writing to apply for the job as a summer helper.',
    [['I am a nice person who likes animals.','Vet mottagaren varför du skriver efter den meningen?'],['I would like to know which day I start my job at the zoo.','Har du fått jobbet än? Vad måste du säga först?']],
    ['Vad behöver mottagaren få veta direkt?','Den första meningen ska säga syftet. Vad vill du att mejlet ska leda till?'],
    '”I am writing to apply for …” betyder ”Jag skriver för att söka …”. Då vet mottagaren direkt varför du skriver.', EN),
  T('Skriv verbet i rätt form.', 'Thank you for your help. I look forward to ___ (hear) from you.', 'hearing', [],
    [[['hear'],'Så är det ofta efter ”to”. Men i just den här frasen är ”to” en preposition. Vilken form har verbet då?'],[['heard','hears'],'Frasen handlar om något du väntar på. Vilken form av verbet används efter en preposition?'],[['heering','hereing','haering'],'Formen är rätt. Titta på stavningen: vilka vokaler har grundformen?']],
    ['Vilken form har verbet efter en preposition, till exempel i ”good at …”?','I ”look forward to” är ”to” en preposition. Då får verbet -ing.'],
    '”I look forward to hearing from you” betyder ”Jag ser fram emot ditt svar”. Efter ”look forward to” står verbet i -ing-form.'),
  V('Välj den formella versionen.', 'Make this formal: ‘I wanna know if you’ve got lockers.’', 'I would like to know if you have lockers.',
    [['I want to know if you’ve got any lockers!!','”Wanna” är borta. Vad är kvar som inte är formellt? Titta på förkortningen och skiljetecknen.'],['Tell me if you have lockers, thanks.','Förkortningen är borta. Men är det en artig fråga eller en order?']],
    ['Vilka två saker i meningen låter som en kompis?','Byt ut talspråket mot en artig fras och skriv ut den korta formen.'],
    '”Wanna” blir ”would like to”, och ”you’ve got” blir ”you have”. Då är meningen både artig och utan förkortningar.', EN),
  V('Välj det artigaste sättet att säga nej.', 'A farm offers you a job in July, but you are away then. What do you write?', 'Thank you, but I am afraid I cannot work in July.',
    [['No way! I am away all July, sorry.','Hur låter ”no way” för någon du inte känner?'],['I cannot work in July, so ask another person instead.','Nejet är tydligt. Hur känns det för den som erbjöd jobbet?']],
    ['Vad kan du börja med, innan du säger nej?','Ett artigt nej visar att du är tacksam och tycker att det är synd att det inte går.'],
    '”I am afraid I cannot …” betyder ”Jag kan tyvärr inte …”. Tacket först gör svaret vänligt.', EN),
  N('Mejlet är artigt, men en rad har en förkortning som ska skrivas ut. Vilken?', 3,
    TEXT('A class visit', ['(1) Dear Mr Hughes,','(2) I am writing to ask about a class visit in May.','(3) There are 24 of us, and we don’t need a guide.','(4) Could you please tell me if the museum’s café is open?','(5) Kind regards, Lina Berg']),
    [[1,'”Mr” är en titel och skrivs alltid så. Var finns två ord som har blivit ett?'],[2,'Här står ”I am” utskrivet. Var finns två ord som har blivit ett?'],[4,'Apostrofen i ”museum’s” visar vem som äger något. Var visar den att en bokstav är borta?'],[5,'Här finns ingen förkortning. Var finns två ord som har blivit ett?']],
    ['Vilka rader har en apostrof?','En apostrof kan visa ägande eller att en bokstav är borttagen. Vilket är det på varje rad?'],
    'Rad 3 har ”don’t”, som blir ”do not”. ”The museum’s café” på rad 4 är ingen förkortning. Där visar ’s att kaféet hör till museet.'),
  V('Välj den bästa ämnesraden.', 'You left your jacket at a swimming centre. Which subject line is best?', 'Lost blue jacket, 5 May',
    [['A question about something','Vet mottagaren vad mejlet handlar om? Vilken sak gäller det?'],['Hello, please read this now!','Vad får mottagaren veta om ditt ärende?']],
    ['Vad behöver personalen veta innan de öppnar mejlet?','En bra ämnesrad är kort och säger exakt vad det gäller.'],
    'Med saken och datumet i ämnesraden vet personalen direkt vad de ska leta efter.', EN),
  V('Lyssna på meddelandet och svara på frågan.', 'What was missing in the email?', 'The writer’s name',
    [['The subject line','Mr Hart säger att något fattades. Var i mejlet skulle det ha stått?'],['A polite question','Vad är det Mr Hart inte vet?']],
    ['Vad ber Mr Hart om, och varför?','”Would you mind sending …?” är en artig fråga: ”Skulle du kunna skicka …?”. Lyssna på skälet som kommer sedan.'],
    'Mr Hart säger att det inte stod något namn i slutet. Därför ska ett formellt mejl sluta med hela namnet.',
    { ...EN, audio:'Hello, this is Mr Hart from the Forest Centre. Thank you for your email about the bird walk. Would you mind sending it again? There was no name at the end, so I don’t know who you are.' }),
  T('Skriv ut den korta formen.', 'Informal: ‘I can’t come on Friday.’\nFormal: ‘Unfortunately, I ___ come on Friday.’', 'cannot', ['can not'],
    [[['can\'t','cant'],'Det är den korta formen. Hur skrivs den utan apostrof?'],[['can'],'Vad betyder ”unfortunately”? Kan personen komma?'],[['could not','couldn\'t'],'Det är en annan form av verbet. Vilken form står i den informella meningen?']],
    ['Vilka två ord finns i ”can’t”?','Skriv ut båda. På engelska brukar de skrivas ihop till ett ord.'],
    '”Can’t” blir ”cannot”. Det skrivs oftast som ett ord. ”Unfortunately” betyder ”tyvärr”.'),
  V('Välj den hälsning som passar.', 'You are writing to a company, but you do not know who will read your email. How do you start?', 'Dear Sir or Madam,',
    [['Hello to everybody there!','Det är vänligt, och du vet ju inte vem som läser. Men hur formellt låter ”hello to everybody”?'],['Dear Ms or Mr Company,','Början är artig. Men heter någon ”Company” i efternamn?']],
    ['Vad gör man när man inte vet mottagarens namn?','Det finns en fast fras med ord för både en man och en kvinna.'],
    '”Dear Sir or Madam,” används när man inte vet namnet. Vet man namnet skriver man till exempel ”Dear Ms Price,”.', EN)
];

const F3 = [
  V('Läs mejlet och svara på frågan.', 'Varför kan den första meningen efter hälsningen reta Ms Lane?', 'Den låter som om jobbet redan är klart.',
    [['Den har en förkortning som borde skrivas ut.','Leta efter en apostrof i meningen. Finns det någon?'],['Den säger för mycket om hur gammal Max är.','Åldern står i en annan mening. Vad frågar Max om först?']],
    ['Har Max fått jobbet?','Tänk dig att du läser mejlet som chef. Vilket steg har Max hoppat över?'],
    'Max frågar om startdagen utan att ha sökt jobbet. Bättre: ”I am writing to apply for the job as …”.',
    { figure:TEXT('Max writes to a museum', ['Subject: Summer job','Dear Ms Lane,','When do I start? I am 15 years old, and I am interested in history.','Kind regards,','Max Holm']) }),
  V('Välj det som passar mottagaren.', 'You are writing a text message to your best friend. Which sentence sounds most natural?', 'Fancy a game of football on Friday?',
    [['I am writing to ask about a game on Friday.','Hur skulle din vän reagera? Till vem passar den inledningen?'],['I would be grateful if you could play on Friday.','Den är mycket artig. Men hur brukar man skriva till en nära vän?']],
    ['Är formellt språk alltid bäst?','Tonen ska passa mottagaren. Vilken mening skulle du säga högt till en vän?'],
    '”Fancy a game of football?” är vardaglig brittisk engelska för ”Har du lust att spela fotboll?”. Till en vän blir formellt språk stelt.', EN),
  N('Alla rader är artiga, men en står på fel plats. Vilken?', 2,
    TEXT('A strange order', ['(1) Dear Ms Adams,','(2) I look forward to hearing from you.','(3) I am writing to ask about your photography course.','(4) Could you please tell me if beginners are welcome?','(5) Kind regards, Omar Reed']),
    [[1,'Hälsningen ska stå först. Vilken rad hör till en annan del av mejlet?'],[3,'Syftet ska komma tidigt. Vad står före det nu?'],[4,'Frågan kommer efter syftet, och det är bra. Vilken rad hör till en annan del?'],[5,'Hälsningsfrasen med namnet ska stå sist. Vilken rad hör till en annan del?']],
    ['Vad gör varje rad: hälsar, säger syftet, frågar eller avslutar?','Tänk på mejlets delar. Vilken rad hör ihop med slutet?'],
    '”I look forward to hearing from you” är en artig avslutning. Den ska stå efter frågan, precis före ”Kind regards”.'),
  V('Läs svaret från museet och svara på frågan.', 'What can Hiba still do?', 'Join the tour at seven',
    [['Join the tour at five','Vad har tagit slut? ”Run out of” betyder inte att springa.'],['Buy a ticket at the door','Vad säger Mr Bell om hur man får en plats?']],
    ['Vad gäller för varje klockslag?','”We have run out of …” betyder att något har tagit slut. Vad kommer efter ”however”?'],
    'Biljetterna till klockan fem har tagit slut, men det finns platser klockan sju. Dem måste man boka i förväg.',
    { ...EN, figure:TEXT('An answer from the museum', ['Dear Hiba Stone,','Thank you for your email. I am afraid we have run out of tickets for the evening tour at five o’clock. However, there are still places at seven. You cannot buy tickets at the door, so please book by email.','Kind regards,','Peter Bell']) }),
  V('Välj den formella versionen.', 'Make this formal: ‘Can you give me a hand with my school project?’', 'I would be grateful if you could help me with my project.',
    [['I would be grateful if you could give me your hand for my project.','Början är formell. Men vad betyder ”give me a hand”? Handlar det om en riktig hand?'],['I’d be so happy if you guys could help me!','Betydelsen stämmer. Vilka ord låter som en kompis, och finns det en förkortning?']],
    ['Vad betyder uttrycket ”give someone a hand”?','Säg samma sak med ett vanligt verb, en artig början och inga förkortningar.'],
    '”Give me a hand” är ett vardagligt uttryck för ”hjälpa mig”. Formellt: I would be grateful if you could help me.', EN),
  T('Skriv ordet som saknas. Det betyder ”tacksam” och har åtta bokstäver.', 'I would be g______l if you could send me the information.', 'grateful', [],
    [[['greatful','gratefull','greatfull','gratful'],'Rätt ord! Titta på stavningen. Början stavas inte som ”great”, och slutet har bara ett l.'],[['glad'],'Det fungerar i meningen men betyder ”glad”. Vilket ord betyder ”tacksam”?'],[['thankful'],'Betydelsen är nära. Men vilken bokstav ska ordet börja på?']],
    ['Vilket engelskt ord hör ihop med ”gratitude”, tacksamhet?','Ordet slutar på -ful, som i ”helpful” och ”careful”.'],
    '”I would be grateful if you could …” betyder ”Jag skulle vara tacksam om du kunde …”. Grateful stavas med grate-, inte great-.'),
  V('Läs mejlet och svara på frågan.', 'Mejlet har varken slang eller förkortningar. Varför låter det ändå oartigt?', 'Det ger order i stället för att fråga.',
    [['Det saknar namn i slutet.','Titta på den sista raden. Vad står där?'],['Det säger inte vad Eva vill ha av Ms Reed.','Läs den första meningen efter hälsningen. Vad gäller det?']],
    ['Hur skulle det kännas att få mejlet?','Titta på hur meningarna börjar. Är de frågor eller något annat?'],
    '”Send me …” är en order. Artigare: ”Could you please send me the price list?” Formell ton handlar alltså om mer än att undvika slang.',
    { figure:TEXT('Eva’s email', ['Subject: Price list for school trips','Dear Ms Reed,','Send me the price list for school trips. I need it today.','Kind regards,','Eva Stone']) }),
  V('Lyssna på meddelandet och svara på frågan.', 'What should the writer put in the next email?', 'The weeks when they can work',
    [['More about their own rabbits','Vad tyckte Anna om den delen? Behövs det mer av den?'],['A more polite greeting','Vad säger Anna om tonen i mejlet?']],
    ['Vad var bra i mejlet, och vad fattades?','Anna berättar vad hjälparna gör varje dag: ”look after” betyder ”ta hand om”. Vad behöver Anna därför veta?'],
    'Anna tyckte att mejlet var artigt, men det stod inte vilka veckor som passar. Djuren måste skötas varje dag, så gården behöver planera.',
    { ...EN, audio:'Hello, this is Anna from the City Farm. I read your email about the summer job. It was very polite, and I enjoyed the part about your rabbits. Our helpers look after the goats every single day in July and August, but you didn’t say when you are free. Could you write to me again, please?' }),
  V('Välj den bästa förklaringen.', 'En elev skriver ett formellt mejl till Mr Hughes men slutar med ”Cheers, Sam”. Vad är problemet?', 'Slutet är för vardagligt, och efternamnet saknas.',
    [['”Cheers” kan man bara skriva om man inte vet mottagarens namn.','Vad betyder ”cheers” i ett meddelande? Handlar det om namnet eller om tonen?'],['Hälsningsfrasen måste stå före frågan i mejlet.','Var i mejlet brukar hälsningsfrasen stå?']],
    ['Passar slutet ihop med ”Dear Mr Hughes”?','Jämför med ”Kind regards, Lina Berg”. Vilka två saker skiljer?'],
    '”Cheers” betyder ungefär ”tack” eller ”hej då” och passar till vänner. Ett formellt mejl slutar till exempel med ”Kind regards” och hela namnet.')
];

/* ---------- Del 2: Give a presentation ---------- */
const P1 = [
  V('Välj den bästa kroken.', 'Your talk is about the night sky. Which sentence is the best hook?', 'Have you ever tried to count the stars?',
    [['Hello, I will start my talk now.','Blir publiken nyfiken på ämnet av den meningen?'],['My talk is five minutes long and has three parts.','Det är information om talet. Vad får publiken att undra något?']],
    ['Vad skulle få dig att vilja lyssna?','En krok, ”hook”, är ofta en fråga eller något överraskande om ämnet.'],
    'Frågan får publiken att tänka på stjärnorna direkt. En krok handlar om ämnet, inte om själva talet.', EN),
  V('Välj det bästa stödordskortet.', 'Du ska prata om en stad. Vilket kort hjälper dig att titta upp på publiken?', 'river – market – trams',
    [['There is a long river in the city, and there is a market.','Hur många ord måste du läsa? Vart tittar du då?'],['In the city you can go by tram, and it is a lot of fun.','Är det nyckelord eller en hel mening?']],
    ['Vad händer med blicken om du läser hela meningar?','På ett stödordskort, ”cue card”, står bara de viktigaste orden.'],
    'Tre nyckelord går fort att läsa. Sedan kan du titta upp och prata fritt.', SVEN),
  V('Välj den fras som passar i luckan.', '‘___, guinea pigs are friendly pets that need hay, space and a friend. Thank you for listening.’', 'To sum up',
    [['First of all','Titta på den sista meningen. Är talet i början eller i slutet?'],['Moving on to','Den frasen leder till nästa punkt. Kommer det någon mer punkt här?']],
    ['Var i talet är vi? Vad säger den sista meningen?','Du söker frasen som betyder ”för att sammanfatta”.'],
    '”To sum up” betyder ”för att sammanfatta” och hör till avslutningen. Sedan tackar man för att publiken har lyssnat.', EN),
  V('Välj den mening som beskriver bäst.', 'Which sentence helps the listener smell and hear the café?', 'It smelled of fresh bread, and a radio played softly.',
    [['It was a nice café, and I really liked it there.','Får du veta hur det luktade eller lät?'],['It had green chairs, round tables and a big window.','Den meningen beskriver vad man ser. Vilka två sinnen frågar vi efter?']],
    ['Vad betyder ”smell” och ”hear”?','Leta efter en lukt och ett ljud i samma mening.'],
    'Lukten är ”fresh bread” och ljudet är radion som spelar svagt. Då kan publiken föreställa sig platsen.', EN),
  V('Välj orden som passar i båda luckorna.', 'You are describing a storm: ‘The wind ___ through the trees, and ___ waves crashed against the rocks.’', 'whistled – huge',
    [['whistled – tidy','Verbet passar vinden. Men ”tidy” betyder ”städad”. Hur är vågor i en storm?'],['tasted – huge','Vågorna stämmer. Men ”tasted” betyder ”smakade”. Vilket ljud gör vinden?']],
    ['Hur låter vinden, och hur stora är vågorna?','Ett ord betyder ”visslade” och ett betyder ”enorma”.'],
    'The wind whistled, vinden visslade, och huge waves betyder enorma vågor. Exakta ord gör beskrivningen levande.', EN),
  T('Skriv verbet i rätt form.', 'The last words of a talk: ‘Thank you for ___ (listen).’', 'listening', [],
    [[['listen','listened','listens'],'Efter ”for” har verbet en särskild form. Hur slutar det i ”Thank you for coming”?'],[['listning','lisening','listenning','listining'],'Formen är rätt. Titta på stavningen: skriv hela grundformen och lägg till ändelsen.']],
    ['Hur ser verbet ut i ”Thank you for coming”?','Efter en preposition, till exempel ”for”, får verbet -ing.'],
    '”Thank you for listening” betyder ”Tack för att ni lyssnade” och är ett bra slut på en presentation.'),
  V('Lyssna på början av ett tal och svara på frågan.', 'What will the speaker do last?', 'Play some owl sounds',
    [['Describe owl food','Det kommer efter ”then”. Vilken signalfras visar det sista?'],['Show where owls live','Det kommer efter ”first”. Vilken signalfras visar det sista?']],
    ['Hur många punkter har talet?','Signalfraserna visar ordningen. Vilken av dem betyder ”till sist”?'],
    'Talaren säger ”Finally, we’ll listen to some of their sounds.” ”Finally” betyder ”till sist”.',
    { ...EN, audio:'Good morning, everyone! Today I’m going to talk about owls. First, I’ll show you where they live. Then I’ll tell you what they eat. Finally, we’ll listen to some of their sounds.' }),
  V('Välj det som passar att säga.', 'Someone asks a question after your talk, but you didn’t hear it. What do you say?', 'Sorry, could you repeat that, please?',
    [['What?! Say that again!','Hur låter det för den som frågade?'],['You’re welcome. Are there any more questions?','”You’re welcome” svarar man när någon tackar. Fick personen svar på sin fråga?']],
    ['Vad vill du att personen ska göra?','”Repeat” betyder ”upprepa”. Hur ber man om det artigt?'],
    '”Sorry, could you repeat that, please?” är artigt. Det är helt okej att be om att få höra frågan igen.', EN),
  V('Välj det som hjälper dig bäst.', 'You forget what to say in the middle of your talk. What is a good thing to do?', 'Take a breath and look at your card',
    [['Talk faster so that nobody notices it','Hinner du tänka om du pratar fortare? Vad finns i din hand?'],['Say sorry and sit down','Behöver man be om ursäkt för en paus? Vad finns i din hand?']],
    ['Vad har du förberett som kan hjälpa dig?','En kort paus är tillåten. Använd den till något.'],
    'Många blir nervösa och tappar bort sig ibland. Ta en paus, titta på ditt stödordskort och fortsätt med nästa nyckelord.', EN)
];

const P2 = [
  V('Sätt talets delar i rätt ordning.', 'I vilken ordning ska delarna stå?', 'C – D – A – B',
    [['C – A – D – B','Början och slutet stämmer. Vilken av de två punkterna inleds med ”first”?'],['D – C – A – B','Får publiken veta ämnet innan den första punkten börjar?']],
    ['Vilken del har en krok och säger ämnet?','Signalfraserna visar vägen: först, vidare till nästa punkt och till sist sammanfattningen.'],
    'C har kroken och ämnet, D är den första punkten, A leder vidare till nästa punkt och B sammanfattar.',
    { figure:TEXT('A talk about rabbits', ['A: Moving on to food. Rabbits eat a lot of hay.','B: To sum up, rabbits need space, hay and a friend.','C: Have you ever seen a rabbit jump for joy? Today I’m going to talk about rabbits.','D: First, let’s look at how rabbits like to live.']) }),
  V('Välj de bästa stödorden.', 'You want to say: ‘The lighthouse was built in 1890, and it has 120 steps.’ What do you write on your cue card?', 'built 1890 – 120 steps',
    [['The lighthouse was built in 1890.','Är det nyckelord eller en hel mening? Och vad har du glömt?'],['the – was – and – it','Kan du komma ihåg siffrorna med hjälp av de orden?']],
    ['Vilka delar av meningen är viktigast och går fortast att glömma?','Stryk alla småord. Vad måste vara kvar för att du ska kunna säga hela meningen?'],
    'Siffrorna är viktigast, och de är knepiga att komma ihåg utan stöd. Resten av meningen kan du säga fritt.', EN),
  T('Skriv det lilla ord som saknas i signalfrasen. Det har två bokstäver.', '‘That was the history of the bicycle. Moving ___ to my second point: how it works.’', 'on', [],
    [[['to'],'”To” står redan efter luckan. Vilket litet ord brukar stå före det?'],[['up','in','at','by','of'],'Rätt längd, men frasen är fast. Vilket ord finns också i ”go …”, som betyder ”fortsätta”?']],
    ['Vad gör talaren här: börjar, går vidare eller avslutar?','Samma lilla ord finns i ”go …” och ”carry …”, som båda betyder ”fortsätta”.'],
    '”Moving on to …” betyder ”Då går vi vidare till …”. Frasen visar publiken att en ny punkt börjar.'),
  V('Välj den mening som är rätt.', 'Which sentence is correct?', 'In the harbour there was a beautiful red boat.',
    [['In the harbour there was a red beautiful boat.','Adjektiven står före substantivet. Men vilket kommer först: åsikten eller färgen?'],['In the harbour there was a boat beautiful red.','Var står adjektiven på engelska: före eller efter substantivet?']],
    ['Var står adjektiven, och i vilken ordning?','På engelska kommer det man tycker före färgen. Båda står före substantivet.'],
    'A beautiful red boat: först åsikten (beautiful), sedan färgen (red) och sist substantivet (boat).', EN),
  V('Välj det mest exakta verbet.', 'Which verb shows that Sara tried not to make a sound? ‘Sara ___ across the room.’', 'tiptoed',
    [['went','Det säger att Sara tog sig över rummet. Får vi veta hur?'],['hurried','Det visar hur Sara rörde sig. Men betyder det snabbt eller tyst?']],
    ['Hur går man om ingen ska höra?','Ett ord är byggt av ”tip” (spets) och ett ord för en del av foten.'],
    '”Tiptoed” betyder ”smög på tå”. Ett exakt verb visar en hel bild med ett enda ord.', EN),
  V('Välj det sambandsord som passar.', 'The beach was crowded, ___ we still found a quiet spot by the rocks.', 'but',
    [['because','”Because” inleder ett skäl. Är den lugna platsen skälet till att det var fullt?'],['so','”So” visar en följd. Leder många människor till en lugn plats?']],
    ['Passar delarna ihop, eller är den andra delen oväntad?','”Still” betyder här ”ändå”. Vilket sambandsord visar en motsats?'],
    '”But” visar motsatsen: det var fullt med folk, men vi hittade ändå en lugn plats.', EN),
  V('Välj den bästa inledningen.', 'You are going to describe your favourite place. Which opening helps the listener to see it?', 'Imagine a small bench by a calm, dark lake.',
    [['This is a talk about a place that I like very much.','Vet du hur platsen ser ut efter den meningen?'],['My favourite place is the best one.','Det är en åsikt. Vad ser du framför dig?']],
    ['Vilken mening kan du göra en teckning av?','Leta efter saker och adjektiv som visar platsen, inte bara vad talaren tycker.'],
    '”Imagine …” betyder ”Föreställ dig …”. Bänken och den lugna, mörka sjön ger publiken en bild direkt.', EN),
  V('Lyssna på en del av ett tal och svara på frågan.', 'Which part of the presentation do you hear?', 'the conclusion',
    [['the introduction','Säger talaren vad talet ska handla om, eller vad det har handlat om?'],['the main part','Kommer det en ny punkt, eller knyter talaren ihop allt?']],
    ['Berättar talaren något nytt, eller säger talaren det viktigaste en gång till?','Lyssna på de två sista meningarna. När brukar man säga så?'],
    'Talaren sammanfattar, tackar för att publiken har lyssnat och frågar om någon har frågor. Det hör till avslutningen.',
    { ...EN, audio:'So, my town is small, but it has a beautiful river, a busy market and the best skate park I know. Come and see it one day! Thank you for listening. Does anyone have any questions?' }),
  V('Läs beskrivningen och svara på frågan.', 'Which sense is NOT used in the text?', 'touch',
    [['sight','”Sight” är syn. Beskriver texten något man kan se?'],['hearing','”Hearing” är hörsel. Finns det något ljud i texten?'],['smell','”Smell” är lukt. Finns det någon lukt i texten?']],
    ['Vad betyder de fyra sinnena på svenska?','Gå igenom texten mening för mening och skriv ner vilket sinne som används.'],
    'Kanel är en lukt (smell), regnet är ett ljud (hearing) och den gula lampan syns (sight). Inget beskriver hur något känns mot huden (touch).',
    { ...EN, figure:TEXT('My aunt’s kitchen', ['The kitchen smelled of cinnamon. Rain tapped on the window, and a yellow lamp shone over the table.']) })
];

const P3 = [
  V('Välj den version som passar publiken.', 'Your sentence is: ‘Several species of bat hibernate during the winter months.’ How can you say it to seven-year-olds?', 'Some bats sleep almost all winter! Could you do that?',
    [['Many kinds of bat go into hibernation when autumn is over.','Vilket ord i meningen kanske en sjuåring inte förstår?'],['Bats are small, and winter is cold.','Det är enkla ord. Men är det samma fakta som i din mening?']],
    ['Vad behöver yngre barn för att hänga med?','Välj enkla ord, men behåll fakta. Tala gärna direkt till barnen.'],
    'Versionen har samma fakta, men ”hibernate” har blivit ”sleep almost all winter”. Frågan gör att barnen är med.', EN),
  V('Läs slutet på talet och svara på frågan.', 'Vad är det bästa rådet till den som skrev slutet?', 'Flytta delen om hjälmar till huvuddelen.',
    [['Ta bort ”To sum up” och börja med en krok i stället.','Var i talet hör en krok hemma?'],['Skriv mer om hjälmar innan du tackar.','Är avslutningen rätt plats för en ny punkt?']],
    ['Vad ska en avslutning innehålla, och vad ska den inte innehålla?','Jämför meningarna: vilken sammanfattar, och vilken kommer med något nytt?'],
    'Avslutningen ska knyta ihop det du redan har sagt. Hjälmarna är en ny punkt och hör till huvuddelen.',
    { figure:TEXT('The end of a talk', ['To sum up, skateboarding is fun, and you can do it almost anywhere. Oh, and there are three kinds of helmet that I want to tell you about. Thank you for listening.']) }),
  V('Välj det bästa slutet.', 'You have described a busy market. Which ending leaves the listener with a feeling of the place?', 'The sun went down, and only the smell of spices was left.',
    [['That was all about our town market.','Är det ett slut på beskrivningen eller bara på talet?'],['The market is open from eight to four, every day except Sunday.','Det är fakta. Vilket sinne använder den som lyssnar?']],
    ['Vilket slut kan du se eller känna framför dig?','Ett slut som ger en känsla använder sinnena en sista gång.'],
    'Solnedgången och lukten av kryddor stannar kvar hos den som lyssnar. De andra ger bara information.', EN),
  V('Välj den mening som visar känslan.', 'Which sentence shows that people loved the concert, without saying it?', 'Everyone sang along until the lights came on.',
    [['Everyone was very happy with the concert that night.','Känslan står rakt ut. Vad gjorde publiken?'],['Everyone had a ticket for the big hall.','Får du veta vad de tyckte om konserten?']],
    ['Vad gör människor när de tycker om musiken?','En mening säger känslan rakt ut och en säger bara fakta. Vilken visar något som händer?'],
    'Publiken sjunger med ända tills lamporna tänds. Då förstår vi själva att de tyckte om konserten.', EN),
  V('Läs beskrivningen och svara på frågan.', 'How is the description organised?', 'From one end of the room to the other',
    [['From the smallest thing to the biggest','Är kartan minst och katten störst? Vilka ord börjar meningarna med?'],['From the oldest thing to the newest','Vet vi hur gamla alla saker är? Vilka ord börjar meningarna med?']],
    ['Hur skulle en kamera röra sig genom rummet?','Titta på hur varje mening börjar. Vilken sorts ord är det?'],
    '”Just inside the door”, ”in the middle” och ”at the far end” visar platser i rummet. Med en tydlig ordning kan publiken följa med.',
    { ...EN, figure:TEXT('The biology room', ['Just inside the door hangs an old map. In the middle of the room stands a long table full of plants. And at the far end, by the window, sleeps a grey cat.']) }),
  V('Välj den mening som använder flest sinnen.', 'Which sentence uses the most senses?', 'The hot soup smelled of garlic and warmed my fingers.',
    [['The soup was bright green with tiny white onions on top.','Det finns många detaljer. Men hur många olika sinnen är det?'],['The soup smelled good, so I had more.','Lukten är ett sinne. Finns det något mer?']],
    ['Räkna sinnen, inte detaljer. Hur många finns i varje mening?','Skriv ett ord för varje sinne: syn, hörsel, lukt, smak eller känsel.'],
    'Meningen har lukt (garlic) och känsel (hot, warmed my fingers). De andra har bara ett sinne var: syn respektive lukt.', EN),
  V('Lyssna på talet och svara på frågan.', 'What did the speaker forget?', 'To talk about the chess club',
    [['To say what the talk is about','Lyssna på den första meningen. Vad säger talaren där?'],['To sum up at the end','Lyssna på vad som sägs före ”thank you”. Vilken fras hör du?']],
    ['Vad lovar talaren i inledningen?','Räkna punkterna i inledningen och jämför med huvuddelen.'],
    'Talaren lovar tre saker: pjäserna, reglerna och schackklubben. Men bara pjäserna och reglerna kommer med. Kontrollera att huvuddelen har alla punkter du lovar.',
    { ...EN, audio:'Today I’m going to talk about chess. I’ll tell you about the pieces, the rules and our chess club. First, the pieces. Each player has sixteen of them. Moving on to the rules. White always starts, and you win when the other king can’t escape. To sum up, chess is a game for everyone who likes to think. Thank you for listening.' }),
  N('En signalfras lurar publiken. På vilken rad?', 3,
    TEXT('A talk about bread', ['(1) Today I’m going to talk about bread.','(2) First, let’s look at what bread is made of.','(3) To sum up, let’s look at how the oven works.','(4) Finally, how do people eat bread in different countries?','(5) So, bread is simple, but it is different everywhere. Thank you for listening.']),
    [[1,'Raden säger ämnet, och det passar i början. Vilken fras stämmer inte med det som kommer sedan?'],[2,'”First” passar till den första punkten. Vilken fras stämmer inte med det som kommer sedan?'],[4,'”Finally” passar till den sista punkten. Vilken fras stämmer inte med det som kommer sedan?'],[5,'”So” kan inleda en sammanfattning. Vilken fras stämmer inte med det som kommer sedan?']],
    ['Vad lovar varje signalfras att talaren ska göra?','Jämför frasen med det som faktiskt kommer sedan: är det en ny punkt eller ett slut?'],
    '”To sum up” lovar en sammanfattning, men här kommer en ny punkt. Bättre: Moving on to how the oven works.'),
  V('Välj det bästa svaret.', 'After your talk, someone asks a question that you can’t answer. What is the best reply?', 'Good question! I don’t know, but I can find out.',
    [['I’m not sure, but I’ll just say that it’s about ten.','Kan publiken lita på det svaret? Vad är ärligt att säga?'],['That wasn’t part of my talk.','Hur känns det för den som frågade?']],
    ['Hur kan du vara både ärlig och vänlig?','Man behöver inte kunna allt. Vad kan du erbjuda dig att göra?'],
    '”Find out” betyder ”ta reda på”. Ingen kan allt om sitt ämne, och det är bättre att säga det än att gissa.', EN)
];

/* ---------- Ny del: Say it clearly (engelska-ak8-say-it-clearly) ---------- */
const WETVET = TEXT('The Wet Vet', [
  'Victor Webb is a vet in a very small village. One Thursday the phone rang.',
  '‘I think there is something wrong with my sheep,’ said Mrs Thorn.',
  '‘Your ship?’ said Victor. ‘I don’t repair ships.’',
  '‘Not a ship. A sheep! It is chewing my shoes!’',
  '‘Where do you live?’  ‘In the thirteenth house.’  ‘The thirtieth?’  ‘No, the thirteenth!’',
  'It was raining. When Victor arrived, he was the wettest vet in the west.']);
const PRICKAR = TEXT('Stora och små prickar', [
  'En stor prick (●) visar den starka stavelsen. En liten prick (•) visar en svag.',
  'teacher  ● •', 'hotel  • ●', 'hospital  ● • •', 'banana  • ● •']);

const SC1 = [
  V('Välj ordet som börjar med samma ljud.', 'Which word starts with the same sound as ‘think’?', 'three',
    [['tree','Titta på början av ordet. Finns bokstäverna th där?'],['sink','Slutet låter likadant. Men var är tungan när du säger ”think”?']],
    ['Säg ”think” långsamt. Tungspetsen är mot tänderna.','Vilket ord börjar med samma två bokstäver?'],
    '”Think” och ”three” börjar båda med th. Tungspetsen är mot tänderna.', EN),
  V('Välj det som stämmer.', 'Vad gör munnen när du säger ”we”?', 'Läpparna är runda.',
    [['Tänderna vilar på underläppen.','Så är det i ”vet”. Prova att säga ”we” och känn efter.'],['Tungan är mellan tänderna.','Så är det i ”think”. Prova att säga ”we” och känn efter.']],
    ['Säg ”we” framför en spegel, eller känn på läpparna.','Börja som om du ska säga ett kort o.'],
    'W sägs med runda läppar och utan tänder: we, wet, window.'),
  V('Lyssna och svara på frågan.', 'Who helped the cat?', 'the vet',
    [['the wet man','”Wet” betyder blöt. Är det någon som är blöt här?'],['the west','”West” är ett väderstreck. Vem brukar hjälpa sjuka djur?']],
    ['Vem brukar hjälpa djur som är sjuka?','Ordet börjar med v: tänderna mot läppen.'],
    '”Vet” är en veterinär. ”Wet” betyder blöt. Bara det första ljudet skiljer dem åt.',
    { ...EN, audio:'My cat was sick last week, but the vet helped her. Now she is fine.' }),
  V('Titta på prickarna och svara.', 'Which word sounds like ‘hotel’ (• ●)?', 'guitar',
    [['window','Klappa ordet. Vilken klapp är starkast, den första eller den andra?'],['island','Klappa ordet. Vilken klapp är starkast, den första eller den andra?']],
    ['Vilken stavelse är stark i ”hotel”?','Säg orden högt och överdriv: gui-TAR, WIN-dow.'],
    '”Hotel” och ”guitar” är starka i slutet: ho-TEL, gui-TAR. ”Window” och ”island” är starka i början.', { ...EN, figure:PRICKAR }),
  V('Läs texten och svara på frågan.', 'Which word does Victor hear when Mrs Thorn says ‘sheep’?', 'ship',
    [['shoes','Skorna kommer senare i texten. Vad frågar Victor direkt?'],['chip','Det liknar, men vilket ord säger Victor i sin fråga?']],
    ['Vad frågar Victor efter Mrs Thorns första mening?','Victor pratar om något man kan reparera och åka med på havet.'],
    'Victor frågar: ”Your ship?” I ”sheep” är i-ljudet längre än i ”ship”.', { ...EN, figure:WETVET }),
  V('Välj det ord som passar.', 'I am hungry. I want to ___ a sandwich.', 'choose',
    [['shoes','Det är något man har på fötterna. Vilket ord betyder välja?'],['juice','Det är något man dricker. Vilket ord betyder välja?']],
    ['Vilket ord betyder välja?','Ordet börjar med ch, som i ”chair”.'],
    '”Choose” betyder välja och börjar som ”chair”. ”Shoes” är skor.', EN),
  T('Skriv den starka stavelsen.', 'The strong syllable in ‘ba-na-na’ is the ___ (first, second or third).', 'second', ['2','2nd'],
    [[['first','1','1st'],'Klappa det engelska ordet. Var är den starka klappen?'],[['third','3','3rd'],'Klappa långsamt: ba, na, na. Vilken är längst?']],
    ['Säg ordet högt och klappa samtidigt.','Den starka stavelsen är längre än de andra: ba-NA-na.'],
    'Den andra stavelsen är stark: ba-NA-na.'),
  V('Välj det råd som passar bäst.', 'Någon förstår inte vad du säger. Vad hjälper mest?', 'Säga det viktigaste ordet långsammare och tydligare.',
    [['Säga allt en gång till, lika snabbt.','Vad blir annorlunda för den som lyssnar?'],['Säga allt med mycket högre röst.','Var det volymen som var problemet, eller ett ord?']],
    ['Vad behöver den som lyssnar höra?','Ofta är det ett enda ord som blev otydligt.'],
    'Det viktigaste ordet behöver tid och en stark stavelse. Du kan också visa eller säga det med andra ord.'),
  V('Välj ordet som inte passar in.', 'Which word does NOT start with the same sound as ‘chair’?', 'shop',
    [['cherry','Säg ”chair” och ordet efter varandra. Låter början likadant?'],['cheese','Säg ”chair” och ordet efter varandra. Låter början likadant?']],
    ['”Chair” börjar med ett kort t-ljud: t + sh.','Vilket ord börjar utan t-ljudet?'],
    '”Shop” börjar med sh. ”Chair”, ”cherry” och ”cheese” börjar med ch, som har ett kort t-ljud först.', EN)
];

const SC2 = [
  V('Välj ordet med samma betoning.', 'Which word has the same stress as ‘hospital’ (● • •)?', 'photograph',
    [['tomorrow','Klappa ordet: to-mor-row. Vilken klapp är stark?'],['computer','Klappa ordet: com-pu-ter. Vilken klapp är stark?']],
    ['”Hospital” är starkt i början.','Klappa alla tre orden. Bara ett är starkt i början.'],
    '”Photograph” och ”hospital” är starka i början: PHO-to-graph, HOS-pi-tal.', EN),
  V('Välj det starkaste ordet.', '‘The blue bag?’  ‘No, I want the red bag.’  Which word is strongest in the answer?', 'red',
    [['want','Var det ordet som blev fel? Vad måste rättas?'],['bag','Båda pratar om en väska. Vad är det som skiljer?']],
    ['Vad missförstod den andra?','Det ord som rättar felet säger du starkast.'],
    'Färgen blev fel, så ”red” är starkast: ”No, I want the RED bag.”', EN),
  V('Lyssna och svara på frågan.', 'Which house does Ella live in?', 'number thirteen',
    [['number thirty','Lyssna på slutet av ordet. Är det starkt eller svagt?'],['number three','Hur många stavelser hör du?']],
    ['Lyssna på slutet av talet.','I ”thirteen” är slutet långt och starkt. I ”thirty” är början stark.'],
    'Ella bor i nummer 13. Thir-TEEN är starkt i slutet, THIR-ty är starkt i början.',
    { ...EN, audio:'Hi, it’s Ella. Come to my house at six. I live at number thirteen. It is the yellow house next to the bakery.' }),
  V('Läs texten och svara på frågan.', 'Why does Victor ask about ‘the thirtieth’ house?', 'The two words sound almost the same.',
    [['He knows somebody who lives there.','Står det något om det? Vad hände med ”sheep” tidigare?'],['Mrs Thorn says the wrong number.','Vad säger Mrs Thorn båda gångerna?']],
    ['Vad hände tidigare i texten med ”sheep” och ”ship”?','Säg ”thirteenth” och ”thirtieth” högt efter varandra.'],
    '”Thirteenth” och ”thirtieth” låter nästan likadant. Betoningen hjälper: thir-TEENTH, men THIR-ti-eth.', { ...EN, figure:WETVET }),
  T('Skriv ordet som saknas.', 'The dog is not dry. It is ___.  (one word, starts with w)', 'wet', [],
    [[['vet'],'”Vet” betyder veterinär. Vilken bokstav gör läpparna runda?'],[['west'],'”West” är väster. Ordet du söker har tre bokstäver.']],
    ['Vad är motsatsen till ”dry”, torr?','Tre bokstäver. Läpparna är runda i början.'],
    '”Wet” betyder blöt. Med v i stället för w blir det ”vet”, en veterinär.'),
  V('Välj det som stämmer.', 'I vilket ord hörs inte bokstaven?', 'k i ”knife”',
    [['k i ”kite”','Säg ”kite”. Hör du ett k i början?'],['t i ”tea”','Säg ”tea”. Hör du ett t i början?']],
    ['Säg orden högt. Vad är det första ljudet?','Några engelska ord har bokstäver som är tysta.'],
    'I ”knife” är k tyst. Ordet låter som om det börjar med n. Så är det också i ”know” och ”knee”.', SVEN),
  V('Välj ordet som inte passar in.', 'Which word has a different stress?', 'police',
    [['teacher','Klappa alla tre orden. Är det här starkt i början eller i slutet?'],['island','Klappa alla tre orden. Är det här starkt i början eller i slutet?']],
    ['Två av orden är starka i början.','Säg dem och överdriv den starka delen.'],
    '”Police” är starkt i slutet: po-LICE. ”Teacher” och ”island” är starka i början.', EN),
  V('Välj det bästa sättet att öva.', 'Du vill säga ”vegetable” tydligt. Vad gör du först?', 'Klappar ordet och hittar den starka stavelsen.',
    [['Säger varje bokstav lika starkt.','Hur många stavelser hörs egentligen? Alla bokstäver hörs inte.'],['Säger det så snabbt jag kan.','Vad händer med den starka stavelsen då?']],
    ['Vilken del av ordet hjälper lyssnaren mest?','Ordet har fyra vokaler men oftast bara tre stavelser: VEG-ta-ble.'],
    'Börja med den starka stavelsen: VEG-ta-ble. Resten av ordet är kort och svagt.'),
  V('Välj paret där bara det första ljudet skiljer.', 'Which pair is different only in the first sound?', 'vest – west',
    [['ship – sheep','Var i orden är skillnaden, i början eller i mitten?'],['watch – wash','Var i orden är skillnaden, i början eller i slutet?']],
    ['Säg paren högt. Lyssna på början, mitten och slutet.','I ett av paren byts bara v mot w.'],
    '”Vest” och ”west” skiljer sig bara i början. I ”ship – sheep” är vokalen olika och i ”watch – wash” är slutet olika.', EN)
];

const SC3 = [
  V('Välj det som stämmer.', 'Which is right?', 'a REcord, to reCORD',
    [['a reCORD, to REcord','Är det substantivet eller verbet som brukar vara starkt i början?'],['a REcord, to REcord','Hör du någon skillnad i ”She broke the record” och ”Please record this”?']],
    ['Säg: ”She has the school record.” Säg sedan: ”Can you record my voice?”','Substantivet är starkt i början och verbet i slutet.'],
    'Substantivet är ”a REcord” och verbet är ”to reCORD”. Samma mönster finns i ”a PREsent” och ”to preSENT”.', EN),
  V('Välj vad talaren menar.', '‘SAM didn’t break the window.’ What does the speaker mean?', 'Somebody else broke it.',
    [['Sam broke something else.','Då skulle ett annat ord vara starkt. Vilket?'],['The window is not broken.','Säger talaren något om det? Vilket ord är starkt?']],
    ['Vilket ord är skrivet med stora bokstäver?','Det starka ordet visar vad som är fel. Här är det personen.'],
    'När ”Sam” är starkast menar talaren att det var någon annan.', EN),
  V('Välj vad talaren menar.', '‘Sam didn’t break the WINDOW.’ What does the speaker mean?', 'Sam broke something else.',
    [['Somebody else broke it.','Då skulle namnet vara starkast. Vilket ord är starkt nu?'],['Sam opened the window.','Då skulle verbet vara starkast. Vilket ord är starkt nu?']],
    ['Vilket ord är starkast den här gången?','Det starka ordet är det som inte stämmer. Vad kan det bytas mot?'],
    'När ”window” är starkast var det en annan sak som gick sönder.', EN),
  V('Titta på betoningen och svara.', 'photograph → photographer. What happens to the stress?', 'It moves to the second syllable.',
    [['It stays on the first syllable.','Klappa pho-TO-gra-pher. Var är den starka klappen?'],['It moves to the last syllable.','Säg slutet av ordet. Är ”-pher” långt eller kort?']],
    ['Klappa båda orden efter varandra.','PHO-to-graph blir pho-TO-gra-pher.'],
    'Betoningen flyttar ett steg: PHOtograph, phoTOgrapher.', EN),
  V('Lyssna och svara på frågan.', 'Which day are they meeting?', 'Thursday',
    [['Tuesday','Omar säger den dagen också. Vad svarar Sara?'],['Saturday','Säger någon den dagen? Lyssna efter vad Sara rättar.']],
    ['Omar hör först fel dag. Vad rättar Sara?','Sara säger dagen två gånger.'],
    'Sara säger: ”No, on Thursday.” Tuesday och Thursday kan förväxlas om th och t låter likadant.',
    { ...EN, audio:'Sara: Let’s meet on Thursday at four. Omar: On Tuesday? Sara: No, on Thursday. The day after Wednesday.' }),
  T('Skriv ordet som saknas.', 'She won the race and set a new school ___.  (noun, strong first syllable)', 'record', ['a record'],
    [[['present'],'Det ordet följer samma mönster. Men vad sätter man när man springer snabbare än alla andra?'],[['rekord'],'Du tänker rätt! På engelska skrivs det med en annan bokstav än k.']],
    ['Vad sätter man när man är snabbast någonsin?','Ordet liknar svenskans ”rekord”, men stavas med c.'],
    '”A record” är ett rekord. Som substantiv är det starkt i början: REcord.'),
  V('Välj den mening som passar bäst.', 'Du ska lämna ett telefonmeddelande om tid och plats. Vad gör det tydligast?', 'It’s at four on Thursday. That’s Thursday, at four.',
    [['Sometime this week, maybe around four or so.','Vet lyssnaren vilken dag det är?'],['It’s at four. Don’t be late. Bye!','Vilken uppgift saknas? Hinner lyssnaren skriva?']],
    ['Vad måste lyssnaren kunna skriva ner?','Viktiga uppgifter kan man säga två gånger, med en paus emellan.'],
    'Tid och dag sägs två gånger med en kort paus. Då hinner lyssnaren kontrollera.', SVEN),
  V('Välj det som stämmer.', 'Vad är målet när man övar uttal?', 'Att andra ska förstå vad jag menar.',
    [['Att låta som om man är född i London.','Miljontals människor pratar engelska med olika brytning. Vad är viktigast i ett samtal?'],['Att aldrig säga fel.','Vad kan man göra om något blir fel i ett samtal?']],
    ['Varför pratar människor med varandra?','Alla har en brytning, även de som har engelska som förstaspråk.'],
    'Målet är att bli förstådd. Alla har en brytning, och det går alltid att säga något en gång till.'),
  V('Välj ordet som följer mönstret.', 'Which word changes stress when it becomes a verb, like ‘record’?', 'present',
    [['answer','Säg ”my answer” och ”to answer”. Hör du någon skillnad?'],['visit','Säg ”a visit” och ”to visit”. Hör du någon skillnad?']],
    ['Säg varje ord som substantiv och som verb.','”I got a …” och ”I will … my project”. I ett av orden flyttar betoningen.'],
    'A PREsent är en gåva, och to preSENT är att presentera. ”Answer” och ”visit” låter likadant som substantiv och verb.', EN)
];

omrade({
  arskurs:8, amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak8-formal-writing', spar:1, uppgift:F1[2] },
    { del:'engelska-ak8-presentation', spar:1, uppgift:P1[2] },
    { del:'engelska-ak8-say-it-clearly', spar:1, uppgift:SC1[3] },
    { del:'engelska-ak8-formal-writing', spar:2, uppgift:F2[2] },
    { del:'engelska-ak8-presentation', spar:2, uppgift:P2[0] },
    { del:'engelska-ak8-say-it-clearly', spar:2, uppgift:SC2[1] },
    { del:'engelska-ak8-formal-writing', spar:3, uppgift:F3[6] },
    { del:'engelska-ak8-presentation', spar:3, uppgift:P3[1] }
  ],
  delar:{
    'engelska-ak8-formal-writing': {
      titel:'A formal email',
      forklaring:[
        'Du skriver ett [[formellt|formal]] mejl till någon du inte känner, till exempel på en skola, ett företag eller ett museum.',
        'Mejlet har sex delar: [[ämnesrad|subject line]], [[hälsning|greeting]] (Dear Ms Price, eller Dear Sir or Madam, om du inte vet namnet), [[syfte|purpose]] (I am writing to …), en huvuddel med fakta och artiga frågor, en artig avslutning (I look forward to hearing from you.) och en [[hälsningsfras|sign-off]] med hela namnet (Kind regards,).',
        '[[Tonen|tone]] är artig: Could you please …? I would like to … Skriv ut korta former (I’m blir I am) och undvik slang som wanna och gonna.'
      ],
      exempel:{ titel:'Exempel: Ett mejl till simhallen', steg:[
        'Ämnesrad: Question about the diving course',
        'Hälsning: Dear Mr Lee,',
        'Syfte: I am writing to ask about the diving course in August.',
        'Artig fråga: Could you please tell me what time it starts?',
        'Avslutning: Thank you for your help. I look forward to hearing from you.',
        'Hälsningsfras och hela namnet: Kind regards, Alex Morgan' ] },
      ord:{
        'formal':'Formal betyder formell: artigt och korrekt språk till någon man inte känner. Motsatsen är informal, vardaglig.',
        'subject line':'Subject line är ämnesraden. Den visar vad mejlet handlar om.',
        'greeting':'Greeting är hälsningen i början av mejlet, till exempel ”Dear Mr Lee,”.',
        'purpose':'Purpose betyder syfte: varför du skriver.',
        'sign-off':'Sign-off är hälsningsfrasen och namnet i slutet av mejlet.',
        'tone':'Tone är tonen: hur texten låter, till exempel artig, sur eller kompisaktig.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ lang:'en',
        uppgift:'Skriv ett formellt mejl på engelska till Ms Grant på Greenhill Climbing Centre. Du vill gå på en klätterkurs för nybörjare i augusti och behöver veta mer. Skriv 5–8 meningar mellan hälsningen och hälsningsfrasen.\n\nPlatsen finns inte på riktigt, och mejlet skickas inte. Skriv under med ett uppdiktat för- och efternamn, och skriv inte din riktiga adress eller ditt telefonnummer.',
        checklista:['Mejlet har en tydlig ämnesrad och börjar med Dear + titel + efternamn.','Den första meningen säger varför jag skriver: I am writing to …','Jag ställer minst en artig fråga, till exempel med Could you please …?','Det finns inga korta former (I’m, don’t) och ingen slang.','Mejlet slutar med en artig avslutning, Kind regards och ett uppdiktat för- och efternamn.'],
        exempel:'Subject: Question about the climbing course\n\nDear Ms Grant,\n\nI am writing to ask about …',
        modell:{
          1:'Subject: Question about the climbing course\n\nDear Ms Grant,\n\nI am writing to ask about the climbing course in August. I am 14 years old, and I am a beginner. Could you please tell me how much the course costs? I would also like to know what time it starts. Thank you for your help. I look forward to hearing from you.\n\nKind regards,\nElla Brook',
          2:'Subject: Climbing course for beginners in August\n\nDear Ms Grant,\n\nI am writing to ask about your climbing course for beginners in August. I am 14 years old, and I have only tried climbing once, at a school sports day. I enjoyed it very much and would like to learn more. Could you please tell me which days the course takes place and how much it costs? I would also like to know if I need to bring my own shoes. Thank you for your time. I look forward to hearing from you.\n\nKind regards,\nNoah Field',
          3:'Subject: Two questions about the beginners’ course in August\n\nDear Ms Grant,\n\nI am writing to ask about the climbing course for beginners in August. I am 14 years old, and I would like to join the course together with a friend. We have never climbed before, but we are both used to training because we swim twice a week. Could you please tell me if there are still two places left? Unfortunately, we cannot come on Wednesdays, so I would be grateful if you could also send me the dates. If the course is already full, is it possible to join a waiting list? Thank you for your time. I look forward to hearing from you.\n\nKind regards,\nTilda Moss' } }
    },
    'engelska-ak8-presentation': {
      titel:'Give a presentation',
      forklaring:[
        'En presentation har tre delar. I [[inledningen|introduction]] fångar du publiken med en [[krok|hook]] och säger vad du ska prata om. I [[huvuddelen|main part]] går du igenom dina punkter. I [[avslutningen|conclusion]] sammanfattar du och tackar.',
        '[[Signalfraser|signposts]] visar var i talet du är: Today I’m going to talk about …, First …, Moving on to …, Finally …, To sum up …',
        'På ett [[stödordskort|cue card]] skriver du bara nyckelord. Då kan du titta upp och prata fritt.',
        'Beskriv levande: vad kan man se, höra, lukta, smaka eller känna? Välj exakta ord, till exempel huge i stället för very big. Många är nervösa när de ska tala, och en paus är helt okej.'
      ],
      exempel:{ titel:'Exempel: Från stödord till tal', steg:[
        'Stödord: train – red seats – bread smell',
        'Krok: Have you ever eaten breakfast on a night train?',
        'Ämne: Today I’m going to talk about the train to the north.',
        'Levande beskrivning: The seats are soft and red, and in the morning the whole train smells of warm bread.',
        'Avslutning: To sum up, a night train is a hotel with a view. Thank you for listening.' ] },
      ord:{
        'introduction':'Introduction är inledningen, början av presentationen.',
        'hook':'Hook betyder krok: en fråga eller ett överraskande faktum som gör publiken nyfiken.',
        'main part':'Main part är huvuddelen, där du går igenom dina punkter.',
        'conclusion':'Conclusion är avslutningen, där du säger det viktigaste en gång till och tackar.',
        'signposts':'Signposts är signalfraser som visar var i talet du är, som vägskyltar.',
        'cue card':'Cue card är ett stödordskort, ett litet kort med nyckelord.'
      },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{ lang:'en',
        uppgift:'Skriv ett kort tal på engelska, 7–10 meningar, där du presenterar en plats. Den får gärna vara uppdiktad, till exempel ett bibliotek under vattnet eller en stad utan bilar. Du kan också välja en plats som många känner till. Skriv inte var du bor. Läs sedan talet högt för dig själv.',
        checklista:['Talet börjar med en krok, till exempel en fråga.','Jag säger vad jag ska prata om.','Jag har minst två signalfraser, till exempel First och Moving on to.','Beskrivningen använder minst två sinnen, till exempel syn och hörsel.','Slutet sammanfattar och tackar publiken.'],
        exempel:'Have you ever wanted to …? Today I’m going to talk about …',
        modell:{
          1:'Have you ever seen a town without cars? Today I’m going to talk about Silent Bay. First, let’s look at the streets. They are full of flowers and yellow bikes. Moving on to the sounds. You can hear birds, bells and the sea. To sum up, Silent Bay is a calm and beautiful town. Thank you for listening.',
          2:'Would you like to read a book at the bottom of the sea? Today I’m going to talk about the Blue Library. First, let’s look at the building. The walls are made of thick glass, and huge grey fish swim slowly past the shelves. Moving on to the atmosphere. It is so quiet that you can hear the pages turn, and the air smells of salt and old paper. To sum up, the Blue Library is a place where you can read and dream at the same time. Thank you for listening. Does anyone have any questions?',
          3:'What does a city sound like when all the engines stop? Today I’m going to talk about Lantern Hill, a city where people only walk, cycle or take the tram. First, imagine the morning. The streets smell of fresh bread, and bicycle bells ring at every corner. Moving on to the main square. A hundred paper lanterns hang above the old stone fountain, and children cool their hands in the ice-cold water. Finally, let’s climb the hill at sunset. The windows below us turn gold one by one, and the last tram hums on its way home. To sum up, Lantern Hill shows that a city can be full of life without being full of cars. Thank you for listening.' } }
    },
    'engelska-ak8-say-it-clearly': {
      titel:'Say it clearly',
      forklaring:[
        'Några engelska ljud finns inte i svenskan. När du säger [[th]] är tungspetsen mot tänderna: think, three, this. När du säger v är tänderna mot underläppen: vet. När du säger w är läpparna runda: wet.',
        'Ch låter som ett kort t och sedan sh: chair, choose. Sh har inget t-ljud: share, shoes. Ett enda ljud kan ändra ordet. Två sådana ord kallas [[minimala par|minimalt par]].',
        'I varje längre ord är en [[stavelse]] starkast. Det kallas [[betoning]], på engelska stress: TEA-cher, ho-TEL, HOS-pi-tal, ba-NA-na.',
        'I en mening säger du det viktigaste ordet starkast: ”No, I want the RED bag.” Alla har en [[brytning]]. Målet är att andra ska förstå dig.'
      ],
      exempel:{ titel:'Exempel: Säg ”tomorrow” tydligt', steg:[
        'Dela ordet i stavelser: to – mor – row.',
        'Klappa det. Vilken klapp är starkast? Den i mitten.',
        'Skriv den starka delen med stora bokstäver: to-MOR-row.',
        'Säg ordet långsamt och gör MOR lite längre. De andra delarna är korta.',
        'Säg det i en mening: See you tomorrow!' ] },
      ord:{
        'th':'Två bokstäver som blir ett ljud. Tungspetsen är mot tänderna: think, this.',
        'minimalt par':'Två ord där bara ett ljud skiljer: vet och wet, think och sink.',
        'stavelse':'En del av ett ord som du kan klappa: ho-tel har två stavelser.',
        'betoning':'Att en stavelse eller ett ord sägs starkast. Heter stress på engelska.',
        'brytning':'Uttal som visar vilka andra språk eller platser man har med sig.'
      },
      antal:8,
      spar:{ 1:SC1, 2:SC2, 3:SC3 },
      skriv:{ lang:'en',
        uppgift:'Skriv en kort dialog på engelska, 6–8 repliker, där en person hör fel. Ett ord ska låta nästan som ett annat, till exempel ship och sheep, thirteen och thirty eller Tuesday och Thursday. Skriv det starka ordet med STORA bokstäver när personen rättar. Läs sedan dialogen högt för dig själv, om du vill.',
        checklista:['Dialogen har 6–8 repliker.','En person hör fel på ett ord.','Någon rättar, och det starka ordet har stora bokstäver.','Jag har med minst tre ord med th, v, w, ch eller sh.','Man förstår hur det slutar.'],
        exempel:'Mum: Can you buy cherries?\nAli: Sherry? …',
        modell:{
          1:'Guest: I want a wet towel, please.\nHotel: A vet?\nGuest: No, a WET towel. I am very hot.\nHotel: Oh! I thought your dog was sick.\nGuest: I don’t have a dog.\nHotel: Here is your towel. It is very wet!',
          2:'Nora: The bus leaves at ten thirteen.\nSam: Ten thirty? Then we have lots of time.\nNora: No, ten thirTEEN! That is in three minutes.\nSam: What? I am not wearing any shoes!\nNora: Choose a pair and run!\nSam: I think these are my brother’s.\nNora: Never mind. There is the bus!',
          3:'Captain: Welcome on board. Where is the sheep you wanted to show me?\nFarmer: The ship? We are standing on it.\nCaptain: Not the SHIP. The SHEEP. You said there was something wrong with her.\nFarmer: I said there was something wrong with the wheel.\nCaptain: The wheel? But I have called a vet from the next village!\nFarmer: Then I hope he can repair a wheel.\nCaptain: He is on his way, and he sounded very wet.\nFarmer: Good. In this weather, only a wet vet would come.' } }
    }
  }
});
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 8) === */
/* Eget område (se innehall/egna-omraden.js). Alla lästexter och hörtexter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(…): eleven skriver ett ord. fel: [[[felsvar, …], förklaring], …] */
const T = (instr, prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', lang:'en', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].some(w => norm(w) === norm(raw))); return f ? f[1] : null; }, ...mer });
const EN = { lang:'en' };                    // fråga och alternativ på engelska
const SVEN = { optLang:'en' };               // fråga på svenska, alternativ på engelska
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');

/* ---------- Del 1: Everyday phrases ---------- */
const P1 = [
  V('Välj det som passar att säga.', 'Your friend sends you a message: “I can’t come today. I’ve got a cold.” What do you answer?', 'Oh no! Get well soon!',
    [['Oh, congratulations!','Det säger man när något bra har hänt. Hur mår din vän?'],['Oh, have a nice trip!','Det säger man till någon som ska resa. Varför stannar din vän hemma?']],
    ['Vad har hänt med din vän?','”A cold” är en förkylning. Vad önskar man någon som är sjuk?'],
    '”Get well soon!” betyder ”Krya på dig!”. ”Congratulations!” betyder ”Grattis!”.', EN),
  V('Välj det som passar att säga.', 'Hiba says: “Guess what! I won the chess competition!” What do you answer?', 'Congratulations!',
    [['Good luck!','Det säger man före tävlingen. Är tävlingen redan klar?'],['Never mind!','Det betyder ”Det gör inget!”. Har det gått bra eller dåligt för Hiba?']],
    ['Är tävlingen klar, och hur gick den?','”I won” betyder ”jag vann”. Vad säger man till den som har lyckats?'],
    '”Congratulations!” betyder ”Grattis!”. ”Good luck!” (lycka till) säger man innan.', EN),
  V('Välj det som passar att säga.', 'You step on someone’s foot in the bus queue. What do you say?', 'I’m so sorry!',
    [['Here you are!','Det säger man när man ger någon något. Vad har hänt här?'],['You’re welcome!','Det svarar man när någon tackar. Har någon tackat dig?']],
    ['Vad säger man på svenska i samma situation?','Du har gjort något av misstag. Vilken fras är en ursäkt?'],
    '”I’m so sorry!” betyder ”Förlåt så mycket!”. ”Here you are” är ”varsågod” när du ger någon något.', EN),
  T('Skriv det artiga ord som saknas.', '“Hi! Can I have a hot chocolate, ___?” “Of course. Here you are.”', 'please', [],
    [[['thanks','thank you'],'Det säger man oftast när man får något. Vilket ord hör till en artig fråga?'],[['pleas','plese','plise','pleace','pleese'],'Rätt ord! Titta på stavningen. Vokalljudet stavas som i ”tea”. Hur slutar ordet?'],[['now'],'Det låter som en order. Vilket ord gör frågan vänlig?']],
    ['Vilket ord gör en engelsk beställning vänlig?','Svenskan har inget exakt ord för det. Vi säger ibland ”tack” eller ”är du snäll”.'],
    '”Please” gör frågan artig. På engelska säger man det nästan alltid när man ber om något.'),
  V('Lyssna och svara på frågan.', 'You are at a café. What can you not buy today?', 'a sandwich',
    [['a piece of cake','Vad säger rösten är nybakat? Finns det kvar?'],['a cup of tea','Rösten nämner te. Är det något man kan få?']],
    ['Vad erbjuder personen, och vad är slut?','”I’m sorry” visar att det kommer något tråkigt. Vad nämns då? ”All gone” betyder slut.'],
    '”The sandwiches are all gone” betyder att smörgåsarna är slut. Kakan och teet finns.',
    { ...EN, audio:'Hello there! What can I get you? We’ve got fresh apple cake, and there’s hot tea too. I’m sorry, but the sandwiches are all gone today.' }),
  V('Lyssna och välj ett svar som passar.', 'What do you say to Tove?', 'Nice to meet you!',
    [['Long time no see!','Det säger man till någon man inte har sett på länge. Har ni träffats förut?'],['See you tomorrow!','Det säger man när man går. Är ni i början eller slutet av samtalet?']],
    ['Känner ni varandra?','”We haven’t met” betyder att ni inte har träffats. Vad säger man första gången?'],
    '”Nice to meet you!” betyder ”Trevligt att träffas!” och passar när man ses för första gången.',
    { ...EN, audio:'Hi! I don’t think we’ve met before. I’m Tove, and I’ve just started in your class.' }),
  V('Välj det svar som passar.', '“Thank you for carrying my bags!” What do you answer?', 'You’re welcome!',
    [['Welcome!','Det säger man när någon kommer på besök. Vad svarar man på ett tack?'],['Yes, please!','Det säger man när man vill ha något. Erbjuder personen dig något?']],
    ['Vad svarar man på svenska när någon tackar?','Frasen har två ord och ser ut som ”välkommen”, men den betyder något annat här.'],
    '”You’re welcome!” betyder ”Varsågod!” eller ”Ingen orsak!”. Bara ”Welcome!” betyder ”Välkommen!”.', EN),
  V('Välj det mest artiga sättet att fråga.', 'You want to ask a stranger what time it is. What do you say?', 'Excuse me, do you know what time it is?',
    [['Hello, I want to know what time it is now!','Är det en fråga eller ett krav?'],['Hey you, what does your watch say?','Hur låter ”Hey you” till någon man inte känner?']],
    ['Hur börjar man när man vill få en främlings uppmärksamhet?','På svenska säger man ”Ursäkta” först. Vad heter det på engelska?'],
    '”Excuse me” betyder ”Ursäkta” och används när man vill fråga någon något. ”Sorry” säger man mest när man ber om förlåtelse.', EN),
  V('Välj rätt ordning.', 'Put this café conversation in order.', 'B – C – A',
    [['C – B – A','Slutet stämmer. Men vem brukar tala först när man kommer fram till disken?'],['B – A – C','Början stämmer. Kan man säga priset innan man vet vad kunden vill ha?']],
    ['Vem säger varje rad: den som arbetar där eller kunden?','Frågan kommer före beställningen. Vad kommer allra sist?'],
    'B är frågan, C är beställningen och A är priset. ”That’s three pounds” betyder ”Det blir tre pund”.',
    { ...EN, figure:TEXT('At the café', ['A: That’s three pounds, please.','B: Hello! What would you like?','C: A cup of tea, please.']) })
];

const P2 = [
  V('Välj det svar som passar.', 'A shop assistant asks: “Can I help you?” You only want to see what they have. What do you say?', 'I’m just looking, thanks.',
    [['I’m looking for a jacket, please.','Då vill man ha hjälp att hitta något. Vad vill du göra?'],['I’m just leaving now, thanks.','Då är du på väg ut. Vad vill du göra i affären?']],
    ['Vill du ha hjälp eller klara dig själv?','På svenska säger man ”Jag tittar bara”. Vilket litet ord betyder ”bara”?'],
    '”I’m just looking, thanks” betyder ”Jag tittar bara, tack”.', EN),
  V('Välj det som passar att säga.', 'You try on a jumper in a shop, but it’s too small. What do you ask?', 'Do you have this in a larger size?',
    [['Do you have this in another colour?','Vad är problemet med tröjan: färgen eller något annat?'],['Do you have any smaller ones?','Tröjan är ”too small”. Åt vilket håll behöver du gå?']],
    ['Vad är fel med tröjan?','”Too small” betyder för liten. Vad ber du om då?'],
    '”Do you have this in a larger size?” betyder ”Har ni den här i en större storlek?”.', EN),
  V('Lyssna på telefonmeddelandet och svara på frågan.', 'What should you do now?', 'Stay on the phone.',
    [['Call back in five minutes.','Vad händer om fem minuter? Är det du eller kliniken som gör något?'],['Leave a message.','Ber rösten dig att tala in något?']],
    ['Vad betyder ”please hold” i telefonen?','”Lines” är telefonlinjer. Är de lediga eller upptagna, och vad händer sedan?'],
    '”Please hold” betyder ”Var god vänta kvar”. Någon svarar om ungefär fem minuter.',
    { ...EN, audio:'Hello, and thank you for calling Green Street Dental Clinic. All our lines are busy at the moment. Please hold, and someone will answer in about five minutes.' }),
  V('Välj det svar som passar.', 'You answer the phone at home: “Hello, can I speak to Ella, please?” What do you say?', 'Hold on, I’ll get her.',
    [['Yes, you can speak now.','Personen kan redan tala. Vem är det personen vill nå?'],['No, I’m not speaking.','Vad vill personen egentligen veta? Är Ella hemma?']],
    ['Vem vill personen prata med?','Det är ingen fråga om att kunna tala. Du ska hämta någon. Vad säger man medan den andra väntar?'],
    '”Hold on” betyder ”Vänta lite”, och ”I’ll get her” betyder ”Jag hämtar henne”.', EN),
  V('Välj det svar som är ett vänligt nej.', '“Do you want to come to the cinema tonight?” You can’t. What is a friendly answer?', 'I’d love to, but I have training.',
    [['No, I don’t want to go there.','Det är ett nej. Men hur känns det för den som frågade?'],['Great, what time does it start?','Det är vänligt. Men är det ett ja eller ett nej?']],
    ['Vilka två saker ska svaret visa?','Visa först att du gärna hade velat. Ge sedan ett skäl efter ”but”.'],
    '”I’d love to, but …” betyder ”Jag skulle gärna vilja, men …”. Med ett skäl blir ett nej vänligare.', EN),
  T('Skriv det lilla ord som saknas.', '“Can I help you?” “Yes, please. I’m looking ___ a birthday present, but I can’t find anything nice.”', 'for', [],
    [[['after'],'”Look after” betyder ta hand om. Vad gör personen med presenten?'],[['at'],'”Look at” betyder titta på. Har personen hittat presenten än?'],[['efter'],'Det är det svenska ordet. Vilket ord används på engelska?'],[['to'],'”Look to” passar inte här. Vilket litet ord hör ihop med ”look” när man letar?']],
    ['Har personen hittat presenten, eller är den kvar att hitta?','På svenska letar man ”efter” något. Men ”look after” betyder något helt annat på engelska.'],
    '”Look for” betyder leta efter. ”Look after” betyder ta hand om och ”look at” titta på.'),
  V('Välj det bästa sättet att avbryta.', 'Two teachers are talking. You need to tell them that a pupil has hurt his knee. How do you begin?', 'Sorry to interrupt, but …',
    [['Be quiet for a moment, …','Det får dem att lyssna. Men hur låter det?'],['When you have finished, …','Det är artigt. Men kan saken vänta?']],
    ['Kan det du ska säga vänta?','Du behöver bryta in direkt men ändå låta vänlig. ”Interrupt” betyder avbryta.'],
    '”Sorry to interrupt, but …” betyder ”Förlåt att jag avbryter, men …”. Det är artigt och fungerar direkt.', EN),
  V('Lyssna och svara på frågan.', 'You are on a train. What does the person want?', 'to sit next to you',
    [['to know who you are with','Vad pekar ordet ”here” på: en person eller en plats?'],['to get off the train','Frågar personen om en station? Vad gäller frågan?']],
    ['Vad är ”this seat”?','”Is it taken?” betyder ”Är den upptagen?”. Varför frågar man det?'],
    'Personen undrar om platsen är ledig. Du kan svara ”No, go ahead!” om den är det.',
    { ...EN, audio:'Excuse me, is this seat taken? The rest of the train is full, I’m afraid.' }),
  V('Välj det svar som visar att du bryr dig.', 'Omar says: “My bike was stolen yesterday.” What do you answer?', 'I’m sorry to hear that.',
    [['I’m sorry I’m late.','Vad ber man om ursäkt för då? Vad har hänt Omar?'],['I’m glad to hear that.','”Glad” betyder glad. Är det en bra nyhet?']],
    ['Är det en bra eller en dålig nyhet?','”Sorry” kan betyda både ”förlåt” och ”ledsen”. Vad passar här?'],
    '”I’m sorry to hear that” betyder ”Vad tråkigt att höra”. Man tar inte på sig skulden när man säger så.', EN)
];

const P3 = [
  V('Läs samtalet och förklara missförståndet.', 'What has Lina not understood?', 'Sam wants her to do something.',
    [['Sam thinks that she is weak.','Handlar frågan om hur stark Lina är?'],['Sam wants to know her opinion.','Vad skulle Sam ha nytta av: en åsikt eller saltet?']],
    ['Vad händer efter Linas svar?','”Can you …?” kan vara en fråga om vad någon klarar, men också något annat. Vad behöver Sam?'],
    '”Can you pass the salt?” är en artig uppmaning, inte en fråga om vad Lina kan. Man svarar med ”Sure, here you are” och skickar saltet.',
    { ...EN, figure:TEXT('At dinner', ['Sam: Can you pass the salt?','Lina: Yes, I can.','(Lina goes on eating. Sam waits.)','Sam: So … can I have it?']) }),
  V('Välj rätt förklaring.', 'Vad betyder svaret ”Not at all”?', 'Det går bra att öppna fönstret.',
    [['Fönstret måste vara stängt.','”Not” låter som ett nej. Men nej till vad?'],['Personen har inte bestämt sig än.','”At all” gör svaret starkare. Är personen säker eller osäker?']],
    ['Översätt frågan ordagrant: ”Skulle du ha något emot …?”','Om man inte har något emot det, vad får den andra då göra?'],
    '”Would you mind …?” betyder ”Har du något emot …?”. ”Not at all” betyder ”Inte alls”, alltså går det bra.', { figure:TEXT(null, ['“Would you mind if I opened the window?”', '“Not at all.”']) }),
  V('Välj det som är både vänligt och tydligt.', 'Your new neighbour plays loud music late in the evening. What do you say?', 'Sorry to bother you, but could you turn it down a little?',
    [['Turn it down right now, or I’ll never speak to you again!','Det är tydligt. Men hur börjar det er kontakt som grannar?'],['Hi! What a nice song. You really have a lot of music at home!','Det är vänligt. Men förstår grannen vad du vill?']],
    ['Vilka två krav ställer uppgiften på svaret?','Grannen ska förstå precis vad du vill och ändå känna sig vänligt bemött.'],
    '”Sorry to bother you” betyder ”Förlåt att jag stör”. ”Could you …?” säger tydligt vad du vill, utan att låta som en order.', EN),
  V('Lyssna och dra en slutsats.', 'You have lost the receipt. What can you do?', 'Choose something else in the shop.',
    [['Get your money back.','Vad krävs för det? Har du det kvar?'],['Get the jumper repaired.','Säger rösten något om att laga? Vilka två möjligheter nämns?']],
    ['Vilka två möjligheter nämns, och vad krävs för var och en?','”Receipt” betyder kvitto. Vad gäller ”without it”?'],
    'Med kvitto får man pengarna tillbaka. Utan kvitto kan man byta till en annan vara: ”swap it for something else”.',
    { ...EN, audio:'Of course you can return the jumper. If you’ve got the receipt, I can give you your money back. Without it, I’m afraid you can only swap it for something else.' }),
  V('Hitta raden som inte passar.', 'One line in this phone call is wrong. Which one?', 'line 4',
    [['line 2','Maja är inte hemma. Är det konstigt att erbjuda sig att ta emot ett meddelande?'],['line 5','Vad svarar man på i den raden? Passar det efter en fråga om telefonnummer?']],
    ['Vad gör varje rad: frågar, ber om något, svarar eller tackar?','Läs varje rad ihop med raden före. Vilken rad svarar inte på det som just sades?'],
    'På rad 3 ber Omar om något. Då svarar man ”Of course” eller ”Sure”. ”You’re welcome” säger man när någon har tackat.',
    { ...EN, figure:TEXT('A phone call', ['1. Hello, this is Omar. Is Maja there?','2. Sorry, she’s out. Can I take a message?','3. Yes, please. Could you ask her to call me?','4. You’re welcome. Does she have your number?','5. Yes, she does. Thanks for your help!']) }),
  T('Skriv det lilla ord som saknas.', '“I made you some soup because you were ill.” “Thank you! That’s very kind ___ you.”', 'of', [],
    [[['from','av'],'Så tänker man ofta på svenska. Vilket ord med två bokstäver används på engelska?'],[['to'],'”Kind to you” betyder snäll mot dig. Vem är det som är snäll här?'],[['by'],'Det ordet passar inte ihop med ”kind”. Vilket annat ord kan betyda ”av”?'],[['off'],'Du är nära! Hur många ”f” har ordet?']],
    ['Vad säger man på svenska: ”Vad snällt … dig”?','Samma ord finns i ”a cup … tea”.'],
    '”That’s very kind of you” betyder ”Vad snällt av dig”. ”Kind to” betyder snäll mot någon.'),
  V('Välj det som passar i samtalet.', '“Oh no, I forgot to bring your book!” “___ I don’t need it this week.”', 'Never mind.',
    [['Not at all.','Det passar som svar på ett tack eller på ”Would you mind …?”. Vad säger man om någon har glömt något?'],['My pleasure.','Det svarar man när någon tackar. Tackar personen här?']],
    ['Är den andra arg över boken?','Titta på nästa mening. Vad betyder den för hur viktigt det är?'],
    '”Never mind” betyder ”Det gör inget”. ”My pleasure” är ett artigt svar på ett tack.', EN),
  V('Lyssna och tolka svaret.', 'You have invited a friend to a party on Saturday. What is the answer?', 'a friendly no',
    [['a happy yes','Början låter glad. Men vad händer efter ”The thing is”?'],['a clear maybe','”Maybe” hörs i slutet. Gäller det lördagen eller ett annat tillfälle?']],
    ['Kan personen komma på lördag?','Ordet ”no” sägs aldrig. Lyssna efter skälet och efter vad som gäller ”another time”.'],
    'Personen tackar, ger ett skäl och föreslår ett annat tillfälle. Så säger många nej på engelska utan att använda ordet ”no”.',
    { ...EN, audio:'Thanks so much for asking me! It sounds like great fun. The thing is, my cousins are visiting us all weekend. Maybe another time?' }),
  V('Välj rätt tolkning.', 'There is a plate of sandwiches on the table. Your friend’s dad says: “Help yourself!” What does he mean?', 'You can take one.',
    [['You should make your own.','Finns det redan smörgåsar? Vad får du göra med dem?'],['You must help him.','Vem ska få hjälp enligt orden: han eller du?']],
    ['Låter det som ett erbjudande eller en uppgift?','Översätter man ord för ord blir det konstigt. Vad säger man på svenska när man bjuder på något?'],
    '”Help yourself!” betyder ”Ta för dig!” eller ”Varsågod och ta!”. Många fraser måste man lära sig som en helhet.', EN)
];

/* ---------- Del 2: English expressions ---------- */
const X1 = [
  V('Välj det som uttrycket betyder.', '“The quiz was a piece of cake! I knew all the answers.” What was the quiz like?', 'It was very simple.',
    [['It was about food.','Så blir det om man översätter ord för ord. Hur gick det på provet?'],['It was very boring.','Klagar personen, eller låter personen nöjd?']],
    ['Hur gick det för personen?','Personen kunde alla svar. Vad säger det om frågorna?'],
    '”A piece of cake” betyder att något är mycket enkelt. På svenska kan man säga ”en barnlek”.', EN),
  V('Välj det som uttrycket betyder.', '“My sister has her driving test at ten. Fingers crossed!” What does the speaker hope?', 'That the test goes well.',
    [['That the test will be moved.','Säger personen något om en annan tid? Vad vill man för sin syster?'],['That she drives very slowly.','Vad är viktigast för den som ska köra upp?']],
    ['Vad önskar man någon som ska göra ett prov?','På svenska håller man tummarna. På engelska gör man något annat med fingrarna.'],
    '”Fingers crossed!” betyder ”Håll tummarna!”.', EN),
  V('Välj det som personen ska göra.', '“Don’t give up! You’re nearly at the top of the hill!” What should the person do?', 'Keep climbing.',
    [['Turn back now.','”Don’t” betyder ”gör inte”. Vill den andra att personen vänder?'],['Wait for help.','Hur långt är det kvar? Vad vill den andra att personen gör?']],
    ['Är personen långt från toppen eller nära?','”Give up” betyder ge upp. Vad händer med betydelsen när ”don’t” står före?'],
    '”Don’t give up!” betyder ”Ge inte upp!”. Personen ska alltså fortsätta.', EN),
  V('Välj rätt betydelse.', 'Hur är det med personen?', 'Personen känner sig lite sjuk.',
    [['Personen är trött på regnet.','”Weather” betyder väder. Men varför stannar personen i sängen?'],['Personen har blivit blöt ute.','Har personen varit ute i dag?']],
    ['Varför stannar man i sängen en hel dag?','Uttrycket har inget med vädret att göra. Det beskriver hur man mår.'],
    '”Under the weather” betyder att man känner sig lite sjuk eller hängig.', { figure:TEXT(null, ['I’m feeling a bit under the weather, so I’m staying in bed today.']) }),
  T('Skriv ordet som saknas i uttrycket.', '“Sorry, here is your birthday card. It’s a week late!” “Thanks! Better late than ___!”', 'never', [],
    [[['ever'],'Du är nära! Det betyder någonsin. Vilken bokstav gör ordet till sin motsats?'],[['aldrig'],'Det är det svenska ordet. Vad heter det på engelska?'],[['early'],'Det är motsatsen till ”late”. Men vad säger man på svenska: ”Bättre sent än …”?'],[['nothing'],'Du tänker åt rätt håll. Vad säger man på svenska: ”Bättre sent än …”?']],
    ['Finns samma uttryck på svenska?','”Better late than …” betyder ”Bättre sent än …”. Vilket tidsord kommer sist?'],
    '”Better late than never!” är samma uttryck som ”Bättre sent än aldrig!”.'),
  V('Lyssna och svara på frågan.', 'What does the speaker want you to do?', 'watch the bag',
    [['carry the bag','Ska du följa med eller stanna kvar?'],['open the bag','”Eye” betyder öga. Ska du titta i väskan eller på den?']],
    ['Vart ska personen gå, och vad lämnas kvar?','”Keep an eye on” handlar om att titta. Varför behövs det när personen är borta?'],
    '”Keep an eye on something” betyder hålla ett öga på något, alltså passa det.',
    { ...EN, audio:'Excuse me, I need to buy a ticket over there. Could you keep an eye on my bag? I’ll be back in two minutes.' }),
  V('Välj rätt betydelse.', 'Hur kan Noah dikten?', 'utantill',
    [['med känsla','”Heart” betyder hjärta. Men varför behövs inte boken?'],['bara lite grann','Hur mycket av dikten kan Noah? Titta på ”the whole poem”.']],
    ['Varför behöver Noah inte boken?','Uttrycket handlar om minnet, inte om känslor.'],
    '”Know something by heart” betyder kunna något utantill.', { figure:TEXT(null, ['Noah knows the whole poem by heart, so he doesn’t need the book.']) }),
  V('Välj det som uttrycket betyder.', '“Let’s find out when the museum opens.” What are they going to do?', 'Check the opening time.',
    [['Go outside and wait.','”Out” betyder ut, men inte här. Vad är det de vill veta?'],['Look for the museum.','”Find” betyder hitta. Men gäller det platsen eller en tid?']],
    ['Vad vet de inte än?','”Find out” hör ihop som ett uttryck. Vilket ord i meningen visar att det gäller en tid?'],
    '”Find out” betyder ta reda på. De ska ta reda på när museet öppnar.', EN),
  V('Välj det som uttrycket betyder.', '“I left my gym clothes at home.” “Me too! We’re in the same boat.” What does the second person mean?', 'We have the same problem.',
    [['We can share my clothes.','Har den andra några kläder med sig?'],['We came here together.','Handlar svaret om resan eller om kläderna?']],
    ['Vad har båda glömt?','Det finns ingen båt på riktigt. Tänk på två personer som sitter i samma båt: vad delar de?'],
    '”In the same boat” betyder att man är i samma situation. På svenska säger vi också ”sitta i samma båt”.', EN)
];

const X2 = [
  V('Välj uttrycket som passar i luckan.', '“The red one or the blue one? I’ve been standing here for ten minutes, and I still can’t ___!”', 'make up my mind',
    [['change my mind','Det betyder ändra sig. Har personen redan valt?'],['read your mind','Det betyder läsa dina tankar. Vems beslut är det?']],
    ['Vad är problemet efter tio minuter?','Alla uttrycken har ordet ”mind”. Vilket verb behövs när man ska bestämma sig?'],
    '”Make up your mind” betyder bestämma sig. ”Change your mind” betyder ändra sig.', EN),
  V('Välj uttrycket som passar i luckan.', '“Do you want to join our band?” “It’s a big decision. Let me ___, and I’ll tell you tomorrow.”', 'sleep on it',
    [['sleep over','Det betyder sova över hos någon. Handlar svaret om var personen ska sova?'],['sleep in','Det betyder sova länge på morgonen. Vad behöver personen tid till?']],
    ['Varför kommer svaret först i morgon?','På svenska säger man ”sova på saken”. Vilket uttryck har samma lilla ord?'],
    '”Sleep on it” betyder sova på saken, alltså vänta till nästa dag med att bestämma sig.', EN),
  V('Välj uttrycket som passar i luckan.', 'We’ve painted for six hours, and everyone is tired. Let’s ___ and go home.', 'call it a day',
    [['save the day','Det betyder rädda situationen. Är det något som måste räddas?'],['start the day','Har gruppen just börjat, eller har de hållit på länge?']],
    ['Vad vill gruppen göra efter sex timmar?','Uttrycket säger att det man har gjort räcker för i dag.'],
    '”Call it a day” betyder sluta för dagen.', EN),
  T('Skriv ordet som saknas. Det betyder ”tjänst”.', '“Could you do me a ___? I need someone to feed my cat this weekend.” “Sure!”', 'favour', ['favor','a favour','a favor','big favour','big favor'],
    [[['service'],'Så blir det om man översätter rakt av. Vilket annat ord hör ihop med ”do me a”?'],[['favourite','favorite'],'Du är nära! Det betyder favorit. Vilken del av ordet behövs här?'],[['fever'],'Det betyder feber. Vilket liknande ord betyder tjänst?'],[['favur','faver','favuor','favoure'],'Rätt ord! Titta på stavningen. Det slutar på samma sätt som ”colour”.']],
    ['Vad ber personen om?','Ordet finns inuti ”favourite”.'],
    '”Do someone a favour” betyder göra någon en tjänst. På amerikansk engelska stavas det ”favor”.'),
  V('Välj det som uttrycket betyder.', '“We hadn’t heard from Alex for five years. Then, out of the blue, we got a postcard.” When did the postcard come?', 'when they didn’t expect it',
    [['when they needed it most','Står det att de behövde hjälp? Vad visar ”for five years”?'],['when they had written first','Hade de haft kontakt med Alex nyligen?']],
    ['Trodde familjen att Alex skulle höra av sig?','Tänk på blixten från en klarblå himmel. Vet man att den kommer?'],
    '”Out of the blue” betyder helt oväntat, som en blixt från klar himmel.', EN),
  V('Lyssna och svara på frågan.', 'How did the speaker feel?', 'extremely happy',
    [['rather disappointed','Hur gick det i tävlingen? Skulle man bli besviken då?'],['a little lonely','Månen är långt borta. Men var personen ensam på riktigt?']],
    ['Vad hände i tävlingen?','”Over the moon” hörs sist. Passar en stark eller en svag känsla efter en sådan nyhet?'],
    '”Over the moon” betyder överlycklig. Personen hade vunnit första pris.',
    { ...EN, audio:'I sent in one photo, just for fun. Last Friday they called and said that I’d won first prize! My picture will be on a poster. I was over the moon.' }),
  V('Välj det som uttrycket betyder.', 'Ella is standing behind the stage. The show starts in two minutes. “Break a leg!” says her friend. What does the friend mean?', 'Good luck!',
    [['Be careful!','Uttrycket nämner ett ben. Men är det en varning?'],['Hurry up!','Är Ella sen? Var står Ella redan?']],
    ['Vad säger man till någon som snart ska upp på scenen?','Uttrycket används just före ett uppträdande. Översätt det inte ord för ord.'],
    '”Break a leg!” betyder ”Lycka till!” och sägs till den som ska uppträda.', EN),
  V('Välj det som uttrycket betyder.', '“What’s the name of that actor? Wait … it’s on the tip of my tongue!” What does the speaker mean?', 'I almost remember it.',
    [['I have never heard it.','Varför säger personen ”Wait”, om namnet är helt okänt?'],['I can’t pronounce it.','”Tongue” betyder tunga. Men är problemet ljudet eller minnet?']],
    ['Vet personen namnet eller inte?','På svenska säger man att man har något ”på tungan”. När gör man det?'],
    '”On the tip of my tongue” betyder ”på tungan”: man vet det men kommer inte på det just nu.', EN),
  V('Hitta meningen där uttrycket används fel.', 'In which sentence is the expression used in the wrong way?', 'The test was a piece of cake, so nobody passed it.',
    [['I was under the weather, so I missed the football match.','”Under the weather” betyder lite sjuk. Passar det med att missa en match?'],['The guitar costs an arm and a leg, so I’m still saving up for it.','Uttrycket betyder ”väldigt dyr”. Passar det med att spara länge?']],
    ['Kontrollera varje ”so”. Är följden rimlig?','Byt ut uttrycket mot dess betydelse i varje mening. Vilken mening säger emot sig själv?'],
    'Om provet var ”a piece of cake” var det enkelt, och då borde många ha klarat det.', EN)
];

const X3 = [
  V('Jämför meningarna. I vilken är orden ett uttryck?', 'In which sentence does “cold feet” not mean that someone’s feet are cold?', 'He got cold feet and cancelled his speech.',
    [['She got cold feet when we walked in the snow.','Vad är det som gör fötterna kalla här?'],['I always get cold feet in these thin socks.','Vad har strumporna med fötterna att göra?']],
    ['I vilken mening finns det inget som kan göra fötterna kalla?','Ett uttryck betyder något annat än orden var för sig. Vad händer med talet?'],
    '”Get cold feet” betyder bli nervös och ångra sig. I de andra meningarna är fötterna kalla på riktigt.', EN),
  V('Dra en slutsats av uttrycket.', '“We’ve painted two of the four walls. So far, so good!” What do we know?', 'It is going well, but they aren’t finished.',
    [['They have finished, and it looks really good.','Hur många väggar är kvar?'],['It started well, but now there is a problem.','Nämns något problem? Vad säger ”good” om läget nu?']],
    ['Hur många väggar är klara?','”So far” betyder ”hittills”. Vad säger det om resten?'],
    '”So far, so good” betyder ”Hittills går det bra”. Arbetet pågår fortfarande.', EN),
  V('Välj det som eleven borde skriva.', 'En svensk elev vill säga ”Det är ingen ko på isen” och skriver ”There is no cow on the ice”. Den engelska kompisen förstår inte. Vad säger man i stället?', 'There’s no need to worry.',
    [['There’s nobody at the lake.','Handlar det svenska uttrycket om en riktig is?'],['There’s no time to lose.','Betyder det svenska uttrycket att det är bråttom eller tvärtom?']],
    ['Vad menar man på svenska när man säger så?','Kon och isen finns bara på svenska. Leta efter betydelsen, inte orden.'],
    '”Det är ingen ko på isen” betyder att det inte är någon fara. Uttryck går sällan att översätta ord för ord. Säg vad du menar i stället.', SVEN),
  V('Välj den situation där uttrycket passar sämst.', 'Where would “It was a piece of cake!” sound wrong?', 'in a formal report',
    [['in a chat with a friend','Är tonen vardaglig eller formell i en chatt?'],['at lunch with classmates','Hur pratar man med varandra på lunchen?']],
    ['Låter uttrycket vardagligt eller formellt?','Jämför med ”The task was not difficult”. Var passar den bättre?'],
    'Uttrycket är vardagligt och passar när man pratar eller chattar. I en formell text skriver man vad man menar rakt ut.', EN),
  V('Lyssna och dra en slutsats.', 'Why didn’t the speaker buy the jacket?', 'It was too expensive.',
    [['It was the wrong size.','Hur satt jackan enligt rösten?'],['It wasn’t nice enough.','Vad tyckte rösten om jackan?']],
    ['Vad var bra med jackan, och vad var problemet?','Uttrycket med ”an arm and a leg” säger vad jackan skulle kosta. Vill man betala så mycket?'],
    '”Cost an arm and a leg” betyder vara väldigt dyrt. Jackan var fin och satt bra, men den kostade för mycket.',
    { ...EN, audio:'I found the perfect jacket yesterday. It was dark green, and it fitted me really well. Then I looked at the label. It cost an arm and a leg! So I put it back and went home in my old one.' }),
  T('Skriv verbet i dåtid. Uttrycket betyder avslöja en hemlighet.', 'It isn’t a surprise party any more, because Leo ___ (spill) the beans yesterday.', 'spilled', ['spilt','spilled the beans','spilt the beans'],
    [[['spill','spills'],'Vad säger ”yesterday” om tiden? Vilken form behövs då?'],[['spillt','spilld','spiled'],'Du är nära! Skriv hela ordet ”spill” och lägg till ändelsen för dåtid. Vilken är det?'],[['has spilled','has spilt'],'Med en bestämd tid, ”yesterday”, behövs inte ”has”. Hur blir det då?'],[['told'],'Betydelsen är rätt. Men vilket verb står i parentesen?']],
    ['När hände det?','”Spill” är regelbundet. Vilken ändelse får det i dåtid?'],
    '”Spill the beans” betyder avslöja en hemlighet. I dåtid heter det ”spilled”, och på brittisk engelska också ”spilt”.'),
  V('Välj uttrycket som passar i båda meningarna.', '“___! I’m nearly ready.” – “___ tight, the bus is turning!”', 'Hold on',
    [['Hurry up','Det passar när någon är sen. Men vem väntar på vem i den första meningen?'],['Give up','Det betyder ge upp. Vad ska man göra när bussen svänger?']],
    ['Vad ska man göra när bussen svänger?','Samma uttryck kan betyda två saker: något man gör med handen och något man säger när någon ska vänta.'],
    '”Hold on” kan betyda både ”vänta lite” och ”håll i dig”. Sammanhanget visar vilket.', EN),
  V('Läs samtalet och förklara missförståndet.', 'What has Ali not understood?', 'Zoe is wishing him luck.',
    [['Zoe is worried about his leg.','Har Ali ont i benet? Vad ska Ali snart göra?'],['Zoe wants to play the piano too.','Säger Zoe något om att spela själv? Vad reagerar Ali på?']],
    ['Vad betyder orden var för sig, och vad menar Zoe?','Titta på vad Zoe säger alldeles före uttrycket. Låter det vänligt eller ovänligt?'],
    'Ali översätter ”break a leg” ord för ord. Zoe menar ”Lycka till!”. Om ett uttryck låter konstigt kan du fråga ”What do you mean?”',
    { ...EN, figure:TEXT('Before the concert', ['Ali: I’m so nervous. I’m going to play the piano in front of the whole school.','Zoe: You’ll be great. Break a leg!','Ali: What? Why would you want me to get hurt?']) }),
  V('Dra en slutsats av uttrycket.', '“All my friends love that series. I’ve watched three episodes, but it’s not my cup of tea.” What do we know about the speaker?', 'The series isn’t to their taste.',
    [['They haven’t had time to see it.','Hur många avsnitt har personen sett?'],['They think their friends are wrong.','Säger personen att serien är dålig, eller bara att den inte passar?']],
    ['Vad har personen gjort, och vad visar ordet ”but”?','Uttrycket handlar om vad man själv gillar, inte om vad som är rätt eller fel.'],
    '”Not my cup of tea” betyder ”inte min grej”. Det är ett vänligt sätt att säga att man inte gillar något.', EN)
];

omrade({
  arskurs:'8', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak8-everyday-phrases', spar:1, uppgift:P1[6] },
    { del:'engelska-ak8-expressions', spar:1, uppgift:X1[1] },
    { del:'engelska-ak8-everyday-phrases', spar:2, uppgift:P2[0] },
    { del:'engelska-ak8-expressions', spar:2, uppgift:X2[0] },
    { del:'engelska-ak8-expressions', spar:2, uppgift:X2[7] },
    { del:'engelska-ak8-everyday-phrases', spar:3, uppgift:P3[6] },
    { del:'engelska-ak8-expressions', spar:3, uppgift:X3[1] }
  ],
  delar:{
    'engelska-ak8-everyday-phrases':{
      titel:'Everyday phrases',
      forklaring:[
        'I vanliga situationer använder man ofta färdiga fraser: på kaféet, i affären, i telefonen och när man tackar eller gratulerar. Lär dig dem som en helhet, för ord för ord blir det ofta fel.',
        'På engelska är små artiga ord viktiga. Säg [[please]] när du ber om något och ”thank you” när du får det. [[Excuse me]] säger du innan du frågar en främling, och ”sorry” när du ber om förlåtelse.',
        'Svenskans ”varsågod” har två översättningar: [[here you are]] när du ger något och [[you’re welcome]] när någon har tackat dig.',
        'Ett vänligt nej har ofta ett skäl: ”I’d love to, but …” Och en fråga kan vara en vänlig uppmaning: ”Can you pass the salt?”'
      ],
      exempel:{ titel:'Exempel: Handla i en affär', steg:[
        'Expediten: ”Can I help you?”',
        'Du vill ha hjälp: ”Yes, please. I’m looking for a cap.”',
        'Expediten räcker dig en: ”Here you are.”',
        'Du provar den: ”It’s a bit small. Do you have a larger size?”',
        'Du tackar: ”Thank you!” Expediten svarar: ”You’re welcome.”'] },
      ord:{
        'please':'Ordet som gör en fråga eller en beställning artig.',
        'excuse me':'Ursäkta. Man säger det för att få någons uppmärksamhet.',
        'here you are':'Varsågod, när du räcker någon något.',
        'you’re welcome':'Varsågod eller ingen orsak, när någon har tackat dig.'
      },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 }
    },
    'engelska-ak8-expressions':{
      titel:'English expressions',
      forklaring:[
        'Ett [[uttryck]] är några ord som tillsammans betyder något annat än orden var för sig. ”It was a piece of cake” handlar inte om tårta. Det betyder att något var mycket enkelt.',
        'Titta på [[sammanhanget|sammanhang]] för att förstå. Vad händer före och efter? Är personen glad, sjuk eller nervös?',
        'En del uttryck finns på båda språken: ”in the same boat” är ”i samma båt”. Andra har en annan bild: på svenska håller vi tummarna, på engelska säger man ”[[fingers crossed]]”.',
        'De flesta uttryck är vardagliga. Använd dem när du pratar eller chattar, men inte i en formell text.'
      ],
      exempel:{ titel:'Exempel: Vad betyder ”I’m all ears”?', steg:[
        'Samtalet: ”Do you want to hear my idea?” ”Yes, I’m all ears!”',
        'Ord för ord: Jag är bara öron. Det kan inte stämma.',
        'Sammanhanget: Någon vill berätta något, och svaret är ja.',
        'Vad gör man med öronen? Man lyssnar.',
        '”I’m all ears” betyder att man lyssnar noga. På svenska säger vi ”Jag är idel öra”.'] },
      ord:{
        'uttryck':'Några ord som hör ihop och har en egen betydelse. På engelska: expression eller idiom.',
        'sammanhang':'Det som händer och sägs runt omkring orden och hjälper dig att förstå dem.',
        'fingers crossed':'Håll tummarna, alltså hoppas att det går bra.'
      },
      antal:8,
      spar:{ 1:X1, 2:X2, 3:X3 }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
