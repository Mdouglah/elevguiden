/* ==========================================================
   ELEVGUIDEN – FRANSKA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (franska åk 8) === */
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

const DAKAR = FRA('Un samedi à Dakar',
  'Salut Théo ! Je m’appelle Awa et j’habite à Dakar, la capitale du Sénégal. Ma ville se trouve au bord de l’océan. Il y a des immeubles modernes, beaucoup de cafés et beaucoup de circulation.',
  'Le samedi, nous prenons souvent le bateau pour l’île de Gorée. Le voyage dure environ vingt minutes. Sur l’île, il n’y a pas de voitures. On visite les petites rues à pied, et c’est très calme.',
  'Dimanche, je vais à Diamniadio chez ma tante. J’y vais en train : c’est rapide. Et toi, comment est ta ville ?');
const AUBERGE = FRA('Auberge du Lac, Genève',
  'Bienvenue ! Notre auberge se trouve derrière la gare. Les chambres sont prêtes à 15 h. Vous arrivez plus tôt ? Vous pouvez laisser vos sacs à l’accueil et visiter la ville.',
  'Avec votre réservation, vous recevez une carte pour les bus, les trams et les petits bateaux du lac. Vous ne payez pas ces voyages.',
  'La porte est fermée après 23 h. Pour entrer, il faut un code. Il est sur votre carte de chambre. On ne peut pas faire la cuisine dans l’auberge, mais il y a un café à côté.');

const A1 = [
  V('Vad går inte att besöka i dag?', 'museet',
    [['marknaden','”Ouvert” betyder öppen. Vad är ”fermé”, stängt?'],['båten','Båtturen börjar klockan fjorton. Vilken plats är ”fermé”, stängd?']],
    ['Vilka tre saker nämner rösten?','”Fermé” är motsatsen till ”ouvert”, öppen. Vilken plats hör ihop med ”fermé”?'],
    '”Le musée est fermé” = museet är stängt. Marknaden är öppen till klockan 13, och båtturen börjar klockan 14.', HOR('Bonjour, ici l’office de tourisme de Namur. Aujourd’hui, le musée est fermé. Le marché est ouvert jusqu’à treize heures. La visite en bateau commence à quatorze heures.')),
  E('Landet heter ”le Sénégal” på franska. Du ska resa dit. Vad säger du?', 'Je vais au Sénégal.',
    [['Je vais à Sénégal.','”À” ensamt passar till städer. Vad blir ”à” tillsammans med ”le”?'],['Je vais en Sénégal.','”En” passar till länder som heter ”la”, till exempel la Suisse. Vilken artikel har Sénégal?']],
    ['Heter landet ”le” eller ”la”?','”À” och ”le” smälter ihop till ett nytt litet ord. Vilket?'],
    'Je vais au Sénégal = jag åker till Senegal. ”Le”-länder får ”au”, ”la”-länder får ”en” (en Suisse) och städer får ”à” (à Dakar).'),
  N('Titta på biljetten. Vilket nummer har din sittplats?', 42,
    [[3,'Det är numret på vagnen. ”La voiture” kan också vara en vagn på tåget. Vilket ord betyder sittplats?'],[6,'”La voie” är banan där tåget står. Vilket ord betyder sittplats?'],[8.57,'Det är tiden då tåget går. Vilket ord betyder sittplats?']],
    ['Vilket ord på biljetten kan betyda sittplats?','Ordet betyder också torg, när det handlar om en stad.'],
    '”Place 42” = sittplats 42. ”La place” kan vara ett torg i staden eller en sittplats på tåget.', FRA('Billet de train', 'Paris Gare de Lyon → Genève', 'Départ : 8 h 57', 'Voie 6 · Voiture 3 · Place 42')),
  S('Lucie cyklar till parken. Skriv ordet som saknas. Det betyder cykel.', 'vélo', ['bicyclette'],
    [['pied','Då går Lucie till fots. Vad heter cykel?'],['bike','Det är engelska. Det franska ordet har fyra bokstäver. Hur börjar det?'],['cycle','Den som cyklar är ”un cycliste”, men själva cykeln heter något annat. Vilket kort ord är det?']],
    ['Vad sitter Lucie på?','Det är ett kort ord på fyra bokstäver som börjar på v.'],
    'Lucie va au parc à vélo = Lucie cyklar till parken. Man säger ofta ”à vélo” och ”à pied”, men ”en bus” och ”en train”.', 'Tänk på fordonet med två hjul. Vilket franskt ord på fyra bokstäver passar?', FRA(null, 'Lucie va au parc à ___.')),
  V('Vad finns på andra sidan floden från Kinshasa?', 'en annan huvudstad',
    [['en stor flygplats','Rösten nämner ett stadsnamn. Vad är Brazzaville för slags stad?'],['en lång strand','Floden nämns, men säger rösten något om en strand?']],
    ['Vad heter staden på andra sidan?','Lyssna efter orden före ”Brazzaville”. Vilket ord liknar det svenska ordet kapital, men handlar om en stad?'],
    '”Il y a une autre capitale” = det finns en annan huvudstad. Kinshasa är huvudstad i Kongo-Kinshasa och Brazzaville i Kongo-Brazzaville.', HOR('Bonjour, je m’appelle Trésor et j’habite à Kinshasa. Ma ville est au bord d’un grand fleuve. De l’autre côté du fleuve, il y a une autre capitale, Brazzaville. Le soir, on voit ses lumières.')),
  V('Var ska ni ses?', 'vid fontänen',
    [['vid busshållplatsen','Bussen är hur Karim kommer. Vilken plats står efter ordet ”devant”?'],['på biblioteket','Karim skriver ”pas à la bibliothèque”. Vad betyder ”pas”?']],
    ['Vilket ord visar platsen: ”devant” eller ”en bus”?','”Devant” betyder framför. Vad står efter det ordet?'],
    '”Devant la fontaine” = framför fontänen. Karim kommer med buss och skriver att ni inte ska ses på biblioteket.', FRA('Message de Karim', 'Rendez-vous à 14 h devant la fontaine, pas à la bibliothèque. J’arrive en bus. À tout à l’heure !')),
  V('Alla har fått på sig jackan. En kompis öppnar dörren och säger ”On y va !” Vad menar kompisen?', 'Nu går vi!',
    [['Nu är vi framme!','Ni står fortfarande vid dörren. Vad gör man sedan?'],['Vi väntar här!','”Va” kommer från ”aller”. Betyder det att stå still eller att ge sig av?']],
    ['Vad brukar man göra när dörren öppnas och alla har jacka?','”Va” är en form av ”aller”, gå eller åka. ”On” betyder ofta vi.'],
    '”On y va !” = nu går vi, nu åker vi. ”Y” betyder dit, och ”on” används ofta i stället för ”nous”.'),
  E('Du har åkt metro och vill gå ut på gatan. Vilken skylt följer du?', 'Sortie',
    [['Entrée','Där går man in. Vad heter motsatsen?'],['Correspondance','Den skylten visar vägen till en annan linje. Vill du byta linje eller gå ut?']],
    ['Vill du in, ut eller till en annan linje?','Ordet kommer från verbet ”sortir”, gå ut.'],
    '”La sortie” = utgången. ”L’entrée” är ingången och ”la correspondance” är bytet till en annan linje.'),
  E('Du frågar efter en viss simhall. Vilka ord passar i luckan?', 'se trouve',
    [['il y a','Det betyder det finns. Vill du veta om simhallen finns eller var den är?'],['va','Det betyder går eller åker. Kan en simhall göra det?']],
    ['Vad undrar du: om simhallen finns eller var den är?','”La piscine” är en viss simhall. Du behöver ett uttryck för att ligga.'],
    'Où se trouve la piscine ? = var ligger simhallen? ”Il y a” säger att något finns, ”se trouve” säger var det ligger.', FRA(null, '— Pardon, où ___ la piscine ?', '— Derrière la gare, à cinq minutes d’ici.'))
];

const A2 = [
  V('Vad är annorlunda på Gorée jämfört med i Dakar, enligt Awa?', 'Det är tyst, för där finns inga bilar.',
    [['Det är trångt, för där finns många kaféer.','Vilken plats har många kaféer enligt det första stycket?'],['Det är modernt, för husen är nya.','Var finns ”des immeubles modernes”: på ön eller i staden?']],
    ['Vad skriver Awa att det inte finns på ön?','”Il n’y a pas de” betyder det finns inga. Vad kommer efter de orden?'],
    '”Sur l’île, il n’y a pas de voitures … c’est très calme” = på ön finns inga bilar, och det är mycket lugnt. I Dakar är det mycket trafik.', DAKAR),
  V('Vad fungerar inte på stationen?', 'hissen',
    [['trappan','Rösten säger att man ska ta trappan. Vad är då ”en panne”?'],['dörren','Rösten säger var utgången är. Men vilken sak är ”en panne”?']],
    ['Vad betyder det att något är ”en panne”?','”L’escalier” är trappan, och den går att använda. Vad kan man annars åka upp med?'],
    '”L’ascenseur de la station est en panne” = hissen är trasig. Man får ta trappan (l’escalier) till höger.', HOR('Mesdames et messieurs, l’ascenseur de la station est en panne. Pour la sortie, prenez l’escalier à droite. Merci de votre patience.')),
  E('Det heter ”l’aéroport” på franska. Vad passar i luckan?', 'à l’',
    [['au','”Au” är ”à” + ”le”. Men vad händer med ”le” före en vokal?'],['à la','”À la” passar till ord som la gare. Kan ”la” stå kvar före en vokal?']],
    ['Börjar ordet på en vokal eller en konsonant?','Före en vokal blir både ”le” och ”la” samma sak. Vad blir det efter ”à”?'],
    'Ce bus va à l’aéroport = den här bussen går till flygplatsen. à + le = au, men före vokal blir det ”à l’”.', FRA(null, 'Ce bus va ___aéroport.')),
  N('Vilken mening är inte rätt på franska?', 3,
    [[1,'Det heter la Belgique. Vilket litet ord hör till ”la”-länder?'],[2,'Montréal är en stad. Vilket litet ord hör till städer?']],
    ['Vilka platser är länder, och vilken är en stad?','Kontrollera om länderna heter ”le” eller ”la”. Det heter la Belgique och le Maroc.'],
    'Mening 3 ska vara ”Karim va au Maroc”, för det heter le Maroc. En Belgique (la) och à Montréal (stad) stämmer.', { ...FRAR('Nous allons en Belgique.','Ma sœur habite à Montréal.','Karim va en Maroc.'), ...NR }),
  S('Skriv ordet som saknas. Det är platsen där du väntar bredvid tåget, och ordet börjar på q.', 'quai', ['le quai'],
    [['voie','Så heter banan där tåget står. Vad heter platsen där du står?'],['gare','Det är hela stationen. Vad heter platsen bredvid tåget?'],['que','Rätt början! Vilka tre bokstäver kommer efter q?']],
    ['Var står man innan man kliver på tåget?','Ordet har fyra bokstäver. I en hamn används samma ord om platsen där båten lägger till.'],
    'Le train attend au quai numéro deux = tåget väntar vid perrong två. ”Le quai” är perrongen eller kajen, ”la voie” är banan.', 'Det är perrongen på franska. Vilket ord på fyra bokstäver börjar på q?', FRA(null, '— Où est le train pour Namur ?', '— Il attend au ___ numéro deux.')),
  E('Vilken plats menar Awa med ”y” i ”J’y vais en train”?', 'Diamniadio',
    [['Gorée','Hur tar man sig till ön? Och vilken dag handlar den sista delen om?'],['Dakar','Där bor Awa redan. Vart ska Awa på söndag?']],
    ['Vad står i meningen precis före ”J’y vais en train”?','”Y” betyder dit och pekar tillbaka på en plats som just har nämnts.'],
    '”Je vais à Diamniadio … J’y vais en train” = jag åker till Diamniadio, jag åker dit med tåg. ”Y” ersätter platsen så att man slipper upprepa den.', DAKAR),
  E('Vilken buss har kortast restid?', 'le bus de 10 h',
    [['le bus de 8 h','Räkna från 8.00 till 11.15. Finns det en resa som tar kortare tid?'],['le bus de 12 h 30','Den är framme sist, men hur lång tid tar resan?']],
    ['Hur lång tid tar varje resa?','”Départ” är när bussen går och ”arrivée” när den är framme. Räkna ut skillnaden för alla tre.'],
    'Resorna tar 3 h 15, 3 h 05 och 3 h 30. Bussen klockan 10 är alltså snabbast.', FRATAB('Bus Québec – Montréal', ['Départ','Arrivée'], [['8 h 00','11 h 15'],['10 h 00','13 h 05'],['12 h 30','16 h 00']])),
  E('Du köper en biljett. Vilket svar passar i luckan?', 'Oui, la voilà.',
    [['Non, je n’ai pas de carte.','Läs nästa replik. Varför blir biljetten billigare?'],['Oui, voilà un plan de la ville.','”Un plan” är en karta över staden. Är det en sådan som ger lägre pris?']],
    ['Vad händer med priset efter ditt svar?','Biljetten blir ”moins cher”, billigare. Har du då kortet eller inte?'],
    '”Oui, la voilà” = ja, här är det. Med ungdomskortet blir biljetten billigare: ”alors, c’est moins cher”. En karta över staden är ”un plan”.', FRA(null, '— Bonjour, madame. Un billet pour Fribourg, s’il vous plaît.', '— Vous avez une carte jeune ?', '— ___', '— Alors, c’est moins cher : onze francs.')),
  V('Du vill stanna på stranden till kvällen. Vad måste du tänka på?', 'Sista bussen tillbaka går klockan 19.',
    [['Man måste gå hela vägen till stranden.','Hur länge går man, och vad gör man före det?'],['Bussen till stranden går klockan 12.','”Douze” är ett nummer på något. Är det en tid?']],
    ['Vilken upplysning kommer efter ordet ”attention”?','”Le dernier bus” är den sista bussen. När går den?'],
    '”Le dernier bus repart à dix-neuf heures” = den sista bussen går tillbaka klockan 19. ”Le bus douze” är buss nummer 12.', HOR('Pour aller à la plage, vous prenez le bus douze jusqu’au terminus. Après, vous marchez cinq minutes. Mais attention, le dernier bus repart à dix-neuf heures.'))
];

const A3 = [
  E('Vilka ord passar i luckan?', 'j’y vais',
    [['je vais y','Rätt ord, men var brukar ”y” stå: före eller efter verbet?'],['j’y va','”Y” står rätt. Men vilken form av ”aller” hör till ”je”?']],
    ['Vad ska svaret säga: vart, eller bara ”dit”?','”Y” betyder dit och står före verbet. Vilken form av ”aller” hör till ”je”?'],
    'Oui, j’y vais à onze heures = ja, jag går dit klockan elva. ”Y” står före verbet, och ”je” blir ”j’” före vokalljudet.', FRA(null, '— Tu vas au concert ?', '— Oui, ___ à onze heures.')),
  L('Ordna meningarna så att resan blir begriplig.', ['Là-bas, nous changeons de train.','D’abord, nous allons à la gare à pied.','Enfin, nous arrivons à Grenoble et nous voyons les montagnes.','À huit heures dix, notre train part pour Lyon.'], 'BDAC',
    ['Vilket ord visar det första steget, och vilket visar det sista?','”Là-bas” betyder där borta. Vilken plats måste ha nämnts före den meningen?'],
    'D’abord (först) går man till stationen (B), sedan går tåget till Lyon (D). Där byter man (A), och enfin (till sist) är man framme (C).', 'Vart pekar ordet ”là-bas”, och vad betyder ”d’abord” och ”enfin”?'),
  V('Hur kan man åka runt i staden i dag?', 'med det lilla tåget',
    [['med båten','Vad gäller för båten ”quand il y a du vent”, när det blåser?'],['med både tåget och båten','Hur är vädret i dag, och vad betyder det för ett av dem?']],
    ['Vad händer med båten när det blåser?','Lyssna på den sista meningen. Hur är vädret i dag?'],
    'Båten går inte när det blåser, och i dag blåser det mycket. Då återstår ”le petit train”.', HOR('Pour voir la ville, vous pouvez prendre le petit train ou le bateau. Le petit train part toutes les heures. Le bateau est plus beau, mais il ne part pas quand il y a du vent. Aujourd’hui, il y a beaucoup de vent.')),
  V('Du kommer till vandrarhemmet klockan 13. Vad kan du göra direkt?', 'lämna väskorna och gå ut',
    [['gå upp och vila på rummet','När är rummen klara, ”prêtes”?'],['laga lunch i köket','Vad står det om ”cuisine” i det sista stycket?']],
    ['Vad gäller före klockan 15?','Läs vad som står efter frågan ”Vous arrivez plus tôt ?”, kommer ni tidigare?'],
    '”Vous pouvez laisser vos sacs à l’accueil et visiter la ville” = ni kan lämna väskorna i receptionen och se staden. Rummen är klara klockan 15.', AUBERGE),
  S('Skriv det lilla ordet som saknas. Tänk på vad som händer med ”un” efter ”pas”.', 'de', [],
    [['un','Så heter det i en vanlig mening: il y a un métro. Vad blir ”un” efter ”pas”?'],['le','Då menar man en viss metro. Vad blir ”un” och ”une” efter ”pas”?'],['du','”Du” innehåller en artikel. Behövs den när något inte finns?'],['d’','Den formen används före vokal. Vilken bokstav börjar ”métro” på?']],
    ['Säger meningen att något finns eller att något inte finns?','Efter ”ne … pas” byts ”un”, ”une” och ”des” ofta mot samma lilla ord. Det har två bokstäver.'],
    'Il n’y a pas de métro = det finns ingen metro. Efter ”ne … pas” blir un, une och des oftast ”de”, eller ”d’” före vokal.', 'Efter ”pas” försvinner artikeln, och ett annat litet ord kommer i stället. Vilket?', FRA(null, 'À Namur, il y a une grande gare, mais il n’y a pas ___ métro.')),
  V('Elias letar efter en personbil utanför stationen. Vad har Elias missförstått?', 'vad ordet ”car” betyder på franska',
    [['var fordonet står och väntar','Fordonet väntar ”devant la gare”. Letar Elias på rätt ställe?'],['när fordonet ska åka','Rösten säger ”dans dix minutes”. Är det tiden som Elias har missat?']],
    ['Letar Elias på rätt plats men efter fel sak?','Ett av orden ser ut som ett engelskt ord. Vad heter en vanlig bil på franska?'],
    '”Le car” är en buss för längre resor. En bil heter ”la voiture”. Ordet ser engelskt ut men betyder något annat, det är en falsk vän.', HOR('Mesdames et messieurs, le car pour Annecy attend devant la gare. Il part dans dix minutes. Il y a de la place pour vos valises.')),
  E('Bussen är full och du ska av. En vuxen som du inte känner står i vägen. Vilken fråga passar?', 'Pardon, vous descendez ici ?',
    [['Pardon, tu descends ici ?','Meningen är rätt byggd. Men säger man ”tu” till en vuxen som man inte känner?'],['Pardon, vous descends ici ?','”Vous” passar. Vilken ändelse brukar verbet ha efter ”vous”?']],
    ['Säger man ”tu” eller ”vous” till en vuxen man inte känner?','Kontrollera sedan verbet. Efter ”vous” slutar det nästan alltid på -ez.'],
    '”Vous descendez ici ?” = ska ni gå av här? ”Vous” är artigt, och verbet slutar på -ez. Till en kompis: ”Tu descends ici ?”'),
  E('Du vill hinna i tid till konserten men komma så sent som möjligt. Vilket tåg tar du?', 'le train de 16 h 50',
    [['le train de 16 h 20','Med det hinner du. Men går det ett senare tåg som också fungerar?'],['le train de 17 h 20','Glöm inte promenaden från stationen. När är du då framme vid konserten?']],
    ['Hur lång tid tar tåget och promenaden tillsammans?','1 h 45 min och 20 min blir 2 h 5 min. Räkna bakåt från klockan 19.'],
    'Tåg och promenad tar 2 h 5 min. 16.50 + 2 h 5 min = 18.55, så du hinner. Med 17.20 blir klockan 19.25.', FRA('Concert à Lille', 'Le concert commence à 19 h. Le voyage en train dure 1 h 45. De la gare à la salle, il y a vingt minutes à pied.', 'Trains : 16 h 20 – 16 h 50 – 17 h 20')),
  V('Du kommer tillbaka från en konsert klockan 23.30. Hur kommer du in på vandrarhemmet?', 'med koden på kortet till rummet',
    [['genom att fråga på kaféet','Vad säger texten om kaféet? Har det med dörren att göra?'],['med kortet för bussar och båtar','Det kortet är för resor. Vad behövs när dörren är låst?']],
    ['Vad händer med dörren klockan 23?','”Il faut un code” = man behöver en kod. Var står den?'],
    '”La porte est fermée après 23 h. Pour entrer, il faut un code. Il est sur votre carte de chambre.” Koden står på kortet till rummet.', AUBERGE)
];

omrade({ arskurs:8, amne:'franska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'franska-ak8-resa-i-staden', spar:1, uppgift:A1[7] },
    { del:'franska-ak8-resa-i-staden', spar:1, uppgift:A1[8] },
    { del:'franska-ak8-resa-i-staden', spar:2, uppgift:A2[3] },
    { del:'franska-ak8-resa-i-staden', spar:2, uppgift:A2[8] },
    { del:'franska-ak8-resa-i-staden', spar:3, uppgift:A3[0] },
    { del:'franska-ak8-resa-i-staden', spar:3, uppgift:A3[7] }
  ],
  delar:{
    'franska-ak8-resa-i-staden': {
      titel:'Franska: En voyage',
      forklaring:[
        '”Il y a” betyder det finns: Il y a un stade. Finns något inte blir det ”pas de”: Il n’y a pas de stade. ”Se trouve” säger var en viss sak ligger: Le stade se trouve près du port.',
        'Vart åker du? Städer har ”à”: à Bruxelles. ”La”-länder har ”en”: en Belgique. ”Le”-länder har ”au”: au Canada. Platser i en stad: au port (le), à la piscine (la), à l’hôtel (vokal eller stumt h).',
        'Hur åker du? En bus, en train, en bateau, men à pied och à vélo. Verbet aller: je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont. Det lilla ordet [[y]] betyder dit: J’y vais = jag går dit.',
        'På stationen köper du [[un billet]]. [[Le départ|le départ]] är när tåget går och [[l’arrivée]] när det är framme. Du väntar på [[le quai]], och tåget står på [[la voie]].'
      ],
      exempel:{ titel:'Exempel: berätta om ett slott i Luxemburg', steg:[
        'Säg först att något finns: À Vianden, il y a un château.',
        'Säg sedan var det ligger. Nu är slottet känt, så artikeln blir ”le”: Le château se trouve en haut de la ville.',
        'Säg hur du tar dig dit. Till fots är ”à pied”: Je vais au château à pied.',
        'Vill du inte upprepa ”au château” säger du ”y” före verbet: J’y vais à pied.'
      ] },
      ord:{
        'un billet':'en biljett. Samma ord betyder också sedel.',
        'le départ':'avgången, när tåget eller bussen går',
        'l’arrivée':'ankomsten, när tåget eller bussen är framme (feminint: une arrivée)',
        'le quai':'perrongen, platsen där du väntar',
        'la voie':'banan där tåget står: voie 6',
        'le car':'bussen för längre resor. Falsk vän: en bil är une voiture.',
        'le fleuve':'floden',
        'l’île':'ön (feminint: une île)',
        'y':'dit eller där. Står före verbet: J’y vais.',
        'l’accueil':'receptionen (maskulint: un accueil)'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'Skriv en gåta på franska om en stad, 5–7 meningar. Läsaren ska gissa vilken stad det är, så skriv inte namnet. Välj en av städerna och använd fakta från listan.\n\nCasablanca: en mycket stor stad i Marocko, vid havet, stor hamn, en känd moské vid vattnet, tåg till Tanger.\nQuébec: en stad i Kanada, vid en flod, gamla murar, ingen metro, båt till andra sidan av floden.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag använder ”il y a” eller ”il n’y a pas de”.','Jag använder ”se trouve” om var staden ligger.','Jag har med ett färdsätt, till exempel ”en train” eller ”à pied”.','Jag slutar med en fråga till läsaren.'],
        exempel:'Ma ville se trouve au bord d’un fleuve. Il y a …',
        modell:{
          1:'Ma ville se trouve au Maroc. Elle est très grande. Il y a un grand port. On va à Tanger en train. Quelle est cette ville ?',
          2:'Ma ville se trouve au Canada, au bord d’un fleuve. Il y a de vieux murs autour du centre. On visite les petites rues à pied. Il n’y a pas de métro, mais il y a des bus. On va de l’autre côté du fleuve en bateau. Tu connais cette ville ?',
          3:'Ma ville se trouve au bord de la mer, dans un pays d’Afrique. Elle est très grande, mais ce n’est pas la capitale. Il y a un port immense et une mosquée célèbre près de l’eau. On y va à pied et on regarde les vagues. Pour aller à Tanger, on prend le train. Alors, quelle est cette ville ?' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (franska åk 8) === */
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

/* Vädret under en dag, fyra rutor i rad: DAGEN(['8 h', 'sol', 4], …) */
const MOLN = (x, y) => `<path d="M${x - 14} ${y + 8}a7 7 0 0 1 1 -14a9 9 0 0 1 17 -3a7.500 7.500 0 0 1 9 17z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
const VADER = {
  sol:(x, y) => `<circle cx="${x}" cy="${y}" r="7" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(v => { const c = Math.cos(v * Math.PI / 180), s = Math.sin(v * Math.PI / 180); return `<line x1="${(x + 10 * c).toFixed(1)}" y1="${(y + 10 * s).toFixed(1)}" x2="${(x + 15 * c).toFixed(1)}" y2="${(y + 15 * s).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>`; }).join(''),
  moln:(x, y) => MOLN(x, y),
  regn:(x, y) => MOLN(x, y - 4) + [-8, 0, 8].map(d => `<line x1="${x + d}" y1="${y + 8}" x2="${x + d - 3}" y2="${y + 15}" stroke="currentColor" stroke-width="1.8"/>`).join(''),
  sno:(x, y) => MOLN(x, y - 4) + [-9, 0, 9].map(d => `<path d="M${x + d - 3} ${y + 11}h6M${x + d} ${y + 8}v6M${x + d - 2} ${y + 9}l4 4M${x + d + 2} ${y + 9}l-4 4" fill="none" stroke="currentColor" stroke-width="1.1"/>`).join(''),
  vind:(x, y) => `<path d="M${x - 16} ${y - 4}h22a5 5 0 1 0 -5 -5M${x - 16} ${y + 2}h30M${x - 16} ${y + 8}h20a4 4 0 1 1 -4 4" fill="none" stroke="currentColor" stroke-width="1.8"/>`
};
const NAMN = { sol:'sol', moln:'moln', regn:'moln med regn', sno:'moln med snö', vind:'blåst' };
const DAGEN = (...d) => ({ figure:`<svg viewBox="0 0 300 116" role="img" aria-label="Vädret under en dag. ${d.map(([t, v, g]) => `Klockan ${t.replace(/\s*h/, '')}: ${NAMN[v]}, ${String(g).replace('-', 'minus ')} grader`).join('. ')}."><rect x="2" y="2" width="296" height="112" rx="10" fill="none" stroke="currentColor" stroke-width="1.2"/>${d.map(([t, v, g], i) => { const x = 39 + i * 74; return (i ? `<line x1="${x - 37}" y1="12" x2="${x - 37}" y2="104" stroke="currentColor" stroke-width="0.7"/>` : '') + `<text x="${x}" y="25" text-anchor="middle" style="font-size:14px">${t}</text>` + VADER[v](x, 57) + `<text x="${x}" y="100" text-anchor="middle" style="font-size:14px">${String(g).replace('-', '−')} °C</text>`; }).join('')}</svg>` });

const REUNION = FRA('Une île, deux météos',
  'Je m’appelle Loan et j’habite à Saint-Pierre, à La Réunion. C’est une île française dans l’océan Indien, loin de l’Europe. Aujourd’hui, il fait vingt-cinq degrés à la plage et il y a du soleil.',
  'Ce week-end, je vais marcher dans les montagnes avec ma cousine. Là-haut, il fait seulement neuf degrés le matin ! L’après-midi, il y a souvent des nuages et on ne voit plus rien. Alors nous partons à six heures.',
  'Dans mon sac, il y a un maillot de bain et un gros pull. Ma cousine rigole, mais j’ai besoin des deux !');

const A1 = [
  V('Du ska hälsa på Kim på ön Martinique. Vilket råd får du?', 'Lämna vinterjackan hemma.',
    [['Ta med en varm jacka till ön.','Hur många grader är det hos Kim? Och vad ska man göra med ”le manteau”?'],['Köp en ny jacka på ön.','Kim skriver var jackan ska vara. Vad betyder ”à la maison”?']],
    ['Är det varmt eller kallt hos Kim?','”Laisse” är en uppmaning av ”laisser”, lämna. Var ska saken lämnas?'],
    '”Laisse ton manteau à la maison” = lämna din vinterjacka hemma. Det är 29 grader på Martinique, en fransk ö i Karibien.', FRA('Message de Kim, Martinique', 'Ici, il fait vingt-neuf degrés ! Laisse ton manteau à la maison et prends tes sandales.')),
  S('Det droppar på fönstret just nu. Skriv verbet som saknas.', 'pleut', ['il pleut'],
    [['pleure','Det betyder gråter. Ordet du söker är likt men slutar på t. Hur stavas det?'],['pluie','Det är substantivet, regn. Vilken form har verbet efter ”il”?'],['pleuvoir','Det är infinitiv, att regna. Vilken form har verbet efter ”il”?'],['neige','Då är det vitt ute. Vad gör det när det droppar?']],
    ['Vad är det för väder när det droppar på fönstret?','Verbet heter ”pleuvoir” i infinitiv. Efter ”il” är det ett kort ord som slutar på t.'],
    'Il pleut = det regnar. ”Il pleure” betyder gråter, och ”la pluie” är regnet.', 'Verbet för att regna har bara en form i presens. Hur ser den ut efter ”il”?', FRA(null, 'Reste ici un moment ! Il ___ et tu n’as pas de veste.')),
  N('Hur många grader blir det i Neuchâtel på eftermiddagen?', 16,
    [[6,'Så varmt är det på morgonen. Vilket tal kommer efter ”cet après-midi”?'],[13,'”Treize” är 13. Hör du ”treize” eller ”seize” i ljudet?'],[60,'”Soixante” är 60. Kan det vara så varmt ute?']],
    ['Vilka två delar av dagen nämns?','”Cet après-midi” betyder i eftermiddag. Vilket tal kommer sedan?'],
    '”Cet après-midi, il fait seize degrés” = i eftermiddag är det 16 grader. Six är 6 och seize är 16.', HOR('Bonjour de Neuchâtel, en Suisse ! Ce matin, il fait six degrés. Cet après-midi, il fait seize degrés, et le soleil revient.')),
  E('Titta på dagens väder. Vilken mening stämmer klockan 16?', 'Il y a du vent.',
    [['Il y a des nuages.','När är det bara moln? Titta på tiden över bilden.'],['Il neige un peu.','Vid vilken tid ser du flingor under molnet?']],
    ['Vilken ruta har tiden 16 h?','Strecken i den rutan rör sig åt sidan. Vad heter det på franska när det blåser?'],
    'Klockan 16 visar bilden blåst: Il y a du vent. Klockan 8 är det sol, klockan 12 moln och klockan 20 snö.', DAGEN(['8 h','sol',2], ['12 h','moln',3], ['16 h','vind',1], ['20 h','sno',0])),
  E('Vilken fråga passar i luckan?', 'Quel temps fait-il chez toi ?',
    [['Quelle heure est-il chez toi ?','”Dix” kan vara ett klockslag. Men vad står efter ”dix” i svaret?'],['Tu as quel âge ?','Talet tio finns i svaret. Men räknar man ålder i ”degrés”?']],
    ['Vad berättar svaret om: tid, ålder eller väder?','”Degrés” betyder grader. Vad brukar man mäta i grader?'],
    'Quel temps fait-il ? = vad är det för väder? ”Le temps” kan betyda både väder och tid, men klockan är ”l’heure”.', FRA(null, '— ___', '— Le ciel est gris et il fait dix degrés.')),
  V('Vem är ”il” i meningen ”Il neige à Liège”?', 'ingen person, ordet hör till vädret',
    [['den som berättar om vädret','Då skulle det stå ”je”. Vem handlar ”il” om här?'],['staden Liège','Staden står efter ”à”. Är det den som gör något i meningen?']],
    ['Vad gör verbet i meningen? Vem kan göra det?','Jämför med svenska ”det regnar”. Vem är ”det”?'],
    'I ”il neige” är ”il” inte någon person. Franskan behöver ett subjekt, precis som svenskan har ”det” i ”det snöar”.'),
  E('Vilka ord passar i luckan?', 'Il y a',
    [['Il fait','De orden passar till beau, froid och grader. Vad passar framför ”des nuages”, moln?'],['Il est','Det passar till klockan: il est midi. Vad säger man när moln finns på himlen?']],
    ['Vad står efter luckan: ett adjektiv eller ett substantiv med artikel?','Moln finns på himlen. Vilka ord betyder det finns?'],
    'Il y a des nuages = det är molnigt (det finns moln). ”Il fait” har oftast adjektiv eller grader, ”il y a” har substantiv: du vent, des nuages, de l’orage. Om blåst kan man också säga ”il fait du vent”.', FRA(null, '___ des nuages, mais il fait doux.')),
  V('Varför är dagen bra för att flyga drake (un cerf-volant)?', 'Det blåser.',
    [['Det är varmt.','Säger rösten något om värme eller grader?'],['Det är molnfritt på kvällen.','Rösten talar om i dag. Vad behöver en drake för att lyfta?']],
    ['Vilka två väderord hör du?','”Il y a du soleil” och en sak till. Vilken av dem lyfter en drake?'],
    '”Il y a aussi beaucoup de vent” = det blåser också mycket. Un cerf-volant är en drake av papper eller tyg.', HOR('Salut, c’est Ibou, de Saint-Louis, au Sénégal. Aujourd’hui, il y a du soleil et il y a aussi beaucoup de vent. C’est parfait pour mon cerf-volant !')),
  V('Du åker tåg västerut. Vilket väder väntar där?', 'fint väder',
    [['snö','Var snöar det: ”à l’est” eller ”à l’ouest”?'],['åska','Vilket väderstreck hör ihop med ”de l’orage”?']],
    ['Vad heter väster på franska?','Öster är ”l’est”. Väster låter nästan som det engelska ordet. Vad står det om vädret där?'],
    '”À l’ouest, il fait beau” = i väster är det fint väder. L’est är öster, le nord norr, le sud söder.', FRA('La météo', 'Dans le nord, il y a de l’orage. À l’est, il neige. À l’ouest, il fait beau.'))
];

const A2 = [
  E('Himlen är svart, men regnet har inte börjat än. Vad säger du?', 'Il va pleuvoir.',
    [['Il pleut.','Så säger man när dropparna redan faller. Har regnet börjat?'],['Il va pleut.','Du är på väg! Vilken form ska verbet ha efter ”va”?']],
    ['Händer det nu eller snart?','För något som snart händer använder man en form av ”aller” och ett verb i infinitiv.'],
    'Il va pleuvoir = det kommer att regna. Aller i presens + infinitiv berättar om något som snart ska hända.'),
  V('Varför går Loan och kusinen redan klockan sex?', 'Molnen brukar komma senare på dagen.',
    [['Det blir för varmt i bergen på dagen.','Hur många grader är det där på morgonen?'],['Bussen till bergen går bara på morgonen.','Står det något om en buss i texten?']],
    ['Hur brukar vädret vara i bergen på eftermiddagen?','”Alors” betyder alltså, därför. Läs meningen precis före det ordet.'],
    '”L’après-midi, il y a souvent des nuages et on ne voit plus rien. Alors nous partons à six heures.” De vill hinna se något före molnen.', REUNION),
  V('Vad gäller för bussarna?', 'De går, men de kommer sent.',
    [['De är inställda hela dagen.','Vad säger rösten med ”partent”: att bussarna går eller stannar?'],['De tar en annan väg.','Rösten nämner en väg. Men vad säger den om bussarnas tid?']],
    ['Vad gör bussarna enligt rösten?','”En retard” betyder försenade. Vilket ord före det säger att bussarna ändå går?'],
    '”Les bus partent, mais ils ont trente minutes de retard” = bussarna går, men de är 30 minuter sena.', HOR('Attention, il neige sur la route de Gap, et la route est glissante. Les bus partent, mais ils ont trente minutes de retard. Regardez l’heure avant de sortir.')),
  S('Skriv ordet som saknas. Det är motsatsen till ”froid”.', 'chaud', [],
    [['chaude','Den formen hör till ”la”-ord, som la soupe. Vilken form har ordet efter ”il fait”?'],['chat','Det är ett djur, en katt. Ordet du söker låter ”å” och slutar på d. Hur stavas det?'],['beau','Då är vädret fint. Vad är motsatsen till kallt?'],['soleil','Det är solen. Vilket adjektiv är motsatsen till kallt?']],
    ['Varför vill personen öppna fönstret?','Ordet har fem bokstäver och börjar på ch.'],
    'Il fait trop chaud ici = det är för varmt här. Efter ”il fait” ändras adjektivet aldrig: il fait chaud, il fait froid.', 'Det betyder varmt. Vilket franskt ord är motsatsen till ”froid”?', FRA(null, 'Ouvre la fenêtre, s’il te plaît ! Il fait trop ___ ici.')),
  N('En mening stämmer inte med bilden. Vilken?', 3,
    [[1,'Titta på rutan 12 h. Vad faller från molnet?'],[2,'Titta på rutan 16 h. Vad visar bilden, och hur många grader är det?']],
    ['Vilka tider nämns i meningarna?','Kontrollera både vädret och talet. Six, seize och soixante är tre olika tal.'],
    'Klockan 20 blåser det, men det är 6 grader (six), inte 16 (seize). De andra meningarna stämmer.', { figure: DAGEN(['8 h','moln',4], ['12 h','regn',8], ['16 h','sol',11], ['20 h','vind',6]).figure + FRAR('À midi, il pleut et il fait huit degrés.','À seize heures, il y a du soleil et il fait onze degrés.','À vingt heures, il y a du vent et il fait seize degrés.').figure, ...NR }),
  V('Vilken av städerna är varmast i dag?', 'Montréal',
    [['Gatineau','Är minus sexton varmare eller kallare än minus fjorton?'],['Québec','Minus nitton är det största talet. Men vad betyder ett stort tal efter ”moins”?']],
    ['Är talen över eller under noll?','”Moins” betyder minus. Vilket av talen ligger närmast noll?'],
    'Montréal har −14 °C, Gatineau −16 °C och Québec −19 °C. Ju närmare noll, desto varmare.', HOR('Voici la météo du Québec. À Montréal, il fait moins quatorze degrés. À Québec, il fait moins dix-neuf. À Gatineau, il fait moins seize. Et demain, il neige encore.')),
  E('Vilket litet ord passar framför ”printemps”, våren?', 'Au',
    [['En','Det passar framför été, automne och hiver, som börjar på vokalljud. Vad börjar ”printemps” på?'],['Dans','Det betyder inuti eller om en stund. Hur säger man på våren?']],
    ['Vilket ord börjar årstiden på: vokalljud eller konsonant?','Man säger en été, en automne och en hiver. Bara våren har ett annat ord.'],
    'Au printemps, il pleut souvent à Bruxelles = på våren regnar det ofta i Bryssel. Men: en été, en automne, en hiver.', FRA(null, '___ printemps, il pleut souvent à Bruxelles.')),
  V('Varför har Loan både badkläder och en tjock tröja i väskan?', 'Det är varmt vid havet och kallt i bergen.',
    [['Det är varmt på lördag och kallt på söndag.','Skiljer texten på två dagar eller på två platser?'],['Kusinen glömmer alltid sin egen tröja.','Vad gör kusinen när hon ser väskan? Står det att något är glömt?']],
    ['Vilka två platser beskriver texten?','Jämför graderna ”à la plage” med graderna ”là-haut”, där uppe.'],
    'Vid stranden är det 25 grader, men i bergen bara 9 på morgonen. Ön har olika väder på olika höjd.', REUNION),
  L('Ordna meningarna från kallast till varmast.', ['Il fait deux degrés.','Il fait moins huit degrés.','Il fait vingt-deux degrés.','Il fait douze degrés.'], 'BADC',
    ['Vilken mening är under noll?','Skriv talen som siffror först: deux, moins huit, vingt-deux, douze.'],
    'Moins huit (−8), deux (2), douze (12), vingt-deux (22). Ordningen är B A D C.', 'Skriv varje tal med siffror. Vilket ord visar att det är under noll?')
];

const A3 = [
  V('Laget vill spela en turnering på en plan utan tak. När är risken för regn minst?', 'i februari',
    [['i augusti','Vad skriver Fatou om juli, augusti och september?'],['i september','Ligger september i regntiden eller i den torra tiden?']],
    ['Vilka två årstider beskriver Fatou?','”Il ne pleut presque pas” = det regnar nästan inte. Vilka månader gäller det?'],
    'Från november till maj regnar det nästan inte i Kaolack. Februari ligger mitt i den torra tiden (la saison sèche).', FRA('Deux saisons', 'Je m’appelle Fatou et j’habite à Kaolack, au Sénégal. Ici, on parle surtout de deux saisons. De novembre à mai, il ne pleut presque pas : c’est la saison sèche. En juillet, en août et en septembre, il pleut souvent, parfois très fort. Après la pluie, tout devient vert. Notre équipe de foot joue sur un terrain sans toit, alors on regarde toujours le ciel !')),
  V('Vad händer troligen med matchen?', 'Den spelas inte i dag.',
    [['Den börjar om en timme som vanligt.','Hur ser planen ut, och vad gör domaren?'],['Den är redan slut.','När skulle matchen börja enligt rösten?']],
    ['Vad är problemet med planen?','”Le terrain est tout blanc” = planen är helt vit. Vad vill domaren säga till lagen, tror du?'],
    'Planen är täckt av snö, det snöar fortfarande, och domaren (l’arbitre) ringer båda lagen. Då blir det troligen ingen match i dag.', HOR('Allô, Papi ? C’est Jade. Le match commence dans une heure, mais le terrain est tout blanc et il neige encore. L’arbitre téléphone aux deux équipes. Ne prends pas la voiture, je te rappelle !')),
  V('Alex skriver om vädret: ”Aujourd’hui, il est froid.” Vilken förklaring hjälper Alex?', 'Väder har ”il fait”. ”Il est froid” beskriver en sak.',
    [['Väder har ”il a”. Det ska vara ”il a froid”.','”Il a froid” betyder att en person fryser. Handlar meningen om en person?'],['Adjektivet ska ha -e efter ”aujourd’hui”.','Vilket ord bestämmer adjektivets form? Är det ett tidsord?']],
    ['Kan man säga ”il est froid” om kaffe? Om vädret?','Tänk på hur väderfraser brukar börja: med ”être”, ”avoir” eller ”faire”?'],
    'Il fait froid = det är kallt ute. Il est froid = den är kall, till exempel kaffet. Il a froid = han fryser.'),
  S('Skriv ordet som saknas. Det är en form av ”aller”, och meningen handlar om något som snart händer.', 'va', [],
    [['vais','Den formen hör till ”je”. Vilken form hör till ”il”?'],['aller','Det är infinitiv. Vilken form hör till ”il”?'],['vas','Den formen hör till ”tu”. Vilken form hör till ”il”?'],['vont','Den formen hör till ”ils”. Är ”il” en eller flera?']],
    ['Vilket ord är subjekt i meningen?','Je vais, tu vas, nous allons, vous allez, ils vont. Vilken form saknas i raden?'],
    'Ce soir, il va geler = i kväll blir det frost. Il + va + infinitiv berättar om något som snart ska hända.', 'Böj ”aller”: vilken form kommer efter ”il”?', FRA(null, '— Il fait doux maintenant.', '— Oui, mais ce soir, il ___ geler. Rentre les plantes !')),
  E('Vilken dag var det fel på själva vädret i prognosen, inte bara på graderna?', 'mercredi',
    [['lundi','Den dagen skiljer det en grad. Men stämmer vädret?'],['mardi','Den dagen är graderna olika. Men vad är det för väder i båda kolumnerna?']],
    ['Vad jämför de två kolumnerna?','”Prévu” är det som var väntat och ”réel” det som blev. Jämför väderordet rad för rad.'],
    'På onsdagen (mercredi) var det väntat moln, men det blev åska. Måndag och tisdag stämde vädret, bara graderna skilde lite.', FRATAB('Trois jours à Luxembourg', ['Jour','Prévu','Réel'], [['lundi','soleil, 18 °C','soleil, 17 °C'],['mardi','pluie, 12 °C','pluie, 14 °C'],['mercredi','nuages, 15 °C','orage, 15 °C']])),
  V('Termometern visar tre grader. Varför känns det ändå kallare?', 'Vinden är kall.',
    [['Solen har gått ner.','Rösten säger att solen kommer tillbaka på onsdag. Men vad gör det kallt nu?'],['Termometern är trasig.','Säger rösten att talet är fel, eller att något annat påverkar hur det känns?']],
    ['Vilket ord nämns precis före ”on a l’impression”?','”La bise” förklaras i ljudet: ”ce vent du nord”. Vad gör den?'],
    '”Avec la bise, ce vent du nord” = med la bise, den här nordliga vinden, känns det som minus fyra. ”Une bise” är också en puss på kinden.', HOR('Ici Radio Léman, à Genève. Il fait trois degrés. Mais avec la bise, ce vent du nord, on a l’impression qu’il fait moins quatre. Le soleil revient mercredi.')),
  E('Vilket ord binder ihop meningen på ett begripligt sätt?', 'alors',
    [['parce que','Det betyder därför att och visar orsaken. Kommer orsaken före eller efter luckan?'],['mais','Det betyder men och visar en motsats. Är det konstigt att båten stannar när det blåser?']],
    ['Vad är orsak och vad är följd?','Vinden kommer först, sedan det som händer med båten. Vilket ord betyder alltså, så?'],
    'Il y a trop de vent à Tanger, alors le bateau ne part pas = det blåser för mycket, så båten går inte. ”Parce que” visar orsaken, ”alors” följden.', FRA(null, 'Il y a trop de vent à Tanger, ___ le bateau ne part pas.')),
  V('Nour och Enzo har samma väder. Varför är de inte överens?', 'De vill göra olika saker.',
    [['De är på olika platser.','Vilken plats nämns i rubriken? Gäller den båda?'],['De har läst olika grader.','Vilket tal skriver Nour, och vilket skriver Enzo?']],
    ['Vad planerar Nour, och vad planerar Enzo?','”Dehors” betyder utomhus. ”La neige fond” = snön smälter. För vem är det ett problem?'],
    'Båda skriver att det är tio grader. Nour vill äta ute och är nöjd. Enzo vill åka skidor, och då är det tråkigt att snön smälter.', FRA('Messages de Chamonix', 'Nour : Dix degrés ! Quel beau temps, on mange dehors à midi !', 'Enzo : Dix degrés ? Oh non ! La neige fond et je veux faire du ski.')),
  V('Vad menar den andra personen med ”un temps de chien”?', 'Det är riktigt dåligt väder.',
    [['Det är dags att gå ut med hunden.','”Le temps” kan vara tid eller väder. Vill personen gå ut nu?'],['Det är ett väder som hundar gillar.','Vad vill personen vänta på innan de går ut?']],
    ['Vill personen gå ut nu eller vänta?','”La fin de la pluie” = slutet på regnet. Hur är vädret då just nu?'],
    '”Un temps de chien” är ett uttryck: riktigt dåligt väder. Personen vill vänta tills regnet är slut. Uttryck går inte alltid att översätta ord för ord.', FRA(null, '— Tu sors avec Filou maintenant ?', '— Non, il fait un temps de chien ! On attend la fin de la pluie.'))
];

omrade({ arskurs:8, amne:'franska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'franska-ak8-vaderrapporten', spar:1, uppgift:A1[2] },
    { del:'franska-ak8-vaderrapporten', spar:1, uppgift:A1[6] },
    { del:'franska-ak8-vaderrapporten', spar:2, uppgift:A2[0] },
    { del:'franska-ak8-vaderrapporten', spar:2, uppgift:A2[5] },
    { del:'franska-ak8-vaderrapporten', spar:3, uppgift:A3[2] },
    { del:'franska-ak8-vaderrapporten', spar:3, uppgift:A3[7] }
  ],
  delar:{
    'franska-ak8-vaderrapporten': {
      titel:'Franska: La météo',
      forklaring:[
        'Väder börjar ofta med ”il fait” och ett adjektiv: Il fait beau. Il fait froid. Regn och snö har egna verb: Il pleut. Il neige. Substantiv har ”il y a”: Il y a du vent. Il y a [[de l’orage]].',
        'Grader säger man också med ”il fait”: Il fait quinze degrés. Under noll säger man ”moins”: Il fait moins trois.',
        'Snart händer något: ”il va” + verb i infinitiv. Il va neiger = det kommer att snöa. Il va faire beau = det blir fint väder.',
        'När du lyssnar behöver du inte förstå varje ord. Leta efter tre saker: platsen, vädret och siffran. Lyssna också efter tidsord: ce matin, [[cet après-midi]], ce soir, demain.'
      ],
      exempel:{ titel:'Exempel: lyssna efter tre saker', steg:[
        'Du hör: ”À Rabat, il y a du soleil ce matin, mais ce soir, il va y avoir des nuages. Il fait vingt et un degrés.”',
        'Platsen: Rabat, i Marocko. Stadens namn kommer ofta efter ”à”.',
        'Vädret: ”du soleil” på morgonen. ”Il va y avoir des nuages” betyder att det blir molnigt i kväll.',
        'Siffran: ”vingt et un”, 21. Den står precis före ”degrés”.'
      ] },
      ord:{
        'la météo':'väderrapporten',
        'le temps':'vädret, men också tiden',
        'de l’orage':'åska (maskulint: un orage)',
        'le ciel':'himlen',
        'la bise':'en kall nordlig vind, till exempel i Genève. Une bise är också en puss på kinden.',
        'moins':'minus: moins cinq',
        'cet après-midi':'i eftermiddag',
        'l’est':'öster (maskulint). L’ouest är väster.',
        'geler':'frysa till is'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'Du är kapten på en båt som du hittar på. Skriv vad du säger i högtalaren till passagerarna på franska, 5–7 meningar. Berätta om vädret just nu, vad som snart händer med vädret och vad passagerarna kan göra.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag berättar om vädret nu, till exempel ”il fait” eller ”il y a”.','Jag skriver hur många grader det är.','Jag använder ”il va” + infinitiv om något som snart händer.','Jag har med ett råd eller tips till passagerarna.'],
        exempel:'Mesdames et messieurs, bienvenue à bord ! Aujourd’hui, …',
        modell:{
          1:'Bonjour à tous ! Il fait froid aujourd’hui. Il fait six degrés. Il y a des nuages. Ce soir, il va pleuvoir. Vous pouvez boire un thé au café.',
          2:'Mesdames et messieurs, bonjour ! Il fait beau et il y a un peu de vent. Il fait dix-huit degrés sur la mer. À midi, il va y avoir des nuages, mais il ne va pas pleuvoir. Vous pouvez prendre des photos dehors. Le café est ouvert jusqu’à seize heures.',
          3:'Mesdames et messieurs, bienvenue à bord ! Il fait encore beau, mais le ciel devient gris à l’ouest. Il fait douze degrés, et avec le vent, on a l’impression qu’il fait plus froid. Dans une heure, il va y avoir de l’orage. Alors, restez à l’intérieur, s’il vous plaît. Le café reste ouvert et il y a des jeux pour tout le monde. Demain matin, il va faire beau et vous allez voir la côte.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (franska åk 8) === */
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

const FRATAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="fr"') });

const TISSU = FRA('Au marché de Treichville, à Abidjan',
  '— Bonjour, madame. Je cherche du tissu pour faire des rideaux.',
  '— Bienvenue ! J’ai ce tissu bleu et ce tissu jaune avec des oiseaux.',
  '— Le jaune est très joli. Combien coûte un mètre ?',
  '— Deux mille cinq cents francs. Le bleu coûte deux mille francs.',
  '— Il me faut six mètres. Le bleu coûte moins, mais mon salon est déjà tout bleu… Je prends le jaune !',
  '— Très bon choix. Je le coupe tout de suite.');
const RETOUR = FRA('Échanges et retours',
  'Vous avez trente jours pour rapporter un article.',
  'Avec le ticket de caisse, vous pouvez l’échanger ou recevoir votre argent.',
  'Sans le ticket, nous vous donnons un bon d’achat pour le magasin.',
  'Articles en solde : vous pouvez les échanger contre une autre taille, mais nous ne rendons pas l’argent.');

const A1 = [
  E('Du pekar på ett par skor och vill prova dem. Vilket ord passar i luckan?', 'ces',
    [['cette','Det passar till ett ”la”-ord i singular. Är skorna en eller flera?'],['ce','Det passar till ett ”le”-ord i singular. Är skorna en eller flera?']],
    ['Står ”chaussures” i singular eller plural?','Ordet betyder de här. Vilken av formerna slutar som ”les” och ”des”?'],
    'Je peux essayer ces chaussures ? = kan jag få prova de här skorna? ce (le), cette (la), ces (les).', FRA(null, 'Bonjour, je peux essayer ___ chaussures, s’il vous plaît ?')),
  V('Hur kan du betala i dag?', 'med mynt och sedlar',
    [['med kort','Vad säger rösten om ”la machine”?'],['med en biljett','”Un billet” kan vara en biljett. Vad betyder ordet när man ska betala?']],
    ['Vad fungerar inte i affären?','”Des pièces” är runda och ”un billet” är av papper. Vad kan det vara när man betalar?'],
    '”Des pièces ou un billet” = mynt eller en sedel. Kortmaskinen fungerar inte: ”la machine ne marche pas”.', HOR('Alors, ça fait douze euros. Ah, désolée, la machine pour les cartes ne marche pas aujourd’hui. Vous avez des pièces ou un billet ?')),
  N('Vad kostar solglasögonen? Svara i dirham.', 95,
    [[80,'Du har hört ”quatre-vingt”. Vilket ord kommer direkt efter?'],[15,'”Quinze” är sista delen av talet. Vad kommer före det?'],[85,'Talet börjar på 80. Men slutar det på ”cinq” eller ”quinze”?']],
    ['Vilka två delar har talet?','”Quatre-vingt” är 4 · 20. Lägg sedan till ordet efter.'],
    'Quatre-vingt-quinze = 80 + 15 = 95. I Belgien och Schweiz säger många ”nonante-cinq”. Dirham är pengarna i Marocko.', HOR('Bienvenue dans ma boutique à Rabat ! Ces lunettes de soleil coûtent quatre-vingt-quinze dirhams.')),
  S('Skriv verbet som saknas. Det är ett artigt sätt att säga vad man vill ha, och det börjar på v.', 'voudrais', [],
    [['veux','Det betyder vill och låter rakare. Vilken form av samma verb är artigare?'],['voudrai','Du är nära! Vilken bokstav saknas i slutet?'],['vais','Det betyder går eller åker. Vilket verb handlar om att vilja?'],['vous','Det betyder ni. Vilket verb handlar om att vilja?']],
    ['Vad vill kunden: ha, göra eller gå?','Det är samma verb som ”je veux”, men i en mjukare form. Efter ”je” slutar den på -ais.'],
    'Je voudrais une lampe de poche = jag skulle vilja ha en ficklampa. Det är artigare än ”je veux”.', 'Kunden är artig. Vilken form av verbet vouloir, vilja, använder man då?', FRA(null, '— Bonjour. Je ___ une lampe de poche, s’il vous plaît.', '— Oui, elles sont là, à gauche.')),
  V('Vad berättar kunden med svaret ”Du trente-neuf”?', 'sin skostorlek',
    [['vad skorna får kosta','Vad är ordet ”pointure”? Hade expediten frågat om pris med det ordet?'],['sin ålder','Ålder säger man med ”j’ai … ans”. Vad frågar expediten om?']],
    ['Vad behöver en expedit i en skoaffär veta?','”La taille” är storleken på kläder. Vilket ord har man för skor?'],
    '”Quelle pointure ?” = vilken skostorlek? ”La pointure” används om skor, ”la taille” om kläder.', FRA('Au magasin de chaussures', '— Vous faites quelle pointure ?', '— Du trente-neuf.')),
  E('Du har hittat allt du behöver. Vad svarar du?', 'Non merci, c’est tout.',
    [['Oui merci, encore un cahier.','”Encore un” betyder en till. Vill du ha fler saker eller är du klar?'],['Non merci, c’est trop.','”Trop” betyder för mycket. Vill du säga att något är för mycket eller att du är klar?']],
    ['Vill du köpa mer?','Expediten frågar om du vill ha något annat. Vilket svar betyder att det räcker?'],
    '”Non merci, c’est tout” = nej tack, det är allt. ”Vous désirez autre chose ?” = önskar ni något annat?', FRA(null, '— Voilà vos deux cahiers. Vous désirez autre chose ?', '— ___')),
  E('Det heter ”une écharpe” (en halsduk). Vilken färgform passar i luckan?', 'verte',
    [['vert','Den formen hör till ”un”-ord. Vilken artikel har écharpe?'],['vertes','Den formen är i plural. Hur många halsdukar söker kunden?']],
    ['Är ordet maskulint eller feminint, och är det en eller flera?','Efter ett ”une”-ord får färgen oftast ett -e: un sac noir, une veste noire.'],
    'Une écharpe verte = en grön halsduk. Färgen står efter substantivet och böjs efter det: vert, verte, verts, vertes.', FRA(null, 'Bonjour, je cherche une écharpe ___.')),
  V('Lappen sitter på dörren till en liten affär. Vad kan du göra?', 'vänta en liten stund',
    [['komma tillbaka i morgon','”De retour” betyder tillbaka. När är personen tillbaka?'],['gå in och sätta dig','Är det någon där som kan öppna just nu?']],
    ['Hur lång tid står det på lappen?','”De retour” betyder tillbaka, och ”dans” visar hur långt det är kvar.'],
    '”De retour dans dix minutes” = tillbaka om tio minuter. ”Merci de patienter” = tack för att du väntar.', FRA(null, 'De retour dans dix minutes.', 'Merci de patienter !')),
  E('Du har provat solglasögonen, ”les lunettes”, och vill köpa dem. Vad säger du?', 'Je les prends.',
    [['Je la prends.','”La” ersätter ett ord i singular. Är ”les lunettes” singular eller plural?'],['Je prends les.','Rätt ord, men var ska det stå: före eller efter verbet?']],
    ['Vilken artikel har ordet?','Samma lilla ord som artikeln ersätter saken. Det står före verbet.'],
    'Je les prends = jag tar dem. le → je le prends, la → je la prends, les → je les prends.')
];

const A2 = [
  V('Vad händer direkt när kunden har bestämt sig?', 'Säljaren klipper till tyget.',
    [['Säljaren hämtar en ny färg.','Hur många färger visas, och när?'],['Kunden går för att hämta pengar.','Säger kunden något om det? Vad säger säljaren sist?']],
    ['Vem säger den sista repliken?','”Couper” gör man med en sax. ”Le” pekar på det som kunden har valt.'],
    '”Je le coupe tout de suite” = jag klipper det genast. ”Le” ersätter ”le tissu jaune”, det gula tyget.', TISSU),
  E('Du vill veta priset på handskarna. Vilket ord passar i luckan?', 'coûtent',
    [['coûte','Den formen passar till en sak. Är ”ces gants” en eller flera?'],['coûtes','Den formen hör till ”tu”. Vad är det som kostar?']],
    ['Vad är subjektet: en sak eller flera?','I plural slutar verb på -er på -ent, även om det inte hörs.'],
    'Combien coûtent ces gants ? = vad kostar de här handskarna? En sak: Combien coûte ce bonnet ?', FRA(null, 'Combien ___ ces gants, s’il vous plaît ?')),
  V('Vad föreslår expediten?', 'att beställa varan',
    [['att gå till en annan affär','Nämner rösten någon annan affär? Vad händer på fredag?'],['att välja en annan modell','Handlar ”il arrive vendredi” om samma modell eller en ny?']],
    ['Finns modellen i affären i dag?','”Je peux” betyder jag kan. Vilket verb kommer sedan, och vad händer på fredag?'],
    '”Je peux le commander : il arrive vendredi” = jag kan beställa den, den kommer på fredag. ”Il n’y en a plus” = det finns inga kvar.', HOR('Ce casque ? Ah, désolé, il n’y en a plus dans le magasin. Mais je peux le commander pour vous. Il arrive vendredi.')),
  V('Vad ska Zoé göra på lördag?', 'gå i affärer',
    [['läsa tidningar','Ordet ”magasin” är en falsk vän. Vad är ”un magasin” på franska?'],['arbeta i ett lager','Zoé behöver saker till vintern. Hur får man tag i dem?']],
    ['Vad behöver Zoé till vintern?','Verbet kommer från ”le magasin”, affären. Vad gör man där?'],
    '”Magasiner” är franska i Québec och betyder gå i affärer. I Frankrike säger många ”faire les magasins”. ”Une tuque” är en mössa och ”des mitaines” är tumvantar i Québec.', FRA('Message de Zoé, Québec', 'Samedi, je vais magasiner avec Florence. L’hiver arrive et je n’ai pas de tuque ! Florence cherche des mitaines. Tu viens avec nous ?')),
  E('Vilket ord passar i luckan?', 'de',
    [['des','I en vanlig mening är det rätt: j’ai des piles. Vad händer med ”des” efter ”ne … pas”?'],['les','Då menar man några bestämda batterier. Vad säger man när det inte finns några alls?']],
    ['Har expediten batterier eller inte?','Efter ”ne … pas” byts un, une och des ut mot samma lilla ord.'],
    'Je n’ai pas de piles = jag har inga batterier. Efter ”ne … pas” blir un, une och des oftast ”de”.', FRA(null, '— Vous vendez des piles ?', '— Non, désolée, je n’ai pas ___ piles.')),
  S('Priset är för högt för kunden. Skriv ordet som saknas.', 'cher', [],
    [['chère','Den formen hör till ”la”-ord. Står det ”un” eller ”une” framför modèle?'],['grand','Det handlar om storlek. Vilket ord handlar om pris?'],['prix','Det är substantivet, pris. Vilket adjektiv betyder dyr?']],
    ['Handlar problemet om storlek, färg eller pris?','”Moins” betyder mindre. Tillsammans betyder orden billigare. Ordet börjar på ch.'],
    'Un modèle moins cher = en billigare modell. ”Moins cher” (mindre dyr) är det vanliga sättet att säga billigare.', 'Ordet betyder dyr. Vilket franskt adjektiv på fyra bokstäver är det?', FRA(null, '— Cette montre coûte soixante euros.', '— Vous avez un modèle moins ___ ?', '— Oui, celui-ci coûte trente euros.')),
  V('Vad får kunden förutom kvittot?', 'växel',
    [['utländska pengar','”La monnaie” kan betyda valuta. Men vad får man i kassan när man har betalat för mycket?'],['en plånbok','Vilket belopp nämns? Är det något man köper eller får tillbaka?']],
    ['Vad får man tillbaka när man betalar med en stor sedel?','”Le ticket” är kvittot. Vad är då ”votre monnaie”, fyra euro?'],
    '”Votre monnaie : quatre euros” = er växel, fyra euro. ”La monnaie” är växel eller småpengar. Pengar i allmänhet heter ”l’argent”.', HOR('Merci beaucoup, monsieur. Voilà votre ticket et votre monnaie : quatre euros. Et n’oubliez pas votre sac !')),
  E('Det heter ”une affiche” (en affisch). Vad passar i luckan?', 'l’',
    [['la','Rätt genus. Men vad händer med ”la” före ett verb som börjar på vokal?'],['les','Det ersätter flera saker. Hur många affischer gäller det?']],
    ['Vilken bokstav börjar verbet efter luckan på?','Före en vokal förlorar både ”le” och ”la” sin vokal.'],
    'Je l’achète = jag köper den. Le och la blir ”l’” före vokal: je l’achète, je l’aime.', FRA(null, 'Cette affiche est super ! Je ___achète pour ma chambre.')),
  N('Hur många franc mer betalar kunden för det gula tyget än för det blå, för alla sex metrarna?', 3000,
    [[500,'Det är skillnaden för en meter. Hur många meter behöver kunden?'],[15000,'Det är hela priset för det gula. Vad hade det blå kostat?'],[12000,'Det är hela priset för det blå. Vad kostar det gula?']],
    ['Vad skiljer det per meter?','Deux mille cinq cents är 2 500 och deux mille är 2 000. Räkna sedan med antalet meter.'],
    'Skillnaden är 500 franc per meter, och 6 · 500 = 3 000 franc. I Elfenbenskusten betalar man med ”le franc CFA”.', TISSU)
];

const A3 = [
  V('Nadia köpte en jacka på rea förra veckan. Den är för liten, och Nadia har kvar kvittot. Vad kan Nadia få?', 'jackan i en större storlek',
    [['pengarna tillbaka','Gäller den regeln också för ”articles en solde”?'],['ingenting, för den var på rea','Vad står det efter ”Articles en solde” att man ändå kan göra?']],
    ['Vilken rad handlar om varor på rea?','”En solde” betyder på rea. ”Échanger contre” betyder byta mot. Vad får man byta till?'],
    'Varor på rea går att byta mot en annan storlek (”une autre taille”), men man får inte tillbaka pengarna.', RETOUR),
  E('Vilka ord passar i luckan?', 'elles sont trop petites',
    [['ils sont trop petits','Det heter ”une boîte”, en låda. Vilket pronomen passar till ”une”-ord i plural?'],['elle est trop petite','Rätt genus. Men gäller det en sak eller flera?']],
    ['Är ”boîtes” maskulint eller feminint, och är det en eller flera?','Tre saker ska stämma: pronomenet, verbet och adjektivets ändelse.'],
    'Les boîtes … elles sont trop petites = lådorna är för små. Une boîte är feminint, så det blir elles och petites.', FRA(null, '— Alors, ces boîtes ?', '— Elles sont belles, mais ___.')),
  N('Du vill kunna använda räknaren direkt. Hur många euro måste du betala?', 12,
    [[9,'Det räcker till räknaren. Men vad saknas i lådan?'],[3,'Det är priset på batterierna. Vad kostar räknaren?'],[6,'Du har räknat skillnaden. Behöver du båda sakerna?']],
    ['Vad behöver räknaren för att fungera?','”Les piles” är batterier. Lyssna efter var de finns och vad de kostar.'],
    'Räknaren kostar 9 euro och batterierna (les piles) 3 euro: 9 + 3 = 12 euro.', HOR('Cette calculatrice coûte neuf euros. Mais attention, elle ne marche pas sans piles, et il n’y a pas de piles dans la boîte. Elles sont à la caisse. Le paquet coûte trois euros.')),
  E('Skolan har loppis, och en klasskamrat säljer ett spel. Vilken fråga passar?', 'Tu vends ce jeu combien ?',
    [['Vous vendez ce jeu combien ?','Den är rätt byggd. Men vilket tilltal använder man till en klasskamrat?'],['Tu vendez ce jeu combien ?','”Tu” passar. Vilken ändelse har verbet efter ”tu”?']],
    ['Vem pratar du med: en okänd vuxen eller en klasskamrat?','Verbet måste passa till ordet före: tu … -s, vous … -ez.'],
    '”Tu vends ce jeu combien ?” = hur mycket säljer du det här spelet för? Till en klasskamrat säger man ”tu”, till en okänd expedit ”vous”.'),
  V('Elias köpte en bok till fullt pris i går men har tappat kvittot. Boken är hel. Vad får Elias om boken lämnas tillbaka?', 'ett tillgodokvitto i affären',
    [['pengarna, för det har gått en dag','Tiden stämmer. Men vad mer krävs för att få pengar?'],['ingenting, för boken måste ha kvitto','Läs raden som börjar med ”Sans le ticket”. Säger den att man inte får något?']],
    ['Vad saknar Elias?','”Sans” betyder utan. Läs den raden. Vad kan man göra med ”un bon d’achat pour le magasin”?'],
    '”Sans le ticket, nous vous donnons un bon d’achat” = utan kvitto ger vi er ett tillgodokvitto, som man kan handla för i affären.', RETOUR),
  S('Kunden säger nej till kjolen. Skriv ordet som ersätter ”la jupe”.', 'la', [],
    [['le','Det ersätter ett ”le”-ord. Vilken artikel har jupe?'],['elle','Det används när kjolen är subjekt: elle est jolie. Här är kjolen det man tar. Vilket ord passar då?'],['les','Det ersätter flera saker. Hur många kjolar är det?'],['l’','Den formen används före vokal. Vilken bokstav börjar ”prends” på?']],
    ['Är kjolen den som gör något, eller det som någon tar?','Ordet är likadant som artikeln i ordlistan. ”Ne … pas” ändrar inte det.'],
    'Je ne la prends pas = jag tar den inte. Ordet står mellan ”ne” och verbet.', 'Vilken artikel har ordet jupe? Samma ord ersätter saken.', FRA(null, 'Cette jupe est jolie, mais elle est un peu courte. Je ne ___ prends pas, merci.')),
  V('Vad händer om du betalar i euro i affären i Genève?', 'Du får växeln i franc.',
    [['Du får växeln i euro.','Lyssna på ordet efter ”la monnaie en”. Vilka pengar är det?'],['Du får inte handla där.','”Vous pouvez” betyder ni kan. Vad kan man göra enligt rösten?']],
    ['Vilka två sorters pengar nämns?','”Je vous rends la monnaie” = jag ger er växeln. Vilken valuta kommer sedan?'],
    '”Je vous rends la monnaie en francs” = jag ger er växeln i franc. I Schweiz betalar man med schweiziska franc.', HOR('Alors, ça fait trente-deux francs. Vous n’avez pas de francs ? Pas de problème, vous pouvez payer en euros. Mais je vous rends la monnaie en francs.')),
  V('Lina har skrivit ”Je voudrais cette manteau noire”. Det heter ”le manteau”. Vad ska ändras?', 'både ”cette” och ”noire”',
    [['bara ”cette”','Bra, det ordet ska ändras. Men vilken form ska färgen ha efter ett ”le”-ord?'],['bara ”noire”','Bra, färgen ska ändras. Men passar ”cette” till ett ”le”-ord?']],
    ['Vilka ord i meningen måste passa ihop med ”manteau”?','Kontrollera ordet före och ordet efter. Vilka former hör till ”le”?'],
    'Je voudrais ce manteau noir. ”Le manteau” är maskulint, så det blir ”ce” och ”noir”. Cette och noire hör till ”la”-ord.'),
  L('Ordna samtalet i skoaffären.', ['— Oui, bien sûr. Alors, ça va ?','— Bien sûr. Vous faites quelle pointure ?','— Bonjour. Je cherche des bottes pour l’hiver.','— Du trente-huit. Je peux essayer ce modèle ?','— Non, pas très bien. Vous avez du trente-neuf ?'], 'CBDAE',
    ['Vem hälsar först, och vad frågar expediten då?','”Du trente-huit” är ett svar. Vilken fråga har kunden fått precis före?'],
    'Kunden hälsar (C), expediten frågar om storleken (B), kunden svarar och vill prova (D), expediten undrar hur det känns (A), och kunden vill prova en annan storlek (E).', 'Para ihop fråga och svar: ”quelle pointure” med ett tal, och ”ça va” med hur skorna känns. Vad kommer först?')
];

omrade({ arskurs:8, amne:'franska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'franska-ak8-handla', spar:1, uppgift:A1[4] },
    { del:'franska-ak8-handla', spar:1, uppgift:A1[8] },
    { del:'franska-ak8-handla', spar:2, uppgift:A2[1] },
    { del:'franska-ak8-handla', spar:2, uppgift:A2[6] },
    { del:'franska-ak8-handla', spar:3, uppgift:A3[3] },
    { del:'franska-ak8-handla', spar:3, uppgift:A3[7] }
  ],
  delar:{
    'franska-ak8-handla': {
      titel:'Franska: Faire les courses',
      forklaring:[
        'I affären är man artig: Bonjour, je voudrais … Je cherche … Expediten säger ”vous”, och du också. Frågan om priset beror på antalet: Combien coûte ce pull ? Combien coûtent ces chaussettes ?',
        'Storleken på kläder heter [[la taille]] och på skor [[la pointure]]. Passar det inte säger du att plagget är för stort eller litet: Le pull est trop grand. La robe est trop longue.',
        'När du pekar säger du ”den här”: ce sac (le), cette lampe (la), ces gants (les). Före vokal blir ”ce” till ”cet”: cet anorak.',
        'Vill du köpa saken? Ersätt den med le, la eller les före verbet: Le sac ? Je le prends. La lampe ? Je la prends. Les gants ? Je les prends. I kassan får du [[le ticket]] och [[la monnaie]].'
      ],
      exempel:{ titel:'Exempel: köp en mössa i Bryssel', steg:[
        'Säg vad du letar efter: Bonjour, je cherche un bonnet.',
        'Fråga om en annan färg. ”Le bonnet” blir ”le”, och ”le” blir ”l’” före ”avez”: Vous l’avez en bleu ?',
        'Fråga om priset. Det är en sak: Combien coûte ce bonnet ?',
        'Bestäm dig: D’accord, je le prends. Eller: Non merci, je vais réfléchir.'
      ] },
      ord:{
        'la taille':'storleken på kläder',
        'la pointure':'storleken på skor',
        'la monnaie':'växeln, småpengarna. Falsk vän: pengar heter l’argent.',
        'le ticket':'kvittot',
        'une pièce':'ett mynt',
        'un billet':'en sedel, men också en biljett',
        'les piles':'batterierna (feminint: une pile)',
        'en solde':'på rea',
        'échanger':'byta mot något annat',
        'le tissu':'tyget'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'fr',
        uppgift:'En påhittad person rensar sitt rum och vill sälja en sak. Skriv personens annons på franska, 5–7 meningar. Beskriv saken så att någon vill köpa den, och var ärlig om det finns ett fel.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag skriver vilken sak det är och vilken färg den har.','Jag skriver något om storleken, till exempel ”grand”, ”petit” eller ”taille M”.','Jag skriver vad saken kostar.','Jag slutar med en fråga eller en uppmaning till köparen, med ”vous”.'],
        exempel:'À vendre : une lampe rouge. Elle est …',
        modell:{
          1:'Je vends une chaise verte. Elle est petite. Elle est vieille, mais elle est belle. Elle coûte huit euros. Vous la voulez ?',
          2:'Je vends un manteau gris en taille M. Il est presque neuf et il est très chaud. Un bouton est cassé, mais j’ai un autre bouton pour vous. Le manteau coûte quinze euros. Je vends aussi une écharpe grise à trois euros. Vous voulez les essayer ? Venez samedi à dix heures !',
          3:'À vendre : une petite guitare noire. Je ne la vends pas parce qu’elle est mauvaise, mais parce que je joue maintenant du piano. Elle est parfaite pour commencer. Il y a une petite rayure à gauche, mais on ne l’entend pas ! La guitare coûte quarante euros, et le sac est compris dans le prix. Si vous habitez loin, je peux venir en bus. Vous voulez l’essayer d’abord ?' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
