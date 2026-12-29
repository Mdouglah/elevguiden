/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 7) === */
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
/* Frågan på svenska, alternativen på svenska */
const SV = { lang:undefined };

/* ---------- Del 1: Life online ---------- */
const AMIRA = FIG.lastext('Amira, 13', [
  'Amira usually goes online after dinner. She chats with her cousin in Norway and watches videos about animals.',
  'She often shares photos of her rabbit. But she never posts a photo of a friend without asking first.',
  'On Sundays she sometimes plays an online game with her brother. He usually wins.'], 'en');
const ELIAS = FIG.lastext('Elias, 14', [
  'Elias is in a group chat with his class. He reads the messages every evening, but he doesn’t write much.',
  'He likes the chat because he never misses any plans. But sometimes there are fifty new messages, and his phone buzzes all the time. Then he can’t concentrate on his homework.',
  'Now he puts his phone in the kitchen when he studies. He reads the messages afterwards.'], 'en');
const FORUM = FIG.lastext('One evening a week without screens: a good idea?', [
  'Hiba: I disagree. My grandmother lives in another country, and we usually talk online in the evenings. Screens aren’t just for fun. They help me keep in touch with my family.',
  'Noah: I agree, but only if you can choose the evening yourself. My family does this on Thursdays. We often cook together or play cards. It isn’t a punishment. It’s just a quiet evening.'], 'en');

const L1 = [
  V('You post a photo. What do you do?', 'You put it online.',
    [['You take it with a camera.','Då finns bilden bara hos dig. Vad händer när andra ska kunna se den?'],['You delete it from your phone.','”Delete” betyder ta bort. Vad gör man när andra ska kunna se bilden?']],
    ['Vad gör man med en bild som man vill att andra ska se på nätet?','På svenska säger man ofta ”lägga upp”. Vilket svar betyder det?'],
    '”Post” betyder att lägga upp något på nätet, till exempel en bild eller en text.'),
  V('Omar ___ videos about space every evening.', 'watches',
    [['watch','Tiden stämmer. Men vem är det som tittar, och vad händer då med verbet?'],['watching','Formen med -ing behöver ett hjälpverb framför sig. Finns det något här?']],
    ['Händer det här ofta, eller bara just nu?','Det är en vana. Vilken ändelse får verbet när en enda person gör något (he, she, it eller ett namn)?'],
    'Det är en vana, så det blir present simple. Omar är en person (he), och då får verbet -s eller -es: ”watches”.', VERB),
  V('What does Amira never do?', 'Post friends’ photos without asking',
    [['Chat with a cousin in another country','Läs det första stycket. Vad gör Amira efter middagen?'],['Play online games with her brother','Läs om söndagarna. Vad gör Amira ibland?']],
    ['Vad betyder ”never”?','Amira gör vissa saker ”usually”, ”often” eller ”sometimes”. Vilket av svaren är inte en sådan sak?'],
    '”Never” betyder aldrig. Amira lägger aldrig upp en bild på en kompis utan att fråga först.', { ...LAS, figure:AMIRA }),
  V('What does Omar often do in the evening?', 'He listens to music.',
    [['He checks his messages.','Det gör Omar vid en annan tid. När på dagen är det?'],['He uses his phone in bed.','Lyssna på den sista meningen. Vilket ord står före ”take”?']],
    ['Vilken tid på dagen gäller frågan?','Omar berättar om tre tider: efter skolan, på kvällen och vid läggdags. Lyssna efter ”evening”.'],
    'Omar säger: ”In the evening I often listen to music.” Meddelandena läser Omar efter skolan.',
    { ...LYSSNA, audio:'Hi, it’s Omar. I usually check my messages after school. In the evening I often listen to music. I never take my phone to bed.' }),
  V('Which sentence has the right word order?', 'She often shares photos.',
    [['She shares often photos.','Så kan ordföljden vara på svenska. Var står ”often” på engelska, före eller efter verbet?'],['Often shares she photos.','Så är ordföljden på svenska: ”Ofta delar hon”. På engelska kommer personen före verbet. Hur blir det då?']],
    ['Vilket ord är verbet i meningen?','Ord som usually, often, sometimes och never står oftast före huvudverbet.'],
    '”Often” står före huvudverbet ”shares”: ”She often shares photos.” På svenska står ordet efter: ”Hon delar ofta bilder.”', { instr:'Välj meningen med rätt ordföljd.' }),
  V('One word is wrong: “My brother play games online with his friends.” Which word?', 'play',
    [['games','”Games” är flera spel, och det stämmer. Vilket ord berättar vad brodern gör?'],['his','”His” betyder hans, och det passar till ”my brother”. Vilket ord berättar vad brodern gör?'],['friends','”Friends” är flera vänner, och det stämmer. Vilket ord berättar vad brodern gör?']],
    ['Vem gör något i meningen, en person eller flera?','”My brother” är samma sak som ”he”. Vilket ord påverkas av det?'],
    '”My brother” är en person (he). Då får verbet -s: ”My brother plays games online with his friends.”', { instr:'Hitta felet.' }),
  V('___ your friends like the same games as you?', 'Do',
    [['Does','”Does” hör ihop med he, she och it. Är ”your friends” en eller flera?'],['Are','”Are” är en form av ”be”. Vilket hjälpord behövs när det finns ett annat verb, som ”like”?']],
    ['Vilket verb finns redan i meningen?','I frågor i present simple används do eller does. Does används till he, she och it.'],
    '”Your friends” är flera personer (they), och då blir det ”do”: ”Do your friends like the same games as you?”', LUCKA),
  V('Vad betyder ”actually” i meningen ”I actually like my old phone”?', 'faktiskt',
    [['aktuellt','Orden liknar varandra, men ”aktuell” heter ”current” på engelska. Vad kan ordet betyda i meningen?'],['ofta','”Ofta” heter ”often” på engelska. Vad kan ordet betyda i meningen?']],
    ['Tror du att andra väntar sig att man tycker om en gammal mobil?','Ordet är en falsk vän: det liknar ett svenskt ord men betyder något annat. Pröva svaren i meningen.'],
    '”Actually” betyder faktiskt: ”Jag gillar faktiskt min gamla mobil.” Det är en falsk vän, för det liknar ”aktuellt”.', SV),
  S('Sara ___ (share) funny pictures with her cousin every week.', 'shares', [],
    [['share','Tiden stämmer. Men Sara är en enda person. Vad händer då med verbet?'],['shared','Så skriver man om något som redan har hänt. Vad säger ”every week”?'],['is sharing','Så skriver man om något som händer just nu. Vad säger ”every week”?']],
    ['Vilka ord visar att det är en vana?','Vem gör något, en person eller flera? Behöver verbet en ändelse då?'],
    '”Every week” visar att det är en vana. Sara är en person (she), så verbet får -s: ”shares”.', { instr:'Skriv verbet i present simple.' })
];

const L2 = [
  V('Which word means the right to decide who knows things about you?', 'privacy',
    [['screen time','”Screen” betyder skärm. Handlar förklaringen om tid eller om information?'],['password','Ett lösenord kan skydda information. Men är det en sak du skriver eller en rätt du har?']],
    ['Vad kan man vilja ha för sig själv på nätet?','Frågan gäller en rätt som alla har. Vad betyder orden på svenska, och vilket av dem är en rätt?'],
    '”Privacy” betyder att man får ha saker för sig själv och bestämma vem som vet dem.'),
  V('Which sentence has a mistake?', 'Elias doesn’t writes much.',
    [['Elias reads every message.','Elias är en person, alltså ”he”. Passar ”reads” till det?'],['Elias and Ali don’t post much.','Två personer är ”they”. Passar ”don’t” till det?']],
    ['Vilka meningar har ett hjälpord, och hur ser verbet ut efter det?','Efter don’t och doesn’t står verbet i sin enklaste form.'],
    'Efter ”doesn’t” har verbet inget -s, för -s finns redan i ”does”. Rätt blir: ”Elias doesn’t write much.”', { instr:'Hitta meningen med ett fel.' }),
  V('Why does Elias put his phone in the kitchen?', 'He wants to focus on his homework.',
    [['He wants to leave the group chat.','Tycker Elias om chatten? Vad gör Elias med meddelandena efteråt?'],['He wants to charge it for the evening.','Står det något om att ladda mobilen? Vad är det som stör Elias?']],
    ['Vad händer med mobilen när det kommer många meddelanden?','”Concentrate” betyder koncentrera sig. När är det ett problem för Elias?'],
    'Mobilen surrar så att Elias inte kan koncentrera sig på läxorna. I köket stör den inte. Elias är kvar i chatten och läser den efteråt.', { ...LAS, figure:ELIAS }),
  V('What rule do Sara and her friends have?', 'They ask before they post photos.',
    [['They only post photos of friends.','Sara säger inte vilka bilder de lägger upp. Vad gör de innan?'],['They never take photos of people.','De lägger bara upp bilder ibland. Vad måste hända först?']],
    ['Vad gör de innan bilden hamnar på nätet?','Lyssna efter ”always”. Vad kommer direkt efter?'],
    'Sara säger att de alltid frågar innan de lägger upp en bild på någon. Om någon säger nej låter de bli.',
    { ...LYSSNA, audio:'Hello, I’m Sara. My friends and I have a rule. When we want to post a picture of someone, we always ask that person first. If the answer is no, we don’t post it. It’s simple, and nobody gets upset.' }),
  V('Which sentence has the right word order?', 'He is usually online after seven.',
    [['Usually is he online after seven.','Så är ordföljden på svenska. På engelska kommer personen före verbet. Hur blir det då?'],['He is online after usually seven.','Hör ”usually” ihop med klockslaget eller med det han brukar göra?']],
    ['Vilket ord är verbet i meningen?','Med am, is och are står usually, often och never efter verbet. Med andra verb står de före.'],
    'Med ”is” kommer ”usually” efter verbet: ”He is usually online after seven.” Jämför med ”He usually plays after seven.”', { instr:'Välj meningen med rätt ordföljd.' }),
  V('Put the words in order. Start with the one that means zero times.', 'never – sometimes – often – always',
    [['never – often – sometimes – always','Början och slutet stämmer. Vilket händer flest gånger, ”sometimes” eller ”often”?'],['sometimes – never – often – always','Vilket av orden betyder aldrig? Var ska det stå?'],['always – often – sometimes – never','Du har en tydlig ordning. Men i vilken ände ska den börja?']],
    ['Vilket ord betyder aldrig, och vilket betyder alltid?','Tänk på en vecka med sju dagar. Hur många dagar passar till ”sometimes”, och hur många till ”often”?'],
    '”Never” är aldrig, ”sometimes” ibland, ”often” ofta och ”always” alltid.', { instr:'Välj rätt ordning.' }),
  V('Which question is correct?', 'How often do they play online?',
    [['How often they play online?','Något saknas efter ”How often”. Vilket hjälpord behövs i en fråga?'],['How often does they play online?','Hjälpordet är på rätt plats. Men passar ”does” till ”they”?']],
    ['Vad behövs före personen när man ställer en fråga med ”play”?','Ordningen är: frågeord, do eller does, person, verb.'],
    'Efter frågeordet kommer ”do” eller ”does”. ”They” är flera, så det blir ”do”: ”How often do they play online?”'),
  V('Vad betyder ”eventually” i meningen ”The page is slow, but eventually it opens”?', 'till slut',
    [['eventuellt','Orden liknar varandra, men ”eventuellt” heter ”possibly” på engelska. Vad händer efter att man har väntat?'],['direkt','Passar det ihop med att sidan är ”slow”?']],
    ['Vad betyder ”slow”, och vad händer sedan med sidan?','Ordet är en falsk vän. Pröva svaren i meningen och tänk på ordet ”but”.'],
    '”Eventually” betyder till slut: sidan är långsam, men till slut öppnas den. Det är en falsk vän, för det liknar ”eventuellt”.', SV),
  S('My mum ___ (not / use) her phone at dinner. She always leaves it in the hall.', 'doesn’t use', ['does not use'],
    [['don’t use','Nästan. ”Don’t” hör ihop med I, you, we och they. Vad är ”my mum”?'],['do not use','Nästan. ”Do not” hör ihop med I, you, we och they. Vad är ”my mum”?'],['doesn’t uses','Hjälpordet är rätt. Hur ser verbet ut efter ”doesn’t”?'],['does not uses','Hjälpordet är rätt. Hur ser verbet ut efter ”does not”?'],['not use','Det behövs ett hjälpord före ”not”. Vilket passar till ”my mum”?'],['not uses','Det behövs ett hjälpord före ”not”. Vilket passar till ”my mum”?']],
    ['Vilket hjälpord behövs för att säga att någon inte gör något?','Använd don’t eller doesn’t och sedan verbet utan ändelse. ”My mum” är samma sak som ”she”.'],
    '”My mum” är en person (she). Då blir det ”doesn’t” och verbet utan -s: ”My mum doesn’t use her phone at dinner.”', { instr:'Skriv det som saknas, med orden i parentesen i rätt form.' })
];

const L3 = [
  V('A player in a game keeps writing mean things to Ali. Which advice is best?', 'You could block them and tell an adult.',
    [['You could write something just as mean back.','Vad kan hända sedan om Ali svarar på samma sätt?'],['You could give them your password and explain.','Vem ska känna till ett lösenord? Vad händer med problemet?']],
    ['Vilket råd kan få meddelandena att sluta?','”You could” betyder ”du skulle kunna”. Tänk efter vad varje råd leder till för Ali.'],
    'Att blockera stoppar meddelandena, och en vuxen kan hjälpa till. Det är aldrig Alis fel att någon skriver elaka saker.', { instr:'Välj det bästa rådet.' }),
  V('My parents ___ the news online, but my grandad never ___ it on a screen.', 'read – reads',
    [['reads – read','Titta på varje person för sig. Är ”my parents” en eller flera?'],['read – read','Den första luckan stämmer. Vem är det som gör något i den andra delen?'],['reads – reads','Den andra luckan stämmer. Är ”my parents” en eller flera?']],
    ['Vem gör något i den första delen, och vem i den andra?','Byt ut personerna mot ”they” och ”he”. Vilket av dem ger verbet -s?'],
    '”My parents” är flera (they): ”read”. ”My grandad” är en person (he): ”reads”. Ordet ”never” ändrar inte formen.', { instr:'Välj rätt form av verbet till båda luckorna.' }),
  V('What do both Hiba and Noah write about?', 'Spending time with family',
    [['Learning how to sleep better','Nämner någon av dem sömn? Vilka personer finns i båda inläggen?'],['Living far from a relative','Det gäller Hiba. Står det något sådant hos Noah?']],
    ['De tycker olika. Men vilka personer nämner de?','Jämför vad Hiba gör på kvällarna med vad Noah gör på torsdagarna. Vad är lika?'],
    'Hiba pratar med sin mormor eller farmor på nätet, och Noah lagar mat och spelar kort med familjen. Båda skriver om tid med familjen, fast de tycker olika om skärmar.', { ...LAS, figure:FORUM }),
  V('When is Elias probably online the most?', 'At weekends',
    [['Before football training','Säger Elias något om tiden före träningen? När spelar Elias med andra?'],['After training on school days','Vilket ord använder Elias om serien, och vilket om spelen med kusinerna?']],
    ['Vilka ord berättar hur ofta Elias gör något?','Jämför ”sometimes” och ”often”. Vilken tid hör till vilket ord?'],
    'På skoldagar är Elias på träning och ser ibland ett avsnitt. På helgerna spelar Elias ofta på nätet. ”Often” är mer än ”sometimes”.',
    { ...LYSSNA, audio:'Hi, it’s Elias. People say I’m always online, but that isn’t true. On school days I’m usually at football training until seven. After that I sometimes watch one episode of a series. Saturdays and Sundays are different. Then I often play online with my cousins for hours.' }),
  V('“Hiba rarely comments on posts.” Which sentence means almost the same?', 'She doesn’t often write comments.',
    [['She never writes any comments.','”Never” är noll gånger. Är ”rarely” riktigt så lite?'],['She usually writes short comments.','”Usually” betyder brukar. Är ”rarely” ofta eller inte?']],
    ['Var skulle du placera ”rarely” på en linje från ”never” till ”always”?','”Rarely” betyder sällan. Vilken mening säger att det händer ibland, men inte så mycket?'],
    '”Rarely” betyder sällan, alltså inte ofta. ”She doesn’t often write comments” säger samma sak. ”Never” är aldrig, och det är mindre.', { instr:'Jämför meningarna.' }),
  V('“Noah usually goes online after dinner. He sometimes watch videos, but he doesn’t post anything.” Which change makes the text correct?', 'watch → watches',
    [['goes → go','Vem gör något i den första meningen? Vilken form behövs då?'],['post → posts','Vilket ord står före ”post”? Vad händer med verbet efter det?'],['doesn’t → don’t','Vem gör något i den delen? Vilket hjälpord passar till ”he”?']],
    ['Vilka tre verb finns i texten, och vem gör det de beskriver?','Pröva varje verb: står det direkt efter ”he” eller ett namn (med eller utan sometimes), eller efter ”doesn’t”?'],
    '”He” behöver verb med -s, även när ”sometimes” står emellan: ”He sometimes watches videos.” Efter ”doesn’t” ska verbet inte ha något -s.', { instr:'Hitta felet och välj rättningen.' }),
  V('Answer: “Because she wants to see her cousins’ photos.” What is the question?', 'Why does she use the app?',
    [['When does she use the app?','Vilket svar väntar man sig på en fråga med ”when”? Hur börjar svaret här?'],['Why she uses the app?','Frågeordet passar. Men vilket hjälpord saknas före personen?'],['Why does she uses the app?','Frågeordet och hjälpordet passar. Hur ser verbet ut efter ”does”?']],
    ['Vilket frågeord hör ihop med ”because”?','Tänk också på ordföljden: frågeord, do eller does, person, verb utan ändelse.'],
    '”Because” svarar på ”why”. Sedan kommer ”does”, personen och verbet utan -s: ”Why does she use the app?”', { instr:'Välj frågan som passar till svaret.' }),
  V('When does Noah think a screen-free evening is a good idea?', 'When people can pick the day themselves',
    [['When it is on a Thursday for everyone','Torsdag är Noahs egen kväll. Vad är viktigt för att det ska fungera för andra?'],['When someone has used screens too much','Vad skriver Noah om ”punishment”, alltså straff?']],
    ['Vad skriver Noah direkt efter ”I agree”?','”Only if” betyder bara om. Vilket villkor har Noah?'],
    'Noah skriver ”only if you can choose the evening yourself”. ”Pick” betyder samma sak som ”choose”: välja.', { ...LAS, figure:FORUM }),
  S('Hiba and her grandmother often ___ (talk) online in the evenings.', 'talk', [],
    [['talks','Tiden stämmer. Men räkna personerna före verbet. Hur många är de?'],['talked','Så skriver man om något som redan har hänt. Vad säger ”often” och ”in the evenings”?'],['are talking','Så skriver man om något som händer just nu. Vad säger ”often”?']],
    ['Vilka gör det som verbet beskriver?','Byt ut personerna mot ett enda ord: he, she eller they. Vilken form av verbet passar till det?'],
    '”Hiba and her grandmother” är två personer (they). Då får verbet inget -s: ”talk”.', { instr:'Skriv verbet i present simple.' })
];

/* ---------- Del 2: English around the world ---------- */
const AMINA = FIG.lastext('Amina in Nairobi', [
  'Amina lives in Nairobi, the capital of Kenya. At home she speaks Swahili with her parents.',
  'At school most of her lessons are in English, and she writes her tests in English too. Both languages are official in Kenya.',
  '“I use different languages with different people,” says Amina. “It feels normal to me.”'], 'en');
const SPREAD = FIG.lastext('How English spread', [
  'From the 1600s, Britain built a large empire with colonies on several continents. The British used English in government, in courts and in many schools. The people who lived there often had no choice.',
  'In the 1900s, most colonies became independent. Many of the new countries kept English as an official language, often together with other languages.',
  'At the same time, the USA became rich and powerful. American films, music and companies took English to even more people.'], 'en');
const SIDES = FIG.lastext('One language, two sides', [
  'English helps people work together. Scientists in many countries write in English, so that others can read about their work.',
  'But a big language can also take space from smaller ones. Most people in Ireland once spoke Irish. Under British rule, more and more people changed to English.',
  'Today Irish is an official language, together with English. Children learn it at school, and there are TV programmes in Irish.'], 'en');

const W1 = [
  V('What is your first language?', 'The language you learn first as a child',
    [['The language you start with at school','När börjar man prata, före eller efter att man börjar skolan?'],['The language you use most when you travel','Lär man sig prata på resor? När i livet lär man sig sitt första språk?']],
    ['Vad betyder ”first” här?','Tänk på ett litet barn som lär sig prata. Vilket svar passar?'],
    'Förstaspråket är det språk man lär sig först, som liten. Man kan också ha två förstaspråk.'),
  V('My cousin lives in Canada. She ___ both English and French.', 'speaks',
    [['speak','Tiden stämmer. Men det är en person, ”she”. Vad händer då med verbet?'],['speaking','Formen med -ing behöver ett hjälpverb framför sig. Finns det något här?']],
    ['Är det här något som alltid gäller?','Ett faktum skrivs i present simple. Vad får verbet efter he, she och it?'],
    'Det är ett faktum, så det blir present simple. Efter ”she” får verbet -s: ”speaks”.', VERB),
  V('Which languages are official in Kenya?', 'Swahili and English',
    [['Only English','Läs meningen med ordet ”both”. Hur många språk handlar den om?'],['Only Swahili','Läs meningen med ordet ”both”. Hur många språk handlar den om?'],['Swahili and French','Det ena språket stämmer. Vilket språk har Amina på lektionerna?']],
    ['Vilket ord i frågan kan du leta efter i texten?','”Both” betyder båda. Vilka språk har texten berättat om just före?'],
    'I texten står det ”Both languages are official in Kenya”. Språken är swahili och engelska.', { ...LAS, figure:AMINA }),
  V('Which language does Liam learn at school?', 'Irish',
    [['English','Engelska är det språk Liam lärde sig först. Vad säger Liam om skolan?'],['Portuguese','Vem är det som talar portugisiska hemma?']],
    ['Vilken del handlar om skolan?','Liam nämner tre språk. Vilket hör ihop med ordet ”school”?'],
    'Liam säger ”I learn Irish at school”. Engelska är Liams förstaspråk, och portugisiska talar Liams bästa vän hemma.',
    { ...LYSSNA, audio:'Hello, I’m Liam. I live in Dublin, in Ireland. English is my first language, and I learn Irish at school. My best friend comes from Brazil and speaks Portuguese at home.' }),
  V('In Sweden, English is ___.', 'a foreign language that pupils study',
    [['the first language of most people','Vilket språk lär sig de flesta barn i Sverige först?'],['the official language of the country','Vilket språk används av riksdagen och domstolarna i Sverige?']],
    ['Var lär sig de flesta i Sverige engelska?','”Foreign” betyder främmande, ”official” betyder officiell. Vilket passar på Sverige?'],
    'De flesta i Sverige har svenska eller ett annat språk som förstaspråk och lär sig engelska i skolan. Det kallas ett främmande språk.', LUCKA),
  V('Which sentence is written correctly?', 'I speak English and Swedish.',
    [['I speak english and swedish.','Titta på språkens namn. Hur börjar de på engelska?'],['I speak English and swedish.','Ett av språken är rätt skrivet. Vad skiljer det från det andra?'],['i speak English and Swedish.','Språken är rätt skrivna. Hur skriver man ordet för ”jag” på engelska?']],
    ['Vad skiljer meningarna åt? Titta på första bokstaven i orden.','På engelska skrivs språk och länder med stor bokstav. Det gör också ordet för ”jag”.'],
    'På engelska har språk alltid stor bokstav: ”English”, ”Swedish”. Även ”I” skrivs alltid med stor bokstav.', { instr:'Titta på stor och liten bokstav.' }),
  V('___ do people speak Welsh? – In Wales.', 'Where',
    [['When','”When” frågar efter en tid. Är svaret en tid?'],['Who','”Who” frågar efter en person. Är svaret en person?'],['Why','”Why” frågar efter ett skäl. Är svaret ett skäl?']],
    ['Vad är svaret: en person, en tid, ett skäl eller en plats?','Wales är en del av Storbritannien. Vilket frågeord betyder ”var”?'],
    'Svaret är en plats, så frågeordet är ”where”. I Wales talar man både engelska och walesiska.', { instr:'Välj frågeordet som passar till svaret.' }),
  V('Courts and government in India use English. English is ___ there.', 'an official language',
    [['a foreign language','Ett främmande språk är ett som man bara lär sig, till exempel i skolan. Vilka använder språket här?'],['the only language','Talar man bara ett språk i Indien? Vad säger meningen om hur engelskan används?']],
    ['Vilka använder språket enligt den första meningen?','”Courts” är domstolar och ”government” är regeringen. Vad kallas språket som ett land använder där?'],
    'Ett språk som används i till exempel domstolar och regering är ett officiellt språk. I Indien är även hindi officiellt språk.', LUCKA),
  S('London is the capital of the United ___.', 'Kingdom', [],
    [['states','Det finns ett land som heter så, men huvudstaden där är Washington, D.C. Var ligger London?'],['england','England är en del av landet. Vad heter hela landet, som börjar på ”United”?'],['kindom','Du är nära! En bokstav saknas. Hur stavas ordet för kung?'],['uk','Det är förkortningen för hela namnet. Vad står bokstaven K för?']],
    ['I vilket land ligger London?','Landet förkortas ”the UK”. Det sökta ordet betyder kungarike.'],
    'London är huvudstad i the United Kingdom, som består av England, Skottland, Wales och Nordirland.')
];

const W2 = [
  V('English is an official language in Nigeria, Ghana and Kenya, but most people there have another first language. Which country belongs to the same group?', 'India',
    [['Brazil','Vilket språk talar man i Brasilien? Är engelska officiellt språk där?'],['Japan','Lär man sig engelska som främmande språk i Japan, eller är det officiellt?'],['Australia','Vad är det vanligaste förstaspråket i Australien? Stämmer det med gruppen?']],
    ['Vilka två saker ska stämma för landet?','Pröva varje land: är engelska officiellt där, och har de flesta ett annat förstaspråk?'],
    'I Indien är engelska officiellt språk tillsammans med hindi, men de flesta har ett annat förstaspråk. I Brasilien och Japan är engelska ett främmande språk, och i Australien är det förstaspråk för de flesta.', { instr:'Välj landet som passar in.' }),
  V('Everyone in my class ___ English, but we have eleven different first languages.', 'speaks',
    [['speak','Det är många elever, men ordet ”everyone” räknas på ett särskilt sätt. Heter det ”everyone is” eller ”everyone are”?'],['are speaking','Är det något som händer just nu, eller ett faktum om klassen?']],
    ['Är det här ett faktum eller något som händer just nu?','På engelska räknas ”everyone” som en person, alltså som he eller she.'],
    '”Everyone” betyder alla, men på engelska följs det av samma form som he och she: ”Everyone speaks English.”', VERB),
  V('How did English come to many colonies?', 'The British used it in courts and schools.',
    [['The people there voted for a new language.','Läs om hur det var för dem som bodde där. Fick de välja?'],['American films made it popular there first.','Vad kom först enligt texten, kolonierna eller filmerna?']],
    ['Vilket stycke handlar om kolonierna?','Vilka bestämde i kolonierna, och var använde de engelska?'],
    'Britterna styrde kolonierna och använde engelska i styret, domstolarna och många skolor. De som bodde där hade ofta inget val.', { ...LAS, figure:SPREAD }),
  V('What do we learn about most people who speak English?', 'They have another first language.',
    [['They live in the United Kingdom.','Nämns något land? Vad säger talet ”one in four” om alla som talar engelska?'],['They only know one language.','Om någon har lärt sig engelska som ett nytt språk, hur många språk kan den då?']],
    ['Vad betyder ”one in four”?','Om en av fyra har engelska som förstaspråk, vad gäller då för de tre andra?'],
    'Bara ungefär en av fyra har engelska som förstaspråk. Tre av fyra har alltså lärt sig engelska som ett nytt språk.',
    { ...LYSSNA, audio:'About one and a half billion people in the world can speak English. But only about one in four learnt it at home as a small child. All the others learnt it later.' }),
  V('A scientist from Japan and a scientist from Egypt talk to each other in English. For them, English is a ___.', 'lingua franca',
    [['first language','Vilka språk lärde de sig troligen som små? Varför väljer de engelska?'],['small language','Är engelska ett språk som få människor talar? Vad använder de språket till?']],
    ['Varför använder de inte japanska eller arabiska?','Det finns ett särskilt ord för ett gemensamt språk mellan människor med olika förstaspråk. Slå gärna upp orden i förklaringen.'],
    'Ett ”lingua franca” är ett gemensamt språk för människor som har olika förstaspråk.', LUCKA),
  V('Which sentence has a mistake?', 'English have many accents.',
    [['Many people speak two languages.','”Many people” är flera. Vilken form av verbet passar då?'],['Canada has two official languages.','Canada är ett land, alltså ”it”. Passar ”has” till det?']],
    ['Vem eller vad handlar varje mening om, en sak eller flera?','Byt ut början av meningen mot ”it” eller ”they”. När heter det ”have”, och när heter det ”has”?'],
    'Ett språk är en sak (it), och då heter det ”has”: ”English has many accents.” Alla accenter är riktig engelska.', { instr:'Hitta meningen med ett fel.' }),
  V('What are the two official languages of Canada?', 'English and French',
    [['English and Spanish','Spanska är stort i ett annat land i Nordamerika och i Latinamerika. Vilket språk talar många i staden Montreal?'],['English and German','Har Tyskland haft kolonier i Kanada? Vilket språk talar många i staden Montreal?']],
    ['Vilka två länder i Europa hade stora kolonier i Kanada?','Det andra språket är det vanligaste i provinsen Québec. Vad vet du om den?'],
    'Kanadas officiella språk är engelska och franska. I provinsen Québec har de flesta franska som förstaspråk.'),
  V('What happened first, second and third?', 'B – A – C',
    [['A – B – C','Kan ett land vara en före detta koloni innan det har varit en koloni?'],['B – C – A','Början stämmer. När fanns internet, före eller efter att de flesta kolonier blev självständiga?'],['C – B – A','Hur gammalt är internet? Jämför med imperiet, som började på 1600-talet.']],
    ['Vad måste ha hänt innan ett land kan vara en ”former colony”?','”Former” betyder före detta. Placera sedan internet på tidslinjen.'],
    'Först byggde Storbritannien ett imperium. När kolonierna blev självständiga på 1900-talet behöll många engelskan. Därefter kom internet.', { instr:'Ordna händelserna i tid.', figure:FIG.lastext('Three events', ['A. Many former colonies kept English as an official language.', 'B. Britain built an empire with colonies.', 'C. People started to use English on the internet.'], 'en') }),
  S('Britain once ruled many countries around the world. Together they were called the British ___.', 'Empire', [],
    [['colony','En koloni är ett enda land eller område som styrs av ett annat. Vad kallas alla tillsammans?'],['colonies','Det är de länder som styrdes. Vad kallas hela riket?'],['kingdom','Det är ett rike med en kung eller drottning. Vilket ord används när ett land styr över många andra?'],['imperium','Det är nära det svenska ordet. Hur heter det på engelska?'],['commonwealth','Det är en organisation som bildades senare. Vad kallades det när Storbritannien styrde länderna?']],
    ['Vad kallas det på svenska när ett land styr över många andra?','Det svenska ordet är ”imperium”. Det engelska ordet börjar på ”e”.'],
    '”The British Empire” betyder det brittiska imperiet. Det är en viktig orsak till att engelska talas i så många länder.')
];

const W3 = [
  V('More people have Mandarin Chinese than English as their first language. Why do we still call English a world language?', 'People from different countries share it.',
    [['It is older than all the other big languages.','Vet du något som stöder det? Vad har ett språks ålder att göra med hur det används?'],['It has the most first-language speakers.','Läs den första meningen i frågan igen. Vad säger den om det?']],
    ['Vad är skillnaden mellan att vara störst som förstaspråk och att vara ett världsspråk?','Tänk på två personer med olika förstaspråk som möts. Vad använder de ofta engelskan till?'],
    'Ett världsspråk används mellan människor från olika länder. De flesta som talar engelska har ett annat förstaspråk.'),
  V('English ___ words from many languages, and new words ___ all the time.', 'borrows – appear',
    [['borrow – appears','Byt ut ”English” mot ”it” och ”new words” mot ”they”. Vilken form får verben då?'],['borrows – appears','Den första luckan stämmer. Är ”new words” en sak eller flera?'],['borrow – appear','Den andra luckan stämmer. Är ”English” en sak eller flera?']],
    ['Vad gör något i den första delen, och vad i den andra?','”English” är en sak (it). ”New words” är flera (they). Vilket av dem ger verbet -s?'],
    '”English” är en sak (it): ”borrows”. ”New words” är flera (they): ”appear”.', { instr:'Välj rätt form av verben till båda luckorna.' }),
  V('What is the main message of the text?', 'English is useful, but it can push other languages aside.',
    [['English is useful, so other languages are no longer needed.','Vad skriver texten om iriska i dag? Tycks det språket vara oviktigt?'],['English is a problem, and scientists should stop using it.','Vad säger det första stycket om forskare? Är det något bra eller dåligt?']],
    ['Titeln är ”One language, two sides”. Vilka är de två sidorna?','Titta på ordet ”But” i andra stycket. Vad händer med textens tanke där?'],
    'Första stycket visar en bra sida: forskare kan läsa varandras arbete. Andra stycket visar en mindre bra sida: iriskan fick mindre plats.', { ...LAS, figure:SIDES }),
  V('Which sentence about Arjun is probably true?', 'His first language is Hindi.',
    [['His first language is English.','Var använder Arjun engelska? Vad talar familjen hemma?'],['He learns English as a hobby.','Var använder Arjun engelska, och hur ofta?'],['He tells jokes best in English.','Vilket språk säger Arjun är bäst för skämt?']],
    ['Vilket språk hör ihop med hemmet, och vilket med skolan?','Arjun säger det inte rakt ut. Vad brukar vara förstaspråk, det man talar hemma eller det man har på lektionerna?'],
    'Familjen talar alltid hindi hemma, så det är troligen Arjuns förstaspråk. Engelska använder Arjun i skolan.',
    { ...LYSSNA, audio:'Hi, I’m Arjun from India. People sometimes ask me why my English is so good. Well, I use it at school every day. At home we always speak Hindi, and I think that’s the best language for jokes.' }),
  V('Which sentence is true?', 'Many people know English, but most people don’t.',
    [['Everyone in the world can speak some English.','Orden ”everyone in the world” är starka. Räcker det med ett enda undantag för att meningen inte ska stämma?'],['People only speak English in Europe and America.','Vad betyder ”only”? Tänk på Kenya, Indien och Australien.']],
    ['Ungefär en och en halv miljard av världens drygt åtta miljarder människor talar engelska. Är det mer eller mindre än hälften?','Titta på starka ord som ”everyone” och ”only”. Kan du komma på ett undantag?'],
    'Ungefär en och en halv miljard av drygt åtta miljarder talar engelska. Det är många, men mindre än hälften.', { instr:'Välj meningen som stämmer med fakta.' }),
  V('A pupil writes: “English is an official language in Nigeria, so it is the first language of most people there.” What is the mistake?', 'Official and first language are different things.',
    [['English is not used in Nigerian schools or courts.','Vad betyder det att ett språk är officiellt? Var används det då?'],['A country can only have one official language.','Hur många officiella språk har Kenya och Kanada?']],
    ['Det finns två påståenden i meningen. Följer det andra av det första?','Vem bestämmer vilket språk som är officiellt, och var lär man sig sitt förstaspråk?'],
    'Ett officiellt språk används i till exempel skola och domstolar. Förstaspråket lär man sig hemma. I Nigeria talas hundratals språk, och engelska är officiellt språk.', { instr:'Hitta felet i resonemanget.' }),
  V('Answer: “Because Britain had a colony there.” What is the question?', 'Why is English an official language in Ghana?',
    [['Why English is an official language in Ghana?','Frågeordet passar. Men hur ändras ordföljden när en mening med ”is” blir en fråga?'],['When did English become official in Ghana?','Vilket svar väntar man sig på en fråga med ”when”? Hur börjar svaret här?'],['Why does English is official in Ghana?','Frågeordet passar. Behövs ”does” när verbet är ”is”?']],
    ['Vilket frågeord hör ihop med ”because”?','Med am, is och are behövs inget do eller does. I stället byter verbet och personen eller saken plats.'],
    '”Because” svarar på ”why”. Med ”is” byter orden plats: ”English is …” blir ”Why is English …?”', { instr:'Välj frågan som passar till svaret.' }),
  V('What does the example of Irish show?', 'Power can change which language people use.',
    [['A language disappears when children study it.','Vad gör barnen med iriskan i dag? Är språket borta?'],['A small language can never become official.','Vad står det om iriska i det sista stycket?']],
    ['Vad hände med iriskan under det brittiska styret, och vad händer i dag?','”Rule” betyder styre. Vilka bestämde när fler började tala engelska?'],
    'Under brittiskt styre gick allt fler över till engelska. I dag är Irland självständigt, och iriskan har fått stöd som officiellt språk och skolämne.', { ...LAS, figure:SIDES }),
  S('English has many words from other languages. One of them came from India: soft clothes that you wear in bed. The word is ___.', 'pyjamas', ['pajamas','pyjama','pajama'],
    [['nightdress','Det är också något man sover i. Men ordet som söks låter nästan likadant på svenska. Vilket är det?'],['pyjamases','Nästan. Ordet har redan ett -s på slutet. Hur blir det då?'],['pijamas','Du är nära! Den andra bokstaven är en annan. Hur stavas ordet på svenska?']],
    ['Vad har man på sig när man sover?','Ordet är nästan likadant på svenska och börjar på ”p”.'],
    '”Pyjamas” kom till engelskan från hindi och urdu, och är från början persiska. I amerikansk engelska stavas det ”pajamas”.')
];

/* ---------- Ny del: Friends and feelings (engelska-ak7-friends-and-feelings) ---------- */
const BREV = FIG.lastext('Dear Robin', [
  'Last week my friend Tim lent me his headphones. I dropped them, and now one side doesn’t work. Tim doesn’t know. Every time he smiles at me, I feel guilty. What should I do? Sasha',
  'Dear Sasha, I understand that you feel nervous. It’s hard to tell someone bad news. But it was an accident. You could tell him today and say that you are sorry. Maybe you could fix them together. I think you will feel relieved afterwards. Robin'], 'en');
const TEATER = FIG.lastext('A busy friend', [
  'My best friend has joined the drama club. She loves it, and I’m happy for her. But now she is busy three days a week. We haven’t had an argument. I just feel a bit lonely. Is that silly? Alex',
  'It isn’t silly at all. You can be happy for a friend and miss her at the same time. Why don’t you tell her? She may not know how you feel. And if the feeling doesn’t go away, talk to an adult you trust. Robin'], 'en');

const FF1 = [
  V('Mika is going to sing for 200 people tomorrow. How does Mika feel?', 'nervous',
    [['bored','”Bored” betyder uttråkad. Hur kan det kännas före en stor konsert?'],['relieved','”Relieved” betyder lättad, när något är över. Är konserten över?']],
    ['Vad kan man känna i magen före en konsert?','Ordet liknar det svenska ordet.'],
    '”Nervous” betyder nervös. Konserten har inte varit än.'),
  V('How does Sasha feel when Tim smiles?', 'guilty',
    [['angry','Vem har gjort sönder hörlurarna? Är Sasha arg på Tim?'],['proud','”Proud” betyder stolt. Vad har hänt med hörlurarna?']],
    ['Läs meningen som börjar med ”Every time”.','Ordet betyder att man har dåligt samvete.'],
    'Sasha skriver: ”I feel guilty.” Det betyder att ha dåligt samvete.', { ...LAS, figure:BREV }),
  V('Your friend says: ‘I lost my favourite cap.’ What is a kind answer?', 'Oh no, that sounds sad.',
    [['So what? It’s only a cap.','Hur låter det för den som är ledsen?'],['You always lose things.','Hjälper det kompisen just nu?']],
    ['Börja med att visa att du förstår.','Leta efter svaret som handlar om känslan.'],
    '”That sounds sad” visar att du har lyssnat och förstår.'),
  S('You ___ talk to a teacher. (Du skulle kunna …)', 'could', [],
    [['can','Det går också att säga. Men vilket ord betyder ”skulle kunna”?'],['must','”Must” betyder måste. Då låter det som en order. Vilket ord ger ett förslag?']],
    ['Vilket ord betyder ”skulle kunna”?','Det liknar ”would” och börjar på c.'],
    '”You could” betyder ”du skulle kunna” och är ett vänligt sätt att ge ett råd.'),
  V('What does Noor want to do?', 'Send a birthday card',
    [['Buy a new phone','Lyssna efter vad Noor säger efter ”Maybe”.'],['Forget about it','Hur känner sig Noor? Vill Noor låta bli att göra något?']],
    ['Lyssna efter vad Noor glömde.','Efter ”Maybe I could” kommer Noors idé.'],
    'Noor glömde en födelsedag och säger: ”Maybe I could send a card today.”',
    { ...LYSSNA, audio:'Oh no! It was my cousin’s birthday yesterday, and I forgot. I feel guilty. Maybe I could send a card today.' }),
  V('Which advice sounds kindest?', 'Maybe you could try again tomorrow.',
    [['You must try again tomorrow.','Vilket ord gör att det låter som en order?'],['Try again tomorrow!','Det är kort och bestämt. Vilket svar låter mer som ett förslag?']],
    ['Vilket råd låter kompisen välja själv?','Orden ”maybe” och ”could” gör rådet mjukare.'],
    '”Maybe you could …” är ett förslag. Då får den andra välja.'),
  V('She feels ___ because her friend moved to another town.', 'sad',
    [['sadly','Efter ”feel” beskriver ordet personen, inte hur något görs. Hur ser ordet ut då?'],['sadness','Det är namnet på känslan. Vilket ord beskriver hur hon är?']],
    ['Efter ”feel” står ett ord som beskriver personen.','Jämför med ”I feel happy”.'],
    'Efter ”feel” står ett adjektiv: ”She feels sad.”', LUCKA),
  V('Eva found her lost keys. How does she feel?', 'relieved',
    [['disappointed','”Disappointed” betyder besviken. Gick det bra eller dåligt?'],['lonely','”Lonely” betyder ensam. Handlar det om det här?']],
    ['Eva var orolig, men nu är det över.','Ordet betyder lättad.'],
    '”Relieved” betyder lättad: glad för att oron är över.'),
  V('What does ‘advice’ mean?', 'råd',
    [['annons','Det ordet liknar ”advert”. Vad ger Robin i sina svar?'],['äventyr','Det heter ”adventure”. Vad ger Robin i sina svar?']],
    ['Vad ger Robin till dem som skriver?','”You could talk to her” är ett exempel på det.'],
    '”Advice” betyder råd. Man säger ”some advice”, inte ”an advice”.', { optLang:'sv' })
];

const FF2 = [
  V('Why doesn’t Sasha tell Tim right away?', 'It is hard to give bad news.',
    [['Tim is on holiday.','Står det något om det? När ler Tim mot Sasha?'],['Sasha thinks it is funny.','Vilka ord visar hur Sasha känner sig?']],
    ['Läs början av Robins svar.','Leta efter ”It’s hard to …”.'],
    'Robin skriver: ”It’s hard to tell someone bad news.” Sasha är nervös och har dåligt samvete.', { ...LAS, figure:BREV }),
  V('She should ___ to him today.', 'talk',
    [['to talk','Efter ”should” behövs inget litet ord före verbet. Vilket kan du ta bort?'],['talks','Efter ”should” får verbet inget -s, även om det är ”she”. Hur ser det ut då?']],
    ['Vad händer med verbet efter should och could?','Verbet står som i ordlistan, utan to och utan -s.'],
    '”She should talk to him.” Efter should och could står verbet i sin enklaste form.', LUCKA),
  V('What does ‘Why don’t you call her?’ mean?', 'Ring henne, det är ett förslag.',
    [['Berätta varför du inte ringde henne.','Så kan det se ut ord för ord. Men hur används frasen när man ger råd?'],['Du får inte ringa henne.','Finns det något förbud i meningen?']],
    ['Tänk på när man säger det: någon behöver hjälp.','”Why don’t you …?” är ett vänligt sätt att föreslå något.'],
    '”Why don’t you …?” är oftast ett förslag, som svenskans ”Du kan väl …”.', { optLang:'sv' }),
  V('What is Alex’s problem?', 'Alex misses a friend who is busy.',
    [['Alex and the friend had an argument.','Läs meningen med ”argument”. Vad står det precis före?'],['Alex doesn’t like the drama club.','Vad säger Alex om att kompisen har börjat i klubben?']],
    ['Vad är det som har ändrats för Alex?','Kompisen är upptagen tre dagar i veckan.'],
    'Alex är glad för kompisens skull men känner sig lite ensam. De har inte bråkat.', { ...LAS, figure:TEATER }),
  S('How about ___ (ask) her if she is OK?', 'asking', [],
    [['ask','Nästan! Efter ”How about” får verbet en ändelse. Vilken?'],['to ask','Efter ”How about” används inte ”to”. Vilken ändelse får verbet i stället?']],
    ['Vad händer med verbet efter ”How about”?','Det får -ing.'],
    '”How about asking her …?” är ett förslag. Efter ”How about” får verbet -ing.', { instr:'Skriv verbet i rätt form.' }),
  V('What should come first when a friend tells you about a problem?', 'I understand that you feel sad.',
    [['You should have told him yesterday.','Hjälper det att höra vad man borde ha gjort?'],['Let’s talk about something else.','Får kompisen berätta klart då?']],
    ['Först visar man att man har lyssnat.','Vilken mening handlar om hur kompisen känner sig?'],
    'Visa först att du förstår. Efter det orkar man oftare lyssna på ett råd.'),
  V('What is Ravi happy about?', 'Somebody sat down next to him.',
    [['He knows everybody at his new school.','Hur många känner Ravi? Lyssna på början.'],['He is going back to his old school.','Säger Ravi det? Lyssna efter ”today”.']],
    ['Lyssna efter vad som hände på lunchen.','Ravi säger ”but today”. Vad kommer sedan?'],
    'Ravi säger: ”But today a boy sat down next to me at lunch.”',
    { ...LYSSNA, audio:'I started at a new school last week. I don’t know many people, so I feel a bit lonely. But today a boy sat down next to me at lunch. We talked about football.' }),
  V('‘Just stop worrying!’ How can you say it in a kinder way?', 'I can see that you are worried. Do you want to talk?',
    [['You worry too much.','Handlar meningen om hur du kan hjälpa?'],['Everybody worries. It’s nothing.','Känner sig kompisen förstådd då?']],
    ['Ett vänligt svar visar att man har sett känslan.','Kan man också fråga något?'],
    'Du visar att du har sett känslan och frågar i stället för att säga åt någon.'),
  V('Which sentence is right?', 'Can I give you some advice?',
    [['Can I give you an advice?','”Advice” går inte att räkna på engelska. Vad passar i stället för ”an”?'],['Can I give you some advices?','”Some” är bra. Men finns det en form med -s?']],
    ['”Advice” fungerar som ”water”: man säger inte ”a water” om vatten i allmänhet.','Välj ”some” och ingen ändelse.'],
    'Man säger ”some advice” eller ”a piece of advice”. Ordet har ingen form med -s.', { instr:'Välj den mening som är rätt.' })
];

const FF3 = [
  V('Robin says that Alex can feel two things at the same time. Which two?', 'Happy for the friend and lonely',
    [['Angry and jealous','Använder Alex eller Robin de orden? Leta efter känsloorden i texten.'],['Proud and relieved','Finns de orden i texten? Vad skriver Alex om sig själv?']],
    ['Leta efter känsloorden i Alex brev.','Robin skriver: ”You can be happy for a friend and miss her.”'],
    'Alex är glad för kompisens skull och känner sig samtidigt ensam. Båda känslorna får finnas.', { ...LAS, figure:TEATER }),
  V('Which advice is strongest, almost like an order?', 'You must tell her.',
    [['You should tell her.','Det är ett tydligt råd. Finns det ett ord som är ännu starkare?'],['You could tell her.','Det är ett förslag. Vilket ord betyder ”måste”?']],
    ['Ordna orden: could, should, must.','Vilket ord betyder ”måste”?'],
    '”Must” är starkast, ”should” är ett tydligt råd och ”could” är ett förslag.'),
  V('‘He was alone in the library, but he wasn’t lonely.’ What does it mean?', 'Ingen annan var där, men det kändes bra.',
    [['Han kände sig ensam bland många människor.','Då skulle orden byta plats. Vilket av orden är en känsla?'],['Han ville inte vara i biblioteket.','Säger meningen något om det? Vad betyder ”wasn’t lonely”?']],
    ['Ett av orden är en känsla. Vilket?','”Alone” betyder utan andra. ”Lonely” betyder att det känns ensamt.'],
    '”Alone” betyder att ingen annan är där. ”Lonely” är en känsla.', { optLang:'sv' }),
  V('Kim’s friends forgot to ask her to the cinema. Which answer both shows understanding and gives advice?', 'That sounds sad. Maybe you could tell Jo how you feel.',
    [['That sounds sad. I’m sorry.','Början är bra. Finns det något råd?'],['You could tell Jo how you feel.','Rådet är bra. Vad saknas före rådet?']],
    ['Du söker ett svar med två delar.','Del ett: jag förstår. Del två: ett förslag.'],
    'Första meningen visar förståelse. Den andra ger ett förslag med ”maybe” och ”could”.'),
  V('Why does Robin write ‘She may not know how you feel’?', 'To show that the friend may not have done it on purpose',
    [['To say that the friend is a bad friend','Låter Robin arg på kompisen? Vad betyder ”may not know”?'],['To tell Alex to stop feeling lonely','Vad säger Robin om känslan i början av svaret?']],
    ['Vad betyder ”may not know”?','Kanske vet hon inte. Hur ändrar det bilden av kompisen?'],
    'Robin visar att det kan finnas en annan förklaring. Kompisen kanske inte har märkt något.', { ...LAS, figure:TEATER }),
  S('He looked ___ (disappoint) when the match was cancelled.', 'disappointed', [],
    [['disappointing','Så beskriver man matchen eller nyheten. Hur beskriver man den som känner det?'],['disappoint','Det är verbet. Vilken ändelse får ordet när det beskriver en person?']],
    ['Beskriver ordet personen eller matchen?','Känslan får -ed. Det som orsakar känslan får -ing.'],
    '”He looked disappointed.” Med -ed beskriver man hur någon känner sig. ”The news was disappointing” beskriver nyheten.', { instr:'Skriv ordet i rätt form.' }),
  V('What does Billie decide to do?', 'Go to both parties',
    [['Stay at home','Det tänker Billie först. Vad säger Billie efter ”But then”?'],['Choose the best party','Väljer Billie en av festerna? Lyssna efter tiderna.']],
    ['Lyssna efter vad Billies syster föreslår.','Billie säger två tider: fem och sju.'],
    'Billie säger: ”I can go to Max’s party at five and to Lo’s party at seven.”',
    { ...LYSSNA, audio:'Two friends asked me to different parties on the same evening. First I wanted to stay at home. But then my sister said: Why don’t you go to both? So I can go to Max’s party at five and to Lo’s party at seven.' }),
  V('A friend tells you about something that sounds dangerous. What is the best thing to say?', 'I’m glad you told me. Let’s talk to an adult together.',
    [['I promise I won’t tell anyone.','Vad händer om kompisen behöver hjälp av en vuxen?'],['Maybe you could wait and see.','Passar det när något är farligt? Vem kan hjälpa på riktigt?']],
    ['Ska en kompis behöva lösa något farligt själv?','Visa att du bryr dig och ta hjälp av någon vuxen.'],
    'När något är farligt räcker inte ett råd från en kompis. Då behövs en vuxen, och ni kan gå tillsammans.'),
  V('Which sentence gives a reason for the advice?', 'You could tell him today, because he will find out anyway.',
    [['You could tell him today, or maybe tomorrow.','Här finns två förslag. Får du veta varför?'],['You could tell him today, and you could call him.','Här finns två förslag. Vilket ord brukar visa ett skäl?']],
    ['Vilket litet ord betyder ”eftersom”?','Leta efter ”because”.'],
    '”Because” visar skälet: han får veta det ändå.')
];

omrade({ arskurs:'7', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak7-life-online', spar:1, uppgift:L1[1] },
    { del:'engelska-ak7-english-in-the-world', spar:1, uppgift:W1[4] },
    { del:'engelska-ak7-friends-and-feelings', spar:1, uppgift:FF1[5] },
    { del:'engelska-ak7-life-online', spar:2, uppgift:L2[4] },
    { del:'engelska-ak7-english-in-the-world', spar:2, uppgift:W2[2] },
    { del:'engelska-ak7-friends-and-feelings', spar:2, uppgift:FF2[1] },
    { del:'engelska-ak7-life-online', spar:3, uppgift:L3[5] },
    { del:'engelska-ak7-english-in-the-world', spar:3, uppgift:W3[5] }
  ],
  delar:{
'engelska-ak7-life-online': {
  titel:'Life online',
  forklaring:[
    'När du berättar om vanor på engelska använder du [[present simple]]. Med he, she, it eller ett namn får verbet -s: ”I watch”, men ”she watches”.',
    'Små ord visar hur ofta något händer: always (alltid), [[usually]], often (ofta), sometimes (ibland), [[rarely]] och never (aldrig). De står före verbet: ”He never shares his password.” Med am, is och are står de efter: ”She is often online.”',
    'I frågor och nekande meningar behövs do eller does: ”Does she post photos?” ”No, she doesn’t post photos.” Efter does och doesn’t har verbet inget -s.',
    'Ord som är bra att kunna: [[post]], [[share]], [[follow]], [[block]], [[screen time]], [[privacy]] och [[password]]. Se upp för [[falska vänner|falsk vän]], som ”actually”.'
  ],
  exempel:{ titel:'Exempel: Berätta vad någon brukar göra', steg:[
    'Du vill säga: Sara spelar ofta spel på nätet.',
    'Det är en vana, så du använder present simple.',
    'Sara är en person (she). Då får verbet -s: ”plays”.',
    '”Often” står före verbet: ”Sara often plays games online.”',
    'Lägg till ett skäl med because: ”She likes it because she can talk to her friends.”'] },
  ord:{
    'present simple':'Verbformen för vanor och fakta: I play, she plays.',
    'usually':'Oftast, brukar.',
    'rarely':'Sällan, inte ofta.',
    'post':'Lägga upp något på nätet, till exempel en bild eller en text.',
    'share':'Dela något med andra.',
    'follow':'Följa någon på nätet.',
    'block':'Blockera, alltså stoppa någon från att kontakta en.',
    'screen time':'Skärmtid, alltså hur länge man använder en skärm.',
    'privacy':'Integritet, alltså att få ha saker för sig själv.',
    'password':'Lösenord.',
    'falsk vän':'Ett ord som liknar ett svenskt ord men betyder något annat.'
  },
  antal:8,
  spar:{ 1:L1, 2:L2, 3:L3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 5–8 meningar på engelska om hur en person använder nätet. Välj någon ur en bok eller film, eller hitta på en person. Du behöver inte skriva om dig själv. Berätta vad personen gör och hur ofta, en bra sak, en mindre bra sak och ett råd.',
    checklista:['Har du skrivit 5–8 meningar?','Har du med minst två av orden always, usually, often, sometimes, rarely och never?','Har verben -s efter he, she eller ett namn?','Har du med en bra sak och en mindre bra sak, och minst ett because?','Ger du ett råd med You could eller You should?'],
    exempel:'Sam usually goes online after school. He often …',
    modell:{
      1:'Ella usually goes online after school. She often watches videos about horses. She likes the internet because she learns new things. But she sometimes forgets the time. Ella, you could set an alarm on your phone.',
      2:'Yusuf usually plays an online game after dinner. He often talks to his friends in the game, and he never shares his password. One good thing is that he practises his English, because some of the players live in other countries. One bad thing is that he sometimes goes to bed late. Then he feels tired at school. Yusuf, you could stop playing at nine, because you need your sleep.',
      3:'Nora loves drawing, and she usually posts a new picture every Friday. She often gets kind comments, and she always answers them. The best thing is that she learns from other artists, because they share tips with her. However, she sometimes checks her phone every five minutes to count the likes. She doesn’t enjoy that, because it makes her nervous about her pictures. Nora, you could turn off the likes and only read the comments. You should also show your drawings to a friend, because it is nice to talk about them face to face.'
    }
  }
},
'engelska-ak7-english-in-the-world': {
  titel:'English around the world',
  forklaring:[
    'Man kan dela in länder i tre grupper. I till exempel Storbritannien, Irland, USA och Australien är engelska [[förstaspråk|first language]] för de flesta. I till exempel Indien, Nigeria och Kenya är engelska ett [[officiellt språk|official language]], men de flesta har ett annat förstaspråk. I Sverige och många andra länder är engelska ett [[främmande språk|foreign language]].',
    'Ungefär en och en halv miljard människor talar engelska. Bara ungefär en av fyra har det som förstaspråk.',
    'Engelskan spreds först genom det brittiska [[imperiet|empire]]. Människorna i [[kolonierna|colony]] fick ofta inte välja. Under 1900-talet spred USA:s filmer, musik och företag engelskan ännu mer, och i dag gör nätet, forskningen och resandet det.',
    'Människor med olika förstaspråk använder ofta engelska med varandra. Då är engelskan ett [[lingua franca]]. Kom ihåg att språk och länder har stor bokstav på engelska: ”English”, ”Swedish”, ”Kenya”.'
  ],
  exempel:{ titel:'Exempel: I vilken grupp hör Ghana hemma?', steg:[
    'Fråga 1: Är engelska officiellt språk i Ghana? Ja, det används i till exempel domstolar och skolor.',
    'Fråga 2: Har de flesta engelska som förstaspråk? Nej, de flesta talar ett annat språk hemma.',
    'Ghana hör till gruppen ”official language”.',
    'Säg det på engelska: ”English is an official language in Ghana, but most people have another first language.”'] },
  ord:{
    'first language':'Förstaspråk, alltså det språk man lär sig först, som barn.',
    'official language':'Officiellt språk, alltså ett språk som används i till exempel skola, domstolar och regering.',
    'foreign language':'Främmande språk, alltså ett språk man lär sig i till exempel skolan.',
    'empire':'Imperium, alltså när ett land styr över många andra.',
    'colony':'Koloni, alltså ett land eller område som styrs av ett annat land.',
    'lingua franca':'Ett gemensamt språk för människor som har olika förstaspråk.',
    'independent':'Självständig, alltså när ett land styr sig självt.',
    'court':'Domstol.',
    'government':'Regering, alltså de som styr ett land.'
  },
  antal:8,
  spar:{ 1:W1, 2:W2, 3:W3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 5–8 meningar på engelska: Where do people speak English, and why is it a world language? Berätta om minst två länder och ge två skäl till att engelska är ett världsspråk.',
    checklista:['Har du skrivit 5–8 meningar?','Berättar du om minst två länder och hur engelska används där?','Ger du två skäl till att engelska är ett världsspråk?','Har du med ordet because?','Har länder och språk stor bokstav?'],
    exempel:'English is the first language of most people in Australia. In Kenya, …',
    modell:{
      1:'Most people in Australia speak English as their first language. In Sweden, we learn English at school. English is a world language because Britain had many colonies. Another reason is American films and music. I use English when I play games.',
      2:'English is the first language of most people in Ireland. In India, it is an official language, but most people speak other languages at home. English is a world language because Britain had an empire with colonies on many continents. The people there often had no choice. Another reason is the USA. American films, music and companies spread English in the 1900s. Today people from different countries often use English when they meet.',
      3:'English has different roles in different countries. In New Zealand, it is the first language of most people. In Nigeria, it is an official language, but people speak hundreds of other languages too. English spread mainly because Britain built an empire and used its own language in the colonies. Later, the USA became powerful, and its films and companies took English even further. Today a pupil in Sweden and a pupil in Japan can understand each other because they both study English. That is useful, but I think we should also protect smaller languages, because a language carries people’s stories.'
    }
  }
},
'engelska-ak7-friends-and-feelings': {
  titel:'Friends and feelings',
  forklaring:[
    'När någon berättar om ett problem kan du göra tre saker: lyssna, visa att du förstår och ge ett [[råd|advice]].',
    'Visa att du förstår: ”That sounds hard.” ”I understand that you feel sad.” Efter feel, look och sound står ett [[adjektiv]]: nervous, [[lonely]], [[guilty]], disappointed, [[relieved]].',
    'Ge ett vänligt råd: ”You could talk to her.” ”Maybe you should tell him.” ”Why don’t you ask?” Efter could och should står verbet utan to och utan -s.',
    'Must är starkare och kan låta som en order. Och en kompis behöver inte lösa allt. Om något är allvarligt är det bäst att prata med en vuxen.'
  ],
  exempel:{ titel:'Exempel: Svara på ett brev', steg:[
    'Brevet: ”I forgot my friend’s concert. She looked sad. Milo”',
    'Hur känner sig Milo? Troligen guilty.',
    'Visa att du förstår: ”I understand that you feel guilty.”',
    'Ge ett råd: ”You could say sorry and ask how it was.”',
    'Avsluta vänligt: ”I’m sure she will be happy that you asked.”'] },
  ord:{
    'advice':'Råd. På engelska säger man some advice, inte an advice.',
    'adjektiv':'Ord som beskriver, till exempel sad, happy och nervous.',
    'lonely':'Ensam, som en känsla. Alone betyder bara att ingen annan är där.',
    'guilty':'Att ha dåligt samvete.',
    'relieved':'Lättad, alltså glad för att oron är över.'
  },
  antal:8,
  spar:{ 1:FF1, 2:FF2, 3:FF3 },
  skriv:{ lang:'en',
    uppgift:'Svara på det här brevet på engelska med 5–8 meningar. Kim är en påhittad person.\n\nDear Robin, My friends went to the cinema on Saturday, and nobody asked me. I saw their photos. Jo says that they forgot. I feel sad. Kim',
    checklista:['Har du skrivit 5–8 meningar?','Visar du först att du förstår hur Kim känner sig?','Ger du minst ett råd med could, should eller Why don’t you …?','Står verbet utan to och utan -s efter could och should?','Slutar brevet vänligt?'],
    exempel:'Dear Kim, That sounds hard. I understand that …',
    modell:{
      1:'Dear Kim,\nThat sounds hard. I understand that you feel sad. You could talk to Jo. Maybe you could say that you want to come next time. I hope you feel better soon.\nRobin',
      2:'Dear Kim,\nThat sounds sad. It hurts to see photos when you were not there. Maybe Jo really forgot, but you can still tell her how you feel. You could say: ‘I felt left out on Saturday.’ Why don’t you also ask them to do something next weekend? I think Jo will be glad that you told her.\nRobin',
      3:'Dear Kim,\nI’m sorry that you had to find out from a photo. It is easy to understand that you feel sad. There are two things you could do. You could talk to Jo alone, because it is often easier than talking to a whole group. She may not know how much it hurt. You could also plan something yourself and ask them to join you. If it happens again and again, talk to an adult you trust. You haven’t done anything wrong, and you don’t have to solve this alone.\nRobin'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception === */
/* Alla noveller, intervjuer och meddelanden är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg). Frågan är på engelska om inget annat anges. */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', lang:'en', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
const SV = { lang:undefined };                       /* svensk fråga, svenska alternativ */
const SVEN = { lang:undefined, optLang:'en' };       /* svensk fråga, engelska alternativ */

/* ---------- Del 1: Listen for gist and detail (engelska-ak7-gist-and-detail) ---------- */
const CYKEL = { instr:'Lyssna på meddelandet och svara på frågan.', audio:'Hello, this is a message for Sam. Your bike is ready at the repair shop. The repair cost two hundred and fifty kronor. We are open until five today, but tomorrow we close at three.' };
const UTFLYKT = { instr:'Lyssna på utropet och svara på frågan.', audio:'Good morning, everyone. Today’s school trip is cancelled because of the storm. Instead, we will have normal lessons. Lunch will be served thirty minutes earlier than usual.' };
const AHMED = { instr:'Lyssna på Ahmed och svara på frågan.', audio:'My name is Ahmed. I moved to Sweden two years ago. At first I didn’t understand anything at school, but my classmates helped me a lot. Now my best friend is Erik, who sat next to me on my first day.' };
const TAG = { instr:'Lyssna på utropet och svara på frågan.', audio:'Attention, please. The ten fifteen train to York will leave from platform six today, not from platform two. The train is about twenty minutes late because of a problem with the doors. There is free water in the waiting room. We are sorry for the delay.' };
const ODLING = { instr:'Lyssna på intervjun och svara på frågan.', audio:'This is School Radio. I’m Ella, and my guest today is Yusuf. Yusuf, what do you do after school? Well, Ella, I look after the school garden with four friends. We meet every Monday and Thursday. And why did you start, Yusuf? Because the garden was empty, and nobody used it. Now we grow tomatoes and beans, and the school kitchen cooks them for lunch.' };
const LASARE = { instr:'Lyssna på intervjun och svara på frågan.', audio:'Welcome back to School Radio. With me is Hiba, who reads stories to younger pupils. Hiba, were you nervous the first time? Oh yes! My hands were shaking, and I read much too fast. But when I closed the book, a little boy shouted, “Again, please!” Then I understood something. They didn’t need a perfect reader. They just wanted a good story. I still get nervous, but now I read slowly.' };
const LORDAG = { instr:'Lyssna på meddelandet och svara på frågan.', audio:'Hi Maja, it’s Noah. It’s about Saturday. We said two o’clock at the swimming pool, but the pool is closed for repairs. Let’s go to the climbing centre instead. My cousin says you can borrow shoes there. It opens at one, so let’s meet outside at ten to one. Oh, and bring a sandwich, because the café is small and always full. Bye!' };

const G1 = [
  V('What is the message mainly about?', 'A bike that is ready to collect',
    [['A bike that is for sale','Vad har verkstaden gjort med cykeln? Vems är den?'],['A bike that is missing','Var är cykeln nu? Vet Sam det efter meddelandet?']],
    ['Vem ringer, och vad vill den personen berätta för Sam?','Det räcker att förstå helheten. ”Repair” betyder reparation. Vad kan Sam göra nu?'],
    'Verkstaden berättar att Sams cykel är lagad och klar: ”Your bike is ready at the repair shop.” Priset och tiderna är detaljer.', CYKEL),
  V('When does the shop close tomorrow?', 'At three',
    [['At five','Vilken dag gäller den tiden: i dag eller i morgon?'],['At two','Hör du den tiden som ett klockslag? Var i meddelandet handlar det om i morgon?']],
    ['Vilket ord i frågan visar vilken dag det gäller?','Du hör två tider. Den ena hör till ”today” och den andra till ”tomorrow”.'],
    '”Tomorrow we close at three.” Klockan fem gäller i dag.', CYKEL),
  () => numQ({ lang:'en', ...CYKEL, instr:'Lyssna på meddelandet. Skriv svaret som ett tal.', prompt:'How many kronor did the repair cost?', answer:250,
    wrongs:[[215,'”Fifteen” och ”fifty” låter nästan likadant. Vilket av dem hör du?'],[200,'Du har hört början av talet. Vad kommer efter ”two hundred and”?'],[50,'Du har hört slutet av talet. Vad kommer före ”fifty”?']],
    hints:['Vilken sorts svar söker du: en tid, ett namn eller ett antal?','Lyssna efter ett tal direkt före ordet ”kronor”. ”Hundred” betyder hundra.'],
    solution:'”Two hundred and fifty kronor” är 250 kronor.' }),
  V('Why is the school trip cancelled?', 'Because of the weather',
    [['Because of a problem with the bus','Säger rösten något om en buss? Vilket ord kommer efter ”because of”?'],['Because of a change in the kitchen','Lunchen ändras också, men är det orsaken till att resan ställs in?']],
    ['Vilket litet ord brukar komma före ett skäl på engelska?','Lyssna efter ”because of”. Orden efter det visar skälet. Passar de ihop med något av svaren?'],
    '”Because of the storm”: det är storm, alltså dåligt väder. I svaret står det med ett annat ord än i utropet.', UTFLYKT),
  V('Which title fits the announcement best?', 'New plans for today',
    [['A great day out','Blir det någon utflykt i dag?'],['What to eat at school','Lunchen nämns, men är det vad hela utropet handlar om?']],
    ['Vad behöver alla på skolan veta efter utropet?','”Cancelled” betyder inställd. ”Instead” betyder i stället. Vilken titel täcker hela utropet?'],
    'Utflykten är inställd, det blir vanliga lektioner och lunchen är tidigare. Allt handlar om att dagen får en ny plan.', UTFLYKT),
  V('Who is Erik?', 'Ahmed’s best friend',
    [['Ahmed’s teacher','Var satt Erik den första dagen? Vad kallar Ahmed Erik?'],['Ahmed’s brother','Talar Ahmed om sin familj? Vad kallar Ahmed Erik?']],
    ['Vad behöver du lyssna efter när frågan börjar med ”who”?','Lyssna efter namnet Erik. Vad säger Ahmed precis före och efter namnet?'],
    '”Now my best friend is Erik.” Erik satt bredvid Ahmed den första dagen.', AHMED),
  V('Where does the train to York leave from today?', 'Platform six',
    [['Platform two','Lyssna på det lilla ordet ”not”. Vilken plattform gäller inte i dag?'],['Platform ten','Talet tio hör till något annat i utropet. Vad är det som är 10.15?']],
    ['Vilket ord kommer före det nummer du söker?','Du hör ”platform” två gånger. Vad ändrar ordet ”not”?'],
    '”From platform six today, not from platform two.” Tåget går alltså från plattform sex.', TAG),
  V('Vad gör du när du lyssnar efter ”gist”?', 'Tar reda på vad det mest handlar om',
    [['Skriver ner varje tal och namn','Är tal och namn helheten eller detaljer?'],['Översätter ett ord i taget','Hinner man det medan någon pratar? Vad behöver man förstå först?']],
    ['Vad vill du veta först när någon börjar prata: helheten eller småsakerna?','”Gist” och ”detail” är varandras motsatser här. Vilket svar handlar inte om små uppgifter?'],
    '”Gist” är helheten: vem som pratar och vad det handlar om. Tal, namn och tider är detaljer.', { ...SV, instr:'Tänk på hur du lyssnar.' }),
  V('Frågan är: ”How many pupils help?” Vad ska du lyssna efter?', 'Ett antal',
    [['En plats','Vilket frågeord hör ihop med en plats?'],['Ett skäl','Vilket frågeord hör ihop med ett skäl?'],['Ett klockslag','Vilket frågeord hör ihop med en tid?']],
    ['Vad betyder ”how many” på svenska?','Tänk ut ett möjligt svar på frågan. Vilken sorts ord blir det?'],
    '”How many” betyder hur många. Svaret blir ett tal, till exempel ”six”.', { ...SV, instr:'Tänk på hur du lyssnar.' })
];

const G2 = [
  V('What is the interview mainly about?', 'Pupils who grow food at school',
    [['A kitchen that needs more staff','Köket nämns, men vad gör köket? Vem är det som intervjuas?'],['A boy who sells vegetables at a market','Vart tar grönsakerna vägen enligt Yusuf?']],
    ['Vem intervjuas, och vad gör den personen efter skolan?','Lyssna efter ord som kommer tillbaka eller hör ihop: ”garden”, ”grow”, ”tomatoes”.'],
    'Yusuf och fyra kompisar sköter skolans trädgård och odlar tomater och bönor. Det är helheten.', ODLING),
  V('When does the group meet?', 'On Mondays and Thursdays',
    [['On Mondays and Tuesdays','”Tuesday” och ”Thursday” kan låta lika. Hur börjar ordet du hör?'],['On all school days','Säger Yusuf ”every day”, eller nämns vissa dagar?']],
    ['Vilken sorts svar söker du när frågan börjar med ”when”?','Lyssna efter namn på veckodagar. Lyssna noga på hur varje namn börjar.'],
    '”We meet every Monday and Thursday.” Thursday är torsdag, Tuesday är tisdag.', ODLING),
  V('Why did Yusuf start?', 'The garden was not used.',
    [['The kitchen asked for help.','Köket använder grönsakerna nu. Var det därför Yusuf började?'],['His friends had nowhere to meet.','Kompisarna är med, men vad säger Yusuf om trädgården?']],
    ['Vad säger Ella precis innan skälet kommer?','Lyssna efter ”because”. Vad berättar Yusuf direkt efter det?'],
    '”Because the garden was empty, and nobody used it.” Svaret säger samma sak med andra ord.', ODLING),
  V('What is different about lunch today?', 'It is earlier.',
    [['It is later.','Vad är skillnaden mellan ”earlier” och ”later”? Vilket hör du?'],['It is cancelled.','Något är inställt, men är det lunchen?'],['It is shorter.','”Thirty minutes” säger inte hur lång lunchen är. Vad säger det?']],
    ['Vilken del av utropet handlar om lunchen?','Lyssna på ordet efter ”thirty minutes”. Handlar det om före eller efter den vanliga tiden?'],
    '”Thirty minutes earlier than usual” betyder trettio minuter tidigare än vanligt. Det är utflykten som är inställd.', UTFLYKT),
  V('How did Ahmed probably feel in his first lessons?', 'Confused',
    [['Bored','Säger Ahmed något om att det var tråkigt? Vad säger Ahmed om att förstå?'],['Proud','Vad kunde Ahmed inte göra i början? Hur känns det?'],['Angry','Vad säger Ahmed om sina klasskamrater?']],
    ['Vad säger Ahmed om den första tiden i skolan?','Ahmed säger inte känslan rakt ut. Hur känns det när man inte förstår vad som sägs?'],
    '”At first I didn’t understand anything.” Då är det troligt att Ahmed kände sig förvirrad, ”confused”.', AHMED),
  V('Who is the announcement most important for?', 'People travelling to York',
    [['People arriving from York','Ska tåget till York eller från York?'],['People looking for a drink of water','Vattnet nämns, men vad har ändrats i dag? Vem behöver veta det?']],
    ['Vad skulle hända om man missade utropet?','Lyssna på början. Vart ska tåget gå, och vad har ändrats?'],
    'Tåget till York går från en annan plattform och är försenat. Det behöver de som ska åka dit veta.', TAG),
  V('Why is the train late?', 'Something is wrong with the doors.',
    [['The platform is being repaired.','Plattformen har bytts, men vad säger rösten efter ”because of”?'],['The waiting room is full of people.','Vad säger rösten om väntrummet? Är det ett skäl?']],
    ['Vilket ord brukar komma före ett skäl?','Lyssna efter ”because of”. Vad är det som inte fungerar som det ska?'],
    '”Because of a problem with the doors.” Plattformen och vattnet i väntrummet är andra detaljer.', TAG),
  V('Du lyssnar för första gången och hör ett ord du inte kan. Vad är bäst att göra?', 'Lyssna vidare och ta fasta på helheten',
    [['Fundera på ordet tills du kommer på det','Vad händer med resten av det som sägs medan du funderar?'],['Sluta lyssna och vänta på andra gången','Vad missar du om du inte lyssnar klart?']],
    ['Vad är målet med den första lyssningen?','Man behöver inte förstå alla ord. Vad kan hjälpa dig att gissa ordet senare?'],
    'Första gången lyssnar du efter ”gist”. Sammanhanget hjälper dig ofta att gissa ordet, och du får lyssna igen.', { ...SV, instr:'Tänk på hur du lyssnar.' }),
  V('Vilken fråga handlar om ”gist”?', 'What do they mostly talk about?',
    [['How many people help them?','Vilken sorts svar får du: ett tal eller en sammanfattning?'],['What time does it open on Friday?','Vilken sorts svar får du: ett klockslag eller en sammanfattning?'],['What is the name of the teacher?','Vilken sorts svar får du: ett namn eller en sammanfattning?']],
    ['Vilken fråga kan du svara på efter att ha lyssnat en enda gång?','Tre av frågorna kan besvaras med ett enda ord eller tal. Vilken kan inte det?'],
    'Frågan om vad de mest pratar om gäller helheten. De andra gäller ett antal, en tid och ett namn, alltså detaljer.', { ...SVEN, instr:'Skilj på gist och detail.' })
];

const G3 = [
  V('What is Hiba’s main message?', 'A good story matters more than perfect reading.',
    [['You should wait until you no longer feel nervous.','Är Hiba fortfarande nervös? Läser Hiba ändå?'],['Young children only listen when you read fast.','Hur läser Hiba nu, jämfört med den första gången?']],
    ['Vad förstod Hiba efter den första gången?','Budskapet är det Hiba vill att andra ska ta med sig. Vad betydde mest för barnen?'],
    'Hiba säger att barnen inte behövde en perfekt läsare utan ville ha en bra berättelse. Nervositeten är en detalj som stöder budskapet.', LASARE),
  V('Why was the little boy’s shout important to Hiba?', 'It showed that he had enjoyed the story.',
    [['It showed that he had not been listening.','Skulle någon som inte lyssnade be om att få höra boken igen?'],['It showed that Hiba had read the wrong book.','Vilken bok ville pojken höra efteråt?']],
    ['Vad ropade pojken, och när gjorde han det?','Hiba säger inte rakt ut vad ropet betydde. Varför vill man höra något en gång till?'],
    'Pojken ropade ”Again, please!” när boken var slut. Man vill höra något igen när man tycker om det.', LASARE),
  V('What is different about Hiba’s reading now?', 'It is slower than before.',
    [['It is for older pupils.','Vilka läser Hiba för? Säger Hiba att det har ändrats?'],['It is no longer scary at all.','Lyssna på ordet ”still”. Vad säger det om nervositeten?']],
    ['Vad säger Hiba om den första gången, och vad säger Hiba om nu?','Jämför orden som beskriver läsningen i början och i slutet. ”Still” betyder fortfarande.'],
    'Första gången läste Hiba ”much too fast”. Nu säger Hiba ”I read slowly”, men Hiba blir fortfarande nervös.', LASARE),
  V('Why is Noah calling?', 'To change their plan',
    [['To cancel their meeting','Ska de inte ses alls, eller ska de göra något annat?'],['To ask for Maja’s help','Vad vill Noah att Maja ska göra på lördag?']],
    ['Vad hade de bestämt från början, och vad gäller nu?','Lyssna efter ”instead”, som betyder i stället.'],
    'Badet är stängt, så Noah föreslår klätterhallen och en ny tid. De ska fortfarande ses.', LORDAG),
  V('What time are they going to meet?', 'At 12.50',
    [['At 1.10','Betyder ”ten to one” före eller efter klockan ett?'],['At 1.00','Vad är det som händer klockan ett?'],['At 2.00','Vilken plan hörde den tiden till: den gamla eller den nya?']],
    ['Du hör flera tider. Vilken av dem hör ihop med ordet ”meet”?','”To” i en tid betyder före den hela timmen, och ”past” betyder efter.'],
    '”Ten to one” är tio minuter före ett, alltså 12.50. Klockan ett öppnar klätterhallen, och två var den gamla tiden.', LORDAG),
  V('Why should Maja bring a sandwich?', 'It may be hard to get a seat at the café.',
    [['The café does not open until the afternoon.','Vilken tid nämns för caféet? Vilka två ord beskriver det?'],['The café does not sell anything she likes.','Säger Noah något om vad Maja tycker om?']],
    ['Vilket skäl ger Noah, och vad betyder det i praktiken?','Caféet är ”small and always full”. Vad händer när man kommer dit?'],
    'Ett litet café som alltid är fullt har troligen inga lediga platser. Slutsatsen står inte rakt ut, men skälet ger stöd för den.', LORDAG),
  V('Which detail could Maja miss and still find Noah in time?', 'Who told Noah about the shoes',
    [['Which building they are going to','Vart skulle Maja gå utan den uppgiften?'],['Where they will wait for each other','Vad är det Maja ska hitta på plats?'],['How early they are going to meet','När skulle Maja komma utan den uppgiften?']],
    ['Vad måste Maja veta för att komma rätt?','Pröva att ta bort en uppgift i taget. När fungerar planen ändå?'],
    'Maja behöver veta plats och tid. Att det var Noahs kusin som berättade om skorna är en detalj som inte påverkar planen.', LORDAG),
  V('Elias skriver hela meningar under den andra lyssningen och missar flera svar. Vilket råd hjälper mest?', 'Skriv bara nyckelord, som tider och namn.',
    [['Skriv snabbare så att allt kommer med på pappret.','Hinner man skriva allt som sägs? Vad händer med lyssnandet?'],['Läs frågorna först när ljudet har tagit slut.','Hur vet Elias då vad som är viktigt att lyssna efter?']],
    ['Vad gör att Elias missar svaren?','Vad behöver finnas i anteckningarna för att Elias ska kunna svara på frågorna efteråt?'],
    'Medan man skriver en hel mening fortsätter ljudet. Nyckelord går snabbt att skriva, och resten kan man fylla i efteråt.', { ...SV, instr:'Välj det bästa rådet.' }),
  V('I en intervju säger Amira: ”We collected books for a school, but the first week was a disaster.” Vilken följdfråga visar bäst att du har lyssnat?', 'What went wrong in the first week?',
    [['Did you collect books or something else?','Har Amira redan svarat på den frågan?'],['What is your favourite subject at school?','Hör frågan ihop med det Amira just berättade?']],
    ['Vad skulle du vilja veta mer om efter det Amira säger?','”Disaster” betyder katastrof. En bra följdfråga bygger på en detalj men frågar efter något nytt.'],
    'Frågan bygger på detaljen om den första veckan och ger ny information. Den om böcker har Amira redan svarat på.', { ...SVEN, instr:'Välj den bästa följdfrågan.' })
];

/* ---------- Del 2: Reading a short story (engelska-ak7-short-story) ---------- */
const NYA = FIG.lastext('The New Girl', [
  'It was the first day after the summer holiday. Maya walked into her new classroom and looked around. Her family had moved from Gothenburg to a small town in the north, and everything felt strange.',
  '“You can sit next to Leo,” said the teacher. Leo moved his pencil case to make room.',
  'During the break, Maya stood alone by the wall. Some girls were playing football, and the ball rolled towards her. She kicked it back, hard and straight.',
  '“Wow! Do you want to play with us?” one of them shouted.',
  'Maya hesitated for a second. Then she nodded and ran onto the field.',
  'After school, Leo walked with her to the bus stop. “We have football training on Thursdays,” he said. “You should come.” Maya smiled for the first time that day.'], 'en');
const VASKAN = FIG.lastext('The Wrong Rucksack', [
  'The last bus from the sports hall was almost empty. It was dark outside, and there was snow on the windows.',
  'Omar opened his rucksack to find his phone. Instead, he found two tiny ballet shoes and a drawing of a cat. His heart sank. This was not his bag!',
  'He turned the drawing over. “For Grandma. See you at my show tomorrow! Love, Alma,” it said.',
  'At the next stop, Omar told the driver, who called the sports hall.',
  '“There’s a little girl here with her dad,” said a voice. “She has the wrong rucksack, and she’s crying.”',
  '“Please tell her that the shoes are safe,” said Omar.',
  'Early the next morning, they swapped bags at the sports hall. Alma gave Omar a new drawing. It showed a boy, a bus and two very small shoes.'], 'en');
const SCENEN = FIG.lastext('Behind the Curtain', [
  'It smelled of dust and old wood behind the curtain. Somewhere a door closed. Then the lights went out.',
  '“Nobody move,” whispered Sara. On the other side, the audience was waiting. The play was going to start in five minutes.',
  'I was the one with the torch. I was also the one who had said, “I’ve checked it. It works.” I pressed the button. Nothing happened.',
  'For a moment I wanted to blame the torch. Then I said, “I never checked it. I’m sorry.”',
  'It was quiet. Then Sara laughed softly. “I never learned my last line,” she said. “I forgot the hats,” said Ali. Suddenly the dark didn’t feel so dark.',
  'When the lights came back, we had no torch, no hats and half a line. It was our best show ever.'], 'en');
const LAS = 'Läs novellen och välj det svar som passar bäst.';
const N = { instr:LAS, figure:NYA }, R = { instr:LAS, figure:VASKAN }, S = { instr:LAS, figure:SCENEN };

const S1 = [
  V('Where did Maya’s family live before?', 'In Gothenburg',
    [['In a small town in the north','Är det dit de har flyttat, eller därifrån?'],['In Stockholm','Nämns den staden i novellen? Vilket ortnamn hittar du?']],
    ['Vilken del av novellen berättar om familjens flytt?','”Moved from … to …” betyder flyttade från … till …'],
    '”Her family had moved from Gothenburg to a small town in the north.” Efter ”from” står platsen de lämnade.', N),
  V('What is the setting at the beginning of the story?', 'A bus on a winter evening',
    [['A sports hall in the morning','Den platsen kommer med senare. Var är Omar när novellen börjar?'],['A theatre before a show','Föreställningen nämns, men är någon i novellen där?']],
    ['Vilka två saker berättar ”setting” om?','Läs det första stycket. Var är Omar, och hur ser det ut utanför?'],
    'Omar sitter på den sista bussen. Det är mörkt ute och snö på rutorna. ”Setting” är var och när det händer.', R),
  V('What is Omar’s problem?', 'He has somebody else’s bag.',
    [['He has missed the last bus.','Var sitter Omar när novellen börjar?'],['He has left his drawing at home.','Vems är teckningen?']],
    ['Vad letar Omar efter, och vad hittar Omar i stället?','Problemet kommer ofta tidigt i en novell. Vad är det som inte stämmer med ryggsäcken?'],
    '”This was not his bag!” Omar har fått med sig fel ryggsäck, och det är problemet som ska lösas.', R),
  V('Who do the ballet shoes belong to?', 'Alma',
    [['Alma’s grandma','Vem ska dansa, och vem ska titta på?'],['The bus driver','Var fanns skorna? Vems teckning låg bredvid dem?']],
    ['Vilket namn står på samma ställe som skorna låg?','På teckningen står det ”my show”. Vem har skrivit det?'],
    'Alma har skrivit ”See you at my show tomorrow!” på teckningen. Det är alltså Alma som ska dansa.', R),
  V('Vad betyder ”setting” i en novell?', 'Var och när det händer',
    [['Vilka som är med','Vad kallas personerna i en novell på engelska?'],['Hur det slutar','Vad kallas slutet på engelska?'],['Vad som går fel','Vad kallas det som ska lösas i en novell?']],
    ['Tänk på en film. Vad ser du i den allra första bilden?','”It was a grey Tuesday in the school library” är ett exempel på setting. Vad får du veta?'],
    '”Setting” är platsen och tiden. Personerna heter ”characters”, slutet ”ending” och det som ska lösas ”problem”.', { ...SV, instr:'Välj rätt förklaring.' }),
  V('Why did one of the girls shout “Wow!”?', 'Maya’s kick was really good.',
    [['Maya scored a goal in the match.','Var Maya med i matchen när flickan ropade?'],['The ball hit the girl on the arm.','Vart rullade bollen, och vad gjorde Maya med den?']],
    ['Vad hände precis innan flickan ropade?','Läs hur Maya sparkade bollen: ”hard and straight”.'],
    'Maya sparkade tillbaka bollen hårt och rakt. Flickan blev imponerad och bjöd in Maya i spelet.', N),
  V('How does the story end?', 'Omar and Alma get their own bags back.',
    [['Omar goes to see Alma dance in her show.','Står det att Omar är med på föreställningen? Vad händer nästa morgon?'],['Omar gives the bag to the driver and goes home.','Vad gör chauffören, och vad händer nästa morgon?']],
    ['Vilket stycke berättar om slutet?','”Swapped” betyder bytte med varandra. Vad är det de byter?'],
    '”They swapped bags at the sports hall.” Problemet är löst, och Omar får en ny teckning.', R),
  V('Which sentence describes a character?', 'Nora was always curious.',
    [['It was a foggy morning in May.','Handlar meningen om en person, eller om var och när?'],['After that, they met every day.','Beskriver meningen hur någon är, eller hur det slutar?']],
    ['Vad betyder ”character” när man pratar om noveller?','Leta efter en mening som säger hur någon är som person.'],
    'Meningen säger hur Nora är: nyfiken. Meningen om dimman i maj visar ”setting”, och den om att de träffades varje dag passar som ”ending”.', { instr:'Para ihop mening och begrepp.' }),
  () => textQ({ lang:'en', instr:'Läs novellen. Skriv svaret på engelska, ett eller två ord.', figure:NYA, prompt:'On which day of the week does Leo’s team train?', answer:'Thursday',
    accept:['Thursdays','on Thursday','on Thursdays','every Thursday'],
    diagnose: raw => /tuesday/i.test(raw) ? '”Tuesday” och ”Thursday” liknar varandra. Hur börjar ordet i novellen?' : 'Titta på det som Leo säger till Maya. Vilken veckodag nämns?',
    hints:['Vem berättar om träningen, och när på dagen gör den personen det?','Veckodagar skrivs med stor bokstav på engelska och slutar på ”day”.'],
    solution:'Leo säger: ”We have football training on Thursdays.” Thursday är torsdag.' }),
  V('The story says: “Maya hesitated for a second.” How could a film show this?', 'Maya stops and looks at the girls before she nods.',
    [['Maya runs away from the school.','Vad gör Maya efter en sekund? Läs meningen efter.'],['Maya laughs and kicks the ball again.','Är Maya säker direkt? Vad betyder ”for a second”?']],
    ['”Hesitated” betyder tvekade. Hur ser det ut när någon tvekar?','Leta efter svaret där det kommer en kort paus först.'],
    'En kort paus och en blick visar att Maya tvekar. Det behövs inga ord.', N)
];

const S2 = [
  V('Leo moves his pencil case. What does this show about him?', 'He is friendly.',
    [['He is tidy.','Varför flyttar Leo pennfacket just då? Vem får plats?'],['He is annoyed.','Vad gör Leo senare samma dag?']],
    ['Varför flyttar Leo pennfacket just när Maya kommer?','”To make room” betyder att göra plats. Vad säger det om en person?'],
    'Leo gör plats för Maya utan att någon ber om det. Det visar att Leo är vänlig. Personer beskrivs ofta genom det de gör.', N),
  V('What does “hesitated” mean in the story?', 'waited a moment',
    [['said no politely','Vad gör Maya direkt efteråt? Är det ett nej?'],['ran very quickly','Springer Maya före eller efter att hon nickar?'],['laughed out loud','Hur länge varar det Maya gör? Vad gör man innan man bestämmer sig?']],
    ['Vad gör Maya efter den där sekunden?','Använd orden runt omkring: ”for a second. Then she nodded”. Vad gör man innan man bestämmer sig?'],
    '”Hesitated” betyder tvekade. Maya väntar en sekund och nickar sedan. Sammanhanget hjälper dig att gissa ordet.', N),
  V('Maya feels lonely at first. Which words are the best evidence?', '“stood alone by the wall”',
    [['“looked around”','Vad visar det: att man är ensam, eller bara att man tittar?'],['“kicked it back, hard and straight”','Vad visar det om Maya: ensamhet eller skicklighet?'],['“nodded and ran onto the field”','Är Maya ensam just då?']],
    ['Var är Maya när de andra spelar?','”Evidence” är ord ur texten som visar att du har rätt. Vilka ord visar att ingen är tillsammans med Maya?'],
    'Orden ”alone” och ”by the wall” visar att Maya står för sig själv medan andra spelar.', { ...N, instr:'Välj det bästa belägget.' }),
  V('Put the events in the right order.', 'D – B – C – A',
    [['D – C – B – A','Vad vet Omar redan när chauffören ringer?'],['B – D – A – C','Vad hittar Omar först i ryggsäcken? När byter de väskor?'],['C – D – B – A','Varför ringer chauffören? Vad måste ha hänt innan?']],
    ['Vad upptäcker Omar allra först?','Börja med det som händer sist. Vilken händelse löser problemet?'],
    'Först hittar Omar skorna (D), sedan läser Omar på baksidan av teckningen (B). Chauffören ringer (C), och nästa morgon byter de väskor (A).',
    { instr:'Läs novellen och händelserna. Välj rätt ordning.', figure:VASKAN + FIG.lastext('Events', ['A: Omar and Alma swap bags.', 'B: Omar reads the back of the drawing.', 'C: The driver makes a phone call.', 'D: Omar finds a pair of small shoes.'], 'en') }),
  V('Why does Omar talk about the shoes on the phone?', 'He understands that Alma needs them.',
    [['He wants to know what they cost.','Säger Omar något om pengar? När är föreställningen?'],['He thinks they belong to the driver.','Vad har Omar läst på teckningen?']],
    ['Vad ska Alma göra nästa dag?','Lägg ihop texten på teckningen med hur Alma mår just nu.'],
    'Alma har en föreställning nästa dag och gråter. Omar förstår varför och vill lugna Alma: skorna är i säkerhet.', R),
  V('Which event starts to solve the problem?', 'Omar speaks to the driver.',
    [['Omar looks for his phone.','Vet Omar om problemet redan då?'],['Alma gives Omar a drawing.','Är problemet redan löst då?']],
    ['När får någon annan veta vad som har hänt?','En ”plot” har ofta ett problem, ett försök att lösa det och ett slut. Var kommer försöket?'],
    'När Omar berättar för chauffören kan chauffören ringa sporthallen. Där börjar lösningen. Teckningen kommer efteråt.', R),
  V('Which sentence sums up the plot best?', 'Omar gets the wrong bag and helps to return it.',
    [['Omar takes the last bus home on a dark, snowy evening.','Vad är viktigast i handlingen: vädret eller problemet?'],['Omar finds a lost phone and gives it to the driver.','Vad är det Omar hittar i ryggsäcken?']],
    ['Vad är problemet, och hur löses det?','En bra sammanfattning har med både problemet och slutet.'],
    'Meningen har med problemet (fel väska) och lösningen (den lämnas tillbaka). Bussen och snön hör till ”setting”.', R),
  V('Why does Maya smile at the end?', 'She is starting to feel welcome.',
    [['She is moving back to Gothenburg.','Står det något om att flytta tillbaka? Vad har Leo just sagt?'],['She has won a football match.','Får vi veta vem som vann? Vad har Leo just sagt?']],
    ['Vad har Leo precis sagt?','Jämför med början av dagen, när ”everything felt strange”. Vad har ändrats?'],
    'Leo bjuder in Maya till träningen. Det är första leendet den dagen och visar att Maya börjar känna sig välkommen.', N),
  V('Omar is thoughtful. Which words are the best evidence?', '“Please tell her that the shoes are safe”',
    [['“Omar opened his rucksack to find his phone”','Tänker Omar på någon annan just då?'],['“His heart sank. This was not his bag!”','Vems problem tänker Omar på där: sitt eget eller någon annans?']],
    ['Vad betyder det att vara omtänksam?','”Thoughtful” betyder omtänksam. Var tänker Omar på hur någon annan mår?'],
    'Omar vill lugna ett barn som gråter, fast Omars egen telefon är borta. Det visar omtanke.', { ...R, instr:'Välj det bästa belägget.' }),
  V('The story says: “His heart sank.” How could a film show this?', 'Omar stares into the bag, and his smile disappears.',
    [['Omar’s heart falls on the floor.','Händer det på riktigt, eller är det ett sätt att beskriva en känsla?'],['Omar dances with the ballet shoes.','Är Omar glad över det som ligger i väskan?']],
    ['”His heart sank” är ett bildligt uttryck. Vilken känsla beskriver det?','Hur ändras ett ansikte när man upptäcker att något har blivit fel?'],
    'Uttrycket betyder att Omar blev besviken och orolig. I en film syns det i ansiktet.', R)
];

const S3 = [
  V('What mood does the first paragraph create?', 'It is a little scary.',
    [['It is warm and cheerful.','Vilka ord skulle ge en glad stämning? Finns de där?'],['It is angry and noisy.','Är någon arg i det första stycket? Hur mycket hörs?']],
    ['Vad kan man höra, lukta och se i det första stycket?','”Mood” är stämningen. Hur känns det när en dörr stängs någonstans och ljuset försvinner?'],
    'Lukten av damm, en dörr som stängs ”somewhere” och ljuset som släcks gör att läsaren undrar vad som ska hända. Det är lite kusligt, ”scary”.', S),
  V('Where is the turning point?', 'When the narrator says sorry',
    [['When the lights go out','Där börjar problemet. När förändras stämningen mellan vännerna?'],['When the lights come back','Hur känns det mellan vännerna redan innan ljuset kommer tillbaka?'],['When the narrator presses the button','Blir det bättre eller sämre för vännerna just då?']],
    ['När börjar vännerna bete sig på ett nytt sätt mot varandra?','”Turning point” är vändpunkten. Vad är det som gör att de andra också vågar berätta något?'],
    'När berättaren säger ”I never checked it. I’m sorry” vågar också Sara och Ali erkänna. Efter det är stämningen en annan.', S),
  V('What does “Suddenly the dark didn’t feel so dark” mean?', 'The friends feel closer to each other.',
    [['Someone has switched on a small lamp.','När kommer ljuset tillbaka? Fungerar ficklampan?'],['The audience has started to leave.','Vad gör publiken i novellen?']],
    ['Har ljuset kommit tillbaka när meningen står?','Meningen handlar om en känsla. Vad har Sara och Ali just berättat?'],
    'Det är fortfarande mörkt, men alla har erkänt ett misstag. Då känns det tryggare. Mörkret är också en bild för känslan.', S),
  V('The story is told by “I”. What can we not know for sure?', 'What Sara was thinking in the dark',
    [['What the narrator had said about the torch','Vem har sagt det? Kan den personen berätta om det?'],['What the narrator wanted to do at first','Vem vet vad berättaren ville?']],
    ['Vems tankar får vi höra i novellen?','En berättare i jag-form vet vad ”I” tänker och hör. Vad vet berättaren om de andra?'],
    'Vi får veta vad Sara säger och gör, men inte vad Sara tänker. En jag-berättare känner bara sina egna tankar.', S),
  V('What is the main message of the story?', 'It helps to be honest about mistakes.',
    [['A show must be perfect to be good.','Hur många saker saknas på slutet? Vad säger berättaren om föreställningen?'],['You should never trust your friends.','Hur svarar vännerna när berättaren säger förlåt?']],
    ['Vad händer i gruppen när någon berättar sanningen?','Budskapet måste stämma med den sista meningen: ”It was our best show ever.”'],
    'När en vågar erkänna vågar de andra också, och föreställningen blir den bästa fast mycket saknas.', S),
  V('Someone says: “The narrator is honest.” Which words are the best evidence?', '“I never checked it. I’m sorry.”',
    [['“I’ve checked it. It works.”','Stämde det som berättaren sa där?'],['“I was the one with the torch.”','Visar det ärlighet, eller bara vem som hade ansvaret?'],['“It was our best show ever.”','Handlar det om berättarens fel eller om föreställningen?']],
    ['När kostar det något för berättaren att säga sanningen?','Jämför det berättaren säger före och efter att ficklampan har prövats.'],
    'Berättaren hade kunnat skylla på ficklampan men berättar sanningen. Det första löftet, att den fungerade, var inte sant.', { ...S, instr:'Välj det bästa belägget.' }),
  V('What is the main message of the story?', 'Small acts of kindness can help someone feel at home.',
    [['Moving to a new place is only fun if you are good at sport.','Vem är vänlig mot Maya redan innan bollen rullar dit?'],['It is best to wait until you know everyone before you join in.','Vad händer när Maya nickar och springer ut på planen?']],
    ['Vad gör Leo och flickan som spelar fotboll för Maya?','Ett budskap gäller fler än personerna i texten. Vad kan en läsare ta med sig?'],
    'Leo gör plats och följer med till bussen, och flickan bjuder in Maya. Det är små saker, men de ändrar hela dagen.', N),
  V('Which title would also fit the story?', 'A Better Day Than Expected',
    [['The Ball That Disappeared','Vad händer med bollen? Försvinner den?'],['Goodbye to an Old Friend','Handlar novellen om ett farväl eller om något som börjar?'],['The Best Player in the Team','Är Maya med i laget? Handlar hela novellen om det?']],
    ['Hur känns dagen i början, och hur känns den i slutet?','En bra titel passar hela novellen, inte bara en enda händelse.'],
    'Allt känns konstigt på morgonen, men dagen slutar med ett leende. Titeln fångar förändringen.', N),
  V('Alma tells the story in the first person. Which beginning fits?', 'My ballet shoes were gone, and I had a show the next day.',
    [['I looked in the bag on the bus and found two tiny shoes.','Vem är det som är på bussen och hittar skorna?'],['Alma was at the sports hall, and she could not stop crying.','Vilket pronomen använder en berättare i första person?']],
    ['Var är Alma, och vad saknar Alma?','”First person” betyder att berättaren säger ”I”. Kontrollera sedan att det är Almas upplevelse.'],
    'Alma säger ”I” och ”my” och berättar det som Alma själv vet: att skorna är borta. På bussen är det Omar som sitter.', { ...R, instr:'Läs novellen och byt perspektiv.' }),
  V('The narrator thinks: “For a moment I wanted to blame the torch.” How could a film show this without words?', 'The narrator stares at the torch, looks at the others and then looks down.',
    [['The narrator laughs and dances behind the curtain.','Vad har precis gått fel? Passar det med ett skratt?'],['A voice says: “I wanted to blame the torch.”','Då berättar någon det med ord. Vad kan vi se i stället?']],
    ['I en film kan vi inte läsa tankar. Vad kan ögonen visa?','Leta efter svaret där blicken först går till ficklampan.'],
    'Blicken på ficklampan visar tanken att skylla på den. Blicken ner i golvet visar att berättaren ångrar sig.', S)
];

omrade({
  arskurs:7, amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak7-gist-and-detail', spar:1, uppgift:G1[0] },
    { del:'engelska-ak7-short-story', spar:1, uppgift:S1[1] },
    { del:'engelska-ak7-gist-and-detail', spar:1, uppgift:G1[6] },
    { del:'engelska-ak7-short-story', spar:2, uppgift:S2[0] },
    { del:'engelska-ak7-gist-and-detail', spar:2, uppgift:G2[2] },
    { del:'engelska-ak7-short-story', spar:2, uppgift:S2[6] },
    { del:'engelska-ak7-gist-and-detail', spar:3, uppgift:G3[4] },
    { del:'engelska-ak7-short-story', spar:3, uppgift:S3[1] }
  ],
  delar:{
'engelska-ak7-gist-and-detail': {
  titel:'Listen for gist and detail',
  forklaring:[
    'När du lyssnar på engelska behöver du inte förstå alla ord. Första gången lyssnar du efter helheten, [[gist]]: vem pratar, och vad handlar det om?',
    'Andra gången lyssnar du efter [[detaljer|detail]]: tider, antal, namn och skäl.',
    'Läs frågan innan du lyssnar. [[Nyckelordet|nyckelord]] i frågan säger vad du ska lyssna efter. ”When” ger en tid, ”how many” ett antal, ”who” en person och ”why” ett skäl.',
    'Svaret sägs ofta med andra ord än i frågan. Du kan lyssna så många gånger du vill.'
  ],
  exempel:{ titel:'Exempel: Lyssna efter en tid', steg:[
    'Frågan är: ”When does the bus leave?” Nyckelordet är ”when”, så du lyssnar efter en tid.',
    'Du hör: ”The bus to the city centre leaves at a quarter past nine from stop number four.”',
    'Du hör två tal, nio och fyra. Fyra är hållplatsens nummer, så det är inte svaret.',
    '”A quarter past nine” betyder kvart över nio. Svar: 9.15.'] },
  ord:{
    'gist':'Helheten: det som något mest handlar om.',
    'detail':'En detalj: en liten uppgift, till exempel en tid, ett antal eller ett namn.',
    'nyckelord':'Det viktigaste ordet i en fråga. Det visar vad du ska lyssna efter.'
  },
  antal:8,
  spar:{ 1:G1, 2:G2, 3:G3 }
},
'engelska-ak7-short-story': {
  titel:'Reading a short story',
  forklaring:[
    'En novell heter ”short story” på engelska. Den har en [[setting]], alltså var och när den utspelar sig, och några [[characters]], personerna i novellen.',
    'Det som händer kallas [[plot]]. Ofta finns det ett [[problem]] som ska lösas, och i slutet, [[ending]], får vi veta hur det går.',
    'När du förklarar något om novellen visar du det med ord ur texten. Det kallas [[evidence]].',
    'Du behöver inte kunna alla ord. Läs vidare och gissa med hjälp av orden runt omkring.',
    'En berättelse kan också bli film. I novellen kan du få läsa vad en person tänker. I filmen måste du se eller höra det: en blick, en paus eller ett ljud.'
  ],
  exempel:{ titel:'Exempel: En berättelsekarta', steg:[
    'Text: ”It was early morning at the lake. Liam wanted to go fishing with his aunt, but the boat was full of water. They took a bucket each and worked for an hour. At last they could go.”',
    'Setting: ”early morning at the lake”. Characters: Liam och Liams moster eller faster.',
    'Problem: Båten är full av vatten.',
    'Ending: De öser ut vattnet tillsammans och kan ge sig av.',
    'Påstående med evidence: De ger inte upp. Det visar orden ”worked for an hour”.'] },
  ord:{
    'setting':'Var och när berättelsen utspelar sig.',
    'characters':'Personerna i berättelsen.',
    'plot':'Handlingen: det som händer från början till slut.',
    'problem':'Det som går fel eller måste lösas i berättelsen.',
    'ending':'Slutet: hur berättelsen slutar.',
    'evidence':'Belägg: ord ur texten som visar att du har rätt.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    lang:'en',
    uppgift:'Skriv en mycket kort novell på engelska, 6–8 meningar. Den ska handla om någon som är ny någonstans, till exempel i en klass, ett lag eller en klubb. Du får hitta på allt.',
    checklista:['Har du skrivit 6–8 meningar?','Får läsaren veta var det händer (setting)?','Finns det ett problem?','Händer det något i slutet som gör problemet mindre?','Visar du minst en känsla genom det personen gör?'],
    exempel:'It was Monday afternoon, and the sports hall was full of people. Ali stood by the door and looked at his shoes.',
    modell:{
      1:'It was a cold Monday at the swimming club. Nora was new there. She didn’t know anyone, and she had forgotten her towel. She sat down on a bench and looked at the floor. Then a girl called Hiba came and sat next to her.\n“You can borrow my towel,” said Hiba, and Nora smiled.',
      2:'Rain was falling on the roof when Adam opened the door to the music room. Everybody stopped playing and looked at him. Adam held his guitar case tightly and wanted to go home. He had practised one song all week, but now he couldn’t remember the first note.\n“Are you our new guitarist?” asked a boy with drumsticks in his hand.\n“I think so,” Adam whispered.\nThe boy smiled, pointed to an empty chair and started to count to four. Then Adam’s fingers found the first note.',
      3:'The chess club met in a small room that smelled of old books. I stood outside for ten minutes and read the same poster four times. When I finally went in, nobody looked up from their games. I was just turning to leave when I saw a girl in the corner with a chessboard but no partner.\n“I always play against myself,” she said, “and I always lose.”\nI laughed and sat down. She won our first game, and the next one too. On my way out I saw the poster again, and this time I noticed the last line: Everyone is welcome.'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 7) === */
/* Alla texter, samtal och personer är egna och finns inte på riktigt. */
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

/* ---------- Del 1: Tell about an event ---------- */
const NYCKEL = TEXT('The lost key', [
  'Last Tuesday Noah came home from school at three o’clock. The door was locked, and his key was not in his bag.',
  'First he looked in every pocket. Then he phoned the school, but nobody answered. Suddenly a neighbour came out with something in her hand.',
  '‘Is this your key? I found it on the stairs this morning.’',
  'In the end Noah opened the door and went inside.']);

const E1 = [
  V('Välj rätt form av verbet.', 'Two years ago we ___ to a new house.', 'moved',
    [['move','Titta på ”two years ago”. Händer det nu, eller är det redan klart?'],['moves','Titta på ”two years ago”. Händer det ofta, eller är det redan klart?']],
    ['Vilka ord i meningen visar när det hände?','”Ago” betyder ”för … sedan”. Regelbundna verb får -ed i dåtid.'],
    'Two years ago we moved to a new house. ”Ago” visar att det redan har hänt. Move är regelbundet och får dåtidsformen moved.', EN),
  T('Skriv verbet i dåtid.', 'This morning I ___ (find) my keys under the sofa.', 'found', [],
    [[['finded','founded'],'Find är oregelbundet och får inte -ed. Vilken form har du hört i ”I … it!”?'],[['find','finds'],'Det är nutid. Nycklarna är redan hittade. Hur ser verbet ut i dåtid?']],
    ['Är verbet regelbundet eller oregelbundet?','Vokalen ändras i dåtid, och ordet rimmar på ”round”.'],
    'This morning I found my keys under the sofa. Find är oregelbundet: find – found.'),
  V('Välj det tidsuttryck som passar.', '___ I saw a film with my cousin.', 'Last week',
    [['Next week','”Next” handlar om något som inte har hänt än. Vilken tid visar ”saw”?'],['Tomorrow','”Tomorrow” är i morgon. Vilken tid visar ”saw”?'],['Right now','”Right now” är just nu. Vilken tid visar ”saw”?']],
    ['Har det redan hänt, eller ska det hända?','”Saw” är dåtid av ”see”. Tidsuttrycket måste också handla om dåtid.'],
    'Last week I saw a film with my cousin. ”Saw” är dåtid, och då passar ”last week”, förra veckan.', EN),
  V('Läs texten och svara på frågan.', 'What did Noah do first?', 'Looked in every pocket',
    [['Phoned the school','Det gör Noah också. Vilket tidsord står före den meningen?'],['Talked to a neighbour','Det händer senare. Vilka tidsord visar ordningen i texten?']],
    ['Vilka tidsord visar i vilken ordning saker händer?','Leta efter det engelska ordet för ”först”.'],
    'I texten står det: ”First he looked in every pocket.” Sedan kommer ”then” och ”suddenly”.', { ...EN, figure:NYCKEL }),
  V('Lyssna och svara på frågan.', 'What happened when Liam and Sara were reading?', 'An alarm rang',
    [['Liam found a book','Det händer tidigare. Lyssna efter vad som kommer efter ”suddenly”.'],['The library closed','Säger Liam det? Lyssna efter vad som kommer efter ”suddenly”.']],
    ['Vilket ord visar att något oväntat händer?','Lyssna efter ”suddenly”. Vad säger Liam direkt efter det?'],
    'Liam säger: ”Suddenly an alarm rang.” Det hände när de satt och läste.',
    { ...EN, audio:'Hi, it’s Liam. Yesterday I went to the library with Sara. First I found a book about space. Then we sat down and started to read. Suddenly an alarm rang, and everybody walked out. In the end it was only a test.' }),
  V('Välj den mening som är rätt.', 'Which sentence is correct?', 'Last weekend they took the train.',
    [['Last weekend they taked the train.','Får verbet ”take” -ed i dåtid, eller har det en egen form?'],['Last weekend they take the train.','”Last weekend” är dåtid. Står verbet i dåtid?']],
    ['Är ”take” ett regelbundet eller ett oregelbundet verb?','Oregelbundna verb får inte -ed. De har en egen form som man lär sig utantill.'],
    'Last weekend they took the train. Take är oregelbundet: take – took.', EN),
  V('Sätt meningarna i rätt ordning.', 'I vilken ordning ska meningarna stå?', 'C – A – B',
    [['A – C – B','Kan berättelsen börja med ”then”? Vilket tidsord brukar komma allra först?'],['B – A – C','”In the end” betyder ”till slut”. Var i berättelsen passar det?']],
    ['Vad måste man göra innan man badar?','Tidsorden visar ordningen: ett hör till början, ett till mitten och ett till slutet.'],
    'First we packed our swimming things. Then we swam in the lake. In the end we fell asleep in the car.',
    { figure:TEXT('A day at the lake', ['A: Then we swam in the lake.','B: In the end we fell asleep in the car.','C: First we packed our swimming things.']) }),
  V('Välj den mening som passar bäst.', 'Vilken mening berättar när och var något hände?', 'Last Sunday we were at the lake.',
    [['Suddenly we saw a very big fish.','Meningen berättar vad som hände. Får du veta vilken dag eller plats det var?'],['In the end we were tired but happy.','Meningen berättar hur det slutade. Får du veta vilken dag eller plats det var?']],
    ['Vilka två saker ska meningen svara på?','Leta efter en dag och en plats i samma mening.'],
    '”Last Sunday” svarar på när, och ”at the lake” svarar på var. En sådan mening passar i början av en berättelse.', SVEN),
  V('Välj den fråga som är rätt.', 'Which question is correct?', 'Did you see the film?',
    [['Did you saw the film?','”Did” visar redan att det är dåtid. Vilken form har verbet då?'],['Do you saw the film?','Titta på ”do” och ”saw”. Hör de till samma tid?']],
    ['Vilket ord i frågan visar att det är dåtid?','Efter ”did” står verbet i grundform, alltså som i ordlistan.'],
    'Did you see the film? ”Did” visar dåtiden, och därför står ”see” i grundform.', EN)
];

const E2 = [
  T('Skriv verbet i dåtid.', 'Every morning my aunt drinks tea, but yesterday she ___ (drink) coffee instead.', 'drank', [],
    [[['drinks','drink'],'Vilket tidsord står närmast luckan? Händer det varje dag, eller har det redan hänt?'],[['drinked','dranked'],'Drink är oregelbundet och får inte -ed. Vilken bokstav brukar ändras i stället?'],[['drunk'],'”Drunk” används efter ”have”. Vilken form står ensam i dåtid?']],
    ['Vilket tidsord hör till luckan?','Drink är oregelbundet. Det böjs på samma sätt som ”sing – sang”.'],
    'Yesterday she drank coffee instead. ”Yesterday” visar dåtid, och drink är oregelbundet: drink – drank.'),
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'I vilken mening är ett verb i dåtid fel?', answer:3,
    figure:TEXT('The snow day', ['(1) Last winter there was a lot of snow in our town.','(2) The buses stopped, so we stayed at home.','(3) We builded a big snowman in the garden.','(4) In the end we drank hot chocolate.']),
    wrongs:[[1,'”Was” är dåtid av ”is”, så den meningen stämmer. Vilket verb har fått -ed fast det är oregelbundet?'],[2,'”Stop” och ”stay” är regelbundna och ska ha -ed. Vilket annat verb har fått -ed?'],[4,'”Drank” är dåtid av ”drink”, så den meningen stämmer. Vilket verb har fått -ed fast det är oregelbundet?']],
    hints:['Vilka av verben är regelbundna, och vilka är oregelbundna?','Titta på varje verb som slutar på -ed. Får det verkligen den ändelsen?'],
    solution:'Mening 3 ska vara: We built a big snowman in the garden. Build är oregelbundet: build – built.' }),
  V('Välj ordet som visar att något händer oväntat.', 'We were singing on the bus. ___ it stopped with a loud bang.', 'Suddenly',
    [['After that','Det visar bara att något kommer sedan. Vilket ord visar att ingen var beredd?'],['In the end','Det betyder ”till slut”. Vilket ord visar att ingen var beredd?']],
    ['Vad betyder tidsorden på svenska?','Du söker ordet som betyder ”plötsligt”.'],
    'Suddenly it stopped with a loud bang. ”Suddenly” betyder plötsligt och gör läsaren nyfiken.', EN),
  V('Sätt meningarna i rätt ordning.', 'I vilken ordning ska meningarna stå?', 'B – D – C – A',
    [['B – C – D – A','Början och slutet stämmer. Titta på ”first” och ”then”. Vilket kommer före?'],['D – B – C – A','Vet läsaren vem man letar efter om D står först?']],
    ['Vilken mening berättar när det hände och vad problemet var?','Efter problemet kommer försöken att lösa det, och sist kommer slutet.'],
    'B berättar när och vad problemet var. Sedan kommer ”first” (D) och ”then” (C). A med ”in the end” är slutet.',
    { figure:TEXT('Where is Milo?', ['A: In the end we found Milo under my bed.','B: Last Friday our cat Milo disappeared.','C: Then we asked all the neighbours.','D: First we looked in the garden.']) }),
  V('Lyssna och svara på frågan.', 'What time did Sara get to school?', 'At 8.45',
    [['At 8.10','Den tiden hör till bussen. När kom Sara fram till skolan?'],['At 9.15','”Quarter to” och ”quarter past” betyder olika saker. Är det före eller efter nio?']],
    ['Sara säger två klockslag. Vad hände vid varje tid?','”Quarter to” betyder ”kvart i”.'],
    'Sara säger: ”I got there at a quarter to nine”, alltså kvart i nio. Tio över åtta gick bussen.',
    { ...EN, audio:'Hi, it’s Sara. I’m sorry I was late this morning. My bus left at ten past eight, but I was at the wrong bus stop! I ran all the way to school, and I got there at a quarter to nine.' }),
  V('Välj den fråga som är rätt.', 'Which question is correct?', 'Where did you go last weekend?',
    [['Where you went last weekend?','Vilket hjälpord behövs i en fråga i dåtid?'],['Where did you went last weekend?','Hjälpordet finns med. Vilken form ska verbet ha efter ”did”?']],
    ['Vilka ord behövs i en fråga om något som har hänt?','Ordningen är: frågeord, did, person, verb i grundform.'],
    'Where did you go last weekend? Efter ”did” står verbet i grundform: go, inte went.', EN),
  V('Välj den mening som passar bäst.', 'Vilken mening passar bäst som början på en berättelse, om läsaren ska få veta när, var och vem?', 'Last Saturday Omar and I were at the market.',
    [['It was very funny, and everybody laughed a lot.','Vet läsaren vad som var roligt, och vilka som var där?'],['Then we went home because it was late at night.','”Then” betyder ”sedan”. Vad har hänt innan?']],
    ['Vad behöver läsaren veta först för att kunna hänga med?','Leta efter en dag, en plats och personer i samma mening.'],
    'Meningen säger när (last Saturday), vem (Omar and I) och var (at the market).', SVEN),
  T('Skriv verbet i dåtid.', 'Yesterday the bus ___ (stop) outside the museum.', 'stopped', [],
    [[['stoped'],'Nästan! Ändelsen är rätt. Vad händer med sista bokstaven i korta verb som ”stop”?'],[['stop','stops'],'Det är nutid. Vilken ändelse får regelbundna verb i dåtid?']],
    ['Är ”stop” regelbundet eller oregelbundet?','Verbet får -ed. Efter en kort, betonad vokal skrivs konsonanten dubbelt, som i ”plan – planned”.'],
    'Yesterday the bus stopped outside the museum. Stop är regelbundet, men p blir dubbelt: stopped.'),
  V('Välj rätt form av verbet.', 'Elias didn’t ___ my message yesterday.', 'see',
    [['saw','”Didn’t” visar redan dåtid. Behöver verbet också göra det?'],['sees','Formen med -s är nutid. Vilken form står efter ”didn’t”?']],
    ['Vilket ord i meningen visar redan att det är dåtid?','Efter ”did” och ”didn’t” står verbet i grundform.'],
    'Elias didn’t see my message yesterday. ”Didn’t” visar dåtiden, och därför står ”see” i grundform.', EN)
];

const E3 = [
  () => numQ({ instr:'Skriv meningens nummer.', prompt:'En av meningarna byter till nutid mitt i berättelsen. Vilken?', answer:2,
    figure:TEXT('The wrong room', ['(1) Last Monday I walked into the wrong classroom.','(2) Everybody looks at me, and nobody says a word.','(3) Then the teacher smiled and gave me a chair.','(4) In the end I stayed for the whole lesson.']),
    wrongs:[[1,'”Walked” är dåtid. Vilken mening har verb i nutid?'],[3,'”Smiled” och ”gave” är dåtid. Vilken mening har verb i nutid?'],[4,'”Stayed” är dåtid. Vilken mening har verb i nutid?']],
    hints:['I vilken tid berättas resten av historien?','Leta upp verben i varje mening och fråga: nutid eller dåtid?'],
    solution:'Mening 2 har ”looks” och ”says” i nutid. I dåtid blir det: Everybody looked at me, and nobody said a word.' }),
  V('Välj rätt grupp.', 'I vilken grupp är alla verb oregelbundna?', 'rode – thought – ran',
    [['got – waited – felt','Två av dem är oregelbundna. Vilket verb har ändelsen -ed?'],['stopped – started – missed','Titta på ändelserna. Hur bildas dåtid av de här verben?']],
    ['Hur känner man igen ett regelbundet verb i dåtid?','Regelbundna verb slutar på -ed i dåtid. Pröva varje ord i gruppen.'],
    'Ride – rode, think – thought och run – ran har egna former. Waited, stopped, started och missed är regelbundna.', SVEN),
  V('Läs texten och svara på frågan.', 'What did Hiba do first?', 'Phoned a friend',
    [['Ate breakfast','Det ordet står tidigt i texten. Men vad betyder ”before”?'],['Packed a bag','Titta på ”after breakfast”. Kommer det tidigt eller sent?']],
    ['Är det som står först i texten alltid det som hände först?','”Before” betyder ”innan”. Vad hände innan frukosten?'],
    'Before Hiba ate breakfast betyder ”innan Hiba åt frukost”. Samtalet kom alltså först, sedan frukosten och sist väskan.',
    { ...EN, figure:TEXT('An early morning', ['Before Hiba ate breakfast last Sunday, she phoned a friend. After breakfast she packed a bag. The two friends had a plan for the day.']) }),
  V('Välj den inledning som passar bäst.', 'Du skriver en berättelse för skoltidningen. Vilken inledning gör läsaren mest nyfiken?', 'Nobody saw the letter under the door.',
    [['I am going to write about a letter I got.','Vad får läsaren veta? Finns det något att undra över?'],['Hi! I got a letter, call me later, OK?','Vem brukar man skriva så till? Passar det i en skoltidning?']],
    ['Vad får dig att vilja läsa vidare?','En bra inledning går rakt in i händelsen och låter läsaren undra något.'],
    'Läsaren börjar undra: Vem skrev brevet? Vad stod det? De andra låter som en skoluppgift och som ett meddelande till en kompis.', SVEN),
  V('Lyssna och svara på frågan.', 'Why did the class sell so many cakes in the end?', 'The rain brought people into the tent.',
    [['The cakes were cheaper after ten o’clock.','Säger Omar något om priset? Vad hände med vädret?'],['The class moved the cakes into the school.','Var stod klassen hela tiden? Vad hände med vädret?']],
    ['Vad förändrades mitt i berättelsen?','Lyssna efter vad som kommer efter ”then”. Vad gjorde alla då?'],
    'Omar säger att det började regna och att alla sprang in i tältet. Där fanns kakorna, så regnet hjälpte klassen.',
    { ...EN, audio:'Hi, I’m Omar. Last spring our class sold cakes in a tent at the school market. Before ten o’clock we sold only two cakes, and I wanted to go home. Then it started to rain, and everybody ran into our tent. In the end we didn’t have a single cake left!' }),
  T('Skriv verbet i dåtid.', 'At first we ___ (think) the shop was closed, but then we saw a light.', 'thought', [],
    [[['thinked','thinkt'],'Think är oregelbundet och får inte -ed. Det böjs ungefär som ”bring” och ”buy”. Hur slutar de i dåtid?'],[['think','thinks'],'Resten av meningen har ”was” och ”saw”. I vilken tid berättas den?'],[['thougt','thougth','tought','though'],'Du är nära. Titta på stavningen. I vilken ordning kommer g, h och t?']],
    ['I vilken tid står de andra verben i meningen?','Think böjs som ”buy – bought”. Tänk på bokstäverna i slutet.'],
    'At first we thought the shop was closed. Think är oregelbundet: think – thought.'),
  V('Välj frågan som passar till svaret.', 'Answer: ‘Because the bus didn’t come.’ What was the question?', 'Why did you walk home?',
    [['How did you get home?','Då skulle svaret vara till exempel ”by bus”. Vad frågar man efter när svaret börjar med ”because”?'],['When did you walk home?','Då skulle svaret vara en tid. Vad frågar man efter när svaret börjar med ”because”?']],
    ['Vad berättar svaret: en tid, ett sätt eller en orsak?','”Because” betyder ”eftersom”. Vilket frågeord frågar efter en orsak?'],
    '”Because” ger en orsak, och efter orsaker frågar man med ”why”. Alla tre frågorna är rätt byggda med ”did” och verbet i grundform.', EN),
  V('Välj den mening som passar bäst.', 'Vilken mening visar att Hiba var nervös, utan att säga det?', 'Hiba tried to answer, but no words came out.',
    [['Hiba opened the door and said hello to everyone.','Hur låter en person som gör så? Märks det någon nervositet?'],['Hiba was very nervous on the first day at the club.','Känslan står rakt ut. Hur kan man visa den i stället?']],
    ['Vad händer med kroppen eller rösten när man är nervös?','Två meningar säger något annat eller säger känslan rakt ut. Vilken låter läsaren förstå själv?'],
    'Att orden inte kommer ut visar nervositeten. Läsaren förstår känslan själv, och det gör berättelsen mer levande.', SVEN),
  V('Välj de former som passar i båda luckorna.', 'Usually my brother ___ up at six, but this morning he ___ up at eight.', 'gets – got',
    [['got – gets','Titta på ”usually”. Är det en vana eller något som hände en gång?'],['get – got','Tiderna stämmer. Vem handlar meningen om, och vad händer då med verbet i nutid?'],['gets – gets','Den första luckan stämmer. Har det som hände ”this morning” redan hänt?']],
    ['Vilket tidsord hör till varje lucka?','”Usually” visar en vana, alltså nutid. ”This morning” är här redan klart, alltså dåtid.'],
    'Usually my brother gets up at six (vana, nutid med -s), but this morning he got up at eight (dåtid).', EN)
];

/* ---------- Del 2: Agree, disagree, explain ---------- */
const LAXKLUBB = TEXT('A homework club?', [
  'Elias: I think we should have a homework club after school.',
  'Sara: I completely agree with you. It’s nice to study together.',
  'Liam: I agree up to a point, but I can’t come when I have football training.',
  'Maja: I’m not sure about that. I like to study at home.']);

const A1 = [
  V('Välj det svar som passar bäst.', 'Vad gör du när du säger ”I completely agree with you”?', 'Du håller med helt.',
    [['Du håller med lite grann.','Titta på ordet ”completely”. Betyder det ”helt” eller ”delvis”?'],['Du säger emot artigt.','Vad betyder ”agree”? Är du på samma sida eller inte?'],['Du ber om en förklaring.','Är det en fråga? Vad betyder ”agree”?']],
    ['Vad betyder ”agree” på svenska?','”Agree” betyder ”hålla med”. ”Completely” visar hur mycket.'],
    '”I completely agree with you” betyder ”Jag håller helt med dig”.'),
  V('Välj det som passar att säga.', 'You don’t understand what Sam means. What can you say?', 'What do you mean by that?',
    [['That’s a good point, Sam.','Det är beröm för en tanke. Hur ber du Sam att förklara?'],['I completely agree with you.','Kan du hålla med om något du inte förstår? Hur ber du Sam att förklara?']],
    ['Vad vill du att Sam ska göra?','Du behöver en fråga som ber Sam att förklara.'],
    '”What do you mean by that?” betyder ”Vad menar du med det?”. Då får Sam förklara sin tanke.', EN),
  V('Välj ordet som ger ett skäl.', 'I think we need a longer lunch break ___ many pupils have to eat very fast.', 'because',
    [['but','”But” betyder ”men”. Vilket ord inleder ett skäl?'],['or','”Or” betyder ”eller”. Vilket ord inleder ett skäl?']],
    ['Hur hänger delarna ihop: är den andra delen ett skäl eller en motsats?','Vilket engelskt ord betyder ”eftersom”?'],
    '”Because” betyder ”eftersom” och kommer före skälet: många måste äta väldigt fort.', EN),
  V('Välj det som passar att säga.', 'Amira hasn’t said anything yet. What can the leader say?', 'Let’s hear from Amira.',
    [['I don’t agree with Amira.','Har Amira sagt något att säga emot? Hur bjuder du in Amira i samtalet?'],['Amira is always very quiet.','Hur känns det att höra det? Hur bjuder du in Amira i samtalet?']],
    ['Vad är samtalsledarens uppgift?','Alla ska få säga vad de tycker. Vilken replik ger Amira ordet?'],
    '”Let’s hear from Amira” ger Amira ordet på ett vänligt sätt.', EN),
  V('Lyssna och svara på frågan.', 'What is Noah’s example?', 'Noah fell asleep on the bus.',
    [['Many pupils are tired in the morning.','Det är skälet. Vad säger Noah efter ”for example”?'],['School should start later in the day.','Det är åsikten. Vad säger Noah efter ”for example”?']],
    ['Noah säger en åsikt, ett skäl och ett exempel. Hur skiljer de sig åt?','Lyssna efter ”for example”. Vad kommer direkt efter?'],
    'Åsikten är att skolan ska börja senare. Skälet är att många är trötta. Exemplet är att Noah somnade på bussen.',
    { ...EN, audio:'Hi, I’m Noah. I think school should start later because many of us are tired in the morning. For example, I fell asleep on the bus last week!' }),
  V('Välj det artigaste sättet.', 'You don’t agree with Omar. What is the most polite answer?', 'I see what you mean, but I don’t agree.',
    [['No, that is completely wrong, Omar.','Hur känns det för Omar att höra det? Hur visar du att du har lyssnat?'],['That is a silly idea, and you know it, Omar.','Handlar det om idén eller om att såra Omar? Hur visar du att du har lyssnat?']],
    ['Hur kan du visa att du har lyssnat, fast du tycker något annat?','Artiga svar börjar ofta med att visa förståelse. Sedan kommer ”but”.'],
    '”I see what you mean, but …” visar att du har lyssnat innan du säger emot.', EN),
  T('Skriv ordet som saknas. Det börjar på e.', 'I think dogs are great pets because they are good friends. For e______, my neighbour’s dog waits for her at the door every day.', 'example', ['for example','xample'],
    [[['exempel','exampel','exemple','exampl'],'Rätt ord, men titta på stavningen. Vilken vokal kommer efter x på engelska, och hur slutar ordet?']],
    ['Vad säger man på svenska när man ska visa vad man menar?','Uttrycket betyder ”till exempel”. Det engelska ordet stavas nästan som det svenska.'],
    '”For example” betyder ”till exempel”. Efter det kommer något som visar vad du menar.'),
  V('Läs samtalet och svara på frågan.', 'Who agrees, but only partly?', 'Liam',
    [['Sara','Titta på ordet ”completely” i Saras svar. Håller Sara med helt eller delvis?'],['Maja','Maja säger ”I’m not sure about that”. Håller Maja med?']],
    ['Vilka ord visar att någon håller med till en viss del?','”Up to a point” betyder ”till en viss del”.'],
    'Liam säger: ”I agree up to a point, but …”. Liam gillar idén men ser ett problem.', { ...EN, figure:LAXKLUBB }),
  V('Välj den replik som sammanfattar.', 'Which sentence sums up the discussion?', 'So, most of us want to go in May.',
    [['What do you think about May, Omar?','Det är en fråga till en person. Vilken replik säger vad gruppen tycker?'],['I think May is best because it’s warm.','Det är en persons åsikt. Vilken replik säger vad gruppen tycker?']],
    ['Vad gör man när man sammanfattar?','En sammanfattning gäller hela gruppen, inte bara en person.'],
    '”So, most of us …” betyder ”Så de flesta av oss …”. Det säger vad gruppen har kommit fram till.', EN)
];

const A2 = [
  V('Välj det svar som håller med delvis.', 'Sam says: ‘We should read all our books on a screen.’ Who partly agrees?', 'Noah: That works for some books, but not for all.',
    [['Hiba: You’re right. Paper books are heavy to carry.','Säger Hiba något emot idén?'],['Elias: I don’t think so. I like reading on paper best.','Håller Elias med om någon del av idén?']],
    ['Vad betyder det att hålla med delvis?','Den som håller med delvis säger ja till en del och nej till en annan.'],
    'Noah säger att det fungerar för vissa böcker men inte för alla. Samma sak kan man säga med ”I agree up to a point, but …”.', EN),
  V('Välj det exempel som passar till skälet.', 'Reason: ‘It’s easy to get around in a city.’ Which example fits?', 'The buses in my town go every ten minutes.',
    [['You can see a lot of animals in the countryside.','Handlar det om att ta sig fram i en stad?'],['My cousin has lived in a big city for two years.','Visar det hur man tar sig fram i staden?']],
    ['Vad betyder ”get around”?','”Get around” betyder ”ta sig fram”. Vilket exempel visar det?'],
    'Bussar var tionde minut visar att man kan ta sig fram enkelt. Ett exempel ska visa just det skälet säger.', EN),
  V('Lyssna och svara på frågan.', 'What does Maja think about group work?', 'It can be noisy, but it is useful.',
    [['It is too noisy to be useful.','Maja säger något om ljudet, men vad kommer efter ”but”?'],['It is fun, but you learn very little.','Vad säger Maja att man gör i en grupp? Lyssna på exemplet.']],
    ['Maja säger två saker om grupparbete. Vilka?','Lyssna på vad som kommer efter ”but”. Där kommer ofta det viktigaste.'],
    'Maja säger att det kan bli högljutt men att man lär sig mycket av de andra. Exemplet är att Hiba hjälpte till med matematiken.',
    { ...EN, audio:'Hi, it’s Maja. I see what you mean, Noah, but I don’t agree. Yes, a group can be loud. But you learn a lot from the others. For example, Hiba helped me with maths last week, and now I understand it.' }),
  V('Välj det artigaste sättet.', 'Liam is talking, but you need to say something now. What is the most polite thing to say?', 'Sorry to interrupt, but I have an idea.',
    [['Stop there, because I have a better idea.','Låter det som en order? Hur kan du visa att du vet att du avbryter?'],['You talk a lot, Liam, and I have an idea.','Hur känns det för Liam? Hur kan du visa att du vet att du avbryter?']],
    ['Hur avbryter man någon utan att såra?','”Interrupt” betyder ”avbryta”. Börja med att be om ursäkt.'],
    '”Sorry to interrupt, but …” betyder ”Förlåt att jag avbryter, men …”.', EN),
  T('Skriv ordet som saknas. Det börjar på m.', 'You want Sam to explain a word: ‘What do you ___ by “boring”?’', 'mean', [],
    [[['means'],'Rätt verb, men titta på ”do”. Vilken form har verbet efter det?'],[['meen','men','meant'],'Du är nära. Vilken form och stavning har verbet i ordlistan?'],[['think','say','understand'],'Titta på första bokstaven. Vilket verb på m passar före ”by”?']],
    ['Vad frågar du på svenska när du vill att någon ska förklara ett ord?','På svenska säger man ”Vad menar du med …?”. Vilket engelskt verb liknar ”menar”?'],
    '”What do you mean by …?” betyder ”Vad menar du med …?”.'),
  V('Välj den mening som är rätt.', 'Which sentence is correct?', 'I agree with you, Sara.',
    [['I am agree with you, Sara.','”Agree” är ett verb, precis som ”think”. Behövs ”am” före det?'],['I agree you, Sara.','Verbet stämmer. Vilket litet ord behövs före personen?']],
    ['Vad säger man på svenska: ”Jag … med dig”?','”Agree” är ett verb och fungerar som ”think”: I think, I agree. Sedan behövs ett ord för ”med”.'],
    'I agree with you, Sara. ”Agree” är ett verb, så det behövs inget ”am”. Man håller med någon: agree with.', EN),
  V('Välj det svar som bygger vidare.', 'Omar says: ‘We should grow vegetables at school.’ Which answer adds to Omar’s idea?', 'Yes, and we could use them in cookery lessons.',
    [['What do you mean by vegetables? Which ones?','Det är en fråga om vad Omar menar. Vilket svar gör idén större?'],['I’m not sure. Who has the time to water them?','Det är en invändning. Vilket svar gör idén större?']],
    ['Vad är skillnaden mellan att fråga, invända och bygga vidare?','Den som bygger vidare håller med och kommer med något nytt.'],
    'Svaret håller med och lägger till en ny tanke. Man kan också börja med ”Adding to what Omar said, …”.', EN),
  V('Sätt replikerna i rätt ordning.', 'I vilken ordning passar replikerna bäst?', 'C – A – D – B',
    [['C – D – A – B','D börjar med ”I see what you mean”. Vad måste någon ha sagt innan?'],['A – B – C – D','B sammanfattar. Var i ett samtal brukar det komma?']],
    ['Vilken replik startar samtalet?','En replik är ett svar på ett förslag, och en sammanfattar. Vad måste komma före dem?'],
    'C ställer frågan. A ger en åsikt med ett skäl. D invänder artigt mot det. B sammanfattar.',
    { figure:TEXT('The class trip', ['A: I think the park is best because we can play games there.','B: So, most of us want to go to the museum.','C: Where should we go on our class trip, the park or the museum?','D: I see what you mean, but we can’t play games if it rains.']) }),
  V('Läs samtalet och välj den bästa sammanfattningen.', 'Which summary is best?', 'Most of us like the idea, but it doesn’t suit everyone.',
    [['All of us want to have a homework club after school.','Läs vad Maja säger. Stämmer ”all of us”?'],['Most of us would like to study at home instead.','Hur många säger att de vill plugga hemma?']],
    ['Vad tycker var och en av de fyra?','Räkna: hur många gillar idén helt, delvis eller inte alls?'],
    'Elias och Sara gillar idén, och Liam gillar den delvis. Maja vill hellre plugga hemma. Alltså de flesta, men inte alla.', { ...EN, figure:LAXKLUBB })
];

const A3 = [
  V('Välj det starkaste argumentet.', 'Should all pupils learn to play an instrument? Which argument is the strongest?', 'Yes, because you learn to practise and not give up.',
    [['Yes, because my brother has a nice black guitar.','Varför skulle det vara ett skäl för alla elever?'],['Yes, because everybody knows that music is best.','Är det ett skäl, eller bara åsikten en gång till?']],
    ['Vilket skäl gäller för många elever, inte bara för en?','Ett starkt argument förklarar vad eleverna får ut av det.'],
    'Att lära sig öva och inte ge upp är något som alla elever kan ha nytta av. De andra förklarar inte varför alla ska spela.', EN),
  V('Välj det svar som bemöter just det Sara säger.', 'Sara says: ‘A shorter summer holiday gives us more time to learn.’ What is the best answer?', 'That may be true, but we learn better after a long rest.',
    [['That may be true, but I was at the seaside last summer.','Handlar det om hur mycket man lär sig?'],['That may be true, but winter is much colder than summer.','Handlar det om hur mycket man lär sig?']],
    ['Vad är Saras skäl?','Sara pratar om att lära sig. Vilket svar handlar också om det?'],
    'Svaret handlar om samma sak som Saras skäl: att lära sig. Det visar att en lång vila också kan hjälpa.', EN),
  V('Lyssna och svara på frågan.', 'What does Elias do?', 'Agrees with one part, but prefers the town',
    [['Agrees with everything and wants to stay there','Vad säger Elias om bussen? Var vill Elias helst bo?'],['Disagrees that the countryside is quiet','Vad säger Elias efter ”You’re right that …”?']],
    ['Vad säger Elias före och efter ”but”?','”I’d rather” betyder ”jag vill hellre”. Vad vill Elias hellre?'],
    'Elias håller med om att det är lugnt och vackert på landet, men vill hellre bo i stan eftersom sista bussen går så tidigt.',
    { ...EN, audio:'Hi, I’m Elias. You’re right that the countryside is quiet and beautiful. But the last bus to our village leaves at six, so I can never stay late with my friends. I’d rather live in town.' }),
  V('Läs åsikten och välj det som stämmer bäst.', 'En elev säger: ”I think we should have more group work because it is better.” Vad behöver bli tydligare?', 'Varför grupparbete skulle vara bättre',
    [['Vad eleven tycker om grupparbete','Åsikten står efter ”I think”. Är den tydlig?'],['Vilket ord som ska inleda skälet','Titta på ”because”. Fungerar det före ett skäl?']],
    ['Vad skulle du vilja fråga eleven om?','Pröva att fråga ”why?”. Får du ett svar i meningen?'],
    '”Because it is better” säger bara samma sak en gång till. Ett tydligare skäl är: because we get more ideas together.'),
  V('Välj den fråga som för samtalet framåt.', 'Everyone in the group says that group work is best. Which question moves the discussion forward?', 'When could it be better to work alone?',
    [['So, do we all like working in a group?','Vad vet gruppen redan? Ger frågan något nytt att prata om?'],['What was the question again, please?','Den kan behövas ibland. Men ger den något nytt att prata om?']],
    ['Vad händer med samtalet när alla redan är överens?','En fråga som för samtalet framåt får gruppen att se saken från ett nytt håll.'],
    'Frågan öppnar för den andra sidan. Då kan gruppen hitta nya skäl och exempel.', EN),
  V('Välj det svar som behåller åsikten men är artigt.', 'Make this more polite: ‘That’s wrong. Phones don’t help us learn.’', 'I’m not sure about that. Do phones really help us learn?',
    [['I completely agree. Phones really help us to learn things.','Det är artigt, men är det samma åsikt som förut?'],['What a silly idea! Phones don’t help us to learn at all.','Åsikten är kvar. Men hur låter början?']],
    ['Vilka två saker ska svaret klara?','Åsikten ska vara kvar: talaren tvivlar på att mobiler hjälper. Bara tonen ska ändras.'],
    '”I’m not sure about that” är en artig invändning. Frågan visar att talaren fortfarande tvivlar.', EN),
  T('Skriv ordet som saknas, så att svaret håller med delvis.', 'I agree up to a ___, but I think we need more time.', 'point', ['certain point'],
    [[['bit','part','little'],'Tanken stämmer, men uttrycket är fast. Vilket ord finns också i ”That’s a good …”?'],[['degree','certain degree','certain extent'],'Så kan man också säga ibland. Men vilket ord finns både här och i ”That’s a good …”?']],
    ['Vilken fras betyder ”till en viss del”?','Samma ord finns i ”That’s a good …”, när man berömmer en tanke.'],
    '”I agree up to a point, but …” betyder ”Jag håller med till en viss del, men …”.'),
  V('Läs samtalet och svara på frågan.', 'Why does Noah change his mind?', 'Amira changes the idea a little.',
    [['Omar wants the teachers to join.','När säger Omar det: före eller efter att Noah har ändrat sig?'],['Noah remembers that tests are fun.','Vad säger Noah om prov i början?']],
    ['Vad var Noahs invändning från början?','Titta på vad som sägs precis före ”that sounds better”.'],
    'Noah tycker att frågesporter känns som prov. Amira föreslår lag och roliga frågor, och då passar idén Noah bättre.',
    { ...EN, figure:TEXT('The class party', ['Amira: I think we should have a quiz at the class party.','Noah: I’m not sure. A quiz feels like a test.','Amira: What if we make teams and have funny questions?','Noah: OK, that sounds better. Let’s do it!','Omar: Adding to what Amira said, the teachers could have a team too.']) }),
  V('Läs samtalet och svara på frågan.', 'Who gives both a reason and an example?', 'Hiba',
    [['Sara','Sara säger ”because”. Vad får du veta efter det: ett skäl eller något som har hänt?'],['Omar','Omar håller med. Får du veta varför?'],['Liam','Liam berättar om något som har hänt. Vilket skäl ger Liam?']],
    ['Vad är skillnaden mellan ett skäl och ett exempel?','Skälet svarar på ”why?”. Exemplet visar det med något som har hänt eller finns.'],
    'Hibas skäl är att böckerna kan vara för långa, och exemplet är boken som tog två månader. Sara ger bara ett skäl, Liam bara ett exempel och Omar inget av dem.',
    { ...EN, figure:TEXT('More books in English?', ['Sara: I think we should read more books in English because we learn a lot of new words.','Omar: I completely agree with you, Sara. That’s a really good idea.','Hiba: I see what you mean, but some books are too long. My last one took two months.','Liam: Well, last week I read a comic in English on the bus.']) })
];

/* ---------- Ny del: Right now or every day? (engelska-ak7-right-now) ---------- */
const DIREKT = TEXT('Live from the schoolyard', [
  'It is ten o’clock on Tuesday, and I am standing in the schoolyard. On a normal Tuesday the schoolyard is empty, but today is Outdoor Day!',
  'Mr Holm usually writes on the whiteboard, but right now he is holding a hammer. Yusuf sings in the choir every morning. Today he is painting a fence.',
  'Ms Lind is making soup over a fire. She never works outside. Buster the dog sleeps under a desk every day, but now he is running after a hat.']);
const LAGER = TEXT('A postcard from camp', [
  'Hi Noah! I am sitting by the lake with a cup of tea. It is seven in the morning, and everybody is still sleeping.',
  'We get up at eight every day. After breakfast we swim or paddle. I share a tent with Lea, who snores!',
  'This week we are building a tree house. I usually hate hammers, but I am learning a lot. Love, Ida']);

const RN1 = [
  V('Välj rätt form av verbet.', 'Omar ___ football every Monday.', 'plays',
    [['is playing','Titta på ”every Monday”. Händer det just nu, eller är det en vana?'],['playing','Med -ing behövs ett litet ord före verbet. Och är det en vana eller något som händer nu?']],
    ['Vilka ord visar när det händer?','”Every Monday” betyder varje måndag. Det är en vana.'],
    'Omar plays football every Monday. Det är en vana, och då används present simple. Omar är en person, så verbet får -s.', EN),
  V('Välj rätt form av verbet.', 'Look! The dog ___ after a hat.', 'is running',
    [['runs','”Look!” säger man när något händer framför en. Vilken form visar just nu?'],['running','Du är nära! Vilket litet ord saknas före ”running”?']],
    ['Varför säger någon ”Look!”?','Det händer just nu. Då behövs två delar: is och verbet med -ing.'],
    'Look! The dog is running after a hat. ”Look!” visar att det händer just nu: is + running.', EN),
  V('Läs texten och svara på frågan.', 'What is Yusuf doing right now?', 'He is painting a fence.',
    [['He is singing in the choir.','Det gör Yusuf varje morgon. Vad står det efter ”Today”?'],['He is holding a hammer.','Det är någon annan som gör det. Vem?']],
    ['Leta upp namnet Yusuf i texten.','En mening handlar om varje morgon och en om i dag. Vilken behöver du?'],
    'I texten står det: ”Today he is painting a fence.” Att sjunga är Yusufs vana.', { ...EN, figure:DIREKT }),
  T('Skriv ordet som saknas.', 'I ___ reading a book right now.', 'am', ['’m',"'m"],
    [[['is'],'”Is” passar till he, she och it. Vilket ord hör ihop med ”I”?'],[['are'],'”Are” passar till you, we och they. Vilket ord hör ihop med ”I”?']],
    ['Vilket ord brukar stå direkt efter ”I”, som i ”I … happy”?','Välj mellan am, is och are.'],
    'I am reading a book right now. Till ”I” hör ”am”.'),
  V('Lyssna och svara på frågan.', 'Where is Lea now?', 'On a bus',
    [['At school','Dit brukar Lea åka. Men var sitter Lea när hon pratar?'],['At home','Säger Lea att hon är hemma? Lyssna efter ”I am sitting”.']],
    ['Lyssna efter ”right now”.','Lea säger först vad hon brukar göra och sedan vad hon gör nu.'],
    'Lea säger: ”Right now I am sitting on a bus.” Hon brukar cykla, men inte i dag.',
    { ...EN, audio:'Hi, it’s Lea. I usually cycle to school, but it is snowing today. Right now I am sitting on a bus.' }),
  V('Välj det tidsuttryck som passar.', 'They are eating lunch ___.', 'right now',
    [['every day','Då skulle det vara en vana. Vilken form av verbet visar meningen?'],['usually','”Usually” visar vad man brukar göra. Vilken form av verbet visar meningen?']],
    ['Titta på verbet: ”are eating”.','Are + -ing visar något som händer just nu.'],
    'They are eating lunch right now. ”Are eating” visar att det händer just nu.', EN),
  V('Vad betyder meningen?', 'Sara drinks tea.', 'Sara brukar dricka te.',
    [['Sara håller på att dricka te.','Hur skulle verbet se ut om det hände just nu?'],['Sara ska dricka te i morgon.','Finns det något ord om framtiden i meningen?']],
    ['Har verbet -ing eller inte?','Utan -ing handlar meningen om något som brukar hända.'],
    '”Sara drinks tea” är en vana. Om det händer just nu säger man ”Sara is drinking tea”.', { lang:'en', optLang:'sv' }),
  T('Skriv verbet med -ing.', 'She is ___ (write) a letter.', 'writing', [],
    [[['writeing'],'Nästan! Vad händer med bokstaven e i slutet av write?'],[['writting'],'Nästan! Det räcker med ett t här, eftersom i:et är långt.']],
    ['Vilken bokstav slutar ”write” på?','Ett tyst -e i slutet försvinner före -ing.'],
    'She is writing a letter. Bokstaven e försvinner före -ing: write – writing.'),
  V('Välj den fråga som passar.', 'Du ser att en kompis tittar i alla fickor. Vad frågar du?', 'What are you looking for?',
    [['What do you look for?','Kompisen letar just nu. Vilken form visar det?'],['What you looking for?','Det saknas ett litet ord. Vilket ord hör ihop med ”you”?']],
    ['Händer det nu, eller brukar det hända?','I frågan byter are och you plats: are you …?'],
    'What are you looking for? Kompisen letar just nu, så det blir are + looking.', SVEN)
];

const RN2 = [
  V('Välj de ord som passar i luckorna.', 'Mr Holm usually ___ to work, but today he ___ the bus.', 'walks / is taking',
    [['is walking / takes','Vilket av verben hör ihop med ”usually”? Vilket hör ihop med ”today”?'],['walks / takes','Den första luckan stämmer. Är bussen en vana, eller något som bara gäller i dag?']],
    ['Ta en lucka i taget. Vilket tidsord hör till?','”Usually” visar en vana. ”But today” visar att något är annorlunda just nu.'],
    'Mr Holm usually walks to work, but today he is taking the bus. Vana i första delen, just i dag i den andra.', EN),
  T('Skriv verbet i rätt form.', 'Be quiet, please! The baby ___ (sleep).', 'is sleeping', ['’s sleeping',"'s sleeping"],
    [[['sleeps'],'Varför ska man vara tyst? För att det händer just nu. Hur visar du det?'],[['sleeping'],'Nästan! Vilket litet ord behövs före ”sleeping”?']],
    ['Varför säger någon ”Be quiet”?','Skriv två ord: is och verbet med -ing.'],
    'The baby is sleeping. ”Be quiet” visar att barnet sover just nu.'),
  V('Läs vykortet och svara på frågan.', 'What is Ida doing while she writes?', 'Sitting by the lake',
    [['Building a tree house','Det gör de den här veckan. Men var är Ida när hon skriver kortet?'],['Swimming with Lea','Det gör de efter frukosten. Vad är klockan när Ida skriver?']],
    ['Läs den första meningen en gång till.','Klockan är sju, och alla andra sover.'],
    'Ida skriver: ”I am sitting by the lake with a cup of tea.”', { ...EN, figure:LAGER }),
  V('Välj den mening som är rätt.', 'Vilken mening är rätt?', 'I know the answer.',
    [['I am knowing the answer.','”Know” beskriver hur något är, inte något man håller på med. Brukar sådana verb få -ing?'],['I knowing the answer.','Här saknas en del. Och brukar ”know” få -ing?']],
    ['Kan man se att någon vet något, eller är det i huvudet?','Know, like, want och need får sällan -ing, även om det gäller just nu.'],
    'I know the answer. Know beskriver ett tillstånd och står därför i present simple.', SVEN),
  V('Välj rätt form av verbet.', '___ Adam ___ meat?  – No, he is a vegetarian.', 'Does / eat',
    [['Is / eating','Svaret säger att Adam är vegetarian. Handlar frågan om just nu eller om vad Adam brukar äta?'],['Does / eats','Nästan! ”Does” har redan -s. Vad händer då med ”eat”?']],
    ['Handlar frågan om en vana eller om just nu?','I frågor om vanor används does med he, she och it. Efter does står verbet utan -s.'],
    'Does Adam eat meat? Frågan gäller vad Adam brukar äta. Efter ”does” har verbet inget -s.', EN),
  V('Lyssna och svara på frågan.', 'What is different today?', 'The shop is closing early.',
    [['The shop is opening at ten.','Det gäller varje dag. Lyssna efter ”but today”.'],['The shop is selling only bread.','Vad säger rösten om brödet? Lyssna efter ”also”.']],
    ['Lyssna efter ordet ”normally”.','Först får du veta vad som är vanligt, sedan vad som gäller i dag.'],
    'Rösten säger: ”Normally we close at eight, but today we are closing at five.”',
    { ...EN, audio:'Welcome to Green’s. We open at ten every day. Normally we close at eight, but today we are closing at five. We are also selling fresh bread by the door.' }),
  T('Skriv verbet i rätt form.', 'They ___ (not play) now because it is raining.', 'are not playing', ['aren’t playing',"aren't playing"],
    [[['don’t play',"don't play",'do not play'],'Så säger man om en vana. Vad händer just nu?'],[['not playing','are not play'],'Nästan! Du behöver tre delar: are, not och verbet med -ing.']],
    ['Ordet ”now” visar när.','Skriv are, sedan not och sist verbet med -ing.'],
    'They are not playing now because it is raining. Not står mellan are och verbet.'),
  V('Vad är skillnaden?', '”She plays the drums” och ”She is playing the drums”. Vad stämmer?', 'Bara den andra säger att det hörs trummor nu.',
    [['Bara den första säger att det hörs trummor nu.','Vilken av meningarna har is och -ing? Vad visar det?'],['De betyder samma sak.','På svenska låter de likadant. Men vad visar -ing på engelska?']],
    ['Vilken mening kan du säga även när hon sover?','”She plays the drums” berättar vad hon kan eller brukar göra.'],
    '”She plays the drums” är sant även när hon sover. ”She is playing the drums” säger att det händer just nu.'),
  V('Välj det svar som passar.', '‘What do you do on Saturdays?’', '‘I help my aunt in her café.’',
    [['‘I am helping my aunt in her café.’','Frågan gäller lördagar i allmänhet. Vilken form har frågan, do eller are?'],['‘I helping my aunt in her café.’','Här saknas en del av verbet. Och är det en vana eller just nu?']],
    ['Titta på frågan: do you do eller are you doing?','Svara med samma form som i frågan.'],
    'Frågan ”What do you do on Saturdays?” gäller en vana, så svaret står i present simple.', EN)
];

const RN3 = [
  V('Välj den mening som passar bäst.', 'Mia bor i Umeå, men bara den här månaden. Vad passar bäst?', 'Mia is living in Umeå this month.',
    [['Mia lives in Umeå.','Så säger man om Mia bor där hela tiden. Hur visar du att det är för en kort tid?'],['Mia living in Umeå this month.','Tidsuttrycket är bra. Vilket litet ord saknas före ”living”?']],
    ['Är det för alltid eller för en tid?','Present continuous används också om något tillfälligt.'],
    'Mia is living in Umeå this month. Formen med -ing visar att det är tillfälligt.', SVEN),
  T('Skriv verbet i rätt form.', 'Can you turn the music down? I ___ (try) to read.', 'am trying', ['’m trying',"'m trying"],
    [[['try'],'Händer det nu, medan musiken låter? Hur visar du det?'],[['am tryng','am triing'],'Du är nära! Hela ordet ”try” står kvar framför -ing.']],
    ['När försöker personen läsa?','Skriv am och verbet med -ing. Ordet ”try” ändras inte.'],
    'I am trying to read. Det händer just nu. Try behåller y framför -ing.'),
  V('Hitta meningen som måste ändras.', 'Which sentence is wrong?', 'Tom is wanting a new bike.',
    [['Tom is looking at a new bike.','”Look at” är något man gör. Kan det få -ing?'],['Tom needs a new bike.','”Need” står utan -ing här. Är det så det brukar vara?']],
    ['Vilket av verben beskriver något man gör, och vilket beskriver hur det är?','Want, need och know får sällan -ing.'],
    'Det heter ”Tom wants a new bike”. Want beskriver en önskan, inte något man håller på med.', EN),
  V('Läs vykortet och svara på frågan.', 'Which sentence tells us about something temporary?', 'This week we are building a tree house.',
    [['We get up at eight every day.','”Every day” är en vana på lägret. Vilken mening gäller bara en viss tid?'],['I usually hate hammers.','Vad visar ordet ”usually”?']],
    ['Vad betyder ”temporary”? Det liknar ett svenskt ord.','Leta efter -ing och ett uttryck som visar en kort tid.'],
    '”This week” och ”are building” visar att det är tillfälligt.', { ...EN, figure:LAGER }),
  V('Välj de ord som passar i luckorna.', 'Water ___ at 100 degrees. Be careful, the water ___ now!', 'boils / is boiling',
    [['is boiling / boils','Vilken mening är alltid sann? Vilken händer i köket just nu?'],['boils / boils','Den första luckan stämmer. Vad visar ”now” i den andra?']],
    ['En mening är ett faktum och en är en varning.','Fakta står i present simple. Det som händer just nu får -ing.'],
    'Water boils at 100 degrees är ett faktum. The water is boiling now händer just nu.', EN),
  V('Lyssna och svara på frågan.', 'Why is Hiba surprised?', 'Her brother is cooking.',
    [['Her brother is eating pizza.','Det gör brodern ofta. Vad är nytt i kväll?'],['Her brother is at work.','Lyssna efter var brodern är. I vilket rum?']],
    ['Lyssna efter ”never” och ”right now”.','Vad gör brodern som han inte brukar göra?'],
    'Hiba säger: ”He never cooks. But right now he is making soup.” Det är därför Hiba är förvånad.',
    { ...EN, audio:'You won’t believe this. My brother is in the kitchen. He never cooks. He eats pizza four days a week. But right now he is making soup!' }),
  V('Vad är skillnaden?', '”He is kind” och ”He is being kind”. Vad betyder den andra?', 'Han är snäll just nu.',
    [['Han är alltid en snäll person.','Det betyder den första meningen. Vad lägger ”being” till?'],['Han försöker bli snäll i framtiden.','Finns det något som visar framtid? Vad brukar -ing visa?']],
    ['Vad brukar formen med -ing visa?','Den visar något som gäller just nu. Hur blir det med ”kind”?'],
    '”He is kind” beskriver personen. ”He is being kind” beskriver hur han beter sig just nu.'),
  T('Skriv verbet i rätt form.', 'My phone ___ (not work) today. Can I borrow yours?', 'is not working', ['isn’t working',"isn't working",'’s not working',"'s not working"],
    [[['doesn’t work',"doesn't work",'does not work'],'Det kan man också säga. Men hur visar du att det gäller just i dag?'],[['not working','is not work'],'Nästan! Du behöver tre delar: is, not och verbet med -ing.']],
    ['Vilket ord visar att det bara gäller nu?','”Today” visar att det är tillfälligt. Skriv is, not och verbet med -ing.'],
    'My phone is not working today. ”Today” visar att det gäller just nu, så då passar -ing.'),
  V('Välj den bästa fortsättningen.', 'A reporter says: ‘Normally this street is full of cars. But today …’', '‘… children are playing on the road!’',
    [['‘… children play on the road!’','Reportern står där och ser det. Vilken form visar att det händer nu?'],['‘… children playing on the road!’','Bilden är rätt, men verbet är inte helt. Vad saknas?']],
    ['Vad är vanligt, och vad händer i dag?','Reportern beskriver något som händer framför kameran: are + -ing.'],
    '”But today” leder till något som händer nu, och då blir det ”are playing”.', EN)
];

omrade({
  arskurs:7, amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak7-tell-about-an-event', spar:1, uppgift:E1[0] },
    { del:'engelska-ak7-agree-disagree', spar:1, uppgift:A1[1] },
    { del:'engelska-ak7-right-now', spar:1, uppgift:RN1[0] },
    { del:'engelska-ak7-tell-about-an-event', spar:2, uppgift:E2[5] },
    { del:'engelska-ak7-agree-disagree', spar:2, uppgift:A2[6] },
    { del:'engelska-ak7-right-now', spar:2, uppgift:RN2[0] },
    { del:'engelska-ak7-tell-about-an-event', spar:3, uppgift:E3[1] },
    { del:'engelska-ak7-agree-disagree', spar:3, uppgift:A3[1] }
  ],
  delar:{
    'engelska-ak7-tell-about-an-event': {
      titel:'Tell about an event',
      forklaring:[
        'När du berättar om en [[händelse|event]] använder du dåtid, [[past simple]]. [[Regelbundna verb|regelbundna verb]] får -ed: walk – walked, wait – waited. [[Oregelbundna verb|oregelbundna verb]] har egna former: go – went, see – saw, take – took.',
        '[[Tidsord|tidsord]] visar ordningen: first, then, after that, suddenly och in the end. Yesterday, last week och two years ago visar att något redan har hänt.',
        'En berättelse har en början (när, var och vem), en mitt (vad hände?) och ett slut (hur gick det?).',
        'I frågor och nekande meningar visar did dåtiden. Då står verbet i [[grundform]]: Where did you go? I didn’t see it.'
      ],
      exempel:{ titel:'Exempel: Från plan till berättelse', steg:[
        'När, var och vem? Last Saturday my cousin and I were at the beach.',
        'Vad hände först? First we played football.',
        'Vad hände plötsligt? Suddenly the wind took our ball.',
        'Hur slutade det? In the end a man in a boat helped us.',
        'Kontrollera verben: were, played, took och helped står alla i dåtid.' ] },
      ord:{
        'event':'Event betyder händelse, något som har hänt.',
        'past simple':'Den engelska dåtidsformen, till exempel walked, went och saw.',
        'regelbundna verb':'Verb som får -ed i dåtid: play – played.',
        'oregelbundna verb':'Verb som har en egen form i dåtid: go – went. Man lär sig dem utantill.',
        'tidsord':'Ord som visar när något händer eller i vilken ordning, till exempel yesterday och then.',
        'grundform':'Verbet som det står i ordlistan: go, see, play.'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ lang:'en',
        uppgift:'Skriv 5–8 meningar på engelska om något som har hänt. Välj själv: berätta om något du gjorde förra helgen, eller hitta på en händelse. Du kan till exempel skriva om en borttappad nyckel, en snödag eller en dag när någon gick in i fel rum.',
        checklista:['Jag har skrivit 5–8 meningar.','Verben står i dåtid, till exempel went, played och saw.','Jag har använt minst tre tidsord, till exempel first, then och in the end.','Början berättar när, var och vem. Slutet berättar hur det gick.','Varje mening börjar med stor bokstav och slutar med punkt, frågetecken eller utropstecken.'],
        exempel:'Last Monday I was at school with my friend Omar. First we …',
        modell:{
          1:'Last Friday I was at the park with my friend Sara. First we played football. Then we sat down on the grass. Suddenly we saw a small brown dog. It was alone, so we helped it. In the end we found the owner, and everybody was happy.',
          2:'Last Saturday my friend Omar and I baked a cake in our kitchen. First we mixed the eggs, the flour and the sugar. After that we put the cake in the oven and played cards. When it was ready, we tasted it. Suddenly Omar looked at the bag on the table: it was salt, not sugar! Then we made a big fruit salad instead. In the end everybody liked it, and I felt proud.',
          3:'The room was dark, and nobody answered when I said hello. It was last Tuesday, my first day at the chess club at school. I looked at my phone and saw that I was on the wrong floor. First I wanted to go home. Then I took a deep breath and ran up the stairs. Suddenly a door opened.\n‘Are you looking for us?’ a girl asked.\nIn the end I stayed for two hours, and I even won a game.' } }
    },
    'engelska-ak7-agree-disagree': {
      titel:'Agree, disagree, explain',
      forklaring:[
        'I en diskussion säger du din [[åsikt|opinion]], ger ett [[skäl|reason]] och visar med ett [[exempel|example]]: I think … because … For example, …',
        'Du svarar också på det andra säger. Du kan [[hålla med|agree]] (I completely agree with you), hålla med delvis (I agree up to a point, but …) eller invända artigt (I see what you mean, but …).',
        'Förstår du inte? Fråga: What do you mean by …? Vill du höra någon annan? Fråga: What do you think, Sam?',
        'I slutet kan någon [[sammanfatta|sum up]]: So, most of us think that …'
      ],
      exempel:{ titel:'Exempel: Säg emot artigt', steg:[
        'Sam säger: I think winter is the best season.',
        'Visa att du har lyssnat: I see what you mean, but …',
        'Säg din åsikt: … I like summer better …',
        'Ge ett skäl: … because we can be outside more.',
        'Ge ett exempel: For example, I swim in the lake every week in July.' ] },
      ord:{
        'opinion':'Opinion betyder åsikt, vad du tycker.',
        'reason':'Reason betyder skäl, varför du tycker så.',
        'example':'Example betyder exempel, något som visar vad du menar.',
        'agree':'Agree betyder hålla med. Disagree betyder att inte hålla med.',
        'sum up':'Sum up betyder sammanfatta, alltså att säga det viktigaste kort.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'en',
        uppgift:'Läs vad Sam tycker och svara på engelska med 4–6 meningar. Du får hålla med, hålla med delvis eller invända artigt.\n\nSam: I think it’s better to work alone than in a group because it’s quiet.',
        checklista:['Jag har skrivit 4–6 meningar.','Jag visar om jag håller med, håller med delvis eller inte håller med.','Jag ger ett skäl med because.','Jag ger ett exempel med for example.','Jag ställer en fråga till Sam.'],
        exempel:'I see what you mean, Sam, but I think … because …',
        modell:{
          1:'I agree with you, Sam. I like to work alone because I can think better. For example, I read faster when the room is quiet. Group work is fun, but it can be noisy. What do you do when it is noisy?',
          2:'I agree up to a point, Sam, but I think group work is often better. It is quiet when you work alone, but nobody can help you. I like working in a group because we get more ideas. For example, my group made a poster about rivers last month, and everyone knew something different. What do you think about working in pairs?',
          3:'I see what you mean, Sam, but I don’t completely agree. It’s true that a quiet room helps when you read or write. But I think we need group work too because you have to explain your ideas to others. For example, I didn’t really understand fractions until I helped a friend with them. What do you mean by ‘better’: that we work faster, or that we learn more? Maybe we could start alone and then compare our answers in a group.' } }
    },
    'engelska-ak7-right-now': {
      titel:'Right now or every day?',
      forklaring:[
        'På svenska säger du ”jag läser” både om en [[vana]] och om det du gör just nu. På engelska finns två former.',
        '[[Present simple]] visar vanor och fakta: I read every day. Med he, she och it får verbet -s: She reads.',
        '[[Present continuous]] visar det som händer just nu eller bara en kort tid: I am reading now. Du behöver två delar: am, is eller are och verbet med -ing.',
        'Tidsorden hjälper dig. Every day, [[usually]] och always visar vanor. Right now, [[at the moment]] och Look! visar just nu. Några verb får sällan -ing: know, like, want och need.'
      ],
      exempel:{ titel:'Exempel: Vana eller just nu?', steg:[
        'Du vill säga: Titta! Det regnar.',
        'Fråga: Är det en vana, eller händer det just nu? Det händer just nu.',
        'Välj am, is eller are. Till ”it” hör ”is”.',
        'Sätt -ing på verbet: rain – raining.',
        'Hela meningen: Look! It is raining.',
        'Jämför med en vana: It rains a lot in November.' ] },
      ord:{
        'vana':'Något man brukar göra, till exempel varje dag eller varje vecka.',
        'present simple':'Verbformen för vanor och fakta: I read, she reads.',
        'present continuous':'Verbformen för det som händer just nu: am, is eller are + verb med -ing.',
        'usually':'Usually betyder oftast eller brukar.',
        'at the moment':'At the moment betyder just nu, för tillfället.'
      },
      antal:8,
      spar:{ 1:RN1, 2:RN2, 3:RN3 },
      skriv:{ lang:'en',
        uppgift:'Du är reporter och sänder direkt från en påhittad plats, till exempel en marknad, en strand eller en skola där allt är annorlunda i dag. Skriv 6–8 meningar på engelska. Berätta vad som händer just nu och vad som brukar hända.',
        checklista:['Jag har skrivit 6–8 meningar.','Minst tre meningar berättar vad som händer just nu, med am, is eller are och -ing.','Minst två meningar berättar vad som brukar hända.','Jag har använt minst två tidsord, till exempel usually och right now.','Verben har -s efter he, she och it när det är en vana.'],
        exempel:'Good morning! I am standing on the beach. Usually it is …',
        modell:{
          1:'Good morning! I am standing on the beach. Usually it is empty in March. But today fifty people are swimming! A dog is running in the water. A man is selling hot soup. He usually sells ice cream.',
          2:'Hello from the market in Eastmere! On a normal Saturday people buy fruit and flowers here. But today is different, because a goat is standing on a table. It is eating a hat, and nobody knows what to do. The owner usually sits next to the goat, but right now she is drinking coffee. Two children are taking photos. I am trying not to laugh.',
          3:'This is Alva, live from the town library. Normally you can hear a pin drop in here, because everybody reads in silence. Right now, however, a brass band is playing between the shelves. The librarian, who never raises his voice, is shouting the names of the songs. Outside, more and more people are stopping to listen. I don’t know who invited the band, and nobody else seems to know either. One thing is clear: people are smiling, and somebody is dancing with a trolley full of books.' } }
    }
  }
});
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 7) === */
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

/* ---------- Del 1: Everyday words ---------- */
const W1 = [
  V('Välj ordet som passar i luckan.', 'It is cold in my room at night, so I sleep under two ___.', 'blankets',
    [['curtains','De hänger framför fönstret. Vad lägger man över sig i sängen?'],['towels','Dem torkar man sig med efter duschen. Vad värmer i sängen?']],
    ['Vad gör personen, och varför?','Orden ”cold” och ”sleep under” visar vad det är för sorts sak.'],
    '”Blankets” betyder filtar. ”Curtains” är gardiner och ”towels” är handdukar.', EN),
  V('Välj det som passar i samtalet.', '“Can I borrow your ruler?” “Sure! What do you need it for?”', '“I have to draw a straight line.”',
    [['“I have to cut this paper in two.”','Till det behöver man en sax, ”scissors”. Vad gör man med en ”ruler”?'],['“I have to remove a wrong word.”','Till det behöver man ett suddgummi. Vad gör man med en ”ruler”?']],
    ['Vilken sak i pennskrinet är en ”ruler”?','Den är lång och rak och har siffror på kanten.'],
    '”Ruler” betyder linjal. Med den drar man raka streck: ”a straight line”.', EN),
  T('Skriv ordet som saknas. Det är ett rum.', 'You sleep in the bedroom, and you cook in the ___.', 'kitchen', ['the kitchen'],
    [[['kichen','kitchin','kithen','kitshen','kitchn'],'Rätt rum! Titta på stavningen. Vilka tre konsonanter står efter varandra mitt i ordet?'],[['chicken'],'Det betyder kyckling. Orden liknar varandra. Vad heter rummet?'],[['kök','köket'],'Det är det svenska ordet. Vad heter det på engelska?']],
    ['I vilket rum står spisen?','Ordet börjar på ”k” och har sju bokstäver.'],
    '”Kitchen” betyder kök. Det stavas med -tch- i mitten.'),
  V('Välj ordet som passar bäst.', 'Amira has the biggest part in the school play tonight. Her hands are shaking, and she can’t eat. How does she feel?', 'nervous',
    [['bored','Så känner man sig när inget händer. Vad händer i kväll?'],['proud','Så känner man sig när något har gått bra. Har pjäsen börjat än?']],
    ['Vad ska Amira göra i kväll?','Skakiga händer och ingen matlust: vilken känsla passar före ett framträdande?'],
    '”Nervous” betyder nervös. ”Bored” är uttråkad och ”proud” är stolt.', EN),
  V('Lyssna och svara på frågan.', 'What does Maja ask Sam to buy?', 'butter and eggs',
    [['bread and milk','Maja nämner dem. Men finns de redan hemma?'],['eggs and bread','Äggen stämmer. Vad säger Maja om brödet?']],
    ['Vad finns redan hemma, och vad saknas?','Maja nämner fyra saker. Vilka två har de redan?'],
    'Bröd och mjölk finns redan hemma. Smör och ägg saknas: ”butter and eggs”.',
    { ...EN, audio:'Hi Sam, it’s Maja. Are you still at the shop? I want to make breakfast for everyone tomorrow. We have bread and milk at home, but we don’t have any butter or eggs. Can you get some, please?' }),
  V('Hitta ordet som inte hör ihop med de andra.', 'Which word is the odd one out?', 'pillow',
    [['fork','Den ligger bredvid tallriken. Vad har tre av sakerna gemensamt?'],['spoon','Den använder man till soppa. Vad har tre av sakerna gemensamt?'],['knife','Den skär man med. Vad har tre av sakerna gemensamt?']],
    ['Var i hemmet hittar du de fyra sakerna?','Tre av sakerna använder man när man äter.'],
    '”Fork”, ”spoon” och ”knife” är gaffel, sked och kniv. ”Pillow” betyder kudde och hör till sängen.', EN),
  V('Läs menyn och gissa ordet av sammanhanget.', 'Vad betyder ”stew”?', 'gryta',
    [['smörgås','Äter man en smörgås varm med sked? Vad står det om såsen?'],['efterrätt','Brukar det vara kött och lök i en efterrätt?']],
    ['Vad finns det i en ”stew”, och hur äter man den?','Kött och grönsaker som kokas länge i en sås. Vad kallas det på svenska?'],
    '”Stew” betyder gryta. Ledtrådarna är köttet, grönsakerna, såsen och att den kokar länge.',
    { figure:TEXT('Today’s school lunch', ['Stew with meat, carrots and onions. We cook it slowly for three hours in a thick brown sauce. Eat it hot, with a spoon and some bread.']) }),
  V('Välj ordet som passar i luckan.', '“Which lesson do we have after lunch?” “I’m not sure. Let’s look at the ___.”', 'timetable',
    [['homework','Det gör man efter skolan. Var står det vilka lektioner man har?'],['playground','Där är man på rasten. Var står det vilka lektioner man har?']],
    ['Vad vill den som frågar veta?','Ordet är sammansatt. Den första delen har med klockan att göra.'],
    '”Timetable” betyder schema. ”Homework” är läxa och ”playground” är skolgård.', EN),
  V('Hitta ordet som är fel.', '“I was so hungry after training that I drank two big cheese sandwiches.” Which word is wrong?', 'drank',
    [['hungry','Det betyder hungrig, och det passar före en måltid. Vilket ord passar inte ihop med smörgåsar?'],['training','Det betyder träning, och man kan bli hungrig av det. Vad gör man med en smörgås?']],
    ['Vad gör personen med smörgåsarna?','Pröva att översätta meningen. Vilket verb låter konstigt?'],
    'Smörgåsar äter man: ”I ate two big cheese sandwiches.” ”Drank” är dåtid av ”drink”.', EN)
];

const W2 = [
  V('Läs texten och gissa ordet av sammanhanget.', 'What is a “neighbour”?', 'a person who lives near you',
    [['a person who owns the building','Står det att Mrs Khan äger huset? Var finns hennes dörr?'],['a person who teaches cooking','Hon bakade en paj. Men var bor hon?']],
    ['Vad får du veta om var Mrs Khan bor?','Jämför hennes dörr med familjens dörr.'],
    '”Neighbour” betyder granne. Mrs Khans dörr är bredvid familjens dörr.',
    { ...EN, figure:TEXT('Our new home', ['We moved last week. Our flat is on the third floor. The door next to ours is green, and that is where Mrs Khan lives. She is a very friendly neighbour. On our first evening she brought us an apple pie.']) }),
  V('Välj ordet som passar i luckan.', 'I drew this line in the wrong place. Can I borrow your ___? I want to remove it.', 'rubber',
    [['sharpener','Med den gör man pennan vass. Vad behöver man för att ta bort ett streck?'],['ruler','Med den drar man raka streck. Vad behöver man för att ta bort ett?']],
    ['Vad vill personen göra med strecket?','”Remove” betyder ta bort. Vad använder du när du har skrivit fel med blyerts?'],
    '”Rubber” är suddgummi på brittisk engelska. På amerikansk engelska heter det ”eraser”.', EN),
  T('Skriv ordet som saknas. Det beskriver hur personen känner sig.', 'I haven’t eaten anything since seven o’clock this morning. I’m so ___ that my stomach is making noises!', 'hungry', ['starving'],
    [[['hungrey','hungy','hungary','hunger','hungrig','hungri'],'Du är på rätt väg. Ordet ska vara ett adjektiv på engelska. Hur slutar det?'],[['angry'],'Orden liknar varandra, men det betyder arg. Vad känner man när man inte har ätit?'],[['thirsty'],'Det betyder törstig. Vad har personen inte gjort sedan i morse?'],[['full'],'Det betyder mätt här. Har personen ätit mycket eller lite?']],
    ['Vad har personen inte gjort på många timmar?','Vad brukar det bero på när magen låter?'],
    '”Hungry” betyder hungrig. ”Hunger” är substantivet hunger.'),
  V('Välj ordet som passar i luckan.', 'Noah’s little sister swam 25 metres for the first time. Noah told all his friends about it. He was very ___ of her.', 'proud',
    [['afraid','”Afraid of” betyder rädd för. Varför berättar Noah för alla?'],['tired','”Tired of” betyder trött på. Är det något bra eller dåligt som har hänt?']],
    ['Har något gått bra eller dåligt?','Hur känner man sig när någon man tycker om har lyckats?'],
    '”Proud of” betyder stolt över. Noah berättar för alla, för att systern har klarat något nytt.', EN),
  V('Lyssna och svara på frågan.', 'Which job does Leo not need to do?', 'set the table',
    [['take out the rubbish','Vad säger rösten att Leo ska göra på väg ut?'],['put away the towels','Vad säger rösten om handdukarna?']],
    ['Vilka tre saker nämns?','Lyssna efter ”don’t worry about”. Vad kommer sedan?'],
    'Leo ska lägga undan handdukarna och gå ut med soporna. Någon annan dukar bordet: ”set the table”.',
    { ...EN, audio:'Hi Leo, it’s Dad. Before you go to football, please put the clean towels in the bathroom cupboard. And take the rubbish out when you leave. Don’t worry about the table. I’ll set it when I get home.' }),
  V('Välj ordet som passar i luckan.', '“How was the film?” “Two hours and nothing happened! I was so ___ that I almost fell asleep.”', 'bored',
    [['boring','Det beskriver filmen, inte hur personen kände sig. Vilken ändelse beskriver en känsla?'],['sad','Det betyder ledsen. Vad säger personen om det som hände i filmen?']],
    ['Beskriver ordet filmen eller personen?','Ändelsen -ed beskriver ofta hur någon känner sig. Ändelsen -ing beskriver det som ger känslan.'],
    'Filmen är ”boring” (tråkig), och personen är ”bored” (uttråkad).', EN),
  V('Välj rätt ordning.', 'How do you make pancakes? Put the steps in order.', 'B – C – A',
    [['C – B – A','Slutet stämmer. Men vad måste du ha innan du kan hälla något i pannan?'],['B – A – C','Början stämmer. Kan man lägga på sylt innan pannkakan är stekt?']],
    ['Vad behöver vara klart innan man steker?','”Mix” betyder blanda, ”pour” hälla och ”serve” servera.'],
    'Först blandar man smeten (B), sedan steker man (C) och till sist serverar man (A).',
    { ...EN, figure:TEXT('Pancakes', ['A: Serve them warm with jam.','B: Mix flour, milk and eggs in a bowl.','C: Pour a little into a hot pan and fry it on both sides.']) }),
  V('Hitta meningen där ett ord är fel.', 'One of these sentences has a wrong word. Which one?', 'I cut the bread with a sharp spoon.',
    [['She put the plates in the cupboard.','”Plates” är tallrikar. Är det konstigt att de står i ett skåp?'],['He hung his jacket behind the door.','”Hung” är dåtid av ”hang”. Kan en jacka hänga där?']],
    ['Se varje mening som en bild. Vilken bild blir konstig?','Kontrollera att saken passar till det personen gör.'],
    'Bröd skär man med en kniv: ”a sharp knife”. ”Spoon” betyder sked.', EN),
  V('Läs meddelandet och gissa ordet av sammanhanget.', 'Vad är ”leftovers”?', 'mat som blev över',
    [['mat från en restaurang','Vem lagade maten, och när?'],['mat som är utan kött','Står det något om vad maten innehåller? Varför finns den kvar?']],
    ['Vad hände i går, och vad finns i kylen i dag?','Dela ordet: ”left” + ”over”. Vad betyder ”over” här?'],
    '”Leftovers” är rester, alltså mat som blev över. I går lagades det för mycket pasta.',
    { figure:TEXT('A note on the fridge', ['Hi Sara! I made far too much pasta last night, so there are leftovers in the blue box. Heat them up for lunch if you like. See you at six!']) })
];

const W3 = [
  V('Läs texten och gissa ordet av sammanhanget.', 'Vad betyder ”attic”?', 'vind',
    [['källare','Var i huset ligger källaren, och vad står det om taket?'],['garderob','Kan man gå uppför en stege till en garderob? Vad står det om taket?']],
    ['Var i huset ligger rummet?','Sätt ihop flera ledtrådar: stegen, taket och värmen.'],
    '”Attic” betyder vind. Man går upp för en stege, taket är nära och det blir varmt på sommaren.',
    { figure:TEXT('Old things', ['We climbed a ladder to get into the attic. I had to bend my head, because the roof was so low. In summer it gets very hot up there. There were boxes of toys everywhere, and an old lamp covered in dust.']) }),
  V('Välj den ledtråd som hjälper mest.', 'Du kan inte ordet ”spicy”. Vilka ord hjälper dig mest att förstå det?', 'his lips were burning',
    [['he finished the bowl','Det visar att soppan tog slut. Får du veta hur den smakade?'],['the soup was so','Det visar att ordet beskriver soppan. Men soppa kan vara på många sätt. Vad hände med Elias?']],
    ['Vilken del visar hur soppan var?','”So … that” visar en följd. Vad blev följden av att soppan var ”spicy”?'],
    'Läpparna brände, alltså var soppan stark. ”Spicy” betyder starkt kryddad. Leta efter följden när du gissar ett ord.', { ...SVEN, figure:TEXT(null, ['The soup was so spicy that Elias’s lips were burning, but he finished the bowl.']) }),
  V('Läs meddelandet och välj ordet som passar.', '“Sorry, I can’t come yet. I have to vacuum the living room and wash the floors.” What does Omar have to do?', 'some housework',
    [['some homework','Det är uppgifter från skolan. Är det skolarbete att dammsuga?'],['some woodwork','Det är slöjd med trä. Vad ska Omar göra med golven?']],
    ['Var gör man sådana sysslor, och för vem?','Alla tre orden slutar på ”work”. Vad säger den första delen?'],
    '”Housework” är hushållsarbete, till exempel att dammsuga. ”Homework” är läxor från skolan.', EN),
  V('Välj ordet som beskriver känslan.', 'Hiba thought she had lost her keys. She looked everywhere. Then she felt something hard in her pocket. How did she feel at that moment?', 'relieved',
    [['jealous','Det betyder avundsjuk. Vill Hiba ha något som någon annan har?'],['disappointed','Det betyder besviken. Slutade det bra eller dåligt?']],
    ['Vad är det hårda i fickan?','Känslan kommer när man har varit orolig och det sedan löser sig.'],
    '”Relieved” betyder lättad. Det hårda i fickan var nycklarna, så oron försvann.', EN),
  V('Lyssna och dra en slutsats.', 'What is happening in the classroom?', 'A test is about to start.',
    [['A lesson is coming to an end.','Ska eleverna börja eller sluta? Vad får de fyrtio minuter till?'],['A group is going on a trip.','Var ska väskorna vara? Skulle man lämna dem där på en utflykt?']],
    ['Vad får ligga på bänken, och vad får det inte?','Det sägs aldrig rakt ut. Lägg ihop väskorna, tystnaden och tiden.'],
    'Väskorna ska bort, det ska vara tyst och eleverna har fyrtio minuter. Tillsammans visar det att ett prov ska börja.',
    { ...EN, audio:'Good morning, everyone. Please put your bags under your desks. You need a pencil, a ruler and a rubber, nothing else. No talking from now on, please. You have forty minutes.' }),
  V('Välj den förklaring som hjälper lyssnaren mest.', 'You have forgotten the word “towel”. What can you say so that people understand exactly what you mean?', 'You dry yourself with it after a shower.',
    [['It is soft, and you often find it in the bathroom at home.','Det kan också vara en badrumsmatta. Vad är det bara en handduk används till?'],['You can buy it in many colours, both big and small.','Det stämmer på nästan allt. Vad är det bara en handduk används till?']],
    ['Vilken förklaring passar bara på en enda sak?','När du saknar ett ord hjälper det ofta att berätta vad saken används till.'],
    'Att berätta vad man gör med saken är ofta tydligast. De andra förklaringarna stämmer på många saker.', EN),
  T('Lös gåtan. Skriv svaret på engelska.', 'You find them in many houses. They go up and down, but they never move. What are they?', 'stairs', ['the stairs','staircase','a staircase','the staircase','staircases','stairway','a stairway','stairways','steps','the steps'],
    [[['lift','a lift','the lift','elevator','an elevator','lifts','elevators'],'Den går upp och ner. Men står den stilla?'],[['trappa','trappor'],'Du har löst gåtan! Vad heter det på engelska?'],[['stars'],'Du är nära! Det betyder stjärnor. En bokstav saknas. Vilken?'],[['stair'],'Du är nära! Gåtan säger ”they”. Vilken ändelse behövs?'],[['stears','steirs','staires','stares'],'Rätt sak! Titta på stavningen. Vilka två vokaler står i mitten?']],
    ['Vad använder du för att komma till en annan våning?','”Go up and down” kan betyda att något leder upp och ner, inte att det rör sig.'],
    '”Stairs” betyder trappa. Ordet står nästan alltid i plural på engelska.'),
  V('Samma ord kan betyda olika saker. Välj rätt mening.', '“Let’s play cards in the break.” In which sentence does “break” mean the same thing?', 'We needed a break after two lessons.',
    [['Be careful, or you will break the glass.','Här är ordet ett verb. Vad händer med glaset?'],['How did you break your new phone?','Vad har hänt med mobilen? Är det en stund att vila?']],
    ['Är ordet något man gör eller något man har i exemplet?','Pröva att byta ut ordet mot ”rest”, vila. I vilken mening går det?'],
    'I exemplet är ”break” ett substantiv: rast eller paus. Som verb betyder det att ha sönder något.', EN),
  V('Välj orden som passar i luckorna.', 'On Saturdays I have to ___ my bed, ___ the table and ___ the dishes.', 'make – set – do',
    [['do – make – set','Vilket ord hör ihop med ”the table”? Vad gör man med tallrikarna då?'],['set – do – make','Vilket ord hör ihop med ”the dishes”, alltså disken?']],
    ['Börja med den lucka du är säkrast på. Vilket verb hör ihop med ”the table”?','Orden hör ihop i fasta par och går sällan att översätta rakt av. ”Bädda sängen” har samma verb som ”göra ett misstag”.'],
    '”Make the bed” är bädda sängen, ”set the table” duka och ”do the dishes” diska. Lär dig sådana ord som hela fraser.', EN)
];

/* ---------- Del 2: False friends ---------- */
const F1 = [
  V('Välj rätt betydelse på svenska.', 'Vad betyder ”chef” i meningen?', 'kock',
    [['chef','Så ser ordet ut på svenska. Men vem lagar soppan på en restaurang?'],['servitör','Den personen bär ut maten. Vem lagar den?']],
    ['Vad gjorde personen?','Ordet lurar dig om du bara tittar på hur det ser ut. Läs vad personen lagade.'],
    '”Chef” betyder kock. En chef på jobbet heter ”boss” eller ”manager”.', { figure:TEXT(null, ['The chef made a wonderful soup.']) }),
  V('Välj rätt betydelse på svenska.', 'Vad fick Sara?', 'en present',
    [['ett gift','Så ser ordet ut på svenska. Vad brukar man få när man fyller år?'],['en kram','Det kan man också få. Men vad betyder ”gift”?']],
    ['Vilken dag är det i meningen?','Ordet lurar, för det ser ut som något farligt på svenska. Vad passar på en födelsedag?'],
    '”Gift” betyder present. Det farliga ämnet gift heter ”poison” på engelska.', { figure:TEXT(null, ['Sara got a small gift from her cousin on her birthday.']) }),
  V('Välj ordet som passar i luckan.', 'It’s hot today! Do you want your strawberry ___ in a cup or in a cone?', 'ice cream',
    [['glass','Så ser det svenska ordet ut. Vad betyder ”glass” på engelska?'],['jam','Det betyder sylt. Vad äter man ur en strut, ”a cone”?']],
    ['Vad äter man gärna när det är varmt?','”Cone” betyder strut. Se upp för ordet som ser svenskt ut.'],
    'Glass som man äter heter ”ice cream”. Det engelska ordet ”glass” betyder glas.', EN),
  V('Välj rätt betydelse på svenska.', 'Vad är ”a barn”?', 'en lada',
    [['ett barn','Så ser ordet ut på svenska. Kan man lägga hö i det?'],['en åker','Den ligger utomhus. Blir höet torrt där när det regnar?']],
    ['Vad behöver bonden när det regnar?','”Hay” betyder hö. Var ligger höet torrt?'],
    '”Barn” betyder lada, en byggnad på en bondgård. Barn heter ”child” eller ”children”.', { figure:TEXT(null, ['It’s raining. The farmer wants the hay to stay dry, so he puts it in the barn.']) }),
  V('Lyssna och svara på frågan.', 'What has Liam found for Nora?', 'a long story in a book',
    [['a short story in a magazine','Det svenska ordet ”novell” lurar. Hur många sidor har det Liam har hittat?'],['a new film about an island','Ön är med. Men var är Liam, och vad kan man låna där?']],
    ['Hur många sidor nämns?','”Novel” liknar ett svenskt ord men betyder något annat. Tänk på längden.'],
    '”Novel” betyder roman, en lång berättelse. En novell heter ”short story”.',
    { ...EN, audio:'Hi Nora, it’s Liam. I’m at the library, and I’ve found a novel for you. It’s about two friends on an island, and it’s three hundred pages long. I think you’ll love it.' }),
  T('Skriv ordet som saknas. På svenska heter det karta.', 'We were lost, so we looked at a ___ of the town to find the station.', 'map', ['a map'],
    [[['karta','carta'],'Det är det svenska ordet. Det engelska ser i stället ut som något man lägger papper i. Vilket?'],[['card','cart','chart'],'Det liknar ”karta” men betyder något annat. Vilket kort ord ser ut som något man lägger papper i?'],[['mapp'],'Så stavas ett svenskt ord. Hur många ”p” har det engelska?'],[['maps'],'Vad säger ”a” framför luckan: är det en eller flera?']],
    ['Vad behöver man när man har gått vilse?','Ordet har tre bokstäver och liknar något som man samlar papper i.'],
    '”Map” betyder karta. En mapp heter ”folder” på engelska.'),
  V('Välj rätt förklaring.', 'Vad vill personen veta om skorna?', 'vilket märke de har',
    [['om de har brunnit','Så lurar det svenska ordet ”brand”. Vad brukar man fråga om fina skor?'],['vilken storlek de har','Det heter ”What size …?”. Vad betyder ”brand”?']],
    ['Varför frågar man om någons skor när man tycker om dem?','”Brand” har inget med eld att göra på engelska. Tänk på det som står på skorna.'],
    '”Brand” betyder märke. En brand heter ”fire” på engelska.', { figure:TEXT(null, ['I like your shoes! What brand are they?']) }),
  V('Välj rätt förklaring.', 'Vad är problemet?', 'Det är dyrt att bo där.',
    [['Det är jobbigt att hålla rent där.','Så lurar det svenska ordet ”rent”. Vad betalar man för en lägenhet varje månad?'],['Det är väldigt högt i tak där.','”High” kan betyda hög. Men är det taket som är högt?']],
    ['Vad kan vara högt när man bor i en lägenhet?','”But” visar att det kommer något negativt. ”Rent” är något man betalar.'],
    '”Rent” betyder hyra. Hyran är hög. Ren heter ”clean” på engelska.', { figure:TEXT(null, ['Our flat is nice, but the rent is high.']) }),
  V('Välj den mening som är rätt.', 'You are in a burger restaurant, and you want to order. What do you say?', 'Can I have a hamburger, please?',
    [['Can I become a hamburger, please?','”Become” betyder bli, inte få. Vill du själv förvandlas till mat?'],['Can I be a hamburger, please?','”Be” betyder vara. Vill du vara en hamburgare eller äta en?']],
    ['Vad vill du: få något eller bli något?','”Become” betyder bli. Vilket verb använder man för att få mat?'],
    '”Can I have …?” betyder ”Kan jag få …?”. ”Become” betyder bli, som i ”I want to become a pilot”.', EN)
];

const F2 = [
  V('Välj ordet som betyder samma sak.', '“It might rain, so Elias packed a dry jumper. That was sensible.” What does “sensible” mean here?', 'wise',
    [['emotional','Det betyder känslosam. Handlar meningen om känslor eller om att tänka efter?'],['quick','Det betyder snabb. Står det något om hur fort Elias packade?']],
    ['Var det bra eller dåligt att packa en torr tröja?','”Sensible” liknar ett svenskt ord om känslor, men det lurar. Vad visar Elias genom att packa så?'],
    '”Sensible” betyder förnuftig eller klok. Känslig heter ”sensitive” på engelska.', EN),
  V('Välj ordet som passar i luckan.', 'I’m going to make a summer dress, so I need two metres of light ___.', 'fabric',
    [['factory','Där tillverkas saker. Kan man köpa två meter av det?'],['paper','Det kan man köpa på rulle. Men brukar man sy kläder av det?']],
    ['Vad gör man en klänning av?','Ordet liknar det svenska ordet för en plats där saker tillverkas, men det är något mjukt.'],
    '”Fabric” betyder tyg. En fabrik heter ”factory”.', EN),
  T('Skriv det engelska ordet för fabrik.', 'My aunt works in a ___ where they make bikes.', 'factory', ['a factory','bike factory','plant'],
    [[['fabric','a fabric'],'Det är en falsk vän! Ordet betyder tyg. Vad heter platsen där saker tillverkas?'],[['fabrik'],'Det är det svenska ordet. Vad heter det på engelska?'],[['factori','factry','faktory','factary'],'Du är nära! Hur stavas ändelsen? Jämför med ”history”.'],[['factories'],'Vad säger ”a” framför luckan: är det en eller flera?']],
    ['Vad heter ett ställe där många cyklar tillverkas?','Ordet börjar på ”fac” och slutar som ”story”.'],
    '”Factory” betyder fabrik. ”Fabric” ser mer svenskt ut men betyder tyg.'),
  V('Välj ordet som passar i luckan.', '“Hello, I’d like to give back this jacket and get my money back.” “Of course. Do you have the ___?”', 'receipt',
    [['recipe','Det använder man när man lagar mat. Vad får man i kassan när man har betalat?'],['present','Det betyder gåva. Vad behöver man visa för att få pengarna tillbaka?']],
    ['Vad får man i kassan när man har betalat?','Två av orden liknar det svenska ”recept”. Det ena hör till köket. Vilket hör till affären?'],
    '”Receipt” betyder kvitto. Ett recept till matlagning heter ”recipe”.', EN),
  V('Hitta ordet som ska bytas ut.', 'Noah writes to a friend in England: “School is closed in July, so I’m going to Greece on my semester.” Which word should he use instead of “semester”?', 'holiday',
    [['term','Det är det brittiska ordet för termin. Är skolan öppen eller stängd i juli?'],['lesson','Det betyder lektion. Vad har man när skolan är stängd hela juli?']],
    ['Vad menar Noah på svenska?','På engelska är ”semester” en del av skolåret. Vad heter den lediga tiden?'],
    'Noah menar semester, alltså ”holiday”. Det engelska ordet ”semester” betyder termin, mest i USA.', EN),
  V('Välj rätt förklaring.', 'Vad vill personen?', 'få se att det är sant',
    [['själv få testa att jonglera','Så lurar det svenska ordet ”prova”. Vem ska göra något här?'],['att den andra ska öva mer','Tror personen på det den andra säger? Vad behövs då?']],
    ['Tror personen på det som den andra säger?','”Prove” är släkt med ”proof”, bevis.'],
    '”Prove it!” betyder ”Bevisa det!”. Att prova heter ”try”.', { figure:TEXT(null, ['You can juggle five balls? Prove it!']) }),
  V('Lyssna och svara på frågan.', 'What should the pupils do with the second page?', 'write nothing on it',
    [['write their names on it','Var ska namnet stå? Lyssna på början en gång till.'],['colour it so that it shines','Så lurar det svenska ordet ”blank”. Vad ska sidan användas till i morgon?']],
    ['Vad gäller för den första sidan, och vad gäller för den andra?','”Blank” har inget med glans att göra här. Varför sparar läraren sidan till i morgon?'],
    '”Blank” betyder tom. Eleverna ska lämna den andra sidan tom. Blank som i glänsande heter ”shiny”.',
    { ...EN, audio:'Please open your books. Write your name at the top of the first page, and then start your story. Leave the second page blank. We’re going to draw a picture there tomorrow.' }),
  V('Hitta meningen där ett ord är fel.', 'In which sentence should “sea” be changed to “lake”?', 'Vättern is a very deep sea in Sweden.',
    [['We took a boat across the sea to Finland.','Vad ligger mellan Sverige och Finland: en sjö eller ett hav?'],['Many big fish live in the open sea.','”The open sea” betyder öppna havet. Stämmer det?']],
    ['Vad är skillnaden mellan en sjö och ett hav?','”Sea” ser ut som ”sjö” men betyder hav. Vilken mening handlar om en sjö?'],
    'Vättern är en sjö: ”a very deep lake”. ”Sea” betyder hav.', EN),
  V('Välj ordet som passar i luckan.', 'Our teacher said: “Write three ___ about your weekend. Start each one with a capital letter and end it with a full stop.”', 'sentences',
    [['meanings','Så lurar det svenska ordet ”meningar”. Vad betyder ”the meaning of a word”?'],['letters','Det betyder bokstäver eller brev. Vad sätter man punkt efter?']],
    ['Vad sätter man en punkt, ”a full stop”, efter?','”Meaning” betyder betydelse. Vad heter det man skriver från stor bokstav till punkt?'],
    'En mening som man skriver heter ”sentence”. ”Meaning” betyder betydelse.', EN)
];

const F3 = [
  V('Läs samtalet och förklara missförståndet.', 'What did Amira want to say in her first sentence?', 'My mum is a manager.',
    [['My mum is a cook.','Så förstod Ben det. Var arbetar Amiras mamma?'],['My mum is a teacher.','Nämner någon en skola? Vad betyder det svenska ordet ”chef”?']],
    ['Var arbetar Amiras mamma, och vad tror Ben?','Amira tänkte på ett svenskt ord. Vad betyder det på svenska?'],
    'Amira tänkte på det svenska ordet ”chef”. Det heter ”manager” eller ”boss”. ”Chef” betyder kock, och därför frågade Ben om mat.',
    { ...EN, figure:TEXT('At lunch', ['Amira: My mum is a chef.','Ben: Cool! Does she make nice food at home too?','Amira: What? No, she works in a bank. She has ten people in her team.']) }),
  V('Välj orden som passar i luckorna.', 'Leo’s ears are very ___, so it was ___ of him to bring ear plugs to the concert.', 'sensitive – sensible',
    [['sensible – sensitive','Vilket av orden betyder klok? Kan öron vara kloka?'],['sensitive – sensitive','Den första luckan stämmer. Vad säger man om att ta med öronproppar: känsligt eller klokt?']],
    ['Vilken lucka beskriver öron, och vilken beskriver ett val?','Ett av orden betyder känslig och det andra klok. Det som ser mest svenskt ut är det som lurar.'],
    '”Sensitive” betyder känslig och ”sensible” förnuftig. Leo har känsliga öron, så valet var klokt.', EN),
  V('Välj den regel som stämmer.', '”Winter” betyder vinter och ”arm” betyder arm. Men ”gift” betyder present och ”novel” betyder roman. Vilken regel passar på alla fyra?', 'Lika ord kan betyda samma sak, men meningen måste visa det.',
    [['Lika ord betyder nästan alltid olika saker, så lita aldrig på dem.','Stämmer det för ”winter” och ”arm”?'],['Korta ord betyder samma sak, men långa ord lurar dig nästan jämt.','Är ”gift” längre än ”winter”?']],
    ['Pröva varje regel på alla fyra orden.','En regel håller bara om inget av exemplen säger emot den.'],
    'Många ord som liknar varandra betyder faktiskt samma sak, men inte alla. Kontrollera därför att betydelsen passar i meningen.'),
  V('Hitta ordet som är fel i texten.', 'One word in Tove’s text does not mean what she thinks. Which one?', 'novel',
    [['barn','Vad fanns där inne? Passar det ihop med en lada?'],['factory','Vad gör man på platsen? Passar det ihop med cyklar?']],
    ['Tre ord i texten kan lura en svensk läsare. Passar vart och ett med det som står runt omkring?','Titta på siffrorna i texten. Är något för litet eller för stort?'],
    'En ”novel” är en roman och har fler än fyra sidor. Tove menar en novell: ”short story”.',
    { ...EN, figure:TEXT('My week on a farm', ['We stayed on a farm for a week. The barn was full of hay, and we played there when it rained. One day we visited a factory where they make bikes. In the evening I read a whole novel. It was four pages long, and I liked the ending.']) }),
  V('Lyssna och gissa ordet av sammanhanget.', 'What does “sympathetic” mean here?', 'She showed that she understood.',
    [['She was popular at the school.','Så kan det svenska ordet ”sympatisk” lura dig. Vad gjorde läraren när det hade hänt något?'],['She thought it was funny.','Hur reagerade läraren? Frågade hon, hjälpte hon eller skrattade hon?']],
    ['Vad gjorde läraren efter olyckan?','Ordet säger inte bara att någon är trevlig. Det handlar om hur man är mot någon som har det jobbigt.'],
    '”Sympathetic” betyder förstående eller medkännande. Trevlig, som i det svenska ”sympatisk”, heter ”nice” eller ”likeable”.',
    { ...EN, audio:'Last winter I broke my arm, and I couldn’t write for weeks. My teacher was very sympathetic. She asked me how I felt every morning, and she gave me more time for my work.' }),
  T('Skriv ordet som saknas. Det svenska ordet för samma sak betyder något helt annat på engelska.', '“Don’t eat those berries! They contain a strong ___ that can make you very ill.”', 'poison', ['a poison'],
    [[['gift','a gift'],'Det är en falsk vän! Vad får man på sin födelsedag på engelska?'],[['poisen','poision','posion','poisson'],'Rätt ord! Titta på stavningen. Vilka två vokaler står efter ”p”, och hur slutar ordet?'],[['poisonous'],'Det är ett adjektiv: giftig. Vilken form behövs efter ”a strong”?']],
    ['Varför ska man inte äta bären?','Vad heter det farliga ämnet på svenska? Det ordet betyder något trevligt på engelska.'],
    '”Poison” betyder gift. Det engelska ordet ”gift” betyder present.'),
  V('Hitta felet och välj rätt ändring.', 'A Swedish pupil writes: “Save the picture in the map on the computer, and close the window.” Which change is needed?', 'map → folder',
    [['picture → painting','Det gäller en bild på datorn. Behöver den vara målad?'],['window → door','Rutorna på skärmen kallas så på engelska. Vilket annat ord är hämtat från svenskan?']],
    ['Vad menar eleven att man ska spara bilden i?','Översätt varje ord tillbaka till svenska. Vilket får en helt annan betydelse?'],
    'Eleven menar mapp, som heter ”folder”. ”Map” betyder karta.', EN),
  V('Välj det ord som inte lurar.', 'Ett av de här engelska orden betyder samma sak som det svenska ord det liknar. Vilket?', 'nervous',
    [['kind','Vad betyder ”She is very kind”? Är det en del av ansiktet?'],['art','Vad betyder ”We have art on Mondays”? Handlar det om djurarter?']],
    ['Sätt varje ord i en engelsk mening. Vad betyder det där?','Pröva med ”She is very …” och ”We have … on Mondays”.'],
    '”Nervous” betyder nervös. ”Kind” betyder snäll och ”art” betyder konst, så de två är falska vänner.', SVEN),
  V('Läs vad eleven skriver och välj det som eleven menar.', 'A Swedish pupil writes: “The bus was very late. I waited for two times, and my hands got cold.” What does the pupil mean?', 'I waited for two hours.',
    [['I waited there twice.','Så kan man förstå de engelska orden. Men vad gjorde bussen, och vad tänkte eleven på svenska?'],['I waited for two buses.','Hur många bussar handlar det om?']],
    ['Översätt ”two times” till svenska så som eleven tänkte. Vilket ord blir det?','”Time” betyder tid eller gång. Vad heter sextio minuter?'],
    'Eleven tänkte på det svenska ordet timme. Det heter ”hour”. ”Two times” betyder två gånger.', EN)
];

omrade({
  arskurs:'7', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak7-everyday-words', spar:1, uppgift:W1[0] },
    { del:'engelska-ak7-false-friends', spar:1, uppgift:F1[0] },
    { del:'engelska-ak7-everyday-words', spar:2, uppgift:W2[3] },
    { del:'engelska-ak7-false-friends', spar:2, uppgift:F2[3] },
    { del:'engelska-ak7-everyday-words', spar:2, uppgift:W2[8] },
    { del:'engelska-ak7-everyday-words', spar:3, uppgift:W3[8] },
    { del:'engelska-ak7-false-friends', spar:3, uppgift:F3[3] }
  ],
  delar:{
    'engelska-ak7-everyday-words':{
      titel:'Everyday words',
      forklaring:[
        'Här övar du ord om skolan, maten, känslor och hemmet. Du lär dig ett ord bäst tillsammans med orden runt omkring: ”set the table”, inte bara ”table”.',
        'När du möter ett ord som du inte kan, titta på [[sammanhanget|sammanhang]]. Vad händer? Vem gör det? Vad blir följden? Då kan du ofta gissa vad ordet betyder.',
        'När du själv saknar ett ord kan du förklara det. Säg till exempel vad saken används till: ”You use it to open a door.”',
        'Bra ord att kunna: [[timetable]], [[break]], [[proud]], [[bored]], [[blanket]] och [[neighbour]].'
      ],
      exempel:{ titel:'Exempel: Gissa ordet ”drawer”', steg:[
        'Meningen: ”The forks are in the top drawer, next to the fridge.”',
        'Vad ligger där? Gafflar.',
        'Var är det? I köket, bredvid kylskåpet. Och det finns en som är överst, ”top”.',
        'Vad brukar man ha gafflar i? En låda. ”Drawer” betyder låda.',
        'Pröva i meningen: Gafflarna ligger i den översta lådan. Det stämmer.'] },
      ord:{
        'sammanhang':'Det som står runt omkring ordet och hjälper dig att förstå det.',
        'timetable':'Schema. På amerikansk engelska säger man ofta ”schedule”.',
        'break':'Rast eller paus. Som verb betyder det att ha sönder något.',
        'proud':'Stolt. ”Proud of” betyder stolt över.',
        'bored':'Uttråkad. Det beskriver hur en person känner sig. En film kan vara ”boring”, alltså tråkig.',
        'blanket':'Filt.',
        'neighbour':'Granne.'
      },
      antal:8,
      spar:{ 1:W1, 2:W2, 3:W3 }
    },
    'engelska-ak7-false-friends':{
      titel:'False friends',
      forklaring:[
        'Många engelska ord liknar svenska ord och betyder samma sak, till exempel ”winter” och ”arm”. Men några ser likadana ut och betyder något annat. De kallas [[falska vänner|falsk vän]].',
        '”Gift” betyder present, ”chef” betyder kock och ”novel” betyder roman. Översätter du dem rakt av blir det fel, och ibland roligt.',
        'Så kan du upptäcka en falsk vän: sätt in den svenska betydelsen i meningen. Blir det konstigt? Titta då på orden runt omkring och gissa på nytt.',
        'Lär dig orden i par: ”chef” och ”[[manager]]”, ”fabric” och ”[[factory]]”, ”map” och ”[[folder]]”, ”sensible” och ”[[sensitive]]”.'
      ],
      exempel:{ titel:'Exempel: Vad betyder ”sky”?', steg:[
        'Meningen: ”The sky is blue today.”',
        'Det liknar det svenska ordet ”sky”, som är ett moln.',
        'Pröva: Molnet är blått i dag. Det låter konstigt.',
        'Vad kan vara blått en fin dag? Himlen.',
        '”Sky” betyder himmel. Moln heter ”cloud”.'] },
      ord:{
        'falsk vän':'Ett ord som liknar ett ord på ett annat språk men betyder något annat. På engelska: false friend.',
        'manager':'Chef på ett jobb. Man kan också säga ”boss”.',
        'factory':'Fabrik.',
        'folder':'Mapp, både av papper och i datorn.',
        'sensitive':'Känslig.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
