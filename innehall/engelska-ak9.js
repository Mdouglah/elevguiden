/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 9) === */
/* Alla lästexter och hörtexter är egna. Personerna och fallen finns inte på riktigt.
   Barnkonventionens artiklar är skrivna med egna ord. */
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
const FALL = { instr:'Läs fallet och rättigheterna. Välj den artikel som passar bäst.' };

/* ---------- Del 1: Rights and fairness ---------- */
const ART = nr => FIG.lastext('Children’s rights (in short)', nr.map(n => ({
  12:'Article 12: Children can say what they think when adults decide things that affect them.',
  13:'Article 13: Children can share information and ideas.',
  16:'Article 16: Children have the right to privacy.',
  28:'Article 28: Children have the right to education.',
  31:'Article 31: Children have the right to rest, play and free time.' })[n]), 'en');
const FILM = FIG.lastext('Film day', [
  'On the last day of term, Year 9 watched a film in the school hall. Ines doesn’t hear very well, and the film had no subtitles. She sat with her friends, but she didn’t understand what happened.',
  '“Next time, the subtitles will be on,” says Ines. “It takes one minute to fix, and several others have said that they want them too.”'], 'en');
const MUSIK = FIG.lastext('The music room', [
  'The music room at Lakeside School used to be open at lunchtime. Then some instruments were left on the floor, and the school closed the room.',
  '“Two people forgot to tidy up, and now forty of us have nowhere to play,” says Omar.',
  'The pupil council had an idea: two pupils check the room together every day. The head teacher has agreed to try it for a month.'], 'en');
const HALL = FIG.lastext('Who gets the sports hall?', [
  'The sports hall is free on Tuesday and Thursday evenings. The basketball team has 24 members and wants both evenings. The dance group has nine members and wants one.',
  'Sam, basketball: “There are more of us, so we should get more time.”',
  'Noor, dance: “We need a flat floor and music, so we can’t practise outdoors. The team has a court outside too.”'], 'en');

const R1 = [
  V('What is a “right”?', 'Something that every person should have',
    [['Something you get when you have been good','Det är en belöning. Kan man förlora en rättighet för att man har gjort något dumt?'],['Something you must do, like homework','Det är en skyldighet. Handlar en ”right” om vad man måste göra eller om vad man ska få?']],
    ['Tänk på ”children’s rights”. Vem gäller de för?','Skolgång, lek och privatliv är tre exempel. Måste man förtjäna dem?'],
    '”A right” betyder en rättighet. Rättigheter gäller alla, och man behöver inte förtjäna dem.'),
  V('A teacher finds Omar’s diary and reads it out to the class without asking him. Which article is this about?', 'Article 16',
    [['Article 28','Den artikeln handlar om att få gå i skolan. Hindras Omar från att lära sig?'],['Article 31','Den artikeln handlar om vila och fritid. Vad är det läraren tar ifrån Omar här?']],
    ['Vad brukar man skriva i en ”diary”, och vem är den till för?','”Diary” betyder dagbok. Vilken artikel handlar om sådant som andra inte får sprida utan lov?'],
    'En dagbok är privat. Artikel 16 handlar om rätten till privatliv (”privacy”).', { ...FALL, figure:ART([16, 28, 31]) }),
  V('Why was the film day unfair to Ines?', 'She couldn’t follow the story.',
    [['She wasn’t allowed to come.','Var satt Ines under filmen? Läs början av texten.'],['She didn’t like the film.','Säger Ines vad hon tycker om filmen? Vad var det som saknades?']],
    ['Vad hade behövts för att Ines skulle ha samma chans som de andra?','”Subtitles” betyder undertexter. Vad händer om man hör dåligt och de saknas?'],
    'Ines hör dåligt, och filmen hade inga undertexter. Därför kunde Ines inte förstå vad som hände. Alla fick samma film, men inte samma chans.', { ...LAS, figure:FILM }),
  V('What did the head teacher do?', 'She asked the pupils for their ideas.',
    [['She gave the pupils a longer break.','Vad säger Hiba att klassen inte fick?'],['She made the decision without telling anyone.','Vad hände innan beslutet, och vad fick klassen veta efteråt?']],
    ['Vad hände före beslutet, och vad hände efter?','Lyssna efter vad rektorn gjorde i klasserna förra veckan. Vad fick eleverna göra då?'],
    'Rektorn frågade alla klasser innan hon bestämde. Klassen fick ingen längre rast, men rektorn förklarade varför.',
    { ...LYSSNA, audio:'Hi, it’s Hiba. Our school is going to change the lunch times. Last week the head teacher visited every class and asked us what we thought. I said that I wanted a longer break. We didn’t get that, but she explained why. I think that was fair.' }),
  V('Only the boys’ team gets new shirts. The girls’ team has to use the old ones. That is ___!', 'unfair',
    [['equal','”Equal” betyder lika. Får lagen samma sak?'],['fair','”Fair” betyder rättvist. Finns det något bra skäl till att bara det ena laget får nya tröjor?']],
    ['Behandlas de två lagen likadant?','”Un-” i början av ett ord betyder ”inte”. Behövs det här?'],
    'Lagen behandlas olika utan något bra skäl. Det är orättvist: ”unfair”.', LUCKA),
  V('I think this rule is unfair ___ the younger pupils never get a turn.', 'because',
    [['but','”But” visar en motsats. Vad gör den andra delen av meningen: säger emot eller förklarar?'],['or','”Or” betyder eller. Finns det två saker att välja mellan?']],
    ['Hur hänger de två delarna av meningen ihop?','Den andra delen berättar varför. Vilket ord inleder ett skäl?'],
    '”Because” betyder eftersom och inleder ett skäl. En åsikt blir starkare när man säger varför.', LUCKA),
  V('Children ___ by the Convention on the Rights of the Child.', 'are protected',
    [['protect','Då är det barnen som skyddar någon. Vem är det som får skydd här?'],['are protecting','Då är det barnen som skyddar någon just nu. Vem är det som får skydd här?']],
    ['Vad visar ordet ”by”: vem som gör något eller vem det görs mot?','Barnen gör inget själva här. Då används passiv form: en form av be och verbets tredje form.'],
    'Det är konventionen som skyddar barnen. Då blir det passiv form: ”are protected”, alltså skyddas.', VERB),
  V('One word is wrong: “Phones is not allowed in this classroom.” Which word?', 'is',
    [['not','”Not” står på rätt plats. Vilket ord ska passa ihop med ”phones”?'],['allowed','”Allowed” är rätt i passiv form. Vilket ord före det ska passa ihop med ”phones”?']],
    ['Är ”phones” en eller flera?','I passiv form ändras be efter den det handlar om: ”a phone …”, men hur blir det med flera?'],
    '”Phones” är plural, så det ska vara ”are”: ”Phones are not allowed in this classroom.”', { instr:'Hitta felet.' }),
  S('Children have the right to be heard. When you say what you think about something, you give your ___.', 'opinion', ['opinions','view','views','own opinion'],
    [['oppinion','Du är nära! En bokstav är dubbel som inte ska vara det. Vilken?'],['opinon','Du är nära! Det fattas en vokal mot slutet. Vilken?'],['meaning','Det betyder ”betydelse”. Vilket engelskt ord betyder åsikt?'],['answer','Det betyder ”svar”. Vad heter det man tycker om något?'],['idea','En idé är ett förslag. Vad heter det man tycker om något?']],
    ['Vad heter ”åsikt” på engelska?','Ordet börjar på ”o” och finns i frasen ”In my …”.'],
    '”Opinion” betyder åsikt. ”Give your opinion” betyder att säga vad man tycker.')
];

const R2 = [
  V('Noah has moved to a new town. The nearest school says that he can’t start until next term, four months from now. Which article is this mostly about?', 'Article 28',
    [['Article 31','Noah får gott om ledig tid. Men vad är det Noah går miste om?'],['Article 13','Den artikeln handlar om att sprida information och idéer. Är det problemet här?']],
    ['Vad går Noah miste om i fyra månader?','Jämför med artiklarna. Vilken av dem handlar om det man gör i skolan?'],
    'Noah får ingen undervisning på fyra månader. Det gäller rätten till utbildning, artikel 28.', { ...FALL, figure:ART([13, 28, 31]) }),
  V('Kim has poor eyesight and gets the test in large print. The others get the usual paper. Is that fair?', 'Yes, because Kim gets the same chance to read it.',
    [['No, because everybody must get exactly the same paper.','Vad händer om Kim får det vanliga provet? Får alla samma chans då?'],['Yes, because the test is less important for Kim.','Står det något om hur viktigt provet är? Vad är det som är annorlunda med Kims papper?']],
    ['Är frågorna olika, eller är det bara storleken på texten?','”Equal” betyder att alla får samma sak. Vad betyder ”fair”?'],
    'Frågorna är desamma, men Kim behöver större text för att kunna läsa dem. Rättvist betyder ofta samma chans, inte alltid samma sak.'),
  V('Why does Omar think that the decision was unfair?', 'Many pupils had to pay for a mistake by a few.',
    [['The pupil council didn’t want the room to be open.','Vad föreslog elevrådet? Läs det sista stycket.'],['His instruments were left on the floor by other pupils.','Står det vems instrumenten var? Vilka två tal jämför Omar?']],
    ['Hur många glömde att städa, och hur många drabbades?','Uttrycket ”pay for a mistake” handlar inte om pengar, utan om att drabbas av ett misstag.'],
    'Två elever glömde att städa, men fyrtio elever fick ingenstans att spela. Omar tycker att det var orättvist mot de andra.', { ...LAS, figure:MUSIK }),
  V('Amira doesn’t agree with her classmates. What is probably her reason?', 'The teacher did listen to the class.',
    [['The science centre was her own idea.','Säger Amira vem som föreslog det? Vad gjorde läraren innan beslutet?'],['The class was too late with its ideas.','Säger Amira något om att idéerna kom för sent? Vad gjorde läraren med dem?']],
    ['Vad gjorde läraren innan det bestämdes vart klassen skulle åka?','Är rätten att bli hörd samma sak som att alltid få som man vill?'],
    'Läraren lyssnade och skrev ner alla idéer. Rätten att bli hörd betyder att vuxna ska lyssna, inte att man alltid får som man vill.',
    { ...LYSSNA, audio:'Hello, it’s Amira. My class wanted to go to an amusement park on our school trip. Our teacher wrote down all our ideas and called the park, but it was closed that week. So we went to a science centre instead. Some of my classmates say that nobody respected our right to be heard. I don’t agree with them.' }),
  V('The Convention on the Rights of the Child ___ by the United Nations in 1989.', 'was adopted',
    [['adopted','Då är det konventionen som gör något. Vem var det som antog den?'],['is adopted','Det är passiv form. Men vilken tid visar ”in 1989”?']],
    ['Vem gjorde något, och när hände det?','”Adopt” betyder här att anta. Passiv form i dåtid byggs med was eller were och verbets tredje form.'],
    'Det var FN som antog konventionen, och det hände 1989. Då blir det passiv form i dåtid: ”was adopted”.', VERB),
  V('The new timetable leaves no time for breaks. It goes ___ our right to rest.', 'against',
    [['from','”Go from” handlar om var man börjar en resa. Vilket ord betyder ”emot”?'],['over','På svenska säger man ”bryter mot”. Vilket engelskt ord betyder ”mot”?']],
    ['Hur säger man ”strider mot” på engelska?','Ordet används också i sport: ”We are playing ___ another school.”'],
    '”Go against” betyder att strida mot: ”It goes against our right to rest.” Motsatsen är till exempel ”It respects our right to rest.”', LUCKA),
  V('Which answer has both a reason and a suggestion?', 'It’s unfair because we weren’t asked. The club should hold a vote.',
    [['It’s unfair because we weren’t asked. I was really surprised by it.','Här finns ett skäl. Men får man veta vad klubben kan göra i stället?'],['I think it’s unfair. The club should change the rule as soon as possible.','Här finns ett förslag. Men får man veta varför regeln är orättvis?']],
    ['Vilket ord brukar visa ett skäl, och vilket brukar visa ett förslag?','Leta efter både because och should.'],
    '”Because we weren’t asked” är skälet, och ”The club should hold a vote” är förslaget. Med båda delarna blir svaret tydligt.', { instr:'Jämför svaren.' }),
  V('Which sentence has a mistake?', 'Everyone should allowed to join the team.',
    [['Nobody should be treated unfairly.','Efter ”should” behövs ett ord före den tredje formen. Finns det med här?'],['The rule should be changed soon.','Efter ”should” behövs ett ord före den tredje formen. Finns det med här?']],
    ['Vad står direkt efter ”should” i varje mening?','I passiv form behövs alltid en form av be, även efter should.'],
    'Det saknas ett ”be”: ”Everyone should be allowed to join the team.”', { instr:'Hitta meningen med ett fel.' }),
  S('At our school, all new rules ___ (discuss) by the pupil council before they start.', 'are discussed', [],
    [['is discussed','Passiv form är rätt. Men är ”rules” en eller flera?'],['discussed','Verbets tredje form är rätt. Vilket ord saknas före den?'],['discuss','Då är det reglerna som diskuterar. Vem gör det egentligen?'],['are discussing','Då är det reglerna som diskuterar. Vilken form av verbet behövs i passiv form?'],['are discuss','Du är nära! Vilken ändelse får verbet i den tredje formen?'],['were discussed','Så skriver man om något som är över. Vilken tid visar ”before they start”?']],
    ['Diskuterar reglerna något själva, eller är det någon annan som gör det?','Passiv form i present simple byggs med am, is eller are och verbets tredje form.'],
    'Det är elevrådet som diskuterar reglerna. ”Rules” är plural, så det blir ”are discussed”.', { instr:'Skriv verbet i passiv form, present simple. Det behövs två ord.' })
];

const R3 = [
  V('Maja is writing for the school paper. She wants to print a message that Ali sent to her, but Ali says no. Which two rights collide?', 'Articles 13 and 16',
    [['Articles 12 and 28','Handlar fallet om ett beslut av vuxna eller om undervisning? Vad vill Maja göra, och vad vill Ali skydda?'],['Articles 13 and 31','En av artiklarna passar på det Maja vill göra. Men handlar Alis nej om vila och fritid?']],
    ['Vad vill Maja göra, och varför kan Ali säga nej?','Hitta först en artikel för Maja och sedan en för Ali.'],
    'Maja vill sprida information (artikel 13), men meddelandet är privat (artikel 16). En lösning kan vara att Maja skriver om ämnet utan att använda Alis meddelande.', { instr:'Läs fallet och rättigheterna. Välj det svar som passar bäst.', figure:ART([12, 13, 16, 28, 31]) }),
  V('Fair doesn’t always mean the same for everyone. But when is it fair that everyone gets exactly the same?', 'When a class votes: one vote each',
    [['When pupils get help: ten minutes each','Behöver alla lika mycket hjälp? Vad händer med den som behöver mer?'],['When a team gets boots: size 39 for all','Har alla lika stora fötter? Vad händer med den som har en annan storlek?']],
    ['I vilken situation har människor olika behov, och i vilken har de inte det?','Pröva varje svar: får någon en sämre chans när alla får samma sak?'],
    'När man röstar är alla lika viktiga, så en röst var är rättvist. När det gäller hjälp eller skor har människor olika behov, och då kan samma sak till alla bli orättvist.'),
  V('Which solution takes both arguments seriously?', 'One evening each, and the team also uses the court.',
    [['Both evenings for the team, because it has more members.','Vilket av argumenten tar den lösningen hänsyn till? Vad händer med dansgruppen?'],['Two evenings for the dance group, because it needs music.','Vad händer med laget då? Bad dansgruppen om två kvällar?']],
    ['Vad är Sams argument, och vad är Noors?','Laget är större och vill ha mer tid. Dansgruppen behöver golvet. Vilken lösning ger båda något?'],
    'Dansgruppen får den kväll den behöver inomhus, och laget får mer tid genom att också använda planen utomhus. Lösningen svarar på båda argumenten.', { ...LAS, figure:HALL }),
  V('What does Liam think about the cameras?', 'He sees the problem but wants another solution.',
    [['He thinks they are fine if you have nothing to hide.','Är det Liams egen åsikt, eller vad andra säger?'],['He doesn’t believe that anything has disappeared.','Vad säger Liam om jackorna? Tror Liam att det har hänt?']],
    ['Vad säger andra, och vad säger Liam själv?','Lyssna efter vad som kommer efter ”But” och efter ”Maybe”.'],
    'Liam förstår att folk vill känna sig trygga, men vill inte bli filmad hela dagen. Därför föreslår Liam skåp med bättre lås.',
    { ...LYSSNA, audio:'Hi, it’s Liam. Several jackets have disappeared at our school, so there is a plan to put cameras in the corridors. Some people say that cameras are fine if you have nothing to hide. I understand that everyone wants to feel safe. But I don’t want to be filmed all day. Maybe lockers with better locks would be enough.' }),
  V('You want to focus on what happened to the pupils and not say who did it. Which sentence is best?', 'The pupils were not asked.',
    [['The head teacher didn’t ask them.','Vem står först i meningen? Vem hamnar i centrum då?'],['The school forgot to ask the pupils.','Får man veta vem som gjorde det? Vem står först i meningen?']],
    ['Vem eller vad kommer först i varje mening?','I passiv form kan man utelämna den som gör något. Vilken mening har passiv form?'],
    '”The pupils were not asked” är passiv form. Eleverna står i centrum, och det sägs inte vem som lät bli att fråga.', { instr:'Jämför meningarna.' }),
  V('“The rule was made by the school, but the pupils was not asked. They should be heard.” Which change makes the text correct?', 'pupils was → pupils were',
    [['was made → made','Gjorde regeln något själv? Vem var det som gjorde den?'],['should be heard → should hear','Vem ska lyssna på vem? Vad skulle meningen betyda utan ”be”?']],
    ['Det finns tre passiva former i texten. Stämmer be med den det handlar om i alla tre?','”The rule” är en sak. Hur är det med ”the pupils”?'],
    '”Pupils” är plural, så det ska vara ”were”: ”the pupils were not asked”.', { instr:'Hitta felet och välj rättningen.' }),
  V('At a youth club, children under 10 go home at seven, but older ones can stay until nine. Someone says that this is unfair. Which answer is the best argument for the rule?', 'Younger children usually need to go to bed earlier.',
    [['A rule is a rule, so there is no reason to talk about it.','Får personen veta varför regeln finns?'],['The older ones have been members for a longer time.','Handlar regeln om hur länge man har varit medlem eller om något annat?']],
    ['Vad är det som skiljer grupperna åt i regeln?','Ett bra argument visar att skillnaden har ett skäl som hör ihop med åldern.'],
    'Regeln skiljer på ålder, och yngre barn behöver oftast lägga sig tidigare. Då finns det ett skäl till skillnaden. Olika regler för olika åldrar behöver inte vara orättvisa, om det finns ett bra skäl.', { instr:'Välj det bästa argumentet.' }),
  V('“Article 31 gives me the right to rest, so I never have to do any homework.” What is wrong with this reasoning?', 'A right to rest doesn’t mean a life without work.',
    [['Article 31 is only for children under the age of ten.','Barnkonventionen gäller alla under 18. Gäller artikel 31 bara några av dem?'],['Article 31 is about privacy, not about rest.','Vilken artikel handlar om privatliv? Är det nummer 31?']],
    ['Vad säger artikeln, och vad lägger personen till?','Titta på ordet ”never”. Säger artikeln så mycket?'],
    'Artikel 31 handlar om vila, lek och fritid. Den säger att barn ska ha tid för det, inte att de slipper allt skolarbete. ”Never” är ett för stort steg.', { instr:'Hitta felet i resonemanget.' }),
  S('Both sides should ___ (give) time to explain what they think.', 'be given', [],
    [['give','Då är det båda sidorna som ger någon tid. Vem är det som ska få den?'],['given','Verbets tredje form är rätt. Vilket litet ord behövs efter ”should”?'],['be give','Du är nära! Vilken är den tredje formen av ”give”?'],['be gave','Du är nära! ”Gave” är den andra formen. Vilken är den tredje?'],['get','Det betyder ”få”, och du har förstått meningen. Men hur blir det med verbet i parentesen?'],['are given','Passiv form är rätt. Men vilken form av be kommer efter ”should”?'],['been given','Du är nära! Vilken form av be kommer direkt efter ”should”?']],
    ['Ska de två sidorna ge något eller få något?','Efter should kommer be i grundform och sedan verbets tredje form.'],
    'De ska få tid, så det blir passiv form: ”should be given”. Give, gave, given.', { instr:'Skriv verbet i passiv form. Det behövs två ord.' })
];

/* ---------- Del 2: Cultures and traditions ---------- */
const SKOLAR = FIG.lastext('Two school years', [
  'Isla lives in Edinburgh, in Scotland. Her school year begins in the middle of August and ends around the end of June. She wears a dark jumper and a tie at school.',
  'Jack lives in Sydney, in Australia. His school year begins around the start of February and ends in December, so Christmas comes in the summer holiday. He wears a green shirt at school, and so do all his classmates.'], 'en');
const MATARIKI = FIG.lastext('Matariki', [
  'Matariki is the Māori New Year. The Māori are the first people of New Zealand. Matariki is also the Māori name of a group of stars that comes back to the morning sky in the middle of winter, in June or July.',
  'The date follows the moon and the stars, so it changes from year to year. Matariki has been a public holiday in New Zealand since 2022.',
  'People celebrate in different ways. Some get up early to look at the stars, and others share a meal or go to a concert.'], 'en');
const FOLK = FIG.lastext('NAIDOC Week', [
  'Australia’s first peoples are Aboriginal and Torres Strait Islander peoples. We say “peoples”, not “people”, because there are many groups with their own languages and traditions.',
  'Every July, during NAIDOC Week, their cultures and history are celebrated all over the country. Some schools invite local elders to tell stories, and others have music or art. Everybody is welcome to join in.'], 'en');
const TACK = FIG.lastext('Two Thanksgivings', [
  'Both Canada and the USA have a holiday called Thanksgiving. In Canada it is on the second Monday in October, while in the USA it is on the fourth Thursday in November.',
  'Many families in both countries share a big meal. But not everyone celebrates. For some Native Americans, the day in November is a time to remember how their land was taken.'], 'en');

const C1 = [
  V('Two traditions are “similar”. What does that mean?', 'They are almost the same.',
    [['They are exactly the same.','Då säger man ”identical”. Kan det finnas små skillnader när något är ”similar”?'],['They are completely different.','Det är motsatsen. Vilket svenskt ord betyder ”similar”?']],
    ['Om två tröjor är ”similar”, kan man då blanda ihop dem?','”Similar” betyder liknande. Finns det någon liten skillnad kvar då?'],
    '”Similar” betyder liknande: nästan lika, men inte exakt lika.'),
  V('___ Scotland and Ireland have uniforms in most schools.', 'Both',
    [['Unlike','”Unlike” visar en skillnad. Är länderna lika eller olika här?'],['While','”While” sätter ihop två hela satser. Finns det två satser här?']],
    ['Är det här en likhet eller en skillnad?','Titta på ordet ”and” mellan länderna. Vilket ord hör ihop med ”… and …”?'],
    '”Both … and …” betyder både … och … och visar en likhet.', LUCKA),
  V('In Sweden, the summer holiday is much ___ than the autumn break.', 'longer',
    [['more long','”More” används med långa adjektiv. Är ”long” ett kort eller ett långt ord?'],['longest','Den formen används när man jämför alla. Hur många lov jämförs här?']],
    ['Hur många saker jämförs, och vilket ord visar det?','Med ”than” jämför man två saker. Korta adjektiv får då -er.'],
    'Två lov jämförs med ”than”, och ”long” är ett kort adjektiv. Då blir det ”longer”.', { instr:'Välj rätt form av adjektivet.' }),
  V('What is the same for Isla and Jack?', 'They wear a uniform.',
    [['They start school in August.','När börjar skolåret för Jack?'],['They have summer at Christmas.','I vilken del av världen bor Isla? Vilken årstid är det där i december?']],
    ['Jämför samma sak i båda styckena: start, slut och kläder. Vad är lika?','Ordet ”uniform” står inte i texten. Vad har de på sig i skolan?'],
    'Isla har mörk tröja och slips, och Jack har grön tröja som alla i klassen. Båda har alltså skoluniform. Skolåret börjar vid olika tider.', { ...LAS, figure:SKOLAR }),
  V('What does Callum’s class always do?', 'They learn a poem by Robert Burns.',
    [['They write their own poems.','Vem har skrivit dikterna? Vad gör klassen med dem?'],['They cook a special meal.','Vilka är det som äter en särskild maträtt? Säger Callum att klassen lagar den?']],
    ['Callum berättar om flera saker. Vilken av dem gör klassen?','Lyssna efter ”In my class”. Vad kommer sedan?'],
    'Callums klass lär sig en dikt av Robert Burns utantill. Maträtten haggis äter en del av dem som firar.',
    { ...LYSSNA, audio:'Hello, I’m Callum from Scotland. On the twenty-fifth of January, many people here celebrate Burns Night. Robert Burns was a famous Scottish poet. Some people have a meal with haggis, and somebody reads his poems. In my class, we always learn one of them by heart.' }),
  V('In 2017–18, about one in five public schools in the USA had a uniform. Which sentence is true about that school year?', 'Some public schools had a uniform.',
    [['Most public schools had a uniform.','”Most” betyder de flesta. Är en av fem mer än hälften?'],['All public schools had a uniform.','”All” betyder alla. Hur många av fem skolor var det?']],
    ['Hur många av fem skolor hade uniform?','Jämför all, most och some. Vilket ord passar för en ganska liten del?'],
    'En av fem är en ganska liten del. Då passar ”some”. ”Most” betyder fler än hälften.', { instr:'Välj meningen som stämmer.' }),
  V('You are at a café in London. Your American friend wants “fries”. What is the usual British word?', 'chips',
    [['crisps','Det är tunna och kalla och ligger i en påse. Vad kallas de varma potatisbitarna?'],['biscuits','Det är kakor. Vad kallas de varma potatisbitarna?']],
    ['Vad äter många till friterad fisk i Storbritannien?','Se upp: det svenska ordet för tunna potatisskivor i påse liknar det brittiska ordet för något annat.'],
    'Det som heter ”fries” i USA heter oftast ”chips” i Storbritannien. Det som heter ”chips” på svenska heter ”crisps” där.', { instr:'Välj det brittiska ordet.' }),
  V('One word must go: “The parade this year was more bigger than last year.” Which word?', 'more',
    [['bigger','”Bigger” är rätt form av ”big”. Vilket ord säger samma sak en gång till?'],['than','”Than” behövs när man jämför två saker. Vilket ord säger något två gånger?']],
    ['Hur visar man att något är större: med ett ord före, med en ändelse eller med båda?','Korta adjektiv får -er. Behövs det något mer då?'],
    '”Bigger” betyder redan större. Ordet ”more” hör ihop med långa adjektiv, till exempel ”more interesting”.', { instr:'Hitta ordet som ska bort.' }),
  S('Americans write “color”. The British spelling is “___”.', 'colour', [],
    [['color','Det är den amerikanska stavningen. Vilken bokstav finns med i den brittiska?'],['coulor','Du är nära! Bokstäverna är rätt, men två har bytt plats. Var ska ”u” stå?'],['colur','Du är nära! Slutet har två vokaler. Vilka?'],['coulour','Du är nära! Det är ett ”u” för mycket. Vilket?']],
    ['Brittisk engelska har ofta en bokstav mer i slutet av sådana här ord. Vilken?','Jämför med den brittiska stavningen av ”favorite”: ”favourite”.'],
    'Brittisk engelska har ofta -our där amerikansk engelska har -or: colour och color, favourite och favorite.', { instr:'Skriv ordet med brittisk stavning.' })
];

const C2 = [
  V('___ Sweden, Australia has its summer in December, January and February.', 'Unlike',
    [['Whereas','”Whereas” inleder en hel sats med ett verb. Finns det något verb mellan luckan och kommatecknet?'],['Both','”Both” visar en likhet. Har länderna sommar samtidigt?']],
    ['Är det en likhet eller en skillnad?','Efter luckan kommer bara ett land och ett kommatecken. Vilket ord kan stå direkt före ett substantiv?'],
    '”Unlike” betyder till skillnad från och följs av ett substantiv: ”Unlike Sweden, …”. Efter ”whereas” kommer en hel sats.', LUCKA),
  V('In Scotland, school starts in August, ___ most schools in England start in September.', 'whereas',
    [['unlike','”Unlike” följs av bara ett substantiv. Vad kommer efter luckan här?'],['both','”Both” visar en likhet. Börjar skolorna vid samma tid?']],
    ['Vad kommer efter luckan: bara ett land eller en hel sats med ett verb?','Ordet ska betyda ”medan” och sätta ihop två satser som visar en skillnad.'],
    '”Whereas” betyder medan och binder ihop två satser som visar en skillnad. ”While” kan användas på samma sätt.', LUCKA),
  V('In Sweden, the new year begins on 1 January. How is Matariki different?', 'It doesn’t have a fixed date.',
    [['It comes in the summer.','Vilken årstid är det i Nya Zeeland i juni och juli? Läs det första stycket.'],['It lasts a whole month.','Står det hur länge högtiden varar? Vad står det om datumet?']],
    ['Vad står det om när Matariki infaller?','Jämför ”on 1 January” med det andra stycket. Vad är det som styr tiden?'],
    'Datumet för Matariki följer månen och stjärnorna, så det skiftar från år till år. ”A fixed date” betyder ett fast datum.', { ...LAS, figure:MATARIKI }),
  V('How is Nora’s school different from most other schools in Ireland?', 'Subjects like maths are taught in Irish.',
    [['The pupils study two languages.','Vad säger Nora om andra skolor? Lär man sig bara ett språk där?'],['The pupils don’t learn English.','Säger Nora att eleverna inte lär sig engelska? Vad är det som är annorlunda med lektionerna?']],
    ['Vad är lika och vad är olika när Nora jämför skolorna?','Lyssna efter vad som är vanligt i de flesta skolor och vad som gäller ”at my school”.'],
    'I de flesta skolor på Irland är undervisningen på engelska och iriska ett ämne. På Noras skola är lektionerna i matte, historia och NO på iriska.',
    { ...LYSSNA, audio:'Hi, I’m Nora, and I live in Galway, in the west of Ireland. In most Irish schools, the lessons are in English, and Irish is one of the subjects. At my school, we have maths, history and science in Irish too. With my friends I use both languages. We often mix them in the same sentence!' }),
  V('I think the history of the festival is ___ than the food.', 'more interesting',
    [['interestinger','Ändelsen -er används med korta adjektiv. Är ”interesting” kort eller långt?'],['most interesting','Den formen används när man jämför alla. Vad visar ”than”?']],
    ['Jämförs två saker eller alla?','Långa adjektiv får ingen ändelse. Vilket ord sätter man före när man jämför två saker?'],
    '”Interesting” är ett långt adjektiv, och ”than” visar att två saker jämförs. Då blir det ”more interesting”.', { instr:'Välj rätt form av adjektivet.' }),
  V('An American pupil says: “I live in an apartment, and I take out the trash.” How would a British pupil probably say it?', 'I live in a flat, and I take out the rubbish.',
    [['I live in a house, and I take out the rubbish.','Ordet för sopor är brittiskt. Men betyder ”apartment” hus?'],['I live in a flat, and I take out the biscuits.','Ordet för lägenhet är brittiskt. Men vad är ”biscuits”?']],
    ['Vilka två ord i meningen är typiskt amerikanska?','”Apartment” betyder lägenhet och ”trash” betyder sopor. Vad heter de på brittisk engelska?'],
    'Lägenhet heter oftast ”flat” på brittisk engelska och ”apartment” på amerikansk. Sopor heter ”rubbish” och ”trash”.', { instr:'Välj meningen på brittisk engelska.' }),
  V('Which sentence has a mistake?', 'Both Sweden and Scotland starts school in August.',
    [['Unlike Sweden, Ireland has uniforms in most schools.','”Unlike” följs av ett substantiv. Gör det det här?'],['Most Irish schools have uniforms, while most Swedish schools don’t.','”While” ska binda ihop två satser. Gör det det här?']],
    ['Hur många länder handlar verbet om i varje mening?','Med ”both … and …” är det två. Ska verbet ha -s då?'],
    '”Both Sweden and Scotland” är två länder, alltså plural. Då får verbet inget -s: ”start”.', { instr:'Hitta meningen med ett fel.' }),
  V('“All Australians spend Christmas on the beach.” How can you make this sentence true?', 'Some Australians go to the beach at Christmas.',
    [['Australians always go to the beach at Christmas.','Vad betyder ”always”? Stämmer det för alla?'],['Every Australian likes the beach at Christmas.','Vad betyder ”every”? Är det skillnad mot ”all”?']],
    ['Varför stämmer inte meningen? Gör alla i ett land likadant?','Leta efter ett ord som visar att det gäller en del av människorna.'],
    'Människor i ett land firar på olika sätt, och en del firar inte alls. ”Some” gör meningen sann. ”Every” och ”always” påstår för mycket.', { instr:'Välj den bästa versionen.' }),
  S('That was the ___ (good) festival I have ever been to!', 'best', [],
    [['goodest','”Good” är oregelbundet och får ingen vanlig ändelse. Vilka är de tre formerna?'],['better','Den formen används när man jämför två saker. Vad visar ”the” och ”ever”?'],['most good','”Good” är oregelbundet och böjs inte med ”most”. Vilka är de tre formerna?'],['the best','Formen är rätt. Men titta före luckan: vilket ord finns redan där?'],['good','Det är grundformen. Vad visar ”the” och ”ever”?']],
    ['Jämförs två festivaler eller alla?','”Good” är oregelbundet: good, better … Vilken är den tredje formen?'],
    '”The … I have ever been to” visar att man jämför alla. ”Good” är oregelbundet: good, better, best.', { instr:'Skriv adjektivet i rätt form.' })
];

const C3 = [
  V('Why does the writer use the word “peoples”?', 'To show that there are many different groups',
    [['To show that Australia has a large population','Handlar texten om hur många som bor i landet? Vad står det efter ”because”?'],['To show that they all share one culture','Vad står det om språk och traditioner?']],
    ['”People” betyder människor. Vad betyder ”a people”, i ental?','”A people” betyder ett folk. Vad säger då pluralformen?'],
    '”A people” är ett folk, och ”peoples” är flera folk. Ordet visar att det finns många grupper med egna språk och traditioner.', { ...LAS, figure:FOLK }),
  V('Which sentence is a stereotype?', 'British people drink tea with everything.',
    [['Tea is a common drink in Britain.','Säger meningen något om alla människor, eller om hur vanlig en dryck är?'],['Many cafés in Britain sell tea.','Vad gör ordet ”many” med meningen?']],
    ['Vad är en stereotyp? Tänk på vad som händer när alla i en grupp blir likadana.','Pröva meningarna: vilken går inte att säga om en enskild person utan att fråga först?'],
    'Meningen låter som om alla i landet är likadana. Många dricker te, men inte alla. Det är det som gör den till en stereotyp.', { instr:'Jämför meningarna.' }),
  V('What did Grace learn during her visit?', 'First names can be polite too.',
    [['Swedish pupils listen less than British pupils.','Vad märkte Grace när läraren pratade?'],['Her own school should change its rules.','Säger Grace att något ska ändras hemma? Vad säger Grace i slutet?']],
    ['Vad tänkte Grace först, och vad tänker Grace nu?','Lyssna efter ”But then I noticed”. Vad ändrade bilden?'],
    'Först tyckte Grace att det lät ohövligt att använda förnamn. Sedan märkte Grace att eleverna visade respekt ändå, bara på ett annat sätt.',
    { ...LYSSNA, audio:'Hi, I’m Grace from Leeds, in England. In May I spent a week at a Swedish school. The pupils there called the teachers by their first names! At my school we say Miss or Sir, so at first it sounded rude to me. But then I noticed that everyone listened when the teacher spoke, just like at home. It isn’t better or worse. It’s just another way to show respect.' }),
  V('Which text really compares the two countries?', 'School starts in August in Scotland, whereas it starts around February in Australia.',
    [['School starts in August in Scotland. In Australia, there are many beautiful beaches by the sea.','Handlar meningarna om samma sak i båda länderna?'],['Scotland and Australia are two interesting countries that I would like to visit one day.','Får man veta något som är lika eller olika i länderna?']],
    ['Vad måste man veta om båda länderna för att kunna jämföra?','En jämförelse tar upp samma ämne för båda, till exempel mat, språk eller skolår.'],
    'En jämförelse tar upp samma sak i båda länderna. Här är det när skolåret börjar, och ”whereas” visar skillnaden.', { instr:'Jämför texterna.' }),
  V('What does the last part of the text show?', 'One day can mean different things to different people.',
    [['Most families in the USA have stopped celebrating Thanksgiving.','Vad gör många familjer enligt texten? Är ”not everyone” samma sak som ”few”?'],['Native Americans celebrate Thanksgiving in October instead.','Vilket land firar i oktober? Vad står det om dagen i november?']],
    ['Vad gör många familjer på dagen, och vad tänker en del andra på?','Leta efter ”many”, ”not everyone” och ”some”. Hur många sätt att se på dagen beskrivs?'],
    'Många äter en stor måltid tillsammans. För en del av USA:s urfolk är dagen i stället en stund för att minnas att deras land togs ifrån dem. Samma dag kan alltså betyda olika saker.', { ...LAS, figure:TACK }),
  V('Zoe from Chicago: “I love football! They throw the ball so far.”\nBen from Leeds: “Throw it? They kick it!”\nWhy don’t they understand each other?', 'The word means different sports to them.',
    [['Zoe has never seen a football match.','Zoe beskriver något som hon har sett. Vilken sport kan det vara i USA?'],['Ben doesn’t know the rules of football.','Ben beskriver något som stämmer i Storbritannien. Vilken sport tänker Ben på?']],
    ['Var kommer de två ifrån, och vad gör man med bollen i deras beskrivningar?','I USA säger man ”soccer” om en av sporterna. Vad kallar man då den andra?'],
    'I USA betyder ”football” amerikansk fotboll. Det som heter ”football” i Storbritannien heter ”soccer” i USA. Samma ord kan betyda olika saker i olika länder.', { instr:'Läs samtalet och svara på frågan.' }),
  V('“While most schools in Ireland have a uniform, but most Swedish schools don’t.” Which change makes the sentence correct?', 'take away “but”',
    [['“have” → “has”','Är ”most schools” en eller flera? Passar ”have” då?'],['“don’t” → “doesn’t”','Är ”most Swedish schools” en eller flera? Passar ”don’t” då?']],
    ['Hur många ord i meningen visar en motsats?','Med ”while” i början är skillnaden redan markerad. Behövs det ett sådant ord till?'],
    '”While” visar redan skillnaden mellan de två satserna. Man använder antingen ”while” eller ”but”, inte båda.', { instr:'Hitta felet och välj rättningen.' }),
  V('Someone says: “Only people in London speak correct English.” Which is the best reply?', 'English has many accents, and none of them is wrong.',
    [['That’s not true, because Americans speak the best English.','Vad händer med problemet om man byter ut en plats mot en annan?'],['That’s true, because the language comes from England.','Måste ett språk talas på ett enda sätt för att det började på en viss plats?']],
    ['Vad är det personen påstår om alla som inte bor i London?','Ett bra svar ersätter inte ett ”bäst” med ett annat ”bäst”. Hur är det med svenska dialekter?'],
    'Engelska talas på många sätt i världen och också inom Storbritannien. Ingen accent är mer rätt än en annan, precis som med svenska dialekter.', { instr:'Välj svaret som bemöter påståendet.' }),
  S('The weather was bad on the first day of the festival and even ___ (bad) on the second day.', 'worse', [],
    [['badder','”Bad” är oregelbundet och får ingen vanlig ändelse. Vilka är de tre formerna?'],['worst','Den formen används när man jämför alla. Hur många dagar jämförs här?'],['more bad','”Bad” är oregelbundet och böjs inte med ”more”. Vilka är de tre formerna?'],['worser','Du är nära! Ordet är redan jämfört och behöver ingen ändelse. Hur ser det ut då?'],['wors','Du är nära! En bokstav saknas i slutet. Vilken?']],
    ['Hur många dagar jämförs?','”Even” betyder här ”ännu”. ”Bad” är oregelbundet, precis som ”good”.'],
    'Två dagar jämförs. ”Bad” är oregelbundet: bad, worse, worst. ”Even worse” betyder ännu sämre.', { instr:'Skriv adjektivet i rätt form.' })
];

omrade({ arskurs:'9', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak9-rights-and-fairness', spar:1, uppgift:R1[1] },
    { del:'engelska-ak9-cultures-compared', spar:1, uppgift:C1[1] },
    { del:'engelska-ak9-rights-and-fairness', spar:1, uppgift:R1[6] },
    { del:'engelska-ak9-cultures-compared', spar:2, uppgift:C2[2] },
    { del:'engelska-ak9-rights-and-fairness', spar:2, uppgift:R2[1] },
    { del:'engelska-ak9-cultures-compared', spar:2, uppgift:C2[1] },
    { del:'engelska-ak9-rights-and-fairness', spar:3, uppgift:R3[2] },
    { del:'engelska-ak9-cultures-compared', spar:3, uppgift:C3[6] }
  ],
  delar:{
'engelska-ak9-rights-and-fairness': {
  titel:'Rights and fairness',
  forklaring:[
    'FN:s barnkonvention ([[UNCRC|uncrc]]) beskriver vilka [[rättigheter|right]] alla under 18 har. Den är uppdelad i artiklar. Artikel 2 säger till exempel att inget barn får behandlas orättvist för den det är.',
    '[[Equal]] betyder att alla får samma sak. [[Fair]] betyder att alla får samma chans. Ibland behöver någon något annat för att få samma chans.',
    'När du diskuterar ett fall kan du ta tre steg: säg vad du tycker, ge ett skäl och föreslå en ändring. ”I think this is unfair because … It goes against Article … The school should …”',
    'Med [[passiv form]] visar du vad som händer med någon: en form av be och verbets tredje form. ”The rule is changed every year.” ”We were invited.” Efter should blir det be: ”The rule should be explained.”'
  ],
  exempel:{ titel:'Exempel: Vem får spela på rasten?', steg:[
    'Fallet: Fotbollsplanen på en skola får bara användas av årskurs 9.',
    'Åsikt: ”I think this is unfair.”',
    'Skäl: ”The younger pupils need to play and move too. It goes against Article 31, the right to rest and play.”',
    'Förslag: ”The school should make a timetable, so that each year gets its own days.”',
    'Kontroll: Får alla samma chans nu? Ja, alla årskurser får använda planen.'] },
  ord:{
    'uncrc':'United Nations Convention on the Rights of the Child, alltså FN:s barnkonvention. Den är svensk lag sedan 2020.',
    'right':'Rättighet, alltså något som alla ska ha eller få göra.',
    'equal':'Lika, alltså samma sak till alla.',
    'fair':'Rättvis. Motsatsen är ”unfair”.',
    'passiv form':'En form av be och verbets tredje form: is made, were asked, should be changed.',
    'article':'Artikel, alltså en numrerad del av barnkonventionen.',
    'privacy':'Privatliv, alltså det andra inte får se eller sprida utan lov.',
    'affect':'Påverka.',
    'adopt':'Anta, alltså bestämma att något ska gälla. Ordet kan också betyda adoptera.',
    'subtitles':'Undertexter till en film.',
    'pupil council':'Elevråd.',
    'head teacher':'Rektor.',
    'collide':'Krocka.'
  },
  antal:8,
  spar:{ 1:R1, 2:R2, 3:R3 },
  skriv:{ lang:'en',
    uppgift:'Välj ett av fallen och skriv 5–8 meningar på engelska. Är det rättvist? Förklara varför, koppla fallet till en rättighet och föreslå en ändring. Fallen är inte verkliga.\n\nFall 1: En skola planerar ett nytt kafé. Ingen har frågat eleverna vad de vill ha.\nFall 2: En skola har en klätterkurs på eftermiddagarna. Bara killar får vara med.\n\nArtikel 2: Inget barn får behandlas orättvist för den det är.\nArtikel 12: Barn får säga vad de tycker när vuxna bestämmer saker som påverkar dem.',
    checklista:['Har du skrivit 5–8 meningar?','Säger du om fallet är rättvist eller orättvist (fair eller unfair)?','Ger du ett skäl med because?','Kopplar du fallet till en artikel?','Har du minst ett förslag med should?'],
    exempel:'A school is planning a new café. I think …',
    modell:{
      1:'A school is planning a new café. Nobody has asked the pupils about it. I think this is unfair because the pupils are going to use the café every day. It goes against Article 12, the right to be heard. The school should ask every class for ideas.',
      2:'At this school, the climbing course is only for boys. I think this is unfair because girls can enjoy climbing just as much. It goes against Article 2, which says that no child should be treated unfairly because of who they are. The course should be open to everyone who wants to learn. Maybe there are too many names on the list. Then the school should start a second group.',
      3:'A school is planning a new café, but the pupils were never asked about it. In my opinion, this is unfair because the decision affects them every day. According to Article 12, children should be heard when adults decide things that affect them. Some people might say that adults know more about costs and building rules. That is true, and the right to be heard doesn’t mean that pupils always get what they want. However, the pupils know best when they are hungry and where they like to sit. The school should send out a short survey and then explain its decision. That would be fair, even if some ideas are turned down.'
    }
  }
},
'engelska-ak9-cultures-compared': {
  titel:'Cultures and traditions',
  forklaring:[
    'När du [[jämför|compare]] två länder tar du upp samma sak i båda, till exempel skolåret eller en högtid. Likheter visar du med both: ”Both Wales and Ireland have old Celtic languages.”',
    'Skillnader visar du med while, [[whereas]] eller [[unlike]]. Efter while och whereas kommer en hel sats: ”Wales has a dragon on its flag, while Canada has a leaf.” Efter unlike kommer bara ett substantiv: ”Unlike Canada, Wales has a dragon on its flag.”',
    'Människor i ett land är olika. Skriv därför most, many eller some i stället för all och everyone. Då undviker du [[stereotyper|stereotype]].',
    'Du kan också jämföra med adjektiv. Korta adjektiv får -er och -est: small, smaller, smallest. Långa får more och most: famous, more famous, most famous. Några är oregelbundna, till exempel good och bad.'
  ],
  exempel:{ titel:'Exempel: Jämför två högtider', steg:[
    'Ämnet: St David’s Day i Wales (1 mars) och St Patrick’s Day på Irland (17 mars).',
    'Likhet: ”Both St David’s Day and St Patrick’s Day are in March.”',
    'Skillnad: ”Many people in Wales wear a daffodil, whereas many people in Ireland wear a shamrock.”',
    'Kontroll: Gör alla så? Nej, därför står det ”many people”.'] },
  ord:{
    'compare':'Jämföra, alltså visa vad som är lika och olika.',
    'whereas':'Medan. Visar en skillnad mellan två satser, på samma sätt som while.',
    'unlike':'Till skillnad från.',
    'stereotype':'Stereotyp, alltså en förenklad bild där alla i en grupp ses som likadana.',
    'public holiday':'Helgdag, alltså en dag då de flesta är lediga.',
    'public school':'I USA: en kommunal skola som är öppen för alla. I England betyder ordet en viss sorts privatskola.',
    'by heart':'Utantill.',
    'haggis':'En skotsk maträtt, oftast av får, havre och kryddor.',
    'elder':'En äldre person som har en viktig roll i sin grupp.',
    'native americans':'Folk som levde i det som i dag är USA långt innan européerna kom, och som lever där i dag.',
    'daffodil':'Påsklilja.',
    'shamrock':'Treklöver, alltså en liten växt med tre blad.',
    'accent':'Uttal som visar till exempel var någon kommer ifrån.'
  },
  antal:8,
  spar:{ 1:C1, 2:C2, 3:C3 },
  skriv:{ lang:'en',
    uppgift:'Vilket engelsktalande land skulle du vilja besöka, och varför? Skriv 6–8 meningar på engelska. Berätta något du vet om landet och jämför det med Sverige. Skriv om länderna, du behöver inte berätta om din familj.',
    checklista:['Har du skrivit 6–8 meningar?','Säger du vilket land du väljer och varför, med because?','Har du med minst en likhet med both?','Har du med minst en skillnad med while, whereas eller unlike?','Skriver du most, many eller some när det inte gäller alla?'],
    exempel:'I would like to visit Wales because …',
    modell:{
      1:'I would like to visit Scotland because I like old castles. Both Sweden and Scotland start the school year in August. Most schools in Scotland have a uniform, while most Swedish schools don’t. In January, many people in Scotland celebrate Burns Night. They read poems by Robert Burns. One day, I would like to hear the poems there.',
      2:'I would like to visit New Zealand because I am interested in nature and stars. Both Sweden and New Zealand have high mountains and a long coast. Unlike Sweden, New Zealand has its winter in June, July and August. At that time of year, many people there celebrate Matariki, the Māori New Year. Some of them get up before sunrise to look at the stars. Most secondary schools have a uniform, but the rules are not the same everywhere. I would like to visit a school and ask the pupils what they think about it.',
      3:'I would like to visit Ireland because I am curious about how two languages can live side by side. Irish and English are both official languages, but most people use English more often. That reminds me of the Sami languages in Sweden, which are spoken by fewer people than Swedish. Both countries have some schools where pupils can learn in a smaller language. There are differences too. Most Irish schools have a uniform, whereas most Swedish schools let pupils choose their own clothes. You might think that everyone in Ireland goes to a parade on St Patrick’s Day, but some people prefer a quiet day at home. I would like to see a parade, and I would also like to hear Irish in a shop or on a bus.'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception === */
/* Alla berättelser, tal och repliker är egna. Personerna, platserna och siffrorna i dem finns inte på riktigt.
   Berättelsen om Omar och Greta bygger på ”The Letter in the Basket” i den gamla Elevguiden. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Fråga och alternativ är på engelska. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', lang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
const T = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');

/* ---------- Del 1: Reading between the lines (engelska-ak9-between-the-lines) ---------- */
const MJOL = T('Flour on the Floor', [
  '“You’re early!” said Hiba’s little brother, Sami. He stood in front of the kitchen door with his arms out. There was flour on his nose.',
  '“Handball was cancelled,” said Hiba. “Can I get a glass of water?”',
  '“No! I mean … I’ll get it for you. Sit down. Don’t move.”',
  'Behind the door, something fell on the floor. “Everything is fine!” shouted their dad.',
  'Hiba looked at the calendar on the wall. There was a big red circle around tomorrow’s date. She picked up a magazine and held it in front of her face, so that Sami couldn’t see her smile.']);
const HOPP = T('Five Metres', [
  'The pool looked smaller from up here. Elias held the rail with both hands.',
  '“I think the water is too cold today,” he called down.',
  '“You said it was warm ten minutes ago,” said Maja.',
  'A younger girl was waiting behind Elias. “You can go first,” he said kindly. She jumped at once and came up laughing.',
  'Elias looked at the water, and then at his hands. He let go of the rail with one hand, and then with the other.',
  '“Maja?” he said. “Count to three.”']);
const BREV = T('The Letter in the Basket', [
  'Omar bought the bike at a flea market. It was old and heavy, with a basket that rattled. “Did you steal it from a museum?” asked Jonas. Omar just rang the bell and rode on.',
  'One afternoon, he found a yellow envelope under the basket. On the front it said: To the next person who rides this bike.',
  '“Dear stranger,” the letter began. “Start with the hill behind the church, where you can see the whole town at sunset. I am too old to ride now, but I hope the bike takes you to good places too. Greta.”',
  'Omar read the letter three times. The next evening, he and Jonas cycled up the hill. Nobody said anything about museums.']);
const SVAR = T('An Answer for Greta', [
  'The basket on Omar’s old bike rattled, and it drove him mad. Under it, he found a letter from Greta, who had owned the bike before him.',
  'Omar wrote an answer, and the woman at the flea market sent it on. A week later, Greta invited Omar and his mum for coffee at her care home.',
  'When Greta saw her old letter, she put her hand over her mouth. “I never thought anyone would find it,” she whispered.',
  'Omar showed her photos of the sunset from the hill. “The bench is still there,” she said.',
  'At the door, she asked, “And where will the bike take you next?”',
  'The next morning, the basket rattled all the way to school. Omar didn’t stop to fix it.']);
const SCHACK = T('I Don’t Care', [
  'I don’t care about the chess tournament. I want to make that clear.',
  'It’s true that I checked the website six times today, but I was online anyway.',
  '“You came second,” said Ms Quinn. “Out of forty. Congratulations!”',
  '“Oh,” I said. “Was that today?”',
  'I walked slowly round the corner. Then I ran all the way to the bus stop and phoned Grandad, who taught me the game when I was five. He didn’t answer, so I phoned again. And again.',
  '“It’s only chess,” I told him. My voice sounded strange.',
  '“Of course,” said Grandad. “Only chess.” Then he asked me to describe every single move.']);
const LAS = 'Läs texten och välj det svar som passar bäst.', LYSSNA = 'Lyssna och svara på frågan.';
const MJ = { instr:LAS, figure:MJOL }, HO = { instr:LAS, figure:HOPP }, BR = { instr:LAS, figure:BREV }, SR = { instr:LAS, figure:SVAR }, SC = { instr:LAS, figure:SCHACK };
const ELLA = { instr:LYSSNA, audio:'Hi Sam, it’s Ella. I’ve packed my bag, and then I’ve packed it again. My passport is on top, so that I can see it. I know that the train doesn’t leave until noon tomorrow, but I’ve already set three alarms. Dad says I should sit down and have some tea. Sit down? I can’t sit down! Call me back, if you can hear me over all my singing.' };
const KONSERT = { instr:LYSSNA, audio:'Hi, it’s Leo. You asked me about the concert last night. Well, I wouldn’t say that it was bad, exactly. The seats were comfortable, and I liked the lights. But I’ve definitely heard the band play better. Around nine o’clock, I started to read the sign by the fire exit. Twice. Are they coming back next year? Yes, they are. Have I bought a ticket? Let’s say that I’m not in a hurry.' };
const ROSA = { instr:LYSSNA, audio:'My name is Rosa Lane, and I’ve been a nurse for thirty years. People often ask me what has changed. The computers, of course! When I started, we wrote everything by hand. Today, the screen tells me almost everything about my patients. But no screen has ever told me that somebody needs to talk. So I still do what I did on my first day. I pull up a chair, and I sit down.' };
const MIRA = { instr:LYSSNA, audio:'Hi Jonas, it’s Mira. It’s about our history project. You promised to write half of it, and you did write the title. It’s a very nice title. I wrote the other nine pages last night, so you don’t have to worry about them. Oh, and the teacher says that we can choose new partners next time. I’ve already talked to Noah. Sleep well!' };

const B1 = [
  V('Why doesn’t Sami want Hiba to go into the kitchen?', 'Something secret is going on in there.',
    [['He is tired of getting water for her.','Vad erbjuder sig Sami att göra med vattnet?'],['He wants to eat all the food himself.','Finns det något i texten som visar att Sami äter?']],
    ['Vad gör Sami och pappan som verkar lite konstigt?','Lägg ihop flera ledtrådar: hur Sami står, vad han säger och det som hörs bakom dörren.'],
    'Sami spärrar dörren, och pappan ropar att allt är bra när något ramlar. Då förstår vi att de håller på med något som Hiba inte ska se.', MJ),
  V('Which clue shows that somebody has been baking?', 'There was flour on Sami’s nose.',
    [['Hiba asked for a glass of water.','Har vattnet något med bakning att göra, eller är Hiba törstig?'],['Hiba’s handball practice was cancelled.','Förklarar det varför Hiba är hemma, eller vad som händer i köket?']],
    ['Vad använder man när man bakar?','”Baking” betyder att baka. Vad kan fastna på den som bakar?'],
    '”Flour” är mjöl. Texten säger aldrig att någon bakar, men mjölet är en ledtråd.', MJ),
  V('Hiba smiles behind the magazine. What does it show?', 'She has worked out what they are doing.',
    [['She is reading something funny.','Vad tittar Hiba på strax innan hon tar upp tidningen?'],['She is upset because Sami won’t let her have any water.','Vad erbjöd sig Sami att göra? Passar det med hur Hibas ansikte ser ut?']],
    ['Vad vill Hiba dölja för Sami?','Tänk på vad Hiba ser på väggen strax innan. Vad kan det betyda?'],
    'Hiba har sett ringen i kalendern och ler. Hon har räknat ut att de förbereder något till i morgon, men låtsas inte om det för Sami.', MJ),
  V('How does Elias feel at the beginning of the story?', 'Nervous',
    [['Bored','Håller man hårt i ett räcke när man har tråkigt?'],['Angry','Hur pratar Elias med flickan bakom sig?'],['Proud','Har Elias gjort något att vara stolt över ännu?']],
    ['Vad gör Elias med händerna?','Tänk dig att du står på fem meters höjd och håller fast dig hårt. Hur känns det?'],
    'Elias håller i räcket med båda händerna och hittar på skäl att vänta. Det visar att han är nervös, fast ordet inte står där.', HO),
  V('Elias says that the water is too cold. Why does he say this?', 'He is looking for an excuse to wait.',
    [['He has just swum and is freezing.','Vad sa Elias om vattnet tio minuter tidigare?'],['He wants to protect the young girl.','Vad säger Elias till flickan att hon får göra?']],
    ['Stämmer det Elias säger nu med det han sa förut?','”Excuse” betyder ursäkt eller bortförklaring. Jämför med vad Maja svarar.'],
    'Maja påminner om att Elias nyss sa att vattnet var varmt. Kylan är alltså en bortförklaring. Egentligen vågar han inte hoppa än.', HO),
  V('Which sentence is said directly in the text?', 'A girl was waiting behind Elias.',
    [['Elias is afraid of jumping.','Står det i texten, eller räknar du ut det med hjälp av ledtrådar?'],['Maja doesn’t believe Elias.','Står det i texten, eller förstår du det av hennes svar?']],
    ['Vilken mening kan du peka på i texten?','Två av meningarna är slutsatser. De stämmer, men de står inte där.'],
    'Texten säger rakt ut att en yngre flicka väntade bakom Elias. Att Elias är rädd och att Maja inte tror på honom är slutsatser.', { ...HO, instr:'Said or worked out? Välj meningen som står rakt ut i texten.' }),
  V('How does Ella feel about the trip?', 'She is excited.',
    [['She is bored.','Kan Ella sitta still?'],['She is annoyed.','Vad gör Ella som man sällan gör när man är irriterad?'],['She is sad.','Passar det med det sista hon säger att hon gör?']],
    ['Vad har Ella redan gjort, fast resan är i morgon?','Hon kan inte sitta still, och hon sjunger. Vilken känsla passar med båda ledtrådarna?'],
    'Ella har packat två gånger, ställt tre alarm och sjunger. Allt visar att hon längtar, fast hon aldrig säger det.', ELLA),
  V('Which sentence shows that Amir is angry without saying it?', 'Amir shut the door so hard that the cups shook.',
    [['Amir was angry with his brother when he shut the door.','Vilket ord i meningen berättar känslan rakt ut?'],['Amir shut the door quietly and put the cups on the table.','Hur låter det när någon är arg?']],
    ['Vad gör en person som är arg?','Leta efter en mening som beskriver en handling men inte innehåller ordet för känslan.'],
    'När koppar skakar har dörren smällt igen ordentligt. Läsaren förstår ilskan genom det Amir gör.', { instr:'Jämför meningarna och välj den som passar.' }),
  V('Jonas asks if Omar stole the bike from a museum. What does he really mean?', 'The bike looks very old.',
    [['Omar is a thief.','Låter Jonas allvarlig, eller skojar han?'],['The bike is worth a lot.','Vad står det om cykeln strax före Jonas fråga?']],
    ['Vad brukar man hitta på ett museum?','Jonas skämtar. Vad hos cykeln får honom att tänka på ett museum?'],
    'På museer finns gamla saker. Jonas menar att cykeln ser gammal ut. Han tror inte att den är stulen.', BR)
];

const B2 = [
  V('Omar reads the letter three times and then cycles up the hill. What do these actions show?', 'The letter means something to him.',
    [['He finds the handwriting hard to read.','Förklarar det varför Omar också cyklar till kullen?'],['He thinks that the letter is a joke.','Skulle man åka till platsen i brevet om man trodde att det var ett skämt?']],
    ['Varför läser man något flera gånger och gör sedan det som står där?','Svaret måste passa med båda handlingarna, inte bara den ena.'],
    'Omar läser brevet om och om igen och vill se platsen som Greta tyckte om. Brevet har gjort intryck på honom.', BR),
  V('“Nobody said anything about museums.” What can you infer about Jonas?', 'He has stopped making fun of the bike.',
    [['He hasn’t heard about the letter.','Var är Jonas när de är tysta om museer?'],['He is angry and refuses to talk to Omar.','Följer man med någon upp på en kulle om man är arg?']],
    ['När nämndes ett museum tidigare i texten?','Jämför hur Jonas pratar om cykeln i början med vad som händer på kullen.'],
    'I början skämtar Jonas om att cykeln kommer från ett museum. På kullen kommer inget sådant skämt. Då kan vi förstå att han ser på cykeln på ett annat sätt.', BR),
  V('Greta puts her hand over her mouth. What does it show?', 'She is surprised and moved.',
    [['She wants Omar to be quieter.','Vem är det som säger något direkt efteråt, och vad?'],['She is ashamed of the letter.','Vad trodde Greta aldrig skulle hända? Låter det som skam?']],
    ['Vad säger Greta precis efter gesten?','”Moved” betyder rörd. Läs vad Greta viskar. Hade hon räknat med att få se brevet igen?'],
    'Greta trodde aldrig att någon skulle hitta brevet. Gesten och viskningen visar att hon är överraskad och rörd.', SR),
  V('At the door, Greta asks where the bike will take Omar next. What does the question show?', 'She would like to hear from him again.',
    [['She wants to have the bike back.','Skulle hon fråga om Omars nästa tur om hon ville ha cykeln själv?'],['She thinks that he should go home now.','Handlar frågan om vägen hem eller om något längre fram?']],
    ['Varför frågar man någon om vad som ska hända sedan?','”Next” pekar framåt. Hur kan Greta få veta svaret på frågan?'],
    'Greta är nyfiken på Omars nästa tur. Då behöver hon få höra av honom igen. Frågan är en vänlig inbjudan.', SR),
  V('Which clue shows that Greta still remembers the hill well?', '“The bench is still there,” she said.',
    [['“I never thought anyone would find it.”','Vad är ”it” i den meningen: kullen eller något annat?'],['She put her hand over her mouth.','Vad tittar Greta på just då?']],
    ['Vad måste Greta minnas för att kunna säga så?','Den som minns en plats kan jämföra hur den ser ut nu med hur den var förut. Var gör Greta det?'],
    '”Still” betyder fortfarande. Greta känner igen bänken på bilden och vet att den fanns där förut. En sådan detalj visar att hon minns platsen väl.', SR),
  V('What did Leo think of the concert?', 'It was rather disappointing.',
    [['It was one of the best he has heard.','Vad säger Leo om hur bandet har spelat förut?'],['It was good, but the seats were bad.','Vad säger Leo om stolarna?']],
    ['Vad berömmer Leo, och vad berömmer han inte?','Leo är artig, men läser en skylt under konserten. Vad säger det om musiken?'],
    'Leo säger bara snälla saker om stolar och ljus. Den som läser en skylt två gånger under en konsert har tråkigt, och Leo har inte bråttom att köpa en ny biljett. Konserten var alltså en besvikelse.', KONSERT),
  V('What can you infer about Rosa?', 'She thinks that listening is part of her job.',
    [['She would like to write everything by hand again.','Säger Rosa att det var bättre förr, eller bara att det var så?'],['She finds it difficult to use the new computers.','Vad säger Rosa att skärmen hjälper henne med?']],
    ['Vad gör Rosa fortfarande, precis som första dagen?','Hon drar fram en stol och sätter sig. Vad kan hon göra då som en skärm inte kan?'],
    'Rosa sätter sig hos patienterna, eftersom ingen skärm visar när någon behöver prata. Hon säger inte rakt ut att det är viktigt att lyssna, men hon visar det.', ROSA),
  V('Complete the sentence: “The text says that Elias lets go of the rail and asks Maja to count, so I think …”', 'he has decided to jump.',
    [['he is going to climb down.','Behöver man någon som räknar till tre för att klättra ner?'],['he wants to see if Maja can count.','Vad brukar hända när någon har räknat till tre?']],
    ['Varför räknar man till tre?','En bra slutsats passar med båda ledtrådarna: händerna och nedräkningen.'],
    'Elias släpper räcket och vill ha en nedräkning. Texten slutar innan han hoppar, men ledtrådarna visar vad han har bestämt.', { ...HO, instr:'Läs texten och välj den slutsats som passar ledtrådarna.' }),
  V('What can you infer about the invitation?', 'It is important to Tom.',
    [['It came in the post this morning.','Hur blir hörnen på ett papper mjuka: på en gång eller med tiden?'],['Tom has decided to say no.','Hur behandlar Tom kortet?'],['Tom has forgotten about it.','Hur ofta har Tom tittat på det?']],
    ['Hur behandlar man något som man bryr sig om?','Titta på två ledtrådar: hur Tom viker kortet och varför hörnen är mjuka.'],
    'Tom viker kortet försiktigt och har tittat på det många gånger. Man gör så med något som betyder mycket.', { instr:LAS, figure:T(null, ['Tom folded the invitation carefully and put it back in his wallet. He had looked at it so often that the corners were soft.']) })
];

const B3 = [
  V('What is the truth about the narrator?', 'The result matters a lot to the narrator.',
    [['The narrator is disappointed with second place.','Vad gör berättaren när ingen ser på? Låter det som besvikelse?'],['The narrator had forgotten about the tournament.','Hur många gånger besökte berättaren webbplatsen?']],
    ['Stämmer det berättaren säger med det berättaren gör?','”The narrator” är berättaren. Jämför det berättaren säger om schacket med det som händer efter samtalet med Ms Quinn.'],
    'Berättaren säger sig inte bry sig, men kollar resultatet sex gånger, springer och ringer om och om igen. Handlingarna visar mer än orden.', SC),
  V('“Was that today?” Which clue shows that the narrator already knew the answer?', '“I checked the website six times today.”',
    [['“I walked slowly round the corner.”','Säger det något om vad berättaren visste innan?'],['“My voice sounded strange.”','När händer det: före eller efter samtalet med Ms Quinn?']],
    ['Vad måste berättaren ha gjort för att redan veta vilken dag det var?','Leta efter något som hände före samtalet med Ms Quinn.'],
    'Den som har kollat webbplatsen sex gånger samma dag vet att resultatet ska komma. Frågan är ett sätt att låtsas vara ointresserad.', SC),
  V('Why does Grandad say “Only chess” and then ask about every move?', 'He knows how the narrator really feels.',
    [['He thinks that chess is a waste of time.','Vem lärde berättaren att spela?'],['He doesn’t believe that the narrator came second.','Finns det något som visar att Grandad tvivlar?']],
    ['Passar det Grandad säger ihop med det han sedan gör?','Han upprepar berättarens egna ord. Varför säger man så till någon man känner väl?'],
    'Grandad håller med på låtsas, men vill höra allt om partiet. Han förstår att det betyder mycket och låter berättaren behålla sin roll.', SC),
  V('Which inference goes too far?', 'The narrator will win next year.',
    [['The narrator tries to hide a feeling.','Varför går berättaren sakta tills ingen ser?'],['The narrator and Grandad are close.','Vem är det som berättaren ringer först av alla?'],['The narrator is proud of the result.','Varför springer berättaren och ringer flera gånger?']],
    ['Vilka av slutsatserna kan du stödja med en ledtråd?','”Goes too far” betyder att texten inte räcker som stöd. Pröva med ”The text says … so I think …”.'],
    'Texten säger ingenting om nästa år. De andra slutsatserna kan man stödja med det berättaren gör.', { ...SC, instr:'Tre av slutsatserna har stöd i texten. Välj den som inte har det.' }),
  V('Why does Mira say that the title is very nice?', 'To point out how little Jonas has done',
    [['To thank Jonas for his work on the project','Hur mycket av arbetet hade Jonas lovat att göra?'],['To suggest that they should change the title','Säger Mira att något ska göras om?']],
    ['Vad lovade Jonas, och vad gjorde han?','Mira berömmer en enda rad och nämner sedan nio sidor. Vad händer när man jämför dem?'],
    'Jonas lovade hälften men skrev bara titeln. Berömmet är ironiskt: orden är snälla, men Mira menar något annat. Hon har också redan pratat med en ny partner.', MIRA),
  V('Omar doesn’t stop to fix the basket. What does the ending suggest?', 'The sound doesn’t annoy him any more.',
    [['The basket is too old to be repaired.','Säger texten att Omar har försökt laga den?'],['He is late for school and has no time.','Finns det någon ledtråd om att Omar har bråttom?']],
    ['Hur kände Omar för ljudet i början?','Jämför första och sista stycket. Vad har Omar fått veta om cykeln däremellan?'],
    'I början gjorde skramlet Omar galen. Nu vet han vem som ägde cykeln, och korgen har fått en betydelse. Samma ljud känns annorlunda.', SR),
  V('Why has the writer included Jonas’s joke at the beginning?', 'To show that Omar values things others laugh at',
    [['To tell us where the bike was before the flea market','Är det som Jonas säger sant, eller skojar han?'],['To explain why Omar wants to sell the bike again','Vad gör Omar när Jonas har skämtat?']],
    ['Hur reagerar Omar på skämtet?','Omar ringer i klockan och cyklar vidare. Vad får läsaren veta om honom då?'],
    'Omar bryr sig inte om skämtet. Därför förstår läsaren att han ser ett värde i cykeln som Jonas inte ser än.', BR),
  V('Which theme fits the story best?', 'An object can connect two strangers.',
    [['Old things belong in a museum.','Vad händer med cykeln i berättelsen: används den eller ställs den undan?'],['It is important to repair what you own.','Lagar Omar korgen i slutet?']],
    ['Vad handlar berättelsen om på djupet?','Ett tema är större än händelserna. Vilka två möts, och vad är det som för dem samman?'],
    'Cykeln och brevet för samman två människor som annars aldrig hade träffats. Det är den röda tråden från början till slut.', SR),
  V('Leo writes: “Greta whispers, so I think that she has a sore throat.” How can Leo improve his inference?', 'He can compare it with the other clues in the scene.',
    [['He can write what he thinks of Greta’s letter.','Blir en slutsats säkrare av vad Leo själv tycker?'],['He can choose a longer sentence from the text.','Hjälper en längre mening om slutsatsen inte passar resten?']],
    ['Vad mer gör och säger Greta i samma ögonblick?','En enda ledtråd kan betyda flera saker. Hur kan man ta reda på vilken betydelse som passar?'],
    'Man kan viska av flera skäl. Handen för munnen och orden om brevet visar att Greta är rörd. Flera ledtrådar som pekar åt samma håll ger en säkrare slutsats.', { ...SR, instr:'Läs texten. Hur kan slutsatsen bli bättre?' })
];

/* ---------- Del 2: Following an argument (engelska-ak9-follow-an-argument) ---------- */
const SAKER = T('Speech: A library of things', [
  'My name is Nadia, and I want to convince you that our town library should lend out tools and sports equipment, not only books.',
  'The main reason is that we need many of these things very rarely. For example, my family has used our tent once in two years.',
  'Secondly, more people could try new activities. You could borrow skis for a weekend and find out if you like it.',
  'Some people say that the things would get broken. However, the library already has rules for damaged books, and it could use them for tools too.',
  'To sum up, a library of things would help us to buy less and try more. Please sign our list by the door.']);
const MUSEUM = T('Should the town museum be free for everyone under 18?', [
  'Ines: Yes, it should. The main reason is that the museum belongs to all of us, so nobody should have to stay outside. When entry was free for one week in May, 400 young people came. In a normal week, there are about 90.',
  'Karim: It sounds like a good idea, but the tickets pay for new exhibitions. If entry is always free, the museum will have less money for them. However, I agree that more young people should come. That is why I want free entry for under-18s on Fridays.']);
const SK = { instr:'Läs talet och välj det svar som passar bäst.', figure:SAKER }, MU = { instr:'Läs inläggen och välj det svar som passar bäst.', figure:MUSEUM };
const HOR = 'Lyssna på talet och svara på frågan.';
const BYTE = { instr:HOR, audio:'Hi, I’m Amina. I think that our school should have a clothes swap every term. The main reason is that many clothes are hardly used. For example, I have a green jumper that I have worn twice. Secondly, swapping is fun, because you never know what you will find. Some people say that second-hand clothes are dirty. However, everybody would have to wash their clothes before the swap. So let’s start this spring!' };
const TAK = { instr:HOR, audio:'Good evening. I’m Tom Berg, and I believe that our new bus station should have a green roof. That’s a roof covered with plants. Firstly, the plants help to keep the building cool in summer. Secondly, they take up rainwater, so less water runs down into the street. Critics say that a green roof is more expensive to build. That’s true. However, the station will stand here for many years, and we will enjoy the roof every day. In short, let’s choose a roof that does more than keep us dry.' };
const MOBIL = { instr:HOR, audio:'Hello, I’m Sara, and I think that our school should keep the new phone rule. Since August, our phones have stayed in the lockers during breaks. The main reason to keep the rule is that we talk more to each other now. Last week, I counted eleven people playing cards in the corridor. In spring, there were none. Critics say that the rule is too strict, because some pupils need to call home. That’s a fair point. However, there is a phone in the office that anyone can use. So let’s keep the rule for the whole school year.' };
const KLOCKA = { instr:HOR, audio:'Hello, I’m Elias. I want our school to switch off the school bell. The main reason is that the loud sound makes people stressed. My cousin’s school has no bell, and my cousin says that everybody there is calmer. Secondly, we need to learn to keep track of time ourselves. Now, some people say that pupils would come late to lessons. However, some pupils come late today too, although we have a bell. To sum up, let’s try one month without the bell and see what happens.' };
const DRYCK = { instr:'Lyssna på radioinslaget och svara på frågan.', audio:'Have you seen the advert for that new vitamin drink? The company says that the drink is healthy, because it contains vitamins. And it does. However, the advert doesn’t mention that one bottle contains more sugar than a bottle of ordinary lemonade. Then there is the evidence. “Nine out of ten customers feel fresher,” says the advert. But how many customers did they ask? Ten? Ten thousand? The company doesn’t say. So the next time you see the word healthy on a bottle, turn it round and read the back.' };

const F1 = [
  V('What is Nadia’s claim?', 'The library should lend out more than books.',
    [['Her family has only used their tent once.','Är det vad hon vill övertyga om, eller ett exempel?'],['The library already has rules for damaged books.','Är det huvudpoängen, eller ett svar på kritik?']],
    ['Vad vill Nadia att publiken ska hålla med om?','”Claim” är huvudpoängen, det som resten av talet stödjer. Vad ska tältet och skidorna visa?'],
    'Nadia vill övertyga om att biblioteket ska låna ut verktyg och sportutrustning också. Tältet är ett exempel, och det om skador är ett svar på kritiken.', SK),
  V('Which example shows that people rarely use some things?', 'The family’s tent',
    [['The damaged books','Vilken del av talet handlar de om: skälen eller svaret på kritiken?'],['The list by the door','Vad ska publiken göra med listan?']],
    ['Vilka ord brukar komma före ett exempel?','”Rarely” betyder sällan. Vad har använts en enda gång?'],
    'Efter ”For example” berättar Nadia om tältet, som familjen har använt en gång på två år.', SK),
  V('What is Amina’s claim?', 'The school should have a clothes swap.',
    [['Everyone should wear green jumpers.','Varför nämner Amina sin gröna tröja?'],['Pupils should wash their own clothes.','Säger hon det som huvudpoäng eller som svar på kritik?']],
    ['Vad vill Amina att skolan ska göra?','Huvudpoängen kommer ofta tidigt, efter ord som ”I think that …”. ”Swap” betyder byta.'],
    'Amina säger direkt vad hon vill: en klädbytardag varje termin. Resten av talet stödjer den idén.', BYTE),
  V('Some people say that second-hand clothes are dirty. How does Amina respond?', 'All the clothes would be washed first.',
    [['Only new clothes would be allowed at the swap.','Hur är det med Aminas egen tröja: är den ny?'],['The swap would only be once a year.','Hur ofta vill Amina ha bytardagen?']],
    ['Vilket signalord visar att ett svar på kritiken kommer?','Lyssna på det som sägs strax efter ”However”.'],
    'Efter ”However” säger Amina att alla måste tvätta kläderna före bytardagen. Det är hennes ”response”.', BYTE),
  V('Which signal word shows that a new reason is coming?', 'Secondly',
    [['However','Pekar det ordet mot något nytt skäl, eller mot en motsats?'],['To sum up','När i ett tal säger man så: mitt i eller på slutet?'],['For example','Kommer det ett skäl efter de orden, eller något som visar ett skäl?']],
    ['Vilket ord räknar upp saker i ordning?','Signalord visar var i argumentet du är. Översätt orden och fråga dig vad som kommer efter.'],
    '”Secondly” betyder för det andra. Då vet lyssnaren att ett skäl till är på väg.', { instr:'Tänk på vad signalorden brukar visa.' }),
  () => textQ({ lang:'en', instr:'Skriv signalordet som saknas. Det börjar på H och betyder ”men” eller ”däremot”.', prompt:'Some people say that a school garden takes too much time. ______, each class would only work there one hour a month.', answer:'However',
    diagnose: raw => /^hence|^so\b|^but\b/i.test(raw) ? 'Vilket signalord på H visar en motsats?' : null,
    hints:['Håller den andra meningen med den första, eller svarar den emot?','Ordet har sju bokstäver och står ofta först när någon bemöter ett motargument.'],
    solution:'”However” visar att talaren nu svarar på motargumentet. Ordet står ofta först i meningen och följs av ett kommatecken.' }),
  V('“Some people say that the trip would be too long.” Which part of an argument is this?', 'A counterargument',
    [['A conclusion','Avslutar meningen något, eller tar den upp en invändning?'],['A claim','Är det talarens egen huvudpoäng, eller vad andra säger?'],['An example','Visar meningen ett skäl med en händelse?']],
    ['Vems åsikt är det: talarens eller någon annans?','Orden ”Some people say” är en signal. Håller de här människorna med talaren?'],
    '”Some people say …” brukar inleda ett motargument, alltså vad de som inte håller med tycker.', { instr:'Vilken del av argumentet är meningen?' }),
  V('Which sentence gives a reason for this claim? “The sports hall should have a climbing wall.”', 'Climbing trains your whole body.',
    [['The sports hall is next to the library.','Blir man övertygad om en klättervägg av att veta var hallen ligger?'],['Climbing walls have holds of many colours.','Berättar meningen varför väggen behövs, eller hur den ser ut?']],
    ['Vilken mening svarar på frågan ”Why?”','Pröva att sätta ”because” mellan påståendet och meningen. Vilken blir ett bra skäl?'],
    '”Because climbing trains your whole body” förklarar varför väggen vore bra. De andra meningarna är bara fakta om hallen och väggar.', { instr:'Välj det skäl som stödjer påståendet.' }),
  V('What should you include in a summary of Nadia’s speech?', 'Her claim and her main reasons',
    [['All the details about the tent','Behöver läsaren alla detaljer för att förstå huvudpoängen?'],['Your own opinion about the idea','Vems argument är det du sammanfattar?']],
    ['Vad är viktigast i ett argument?','En sammanfattning är kort. Vad måste läsaren veta för att förstå vad Nadia vill och varför?'],
    'En sammanfattning tar med huvudpoängen och de viktigaste skälen, med egna ord. Smådetaljer och egna åsikter lämnas utanför.', SK)
];

const F2 = [
  V('Which counterargument does Nadia mention?', 'The things could be damaged.',
    [['The things would cost too much.','Nämner Nadia pengar någonstans i talet?'],['People need these things rarely.','Är det ett skäl för eller emot hennes idé?']],
    ['Vilka ord brukar visa att någon annans åsikt kommer?','Leta efter ”Some people say”. ”Damaged” betyder ungefär samma sak som ett ord i den meningen.'],
    'Efter ”Some people say” kommer invändningen att sakerna skulle gå sönder. Att vi sällan behöver sakerna är Nadias eget skäl.', SK),
  V('Which is the best summary of Nadia’s speech?', 'Nadia wants the library to lend out things, so that people can buy less and try new activities.',
    [['Nadia’s family has a tent at home, but they have only used it once in the last two years.','Är tältet huvudpoängen eller en detalj?'],['Nadia has a brilliant idea about the library, and I think that everybody should sign her list.','Vems åsikt är det i den texten?']],
    ['Vilka två delar ska en sammanfattning alltid ha med?','Stryk den som fastnar i en detalj och den som tar med skribentens egen åsikt.'],
    'Den bästa sammanfattningen har både huvudpoängen och skälen, utan smådetaljer och utan egen åsikt.', SK),
  V('How does Tom answer the criticism about the cost?', 'He agrees, but says that the roof is worth it.',
    [['He says that the critics have the wrong price.','Vad säger Tom precis efter att han har nämnt kritiken?'],['He ignores it and goes on to a new reason.','Vad handlar meningen efter ”However” om?']],
    ['Säger Tom emot kritikerna, eller ger han dem delvis rätt?','Lyssna på två saker i följd: ”That’s true” och det som kommer efter ”However”.'],
    'Tom medger att taket är dyrare men säger att stationen ska stå länge och att alla får glädje av taket. Att ge motståndaren delvis rätt kan göra ett argument starkare.', TAK),
  V('Which reason does Tom not mention?', 'The roof would produce electricity.',
    [['The roof would take up rainwater.','Vad händer med regnet, enligt Toms andra skäl?'],['The building would be cooler in summer.','Vad säger Tom efter ”Firstly”?']],
    ['Vilka signalord visar Toms skäl?','Lyssna efter ”Firstly” och ”Secondly”. Vilket alternativ passar inte med något av dem?'],
    'Tom säger att växterna håller byggnaden sval och tar upp regnvatten. Elektricitet nämner han inte.', { ...TAK, instr:'Lyssna på talet. Ett av skälen nämns inte. Vilket?' }),
  V('What evidence does Sara give for her main reason?', 'She has counted pupils who play cards.',
    [['She has asked pupils who call home.','Hör det till hennes skäl, eller till motargumentet?'],['She has read a report from the office.','Vad finns på kontoret, enligt Sara?']],
    ['Vad är Saras viktigaste skäl, och hur visar hon att det stämmer?','”Evidence” är belägg. Lyssna efter siffror eller något hon själv har sett.'],
    'Sara säger att eleverna pratar mer nu. Som belägg jämför hon: elva som spelade kort förra veckan och ingen i våras.', MOBIL),
  V('Put the parts of the argument in the best order: claim, reason, counterargument, response.', 'B – D – C – A',
    [['D – B – A – C','Vilken mening säger vad talaren vill? Kan svaret komma före invändningen?'],['B – C – A – D','Vilken del ska komma direkt efter huvudpoängen?'],['C – A – B – D','Förstår lyssnaren varför regnet spelar någon roll om talet börjar så?']],
    ['Vilken mening säger vad talaren vill?','”Some people say” och ”However” hör ihop. Vilket skäl ska komma före dem?'],
    'B är huvudpoängen, D är skälet, C är motargumentet, och A bemöter det. ”However” svarar på det som sägs om regn.',
    { instr:'Läs delarna och välj rätt ordning.', figure:T('Four parts of an argument', ['A: However, we could borrow the big tent from the sports club.', 'B: The school choir should have its summer concert outside.', 'C: Some people say that it might rain.', 'D: The main reason is that the school hall is too small for all our guests.']) }),
  V('Which signal words fit best? “The path by the lake needs better lights. ______, two cyclists nearly crashed there last week.”', 'For example',
    [['However','Säger händelsen emot påståendet, eller stödjer den det?'],['To sum up','Är den andra meningen en avslutning, eller en händelse?'],['On the other hand','Visar olyckstillbudet en annan sida, eller samma?']],
    ['Vad gör den andra meningen med den första?','En bestämd händelse kan visa att påståendet stämmer. Vilka signalord visar det?'],
    'Cyklisterna är en händelse som visar varför det behövs lampor. Då passar ”For example”.', { instr:'Välj signalorden som passar i luckan.' }),
  V('The claim is: “Our school library should stay open in the evening.” Which sentence is evidence, not just a reason?', 'When it was open late last Tuesday, 43 pupils came.',
    [['It would give us a calm place to do our homework.','Har det hänt, eller är det något som skulle kunna bli bra?'],['Many of us have more time to read in the evening.','Går det att kontrollera, eller är det bara något som talaren säger?']],
    ['Vad är skillnaden mellan ett skäl och ett belägg?','Ett belägg är något som går att kontrollera, till exempel en siffra eller en händelse.'],
    'Att 43 elever kom är något som har hänt och räknats. De andra meningarna är skäl som behöver belägg.', { instr:'Skilj på reason och evidence.' }),
  V('“Some people say that a school radio would disturb those who want peace and quiet.” Which response answers this?', 'We would only play it in the entrance hall.',
    [['We could also interview our teachers.','Hjälper det den som vill ha lugn och ro?'],['Most of us already listen to music every day.','Svarar det på invändningen, eller är det ett annat skäl?']],
    ['Vad oroar sig de här människorna för?','Ett bra ”response” tar upp just den oro som nämns och visar en lösning.'],
    'Oron gäller dem som vill ha lugnt. Om radion bara hörs i entrén kan de vara någon annanstans. De andra svaren byter ämne.', { instr:'Välj svaret som bemöter motargumentet.' })
];

const F3 = [
  V('What do Ines and Karim agree on?', 'More young people should visit the museum.',
    [['The museum should be free every day.','Vad säger Karim att biljetterna betalar för?'],['The museum needs more money for new exhibitions.','Är det något som Ines också skriver om?']],
    ['Var i Karims inlägg håller Karim med Ines?','Leta efter ”I agree” och kontrollera sedan att Ines verkligen tycker samma sak.'],
    'Karim skriver att fler unga borde komma, och Ines vill att ingen ska behöva stå utanför. De är oense om hur det ska gå till.', MU),
  V('What is Karim’s claim?', 'Entry should be free for under-18s one day a week.',
    [['Entry should be free for under-18s every day of the week.','Vems huvudpoäng är det?'],['Entry should cost more, so that the museum can grow.','Vill Karim höja priset, eller nämner Karim pengar av ett annat skäl?']],
    ['Var står huvudpoängen när den inte kommer först?','Karim börjar med att ge Ines delvis rätt och nämner sedan ett problem. Vilken lösning föreslår Karim till slut?'],
    'Karims huvudpoäng kommer sist: gratis på fredagar. Det är en kompromiss mellan fler besökare och pengar till utställningar.', MU),
  V('Ines writes that 400 young people came in the free week. What does this not prove?', 'That just as many would come every week',
    [['That more people came than in a normal week','Vilka två tal jämför Ines?'],['That some young people are interested in the museum','Vad säger det att 400 personer kom?']],
    ['Vad vet vi om hur det blir efter den första veckan?','En enda vecka mättes. Vad kan vara speciellt med något som är nytt och gratis en kort tid?'],
    'Siffran gäller en vecka i maj. Kanske kom många just för att det var något tillfälligt. Den visar alltså inte hur det blir i längden.', { ...MU, instr:'Läs inläggen. Hur långt räcker beläggen?' }),
  V('Why is Elias’s evidence for his main reason weak?', 'It is what one person thinks about one school.',
    [['It comes from a school that still has a bell.','Vad säger Elias om kusinens skola?'],['It has nothing to do with stress or sound.','Vad säger kusinen om hur eleverna mår där?']],
    ['Varifrån kommer Elias uppgift om att det blir lugnare?','Fråga dig: ”How does Elias know?” och ”How many people has he asked?”'],
    'Elias bygger på vad kusinen säger. Kusinen vet inte säkert hur alla känner sig, och skolan kan vara lugn av andra skäl.', KLOCKA),
  V('What does Elias’s response to the counterargument really show?', 'The bell doesn’t stop everybody from being late.',
    [['Nobody would be late if the bell was switched off.','Säger Elias vad som skulle hända utan klocka?'],['It isn’t important if pupils are late or not.','Säger Elias något om hur viktigt det är att komma i tid?']],
    ['Vad säger Elias efter ”However”?','Han talar om hur det är i dag. Vad kan man veta av det, och vad kan man inte veta?'],
    'Elias säger att några kommer sent redan nu. Det visar att klockan inte löser allt, men inte att det skulle bli lika bra utan den.', KLOCKA),
  V('What is the speaker’s main point?', 'You shouldn’t trust an advert without checking.',
    [['You should always choose lemonade instead.','Vad är det som jämförs när läsken nämns?'],['You can’t find any vitamins in the drink.','Vad svarar talaren på det som företaget säger om vitaminer?']],
    ['Vad vill talaren att lyssnaren ska göra nästa gång?','Huvudpoängen sägs inte rakt ut. Lägg ihop kritiken mot reklamen med uppmaningen på slutet.'],
    'Talaren visar vad reklamen utelämnar och ber oss läsa på baksidan. Huvudpoängen är att man ska kontrollera innan man litar på reklam.', DRYCK),
  V('The claim is: “Quiet music helps pupils to concentrate.” Which evidence is strongest?', 'Six classes tested it for a month and compared results.',
    [['My best friend always listens to music and gets good marks.','Hur många personer handlar det om? Kan betygen bero på något annat?'],['A well-known singer says so in a long interview about school.','Är en sångare expert på hur elever lär sig?']],
    ['Vad behöver du veta om ett belägg innan du litar på det?','Fråga om varje belägg: Vem säger det? Hur många gäller det? Kan det bero på något annat?'],
    'Sex klasser under en månad är fler personer och längre tid, och resultaten jämförs. En kompis eller en känd person räcker inte långt.', { instr:'Jämför beläggen.' }),
  V('Read the summary of Nadia’s speech. Which part should be removed?', 'Sentence 3',
    [['Sentence 1','Kan läsaren förstå argumentet utan huvudpoängen?'],['Sentence 2','Vad innehåller den meningen: skäl eller onödiga detaljer?']],
    ['Vad får inte finnas med i en sammanfattning?','Fråga om varje mening: Är det Nadia eller den som sammanfattar som tycker så?'],
    'Mening 3 säger vad den som skriver tycker. En sammanfattning återger Nadias argument och tar inte ställning.',
    { instr:'Vilken mening hör inte hemma i en sammanfattning?', figure:T('Summary: A library of things', ['1. Nadia wants the town library to lend out tools and sports equipment.', '2. She says that we rarely need such things, and that more people could try new activities.', '3. She is right, because it is silly to buy things that you hardly ever use.']) }),
  V('The writer never states the claim directly. What is it?', 'The bakery should stay open longer.',
    [['People should finish work earlier.','Vad är det som skribenten tycker är problemet: jobbet eller den låsta dörren?'],['The town needs another bakery.','Skriver skribenten att det finns för få bagerier?']],
    ['Vad skulle lösa problemet som texten beskriver?','Skälen och beläggen finns där, men inte huvudpoängen. Jämför de två klockslagen.'],
    'Bageriet stänger innan folk har slutat jobbet, och grannarna möter en låst dörr. Allt pekar mot att bageriet borde ha öppet längre.',
    { instr:'Läs texten. Huvudpoängen sägs inte rakt ut.', figure:T('Hill Road Bakery', ['The bakery on Hill Road closes at five. Most people around here finish work at half past. Last Friday, I met six neighbours outside the locked door. The baker told me later that she had thrown away twenty loaves that evening.']) })
];

omrade({
  arskurs:9, amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak9-between-the-lines', spar:1, uppgift:B1[3] },
    { del:'engelska-ak9-follow-an-argument', spar:1, uppgift:F1[0] },
    { del:'engelska-ak9-between-the-lines', spar:1, uppgift:B1[6] },
    { del:'engelska-ak9-follow-an-argument', spar:2, uppgift:F2[4] },
    { del:'engelska-ak9-between-the-lines', spar:2, uppgift:B2[1] },
    { del:'engelska-ak9-follow-an-argument', spar:2, uppgift:F2[7] },
    { del:'engelska-ak9-between-the-lines', spar:3, uppgift:B3[2] },
    { del:'engelska-ak9-follow-an-argument', spar:3, uppgift:F3[1] }
  ],
  delar:{
'engelska-ak9-between-the-lines': {
  titel:'Reading between the lines',
  forklaring:[
    'Författare säger inte allt rakt ut. De visar känslor och tankar genom vad en [[person|character]] gör, vad personen säger och hur.',
    'Du drar en slutsats, en [[inference]], genom att lägga ihop en [[ledtråd|clue]] i texten med det du redan vet om människor.',
    'En bra slutsats går att stödja: ”The text says … so I think …”. Leta gärna efter flera ledtrådar som pekar åt samma håll.',
    'Gå inte längre än ledtrådarna räcker. Hittar du inget stöd i texten är det en gissning.'
  ],
  exempel:{ titel:'Exempel: Från ledtråd till slutsats', steg:[
    'Text: ”Lea put two plates on the table. Then she looked at the empty chair and put one of them back.”',
    'Ledtråd: Lea dukar för två men ställer tillbaka en tallrik.',
    'Det jag vet: Man dukar för så många som ska äta.',
    'Slutsats: ”The text says that Lea puts one plate back, so I think that she is used to eating with someone who isn’t there today.”',
    'Vem som saknas och varför vet vi inte. Det säger texten ingenting om.'] },
  ord:{
    'inference':'En slutsats: något du förstår fast det inte står i texten.',
    'clue':'En ledtråd: en detalj som hjälper dig att förstå mer.',
    'character':'En person i en berättelse.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    lang:'en',
    uppgift:'Omar har köpt en gammal cykel och hittat ett brev under korgen. Det är från Greta, som ägde cykeln förut. Hon har skrivit om en kulle där man ser hela staden. Nu vill hon veta vart cykeln tar Omar.\n\nTänk dig att du är Omar. Skriv ett kort brev på engelska till Greta om ett nytt ställe som du har cyklat till. Skriv 6–10 meningar mellan hälsningen och avslutningen. Visa hur du kände dig utan att skriva ordet för känslan.',
    checklista:['Börjar brevet med en hälsning, till exempel Dear Greta?','Har du skrivit 6–10 meningar mellan hälsningen och avslutningen?','Beskriver du platsen så att Greta kan se den framför sig?','Kan Greta förstå hur du kände dig genom det du gjorde, utan ord som happy eller nervous?','Står verben i dåtid när du berättar vad du gjorde, och slutar brevet vänligt?'],
    exempel:'Dear Greta,\n\nLast Saturday, the bike took me to an old bridge. I stopped in the middle and forgot to look at my phone.',
    modell:{
      1:'Dear Greta,\n\nOn Sunday, the bike took me to a small beach. My friend Jonas came with me. The sand was white, and there were no other people. We found an old red boat under a tree. I took off my shoes and ran into the water up to my knees. It was very cold, but I stayed there for a long time. On the way home, I sang so loudly that Jonas laughed.\n\nBest wishes,\nOmar',
      2:'Dear Greta,\n\nLast Saturday, the bike took Jonas and me to the old mill by the river. The big wheel doesn’t turn any more, but the water still makes a lot of noise. We ate our sandwiches on a wall that was warm from the sun. Then a grey bird landed on a stone, only two metres away. I stopped chewing and didn’t move until it flew off. Jonas asked me three times if we should go home. Each time I said, “Five more minutes.” Did you ever cycle there?\n\nBest wishes,\nOmar',
      3:'Dear Greta,\n\nYou asked where the bike would take me next. Yesterday it took me to the harbour, where my grandfather used to work. I had only seen it in his photos, and in them it is full of ships. Now there is one blue fishing boat, a closed café and a lot of seagulls. I walked up and down until I found the yellow door from my favourite photo. I put my hand on it and stood there for a while. The paint was coming off, but the number was still there. When I showed Grandad my picture of the door, he put on his glasses, took them off and put them on again. Next Sunday, we are going there together, and he has already packed the coffee.\n\nBest wishes,\nOmar'
    }
  }
},
'engelska-ak9-follow-an-argument': {
  titel:'Following an argument',
  forklaring:[
    'Den som argumenterar har en huvudpoäng, [[claim]], och skäl, [[reasons|reason]]. Skälen blir starkare med belägg, [[evidence]], till exempel en siffra eller en händelse.',
    'Ofta nämns också ett motargument, [[counterargument]], och ett svar på det, [[response]]. Sist kommer en avslutning, [[conclusion]].',
    'Signalord visar var i argumentet du är: ”The main reason” och ”Secondly” (skäl), ”For example” (exempel), ”Some people say” (motargument), ”However” (svar) och ”To sum up” (avslutning).',
    'En sammanfattning, [[summary]], tar med huvudpoängen och de viktigaste skälen med egna ord. Hoppa över smådetaljer och din egen åsikt.'
  ],
  exempel:{ titel:'Exempel: Hitta delarna', steg:[
    '”Our street should have a book box.” Det är huvudpoängen, claim.',
    '”The main reason is that many books are only read once.” Det är ett skäl, reason.',
    '”Some people say that the books would get wet.” Det är ett motargument, counterargument.',
    '”However, a box with a roof and a door would keep them dry.” Det är svaret, response.',
    'Sammanfattning: ”The speaker wants a book box in the street, so that more people can read the same books.”'] },
  ord:{
    'claim':'Huvudpoängen: det någon vill övertyga om.',
    'reason':'Ett skäl: varför någon tycker så.',
    'evidence':'Belägg: fakta, siffror eller händelser som visar att något stämmer.',
    'counterargument':'Ett motargument: ett skäl för den andra sidan.',
    'response':'Svaret på ett motargument.',
    'conclusion':'Avslutningen, där det viktigaste sägs en gång till.',
    'summary':'En sammanfattning: det viktigaste, kort och med egna ord.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{
    lang:'en',
    uppgift:'Läs Veras tal och skriv en sammanfattning på engelska, 40–60 ord. Använd egna ord och översätt inte mening för mening.\n\nVeras tal: Jag tycker att simhallen ska ha öppet till klockan tio på fredagar. Det viktigaste skälet är att vi unga behöver någonstans att träffas på kvällen. En fredag i höstas var det öppet sent på prov, och då kom sjuttio personer. Dessutom hinner fler simma om de slipper stressa dit efter träningen. En del säger att det blir för dyrt med personal. Men simhallen kan öppna senare på måndagar, när det nästan är tomt på morgonen. Så håll öppet på fredagar!',
    checklista:['Finns huvudpoängen (claim) med i början?','Har du med de två skälen (reasons)?','Har du med motargumentet och Veras svar på det?','Har du utelämnat din egen åsikt?','Är texten 40–60 ord lång?'],
    exempel:'Vera thinks that the swimming pool should stay open later on Fridays. Her main reason is that …',
    modell:{
      1:'Vera thinks that the swimming pool should be open until ten on Fridays. Her main reason is that young people need a place to meet. Also, more people would have time to swim. Some people say that it would cost too much. However, Vera says that the pool can open later on Mondays.',
      2:'Vera wants the swimming pool to stay open until ten on Fridays. Her main reason is that young people need somewhere to meet in the evening. Secondly, more people would have time to swim after their training. Critics say that the staff would cost too much, but Vera suggests opening later on Mondays instead.',
      3:'Vera argues that the swimming pool should close later on Fridays. It would give young people a meeting place, and a trial evening with seventy visitors supports this. It would also suit those who train after school. To answer critics who worry about staff costs, she suggests shorter opening hours on Mondays, when few people come.'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 9) === */
/* Alla texter, tal, platser och personer är egna och finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(instruktion, fråga, svar, [varianter], [[[felsvar, …], förklaring], …], [ledtrådar], lösning) */
const T = (instr, prompt, answer, accept, fel, hints, solution) => fast({ kind:'text', lang:'en', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].includes(norm(raw))); return f ? f[1] : null; } });
const EN = { lang:'en' };        /* fråga och svar på engelska */
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');
/* N(fråga, svar, figur, [[felsvar, förklaring], …], [ledtrådar], lösning) – skriv radens nummer */
const N = (prompt, answer, figure, wrongs, hints, solution) => () => numQ({ instr:'Skriv radens nummer.', prompt, answer, figure, wrongs, hints, solution });

/* ---------- Del 1: Argumentative writing ---------- */
const W1 = [
  V('Välj meningen som är en tes.', 'Which sentence is a thesis?', 'School should start at nine o’clock.',
    [['School starts at ten past eight.','Det är ett faktum som man kan kontrollera. Kan någon tycka tvärtom?'],['What time does your school day start?','Det är en fråga. Får läsaren veta vad skribenten tycker?']],
    ['Vilken mening kan man hålla med om eller säga emot?','En tes, ”thesis”, säger ofta hur något borde vara. Vilket engelskt verb betyder ”borde”?'],
    '”Should” betyder ”borde”. Meningen säger vad skribenten vill övertyga läsaren om, och det är en tes.', EN),
  V('Välj det sambandsord som passar.', '‘There are two reasons why our town needs a skate park. ___, young people need a place to meet.’', 'Firstly',
    [['However','”However” betyder ”däremot”. Går den andra meningen emot den första?'],['In conclusion','Det betyder ”sammanfattningsvis”. Är texten i början eller i slutet?']],
    ['Hur många skäl ska läsaren få, och vilket kommer nu?','Du behöver ordet som betyder ”för det första”.'],
    '”Firstly” betyder ”för det första” och inleder det första argumentet.', EN),
  V('Välj det sambandsord som passar.', '‘A school garden teaches us about nature. ___, it gives the school kitchen fresh herbs.’', 'Furthermore',
    [['On the other hand','Det betyder ”å andra sidan”. Säger meningarna emot varandra?'],['Although','”Although” betyder ”fastän” och binder ihop två satser. Kan det stå ensamt före ett kommatecken?']],
    ['Är den andra meningen ett argument till, eller säger den emot den första?','Båda meningarna säger något bra om trädgården. Vilket ord betyder ”dessutom”?'],
    '”Furthermore” betyder ”dessutom” och lägger till ett nytt argument på samma sida.', EN),
  T('Skriv ordet som saknas. Det börjar på o.', 'In my o______, every school should have a chess club.', 'opinion', ['in my opinion'],
    [[['opinon','oppinion','opinnion','oppinon','openion','opinjon'],'Rätt ord! Titta på stavningen: ett p, och hur många i?'],[['view','mind'],'Betydelsen är nära. Men vilken bokstav ska ordet börja på?'],[['option'],'”Option” betyder ”val”. Vilket liknande ord betyder ”åsikt”?']],
    ['Vad säger man på svenska när man berättar vad man tycker?','Frasen betyder ”enligt min åsikt”. Svenskan har ett liknande ord i ”opinionsundersökning”.'],
    '”In my opinion” betyder ”enligt min åsikt”. Frasen visar läsaren att din tes kommer.'),
  V('Välj rätt förklaring.', 'Vad är ett ”counterargument”?', 'Ett argument mot din egen åsikt',
    [['Ditt allra bästa argument','”Counter” betyder ”mot”. På vilken sida står argumentet då?'],['En kort sammanfattning av hela din text','Det är en ”conclusion”. Vad betyder ”counter”?']],
    ['Vad skulle någon som inte håller med dig säga?','Ordet har två delar: ”counter” och ”argument”. ”Counter” betyder ”mot”.'],
    'Ett ”counterargument” är ett motargument. När du tar upp det och svarar på det blir din text starkare. Svaret kallas ”rebuttal”.'),
  V('Läs stycket och svara på frågan.', 'Which part of the text is this?', 'the conclusion',
    [['the introduction','I inledningen får läsaren veta tesen. Vilka ord visar att läsaren redan har fått argumenten?'],['the rebuttal','Ett bemötande svarar på ett motargument. Finns det något motargument i stycket?']],
    ['Kommer det nya argument, eller upprepar stycket något?','Titta på de två första orden. Var i en text brukar de stå?'],
    '”In conclusion” betyder ”sammanfattningsvis”. Stycket upprepar tesen och argumenten kort, och det gör man i avslutningen.',
    { ...EN, figure:TEXT('A longer morning break', ['In conclusion, a longer morning break gives us fresh air, time to talk and new energy. That is why our school should add ten minutes to it.']) }),
  N('Stycket har ett argument, men en rad handlar om något annat. Vilken?', 3,
    TEXT('A paragraph about a school garden', ['(1) Firstly, a school garden makes lessons more practical.','(2) Pupils can study plants and insects outdoors.','(3) My favourite subject is music.','(4) For example, a class can measure how fast beans grow.']),
    [[1,'Den raden säger styckets poäng. Vilken rad handlar inte om den?'],[2,'Den raden förklarar hur lektionerna blir mer praktiska. Vilken rad gör inte det?'],[4,'Den raden är ett exempel på en praktisk lektion. Vilken rad hör inte ihop med trädgården?']],
    ['Vad är styckets poäng?','Jämför varje rad med poängen: förklarar den poängen eller ger den ett exempel? En rad gör inget av det.'],
    'Rad 3 handlar om musik, inte om trädgården. I ett ”body paragraph” ska alla meningar höra till samma argument.'),
  V('Lyssna på Maja och svara på frågan.', 'What does Maja still have to write?', 'the conclusion',
    [['the thesis','Maja berättar vad tesen är. Är den redan skriven?'],['the first argument','Maja säger ”Firstly” och ”Secondly”. Är argumenten redan skrivna?']],
    ['Vilka delar är redan klara?','”Ending” betyder ”slut”. Vad kallas slutet i en argumenterande text?'],
    'Maja har tesen och två argument men behöver ett slut, ”an ending”. I en argumenterande text heter det ”conclusion”.',
    { ...EN, audio:'Hi, it’s Maja. My text is going well. My thesis is that every classroom should have plants. Firstly, plants make the room nicer. Secondly, we learn to take care of something. Now I only need a good ending.' }),
  V('Sätt meningarna i rätt ordning.', 'I vilken ordning ska meningarna stå?', 'C – B – D – A',
    [['C – D – B – A','Början och slutet stämmer. Vilket sambandsord hör till det första argumentet?'],['B – D – C – A','Vet läsaren vad du vill om texten börjar med ett argument?']],
    ['Vilken mening är tesen utan sambandsord?','Sambandsorden visar vägen: ”Firstly” kommer före ”Furthermore”, och ”In conclusion” kommer sist.'],
    'Tesen (C), första argumentet (B), nästa argument (D) och avslutningen (A).',
    { figure:TEXT('Open on Sundays', ['A: In conclusion, Sunday opening would make the library useful for more people.','B: Firstly, many people have more time to read at weekends.','C: The town library should be open on Sundays.','D: Furthermore, it is a quiet place where friends can study together.']) })
];

const W2 = [
  V('Välj den ”topic sentence” som passar.', '‘___ When we move, we come back with new energy. For example, our class goes outside after a long lesson, and then we find it easier to listen.’', 'Firstly, short breaks help us concentrate.',
    [['Firstly, our school has a big playground with trees.','Resten av stycket handlar om energi och att lyssna. Handlar den här meningen om det?'],['In conclusion, breaks are good.','Efter meningen kommer en förklaring och ett exempel. Är texten slut då?']],
    ['Vad handlar resten av stycket om?','”Topic sentence” är styckets första mening. Den säger poängen som sedan förklaras och får ett exempel.'],
    'Förklaringen (ny energi) och exemplet (enklare att lyssna) hör båda ihop med poängen att korta pauser hjälper koncentrationen.', EN),
  V('Välj det sambandsord som passar.', '‘Phones can distract pupils in class. ___, they can be useful when you need to look something up.’', 'However',
    [['So','”So” betyder här ”så” eller ”därför”. Är mobilerna användbara för att de stör?'],['For example','Är den andra meningen ett exempel på hur mobiler stör?']],
    ['Säger den andra meningen något positivt eller negativt om mobiler? Och den första?','Meningarna drar åt olika håll. Då behövs ett ord som visar en kontrast.'],
    '”However” betyder ”däremot” och visar kontrasten: mobiler kan störa, men de kan också vara användbara. ”On the other hand” fungerar på samma sätt.', EN),
  V('Välj det sambandsord som passar.', '‘Many pupils come to school by bus. ___, lessons should not begin before the first bus arrives.’', 'Therefore',
    [['However','Går den andra meningen emot den första, eller följer den av den?'],['For instance','”For instance” betyder ”till exempel”. Är den andra meningen ett exempel på någon som åker buss?']],
    ['Hur hänger meningarna ihop: motsats, exempel eller följd?','Pröva att läsa meningarna på svenska med ”därför”, ”däremot” och ”till exempel” emellan.'],
    '”Therefore” betyder ”därför”. Att många åker buss är orsaken, och starttiden är följden.', EN),
  V('Välj det bästa bemötandet.', 'Your thesis is that school uniforms are a good idea. Which sentence answers a counterargument well?', 'Some say uniforms are boring, but they save time every morning.',
    [['Uniforms are a good idea, and that is all there is to say about it.','Får läsaren veta vad de som inte håller med tycker?'],['People who do not like uniforms are just wrong.','Får läsaren något skäl? Och hur känns det för den som tycker annorlunda?']],
    ['Vilka två delar behövs: vad andra säger och …?','Ett bra bemötande tar upp motargumentet på ett rättvist sätt och svarar sedan med ett skäl.'],
    'Meningen tar upp vad andra tycker (tråkigt) och svarar med ett skäl (sparar tid). Det är ett ”counterargument” med en ”rebuttal”.', EN),
  T('Skriv verbet i rätt form. Det behövs två ord.', 'It is only an idea so far: ‘If the school opened later, pupils ___ (be) less tired.’', 'would be', ['could be','might be'],
    [[['will be'],'Titta på ”opened”. Vilket hjälpverb hör ihop med en if-sats i dåtidsform?'],[['were','was','are','be','is'],'Meningen säger vad som skulle hända. Vilket hjälpverb betyder ”skulle”?'],[['would been','would are','would were','would have been'],'Hjälpverbet stämmer. Vilken form har verbet direkt efter ”would” när det gäller nu eller framtiden?']],
    ['Har skolan börjat öppna senare, eller är det något tänkt?','If-satsen har dåtidsform (”opened”). Då får den andra delen ett hjälpverb som betyder ”skulle”, och sedan verbets grundform.'],
    'If the school opened later, pupils would be less tired. If + dåtidsform, sedan ”would” + grundform. Så visar du vad ditt förslag skulle leda till.'),
  V('Välj den mening som har rätt ton.', 'Which sentence fits best in an argumentative text for readers you do not know?', 'I believe that this change would benefit all pupils.',
    [['This would be, like, super good for everyone at our school.','”Like” och ”super” är vardagligt. Skulle du skriva så till någon du inte känner?'],['It’s gonna be great for all of us, trust me!','”Gonna” är talspråk. Och räcker ”trust me” som skäl?']],
    ['Vilka ord hör hemma i en chatt med en vän?','I en argumenterande text undviker man slang och ber inte bara läsaren att lita på en.'],
    '”I believe that …” och ”benefit” (vara till nytta för) är formella. ”Like”, ”super” och ”gonna” är vardagliga.', EN),
  N('Skribenten har bara valt ett sambandsord som inte passar. På vilken rad?', 3,
    TEXT('A quiet corner', ['(1) I believe that our canteen should have a quiet corner.','(2) Firstly, many pupils want to rest their ears at lunch.','(3) However, a calm lunch gives us new energy for the afternoon.','(4) Some people say that there is no space, but one table is enough.','(5) In conclusion, a quiet corner is a small change with a big effect.']),
    [[1,'Raden säger tesen med ”I believe that”. Det passar i början. Var stämmer inte sambandet?'],[2,'”Firstly” inleder det första argumentet, och det stämmer. Var stämmer inte sambandet?'],[4,'Raden tar upp ett motargument och svarar med ”but”. Var stämmer inte sambandet?'],[5,'”In conclusion” inleder avslutningen, och det stämmer. Var stämmer inte sambandet?']],
    ['Vad gör varje rad: tes, argument, motargument eller avslutning?','Kontrollera varje sambandsord. Vill skribenten lägga till något eller visa en motsats?'],
    'Rad 3 är ett argument till på samma sida, inte en motsats. Där passar ”Furthermore” (dessutom) i stället för ”However” (däremot).'),
  V('Läs inledningen och svara på frågan.', 'What is the writer’s thesis?', 'Classes should be allowed to keep fish.',
    [['The school does not allow pets.','Det är ett faktum om skolan i dag. Vad vill skribenten ändra?'],['Fish become calmer when pupils talk to them.','Står det i texten? Vad säger texten om att prata med en fisk?']],
    ['Var i inledningen säger skribenten vad som borde vara annorlunda?','Tesen står inte alltid först. Leta efter ord som visar en åsikt, inte ett faktum.'],
    'Skribenten skriver: ”I believe that every class should be able to have an aquarium.” Den första frågan är bara till för att göra läsaren nyfiken.',
    { ...EN, figure:TEXT('A small friend in the classroom', ['Have you ever told a fish about your day? It never interrupts you. Pets are not allowed at our school at the moment, but I believe that every class should be able to have an aquarium. It would make the classroom calmer, and we would learn to take responsibility.']) }),
  V('Lyssna på lärarens kommentar och svara på frågan.', 'What should the pupil add to the text?', 'a counterargument and a rebuttal',
    [['a clearer thesis','Vad säger Mr Hart om åsikten i början?'],['an example in the first argument','Vad säger Mr Hart om exemplet med provet?']],
    ['Vad är redan bra i texten, och vad fattas?','Lyssna på vad som kommer efter ”But”. Vilka läsare har eleven glömt?'],
    'Eleven nämner inte de läsare som inte håller med. Därför behöver texten ett motargument och ett svar på det.',
    { ...EN, audio:'Hello, it’s Mr Hart. I’ve read your text about homework. Your opinion is clear from the start, and the example about the maths test works really well in your first argument. But some readers will not agree with you, and you never mention what they think. Can you answer them too?' })
];

const W3 = [
  V('Välj den mening som gör faktumet till en tes.', 'Fact: ‘Most of our classrooms have white walls.’ Which sentence turns this into a thesis?', 'Pupils should be allowed to paint their classroom walls.',
    [['Our classrooms have had white walls for years.','Det går att kontrollera om det stämmer. Vad vill skribenten övertyga om?'],['White walls are more common than yellow walls in our school.','Det är en jämförelse som man kan kontrollera genom att räkna. Är det en åsikt?']],
    ['Vad är skillnaden mellan ett faktum och en tes?','Pröva att säga ”I disagree” efter varje mening. När blir det meningsfullt?'],
    'En tes går att diskutera: någon kan tycka att väggarna ska vara vita. De andra meningarna är bara fler fakta.', EN),
  V('Välj den starkaste avslutningen.', 'Your thesis is that school should start at nine. Which conclusion is the strongest?', 'To sum up, a later start would give us calmer mornings and better lessons.',
    [['To sum up, that was my text about the school day. I hope you liked reading it.','Vad får läsaren veta om tesen och argumenten?'],['To sum up, there should also be more buses to school.','Handlar det om starttiden, eller är det en ny fråga?']],
    ['Vad ska läsaren minnas av din text?','En stark avslutning går tillbaka till tesen och visar vad man vinner. Den börjar inte på något nytt.'],
    'Avslutningen upprepar tesen (senare start) och de två vinsterna. De andra säger inget om tesen eller tar upp en ny fråga.', EN),
  V('Välj den mening som är rätt.', 'Which sentence uses ‘although’ correctly?', 'Although homework can be useful, too much of it takes our free time.',
    [['Although homework can be useful. Too much of it takes our free time.','Vad händer efter punkten? Kan ”Although …” vara en hel mening på egen hand?'],['Although homework can be useful, but too much of it takes our free time.','Kontrasten visas två gånger. Vilka två ord gör samma jobb?']],
    ['Hur skulle meningen låta på svenska med ”fastän”?','”Although” inleder en bisats. Den följs av ett kommatecken och en huvudsats, och inget mer ord för ”men” behövs.'],
    '”Although” betyder ”fastän”. Bisatsen hör ihop med huvudsatsen i samma mening, och ”but” behövs inte. Så kan du ta upp ett motargument och bemöta det i en enda mening.', EN),
  V('Sätt meningarna i rätt ordning.', 'Tesen är att varje klass ska få ha ett akvarium. I vilken ordning ska meningarna stå?', 'B – D – A – C',
    [['B – D – C – A','Motargumentet kommer först, och det är bra. Men vad är ”For example” ett exempel på om det står före lösningen?'],['D – A – C – B','Vad är det som stämmer i ”It is true”? Vad måste läsaren få veta innan?']],
    ['Vilken mening tar upp vad andra tycker?','Tänk så här: motargument – erkänn det som stämmer – bemöt – ge ett exempel.'],
    'B tar upp motargumentet, D erkänner det som stämmer, A bemöter det med en lösning och C visar lösningen med ett exempel.',
    { figure:TEXT('A mixed-up paragraph', ['A: But if we shared the work, nobody would have too much to do.','B: However, some people argue that a class aquarium takes too much time.','C: For example, my group could feed the fish on Mondays.','D: It is true that fish need care every week.']) }),
  N('En rad gör texten mindre övertygande. Vilken?', 4,
    TEXT('A skate park in our town', ['(1) Our town should build a skate park.','(2) Firstly, young people need a place where they can meet.','(3) Some people worry about the noise, and that is a fair point.','(4) But people who complain about noise are just boring.','(5) If the park closed at eight, the evenings would still be quiet.']),
    [[1,'Raden är en tydlig tes. Vilken rad kan få en läsare att sluta lyssna?'],[2,'Raden är ett argument med ett skäl. Vilken rad kan få en läsare att sluta lyssna?'],[3,'Att ta motargumentet på allvar gör texten starkare. Vilken rad gör tvärtom?'],[5,'Raden svarar på oron för ljudet med en lösning. Vilken rad gör inte det?']],
    ['Hur reagerar en läsare som inte håller med dig?','En text blir svagare när skribenten går på personen i stället för saken.'],
    'Rad 4 förolämpar de som tycker annorlunda och ger inget skäl. Utan den raden går texten direkt från oron för ljudet till en lösning.'),
  V('Välj det exempel som passar till poängen.', 'Point: ‘Stories help us understand other people.’ Which example supports the point best?', 'In one book I followed a shy boy and saw why he never spoke.',
    [['In one month I read three books about horses.','Det visar hur mycket någon har läst. Visar det att man förstår andra bättre?'],['In my class many pupils like to read a story before they go to sleep.','Det visar när elever läser. Visar det vad de lär sig om andra?']],
    ['Vad är det exemplet måste visa?','Leta inte bara efter ordet ”book” eller ”story”. Vilket exempel handlar om att förstå någon?'],
    'Exemplet visar just poängen: genom boken förstod läsaren varför pojken var tyst. Ett exempel måste stödja poängen, inte bara ha samma ämne.', EN),
  V('Välj det svar som verkligen bemöter motargumentet.', 'Counterargument: ‘Nobody would read a school newspaper.’ What is the best rebuttal?', 'But most pupils are curious about people they know.',
    [['But it can have photos and many colours.','Det säger hur tidningen kan se ut. Visar det att någon vill läsa den?'],['But writing articles is good practice for all of us.','Det är ett argument för dem som skriver. Vad handlar motargumentet om?']],
    ['Vad är det motargumentet påstår?','Motargumentet handlar om läsarna. Vilket svar ger ett skäl till att de skulle läsa?'],
    'Motargumentet säger att ingen skulle läsa. Bara ett av svaren förklarar varför elever faktiskt skulle vilja läsa: de är nyfikna på folk de känner.', EN),
  T('Skriv verbet i rätt form.', 'You are only imagining this: ‘If I ___ (be) the head teacher, I would let every class choose a book to read together.’', 'were', ['was'],
    [[['am','be'],'Titta på ”would” längre fram. Vilken tidsform har if-satsen då?'],[['will be','would be'],'”Would” står redan i den andra delen. Vilken form har verbet efter ”if”?'],[['had been','have been'],'Meningen handlar om nu, inte om något som är över. Vilken enkel dåtidsform har ”be”?']],
    ['Är skribenten rektor på riktigt?','När något bara är tänkt står verbet efter ”if” i dåtidsform, och den andra delen har ”would”.'],
    'If I were the head teacher, I would … ”Were” används för alla personer när något är tänkt. ”Was” är också vanligt i vardaglig engelska. Head teacher betyder ”rektor”.'),
  V('Lyssna på stycket och svara på frågan.', 'A good paragraph has a point, an explanation and an example. What is missing here?', 'the example',
    [['the point','Vad säger den första meningen att ett kafé skulle lära oss?'],['the explanation','Lyssna på vad som kommer efter ”because”. Vad gör den delen?']],
    ['Vad gör var och en av de tre meningarna?','Fråga dig: Vad är poängen? Varför är det så? Får vi höra om en viss händelse eller situation?'],
    'Första meningen är poängen, och de två andra förklarar den. Ett exempel kan vara: For example, last spring we had a cake sale, and we had to decide together who would bake.',
    { ...EN, audio:'Furthermore, a school café would teach us to work together. We would have to listen to each other, because nobody can do everything alone. That is useful in all kinds of jobs.' })
];

/* ---------- Del 2: Debate ---------- */
const D1 = [
  V('Välj rätt förklaring.', 'Vad betyder ”motion” i en debatt?', 'Påståendet som lagen debatterar',
    [['Tiden som varje talare får för sitt tal','Tiden är också viktig. Men vad är det lagen är för eller emot?'],['Lagets sista tal','Det kallas ”closing speech”. Vad är det lagen är för eller emot?']],
    ['Vad behöver båda lagen veta innan de kan förbereda sig?','En motion börjar ofta med ”This house believes that …”.'],
    'Motion är påståendet, till exempel: This house believes that books are better than films. Ett lag är för och ett är emot.'),
  V('Välj den som är emot.', 'Motion: ‘This house believes that every school should have a garden.’ Who is against the motion?', 'Omar: Who will water it when the school is closed?',
    [['Sara: We can learn about plants and insects outdoors.','Är det en fördel eller ett problem med trädgården?'],['Elias: It is a calm place to sit.','Tycker Elias att trädgården är bra eller dålig?']],
    ['Vad betyder ”against”?','”Against” betyder ”emot”. Vem pekar på ett problem?'],
    'Omar pekar på ett problem: ingen vattnar när skolan är stängd. Sara och Elias säger fördelar, så de är för.', EN),
  V('Välj det svar som är ett bemötande.', 'The other team says: ‘Books are better than films because you use your imagination.’ Which answer is a rebuttal?', 'They said that books help our imagination, but films can do that too.',
    [['Yes, books are really good for our imagination, and I read one every month.','Säger svaret emot, eller håller det med?'],['You only say that because you have never seen a really good film.','Handlar det om argumentet eller om personen?']],
    ['Vad betyder ”rebuttal”?','Ett bemötande säger först vad det andra laget sa och svarar sedan med ”but”.'],
    '”They said that … but …” visar att du har lyssnat och svarar på just det argumentet.', EN),
  T('Skriv verbet i dåtid.', 'They ___ (say) that films are quicker, but a good book can last for weeks.', 'said', ['they said'],
    [[['sayed','sayd','sade'],'”Say” är oregelbundet, så det får inte -ed. Hur låter dåtidsformen?'],[['say','says'],'Det andra laget har redan talat. Vilken form har verbet i dåtid?'],[['sad','saied','sed'],'Du är nära. Hur stavas ordet? Det har fyra bokstäver.'],[['told'],'”Told” behöver en person efter sig: told us. Vilken är dåtidsformen av ”say”?']],
    ['Är ”say” regelbundet eller oregelbundet?','Verbet böjs på samma sätt som ”pay” – ”paid”.'],
    'Say – said. ”They said that …” är frasen man använder när man ska bemöta det andra laget.'),
  N('Ett argument har en poäng, ett skäl och ett exempel. Vilken rad är exemplet?', 4,
    TEXT('Choose your own seat', ['(1) This house believes that pupils should choose their own seats.','(2) Our first argument is that we work better next to people we know.','(3) The reason is that we dare to ask more questions.','(4) Yesterday I sat next to Sam and asked for help twice.']),
    [[1,'Den raden är motionen, alltså påståendet. Vilken rad berättar om något som har hänt?'],[2,'Den raden är poängen. Vilken rad berättar om något som har hänt?'],[3,'Den raden säger varför. Vilken rad berättar om något som har hänt?']],
    ['Vad är skillnaden mellan ett skäl och ett exempel?','Skälet förklarar varför. Exemplet är en viss händelse eller situation. Titta på tidsord och namn.'],
    'Rad 4 berättar om en viss händelse. Rad 2 är poängen och rad 3 är skälet.'),
  V('Lyssna på talaren och svara på frågan.', 'What is the team’s first argument?', 'We get better when we practise.',
    [['Everyone should learn the piano.','Pianot är ett exempel. Vad ska exemplet visa?'],['Homework should be optional.','Det är motionen. Är laget för eller emot den?']],
    ['Är laget för eller emot motionen?','Lyssna på vad som kommer efter ”Our first argument is that …”.'],
    'Argumentet är ”practice makes us better”. Pianot är bara ett exempel som visar det. ”Optional” betyder ”frivillig”.',
    { ...EN, audio:'Good afternoon. The motion today is that homework should be optional, and our team is against it. Our first argument is that practice makes us better. For example, nobody learns to play the piano in one lesson.' }),
  V('Välj den mening som passar.', 'You are giving the last speech for your team. Which sentence fits best?', 'To sum up, we have given two strong reasons.',
    [['Our first argument is about learning.','”First” betyder ”första”. När i debatten säger man det?'],['Next, our opener will tell you about our two main ideas.','”Opener” är den som inleder. Är debatten i början eller i slutet?']],
    ['Vad gör den som talar sist?','Den sista talaren sammanfattar varför lagets sida är starkast. Vilken fras betyder ”för att sammanfatta”?'],
    'Den som talar sist, ”the closer”, sammanfattar lagets argument. ”To sum up” betyder ”för att sammanfatta”.', EN),
  V('Välj meningen som bryter mot regeln.', 'Rule: ‘Attack the argument, not the person.’ Which sentence breaks the rule?', 'You never understand anything, so sit down.',
    [['That idea does not work in a very small school.','Handlar meningen om idén eller om den som talar?'],['Your example does not prove it.','Är det exemplet eller personen som får kritik?']],
    ['Vad är skillnaden mellan att kritisera en idé och en person?','Fråga efter varje mening: Vad är det som får kritik?'],
    '”You never understand anything” handlar om personen. De andra två säger emot en idé och ett exempel, och det är tillåtet i en debatt.', EN),
  V('Välj det som är bäst att göra.', 'Your team must argue for the motion, but you do not agree with it yourself. What is a good thing to do?', 'Find the best arguments for that side',
    [['Tell the audience that your team is wrong','Vilket lag hjälper du då?'],['Say nothing until the debate is over','Hur kan du hjälpa laget att förbereda sig?']],
    ['Vad tränar man på när man får en sida man inte valt själv?','I en debatt spelar man en roll. Publiken bedömer hur bra laget argumenterar, inte vad du tycker.'],
    'I en debatt kan man få en sida man inte håller med om. Då tränar man på att förstå hur andra tänker.', EN)
];

const D2 = [
  V('Sätt bemötandets delar i rätt ordning.', 'I vilken ordning ska meningarna stå?', 'B – C – A',
    [['C – B – A','Vet publiken vad du svarar på om du börjar med ”But”?'],['B – A – C','”But” ska svara på det som det andra laget sa. Vilken mening ska den då stå direkt efter?']],
    ['Vad måste publiken få höra först?','Säg vad de sa, förklara varför det är svagare och ge sedan ett eget skäl.'],
    'B säger vad det andra laget sa, C visar varför det är svagare och A ger ett eget skäl.',
    { figure:TEXT('A rebuttal in three parts', ['A: We also believe that homework teaches us to plan our time.','B: They said that homework takes all our free time.','C: But twenty minutes a day still leaves time for friends and sport.']) }),
  V('Välj det svar som bemöter argumentet.', 'The other team says: ‘Video games are good because players learn teamwork.’ What is the best answer?', 'That may be true, but many games are for one player.',
    [['That may be true, but the pictures are much better today.','Handlar bilderna om samarbete?'],['That may be true, but board games are older.','Vad har åldern på spelen med samarbete att göra?']],
    ['Vilket skäl ger det andra laget?','Skälet är ”teamwork”, samarbete. Vilket svar handlar också om det?'],
    'Svaret handlar om samma sak som argumentet: i spel för en spelare tränar man inte samarbete. ”That may be true, but …” är en artig början.', EN),
  V('Välj det fullständiga argumentet.', 'Motion: ‘This house believes that pupils should choose their own seats.’ Which argument has a point, a reason and an example?', 'We should choose our seats because friends help each other. In maths, Hiba often explains things to me.',
    [['We should choose our seats because it is the best way. Everybody knows that.','Vad får du veta efter ”because”? Är det ett skäl, eller samma åsikt en gång till?'],['We should choose our seats. In maths I sit by the window, and in English I usually sit close to the door.','Poängen finns, och det finns en situation. Får du veta varför?']],
    ['Kan du hitta svaret på ”why?” och ett exempel som visar det?','Pröva varje svar: Vad är poängen? Varför? Vilket exempel hör ihop med skälet?'],
    'Poäng: välja plats. Skäl: vänner hjälper varandra. Exempel: Hiba förklarar i matematiken. De andra saknar ett skäl.', EN),
  T('Skriv ordet som saknas. Det har åtta bokstäver och börjar på e.', 'You want the other team to show that something is true: ‘Where is the e_______ for that?’', 'evidence', [],
    [[['evidense','evidens','evidance','evedence','evidenc'],'Rätt ord! Titta på stavningen: hur slutar ord som ”difference” och ”silence”?'],[['example','examples'],'Ett exempel kan vara ett belägg. Men räkna bokstäverna. Vilket ord betyder ”belägg”?'],[['proof'],'Betydelsen är nära. Men vilken bokstav ska ordet börja på?']],
    ['Vad behöver man för att visa att något stämmer?','Ordet betyder ”belägg” eller ”bevis”. Det slutar på -ence.'],
    '”Where is the evidence for that?” betyder ”Vilka belägg finns för det?”. Det är en saklig fråga som gäller argumentet, inte personen.'),
  V('Lyssna på Liam och svara på frågan.', 'What is Liam’s answer to the other team?', 'Short trips are mostly spent on the bus.',
    [['Long trips are never tiring for anyone.','Vad säger Liam om den första dagen?'],['The castle was too far away to visit.','Kom klassen fram till slottet? Vad använder Liam exemplet till?']],
    ['Vad sa det andra laget, och vad kommer efter ”but”?','Liam håller med om en liten del och svarar sedan. Vad ska siffrorna om bussen och slottet visa?'],
    'Liam säger att man på en kort resa är på bussen den mesta tiden. Exemplet är fyra timmar på bussen och två timmar vid slottet.',
    { ...EN, audio:'Hello, I’m Liam, and I’m for longer school trips. They said that long trips are tiring. That may be true on the first day, but on a short trip we spend most of the time on the bus. On our last trip we had four hours on the bus and only two hours at the castle.' }),
  V('Välj rätt form av verbet.', 'You explain what your opponents’ idea would lead to: ‘If pupils ___ new seats every day, each lesson would start with a discussion.’', 'chose',
    [['choose','Titta på ”would” i den andra delen. Vilken tidsform har if-satsen då?'],['will choose','”Will” brukar inte stå i if-satsen. Vilken tidsform hör ihop med ”would”?']],
    ['Står det ”will” eller ”would” i den andra delen?','Med ”would” i den andra delen är det något tänkt. Då står verbet efter ”if” i dåtidsform. Choose är oregelbundet.'],
    'If pupils chose …, each lesson would start … Choose – chose – chosen. If-satser passar bra i en debatt när du vill visa en följd.', EN),
  N('Talaren är för motionen. Men en rad hjälper det andra laget. Vilken?', 2,
    TEXT('Starting at nine', ['(1) This house believes that the school day should start at nine.','(2) The day would end later, so there would be less time for sport.','(3) With a later start, pupils could have a calmer morning.','(4) The buses would also be less crowded after eight o’clock.','(5) To sum up, a later start is better for pupils and for traffic.']),
    [[1,'Den raden är motionen, och talaren är för den. Vilken rad visar en nackdel?'],[3,'En lugnare morgon är en fördel. Vilken rad visar en nackdel?'],[4,'Mindre trångt på bussen är en fördel. Vilken rad visar en nackdel?'],[5,'Raden sammanfattar fördelarna. Vilken rad visar en nackdel?']],
    ['Vilka rader säger något bra om en senare start?','Tänk dig att du är i det andra laget. Vilken rad skulle du vilja använda?'],
    'Rad 2 är ett argument emot: mindre tid för idrott. Vill talaren ta upp det måste det också bemötas, till exempel med ”but”.'),
  V('Välj det artiga sättet att säga samma sak.', 'Make this polite: ‘That’s a stupid argument.’', 'I’m not convinced by that argument.',
    [['That argument is really awful.','Har tonen blivit vänligare?'],['I’m convinced that you can’t argue at all.','Handlar det om argumentet eller om personen?']],
    ['Hur kan du säga emot utan att såra?','”Convinced” betyder ”övertygad”. Vilken mening säger att argumentet inte räckte, utan att döma någon?'],
    '”I’m not convinced by that argument” betyder ”Jag är inte övertygad av det argumentet”. Du säger emot, men tonen är saklig.', EN),
  V('Läs replikerna och svara på frågan.', 'What does Team A do that Team B does not do?', 'It answers the other side’s argument.',
    [['It says that it is for the motion.','Vad tycker Team B? Är det någon skillnad mellan lagen där?'],['It tells a story about its own pet.','Berättar Team A om ett eget djur? Titta på vad som kommer efter ”But”.']],
    ['Båda lagen är för motionen. Vad är det för skillnad på replikerna?','Titta på hur Team A börjar. Vems ord upprepar laget, och vad gör det sedan?'],
    'Team A säger vad motståndarna sa (mycket arbete) och svarar med en lösning (dela på arbetet). Team B säger bara vad de vill.',
    { ...EN, figure:TEXT('A class pet? Two teams for the motion', ['Team A: They said that a class pet is a lot of work. But if we shared the work, each pupil would only help twice a month.','Team B: We really want a class pet. Rabbits are lovely, and we think that everyone would be happy with one.']) })
];

const D3 = [
  V('Välj den strategi som svaret använder.', 'Argument: ‘Pupils should decide everything about their school trip.’\nAnswer: ‘That would mean that nobody knows who has booked the bus.’\nWhich strategy does the answer use?', 'Show a consequence',
    [['Question the evidence','Frågar svaret hur någon vet något?'],['Agree in part','Håller svaret med, eller pekar det på ett problem?']],
    ['Vad gör svaret: frågar det, håller det med eller visar det vad som skulle hända?','Titta på ”That would mean that …”. Vad betyder det på svenska?'],
    '”That would mean that …” betyder ”Det skulle innebära att …”. Svaret visar en följd, ”a consequence”, av förslaget.', EN),
  V('Välj det bästa ”even if”-svaret.', 'The other team says: ‘Films are better than books because they are quicker.’ Which answer works best?', 'Even if films are quicker, a slow story can be a better one.',
    [['Even if films are quicker, I watched a long one on Friday.','Berättelsen är sann, men visar den att böcker är bättre?'],['Even if films are slower, you can always finish a book much faster.','Vad sa det andra laget: är filmer snabbare eller långsammare?']],
    ['Vad gör ”even if”: säger det emot allt, eller går det med på en del?','Med ”even if”, ”även om”, låter du argumentet vara sant och visar varför din sida ändå är starkare.'],
    'Svaret går med på att filmer är snabbare men visar att snabbt inte är samma sak som bra. Då tappar argumentet sin kraft.', EN),
  V('Välj svaret som ifrågasätter belägget.', 'The other team says: ‘Everybody at this school wants a garden.’ Which answer questions the evidence?', 'How do you know? Have you asked every pupil?',
    [['A garden takes a lot of space.','Det pekar på ett problem med trädgården. Vilket svar undrar om påståendet stämmer?'],['Even if they do, nobody has time to look after it.','Det svaret låter påståendet vara sant. Vilket svar undrar om det stämmer?']],
    ['Vilket ord i påståendet är svagt?','”Everybody” är ett stort ord. Hur skulle man kunna kontrollera om det stämmer?'],
    '”Everybody” kräver starka belägg. Frågan visar att det andra laget kanske inte har några. De andra två svaren är också bemötanden, men med andra strategier.', EN),
  V('Lyssna på Amira och svara på frågan.', 'What is wrong with the other team’s example, according to Amira?', 'It does not fit their argument.',
    [['Nobody knows the game.','Säger Amira något om hur känt spelet är?'],['It shows that teamwork is boring.','Vad tycker Amira om samarbete? Lyssna på vad exemplet handlar om.']],
    ['Vad ville det andra laget visa med sitt exempel?','Argumentet handlar om ”teamwork”. Hur många spelar spelet i exemplet?'],
    'Argumentet var att spel tränar samarbete, men exemplet var ett spel för en person. Exemplet stöder alltså inte argumentet.',
    { ...EN, audio:'Hello, I’m Amira, and I’m against the motion. They said that video games teach teamwork. That’s a good point, and we agree that some games do. But listen to their example again. It was a racing game for one player. Who is the team in that game?' }),
  N('Talet är lagets avslutning. En rad hör hemma tidigare i debatten. Vilken?', 3,
    TEXT('A closing speech', ['(1) To sum up, we believe that homework should be optional.','(2) We have shown that pupils need time to rest.','(3) Another argument is that teachers would have less to mark.','(4) We have also shown that you learn more when you can choose.','(5) They said that nobody would practise, but we have answered that.']),
    [[1,'Att upprepa lagets åsikt är just vad man gör i slutet. Vilken rad kommer med något nytt?'],[2,'”We have shown” visar att argumentet redan är sagt. Vilken rad kommer med något nytt?'],[4,'”We have also shown” visar att argumentet redan är sagt. Vilken rad kommer med något nytt?'],[5,'Raden påminner om ett bemötande som redan är gjort. Vilken rad kommer med något nytt?']],
    ['Vad ska ett avslutande tal göra, och vad ska det inte göra?','Titta på verben: vilka rader pekar tillbaka på det som redan är sagt?'],
    'Rad 3 är ett nytt argument. Det andra laget kan inte svara på det om det kommer sist, så det ska komma tidigare. ”Mark” betyder här ”rätta”.'),
  V('Välj lagets starkaste argument.', 'You love reading, but your team must argue that films are better than books. Which argument is strongest for your side?', 'A whole class can share a film in one evening.',
    [['Both films and books can be good.','Vilken sida hjälper det argumentet?'],['Many good films are based on books that are even better.','Vilket lag skulle bli glad över det argumentet?']],
    ['Vilken sida ska du argumentera för, vad du än tycker själv?','Pröva varje argument: hjälper det filmerna, böckerna eller ingen av dem?'],
    'Argumentet visar en fördel som filmer har: många kan uppleva dem tillsammans på kort tid. De andra hjälper ingen sida eller motståndarna.', EN),
  T('Skriv verbet i rätt form.', 'You show a consequence: ‘If every class ___ (have) a pet, somebody would need to feed it in the holidays.’', 'had', [],
    [[['has','have'],'Titta på ”would” i den andra delen. Vilken tidsform har if-satsen då?'],[['would have','will have'],'”Would” hör till den andra delen. Vilken form har verbet efter ”if”?'],[['haved','hade'],'”Have” är oregelbundet. Vilken är dåtidsformen?']],
    ['Har alla klasser ett djur, eller är det något tänkt?','Den andra delen har ”would”. Då står verbet efter ”if” i dåtidsform.'],
    'If every class had a pet, somebody would need to feed it. If + dåtidsform, sedan ”would” + grundform. Så visar du en följd av det andra lagets förslag.'),
  V('Läs replikerna och svara på frågan.', 'Vad är problemet med svaret från Elias?', 'Noah har inte sagt det som Elias svarar på.',
    [['Elias frågar efter belägg i stället för att svara.','Vad frågar Elias om: hur Noah vet något, eller vad Noah vill?'],['Elias håller med Noah om allt.','Vad tycker Elias om förslaget? Titta på den sista meningen.']],
    ['Vad är det Noah föreslår?','Jämför orden: vad säger Noah om matematik, och vad säger Elias att Noah vill?'],
    'Noah vill att alla lär sig laga mat men säger inget om att ta bort matematiken. Elias förstorar förslaget och svarar på något annat. Ett rättvist bemötande svarar på det som verkligen sades.',
    { figure:TEXT('Motion: This house believes that every pupil should learn to cook at school', ['Noah: You need to eat every day of your life. That is why everyone should learn to cook a few simple meals at school.','Elias: So you want us to stop learning maths and just make soup all day? That would be a terrible school.']) }),
  V('Välj det bemötande som ska få högst poäng.', 'The other team says: ‘We need a longer lunch break because the queue is so long.’ Which rebuttal is the strongest?', 'Two queues would solve that, and the day would not get longer.',
    [['The queue is long, but the food is usually really good on Fridays.','Vad har maten på fredagar med rastens längd att göra?'],['Everyone has to wait sometimes, so stop complaining.','Tar svaret problemet på allvar? Får du en lösning eller ett skäl?']],
    ['Vad är det egentliga problemet i argumentet: tiden eller kön?','Ett starkt bemötande kan visa att problemet går att lösa på ett annat sätt, och ge ett eget skäl.'],
    'Svaret tar kön på allvar, visar en annan lösning och ger ett eget skäl: skoldagen blir inte längre. Då behövs inte förslaget.', EN)
];

/* ---------- Ny del: Find facts and improve your text (engelska-ak9-find-facts-improve-text) ---------- */
/* Uppgifterna om guldfiskar är kontrollerade hos BBC Wildlife (discoverwildlife.com) och Live Science, december 2026.
   Affären, tidningen och personerna är påhittade. */
const KALLOR = TEXT('Do goldfish forget everything?', [
  'A. Bubbles Pet Shop, website: Goldfish forget everything after three seconds, so they are never bored. A small bowl is all they need. Buy one today! (No name. No date.)',
  'B. Young Science, magazine, May 2026, by Nora Field, science writer: Many people believe that goldfish only remember for three seconds. Scientists have shown that this is wrong. At the University of Plymouth, goldfish learned to push a lever to get food. When the lever only worked for one hour a day, the fish learned when to come. Goldfish can remember things for at least three months.',
  'C. A comment online by fishfan09: my cousin’s goldfish swims into the same plant every day. so of course they have no memory!!']);
const KL = 'Läs källorna och svara på frågan.', BRA = 'Välj det som gör texten bättre.';

const FI1 = [
  V(KL, 'Which source gives the name of the writer?', 'Source B',
    [['Source A','Leta efter ett namn på en person. Vad står i parentesen sist?'],['Source C','Är ”fishfan09” ett riktigt namn?']],
    ['Leta efter ordet ”by”.','Nora Field är ett namn. I vilken källa står det?'],
    'I källa B står det att Nora Field har skrivit. Då går det att ta reda på mer om personen.', { ...EN, figure:KALLOR }),
  V(KL, 'Why did the pet shop write its text?', 'To sell goldfish',
    [['To explain an experiment','I vilken källa berättar någon om ett försök?'],['To ask a question','Finns det något frågetecken i källa A?']],
    ['Läs sista meningen i källa A.','”Buy one today!” Vad vill affären?'],
    'Affären vill sälja. Då kan det vara bra att kontrollera det som står.', { ...EN, figure:KALLOR }),
  V('Välj det bästa sökordet.', 'You want to know how long goldfish remember. What do you search for?', 'goldfish memory',
    [['nice small fish','Hur många sidor om fiskar finns det? Hur kan du göra sökningen smalare?'],['animals at home','Det är ännu bredare. Vilket djur och vad om det?']],
    ['Ta med både djuret och det du undrar över.','Två viktiga ord räcker.'],
    '”Goldfish memory” har med både djuret och det du undrar över.', EN),
  T('Skriv ordet som saknas.', '___ to Nora Field, goldfish can remember for months.', 'According', ['according'],
    [[['thanks'],'”Thanks to” betyder ”tack vare”. Vad säger man för ”enligt”?'],[['because'],'”Because” betyder ”eftersom”. Vad betyder ”enligt”?']],
    ['På svenska: Enligt Nora Field …','Ordet börjar på A och följs av ”to”.'],
    '”According to” betyder ”enligt”. Så visar du varifrån uppgiften kommer.'),
  V('Välj rätt form av verbet.', 'Many people ___ that goldfish forget everything.', 'say',
    [['says','”People” är många. Hur ser verbet ut efter ”they”?'],['saying','Då saknas ett hjälpverb. Pröva med ”they” i stället för ”people”.']],
    ['Byt ut ”many people” mot ”they”.','They say eller they says?'],
    '”People” är flera personer: ”many people say”.', EN),
  V(BRA, 'The fish pushed a thing. Which word is more exact than ”thing”?', 'lever',
    [['stuff','Blir det tydligare vad fisken tryckte på?'],['something','Vet läsaren mer nu? Titta i källa B.']],
    ['Leta i källa B efter vad fisken tryckte på.','Ordet betyder spak.'],
    '”Lever” betyder spak. Exakta ord gör texten tydligare.', { ...EN, figure:KALLOR }),
  V('Välj det svar som passar bäst.', 'What is a draft?', 'A text that isn’t finished yet',
    [['A text that somebody else has written','Vems text är ett utkast? Vad gör man med det sedan?'],['A list of sources','Det kan stå i slutet av en text. Vad heter den första versionen?']],
    ['På svenska heter det utkast.','Vad gör man med ett utkast innan man lämnar in?'],
    '”Draft” betyder utkast. Det ska ändras och bli bättre.', EN),
  V(BRA, 'The story is wrong. Which sentence gives a reason?', 'The story is wrong because goldfish can remember for months.',
    [['The story is wrong and I really don’t like it when I hear it.','Får läsaren veta varför den är fel?'],['The story is very, very wrong.','Blir det ett skäl om man säger det starkare?']],
    ['Vilket ord visar ett skäl?','Leta efter ”because”.'],
    'Efter ”because” kommer skälet. Då förstår läsaren varför.', EN),
  V('Lyssna och svara på frågan.', 'Where did Kai find the facts?', 'In a science magazine',
    [['On a pet shop website','Lyssna efter vad Kai säger om affären. Använde Kai den?'],['From a friend','Säger Kai något om en vän? Lyssna efter ”I found”.']],
    ['Lyssna efter ”I found a better one”.','Det är något man läser.'],
    'Kai säger: ”I found a better one in a science magazine.”', { ...EN, audio:'I’m writing about goldfish. First I looked at a pet shop website, but there was no name on it. Then I found a better one in a science magazine. It had a writer and a date.' })
];

const FI2 = [
  V(KL, 'Why is source C not enough?', 'It is only about one single fish.',
    [['It was written a long time ago.','Finns det något datum i källa C?'],['It is written in English.','Är språket problemet? Vad bygger påståendet på?']],
    ['Hur många fiskar handlar det om?','Kan man veta något om alla guldfiskar av det?'],
    'En fisk räcker inte för att säga något om alla. Personen berättar inte heller hur man kan veta det.', { ...EN, figure:KALLOR }),
  V('Välj den mening som bäst använder källan.', 'Which sentence uses source B in your own words?', 'Nora Field writes that goldfish learned what time they could get food.',
    [['When the lever only worked for one hour a day, the fish learned when to come.','Jämför med källa B ord för ord. Vems mening är det?'],['Goldfish are clever, everybody knows that.','Står det vem som säger det? Finns det i källan?']],
    ['Egna ord och källans namn: båda ska finnas med.','Vilken mening är inte avskriven men berättar samma sak?'],
    'Meningen säger samma sak med nya ord och berättar vem som har skrivit.', { ...EN, figure:KALLOR }),
  V('Välj ordningen som brukar fungera bäst.', 'You have finished your first draft. What do you do first?', 'Check if anything is missing',
    [['Correct the spelling','Kanske stryker du meningen sedan. Vad är bäst att börja med?'],['Choose a nice font','Hjälper det läsaren att förstå vad du menar?']],
    ['Tänk på läsaren: Vad saknas? Vad är onödigt?','Stavningen kommer sist.'],
    'Börja med innehållet och ordningen. Rätta stavningen sist, när du vet vilka meningar som blir kvar.', EN),
  V(BRA, '”There was a test. The fish learned to push a thing.” What does the reader need most?', 'Who did the test, and where',
    [['A longer word for ”fish”','Blir det tydligare vad som hände?'],['An exclamation mark','Får läsaren veta mer då?']],
    ['Vad skulle du själv undra?','Vem? Var? Hur?'],
    'Läsaren vill veta vem som gjorde försöket och var. Då går det också att kontrollera.', EN),
  T('Skriv ett ord som binder ihop meningarna.', 'Many people believe the story, ___ it is wrong.', 'but', ['although','though','yet'],
    [[['because'],'”Because” ger ett skäl. Här säger delarna emot varandra. Vilket ord passar då?'],[['and'],'Det går, men vilket ord visar att delarna säger emot varandra?'],[['so'],'”So” visar en följd. Vilket ord betyder ”men”?']],
    ['De två delarna säger emot varandra.','Vilket litet ord betyder ”men”?'],
    '”But” visar att delarna säger emot varandra.'),
  V(BRA, 'Which sentence can you take away? 1) The story is wrong. 2) Goldfish can remember for months. 3) So it is wrong.', 'Sentence 3, because it repeats sentence 1',
    [['Sentence 2, because it has a fact','Vad händer med texten om faktan försvinner?'],['Sentence 1, because it comes first','Vad skulle läsaren undra om den saknades?']],
    ['Vilka två meningar säger samma sak?','Behåll den som gör mest nytta.'],
    'Mening 3 upprepar mening 1. Mening 2 ger skälet och behövs.', EN),
  V('Välj den bästa sökningen.', 'You want to check the experiment in source B. What do you search for?', 'goldfish lever experiment University of Plymouth',
    [['are goldfish clever yes or no','Vilka svar får du då: fakta eller åsikter?'],['Plymouth city England map and hotels','Vad finns det mer i Plymouth? Vilka ord gör sökningen smalare?']],
    ['Ta med det som är särskilt för försöket.','Djuret, spaken och platsen.'],
    'Sökningen innehåller djuret, försöket och platsen. Då leder den dig fram till försöket.', EN),
  V('Välj den mening som är rätt.', 'Which sentence is correct?', 'In my opinion, a bowl is too small.',
    [['According to me, a bowl is too small.','”According to” använder man om andra. Hur säger man det om sig själv?'],['After my opinion, a bowl is too small.','Det låter som svenskans ”efter”. Vilket litet ord börjar uttrycket med?']],
    ['Det är en egen åsikt. Hur börjar man då?','In my …'],
    '”In my opinion” använder du om dina egna åsikter. ”According to” använder du om andra.', EN),
  V('Lyssna och svara på frågan.', 'What did Robin change first?', 'The order of the text',
    [['The spelling mistakes','Lyssna efter när Robin rättade stavningen.'],['The title','Säger Robin något om rubriken?']],
    ['Lyssna efter ”First”.','Robin flyttade något till början.'],
    'Robin säger: ”First I moved the most important paragraph to the beginning.”', { ...EN, audio:'My first draft was a bit confusing. First I moved the most important paragraph to the beginning. Then I added a source. At the very end I checked my spelling.' })
];

const FI3 = [
  V(KL, 'Source B looks good. What is the best way to check it?', 'Look for the same facts in another independent source',
    [['Count how many people have shared it','Blir något sant för att många delar det?'],['See if it is the first result in the search','Vad kan göra att en sida hamnar först?']],
    ['Vad gör man om man vill vara helt säker?','En källa till som inte bygger på den första.'],
    'När två källor som är oberoende av varandra säger samma sak blir uppgiften säkrare.', { ...EN, figure:KALLOR }),
  V(KL, 'How does the story about three seconds help the pet shop?', 'It makes a small bowl seem good enough.',
    [['It shows that the shop knows about science.','Berättar affären hur den vet?'],['It makes goldfish seem difficult to look after.','Vill affären att det ska verka svårt?']],
    ['Vad säljer affären, och vad säger den om skålen?','Om fisken glömmer allt, blir den då uttråkad?'],
    'Om fisken glömmer allt verkar en liten skål räcka. Affären tjänar på att folk tror det.', { ...EN, figure:KALLOR }),
  V('Välj den försiktigaste och mest korrekta meningen.', 'Which sentence fits source B best?', 'Goldfish can remember things for three months or more.',
    [['Goldfish remember everything for three months.','Står det ”everything” i källan?'],['Goldfish forget everything after three months.','Vad betyder ”at least”? Säger källan att minnet tar slut då?']],
    ['Vad betyder ”at least”?','Se upp med ordet ”everything”.'],
    '”At least” betyder ”minst”. Källan säger inte att de minns allt, eller att de glömmer efter tre månader.', { ...EN, figure:KALLOR }),
  V('Välj det svar som passar bäst.', 'A pupil changes two words in a sentence from a magazine and doesn’t say where it comes from. What is the problem?', 'It is still the writer’s sentence.',
    [['The sentence has too few words.','Handlar problemet om längden?'],['Magazines can never be used in school.','Får man använda en tidning om man säger det?']],
    ['Vems tanke och meningsbyggnad är det?','Vad behöver man berätta för läsaren?'],
    'Att byta två ord räcker inte. Skriv med egna ord och berätta vem som har skrivit. Annars är det plagiat, på engelska ”plagiarism”.', EN),
  V('Välj ändringen som hjälper läsaren mest.', '”It was good.” The text is about the experiment. Which change is best?', 'The experiment showed that fish can learn a time.',
    [['It was very good, and I mean really good.','Får läsaren veta vad som var bra?'],['It was good, great and fantastic.','Blir det tydligare med fler ord som betyder samma sak?']],
    ['Vad är ”it”? Vad visade det?','Byt ut allmänna ord mot exakta.'],
    'Nu får läsaren veta vad ”it” är och vad försöket visade.', EN),
  T('Skriv ordet som saknas.', 'First you revise the content. At the end you ___ the text to find small spelling mistakes. (p…)', 'proofread', ['proof-read','proof read'],
    [[['print'],'Det kan du göra sedan. Vad heter det att läsa för att hitta små fel?'],[['write'],'Texten är redan skriven. Vad gör du allra sist?']],
    ['På svenska heter det korrekturläsa.','Ordet består av ”proof” och något du gör med en bok.'],
    '”Proofread” betyder korrekturläsa, alltså att leta efter små fel sist.'),
  V('Välj den mening som passar mottagaren.', 'You write for ten-year-olds. Which sentence is best?', 'The fish pushed a small stick, called a lever, to get food.',
    [['The subjects operated a lever and received a food reward.','Vilka ord kan vara svåra för en tioåring?'],['The fish did stuff and got things.','Förstår en tioåring vad som hände?']],
    ['Tioåringen ska förstå, och uppgiften ska vara exakt.','Leta efter meningen som förklarar ett svårt ord.'],
    'Meningen är enkel, exakt och förklarar ordet ”lever”.', EN),
  V('Välj den bästa förklaringen till en ändring.', 'Which comment shows that the writer thought about the reader?', 'I added an example to help the reader understand.',
    [['I changed the text, because my teacher told me to.','Vad blev bättre för den som läser?'],['I made the text longer, because long texts are better.','Är en längre text alltid tydligare?']],
    ['Vad blev bättre, och för vem?','Leta efter ”the reader”.'],
    'En bra förklaring säger vad som ändrades och hur det hjälper läsaren.', EN),
  V('Lyssna och svara på frågan.', 'What is the problem with Mira’s sources?', 'They all come from the same place.',
    [['They are too old.','Säger Mira något om hur gamla de är?'],['They say completely different things.','Lyssna efter ”the same thing”. Sa sidorna olika saker?']],
    ['Lyssna efter vad Mira upptäckte sist.','Tre sidor, men hur många källor egentligen?'],
    'De tre sidorna hade kopierat samma text. Då är det egentligen bara en källa.', { ...EN, audio:'I found three websites, and they all said the same thing. Great, I thought. But then I looked more closely. All three had copied the text from one single blog. So I really had only one source.' })
];

omrade({
  arskurs:9, amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak9-argumentative-writing', spar:1, uppgift:W1[1] },
    { del:'engelska-ak9-debate', spar:1, uppgift:D1[1] },
    { del:'engelska-ak9-find-facts-improve-text', spar:1, uppgift:FI1[2] },
    { del:'engelska-ak9-argumentative-writing', spar:2, uppgift:W2[0] },
    { del:'engelska-ak9-debate', spar:2, uppgift:D2[1] },
    { del:'engelska-ak9-find-facts-improve-text', spar:2, uppgift:FI2[7] },
    { del:'engelska-ak9-argumentative-writing', spar:3, uppgift:W3[6] },
    { del:'engelska-ak9-debate', spar:3, uppgift:D3[2] }
  ],
  delar:{
    'engelska-ak9-argumentative-writing': {
      titel:'Argumentative writing',
      forklaring:[
        'En argumenterande text börjar med en [[tes|thesis]]: det du vill övertyga läsaren om. Den går att säga emot, till exempel: Our school should have a garden.',
        'Varje stycke i mitten har ett argument. Börja med en [[topic sentence]] som säger poängen. Förklara den sedan och ge ett exempel: point – explain – example.',
        'Ta också upp ett [[motargument|counterargument]] och svara på det. Svaret kallas [[rebuttal]]: Some people argue that … But … Avsluta med en [[conclusion]] som går tillbaka till tesen.',
        '[[Sambandsord|linking words]] visar vägen: Firstly, Furthermore (dessutom), However (däremot), Therefore (därför), For example, In conclusion. Vill du visa vad ett förslag skulle leda till? Använd if + dåtidsform och would: If the school opened later, we would be less tired.'
      ],
      exempel:{ titel:'Exempel: Från tes till avslutning', steg:[
        'Tes: Every school should have a music room that is open at lunch.',
        'Poäng: Firstly, music helps us relax.',
        'Förklaring: When we play or listen, we forget about tests for a while.',
        'Exempel: For example, my friends and I play the drums on Fridays, and we always come back happy.',
        'Motargument och bemötande: Some people argue that music is noisy. But if the door were closed, nobody would hear it.',
        'Avslutning: In conclusion, an open music room would give us better breaks.' ] },
      ord:{
        'thesis':'Thesis betyder tes: det du vill övertyga läsaren om.',
        'topic sentence':'Styckets första mening. Den säger vilken poäng stycket handlar om.',
        'counterargument':'Counterargument betyder motargument: vad någon som inte håller med dig skulle säga.',
        'rebuttal':'Rebuttal betyder bemötande: ditt svar på motargumentet.',
        'conclusion':'Conclusion är avslutningen. Den sammanfattar och går tillbaka till tesen.',
        'linking words':'Linking words är sambandsord. De visar hur meningar och stycken hänger ihop.'
      },
      antal:8,
      spar:{ 1:W1, 2:W2, 3:W3 },
      skriv:{ lang:'en',
        uppgift:'Skriv en kort argumenterande text på engelska, 80–150 ord: Should pupils be allowed to use their phones during breaks?\n\nDu väljer själv om du är för eller emot. Dela in texten i stycken: tes, två argument, motargument med bemötande och avslutning.',
        checklista:['Min tes står tydligt i början.','Jag har två argument som börjar med sambandsord, till exempel Firstly och Furthermore.','Minst ett argument har poäng, förklaring och exempel.','Jag tar upp ett motargument och bemöter det, till exempel Some people argue that … But …','Avslutningen går tillbaka till tesen, till exempel med In conclusion.'],
        exempel:'I believe that pupils should … during breaks. Firstly, …',
        modell:{
          1:'I believe that pupils should be allowed to use their phones during breaks.\n\nFirstly, phones help us plan our day. We can write to friends and family quickly. For example, I often write to my brother about football training.\n\nFurthermore, music on a phone helps us relax. After a break with music, it is easier to listen in class.\n\nSome people argue that nobody talks when everyone has a phone. But many of us look at funny pictures together and laugh.\n\nIn conclusion, phones can make our breaks better.',
          2:'Breaks are short, and we should use them well. In my opinion, pupils should not use their phones during breaks.\n\nFirstly, we talk more when the phones are away. It is easier to start a conversation when people look up. For example, we had no phones on our last class trip, and I got to know two new people.\n\nFurthermore, our eyes and thoughts need a rest from screens. We already use computers in many lessons.\n\nHowever, some people argue that pupils need their phones to contact their families. That is important, but they could borrow a phone at the school office.\n\nIn conclusion, breaks without phones would give us more friends and more rest.',
          3:'Rules work best when people understand them. That is why I believe that pupils should be allowed to use their phones during breaks, but not in every place.\n\nFirstly, we need to practise making good choices. If phones were always locked away, we would never learn to put them down ourselves. For example, my friends and I have agreed to leave our phones in our bags at lunch, and it works.\n\nFurthermore, some pupils use their breaks to read the news or practise a language.\n\nHowever, some people argue that phones make breaks lonely. Although that can happen, a total ban is not the only answer. The canteen could be free from phones, so that there is always a place to talk.\n\nIn conclusion, phones should be allowed during breaks, together with clear rules. Then we would learn both freedom and responsibility.' } }
    },
    'engelska-ak9-debate': {
      titel:'Debate',
      forklaring:[
        'I en debatt argumenterar två lag [[för och emot|for and against]] en [[motion]]: This house believes that … Du kan få en sida som du inte själv håller med om. Då tränar du på att se saken från ett annat håll.',
        'Ett bra argument har en poäng, ett skäl och ett exempel: Our first argument is that … because … For example, …',
        'Att [[bemöta|rebut]] är att säga vad det andra laget sa, visa varför det är svagare och ge ett eget skäl: They said that … but … Du kan fråga efter [[belägg|evidence]], visa en följd (That would mean …) eller gå med på en del (Even if that is true, …).',
        'Säg emot argumentet, aldrig personen. [[Artig oenighet|polite disagreement]] låter så här: That may be true, but … eller I’m not convinced by that argument.'
      ],
      exempel:{ titel:'Exempel: Bemöt ett argument', steg:[
        'Motion: This house believes that the summer holiday should be shorter.',
        'Det andra laget säger: Pupils forget a lot during a long holiday.',
        'Säg vad de sa: They said that pupils forget a lot during a long holiday, …',
        'Visa varför det är svagare: … but we could repeat the most important things in August.',
        'Ge ett eget skäl: Furthermore, a long holiday gives everyone real rest.' ] },
      ord:{
        'for and against':'For betyder för och against betyder emot. Ett lag är för motionen och ett är emot.',
        'motion':'Motion är påståendet som lagen debatterar. Det börjar ofta med ”This house believes that …”.',
        'rebut':'Rebut betyder bemöta: svara på det andra lagets argument. Själva svaret heter rebuttal.',
        'evidence':'Evidence betyder belägg: fakta eller exempel som visar att något stämmer.',
        'polite disagreement':'Artig oenighet: att säga emot på ett vänligt och sakligt sätt.'
      },
      antal:8,
      spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ lang:'en',
        uppgift:'Skriv ett kort debattal på engelska, 7–10 meningar. Välj om du är för eller emot motionen.\n\nMotion: This house believes that pupils should run their school for one week.\n\nHitta själv på något som det andra laget kan ha sagt, och bemöt det. Läs sedan talet högt för dig själv.',
        checklista:['Jag har skrivit 7–10 meningar och säger tydligt vilken sida jag är på.','Mitt argument har ett skäl och ett exempel.','Jag har minst en if-sats med dåtidsform och would, till exempel If we ran the school, we would …','Jag bemöter det andra laget med They said that … but …, och jag kritiserar argumentet, inte personen.','Jag avslutar med att sammanfatta, till exempel med To sum up.'],
        exempel:'Our team is for / against the motion. Our first argument is that …',
        modell:{
          1:'Our team is for the motion. Our first argument is that pupils would learn a lot because they would have to solve real problems. If we ran the school for a week, we would plan the days ourselves. For example, one group could make the timetable. They said that nobody would work, but we would work harder with our own plan. To sum up, one week would teach us to take responsibility. Thank you for listening.',
          2:'Good morning, everyone. Our team is against the motion. Our first argument is that one week is too short, because it takes time to learn how a school works. If pupils ran the school, they would spend the first days just finding out who does what. For example, somebody has to order food for the canteen long before Monday. They said that pupils have fresh ideas, and that is true, but we can share our ideas in the pupil council all year. Furthermore, our teachers know how to plan lessons for everyone. To sum up, pupils should have a voice every week, not all the power for one week. Thank you for listening.',
          3:'Who knows best what a school day feels like? We believe that pupils do, and that is why our team is for the motion. Our first argument is that we would understand each other better, because pupils and teachers would change places. If I were the head teacher for a week, I would soon see how many decisions there are in one day. For example, I would have to choose between a new football goal and new books for the library. They said that the week would be chaos, but where is the evidence for that? Even if some things went wrong, we would learn from our mistakes. To sum up, one week is short enough to be safe and long enough to teach us something. Thank you for listening.' } }
    },
'engelska-ak9-find-facts-improve-text': {
  titel:'Find facts and improve your text',
  forklaring:[
    'Sök med två till fyra viktiga ord: goldfish memory experiment. Den första träffen är inte alltid bäst. Ställ tre frågor till varje [[källa|source]]: Who wrote it? Why? How do they know?',
    'Skriv med egna ord och berätta var uppgiften kommer ifrån: ”According to Nora Field …” ([[enligt|according to]]). Om dina egna åsikter skriver du In my opinion.',
    'Det första [[utkastet|draft]] ska alltid ändras. Börja med innehållet: Vad saknas? Vad upprepas? Kommer allt i rätt ordning?',
    'Arbeta sedan med meningarna: byt ut thing och good mot exakta ord och bind ihop med because, but och so. Rätta stavningen sist. Det kallas att [[proofread]].'
  ],
  exempel:{ titel:'Exempel: Från utkast till bättre text', steg:[
    'Utkast: ”Octopuses are clever. They can do things. It is good.”',
    'Innehåll: Vad kan de göra? Hur vet vi det? Läsaren behöver ett exempel och en källa.',
    'Ett exempel från en källa: Bläckfiskar har öppnat burkar för att få mat.',
    'Ny text: ”Octopuses are clever. According to an article about sea animals, they can open jars to get food.”',
    'Sist: Stavning och verb. Octopuses är flera, så det heter they can och octopuses are.'] },
  ord:{
    'source':'Källa: platsen där du har hittat en uppgift.',
    'according to':'Enligt. Används om andra, inte om dig själv.',
    'draft':'Utkast: en text som inte är färdig än.',
    'proofread':'Korrekturläsa: att leta efter små fel allra sist.'
  },
  antal:8,
  spar:{ 1:FI1, 2:FI2, 3:FI3 },
  skriv:{ lang:'en',
    uppgift:'Förbättra utkastet. Använd uppgifterna under det och skriv 5–9 meningar på engelska.\n\nUtkast: Goldfish have good memory. Many people says that they only remember for three seconds. It is wrong. There was a test. The fish learned to push a thing. So it is wrong.\n\nUppgifter: Tidningen Young Science skriver att guldfiskar vid University of Plymouth lärde sig att trycka på en spak (lever) för att få mat. De kan minnas saker i minst tre månader. (Tidningen är påhittad, men uppgifterna stämmer.)',
    checklista:['Har du skrivit 5–9 meningar?','Förstår läsaren vad som hände i försöket?','Står det var uppgifterna kommer ifrån?','Har du tagit bort det som upprepas?','Har du rättat verben och stavningen sist?'],
    exempel:'Many people say that …',
    modell:{
      1:'Many people say that goldfish only remember for three seconds. That is wrong. According to Young Science, goldfish learned to push a lever. Then they got food. They can remember for three months or more.',
      2:'Many people say that goldfish only remember for three seconds, but that is wrong. According to the magazine Young Science, goldfish at the University of Plymouth learned to push a lever to get food. A fish without a memory could not learn that. The magazine also writes that goldfish can remember things for at least three months. So your goldfish may know more than you think.',
      3:'Have you heard that goldfish only remember for three seconds? The story is popular, but it isn’t true. According to the magazine Young Science, goldfish at the University of Plymouth learned to push a lever when they wanted food. To do that, they had to remember what the lever was for. The magazine adds that goldfish can remember things for at least three months. Why do so many people still believe the story? Perhaps because it is short, funny and easy to repeat. In my opinion, that is a good reason to check a fact before we share it.'
    }
  }
}
  }
});
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 9) === */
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

/* ---------- Del 1: If sentences ---------- */
const FAKTUM = 'Meningen är ett faktum som alltid gäller. Välj rätt verbform.';
const KANSKE = 'Meningen gäller något som kan hända. Välj rätt verbform.';
const I1 = [
  V(FAKTUM, 'If you heat ice, it ___.', 'melts',
    [['melt','Tiden stämmer. Men vad händer med verbet efter ”it”?'],['melted','Så skriver man om något som är över. Gäller det här bara en gång?']],
    ['Händer det en gång eller varje gång?','Fakta har present simple i båda delarna. Vad får verbet för ändelse efter he, she och it?'],
    'Is smälter alltid när den blir varm. Då har båda delarna present simple: ”If you heat ice, it melts.”', EN),
  V(KANSKE, 'If it rains tomorrow, we ___ at home.', 'will stay',
    [['stayed','Så skriver man om något som är över. När kan det här hända?'],['would stay','”Would” hör ihop med ”rained”, när något bara är tänkt. Vilken form står efter ”if” här?']],
    ['Vilket ord visar när det kan hända?','If-delen har presens: ”rains”. Den andra delen handlar om framtiden. Vilket ord visar det?'],
    'När något kan hända skriver man if + present simple och sedan will: ”If it rains, we will stay at home.”', EN),
  V('Välj den del som passar ihop med början.', 'If you mix blue and yellow paint, …', '… you get green.',
    [['… you got green.','Det handlar om färger, och det är rätt. Men gäller det bara förr i tiden?'],['… you will be late.','Verbformen kan stå i den andra delen. Men vad har färg med tid att göra?']],
    ['Vad blir det av de två färgerna?','Det är ett faktum. Vilken tidsform har ”mix”, och vilken form behövs då i den andra delen?'],
    'Blått och gult blir grönt varje gång. Därför är det present simple i båda delarna: mix, get.', EN),
  T('Något kan hända i framtiden. Skriv ”will” och verbet i parentesen.', 'If we miss the last bus, we ___ (be) very late.', 'will be', ['we will be','we’ll be','’ll be'],
    [[['will are','will is','will am'],'”Will” är rätt. Men efter ”will” står verbet i grundform. Vad är grundformen av are och is?'],[['are','be'],'Vad saknas för att visa framtid?'],[['would be'],'”Would” passar när något bara är tänkt. Vilken form har ”miss”?'],[['will'],'Du är nära! Vad är det de blir? Titta på verbet i parentesen.']],
    ['Har de missat bussen än, eller är det något som kan hända?','Efter ”will” står verbet alltid i grundform, precis som i parentesen.'],
    'If + present simple (miss) och sedan will + verbets grundform: ”we will be very late”. Kortform: ”we’ll be”.'),
  V('Välj den mening som är rätt.', 'Which sentence about an umbrella is correct?', 'If it rains, I’ll take an umbrella.',
    [['If it will rain, I’ll take an umbrella.','Hur många ”will” finns i meningen? I vilken del ska det stå?'],['If it rain, I’ll take an umbrella.','”Will” står på rätt plats. Men vad händer med verbet efter ”it”?']],
    ['Vilket verb står i if-delen, och vilken form har det?','I if-delen används presens, även när man menar framtiden. ”Will” står i den andra delen.'],
    '”If it rains, I’ll take an umbrella.” Det blir inget ”will” i if-delen, även om det gäller framtiden.', EN),
  V('Välj rätt förklaring.', 'Vad beskriver meningen?', 'ett faktum som gäller varje gång',
    [['en plan som gäller i morgon','Vilket ord skulle visa framtid? Finns det i meningen?'],['en händelse som är över','Är ”gets” och ”freezes” presens eller dåtid?']],
    ['Vilken tidsform har de två verben?','Present simple i båda delarna. Är det något man bestämmer, eller något som alltid blir så?'],
    'Present simple i båda delarna visar ett faktum: vatten fryser när det blir kallare än noll grader.', { figure:TEXT(null, ['If water gets colder than zero degrees, it freezes.']) }),
  V('Lyssna och svara på frågan.', 'It is still raining at five o’clock. What will Nora and her friend do?', 'play table tennis',
    [['play football','Vad måste hända för att det ska bli så? Har det hänt?'],['do their homework','Nämner Nora läxor? Vilka två saker föreslår Nora?']],
    ['Vilka två möjligheter nämner Nora?','Varje möjlighet börjar med ”If”. Vilken stämmer när regnet inte har slutat?'],
    'Det regnar fortfarande klockan fem. Då gäller den andra möjligheten: ”If it doesn’t stop, we’ll play table tennis.”',
    { ...EN, audio:'Hi, it’s Nora. If the rain stops before four, we’ll play football in the park. If it doesn’t stop, we’ll play table tennis at my house. See you later!' }),
  V('Personen är säker på att komma hem i kväll. Välj ordet som passar.', '___ I get home tonight, I’ll send you the photos. I’m on the bus now.', 'When',
    [['If','Då kanske personen inte kommer hem. Är det osäkert här?'],['Unless','Det betyder ”om inte”. Ska bilderna skickas hemifrån eller inte?']],
    ['Är personen säker eller osäker på att komma hem?','På svenska: ”när” om det säkert händer, ”om” om det kanske händer.'],
    '”When” används när man vet att det händer. ”If” betyder att det kanske händer.', EN),
  V('Välj meningen där kommat står rätt.', 'Where does the comma go?', 'If you are cold, we can close the window.',
    [['If you are cold we can, close the window.','Var slutar den del som börjar med ”If”?'],['If, you are cold we can close the window.','Hör ”If” ihop med orden som kommer direkt efter?']],
    ['Vilka två delar består meningen av?','När if-delen står först sätter man komma där den slutar.'],
    'Kommat står mellan delarna när if-delen är först. Står den sist behövs inget komma: ”We can close the window if you are cold.”', EN)
];

const I2 = [
  V(KANSKE, 'If Sara ___ hard next month, she’ll get into the orchestra.', 'practises',
    [['will practise','I vilken del finns ”will” redan, efter kommat? Behövs det i båda?'],['practised','Så skriver man när något bara är tänkt, tillsammans med ”would”. Vad betyder ”she’ll”?']],
    ['Vad är ”she’ll” en förkortning av?','Med will i den ena delen har if-delen present simple. Tänk på ändelsen efter ”Sara”.'],
    '”If Sara practises hard, she’ll get in.” Present simple i if-delen, will i den andra. Verbet stavas ”practise” på brittisk engelska.', EN),
  V('Välj meningen som betyder samma sak.', '“You can’t go in unless you have a ticket.” Which sentence means the same?', 'You need a ticket to go in.',
    [['You get a ticket when you go in.','När får man biljetten enligt den meningen? Vad krävs i den första?'],['You can go in without a ticket.','”Without” betyder utan. Vad händer om man inte har någon biljett?']],
    ['Vad betyder ”unless”?','Byt ”unless you have” mot ”if you don’t have”. Vad får man då inte göra?'],
    '”Unless” betyder ”om inte”. Man kommer inte in om man inte har en biljett, alltså behövs den.', EN),
  V('Välj ordet som passar i luckan.', 'The film starts in ten minutes. We’ll miss the beginning ___ we hurry!', 'unless',
    [['if','Då skulle man missa början för att man skyndar sig. Är det rimligt?'],['when','Det betyder ”när”. Missar man början när man skyndar sig?']],
    ['Vad händer om de skyndar sig, och vad händer annars?','Pröva på svenska: ”Vi missar början … vi skyndar oss.” Vilka två ord passar?'],
    '”Unless we hurry” betyder ”om vi inte skyndar oss”.', EN),
  T('Meningen är ett faktum. Skriv verbet i present simple, med nekande form.', 'Most plants die if they ___ (not get) any water.', 'don’t get', ['do not get','they don’t get','they do not get'],
    [[['dont get'],'Rätt ord! Men ett tecken saknas i kortformen. Vilket?'],[['doesn’t get','does not get'],'”Doesn’t” hör ihop med he, she och it. Vad hör ihop med ”they”?'],[['not get','no get','get not'],'Vilket hjälpverb behövs när man nekar i present simple?'],[['won’t get','will not get'],'Kan ”will” stå i if-delen här? Meningen är ett faktum.'],[['didn’t get','did not get'],'Det är dåtid. Vilken tidsform används för fakta?'],[['get'],'Dör växter om de får vatten? Vad betyder ”not” i parentesen?']],
    ['Är ”they” en eller flera?','I present simple nekar man med ett hjälpverb och ”not”, och sedan kommer grundformen.'],
    '”They don’t get” är nekande present simple. Fakta har present simple i båda delarna.'),
  V('Hitta meningen med ett fel.', 'Which sentence about machines has a mistake?', 'If you will press this button, the door opens.',
    [['The lights go out if nobody moves.','If-delen står sist, och det går bra. Vilken tidsform har verben?'],['If the paper runs out, the printer stops.','Båda verben står i presens. Är det rätt för ett faktum?']],
    ['Titta bara på if-delen i varje mening. Vilken form har verbet?','I if-delen används presens. Vilket litet ord hör inte hemma där?'],
    '”Will” ska inte stå i if-delen: ”If you press this button, the door opens.”', EN),
  V('Lyssna och svara på frågan.', 'A pupil returns the camera on Monday. What happens?', 'The pupil can’t borrow it again this term.',
    [['The pupil has to sign a new form at school.','Vem skriver på ett papper, och när? Är det före eller efter lånet?'],['The teacher has to come and collect it.','Vad gör läraren enligt reglerna?']],
    ['Vilken dag ska kameran vara tillbaka?','Lyssna efter ”If you keep it longer”. Vad gäller då?'],
    'Kameran ska vara tillbaka på fredag. Den som behåller den längre får inte låna den igen den terminen.',
    { ...EN, audio:'You can borrow the camera if your teacher signs this form. Please bring it back on Friday. If you keep it longer, you won’t be able to borrow it again this term.' }),
  V('Välj ordet som passar i luckan.', '“What ___ you do if the shop is closed?” “I’ll try the one by the station.”', 'will',
    [['did','Det är dåtid. Har personen redan varit vid affären?'],['would','”Would” hör ihop med ”if the shop was closed”. Vilken form har verbet här?']],
    ['Vad är ”I’ll” i svaret en förkortning av?','Frågan och svaret använder samma hjälpverb.'],
    'Affären kan vara stängd på riktigt. If-delen har presens (is), och då har den andra delen will: ”What will you do …?”', EN),
  V('Välj meningen som gäller en enda gång.', 'Two sentences are about what always happens. Which one is about something that may happen this afternoon?', 'If I finish early, I’ll help you.',
    [['If I drink coffee late, I sleep badly.','Vilken tidsform har ”sleep”? Händer det en gång eller varje gång?'],['If iron gets wet, it often rusts.','”Rusts” betyder rostar. Är det en plan eller ett faktum?']],
    ['Titta på den andra delen i varje mening. Vilken form har verbet?','Present simple i båda delarna visar det som brukar bli så. Vad visar framtid?'],
    '”I’ll help” har will och gäller en viss händelse. De andra har present simple i båda delarna.', EN),
  V('Läs reglerna och svara på frågan.', 'Milo is 14 and has never climbed before. The wall isn’t full. What does he have to do first?', 'take a short course',
    [['come with an adult','För vilka gäller den regeln? Hur gammal är Milo?'],['wait in the café','När ska man vänta där? Hur är det på väggen i dag?']],
    ['Vilka tre saker får du veta om Milo och väggen?','Pröva varje if-regel på Milo. Vilken stämmer?'],
    'Milo är över 12 och väggen är inte full, så de två reglerna gäller inte. Milo är ny, och då är det först en kort kurs.',
    { ...EN, figure:TEXT('The climbing wall', ['If you are under 12, you need to climb with an adult.','If you are new here, you take a short course before you climb.','If the wall is full, please wait in the café. We’ll call your name.']) })
];

const I3 = [
  V('Jämför de två meningarna och välj rätt slutsats.', 'Vad är skillnaden mellan A och B?', 'A låter mer säker på att det går att vinna.',
    [['B berättar om en match som redan är spelad.','”Won” är dåtidsform. Men när är matchen enligt meningen?'],['A säger att laget har vunnit matchen.','Vilket ord i A visar att det är osäkert?']],
    ['Båda handlar om lördag. Vilka verbformer skiljer?','Presens + will visar något som mycket väl kan hända. Vad visar dåtidsform + would?'],
    'A har ”win” och ”will”: det är fullt möjligt. B har ”won” och ”would”: talaren ser det mest som en tanke. Dåtidsformen visar avstånd, inte dåtid.',
    { figure:TEXT('Two players', ['A: If we win on Saturday, we’ll be in the final.','B: If we won on Saturday, we’d be in the final.']) }),
  V('Personen räknar med att det kan bli så. Välj formerna till båda luckorna.', 'If I ___ time after dinner, I ___ you with your maths.', 'have – will help',
    [['will have – help','Vilken av luckorna står i if-delen? Vad får inte stå där?'],['had – will help','Den andra luckan stämmer. Men vad hör ”had” ihop med: will eller would?']],
    ['Är det något som kan hända på riktigt eller bara något tänkt?','Kontrollera varje lucka för sig: if-delen har presens, den andra delen visar framtid.'],
    'If + present simple (have) och sedan will + grundform (will help). ”Had” skulle höra ihop med ”would help”.', EN),
  V('Välj meningen som betyder samma sak.', '“If you don’t water the plant, it will die.” Which sentence means the same?', 'Unless you water the plant, it will die.',
    [['Unless you don’t water the plant, it will die.','”Unless” betyder redan ”om inte”. Vad händer när det blir två nekanden?'],['If you water the plant, it won’t live for long.','Vad händer med växten när den får vatten enligt den meningen?']],
    ['Vad måste man göra för att växten ska leva?','”Unless” innehåller redan ett ”inte”. Behövs det ett till?'],
    '”Unless you water” betyder ”If you don’t water”. Man skriver alltså inte ”don’t” också.', EN),
  V('Välj rätt tolkning.', 'Vad visar orden ”when” och ”if”?', 'Ali är säkrare på att vinna än Hiba.',
    [['Hiba är säkrare på att vinna än Ali.','Vilket av orden betyder att det kanske inte händer?'],['Ali har vunnit loppet, men inte Hiba.','”I’ll buy” visar framtid. Har loppet varit än?']],
    ['Vad är skillnaden mellan ”när jag vinner” och ”om jag vinner”?','Båda pratar om framtiden. Vem räknar med att det händer?'],
    '”When” visar att man räknar med det, och ”if” att det är osäkert. Ett enda ord ändrar hur säker man låter.', { figure:TEXT(null, ['Ali: When I win the race, I’ll buy everyone ice cream.', 'Hiba: If I win the race, I’ll do the same.']) }),
  T('Skriv ett enda ord som betyder ”om inte”.', 'The café closes at five ___ there are many guests. On busy days it stays open until six.', 'unless', [],
    [[['if'],'Då skulle kaféet stänga tidigt när det är många gäster. Vad säger nästa mening?'],[['if not'],'Betydelsen är rätt, men det är två ord och passar inte före ”there are”. Vilket är ordet?'],[['when'],'Stänger kaféet klockan fem när det är många gäster?'],[['unles','onless','unlees','anless'],'Rätt ord! Titta på stavningen. Början är som i ”under” och slutet som i ”homeless”.'],[['except'],'Du är nära i betydelsen. Men vilket ord kan stå direkt före en hel sats?']],
    ['Vad händer de dagar då det är många gäster?','Ordet börjar som ”under” och slutar på ”-less”.'],
    '”Unless there are many guests” betyder ”om det inte är många gäster”.'),
  V('Hitta raden med ett fel.', 'Which line in the science text has a mistake?', 'line 3',
    [['line 1','Det är ett faktum. Vilken form har de två verben?'],['line 2','”Can” betyder ”kan”. Är det tillåtet i den andra delen?']],
    ['Läs bara if-delen i varje rad. Vilka verbformer hittar du?','Texten beskriver fakta och råd. Var står ett ord för framtid på fel plats?'],
    'Rad 3 ska vara ”If you leave some space”. ”Will” hör inte hemma i if-delen.',
    { ...EN, figure:TEXT('Water in the freezer', ['1. If water freezes, it takes up more space.','2. If a glass bottle is full, it can break in the freezer.','3. If you will leave some space, the bottle won’t break as easily.']) }),
  V('Lyssna och räkna ut svaret.', 'Eighteen pupils have signed up. What time will they leave?', 'at seven',
    [['at eight','Vilket fordon går då? Räcker arton elever till det?'],['at nine','Ska de åka tidigare eller senare än bussen?']],
    ['Vilken av de två möjligheterna gäller för arton elever?','Börja med bussens tid. Vad betyder ”an hour earlier”?'],
    'Arton är färre än tjugo. Då tar de tåget, som går en timme före bussen klockan åtta: klockan sju.',
    { ...EN, audio:'If twenty pupils or more sign up for the trip, we’ll go by coach. The coach leaves at eight. If we are fewer than that, we’ll take the train, and it leaves an hour earlier.' }),
  V('Hitta meningen med ett fel.', 'Which sentence about a dog has a mistake?', 'If I would have a dog, I would walk it every day.',
    [['If I had a dog, I would take it to the forest.','Det är något tänkt. Vilka former hör ihop då?'],['If we get a dog, I’ll walk it before school.','Det är något som kan hända. Vilka former hör ihop då?']],
    ['Vilka meningar är tänkta, och vilken kan bli verklighet?','Varken ”will” eller ”would” brukar stå i if-delen. Kontrollera den delen i varje mening.'],
    'Tänkt: ”If I had a dog, I would walk it.” Möjligt: ”If we get a dog, I’ll walk it.” ”Would” ska inte stå i if-delen här.', EN),
  V('Läs reglerna och dra en slutsats.', 'Both rules are always true. This morning the school is open. What do you know?', 'It didn’t snow a lot last night.',
    [['It snowed a lot, but the buses ran.','Vad säger den första regeln om bussarna när det snöar mycket?'],['The buses are not running today.','Vad skulle ha hänt med skolan då?']],
    ['Börja bakifrån: skolan är öppen. Vad vet du då om bussarna?','Om bussarna går, vad kan då inte ha hänt i natt?'],
    'Skolan är öppen, alltså går bussarna. Bussarna går, alltså snöade det inte mycket. Två if-satser kan bilda en kedja.',
    { ...EN, figure:TEXT('A small village', ['Rule 1: If it snows a lot at night, the buses don’t run in the morning.','Rule 2: If the buses don’t run, the school is closed.']) })
];

/* ---------- Del 2: British and American English ---------- */
const BRITT = 'Välj det brittiska ordet.';
const U1 = [
  V(BRITT, 'An American says: “Let’s take the elevator to the tenth floor.” What does a British person call it?', 'a lift',
    [['a ladder','Det är en stege. Skulle du klättra tio våningar?'],['an escalator','Det är en rulltrappa. Vad är det man åker i som har dörrar och knappar?']],
    ['Vad använder man för att komma tio våningar upp?','Det brittiska ordet är kort och betyder också ”lyfta”.'],
    'Hiss heter ”lift” på brittisk engelska och ”elevator” på amerikansk.', EN),
  V(BRITT, 'An American says: “We’re going to the beach on our summer vacation.” What is the usual British word for “vacation”?', 'holiday',
    [['weekend','Det är bara lördag och söndag. Hur lång är en ”summer vacation”?'],['journey','Det är själva resan från en plats till en annan. Vad heter hela den lediga tiden?']],
    ['Vad har man på sommaren när man är ledig länge?','Samma ord används också om en helgdag: ”a public …”.'],
    'Semester eller lov heter ”holiday” på brittisk engelska och ”vacation” på amerikansk.', EN),
  V('Välj den amerikanska stavningen.', 'Which spelling is American?', 'center',
    [['centre','Så stavas det i Storbritannien. I vilken ordning står ”e” och ”r” i USA?'],['senter','Det liknar hur ordet låter. Men vilken bokstav börjar ordet på?']],
    ['Vilka två bokstäver byter plats i slutet?','Amerikansk stavning ligger ofta närmare uttalet i slutet av ordet.'],
    '”Center” är amerikansk stavning och ”centre” brittisk.', EN),
  T('Skriv det brittiska ordet för ”mamma”.', 'Tyler from Texas says “my mom”. Ellie from Leeds says “my ___”.', 'mum', ['my mum','mam'],
    [[['mom'],'Så säger man i USA. Vilken bokstav byts ut i Storbritannien?'],[['mother'],'Det fungerar i båda länderna. Vilket kort ord är typiskt brittiskt?'],[['mommy','mummy'],'Det säger mest små barn. Vilket är det korta ordet?'],[['mamma','mama'],'Det liknar svenskan. Vilket ord liknar ”mom”?']],
    ['Hur många bokstäver skiljer mellan de två orden?','Bara vokalen är annorlunda.'],
    '”Mum” är brittiskt och ”mom” amerikanskt. I delar av Storbritannien säger man också ”mam”.'),
  V('Läs texten och tolka ordet.', 'Vad betyder ”fall” i texten?', 'höst',
    [['vattenfall','Nämns det något vatten? När på året är det?'],['olycka','”Fall” kan betyda att ramla. Men passar det med ”every”?']],
    ['Vad händer med träden?','”Every fall” visar att det är något som kommer varje år.'],
    'Höst heter ”fall” på amerikansk engelska och ”autumn” på brittisk.',
    { figure:TEXT('Kim from Vermont', ['Every fall the trees around our town turn red and orange. The air gets colder, and people come from other states to see the colors.']) }),
  V('Lyssna på Tyler från USA och svara på frågan.', 'What would a British person call the thing Tyler has lost?', 'a mobile phone',
    [['a pocket watch','Det sitter i fickan. Men vad är det Tyler vill göra med den?'],['a phone box','Där kunde man ringa förr, på gatan. Får den plats i en jacka?']],
    ['Var brukar saken ligga, och vad används den till?','Tyler säger ”cell phone”. Vad säger man i Storbritannien i stället för ”cell”?'],
    '”Cell phone” är amerikanskt. På brittisk engelska säger man ”mobile phone” eller bara ”mobile”.',
    { ...EN, audio:'Hey, it’s Tyler. I’m calling from my dad’s number, because I can’t find my cell phone. I think it was in my jacket. Can you check your car?' }),
  V(BRITT, 'An American child asks: “Can I buy some candy?” What would a British child ask for?', 'some sweets',
    [['some cakes','De är bakade. Vad är det för smått och sött man köper i påse?'],['some crisps','De är salta. Smakar ”candy” salt?']],
    ['Vad är ”candy” på svenska?','Det brittiska ordet beskriver hur godiset smakar.'],
    'Godis heter ”sweets” på brittisk engelska och ”candy” på amerikansk.', EN),
  V('Välj paret där det brittiska ordet står först.', 'Which pair is in the order British – American?', 'maths – math',
    [['mom – mum','Vem säger ”mom”: Tyler i Texas eller Ellie i Leeds?'],['fall – autumn','Vilket av orden för höst används i USA?']],
    ['Pröva ett par i taget. Vilket ord hör till USA?','Titta på det första ordet i varje par. Skulle någon i London säga så?'],
    '”Maths” är brittiskt och ”math” amerikanskt. I de andra paren står det amerikanska ordet först.', EN),
  T('Följ mönstret och skriv ordet med amerikansk stavning.', 'British: metre, litre, theatre. American: meter, liter, ___.', 'theater', ['a theater'],
    [[['theatre'],'Det är den brittiska stavningen. Vad har hänt med slutet i ”meter” och ”liter”?'],[['teater'],'Det är det svenska ordet. Vilken bokstav har engelskan efter ”t”?'],[['teatre','theatr','thater','theather','theatere'],'Du är nära! Jämför bokstav för bokstav med ”theatre”. Vad är det enda som ska ändras?']],
    ['Vad händer med de två sista bokstäverna i de andra orden?','Brittisk stavning har -re där amerikansk har -er.'],
    'Brittisk engelska har -re och amerikansk -er: theatre och theater.')
];

const U2 = [
  V('Välj skylten som hjälper dig.', 'You are in London, and you want to go by train under the city. Which sign do you look for?', 'Underground',
    [['Subway','Så heter det i New York. I London leder en sådan skylt ofta till en gångtunnel. Vad heter tågen där?'],['Sidewalk','Det är amerikanska och betyder trottoar. Går det tåg där?']],
    ['Vilken stad är du i?','Samma ord kan betyda olika saker i de två länderna. Vilket av orden används om tågen i London?'],
    'Tunnelbanan heter ”the Underground” i London och ”the subway” i New York. På brittisk engelska är en ”subway” oftast en gångtunnel.', EN),
  V('Välj det som Kim menar.', 'Kim from Boston says: “It’s cold. I need some warm pants for school.” What does Kim want to buy?', 'trousers',
    [['underwear','Så skulle många britter förstå det. Men var kommer Kim ifrån?'],['gloves','De värmer händerna. Vad betyder ”pants” i USA?']],
    ['Vilket land kommer Kim från?','I Storbritannien betyder ”pants” oftast underkläder. Vad betyder det i USA?'],
    'I USA är ”pants” långbyxor, som heter ”trousers” på brittisk engelska. I Storbritannien betyder ”pants” oftast underkläder.', EN),
  V('Välj orden som ändras.', '“My neighbour has a grey cat.” Which words usually have another spelling in American English?', 'neighbour and grey',
    [['neighbour and cat','Det ena ordet stämmer. Men hur skulle ”cat” kunna stavas annorlunda?'],['only neighbour','Det ordet stämmer. Finns det en färg i meningen också?']],
    ['Vilka ord har en vokal som kan bytas eller tas bort?','Tänk på -our i slutet av ord, och på hur färgen brukar stavas i USA.'],
    'Amerikansk stavning: ”neighbor” och ”gray”. ”Cat” stavas likadant överallt.', EN),
  T('Skriv verbet i rätt form, med brittisk stavning.', 'The concert was ___ (cancel) because of the storm.', 'cancelled', [],
    [[['canceled'],'Det är amerikansk stavning. Vilken bokstav dubblas i Storbritannien?'],[['cancel','cancels'],'Efter ”was” behövs en annan form. Vilken ändelse får verbet?'],[['cancled','canceld','cancellled','canselled','cancellt'],'Du är nära! Börja med ”cancel”, dubbla den sista bokstaven och lägg till ändelsen. Hur blir det?'],[['cancelling','canceling'],'Konserten gjorde inget själv. Vilken ändelse passar efter ”was”?']],
    ['Vilken form har verbet efter ”was” när något har blivit gjort?','Jämför med ”travel”: ”travelled” är brittiskt och ”traveled” amerikanskt.'],
    'Brittisk engelska dubblar ofta l: cancelled, travelled. Amerikansk har oftast ett l: canceled, traveled.'),
  V('Lyssna på Ellie från England och svara på frågan.', 'What should you bring for Ellie?', 'something that gives light',
    [['something to wear on her feet','”Trainers” är skor. Men har hon packat dem redan?'],['something to keep her warm','”Jumper” är en tröja. Saknar hon den?']],
    ['Vad har Ellie redan packat, och vad saknas?','Hon säger varför hon behöver saken. När på dygnet är den användbar?'],
    'Ellie saknar en ”torch”, alltså en ficklampa. I USA heter den ”flashlight”. ”Trainers” heter ”sneakers” och ”jumper” heter ”sweater” där.',
    { ...EN, audio:'Hi, it’s Ellie. I’m packing for the camping trip. I’ve got my trainers and a thick jumper, but I can’t find my torch anywhere. Could you bring one for me? It gets really dark in the forest.' }),
  V('Hitta det amerikanska ordet i texten.', 'This text is in British English, but one word is American. Which one?', 'sidewalk',
    [['car park','I USA säger man ”parking lot”. Hör ”car park” till Storbritannien då?'],['sweets','I USA säger man ”candy”. Hör ”sweets” till Storbritannien då?']],
    ['Vad skulle vart och ett av orden heta i det andra landet?','Tänk dig att du översätter orden till amerikanska. Vilket av dem behöver du inte ändra?'],
    'Trottoar heter ”pavement” på brittisk engelska och ”sidewalk” på amerikansk.',
    { ...EN, figure:TEXT('Saturday in town', ['We left the car in a big car park near the river. My little brother bought some sweets. Then we walked along the sidewalk to the theatre.']) }),
  V(BRITT, 'An American driver says: “We need to stop for gas. The tank is almost empty.” What does the car need?', 'petrol',
    [['water','Det kan en bil också behöva. Men vad är det som finns i tanken?'],['oil','Det betyder olja. Vad fyller man på för att kunna köra vidare?']],
    ['Vad stannar man för när tanken är nästan tom?','”Gas” är här kort för ”gasoline”. Vad har man i tanken på en bil som inte går på el?'],
    'Bensin heter ”petrol” på brittisk engelska och ”gas” (av ”gasoline”) på amerikansk.', EN),
  V('Välj meningen som är brittisk rakt igenom.', 'Which sentence uses only British words and spelling?', 'My favourite jumper is grey.',
    [['My favorite jumper is grey.','Klädesplagget är brittiskt. Men titta på det långa adjektivet. Saknas en bokstav?'],['My favourite sweater is gray.','Det första ordet är brittiskt. Men hur stavas färgen i Storbritannien?']],
    ['Kontrollera tre saker: adjektivet, plagget och färgen.','Brittisk engelska har -our, och färgen stavas med ”e”.'],
    '”Favourite”, ”jumper” och ”grey” är alla brittiska. De andra meningarna blandar.', EN),
  V('Välj det amerikanska ordet.', 'A British news report says: “A lorry has lost its load on the motorway.” What would Americans call the lorry?', 'a truck',
    [['a train','Kör den på räls eller på väg?'],['a van','Det är en skåpbil, och den heter så i båda länderna. Vad kallas den stora varianten?']],
    ['Vad är det för fordon som kör stora laster på vägen?','Det amerikanska ordet används också i ”food …”, en vagn som säljer mat.'],
    'Lastbil heter ”lorry” på brittisk engelska och ”truck” på amerikansk. Även britter säger ”truck” ibland.', EN)
];

const U3 = [
  V('Räkna ut var rummet ligger.', 'Maja is at a hotel in London. Her room is on the first floor. The entrance is at street level. Where is the room?', 'one floor above the entrance',
    [['on the same floor as the entrance','Så skulle det vara i USA. Vad kallas våningen vid gatan i Storbritannien?'],['two floors above the entrance','Vilken våning kommer direkt efter ”ground floor”?']],
    ['I vilket land ligger hotellet, och vad heter våningen vid gatan där?','I Storbritannien heter den ”ground floor”. Vilken våning kommer sedan?'],
    'I Storbritannien är ”ground floor” vid gatan och ”first floor” en trappa upp. I USA är ”first floor” oftast vid gatan.', EN),
  V('Läs om missförståndet och hitta orsaken.', 'Why did the British class miss the deadline?', 'They read the date as 4 May.',
    [['They read the date as 5 April.','Det är så den amerikanska skolan menar det. Vad tänkte den brittiska klassen?'],['They got the email too late.','När kom mejlet? Hann de läsa det?']],
    ['Vilken siffra är dagen i Storbritannien, och vilken är det i USA?','I USA skriver man månaden först. Läs datumet på båda sätten.'],
    'I USA betyder 4/5 den 5 april, i Storbritannien den 4 maj. Skriv månaden med bokstäver så blir det tydligt: 5 April.',
    { ...EN, figure:TEXT('A photo competition', ['In March, a school in Chicago sent an email to a class in Bristol: “Please send us your photos by 4/5.”','The class in Bristol sent their photos on 2 May. “I’m sorry,” the school answered, “but you are almost four weeks late.”']) }),
  V('Pröva regeln och hitta undantaget.', 'British -our often becomes -or in American English. Which of these words keeps -our in both countries?', 'hour',
    [['harbour','Hur stavas det i USA om man tar bort ett ”u”? Jämför med ”color”.'],['flavour','Hur stavas det i USA om man tar bort ett ”u”? Jämför med ”color”.']],
    ['Pröva att ta bort ”u” i varje ord. Vad låter helt fel?','Hur många stavelser har orden? Regeln gäller slutet på längre ord.'],
    '”Harbour” blir ”harbor” och ”flavour” blir ”flavor”. Men ”hour” och ”four” stavas likadant överallt. En regel har ofta gränser.', EN),
  V('Välj ändringen som gör texten enhetlig.', '“My favorite place is the theatre in the town centre.” The pupil wants to use British spelling all the way. What should change?', 'favorite → favourite',
    [['theatre → theater','Vilken av stavningarna är brittisk? Vad ville eleven ha?'],['centre → center','Brittisk stavning har -re. Behöver ordet ändras då?']],
    ['Bestäm för varje ord: brittiskt eller amerikanskt?','Två av orden följer redan samma land. Vilket ord bryter mönstret?'],
    '”Theatre” och ”centre” är redan brittiska. ”Favorite” är amerikanskt. Välj en variant och håll dig till den.', EN),
  T('Skriv ordet med brittisk stavning.', 'An American writes: “Our neighbors traveled to Spain.” A British newspaper writes: “Our ___ travelled to Spain.”', 'neighbours', ['our neighbours'],
    [[['neighbors'],'Så stavas det i USA. Vilken bokstav lägger man till i Storbritannien?'],[['neighbour'],'Stavningen är rätt. Men är det en eller flera?'],[['nieghbours','neigbours','neighbous','neighbors’','neighboures','nabours','neighburs'],'Du är nära! Börja med den amerikanska stavningen och lägg till en enda bokstav. Vilken?']],
    ['Vilket mönster följer ”color” och ”colour”?','Behåll allt i det amerikanska ordet. Bara en vokal ska till.'],
    'Brittisk stavning har -our: ”neighbours”. ”Travelled” har dessutom två l på brittisk engelska.'),
  V('Lyssna och hitta bevisen.', 'Jamie probably speaks American English. Which words show that?', '“vacation” and “elevator”',
    [['“tower” and “photos”','Finns det andra ord för de sakerna i Storbritannien?'],['“yesterday” and “top”','Säger man inte så i båda länderna?']],
    ['Vilka ord skulle Ellie från Leeds ha bytt ut?','Leta efter ord som bara är vanliga i ett av länderna.'],
    'En britt skulle säga ”holiday” och ”lift”. De andra orden används i båda länderna och bevisar inget.',
    { ...EN, audio:'Hi, it’s Jamie. I’m on vacation with my family. Yesterday we went to a really high tower. We took the elevator to the top, and I got some great photos of the river.' }),
  V('Välj det råd som är bäst.', 'En elev skriver ”colour” i en mening och ”center” i nästa. Vilket råd är bäst?', 'Välj en variant och använd den i hela texten.',
    [['Skriv alltid brittiskt, för det är den riktiga engelskan.','Talar människor i USA oriktig engelska?'],['Blanda gärna, för då förstår alla läsare lika bra.','Hur ser texten ut för en läsare som märker blandningen?']],
    ['Är någon av stavningarna felaktig i sig?','Båda varianterna är korrekta. Vad är det då som stör i texten?'],
    'Brittisk och amerikansk engelska är lika korrekta. Det som stör är blandningen, så håll dig till en variant i samma text.'),
  V('Dra en slutsats av orden på skylten.', 'A sign says: “Please don’t park trucks on the sidewalk.” Where is the sign, most likely?', 'in Chicago',
    [['in Manchester','Vad skulle ”sidewalk” heta där?'],['in Edinburgh','Vad skulle man kalla trottoaren i Skottland?']],
    ['Vilka två ord i texten avslöjar landet?','Vad heter ”lorry” och ”pavement” på andra sidan Atlanten?'],
    '”Truck” och ”sidewalk” är vanliga i USA. I Storbritannien skulle det nog stå ”lorries” och ”pavement”.', EN),
  V('Läs samtalet och förklara missförståndet.', 'What does Kyle think “trainers” means?', 'people who help you exercise',
    [['shoes that you use for sport','Så menar Ellie. Men vad svarar Kyle?'],['clothes that you wear in PE','Kan kläder arbeta på ett gym?']],
    ['Vad säger Kyle om sin ”trainer”?','Ellie menar en sak och Kyle en annan. Vem eller vad kan arbeta på ett gym?'],
    'På brittisk engelska är ”trainers” gympaskor. I USA heter de ”sneakers”, och en ”trainer” är en person som tränar andra.',
    { ...EN, figure:TEXT('A video call', ['Ellie (Leeds): I’ve got PE today. I mustn’t forget my trainers!','Kyle (Dallas): You have more than one? I only have one. He works at the gym near my house.']) })
];

omrade({
  arskurs:'9', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak9-if-sentences', spar:1, uppgift:I1[1] },
    { del:'engelska-ak9-british-american', spar:1, uppgift:U1[1] },
    { del:'engelska-ak9-if-sentences', spar:2, uppgift:I2[2] },
    { del:'engelska-ak9-british-american', spar:2, uppgift:U2[5] },
    { del:'engelska-ak9-if-sentences', spar:2, uppgift:I2[4] },
    { del:'engelska-ak9-if-sentences', spar:3, uppgift:I3[0] },
    { del:'engelska-ak9-british-american', spar:3, uppgift:U3[2] }
  ],
  delar:{
    'engelska-ak9-if-sentences':{
      titel:'If sentences',
      forklaring:[
        'En if-sats har två delar: ett [[villkor]] och det som blir följden. ”If the shop is open (villkor), I’ll buy some bread (följd).”',
        'Fakta, sådant som alltid gäller: [[present simple]] i båda delarna. ”If you drop an egg, it breaks.” Något som kan hända: present simple i if-delen och ”will” i den andra. ”If we hurry, we’ll catch the bus.” Skriv inte ”will” i if-delen.',
        '”When” betyder att det säkert händer, ”if” att det kanske händer. ”[[Unless]]” betyder ”om inte”: ”We’ll be late unless we leave now.”',
        'Står if-delen först sätter du komma mellan delarna. Är något bara tänkt används dåtidsform och ”would”: ”If I had wings, I would fly.”'
      ],
      exempel:{ titel:'Exempel: Från tanke till if-sats', steg:[
        'Tanken: Kanske är biblioteket stängt. Då ringer jag dig.',
        'Är det ett faktum eller något som kan hända? Det kan hända.',
        'If-delen har present simple: ”If the library is closed, …”',
        'Den andra delen har will: ”… I’ll call you.”',
        'Hela meningen, med komma: ”If the library is closed, I’ll call you.”'] },
      ord:{
        'villkor':'Det som måste hända för att något annat ska hända. Det står i if-delen.',
        'present simple':'Verbets form för vanor och fakta: I play, she plays, it rains.',
        'unless':'Om inte. Efter ”unless” behövs inget ”not”.'
      },
      antal:8,
      spar:{ 1:I1, 2:I2, 3:I3 },
      skriv:{ lang:'en',
        uppgift:'Skriv 5–8 meningar på engelska med råd till en ny elev på en skola. Berätta vad som gäller och vad som händer om man till exempel kommer sent eller glömmer något. Du får hitta på skolan.',
        checklista:['Har du skrivit 5–8 meningar?','Har du minst en if-sats om något som alltid gäller, med present simple i båda delarna?','Har du minst en if-sats med ”will” om något som kan hända?','Står det inget ”will” i if-delen?','Har du satt komma när if-delen står först?'],
        exempel:'Welcome to our school! If you forget your lunch card, …',
        modell:{
          1:'Welcome to our school! The first lesson starts at half past eight. If you are late, you go to the office first. The lunch is good, but the queue is long. If you come early, you’ll get a seat by the window. Ask me if you need help!',
          2:'Hi, and welcome! Here is some advice for your first week. If the door is locked, you ring the bell. If you forget your PE clothes, you can borrow some from the teacher. The library is a quiet place, and it’s open every day. If you go there on Monday, you’ll meet the book club. You won’t need any money unless you want something from the café. If you get lost, I’ll help you!',
          3:'Dear new pupil, starting at a new school can feel strange, so here is what I wish I had known. If a classroom is empty, the lesson is often in the library, so check the screen by the entrance. Teachers don’t get angry if you ask the same question twice. When you have found your locker, take a photo of the number. You’ll forget it unless you write it down! If you join a club in your first week, you’ll get to know people from other classes. If I were new again, I would try the drama group. It’s friendly, and nobody has to be on stage.'
        }
      }
    },
    'engelska-ak9-british-american':{
      titel:'British and American English',
      forklaring:[
        'Engelska talas på många sätt i världen, och alla är riktig engelska. I skolan möter du ofta brittisk engelska, och i filmer och spel ofta [[amerikansk engelska]].',
        'En del saker har olika namn: ”holiday” och ”vacation”, ”lift” och ”elevator”, ”[[pavement]]” och ”[[sidewalk]]”. Några ord finns i båda länderna men betyder olika saker, till exempel ”pants”.',
        'Stavningen följer mönster: brittiskt -our, -re och dubbelt l (colour, centre, travelled) blir ofta -or, -er och ett l i USA (color, center, traveled).',
        'Båda varianterna är korrekta. Välj en och håll dig till den i samma text. Även datum skiljer sig: i USA skrivs månaden före dagen.'
      ],
      exempel:{ titel:'Exempel: Brittiskt eller amerikanskt?', steg:[
        'Meningen: ”We parked in the parking lot outside the shopping center.”',
        'Titta på orden: ”parking lot” säger man i USA. I Storbritannien heter det ”car park”.',
        'Titta på stavningen: ”center” slutar på -er. Det är också amerikanskt.',
        'Två ledtrådar pekar åt samma håll: meningen är amerikansk.',
        'På brittisk engelska: ”We parked in the car park outside the shopping centre.”'] },
      ord:{
        'amerikansk engelska':'Den engelska som används i USA, med egna ord, egen stavning och eget uttal.',
        'pavement':'Trottoar på brittisk engelska.',
        'sidewalk':'Trottoar på amerikansk engelska.'
      },
      antal:8,
      spar:{ 1:U1, 2:U2, 3:U3 }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
