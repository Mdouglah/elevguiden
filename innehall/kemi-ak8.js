/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */
/* === OMRÅDE: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */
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
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

/* TF: som T, men eleven skriver en formel eller ett kemiskt tecken. Vanliga siffror och tecken godtas: MgBr2 och MgBr₂, Ba2+ och Ba²⁺ */
const PLATT = s => s.replace(/[₀-₉]/g, d => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d)).replace(/[⁰¹²³⁴-⁹]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)).replace(/⁺/g, '+').replace(/⁻/g, '-');
const TF = (instr, prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, [PLATT(answer), ...accept], fel.flatMap(f => [f, [PLATT(f[0]), f[1]]]), hints, solution, annars, { instr, ...mer });
/* Atomer ritas som cirklar med tecknet i. Atomer som sitter ihop nuddar varandra. */
const ATOM = ([t, x, y]) => `<circle cx="${x}" cy="${y}" r="12" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
const RAM = (x, y, w, h, namn, atomer) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + 8}" y="${y + 17}">${namn}</text>${atomer.map(([t, a, b]) => ATOM([t, x + a, y + b])).join('')}`;
const VATTEN = (x, y) => [['H', x - 21, y + 12], ['O', x, y], ['H', x + 21, y + 12]];
const FORE = { figure:`<svg viewBox="0 0 300 246" role="img" aria-label="Rutan Före: två par av cirklar med H och ett par av cirklar med O. Ruta A: en grupp med H, O och H som sitter ihop. Ruta B: två grupper med H, O och H som sitter ihop. Ruta C: två grupper med H, O och H som sitter ihop, och en ensam cirkel med O.">${
  RAM(2, 2, 296, 76, 'Före', [['H',66,44],['H',90,44],['H',136,44],['H',160,44],['O',212,44],['O',236,44]])}${
  RAM(2, 90, 92, 154, 'A', VATTEN(46, 70))}${RAM(104, 90, 92, 154, 'B', [...VATTEN(46, 48), ...VATTEN(46, 106)])}${
  RAM(206, 90, 92, 154, 'C', [...VATTEN(46, 40), ...VATTEN(46, 88), ['O',46,134]])}</svg>` };

/* ---------- Massan försvinner inte (kemi-ak8-massan-forsvinner-inte) ---------- */
const M1 = [
  N('Läraren häller ihop 60 g av en lösning och 45 g av en annan i en öppen bägare. Det bildas vita korn men ingen gas. Hur många gram väger blandningen efteråt?', 105,
    [[15,'Du har räknat ut skillnaden. Vad händer med atomerna från båda lösningarna?'],[60,'Var finns atomerna från den andra lösningen nu?'],[45,'Var finns atomerna från den första lösningen nu?']],
    ['Kommer något in i bägaren eller ut ur den under reaktionen?','Tänk på var atomerna i de två lösningarna finns efteråt.'],
    'Ingen gas går ut och inget kommer in. Alla atomer är kvar i bägaren. 60 g + 45 g = 105 g.'),
  V('Vilket av detta är ett slutet system?', 'En lysstav som lyser i sitt täta hölje',
    [['En öppen gryta där soppa kokar och ångar','Vad händer med ångan från soppan?'],['En lägereld där det brinner grova vedträn','Behöver elden något från luften? Vart tar röken vägen?']],
    ['Vad får inte hända i ett slutet system?','Fråga vid varje exempel: kan en gas komma in eller ut?'],
    'Lysstaven är helt tät. Där sker en kemisk reaktion utan att något kommer in eller ut. Grytan och elden är öppna system.'),
  N('En låga ger tre molekyler koldioxid. Det skrivs 3 CO₂. Hur många syreatomer finns det i 3 CO₂?', 6,
    [[2,'Så många finns i en molekyl. Hur många molekyler är det?'],[3,'Så många är molekylerna, och kolatomerna. Hur många syreatomer har varje molekyl?'],[5,'Ska talen läggas ihop, eller har varje molekyl lika många syreatomer?'],[9,'Så många är alla atomer tillsammans. Hur många av dem är syre?']],
    ['Vad räknar den stora siffran, och vad räknar den lilla?','Rita eller tänk dig de tre molekylerna var för sig. Räkna bara O.'],
    'Varje CO₂ har 2 syreatomer. 3 · 2 = 6 syreatomer.'),
  V('Läraren hettar upp en blank kopparplåt i luft. Den blir svart. Före vägde den 12,8 g och efter 13,6 g. Varför väger den mer?', 'Syreatomer från luften har fastnat.',
    [['Det har bildats nya kopparatomer i plåten.','Kan nya atomer bildas i en kemisk reaktion?'],['Värmen från lågan har massa och finns kvar.','Plåten vägs när den har svalnat. Vad är annorlunda med ytan?']],
    ['Är plåten ett öppet eller ett slutet system?','Den svarta ytan är ett nytt ämne. Vad kan det ha bildats av, förutom koppar?'],
    'Kopparn reagerar med syre och bildar svart kopparoxid. Syret kom in från luften. Det väger 13,6 g − 12,8 g = 0,8 g.'),
  N('Järn och svavel reagerar och bildar järnsulfid. Allt järn och allt svavel går åt. Det blev 22 g järnsulfid av 14 g järn. Hur många gram svavel gick åt?', 8,
    [[36,'Du har lagt ihop talen. Väger järnsulfiden mer eller mindre än järnet ensamt?'],[22,'Så mycket väger det färdiga ämnet. Hur mycket av det är järn?'],[14,'Så mycket väger järnet. Vad är resten av järnsulfiden?']],
    ['Vilka två ämnen finns atomerna i järnsulfiden från?','Massan före är lika stor som massan efter. Ställ upp: 14 g + ? = 22 g.'],
    'Massan före = massan efter. 22 g − 14 g = 8 g svavel.'),
  V('En bagare väger en deg före gräddningen: 900 g. Brödet väger 800 g när det är klart. Vart har det mesta av massan tagit vägen?', 'Ut i luften som vattenånga',
    [['Den har försvunnit i ugnsvärmen','Kan atomer försvinna när något blir varmt?'],['Den har blivit luft inne i brödet','Skulle vågen visa mindre om massan fanns kvar i brödet?']],
    ['Är en ugn ett öppet eller ett slutet system?','Vad finns det mycket av i en deg som kan bli gas när det blir varmt?'],
    'Vatten i degen blir vattenånga och lämnar brödet. Också lite koldioxid går ut. Atomerna finns kvar, men i luften.'),
  O('En klass ska undersöka om massan ändras när två lösningar reagerar. Ordna det de gör.', ['Läraren häller den ena lösningen i den andra.','Klassen väger båda bägarna med lösningarna i.','Klassen jämför de två resultaten.','Klassen väger båda bägarna igen, också den tomma.'], 'BADC',
    ['Vad behöver man veta innan reaktionen startar?','En jämförelse kräver två mätningar. När görs de?'],
    'Först vägs allt (B). Sedan blandas lösningarna (A). Allt vägs igen, också bägaren som nu är tom (D). Sist jämförs resultaten (C).', 'Vilket måste vara mätt innan lösningarna blandas?'),
  V('Rutan Före visar vätgas och syrgas. De reagerar och bildar vatten. Vilken ruta visar atomerna efter reaktionen?', 'Ruta B',
    [['Ruta A','Räkna H i rutan Före och i ruta A. Är de lika många?'],['Ruta C','Räkna O i rutan Före och i ruta C. Är de lika många?']],
    ['Vad gäller för antalet atomer före och efter en reaktion?','Räkna en sort i taget. Börja med H och fortsätt med O.'],
    'Före finns 4 H och 2 O. I ruta B finns också 4 H och 2 O, i två vattenmolekyler. Formeln är 2 H₂ + O₂ → 2 H₂O.', FORE),
  V('Ett batteri med tätt hölje driver en ficklampa tills batteriet är slut. En noggrann våg används före och efter. Vad visar den?', 'Lika mycket, för atomerna är kvar i batteriet',
    [['Mindre, för ämnena i batteriet har förbrukats','Ämnena har blivit nya ämnen. Var finns deras atomer?'],['Mindre, för strömmen har tagit med sig massa ut ur batteriet','Lika många elektroner kommer in i batteriet som går ut. Har något lämnat det då?']],
    ['Kan några atomer lämna batteriet?','Höljet är tätt. Vad för slags system är batteriet?'],
    'I batteriet sker en kemisk reaktion. Ämnena blir andra ämnen, men inga atomer lämnar höljet. Därför är massan densamma.')
];

const M2 = [
  N('I en kalkugn hettas 50 kg kalksten upp. Den delas upp i bränd kalk och koldioxid. Det blir 28 kg bränd kalk. Hur många kilogram koldioxid bildas?', 22,
    [[78,'Du har lagt ihop talen. Vad är före och vad är efter i reaktionen?'],[28,'Så mycket är den brända kalken. Vad är resten av massan?'],[50,'Så mycket väger allt tillsammans. Hur mycket av det är bränd kalk?']],
    ['Vad ska ämnena efter reaktionen väga tillsammans?','Koldioxiden går ut i luften, men den har också massa.'],
    'Massan före är 50 kg. Efter ska det också vara 50 kg. 50 kg − 28 kg = 22 kg koldioxid.'),
  V('När magnesium brinner bildas magnesiumoxid, MgO. Vilken formel är balanserad?', '2 Mg + O₂ → 2 MgO',
    [['Mg + O₂ → MgO','Räkna syreatomerna på båda sidor om pilen. Är de lika många?'],['Mg + O₂ → 2 MgO','Räkna magnesiumatomerna på båda sidor om pilen. Är de lika många?'],['2 Mg + O₂ → MgO','Hur många atomer finns till vänster? Hur många finns till höger?']],
    ['Vad ska vara lika på båda sidor om pilen?','Räkna först Mg till vänster och höger. Räkna sedan O.'],
    'I 2 Mg + O₂ → 2 MgO finns 2 Mg och 2 O på båda sidor. I de andra formlerna är någon sort olika många.'),
  N('Kvävgas och vätgas bildar ammoniak. Vilket tal ska stå på strecket för att formeln ska bli balanserad?\n\nN₂ + 3 H₂ → ___ NH₃', 2,
    [[1,'Hur många kväveatomer finns till vänster? Räcker det med en ammoniakmolekyl?'],[3,'Räkna kväveatomerna till höger då. Är de lika många som till vänster?'],[6,'Så många är väteatomerna till vänster. Hur många molekyler ammoniak räcker de till?'],[4,'Hur många kväveatomer blir det till höger då?']],
    ['Hur många kväveatomer finns det till vänster?','Varje ammoniakmolekyl har en kväveatom. Kontrollera sedan att vätet också stämmer.'],
    'Till vänster finns 2 N och 6 H. Med 2 NH₃ finns också 2 N och 2 · 3 = 6 H till höger.'),
  V('Läraren rör ihop 500 g gipspulver och 300 g vatten i en form med tätt lock. Efter en stund är allt hårt, och inget vatten syns. Hur mycket väger innehållet nu?', '800 g, för vattnet sitter i gipset',
    [['500 g, för vattnet har reagerat bort','Vad händer med vattnets atomer när vattnet reagerar?'],['Mer än 800 g, för hårda ämnen väger mer','Har några nya atomer kommit in genom locket?']],
    ['Kan något komma in i formen eller ut ur den?','Att vattnet inte syns betyder inte att dess atomer är borta. Var kan de finnas?'],
    'Gipset binder vattnet i en kemisk reaktion. Formen är ett slutet system. 500 g + 300 g = 800 g.'),
  V('Tre reaktioner sker i var sin öppen bägare. I vilken har något från luften troligen reagerat med ämnet i bägaren?', 'Bägare C',
    [['Bägare A','Har massan ändrats i A? Vad säger det?'],['Bägare B','Massan har minskat i B. Har något kommit in eller gått ut?']],
    ['Vad händer med vågens siffra när atomer kommer in från luften?','Jämför före och efter för varje bägare. Åt vilket håll har massan ändrats?'],
    'I C har massan ökat med 1,2 g. Atomer måste ha kommit in, till exempel syre från luften. I B har en gas troligen gått ut.',
    TABELL('Innehållets massa', ['Bägare','Före','Efter'], [['A','50,0 g','50,0 g'],['B','50,0 g','48,7 g'],['C','50,0 g','51,2 g']])),
  V('I en öppen kompost låg 200 kg löv och matrester. Ett halvår senare väger innehållet 90 kg. Inget har tagits bort. Vad har hänt med resten?', 'Det har gått ut i luften som gaser.',
    [['Det har ätits upp av bakterier och är borta.','Bakterierna använder maten. Vad händer med atomerna i den?'],['Det har packats ihop och tar mindre plats.','Packad jord tar mindre plats. Ändras massan för det?']],
    ['Är komposten ett öppet eller ett slutet system?','När bakterier och svampar bryter ner löv sker kemiska reaktioner. Vilka ämnen brukar bildas?'],
    'När löven bryts ner bildas mest koldioxid och vatten. Mycket av det går ut i luften som gas. Atomerna finns kvar, men inte i komposten.'),
  N('Läraren hettar upp 23,2 g silveroxid i ett öppet provrör. Den delas upp i silver och syrgas. Kvar i röret finns 21,6 g rent silver. Hur många gram syrgas har gått ut?', 1.6,
    [[44.8,'Du har lagt ihop talen. Var silvret med redan från början?'],[2.4,'Ställ upp subtraktionen en gång till. Vad är 23,2 − 21,6?'],[21.6,'Så mycket är silvret. Vad är resten av silveroxiden?']],
    ['Vad väger silvret och syrgasen tillsammans?','Massan före är 23,2 g. En del av den är kvar i röret.'],
    'Massan före = massan efter. 23,2 g − 21,6 g = 1,6 g syrgas.'),
  T('I formeln 2 CO + O₂ → 2 CO₂ är det lika många atomer av varje sort på båda sidor om pilen. Vad kallas en sådan formel? Formeln är ___. (Ordet börjar på b.)', 'balanserad', ['balancerad','en balanserad formel','i balans','balanserat','balans'],
    [['bevarad','Massan är bevarad. Vad säger man om själva formeln när sidorna väger jämnt?'],['bra','Det finns ett ämnesord. Tänk på en våg där båda sidor väger lika. Vad är den?']],
    ['Vad säger man om en våg som väger lika på båda sidor?','Ordet är släkt med det man behöver för att gå på en smal bom.'],
    'Formeln är balanserad: 2 C och 4 O på båda sidor. Då visar den att inga atomer försvinner.', 'Vilket ord beskriver att två sidor väger jämnt?'),
  V('En liten växt växer i en helt förseglad glaskula med jord, vatten och luft. Kulan står i ljus och vägs med ett halvårs mellanrum. Vad har hänt med kulans massa?', 'Den är oförändrad, fast växten är större.',
    [['Den har ökat lika mycket som växten har växt.','Vad är växtens nya delar byggda av? Fanns det i kulan redan?'],['Den har minskat, för växten har använt upp vattnet.','Var finns atomerna i vattnet som växten har använt?']],
    ['Vad behöver växten för att växa, och varifrån kommer det i kulan?','Bara ljus och värme tar sig igenom glaset. Är det atomer?'],
    'Växten bygger sig av koldioxid och vatten som redan finns i kulan. Atomerna byter plats men lämnar inte glaset. Kulan är ett slutet system.')
];

const M3 = [
  N('7 g järn reagerar med precis 4 g svavel och bildar järnsulfid. En lärare värmer 21 g järn med 15 g svavel tills allt järn har reagerat. Hur många gram järnsulfid bildas?', 33,
    [[36,'Så mycket väger allt i röret. Kan allt svavel reagera?'],[12,'Så mycket svavel går åt. Vad väger järnsulfiden med järnet inräknat?'],[11,'Så mycket blir det av 7 g järn. Hur många gånger mer järn finns här?'],[25,'Hur mycket svavel går åt till 21 g järn?']],
    ['Hur mycket svavel går åt till 21 g järn?','21 g är tre gånger så mycket som 7 g. Jämför svavlet som går åt med svavlet som finns.'],
    'Till 21 g järn går det åt 3 · 4 g = 12 g svavel. Järnsulfiden väger 21 g + 12 g = 33 g. 3 g svavel blir över.'),
  N('Aluminium reagerar med syre och bildar aluminiumoxid. Vilket tal ska stå på strecket för att formeln ska bli balanserad?\n\n4 Al + ___ O₂ → 2 Al₂O₃', 3,
    [[6,'Så många är syreatomerna till höger. Hur många syreatomer finns i varje O₂?'],[2,'Räkna syreatomerna till höger. Räcker två syremolekyler?'],[1,'Räkna syreatomerna till höger. Hur många syremolekyler behövs?'],[5,'Den lilla trean ska räknas i båda enheterna av Al₂O₃. Hur många syreatomer blir det?']],
    ['Hur många syreatomer finns det till höger sammanlagt?','Räkna ut syreatomerna i 2 Al₂O₃. Varje syremolekyl har två atomer.'],
    'I 2 Al₂O₃ finns 2 · 3 = 6 syreatomer. Varje O₂ har 2, så det behövs 6 : 2 = 3 syremolekyler. Aluminium: 4 på båda sidor.'),
  V('Två lösningar i var sin bägare vägs med bägarna: 180,0 g. De blandas, och ett fast ämne bildas. Ingen gas syns. Sedan vägs bara bägaren med blandningen, och den tomma bägarens massa från före försöket läggs till: 179,6 g. Vad är den troligaste felkällan?', 'Några droppar blev kvar i den tömda bägaren.',
    [['Några atomer förbrukades när lösningarna reagerade.','Vad händer med atomerna i en kemisk reaktion?'],['Ett fast ämne väger mindre än samma atomer i en lösning.','Ändras en atoms massa när den hamnar i ett fast ämne?']],
    ['Har allt som vägdes före också vägts efter?','Följ vätskan från den ena bägaren till den andra. Kan något bli kvar på vägen?'],
    'Den tömda bägaren vägdes torr och ren, men efteråt sitter det droppar i den. De 0,4 g räknades aldrig med. Vägs båda bägarna efteråt försvinner felkällan.'),
  N('Under fotosyntesen tar en växt upp 88 g koldioxid och använder 36 g vatten. Det bildas 60 g druvsocker och dessutom syrgas. Hur många gram syrgas bildas?', 64,
    [[28,'Har du räknat med vattnet också?'],[124,'Så mycket är massan före. Hur mycket av den blev druvsocker?'],[184,'Vilka ämnen finns före reaktionen, och vilka finns efter?'],[24,'Har du räknat med koldioxiden också?']],
    ['Vilka ämnen finns före reaktionen, och vad väger de tillsammans?','Räkna ut massan före. Dra sedan bort det ämne du känner till efter reaktionen.'],
    'Före: 88 g + 36 g = 124 g. Efter ska det också vara 124 g. 124 g − 60 g = 64 g syrgas.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Fundera på vad som skiljer en gas från ingenting. Är gas gjord av atomer?'],['Mening 2','Vad händer med vågens siffra om en gas går ut?'],['Mening 4','Tänk på ett ämne som tar upp syre. Finns syret i luften före reaktionen?']],
    ['Vilken mening kan du motbevisa med ett exempel?','Pröva meningarna på saker från vardagen, till exempel ett batteri, en kokande gryta och en ballong full med luft.'],
    'I ett batteri med tätt hölje reagerar ämnen fast inget kommer in eller ut. Ett slutet system hindrar alltså inte reaktionen. Det gör att massan inte ändras.',
    RADER('En gas har massa.','I ett öppet system kan vågen visa mindre efter en reaktion.','I ett slutet system kan det inte ske någon kemisk reaktion.','I ett öppet system kan vågen visa mer efter en reaktion.')),
  V('100 ton kalksten bränns och blir 56 ton bränd kalk. All den brända kalken får sedan reagera med vatten och blir 74 ton släckt kalk. Hur mycket gas gick ut, och hur mycket vatten bands?', '44 ton gas och 18 ton vatten',
    [['26 ton gas och 18 ton vatten','Gasen går ut i det första steget. Vad vägde ämnet precis före och efter det steget?'],['44 ton gas och 74 ton vatten','Hur mycket av de 74 tonnen fanns redan före det andra steget?'],['56 ton gas och 18 ton vatten','Är 56 ton det som är kvar eller det som gick ut?']],
    ['Vilket av de två stegen är det gas som går ut i?','Ta ett steg i taget. Vad är massan före och efter just det steget?'],
    'Steg 1: 100 − 56 = 44 ton koldioxid går ut. Steg 2: 74 − 56 = 18 ton vatten binds. Massan bevaras i båda stegen.'),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med mätningen.', ['Det som saknas måste alltså ha lämnat skålen som gas.','Alltså saknas 3,2 g i skålen.','Pulvret i den öppna skålen vägde 40,0 g före upphettningen och 36,8 g efter.','Men atomer kan inte försvinna i en kemisk reaktion.'], 'CBDA',
    ['Vilken mening innehåller mätvärdena?','Vilken mening invänder mot tanken att massan bara är borta? Den kommer före slutsatsen.'],
    'Mätningen kommer först (C). Skillnaden räknas ut (B). Men atomer försvinner inte (D). Slutsatsen är att de har lämnat skålen (A).', 'Var räknas skillnaden ut, och vilken mening förklarar vart den tog vägen?'),
  V('En klass ska visa att massan bevaras, men de har bara öppna bägare. Vilken reaktion passar bäst?', 'Två lösningar som bildar ett fast ämne',
    [['En brustablett som löses upp i ett glas vatten','Vad händer med gasen i bubblorna i en öppen bägare?'],['Ett stearinljus som brinner i ett glas','Kommer något in i glaset eller ut ur det medan ljuset brinner?']],
    ['Vilket slags ämne kan smita ut ur en öppen bägare?','Leta efter en reaktion där ingen gas behövs och ingen gas bildas.'],
    'När två lösningar bildar ett fast ämne stannar alla atomer i bägaren, också om den är öppen. I de andra reaktionerna går gaser ut eller in.'),
  V('Amira läser formeln 2 H₂ + O₂ → 2 H₂O och säger: ”Tre molekyler blir två. Då måste massan bli mindre.” Vad har Amira missat?', 'Atomerna är lika många före och efter.',
    [['Vattenmolekylerna är fler än det står i formeln.','Vad räknar tvåan framför H₂O? Stämmer det med antalet atomer?'],['Syret kommer från luften och har därför ingen massa.','Är syre gjort av atomer? Vad betyder det för massan?']],
    ['Vad är det som ger ett ämne dess massa?','Räkna H och O på båda sidor om pilen i stället för att räkna molekylerna.'],
    'Till vänster finns 4 H och 2 O, och till höger också 4 H och 2 O. Atomerna sitter i färre men större molekyler. Massan är densamma.')
];

/* ---------- Joner och salter (kemi-ak8-joner-och-salter) ---------- */
/* SKAL: skalmodell med kärnans laddning och elektronerna i varje skal */
const SKAL = (karna, skal, namn) => ({ figure:`<svg viewBox="0 0 300 172" role="img" aria-label="Skalmodell. I kärnan står ${karna}+. Elektroner i skalen, inifrån och ut: ${skal.join(', ')}. ${namn}."><circle cx="90" cy="86" r="21" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="90" y="91" text-anchor="middle">${karna}+</text>${skal.map((n, i) => { const r = 48 + i * 30; return `<circle cx="90" cy="86" r="${r}" fill="none" stroke="currentColor" stroke-width="1"/>` + Array.from({ length:n }, (_, k) => { const v = 2 * Math.PI * k / n - Math.PI / 2; return `<circle cx="${(90 + r * Math.cos(v)).toFixed(1)}" cy="${(86 + r * Math.sin(v)).toFixed(1)}" r="5" fill="currentColor"/>`; }).join(''); }).join('')}<text x="186" y="62">${namn}</text><circle cx="191" cy="86" r="5" fill="currentColor"/><text x="203" y="91">= elektron</text><text x="186" y="118">${karna}+ = protoner</text></svg>` });
const JON = (x, y, r, t, mork) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${mork ? 'var(--n-terracotta-soft);fill-opacity:.35' : 'none'}" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
const LADA = { figure:`<svg viewBox="0 0 300 124" role="img" aria-label="En ruta med joner: tre strontiumjoner, Sr²⁺, och fyra fluoridjoner, F⁻."><rect x="2" y="2" width="296" height="120" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>${[70,150,230].map(x => JON(x, 34, 22, 'Sr²⁺', true)).join('')}${[45,115,185,255].map(x => JON(x, 90, 17, 'F⁻')).join('')}</svg>` };
const RAD = (x0, y, start) => [0,1,2,3,4,5].map(i => { const plus = (i + start) % 2 === 0; return JON(x0 + i * 28, y, 14, plus ? '+' : '−', plus); }).join('');
const SLAG = { figure:`<svg viewBox="0 0 300 206" role="img" aria-label="Två lager joner i en saltkristall. Före slaget ligger varje plusjon i det övre lagret mitt för en minusjon i det undre. Efter slaget har det övre lagret flyttats ett steg åt höger, så att plus ligger mitt för plus och minus mitt för minus."><text x="0" y="14">Före slaget</text>${RAD(60, 40, 0)}${RAD(60, 68, 1)}<text x="0" y="112">Efter slaget</text>${RAD(88, 142, 0)}${RAD(60, 170, 1)}<path d="M14 142 H36 M30 136 L36 142 L30 148" fill="none" stroke="currentColor" stroke-width="2"/></svg>` };

const J1 = [
  V('En kaliumatom lämnar sin yttersta elektron. Vad blir den?', 'En positiv jon',
    [['En negativ jon','Elektronen är negativ. Vad blir det mindre av när den är borta, plus eller minus?'],['En atom av ett annat ämne','Vad bestämmer vilket grundämne det är? Har det ändrats?']],
    ['Vilken laddning har en elektron?','Före var plus och minus lika många. Nu är en elektron borta. Vad finns det mest av?'],
    'Kalium har 19 protoner. När en elektron lämnar atomen finns 18 kvar. Då är det ett plus mer än minus: jonen skrivs K⁺.'),
  N('En jodatom har 53 protoner och 53 elektroner. Den tar upp en elektron och blir en jodidjon, I⁻. Hur många elektroner har jonen?', 54,
    [[52,'Har atomen lämnat eller tagit upp en elektron?'],[53,'Så många har atomen. Vad har hänt när den blivit en jon?'],[1,'Så många har kommit till. Hur många finns det sammanlagt?']],
    ['Vad betyder minustecknet i I⁻?','Börja med elektronerna som atomen har. Vad händer med antalet?'],
    '53 + 1 = 54 elektroner. Protonerna är fortfarande 53. Därför har jonen ett minus mer än plus.'),
  V('Modellen visar en jon av en metall. Räkna protonerna och elektronerna. Vilken laddning har jonen?', '2+',
    [['2−','Vilka är flest, protonerna eller elektronerna?'],['12+','Så många är protonerna. Hur många av dem tas ut av elektroner?'],['10−','Så många är elektronerna. Finns det också något som är positivt?']],
    ['Hur många elektroner finns det i de två skalen tillsammans?','Varje elektron tar ut en proton. Hur många protoner blir över?'],
    'Det finns 12 protoner och 2 + 8 = 10 elektroner. 12 − 10 = 2 plus blir över. Laddningen är 2+.', SKAL(12, [2,8], 'Metalljon')),
  V('I många tandkrämer finns saltet natriumfluorid, NaF. Vilka partiklar är saltet byggt av?', 'Positiva och negativa joner',
    [['Molekyler med två atomer i varje','Finns det avgränsade par i en saltkristall, eller ett stort mönster?'],['Oladdade atomer av natrium och fluor','Vad händer med elektronerna när en metall och en icke-metall bildar ett salt?']],
    ['Vad är gemensamt för alla salter?','Natrium är en metall och fluor är en icke-metall. Vad händer med dem när saltet bildas?'],
    'Ett salt är byggt av joner i ett stort mönster. Natriumfluorid har Na⁺ och F⁻. Därför säger man inte att salter består av molekyler.'),
  TF('Skriv formeln. Vanliga siffror går bra.', 'Saltet kaliumbromid är byggt av jonerna K⁺ och Br⁻. Skriv formeln för saltet. Börja med metallen.', 'KBr', ['K+Br-','K⁺Br⁻','K1Br1'],
    [['BrK','Rätt joner. Vilken av dem är metallen?'],['KBr₂','Hur många minus behövs för att ta ut ett plus?'],['K₂Br','Hur många plus behövs för att ta ut ett minus?'],['KB','B är tecknet för bor. Hur skrivs brom?']],
    ['Hur många av varje jon behövs för att plus och minus ska bli lika många?','I formeln för ett salt skriver man inte ut laddningarna. Skriv bara tecknen.'],
    'Ett plus och ett minus tar ut varandra. Det behövs en av varje, så formeln är KBr.', 'Vilka tecken har jonerna, och hur många behövs av varje?'),
  V('Tabellen visar antalet protoner och elektroner i fyra partiklar. Vilken är en negativ jon?', 'Partikel B',
    [['Partikel A','Vilka är flest i A, protonerna eller elektronerna?'],['Partikel C','Hur många av varje finns i C? Har den någon laddning?'],['Partikel D','Hur många fler protoner än elektroner har D?']],
    ['Vilka är flest i en negativ jon, protonerna eller elektronerna?','Protoner är plus och elektroner är minus. Jämför de två talen på varje rad.'],
    'B har 16 protoner och 18 elektroner. Det är två minus mer än plus. A och D är positiva joner, och C är en atom utan laddning.',
    TABELL('Fyra partiklar', ['Partikel','Protoner','Elektroner'], [['A','19','18'],['B','16','18'],['C','12','12'],['D','30','28']])),
  V('Saltet kaliumjodid är hårt och håller ihop i kristaller. Vad håller ihop jonerna?', 'Plus och minus dras till varandra.',
    [['Jonerna är små magneter som sitter ihop.','Ett saltkorn fastnar inte på en magnet. Vad är det för kraft mellan joner?'],['Alla joner i saltet har samma laddning.','Vad händer mellan två partiklar med samma laddning?']],
    ['Vilka laddningar har jonerna i ett salt?','Tänk på hur K⁺ och I⁻ påverkar varandra.'],
    'Olika laddningar dras till varandra. Varje K⁺ har I⁻ runt sig åt alla håll, och tvärtom. Därför håller kristallen ihop.'),
  O('En modell visar hur saltet kaliumbromid bildas. Ordna det som händer.', ['Partiklarna dras till varandra och bildar ett salt.','En kaliumatom och en bromatom finns nära varandra. Båda är oladdade.','Nu finns det en partikel med plus och en med minus.','En elektron går från kalium till brom.'], 'BDCA',
    ['Vad är det som gör att en atom får laddning?','Partiklarna dras inte till varandra förrän de har olika laddning. Vad måste hända innan dess?'],
    'Atomerna är oladdade från början (B). Elektronen byter plats (D). Då får båda laddning (C), och de dras till varandra (A).', 'Vad måste hända innan partiklarna får laddning?'),
  N('Metallen lantan bildar jonen La³⁺. Bromidjonen är Br⁻. Hur många bromidjoner behövs till varje lantanjon för att saltet ska bli oladdat?', 3,
    [[1,'Hur många minus ger en bromidjon? Räcker det till tre plus?'],[2,'Räkna minusen. Hur många plus är kvar?'],[4,'Räkna minusen. Är de lika många som plusen?']],
    ['Hur många plus har lantanjonen?','Varje bromidjon tar ut ett plus. Fortsätt tills summan är noll.'],
    'La³⁺ har 3 plus. Varje Br⁻ har 1 minus. Det behövs 3 bromidjoner, och formeln är LaBr₃.')
];

const J2 = [
  TF('Skriv formeln. Vanliga siffror går bra.', 'I Döda havet finns mycket magnesiumjoner, Mg²⁺, och bromidjoner, Br⁻. De kan bilda saltet magnesiumbromid. Skriv formeln.', 'MgBr₂', ['Mg1Br2','Mg(Br)2','Mg(Br)₂'],
    [['MgBr','Räkna plus och minus. Är de lika många?'],['Mg₂Br','Vilken jon behövs det två av för att laddningarna ska ta ut varandra?'],['Br₂Mg','Rätt antal av varje. Vilken jon skrivs först, den positiva eller den negativa?'],['2MgBr','Var står siffran som räknar en viss jon i formeln?'],['Mg₂Br₂','Räkna plus och minus. Är summan noll?']],
    ['Hur många plus har Mg²⁺, och hur många minus har Br⁻?','Ta en magnesiumjon. Lägg till bromidjoner tills summan är noll. Siffran skrivs efter tecknet den räknar.'],
    'En Mg²⁺ behöver två Br⁻: 2 plus och 2 minus. Formeln är MgBr₂.', 'Vilka joner behövs, och hur många av varje?'),
  TF('Skriv tecknet och laddningen, till exempel K+ eller S2-.', 'En bariumjon har 56 protoner och 54 elektroner. Barium har tecknet Ba. Skriv jonen med laddning.', 'Ba²⁺', ['Ba+2','Ba⁺²','Ba++','Ba⁺⁺','Ba 2+','Ba^2+','Ba(2+)'],
    [['Ba','Så skrivs atomen. Hur visar man att den har laddning?'],['Ba²⁻','Vilka är flest, protonerna eller elektronerna?'],['Ba⁺','Hur många fler är protonerna än elektronerna?'],['Ba₂','En låg siffra räknar atomer. Hur skriver man en laddning?']],
    ['Vilka finns det flest av, protoner eller elektroner?','Räkna ut skillnaden mellan antalen. Skriv den efter tecknet, tillsammans med plus eller minus.'],
    '56 − 54 = 2. Protonerna är två fler, så laddningen är 2+. Jonen skrivs Ba²⁺.', 'Hur stor är skillnaden mellan protoner och elektroner, och åt vilket håll?'),
  V('Läraren mäter hur bra två sorters vatten leder ström. Mineralvatten leder bättre än vatten där alla lösta ämnen har tagits bort. Varför?', 'Där finns joner som kan röra sig.',
    [['Där finns atomer av fasta metaller i små korn.','Mineralerna är lösta. I vilken form är natrium och kalcium då?'],['Vattenmolekylerna får själva laddning av mineralerna.','Vattenmolekylerna är oladdade i båda glasen. Vad mer finns i mineralvattnet?']],
    ['Vad behöver finnas i en vätska för att den ska leda ström?','Mineraler i vatten är lösta salter. Vad händer med ett salt som löser sig?'],
    'Lösta salter ger fria joner, till exempel Na⁺ och Ca²⁺. De har laddning och kan röra sig, så strömmen kan gå genom vattnet.'),
  N('Rutan visar joner som ska bilda saltet strontiumfluorid. Några fluoridjoner saknas. Hur många fluoridjoner till behövs för att allt ska bli oladdat?', 2,
    [[6,'Så många behövs sammanlagt. Hur många finns redan i rutan?'],[4,'Så många finns redan. Räkna plusen. Hur många minus behövs?'],[1,'Räkna plusen en gång till. Varje strontiumjon har mer än ett plus. Hur många blir det?'],[3,'Räkna plus och minus i rutan. Hur stor är skillnaden?']],
    ['Hur många plus finns det sammanlagt i rutan?','Räkna plusen och minusen var för sig. Skillnaden visar vad som saknas.'],
    'Tre Sr²⁺ har 3 · 2 = 6 plus. Fyra F⁻ har 4 minus. Det saknas 6 − 4 = 2 fluoridjoner.', LADA),
  V('Hiba säger: ”Aluminiumjonen Al³⁺ är positiv för att atomen har fått tre protoner.” Vad stämmer i stället?', 'Atomen har lämnat tre elektroner.',
    [['Atomen har tagit upp tre elektroner.','Vilken laddning har elektroner? Vad händer med laddningen om de blir fler?'],['Atomen har lämnat tre protoner.','Protonerna sitter i kärnan. Vad skulle hända med grundämnet om de ändrades?']],
    ['Vilka partiklar kan en atom lämna eller ta upp när den blir en jon?','Tänk på var i atomen partiklarna sitter: i kärnan eller längst ut.'],
    'Antalet protoner ändras inte i en kemisk reaktion. Aluminium lämnar tre elektroner. Då finns 13 protoner och 10 elektroner.'),
  V('En bromatom har sju elektroner i sitt yttersta skal. Där får åtta elektroner plats. Varför bildar brom gärna jonen Br⁻?', 'Med en elektron till blir skalet fullt.',
    [['Med en elektron färre blir skalet tomt.','Hur många elektroner måste bort för att skalet ska bli tomt?'],['Med en proton till blir kärnan starkare.','Är det protoner eller elektroner som en atom kan ta upp när den blir en jon?']],
    ['Hur många platser är lediga i skalet?','Vad kräver minst ändring: att lämna sju elektroner eller att fylla det som saknas?'],
    'Det saknas bara en elektron. När brom tar upp den blir det yttersta skalet fullt, och jonen får laddningen 1−.'),
  V('Järn kan bilda jonen Fe³⁺. Vilken formel får oxiden av Fe³⁺ och O²⁻?', 'Fe₂O₃',
    [['FeO','Räkna plus och minus med en av varje. Blir summan noll?'],['Fe₃O₂','Räkna: tre Fe³⁺ och två O²⁻. Hur många plus och hur många minus blir det?'],['FeO₃','En Fe³⁺ har tre plus. Hur många minus ger tre O²⁻?']],
    ['Vilket är det minsta tal som går att dela jämnt med både 3 och 2?','Pröva varje förslag: räkna plusen, räkna minusen och jämför.'],
    'Två Fe³⁺ ger 6 plus. Tre O²⁻ ger 6 minus. Formeln är Fe₂O₃. Den sortens järnoxid finns i rost.'),
  N('Fyra zinkatomer blir zinkjoner, Zn²⁺. Hur många elektroner lämnar de sammanlagt?', 8,
    [[2,'Så många lämnar en atom. Hur många atomer är det?'],[4,'Så många är atomerna. Hur många elektroner lämnar var och en?'],[6,'Ska talen läggas ihop, eller lämnar varje atom lika många?']],
    ['Vad berättar 2+ om antalet elektroner som en zinkatom har lämnat?','Varje atom lämnar lika många elektroner. Räkna för alla fyra.'],
    'Varje zinkatom lämnar 2 elektroner. 4 · 2 = 8 elektroner.'),
  V('Saltet kaliumjodid, KI, löser sig i vatten. Vad händer med partiklarna i saltet?', 'K⁺ och I⁻ skiljs åt och sprids i vattnet.',
    [['KI-molekyler lossnar och sprids i vattnet.','Finns det molekyler i ett salt? Vad är det byggt av?'],['Jonerna blir oladdade atomer av kalium och jod i vattnet.','Vad skulle hända med elektronerna då? Får K⁺ tillbaka sin elektron?']],
    ['Vad är kaliumjodid byggt av innan det löser sig?','Vattenmolekylerna drar loss partiklarna från kristallen, en i taget. Ändras partiklarnas laddning?'],
    'Vattnet drar loss jonerna från kristallen. De behåller sin laddning och rör sig fritt i lösningen.')
];

const J3 = [
  TF('Skriv formeln. Vanliga siffror går bra.', 'En metall som vi kallar X bildar en oxid med formeln X₂O₃. Oxidjonen är O²⁻. Vilken formel får saltet av X och kloridjonen, Cl⁻, om X har samma laddning där?', 'XCl₃', ['X1Cl3'],
    [['X₂Cl₃','Räkna ut laddningen för en X-jon först. Hur många Cl⁻ behövs till den?'],['XCl₂','Räkna minusen i oxiden: tre O²⁻. Hur många plus får varje X då?'],['XCl','Vilken laddning har X-jonen? Hur många minus behövs?'],['XCl₆','Så många är minusen i oxiden. Hur många X delar på dem?'],['Cl₃X','Rätt antal av varje. Vilken jon skrivs först?']],
    ['Hur många minus finns det i oxiden?','Två X-joner ska tillsammans ta ut alla minus i oxiden. Vilken laddning har då var och en?'],
    'Tre O²⁻ ger 6 minus. Två X-joner delar på 6 plus, så jonen är X³⁺. Den behöver tre Cl⁻. Formeln är XCl₃.', 'Ta reda på laddningen hos X först. Vad säger oxidens formel?'),
  V('Trinatriumfosfat har formeln Na₃PO₄. Fosfatjonen, PO₄, är en grupp atomer med gemensam laddning. Natriumjonen är Na⁺. Vilken laddning har fosfatjonen?', '3−',
    [['4−','Fyran räknar syreatomer. Vad är det som visar hur stor laddningen är?'],['1−','Hur många natriumjoner finns i formeln? Vad blir summan av plusen?'],['3+','Natriumjonerna är positiva. Vad måste fosfatjonen vara för att ta ut dem?']],
    ['Vad ska summan av alla laddningar i ett salt bli?','Räkna plusen från natriumjonerna. Fosfatjonen ska ensam ta ut dem.'],
    'Tre Na⁺ ger 3 plus. Saltet är oladdat, så fosfatjonen har 3 minus: PO₄³⁻.'),
  V('Läraren har testat om tre okända ämnen leder ström. Ett är ett salt, ett är en metall och ett består av molekyler. Vilken förklaring passar till tabellen?', 'P är salt, Q molekyler, R metall',
    [['P är metall, Q salt, R molekyler','Hur leder en metall ström när den är fast?'],['P är molekyler, Q salt, R metall','Vad händer med ett salts joner när det smälter?'],['P är salt, Q metall, R molekyler','Kan oladdade molekyler leda ström när ämnet är fast?']],
    ['När kan jonerna i ett salt röra sig?','Leta först efter ämnet som leder ström redan när det är fast. Vilken sort gör det?'],
    'I en metall kan elektroner röra sig även i fast form: R. I ett salt sitter jonerna fast tills det smälter: P. Molekyler är oladdade: Q.',
    TABELL('Leder ämnet ström?', ['Ämne','Fast','Smält'], [['P','nej','ja'],['Q','nej','nej'],['R','ja','ja']])),
  V('Tabellen visar tre partiklar. Maja säger: ”Alla har tio elektroner, så de är samma ämne.” Vad har Maja missat?', 'Protonerna avgör vilket grundämne det är.',
    [['Elektronerna väger olika mycket i de tre partiklarna.','Är inte alla elektroner likadana? Vad skiljer raderna åt i tabellen?'],['Partiklar med laddning räknas inte som grundämnen.','En natriumjon är fortfarande natrium. Hur vet man det?']],
    ['Vad skiljer de tre partiklarna åt i tabellen?','Vilket tal ändras aldrig i en kemisk reaktion, inte ens när en atom blir en jon?'],
    'Antalet protoner bestämmer grundämnet: 9 är fluor, 10 är neon och 11 är natrium. Att F⁻ och Na⁺ har lika många elektroner som neon visar att deras yttersta skal är fullt.',
    TABELL('Tre partiklar', ['Partikel','Protoner','Elektroner'], [['F⁻','9','10'],['Ne','10','10'],['Na⁺','11','10']])),
  N('I ett prov av saltvatten finns 30 magnesiumjoner, Mg²⁺, för varje 20 natriumjoner, Na⁺. Den enda negativa jonen är Cl⁻. Hur många kloridjoner finns det då?', 80,
    [[50,'Så många är de positiva jonerna. Har alla samma laddning?'],[60,'Så många plus har magnesiumjonerna. Vilka fler plus finns det?'],[100,'Har natriumjonen laddningen 2+?'],[70,'Vilken av jonerna har två plus?']],
    ['Hur många plus finns det sammanlagt?','Räkna plusen från magnesium för sig och plusen från natrium för sig. En lösning är oladdad som helhet.'],
    'Magnesium: 30 · 2 = 60 plus. Natrium: 20 · 1 = 20 plus. Sammanlagt 80 plus, så det behövs 80 Cl⁻.'),
  V('En metall går att böja, men en saltkristall spricker om någon slår på den. Figuren visar två lager joner. Vad förklarar att kristallen spricker?', 'Lika laddningar stöter bort varandra.',
    [['Jonerna förlorar sin laddning av slaget.','Vilka tecken står i cirklarna efter slaget? Har de ändrats?'],['Olika laddningar stöter bort varandra.','Hur var det före slaget, när kristallen höll ihop?']],
    ['Vad ligger mitt för ett plus före slaget, och vad ligger där efter?','Jämför paren rakt över varandra i de två bilderna. Dras de till varandra eller inte?'],
    'När ett lager flyttas ett steg hamnar plus vid plus och minus vid minus. De stöter bort varandra, och lagren skiljs åt.', SLAG),
  V('Omar har skrivit formler för fyra salter. På vilken rad är formeln fel?', 'Litiumoxid',
    [['Kalciumjodid','Räkna: en Ca²⁺ och två I⁻. Blir summan noll?'],['Zinkoxid','Räkna: en Zn²⁺ och en O²⁻. Blir summan noll?'],['Aluminiumfluorid','Räkna: en Al³⁺ och tre F⁻. Blir summan noll?']],
    ['Vad ska summan av laddningarna bli i varje formel?','Siffran i formeln räknar jonen som står precis före. Multiplicera antalet med laddningen.'],
    'LiO₂ skulle ge 1 plus och 4 minus. Det behövs två Li⁺ till en O²⁻, så formeln ska vara Li₂O.',
    TABELL('Omars formler', ['Salt','Joner','Formel'], [['kalciumjodid','Ca²⁺, I⁻','CaI₂'],['litiumoxid','Li⁺, O²⁻','LiO₂'],['zinkoxid','Zn²⁺, O²⁻','ZnO'],['aluminiumfluorid','Al³⁺, F⁻','AlF₃']])),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med det som går att läsa i periodiska systemet.', ['När de två är borta har jonen laddningen 2+.','Därför har atomen två elektroner i sitt yttersta skal.','Till en sådan jon behövs två fluoridjoner, F⁻.','Magnesium står i grupp 2.','Saltet får alltså formeln MgF₂.'], 'DBACE',
    ['Vad berättar gruppen om en atom?','Vad syftar ”de två” och ”en sådan jon” på? De meningarna kan inte komma först.'],
    'Gruppen (D) visar antalet yttersta elektroner (B). När de lämnar atomen blir laddningen 2+ (A). Då behövs två F⁻ (C), och formeln följer (E).', 'Vilken mening förklarar vad ”de två” är för något?'),
  V('På en flaska vatten står det: ”Fullt av kalciumjoner och magnesiumjoner, helt utan negativa joner!” Varför kan det inte stämma?', 'En vätska är oladdad som helhet.',
    [['Kalcium och magnesium bildar negativa joner i vatten.','I vilken grupp står de två metallerna? Lämnar de eller tar de upp elektroner?'],['Joner kan inte finnas lösta i vatten som man dricker.','Vad händer med joner när ett salt löser sig?']],
    ['Vilken laddning har kalciumjoner och magnesiumjoner?','Vad skulle hela flaskans laddning bli om det bara fanns positiva joner?'],
    'Ca²⁺ och Mg²⁺ är positiva. Något måste ta ut deras laddning. I mineralvatten finns därför också negativa joner, till exempel klorid och sulfat.')
];

/* ---------- Kolföreningar och bränslen (kemi-ak8-kolforeningar) ---------- */
/* KEDJA: sex kolatomer med enkelbindningar, väteatomerna är inte utritade */
const KEDJA = { figure:`<svg viewBox="0 0 300 74" role="img" aria-label="Sex kolatomer, C, i en rak kedja. Mellan varje kolatom och nästa finns ett streck, en bindning. Väteatomerna är inte utritade."><text x="0" y="14">Väteatomerna är inte utritade.</text>${[0,1,2,3,4,5].map(i => `<circle cx="${30 + i * 48}" cy="48" r="14" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${30 + i * 48}" y="53" text-anchor="middle">C</text>${i < 5 ? `<line x1="${44 + i * 48}" y1="48" x2="${64 + i * 48}" y2="48" stroke="currentColor" stroke-width="2"/>` : ''}`).join('')}</svg>` };

const K1 = [
  V('Vilken av formlerna visar ett kolväte?', 'C₅H₁₂',
    [['CO₂','Vilka atomer får finnas i ett kolväte? Vilka finns här?'],['CH₃OH','Titta på alla bokstäver. Finns det någon atom här som inte är kol eller väte?'],['NH₃','Finns det någon kolatom här?']],
    ['Vilka två sorters atomer finns i ett kolväte?','Titta på bokstäverna i varje formel. Stryk dem som har någon annan sort.'],
    'Ett kolväte har bara kol och väte. C₅H₁₂ heter pentan. CH₃OH heter metanol och har också en syreatom.'),
  N('Kolväten i kedjor med bara enkelbindningar följer regeln CₙH₂ₙ₊₂. Heptan är en sådan kedja med 7 kolatomer. Hur många väteatomer har molekylen?', 16,
    [[14,'Du har räknat 2 · 7. Vad händer i kedjans två ändar?'],[9,'Du har lagt till 2. Vad ska du göra med 7 först?'],[18,'Pröva regeln igen: först gånger 2, sedan plus 2. Vad blir det?'],[28,'Varje kolatom har fyra bindningar. Går alla till väteatomer?']],
    ['Vad står n för i regeln?','Sätt in 7 i stället för n. Räkna gånger före plus.'],
    '2 · 7 + 2 = 14 + 2 = 16 väteatomer. Heptan har formeln C₇H₁₆.'),
  V('Flygfotogen består mest av kolväten. Vilka ämnen bildas när fotogen brinner och det finns gott om syre?', 'Koldioxid och vatten',
    [['Kolmonoxid och sot','När bildas de ämnena? Finns det gott om syre då?'],['Kol och väte','Så heter grundämnena i fotogenen. Vad reagerar de med när de brinner?'],['Syre och koldioxid','Används syre upp eller bildas det vid förbränning?']],
    ['Vilka två sorters atomer finns i kolvätena?','Båda sorterna reagerar med syre. Vad blir kolet, och vad blir vätet?'],
    'Kolet reagerar med syre och blir koldioxid, CO₂. Vätet reagerar med syre och blir vatten, H₂O.'),
  V('Glaset på en gammal fotogenlampa har blivit svart på insidan. Vad har troligen hänt?', 'Lågan har fått för lite syre.',
    [['Lågan har fått för mycket syre.','Vad händer med kolet när det finns gott om syre?'],['Glaset har börjat brinna av värmen.','Var kommer det svarta ämnet ifrån, glaset eller bränslet?']],
    ['Vad är det svarta ämnet gjort av?','Ämnet är en del av bränslet som inte blev koldioxid. Vad saknades?'],
    'Det svarta är sot, alltså kol som inte har reagerat färdigt. Det bildas när förbränningen är ofullständig.'),
  V('Några vänner är i en stuga med kamin. Kolmonoxidvarnaren piper, och två av dem har huvudvärk. Vad är rätt att göra?', 'Alla går ut direkt och ringer 112 utifrån.',
    [['Alla går till ett annat rum och stänger dörren dit.','Kan gasen ta sig till andra rum? Var är luften säkert ren?'],['Någon öppnar ett fönster, och sedan stannar alla kvar.','Vet man att luften är ofarlig inne i stugan då?'],['Alla letar först efter rök för att se om det brinner.','Syns kolmonoxid? Vad är viktigast just nu?']],
    ['Vad behöver kroppen snabbast när luften är farlig?','Huvudvärk kan vara ett tecken på förgiftning. Var finns frisk luft, och vem kan hjälpa till?'],
    'Kolmonoxid syns inte och luktar inte. Gå ut i friska luften direkt och ring 112. Gå inte in igen förrän räddningstjänsten säger att det är säkert.'),
  V('I en stuga med kamin finns både en brandvarnare och en kolmonoxidvarnare. Varför behövs den andra?', 'Kolmonoxid varken syns eller luktar.',
    [['Kolmonoxid luktar starkt av rök.','Hur skulle människor då märka gasen? Varför behövs en varnare?'],['Kolmonoxid finns alltid i lika stor mängd i luften.','När bildas gasen? Är det likadant hela tiden?']],
    ['Kan en människa märka gasen själv?','Brandvarnaren reagerar på rök. Vad händer om det finns gas men ingen rök?'],
    'Kolmonoxid är en giftig gas utan färg och lukt. Bara en varnare kan upptäcka den i tid. Därför är en sådan bra där man eldar.'),
  O('Fyra kolväten är kedjor med olika längd. Ordna dem från minst till störst molekyl.', ['Nonan, C₉H₂₀','Etan, C₂H₆','Pentan, C₅H₁₂','Propan, C₃H₈'], 'BDCA',
    ['Vilken siffra i formeln visar hur lång kedjan är?','Jämför de små siffrorna efter C.'],
    'Etan har 2 kolatomer (B), propan 3 (D), pentan 5 (C) och nonan 9 (A). Ju fler kolatomer, desto längre kedja.', 'Hur många kolatomer har var och en av molekylerna?'),
  T('Bensin, diesel och gasol består mest av ämnen med bara kol och väte. Vad kallas sådana ämnen med ett ord?', 'kolväten', ['kolväte','kol-väten','ett kolväte'],
    [['kolföreningar','Det stämmer, men socker är också en kolförening och har syre. Vilket ord är mer exakt?'],['kolförening','Det stämmer, men socker är också en kolförening och har syre. Vilket ord är mer exakt?'],['kolhydrater','I kolhydrater finns också syre. Vilka två grundämnen ska finnas i ordet?'],['bränslen','Det är vad de används till. Vad kallas de efter sina atomer?'],['fossila bränslen','Det berättar var de kommer ifrån. Vad kallas de efter sina atomer?']],
    ['Vilka två grundämnen finns i ämnena?','Ordet är sammansatt av namnen på de två grundämnena.'],
    'Ämnen med bara kol och väte kallas kolväten. De är en grupp bland alla kolföreningar.', 'Vilka två grundämnen finns i ämnena, och hur kan namnen bli ett ord?'),
  V('En familj på camping ska grilla, men det börjar ösregna. Vad är säkrast?', 'Att vänta med grillen tills det slutar regna',
    [['Att grilla i förtältet med dragkedjan öppen','Vilken gas kommer från glödande kol? Räcker en öppning för att den ska försvinna?'],['Att flytta in grillen när lågorna har slocknat','Glöder kolet fortfarande då? Vad bildas av glödande kol?']],
    ['Vad bildas när kol glöder och luften är instängd?','Pröva varje förslag: är grillen hela tiden ute i det fria?'],
    'Glödande kol ger kolmonoxid, också när det inte finns någon låga. Därför ska en grill alltid stå ute i det fria, aldrig i tält, husvagn eller hus.')
];

const K2 = [
  N('Figuren visar kolatomerna i hexan. Varje kolatom har fyra bindningar. De som inte går till en annan kolatom går till var sin väteatom. Hur många väteatomer har hexan?', 14,
    [[12,'Har du räknat med att atomerna i ändarna bara har en kolgranne?'],[24,'Så många är alla bindningar från kolatomerna. Går alla till väteatomer?'],[18,'En kolatom i mitten har två kolgrannar. Hur många bindningar har den kvar?'],[13,'Räkna båda ändarna. Hur många väteatomer har var och en?']],
    ['Hur många kolgrannar har en kolatom i mitten, och hur många har en i änden?','Räkna de lediga bindningarna för en atom i taget. Lägg ihop.'],
    'De två i ändarna har 3 väteatomer var: 6. De fyra i mitten har 2 var: 8. 6 + 8 = 14. Formeln är C₆H₁₄.', KEDJA),
  V('I en kamin glöder veden. Någon stryper lufttillförseln för tidigt. Vad ökar i röken?', 'Kolmonoxid och sot',
    [['Koldioxid och vattenånga','De bildas när allt kol och väte får nog med syre. Får de det här?'],['Syre och kväve','Syret tryter ju. Vad händer med kolet när syret inte räcker?']],
    ['Vad händer med mängden syre som når glöden?','Tänk på förbränning där en del av kolet inte får två syreatomer.'],
    'Med för lite syre blir förbränningen ofullständig. En del kol blir kolmonoxid och en del blir sot. Därför ska luften och spjället vara öppna så länge det glöder.'),
  N('Etan brinner med gott om syre. Vilket tal ska stå på strecket för att formeln ska bli balanserad?\n\n2 C₂H₆ + 7 O₂ → 4 CO₂ + ___ H₂O', 6,
    [[3,'Räcker det till väteatomerna i en eller i två etanmolekyler?'],[12,'Så många är väteatomerna. Hur många sitter i varje vattenmolekyl?'],[4,'Räkna väteatomerna till vänster. Hur många blir det till höger med ditt tal?'],[10,'Räkna väteatomerna till vänster. Hur många vattenmolekyler räcker de till?']],
    ['Hur många väteatomer finns det i 2 C₂H₆?','Varje vattenmolekyl tar hand om två väteatomer. Kontrollera sedan syret.'],
    'Till vänster finns 2 · 6 = 12 H, och de räcker till 12 : 2 = 6 H₂O. Kontroll av syre: 7 · 2 = 14 till vänster och 4 · 2 + 6 = 14 till höger.'),
  V('Tabellen visar kokpunkten för några kolväten med raka kedjor. Vilken kokpunkt har troligen pentan, som har 5 kolatomer?', 'Ungefär 36 °C',
    [['Ungefär −42 °C','Är pentans kedja längre eller kortare än butans?'],['Ungefär 98 °C','Är pentans kedja längre eller kortare än hexans?']],
    ['Vad händer med kokpunkten när kedjan blir längre?','Hitta raderna precis före och precis efter 5 kolatomer. Mellan vilka värden bör svaret ligga?'],
    'Ju längre kedja, desto högre kokpunkt. Pentan ligger mellan butan (0 °C) och hexan (69 °C). Därför passar bara 36 °C.',
    TABELL('Kokpunkt, ungefär', ['Ämne','C-atomer','Kokpunkt'], [['metan','1','−162 °C'],['butan','4','0 °C'],['hexan','6','69 °C'],['oktan','8','126 °C']])),
  V('En kommun byter bränsle i sina sopbilar, från diesel till biogas av matavfall. Vad är den viktigaste vinsten för klimatet?', 'Mindre kol tas upp ur berggrunden.',
    [['Bilarna slutar att släppa ut koldioxid.','Biogas är mest metan, CH₄. Vad blir kolet när den brinner?'],['Koldioxid från biogas håller inte kvar någon värme.','Koldioxid är samma ämne vilket bränsle den än kommer från. Vad är det som skiljer bränslena?']],
    ['Varifrån kommer kolet i diesel, och varifrån kommer kolet i matavfall?','Båda bränslena innehåller kol. Hur länge har kolet varit borta från luften i de två fallen?'],
    'Båda ger koldioxid när de brinner. Kolet i matavfallet togs nyss upp ur luften av växter. Kolet i diesel har legat i berggrunden i miljontals år och ökar mängden koldioxid i luften.'),
  V('Druvsocker har formeln C₆H₁₂O₆. Sara säger: ”Det är ett kolväte, för det innehåller kol och väte.” Vad har Sara missat?', 'Molekylen har också syreatomer.',
    [['Molekylen har för få väteatomer.','Handlar ordet kolväte om hur många atomer det är, eller om vilka sorter?'],['Molekylen kommer från växter.','Metan kan också komma från växter. Är det atomerna eller ursprunget som avgör?']],
    ['Vilka sorters atomer får finnas i ett kolväte?','Läs formeln bokstav för bokstav.'],
    'Ett kolväte har bara kol och väte. Druvsocker har också syre. Det är en kolförening men inget kolväte.'),
  V('En gasolspis brukar ha blå låga. En dag är lågan gul, och kastrullerna blir sotiga. En vuxen stänger av gasen och vädrar. Vad tyder lågan på?', 'Gasen får för lite luft.',
    [['Gasen brinner bättre än förut.','Vad är sotet gjort av? Har allt kol reagerat färdigt?'],['Gasen har bytts till vätgas.','Kan sot bildas av ett bränsle utan kol?']],
    ['Vad är sot, och när bildas det?','Jämför: vad blir kolet när syret räcker, och vad blir det när syret inte räcker?'],
    'Sot visar att förbränningen är ofullständig. Då kan även kolmonoxid bildas. Spisen ska inte användas förrän någon som kan gasol har kontrollerat den.'),
  T('När syret inte räcker bildas en giftig gas. Varje molekyl har en kolatom och en syreatom. Vad heter gasen?', 'kolmonoxid', ['koloxid','kolmonooxid','kolos','CO'],
    [['koldioxid','Vad betyder ”di”? Hur många syreatomer har koldioxid?'],['CO₂','Hur många syreatomer visar den lilla tvåan?'],['CO2','Hur många syreatomer visar tvåan?'],['sot','Sot är ett fast ämne av bara kol. Vad heter gasen?']],
    ['Hur skiljer sig molekylen från koldioxid?','Den första delen av namnet är ett grundämne. Mitt i finns ett litet ord för ”en”.'],
    'Gasen är kolmonoxid, CO. Den kallas också koloxid. ”Mono” betyder en och ”di” betyder två.', 'Vilka två grundämnen har molekylen, och hur många av varje?'),
  V('Tabellen visar tre bränslen. Vilket tillför luften kol som har varit borta från den längst?', 'Eldningsolja',
    [['Pellets','Hur länge sedan är det som träden tog upp kolet?'],['Biogas','Hur länge sedan är det som växterna tog upp kolet?']],
    ['Var fanns kolet innan det blev bränsle?','Alger och träd tar upp koldioxid ur luften. När hände det för vart och ett av bränslena?'],
    'Eldningsolja görs av råolja, som bildades av döda alger och små djur för miljontals år sedan. Kolet i pellets och matrester togs upp ur luften för mycket kortare tid sedan.',
    TABELL('Vad bränslet görs av', ['Bränsle','Råvara'], [['pellets','sågspån från träd som växt i ungefär 80 år'],['eldningsolja','råolja från döda alger och små djur'],['biogas','matrester från i fjol']]))
];

const K3 = [
  N('Ett kolväte är en kedja med bara enkelbindningar och följer regeln CₙH₂ₙ₊₂. Molekylen har 22 väteatomer. Hur många kolatomer har den?', 10,
    [[11,'Du har delat med 2. Vilka väteatomer ska räknas bort först?'],[12,'Ska de två atomerna i ändarna läggas till eller dras bort innan du delar?'],[46,'Så många väteatomer skulle 22 kolatomer ge. Vilket av talen känner du till?'],[20,'Du har dragit bort ändarnas två. Vad gäller för varje kolatom i kedjan?']],
    ['Vilket av talen i regeln känner du till, antalet C eller antalet H?','Räkna baklänges: ta först bort de två i ändarna. Dela sedan.'],
    '2 · n + 2 = 22, så 2 · n = 20 och n = 10. Ämnet heter dekan, C₁₀H₂₂.'),
  V('En av formlerna kan inte vara en kedja med bara enkelbindningar mellan kolatomerna. Vilken?', 'C₆H₁₂',
    [['C₁₁H₂₄','Räkna 2 · 11 + 2. Stämmer det med antalet väteatomer?'],['C₉H₂₀','Räkna 2 · 9 + 2. Stämmer det med antalet väteatomer?'],['C₁₂H₂₆','Räkna 2 · 12 + 2. Stämmer det med antalet väteatomer?']],
    ['Vilken regel gäller för kedjor med bara enkelbindningar?','Räkna ut hur många väteatomer varje kedja borde ha. Jämför med formeln.'],
    'Sex kolatomer skulle ge 2 · 6 + 2 = 14 väteatomer. Här finns bara 12, så molekylen måste vara byggd på ett annat sätt, till exempel med en dubbelbindning.'),
  N('Pentan brinner med gott om syre. Vilket tal ska stå på strecket för att formeln ska bli balanserad?\n\nC₅H₁₂ + ___ O₂ → 5 CO₂ + 6 H₂O', 8,
    [[16,'Så många är syreatomerna. Hur många finns i varje syremolekyl?'],[11,'Du har lagt ihop molekylerna till höger. Hur många syreatomer finns i dem?'],[5,'Då räcker syret till koldioxiden. Var finns det fler syreatomer till höger?'],[6,'Räkna syreatomerna i både koldioxiden och vattnet. Hur många blir det?']],
    ['Hur många syreatomer finns det till höger om pilen?','Räkna syret i 5 CO₂ och i 6 H₂O. Varje O₂ har två atomer.'],
    'Till höger finns 5 · 2 + 6 · 1 = 16 syreatomer. 16 : 2 = 8 syremolekyler.'),
  V('Biogas är mest metan. På biogasanläggningar letar personalen noga efter läckor. Varför är det viktigt för klimatet att gasen inte läcker ut?', 'Metan är en starkare växthusgas än koldioxid.',
    [['Metan från matavfall är ett fossilt bränsle.','När togs kolet i matavfallet upp ur luften?'],['Metan som läcker ut blir kvar i luften för alltid.','Kan ett ämne i luften reagera med syre och bli andra ämnen?']],
    ['Vad händer med metan när den brinner, och vad händer när den bara läcker ut?','Jämför hur mycket värme lika stora mängder av de två gaserna håller kvar nära jorden.'],
    'Samma mängd metan håller kvar mycket mer värme än koldioxid medan den finns i luften. Den bryts ner efter ungefär tio år, men läckor ska ändå tätas. När gasen brinner blir den koldioxid och vatten.'),
  V('I en stuga piper kolmonoxidvarnaren, men brandvarnaren är tyst. Liam säger: ”Det syns ingen rök, så det är falskt larm.” Vad har Liam missat?', 'Gasen kan finnas där utan rök som syns.',
    [['Brandvarnaren mäter också kolmonoxid, fast långsammare.','Vad reagerar en vanlig brandvarnare på?'],['Röken syns alltid först när gasen har försvunnit.','Hör rök och kolmonoxid alltid ihop? Tänk på glödande kol.']],
    ['Vad mäter de två varnarna?','Tänk på glöd utan lågor. Vad kan bildas där fast det knappt ryker?'],
    'Kolmonoxid är osynlig och luktfri. Glöd kan ge mycket gas nästan utan rök. Alla ska gå ut i friska luften direkt och ringa 112 utifrån.'),
  V('Vilken slutsats passar bäst till tabellen och texten?', 'Nya sätt att värma hus har minskat utsläppen mycket.',
    [['Alla utsläpp i Sverige har nästan försvunnit.','Vad gäller siffrorna? Finns det andra utsläpp än från uppvärmning av hus?'],['Husen behöver nästan ingen värme längre.','Vad står det i texten om vad som ersatte oljepannorna?']],
    ['Vad gäller siffrorna i tabellen för?','Läs vad som ersatte oljepannorna. Vad säger det om orsaken till ändringen?'],
    'Utsläppen från husens egna pannor minskade från 9,2 till 0,6 miljoner ton. Husen värms fortfarande, men på andra sätt. Siffrorna säger inget om bilar eller fabriker.',
    { figure: TEXT('Värme i svenska hus', 'Förr hade många hus en egen oljepanna. De flesta pannorna har bytts mot fjärrvärme, som till stor del görs av biobränslen, eller mot värmepumpar.').figure
      + TABELL('Utsläpp från husens egen uppvärmning', ['År','Miljoner ton'], [['1990','9,2'],['2024','0,6']]).figure }),
  O('Ordna händelserna från orsak till det som händer sist.', ['Alla går ut och ringer 112 utifrån.','En del av kolet får bara en syreatom per kolatom.','Luftintaget till en värmepanna har satts igen av löv.','Kolmonoxidvarnaren piper.','Bränslet i pannan får för lite syre.'], 'CEBDA',
    ['Vad är det allra första som går fel?','Varnaren piper först när gasen finns. Vad måste ha hänt med lågan innan dess?'],
    'Luftintaget sätts igen (C), och syret räcker inte (E). Då bildas kolmonoxid (B), varnaren piper (D) och alla går ut (A).', 'Vad måste ha hänt innan kolmonoxid kan bildas?'),
  V('När vätgas brinner bildas bara vatten: 2 H₂ + O₂ → 2 H₂O. I en reklam står det: ”Vätgas ger aldrig några utsläpp av koldioxid!” Vad behöver man veta för att kunna granska påståendet?', 'Hur vätgasen har tillverkats',
    [['Hur mycket vatten som bildas','Har mängden vatten något att göra med kolet i utsläppen?'],['Hur många kolatomer som finns i H₂','Vad visar formeln om vilka atomer som finns i vätgas?']],
    ['När kan ett bränsle ge utsläpp, förutom när det brinner?','Följ vätgasen bakåt, från lågan till fabriken. Vad kan ha använts där?'],
    'Själva lågan ger ingen koldioxid, eftersom vätgas saknar kol. Men mycket vätgas i världen görs av naturgas, och då bildas koldioxid. Görs den av vatten och fossilfri el blir utsläppen små.'),
  V('Ett värmeverk i ett annat land byter från stenkol till naturgas. Elias säger: ”Nu är problemet löst.” Vad visar tabellen och det du vet om bränslena?', 'Utsläppen minskar, men kolet är fortfarande fossilt.',
    [['Utsläppen är desamma, för båda bränslena är fossila.','Jämför talen för stenkol och naturgas. Är de lika?'],['Utsläppen ökar, för naturgas är en gas.','Vilket av bränslena har lägst tal i tabellen?']],
    ['Vad berättar tabellen, och vad berättar den inte?','Jämför först talen. Fundera sedan på var kolet i naturgas har legat.'],
    'Naturgas ger ungefär 0,20 kg koldioxid per kilowattimme i stället för 0,34. Det är mindre, men kolet har legat i berggrunden i miljontals år och tillförs luften.',
    TABELL('Koldioxid när bränslet brinner', ['Bränsle','kg per kWh'], [['stenkol','0,34'],['eldningsolja','0,27'],['naturgas','0,20']]))
];

/* ---------- Kolhydrater, proteiner och fetter (kemi-ak8-kolhydrater-proteiner-fetter) ---------- */
const Q1 = [
  V('Vad är aminosyror?', 'Byggstenar i proteiner',
    [['Byggstenar i stärkelse','Stärkelse är en kedja av likadana sockerdelar. Vilket ämne har många olika byggstenar?'],['Byggstenar i fett','I fett finns också något som slutar på -syror. Vad heter det?']],
    ['Vilket av ämnena byggs av 20 olika sorters byggstenar?','Skilj på aminosyror och fettsyror.'],
    'Proteiner är kedjor av aminosyror. Det finns 20 sorter.'),
  T('I kroppen finns proteiner som delar upp maten i små delar. Vad kallas sådana proteiner? (Ordet börjar på e.)', 'enzymer', ['enzym','enzymerna','ett enzym'],
    [['energi','Energi är något cellerna får ut av maten. Vad kallas de proteiner som gör själva jobbet?']],
    ['Vad finns i saliven som börjar dela upp brödet i munnen?','Varje sort passar till ett visst ämne, ungefär som en nyckel till ett lås.'],
    'De kallas enzymer. Varje sort passar till ett visst ämne.', 'Tänk på vad som finns i saliven och hjälper till med maten. Vad heter det?'),
  V('Ett långt godståg har bara likadana vagnar. Vilket ämne är byggt på ett liknande sätt?', 'Stärkelse',
    [['Protein','Är byggstenarna i ett protein likadana eller olika?'],['Fett','Är fett en lång rad av likadana delar?']],
    ['I vilket ämne är alla byggstenar av samma sort?','Tänk på vad kedjan i en potatis eller ett riskorn är gjord av.'],
    'Stärkelse är en lång kedja av likadana glukosdelar. Ett protein är mer som ett tåg med olika vagnar.'),
  V('En fettmolekyl har en liten del i mitten och tre långa kedjor. Vad är kedjorna?', 'Fettsyror',
    [['Aminosyror','De finns i proteiner. Vad kallas syrorna i fett?'],['Glukosdelar','De finns i stärkelse. Är fettets långa kedjor gjorda av socker?']],
    ['Vilket av orden hör ihop med fett?','Kedjorna består mest av kol och väte.'],
    'Vanligt fett har tre fettsyror som sitter på en liten molekyl, glycerol.'),
  V('Kroppen använder fett på flera sätt. Var i en cell finns det alltid fett?', 'I höljet runt cellen',
    [['Bara i cellens kärna','Vad är det som håller cellen avgränsad från vattnet runt om?'],['Ingenstans i cellen','Fett kan också vara byggnadsmaterial. Var behövs något som inte löser sig i vatten?']],
    ['Vilken del av cellen måste hålla vatten ute och inne?','Fett löser sig inte i vatten. Var är det användbart?'],
    'Cellens hölje, cellmembranet, är till stor del byggt av fett. Det skiljer cellens insida från utsidan.'),
  N('En kort bit av ett protein skrivs med en bokstav för varje aminosyra: A–G–G–K–A–S. Hur många olika sorters aminosyror finns i biten?', 4,
    [[6,'Så många är aminosyrorna sammanlagt. Hur många olika bokstäver finns det?'],[2,'Så många bokstäver kommer igen. Hur många olika finns det totalt?']],
    ['Ska du räkna alla bokstäver eller varje sort en gång?','Skriv upp en ny bokstav bara när du inte har sett den förut.'],
    'De olika bokstäverna är A, G, K och S. Det är 4 sorter, fast biten har 6 aminosyror.'),
  V('Vilket ämne från maten använder hjärnan mest för att få energi?', 'Glukos',
    [['Protein','Protein används främst till att bygga med. Vilket ämne är cellernas snabba energikälla?'],['Kväve','Kväve är ett grundämne som finns i proteiner. Vad blir stärkelse när den delas upp?']],
    ['Vad blir det av bröd och ris när de har brutits ner?','Det är en liten kolhydrat som följer med blodet.'],
    'Hjärnan använder främst glukos. Den får glukos hela tiden genom blodet.'),
  O('Kokt ris innehåller stärkelse. Ordna vad som händer med den.',
    ['Glukosen följer med blodet runt i kroppen.','Riset tuggas och sväljs.','Cellerna får energi ur glukosen.','Stärkelsen delas upp helt i glukos i tarmen.'], 'BDAC',
    ['Kan en lång kedja tas upp i blodet, eller måste den delas först?','Börja i munnen och sluta i cellerna.'],
    'Riset tuggas (B), stärkelsen delas upp i glukos (D), glukosen följer med blodet (A) och cellerna får energi (C).', 'Vad måste hända med stärkelsen innan något kan följa med blodet?'),
  V('Vilka grundämnen finns i både kolhydrater, proteiner och fetter?', 'Kol, väte och syre',
    [['Kol, kväve och järn','Kväve finns i ett av ämnena. Finns det i alla tre?'],['Bara kol och väte','Så är det i kolväten. Vad saknas här?']],
    ['Alla tre är kolföreningar. Vilka fler grundämnen är vanliga i dem?','Titta på formeln för glukos: C₆H₁₂O₆.'],
    'Alla tre innehåller kol, väte och syre. Proteiner innehåller också kväve.')
];
const Q2 = [
  V('Ull och fjädrar består mest av ämnet keratin. Keratin är långa kedjor av aminosyror. Vad är keratin?', 'Ett protein',
    [['Ett fett','Vilka byggstenar har fett?'],['En kolhydrat','Är byggstenarna i en kolhydrat aminosyror eller sockerdelar?']],
    ['Vilken upplysning i frågan handlar om byggstenarna?','Vilket av de tre ämnena byggs av aminosyror?'],
    'Kedjor av aminosyror är proteiner. Proteiner kan alltså vara både hårda fjädrar och mjuk ull.'),
  V('Ett labb har undersökt vilka grundämnen som finns i tre prov. Vilket prov kan vara ett protein?', 'Prov 2',
    [['Prov 1','De tre grundämnena finns i kolhydrater och fetter. Vad har proteiner dessutom?'],['Prov 3','Bara kol och väte finns i kolväten. Vad har alla aminosyror?']],
    ['Vilket grundämne finns i alla aminosyror men inte i stärkelse?','Leta efter provet som har något de andra inte har.'],
    'Alla aminosyror innehåller kväve. Bara prov 2 har kväve.', TABELL('Grundämnen i proven', ['Prov','Innehåller'], [['1','kol, väte, syre'],['2','kol, väte, syre, kväve'],['3','kol, väte']])),
  V('Cellulosa i gräs är långa kedjor av glukos. Människor kan inte dela upp cellulosa, men kor lever på gräs. Hur är det möjligt?', 'Mikroorganismer i kons mage har enzymer för cellulosa',
    [['Kons tänder maler cellulosan tills den har blivit glukos','Att mala gör bitarna mindre. Men delar det bindningarna mellan glukosdelarna?'],['Kons blod kan ta upp cellulosan utan att den delas','Kan långa kedjor tas upp i blodet?']],
    ['Vad behövs för att dela en bindning mellan två glukosdelar?','Kon får hjälp av något levande som finns i magen.'],
    'I kons mage lever mikroorganismer med enzymer som delar upp cellulosa. Människan saknar de enzymerna.'),
  N('En fettmolekyl består av en liten molekyl och tre fettsyror. 8 fettmolekyler delas upp helt. Hur många delar blir det sammanlagt?', 32,
    [[24,'Så många är fettsyrorna. Vad mer blir över från varje fettmolekyl?'],[11,'Du har lagt ihop. Hur många delar ger varje fettmolekyl?'],[8,'Så många är fettmolekylerna. Hur många delar blir var och en?']],
    ['Hur många delar ger en enda fettmolekyl?','Räkna både den lilla molekylen och fettsyrorna. Multiplicera sedan med antalet.'],
    'Varje fettmolekyl ger 1 + 3 = 4 delar. 8 · 4 = 32 delar.'),
  V('D-vitamin löser sig i fett men inte i vatten. Vad betyder det för kroppen?', 'Vitaminet tas upp bättre tillsammans med fett',
    [['Vitaminet omvandlas till fett när det har tagits upp','Att något löser sig, betyder det att det blir ett annat ämne?'],['Vitaminet tas upp bättre tillsammans med vatten','Vad står det om vatten i frågan?']],
    ['Vad händer med ett ämne som löser sig i ett annat?','Tänk på salt som löser sig i vatten och följer med vattnet. Vad kan D-vitaminet följa med?'],
    'Vitaminet löser sig i fettet och följer med när fettet tas upp. Det gäller också vitaminerna A, E och K.'),
  V('När ett ägg kokas blir vitan fast. Proteinkedjorna går inte av, men de vecklas ut och fastnar i varandra. Vad har ändrats hos proteinerna?', 'Deras form',
    [['Deras byggstenar','Gick kedjorna av? Byttes någon aminosyra ut?'],['Deras grundämnen','Kan kokning göra om ett grundämne till ett annat?']],
    ['Vad står det att kedjorna gör när ägget kokas?','Kedjorna är hela. Vad är då annorlunda?'],
    'Aminosyrorna och deras ordning är desamma. Det är formen som har ändrats, och därför blir vitan fast.'),
  T('Vad heter den lilla molekyl som de tre fettsyrorna sitter fast på i vanligt fett? (Ordet börjar på gly.)', 'glycerol', ['glycerolen','glycerin'],
    [['glykogen','Det är kroppens lager av glukos. Vilket ord hör ihop med fett?'],['glykos','Det liknar ett socker. Vilket ord hör ihop med fett?']],
    ['Vilket av kroppens ämnen är det frågan handlar om: kolhydrater, proteiner eller fetter?','Ämnet är en alkohol. Tänk på hur namnen etanol och metanol slutar.'],
    'Molekylen heter glycerol. Den kallas också glycerin.', 'Ämnet är en alkohol och hör ihop med fett. Vilken ändelse har alkoholer?'),
  O('Ordna från minst till störst.',
    ['en stärkelsekedja','en kolatom','en glukosmolekyl','ett riskorn'], 'BCAD',
    ['Vad är byggt av vad?','En glukosmolekyl innehåller 6 kolatomer. Vad är byggt av många glukosdelar?'],
    'En kolatom (B) är en del av glukosmolekylen (C). Många glukosdelar bildar en stärkelsekedja (A). I ett riskorn (D) finns enormt många kedjor.', 'Fråga vid varje par: Vilken av dem finns inuti den andra?'),
  V('I musklerna finns ett lager av glykogen, som är grenade kedjor av glukos. Vilket ämne i växter liknar glykogen mest?', 'Stärkelse',
    [['Växtprotein','Vilka byggstenar har proteiner? Vilka har glykogen?'],['Växtolja','Olja är fett. Är fett byggt av glukos?']],
    ['Vilken byggsten har glykogen?','Vilket ämne i växter är kedjor av samma byggsten och används som lager?'],
    'Både glykogen och stärkelse är kedjor av glukos, och båda är energilager. Glykogen finns hos djur och stärkelse hos växter.')
];
const Q3 = [
  V('Olivolja är flytande i rumstemperatur men blir grumlig och tjock i kylskåpet. Vad händer?', 'Molekylerna rör sig mindre och packas tätare',
    [['Molekylerna delas upp i mindre och hårdare bitar','Blir oljan flytande igen när den värms? Vad säger det om molekylerna?'],['Vattnet inuti oljan fryser och blir till is','Löser sig vatten i olja? Vad är det som stelnar?']],
    ['Vad gör kyla med molekylers rörelse?','Tänk på vad som skiljer fast från flytande.'],
    'I kylan rör sig molekylerna mindre. Då kan fettsyrorna lägga sig tätare intill varandra, och en del av oljan stelnar.'),
  N('Du har 3 sorters aminosyror och ska bygga kedjor med 2 platser. Samma sort får användas två gånger, och ordningen spelar roll. Hur många olika kedjor går att bygga?', 9,
    [[6,'Du har räknat 3 · 2, eller glömt kedjor med två likadana. Hur många val finns för varje plats?'],[5,'Du har lagt ihop. Hur många val finns för den andra platsen för varje val på den första?'],[3,'Så många val finns för en plats. Vad händer när det finns två?']],
    ['Hur många val finns för den första platsen, och hur många för den andra?','Kalla sorterna A, B och C. Skriv alla kedjor som börjar på A.'],
    'Det finns 3 val för varje plats: 3 · 3 = 9 kedjor. Med 20 sorter och hundratals platser blir antalet ofattbart stort.'),
  V('Enzymet laktas delar mjölksocker, som är en liten kolhydrat. Laktas kan inte dela stärkelse, fast det också är en kolhydrat. Varför?', 'Enzymet passar bara till en viss bindning',
    [['Enzymet räcker bara till en liten mängd','Skulle det hjälpa att ha mer av samma enzym?'],['Enzymet kan bara dela upp proteiner','Är mjölksocker ett protein?']],
    ['Är delarna i mjölksocker och stärkelse ihopsatta på samma sätt?','Tänk på ett lås och en nyckel.'],
    'Ett enzym har en form som passar till en viss bindning. Stärkelsens bindningar är andra än mjölksockrets, så där behövs ett annat enzym.'),
  V('Många spindlar äter upp sitt gamla nät. Nätet är av protein. Kort därefter spinner spindeln ett nytt. Vad händer på vägen?', 'Nätet delas i aminosyror som blir nytt protein',
    [['Nätet passerar helt och kommer ut som ny tråd','Kan hela proteinkedjor tas upp i kroppen?'],['Nätet delas i glukos som blir nytt protein','Vilka byggstenar har proteiner?']],
    ['Vad händer med protein i en matsmältning?','Tänk på byggklossar: Vad måste man göra med en gammal modell innan man bygger en ny?'],
    'Enzymer delar upp nätets protein i aminosyror. Spindeln sätter ihop dem till nya proteiner i den nya tråden.'),
  V('Flyttfåglar bygger upp ett lager av fett före en lång flygning. Varför passar fett bättre än stärkelse som lager för dem?', 'Fett ger mer energi per gram, så lagret väger mindre',
    [['Fett löser sig i vatten, så lagret är snabbare att använda','Vad händer när man blandar olja och vatten?'],['Fett är det enda ämnet som kan ge cellerna energi','Vad använder cellerna glukos till?']],
    ['Vad är viktigt för ett energilager som ska bäras i luften?','Jämför hur mycket energi man får ut av ett gram av varje ämne.'],
    'Ett gram fett ger ungefär dubbelt så mycket energi som ett gram stärkelse. Då blir lagret mindre att bära.'),
  V('Två glukosmolekyler, C₆H₁₂O₆, sätts ihop. Då bildas C₁₂H₂₂O₁₁ och en liten molekyl till. Vilken?', 'H₂O',
    [['CO₂','Räkna kolatomerna. Finns det någon över?'],['O₂','Räkna väteatomerna före och efter. Är de lika många?']],
    ['Hur många atomer av varje sort finns det i två glukosmolekyler?','Räkna ut 2 · C₆H₁₂O₆ och dra bort C₁₂H₂₂O₁₁. Vad blir kvar?'],
    'Före finns 12 C, 24 H och 12 O. I C₁₂H₂₂O₁₁ finns 12 C, 22 H och 11 O. Kvar blir 2 H och 1 O: en vattenmolekyl.'),
  V('Vilken av meningarna stämmer inte?', 'Glukos är en kedja av stärkelse.',
    [['Enzymer är en sorts proteiner.','Vilka byggstenar har enzymer? Stämmer det med proteiner?'],['Cellulosa är en kolhydrat.','Vilka byggstenar har cellulosa? Stämmer det med kolhydrater?']],
    ['Vad är byggsten och vad är kedja?','Pröva varje mening för sig. Kan du vända på någon så att den blir rätt?'],
    'Det är tvärtom: stärkelse är en kedja av glukos. De andra två meningarna stämmer.'),
  V('Jodlösning blir mörkt blå när den blandas med stärkelse. En klass testar en okänd, genomskinlig vätska. Lösningen är fortfarande gulbrun. Vilken slutsats är säkrast?', 'Vätskan saknar stärkelse',
    [['Vätskan saknar kolhydrater','Socker är också en kolhydrat. Blir jod blått av socker?'],['Vätskan innehåller protein','Säger testet något om protein?']],
    ['Vad är det testet visar?','Skilj på en sorts kolhydrat och alla kolhydrater.'],
    'Testet visar bara om det finns stärkelse. Vätskan kan fortfarande innehålla till exempel socker eller protein.'),
  T('En del fettsyror har en eller flera dubbelbindningar mellan kolatomer. Då finns det färre väteatomer än det skulle kunna finnas. Vad kallas en sådan fettsyra? (Ordet börjar på o.)', 'omättad', ['omättade','omättat','enkelomättad','fleromättad','en omättad fettsyra'],
    [['oljig','Olja har ofta många sådana fettsyror. Men vad kallas själva fettsyran?']],
    ['Vad heter motsatsen, när alla platser för väte är fyllda?','En fettsyra med bara enkelbindningar är mättad. Vad blir motsatsen?'],
    'Den kallas omättad. Dubbelbindningen gör oftast kedjan böjd, och därför är fett med många sådana fettsyror ofta flytande.', 'Fettsyror med bara enkelbindningar kallas mättade. Vad är motsatsen?')
];

omrade({ arskurs:'8', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak8-massan-forsvinner-inte', spar:1, uppgift:M1[4] },
    { del:'kemi-ak8-joner-och-salter', spar:1, uppgift:J1[0] },
    { del:'kemi-ak8-kolforeningar', spar:1, uppgift:K1[2] },
    { del:'kemi-ak8-kolhydrater-proteiner-fetter', spar:1, uppgift:Q1[3] },
    { del:'kemi-ak8-massan-forsvinner-inte', spar:2, uppgift:M2[1] },
    { del:'kemi-ak8-kolforeningar', spar:2, uppgift:K2[1] },
    { del:'kemi-ak8-kolhydrater-proteiner-fetter', spar:2, uppgift:Q2[1] },
    { del:'kemi-ak8-joner-och-salter', spar:3, uppgift:J3[3] }
  ],
  delar:{
'kemi-ak8-massan-forsvinner-inte': {
  titel:'Massan försvinner inte',
  forklaring:[
    'I en [[kemisk reaktion]] byter [[atomerna|atom]] plats och bildar nya ämnen. Inga atomer försvinner och inga nya bildas. Därför är [[massan|massa]] lika stor före och efter. Det kallas [[massans bevarande]].',
    'I ett [[slutet system]] kan inget ämne komma in eller ut. Det kallas också stängt system. I ett [[öppet system]] kan ämnen komma in eller gå ut, till exempel gaser. Då kan vågen visa mer eller mindre, men atomerna finns kvar någonstans.',
    'En formel visar reaktionen. Pilen betyder ”bildar”. Formeln är [[balanserad]] när det finns lika många atomer av varje sort på båda sidor. Den stora siffran räknar hela molekyler: 2 H₂O är två vattenmolekyler. Den lilla räknar atomen före siffran.',
    'Visar vågen något oväntat? Fråga: Har något kommit in eller gått ut? Finns det en [[felkälla]] i mätningen?'
  ],
  exempel:{ titel:'Exempel: Räkna atomer och massa', steg:[
    'Väteperoxid delas upp i vatten och syrgas: 2 H₂O₂ → 2 H₂O + O₂.',
    'Räkna H. Till vänster: 2 · 2 = 4. Till höger: 2 · 2 = 4.',
    'Räkna O. Till vänster: 2 · 2 = 4. Till höger: 2 · 1 + 2 = 4. Formeln är balanserad.',
    '34 g väteperoxid ger 18 g vatten. Massan före är lika stor som massan efter.',
    'Alltså bildas 34 g − 18 g = 16 g syrgas.'] },
  ord:{
    'massa':'Hur mycket något väger, i till exempel gram eller kilogram.',
    'atom':'Den minsta delen av ett grundämne.',
    'kemisk reaktion':'När ämnen blir nya ämnen. Atomerna byter plats.',
    'massans bevarande':'Massan är lika stor före och efter en kemisk reaktion.',
    'slutet system':'Inget ämne kan komma in eller ut. Kallas också stängt system.',
    'öppet system':'Ämnen, till exempel gaser, kan komma in eller gå ut.',
    'balanserad':'En formel med lika många atomer av varje sort på båda sidor om pilen.',
    'felkälla':'Något som gör att mätningen blir fel.',
    'oxid':'Ett ämne som bildas när ett grundämne reagerar med syre, till exempel kopparoxid.',
    'lösning':'Vatten med ett ämne löst i sig, till exempel saltvatten.'
  },
  antal:8,
  spar:{ 1:M1, 2:M2, 3:M3 },
  skriv:{
    uppgift:'När 1 kg bensin brinner bildas ungefär 3 kg koldioxid. Dessutom bildas vattenånga. Någon tycker att det låter omöjligt: ”Avgaserna kan väl inte väga mer än bensinen?”\n\nSkriv ett svar på 6–8 meningar. Förklara hur det går ihop med massans bevarande.',
    checklista:['Jag har förklarat vad som händer med atomerna.','Jag har skrivit vilket ämne som kommer in från luften.','Jag har använt orden öppet system.','Jag har skrivit 6–8 meningar.'],
    exempel:'Det låter konstigt, men det stämmer. När bensin brinner …',
    modell:{
      1:'Det låter konstigt, men det stämmer. När bensin brinner försvinner inga atomer. Bensinen reagerar med syre från luften. Syret har också massa. Då bildas koldioxid och vattenånga. Därför väger avgaserna mer än bensinen. En motor är ett öppet system, för syre kommer in och avgaser går ut.',
      2:'Avgaserna kan väga mer än bensinen, eftersom bensinen inte är det enda ämnet i reaktionen. När bensin brinner reagerar den med syre från luften. Kolatomerna sätter sig ihop med syreatomer och blir koldioxid. Väteatomerna blir vatten på samma sätt. Inga atomer försvinner och inga nya bildas. Motorn är ett öppet system, där syre kommer in och gaser går ut. Om man vägde både bensinen och syret före skulle det bli lika mycket som alla avgaser efter.',
      3:'Påståendet bygger på att man bara räknar med bensinen, men i reaktionen finns två ämnen från början. 1 kg bensin behöver ungefär 3,5 kg syre för att brinna helt. Före reaktionen är massan alltså ungefär 4,5 kg. Efteråt finns ungefär 3,1 kg koldioxid och 1,4 kg vattenånga, och det blir också 4,5 kg. Varje kolatom har fått två syreatomer, och de väger mer än kolatomen själv. Motorn är ett öppet system, så vi ser varken syret som kommer in eller gaserna som går ut. Därför verkar det som om massan ändras, fast atomerna är desamma hela tiden.'
    }
  }
},
'kemi-ak8-joner-och-salter': {
  titel:'Joner och salter',
  forklaring:[
    'En atom har lika många [[protoner|proton]] (plus) som [[elektroner|elektron]] (minus) och är oladdad. En [[jon]] är en atom som har lämnat eller tagit upp elektroner. Protonerna i kärnan ändras inte. En jon kan också vara en grupp av atomer med gemensam laddning.',
    'Metaller lämnar elektroner och blir [[positiva joner|positiv jon]]. Icke-metaller tar upp elektroner och blir [[negativa joner|negativ jon]]. Ofta får jonen då ett fullt yttersta [[skal]]. Antalet elektroner i det yttersta skalet kan du ofta se på gruppen: grupp 1 har en, grupp 2 har två och grupp 17 har sju.',
    'Ett [[salt]] är byggt av positiva och negativa joner i ett stort mönster, en [[kristall]]. Det finns inga molekyler i ett salt. Lika många plus som minus gör saltet oladdat. [[Formeln|formel]] visar hur många av varje jon som behövs. Jonen med plus skrivs först.',
    'I ett fast salt sitter jonerna fast. När saltet löses i vatten eller smälter kan jonerna röra sig. Då leder det ström. Hur bra ett ämne leder ström kallas [[ledningsförmåga]].'
  ],
  exempel:{ titel:'Exempel: Formeln för zinkklorid', steg:[
    'Zinkjonen är Zn²⁺ och kloridjonen är Cl⁻.',
    'En av varje ger 2 plus och 1 minus. Det blir ett plus över.',
    'Med två kloridjoner blir det 2 plus och 2 minus. Laddningarna tar ut varandra.',
    'Siffran 2 skrivs efter Cl, eftersom den räknar kloridjonerna.',
    'Formeln är ZnCl₂.'] },
  ord:{
    'jon':'En atom, eller en grupp atomer, som har laddning.',
    'proton':'Positiv partikel i atomens kärna.',
    'elektron':'Negativ partikel som finns runt kärnan.',
    'positiv jon':'Har fler protoner än elektroner, till exempel K⁺.',
    'negativ jon':'Har fler elektroner än protoner, till exempel Cl⁻.',
    'laddning':'Om en partikel är positiv eller negativ, och hur mycket.',
    'skal':'Elektronerna finns i skal runt kärnan. Varje skal har ett visst antal platser.',
    'salt':'Ett ämne av positiva och negativa joner. Bordssalt är ett av många salter.',
    'kristall':'Ett fast ämne där partiklarna sitter i ett regelbundet mönster.',
    'formel':'Visar vilka joner eller atomer ett ämne är byggt av och hur många av varje.',
    'ledningsförmåga':'Hur bra ett ämne leder ström.',
    'oxid':'Ett ämne av syre och ett annat grundämne. I salter är syret jonen O²⁻.'
  },
  antal:8,
  spar:{ 1:J1, 2:J2, 3:J3 }
},
'kemi-ak8-kolforeningar': {
  titel:'Kolföreningar och bränslen',
  forklaring:[
    'I en [[kolförening]] sitter kolatomer ihop med andra atomer. En kolatom har fyra [[bindningar|bindning]] och kan bilda långa kedjor. Ett [[kolväte]] har bara kol och väte, till exempel [[metan]], CH₄. Kedjor med bara enkelbindningar följer regeln CₙH₂ₙ₊₂, där n är antalet kolatomer.',
    'Vid [[förbränning]] reagerar ett bränsle med syre. Räcker syret blir kolet koldioxid och vätet vatten. Räcker syret inte blir förbränningen [[ofullständig|ofullständig förbränning]]. Då bildas också [[sot]] och den giftiga gasen [[kolmonoxid]].',
    'Kolmonoxid syns inte och luktar inte. Använd därför aldrig en grill inomhus, i tält eller i husvagn, inte ens när den bara glöder. En kolmonoxidvarnare är bra där man eldar. Huvudvärk, yrsel och illamående kan vara tecken på förgiftning: gå genast ut i friska luften och ring 112.',
    '[[Fossila bränslen|fossilt bränsle]] har kol som legat i berggrunden i miljontals år. När de brinner ökar mängden koldioxid i luften. Den är en [[växthusgas]]. Kolet i [[biogas]], ved och pellets togs upp av växter för mycket kortare tid sedan. I Sverige har många bytt från olja till fjärrvärme och värmepumpar.'
  ],
  exempel:{ titel:'Exempel: Från kedja till formel', steg:[
    'Nonan är en kedja med 9 kolatomer och bara enkelbindningar.',
    'Varje kolatom har två väteatomer: 2 · 9 = 18.',
    'I varje ände av kedjan sitter en väteatom till: 18 + 2 = 20.',
    'Formeln är C₉H₂₀.',
    'Med gott om syre blir kolet koldioxid och vätet vatten när nonan brinner.'] },
  ord:{
    'kolförening':'Ett ämne där kolatomer sitter ihop med andra atomer.',
    'kolväte':'En kolförening med bara kol och väte.',
    'bindning':'Det som håller ihop två atomer i en molekyl. I en enkelbindning finns ett streck mellan atomerna, i en dubbelbindning två.',
    'metan':'Det minsta kolvätet, CH₄. Finns i naturgas och biogas.',
    'bränsle':'Något som brinner och ger värme, till exempel ved eller bensin.',
    'förbränning':'När ett bränsle reagerar med syre och ger värme.',
    'ofullständig förbränning':'Förbränning där syret inte räcker till allt kol.',
    'sot':'Svart pulver av kol.',
    'kolmonoxid':'En giftig gas, CO, som varken syns eller luktar. Kallas också koloxid.',
    'fossilt bränsle':'Kol, olja och naturgas som bildades av döda växter och djur för miljontals år sedan.',
    'biogas':'Gas, mest metan, som bildas när matavfall och gödsel bryts ner utan syre.',
    'växthusgas':'En gas i luften som håller kvar värme nära jorden.',
    'gasol':'Ett bränsle av propan och butan.',
    'spjäll':'En lucka som styr luften genom en kamin eller skorsten.',
    'pellets':'Små stavar av hoppressat sågspån som används som bränsle.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{
    uppgift:'En klass ska göra en anslagstavla om säker eldning. Du skriver texten om kolmonoxid.\n\nSkriv 6–8 meningar. Jämför vad som bildas när syret räcker och när det inte räcker. Förklara varför kolmonoxid är farlig och hur man skyddar sig.',
    checklista:['Jag har jämfört förbränning med gott om syre och med för lite syre.','Jag har förklarat varför gasen är farlig.','Jag har skrivit vad man gör om varnaren piper.','Jag har skrivit 6–8 meningar.'],
    exempel:'När ett bränsle brinner med gott om syre bildas koldioxid och vatten. Om syret inte räcker …',
    modell:{
      1:'När ett bränsle brinner med gott om syre bildas koldioxid och vatten. Om syret inte räcker bildas också sot och kolmonoxid. Kolmonoxid är en giftig gas. Den syns inte och luktar inte, så man märker den inte själv. Därför ska en grill alltid stå ute. En kolmonoxidvarnare är bra där man eldar. Om den piper går alla ut i friska luften direkt och ringer 112.',
      2:'I ett bränsle som ved finns kol och väte. När det finns gott om syre blir kolet koldioxid och vätet blir vatten. Räcker syret inte får en del kolatomer bara en syreatom, och då bildas kolmonoxid. Gasen är giftig och farlig just för att den varken syns eller luktar. Glödande kol ger mycket kolmonoxid, så en grill får aldrig användas inomhus eller i tält. Där man eldar bör det finnas en kolmonoxidvarnare. Om den piper, eller om flera får huvudvärk, går alla ut direkt och ringer 112.',
      3:'Skillnaden mellan koldioxid och kolmonoxid är en enda syreatom, men den betyder mycket. Med gott om syre blir förbränningen fullständig, och kolet blir koldioxid. Med för lite syre blir den ofullständig, och då bildas också sot och kolmonoxid. Sotet syns, men gasen gör det inte, och den luktar inte heller. Därför räcker det inte att lita på sina sinnen eller på en brandvarnare, som bara reagerar på rök. En kolmonoxidvarnare nära eldstaden mäter det vi själva inte märker. Bäst är ändå att gasen aldrig samlas, och därför står grillen ute och kaminen får luft så länge det glöder. Om varnaren piper går alla ut i friska luften och ringer 112 utifrån.'
    }
  }
},
'kemi-ak8-kolhydrater-proteiner-fetter': {
  titel:'Kolhydrater, proteiner och fetter',
  forklaring:[
    '[[Kolhydrater|kolhydrat]], proteiner och fetter är kolföreningar. [[Glukos]] är en liten kolhydrat. [[Stärkelse]] är långa kedjor av glukos. Cellerna använder glukos för att få energi. [[Cellulosa]] i växter är också kedjor av glukos, men våra enzymer kan inte dela upp den.',
    '[[Proteiner|protein]] är kedjor av [[aminosyror|aminosyra]]. Det finns 20 sorter, och ordningen avgör vilket protein det blir. Aminosyror innehåller kväve. Kroppen använder proteiner till att bygga och laga celler och till [[enzymer|enzym]].',
    'Vanligt fett är [[glycerol]] med tre [[fettsyror|fettsyra]]. Kroppen använder fett som energilager, i cellernas hölje och till att ta upp vitaminerna A, D, E och K. Mättade fettsyror är raka. Omättade har minst en dubbelbindning och är oftast böjda.',
    'Enzymer delar upp det vi äter i små delar som kan tas upp i kroppen. Cellerna bygger sedan egna ämnen av delarna.'
  ],
  exempel:{ titel:'Exempel: Vad är gelatin?', steg:[
    'Gelatin gör att godis och geléer blir sega. Vilket av de tre ämnena är det?',
    'En analys visar att gelatin innehåller kol, väte, syre och kväve.',
    'Kväve finns i aminosyror, men inte i kolhydrater eller vanligt fett.',
    'När gelatin delas upp med enzymer blir det aminosyror.',
    'Slutsats: gelatin är ett protein.'] },
  ord:{
    'kolhydrat':'Ett ämne av kol, väte och syre, till exempel socker, stärkelse och cellulosa.',
    'glukos':'En liten kolhydrat, C₆H₁₂O₆, som ger cellerna energi. Kallas också druvsocker.',
    'stärkelse':'Långa kedjor av glukos. Växternas energilager.',
    'cellulosa':'Långa kedjor av glukos i växternas cellväggar.',
    'protein':'En kedja av aminosyror.',
    'aminosyra':'En byggsten i proteiner. Det finns 20 sorter.',
    'enzym':'Ett protein som får en kemisk reaktion att gå fortare, till exempel att dela upp stärkelse.',
    'glycerol':'Den lilla molekyl som fettsyrorna sitter på i fett.',
    'fettsyra':'En lång kedja av mest kol och väte. Finns i fett.'
  },
  antal:8,
  spar:{ 1:Q1, 2:Q2, 3:Q3 },
  skriv:{
    uppgift:'Stärkelse och protein är båda långa kedjor, men de är byggda på olika sätt och används till olika saker i kroppen.\n\nJämför de två ämnena. Skriv 6–8 meningar.',
    checklista:['Jag har skrivit vilka byggstenar de två ämnena har.','Jag har skrivit något som är lika.','Jag har skrivit något som skiljer dem åt.','Jag har skrivit vad kroppen använder dem till.','Jag har skrivit 6–8 meningar.'],
    exempel:'Både stärkelse och protein är långa kedjor av små byggstenar. I stärkelse …',
    modell:{
      1:'Både stärkelse och protein är långa kedjor. Stärkelse är byggd av glukos. Alla byggstenar är likadana. Protein är byggt av aminosyror, och de är av olika sorter. Enzymer delar upp båda ämnena i kroppen. Glukosen ger cellerna energi. Aminosyrorna används till att bygga och laga celler.',
      2:'Stärkelse och protein liknar varandra, för båda är långa kedjor av små byggstenar. I stärkelse är alla byggstenar likadana, nämligen glukos. I protein finns 20 olika sorters aminosyror, och ordningen avgör vilket protein det blir. Aminosyrorna innehåller dessutom kväve, vilket glukos inte gör. När vi äter delar enzymer upp båda ämnena. Glukosen används mest till energi. Aminosyrorna sätts ihop till nya proteiner, som bygger celler eller blir enzymer.',
      3:'Stärkelse och protein är båda kedjor, men skillnaden i byggstenar gör att de kan användas till helt olika saker. Stärkelse består av bara en sorts byggsten, glukos. Därför är alla stärkelsekedjor ganska lika, och ämnet passar bra som energilager. Protein består av 20 sorters aminosyror som kan sättas i nästan hur många ordningar som helst. Ordningen bestämmer hur kedjan viker sig, och formen avgör vad proteinet kan göra. Därför kan proteiner vara både byggnadsmaterial och enzymer. Gemensamt är att enzymer måste dela upp kedjorna innan kroppen kan ta upp delarna. Sedan ger glukosen energi, medan aminosyrorna mest blir till kroppens egna proteiner.'
    }
  }
}
  }
});
})();
/* === SLUT: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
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

/* TRATT: en separertratt med två vätskelager. Kranen sitter längst ner. */
const TRATT = { figure:`<svg viewBox="0 0 300 226" role="img" aria-label="En tratt med kran längst ner. I tratten finns två lager vätska. Det övre lagret är märkt matolja och det undre är märkt vatten. Under kranen står en tom bägare."><polygon points="75.1,70 124.9,70 104,130 96,130" style="fill:var(--n-terracotta)"/><path d="M58 20 L96 130 V166 M142 20 L104 130 V166 M64.9 40 H135.1 M75.1 70 H124.9" fill="none" stroke="currentColor" stroke-width="2"/><rect x="88" y="138" width="24" height="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M112 143 H126" stroke="currentColor" stroke-width="3"/><path d="M72 176 V216 H128 V176" fill="none" stroke="currentColor" stroke-width="2"/><path d="M120 55 H166 M112 95 H166 M126 143 H166 M128 200 H166" stroke="currentColor" stroke-width="1"/><text x="172" y="60">matolja</text><text x="172" y="100">vatten</text><text x="172" y="148">kran, stängd</text><text x="172" y="205">bägare</text></svg>` };

/* ---------- Planera en separation (kemi-ak8-planera-separation) ---------- */
const P1 = [
  V('En klass har blandat krita och druvsocker. Båda är vita pulver. Vilken egenskap i tabellen kan klassen använda för att separera dem?', 'Lösligheten i vatten',
    [['Magnetismen','Jämför raderna. Är något av ämnena magnetiskt?'],['Färgen på pulvret','Vilken färg har de två pulvren?']],
    ['På vilket sätt skiljer sig ämnena åt i tabellen?','Leta efter en kolumn där det står ja för det ena ämnet och nej för det andra.'],
    'Druvsocker löser sig i vatten men inte krita. Då kan klassen lösa sockret, filtrera bort kritan och låta vattnet försvinna från sockret.',
    TABELL('Två vita pulver', ['Ämne','Löser sig?','Magnetisk?'], [['krita','nej','nej'],['druvsocker','ja','nej']])),
  V('Plastsorterna polypropen och PET har malts till små bitar och blandats. Bitarna rörs ner i vatten. Vad händer?', 'Polypropen flyter och PET sjunker.',
    [['PET flyter och polypropen sjunker.','Vilken av plasterna har lägre densitet än vattnet?'],['Båda sjunker, för de är av plast.','Jämför varje plast med vattnets densitet. Är båda tal större?']],
    ['När flyter ett fast ämne i vatten?','Jämför varje tal med talet för vatten. Lägre densitet än vatten betyder att ämnet flyter.'],
    'Polypropen har densiteten 0,9 g/cm³, mindre än vattnets 1,0. Den flyter. PET har 1,4 och sjunker. På samma sätt kan plast sorteras vid återvinning.',
    TABELL('Densitet, ungefär', ['Ämne','g/cm³'], [['polypropen','0,9'],['vatten','1,0'],['PET','1,4']])),
  N('En grupp blandar i 20 g krita. Efter separationen har de 15 g torr, ren krita. Hur många procent är utbytet?', 75,
    [[5,'Så många gram saknas. Hur stor del av kritan fick gruppen tillbaka?'],[25,'Så många procent saknas. Hur många procent fick gruppen tillbaka?'],[15,'Så många gram är det. Hur stor del av 20 g är det?'],[133,'Vilket tal ska du dela med: det gruppen hade från början eller det de fick?']],
    ['Vad jämför man med när man räknar ut utbytet?','Dela det gruppen fick tillbaka med det de hade från början. Multiplicera med 100.'],
    'Utbyte = (15 g : 20 g) · 100 % = 0,75 · 100 % = 75 %.'),
  O('En grupp ska få tillbaka både krita och druvsocker ur en blandning. Läraren har godkänt planen. Ordna stegen.', ['Häll allt genom ett filter så att kritan stannar.','Låt vattnet dunsta bort från det som runnit igenom.','Häll vatten på blandningen och rör om.','Torka och väg de två ämnena.'], 'CABD',
    ['Vad behöver hända med sockret innan det kan skiljas från kritan?','Filtret släpper igenom det som är löst. När är sockret löst?'],
    'Först löses sockret i vatten (C). Filtret stoppar kritan (A). Sedan dunstar vattnet bort från sockret (B). Sist torkas och vägs ämnena (D).', 'I vilken form måste sockret vara för att gå genom filtret?'),
  V('Tratten har matolja och vatten i två lager. Läraren öppnar kranen försiktigt. Vad kommer först i bägaren?', 'Vattnet',
    [['Matoljan','Vilket lager ligger närmast kranen?'],['Båda på samma gång','Har vätskorna blandat sig med varandra i tratten?']],
    ['Var i tratten sitter kranen?','Vätskan med högst densitet lägger sig underst. Vilken är det i figuren?'],
    'Vatten har högre densitet än matolja och ligger underst, vid kranen. Läraren stänger kranen när vattnet har runnit ut. Då är oljan kvar.', TRATT),
  T('Ett ämne är löst i vatten. Man låter vattnet bli gas och försvinna, så att det fasta ämnet blir kvar. Vad kallas metoden? (Ordet börjar på in.)', 'indunstning', ['indunsta','indunsting','indunstningen','indunstar'],
    [['avdunstning','Så kallas det när vatten blir gas. Metoden börjar på in. Vad heter den?'],['destillation','Då samlar man upp vattnet. Här försvinner det. Vad heter metoden?'],['filtrering','Skulle ett filter stoppa ett ämne som är löst?']],
    ['Vad händer med vattnet i metoden?','Ordet är släkt med avdunsta, men det har en annan början.'],
    'Metoden heter indunstning. Vattnet avdunstar, och det lösta ämnet blir kvar som fast ämne.', 'Vad gör vattnet när det blir gas? Vilket ord hör ihop med det?'),
  V('Läraren värmer en saltlösning i en skål för att få bort vattnet. När nästan allt vatten är borta kan heta korn stänka. Vad minskar risken mest?', 'Stänga av värmen innan allt är torrt',
    [['Hälla lösningen genom ett filter en gång till','Är saltet löst eller fast? Vad gör filtret åt värmen?'],['Använda en större mängd av saltlösningen','Vad händer med antalet korn som kan stänka?']],
    ['När är risken för stänk störst?','Kornen stänker när det sista vattnet kokar häftigt mellan dem. Vad får vattnet att göra det?'],
    'Stängs värmen av i tid räcker skålens egen värme, eller så får resten av vattnet avdunsta sakta. Alla ska ändå ha skyddsglasögon.'),
  V('En grupp blandade i 30 g krita och fick tillbaka 30 g. I kritan syns många mörka korn. Vad kan man säga om resultatet?', 'Massan stämmer, men kritan är inte ren.',
    [['Både massan och renheten är som de ska vara.','Vad är de mörka kornen? Är de krita?'],['Kritan är ren, eftersom utbytet är 100 %.','Vad mäter utbytet: hur mycket det blev eller hur rent det blev?']],
    ['Är allt som gruppen har vägt krita?','Skilj på två frågor: hur mycket blev det, och vad består det av?'],
    'De mörka kornen är något annat som har följt med. Då måste en del av kritan saknas, fast vågen visar 30 g. Utbyte och renhet är två olika saker.'),
  V('Läraren kokar havsvatten. Ångan leds genom ett kallt rör, och droppar samlas i ett rent glas. Vad finns i glaset?', 'Vatten nästan helt utan salt',
    [['Havsvatten med mindre volym men samma salthalt','Blir saltet gas när vattnet kokar?'],['Bara salt, för vattnet har kokat bort','Vad händer med vattenångan i det kalla röret?']],
    ['Vilket av ämnena i havsvattnet blir gas när det kokar?','Följ ångan genom röret. Vad blir den när den kyls?'],
    'Vattnet kokar vid 100 °C, men saltet blir kvar. Ångan blir till vatten igen i det kalla röret. Metoden kallas destillation.')
];

const P2 = [
  V('Bitar av tre plaster är blandade. En grupp har två vätskor: vatten med densiteten 1,0 g/cm³ och saltvatten med 1,2 g/cm³. Hur kan gruppen skilja alla tre åt?', 'Vatten först och sedan saltvatten',
    [['Vatten två gånger, med omrörning emellan','Vilka plaster sjunker i vatten? Blir det annorlunda nästa gång?'],['Bara saltvatten, för där sjunker en av dem','Vilka plaster flyter i saltvattnet? Är de skilda från varandra då?']],
    ['Vilka plaster flyter i vatten, och vilka sjunker?','Skriv upp vad som flyter och sjunker i var och en av vätskorna. Kan en enda vätska skilja alla tre?'],
    'I vatten flyter bara polypropen (0,9). Polystyren (1,05) och PET (1,4) sjunker. I saltvattnet (1,2) flyter polystyren, och PET sjunker.',
    TABELL('Plasternas densitet', ['Plast','g/cm³'], [['polypropen','0,9'],['polystyren','1,05'],['PET','1,4']])),
  N('En blandning väger 50 g. I den finns 20 g av saltet kaliumklorid. En grupp får ut 17 g rent, torrt kaliumklorid. Hur många procent är utbytet av kaliumklorid?', 85,
    [[34,'Du har jämfört med hela blandningen. Hur mycket kaliumklorid fanns från början?'],[17,'Så många gram fick gruppen. Hur stor del av kaliumkloriden är det?'],[15,'Så många procent saknas. Vad är utbytet då?'],[40,'Så stor del av blandningen är kaliumklorid. Hur mycket av den fick gruppen ut?']],
    ['Vilket ämne gäller utbytet?','Ett av talen i texten behövs inte. Jämför det gruppen fick med det som fanns av just det ämnet.'],
    'Utbyte = (17 g : 20 g) · 100 % = 85 %. Blandningens 50 g behövs inte.'),
  V('En grupp har separerat 20 g krita ur en blandning. Vågen visar 23 g, och kritan känns fuktig. Vad är bäst att göra innan utbytet räknas ut?', 'Torka kritan och väga den igen',
    [['Dra bort 3 g och skriva 100 %','Hur vet gruppen att all krita kom med och att vattnet väger precis 3 g?'],['Skriva 115 % och gå vidare','Kan det ha bildats mer krita under separationen?']],
    ['Vad mer än krita kan vågen ha vägt?','Gruppen vill veta hur mycket krita det är. Vad måste bort först?'],
    'Vatten i kritan räknas med på vågen. När kritan är torr visar vågen bättre hur mycket krita gruppen fick. Att gissa ger ingen mätning.'),
  V('10 g gips och 10 g koksalt rörs ner i 100 g vatten. Sedan filtreras allt. Vad stannar mest i filtret?', 'Nästan bara gips',
    [['Nästan bara koksalt','Hur mycket koksalt kan lösa sig i 100 g vatten?'],['Lika mycket av varje','Jämför lösligheten. Löser sig 10 g av båda?']],
    ['Hur mycket av varje ämne kan lösa sig i vattnet?','Jämför 10 g med talet i tabellen för varje ämne. Det som inte får plats i lösningen är fast.'],
    '100 g vatten kan lösa 36 g koksalt, så alla 10 g löser sig. Av gipset löser sig bara ungefär 0,2 g. Resten stannar i filtret.',
    TABELL('Löslighet vid 20 °C', ['Ämne','g i 100 g vatten'], [['koksalt','36'],['gips','0,2']])),
  V('På ett fartyg vill man få dricksvatten ur havsvatten. Varför passar destillation bättre än indunstning?', 'Då samlas vattnet upp.',
    [['Då samlas saltet upp.','Vilket av ämnena vill man ha på fartyget?'],['Då behövs ingen energi.','Vad krävs för att vatten ska bli ånga?']],
    ['Vart tar vattnet vägen vid indunstning?','Bestäm först vilket ämne man vill ha. Jämför var det ämnet hamnar i de två metoderna.'],
    'Vid indunstning försvinner vattnet ut i luften, och saltet blir kvar. Vid destillation kyls ångan så att vattnet kan samlas upp.'),
  V('Den som letar guld i en å skakar sand, guldkorn och vatten i en flat panna. Sanden sköljs bort, men guldkornen blir kvar. Vilken egenskap bygger metoden på?', 'Guldets höga densitet',
    [['Guldets magnetism','Dras guld till en magnet?'],['Sandens löslighet','Försvinner sanden för att den löser sig, eller följer den med vattnet?']],
    ['Vilket av kornen är tyngst om de är lika stora?','Vattnet flyttar med sig det som väger lite för sin storlek. Vad säger det om guldet?'],
    'Guld har densiteten ungefär 19 g/cm³ och sand ungefär 2,6 g/cm³. Guldkornen samlas i botten, medan vattnet för med sig sanden.'),
  O('Läraren destillerar saltvatten. Ordna det som händer.', ['Dropparna rinner ner i en ren bägare.','Vattnet kokar och blir ånga, men saltet blir kvar.','Ångan kommer in i ett rör som kyls.','Saltvattnet värms i en kolv av glas.','Ångan blir till vattendroppar.'], 'DBCEA',
    ['Vad får vattnet att lämna saltet?','Följ vattnet: först flytande, sedan gas, sedan flytande igen. Var sker varje byte?'],
    'Vattnet värms (D) och kokar (B). Ångan leds in i det kalla röret (C), blir till droppar (E) och samlas i bägaren (A).', 'Var är vattnet gas, och var är det flytande?'),
  V('En klass ska ha rent kaliumklorid till nästa försök. De har provat två metoder. Vilken metod bör de välja, och varför?', 'Metod B, för ämnet blir renare',
    [['Metod A, för utbytet är högre','Vad behöver klassen mest: så mycket som möjligt eller så rent som möjligt?'],['Metod A, för högt utbyte ger rent ämne','Jämför de två kolumnerna. Följs talen åt?']],
    ['Vad är viktigast för det nästa försöket?','Bestäm vilken kolumn som svarar på klassens behov. Läs sedan av den.'],
    'Renheten är viktigast här, och den är 98 % med metod B. Utbytet är lägre, men då kan klassen göra om separationen med mer blandning.',
    TABELL('Två metoder', ['Metod','Utbyte','Renhet'], [['A','95 %','81 %'],['B','80 %','98 %']])),
  V('En grupp filtrerar en blandning av krita, druvsocker och vatten. Vätskan som rinner igenom är grumlig och vit. Vad bör gruppen göra innan vattnet dunstar bort?', 'Filtrera igen med ett tätare filter',
    [['Tillsätta mer druvsocker och röra om','Vad är det som gör vätskan grumlig? Hjälper mer socker mot det?'],['Låta allt torka och sedan röra ner det i vatten','Vad är blandat med sockret efteråt? Har något skilts åt?']],
    ['Vad är det som syns i den grumliga vätskan?','En lösning är genomskinlig. Vilket ämne är inte löst, och varför stannade det inte i filtret?'],
    'Små kritkorn har gått genom filtret. Dunstar vattnet bort nu blir sockret blandat med krita. Ett tätare filter stoppar fler korn.')
];

const P3 = [
  N('En grupp börjar med 80 g av ett ämne. Efter filtreringen är 90 % av ämnet kvar. Efter indunstningen är 75 % av den mängden kvar. Hur många gram har gruppen till slut?', 54,
    [[72,'Så mycket är kvar efter det första steget. Vad händer i det andra?'],[60,'Du har bara räknat med det andra steget. Hur mycket fanns det när det började?'],[52,'Du har dragit bort 10 % och 25 % av startmängden. Vad gäller de 75 procenten av?']],
    ['Vad är de 75 procenten en del av?','Räkna först ut hur mycket som finns efter filtreringen. Använd det talet i nästa steg.'],
    'Efter filtreringen: 0,90 · 80 g = 72 g. Efter indunstningen: 0,75 · 72 g = 54 g.'),
  V('Ett ämne ska vara minst 95 % rent, och separationen får ta högst 2 timmar. Bland metoderna som klarar kraven vill klassen ha högst utbyte. Vilken väljer de?', 'Metod B',
    [['Metod A','Hur lång tid tar metod A?'],['Metod C','Hur rent blir ämnet med metod C?'],['Metod D','Den klarar kraven. Finns det någon annan som också gör det och har högre utbyte?']],
    ['Vilka metoder klarar båda kraven?','Stryk först dem som är för långsamma eller ger för låg renhet. Jämför utbytet hos dem som är kvar.'],
    'A tar för lång tid, och C ger för låg renhet. B och D klarar kraven. B har högst utbyte av dem, 85 %.',
    TABELL('Fyra metoder', ['Metod','Utbyte','Renhet','Tid'], [['A','92 %','97 %','3 h'],['B','85 %','96 %','2 h'],['C','94 %','88 %','1 h'],['D','78 %','99 %','1 h']])),
  N('En grupp blandade i 10 g kaliumklorid och fick tillbaka 12 g torrt pulver. En undersökning visar att 25 % av pulvret är sand. Hur många procent är det verkliga utbytet av kaliumklorid?', 90,
    [[120,'Är allt i pulvret kaliumklorid?'],[75,'Så stor del av pulvret är kaliumklorid. Hur många gram är det, och hur många fanns från början?'],[30,'Så mycket sand finns det jämfört med startmängden. Hur mycket kaliumklorid finns det?'],[95,'Ska 25 % räknas av pulvrets massa eller av 100?'],[9,'Så många gram kaliumklorid finns det. Hur stor del av startmängden är det?']],
    ['Hur mycket av pulvret är kaliumklorid?','Räkna först ut hur många gram kaliumklorid pulvret innehåller. Jämför sedan med startmängden.'],
    'Pulvret har 100 % − 25 % = 75 % kaliumklorid: 0,75 · 12 g = 9 g. Utbytet är (9 g : 10 g) · 100 % = 90 %.'),
  V('En grupp löste, filtrerade, indunstade och torkade. Tabellen visar ämnena före och efter. Vilken felkälla förklarar båda raderna?', 'Lösning med salt blev kvar i kritan.',
    [['Krita gick genom filtret med lösningen.','Skulle det bli mer eller mindre krita i filtret då?'],['Salt stänkte ut ur skålen vid indunstningen.','Det förklarar en av raderna. Vad händer med kritans massa då?']],
    ['Vad har ändrats lika mycket, fast åt olika håll?','Följ de 1,5 grammen. Var saknas de, och var har de dykt upp?'],
    'Filtret med krita var blött av saltlösning. När vattnet torkade blev 1,5 g kaliumklorid kvar i kritan. Därför väger kritan för mycket och saltet för lite.',
    TABELL('Torra ämnen', ['Ämne','Före','Efter'], [['krita','10,0 g','11,5 g'],['kaliumklorid','10,0 g','8,5 g']])),
  V('Gips och koksalt ska separeras. Gruppen sköljer gipset i filtret för att få bort de sista resterna av salt. 100 g vatten löser 36 g koksalt men bara 0,2 g gips. Varför bör gruppen använda lite vatten i taget?', 'Mycket vatten tar med sig en del gips.',
    [['Mycket vatten gör att saltet blir fast igen.','Vad händer med ett löst salt när det kommer mer vatten?'],['Mycket vatten gör att gipset blir mindre rent.','Vad händer med saltet i gipset när man sköljer?']],
    ['Är gipset helt olösligt?','Räkna på 1 000 g vatten. Hur mycket gips kan lösa sig i det?'],
    'Med 1 000 g vatten kan 2 g gips lösas och försvinna genom filtret. Lite vatten i taget räcker för saltet, som är mycket mer lösligt. Renheten ökar utan att utbytet sjunker så mycket.'),
  V('Kulor av koppar och kulor av aluminium är målade i samma färg och är exakt lika stora. Hur kan en grupp skilja dem åt utan att skada dem?', 'Väga kulorna en i taget',
    [['Lägga kulorna i vatten','Flyter någon av dem? Jämför med vattnets densitet.'],['Föra en stark magnet över dem','Vad står det i tabellen om magnetism?']],
    ['Vilken egenskap skiljer metallerna åt i tabellen?','Densiteten är massan för varje kubikcentimeter. Kulorna har samma volym. Vad blir olika då?'],
    'Båda sjunker i vatten, och ingen är magnetisk. Men en kopparkula väger mer än tre gånger så mycket som en lika stor kula av aluminium.',
    TABELL('Två metaller och vatten', ['Ämne','g/cm³','Magnetisk?'], [['koppar','9,0','nej'],['aluminium','2,7','nej'],['vatten','1,0','nej']])),
  O('En grupp utvärderar sin separation. Ordna meningarna så att resonemanget hänger ihop. Börja med mätningen.', ['Därför torkar vi provet, väger igen och räknar om.','Vi hade 25 g från början och fick tillbaka 26 g.','Mer av ämnet kan inte ha bildats, så något annat har följt med.','Det ger ett utbyte på 104 %.'], 'BDCA',
    ['Vilken mening innehåller det som gruppen har vägt?','Utbytet räknas ut från mätningen. Först därefter går det att förklara det.'],
    'Mätningen (B) ger utbytet (D). Det är mer än 100 %, så något annat finns med (C). Då behöver gruppen göra något åt det (A).', 'Vad måste vara uträknat innan gruppen kan förklara det?'),
  V('Elias säger: ”Med ett riktigt tätt kaffefilter kan man få bort saltet ur havsvatten.” Vad är fel i tanken?', 'Lösta joner är mycket mindre än filtrets hål.',
    [['Salt i havsvatten löser upp alla sorters pappersfilter.','Vad händer med pappret när saltvatten rinner igenom?'],['Saltet har försvunnit och finns inte i vattnet.','Hur kan havsvatten lämna salt efter sig när det torkar?']],
    ['I vilken form är saltet när det är löst?','Jämför storleken på det som är löst med storleken på hålen i ett papper.'],
    'Det lösta saltet är joner, som är ofattbart små. De följer med vattnet genom papper. Det finns membran med så små hål att de stoppar joner, men då måste vattnet pressas igenom med högt tryck.'),
  V('En klass har destillerat saltvatten. De vill visa att vattnet de samlat upp är fritt från salt. Ingen får smaka. Vilket test ger bäst svar?', 'Låta lite av det dunsta bort i en ren skål',
    [['Se efter om vattnet är klart och genomskinligt','Hur ser saltvatten ut när saltet har löst sig?'],['Hälla det genom ett filter och titta i filtret','Var hamnar ett löst salt när man filtrerar?']],
    ['Hur kan man få ett löst salt att synas?','Pröva varje test på vanligt saltvatten. I vilket av testen skulle saltet avslöja sig?'],
    'Saltvatten är också genomskinligt, och saltet går igenom filtret. Men när vattnet dunstar bort blir saltet kvar i skålen. Är skålen ren fanns det nästan inget salt.')
];

omrade({ arskurs:'8', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak8-planera-separation', spar:1, uppgift:P1[1] },
    { del:'kemi-ak8-planera-separation', spar:1, uppgift:P1[7] },
    { del:'kemi-ak8-planera-separation', spar:2, uppgift:P2[1] },
    { del:'kemi-ak8-planera-separation', spar:2, uppgift:P2[3] },
    { del:'kemi-ak8-planera-separation', spar:3, uppgift:P3[1] },
    { del:'kemi-ak8-planera-separation', spar:3, uppgift:P3[3] }
  ],
  delar:{
'kemi-ak8-planera-separation': {
  titel:'Planera en separation',
  forklaring:[
    'Ämnena i en blandning har kvar sina [[egenskaper|egenskap]]. En [[separation]] använder en egenskap som skiljer dem åt. En magnet drar till sig järn. Ämnen med olika [[densitet]] kan skiljas i vatten: lägre densitet än vatten flyter, högre sjunker.',
    '[[Lösligheten|löslighet]] och kokpunkten hjälper också. [[Filtrering]] stoppar det som inte är löst. Vid [[indunstning]] försvinner vattnet, och det lösta ämnet blir kvar. Vid [[destillation]] kokar vattnet, och ångan kyls så att vattnet samlas upp.',
    'Planera stegen i en ordning som fungerar, och tänk på riskerna. Ett ämne måste till exempel vara löst innan det kan gå genom ett filter. Smaka aldrig på något i labbet. Försöken gör ni i klassrummet med läraren.',
    'Utvärdera sedan. [[Utbytet|utbyte]] visar hur stor del av ämnet du fick tillbaka: (massan efter : massan före) · 100 %. [[Renheten|renhet]] visar hur mycket av provet som är rätt ämne. Det kan bli mycket men orent, eller lite men rent. Leta efter [[felkällor|felkälla]].'
  ],
  exempel:{ titel:'Exempel: Korkbitar och glaskulor', steg:[
    'En grupp ska separera 25 g korkbitar från små glaskulor.',
    'Egenskap: kork har lägre densitet än vatten, men glas har högre.',
    'Plan: häll blandningen i vatten, ta upp korken från ytan med en sil och häll sedan bort vattnet från glaset.',
    'Korken torkas och vägs: 20 g. Utbytet är (20 g : 25 g) · 100 % = 80 %.',
    'Utvärdering: korken är ren, men några bitar satt fast på silen. Nästa gång sköljer gruppen silen över skålen.'] },
  ord:{
    'separation':'Att skilja ämnena i en blandning från varandra. Man säger också separera.',
    'egenskap':'Hur ett ämne är, till exempel om det är magnetiskt eller löser sig i vatten.',
    'densitet':'Massan för en viss volym, till exempel gram per kubikcentimeter (g/cm³).',
    'löslighet':'Hur mycket av ett ämne som kan lösa sig i en viss mängd vatten.',
    'filtrering':'Att hälla något genom ett filter. Det som inte är löst stannar.',
    'indunstning':'Att låta vattnet bli gas och försvinna så att det lösta ämnet blir kvar.',
    'destillation':'Att koka en vätska och kyla ångan så att den kan samlas upp.',
    'utbyte':'Hur stor del av ämnet man får tillbaka, i procent.',
    'renhet':'Hur stor del av provet som är rätt ämne, i procent.',
    'felkälla':'Något som gör att resultatet blir fel.',
    'utvärdera':'Att bedöma vad som fungerade och vad som kan ändras.',
    'krita':'Ett vitt ämne som inte löser sig i vatten. Det är nästan bara kalciumkarbonat.',
    'jon':'En mycket liten partikel med laddning. Lösta salter finns som joner i vattnet.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{
    uppgift:'En blandning innehåller små bitar av koppar, bitar av plasten polypropen och saltet kaliumklorid. Polypropen flyter i vatten. Koppar sjunker och löser sig inte. Kaliumklorid löser sig i vatten.\n\nSkriv en plan på 6–8 meningar för hur alla tre ämnena kan separeras. Förklara vilken egenskap varje steg bygger på.',
    checklista:['Jag har ett steg för varje ämne, i en ordning som fungerar.','Jag har skrivit vilken egenskap varje steg bygger på.','Jag har skrivit hur resultatet kan utvärderas.','Jag har skrivit 6–8 meningar.'],
    exempel:'Först häller vi vatten på blandningen och rör om. Då flyter …',
    modell:{
      1:'Först häller vi vatten på blandningen och rör om. Då löser sig kaliumkloriden. Plasten flyter, så den tar vi upp från ytan med en sil. Sedan häller vi resten genom ett filter. Kopparn stannar i filtret, för den löser sig inte. Till sist låter vi vattnet dunsta bort, och då blir saltet kvar. När allt är torrt väger vi ämnena och jämför med hur mycket vi hade från början.',
      2:'Planen bygger på att ämnena har olika densitet och löslighet. Vi häller vatten på blandningen och rör om tills saltet har löst sig. Polypropen har lägre densitet än vatten, så bitarna flyter och kan tas upp med en sil. Sedan filtrerar vi, och då stannar kopparn i filtret eftersom den inte löser sig. Saltlösningen häller vi i en skål och låter vattnet avdunsta. Vi måste lösa saltet före filtreringen, annars blir det kvar bland kopparn. Till sist torkar och väger vi varje ämne och räknar ut utbytet i procent.',
      3:'Ingen av de tre är magnetisk, så planen måste bygga på densitet och löslighet. Med vatten går det att använda båda egenskaperna i samma steg: kaliumkloriden löser sig, polypropen flyter upp och kopparn sjunker. Vi tar upp plasten med en sil och filtrerar sedan bort kopparn, som inte är löslig. Både plasten och kopparn sköljs med lite rent vatten, som får rinna ner i lösningen, så att inget salt följer med dem. Därefter indunstar vi lösningen så att saltet blir kvar. Vi torkar allt innan vi väger, eftersom vatten annars räknas med i utbytet. Ett utbyte nära 100 % räcker inte som bevis, så vi tittar också i lupp efter korn av fel ämne.'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
