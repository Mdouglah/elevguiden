/* ==========================================================
   ELEVGUIDEN – SPANSKA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (spanska åk 9) === */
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
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar, tabell med spansk text och tillägg för sifferfrågor */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const ESTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="es"') });
const NR = { instr:'Skriv meningens nummer.' };

const PARAGUAY = ESP('Un país con dos lenguas',
  'Paraguay está en el centro de América del Sur y no tiene mar. La capital es Asunción. El país tiene dos lenguas oficiales: el español y el guaraní.',
  'El guaraní es una lengua indígena, pero también la hablan muchas personas que no son indígenas. En casa, muchas familias mezclan las dos lenguas. El 25 de agosto es el Día del Idioma Guaraní.',
  'Cuando hace calor, muchos paraguayos beben tereré, una bebida de hierbas con agua fría.',
  'En Suecia también se habla más de una lengua. El sueco es la lengua principal, pero hay cinco lenguas minoritarias nacionales, por ejemplo el sami y el finés.');
const GUINEA = ESP('El español en África',
  'Guinea Ecuatorial es un país pequeño de África central. Una parte está en el continente y otra parte son islas. Malabo, una de las ciudades más grandes, está en una isla.',
  'El país fue una colonia de España hasta 1968. Por eso el español es una lengua oficial. El francés y el portugués también son oficiales. Además, muchas personas hablan fang, bubi u otras lenguas africanas en casa.',
  'El país está cerca del ecuador, y allí los días tienen casi las mismas horas de luz todo el año. En Suecia, en cambio, los días de verano son muy largos y los de invierno son muy cortos.');

const D1 = [
  V('Varför är spanska officiellt språk i Ekvatorialguinea?', 'Landet var en spansk koloni.',
    [['Landet gränsar till Spanien.','I vilken världsdel ligger landet? Titta på den första meningen.'],['Alla talar spanska hemma.','Vilka språk talar många hemma, enligt texten?']],
    ['Var i texten står ”por eso” (därför)?','Läs meningen före ”por eso”. Vad hände fram till 1968?'],
    '”Fue una colonia de España hasta 1968. Por eso …” Landet var en koloni, och därför finns spanskan där. Samma sak gäller många länder i Amerika.', GUINEA),
  V('När har Renata sommarlov?', 'i januari',
    [['i mars','Vad händer i mars, enligt Renata: börjar eller slutar något?'],['i juli','I juli är det sommar i Sverige. Säger Renata något om juli?']],
    ['Vad är ”vacaciones de verano”?','Uruguay ligger på södra halvklotet. Vilken månad säger Renata om lovet?'],
    '”En enero tengo vacaciones de verano.” Uruguay ligger på södra halvklotet, där det är sommar i januari.', HOR('Hola, soy Renata, de Montevideo, en Uruguay. Las clases empiezan en marzo y terminan en diciembre. En enero tengo vacaciones de verano y hace mucho calor.')),
  E('Vilket ord passar i luckan?', 'pero',
    [['porque','Det betyder därför att. Är Sveriges försvar ett skäl till hur det är i Costa Rica?'],['también','Det betyder också. Är länderna lika eller olika här?']],
    ['Är länderna lika eller olika på den här punkten?','Du behöver ordet som betyder ”men”.'],
    '”Pero” (men) visar en skillnad. Costa Rica avskaffade sin armé i slutet av 1940-talet.', ESP(null, 'Costa Rica no tiene ejército, ___ Suecia sí.')),
  S('Skriv ordet som saknas. Det är staden där landets regering finns.', 'capital', ['la capital','ciudad capital'],
    [['ciudad','Det betyder stad. Vad heter en huvudstad?'],['capitala','Du är nära! Ordet slutar på en konsonant. Vilken?'],['centro','Det betyder mitten. Vad heter en huvudstad?']],
    ['Vad är Stockholm för Sverige?','Ordet betyder huvudstad och börjar på c. På engelska stavas det likadant.'],
    '”La capital” är huvudstaden. Obs: ”el capital” betyder pengar att investera.', 'Vad heter huvudstad på spanska? Tänk på det engelska ordet.', ESP(null, 'San José es la ___ de Costa Rica.')),
  V('Vad säger meningen om de två länderna?', 'De liknar varandra.',
    [['De skiljer sig åt.','Vad betyder ”igual que”? Tänk på ordet ”igual”, lika.'],['De har samma språk.','Säger meningen vilka språk som talas, eller bara hur många?']],
    ['Vilka två ord i meningen jämför länderna?','”Igual que” betyder precis som.'],
    '”Igual que en Suecia” = precis som i Sverige. I båda länderna talas flera språk, men inte samma språk.', ESP(null, 'En Guatemala, igual que en Suecia, se hablan varias lenguas.')),
  E('Många i Uruguay dricker mate, men inte alla. Vilken mening stämmer?', 'Muchos uruguayos beben mate.',
    [['Todos los uruguayos beben mate.','Vad betyder ”todos”? Stämmer det med ”men inte alla”?'],['Los uruguayos siempre beben mate.','Vem räknas in när man säger ”los uruguayos” och ”siempre”?']],
    ['Vilket ord säger hur många det gäller?','”Muchos” betyder många, ”todos” betyder alla och ”siempre” betyder alltid.'],
    '”Muchos” säger att det gäller många men inte alla. Då blir meningen sann.'),
  E('Titta i tabellen. Vilken mening stämmer?', 'Uruguay tiene menos habitantes que Suecia.',
    [['Costa Rica tiene más habitantes que Suecia.','Jämför 5,0 och 10,6. Vilket tal är störst?'],['Uruguay tiene más habitantes que Costa Rica.','Jämför 3,5 och 5,0. Vilket tal är störst?']],
    ['Vad betyder ”más … que” och ”menos … que”?','”Más” är mer och ”menos” är mindre. Läs två rader i taget.'],
    'Uruguay har 3,5 miljoner invånare och Sverige 10,6 miljoner. ”Menos habitantes que” = färre invånare än.', ESTAB('Habitantes, en millones', ['País','Año','Habitantes'], [['Uruguay','2023','3,5'],['Costa Rica','2022','5,0'],['Suecia','2025','10,6']])),
  N('Vilken mening är en stereotyp, alltså säger samma sak om alla?', 2,
    [[1,'”Muchas personas” betyder många personer. Gäller det alla?'],[3,'”Algunos” betyder några. Gäller det alla?']],
    ['Vilket ord i varje mening säger hur många det gäller?','Leta efter ordet som betyder ”alla”.'],
    '”Todos los españoles” räknar in varenda person i Spanien, och det stämmer inte. ”Muchas” och ”algunos” är försiktigare.', { ...ESPR('Muchas personas en Perú hablan quechua.','Todos los españoles duermen la siesta.','Algunos mexicanos hablan maya.'), ...NR }),
  V('Var använder Arami guaraní?', 'både hemma och i skolan',
    [['bara hemma','Vad säger Arami om skolan? Vad betyder ”las dos lenguas”?'],['bara i skolan','Vem talar Arami guaraní med hemma?']],
    ['Vilka två platser nämner Arami?','”Las dos lenguas” betyder båda språken. Var används de?'],
    'Hemma talar Arami guaraní med sin ”abuela”, och i skolan används båda språken.', HOR('Me llamo Arami y vivo en Paraguay. En casa hablo guaraní con mi abuela y español con mi padre. En el colegio usamos las dos lenguas.'))
];

const D2 = [
  V('Vad har Paraguay och Sverige gemensamt, enligt texten?', 'Fler än ett språk talas där.',
    [['Två språk är officiella där.','Det stämmer om Paraguay. Vad säger texten om Sverige?'],['Ett ursprungsspråk talas av de flesta.','Vilket språk är ”la lengua principal” i Sverige, enligt texten?']],
    ['Vilket ord i det sista stycket visar en likhet?','Leta upp ”también”. Vad är det som gäller också i Sverige?'],
    '”En Suecia también se habla más de una lengua.” ”También” visar likheten. Antalet officiella språk skiljer sig åt.', PARAGUAY),
  V('Vad är särskilt med guaraní i Paraguay?', 'Det talas också av många andra än ursprungsfolk.',
    [['Det talas bara den 25 augusti varje år.','Vad händer den dagen: talar man språket, eller firar man det?'],['Det har ersatt spanskan i hela landet.','Hur många officiella språk har landet? Vad blandar många familjer?']],
    ['Vad står det efter ”pero también” i det andra stycket?','”Que no son indígenas” betyder som inte tillhör ett ursprungsfolk. Vad gör de?'],
    '”También la hablan muchas personas que no son indígenas.” Språket används alltså av många olika grupper.', PARAGUAY),
  V('Varför läser Marisol franska?', 'Många i grannländerna talar det.',
    [['Familjen talar det hemma.','Vilket språk talar Marisol med ”mis abuelos”?'],['Det är det enda språket i skolan.','Vilket språk säger Marisol att lektionerna är på?']],
    ['Vilket språk hör till vilken plats: hemma, i klassrummet och i andra länder?','Lyssna efter ”porque”. Vad betyder ”los países vecinos”?'],
    '”Porque en los países vecinos mucha gente habla francés.” ”Vecinos” betyder grann-.', HOR('Soy Marisol, de Bata, en Guinea Ecuatorial. Con mis abuelos hablo fang. En clase hablamos español. También estudio francés, porque en los países vecinos mucha gente habla francés.')),
  E('Vilka ord passar i luckan?', 'mientras que',
    [['igual que','Det visar en likhet. Är 37 och 1 lika?'],['por eso','Det betyder därför. Är det ena en följd av det andra?']],
    ['Är länderna lika eller olika här?','Du behöver ord som betyder ”medan” och ställer två saker mot varandra.'],
    '”Mientras que” (medan) visar en skillnad mellan två saker. Bolivia har spanska och 36 ursprungsspråk som officiella språk.', ESP(null, 'Bolivia tiene 37 lenguas oficiales, ___ Costa Rica tiene una.')),
  S('De flesta, men inte alla: skriv ordet som saknas.', 'mayoría', ['la mayoría','gran mayoría','mayor parte','la mayor parte'],
    [['mayor','Det betyder större eller äldre. Vilken ändelse gör det till ”de flesta”?'],['todos','Det betyder alla. Stämmer det med slutet av meningen?'],['muchos','Titta på ordet före luckan, ”La”. Vilket ord passar efter det?'],['minoría','Det betyder de som är färre. Vad är motsatsen?']],
    ['Vad säger slutet av meningen, ”pero no todos”?','Ordet är släkt med ”mayor”, större, och liknar engelskans ”majority”.'],
    '”La mayoría de” = de flesta av. Verbet står ofta i ental: la mayoría habla.', 'Ordet kommer från ”mayor”. Vad heter ”majoritet” på spanska?', ESP(null, 'La ___ de los alumnos de la clase habla español en casa, pero no todos.')),
  E('Noah skrev ”Todos los colombianos bailan bien”. Vilken ändring gör meningen rättvis?', 'A muchos colombianos les gusta bailar.',
    [['Los colombianos siempre bailan muy bien.','Ordet ”todos” är borta. Men vem räknas in i ”los colombianos”?'],['Cada colombiano sabe bailar muy bien.','”Cada” betyder varje. Är det någon skillnad mot ”todos”?']],
    ['Vad är problemet med ”todos”?','Vilken mening lämnar plats för den som inte dansar?'],
    '”A muchos colombianos les gusta bailar” = många colombianer tycker om att dansa. Det säger inget om alla, och inget om hur bra någon är.'),
  V('Vad visar samtalet om spanskan?', 'Båda orden är riktiga.',
    [['Lola använder fel ord.','I vilka länder säger man ”patata” och ”papa”? Är något av dem fel?'],['Teo talar ett annat språk.','Förstår Lola och Teo varandra? Vilket språk talar båda?']],
    ['Vad betyder ”patata” och ”papa” här?','Läs Teos svar. Säger Teo att Lola har fel, eller berättar Teo hur det är i Peru?'],
    'Potatis heter ”patata” i det mesta av Spanien och ”papa” i bland annat Amerika, på Kanarieöarna och i delar av Andalusien. Språket ser lite olika ut på olika platser.', ESP('Un chat', 'Lola (Zaragoza): Hoy comemos tortilla de patatas.', 'Teo (Arequipa): ¡Qué rica! Aquí en Perú decimos «papas».', 'Lola: ¡Ah! En Canarias también.')),
  N('Hur många miljoner av dem som kan tala spanska har inte spanska som modersmål, enligt texten?', 120,
    [[1160,'Du har lagt ihop talen. Ingår de 520 miljonerna i de 640, eller kommer de utöver?'],[520,'De har spanska som modersmål. Hur många är det som inte har det?'],[640,'Det är alla som kan tala spanska. Vilka ska du ta bort?']],
    ['Vad betyder ”lengua materna”?','De 520 miljonerna är en del av de 640. Hur många blir kvar?'],
    '”Lengua materna” är modersmål. 640 − 520 = 120 miljoner har inte spanska som modersmål. En del av dem talar språket bra, andra håller på att lära sig.', ESP('El español en 2026', 'Unos 640 millones de personas pueden hablar español. Para unos 520 millones es la lengua materna.', 'Datos: Instituto Cervantes, 2026')),
  E('¿Qué tienen en común Paraguay y Bolivia?', 'No tienen mar.',
    [['Tienen una sola lengua oficial.','Titta i den sista kolumnen. Hur många språk har varje land?'],['Están al lado del mar.','Titta i kolumnen ”¿Tiene mar?”. Vad står det för de två länderna?']],
    ['Frågan gäller vad två länder har gemensamt. Vilka två rader ska du läsa?','Jämför raderna kolumn för kolumn. Var står det samma sak?'],
    'Frågan är: Vad har Paraguay och Bolivia gemensamt? Inget av dem har någon kust mot havet.', { ...ESTAB('Tres países', ['País','¿Tiene mar?','Lenguas oficiales'], [['Paraguay','no','2'],['Bolivia','no','37'],['Costa Rica','sí','1']]), lang:'es' })
];

const D3 = [
  V('Vilken slutsats kan man dra av texten?', 'Språket säger inte vilken världsdel någon kommer från.',
    [['De flesta som talar spanska i världen bor i Afrika.','Säger texten något om hur många som talar spanska i andra världsdelar?'],['Den som talar spanska i skolan glömmer språket hemma.','Vad säger texten att många talar hemma?']],
    ['I hur många världsdelar talas spanska, om du räknar med den här texten?','En slutsats måste gå att stödja med texten. Pröva varje svar: vilken mening visar det?'],
    'Spanska är officiellt språk i Afrika, Europa och Amerika. Den som talar spanska kan alltså komma från många olika platser.', GUINEA),
  V('Vilken sammanfattning är mest rättvis?', 'Språken används på olika sätt av olika elever.',
    [['Eleverna i Asunción talar helst spanska.','Vilka gäller det, alla eller ”algunos”? Vad säger rösten om de andra?'],['De flesta elever i klassen talar bara ett språk.','Vad gör ”muchos”, enligt rösten? Vad betyder ”mezclan”?']],
    ['Vilka tre grupper nämner rösten?','Lyssna efter ”algunos”, ”otros” och ”muchos”. Vilken sammanfattning har plats för alla tre?'],
    'Några föredrar spanska, andra guaraní, och många blandar. ”No hay una sola forma” = det finns inte bara ett sätt.', HOR('En mi clase de Asunción, algunos alumnos prefieren el español y otros prefieren el guaraní. Muchos mezclan las dos lenguas en la misma frase. No hay una sola forma de hablar aquí.')),
  E('En vän i Uruguay skriver ”¿Vos tenés bicicleta?” Du har en cykel. Vad svarar du?', 'Sí, tengo una bicicleta.',
    [['No, se dice «tú tienes».','I Uruguay och Argentina säger många ”vos tenés”. Är det fel, eller är det en annan variant?'],['Sí, tenés una bicicleta.','”Tenés” betyder du har. Vem ska svaret handla om?']],
    ['Vad vill vännen veta?','”Vos tenés” betyder samma sak som ”tú tienes”. Vilken form behöver du för ”jag”?'],
    '”¿Vos tenés bicicleta?” = har du cykel? ”Vos” används av många i bland annat Uruguay och Argentina. Jag-formen är ”tengo” överallt.'),
  S('Skriv ordet som saknas. Det börjar på e och liknar det svenska ordet.', 'estereotipo', ['un estereotipo'],
    [['stereotipo','Du är nära! Spanska ord kan inte börja på st. Vilken vokal sätter man före?'],['estereotipa','Du är nära! Titta på ”un”. Vilken vokal slutar ordet på?'],['ejemplo','Det betyder exempel. Vad kallas en bild som klumpar ihop alla?'],['error','Det är sant att det blir fel. Men vad kallas just en sådan bild av en hel grupp?']],
    ['Vad gör meningen med alla svenskar?','På svenska heter det ”stereotyp”. Spanskan sätter en vokal före st, som i ”estación” och ”estudiar”.'],
    '”Un estereotipo” är en förenklad bild av en hel grupp. ”Todos” passar nästan aldrig när man skriver om människor i ett land.', 'Ordet är nästan som det svenska. Vilken vokal sätter spanskan före st?', ESP(null, '«Todos los suecos son tímidos» es un ___, porque las personas de un país son diferentes.')),
  V('Vad är fel i jämförelsen?', 'Den glömmer andra språk i Sverige.',
    [['Den använder ”mientras que” om en likhet.','Vill skribenten visa en likhet eller en skillnad? Passar orden då?'],['Den säger att Bolivia har för många språk.','Står det ”muchas” eller ”demasiadas”? Är det ett omdöme?']],
    ['Stämmer båda halvorna av meningen med fakta?','Titta på ordet ”solo” (bara). Vet du något språk till som talas i Sverige?'],
    'I Sverige talas många språk. Fem av dem är nationella minoritetsspråk, till exempel samiska och finska. ”Solo” gör meningen osann.', ESP(null, 'En Bolivia se hablan muchas lenguas, mientras que en Suecia solo se habla sueco.')),
  V('Två texter säger olika hur många som kan tala spanska: 635 miljoner och 640 miljoner. Båda anger samma institut. Vilken förklaring är rimligast?', 'Siffrorna är från olika år.',
    [['En av texterna ljuger om antalet.','Kan två olika siffror vara sanna? Titta på vad som står inom parentes.'],['Den ena räknar bara vuxna.','Står det något om ålder i texterna? Vad skiljer dem åt?']],
    ['Vad står det inom parentes i varje text?','Folkmängden ändras hela tiden. Vad behöver du därför alltid kontrollera när du använder en siffra?'],
    'Den ena siffran gäller 2025 och den andra 2026. Skriv därför alltid årtalet när du använder en siffra.', ESP(null, 'Texto A: Unos 635 millones de personas pueden hablar español (Instituto Cervantes, 2025).', 'Texto B: Unos 640 millones de personas pueden hablar español (Instituto Cervantes, 2026).')),
  E('Vilken mening jämför länderna utan att säga att något är bättre?', 'En Uruguay las clases empiezan en marzo y en Suecia, en agosto.',
    [['En Suecia las clases empiezan en agosto, que es el mes normal.','För vem är augusti normalt? Vad säger ordet ”normal” om de andra länderna?'],['En Uruguay las clases empiezan demasiado pronto, en marzo.','Vad betyder ”demasiado”? Är det ett faktum eller en åsikt?']],
    ['Vilka ord är fakta, och vilka ord är omdömen?','Leta efter ord som ”normal” och ”demasiado”. Vilken mening klarar sig utan sådana?'],
    'Meningen med bara månader är ett faktum. ”Normal” och ”demasiado pronto” utgår från att det egna landet är rätt.'),
  L('Ordna texten så att den går från fakta till likhet, skillnad och slutsats.', ['Pero en Uruguay el verano es en enero, mientras que en Suecia es en julio.','Uruguay es un país pequeño de América del Sur.','Por eso las vacaciones largas no son en los mismos meses.','Igual que en Suecia, muchas personas viven cerca de la costa.'], 'BDAC',
    ['Vilken mening presenterar landet?','”Igual que” visar en likhet, ”pero” en skillnad och ”por eso” en slutsats.'],
    'Först landet (B), sedan likheten (D), skillnaden (A) och till sist slutsatsen (C).', 'Vilket ord i varje mening visar om det är en likhet, en skillnad eller en slutsats?'),
  V('Vad säger rösten om invånarna i Montevideo?', 'Många gillar karnevalen, men inte alla.',
    [['Alla dansar på karnevalen i en månad.','Vilket ord hör du om hur många: ”todos” eller ”mucha gente”?'],['De flesta lämnar staden för stranden.','Är det ”la mayoría” eller ”algunas personas” som föredrar stranden?']],
    ['Vilka två grupper nämner rösten?','Lyssna efter ”a mucha gente” och ”algunas personas”. Vad tycker var och en?'],
    '”A mucha gente le encanta, pero algunas personas prefieren la playa.” Många älskar den, men några föredrar stranden.', HOR('El carnaval de Montevideo dura más de un mes. Hay tambores y una música que se llama candombe, con raíces africanas. A mucha gente le encanta, pero algunas personas prefieren la playa y la tranquilidad.'))
];

omrade({ arskurs:9, amne:'spanska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'spanska-ak9-lander-och-kultur', spar:1, uppgift:D1[2] },
    { del:'spanska-ak9-lander-och-kultur', spar:1, uppgift:D1[5] },
    { del:'spanska-ak9-lander-och-kultur', spar:2, uppgift:D2[3] },
    { del:'spanska-ak9-lander-och-kultur', spar:2, uppgift:D2[2] },
    { del:'spanska-ak9-lander-och-kultur', spar:3, uppgift:D3[6] },
    { del:'spanska-ak9-lander-och-kultur', spar:3, uppgift:D3[4] }
  ],
  delar:{
    'spanska-ak9-lander-och-kultur': {
      titel:'Spanska: El mundo hispanohablante',
      forklaring:[
        'Omkring 520 miljoner människor har spanska som modersmål (Instituto Cervantes, 2026). Språket är officiellt i omkring 20 länder i Europa, Amerika och Afrika. Spanien hade förr kolonier i flera världsdelar, och därför spreds språket dit. I många länder talas också [[ursprungsfolkens|el pueblo indígena]] språk, till exempel quechua och guaraní.',
        'Så visar du en skillnad: ”Perú tiene montañas muy altas, [[pero]] Uruguay no.” ”En Chile el verano es en enero, [[mientras que]] en Suecia es en julio.”',
        'Så visar du en likhet: ”[[Igual que|igual que]] en Suecia, en Chile hay muchos lagos.” Du kan också använda ”también” (också).',
        'Människor i ett land är olika. Skriv ”muchos”, ”algunos” (några) eller ”[[la mayoría]]” i stället för ”todos”. Då undviker du [[stereotyper|el estereotipo]].'
      ],
      exempel:{ titel:'Exempel: jämför Ecuador med Sverige', steg:[
        'Börja med ett faktum: Quito es la capital de Ecuador.',
        'Visa en likhet: Igual que en Suecia, en Ecuador hay montañas y costa.',
        'Visa en skillnad: En Quito el tiempo cambia poco durante el año, mientras que en Suecia el invierno y el verano son muy diferentes.',
        'Skriv om människor med ett försiktigt ord: Muchos ecuatorianos hablan español, y algunos también hablan quichua.'
      ] },
      ord:{
        'hispanohablante':'spansktalande',
        'la lengua oficial':'det officiella språket, som används av till exempel myndigheter',
        'la lengua materna':'modersmålet',
        'el pueblo indígena':'ursprungsfolket, folket som fanns på platsen innan andra kom dit',
        'pero':'men, för att visa en skillnad',
        'mientras que':'medan, för att ställa två saker mot varandra',
        'igual que':'precis som, för att visa en likhet',
        'la mayoría':'de flesta, men inte alla',
        'el estereotipo':'stereotypen, en förenklad bild av en hel grupp',
        'el habitante':'invånaren'
      },
      antal:8,
      spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ lang:'es',
        uppgift:'Jämför två spansktalande länder på spanska, 6–8 meningar. Använd fakta från listan. Skriv om länderna, du behöver inte berätta om dig själv.\n\nParaguay: huvudstad Asunción, ingen kust, officiella språk spanska och guaraní, många dricker tereré.\nUruguay: huvudstad Montevideo, kust, spanska, många dricker mate.\nCosta Rica: huvudstad San José, kust, officiellt språk spanska, ingen armé.',
        checklista:['Jag har skrivit 6–8 meningar.','Jag visar minst en likhet, till exempel med ”igual que”, ”también” eller ”los dos países”.','Jag visar minst en skillnad med ”pero” eller ”mientras que”.','Jag skriver ”muchos”, ”algunos” eller ”la mayoría” om människor, inte ”todos”.'],
        exempel:'Uruguay y Paraguay están en América del Sur. En los dos países se habla español.',
        modell:{
          1:'Uruguay y Paraguay están en América. En los dos países se habla español. La capital de Uruguay es Montevideo. La capital de Paraguay es Asunción. Uruguay tiene costa, pero Paraguay no tiene mar. Muchos paraguayos beben tereré.',
          2:'Costa Rica y Paraguay son países de América. En los dos países el español es una lengua oficial. En Paraguay el guaraní también es oficial, mientras que en Costa Rica no. Costa Rica tiene costa, pero Paraguay no. Costa Rica no tiene ejército. Muchos paraguayos beben tereré cuando hace calor.',
          3:'Paraguay y Uruguay tienen nombres parecidos, pero son países diferentes. Uruguay está en la costa, mientras que Paraguay no tiene mar. En Uruguay la mayoría habla español. En Paraguay también se habla español, pero muchas personas hablan guaraní en casa. Igual que en Uruguay, en Paraguay hay una bebida de hierbas muy popular. En Uruguay es el mate caliente, y en Paraguay muchas personas prefieren el tereré, con agua fría. Claro que no todos lo beben.' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (spanska åk 9) === */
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
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar och tillägg för sifferfrågor */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const NR = { instr:'Skriv meningens nummer.' };
const FRAGA = { lang:'es' };

const GATO = ESP('El lector nuevo',
  'Cada tarde, un gato gris dormía en la biblioteca de un barrio de Cuenca, en Ecuador. Todos lo llamaban Punto.',
  'Un jueves, Punto no estaba en su silla. Daniela, la bibliotecaria, buscó debajo de las mesas y detrás de los libros. Nada.',
  'A las cinco sonó el teléfono. Era Iván, el conductor del bibliobús, un autobús lleno de libros que va de barrio en barrio.',
  '—Tengo un lector nuevo —dijo Iván—. Es gris y tiene cuatro patas.',
  'Punto estaba en el bibliobús, dormido en una caja de cómics. Iván volvió a la biblioteca con los libros y con el gato.',
  'Desde ese día, Daniela siempre mira dentro de las cajas.');
const FLAUTA = ESP('Dos mochilas verdes',
  'Julián llegó a la estación de autobuses de Rosario, en Argentina. Tomó una mochila verde y se fue a casa. A las ocho tenía un concierto.',
  'En casa abrió la mochila. ¡No estaba su flauta! Dentro había unos zapatos de baile y un cuaderno con un número de teléfono. Julián llamó enseguida.',
  '—¿Tiene usted una flauta? —preguntó una mujer—. ¡Yo tengo una clase de baile dentro de una hora!',
  'Se encontraron en la estación y cambiaron las mochilas.',
  '—¡Suerte con el concierto! —dijo ella.',
  '—¡Suerte con el baile! —contestó él.',
  'A las ocho, Julián salió al escenario con su flauta. Miró al público y sonrió. En la primera fila estaba la mujer, todavía con sus zapatos de baile.');
const RELOJ = ESP('Las cuatro y diez',
  'En un pueblo de Guatemala, el reloj de la torre se paró a las cuatro y diez. Ese día, dos personas perdieron el autobús y la panadera abrió tarde.',
  '—¡Hay que arreglarlo hoy! —dijo el alcalde.',
  'Remedios, la relojera, subió a la torre con sus herramientas. Bajó diez minutos después.',
  '—Hoy no puedo —explicó—. Dentro hay un nido con cuatro pájaros pequeños.',
  'El alcalde miró la torre y suspiró.',
  '—Entonces esperamos.',
  'Durante tres semanas, el alcalde tocó una campana cada hora, y nadie perdió el autobús.',
  'Una mañana, los pájaros volaron. Remedios subió otra vez y el reloj empezó a andar. Pero a las doce nadie miró la hora. Todos miraban al cielo.');

const E1 = [
  V('Vilket problem har Daniela i berättelsen?', 'Katten är borta.',
    [['Böckerna är borta.','Vad är det Daniela letar efter bakom böckerna?'],['Bussen är försenad.','Kommer bussen för sent, eller finns något oväntat i den?']],
    ['Vad är annorlunda just den torsdagen?','”No estaba en su silla” = var inte på sin stol. Vem handlar det om?'],
    '”Punto no estaba en su silla.” Katten Punto är borta, och Daniela letar efter den.', GATO),
  E('¿Dónde estaba Punto?', 'en una caja de cómics',
    [['debajo de una mesa','Där letade Daniela. Hittade Daniela katten där?'],['en la casa de Iván','Vad körde Iván, och var låg katten?']],
    ['Vad betyder frågeordet ”dónde”?','Leta i stycket efter telefonsamtalet. Var sov katten?'],
    'Frågan är: Var var Punto? Katten sov i en låda med serietidningar i bokbussen.', { ...GATO, ...FRAGA }),
  V('Vad betyder ”conductor” i berättelsen?', 'förare',
    [['konduktör','Ordet liknar det svenska. Men vem kontrollerar biljetter i en bokbuss? Vad gör Iván med bussen?'],['bibliotekarie','Det är Danielas yrke. Vad gör Iván?']],
    ['Vad är ett ”bibliobús”?','Bussen åker från stadsdel till stadsdel. Vad måste någon göra då?'],
    '”El conductor” är den som kör. Ordet är en falsk vän: det liknar ”konduktör” men betyder förare.', GATO),
  V('Varför gick personen in på ett café?', 'Det började regna.',
    [['Personen var hungrig.','Säger rösten något om mat? Vad hände i parken?'],['En vän väntade där.','Nämner rösten någon annan person? Vad hände i parken?']],
    ['Vad hände precis före caféet?','”De repente” betyder plötsligt. Vad kommer efter de orden?'],
    '”De repente empezó a llover” = plötsligt började det regna. Personen hade ingen jacka och gick därför in på ett café.', HOR('Ayer salí de casa sin chaqueta. Fui al parque. De repente empezó a llover mucho. Entré en un café y esperé una hora.')),
  L('Ordna händelserna så att det blir en berättelse.', ['Al final, lo encontró en la nevera, al lado del queso.','Leo llegó a casa y buscó su teléfono.','El teléfono no estaba en la mochila.'], 'BCA',
    ['Vilken mening berättar vem det handlar om?','”Al final” betyder till slut. Var ska den meningen stå?'],
    'Leo kommer hem och letar efter sin telefon (B), den är inte i ryggsäcken (C), och till slut ligger den i kylskåpet, bredvid osten (A).', 'Vilken mening visar vem det handlar om, och vilken börjar med ”al final”?'),
  S('Skriv frågeordet som saknas. Svaret är en person.', 'quién', ['¿quién','y quién'],
    [['qué','Det betyder vad. Svaret är ett namn. Vad betyder vem?'],['que','Det betyder vad. Svaret är ett namn. Vad betyder vem?'],['cuándo','Det betyder när. Är svaret en tid eller en person?'],['cuando','Det betyder när. Är svaret en tid eller en person?'],['dónde','Det betyder var. Är svaret en plats eller en person?'],['donde','Det betyder var. Är svaret en plats eller en person?'],['quien es','Titta på meningen. Finns det redan ett verb efter luckan?']],
    ['Är svaret en person, en plats eller en tid?','Ordet betyder vem och börjar på q.'],
    '”¿Quién?” = vem? Andra frågeord är ¿dónde? (var), ¿cuándo? (när) och ¿qué? (vad).', 'Svaret är ”mi vecina”, min granne. Vilket frågeord frågar efter en person?', ESP(null, '—¿___ encontró tu bicicleta?', '—Mi vecina.')),
  E('Vilken titel passar till berättelsen?', 'Un pastel sin azúcar',
    [['Una fiesta sin música','Nämns det någon musik i texten? Vad saknas i stället?'],['Un viaje a la playa','Står det något om en resa eller en strand? Vad gör Bea till festen?']],
    ['Vad är det som går fel i berättelsen?','”Azúcar” är socker. Vad glömde Bea?'],
    'Bea glömde sockret i kakan. Titeln ska säga något om det som är viktigast i berättelsen.', ESP(null, 'Bea preparó un pastel para la fiesta de su tío. Todos probaron un trozo y nadie habló. ¡Bea olvidó el azúcar! Su tío sonrió, buscó miel y la puso encima. Al final, no quedó nada.')),
  N('Vilken mening berättar om något som redan har hänt?', 2,
    [[1,'”Hoy” är i dag, och ”busca” är nutid. Hur slutar verbet i dåtid?'],[3,'”Va a buscar” handlar om framtiden. Vilken mening har ordet för i går?']],
    ['Vilka tidsord finns i meningarna?','I berättelser slutar verbet ofta på -ó: llegó, encontró.'],
    '”Ayer Nil buscó sus gafas” = i går letade Nil efter sina glasögon. ”Buscó” är dåtid av ”buscar”.', { ...ESPR('Hoy Nil busca sus gafas.','Ayer Nil buscó sus gafas.','Mañana Nil va a buscar sus gafas.'), ...NR }),
  V('Hur slutar berättelsen?', 'Publiken vill höra mer.',
    [['Kusinen vågar inte sjunga.','Kusinen är nervös i början. Vad händer efter ”después”?'],['Publiken går hem tidigt.','Vad gör ”el público” på slutet? Vad betyder ”otra canción”?']],
    ['Vilka ord säger rösten före slutet?','Lyssna efter ”al final”. ”Pidió” betyder bad om.'],
    '”Al final, el público pidió otra canción” = till slut bad publiken om en sång till.', HOR('Mi prima cantó en una fiesta del barrio. Primero cantó muy bajo, porque estaba nerviosa. Después todos cantaron con ella. Al final, el público pidió otra canción.'))
];

const E2 = [
  V('Vad är huvudinnehållet i berättelsen?', 'Två personer förväxlar sina väskor och hjälper varandra.',
    [['En musiker glömmer sin flöjt hemma och missar konserten.','Var var flöjten egentligen? Och hur gick det klockan åtta?'],['En kvinna köper nya dansskor före en viktig danskurs.','Köper kvinnan skorna? I vems väska låg de?']],
    ['Vem, var och vilket problem? Börja med problemet.','Titeln är en ledtråd: hur många gröna ryggsäckar finns det?'],
    'Ryggsäckarna är likadana och hamnar hos fel person. Julián och kvinnan byter tillbaka i tid.', FLAUTA),
  E('¿Cómo encontró Julián a la mujer?', 'Llamó por teléfono.',
    [['Preguntó en la estación.','Vad gjorde Julián direkt när ryggsäcken var öppen?'],['La vio en el concierto.','Det var på slutet. Hade de redan träffats då?']],
    ['Vad betyder frågeordet ”cómo”?','Vad låg i ryggsäcken, förutom skorna? Hur hjälpte det Julián?'],
    'Frågan är: Hur hittade Julián kvinnan? I skrivboken stod ett telefonnummer, och Julián ringde direkt.', { ...FLAUTA, ...FRAGA }),
  V('Vad betyder ”el escenario” i berättelsen?', 'scenen',
    [['manuset','Ordet liknar ”scenario”. Men kan man gå ut på det med en flöjt?'],['utsikten','Vad tittar Julián på därifrån: naturen eller publiken?']],
    ['Vad ska Julián göra klockan åtta?','Från platsen ser man ”el público”, publiken. Var står man då?'],
    '”Salió al escenario con su flauta” = gick ut på scenen med sin flöjt. Orden runt omkring visar vad det betyder.', FLAUTA),
  V('Vem säger ”¡Suerte con el concierto!”?', 'kvinnan',
    [['Julián','Vem har en konsert? Skulle den personen önska sig själv lycka till?'],['någon i publiken','Var är personerna när repliken sägs? Har konserten börjat?']],
    ['Vad står det direkt efter repliken?','Ett tankstreck visar att någon talar. ”Dijo ella” och ”contestó él” berättar vem.'],
    'Efter repliken står det ”dijo ella”, sa kvinnan. Julián svarar: ”contestó él”.', FLAUTA),
  V('Vad betyder ”linterna” i den här texten?', 'ficklampa',
    [['strömbrytare','Den kan man inte bära med sig. Vad gjorde Aitana för att se trappan?'],['stearinljus','Det ger också ljus. Men står det något om eld, eller tryckte Aitana på en knapp?']],
    ['Vad hände med ljuset i huset?','Aitana trycker på en knapp, ”un botón”, och ser sedan trappan. Vad kan det vara?'],
    'Det blev mörkt, Aitana tryckte på en knapp och såg trappan. Då måste det vara en ficklampa. Man behöver inte kunna ordet innan.', ESP(null, 'Era de noche y se fue la luz en todo el edificio. Aitana sacó una linterna de la mochila y pulsó el botón. Entonces vio la escalera y bajó con cuidado.')),
  S('Skriv ordet som saknas. Det är motsatsen till ”el principio”, början.', 'final', ['el final','fin','el fin','desenlace','el desenlace'],
    [['finale','Du är nära! Vilken bokstav är för mycket?'],['último','Det betyder den sista. Här behövs ordet som betyder slutet. Vad börjar det på?'],['ultimo','Det betyder den sista. Här behövs ordet som betyder slutet. Vad börjar det på?'],['título','Titeln står överst. Vilken del kommer sist?'],['titulo','Titeln står överst. Vilken del kommer sist?']],
    ['Vilken del av berättelsen läser man sist?','Tänk på tidsordet som betyder ”till slut”. Samma ord, men utan ”al”, passar här.'],
    '”El final” är slutet. ”El principio” är början.', 'Vilken del av berättelsen vill personen inte avslöja? Ordet börjar på f.', ESP(null, 'No voy a contar el ___ de la historia, porque es una sorpresa.')),
  V('Vad kan man förstå om paketet?', 'Det kom till fel person.',
    [['Det var en present till berättaren.','Vilket namn stod på paketet?'],['Grannen hade redan öppnat det.','Öppnade någon paketet i berättelsen?']],
    ['Vilket namn stod på paketet, och var bor den personen?','Berättaren går uppför trappan till en annan dörr. Varför tror du?'],
    'På paketet stod grannens namn. Berättaren gick uppför trappan till grannen, alltså den som paketet var till.', HOR('El martes llegó un paquete a mi casa. Miré el nombre: no era mi nombre, era el nombre del vecino del tercer piso. Subí la escalera y llamé a su puerta. El vecino abrió y dijo: «¡Por fin!»')),
  L('Ordna händelserna så att det blir en berättelse.', ['Una mañana, Omar vio una hoja verde.','Omar plantó una semilla en una taza.','Hoy la planta es más alta que la ventana.','Durante dos semanas no pasó nada.'], 'BDAC',
    ['Vad måste någon göra innan en växt kan börja växa?','”Una semilla” är ett frö och ”una hoja” ett blad. Vilken mening handlar om väntan?'],
    'Omar planterar ett frö (B), inget händer på två veckor (D), ett blad syns (A), och i dag är växten högre än fönstret (C).', 'Vad kommer först, fröet eller bladet? Och vilken mening handlar om i dag?'),
  V('Du läser en berättelse och kan inte alla ord. Vilken plan hjälper dig att förstå helheten?', 'Svara på vem, var och vad som händer.',
    [['Slå upp varje nytt ord innan du läser vidare.','Det går. Men hur lång tid tar det att komma till slutet, och behövs varje ord?'],['Hoppa över alla stycken med ett ord du inte kan.','Vad händer om det viktigaste står just där?']],
    ['Behöver man förstå varje ord för att förstå vad som händer?','Tänk på frågeorden ”¿Quién? ¿Dónde? ¿Qué pasa?”.'],
    'Vem, var och vad som händer ger helheten. Sedan kan du gissa eller slå upp de ord som verkligen behövs.')
];

const E3 = [
  V('Varför lagar Remedios inte klockan den första dagen?', 'Det skulle störa fåglarna.',
    [['Verktygen räcker inte till.','Vad säger Remedios finns inne i klockan?'],['Borgmästaren har inte bråttom.','Vad säger borgmästaren först? Betyder ”hoy” senare eller i dag?']],
    ['Vad hittar Remedios uppe i tornet?','”Un nido” är ett bo. Vad kan hända med det om klockan börjar gå?'],
    'I klockan finns ett bo med fyra små fåglar. Remedios väntar tills fåglarna har flugit.', RELOJ),
  V('Hur förändras borgmästaren i berättelsen?', 'från otålig till tålmodig',
    [['från glad till arg','Vad säger borgmästaren efter att ha tittat på tornet? Låter det argt?'],['från rädd till modig','Finns det något farligt i berättelsen? Vad är det borgmästaren först inte vill göra?']],
    ['Vad säger borgmästaren först, och vad säger borgmästaren efter sucken?','”Hay que arreglarlo hoy” och ”Entonces esperamos”. Jämför de två replikerna.'],
    'Först måste klockan lagas samma dag. Sedan säger borgmästaren ”då väntar vi” och ringer själv i klockan varje timme.', RELOJ),
  V('Vad visar den sista meningen, ”Todos miraban al cielo”?', 'Fåglarna hade blivit viktiga för byn.',
    [['Klockan visade fel tid igen.','Började klockan gå? Var det därför ingen tittade på den?'],['Det skulle snart börja regna.','Står det något om vädret i texten? Vad hände på morgonen den dagen?']],
    ['Vad hade hänt på morgonen?','Tänk på vad alla väntade på i tre veckor. Var det bara klockan?'],
    'Alla hade väntat i tre veckor för fåglarnas skull. När de flög var de viktigare än klockan.', RELOJ),
  V('Vad kan man förstå om berättaren?', 'Berättaren hade tagit fel dag.',
    [['Berättaren kom för sent till festen.','Kusinen är i pyjamas. Har festen redan varit, eller har den inte börjat? Vad säger kusinen om dagen?'],['Berättaren var inte bjuden till festen.','Gäller kusinens förvåning gästen eller dagen?']],
    ['Vilken dag är det, och vilken dag är festen?','Lyssna på vad kusinen säger. ”Es mañana” betyder den är i morgon.'],
    'Det är fredag, och festen är på lördagen. Berättaren kom alltså en dag för tidigt.', HOR('Llegué a la fiesta con un regalo y una tarta. No había música y la casa estaba tranquila. Mi primo abrió la puerta en pijama. «¡Hoy es viernes!», dijo. «¡La fiesta es mañana!»')),
  E('Vilken sammanfattning har med det viktigaste?', 'Hilda perdió su cámara, pero un niño la encontró y se la dio.',
    [['Hilda fue al lago en autobús un domingo y comió un bocadillo.','Allt stämmer. Men vilket problem finns i berättelsen, och hur löser det sig?'],['Hilda compró una cámara nueva porque la otra estaba en el agua.','Läs slutet igen. Var fanns kameran, och köpte Hilda en ny?']],
    ['Vad är problemet, och hur löser det sig?','En sammanfattning behöver inte bussen eller smörgåsen. Vad skulle berättelsen inte klara sig utan?'],
    'Vem, problemet och slutet räcker: Hilda tappade sin kamera, ett barn hittade den och gav tillbaka den.', ESP('Un domingo en el lago', 'Un domingo, Hilda fue en autobús a un lago de Nicaragua. Comió un bocadillo y sacó muchas fotos. Por la tarde, su cámara no estaba en el bolso. Hilda buscó en la hierba y en el café. Entonces llegó un niño con algo en la mano. —¿Es suya? —preguntó—. Estaba debajo de un árbol.')),
  S('Svaret är ”en pijama”. Vilket frågeord saknas?', 'Cómo', ['y cómo'],
    [['cuándo','Då blir svaret ”el lunes”. Vad berättar ”en pijama”?'],['cuando','Då blir svaret ”el lunes”. Vad berättar ”en pijama”?'],['dónde','Det frågar efter en plats. Vad berättar ”en pijama”?'],['donde','Det frågar efter en plats. Vad berättar ”en pijama”?'],['quién','Då blir svaret ”Noa”. Vad berättar ”en pijama”?'],['quien','Då blir svaret ”Noa”. Vad berättar ”en pijama”?']],
    ['Berättar ”en pijama” vem, när, var eller på vilket sätt?','Frågeordet betyder hur och har fyra bokstäver.'],
    '”¿Cómo llegó Noa?” = hur kom Noa? ”¿Cuándo?” hade gett svaret ”el lunes” och ”¿Quién?” svaret ”Noa”.', 'Vilken upplysning i meningen svarar frågan på?', ESP(null, 'El lunes, Noa llegó al colegio en pijama.', '—¿___ llegó Noa al colegio?', '—En pijama.')),
  V('Vilket ord visar det som plötsligt händer, inte bakgrunden?', 'sonó',
    [['hacía','”Hacía frío” beskriver hur det var. Är det en händelse?'],['estaba','”Estaba vacía” beskriver hur gatan var. Är det en händelse?']],
    ['Vad står direkt efter ”de repente”?','Två av verben slutar på -ía och -aba. De målar upp bakgrunden. Vilket verb är kvar?'],
    '”De repente sonó un teléfono” = plötsligt ringde en telefon. ”Hacía” och ”estaba” beskriver hur det var runt omkring.', { ...ESP(null, 'Hacía frío y la calle estaba vacía. De repente sonó un teléfono.'), optLang:'es' }),
  N('Vilken mening hör inte till berättelsen?', 3,
    [[1,'Här får man veta vem, var och när. Behövs det?'],[2,'Här börjar problemet. Hur skulle berättelsen gå utan det?'],[4,'Här löser sig problemet. Vilken mening hänger inte ihop med de andra?']],
    ['Vad handlar berättelsen om?','Ta bort en mening i taget. Vilken kan försvinna utan att något saknas?'],
    'Mening 3 handlar om hur många som bor i Sevilla. Den har inget med cykeln, kedjan eller hjälpen att göra.', { ...ESPR('El lunes, Zoe fue al colegio en bicicleta.', 'En el camino, la cadena se rompió.', 'En Sevilla viven muchas personas.', 'Un compañero paró y arregló la cadena.'), ...NR }),
  V('Samma berättelse har två slut. Vad skiljer dem åt?', 'I A löses problemet, i B får man undra.',
    [['I A händer det i går, i B i framtiden.','Titta på verben ”abrió” och ”miró”. Är de i olika tid?'],['I A är Gael ensam, i B är någon annan med.','Nämns någon annan person i något av sluten?']],
    ['Vad får du veta om nyckeln i varje slut?','I ett av sluten får du veta vad som fanns i lådan. Får du veta det i det andra?'],
    'I slut A öppnar Gael lådan och hittar breven. I slut B slutar det med en fråga, och läsaren får själv fundera. Det kallas ett öppet slut.', ESP('La llave pequeña', 'Gael encontró una llave muy pequeña en un libro viejo.', 'Final A: Abrió una caja con la llave. Dentro había cartas de su abuelo.', 'Final B: Miró la llave mucho tiempo. ¿Qué puerta abría?'))
];

omrade({ arskurs:9, amne:'spanska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'spanska-ak9-lasa-en-berattelse', spar:1, uppgift:E1[3] },
    { del:'spanska-ak9-lasa-en-berattelse', spar:1, uppgift:E1[7] },
    { del:'spanska-ak9-lasa-en-berattelse', spar:2, uppgift:E2[4] },
    { del:'spanska-ak9-lasa-en-berattelse', spar:2, uppgift:E2[6] },
    { del:'spanska-ak9-lasa-en-berattelse', spar:3, uppgift:E3[4] },
    { del:'spanska-ak9-lasa-en-berattelse', spar:3, uppgift:E3[6] }
  ],
  delar:{
    'spanska-ak9-lasa-en-berattelse': {
      titel:'Spanska: Leer una historia',
      forklaring:[
        'Du behöver inte förstå varje ord för att förstå [[la historia]]. Börja med [[el título]] och leta sedan efter svar på frågorna ¿Quién? (vem), ¿Dónde? (var), ¿Qué pasa? (vad händer) och ¿Cómo termina? (hur slutar det).',
        'Ord du inte kan går ofta att gissa. Titta på orden runt omkring. Akta dig för ord som liknar svenska men betyder något annat: ”el éxito” betyder framgång, inte utgång.',
        'Berättelser står oftast i dåtid. Det som händer slutar ofta på -ó eller -aron: entró, entraron. Bakgrunden slutar ofta på -aba eller -ía: estaba, tenía. Du behöver bara känna igen formerna.',
        'Tidsord visar vägen: [[de repente]] (plötsligt), [[al día siguiente]], [[al final]]. Ett tankstreck, —, visar att någon talar: —Hola —dijo Marta.'
      ],
      exempel:{ titel:'Exempel: läs utan att kunna alla ord', steg:[
        'Texten: ”Una noche, Nora oyó un ruido en la cocina. Bajó la escalera sin luz. De repente, algo saltó de la cazuela. ¡Era su gato!”',
        '¿Quién? Nora. ¿Dónde? ”En la cocina”, i köket. ¿Qué pasa? Nora hör något, ”un ruido”, och går ner. ”Un ruido” måste vara ett ljud.',
        '¿Cómo termina? ”¡Era su gato!” Det var katten.',
        'Var satt katten? Kan du inte ”la cazuela” är det ingen fara. Du har förstått berättelsen ändå. (Det är en gryta.)'
      ] },
      ord:{
        'la historia':'berättelsen. Kan också betyda historien.',
        'el título':'titeln',
        'el final':'slutet',
        'de repente':'plötsligt',
        'al día siguiente':'nästa dag',
        'al final':'till slut',
        'buscar':'leta efter: buscó = letade efter',
        'encontrar':'hitta: encontró = hittade. Se encontraron = de träffades.',
        'volver':'komma tillbaka: volvió = kom tillbaka',
        'el alcalde':'borgmästaren'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ lang:'es',
        uppgift:'Skriv en kort berättelse på spanska, 6–8 meningar i dåtid. Något går fel men löser sig på slutet. Hitta på personerna och platsen.',
        checklista:['Berättelsen har 6–8 meningar.','Läsaren får veta vem det handlar om och var det händer.','Verben är i dåtid, till exempel llegó, llamó eller volvió.','Jag har minst ett tidsord: un día, de repente, al día siguiente eller al final.','Problemet löser sig på slutet.'],
        exempel:'Un día, Ariel subió al autobús equivocado.',
        modell:{
          1:'Un día, Ariel fue a casa de su tía en autobús. Subió al autobús equivocado. Llegó a un pueblo pequeño. Ariel llamó a su tía. Su tía llegó en coche. Al final, comieron en el pueblo.',
          2:'Un sábado, Ariel fue a Cusco en autobús para ver a su tía. Tenía sueño y cerró los ojos. De repente, el autobús paró en un pueblo pequeño. ¡No era Cusco! Ariel llamó a su tía y esperó en un café. Una hora después, su tía llegó en coche. Al final, visitaron el mercado del pueblo y compraron queso.',
          3:'Una tarde de agosto, Ariel subió a un autobús para ir a un concierto en Cusco. Hacía frío y había mucha niebla. De repente, el autobús paró delante de una granja. ¡Era el autobús equivocado!\n—¿Adónde vas? —preguntó la conductora.\nElla llamó a la tía de Ariel, y esperaron al lado de unas llamas. Al final, Ariel llegó tarde al concierto, pero con una foto de una llama muy simpática.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (spanska åk 9) === */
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
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar och tillägg för sifferfrågor */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const NR = { instr:'Skriv meningens nummer.' };

const TRANQUILO = ESP('Un sábado tranquilo',
  'El sábado no salí de casa. Por la mañana dormí hasta las once y desayuné despacio. Después dibujé un poco y escuché la radio.',
  'Por la tarde llamó mi amiga Yael. «¿Quieres ir al centro?», preguntó. Yo contesté: «Hoy no, gracias. Estoy cansado, pero hablamos mañana».',
  'Preparé una sopa con mi hermano y la comimos con pan. Por la noche leí veinte páginas de un libro.',
  'No hice nada especial, y fue un sábado muy bueno. El domingo Yael vino a mi casa y jugamos a las cartas.');
const ANDRES = ESP('El plan de Andrés',
  'Me llamo Andrés y vivo en Heredia, en Costa Rica. El domingo pasado mi familia y yo hicimos un plan: visitar un volcán.',
  'Salimos a las siete de la mañana. Primero compramos fruta en un mercado. Después subimos en coche por la montaña. Pero arriba había mucha niebla. ¡No vimos el volcán! Mi hermana sacó una foto de la niebla y todos nos reímos.',
  'Volvimos al pueblo y entramos en un café pequeño. Yo tomé un chocolate caliente. Por la tarde fuimos a casa de mis tíos y jugué al dominó con mi tía. Ella ganó todas las partidas.');

const F1 = [
  V('Vad gjorde personen på eftermiddagen?', 'ritade',
    [['lagade mat','Det gjorde personen också. Men när på dagen?'],['skrev','Vilket verb hör du efter ”por la tarde”? Betyder det rita eller skriva?']],
    ['Vad hör du efter ”por la tarde”?','Verbet är ”dibujar”. I dåtid för jag slutar det på -é.'],
    '”Por la tarde dibujé un rato” = på eftermiddagen ritade jag en stund. Maten lagades på förmiddagen.', HOR('El sábado por la mañana cociné con mi padre. Hicimos una sopa de verduras. Por la tarde dibujé un rato en mi habitación.')),
  E('Vilken form av ”escribir” passar i luckan?', 'escribí',
    [['escribo','Det är nutid, jag skriver. Vad betyder ”ayer”?'],['escribió','Det är dåtid, men vem gäller det: jag eller någon annan?']],
    ['När hände det? Titta på det första ordet.','Verb på -er och -ir får -í för jag i dåtid: comer – comí.'],
    '”Ayer escribí una carta” = i går skrev jag ett brev. ”Escribió” gäller någon annan.', ESP(null, 'Ayer yo ___ una carta a mi abuelo.')),
  S('Skriv rätt form av ”ir” (gå, åka) i dåtid.', 'fui', ['yo fui'],
    [['iba','Det är också dåtid, men beskriver något som brukade hända. Här hände det en gång. Vilken form börjar på f?'],['voy','Det är nutid, jag åker. Vad heter det när det redan har hänt?'],['fue','Det gäller någon annan. Vilken form hör till ”yo”?']],
    ['När åkte personen? Vem åkte?','”Ir” är oregelbundet och byter helt utseende i dåtid. Formen har tre bokstäver och börjar på f.'],
    '”Fui al museo” = jag gick till museet. Formerna är fui (jag), fuiste (du) och fue (någon annan).', 'Vilken oregelbunden form har ”ir” för jag i dåtid?', ESP(null, 'El domingo yo ___ al museo con mi tío.')),
  E('Vilket tidsord passar i luckan?', 'Ayer',
    [['Mañana','Det betyder i morgon. Har salladen redan blivit gjord?'],['El próximo sábado','Det betyder nästa lördag. Har det hänt än?']],
    ['Är verbet i nutid, dåtid eller framtid?','”Preparé” slutar på -é, alltså har det redan hänt.'],
    '”Preparé” är dåtid. Då behövs ett tidsord om något som har varit: ”ayer”, i går.', ESP(null, '___ preparé una ensalada para mi familia.')),
  V('Vem ringde till Irene?', 'någon annan än den som berättar',
    [['den som berättar, i går','Då skulle verbet sluta på -é. Vilken ändelse ser du?'],['den som berättar, just nu','Då skulle det stå ”llamo”. Var sitter betoningen här?']],
    ['Vilken ändelse har verbet?','Jämför ”llamé” (jag ringde) med ”llamó”.'],
    '”Llamó” = någon annan ringde. ”Llamé” = jag ringde. ”Llamo” = jag ringer. Accenten ändrar vem och när.', ESP(null, 'Llamó a Irene por teléfono.')),
  V('Varför följer berättaren inte med Yael på lördagen?', 'Berättaren är trött.',
    [['Berättaren är sjuk.','Vad betyder ”cansado”? Står det något om sjukdom?'],['Yael ringer för sent.','När ringer Yael, på eftermiddagen eller på natten? Vad svarar berättaren?']],
    ['Vad svarar berättaren i telefonen?','Leta efter ordet efter ”estoy”.'],
    '”Hoy no, gracias. Estoy cansado” = inte i dag, tack, jag är trött. En lugn dag hemma är också en helg att berätta om.', TRANQUILO),
  N('Vilken mening är inte i dåtid?', 2,
    [[1,'”Vi” kommer från ”ver”. Betyder det jag ser eller jag såg?'],[3,'”Hice” kommer från ”hacer”. Betyder det jag gör eller jag gjorde?']],
    ['Vilken form har verbet i varje mening?','”Vi” och ”hice” är oregelbundna. Vilket verb ser ut precis som i nutid?'],
    '”Leo” är nutid, jag läser. I dåtid heter det ”leí”. ”Vi” = jag såg och ”hice” = jag gjorde.', { ...ESPR('Ayer vi una serie en casa.', 'Los domingos leo un cómic.', 'El sábado hice pan.'), ...NR }),
  E('Vad svarar du på frågan?', 'Hice galletas con mi tía.',
    [['Hizo galletas con mi tía.','”Hizo” gäller någon annan. Vem frågar man om?'],['Hago galletas con mi tía.','Det är nutid. Vad frågar man om, det som har hänt eller det som händer?']],
    ['Vem gäller frågan, och vilken tid gäller den?','Frågan är ”vad gjorde du?”. Svaret behöver jag-formen i dåtid.'],
    '”¿Qué hiciste?” = vad gjorde du? Svaret börjar med ”hice”, jag gjorde.', ESP(null, '—¿Qué hiciste el sábado?', '—___')),
  V('Vad gjorde personen i helgen?', 'stannade hemma',
    [['träffade en kusin på stan','Hur pratade de två med varandra? Vad betyder ”llamé”?'],['gick till biblioteket','Personen läste, men lämnade personen huset? Vad betyder ”no salí”?']],
    ['Vad betyder ”salir”?','Personen säger ”no salí”. Var hände då allt det andra?'],
    '”No salí” = jag gick inte ut. Personen sov, läste och ringde sin kusin.', HOR('¿Mi fin de semana? No salí. Dormí mucho, leí un cómic y llamé a mi prima. Estuvo muy bien.'))
];

const F2 = [
  E('Hur skriver man ”jag spelade” av verbet ”jugar”?', 'jugué',
    [['jugé','Hur låter g före e? Vilken bokstav behövs emellan?'],['juegué','I nutid blir u till ue: juego. Händer det i dåtid också?']],
    ['Hur låter g i ”jugar”, och hur låter det i ”gente”?','För att g ska låta likadant före e behövs ett u emellan, som i ”guitarra” och ”Miguel”.'],
    '”Jugué”: u:et håller kvar g-ljudet före e. I de andra formerna behövs det inte: jugaste, jugó.'),
  S('Skriv rätt form av ”hacer” (göra) i dåtid.', 'hizo', ['ella hizo','mi hermana hizo'],
    [['hico','Du är nära! Hur låter c före o? Vilken bokstav ger rätt ljud?'],['hice','Det betyder jag gjorde. Vem är det som gör tårtan?'],['hació','”Hacer” är oregelbundet, så a:et byts ut. Mot vilken vokal?'],['hace','Det är nutid. När gjordes tårtan?']],
    ['Vem gjorde tårtan, och när?','Jag-formen är ”hice”. Slutet byts till -o, och då ändras också konsonanten så att ljudet blir detsamma.'],
    '”Hizo” = gjorde (någon annan). C blir z före o, så att ljudet är detsamma som i ”hice”.', 'Formen slutar på -o. Vilken konsonant behövs före o för att ljudet ska bli som i ”hice”?', ESP(null, 'El domingo mi hermana ___ una tarta de limón.')),
  V('Vad gjorde personen sist?', 'såg en film',
    [['städade sitt rum','Vilket tidsord står före ”recogí mi habitación”?'],['var på biblioteket','Vilket tidsord hör till biblioteket, ”después” eller ”por último”?']],
    ['Vilka tre tidsord hör du?','”Primero” är först, ”después” är sedan och ”por último” är till sist.'],
    '”Por último vi una película” = till sist såg jag en film.', HOR('El domingo hice tres cosas. Primero recogí mi habitación. Después fui a la biblioteca. Por último, vi una película en casa.')),
  V('Vad blev inte som Andrés familj hade tänkt?', 'De såg inte vulkanen.',
    [['De hittade inget café.','Var drack Andrés choklad?'],['De kom för sent till marknaden.','När åkte de hemifrån, och vad gjorde de på marknaden?']],
    ['Vad var planen för söndagen?','Vad händer efter ordet ”pero”? ”La niebla” är dimman.'],
    'Planen var att besöka en vulkan, men där uppe var det dimma: ”¡No vimos el volcán!” Dagen blev bra ändå.', ANDRES),
  E('Vilken form av ”comer” passar i luckan?', 'comió',
    [['comí','Det betyder jag åt. Vem handlar meningen om?'],['comer','Det är formen i ordboken. Vilken form visar vem det var och när?']],
    ['Vem är det som åt?','För verb på -er slutar jag-formen på -í. Vilken ändelse får någon annan?'],
    '”Nerea comió” = Nerea åt. Jag: comí. Du: comiste. Någon annan: comió.', ESP(null, 'Ayer Nerea ___ con su abuela en un restaurante.')),
  L('Ordna meningarna så att helgen blir begriplig.', ['Después lavé las verduras y preparé la comida.','Por último, lavamos los platos y vimos una serie.','Primero fui al mercado y compré verduras.','A las dos comimos todos juntos.'], 'CADB',
    ['Vad måste man göra innan man kan laga mat?','Leta efter ”primero”, ”después” och ”por último”. Var passar måltiden in?'],
    'Först marknaden (C), sedan matlagningen (A), måltiden (D) och till sist disken och en serie (B).', 'Vilket ord betyder först? Vad måste vara klart innan man kan äta?'),
  E('En kompis var bortrest i helgen. Du vill veta vart. Vad frågar du?', '¿Adónde fuiste?',
    [['¿Adónde vas?','Det betyder vart ska du. Har resan redan varit?'],['¿Qué hiciste?','Då får du veta vad kompisen gjorde. Vad är det du vill veta?']],
    ['Vill du veta vad, när eller vart?','”Adónde” betyder vart. Sedan behövs du-formen av ”ir” i dåtid.'],
    '”¿Adónde fuiste?” = vart åkte du? ”Fuiste” är du-formen av ”ir” i dåtid.'),
  S('Skriv rätt form av ”leer” (läsa) i dåtid.', 'leí', ['yo leí'],
    [['leo','Det är nutid, jag läser. Vilken ändelse får verb på -er för jag i dåtid?'],['leyó','Det gäller någon annan. Vilken form hör till ”yo”?'],['leé','Ändelsen -é passar till verb på -ar. Vilken ändelse får verb på -er?']],
    ['När läste personen, och vem är det?','Ta bort -er från ”leer” och lägg till ändelsen för jag i dåtid, samma som i ”comí”.'],
    '”Anoche leí” = i går kväll läste jag. Verb på -er och -ir får -í för jag.', 'Verbet slutar på -er. Vilken ändelse får det för jag i dåtid?', ESP(null, 'Anoche yo ___ tres capítulos de una novela.')),
  V('Vem spelade gitarr i lördags?', 'Ulises',
    [['den som berättar','Vad slutar ”toqué” på, och vad slutar ”tocó” på? Vilket instrument hör till vilket verb?'],['Ulises syster','Vad gjorde systern: spelade eller sjöng?']],
    ['Vilka tre personer gör något?','Verb som slutar på -ó gäller någon annan, verb på -é gäller den som berättar.'],
    '”Ulises tocó la guitarra” = Ulises spelade gitarr. ”Yo toqué el piano” = jag spelade piano. Systern sjöng.', HOR('El sábado fui a casa de Ulises. Ulises tocó la guitarra y yo toqué el piano. Su hermana cantó una canción. Fue muy divertido.'))
];

const F3 = [
  E('Tre elever har skrivit samma mening, men bara en har skrivit den helt rätt. Vilken?', 'Hice deporte y después jugué al tenis.',
    [['Hací deporte y después jugué al tenis.','Den andra halvan är rätt. Är ”hacer” ett regelbundet verb?'],['Hice deporte y después jugé al tenis.','Den första halvan är rätt. Hur ska g låta före e?']],
    ['Vilka två verb finns i meningen, och är de regelbundna?','Kontrollera ett verb i taget: först ”hacer”, sedan stavningen av ”jugar”.'],
    '”Hacer” blir ”hice” och ”jugar” blir ”jugué” med u, så att g-ljudet blir kvar.'),
  V('Verbet ”cocinamos” ser likadant ut i båda meningarna. Hur vet du vilken som är dåtid?', 'Tidsordet i B visar det.',
    [['Maten i B är en annan.','Ändras tiden om man byter ut maträtten?'],['Meningen B är kortare.','Säger längden på en mening något om när det hände?']],
    ['Vad betyder ”siempre” och ”anteayer”?','För verb på -ar är vi-formen likadan i nutid och dåtid. Vad mer i meningen kan hjälpa?'],
    '”Anteayer” betyder i förrgår, så B är dåtid. ”Siempre” = alltid visar en vana. Därför är tidsorden viktiga när du skriver.', ESP(null, 'A: Siempre cocinamos arroz los sábados.', 'B: Anteayer cocinamos arroz.')),
  S('Skriv verbet som saknas. Personen frågar vad Lucas gjorde.', 'hiciste', ['tú hiciste','hiciste tú'],
    [['hizo','Den formen gäller någon annan. Talar personen till Lucas eller om Lucas?'],['hice','Det betyder jag gjorde. Vem ska svara på frågan?'],['haces','Det är nutid. Vilken tid visar ”ayer”?'],['hicistes','Du är nära! I dåtid har du-formen inget -s på slutet. Hur blir det då?']],
    ['Talar man till Lucas eller om Lucas?','Du-formen i dåtid slutar på -iste, som i ”comiste”. Början är densamma som i ”hice”.'],
    '”¿Qué hiciste ayer?” = vad gjorde du i går? Hice, hiciste, hizo.', 'Vilken form av ”hacer” passar när man talar till en kompis om i går?', ESP(null, '—Lucas, ¿qué ___ ayer?', '—Fui al río con mi primo.')),
  V('Varför var söndagen bättre än lördagen?', 'Det var lugnt och utan plan.',
    [['Det var bättre väder på stranden då.','Var personen på stranden på söndagen? Vad gjorde personen då?'],['Det kom många gäster hem.','Hur hade personen kontakt med sina kusiner? Hör du ”por teléfono”?']],
    ['Vad gick fel på lördagen, och vad gjorde personen på söndagen?','Personen säger inte skälet rakt ut. Jämför de två dagarna.'],
    'På lördagen blåste det och personen åkte hem tidigt. På söndagen fanns inga planer: gitarr och ett samtal med kusinerna. Det var det personen tyckte bäst om.', HOR('El sábado fui a la playa, pero hizo mucho viento y volví pronto a casa. El domingo no hice planes. Toqué la guitarra y hablé con mis primos por teléfono. El domingo me gustó más.')),
  V('Vad har de två helgerna gemensamt?', 'Planen ändrades, men det blev bra.',
    [['Vädret förstörde hela dagen.','Hur känner sig Ona och Iker på slutet? Gällde vädret båda?'],['Båda var hemma hela helgen.','Vart gick Ona? Titta på ”fuimos”.']],
    ['Vad var planen från början i varje text?','Titta på vad som kommer efter ”pero” och på sista meningen i varje text.'],
    'Ona skulle bada men gick på museum. Iker skulle på bio men lagade mat hemma. Båda är nöjda på slutet.',
    { figure: ESP('Ona', 'El sábado mis amigas y yo hicimos un plan: nadar en el lago. Pero llovió toda la mañana. Entonces fuimos a un museo de trenes. Vimos trenes muy antiguos y compramos postales. ¡Me encantó!').figure + ESP('Iker', 'El sábado compré una entrada para el cine, pero perdí el autobús. Volví a casa y preparé pasta con mi abuelo. Él contó historias de su pueblo. Fue mejor que una película.').figure }),
  V('Ordet ”fue” finns två gånger. Vad betyder det?', 'Först ”var”, sedan ”gick”.',
    [['Först ”gick”, sedan ”var”.','Kan en match gå någonstans? Pröva orden i ordning.'],['”Var” båda gångerna.','Vad gör Lina efter matchen? Titta på ”a casa”.']],
    ['Vad handlar varje mening om: hur något var, eller vart någon gick?','”Ser” och ”ir” har samma former i dåtid. Efter det ena kommer ofta ”a”.'],
    '”El partido fue largo” = matchen var lång (ser). ”Lina fue a casa” = Lina gick hem (ir). Sammanhanget visar vilket verb det är.', ESP(null, 'El partido fue muy largo. Después, Lina fue a casa.')),
  E('Vilket ord binder ihop meningarna bäst?', 'Por eso',
    [['Porque','Det betyder därför att och kommer före ett skäl. Är filmen skälet till regnet?'],['Mientras que','Det ställer två saker mot varandra. Är filmen en motsats eller en följd?']],
    ['Vilken händelse är orsaken, och vilken är följden?','Regnet kom först. Du behöver ordet som betyder ”därför”.'],
    '”Por eso” = därför. Det visar att filmen är en följd av regnet. ”Porque” hade krävt skälet efter sig.', ESP(null, 'El domingo llovió todo el día. ___ vi una película en casa.')),
  N('I en av meningarna passar inte tidsordet ihop med verbet. Vilken?', 3,
    [[1,'”Anoche” betyder i går kväll. Är ”bailé” dåtid?'],[2,'”La semana pasada” är förra veckan. Är ”visitó” dåtid?']],
    ['Vilken tid visar tidsordet i varje mening?','Leta efter ett tidsord om framtiden. Vilket verb står det med?'],
    '”El próximo viernes” är nästa fredag, men ”fui” är dåtid. Det ska vara ”El viernes pasado fui …” eller ”El próximo viernes voy …”.', { ...ESPR('Anoche bailé con mis primas.', 'La semana pasada Aina visitó a su tío.', 'El próximo viernes fui a la piscina.'), ...NR }),
  E('En lärare frågar dig och dina kompisar. Vad svarar ni?', 'Fuimos al río.',
    [['Fueron al río.','Det gäller några andra. Vilken form betyder ”vi”?'],['Fuisteis al río.','Det betyder att ni åkte. Vem ska svaret handla om?']],
    ['Vem gäller frågan, och vem gäller svaret?','Vi-formen slutar på -mos.'],
    '”¿Adónde fuisteis?” = vart åkte ni? I Amerika säger man ”¿Adónde fueron ustedes?” Svaret är detsamma: ”Fuimos …”, vi åkte.', ESP(null, '—¿Adónde fuisteis el sábado?', '—___'))
];

omrade({ arskurs:9, amne:'spanska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'spanska-ak9-min-helg', spar:1, uppgift:F1[1] },
    { del:'spanska-ak9-min-helg', spar:1, uppgift:F1[3] },
    { del:'spanska-ak9-min-helg', spar:2, uppgift:F2[2] },
    { del:'spanska-ak9-min-helg', spar:2, uppgift:F2[4] },
    { del:'spanska-ak9-min-helg', spar:3, uppgift:F3[0] },
    { del:'spanska-ak9-min-helg', spar:3, uppgift:F3[7] }
  ],
  delar:{
    'spanska-ak9-min-helg': {
      titel:'Spanska: Mi fin de semana',
      forklaring:[
        'När något hände vid en tid som är slut, till exempel i går eller förra helgen, använder du dåtidsformen [[pretérito indefinido]]. Verb på -ar: nadar – nadé (jag), nadaste (du), nadó (någon annan). Verb på -er och -ir: beber – bebí, bebiste, bebió.',
        'Några vanliga verb är oregelbundna: ir – fui, fuiste, fue. Hacer – hice, hiciste, hizo. Ver – vi, viste, vio. Några byter stavning i jag-formen för att ljudet ska bli kvar: [[jugar]] – jugué, [[tocar]] – toqué.',
        'Accenten är viktig: ”nado” är jag simmar, men ”nadó” är att någon annan simmade.',
        'Tidsord gör berättelsen tydlig: [[ayer]], [[anoche]], [[primero]], [[después]] och [[por último]]. En helg behöver inte vara full av saker. Att vila går lika bra att berätta om, och du får alltid hitta på.'
      ],
      exempel:{ titel:'Exempel: ändra en mening till dåtid', steg:[
        'Nutid: ”Hoy nado y bebo un zumo.” Du vill berätta samma sak om i går.',
        'Byt tidsordet: hoy blir ayer.',
        '”Nadar” slutar på -ar, så jag-formen får -é: nadé. ”Beber” slutar på -er och får -í: bebí.',
        'Klart: ”Ayer nadé y bebí un zumo.”'
      ] },
      ord:{
        'pretérito indefinido':'dåtid för något som hände och är avslutat',
        'ayer':'i går',
        'anoche':'i går kväll, i natt',
        'primero':'först',
        'después':'sedan, efteråt',
        'por último':'till sist',
        'por eso':'därför',
        'jugar':'spela, leka: jugar al fútbol, jugar a las cartas',
        'tocar':'spela ett instrument: tocar el piano',
        'el fin de semana pasado':'förra helgen'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ lang:'es',
        uppgift:'Hitta på en person som gjorde något för första gången i helgen. Skriv i jag-form på spanska, 6–8 meningar i dåtid. Berätta vad personen gjorde och hur det gick.',
        checklista:['Texten har 6–8 meningar.','Verben är i dåtid.','Jag har med minst två av ”fui”, ”hice”, ”vi” och ”jugué”.','Jag har minst två tidsord, till exempel ”el sábado”, ”primero”, ”después” eller ”por último”.','Läsaren får veta vad som var nytt och hur det gick.'],
        exempel:'El sábado fui a un taller de cerámica por primera vez.',
        modell:{
          1:'El sábado fui a un taller de cerámica. Fue mi primera vez. Hice una taza. La taza salió muy fea. Después tomé un té con mi tía. Fue un día divertido.',
          2:'El sábado fui a un taller de cerámica con mi tía. Fue mi primera vez. Primero vi un vídeo corto. Después hice una taza azul, pero salió un poco rara. Mi tía hizo un plato perfecto. El domingo tomé un té con mi tía y hablamos del taller. Me gustó mucho.',
          3:'El domingo jugué al ajedrez por primera vez. Mi abuela me explicó las reglas y empezamos a las cinco. Primero perdí la reina y después perdí casi todo. Mi abuela ganó en diez minutos. Entonces hice un plan mejor y jugamos otra vez. Por último, vi un vídeo sobre ajedrez. No gané ninguna partida, pero fue una tarde estupenda.' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
