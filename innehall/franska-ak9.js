/* ==========================================================
   ELEVGUIDEN – FRANSKA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (franska åk 9) === */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){
/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const NR = { instr:'Skriv meningens nummer.' };
const FRAR = (...r) => FRA(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const FRATAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="fr"') });

const ABIDJAN = FRA('Deux grandes villes',
  'La capitale de la Côte d’Ivoire est Yamoussoukro. Mais la plus grande ville du pays s’appelle Abidjan. Elle se trouve dans le sud, au bord d’une lagune. Il y a des ponts, des tours modernes et un grand port. Beaucoup d’entreprises ont leurs bureaux là-bas.',
  'Yamoussoukro est plus petite et se trouve au centre du pays. Elle est la capitale depuis 1983.',
  'Le français est la langue officielle, mais on entend aussi le baoulé, le dioula et beaucoup d’autres langues. En Suède, c’est différent : la capitale est aussi la plus grande ville.');
const MAROC = FRA('Une langue sans titre',
  'Au Maroc, les langues officielles sont l’arabe et l’amazighe. Le français n’a pas ce statut. Pourtant, on l’utilise dans beaucoup d’entreprises, à l’université et sur certains panneaux.',
  'Pourquoi ? De 1912 à 1956, la France contrôlait une grande partie du pays. Après l’indépendance, le français est resté important. Selon l’OIF, presque la moitié des Marocains savent parler français (2025).',
  'En Suède aussi, on utilise une langue sans statut officiel : l’anglais. On l’entend au travail, dans les films et à l’université. Mais l’histoire n’est pas la même.');
const HAITI = FRA('Deux langues, un pays',
  'Haïti est un pays des Caraïbes. Le créole haïtien est né là-bas pendant la période coloniale. Des personnes venues d’Afrique, réduites en esclavage par les Français, travaillaient dans les plantations. Elles avaient des langues différentes, et une nouvelle langue commune s’est formée. Beaucoup de ses mots viennent du français.',
  'En 1804, Haïti est devenu indépendant. Mais pendant longtemps, l’école et les lois étaient surtout en français, une langue que beaucoup d’élèves n’entendaient pas à la maison.',
  'Depuis 1987, le créole et le français sont les deux langues officielles. Aujourd’hui, presque tous les Haïtiens parlent créole.');

const A1 = [
  V('Vad är Abidjan?', 'landets största stad',
    [['landets huvudstad','Vilken stad nämns i den första meningen?'],['en stad mitt i landet','Vilken av städerna ligger ”au centre du pays”?']],
    ['Vad står det i meningen som börjar med ”Mais”?','”La plus grande ville” = den största staden. Vilken stad gäller det?'],
    '”La plus grande ville du pays s’appelle Abidjan” = landets största stad heter Abidjan. Huvudstaden är Yamoussoukro.', ABIDJAN),
  V('Vad säger Félix om sitt land?', 'Man kan gå genom hela landet på en timme.',
    [['Man kan åka tåg genom landet på en timme.','Vad betyder ”à pied”?'],['Landet ligger en timme från Frankrike.','”En une heure” handlar om en promenad. Var börjar och slutar den?']],
    ['Är landet stort eller litet?','”À pied” betyder till fots. ”D’un bout à l’autre” betyder från ena änden till den andra.'],
    '”En une heure, je peux aller à pied d’un bout à l’autre” = på en timme kan jag gå från ena änden till den andra. Monaco är ett av världens minsta länder, och franska är officiellt språk där.', HOR('Salut, je m’appelle Félix et j’habite à Monaco. Mon pays est très petit : en une heure, je peux aller à pied d’un bout à l’autre !')),
  S('Skriv verbet som saknas. Det betyder talar.', 'parle', [],
    [['parlent','”On” betyder man. Böjs verbet som efter ”il” eller som efter ”ils”?'],['parler','Det är infinitiv. Vilken ändelse har verbet efter ”on”?'],['parles','Den formen hör till ”tu”. Vilken ändelse har verbet efter ”on”?'],['dit','Det betyder säger. Vilket verb använder man om språk?']],
    ['Vad gör man med ett språk?','”On” betyder man. Verbet får samma form som efter ”il” och ”elle”.'],
    'À Lausanne, on parle français = i Lausanne talar man franska. Efter ”on” står verbet i samma form som efter ”il” och ”elle”.', 'Verbet slutar på -er i infinitiv. Vilken ändelse får det efter ”on”?', FRA(null, 'En Suisse, il y a plusieurs langues. À Lausanne, on ___ français, et à Zurich, allemand.')),
  E('Vilket ord gör att meningen stämmer med talen i tabellen?', 'plus',
    [['moins','Det betyder mindre eller färre. Vilket land har det högre talet?'],['aussi','Tillsammans med ”que” betyder det lika. Är talen lika?']],
    ['Vilket land har flest invånare?','”… d’habitants que” jämför två tal. Senegal står först i meningen. Är dess tal högre eller lägre?'],
    'Le Sénégal a plus d’habitants que la Suède = Senegal har fler invånare än Sverige, 19 miljoner mot 11 miljoner.', { figure: FRATAB('Habitants, en millions (2025)', ['Pays','Habitants'], [['le Sénégal','environ 19'],['la Suède','environ 11']]).figure + FRA(null, 'Le Sénégal a ___ d’habitants que la Suède.').figure }),
  V('Olivia bor i Québec. Vad betyder svaret ”Bienvenue” här?', 'ingen orsak',
    [['välkommen hit','Så används ordet när någon kommer. Men vad har Théo just sagt?'],['det var trevligt att ses','Ska de skiljas åt, eller svarar Olivia på ett tack?']],
    ['Vad brukar man svara när någon säger tack?','Läs repliken före. Olivia svarar på ”merci”.'],
    'I vardagligt tal i Québec svarar en del ”bienvenue” på ett tack. ”De rien” fungerar överallt. Annars betyder ”bienvenue” välkommen.', FRA('Un chat', 'Théo : Merci pour ton aide avec les maths !', 'Olivia : Bienvenue !')),
  N('En mening är en åsikt och inget faktum. Vilken?', 2,
    [[1,'Det går att kontrollera på en karta. Vilken mening går inte att kontrollera?'],[3,'Det går att slå upp. Vilken mening beror på vem man frågar?']],
    ['Vad går att slå upp, och vad beror på vem man frågar?','Leta efter ett ord som säger vad någon tycker om något.'],
    'Mening 2 är en åsikt: ”la plus belle langue du monde” = världens vackraste språk. Vad som är vackrast går inte att slå upp.', { ...FRAR('La Martinique se trouve dans les Caraïbes.','Le français est la plus belle langue du monde.','Le Luxembourg a une frontière avec la France.'), ...NR }),
  N('Hur många språk använder Exaucé en vanlig vecka?', 3,
    [[2,'Språket på gatan och språket i skolan är två. Vilket språk talas med ”ma grand-mère”?'],[1,'Franskan används i skolan. Vilka andra språk hör du?'],[4,'Du kan ha räknat ett språk två gånger. Vilka språknamn hör du?']],
    ['Var är Exaucé, och vem är med?','Lyssna efter tre platser eller personer: ”dans la rue”, ”à l’école” och ”avec ma grand-mère”.'],
    'Lingala på gatan, franska i skolan och kikongo med mormor eller farmor: tre språk. Många i Kongo-Kinshasa använder flera språk varje dag.', HOR('Moi, c’est Exaucé, et j’habite à Kinshasa. Dans la rue, avec mes amis, c’est le lingala. À l’école, les livres et les examens sont en français. Et avec ma grand-mère, c’est toujours le kikongo.')),
  V('Vilket påstående om La Réunion stämmer?', 'Ön hör till Frankrike men ligger långt därifrån.',
    [['Ön hör till Madagaskar och har egna pengar.','Vilka pengar nämns i texten, och vilket land hör ön till?'],['Ön ligger utanför Frankrikes kust i Europa.','I vilket hav ligger ön?']],
    ['Vad står det efter ordet ”mais”?','”Une région de France” = en del av Frankrike. Var ligger ön?'],
    'La Réunion ligger i Indiska oceanen, öster om Madagaskar, men är en del av Frankrike. Därför betalar man med euro där.', FRA('La Réunion', 'L’île de La Réunion se trouve dans l’océan Indien, à l’est de Madagascar. Elle est à plus de 9 000 kilomètres de Paris, mais c’est une région de France. On paie en euros.')),
  E('Den andra meningen visar en likhet. Vilket ord passar i luckan?', 'aussi',
    [['mais','Det betyder men och visar en skillnad. Är länderna lika eller olika här?'],['moins','Det betyder mindre. Jämförs två tal i meningen?']],
    ['Har båda platserna öar, eller bara en av dem?','Ordet betyder också.'],
    'En Polynésie française, il y a aussi des îles = i Franska Polynesien finns det också öar. ”Aussi” visar en likhet, ”mais” en skillnad.', FRA(null, 'En Suède, il y a beaucoup d’îles.', 'En Polynésie française, il y a ___ des îles.'))
];

const A2 = [
  V('Vilken roll har franskan i Marocko, enligt texten?', 'ungefär som engelskan i Sverige',
    [['ungefär som svenskan i Sverige','Svenskan är huvudspråk i Sverige. Vilken ställning har franskan i Marocko?'],['ungefär som arabiskan i Marocko','Vilka två språk är officiella där? Är franskan ett av dem?']],
    ['Vilket språk i Sverige jämför texten med?','Läs det sista stycket. ”Une langue sans statut officiel” = ett språk utan officiell ställning.'],
    '”En Suède aussi, on utilise une langue sans statut officiel : l’anglais.” Båda språken används mycket utan att vara officiella.', MAROC),
  E('Meningen visar en skillnad. Vilka ord passar i luckan?', 'alors que',
    [['parce que','Det betyder därför att. Är det ena orsaken till det andra?'],['comme','Det betyder som och visar en likhet. Är städerna lika?']],
    ['Talar man samma språk i de två städerna?','Orden i luckan betyder medan och ställer två saker mot varandra.'],
    '”Alors que” = medan: franska är huvudspråk i Genève, medan tyska är huvudspråk i Zürich. Före vokal blir det ”alors qu’”.', FRA(null, 'Le français est la langue principale de Genève, ___ l’allemand est la langue principale de Zurich.')),
  V('Vad har Élise och brevvännen gemensamt?', 'Båda har samma uppgift i franska.',
    [['Båda åker metro till skolan.','Vem av dem åker metro? Säger Élise hur brevvännen åker?'],['Båda har vinterkläder i december.','Hur varmt är det i Papeete?']],
    ['Vilka saker är olika, enligt Élise?','Lyssna efter ”le même devoir”. Vad betyder ”même”?'],
    '”On a le même devoir de français” = vi har samma läxa i franska. Vädret är däremot olika: minus tolv i Montréal och trettio grader i Papeete.', HOR('Je m’appelle Élise et j’habite à Montréal. En décembre, je prends le métro, parce qu’il fait moins douze. Ma correspondante habite à Papeete, en Polynésie française. Là-bas, il fait trente degrés ! Mais cette semaine, on a le même devoir de français.')),
  S('Landet heter ”les Comores” på franska. Skriv det lilla ordet som saknas.', 'aux', [],
    [['au','Det passar till ett land som heter ”le”. Vilken artikel har Comores?'],['en','Det passar till ett land som heter ”la”. Vilken artikel har Comores?'],['à les','Rätt tanke. Men vad händer när ”à” och ”les” möts?'],['les','Det är artikeln. Vilket ord behövs också för att säga var någon bor?'],['à','Det passar ensamt till städer. Vad blir det tillsammans med ”les”?']],
    ['Är landets namn i singular eller plural?','”À” och ”le” smälter ihop till ”au”. Något liknande händer med ”à” och ”les”.'],
    'Ma tante habite aux Comores = min moster eller faster bor på Komorerna. à + le = au, à + les = aux. ”La”-länder får en: en Belgique.', 'Titta på artikeln i landets namn. Vad blir ”à” tillsammans med den?', FRA(null, 'Ma tante habite ___ Comores, un pays de l’océan Indien. Là-bas, le français est une des langues officielles.')),
  V('Hur kom franskan till Kongo-Kinshasa, enligt texten?', 'med den belgiska kolonialmakten',
    [['med den franska kolonialmakten','Vilket land nämns i den första meningen?'],['med skolorna efter 1960','Vad hände 1960? Fanns språket där redan?']],
    ['Vilket land styrde Kongo fram till 1960?','”Une colonie belge” – vilket land hör adjektivet ”belge” till?'],
    '”Une colonie belge jusqu’en 1960” = en belgisk koloni till 1960. Efter självständigheten blev franskan kvar som officiellt språk.', FRA('Un grand pays francophone', 'La République démocratique du Congo a été une colonie belge jusqu’en 1960. Après l’indépendance, le français est resté la langue officielle. Le lingala, le swahili, le kikongo et le tshiluba sont des langues nationales. À Kinshasa, on entend souvent plusieurs langues dans la même conversation.')),
  E('Vilken mening har rätt stora och små bokstäver?', 'Beaucoup de Belges parlent français.',
    [['Beaucoup de belges parlent français.','Språket är rätt. Men hur skrivs ordet för personerna från ett land?'],['Beaucoup de Belges parlent Français.','Personerna är rätt. Men hur skrivs språk på franska?']],
    ['Vilket ord är personer, och vilket är ett språk?','På franska skrivs personer från ett land och språk på olika sätt.'],
    'Personer från ett land har stor bokstav: les Belges. Språk och adjektiv har liten bokstav: le français, un café belge.'),
  V('Vad önskar personen från Québec i slutet?', 'trevlig helg',
    [['trevlig semester','Det är fredag. Hur länge är de lediga?'],['lycka till med provet','Nämner rösten något prov? Vilken dag är det i dag?']],
    ['Vilken dag är det, och vad händer i morgon?','”La fin” är slutet och ”la semaine” är veckan. Vad kallar vi slutet på veckan?'],
    '”Bonne fin de semaine !” = trevlig helg! I Québec säger man ”la fin de semaine”, i Frankrike ”le week-end”.', HOR('Enfin, c’est vendredi ! Demain, je vais au lac avec mes cousins. Dimanche, on répare notre vieille cabane. Bonne fin de semaine à tous !')),
  V('Varför är franskan viktig i Marocko i dag? Vilken orsak nämner texten?', 'Frankrike styrde en stor del av landet förr.',
    [['Lagen säger att alla ska kunna franska.','Vad står det om språkens ställning i det första stycket?'],['Franska är marockanernas vanligaste modersmål.','Texten skriver ”savent parler”, kan tala. Är det samma sak som modersmål?']],
    ['Vad kommer efter frågan ”Pourquoi ?”','”Contrôlait” betyder kontrollerade. Vilka år gäller det?'],
    '”De 1912 à 1956, la France contrôlait une grande partie du pays.” Efter självständigheten fortsatte franskan att vara viktig.', MAROC),
  E('Quelle ville est plus loin de Paris que Genève, mais moins loin que Montréal ?', 'Dakar',
    [['Genève','Genève ligger närmast Paris. Vilken stad ligger längre bort, men inte längst?'],['Montréal','Montréal ligger längst bort i tabellen. Vilken stad ligger mellan de två andra?']],
    ['Vad betyder ”plus … que” och ”moins … que”?','”Loin de” betyder långt från. Vilket tal ligger i mitten?'],
    'Dakar ligger ungefär 4 200 kilometer från Paris: längre bort än Genève men inte så långt bort som Montréal.', { ...FRATAB('De Paris en avion', ['Ville','Distance'], [['Genève','environ 400 km'],['Dakar','environ 4\u00a0200 km'],['Montréal','environ 5\u00a0500 km']]), lang:'fr' })
];

const A3 = [
  V('Varför står det troligen ”ARRÊT” på skyltarna i Québec?', 'Många vill att franskan ska synas och leva kvar.',
    [['Skylten har en annan betydelse där än i Frankrike.','Vad ska man göra vid skylten? Är det olika i Québec och Frankrike?'],['Folk i områdena runt Québec talar mest franska.','Vilket språk talar man ”autour du Québec”?']],
    ['Vilket språk talar man runt Québec?','”Protéger” liknar engelskans protect. Vad vill många skydda?'],
    '”Beaucoup de Québécois veulent protéger le français” = många i Québec vill skydda franskan. ”Arrêt” betyder stopp. Texten säger inte orsaken rakt ut, men man kan dra den slutsatsen.', FRA('Un panneau rouge', 'En France, on lit « STOP » sur ce panneau. Au Québec, on lit presque toujours « ARRÊT ». Autour du Québec, on parle surtout anglais, et beaucoup de Québécois veulent protéger le français.')),
  V('Vilken följd fick det att skolan i Haiti länge mest var på franska?', 'Många elever mötte ett språk de inte hörde hemma.',
    [['Många elever glömde kreolskan när de blev vuxna.','Hur många talar kreolska i dag, enligt texten?'],['Alla familjer började tala franska med barnen.','Texten skriver ”n’entendaient pas à la maison”. Vad betyder det?']],
    ['Vad står det om eleverna i det andra stycket?','”N’entendaient pas à la maison” = hörde inte hemma. Vilket språk gäller det?'],
    'Skolan var mest på franska, ”une langue que beaucoup d’élèves n’entendaient pas à la maison” = ett språk som många elever inte hörde hemma.', HAITI),
  L('Ordna händelserna i Québec från äldst till nyast.', ['Un siècle et demi plus tard, les Britanniques ont pris la ville.','En 1608, des Français ont fondé la ville de Québec.','Des peuples autochtones vivaient dans la région bien avant l’arrivée des Français.','Aujourd’hui, le français est la langue officielle du Québec.'], 'CBAD',
    ['Vilka fanns där först, och vad gäller i dag?','”Un siècle et demi” betyder ett och ett halvt århundrade. Efter vilken händelse räknar man?'],
    'Ursprungsfolken bodde där först (C). Fransmän grundade staden 1608 (B), britterna tog den ungefär 150 år senare (A), och i dag är franskan officiellt språk (D).', 'Leta efter tidsorden ”en 1608”, ”plus tard”, ”avant” och ”aujourd’hui”. Vad hände före 1608?'),
  V('Vad ändrades i Haiti 1987?', 'Kreolskan blev officiell vid sidan av franskan.',
    [['Franskan slutade vara officiellt språk.','Hur många officiella språk nämns efter ”Depuis 1987”?'],['De flesta i landet lärde sig kreolska.','Talade folk kreolska redan före 1987, enligt texten?']],
    ['Vilka språk nämns i meningen med årtalet 1987?','”Les deux langues officielles” = de två officiella språken. Vilket av dem hade varit mest i skolan och lagarna förut?'],
    'Sedan 1987 är både kreolska och franska officiella. Folk talade kreolska långt tidigare. Det var språkets ställning i lagen som ändrades.', HAITI),
  S('Jämför talen. Skriv ordet som saknas.', 'moins', ['beaucoup moins','bien moins'],
    [['plus','Läs vilken ö som står först. Är den större eller mindre än den andra?'],['aussi','Tillsammans med ”que” betyder det lika. Är talen lika?'],['petite','Det betyder liten. Men adjektivet ”grande” står redan där. Vilket ord behövs framför det?'],['petit','Det betyder liten. Men adjektivet ”grande” står redan där. Vilket ord behövs framför det?']],
    ['Vilken ö är subjekt i den sista meningen?','Meningen ska säga att ön är mindre, men adjektivet är ”grande”. Vilket ord är motsatsen till ”plus”?'],
    'La Martinique est moins grande que La Réunion = Martinique är mindre än La Réunion. plus … que = mer än, moins … que = mindre än.', 'Martinique har det lägre talet. Vilket ord betyder mindre, framför ett adjektiv?', FRA(null, 'La Réunion fait environ 2\u00a0500 km². La Martinique fait environ 1\u00a0100 km².', 'La Martinique est donc ___ grande que La Réunion.')),
  V('Franska är officiellt språk i alla tre länderna. Vilken slutsats kan man dra av tabellen?', 'Ett officiellt språk är inte alltid ett språk som alla kan.',
    [['De flesta i alla tre länderna kan franska.','I hur många av länderna är andelen över 50 procent?'],['Franska kommer snart att försvinna i Senegal.','Visar tabellen en förändring över tid eller bara ett år?']],
    ['Vad visar procenttalen?','Hade alla kunnat språket, hade det stått 100 %. Vad säger det om ordet officiell?'],
    'I Elfenbenskusten kan ungefär hälften franska, i Senegal och Madagaskar färre. Språket används i lagar och skolor, men alla talar det inte.', FRATAB('Francophones (OIF, 2025)', ['Pays','% des habitants'], [['Côte d’Ivoire','52'],['Sénégal','45'],['Madagascar','39']])),
  V('Vad vill personen från Liège säga?', 'Alla har en brytning eller dialekt av något slag.',
    [['Franskan i Paris är den enda rätta.','Vem har ”un accent” enligt personen: bara de från Liège?'],['Man ska dölja sin dialekt när man reser.','Säger rösten något om att ändra sitt sätt att tala?']],
    ['Vilka har ”un accent” enligt den sista meningen?','”Tout le monde” betyder alla. Vad har alla?'],
    '”Tout le monde a un accent” = alla har en accent. Hur franskan låter beror på var man lyssnar ifrån.', HOR('Quand je suis à Paris, on me dit parfois : « Tu as un accent ! » Moi, je suis de Liège. Pour moi, ce sont les Parisiens qui ont un accent. En fait, tout le monde a un accent. C’est ça qui est intéressant !')),
  V('Emil har skrivit ”La Suède est plus grand que la Belgique”. Vad ska ändras?', '”grand” ska vara ”grande”',
    [['”plus” ska vara ”très”','”Très” betyder mycket. Passar det ihop med ”que”?'],['”que” ska vara ”comme”','”Plus … que” betyder mer än. Behöver det ändras?']],
    ['Heter det ”le” eller ”la” Suède?','I en jämförelse böjs adjektivet efter det land som står först.'],
    'La Suède est plus grande que la Belgique. Suède är feminint (la Suède), så adjektivet får -e: grande.'),
  V('Varför har personen på La Réunion längre ledigt i december och januari än kusinen?', 'Det är sommar där då.',
    [['Skolorna där har färre lektioner.','Säger rösten något om antalet lektioner?'],['Ön är ett eget land med egna helger.','Rösten säger ”c’est le même pays”. Vad betyder det?']],
    ['Vilken årstid nämner rösten?','Lyssna efter orsaken. Den kommer efter ”parce que”.'],
    '”Parce que c’est l’été chez nous” = för att det är sommar hos oss. La Réunion ligger på södra halvklotet, så årstiderna är omvända.', HOR('J’habite à La Réunion. En décembre et en janvier, nous avons environ six semaines de vacances, parce que c’est l’été chez nous. Mon cousin habite à Lille, dans le nord de la France. Il a seulement deux semaines à Noël. Et pourtant, c’est le même pays !'))
];

omrade({ arskurs:9, amne:'franska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'franska-ak9-lander-och-kultur', spar:1, uppgift:A1[2] },
    { del:'franska-ak9-lander-och-kultur', spar:1, uppgift:A1[8] },
    { del:'franska-ak9-lander-och-kultur', spar:2, uppgift:A2[1] },
    { del:'franska-ak9-lander-och-kultur', spar:2, uppgift:A2[4] },
    { del:'franska-ak9-lander-och-kultur', spar:3, uppgift:A3[5] },
    { del:'franska-ak9-lander-och-kultur', spar:3, uppgift:A3[7] }
  ],
  delar:{
    'franska-ak9-lander-och-kultur': {
      titel:'Franska: La francophonie',
      forklaring:[
        'Omkring 396 miljoner människor talar franska (OIF, 2025), och ungefär 65 procent av dem bor i Afrika. I de flesta länder används flera språk sida vid sida.',
        'Franskan spreds till stor del genom kolonier. Frankrike och Belgien styrde länder i bland annat Afrika och Amerika, ofta med våld. Efter [[l’indépendance]] behöll många länder franskan som [[langue officielle|la langue officielle]].',
        'Jämför så här. Likhet: aussi (också), comme (som). Skillnad: mais (men), [[alors que]] (medan). Större och mindre: plus grand que, moins grand que. Antal: plus d’habitants que, moins d’habitants que.',
        'Skriv rättvist om människor. ”Tous les Belges” är nästan aldrig sant. Skriv hellre ”beaucoup de Belges”, ”certains” (en del) eller [[la plupart]] (de flesta).'
      ],
      exempel:{ titel:'Exempel: jämför Burundi och Sverige', steg:[
        'Börja med ett faktum: Le Burundi est un petit pays d’Afrique.',
        'Visa en likhet med ”aussi”: En Suède, il y a de grands lacs. Au Burundi, il y a aussi un très grand lac.',
        'Visa en skillnad med ”alors que”: La Suède a une longue côte, alors que le Burundi n’a pas de côte.',
        'Skriv om människor med ett försiktigt ord: Beaucoup de Burundais parlent kirundi à la maison.'
      ] },
      ord:{
        'la langue officielle':'det officiella språket, som används i lagar och av myndigheter',
        'l’indépendance':'självständigheten (feminint)',
        'la plupart':'de flesta: la plupart des élèves',
        'alors que':'medan, visar en skillnad',
        'le pays':'landet. Ordet är likadant i plural: les pays.',
        'l’habitant':'invånaren (maskulint: un habitant)',
        'l’accent':'brytningen eller dialekten, men också tecknet i é och è (maskulint: un accent)',
        'le statut':'ställningen, till exempel ett språks ställning i lagen',
        'selon':'enligt: selon l’OIF. OIF är de fransktalande ländernas organisation.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'En påhittad skola i Sverige söker en vänklass i ett fransktalande område. Skriv ett förslag på franska till skolans rektor, 6–8 meningar. Välj en plats, berätta om den och jämför med Sverige. Du får använda fakta från listan.\n\nElfenbenskusten: största stad Abidjan, officiellt språk franska, många andra språk, varmt hela året.\nQuébec: provins i Kanada, officiellt språk franska, lång vinter, stor flod (le Saint-Laurent).\nLa Réunion: fransk ö i Indiska oceanen, euro, en vulkan, vinter i juli.\nSverige: svenska, kronor, lång vinter, vinter i januari.',
        checklista:['Jag har skrivit 6–8 meningar.','Jag har med en likhet, till exempel med ”aussi” eller ”comme”.','Jag har med en skillnad med ”mais” eller ”alors que”.','Jag använder ”plus … que” eller ”moins … que”.','Skriver jag om människor använder jag ett försiktigt ord, till exempel ”beaucoup de”.'],
        exempel:'Bonjour ! Je propose une classe à … C’est …',
        modell:{
          1:'Bonjour ! Je propose une classe au Québec. Le Québec est une province du Canada. L’hiver est long, comme en Suède. Il y a aussi beaucoup de neige. Mais au Québec, on parle français. Le Québec est plus grand que la Suède. Beaucoup de Québécois parlent aussi anglais.',
          2:'Bonjour ! Je propose une classe à La Réunion. C’est une île française dans l’océan Indien. Là-bas, on paie en euros, alors qu’en Suède, on paie en couronnes. La Réunion est beaucoup plus petite que la Suède, mais il y a un volcan ! En juillet, c’est l’hiver, et chez nous, c’est l’été. Beaucoup d’élèves apprennent l’anglais, comme ici. Nous pouvons échanger des photos des deux saisons.',
          3:'Bonjour ! Je propose une classe à Abidjan, en Côte d’Ivoire. C’est la plus grande ville du pays, et elle est plus grande que Stockholm. Le français est la langue officielle, mais beaucoup d’habitants parlent aussi une autre langue à la maison. C’est comme dans notre école, où certains élèves parlent deux ou trois langues. En janvier, il fait très chaud à Abidjan, alors que nous avons souvent de la neige. Nous pouvons donc comparer nos journées. Et nous allons parler plus de français que pendant les cours !' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (franska åk 9) === */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){
/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const NR = { instr:'Skriv meningens nummer.' };
const FRAR = (...r) => FRA(null, ...r.map((x, i) => `${i + 1}. ${x}`));

const MUR = FRA('Cent poissons',
  'Samedi, la classe d’Aminata a peint un mur près de l’école, à Dakar. Le thème était la mer. Le matin, tout le monde a travaillé vite. Mais à midi, il n’y avait plus de peinture bleue, et la moitié du mur était encore blanche.',
  '« C’est fini, a dit Moussa. On rentre. »',
  'À ce moment-là, les enfants de l’école maternelle sont arrivés. Ils ont mis leurs mains dans la peinture jaune, puis sur le mur blanc. Aminata a regardé les petites mains. Elle a pris un pinceau et elle a ajouté des yeux et des queues.',
  'Maintenant, la mer est petite, mais il y a cent poissons.');
const RADIO = FRA('La météo de Koffi',
  'Koffi, quinze ans, fait un stage dans une petite radio d’Abidjan. Mardi, le présentateur était malade. La directrice a dit : « Koffi, tu lis la météo dans deux minutes ! »',
  'Koffi a pris une feuille sur la table et il a commencé : « Bonjour à tous ! Demain, coupez trois oignons. » Il s’est arrêté. Ce n’était pas la météo, c’était une recette !',
  'Koffi a regardé par la fenêtre. « Et si les oignons vous font pleurer, sortez : il fait beau et il y a du soleil ! » Dans le studio, tout le monde a ri.',
  'Le lendemain, vingt auditeurs ont téléphoné à la radio. Ils voulaient la suite de la recette.');
const NEIGE = FRA('Le fantôme de la rue Blanche',
  'Il a neigé toute la nuit à Montréal. Le matin, monsieur Tremblay, quatre-vingts ans, a ouvert sa porte avec une pelle à la main. Surprise ! Devant sa maison, il n’y avait plus de neige. Le lendemain, c’était la même chose.',
  'Le troisième jour, monsieur Tremblay s’est levé à cinq heures et il a attendu derrière le rideau. Alors, il a vu Samira, sa nouvelle voisine de quinze ans, avec une grosse pelle. Il n’est pas sorti. Il a souri et il est allé dans la cuisine.',
  'Le quatrième jour, Samira a trouvé un thermos devant la maison. À côté, il y avait un petit mot : « Le chocolat est chaud. Merci, cher fantôme ! »',
  'Samira a regardé la fenêtre. Le rideau a bougé.');

const A1 = [
  V('Vad hände med tröjan?', 'Den krympte.',
    [['Den gick sönder.','Säger rösten att det blev hål i den? Hur såg den ut efteråt?'],['Den bytte färg.','Nämner rösten någon färg? Vilket adjektiv kommer efter ”tout”?']],
    ['Hur såg tröjan ut efter tvätten?','”Tout petit” betyder alldeles liten. Vem har tröjan nu?'],
    '”Il était tout petit” = den var alldeles liten. Tröjan krympte i tvättmaskinen, och nu är det lillebror som har den.', HOR('J’ai mis mon pull dans la machine à laver. Une heure après, il était tout petit ! Maintenant, c’est mon petit frère qui porte ce pull.')),
  V('Vad betyder ”un pinceau” i berättelsen?', 'en pensel',
    [['en penna','En blyertspenna heter ”un crayon” och en bläckpenna ”un stylo”. Vad använder man tillsammans med målarfärg?'],['en hink','Vad gör Aminata med saken? Går det att måla ögon med en hink?']],
    ['Vad gör Aminata direkt efter att ha tagit saken?','Läs hela meningen med ordet. Aminata lägger till små detaljer på väggen, som ögon.'],
    '”Elle a pris un pinceau et elle a ajouté des yeux” = Aminata tog en pensel och målade dit ögon. Meningen runt ordet hjälper dig att gissa.', MUR),
  E('Quand est-ce que la classe a peint le mur ?', 'samedi',
    [['à Dakar','Det svarar på frågan ”où”, var. Vad frågar man med ”quand”?'],['avec de la peinture bleue','Det svarar på frågan hur. Vad frågar man med ”quand”?']],
    ['Vad betyder frågeordet ”quand”?','Du söker en tid. Titta i början av berättelsen.'],
    'Quand = när. ”Samedi, la classe d’Aminata a peint un mur” = i lördags målade klassen en vägg. Où = var, qui = vem.', { ...MUR, lang:'fr' }),
  V('Vad är problemet klockan tolv?', 'Den blå färgen är slut.',
    [['Väggen är för liten för alla.','Hur mycket av väggen är inte målad än?'],['Klassen har målat med fel färg.','Vad säger texten om ”peinture bleue”: att den är fel eller att den saknas?']],
    ['Vad händer i meningen som börjar med ”Mais à midi”?','”Il n’y avait plus de” = det fanns inte mer. Vad fanns det inte mer av?'],
    '”Il n’y avait plus de peinture bleue” = det fanns ingen blå färg kvar, och halva väggen var fortfarande vit.', MUR),
  S('Skriv frågeordet som saknas. Det betyder varför.', 'pourquoi', [],
    [['parce que','Så börjar svaret, därför att. Vad är frågeordet?'],['quand','Det betyder när. Svaret ger en orsak. Vilket frågeord passar?'],['comment','Det betyder hur. Svaret ger en orsak. Vilket frågeord passar?'],['qui','Det betyder vem. Svaret ger en orsak. Vilket frågeord passar?']],
    ['Vad berättar svaret: en tid, en person eller en orsak?','Frågeordet hör ihop med ”parce que” och har åtta bokstäver.'],
    'Pourquoi = varför. Svaret börjar ofta med parce que, därför att.', 'Svaret är en orsak. Vilket franskt frågeord betyder varför?', FRA(null, '— ___ est-ce que tu ris ?', '— Parce que le chien a pris ta chaussure !')),
  L('Ordna meningarna så att det blir en berättelse.', ['Elle est restée collée au plafond.','Le soir, elle est tombée dans la salade.','Théo a lancé une crêpe très haut.'], 'CAB',
    ['Vilken mening berättar vem det handlar om?','”Elle” pekar på pannkakan. Var hamnar den först, och var hamnar den på kvällen?'],
    'Théo kastar en pannkaka (C), den fastnar i taket (A), och på kvällen faller den ner i salladen (B).', 'Pannkakan måste kastas innan den kan fastna. Vad händer sist, på kvällen?'),
  V('Vad gör Aminata av de små händerna på väggen?', 'fiskar',
    [['blommor','Aminata lägger till ögon. Har blommor ögon?'],['vågor','Vad är det till slut hundra stycken av i havet?']],
    ['Vad målar Aminata dit?','”Des yeux” är ögon och ”des queues” är svansar eller stjärtar. Vad är väggens tema?'],
    'Med ögon och stjärtar blir de gula händerna fiskar: ”il y a cent poissons” = det finns hundra fiskar.', MUR),
  V('Hur slutar telefonsamtalet?', 'Personen beställer mat.',
    [['Personen köper cykeln.','Vart kom samtalet egentligen?'],['Personen lägger på direkt.','Vad händer efter ordet ”finalement”?']],
    ['Vem svarade i telefonen?','”Finalement” betyder till slut. Vad gör personen då?'],
    '”Finalement, j’ai commandé une pizza” = till slut beställde jag en pizza. Numret gick till en pizzeria.', HOR('J’ai lu une annonce : un vélo rouge, pas cher. J’ai téléphoné, mais c’était le numéro d’une pizzeria ! On a bien rigolé. Finalement, j’ai commandé une pizza.')),
  V('En berättelse börjar så här. Vad får du veta?', 'Det fanns ett piano på tåget.',
    [['Det finns ett piano på tåget nu.','”Il y a” är nutid. Vad visar ”avait”?'],['Någon spelade piano på tåget.','Står det att någon spelar, eller bara att pianot är där?']],
    ['Är meningen i nutid eller dåtid?','”Il y a” betyder det finns. ”Il y avait” är samma uttryck i en annan tid.'],
    'Il y avait = det fanns. I berättelser beskriver ”il y avait” och ”c’était” hur det var.', FRA(null, 'Dans le train, il y avait un piano.'))
];

const A2 = [
  V('Varför kom vakten springande?', 'Bänken var ett konstverk.',
    [['Museet skulle stänga.','Säger vakten något om tiden? Vad säger vakten om bänken?'],['Bänken var trasig.','Hur beskrivs bänken: ”moderne” eller trasig?']],
    ['Vad gjorde personen med bänken?','”Une œuvre d’art” – vilket ord känner du igen från engelskan?'],
    '”C’est une œuvre d’art !” = det är ett konstverk! Personen hade satt sig på något som man bara skulle titta på.', HOR('Au musée, j’étais fatiguée et j’ai vu un banc très moderne. Je me suis assise. Un gardien est arrivé en courant. Il a dit : « Mademoiselle, levez-vous, s’il vous plaît ! C’est une œuvre d’art ! »')),
  V('Varför säger Koffi något om lök i radion?', 'Koffi har fått tag i fel papper.',
    [['Koffi vill vara rolig i radion.','Vad händer med Koffi efter den första meningen? Var den planerad?'],['Koffi ska läsa upp ett recept på tisdagar.','Vad hade chefen bett Koffi att läsa?']],
    ['Vad skulle Koffi läsa, och vad stod det på pappret?','”Une recette” är ett recept. Var kom pappret ifrån?'],
    'Koffi tog ett papper på bordet, men ”ce n’était pas la météo, c’était une recette” = det var inte väderrapporten, det var ett recept.', RADIO),
  V('Vad är det som läggs i väskan?', 'bollen',
    [['Hugo','”Il” är den som gör något. Vad pekar ”l’” på: den som gör eller det som flyttas?'],['skorna','Var låg skorna redan? Och är ”l’” en eller flera saker?']],
    ['Vad fick Hugo av Lina?','”L’” i ”il l’a mis” ersätter en sak som just har nämnts. Vilken sak är det?'],
    '”Il l’a mis dans son sac” = Hugo lade den i sin väska. ”Il” är Hugo och ”l’” är bollen, le ballon.', FRA(null, 'Lina a donné le ballon à Hugo. Il l’a mis dans son sac, à côté de ses chaussures.')),
  E('Comment est-ce que Koffi a trouvé la vraie météo ?', 'Il a regardé dehors.',
    [['Il a demandé à la directrice.','Vad gör Koffi direkt efter att ha slutat läsa?'],['Il a lu une autre feuille.','Läste Koffi ett papper till, eller gjorde Koffi något annat?']],
    ['Vad gör Koffi när misstaget upptäcks?','”Comment” betyder hur. Leta efter ordet ”fenêtre”, fönster.'],
    '”Koffi a regardé par la fenêtre” = Koffi tittade ut genom fönstret och såg att solen sken.', { ...RADIO, lang:'fr' }),
  S('Skriv ordet som saknas. Det betyder person i en berättelse och börjar på p.', 'personnage', ['le personnage'],
    [['personne','Det betyder person, eller ingen. En person i en bok eller film har ett längre ord. Hur slutar det?'],['personnalité','Det är någons personlighet. Vad heter en figur i en berättelse?'],['prince','Det kan vara en roll i en saga. Men vilket ord passar för alla figurer i en berättelse?']],
    ['Vem är flickan i boken: den som skriver eller den som det handlar om?','Ordet börjar som ”personne” men slutar på -age.'],
    'Le personnage principal = huvudpersonen. Frågan ”Qui ?” hjälper dig att hitta le personnage i en berättelse.', 'Ordet börjar som ”person” på svenska. Vilken ändelse har det på franska?', FRA(null, 'Dans ce livre, une fille de douze ans cherche un trésor. Elle est le ___ principal de l’histoire.')),
  L('Ordna meningarna så att det blir en berättelse.', ['Alors, toute la famille a chanté « la la la » avec lui.','Le jour de la fête, il a oublié les paroles.','Depuis, on chante toujours cette version sans paroles.','Amadou a appris une chanson pour l’anniversaire de sa sœur.'], 'DBAC',
    ['Vad gör Amadou före festen?','”Depuis” betyder sedan dess. Var i berättelsen passar det?'],
    'Amadou lär sig en sång (D), glömmer orden på festen (B), familjen hjälper till (A), och sedan dess sjunger alla den versionen (C).', 'Leta efter tidsorden: ”le jour de la fête”, ”alors” och ”depuis”. Vilken mening behöver komma först?'),
  V('Vad betyder ”auditeurs” i berättelsen?', 'lyssnare',
    [['tittare','Koffi arbetar på en radio. Kan man se Koffi då?'],['kockar','De vill ha receptet. Men vad gör de när Koffi pratar?']],
    ['Vilka brukar ringa till en radiostation?','Jämför med orden audio och auditorium. Vad har de med att göra?'],
    '”Vingt auditeurs ont téléphoné à la radio” = tjugo lyssnare ringde till radion. Ord som liknar andra ord du kan hjälper dig att gissa.', RADIO),
  V('Vems telefon var det troligen?', 'lärarens',
    [['berättarens','Vad gör berättaren i texten: blir röd eller tittar på?'],['en annan elevs','Alla tittade på varandra. Men vem blev röd och gjorde något med handen?']],
    ['Vem blev röd i ansiktet?','”La main dans sa poche” = handen i fickan. Vem gjorde det, och varför?'],
    'Läraren blev röd och stoppade handen i fickan. Det står inte vems telefonen var, men man kan dra den slutsatsen.', HOR('Pendant le contrôle de maths, un téléphone a sonné. Nous avons regardé à droite, puis à gauche. Alors, le professeur est devenu tout rouge et il a mis la main dans sa poche.')),
  V('Vilken sammanfattning passar bäst?', 'Ett misstag i radion gör att många vill höra mer.',
    [['En kock i Abidjan får ett eget program om mat i radion.','Vem är Koffi: en kock eller en praktikant?'],['En väderrapport blir fel, och folk ringer för att klaga.','Varför ringer folk? Vad vill de ha?']],
    ['Vem, vilket problem och hur slutar det?','Läs slutet en gång till: ”Ils voulaient la suite de la recette.” Är de arga eller nyfikna?'],
    'Koffi läser fel papper men räddar situationen. ”Ils voulaient la suite de la recette” = de ville ha fortsättningen på receptet.', RADIO)
];

const A3 = [
  V('Varför tror berättaren inte på sin bror?', 'Det finns ett bevis i broderns ansikte.',
    [['En granne har berättat vad som hände.','Nämner rösten någon granne? Vad ser berättaren själv?'],['Brodern ändrar sin historia hela tiden.','Vad säger brodern? Säger han olika saker?']],
    ['Vad säger brodern, och vad ser berättaren?','”Du chocolat sur le nez” – vad visar det?'],
    'Brodern säger att det inte är han, men han har choklad på näsan. Det man ser går emot det som sägs.', HOR('Il manque un morceau du gâteau au chocolat. Mon petit frère a dit : « Ce n’est pas moi, je n’ai pas quitté ma chambre ! » Il avait l’air très sérieux. Mais il avait aussi du chocolat sur le nez.')),
  V('Monsieur Tremblay ser Samira från fönstret men går inte ut. Varför, troligen?', 'Han vill låta hjälpen vara en hemlighet.',
    [['Han är arg för att någon rör hans snö.','Vad gör han med munnen när han ser Samira?'],['Han är rädd för den som han ser.','Vad ställer han ut nästa dag? Gör man så om man är rädd?']],
    ['Vad gör han i stället för att gå ut?','”Il a souri” = han log. Vad händer sedan i köket, och vad står utanför dörren nästa dag?'],
    'Han ler, går till köket och gör varm choklad till nästa dag. Han tackar utan att avslöja att han vet vem det är.', NEIGE),
  V('Texterna handlar om samma händelse. Vem berättar i text B?', 'spelaren som sköt',
    [['målvakten','Vem säger ”j’ai arrêté le ballon”? Är det text A eller text B?'],['en person i publiken','Ordet ”je” finns i texten. Vad gör den personen med bollen?']],
    ['Vilket verb hör till ”je” i text B?','”J’ai tiré” = jag sköt. Vem gör det i en match?'],
    'Text B: ”J’ai tiré très fort” = jag sköt mycket hårt. Text A är målvakten, som räddade bollen (”j’ai arrêté le ballon”).', FRA('Deux voix, un match', 'A : J’ai arrêté le ballon avec le bout du pied ! Tout le monde a crié. Quelle soirée !', 'B : J’ai tiré très fort. Le ballon allait dans le but. Et puis, un pied ! Quelle malchance…')),
  S('Personen frågar hur länge de väntade. Skriv frågeordet som saknas.', 'combien', ['Combien'],
    [['comment','Det betyder hur, på vilket sätt. Vilket ord frågar om en mängd och passar före ”de temps”?'],['quand','Det betyder när. Svaret är en mängd tid, två timmar. Vilket ord frågar om hur mycket?'],['quel','Det kan stå före ett substantiv, men här står ”de” efter luckan. Vilket frågeord har ”de” efter sig?']],
    ['Är svaret en tidpunkt eller en mängd tid?','Samma ord använder man när man frågar om pris eller antal. Efter det kommer ofta ”de”.'],
    'Combien de temps … ? = hur länge? Ordagrant: hur mycket tid. Combien de personnes ? = hur många personer?', 'Luckan följs av ”de temps”. Vilket frågeord betyder hur mycket?', FRA(null, '— ___ de temps est-ce qu’ils ont attendu le bus ?', '— Deux heures, sous la pluie !')),
  V('Vad gjorde sångerskan efter konserten?', 'Hon stannade kvar och träffade publiken.',
    [['Hon vilade en timme för sig själv.','Är ”rester” samma sak som det engelska ordet ”rest”? Och vilka var med henne?'],['Hon reste vidare till nästa stad.','”Restée” liknar ett svenskt ord. Men vad betyder ”avec le public”?']],
    ['Vilka ord på svenska och engelska liknar ”restée”? Passar de betydelserna här?','”Avec le public” = med publiken. Vad gör man då i en timme?'],
    '”Elle est restée une heure avec le public” = hon stannade en timme med publiken. ”Rester” är en falsk vän: det betyder stanna kvar.', FRA(null, 'Après le concert, la chanteuse était fatiguée. Mais elle est restée une heure avec le public.')),
  E('Quand est-ce que monsieur Tremblay découvre qui est le « fantôme » ?', 'le troisième jour',
    [['le premier matin','Den morgonen blir han förvånad. Vet han då vem som har skottat?'],['le quatrième jour','Då ligger lappen redan ute. När såg han Samira?']],
    ['”Découvre” betyder upptäcker. När ser han Samira?','Leta efter meningen med ”derrière le rideau”, bakom gardinen. Vilken dag är det?'],
    '”Le troisième jour … il a vu Samira” = den tredje dagen såg han Samira. Dagen efter ställde han ut chokladen.', { ...NEIGE, lang:'fr' }),
  N('En av meningarna berättar om något som hände före de andra. Vilken?', 2,
    [[1,'Ankomsten till stranden är den första händelsen den dagen. Vilken mening handlar om en tidigare dag?'],[3,'De äter efter ankomsten. Vilken mening handlar om en tidigare dag?']],
    ['Händer allt på samma dag?','”La veille” betyder dagen innan. Berättelser hoppar ibland bakåt i tiden.'],
    '”La veille” = dagen innan. Smörgåsarna gjordes alltså före resan till stranden, fast meningen kommer efter.', { ...FRAR('Nous sommes arrivés à la plage à midi.','La veille, papa avait préparé des sandwichs.','Nous avons mangé au soleil.'), ...NR }),
  V('Vad hade berättaren missförstått?', 'Damen pratade med någon annan.',
    [['Damen talade ett annat språk.','Förstod berättaren orden? Vad svarade berättaren?'],['Damen hade satt sig på fel plats.','Säger rösten något om platsen? Vad upptäcker berättaren till sist?']],
    ['Vad ser berättaren i slutet?','”Des écouteurs” är hörlurar. Vem talade damen med då?'],
    '”Elle était au téléphone” = damen pratade i telefon. Hennes ”ça va ?” var inte till berättaren.', HOR('Dans le bus, une dame a dit : « Bonjour, ça va ? » J’ai répondu : « Très bien, merci, et vous ? » Elle a continué à parler, mais elle ne me regardait pas. Alors, j’ai vu ses écouteurs. Elle était au téléphone !')),
  V('Varför skriver monsieur Tremblay ”cher fantôme” på lappen?', 'Den som hjälper har inte visat sig.',
    [['Han tror att det spökar utanför huset.','Vem såg han genom fönstret? Vet han då vem det är?'],['Han vill skrämma den som går förbi.','Vad står bredvid lappen? Är det en vänlig sak?']],
    ['Vad är speciellt med ett spöke, som också passar in på Samira?','Han vet redan vem det är. Då är ordet ett skämt. Vad har Samira gjort i smyg?'],
    '”Un fantôme” är ett spöke. Samira har skottat utan att någon skulle se det, så han skämtar vänligt. Han vet ju redan vem det är.', NEIGE)
];

omrade({ arskurs:9, amne:'franska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'franska-ak9-lasa-en-berattelse', spar:1, uppgift:A1[4] },
    { del:'franska-ak9-lasa-en-berattelse', spar:1, uppgift:A1[7] },
    { del:'franska-ak9-lasa-en-berattelse', spar:2, uppgift:A2[2] },
    { del:'franska-ak9-lasa-en-berattelse', spar:2, uppgift:A2[8] },
    { del:'franska-ak9-lasa-en-berattelse', spar:3, uppgift:A3[4] },
    { del:'franska-ak9-lasa-en-berattelse', spar:3, uppgift:A3[1] }
  ],
  delar:{
    'franska-ak9-lasa-en-berattelse': {
      titel:'Franska: Lire une histoire',
      forklaring:[
        'Du behöver inte förstå varje ord. Börja med fyra frågor: Qui ? (vem) Où ? (var) Quand ? (när) Quel [[problème|le problème]] ? (vilket problem). Leta sedan efter slutet: Comment ça finit ?',
        'Kan du inte ett ord? Läs meningen runt om och fundera på vad som passar. Många ord liknar svenska eller engelska: téléphone, musée, animal. Men se upp för [[falska vänner|falsk vän]].',
        'I berättelser möter du två sorters dåtid. ”Il a ouvert la porte” är något som händer. ”Il faisait nuit”, ”c’était calme” och ”il y avait” beskriver hur det var runt omkring.',
        'Tidsord visar ordningen: d’abord (först), puis (sedan), [[le lendemain]] (dagen efter), [[tout à coup]] (plötsligt), à la fin (till slut).'
      ],
      exempel:{ titel:'Exempel: läs en kort berättelse', steg:[
        'Texten: ”Un soir, dans une école de Genève, Ali a présenté son projet aux parents. Tout à coup, la lumière s’est éteinte. Ali a continué dans le noir. À la fin, les applaudissements étaient très forts.”',
        'Qui ? Ali. Où ? I en skola i Genève. Quand ? ”Un soir”, en kväll.',
        'Quel problème ? Efter ”tout à coup” händer något med ”la lumière”, ljuset. Sedan står det ”dans le noir”, i mörkret. Alltså slocknade ljuset.',
        'Comment ça finit ? ”Applaudissements” liknar ordet applåder. Det gick bra ändå.'
      ] },
      ord:{
        'le personnage':'personen i en berättelse',
        'le problème':'problemet (maskulint, fast det slutar på -e)',
        'falsk vän':'ett ord som liknar ett ord i ett annat språk men betyder något annat, till exempel rester (stanna)',
        'le lendemain':'dagen efter',
        'la veille':'dagen innan',
        'tout à coup':'plötsligt',
        'la recette':'receptet',
        'la pelle':'spaden eller skyffeln',
        'le rideau':'gardinen'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'En berättelse börjar så här: ”Ce matin-là, il y avait une chaise au milieu de la place.” (”la place” = torget) Fortsätt berättelsen på franska med 6–8 egna meningar i dåtid. Hitta på vem som ser stolen, varför den står där och hur det slutar.',
        checklista:['Jag har skrivit 6–8 egna meningar.','Man får veta vem berättelsen handlar om.','Man får veta varför stolen stod där.','Jag använder minst tre verb i passé composé, till exempel ”elle a vu”.','Jag har med minst ett tidsord, till exempel ”puis” eller ”à la fin”.'],
        exempel:'Lou a regardé la chaise. Sur la chaise, il y avait …',
        modell:{
          1:'Omar a vu la chaise. Il a regardé à gauche et à droite. Il n’y avait personne. Puis sa voisine est arrivée. Elle a dit : « C’est ma nouvelle chaise, mais elle est trop lourde ! » Omar a porté la chaise avec elle jusqu’à la porte. À la fin, la voisine a dit : « Merci, Omar ! »',
          2:'Lou a arrêté son vélo. Sur la chaise, il y avait un papier : « Asseyez-vous ! » Lou a rigolé, mais elle s’est assise. Tout à coup, un garçon est sorti d’un magasin avec un appareil photo. Il faisait un projet pour son école. Lou a dit oui, et il a pris vingt photos. Puis il a rangé la chaise. À la fin, Lou a reçu une photo d’elle au milieu de la place vide.',
          3:'Monsieur Diallo, le facteur, est descendu de son vélo. La place était calme, et un chat dormait sur la chaise. À ce moment-là, une fenêtre s’est ouverte. « Ne le réveillez pas, a crié une petite fille, il n’a pas dormi depuis deux jours à cause des travaux ! » Alors, le facteur a poussé la chaise très doucement jusqu’à un arbre. Le chat a ouvert un œil, puis il l’a refermé. Le lendemain, monsieur Diallo a apporté un coussin.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (franska åk 9) === */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){
/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
/* T(fråga, svar, [godkända varianter], [[felsvar, förklaring], …], [ledtrådar], lösning, förklaring av andra fel, tillägg): ett kort ord */
const T = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => fast({ kind:'text', instr:'Skriv ett ord.', prompt, answer, accept, hints, solution,
  diagnose: raw => { const f = fel.find(x => norm(x[0]) === norm(raw)); return f ? f[1] : String(raw).trim() ? annars : null; }, ...mer });
/* O(fråga, rader, rätt ordning som 'BCAD', [ledtrådar], lösning, förklaring av fel): eleven skriver bokstäverna i ordning */
const O = (prompt, rader, ratt, hints, solution, fel, mer = {}) => { const b = ratt.split('');
  return fast({ kind:'text', instr:`Skriv bokstäverna i rätt ordning, till exempel ${b.slice().sort().join(' ')}.`, prompt,
    answer:b.join(' '), accept:[ratt, b.join(', '), b.join(','), b.join('-'), b.join(' - '), b.join(' – ')],
    figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`)), hints, solution, diagnose: raw => String(raw).trim() ? fel : null, ...mer }); };
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const NR = { instr:'Skriv meningens nummer.' };
const FRAR = (...r) => FRA(null, ...r.map((x, i) => `${i + 1}. ${x}`));

const SALON = FRA('Le week-end de Grâce, Kinshasa',
  'Samedi, j’ai aidé mon oncle dans son salon de coiffure. J’ai lavé des serviettes et j’ai préparé du thé pour les clients. À quatre heures, il a commencé à pleuvoir très fort. Personne ne voulait sortir ! Un client a pris sa guitare, et nous avons tous chanté.',
  'Dimanche, je suis allée au stade avec ma tante. Notre équipe a perdu, mais l’ambiance était super. Le soir, j’étais fatiguée, alors j’ai écouté la radio dans mon lit.');
const BAIGNOIRE = FRA('La course de Fribourg',
  'Samedi, mon grand-père et moi, nous avons participé à une course de voitures sans moteur, près de Fribourg, en Suisse. Nous avons construit notre voiture avec une vieille baignoire ! Au départ, tout le monde a ri.',
  'Dans le premier virage, nous avons perdu une roue. Nous sommes arrivés derniers. Mais le public a adoré notre baignoire, et nous avons gagné le prix de la voiture la plus drôle.',
  'Dimanche, nous avons dormi jusqu’à dix heures. Puis nous avons mis la baignoire dans le jardin. Maintenant, il y a des fleurs dedans.');
const ECRAN = FRA('Un dimanche sans écran',
  'Dimanche, dans ma famille, nous avons essayé une journée sans écran. Ma mère a mis tous les téléphones dans une boîte. À midi, mon frère et moi, nous avons fait une soupe avec les légumes du frigo. Elle était verte et un peu bizarre, mais nous avons tout mangé.',
  'L’après-midi, nous sommes allés au parc à pied. Nous n’avions pas de montre, et quand nous sommes rentrés, il faisait déjà nuit.',
  'Le plus drôle ? Le soir, ma mère a ouvert la boîte la première. « C’est juste pour la météo », a-t-elle dit. La prochaine fois, nous allons prendre une montre !');

const A1 = [
  E('Meningen är i dåtid. Vilken form passar i luckan?', 'avez',
    [['êtes','”Manger” handlar inte om att gå, komma eller stanna. Vilket hjälpverb tar det då?'],['avons','Rätt verb, men den formen hör till ”nous”. Vilken form hör till ”vous”?']],
    ['Vem är subjektet i meningen?','De flesta verb tar ”avoir”: j’ai, tu as, il a … Vilken form kommer efter ”vous”?'],
    'Vous avez mangé dehors samedi ? = åt ni ute i lördags? Passé composé = avoir i presens + particip.', FRA(null, '— Vous ___ mangé dehors samedi ?', '— Oui, sous un arbre.')),
  V('Vad använde personen pengarna till?', 'biobiljetter',
    [['en tvätt av bilen','Det var arbetet som gav pengarna. Vad hände med dem på söndagen?'],['en present till en släkting','Vem fick pengarna av vem?']],
    ['Vad hände på lördagen, och vad hände på söndagen?','”J’ai acheté” = jag köpte. Vad kommer efter de orden?'],
    '”J’ai acheté deux places de cinéma” = jag köpte två biobiljetter. ”Une place” kan vara en plats, ett torg eller en biljett till bio.', HOR('Samedi matin, j’ai lavé la voiture de mon oncle, et il m’a donné vingt euros. Dimanche, j’ai acheté deux places de cinéma, pour ma copine et moi.')),
  V('Vad gjorde Grâce och kunderna medan det regnade?', 'De sjöng tillsammans.',
    [['De lyssnade på radio.','När lyssnade Grâce på radio, och var?'],['De gick till stadion.','Vilken dag var Grâce på stadion?']],
    ['Vad gjorde en av kunderna när ingen ville gå ut?','”Sa guitare” = sin gitarr. Vilket verb kommer efter ”nous avons tous”?'],
    '”Un client a pris sa guitare, et nous avons tous chanté” = en kund tog sin gitarr, och vi sjöng alla.', SALON),
  S('Skriv verbet ”finir” (sluta, bli klar med) i den form som saknas.', 'fini', [],
    [['finir','Det är infinitiv. Vad händer med slutet på verbet efter ”j’ai”?'],['finis','Så heter det i nutid: je finis. Vilken form kommer efter ”j’ai”?'],['finé','Verb på -er får é, som chanté. Vilken vokal får verb på -ir?'],['finit','Så heter det i nutid efter ”il”. Vilken form kommer efter ”j’ai”?']],
    ['Vilken ändelse har infinitiv: -er, -ir eller -re?','Verb på -ir tappar r i particip, till exempel dormir → dormi.'],
    'J’ai fini mon livre = jag har läst ut min bok. Particip: -er → é (chanté), -ir → i (dormi), -re → u (perdu).', 'Ta bort en bokstav från infinitiv. Vilken form får du då?', FRA(null, 'Hier soir, j’ai ___ mon livre. La fin était triste.')),
  E('Vilken form av ”partir” passar i luckan?', 'partie',
    [['parti','Den formen passar om det är en pojke eller man. Vem är det som har åkt?'],['parties','Den formen är i plural. Hur många har åkt?']],
    ['Är det en pojke eller en flicka som har åkt? Hur många?','Efter ”être” rättar sig participet efter subjektet, precis som ett adjektiv.'],
    'Ma sœur est partie = min syster har åkt. Med ”être” får participet -e i femininum och -s i plural.', FRA(null, 'Ma sœur est ___ à huit heures, et moi, à neuf heures.')),
  N('Vilken mening är inte rätt på franska?', 2,
    [[1,'”Dormir” tar avoir, för det handlar inte om att gå, komma eller stanna. Vilken mening har ett verb som tar être?'],[3,'”Prendre” tar avoir och har participet ”pris”. Vilken mening har ett verb som tar être?']],
    ['Vilket av verben betyder stanna kvar?','”Rester” tar ett annat hjälpverb än de flesta. Vilken mening har ”resté”?'],
    'Mening 2 ska vara ”Je suis resté à la maison”, eller ”je suis restée” om en flicka eller kvinna berättar. ”Rester” (stanna) tar être.', { ...FRAR('J’ai dormi chez mon cousin.','J’ai resté à la maison.','J’ai pris le métro.'), ...NR }),
  V('När såg Lou och Max varandra senast?', 'i förrgår',
    [['i går','I går heter ”hier”. Vad betyder det med ”avant” framför?'],['för en vecka sedan','Står det något om en vecka i texten?']],
    ['Vilket tidsord står i meningen?','”Avant” betyder före. Vilken dag är det före ”hier”?'],
    'Avant-hier = i förrgår, dagen före i går. Hier = i går.', FRA('Message de Lou', 'Salut Max ! J’ai encore ton livre de maths. On s’est vus avant-hier et je n’ai pas pensé au livre. Désolée !')),
  E('Du var hemma hela helgen och tog det lugnt. Vad svarar du på frågan?', 'Je n’ai rien fait de spécial.',
    [['Je n’ai fait rien de spécial.','Alla ord finns med. Men var ska ”rien” stå: före eller efter participet?'],['Je ne fais rien de spécial.','Det är i nutid. Vilken tid står frågan i?']],
    ['Är frågan i nutid eller dåtid?','”Ne … rien” står runt hjälpverbet, på samma sätt som ”ne … pas”.'],
    'Je n’ai rien fait de spécial = jag gjorde inget särskilt. ”Rien” står mellan ”ai” och ”fait”. En lugn helg är också något att berätta om!', FRA(null, '— Tu as fait quoi ce week-end ?', '— ___')),
  V('Varför missade Sofiane det sista målet?', 'Ett djur var i vägen.',
    [['Tv:n gick sönder.','Vad hände framför tv:n?'],['Sofiane hade somnat.','Säger rösten något om att sova?']],
    ['Vem hoppade, och var?','”Devant la télé” betyder framför tv:n. Vad kunde Sofiane inte se då?'],
    '”Mon chat a sauté devant la télé, et je n’ai pas vu le dernier but” = min katt hoppade upp framför tv:n, och jag såg inte det sista målet.', HOR('Allô, c’est Sofiane. Hier, j’ai regardé le match à la maison. À la fin, mon chat a sauté devant la télé, et je n’ai pas vu le dernier but !'))
];

const A2 = [
  V('Vad fick laget pris för?', 'den roligaste bilen',
    [['den snabbaste bilen','Vilken plats kom de på i loppet?'],['den modernaste bilen','Vad var bilen byggd av? Var den ny?']],
    ['Vad vann de, trots att de kom sist?','”Le prix de la voiture la plus …” – vad betyder ”drôle”?'],
    '”Nous avons gagné le prix de la voiture la plus drôle” = vi vann priset för den roligaste bilen.', BAIGNOIRE),
  E('Vilken form passar i luckan?', 'sont',
    [['ont','Den formen kommer av ”avoir”. Vilket hjälpverb tar ”rester”, stanna?'],['est','Rätt verb, men i singular. Hur många är ”mes grands-parents”?']],
    ['Betyder verbet att gå, komma eller stanna?','”Rester” tar samma hjälpverb som ”aller” och ”venir”. Välj sedan formen efter ”ils”.'],
    'Mes grands-parents sont restés chez nous = mina far- eller morföräldrar stannade hos oss. ”Rester” tar être.', FRA(null, 'Il a beaucoup neigé. Mes grands-parents ___ restés chez nous jusqu’à lundi.')),
  S('Skriv verbet ”prendre” (ta) i den form som saknas.', 'pris', [],
    [['prendu','Många verb på -re får u, som perdu. Men ”prendre” är oregelbundet. Vilken kort form har det?'],['prendre','Det är infinitiv. Vilken form kommer efter ”a”?'],['prend','Så heter det i nutid. Vilken form kommer efter ”a”?'],['prises','Den formen behövs inte här, för verbet tar avoir. Hur ser den ut utan ändelse?'],['prit','Den formen finns i böcker, men inte efter ”a”. Vilken bokstav slutar participet på?']],
    ['Är participet regelbundet eller oregelbundet?','”Mettre” blir ”mis”. ”Prendre” följer samma mönster.'],
    'Lina a pris vingt photos = Lina tog tjugo bilder. prendre → pris, mettre → mis, faire → fait, voir → vu.', 'Det är ett oregelbundet particip på fyra bokstäver. Tänk på mettre → mis.', FRA(null, 'Pendant la fête, Lina a ___ vingt photos de nos chaussures.')),
  V('Vad fick grannen i slutet?', 'ett nybakat bröd',
    [['ett paket mjöl','Vem gav bort mjölet, och vem fick det?'],['en blomma','”La farine” låter kanske som något annat. Vad behöver man till bröd?']],
    ['Vad saknade personen först?','”Je lui ai donné” = jag gav till grannen. Vad kommer sedan?'],
    '”Je lui ai donné un pain chaud” = jag gav grannen ett varmt bröd. ”Le pain” betyder bröd, inte smärta som engelskans pain.', HOR('Dimanche, j’ai voulu faire du pain, mais je n’avais pas de farine. J’ai sonné chez la voisine et elle m’a donné un paquet. Deux heures plus tard, je lui ai donné un pain chaud. Elle était ravie !')),
  V('När började kursen i trumspel?', 'för två dagar sedan',
    [['om två dagar','”J’ai commencé” är dåtid. Kan det handla om framtiden?'],['klockan två i dag','Säger rösten ”heures” eller ”jours”?']],
    ['Är verbet i dåtid eller framtid?','”Il y a” betyder ofta det finns. Men före en tid, som två dagar, betyder det något annat.'],
    '”Il y a deux jours, j’ai commencé” = jag började för två dagar sedan. ”Il y a” + tid = för … sedan.', HOR('Il y a deux jours, j’ai commencé un cours de batterie. Hier, je me suis entraîné pendant une heure. Ce matin, mes parents ont acheté des bouchons pour les oreilles !')),
  V('Varför skrattade folk vid starten?', 'Bilen var gjord av ett badkar.',
    [['Bilen hade bara tre hjul från början.','När försvann hjulet: före eller efter starten?'],['Bilen var full av blommor.','När kom blommorna dit, enligt det sista stycket?']],
    ['Vad använde de för att bygga bilen?','Läs meningen precis före ”Au départ, tout le monde a ri”.'],
    '”Une vieille baignoire” = ett gammalt badkar. Hjulet tappade de först i kurvan, och blommorna kom efter loppet.', BAIGNOIRE),
  E('Du vill säga att du inte såg filmen. Vilken mening är rätt?', 'Je n’ai pas vu le film.',
    [['Je n’ai vu pas le film.','Alla ord finns med. Men vilket ord ska ”ne” och ”pas” stå runt?'],['Je ne pas ai vu le film.','Vad ska stå mellan ”ne” och ”pas”?']],
    ['Vilka två delar har verbet i passé composé?','”Ne” och ”pas” står runt hjälpverbet, alltså runt formen av avoir eller être.'],
    'Je n’ai pas vu le film = jag såg inte filmen. ne + hjälpverb + pas + particip.'),
  L('Ordna meningarna så att campingresan blir begriplig.', ['Ensuite, nous avons monté la tente sous la pluie.','D’abord, nous sommes allés à Namur en train.','Le matin, le soleil est revenu et nous avons séché nos chaussures.','Pendant la nuit, nous avons entendu une chouette.'], 'BADC',
    ['Vad behöver man göra innan man kan sätta upp ett tält?','”Pendant la nuit” = under natten. Vad kommer efter natten?'],
    'Tåget (B), tältet (A), ugglan på natten (D) och solen på morgonen (C).', 'Titta på ”d’abord”, ”ensuite”, ”pendant la nuit” och ”le matin”. I vilken ordning kommer de?'),
  E('Din kompis var på bio i helgen. Du vill veta om filmen var bra. Vad frågar du?', 'C’était bien, le film ?',
    [['C’était quand, le film ?','Då får du veta en tid. Vad vill du veta om filmen?'],['Tu vas voir un bon film ?','Har kompisen redan sett filmen, eller ska kompisen se den?']],
    ['Vill du veta en tid eller vad kompisen tyckte?','Kontrollera två saker: vad frågan gäller och om den är i dåtid.'],
    'C’était bien, le film ? = var filmen bra? ”C’était” frågar hur något var.')
];

const A3 = [
  N('Hur många grannar kom till pannkakskvällen?', 8,
    [[12,'Det är alla som var där. Vilka av dem var inte grannar?'],[9,'Du har räknat bort de tre kompisarna. Vem mer var där från början?'],[6,'Det är antalet kompisar som blev bjudna. Hur många av dem kom?']],
    ['Vilka var på plats innan grannarna kom?','”On était douze” = vi var tolv. Glöm inte den som berättar.'],
    'Tolv personer: den som berättar + tre kompisar = 4. 12 − 4 = 8 grannar.', HOR('Vendredi soir, j’ai invité six amis pour manger des crêpes. Seulement trois amis sont venus. Et moi, j’avais une montagne de crêpes ! Alors, nous avons invité les voisins. À la fin, on était douze à table.')),
  E('Vilken form passar i luckan?', 'arrivées',
    [['arrivés','Den formen passar om det finns minst en pojke eller man. Vilka är det som har kommit?'],['arrivée','Rätt genus. Men hur många har kommit?']],
    ['Vad visar ordet ”cousines” om personerna?','Efter ”être” ska två saker synas på participet: genus och antal.'],
    'Mes deux cousines sont arrivées = mina två kusiner har kommit. ”Une cousine” är feminint, och de är två: -e och -s.', FRA(null, 'Mes deux cousines sont ___ samedi, et nous avons joué aux cartes toute la soirée.')),
  E('Du berättar hur maten var. Vad passar i luckan?', 'C’était',
    [['C’est','Så säger man om något just nu. När åt de?'],['Il y avait','Det betyder det fanns. Passar det före ett adjektiv som ”délicieux”?']],
    ['Vad berättar meningen: vad som fanns, eller hur något var?','Hela berättelsen är i dåtid. Vilket uttryck betyder det var?'],
    'C’était délicieux ! = det var jättegott! ”C’était” + adjektiv beskriver hur något var. ”Il y avait” + substantiv = det fanns.', FRA(null, 'Samedi, nous avons mangé des grillades sur la plage. ___ délicieux !')),
  V('Varför vill familjen ta med en klocka nästa gång?', 'De märkte inte hur sent det blev.',
    [['De kom för sent till lunchen.','Var åt de lunch? Behövde de passa en tid?'],['De vill veta när mobilerna får användas.','Var hände problemet: hemma eller i parken?']],
    ['Hur var det ute när de kom hem?','”Il faisait déjà nuit” = det var redan mörkt. Vad hade de inte med sig?'],
    '”Nous n’avions pas de montre, et quand nous sommes rentrés, il faisait déjà nuit.” De visste inte vad klockan var.', ECRAN),
  S('Skriv hjälpverbet som saknas. Titta på subjektet och på vad verbet betyder.', 'êtes', [],
    [['avez','Den formen passar till ”vous”, men kommer av avoir. Vilket hjälpverb tar ”rentrer”, komma hem?'],['es','Rätt verb, men den formen hör till ”tu”. Vilken form hör till ”vous”?'],['sont','Rätt verb, men den formen hör till ”ils”. Vilken form hör till ”vous”?'],['était','Det är en annan dåtid. Här behövs hjälpverbet i presens. Vilken form hör till ”vous”?'],['sommes','Den formen hör till ”nous” och står i svaret. Vilken form hör till ”vous” i frågan?']],
    ['Vad betyder ”rentrer”? Hör det till verben som tar avoir eller être?','Verb som betyder gå, komma och stanna tar oftast samma hjälpverb. Böj det efter ”vous”.'],
    'Vous êtes rentrés à quelle heure ? = när kom ni hem? ”Rentrer” tar être: nous sommes, vous êtes, ils sont.', 'Två val: avoir eller être, och sedan formen som hör till ”vous”. Vad blir det?', FRA(null, '— Vous ___ rentrés à quelle heure, les enfants ?', '— Nous sommes rentrés à neuf heures.')),
  V('Dominique är ett namn för både kvinnor och män. Vad visar meningen?', 'att Dominique är en kvinna eller flicka',
    [['att flera personer kom sent','Vilken bokstav hade participet slutat på då?'],['att det brukar hända','Står det något ord som betyder ofta?']],
    ['Vad är speciellt med ändelsen på ”arrivée”?','Efter ”être” rättar sig participet efter personen. Vad berättar bokstaven e i slutet?'],
    '”Arrivée” med -e visar att Dominique är feminint. Om en pojke eller man står det ”arrivé”. I uttalet hörs ingen skillnad.', FRA(null, 'Dominique est arrivée en retard.')),
  V('Omar har skrivit ”Hier, j’ai regardé un film et j’ai parti à minuit”. Vilken rättning behövs?', '”j’ai parti” blir ”je suis parti”',
    [['”j’ai regardé” blir ”je suis regardé”','Vilket hjälpverb tar verb som inte handlar om att gå eller komma?'],['”j’ai parti” blir ”j’ai partir”','Ska formen efter hjälpverbet vara infinitiv eller particip?']],
    ['Vilka två verb finns i meningen? Tar de samma hjälpverb?','”Regarder” är att titta. ”Partir” är att ge sig av. Vilket av dem är en förflyttning?'],
    'Hier, j’ai regardé un film et je suis parti à minuit. ”Regarder” tar avoir, och ”partir” (ge sig av) tar être.'),
  V('Vad är det roliga i slutet, enligt berättaren?', 'Den som samlade in mobilerna höll inte ut längst.',
    [['Lådan med mobiler var tom på kvällen.','Vad gjorde mamman med lådan? Var något borta?'],['Mamman hade missat väderrapporten i parken.','Vad säger mamman att mobilen ska användas till? Är det hela sanningen?']],
    ['Vem lade mobilerna i lådan, och vem öppnade den?','”La première” = som den första. Vad betyder ”c’est juste pour”?'],
    'Det var mamman som samlade in telefonerna, men också mamman som öppnade lådan först. ”Juste pour la météo” låter som en ursäkt.', ECRAN),
  E('Din lärare, monsieur Roche, frågar dig om helgen. Vilket svar passar bäst?', 'J’ai vu ma tante. Et vous, monsieur ?',
    [['J’ai vu ma tante. Et toi, monsieur ?','Du berättar rätt. Men vilket tilltal passar till läraren?'],['Vous avez vu ma tante. Et vous ?','Tilltalet är artigt. Men vem träffade din moster eller faster?']],
    ['Vem har gjort något, och vem frågar du tillbaka?','Berätta med ”je”. Vilket ord för ”du” använder man till en lärare?'],
    '”Et vous, monsieur ?” är artigt till en lärare. Själv svarar du med ”je”: j’ai vu.', HOR('Bonjour ! Alors, vous avez passé un bon week-end ? Moi, j’ai travaillé dans mon jardin, et j’ai mal au dos ! Et vous, qu’est-ce que vous avez fait ?'))
];

omrade({ arskurs:9, amne:'franska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'franska-ak9-min-helg', spar:1, uppgift:A1[0] },
    { del:'franska-ak9-min-helg', spar:1, uppgift:A1[3] },
    { del:'franska-ak9-min-helg', spar:2, uppgift:A2[4] },
    { del:'franska-ak9-min-helg', spar:2, uppgift:A2[6] },
    { del:'franska-ak9-min-helg', spar:3, uppgift:A3[1] },
    { del:'franska-ak9-min-helg', spar:3, uppgift:A3[2] }
  ],
  delar:{
    'franska-ak9-min-helg': {
      titel:'Franska: Mon week-end',
      forklaring:[
        'När du berättar vad som hände använder du [[passé composé]]: ett [[hjälpverb]] i presens och ett [[particip]]. De flesta verb tar avoir: J’ai chanté. Tu as dormi. Elle a perdu.',
        'Particip: -er blir -é (chanté), -ir blir ofta -i (dormi), -re blir ofta -u (perdu). Lär dig de vanliga oregelbundna: faire → fait, voir → vu, prendre → pris, mettre → mis, lire → lu.',
        'Verb som betyder gå, komma, stanna och liknande tar ofta être: aller, venir, partir, arriver, rentrer, rester. Men marcher, courir och voyager tar avoir: j’ai voyagé. Med être böjs participet efter personen: il est venu, elle est venue, ils sont venus, elles sont venues.',
        '”Ne … pas” står runt hjälpverbet: Je n’ai pas dormi. Hur något var säger du med ”c’était”: C’était calme. Tidsord ger ordning: hier, [[avant-hier]], d’abord, ensuite, enfin.'
      ],
      exempel:{ titel:'Exempel: från nutid till dåtid', steg:[
        'Nutid: Ma mère vient à midi et nous faisons une tarte. Samma sak hände i går: börja med ”Hier”.',
        '”Venir” betyder komma och tar être. Particip: venu. ”Ma mère” är feminint, så det får -e: ma mère est venue.',
        '”Faire” tar avoir och har ett oregelbundet particip: nous avons fait.',
        'Klart: Hier, ma mère est venue à midi et nous avons fait une tarte. Lägg till hur det var: C’était amusant.'
      ] },
      ord:{
        'passé composé':'dåtid med två delar: j’ai chanté, elle est venue',
        'hjälpverb':'avoir eller être i presens, den första delen av passé composé',
        'particip':'den andra delen av passé composé: chanté, dormi, perdu',
        'avant-hier':'i förrgår',
        'il y a':'för … sedan, när en tid följer: il y a une semaine. Annars: det finns.',
        'rentrer':'komma hem, tar être',
        'une place':'en plats eller en biljett till bio eller konsert. La place är också torget.',
        'la baignoire':'badkaret',
        'ne … rien':'ingenting: Je n’ai rien vu.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'En påhittad person har varit gäst hos en familj i Belgien en helg. Skriv personens tackbrev till familjen på franska, 6–8 meningar. Berätta vad ni gjorde, vad som var bäst och tacka för helgen. Personen skriver till flera i familjen, så använd ”vous”.',
        checklista:['Jag har skrivit 6–8 meningar.','Jag använder minst tre verb i passé composé med avoir.','Jag använder minst ett verb med être, till exempel ”je suis rentré” eller ”je suis rentrée”.','Jag skriver hur något var med ”c’était”.','Jag tackar familjen.'],
        exempel:'Chère famille, je suis bien rentré. Samedi, nous avons …',
        modell:{
          1:'Bonjour ! Je suis bien rentrée. Samedi, nous avons visité la ville. Nous avons mangé des frites. C’était très bon ! Dimanche, nous avons joué aux cartes. Mon moment préféré, c’était le jeu de cartes. Merci pour le week-end !',
          2:'Chère famille, merci pour ce beau week-end ! Je suis rentré dimanche soir à neuf heures. Samedi, j’ai adoré le marché de Liège, et nous avons goûté cinq fromages. Ensuite, vous avez préparé une soupe avec moi. C’était drôle, parce que j’ai mis trop de sel. Dimanche, nous sommes restés à la maison et j’ai appris un nouveau jeu. J’ai déjà montré le jeu à mon frère.',
          3:'Chère famille, je suis bien rentrée, mais le train a eu une heure de retard ! Heureusement, vous m’avez donné des sandwichs pour le voyage. Samedi, nous sommes montés à la citadelle de Namur et nous avons vu toute la ville. C’était magnifique, même sous la pluie. Mais mon meilleur souvenir, c’est dimanche matin. Nous n’avons rien fait de spécial : nous avons bu un chocolat et nous avons parlé pendant deux heures. J’ai compris presque tout ! Merci pour votre patience et à bientôt.' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
