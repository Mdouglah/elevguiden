/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Område: Tekniska lösningar (teknik åk 7) */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2, w = 2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return LIN(r(x1), r(y1), r(bx), r(by), w) + `<polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const YTA = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>`;
const RUTA = (x, y, b, h, ...t) => YTA(x, y, b, h) + t.map((s, i) => TXT(x + b / 2, y + h / 2 + 5 + (i - (t.length - 1) / 2) * 17, s)).join('');

/* ---------- Del 1: Sensorer och styrning ---------- */
/* Kurva i ett rutnät. T(tid) och V(värde) räknas om till bildpunkter. */
const kurva = (p, X, Y, mer = '') => `<polyline points="${p.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" ${mer}/>`;
const JAS = (() => { const X = t => 40 + t * 20, Y = v => 130 - (v - 25) * 10; let s = '';
  for (const v of [25, 30, 35]) s += LIN(40, Y(v), 280, Y(v), 0.8, v > 25 ? 'stroke-dasharray="4 4"' : '') + TXT(33, Y(v) + 5, String(v), 'end');
  for (let t = 0; t <= 12; t += 2) s += TXT(X(t), 148, String(t));
  return SVG(172, 'Diagram över temperaturen i ett jässkåp under 12 timmar. Temperaturen är 35 grader vid 0, 4, 8 och 12 timmar. Den är 30 grader vid 3, 7 och 11 timmar. Mellan de tiderna går kurvan rakt.',
    s + kurva([[0,35],[3,30],[4,35],[7,30],[8,35],[11,30],[12,35]], X, Y) + TXT(5, 14, 'Temperatur (°C)', 'start') + TXT(160, 167, 'Tid (timmar)')); })();
const HISS = SVG(150, 'Två kurvor visar hur högt en hiss är, från start tills den står still. Ett streckat streck visar golvets höjd. Kurva A stiger snabbt, passerar golvet, sjunker under det och svänger några gånger innan den stannar. Kurva B stiger långsammare och stannar precis vid golvet.',
  [0, 150].map((dx, i) => LIN(dx + 12, 125, dx + 138, 125, 1) + LIN(dx + 12, 125, dx + 12, 20, 1) + LIN(dx + 12, 60, dx + 138, 60, 1.2, 'stroke-dasharray="5 4"') + TXT(dx + 75, 145, 'AB'[i])).join('')
  + `<path d="M12 125 C 25 125 32 30 46 30 S 60 82 72 82 S 86 48 96 48 S 108 64 118 62 L 138 60" fill="none" stroke="currentColor" stroke-width="2.5"/>`
  + `<path d="M162 125 C 180 125 195 60 240 60 L 288 60" fill="none" stroke="currentColor" stroke-width="2.5"/>` + TXT(150, 14, 'Streckat = golvets höjd'));

const F1 = [
  V('Figuren visar delarna i en handtork på en toalett. Vad ska stå i rutan med frågetecken?', 'En styrenhet som startar fläkten',
    [['En fläkt till som värmer luften','Fläkten finns redan sist i kedjan. Vad måste hända mellan sensorn och fläkten?'],['En sensor till som mäter ljud','Handtorken vet redan att händerna är där. Vem bestämmer vad som ska hända då?']],
    ['Vad behövs mellan att något märks och att något händer?','Följ pilarna. Rutan tar emot en signal och skickar en ny.'],
    'Sensorn märker händerna. Styrenheten tar emot signalen och bestämmer att fläkten ska starta.',
    SVG(80, 'Tre rutor med pilar från vänster till höger. I den första står det: sensor, märker händer. I den andra står ett frågetecken. I den tredje står det: fläkt, blåser.', RUTA(4, 15, 84, 50, 'Sensor:', 'händer') + PIL(90, 40, 116, 40) + RUTA(118, 15, 64, 50, '?') + PIL(184, 40, 210, 40) + RUTA(212, 15, 84, 50, 'Fläkt:', 'blåser'))),
  V('Ett system vattnar tomater. En mätare känner hur fuktig jorden är. En liten dator bestämmer. En ventil öppnas, så att vattnet rinner. Vilken del är ställdonet, alltså den som utför arbetet?', 'Ventilen',
    [['Mätaren i jorden','Mätaren känner av jorden. Vilken del ändrar något?'],['Den lilla datorn','Datorn tar beslutet. Vilken del gör det som datorn har bestämt?']],
    ['Vilken av delarna får vattnet att börja rinna?','Sortera delarna: en känner av, en bestämmer och en gör.'],
    'Ventilen utför arbetet. Mätaren är sensorn och datorn är styrenheten.'),
  V('Skärmen på en mobil blir ljusare när någon går ut i solen. Den blir mörkare när personen går in i ett dunkelt rum. Vad känner sensorn av?', 'Ljuset runt mobilen',
    [['Vad klockan är','Personen kan gå in och ut mitt på dagen. Vad är det som ändras då?'],['Hur varm skärmen är','Skärmen ändras direkt i dörren. Vad skiljer solen från det dunkla rummet mest?']],
    ['Vad är det som ändras runt mobilen när personen går in?','Leta efter något som ändras lika snabbt som skärmen gör.'],
    'En ljussensor mäter hur starkt ljuset är runt mobilen. Styrenheten ändrar sedan skärmens ljusstyrka.'),
  O('En robotdammsugare kör in i ett stolsben. Ordna det som händer.',
    ['Styrenheten bestämmer att roboten ska backa.','Knappen bakom robotens stötfångare trycks in.','Hjulens motorer börjar snurra baklänges.','En signal går från knappen till styrenheten.'], 'BDAC',
    ['Vad är det allra första som ändras när roboten stöter emot?','Något känns av, en signal går, något bestäms och något utförs.'],
    'Knappen är sensorn och trycks in (B). Signalen går till styrenheten (D). Den bestämmer (A), och motorerna utför (C).',
    'Kan motorerna backa innan styrenheten har fått veta något? Vad måste komma först?'),
  T('En smart ugn mäter hela tiden hur varm den är. Om den blir för kall ökar den värmen. Systemet använder alltså sitt eget resultat för att rätta sig. Vad kallas det?', 'återkoppling', ['återkopplingen','reglering','regleringen','feedback','reglering med återkoppling','återkopplad','återkopplat','självreglering','en reglering'],
    [['sensor','Sensorn är delen som mäter. Vad kallas det när mätningen används för att rätta sig?'],['styrning','Styrning kan ske utan att resultatet mäts. Vilket ord visar att resultatet kommer tillbaka?']],
    ['Vad händer med uppgiften om hur varm ugnen har blivit?','Uppgiften går tillbaka till styrenheten. Ordet börjar på å.'],
    'Det heter återkoppling. När ett system mäter sitt resultat och rättar sig kallas det också reglering.', 'Uppgiften om resultatet går tillbaka till styrenheten. Vilket ord i förklaringen handlar om det?'),
  V('Tre torktumlare stannar av olika skäl. Vilken av dem mäter sitt eget resultat?', 'Den som stannar när kläderna är torra',
    [['Den som stannar efter precis 60 minuter','Vad händer om kläderna fortfarande är blöta efter 60 minuter?'],['Den som stannar när någon trycker på stopp','Vem är det som bestämmer där, maskinen eller en människa?']],
    ['Vad är resultatet som en torktumlare ska ge?','Fråga vid varje maskin: Vet den hur fuktiga kläderna är?'],
    'Resultatet är torra kläder. En maskin som mäter fukten vet när det är klart. En klocka vet bara hur lång tid som har gått.'),
  N('En odling har fem krukor. Varje kruka har en egen fuktsensor och en egen ventil. Ventilen öppnas när fukten är under 30 procent. Hur många krukor får vatten?', 2,
    [[3,'Ligger 30 procent under gränsen, eller precis på den?'],[1,'Du har hittat den torraste krukan. Finns det någon mer under gränsen?']],
    ['Vilka staplar slutar före 30?','Läs regeln noga: Den säger under 30, inte 30 eller lägre.'],
    'Kruka B har 20 procent och kruka D har 10 procent. C ligger precis på gränsen och får inget vatten.',
    STAPLAR('Fukt i jorden', 'procent', 50, 10, [['Kruka A',40],['Kruka B',20],['Kruka C',30],['Kruka D',10],['Kruka E',50]])),
  V('En bil kör fram till bommen vid en parkering. Skylten visar ”Välkommen”, och styrenheten skickar en signal om att bommen ska öppnas. Men bommen står still. Var finns felet troligast?', 'I motorn som lyfter bommen',
    [['I sensorn som märker bilen','Skylten hälsade välkommen. Har systemet då märkt bilen eller inte?'],['I programmet som bestämmer','Signalen skickades. Har beslutet tagits eller inte?']],
    ['Vilka steg i systemet har redan fungerat?','Stryk de delar som bevisligen har gjort sitt. Vad är kvar?'],
    'Bilen märktes, och beslutet togs. Det som inte hände var själva arbetet. Därför letar man först vid motorn.'),
  V('Vid ett övergångsställe finns en knapp för den som går. Den gröna gubben tänds inte direkt när någon trycker. Vad behövs styrenheten till?', 'Den väntar tills bilarna har fått rött',
    [['Den mäter hur hårt någon trycker','Blir det grönt fortare om man trycker hårdare? Vad måste vara klart innan någon går?'],['Den räknar hur många som ska gå','Ljuset ändras även för en enda person. Vad måste hända med bilarna först?']],
    ['Vad skulle hända om den gröna gubben tändes direkt?','Tänk på alla lampor i korsningen, inte bara på din egen.'],
    'Styrenheten håller reda på alla lampor. Den ser till att bilarna har rött innan den gröna gubben tänds.'),
];
const F2 = [
  V('Figuren visar en farthållare, som håller en bil i den fart som föraren har valt. Vad visar pilen med frågetecken?', 'Hur fort bilen kör just nu',
    [['Hur fort föraren vill köra','Den önskade farten kommer in från vänster. Var börjar pilen med frågetecken?'],['Hur mycket energi som är kvar','Pilen börjar vid bilens fart. Vad behöver styrenheten för att kunna jämföra?']],
    ['Vad måste styrenheten veta för att kunna rätta farten?','Se var pilen börjar och var den slutar.'],
    'Den uppmätta farten går tillbaka till styrenheten. Den jämförs med den valda farten. Det är återkoppling.',
    SVG(140, 'Tre rutor i rad med pilar emellan: styrenhet, motor och bilens fart. In till styrenheten kommer en pil med texten vald fart. Från bilens fart går en pil under rutorna tillbaka till styrenheten. Vid den står ett frågetecken.', TXT(4, 18, 'Vald fart', 'start') + PIL(24, 24, 24, 42) + RUTA(4, 44, 88, 44, 'Styrenhet') + PIL(94, 66, 118, 66) + RUTA(120, 44, 60, 44, 'Motor') + PIL(182, 66, 206, 66) + RUTA(208, 44, 88, 44, 'Bilens fart') + LIN(252, 90, 252, 118) + LIN(252, 118, 48, 118) + PIL(48, 118, 48, 91) + TXT(150, 135, '?'))),
  V('En drönare ska hålla höjden 20 meter. En vindstöt trycker ner den till 18 meter. Systemet har återkoppling. Vad händer då?', 'Mätningen gör att motorerna får mer fart',
    [['Drönaren väntar tills vinden har lagt sig','Vad händer med höjden om drönaren bara väntar? Vad är mätningen till för?'],['Målet ändras så att 18 meter blir rätt höjd','Vem har bestämt målet? Är det målet eller höjden som ska rättas?']],
    ['Vilka två tal jämför styrenheten med varandra?','Drönaren är 2 meter för låg. Vad måste ändras för att den ska stiga?'],
    'Sensorn mäter 18 meter, men målet är 20. Styrenheten märker skillnaden och ökar motorernas fart tills höjden stämmer.'),
  V('Läs tabellen. Vilket av systemen har återkoppling?', 'Pumpen',
    [['Trapplampan','Vet lampan om någon fortfarande går i trappan när tiden är slut?'],['Skolklockan','Ändrar sig klockan om eleverna redan har gått ut?']],
    ['Vilket system tar reda på hur det har gått?','Två av systemen följer bara en tid. Vad följer det tredje?'],
    'Pumpen stannar när tanken är full. Den mäter alltså sitt eget resultat. Lampan och skolklockan följer bara tiden.',
    TABELL('Tre system', ['System','Vad som styr'], [['Trapplampan','Lyser i 3 minuter efter ett tryck'],['Pumpen','Går tills vattnet i tanken når ett märke'],['Skolklockan','Ringer klockan 9.40 varje dag']])),
  N('Ett bageri har ett jässkåp för deg. Värmen slås på när temperaturen har sjunkit till 30 grader. Den stängs av när det är 35 grader. Hur många gånger slås värmen på i diagrammet?', 3,
    [[4,'Du har kanske räknat topparna. Slås värmen på vid 35 grader eller vid 30?'],[5,'Du har räknat alla ställen där kurvan vänder. Vid vilka av dem slås värmen på?'],[6,'Slås värmen på eller av när kurvan når 35 grader?']],
    ['Vad gör kurvan precis efter att värmen har slagits på?','Leta efter ställen där kurvan slutar sjunka och börjar stiga.'],
    'Kurvan vänder uppåt vid 30 grader tre gånger: efter 3, 7 och 11 timmar.', JAS),
  T('Motorer, ventiler och elektriska lås kan ha samma uppgift i ett styrsystem: de utför det som styrenheten har bestämt. Vad heter en sådan del?', 'ställdon', ['ställdonet','ett ställdon','ställdonen','aktuator','aktuatorer','manöverdon','ställdonsdel'],
    [['sensor','En sensor känner av något. Vad heter delen som gör något?'],['styrenhet','Styrenheten bestämmer. Vad heter delen som lyder?'],['motor','En motor är ett exempel. Vad är det gemensamma namnet för alla tre?']],
    ['Vad heter den tredje delen i ett styrsystem, efter den som känner av och den som bestämmer?','Ordet är sammansatt av två delar. Det slutar på -don.'],
    'Delen heter ställdon. Den gör om styrenhetens signal till något som händer.', 'Leta i förklaringen efter delen som utför arbetet. Vad heter den?'),
  V('Fläkten i ett klassrum går mellan klockan 8 och 16. Den blåser lika mycket i ett tomt rum som i ett fullt. Människor andas ut koldioxid. Vilken sensor skulle göra att fläkten passar bättre?', 'En som mäter koldioxid i luften',
    [['En som mäter hur fort fläkten går','Då vet systemet hur fläkten mår. Vet det om rummet är fullt?'],['En som mäter ljuset från fönstren','Släpper fönstren in mer ljus när det är många i rummet?']],
    ['Vad i rummet ändras när många är där?','Läs meningen om vad människor andas ut en gång till.'],
    'Koldioxiden ökar när många andas i rummet. Då kan fläkten blåsa mer. När rummet är tomt kan den gå långsamt.'),
  V('En hiss piper och står stilla när för många har klivit på. När någon går ut stängs dörrarna och hissen åker. Vad har styrenheten gjort?', 'Jämfört vikten med en gräns',
    [['Räknat hur många som står i hissen','Tio barn och tio vuxna väger olika. Vad är det som hissens motor måste orka?'],['Gjort motorn starkare än förut','Hissen åkte när någon gick ut. Var det motorn eller lasten som ändrades?']],
    ['Vad ändrades i hissen när en person gick ut?','Styrenheten har ett bestämt värde i minnet. Vad mäts mot det värdet?'],
    'En sensor mäter hur mycket lasten väger. Styrenheten jämför med hissens gräns. Är lasten för tung får motorn inte starta.'),
  O('En solpanel vrider sig efter solen med hjälp av återkoppling. Ordna det som händer.',
    ['Mätaren mäter igen, och panelen står nu rätt.','Styrenheten räknar ut hur mycket panelen ska vridas.','Mätaren känner att solen lyser snett mot panelen.','Motorn vrider panelen.'], 'CBDA',
    ['Vilken av raderna kan hända utan att något annat har hänt först?','Orden ”igen” och ”nu” visar vilken rad som hör till slutet.'],
    'Mätaren känner att panelen står snett (C). Styrenheten räknar (B), och motorn vrider (D). Sedan kontrolleras resultatet (A).',
    'Kan motorn vrida rätt innan någon har räknat ut hur mycket? Vad måste komma före?'),
  V('Idris duschar. Vattnet känns för kallt, så Idris vrider på kranen, känner efter och vrider lite till. Idris är en del av en reglering. Vad motsvarar sensorn?', 'Huden som känner vattnet',
    [['Hjärnan som bestämmer','Hjärnan jämför och tar beslut. Hur får den veta hur varmt vattnet är?'],['Handen som vrider på kranen','Handen utför arbetet. Vad i kroppen känner av resultatet?']],
    ['Vad i kroppen märker att vattnet är för kallt?','Para ihop: känna av, bestämma och utföra. Vilken kroppsdel gör vad?'],
    'Huden känner av temperaturen, som en sensor. Hjärnan bestämmer, som en styrenhet. Handen utför arbetet.'),
];
const F3 = [
  N('En drönare ska stiga till 20 meter. Vid varje mätning räknar den ut hur mycket som saknas. Sedan stiger den hälften av det. Nu är den på 4 meter. Efter hur många mätningar är den på 18 meter?', 3,
    [[2,'Räkna ut höjden efter två mätningar. Är den redan 18 meter?'],[4,'Har du räknat med startläget som en mätning? Vilken höjd ger den första?'],[14,'Det är antalet meter som ska stigas. Hur många steg behövs?']],
    ['Hur många meter saknas när drönaren är på 4 meter?','Räkna ut höjden efter den första mätningen. Räkna sedan ut hur mycket som saknas igen.'],
    'Det saknas 16 meter, så den stiger 8 till 12 meter. Sedan stiger den 4 till 16 meter och 2 till 18 meter. Det är tre mätningar.'),
  N('En klubb väljer hur fotbollsplanen ska vattnas. Tabellen visar kostnaderna. Efter hur många hela år har systemet med fuktsensor kostat mindre sammanlagt än systemet med klocka?', 2,
    [[1,'Räkna ut summan för båda efter ett år. Vilket har kostat mest då?'],[3,'Det stämmer efter tre år också. Händer det redan tidigare?'],[1.5,'Då är kostnaden precis lika. Hur många hela år behövs?']],
    ['Hur mycket billigare är systemet med fuktsensor varje år?','Räkna ut hela kostnaden efter ett år och efter två år för båda systemen.'],
    'Efter ett år: klocka 11 000 kr, fuktsensor 13 000 kr. Efter två år: klocka 20 000 kr, fuktsensor 18 000 kr.',
    TABELL('Två system (skrivet för övningen)', ['System','Köpa','Vatten per år'], [['Klocka','2 000 kr','9 000 kr'],['Fuktsensor','8 000 kr','5 000 kr']])),
  V('En sensor tänder en lampa på en husvägg när det är mörkt. Den släcker lampan när det är ljust. Sensorn sitter precis under lampan. På kvällen tänds och släcks lampan om och om igen. Varför?', 'Lampans eget ljus når sensorn',
    [['Skymningen växlar mellan ljus och mörker','Blir det ljust och mörkt flera gånger på en kväll? Vad ändras varje gång lampan tänds?'],['Lampan tar strömmen från sensorn','Då skulle lampan bara vara släckt. Vad känner sensorn av när lampan lyser?']],
    ['Vad mäter sensorn precis efter att lampan har tänts?','Följ en runda: mörkt, lampan tänds, sensorn mäter igen. Vad händer sedan?'],
    'När lampan tänds tror systemet att det är dag och släcker. Då blir det mörkt, och lampan tänds igen. Sensorn måste flyttas.'),
  V('En sensor mäter vikten på det som en lyftkran lyfter. Kabeln till sensorn går av, så styrenheten får ingen signal. Vad bör systemet vara byggt för att göra?', 'Stoppa lyftet och varna föraren',
    [['Räkna lasten som noll kilo','Vad händer om lasten i själva verket är för tung? Är ingen signal samma sak som ingen last?'],['Använda den senaste vikten','Den kan gälla en helt annan last. Hur kan systemet veta om den stämmer?']],
    ['Vilket val är säkert även om lasten är mycket tung?','Systemet vet inte vad lasten väger. Vad är värst: att vänta eller att ta fel?'],
    'Ett bra system blir säkert när en del går sönder. Vet kranen inte vikten är det säkrast att stanna och säga till.'),
  V('Styrning utan återkoppling mäter inte resultatet. Den är enklare och billigare. I vilket av fallen räcker den?', 'En skylt ska lysa mellan klockan 17 och 23',
    [['En ugn för lera ska hålla 1 000 grader','Vad händer med temperaturen när någon öppnar luckan? Märker systemet det?'],['En båt ska hålla rätt kurs i sidvind','Vinden ändrar sig hela tiden. Hur vet båten att den har hamnat snett?']],
    ['I vilket fall finns det inget som stör resultatet?','Fråga vid varje fall: Måste systemet mäta hur det gick?'],
    'Skylten följer bara klockan, och inget behöver rättas. Ugnen och båten störs utifrån. De måste mäta och rätta sig.'),
  V('En hiss ska stanna i höjd med golvet. Kurvorna visar hissens höjd med två olika program. Vilket program är bäst för den som åker med rullstol?', 'B, för hissen åker aldrig förbi golvet',
    [['A, för hissen når golvets höjd först','A är framme först, men vad händer direkt efter det?'],['A, för hissen rättar sig flera gånger','Hur känns det i hissen när den åker upp och ner innan den stannar?']],
    ['Vad gör kurva A efter att den har korsat den streckade linjen?','Tänk på när dörren kan öppnas och hur golvet ligger då.'],
    'Program A rättar för mycket, så hissen svänger upp och ner. Program B närmar sig lugnt och stannar jämnt med golvet.', HISS),
  V('I en vattentank finns en flottör, ett föremål som flyter. När vattnet stiger lyfter flottören en arm. Armen stänger ventilen när tanken är full. Inget i tanken drivs med el. Är det här reglering?', 'Ja, för vattnets höjd styr ventilen',
    [['Nej, för reglering kräver en dator','Vad gör flottören som en sensor annars gör? Påverkar resultatet ventilen?'],['Nej, för ventilen stängs efter en viss tid','Vad är det som får armen att röra sig: en klocka eller vattnet?']],
    ['Vad är resultatet i systemet, och vad händer när det ändras?','Vid reglering går resultatet tillbaka och påverkar systemet. Följ flottören, armen och ventilen.'],
    'Flottören känner av hur högt vattnet står. Armen för det vidare till ventilen. Resultatet styr alltså systemet, och det är återkoppling. Reglering fanns långt före datorerna.'),
  V('Ett flygplan har tre sensorer som mäter höjden. Två visar 900 meter och en visar 1 400 meter. Styrenheten använder det värde som minst två sensorer är överens om. Vad är den största nyttan med tre sensorer?', 'Systemet märker om en sensor visar fel',
    [['Höjden mäts tre gånger så fort som med en','Handlar texten om hur fort det går? Vad gör styrenheten när ett värde skiljer sig?'],['Medelvärdet av de tre blir alltid rätt höjd','Räkna medelvärdet av 900, 900 och 1 400. Är det höjden som två av sensorerna visar?']],
    ['Vad hade styrenheten vetat om det bara fanns en sensor?','Två sensorer som visar olika säger att något är fel. Vad får man veta mer med en tredje?'],
    'Två sensorer visar 900 meter. Då är det troligast att den tredje visar fel, och systemet kan bortse från den. Med bara en sensor hade ingen märkt felet.'),
  V('En markis är ett tak av tyg som skyddar mot sol. Den styrs av två regler. Regel 1: Fäll ut när solen skiner. Regel 2: Fäll in när vinden är över 10 m/s. En solig dag blåser det 12 m/s, och markisen åker ut och in hela tiden. Vilken ändring är bäst?', 'Fäll ut bara om det är sol och svag vind',
    [['Ta bort regeln om stark vind helt och hållet','Då slutar den åka fram och tillbaka. Men vad kan hända med tyget i blåsten?'],['Låt regel 2 läsas före regel 1 varje gång','Båda reglerna gäller fortfarande. Vad händer när den andra regeln läses?']],
    ['Vad säger regel 1 och regel 2 en dag som är både solig och blåsig?','Reglerna säger emot varandra. Hur kan en regel ta hänsyn till båda sensorerna?'],
    'Reglerna krockar när det är både sol och hård vind. Om regel 1 också kräver svag vind kan bara en regel gälla åt gången.'),
];

/* ---------- Del 2: Materialens egenskaper ---------- */
const HANG = SVG(140, 'En hängmatta hänger mellan två stolpar. Ett rep går från varje stolpe till hängmattan. En pil pekar rakt ner mitt på hängmattan.',
  LIN(30, 15, 30, 130, 6) + LIN(270, 15, 270, 130, 6) + LIN(10, 130, 290, 130, 1.5) + LIN(30, 30, 85, 62, 2) + LIN(270, 30, 215, 62, 2) + `<path d="M85 62 Q150 108 215 62" fill="none" stroke="currentColor" stroke-width="5"/>` + PIL(150, 40, 150, 82) + TXT(62, 38, 'rep', 'start') + TXT(238, 38, 'rep', 'end'));
const MAST = SVG(150, 'En rak mast står på marken. Från toppen går en spänd lina snett ner till marken på varje sida.',
  LIN(150, 20, 150, 130, 7) + LIN(150, 22, 60, 130, 1.8) + LIN(150, 22, 240, 130, 1.8) + LIN(20, 131, 280, 131, 1.5) + TXT(162, 95, 'mast', 'start') + TXT(80, 70, 'lina', 'end') + TXT(220, 70, 'lina', 'start'));
const BALKONG = SVG(150, 'En balkong av betong sedd från sidan. Den sitter fast i en vägg till vänster och har inget stöd till höger. En pil trycker neråt nära ytterkanten. Två streckade linjer inne i betongen visar var stålet kan ligga: A nära ovansidan och B nära undersidan.',
  `<rect x="20" y="15" width="40" height="125" fill="none" stroke="currentColor" stroke-width="2"/>` + `<rect x="60" y="60" width="190" height="44" fill="none" stroke="currentColor" stroke-width="2"/>` + LIN(30, 71, 242, 71, 2, 'stroke-dasharray="7 5"') + LIN(30, 93, 242, 93, 2, 'stroke-dasharray="7 5"') + TXT(262, 76, 'A') + TXT(262, 98, 'B') + PIL(225, 20, 225, 57) + TXT(40, 45, 'vägg') + TXT(155, 125, 'balkong'));
const TRESTOD = SVG(140, 'En lång betongbalk ligger på tre stöd: ett i varje ände och ett i mitten. En pil trycker neråt mitt emellan varje par av stöd. Vid mittstödet är två punkter märkta: A nära ovansidan och B nära undersidan.',
  `<rect x="15" y="50" width="270" height="40" fill="none" stroke="currentColor" stroke-width="2"/>` + [25, 150, 275].map(x => `<polygon points="${x},91 ${x - 11},111 ${x + 11},111" fill="currentColor"/>`).join('') + PIL(87, 12, 87, 47) + PIL(213, 12, 213, 47) + `<circle cx="150" cy="58" r="3.5" fill="currentColor"/><circle cx="150" cy="82" r="3.5" fill="currentColor"/>` + TXT(162, 64, 'A', 'start') + TXT(162, 86, 'B', 'start') + TXT(150, 131, 'mittstöd'));
const GUNGA = SVG(165, 'En gungställning. A är den vågräta bjälken upptill. B är en kedja som håller sitsen. C är ett av benen som står på marken.',
  LIN(60, 30, 240, 30, 7) + LIN(60, 30, 35, 145, 5) + LIN(60, 30, 85, 145, 5) + LIN(240, 30, 215, 145, 5) + LIN(240, 30, 265, 145, 5) + LIN(130, 33, 130, 115, 1.8, 'stroke-dasharray="3 4"') + LIN(170, 33, 170, 115, 1.8, 'stroke-dasharray="3 4"') + LIN(124, 117, 176, 117, 5) + LIN(10, 147, 290, 147, 1.5) + TXT(150, 18, 'A') + TXT(182, 80, 'B') + TXT(268, 90, 'C'));
const FIBER = SVG(130, 'Två lika stora träbitar dras åt vänster och höger. I bit A går träets fibrer vågrätt, från ände till ände. I bit B går fibrerna lodrätt, tvärs över biten.',
  [0, 1].map(i => { const y = 14 + i * 62; let s = `<rect x="80" y="${y}" width="140" height="42" fill="none" stroke="currentColor" stroke-width="2"/>` + PIL(72, y + 21, 36, y + 21) + PIL(228, y + 21, 264, y + 21) + TXT(14, y + 26, 'AB'[i]);
    if (i === 0) for (let k = 1; k < 6; k++) s += LIN(84, y + k * 7, 216, y + k * 7, 0.9); else for (let k = 1; k < 20; k++) s += LIN(80 + k * 7, y + 4, 80 + k * 7, y + 38, 0.9); return s; }).join(''));

const M1 = [
  V('Någon lägger sig i hängmattan i figuren. Vad händer med repen?', 'De dras ut',
    [['De trycks ihop','Vad skulle hända med ett rep som trycks från båda hållen? Är repen slaka eller spända?'],['Ingen kraft verkar på dem','Vad håller hängmattan uppe när någon ligger i den?']],
    ['Blir repen slaka eller spända?','Tänk dig att du håller i repet i stället för stolpen. Åt vilket håll känns det?'],
    'Tyngden drar i repen, så de blir spända. Därför måste repen ha god draghållfasthet.', HANG),
  V('En bänkskiva av granit har använts i tio år. Knivar och skålar har inte gett några repor. Vilken egenskap hos graniten visar det?', 'Hårdhet',
    [['Elasticitet','Elasticitet handlar om att gå tillbaka till sin form. Vad är det som graniten har stått emot?'],['Draghållfasthet','Drar någon isär bänkskivan? Vad gör en kniv mot ytan?']],
    ['Vad gör en kniv mot en mjuk yta?','Leta efter egenskapen som handlar om repor och intryck.'],
    'Hårdhet är hur bra ett material står emot repor och intryck. Granit är hårt.'),
  V('Ett elastiskt material går tillbaka till sin form när kraften försvinner. Vilken av sakerna måste vara elastisk för att fungera?', 'Resåren i en strumpa',
    [['Tallriken på ett bord','Ska en tallrik ändra form när man använder den?'],['Nyckeln till ett lås','Vad händer i låset om nyckeln ändrar form?']],
    ['Vilken av sakerna ska ändra form när den används?','Tänk på vad som händer när saken tas på och av.'],
    'Resåren töjs ut och drar sig sedan ihop igen. Därför sitter strumpan kvar på benet.'),
  V('En hög mur är byggd av tegelstenar. Vilken egenskap är viktigast för stenarna längst ner?', 'Tryckhållfasthet',
    [['Draghållfasthet','Drar något i stenarna, eller ligger något ovanpå dem?'],['Elasticitet','Ska stenarna fjädra när muren står där? Vad måste de orka bära?']],
    ['Vad finns ovanför den nedersta raden?','Tänk på åt vilket håll tyngden från de andra stenarna verkar.'],
    'Alla stenar ovanför trycker på den nedersta raden. Därför måste de stenarna tåla stort tryck.'),
  T('Ett tunt knäckebröd går rakt av. Det böjs inte först. Vilket ord beskriver ett material som går sönder på det sättet?', 'spröd', ['sprött','spröda','skör','skört','sköra','bräcklig','bräckligt'],
    [['hård','Ett hårt material får inte repor. Vilket ord handlar om att gå av utan att böjas?'],['mjuk','Ett mjukt material ger efter. Gör knäckebrödet det?'],['torr','Brödet är torrt, men vad heter egenskapen som även glas har?']],
    ['Vad heter motsatsen till ett segt material?','Glas och porslin har samma egenskap. Ordet börjar på sp.'],
    'Brödet är sprött. Det går av utan att böjas först.', 'Leta i förklaringen efter ordet om material som går av utan att böjas. Vilket är det?'),
  N('Diagrammet visar hur stor last fyra linor tål innan de går av. En låda på 45 kg ska hänga i en av dem. Hur många av linorna håller?', 2,
    [[3,'En av de tre tål bara 40 kg. Räcker det till lådan?'],[4,'Läs av varje stapel. Når alla längre än 45?'],[1,'Du har kanske valt den starkaste. Vilka fler håller?']],
    ['Var på axeln ligger 45?','Läs av varje stapel och jämför med lådans vikt.'],
    'Lina 2 tål 50 kg och lina 4 tål 60 kg. De andra två tål mindre än 45 kg.',
    STAPLAR('Största last (för övningen)', 'kg', 60, 20, [['Lina 1',30],['Lina 2',50],['Lina 3',40],['Lina 4',60]])),
  V('Figuren visar en mast med två spända linor. Vilken del trycks ihop?', 'Masten',
    [['Linorna','Kan en lina hålla emot om den trycks ihop, eller blir den slak?'],['Både masten och linorna','Linorna är spända. Vad betyder det för kraften i dem?']],
    ['Åt vilket håll drar linorna i toppen?','En spänd lina dras. Vad händer då med det som linorna drar neråt mot marken?'],
    'Linorna drar toppen neråt. Därför trycks masten ihop mot marken. Masten behöver tåla tryck och linorna behöver tåla drag.', MAST),
  V('Huvudet på en hammare är av stål och skaftet är av trä. Varför är huvudet inte också av trä?', 'Spiken skulle göra märken i träet',
    [['Träet skulle dras isär av spiken','Drar spiken i hammaren, eller slår de mot varandra?'],['Träet skulle studsa tillbaka som gummi','Är trä så elastiskt? Vad händer med en mjuk yta som slås mot stål?']],
    ['Vad händer när ett mjukt material slås mot ett hårt?','Jämför hårdheten hos trä med hårdheten hos en spik.'],
    'Spiken är hårdare än trä och skulle trycka in märken i det. Stålet i huvudet är minst lika hårt som spiken.'),
  O('Ett hårdare material repar ett mjukare. Raderna berättar vad som hände när fyra mineral ritsades mot varandra. Ordna mineralen från det mjukaste till det hårdaste.',
    ['Talk: repas av alla de andra','Kvarts: repar alla de andra','Kalkspat: repar bara ett av de andra','Fältspat: repas bara av ett av de andra'], 'ACDB',
    ['Vilket mineral kan inte repa något av de andra?','Räkna hur många av de andra som varje mineral kan repa.'],
    'Talk repar inget (A). Kalkspat repar ett (C). Fältspat repar två (D). Kvarts repar alla tre (B).',
    'Hur många andra mineral repar det som du satte först? Vilket borde repa flest?'),
];
const M2 = [
  V('Balkongen i figuren är av betong och sitter fast i väggen. Betong tål tryck men spricker när den dras. Stålstänger i betongen kan ta emot draget. Var ska de ligga?', 'Vid A, nära ovansidan',
    [['Vid B, nära undersidan','Så är det i en balk som vilar på två stöd. Vad håller balkongen uppe?'],['Det spelar ingen roll var','Vad händer med ovansidan och undersidan när ytterkanten trycks ner?']],
    ['Vilken sida av balkongen blir längre när ytterkanten trycks ner?','Tänk dig ett suddgummi som sitter fast i ena änden. På vilken sida öppnar sig en spricka?'],
    'När ytterkanten trycks ner sträcks ovansidan ut och undersidan trycks ihop. Stålet läggs där betongen dras.', BALKONG),
  V('En gammal bro är byggd som en båge av huggna stenar, utan murbruk. Sten tål tryck men inte drag. Varför håller bågen ändå?', 'Stenarna pressas mot varandra',
    [['Stenarna drar i varandra','Vad skulle hända i skarven mellan två lösa stenar om de drogs isär?'],['Stenarna fjädrar när någon går','Är sten elastisk så att man märker det? Vad gör bågens form med tyngden?']],
    ['Vad gör tyngden uppifrån med stenarna i en båge?','Varje sten är lite bredare upptill. Kan den falla mellan sina grannar?'],
    'I bågen förs tyngden från sten till sten ut mot sidorna. Alla skarvar trycks ihop. Sten tål just tryck.'),
  N('En fjäder är 10 cm lång. Olika laster hängs i fjädern och tas sedan bort. Vilken är den största lasten i kg där fjädern fortfarande är elastisk?', 3,
    [[5,'Det är den största lasten. Blev fjädern 10 cm igen efteråt?'],[4,'Titta i den sista kolumnen. Är fjädern lika lång som från början?'],[1,'Fjädern är elastisk vid 1 kg. Finns det en större last där den också är det?']],
    ['Hur lång ska fjädern vara när lasten är borta, om den är elastisk?','Använd bara den sista kolumnen. Leta efter raden där något ändras.'],
    'Upp till 3 kg blir fjädern 10 cm igen. Vid 4 kg blir den 11 cm. Då har den ändrat form för gott.',
    TABELL('Test av en fjäder (för övningen)', ['Last','Med last','Efteråt'], [['1 kg','12 cm','10 cm'],['2 kg','14 cm','10 cm'],['3 kg','16 cm','10 cm'],['4 kg','19 cm','11 cm'],['5 kg','23 cm','13 cm']])),
  V('En flagga på en cykelkärra sitter på en tunn stång. Stången slår ofta i grenar. Den ska räta upp sig igen efteråt. Vilket material passar bäst?', 'Glasfiber',
    [['Mjuk aluminium','Stången går inte av. Men hur ser den ut efter några grenar?'],['Bränd lera','Vad händer med leran redan vid den första grenen?']],
    ['Vilken egenskap behöver stången när den slår i en gren?','Läs vad som händer både när biten böjs och när man släpper den.'],
    'Glasfibern böjs och går tillbaka. Den är elastisk. Aluminiumet blir kvar i sin nya form, och leran är spröd.',
    TABELL('Böjtest av stänger (för övningen)', ['Material','Vid böjning','När man släpper'], [['Glasfiber','böjs mycket','blir rak igen'],['Mjuk aluminium','böjs mycket','förblir böjd'],['Bränd lera','går av','två bitar']])),
  T('När ett golv av betong ska gjutas läggs först ett nät av stålstänger på plats. Betongen hälls sedan runt stålet. Vad kallas stålet inne i betongen?', 'armering', ['armeringen','armeringsjärn','armeringsstål','armeringsnät','armeringsstänger','armeringsjärnen','rebar'],
    [['balk','En balk är en bärande del. Vad heter stålet som gjuts in?'],['cement','Cement är pulvret som gör att betongen blir hård. Vad heter stålet inuti?'],['stål','Ja, det är av stål. Men vilket ord används när stålet ligger i betong?']],
    ['Vilket ord i förklaringen handlar om stål och betong tillsammans?','Ordet liknar ett äldre ord för rustning. Det börjar på ar.'],
    'Stålet kallas armering. Det tar emot drag, och betongen tar emot tryck.', 'Det finns ett eget ord för stål som gjuts in i betong. Leta i förklaringen. Vilket är det?'),
  V('Naima säger: ”Diamant är det hårdaste naturliga materialet. Då går den inte sönder av ett hammarslag.” Vad är fel i tanken?', 'Hårdhet gäller repor, inte slag',
    [['Diamant är egentligen ett mjukt material','Diamant kan repa nästan allt. Är den då mjuk?'],['Bara metaller kan vara riktigt hårda','Kvarts är ingen metall men repar stål. Vad betyder hårdhet?']],
    ['Vad mäter man när man mäter hårdhet?','Ett material kan ha flera egenskaper på samma gång. Vilken egenskap prövas av ett slag?'],
    'En diamant kan spricka av ett slag, fast den är mycket hård. Hårdhet och att tåla slag är två olika egenskaper.'),
  V('Ett företag gör packtejp. De vill mäta tejpens draghållfasthet. Vilket test ska de göra?', 'Hänga vikter i tejpen tills den går av',
    [['Ritsa i tejpen med allt hårdare nålar','Vad visar repor? Handlar det om drag eller om hårdhet?'],['Lägga vikter ovanpå en hel tejprulle','Dras tejpen då, eller trycks den ihop?']],
    ['Vad ska hända med tejpen i ett test av drag?','Tänk på åt vilket håll kraften verkar i varje test.'],
    'Draghållfasthet är hur mycket materialet tål att dras. Därför måste testet dra i tejpen och mäta kraften när den går av.'),
  V('Någon sitter på gungan i figuren. En av delarna böjs, så den både dras och trycks: på ena sidan dras den, på andra sidan trycks den. Vilken del är det?', 'Bjälken vid A',
    [['Kedjan vid B','Kedjan är spänd. Finns det någon sida av den som trycks ihop?'],['Benet vid C','Benet bär tyngden ner till marken. Vilken del hänger tyngden mitt på?']],
    ['Vilken del har stöd i ändarna och last i mitten?','Fundera på vad varje del gör: håller upp uppifrån, bär nerifrån eller ligger tvärs över.'],
    'Bjälken har stöd i ändarna och böjs neråt. Undersidan dras och ovansidan trycks. Kedjan dras. Benet trycks mest.', GUNGA),
  O('En konstruktör ska välja material till ett fäste för en basketkorg. Ordna arbetet.',
    ['Köpa in det valda materialet till alla fästen.','Ta reda på vilka krafter som verkar på fästet.','Testa provbitar av de material som finns på listan.','Göra en lista på material som borde tåla krafterna.'], 'BDCA',
    ['Vad måste konstruktören veta för att kunna välja bort något?','Fråga vid varje rad: Vad behöver redan vara gjort?'],
    'Först krafterna (B). De avgör vilka material som är möjliga (D). Provbitarna testas (C), och sedan köps det bästa in (A).',
    'Kan man testa materialen på en lista som inte finns? Vad måste komma före?'),
];
const M3 = [
  N('En vajer av stål väger 40 kg och tål 12 000 kg. En lina av plastfiber, lika lång, väger 5 kg och tål 6 000 kg. Jämför hur mycket de tål per kilo egen vikt. Hur många gånger så mycket tål plastlinan per kilo egen vikt?', 4,
    [[0.5,'Du har jämfört lasterna. Vad händer när du delar med linornas egen vikt?'],[2,'Vilken av linorna tål mest, och vilken väger minst? Vad blir last per kilo?'],[8,'Du har jämfört vikterna. Hur mycket tål varje kilo av linan?']],
    ['Hur många kilo tål stålvajern för varje kilo som den själv väger?','Räkna last / egen vikt för båda. Jämför sedan de två svaren.'],
    'Stål: 12 000 / 40 = 300. Plastfiber: 6 000 / 5 = 1 200. 1 200 / 300 = 4.'),
  V('En betongbalk ligger på tre stöd, och två laster trycker neråt. Var dras betongen vid mittstödet, så att det behövs armering, alltså stål?', 'Vid A, nära ovansidan',
    [['Vid B, nära undersidan','Mitt emellan stöden dras undersidan. Men hur böjs balken över mittstödet?'],['Ingenstans, för där finns ett stöd','Stödet bär balken. Men är balken rak eller böjd just där?']],
    ['Vilken form får balken när båda lasterna trycker ner?','Tänk dig en mjuk linjal över tre fingrar. Hur böjs den över fingret i mitten?'],
    'Balken böjs som en kulle över mittstödet. Då sträcks ovansidan. Mellan stöden är det tvärtom.', TRESTOD),
  V('En linbana på en lekplats har fyra delar. Vajern är av stål. Ett av materialvalen gör att delen snabbt nöts ner. Vilken del är det?', 'Hjulen',
    [['Stolparna','Stolparna står still. Vilken del rör sig hela tiden mot ett hårdare material?'],['Sitsen','Sitsen nöts lite av kläder. Vad rullar direkt mot stålet?'],['Vajern','Vajern rullas på av hjulen. Vilket av de två materialen är hårdast?']],
    ['Vilka två delar rör sig mot varandra?','Jämför hårdheten hos de delar som möts.'],
    'Hjulen är mjuka och rullar på en hård vajer. Då är det hjulen som slits. Hjul av ett hårdare material håller längre.',
    TABELL('Linbanan (för övningen)', ['Del','Material','Hårdhet'], [['Vajern','stål','hög'],['Hjulen','ren aluminium','låg'],['Stolparna','trä','låg'],['Sitsen','gummi','låg']])),
  V('En ring av gummi tätar en lucka på en forskningsstation. I verkstaden vid 20 grader var den tät och elastisk. På stationen vid −60 grader läcker den. Vilken slutsats är rimligast?', 'Materialet måste testas i den kyla där det används',
    [['Gummi kan aldrig användas för att täta luckor','Ringen fungerade i verkstaden. Vad skilde de två platserna åt?'],['Ringen var trasig redan när den lämnade verkstaden','Vad visade testet i verkstaden? Vad har ändrats sedan dess?']],
    ['Vad var olika i verkstaden och på stationen?','En egenskap kan ändras. Vad kan stark kyla göra med gummi?'],
    'I stark kyla blir gummi styvt och till slut sprött. Då följer det inte luckans form. Egenskaper gäller vid en viss temperatur.'),
  V('En smed ska göra en yxa som används till att klyva ved. Läs tabellen. Vilket stål passar bäst, och varför?', 'Stål 2, för det tål många slag',
    [['Stål 1, för det håller sig vasst längst','Eggen är vass länge. Men vad händer med yxan efter 40 slag?'],['Stål 1, för hårda material tål allt','Hur många slag tålde det hårdaste stålet i testet?']],
    ['Vilken påfrestning är störst när man klyver ved?','Varje stål är bra på en sak och sämre på en annan. Vad är viktigast för just en yxa?'],
    'En yxa utsätts för hårda slag. Stål 1 är hårdare men mer sprött. Stål 2 behöver slipas oftare men håller.',
    TABELL('Två sorters stål (för övningen)', ['Stål','Hårdhet','Slag innan det sprack'], [['Stål 1','mycket hög','40'],['Stål 2','ganska hög','över 5 000']])),
  V('Trä består av långa fibrer som sitter ihop sida vid sida. Fibrerna är starka, men de sitter svagare ihop med varandra. Vilken bit i figuren tål mest drag?', 'Bit A, som dras längs fibrerna',
    [['Bit B, som dras tvärs över fibrerna','Vad är det som måste gå sönder i B: fibrerna eller fogen mellan dem?'],['De tål lika mycket, för det är samma trä','Materialet är lika. Men dras det i fibrerna eller mellan dem?']],
    ['Vad måste gå av för att bit A ska dras isär?','Jämför med ett knippe sytråd. Dra i trådarnas ändar eller dra isär knippet.'],
    'I A måste själva fibrerna gå av. I B räcker det att fibrerna släpper från varandra. Trä är alltså olika starkt åt olika håll.', FIBER),
  N('Ett tak trycker med 24 000 kg på fyra pelare, lika mycket på varje. Pelarnas material får belastas med högst 50 kg på varje cm². Hur många cm² måste varje pelares yta vara minst, sedd uppifrån?', 120,
    [[480,'Det räcker till hela taket. Hur många pelare delar på lasten?'],[6000,'Det är antalet kilo på varje pelare. Hur många cm² behövs för det?'],[1920,'Du har kanske delat och multiplicerat med fyra åt fel håll. Får en pelare bära mer eller mindre än hela taket?']],
    ['Hur många kilo måste en enda pelare bära?','Varje cm² får bära 50 kg. Hur många sådana behövs?'],
    '24 000 / 4 = 6 000 kg på varje pelare. 6 000 / 50 = 120 cm².'),
  V('I flera delar av världen byggs hus av soltorkad lera som blandas med halm, alltså torra strån. Torr lera tål tryck men spricker när den dras. Vad gör halmen?', 'Stråna tar emot drag',
    [['Stråna gör leran hårdare','Skyddar strån mot repor? Vad är det leran inte tål?'],['Stråna gör leran vattentät','Suger strån upp vatten eller stöter de bort det? Vilken svaghet nämns i frågan?']],
    ['Vilken svaghet har leran, enligt frågan?','Tänk på hur man blandar betong med ett annat material av samma skäl.'],
    'Stråna är sega och håller ihop leran när den dras, ungefär som armering i betong. Två material kan täcka varandras svagheter.'),
  V('Tabellen visar hur stor kraft fyra material tål på lika stor yta. Tre av meningarna under tabellen stämmer. Vilken stämmer inte?', 'Mening 4',
    [['Mening 1','A och D tål mycket mer tryck än drag. Vad behöver en pelare tåla?'],['Mening 2','Jämför 90 med 45. Hur många gånger så mycket är det?'],['Mening 3','Läs raden för B. Skiljer sig de två talen?']],
    ['Vad behöver en pelare tåla, och vad behöver en lina tåla?','Kontrollera en mening i taget. Leta efter talen i tabellen.'],
    'Material D tål 150, men B tål 400. Mening 4 stämmer därför inte.',
    { figure: TABELL('Fyra material (för övningen)', ['Material','Drag','Tryck'], [['A','3','30'],['B','400','400'],['C','90','45'],['D','10','150']]).figure + RADER('A och D passar bättre i en pelare än i en lina.','C tål dubbelt så mycket drag som tryck.','B tål lika mycket drag som tryck.','D tål mest tryck av alla fyra.').figure }),
];

omrade({ arskurs:7, amne:'teknik', omrade:'tekniska-losningar', namn:'Tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak7-sensorer-och-styrning', spar:1, uppgift:F1[1] },
    { del:'teknik-ak7-materialens-egenskaper', spar:1, uppgift:M1[3] },
    { del:'teknik-ak7-sensorer-och-styrning', spar:1, uppgift:F1[5] },
    { del:'teknik-ak7-materialens-egenskaper', spar:2, uppgift:M2[2] },
    { del:'teknik-ak7-sensorer-och-styrning', spar:2, uppgift:F2[2] },
    { del:'teknik-ak7-materialens-egenskaper', spar:2, uppgift:M2[0] },
    { del:'teknik-ak7-sensorer-och-styrning', spar:3, uppgift:F3[2] },
    { del:'teknik-ak7-materialens-egenskaper', spar:3, uppgift:M3[4] }
  ],
  delar:{
    'teknik-ak7-sensorer-och-styrning': {
      titel:'Sensorer och styrning',
      forklaring:[
        'Ett [[styrsystem]] har tre delar. En [[sensor]] känner av något, till exempel ljus, tryck eller vikt. En [[styrenhet]] tar emot signalen och bestämmer vad som ska hända. Ett [[ställdon]] utför det, till exempel en motor eller en ventil.',
        'En del system gör bara det som är bestämt. De mäter inte hur det gick. Det kallas [[styrning utan återkoppling]]. En lampa som lyser i tre minuter är ett exempel.',
        'Andra system mäter resultatet och jämför det med ett mål. Stämmer det inte ändrar de sig och mäter igen. Det kallas [[reglering]]. Att resultatet går tillbaka till styrenheten kallas [[återkoppling]].',
        'Reglering behövs när något stör, till exempel vind eller kyla. Men den kräver fler delar. Om sensorn mäter fel gör också hela systemet fel.'],
      exempel:{ titel:'Exempel: rulltrappan som vilar', steg:['En rulltrappa står still när ingen åker. Det sparar energi.','Sensorn är en platta i golvet. Den känner när någon kliver på den.','Styrenheten får signalen och bestämmer att trappan ska starta.','Ställdonet är motorn som driver trappstegen.','Efter en minut utan ny signal stannar trappan. Den följer då en tid och mäter inte om någon står kvar. Tiden måste därför vara längre än åkturen.'] },
      ord:{
        'styrsystem':'Delar som tillsammans känner av något, bestämmer och utför.',
        'sensor':'En del som känner av något, till exempel ljus, tryck eller fukt.',
        'styrenhet':'Delen som tar emot signaler och bestämmer vad som ska hända. Ofta en liten dator.',
        'ställdon':'Delen som utför arbetet, till exempel en motor, en ventil eller en lampa.',
        'signal':'Ett meddelande från en del till en annan, ofta med elektricitet.',
        'styrning utan återkoppling':'Systemet gör det som är bestämt men mäter inte resultatet.',
        'reglering':'Systemet mäter resultatet, jämför med ett mål och rättar sig.',
        'återkoppling':'Uppgiften om resultatet går tillbaka till styrenheten.',
        'ventil':'En del som kan öppna och stänga för vatten eller luft.' },
      antal:8, spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ uppgift:'En skola vill att lamporna i en korridor ska styras automatiskt. Det finns två förslag.\n\nFörslag 1: En klocka tänder lamporna klockan 7 och släcker dem klockan 17.\nFörslag 2: En rörelsesensor tänder lamporna när någon går förbi. De släcks efter två minuter utan rörelse.\n\nJämför förslagen och välj ett. Skriv 6–8 meningar.',
        checklista:['Jag skriver vad som är sensor, styrenhet och ställdon i förslag 2.','Jag skriver minst en fördel och en nackdel.','Jag väljer ett förslag och förklarar varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'I förslag 2 finns en sensor som känner av rörelse. I förslag 1 …',
        modell:{
          1:'I förslag 1 styrs lamporna av en klocka. Det är enkelt och billigt. Men lamporna lyser även när korridoren är tom. I förslag 2 känner en sensor av rörelse. Styrenheten bestämmer när det ska lysa, och lamporna är ställdon. Jag väljer förslag 2, för då används mindre el.',
          2:'Förslag 1 har ingen sensor i korridoren, bara en klocka. Styrenheten tänder och släcker på bestämda tider. Det är billigt och har få delar som kan gå sönder. En nackdel är att det blir mörkt för den som stannar efter klockan 17. I förslag 2 känner en rörelsesensor av att någon kommer. Styrenheten får signalen och tänder lamporna, som är ställdon. Jag väljer förslag 2, eftersom ljuset då följer människorna och inte klockan.',
          3:'Förslagen skiljer sig åt i vad som styr ljuset: tiden eller rörelsen. I förslag 1 behövs bara en klocka, en styrenhet och lampor. I förslag 2 känner en sensor av rörelse, styrenheten bestämmer och lamporna är ställdon. Det sparar el när korridoren är tom, men systemet blir dyrare. Det finns också en risk: den som sitter still på en bänk kan få mörkt efter två minuter. Under rasterna rör sig många i korridoren, så då lyser lamporna nästan lika mycket i båda förslagen. Skillnaden är störst under lektionerna och på kvällen. Jag väljer förslag 2 men med längre tid, till exempel fem minuter.' } }
    },
    'teknik-ak7-materialens-egenskaper': {
      titel:'Materialens egenskaper',
      forklaring:[
        'Delarna i en [[konstruktion]] utsätts för krafter. En del som sträcks ut utsätts för [[drag]]. En del som pressas ihop utsätts för [[tryck]]. När något böjs dras den ena sidan och den andra trycks.',
        '[[Draghållfasthet]] är hur mycket ett material tål att dras. [[Tryckhållfasthet]] är hur mycket det tål att tryckas. Ett rep tål drag men viker sig av tryck. Sten tål tryck men spricker av drag.',
        '[[Hårdhet]] är hur bra materialet står emot repor och intryck. Ett [[elastiskt|elastisk]] material går tillbaka till sin form när kraften försvinner. Ett [[sprött|spröd]] material går av utan att böjas först. Motsatsen är ett [[segt|seg]] material.',
        'Man kan också kombinera material. Betong tål tryck men inte drag. Därför gjuter man in stål, så kallad [[armering]], där betongen dras.'],
      exempel:{ titel:'Exempel: tennisracketen', steg:['Strängarna är hårt spända. De dras hela tiden, så de måste ha god draghållfasthet.','Ramen runt strängarna pressas inåt. Den måste stå emot tryck.','När bollen träffar ger strängarna efter och går tillbaka. De är elastiska.','Slutsats: varje del behöver sina egna egenskaper. Därför är ramen och strängarna av olika material.'] },
      ord:{
        'material':'Det som något är gjort av, till exempel trä, stål eller plast.',
        'konstruktion':'Något som är byggt av delar, till exempel en bro eller en stol.',
        'drag':'En kraft som sträcker ut något.',
        'tryck':'En kraft som pressar ihop något.',
        'draghållfasthet':'Hur mycket ett material tål att dras innan det går av.',
        'tryckhållfasthet':'Hur mycket ett material tål att tryckas innan det går sönder.',
        'hårdhet':'Hur bra ett material står emot repor och intryck.',
        'elastisk':'Går tillbaka till sin form när kraften försvinner. Egenskapen heter elasticitet.',
        'elasticitet':'Att ett material går tillbaka till sin form när kraften försvinner.',
        'spröd':'Går av utan att böjas först.',
        'seg':'Kan böjas och sträckas mycket innan det går av.',
        'armering':'Stål som gjuts in i betong för att ta emot drag.' },
      antal:8, spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{ uppgift:'En kommun ska ställa ut ett pingisbord i en park. Bordsskivan kan göras av betong eller av trä.\n\nJämför materialen och välj ett. Använd minst två egenskaper. Skriv 6–8 meningar.',
        checklista:['Jag skriver om båda materialen.','Jag använder minst två egenskaper, till exempel hårdhet.','Jag väljer ett material och förklarar varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'Bordet ska stå ute hela året. Därför är det viktigt att …',
        modell:{
          1:'Bordet ska stå ute i många år. Betong är hårt. Därför blir det inte många repor i skivan. Trä är mjukare och kan få märken. Trä väger mindre, så bordet är enklare att flytta. Jag väljer betong, för bordet ska stå på samma plats.',
          2:'Ett bord i en park måste tåla både väder och många händer. Betong har hög hårdhet, så ytan får inte så många repor. Den ruttnar inte heller av regn. En nackdel är att betong är sprött och kan spricka i kanterna. Trä är segare och väger mindre, men det är mjukare. Det måste också målas för att klara fukten. Jag väljer betong, eftersom bordet då kräver mindre arbete varje år.',
          3:'Vilket material som är bäst beror på vad bordet utsätts för. Skivan vilar på stöd och böjs lite av sin egen tyngd, så undersidan dras. Betong tål inte drag så bra, och därför behöver skivan armering. Å andra sidan är betong hård, och bollen studsar jämnt på den. Trä klarar böjning utan stål, men ytan får märken och kan bli skev av fukt. Då studsar bollen ojämnt. Trä är däremot enklare att laga och byta ut. Jag väljer armerad betong, för en jämn yta är viktigast på ett pingisbord.' } }
    }
  }
});
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Område: Arbetsmetoder för utveckling av tekniska lösningar (teknik åk 7) */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2, w = 2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return LIN(r(x1), r(y1), r(bx), r(by), w) + `<polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const YTA = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>`;
const RUTA = (x, y, b, h, ...t) => YTA(x, y, b, h) + t.map((s, i) => TXT(x + b / 2, y + h / 2 + 5 + (i - (t.length - 1) / 2) * 17, s)).join('');

/* Måttlinjer: vågrät och lodrät, med pil i varje ände och måttet bredvid */
const MH = (x1, x2, y, t) => LIN(x1, y - 6, x1, y + 6, 1) + LIN(x2, y - 6, x2, y + 6, 1) + PIL((x1 + x2) / 2, y, x1, y, 1.2) + PIL((x1 + x2) / 2, y, x2, y, 1.2) + TXT((x1 + x2) / 2, y + 18, t);
const MV = (x, y1, y2, t) => LIN(x - 6, y1, x + 6, y1, 1) + LIN(x - 6, y2, x + 6, y2, 1) + PIL(x, (y1 + y2) / 2, x, y1, 1.2) + PIL(x, (y1 + y2) / 2, x, y2, 1.2) + TXT(x + 8, (y1 + y2) / 2 + 5, t, 'start');
const REKT = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
const HAL = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>`;

/* ---------- Del 1: Ritning i skala ---------- */
/* Skärbräda 360 × 240 mm: 1 mm = 0,5 bildpunkter */
const BRADA = SVG(172, 'En ritning av en skärbräda: en rektangel som är bredare än den är hög. Under den finns ett streck med pilar och talet 360. Till höger finns ett streck med pilar och talet 240. Under ritningen står det: Skala 1:2, mått i mm.',
  REKT(30, 8, 180, 120) + MH(30, 210, 142, '360') + MV(228, 8, 128, '240') + TXT(296, 148, 'Skala 1:2', 'end') + TXT(296, 165, 'Mått i mm', 'end'));
/* Kloss 30 × 15 mm: 2 bildpunkter per mm. Ritningen dubbelt så stor */
const KLOSS = SVG(130, 'Två rektanglar med samma form. Den vänstra är klossen, som är 30 mm lång. Den högra är ritningen av klossen. Den är 60 mm lång på pappret.',
  REKT(20, 60, 60, 30) + REKT(150, 30, 120, 60) + TXT(50, 110, 'Kloss: 30 mm') + TXT(210, 110, 'På pappret: 60 mm'));
/* List 500 mm: 0,5 bildpunkter per mm */
const LIST = SVG(120, 'En list med två hål. Hela listen är 500 mm lång. Det är 120 mm från vänster ände till mitten av det vänstra hålet. Det är också 120 mm från mitten av det högra hålet till höger ände.',
  REKT(25, 40, 250, 24) + HAL(85, 52, 6) + HAL(215, 52, 6) + LIN(85, 20, 85, 44, 1) + LIN(215, 20, 215, 44, 1) + [[25, 85], [215, 275]].map(([a, b]) => LIN(a, 18, a, 38, 1) + PIL((a + b) / 2, 26, a, 26, 1.2) + PIL((a + b) / 2, 26, b, 26, 1.2) + TXT((a + b) / 2, 14, '120')).join('') + MH(25, 275, 84, '500'));
/* Skylt 600 × 200 mm. På pappret: A 60 × 20, B 60 × 30, C 40 × 20. 1,5 bildpunkter per mm */
const SKYLT = SVG(215, 'Tre ritningar med mått på pappret. A är 60 mm bred och 20 mm hög. B är 60 mm bred och 30 mm hög. C är 40 mm bred och 20 mm hög.',
  [['A', 60, 20, 12], ['B', 60, 30, 72], ['C', 40, 20, 147]].map(([n, b, h, y]) => REKT(40, y, b * 1.5, h * 1.5) + TXT(20, y + h * 0.75 + 5, n) + TXT(145, y + h * 0.75 + 5, `${b} mm × ${h} mm`, 'start')).join('') + TXT(150, 205, 'Måtten gäller på pappret'));
/* Platta 300 × 200 mm med ett hål: 0,6 bildpunkter per mm. Hålets mitt 80 mm från vänster, 70 mm från ovankanten */
const PLATTA = SVG(182, 'En rektangulär platta. Bredden är 300 och höjden är 200. Ett runt hål har diametern 20. Avståndet från vänster kant till hålets mitt är 80. Inga fler mått finns.',
  REKT(30, 32, 180, 120) + HAL(78, 74, 6) + LIN(78, 20, 78, 66, 1) + LIN(30, 14, 30, 30, 1) + PIL(54, 22, 30, 22, 1.2) + PIL(54, 22, 78, 22, 1.2) + TXT(54, 14, '80') + TXT(92, 79, 'hål, diameter 20', 'start') + MH(30, 210, 162, '300') + MV(230, 32, 152, '200'));
/* L-form: ytterkanter 700 × 500, 0,28 bildpunkter per mm */
const LFORM = SVG(188, 'En skiva med formen av ett L. Hela bredden nertill är 700 och hela höjden till vänster är 500. Uppe till höger är ett hörn borttaget. Måtten på det borttagna hörnet är inte utskrivna. Alla hörn är räta.',
  `<path d="M60 12 H144 V82 H256 V152 H60 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>` + MH(60, 256, 164, '700') + LIN(39, 12, 51, 12, 1) + LIN(39, 152, 51, 152, 1) + PIL(45, 82, 45, 12, 1.2) + PIL(45, 82, 45, 152, 1.2) + TXT(38, 87, '500', 'end'));

const R1 = [
  N('En byrålåda är 450 mm bred. Den ska ritas i skala 1:5. Hur många millimeter bred blir den på ritningen?', 90,
    [[2250,'Då blir ritningen större än lådan. Ska skala 1:5 göra den större eller mindre?'],[445,'Du har dragit ifrån 5. Hur räknar man när något ska bli en femtedel?'],[225,'Du har delat med 2. Vilket tal står i skalan?']],
    ['Blir ritningen större eller mindre än lådan i skala 1:5?','En millimeter på ritningen är fem millimeter i verkligheten. Vilket räknesätt passar?'],
    'I skala 1:5 delar man de verkliga måtten med 5. 450 / 5 = 90 mm.'),
  V('Figuren är en ritning av en skärbräda i skala 1:2. Vad berättar talet 360?', 'Den riktiga brädan är 360 mm bred',
    [['Strecket på pappret är 360 mm långt','Ritningen är mindre än brädan. Vilket mått behöver den som ska såga?'],['Den riktiga brädan är 720 mm bred','Måste man räkna om talen på en ritning, eller är det redan gjort?']],
    ['Vem ska använda talet, och till vad?','På en ritning skrivs alltid en viss sorts mått. Titta i förklaringen.'],
    'På en ritning skrivs de verkliga måtten. Brädan är 360 mm bred. På pappret är strecket hälften så långt.', BRADA),
  V('En liten skruv i ett par glasögon är 2 mm bred. Den ska ritas så att alla detaljer syns. Vilken skala passar?', '10:1',
    [['1:10','Hur bred blir skruven på pappret om 2 mm delas med 10?'],['1:1','Då blir den 2 mm på pappret. Syns detaljerna?']],
    ['Ska ritningen bli större eller mindre än skruven?','Det första talet gäller ritningen. Det andra gäller verkligheten.'],
    'I skala 10:1 blir skruven 20 mm bred på pappret. Det första talet är störst när ritningen är större än saken.'),
  T('På en ritning finns en linje med en pil i varje ände. Vid linjen står ett mått. Vad heter en sådan linje?', 'måttlinje', ['måttlinjen','måttlinjer','en måttlinje','dimensionslinje','måttpil','måttlinjerna'],
    [['skala','Skalan står för sig, till exempel 1:10. Vad heter linjen med pilar?'],['linjal','Linjalen är verktyget. Vad heter linjen som visar måttet?'],['pil','Pilarna sitter i ändarna. Vad heter hela linjen?']],
    ['Vad är det linjen berättar om saken?','Ordet är sammansatt av två ord. Det sista är ”linje”.'],
    'Den heter måttlinje. Pilarna visar var måttet börjar och slutar.', 'Linjen visar ett mått. Hur kan man sätta ihop de två orden?'),
  N('En parkbänk är 80 mm lång på en ritning i skala 1:20. Hur många millimeter lång är den i verkligheten?', 1600,
    [[4,'Kan en parkbänk vara 4 mm lång? Åt vilket håll ska du räkna?'],[100,'Du har lagt till 20. Hur många millimeter i verkligheten är 1 mm på ritningen?'],[160,'Du har räknat med 2. Vilket tal står i skalan?']],
    ['Är den riktiga bänken längre eller kortare än på ritningen?','1 mm på ritningen är 20 mm i verkligheten. Hur mycket blir då 80 mm?'],
    '80 · 20 = 1 600 mm. Bänken är alltså 1,6 meter lång.'),
  V('Figuren visar en kloss och en ritning av samma kloss. Vilken skala har ritningen?', '2:1',
    [['1:2','Det första talet gäller ritningen. Vilken är störst, ritningen eller klossen?'],['30:1','Skillnaden är 30 mm. Men hur många gånger så lång är ritningen?']],
    ['Hur många gånger så lång är ritningen som klossen?','Jämför 60 med 30. Skriv sedan ritningens tal först.'],
    '60 / 30 = 2. Ritningen är två gånger så lång som klossen. Det skrivs 2:1.', KLOSS),
  N('På en ritning av ett bord står talet 1200 vid längden. I hörnet står det ”Mått i mm”. Hur många meter långt är bordet?', 1.2,
    [[12,'Då skulle bordet vara långt som en buss. Hur många millimeter går det på en meter?'],[120,'Det är antalet centimeter. Hur många meter är det?'],[0.12,'Ett bord på 12 cm är mycket litet. Hur många millimeter går det på en meter?']],
    ['Hur många millimeter är en meter?','Gör om till centimeter först om det hjälper. 10 mm är 1 cm.'],
    'En meter är 1 000 mm. 1 200 / 1 000 = 1,2 meter.'),
  O('Li ska rita ett skåp i skala 1:10. Ordna arbetet.',
    ['Dela alla mått med 10.','Mäta skåpet med måttband.','Skriva de verkliga måtten på den färdiga ritningen.','Rita linjerna på pappret med linjal.'], 'BADC',
    ['Vad måste Li veta om skåpet innan det går att räkna?','Fråga vid varje rad: Vilket tal behövs, och varifrån kommer det?'],
    'Först mäts skåpet (B). Måtten räknas om (A) och används när linjerna ritas (D). Sedan skrivs de verkliga måtten dit (C).',
    'Kan Li rita linjerna innan måtten är omräknade? Vilken rad måste komma före?'),
  V('Samma nyckel ritas tre gånger, i tre olika skalor. Vilken ritning blir störst på pappret?', 'Den i skala 2:1',
    [['Den i skala 1:2','Där är 1 mm på pappret 2 mm i verkligheten. Blir ritningen större eller mindre än nyckeln?'],['Den i skala 1:1','Den blir lika stor som nyckeln. Finns det någon som blir större?']],
    ['Vilken skala gör ritningen större än nyckeln?','Tänk dig en nyckel på 50 mm. Räkna ut längden i varje skala.'],
    'En nyckel på 50 mm blir 100 mm i skala 2:1. Den blir 50 mm i skala 1:1 och 25 mm i skala 1:2.'),
];
const R2 = [
  N('Figuren visar en list med två hål. Måtten är i millimeter. Hur många millimeter är det mellan hålens mitt?', 260,
    [[380,'Du har dragit ifrån 120 en gång. Hur många sådana bitar finns det?'],[240,'Det är de två bitarna i ändarna tillsammans. Vad blir kvar av listen?'],[620,'Du har lagt till i stället för att dra ifrån. Kan avståndet vara större än hela listen?']],
    ['Vilka delar består hela längden av?','Hela listen är tre bitar i rad. Två av dem har du måtten på.'],
    '500 − 120 − 120 = 260 mm. Den som bygger kan räkna ut måttet, så det behöver inte stå på ritningen.', LIST),
  V('Ett cykelställ är 1 800 mm långt och 600 mm djupt. Ritningen ska få plats på 200 mm × 100 mm. Den ska bli så stor som möjligt. Vilken skala passar bäst?', '1:10',
    [['1:5','Hur lång blir ritningen om 1 800 delas med 5? Får den plats?'],['1:20','Den får plats. Men finns det en skala som ger en större ritning?']],
    ['Hur lång blir ritningen i varje skala?','Stryk först den skala där ritningen blir för stor. Jämför sedan de som är kvar.'],
    '1:5 ger 360 mm, och det är för långt. 1:10 ger 180 mm × 60 mm. 1:20 ger bara 90 mm × 30 mm.'),
  N('En fjäder i en penna är ritad i skala 10:1. På ritningen är den 35 mm lång. Hur många millimeter lång är den riktiga fjädern?', 3.5,
    [[350,'Kan en fjäder i en penna vara 35 cm lång? Vilket är störst här, ritningen eller fjädern?'],[25,'Du har dragit ifrån 10. Hur många gånger så stor är ritningen?'],[0.35,'Du har delat med 100. Vilket tal står i skalan?']],
    ['Är den riktiga fjädern större eller mindre än ritningen?','10 mm på ritningen är 1 mm i verkligheten.'],
    'Ritningen är 10 gånger så stor som fjädern. 35 / 10 = 3,5 mm.'),
  V('Elif har ritat ett nattduksbord i skala 1:5. Elif mäter ett streck på sin ritning och skriver 84 vid det. Det är höjden, och måtten är i mm. Vad händer om en snickare följer ritningen?', 'Bordet blir 84 mm högt',
    [['Bordet blir 420 mm högt','Så högt skulle det bli om snickaren räknade om. Vad brukar talen på en ritning visa?'],['Bordet blir 16,8 mm högt','Brukar snickaren dela måtten med 5? Vad visar talen på en ritning?']],
    ['Vilken sorts mått litar en snickare på att det står?','Snickaren sågar efter talet och räknar inte om det.'],
    'Snickaren tror att 84 är det verkliga måttet. Elif skulle ha skrivit 84 · 5 = 420.'),
  N('Ett fönster är 1 400 mm brett. På ritningen är det 70 mm brett. Skalan skrivs 1:?. Vilket tal ska stå i stället för frågetecknet?', 20,
    [[1330,'Du har räknat ut skillnaden. Hur många gånger så stort är fönstret?'],[2,'Räkna nollorna en gång till. Vad är 1 400 / 70?'],[200,'Pröva svaret: Vad är 70 · 200?']],
    ['Hur många gånger får 70 plats i 1 400?','Dela det verkliga måttet med måttet på ritningen.'],
    '1 400 / 70 = 20. Skalan är 1:20.'),
  V('En ritning i skala 1:5 skrivs ut så att allt blir hälften så stort. Vid ett streck står måttet 500, och i hörnet står ”Skala 1:5”. Vad stämmer på den nya utskriften?', 'Måttet 500, men inte skalan',
    [['Skalan 1:5, men inte måttet','Har den riktiga saken ändrat storlek? Hur långt är strecket nu?'],['Både måttet och skalan','Hur långt var strecket förut, och hur långt är det nu?'],['Varken måttet eller skalan','Talet 500 gäller den riktiga saken. Har den ändrats?']],
    ['Vad gäller saken i verkligheten, och vad gäller pappret?','Räkna ut hur långt strecket var före och efter: 500 / 5 och hälften av det.'],
    'Den riktiga saken är fortfarande 500 mm. Strecket var 100 mm men är nu 50 mm. Skalan har blivit 1:10.'),
  V('En skylt är 600 mm bred och 200 mm hög. Vilken ritning visar den i skala 1:10?', 'Ritning A',
    [['Ritning B','Bredden stämmer. Vad är 200 / 10?'],['Ritning C','Höjden stämmer. Vad är 600 / 10?']],
    ['Vad blir skyltens två mått om de delas med 10?','Kontrollera både bredden och höjden på varje ritning.'],
    '600 / 10 = 60 mm och 200 / 10 = 20 mm. Alla mått måste delas med samma tal, annars ändras formen.', SKYLT),
  T('Ett litet kretskort ritas i skala 5:1. Ritningen blir alltså större än kortet. Vad kallas en sådan ritning, med ett ord som börjar på f?', 'förstoring', ['förstoringen','en förstoring','förstorad','förstorning','förstorande'],
    [['förminskning','Då är ritningen mindre än saken. Hur är det i skala 5:1?'],['skala','Skala är förhållandet mellan ritning och sak. Vad kallas det när ritningen är störst?']],
    ['Är 5:1 en skala som gör saker större eller mindre på pappret?','Tänk på verbet som betyder att göra något större.'],
    'Det är en förstoring. Det första talet i skalan är då större än det andra.', 'Ordet ska beskriva att ritningen är större än saken. Vilket ord i förklaringen passar?'),
  O('Fyra saker ritas på var sitt papper. Ordna dem från den minsta till den största ritningen.',
    ['En bil, 4 000 mm lång, i skala 1:50','En stol, 900 mm hög, i skala 1:10','En mutter, 8 mm bred, i skala 5:1','En vägg, 3 000 mm lång, i skala 1:50'], 'CDAB',
    ['Hur stor blir varje sak på pappret?','Räkna ut måttet på pappret för varje rad. Tänk på att 5:1 gör saken större.'],
    'Muttern blir 40 mm (C), väggen 60 mm (D), bilen 80 mm (A) och stolen 90 mm (B).',
    'Har du räknat ut storleken på pappret, eller jämfört de riktiga sakerna? Vad blir 8 · 5?'),
];
const R3 = [
  N('Ett skåp är 150 mm brett på en ritning i skala 1:20. Samma skåp ska också ritas i skala 1:50. Hur många millimeter brett blir det då?', 60,
    [[3000,'Det är den verkliga bredden. Vad blir den i skala 1:50?'],[375,'Blir ritningen större eller mindre när skalan går från 1:20 till 1:50?'],[3,'Du har delat 150 med 50. Är 150 mm den verkliga bredden?']],
    ['Hur brett är skåpet i verkligheten?','Räkna från den första ritningen till verkligheten. Räkna sedan till den nya ritningen.'],
    '150 · 20 = 3 000 mm i verkligheten. 3 000 / 50 = 60 mm på den nya ritningen.'),
  N('Ingen kan såga helt exakt. På en ritning står därför måttet 40 ± 0,5 mm. Det betyder att delen får vara högst 0,5 mm längre eller kortare än 40. Hur många av delarna i tabellen blir godkända?', 2,
    [[1,'Pröva gränserna en gång till. Är 39,5 inom eller utanför?'],[3,'Räkna ut skillnaden till 40 för varje del. Är alla tre högst 0,5?'],[4,'Alla är nära 40. Men hur stor får skillnaden vara?']],
    ['Vilket är det kortaste och det längsta tillåtna måttet?','Skriv upp de två gränserna. Jämför sedan en del i taget.'],
    'Delen får vara mellan 39,5 och 40,5 mm. Del A (40,4) och del D (39,5) klarar det. De andra gör det inte.',
    TABELL('Fyra uppmätta delar', ['Del','Längd'], [['A','40,4 mm'],['B','39,3 mm'],['C','40,7 mm'],['D','39,5 mm']])),
  V('Ett mönster till ett fodral ska klippas ut ur pappret och läggas direkt på tyget. Sedan klipper man längs kanten. Vilken skala ska mönstret ha?', '1:1',
    [['1:5','Det får plats på ett litet papper. Men hur stort blir fodralet?'],['2:1','Kanterna syns tydligt. Men hur mycket tyg klipps ut?']],
    ['Hur stort måste mönstret vara jämfört med tygbiten?','Mönstret används som mall. Ingen räknar om måtten på vägen.'],
    'Tygbiten blir precis lika stor som mönstret. Därför måste mönstret ha verklig storlek.'),
  N('En plåt är 50 mm × 30 mm på en ritning i skala 1:20. Hur många kvadratmeter plåt behövs i verkligheten?', 0.6,
    [[0.03,'Du har kanske räknat ut ytan först och gångrat med 20 en gång. Hur långa är sidorna i verkligheten?'],[600000,'Det är ytan i kvadratmillimeter. Hur många meter är sidorna?'],[6,'Kontrollera enheterna. Hur många meter är 1 000 mm och 600 mm?']],
    ['Hur långa är plåtens två sidor i verkligheten?','Räkna om båda sidorna till meter innan du räknar ut ytan.'],
    '50 · 20 = 1 000 mm = 1 m. 30 · 20 = 600 mm = 0,6 m. 1 · 0,6 = 0,6 kvadratmeter.'),
  V('På ett ritningsblad finns ett helt staket i skala 1:50. Bredvid finns ett av skruvhålen i skala 2:1. Hålet är 6 mm brett. Varför finns det med två gånger?', 'I skala 1:50 blir hålet för litet för att läsa av',
    [['Skruvhålet är viktigare än resten av staketet','Alla delar behövs. Hur brett blir hålet när 6 mm delas med 50?'],['Då behöver inga verkliga mått skrivas ut','Hur vet den som borrar hur stort hålet ska vara?']],
    ['Hur brett blir hålet på den stora ritningen?','Räkna 6 / 50 och 6 · 2. Jämför vad som går att se.'],
    'I skala 1:50 blir hålet ungefär 0,1 mm. I skala 2:1 blir det 12 mm. En ritning kan ha olika skalor för helhet och detalj.'),
  N('En skiva ska få en list runt hela kanten. Alla hörn är räta. Två mått saknas på ritningen, som är i millimeter. Hur många millimeter list behövs?', 2400,
    [[1200,'Du har lagt ihop de två utskrivna måtten. Hur många sidor har skivan?'],[350000,'Du har räknat 700 · 500. Ska listen täcka ytan eller gå runt kanten?'],[1900,'Du har kanske glömt en av sidorna. Går du hela varvet runt?']],
    ['Hur långa är de två vågräta kanterna upptill tillsammans?','Jämför med en hel rektangel som är 700 × 500. Blir varvet runt längre eller kortare?'],
    'De vågräta kanterna upptill är 700 tillsammans. De lodräta till höger är 500 tillsammans. Därför blir det 2 · 700 + 2 · 500 = 2 400 mm.', LFORM),
  V('Ritningen visar en platta med ett hål. Hålet ska borras på exakt rätt plats. Vilket mått saknas?', 'Hålets avstånd från underkanten',
    [['Hålets avstånd från högerkanten','Kan man räkna ut det med hjälp av 300 och 80?'],['Hur brett hålet ska vara','Titta vid hålet. Vad betyder diameter?']],
    ['Vilka två avstånd behövs för att hitta en punkt på en platta?','Vet du hur långt in från sidan hålet sitter? Vet du hur högt upp?'],
    'Måttet i sidled finns: 80 mm från vänster. Men höjden saknas. Ett avstånd från underkanten eller ovankanten löser det.', PLATTA),
  N('En klass bygger en modell av en busshållplats. Taket sitter 240 cm över marken i verkligheten. I modellen är det 48 mm. En modellfigur ska visa en person som är 175 cm. Hur många millimeter hög ska figuren vara?', 35,
    [[3.5,'Det är höjden i centimeter. Vilken enhet frågas det efter?'],[50,'Det är talet i skalan, 1:50. Hur hög blir figuren då?'],[87.5,'Du har kanske delat med 20. Hur många gånger så stor är verkligheten som modellen?']],
    ['Vilken skala har modellen?','Gör om 240 cm till millimeter. Dela sedan med 48.'],
    '2 400 / 48 = 50, så skalan är 1:50. 1 750 / 50 = 35 mm.'),
  V('På en ritning står det ”Skala 1:10”. Vid ett streck står måttet 450. Den som ska såga mäter strecket på pappret. Det är 90 mm. Vad är klokast att göra?', 'Fråga den som har ritat innan något sågas',
    [['Mäta strecket och såga 900 mm','Då litar du på skalan. Hur vet du att det är måttet som är fel?'],['Såga 675 mm, mitt emellan de två svaren','Stämmer det med något på ritningen? Vad händer om båda svaren är fel?']],
    ['Hur långt borde strecket vara om allt stämde?','Räkna 450 / 10. Jämför med 90. Kan du veta vilken uppgift som är fel?'],
    'Strecket borde vara 45 mm. Antingen är skalan fel eller måttet. Det går inte att veta vilket, så man måste fråga.'),
];

/* ---------- Del 2: Simulera ett trafikljus ---------- */
const FASTE = SVG(125, 'En hylla sedd från sidan. Den sitter fast i en vägg till vänster. En pil trycker neråt längst ut till höger. Hyllan är delad i tre lika långa delar. Närmast väggen ligger del A med siffran 9. I mitten ligger del B med siffran 5. Längst ut ligger del C med siffran 1.',
  `<rect x="14" y="15" width="26" height="100" fill="none" stroke="currentColor" stroke-width="2"/>` + [['A',9],['B',5],['C',1]].map(([n, v], i) => RUTA(40 + i * 75, 50, 75, 30, `${n}: ${v}`)).join('') + PIL(258, 12, 258, 47) + TXT(248, 22, 'last', 'end') + TXT(160, 108, '9 = störst påfrestning'));
const FLODE = SVG(100, 'Tre rutor i rad med pilar emellan. Brickor: 14 per minut. Mat: 8 per minut. Kassa: 12 per minut.',
  RUTA(4, 20, 80, 50, 'Brickor', '14 / min') + PIL(86, 45, 108, 45) + RUTA(110, 20, 80, 50, 'Mat', '8 / min') + PIL(192, 45, 214, 45) + RUTA(216, 20, 80, 50, 'Kassa', '12 / min'));

const S1 = [
  N('En dator simulerar kön till skolmaten. Varje minut ställer sig 6 elever i kön, och sedan får 4 elever mat. Kön är tom från början. Hur många står i kön efter 5 minuter?', 10,
    [[30,'Så många har kommit. Hur många har fått mat under tiden?'],[2,'Så mycket växer kön på en minut. Hur blir det efter 5 minuter?'],[20,'Så många har fått mat. Hur många är kvar i kön?']],
    ['Hur mycket längre blir kön varje minut?','Gör en rad för varje minut: lägg till de nya och ta bort dem som får mat.'],
    'Kön växer med 6 − 4 = 2 elever varje minut. 5 · 2 = 10.'),
  V('En skolgård ska byggas om. En dator räknar ut hur vinden rör sig mellan husen på en ritning. Gården finns inte än. Vad är modellen i simuleringen?', 'De ritade husen och reglerna för vinden',
    [['Den färdiga skolgården med riktig vind','Den är inte byggd än. Vad använder datorn i stället?'],['Datorn som står på bordet och räknar','Datorn är verktyget. Vad är det den räknar på?']],
    ['Vad är det som liknar verkligheten men är förenklat?','En modell visar bara det som behövs för frågan. Vad har datorn fått veta?'],
    'Modellen är en förenklad bild av verkligheten. Här består den av hus på en ritning och regler för hur vind rör sig.'),
  V('Tova har ritat en krok med exakta mått i ett ritprogram. Nu vill Tova veta var kroken böjs mest när något tungt hänger i den. Vad behöver Tova?', 'Ett program som testar belastning',
    [['En ritning till med ännu fler mått','Måtten finns redan. Visar de vad som händer när kroken belastas?'],['Ett program som visar kroken i färg','Kroken blir tydligare att se. Men vad händer när något hänger i den?']],
    ['Vill Tova veta hur kroken ser ut eller vad som händer med den?','En ritning visar form och mått. Vilket verktyg prövar vad som händer?'],
    'Ett hållfasthetsprogram räknar ut hur kroken påverkas av lasten. Då kan Tova ändra ritningen innan kroken tillverkas.'),
  T('En tärning kan avgöra hur många kunder som kommer i en modell. Ingen kan veta resultatet i förväg. Vad kallas det som avgör?', 'slump', ['slumpen','slumpmässighet','en slump','slumpmässigt','slumpmässig','tillfällighet','tillfälligheten','random'],
    [['tur','Tur är när det går bra för någon. Vad är ordet när ingen kan veta, varken bra eller dåligt?'],['regel','Reglerna är bestämda i förväg. Vad avgör det som inte är bestämt?'],['tärning','Tärningen är verktyget. Vad kallas det som man inte kan förutse?']],
    ['Kan någon bestämma vad tärningen ska visa?','Ordet har fem bokstäver och börjar på sl.'],
    'Det är slumpen. I datorn används slumptal, som fungerar ungefär som en tärning.', 'Det är något man inte kan veta i förväg. Vilket ord i förklaringen passar?'),
  V('En sporthall med 2 000 platser ska byggas. En simulering visar hur lång tid det tar för alla att gå ut. Vad är nyttan med att göra den innan hallen byggs?', 'Dörrarna kan flyttas medan det bara är en ritning',
    [['Då vet man exakt vad varje person kommer att göra','Kan datorn veta vad en viss person väljer? Vad kan man ändra i stället?'],['Då behövs ingen övning när hallen är färdig','En modell är förenklad. Vad kan en övning visa som modellen inte visar?']],
    ['Vad kostar mest: att ändra en ritning eller en färdig vägg?','Tänk på vad man gör om simuleringen visar att det tar för lång tid.'],
    'Det går snabbt att flytta en dörr på en ritning. Man kan pröva flera lösningar och sedan bygga den som fungerar bäst.'),
  N('I en modell av en hiss gäller två regler: Hissen tar högst 5 personer per resa. Alla ska till samma våning. 17 personer väntar. Hur många resor behövs?', 4,
    [[3,'Hur många har kommit upp efter 3 resor? Är någon kvar?'],[3.4,'Kan hissen göra en halv resa? Hur kommer de sista upp?'],[12,'Du har dragit ifrån 5 en gång. Hur många gånger måste hissen åka?']],
    ['Hur många har åkt efter en resa, och efter två?','Räkna i steg om 5 tills alla 17 har fått plats.'],
    'Tre resor tar 15 personer. Två är kvar, så det behövs en resa till. Det blir 4 resor.'),
  V('En dator simulerar en dag vid en cykeluthyrning. Den körs tre gånger med precis samma regler. Läs tabellen. Varför blir svaren olika?', 'Antalet kunder lottas i varje körning',
    [['Någon har ändrat reglerna mellan körningarna','Läs frågan igen. Vad står det om reglerna?'],['Datorn räknar fel när den körs flera gånger','Datorn följer reglerna varje gång. Vad i modellen är inte bestämt i förväg?']],
    ['Vad kan skilja två dagar åt vid en riktig cykeluthyrning?','Reglerna är lika. Leta efter det som inte är bestämt i förväg.'],
    'Det kommer olika många kunder varje gång, som på riktigt. Därför kör man en simulering många gånger.',
    TABELL('Tre körningar (för övningen)', ['Körning','Längsta kö'], [['1','7 personer'],['2','4 personer'],['3','9 personer']])),
  O('Ett badhus undrar hur många kassor som behövs. De gör en simulering. Ordna arbetet.',
    ['Köra simuleringen med en, två och tre kassor.','Bestämma reglerna för hur kunder kommer och betalar.','Jämföra köerna och välja antal kassor.','Bestämma vilken fråga som ska få ett svar.'], 'DBAC',
    ['Vad måste badhuset veta innan det går att bygga en modell?','Fråga vid varje rad: Vad måste redan vara gjort?'],
    'Först kommer frågan (D). Den avgör vilka regler som behövs (B). Sedan körs modellen (A), och resultaten jämförs (C).',
    'Kan man köra en simulering utan regler? Vilken rad måste komma före?'),
  V('En simulering av en skolbuss har regeln att varje elev kliver på på 5 sekunder. En dag har alla elever skidor med sig. Vad missar modellen då?', 'Att det tar längre tid att kliva på',
    [['Att bussen kör en annan väg än vanligt','Vad i berättelsen handlar om vägen? Vad gör skidorna för skillnad?'],['Att bussen har fler elever än vanligt','Det står inget om fler elever. Vad är det som skiljer den här dagen?']],
    ['Vilken del av bussresan påverkas av skidorna?','Läs regeln en gång till. När stämmer den inte?'],
    'Regeln säger alltid 5 sekunder. En modell är förenklad och kan missa sådant som händer ibland.'),
];
const S2 = [
  N('Vid en kiosk hinner man ge glass till högst 3 personer varje minut. De som kommer under minuten kan få glass direkt. Tabellen visar hur många som kommer. Kön är tom från början. Hur lång är kön som längst, räknat i slutet av varje minut?', 5,
    [[8,'Så många kom under en minut. Hur många av dem fick glass?'],[6,'Kunde någon stå kvar i kön från minuten innan? Räkna minut för minut.'],[0,'Det är kön i slutet. När var den som längst?']],
    ['Hur många står kvar i kön efter den första minuten?','Räkna så här varje minut: kön + nya − högst 3. Skriv upp kön varje gång.'],
    'Kön i slutet av varje minut blir 1, 0, 5, 2, 2 och 0. Den är som längst efter minut 3.',
    TABELL('Nya kunder i modellen', ['Minut','Nya kunder'], [['1','4'],['2','2'],['3','8'],['4','0'],['5','3'],['6','1']])),
  V('Ett hus har två hissar. En dator har simulerat 1 000 resor med tre olika program. Ägaren vill att ingen ska vänta mer än 60 sekunder. Medeltiden ska vara så kort som möjligt. Vilket program passar?', 'Program B',
    [['Program A','Medeltiden är kortast. Men hur länge fick någon vänta som längst?'],['Program C','Ingen väntar för länge. Men finns det ett program med kortare medeltid som också klarar det?']],
    ['Vilket krav måste vara uppfyllt innan du jämför medeltiden?','Stryk de program där någon har väntat mer än 60 sekunder.'],
    'Program A faller bort, för någon väntade 95 sekunder. Av B och C har B kortast medeltid.',
    TABELL('Väntetid (för övningen)', ['Program','Medel','Längst'], [['A','20 s','95 s'],['B','25 s','40 s'],['C','30 s','45 s']])),
  V('En förening ska bygga ett skärmtak för kön till sin loppis. De kör en simulering en enda gång. Kön blir som längst 3 personer. Räcker det med ett tak för 5 personer?', 'Det går inte att veta efter en körning',
    [['Ja, för datorn räknar alltid rätt','Datorn räknar rätt. Men blir det lika många besökare i nästa körning?'],['Nej, för en modell säger aldrig något säkert','En modell kan ge mycket kunskap. Vad kan föreningen göra för att veta mer?']],
    ['Vad skulle kunna hända om simuleringen kördes en gång till?','Tänk på att besökarna lottas. Hur ser man vad som brukar hända?'],
    'En körning kan ha blivit ovanligt lugn. Efter hundra körningar ser man hur ofta kön blir längre än 5.'),
  V('Figuren visar en hylla i ett hållfasthetsprogram. Lasten trycker ytterst. Siffrorna visar påfrestningen, alltså hur hårt materialet belastas. Var gör mer material mest nytta?', 'I del A, närmast väggen',
    [['I del C, där lasten trycker','Lasten verkar där. Men vilken siffra har del C?'],['Lika mycket i alla tre delarna','Är siffrorna lika? Var skulle hyllan gå sönder först?']],
    ['Var skulle hyllan gå sönder först?','Läs siffrorna. En hög siffra betyder att materialet är hårt belastat.'],
    'Påfrestningen är störst vid väggen. Därför görs hyllan tjockare där. Längst ut kan man till och med spara material.', FASTE),
  N('I en modell är bussen försenad en dag av fem, och slumpen avgör vilka dagar. Modellen körs för 200 dagar. Ungefär hur många dagar blir bussen försenad?', 40,
    [[5,'Det är talet i regeln. Hur många grupper om fem dagar finns det i 200?'],[195,'Du har dragit ifrån 5. Hur stor del av dagarna är försenade?'],[100,'Då skulle hälften vara försenade. Vad betyder en av fem?']],
    ['Hur många grupper om fem dagar ryms i 200 dagar?','I varje sådan grupp är bussen i genomsnitt försenad en gång.'],
    '200 / 5 = 40. Resultatet blir nära 40 men sällan exakt, för slumpen avgör.'),
  T('Med ett särskilt sorts ritprogram görs exakta ritningar i datorn. Måtten går att ändra, och delen kan visas från alla håll. Vad heter sådana program, med en förkortning på tre bokstäver?', 'CAD', ['cad-program','cad program','cadprogram','cad-programmet','computer aided design','computer-aided design'],
    [['gis','GIS är för digitala kartor. Vilken förkortning gäller ritningar?'],['pdf','En pdf är en sorts fil. Vad heter programmen som man ritar i?']],
    ['Vilken förkortning i förklaringen handlar om att rita?','Den första bokstaven står för computer, som betyder dator.'],
    'CAD kommer från engelskans computer-aided design. Det betyder att man konstruerar med hjälp av dator.', 'Förkortningen har tre bokstäver och gäller ritningar i datorn. Vilken är det?'),
  V('En skolbuss har 50 platser. En simulering visar att 58 elever sitter i bussen efter tredje hållplatsen. Vad ska ändras i modellen?', 'Lägga till en regel om högst 50 elever',
    [['Köra om tills svaret blir 50 eller lägre','Ett bättre svar gör inte modellen bättre. Vad saknas i reglerna?'],['Ändra till en buss med 58 platser','Bussen finns redan och har 50 platser. Är det bussen eller modellen som är fel?']],
    ['Kan det som modellen visar hända i verkligheten?','Datorn gör bara det som reglerna säger. Vad har ingen talat om för den?'],
    'Datorn vet inte att bussen kan bli full. Regeln måste också säga vad som händer med dem som inte får plats.'),
  O('En simulering av en korvkiosk körs med tärning. Regeln säger: De som kommer får köpa korv samma minut. Högst två hinner köpa per minut. Ordna det som görs under en minut.',
    ['Skriva upp hur lång kön är i slutet av minuten.','Ta bort högst två personer, som har köpt korv.','Slå tärningen för att se hur många som kommer.','Lägga till de nya personerna i kön.'], 'CDBA',
    ['Vad måste man veta för att kunna lägga till personer i kön?','Läs regeln igen: Kan de nya köpa korv samma minut? Vad måste då göras före?'],
    'Tärningen visar antalet (C). De nya ställer sig i kön (D). Två hinner köpa (B), och sedan skrivs kön upp (A).',
    'Hinner de nya köpa korv samma minut om du tar bort två innan de har ställt sig i kön?'),
  V('En kommun simulerar en cykelparkering vid en station. Modellen säger att 30 platser används. En vanlig dag räknar någon till 45 cyklar. Vad bör kommunen göra?', 'Ändra reglerna så att modellen liknar mätningen',
    [['Lita på modellen, för den är uträknad','Vad är säkrast: en modell eller en riktig räkning? Vad beror modellens svar på?'],['Räkna cyklarna igen tills det blir 30','Det är bra att räkna fler gånger. Men ska verkligheten rättas efter modellen?']],
    ['Vad ska likna vad: verkligheten modellen eller tvärtom?','Modellen bygger på gissningar om hur många som cyklar. Vad visar mätningen?'],
    'En modell måste jämföras med verkligheten. Stämmer den inte ändrar man reglerna och jämför igen med nya mätningar.'),
];
const S3 = [
  N('Kön till en utställning är 30 personer. Varje minut kommer 5 nya. En kassa hinner med 4 personer per minut. Nu öppnas en kassa till, som är lika snabb. Efter hur många minuter är kön slut?', 10,
    [[3.75,'Det stämmer om ingen ny kommer. Hur många nya kommer varje minut?'],[7.5,'Så blir det med en kassa och inga nya kunder. Hur mycket minskar kön med två kassor?'],[6,'Du har delat med 5. Hur mycket kortare blir kön på en minut?']],
    ['Hur mycket kortare blir kön varje minut med två kassor?','Räkna först ut hur många som hinner betala per minut. Dra sedan ifrån de nya.'],
    'Två kassor hinner med 8 per minut. 5 nya kommer. Kön minskar med 3 varje minut. 30 / 3 = 10 minuter.'),
  V('En grupp simulerar hur lång tid det tar att lämna en teater. De ändrar gångfarten i modellen från 1,2 till 0,8 m/s. Då ökar tiden från 4 till 6 minuter. Vad bör gruppen göra?', 'Mäta noga hur fort människor går',
    [['Välja den fart som ger kortast tid','Blir utrymningen snabbare på riktigt av att modellen får en annan fart?'],['Ta bort gångfarten ur modellen','Farten påverkar svaret mycket. Vad händer med modellen utan den?']],
    ['Vad säger det om gångfarten att svaret ändras så mycket?','Tiden ökade från 4 till 6 minuter. Hur säker måste man vara på gångfarten?'],
    'Svaret är känsligt för gångfarten. Då måste just det talet vara väl uppmätt. Människor går också olika fort.'),
  V('Tre broar har simulerats i dator. I vilket fall ska man lita minst på resultatet?', 'Materialet är nytt, och dess styrka är en gissning',
    [['Bron har ritats om fem gånger under arbetet','Varje ny ritning kan simuleras igen. Blir resultatet sämre av det?'],['Bron har testats med tusen olika laster','Ger många tester sämre eller bättre kunskap? Vad bygger testerna på?']],
    ['Vad måste datorn få veta för att kunna räkna rätt?','Jämför vad reglerna bygger på: mätningar eller antaganden.'],
    'En simulering blir aldrig bättre än de uppgifter den får. Är materialets styrka en gissning blir svaret också det.'),
  V('Figuren visar hur många elever per minut som varje del av en matsal hinner med. Varje minut kommer 10 elever. Vilken ändring gör störst nytta?', 'En person till som serverar mat',
    [['Ett ställ till med brickor','Hur många hinner ta bricka varje minut? Räcker det till 10?'],['En snabbare kassa vid utgången','Hur många kommer fram till kassan varje minut? Hinner den med dem?']],
    ['Vilken del hinner med färre än 10 elever per minut?','Jämför varje ruta med talet 10. Var växer kön?'],
    'Vid maten hinner bara 8 av 10 elever. Där växer kön med 2 varje minut. De andra delarna hinner redan med.', FLODE),
  N('En simulering av en kö har körts fem gånger. Räkna ut medelvärdet av den längsta kön. I hur många av körningarna var kön längre än medelvärdet?', 3,
    [[8,'Det är medelvärdet. Hur många körningar ligger över det?'],[2,'Räkna ut summan en gång till och dela med 5. Vilka ligger över?'],[40,'Det är summan. Vad är medelvärdet?']],
    ['Vad blir summan av de fem köerna?','Dela summan med antalet körningar. Jämför sedan varje körning med svaret.'],
    'Summan är 40, och 40 / 5 = 8. Körning 2, 4 och 5 ligger över 8.',
    TABELL('Fem körningar (för övningen)', ['Körning','Längsta kö'], [['1','6'],['2','9'],['3','4'],['4','11'],['5','10']])),
  V('Två grupper använder samma regel: ”Varje minut kommer 3 personer, och 3 får hjälp.” Ingen slump finns med. Båda börjar med tom kö. Grupp 1 skriver att kön alltid är 0. Grupp 2 skriver att den alltid är 3. Vad är troligast?', 'De skriver upp kön vid olika tillfällen under minuten',
    [['Grupp 2 har fått fler besökare i sin modell','Hur många kommer varje minut enligt regeln? Är den olika för grupperna?'],['Grupp 1 har glömt att ta bort dem som fått hjälp','Vad skulle hända med kön i så fall? Skulle den stanna på 0?']],
    ['Hur lång är kön precis när de nya har kommit, och efter att de fått hjälp?','Följ en minut steg för steg. När är kön 3, och när är den 0?'],
    'Grupp 2 räknar innan någon har fått hjälp, och grupp 1 räknar efteråt. En regel måste vara så tydlig att alla räknar likadant.'),
  V('Rayan säger: ”I min modell går alla till närmaste dörr. Därför töms biblioteket på två minuter.” Vad bör Rayan tänka på?', 'Många väljer dörren som de är vana vid',
    [['En modell får inte ha regler om människor','Hur skulle modellen då kunna visa hur folk går ut? Vad är det med just den här regeln?'],['Datorn räknar fortare än människor går','Modellen räknar i egen tid. Vad i regeln kan skilja sig från verkligheten?']],
    ['Gör människor alltid det som är närmast?','Jämför regeln med hur besökare brukar gå in och ut ur en byggnad.'],
    'Regeln är en förenkling. Många går ut samma väg som de kom in. Då kan en dörr få lång kö och en annan ingen alls.'),
  O('En klass har en första modell av kön till skolbussen. De vill att den ska likna verkligheten innan de prövar något nytt. Ordna arbetet.',
    ['Reglerna ändras så att modellen stämmer med mätningen.','Klassen mäter hur många som kommer till hållplatsen varje minut.','Modellen används för att pröva en ny tidtabell.','Modellens kö jämförs med mätningen, och de skiljer sig åt.'], 'BDAC',
    ['Vad behövs för att kunna se om modellen är bra?','Vilken rad förutsätter att modellen redan har rättats?'],
    'Först mäts verkligheten (B). Modellen jämförs (D) och rättas (A). Sedan kan den användas för något nytt (C).',
    'Kan modellen jämföras med en mätning som inte är gjord? Vad måste komma före?'),
  V('Ett företag har simulerat tjugo varianter av en cykelhjälm i dator. Nu bygger de den bästa och testar den i ett laboratorium. Varför gör de båda?', 'Datorn sållar snabbt, och testet visar om det stämmer på riktigt',
    [['Datorn räknar sämre när det är många varianter','Blir datorn trött? Vad vinner företaget på att börja i datorn?'],['Laboratoriet kan inte testa hjälmar som inte har simulerats','Hjälmar testades före datorerna också. Vad skulle det kosta att bygga alla tjugo?']],
    ['Vad skulle det kosta att bygga alla tjugo hjälmarna?','Vad är simuleringen bra på, och vad kan bara en riktig hjälm visa?'],
    'Simuleringen gör att de slipper bygga tjugo hjälmar. Men modellen är förenklad. Därför måste den bästa testas på riktigt.'),
];

omrade({ arskurs:7, amne:'teknik', omrade:'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn:'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak7-ritning-i-skala', spar:1, uppgift:R1[0] },
    { del:'teknik-ak7-simulera', spar:1, uppgift:S1[0] },
    { del:'teknik-ak7-ritning-i-skala', spar:1, uppgift:R1[1] },
    { del:'teknik-ak7-simulera', spar:2, uppgift:S2[6] },
    { del:'teknik-ak7-ritning-i-skala', spar:2, uppgift:R2[1] },
    { del:'teknik-ak7-simulera', spar:2, uppgift:S2[3] },
    { del:'teknik-ak7-ritning-i-skala', spar:3, uppgift:R3[0] },
    { del:'teknik-ak7-simulera', spar:3, uppgift:S3[3] }
  ],
  delar:{
    'teknik-ak7-ritning-i-skala': {
      titel:'Ritning i skala',
      forklaring:[
        '[[Skala]] visar hur stor en [[ritning]] är jämfört med den riktiga saken. Det första talet gäller ritningen och det andra gäller verkligheten. I skala 1:10 är 1 mm på ritningen 10 mm i verkligheten.',
        'Stora saker ritas som en [[förminskning]], till exempel 1:20. Då delar man de verkliga måtten med 20. Små saker ritas som en [[förstoring]], till exempel 5:1. Då multiplicerar man med 5. Skala 1:1 är verklig storlek.',
        'En [[måttlinje]] har en pil i varje ände. Vid den skrivs alltid det [[verkliga måttet|verkligt mått]], oftast i [[millimeter]]. Då behöver den som bygger inte mäta på pappret eller räkna om.',
        'När du väljer skala ska ritningen få plats på pappret. Den ska också vara så stor att det går att läsa den.'],
      exempel:{ titel:'Exempel: ett litet väggskåp på en liten yta', steg:['Skåpet är 350 mm brett och 250 mm högt. Ytan på pappret är 100 mm × 80 mm.','Skala 1:2 ger 175 mm × 125 mm. Det är för stort.','Skala 1:5 ger 70 mm × 50 mm. Det får plats.','Vid måttlinjerna skrivs 350 och 250, alltså de verkliga måtten.'] },
      ord:{
        'skala':'Hur stor ritningen är jämfört med saken, till exempel 1:10 eller 2:1.',
        'ritning':'En noggrann bild med mått som visar hur något ska tillverkas.',
        'förminskning':'Ritningen är mindre än saken. Det första talet i skalan är minst.',
        'förstoring':'Ritningen är större än saken. Det första talet i skalan är störst.',
        'måttlinje':'En linje med en pil i varje ände och måttet skrivet bredvid.',
        'verkligt mått':'Hur stor den riktiga saken är.',
        'millimeter':'Förkortas mm. 10 mm är 1 cm, och 1 000 mm är 1 meter.',
        'diameter':'Avståndet tvärs över en cirkel, genom mitten.' },
      antal:8, spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{ uppgift:'En förening ska låta en snickare bygga en anslagstavla. Tavlan ska vara 3 000 mm bred och 1 500 mm hög. Ytan på pappret är 200 mm bred och 150 mm hög.\n\nFörklara hur ritningen ska göras så att snickaren bygger rätt utan att behöva fråga. Skriv 6–8 meningar.',
        checklista:['Jag väljer en skala och visar att ritningen får plats.','Jag skriver vilka mått som ska stå på ritningen.','Jag förklarar varför det är just de måtten.','Jag har skrivit 6–8 meningar.'],
        exempel:'Tavlan är mycket större än pappret. Därför måste ritningen …',
        modell:{
          1:'Tavlan är större än pappret. Därför ritar jag en förminskning. Jag väljer skala 1:20. Då blir ritningen 150 mm bred och 75 mm hög, och det får plats. Vid måttlinjerna skriver jag 3000 och 1500. Det är de verkliga måtten, och snickaren sågar efter dem.',
          2:'Tavlan är 3 000 mm bred, så den måste förminskas. Jag prövar skala 1:10, men då blir ritningen 300 mm bred och för stor. I skala 1:20 blir den 150 mm bred och 75 mm hög. Det får plats med lite rum över för måtten. Jag ritar måttlinjer med pilar och skriver 3000 och 1500 vid dem. I hörnet skriver jag skalan och att måtten är i millimeter. Då vet snickaren direkt vad som ska sågas och behöver inte räkna om något.',
          3:'En bra ritning ska gå att följa av någon som aldrig har pratat med föreningen. Först väljer jag skala. I 1:20 blir tavlan 150 mm bred och 75 mm hög, så den får plats på ytan. Skala 1:50 får också plats, men då blir detaljerna små. Vid måttlinjerna skriver jag de verkliga måtten i millimeter, 3000 och 1500. Jag skriver också hur tjock ramen är och var skruvhålen ska sitta. Skruvhålen ritar jag en gång till i en större skala, så att de syns tydligt. I hörnet står skalan och enheten.' } }
    },
    'teknik-ak7-simulera': {
      titel:'Simulera ett trafikljus',
      forklaring:[
        'En [[simulering]] är ett test av en [[modell]] i stället för på riktigt. En modell är en förenklad bild av verkligheten. Den består ofta av regler, till exempel: ”Varje minut kommer 3 bilar till korsningen.”',
        'I modellen kan [[slumpen|slump]] avgöra en del, precis som i verkligheten. Då blir det olika resultat varje gång. Därför kör man simuleringen många gånger och jämför olika [[inställningar|inställning]].',
        'Ingenjörer använder digitala verktyg. I ett [[CAD]]-program görs exakta ritningar. Ett [[hållfasthetsprogram]] visar var en konstruktion belastas mest. Ett trafikprogram visar hur långa köerna blir.',
        'En simulering är billig och ofarlig, och man kan testa innan något byggs. Men modellen vet bara det som står i reglerna. Resultatet måste jämföras med verkligheten.'],
      exempel:{ titel:'Exempel: ett trafikljus vid ett vägarbete', steg:['Fråga: Hur länge måste det vara grönt för att kön inte ska växa?','Regler: Det kommer 9 bilar mellan två gröna ljus. En bil hinner köra var tredje sekund.','Inställning 1: Grönt i 18 sekunder. Då kör 6 bilar, och kön växer med 3 varje gång.','Inställning 2: Grönt i 27 sekunder. Då kör 9 bilar, och kön växer inte.','Modellen visar inte att en buss behöver mer tid än en bil.'] },
      ord:{
        'simulering':'Ett test av en modell i stället för på riktigt.',
        'modell':'En förenklad bild av verkligheten.',
        'slump':'Det som ingen kan veta i förväg, till exempel vad en tärning visar.',
        'inställning':'Ett val som man kan ändra i modellen, till exempel hur länge det är grönt.',
        'cad':'Ritprogram i dator för exakta ritningar med mått.',
        'hållfasthetsprogram':'Datorprogram som räknar ut hur en konstruktion klarar belastning.',
        'påfrestning':'Hur hårt ett material eller en del belastas.',
        'medelvärde':'Summan av alla värden delad med antalet värden.' },
      antal:8, spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{ uppgift:'Ett bibliotek har en maskin där man lånar böcker själv. Ibland blir det kö. Personalen undrar om de ska köpa en maskin till.\n\nFörklara hur en simulering kan hjälpa dem att bestämma sig. Skriv 6–8 meningar.',
        checklista:['Jag skriver minst två regler som modellen behöver.','Jag skriver vad som ska jämföras.','Jag skriver något som modellen inte visar.','Jag har skrivit 6–8 meningar.'],
        exempel:'Först behöver biblioteket regler för hur många som kommer. Till exempel …',
        modell:{
          1:'Biblioteket gör en modell i datorn. En regel säger hur många som kommer varje minut. En annan regel säger hur lång tid ett lån tar. Datorn räknar ut kön med en maskin. Sedan räknar den ut kön med två maskiner, och personalen jämför köerna. Modellen visar inte att någon kan behöva hjälp.',
          2:'Personalen mäter hur många som lånar varje minut och hur lång tid ett lån tar. Mätningarna blir modellens regler. Slumpen får avgöra om det kommer noll, en eller två personer. Sedan körs simuleringen många gånger med en maskin och många gånger med två. Personalen jämför hur lång kön blir i de två fallen. Är skillnaden liten kan de spara pengarna. Modellen visar inte vad som händer om en maskin går sönder.',
          3:'En maskin till kostar pengar, så biblioteket vill veta om den gör nytta. En simulering kan ge svar innan något köps. Reglerna måste bygga på mätningar, till exempel att ett lån tar 40 sekunder. Slumpen avgör exakt när varje person kommer. Personalen kör modellen hundra gånger för varje inställning och jämför både medelvärdet och den längsta kön. De kan också pröva en tredje inställning: en maskin och en person som hjälper till vid rusning. Modellen visar inte om besökarna tycker om att använda maskinen. Därför bör personalen också fråga dem som lånar.' } }
    }
  }
});
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Område: Teknik, människa, samhälle och miljö (teknik åk 7) */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2, w = 2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return LIN(r(x1), r(y1), r(bx), r(by), w) + `<polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const YTA = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>`;
const RUTA = (x, y, b, h, ...t) => YTA(x, y, b, h) + t.map((s, i) => TXT(x + b / 2, y + h / 2 + 5 + (i - (t.length - 1) / 2) * 17, s)).join('');

/* Nät: punkter = { A:[x, y, 'text'] }, kablar = ['DA', …] eller [['DA', '5'], …]. D och S ritas som rutor, routrar som cirklar */
/* kant: punkten där kabeln möter rutans eller cirkelns kant */
const kant = ([x, y, t], [u, v]) => { const dx = u - x, dy = v - y, L = Math.hypot(dx, dy), f = t ? Math.min(dx ? (t.length > 6 ? 32 : 30) / Math.abs(dx) : 9, dy ? 15 / Math.abs(dy) : 9) : 15 / L; return [Math.round((x + dx * f) * 10) / 10, Math.round((y + dy * f) * 10) / 10]; };
const NAT = (h, text, p, k, mer = '') => SVG(h, text, k.map(e => { const [ab, v] = [].concat(e), [a, b] = [p[ab[0]], p[ab[1]]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    let nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; if (ny > 0) { nx = -nx; ny = -ny; }
    if (Math.abs(ny) < 0.1) { nx = 1; ny = 0; }
    return LIN(...kant(a, b), ...kant(b, a)) + (v ? TXT(Math.round(mx + nx * 14), Math.round(my + ny * 12 + 5), v) : ''); }).join('')
  + Object.entries(p).map(([n, [x, y, t]]) => t ? `<rect x="${x - (t.length > 6 ? 32 : 30)}" y="${y - 15}" width="${t.length > 6 ? 64 : 60}" height="30" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(x, y + 5, t) : `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(x, y + 5, n)).join('') + mer);

const PAKET = SVG(150, 'Ett datapaket med fyra rader. Till: 203.0.113.7. Från: 192.0.2.15. Nummer: 3 av 8. Innehåll: en del av en bild.',
  YTA(20, 10, 260, 130) + ['Till: 203.0.113.7', 'Från: 192.0.2.15', 'Nummer: 3 av 8', 'Innehåll: del av en bild'].map((t, i) => TXT(35, 35 + i * 30, t, 'start') + (i < 3 ? LIN(20, 45 + i * 30, 280, 45 + i * 30, 0.8) : '')).join(''));

const I1 = [
  V('Figuren visar ett datapaket. Vilken rad läser en router för att veta vart paketet ska?', 'Raden ”Till”',
    [['Raden ”Nummer”','Numret visar vilken del av bilden det är. Säger det något om platsen?'],['Raden ”Innehåll”','Behöver en brevbärare läsa brevet för att hitta rätt hus?']],
    ['Vad behöver routern veta för att skicka paketet vidare?','Tänk på vad som står utanpå ett brev.'],
    'Routern läser mottagarens IP-adress på raden ”Till”. Numret används först när bilden sätts ihop igen.', PAKET),
  N('I figuren är varje streck en kabel. A, B, C, E och F är routrar. Vilket är det lägsta antalet kablar som ett paket kan gå igenom från datorn till servern?', 3,
    [[4,'Det finns en väg med fyra kablar. Finns det en kortare?'],[2,'Räkna strecken, inte routrarna. Räknade du kabeln ända fram till servern?'],[8,'Så många kablar finns det i hela figuren. Hur många behövs för en väg?']],
    ['Hur många olika vägar finns det från datorn?','Följ den övre vägen med fingret och räkna strecken. Gör sedan likadant med den nedre.'],
    'Den övre vägen går dator – A – B – server, och det är tre kablar. Den nedre vägen har fyra kablar.',
    NAT(170, 'Ett nät med en dator, fem routrar och en server. Kablar går mellan dator och A, A och B, B och server, dator och C, C och E, E och F, F och server samt A och C.', { D:[34,85,'Dator'], A:[105,30], B:[195,30], C:[85,145], E:[150,145], F:[215,145], S:[266,85,'Server'] }, ['DA','AB','BS','DC','CE','EF','FS','AC'])),
  T('Människor minns namn som fjarilar.example. Datorer behöver en adress med siffror. Vilket system översätter namnet till en IP-adress? Det skrivs med tre bokstäver.', 'DNS', ['dns-systemet','dns systemet','dns-tjänsten','dns-server','dns-servern','domain name system','domännamnssystemet','dns-servrar'],
    [['www','Tre w står ibland först i en adress. Vilket system slår upp adressen?'],['url','Url är hela webbadressen. Vad heter systemet som översätter den?'],['ip','IP-adressen är svaret man får. Vad heter systemet som ger svaret?']],
    ['Vad liknar det att slå upp ett namn och få en adress?','Systemet kallas ibland internets adressbok. De två sista bokstäverna är N och S.'],
    'DNS är som en adressbok. Den tar emot ett namn och svarar med en IP-adress.', 'Leta i förklaringen efter internets adressbok. Vad heter den?'),
  V('En fiberkabel har tunna trådar av glas. Hur skickas data genom den?', 'Som ljus som blinkar mycket snabbt',
    [['Som elektrisk ström i glastrådarna','Leder glas elektrisk ström bra? Vad kan gå genom glas?'],['Som radiovågor från ena änden till den andra','Radiovågor används i wifi. Vad behöver man glas till?']],
    ['Vad kan gå rakt igenom glas?','Tänk på ett fönster. Vad kommer in i rummet genom det?'],
    'Ljuset blinkar i glastråden, och blinkningarna betyder ettor och nollor. Därför kan mycket data skickas på kort tid.'),
  N('En bild är 600 kB stor. Den delas i datapaket. Varje paket rymmer 1,5 kB av bilden. Hur många paket blir det?', 400,
    [[900,'Du har gångrat. Kan man fråga hur många gånger 1,5 får plats i 600?'],[40,'Kontrollera svaret: Hur mycket är 40 · 1,5?'],[600,'Så blir det om varje paket rymmer 1 kB. Hur mycket rymmer ett paket här?']],
    ['Hur mycket av bilden ryms i två paket?','Två paket rymmer 3 kB tillsammans. Hur många sådana par behövs?'],
    '600 / 1,5 = 400 paket. kB betyder kilobyte och är ett mått på hur stor en fil är.'),
  O('Någon skickar ett foto. Ordna det som händer med det.',
    ['Mottagarens dator sätter ihop delarna i rätt ordning.','Fotot delas i många små delar.','Routrar skickar delarna vidare genom nätet.','Varje del får ett nummer och mottagarens adress.'], 'BDCA',
    ['Vad måste finnas på varje del innan den lämnar datorn?','Fråga vid varje rad: Kan detta hända om raden före inte har hänt?'],
    'Fotot delas (B), och delarna får nummer och adress (D). Routrarna skickar dem vidare (C). Till sist sätts de ihop (A).',
    'Hur skulle en router veta vart en del ska om den saknar adress? Vad måste komma före?'),
  V('Router B i figuren stängs av. Vilka datorer kan fortfarande nå servern?', 'Dator 1 och dator 2',
    [['Bara dator 3','Följ kabeln från dator 3. Vilken router är den kopplad till?'],['Alla tre datorerna','Går det att komma från dator 3 till servern utan att passera B?'],['Ingen av datorerna','Vilken router går dator 1 genom? Är den avstängd?']],
    ['Vilken router är varje dator kopplad till?','Stryk över B. Följ sedan kablarna från varje dator.'],
    'Dator 1 och 2 är kopplade till router A, som fungerar. Dator 3 går genom B och når inte fram.',
    NAT(180, 'Ett nät. Dator 1 och dator 2 är kopplade till router A. Router A är kopplad till servern och till router B. Dator 3 är kopplad bara till router B.', { S:[150,25,'Server'], A:[110,90], B:[220,90], x:[40,155,'Dator 1'], y:[130,155,'Dator 2'], z:[250,155,'Dator 3'] }, ['SA','AB','Ax','Ay','Bz'])),
  V('Hur går den mesta datan mellan världsdelarna?', 'I kablar på havets botten',
    [['Via satelliter i rymden','Satelliter används på en del platser. Kan de skicka lika mycket som en glasfiber?'],['Via master längs kusterna','Når signalen från en mobilmast över ett helt hav?']],
    ['Vad kan skicka mycket data hela tiden över ett hav?','Jämför hur mycket som ryms i en radiosignal och i ett knippe glastrådar.'],
    'Ungefär 99 procent av datatrafiken mellan länder går i kablar på havsbottnen. (Källa: ITU, 2026)'),
  V('Två mobiler använder samma wifi. På den ena syns en karta och på den andra en film. Varför hamnar inte filmen i fel mobil?', 'Varje mobil har en egen adress i nätet',
    [['Mobilerna får data varannan minut','Då skulle filmen stanna hela tiden. Vad står det på varje paket?'],['Mobilerna har var sin kabel till routern','De använder wifi. Hur vet routern vem som ska ha paketet?']],
    ['Hur vet routern vem ett paket är till?','Tänk på två personer som bor i samma hus och får var sitt brev.'],
    'Varje enhet i nätet har en egen IP-adress. Routern läser adressen och skickar paketet till rätt mobil.'),
];
const I2 = [
  N('Ett paket ska från datorn till servern. Det får inte passera samma router två gånger. Hur många olika vägar finns det i figuren?', 4,
    [[2,'Du har hittat vägarna genom bara en router. Kan paketet gå mellan A och B?'],[3,'Du har kanske räknat kabeln mellan A och B åt ett håll. Går den åt båda håll?'],[5,'Så många kablar finns det. Hur många hela vägar kan du följa?']],
    ['Vilka vägar börjar med router A, och vilka börjar med B?','Skriv upp varje väg med bokstäver. Ta först dem som går genom en router och sedan dem som går genom två.'],
    'Vägarna är A, B, A–B och B–A. Det blir fyra. Fler vägar gör nätet mindre känsligt.',
    NAT(170, 'Ett nät med en dator, routrarna A och B och en server. Kablar går mellan dator och A, dator och B, A och B, A och server samt B och server.', { D:[36,85,'Dator'], A:[150,28], B:[150,142], S:[264,85,'Server'] }, ['DA','DB','AB','AS','BS'])),
  N('Siffrorna visar hur många millisekunder (ms) det tar för ett paket att gå genom varje kabel. Hur många ms tar den snabbaste vägen från datorn till servern?', 16,
    [[25,'Det är den övre vägen. Kan paketet byta väg vid A?'],[17,'Det är den nedre vägen. Hur lång tid tar det att gå via både A och B?'],[14,'Du har kanske hoppat över kabeln mellan A och B. Hur lång tid tar den?']],
    ['Vilka olika vägar kan paketet ta?','Räkna ut summan för varje väg. Glöm inte vägarna som använder kabeln mellan A och B.'],
    'Vägen A–B tar 5 + 2 + 9 = 16 ms. Bara A tar 25 ms och bara B tar 17 ms. Fler routrar behöver alltså inte betyda längre tid.',
    NAT(170, 'Ett nät med tider på kablarna. Dator till A: 5. Dator till B: 8. A till B: 2. A till server: 20. B till server: 9.', { D:[36,85,'Dator'], A:[150,28], B:[150,142], S:[264,85,'Server'] }, [['DA','5'],['DB','8'],['AB','2'],['AS','20'],['BS','9']])),
  V('En fil skickas i fem paket. Mottagaren har fått paket 1, 2, 4 och 5. Vad händer oftast när man hämtar en fil?', 'Paket 3 skickas en gång till',
    [['Hela filen måste skickas om från början','Fyra paket har kommit fram. Behövs de en gång till?'],['Paket 4 får ta platsen efter paket 2','Vad skulle hända med filens innehåll om en bit saknas?']],
    ['Hur märker mottagaren att något saknas?','Titta på numren. Vad är det minsta som behövs för att filen ska bli hel?'],
    'Numren visar precis vilket paket som saknas. Då räcker det att skicka det paketet igen. Det är en av fördelarna med paket.'),
  V('En klubb flyttar sin webbsida till en ny server. Servern har en annan IP-adress. Namnet innebandy.example ska vara kvar. Vad måste klubben ändra?', 'Adressen som DNS svarar med',
    [['Namnet i alla besökares webbläsare','Namnet är ju detsamma. Vad är det som har ändrats?'],['Numren på sidans datapaket','Numren visar ordningen på paketen. Vad visar vart de ska?']],
    ['Vad är nytt efter flytten, och vad är som förut?','Tänk på vem som svarar när en webbläsare frågar var innebandy.example finns.'],
    'DNS kopplar ihop namnet med en IP-adress. När adressen ändras där hittar alla rätt, utan att märka flytten.'),
  T('Mellan två städer läggs en kabel med tunna trådar av glas. Data går genom trådarna som ljus. Vad kallas en sådan kabel?', 'fiberkabel', ['fiberkabeln','fiber','fibern','fiberoptisk kabel','optisk fiber','optisk kabel','fiberoptik','optokabel','optofiber','fiberkablar','en fiberkabel'],
    [['kopparkabel','I koppar går data som elektricitet. Vad heter kabeln när den är av glas?'],['nätverkskabel','Det är ett brett ord. Vad heter just den som har glastrådar?'],['elkabel','En elkabel för över el. Vad heter kabeln som för över ljus?']],
    ['Vad är ett annat ord för en mycket tunn tråd?','Samma ord används om trådarna i tyg och i grönsaker.'],
    'Den heter fiberkabel. Fibrerna är glastrådar, ungefär lika tunna som hårstrån.', 'Leta i förklaringen efter kabeln där data går som ljus. Vad heter den?'),
  V('Samira har ett videosamtal. Samtidigt börjar någon i samma hushåll hämta en stor fil. Nu hackar samtalet. Vad är troligast?', 'Paketen från båda delar på samma anslutning',
    [['Paketen från filen byter plats med samtalets','Varje paket har en egen adress. Kan det byta mottagare? Vad delar enheterna på?'],['Samtalets server har glömt vem Samira är','Började problemet hos servern eller när filen började hämtas?']],
    ['Vad använder båda enheterna på en gång?','Tänk på en väg där det plötsligt kommer många lastbilar.'],
    'Anslutningen klarar en viss mängd data per sekund. Filens många paket gör att samtalets paket får vänta.'),
  O('Maryam skriver cykelskolan.example i webbläsaren. Ordna det som händer.',
    ['Webbläsaren ber datorn på den adressen om sidan.','DNS svarar med en IP-adress.','Servern skickar tillbaka sidan i paket.','Webbläsaren frågar DNS var cykelskolan.example finns.'], 'DBAC',
    ['Vad måste webbläsaren veta innan den kan be om sidan?','Leta efter en fråga och dess svar. De hör ihop två och två.'],
    'Webbläsaren frågar DNS (D) och får en adress (B). Sedan ber den servern om sidan (A), och servern svarar (C).',
    'Kan webbläsaren be om sidan innan den vet adressen? Vilka rader måste komma före?'),
  V('På en skola går det inte att öppna någon webbsida med dess namn. En tekniker skriver i stället servrarnas IP-adresser. Då öppnas sidorna. Var finns felet troligast?', 'I DNS',
    [['I routern','Paketen kom fram när teknikern skrev adressen. Fungerar routern då?'],['I kabeln','Hur kom sidan till skolan om kabeln är av?'],['I servrarna','Sidorna öppnades ju. Vad skilde de två försöken åt?']],
    ['Vad är skillnaden mellan att skriva ett namn och att skriva en IP-adress?','Vilket steg hoppade teknikern över?'],
    'Med IP-adressen behövs ingen översättning. Allt annat fungerade. Då är det översättningen från namn till adress som är trasig.'),
  V('Internet består av många tusen nätverk. De ägs av olika företag, skolor och myndigheter. Hur kan de ändå skicka paket till varandra?', 'De följer samma regler för paket och adresser',
    [['De styrs av ett enda företag i ett land','Vem äger nätverken, enligt frågan? Vad måste vara lika i alla?'],['De använder routrar av samma märke','Olika märken fungerar ihop. Vad måste märkena vara överens om?']],
    ['Vad måste vara lika för att alla routrar ska förstå ett paket?','Jämför med post mellan länder. Vad har länderna kommit överens om?'],
    'Reglerna kallas protokoll. De säger hur ett paket ska se ut och var adressen ska stå. Därför kan alla nätverk samarbeta.'),
];
const I3 = [
  V('Varje cirkel i figuren är en router. En av dem är särskilt viktig. Om den stannar kan datorn inte nå servern. Vilken är det?', 'Router C',
    [['Router A','Finns det en annan väg till C om A stannar?'],['Router B','Går det att komma vidare genom A i stället?'],['Router E','Vilken annan router leder från C till servern?']],
    ['Vilken router passerar alla vägar genom?','Stryk en router i taget. Pröva om det ändå går att komma fram.'],
    'Alla vägar går genom C. Stannar A, B, E eller F finns det en annan väg. Ett bra nät har inte bara en väg vid någon punkt.',
    NAT(160, 'Ett nät med dator, fem routrar och server. Datorn är kopplad till A och B. A och B är kopplade till C. C är kopplad till E och F. E och F är kopplade till servern.', { D:[34,80,'Dator'], A:[95,28], B:[95,132], C:[150,80], E:[205,28], F:[205,132], S:[266,80,'Server'] }, ['DA','DB','AC','BC','CE','CF','ES','FS'])),
  V('I nätet i figuren får en enda kabel läggas till. Efteråt ska paketen komma fram även om en router stannar, vilken det än är. Var ska kabeln gå?', 'Mellan A och servern',
    [['Mellan A och B','Då blir det fler vägar i början. Men vad händer om C stannar?'],['Mellan datorn och C','Vägen blir kortare. Men vad händer om C stannar?']],
    ['Vilken router är farligast att förlora i nätet som det är nu?','Pröva varje förslag: Rita dit kabeln, stryk C och se om det finns en väg kvar.'],
    'Med kabeln A – server finns en väg som inte går genom C. Stannar A går paketen genom B och C i stället.',
    NAT(160, 'Ett nät med dator, tre routrar och server. Datorn är kopplad till A och B. A och B är kopplade till C. C är kopplad till servern.', { D:[34,80,'Dator'], A:[115,28], B:[115,132], C:[185,80], S:[266,80,'Server'] }, ['DA','DB','AC','BC','CS'])),
  N('En fil består av 3 000 paket. En väg klarar 200 paket per sekund. En annan väg klarar 100 per sekund. Paketen delas upp så att båda vägarna används hela tiden. Hur många sekunder tar det?', 10,
    [[15,'Så lång tid tar det med bara den snabba vägen. Vad händer när båda hjälps åt?'],[30,'Så lång tid tar det med bara den långsamma vägen. Hur många paket går det på en sekund med båda?'],[20,'Du har kanske räknat med ett medelvärde av vägarna. Används de en i taget eller samtidigt?']],
    ['Hur många paket kommer fram på en sekund när båda vägarna används?','Lägg ihop vägarna. Dela sedan antalet paket med svaret.'],
    '200 + 100 = 300 paket per sekund. 3 000 / 300 = 10 sekunder. Paket gör att en fil kan delas upp på flera vägar.'),
  V('En ö har tre internetkablar till fastlandet. Alla tre ligger bredvid varandra genom samma smala sund. Varför är ön ändå känslig?', 'Ett enda ankare kan skada alla tre på samma gång',
    [['Kablar som ligger nära stör varandras ljus','Ljuset stannar inne i varje glasfiber. Vad kan hända på sjöbottnen i ett sund med båtar?'],['Paketen kan hamna i fel kabel under vattnet','Vem väljer väg åt paketen: kabeln eller routern?']],
    ['Vad har de tre kablarna gemensamt?','Tänk på vad som kan hända på en och samma plats.'],
    'Reservvägar hjälper bara om de inte kan skadas av samma händelse. Fiske och ankare är vanliga orsaker till skador på kablar.'),
  V('En filmtjänst har kopior av samma filmer på servrar i många länder. Vad är den största tekniska nyttan?', 'Paketen får kortare väg till tittarna',
    [['Filmerna får bättre bild än originalet','En kopia är likadan som originalet. Vad skiljer om servern står nära eller långt bort?'],['Paketen kan inte korsa en landsgräns','Du kan nå sidor i andra länder. Vad vinner man ändå på att servern är nära?']],
    ['Vad ändras för paketen när servern står närmare?','Tänk dig att alla i ett land ser samma film. Hur många gånger måste den skickas över havet?'],
    'Med en kopia i närheten går filmen snabbare att hämta. Kablarna över haven slipper också bära samma film många gånger.'),
  V('Tabellen jämför två sätt att ansluta till internet. Var är satelliten det bästa valet?', 'På ett forskningsfartyg mitt på ett hav',
    [['Mellan två stora städer på var sin kust','Hur mycket data skickas mellan två stora städer? Vilket sätt klarar mest?'],['Till en hall med tusentals servrar','Servrar skickar mycket data hela tiden. Vilket sätt klarar det?']],
    ['Var går det inte att dra en kabel?','Väg två saker: hur mycket data som behövs och om platsen går att nå med kabel.'],
    'Fartyget flyttar sig och kan inte ha en kabel. Där är satelliten bäst. Städer och serverhallar behöver mycket data och kan nås med kabel.',
    TABELL('Två sätt att ansluta', ['Sätt','Mängd data','Når'], [['Fiberkabel','mycket stor','platser där kabel kan dras'],['Satellit','mindre','också platser utan kabel']])),
  V('Tre av meningarna om internet stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Vad händer med de andra paketen om en väg får kö mitt i en fil?'],['Mening 2','Känner en router till hela vägen, eller tar den ett steg i taget?'],['Mening 4','Adressen hör ihop med nätet som enheten är kopplad till. Vad händer om den byter nät?']],
    ['Vad gör varje del i systemet: router, DNS och server?','Kontrollera en mening i taget. Vilken del har fått en uppgift som en annan del har?'],
    'Webbsidorna finns på servrar. DNS har bara uppgifter om vilken adress som hör till ett namn. Därför stämmer inte mening 3.',
    RADER('Paket från samma fil kan gå olika vägar.','En router väljer vart paketet ska skickas härnäst.','DNS sparar alla webbsidor, så att de går att öppna.','En mobil kan få en annan IP-adress när den byter nät.')),
  V('Internet liknas ofta vid posten: paketen är brev, routrarna är sorteringen och IP-adressen står på kuvertet. Var stämmer liknelsen sämst?', 'Ett brev delas inte upp i numrerade bitar',
    [['Ett brev har en adress på utsidan','Har ett datapaket också en adress? Stämmer liknelsen då bra eller dåligt?'],['Ett brev sorteras på flera platser','Vad händer med ett datapaket vid varje router? Är det likt eller olikt?']],
    ['Vad händer med en bild innan den skickas på internet?','Leta efter något som är olika, inte något som är lika.'],
    'En bild delas i många paket, som kan ta olika vägar och sätts ihop hos mottagaren. Ett brev skickas helt i ett kuvert.'),
  V('I ett hem finns fem enheter bakom en router. Utåt mot internet syns bara routerns adress, 203.0.113.40. En av enheterna ber en server om en sida. Hur hamnar svaret i rätt enhet?', 'Routern minns vilken enhet som frågade',
    [['Servern vet vilken enhet som är närmast','Vilken adress ser servern, enligt frågan? Kan den se in i hemmet?'],['Alla fem enheter får svaret och väljer själva','Det skulle ge fem gånger så mycket trafik. Vem har sett frågan gå ut?']],
    ['Vem har sett både frågan inifrån och svaret utifrån?','Servern skickar svaret till 203.0.113.40. Vad måste hända sedan?'],
    'Routern håller en lista över vem som har frågat vad. När svaret kommer skickar den det vidare till rätt enhet.'),
];

omrade({ arskurs:7, amne:'teknik', omrade:'teknik-manniska-samhalle-och-miljo', namn:'Teknik, människa, samhälle och miljö',
  vadKanDu:[
    { del:'teknik-ak7-hur-fungerar-internet', spar:1, uppgift:I1[0] },
    { del:'teknik-ak7-hur-fungerar-internet', spar:1, uppgift:I1[6] },
    { del:'teknik-ak7-hur-fungerar-internet', spar:2, uppgift:I2[2] },
    { del:'teknik-ak7-hur-fungerar-internet', spar:2, uppgift:I2[3] },
    { del:'teknik-ak7-hur-fungerar-internet', spar:3, uppgift:I3[0] },
    { del:'teknik-ak7-hur-fungerar-internet', spar:3, uppgift:I3[6] }
  ],
  delar:{
    'teknik-ak7-hur-fungerar-internet': {
      titel:'Hur fungerar internet?',
      forklaring:[
        '[[Internet]] är många [[nätverk]] som är ihopkopplade. Det du skickar delas i små [[datapaket]]. Varje paket har ett nummer och mottagarens [[IP-adress]].',
        'En [[router]] läser adressen och skickar paketet ett steg vidare. Paketen kan ta olika vägar. Hos mottagaren sätts de ihop i rätt ordning med hjälp av numren.',
        'Webbsidor och filmer finns på en [[server]]. För att hitta den används [[DNS]], internets adressbok. DNS översätter ett namn, till exempel skidklubben.example, till en IP-adress.',
        'Den mesta datan går i en [[fiberkabel]], där den skickas som ljus i tunna glastrådar. Mellan världsdelar ligger kablarna på havets botten. Internet är alltså också kablar, hus och el.'],
      exempel:{ titel:'Exempel: en röstinspelning på väg', steg:['Milan spelar in en hälsning. Mobilen delar inspelningen i 20 paket.','Paketen går med wifi till routern hemma och vidare till företaget som säljer anslutningen.','En kabel får kö. Några paket skickas då en annan väg, och paket 12 kommer fram före paket 9.','Mottagarens mobil väntar in alla 20 och spelar upp dem i nummerordning.'] },
      ord:{
        'internet':'Många nätverk i hela världen som är ihopkopplade.',
        'nätverk':'Datorer och andra enheter som är ihopkopplade och kan skicka data till varandra.',
        'datapaket':'En liten del av det som skickas, med nummer och adress.',
        'ip-adress':'En enhets adress på nätet, till exempel 192.0.2.15.',
        'router':'En apparat som läser adressen på ett paket och skickar det vidare.',
        'server':'En dator som skickar webbsidor och filer till andra datorer som ber om dem.',
        'dns':'Systemet som översätter namn till IP-adresser. Kallas internets adressbok.',
        'fiberkabel':'En kabel med glastrådar där data skickas som ljus.',
        'wifi':'Trådlös koppling till routern, med radiovågor.',
        'webbläsare':'Programmet som visar webbsidor.' },
      antal:8, spar:{ 1:I1, 2:I2, 3:I3 },
      skriv:{ uppgift:'En vårdcentral behöver internet för bokningar, provsvar och videosamtal. Det finns två val.\n\nVal 1: En mycket snabb anslutning från ett företag.\nVal 2: Två långsammare anslutningar från olika företag. De kostar mer tillsammans.\n\nJämför valen och rekommendera ett. Skriv 6–8 meningar.',
        checklista:['Jag använder minst två ord från delen, till exempel router eller datapaket.','Jag skriver en fördel med varje val.','Jag rekommenderar ett val och förklarar varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'Med val 1 går alla datapaket samma väg. Det betyder att …',
        modell:{
          1:'Val 1 är snabbt. Många kan ha videosamtal samtidigt. Men alla datapaket går genom en enda anslutning. Med val 2 finns det två. Om den ena slutar fungera kan routern skicka paketen genom den andra. Jag väljer val 2, för vårdcentralen måste alltid kunna läsa provsvar.',
          2:'Val 1 ger hög fart till ett lägre pris. Det är bra när många videosamtal pågår på en gång. Nackdelen är att allt stannar om något händer hos det företaget. Val 2 är långsammare men har en reserv. Routern kan då skicka datapaketen genom den anslutning som fungerar. Personalen kommer åt bokningar och provsvar även under ett avbrott. Jag rekommenderar val 2, eftersom ett avbrott är värre än att ett samtal hackar.',
          3:'Valet handlar om vad som är viktigast: fart, pris eller säkerhet. Val 1 är snabbast och billigast, och det räcker de flesta dagar. Men alla datapaket är beroende av samma företag och samma router hos det företaget. Val 2 kostar mer varje månad, även när ingenting är trasigt. I gengäld kan paketen ta en annan väg vid ett avbrott. Provsvar är små filer, så de kommer fram även på en långsam anslutning. Videosamtal kräver mer, och de kan behöva vänta när bara en anslutning fungerar. Jag rekommenderar val 2, eftersom det viktigaste då alltid går att göra.' } }
    }
  }
});
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
