/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: fysiken-i-naturen-och-samhallet === */
/* === OMRÅDE: fysiken-i-naturen-och-samhallet === */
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

/* ---------- Figurer ---------- */
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(bx)}" y2="${r(by)}" stroke="currentColor" stroke-width="2"/><polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
/* Sträcka–tid-diagram i rätt skala. x och y: [max, steg, enhet]. linjer: [[namn, [[x, y], …], streckad?], …]. Namnet skrivs vid linjens slut. */
const GRAF = (x, y, linjer, ytext = 'Sträcka') => { const x0 = 46, x1 = 276, y0 = 196, y1 = 36, r = n => Math.round(n * 10) / 10, X = v => r(x0 + v / x[0] * (x1 - x0)), Y = v => r(y0 - v / y[0] * (y0 - y1)); let s = '';
  for (let v = 0; v <= x[0]; v += x[1]) s += `<line x1="${X(v)}" y1="${y1}" x2="${X(v)}" y2="${y0}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${X(v)}" y="${y0 + 18}" text-anchor="middle">${v}</text>`;
  for (let v = 0; v <= y[0]; v += y[1]) s += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${x0 - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  s += `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="currentColor" stroke-width="1.5"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="currentColor" stroke-width="1.5"/><text x="4" y="18">${ytext} (${y[2]})</text><text x="${x1}" y="${y0 + 38}" text-anchor="end">Tid (${x[2]})</text>`;
  linjer.forEach(([namn, p, streck]) => { const [a, b] = p[p.length - 1]; s += `<polyline points="${p.map(q => `${X(q[0])},${Y(q[1])}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="3"${streck ? ' stroke-dasharray="9 5"' : ''}/>` + (namn ? `<text x="${X(a) + 5}" y="${Y(b) + 5}" style="font-weight:700">${namn}</text>` : ''); });
  return SVG(240, `Diagram med tid i ${x[2]} på den vågräta axeln och ${ytext.toLowerCase()} i ${y[2]} på den lodräta. ${linjer.map(([n, p]) => `Linje${n ? ' ' + n : 'n'} går genom punkterna ${p.map(q => `${q[0]} ${x[2]} och ${q[1]} ${y[2]}`).join(', ')}`).join('. ')}.`, s); };
/* Lådor på ett golv: [namn, kraft i N, area i cm², bredd i bilden] */
const LADOR = rader => { let s = '<line x1="6" y1="112" x2="294" y2="112" stroke="currentColor" stroke-width="2"/>';
  rader.forEach(([n, f, a, b], i) => { const cx = 75 + i * 150; s += `<rect x="${cx - b / 2}" y="66" width="${b}" height="46" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${cx}" y="95" text-anchor="middle" style="font-weight:700">${n}</text><text x="${cx}" y="16" text-anchor="middle">${f} N</text>${PIL(cx, 24, cx, 62)}<text x="${cx}" y="132" text-anchor="middle">${a} cm²</text>`; });
  return SVG(140, `Två lådor på ett golv. ${rader.map(([n, f, a]) => `Låda ${n} trycker nedåt med ${f} newton på ${a} kvadratcentimeter`).join('. ')}.`, s); };
/* Kärl med vatten: [vänsterkant, bredd, djup i m, [[namn, djup i m], …]]. 12 bildpunkter per meter, ytan vid y = 30. */
const KARL = (karl, text) => { let s = '';
  karl.forEach(([x, b, d, p]) => { const h = d * 12; s += `<rect x="${x}" y="30" width="${b}" height="${h}" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/><polyline points="${x},22 ${x},${30 + h} ${x + b},${30 + h} ${x + b},22" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x}" y1="30" x2="${x + b}" y2="30" stroke="currentColor" stroke-width="1"/>`;
    p.forEach(([n, dj, px]) => { const cx = px || x + b / 2, cy = 30 + dj * 12; s += `<circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/><text x="${cx + 8}" y="${cy + 5}" style="font-weight:700">${n}</text>`; }); });
  return SVG(40 + Math.max(...karl.map(k => k[2])) * 12, text, s); };
/* Två rutor med partiklar. Strecket bakom varje partikel visar hur snabbt den rör sig. */
const PARTIKLAR = (la, lb) => { const P = [[22, 24, 1, 0], [66, 20, 0, 1], [114, 50, -1, 0], [34, 66, 0, -1], [58, 78, 1, 0], [106, 92, 0, -1], [24, 100, 1, 0]];
  const ruta = (x, n, l) => `<rect x="${x}" y="24" width="126" height="122" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + 63}" y="16" text-anchor="middle" style="font-weight:700">${n}</text>` + P.map(([a, b, u, v]) => { const cx = x + a, cy = 24 + b; return `<circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"/>` + PIL(cx + u * 5, cy + v * 5, cx + u * (5 + l), cy + v * (5 + l)); }).join('');
  return SVG(170, `Två rutor med lika många partiklar, lika stora. Pilarna visar farten. I ruta A är pilarna ${la > lb ? 'långa' : 'korta'}. I ruta B är pilarna ${lb > la ? 'långa' : 'korta'}.`, ruta(12, 'A', la) + ruta(162, 'B', lb) + '<text x="150" y="164" text-anchor="middle">Lång pil = hög fart</text>'); };

/* ---------- Del 1: Tryck ---------- */
const T1 = [
  V('Låda A och låda B trycker mot golvet med lika stor kraft. Vilken låda ger störst tryck?', 'Låda B',
    [['Låda A','A står på en större yta. Vad händer med trycket när kraften delas på fler kvadratcentimeter?'],['De ger lika stort tryck','Kraften är lika stor. Men är areorna lika stora?']],
    ['Vad är lika för lådorna, och vad skiljer dem åt?','Tänk dig att kraften delas ut rättvist till varje kvadratcentimeter under lådan.'],
    'Tryck = kraft : area. A: 100 : 500 = 0,2 N/cm². B: 100 : 200 = 0,5 N/cm². Samma kraft på en mindre yta ger större tryck.', LADOR([['A', 100, 500, 110], ['B', 100, 200, 44]])),
  N('En stenstaty trycker på sin sockel med 400 N. Ytan under statyn är 100 cm². Hur stort är trycket i N/cm²?', 4,
    [[40000,'Du har multiplicerat. Ska kraften delas upp på ytan eller bli större av den?'],[0.25,'Du har delat arean med kraften. Vilket tal ska delas i formeln?'],[300,'Du har subtraherat. Vilket räknesätt finns i formeln för tryck?']],
    ['Hur många newton hamnar på varje kvadratcentimeter?','Sätt in talen i formeln tryck = kraft : area.'],
    'Tryck = kraft : area = 400 N : 100 cm² = 4 N/cm².'),
  V('Ett häftstift har en vass spets och ett brett huvud. Tummen trycker på huvudet. Varför gör det inte ont i tummen?', 'Kraften sprids på en större yta vid tummen',
    [['Kraften är mycket mindre vid tummen än vid spetsen','Häftstiftet för kraften vidare. Är det kraften eller ytan som skiljer sig?'],['Huvudet är gjort av ett mjukare material än spetsen','Tänk dig att allt är av samma metall. Vad är det då som skiljer ändarna åt?']],
    ['Vad är det för skillnad på de två ändarna?','Kraften är ungefär lika stor i båda ändar. Tänk på formeln för tryck.'],
    'Samma kraft verkar i båda ändar. Huvudet har stor area, så trycket mot tummen blir litet. Spetsen har mycket liten area och ger stort tryck.'),
  T('Tryck kan mätas i newton per kvadratmeter, N/m². Enheten har också ett eget namn. Vad heter den?', 'pascal', ['pa','paskal','en pascal'],
    [['newton','Newton är enheten för kraft. Vad heter enheten för tryck?'],['kilopascal','Det är 1 000 sådana enheter. Vad heter en enda?']],
    ['Vilka bokstäver brukar stå efter ett tryck?','Enheten förkortas med två bokstäver, och den första är ett stort P.'],
    '1 N/m² är samma sak som 1 pascal, 1 Pa.', 'Leta i förklaringen efter enheten för tryck. Vad heter den?'),
  V('Bilden visar en vattentank från sidan. Var är vattentrycket störst?', 'Vid C',
    [['Vid A','Hur mycket vatten finns ovanför A jämfört med de andra punkterna?'],['Vid B','B ligger längre ner än A. Men finns det en punkt som ligger ännu längre ner?']],
    ['Vad händer med vattentrycket när man kommer djupare?','Jämför hur långt det är från ytan ner till varje punkt.'],
    'Vattentrycket ökar med djupet, eftersom mer vatten trycker ovanifrån. C ligger längst ner.', KARL([[20, 240, 9, [['A', 2, 200], ['B', 5, 60], ['C', 8, 140]]]], 'Vattentank från sidan. Punkt A ligger 2 meter under ytan, B 5 meter och C 8 meter under ytan.')),
  O('Fyra lådor trycker alla mot marken med 60 N. Bara arean under dem är olika. Ordna från störst till minst tryck.', ['Arean är 20 cm²','Arean är 60 cm²','Arean är 10 cm²','Arean är 30 cm²'], 'CADB',
    ['Ger en liten eller en stor area störst tryck när kraften är lika?','Dela 60 med varje area.'],
    'C: 60 : 10 = 6 N/cm². A: 60 : 20 = 3. D: 60 : 30 = 2. B: 60 : 60 = 1 N/cm².', 'Kraften är lika stor för alla. Vad händer med trycket när arean blir mindre?'),
  V('Vilka enheter passar i meningen? ”Ett skåp trycker på golvet med kraften 800 ___, och arean under det är 400 ___.”', 'N och cm²',
    [['cm² och N','Vilken enhet mäter en yta? Kommer kraften eller ytan först i meningen?'],['kg och cm²','Kilogram är enheten för massa. Vilken enhet har kraft?'],['N och N/cm²','N/cm² är en enhet för tryck. Vad är det andra talet i meningen?']],
    ['Vad mäts först i meningen, och vad mäts sedan?','Leta upp orden kraft och area i ordförklaringarna.'],
    'Kraft mäts i newton (N). Area mäts här i kvadratcentimeter (cm²). Trycket blir 800 : 400 = 2 N/cm².'),
  V('Luften utomhus trycker hårt på en fönsterruta. Varför trycks rutan inte in?', 'Luften inomhus trycker lika mycket tillbaka',
    [['Luft är en gas och kan inte trycka på glas','Vad är det som gör att en uppumpad boll känns hård?'],['Lufttrycket verkar bara nedåt mot marken','Lufttryck verkar åt alla håll. Vad finns på rutans andra sida?']],
    ['Vad finns på båda sidor om rutan?','Tänk på två lika starka lag som drar eller knuffar mot varandra.'],
    'Lufttrycket är nästan lika stort på båda sidor. Därför tar krafterna ut varandra och rutan sitter kvar.'),
  V('En kamel har breda, platta fötter. Varför sjunker den inte så djupt i sanden?', 'Kraften fördelas på en stor area',
    [['Breda fötter gör att kraften mot sanden blir mindre','Väger kamelen mindre för att fötterna är breda? Vad är det som ändras?'],['Breda fötter ger ett större tryck mot sanden','Skulle fötterna sjunka mer eller mindre om trycket var större?']],
    ['Vad skulle hända om kamelen hade smala hovar?','Kamelen trycker lika hårt mot marken hur fötterna än ser ut. Titta på den andra delen av formeln.'],
    'Kamelens kraft mot marken delas upp på en stor area. Då blir trycket litet, och fötterna sjunker inte så djupt.'),
];
const T2 = [
  N('En pall trycker på golvet med 36 N. Den har tre ben. Varje ben står på en yta av 4 cm². Hur stort är trycket under benen i N/cm²?', 3,
    [[9,'Du har räknat med ett enda ben. Hur många ben delar på kraften?'],[12,'12 cm² är benens area tillsammans. Vad gör du med den?'],[432,'Du har multiplicerat kraften med arean. Vad säger formeln?']],
    ['Hur stor yta står pallen på sammanlagt?','Räkna ut benens area tillsammans först. Använd sedan formeln för tryck.'],
    'Arean är 3 · 4 = 12 cm². Tryck = kraft : area = 36 N : 12 cm² = 3 N/cm².'),
  V('Tabellen visar tre möbler som står på samma mjuka matta. Vilken möbel ger troligen djupast märken?', 'Bokhyllan',
    [['Kistan','Kistan trycker med störst kraft. Men hur stor yta delar på kraften?'],['Byrån','Räkna ut trycket under byrån. Finns det någon möbel som ger mer?']],
    ['Räcker det att veta hur stor kraften är?','Räkna ut trycket för varje möbel: kraft : area.'],
    'Byrån: 600 : 300 = 2 N/cm². Bokhyllan: 800 : 200 = 4 N/cm². Kistan: 900 : 900 = 1 N/cm². Störst tryck ger djupast märken.', TABELL('Möbler på en matta', ['Möbel','Kraft (N)','Area (cm²)'], [['Byrå','600','300'],['Bokhylla','800','200'],['Kista','900','900']])),
  V('Två kärl är fyllda med vanligt vatten, lika högt. Det ena är mycket bredare. Var är vattentrycket störst?', 'Det är lika stort vid A och B',
    [['Det är störst vid A','Det bredare kärlet har mer vatten. Men vad beror vattentrycket på i en viss punkt?'],['Det är störst vid B','Blir trycket större av att kärlet är smalt? Jämför hur långt ner punkterna ligger.']],
    ['Hur långt under ytan ligger de två punkterna?','Tänk på samma djup i en bassäng och i en stor sjö. Vad är det som bestämmer trycket?'],
    'A och B ligger lika långt under ytan. Vattentrycket beror på djupet, inte på hur brett kärlet är eller hur mycket vatten som finns.', KARL([[10, 180, 7, [['A', 6]]], [230, 40, 7, [['B', 6]]]], 'Två kärl med vatten från sidan. Det vänstra är brett och det högra är smalt. Vattnet står lika högt i båda. Punkt A i det breda kärlet och punkt B i det smala ligger lika långt under ytan.')),
  N('I ett vattentorn står vattenytan 40 m högre än en kran. Vattentrycket ökar med ungefär 100 kPa för varje 10 m djup. Hur stort är vattentrycket vid kranen i kPa när vattnet står stilla? Räkna inte med lufttrycket.', 400,
    [[4000,'Du har multiplicerat 40 med 100. Men 100 kPa gäller för 10 meter. Hur många sådana steg finns i 40 meter?'],[4,'4 är antalet steg på 10 meter. Hur mycket ökar trycket för varje steg?'],[500,'Du har räknat med luftens tryck också. Vad frågar uppgiften efter?']],
    ['Hur många steg på 10 meter finns det i 40 meter?','Varje steg ger lika mycket till. Lägg ihop dem.'],
    '40 : 10 = 4 steg. 4 · 100 kPa = 400 kPa. Därför byggs vattentorn högt: höjden ger tryck i kranarna.'),
  V('En förare ska köra en jeep över en sandstrand. Först släpper föraren ut lite luft ur däcken. Varför hjälper det?', 'Däcken blir plattare och får större area mot sanden',
    [['Jeepen blir mindre tung och trycker med mindre kraft','Luften väger mycket lite jämfört med jeepen. Vad händer med däckens form?'],['Luften som släpps ut packar ihop sanden','Luften sprids åt alla håll. Titta i stället på däcken: vad ändras där?']],
    ['Hur ser ett däck ut nertill när det är lite luft i det?','Kraften från jeepen är nästan densamma. Vilken annan del av formeln har ändrats?'],
    'Med mindre luft blir däcket plattare mot marken. Arean blir större och trycket mot sanden mindre, så jeepen sjunker inte lika djupt.'),
  V('En sugkopp trycks mot en kakelvägg så att nästan all luft under den pressas ut. Varför sitter den kvar?', 'Luften utanför trycker den mot väggen',
    [['Tomrummet under den drar i väggen','Kan ett tomrum dra i något? Vad finns på utsidan av sugkoppen?'],['Gummit drar till sig kaklet','Då skulle den fastna utan att man tryckte. Vad hände med luften under den?']],
    ['På vilken sida av sugkoppen finns det mest luft?','Jämför lufttrycket på utsidan med trycket under koppen.'],
    'Under sugkoppen finns nästan ingen luft som trycker tillbaka. Lufttrycket utanför pressar därför sugkoppen mot kaklet.'),
  O('Fyra klossar står på en bänk. Ordna dem från minst till störst tryck.', ['100 N på 50 cm²','90 N på 10 cm²','200 N på 40 cm²','60 N på 60 cm²'], 'DACB',
    ['Hur många newton hamnar på varje kvadratcentimeter under kloss A?','Räkna kraft : area för varje kloss innan du ordnar.'],
    'D: 60 : 60 = 1 N/cm². A: 100 : 50 = 2. C: 200 : 40 = 5. B: 90 : 10 = 9 N/cm². Den största kraften gav alltså inte det största trycket.', 'Har du ordnat efter kraften eller efter trycket? Vad blir kraft : area för varje kloss?'),
  V('En låda byts mot en ny. Den nya trycker med dubbelt så stor kraft, och arean under den är dubbelt så stor. Vad har hänt med trycket?', 'Det är lika stort som förut',
    [['Det är dubbelt så stort','Du har räknat med kraften. Vad gör den större arean med trycket?'],['Det är fyra gånger så stort','Ska kraften multipliceras med arean eller delas med den?'],['Det är hälften så stort','Du har räknat med arean. Vad gör den större kraften med trycket?']],
    ['Vad blir trycket om du väljer egna tal?','Pröva med 100 N på 50 cm², och dubbla sedan båda talen.'],
    'Till exempel: 100 : 50 = 2 N/cm² och 200 : 100 = 2 N/cm². När kraft och area blir lika många gånger så stora ändras inte trycket.'),
  T('En tät påse chips köps nere i en dal och följer med upp på ett högt berg. Där ser påsen mer uppblåst ut. Vad heter trycket som är lägre på berget än i dalen?', 'lufttryck', ['lufttrycket','luftens tryck','luft tryck','luftryck','luft','luften','atmosfärstrycket','atmosfärstryck'],
    [['vattentryck','Finns det vatten runt påsen? Vad är det som omger den?']],
    ['Vad finns det mindre av ovanför påsen när den är högt upp?','Ordet är sammansatt. Den andra delen är ”tryck”.'],
    'Högt upp finns mindre luft ovanför, så lufttrycket är lägre. Luften inne i påsen trycker då ut den mer.', 'Tänk på vad som omger påsen. Vad är det som trycker på den utifrån?'),
];
const T3 = [
  V('Tabellen visar ungefärliga värden för två fordon som står på mjuk skogsmark. Vilken jämförelse stämmer?', 'Fordonen ger lika stort tryck mot marken',
    [['Skogsmaskinen ger femtio gånger så stort tryck','Kraften är femtio gånger så stor. Hur många gånger så stor är arean?'],['Fyrhjulingen ger störst tryck, för den har minst area','Liten area ger stort tryck om kraften är lika. Är kraften lika här?']],
    ['Vad behöver du räkna ut innan du kan jämföra?','Räkna kraft : area för båda fordonen.'],
    'Skogsmaskinen: 200 000 : 40 000 = 5 N/cm². Fyrhjulingen: 4 000 : 800 = 5 N/cm². Skogsmaskinen trycker med femtio gånger så stor kraft, men arean är också femtio gånger så stor.', TABELL('Kraft mot marken och däckens area', ['Fordon','Kraft (N)','Area (cm²)'], [['Skogsmaskin','200 000','40 000'],['Fyrhjuling','4 000','800']])),
  N('En bandtraktor trycker på marken med 120 000 N. Banden har tillsammans arean 3 m². Hur stort är trycket i kPa? (1 kPa = 1 000 Pa)', 40,
    [[40000,'Det är trycket i Pa. Hur många Pa är 1 kPa?'],[360,'Du har multiplicerat kraften med arean. Vad säger formeln?'],[360000,'Du har multiplicerat kraften med arean. Vad säger formeln?']],
    ['Vilken enhet får trycket när arean är i m²?','Räkna ut trycket i Pa först. Gör sedan om det till kPa.'],
    'Tryck = kraft : area = 120 000 N : 3 m² = 40 000 Pa. 40 000 : 1 000 = 40 kPa.'),
  V('Omar räknar ut trycket under en soffa. Kraften är 800 N och arean 400 cm². Omar skriver: ”800 : 400 = 2. Trycket är 2 Pa.” Vad ska ändras?', 'Enheten ska vara N/cm²',
    [['Enheten ska vara N','N är enheten för kraft. Vad har Omar räknat ut?'],['Talet ska vara 0,5','Då delas arean med kraften. Vad säger formeln för tryck?']],
    ['Vad betyder 1 Pa, skrivet med N och en area?','Jämför enheten i Omars area med arean i pascal.'],
    'Pascal betyder N/m². Omar har arean i cm², så enheten blir N/cm². Eftersom 1 N/cm² = 10 000 Pa är 2 N/cm² samma sak som 20 000 Pa.'),
  N('En mätare på en undervattensrobot visar det totala trycket 400 kPa. Luften ovanför vattnet trycker med ungefär 100 kPa, och vattentrycket ökar med ungefär 100 kPa för varje 10 m djup. På hur många meters djup är roboten?', 30,
    [[40,'Du har räknat som om allt tryck kom från vattnet. Vad mer trycker?'],[50,'Ska luftens tryck läggas till eller dras bort från 400?'],[3,'3 är antalet steg på 10 meter. Hur djupt är det?']],
    ['Hur stor del av trycket kommer från vattnet?','Dra bort luftens tryck först.'],
    'Vattnet trycker med 400 − 100 = 300 kPa. Det är 3 steg på 10 meter: 3 · 10 = 30 m.'),
  V('Två dammar håller kvar var sin sjö. Vid damm A är vattnet 10 m djupt, och sjön är 5 km lång. Vid damm B är vattnet 20 m djupt, och sjön är 1 km lång. Vilken damm måste tåla störst tryck längst ner?', 'Damm B, för där är vattnet djupare',
    [['Damm A, för där är sjön mycket längre','Vad beror vattentrycket på: hur stor sjön är eller hur långt ner man är?'],['Ingen av dem, för vattnet är likadant i båda','Vattnet är likadant. Men ligger dammarnas nederkanter lika långt under ytan?']],
    ['Vilken av siffrorna spelar roll för vattentrycket?','Tänk på hur trycket ändras när en dykare simmar åt sidan och när dykaren simmar nedåt.'],
    'Vattentrycket beror på djupet. Vid damm B är djupet dubbelt så stort, så vattentrycket längst ner är ungefär dubbelt så stort. Sjöns längd spelar ingen roll.'),
  N('Ett piano trycker på golvet med 2 400 N. Golvet tål högst 8 N/cm². Pianot ska stå på plattor. Hur många cm² måste plattorna ha minst tillsammans?', 300,
    [[19200,'Du har multiplicerat. Pröva ditt svar i formeln: vad blir 2 400 : 19 200?'],[75,'Har du räknat ut arean för en av fyra plattor? Uppgiften frågar efter alla tillsammans. Vad blir det då?'],[30,'Kontrollera antalet nollor. Vad blir 2 400 : 30?']],
    ['Vilken area gör att trycket blir precis 8 N/cm²?','Varje kvadratcentimeter får ta emot högst 8 N. Hur många behövs för hela kraften?'],
    'Tryck = kraft : area. Då är area = kraft : tryck = 2 400 : 8 = 300 cm². Kontroll: 2 400 : 300 = 8 N/cm².'),
  O('Fyra tryck står i olika enheter. 1 N/cm² är lika mycket som 10 000 Pa. Ordna från minst till störst tryck.', ['1 N/cm²','2 000 Pa','5 N/cm²','30 000 Pa'], 'BADC',
    ['Hur kan du göra så att alla tryck får samma enhet?','Skriv om A och C till Pa.'],
    'A är 10 000 Pa och C är 50 000 Pa. Ordningen blir 2 000 Pa (B), 10 000 Pa (A), 30 000 Pa (D) och 50 000 Pa (C).', 'Går det att jämföra talen direkt när enheterna är olika? Vad blir A och C i Pa?'),
  V('En klass har en mätare som visar trycket i vatten. De undrar om trycket beror på hur brett kärlet är. Vilket försök ger svar?', 'Olika breda kärl, mätaren på samma djup',
    [['Olika breda kärl, mätaren på olika djup','Om trycket blir olika, vad beror det då på: bredden eller djupet?'],['Samma kärl hela tiden, mätaren på olika djup','Vad undersöker klassen då? Vad var det de undrade?']],
    ['Vad är det enda som får ändras i försöket?','Klassen undrar över bredden. Då måste allt annat som påverkar trycket vara lika.'],
    'Bara bredden får ändras. Djupet påverkar vattentrycket, så det måste vara lika i alla kärl.'),
  V('En skidåkare står still på snön med lika mycket tyngd på båda skidorna. Sedan lyfter skidåkaren den ena skidan och står på bara den andra. Vad händer med kraften och trycket mot snön?', 'Kraften är lika stor, men trycket blir dubbelt så stort',
    [['Kraften blir hälften så stor, och trycket är oförändrat','Väger skidåkaren mindre på ett ben? Vad är det som ändras?'],['Kraften är lika stor, och trycket blir hälften så stort','Vad händer med trycket när samma kraft hamnar på en mindre yta?']],
    ['Vilken del av formeln ändras när den ena skidan lyfts?','Pröva med egna tal, till exempel 600 N och 1 500 cm² under varje skida.'],
    'Skidåkaren väger lika mycket, så kraften är densamma. Arean blir hälften så stor. Till exempel: 600 : 3 000 = 0,2 N/cm² på två skidor och 600 : 1 500 = 0,4 N/cm² på en. Trycket blir dubbelt så stort.')
];

/* ---------- Densitet och partiklar ---------- */
/* Mätglas med streck för var 10:e ml. glas: [[namn, ml], …] */
const MATGLAS = (glas, text) => SVG(196, text, glas.map(([n, ml], i) => { const x = 40 + i * 140, Y = v => 168 - v * 1.6; let s = `<text x="${x + 45}" y="16" text-anchor="middle" style="font-weight:700">${n}</text><rect x="${x + 26}" y="${Y(ml)}" width="38" height="${168 - Y(ml)}" style="fill:var(--n-terracotta-soft);fill-opacity:.35"/><polyline points="${x + 26},24 ${x + 26},168 ${x + 64},168 ${x + 64},24" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x + 26}" y1="${Y(ml)}" x2="${x + 64}" y2="${Y(ml)}" stroke="currentColor" stroke-width="2.5"/>`;
  for (let v = 10; v <= 80; v += 10) s += `<line x1="${x + 64}" y1="${Y(v)}" x2="${x + (v % 20 ? 56 : 50)}" y2="${Y(v)}" stroke="currentColor" stroke-width="1.5"/>` + (v % 20 ? '' : `<text x="${x + 70}" y="${Y(v) + 5}">${v}</text>`);
  return s; }).join('') + '<text x="150" y="190" text-anchor="middle">Strecken visar ml</text>');
/* Två lika stora rutor med olika många likadana partiklar */
const TATHET = SVG(150, 'Två lika stora rutor med likadana partiklar. I ruta A finns 20 partiklar tätt ihop. I ruta B finns 9 partiklar med mellanrum.', [['A', 20, 5, 22, 28], ['B', 9, 3, 38, 38]].map(([n, antal, per, dx, dy], i) => { const x = 14 + i * 146; return `<text x="${x + 63}" y="16" text-anchor="middle" style="font-weight:700">${n}</text><rect x="${x}" y="24" width="126" height="118" fill="none" stroke="currentColor" stroke-width="1.5"/>` + Array.from({ length:antal }, (_, k) => `<circle cx="${x + 63 + (k % per - (per - 1) / 2) * dx}" cy="${83 + (Math.floor(k / per) - (antal / per - 1) / 2) * dy}" r="9" fill="currentColor"/>`).join(''); }).join(''));

const D1 = [
  N('En bit betong har massan 46 g och volymen 20 cm³. Vilken densitet har betongen, i g/cm³?', 2.3,
    [[920,'Du har multiplicerat. Vad ska massan delas med?'],[26,'Du har räknat ut skillnaden. Vilket räknesätt visar tecknet i g/cm³?'],[0.43,'Du har delat volymen med massan. Vilket av talen ska stå först?']],
    ['Vad betyder g/cm³: gram gånger eller gram per kubikcentimeter?','Densitet = massa : volym. Sätt in 46 och 20.'],
    'Densitet = massa : volym = 46 : 20 = 2,3 g/cm³.'),
  V('En boll har densiteten 0,3 g/cm³. Vatten har densiteten 1,0 g/cm³. Vad händer när bollen släpps i vattnet?', 'Den flyter, för 0,3 är lägre än 1,0',
    [['Den sjunker, för 0,3 är lägre än 1,0','Tänk på kork, som också har låg densitet. Vad gör den i vatten?'],['Den stannar mitt i, för båda har en densitet','Det händer bara när talen är lika. Är de det?']],
    ['Vilket av talen är störst?','Ett ämne med lägre densitet hamnar ovanför ett med högre densitet.'],
    'Bollen har lägre densitet än vattnet. Då flyter den.'),
  V('Glas har densiteten 2,5 g/cm³. Vad betyder det?', '1 cm³ glas har massan 2,5 g',
    [['1 g glas har volymen 2,5 cm³','Vad står före strecket i g/cm³, och vad står efter?'],['Allt glas har massan 2,5 g','Har en fönsterruta och en glaspärla samma massa?']],
    ['Hur läser man enheten g/cm³ med ord?','Enheten läses ”gram per kubikcentimeter”. Tänk på en liten kub med sidan 1 cm.'],
    'Densiteten säger hur stor massa varje kubikcentimeter har. En kub av glas med sidan 1 cm har massan 2,5 g.'),
  N('En glaskula sänks ner i ett mätglas. Bilden visar vattnet före och efter. Vilken volym har kulan, i cm³? (1 ml = 1 cm³)', 20,
    [[60,'Så högt står vattnet efteråt. Hur mycket har det stigit?'],[40,'Så högt stod vattnet från början. Vad har kulan ändrat?'],[100,'Du har lagt ihop. Vilken skillnad gör kulan?']],
    ['Varför stiger vattnet när kulan läggs i?','Läs av båda mätglasen. Jämför talen.'],
    'Vattnet stiger från 40 ml till 60 ml. 60 − 40 = 20 ml, alltså 20 cm³.', MATGLAS([['Före', 40], ['Efter', 60]], 'Två mätglas med streck för var tionde milliliter. Före: vattnet når till strecket för 40. Efter: vattnet når till strecket för 60.')),
  V('Rutorna är lika stora, och alla partiklar är av samma sort. I vilken ruta har ämnet högst densitet?', 'I ruta A',
    [['I ruta B','Hur många partiklar finns i B jämfört med i A?'],['Lika hög i båda','Partiklarna är likadana. Men är det lika många på samma plats?']],
    ['Vad är det som skiljer rutorna?','Varje partikel har samma massa. I vilken ruta blir den sammanlagda massan störst?'],
    'I ruta A är partiklarna tätare packade. Då blir massan större på samma volym, och densiteten högre.', TATHET),
  V('En träkloss och en järnkloss är exakt lika stora kuber. Vad är lika för dem?', 'Volymen',
    [['Massan','Vilken kloss känns tyngst i handen? Är massan då lika?'],['Densiteten','Den ena flyter och den andra sjunker. Vad säger det om densiteten?']],
    ['Vad betyder det att två saker är lika stora?','Vilket av orden handlar om hur stor plats något tar?'],
    'Lika stora saker tar lika stor plats. De har samma volym, men järnklossen har mycket större massa.'),
  V('En stor stock flyter i en sjö. Ett gruskorn som faller i sjön sjunker. Varför?', 'Stocken har lägre densitet än vattnet',
    [['Stocken väger mindre än gruskornet','Vilken av dem skulle du orka bära?'],['Stocken är större än gruskornet','En stor sten är också stor. Flyter den?']],
    ['Är det massan eller densiteten som avgör om något flyter?','Jämför varje sak med vattnet, inte med varandra.'],
    'Trä har lägre densitet än vatten och grus har högre. Stockens stora massa spelar ingen roll, för den har också stor volym.'),
  O('En grupp ska ta reda på densiteten hos en metallbit. De börjar vid vågen. Ordna stegen.',
    ['Läsa av vattnet i mätglaset utan metallbiten.','Dela massan med volymen.','Väga metallbiten när den är torr.','Sänka ner metallbiten och läsa av vattnet igen.'], 'CADB',
    ['Vilka två värden behövs innan man kan räkna?','Volymen är skillnaden mellan två avläsningar. Vilken kommer först?'],
    'Först vägs biten (C). Sedan läses vattnet av före (A) och efter (D). Till sist räknar gruppen ut massa : volym (B).', 'Vad måste man veta om vattnet innan metallbiten läggs i?'),
  N('Hur många av materialen i tabellen flyter i vatten? Vatten har densiteten 1,0 g/cm³.', 3,
    [[2,'Du räknar troligen dem som sjunker. Vad gör ett material med lägre densitet än 1,0?'],[1,'Kork flyter bäst, men är den ensam om att ha lägre densitet än 1,0?'],[5,'Jämför varje tal med 1,0. Är alla lägre?']],
    ['Vad gäller för densiteten hos något som flyter?','Gå igenom raderna en i taget och jämför med 1,0.'],
    'Kork (0,2), ek (0,7) och paraffin (0,9) har lägre densitet än vatten och flyter. Nylon och tegel sjunker.', TABELL('Densitet, ungefär', ['Material','g/cm³'], [['kork','0,2'],['nylon','1,15'],['ek','0,7'],['tegel','1,8'],['paraffin','0,9']]))
];
const D2 = [
  N('Ett rätblock av granit har måtten 2 cm, 3 cm och 5 cm. Det väger 81 g. Vilken densitet har graniten, i g/cm³?', 2.7,
    [[8.1,'Du har delat med 10, summan av måtten. Hur räknar man ut volymen av ett rätblock?'],[2430,'Du har multiplicerat massan med volymen. Vad ska massan delas med?'],[30,'Det är volymen. Vad är nästa steg?']],
    ['Vilken volym har blocket?','Multiplicera de tre måtten med varandra. Dela sedan massan med det talet.'],
    'Volymen är 2 · 3 · 5 = 30 cm³. Densiteten är 81 : 30 = 2,7 g/cm³.'),
  N('Silver har densiteten 10,5 g/cm³. En silverring har volymen 0,4 cm³. Vilken massa har ringen, i gram?', 4.2,
    [[26.25,'Du har delat. Hur stor massa har 1 cm³ silver? Blir det mer eller mindre för 0,4 cm³?'],[10.9,'Du har lagt ihop. Vad säger densiteten om varje kubikcentimeter?'],[42,'Kontrollera decimalen. Kan 0,4 cm³ ha större massa än 1 cm³?']],
    ['Hur stor massa har 1 cm³ silver?','Ringen är mindre än 1 cm³. Massa = densitet · volym.'],
    'Massa = densitet · volym = 10,5 · 0,4 = 4,2 g.'),
  O('Tre vätskor som inte blandar sig hälls försiktigt i ett glas, och en plastkula släpps i. Ordna dem nerifrån och upp.',
    ['rapsolja, 0,92 g/cm³','sirap, 1,4 g/cm³','vatten, 1,0 g/cm³','plastkulan, 1,2 g/cm³'], 'BDCA',
    ['Var hamnar det som har högst densitet?','Skriv talen i storleksordning. Kulan lägger sig mellan två av vätskorna.'],
    'Högst densitet hamnar underst: sirap (1,4), kulan (1,2), vatten (1,0) och överst rapsolja (0,92).', 'Jämför talen två och två. Vilket av dem är störst?'),
  V('En badring ligger högt i vattnet. När luften har gått ur sjunker den djupare. Vad är det som ändras?', 'Volymen minskar mycket, men massan nästan inte alls',
    [['Massan ökar mycket, men volymen nästan inte alls','Kommer något in i ringen när luften går ut?'],['Luften som drog ringen uppåt finns inte längre kvar','Luft drar inte. Vad händer med massa : volym när ringen blir platt?']],
    ['Vad händer med ringens storlek när luften går ut?','Luften i ringen väger mycket lite. Vad händer då med densiteten?'],
    'Ringen har nästan samma massa som förut men mycket mindre volym. Då blir densiteten högre, och ringen ligger djupare.'),
  V('Vatten och vattenånga består av samma partiklar. Ändå har vattenånga mycket lägre densitet. Varför?', 'Partiklarna är mycket längre isär',
    [['Partiklarna har mycket mindre massa','Ändras partiklarnas massa när vatten blir ånga?'],['Partiklarna är mycket större','Är det storleken på partiklarna eller avståndet som ändras?']],
    ['Hur ligger partiklarna i en gas jämfört med i en vätska?','Tänk på hur många partiklar som får plats i 1 cm³ av varje.'],
    'I ångan är partiklarna långt isär. Då ryms det få av dem i varje kubikcentimeter, och densiteten blir låg.'),
  V('En klass har mätt tre bitar. Två av dem kan vara av samma material. Vilka?', 'A och C',
    [['A och B','Räkna ut massa : volym för båda. Blir det samma tal?'],['B och C','De har nästan samma massa. Men är det massan man ska jämföra?']],
    ['Vad är lika för två bitar av samma material, fast de är olika stora?','Räkna ut densiteten för varje bit och jämför.'],
    'A: 30 : 12 = 2,5. B: 45 : 15 = 3,0. C: 50 : 20 = 2,5. A och C har samma densitet.', TABELL('Mätvärden', ['Bit','Massa (g)','Volym (cm³)'], [['A','30','12'],['B','45','15'],['C','50','20']])),
  V('Luften i en luftballong värms, och ballongen stiger. Varför?', 'Den varma luften har lägre densitet än luften utanför',
    [['Den varma luften har ingen massa, och därför stiger den','Består varm luft av partiklar? Har partiklar massa?'],['Den varma luften har mindre partiklar än luften utanför','Ändrar partiklar storlek när de värms?']],
    ['Vad händer med avståndet mellan partiklarna när luft värms?','Jämför 1 m³ varm luft med 1 m³ kall luft. Var finns flest partiklar?'],
    'I varm luft är partiklarna längre isär. En kubikmeter varm luft har därför mindre massa än en kubikmeter kall. Ballongen flyter i den kallare luften.'),
  V('En ubåt släpper in vatten i sina tankar och sjunker. Skrovet är lika stort hela tiden. Vad har hänt med ubåtens densitet?', 'Den har ökat, för massan har ökat',
    [['Den har ökat, för volymen har minskat','Ändras skrovets storlek? Vad är det som har tillkommit?'],['Den har minskat, för vatten har låg densitet','Vad fanns i tankarna innan? Väger vatten mer eller mindre än det?']],
    ['Vad fanns i tankarna före vattnet?','Densitet = massa : volym. Vilket av de två värdena ändras?'],
    'Vattnet tar luftens plats i tankarna. Ubåten får större massa men samma volym, så densiteten ökar.'),
  N('1 g/cm³ är lika mycket som 1 000 kg/m³. Furu har densiteten 520 kg/m³. Hur mycket är det i g/cm³?', 0.52,
    [[5.2,'Det skulle betyda att furu sjunker. Vad ska talet delas med?'],[520000,'Du har multiplicerat. Är 520 kg/m³ mer eller mindre än 1 g/cm³?'],[52,'Kontrollera decimalen. 1 000 kg/m³ är 1 g/cm³. Är 520 mer eller mindre?']],
    ['Är 520 mer eller mindre än 1 000?','Dela talet med 1 000.'],
    '520 : 1 000 = 0,52. Furu har densiteten 0,52 g/cm³ och flyter i vatten.')
];
const D3 = [
  V('Ett armband säljs som rent silver. Det har massan 17,8 g och volymen 2 cm³. Rent silver har densiteten 10,5 g/cm³. Vad visar mätningen?', 'Armbandet är inte av rent silver',
    [['Armbandet är av rent silver','Räkna ut massa : volym. Blir det 10,5?'],['Det går inte att säga något utan att smälta det','Vad kan du räkna ut av de två mätvärdena?']],
    ['Vilken densitet har armbandet?','Räkna ut 17,8 : 2 och jämför med silver.'],
    '17,8 : 2 = 8,9 g/cm³. Det är lägre än 10,5, så armbandet kan inte vara av rent silver. Koppar har till exempel densiteten 8,9–9,0.'),
  N('En tät plastlåda har volymen 500 cm³ och väger 150 g när den är tom. Hur många gram kan man lägga i lådan innan hela lådan har samma densitet som vatten, 1,0 g/cm³?', 350,
    [[500,'Så stor får hela massan vara. Men vad väger lådan själv?'],[650,'Du har lagt ihop. Vad ska dras av från hela massan?']],
    ['Hur stor massa har 500 cm³ vatten?','Lådan och innehållet får tillsammans ha den massan. Lådan står redan för en del av den.'],
    'För att få densiteten 1,0 g/cm³ ska hela massan vara 500 g. Lådan väger 150 g. 500 − 150 = 350 g.'),
  V('Omar mäter volymen med vatten först och väger sedan stenen när den är blöt. Hur påverkar det densiteten som Omar räknar ut?', 'Den blir för hög, för massan blir för stor',
    [['Den blir för låg, för volymen blir för stor','Volymen mättes först. Vad är det som blir fel när stenen är blöt?'],['Den blir rätt, för vatten har densiteten 1,0','Räknas vattnet på stenen med när den vägs?']],
    ['Vilket av de två mätvärdena påverkas av vattnet på stenen?','Sätt in ett lite för stort tal i den delen av massa : volym. Vad händer med svaret?'],
    'Vattnet på stenen vägs med, så massan blir för stor. Volymen är rätt. Då blir massa : volym för högt.'),
  V('En kloss med densiteten 0,5 g/cm³ flyter i vatten med hälften under ytan. En kloss med 0,25 har en fjärdedel under ytan. Is har densiteten 0,9. Hur stor del av en isbit är under ytan?', 'Ungefär nio tiondelar',
    [['Ungefär en tiondel','Så stor del syns. Hur stor del är då under ytan?'],['Ungefär hälften','Det gäller för 0,5. Är 0,9 högre eller lägre?']],
    ['Vilket mönster ser du mellan densiteten och delen under ytan?','Skriv 0,5 och 0,25 som bråk. Gör samma sak med 0,9.'],
    'Delen under ytan är lika stor som densiteten jämfört med vattnets. 0,9 är nio tiondelar. Därför syns bara en liten del av ett isberg.'),
  V('En natriumatom har drygt 3 gånger så stor massa som en litiumatom. Ändå är natriums densitet bara knappt 2 gånger så hög. Vad kan man säga om atomerna?', 'Det finns färre natriumatomer i varje cm³',
    [['Det finns fler natriumatomer i varje cm³','Då hade densiteten blivit mer än 3 gånger så hög. Blev den det?'],['Det finns lika många av båda i varje cm³','Då hade densiteten blivit drygt 3 gånger så hög. Vad blev den?']],
    ['Hur hög hade natriums densitet varit om atomerna var lika många i varje cm³?','Densiteten beror på två saker: atomernas massa och hur tätt de är packade.'],
    'Med lika många atomer i varje cm³ hade densiteten blivit drygt 3 gånger så hög. Den är lägre, alltså är natriumatomerna glesare packade.', TABELL('Två metaller', ['Metall','Atomens massa (u)','g/cm³'], [['litium','7','0,53'],['natrium','23','0,97']])),
  V('Liam säger: ”Alla tunga saker sjunker.” Vilket exempel visar tydligast att det inte stämmer?', 'Ett isflak på flera ton flyter',
    [['En liten spik sjunker direkt','Är spiken tung? Handlar Liams påstående om den?'],['Ett ankare på 100 kg sjunker','Passar det med det Liam säger, eller säger det emot?']],
    ['Vad måste ett exempel ha för att säga emot Liam?','Leta efter något som är tungt men inte sjunker.'],
    'Isflaket är tungt men flyter, eftersom is har lägre densitet än vatten. Det räcker med ett sådant exempel för att visa att regeln inte stämmer.'),
  V('Sötvatten har högst densitet när det är 4 grader. En sjö är täckt av is. Vattnet i sjön är mellan 0 och 4 grader. Var är vattnet varmast?', 'Vid botten',
    [['Precis under isen','Isen är 0 grader. Vilket vatten hamnar överst: det med högre eller lägre densitet?'],['Lika varmt överallt','Vatten med olika densitet lägger sig i lager. Var hamnar det med högst densitet?']],
    ['Vilket vatten har högst densitet, det som är 0 grader eller det som är 4 grader?','Tänk på hur vätskor med olika densitet lägger sig i ett glas.'],
    'Vattnet som är 4 grader har högst densitet och hamnar vid botten. Därför kan fiskar klara vintern där.'),
  N('En isbit väger 450 g. Is har densiteten 0,9 g/cm³ och vatten 1,0 g/cm³. Hur många cm³ mindre plats tar isen när den har smält?', 50,
    [[45,'Du har räknat ut 10 procent av 450. Vilken volym hade isen från början?'],[500,'Det är isens volym. Vilken volym har vattnet?'],[450,'Det är vattnets volym. Hur stor var isens?'],[405,'Du har multiplicerat. Volym = massa : densitet.']],
    ['Vad händer med massan när isen smälter?','Räkna ut volymen två gånger med volym = massa : densitet, först för is och sedan för vatten.'],
    'Isens volym är 450 : 0,9 = 500 cm³. Vattnets volym är 450 : 1,0 = 450 cm³. Skillnaden är 50 cm³.'),
  O('Fyra bitar har mätts. Ordna dem efter densitet, den lägsta först.',
    ['30 g och 20 cm³','24 g och 30 cm³','60 g och 25 cm³','12 g och 10 cm³'], 'BDAC',
    ['Räcker det att jämföra massorna?','Räkna ut massa : volym för varje bit.'],
    'B: 24 : 30 = 0,8. D: 12 : 10 = 1,2. A: 30 : 20 = 1,5. C: 60 : 25 = 2,4.', 'Räkna ut massa : volym för varje rad. Vilket av talen är minst?')
];

/* ---------- Del 2: Värme och temperatur ---------- */
const V1 = [
  V('En termometer i en skål soppa visar 60 °C. Vad berättar siffran?', 'Hur varm soppan är',
    [['Hur mycket värme soppan har gett ifrån sig','Värme är energi som går från en sak till en annan. Kan termometern visa vart energin har gått?'],['Hur mycket energi hela soppan innehåller','Skulle siffran bli större om skålen rymde dubbelt så mycket lika varm soppa?']],
    ['Vad heter det som en termometer mäter?','Tänk på vad som händer med siffran när soppan svalnar.'],
    'Termometern mäter temperaturen, alltså hur varm soppan är. Den visar inte hur mycket energi soppan innehåller.'),
  V('En kall gurka från kylskåpet läggs på bordet i ett varmt kök. Åt vilket håll går värmen?', 'Från köket till gurkan',
    [['Från gurkan till köket','Vilken av dem är varmast? Från vad går värme alltid?'],['Kylan går från gurkan till köket','Kyla är ingen sak som kan flytta sig. Vad är det då som flyttar sig?']],
    ['Vad är varmast: gurkan eller köket?','Värme går alltid åt samma håll. Titta i förklaringen.'],
    'Värme går från det varmare till det kallare. Köket är varmare, så energi går in i gurkan tills den har rummets temperatur.'),
  T('En familj sitter en bit från en öppen spis. Ansiktena blir varma, fast den varma luften stiger upp genom skorstenen. Vad heter sättet som värmen når ansiktena på? Ordet börjar på str.', 'strålning', ['värmestrålning','strålningen','stråling','strålar','strålning från elden','infraröd strålning'],
    [['strömning','Då följer värmen med luft eller vatten som rör sig. Vart tog den varma luften vägen här?'],['ledning','Då går värmen genom ett material som man rör vid. Rör de vid elden?']],
    ['Behöver värmen här något material att gå genom?','Solens värme når jorden på samma sätt.'],
    'Värmen från elden når ansiktena som strålning. Den behöver varken luft eller något annat material.', 'Det finns tre sätt som värme sprids på. Vilket av dem fungerar på avstånd?'),
  V('Rutorna visar partiklar i samma sorts gas. I vilken ruta är temperaturen högst?', 'I ruta B',
    [['I ruta A','Vad visar pilarnas längd? Hur rör sig partiklarna när det blir varmare?'],['Det är lika varmt i båda','Partiklarna är lika många och lika stora. Men vad skiljer rutorna åt?']],
    ['Vad visar pilarna?','Temperaturen hänger ihop med hur partiklarna rör sig.'],
    'Ju högre temperatur, desto snabbare rör sig partiklarna. Pilarna är längst i ruta B.', PARTIKLAR(13, 26)),
  V('En varm dator ligger platt mot ett bord av trä. När den lyfts bort är bordet varmt just där. Hur kom det mesta av värmen till bordet?', 'Genom ledning',
    [['Genom strömning','Då behövs luft eller vatten som rör sig och tar värmen med sig. Vad fanns mellan datorn och bordet?'],['Genom strålning','Strålning fungerar på avstånd. Hur nära låg datorn bordet?']],
    ['Rörde datorn och bordet vid varandra?','Tänk på partiklar som knuffar på sina grannar.'],
    'Datorn låg tätt mot bordet. Partiklarna i datorns botten knuffade på partiklarna i bordet, och värmen gick över genom ledning.'),
  V('En spiral av papper hänger i en tråd ovanför ett varmt element. Efter en stund snurrar den. Vad får den att snurra?', 'Varm luft som stiger',
    [['Värme som leds genom tråden','Tråden kommer uppifrån. Varifrån kommer värmen?'],['Partiklar i pappret som växer','Partiklar ändrar inte storlek. Vad rör sig förbi spiralen?']],
    ['Vad finns mellan elementet och spiralen?','Vad händer med luft som blir varm?'],
    'Elementet värmer luften. Den varma luften stiger och knuffar på spiralen. Värmen följer med luften, och det kallas strömning.'),
  N('En kanna saft från kylskåpet är 5 °C. Den ställs i ett rum där det är 22 °C hela tiden. Vilken temperatur i °C har saften nästa dag?', 22,
    [[27,'Du har lagt ihop talen. När slutar värmen att gå från rummet till saften?'],[17,'17 är skillnaden från början. Vad händer med skillnaden när tiden går?'],[5,'Går det ingen värme mellan rummet och saften?']],
    ['Hur länge fortsätter värmen att gå in i saften?','Värme går bara när det finns en skillnad i temperatur.'],
    'Värme går från rummet till saften tills de har samma temperatur. Då är saften 22 °C. Den blir aldrig varmare än rummet.'),
  O('En vuxen lägger en klick smör i en kall stekpanna och slår på spisen. Ordna det som händer.', ['Smöret smälter.','Spisplattan blir varm.','Stekpannans botten blir varm.','Värme leds från pannan till smöret.'], 'BCDA',
    ['Vad blir varmt allra först?','Följ värmen från den varmaste saken till den kallaste.'],
    'Först blir plattan varm (B). Värmen leds till pannan (C) och vidare till smöret (D). Då smälter smöret (A).', 'Var kommer värmen ifrån, och vad ligger mellan den platsen och smöret?'),
  V('En hand är ungefär 33 °C på utsidan. Tabellen visar tre saker som handen håller i, en i taget. Vilken sak ger värme till handen?', 'Koppen',
    [['Nyckeln','Vad är varmast, nyckeln eller handen? Åt vilket håll går då värmen?'],['Glaset','Vad är varmast, glaset eller handen? Åt vilket håll går då värmen?']],
    ['Vilken sak är varmare än handen?','Värme går från det varmare till det kallare.'],
    'Bara koppen är varmare än handen, så värme går från koppen till handen. Från handen går värme till glaset och nyckeln. Därför känns de kalla.', TABELL('Sakernas temperatur', ['Sak','°C'], [['Glas','8'],['Nyckel','20'],['Kopp','45']])),
];
const V2 = [
  V('Liam lägger en frusen kylklamp i matlådan och säger: ”Nu går kylan in i maten.” Vad är det som händer?', 'Värme går från maten till klampen',
    [['Kyla går från klampen till luften i lådan','Kyla är ingen sak som kan flytta sig. Vad är det som flyttar sig, och från vad?'],['Klampen skapar kyla som maten tar upp','Kan kyla skapas? Vad händer med maten när energi lämnar den?']],
    ['Vad är varmast: maten eller klampen?','Maten blir kallare när energi lämnar den. Vart går energin?'],
    'Värme går från det varmare till det kallare. Maten lämnar energi till klampen, och därför blir maten kall och klampen sakta varmare.'),
  V('Ett glas och ett badkar är fyllda med vatten på 40 °C. Båda svalnar till 20 °C. Vilket av dem har gett mest värme till rummet?', 'Badkaret, för där finns mer vatten',
    [['Glaset, för det svalnar snabbare','Glaset svalnar snabbare. Men hur mycket vatten är det som svalnar?'],['Ingen, för temperaturerna är lika','Temperaturen säger hur varmt vattnet är. Säger den hur mycket vatten som finns?']],
    ['Är temperatur och värme samma sak?','Tänk dig att badkaret är tusen glas som alla svalnar.'],
    'Temperaturen är lika, men badkaret har många fler partiklar som lämnar ifrån sig energi. Därför går mer värme från badkaret.'),
  V('En stång av järn värms upp och blir då lite längre. Vad har hänt med järnets partiklar?', 'De rör sig snabbare och tar mer plats',
    [['De har blivit större','En partikel ändrar inte storlek när det blir varmt. Vad ändras i stället?'],['De har blivit fler','Har det kommit till något järn? Vad ändras hos partiklarna som redan finns där?'],['De har blivit varma och mjuka','Varm är något som hela stången är. Vad är det partiklarna gör annorlunda?']],
    ['Vad händer med partiklarnas rörelse när temperaturen stiger?','Partiklarna är lika många och lika stora som förut. Tänk på hur de rör sig.'],
    'När järnet värms rör sig partiklarna snabbare. De knuffar på varandra och får lite större avstånd. Partiklarna själva växer inte.'),
  N('En burk med vatten är 20 °C och ställs i en frys. Efter 30 minuter är vattnet 5 °C. Hur många grader per minut har temperaturen sjunkit i genomsnitt?', 0.5,
    [[2,'Du har delat tiden med graderna. Hur många grader blir det på en minut?'],[15,'15 är hur mycket temperaturen sjönk sammanlagt. Hur mycket blir det på en minut?'],[0.17,'Du har delat 5 med 30. Hur många grader sjönk temperaturen?']],
    ['Hur många grader har temperaturen sjunkit?','Dela skillnaden i grader med antalet minuter.'],
    '20 − 5 = 15 grader. 15 : 30 = 0,5 grader per minut.'),
  V('I en varmluftsugn finns en fläkt. Bröd gräddas ofta snabbare där än i en ugn utan fläkt. Vad gör fläkten?', 'Den för varm luft till hela brödet',
    [['Den ger mer värme än ugnens element','Fläkten blåser runt luften som redan finns. Varifrån kommer värmen?'],['Den leder värme genom plåten till brödet','Vad är det en fläkt sätter i rörelse?']],
    ['Vad är det en fläkt sätter i rörelse?','Tänk på vilket av de tre sätten som handlar om luft eller vatten som rör sig.'],
    'Fläkten gör att varm luft strömmar runt brödet. Mer av värmen når brödet genom strömning, och då går det snabbare.'),
  V('Två likadana burkar med lika mycket vatten stod lika långt från en stark lampa i 20 minuter. Den ena var målad svart och den andra vit. Vilken slutsats stämmer?', 'Den svarta burken tog upp mer strålning',
    [['Den vita burken tog upp mer strålning','Hur många grader steg temperaturen i varje burk?'],['Den svarta burken var varmast från början','Titta i kolumnen Start. Hur varma var burkarna då?']],
    ['Hur mycket steg temperaturen i varje burk?','Jämför kolumnerna Start och Slut. Tänk sedan på hur lampans värme når burkarna.'],
    'I den svarta burken steg temperaturen 10 grader, i den vita 4 grader. Mörka ytor tar upp mer av strålningen än ljusa ytor.', TABELL('Vattnets temperatur (°C)', ['Burk','Start','Slut'], [['Svart','20','30'],['Vit','20','24']])),
  O('Ena änden av en metallstång hålls mot något varmt. Ordna hur värmen leds genom stången.', ['Partiklar längre in i stången börjar röra sig snabbare.','Stångens ena ände värms.','Hela stången har blivit varm.','Partiklarna i den varma änden rör sig snabbare och knuffar på sina grannar.'], 'BDAC',
    ['Var i stången händer något först?','Partiklarna stannar på sina platser. Det är rörelsen som går vidare från granne till granne.'],
    'Änden värms (B). Partiklarna där rör sig snabbare och knuffar på grannarna (D). Då rör sig också partiklarna längre in snabbare (A). Till slut är hela stången varm (C).', 'Hur får partiklarna längre in veta att det är varmt i änden? Vad måste hända först?'),
  T('När det är kallt burrar en talgoxe upp fjädrarna. Då stannar mer av en gas kvar mellan dem. Gasen leder värme dåligt, så fågeln förlorar värme långsammare. Vilken gas är det?', 'luft', ['luften','stillastående luft','luftlager'],
    [['syre','Syre är en del av det som finns där. Vad kallas hela blandningen av gaser runt oss?'],['kväve','Kväve är en del av det som finns där. Vad kallas hela blandningen av gaser runt oss?']],
    ['Vad finns runt fågeln hela tiden?','Samma gas finns i små bubblor i bubbelplast.'],
    'Mellan fjädrarna stannar luft kvar. Luft leder värme dåligt, så fjädrarna och luften isolerar.', 'Tänk på vilken gas som finns runt oss hela tiden. Vad kallas den?'),
  N('En liter vatten på 20 °C blandas med en liter vatten på 60 °C. Tänk dig att ingen värme går till kärlet eller luften. Vilken temperatur i °C får blandningen?', 40,
    [[80,'Du har lagt ihop talen. Kan blandningen bli varmare än det varma vattnet?'],[60,'Det varma vattnet lämnar värme till det kalla. Vad händer då med dess temperatur?'],[30,'Kontrollera din uträkning. Vilket tal ligger precis mitt emellan 20 och 60?']],
    ['Kan blandningen bli varmare än 60 °C eller kallare än 20 °C?','Det är lika mycket av varje. Det ena vattnet sjunker lika många grader som det andra stiger.'],
    'Det varma vattnet lämnar värme till det kalla tills temperaturen är lika. Det är lika mycket av varje, så det blir mitt emellan: (20 + 60) : 2 = 40 °C.'),
];
const V3 = [
  V('Tabellen visar en kopp och en gryta med vatten. Båda svalnar till 20 °C. Vilken jämförelse stämmer?', 'Koppen är varmast, men grytan avger mest värme',
    [['Koppen är varmast och avger därför mest värme','Koppen svalnar många grader. Men hur mycket vatten är det?'],['Grytan har mest vatten och har därför högst temperatur','Vad visar kolumnen med grader? Hänger den ihop med mängden vatten?']],
    ['Vad säger de två kolumnerna var för sig?','Räkna liter gånger antalet grader som vattnet svalnar. Jämför talen.'],
    'Koppen har högst temperatur. Den svalnar 70 grader men har bara 0,2 liter: 0,2 · 70 = 14. Grytan svalnar 30 grader och har 5 liter: 5 · 30 = 150. Mest värme kommer från grytan.', TABELL('Vatten i två kärl', ['Kärl','Liter','°C'], [['Kopp','0,2','90'],['Gryta','5','50']])),
  V('En satellit ute i rymden blir varm av solen. Runt den är det nästan tomrum. Hur blir satelliten av med värme?', 'Bara genom strålning',
    [['Genom strömning, för rymden är mycket kall','Vad behöver kunna röra sig för att värme ska spridas genom strömning?'],['Genom ledning till partiklarna i rymden','Hur många partiklar finns det i ett tomrum?']],
    ['Vilka av de tre sätten behöver partiklar?','Tänk på hur värmen kom till satelliten från början.'],
    'Ledning och strömning behöver partiklar. I rymden finns nästan inga, så värmen kan bara lämna satelliten som strålning.'),
  V('Sara säger: ”När en ballong ligger i solen växer luftens partiklar. Därför blir ballongen större.” Vad är en bättre förklaring?', 'Partiklarna rör sig snabbare och trycker ut ballongen',
    [['Partiklarna blir fler och fyller ut ballongen','Ballongen är knuten. Kan det komma in fler partiklar?'],['Partiklarna blir varma och samlas högst upp i ballongen','En partikel är inte varm i sig. Hur rör sig partiklarna när temperaturen stiger?']],
    ['Vad ändras hos partiklarna när temperaturen stiger?','Antalet partiklar och deras storlek är som förut. Hur träffar de ballongens insida?'],
    'Partiklarna ändrar inte storlek eller antal. De rör sig snabbare och stöter hårdare och oftare mot insidan. Då trycks ballongen ut.'),
  N('En liter vatten på 80 °C hälls ihop med tre liter vatten på 20 °C. Tänk dig att ingen värme går till kärlet eller luften. Vilken temperatur i °C får blandningen?', 35,
    [[50,'50 ligger mitt emellan 80 och 20. Är det lika mycket av varje sort?'],[100,'Du har lagt ihop temperaturerna. Kan blandningen bli varmare än 80 °C?'],[65,'Är det mest varmt eller mest kallt vatten? Åt vilket håll dras temperaturen då?']],
    ['Kommer blandningen att hamna närmare 20 °C eller 80 °C?','Tänk dig fyra liter var för sig: 80, 20, 20 och 20 grader. Fördela graderna lika.'],
    '(80 + 20 + 20 + 20) : 4 = 140 : 4 = 35 °C. Det varma vattnet sjunker 45 grader, och varje liter kallt vatten stiger 15 grader. 3 · 15 = 45.'),
  V('Två likadana burkar med het soppa skulle svalna. Den ena stod i luft och den andra i en balja med vatten. Varför blev det så stor skillnad?', 'Vatten leder bort värme bättre än stillastående luft',
    [['Vattnet i baljan var kallare än luften i rummet','Titta i kolumnen Runt om. Hur varma var luften och vattnet?'],['Vattnet i baljan innehöll mer kyla än luften i rummet','Finns kyla som en sak? Vart går soppans energi?']],
    ['Vad var lika för de två burkarna, och vad var olika?','Värme lämnar soppan i båda fallen. Vad avgör hur snabbt den kommer vidare?'],
    'Luften och vattnet var lika varma. Men vatten tar upp och leder bort värme mycket bättre än luft, så soppan i baljan svalnade snabbare.', TABELL('Soppan efter 10 minuter (°C)', ['Plats','Runt om','Soppa'], [['I luft','15','64'],['I vatten','15','40']])),
  O('Fyra kärl med vatten svalnar till 20 °C. Ordna dem efter hur mycket värme de avger. Börja med det som avger mest.', ['2 liter på 30 °C','1 liter på 90 °C','10 liter på 25 °C','3 liter på 60 °C'], 'DBCA',
    ['Räcker det att titta på temperaturen?','Räkna ut hur många grader varje kärl svalnar. Multiplicera med antalet liter.'],
    'D: 3 · 40 = 120. B: 1 · 70 = 70. C: 10 · 5 = 50. A: 2 · 10 = 20. Både mängden vatten och skillnaden i temperatur spelar roll.', 'Har du bara tittat på temperaturen eller bara på antalet liter? Hur kan båda räknas med?'),
  V('Ett stort fönster är helt tätt. En kall vinterdag drar det ändå kallt längs golvet under fönstret. Vad är den bästa förklaringen?', 'Rumsluften kyls vid rutan och sjunker',
    [['Kylan utifrån går rakt genom glaset','Är kyla en sak som kan gå genom glas? Vad gör värmen i rummet?'],['Värmen strålar in och pressar luften nedåt','Vad är varmast: rummet eller det som finns utanför? Åt vilket håll går då värmen?']],
    ['Vad händer med luften som är närmast det kalla glaset?','Vad händer med luft som blir varm? Tänk sedan tvärtom.'],
    'Luften vid rutan lämnar värme till det kalla glaset. Den kallare luften sjunker och strömmar ut över golvet. Det är strömning, fast ingen luft kommer in.'),
  V('En klass vill veta om metall leder värme bättre än trä. Ena änden av varje stav står i varmt vatten som läraren har hällt upp. Klassen mäter hur snabbt den andra änden blir varm. Vilken plan ger svar?', 'Lika långa och lika tjocka stavar, samma vatten',
    [['Kort stav av metall och lång stav av trä, samma vatten','Om metallstaven blir varm först, vad kan det bero på?'],['Lika långa stavar, men varmare vatten till metallstaven','Hur många saker skiljer försöken åt?']],
    ['Vad är det enda som får skilja stavarna åt?','Pröva varje plan: räkna hur många saker som är olika.'],
    'Klassen undrar över materialet. Då måste längden, tjockleken och vattnets temperatur vara lika, så att bara materialet skiljer.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Hur kommer solens värme till jorden?'],['Mening 2','Vad behövs för att värme ska gå från en sak till en annan?'],['Mening 4','Partiklar rör sig också i kalla saker. Hur mycket rör de sig jämfört med i varma?']],
    ['Vad är skillnaden mellan temperatur och värme?','Pröva varje mening med ett exempel, till exempel ett glas och ett badkar med lika varmt vatten.'],
    'En termometer visar temperaturen, inte mängden energi. Ett glas och ett badkar kan ha samma temperatur men mycket olika mycket energi.', RADER('Värme kan gå genom ett tomrum.', 'Mellan två lika varma saker går ingen värme över sammanlagt.', 'En termometer visar hur mycket energi en sak innehåller.', 'Partiklarna i en isbit rör sig.')),
];

/* ---------- Del 3: Fart och rörelse ---------- */
const F1 = [
  N('En drönare flyger 80 m rakt fram på 10 s. Vilken fart har den i m/s?', 8,
    [[800,'Du har multiplicerat. Hur många meter hinner drönaren på en enda sekund?'],[0.125,'Du har delat tiden med sträckan. Vilket tal ska delas i formeln?'],[70,'Du har subtraherat. Vilket räknesätt finns i formeln för fart?']],
    ['Hur många meter hinner drönaren på en sekund?','Sätt in talen i formeln fart = sträcka : tid.'],
    'Fart = sträcka : tid = 80 m : 10 s = 8 m/s.'),
  N('Diagrammet visar en robotgräsklippare som kör rakt fram. Hur många meter har den kört efter 30 s?', 15,
    [[30,'30 är tiden. På vilken axel läser du av sträckan?'],[20,'Det är sträckan när linjen slutar. Hur många sekunder har gått då?'],[10,'Vilken tid hör till 10 meter? Följ linjen lite längre.']],
    ['På vilken axel står tiden, och på vilken står sträckan?','Leta upp 30 s och gå rakt upp till linjen. Gå sedan rakt åt vänster.'],
    'Från 30 s går man upp till linjen och sedan åt vänster. Där står 15 m.', GRAF([40, 10, 's'], [20, 5, 'm'], [['', [[0, 0], [40, 20]]]])),
  V('Diagrammet visar hur en robotdammsugare kör i en lång korridor. Vad gör den mellan 20 s och 30 s?', 'Den står still',
    [['Den kör med jämn fart','Hur många meter till har den kört under de tio sekunderna?'],['Den kör baklänges','Då skulle den komma närmare starten. Vad händer med linjen mellan 20 s och 30 s?']],
    ['Vilken sträcka visar linjen vid 20 s, och vilken visar den vid 30 s?','Tiden går. Ändras sträckan?'],
    'Vid 20 s har den kört 6 m, och vid 30 s också 6 m. Tiden går, men sträckan ändras inte. Då står den still.', GRAF([50, 10, 's'], [12, 2, 'm'], [['', [[0, 0], [20, 6], [30, 6], [50, 12]]]])),
  V('Två båtar startar samtidigt från samma brygga. Vilken båt har högst fart?', 'Båt A',
    [['Båt B','Hur långt har varje båt kommit efter 20 s?'],['De har lika hög fart','Linjerna slutar vid samma tid. Slutar de vid samma sträcka?']],
    ['Hur långt har varje båt kommit efter lika lång tid?','Jämför hur branta linjerna är.'],
    'Efter 40 s har båt A kört 200 m och båt B 100 m. Linje A är brantare, så båt A har högst fart.', GRAF([40, 10, 's'], [200, 50, 'm'], [['A', [[0, 0], [40, 200]]], ['B', [[0, 0], [40, 100]], true]])),
  V('Displayen på en elcykel visar 18 km/h. Vad betyder det?', 'Den kommer 18 km på en timme med den farten',
    [['Den har rullat 18 km sedan den startade','Då skulle det stå km. Vad betyder ”/h”?'],['Den behöver 18 timmar för att komma en kilometer','Vilket av orden kilometer och timme hör ihop med talet 18?']],
    ['Vad är k, m och h förkortningar för?','Läs enheten högt med ”per” i stället för strecket.'],
    'km/h betyder kilometer per timme. Med den farten kommer cykeln 18 km på en timme.'),
  N('Ett tåg kör 20 m/s. Hur fort är det i km/h? (1 m/s = 3,6 km/h)', 72,
    [[5.6,'Du har delat med 3,6. Blir talet större eller mindre när 1 m/s är 3,6 km/h?'],[23.6,'Du har adderat 3,6. Varje m/s är 3,6 km/h. Hur många sådana finns det?'],[60,'Du har räknat med 3. Vad står det i uppgiften?']],
    ['Hur många km/h är 2 m/s?','Varje m/s är 3,6 km/h. Tåget har 20 sådana.'],
    '20 · 3,6 = 72 km/h.'),
  N('En delfin simmar med farten 6 m/s i 5 s. Hur många meter kommer den?', 30,
    [[1.2,'Du har delat. Hur långt kommer delfinen på en sekund, och hur långt på två?'],[11,'Du har adderat. Delfinen simmar 6 meter varje sekund. Hur många sekunder är det?']],
    ['Hur långt kommer delfinen på en sekund?','Den simmar lika långt varje sekund. Hur blir det efter fem sekunder?'],
    'Delfinen simmar 6 m varje sekund. Sträckan = fart · tid = 6 · 5 = 30 m.'),
  O('Så långt kom fyra djur på 10 s. Ordna dem från lägst till högst fart.', ['Hare, 150 m','Sköldpadda, 1 m','Katt, 80 m','Igelkott, 15 m'], 'BDCA',
    ['Vad är lika för alla djuren?','Tiden är densamma. Då räcker det att jämföra hur långt de kom.'],
    'Alla fick 10 s. Sköldpaddan 0,1 m/s, igelkotten 1,5 m/s, katten 8 m/s och haren 15 m/s.', 'Tiden är lika för alla. Vad säger då sträckan om farten?'),
  V('En buss och en spårvagn kör samma sträcka på 400 m. Bussen behöver 40 s och spårvagnen 50 s. Vilken har högst fart?', 'Bussen, för den behöver kortast tid',
    [['Spårvagnen, för den har det största talet','50 är en tid. Är det snabbt att behöva lång tid för samma sträcka?'],['De har lika hög fart, för sträckan är lika','Sträckan är lika. Men är tiden också lika?']],
    ['Vad betyder det att behöva kortare tid för samma sträcka?','Räkna ut farten för båda med fart = sträcka : tid.'],
    'Bussen: 400 : 40 = 10 m/s. Spårvagnen: 400 : 50 = 8 m/s. Kortare tid för samma sträcka betyder högre fart.'),
];
const F2 = [
  V('Liam ser diagrammet över en budcykel och säger: ”Cykeln kör först uppför en backe och sedan på plan väg.” Vad visar linjen i stället?', 'Cykeln kör först och står sedan still',
    [['Cykeln ökar farten och håller den sedan jämn','Efter 20 s: hur många meter till kommer cykeln?'],['Cykeln kör först fram och sedan tillbaka','Då skulle avståndet till starten bli mindre. Vad gör linjen efter 20 s?']],
    ['Vad står på axlarna? Finns höjden med där?','Läs av sträckan vid 20 s och vid 40 s. Har den ändrats?'],
    'Diagrammet är ingen bild av vägen. Det visar hur sträckan ändras med tiden. De första 20 s kör cykeln 100 m. Sedan ändras inte sträckan, så cykeln står still.', GRAF([40, 10, 's'], [120, 20, 'm'], [['', [[0, 0], [20, 100], [40, 100]]]])),
  N('Diagrammet visar en kabin i en linbana. Vilken fart har kabinen i m/s?', 5,
    [[300,'300 m är hela sträckan. Hur lång tid tog den?'],[0.2,'Du har delat tiden med sträckan. Vad säger formeln?'],[100,'100 m har kabinen åkt efter en viss tid. Vilken tid är det, och vad blir då farten?']],
    ['Vilken punkt på linjen är enkel att läsa av?','Läs av en sträcka och tiden som hör till den. Använd sedan formeln för fart.'],
    'Efter 60 s har kabinen åkt 300 m. Fart = sträcka : tid = 300 m : 60 s = 5 m/s.', GRAF([60, 20, 's'], [300, 100, 'm'], [['', [[0, 0], [60, 300]]]])),
  N('En buss kör 6 km på 15 minuter. Stoppen vid hållplatserna är inräknade i tiden. Vilken medelfart har bussen i km/h?', 24,
    [[0.4,'Det är antalet kilometer på en minut. Hur långt blir det på en timme?'],[90,'Du har multiplicerat 6 med 15. Hur många gånger går 15 minuter på en timme?'],[2.5,'Du har delat tiden med sträckan. Vad säger formeln?']],
    ['Hur stor del av en timme är 15 minuter?','Hur långt skulle bussen komma om den fortsatte likadant i en hel timme?'],
    '15 minuter går 4 gånger på en timme. 4 · 6 = 24 km på en timme, alltså 24 km/h.'),
  N('En häst galopperar i 54 km/h. Hur fort är det i m/s? (1 m/s = 3,6 km/h)', 15,
    [[194.4,'Du har multiplicerat med 3,6. Är det rimligt att springa nästan 200 meter på en sekund?'],[50.4,'Du har subtraherat 3,6. Hur många gånger får 3,6 plats i 54?']],
    ['Blir talet större eller mindre när man går från km/h till m/s?','Hur många gånger får 3,6 plats i 54?'],
    '54 : 3,6 = 15 m/s.'),
  V('Diagrammet visar en truck som kör i ett stort lager. När är trucken snabbast?', 'Mellan 20 s och 30 s',
    [['Mellan 30 s och 60 s','Där är linjen högst upp. Men hur många meter kör trucken på tio sekunder där?'],['Mellan 0 s och 20 s','Hur många meter kör trucken på tio sekunder där? Finns det en del där den hinner längre?']],
    ['Visar en hög punkt eller en brant linje att farten är hög?','Räkna ut hur många meter trucken kör på 10 s i varje del.'],
    '0–20 s: 40 : 20 = 2 m/s. 20–30 s: 40 : 10 = 4 m/s. 30–60 s: 30 : 30 = 1 m/s. Linjen är brantast mellan 20 s och 30 s.', GRAF([60, 10, 's'], [120, 20, 'm'], [['', [[0, 0], [20, 40], [30, 80], [60, 110]]]])),
  N('En bro är 900 m lång. Ett ensamt lok kör in på bron med farten 15 m/s och håller den hela vägen. Hur många sekunder tar det tills lokets front är framme vid brons slut?', 60,
    [[13500,'Du har multiplicerat. Loket kör 15 meter varje sekund. Hur många sådana bitar är bron?'],[885,'Du har subtraherat. Hur många bitar på 15 meter får plats på bron?']],
    ['Hur många meter kör loket på en sekund?','Hur många bitar på 15 meter får plats på 900 meter?'],
    'Tid = sträcka : fart = 900 : 15 = 60 s.'),
  V('En duva flyger 20 m/s. En bil på en landsväg kör 70 km/h. Vilken av dem är snabbast? (1 m/s = 3,6 km/h)', 'Duvan',
    [['Bilen','70 är ett större tal än 20. Men har talen samma enhet?'],['De är lika snabba','Räkna om duvans fart till km/h. Blir det precis 70?']],
    ['Går det att jämföra talen direkt?','Räkna om den ena farten, så att båda får samma enhet.'],
    'Duvan: 20 · 3,6 = 72 km/h. Det är lite snabbare än bilens 70 km/h.'),
  T('En spårvagn startar, bromsar och stannar många gånger på en tur. Någon delar hela sträckan med hela tiden. Vad kallas farten som räknas ut?', 'medelfart', ['medelfarten','en medelfart','medel fart','medelhastighet','medelhastigheten','genomsnittsfart','genomsnittlig fart','snittfart','medel'],
    [['fart','Farten ändras hela tiden. Vad kallas den när hela turen räknas ihop?'],['medelvärde','Rätt tanke. Men vad heter det när det handlar om fart?']],
    ['Visar resultatet farten i ett visst ögonblick eller för hela turen?','Ordet är sammansatt. Den första delen finns också i ett ord för summan delad med antalet.'],
    'Hela sträckan delad med hela tiden är medelfarten. Tiden då spårvagnen står still räknas in.', 'Tänk på en fart som gäller hela turen. Vad kallas den?'),
  O('Sara och en lärare står på land och ska ta reda på hur fort en kanot paddlas, i km/h. I vilken ordning passar stegen?', ['Multiplicera med 3,6.','Mät upp 50 m längs stranden.','Dela 50 m med tiden.','Ta tid när kanoten passerar de 50 metrarna.'], 'BDCA',
    ['Vad behöver Sara veta för att kunna räkna ut en fart?','Vilken enhet får farten när den räknas med meter och sekunder?'],
    'Först mäts sträckan (B) och sedan tiden (D). Sträcka : tid ger farten i m/s (C). Till sist blir den km/h (A).', 'Vilka två saker måste mätas innan det går att räkna?'),
];
const F3 = [
  N('Ett tåg kör i 60 km/h under en timme. Sedan kör det i 100 km/h under tre timmar. Vilken medelfart har tåget på hela resan i km/h?', 90,
    [[80,'80 är mitt emellan 60 och 100. Men körde tåget lika lång tid i båda farterna?'],[360,'360 km är hela sträckan. Hur lång tid tog den?'],[40,'Räkna ut hur långt tåget kommer på varje del. Vad blir hela sträckan delad med hela tiden?']],
    ['Hur långt kommer tåget på varje del av resan?','Räkna ut hela sträckan och hela tiden. Använd dem i formeln för fart.'],
    'Sträckan är 1 · 60 + 3 · 100 = 360 km. Tiden är 4 timmar. 360 : 4 = 90 km/h. Medelfarten ligger närmare 100, eftersom tåget körde längre tid i den farten.'),
  V('En båt kör 12 km till en ö med farten 12 km/h. Hem kör den samma väg med farten 6 km/h. Vad stämmer om medelfarten på hela turen?', 'Den är 8 km/h, för hemvägen tog längst tid',
    [['Den är 9 km/h, för det är mitt emellan 6 och 12','Hur många timmar tog varje väg? Var de lika långa?'],['Den är 9 km/h, för båda vägarna var lika långa','Vägarna är lika långa. Men hur lång tid tog var och en?']],
    ['Hur många timmar tar vägen dit, och hur många tar vägen hem?','Hela sträckan är 24 km. Dela den med hela tiden.'],
    'Vägen dit tar 1 timme och vägen hem 2 timmar. 24 km : 3 h = 8 km/h. Båten körde längre tid i den låga farten, och därför blir medelfarten lägre än 9.'),
  V('Två drönare flyger åt samma håll, bredvid varandra. B börjar en bit längre fram än A. Vad stämmer när 20 s har gått?', 'De är lika långt från startlinjen',
    [['De har precis samma fart','Vad visar farten i diagrammet: att linjerna möts eller hur branta de är?'],['De har stannat bredvid varandra','Hur ser en linje ut när något står still?']],
    ['Vad läser man av på den lodräta axeln där linjerna möts?','Jämför linjernas lutning. Är de lika branta?'],
    'Vid 20 s är båda 80 m från startlinjen. Linje A är brantare, så A har högre fart (4 m/s mot 2 m/s) och flyger om B just då.', GRAF([40, 10, 's'], [160, 40, 'm'], [['A', [[0, 0], [40, 160]]], ['B', [[0, 40], [40, 120]], true]], 'Avstånd från startlinjen')),
  V('Diagrammet visar hur långt från sin laddplats en robot är. Vad gör roboten mellan 30 s och 50 s?', 'Den kör tillbaka mot laddplatsen',
    [['Den kör nedför en lång ramp','Vad står på den lodräta axeln: höjd eller avstånd?'],['Den bromsar in tills den står still','Hur ser linjen ut när något står still? Titta mellan 20 s och 30 s.']],
    ['Vad står på den lodräta axeln?','Läs av avståndet vid 30 s och vid 50 s. Blir det större eller mindre?'],
    'Avståndet till laddplatsen minskar från 20 m till 0 m. Roboten kör alltså tillbaka. Farten är 20 : 20 = 1 m/s.', GRAF([50, 10, 's'], [20, 5, 'm'], [['', [[0, 0], [20, 20], [30, 20], [50, 0]]]], 'Avstånd')),
  N('Två tåg passerar en station samtidigt, bredvid varandra och åt samma håll. Det ena håller 25 m/s och det andra 20 m/s. Hur många meter är det mellan tågen efter 1 minut?', 300,
    [[5,'Så mycket växer avståndet på en sekund. Hur många sekunder är en minut?'],[1500,'Så långt har det snabbare tåget kommit. Var är det andra tåget?'],[1200,'Så långt har det långsammare tåget kommit. Var är det andra tåget?'],[2700,'Du har lagt ihop sträckorna. Men tågen kör åt samma håll. Vad är skillnaden mellan sträckorna?']],
    ['Hur mycket växer avståndet varje sekund?','Gör om minuten till sekunder innan du räknar.'],
    'Avståndet växer med 25 − 20 = 5 m varje sekund. På 60 s blir det 5 · 60 = 300 m.'),
  V('En ren springer 300 m på 1 minut. Omar skriver: ”300 : 1 = 300. Farten är 300 m/s.” Vad ska Omar ändra?', 'Tiden, från minuter till sekunder',
    [['Sträckan, från meter till kilometer','Vilken enhet för sträcka finns i m/s?'],['Ordningen, så att tiden delas med sträckan','Vad säger formeln för fart? Är det ordningen som är fel här?']],
    ['Vilka enheter måste sträckan och tiden ha för att farten ska bli m/s?','Är det rimligt att en ren springer 300 meter på en sekund?'],
    '1 minut är 60 s. Fart = 300 m : 60 s = 5 m/s. Omars tal gäller meter per minut.'),
  O('Fyra farter står i olika enheter. 1 m/s är 3,6 km/h. Ordna från lägst till högst fart.', ['36 km/h','5 m/s','900 m per minut','72 km/h'], 'BACD',
    ['Hur kan du göra så att alla farter får samma enhet?','Räkna om till m/s. För C: hur många sekunder är en minut?'],
    'A: 36 : 3,6 = 10 m/s. B: 5 m/s. C: 900 : 60 = 15 m/s. D: 72 : 3,6 = 20 m/s.', 'Har du jämfört talen utan att räkna om dem? Vad blir varje fart i m/s?'),
  V('En buss kör förbi fyra hållplatser utan att stanna. Tabellen visar tid och sträcka från A. Mellan vilka hållplatser är medelfarten högst?', 'Mellan B och C',
    [['Mellan C och D','Där är sträckan längst. Hur många minuter tar den?'],['Mellan A och B','Hur många kilometer kör bussen på en minut där? Jämför med de andra.']],
    ['Hur långt kör bussen mellan två hållplatser, och hur lång tid tar det?','Räkna ut hur många kilometer bussen kör på en minut i varje del.'],
    'A–B: 2 km på 4 min = 0,5 km/min. B–C: 2 km på 2 min = 1 km/min. C–D: 4 km på 5 min = 0,8 km/min. Högst mellan B och C, 60 km/h.', TABELL('Bussens tur', ['Hållplats','Tid (min)','Sträcka (km)'], [['A','0','0'],['B','4','2'],['C','6','4'],['D','11','8']])),
  V('Två bussar kör samma väg och startar samtidigt. Båda är framme efter 20 minuter. Buss 1 stod still i 5 minuter på vägen, men buss 2 stannade aldrig. Vad måste stämma?', 'Buss 1 körde ibland fortare än buss 2',
    [['Buss 1 hade högre medelfart än buss 2','Hela sträckan och hela tiden är lika för bussarna. Vad blir då medelfarten?'],['Buss 2 hade högre medelfart än buss 1','Räknas tiden då buss 1 stod still in i medelfarten? Vad blir sträcka : tid för var och en?']],
    ['Vad vet du om hela sträckan och hela tiden för bussarna?','Buss 1 hade bara 15 minuter att köra på.'],
    'Sträckan och tiden är lika, så medelfarten är lika. Buss 1 hann hela vägen på 15 minuters körning och måste därför ibland ha kört fortare än buss 2.'),
];

omrade({
  arskurs:'7', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak7-tryck', spar:1, uppgift:T1[0] },
    { del:'fysik-ak7-densitet', spar:1, uppgift:D1[6] },
    { del:'fysik-ak7-varme-och-temperatur', spar:1, uppgift:V1[1] },
    { del:'fysik-ak7-fart-och-rorelse', spar:1, uppgift:F1[0] },
    { del:'fysik-ak7-tryck', spar:2, uppgift:T2[1] },
    { del:'fysik-ak7-densitet', spar:2, uppgift:D2[4] },
    { del:'fysik-ak7-varme-och-temperatur', spar:3, uppgift:V3[2] },
    { del:'fysik-ak7-fart-och-rorelse', spar:3, uppgift:F3[0] }
  ],
  delar:{
    'fysik-ak7-tryck': {
      titel:'Tryck',
      forklaring:[
        '[[Tryck]] är hur mycket [[kraft]] som trycker på varje bit av en yta. Formeln är: tryck = kraft : [[area]]. Samma kraft på en liten yta ger stort tryck. På en stor yta blir trycket litet.',
        'Kraft mäts i newton (N), area i cm² eller m². Då får trycket enheten N/cm² eller N/m². 1 N/m² kallas 1 [[pascal]] (Pa), och 1 000 Pa är 1 kPa. [[Massa]] är något annat än kraft: den mäts i kg. En sak med massan 1 kg trycker på golvet med ungefär 10 N.',
        '[[Vattentryck]] ökar med djupet, för då finns det mer vatten ovanför. För varje 10 meter blir det ungefär 100 kPa högre. Hur stor sjön är spelar ingen roll.',
        'Luften runt oss trycker också, åt alla håll. Det kallas [[lufttryck]] och är ungefär 100 kPa vid havet. Vi märker det sällan, eftersom det oftast är lika stort på båda sidor av en sak. Högre upp är lufttrycket lägre.'],
      exempel:{ titel:'Exempel: Resväskan', steg:['En resväska trycker på golvet med 160 N. Den ligger ner, och arean mot golvet är 1 600 cm².','Tryck = kraft : area = 160 : 1 600 = 0,1 N/cm².','Sedan ställs väskan på sina fyra hjul. Varje hjul har arean 2 cm² mot golvet, så arean är 4 · 2 = 8 cm².','Tryck = 160 : 8 = 20 N/cm².','Kraften är densamma hela tiden. Arean blev mycket mindre, och därför blev trycket 200 gånger så stort.'] },
      ord:{ 'tryck':'Hur mycket kraft som trycker på varje bit av en yta. Tryck = kraft : area.', 'kraft':'Ett drag eller en knuff. Mäts i newton (N).', 'area':'Hur stor en yta är, till exempel i cm² eller m².', 'pascal':'En enhet för tryck. 1 Pa = 1 N/m². Förkortas Pa. 1 kPa är 1 000 Pa.', 'massa':'Hur mycket materia en sak består av. Mäts i kilogram (kg).', 'vattentryck':'Trycket i vatten. Det ökar ju djupare man kommer.', 'lufttryck':'Trycket från luften runt oss. Det verkar åt alla håll.' },
      antal:8, spar:{ 1:T1, 2:T2, 3:T3 },
      skriv:{ uppgift:'En stor grävmaskin ska köra in på en mjuk gräsmatta. Först lägger föraren ut breda, hårda skivor som maskinen kör på.\n\nFörklara med fysik varför skivorna hjälper. Skriv 6–8 meningar.',
        checklista:['Jag använder orden kraft, area och tryck.','Jag skriver vad som är lika med och utan skivor.','Jag skriver vad som ändras och vad det leder till.','Jag har skrivit 6–8 meningar.'],
        exempel:'Grävmaskinen är tung och trycker på marken med stor kraft. Utan skivor …',
        modell:{
          1:'Grävmaskinen trycker på marken med stor kraft. Kraften är lika stor med och utan skivor. Utan skivor är det bara banden som ligger mot gräset. Skivorna är bredare, så arean blir större. Då delas kraften på en större yta. Trycket mot gräset blir mindre, och maskinen sjunker inte.',
          2:'Tryck räknas ut med formeln tryck = kraft : area. Grävmaskinen väger lika mycket hela tiden, så kraften mot marken är nästan densamma med och utan skivor. Utan skivor verkar kraften bara på ytan under banden. Då blir trycket så stort att den mjuka gräsmattan ger efter. Skivorna är hårda och sprider ut kraften på en större area. Varje kvadratcentimeter gräs får då ta emot mindre kraft. Eftersom trycket blir mindre sjunker maskinen inte ner.',
          3:'Om marken håller beror inte bara på hur stor kraften är, utan på hur stort trycket är. Tryck = kraft : area. Kraften från grävmaskinen är nästan lika stor med och utan skivor, eftersom skivorna väger lite jämfört med maskinen. Det som ändras är arean. Om skivorna gör arean fyra gånger så stor blir trycket bara en fjärdedel. Till exempel blir 40 kPa då 10 kPa, och det klarar gräsmattan bättre. Skivorna måste vara hårda, för mjuka skivor skulle böja sig så att kraften bara hamnade mitt under banden.' } },
    },
    'fysik-ak7-densitet': {
      titel:'Densitet och partiklar',
      forklaring:[
        '[[Densitet]] är hur stor [[massa]] något har för varje bit av sin [[volym]]. Formeln är: densitet = massa : volym. Enheten är ofta g/cm³. Vatten har densiteten 1,0 g/cm³.',
        'Densiteten beror på två saker: hur stor massa varje [[partikel]] har och hur tätt partiklarna är packade. En liten och en stor bit av samma ämne har samma densitet.',
        'Ett föremål med lägre densitet än vatten flyter. Har det högre densitet sjunker det. Det är alltså inte massan som avgör, utan massan jämfört med volymen.',
        'Volymen hos en ojämn sak går att mäta med vatten i ett [[mätglas]]. Vattnet stiger lika mycket som sakens volym. 1 ml = 1 cm³.'],
      exempel:{ titel:'Exempel: Tvålen i badkaret', steg:['En tvål väger 96 g. När den trycks ner i ett mätglas stiger vattnet från 300 ml till 420 ml.','Volymen är 420 − 300 = 120 ml, alltså 120 cm³.','Densitet = massa : volym = 96 : 120 = 0,8 g/cm³.','0,8 är lägre än vattnets 1,0. Tvålen flyter.'] },
      ord:{ 'densitet':'Massan för en viss volym. Densitet = massa : volym. Mäts till exempel i g/cm³.', 'massa':'Hur mycket materia en sak består av. Mäts i gram eller kilogram.', 'volym':'Hur stor plats något tar. Mäts till exempel i cm³ eller liter.', 'partikel':'En av de mycket små delar som allt är byggt av, till exempel en atom.', 'mätglas':'Ett smalt glas med streck som visar volymen.' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ uppgift:'En apelsin med skal flyter i vatten. När den är skalad sjunker den, fast den väger mindre. I skalet finns många små håligheter med luft.\n\nFörklara med fysik hur det kan bli så. Skriv 6–8 meningar.',
        checklista:['Jag använder orden massa, volym och densitet.','Jag jämför apelsinen med vattnet, både med och utan skal.','Jag förklarar vad luften i skalet betyder.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det är densiteten som avgör om apelsinen flyter. Med skal …',
        modell:{
          1:'Det är densiteten som avgör om apelsinen flyter. Densitet är massa delat med volym. Skalet har mycket luft i sig. Därför ökar volymen mycket men massan bara lite. Med skal har apelsinen lägre densitet än vatten, och den flyter. Utan skal är densiteten högre än vattnets. Då sjunker apelsinen.',
          2:'Om något flyter beror på densiteten, inte på hur mycket det väger. Densitet = massa : volym. I apelsinens skal finns små håligheter med luft. Luften har mycket liten massa men tar plats. Med skal får apelsinen därför stor volym jämfört med massan, och densiteten blir lägre än 1,0 g/cm³. När skalet tas bort minskar både massan och volymen, men volymen minskar mest. Densiteten blir högre än vattnets, och apelsinen sjunker.',
          3:'Det verkar konstigt att apelsinen sjunker när den väger mindre. Men det är inte massan som avgör, utan massan jämfört med volymen. Skalet är fullt av luft, och i luft är partiklarna långt isär. Varje kubikcentimeter skal har därför liten massa. Tillsammans med skalet får hela apelsinen en densitet under 1,0 g/cm³, och den flyter. Fruktköttet består mest av vatten med socker löst i, så dess densitet är lite högre än rent vattens. Utan skalet är det bara fruktköttet som räknas, och då sjunker apelsinen. En flytväst fungerar på samma sätt som skalet.' } },
    },
    'fysik-ak7-varme-och-temperatur': {
      titel:'Värme och temperatur',
      forklaring:[
        'Allt består av [[partiklar|partikel]] som rör sig. [[Temperatur]] visar hur varmt något är: ju högre temperatur, desto snabbare rör sig partiklarna. Partiklarna själva blir varken fler eller större. Men när de rör sig snabbare tar de ofta lite mer plats tillsammans.',
        '[[Värme]] är energi som går från något varmare till något kallare. Den går tills temperaturen är lika. Kyla är ingen sak som kan flytta sig. När något blir kallt har värme lämnat det.',
        'Hur mycket värme något kan avge beror både på temperaturen och på mängden. En stor gryta med ljummet vatten kan avge mer värme än en liten kopp med hett vatten.',
        'Värme sprids på tre sätt. [[Ledning]]: partiklar knuffar på sina grannar. [[Strömning]]: varm luft eller varmt vatten rör sig och tar värmen med sig. [[Strålning]]: värmen går som strålar och behöver inget material, så den kan gå genom [[tomrum]]. Metall leder värme bra. Stillastående luft leder dåligt och [[isolerar]].'],
      exempel:{ titel:'Exempel: Potatisen på tallriken', steg:['En nykokt potatis är 80 °C. Tallriken och rummet är 20 °C.','Potatisen ligger mot tallriken. Där går värme över genom ledning, och tallriken blir varm.','Luften närmast potatisen värms och stiger. Den tar med sig värme genom strömning.','Potatisen avger också värme genom strålning. Det känns om man håller handen bredvid.','Partiklarna i potatisen rör sig allt långsammare. När allt har samma temperatur går ingen mer värme över.'] },
      ord:{ 'partikel':'En mycket liten del. Allt består av partiklar som rör sig.', 'temperatur':'Hur varmt något är. Mäts i grader Celsius (°C) med en termometer.', 'värme':'Energi som går från något varmare till något kallare.', 'ledning':'När värme går genom ett material eller mellan saker som rör vid varandra.', 'strömning':'När luft eller vatten rör sig och tar värmen med sig.', 'strålning':'När värme går som strålar, till exempel från solen eller en eld.', 'tomrum':'En plats där det nästan inte finns några partiklar, till exempel i rymden.', 'isolerar':'Hindrar värme från att gå ut eller in.' },
      antal:8, spar:{ 1:V1, 2:V2, 3:V3 },
      skriv:{ uppgift:'En stuga är iskall. En vuxen tänder en kamin av järn i ena hörnet. Efter några timmar är hela stugan varm.\n\nFörklara hur värmen har spridits från elden till resten av stugan. Skriv 6–8 meningar.',
        checklista:['Jag använder minst två av orden ledning, strömning och strålning.','Jag skriver varifrån och vart värmen går.','Jag skriver vad som händer med temperaturen i stugan.','Jag har skrivit 6–8 meningar.'],
        exempel:'Elden inne i kaminen är mycket varmare än järnet. Därför går värme …',
        modell:{
          1:'Elden värmer kaminens järn. Värmen går genom järnet. Det kallas ledning. Sedan värmer kaminen luften närmast. Den varma luften stiger och strömmar runt i stugan, och det kallas strömning. Till slut stiger temperaturen i hela stugan.',
          2:'Värme går alltid från något varmare till något kallare. Elden är varmast, så värmen går först till kaminens järn och sedan genom järnet, vilket kallas ledning. Kaminens utsida blir varm och värmer luften intill. Den varma luften stiger mot taket, och kallare luft strömmar in i stället. Så sprids värmen genom strömning i hela rummet. Den som sitter framför kaminen får också värme genom strålning. Temperaturen i stugan stiger så länge kaminen ger mer värme än stugan förlorar.',
          3:'I kaminen rör sig partiklarna i elden mycket snabbt, och de knuffar igång partiklarna i järnet. Rörelsen går från granne till granne genom metallen, och det kallas ledning. Från järnets utsida går värmen vidare på två sätt samtidigt. Strålningen går rakt ut och värmer väggar och möbler direkt, utan att luften behövs. Luften intill kaminen värms, stiger och byts ut mot kallare luft, så att en strömning går runt i rummet. Temperaturen stiger först nära kaminen och uppe vid taket, och sist i hörnen vid golvet. Den slutar stiga när stugan förlorar lika mycket värme genom väggarna som kaminen ger.' } },
    },
    'fysik-ak7-fart-och-rorelse': {
      titel:'Fart och rörelse',
      forklaring:[
        '[[Fart]] är hur lång [[sträcka]] något rör sig på en viss tid. Formeln är: fart = sträcka : tid. Med meter och sekunder blir enheten [[m/s]], och med kilometer och timmar blir den [[km/h]]. 1 m/s är 3,6 km/h. Från m/s till km/h multiplicerar man med 3,6. Åt andra hållet delar man.',
        'Vet man farten går det att räkna ut resten: sträcka = fart · tid och tid = sträcka : fart. Kontrollera att enheterna hör ihop. En minut är 60 sekunder.',
        '[[Medelfart]] är hela sträckan delad med hela tiden, också tiden då man står still. Den är inte alltid mitt emellan två farter. Farten som har hållits längst tid påverkar mest.',
        'Ett [[sträcka–tid-diagram]] visar hur sträckan ändras med tiden. Det är ingen bild av vägen. En brant linje betyder hög fart, och en vågrät linje betyder att saken står still. Visar den lodräta axeln avståndet till en plats kan linjen också gå nedåt. Då är saken på väg tillbaka.'],
      exempel:{ titel:'Exempel: Paketroboten', steg:['En robot med paket kör 120 m på 60 s. Sedan väntar den i 40 s vid en dörr. Till sist kör den 80 m till på 100 s.','Farten på första delen: 120 : 60 = 2 m/s. I ett diagram blir linjen brant.','Vid dörren ändras inte sträckan. Linjen blir vågrät.','Sista delen: 80 : 100 = 0,8 m/s. Linjen går uppåt igen, men inte lika brant.','Medelfarten: hela sträckan är 200 m och hela tiden är 200 s. 200 : 200 = 1 m/s.'] },
      ord:{ 'fart':'Hur lång sträcka något rör sig på en viss tid. Fart = sträcka : tid.', 'sträcka':'Hur långt något har rört sig, till exempel i meter.', 'm/s':'Meter per sekund: hur många meter något rör sig på en sekund.', 'km/h':'Kilometer per timme. 1 m/s = 3,6 km/h.', 'medelfart':'Hela sträckan delad med hela tiden.', 'sträcka–tid-diagram':'Ett diagram med tiden på den vågräta axeln och sträckan på den lodräta.' },
      antal:8, spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ uppgift:'En robot levererar mat. Så här långt från restaurangen har den kommit vid några olika tider:\n\n0 min: 0 m\n2 min: 200 m\n5 min: 200 m\n10 min: 600 m\n\nBeskriv robotens tur och hur linjen ser ut i ett sträcka–tid-diagram. Skriv 6–8 meningar.',
        checklista:['Jag skriver vad roboten gör i var och en av de tre delarna.','Jag skriver hur linjen ser ut i varje del.','Jag har med minst en fart eller medelfarten, med enhet.','Jag har skrivit 6–8 meningar.'],
        exempel:'Under de första två minuterna kör roboten 200 m. Då går linjen …',
        modell:{
          1:'Först kör roboten 200 m på 2 minuter. Farten är 100 m per minut. Linjen går brant uppåt. Sedan står roboten still i 3 minuter. Då är linjen vågrät. Till sist kör den 400 m på 5 minuter, och linjen går uppåt igen.',
          2:'Under de första två minuterna kör roboten 200 m. Farten är 200 : 2 = 100 m per minut, och linjen går brant uppåt. Mellan minut 2 och minut 5 är sträckan 200 m hela tiden. Roboten står alltså still, och linjen är vågrät. Efter det kör den från 200 m till 600 m på 5 minuter. Farten är 400 : 5 = 80 m per minut. Linjen går uppåt igen, men den är lite mindre brant än i början.',
          3:'Turen har tre delar, och de syns på hur linjen lutar. Först kör roboten 200 m på 2 minuter, alltså 100 m per minut, och där är linjen brantast. I mitten är linjen vågrät i 3 minuter, eftersom roboten står still. Den sista delen är 400 m på 5 minuter, och linjen är mindre brant eftersom farten bara är 80 m per minut. Hela sträckan är 600 m och hela tiden är 10 minuter, så medelfarten är 60 m per minut. Det är samma sak som 1 m/s. Medelfarten är lägre än båda farterna, eftersom tiden då roboten står still räknas in.' } },
    },
  }
});
})();
/* === SLUT: fysiken-i-naturen-och-samhallet === */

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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

/* ---------- Laborationsrapporten ---------- */
const L1 = [
  V('I en rapport om gummiband står det: ”Vi hängde en mutter i bandet och mätte bandets längd med linjal. Sedan hängde vi i en till.” Vilken del av rapporten är det?', 'Utförande',
    [['Resultat','Resultatet är det man fick fram. Står det något mätvärde här?'],['Slutsats','En slutsats svarar på frågan. Får man veta något svar här?'],['Hypotes','En hypotes skrivs före försöket. Berättar meningarna vad gruppen trodde eller vad den gjorde?']],
    ['Berättar meningarna vad gruppen trodde, gjorde eller kom fram till?','Leta efter verben: hängde, mätte. Vad beskriver de?'],
    'Meningarna berättar steg för steg hur gruppen gjorde. Det är utförandet.'),
  V('En grupp ska undersöka hur långt en leksaksvagn rullar från ramper av olika höjd. Vilken mening är en hypotes?', 'Vagnen rullar nog längst från den högsta rampen, eftersom den får mest fart där',
    [['Vagnen rullade längst från den högsta rampen, 130 cm','Är det skrivet före eller efter försöket? Titta på verbet.'],['Vi släppte vagnen tre gånger från varje höjd och mätte sträckan','Berättar meningen vad gruppen tror eller vad den gjorde?']],
    ['Vilken mening kan skrivas innan någon har släppt vagnen?','En hypotes säger vad man tror och varför.'],
    'Hypotesen är en förutsägelse med ett skäl. De andra meningarna är ett resultat och en del av utförandet.'),
  O('Här är fem delar av en laborationsrapport. Ordna dem som de brukar stå i rapporten.', ['Slutsats','Utförande','Fråga','Resultat','Hypotes'], 'CEBDA',
    ['Vilken del måste finnas innan man kan börja planera?','Dela upp delarna: vilka skrivs före försöket och vilka skrivs efter?'],
    'Fråga (C), hypotes (E), utförande (B), resultat (D) och slutsats (A). Material brukar stå precis före utförandet.', 'Vad behöver man veta först, och vad kan man inte skriva förrän efter mätningen?'),
  N('En grupp mätte hur långt ett gummiband blev när samma mutter hängde i det. De fick 13 cm, 14 cm och 15 cm. Vilket är medelvärdet i cm?', 14,
    [[42,'42 är summan. Hur många mätningar är det?'],[21,'Du har delat med 2. Hur många mätningar är det?'],[15,'15 är det största värdet. Hur räknar man ut ett medelvärde?']],
    ['Vad gör man med alla mätvärden först?','Dela sedan summan med antalet mätningar.'],
    'Medelvärde = summan : antalet = (13 + 14 + 15) : 3 = 42 : 3 = 14 cm.'),
  V('I en rapport står det: ”Material: en ramp och en leksaksvagn. Utförande: Vi släppte vagnen högst upp på rampen och mätte hur långt den rullade på golvet.” Vad saknas i materialet?', 'Ett måttband',
    [['Ett stoppur','Vad mätte gruppen: en tid eller en sträcka?'],['En våg','Står det i utförandet att gruppen vägde något?']],
    ['Vad gjorde gruppen som kräver ett verktyg?','Läs utförandet. Vad är det som mäts?'],
    'Gruppen mätte en sträcka. Då behövs ett måttband, och det ska stå med i materialet.'),
  T('En fläkt blåste ibland på pappershelikoptern när den föll. Det kan ha gjort mätningarna osäkra. Vad kallas en sådan sak i en laborationsrapport?', 'felkälla', ['felkällan','en felkälla','felkällor','fel källa'],
    [['mätfel','Mätfelet är hur mycket ett mätvärde blev fel. Vad kallas orsaken till felet?'],['fel','Du är nära. Vad kallas det som felet kommer ifrån?']],
    ['Vad gör fläkten med mätningarna?','Ordet är sammansatt. Den andra delen betyder också en plats där vatten rinner fram ur marken.'],
    'Det som kan ha gjort resultatet osäkert kallas felkälla.', 'Leta i förklaringen efter ordet för något som gör resultatet osäkert. Vilket är det?'),
  V('Tabellen kommer från en rapport om en leksaksvagn och en ramp. Vilken mening berättar bara vad som mättes?', 'Från 20 cm höjd rullade vagnen 95 cm',
    [['En hög ramp ger vagnen mer fart än en låg ramp','Finns farten med i tabellen, eller är det en förklaring?'],['Vi tror att 40 cm höjd skulle ge ännu mer','Har gruppen mätt vid 40 cm?']],
    ['Vilken mening kan du kontrollera genom att läsa av en rad?','Skilj på det som gruppen mätte och det som gruppen tänker om det.'],
    'I tabellen står 20 cm höjd och 95 cm sträcka. De andra meningarna är en förklaring och en förutsägelse.', TABELL('Så långt rullade vagnen', ['Höjd (cm)','Sträcka (cm)'], [['10','60'],['20','95'],['30','130']])),
  V('Frågan är: Faller en pappershelikopter långsammare med långa vingar? Med korta vingar tog fallet 1,8 s och med långa 2,6 s, från samma höjd. Vilken mening passar som slutsats?', 'Helikoptern med långa vingar föll långsammare',
    [['Fallet tog 1,8 s och 2,6 s från samma höjd','Det är resultatet. Vad säger tiderna om frågan?'],['Vi tror att långa vingar bromsar helikoptern','Skrivs en sådan mening före eller efter försöket?']],
    ['Vilken mening svarar på frågan?','Läs frågan en gång till. Slutsatsen ska vara svaret, utifrån mätningen.'],
    'Slutsatsen svarar på frågan med hjälp av resultatet. Längre tid från samma höjd betyder att helikoptern föll långsammare.'),
  V('I ett utförande står det: ”Vi släppte pappershelikoptern från en bra höjd och tog tid.” Vad behöver stå där för att någon annan ska kunna göra likadant?', 'Hur många meter höjden var',
    [['Vilken veckodag försöket gjordes','Skulle fallet ta olika lång tid på en måndag och en tisdag?'],['Vem i gruppen som hade idén','Behöver man veta det för att kunna göra om försöket?']],
    ['Vad betyder ”en bra höjd” för någon som inte var med?','Leta efter ordet som kan tolkas på olika sätt.'],
    '”En bra höjd” kan vara 1 m eller 3 m. Skriv måttet, till exempel ”2 m över golvet”. Då kan andra göra om försöket.'),
];
const L2 = [
  V('En klass bygger små båtar av folie och lastar dem med muttrar. Vilket utförande går bäst att göra om för någon annan?', 'Vi vek en båt av en 20 cm lång och 20 cm bred foliebit och lade i en mutter i taget',
    [['Vi vek en stor och stabil båt av folie, lade den i vatten och fyllde den försiktigt med många muttrar','Hur stor är ”stor”? Kan någon annan bygga en likadan båt?'],['Vi gjorde båten på samma sätt som gruppen bredvid och lastade den sedan så att den nästan sjönk','Vet den som läser hur gruppen bredvid gjorde?']],
    ['Vilket utförande innehåller mått i stället för ord som ”stor”?','Tänk dig att en klass på en annan skola bara har den här meningen.'],
    'Med mått och tydliga steg kan andra göra likadant. Ord som ”stor” och ”försiktigt” betyder olika saker för olika personer.'),
  N('En grupp tog tid på en pappershelikopter tre gånger och fick 2,1 s, 2,4 s och 2,4 s. Vilket är medelvärdet i sekunder?', 2.3,
    [[2.4,'2,4 är värdet som kom oftast. Hur räknar man ut medelvärdet?'],[6.9,'6,9 är summan. Vad ska den delas med?'],[2.25,'Räknade du 2,4 bara en gång? Alla tre mätningar ska vara med. Vad blir summan då?']],
    ['Hur många mätningar ska räknas med?','Lägg ihop alla tre tiderna och dela med antalet.'],
    '(2,1 + 2,4 + 2,4) : 3 = 6,9 : 3 = 2,3 s.'),
  V('Tabellen visar hur långt ett gummiband blev med olika många muttrar. Alla värden är medelvärden. Vilken slutsats håller?', 'Bandet blev längre med fler muttrar, från 1 till 3',
    [['Med 15 muttrar skulle bandet bli 40 cm långt','Hur många muttrar har gruppen provat? Vet man att det fortsätter likadant?'],['Alla gummiband blir 2 cm längre för varje mutter','Hur många olika gummiband har gruppen mätt?']],
    ['Vad har gruppen mätt, och vad har den inte mätt?','Pröva varje slutsats: finns det ett mätvärde i tabellen som visar det?'],
    'Gruppen har mätt ett enda band med 1, 2 och 3 muttrar. Slutsatsen ska bara säga det. Med 15 muttrar kan bandet till exempel gå av.', TABELL('Gummibandets längd', ['Muttrar','Längd (cm)'], [['1','12'],['2','14'],['3','16']])),
  V('En grupp trodde att den bredaste foliebåten skulle bära flest muttrar. Mätningen visade att den mellersta bar flest. Vad ska stå i rapporten?', 'Att hypotesen inte stämde, och vad som mättes',
    [['En ny hypotes som passar bättre ihop med resultatet','Hypotesen skrevs före försöket. Kan den som läser se vad gruppen trodde om den byts efteråt?'],['Att försöket misslyckades och inte går att använda','Gruppen har lärt sig något om båtarna. Vad?']],
    ['Är ett försök misslyckat för att det inte blev som man trodde?','Den som läser vill veta både vad gruppen trodde och hur det blev.'],
    'En hypotes får vara fel. Hypotesen står kvar, och slutsatsen berättar att den inte stämde och vad mätningen visade i stället.'),
  V('En leksaksvagn rullade 84 cm, 86 cm, 31 cm och 85 cm från samma ramp. Den gången det blev 31 cm körde vagnen in i ett stolsben. Hur ska gruppen göra i rapporten?', 'Skriva alla värden och berätta varför 31 cm inte räknas med',
    [['Stryka 31 cm ur tabellen och bara skriva de andra tre värdena','Hur ska den som läser få veta att något hände?'],['Byta ut 31 cm mot 85 cm, som är det värde man kunde vänta sig','Har gruppen mätt 85 cm den gången?']],
    ['Vad behöver den som läser rapporten få veta?','Ett mätvärde får lämnas utanför medelvärdet om det finns en känd orsak. Men vad måste man då göra?'],
    'Alla mätvärden ska stå i rapporten. Det finns en känd orsak till att 31 cm avviker, så det går att lämna det utanför medelvärdet om man skriver det och varför.'),
  O('Fem meningar kommer från samma rapport om en pappershelikopter. Ordna dem som delarna brukar stå i en rapport.', ['Med ett gem tog fallet 2,4 s i medelvärde och med tre gem 1,6 s.','Påverkar antalet gem hur lång tid fallet tar?','Helikoptern föll snabbare med tre gem än med ett.','Jag tror att fler gem ger kortare tid, eftersom helikoptern då blir tyngre.','Vi släppte helikoptern från 2 m, fem gånger med ett gem och fem gånger med tre.'], 'BDEAC',
    ['Vilken mening är en fråga, och vilken innehåller ”jag tror”?','Skilj på meningen med mätvärden och meningen som svarar på frågan.'],
    'Fråga (B), hypotes (D), utförande (E), resultat (A) och slutsats (C).', 'Vilken del av rapporten hör varje mening till? Vilken del kommer sedan?'),
  V('En pappershelikopter faller från 1 m höjd. Fallet tar ungefär 1 s, och tiden tas för hand med ett stoppur. Alla tider skiljer sig mycket åt. Vad minskar felkällan mest?', 'Att öka höjden, så att fallet tar längre tid',
    [['Att skriva tiderna med fler decimaler i tabellen','Blir knapptryckningen säkrare av fler decimaler?'],['Att göra en enda mätning, men mycket noga','Hur märker man då om just den mätningen blev fel?']],
    ['Varför blir tiden osäker när man trycker på ett stoppur för hand?','Man trycker kanske 0,2 s fel varje gång. När spelar det störst roll?'],
    'Ett fel på 0,2 s är stort när fallet tar 1 s men mindre viktigt när det tar 3 s. Höjden ska vara säker, till exempel en trappa där läraren släpper.'),
  V('I en rapport står det: ”Vi lyste med samma lampa på en liten fläkt med solcell. Avståndet var 10 cm, 20 cm och 30 cm. Vi räknade hur många varv fläkten snurrade på 10 s.” Vilken fråga undersökte gruppen?', 'Hur påverkar avståndet till lampan fläktens fart?',
    [['Vilken lampa får fläkten att snurra fortast?','Hur många lampor använde gruppen?'],['Hur länge kan fläkten snurra utan ljus?','Mätte gruppen när lampan var släckt?']],
    ['Vad ändrade gruppen mellan mätningarna?','Frågan handlar om det som ändras och det som mäts.'],
    'Gruppen ändrade avståndet och mätte antalet varv. Lampan var densamma hela tiden. Frågan gäller alltså avståndet och farten.'),
  N('En grupp hängde samma mutter i två gummiband och mätte tre gånger. Det smala bandet blev 16 cm, 18 cm och 17 cm. Det tjocka blev 11 cm, 13 cm och 12 cm. Hur många centimeter längre var det smala bandet i medelvärde?', 5,
    [[17,'Det är medelvärdet för det smala bandet. Vad är det för det tjocka?'],[12,'Det är medelvärdet för det tjocka bandet. Vad är det för det smala?'],[15,'Det är skillnaden mellan summorna. Vad ska varje summa delas med?'],[29,'Du har lagt ihop medelvärdena. Hur räknar du ut en skillnad?'],[7,'Du har jämfört det längsta och det kortaste värdet. Vad är ett medelvärde?']],
    ['Vilka två tal behöver du innan du kan jämföra banden?','Räkna ut ett medelvärde för varje band. Jämför dem sedan.'],
    'Smalt: (16 + 18 + 17) : 3 = 51 : 3 = 17 cm. Tjockt: (11 + 13 + 12) : 3 = 36 : 3 = 12 cm. Skillnaden är 17 − 12 = 5 cm.')
];
const L3 = [
  V('En grupp undersökte om en leksaksvagn rullar längre från en högre ramp. Efteråt såg de att måttbandet låg fel, så att alla sträckor blev precis 5 cm för långa. Vad gäller för slutsatsen att vagnen rullade längre från den högre rampen?', 'Den håller, för felet är lika stort varje gång',
    [['Den faller, för alla mätvärden i tabellen är fel','Dra bort 5 cm från två olika sträckor. Vilken är då längst?'],['Den håller, om gruppen räknar ut ett medelvärde','Försvinner 5 cm för mycket när alla värden har samma fel?']],
    ['Ändras ordningen mellan sträckorna om alla minskar med 5 cm?','Hitta på två sträckor och pröva.'],
    'Alla sträckor är lika mycket för långa, så skillnaderna mellan dem stämmer. Slutsatsen håller. Men felet ska rättas och nämnas i rapporten. Ett medelvärde tar inte bort ett fel som är lika varje gång.'),
  N('Tabellen visar medelvärden från ett försök med en leksaksvagn och en ramp. Gruppen vill göra en förutsägelse för höjden 25 cm. Vilken sträcka i cm passar bäst in i mönstret?', 100,
    [[120,'Det är sträckan vid 30 cm. Var ligger 25 cm mellan raderna?'],[80,'Det är sträckan vid 20 cm. Var ligger 25 cm mellan raderna?'],[85,'Du har lagt till 5. Hur mycket växer sträckan när höjden växer 5 cm?']],
    ['Hur mycket längre blir sträckan när höjden ökar med 10 cm?','25 ligger mitt emellan 20 och 30. Var ligger då sträckan?'],
    'För varje 10 cm höjd blir sträckan 40 cm längre. 5 cm ger då 20 cm till: 80 + 20 = 100 cm. Det är en förutsägelse. Den måste prövas med en mätning.', TABELL('Vagnens sträcka', ['Höjd (cm)','Sträcka (cm)'], [['10','40'],['20','80'],['30','120']])),
  V('Läs utförandet från en rapport om foliebåtar. Vilken upplysning behövs för att en annan klass ska kunna jämföra sitt resultat med gruppens?', 'Hur mycket varje mutter väger',
    [['Hur stor foliebiten är','Läs den första meningen en gång till. Vilka mått står där?'],['Hur många gånger de mätte','Läs slutet av texten. Vad står det om mätningarna?'],['Hur lasten lades i båten','Läs om muttrarna. Står det hur de lades i?']],
    ['Vad skulle du behöva fråga gruppen om?','Pröva varje alternativ: står upplysningen redan i texten?'],
    'Texten säger foliebitens mått, hur lasten lades i och hur många gånger de mätte. Men en stor mutter kan väga tio gånger så mycket som en liten. Utan massan går antalet inte att jämföra.', TEXT('Utförande', 'Vi vek en båt med platt botten av en foliebit som var 15 cm lång och 15 cm bred. Kanterna var 2 cm höga. Innan vi lastade båten kontrollerade vi att den var torr och att botten var hel. Vi lade båten i en balja med vatten. Baljan var 40 cm lång, och vattnet var 10 cm djupt.', 'Vi lade likadana muttrar i mitten av båten, en i taget, tills den sjönk. Vi väntade tills vattnet låg stilla innan vi lade i nästa mutter. Om en mutter gled mot kanten flyttade vi tillbaka den till mitten. Vi räknade muttrarna och skrev upp antalet. Resultaten skrev vi i en tabell med en rad för varje båt. Vi gjorde om allt tre gånger med en ny båt och räknade ut medelvärdet.')),
  V('Två grupper har tagit tid på likadana pappershelikoptrar. De vill veta vems helikopter som faller långsammast. Vad bör de göra?', 'Bestämma en höjd och mäta om båda helikoptrarna',
    [['Räkna ut medelvärdet av de två gruppernas tider','Vad betyder ett medelvärde av två olika försök?'],['Välja grupp 2, för den helikoptern hade längst tid','Föll helikoptrarna lika långt?']],
    ['Vad skiljer de två försöken åt, förutom helikoptern?','Längre fall tar längre tid. Går det då att jämföra tiderna?'],
    'Helikoptrarna föll olika långt. Därför säger tiderna inte vilken som faller långsammast. Med samma höjd går det att jämföra dem.', TABELL('Två gruppers försök', ['Grupp','Höjd (m)','Tid (s)'], [['1','1,5','1,5'],['2','2,0','2,0']])),
  V('En grupp byggde vindsnurror med olika många blad och räknade varven på 10 s framför samma fläkt. Vilken slutsats stämmer med diagrammet?', 'Snurran med fyra blad var snabbast av de tre',
    [['Ju fler blad en snurra har, desto snabbare är den','Jämför snurrorna med fyra och sex blad. Stämmer det?'],['Fyra blad är det bästa för alla vindsnurror som finns','Hur många sorters snurror och fläktar har gruppen provat?']],
    ['Gäller mönstret hela vägen från två till sex blad?','En slutsats får inte säga mer än mätningen visar.'],
    'Fyra blad gav flest varv av de tre snurrorna i försöket. Sex blad gav färre varv än fyra. Om andra snurror vet gruppen inget.', STAPLAR('Vindsnurrans fart', 'varv på 10 s', 18, 3, [['2 blad', 12], ['4 blad', 18], ['6 blad', 15]])),
  O('Fyra grupper har mätt samma sak tre gånger. Ordna mätserierna efter hur mycket värdena skiljer sig åt. Börja med den där de skiljer sig minst.', ['20 cm, 21 cm, 20 cm','18 cm, 25 cm, 20 cm','20 cm, 23 cm, 21 cm','15 cm, 30 cm, 21 cm'], 'ACBD',
    ['Hur stor är skillnaden mellan det största och det minsta värdet i serie A?','Räkna ut samma skillnad för varje serie.'],
    'A: 21 − 20 = 1 cm. C: 23 − 20 = 3 cm. B: 25 − 18 = 7 cm. D: 30 − 15 = 15 cm. När värdena ligger nära varandra är medelvärdet ofta mer att lita på.', 'Vilket är det största och vilket är det minsta värdet i varje serie? Hur långt är det mellan dem?'),
  N('En grupp mätte samma sak fyra gånger. Medelvärdet i rapporten är 50 cm. Tre av värdena är 48 cm, 52 cm och 49 cm. Det fjärde går inte att läsa. Vilket är det i cm?', 51,
    [[50,'Pröva: vad blir medelvärdet av 48, 52, 49 och 50?'],[149,'149 är summan av de tre värdena. Vilken summa ska alla fyra ha?'],[200,'200 är summan av alla fyra. Hur mycket fattas när du har de tre?']],
    ['Vilken summa har fyra värden om medelvärdet är 50?','Räkna ut summan av de tre kända värdena och jämför.'],
    'Summan av fyra värden är 4 · 50 = 200. De tre kända är 48 + 52 + 49 = 149. Det fjärde är 200 − 149 = 51 cm.'),
  V('Tre elever har skrivit var sin hypotes om gummiband. Vilken går att pröva med ett försök och har ett skäl?', 'Ett tjockt band tänjs mindre av samma mutter, eftersom mer gummi håller emot',
    [['Ett tjockt band är bättre att använda än ett smalt, eftersom det känns mer pålitligt','Vad skulle man mäta för att visa att något är ”bättre”?'],['Ett tjockt band tänjs mindre än ett smalt band när samma mutter hängs i båda två','Det går att pröva. Men varför skulle det bli så?']],
    ['Vad ska en hypotes innehålla, förutom det man tror?','Leta först efter ett skäl. Fråga sedan: går det att mäta?'],
    'Hypotesen säger vad som ska hända, det går att mäta, och den har ett skäl efter ”eftersom”. Den kan ändå visa sig vara fel.'),
  V('En grupp rullade en röd vagn från 10 cm höjd och en blå vagn från 20 cm höjd. Den blå rullade längst. Vad kan gruppen skriva i slutsatsen?', 'Att det inte går att veta om höjden eller vagnen gjorde skillnaden',
    [['Att den högre rampen gjorde att den blå vagnen rullade längst av de två','Hur många saker skilde de två försöken åt?'],['Att den blå vagnen har bättre hjul och därför rullade längre än den röda','Har gruppen provat båda vagnarna från samma höjd?']],
    ['Hur många saker ändrade gruppen samtidigt?','Hitta två olika förklaringar till resultatet. Kan mätningen avgöra vilken som är rätt?'],
    'Både vagnen och höjden ändrades. Då kan skillnaden bero på vilken som helst av dem, eller på båda. Gruppen behöver mäta igen och ändra en sak i taget.'),
];

omrade({
  arskurs:'7', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak7-laborationsrapport', spar:1, uppgift:L1[0] },
    { del:'fysik-ak7-laborationsrapport', spar:1, uppgift:L1[3] },
    { del:'fysik-ak7-laborationsrapport', spar:2, uppgift:L2[2] },
    { del:'fysik-ak7-laborationsrapport', spar:2, uppgift:L2[4] },
    { del:'fysik-ak7-laborationsrapport', spar:3, uppgift:L3[0] },
    { del:'fysik-ak7-laborationsrapport', spar:3, uppgift:L3[4] },
  ],
  delar:{
    'fysik-ak7-laborationsrapport': {
      titel:'Laborationsrapporten',
      forklaring:[
        'En [[laborationsrapport]] visar hur en undersökning gick till, så att någon annan kan förstå den och göra om den. Delarna brukar stå i den här ordningen: [[fråga]], [[hypotes]], [[material]], [[utförande]], [[resultat]] och [[slutsats]].',
        'Hypotesen skrivs före försöket: vad tror du, och varför? Utförandet beskriver vad ni gjorde, steg för steg och med mått. Resultatet är det ni mätte. Slutsatsen svarar på frågan och säger om hypotesen stämde. En hypotes får vara fel, och då står den kvar i rapporten.',
        'Mät flera gånger och räkna ut [[medelvärdet|medelvärde]]: summan av alla värden delad med antalet. Om ett värde avviker mycket ska det ändå stå med. Räknar ni bort det, skriv varför. Skriv också om [[felkällor|felkälla]] och hur de kan minskas.',
        'Slutsatsen får inte säga mer än mätningen visar. Ändra bara en sak i taget, annars vet ni inte vad som gjorde skillnaden. Försöken i uppgifterna läser du om här. Egna försök gör ni i klassrummet med läraren.'],
      exempel:{ titel:'Exempel: Ficklampan och väggen', steg:['Fråga: Blir ljusfläcken på väggen bredare om ficklampan hålls längre bort?','Hypotes: Jag tror att fläcken blir bredare, eftersom ljuset sprids åt sidorna på vägen.','Material: ficklampa, linjal och måttband. Utförande: Vi höll lampan 20 cm och 40 cm från väggen och mätte fläckens bredd tre gånger på varje avstånd.','Resultat: 20 cm gav 10, 12 och 11 cm. Medelvärdet är 33 : 3 = 11 cm. 40 cm gav medelvärdet 21 cm.','Slutsats: Fläcken var bredare när lampan var längre bort. Hypotesen stämde för de två avstånden vi provade.','Felkälla: Fläckens kant var suddig, så det var knepigt att se var den slutade. Ett mörkare rum gör kanten tydligare.'] },
      ord:{ 'laborationsrapport':'En text som visar hur en undersökning gick till och vad den visade.', 'fråga':'Det man vill ta reda på med undersökningen.', 'hypotes':'Vad man tror ska hända och varför. Skrivs före försöket.', 'material':'De saker som behövs till undersökningen.', 'utförande':'Hur man gjorde, steg för steg.', 'resultat':'Det man mätte eller såg, ofta i en tabell.', 'slutsats':'Svaret på frågan, utifrån resultatet.', 'medelvärde':'Summan av alla mätvärden delad med antalet mätvärden.', 'felkälla':'Något som kan ha gjort resultatet osäkert.' },
      antal:8, spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{ uppgift:'En grupp har undersökt en pappershelikopter. Skriv slutet av rapporten: slutsats och felkälla. Skriv 6–8 meningar.\n\nFråga: Påverkar vingarnas längd hur lång tid fallet tar?\nHypotes: Vi tror att längre vingar ger längre tid, eftersom luften bromsar dem mer.\nUtförande: Vi släppte helikoptern från 2 m, tre gånger för varje längd. Tiden togs för hand med stoppur.\nResultat (medelvärden): vingar på 4 cm gav 1,4 s, 8 cm gav 1,9 s och 12 cm gav 2,4 s.',
        checklista:['Jag svarar på frågan och använder minst två medelvärden.','Jag skriver om hypotesen stämde.','Jag skriver en felkälla och hur den kan minskas.','Jag har skrivit 6–8 meningar.'],
        exempel:'Ja, vingarnas längd påverkade tiden. Med 4 cm långa vingar tog fallet …',
        modell:{
          1:'Ja, vingarnas längd påverkade tiden. Med 4 cm långa vingar tog fallet 1,4 s. Med 12 cm långa vingar tog det 2,4 s. Vår hypotes stämde. En felkälla är att vi tog tiden för hand. Den blir mindre om vi filmar fallet och läser av tiden i filmen.',
          2:'Vingarnas längd påverkade hur lång tid fallet tog. Ju längre vingarna var, desto längre tid tog det. Medelvärdet ökade från 1,4 s med 4 cm långa vingar till 2,4 s med 12 cm långa vingar. Hypotesen stämde alltså för de längder som vi provade. En felkälla är att tiden togs för hand, för det går inte att trycka på stoppuret i precis rätt ögonblick. Vi kan minska felet genom att filma fallet. Fler mätningar för varje längd skulle också göra medelvärdena säkrare.',
          3:'Ja, längre vingar gav längre falltid i vårt försök. Medelvärdet var 1,4 s för 4 cm, 1,9 s för 8 cm och 2,4 s för 12 cm, så tiden ökade med 0,5 s för varje steg. Det stämmer med hypotesen. Försöket visar däremot inte varför tiden ökade, för vi mätte aldrig hur mycket luften bromsade. Vi vet inte heller om mönstret fortsätter för vingar som är längre än 12 cm. Den största felkällan är att vi tog tiden för hand, och ett fel på 0,2 s är mycket när fallet bara tar 1,4 s. Det går att minska genom att filma fallet. Eftersom skillnaden mellan längderna är 0,5 s tror vi ändå att slutsatsen håller.' } },
    },
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
