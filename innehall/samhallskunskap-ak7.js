/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: beslutsfattande-och-politiska-ideer === */
/* Samhällskunskap åk 7: Beslutsfattande och politiska idéer. Fakta kontrollerade 2026-12-25. */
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const TAK = TEXT('Tak över cyklarna (skriven för övningen)', 'Regeringen vill att alla nya tågstationer ska ha cykelställ med tak. Den lämnar sitt förslag till riksdagen.',
  'Karim Öberg är vald till riksdagen och sitter i ett utskott. Det är en mindre grupp som arbetar med ett område, här trafik. Utskottet läser förslaget noga och räknar på kostnaden.',
  '– Vi föreslår att riksdagen säger ja, säger Karim.', 'En vecka senare röstar riksdagen. 190 röstar ja och 140 röstar nej. Lagen ska börja gälla i januari.');
const DEL = TEXT('Lagen om reservdelar (skriven för övningen)', 'Många cyklar slängs när det inte går att köpa nya delar. Regeringen vill göra något åt det.',
  'Först får en utredare tänka igenom frågan. Utredaren föreslår att affärer ska sälja reservdelar länge. Delarna ska finnas i tio år efter att en cykel har slutat tillverkas.',
  'Sedan skickas förslaget på remiss. Det betyder att de som berörs får läsa och svara. Cykelverkstäderna är glada. Små affärer skriver att tio år är för länge. De har inte plats för så många delar. En miljöförening vill ha ännu fler år.',
  'Regeringen läser alla svar och ändrar till sju år. Nu blir förslaget en proposition, och den skickas till riksdagen.', 'Ett utskott granskar texten. Till sist röstar riksdagen ja. Två år efter den första idén börjar lagen gälla.');
const VEL = TEXT('Landet Velia (påhittat land, skriven för övningen)', 'I Velia väljer folket ett parlament vart fjärde år. Parlamentet beslutar om lagar, precis som Sveriges riksdag.',
  'En vår får regeringspartiet mer än hälften av platserna. Grundlagen i Velia säger att det ska vara val vart fjärde år. Men grundlagen kan ändras med en enda omröstning, som vilken lag som helst.',
  'Regeringen säger att val är dyra och tar tid. En tisdag röstar parlamentet om saken. På onsdagen gäller den nya regeln: nästa val blir om tolv år. Folket fick inte säga sin mening innan det var klart.',
  '– Vi har följt alla regler, säger regeringschefen i tv samma kväll.', 'Det är sant. Ingen lag har brutits. Ändå samlas tusentals människor på torget.', '– Vi röstade på er för fyra år, säger läraren Olena. Inte för tolv.');

const K1 = [
  V('Vad gjorde regeringen och vad gjorde riksdagen med idén om tak?', 'Regeringen föreslog, och riksdagen beslutade.',
    [['Riksdagen föreslog, och regeringen beslutade.','Vem lämnade förslaget i början av texten? Vilka röstade i slutet?'],['Regeringen beslutade, och riksdagen byggde.','Handlar slutet av texten om att bygga eller om att rösta?']],
    ['Vem nämns först i texten, och vad vill den?','Leta efter vem som röstar. Den som röstar om en lag är den som beslutar.'],
    'Regeringen lämnade ett förslag. Riksdagen röstade ja, 190 mot 140. Bara riksdagen kan besluta om lagar i Sverige.', TAK),
  V('Vad är Karims utskott till för?', 'Att granska förslaget före omröstningen',
    [['Att bygga taken när lagen har börjat gälla','Vad gör utskottet med förslaget, enligt texten? Är det före eller efter beslutet?'],['Att besluta om lagen utan resten av riksdagen','Hur många röstade i slutet av texten? Får de plats i en liten grupp?']],
    ['Vad gör utskottet innan alla röstar?','Läs om vad gruppen läser och räknar på. Varför behövs det?'],
    'Ett utskott läser noga, räknar och ger ett råd. Sedan röstar hela riksdagen. Alla 349 ledamöter hinner inte sätta sig in i varje förslag.', TAK),
  V('Tabellen visar tre personer. Vem av dem sitter i regeringen?', 'Hedda',
    [['Yasin','Vad har folket valt Yasin till, enligt tabellen? Är det samma sak som regeringen?'],['Ewa','Är Ewa vald eller anställd? Vad arbetar Ewa med?']],
    ['Vad heter de personer som statsministern väljer?','Regeringen består av statsministern och ministrarna. Vilken rad passar?'],
    'Hedda är minister och sitter i regeringen. Yasin är vald till riksdagen. Ewa är anställd på en myndighet, som ska se till att beslut blir verklighet.',
    TABELL('Tre uppdrag (skrivet för övningen)', ['Namn','Uppdrag'], [['Yasin','ledamot, vald av folket'],['Hedda','minister, vald av statsministern'],['Ewa','anställd på en myndighet']])),
  T('Varje år gör regeringen en plan för statens pengar, och riksdagen beslutar om den. Vad kallas planen?', 'budget', ['en budget','budgeten','statsbudget','statsbudgeten','statens budget','buget','budjet','budget.'],
    [['lag','En lag är en regel som alla måste följa. Vad kallas en plan för pengar?'],['skatt','Skatt är pengar som kommer in till staten. Vad kallas planen för hur alla pengar ska användas?'],['proposition','Det är namnet på regeringens förslag. Vad kallas själva planen för pengarna?']],
    ['Vilket ord använder också en förening om sin plan för pengar in och ut?','Ordet börjar på bu.'],
    'Det kallas budget. Regeringen lämnar sitt förslag på hösten, och riksdagen beslutar.', 'Vilket ord på bu betyder en plan för pengar?'),
  V('Kungen är Sveriges statschef. Han öppnar riksdagens arbetsår och tar emot andra länders presidenter. Får kungen bestämma om skatten?', 'Nej, statschefen har ingen politisk makt.',
    [['Ja, men bara om regeringen är på resa.','Vem väljer folket för att besluta om lagar och skatter?'],['Ja, om statsministern har bett om det.','Vem beslutar om lagar och skatter i Sverige?']],
    ['Vad gör kungen i de två exemplen?','Skilj på att representera landet och att fatta politiska beslut.'],
    'Kungen representerar Sverige men fattar inga politiska beslut. Riksdagen beslutar om skatter till staten. Den är vald av folket, och det är inte kungen.'),
  N('Val till riksdagen hölls 2026. Det är val vart fjärde år. Aram fyller 18 år i januari 2031. Vilket år kan Aram rösta i ett sådant val för första gången?', 2034,
    [[2031,'Då har Aram fyllt 18 år. Men är det val det året?'],[2030,'Hur gammal är Aram vid det valet?'],[2035,'Räkna fyra år i taget från 2026. Vilka år blir det?']],
    ['Vilka år är det val efter 2026?','Skriv upp valåren. Vilket är det första när Aram har fyllt 18?'],
    'Valen är 2026, 2030, 2034. År 2030 är Aram 17 år. Därför blir det 2034, då Aram är 21. Räkningen gäller om det inte blir ett nytt val däremellan.'),
  V('Riksdagen har beslutat om en ny lag för maten i skolan. Vem ser till att den följs i vardagen?', 'En myndighet under regeringen',
    [['Ett utskott i riksdagen','När arbetar utskottet med en lag, före eller efter beslutet?'],['Kungen, som är statschef','Vad gör statschefen? Hör det dit att kontrollera skolor?']],
    ['Vilka arbetar med ett visst område varje dag, till exempel mat eller vägar?','Regeringen har många sådana till sin hjälp. De har anställda i stället för valda politiker.'],
    'Myndigheter är till exempel Livsmedelsverket och Polismyndigheten. De ska se till att riksdagens och regeringens beslut blir av.'),
  O('Det har varit val i september. Ordna det som händer.', ['Riksdagen röstar om vem som ska bli statsminister.','Folket väljer vilka som ska sitta i riksdagen.','Statsministern väljer sina ministrar.'], 'BAC',
    ['Vilka måste finnas på plats för att kunna rösta om en statsminister?','Vem väljer ministrarna? Då måste den personen redan vara vald.'],
    'Folket väljer riksdagen (B). Riksdagen röstar om statsministern (A), och statsministern väljer ministrarna (C). Folket väljer alltså inte regeringen direkt.', 'Vem väljer vem? Börja med den grupp som folket röstar fram.'),
  V('En proposition kommer från regeringen. En motion kommer från ledamöter i riksdagen. Två ledamöter föreslår att alla museer ska vara gratis en dag i veckan. Vad är det?', 'En motion',
    [['En proposition','Vem kommer förslaget från? Jämför med den första meningen.'],['En ny lag','Har riksdagen röstat ännu? Vad är det innan dess?']],
    ['Vilka har skrivit förslaget?','Leta efter ordet ”ledamöter” i de tre första meningarna.'],
    'Ledamöter kan också föreslå saker, även de som är emot regeringen. Sedan granskar ett utskott motionen, och riksdagen röstar.')
];
const K2 = [
  V('Vad ändrades i förslaget efter remissen?', 'Tiden för hur länge delarna ska finnas',
    [['Vilka affärer som ska slippa lagen','Får någon affär slippa, enligt texten? Jämför talen före och efter.'],['Vem som får besluta om lagen till slut','Vem röstar i slutet? Hade det sagts något annat från början?']],
    ['Vilket tal finns före remissen, och vilket finns efter?','Jämför utredarens förslag med regeringens.'],
    'Tio år blev sju år. De små affärerna hade ett problem som utredaren inte hade tänkt på. Miljöföreningen fick inte sin vilja igenom. Att bli hörd är inte samma sak som att få rätt.', DEL),
  V('Vägen till lagen tog två år. Vad är det bästa skälet till att den har så många steg?', 'Fel och problem kan upptäckas i tid.',
    [['Riksdagen hinner räkna alla röster.','När räknas rösterna, under vägen eller i slutet?'],['Regeringen kan bestämma allt själv.','Hur många olika grupper är med och påverkar i texten?']],
    ['Vad fick regeringen veta tack vare de små affärerna?','Tänk dig att steget med remiss hade hoppats över. Vad hade hänt då?'],
    'Varje steg ger någon ny chansen att se en brist. Det tar tid, men lagen blir bättre genomtänkt. Nackdelen är att viktiga frågor kan få vänta.', DEL),
  V('Riksdagen kan avsätta statsministern, alltså tvinga statsministern att sluta, om 175 av 349 ledamöter röstar för det. Tabellen visar platserna i en påhittad riksdag. Vilket av paren klarar det tillsammans?', 'B och C',
    [['B och D','Lägg ihop partiernas platser. Når de 175?'],['C och D','Lägg ihop partiernas platser. Når de 175?']],
    ['Hur många platser får paren tillsammans?','Räkna ut summan för varje par och jämför med 175.'],
    'B och C har 95 + 80 = 175 platser, precis så många som behövs. B och D får 149, och C och D får 134. Att riksdagen inte längre litar på statsministern kallas misstroende.',
    TABELL('En påhittad riksdag', ['Parti','Platser'], [['A','120'],['B','95'],['C','80'],['D','54']])),
  V('Regeringen lämnar varje höst ett förslag till budget, alltså en plan för statens pengar. Riksdagen beslutar. Varför får inte regeringen besluta själv?', 'Folkets valda ska bestämma över skatten.',
    [['Regeringen har för lite tid att räkna på allt.','Vem har räknat fram förslaget? Är det tiden som är problemet?'],['Riksdagen betalar det mesta med egna pengar.','Varifrån kommer statens pengar?']],
    ['Vilka har folket röstat fram i valet?','Vems pengar är det, och vem kan väljarna byta ut?'],
    'Pengarna kommer mest från skatter. Riksdagen är vald av folket och får därför sista ordet. Den kan också ändra i förslaget.'),
  V('Tabellen visar hur riksdagen kan kontrollera regeringen. En ledamot vill att en minister ska förklara varför tågen är sena. Ledamoten vill inte att ministern ska sluta. Vilket sätt passar?', 'Interpellation',
    [['Misstroende','Vad kan det leda till, enligt tabellen? Vill ledamoten det?'],['KU-granskning','Vad undersöks då, enligt tabellen? Har någon brutit mot reglerna här?']],
    ['Vad vill ledamoten få ut av ministern?','Jämför ”förklara” med den högra kolumnen.'],
    'Med en interpellation ska ministern svara, och sedan blir det debatt. KU betyder konstitutionsutskottet. Det finns alltså både milda och starka sätt att kontrollera.',
    TABELL('Tre sätt att kontrollera', ['Sätt','Vad händer?'], [['Interpellation','ministern svarar och debatterar'],['KU-granskning','man undersöker om regler har brutits'],['Misstroende','ministern kan tvingas att sluta']])),
  O('En grundlag är en lag som skyddar demokratin. Den kan inte ändras hur som helst. Ordna stegen.', ['Den nya riksdagen säger ja till samma förslag.','Riksdagen säger ja en första gång.','Den ändrade grundlagen börjar gälla.','Folket röstar i ett riksdagsval.'], 'BDAC',
    ['Vad måste hända för att det ska finnas en ny riksdag?','Mellan de två besluten får någon annan säga sitt. Vem?'],
    'Riksdagen säger ja (B). Sedan är det val (D), och den nya riksdagen säger ja igen (A). Därefter gäller ändringen (C). Väljarna får alltså en chans att stoppa den.', 'Var i ordningen kommer folket in? Vad betyder orden ”den nya riksdagen”?'),
  N('Ett förslag till statsminister stoppas om minst 175 ledamöter röstar nej. Vid en omröstning röstar 168 nej. Hur många nej till hade behövts för att stoppa förslaget?', 7,
    [[6,'Räcker det med 174 nej? Läs ordet ”minst” en gång till.'],[13,'Du har dragit bort 168 från ett för stort tal. Vilken gräns står i frågan?'],[343,'Du har lagt ihop talen. Hur långt är det från 168 till 175?']],
    ['Vilken är gränsen?','Räkna från 168 upp till gränsen.'],
    '175 − 168 = 7. Förslaget går igenom, även om fler skulle ha röstat nej än ja. Det räcker att inte mer än hälften är emot.'),
  V('Wilma säger: ”Regeringen beslutar om lagar, och riksdagen ser till att de följs.” Vad har blivit fel?', 'De två rollerna har bytt plats.',
    [['Lagar beslutas av kungen i Sverige.','Vilken uppgift har kungen? Vem röstar om lagar?'],['Riksdagen arbetar inte med lagar.','Vad händer när en proposition kommer till riksdagen?']],
    ['Vem röstar om lagar?','Pröva att byta ut namnen i meningen mot varandra. Stämmer den då?'],
    'Riksdagen beslutar om lagar. Regeringen styr landet och ser till, med hjälp av myndigheter, att besluten blir av.'),
  V('I Sverige röstar folket på partier till riksdagen, men aldrig direkt på regeringen. Hur kan regeringen ändå sägas komma från folket?', 'Den måste tålas av den riksdag som folket valt.',
    [['Den består av de personer som fick flest röster.','Vem väljer ministrarna? Måste de ha fått flest röster i valet?'],['Den får frågor från folket genom myndigheter.','Handlar det om hur regeringen kommer till makten?']],
    ['Vem röstar om vem som ska bli statsminister?','Följ kedjan: folket väljer …, som röstar om …, som väljer …'],
    'Riksdagen godkänner statsministern och kan också avsätta regeringen. Det kallas parlamentarism. Makten går i en kedja från väljarna.')
];
const K3 = [
  V('Vilken regel i Sverige hade gett folket i Velia chansen att stoppa ändringen?', 'Att det ska vara ett val mellan två beslut',
    [['Att regeringen lämnar förslag till riksdagen','Fanns den regeln i Velia också? Hjälpte den?'],['Att statschefen inte har någon politisk makt','Vem var det som ändrade regeln i Velia?']],
    ['Hur lång tid gick det mellan omröstningen och den nya regeln?','I Velia räckte en omröstning. Vad krävs i Sverige för att ändra en grundlag?'],
    'I Sverige måste riksdagen säga ja två gånger, med ett riksdagsval emellan. Då hade väljarna kunnat rösta fram ett parlament som sade nej.', VEL),
  V('Regeringschefen säger att alla regler har följts. Vad visar Olenas svar?', 'Att något kan vara lagligt och ändå skada demokratin',
    [['Att regeringen har brutit mot landets grundlag','Vad säger texten om lagen? Har någon regel brutits?'],['Att fyra år är för kort tid för en regering','Vill Olena ha längre eller kortare tid mellan valen?']],
    ['Vad är det Olena röstade om?','Skilj på vad reglerna tillåter och vad väljarna har gått med på.'],
    'Väljarna gav regeringen makt i fyra år. Med tolv år kan de inte byta ut den lika snart. Därför räcker det inte att följa regler, om reglerna själva är för svaga.', VEL),
  V('En del vill att det ska behövas ännu fler röster för att ändra en grundlag. Vilket är ett argument emot det?', '”En mindre grupp kan stoppa det som de flesta vill.”',
    [['”En tillfällig majoritet kan inte ändra viktiga regler.”','Är det en nackdel eller en fördel med fler röster?'],['”Partierna måste komma överens över gränserna först.”','Talar det för eller emot att kräva fler röster?']],
    ['Vad händer om nästan alla måste säga ja?','Sök efter det argument som beskriver en nackdel.'],
    'Höga krav skyddar mot snabba ändringar. Men de ger också en minoritet makt att säga stopp. De andra två är argument för fler röster. Var gränsen ska gå finns det olika åsikter om.'),
  V('I en påhittad riksdag har regeringen stöd av 160 av 349 ledamöter. Ändå röstar riksdagen ja till regeringens förslag om nya cykelvägar. Hur kan det gå till?', 'Några utanför regeringens partier röstade ja eller avstod.',
    [['Regeringen får räkna sina egna röster två gånger vid lika.','Hur många röster har varje ledamot?'],['Ett förslag från regeringen går alltid igenom till slut.','Varför skulle riksdagen då behöva rösta?']],
    ['Räcker 160 röster om alla andra röstar nej?','Vilka mer finns i riksdagen, och vad kan de göra i just den frågan?'],
    'En regering med stöd av mindre än hälften måste samarbeta. Partier kan vara emot regeringen men för en viss idé. Den som avstår röstar varken ja eller nej.'),
  V('I en förening sköter Bo kassan. Bo är också den enda som kontrollerar att kassan stämmer. Vad i staten skulle likna det problemet?', 'Att regeringen granskade sig själv',
    [['Att riksdagen beslutade om statens budget','Är det samma grupp som använder pengarna och kontrollerar dem då?'],['Att en myndighet följde riksdagens lagar','Är det ett problem att följa ett beslut? Vem kontrollerar vem hos Bo?']],
    ['Vad är det som är fel i föreningen?','Bo har två roller. Vilka två roller skulle inte få hamna hos samma grupp i staten?'],
    'Den som använder makt ska inte vara den enda som kontrollerar den. Därför är det riksdagen som granskar regeringen. Medier och domstolar har också viktiga roller.'),
  N('Riksdagen har 349 ledamöter. En grundlag ändras med två beslut. Från april 2027 måste minst två tredjedelar av ledamöterna säga ja i det andra beslutet. Hur många är det?', 233,
    [[232,'Två tredjedelar är lite mer än 232. Räcker 232 när det står ”minst”?'],[175,'Det är mer än hälften. Hur stor del krävs här?'],[116,'Det är ungefär en tredjedel. Hur många tredjedelar krävs?']],
    ['Hur mycket är en tredjedel av 349?','Två tredjedelar blir inget helt tal. Åt vilket håll måste du avrunda när det står ”minst”?'],
    '349 / 3 · 2 är ungefär 232,7. Med 232 ledamöter når man inte fram, och därför krävs 233. Enligt de äldre reglerna räcker det att fler röstar ja än nej.'),
  V('Ett utskott föreslår att riksdagen säger nej till en proposition från regeringen. Är förslaget då stoppat?', 'Nej, hela riksdagen avgör när den röstar.',
    [['Ja, för utskottet vet mest om det området.','Vad är utskottets uppgift, att besluta eller att ge råd?'],['Nej, regeringen kan göra det till lag ändå.','Kan regeringen besluta om lagar själv?']],
    ['Hur många av riksdagens ledamöter sitter i ett utskott?','Skilj på att föreslå och att besluta. Vem har det sista ordet?'],
    'Utskottet är en liten del av riksdagen. Ofta blir det som utskottet föreslår, för partierna är med där också. Men beslutet tas av alla ledamöter tillsammans.'),
  V('En förening för synskadade vill att en ny lag om stationer ska kräva ljudsignaler. När har den störst chans att påverka texten?', 'När de som berörs får svara på förslaget',
    [['När riksdagen precis ska börja rösta om det','Kan texten ändras mycket då? Vad kan ledamöterna välja mellan?'],['När lagen har börjat gälla över hela landet','Vad krävs för att ändra en lag som redan finns?']],
    ['När är texten fortfarande ett utkast?','Tänk på en bakning. När är det enklast att lägga till något i degen?'],
    'Steget kallas remiss. Då är inget bestämt, och regeringen samlar in synpunkter. Senare går det också att påverka, till exempel genom att kontakta ledamöter. Men då är mycket redan klart.'),
  V('Riksdagen röstar om misstroende mot en minister. Misstroende betyder att man inte längre litar på någon. 160 röstar ja, 120 röstar nej och resten avstår. Det krävs att 175 röstar ja. Vad händer?', 'Ministern sitter kvar, för ja-rösterna räcker inte.',
    [['Ministern avgår, för ja-sidan fick flest röster.','Är kravet flest röster eller ett visst antal?'],['Hela regeringen avgår, för så många var emot den.','Vem gällde omröstningen? Nåddes gränsen?']],
    ['Vilket tal ska du jämföra 160 med?','Läs meningen om kravet. Vilken betydelse har de som avstår?'],
    'Det krävs mer än hälften av alla 349 ledamöter, alltså 175. Då räcker det inte att vinna över nej-sidan. En minister behöver alltså inte sluta om inte mer än hälften av alla ledamöter kräver det.')
];

omrade({ arskurs:7, amne:'samhallskunskap', omrade:'beslutsfattande-och-politiska-ideer', namn:'Beslutsfattande och politiska idéer',
  vadKanDu:[
    { del:'samhallskunskap-ak7-riksdag-och-regering', spar:1, uppgift:K1[2] }, { del:'samhallskunskap-ak7-riksdag-och-regering', spar:1, uppgift:K1[7] },
    { del:'samhallskunskap-ak7-riksdag-och-regering', spar:2, uppgift:K2[3] }, { del:'samhallskunskap-ak7-riksdag-och-regering', spar:2, uppgift:K2[4] },
    { del:'samhallskunskap-ak7-riksdag-och-regering', spar:3, uppgift:K3[6] }, { del:'samhallskunskap-ak7-riksdag-och-regering', spar:3, uppgift:K3[4] }
  ],
  delar:{
    'samhallskunskap-ak7-riksdag-och-regering': {
      titel:'Riksdag och regering',
      forklaring:[
        '[[Riksdagen|riksdag]] har 349 [[ledamöter|ledamot]]. Folket väljer dem vart fjärde år. Riksdagen beslutar om lagar och om statens [[budget]]. Den kontrollerar också regeringen.',
        '[[Regeringen|regering]] är [[statsministern|statsminister]] och ministrarna. Den styr landet och föreslår nya lagar. Till sin hjälp har den många [[myndigheter|myndighet]]. Kungen är [[statschef]] men har ingen politisk makt.',
        'En ny lag börjar ofta med en utredning. Sedan får de som berörs svara, och det kallas [[remiss]]. Regeringen skriver en [[proposition]]. Ett [[utskott]] i riksdagen granskar den, och till sist röstar hela riksdagen.',
        'Sverige har fyra [[grundlagar|grundlag]] som skyddar demokratin. För att ändra dem krävs två beslut med ett riksdagsval emellan. Om riksdagen inte längre litar på statsministern kan den visa [[misstroende]].'
      ],
      exempel:{ titel:'Exempel: Vem gör vad?', steg:[
        'I tidningen står det: ”Nu ska det bli dyrare att parkera vid flygplatser.”',
        'Fråga först: Är det ett förslag eller ett beslut? I texten står det att regeringen vill det. Alltså är det ett förslag.',
        'Fråga sedan: Vem ska besluta om en ny lag? Det gör riksdagen.',
        'En bättre rubrik är därför: ”Regeringen vill göra det dyrare att parkera.”'] },
      ord:{ 'riksdag':'349 folkvalda som beslutar om lagar och om statens budget.', 'ledamot':'En person som är vald till riksdagen.', 'regering':'Statsministern och ministrarna, som styr landet.', 'statsminister':'Regeringens chef. Riksdagen röstar om vem det ska bli.',
        'minister':'En medlem i regeringen med ansvar för ett område. Kallas också statsråd.', 'statschef':'Den som representerar landet. I Sverige är det kungen.', 'myndighet':'En del av staten som ser till att beslut blir av, till exempel Skolverket.', 'proposition':'Regeringens förslag till riksdagen, till exempel om en ny lag.',
        'motion':'Ett förslag från ledamöter i riksdagen.', 'utskott':'En mindre grupp i riksdagen som granskar förslag inom ett område.', 'remiss':'När de som berörs får läsa och svara på ett förslag.', 'utredare':'En person som får i uppdrag att undersöka en fråga noga.', 'grundlag':'En särskilt viktig lag som skyddar demokratin.',
        'budget':'En plan för hur pengar ska användas.', 'misstroende':'När riksdagen röstar om att den inte längre litar på en minister eller statsministern.', 'interpellation':'En fråga från en ledamot som en minister ska svara på i en debatt.', 'parlamentarism':'När regeringen måste ha stöd av, eller tålas av, den riksdag som folket har valt.',
        'parlament':'En grupp folkvalda som beslutar om lagar. Sveriges parlament heter riksdagen.', 'majoritet':'Mer än hälften.', 'minoritet':'Mindre än hälften.', 'avstå':'Att varken rösta ja eller nej.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Någon säger: ”Regeringen borde få besluta om lagar själv. Då går det fortare.” Förklara en fördel och två risker med förslaget. Använd orden riksdag och regering. Skriv 6–8 meningar.',
        checklista:['Jag skriver vad riksdagen och regeringen gör i dag.','Jag nämner en fördel.','Jag förklarar två risker.','Jag har skrivit 6–8 meningar.'],
        exempel:'I dag är det riksdagen som … Om regeringen fick … skulle det gå fortare, men …',
        modell:{
          1:'I dag föreslår regeringen lagar, men riksdagen beslutar. Fördelen med förslaget är att det går fortare. Det kan vara bra när det är bråttom. Men det finns risker. En risk är att ingen hittar felen i en lag. En annan risk är att folkets valda inte får vara med. Riksdagen är ju vald av folket.',
          2:'Regeringen styr landet och föreslår lagar, men det är riksdagen som beslutar. Om regeringen fick besluta själv skulle en lag kunna börja gälla snabbare. Det är en fördel när något måste ändras fort. En risk är att misstag inte upptäcks. I dag granskar ett utskott varje förslag, och de som berörs får svara. En annan risk är att regeringen får för mycket makt. Då finns det ingen som kan säga nej. Folket har valt riksdagen för att den ska bestämma.',
          3:'I dag är makten delad: regeringen föreslår och riksdagen beslutar. Förslaget skulle spara tid, eftersom remiss, utskott och omröstning kan ta flera år. Vid en plötslig händelse kan det vara en verklig fördel. Den första risken är att lagarna blir sämre. Den som skriver en text ser inte alltid sina egna misstag. Den andra risken är större, för den gäller demokratin. Riksdagen har ledamöter från många partier, men regeringen kan bestå av ett enda. Om den beslutar ensam får många väljare ingen röst när lagarna skrivs.'
        }
      }
    }
  }
});

})();
/* === SLUT: beslutsfattande-och-politiska-ideer === */

/* === OMRÅDE: samhallsresurser-och-fordelning === */
/* Samhällskunskap åk 7: Samhällsresurser och fördelning. Fakta kontrollerade 2026-12-25. */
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const OMA = TABELL('Omars budget för mars (skriven för övningen)', ['Vad?','Kronor'], [['Lön efter skatt','17 500'],['Hyra','6 000'],['Mat','3 000'],['Buss och mobil','1 000'],['Kläder och nöjen','4 000']]);
const CYK = TEXT('Två vägar till en cykel (skriven för övningen)', 'Freja och Elias är 20 år. De arbetar på samma lager. Båda åker buss till jobbet. Busskortet kostar 500 kronor i månaden. Nu vill de köpa var sin cykel för 4 800 kronor.',
  'Freja lägger undan 800 kronor varje månad. Efter sex månader kan Freja betala hela cykeln på en gång. Under tiden behövs busskortet.',
  'Elias köper sin cykel på avbetalning, alltså i små delar. Elias betalar 460 kronor i månaden i tolv månader. Redan första dagen cyklar Elias till jobbet och slutar att köpa busskort.',
  '– Du betalar ju mer än jag för samma cykel, säger Freja.', '– Ja, för cykeln, säger Elias. Men räkna med bussen också.', 'De sätter sig med papper och penna i lunchrummet. En arbetskamrat kommer fram.',
  '– Hur går det om en av er blir sjuk och får mindre lön? undrar arbetskamraten.');
const MEH = TEXT('Två råd till Mehmet (skriven för övningen)', 'Mehmet är 22 år och har arbetat ett halvår. Varje månad blir 3 000 kronor över. Mehmet har också en skuld på 6 000 kronor från i vintras, då datorn gick sönder. Räntan på skulden är 20 procent om året.',
  'Mehmet har ett sparkonto, men det är tomt. Där får man 1 procent i ränta.', '– Betala skulden först, säger kompisen Ylva. Den växer varje månad så länge du har den kvar.',
  '– Vänta lite, säger Mehmets storebror Can. Lägg undan en del först. Tänk om datorn går sönder igen när du har noll kronor på kontot.', 'Mehmet funderar.',
  '– Kan man göra lite av båda? frågar Mehmet.', 'Can rycker på axlarna. Ylva tar fram mobilen och börjar räkna på hur lång tid det skulle ta.');

const K1 = [
  N('En budget är en plan för pengar in och pengar ut. Titta på Omars budget. Hur många kronor är kvar när alla utgifter är betalda?', 3500,
    [[14000,'Det är alla utgifter. Vad är kvar av lönen när de är betalda?'],[31500,'Du har lagt ihop allt. Vilka rader är pengar ut?'],[7500,'Har du fått med alla utgifter? Titta på den sista raden.'],[4500,'Har du fått med buss och mobil?']],
    ['Vilken rad är pengar in, och vilka är pengar ut?','Lägg ihop de fyra utgifterna först. Dra sedan bort dem från lönen.'],
    '6 000 + 3 000 + 1 000 + 4 000 = 14 000. 17 500 − 14 000 = 3 500 kronor. Dem kan Omar till exempel spara.', OMA),
  V('En fast utgift är ungefär lika stor varje månad. Vilken av Omars utgifter är tydligast fast?', 'Hyran',
    [['Maten','Äter Omar för exakt lika mycket varje månad? Går det att ändra?'],['Kläderna','Köper man lika mycket kläder varje månad?']],
    ['Vad måste Omar betala även om Omar är bortrest hela månaden?','Tänk på en räkning med samma summa varje gång.'],
    'Hyran är bestämd i ett avtal. Mat och kläder är rörliga utgifter. Dem kan Omar ändra från månad till månad.', OMA),
  V('Tilda vill ha lägre utgifter redan nästa månad. Vilken utgift kan Tilda ändra snabbast?', 'Fika och bio på helgerna',
    [['Hyran för lägenheten i stan','Vad krävs för att betala en lägre hyra? Går det på en månad?'],['Försäkringen för hemmet','Hur ofta kan man byta en försäkring? Är det något man väljer varje vecka?']],
    ['Vad bestämmer Tilda på nytt varje vecka?','Fasta utgifter bygger på avtal. Vilken av utgifterna gör inte det?'],
    'Fika och bio är rörliga utgifter. Tilda kan välja färre gånger. Att ändra hyran kan kräva en flytt, och det tar tid.'),
  T('Adam lånar 50 kronor av en vän och har inte betalat tillbaka än. Vad kallas pengar som man måste betala tillbaka till någon?', 'skuld', ['en skuld','skulden','skulder','skuldd','skuld.'],
    [['ränta','Ränta är det som lånet kostar. Vad kallas själva pengarna som man är skyldig?'],['lån','Det är nära. Adam fick ett lån. Vad har Adam till sin vän tills pengarna är betalda?'],['buffert','En buffert är egna sparade pengar. Vad kallas pengar som man är skyldig någon annan?']],
    ['Vad har man när man har lånat men inte betalat tillbaka?','Ordet har fem bokstäver och börjar på sk.'],
    'Det kallas skuld. När Adam har betalat tillbaka är skulden borta.', 'Vilket ord på sk betyder pengar som man är skyldig någon?'),
  N('Nour lånar 2 000 kronor och betalar tillbaka 230 kronor i månaden i tio månader. Hur många kronor kostar lånet, alltså hur mycket mer än 2 000 betalar Nour?', 300,
    [[2300,'Det är allt som Nour betalar. Hur mycket av det är det som lånades?'],[30,'Du har räknat på en månad. Hur många månader betalar Nour?'],[230,'Det är en enda betalning. Hur många blir det?']],
    ['Hur mycket betalar Nour sammanlagt?','Räkna ut alla tio betalningarna. Jämför med det som Nour fick låna.'],
    '230 · 10 = 2 300. 2 300 − 2 000 = 300 kronor. Det är ränta och avgifter. Nour betalar alltså mer än vad Nour fick.'),
  O('Så gör man en enkel budget. Börja med pengarna som kommer in.', ['Dra bort utgifterna från inkomsten.','Skriv upp månadens inkomst.','Lägg ihop alla utgifter.','Bestäm vad som ska hända med det som är kvar.'], 'BCAD',
    ['Vad behöver du veta för att kunna dra bort något?','Det sista steget är ett val. Vad måste vara uträknat då?'],
    'Först inkomsten (B), sedan utgifterna (C). Då kan man räkna ut skillnaden (A) och bestämma vad den ska användas till (D).', 'Vad ska dras bort från vad? Båda talen måste finnas innan du räknar.'),
  V('En buffert är pengar för det som man inte kan förutse. När passar det bäst att använda den?', 'När kylskåpet plötsligt går sönder',
    [['När hyran ska betalas den sista i månaden','Kommer hyran som en överraskning?'],['När den planerade semestern ska betalas','Visste man om resan i förväg?']],
    ['Vilken av händelserna kunde ingen veta om?','Det som man vet om kan stå i budgeten. Vilket kan inte det?'],
    'Ett trasigt kylskåp går inte att planera. Hyran hör till de fasta utgifterna, och resan sparar man till för sig.'),
  V('En bank lånar ut pengar och vill ha ränta. Vad är det man betalar för när man betalar ränta?', 'Att få använda bankens pengar en tid',
    [['Att banken ska spara pengarna åt en','Vem har pengarna när man har lånat dem?'],['Att man ska slippa betala tillbaka lånet','Försvinner lånet när man har betalat räntan?']],
    ['Vem äger pengarna från början?','Tänk på att hyra en cykel. Vad betalar man för då?'],
    'Räntan liknar en hyra för pengar. Dessutom ska allt som man har lånat betalas tillbaka. Den som själv sparar på en bank kan i stället få ränta.'),
  V('En annons säger: ”Ny telefon – bara 199 kronor i månaden!” Vad behöver man veta för att räkna ut hela priset?', 'Hur många månader man ska betala',
    [['Hur många andra som har köpt den','Ändras priset av hur många som köper?'],['Hur mycket telefonen väger och rymmer','Hjälper det dig att räkna ut hur många kronor det blir?']],
    ['Vad ska 199 multipliceras med?','Pröva med tio och med trettio. Vad är det som ändras?'],
    'I 12 månader blir det 2 388 kronor, och i 36 månader 7 164 kronor. Ett lågt tal per månad kan dölja ett högt pris.')
];
const K2 = [
  N('Hur många kronor mer betalar Elias för sin cykel än Freja?', 720,
    [[5520,'Det är allt som Elias betalar. Vad betalar Freja?'],[340,'Du har jämfört en månad. Hur många månader betalar var och en?'],[4800,'Det är cykelns pris. Vad betalar Elias sammanlagt?']],
    ['Vad blir Elias tolv betalningar tillsammans?','Räkna 460 gånger 12. Dra bort det som Freja betalar.'],
    '460 · 12 = 5 520. 5 520 − 4 800 = 720 kronor. Det är vad avbetalningen kostar Elias.', CYK),
  V('Elias säger: ”Men räkna med bussen också.” Varför kan Elias val ändå löna sig?', 'Elias slipper busskortet medan Freja sparar.',
    [['Elias cykel är billigare än den som Freja köper.','Vad kostar de två cyklarna, enligt texten?'],['Elias behöver inte betala tillbaka hela summan.','Hur många månader betalar Elias, och hur mycket?']],
    ['Vad betalar Freja varje månad utöver det som sparas?','Räkna ut vad busskortet kostar på sex månader. Jämför med vad avbetalningen kostar.'],
    'Freja köper busskort i sex månader till: 6 · 500 = 3 000 kronor. Det är mer än 720. Men får Elias mindre lön ska räkningen ändå betalas. Båda valen har en risk.', CYK),
  V('Två lån på 5 000 kronor ska betalas tillbaka efter ett år. Vilket är billigast, enligt tabellen?', 'Lån B, för A får dyra avgifter',
    [['Lån A, för räntan är lägre där','Räntan är en del av kostnaden. Vad kostar A mer?'],['Lika dyra, för summan är 5 000','Det är vad man lånar. Vad ska man betala tillbaka?']],
    ['Hur många kronor kostar varje lån utöver de 5 000?','Lägg ihop ränta och avgifter för varje lån.'],
    'A kostar 250 + 600 = 850 kronor. B kostar 400 kronor. Den effektiva räntan räknar med både ränta och avgifter. Därför är den bäst att jämföra.',
    TABELL('Två lån (skrivet för övningen)', ['Lån','Ränta','Avgifter'], [['A','250 kr','600 kr'],['B','400 kr','0 kr']])),
  V('Kim är 16 år, har ett sommarjobb och ser knappen ”Köp nu, betala sen”. Att köpa så är att låna. Vad gäller för Kim?', 'Kim får inte låna på egen hand.',
    [['Kim får låna upp till en månadslön.','Räcker det med en egen lön? Vilken ålder är viktig när man skriver avtal?'],['Kim får låna om affären säger ja.','Kan en affär bestämma att en regel i lagen inte gäller?']],
    ['Vid vilken ålder blir man myndig i Sverige?','Den som är myndig får skriva egna avtal. Gäller det Kim?'],
    'Den som är under 18 är omyndig och får inte ta lån på egen hand. Från 16 år bestämmer man över pengar som man själv har tjänat. Men det gäller inte lån. Regeln skyddar unga mot skulder.'),
  N('Sara vill ha en buffert som räcker till två månaders utgifter. Utgifterna är 13 500 kronor i månaden. Sara har redan 9 000 kronor och sparar 1 500 i månaden. Hur många månader tar det?', 12,
    [[18,'Du har räknat från noll. Hur mycket har Sara redan?'],[3,'Du har räknat med en månads utgifter. Hur många månader ska bufferten räcka?'],[6,'Räcker 18 000 kronor till två månader? Räkna först ut målet.']],
    ['Hur stor ska bufferten bli?','Räkna ut målet, dra bort det som finns och dela med det som sparas varje månad.'],
    '13 500 · 2 = 27 000. 27 000 − 9 000 = 18 000. 18 000 / 1 500 = 12 månader. Hur stor buffert man behöver är olika för olika människor.'),
  O('Vad kan hända när en räkning inte blir betald? Ordna stegen.', ['Företaget skickar ett inkassokrav, en sista varning.','Kronofogden beslutar att skulden ska betalas.','Personen får en betalningsanmärkning.','Sista dagen passerar utan att räkningen betalas.'], 'DABC',
    ['Vad gör företaget först, innan en myndighet blandas in?','Kronofogden är en myndighet. En betalningsanmärkning är en anteckning om beslutet där.'],
    'Först missas dagen (D), sedan kommer kravet (A), beslutet (B) och anmärkningen (C). Den som ringer företaget tidigt kan ofta få mer tid. Ju tidigare, desto bättre.', 'Vem gör vad: företaget eller myndigheten? Vad måste ha hänt innan det blir en anteckning?'),
  V('Diagrammet visar Leilas rörliga utgifter. Så har det sett ut varje år. Hur kan Leila planera bättre för december?', 'Lägga undan lite varje månad under året',
    [['Ta ett litet lån varje december','Vad händer med januari då? Kommer december som en överraskning?'],['Sluta att göra en budget i december','Blir utgifterna lägre av att man inte skriver upp dem?']],
    ['Kommer den höga stapeln oväntat?','Skillnaden är 2 000 kronor. Hur kan den delas upp på flera månader?'],
    'December är dyrare varje år, så det går att planera. 2 000 kronor blir ungefär 180 kronor i månaden på elva månader.',
    STAPLAR('Rörliga utgifter (skrivet för övningen)', 'kronor', 4000, 1000, [['september',2000],['oktober',2000],['november',2000],['december',4000]])),
  V('Bo har flera lån och hinner inte betala alla räkningar. Vem kan ge Bo gratis hjälp att planera?', 'Kommunens budget- och skuldrådgivare',
    [['Ett företag som samlar alla lån i ett nytt','Vad tjänar företaget på det? Är det gratis?'],['Kronofogden, som betalar skulden åt Bo','Försvinner en skuld hos Kronofogden, eller ska den fortfarande betalas av Bo?']],
    ['Vem vill inte sälja något till Bo?','Tänk på samhällets hjälp nära där man bor.'],
    'Kommunen har rådgivare som hjälper till med budget och skulder. Det kostar ingenting. Många behöver sådan hjälp någon gång, och det är klokt att fråga tidigt.'),
  V('En annons lovar 0 procent i ränta. I liten text står: ”Startavgift 395 kronor. Avgift per räkning 45 kronor.” Ture säger: ”Då är lånet gratis.” Vad har Ture missat?', 'Att avgifterna också är en kostnad',
    [['Att räntan alltid är minst 1 procent','Står det i annonsen? Kan räntan vara noll?'],['Att annonsen gäller bara dem med jobb','Står det i annonsen? Vad står det i den lilla texten?']],
    ['Vad måste Ture betala även om räntan är noll?','Räkna på tolv räkningar. Hur många kronor blir det med startavgiften?'],
    'Med tolv räkningar blir det 395 + 540 = 935 kronor. Därför ska man fråga vad lånet kostar sammanlagt, inte bara hur hög räntan är.')
];
const K3 = [
  V('Vilket är det starkaste skälet för Ylvas råd?', 'Skulden kostar mer än vad sparandet ger.',
    [['Skulden är större än vad som är kvar varje månad.','Det stämmer, men varför skulle det göra skulden viktigare än att spara?'],['Skulden kommer från en dator som inte finns kvar.','Spelar det någon roll för hur snabbt skulden växer?']],
    ['Vilka två procenttal står i texten?','Tänk på 1 000 kronor i skuld och 1 000 kronor på kontot. Vad händer på ett år?'],
    'På ett år kostar en skuld på 1 000 kronor 200 kronor. Lika mycket på kontot ger bara 10. Därför sparar Mehmet mest på att betala av skulden snabbt.', MEH),
  V('Can håller inte riktigt med. Vilken risk tänker Can på?', 'Att något oväntat leder till ett nytt dyrt lån',
    [['Att banken sänker räntan på Mehmets sparkonto','Nämner Can räntan? Vad är det som kan gå sönder?'],['Att Mehmet betalar mer än vad skulden är på','Hur stor är skulden? Vad säger Can om datorn?']],
    ['Vad hände i vintras, och vad kan hända igen?','Mehmet hade ingen buffert förra gången. Vad blev följden?'],
    'Skulden kom till när Mehmet saknade buffert. Är kontot tomt kan det hända igen. Mehmets idé om lite av båda är därför rimlig. Vad som är bäst beror på hur stor risken är.', MEH),
  V('En affär erbjuder: ”Köp i dag, betala i mars!” Affären får sina pengar senare än annars. Vad är det troligaste skälet till erbjudandet?', 'Fler köper när det inte känns i plånboken direkt.',
    [['Varorna blir billigare att tillverka fram till mars.','Köper kunden varan nu eller i mars?'],['Affären behöver inte pengar förrän till våren.','Varför skulle affären då annonsera om det?']],
    ['Vad vinner affären på att du bestämmer dig i dag?','Jämför hur det känns att betala nu och att betala om tre månader.'],
    'När betalningen är långt borta är det enklare att säga ja. Företaget kan också tjäna på dem som glömmer att betala i tid. En fråga som hjälper är: Hade jag köpt det om jag måste betala i dag?'),
  V('Ett sparkonto ger 2 procent i ränta på ett år. Samma år stiger priserna med 3 procent. Vad händer med de sparade pengarna?', 'De blir fler men räcker till mindre.',
    [['De blir färre och räcker till mindre.','Vad gör räntan med antalet kronor?'],['De blir fler och räcker till mer.','Vad har hänt med priset på det som man vill köpa?']],
    ['Hur många kronor blir 100 kronor på kontot? Vad kostar en vara för 100 kronor efter ett år?','Jämför 102 och 103. Räcker pengarna?'],
    '100 kronor blir 102, men varan kostar 103. När priserna i ett land stiger kallas det inflation. En buffert är ändå värdefull, för den finns där när den behövs.'),
  N('Två sätt att låna 8 000 kronor: 380 kronor i månaden i 24 månader, eller 710 kronor i månaden i 12 månader. Hur många kronor mindre betalar man sammanlagt med det kortare lånet?', 600,
    [[330,'Det är skillnaden i en enda månad. Hur många månader betalar man?'],[1120,'Det är vad det längre lånet kostar. Vad kostar det kortare?'],[520,'Det är vad det kortare lånet kostar. Hur mycket mer kostar det längre?']],
    ['Vad blir alla betalningarna tillsammans för varje lån?','Räkna 380 gånger 24 och 710 gånger 12. Jämför sedan.'],
    '380 · 24 = 9 120 och 710 · 12 = 8 520. Skillnaden är 600 kronor. Den låga summan per månad ser billig ut men blir dyrare till slut.'),
  V('Tabellen visar Viggos plan för nästa månad. Vad är problemet med planen?', 'Den använder mer pengar än vad som kommer in.',
    [['Den har för lite pengar till det som är roligt.','Kan man se det i tabellen? Vad händer om du räknar ihop raderna?'],['Den blandar ihop fasta och rörliga utgifter.','Står de på samma rad eller på olika rader?']],
    ['Vad blir de tre sista raderna tillsammans?','Jämför summan med inkomsten. Vad fattas?'],
    '9 500 + 5 000 + 2 500 = 17 000, men inkomsten är 16 000. Viggo behöver spara mindre eller ändra en rörlig utgift. Att märka det i förväg är just vad en budget är till för.',
    TABELL('Viggos plan (skriven för övningen)', ['Vad?','Kronor'], [['Inkomst','16 000'],['Fasta utgifter','9 500'],['Rörliga utgifter','5 000'],['Sparande','2 500']])),
  V('Ett lån kan vara mer eller mindre genomtänkt. Vilket av de här är mest genomtänkt?', 'Verktyg till arbetet, som budgeten klarar',
    [['En jacka, för erbjudandet slutar i kväll','Vem har bestämt att det är bråttom? Vad säger budgeten?'],['En resa, som betalas med nästa lån','Vad händer med skulden om ett lån betalas med ett annat?']],
    ['I vilket fall vet man hur lånet ska betalas tillbaka?','Leta efter två saker: ett tydligt behov och en plan.'],
    'Lån är inte alltid fel. Många lånar till exempel till ett hem eller en utbildning. Frågorna är: Behövs det? Vad kostar det sammanlagt? Klarar budgeten det även en sämre månad?'),
  V('I Sverige sätter lagen en gräns för hur dyra lån till privatpersoner får bli. Vilket är ett argument emot att göra gränsen ännu lägre?', '”En del nekas lån fast de skulle kunna betala.”',
    [['”Färre hamnar i skulder som bara växer.”','Är det en nackdel eller en fördel med en låg gräns?'],['”Människor i en svag stund får bättre skydd.”','Talar det för eller emot en låg gräns?']],
    ['Vad gör ett företag om det får ta mindre betalt för ett osäkert lån?','Leta efter det som kan bli sämre för någon.'],
    'Om företagen inte får ta ut så mycket säger de oftare nej. En del ser det som bra och andra som ett problem. De andra två argumenten är skäl för en lägre gräns.'),
  V('En undersökning (skriven för övningen) frågade hushåll som hade fått en oväntad utgift. Med buffert lånade 12 av 100. Utan buffert lånade 48 av 100. Vilken slutsats passar bäst?', 'En buffert minskar behovet av att låna när något händer.',
    [['En buffert gör att det händer färre oväntade saker.','Vilka hushåll var med i undersökningen? Vad hade hänt i alla?'],['Alla hushåll utan buffert behövde låna pengar.','Hur många av 100 var det? Hur gjorde de andra?']],
    ['Vad är lika för de två grupperna, och vad är olika?','Pröva varje slutsats mot talen 12 och 48.'],
    'Alla hade fått en oväntad utgift, men de med buffert lånade mer sällan. Kom ihåg att alla inte har pengar att lägga undan. Därför säger siffrorna inget om vem som är duktig.')
];

omrade({ arskurs:7, amne:'samhallskunskap', omrade:'samhallsresurser-och-fordelning', namn:'Samhällsresurser och fördelning',
  vadKanDu:[
    { del:'samhallskunskap-ak7-budget', spar:1, uppgift:K1[2] }, { del:'samhallskunskap-ak7-budget', spar:1, uppgift:K1[4] },
    { del:'samhallskunskap-ak7-budget', spar:2, uppgift:K2[2] }, { del:'samhallskunskap-ak7-budget', spar:2, uppgift:K2[6] },
    { del:'samhallskunskap-ak7-budget', spar:3, uppgift:K3[4] }, { del:'samhallskunskap-ak7-budget', spar:3, uppgift:K3[5] }
  ],
  delar:{
    'samhallskunskap-ak7-budget': {
      titel:'Budget och sparande',
      forklaring:[
        'En [[budget]] är en plan för pengar. Den visar [[inkomst]], pengar in, och [[utgifter|utgift]], pengar ut. Skillnaden är det som blir kvar.',
        '[[Fasta utgifter|fast utgift]] är ungefär lika varje månad, till exempel hyra. [[Rörliga utgifter|rörlig utgift]] kan man ändra, till exempel mat och nöjen. Det som blir kvar kan man spara. Pengar för det oväntade kallas [[buffert]].',
        'Ett [[lån]] måste betalas tillbaka. Dessutom betalar man [[ränta]] och ofta [[avgifter|avgift]]. Därför blir det man köper dyrare. Fråga alltid vad lånet kostar sammanlagt. Den som är under 18 år får inte ta lån på egen hand.',
        'Alla har inte lika mycket pengar, och det säger inget om vem man är. Den som har problem med räkningar kan få gratis hjälp av kommunens budget- och skuldrådgivare.'
      ],
      exempel:{ titel:'Exempel: Vad kostar det att vänta med att betala?', steg:[
        'Ett par skor kostar 900 kronor. Affären erbjuder tre betalningar på 330 kronor.',
        'Räkna ut allt som ska betalas: 330 · 3 = 990 kronor.',
        'Jämför med priset: 990 − 900 = 90 kronor.',
        'Skorna blir alltså 90 kronor dyrare. Då kan man välja om det är värt det.'] },
      ord:{ 'budget':'En plan för pengar in och pengar ut, ofta för en månad.', 'inkomst':'Pengar som kommer in, till exempel lön.', 'utgift':'Pengar som går ut, till exempel en räkning.', 'fast utgift':'En utgift som är ungefär lika stor varje månad.', 'rörlig utgift':'En utgift som kan bli större eller mindre.',
        'buffert':'Sparade pengar för sådant som man inte kan förutse.', 'lån':'Pengar som man får använda nu och måste betala tillbaka.', 'ränta':'Det man betalar för att få låna, eller får när man sparar.', 'avgift':'En summa som läggs till, till exempel för varje räkning.', 'effektiv ränta':'Vad ett lån kostar på ett år när både ränta och avgifter är med.',
        'avbetalning':'Att betala en vara i flera delar. Det är ett sorts lån.', 'skuld':'Pengar som man är skyldig någon.', 'inkassokrav':'Ett sista brev om att betala en skuld innan en myndighet kopplas in.', 'kronofogden':'En myndighet som ser till att skulder betalas. Den hjälper också till med information.', 'betalningsanmärkning':'En anteckning om att man inte har betalat i tid. Den kan göra att man får nej när man vill hyra eller låna.',
        'myndig':'Från 18 år, när man får skriva egna avtal.', 'omyndig':'Under 18 år. Vårdnadshavare har ansvar för ens avtal och pengar.', 'inflation':'När priserna i ett land stiger.', 'försäkring':'Man betalar till ett bolag och kan få pengar om något händer.', 'hushåll':'De som bor ihop och delar på utgifter.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Samira är 23 år och har 1 500 kronor kvar varje månad. Samira har ingen buffert, alltså inga sparade pengar för det oväntade. Samira vill göra en resa som kostar 9 000 kronor. Plan A: spara allt till resan. Plan B: spara hälften till resan och hälften till en buffert. Jämför planerna och räkna ut hur lång tid varje plan tar. Skriv 6–8 meningar.',
        checklista:['Jag räknar ut hur många månader varje plan tar.','Jag skriver en fördel och en nackdel med varje plan.','Jag använder ordet buffert.','Jag har skrivit 6–8 meningar.'],
        exempel:'Med plan A tar det … månader, för … Med plan B … En fördel är att …',
        modell:{
          1:'Med plan A tar det sex månader, för 1 500 gånger 6 är 9 000. Fördelen är att Samira kan resa snart. Nackdelen är att det inte finns någon buffert. Med plan B sparar Samira 750 kronor i månaden till resan. Då tar det tolv månader. Nackdelen är att Samira får vänta längre. Fördelen är att det också finns en buffert på 9 000 kronor.',
          2:'Plan A går fortast, för 9 000 delat med 1 500 är 6 månader. Det är en fördel för den som vill resa snart. Nackdelen är att Samira inte har någon buffert under tiden. Om något går sönder måste pengarna tas från resan. Med plan B går 750 kronor i månaden till resan, och då tar det 12 månader. Nackdelen är den långa väntan. Fördelen är att Samira efter ett år har pengar till resan och en buffert på 9 000 kronor.',
          3:'Planerna skiljer sig åt i både tid och trygghet. Med plan A är resan betald efter 6 månader, men med plan B tar det 12. Plan A passar den som har bråttom, till exempel om resan bara går en viss månad. Risken är att en oväntad utgift stoppar planen, för det finns ingen buffert. Med plan B växer en buffert samtidigt, och efter ett år är den 9 000 kronor. Priset för den tryggheten är att vänta ett halvår till. Samira kan också blanda planerna och först spara en liten buffert. Vad som är bäst beror på hur stor risken är för en oväntad utgift.'
        }
      }
    }
  }
});

})();
/* === SLUT: samhallsresurser-och-fordelning === */

/* === OMRÅDE: information-och-kommunikation === */
/* Samhällskunskap åk 7: Information och kommunikation. Fakta kontrollerade 2026-12-25. */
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const HUN = TEXT('Ett inlägg och en webbsida (skrivna för övningen)', 'Från kontot lindby_avslöjar, skapat i går: ”ALLA HUNDAR FÖRBJUDS I PARKEN!!! Kommunen vägrar svara. Skicka till alla du känner NU!”',
  'Inlägget har ingen källa. En bild visar en ledsen valp.', 'Från Lindby kommuns webbplats, samma dag: ”Hundar är välkomna i parken i koppel, precis som förut.”',
  'Majken har en hund och blir arg av inlägget. Majken stannar upp och letar fram kommunens sida innan något delas.');
const LOD = TEXT('Lodjuret i Ekby (skriven för övningen)', 'En kväll dyker en bild upp. Ett lodjur står vid en gunga. ”Taget i Ekby i dag”, skriver kontot ekby_direkt. Bakom kontot finns en webbutik som säljer viltkameror.',
  'Siv bor i Ekby och har småbarn. Siv blir orolig och delar bilden i en grupp för föräldrar. ”Håll barnen inne!” skriver Siv. På en timme har trehundra personer delat vidare.',
  'Reportern Tariq söker efter bilden på nätet. Den är från en djurpark i ett annat land och togs 2019. Tariq ringer också kommunen. Ingen har sett något lodjur, och inga avtryck har hittats.',
  'Senare hittar Tariq ett meddelande från webbutiken till en kund: ”Gammal bild, men den säljer kameror!”', 'Siv tar bort sitt inlägg och skriver: ”Jag hade fel. Det finns inget lodjur vid gungorna.”');
const MAT = TEXT('Sidan Elevrösten (skriven för övningen)', 'I augusti får skolorna i Norrvik ett nytt företag som lagar maten. Det är sant, och alla vet om det.',
  'I september dyker sidan Elevrösten upp. Den har teckningar av skolväskor och skriver ”vi elever”. Där står det att det nya företaget använder tre år gamla morötter. ”Varför säger ingen något?” frågar sidan. Inget namn finns på den.',
  'Hundratals elever delar texten. Några slutar att äta i matsalen.', 'Elevrådet känner inte till sidan. Tillsammans med en lärare tar de reda på mer. Kommunen har kontrollerat köket två gånger. Morötterna var från samma höst.',
  'Till slut visar det sig vem som har betalat för Elevrösten. Det är ett annat matföretag, som inte fick uppdraget.', '– Allt på sidan var inte lögn, säger Hamza i elevrådet. De tog något sant och hängde på en lögn.');

const K1 = [
  V('Desinformation är falska uppgifter som någon sprider med flit. Vilket tecken på det finns i inlägget om hundarna?', 'Det skyndar på läsaren att dela.',
    [['Det handlar om en park och djur.','Kan sanna inlägg också handla om parker? Vad vill inlägget att du ska göra?'],['Det kom samma dag som kommunens text.','Säger dagen något om vem som ljuger? Titta på hur inlägget är skrivet.']],
    ['Vad vill inlägget att läsaren ska göra, och hur snabbt?','Jämför hur kommunen skriver med hur inlägget skriver.'],
    'Inlägget använder stora bokstäver, starka känslor och ”NU”. Den som har bråttom hinner inte kontrollera. Inget förbud finns: hundarna får vara kvar i parken.', HUN),
  V('Hur kan Majken veta att inlägget om hundarna är falskt?', 'Den som bestämmer över parken säger något annat.',
    [['Bilden på valpen ser ledsen ut.','Kan en bild på en valp visa vad kommunen har beslutat?'],['Inlägget är skrivet med stora bokstäver.','Det är ett varningstecken. Men räcker det som bevis?']],
    ['Vem vet säkert vad som gäller i parken?','Vilken av de två källorna går att kontrollera?'],
    'Kommunen beslutar om parken. På kommunens egen sida står det att hundar är välkomna. Stora bokstäver kan göra en misstänksam, men de bevisar inget.', HUN),
  V('Rut hittar en bild på meterhög snö och tror att den är från i dag. Rut skriver: ”Titta, så ser det ut i Boden nu!” Bilden är tio år gammal. Vad har Rut spridit?', 'Felinformation, för Rut tror att det stämmer',
    [['Desinformation, för bilden visar fel dag','Räcker det att något är fel? Vad måste den som sprider desinformation veta?'],['Reklam, för bilden får många att titta','Säljer Rut något? Vad ville Rut med inlägget?']],
    ['Ville Rut lura någon?','Skillnaden mellan orden är avsikten, alltså vad personen vill. Vilket ord passar för ett misstag?'],
    'Felinformation är falsk men sprids av någon som tror på den. Hade Rut vetat att bilden var gammal och velat luras hade det varit desinformation.'),
  T('Ett datorprogram kan styra ett konto. Det kan skriva, gilla och dela helt själv, dygnet runt. Vad kallas ett sådant program?', 'bot', ['en bot','bott','bottar','botar','boten','en bott','botten','bots','bot.'],
    [['robot','Du är mycket nära. Vilket kortare ord använder man om program på nätet?'],['deepfake','En deepfake är en film eller ett ljud. Vad kallas programmet som styr ett konto?'],['algoritm','En algoritm är regler som ett program följer. Vad kallas själva kontots program?']],
    ['Vilket ord är en förkortning av robot?','Ordet har tre bokstäver.'],
    'Det kallas bot. En del bottar är nyttiga, till exempel sådana som svarar på frågor om öppettider. Andra används för att lura människor.', 'Tänk på ordet robot. Vad blir kvar om du tar bort början?'),
  V('En film visar en känd kock. Rösten och ansiktet är kockens, men kocken har aldrig sagt orden. En dator har skapat filmen. Vad är det?', 'En deepfake',
    [['En filterbubbla','Handlar en filterbubbla om en film, eller om vad som visas i ett flöde?'],['En intervju','Har kocken svarat på frågor? Vem har skapat orden?']],
    ['Vad är falskt i filmen?','Ordet kommer från engelskan. Den sista delen betyder falsk.'],
    'En deepfake ser och låter äkta. Därför räcker det inte att lita på sina ögon. Kontrollera om personen själv eller flera säkra källor berättar samma sak.'),
  O('Ett falskt rykte får en följd. Ordna det som händer.', ['Kön blir lång, men badet kostar som vanligt.','Någon skriver med flit att simhallen är gratis i dag.','Många tror på det och delar med sina vänner.'], 'BCA',
    ['Vad startar allt?','Någon vill lura andra. Vad måste hända innan kön blir lång?'],
    'Först kommer lögnen (B). Sedan sprids den av dem som tror på den (C). Till sist märks följden (A). Badet var aldrig gratis.', 'Vilken rad är orsaken och vilken rad är den sista följden?'),
  N('Ella skickar ett rykte till 5 vänner. Var och en av dem skickar det till 5 nya personer. Hur många har fått ryktet sammanlagt, utom Ella?', 30,
    [[25,'Det är de som fick ryktet i andra steget. Vilka fick det först?'],[10,'Du har lagt ihop 5 och 5. Hur många skickar var och en av de fem vännerna till?'],[31,'Ska Ella räknas med?']],
    ['Hur många får ryktet i det andra steget?','Räkna ett steg i taget. Lägg sedan ihop stegen.'],
    'Först 5 personer, sedan 5 · 5 = 25. 5 + 25 = 30. I nästa steg blir det 125 till. Därför kan ett falskt rykte gå mycket fort.'),
  V('Någon skriver med flit: ”Kiosken Solglass har slut på glass hela sommaren.” Det är inte sant. Vem kan tjäna på att många tror på det?', 'En annan kiosk i närheten',
    [['Kunderna som vill ha glass','Vad händer med deras glass om de tror på inlägget?'],['Kiosken Solglass själv','Vad händer med kiosken om ingen kommer?']],
    ['Vart går kunderna om de tror att glassen är slut?','Fråga dig: Vem får det bättre om andra tror på det här?'],
    'Kunderna kan gå till en annan kiosk. Pengar är ett vanligt skäl till desinformation. Andra skäl är att skada någon eller att skapa oro. Solglass hade glass hela sommaren.'),
  V('Du ser ett inlägg från ett okänt konto: ”Skolmaten blir bara soppa i ett helt år!” Vad är klokast att göra först?', 'Leta på skolans egen sida',
    [['Dela det och skriva: ”Är det sant?”','Vad händer med ryktet varje gång någon delar det, även som en fråga?'],['Läsa vad andra har kommenterat','Vet de som kommenterar mer än du?']],
    ['Vem bestämmer över skolmaten?','Välj det som ger ett säkert svar utan att ryktet når fler.'],
    'Skolan vet vad som gäller. Att dela med en fråga sprider också ryktet. Den som inte hittar något svar kan låta bli att dela. I det här fallet var ryktet falskt.')
];
const K2 = [
  V('Både kontot ekby_direkt och Siv spred bilden på lodjuret. Vad är den viktigaste skillnaden mellan dem?', 'Kontot visste att bilden var gammal, men Siv trodde på den.',
    [['Kontot nådde många människor, men Siv nådde inte någon.','Vad hände på en timme efter att Siv hade delat?'],['Kontot skrev om Ekby, men Siv skrev om en annan plats.','Var bor Siv? Vilken plats handlar båda om?']],
    ['Vad visar meddelandet till kunden?','Jämför vad de två visste och vad de ville.'],
    'Kontot ljög för att sälja kameror. Det är desinformation. Siv ville skydda barnen och spred felinformation. Uppgiften var falsk i båda fallen: inget lodjur fanns i Ekby.', LOD),
  V('Vilket av det Tariq gjorde visar bäst att bilden inte var från Ekby?', 'Att söka fram var den hade publicerats förut',
    [['Att ringa kommunen och fråga om lodjuret','Kan ett djur ha varit där utan att kommunen vet det?'],['Att läsa vad webbutiken skrev till en kund','Där står att bilden är gammal. Står det var den är tagen?']],
    ['Vad behöver man veta om bilden för att vara säker på platsen?','Skilj på bevis för platsen, bevis för avsikten och på att ingen har sett något.'],
    'Tariq hittade bilden hos en djurpark i ett annat land. Då är platsen klar. Samtalet stöder det, och meddelandet visar varför kontot ljög.', LOD),
  V('Ett företag använder bottar, alltså datorprogram som styr konton. De ger företagets inlägg 10 000 gillningar på två minuter. Varför kan det påverka människor?', 'Det ser ut som om många redan håller med.',
    [['Det visar att inlägget är noggrant kontrollerat.','Vad säger antalet gillningar om fakta i inlägget?'],['Det gör att ingen annan kan skriva ett svar.','Hindrar en gillning någon från att skriva?']],
    ['Vad tänker du om något som tusentals gillar?','Vi litar ofta på det som många andra verkar tycka om. Hur utnyttjar företaget det?'],
    'Vi påverkas av vad andra verkar tycka. Men ingen människa hade gillat inlägget. Titta därför på vad som sägs, och inte på siffran under.'),
  V('Dina följer tio konton som alla säger att det bor en sjöorm i sjön Djupen. Det är inte sant. Hur kan en sådan filterbubbla göra Dina säkrare på sin sak?', 'Dina möter nästan aldrig någon som säger emot.',
    [['Dina får se nya bevis för varje dag som går.','Är tio konton som upprepar samma sak ett bevis?'],['Dina kan bara läsa inlägg från en enda person.','Hur många konton följer Dina?']],
    ['Vad saknas i Dinas flöde?','En filterbubbla visar mest sådant som man redan gillar. Vad får man då sällan se?'],
    'När alla säger samma sak känns det självklart. Dina kan bryta bubblan genom att söka efter vad biologer skriver. Ingen har hittat någon sjöorm i Djupen.'),
  V('Ett konto skriver: ”Skolan slängde 90 kilo mat i maj!” Det är sant, men året före slängde skolan 180 kilo i maj. Eleverna har alltså halverat svinnet. Varför kan inlägget ändå lura läsaren?', 'Det låter bli att berätta något viktigt.',
    [['Det använder en siffra som är för hög.','Stämmer talet 90, enligt texten?'],['Det handlar om något som ingen kan mäta.','Går det att väga mat? Vad är det läsaren inte får veta?']],
    ['Vad tror den som bara läser inlägget?','Jämför de två årens siffror. Vilken bild får man när en av dem saknas?'],
    'Uppgiften är sann, men utan jämförelsen verkar skolan slarvig. I själva verket gick det bra. Man kan alltså vilseleda också med det som är sant.'),
  O('Någon vill skada ett idrottslag med ett falskt rykte. Laget svarar. Ordna det som händer.', ['Laget lägger ut den rätta tiden på sin egen sida.','Ett okänt konto skriver med flit att matchen är flyttad.','Publiken läser rättelsen och kommer i tid.','Laget får många frågor och förstår att något är fel.'], 'BDAC',
    ['Hur får laget veta att det finns ett rykte?','Rättelsen kan inte komma före frågorna. Vad måste ha hänt innan någon frågar?'],
    'Ryktet kommer (B), laget förstår det (D), rättar (A) och får dit publiken (C). Matchen var aldrig flyttad. En snabb rättelse på en känd sida kan stoppa ett rykte.', 'Vad är orsaken till frågorna? Och vad gör laget med det som de får veta?'),
  N('800 konton delade ett falskt inlägg om vädret. 240 av kontona hade skapats samma dag. Hur många procent var det?', 30,
    [[240,'Det är antalet konton. Hur stor del är det av 800?'],[70,'Det är andelen äldre konton. Vad frågas det efter?'],[24,'Du har räknat som om det vore 1 000 konton. Hur många var det?']],
    ['Hur många konton är 10 procent av 800?','Tio procent är 80. Hur många gånger går 80 i 240?'],
    '240 / 800 = 0,30, alltså 30 procent. Så många nya konton på en gång är ett varningstecken. Det kan vara bottar, men det måste undersökas.'),
  V('En bild visar en elefant som går på en snöig gata i Luleå. Den kan vara gjord med AI. Vad är det bästa sättet att ta reda på om det har hänt?', 'Se om flera nyhetssidor berättar om det',
    [['Se om bilden är skarp och har fina färger','Kan en bild som är gjord med AI vara skarp?'],['Se om många har skrivit att den är äkta','Hur vet de som skriver det?']],
    ['Vad skulle hända om en elefant verkligen gick genom en stad?','Leta utanför bilden. Vilka skulle ha rapporterat om det?'],
    'En sådan händelse skulle synas i många säkra källor. Finns den bara i ett inlägg är den troligen påhittad, och det är den här. Fel i bilden kan ge ledtrådar, men AI-bilder blir allt bättre.'),
  V('Ett inlägg påstår att katter kan läsa klockan. Bilden visar en person i vit rock. Ilyas säger: ”Då är det en forskare, så det stämmer.” Vad har Ilyas missat?', 'En rock på en bild visar inte vem personen är.',
    [['Forskare har aldrig undersökt hur katter gör.','Vet Ilyas det? Vad är det i bilden som Ilyas litar på?'],['Forskare skriver aldrig om sina resultat på nätet.','Är det sant? Vad är det i bilden som Ilyas litar på?']],
    ['Står det något namn i inlägget?','Vad behöver du veta för att kunna kontrollera en forskares uppgift?'],
    'Vem som helst kan ta på sig en vit rock. Leta efter namn, arbetsplats och en undersökning. Katter kan lära sig rutiner, men de kan inte läsa klockan.')
];
const K3 = [
  V('Hamza säger att de ”tog något sant och hängde på en lögn”. Varför blev så många lurade av det?', 'Det sanna får lögnen att verka trolig.',
    [['Det sanna gör texten roligare att läsa.','Var det skrattet som fick eleverna att tro på texten?'],['Det sanna gör lögnen tillåten i lagen.','Säger texten något om lagen? Vad händer med läsarens tillit?']],
    ['Vilken del av texten kunde eleverna redan kontrollera?','När en del stämmer, vad tror man då om resten?'],
    'Alla visste att det fanns ett nytt företag. Då kändes sidan pålitlig. Kontrollera därför varje uppgift för sig. Uppgiften om de gamla morötterna var falsk.', MAT),
  V('Vilken upplysning hade hjälpt eleverna mest innan de delade texten?', 'Vem som låg bakom sidan',
    [['Hur många som hade läst den','Blir en uppgift sannare av att många har läst den?'],['Hur morötter ska förvaras','Hade det visat varifrån påståendet kom? Vad dolde sidan?']],
    ['Vad låtsades sidan vara?','Vem hade något att vinna på att eleverna blev arga på det nya företaget?'],
    'Sidan skrev ”vi elever” men betalades av ett konkurrerande företag. Med den kunskapen hade många blivit försiktiga. En sida utan avsändare är en varning.', MAT),
  V('Tabellen visar tre sätt för en app att möta ett falskt inlägg. Vilket sätt ger läsaren både inlägget och hjälp att bedöma det?', 'Märka det',
    [['Ta bort det','Kan läsaren se inlägget då?'],['Visa det för färre','Får den som ändå ser inlägget veta att det är falskt?']],
    ['Vilka två saker ska läsaren få, enligt frågan?','Läs den högra kolumnen för varje sätt. Pröva de två kraven ett i taget.'],
    'En märkning låter inlägget vara kvar men berättar vad som är fel. Alla sätt har nackdelar. En del struntar i märkningen. Att ta bort stoppar spridningen, men någon måste avgöra vad som är falskt.',
    TABELL('Tre sätt', ['Sätt','Vad händer?'], [['Ta bort det','ingen kan se det'],['Märka det','en text under säger att det är falskt'],['Visa det för färre','det syns mer sällan i flödet']])),
  V('Ett rykte säger att skolan är stängd på måndag. Det är falskt. Den som läser snabbt kan missa ordet ”inte” i en rättelse. Vilken rättelse tar mest hänsyn till det?', '”Skolan är öppen på måndag som vanligt.”',
    [['”Det är inte sant att skolan är stängd på måndag.”','Vad blir kvar i minnet om man missar ordet ”inte”?'],['”Tro inte på ryktet om skolan och måndag!”','Får läsaren veta vad som gäller på måndag?']],
    ['Vad ska läsaren minnas efteråt?','Stryk ordet ”inte” i varje mening. Vilken säger fortfarande det som är sant?'],
    'En bra rättelse börjar med det som är sant. Då upprepas inte ryktet i onödan. Skolan var öppen den måndagen.'),
  V('Tabellen visar tre konton. En klass vill veta om något av dem är en bot, alltså styrs av ett program. Vilken slutsats är rimligast?', 'Troligen B, men det behövs mer kontroll.',
    [['Säkert B, för ingen människa skriver så.','Kan flera personer dela på ett konto? Hur säker kan man vara av två siffror?'],['Troligen C, för det kontot är äldst.','Är hög ålder ett varningstecken? Hur mycket skriver C varje dag?']],
    ['Vilket konto skiljer sig mest från de andra?','900 inlägg på ett dygn är mer än ett varannan minut. Vad tyder det på, och vad bevisar det?'],
    'Ett nytt konto som skriver dygnet runt är misstänkt. Men tecken är inte bevis. Klassen kan också titta på vad kontot skriver och om det kan svara på frågor.',
    TABELL('Tre konton (skrivet för övningen)', ['Konto','Ålder','Inlägg per dag'], [['A','3 år','4'],['B','2 dagar','900'],['C','5 år','30']])),
  N('Ett falskt inlägg om en marknad nådde 12 000 personer. Rättelsen nådde 15 procent av dem. Hur många av dem fick aldrig se rättelsen?', 10200,
    [[1800,'Det är de som såg rättelsen. Vad frågas det efter?'],[11985,'Du har dragit bort 15 personer. Hur många är 15 procent av 12 000?'],[13800,'Du har lagt till i stället för att dra bort. Kan fler ha missat rättelsen än vad som såg inlägget?']],
    ['Hur många är 15 procent av 12 000?','Tio procent är 1 200 och fem procent är 600. Vad gör du med summan?'],
    '15 procent är 1 800 personer. 12 000 − 1 800 = 10 200. Rättelser når ofta färre än det falska. Därför är det bättre att stoppa det tidigt.'),
  V('I en undersökning (skriven för övningen) fick 200 personer läsa ett falskt påstående om bin. Av dem som läste det en gång trodde 20 av 100 på det. Av dem som läste det fem gånger trodde 45 av 100. Vilken slutsats passar bäst?', 'Upprepning kan få något falskt att kännas sant.',
    [['Den som läser mycket blir oftast lurad till slut.','Vad var det som upprepades, all läsning eller ett enda påstående?'],['Ett påstående blir sant när det upprepas ofta.','Ändrades fakta om bin? Vad var det som ändrades?']],
    ['Vad var olika för de två grupperna?','Skilj på vad som är sant och vad människor tror.'],
    'Påståendet var lika falskt hela tiden, men det kändes mer bekant. Forskare har sett samma sak i riktiga undersökningar. Därför sprids lögner ofta många gånger.'),
  V('Alva säger: ”Allt på nätet kan vara falskt, så jag litar inte på något där.” Vad är problemet med den hållningen?', 'Då missar man skillnaden mellan bra och dåliga källor.',
    [['Då blir man lurad av fler falska inlägg än förut.','Tror den på falska inlägg som inte litar på något? Vad förlorar Alva i stället?'],['Då har man glömt att det mesta på nätet är sant.','Vet vi hur stor del som är sann? Vad är det Alva inte längre kan använda?']],
    ['Vart ska Alva vända sig för att få veta något vid en storm?','Vad är källkritik: att misstro allt, eller att pröva varje källa?'],
    'Källkritik är att pröva, inte att säga nej till allt. Den som inte litar på någon kan inte heller använda säkra källor. En del som sprider lögner vill just att vi ska ge upp.'),
  V('Ett konto har i två år visat söta bilder på igelkottar och fått 50 000 följare. En dag skriver det, utan källa: ”Nya parken är farlig för igelkottar!” Varför kan många tro på just det kontot utan att kontrollera?', 'Följarna är vana vid kontot och litar på det.',
    [['Följarna kan mer om parker än vad andra kan.','Vad har följarna fått se i två år? Handlade det om parker?'],['Kontot måste ha kontrollerat allt det skriver.','Finns det någon källa? Vad vet vi om vem som sköter kontot?']],
    ['Vad har kontot byggt upp under två år?','Skilj på att tycka om någon och att någon har rätt.'],
    'Tillit byggs långsamt och kan användas fel. Konton kan också säljas till nya ägare. I det här fallet var påståendet falskt. Parken hade gångar för igelkottar.')
];

omrade({ arskurs:7, amne:'samhallskunskap', omrade:'information-och-kommunikation', namn:'Information och kommunikation',
  vadKanDu:[
    { del:'samhallskunskap-ak7-desinformation', spar:1, uppgift:K1[2] }, { del:'samhallskunskap-ak7-desinformation', spar:1, uppgift:K1[8] },
    { del:'samhallskunskap-ak7-desinformation', spar:2, uppgift:K2[2] }, { del:'samhallskunskap-ak7-desinformation', spar:2, uppgift:K2[7] },
    { del:'samhallskunskap-ak7-desinformation', spar:3, uppgift:K3[4] }, { del:'samhallskunskap-ak7-desinformation', spar:3, uppgift:K3[7] }
  ],
  delar:{
    'samhallskunskap-ak7-desinformation': {
      titel:'Desinformation och påverkan',
      forklaring:[
        '[[Desinformation]] är falska eller vilseledande uppgifter som sprids med flit. Någon vill påverka, skada eller tjäna pengar. [[Felinformation]] är också fel, men den sprids av någon som tror på den.',
        'Desinformation kan spridas av [[bottar|bot]], alltså program som styr konton. Den kan också bestå av bilder i fel sammanhang eller en [[deepfake]]. Många delar den vidare därför att de blir arga, rädda eller glada.',
        'I ett flöde kan man hamna i en [[filterbubbla]]. Då ser man mest sådant som man redan håller med om.',
        'Stanna upp innan du delar. Vem är [[avsändaren|avsändare]]? Vad vill den att du ska känna? Säger flera säkra källor samma sak? Det kallas [[källkritik]]. Alla kan bli lurade, och det är bra att rätta sig själv.'
      ],
      exempel:{ titel:'Exempel: Så granskar du ett rykte', steg:[
        'Ett inlägg säger: ”Biblioteket i Vik ger bort alla sina böcker i dag!” Det har inget namn och ingen källa.',
        'Stanna upp: Inlägget gör dig glad och får dig att vilja springa dit.',
        'Kontrollera: På bibliotekets egen sida står inget om det. När någon ringer dit svarar de att det inte är sant.',
        'Då delar du inte. Den som har delat kan ta bort sitt inlägg och skriva vad som gäller.'] },
      ord:{ 'desinformation':'Falska eller vilseledande uppgifter som någon sprider med flit.', 'felinformation':'Falska uppgifter som sprids av någon som tror att de är sanna.', 'bot':'Ett datorprogram som styr ett konto och kan skriva, gilla och dela.', 'deepfake':'En film, en bild eller ett ljud som en dator har skapat och som verkar äkta.',
        'filterbubbla':'När man mest får se sådant som man redan gillar eller håller med om.', 'avsändare':'Den som står bakom en text, en bild eller ett inlägg.', 'källkritik':'Att pröva om en uppgift går att lita på.', 'källa':'Där en uppgift kommer ifrån.', 'påverka':'Att få någon att tänka, känna eller göra något.', 'avsikt':'Vad någon vill uppnå.',
        'rykte':'Något som många berättar utan att veta om det är sant.', 'rättelse':'När man berättar att något var fel och skriver det rätta.', 'vilseleda':'Att få någon att tro fel.', 'svinn':'Mat som kastas fast den hade gått att äta.', 'konkurrerande':'Som tävlar om samma kunder.', 'ai':'Artificiell intelligens (AI): datorprogram som kan skapa till exempel text och bilder.', 'flöde':'Raden av inlägg och videor i en app.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Ett konto skriver med flit att en konsert är inställd. Det är inte sant. Förklara varför någon kan vilja sprida ryktet, hur det kan nå tusentals personer och hur det kan stoppas. Använd orden desinformation och felinformation. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför någon kan vilja sprida ryktet.','Jag använder orden desinformation och felinformation rätt.','Jag skriver minst ett sätt att stoppa ryktet.','Jag har skrivit 6–8 meningar.'],
        exempel:'Ryktet börjar som …, för kontot vet att … Sedan delar fans det, och då …',
        modell:{
          1:'Kontot vet att konserten inte är inställd. Därför är det desinformation. Kanske vill någon köpa billiga biljetter. Sedan ser fans inlägget och blir ledsna. De tror på det och delar det, och då är det felinformation. Så når ryktet många. Det kan stoppas om man först tittar på arrangörens sida.',
          2:'Ryktet är desinformation, eftersom kontot ljuger med flit. Den som ligger bakom kan vilja köpa biljetter billigt av besvikna fans. Bottar kan gilla inlägget så att det ser viktigt ut. Sedan delar riktiga människor det därför att de blir ledsna eller arga. De tror att det stämmer, så när de delar är det felinformation. Ryktet kan stoppas på flera sätt. Arrangören kan skriva på sin egen sida att konserten blir av. Och den som läser kan kontrollera innan något delas.',
          3:'Kontot vet att konserten blir av, och därför är inlägget desinformation. Avsikten kan vara att tjäna pengar på biljetter eller att skada arrangören. Ryktet växer genom känslor, för den som blir besviken delar snabbt och kontrollerar sällan. Nu ändras det till felinformation, eftersom fansen tror på det de skriver. Uppgiften är lika falsk, men avsikten är en annan. En rättelse hjälper, men den når ofta färre än ryktet. Därför är det bäst om många stannar upp i början och letar efter arrangörens sida. Den som har delat kan också skriva till sina vänner vad som gäller.'
        }
      }
    }
  }
});

})();
/* === SLUT: information-och-kommunikation === */
