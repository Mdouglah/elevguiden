/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 4) === */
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
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en rads nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv radens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });
/* En klocka med visare. tim 1–12, halv: true när klockan är halv timme över. */
const KLOCKA = (tim, halv) => {
  const p = (grader, r) => [(100 + r * Math.sin(grader * Math.PI / 180)).toFixed(1), (100 - r * Math.cos(grader * Math.PI / 180)).toFixed(1)];
  const visare = (grader, r, w) => { const [x, y] = p(grader, r); return `<line x1="100" y1="100" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`; };
  let siffror = '';
  for (let i = 1; i <= 12; i++) { const [x, y] = p(i * 30, 72); siffror += `<text x="${x}" y="${(+y + 5).toFixed(1)}" text-anchor="middle">${i}</text>`; }
  const kort = halv ? `mitt emellan ${tim} och ${tim === 12 ? 1 : tim + 1}` : `på ${tim}`;
  return { figure:`<svg viewBox="0 0 200 200" role="img" aria-label="En klocka. Den korta visaren pekar ${kort}. Den långa visaren pekar på ${halv ? 6 : 12}." style="max-width:200px"><circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" stroke-width="3"/>${siffror}${visare(tim * 30 + (halv ? 15 : 0), 38, 6)}${visare(halv ? 180 : 0, 56, 3)}<circle cx="100" cy="100" r="5" style="fill:var(--n-terracotta)"/></svg>` };
};

/* ---------- Del 1: My day ---------- */
const HIBA = { figure:FIG.lastext('Hiba’s Saturday', [
  'I get up at nine o’clock. I have breakfast with my grandma.',
  'At half past ten I go to the library. I have lunch at one o’clock.',
  'In the afternoon I play chess with my cousin.'], 'en') };
const SONDAG = { figure:FIG.lastext('Two Sundays', [
  'Theo: I get up at ten o’clock. I have lunch at half past one. Then I play games with my dad.',
  'Ines: I get up at half past six and feed the hens. I have lunch at half past twelve. Then I read.'], 'en') };

const D1 = [
  V('Vad är klockan?', 'It’s four o’clock.',
    [['It’s twelve o’clock.','Den långa visaren pekar på 12. Vilken visare berättar vilken timme det är?'],['It’s half past four.','Timmen stämmer. Var pekar den långa visaren när det är en halvtimme över?']],
    ['Vilken visare visar timmen, den korta eller den långa?','Den långa visaren pekar rakt upp. Då är det en hel timme.'],
    'Den korta visaren pekar på 4 och den långa på 12. Det är en hel timme, och då säger man ”o’clock”.', { ...KLOCKA(4, false), instr:'Titta på klockan.' }),
  V('Det är morgon. Du äter en smörgås innan du går till skolan. Vad säger du?', 'I have breakfast.',
    [['I have dinner.','Det är maten på kvällen. Vilken tid på dagen är det här?'],['I get dressed.','Det betyder att du tar på dig kläder. Vad gör du med smörgåsen?']],
    ['Vad heter dagens första måltid?','”Dinner” är middag. Vilket svar handlar om en annan måltid?'],
    '”Breakfast” är frukost. ”I have breakfast” betyder att jag äter frukost.'),
  V('Vad är klockan?', '9.30',
    [['8.30','Så skulle det bli med det svenska ordet ”halv”. Vad betyder ”past”: före eller efter?'],['9.00','Timmen stämmer. Vad säger ordet ”half”?']],
    ['Vilken timme hör du?','”Half past” betyder en halvtimme efter den timme man säger.'],
    '”Half past nine” är en halvtimme efter nio, alltså 9.30. På svenska säger vi ”halv tio”.', { ...LJUD('It’s half past nine.'), ...SV }),
  V('Ryggsäcken är packad. Du går ut genom dörren på morgonen. Vad passar i luckan?', 'go to school',
    [['go to bed','Det gör man när man ska sova. Vad behöver du ryggsäcken till?'],['have dinner','Det betyder att äta middag. Vart är du på väg?']],
    ['Vart går man med ryggsäcken en vanlig måndag?','Ordet i svaret liknar det svenska ordet för platsen där du har lektioner.'],
    '”I go to school” betyder ”jag går till skolan”.', EN('I ___ at eight o’clock.')),
  T('Klockan är 10.00. Skriv talet som saknas.', 'ten', ['10'],
    [['tio','Det är det svenska ordet. Vad heter talet på engelska?'],['tenn','Du är nära! Ordet har bara tre bokstäver.']],
    ['Vilken timme är det?','Räkna på engelska: … seven, eight, nine. Vad kommer sedan?'],
    '10.00 är en hel timme: ”It’s ten o’clock.”', 'Titta på timmen i 10.00. Vad heter talet på engelska?', EN('It’s ___ o’clock.')),
  N('Vilken mening handlar om kvällen?', 2,
    [[1,'”Breakfast” är dagens första måltid. När äter man den?'],[3,'När på dagen går man till skolan?']],
    ['Vad gör man allra sist på dagen?','Leta efter ordet för säng.'],
    '”I go to bed” betyder att jag går och lägger mig. Det gör man på kvällen.',
    { instr:'Skriv meningens nummer.', ...RADER('I have breakfast at seven o’clock.','I go to bed at half past nine.','I go to school at half past seven.') }),
  V('Vad händer klockan tre?', 'Jag går hem.',
    [['Jag går till skolan.','Vart går personen? Lyssna på ordet efter ”go”.'],['Jag går och lägger mig.','Sover man klockan tre på dagen? Lyssna på ordet efter ”go”.']],
    ['Vilket ord kommer efter ”go”?','Ordet liknar ett svenskt ord. Handlar det om skolan, sängen eller något annat?'],
    '”I go home” betyder ”jag går hem”.', { ...LJUD('I go home at three o’clock.'), ...SV }),
  O('Ordna dagen. Börja med morgonen.', ['I have dinner at six o’clock.','I get up at eight o’clock.','I have lunch at half past eleven.'], 'BCA',
    ['Vad gör man allra först på morgonen?','Tänk på måltiderna. Vilken kommer mitt på dagen, och vilken kommer på kvällen?'],
    'Först går man upp (B). Sedan kommer lunchen (C) och sist middagen (A).', 'Vad gör man direkt när man vaknar? Vilken måltid kommer sist på dagen?'),
  V('Vilket litet ord passar före klockslaget?', 'at',
    [['on','Det ordet används med dagar, till exempel ”on Monday”. Vilket ord används med klockslag?'],['in','Det ordet används till exempel i ”in the morning”. Vilket ord används med klockslag?']],
    ['Vad betyder meningen på svenska?','På svenska säger man ”klockan fyra”. På engelska behövs ett ord på två bokstäver före klockslaget.'],
    'Före ett klockslag står ”at”: ”I play tennis at four o’clock.”', EN('I play tennis ___ four o’clock.'))
];

const D2 = [
  V('Vad är klockan?', 'half past one',
    [['half past two','Den korta visaren är på väg mot 2. Vilken timme har den redan passerat?'],['half past six','Den långa visaren pekar på 6. Men vilken visare berättar timmen?']],
    ['Vilken timme har den korta visaren passerat?','”Past” betyder efter. Säg timmen som har varit, inte den som kommer.'],
    'Klockan är en halvtimme efter ett. Därför säger man ”half past one”, 1.30.', { ...KLOCKA(1, true), instr:'Titta på klockan.' }),
  T('Klockan är 11.30. Skriv tiden med tre engelska ord.', 'half past eleven', ['half-past eleven','half past 11','it’s half past eleven','it is half past eleven'],
    [['half past twelve','Så blir det om man tänker på svenska ”halv tolv”. Vad betyder ”past”: före eller efter?'],['half eleven','Så kan man säga i vardaglig brittisk engelska. Här tränar vi på tre ord. Vilket ord saknas i mitten?'],['half twelve','Så blir det om man tänker på svenska ”halv tolv”. Vilken timme har klockan passerat?'],['eleven-thirty','Så kan man också säga. Här tränar vi på sättet med ”half past”. Vilken timme har klockan passerat?'],['eleven thirty','Så kan man också säga. Här tränar vi på sättet med tre ord. Vad heter ”halv” på engelska?']],
    ['Vilken timme har klockan passerat?','Börja med ordet för halv. Sedan kommer ordet för efter, och sist timmen.'],
    '11.30 är en halvtimme efter elva: ”half past eleven”.', 'Vilka tre delar behövs: halv, efter och timmen. Vad heter de på engelska?', { ...EN('It’s ___.'), instr:'Skriv tiden med ord, på engelska.' }),
  V('Vad gör personen efter lunchen?', 'Leker ute',
    [['Läser en bok','Nämns någon bok? Lyssna på det som kommer efter ”then”.'],['Går hem','Lyssna på det som kommer efter ”then”. Är det ”go” eller något annat?']],
    ['Vilket ord visar att något händer efteråt?','”Then” betyder sedan. Vad säger personen direkt efter det?'],
    '”Then I play outside” betyder ”sedan leker jag ute”.', { ...LJUD('I have lunch at school. Then I play outside.'), ...SV }),
  V('Det är kväll. Du är trött och ska sova. Vad passar i luckan?', 'go to bed',
    [['get up','Det gör man när man vaknar. Vad gör man när man är trött på kvällen?'],['go home','Då är du på väg någonstans. Vad gör du när du ska sova?']],
    ['Vad gör man när man ska sova?','Tänk på möbeln du sover i. Vad heter den på engelska?'],
    '”I go to bed” betyder att jag går och lägger mig.', EN('I ___ at half past eight in the evening.')),
  V('Vad gör Hiba klockan 10.30?', 'go to the library',
    [['play chess','Det gör Hiba på eftermiddagen. Hur säger man 10.30 på engelska?'],['have breakfast','Det gör Hiba tidigare. Hur säger man 10.30 på engelska?']],
    ['Hur säger man 10.30 på engelska?','Tiden börjar med ”half past”. Leta efter den i texten.'],
    '10.30 är ”half past ten”. Då går Hiba till biblioteket: ”I go to the library.”', { ...HIBA, instr:'Läs texten och svara på frågan.' }),
  V('Vilken mening är rätt?', 'I have dinner at six o’clock.',
    [['I have dinner six o’clock.','Ett litet ord saknas före klockslaget. Vilket?'],['I have dinner on six o’clock.','”On” används med dagar. Vilket ord används med klockslag?']],
    ['Vad skiljer meningarna åt? Titta precis före klockslaget.','Före ett klockslag behövs ett litet ord, men inte det som används med dagar.'],
    'Före ett klockslag står ”at”: ”at six o’clock”.'),
  O('Ordna morgonen. Titta på klockslagen.', ['I have breakfast at seven o’clock.','I go to school at half past seven.','I get up at half past six.'], 'CAB',
    ['Hur skriver du de tre tiderna med siffror?','”Half past” betyder en halvtimme efter. Vilken tid är tidigast?'],
    'Tiderna är 6.30 (C), 7.00 (A) och 7.30 (B).', 'Skriv tiderna med siffror. Kommer ”half past seven” före eller efter ”seven o’clock”?'),
  V('Vilken tid på dagen är det?', 'Kväll',
    [['Morgon','Vad gör personen efter boken: vaknar eller somnar?'],['Mitt på dagen','Var är personen, och vad händer efter boken?']],
    ['Var är personen när hen läser?','”Sleep” betyder sova. När på dagen brukar man göra det?'],
    'Personen läser i sängen och ska sedan sova. Då är det kväll.', { ...LJUD('I read a book in bed. Then I go to sleep.'), ...SV }),
  T('Klockan är precis 8.00. Vilket ord visar att det är en hel timme? Skriv ordet som saknas.', 'o’clock', ['oclock','o clock','o’ clock'],
    [['clock','Du är nära! Ordet börjar med bokstaven o och en apostrof.'],['am','Det visar att det är förmiddag. Vilket ord visar att det är en hel timme?'],['a.m','Det visar att det är förmiddag. Vilket ord visar att det är en hel timme?'],['oclok','Du är nära! Hur stavas ”clock”, alltså klocka?'],['o’clok','Du är nära! Hur stavas ”clock”, alltså klocka?']],
    ['Är 8.00 en hel eller en halv timme?','Ordet används bara vid hela timmar. Det börjar på o och slutar som det engelska ordet för klocka.'],
    'Vid hela timmar säger man ”o’clock”: ”It’s eight o’clock.”', 'Det är en hel timme. Vilket ord säger man efter talet då?', EN('It’s eight ___.'))
];

const D3 = [
  V('Klockan är 3.30. Elias säger: ”It’s half past four.” Vad har hänt med tiden?', 'Den blev en timme för sen.',
    [['Den blev en timme för tidig.','Vilken tid är ”half past four” med siffror? Är det före eller efter 3.30?'],['Den blev helt rätt.','Vad betyder ”past”? Vilken tid är ”half past four” med siffror?']],
    ['Vad säger man på svenska när klockan är 3.30?','Skriv ”half past four” med siffror. Jämför med 3.30.'],
    'Elias tänkte på svenska ”halv fyra”. Men ”half past four” är 4.30. Rätt är ”half past three”.', SV),
  V('Hur länge är det kvar till judon?', 'En halvtimme',
    [['En timme','Skriv båda tiderna med siffror. Hur lång tid är det mellan dem?'],['Den har redan börjat','Vilken tid kommer först, ”four o’clock” eller ”half past four”?']],
    ['Hur skriver du de två tiderna med siffror?','”Half past” betyder en halvtimme efter timmen.'],
    'Klockan är 4.00 och judon börjar 4.30. Det är en halvtimme kvar.', { ...EN('It’s four o’clock now. My judo class is at half past four.'), ...SV }),
  V('Ines ringer Theo klockan 9.30 på söndagen. Vad gör Theo då?', 'Theo ligger nog kvar i sängen.',
    [['Theo äter nog lunch just nu.','När äter Theo lunch? Är det före eller efter 9.30?'],['Theo spelar nog spel med pappa.','Vad står det före spelen? När är det?']],
    ['När går Theo upp på söndagar?','Jämför den tiden med 9.30. Vilken kommer först?'],
    'Theo går upp klockan tio. Klockan 9.30 är Theo alltså troligen kvar i sängen.', { ...SONDAG, ...SV, instr:'Läs texten och svara på frågan.' }),
  V('Ines svarar: ”At half past twelve.” Vilken fråga fick Ines?', 'What time do you have lunch?',
    [['What time do you get up?','Vilken tid går Ines upp? Stämmer det med svaret?'],['What do you do after lunch?','Är svaret en tid eller något man gör?']],
    ['Var i texten står tiden i svaret?','Leta efter vad Ines gör den tiden. Vilken fråga handlar om det?'],
    'Ines äter lunch 12.30. ”What time …?” frågar efter en tid.', { ...SONDAG, instr:'Läs texten och välj rätt fråga.' }),
  V('När kan personen äta middag?', 'at six o’clock',
    [['at five o’clock','Vad händer den tiden? Kommer middagen före eller efter?'],['at half past four','Är det före eller efter pianolektionen?']],
    ['Vad gör personen klockan fem?','”After” betyder efter. Vilken tid kommer efter lektionen?'],
    'Pianolektionen är klockan fem, och middagen kommer efter den. Då passar ”at six o’clock”.', LJUD('My piano lesson is at five o’clock. I have dinner after my lesson.')),
  V('Vilken mening låter konstig?', 'I have breakfast at half past ten in the evening.',
    [['I go to bed at half past eight in the evening.','Vad gör personen, och passar det på kvällen?'],['I have lunch at half past eleven at school.','Vad gör personen, och passar tiden för den måltiden?']],
    ['Vilken del av dagen handlar varje mening om?','”In the evening” betyder på kvällen. Vad brukar man göra då?'],
    '”Breakfast” är frukost, och den äter man på morgonen, inte på kvällen.'),
  O('Gör en text om en dag. Titta på orden som visar ordningen.', ['After that, I have breakfast and go to school.','First, I get up at half past six.','In the evening, I read and go to bed.','At three o’clock, I go home.'], 'BADC',
    ['Vilket ord visar början?','”After that” betyder efter det. När på dagen slutar skolan, och när är det kväll?'],
    '”First” visar början (B). Sedan kommer frukosten och skolan (A), hemvägen klockan tre (D) och kvällen (C).', 'Vad kommer allra först? Vad måste ha hänt innan man kan gå hem från skolan?'),
  T('Varje tid är en halvtimme senare än den förra. Vilken tid kommer sist? Skriv den med tre ord.', 'half past three', ['half-past three','half past 3','it’s half past three','it is half past three'],
    [['three thirty','Så kan man också säga. Här tränar vi på sättet med tre ord. Hur är den andra tiden i raden skriven?'],['three-thirty','Så kan man också säga. Här tränar vi på sättet med tre ord. Hur är den andra tiden i raden skriven?'],['half past four','Vad betyder ”past”: före eller efter? Vilken timme har klockan precis passerat?'],['four o’clock','Hur mycket senare blir varje tid: en halvtimme eller en hel timme?'],['half three','Så kan man säga i vardaglig brittisk engelska. Titta på den andra tiden i raden. Hur många ord har den?']],
    ['Vad blir tiderna med siffror?','Sista tiden är en halvtimme efter den tredje. Titta på hur den andra tiden är skriven.'],
    'Tiderna är 2.00, 2.30, 3.00 och 3.30. Den sista är ”half past three”.', 'Skriv tiderna med siffror. Vad kommer en halvtimme efter 3.00?', { ...EN('two o’clock – half past two – three o’clock – ___'), instr:'Skriv tiden med ord, på engelska.' }),
  N('En mening har ett ord för mycket. Vilken?', 1,
    [[3,'Läs meningen högt. Behövs varje ord före klockslaget?'],[2,'”Half past” hör ihop, och ”at” behövs före tiden. Vilken annan mening kan ha ett ord för mycket?']],
    ['I vilka meningar går någon någonstans?','Man säger ”go to school” och ”go to bed”. Gäller samma sak när man går hem?'],
    'Man säger ”I go home”, utan ”to”. Jämför med ”I go to school”.',
    { instr:'Skriv meningens nummer.', ...RADER('I go to home at three o’clock.','I have lunch at half past one.','I get up at six o’clock.') })
];

/* ---------- Del 2: I like, I don't like ---------- */
const TOVA = { figure:FIG.lastext('Meet Tova', [
  'Hi! I’m Tova. I like maths, and I like old clocks.',
  'I don’t like computer games, but I like board games. I have forty games at home!'], 'en') };
const TVA = { figure:FIG.lastext('Omar and Maja', [
  'Omar: I like board games and old films. I don’t like loud parties.',
  'Maja: I like loud parties and old films. I don’t like board games.'], 'en') };

const E1 = [
  V('Nora är på en bondgård. Nora skrattar och klappar getterna. Vad säger Nora?', 'I like goats.',
    [['I don’t like goats.','Titta på vad Nora gör. Är Nora glad eller inte?'],['Do you like goats?','Det är en fråga till någon annan. Vad berättar Nora om sig själv?']],
    ['Är Nora glad eller besviken?','”Don’t” betyder inte. Behövs det ordet här?'],
    'Nora tycker om getterna. Då säger man ”I like …”.'),
  V('Vad tycker personen inte om?', 'golf',
    [['tennis','Vilka ord står före ”tennis”? Finns det ett ”don’t” där?'],['golf and tennis','Gäller ”don’t” båda sporterna? Lyssna på vad som kommer före ”but”.']],
    ['Vilket ord betyder inte?','Lyssna efter ”don’t”. Vilken sport kommer efter det?'],
    'Personen säger ”I don’t like golf”. Tennis tycker personen om.', LJUD('I like tennis, but I don’t like golf.')),
  V('Vad betyder ”I don’t like winter”?', 'Jag tycker inte om vintern.',
    [['Jag tycker mycket om vintern.','Titta på ”don’t”. Vad gör det ordet med meningen?'],['Det är inte vinter i dag.','Handlar meningen om vilken årstid det är, eller om vad man tycker?']],
    ['Vad betyder ”like”?','”Don’t” är en kort form av ”do not”. Vad betyder ”not”?'],
    '”Like” är tycka om, och ”don’t” gör att det blir inte: ”Jag tycker inte om vintern.”', SV),
  V('Du tycker om grodor. Vad passar i luckan?', 'frogs',
    [['frog','Menar du en enda groda, eller grodor i allmänhet?'],['a frog','Det är bara en groda. Hur säger man när man menar alla grodor?']],
    ['Handlar det om ett eller om många?','På engelska får många ord en bokstav på slutet när de är flera.'],
    'Du menar grodor i allmänhet, alltså flera. Då får ordet -s: ”I like frogs.”', EN('I like ___.')),
  V('En kompis frågar: ”Do you like bananas?” Du tycker om bananer. Vad svarar du?', 'Yes, I do.',
    [['Yes, I am.','Frågan börjar med ”Do”. Vilket ord ska då komma tillbaka i svaret?'],['No, I don’t.','Det betyder nej. Tycker du om bananer i den här uppgiften?']],
    ['Är svaret ja eller nej?','Titta på frågans första ord. Det kommer tillbaka i det korta svaret.'],
    'Frågan börjar med ”Do”, och då svarar man ”Yes, I do.”'),
  T('Vilket ord på två bokstäver saknas i början av frågan?', 'Do', [],
    [['are','”Are you” passar till exempel i ”Are you happy?”. Titta på svaret. Vilket ord kommer tillbaka där?'],['does','Det ordet hör ihop med he och she. Vilken form hör ihop med ”you”?']],
    ['Titta på det korta svaret. Vad kan frågan ha börjat med?','Ordet är kort, bara två bokstäver, och kommer före ”you”.'],
    'Man frågar ”Do you like …?” och svarar ”Yes, I do.”', 'Titta på svaret. Vilket ord hör ihop med det i frågan?', EN('– ___ you like comics?','– Yes, I do.')),
  N('Vem tycker inte om tåg?', 3,
    [[1,'Läs orden före ”trains”. Finns det ett ”don’t” där?'],[2,'”Big” betyder stora. Säger personen att hen tycker om dem eller inte?']],
    ['Vilket ord betyder inte?','Leta efter ”don’t”.'],
    'Lina säger ”I don’t like trains”. Adam och Sami tycker om tåg.', RADER('Adam: I like trains.','Sami: I like big trains.','Lina: I don’t like trains.')),
  O('Gör en mening av orden.', ['don’t','robots','I','like'], 'CADB',
    ['Vem är det som tycker något? Det ordet kommer först.','”Don’t” står före ”like”. Vad kommer allra sist?'],
    'Meningen blir ”I don’t like robots.”', 'Börja med den som tycker något. Var ska ”don’t” stå, före eller efter ”like”?'),
  V('Vad vill personen veta?', 'Om du tycker om att dansa',
    [['Om du vill dansa nu','Då säger man ”Would you like …?”. Vad betyder ”Do you like …?”'],['Om du kan dansa','Då börjar frågan med ”Can you …?”. Vad betyder ”like”?']],
    ['Vad betyder ”like”?','En mening som börjar med ”Do you …” är en fråga till dig.'],
    '”Do you like dancing?” betyder ”Tycker du om att dansa?”', { ...LJUD('Do you like dancing?'), ...SV })
];

const E2 = [
  V('Vilken mening är rätt?', 'I don’t like tomatoes.',
    [['I not like tomatoes.','Ett litet ord saknas före ”not”. Vilket?'],['I no like tomatoes.','”No” kan inte stå ensamt här. Vilket ord betyder ”do not”?']],
    ['Vad behövs före ”like” när man säger att man inte tycker om något?','Man använder ”do” och ”not”. De två orden kan skrivas ihop.'],
    'Man säger ”I don’t like …”. ”Don’t” är samma sak som ”do not”.'),
  V('Vilken mening är rätt?', 'I like milk and biscuits.',
    [['I like milks and biscuits.','Kan man räkna mjölk: en mjölk, två mjölk? Behövs -s där?'],['I like milk and biscuit.','Menar man ett enda kex, eller kex i allmänhet?']],
    ['Vilket av orden kan man räkna: en, två, tre?','Det man kan räkna får -s när man menar alla. Det man dricker får inget -s här.'],
    'Kex kan man räkna, så det blir ”biscuits”. Mjölk räknar man inte, så det blir ”milk”.'),
  V('Ni ska se på film tillsammans. Vilken film passar personen?', 'a funny film',
    [['a scary film','Vad säger personen före ”scary films”: ”like” eller ”don’t like”?'],['a film about cars','Säger personen något om bilar? Lyssna efter ”I like”.']],
    ['Vilken sorts film kommer efter ”don’t like”?','”But” betyder men. Vad säger personen efter det?'],
    'Personen säger ”I like funny films”. ”Funny” betyder rolig och ”scary” läskig.', LJUD('I don’t like scary films, but I like funny films.')),
  T('Du tycker om blommor. Skriv ordet flower i rätt form.', 'flowers', [],
    [['flower','Det är en enda blomma. Vad händer med ordet när man menar blommor i allmänhet?'],['flowerses','Det är för mycket på slutet. Hur många bokstäver behöver läggas till?']],
    ['Menar du en blomma eller blommor i allmänhet?','Lägg till en bokstav på slutet av ordet.'],
    'Du menar blommor i allmänhet, alltså flera: ”I like flowers.”', 'Börja med ordet ”flower”. Vad ska läggas till när det är fler än en?', { ...EN('I like ___.'), instr:'Skriv ordet i rätt form.' }),
  V('Vilket svar passar i samtalet?', 'No, I don’t.',
    [['Yes, I do.','”Boring” betyder tråkig. Tycker personen om schack?'],['No, I’m not.','Frågan börjar med ”Do”, inte med ”Are”. Hur ser det korta svaret ut då?']],
    ['Vad betyder ”boring”? Är det ett ja eller ett nej?','Frågan börjar med ”Do”. Samma ord kommer tillbaka i svaret, med ett inte.'],
    '”It’s boring” betyder att det är tråkigt, så svaret är nej. På ”Do you …?” svarar man ”No, I don’t.”', EN('– Do you like chess?','– ___ It’s boring.')),
  V('Tova fyller år. Vilken present passar bäst?', 'a board game',
    [['a computer game','Vad står det före ”computer games” i texten?'],['a football','Nämner Tova någon sport? Vad har Tova många av hemma?']],
    ['Vad står efter ”I like” i texten?','Det finns två sorters spel i texten. Vilken sort tycker Tova om?'],
    'Tova skriver ”I like board games”. Det är brädspel. Datorspel tycker Tova inte om.', { ...TOVA, instr:'Läs texten och svara på frågan.' }),
  V('Vilket ord passar i luckan?', 'but',
    [['because','Det betyder ”därför att”. Är den andra delen en orsak?'],['or','Det betyder ”eller”. Väljer personen mellan två saker?']],
    ['Passar de två delarna ihop, eller är de varandras motsats?','Först kommer något personen tycker om, sedan något personen inte tycker om. Vilket ord betyder ”men”?'],
    '”But” betyder men. Det binder ihop två saker som är olika: ”like” och ”don’t like”.', EN('I like oranges, ___ I don’t like orange juice.')),
  O('Gör en fråga av orden.', ['like','Do','history','you'], 'BDAC',
    ['Vilket ord börjar frågan?','Efter det första ordet kommer personen. Sedan kommer det personen tycker.'],
    'Frågan blir ”Do you like history?”', 'Frågan ska börja med ett litet ord med stor bokstav. Vem frågar man sedan?'),
  N('Hur många saker tycker personen om?', 3,
    [[4,'Räknade du allt? En sak kommer efter ”don’t like”. Ska den vara med?'],[1,'Det är så många saker som personen inte tycker om. Hur många kommer efter ”I like”?'],[2,'Lyssna en gång till på den första meningen. Vad kommer efter ”and”?']],
    ['Vilka saker kommer efter ”I like”?','Räkna bara i den första meningen. I den andra finns ”don’t”.'],
    'Personen tycker om bröd, ost och vindruvor: ”bread, cheese and grapes”. Personen tycker inte om oliver.', { ...LJUD('I like bread, cheese and grapes. I don’t like olives.'), instr:'Lyssna och skriv antalet.' })
];

const E3 = [
  V('Vad kan Omar och Maja göra som båda tycker om?', 'watch an old film',
    [['play a board game','Omar tycker om det. Vad skriver Maja?'],['go to a loud party','Maja tycker om det. Vad skriver Omar?']],
    ['Vad står efter ”I like” hos Omar, och vad står hos Maja?','Leta efter en sak som finns efter ”I like” hos båda två. ”Loud” betyder högljudd.'],
    'Båda skriver att de tycker om ”old films”. Brädspel tycker bara Omar om, och högljudda fester bara Maja.', { ...TVA, instr:'Läs texten och svara på frågan.' }),
  V('Omar svarar ”Yes, I do.” och Maja svarar ”No, I don’t.” Vilken fråga fick de?', 'Do you like board games?',
    [['Do you like old films?','Vad skulle Maja svara på den frågan?'],['Do you like loud parties?','Vad skulle Omar svara på den frågan?']],
    ['Vad tycker Omar om som Maja inte tycker om?','Leta efter ”don’t like” hos Maja. Finns samma sak efter ”I like” hos Omar?'],
    'Omar tycker om brädspel, men det gör inte Maja.', { ...TVA, instr:'Läs texten och välj rätt fråga.' }),
  N('En mening har ett fel. Vilken?', 3,
    [[1,'Man kan räkna pennor. Har ordet fått sitt -s?'],[2,'Ost räknar man oftast inte. Behöver ordet ett -s då?']],
    ['Vilka ord kan man räkna: en, två, tre?','När man menar alla av en sort får ordet -s. I vilken mening saknas det?'],
    'Man menar dinosaurier i allmänhet. Då behövs -s: ”I like big dinosaurs.”', { instr:'Skriv meningens nummer.', ...RADER('I like green pencils.','I don’t like cheese.','I like big dinosaur.') }),
  V('Vad tycker personen om?', 'fruit',
    [['vegetables','Morötter och ärter är grönsaker. Vad säger personen före dem?'],['fruit and vegetables','Är alla saker i ljudet sådant som personen tycker om?']],
    ['Vad har äpplen, päron och apelsiner gemensamt?','Lyssna efter ”don’t”. Vad kommer efter det, och vad kommer före?'],
    'Äpplen, päron och apelsiner är frukt, ”fruit”. Morötter och ärter är grönsaker, och dem tycker personen inte om.', LJUD('I like apples, pears and oranges. I don’t like carrots or peas.')),
  V('En kompis frågar: ”Do you like your new bike?” Yusuf svarar: ”Yes, I like.” Hur blir svaret rätt?', 'Yes, I do.',
    [['Yes, I am.','Det passar till en fråga som börjar med ”Are you”. Hur börjar frågan här?'],['Yes, do I.','Rätt ord, men vilken ordning har de i ett svar?']],
    ['Vilket ord börjar frågan med?','I ett kort svar säger man inte ”like” ensamt. Man tar tillbaka frågans första ord.'],
    'På ”Do you like …?” är det korta svaret ”Yes, I do.” Man kan också säga ”Yes, I like it.”'),
  T('Vilket ord saknas i svaret?', 'don’t', ['do not'],
    [['do','Svaret börjar med ”No”. Vad ska då läggas till?'],['not','Du är på väg. Vilket ord behövs före ”not”?'],['dont','Du är nära! Ett tecken saknas mellan n och t. Vilket?'],['am not','Det passar till ”Are you …?”. Hur börjar frågan här?'],['’m not','Det passar till ”Are you …?”. Hur börjar frågan här?']],
    ['Är svaret ja eller nej?','Frågan börjar med ”Do”. Sätt ihop det ordet med ”not”.'],
    'Svaret är nej: ”No, I don’t.” Sedan berättar personen vad hen tycker om i stället.', 'Svaret börjar med ”No”. Hur ser det korta svaret ut när frågan börjar med ”Do”?', EN('– Do you like skiing?','– No, I ___. I like skating.')),
  V('En kompis visar en teckning och frågar: ”Do you like my picture?” Vilket svar hänger ihop?', 'Yes, I do. I like the colours.',
    [['Yes, I do. I don’t like it at all.','Början är ett ja. Vad säger den andra meningen?'],['No, I don’t. I like it a lot.','Början är ett nej. Vad säger den andra meningen?']],
    ['Passar de två meningarna ihop?','Efter ett ja kommer något man tycker om. Efter ett nej kommer något man inte tycker om.'],
    '”Yes, I do” och ”I like the colours” passar ihop: båda visar att du tycker om bilden.'),
  O('Ordna samtalet.', ['Me too!','Do you like puzzles?','Yes, I do. I like big puzzles.'], 'BCA',
    ['Vad måste komma före ett svar?','”Me too” betyder ”jag också”. Vad måste någon ha sagt innan?'],
    'Först kommer frågan (B), sedan svaret (C). ”Me too!” (A) betyder att den andra också tycker om pussel.', 'Vilken replik är en fråga? När kan man säga ”Me too!”?'),
  V('Vilket ord kan stå i luckan precis som det är, utan -s?', 'water',
    [['bike','Kan man räkna dem: en, två, tre? Vad behöver ordet då på slutet?'],['book','Kan man räkna dem: en, två, tre? Vad behöver ordet då på slutet?']],
    ['Vilka av sakerna kan man räkna?','Det man kan räkna får -s efter ”like”. Vilken sak räknar man inte?'],
    'Vatten räknar man inte, så det blir ”I like water”. Men det heter ”I like bikes” och ”I like books”.', EN('I like ___.'))
];

omrade({ arskurs:'4', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak4-my-day', spar:1, uppgift:D1[0] },
    { del:'engelska-ak4-likes-dislikes', spar:1, uppgift:E1[0] },
    { del:'engelska-ak4-my-day', spar:1, uppgift:D1[6] },
    { del:'engelska-ak4-likes-dislikes', spar:2, uppgift:E2[1] },
    { del:'engelska-ak4-my-day', spar:2, uppgift:D2[0] },
    { del:'engelska-ak4-likes-dislikes', spar:2, uppgift:E2[4] },
    { del:'engelska-ak4-my-day', spar:3, uppgift:D3[1] },
    { del:'engelska-ak4-likes-dislikes', spar:3, uppgift:E3[0] }
  ],
  delar:{
'engelska-ak4-my-day': {
  titel:'My day',
  forklaring:[
    'När klockan är en hel timme säger du [[o’clock]]: ”It’s five o’clock.”',
    'När det är 30 minuter efter en timme säger du [[half past]]. 4.30 är ”half past four”. Se upp! På svenska säger vi ”halv fem”, men på engelska säger man timmen som har varit.',
    'Så kan du berätta om en dag: I [[get up]], I [[have breakfast]], I [[go to school]], I [[have lunch]], I [[go home]], I [[have dinner]] och I [[go to bed]].',
    'Före ett klockslag står ”at”: ”I go home at two o’clock.”'
  ],
  exempel:{ titel:'Exempel: Berätta när du äter middag', steg:[
    'Klockan är 5.30 när du äter.',
    'Vilken timme har klockan passerat? Fem. Tiden är ”half past five”.',
    'Vad gör du? ”I have dinner.”',
    'Sätt ”at” före tiden: ”I have dinner at half past five.”'] },
  ord:{
    'o’clock':'Används när klockan är en hel timme: 5.00 är five o’clock.',
    'half past':'En halvtimme efter: 4.30 är half past four.',
    'get up':'Gå upp ur sängen.',
    'have breakfast':'Äta frukost.',
    'go to school':'Gå till skolan.',
    'have lunch':'Äta lunch.',
    'go home':'Gå hem. Inget ”to” här.',
    'have dinner':'Äta middag.',
    'go to bed':'Gå och lägga sig.'
  },
  antal:8,
  spar:{ 1:D1, 2:D2, 3:D3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 3–4 meningar på engelska om en dag. Hitta på en person eller ett djur och skriv ”I”, som om det är du. Berätta vad du gör och när. Ta med minst två klockslag.',
    checklista:['Har du skrivit 3–4 meningar?','Har du med minst två klockslag med o’clock eller half past?','Står ”at” före klockslagen?','Har du skrivit ”I” med stor bokstav?'],
    exempel:'I get up at five o’clock. I …',
    modell:{
      1:'I get up at six o’clock. I go to school at eight o’clock. I go to bed at half past eight.',
      2:'I’m a baker. I get up at half past three. I make bread at four o’clock. I go home at twelve o’clock.',
      3:'I’m an owl. I get up at nine o’clock in the evening, and I have breakfast at half past nine. At six o’clock in the morning, I go home to my tree. When you get up, I go to bed!'
    }
  }
},
'engelska-ak4-likes-dislikes': {
  titel:'I like, I don\'t like',
  forklaring:[
    'När du tycker om något säger du [[I like]]. När du inte tycker om något säger du [[I don’t like]].',
    'Du frågar någon annan med ”Do you like …?” De korta svaren är ”Yes, I do.” och ”No, I don’t.”',
    'Kan man räkna saken? Då får ordet oftast -s: ”I like pears.” Sådant som man inte räknar får inget -s: ”I like rice.” ”I like hockey.”',
    'Med [[but]] kan du säga två olika saker i samma mening: ”I like tea, but I don’t like coffee.”'
  ],
  exempel:{ titel:'Exempel: Fråga och svara', steg:[
    'Du vill veta om en kompis tycker om bussar.',
    'Börja med ”Do you like …?”',
    'Bussar kan man räkna. Ordet får -es, för ”bus” slutar på s: ”Do you like buses?”',
    'Kompisen svarar: ”No, I don’t. I like [[trams|tram]].”'] },
  ord:{
    'i like':'Jag tycker om.',
    'i don’t like':'Jag tycker inte om. Don’t är en kort form av do not.',
    'but':'Men.',
    'tram':'Spårvagn.'
  },
  antal:8,
  spar:{ 1:E1, 2:E2, 3:E3 },
  skriv:{ lang:'en',
    uppgift:'Hitta på en person, till exempel en pirat eller en robot. Skriv 3–4 meningar på engelska som personen säger. Berätta vad personen tycker om och inte tycker om. Avsluta med en fråga till den som läser.',
    checklista:['Har du skrivit 3–4 meningar?','Har du med minst en mening med ”I like” och en med ”I don’t like”?','Slutar texten med en fråga som börjar med ”Do you like”?','Har frågan ett frågetecken?'],
    exempel:'I like boats. I don’t like …',
    modell:{
      1:'I like apples. I don’t like soup. Do you like apples?',
      2:'I like boats and old maps. I like stories about the sea. I don’t like carrots. Do you like maps?',
      3:'I’m a robot. I like numbers and batteries, but I don’t like water. I like people too, because they ask funny questions. Do you like robots?'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (engelska åk 4) === */
/* Alla berättelser, hörtexter och figurer är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* BV: som V, men alternativen är A, B och C i en figur och står alltid i den ordningen */
const BV = (...a) => { const f = V(...a); return () => { const q = f(); return { ...q, options: q.options.slice().sort() }; }; };
/* T: eleven skriver ett ord eller ett tal. fel: [[[felsvar, …], förklaring], …] */
const T = (instr, prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].some(w => norm(w) === norm(raw))); return f ? f[1] : null; }, ...mer });
const EN = { optLang:'en' };
const LJUD = audio => ({ audio, audioLang:'en' });
const LJUDEN = audio => ({ audio, audioLang:'en', optLang:'en' });
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');

/* ---------- Figurer: bara streck, currentColor och temats mjuka terrakotta ---------- */
const MJUK = 'style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor"';
const SVG = (w, h, aria, inre) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" style="max-width:${w}px;margin-bottom:10px"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inre}</g></svg>`;
const BOKSTAV = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" stroke="none">${t}</text>`;
/* Tre rutor bredvid varandra: A, B och C. Varje ruta är 84 × 82 och ritas med 0,0 i sitt övre vänstra hörn. */
const RUTOR = (aria, rutor) => SVG(270, 106, aria, rutor.map((r, i) => `<g transform="translate(${2 + i*91},2)"><rect width="84" height="82" rx="6" stroke-width="1.2"/>${r}${BOKSTAV(42, 99, 'ABC'[i])}</g>`).join(''));
const flytt = (x, y, inre, s = 1) => `<g transform="translate(${x},${y})${s !== 1 ? ` scale(${s})` : ''}">${inre}</g>`;
const PRICK = (x, y, r = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const KATT = (x, y) => flytt(x, y, `<circle r="10"/><path d="M-9 -5 L-9 -15 L-3 -10 M9 -5 L9 -15 L3 -10 M-14 1 L-7 2 M14 1 L7 2 M-2 4 L0 5 L2 4"/>${PRICK(-4,-2)}${PRICK(4,-2)}`);
const BORD = (x, b) => `<path d="M${x} 42 H${x+b} M${x+5} 42 V76 M${x+b-5} 42 V76"/>`;
const SANG = '<path d="M8 28 V76 M8 54 H76 V76 M8 44 H76 V54"/>';
const BOK = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" ${MJUK}/><path d="M${x+b*0.2} ${y} V${y+h}"/>`;
const FAGEL = (x, y) => flytt(x, y, `<ellipse rx="7" ry="5" ${MJUK}/><circle cx="6" cy="-7" r="3.6" ${MJUK}/><path d="M9.5 -7 L13 -6 M-1 5 V9 M3 5 V9"/>`);
const BANK = '<path d="M5 44 H79 M12 44 V76 M72 44 V76" stroke-width="3"/>';
const HATT = (x, y, s = 1) => flytt(x, y, `<path d="M-8 0 V-9 Q0 -14 8 -9 V0" ${MJUK}/><path d="M-13 0 H13"/>`, s);
const LADA = (x, y, b, h) => `<path d="M${x} ${y-h} V${y} H${x+b} V${y-h}"/>`;
const FISK = (x, y, s) => flytt(x, y, `<ellipse rx="22" ry="11" ${MJUK}/><path d="M-21 0 L-33 -9 V9 Z"/>${PRICK(12,-3,1.8)}`, s);
const PAPPERSDRAKE = (x, y, s = 1) => flytt(x, y, `<path d="M0 -16 L11 0 L0 18 L-11 0 Z" ${MJUK}/><path d="M0 -16 V18 M-11 0 H11 M0 18 Q8 24 1 30 Q-5 35 3 40"/>`, s);
const MOLN = (x, y) => flytt(x, y, '<path d="M-20 8 A9 9 0 0 1 -14 -8 A13 13 0 0 1 10 -10 A9 9 0 0 1 18 8 Z"/>');
const NYCKEL = (x, y) => flytt(x, y, '<circle cy="-14" r="5"/><path d="M0 -9 V8 M0 3 H5 M0 7 H5"/>');
const MUGG = (x, y) => flytt(x, y, '<path d="M-8 -8 V8 H6 V-8 Z M6 -4 Q13 -4 12 1 Q11 5 6 4"/>');
const STABOK = (x, y) => flytt(x, y, `<rect x="-7" y="-14" width="14" height="22" ${MJUK}/><path d="M-3 -14 V8"/>`);
const TRAD = (x, y, s = 1) => flytt(x, y, '<path d="M-4 0 V-26 M4 0 V-26"/><circle cy="-44" r="20"/>', s);
const SKO = (x, y) => flytt(x, y, '<path d="M-18 -16 H-4 V-8 Q14 -8 18 0 V4 H-18 Z M-18 0 H18"/>');
const IGELKOTT = (x, y) => flytt(x, y, `<path d="M-12 0 L-14 -7 L-9 -8 L-9 -15 L-3 -12 L0 -18 L4 -12 L10 -13 L9 -6 L15 -4 L12 0" ${MJUK}/>${PRICK(6,-4)}`);
const STEGE = (x, y) => `<path d="M${x} ${y} L${x+14} ${y-44} M${x+9} ${y} L${x+23} ${y-44} M${x+3} ${y-9} H${x+12} M${x+6} ${y-19} H${x+15} M${x+9.5} ${y-30} H${x+18} M${x+12} ${y-38} H${x+21}"/>`;
const GROP = '<path d="M4 40 H26 L30 72 H58 L62 40 H80"/>';
const GREN = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke-width="3.4"/>`;

/* ---------- Del 1: Listen for key words (engelska-ak4-key-words) ---------- */
const LY = 'Lyssna och svara på frågan.';
const LB = 'Lyssna och välj rätt bild.';

const K1 = [
  BV(LB, 'I vilken bild är katten där rösten säger?', 'B',
    [['A','Här sitter katten ovanpå. Vilket litet ord säger var katten är?'],['C','Här sitter katten bredvid. Vilket litet ord säger var katten är?']],
    ['Vilken sak nämner rösten tillsammans med katten?','”On” betyder på, och ”next to” betyder bredvid. Säger rösten något av dem?'],
    '”Under the table” betyder under bordet. Ordet ”under” säger var katten är.',
    { ...LJUD('The cat is under the table.'), figure:RUTOR('Tre bilder med en katt och ett bord. A: katten sitter på bordet. B: katten sitter under bordet. C: katten sitter bredvid bordet.',
      [BORD(12,60)+KATT(42,30), BORD(12,60)+KATT(42,64), BORD(5,44)+KATT(66,64)]) }),
  V(LY, 'Hur är vädret?', 'It is raining.',
    [['It is sunny.','Då skiner solen. Vad ska du ta med dig, och varför?'],['It is snowing.','Då är det vitt ute. Vad säger rösten om parken?']],
    ['Vilken sak ska du ta med dig?','”Umbrella” är ett paraply, och ”wet” är blöt. Vad är det då för väder?'],
    'Nyckelorden är ”umbrella” (paraply) och ”wet” (blöt). Då regnar det.', LJUDEN('Take your umbrella, please. The park is wet.')),
  BV(LB, 'Vilken bild visar att du har gjort som rösten säger?', 'A',
    [['B','Platsen stämmer. Men vad säger rösten om bokens storlek?'],['C','Rätt bok. Men var ska den ligga?']],
    ['Vad ska du flytta, och vart?','Lyssna efter två saker: hur stor boken är och var den ska ligga.'],
    '”The big book on the bed” betyder den stora boken på sängen. Både ”big” och ”on” är viktiga.',
    { ...LJUD('Put the big book on the bed.'), figure:RUTOR('Tre bilder med en säng och en bok. A: en stor bok på sängen. B: en liten bok på sängen. C: en stor bok under sängen.',
      [SANG+BOK(26,26,34,18), SANG+BOK(38,36,14,8), SANG+BOK(26,58,34,18)]) }),
  V(LY, 'Vad får du veta om kaninen?', 'its colour and its size',
    [['its name and its colour','Färgen stämmer. Säger rösten vad kaninen heter?'],['its size and its age','Storleken stämmer. Säger rösten hur gammal kaninen är?']],
    ['Vilka två ord beskriver kaninen?','”Size” betyder storlek och ”age” betyder ålder. Vad handlar beskrivningen om?'],
    '”White” är en färg (colour) och ”small” är en storlek (size).', LJUDEN('Look at the rabbit. It is white and small.')),
  T('Lyssna och skriv svaret. Du får skriva en siffra eller ett engelskt ord.', 'Hur många syskon har personen?', '3', ['three','three siblings','3 siblings'],
    [[['2','two'],'Så många systrar är det. Nämner rösten någon mer?'],[['1','one'],'Så många bröder är det. Nämner rösten några fler?'],[['4','four'],'Personen som pratar ska inte räknas med. Hur många är syskonen?']],
    ['Vilka två ord för syskon hör du?','Lyssna efter talet före varje ord. Lägg sedan ihop.'],
    'Två systrar och en bror är tre syskon tillsammans.', LJUD('I have two sisters and one brother.')),
  V('Läs det någon säger till dig. Välj nyckelorden.', 'Vilka tre ord behöver du mest för att göra rätt?', 'open, small, window',
    [['please, can, you','De gör frågan artig. Men berättar de vad du ska göra?'],['can, the, small','Ett av orden hjälper dig. Men vad ska du göra, och med vad?']],
    ['Vad ska du göra, och med vilken sak?','Tänk bort ett ord i taget. Vet du fortfarande vad du ska göra?'],
    '”Open” säger vad du ska göra. ”Small” och ”window” säger vilken sak det gäller.', { ...EN, figure:TEXT(null, ['“Please can you open the small window?”']) }),
  V(LY, 'Vilken stol är torr?', 'the green chair',
    [['the blue chair','Rösten säger ”wet” om den stolen. Vad betyder det?'],['the red chair','Säger rösten något om en röd stol?']],
    ['Vilka två färger hör du?','”Wet” betyder blöt. Vilken stol hör ordet till?'],
    'Den blå stolen är blöt (”wet”). Därför ska du sitta på den gröna.', LJUDEN('Sit on the green chair, please. The blue chair is wet.')),
  V(LY, 'Vad gör du sist?', 'Jag stänger dörren.',
    [['Jag matar fiskarna.','Det ska du också göra. Men vad kommer efter ”then”?'],['Jag öppnar dörren.','Dörren är rätt. Vad betyder ”close”?']],
    ['Hur många saker ska du göra?','”Then” betyder sedan. Vad säger rösten efter det ordet?'],
    'Först matar du fiskarna (”feed the fish”). Sedan stänger du dörren (”close the door”).', LJUD('Feed the fish. Then close the door.')),
  BV(LB, 'Vilken bild stämmer?', 'C',
    [['A','Antalet stämmer. Men var är fåglarna?'],['B','Platsen stämmer. Men hur många fåglar hör du?']],
    ['Hur många fåglar är det, och var är de?','Lyssna efter ett tal och ett ord som visar platsen. Båda måste stämma.'],
    '”Three birds” är tre fåglar, och ”under the bench” är under bänken.',
    { ...LJUD('Look! There are three birds under the bench.'), figure:RUTOR('Tre bilder med en bänk och fåglar. A: tre fåglar på bänken. B: två fåglar under bänken. C: tre fåglar under bänken.',
      [BANK+FAGEL(18,33)+FAGEL(40,33)+FAGEL(62,33), BANK+FAGEL(28,66)+FAGEL(52,66), BANK+FAGEL(22,66)+FAGEL(40,66)+FAGEL(58,66)]) })
];

const K2 = [
  BV(LB, 'Vilken bild visar att du har gjort som rösten säger?', 'B',
    [['A','Hatten ligger rätt. Men vilken låda skulle du ta?'],['C','Rätt låda. Men var ska hatten vara?']],
    ['Vilken låda ska du ta, och vad gör du sedan?','Lyssna efter ordet före ”box” och ordet efter ”hat”.'],
    '”The big box” är den stora lådan. ”In it” betyder i den, alltså i lådan.',
    { ...LJUD('Take the big box. Put the hat in it.'), figure:RUTOR('Tre bilder med en låda och en hatt. A: hatten ligger i en liten låda. B: hatten ligger i en stor låda. C: hatten ligger bredvid en stor låda.',
      [LADA(26,74,32,22)+HATT(42,72), LADA(14,74,56,44)+HATT(42,72), LADA(4,74,46,44)+HATT(67,74)]) }),
  V(LY, 'Vad ska du ta på dig?', 'something warm for your hands',
    [['something dry for your feet','Det kan vara stövlar. Vad betyder ”gloves”?'],['something dark for your eyes','Det kan vara solglasögon. Behöver man dem för att det är kallt?']],
    ['Vad säger rösten om vädret?','”Gloves” har fem fingrar. Vilken del av kroppen passar de till?'],
    '”Gloves” är fingervantar. De värmer händerna när det är kallt.', LJUDEN('It is cold today. Put on your gloves.')),
  V(LY, 'Vad får du inte veta om papegojan?', 'how old it is',
    [['what its name is','Lyssna på den andra meningen. Vad är Kiwi?'],['what colour it is','Lyssna på den första meningen. Vad säger rösten efter ”is”?']],
    ['Vilka två saker berättar rösten?','Stryk det du får veta. Vilket alternativ är kvar?'],
    'Du får veta färgerna och namnet. Rösten säger inget om hur gammal papegojan är.', LJUDEN('My parrot is green and yellow. Its name is Kiwi.')),
  T('Lyssna och skriv ett engelskt ord.', 'Vilken sak ska du titta i för att hitta nyckeln?', 'cup', ['the cup','a cup','blue cup','the blue cup','a blue cup','in the cup','in the blue cup'],
    [[['table','the table','on the table'],'Lyssna på ordet ”not”. Är nyckeln där?'],[['key','the key'],'Det är saken du letar efter. Var ligger den?'],[['blue'],'Det är färgen. Vilken sak är blå?'],[['kopp','mugg','koppen','muggen'],'Rätt sak! Vad heter den på engelska?']],
    ['Rösten nämner två platser. Vilken av dem är fel?','Ordet ”not” säger var nyckeln inte är. Lyssna på meningen som kommer sedan.'],
    'Nyckeln är inte på bordet. Den är i den blå koppen: ”in the blue cup”.', LJUD('The key is not on the table. It is in the blue cup.')),
  T('Lyssna och skriv svaret. Du får skriva en siffra eller ett engelskt ord.', 'Hur många ankor simmar?', '2', ['two','two ducks','2 ducks'],
    [[['6','six'],'De ankorna är på gräset. Vilka är i vattnet?'],[['8','eight'],'Så många är alla ankor tillsammans. Hur många av dem simmar?']],
    ['Var är en anka när den simmar?','Du hör två platser: ”grass” (gräs) och ”water” (vatten). Vilket tal hör till rätt plats?'],
    'Två ankor är i vattnet: ”in the water”. De andra sex är på gräset.', LJUD('Six ducks are on the grass. Two ducks are in the water.')),
  V('Läs och svara på frågan. Här finns inget ljud.', 'Tre hattar ligger i en låda: en röd, en blå och en gul. De är lika stora. Någon ska be dig hämta en av dem. Vad behöver du lyssna efter?', 'a colour',
    [['a size','Hattarna är lika stora. Vad skiljer dem åt?'],['a number','Du ska bara hämta en. Vad skiljer hattarna åt?']],
    ['Vad är olika med de tre hattarna?','”Size” är storlek och ”number” är tal. Hjälper de dig att välja rätt hatt?'],
    'Bara färgen skiljer hattarna åt. Ett ord som ”red”, ”blue” eller ”yellow” är alltså nyckelordet.', EN),
  V(LY, 'Var ska du stanna?', 'vid bron',
    [['vid bänken','Den ska du gå förbi. Vilket ord kommer efter ”stop at”?'],['vid porten','Säger rösten ”gate”? Vilka två platser hör du?']],
    ['Vilka två platser nämner rösten?','”Go past” betyder gå förbi. Var ska du då inte stanna?'],
    '”Stop at the bridge” betyder stanna vid bron. Bänken (”the bench”) går du bara förbi.', LJUD('Go past the bench. Stop at the bridge.')),
  V(LY, 'Vad ska du göra?', 'stänga dörren tyst',
    [['väcka bebisen nu','Lyssna på ordet ”don’t”. Får bebisen vakna?'],['öppna dörren tyst','Tyst stämmer. Men vad betyder ”close”?']],
    ['Någon sover. Vad är då viktigt?','”Don’t” betyder att du inte ska göra det. Vad ska du göra i stället, och hur?'],
    '”Close the door quietly” betyder stäng dörren tyst. ”Don’t wake the baby” betyder väck inte bebisen.', LJUD('Don’t wake the baby. Close the door quietly.')),
  BV(LB, 'Vilken bild passar till dagen?', 'A',
    [['B','Lyssna på ordet ”no”. Regnar det i dag?'],['C','Säger rösten att det är snö? Vad är det för väder?']],
    ['Vad säger rösten om vädret?','”Windy” betyder att det blåser. Vad är roligt att göra ute då?'],
    'Det regnar inte, men det blåser (”windy”). Då kan man flyga med en drake, ”a kite”.',
    { ...LJUD('There is no rain today. It is windy, so bring your kite.'), figure:RUTOR('Tre bilder. A: en pappersdrake i luften och streck som visar vind. B: ett moln med regn. C: en snögubbe.',
      [PAPPERSDRAKE(54,24)+'<path d="M8 22 H28 M6 34 H32 M10 46 H30"/>', MOLN(42,28)+'<path d="M28 46 L24 56 M42 46 L38 56 M56 46 L52 56 M34 62 L30 72 M50 62 L46 72"/>', '<circle cx="42" cy="58" r="16"/><circle cx="42" cy="33" r="9"/><path d="M33 25 H51 M36 25 V16 H48 V25"/>'+PRICK(39,32)+PRICK(45,32)+PRICK(42,54)+PRICK(42,62)]) })
];

const K3 = [
  BV(LB, 'Vilken bild stämmer?', 'B',
    [['A','Den stora fisken är med. Men vilken fisk är längst ner?'],['C','Lyssna på storlekarna. Är båda fiskarna stora?']],
    ['Vilken av fiskarna är längst ner?','Rösten nämner två storlekar. Vilken av dem kommer före ordet ”under”?'],
    '”The big fish is under the small fish.” Den stora är längst ner och den lilla är ovanför.',
    { ...LJUD('The big fish is under the small fish.'), figure:RUTOR('Tre bilder med två fiskar. A: en stor fisk överst och en liten fisk under. B: en liten fisk överst och en stor fisk under. C: två stora fiskar.',
      [FISK(47,26,1)+FISK(45,60,0.45), FISK(45,24,0.45)+FISK(47,56,1), FISK(47,24,1)+FISK(47,58,1)]) }),
  V(LY, 'Vilka pennor har du i handen sedan?', 'two blue pens',
    [['one red pen','Lyssna på ordet ”leave”. Ska du ta den pennan?'],['all three pens','Så många pennor nämns. Men ska alla med?']],
    ['Vilka pennor ska du ta?','”Leave” betyder här att du låter något ligga kvar. Vilken penna gäller det?'],
    'Du tar de två blå pennorna. Den röda ska ligga kvar på bordet.', LJUDEN('Take the two blue pens. Leave the red pen on the table.')),
  V('Lyssna och jämför med det Elias gör.', 'Elias lägger den stora hatten på stolen. Vilket nyckelord missade Elias?', 'small',
    [['hat','Elias tog en hatt. Vad blev fel med den?'],['chair','Elias lade hatten på en stol. Vad blev då fel?']],
    ['Vad är rätt i det Elias gör, och vad är fel?','Jämför bit för bit: vilken sak, hur den ser ut och var den ska ligga.'],
    'Saken och platsen stämmer. Men rösten säger ”small”, och Elias tog den stora hatten.', LJUDEN('Put the small hat on the chair.')),
  V(LY, 'Vad har personens moster eller faster fått hem?', 'a young dog',
    [['a young cat','Det heter ”kitten” på engelska. Vad är en ”puppy”?'],['a small horse','Det kan heta ”pony”. Vad är en ”puppy”?']],
    ['Vilket ord säger vad det är för djur?','När en ”puppy” blir stor säger den ”woof”. Vilket djur är det?'],
    '”Puppy” betyder valp, alltså en ung hund.', LJUDEN('My aunt has a new puppy. It sleeps all day.')),
  V(LY, 'Det ligger två böcker på bordet. Personen har bara en bror. Vad behöver du fråga om?', 'Which book?',
    [['Which brother?','Personen har bara en bror. Vad finns det två av?'],['Which table?','Böckerna ligger på samma bord. Vad finns det två av?']],
    ['Vad ska du göra, och vad är oklart?','”Which” betyder vilken. Vad måste du välja mellan?'],
    'Det finns två böcker, men rösten säger inte vilken. Då kan du fråga ”Which book?”', LJUDEN('Please give the book to my brother.')),
  V('Ordna delarna så att det blir en instruktion.', 'Vilken ordning är rätt?', 'B – C – A',
    [['B – A – C','Början stämmer. Säger man vad eller var först?'],['C – B – A','Slutet stämmer. Vilket ord börjar en instruktion med?']],
    ['Vad ska man göra? Det ordet kommer först i en instruktion.','En del är en sak och en del är en plats. Vilken av dem säger man närmast efter ”Put”?'],
    '”Put the shoes under the bed.” Först vad du gör, sedan vilken sak och till sist var.', { figure:TEXT(null, ['A: under the bed','B: Put','C: the shoes']) }),
  BV(LB, 'I vilken bild ligger nyckeln rätt?', 'C',
    [['A','Vilka saker ska nyckeln ha på varje sida?'],['B','Här ligger nyckeln sist. Var ska den ligga?']],
    ['Vilka två andra saker nämner rösten?','”Between” betyder mellan. Vad ska alltså finnas på båda sidor om nyckeln?'],
    '”Between the cup and the book” betyder mellan koppen och boken.',
    { ...LJUD('The key is between the cup and the book.'), figure:RUTOR('Tre bilder av en hylla med tre saker, från vänster till höger. A: nyckel, kopp, bok. B: kopp, bok, nyckel. C: kopp, nyckel, bok.',
      [NYCKEL(14,49)+MUGG(39,49)+STABOK(67,49), MUGG(16,49)+STABOK(43,49)+NYCKEL(68,49), MUGG(16,49)+NYCKEL(43,49)+STABOK(67,49)].map(r => r+'<path d="M4 58 H80" stroke-width="3"/>')) }),
  V(LY, 'Hur är vädret, tror du?', 'It is hot.',
    [['It is cold.','Då behöver man ofta en jacka. Vad säger rösten om jackan?'],['It is snowing.','Vad brukar man ha på sig när det snöar? Vad säger rösten om det?']],
    ['Vad behöver du inte i dag?','”Coat” är en jacka eller kappa. Vad säger det om vädret att du inte behöver den?'],
    'Du behöver ingen jacka, men du behöver vatten. Då är det troligen varmt. Rösten säger det inte rakt ut.', LJUDEN('You don’t need a coat today. But bring some cold water.')),
  T('Lyssna och skriv svaret. Du får skriva en siffra eller ett engelskt ord.', 'Hur många av kaninerna är inte bruna?', '1', ['one','one rabbit','1 rabbit'],
    [[['2','two'],'Så många är bruna. Hur många är kvar?'],[['3','three'],'Så många kaniner finns det. Vilka av dem är bruna?']],
    ['Hur många kaniner finns det?','”Two of them” betyder två av dem. Hur många blir kvar då?'],
    'Det finns tre kaniner och två är bruna. 3 − 2 = 1.', LJUD('I have three rabbits. Two of them are brown.'))
];

/* ---------- Del 2: A story with pictures (engelska-ak4-picture-story) ---------- */
const HATTEN = SVG(240, 96, 'En hatt flyger högt i luften över ett staket. Streck visar att det blåser.',
  HATT(150,34,1.7)+'<path d="M20 20 H70 Q80 20 78 12 M14 36 H100 M30 52 H86"/><path d="M8 90 H232 M8 72 H232"/>'+[20,50,80,110,140,170,200,222].map(x => `<path d="M${x} 62 V92"/>`).join(''))
  + TEXT('Grandpa’s hat', ['Grandpa and Leo are in the garden. It is very windy. Oh no! Grandpa’s hat flies away.','Now the hat is in a goat’s mouth! Leo gives the goat an apple. Grandpa has his hat again.']);
const TALTTEXT = TEXT('What is that?', ['It is late and very dark. Sara and Mum are in their tent. Sara hears a noise. Is it a bear?','Mum looks outside. No, it is not a bear. It is a hedgehog. It is in Sara’s shoe!']);
const TALT = SVG(240, 100, 'Ett tält under månen och stjärnorna. En sko står utanför tältet.',
  '<path d="M30 90 L90 22 L150 90 Z M90 22 L78 90 M90 22 L102 90 M8 90 H232"/><path d="M206 12 A15 15 0 1 0 216 36 A13 13 0 0 1 206 12 Z" '+MJUK+'/>'+PRICK(160,18)+PRICK(176,40)+PRICK(30,24)+PRICK(140,38)+SKO(188,86)) + TALTTEXT;
const DRAKTEXT = TEXT('The red kite', ['Noah has a red kite. The wind is strong. Oh no! The kite is in a tall tree. Noah wants to climb the tree.','“No, Noah,” says his big sister. “Wait here.” She comes back with Dad and a ladder.']);
const DRAKBILD = SVG(240, 100, 'Ett högt träd. En pappersdrake sitter högt uppe i trädet.',
  '<path d="M8 94 H232 M114 94 V60 M126 94 V60"/><circle cx="120" cy="36" r="30"/>'+PAPPERSDRAKE(120,24,0.7)) + DRAKTEXT;
const STRUMPAN = SVG(240, 92, 'En tom låda och en strumpa. Två små fötter sticker ut under strumpan.',
  LADA(24,80,70,36)+'<path d="M8 80 H232"/><path d="M142 28 H160 V54 H190 Q202 56 200 70 H150 Q142 70 142 60 Z M142 36 H160 M142 42 H160 M172 54 V70 M180 54 V70" '+MJUK+'/><path d="M156 70 V77 H162 V70 M184 70 V77 H190 V70"/>')
  + TEXT('Where is Turbo?', ['Turbo is a small tortoise. Today his box is empty! Hiba looks under the bed. She looks behind the door. No Turbo.','Now Hiba sees a red sock. The sock walks! “Hello, Turbo,” says Hiba.']);
const SNO = SVG(240, 96, 'Små avtryck i snön går fram till ett litet skjul med stängd dörr.',
  '<path d="M8 88 H232 M160 88 V46 L190 24 L222 46 V88 M178 88 V56 H202 V88"/>'+PRICK(197,72,2)+[18,42,66,90,114,138].map((x,i) => PRICK(x, i%2 ? 76 : 81, 3.4)+PRICK(x-4, i%2 ? 70 : 75, 1.5)+PRICK(x, i%2 ? 69 : 74, 1.5)+PRICK(x+4, i%2 ? 70 : 75, 1.5)).join(''))
  + TEXT('Who is in the shed?', ['Elias and Maja are at Grandma’s house. There is new snow. They see small paw prints. They follow them to the shed.','Elias opens the door slowly. Two green eyes look at them. “Grandma!” says Maja. “Your cat is cold!”']);
const ANKTEXT = TEXT('Six small ducks', ['Omar and his aunt are in the park. Six small ducks walk behind their mother. Oh no! One small duck falls into a hole. It can’t get out.','Omar’s aunt puts a branch in the hole. The duck walks up. Now there are six again.']);
const ANKOR = SVG(240, 70, 'En stor anka går först. Små ankor går i rad efter den.',
  '<path d="M8 62 H232"/>'+flytt(196,42,FAGEL(0,0),2)+[28,54,80,106,132,158].map(x => FAGEL(x,53)).join('')) + ANKTEXT;

/* Tre händelser att ordna, i en egen ruta under berättelsen */
const STEG = (...rader) => `<div style="margin-top:10px">${TEXT(null, rader)}</div>`;

const LT = 'Läs berättelsen och svara på frågan.';
const P1 = [
  V(LT, 'Vilka är med i början av berättelsen?', 'a man and a child',
    [['two children','Vem är Leo tillsammans med? Är den personen ett barn?'],['a mother and a child','Vad betyder ”Grandpa”?']],
    ['Vilka två namn eller personer står i den första meningen?','”Grandpa” betyder morfar eller farfar. ”Child” betyder barn. Vem kan Leo vara?'],
    '”Grandpa” är morfar eller farfar, alltså en man. Leo är ett barn. Det är svaret på frågan ”Who?”.', { ...EN, figure:HATTEN }),
  V(LT, 'Var är Leo och Grandpa?', 'outside the house',
    [['in the kitchen','Kan hatten blåsa bort där inne?'],['at a school','Titta i början. Vilket ord säger var de är?']],
    ['Vilket ord i texten visar platsen?','”Garden” är trädgård. Är man inne eller ute då?'],
    'De är i trädgården, ”in the garden”. Då är de ute, ”outside”. Det är svaret på frågan ”Where?”.', { ...EN, figure:HATTEN }),
  V(LT, 'Varför flyger hatten i väg?', 'Because of the wind.',
    [['Because of the goat.','När kommer geten: före eller efter att hatten flyger?'],['Because of Leo.','Gör Leo något med hatten i början?']],
    ['Hur är vädret i berättelsen?','Titta på strecken i bilden. Vad visar de?'],
    '”It is very windy” betyder att det blåser mycket. Vinden (”the wind”) tar hatten.', { ...EN, figure:HATTEN }),
  V('Läs berättelsen. Ordna det som händer.', 'I vilken ordning händer A, B och C?', 'C – A – B',
    [['C – B – A','Början stämmer. Får Grandpa hatten före eller efter äpplet?'],['A – C – B','Slutet stämmer. Vad måste hända innan geten får äpplet?']],
    ['Vad händer med hatten allra först?','Geten håller hatten i munnen. Vad får den att släppa den?'],
    'Först flyger hatten i väg (C). Leo ger geten ett äpple (A). Sedan har Grandpa hatten igen (B).', { figure:HATTEN + STEG('A: Leo gives the goat an apple.','B: Grandpa has his hat again.','C: The hat flies away.') }),
  T('Läs berättelsen. Skriv ett engelskt ord.', 'Vad äter geten i stället för hatten?', 'apple', ['an apple','the apple','one apple'],
    [[['hat','the hat'],'Den har geten i munnen först. Vad får den sedan?'],[['äpple','ett äpple'],'Rätt sak! Vad heter det på engelska?'],[['aple','appel','appl'],'Nästan! Titta på stavningen i berättelsen. Vilken bokstav är dubbel?']],
    ['Vad gör Leo för att hjälpa till?','Leta efter ordet ”gives”. Det betyder ger.'],
    'Leo ger geten ett äpple, ”an apple”. Då släpper den hatten.', { figure:HATTEN }),
  V(LT, 'När händer berättelsen?', 'at night',
    [['in the morning','Titta på det första som står. Är det tidigt eller sent?'],['at lunchtime','Är det ljust eller mörkt ute?']],
    ['Vad ser du på himlen i bilden?','”Late” betyder sent och ”dark” betyder mörkt. När är det så?'],
    '”It is late and very dark.” Det är sent och mörkt, alltså natt.', { ...EN, figure:TALT }),
  V(LT, 'Vem gör ljudet som Sara hör?', 'a small animal',
    [['a big animal','Sara tänker på en björn. Men vad ser mamma?'],['Sara’s mum','Var är mamma när Sara hör ljudet?']],
    ['Vad ser mamma när hon tittar ut?','Djuret får plats i en sko. Hur stort är det då?'],
    'Det är en igelkott, ”a hedgehog”. Den är ett litet djur (”a small animal”).', { ...EN, figure:TALT }),
  BV('Läs berättelsen och välj rätt bild.', 'Vilken bild passar till slutet?', 'B',
    [['A','Skon stämmer. Men vad är det i den?'],['C','Djuret stämmer. Men var är det?']],
    ['Vad ser mamma, och var?','Läs den sista meningen en gång till. Vad betyder ”shoe”?'],
    'Igelkotten är i Saras sko: ”in Sara’s shoe”.', { figure:RUTOR('Tre bilder. A: en tom sko. B: en sko med ett litet taggigt djur i. C: en låda med ett litet taggigt djur i.',
      [SKO(42,62), SKO(42,62)+flytt(31,46,IGELKOTT(0,0),0.8), LADA(18,68,48,26)+IGELKOTT(42,67)]) + TALTTEXT }),
  V('Läs svaret. Välj frågan som passar.', 'Svaret är ”in a tent”. Vilket frågeord passar?', 'Where?',
    [['Who?','Det frågar efter en person. Är ett tält en person?'],['When?','Det frågar efter en tid. Är ett tält en tid?']],
    ['Vad är ”a tent”: en person, en plats eller en tid?','”Who” betyder vem och ”when” betyder när. Vilket ord är kvar?'],
    '”In a tent” betyder i ett tält. Det är en plats, och då frågar man ”Where?” (var).', EN)
];

const P2 = [
  V('Läs berättelsen och titta på bilderna.', 'I vilken ordning ska bilderna komma?', 'C – A – B',
    [['A – C – B','Slutet stämmer. Var är draken innan den fastnar?'],['C – B – A','Början stämmer. När behöver man en stege?']],
    ['Var är draken allra först?','”Ladder” betyder stege. När i berättelsen kommer den?'],
    'Först flyger draken (C). Sedan sitter den i trädet (A). Till sist kommer stegen (B).', { figure:RUTOR('Tre bilder. A: en pappersdrake sitter i ett träd. B: en stege står mot trädet med pappersdraken. C: en pappersdrake flyger högt i luften.',
      [TRAD(42,76)+PAPPERSDRAKE(42,26,0.5), TRAD(50,76)+PAPPERSDRAKE(50,26,0.5)+STEGE(12,76), PAPPERSDRAKE(46,24)+'<path d="M8 76 H76 M8 20 H24 M10 32 H22"/>']) + DRAKTEXT }),
  V(LT, 'Varför säger storasystern nej?', 'It is not safe.',
    [['It is very late.','Står det något om hur sent det är? Vad vill Noah göra?'],['The kite is old.','Vad får du veta om draken? Är det därför hon säger nej?']],
    ['Vad vill Noah göra precis innan?','Trädet är högt, ”tall”. Vad kan hända om Noah klättrar?'],
    'Noah vill klättra i ett högt träd. Det är inte säkert, ”not safe”. Därför hämtar hon en vuxen.', { ...EN, figure:DRAKBILD }),
  T('Läs berättelsen. Skriv en siffra eller ett engelskt ord.', 'Hur många personer är med i berättelsen?', '3', ['three','three people','3 people'],
    [[['2','two'],'Noah och systern är med. Vem kommer i slutet?'],[['4','four'],'Räkna bara personerna. Är draken en person?'],[['1','one'],'Noah är med. Vem pratar med Noah?']],
    ['Vilka är med? Räkna dem på fingrarna.','Titta på vem som pratar och vem som kommer i slutet.'],
    'Noah, storasystern och pappa är med. Det är tre personer.', { figure:DRAKBILD }),
  V(LT, 'Vad är problemet?', 'The kite is stuck.',
    [['The kite is lost.','Vet Noah var draken är?'],['The kite is wet.','Står det något om regn? Var är draken?']],
    ['Vad händer med draken när det blåser?','”Lost” är försvunnen, ”stuck” är att sitta fast och ”wet” är blöt.'],
    'Draken sitter fast i trädet. ”Stuck” betyder att något sitter fast.', { ...EN, figure:DRAKBILD }),
  V(LT, 'Vad händer troligen sedan?', 'Dad gets the kite down.',
    [['Noah climbs up the tree.','Vad har storasystern sagt om det?'],['Dad buys a new kite.','Vad har pappa med sig? Vad kan man göra med den?']],
    ['Vad har pappa med sig?','En stege når högt. Vad vill de nå?'],
    'Pappa kommer med en stege. Då kan han nå draken och ta ner den.', { ...EN, figure:DRAKBILD }),
  V(LT, 'Varför kan strumpan gå?', 'Turbo is in it.',
    [['Hiba pulls it.','Vad gör Hiba när hon ser strumpan?'],['It is a toy.','Vad säger Hiba till strumpan?']],
    ['Vem letar Hiba efter?','Titta under strumpan i bilden. Vad ser du?'],
    'Hiba säger ”Hello, Turbo”. Sköldpaddan har krupit in i strumpan.', { ...EN, figure:STRUMPAN }),
  T('Läs berättelsen. Skriv ett engelskt ord.', 'Vilken möbel tittar Hiba under?', 'bed', ['the bed','a bed','under the bed'],
    [[['door','the door'],'Dörren tittar hon bakom, ”behind”. Vad tittar hon under?'],[['box','the box'],'Där bor Turbo. Vad tittar Hiba under?'],[['säng','sängen'],'Rätt möbel! Vad heter den på engelska?']],
    ['Hiba letar på två ställen. Vilket av dem är en möbel?','Man sover i den.'],
    '”Hiba looks under the bed.” Hon tittar under sängen.', { figure:STRUMPAN }),
  V('Läs berättelsen och välj en ny rubrik.', 'Vilken rubrik passar bäst?', 'The sock with feet',
    [['The cat in the box','Är det en katt som saknas?'],['Hiba’s new shoes','Köper Hiba något? Vad är det som rör sig?']],
    ['Vad är det konstiga i berättelsen?','”Feet” är fötter. Titta på bilden. Vad har fötter där?'],
    'Det roliga är att en strumpa kan gå. Den har Turbos fötter.', { ...EN, figure:STRUMPAN }),
  V('Läs berättelsen. En mening stämmer inte.', 'Vilken mening är fel?', 'Turbo is in his box.',
    [['Turbo is an animal.','”Tortoise” är en sköldpadda. Är det ett djur?'],['The sock is red.','Titta efter ordet före ”sock”. Vilken färg är det?']],
    ['Vad letar Hiba efter, och varför?','Kontrollera en mening i taget mot texten. ”Empty” betyder tom.'],
    'Lådan är tom, ”empty”. Därför letar Hiba efter Turbo.', { ...EN, figure:STRUMPAN })
];

const P3 = [
  V(LT, 'Vem har gått i snön före barnen?', 'Grandma’s cat',
    [['Grandma','Är avtrycken stora eller små? Vem finns i skjulet?'],['Grandma’s dog','Avtrycken kommer från ett djur. Vilket djur nämner Maja?']],
    ['Vart leder avtrycken?','”Paw prints” är tassavtryck. Vem har tassar och finns i skjulet?'],
    'Tassavtrycken leder till skjulet, och där sitter katten. Texten säger det inte rakt ut, men ledtrådarna visar det.', { ...EN, figure:SNO }),
  V(LT, 'Hur hjälper den nya snön barnen?', 'It shows where to go.',
    [['It makes the shed warm.','Vad säger Maja om katten? Är det varmt i skjulet?'],['It opens the door.','Vem öppnar dörren?']],
    ['Vad ser barnen i snön?','Vad skulle barnen ha sett om det inte fanns någon snö?'],
    'I snön syns avtrycken. Barnen följer dem och hittar skjulet.', { ...EN, figure:SNO }),
  V(LT, 'Vad vill Maja att Grandma ska göra?', 'take the cat inside',
    [['give the cat a name','Vad är kattens problem just nu?'],['close the shed door','Hjälper det katten? Vad säger Maja om den?']],
    ['Hur mår katten?','”Cold” betyder kall. Vad behöver man då?'],
    'Katten fryser. Då är det bra om den får komma in i värmen, ”inside”.', { ...EN, figure:SNO }),
  V(LT, 'Varför öppnar Elias troligen dörren långsamt?', 'He can’t see what is inside.',
    [['He knows it is the cat.','Barnen har bara sett avtryck. Kan Elias veta säkert vem som är där inne?'],['He wants to go home now.','Skulle Elias öppna dörren då?']],
    ['Vad vet Elias innan dörren öppnas?','Tänk dig att du hör till barnen. Du ser bara avtryck. Hur känns det att öppna?'],
    'Dörren är stängd, och Elias vet inte vem som är där inne. Då är man försiktig.', { ...EN, figure:SNO }),
  V('Läs berättelsen. Ordna det som händer.', 'I vilken ordning händer A, B och C?', 'B – C – A',
    [['B – A – C','Början stämmer. Kan man se in genom en stängd dörr?'],['C – B – A','Slutet stämmer. Vad är det som visar vägen till skjulet?']],
    ['Vad leder barnen till skjulet?','Var är ögonen? Vad måste då hända innan barnen ser dem?'],
    'Först ser de avtrycken (B). Elias öppnar dörren (C). Då ser de ögonen (A).', { figure:SNO + STEG('A: They see two green eyes.','B: They see paw prints.','C: Elias opens the door.') }),
  T('Läs berättelsen. Skriv en siffra eller ett engelskt ord.', 'Hur många ankor är det tillsammans, med mamman?', '7', ['seven','seven ducks','7 ducks'],
    [[['6','six'],'Så många är de små ankorna. Vem går först?'],[['5','five'],'Den lilla ankan i gropen ska räknas med. Och vem går först?'],[['1','one'],'Så många ramlar i gropen. Räkna alla ankor.']],
    ['Hur många små ankor är det?','De små går bakom någon. Räkna med den också.'],
    'Sex små ankor och en mamma är sju ankor.', { figure:ANKOR }),
  V(LT, 'Vad betyder slutet: ”Now there are six again”?', 'The small duck is safe.',
    [['A new duck is here.','Hur många små ankor fanns det i början?'],['The mother is lost.','Räknas mamman med bland de sex?']],
    ['Hur många små ankor går bakom mamman när en är i gropen?','”Again” betyder igen. Vad har alltså blivit som det var förut?'],
    'Den lilla ankan har kommit upp ur gropen. Nu är alla sex små ankor tillsammans igen.', { ...EN, figure:ANKOR }),
  BV('Läs berättelsen och välj rätt bild.', 'Vilken bild visar vad Omars moster eller faster gör?', 'C',
    [['A','Här ligger grenen på marken. Hjälper den ankan där?'],['B','Här finns ingen gren. Vad använder hon?']],
    ['Vad använder hon, och var sätter hon den?','”Branch” betyder gren och ”hole” betyder grop. Vilket litet ord står mellan dem?'],
    'Hon sätter grenen i gropen, ”in the hole”. Då kan ankan gå uppför den.', { figure:RUTOR('Tre bilder med en liten anka i en grop. A: en gren ligger på marken bredvid gropen. B: det finns ingen gren. C: en gren lutar från gropens botten upp till kanten.',
      [GROP+FAGEL(43,62)+GREN(60,34,80,34), GROP+FAGEL(43,62), GROP+FAGEL(40,62)+GREN(50,70,72,30)]) + ANKTEXT }),
  V(LT, 'Grenen är på plats. Vad kan Omar säga då?', '“Look! It can walk up now.”',
    [['“Look! It is in the water.”','Var är ankan? Finns det vatten i berättelsen?'],['“Oh no! It can’t get out.”','Det passar före grenen. Vad händer efter att den är på plats?']],
    ['Vad gör ankan när grenen är där?','Är läget bättre eller sämre än förut?'],
    'Grenen blir som en liten ramp. Ankan kan gå upp, ”walk up”.', { ...EN, figure:ANKOR })
];

omrade({ arskurs:'4', amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak4-key-words', spar:1, uppgift:K1[0] },
    { del:'engelska-ak4-picture-story', spar:1, uppgift:P1[1] },
    { del:'engelska-ak4-key-words', spar:1, uppgift:K1[7] },
    { del:'engelska-ak4-picture-story', spar:2, uppgift:P2[0] },
    { del:'engelska-ak4-key-words', spar:2, uppgift:K2[3] },
    { del:'engelska-ak4-key-words', spar:3, uppgift:K3[1] },
    { del:'engelska-ak4-picture-story', spar:3, uppgift:P3[0] }
  ],
  delar:{
    'engelska-ak4-key-words': {
      titel:'Listen for key words',
      forklaring:[
        'Du behöver inte förstå varje ord när någon pratar engelska. Lyssna efter [[nyckelorden|nyckelord]].',
        'Nyckelorden svarar ofta på tre frågor. Vad gäller det? Hur ser det ut? Var är det?',
        'Små ord kan vara viktiga. Ord som [[on]], [[under]], [[next to]] och [[between]] säger var något är. Orden ”not” och ”don’t” betyder inte.',
        'Du får lyssna flera gånger. Lyssna först på allt. Lyssna sedan efter det du behöver veta.'
      ],
      exempel:{ titel:'Exempel: Följ en instruktion', steg:[
        'Någon säger: ”Can you put the yellow cup on the shelf, please?”',
        'Vad? ”Cup”, en kopp.',
        'Hur ser den ut? ”Yellow”, gul.',
        'Var? ”On the shelf”, på hyllan.',
        'Nu vet jag vad jag ska göra: ställa den gula koppen på hyllan.'
      ] },
      ord:{ 'nyckelord':'De viktigaste orden. Utan dem förstår du inte vad som menas.','on':'På.','under':'Under. Det stavas likadant på svenska.','next to':'Bredvid.','between':'Mellan.' },
      antal:8,
      spar:{ 1:K1, 2:K2, 3:K3 }
    },
    'engelska-ak4-picture-story': {
      titel:'A story with pictures',
      forklaring:[
        'Bilder hjälper dig att förstå en berättelse. Titta på bilden först. Läs sedan texten.',
        'Ställ tre frågor: [[Who?|who]] [[Where?|where]] [[What happens?|what happens]] Då förstår du det viktigaste, även om några ord är nya.',
        'Möter du ett nytt ord? Titta på bilden och på orden runt omkring. Ofta kan du gissa vad ordet betyder.'
      ],
      exempel:{ titel:'Exempel: En kort berättelse', steg:[
        'Texten är: ”Amira is on the beach. A bird takes her sandwich!”',
        'Who? Det är Amira och en fågel.',
        'Where? De är på stranden, ”on the beach”.',
        'What happens? Fågeln tar något. Tänk dig att bilden visar en fågel med en smörgås. Då förstår jag ordet ”sandwich”.'
      ] },
      ord:{ 'who':'Vem eller vilka? Du letar efter personer och djur.','where':'Var? Du letar efter en plats.','what happens':'Vad händer? Du letar efter det någon gör.' },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{ lang:'en',
        uppgift:'Tänk dig en bild: En kanin sitter i ett kök. Dörren är öppen. Skriv en kort berättelse på engelska till bilden. Skriv 2–4 meningar.',
        checklista:['Jag berättar vem berättelsen handlar om (Who?).','Jag berättar var det händer (Where?).','Något händer i berättelsen (What happens?).','Jag har skrivit 2–4 meningar.'],
        exempel:'The door is open. A rabbit is in …',
        modell:{ 1:'A rabbit is in the kitchen. It sees a carrot. It eats the carrot.',
          2:'A small rabbit is in the kitchen. It is very hungry. It jumps up on a chair and eats a big carrot.',
          3:'It is morning, and a rabbit is in the kitchen. It eats all the carrots on the table. Then Dad comes in.\n“Good morning!” he says to the rabbit.' } }
    }
  }
});
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 4) === */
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
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): en rads nummer eller ett antal */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv radens nummer.', prompt, answer, wrongs, hints, solution, ...mer });
const EN = (...rader) => ({ figure: FIG.lastext(null, rader, 'en') });
const RADER = (...r) => EN(...r.map((x, i) => `${i + 1}. ${x}`));
const SV = { optLang:'sv' };
const LJUD = text => ({ instr:'Lyssna och svara på frågan.', audio:text, audioLang:'en' });

/* ---------- Del 1: Interview a friend ---------- */
const JACK = { figure:FIG.lastext('An interview with Jack', [
  '– Where are you from, Jack?','– I’m from Scotland.','– What do you do at the weekend?','– I ride my bike with my sister. What about you?'], 'en') };

const I1 = [
  V('Ravi svarar: ”I’m eight.” Vilken fråga fick Ravi?', 'How old are you?',
    [['How are you?','Den frågan handlar om hur man mår. Vad berättar Ravi?'],['What’s your name?','Är ”eight” ett namn eller ett tal?']],
    ['Vad betyder ”eight”?','Ravi säger ett tal. Vilken fråga handlar om ålder?'],
    '”How old are you?” betyder ”Hur gammal är du?” Man svarar till exempel ”I’m eight.”'),
  V('Vad vill man veta med frågan ”Where do you live?”', 'Var någon bor',
    [['Vad någon heter','Då frågar man om ”name”. Vad betyder ”where”?'],['Hur någon mår','Då börjar frågan med ”How”. Vad betyder ”where”?']],
    ['Vad betyder frågeordet ”where”?','”Where” frågar efter en plats. ”Live” betyder här samma sak som att ha sitt hem någonstans.'],
    '”Where” betyder var, och ”live” betyder bo: ”Var bor du?”', SV),
  V('Vilket svar passar till frågan du hör?', 'My favourite day is Friday.',
    [['My favourite colour is red.','Vad frågar personen om? Lyssna på ordet efter ”favourite”.'],['I’m fine, thanks.','Det svaret passar när någon undrar hur du mår. Vad frågar personen om?']],
    ['Vilket ord kommer efter ”favourite”?','Ordet efter ”favourite” hör ihop med veckan. Vilket svar gör också det?'],
    'Frågan är ”What’s your favourite day?” Svaret ska handla om en veckodag.', LJUD('What’s your favourite day?')),
  T('Vilket frågeord saknas?', 'How', [],
    [['what','Det betyder ”vad”. På svenska frågar man ”Hur gammal …?”. Vad heter ”hur”?'],['who','Det betyder ”vem”. Titta på svaret: är det en person eller en ålder?'],['hur','Det är det svenska ordet. Vad heter det på engelska?']],
    ['Vad berättar svaret?','Svaret är en ålder. Vilket ord börjar frågan med på svenska? Vad heter det på engelska?'],
    '”How old are you?” betyder ”Hur gammal är du?”', 'Titta på svaret. Vad vill personen veta?', EN('– ___ old are you?','– I’m nine.')),
  V('Din kompis svarar på din fråga och säger sedan: ”And you?” Vad gör du?', 'Jag svarar på samma fråga.',
    [['Jag ställer en helt ny fråga.','Vad vill kompisen veta? Vem är ”you”?'],['Jag säger tack och hej då.','Är samtalet slut när någon frågar dig något?']],
    ['Vad betyder ”and you”?','Det betyder ”och du”. Vad väntar kompisen på?'],
    'Med ”And you?” frågar kompisen tillbaka. Då berättar du ditt eget svar.', SV),
  V('Frågan är: ”What’s your favourite animal?” Vilket svar är en hel mening?', 'It’s a fox.',
    [['A big, red fox.','Det är många ord. Men finns det något verb, till exempel ”is”?'],['Fox, or maybe wolf.','Finns det något verb, till exempel ”is”?']],
    ['Vad behöver en mening ha förutom saker och färger?','Leta efter ett verb. Det kan vara hopskrivet med ett annat ord.'],
    '”It’s” betyder ”it is”. Där finns verbet ”is”, så det är en hel mening.'),
  N('Vilken fråga handlar om en plats?', 1,
    [[2,'”How old” frågar efter ålder. Vilket frågeord betyder ”var”?'],[3,'”What’s” betyder ”vad är”. Vilket frågeord betyder ”var”?']],
    ['Vad betyder frågeorden How, Where och What?','Ett av orden betyder ”var”. Vilket?'],
    '”Where is your school bag?” betyder ”Var är din skolväska?” ”Where” frågar efter en plats.',
    { instr:'Skriv frågans nummer.', ...RADER('Where is your school bag?','How old is your brother?','What’s your favourite song?') }),
  O('Ordna samtalet.', ['I’m fine, thanks. And you?','Hello! How are you?','I’m fine too, thanks!'], 'BAC',
    ['Hur börjar ett samtal?','En av replikerna frågar tillbaka. Vad kommer efter den?'],
    'Först kommer hälsningen med frågan (B). Den andra svarar och frågar tillbaka (A). Sist kommer svaret på ”And you?” (C).', 'Vilken replik börjar med en hälsning? Vad svarar man på ”And you?”'),
  N('Hur gammal är Olga?', 11,
    [[7,'Orden slutar likadant. Lyssna en gång till på början av talet.'],[12,'Det är nära. Räkna på engelska: … ten, och sedan?'],[10,'Det är nära. Vilket tal kommer precis efter ”ten”?']],
    ['Vilket ord säger Olga efter ”I’m”?','Räkna på engelska från ett till tolv. När kommer ordet du hör?'],
    'Olga säger ”I’m eleven.” Det är 11.', { ...LJUD('Hello, my name is Olga. I’m eleven.'), instr:'Lyssna och skriv talet.' })
];

const I2 = [
  V('Svaret är: ”I live in Cardiff.” Vilken fråga är rätt?', 'Where do you live?',
    [['Where you live?','Frågeordet stämmer. Vilket litet ord saknas före ”you”?'],['What do you live?','Cardiff är en stad. Vilket frågeord frågar efter en plats?']],
    ['Är svaret en sak eller en plats?','Efter frågeordet behövs ett litet ord före ”you”.'],
    'Cardiff är en plats, så frågan börjar med ”Where”. Sedan kommer ”do you live”.'),
  T('Vilket frågeord saknas?', 'What', [],
    [['where','Det frågar efter en plats. Vad berättar svaret: en plats eller något man gör?'],['how','Det frågar hur man gör något. Vad berättar svaret?'],['when','Det frågar efter en tid. Tiden finns redan i frågan. Vad berättar svaret?'],['why','Det frågar efter ett skäl. Vad berättar svaret?']],
    ['Vad berättar svaret: en plats, en tid eller något man gör?','På svenska börjar frågan med ”Vad”. Vad heter det på engelska?'],
    '”What do you do after school?” betyder ”Vad gör du efter skolan?”', 'Titta på svaret. Vad vill personen veta?', EN('– ___ do you do after school?','– I play the guitar.')),
  V('Vilket svar passar till frågan du hör?', 'Yes, I do. I play hockey.',
    [['Yes, I am. I’m a hockey fan.','Vilket ord börjar frågan med? Samma ord ska finnas i svaret.'],['It’s in the sports hall.','Det berättar var något är. Vad frågar personen?']],
    ['Vilket ord börjar frågan med?','Det är en ja- eller nej-fråga. Titta efter samma lilla ord i svaret.'],
    'Frågan är ”Do you play any sports?” Svaret börjar ”Yes, I do.” Sedan kan man berätta mer.', LJUD('Do you play any sports?')),
  V('Mila säger: ”My favourite food is pasta. What about you?” Vad svarar du?', 'My favourite is rice.',
    [['I’m fine, thanks.','Det passar när någon frågar hur du mår. Vad pratar Mila om?'],['Yes, it’s about you.','”What about you?” betyder ungefär ”Och du då?”. Vad vill Mila veta?']],
    ['Vad berättar Mila om sig själv?','Mila frågar tillbaka. Du ska svara på samma sak som Mila just berättade.'],
    '”What about you?” betyder ”Och du då?”. Mila vill veta vilken mat du tycker bäst om.'),
  V('Vilket svar på ”How old are you?” är rätt?', 'I’m twelve.',
    [['I have twelve years.','Så säger man på en del andra språk. På engelska använder man inte ”have”. Vilket ord används?'],['I’m twelve years.','Om man säger ”years” behövs ett ord till efter det. Vilket svar här är komplett?']],
    ['Vilket ord finns i frågan: ”have” eller ”are”?','Säger man ”years” måste man också säga ”old”. Vilket svar följer den regeln och har rätt verb?'],
    'Man säger ”I’m twelve” eller ”I’m twelve years old”.'),
  V('Vad vill Jack veta i slutet?', 'Vad den andra gör på helgen',
    [['Var den andra kommer ifrån','Den frågan kom tidigare. Vad pratade de om precis före ”What about you?”'],['Om den andra har en syster','Jack berättar om sin syster. Men vilken fråga svarade Jack på?']],
    ['Vad betyder ”What about you?”','Jack skickar tillbaka den fråga som Jack själv just fick. Vilken var det?'],
    'Jack fick frågan ”What do you do at the weekend?” Med ”What about you?” ställer Jack samma fråga tillbaka.', { ...JACK, ...SV, instr:'Läs intervjun och svara på frågan.' }),
  V('Du hörde inte vad din kompis sa. Vad säger du?', 'Can you repeat that, please?',
    [['Can I have that, please?','Så säger man när man vill få en sak. Vad vill du att kompisen ska göra?'],['Yes, please. Thank you!','Då låter det som att du svarar ja. Vet du vad du svarar på?']],
    ['Vad vill du att kompisen ska göra?','Ett av orden liknar det svenska ordet ”repetera”.'],
    '”Can you repeat that, please?” betyder ”Kan du säga det igen, tack?” Det är ett bra sätt att hålla igång samtalet.'),
  O('Ordna samtalet om skolämnen.', ['It’s science. What about you?','I like art best.','What’s your favourite subject?'], 'CAB',
    ['Vilken replik börjar samtalet?','En replik både svarar och frågar tillbaka. Vad kommer före den, och vad kommer efter?'],
    'Först kommer frågan (C). Sedan ett svar som frågar tillbaka (A). Sist svarar den första personen (B).', 'Vilken replik är den första frågan? Vem svarar på ”What about you?”'),
  V('Vad passar i luckan?', 'Do',
    [['Are','Det passar före till exempel ”you happy”. Titta på svaret. Vilket ord kommer tillbaka?'],['Where','Då blir svaret en plats. Vad svarar personen här?']],
    ['Hur börjar svaret?','Det korta svaret upprepar frågans första ord.'],
    'Svaret är ”Yes, I do.” Då börjar frågan med ”Do”: ”Do you have a bike?”', EN('– ___ you have a bike?','– Yes, I do. It’s green.'))
];

const I3 = [
  V('Du vill att din kompis ska berätta mycket. Vilken fråga är bäst?', 'What do you do on Saturdays?',
    [['Do you like Saturdays?','Hur kort kan man svara på den frågan?'],['Is it Saturday today?','Hur kort kan man svara på den frågan?']],
    ['Vilka frågor kan man svara ja eller nej på?','En fråga som börjar med ett frågeord ger ofta ett längre svar.'],
    'På ”Do you …?” och ”Is it …?” räcker det med ja eller nej. ”What do you do …?” måste man berätta något på.'),
  V('Vilken fråga passar bäst att ställa sedan?', 'What do you play?',
    [['How old are you?','Läs början av intervjun. Vet du redan svaret?'],['Do you play an instrument?','Läs slutet av intervjun. Vet du redan svaret?']],
    ['Vad har Layla redan berättat?','Layla svarade bara ja på den sista frågan. Vad vill man veta mer om?'],
    'Layla spelar ett instrument, men vi vet inte vilket. En följdfråga gör att Layla kan berätta mer.', { ...EN('– How old are you, Layla?','– I’m eleven.','– Do you play an instrument?','– Yes, I do.'), instr:'Läs intervjun och välj nästa fråga.' }),
  V('Svaret blev konstigt. Vilken fråga trodde den andra att det var?', 'How are you?',
    [['How old are you?','Vad skulle svaret ha varit då: ett tal eller hur man mår?'],['What’s your name?','Vad skulle svaret ha varit då: ett namn eller hur man mår?']],
    ['Vad betyder ”I’m fine, thanks”?','Personen berättar hur hen mår. Vilken fråga hör ihop med det?'],
    '”I’m fine, thanks” är ett svar på hur man mår, inte på var man bor.', EN('– Where do you live?','– I’m fine, thanks.')),
  V('Vilket svar passar bäst till Ben?', 'I’m Zara. I like history.',
    [['I’m fine, thanks. Goodbye!','Frågade Ben hur du mår? Vad berättade Ben om sig själv?'],['Yes, you do. You’re Ben.','Ben frågar något om dig. Vem ska svaret handla om?']],
    ['Vilka två saker berättar Ben om sig själv?','Ben frågar tillbaka på slutet. Då ska du berätta samma saker om dig.'],
    'Ben berättar sitt namn och ett ämne som Ben tycker om. ”What about you?” betyder att den andra ska berätta samma saker.', LJUD('I’m Ben, and I like maths. What about you?')),
  V('Varför är Emmas svar bättre i en intervju än Ivans?', 'Samtalet kan fortsätta.',
    [['Svaret går snabbare att säga.','Vems svar är kortast? Är det alltid bra i ett samtal?'],['Emma tycker om fler böcker.','Handlar det om hur många böcker man gillar, eller om hur man svarar?']],
    ['Vad händer i samtalet efter Ivans svar, och efter Emmas?','Titta på slutet av Emmas svar. Vad ska den andra göra nu?'],
    'Emma svarar med hela meningar, berättar lite mer och frågar tillbaka. Då vet den andra vad hen kan säga.', { ...EN('Do you like books?','Ivan: Yes.','Emma: Yes, I do. I like funny books. And you?'), ...SV }),
  T('Vilket frågeord saknas?', 'How', [],
    [['when','Det frågar efter en tid. Är ”by bus” en tid eller ett sätt?'],['where','Det frågar efter en plats. Är ”by bus” en plats eller ett sätt?'],['what','Det betyder ”vad”. Berättar svaret om en sak eller om ett sätt att ta sig till skolan?'],['why','Det frågar efter ett skäl. Är ”by bus” ett skäl eller ett sätt?']],
    ['Vad berättar ”by bus”: en tid, en plats eller ett sätt?','Samma frågeord används när man frågar om någons ålder.'],
    '”How do you get to school?” betyder ”Hur tar du dig till skolan?” ”By bus” berättar på vilket sätt.', 'Titta på svaret. Vad vill personen veta?', EN('– ___ do you get to school?','– By bus.')),
  N('I en av frågorna saknas ett ord. Vilken?', 2,
    [[1,'”What’s” betyder ”What is”. Finns det då ett verb i frågan?'],[3,'Titta mellan frågeordet och ”you”. Finns det ett litet ord där?']],
    ['Vilket litet ord brukar stå mellan frågeordet och ”you”?','Jämför de frågor som har ”you”. Vad finns i den ena men inte i den andra?'],
    'Ordet ”do” saknas. Rätt blir ”How do you spell it?”, alltså ”Hur stavar du det?”', { instr:'Skriv frågans nummer.', ...RADER('What’s your favourite game?','How you spell it?','Where do you play it?') }),
  O('Ordna intervjun om en bok.', ['It’s about a secret ticket.','What’s it about?','What’s your favourite book?','It’s called ‘The Night Train’.'], 'CDBA',
    ['Vilken fråga måste komma först?','”It” betyder ”den”. Vad måste man ha pratat om innan man kan säga ”it”?'],
    'Först frågan om boken (C) och bokens namn (D). Sedan frågan om vad den handlar om (B) och svaret (A).', 'Para ihop varje fråga med sitt svar. Vilken fråga kan bara komma när man vet vilken bok det är?'),
  V('Svaret är: ”I’m from Ghana, but I live in London.” Vilken fråga passar bäst?', 'Where are you from?',
    [['When do you go to London?','”When” frågar efter en tid. Finns det någon tid i svaret?'],['How do you go to London?','”How” frågar här efter ett sätt att resa. Finns det något sådant i svaret?']],
    ['Vad är Ghana och London: tider, sätt att resa eller platser?','Titta på början av svaret. Vilket frågeord hör ihop med platser?'],
    'Svaret handlar om platser, och ”I’m from …” hör ihop med ”Where are you from?”')
];

/* ---------- Del 2: A short message ---------- */
const AISHA = { figure:FIG.lastext(null, ['Hi Viktor,','I’m at a museum. It’s big and quiet. I can see a dinosaur!','See you soon,','Aisha'], 'en') };

const P1 = [
  V('Du skriver ett vykort till Freja. Hur börjar du?', 'Hi Freja,',
    [['See you soon,','Det betyder ungefär ”Vi ses snart”. När säger man det, i början eller i slutet?'],['Love, Freja','Då ser det ut som att Freja har skrivit vykortet. Vem ska få det?']],
    ['Vad säger man när man träffar någon?','Först kommer hälsningen, med namnet på den som ska få vykortet.'],
    'Ett vykort börjar med en hälsning: ”Hi” och namnet. Efter namnet sätter man ett komma.'),
  V('Hur är vädret i parken?', 'Kallt och blåsigt',
    [['Varmt och soligt','Lyssna på den andra meningen. Vad betyder ”cold”?'],['Kallt och regnigt','Det första ordet stämmer. Vilket ord säger personen efter ”and”?']],
    ['Vilka två ord beskriver vädret?','”Cold” är motsatsen till ”hot”. Det andra ordet liknar det svenska ordet ”vind”.'],
    '”It’s cold and windy” betyder att det är kallt och blåser.', { ...LJUD('I’m at the park. It’s cold and windy.'), ...SV }),
  V('Vem har skrivit vykortet?', 'Aisha',
    [['Viktor','Det namnet står efter ”Hi”. Är det den som skriver eller den som får vykortet?'],['a dinosaur','Dinosaurien finns på museet. Var i ett vykort står namnet på den som skriver?']],
    ['Vilka två namn finns på vykortet?','Efter hälsningen står den som får vykortet. Var står den som skriver?'],
    'Den som skriver sätter sitt namn sist. Därför är det Aisha som har skrivit till Viktor.', { ...AISHA, instr:'Läs vykortet och svara på frågan.' }),
  N('Vilken rad berättar var personen är?', 2,
    [[1,'Det är hälsningen. Vilken rad handlar om en plats?'],[3,'Den raden berättar om vädret. Vilken rad handlar om en plats?'],[4,'Det är avslutningen. Vilken rad handlar om en plats?']],
    ['Vad betyder ”var”: en tid, en plats eller ett väder?','Leta efter något man kan åka med.'],
    '”I’m on a train” betyder ”Jag är på ett tåg”. Det berättar var personen är.', RADER('Hi Jonas,','I’m on a train.','It’s sunny.','See you soon,')),
  T('Solen skiner. Skriv klart ordet som beskriver vädret. Det har fem bokstäver.', 'sunny', ['unny'],
    [['sun','Det är själva solen. Vad ska läggas till när ordet beskriver vädret?'],['suny','Du är nära! En bokstav ska vara dubbel. Vilken?'],['sunni','Du är nära! Vilken bokstav slutar ord som ”windy” på?']],
    ['Vad heter solen på engelska?','Börja med det ordet. Dubbla den sista bokstaven och lägg till y.'],
    '”Sun” är sol, och ”sunny” är soligt: ”It’s sunny today.”', 'Tänk på det engelska ordet för sol. Hur blir det när man beskriver vädret?', { ...EN('It’s s____ today.'), instr:'Skriv hela ordet på engelska.' }),
  V('Du är i en pool. Vilken mening berättar vad du gör?', 'I’m playing with a ball.',
    [['It’s a very hot day.','Den meningen handlar om vädret. Vilken mening handlar om dig?'],['The water is warm and blue.','Den meningen beskriver vattnet. Vilken mening handlar om dig?']],
    ['Vem gör något? Hur börjar en mening om dig själv?','Leta efter ett ord som slutar på -ing. Det visar vad någon gör just nu.'],
    '”I’m playing” betyder ”jag leker” eller ”jag spelar”, just nu. De andra meningarna beskriver dagen och vattnet.'),
  O('Ordna vykortet.', ['See you soon,','Hi Ivan,','I’m on a boat. It’s windy.','Mila'], 'BCAD',
    ['Vad skriver man allra först?','Ordningen är: hälsning, meddelande, avslutning, namn.'],
    'Hälsningen (B), meddelandet (C), avslutningen (A) och namnet (D).', 'Vilken rad är en hälsning? Var står namnet på den som skriver?'),
  V('Ditt meddelande till en kompis är klart. Vilken avslutning passar före ditt namn?', 'See you soon,',
    [['Hi again,','Det är en hälsning. Var i ett meddelande står den?'],['I’m called','Är det en avslutning, eller början på en ny mening?']],
    ['Vad säger man när man skiljs åt?','Avslutningen kan betyda att ni snart träffas igen.'],
    '”See you soon,” betyder ”Vi ses snart”. Det är en vanlig avslutning till en kompis.'),
  V('Vad gör Lucy?', 'Bakar bröd',
    [['Köper bröd','Var är Lucy? Finns det en affär i meddelandet?'],['Äter frukost','Lyssna på ordet som slutar på -ing. Vad gör Lucy med brödet?']],
    ['Var är Lucy? Vad kan man göra där?','Lyssna på ordet med -ing. Det liknar det svenska ordet för samma sak.'],
    '”I’m baking bread” betyder att Lucy bakar bröd just nu.', { ...LJUD('Hi, it’s Lucy. I’m at home, and I’m baking bread.'), ...SV })
];

const P2 = [
  V('Vad passar i luckan?', 'at',
    [['to','Det visar att man är på väg någonstans. Är personen på väg, eller redan där?'],['on','Det används till exempel i ”on a boat” och ”on a bus”. Är stationen något man åker med?']],
    ['Är personen på väg till stationen eller redan där?','Vilket litet ord använder man när man redan är hemma: ”I’m ___ home”? Samma ord passar här.'],
    'Man säger ”at the station” när man är där. ”To the station” betyder att man är på väg dit.', EN('I’m ___ the station. I’m waiting for my train.')),
  V('Vilken del saknas i vykortet?', 'Avslutningen',
    [['Hälsningen','Hur börjar vykortet? Finns det ett ”Hi”?'],['Namnet','Vad står på sista raden?']],
    ['Vilka fyra delar ska ett vykort ha?','Gå igenom raderna: hälsning, meddelande, avslutning, namn. Vilken hittar du inte?'],
    'Hälsningen, meddelandet och namnet finns. Före namnet saknas en avslutning, till exempel ”See you soon,”.', { ...EN('Hi Oscar,','I’m in the mountains. It’s snowing!','Emma'), ...SV, instr:'Läs vykortet och svara på frågan.' }),
  V('Vilken bild passar till meddelandet?', 'En båt i regn',
    [['En båt i solsken','Personen är på en båt. Men vad säger personen om vädret?'],['En buss i regn','Vädret stämmer. Men vad åker personen med?']],
    ['Vad åker personen med, och hur är vädret?','Lyssna på orden efter ”I’m on” och efter ”It’s”.'],
    'Personen är på en båt, ”on a boat”, och det regnar, ”it’s raining”.', { ...LJUD('I’m on a boat with my class. It’s raining, but we’re happy!'), ...SV }),
  V('Vilken mening passar i luckan?', 'I can see a very long slide.',
    [['See you soon, my friend.','Det är en avslutning. Var i vykortet ska den stå?'],['Hello, how are you, Ali?','Det är en hälsning. Finns det redan en i vykortet?']],
    ['Vilken del är du i: hälsningen, meddelandet eller avslutningen?','I meddelandet berättar man var man är, vad man ser och vad man gör.'],
    'Luckan är mitt i meddelandet. Där berättar man till exempel vad man ser. ”Slide” är en rutschkana.', EN('Hi Ali,','I’m at a water park. ___ It’s fun!','See you soon,','Zaynab')),
  T('Skriv klart avslutningen. Välj ett ord ur rutan.', 'soon', [],
    [['son','Det betyder son, alltså någons barn. Vilket ord betyder ”snart”?'],['snow','Det betyder snö. Vilket ord betyder ”snart”?'],['sun','Det betyder sol. Vilket ord betyder ”snart”?']],
    ['Vad vill du säga: att ni snart träffas igen, eller något om vädret?','Tre av orden betyder snö, sol och son. Vilket blir kvar?'],
    '”See you soon,” betyder ”Vi ses snart”. Ordet stavas med två o.', 'Titta noga på orden i rutan. Vilket av dem betyder ”snart”?', { ...EN('Words: son – snow – soon – sun','See you ___,'), instr:'Skriv ett ord ur rutan.' }),
  V('Du tittar ut. Regnet faller. Vad skriver du om vädret?', 'It’s raining.',
    [['I’m raining.','Då är det du som regnar! Vilket ord börjar meningar om vädret?'],['It’s a rain.','Det låter som en sak. Hur säger man att det händer just nu?']],
    ['Vilket ord börjar meningar om vädret på engelska?','På svenska säger man ”Det regnar”. Vad heter ”det” här? Ordet för regna slutar på -ing.'],
    'Meningar om vädret börjar ofta med ”It’s”: ”It’s raining.”'),
  O('Ordna vykortet.', ['Bye for now,','Sara','Hello Leo,','I’m in Spain. It’s hot!'], 'CDAB',
    ['Vilken rad är hälsningen?','”Bye” säger man när man skiljs åt. Vad kommer precis före och precis efter den raden?'],
    'Hälsningen (C), meddelandet (D), avslutningen (A) och namnet på den som skriver (B).', 'Vilken rad är en hälsning? Vad betyder ”Bye for now”?'),
  N('Vilken rad berättar vad personen gör just nu?', 3,
    [[1,'Den raden berättar var personen är. Vad gör personen där?'],[2,'Den raden beskriver platsen. Vad gör personen där?']],
    ['Vad kan man göra på platsen i texten?','Leta efter ett ord som slutar på -ing.'],
    '”I’m reading a comic” betyder ”Jag läser en serietidning”. Ordet med -ing visar vad som händer just nu.', RADER('I’m at the library.','It’s warm and quiet here.','I’m reading a comic.')),
  V('Vilket svar skickar Tim?', 'Yes, I can. See you soon!',
    [['Yes, I am. I’m Tim.','Vad är frågan i slutet av meddelandet? Vilket ord börjar den med?'],['Yes, it is. It’s sunny.','Frågar Nora om vädret? Vad vill Nora att Tim ska göra?']],
    ['Vad vill Nora veta?','Frågan börjar med ”Can you”. Vilket litet ord ska då finnas i svaret?'],
    'Nora frågar ”Can you come?”, alltså ”Kan du komma?” Då passar ett svar med ”can”.', { ...EN('Hi Tim,','I’m at the park. Can you come?','Nora'), instr:'Läs meddelandet och välj svaret.' })
];

const P3 = [
  V('Adam får meddelandet men förstår inte allt. Vad behöver Adam få veta mer?', 'Var kompisen är',
    [['Hur vädret är','Titta på den andra meningen. Vad berättar den?'],['Vad kompisen gör','Titta på ordet som slutar på -ing. Vad berättar det?']],
    ['Vad betyder ”here”? Räcker det för Adam?','Gå igenom: var, väder och vad man gör. Vilken del kan Adam inte förstå?'],
    '”Here” betyder här. Men Adam ser inte platsen. Kompisen behöver skriva till exempel ”I’m at the lake”.', { ...EN('Hi Adam,','I’m here. It’s cold. I’m skating.','Alva'), ...SV, instr:'Läs meddelandet och svara på frågan.' }),
  V('Var är Lina troligen?', 'at a riding school',
    [['at a swimming pool','Vilket djur finns i vykortet? Finns det vid en pool?'],['at a train station','Hjälm och djur: vad gör Lina på platsen?']],
    ['Vad har Lina på huvudet? Vilket djur nämner Lina?','”Helmet” är hjälm och ”horse” är häst. Var behöver man båda?'],
    'Lina har hjälm och skriver om en snäll häst. Det passar bäst på en ridskola.', { ...EN('Hi Kofi,','I’m wearing a big helmet. My horse is brown and very kind. This is fun!','See you soon,','Lina'), instr:'Läs vykortet och svara på frågan.' }),
  N('En rad passar inte ihop med de andra. Vilken?', 4,
    [[1,'Det är platsen. Vilken rad kan inte hända på samma plats?'],[2,'Det kan vara så i bergen. Vilken rad säger något annat?'],[3,'Något varmt att dricka passar bra när det är kallt. Vilken rad passar sämre?']],
    ['Var är personen, och hur är vädret där?','Tänk dig platsen som en bild. Vad kan man inte göra där?'],
    'I bergen är det kallt och snöigt. Då kan man inte samtidigt bada i ett varmt hav.', RADER('I’m in the mountains.','It’s cold and snowy.','I’m drinking hot chocolate.','I’m swimming in the warm sea.')),
  V('Du ska möta Dani klockan fyra. Vad betyder meddelandet för dig?', 'Jag får vänta en timme till.',
    [['Jag ska komma tidigare.','Är fem före eller efter fyra?'],['Vi ses inte alls i dag.','Vad säger Dani efter ”See you”?']],
    ['Vad är det som är sent?','”Late” betyder sen. Vilken tid säger Dani, och vilken tid hade ni bestämt?'],
    'Tåget är sent. Dani kommer klockan fem i stället för klockan fyra, så du får vänta en timme.', { ...LJUD('Hi, Dani here! My train is late, so see you at five o’clock.'), ...SV }),
  V('Vilket meddelande berättar om plats, väder och vad man gör?', 'I’m in Wales. It’s windy. I’m flying a kite.',
    [['I’m in Wales. It’s windy. It’s very cold too.','Platsen finns med. Hur många av meningarna handlar om väder?'],['I’m in Wales. I’m happy. I’m flying a kite.','Platsen finns med, och vad personen gör. Vad är det som saknas?']],
    ['Vilka tre saker ska finnas med?','Pröva en mening i taget: är det plats, väder, något man gör eller något annat?'],
    '”In Wales” är platsen, ”windy” är vädret och ”flying a kite” är det personen gör: flyger drake.'),
  T('Skriv det som saknas. Meningen handlar om vädret och börjar med det engelska ordet för ”det”.', 'It’s', ['it is','the weather is','it’s sunny','it is sunny'],
    [['its','Du är nära! Ett tecken saknas före s. Vilket?'],['is','Det finns redan ett ord för ”är”. Vilket ord saknas före det?'],['it','Du har början. Vad betyder ”är” på engelska, och hur kan orden skrivas ihop?'],['i’m','Då är det du som är solig. Vilket ord används om vädret?']],
    ['Hur börjar man en mening om vädret på svenska?','På svenska skriver man ”Det är”. Vad heter det på engelska? Man kan skriva ihop de två orden.'],
    '”It’s” är en kort form av ”it is”. ”It’s sunny” betyder ”det är soligt”.', 'På svenska skriver man ”Det är soligt”. Vad heter ”det är” på engelska?', { ...EN('I’m at the lake. ___ sunny.'), instr:'Skriv det som saknas, på engelska.' }),
  O('Ordna vykortet. Namnet Mei står redan sist.', ['See you tomorrow,','The bus is slow, but I have a good book.','Hi Rosa,','I’m on a bus to London.'], 'CDBA',
    ['Vilken rad är hälsningen, och vilken är avslutningen?','I en rad står det ”a bus” och i en annan ”the bus”. Vilken berättar om bussen för första gången?'],
    'Hälsningen (C) kommer först. Sedan berättar Mei om ”a bus” (D) och skriver mer om ”the bus” (B). Avslutningen (A) kommer sist.', 'Var är hälsningen? Vad måste Rosa veta innan Mei skriver ”The bus is slow”?'),
  V('Vilket svar passar till Samis fråga?', 'I’m at my grandma’s house.',
    [['I’m happy and a bit tired.','Det berättar hur du mår. Vilket frågeord använder Sami?'],['It’s rainy and cold today.','Det berättar om vädret. Vilket frågeord använder Sami?']],
    ['Vad frågar Sami i slutet?','”Where” frågar efter en plats. Vilket svar berättar om en plats?'],
    'Sami frågar ”Where are you?”, alltså ”Var är du?” Svaret ska vara en plats.', { ...EN('Hi Elias,','I’m at the skate park. It’s sunny. Where are you?','Sami'), instr:'Läs meddelandet och välj svaret.' }),
  V('Du är ute och paddlar. Vädret är dåligt, men du har roligt ändå. Vad skriver du till kompisen?', 'It’s raining, but I’m having fun.',
    [['It’s sunny, and I’m having fun.','Du har roligt, det stämmer. Men hur är vädret?'],['It’s raining, and I’m very bored.','Vädret stämmer. Men vad betyder ”bored”?']],
    ['Vilka två saker ska kompisen få veta?','Kontrollera en del i taget: först vädret, sedan hur du har det.'],
    '”It’s raining” berättar om vädret och ”I’m having fun” att du har roligt. ”But” betyder men och binder ihop två saker som är olika.')
];

omrade({ arskurs:'4', amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak4-interview', spar:1, uppgift:I1[0] },
    { del:'engelska-ak4-postcard', spar:1, uppgift:P1[0] },
    { del:'engelska-ak4-interview', spar:1, uppgift:I1[7] },
    { del:'engelska-ak4-postcard', spar:2, uppgift:P2[2] },
    { del:'engelska-ak4-interview', spar:2, uppgift:I2[0] },
    { del:'engelska-ak4-postcard', spar:2, uppgift:P2[7] },
    { del:'engelska-ak4-interview', spar:3, uppgift:I3[1] },
    { del:'engelska-ak4-postcard', spar:3, uppgift:P3[4] }
  ],
  delar:{
'engelska-ak4-interview': {
  titel:'Interview a friend',
  forklaring:[
    'I en [[intervju]] ställer du frågor och lyssnar på svaren. Många frågor börjar med ett [[frågeord]]: [[what]], [[how]] eller [[where]]. Efter dem kommer ofta ”do you”: ”Where do you play?”',
    'Andra frågor börjar med ”Do you …?” Då är svaret ”Yes, I do.” eller ”No, I don’t.”',
    'Svara gärna med en hel mening. ”What’s your favourite drink?” – ”It’s apple juice.” Om din ålder säger du ”I’m” och talet: ”I’m thirteen.”',
    'Fråga tillbaka med [[and you?]] eller [[what about you?]], så fortsätter samtalet. Hörde du inte? Säg ”Can you repeat that, please?”'
  ],
  exempel:{ titel:'Exempel: Håll igång ett samtal', steg:[
    'Du frågar: ”What’s your favourite sport?” [[Favourite]] betyder favorit.',
    'Kompisen svarar med en hel mening: ”My favourite sport is judo.”',
    'Kompisen frågar tillbaka: ”What about you?”',
    'Du svarar på samma fråga: ”I like climbing.”'] },
  ord:{
    'intervju':'Ett samtal där en person frågar och en annan svarar.',
    'frågeord':'Ord som börjar en fråga, till exempel vad, hur och var.',
    'what':'Vad: What’s your name?',
    'how':'Hur: How are you?',
    'where':'Var: Where are you?',
    'and you?':'Och du?',
    'what about you?':'Och du då?',
    'favourite':'Favorit, det man tycker bäst om.'
  },
  antal:8,
  spar:{ 1:I1, 2:I2, 3:I3 },
  skriv:{ lang:'en',
    uppgift:'Hitta på en person, till exempel en pirat eller en rymdfarare. Skriv en kort intervju på engelska med två frågor och två svar. Svaren ska vara hela meningar. Börja varje rad med den som talar, till exempel ”Me:” eller ”Pirate:”.',
    checklista:['Har du skrivit två frågor och två svar?','Börjar frågorna med What, How, Where eller Do?','Slutar frågorna med frågetecken?','Är svaren hela meningar?'],
    exempel:'Me: Where do you live?\nPirate: I live …',
    modell:{
      1:'Me: What’s your name?\nPirate: My name is Captain Red.\nMe: Where do you live?\nPirate: I live on a ship.',
      2:'Me: How old are you?\nDragon: I’m three hundred years old.\nMe: What’s your favourite food?\nDragon: My favourite food is very hot soup.',
      3:'Me: Where do you live?\nAstronaut: I live in a small space station, and I can see the Earth from my window.\nMe: What do you do in the evening?\nAstronaut: I play chess with a robot, but the robot always wins.'
    }
  }
},
'engelska-ak4-postcard': {
  titel:'A short message',
  forklaring:[
    'Ett [[vykort]] eller ett kort meddelande har fyra delar: [[hälsning]], meddelande, [[avslutning]] och namn.',
    'Börja med ”Hi” och namnet på den som ska läsa. Sätt ett komma efter: ”Hi Alma,”.',
    'I meddelandet berättar du var du är, hur vädret är och vad du gör. ”I’m at the lake. It’s [[cloudy]]. I’m fishing.” Ord med -ing visar vad som händer just nu.',
    'Avsluta med till exempel [[see you soon]] eller [[bye for now]], ett komma och ditt namn på raden under.'
  ],
  exempel:{ titel:'Exempel: Skriv till en kompis från ett kafé', steg:[
    'Hälsning: ”Hi Alma,”',
    'Var är du? ”I’m at a café.”',
    'Hur är vädret, och vad gör du? ”It’s [[foggy]]. I’m drinking tea.”',
    'Avslutning och namn: ”Bye for now,” och på nästa rad ”Hugo”.'] },
  ord:{
    'vykort':'Ett kort med en bild som man skickar till någon. På engelska: postcard.',
    'hälsning':'Det du börjar med. På engelska: greeting.',
    'avslutning':'Det du skriver före ditt namn. På engelska: ending.',
    'see you soon':'Vi ses snart.',
    'bye for now':'Hej då så länge.',
    'cloudy':'Molnigt.',
    'foggy':'Dimmigt.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{ lang:'en',
    uppgift:'Skriv ett vykort på engelska från en plats. Hitta gärna på platsen. Skriv 2–4 meningar om var du är, hur vädret är och vad du gör. Ta med en hälsning och en avslutning. Hitta på namnen.',
    checklista:['Börjar vykortet med en hälsning, ett namn och ett komma?','Har du skrivit 2–4 meningar om var du är, hur vädret är och vad du gör?','Finns det en avslutning före namnet?','Står ett påhittat namn sist?'],
    exempel:'Hi Nils,\nI’m in a big forest. It’s …',
    modell:{
      1:'Hi Nils,\nI’m in a big forest. It’s rainy. I’m looking for frogs.\nSee you soon,\nTova',
      2:'Hi Amira,\nI’m on a boat with my aunt. It’s windy, but it’s warm. I’m looking at the birds.\nSee you soon,\nNour',
      3:'Hi Yasmin,\nI’m in a tree house in the jungle! It’s hot, and I can hear parrots. I’m writing this card, but a monkey wants my pen.\nBye for now,\nEdvin'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 4) === */
/* Eget område (se innehall/egna-omraden.js). Alla texter och figurer är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T: eleven skriver ett ord, ett tal eller en kort mening. fel: [[[felsvar, …], förklaring], …] */
const T = (instr, prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].some(w => norm(w) === norm(raw))); return f ? f[1] : null; }, ...mer });
const EN = { optLang:'en' };
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');
const RAD = (...stycken) => ({ figure:TEXT(null, stycken) });            // lästext utan rubrik
const RADEN = (...stycken) => ({ optLang:'en', figure:TEXT(null, stycken) });
const LJUDEN = audio => ({ audio, audioLang:'en', optLang:'en' });

const SVG = (w, h, aria, inre) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" style="max-width:${w}px"><g fill="none" stroke="currentColor" stroke-width="2">${inre}</g></svg>`;
const PRICKAR = SVG(200, 126, 'Fyra rader med prickar. Det är fem prickar i varje rad.',
  [0,1,2,3].map(r => [0,1,2,3,4].map(k => `<circle cx="${24+k*38}" cy="${18+r*30}" r="9" style="fill:var(--n-terracotta-soft)"/>`).join('')).join(''));
const NAMN = (x, y, n) => `<rect x="${x-34}" y="${y-14}" width="68" height="28" rx="8"/><text x="${x}" y="${y+5}" text-anchor="middle" stroke="none">${n}</text>`;
const SLAKT = SVG(260, 170, 'Ett släktträd. Överst står Rosa. Rosa har två barn: Ella och Adam. Ella har en dotter som heter Maja. Adam har en son som heter Noah.',
  NAMN(130,18,'Rosa')+NAMN(60,84,'Ella')+NAMN(200,84,'Adam')+NAMN(60,150,'Maja')+NAMN(200,150,'Noah')
  +'<path d="M130 32 V50 M60 70 V50 H200 V70 M60 98 V136 M200 98 V136"/>');

/* ---------- Del 1: Numbers, colours and family ---------- */
const LUCKA = 'Välj ordet som passar i luckan.';
const W1 = [
  V(LUCKA, 'Vilket ord passar?', 'aunt',
    [['uncle','Det ordet används om en man. Är en syster en man?'],['cousin','Det är barnet till någon av mammas syskon. Vem är systern själv?']],
    ['Vem är din mammas syster för dig?','På svenska heter det moster. På engelska är det samma ord för moster och faster.'],
    '”Aunt” betyder moster eller faster. ”Uncle” är morbror eller farbror, och ”cousin” är kusin.', RADEN('My mum’s sister is my ___.')),
  T('Skriv talet som saknas. Du får skriva en siffra eller ett engelskt ord.', 'Vilket tal kommer i luckan?', 'twelve', ['12'],
    [[['twenty','20'],'Det är ett större tal. Vad kommer direkt efter elva?'],[['tvelve','twelv','twelfe','tvelv'],'Rätt tal! Titta på stavningen: ordet börjar på tw och slutar på ve. Hur blir det?'],[['tolv'],'Rätt tal! Vad heter det på engelska?']],
    ['Räkna på engelska från åtta. Vad kommer efter ”eleven”?','Talet är ett dussin, alltså 6 + 6.'],
    '10, 11, 12, 13: ”ten, eleven, twelve, thirteen”.', RAD('ten, eleven, ___, thirteen')),
  V('Välj rätt färg.', 'Du blandar blå och gul målarfärg. Vilken färg får du?', 'green',
    [['purple','Den får du av blått och rött. Vad händer med blått och gult?'],['orange','Den får du av rött och gult. Vad händer med blått och gult?']],
    ['Vad får du om du blandar färgerna på ett papper?','Tänk på färgen på gräs och blad.'],
    'Blått och gult blir grönt, ”green”.', EN),
  T('Skriv en färg på engelska.', 'Vilken färg har snö? Ordet börjar på w.', 'white', [],
    [[['vit','vitt'],'Rätt färg! Vad heter den på engelska?'],[['wite','whit','whithe','wihte'],'Nästan! Efter w kommer en bokstav som inte hörs. Vilken?']],
    ['Vilken färg har ett tomt papper?','Ordet har fem bokstäver. Den andra bokstaven är h.'],
    'Snö är vit, ”white”. Bokstaven h hörs inte, men den ska vara med.'),
  V('Räkna prickarna.', 'Hur många prickar är det?', 'twenty',
    [['twelve','Det är 12. Hur många är fem prickar i fyra rader?'],['fifteen','Det är 15, alltså tre rader. Hur många rader finns det?']],
    ['Hur många rader är det, och hur många prickar har varje rad?','Räkna fem i taget. Vad heter talet på engelska?'],
    '4 · 5 = 20, och 20 heter ”twenty”.', { ...EN, figure:PRICKAR }),
  V('Välj ordet som betyder samma sak.', 'Vilket ord betyder samma sak som ”dad”?', 'father',
    [['brother','Det betyder bror. Vad betyder ”dad”?'],['grandfather','Han är pappa till en förälder. Vad betyder ”dad”?']],
    ['Vad betyder ”dad” på svenska?','”Dad” säger man ofta hemma. Vilket ord är lite mer formellt för samma person?'],
    '”Dad” och ”father” betyder båda pappa. Det är som ”mum” och ”mother” för mamma.', EN),
  V('Hitta ordet som inte hör ihop med de andra.', 'Vilket ord ska bort?', 'yellow',
    [['sister','Det betyder syster. Vad har tre av orden gemensamt?'],['uncle','Det är en person i släkten. Vad har tre av orden gemensamt?'],['mother','Det betyder mamma. Vad har tre av orden gemensamt?']],
    ['Vilka av orden är personer?','Tre av orden hör till en familj.'],
    '”Yellow” är en färg. De andra orden är personer i en familj.', EN),
  V('Lyssna och svara på frågan.', 'Vem är äldst?', 'the brother',
    [['the sister','Jämför de två talen. Vilket hör till systern?'],['the cousin','Säger rösten något om en kusin?']],
    ['Vilka två tal hör du?','Skriv talen med siffror. Vilket är störst?'],
    'Brodern är tio och systern är sju. Tio är mer än sju.', LJUDEN('My sister is seven. My brother is ten.')),
  V('Ordna talen. Börja med det minsta.', 'Vilken ordning är rätt?', 'B – C – A',
    [['B – A – C','Början stämmer. Vilket är störst: 19 eller 50?'],['C – B – A','Slutet stämmer. Vilket är minst: 8 eller 19?']],
    ['Vilka tal är det? Skriv dem med siffror.','Ord på -teen är 13 till 19. Ord på -ty är hela tiotal.'],
    '”Eight” är 8, ”nineteen” är 19 och ”fifty” är 50.', RAD('A: fifty','B: eight','C: nineteen'))
];

const W2 = [
  T('Skriv ordet som passar i luckan.', 'Rosa är farmor till den som berättar. Vilket engelskt ord saknas?', 'mother', ['mum','mom','mummy','mama','mam'],
    [[['grandmother','grandma','granny'],'Det är hon för barnet. Vad är hon för pappan?'],[['sister'],'Då är hon faster. Vad är en farmor för pappan?'],[['moter','mothr','muther','mothar'],'Nästan! Titta på mitten av ordet. Där står samma två bokstäver som i ”father” och ”brother”. Vilka är de?'],[['mamma'],'Rätt person! Vad heter det på engelska?']],
    ['Vem är din farmor för din pappa?','Du får använda det formella ordet eller det man säger hemma.'],
    'En farmor är pappas mamma: ”mother” eller ”mum”.', RAD('Grandma Rosa is my dad’s ___.')),
  V('Välj rätt stavning.', 'Hur stavas talet 40?', 'forty',
    [['fourty','I ”four” finns ett u. Finns det kvar i 40?'],['fourteen','Det är ett riktigt ord, men vilket tal är det?']],
    ['Vad slutar alla hela tiotal på, som 20, 30 och 60?','Ordet liknar ”four”, men en bokstav försvinner.'],
    '40 stavas ”forty”, utan u. Men 4 är ”four” och 14 är ”fourteen”, med u.', EN),
  T('Räkna. Skriv svaret med en siffra eller ett engelskt ord.', 'Vad blir det?', 'fifty', ['50'],
    [[['fivety','fivty','fifthy','fity'],'Rätt tal! I 5 finns bokstaven v. Vad blir den i 50?'],[['fifteen','15'],'Det talet slutar på -teen. Vilket ord är ett helt tiotal?'],[['five','5'],'Skriv talen med siffror. Är de ental eller tiotal?'],[['femtio'],'Rätt tal! Vad heter det på engelska?']],
    ['Vilka tal är ”twenty” och ”thirty”?','Skriv dem med siffror och lägg ihop.'],
    '20 + 30 = 50. Talet heter ”fifty”, med f i mitten.', RAD('twenty + thirty = ___')),
  T('Skriv en färg på engelska.', 'Vilken färg har en elefant? Ordet har fyra bokstäver och börjar på gr.', 'grey', ['gray'],
    [[['green'],'Det ordet har fem bokstäver och betyder grön. Vilken färg har elefanten?'],[['grå','grått'],'Rätt färg! Vad heter den på engelska?'],[['graj','grej'],'Nästan! Den sista bokstaven är y. Hur blir det?']],
    ['Vilken färg får du om du blandar svart och vitt?','Ordet liknar det svenska ordet i början, men slutar på y.'],
    'En elefant är grå, ”grey”. På amerikansk engelska stavas det ”gray”.'),
  V(LUCKA, 'Vilket ord passar?', 'uncle',
    [['cousin','Det är barnet till ett syskon. Vem är mammas bror själv?'],['grandfather','Han är pappa till en förälder. Vad är Ali för mamman?']],
    ['Vad är Ali för mamman, och vad blir han då för Omar?','På svenska heter det morbror.'],
    'Mammas bror är morbror. På engelska är både morbror och farbror ”uncle”.', RADEN('Omar’s mum has a brother. His name is Ali. Ali is Omar’s ___.')),
  T('Lyssna och skriv svaret. Du får skriva en siffra eller ett engelskt ord.', 'Räkna personen som pratar och alla som nämns. Hur många är de?', '4', ['four','four people','4 people'],
    [[['3','three'],'Du har räknat alla som nämns. Vem mer ska vara med?'],[['2','two'],'Så många är mammorna. Vilka mer ska räknas?']],
    ['Vilka nämner personen?','Räkna mammorna, syskonet och den som pratar.'],
    'Två mammor, en syster och personen som pratar är fyra: 2 + 1 + 1.', { audio:'I have two mums. I have one big sister, too.', audioLang:'en' }),
  V('Välj rätt tal.', 'Elias fyller 13. Vilket ord ska stå på kortet?', 'thirteen',
    [['thirty','Det är 30. Vilken ändelse har talen från 13 till 19?'],['three','Det är 3. Vad ska läggas till för att det ska bli 13?']],
    ['Är 13 ett helt tiotal?','Hela tiotal slutar på -ty. Vad slutar 14, 16 och 19 på?'],
    '13 är ”thirteen” och 30 är ”thirty”. Slutet -teen har alla tal från 13 till 19.', EN),
  V('Hitta meningen som har fel färg.', 'Vilken mening är konstig?', 'The grass is purple.',
    [['The banana is yellow.','Titta på en mogen banan. Vilken färg har den?'],['The night is black.','Hur ser det ut ute när det är mörkt?']],
    ['Se varje mening som en bild. Vilken bild blir konstig?','”Purple” betyder lila. Vad brukar vara lila?'],
    'Gräs är grönt, ”green”. ”Purple” betyder lila.', EN),
  V('Titta på släktträdet. Välj orden som passar.', 'Vad är Maja och Noah för varandra?', 'They are cousins.',
    [['They are sisters.','Har Maja och Noah samma förälder i trädet?'],['They are uncles.','Det är en vuxens syskon som är ”uncle”. Vad är barnen för varandra?']],
    ['Vad är Ella och Adam för varandra?','Ella och Adam är syskon. Vad är deras barn då?'],
    'Majas mamma och Noahs pappa är syskon. Då är Maja och Noah kusiner, ”cousins”.', { ...EN, figure:SLAKT })
];

const W3 = [
  T('Titta på släktträdet. Skriv ett engelskt ord.', 'Vad är Adam för Maja? Ordet börjar på u.', 'uncle', ['an uncle','her uncle','maja’s uncle'],
    [[['unkle','uncel','uncl','onkel'],'Rätt person! Stavningen är nästan rätt. Ordet har c i mitten och slutar på -le. Hur blir det?'],[['morbror'],'Rätt person! Vad heter det på engelska?'],[['father','dad'],'Vem är Adam pappa till? Vad är Adam för Ella?']],
    ['Vad är Adam för Ella?','Adam är bror till Majas mamma. Ordet har fem bokstäver.'],
    'Adam är Ellas bror. Då är han Majas morbror, ”uncle”.', { figure:SLAKT }),
  V('Titta på släktträdet. Bara en mening stämmer.', 'Vilken mening är rätt?', 'Rosa is Noah’s grandmother.',
    [['Ella is Noah’s grandmother.','Ella och Noahs pappa är syskon. Vad är hon då för Noah?'],['Rosa is Noah’s aunt.','Rosa är mamma till Adam. Vad är hon då för Noah?']],
    ['Vem är Noahs pappa, och vem är hans mamma?','Gå uppåt i trädet från Noah, ett steg i taget.'],
    'Rosa är mamma till Adam, och Adam är pappa till Noah. Då är Rosa Noahs farmor, ”grandmother”.', { ...EN, figure:SLAKT }),
  V('Ett av orden är felstavat.', 'Vilket ord är felstavat?', 'ninty',
    [['fifteen','Det är 15. I ”five” finns ett v. Vilken bokstav står där i 15?'],['eighty','Det är 80. ”Eight” slutar redan på t. Behövs det ett t till?'],['twelve','Det är 12. Säg talen från tio till tretton. Känner du igen ordet?']],
    ['Vilka tal är det? Skriv dem med siffror.','Jämför varje tiotal med sitt ental, som ”sixty” och ”six”. Är hela entalet kvar?'],
    '90 stavas ”ninety”. Hela ”nine” är kvar, även e. Sedan kommer -ty.', EN),
  T('Lös gåtan. Skriv svaret med siffror eller med ett engelskt ord.', 'Vilket tal är det?', '36', ['thirty-six','thirty six','thirtysix'],
    [[['46','forty-six','forty six'],'”Less than” betyder mindre än. Är talet mindre än 40?'],[['63','sixty-three','sixty three'],'Siffrorna är rätt, men vilken ska stå sist?'],[['26','twenty-six','twenty six'],'”More than” betyder mer än. Är talet mer än 30?']],
    ['Mellan vilka två tal ligger det?','”More than” är mer än och ”less than” är mindre än. ”End in” betyder slutar på.'],
    'Talet är mer än 30 och mindre än 40. Det slutar på 6. Då är det 36, ”thirty-six”.', RAD('I am more than thirty.','I am less than forty.','I end in a six.','What number am I?')),
  V('Lös gåtan om släkten.', 'Vem är flickan?', 'my cousin',
    [['my aunt','Det är en förälders syster. Är flickan det?'],['my sister','Då skulle hon vara pappas dotter. Vems dotter är hon?']],
    ['Vad är Sami för dig?','Rita ett litet släktträd. Var hamnar flickan?'],
    'Sami är pappas bror, alltså farbror, ”uncle”. Samis dotter är min kusin, ”cousin”.', RADEN('My dad has a brother.','His name is Sami.','Sami’s daughter is nine years old.','Who is she?')),
  T('Hitta mönstret. Skriv talet med siffror eller med ett engelskt ord.', 'Vilket tal kommer sedan?', 'forty-four', ['44','forty four','fortyfour'],
    [[['fourty-four','fourty four','fourtyfour'],'Rätt tal! Titta på början av ordet. Vilken bokstav ska bort?'],[['34','thirty-four','thirty four'],'Hur mycket ökar det varje gång? Är det 1?'],[['43','forty-three','forty three'],'Hur mycket ökar det varje gång? Är det 10?']],
    ['Skriv talen med siffror. Vad ser du?','Hur mycket större blir talet för varje steg?'],
    '11, 22, 33, 44: talen ökar med 11. 44 skrivs ”forty-four”, utan u i början.', RAD('eleven, twenty-two, thirty-three, ___')),
  V('Lyssna och räkna.', 'Hur gammal är den andra personen?', 'thirty-five',
    [['twenty-five','”Older” betyder äldre. Ska du lägga till eller dra ifrån?'],['fifty-three','Siffrorna är med, men vilken ska stå först?']],
    ['Vem är äldst, och hur stor är skillnaden?','Skriv det första talet med siffror. Lägg till åren.'],
    'Den första är 30 år, och den andra är fem år äldre. 30 + 5 = 35.', LJUDEN('My aunt is thirty. My uncle is five years older.')),
  V('Läs ledtrådarna och lista ut färgen.', 'Vilken färg har stövlarna?', 'orange',
    [['green','Vad står det efter ”not”?'],['yellow','En banan är gul. Vilken färg har en morot?']],
    ['Vilka färger kan du stryka?','”The same colour as” betyder samma färg som. En ”carrot” är en morot.'],
    'En morot är orange. Ordet stavas likadant på engelska och svenska.', RADEN('Maja has new boots.','They are not red or green.','They are the same colour as a carrot.')),
  T('Läs texten. Skriv en siffra eller ett engelskt ord.', 'Hur många olika ord för personer i släkten finns i texten?', '3', ['three','three words','3 words'],
    [[['4','four'],'Räkna bara personer. Vad betyder ”dog”?'],[['2','two'],'Du har hittat två. Titta en gång till i den andra meningen. Vem är med där?']],
    ['Vilka personer står i texten?','Peka på ett ord i taget. Är det en person, ett djur eller en färg?'],
    'Orden är ”aunt”, ”cousin” och ”brother”. ”Dog” är ett djur och ”brown” är en färg.', RAD('My aunt and cousin have a brown dog.','My little brother wants a dog, too.'))
];

/* ---------- Del 2: Am, is, are ---------- */
const FORM = 'Välj rätt form i luckan.';
const B1 = [
  V(FORM, 'Vad passar i luckan?', 'am',
    [['is','Det hör ihop med ”he”, ”she” och ”it”. Vilket ord står före luckan här?'],['are','Det hör ihop med ”you”, ”we” och ”they”. Vilket ord står före luckan här?']],
    ['Vem handlar meningen om?','”I” har en egen form som inget annat ord har.'],
    '”I am ten years old.” Av am, is och are passar bara ”am” till ”I”.', RADEN('I ___ ten years old.')),
  V(FORM, 'Vad passar i luckan?', 'is',
    [['are','Det passar till flera hundar. Hur många är det här?'],['am','Det används bara efter ”I”. Vem handlar meningen om?']],
    ['Är det en hund eller flera?','Byt ut ”my dog” mot ”it”. Vilken form passar då?'],
    'Det är en hund, alltså ”it”. Då blir det ”is”: ”My dog is hungry.”', RADEN('My dog ___ hungry.')),
  T('Skriv den korta formen.', 'Hur skriver du ”I am” som ett kort ord?', 'I’m', [],
    [[['im'],'Bokstäverna är rätt. Vilket tecken visar att en bokstav är borta?'],[['i’am'],'Nästan! Tecknet står där en bokstav har försvunnit. Vilken bokstav ska bort?'],[['am'],'Du behöver båda orden. Hur sätter du ihop dem?']],
    ['Vilken bokstav försvinner när orden sätts ihop?','Bokstaven a försvinner. Där sätter du en apostrof (’).'],
    '”I am” blir ”I’m”. Apostrofen visar var a har försvunnit.'),
  V(FORM, 'Vad passar i luckan?', 'are',
    [['is','Det passar till en fågel. Hur många är det här?'],['am','Det används bara efter ”I”. Vad handlar meningen om?']],
    ['Är det en fågel eller flera?','Byt ut ”the birds” mot ”they”. Vilken form passar då?'],
    'Det är flera fåglar, alltså ”they”. Då blir det ”are”.', RADEN('The birds ___ in the garden.')),
  V('Lyssna och svara på frågan.', 'Vem pratar rösten om?', 'one girl',
    [['two girls','Då skulle det vara ”they are”. Vad hör du?'],['one boy','Då skulle det vara ”he is”. Vad hör du?']],
    ['Vilket ord hör du före ”is”?','”He” är en pojke eller man. ”They” är flera. Hör du något av dem?'],
    'Du hör ”she is”. Det är en person, och det är en flicka.', LJUDEN('She is nine. She is very good with animals.')),
  V('Hitta rätt mening.', 'Vilken mening är rätt?', 'We are in the park.',
    [['We is in the park.','”Is” passar till en person eller sak. Hur många är ”we”?'],['We am in the park.','”Am” hör bara ihop med ”I”. Vad hör ihop med ”we”?']],
    ['Vad betyder ”we”: en eller flera?','”You”, ”we” och ”they” har samma form.'],
    '”We” betyder vi. Då blir det ”are”.', EN),
  T('Skriv rätt form: am, is eller are.', 'Vad saknas i meningen?', 'are', [],
    [[['is'],'Det hör ihop med ”he”, ”she” och ”it”. Vad hör ihop med ”you”?'],[['am'],'Det hör bara ihop med ”I”. Vad hör ihop med ”you”?'],[['is are','am is are'],'Välj bara ett av orden. Vilket hör ihop med ”you”?']],
    ['Vilket ord står före luckan?','”You” har samma form som ”we” och ”they”.'],
    '”You are very kind.” Av am, is och are passar bara ”are” till ”you”.', RAD('You ___ very kind.')),
  V('Ordna delarna så att det blir en fråga.', 'Vilken ordning är rätt?', 'B – C – A',
    [['C – B – A','Det blir ingen fråga. Vilket ord flyttar du fram i en fråga?'],['B – A – C','Början stämmer. Vem frågar du om? Var ska den personen stå?']],
    ['Vad börjar frågan med?','I en fråga kommer am, is eller are före personen.'],
    '”Is your brother at home?” I en fråga står ”is” först.', RAD('A: at home?','B: Is','C: your brother')),
  V('Välj ordet som passar i luckan.', 'Vilket ord passar?', 'He',
    [['They','Efter det ordet kommer ”are”. Vad står efter luckan?'],['You','Efter det ordet kommer ”are”. Vad står efter luckan?']],
    ['Vilket ord står direkt efter luckan?','”Uncle” är en man. Vilket ord använder du om en man?'],
    '”He is my uncle.” ”He” betyder han och hör ihop med ”is”.', RADEN('___ is my uncle.'))
];

const B2 = [
  V(FORM, 'Vad passar i luckan?', 'are',
    [['am','Det skulle passa om bara ”I” stod där. Hur många är det?'],['is','Det skulle passa om bara ”my sister” stod där. Hur många är det?']],
    ['Hur många personer är ”my sister and I”?','Byt ut ”my sister and I” mot ”we”. Vilken form passar då?'],
    '”My sister and I” är två personer, alltså ”we”. Då blir det ”are”.', RADEN('My sister and I ___ cold.')),
  T('Skriv den långa formen med två ord.', 'Vilka två engelska ord är ”they’re”?', 'they are', [],
    [[['they is'],'”They” är flera. Vilken form passar till flera?'],[['there are'],'Det betyder det finns. Vilket ord står före apostrofen?'],[['de är'],'Det är rätt betydelse. Hur skriver du det på engelska?']],
    ['Vilken bokstav har försvunnit där apostrofen står?','Det första ordet är ”they”. Det andra ordet slutar på re.'],
    '”They’re” är kort för ”they are”. Bokstaven a har försvunnit.'),
  V('Välj meningen som betyder samma sak.', 'Vad betyder samma sak som ”The cat is not in the box”?', 'The cat isn’t in the box.',
    [['The cat’s in the box.','Här är ’s kort för ”is”. Var är katten då?'],['The cats aren’t in the box.','Här är det nekat. Men hur många katter är det?']],
    ['Är katten i lådan eller inte?','Leta efter en kort form som betyder ”is not”.'],
    '”Isn’t” är kort för ”is not”.', EN),
  T('Skriv den korta formen som ett ord.', 'Hur skriver du ”are not” som ett kort ord?', 'aren’t', [],
    [[['arent'],'Bokstäverna är rätt. Var ska apostrofen stå?'],[['are’nt'],'Nästan! Apostrofen står där o har försvunnit. Mellan vilka bokstäver är det?'],[['isn’t'],'Det är kort för ”is not”. Vad blir det med ”are”?'],[['are not'],'Det är den långa formen. Hur sätter du ihop orden?']],
    ['Vilken bokstav försvinner i ”not”?','Skriv ihop orden. Byt o mot en apostrof (’).'],
    '”Are not” blir ”aren’t”. Apostrofen står där o har försvunnit.'),
  V(FORM, 'Vad passar i frågan?', 'Are',
    [['Is','Det passar till en kusin. Hur många är det här?'],['Am','Det hör bara ihop med ”I”. Vem handlar frågan om?']],
    ['Är det en kusin eller flera?','Byt ut ”your cousins” mot ”they”. Vilken form passar då?'],
    '”Cousins” är flera. Då blir frågan ”Are your cousins here?”', RADEN('___ your cousins here?')),
  V('Välj svaret som passar.', 'Vilket svar är rätt?', 'Yes, she is.',
    [['Yes, she are.','Personen stämmer. Vilken form hör ihop med ”she”?'],['Yes, he is.','Formen stämmer. Men vem handlar frågan om?']],
    ['Vem frågar man om?','Använd samma form i svaret som i frågan.'],
    'Frågan börjar med ”Is she”. Då svarar du ”Yes, she is.”', RADEN('Is she your grandmother?')),
  V('Lyssna och svara på frågan.', 'Var är Leo?', 'inside the house',
    [['outside in the park','Lyssna på den första meningen. Är Leo där eller inte?'],['outside in the garden','Säger rösten något om en trädgård?']],
    ['Vilka två platser nämner rösten?','”Isn’t” betyder är inte. Vilken plats kan du stryka?'],
    'Leo är inte i parken. ”He’s in his room” betyder att han är i sitt rum, alltså inne.', LJUDEN('Leo isn’t in the park. He’s in his room.')),
  V('En av meningarna är fel.', 'Vilken mening är fel?', 'My parents is in the garden.',
    [['My uncle is in the garden.','En person är ”he”. Vilken form hör ihop med ”he”?'],['My cats are in the garden.','Flera katter är ”they”. Vilken form hör ihop med ”they”?']],
    ['Handlar varje mening om en eller flera?','Byt ut personerna och djuren mot ”he” eller ”they”. Vilken mening låter fel då?'],
    '”My parents” betyder mina föräldrar. Det är flera, alltså ”they”. Rätt mening är ”My parents are in the garden.”', EN),
  T('Läs texten. Skriv en siffra eller ett engelskt ord.', 'Hur många gånger står det am, is eller are i texten?', '5', ['five','five times','5 times'],
    [[['4','four'],'Du har missat en. Titta en gång till i meningen med ”I”. Hur många finns där?'],[['3','three'],'Det finns fler. Titta på ett ord i taget. Hur många hittar du nu?'],[['6','six'],'Räkna bara am, is och are. Räknade du ett ord som liknar?']],
    ['Vilka tre små ord letar du efter?','Peka på en mening i taget. En av meningarna har två av orden.'],
    'Orden är: This is, She is, I am, Bella is, We are. Det blir fem.', RAD('This is Bella. She is a horse.','I am nine, and Bella is nine, too.','We are the same age!'))
];

const B3 = [
  T('Gör om meningen till en fråga. Använd samma ord.', 'Hur blir frågan på engelska?', 'Is she your aunt?', [],
    [[['she is your aunt'],'Orden är rätt. Vilket ord ska stå först i en fråga?'],[['are she your aunt'],'Ordningen är rätt. Vilken form hör ihop med ”she”?'],[['is your aunt she'],'Början stämmer. Vad kommer direkt efter ”is”?']],
    ['Vilka två ord byter plats i en fråga?','Flytta fram am, is eller are. Resten står kvar.'],
    '”She is” blir ”Is she”. Frågan är ”Is she your aunt?”', RAD('She is your aunt.')),
  V(FORM, 'Vad passar i luckan?', 'are',
    [['is','Det passar till ett barn, ”child”. Hur många är ”children”?'],['am','Det hör bara ihop med ”I”. Vem handlar meningen om?']],
    ['Är ”children” ett barn eller flera?','Ordet slutar inte på s, men det är ändå flera. Vilket ord kan du byta det mot: ”it” eller ”they”?'],
    '”Children” betyder barn, alltså flera. Då blir det ”are”.', RADEN('The children ___ in the tent.')),
  T('Ett ord i meningen är fel. Skriv ordet som ska stå där.', 'Vilket ord ska stå i stället för ”is”: am eller are?', 'are', [],
    [[['am'],'Det hör bara ihop med ”I”. Hur många är vid sjön?'],[['is'],'Det är ordet som är fel. Hur många är vid sjön?'],[['were','was'],'Det är dåtid. Meningen handlar om nu. Vilken form passar till flera?']],
    ['Vilka är vid sjön?','”Grandpa and his dog” är två. Vilket ord kan du byta dem mot: ”he” eller ”they”?'],
    'Grandpa och hunden är två, alltså ”they”. Då blir det ”are”.', RAD('Grandpa and his dog is at the lake.')),
  V('Välj svaret som passar.', 'Någon frågar dig: ”Are you tired?” Vad kan du svara?', 'No, I’m not.',
    [['No, you aren’t.','Vem är trött eller inte? Vad säger du om dig själv?'],['No, I aren’t.','”Aren’t” är kort för ”are not”. Vilken form hör ihop med ”I”?']],
    ['Vem handlar svaret om?','Frågan har ”you”, men i svaret pratar du om dig själv.'],
    'Du svarar om dig själv: ”No, I’m not.” Det är kort för ”I am not”.', EN),
  V('Välj meningen som betyder samma sak.', 'Vad betyder samma sak som ”He’s not here”?', 'He isn’t here.',
    [['He is here.','Vad händer med betydelsen när ”not” försvinner?'],['They aren’t here.','Det är också nekat. Men hur många handlar det om?']],
    ['Vilka två ord är ”he’s” kort för här?','Den långa formen är ”he is not”. Vilka två av orden kan också sättas ihop?'],
    '”He is not” kan kortas på två sätt: ”he’s not” eller ”he isn’t”. Båda är rätt.', EN),
  V('Byt ut ”Omar” mot ”Omar and Sara”.', 'Hur blir det då?', 'Omar and Sara are wet. They are happy.',
    [['Omar and Sara is wet. They are happy.','Den andra meningen stämmer. Vad händer i den första när det blir två?'],['Omar and Sara are wet. He is happy.','Den första meningen stämmer. Vem är glad i den andra?']],
    ['Vad ändras när en person blir två?','Kontrollera båda meningarna. Vilket ord använder du i stället för ”he” när det är två?'],
    'Två personer är ”they”. Då blir det ”are” i båda meningarna.', RADEN('Omar is wet. He is happy.')),
  V('Lyssna och svara på frågan.', 'Vad stämmer om dem som pratar?', 'They know where they are.',
    [['They are lost in the park.','Lyssna på det lilla ordet efter ”we’re”. Är de vilse?'],['They are inside the big tent.','”Behind” betyder bakom. Är de i tältet?']],
    ['Är de vilse eller inte?','”Lost” betyder vilse. Vilket ord står före ”lost”?'],
    '”We’re not lost” betyder att de inte är vilse. De är bakom det stora tältet och vet var det är.', LJUDEN('We’re not lost. We’re behind the big tent.')),
  V('Ordna delarna. Börja med vem meningen handlar om.', 'Vilken ordning är rätt?', 'C – A – B',
    [['C – B – A','Början stämmer. Vad kommer direkt efter personen?'],['B – A – C','Börja med personen. Vilken del är det?']],
    ['Vem handlar meningen om?','Efter personen kommer am, is eller are, eller deras korta former.'],
    '”My brother isn’t in his room.” Först vem, sedan ”isn’t” och till sist var.', RAD('A: isn’t','B: in his room','C: my brother')),
  V('Förklara regeln.', 'Varför står det ”are” i meningen ”You are my sister”?', '”You” har alltid ”are”.',
    [['”Sister” betyder flera.','Hur många systrar gäller det?'],['Meningen är en fråga.','Vilket ord står först i meningen? Hur börjar en fråga?']],
    ['Vilket ord bestämmer formen?','Titta på ordet precis före ”are”. Spelar det någon roll om det är en eller flera?'],
    '”You” kan betyda du eller ni. Formen är ”are” i båda fallen.')
];

omrade({ arskurs:'4', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak4-words-numbers', spar:1, uppgift:W1[0] },
    { del:'engelska-ak4-am-is-are', spar:1, uppgift:B1[1] },
    { del:'engelska-ak4-words-numbers', spar:1, uppgift:W1[8] },
    { del:'engelska-ak4-am-is-are', spar:2, uppgift:B2[0] },
    { del:'engelska-ak4-words-numbers', spar:2, uppgift:W2[1] },
    { del:'engelska-ak4-am-is-are', spar:2, uppgift:B2[2] },
    { del:'engelska-ak4-words-numbers', spar:3, uppgift:W3[4] },
    { del:'engelska-ak4-am-is-are', spar:3, uppgift:B3[0] }
  ],
  delar:{
    'engelska-ak4-words-numbers': {
      titel:'Numbers, colours and family',
      forklaring:[
        'Titta på slutet av talen. Ord på [[-teen]] är 13 till 19: thirteen, sixteen. Ord på [[-ty]] är hela tiotal: thirty, sixty. Mellan tiotal och ental skriver du ett streck: twenty-one.',
        'Tre tal liknar varandra: four (4), fourteen (14) och forty (40). Bara ”forty” har inget u.',
        'Många i familjen har två namn. ”Mother” är samma som ”mum”, och ”father” är samma som ”dad”. Familjer ser olika ut. En familj kan ha en, två eller flera vuxna.',
        'Ibland räcker ett engelskt ord där svenskan har två. En [[aunt]] är en moster eller faster. En [[uncle]] är en morbror eller farbror. Deras barn är din [[cousin]].'
      ],
      exempel:{ titel:'Exempel: Läs talet ”sixty-two”', steg:[
        'Jag delar ordet vid strecket: sixty och two.',
        '”Sixty” börjar som ”six” och slutar på -ty. Då är det ett helt tiotal: 60.',
        '”Two” är 2.',
        '60 + 2 = 62.'
      ] },
      ord:{ '-teen':'Slutet på talen 13 till 19.','-ty':'Slutet på hela tiotal, som 20, 30 och 90.','aunt':'Moster eller faster.','uncle':'Morbror eller farbror.','cousin':'Kusin. Ordet är samma för flickor och pojkar.' },
      antal:8,
      spar:{ 1:W1, 2:W2, 3:W3 }
    },
    'engelska-ak4-am-is-are': {
      titel:'Am, is, are',
      forklaring:[
        'Orden am, is och are är tre former av samma [[verb]]. Personen bestämmer formen: I am, you are, he is, she is, it is, we are, they are.',
        'Ordet ”I” har ”am”, och ”you” har ”are”. Handlar det om någon annan, ett djur eller en sak? Då blir det ”is”: Grandma is here. Handlar det om flera? Då blir det ”are”: My cousins are here.',
        'När man pratar använder man ofta [[korta former|kort form]]: I’m, you’re, he’s, she’s, it’s, we’re, they’re. En [[apostrof]] visar var en bokstav är borta.',
        'I en fråga kommer verbet först: Is she tired? Are they here? När något inte stämmer lägger du till ”not”: is not blir isn’t, och are not blir aren’t. Efter ”I” säger man I’m not.'
      ],
      exempel:{ titel:'Exempel: Vilken form passar?', steg:[
        'Meningen är: ”My two rabbits ___ white.”',
        'Vad handlar den om? ”My two rabbits”, två kaniner.',
        'Det är flera. Jag kan byta dem mot ”they”.',
        'Det heter ”they are”. Då blir det: ”My two rabbits are white.”'
      ] },
      ord:{ 'verb':'Ord som säger vad någon gör eller är, till exempel run, sleep och is.','kort form':'Två ord som skrivs ihop, till exempel I am som blir I’m.','apostrof':'Tecknet ’ som visar att en bokstav är borta.' },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{ lang:'en',
        uppgift:'Hitta på en person som har ett djur. Skriv om dem på engelska. Skriv 2–4 meningar. Berätta till exempel hur gamla de är, hur de ser ut eller var de är.',
        checklista:['Jag berättar om en påhittad person och ett djur.','Jag använder ”is” i minst en mening.','Jag använder ”are” i minst en mening, om båda två.','Jag har skrivit 2–4 meningar.'],
        exempel:'This is Sam. Sam is ten.',
        modell:{ 1:'This is Nora. Her cat is black. They are good friends.',
          2:'This is Ali. He is eleven, and his rabbit is two. They are in the garden. They aren’t cold.',
          3:'This is Ella, and this is her dog, Max. Max isn’t big, but he is very brave. They are in the park with Ella’s uncle. They’re wet, but they are happy.' } }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
