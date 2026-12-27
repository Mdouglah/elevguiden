/* ==========================================================
   ELEVGUIDEN – ENGELSKA ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (engelska åk 5) === */
/* Alla lästexter, hörtexter och figurer är egna. Personerna i dem finns inte på riktigt. */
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
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'en') });
/* BV: som V, men alternativen är A, B och C i en figur och står alltid i den ordningen */
const BV = (...a) => { const f = V(...a); return () => { const q = f(); return { ...q, options: q.options.slice().sort() }; }; };

/* ---------- Figurer: bara streck, currentColor och temats mjuka terrakotta ---------- */
const MJUK = 'style="fill:var(--n-terracotta-soft)"';
const SVG = (w, h, aria, inre) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" style="max-width:${w}px;margin-bottom:10px"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inre}</g></svg>`;
const BOKSTAV = (x, y, t, ank = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ank}" stroke="none">${t}</text>`;
/* Tre rutor bredvid varandra: A, B och C. Varje ruta är 84 × 82. */
const RUTOR = (aria, rutor) => SVG(270, 106, aria, rutor.map((r, i) => `<g transform="translate(${2 + i*91},2)"><rect width="84" height="82" rx="6" stroke-width="1.2"/>${r}${BOKSTAV(42, 99, 'ABC'[i])}</g>`).join(''));
const flytt = (x, y, inre, s = 1) => `<g transform="translate(${x},${y})${s !== 1 ? ` scale(${s})` : ''}">${inre}</g>`;
const MOLN = (x, y, s = 1) => flytt(x, y, '<path d="M-20 8 A9 9 0 0 1 -14 -8 A13 13 0 0 1 10 -10 A9 9 0 0 1 18 8 Z"/>', s);
const SOL = (x, y) => flytt(x, y, `<circle r="12" ${MJUK}/><path d="M0 -18 V-25 M0 18 V25 M-18 0 H-25 M18 0 H25 M-13 -13 L-18 -18 M13 -13 L18 -18 M-13 13 L-18 18 M13 13 L18 18"/>`);
const REGN = (x, y) => MOLN(x, y) + `<path d="M${x-12} ${y+16} l-3 10 M${x} ${y+16} l-3 10 M${x+12} ${y+16} l-3 10"/>`;
/* En vecka: rader [[aktivitet, [dagar 0–6]], …]. Fylld ring = gör det den dagen. */
const DAGNAMN = ['måndag','tisdag','onsdag','torsdag','fredag','lördag','söndag'];
const VECKA = (namn, rader) => {
  const X = i => 98 + i * 26;
  const aria = `${namn}s vecka. ` + rader.map(([a, d]) => `${a}: ${d.length === 7 ? 'fylld ring alla sju dagar' : 'fylld ring ' + andList(d.map(i => DAGNAMN[i]))}.`).join(' ');
  return SVG(270, 34 + rader.length * 30, aria,
    ['M','T','W','T','F','S','S'].map((b, i) => BOKSTAV(X(i), 18, b)).join('') +
    rader.map(([a, d], r) => BOKSTAV(4, 47 + r * 30, a, 'start') + DAGNAMN.map((_, i) => `<circle cx="${X(i)}" cy="${42 + r * 30}" r="8" ${d.includes(i) ? MJUK : 'stroke-width="1"'}/>`).join('')).join(''));
};
const ALLA = [0,1,2,3,4,5,6];

/* ---------- Del 1: In my free time ---------- */
const PRIYA = { ...TEXT('Priya’s free time',
  'I’m Priya, and I love building things. I often build towers from old boxes. Every Sunday I paint with my grandad.',
  'He is always funny, and he sometimes paints my boxes blue. I never throw a good box away. My biggest tower is taller than the door!') };
const BRADOR = { ...TEXT('Two skateboards',
  'Linnea: I skateboard every day, but I’m never fast. I often fall, and then I laugh.',
  'Ruben: I skateboard once a week. I’m always careful, so I don’t often fall. My cousin sometimes films my tricks.') };

const F1 = [
  V('Fylld ring betyder att Kofi spelar gitarr den dagen. Hur ofta spelar Kofi?', 'every day',
    [['once a week','Då skulle bara en ring vara fylld. Hur många är fyllda?'],['never','Då skulle ingen ring vara fylld. Hur många är fyllda?']],
    ['Hur många av veckans sju ringar är fyllda?','”Day” betyder dag och ”week” betyder vecka. Hur ofta händer det här?'],
    'Alla sju ringar är fyllda. Kofi spelar varje dag: ”every day”.', { figure:VECKA('Kofi', [['guitar', ALLA]]), instr:'Titta på bilden och välj det som stämmer.' }),
  T('Fylld ring betyder att Kofi bakar den dagen. Skriv ordet som saknas.', 'twice', ['two times','2 times'],
    [['once','Det betyder en gång. Hur många ringar är fyllda?'],['two','Rätt antal! Men här behövs ett ord som betyder ”två gånger”. Vilket?'],['every','Då skulle alla ringar vara fyllda. Hur många är det?']],
    ['Hur många ringar är fyllda?','Ordet betyder ”två gånger” och börjar med samma två bokstäver som talet 2 på engelska.'],
    'Två ringar är fyllda. ”Twice a week” betyder två gånger i veckan.', 'Räkna de fyllda ringarna. Vilket ord säger hur många gånger?',
    { figure:VECKA('Kofi', [['bake', [1, 5]]]) + FIG.lastext(null, ['Kofi bakes ___ a week.'], 'en') }),
  V('Linnea ritar nästan varje dag. Vilken mening stämmer?', 'Linnea often draws.',
    [['Linnea never draws.','”Never” betyder aldrig. Hur ofta ritar Linnea?'],['Linnea draws once a week.','”Once” betyder en gång. Stämmer det med nästan varje dag?']],
    ['Är nästan varje dag mycket eller lite?','Vilket av alternativen betyder att något händer många gånger?'],
    '”Often” betyder ofta. Nästan varje dag är ofta.'),
  V('Vad gör personen ibland?', 'Sjunger',
    [['Spelar trummor','Vilket ord hör du före ”play the drums”? Vad betyder det?'],['Spelar piano','Nämner rösten ett piano? Lyssna efter ordet som betyder ibland.']],
    ['Vilka två saker pratar personen om?','Lyssna efter ”sometimes”. Vilket verb kommer direkt efter?'],
    '”I sometimes sing” betyder ”jag sjunger ibland”. ”Never” betyder aldrig, så trummor spelar personen inte.', { ...LJUD('I sometimes sing with my uncle. But I never play the drums.'), ...SV }),
  V('Du vill säga att du ofta bygger modeller. Vilken mening har rätt ordning?', 'I often build models.',
    [['I build often models.','Vilket ord är verbet? Ska ”often” stå före eller efter det?'],['I models often build.','Var brukar verbet stå, före eller efter det man bygger?']],
    ['Vilket ord är verbet, alltså det man gör?','Ordet som säger hur ofta står före verbet ”build”.'],
    '”Often” står före verbet ”build”: ”I often build models.”', { instr:'Välj rätt mening.' }),
  O('Ordna orden till en mening.', ['bake','never','I','bread'], 'CBAD',
    ['Vem handlar meningen om? Det ordet kommer först.','Ordet för aldrig står före verbet. Vad är det personen aldrig gör?'],
    '”I never bake bread.” betyder ”Jag bakar aldrig bröd.” ”Never” står före verbet ”bake”.', 'Börja med den som gör något. Var ska ordet som betyder aldrig stå?'),
  T('Skriv ordet som betyder att något händer noll gånger. Det har fem bokstäver.', 'never', [],
    [['not','Det betyder ”inte” och har tre bokstäver. Vilket ord betyder ”aldrig”?'],['aldrig','Rätt betydelse! Vad heter ordet på engelska?'],['nevver','Du är nära! Ordet har bara ett v.']],
    ['Vad heter ”noll gånger” med ett enda ord på svenska?','Det engelska ordet börjar på n och slutar på r.'],
    '”I never play tennis” betyder att det händer noll gånger, alltså aldrig.', 'Vilket ord betyder ”aldrig”?', EN('I ___ play tennis. I don’t like it.')),
  N('Vem ritar mest?', 2,
    [[1,'”Sometimes” betyder ibland. Vem ritar flest dagar?'],[3,'”Twice a week” är två gånger i veckan. Ritar någon oftare än så?']],
    ['Hur många dagar i veckan ritar var och en, ungefär?','”Every” betyder varje. Vem använder det ordet?'],
    'Mira ritar ”every day”, alltså varje dag. Det är mest.', RADER('Adam: I sometimes draw.','Mira: I draw every day.','Olle: I draw twice a week.')),
  V('Vilket svar passar till frågan ”How often do you sing?”', 'Twice a week.',
    [['With my brother.','Det svarar på vem man gör det med. Vad frågar ”how often” efter?'],['In the kitchen.','Det svarar på var man gör det. Vad frågar ”how often” efter?']],
    ['Vad vill man veta med ”how often”?','”How often” betyder ”hur ofta”. Vilket svar handlar om antal gånger?'],
    '”How often” betyder hur ofta. ”Twice a week” är två gånger i veckan.')
];

const F2 = [
  V('Vad gör Priya på söndagar?', 'paints with Grandad',
    [['finds a new door','Dörren finns med på slutet. Vad jämförs den med?'],['throws old boxes away','Vilket ord står före ”throw” i texten? Vad betyder det?']],
    ['Vilket engelskt ord betyder söndag?','Leta upp dagen i texten. Vad gör Priya då, och med vem?'],
    'I texten står det: ”Every Sunday I paint with my grandad.”', { ...PRIYA, instr:'Läs texten och svara på frågan.' }),
  V('Du vill säga att hunden alltid är hungrig. Vilken mening är rätt?', 'The dog is always hungry.',
    [['The dog always hungry is.','Verbet är ”is”. Kan det stå sist på engelska?'],['Always the dog is hungry.','Ska meningen börja med ordet för alltid, eller med den det handlar om?']],
    ['Vilket ord är verbet i meningen?','Efter am, is och are kommer ordet som säger hur ofta.'],
    'Verbet är ”is”. Då står ”always” efter verbet: ”The dog is always hungry.”', { instr:'Välj rätt mening.' }),
  V('Hur ofta klättrar personen?', 'twice a week',
    [['once a week','Hur många dagar nämner rösten när det gäller klättring?'],['every day','Vilka dagar nämner rösten? Är det alla sju?']],
    ['Vilka dagar hör du tillsammans med ”climb”?','Räkna dagarna. Den sista dagen handlar om något annat.'],
    'Personen klättrar på tisdagar och torsdagar. Det är två gånger i veckan: ”twice a week”.', LJUD('I climb on Tuesdays and Thursdays. On Fridays I play the guitar.')),
  T('Elif sjunger i kör på onsdagar, men inga andra dagar. Skriv ordet som saknas.', 'once', ['one time','1 time'],
    [['one','Rätt antal! Men här behövs ordet som betyder ”en gång”. Vilket?'],['ones','Du är nära! Samma ljud, men den fjärde bokstaven är en annan.'],['twice','Det betyder två gånger. Hur många dagar sjunger Elif?']],
    ['Hur många gånger i veckan sjunger Elif?','Ordet börjar som talet 1 på engelska och har fyra bokstäver.'],
    'Bara på onsdagar är en gång i veckan: ”once a week”.', 'Räkna dagarna. Vilket ord betyder ”en gång”?', EN('Elif sings in a choir ___ a week.')),
  V('Adam spelar aldrig trummor. Vilken mening är rätt?', 'Adam never plays the drums.',
    [['Adam plays the drums never.','Betydelsen stämmer. Men var ska ”never” stå, före eller efter verbet?'],['Adam doesn’t never play the drums.','”Never” betyder redan ”inte någon gång”. Behövs det då ett ”doesn’t”?']],
    ['Hur många ord i meningen betyder ”inte”? Räcker det med ett?','”Never” står före verbet, precis som ”often”.'],
    '”Never” räcker ensamt och står före verbet: ”Adam never plays the drums.”', { instr:'Välj rätt mening.' }),
  O('Hur ofta går Mira och hunden till parken? Ordna orden till ett svar. Meningen börjar med stor bokstav.', ['a week','We go','there','twice'], 'BCDA',
    ['Vad kommer först: vem som går, eller hur ofta?','Efter ”go” kommer platsen. Sist kommer hur ofta. Vilka två rader hör ihop där?'],
    '”We go there twice a week.” betyder ”Vi går dit två gånger i veckan.” Hur ofta står här sist.', 'Börja med raden som har stor bokstav. Vart går de, och hur ofta?'),
  N('Titta på Kofis vecka. Fylld ring betyder att Kofi gör det den dagen. Vilken mening stämmer?', 3,
    [[1,'Räkna de fyllda ringarna på raden ”bake”. Är det alla?'],[2,'”Never” betyder aldrig. Finns det fyllda ringar på raden ”guitar”?']],
    ['Vilken rad i bilden handlar varje mening om?','Räkna ringarna på en rad i taget och jämför med meningen.'],
    'På raden ”draw” är två ringar fyllda. Därför stämmer ”Kofi draws twice a week.”',
    { instr:'Skriv meningens nummer.', figure:VECKA('Kofi', [['draw', [1, 5]], ['guitar', ALLA], ['bake', [6]]]) + FIG.lastext(null, ['1. Kofi bakes every day.','2. Kofi never plays the guitar.','3. Kofi draws twice a week.'], 'en') }),
  T('Titta på svaret. Vilket ord saknas i frågan?', 'often', [],
    [['much','Då frågar man efter en mängd. Vad berättar svaret?'],['many','Efter ”how many” kommer något man kan räkna. Vad berättar svaret?'],['long','Då blir svaret till exempel ”two hours”. Vad berättar svaret här?'],['ofta','Rätt betydelse! Vad heter ordet på engelska?']],
    ['Vad berättar ”every Sunday”: var, hur länge eller hur ofta?','Samma ord kan stå före verbet: ”I ___ paint.” Det betyder att något händer många gånger.'],
    '”How often do you paint?” betyder ”Hur ofta målar du?” Svaret säger hur ofta.', 'Läs svaret igen. Vad vill den andra personen veta?', EN('– How ___ do you paint?','– Every Sunday.')),
  V('Adam sjunger i bilen, men inte varje gång. Vilken mening passar?', 'Adam sometimes sings in the car.',
    [['Adam always sings in the car.','”Always” betyder alltid. Sjunger Adam varje gång?'],['Adam never sings in the car.','”Never” betyder aldrig. Händer det att Adam sjunger?']],
    ['Händer det varje gång, ibland eller aldrig?','Vilket ord ligger mellan ”alltid” och ”aldrig”?'],
    '”Sometimes” betyder ibland. Det händer, men inte varje gång.')
];

const F3 = [
  V('Vad stämmer om de två?', 'Linnea skateboards more often.',
    [['Ruben falls more often.','Vem skriver ”I often fall”?'],['They are both very fast.','Vad skriver Linnea om att vara snabb?']],
    ['Vilka ord berättar hur ofta de åker och hur ofta de ramlar?','Jämför ”every day” och ”once a week”. Vad är flest gånger?'],
    'Linnea åker varje dag och Ruben en gång i veckan. Linnea åker alltså oftare: ”more often”.', { ...BRADOR, instr:'Läs texterna och jämför.' }),
  N('I vilken mening står ett ord på fel plats?', 2,
    [[1,'Här är verbet ”is”. Var står ”often” när verbet är am, is eller are?'],[3,'Här är verbet ”juggles” (jonglerar). Står ”sometimes” före verbet?']],
    ['Vilket ord är verbet i varje mening?','Före vanliga verb, men efter am, is och are. Pröva regeln på en mening i taget.'],
    'Rätt blir ”Zaid often plays the drums.” ”Plays” är ett vanligt verb, så ”often” ska stå före.', { instr:'Skriv meningens nummer.', ...RADER('Zaid is often late.','Zaid plays often the drums.','Zaid sometimes juggles.') }),
  V('Vilken mening berättar samma sak som rösten?', 'I often paint, and I play chess once a week.',
    [['I paint every day, and I never play chess.','Räkna dagarna med målning. Är det alla sju? Och vad händer på söndagar?'],['I never paint, but I play chess twice a week.','Vilka dagar hör du tillsammans med ”paint”? Och hur många dagar är det schack?']],
    ['Hur många dagar målar personen, och hur många dagar är det schack?','Fyra dagar i veckan är många. En dag är en gång.'],
    'Fyra dagar i veckan är ofta, ”often”. Bara på söndagar är en gång i veckan, ”once a week”.', LJUD('I paint on Mondays, Tuesdays, Wednesdays and Fridays. I play chess on Sundays.')),
  O('Ordna orden till en fråga.', ['you','do','practise','How often'], 'DBAC',
    ['Vilka ord kan börja en fråga?','Efter frågeorden kommer det lilla hjälpverbet, sedan personen och sist det man gör.'],
    '”How often do you practise?” betyder ”Hur ofta övar du?” Hjälpverbet ”do” står före ”you”.', 'Vilken rad är frågeorden? Var står ”do” i en fråga?'),
  V('Någon svarar: ”Once a month.” Vilken fråga fick personen?', 'How often do you visit your aunt?',
    [['When is your aunt’s birthday party?','Då blir svaret en dag eller en tid. Vad säger ”once”?'],['How do you get to your aunt’s house?','Då blir svaret ett sätt att resa. Vad säger ”once”?']],
    ['Vad betyder ”once a month”?','”Month” betyder månad. Vilken fråga handlar om hur många gånger?'],
    '”Once a month” betyder en gång i månaden. Det svarar på hur ofta: ”how often”.'),
  T('Skriv ett ord som säger hur ofta.', 'always', [],
    [['never','Vem vinner då? Titta på hur många gånger Nils vinner.'],['often','Du är nära! Men Nils vinner noll gånger. Hur ofta vinner då den andra?'],['sometimes','Då skulle Nils också vinna ibland. Gör han det?'],['alltid','Rätt betydelse! Vad heter ordet på engelska?']],
    ['Vem vinner när Nils inte vinner?','Bara två personer spelar, och någon av dem vinner varje gång. Vilket ord betyder ”varje gång”?'],
    'Nils vinner noll gånger. Då vinner den andra varje gång: ”I always win.”', 'Hur ofta vinner den som berättar?', EN('Nils and I play a card game every Friday. One of us wins every time. Nils has zero wins, so I ___ win.')),
  V('Någon ritar på måndagar och onsdagar, men inte på lördagar och söndagar. Vad kan personen säga?', 'I draw twice a week, but never at the weekend.',
    [['I draw twice a week, and always at the weekend.','Antalet stämmer. Vad betyder ”weekend”, och ritar personen då?'],['I draw once a week, but never at the weekend.','Helgen stämmer. Hur många dagar i veckan ritar personen?']],
    ['Hur många dagar är det, och vilka dagar är det inte?','Två saker måste stämma: antalet gånger och vad som händer på helgen.'],
    'Måndag och onsdag är två gånger: ”twice a week”. Lördag och söndag är ”the weekend”, och då ritar personen aldrig.'),
  V('”Often” står på olika platser i meningarna. Varför?', 'I den ena är verbet ”am”.',
    [['Den ena är en fråga.','Hur slutar en fråga? Finns det något sådant tecken?'],['Den ena handlar om igår.','Handlar någon av meningarna om något som redan har hänt?']],
    ['Vilket ord är verbet i varje mening?','Jämför: står ”often” före eller efter verbet?'],
    'I ”I often laugh” står ”often” före verbet ”laugh”. I ”I am often tired” är verbet ”am”, och då står ”often” efter.', { ...EN('I often laugh.','I am often tired.'), ...SV }),
  V('Det regnar och du vill spela ett brädspel. Vem säger säkert ja?', 'the sister',
    [['the brother','Var är brodern alltid? Passar det ihop med ett brädspel när det regnar?'],['the cousin','Vad gör kusinen aldrig när det gäller spel?']],
    ['Vem gillar spel, och vem gör det inte?','”Never says no” betyder säger aldrig nej. Vad säger personen då?'],
    'Systern säger aldrig nej till ett brädspel. Då säger hon ja. Brodern är alltid ute, och kusinen spelar aldrig.', LJUD('My sister never says no to a board game. My brother is always outside. My cousin never plays games.'))
];

/* ---------- Del 2: Weather around the world ---------- */
const FERN = { ...TEXT('The weather on Fern Island',
  'Good morning from Fern Island! In the north, it’s cold and snowy. In the south, it’s sunny, but it’s very windy. The west is cloudy, and it’s rainy in the east.',
  'Tomorrow it will be sunny on the whole island. Don’t forget your sun hats!') };
const AROHA = { ...TEXT(null, 'Hi Ella,',
  'It’s January, and it’s summer here in New Zealand! It’s sunny today, so we’re having dinner in the garden. My brother is wearing his new sun hat.',
  'What’s the weather like in the north of Sweden?', 'Bye for now,', 'Aroha') };
const TVA = { ...TEXT('Two seasons',
  'In the north of Australia, many people talk about two seasons, not four.',
  'The wet season is from October to April. It often rains a lot. The dry season is from May to September. Then there isn’t much rain.') };

const W1 = [
  BV('Vilken bild passar till vädret?', 'B',
    [['A','Här skiner solen. Vad betyder ”cloudy”?'],['C','Här finns moln. Men vad säger rösten om regn?']],
    ['Lyssna på ordet efter ”it’s”. Vad finns på himlen?','”It isn’t raining” betyder att det inte regnar. Vilken bild är då kvar?'],
    '”Cloudy” betyder molnigt. Det regnar inte, så det är bilden med bara ett moln.',
    { ...LJUD('It’s cloudy today, but it isn’t raining.'), instr:'Lyssna och välj rätt bild.', figure:RUTOR('Tre bilder av himlen. A: en sol. B: ett moln. C: ett moln med regndroppar under.', [SOL(42,41), MOLN(42,42,1.4), REGN(42,34)]) }),
  V('Träden böjer sig och din keps flyger iväg. Vad säger du?', 'It’s windy.',
    [['It’s cloudy.','Det handlar om moln. Vad är det som tar kepsen?'],['It’s sunny.','Det handlar om solen. Vad är det som tar kepsen?']],
    ['Vad är det som får träden att böja sig?','Ordet liknar det svenska ordet ”vind”.'],
    '”Windy” betyder blåsigt. ”Wind” är vind.'),
  T('Välj ett ord i rutan och skriv det.', 'rainy', ['raining'],
    [['sunny','Behöver man ett paraply när solen skiner?'],['snowy','Det är snö. Vad använder man oftast ett paraply till?'],['windy','Vad händer med ett paraply när det blåser?']],
    ['Vad skyddar ett paraply (umbrella) mot?','”Rain” betyder regn. Vilket ord i rutan börjar likadant?'],
    'Man behöver ett paraply när det regnar. ”Rainy” betyder regnigt.', 'Välj ett av de fyra orden. När behöver man ett paraply?', { figure:FIG.lastext(null, ['sunny – rainy – snowy – windy','You need your umbrella today. It’s ___.'], 'en') }),
  V('Snön smälter och de första blommorna kommer. Vilken årstid är det?', 'spring',
    [['autumn','Då faller löven från träden. När kommer de första blommorna?'],['winter','Då kommer snön. Här smälter den. Vilken årstid kommer sedan?']],
    ['Vilken årstid kommer efter vintern?','På svenska slutar ordet på ”år”. Det engelska ordet börjar på s.'],
    '”Spring” betyder vår. Den kommer efter ”winter”.'),
  N('Vilken rapport passar till en dag på stranden?', 2,
    [[1,'”Cold” betyder kallt. Vill man bada i snö?'],[3,'Solen saknas, och ”cold” betyder kallt. Vilken dag är varm?']],
    ['Vilket väder vill de flesta ha på stranden?','Leta efter ett ord för varmt och ett ord för sol.'],
    '”Hot and sunny” betyder varmt och soligt. Det passar på stranden.', { instr:'Skriv rapportens nummer.', ...RADER('It’s cold and snowy.','It’s hot and sunny.','It’s cold and windy.') }),
  O('Ordna årstiderna. Börja med vintern.', ['autumn','spring','winter','summer'], 'CBDA',
    ['Vad heter vinter på engelska?','Efter vintern kommer våren. Vilka två årstider kommer sedan?'],
    '”Winter” (C), ”spring” (B), ”summer” (D) och ”autumn” (A): vinter, vår, sommar och höst.', 'Säg årstiderna på svenska först. Börja med vintern. Vad heter de på engelska?'),
  V('I Nya Zeeland är det sommar i januari. Vilken årstid är det då i Sverige?', 'winter',
    [['summer','Årstiderna är omvända. Vad är motsatsen till sommar?'],['spring','Tänk på Sverige i januari. Vilken årstid är det?']],
    ['Är årstiderna likadana i Sverige och Nya Zeeland?','Nya Zeeland ligger på södra halvklotet. Där är årstiderna tvärtom mot hos oss.'],
    'Årstiderna är omvända. När det är ”summer” i Nya Zeeland är det ”winter” i Sverige.'),
  V('Hur är vädret i söder?', 'Regnigt',
    [['Varmt','Det ordet hör ihop med en annan del av landet. Vilken?'],['Blåsigt','Säger rösten ”windy”? Vilka två väderord hör du?']],
    ['Vilka två delar av landet hör du?','”South” betyder söder. Vilket väderord står nära det?'],
    '”Rainy in the south” betyder regnigt i söder. I norr (”north”) är det varmt.', { ...LJUD('Here is the weather. It’s hot in the north and rainy in the south.'), ...SV }),
  V('Du ringer en kompis och vill veta om det är sol eller regn där. Vad frågar du?', 'What’s the weather like?',
    [['What’s your favourite season?','Då får du veta vilken årstid kompisen gillar mest. Vad vill du veta?'],['What do you like?','Då får du veta vad kompisen gillar. Vad vill du veta?']],
    ['Vilket engelskt ord betyder väder?','Det ordet måste finnas med i frågan.'],
    '”What’s the weather like?” betyder ”Hur är vädret?”')
];

const W2 = [
  V('Du vill flyga drake i sol och blåst i dag. Vart på ön åker du?', 'to the south',
    [['to the north','Hur är vädret i norr i dag? Läs den första delen igen.'],['to the west','Vad betyder ”cloudy”? Skiner solen där?']],
    ['Vilka två väderord letar du efter?','Leta efter ett ord som hör ihop med ”sun” och ett som hör ihop med ”wind”. Båda ska stå om samma plats.'],
    'I söder är det ”sunny, but it’s very windy”, alltså soligt och mycket blåsigt.', { ...FERN, instr:'Läs väderrapporten och svara på frågan.' }),
  T('Var på ön behöver du ett paraply i dag? Skriv vädersträcket på engelska.', 'east', ['the east','in the east','to the east'],
    [['north','I norr snöar det. Var regnar det?'],['south','I söder skiner solen. Var regnar det?'],['west','I väster är det bara molnigt. Var regnar det?'],['öst','Rätt! Vad heter det på engelska?'],['öster','Rätt! Vad heter det på engelska?']],
    ['Vilket väderord handlar om regn?','Leta upp ”rainy” i texten. Vilket vädersträck hör till?'],
    '”It’s rainy in the east” betyder att det regnar i öster.', 'Leta efter ordet för regnigt. Vilket vädersträck står bredvid?', { ...FERN, instr:'Läs väderrapporten och skriv svaret.' }),
  V('Lily bor i Nya Zeeland. Varför är det kallt där i juli?', 'It’s winter there in July.',
    [['It’s summer there in July.','Är det kallast på sommaren? Tänk på vilket halvklot Lily bor på.'],['It’s always winter there.','Har Nya Zeeland bara en årstid?']],
    ['Vilken årstid är det i Sverige i juli?','På södra halvklotet är årstiderna tvärtom. Vad blir det då hos Lily?'],
    'Nya Zeeland ligger på södra halvklotet. Där är juli en vintermånad.', EN('Lily: It’s July. It’s cold, and there is snow on the mountains.')),
  V('En kompis i USA skriver ”I love fall!” och skickar en bild på gula löv. Vad heter årstiden på brittisk engelska?', 'autumn',
    [['spring','Då är löven nya och gröna. När är de gula?'],['winter','Då har många träd tappat löven. När är de gula?']],
    ['När på året blir löven gula?','”Fall” betyder också falla. Vad är det som faller från träden den årstiden?'],
    '”Fall” är det vanliga ordet för höst i USA. I Storbritannien säger man ”autumn”.'),
  V('Vad är bäst att ta på sig i Skottland i dag?', 'a warm raincoat',
    [['a thin T-shirt','Lyssna på det första ordet om vädret. Vad betyder ”cold”?'],['a big sun hat','Säger rösten något om sol?']],
    ['Vilka väderord hör du?','”Cold” är kallt och ”rainy” är regnigt. Vad behöver man då?'],
    'Det är kallt, regnigt och blåsigt. Då passar en varm regnjacka: ”a warm raincoat”.', LJUD('It’s cold here in Scotland today. It isn’t snowy, but it’s rainy and very windy.')),
  N('På en rad passar inte plagget till vädret. Vilken?', 2,
    [[1,'”Boots” är stövlar. Passar de i snö?'],[3,'”Cap” är keps. Passar den i sol?']],
    ['Vad betyder väderordet på varje rad?','”Thick scarf” är en tjock halsduk. När vill man ha den?'],
    'När det är varmt (”hot”) behöver man ingen tjock halsduk.', RADER('It’s snowy. I need my boots.','It’s hot. I need my thick scarf.','It’s sunny. I need my cap.')),
  V('Vilket ord passar i luckan?', 'windy',
    [['wind','Det betyder vind, en sak. Här ska ordet beskriva vädret. Vilken bokstav slutar sådana ord ofta på?'],['winds','Det betyder vindar. Här ska ordet beskriva vädret. Vilken bokstav slutar sådana ord ofta på?']],
    ['Ska ordet vara en sak eller beskriva hur det är?','Jämför ”sun” och ”sunny”. Vad händer med ordet när det beskriver vädret?'],
    '”Wind” är vind och ”windy” är blåsigt. Efter ”The weather is” behövs ordet som beskriver.', EN('The weather is very ___ today.')),
  O('Ett samtal i januari. En person är i Sverige och en i Sydafrika. Ordna samtalet.', ['– Hot and sunny? Isn’t it winter there?','– It’s hot and sunny.','– No, it isn’t. January is a summer month here.','– What’s the weather like in Cape Town?'], 'DBAC',
    ['Vilken rad måste komma först?','Två rader är frågor och två är svar. Vilket svar börjar med ”No”?'],
    'Först frågan om vädret (D) och svaret (B). Sedan frågan om vintern (A) och svaret som börjar med ”No” (C).', 'Para ihop varje fråga med sitt svar. Vilken fråga handlar om vädret?'),
  V('Jämför vädret. Vilken mening stämmer?', 'It’s colder in Sweden than in Ireland.',
    [['It’s colder in Ireland than in Sweden.','Vilken temperatur är under noll? Vilket land hör den till?'],['It’s warmer in Sweden than in Ireland.','”Warmer” betyder varmare. Vilket land har den högsta temperaturen?']],
    ['Vilket land har minusgrader?','”Colder than” betyder kallare än, och ”warmer than” betyder varmare än.'],
    'I Sverige är det −5 °C och på Irland 8 °C. Det är alltså kallare i Sverige.', { ...TEXT('The weather today','Sweden: −5 °C, snowy','Ireland: 8 °C, rainy') })
];

const W3 = [
  V('Vilket svar från Ella passar bäst?', 'It’s winter here, so it’s cold and snowy.',
    [['It’s summer here, so it’s hot and sunny.','Vilken månad är det i mejlet? Vilken årstid är det då i Sverige?'],['It’s summer here, but it’s cold and snowy.','Vädret kan stämma. Men vilken årstid är det i Sverige den månaden?']],
    ['I vilken månad skriver Aroha?','Aroha har sommar. Vilken årstid har då Ella, som bor i Sverige?'],
    'Det är januari. Då är det sommar i Nya Zeeland men vinter i Sverige.', { ...AROHA, instr:'Läs mejlet och välj svaret.' }),
  N('Vilken mening om Nya Zeeland stämmer inte?', 3,
    [[1,'I augusti är det sommar i Sverige. Vad är det då i Nya Zeeland?'],[2,'Vad kommer efter vintern? Är årstidernas ordning en annan där?']],
    ['Vilka månader är det sommar i Sverige? Vad är det då i Nya Zeeland?','Månaderna är omvända, men årstiderna kommer i samma ordning.'],
    'I december är det sommar i Nya Zeeland. Därför stämmer inte ”December is a winter month”.', { instr:'Skriv meningens nummer.', ...RADER('August is a winter month.','Spring comes after winter.','December is a winter month.') }),
  T('I april är det vår i Sverige. Vilken årstid är det då i Nya Zeeland? Skriv ordet på engelska.', 'autumn', ['fall','the autumn','the fall'],
    [['spring','Så är det i Sverige. Vad är motsatt årstid?'],['summer','Sommaren är där i december till februari. Vad kommer sedan?'],['winter','Vintern är där i juni till augusti. Vad kommer före den?'],['höst','Rätt årstid! Vad heter den på engelska?']],
    ['Vilken årstid ligger mitt emot våren på året?','Årstiderna är omvända. Då är löven gula på många träd.'],
    'Vår och höst byter plats. I april är det ”autumn” i Nya Zeeland. På amerikansk engelska heter det ”fall”.', 'Tänk ett halvt år framåt från april. Vilken årstid är det då i Sverige?', { instr:'Skriv ett ord på engelska.' }),
  V('Vad är den stora skillnaden mellan de två årstiderna?', 'the rain',
    [['the snow','Står det något om snö i texten?'],['the wind','Står det något om vind i texten?']],
    ['Vad betyder ”wet” och ”dry”?','”Wet” är blöt och ”dry” är torr. Vad gör att det blir blött?'],
    'Under ”the wet season” regnar det ofta mycket. Under ”the dry season” regnar det inte så mycket.', { ...TVA, instr:'Läs texten och svara på frågan.' }),
  V('Du vill vandra i norra Australien och slippa mycket regn. När passar det bäst att resa?', 'in July',
    [['in January','Vilken av årstiderna är det i januari? Räkna månaderna från oktober.'],['in March','Vilken av årstiderna är det i mars? Räkna månaderna från oktober.']],
    ['Vilken årstid har minst regn?','”The dry season” är den torra tiden. Vilka månader är det?'],
    'Den torra tiden är från maj till september. Juli ligger mitt i den.', { ...TVA, instr:'Läs texten och svara på frågan.' }),
  V('Vem av dem har vinter nu?', 'Kiri, in New Zealand',
    [['Jack, in Canada','Kanada ligger på norra halvklotet, precis som Sverige. Vilken årstid är det här i juli?'],['Both Jack and Kiri','Ligger Kanada och Nya Zeeland på samma halvklot?']],
    ['Vilken månad säger rösten?','Kanada ligger på norra halvklotet och Nya Zeeland på södra. Vem har samma årstid som Sverige?'],
    'I juli är det sommar i Kanada men vinter i Nya Zeeland.', LJUD('It’s July. Jack is at home in Canada. Kiri is at home in New Zealand.')),
  O('Ordna väderrapporten.', ['It’s cloudy this morning.','Good morning! Here is the weather.','That’s all from me. Goodbye!','This afternoon the clouds will go away, and it will be sunny.'], 'BADC',
    ['Hur börjar en väderrapport, och hur slutar den?','”Morning” kommer före ”afternoon” på en dag.'],
    'Först hälsningen (B), sedan morgonen (A), eftermiddagen (D) och sist hejdå (C).', 'Vilken rad är en hälsning, och vilken är ett hejdå? Ordna sedan dagen.'),
  V('Någon skriver bara: ”It’s December.” Vad mer behöver du veta för att veta vilken årstid personen har?', 'the country',
    [['the time','Hjälper klockslaget dig att veta om det är sommar eller vinter?'],['the weekday','Är det olika årstid på en måndag och en fredag?']],
    ['Är det samma årstid i december i hela världen?','Jämför Sverige och Nya Zeeland i december. Vad är det som skiljer?'],
    'I december är det vinter i Sverige men sommar i Nya Zeeland. Du behöver alltså veta landet: ”the country”.'),
  V('Solen skiner, men du vill ändå ha vantar. Vilken mening förklarar varför?', 'It’s sunny, but it’s very cold.',
    [['It’s sunny, so it’s very hot.','Behöver man vantar när det är ”hot”?'],['It’s cloudy, but it’s quite warm.','Skiner solen då? Och vad betyder ”warm”?']],
    ['Vad måste meningen säga om solen, och vad om temperaturen?','”But” betyder men. Det passar när något är annorlunda än man tror.'],
    '”But” visar att något är oväntat: solen skiner, men det är mycket kallt.')
];

omrade({ arskurs:'5', amne:'engelska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'engelska-ak5-free-time', spar:1, uppgift:F1[0] },
    { del:'engelska-ak5-weather-seasons', spar:1, uppgift:W1[1] },
    { del:'engelska-ak5-free-time', spar:1, uppgift:F1[4] },
    { del:'engelska-ak5-weather-seasons', spar:2, uppgift:W2[4] },
    { del:'engelska-ak5-free-time', spar:2, uppgift:F2[1] },
    { del:'engelska-ak5-weather-seasons', spar:2, uppgift:W2[2] },
    { del:'engelska-ak5-free-time', spar:3, uppgift:F3[1] },
    { del:'engelska-ak5-weather-seasons', spar:3, uppgift:W3[0] }
  ],
  delar:{
'engelska-ak5-free-time': {
  titel:'In my free time',
  forklaring:[
    '[[Free time]] är tiden när du själv får välja vad du gör. Fyra ord berättar hur ofta: [[always]], [[often]], [[sometimes]] och [[never]].',
    'Orden står före verbet: ”I often draw.” Men efter am, is och are: ”I am often tired.” ”Never” betyder redan ”inte någon gång”, så du behöver inget ”don’t”.',
    'Du kan också säga hur många gånger: [[every day]], [[once a week]] eller [[twice a week]]. De passar bra sist i meningen: ”I paint twice a week.”',
    'Så frågar du: ”[[How often]] do you paint?” Alla har olika fritid, och du får gärna hitta på en person.'
  ],
  exempel:{ titel:'Exempel: Berätta hur ofta', steg:[
    'Vad gör personen? ”I juggle.” Det betyder att jag jonglerar.',
    'Hur ofta? Ibland. Sätt ordet före verbet: ”I sometimes juggle.”',
    'Med ”am” står ordet efter: ”I am never bored.” Det betyder att jag aldrig har tråkigt.',
    'Säg antalet sist: ”I juggle once a week.”'] },
  ord:{
    'free time':'Fritid.',
    'always':'Alltid, varje gång.',
    'often':'Ofta, många gånger.',
    'sometimes':'Ibland, men inte varje gång.',
    'never':'Aldrig, noll gånger.',
    'every day':'Varje dag.',
    'once a week':'En gång i veckan.',
    'twice a week':'Två gånger i veckan.',
    'how often':'Hur ofta.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{ lang:'en',
    uppgift:'Skriv 4–6 meningar på engelska om en påhittad persons fritid. Det kan också vara ett djur eller en robot. Skriv ”I”, som om det är du. Berätta vad du gör och hur ofta.',
    checklista:['Har du skrivit 4–6 meningar?','Har du med minst två av orden always, often, sometimes och never?','Har du med ”every day”, ”once a week” eller ”twice a week”?','Står always, often, sometimes och never före verbet, men efter am, is och are?'],
    exempel:'I’m a robot. I often …',
    modell:{
      1:'I’m a robot. I often draw. I sometimes sing. I never sleep. I paint every day.',
      2:'I’m a spy, and I have a lot of free time. I often read old maps. I sometimes bake bread with my aunt. I’m never bored. Twice a week, I play cards with my neighbour.',
      3:'I’m a dragon, and I’m always warm. I fly every day, but I never fly in the rain. Once a week, I have tea with a friendly knight. We often play board games, and the knight sometimes wins. I don’t like losing, but I’m never angry.'
    }
  }
},
'engelska-ak5-weather-seasons': {
  titel:'Weather around the world',
  forklaring:[
    'Så berättar du om vädret: ”It’s” och ett väderord. [[sunny]], [[cloudy]], [[rainy]], [[snowy]], [[windy]], [[hot]] och [[cold]]. Vill du fråga säger du ”[[What’s the weather like?]]”',
    'Året har fyra [[årstider|seasons]] i Sverige: [[spring]], [[summer]], [[autumn]] och [[winter]]. I USA säger man oftast [[fall]] i stället för ”autumn”.',
    'På [[södra halvklotet]] är årstiderna omvända. I Nya Zeeland är det sommar i december, januari och februari. Då är det vinter i Sverige.',
    'När du jämför två platser kan du använda ”but” eller ”colder than”: ”It’s snowy in Sweden, but it’s sunny in New Zealand.”'
  ],
  exempel:{ titel:'Exempel: Jämför två platser i juli', steg:[
    'Var är du? ”I’m in Sweden. It’s summer.”',
    'Hur är vädret? ”It’s warm and cloudy.”',
    'Vad är annorlunda där? Nya Zeeland ligger på södra halvklotet: ”It’s winter in New Zealand.”',
    'Sätt ihop med ”but”: ”It’s summer in Sweden, but it’s winter in New Zealand.”'] },
  ord:{
    'sunny':'Soligt.',
    'cloudy':'Molnigt.',
    'rainy':'Regnigt.',
    'snowy':'Snöigt.',
    'windy':'Blåsigt.',
    'hot':'Mycket varmt.',
    'cold':'Kallt.',
    'what’s the weather like?':'Hur är vädret?',
    'seasons':'Årstider heter seasons på engelska.',
    'spring':'Vår.',
    'summer':'Sommar.',
    'autumn':'Höst.',
    'winter':'Vinter.',
    'fall':'Höst på amerikansk engelska.',
    'södra halvklotet':'Den halva av jorden som ligger söder om ekvatorn, till exempel Nya Zeeland och Sydafrika.'
  },
  antal:8,
  spar:{ 1:W1, 2:W2, 3:W3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en väderrapport på engelska för två platser, 4–6 meningar. Hitta på platserna, till exempel två öar. Berätta hur vädret är på båda och vad man behöver ha på sig eller ta med sig.',
    checklista:['Har du skrivit 4–6 meningar?','Har du med minst tre väderord, till exempel sunny, windy eller cold?','Finns det väder från två platser?','Har du skrivit vad man behöver ha på sig eller ta med sig?'],
    exempel:'Good morning! On Cat Island, it’s …',
    modell:{
      1:'Good morning! It’s sunny and hot on Cat Island. It’s cold on Dog Island. It’s snowy, too. You need warm boots there.',
      2:'Hello! Here is the weather for today. On Banana Island, it’s sunny and very hot, so you need a sun hat. On Button Island, it’s rainy and windy. Take your raincoat! Have a nice day!',
      3:'Good morning from the Two Towns! In Up Town, it’s snowy, and it’s colder than yesterday. You need gloves and a thick scarf. In Down Town, it’s spring, and the weather is warm and cloudy. It’s sometimes windy there, so hold on to your hat! Goodbye, and see you tomorrow.'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (engelska åk 5) === */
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
const RAD = (...stycken) => ({ figure:TEXT(null, stycken) });

/* ---------- Figur: tre klubbhus med dörrar och fönster ---------- */
const DORR = x => `<rect x="${x}" y="54" width="13" height="26" style="fill:var(--n-terracotta-soft)"/>`;
const FONSTER = (x, y) => `<rect x="${x}" y="${y}" width="12" height="12"/>`;
const HUS = (i, inre) => `<g transform="translate(${2 + i*91},2)"><path d="M6 32 L42 6 L78 32 M12 28 V80 H72 V28"/>${inre}<text x="42" y="99" text-anchor="middle" stroke="none">${'ABC'[i]}</text></g>`;
const KLUBBHUS = `<svg viewBox="0 0 270 106" role="img" aria-label="Tre hus. Hus A har en dörr och två fönster. Hus B har två dörrar och tre fönster. Hus C har en dörr och tre fönster." style="max-width:270px;margin-bottom:10px"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${
  HUS(0, DORR(35) + FONSTER(18,36) + FONSTER(54,36))}${
  HUS(1, DORR(19) + DORR(52) + FONSTER(17,36) + FONSTER(36,36) + FONSTER(55,36))}${
  HUS(2, DORR(35) + FONSTER(17,36) + FONSTER(36,36) + FONSTER(55,36))}</g></svg>`;

/* ---------- Del 1: What does it mean? (engelska-ak5-guess-from-context) ---------- */
const GI = 'Läs texten. Gissa ordet med hjälp av ledtrådarna i texten.';
const SO = 'Läs texten och leta efter ordet. Skriv ett engelskt ord.';

const BRUNO = { figure:TEXT('Bruno’s paw', ['Bruno is a big brown dog. Today he is limping. He only walks on three legs, because one paw hurts.',
  'Omar looks at the paw. He finds a tiny stone between the toes. It is as small as a grain of rice. Omar takes it out.','Now Bruno is happy. He wags his tail from side to side.']) };
const NATT = { figure:TEXT('A noise at night', ['It is late. Drip, drip, drip! Elsa can’t sleep. She goes to the kitchen. Someone forgot to turn off the tap. Water is coming out of it.',
  'Elsa turns it off. Now the kitchen is silent. She can’t hear a thing.','Elsa yawns. She opens her mouth very wide, because she is so tired. Then she goes back to bed.']) };
const FALT = { figure:TEXT('The nature club', ['The nature club is in a field. Ines finds a hole in the ground. It is a burrow. A family of rabbits lives in it.',
  'The rabbits are out in the sun. They are nibbling the grass. They take many small bites, very quickly.','Then a dog barks. The rabbits scurry home. After two seconds the field is empty.']) };
const MASKIN = { figure:TEXT('Liam’s machine', ['Liam has made a machine that feeds his hens. He used a wheel, some string and a box of seeds.',
  'On Monday the machine works. On Tuesday the string snaps. Now Liam has two short pieces, and the box falls down.','The seeds are scattered in the garden. Some are under the bench, some are by the gate and some are on the path.',
  'The greedy hens eat every seed. They always want more!']) };
const VAGG = { figure:TEXT('The climbing club', ['At first Sami was reluctant to climb the wall. He looked up, shook his head and took two steps back.',
  '“You don’t have to,” said his coach. “But I can hold the rope.”','Sami took a deep breath and started. Ten minutes later he was at the top. He had a big grin on his face. “That was fun!” he shouted. “Can I do it again?”']) };
const KRAKOR = { figure:TEXT('Hiba’s idea', ['The crows love Grandpa’s garden. They land on the bushes and gobble up his berries. After one minute there are no berries left on the first bush.',
  'So Hiba makes a scarecrow. It has an old coat, a hat and two long arms. When it is windy, the arms flap up and down like wings.','The crows look at it. Then they fly away. Now Grandpa can pick the other berries.']) };

const G1 = [
  V(GI, 'Vad gör Bruno när han är ”limping”?', 'haltar',
    [['springer','Hur många ben går Bruno på? Kan han springa fort då?'],['sover','Bruno går på tre ben. Gör man det när man sover?']],
    ['Vad är det med Brunos tass?','”Hurts” betyder gör ont. Hur går en hund som har ont i en tass?'],
    'Bruno går på tre ben, för att en tass gör ont. Då haltar han. ”Limping” betyder haltar.', BRUNO),
  V('Läs texten. Välj den ledtråd som hjälper mest.', 'Vilka ord hjälper dig att förstå ”tiny”?', 'as small as a grain of rice',
    [['a big brown dog','De orden beskriver Bruno. Vad beskriver ”tiny”?'],['from side to side','De orden handlar om svansen. Vad beskriver ”tiny”?']],
    ['Vad är det som är ”tiny” i texten?','Leta i meningen efter. Där jämförs stenen med något.'],
    'Stenen är lika liten som ett riskorn. ”Tiny” betyder alltså jätteliten.', { ...EN, ...BRUNO }),
  V(GI, 'Vad gör Bruno med svansen när han ”wags” den?', 'viftar med den',
    [['biter i den','Hur rör sig svansen? Titta på slutet av meningen.'],['gömmer den','Hur känner sig Bruno nu? Vad gör en glad hund?']],
    ['Hur känner sig Bruno i slutet?','”From side to side” betyder från sida till sida.'],
    'Bruno är glad, och svansen går från sida till sida. Han viftar på svansen.', BRUNO),
  V(GI, 'Vad är ”the tap”?', 'kranen',
    [['lampan','Vad kommer det ut ur saken?'],['dörren','Man kan stänga en dörr. Men vad kommer det ut ur saken?']],
    ['Vad är det som låter i köket?','”Water is coming out of it.” Vad i ett kök kan det komma vatten ur?'],
    'Någon har glömt att stänga av den, och det kommer vatten ur den. Det är kranen.', NATT),
  T(SO, 'Vilket ord betyder tyst?', 'silent', ['is silent'],
    [[['late'],'Det betyder sent. Vad händer när Elsa har stängt av vattnet?'],[['tired'],'Det betyder trött. Hur är det i köket när droppandet slutar?'],[['hear'],'Det är en bra ledtråd! Titta i meningen före.']],
    ['När blir det tyst i köket?','Leta efter meningen om att Elsa inte hör någonting. Ordet står strax före.'],
    '”She can’t hear a thing” betyder att hon inte hör någonting. Då är köket ”silent”, tyst.', NATT),
  V(GI, 'Vad gör Elsa när hon ”yawns”?', 'gäspar',
    [['ropar','Man öppnar munnen då också. Men varför öppnar Elsa munnen?'],['äter','Står det något om mat? Varför öppnar Elsa munnen?']],
    ['Vad gör Elsa med munnen?','”Tired” betyder trött. Vad gör munnen när man är trött?'],
    'Elsa öppnar munnen stort för att hon är trött. Då gäspar hon.', NATT),
  V('Läs skylten. Gissa ordet med hjälp av ledtrådarna.', 'Vad är ”the lid”?', 'locket',
    [['nyckeln','Lådan ska vara stängd. Lägger man en nyckel ovanpå för att stänga den?'],['spindeln','Spindeln heter något annat på engelska. Vilket ord är det?']],
    ['Vad ska spindeln inte kunna göra?','”Get out” betyder komma ut. Vad lägger man på en låda för att stänga den?'],
    'Man ska lägga tillbaka ”the lid” på lådan, så att spindeln inte kommer ut. Det är locket.', RAD('There is a big spider in this box.','Always put the lid back on. We don’t want the spider to get out!')),
  V('Lyssna och gissa ordet.', 'Vad är ”a beak” på en fågel?', 'näbb',
    [['vinge','Vad lägger mamman i den?'],['fot','Den kan öppnas. Kan en fot göra det?']],
    ['Vad vill den lilla fågeln ha?','En ”worm” är en mask. Var lägger mamman masken?'],
    'Den lilla fågeln öppnar sin ”beak”, och mamman lägger mat i den. Det är näbben.', LJUD('The baby bird is hungry. It opens its beak. Its mother puts a worm in it.')),
  V('Pröva gissningarna. En av dem passar i alla meningarna.', 'Vad är ”a bucket”?', 'hink',
    [['sjö','Den kan vara full av vatten. Kan man bära den?'],['filt','Den kan man bära. Kan den vara full av vatten?']],
    ['Vad finns det i saken?','”Carries” betyder bär. Sätt in din gissning i varje mening.'],
    'Den är full av vatten, och Maja kan bära den. Då passar hink.', RAD('The bucket is full of water. Maja carries it to the horse.','The horse puts its nose in it and drinks.'))
];

const G2 = [
  V(GI, 'Vad är ”a burrow”?', 'ett djurs hem i marken',
    [['en hög med gräs på fältet','Vad hittar Ines i marken?'],['en koja som någon har byggt','Vilka bor där? Var någonstans är det?']],
    ['Vad hittar Ines?','”A hole in the ground” är ett hål i marken. Vad använder kaninerna det till?'],
    'Ines hittar ett hål i marken, och där bor kaninerna. ”A burrow” är ett djurs hem i marken.', FALT),
  V(GI, 'Vad gör kaninerna när de är ”nibbling the grass”?', 'knaprar på gräset',
    [['hoppar i gräset','Vad säger meningen efter? Vad är ”bites”?'],['gömmer sig i gräset','Texten säger att de är ute i solen. Vad gör de med gräset?']],
    ['Vad gör kaninerna med munnen?','”Small bites” betyder små bett.'],
    'De tar många små, snabba bett av gräset. De knaprar på det.', FALT),
  V('Läs texten. Välj det engelska ord som betyder nästan samma sak.', 'Vilket ord kan stå i stället för ”scurry”?', 'run',
    [['walk','Hur lång tid tar det för kaninerna att komma hem?'],['look','Fältet blir tomt. Räcker det att titta då?']],
    ['Varför vill kaninerna hem?','Det går två sekunder. Sedan är fältet tomt. Hur rör de sig?'],
    'Hunden skäller, och efter två sekunder är alla kaniner borta. De springer. ”Scurry” betyder att springa med små, snabba steg.', { ...EN, ...FALT }),
  V(GI, 'Vad händer med snöret när det ”snaps”?', 'Det går av.',
    [['Det blir vått.','Står det något om vatten? Hur ser snöret ut efteråt?'],['Det blir längre.','Hur långa är bitarna efteråt?']],
    ['Hur många bitar har Liam efteråt?','”Two short pieces” betyder två korta bitar.'],
    'Först var det ett snöre, och sedan är det två korta bitar. Snöret har gått av.', MASKIN),
  V(GI, 'Hur ligger fröna när de är ”scattered”?', 'lite här och där',
    [['i en stor hög','På hur många ställen ligger fröna?'],['kvar i lådan','Vad hände med lådan? Var är fröna nu?']],
    ['Var ligger fröna?','Texten nämner bänken, grinden och stigen. Är det samma ställe?'],
    'Några frön ligger under bänken, några vid grinden och några på stigen. De är utspridda.', MASKIN),
  T(SO, 'Vilket ord säger att hönsen aldrig får nog av mat?', 'greedy', ['the greedy hens','greedy hens'],
    [[['hens'],'Det betyder höns. Vilket ord beskriver hönsen?'],[['more','even more'],'Det betyder mer. Det är en ledtråd! Vilket ord beskriver hönsen?'],[['hungry'],'Det passar bra, men ordet står inte i texten. Vilket ord står före ”hens”?']],
    ['Var i texten äter hönsen?','Leta efter ett ord som beskriver hönsen. Var brukar ett sådant ord stå?'],
    '”Greedy” betyder glupsk eller girig. Hönsen äter alla frön och vill ändå ha mer.', MASKIN),
  V('Läs skylten vid hissen. Gissa vad orden betyder.', 'Vad betyder ”out of order”?', 'trasig',
    [['gratis','Hissen går varken upp eller ner. Vad är det för fel?'],['snabb','Varför ska man ta trappan?']],
    ['Vad kan hissen inte göra i dag?','”Stairs” är en trappa. Varför måste man gå i den?'],
    'Hissen går varken upp eller ner, så man måste ta trappan. Den är trasig.', RAD('LIFT OUT OF ORDER','It doesn’t go up or down today. Please use the stairs.')),
  V('Lyssna och gissa ordet.', 'Vad är ”spare socks”?', 'strumpor i reserv',
    [['strumpor av ull','Säger rösten vad de är gjorda av? När behöver du dem?'],['blöta strumpor','Vilka strumpor kan bli blöta?']],
    ['Hur många par ska du ha med dig?','När ska du använda det andra paret?'],
    'Du tar med ett par till, om det första paret blir blött. ”Spare” betyder reserv.', LJUD('Bring spare socks to the camp. If your socks get wet, you can put on the other pair.')),
  V('Du kan inte ordet ”broom”. Välj den mening som hjälper mest.', 'Vilken mening visar bäst vad ”a broom” är?', 'I clean the floor with a broom.',
    [['There is a broom in the hall, by the door.','Du får veta var den är. Får du veta vad man gör med den?'],['My broom is old and green.','Du får veta hur den ser ut. Får du veta vad man gör med den?']],
    ['Vad vill du veta om saken?','Leta efter meningen som berättar vad man gör med saken.'],
    'Man gör rent golvet med den. ”A broom” är en kvast.', EN)
];

const G3 = [
  V(GI, 'Vad betyder det att Sami var ”reluctant”?', 'Han ville helst inte.',
    [['Han hade bråttom.','Vad gör Sami med huvudet och fötterna?'],['Han kunde det redan.','Vad säger tränaren? Behöver man säga så till någon som redan kan?']],
    ['Vad visar kroppen: vill Sami klättra?','”Shook his head” är att skaka på huvudet. ”Two steps back” är två steg bakåt.'],
    'Sami skakar på huvudet och backar. Tränaren säger att han inte måste. Han ville helst inte.', VAGG),
  V('Ibland liknar ett engelskt ord ett svenskt ord. Läs texten och pröva.', '”Grin” liknar det svenska ordet ”grina”. Vad är ”a grin” i texten?', 'ett brett leende',
    [['tårar på kinderna','Så tänker man om man går på det svenska ordet. Hur känner sig Sami på toppen?'],['en sur min','Vad ropar Sami? Låter det surt?']],
    ['Hur känner sig Sami på toppen?','Sätt in din gissning i texten. Passar den med ”That was fun!”?'],
    'Sami tycker att det var kul och vill göra det igen. ”A grin” är ett brett leende. På svenska betyder ”grina” ofta gråta. Kontrollera därför alltid med texten.', VAGG),
  V('Läs texten. Använd sedan ordet på nya personer.', 'Vem är ”reluctant” att bada?', 'Ella: “Maybe tomorrow. It looks cold.”',
    [['Noah: “Wait for me! I’m coming in!”','Vill Noah bada? Jämför med Sami i början av texten.'],['Lina: “I swim here every day. I love it.”','Vad tycker Lina om att bada? Jämför med Sami i början.']],
    ['Hur kände sig Sami innan han började klättra?','Leta efter personen som inte riktigt vill.'],
    'Ella vill helst vänta. Hon känner som Sami kände innan han klättrade.', { ...EN, ...VAGG }),
  V(GI, 'Hur äter kråkorna när de ”gobble up” bären?', 'fort och mycket',
    [['långsamt och lite','Hur många bär finns kvar på busken? Hur lång tid tog det?'],['tyst och försiktigt','Står det något om ljud? Hur lång tid tog det?']],
    ['Hur lång tid tar det?','”No berries left” betyder att inga bär är kvar.'],
    'Efter en minut är alla bär på den första busken borta. Kråkorna äter alltså fort och mycket. De slukar bären.', KRAKOR),
  V('Läs texten. Dela ordet i två delar: scare + crow.', 'Vad är ”a scarecrow”?', 'en figur som skrämmer fåglar',
    [['ett litet hus där fåglar bor','Vad gör fåglarna när de ser den?'],['en kråka med hatt och rock','Vem gör den, och varför?']],
    ['Vilket djur finns i den andra delen av ordet?','”Scared” betyder rädd. Vad händer när djuren har tittat på den?'],
    '”Scare” är att skrämma och ”crow” är kråka. Den skrämmer fåglarna, så att de flyger bort. På svenska: en fågelskrämma.', KRAKOR),
  T(SO, 'Vilket ord säger hur armarna rör sig när det blåser?', 'flap', ['flap up and down','they flap'],
    [[['fly','fly away'],'Det gör kråkorna. Vad gör armarna?'],[['up and down','up','down'],'Det är en bra ledtråd! Vilket ord står före?'],[['wings','like wings'],'Det betyder vingar. Vad gör vingar och armar här?'],[['windy'],'Det betyder blåsigt. Vad gör armarna då?']],
    ['Vad jämförs armarna med?','Du söker ett verb, alltså något som armarna gör.'],
    '”The arms flap up and down like wings.” ”Flap” är att slå upp och ner, som vingar gör.', KRAKOR),
  V('Läs texten. Kontrollera gissningen.', 'Noah gissar att ”scruffy” betyder ny. Vad visar bäst att gissningen inte stämmer?', 'It has two holes in it.',
    [['It was a present.','En present kan vara ny. Vad säger något om hur väskan ser ut?'],['I take it to school.','En ny väska kan man också ta med. Vad säger något om hur väskan ser ut?']],
    ['Hur ser en ny väska ut?','Leta efter det som inte passar ihop med något nytt.'],
    'En ny väska har inga hål. ”Scruffy” betyder sliten eller ovårdad.', { ...EN, ...RAD('This is my bag. It was a present. I take it to school.','It looks scruffy now. It has two holes in it, and the colour is gone.') }),
  V('Lyssna och gissa ordet.', 'Hur är paraplyet när det är ”flimsy”?', 'tunt och svagt',
    [['stort och tungt','Vad händer med paraplyet när det blåser?'],['dyrt och fint','Vill rösten att du köper det?']],
    ['Vad säger rösten att du inte ska göra?','”Break” betyder gå sönder. Hur är en sak som går sönder av lite vind?'],
    'Paraplyet går sönder så fort det blåser. ”Flimsy” betyder tunn och svag.', LJUD('Don’t buy that umbrella. It’s too flimsy. It will break on the first windy day.')),
  V('Läs texten. Använd det du vet om ett liknande ord.', '”Waterproof” betyder att vatten inte kommer igenom. Vad betyder ”soundproof”?', 'att ljud inte kommer igenom',
    [['att ljud blir högre där inne','Vad är det grannarna inte gör?'],['att ljud spelas in där inne','Står det något om inspelning? Jämför med ”waterproof”.']],
    ['Vilken del har orden gemensamt?','”Sound” betyder ljud. Byt ut vatten mot ljud.'],
    '”-proof” visar att något inte kommer igenom. Grannarna hör inte trummorna, för ljudet stannar i rummet.', RAD('The music club has a soundproof room.','They play the drums every evening, but the neighbours can’t hear them.'))
];

/* ---------- Del 2: Listen for details (engelska-ak5-listen-for-details) ---------- */
const LY = 'Lyssna och svara på frågan.';
const LS = 'Lyssna. Skriv ett tal med siffror.';

const L1 = [
  V(LY, 'När slutar schackklubben?', '5.30',
    [['4.30','”Half past” betyder en halvtimme efter. Vilken timme hör du?'],['4.00','Då börjar klubben. När slutar den?']],
    ['Vilka två tider säger rösten?','”Ends” betyder slutar. ”Half past” är en halvtimme efter.'],
    'Klubben slutar ”half past five”. Det är en halvtimme efter fem, alltså 5.30.', LJUD('The chess club starts at four o’clock. It ends at half past five.')),
  V(LY, 'Var får hundarna leka?', 'behind the café',
    [['in the garden','Den platsen nämns. Men vad säger rösten före?'],['inside the café','Lyssna på det lilla ordet före ”café”. Är hundarna inne?']],
    ['Vilka två platser säger rösten?','”Please don’t” betyder gör inte så. Vilken plats kan du stryka?'],
    'Hundarna får leka bakom kaféet. De får inte vara i trädgården.', LJUDEN('Dogs can play behind the café. Please don’t take them into the garden.')),
  T(LS, 'Hur många höns finns det tillsammans?', '12', ['twelve','twelve hens','12 hens'],
    [[['10','ten'],'Så många är vita. Hur många är det tillsammans?'],[['2','two'],'Så många är svarta. Hur många är det tillsammans?'],[['24'],'De vita och de svarta är redan med i det första talet. Vilket tal hör du först?']],
    ['Vad handlar det första talet om?','Rösten säger tre tal. Två av dem handlar om färger.'],
    'Det finns 12 höns. Tio är vita och två är svarta. 10 + 2 = 12.', LJUD('We have twelve hens. Ten are white, and two are black.')),
  T('Lyssna. Skriv dagen på engelska.', 'Vilken dag åker de till djurparken?', 'Friday', ['on Friday'],
    [[['monday','on monday'],'Den dagen nämns. Vad säger rösten före ”Monday”?'],[['fredag','på fredag'],'Rätt dag! Vad heter den på engelska?']],
    ['Vilka två dagar säger rösten?','”Isn’t” betyder är inte. Vilken dag kan du stryka?'],
    'Resan är inte på måndag. Den är på fredag, ”Friday”.', LJUD('The zoo trip isn’t on Monday. It’s on Friday.')),
  V(LY, 'Vad kostar en biljett?', '£6',
    [['£2','Det är priset på något annat. Vad kostar två pund?'],['£8','Det är priserna ihop. Vad kostar bara biljetten?']],
    ['Vilka två saker har ett pris?','En biljett heter ”ticket”. Vilket tal hör ihop med det ordet?'],
    'En biljett kostar sex pund. Kartan kostar två pund.', LJUD('A ticket is six pounds. A map of the farm is two pounds.')),
  BV('Lyssna och välj rätt hus.', 'Vilket är klubbens hus?', 'C',
    [['A','Dörren stämmer. Räkna fönstren. Hur många ska det vara?'],['B','Fönstren stämmer. Räkna dörrarna. Hur många ska det vara?']],
    ['Vilka två tal säger rösten?','”Windows” är fönster. Räkna både dörrar och fönster.'],
    'Huset har en dörr och tre fönster. Det är hus C.', { ...LJUD('Our club house is small. It has one door and three windows.'), figure:KLUBBHUS }),
  V(LY, 'Vad behöver du inte ta med dig?', 'money',
    [['water','Vad säger rösten att du ska göra med vatten?'],['a hat','Vad säger rösten att du ska göra med en hatt?']],
    ['Vilka tre saker nämner rösten?','”You don’t need” betyder du behöver inte.'],
    'Du ska ta med vatten och en hatt. Du behöver inte pengar, ”money”.', LJUDEN('It’s hot today. Bring water and a hat. You don’t need money.')),
  V('Frågan säger vad du ska lyssna efter.', 'Vad lyssnar du efter när frågan är ”Where do we meet?”', 'a place',
    [['a time','Då skulle frågan börja med ”When”. Vad betyder ”Where”?'],['a number','Då skulle frågan börja med ”How many”. Vad betyder ”Where”?']],
    ['Vilket ord börjar frågan med?','”Where” betyder var. Vad svarar man på en sådan fråga?'],
    '”Where” betyder var. Då lyssnar du efter en plats.', EN),
  V('Läs lappen. Lyssna sedan.', 'En sak på lappen stämmer inte. Vilken?', 'the time',
    [['the day','Vilken dag säger rösten? Vilken dag står på lappen?'],['the place','Var är utställningen? Jämför med lappen.']],
    ['Vilka tre saker står på lappen?','Jämför en sak i taget: dagen, tiden och platsen.'],
    'På lappen står det 10.00. Rösten säger ”eleven o’clock”, alltså 11.00.', { ...LJUDEN('The cat show is on Saturday at eleven o’clock. It’s in the school hall.'), ...RAD('Cat show','Saturday, 10.00','School hall') })
];

const L2 = [
  V(LY, 'När börjar robotklubben i dag?', '3.30',
    [['3.00','Så är det andra dagar. Vad är annorlunda i dag?'],['2.30','”Later” betyder senare. Blir tiden före eller efter tre?']],
    ['När brukar klubben börja?','”Half an hour later” betyder en halvtimme senare.'],
    'Klubben brukar börja klockan tre. I dag börjar den en halvtimme senare, alltså 3.30.', LJUD('The robot club usually starts at three o’clock. Today it starts half an hour later.')),
  T(LS, 'Hur många pund kostar en biljett för ett barn?', '5', ['five','£5','five pounds','5 pounds'],
    [[['10','ten','£10'],'Så mycket betalar en vuxen. Vad är ”half price”?'],[['20','£20'],'Ett barn betalar mindre än en vuxen. Vad är ”half price”?'],[['0','free'],'Det gäller de allra minsta, ”babies”. Vad gäller för barn?']],
    ['Vad betalar en vuxen?','”Half price” betyder halva priset.'],
    'En vuxen betalar tio pund. Ett barn betalar hälften, alltså 5 pund.', LJUD('An adult ticket is ten pounds. Children pay half price. Babies are free.')),
  T(LS, 'Hur många tält kan klubben använda?', '18', ['eighteen','18 tents','eighteen tents'],
    [[['20','twenty'],'Så många tält har klubben. Går det att använda alla?'],[['2','two'],'Så många är trasiga. Hur många är hela?'],[['22'],'De trasiga ska inte läggas till. Vad gör du i stället?']],
    ['Vad är det för fel på några av tälten?','”Broken” betyder trasig. Ta bort de trasiga tälten.'],
    'Klubben har 20 tält, men två är trasiga. 20 − 2 = 18.', LJUD('Our club has twenty tents. Two of them are broken, so we can’t use them.')),
  V(LY, 'Var är pingvinerna nu?', 'behind the fish house',
    [['next to the café','Där var de förut. Vad säger rösten efter ”now”?'],['in the new playground','Den finns, men vad säger rösten om pingvinerna?']],
    ['Har pingvinerna flyttat?','Lyssna efter ordet ”now”, alltså nu. Vilken plats kommer efter det?'],
    'Pingvinerna är inte kvar vid kaféet. Nu är de bakom fiskhuset.', LJUDEN('The penguins aren’t next to the café any more. They are behind the fish house now. There is a new playground, too.')),
  T('Läs lappen. Lyssna sedan. Skriv ett tal med siffror.', 'Rummet på lappen är fel. Vilket nummer ska stå där?', '12', ['twelve','room 12','room twelve'],
    [[['8','eight','room 8'],'Det står redan på lappen. Vad säger rösten om det rummet?'],[['3.30','3'],'Det är tiden. Vilket tal handlar om rummet?']],
    ['Vilka två rum nämner rösten?','”We’re not in …” betyder att de inte är där. Vart ska du gå i stället?'],
    'De är inte i rum åtta den här veckan. Du ska komma till rum tolv.', { ...LJUD('Nature club is on Tuesday at half past three. We’re not in room eight this week. Come to room twelve.'), ...RAD('Nature club','Tuesday, 3.30','Room 8') }),
  V('Du är på ett museum om uppfinningar. Lyssna och svara.', 'Var är robotarna?', 'in the last room',
    [['in the first room','Vad finns i det rummet?'],['in the second room','Vad finns i det rummet?']],
    ['Vilka tre rum berättar rösten om?','Koppla ihop varje rum med en sak: cyklar, telefoner, robotar.'],
    'Cyklarna är i det första rummet och telefonerna i det andra. Robotarna är i det sista, ”the last room”.', LJUDEN('The old bikes are in the first room. The old phones are in the second room. Go to the last room to see the robots.')),
  V(LY, 'När kan Hiba mata kaninerna?', 'on Sunday',
    [['tomorrow','Vad är det Hiba inte kan göra då?'],['today','Säger Hiba något om i dag?']],
    ['Vilka två dagar pratar Hiba om?','”Can’t” betyder kan inte, och ”can” betyder kan. Vilken dag hör ihop med ”can”?'],
    'Hiba kan inte i morgon, men hon kan på söndag.', LJUDEN('Hi, it’s Hiba. I can’t feed the rabbits tomorrow. But I can do it on Sunday.')),
  V('Lyssna. Ordna det som barnen gör.', 'I vilken ordning händer A, B och C?', 'B – C – A',
    [['C – B – A','Så låter det först. Men vad betyder ”but first”?'],['B – A – C','Början stämmer. Vad gör de efter lunchen?']],
    ['Vad gör barnen allra först?','”First” betyder först. ”After lunch” betyder efter lunchen.'],
    'Först gör de rent i stallet (B). Sedan borstar de hästarna (C). Efter lunchen rider de (A).', { ...LJUD('We’re going to brush the horses, but first we have to clean the stable. After lunch we can ride.'), ...RAD('A: ride the horses','B: clean the stable','C: brush the horses') }),
  V('Lyssna och välj den bästa anteckningen.', 'Vilken anteckning har rätt detaljer?', 'south gate, 5.50, 2 tickets',
    [['south gate, 6.10, 2 tickets','Platsen och biljetterna stämmer. Är ”ten to six” före eller efter sex?'],['north gate, 5.50, 2 tickets','Tiden och biljetterna stämmer. Vilken grind säger rösten?']],
    ['Vilka tre detaljer ska du kontrollera?','”Ten to six” betyder tio minuter före sex.'],
    'De ska träffas vid den södra grinden, ”the south gate”, tio i sex. Det är 5.50. Rösten har två biljetter.', LJUDEN('Let’s meet at the south gate, not the north gate. Be there at ten to six. I have two tickets.'))
];

const L3 = [
  V(LY, 'När ska du vara där?', '1.10',
    [['1.30','Då börjar hundutställningen. När ska du komma?'],['1.50','”Before” betyder före. Ska du räkna framåt eller bakåt?']],
    ['När börjar utställningen?','Börja på den tiden. Gå tjugo minuter bakåt.'],
    'Utställningen börjar halv två, 1.30. Tjugo minuter före är 1.10.', LJUD('The dog show starts at half past one. Please come twenty minutes before it starts.')),
  T(LS, 'Hur många katter finns på katthemmet nu?', '8', ['eight','eight cats','8 cats'],
    [[['9','nine'],'Så många fanns där i morse. Vad har hänt sedan dess?'],[['6','six'],'Du har räknat bort tre. Vad hände efter lunch?'],[['11','14'],'Tre av katterna har flyttat därifrån. Vad gör du med talet då?']],
    ['Vilka två saker har ändrats sedan i morse?','Räkna först bort dem som har fått nya hem. Lägg sedan till de nya.'],
    'I morse var det 9. Tre har fått nya hem: 9 − 3 = 6. Två nya kom efter lunch: 6 + 2 = 8.', LJUD('This morning we had nine cats. Three of them have new homes now. After lunch two new cats came.')),
  V('Du ska till en kurs där man bygger saker. Lyssna och svara.', 'Vad måste du ha med dig hemifrån?', 'gloves',
    [['tools','”Borrow” betyder låna. Vad får du låna där?'],['lunch','Vad säger rösten om lunchen?']],
    ['Vad får du när du är där?','”Your own” betyder dina egna. Vilken sak hör ihop med de orden?'],
    'Verktygen, ”tools”, får du låna. Lunchen är gratis. Men du måste ta med egna handskar, ”gloves”.', LJUDEN('You can borrow our tools, but please bring your own gloves. Lunch is free.')),
  V('Lyssna. En av frågorna får du inte svar på.', 'Vilken fråga måste du ställa?', 'How much is a ticket?',
    [['How long is the trip?','Hör du något om minuter?'],['Where does it start?','Hör du någon plats?']],
    ['Vilka detaljer hör du: dag, plats, tid, pris?','Pröva en fråga i taget. Kan du svara på den?'],
    'Rösten säger dagen, platsen och hur lång resan är. Rösten säger inte vad det kostar.', LJUDEN('The boat trip is on Sunday. It starts at the old bridge. It takes forty minutes.')),
  V(LY, 'När ska Sami och Ella träffas?', '5.30',
    [['5.00','Det är Samis första förslag. Varför passar det inte Ella?'],['6.00','Säger någon den tiden? Vilken tid föreslår Ella?']],
    ['Vad föreslår Sami, och vad svarar Ella?','”That’s fine” betyder att det går bra. Vilken tid säger Sami ja till?'],
    'Sami vill träffas klockan fem, men Ella har konstklubb då. Ella föreslår halv sex, 5.30, och Sami säger ja.', LJUD('Sami wants to meet at five, but Ella has art club then. She says half past five. “That’s fine,” says Sami.')),
  T('Läs Alis lapp. Lyssna sedan. Skriv ett engelskt ord.', 'Ett ord på lappen är gammalt. Vilket ord ska stå där i stället?', 'gym', ['the gym','in the gym'],
    [[['library','the library'],'Det är ordet som ska bort. Var är tävlingen i stället?'],[['friday'],'”Still” betyder fortfarande. Är det dagen som har ändrats?'],[['six','6'],'Det talet stämmer med lappen. Vad har ändrats?'],[['gymnasium'],'Säger rösten hela det ordet? Skriv det korta ordet.']],
    ['Vad stämmer på lappen: dagen, platsen eller antalet?','”It’s not in …” visar vad som har ändrats. Vad säger rösten sedan?'],
    'Dagen och antalet stämmer. Men tävlingen är inte i biblioteket. Den är i gympasalen, ”the gym”.', { ...LJUD('Quiz night is still on Friday, but it’s not in the library. It’s in the gym. There are six people in each team.'), ...RAD('Quiz night','Friday, in the library','Six in each team') }),
  V('Ni är fem personer. Lyssna och räkna.', 'Vad är billigast för er?', 'one family ticket',
    [['five single tickets','Vad kostar fem biljetter om en kostar fyra pund?'],['They cost the same.','Räkna ut båda priserna. Blir det samma?']],
    ['Vad kostar det om ni köper en biljett var?','Räkna 5 · 4. Jämför med priset för familjebiljetten.'],
    'Fem biljetter kostar 5 · 4 = 20 pund. Familjebiljetten kostar 15 pund. Den är billigast.', LJUDEN('A single ticket is four pounds. A family ticket is fifteen pounds. It’s for five people.')),
  T(LS, 'Du har en blå biljett. Klockan är 2.15. Hur många minuter ska du vänta?', '15', ['fifteen','15 minutes','fifteen minutes','15 min'],
    [[['30','thirty'],'Räkna från 2.15, inte från 2.00. Hur långt är det till halv tre?'],[['0'],'De röda biljetterna får gå in nu. Vilken färg har din?'],[['45'],'Då stänger dörrarna. När får du gå in?']],
    ['Vilken tid gäller för din färg?','”Half past two” är 2.30. Hur långt är det från 2.15?'],
    'De blå biljetterna får gå in 2.30. Från 2.15 till 2.30 är det 15 minuter.', LJUD('If you have a red ticket, you can go in at two o’clock. Blue tickets go in at half past two. The doors close at three.')),
  V('Lyssna. Ordna det som händer på uggledagen.', 'I vilken ordning kommer A, B och C?', 'C – B – A',
    [['B – C – A','Rösten nämner dem så. Men vad betyder ”one hour before”?'],['C – A – B','Början stämmer. Är frågesporten före eller efter lunchen?']],
    ['När är föredraget, och när är filmen?','Skriv upp en tid för varje sak. ”Talk” är ett föredrag här.'],
    'Filmen är klockan tio (C). Föredraget är klockan elva (B). Frågesporten är efter lunchen (A).', { ...LJUD('The talk about owls is at eleven o’clock. There is a film one hour before the talk. After lunch there is a quiz.'), ...RAD('A: the quiz','B: the talk','C: the film') })
];

omrade({ arskurs:'5', amne:'engelska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'engelska-ak5-guess-from-context', spar:1, uppgift:G1[0] },
    { del:'engelska-ak5-listen-for-details', spar:1, uppgift:L1[0] },
    { del:'engelska-ak5-guess-from-context', spar:1, uppgift:G1[8] },
    { del:'engelska-ak5-listen-for-details', spar:2, uppgift:L2[1] },
    { del:'engelska-ak5-guess-from-context', spar:2, uppgift:G2[4] },
    { del:'engelska-ak5-listen-for-details', spar:2, uppgift:L2[3] },
    { del:'engelska-ak5-guess-from-context', spar:3, uppgift:G3[0] },
    { del:'engelska-ak5-listen-for-details', spar:3, uppgift:L3[1] }
  ],
  delar:{
    'engelska-ak5-guess-from-context': {
      titel:'What does it mean?',
      forklaring:[
        'När du läser på engelska möter du ord som du inte kan. Du behöver inte slå upp alla. Ofta finns det en [[ledtråd]] i texten.',
        'Läs hela meningen först. Läs också meningen före och meningen efter. Vad händer? Vilka ord kan du redan?',
        'Gissa sedan vad ordet betyder. Sätt in din gissning i meningen. Passar den med resten av texten? Då är det en bra gissning.',
        'Ibland hjälper ordets delar dig, som i ”bedroom”: bed och room. Ibland liknar ordet ett svenskt ord. Kontrollera alltid med texten, för det kan betyda något annat.'
      ],
      exempel:{ titel:'Exempel: Vad betyder ”whisper”?', steg:[
        'Texten är: ”The baby is asleep. Please whisper, so that you don’t wake him.”',
        'Jag vet inte vad ”whisper” är. Men jag kan ”baby”, ”asleep” och ”wake”.',
        'Bebisen sover, och ingen ska väcka honom. Hur pratar man då? Jag gissar viska.',
        'Jag prövar: ”Viska, så att du inte väcker honom.” Det passar.'
      ] },
      ord:{ 'ledtråd':'Något i texten som hjälper dig att förstå, till exempel ett ord du redan kan.' },
      antal:8,
      spar:{ 1:G1, 2:G2, 3:G3 }
    },
    'engelska-ak5-listen-for-details': {
      titel:'Listen for details',
      forklaring:[
        'Ibland behöver du bara få reda på en viss [[detalj]] när du lyssnar. Det kan vara en tid, en plats, ett tal eller ett pris.',
        'Läs frågan innan du lyssnar. When? handlar om tid. Where? handlar om en plats. How many? handlar om ett antal. How much? handlar ofta om ett pris.',
        'Ofta säger rösten två tider eller två tal. Lyssna på orden runt omkring. Vad hör till din fråga? Ord som ”not”, ”but” och ”now” visar ofta att något har ändrats.',
        'Klockan: [[half past]] four är 4.30. [[Ten to|to]] four är 3.50. Du kan lyssna flera gånger.'
      ],
      exempel:{ titel:'Exempel: Var träffas de?', steg:[
        'Frågan är: Var träffas de? Då lyssnar jag efter en plats.',
        'Jag hör: ”We’re not meeting at the station today. Meet me at the library.”',
        'Jag hör två platser: ”station” och ”library”.',
        'Före ”station” hör jag ”not”. Den platsen stryker jag.',
        'Svaret är ”at the library”, vid biblioteket.'
      ] },
      ord:{ 'detalj':'En liten, viktig sak i det du hör, till exempel en tid eller ett pris.','half past':'En halvtimme efter. Half past four är 4.30.','to':'När det gäller klockan: minuter före. Ten to four är tio minuter före fyra.' },
      antal:8,
      spar:{ 1:L1, 2:L2, 3:L3 }
    }
  }
});
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (engelska åk 5) === */
/* Alla lästexter, hörtexter och figurer är egna. Personerna i dem finns inte på riktigt. */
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
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'en') });
/* BV: som V, men alternativen är A, B och C i en figur och står alltid i den ordningen */
const BV = (...a) => { const f = V(...a); return () => { const q = f(); return { ...q, options: q.options.slice().sort() }; }; };

/* ---------- Figurer: bara streck, currentColor och temats mjuka terrakotta ---------- */
const MJUK = 'style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor"';
const SVG = (w, h, aria, inre) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" style="max-width:${w}px;margin-bottom:10px"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${inre}</g></svg>`;
const BOKSTAV = (x, y, t, ank = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ank}" stroke="none">${t}</text>`;
/* Tre rutor bredvid varandra: A, B och C. Varje ruta är 84 × 82. */
const RUTOR = (aria, rutor) => SVG(270, 106, aria, rutor.map((r, i) => `<g transform="translate(${2 + i*91},2)"><rect width="84" height="82" rx="6" stroke-width="1.2"/>${r}${BOKSTAV(42, 99, 'ABC'[i])}</g>`).join(''));
const flytt = (x, y, inre, s = 1) => `<g transform="translate(${x},${y})${s !== 1 ? ` scale(${s})` : ''}">${inre}</g>`;
const PRICK = (x, y, r = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const TACKT = 'style="fill:var(--n-card, var(--n-bg, Canvas))"';
const LADAN = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" ${TACKT}/><path d="M${x} ${y+h*0.3} H${x+b}"/>`;
const BOLL = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" ${MJUK}/>`;
const FAGEL = (x, y) => flytt(x, y, `<ellipse rx="7" ry="5" ${MJUK}/><circle cx="6" cy="-7" r="3.6" ${MJUK}/><path d="M9.5 -7 L13 -6 M-1 5 V9 M3 5 V9"/>`);
const KOPP = (x, y) => flytt(x, y, '<path d="M-6 -12 V0 H5 V-12 Z M5 -9 Q11 -9 10 -5 Q9 -2 5 -3"/>');
const BORDET = (x, y, b, h) => `<path d="M${x} ${y} H${x+b} M${x+6} ${y} V${y+h} M${x+b-6} ${y} V${y+h}"/>`;
const TRADET = (x, y) => `<path d="M${x-4} ${y} V${y-34} M${x+4} ${y} V${y-34}"/><circle cx="${x}" cy="${y-52}" r="22"/>`;
const BLOMMA = (x, y) => `<path d="M${x} ${y} V${y-9}"/><circle cx="${x}" cy="${y-13}" r="4" ${MJUK}/>`;
const BAT = (x, y) => `<path d="M${x-14} ${y} H${x+14} L${x+8} ${y+9} H${x-8} Z M${x} ${y} V${y-26} L${x+12} ${y-6} H${x}"/>`;

const RUM = { instr:'Titta på bilden.', figure:SVG(270, 160, 'Ett rum. Till vänster står en bokhylla med tre böcker på en hylla. Ovanpå bokhyllan står en blomkruka. I mitten står ett bord med en lampa och två koppar på. Under bordet står en låda. Till höger, alldeles bredvid bordet, står en stol.',
  '<path d="M2 150 H268"/><rect x="12" y="56" width="54" height="94"/><path d="M12 88 H66 M12 119 H66"/>' +
  `<rect x="19" y="64" width="8" height="24" ${MJUK}/><rect x="31" y="68" width="8" height="20"/><rect x="43" y="64" width="8" height="24" ${MJUK}/>` +
  `<path d="M31 42 H47 L44 56 H34 Z M39 42 V24 M39 34 Q28 32 27 22 Q38 23 39 34 M39 30 Q50 28 51 17 Q40 19 39 30"/>` +
  BORDET(92, 92, 104, 58) + `<path d="M112 92 V66 M104 92 H120"/><path d="M100 66 L106 48 H118 L124 66 Z" ${MJUK}/>` + KOPP(146, 91) + KOPP(172, 91) +
  LADAN(122, 122, 42, 28) + '<path d="M210 150 V84 M210 118 H242 V150"/>') };
const KUST = { instr:'Titta på bilden.', figure:SVG(270, 170, 'En kust. Till vänster står ett hus med tre blommor framför. I mitten står ett träd. Till höger om trädet står en fyr, ett högt torn med en lampa. Längst till höger är havet, med två båtar. På himlen syns en del av solen. Resten av solen skyms av ett moln.',
  '<path d="M2 132 H176 Q184 132 186 142 H268 M192 154 q5 -5 10 0 t10 0 t10 0 M226 162 q5 -5 10 0 t10 0"/>' +
  '<path d="M14 132 V88 H70 V132 M8 90 L42 62 L76 90 M22 100 H34 V112 H22 Z M50 132 V106 H62 V132"/>' + BLOMMA(20, 154) + BLOMMA(38, 157) + BLOMMA(56, 154) +
  TRADET(106, 132) + `<path d="M146 132 L151 68 H169 L174 132 Z M147 68 H173 M149 100 H171"/><rect x="153" y="54" width="14" height="14" ${MJUK}/><path d="M150 54 L160 44 L170 54 Z"/>` +
  BAT(206, 133) + BAT(246, 133) + `<circle cx="222" cy="28" r="14" ${MJUK}/>` + `<path d="M210 50 A9 9 0 0 1 216 34 A13 13 0 0 1 240 32 A9 9 0 0 1 248 50 Z" ${TACKT}/>`) };
const TALT = { figure:SVG(270, 150, 'En tältplats på natten. Ett tält står mellan två träd. I det vänstra trädet sitter en uggla. Framför tältet ligger två ryggsäckar. På himlen syns en måne.',
  '<path d="M2 118 H268"/>' + TRADET(38, 118) + TRADET(232, 118) + `<path d="M38 74 m-7 6 v-14 l4 3 h6 l4 -3 v14 z" ${MJUK}/>` + PRICK(35, 73) + PRICK(41, 73) +
  '<path d="M84 118 L135 50 L186 118 Z M135 50 V74 M135 74 L120 118 M135 74 L150 118"/>' +
  [104, 162].map(x => `<rect x="${x-10}" y="118" width="20" height="24" rx="6" ${MJUK}/><path d="M${x-10} 128 H${x+10} M${x-4} 118 Q${x} 110 ${x+4} 118"/>`).join('') +
  '<path d="M186 14 A13 13 0 1 0 196 34 A11 11 0 0 1 186 14 Z"/>') };

/* ---------- Del 1: What can you see? ---------- */
const B1 = [
  V('Var är lådan?', 'under the table',
    [['on the table','”On” betyder på. Vad står på bordet i bilden?'],['next to the table','”Next to” betyder bredvid. Vad står bredvid bordet i bilden?']],
    ['Vilken möbel är närmast lådan?','Är lådan ovanför, bredvid eller nedanför bordsskivan?'],
    '”Under the table” betyder under bordet. Lådan står på golvet, nedanför bordsskivan.', { ...RUM }),
  T('Skriv ordet som saknas: is eller are.', 'are', [],
    [['is','”Is” passar till en sak. Hur många koppar är det?']],
    ['Är det en kopp eller flera?','”There” följs av ett ord för en sak och ett annat för flera saker. Titta på talet i meningen.'],
    'Två koppar är flera. Då säger man ”there are”: ”There are two cups on the table.”', 'Välj ett av de två orden. Är det en eller flera koppar?', { figure:RUM.figure + FIG.lastext(null, ['There ___ two cups on the table.'], 'en') }),
  BV('Vilken bild stämmer?', 'A',
    [['B','Här ligger bollen på en låda. Vilket ord hade rösten använt då?'],['C','Här är båda lådorna på samma sida om bollen. Vad betyder ”between”?']],
    ['Hur många lådor nämner rösten, och var är bollen?','”Between” betyder mellan. Då finns det en låda på varje sida.'],
    '”Between the boxes” betyder mellan lådorna: en låda på varje sida om bollen.',
    { ...LJUD('There are two boxes. The ball is between the boxes.'), instr:'Lyssna och välj rätt bild.', figure:RUTOR('Tre bilder med två lådor och en boll. A: en låda, sedan bollen, sedan en låda. B: två lådor, och bollen ligger ovanpå den ena. C: först bollen, sedan de två lådorna.',
      [LADAN(4,48,24,28)+BOLL(42,65)+LADAN(56,48,24,28), LADAN(10,48,28,28)+LADAN(46,48,28,28)+BOLL(24,36), BOLL(14,65)+LADAN(29,48,24,28)+LADAN(57,48,24,28)]) }),
  V('Vilken mening om lampan är rätt?', 'There is a lamp on the table.',
    [['There are a lamp on the table.','Platsen stämmer. Men hur många lampor är det? Passar ”are” då?'],['There is a lamp under the table.','Början stämmer. Men vad betyder ”under”?']],
    ['Hur många lampor är det, och var står den?','En sak: ”there is”. Flera saker: ”there are”. Kontrollera sedan platsen.'],
    'Det är en lampa, så det blir ”there is”. Den står på bordet: ”on the table”.', { ...RUM }),
  N('Vilken mening stämmer med bilden?', 2,
    [[1,'”Plant” är växt. Vilken möbel står växten på?'],[3,'Hur många lampor ser du?']],
    ['Titta på en sak i taget: växten, stolen och lampan. Var är de?','”Next to” betyder bredvid. Räkna också sakerna i meningarna.'],
    'Stolen står bredvid bordet: ”next to the table”. Växten står på bokhyllan, och det finns bara en lampa.',
    { instr:'Titta på bilden och skriv meningens nummer.', figure:RUM.figure + FIG.lastext(null, ['1. There is a plant on the table.','2. There is a chair next to the table.','3. There are two lamps on the table.'], 'en') }),
  V('Du tar ett foto. Cykeln är närmare dig än trädet, så cykeln täcker en bit av trädet. Var är cykeln?', 'in front of the tree',
    [['behind the tree','Då skulle trädet täcka cykeln. Vad är närmast dig?'],['in the tree','Då skulle cykeln sitta uppe bland grenarna. Var är den?']],
    ['Vad ser du helt och hållet, cykeln eller trädet?','Motsatsen är ”behind”, som betyder bakom.'],
    '”In front of” betyder framför. Cykeln är närmast dig.'),
  O('Ordna orden till en mening. Den börjar med stor bokstav.', ['a key','the box','There is','in'], 'CADB',
    ['Vilka ord börjar en mening om något som finns?','Säg först vad som finns, sedan var det är.'],
    '”There is a key in the box.” betyder ”Det finns en nyckel i lådan.”', 'Börja med raden som har stor bokstav. Vad finns, och var?'),
  V('Var är draken?', 'Bakom dörren',
    [['På dörren','Vilket ord hör du före ”the door”? Är det ”on”?'],['Framför dörren','Då skulle rösten säga ”in front of”. Vilket ord hör du?']],
    ['Vilket ord hör du före ”the door”?','”Behind” är motsatsen till ”in front of”. Vad betyder det?'],
    '”Behind the door” betyder bakom dörren. ”Kite” är en drake som man flyger med.', { ...LJUD('This is my room. There is a kite behind the door.'), ...SV }),
  T('Skriv ordet som saknas: is eller are.', 'is', [],
    [['are','”Are” passar till flera saker. Hur många äpplen är det?']],
    ['Hur många äpplen finns i skålen?','Titta på talet i meningen. Är det en sak eller flera?'],
    'Ett äpple är en sak. Då säger man ”there is”: ”There is one apple in the bowl.”', 'Välj ett av de två orden. Är det ett eller flera äpplen?', EN('There ___ one apple in the bowl.'))
];

const B2 = [
  V('Var är trädet?', 'between the house and the lighthouse',
    [['behind the house and the lighthouse','Då skulle husen täcka trädet. Kan du se hela trädet?'],['in front of the house and the lighthouse','Då skulle trädet täcka husen. Täcker det något?']],
    ['Vad står på trädets ena sida, och vad står på den andra?','”Lighthouse” är en fyr, det höga tornet med lampan. Vilket ord betyder ”mellan”?'],
    'Huset står på ena sidan och fyren på den andra. Trädet är mellan dem: ”between”.', { ...KUST }),
  N('En av meningarna stämmer inte med bilden. Vilken?', 2,
    [[1,'Räkna båtarna på havet. Hur många är det?'],[3,'Räkna blommorna. Är de framför huset?']],
    ['Vad ska du räkna i varje mening?','Kontrollera en mening i taget: först antalet, sedan platsen.'],
    'Det finns bara ett träd i bilden. De andra två meningarna stämmer.',
    { instr:'Titta på bilden och skriv meningens nummer.', figure:KUST.figure + FIG.lastext(null, ['1. There are two boats on the sea.','2. There are three trees next to the house.','3. There are three flowers in front of the house.'], 'en') }),
  T('Var är solen? Välj ett ord i rutan och skriv det.', 'behind', ['behind the cloud'],
    [['between','Då behövs två moln, ett på varje sida. Hur många är det?'],['under','Då skulle solen vara nedanför molnet. Kan du se hela solen?'],['on','Då skulle hela solen synas ovanpå molnet. Gör den det?']],
    ['Kan du se hela solen?','Molnet täcker en bit av solen. Vilket är då längst bort från dig?'],
    'Molnet täcker en bit av solen. Solen är alltså bakom: ”behind the cloud”.', 'Välj ett av de fyra orden. Vad är det som täcker en bit av solen?', { figure:KUST.figure + FIG.lastext(null, ['on – under – behind – between','The sun is ___ the cloud.'], 'en') }),
  V('När du beskriver en bild är det bra att börja med helheten. Vilken mening passar först?', 'This is a picture of a coast.',
    [['There are three flowers here.','Det är en liten detalj. Vet lyssnaren var blommorna är?'],['The sun is behind the cloud.','Det är en detalj på himlen. Vad visar hela bilden?']],
    ['Vad skulle du säga till någon som inte har sett bilden alls?','Två av meningarna handlar om små delar av bilden.'],
    '”Coast” betyder kust. Meningen berättar vad hela bilden visar. Sedan kan du berätta om detaljerna.', { ...KUST }),
  BV('Vilken bild stämmer?', 'C',
    [['A','Fåglarna stämmer. Men vad täcker vad: täcker bollen lådan eller tvärtom?'],['B','Bollen stämmer. Men hur många fåglar hör du?']],
    ['Vilka två saker måste stämma: hur många och var?','”Behind” betyder bakom. Då täcker lådan en bit av bollen.'],
    'Det ska vara två fåglar på lådan, och bollen ska vara bakom lådan.',
    { ...LJUD('There are two birds on the box. The ball is behind the box.'), instr:'Lyssna och välj rätt bild.', figure:RUTOR('Tre bilder med en låda, fåglar och en boll. A: två fåglar på lådan, och bollen täcker en bit av lådan. B: en fågel på lådan, och lådan täcker en bit av bollen. C: två fåglar på lådan, och lådan täcker en bit av bollen.',
      [LADAN(18,40,48,36)+FAGEL(30,31)+FAGEL(52,31)+BOLL(42,65,11), BOLL(66,60,13)+LADAN(14,40,48,36)+FAGEL(38,31), BOLL(66,60,13)+LADAN(14,40,48,36)+FAGEL(26,31)+FAGEL(48,31)]) }),
  V('Det finns fem stolar i rummet. Vilken mening är rätt?', 'There are five chairs in the room.',
    [['There is five chairs in the room.','Är fem stolar en sak eller flera? Vilket verb passar då?'],['There are five chair in the room.','Början stämmer. Vad behöver ordet ”chair” när det är flera?']],
    ['Vad händer med verbet och med ordet för stol när det är flera?','Kontrollera två saker: is eller are, och om ordet för stol slutar på -s.'],
    'Fem är flera. Då behövs både ”are” och ett -s: ”There are five chairs”.'),
  O('En kompis ska rita rummet du beskriver, en mening i taget. Ordna meningarna från det stora till det lilla.', ['On the table, there is a cake.','It’s a picture of a big kitchen.','There is one candle on the cake.','In the middle of the kitchen, there is a table.'], 'BDAC',
    ['Vad måste kompisen rita innan ljuset (the candle) får plats?','Först hela rummet, sedan möbeln, sedan saken på möbeln.'],
    'Köket (B), bordet i köket (D), tårtan på bordet (A) och ljuset på tårtan (C).', 'Vad är störst? Varje ny sak ska ha en plats som redan är ritad.'),
  T('Skriv ordet som saknas. Det har fyra bokstäver och slutar på t.', 'next', ['next to'],
    [['near','Betydelsen är nästan rätt. Men vilken bokstav ska ordet sluta på?'],['left','Rätt antal bokstäver. Men ordet ska betyda att stolen står alldeles intill bordet.'],['nest','Du är nära! Det betyder fågelbo. Vilken bokstav ska bytas?']],
    ['Var står stolen om du jämför med bordet?','Tillsammans med ”to” betyder ordet ”bredvid”.'],
    'Stolen står bredvid bordet: ”next to the table”.', 'Vilka två ord betyder ”bredvid” tillsammans?', { figure:RUM.figure + FIG.lastext(null, ['The chair is ___ to the table.'], 'en') }),
  V('Vad får du veta om skrivbordet?', 'There is no lamp on it.',
    [['It’s behind the door.','Dörren finns med. Men vilket ord hör du före ”the door”?'],['There is one plant on it.','Växter finns det. Hur många hör du?']],
    ['Vad står på skrivbordet, och vad saknas?','Lyssna efter ett tal och efter ordet ”no”. Vad hör de ihop med?'],
    'Rösten säger ”but no lamp”. Det finns två växter på skrivbordet men ingen lampa.', LJUD('My desk is next to the door. There are two plants on the desk, but no lamp.'))
];

const B3 = [
  V('Vilken mening måste också stämma?', 'The cat is under the bench.',
    [['The hat is under the box.','Vad är hatten på? Och var är den saken?'],['The bench is in the box.','Vilken av dem är störst? Läs den första meningen igen.']],
    ['Rita gärna: bänken, lådan, katten och hatten. Var hamnar de?','Katten är i lådan. Var är lådan? Var är då katten?'],
    'Lådan är under bänken och katten är i lådan. Då är katten också under bänken.', { ...EN('The box is under the bench. The cat is in the box. The hat is on the cat.'), instr:'Läs beskrivningen och tänk efter.' }),
  N('En av meningarna stämmer inte med bilden. Vilken?', 3,
    [[1,'”Owl” är en uggla. Titta i båda träden. Finns den där?'],[2,'”Tent” är ett tält. Vad står på varje sida om det?']],
    ['Vilket lägesord finns i varje mening?','”Backpacks” är ryggsäckar. Kan du se dem helt och hållet, eller täcker tältet dem?'],
    'Ryggsäckarna är framför tältet, ”in front of the tent”. De är inte bakom.',
    { instr:'Titta på bilden och skriv meningens nummer.', figure:TALT.figure + FIG.lastext(null, ['1. There is an owl in one of the trees.','2. There is a tent between the trees.','3. There are two backpacks behind the tent.'], 'en') }),
  V('Du ser en boll framför en stor sten. Kim står på andra sidan stenen och tittar mot dig. Vad säger Kim om bollen?', 'The ball is behind the rock.',
    [['The ball is in front of the rock.','Så är det för dig. Vad är närmast Kim, stenen eller bollen?'],['The ball is on the rock.','Har bollen flyttat sig när någon tittar från ett annat håll?']],
    ['Vad är närmast Kim: stenen eller bollen?','Tänk dig att du går runt stenen och tittar tillbaka. Vad täcker vad?'],
    'Kim har stenen närmast sig. För Kim ligger bollen bakom stenen: ”behind the rock”.'),
  BV('Vilken bild stämmer?', 'B',
    [['A','Rösten säger ”nothing under the table”. Vad finns under bordet här?'],['C','Bollen och koppen har bytt plats. Vad ska stå på bordet?']],
    ['Vilka tre platser hör du?','”Nothing” betyder ingenting. Vilken bild kan du stryka direkt?'],
    'Ingenting är under bordet, koppen är på bordet och bollen är bredvid bordet.',
    { ...LJUD('There is nothing under the table. There is a cup on the table. The ball is next to the table.'), instr:'Lyssna och välj rätt bild.', figure:RUTOR('Tre bilder med ett bord, en kopp och en boll. A: koppen på bordet och bollen under bordet. B: koppen på bordet och bollen på golvet bredvid bordet. C: bollen på bordet och koppen på golvet bredvid bordet.',
      [BORDET(10,42,62,34)+KOPP(41,41)+BOLL(41,65), BORDET(4,42,48,34)+KOPP(28,41)+BOLL(67,65), BORDET(4,42,48,34)+BOLL(28,30)+KOPP(67,76)]) }),
  T('Tre böcker står på en hylla. Skriv ordet som saknas. Det har sju bokstäver.', 'between', [],
    [['behind','Då skulle den gröna boken vara gömd. Var i raden står den?'],['next to','Det är två ord. Ett enda ord säger att boken har en bok på varje sida. Vilket?'],['middle','Det betyder mitten. Vilket ord säger att något har en sak på varje sida?'],['beetween','Du är nära! Hur många e kommer direkt efter b?'],['betwen','Du är nära! Räkna bokstäverna. Vilken ska vara dubbel?']],
    ['Vilka böcker står på var sida om den gröna?','Ordet betyder ”mellan” och börjar på b.'],
    'Den gröna boken har den röda på ena sidan och den blå på den andra. Den är mellan dem: ”between”.', 'Var står den gröna boken om du jämför med de andra två?',
    EN('There is a red book on the left, a green book in the middle and a blue book on the right.','The green book is ___ the red book and the blue book.')),
  V('En kompis ska rita efter din beskrivning. Vilken mening hjälper mest?', 'There are two small boats under the bridge.',
    [['There are some very nice boats and a bridge.','Hur många båtar ska kompisen rita, och var?'],['There is a bridge, and the boats are lovely.','Vet kompisen hur många båtarna är och var de är?']],
    ['Vad behöver kompisen veta för att kunna rita?','Leta efter tre saker: antal, storlek och plats.'],
    'Meningen berättar hur många båtarna är, hur stora de är och var de är. ”Nice” och ”lovely” går inte att rita.'),
  N('Läs beskrivningen. Hur många koppar finns det i rummet?', 7,
    [[3,'Så många hyllor är det. Hur många koppar står på varje hylla?'],[6,'Så många står på hyllorna. Finns det någon kopp på ett annat ställe?'],[2,'Så många står på en hylla. Hur många hyllor finns det?'],[5,'Lägg inte ihop hyllor och koppar. Hur många koppar står det på alla hyllorna?']],
    ['På vilka ställen finns det koppar?','”On every shelf” betyder på varje hylla. Räkna hyllorna först, och glöm inte den sista meningen.'],
    'Tre hyllor med två koppar på varje är 3 · 2 = 6. En kopp till under stolen gör 7.', { instr:'Skriv svaret som ett tal.', ...EN('There are three shelves on the wall. There are two cups on every shelf. There is one cup under the chair, and there are no other cups in the room.') }),
  O('Någon har gömt en sak och en kompis gissar. Ordna samtalet.', ['– Is it under the bed?','– Yes, it is! Well done.','– Is it on the shelf?','– No, it isn’t. It’s under something.'], 'CDAB',
    ['Vilken gissning är rätt, den första eller den sista?','Ett svar ger en ledtråd om platsen. Vilken gissning passar efter den?'],
    'Först gissningen om hyllan (C) och svaret ”No” med en ledtråd (D). Sedan gissningen om sängen (A) och svaret ”Yes” (B).', 'Vilken gissning kan bara komma när kompisen vet att saken är under något?'),
  V('Vad passar i luckan?', 'It is',
    [['There is','Så börjar man när något nämns för första gången. Är hunden ny i den andra meningen?'],['They are','Det passar till flera. Hur många hundar är det?']],
    ['Har hunden redan nämnts?','Säg först att något finns. Sedan använder du ett litet ord i stället för ”the dog”.'],
    '”There is” berättar att hunden finns. När vi redan vet det säger vi ”it”: ”It is behind the tree.”', EN('There is a dog in the picture. ___ behind the tree.'))
];

/* ---------- Del 2: First, then, finally ---------- */
const SNIGEL = { ...TEXT('The snail race',
  'Last Sunday, Leah and her uncle had a snail race. First, they found two snails in the garden and put them on a stone.',
  'Then, both snails went the wrong way! Leah waited and waited. Finally, one snail came back. It ate the finish line. The finish line was a leaf!') };
const DORR = { ...TEXT('The tiny door',
  'One rainy day, Emil saw a tiny door behind the bookcase. First, he knocked, but nobody answered. Then, he put a biscuit in front of the door and went to bed.',
  'In the morning, the biscuit was gone! After that, Emil found a very small letter on the floor. It said, “Thank you! Do you have any cheese?”') };
const HISS = { ...TEXT('The funny lift',
  'One evening, Yara and her mum went into the lift. They wanted to go to floor 3. First, the lift went to floor 7. Then, it went to floor 2.',
  '“It’s playing with us!” said Mum. Yara laughed and said, “Please, dear lift, we’re hungry.” After that, it went to floor 3, and the doors opened. “Goodnight,” said the lift.') };

const S1 = [
  V('Vad hände först?', 'They found two snails.',
    [['The snails went the wrong way.','Det står efter ”Then”. Vad händer före det?'],['One snail ate a leaf.','Det står efter ”Finally”. När i en berättelse kommer det ordet?']],
    ['Vilket tidsord betyder ”först”?','Leta upp ”First” i texten. Vad står det efter det ordet?'],
    'Efter ”First” står det att de hittade två sniglar: ”they found two snails”.', { ...SNIGEL, instr:'Läs berättelsen och svara på frågan.' }),
  V('Varför gick det inte att gå över mållinjen på slutet?', 'One snail ate it.',
    [['One snail slept on it.','Vad gör snigeln på slutet? Leta efter verbet efter ”It”.'],['Leah took it home.','Vad gör Leah i berättelsen: tar hon något eller väntar hon?']],
    ['”Finish line” är mållinjen. Vad var den gjord av?','”Leaf” är ett löv. Vad tycker sniglar om att göra med löv?'],
    '”It ate the finish line” betyder att snigeln åt upp mållinjen. Den var ett löv.', { ...SNIGEL, instr:'Läs berättelsen och svara på frågan.' }),
  T('Välj ett ord i rutan och skriv det.', 'went', [],
    [['found','Det betyder hittade. Vilket ord betyder gick eller åkte?'],['saw','Det betyder såg. Vilket ord betyder gick eller åkte?'],['go','Rätt verb! Men det har redan hänt. Vilket ord i rutan betyder gick eller åkte?']],
    ['Vad gjorde familjen med biblioteket: hittade, såg eller gick dit?','Efter ordet står ”to”, som betyder till. Vilket ord passar ihop med ”till”?'],
    '”Went” är dåtid av ”go”: ”Last Friday, we went to the library.”', 'Välj ett av de tre orden. Vilket passar före ”to the library”?', EN('found – saw – went','Last Friday, we ___ to the library.')),
  V('Vilket ord passar i den första luckan?', 'First',
    [['Finally','Det ordet finns redan, och det hör till slutet. Vilket ord hör till början?'],['After that','Det betyder ”efter det”. Har något hänt innan?']],
    ['Är det här i början eller i slutet av berättelsen?','Det händer inget före den här meningen. Vilket ord visar det?'],
    'Det är det första som händer. Därför passar ”First”.', EN('___, I made a map of our garden. Then, I hid a toy. Finally, my sister found it.')),
  O('Ordna berättelsen.', ['Finally, the giant bubble went pop!','Then, the bubble got bigger and bigger.','First, Omid made a small bubble.'], 'CBA',
    ['Hur stor är bubblan i varje mening?','Titta på tidsorden. Vilket betyder först, och vilket betyder till slut?'],
    'Först en liten bubbla (C), sedan växer den (B), och till slut spricker den (A).', 'Vilken mening börjar med ordet för först? Och vilken hör till slutet?'),
  V('Var var de först?', 'På ett bageri',
    [['Hemma','Dit gick de också. Men vilket tidsord hör du före ”home”?'],['På ett bibliotek','Nämner rösten böcker? Lyssna på platsen efter ”First”.']],
    ['Vilka två platser hör du?','Lyssna på platsen efter ”First”. Ordet liknar verbet ”bake”. Vad betyder det?'],
    '”First, we went to the bakery” betyder ”Först gick vi till bageriet”.', { ...LJUD('First, we went to the bakery. Then, we went home.'), ...SV }),
  V('Vad betyder meningen ”We found an old map”?', 'Vi hittade en gammal karta.',
    [['Vi ritade en gammal karta.','”Found” är dåtid av ”find”. Vad gör man när man letar och har tur?'],['Vi hade en gammal karta.','Hade är ”had”. Vad betyder ”found”?']],
    ['Vad kan man göra med en gammal karta som ligger gömd?','”Found” är dåtid av ”find”. Vad gör man när man letar och har tur?'],
    '”Found” är dåtid av ”find” och betyder hittade.', { ...SV }),
  N('Vilken mening är slutet på berättelsen?', 3,
    [[1,'Här händer det första. Vad händer med katten sedan?'],[2,'”One day” betyder en dag. Är det en början eller ett slut?']],
    ['Vilket tidsord brukar höra till slutet?','I vilken mening är allt lugnt igen?'],
    '”Finally” betyder till slut. Katten kommer ner och somnar.', { instr:'Skriv meningens nummer.', ...RADER('First, it went up a tree.','One day, a cat saw a butterfly.','Finally, the cat came down and slept.') }),
  V('Vad är bra att berätta i början av en berättelse?', 'Vem den handlar om',
    [['Hur allt slutar','Vill läsaren fortsätta läsa om slutet redan är avslöjat?'],['Hur problemet löses','Känner läsaren till problemet än?']],
    ['Vad undrar du själv när du börjar läsa?','En berättelse har början, mitt och slut. Vad behöver man veta innan något händer?'],
    'I början får läsaren veta vem det handlar om, och gärna var och när. Problemet kommer i mitten och lösningen mot slutet.', { ...SV })
];

const S2 = [
  V('Vem bor troligen bakom den lilla dörren?', 'a hungry mouse',
    [['a tall teacher','Hur stor är dörren? Får en lång person plats?'],['an angry horse','Får en häst plats? Och låter brevet argt?']],
    ['Hur stora är dörren och brevet?','Tänk på vad som försvann och vad som står i brevet.'],
    'Dörren och brevet är mycket små. Den som bor där åt kexet och vill ha ost. Det passar bäst på en hungrig mus.', { ...DORR, instr:'Läs berättelsen och dra en slutsats.' }),
  N('Vad hände direkt efter att Emil gick och la sig?', 2,
    [[1,'Knackade Emil före eller efter kexet?'],[3,'Det hände också senare. Men vad hände före det?']],
    ['Leta upp ”went to bed” i texten. Vad är nästa händelse?','”Biscuit” är ett kex, och ”gone” betyder borta.'],
    'Emil gick och la sig. På morgonen var kexet borta. Efter det hittade Emil brevet.', { instr:'Läs berättelsen och skriv händelsens nummer.', figure:DORR.figure + FIG.lastext(null, ['1. Emil knocked on the door.','2. The biscuit was gone.','3. Emil found a letter.'], 'en') }),
  T('Välj ett ord i rutan och skriv det.', 'saw', [],
    [['ate','Det betyder åt. Kan man äta en regnbåge?'],['went','Det betyder gick. Vad gör man med ögonen när man tittar upp?'],['see','Rätt verb! Men det har redan hänt. Vilket ord i rutan är dåtid av ”see”?']],
    ['Vad gör man när man tittar upp i himlen?','”Rainbow” är en regnbåge. Vilket ord betyder såg?'],
    '”Saw” är dåtid av ”see” och betyder såg.', 'Välj ett av de tre orden. Vad gör man med ögonen?', EN('ate – saw – went','We looked up and ___ a rainbow in the sky.')),
  O('Ordna berättelsen.', ['The cheese rolled down the hill.','One day, Grandma and I bought a big, round cheese.','Finally, a friendly dog stopped it at the bottom.','At the top of the hill, I dropped it.'], 'BDAC',
    ['Hur får de tag på osten, och vad är det som går fel?','”Dropped” betyder tappade. Kan osten rulla innan någon har tappat den?'],
    'De köper osten (B), den tappas högst upp (D), den rullar ner (A) och hunden stoppar den (C).', 'Börja med ”One day”. Vad måste hända innan osten kan rulla?'),
  V('Vad var ljuset i trädgården?', 'a phone',
    [['a star','Kan man hitta en stjärna på marken i trädgården?'],['a cat','Hör du något om en katt? Vad hittade de?']],
    ['Vad hittade de till slut?','Vilken sak kan lysa i mörkret? Lyssna efter ”Finally”.'],
    'De gick ut till ljuset och hittade en borttappad mobil. Det var den som lyste.', LJUD('First, Dad and I saw a light in the garden. Then, we went out to look. Finally, we found my lost phone!')),
  V('Vilken mening passar i luckan?', 'Then, Mum got it down with a long stick.',
    [['Then, Adam ate a sandwich in the kitchen.','Hjälper det ballongen att komma ner?'],['Then, the balloon was red and very big.','Det beskriver ballongen. Men vad gjorde någon åt problemet?']],
    ['Vad är problemet, och vad är löst på slutet?','Något måste hända i mitten så att Adam får tillbaka ballongen.'],
    'Ballongen sitter fast i trädet. Med en lång pinne får mamman ner den. Då kan Adam ha den igen.', EN('One day, Adam’s balloon went up into a tree. ___ Finally, Adam had his balloon again.')),
  V('Vilket slut löser problemet?', 'Finally, we sang, and the robot danced.',
    [['Finally, we saw a robot in a shop window.','Handlar det om samma robot? Vad ville den göra?'],['Finally, it was a warm and sunny Tuesday.','Kan roboten dansa nu? Vad var det som saknades?']],
    ['Vad vill roboten göra, och vad saknas?','Vilket slut ger roboten något att dansa till?'],
    'Roboten hade ingen musik. När någon sjunger finns det musik, och då kan den dansa.', EN('Our robot was sad. It wanted to dance, but there was no music.')),
  T('Skriv tidsordet som betyder ”till slut”. Det börjar på F.', 'finally', [],
    [['first','Det betyder först. Vilket ord hör till slutet?'],['finaly','Du är nära! En bokstav ska vara dubbel. Vilken?'],['final','Du är nära! Två bokstäver till behövs på slutet.'],['finely','Du är nära! Börja med ”final”. Vad lägger man till?']],
    ['Vilket ord hör till slutet av en berättelse?','Börja med ordet ”final”, som i sport. Vilka två bokstäver kommer sist i tidsordet?'],
    '”Finally” betyder till slut. Det skrivs med två l.', 'Vilket tidsord använder man när det sista händer?', { ...EN('First, we lost our tickets. Then, we looked in every pocket. F___, we found them in my hat.'), instr:'Skriv hela ordet på engelska.' }),
  V('Berättelsen är skriven i dåtid. Vilket ord passar i luckan?', 'found',
    [['find','Det passar om något händer nu eller ofta. När hände det här?'],['finding','Det ordet kan inte stå ensamt efter ”we”. Vilket ord betyder hittade?']],
    ['När hände det? Titta på början av meningen.','”Went” och ”saw” är dåtid av ”go” och ”see”. Vad är dåtid av ”find”?'],
    '”Last summer” har redan varit. Dåtid av ”find” är ”found”.', EN('Last summer, we ___ a secret box under the stairs.'))
];

const S3 = [
  V('Vad gör att hissen till slut åker rätt?', 'Yara asks it nicely.',
    [['Mum gets angry with it.','Vad säger mamman, och låter det argt?'],['Dad comes and mends it.','Finns det en pappa i berättelsen?']],
    ['Vad händer precis före ”After that”?','Hissen är som en person här. Vad säger Yara till den, och hur?'],
    'Yara säger ”Please, dear lift” och berättar att de är hungriga. Efter det åker hissen till rätt våning.', { ...HISS, instr:'Läs berättelsen och svara på frågan.' }),
  V('Vad är det mest överraskande på slutet?', 'The lift can talk.',
    [['The lift has doors.','Är det ovanligt att en hiss har dörrar?'],['The lift is empty.','Vilka är i hissen? Och vad händer efter att dörrarna öppnas?']],
    ['Vem säger den sista repliken?','Vad kan den här hissen göra som andra hissar inte brukar göra?'],
    '”Goodnight,” säger hissen. Det brukar hissar inte göra, och därför blir slutet roligt.', { ...HISS, instr:'Läs berättelsen och svara på frågan.' }),
  N('En mening hör inte till berättelsen. Vilken?', 3,
    [[1,'Här får du veta vem det handlar om och vad problemet är. Behövs det?'],[2,'Ugglan ser dåligt. Hör det ihop med problemet?'],[4,'Här löses problemet. Behövs det?']],
    ['Vem handlar berättelsen om, och vad är borta?','Pröva att stryka en mening i taget. När märks det inte?'],
    'Berättelsen handlar om en uggla som tappar glasögonen. Någons favoritfärg har inget med det att göra.', { instr:'Skriv meningens nummer.', ...RADER('One night, an owl lost its glasses.','First, it flew into a big tree.','My favourite colour is green.','Finally, a mouse found the glasses.') }),
  O('Här finns inga tidsord. Ordna berättelsen ändå.', ['Inside the bottle, there was a map.','I dug there with Grandad, and we found a box of old toys.','One summer day, I found a bottle in our garden.','The map had a red cross under the apple tree.'], 'CADB',
    ['Vilken sak hittas inuti en annan sak?','”There” betyder där. Vilken plats måste nämnas före den meningen?'],
    'Flaskan (C), kartan i flaskan (A), krysset på kartan (D) och sedan platsen där de gräver (B).', 'Titta på flaskan, kartan och krysset. Vilken sak leder till nästa?'),
  V('Vad hände först?', 'They made a hat.',
    [['They went to a party.','Vilket ord hör du före ”we went to the party”? Vad betyder det?'],['The dog ate the hat.','Lyssna efter ”after”. Hände det före eller efter festen?']],
    ['Vilka tre saker hände?','”Before” betyder innan och ”after” betyder efter. Rita en linje och sätt ut festen i mitten.'],
    '”Before we went to the party, we made a hat.” Hatten gjordes alltså före festen. Efter festen åt hunden upp den.', LJUD('Before we went to the party, we made a paper hat. After the party, our dog ate the hat.')),
  V('Vilken version är tydligast?', 'First, I saw a bag. Then, a frog jumped out of it!',
    [['Finally, I saw a bag. First, a frog jumped out of it!','Tidsorden finns. Men står de i rätt ordning?'],['First, I saw a bag. First, a frog jumped out of it!','Kan två saker vara först? Vad händer efter att väskan syns?']],
    ['Vad måste hända först för att grodan ska kunna överraska?','”Bag” är väska och ”frog” är groda. Läs tidsorden och pröva ordningen.'],
    'Först syns väskan. Sedan hoppar grodan ut. Tidsorden visar rätt ordning.'),
  T('Skriv verbet ”eat” i dåtid.', 'ate', [],
    [['eated','Bra tänkt, men ”eat” får inte -ed. Det byter form helt, som ”go” och ”went”. Vilket ord betyder åt?'],['eat','Det är nutid. Vilket ord betyder åt?'],['eaten','Det ordet behöver ”have” framför sig. Vilket ord kan stå ensamt?'],['eight','Det låter likadant men är talet 8. Hur skriver man verbet?']],
    ['Vad heter ”äta” i dåtid på svenska?','Ordet har samma tre bokstäver som ”eat”, men i en annan ordning.'],
    '”Ate” är dåtid av ”eat” och betyder åt.', 'Vilket engelskt ord betyder ”åt”?', EN('The sandwich was very good. Finn ___ all of it in one minute!')),
  V('En berättelse behöver ofta ett problem. Vilken mening berättar om ett problem?', 'The key didn’t fit the door.',
    [['The key was very small and old.','Det beskriver nyckeln. Hindrar det någon?'],['The key opened the secret door.','Det är nog lösningen. Vad kan ha gått fel innan?']],
    ['I vilken mening går något inte som det ska?','”Fit” betyder passa. Vad händer då med dörren?'],
    'Nyckeln passade inte i dörren. Då måste någon komma på en lösning, och berättelsen kan fortsätta.'),
  V('Vilken mening passar bäst som början? Läsaren ska få veta vem, var och när.', 'One Monday, Tess was in the school kitchen.',
    [['Then, Tess went out and closed the door.','”Then” betyder sedan. Har något hänt innan?'],['It was very quiet, and it smelled of soup.','Vet läsaren vem det handlar om och när det händer?']],
    ['Leta efter tre saker: en person, en plats och en tid.','Vilken mening har ett namn, en dag och ett rum?'],
    'Meningen berättar när (one Monday), vem (Tess) och var (in the school kitchen).')
];

omrade({ arskurs:'5', amne:'engelska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'engelska-ak5-describe-picture', spar:1, uppgift:B1[0] },
    { del:'engelska-ak5-short-story', spar:1, uppgift:S1[3] },
    { del:'engelska-ak5-describe-picture', spar:1, uppgift:B1[1] },
    { del:'engelska-ak5-short-story', spar:2, uppgift:S2[2] },
    { del:'engelska-ak5-describe-picture', spar:2, uppgift:B2[4] },
    { del:'engelska-ak5-short-story', spar:2, uppgift:S2[5] },
    { del:'engelska-ak5-describe-picture', spar:3, uppgift:B3[1] },
    { del:'engelska-ak5-short-story', spar:3, uppgift:S3[3] }
  ],
  delar:{
'engelska-ak5-describe-picture': {
  titel:'What can you see?',
  forklaring:[
    'När du beskriver en bild berättar du vad som finns och var det är. En sak: ”[[There is]] a clock.” Flera saker: ”[[There are]] two clocks.”',
    'Ett [[lägesord]] säger var något är: [[in]], [[on]], [[under]], [[next to]], [[between]], [[behind]] och [[in front of]].',
    'Börja med helheten: ”This is a picture of a …” Berätta sedan om de stora sakerna och till sist om detaljerna.',
    'När du har sagt att något finns kan du fortsätta med ”it” eller ”they”: ”There is a ship. It is very big.”'
  ],
  exempel:{ titel:'Exempel: Beskriv en bild av en hall', steg:[
    'Helheten: ”This is a picture of a hall.”',
    'Vad finns? En klocka: ”There is a clock.” Fyra skor: ”There are four shoes.”',
    'Var? ”There is a clock on the wall. There are four shoes under the clock.”',
    'Fortsätt med ”it”: ”The clock is new. It is next to a mirror.”'] },
  ord:{
    'there is':'Det finns, när det är en sak.',
    'there are':'Det finns, när det är flera saker.',
    'lägesord':'Ord som säger var något är.',
    'in':'I, inuti.',
    'on':'På.',
    'under':'Under.',
    'next to':'Bredvid, alldeles intill.',
    'between':'Mellan, med en sak på varje sida.',
    'behind':'Bakom.',
    'in front of':'Framför.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{ lang:'en',
    uppgift:'Hitta på ett rum eller en plats, till exempel ett rum i ett slott eller en hemlig koja. Beskriv den på engelska med 4–6 meningar, så att någon annan kan rita den.',
    checklista:['Har du skrivit 4–6 meningar?','Berättar den första meningen vad hela bilden visar?','Har du med både ”there is” och ”there are”?','Har du med minst två lägesord, till exempel under, between eller behind?'],
    exempel:'This is a picture of a secret room. There is …',
    modell:{
      1:'This is a picture of a secret room. There is a table. There are two cups on the table. There is a box under the table.',
      2:'This is a picture of a tree house. There is a small bed next to the window. There are three books on the bed. Behind the door, there is a yellow raincoat. There is a sleeping cat in the hood.',
      3:'This is a picture of a dragon’s kitchen. In the middle, there is a very long table. There are ten chairs, but nine of them are tiny. Between the tiny chairs, there is one giant chair for the dragon. It is black, because the dragon sometimes breathes fire. In front of the door, there is a big bucket of water.'
    }
  }
},
'engelska-ak5-short-story': {
  titel:'First, then, finally',
  forklaring:[
    'En berättelse har [[början]], [[mitt]] och [[slut]]. I början får läsaren veta vem det handlar om. I mitten händer något, ofta ett problem. På slutet löser det sig.',
    '[[Tidsord]] visar ordningen: [[first]], [[then]], [[after that]] och [[finally]]. ”Then” och ”after that” betyder nästan samma sak.',
    'Berättelser skrivs ofta i [[dåtid]], som om det redan har hänt. Några vanliga ord är [[went]], [[saw]], [[found]], [[ate]] och [[was]].',
    'Börja gärna med när det hände: ”One day” eller ”Last Sunday”.'
  ],
  exempel:{ titel:'Exempel: Bygg en berättelse', steg:[
    'Början: ”One day, I saw a big egg in the garden.”',
    'Mitten, ett problem: ”First, the egg went crack! Then, I saw a baby dragon. It was cold.”',
    'Fortsättningen: ”After that, I found a warm scarf.”',
    'Slutet: ”Finally, the dragon was warm and happy.”'] },
  ord:{
    'början':'Den första delen. På engelska: beginning.',
    'mitt':'Delen där något händer. På engelska: middle.',
    'slut':'Den sista delen. På engelska: end.',
    'tidsord':'Ord som visar när eller i vilken ordning något händer.',
    'first':'Först.',
    'then':'Sedan.',
    'after that':'Efter det.',
    'finally':'Till slut.',
    'dåtid':'Det som redan har hänt: jag gick, jag såg.',
    'went':'Gick eller åkte. Dåtid av go.',
    'saw':'Såg. Dåtid av see.',
    'found':'Hittade. Dåtid av find.',
    'ate':'Åt. Dåtid av eat.',
    'was':'Var. Dåtid av is och am.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{ lang:'en',
    uppgift:'Skriv en kort berättelse på engelska, 4–6 meningar. Hitta på en person eller ett djur som hittar något konstigt. Något blir ett problem, och på slutet löser det sig.',
    checklista:['Har du skrivit 4–6 meningar?','Berättar början vem det handlar om?','Har du med ”first”, ”finally” och minst ett tidsord till?','Finns det ett problem som löser sig på slutet?','Har du använt dåtid, till exempel went, saw eller found?'],
    exempel:'One day, a cat found a tiny hat. First, …',
    modell:{
      1:'One day, a cat found a tiny hat. First, the cat saw a sad mouse. Then, the cat went to the mouse. Finally, the mouse had its hat again.',
      2:'Last Monday, Noor found a talking pencil at home. First, the pencil said, “I’m hungry!” Then, Noor gave it an apple, but it was still hungry. After that, it saw some paper. Finally, the pencil ate a whole page and was happy.',
      3:'One night, a small penguin found a red umbrella on the ice. First, it opened the umbrella, and the wind took them both up into the sky. Then, the penguin was scared, because it couldn’t fly. After that, a friendly seagull flew next to it and held the umbrella. Finally, they came down slowly.\nThe penguin said, “Can we do it again?”'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */

/* === OMRÅDE: ord-och-sprakregler === */
/* === OMRÅDE: ord-och-sprakregler (engelska åk 5) === */
/* Eget område (se innehall/egna-omraden.js). Alla texter är egna. Personerna i dem finns inte på riktigt. */
(function(){

/* V(instruktion, fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (instr, prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr, prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T: eleven skriver ett ord, ett tal eller några ord. fel: [[[felsvar, …], förklaring], …] */
const T = (instr, prompt, answer, accept, fel, hints, solution, mer = {}) => fast({ kind:'text', instr, prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0].some(w => norm(w) === norm(raw))); return f ? f[1] : null; }, ...mer });
const EN = { optLang:'en' };
const TEXT = (rubrik, stycken) => FIG.lastext(rubrik, stycken, 'en');
const RAD = (...stycken) => ({ figure:TEXT(null, stycken) });            // lästext utan rubrik
const RADEN = (...stycken) => ({ optLang:'en', figure:TEXT(null, stycken) });
const LJUD = audio => ({ audio, audioLang:'en' });
const LJUDEN = audio => ({ audio, audioLang:'en', optLang:'en' });

/* ---------- Del 1: One cat, two cats (engelska-ak5-one-many) ---------- */
const FL = 'Skriv ordet i plural, alltså när det är flera.';
const M1 = [
  V('Välj ordet som passar i luckan.', 'Vad passar i luckan?', 'dogs',
    [['dog','Det är en hund. Hur många är det här?'],['doges','Ordet slutar på g. Behövs det ett e före s?']],
    ['Är det en eller flera?','De flesta ord får bara ett s när det är flera.'],
    'Det är två, alltså flera. Då lägger du till -s: ”two dogs”.', RADEN('My aunt has two ___.')),
  V('Välj orden som passar i luckan.', 'Vad passar i luckan?', 'an old clock',
    [['a old clock','Vilket ljud börjar ”old” på? Är det en vokal?'],['an old clocks','Början stämmer. Hur många klockor är det?']],
    ['Vilket ord kommer direkt efter a eller an?','Före ett vokalljud, som o, använder du an.'],
    '”Old” börjar med ett vokalljud. Då blir det ”an old clock”.', RADEN('There is ___ on the wall.')),
  T(FL, 'Vad saknas i luckan?', 'boxes', ['three boxes'],
    [[['boxs'],'Nästan! Ordet slutar på x. Vad behövs före s?'],[['box'],'Det är en låda. Hur många är det i luckan?'],[['boxies'],'Den ändelsen hör till ord på y. Vad får ord på x?']],
    ['Vilken bokstav slutar ”box” på?','Ord som slutar på x, s, ch och sh får -es.'],
    '”Box” slutar på x. Då lägger du till -es: ”boxes”.', RAD('one box, three ___')),
  T(FL, 'Vad saknas i luckan?', 'babies', ['two babies'],
    [[['babys'],'Bra, du har med s. Men vad händer med y?'],[['babyes'],'Du är nära. Bokstaven y byts ut. Mot vad?'],[['babis'],'Bokstaven y är borta. Vilka tre bokstäver kommer i stället?'],[['baby'],'Det är en bebis. Hur många är det i luckan?']],
    ['Vilken bokstav slutar ”baby” på?','Bokstaven före y är en konsonant. Då byter du y mot -ies.'],
    '”Baby” slutar på konsonant och y. Då byts y mot -ies: ”babies”.', RAD('one baby, two ___')),
  V('Några ord har en egen form i plural.', 'Vad passar i luckan?', 'children',
    [['childs','Så gör man med de flesta ord. Men det här ordet har en egen form. Vilken?'],['childrens','Nästan! Formen är redan plural utan s. Vad tar du bort?']],
    ['Kan du ordet för flera barn?','Ordet får inget s. Det får en annan ändelse.'],
    'Det heter ”one child” och ”two children”. Formen får man lära sig utantill.', RADEN('one child, four ___')),
  V('Lyssna och svara på frågan.', 'Vilket djur är det bara ett av?', 'the horse',
    [['the dog','Hur många hundar säger rösten?'],['the sheep','”Sheep” ser likadant ut när det är flera. Vilket tal hör du?']],
    ['Vilket djur hör ihop med ”one”?','”There is” betyder att det finns en. ”There are” betyder att det finns flera.'],
    '”There is one horse.” Hundarna är två och fåren är fem.', LJUDEN('There is one horse in the field. There are two dogs and five sheep, too.')),
  V('Hitta rätt mening.', 'Vilken mening är rätt?', 'I can see an owl.',
    [['I can see a owl.','Vilket ljud börjar ”owl” på? Vad använder du då?'],['I can see an owls.','”An” betyder en. Hur många är ”owls”?']],
    ['Hur många ugglor ser personen?','”Owl” börjar med ett vokalljud.'],
    'Det är en uggla, och ”owl” börjar med ett vokalljud. Då blir det ”an owl”.', EN),
  V('Alla tre orden slutar på s. Bara ett av dem är plural.', 'Vilket ord betyder flera?', 'buses',
    [['bus','Ordet slutar på s även när det är en. Vad heter flera?'],['dress','Ordet slutar på s även när det är en klänning. Vilket ord har fått en ändelse?']],
    ['Pröva att sätta ”one” före varje ord. När låter det fel?','Ord som redan slutar på s får -es i plural.'],
    '”Bus” och ”dress” är en buss och en klänning. ”Buses” är flera bussar.', EN),
  T('Läs texten. Skriv en siffra.', 'Hur många ord i texten står i plural?', '2', ['two'],
    [[['3','three'],'Titta på ”a dog”. Är det en eller flera?'],[['1','one'],'Du har hittat ett. Vilka djur är det flera av?'],[['5','five'],'Räkna orden, inte djuren. Hur många ord slutar på plural-s?']],
    ['Vilka djur är det flera av?','Leta efter ord där det står ett tal före, eller där det är mer än en.'],
    'Orden är ”cats” och ”hens”. ”Dog”, ”farm” och ”horse” är bara en.', RAD('Our farm has two cats and three hens.','We have a dog and a horse, too.'))
];

const M2 = [
  T('Skriv ordet som saknas. Det handlar om fåglarnas fötter.', 'Vad saknas i luckan?', 'feet', ['two feet'],
    [[['foots'],'Så gör man med de flesta ord. Men ”foot” har en egen form. Vilka bokstäver ändras?'],[['foot'],'Det är en fot. Hur många är det i luckan?'],[['feets'],'Nästan! Formen är redan plural. Vad tar du bort?']],
    ['Hur många är det i luckan?','Ordet får inget s. Det är bokstäverna i mitten som ändras.'],
    'Det heter ”one foot” och ”two feet”. Bokstäverna oo blir ee.', RAD('Flamingos often stand on one foot.','But they have two ___.')),
  V('Välj orden som passar i luckorna, i rätt ordning.', 'Vad passar i luckorna?', 'an – a',
    [['an – an','Början stämmer. Vilket ord kommer direkt efter den andra luckan?'],['a – an','Vilket ljud börjar ”elephant” på? Och ”big”?'],['a – a','Den andra stämmer. Vilket ljud börjar ”elephant” på?']],
    ['Vilket ord kommer direkt efter varje lucka?','Det är ljudet direkt efter a eller an som bestämmer, inte djuret längre fram.'],
    '”Elephant” börjar med ett vokalljud: ”an elephant”. ”Big” börjar med en konsonant: ”a big owl”.', RADEN('At the zoo we saw ___ elephant and ___ big owl.')),
  V('Ett av orden får -es i plural. De andra får bara -s.', 'Vilket ord får -es?', 'fox',
    [['frog','Ordet slutar på g. Vilka slut får -es?'],['goat','Ordet slutar på t. Vilka slut får -es?']],
    ['Vilken bokstav slutar varje ord på?','Säg orden med bara ett s efter. Var behövs ett e för att det ska gå att säga?'],
    '”Fox” slutar på x. Det blir ”foxes”. De andra blir ”frogs” och ”goats”.', EN),
  T('Skriv ordet ”hobby” så att det passar i luckan.', 'Vad saknas i luckan?', 'hobbies', ['three hobbies'],
    [[['hobbys'],'Så ser det ut på svenska ibland. Vad händer med y på engelska?'],[['hobby'],'Det är en. Hur många är det i luckan?'],[['hobbyes'],'Du är nära. Bokstaven y byts ut. Mot vad?'],[['hobbyer'],'Det är svenska. Vilken ändelse passar på engelska?']],
    ['Vilken bokstav står före y?','Står det en konsonant före y? Då byts y ut.'],
    'Före y står b, en konsonant. Då byts y mot -ies: ”hobbies”.', RAD('I have one hobby, but my cousin has three ___.')),
  V('Hitta rätt rad.', 'I vilken rad är båda orden rätt?', 'two toys and two puppies',
    [['two toies and two puppies','”Puppies” är rätt. Vilken bokstav står före y i ”toy”?'],['two toys and two puppys','”Toys” är rätt. Vilken bokstav står före y i ”puppy”?']],
    ['Vilken bokstav står före y i varje ord?','Vokal före y: bara -s. Konsonant före y: byt y mot -ies.'],
    'I ”toy” står en vokal före y, så det blir ”toys”. I ”puppy” står en konsonant före y, så det blir ”puppies”.', EN),
  T('Ett ord i texten har fel form. Skriv ordet som det ska vara.', 'Vilket ord ska stå i stället?', 'mice', ['four mice'],
    [[['mouses'],'Det är ordet som är fel. Vilken egen form har ”mouse” i plural?'],[['mouse'],'Det är en mus. Hur många är det i texten?'],[['mices'],'Nästan! Formen är redan plural. Vad tar du bort?']],
    ['Vilket ord har en egen form i plural?','Det handlar om djuren. Det rätta ordet får inget s på slutet.'],
    'Det heter ”one mouse” och ”two mice”. Rätt mening är ”There are four mice in the garage.”', RAD('There are four mouses in the garage.','They are eating the hens’ food.')),
  V('Välj ordet som passar i luckan.', 'Vad passar i luckan?', 'women',
    [['woman','Det är en kvinna. Vilket ord kommer efter luckan, ”is” eller ”are”?'],['womans','Så gör man med de flesta ord. Men det här ordet har en egen form. Vilken bokstav ändras?']],
    ['Är det en eller flera? Titta på ordet efter luckan.','Tänk på ”one man, two men”. Det här ordet ändras på samma sätt.'],
    '”Are” visar att det är flera. Det heter ”one woman” och ”two women”.', RADEN('The ___ are repairing the old boat together.')),
  T('Lyssna. Skriv en siffra.', 'Hur många saker behöver personen?', '3', ['three','three things','3 things'],
    [[['2','two'],'Så många är penslarna. Vad behöver personen mer?'],[['4','four'],'Räknade du med paraplyet? Vad säger rösten om det?'],[['1','one'],'”Brushes” är plural. Hur många är de?']],
    ['Vilka saker nämner rösten?','”A” och ”an” betyder en. ”Don’t need” betyder behöver inte.'],
    'Två penslar och en låda är tre saker. Paraplyet behövs inte.', LJUD('I need two brushes and a box. I don’t need an umbrella.')),
  V('En av meningarna är fel.', 'Vilken mening är fel?', 'There are six sheeps here.',
    [['There are six ducks here.','”Duck” är ett vanligt ord och får -s. Vilket djur har en egen form?'],['There are six geese here.','En gås är ”goose”, och flera är ”geese”. Den är rätt. Vilket djur ser likadant ut i en och flera?']],
    ['Vilka ord får inte bara ett s i plural?','Ett av djuren heter likadant när det är ett och när det är flera.'],
    'Det heter ”one sheep” och ”six sheep”. Ordet får inget s.', EN)
];

const M3 = [
  V('Förklara regeln. ”Hour” betyder timme.', 'Varför heter det ”an hour” och inte ”a hour”?', 'Man säger inte h:et i ordet.',
    [['Ordet handlar om en lång tid.','Spelar betydelsen någon roll för a och an? Vad är det som bestämmer?'],['Alla ord på h får ”an”.','Pröva med ”house” och ”horse”. Vad heter det då?']],
    ['Är det bokstaven eller ljudet som bestämmer?','Tänk på ordet ”our”. Det låter som ”hour”. Vilket ljud börjar det på?'],
    'Det är ljudet som bestämmer. H:et är tyst, så ordet börjar med ett vokalljud: ”an hour”. I ”a house” hörs h:et.'),
  V('Tänk på hur orden låter, inte bara på hur de stavas. ”Uniform” börjar med samma ljud som ”you”.', 'Vad passar i luckan?', 'a uniform and an old hat',
    [['an uniform and an old hat','”An old hat” är rätt. Börjar ”you” med ett vokalljud eller ett j-ljud?'],['a uniform and a old hat','”A uniform” är rätt. Vilket ljud börjar ”old” på?']],
    ['Vilket ljud kommer direkt efter varje lucka?','”You” börjar med ett ljud som svenskt j. Det räknas som en konsonant.'],
    '”Uniform” börjar med ett j-ljud, så det blir ”a uniform”. ”Old” börjar med ett vokalljud, så det blir ”an old hat”.', RADEN('For the school play I need ___.')),
  V('Titta på bokstaven före y.', 'Vilka två ord slutar på -ies i plural?', 'family and puppy',
    [['monkey and key','Vilken bokstav står före y i de orden? Är den en vokal?'],['family and monkey','Det ena stämmer. Vilken bokstav står före y i ”monkey”?'],['puppy and key','Det ena stämmer. Vilken bokstav står före y i ”key”?']],
    ['Är bokstaven före y en vokal eller en konsonant?','Bara konsonant och y ger -ies.'],
    '”Family” och ”puppy” har en konsonant före y: ”families”, ”puppies”. De andra har e före y: ”monkeys”, ”keys”.', EN),
  T('Skriv de två ord som saknas. Använd samma ord som före kommat, men i plural.', 'Vad saknas i luckan?', 'wet feet', ['two wet feet'],
    [[['wets feet','wets foots'],'Beskrivande ord som ”wet” ändras inte på engelska. Hur blir det då?'],[['wet foots'],'”Wet” är rätt. Vilken egen form har ”foot”?'],[['wet foot'],'”Wet” är rätt. Hur många fötter är det?'],[['feet'],'Rätt form! Vilket ord ska stå före?'],[['wet feets'],'Nästan! Formen är redan plural. Vad tar du bort?']],
    ['Vilket av de två orden ändras när det blir flera?','På engelska står beskrivande ord likadant i en och flera. Det andra ordet har en egen form.'],
    '”Wet” ändras inte. ”Foot” blir ”feet”. Alltså ”two wet feet”.', RAD('one wet foot, two ___ ___')),
  T('Läs texten. Leta efter ord för personer och djur. Skriv en siffra.', 'Hur många av orden är plural men slutar inte på s?', '4', ['four','four words','4 words'],
    [[['3','three'],'Du är nära. Ett djur ser likadant ut i en och flera. Är det med?'],[['5','five'],'Räknade du ”dogs”? Vilken bokstav slutar det på?'],[['2','two'],'Det finns fler. Titta på både personer och djur. Vilka är flera?']],
    ['Vilka personer och djur är flera?','Stryk dem som slutar på s. Räkna resten.'],
    'Orden är ”women”, ”children”, ”sheep” och ”mice”. ”Dogs” är också plural, men det slutar på s.', RAD('Three women and two dogs live on this farm.','Today some children are feeding the ten sheep.','The mice are hungry, too.')),
  V('Sätt ihop de två meningarna till en.', 'Vilken mening är rätt?', 'This is a blue umbrella.',
    [['This is an blue umbrella.','”An” passade före ”umbrella”. Vilket ord kommer direkt efter nu?'],['This is a blue umbrellas.','Början stämmer. Hur många paraplyer är det?']],
    ['Vilket ord hamnar direkt efter a eller an?','Titta på ljudet i början av färgen, inte på ljudet i ”umbrella”.'],
    'Nu kommer ”blue” direkt efter, och det börjar med en konsonant. Då byts ”an” mot ”a”.', RADEN('This is an umbrella. It is blue.')),
  V('Lyssna. Tänk på de små orden.', 'Hur många får pratar rösten om?', 'ett får',
    [['flera får','Då skulle rösten säga ”are” och ”they”. Vad hör du?'],['Det går inte att veta.','Ordet ”sheep” räcker inte. Men vilka ord kommer efter?']],
    ['Vilket ord kommer direkt efter ”sheep”?','”Is” och ”it” hör ihop med en. ”Are” och ”they” hör ihop med flera.'],
    '”Sheep” ser likadant ut i en och flera. Men ”is” och ”it” visar att det är ett får.', LJUD('Look! The sheep is in the kitchen. It wants some bread.')),
  V('En elev har skrivit: ”I can see two childrens.”', 'Vad är det för fel?', '”Children” är redan plural.',
    [['Ordet ska vara ”childs”.','Så gör man med de flesta ord. Men vad har ”child” för egen form?'],['Det ska vara ”a” före ”two”.','”A” betyder en. Passar det ihop med ”two”?']],
    ['Vad heter ett barn? Vad heter flera barn?','Jämför med ”feet” och ”mice”. Får de något s?'],
    'Ett barn är ”child” och flera är ”children”. Det behövs inget s: ”I can see two children.”'),
  T('Använd en regel du kan på ett nytt ord. ”Dragonfly” är en trollslända.', 'Vad saknas i luckan?', 'dragonflies', ['five dragonflies'],
    [[['dragonflys'],'Du har med s. Vilken bokstav står före y? Vad händer då?'],[['dragonflyes'],'Du är nära. Bokstaven y byts ut. Mot vad?'],[['dragonfly'],'Det är en. Hur många är det i luckan?'],[['dragonflie','dragonflis'],'Du är nära. Kontrollera ändelsen. Vilka tre bokstäver byter ut y?']],
    ['Vilken bokstav slutar ordet på, och vilken står före?','Tänk på ”baby” och ”babies”. Gör likadant här.'],
    'Före y står l, en konsonant. Då byts y mot -ies: ”dragonflies”.', RAD('one dragonfly, five ___'))
];

/* ---------- Del 2: He plays, she plays (engelska-ak5-he-plays) ---------- */
const NU = 'Verbet ska stå i nutid (presens).';
const VN = 'Välj rätt form. ' + NU;
const SN = 'Skriv verbet i parentesen så att det passar. ' + NU;

const H1 = [
  V(VN, 'Vad passar i luckan?', 'plays',
    [['play','Det passar till ”I”, ”you”, ”we” och ”they”. Vem handlar meningen om?'],['playes','Du har tänkt på ändelsen. Behövs det ett e före s här?']],
    ['Vem spelar?','Byt ut ”my brother” mot ”he”. Vad får verbet då?'],
    '”My brother” är en person, alltså ”he”. Då får verbet -s: ”plays”.', RADEN('My brother ___ the drums.')),
  V(VN, 'Vad passar i luckan?', 'sleep',
    [['sleeps','Den formen passar till en höna. Hur många är det här?'],['sleepes','Handlar det om en eller flera? Behövs någon ändelse?']],
    ['Är det en höna eller flera?','Byt ut ”the hens” mot ”they”. Får verbet någon ändelse då?'],
    '”The hens” är flera, alltså ”they”. Då får verbet inget -s.', RADEN('The hens ___ in a little house.')),
  T(SN, 'Vad saknas i luckan?', 'reads', ['grandma reads','my grandma reads'],
    [[['read'],'Det passar till ”I” och ”they”. Vem läser här?'],[['reades'],'Du är nära. Behövs det ett e före s?'],[['is reading'],'Så säger man om något som händer just nu. Här gäller det varje kväll. Skriv ett ord. Vilket?']],
    ['Vem läser?','Byt ut ”my grandma” mot ”she”. Vad lägger du till på verbet då?'],
    '”My grandma” är en person, alltså ”she”. Då blir det ”reads”.', RAD('My grandma ___ about animals every evening. (read)')),
  T(SN, 'Vad saknas i luckan?', 'goes', ['he goes'],
    [[['gos'],'Bra, du har med s. Men verbet slutar på o. Vad behövs före s?'],[['go'],'Det passar till ”I” och ”they”. Vem handlar meningen om?'],[['is going'],'Så säger man om något som händer just nu. Här gäller det varje måndag. Skriv ett ord. Vilket?']],
    ['Vilken bokstav slutar verbet på?','Efter ”he” får verbet en ändelse. Slutar det på o blir ändelsen -es.'],
    'Efter ”he” får verbet en ändelse. ”Go” slutar på o och får -es: ”goes”.', RAD('He ___ to the chess club every Monday. (go)')),
  V('Titta på verbet. Välj personen som passar.', 'Vilket ord passar i luckan?', 'She',
    [['They','Då skulle verbet vara ”open”. Vad står det här?'],['I','Då skulle verbet vara ”open”. Vad står det här?']],
    ['Vilken ändelse har verbet?','Ändelsen -s hör ihop med en person eller en sak, men inte med ”I” eller ”you”.'],
    'Verbet är ”opens”, med -s. Då passar ”She”.', RADEN('___ opens the gate for the horses.')),
  V('Ordna delarna så att det blir en mening om en flicka.', 'Vilken ordning är rätt?', 'B – C – A',
    [['A – C – B','Då börjar meningen med hunden. Vem är det som går ut med den?'],['B – A – C','Början stämmer. Vad kommer direkt efter personen?']],
    ['Vem gör något?','Först kommer personen, sedan verbet.'],
    '”She walks the dog.” Först personen, sedan verbet med -s.', RAD('A: the dog','B: she','C: walks')),
  V('Lyssna och svara på frågan.', 'Vem går till fots till skolan?', 'my sister',
    [['my brother','Hur kommer brodern till skolan?'],['my friends','Vad säger rösten om vännerna?']],
    ['Vilka tre säger rösten något om?','”Walks” betyder går till fots. Vem hör ihop med det ordet?'],
    '”My sister walks to school.” Brodern tar bussen, och vännerna cyklar.', LJUDEN('My sister walks to school. My brother takes the bus. My friends ride their bikes.')),
  V(VN, 'Vad passar i luckan?', 'has',
    [['have','Det passar till ”I”, ”you”, ”we” och ”they”. Vad handlar meningen om?'],['haves','Du har tänkt på s. Men verbet har en egen, kortare form. Vilken?']],
    ['Vad handlar meningen om: en sak eller flera?','Byt ut ”the robot” mot ”it”. Verbet ”have” har en egen form då.'],
    '”The robot” är en sak, alltså ”it”. Då blir ”have” till ”has”.', RADEN('The robot ___ four wheels and one arm.')),
  T('Läs texten. Skriv en siffra.', 'Hur många verb i texten har fått -s?', '2', ['two','two verbs','2 verbs'],
    [[['3','three'],'Titta på ”cats”. Är det något man gör?'],[['1','one'],'Du har hittat ett. Vad gör Omar mer?'],[['4','four'],'Räkna bara ord som säger vad någon gör. Vilka är det?']],
    ['Vad gör Omar?','Några ord har -s för att det är flera, inte för att det är ett verb.'],
    'Verben är ”feeds” och ”opens”. ”Cats” är flera katter. ”Eat” har inget -s, för Omar och Dad är två.', RAD('Omar feeds the cats and opens the window.','Then Omar and Dad eat breakfast.'))
];

const H2 = [
  T(SN, 'Vad saknas i luckan?', 'studies', ['elsa studies'],
    [[['studys'],'Bra, du har med s. Vilken bokstav står före y? Vad händer då?'],[['study'],'Det passar till ”I” och ”they”. Vem handlar meningen om?'],[['studyes'],'Du är nära. Bokstaven y byts ut. Mot vad?'],[['studie','studis'],'Du är nära. Kontrollera ändelsen. Vilka tre bokstäver byter ut y?']],
    ['Vem gör något, och vilken bokstav slutar verbet på?','Står det en konsonant före y? Då byter du y mot -ies.'],
    'Elsa är ”she”, så verbet får en ändelse. Före y står en konsonant. Då blir det ”studies”.', RAD('Elsa ___ the map before every trip. (study)')),
  T(SN, 'Vad saknas i luckan?', 'watches', ['the owl watches'],
    [[['watchs'],'Bra, du har med s. Men verbet slutar på ch. Vad behövs före s?'],[['watch'],'Det passar till ”they”. Hur många ugglor är det?'],[['is watching'],'Så säger man om något som händer just nu. Här gäller det varje natt. Skriv ett ord. Vilket?']],
    ['Kan du byta ut ”the owl” mot ”it”?','Verb som slutar på ch får -es.'],
    '”The owl” är ett djur, alltså ”it”. ”Watch” slutar på ch och får -es: ”watches”.', RAD('Every night the owl ___ our garden from a tree. (watch)')),
  V('Välj orden som passar i luckorna, i rätt ordning. ' + NU, 'Vad passar i luckorna?', 'run – runs',
    [['runs – run','Hur många är ”my parents”? Och ”my sister”?'],['run – run','Den första stämmer. Hur många är ”my sister”?'],['runs – runs','Den andra stämmer. Hur många är ”my parents”?']],
    ['Vem handlar varje del av meningen om?','Byt ut dem mot ”they” och ”she”. Vilken av dem får -s?'],
    '”My parents” är flera: ”they run”. ”My sister” är en: ”she runs”.', RADEN('My parents ___ in the morning, but my sister ___ in the evening.')),
  V(VN, 'Vad passar i luckan?', 'carries',
    [['carrys','Du har med s. Vilken bokstav står före y? Vad händer då?'],['carry','Det passar till ”they”. Hur många är det här?']],
    ['Är det en person eller flera?','Verbet slutar på konsonant och y. Vad byts y mot?'],
    '”My uncle” är en person, alltså ”he”. Före y står r, en konsonant. Då blir det ”carries”.', RADEN('My uncle ___ his tools in a red box.')),
  V(VN, 'Vad passar i luckan?', 'clean',
    [['cleans','Det passar om bara Ali gör det. Vilka gör det här?'],['cleanes','Hur många personer är det? Behövs någon ändelse?']],
    ['Hur många är ”Ali and his sister”?','Byt ut dem mot ett kort ord: ”he”, ”she” eller ”they”.'],
    'Ali och hans syster är två, alltså ”they”. Då får verbet inget -s.', RADEN('Ali and his sister ___ the kitchen on Sundays.')),
  T('Ett verb i texten har fel form. Skriv det så som det ska vara. ' + NU, 'Vilket ord ska stå där?', 'washes', ['it washes'],
    [[['wash'],'Det är ordet som är fel. Vad gör maskinen, och vilken ändelse behövs?'],[['washs'],'Rätt ord! Verbet slutar på sh. Vad behövs före s?'],[['finishs','finishes'],'Det ordet är redan rätt. Vad gör maskinen före det?']],
    ['Vad gör maskinen? Titta på varje verb.','”It” och ”the machine” är en sak. Vilket verb saknar sin ändelse?'],
    '”It” behöver ett verb med ändelse. ”Wash” slutar på sh och får -es: ”It washes ten cups.”', RAD('Look at my machine! It wash ten cups.','It finishes in one minute.')),
  V('En av meningarna är fel.', 'Vilken mening är fel?', 'My aunt have a red bike.',
    [['My aunt rides a red bike.','En person är ”she”, och verbet har -s. Är något fel då?'],['My aunts have red bikes.','”Aunts” är flera, alltså ”they”. Vad heter det efter ”they”?']],
    ['Handlar varje mening om en eller flera?','Byt ut personerna mot ”she” eller ”they”. När är det ”have”, och när är det ”has”?'],
    '”My aunt” är en person, alltså ”she”. Då heter det ”has”: ”My aunt has a red bike.”', EN),
  V('Byt ut ”I” mot ”she”.', 'Hur blir meningen?', 'She does her homework and goes to bed.',
    [['She does her homework and go to bed.','Början stämmer. Hur många verb finns det i meningen?'],['She do her homework and goes to bed.','Slutet stämmer. Vad händer med det första verbet efter ”she”?']],
    ['Hur många verb finns i meningen?','Båda verben slutar på o. Vilken ändelse får de efter ”she”?'],
    '”She” gör båda sakerna. Då ändras båda verben: do blir ”does” och go blir ”goes”.', RADEN('I do my homework and go to bed.')),
  V('Lyssna och svara på frågan.', 'Vem är det som gömmer strumporna?', 'the dog',
    [['the cat','Vad gör katten hela dagen?'],['my mum','Vad gör mamman med strumporna?']],
    ['Vad gör var och en med strumporna?','”Hides” betyder gömmer. Vem hör ihop med det ordet?'],
    'Hunden gömmer strumporna. Mamman hittar dem, och katten sover.', LJUDEN('My dog hides my socks every morning. My mum finds them again. The cat just sleeps.'))
];

const H3 = [
  V('Ändelsen -s kan betyda olika saker.', 'I vilket ord visar -s att det är flera?', 'hens',
    [['feeds','Är det en sak eller något man gör? Varför har det -s?'],['opens','Är det en sak eller något man gör? Varför har det -s?']],
    ['Vilka av orden säger vad någon gör?','Sätt ”two” före orden. Vilket ord passar då?'],
    '”Hens” är flera höns. ”Feeds” och ”opens” är verb och har -s för att det är ”my sister” som gör det.', RADEN('My sister opens the gate and feeds the hens.')),
  V(VN, 'Vad passar i luckan?', 'lives',
    [['live','Det står ”paws” precis före. Men är det tassarna som bor där?'],['lifes','”Life” betyder liv. Hur stavas verbet som betyder bo?']],
    ['Vem är det som bor där?','Stryk ”with the black paws”. Vad är kvar?'],
    'Det är katten som bor där, inte tassarna. ”The cat” är en, alltså ”it”. Då blir det ”lives”.', RADEN('The cat with the black paws ___ next door.')),
  T('Byt ut ”I” mot ”Ali” i alla meningarna. Skriv en siffra.', 'Hur många verb får en ny form?', '3', ['three','three verbs','3 verbs'],
    [[['2','two'],'Du är nära. Räkna verben en gång till. Hur många saker gör Ali, om du tar med ”have”?'],[['1','one'],'Titta på alla verb. Vilka av dem får en ny form efter ”he”?'],[['4','four'],'Räkna bara verben, inte namnet. Vad gör Ali?']],
    ['Vilka verb finns i texten?','Skriv texten med Ali. Vad händer med ”have”, och vad händer med de andra?'],
    '”Ali has a small robot. Ali washes it and carries it to the robot club.” Tre verb får en ny form.', RAD('I have a small robot.','I wash it and carry it to the robot club.')),
  T(SN, 'Vad saknas i luckan?', 'tries', ['my cat tries'],
    [[['trys'],'Bra, du har med s. Vilken bokstav står före y? Vad händer då?'],[['try'],'Det passar till ”they”. Hur många katter är det?'],[['tryes'],'Du är nära. Bokstaven y byts ut. Mot vad?'],[['is trying'],'Så säger man om något som händer just nu. Här gäller det varje natt. Skriv ett ord. Vilket?']],
    ['Vad kan du byta ut ”my cat” mot?','Titta på bokstaven före y. Är den en vokal eller en konsonant?'],
    '”My cat” är ett djur, alltså ”it”. Före y står r, en konsonant. Då blir det ”tries”.', RAD('My cat ___ to open the fridge every night. (try)')),
  V('Förklara regeln.', 'Varför heter det ”she plays” men ”she flies”?', 'I ”play” står en vokal före y.',
    [['”Fly” handlar om flera.','Vem gör något i båda exemplen? Är det en eller flera?'],['”Fly” är ett kortare ord.','Pröva med ”buy”. Det är också kort men blir ”buys”. Vad är det som bestämmer?']],
    ['Vilken bokstav står före y i varje verb?','Vokaler är till exempel a, e och o. Jämför bokstaven före y i de två verben.'],
    'I ”play” står vokalen a före y. Då får verbet bara -s. I ”fly” står konsonanten l före y. Då byts y mot -ies.'),
  V('Byt ut personerna mot ett kort ord.', 'Vilken mening betyder samma sak?', 'They build kites and sell them.',
    [['They builds kites and sells them.','”They” stämmer. Får verbet -s efter ”they”?'],['She builds kites and sells them.','Verben stämmer med ”she”. Men hur många är det som bygger?']],
    ['Hur många personer handlar meningen om?','Vilket kort ord passar till två personer? Får verbet -s då?'],
    '”Ella and her uncle” är två, alltså ”they”. Då får verben inget -s.', RADEN('Ella and her uncle build kites and sell them.')),
  T('Ett verb i texten har fel form. Skriv det så som det ska vara. ' + NU, 'Vilket ord ska stå där?', 'cleans', ['she cleans'],
    [[['clean'],'Det är ordet som är fel. Vem gör det, och vad behöver verbet då?'],[['feeds','feed','works','work','love','loves'],'Det verbet är redan rätt i texten. Vem hör ihop med de andra verben?'],[['cleanes'],'Rätt ord! Behövs det ett e före s?']],
    ['Vem hör ihop med varje verb?','”My aunt” gör tre saker i texten. Har alla tre verben sin ändelse?'],
    'Det är ”my aunt” som gör rent, alltså ”she”. Då blir det ”cleans”. Pingvinerna är flera, så ”love” är rätt.', RAD('My aunt works at a zoo.','She feeds the penguins and clean their pool.','The penguins love fish.')),
  V('Lyssna och svara på frågan.', 'Vem spelar både schack och gitarr?', 'the person speaking',
    [['the brothers','Vad spelar bröderna? Spelar de något mer?'],['the sister','Vad spelar systern? Spelar hon något mer?']],
    ['Vad spelar bröderna, och vad spelar systern?','”Both” betyder båda. Vem säger ”I”?'],
    'Bröderna spelar schack, och systern spelar gitarr. Den som pratar säger ”I play both”, alltså båda.', LJUDEN('My brothers play chess. My sister plays the guitar. I play both.')),
  V('Välj orden som passar i luckorna, i rätt ordning. ' + NU, 'Vad passar i luckorna?', 'rings – jump – wakes',
    [['ring – jump – wakes','De två sista stämmer. Hur många klockor är det?'],['rings – jumps – wakes','Den första och den sista stämmer. Hur många är ”my cats”?'],['rings – jump – wake','De två första stämmer. Vad är det som väcker, ”that”?']],
    ['Vem eller vad gör något vid varje lucka?','Byt ut dem mot ”it” eller ”they”. ”That” är en sak här.'],
    '”The clock” är ”it”: rings. ”My cats” är ”they”: jump. ”That” är en sak, som ”it”: wakes.', RADEN('The clock ___ at six. Then my cats ___ on my bed, and that ___ me up!'))
];

omrade({ arskurs:'5', amne:'engelska', omrade:'ord-och-sprakregler', namn:'Ord och språkregler',
  vadKanDu:[
    { del:'engelska-ak5-one-many', spar:1, uppgift:M1[2] },
    { del:'engelska-ak5-he-plays', spar:1, uppgift:H1[0] },
    { del:'engelska-ak5-one-many', spar:1, uppgift:M1[6] },
    { del:'engelska-ak5-he-plays', spar:2, uppgift:H2[1] },
    { del:'engelska-ak5-one-many', spar:2, uppgift:M2[1] },
    { del:'engelska-ak5-he-plays', spar:2, uppgift:H2[4] },
    { del:'engelska-ak5-one-many', spar:3, uppgift:M3[2] },
    { del:'engelska-ak5-he-plays', spar:3, uppgift:H3[1] }
  ],
  delar:{
    'engelska-ak5-one-many': {
      titel:'One cat, two cats',
      forklaring:[
        'När det är flera står ordet i [[plural]]. De flesta engelska ord får -s: one cat, two cats. Ord som slutar på s, x, ch eller sh får -es: one bus, two buses.',
        'Slutar ordet på y? Titta på bokstaven före. Är den en [[konsonant]] byter du y mot -ies: one city, two cities. Är den en [[vokal]] lägger du bara till -s: one boy, two boys.',
        'Några ord har en egen form: man – men, woman – women, child – children, foot – feet, tooth – teeth, mouse – mice. Ordet ”sheep” är likadant i en och flera.',
        '”A” och ”an” betyder en eller ett. Du använder an före ett vokalljud: a cat, an egg. Det är ljudet direkt efter som bestämmer: a tent, an orange tent. I ”hour” är h:et tyst, så det heter an hour. Ordet ”uniform” börjar med ett j-ljud, så det heter a uniform.'
      ],
      exempel:{ titel:'Exempel: Vad blir ”one library” när det är tre?', steg:[
        'Ordet slutar på y, så jag tittar på bokstaven före.',
        'Före y står r. Det är en konsonant.',
        'Då byter jag y mot -ies.',
        'Det blir ”three libraries”, tre bibliotek.'
      ] },
      ord:{ 'plural':'Formen när det är flera, till exempel cats.','vokal':'Bokstäverna a, e, i, o och u på engelska.','konsonant':'De andra bokstäverna, till exempel b, l, r och t.' },
      antal:8,
      spar:{ 1:M1, 2:M2, 3:M3 }
    },
    'engelska-ak5-he-plays': {
      titel:'He plays, she plays',
      forklaring:[
        'Ett [[verb]] säger vad någon gör. När du berättar vad någon brukar göra står verbet i [[presens]]: I play, you play, we play, they play.',
        'Handlar det om he, she eller it får verbet -s: he plays, she plays, it plays. Det gäller också en person, ett djur eller en sak: my mum plays, the dog plays. Är det flera blir det inget -s: my friends play.',
        'Verb som slutar på o, s, x, ch eller sh får -es: go – goes, do – does, watch – watches, wash – washes.',
        'Slutar verbet på y med en [[konsonant]] före byter du y mot -ies: study – studies. Med en [[vokal]] före blir det bara -s: play – plays. Verbet have har en egen form: he has, she has, it has.'
      ],
      exempel:{ titel:'Exempel: Vilken form av ”teach” passar?', steg:[
        'Meningen är: ”My mum ___ maths.” Verbet är ”teach”, att undervisa.',
        'Vem gör det? ”My mum”. Jag kan byta ut henne mot ”she”.',
        'Efter ”she” får verbet en ändelse. ”Teach” slutar på ch, så den blir -es.',
        'Det blir: ”My mum teaches maths.”'
      ] },
      ord:{ 'verb':'Ord som säger vad någon gör, till exempel run, sleep och eat.','presens':'Nutid. På engelska används formen ”I play” om det som någon brukar göra.','vokal':'Bokstäverna a, e, i, o och u på engelska.','konsonant':'De andra bokstäverna, till exempel d, l, r och t.' },
      antal:8,
      spar:{ 1:H1, 2:H2, 3:H3 },
      skriv:{ lang:'en',
        uppgift:'Hitta på en person som har ett ovanligt djur eller en ovanlig maskin. Vad brukar de göra på en dag? Skriv 4–6 meningar på engelska i presens. Skriv också något som de gör tillsammans, med ”they”.',
        checklista:['Jag berättar om en påhittad person och ett djur eller en maskin.','Jag har minst tre verb med -s, till exempel efter ”he”, ”she” eller ”it”.','Jag har minst en mening med ”they”, och där har verbet inget -s.','Jag har skrivit 4–6 meningar.'],
        exempel:'Mira has a small robot. It wakes her up every day.',
        modell:{ 1:'Sam has a goat. The goat sleeps in the kitchen. Sam gives it apples. They play in the garden.',
          2:'Nora has a robot. It gets up at six and makes breakfast. Nora eats, and the robot washes the cups. After school they play chess. The robot often wins!',
          3:'Mr Bell has a very clever parrot. Every morning it flies to the window and watches the street. When the bus comes, the parrot shouts, and Mr Bell runs to the bus stop. In the evening they cook dinner together. Mr Bell carries the plates, and the parrot tries to steal the peas. They never have a boring day.' } }
    }
  }
});
})();
/* === SLUT: ord-och-sprakregler === */
