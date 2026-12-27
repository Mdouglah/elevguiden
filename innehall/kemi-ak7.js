/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 7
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* TF: som T, men eleven skriver en formel eller ett kemiskt tecken */
const TF = (instr, prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { instr, ...mer });
/* Atomer ritas som cirklar med tecknet i. Atomer som sitter ihop nuddar varandra. */
const ATOM = ([t, x, y]) => `<circle cx="${x}" cy="${y}" r="12" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
const RAM = (x, y, w, h, namn, atomer) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/>${namn ? `<text x="${x + 8}" y="${y + 17}">${namn}</text>` : ''}${atomer.map(([t, a, b]) => ATOM([t, x + a, y + b])).join('')}`;
const FYRA = { figure:`<svg viewBox="0 0 300 232" role="img" aria-label="Fyra rutor med atomer. Ruta A: två par av cirklar med N och tre cirklar med He som är för sig själva. Ruta B: cirklar med H som var och en sitter ihop med en cirkel med Cl. Ruta C: cirklar med He, var och en för sig. Ruta D: cirklar med N som sitter ihop två och två.">${
  RAM(2, 2, 144, 110, 'A', [['N',42,28],['N',66,28],['He',116,34],['He',24,70],['N',68,84],['N',92,84],['He',126,76]])}${
  RAM(154, 2, 144, 110, 'B', [['H',42,28],['Cl',66,28],['H',104,44],['Cl',128,44],['H',22,82],['Cl',46,82],['H',90,86],['Cl',114,86]])}${
  RAM(2, 120, 144, 110, 'C', [['He',46,30],['He',92,26],['He',124,54],['He',22,70],['He',66,72],['He',106,90]])}${
  RAM(154, 120, 144, 110, 'D', [['N',42,28],['N',66,28],['N',104,44],['N',128,44],['N',22,82],['N',46,82],['N',90,86],['N',114,86]])}</svg>` };
const SVAVEL = { figure:`<svg viewBox="0 0 300 124" role="img" aria-label="En ruta med cirklar. Uppe till vänster sitter O, S och O ihop. Uppe till höger sitter O, S och O ihop. Nere i mitten sitter O, S och O ihop. Grupperna nuddar inte varandra.">${
  RAM(40, 2, 220, 120, '', [['O',28,42],['S',49,30],['O',70,42],['O',148,42],['S',169,30],['O',190,42],['O',88,96],['S',109,84],['O',130,96]])}</svg>` };

/* ---------- Atomer och molekyler (kemi-ak7-atomer-och-molekyler) ---------- */
const A1 = [
  V('Vilken ruta visar en kemisk förening?', 'Ruta B',
    [['Ruta A','Här finns två sorter. Men sitter N och He ihop med varandra?'],['Ruta C','Hur många sorters atomer finns i rutan? Sitter några ihop?'],['Ruta D','Atomerna sitter ihop, men hur många sorters atomer finns i rutan?']],
    ['Vad krävs för att något ska vara en kemisk förening?','Kontrollera två saker i varje ruta: antalet sorter, och vilka cirklar som nuddar varandra.'],
    'I ruta B sitter H och Cl ihop. Det är olika sorters atomer som sitter ihop, alltså en kemisk förening (väteklorid, HCl).', FYRA),
  V('En ballong är fylld med rent helium. Där finns bara heliumatomer, och de är var för sig. Vad är helium?', 'Ett grundämne',
    [['En kemisk förening','Hur många sorters atomer behövs i en förening? Hur många finns här?'],['En blandning','Hur många olika ämnen finns i ballongen?']],
    ['Hur många sorters atomer finns i ballongen?','Jämför med vad orden betyder: vilket av dem beskriver ett ämne med en enda sort?'],
    'Helium har bara en sorts atomer. Därför är det ett grundämne.'),
  N('Propan används som bränsle i gasolspisar. Formeln är C₃H₈. Hur många atomer finns det i en propanmolekyl?', 11,
    [[3,'Så många är kolatomerna. Vilka fler atomer finns i molekylen?'],[8,'Så många är väteatomerna. Vilka fler atomer finns i molekylen?'],[2,'Det finns två sorters atomer. Men hur många atomer är det sammanlagt?'],[24,'Ska siffrorna gångras, eller räknar du alla atomer i molekylen?']],
    ['Vad räknar den lilla siffran efter varje bokstav?','Räkna en sort i taget. Lägg sedan ihop.'],
    '3 kolatomer + 8 väteatomer = 11 atomer.'),
  V('Svaveldioxid har formeln SO₂. S är svavel och O är syre. Vad betyder tvåan?', 'Det finns två syreatomer i molekylen.',
    [['Det finns två svavelatomer i molekylen.','Vilken bokstav står tvåan efter?'],['Det finns två molekyler av ämnet.','Den lilla siffran sitter inne i formeln. Vad räknar den?']],
    ['Vilken bokstav hör siffran till?','Siffran står alltid efter tecknet för den atom som räknas.'],
    'Tvåan står efter O och räknar syreatomerna. Efter S står ingen siffra. Då finns det en svavelatom.'),
  TF('Skriv formeln. Vanliga siffror går bra.', 'Svavelväte är en gas som luktar som ruttna ägg. En molekyl har två väteatomer (H) och en svavelatom (S). Skriv formeln. Börja med H.', 'H₂S', ['H2S','H₂S₁','H2S1'],
    [['HS2','Vilken sorts atom finns det två av? Var ska siffran stå då?'],['HS₂','Vilken sorts atom finns det två av? Var ska siffran stå då?'],['2HS','En siffra längst fram räknar hela molekyler. Var står siffran som räknar atomer?'],['HS','Hur många väteatomer finns det? Hur visar formeln det?'],['SH2','Rätt antal av varje. Vilket tecken skulle stå först?'],['SH₂','Rätt antal av varje. Vilket tecken skulle stå först?'],['HHS','Du har räknat rätt. Hur skriver man två likadana atomer kortare?']],
    ['Vilken sorts atom finns det mer än en av?','Siffran skrivs efter tecknet för den atom den räknar. Finns det bara en atom skrivs ingen siffra.'],
    'Två väteatomer skrivs H₂ och en svavelatom skrivs S. Formeln är H₂S.', 'Hur många atomer finns det av varje sort, och var skrivs siffran?'),
  V('Elias rör ut socker i te. Vad är drycken?', 'En blandning',
    [['En kemisk förening','Sitter sockret ihop med vattnet i nya molekyler, eller finns båda ämnena kvar?'],['Ett grundämne','Hur många olika ämnen finns i koppen?']],
    ['Finns både sockret och vattnet kvar som egna ämnen?','Fundera på om det går att ha olika mycket socker i teet.'],
    'I teet finns flera ämnen bredvid varandra. De sitter inte ihop i en ny molekyl, och man kan ta olika mycket av dem. Det är en blandning.'),
  V('Kvävgas har formeln N₂. Atomerna sitter ihop två och två i molekyler. Varför är kvävgas ändå ett grundämne?', 'Alla atomerna är av samma sort.',
    [['Molekylen har två atomer.','Väteklorid, HCl, har också två atomer men är en förening. Vad skiljer dem åt?'],['Ämnet är en gas.','Koldioxid är också en gas, men en förening. Vad är det som avgör?']],
    ['Vad är det som skiljer ett grundämne från en förening?','Titta på tecknen i formeln N₂. Hur många olika är de?'],
    'I N₂ finns bara kväveatomer. Ett ämne med en enda sorts atomer är ett grundämne, även när atomerna sitter ihop i molekyler.'),
  N('Atomer som nuddar varandra sitter ihop. Hur många molekyler finns i rutan?', 3,
    [[9,'Så många är atomerna. Hur många grupper av atomer som sitter ihop finns det?'],[2,'Det finns två sorters atomer. Hur många grupper finns det?'],[6,'Så många är syreatomerna. Hur många grupper av atomer finns det?']],
    ['Vad är skillnaden mellan en atom och en molekyl?','Ringa in de cirklar som nuddar varandra i tanken. Räkna ringarna.'],
    'Det finns tre grupper med atomer som sitter ihop. Varje grupp är en molekyl med en svavelatom och två syreatomer.', SVAVEL),
  O('Ordna efter storlek, minst först.', ['Ett sandkorn','En vattenmolekyl','En sockerbit','En väteatom'], 'DBAC',
    ['Vilka av sakerna är för små för att synas?','En molekyl är byggd av atomer. Vad måste då vara minst?'],
    'Väteatomen (D) är en del av vattenmolekylen (B). Ett sandkorn (A) innehåller ofattbart många atomer, och sockerbiten (C) är störst.', 'Vilket av de fyra är en byggsten i ett av de andra?')
];

const A2 = [
  V('Koloxid har formeln CO och koldioxid har formeln CO₂. Vad skiljer molekylerna åt?', 'CO₂ har en syreatom mer.',
    [['CO₂ har en kolatom mer.','Efter vilket tecken står tvåan?'],['CO är ett grundämne, inte CO₂.','Hur många sorters atomer finns i CO?']],
    ['Vad räknar tvåan i CO₂?','Skriv upp hur många C och hur många O varje molekyl har. Jämför.'],
    'Båda har en kolatom. CO har en syreatom och CO₂ har två. En enda atom gör att det blir två olika ämnen med olika egenskaper.'),
  V('Både ruta A och ruta B har två sorters atomer. Vad skiljer ruta A från ruta B?', 'I A sitter sorterna inte ihop med varandra.',
    [['I A sitter inga atomer alls ihop med varandra.','Titta på cirklarna med N. Nuddar några av dem varandra?'],['I A finns bara ett enda ämne i hela rutan.','Hur många olika slags partiklar ser du i A?']],
    ['Vilka cirklar nuddar varandra i A, och vilka i B?','Leta i ruta A efter en cirkel med N som nuddar en med He.'],
    'I B sitter H och Cl ihop, så det är en förening. I A finns N₂ och He bredvid varandra. Det är en blandning av två grundämnen.', FYRA),
  N('Väteperoxid har formeln H₂O₂. Hur många väteatomer finns det sammanlagt i fem molekyler väteperoxid?', 10,
    [[2,'Så många finns i en molekyl. Hur många blir det i fem?'],[5,'Så många är molekylerna. Hur många väteatomer har var och en?'],[20,'Så många är alla atomer tillsammans. Hur många av dem är väte?'],[7,'Ska talen läggas ihop, eller har varje molekyl lika många väteatomer?']],
    ['Hur många väteatomer finns i en enda molekyl?','Varje molekyl har lika många. Tänk upprepad addition.'],
    'En molekyl har 2 väteatomer. 5 · 2 = 10 väteatomer.'),
  V('Maja säger: ”En koppartråd är byggd av kopparmolekyler.” Vilken beskrivning av koppar är bättre?', 'Atomerna sitter tätt i ett stort mönster.',
    [['Atomerna sitter ihop två och två.','Så är det i kvävgas. Hur sitter atomerna i en metall?'],['Atomerna är var för sig.','Så är det i heliumgas. Skulle en tråd hålla ihop då?']],
    ['Hur sitter atomerna i en metall?','Tråden är fast och håller ihop åt alla håll. Finns det små grupper i den?'],
    'I en metall sitter atomerna tätt bredvid varandra i ett stort mönster. Det finns inga avgränsade grupper, alltså inga molekyler.'),
  V('I ett saltkorn sitter joner av natrium och joner av klor varannan i ett stort mönster. Formeln är NaCl. Vad berättar den?', 'Det finns lika många av varje sort.',
    [['Saltkornet har en enda av varje sort.','Ett saltkorn går att se. Hur många joner behövs till det?'],['Saltet är en blandning av två ämnen.','Sitter jonerna ihop, eller är de bara utblandade med varandra?']],
    ['Vilka siffror finns i formeln, och vad betyder det när det inte står någon?','Saltkornet har ofattbart många joner. Vad kan formeln då säga om dem?'],
    'Salt består inte av molekyler. Formeln visar i stället förhållandet: en jon av natrium på varje jon av klor i hela mönstret.'),
  V('Tabellen visar tre prov. Vad är de?', 'A grundämne, B förening, C blandning',
    [['A förening, B grundämne, C blandning','Hur många sorters atomer har prov A? Kan det vara en förening?'],['A grundämne, B blandning, C förening','I vilket av proven sitter de olika atomerna ihop?'],['A blandning, B förening, C grundämne','Hur många sorter har prov C? Kan det vara ett grundämne?']],
    ['Vad behöver du veta om ett prov för att kunna sortera det?','Hitta först provet med bara en sort. Titta sedan på om sorterna sitter ihop.'],
    'A har en enda sort: grundämne. I B sitter två sorter ihop: förening. I C finns två sorter bredvid varandra: blandning.',
    TABELL('Tre prov', ['Prov','Sorters atomer','Hur de sitter'], [['A','en','i par'],['B','två','olika ihop'],['C','två','var för sig']])),
  TF('Skriv ett eller två ord.', 'I vanligt socker sitter atomer av kol, väte och syre ihop. Alla molekylerna är likadana. Vad kallas ett ämne där olika sorters atomer sitter ihop?', 'kemisk förening', ['förening','en förening','en kemisk förening','kemiska föreningar','föreningar','kemiskförening'],
    [['blandning','I en blandning är ämnena bredvid varandra. Vad gäller när atomerna sitter ihop?'],['molekyl','Så kallas en enda grupp av atomer. Vad kallas själva sorten av ämne?'],['grundämne','Hur många sorters atomer har ett grundämne?'],['molekyler','Socker består av molekyler. Vad kallas själva sorten av ämne?']],
    ['Är socker ett ämne eller flera ämnen bredvid varandra?','Det finns tre sorters ord att välja på: ett för en enda sorts atomer, ett för flera som sitter ihop och ett för flera ämnen bredvid varandra.'],
    'Olika sorters atomer som sitter ihop bildar en kemisk förening. Vanligt socker har formeln C₁₂H₂₂O₁₁.', 'Vad kallas ett ämne som är byggt av flera sorters atomer?'),
  V('Natrium är en metall som reagerar häftigt med vatten. Klor är en giftig gas. Tillsammans bildar de koksalt, som finns i mat. Vad visar det?', 'En förening får egna egenskaper.',
    [['Grundämnena finns inte kvar i saltet.','Titta på formeln NaCl. Vilka grundämnen är saltet byggt av?'],['Koksalt är en metall blandad med en gas.','I en blandning har ämnena kvar sina egenskaper. Är det så här?']],
    ['Liknar saltet något av de ämnen det är gjort av?','Jämför hur natrium och klor beter sig var för sig med hur saltet beter sig.'],
    'När grundämnena reagerar och bildar en förening blir det ett nytt ämne med helt andra egenskaper. Natrium och klor finns kvar i saltet, men som joner som sitter ihop.'),
  V('Omar har sorterat fyra ämnen. På vilken rad är svaret fel?', 'Ozon',
    [['Svaveldioxid','Hur många sorters atomer finns i SO₂?'],['Neon','Hur många sorters atomer finns i Ne?'],['Väteklorid','H och Cl är två tecken. Hur många sorter är det?']],
    ['Hur många olika tecken finns i varje formel?','Titta på bokstäverna och inte på siffrorna. En stor bokstav börjar ett nytt tecken.'],
    'O₃ har tre atomer, men alla är syre. Ozon är därför ett grundämne och ingen förening.',
    TABELL('Omars sortering', ['Ämne','Formel','Omars svar'], [['svaveldioxid','SO₂','förening'],['ozon','O₃','förening'],['neon','Ne','grundämne'],['väteklorid','HCl','förening']]))
];

const A3 = [
  V('Syrgas (O₂) behöver vi när vi andas. Ozon (O₃) är skadligt att andas in. Vad förklarar skillnaden bäst?', 'Samma sorts atomer bildar olika molekyler.',
    [['Ozon innehåller två grundämnen.','Vilka tecken finns i formeln O₃?'],['Syreatomerna är av olika sort.','Båda formlerna har tecknet O. Vad är det som skiljer dem åt?']],
    ['Vad är lika och vad är olika i de två formlerna?','Jämför först bokstäverna, sedan siffrorna.'],
    'Båda är grundämnet syre. Men i syrgas sitter atomerna två och två och i ozon tre och tre. Hur atomerna sitter ihop påverkar egenskaperna.'),
  V('Hiba ritar en modell av vattenånga. På bilden svävar lösa H-atomer och lösa O-atomer omkring. Vad behöver Hiba ändra?', 'Atomerna ska sitta ihop som H₂O.',
    [['Molekylerna ska vara större.','Blir en molekyl större när vattnet blir ånga? Vad är det som ändras?'],['Det ska bara finnas O-atomer.','Ångan är fortfarande vatten. Vilka atomer finns i vatten?']],
    ['Är vattenånga fortfarande vatten?','När ångan blir kall får man tillbaka samma vatten. Vad säger det om partiklarna?'],
    'När vatten blir ånga kommer molekylerna längre från varandra, men de går inte sönder. Varje partikel är fortfarande H₂O.'),
  N('Mentol ger mynta sin svala smak. En mentolmolekyl har 10 kolatomer, dubbelt så många väteatomer som kolatomer och en syreatom. Hur många atomer har molekylen?', 31,
    [[30,'Du är nära. Vilken sorts atom saknas i din summa?'],[13,'Du har räknat med två väteatomer. Vad betyder dubbelt så många som kolatomerna?'],[21,'Har du räknat med alla tre sorterna?'],[11,'Vilken sorts atom har du inte räknat med?'],[23,'Hur många är dubbelt så många som 10?']],
    ['Hur många väteatomer blir det?','Skriv först upp antalet för var och en av de tre sorterna.'],
    'Kol: 10. Väte: 2 · 10 = 20. Syre: 1. Sammanlagt 10 + 20 + 1 = 31 atomer. Formeln är C₁₀H₂₀O.'),
  TF('Skriv formeln. Vanliga siffror går bra.', 'Eten är en gas som får frukt att mogna. En molekyl har sex atomer. Två är kolatomer (C) och resten är väteatomer (H). Skriv formeln. Börja med C.', 'C₂H₄', ['C2H4'],
    [['C2H6','Sex är alla atomer tillsammans. Hur många av dem är väte?'],['C₂H₆','Sex är alla atomer tillsammans. Hur många av dem är väte?'],['CH2','Formeln ska visa hela molekylen. Hur många kolatomer finns det?'],['CH₂','Formeln ska visa hela molekylen. Hur många kolatomer finns det?'],['H4C2','Rätt antal av varje. Vilket tecken skulle stå först?'],['H₄C₂','Rätt antal av varje. Vilket tecken skulle stå först?']],
    ['Hur många atomer är kvar när kolatomerna är räknade?','Skriv C och H i den ordningen. Sätt sedan antalet efter varje tecken.'],
    '6 − 2 = 4 väteatomer. Formeln är C₂H₄.', 'Hur många atomer finns det av varje sort?'),
  N('I en låda med byggmodeller ligger 8 kulor för väte och 5 kulor för svavel. Hur många hela modeller av svavelväte, H₂S, räcker kulorna till?', 4,
    [[5,'Då behövs två vätekulor till varje modell. Räcker de 8?'],[8,'Hur många vätekulor går åt till varje modell?'],[13,'Så många är alla kulor. Hur många kulor av varje sort går åt till en modell?'],[3,'Pröva en modell till. Finns det kulor kvar till den?']],
    ['Hur många kulor av varje sort behövs till en modell?','Räkna ut hur långt vätekulorna räcker och hur långt svavelkulorna räcker. Vilken sort tar slut först?'],
    'Till en modell går det åt 2 vätekulor och 1 svavelkula. Vätet räcker till 8 : 2 = 4 modeller och svavlet till 5. Vätet tar slut först, så det blir 4 modeller.'),
  V('Mässing görs av koppar och zink. Tre elever diskuterar vad mässing är. Vem har det bästa resonemanget?', 'Sara',
    [['Elias','Räcker det att det finns två sorters atomer? Vad mer krävs för att det ska vara en förening?'],['Liam','Räcker det att något är en metall för att det ska vara ett grundämne? Hur många sorters atomer finns i mässing?']],
    ['Vad skiljer en förening från en blandning när det gäller hur mycket det finns av varje?','Pröva varje resonemang: stämmer det också på en förening som vatten?'],
    'I en förening är förhållandet mellan atomerna bestämt av formeln. I mässing går det att ta olika mycket zink. Därför är mässing en blandning av två metaller.',
    TEXT('Vad är mässing?', 'Elias: ”En förening, för det finns två sorters atomer.”', 'Sara: ”En blandning, för man kan ta mer eller mindre zink.”', 'Liam: ”Ett grundämne, för mässing är en metall.”')),
  N('Raderna visar vilka partiklar som finns i fem burkar. Hur många av burkarna innehåller en blandning?', 2,
    [[4,'En burk med en enda sorts molekyler är ingen blandning. Hur många burkar har flera ämnen?'],[3,'En av dem har bara en sorts molekyler. Vilken?'],[1,'Du är nära. Kan två grundämnen också bilda en blandning?'],[5,'I vilka burkar finns bara ett ämne?']],
    ['Är det antalet ämnen eller antalet sorters atomer som avgör om det är en blandning?','Fråga vid varje burk: Hur många olika slags partiklar finns här?'],
    'Burk 2 har syrgas och kvävgas. Burk 4 har helium och neon. De är blandningar. De andra har bara ett ämne var, även om CO₂ och SO₂ har två sorters atomer.',
    RADER('Bara O₂-molekyler','O₂-molekyler och N₂-molekyler','Bara CO₂-molekyler','He-atomer och Ne-atomer','Bara SO₂-molekyler')),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 2',
    [['Mening 1','Hur många atomer behövs för att något ska sitta ihop?'],['Mening 3','Tänk på formeln N₂. Vad är kvävgas?'],['Mening 4','Vilka ämnen finns i en ballong med både helium och neon?']],
    ['Kan du hitta ett exempel som inte passar in i någon av meningarna?','Ordet ”alla” kräver mycket. Pröva meningarna på N₂, NaCl och CO₂.'],
    'Koksalt, NaCl, är en kemisk förening men består av joner i ett stort mönster. Bara en del föreningar består alltså av molekyler.',
    RADER('En molekyl har minst två atomer.','Alla kemiska föreningar består av molekyler.','Ett grundämne kan bestå av molekyler.','En blandning kan bestå av två grundämnen.')),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med formeln.', ['De två sorterna sitter ihop i samma molekyl.','Alltså är svaveldioxid en kemisk förening.','Den visar att det finns två sorter: svavel och syre.','Svaveldioxid har formeln SO₂.'], 'DCAB',
    ['Vad syftar ”Den” på?','Leta efter ord som pekar bakåt: ”Den”, ”De två sorterna” och ”Alltså”.'],
    'Formeln kommer först (D). Den visar vilka sorter som finns (C). Sorterna sitter ihop (A). Då går det att dra slutsatsen (B).', 'Vilken mening behöver komma före ”De två sorterna”?')
];

/* SYSTEM: grundämne 1–20 med grupp och period. Metaller har fylld ruta, halvmetaller streckad kant. RUTA: en ruta i systemet. HORN: en del av systemet, grupp 16–18 */
const GR = [1,2,13,14,15,16,17,18], TECKEN = ['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
const PLATS = n => n === 1 ? [0,0] : n === 2 ? [7,0] : n <= 10 ? [n - 3, 1] : n <= 18 ? [n - 11, 2] : [n - 19, 3];
/* MARKE: litet hörn på metallernas rutor, så att de syns även utan färg */
const MARKE = (x, y, w, s) => `<path d="M${x + w - s - 1},${y + 1} H${x + w - 1} V${y + 1 + s} Z" fill="currentColor"/>`;
const CELL = (x, y, w, h, n, t, slag) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${slag === 'm' ? 'var(--n-terracotta-soft);fill-opacity:.35' : 'none'}" stroke="currentColor" stroke-width="${slag === 'h' ? 2 : 1.2}"${slag === 'h' ? ' stroke-dasharray="4 3"' : ''}/>${slag === 'm' ? MARKE(x, y, w, 8) : ''}<text x="${x + 3}" y="${y + 14}">${n}</text><text x="${x + w / 2 + 2}" y="${y + 32}" text-anchor="middle">${t}</text>`;
const METALL = [3,4,11,12,13,19,20], HALV = [5,14];
const SX = k => 18 + k * 33 + (k > 1 ? 16 : 0);
const SYSTEM = { figure:`<svg viewBox="0 0 300 232" role="img" aria-label="De 20 första grundämnena i periodiska systemet, med atomnummer och tecken. ${[[1,2],[3,10],[11,18],[19,20]].map(([a, b], p) => `Period ${p + 1}: ` + TECKEN.slice(a - 1, b).map((t, i) => `${a + i} ${t} i grupp ${GR[PLATS(a + i)[0]]}`).join(', ')).join('. ')}. Rutorna för ${METALL.map(n => TECKEN[n - 1]).join(', ')} är märkta som metaller och rutorna för B och Si som halvmetaller. Grupp 3–12 är inte med."><text x="0" y="16">Grupp</text>${GR.map((g, i) => `<text x="${SX(i) + 17}" y="30" text-anchor="middle">${g}</text>`).join('')}${[1,2,3,4].map((p, i) => `<text x="4" y="${60 + i * 38}">${p}</text>`).join('')}${TECKEN.map((t, i) => { const [k, r] = PLATS(i + 1); return CELL(SX(k), 36 + r * 38, 33, 38, i + 1, t, METALL.includes(i + 1) ? 'm' : HALV.includes(i + 1) ? 'h' : ''); }).join('')}<text x="104" y="168">Siffran till vänster: period</text><text x="104" y="186">Grupp 3–12 är inte med här.</text><rect x="1" y="206" width="16" height="16" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.2"/>${MARKE(1, 206, 16, 7)}<text x="23" y="219">metall</text><rect x="78" y="206" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/><text x="100" y="219">halvmetall</text><rect x="180" y="206" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="202" y="219">icke-metall</text></svg>` };
const HORN = { figure:`<svg viewBox="0 0 300 172" role="img" aria-label="En del av periodiska systemet. Grupp 16: 16 S svavel, 34 Se selen, 52 Te tellur. Grupp 17: 17 Cl klor, 35 Br brom, 53 I jod. Grupp 18: 18 Ar argon, 36 Kr krypton, 54 Xe xenon."><text x="0" y="16">Grupp</text>${[16,17,18].map((g, i) => `<text x="${100 + i * 80}" y="16" text-anchor="middle">${g}</text>`).join('')}${[3,4,5].map((p, r) => `<text x="0" y="${52 + r * 48}">Period ${p}</text>`).join('')}${[[16,'S','svavel'],[17,'Cl','klor'],[18,'Ar','argon'],[34,'Se','selen'],[35,'Br','brom'],[36,'Kr','krypton'],[52,'Te','tellur'],[53,'I','jod'],[54,'Xe','xenon']].map(([n, t, namn], i) => { const x = 60 + i % 3 * 80, y = 24 + Math.floor(i / 3) * 48; return `<rect x="${x}" y="${y}" width="80" height="48" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="${x + 5}" y="${y + 17}">${n}</text><text x="${x + 44}" y="${y + 20}" text-anchor="middle">${t}</text><text x="${x + 40}" y="${y + 40}" text-anchor="middle">${namn}</text>`; }).join('')}</svg>` };
const RUTA = (n, t, namn, massa) => ({ figure:`<svg viewBox="0 0 300 124" role="img" aria-label="En ruta ur periodiska systemet. Överst: ${n}. I mitten: ${t}. Därunder: ${namn}. Längst ner: ${massa}."><rect x="95" y="4" width="110" height="114" fill="none" stroke="currentColor" stroke-width="2"/><text x="104" y="24">${n}</text><text x="150" y="58" text-anchor="middle" style="font-size:28px">${t}</text><text x="150" y="84" text-anchor="middle">${namn}</text><text x="150" y="108" text-anchor="middle">${massa}</text></svg>` });
const HELIUM = TEXT('Grundämnet som fanns i solen', 'År 1868 var det solförmörkelse. Forskare delade upp solens ljus i färger och såg en gul linje som inte passade på något känt grundämne. De föreslog att solen innehöll ett okänt ämne. Det fick namnet helium, efter det grekiska ordet för sol.', 'På jorden hade ingen hittat det. Helium har ingen färg och ingen lukt, och i luften finns bara några få delar på en miljon. Ämnet reagerar inte heller med andra ämnen, så det lämnar inga nya ämnen efter sig som man kan upptäcka.', 'Först 1895 hittades gasen på jorden, instängd i ett mineral som innehöll uran. Det gjordes i London och, samma år, i Uppsala. När forskarna jämförde ljuset såg de samma gula linje. I dag står helium överst i grupp 18, bland ädelgaserna.');

/* ---------- Periodiska systemet (kemi-ak7-periodiska-systemet) ---------- */
const B1 = [
  V('Vilket tal i rutan visar hur många protoner en berylliumatom har?', '4, talet överst',
    [['9,01, talet längst ner','Kan en atom ha ett antal protoner med decimaler?'],['13,01, båda talen ihop','De två talen betyder olika saker. Vilket av dem räknar något?']],
    ['Vad heter talet som räknar protonerna?','Antalet protoner är alltid ett heltal.'],
    'Atomnumret står överst och är lika med antalet protoner. Beryllium har 4. Talet längst ner är atommassan.', RUTA(4, 'Be', 'beryllium', '9,01')),
  N('En atom har lika många elektroner som protoner. Hur många elektroner har en nickelatom?', 28,
    [[58.69,'Det talet är atommassan. Vilket tal räknar protonerna?'],[59,'Det är atommassan avrundad. Vilket tal räknar protonerna?'],[56,'Du har räknat både protoner och elektroner. Hur många är bara elektronerna?']],
    ['Hur många protoner har atomen?','Leta efter talet i rutan som är ett heltal.'],
    'Atomnumret är 28. Då finns det 28 protoner och lika många elektroner.', RUTA(28, 'Ni', 'nickel', '58,69')),
  V('Vilket grundämne står i grupp 13 och period 2?', 'Bor, B',
    [['Aluminium, Al','Rätt kolumn. Vilken rad står aluminium i?'],['Kol, C','Rätt rad. Vilken kolumn står kol i?'],['Magnesium, Mg','Vilken siffra står ovanför kolumnen med Mg?']],
    ['Vilket av orden betyder kolumn, och vilket betyder rad?','Följ kolumnen 13 nedåt tills du kommer till rad 2.'],
    'Grupp är kolumn och period är rad. Där kolumn 13 möter rad 2 står B, bor.', SYSTEM),
  TF('Skriv det kemiska tecknet.', 'Vilket kemiskt tecken har grundämnet med 9 protoner?', 'F', ['fluor','F (fluor)','fluor F','fluor, F','F, fluor'],
    [['Be','Den har atommassan 9,01. Vilket tal i systemet räknar protonerna?'],['O','Syre har 8 protoner. Vad står i nästa ruta?'],['Ne','Neon har 10 protoner. Vad står i rutan före?'],['K','Titta en gång till på siffran i rutan. Är det 9 eller 19?'],['9','Du har hittat siffran. Vilka bokstäver står i samma ruta?']],
    ['Vad kallas antalet protoner i systemet?','Siffran uppe i varje ruta är atomnumret. Leta upp rätt siffra.'],
    'Atomnumret är antalet protoner. I ruta 9 står F, som är fluor.', 'Vilken ruta har rätt atomnummer? Vad står det i den?', SYSTEM),
  V('Kväve och fosfor står rakt under varandra i systemet. Vad har de gemensamt?', 'De står i samma grupp.',
    [['De står i samma period.','En period är en rad. Står de bredvid varandra eller under varandra?'],['De har samma atomnummer.','Kan två olika grundämnen ha lika många protoner?']],
    ['Vad kallas en kolumn i systemet?','Tänk på vilket håll man går: uppifrån och ner eller från vänster till höger.'],
    'En kolumn kallas grupp. Kväve och fosfor står båda i grupp 15 och har några liknande egenskaper.'),
  N('Hur många av grundämnena i period 3 är metaller?', 3,
    [[4,'En av rutorna du har räknat har streckad kant. Vad betyder det?'],[8,'Så många grundämnen finns i raden. Hur många av dem är märkta som metaller?'],[2,'Titta på hela raden, också efter tomrummet. Finns det en metall till?'],[7,'Så många metaller finns i hela bilden. Hur många av dem står i period 3?']],
    ['Vilken rad är period 3?','Läs förklaringen under bilden. Räkna bara rutorna i den raden som har rätt märkning.'],
    'I period 3 är natrium, magnesium och aluminium metaller. Kisel (Si) är en halvmetall, och resten är icke-metaller.', SYSTEM),
  V('Hur skrivs det kemiska tecknet för grundämnet kobolt?', 'Co',
    [['CO','CO är formeln för koloxid, med två olika atomer. Hur visar man att bokstäverna hör ihop?'],['co','Hur börjar alla kemiska tecken?']],
    ['Vilka bokstäver är stora och små i Na, Mg och Al?','En ny stor bokstav betyder ett nytt grundämne.'],
    'Första bokstaven är stor och den andra liten. Skriver man CO betyder det kol och syre, alltså ett helt annat ämne.'),
  V('Både vätgas och helium väger mindre än luft. Varför fylls ballonger på fester med helium?', 'Helium kan inte börja brinna.',
    [['Helium väger mindre än vätgas.','Vilket av dem har atomnummer 1? Är vikten skälet?'],['Helium är en metall som håller formen.','Helium är en gas i grupp 18. Vad är typiskt för de gaserna?']],
    ['Vad är speciellt med gaserna i grupp 18?','Tänk på hur de två gaserna beter sig när de möter luftens syre.'],
    'Helium är en ädelgas och reagerar nästan aldrig med andra ämnen. Vätgas brinner. Därför är helium säkrare.'),
  O('Raderna visar antalet protoner och atommassan för fyra metaller. Ordna dem som i periodiska systemet, lägst atomnummer först.', ['Silver: 47 protoner, 107,87 u','Guld: 79 protoner, 196,97 u','Järn: 26 protoner, 55,85 u','Koppar: 29 protoner, 63,55 u'], 'CDAB',
    ['Vilket av talen på varje rad är atomnumret?','Atomnumret är antalet protoner. Leta efter det minsta.'],
    'Atomnumret är antalet protoner: järn 26 (C), koppar 29 (D), silver 47 (A) och guld 79 (B).', 'Vilken rad har minst antal protoner? Och vilken kommer sedan?')
];

const B2 = [
  V('Kalcium och klor bildar ett salt med formeln CaCl₂. Strontium (Sr) står rakt under kalcium i grupp 2. Vilken formel bör strontium och klor ge?', 'SrCl₂',
    [['SrCl','Hur många kloratomer går det på varje kalcium? Varför skulle det bli annorlunda här?'],['Sr₂Cl','Vilket tecken har tvåan i formeln med kalcium?'],['SrCl₃','Betyder en ny period att det behövs mer klor? Vad har grundämnena i en grupp gemensamt?']],
    ['Vad brukar gälla för grundämnen i samma grupp?','Ta formeln med kalcium som mönster.'],
    'Grundämnen i samma grupp har liknande egenskaper och bildar ofta föreningar på samma sätt. Därför blir det SrCl₂.'),
  N('Perioden visar hur många elektronskal atomen har. Hur många elektronskal har en kaliumatom (K)?', 4,
    [[19,'Så många protoner och elektroner har atomen. Vilken rad står K i?'],[1,'Så heter gruppen. Är perioden en kolumn eller en rad?'],[3,'Raden ovanför är period 3. Vilken rad står K i?']],
    ['Är en period en rad eller en kolumn?','Leta upp K. Vilken siffra står längst till vänster på samma rad?'],
    'Kalium står i period 4. Atomen har alltså 4 elektronskal.', SYSTEM),
  V('Brom reagerar gärna med metaller. Vilket av grundämnena bör likna brom mest?', 'Jod',
    [['Krypton','Krypton står bredvid brom. Är det grannen i raden eller i kolumnen som brukar likna mest?'],['Selen','Selen står bredvid brom. Är det grannen i raden eller i kolumnen som brukar likna mest?'],['Xenon','Vilken grupp står xenon i? Vad är typiskt för den gruppen?']],
    ['Åt vilket håll i systemet brukar man hitta liknande grundämnen?','Hitta brom. Titta på hela gruppen som brom står i.'],
    'Brom och jod står i samma grupp, 17. De kallas halogener och reagerar båda gärna med metaller.', HORN),
  V('Elias läser rutan för guld och skriver: ”En guldatom har 196,97 protoner.” Vad har Elias blandat ihop?', 'Atommassan och atomnumret',
    [['Atomnumret och gruppen','Gruppen syns inte i rutan. Vad är 196,97 för ett tal?'],['Tecknet och namnet','Vilket är tecknet och vilket är namnet? Handlar misstaget om dem?']],
    ['Vad betyder talet längst ner i en ruta?','Rutan har två tal. Vilket av dem räknar något som bara kan vara ett heltal?'],
    '196,97 är atommassan i enheten u. Antalet protoner är atomnumret, 79.', RUTA(79, 'Au', 'guld', '196,97')),
  N('Hur många fler protoner har en jodatom än en kloratom?', 36,
    [[2,'Så många rader skiljer det. Vad visar talen i rutorna?'],[70,'Du har lagt ihop talen. Hur räknar du ut en skillnad?'],[53,'Så många har jod. Hur många har klor?'],[18,'Så mycket skiljer det till nästa ruta i gruppen. Har du gått hela vägen till jod?']],
    ['Var i rutan står antalet protoner?','Läs av båda atomnumren först. Räkna sedan skillnaden.'],
    'Jod har atomnummer 53 och klor 17. 53 − 17 = 36 protoner fler.', HORN),
  V('Järn har tecknet Fe efter det latinska ordet ferrum. På svenska heter det järn, på engelska iron och på arabiska hadid. Varför är det bra att tecknet är detsamma överallt?', 'Forskare i alla länder kan läsa det.',
    [['Det visar att järn hittades i Italien först.','Tecknet kommer från språket latin. Säger det var ämnet hittades?'],['Det visar hur många protoner järn har.','Vilken del av rutan visar det?']],
    ['Vad skulle hända om varje land hade egna tecken?','Tänk på en formel som skickas från ett land till ett annat.'],
    'Kemiska tecken är ett gemensamt språk. En formel som Fe₂O₃ betyder samma sak i hela världen.'),
  V('I vissa glödlampor finns ädelgasen krypton runt den heta tråden, i stället för luft. Varför?', 'Gasen reagerar inte med tråden.',
    [['Gasen brinner och ger mer ljus.','Vad är typiskt för ädelgaser? Brinner de?'],['Gasen leder strömmen i stället för tråden.','Det är tråden som lyser. Vad skulle luftens syre göra med en glödande tråd?']],
    ['Vad skulle hända med en glödande metalltråd i luft?','Luft innehåller syre. Jämför hur syre och en ädelgas beter sig.'],
    'I luft skulle den heta tråden snabbt reagera med syre och gå av. Krypton är en ädelgas och reagerar nästan aldrig.'),
  V('Ett grundämne är blankt, leder ström och går att böja. Var i periodiska systemet står det troligen?', 'Till vänster eller i mitten',
    [['Längst till höger, i grupp 18','Vilka grundämnen finns i grupp 18? Är de blanka?'],['Högst upp till höger, nära syre','Är syre blankt och böjligt? Vad kallas ämnen som är det?']],
    ['Vad kallas grundämnen med de egenskaperna?','Tänk på koppar, järn och natrium. Var brukar sådana grundämnen stå?'],
    'Det är egenskaper hos en metall. Metallerna står till vänster och i mitten av systemet.'),
  TF('Skriv det kemiska tecknet.', 'Atomen av ett grundämne har bara två elektroner. Ämnet är en gas som nästan aldrig reagerar. Vilket är grundämnet?', 'He', ['helium','helium, He','He, helium','He (helium)','helium He'],
    [['H','Hur många protoner har väte? Då har atomen lika många elektroner.'],['Be','Beryllium står i grupp 2. Hur många elektroner har atomen, och är det en gas?'],['Mg','Magnesium står i grupp 2. Hur många elektroner har atomen, och är det en gas?'],['Ne','Neon är en ädelgas. Hur många elektroner har atomen?'],['Ar','Argon är en ädelgas. Hur många elektroner har atomen?']],
    ['Hur många protoner har atomen, om den har två elektroner?','Antalet protoner är atomnumret. Kontrollera sedan att gruppen passar.'],
    'Två elektroner betyder två protoner, alltså atomnummer 2. Det är helium, som är en ädelgas i grupp 18.', 'Vilken ruta har atomnumret som passar? Stämmer det också att ämnet nästan aldrig reagerar?', SYSTEM)
];

const B3 = [
  V('Elias ordnar tellur och jod efter atommassa i stället för atomnummer. Vilket problem får Elias?', 'Jod hamnar i fel grupp.',
    [['Tellur får fler protoner.','Ändras en atom av att rutan flyttas? Vad är det som ändras?'],['Jod får fel atommassa.','Atommassan är uppmätt. Ändras den av att rutan flyttas?']],
    ['Vilken av dem skulle stå först om massan bestämde?','Jämför med raden för grupp i tabellen. Var skulle jod hamna då?'],
    'Jod har mindre atommassa och skulle komma före tellur, i grupp 16. Men jod liknar klor och brom i grupp 17. Därför ordnas systemet efter atomnummer, alltså antalet protoner.',
    TABELL('Två grannar', ['','tellur (Te)','jod (I)'], [['atomnummer','52','53'],['atommassa','127,60 u','126,90 u'],['grupp','16','17']])),
  V('I dag känner vi till 118 grundämnen. Grundämne 118 står i grupp 18 och period 7. Var skulle grundämne 119 hamna om någon lyckades göra det?', 'I grupp 1 och period 8',
    [['I grupp 19 och period 7','Hur många grupper finns det i systemet? Vad händer när en rad är full?'],['I grupp 18 och period 8','Vilket grundämne kommer direkt efter neon? Var står det?']],
    ['Vad händer i systemet efter en ädelgas?','Följ till exempel från 10 till 11, eller från 18 till 19. Åt vilket håll går det?'],
    'Grupp 18 är den sista kolumnen. Nästa grundämne börjar en ny rad längst till vänster, precis som natrium kommer efter neon.'),
  V('Kväve har atomnummer 7 och syre har 8. Kan någon hitta ett nytt grundämne som ska stå mellan dem?', 'Nej, det finns inga halva protoner.',
    [['Ja, om atommassan ligger mellan deras.','Är det atommassan som bestämmer platsen?'],['Nej, alla grundämnen är redan hittade.','Nya har gjorts på 2000-talet. Vad är det som gör att det inte finns plats just här?']],
    ['Vad räknar atomnumret?','Vilket atomnummer skulle det nya grundämnet behöva ha?'],
    'Ett grundämne mellan 7 och 8 skulle behöva till exempel 7,5 protoner. Protoner är hela partiklar, så det går inte.'),
  N('En molekyl svavelväte har formeln H₂S. Hur många protoner finns det sammanlagt i molekylen?', 18,
    [[17,'Hur många väteatomer finns det i molekylen?'],[16,'Så många har svavelatomen. Vilka fler atomer finns i molekylen?'],[3,'Så många är atomerna. Hur många protoner har var och en?'],[32,'Vad räknar tvåan i formeln, väte eller svavel?'],[34,'Vilken av atomerna finns det två av?']],
    ['Vilka atomer finns i molekylen, och hur många av varje?','Läs av atomnumret för H och för S. Tänk på att formeln har en liten tvåa.'],
    'Väte har 1 proton och svavel 16. 2 · 1 + 16 = 18 protoner.', SYSTEM),
  V('Tabellen visar kokpunkten för fyra av ädelgaserna. Krypton står i period 4. Vilken kokpunkt bör krypton ha?', 'Ungefär −150 °C',
    [['Ungefär −220 °C','Mellan vilka två gaser i tabellen hamnar −220? Vilken period är det?'],['Ungefär −60 °C','Fortsätter kokpunkten uppåt genom hela gruppen? Vad har xenon i period 5?']],
    ['Vilket mönster ser du när du går neråt i gruppen?','Hitta raden före och raden efter krypton. Svaret ska passa mellan dem.'],
    'Kokpunkten stiger neråt i gruppen. Krypton står mellan argon (−186 °C) och xenon (−108 °C). Det uppmätta värdet är ungefär −153 °C.',
    TABELL('Ädelgasernas kokpunkt', ['Gas','Period','Kokpunkt'], [['helium','1','−269 °C'],['neon','2','−246 °C'],['argon','3','−186 °C'],['xenon','5','−108 °C']])),
  V('Maja säger: ”Magnesium och klor står i samma period, så de är nog lika varandra.” Vad har Maja missat?', 'Det är gruppen som visar likheter.',
    [['De står inte i samma period.','Leta upp Mg och Cl. Vilken rad står de i?'],['De har olika atomnummer och är därför helt olika.','Magnesium och kalcium har också olika atomnummer, men liknar varandra. Hur kommer det sig?']],
    ['Vilket av dem är en metall?','Jämför vad som händer när man går åt höger i systemet med vad som händer när man går neråt.'],
    'Magnesium är en metall och klor är en icke-metall, trots att de står i samma rad. Grundämnen i samma kolumn, alltså grupp, brukar likna varandra.', SYSTEM),
  V('Omar har läst av systemet och skrivit en tabell. På vilken rad har Omar blandat ihop grupp och period?', 'Kalium',
    [['Beryllium','Leta upp Be. Vilken siffra står över kolumnen, och vilken står vid raden?'],['Kväve','Leta upp N. Vilken siffra står över kolumnen, och vilken står vid raden?'],['Neon','Leta upp Ne. Vilken siffra står över kolumnen, och vilken står vid raden?']],
    ['Vilket ord hör till siffrorna ovanför systemet?','Kontrollera en rad i taget. Börja med kolumnen, ta sedan raden.'],
    'Kalium (K) står i grupp 1 och period 4. Omar har skrivit tvärtom. Att beryllium har 2 på båda ställena stämmer.',
    { figure: SYSTEM.figure + TABELL('Omars tabell', ['Ämne','Grupp','Period'], [['beryllium','2','2'],['kväve','15','2'],['kalium','4','1'],['neon','18','2']]).figure }),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med det man kan läsa av i systemet.', ['Alla tre är gaser som nästan aldrig reagerar.','I samma grupp står bland annat helium, neon och argon.','Därför bör även radon vara en gas som nästan aldrig reagerar.','Radon har atomnummer 86 och står i grupp 18.'], 'DBAC',
    ['Vad handlar resonemanget om, och var står det först?','”Alla tre” och ”I samma grupp” pekar bakåt. På vad?'],
    'Först platsen för radon (D). Sedan grannarna i gruppen (B) och vad de har gemensamt (A). Till sist förutsägelsen (C).', 'Vilken mening är en förutsägelse, och vad bygger den på?'),
  V('Varför dröjde det så länge innan någon hittade helium på jorden?', 'Det finns lite av det, och det reagerar inte.',
    [['Det finns bara i solen och inte på jorden.','Vad hittade forskarna 1895, enligt texten?'],['Det saknades plats för det i periodiska systemet.','Vad säger texten om hur helium är i luften? Går det att se eller lukta?']],
    ['Vad berättar det andra stycket om helium?','Hur upptäcker man en gas? Tänk på färg, lukt och nya ämnen.'],
    'Helium syns och luktar inte, det finns väldigt lite av det i luften, och som ädelgas bildar det inga nya ämnen. Därför var det först ljuset från solen som avslöjade det.', HELIUM)
];

/* PHSKALA: pH-skalan 0–14 med bokstäver ovanför vissa värden: PHSKALA([['A', 3], …]) */
const PHSKALA = (m = []) => { const X = v => 12 + v * 19.7;
  return { figure:`<svg viewBox="0 0 300 ${m.length ? 112 : 78}" role="img" aria-label="pH-skalan från 0 till 14. Surt under 7, neutralt vid 7, basiskt över 7.${m.map(([n, v]) => ` ${n} har pH ${v}.`).join('')}"><g transform="translate(0 ${m.length ? 34 : 0})"><line x1="${X(0)}" y1="16" x2="${X(14)}" y2="16" stroke="currentColor" stroke-width="2"/>${Array.from({ length:15 }, (_, v) => `<line x1="${X(v)}" y1="9" x2="${X(v)}" y2="23" stroke="currentColor" stroke-width="${v === 7 ? 3 : 1.2}"/><text x="${X(v)}" y="41" text-anchor="middle">${v}</text>`).join('')}<text x="${X(3)}" y="68" text-anchor="middle">surt</text><text x="${X(7)}" y="68" text-anchor="middle">neutralt</text><text x="${X(11)}" y="68" text-anchor="middle">basiskt</text></g>${m.map(([n, v]) => `<text x="${X(v)}" y="15" text-anchor="middle">${n}</text><path d="M${X(v)} 40L${X(v) - 5} 30H${X(v) + 5}Z" fill="currentColor"/><line x1="${X(v)}" y1="20" x2="${X(v)}" y2="31" stroke="currentColor" stroke-width="2"/>`).join('')}</svg>` }; };

/* ---------- Syror, baser och pH (kemi-ak7-syror-och-baser) ---------- */
const C1 = [
  V('Vilken av vätskorna är basisk?', 'Havsvatten',
    [['Mjölk','Mjölken ligger nära 7. Men på vilken sida om 7?'],['Tomatjuice','Vad kallas en vätska med pH under 7?']],
    ['Vilka pH-värden hör till basiska vätskor?','Jämför varje värde med 7.'],
    'Havsvatten har pH ungefär 8. Det är över 7, alltså basiskt. Mjölk är nästan neutral men lite sur.',
    TABELL('Ungefärliga pH-värden', ['Vätska','pH'], [['mjölk','6,6'],['havsvatten','8'],['tomatjuice','4']])),
  V('Tre lösningar är utsatta på pH-skalan. Vilken är surast?', 'A',
    [['B','Är B sur alls? Vilken lösning ligger längst från 7 på den sura sidan?'],['C','På vilken sida om 7 ligger C?']],
    ['På vilken sida om 7 ligger de sura lösningarna?','Ju längre från 7 åt det sura hållet, desto surare.'],
    'A har pH 1 och ligger längst ut på den sura sidan. B har pH 6 och är bara lite sur. C är basisk.', PHSKALA([['A',1],['B',6],['C',10]])),
  V('Lösning A har pH 5 och lösning B har pH 6. Hur mycket surare är A?', 'Tio gånger surare',
    [['Dubbelt så sur','Varje steg på skalan betyder samma sak. Är det gånger 2?'],['En gång surare','Skillnaden mellan talen är 1. Men vad betyder ett steg på pH-skalan?']],
    ['Hur många steg skiljer det mellan A och B?','Fundera på vad varje steg på pH-skalan betyder. Man lägger inte till, man gångrar.'],
    'Det skiljer ett steg, och varje steg är tio gånger. Lägre pH är surare, så A är tio gånger surare än B.'),
  N('Lösning P har pH 3 och lösning Q har pH 5. Hur många gånger surare är P?', 100,
    [[2,'Det skiljer två steg. Vad betyder varje steg?'],[20,'Ska stegen läggas ihop eller gångras?'],[10,'Så mycket är ett steg. Hur många steg är det?'],[1000,'Räkna stegen från 3 till 5 en gång till. Hur många är de?']],
    ['Hur många steg är det från 3 till 5?','Gångra med tio en gång för varje steg.'],
    'Från 5 till 3 är det två steg. 10 · 10 = 100. P är 100 gånger surare än Q.'),
  N('En klass har mätt pH i sex lösningar. Hur många av lösningarna är sura?', 3,
    [[4,'En av dem du räknat är neutral eller basisk. Vilken?'],[2,'pH 6,5 ligger nära 7. På vilken sida?'],[6,'Vilka av värdena är högre än 7?']],
    ['Var går gränsen mellan surt och basiskt?','Gå igenom ett värde i taget. Är det mindre än 7?'],
    'pH 2, pH 4 och pH 6,5 är under 7. De tre lösningarna är sura. pH 7 är neutralt, och 9 och 12 är basiskt.',
    RADER('pH 9','pH 2','pH 6,5','pH 12','pH 7','pH 4')),
  V('Blöt betong har pH ungefär 13. Varför har den som arbetar med betong täta handskar?', 'Betongen är starkt basisk och fräter.',
    [['Betongen är starkt sur och fräter.','På vilken sida om 7 ligger 13?'],['Betongen är neutral men smutsar ner.','Vilket pH har något som är neutralt?']],
    ['Var på pH-skalan ligger 13?','Vad gäller för ämnen nära ändarna av skalan, både den ena och den andra?'],
    'pH 13 är långt från 7 på den basiska sidan. Starkt basiska ämnen är frätande och kan skada huden, precis som starkt sura.'),
  V('Läraren doppar ett pH-papper i en okänd vätska. Pappret får samma färg som pH 9 på färgskalan. Vad vet klassen nu om vätskan?', 'Den är basisk.',
    [['Den är sur.','Är 9 mer eller mindre än 7?'],['Den är tvålvatten.','Tvålvatten kan ha pH 9. Kan andra vätskor också ha det?']],
    ['Vad mäter ett pH-papper?','Jämför värdet med 7. Säg inte mer än vad mätningen visar.'],
    'pH 9 är över 7, så vätskan är basisk. Pappret visar inte vilket ämne det är.'),
  O('Raderna visar ungefärliga pH-värden. Ordna från surast till mest basiskt.', ['Tvättsoda i vatten: pH 11','Apelsinjuice: pH 4','Havsvatten: pH 8','Mjölk: pH 6,6'], 'BDCA',
    ['Har det suraste lägst eller högst pH?','Börja med det lägsta talet.'],
    'Lägst pH är surast: apelsinjuice (B), mjölk (D), havsvatten (C) och tvättsoda i vatten (A).', 'Betyder ett lågt pH-värde surt eller basiskt?'),
  T('Tvål och bikarbonat gör vatten basiskt. Vad kallas ett ämne som gör så?', 'bas', ['en bas','basen','baser','basiskt ämne','ett basiskt ämne'],
    [['syra','En syra ger pH under 7. Vad heter motsatsen?'],['basiskt','Så är lösningen. Vad kallas själva ämnet?'],['basisk','Så är lösningen. Vad kallas själva ämnet?'],['neutralt','Då är pH 7. Vad kallas ett ämne som höjer pH över 7?'],['indikator','En indikator visar pH. Vad kallas ämnet som ändrar det?']],
    ['Vad är motsatsen till en syra?','Ordet är kort och liknar ordet för hur lösningen blir.'],
    'Ett ämne som gör en lösning basisk kallas bas. Ett ämne som gör en lösning sur kallas syra.', 'Det finns två ord för ämnen som ändrar pH. Vilket av dem hör ihop med pH över 7?')
];

const C2 = [
  N('Tomatjuice har pH ungefär 4 och havsvatten ungefär 8. Ungefär hur många gånger surare är tomatjuicen?', 10000,
    [[4,'Så många steg är det. Vad betyder varje steg?'],[40,'Ska stegen läggas ihop eller gångras?'],[1000,'Räkna stegen från 4 till 8 en gång till. Hur många är de?'],[100000,'Räkna stegen från 4 till 8 en gång till. Hur många är de?'],[2,'8 är dubbelt så mycket som 4. Men vad betyder ett steg på pH-skalan?']],
    ['Hur många steg skiljer det?','Skriv en tia för varje steg och gångra dem med varandra.'],
    'Från 8 till 4 är det fyra steg. 10 · 10 · 10 · 10 = 10 000. Tomatjuicen är ungefär 10 000 gånger surare.'),
  V('Läraren har en sur lösning med pH 2 och späder den med vatten tills den är tio gånger mindre sur. Vilket pH får lösningen?', 'pH 3',
    [['pH 1','Blir lösningen surare eller mindre sur? Åt vilket håll går då pH?'],['pH 12','Tio gånger betyder inte tio steg. Hur många steg är det?'],['pH 0,2','Vad händer med pH när något blir mindre surt? Går det upp eller ner?']],
    ['Åt vilket håll på skalan går en sur lösning när den späds?','Hur många steg motsvarar tio gånger?'],
    'Tio gånger mindre sur är ett steg närmare 7. Från pH 2 blir det pH 3.'),
  V('Ett dricksglas och en hel tillbringare fylls med samma saft ur samma flaska. Vad gäller för saftens pH?', 'Det är lika i båda.',
    [['Det är lägst i tillbringaren.','Där finns mer saft. Men är varje droppe surare?'],['Det är lägst i glaset.','Ändras saften när man häller upp mindre av den?']],
    ['Visar pH hur mycket vätska det finns, eller hur sur den är?','Tänk dig att du mäter en droppe ur glaset och en droppe ur tillbringaren.'],
    'pH visar hur sur lösningen är och inte hur mycket det finns. Varje droppe är likadan i glaset och i tillbringaren.'),
  V('En sjö har blivit försurad och har pH 5. Då sprids kalk i sjön. Kalk fungerar som en bas. Vad händer med pH?', 'Det stiger mot 7.',
    [['Det sjunker mot 3.','Vad gör en bas med något som är surt?'],['Det är 5 även efteråt.','Vad händer när en syra och en bas möts?']],
    ['Vad gör en bas med en sur lösning?','På vilken sida om 7 ligger sjön, och åt vilket håll drar en bas?'],
    'Kalken neutraliserar en del av syran i vattnet. Då stiger pH mot 7. I Sverige har många försurade sjöar kalkats, så att fiskar och andra djur kan leva där.'),
  V('På ett medel för stopp i avlopp står det pH 14. Sara säger: ”Det är inte surt, så det kan inte fräta.” Vad har Sara missat?', 'Starka baser fräter också.',
    [['pH 14 är mycket surt.','På vilken sida om 7 ligger 14?'],['Alla baser fräter lika mycket.','Fräter havsvatten, som har pH ungefär 8?']],
    ['Var på pH-skalan finns de frätande ämnena?','Titta på båda ändarna av skalan.'],
    'Ämnen nära båda ändarna av skalan är frätande. pH 14 är så basiskt det kan bli på skalan. Sådana medel ska bara hanteras av vuxna, med handskar och skyddsglasögon.', PHSKALA()),
  V('Diagrammet visar pH i fyra lösningar. Vilken lösning är sur men ligger närmast neutralt?', 'Lösning R',
    [['Lösning P','P är sur. Men finns det en sur lösning som ligger närmare 7?'],['Lösning S','S ligger nära 7. Men på vilken sida?'],['Lösning T','På vilken sida om 7 ligger T?']],
    ['Vilka av staplarna slutar under 7?','Hitta de sura lösningarna först. Jämför sedan hur långt det är till 7.'],
    'P (pH 2) och R (pH 6) är sura. R ligger bara ett steg från 7. S ligger lika nära, men är basisk.',
    STAPLAR('pH i fyra lösningar', 'pH', 14, 2, [['lösning P', 2], ['lösning R', 6], ['lösning S', 8], ['lösning T', 12]])),
  T('I ett försök möts en syra och en bas. De tar ut varandra, och lösningen får pH ungefär 7. Vad kallas det som händer? (Ordet börjar på neutr-.)', 'neutralisation', ['neutralisering','neutraliseras','neutralisera','neutraliserar','neutraliserade','neutraliserad','neutraliserats','neutraliserat'],
    [['neutralt','Så är lösningen efteråt. Vad kallas själva händelsen?'],['neutral','Så är lösningen efteråt. Vad kallas själva händelsen?'],['reaktion','Det är en reaktion. Vilken sorts reaktion är det?']],
    ['Vad är pH 7 ett tecken på?','Ta ordet för pH 7 och gör om det till ett ord för något som händer.'],
    'När en syra och en bas tar ut varandra kallas det neutralisation. Man säger också att syran neutraliseras.', 'Vilket ord beskriver att en syra och en bas tar ut varandra?'),
  V('Regn som inte är förorenat har pH ungefär 5,6. På en plats har regnet pH 4,6. Vad betyder skillnaden?', 'Regnet är tio gånger surare än rent regn.',
    [['Regnet är en procent surare än rent regn.','Talen skiljer 1. Vad betyder ett steg på pH-skalan?'],['Regnet är tio gånger mindre surt än rent regn.','Blir något surare eller mindre surt när pH sjunker?']],
    ['Hur stor är skillnaden mellan talen, och vad betyder den på pH-skalan?','Fundera också på åt vilket håll det går: är 4,6 surare eller mindre surt än 5,6?'],
    'Skillnaden är ett helt steg, alltså tio gånger. Lägre pH är surare. Regn kan bli surare av gaser från förbränning av kol och olja.'),
  V('På en flaska rengöringsmedel står det att medlet aldrig får användas tillsammans med andra produkter. Vad är det viktigaste skälet?', 'Det kan bildas en giftig gas.',
    [['Medlen neutraliserar varandra och slutar verka.','Det kan hända ibland. Men vad kan vara farligt för den som städar?'],['Medlen kan ge fläckar på golvet.','Det vore tråkigt. Men vad kan vara farligt för den som städar?']],
    ['Vad kan hända när två ämnen reagerar med varandra?','Tänk på det som kan skada den som står i rummet.'],
    'Vissa rengöringsmedel kan reagera med varandra och bilda en giftig gas. Därför ska rengöringsmedel aldrig blandas. Om någon har andats in en sådan gas: gå ut i frisk luft, hämta en vuxen och ring 112.')
];

const C3 = [
  N('Lösning B har pH 6. Lösning A är 1 000 gånger surare. Vilket pH har lösning A?', 3,
    [[9,'Räkna stegen åt andra hållet. Har något surare högre eller lägre pH?'],[5,'Så är det vid tio gånger. Hur många steg motsvarar 1 000 gånger?'],[4,'Så är det vid 100 gånger. Hur många steg motsvarar 1 000 gånger?'],[2,'Hur många tior gångrar man för att få 1 000?']],
    ['Hur många tior gångrar man med varandra för att få 1 000?','Varje tia är ett steg. Bestäm sedan åt vilket håll stegen ska gå.'],
    '1 000 = 10 · 10 · 10, alltså tre steg. Surare betyder lägre pH: 6 − 3 = 3.'),
  V('Liam säger: ”En lösning med pH 8 är dubbelt så basisk som en med pH 4.” Vad är fel i resonemanget?', 'Lösningen med pH 4 är inte basisk.',
    [['Lösningen med pH 8 är inte basisk.','På vilken sida om 7 ligger 8?'],['Den är i själva verket fyra gånger så basisk.','Kan man räkna så om den ena lösningen är sur?']],
    ['På vilken sida om 7 ligger de två lösningarna?','Pröva om ordet basisk passar för båda värdena.'],
    'pH 4 är surt och pH 8 är basiskt. Dessutom går det inte att dela pH-tal med varandra. Man räknar steg, och varje steg är tio gånger.'),
  V('Apelsinjuice och en flaska saltsyra i labbet är båda sura. Bara flaskan har symbolen frätande. Vilken förklaring är bäst?', 'Syran i flaskan är mycket surare.',
    [['Apelsinjuice innehåller ingen riktig syra.','Apelsiner innehåller citronsyra. Vad visar pH-värdet för juicen?'],['Saltsyran är tillverkad av människor.','Citronsyra kan också tillverkas i fabriker. Vad avgör om en lösning är frätande?']],
    ['Är allt som är surt frätande?','Var på pH-skalan ligger juice, och var ligger en stark syra?'],
    'Juicen har pH ungefär 4. Saltsyra i labbet kan ha pH 1 eller lägre, alltså minst 1 000 gånger surare. Surt betyder inte farligt, men mycket surt är frätande.'),
  V('Läraren späder en sur lösning flera gånger, tio gånger varje gång. Omar säger: ”Efter några gånger till blir den basisk.” Vad stämmer?', 'Den kommer nära 7 men blir inte basisk.',
    [['Omar har rätt, för pH ökar med ett varje gång.','Vilket pH har vattnet som läraren späder med? Kan blandningen bli mer basisk än så?'],['Den stannar på pH 4 när det mesta är vatten.','Fortsätter lösningen att bli mindre sur om man häller i mer vatten?']],
    ['Vad är det läraren häller i, och vilket pH har det?','Vad behövs för att en lösning ska bli basisk? Finns det något sådant här?'],
    'Rent vatten har pH 7. Späder man mer och mer blir lösningen nästan som vatten, men aldrig basisk. Till det behövs en bas.',
    TABELL('Efter varje spädning', ['Spädning','pH'], [['före','2'],['1','3'],['2','4']])),
  V('Två försurade sjöar har undersökts i tre år. I sjö 1 spreds kalk efter första mätningen. Vilken slutsats passar bäst?', 'Kalken har troligen höjt pH.',
    [['Kalken har gjort sjön basisk.','Hur högt är pH i sjö 1 efter tre år? På vilken sida om 7 är det?'],['Sjöar blir mindre sura av sig själva.','Hur gick det för sjön som inte fick kalk?']],
    ['Vad är olika mellan sjöarna?','Jämför hur mycket pH ändrades i sjö 1 och i sjö 2.'],
    'pH steg från 5,1 till 6,5 i sjö 1 men var nästan oförändrat i sjö 2. Det talar för att kalken gjorde skillnad. Sjön är ändå svagt sur, inte basisk.',
    TABELL('pH i två sjöar', ['Mätning','Sjö 1','Sjö 2'], [['år 1','5,1','5,0'],['år 2','6,2','5,1'],['år 3','6,5','5,0']])),
  V('Saltsyra är en stark syra och ättiksyra är en svag. Ändå är lösningen med ättiksyra surast i tabellen. Hur kan det komma sig?', 'Saltsyran är utspädd med mycket vatten.',
    [['En svag syra ger alltid lägre pH än en stark.','Vad händer om de två syrorna är lika mycket utspädda?'],['Saltsyran har blivit en bas av vattnet.','Vilket pH har en basisk lösning? Vad har saltsyran i tabellen?']],
    ['Vad mer än syrans namn påverkar pH?','Läs kolumnen i mitten. Vad berättar den om koncentrationen?'],
    'pH beror både på vilken syra det är och på koncentrationen. En stark syra med väldigt mycket vatten kan vara mindre sur än en svag syra med mindre vatten.',
    TABELL('Två lösningar', ['Syra','Syra i vattnet','pH'], [['saltsyra','mycket lite','4'],['ättiksyra','mer','3']])),
  O('Räkna ut pH för varje vätska. Ordna sedan från surast till minst sur.', ['En vätska med pH 5','En vätska som är tio gånger surare än en med pH 5','Rent vatten','En vätska som är hundra gånger surare än en med pH 8'], 'BADC',
    ['Åt vilket håll på skalan går man när något är surare?','Skriv ett pH-värde vid varje bokstav innan du ordnar. Ett steg är tio gånger.'],
    'B: 5 − 1 = pH 4. A: pH 5. D: 8 − 2 = pH 6. C: pH 7. Ordningen är B, A, D, C.', 'Har du räknat ut pH för varje rad? Vilken vätska har lägst värde?'),
  N('Läraren har neutraliserat 10 ml av en syra med 15 ml av en bas. Nu finns 40 ml av samma syra. Hur många ml av samma bas behövs då?', 60,
    [[45,'Det är 30 ml mer syra. Behövs det lika många ml bas som syra?'],[15,'Så mycket behövdes till 10 ml syra. Hur många gånger mer syra finns nu?'],[40,'Behövdes det lika mycket bas som syra första gången?'],[600,'Hur många gånger ryms 10 ml i 40 ml?']],
    ['Hur många gånger mer syra finns det nu?','Basen behöver öka lika många gånger som syran.'],
    '40 : 10 = 4 gånger så mycket syra. 4 · 15 = 60 ml bas.'),
  V('En klass vill veta om handtvål är mer basisk än diskmedel. Vilken plan ger en rättvis jämförelse?', 'Lika mycket av varje i lika mycket vatten',
    [['En hel tvål i lite vatten och en droppe diskmedel i mycket','Hur många saker är olika? Vad beror då skillnaden i pH på?'],['Båda medlen i samma glas med vatten','Vems pH mäter man då? Kan man se skillnad på medlen?']],
    ['Vilken enda sak ska vara olika mellan glasen?','pH påverkas av hur utspätt något är. Vad måste då vara lika?'],
    'Bara medlet ska vara olika. Med lika mycket medel och vatten i två olika glas beror skillnaden i pH på medlet. Försöket görs med läraren, och medlen blandas aldrig med varandra.')
];

omrade({ arskurs:'7', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak7-atomer-och-molekyler', spar:1, uppgift:A1[0] },
    { del:'kemi-ak7-periodiska-systemet', spar:1, uppgift:B1[2] },
    { del:'kemi-ak7-syror-och-baser', spar:1, uppgift:C1[3] },
    { del:'kemi-ak7-atomer-och-molekyler', spar:2, uppgift:A2[8] },
    { del:'kemi-ak7-periodiska-systemet', spar:2, uppgift:B2[2] },
    { del:'kemi-ak7-syror-och-baser', spar:2, uppgift:C2[1] },
    { del:'kemi-ak7-atomer-och-molekyler', spar:3, uppgift:A3[5] },
    { del:'kemi-ak7-syror-och-baser', spar:3, uppgift:C3[2] }
  ],
  delar:{
'kemi-ak7-atomer-och-molekyler': {
  titel:'Atomer och molekyler',
  forklaring:[
    'Alla ämnen är byggda av [[atomer|atom]]. Ett [[grundämne]] har bara en sorts atomer. Det finns 118 kända grundämnen, till exempel järn, helium och syre.',
    'När två eller fler atomer sitter ihop i en grupp bildar de en [[molekyl]]. Atomerna kan vara av samma sort, som i syrgas (O₂), eller av olika sorter, som i koldioxid (CO₂). Ett ämne där olika sorters atomer sitter ihop är en [[kemisk förening]]. Den får egna egenskaper. I en [[blandning]] finns flera ämnen bredvid varandra, och då kan man ta olika mycket av varje.',
    'En [[kemisk formel]] visar vilka atomer som finns och hur många. Den lilla siffran räknar atomen före. Står det ingen siffra finns det en atom.',
    'Bara en del ämnen består av molekyler. I en metall sitter atomerna tätt i ett stort mönster. Koksalt (NaCl) är byggt av [[joner|jon]] i ett stort mönster. Då visar formeln förhållandet mellan sorterna.'
  ],
  exempel:{ titel:'Exempel: Vad berättar formeln NH₃?', steg:[
    'NH₃ är formeln för ammoniak. N är kväve och H är väte.',
    'Efter N står ingen siffra: en kväveatom. Efter H står en trea: tre väteatomer.',
    'Sammanlagt har molekylen 1 + 3 = 4 atomer.',
    'Det finns två sorters atomer, och de sitter ihop. Alltså är ammoniak en kemisk förening.'] },
  ord:{
    'atom':'Den minsta delen av ett grundämne.',
    'grundämne':'Ett ämne med bara en sorts atomer.',
    'molekyl':'Två eller fler atomer som sitter ihop i en grupp.',
    'kemisk förening':'Ett ämne där olika sorters atomer sitter ihop.',
    'blandning':'Flera ämnen som finns bredvid varandra utan att sitta ihop.',
    'kemisk formel':'Visar vilka atomer ett ämne har och hur många, till exempel CO₂.',
    'kemiskt tecken':'En eller två bokstäver som står för ett grundämne, till exempel O för syre.',
    'jon':'En atom, eller en grupp av atomer, med elektrisk laddning.',
    'partikel':'Ett gemensamt ord för små delar som atomer, molekyler och joner.',
    'modell':'En förenklad bild av något, till exempel cirklar som visar atomer.',
    'egenskap':'Något som är typiskt för ett ämne, till exempel färg, lukt eller hur det reagerar.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{
    uppgift:'En klasskamrat säger: ”Alla molekyler är kemiska föreningar.”\n\nSkriv 6–8 meningar till klasskamraten. Förklara vad en molekyl är och vad en kemisk förening är. Visa med minst två formler varför påståendet inte stämmer.',
    checklista:['Jag har förklarat vad en molekyl är och vad en kemisk förening är.','Jag har med minst två formler och har berättat vilka atomer de visar.','Jag har skrivit varför påståendet inte stämmer.','Jag har skrivit 6–8 meningar.'],
    exempel:'En molekyl är två eller fler atomer som sitter ihop. Det säger inget om …',
    modell:{
      1:'En molekyl är två eller fler atomer som sitter ihop. En kemisk förening har olika sorters atomer som sitter ihop. Koldioxid har formeln CO₂. Där finns kol och syre, så det är en förening. Syrgas har formeln O₂. Där finns bara syre, så det är ett grundämne. Alltså är bara en del molekyler föreningar.',
      2:'Det är nästan rätt, men du har missat en sak. En molekyl är två eller fler atomer som sitter ihop, och de får vara av samma sort. En kemisk förening måste ha minst två olika sorters atomer. Svaveldioxid, SO₂, har en svavelatom och två syreatomer. Det är en molekyl av en förening. Kvävgas, N₂, har två kväveatomer. Det är också en molekyl, men ämnet är ett grundämne. Därför måste man titta på hur många sorter det finns, inte bara på hur många atomer.',
      3:'Orden molekyl och förening svarar på två olika frågor. Molekyl berättar hur atomerna sitter: två eller fler ihop i en grupp. Förening berättar hur många sorter som sitter ihop: minst två. Ozon, O₃, har tre atomer men bara en sort, så det är molekyler av ett grundämne. Vatten, H₂O, har också tre atomer, men av två sorter, så det är molekyler av en förening. Det omvända stämmer inte heller alltid. Koksalt, NaCl, är en förening av natrium och klor men består av joner i ett stort mönster, inte av molekyler. För att veta säkert behöver man alltså både räkna sorterna och veta hur atomerna sitter.'
    }
  }
},
'kemi-ak7-periodiska-systemet': {
  titel:'Periodiska systemet',
  forklaring:[
    'En atom har en kärna med [[protoner|proton]] och [[neutroner|neutron]]. Runt kärnan finns [[elektroner|elektron]], lika många som protonerna. Antalet protoner kallas [[atomnummer]] och är olika för varje grundämne.',
    '[[Periodiska systemet]] ordnar grundämnena efter atomnummer. I varje ruta står atomnumret, ett [[kemiskt tecken]] och ofta namnet och [[atommassan|atommassa]]. Tecknet börjar med stor bokstav. Finns det en andra bokstav är den liten.',
    'En kolumn kallas [[grupp]]. Grundämnen i samma grupp har ofta liknande egenskaper. En rad kallas [[period]]. Den visar hur många [[elektronskal]] atomen har. När en rad är full börjar nästa längst till vänster.',
    '[[Metallerna|metall]] står till vänster och i mitten. [[Icke-metallerna|icke-metall]] står till höger. Väte är ett undantag: det står i grupp 1 men är en icke-metall. I grupp 18 finns [[ädelgaserna|ädelgas]], som nästan aldrig reagerar.'
  ],
  exempel:{ titel:'Exempel: Läs av rutan för zink', steg:[
    'I rutan för zink står talet 30, tecknet Zn och talet 65,38.',
    '30 är atomnumret. En zinkatom har 30 protoner och 30 elektroner.',
    '65,38 är atommassan. Den har decimaler, för den är ett medelvärde för grundämnets atomer.',
    'Zink står i grupp 12, i mitten av systemet. Där finns metaller, och zink är en metall.'] },
  ord:{
    'proton':'En partikel i atomkärnan med positiv laddning.',
    'neutron':'En partikel i atomkärnan utan laddning.',
    'elektron':'En partikel runt atomkärnan med negativ laddning.',
    'atomnummer':'Antalet protoner i atomen.',
    'periodiska systemet':'En tabell där alla grundämnen är ordnade efter atomnummer.',
    'kemiskt tecken':'En eller två bokstäver som står för ett grundämne, till exempel Zn för zink.',
    'atommassa':'Hur mycket en atom väger. Den mäts i enheten u.',
    'grupp':'En kolumn i periodiska systemet, uppifrån och ner.',
    'period':'En rad i periodiska systemet, från vänster till höger.',
    'elektronskal':'Ett område runt kärnan där elektronerna finns. En atom kan ha flera skal.',
    'metall':'Ett grundämne som är blankt, leder ström och ofta går att böja.',
    'halvmetall':'Ett grundämne med egenskaper mitt emellan metall och icke-metall.',
    'icke-metall':'Ett grundämne som inte är en metall, till exempel syre.',
    'ädelgas':'En gas i grupp 18. Den reagerar nästan aldrig med andra ämnen.',
    'halogen':'Ett grundämne i grupp 17, till exempel klor eller brom.',
    'kokpunkt':'Den temperatur då ett ämne kokar.',
    'salt':'Ett ämne som är byggt av joner. Koksalt är ett av dem.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 }
},
'kemi-ak7-syror-och-baser': {
  titel:'Syror, baser och pH',
  forklaring:[
    'En [[syra]] gör en vattenlösning sur, och en [[bas]] gör den basisk. [[pH-värdet|ph-värde]] visar hur sur eller basisk lösningen är. Skalan går oftast från 0 till 14. Under 7 är surt, 7 är [[neutralt]] och över 7 är basiskt. pH mäts med pH-papper eller pH-mätare.',
    'Varje steg på skalan är tio gånger. En lösning med pH 3 är tio gånger surare än en med pH 4 och hundra gånger surare än en med pH 5. Man räknar en tia för varje steg och gångrar dem.',
    'pH visar inte hur mycket vätska det finns. När en sur lösning [[späds|späda]] med vatten blir [[koncentrationen|koncentration]] lägre, och pH närmar sig 7. När en syra och en bas möts kan de ta ut varandra. Det kallas [[neutralisation]].',
    'Långt från 7, åt båda hållen, är ämnen [[frätande]]. Surt betyder inte farligt, och basiskt betyder inte ofarligt. Smaka aldrig på något i kemin, och blanda aldrig rengöringsmedel: det kan bildas giftig gas. Försök gör ni i klassrummet med läraren.'
  ],
  exempel:{ titel:'Exempel: Två lösningar i labbet', steg:[
    'Lösning 1 har pH 9 och lösning 2 har pH 12. Vilken är mest basisk, och hur mycket?',
    'Båda ligger över 7, så båda är basiska.',
    'Lösning 2 ligger längst från 7. Den är mest basisk.',
    'Från 9 till 12 är det tre steg: 10 · 10 · 10 = 1 000. Lösning 2 är 1 000 gånger mer basisk.'] },
  ord:{
    'syra':'Ett ämne som gör en vattenlösning sur, till exempel citronsyra.',
    'bas':'Ett ämne som gör en vattenlösning basisk, till exempel bikarbonat.',
    'ph-värde':'Ett tal som visar hur sur eller basisk en lösning är.',
    'neutralt':'Varken surt eller basiskt. pH är 7.',
    'lösning':'En vätska där ett ämne har löst sig, till exempel salt i vatten.',
    'koncentration':'Hur mycket av ett ämne som finns i en viss mängd lösning.',
    'späda':'Att blanda med vatten så att koncentrationen blir lägre.',
    'neutralisation':'När en syra och en bas tar ut varandra.',
    'frätande':'Kan skada hud, ögon och material.',
    'indikator':'Något som byter färg och visar om en lösning är sur eller basisk.',
    'stark syra':'En syra som gör vatten mycket surt redan i liten mängd.',
    'försurad':'Har blivit surare än den var från början, till exempel av surt regn.'
  },
  antal:8,
  spar:{ 1:C1, 2:C2, 3:C3 },
  skriv:{
    uppgift:'En klasskamrat säger: ”Sura ämnen är farliga, men basiska ämnen är ofarliga.”\n\nSkriv 6–8 meningar till klasskamraten. Förklara vad pH-skalan visar och varför påståendet inte stämmer. Ge exempel från båda sidor av skalan.',
    checklista:['Jag har förklarat vad som är surt, neutralt och basiskt på pH-skalan.','Jag har med ett exempel på något surt och ett på något basiskt.','Jag har förklarat var på skalan de frätande ämnena finns.','Jag har skrivit 6–8 meningar.'],
    exempel:'Det är inte så enkelt. Titta på pH-skalan: …',
    modell:{
      1:'Det stämmer inte riktigt. pH under 7 är surt, 7 är neutralt och över 7 är basiskt. Apelsinjuice är sur, men den går bra att dricka. Medel för stopp i avloppet är basiska. De kan skada huden. Ämnen långt från 7 är frätande. Det gäller både sura och basiska ämnen.',
      2:'pH-skalan visar hur sur eller basisk en lösning är. Under 7 är den sur, vid 7 neutral och över 7 basisk. Tomatjuice har pH ungefär 4 och är sur, men den är inte frätande. Blöt betong har pH ungefär 13 och är starkt basisk. Den kan skada huden, så man behöver handskar. Det som avgör är alltså hur långt från 7 ämnet ligger, inte vilken sida det ligger på. Därför är ditt påstående fel åt båda hållen.',
      3:'Påståendet blandar ihop två saker: vilken sida om 7 något ligger på och hur långt från 7 det ligger. pH under 7 är surt, 7 är neutralt och över 7 är basiskt. Varje steg på skalan är tio gånger, så skillnaderna blir snabbt stora. Mjölk med pH ungefär 6,6 är knappt sur alls, medan saltsyra med pH 1 är mer än hundra tusen gånger surare och frätande. Likadant är det på andra sidan: havsvatten är svagt basiskt, men avloppsrensare med pH 14 fräter. Koncentrationen spelar också roll, för en utspädd lösning ligger närmare 7. Därför säger ordet surt eller basiskt inte ensamt om något är farligt. Man behöver veta pH och läsa etiketten.'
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

/* SALEN: en plan över NO-salen. ETIKETT: texten på en förenklad etikett */
const SALEN = { figure:`<svg viewBox="0 0 300 206" role="img" aria-label="En plan över en NO-sal. Dragskåpet är uppe till vänster och ögonduschen är uppe till höger. Tre bänkar står i en rad: bänk 1 till vänster, bänk 2 i mitten och bänk 3 till höger. Brandfilten hänger nere till vänster och dörren är nere till höger."><rect x="2" y="2" width="296" height="202" fill="none" stroke="currentColor" stroke-width="3"/><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="92" height="32"/><rect x="198" y="4" width="98" height="32"/><rect x="4" y="170" width="82" height="32"/><rect x="238" y="170" width="58" height="32"/></g><g style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"><rect x="16" y="76" width="76" height="52" rx="4"/><rect x="112" y="76" width="76" height="52" rx="4"/><rect x="208" y="76" width="76" height="52" rx="4"/></g><g text-anchor="middle"><text x="50" y="25">dragskåp</text><text x="247" y="25">ögondusch</text><text x="45" y="191">brandfilt</text><text x="267" y="191">dörr</text><text x="54" y="107">bänk 1</text><text x="150" y="107">bänk 2</text><text x="246" y="107">bänk 3</text></g></svg>` };
const TILLBUD = TEXT('Flaskan vid kanten', 'Klassen skulle undersöka en sur lösning. Läraren hade spätt den i förväg, så att den var svag. Alla hade skyddsglasögon. Fyra grupper arbetade vid var sin bänk, och på varje bänk fanns en flaska och några bägare.', 'Noah sträckte sig efter ett papper och stötte till flaskan med armbågen. Den stod längst ut på bänken. Flaskan välte, och lösningen rann ut över Noahs ärm.', '”Jag har spillt!” ropade Noah direkt. Läraren kom, och Noah höll armen under rinnande vatten länge. Under tiden höll läraren de andra borta från spillet och torkade sedan upp det. Noah fick låna en ren tröja. Huden såg ut som vanligt.', 'Efter lektionen skrev läraren upp vad som hade hänt. Nästa gång stod alla flaskor i en låg balja mitt på bänken.');

/* ---------- Säker i labbet (kemi-ak7-saker-i-labbet) ---------- */
const S1 = [
  V('En grupp ska värma vatten över en gasbrännare. Hiba har långt, utsläppt hår. Vad minskar risken att håret tar eld?', 'Att sätta upp håret',
    [['Att ta på skyddsglasögon','De behövs också. Men vad skyddar de, ögonen eller håret?'],['Att stå nära ögonduschen','När används ögonduschen? Hjälper den mot eld?']],
    ['Hur kan håret komma nära lågan?','Ett skydd ska passa risken. Vilken risk handlar det om här?'],
    'Uppsatt hår hänger inte ner i lågan. Skyddsglasögon behövs också, men de skyddar mot stänk i ögonen.'),
  V('Så här står det på en flaska. Vilket är signalordet?', 'Varning',
    [['Utropstecken','Det beskriver bilden på flaskan. Vilket är signalordet, som skrivs med bokstäver?'],['Väteperoxid','Det är namnet på ämnet. Vilket ord visar hur allvarlig faran är?']],
    ['Vad berättar ett signalord?','Det finns bara två signalord. Vilket av dem står på flaskan?'],
    'Signalordet är Varning. Det finns ett till, Fara, som används när faran är allvarligare. Utropstecknet är farosymbolen.',
    TEXT('Etikett', 'Väteperoxid, 6 % i vatten', 'Farosymbol: ett utropstecken i en röd romb', 'Varning', 'Orsakar allvarlig ögonirritation. Använd skyddsglasögon.')),
  V('Omar får ett stänk av en svagt sur lösning i ögat. Vad ska hända först?', 'Ögat sköljs direkt, och läraren ropas dit.',
    [['Omar torkar ögat och ser om det går över.','Vad gör ämnet i ögat under tiden?'],['Någon letar upp etiketten och läser den.','Den behövs snart. Men vad kan inte vänta?']],
    ['Vad är det som får bort ämnet från ögat?','Varje sekund räknas när något har hamnat i ögat.'],
    'Vattnet tar bort ämnet, och det är bråttom. Omar håller isär ögonlocken och sköljer med mycket vatten, helst ljummet, i minst 15 minuter. Läraren hjälper till och tar reda på vad ämnet är. Är det frätande eller okänt ringer läraren 112 direkt, medan Omar fortsätter att skölja.'),
  O('En klass ska göra en laboration. Ordna det som behöver hända.', ['De bestämmer vilka skydd som behövs.','De börjar laborera.','De läser etiketterna på flaskorna.','De funderar på vad som kan hända.'], 'CDAB',
    ['Vad behöver man veta om ämnena innan man kan bedöma riskerna?','Ett skydd ska passa en risk. Vad måste man då hitta först?'],
    'Först tar de reda på vilka ämnen det är (C). Sedan tänker de på vad som kan hända (D) och väljer skydd (A). Därefter laborerar de (B).', 'Går det att välja skydd innan man vet vad som kan hända?'),
  V('Läraren ska visa ett försök där det bildas en gas som är skadlig att andas in. Var ska försöket göras?', 'I dragskåpet',
    [['Vid ögonduschen','Ögonduschen sköljer ögon. Vad hjälper mot gas i luften?'],['Vid ett bord nära dörren','Vart tar gasen vägen då? Finns det något som suger bort den?']],
    ['Vad i salen kan ta bort gas från luften?','Det är ett skåp med fläkt och en lucka av glas.'],
    'Dragskåpet har en fläkt som suger bort gasen, så att ingen andas in den.'),
  N('En grupp har skrivit en lista. Hur många av raderna är skydd och inte risker?', 3,
    [[2,'Du är nära. Är mindre mängd ett skydd?'],[4,'En av dem du räknat är något som kan gå fel. Vilken?'],[6,'Några av raderna är sådant som kan hända. Vilka?']],
    ['Vad är skillnaden mellan en risk och ett skydd?','Fråga vid varje rad: Är det något som kan gå fel, eller något man gör för att det inte ska gå fel?'],
    'Skyddsglasögon, en mindre mängd och uppsatt hår är skydd. Stänk, trasigt glas och en flaska som välter är risker.',
    RADER('Lösningen stänker','Skyddsglasögon','En mindre mängd av ämnet','Ett glas går sönder','Uppsatt hår','En flaska välter')),
  V('Ett provrör faller i golvet och går i bitar. Det var lite vätska i det. Vad gör Liam?', 'Håller avstånd och säger till läraren',
    [['Plockar upp de största bitarna med händerna','Vad kan glas göra med fingrarna? Och vad var det för vätska?'],['Fortsätter och städar när lektionen är slut','Vad kan hända om någon går där under tiden?']],
    ['Vem ska ta hand om en olycka i labbet?','Det finns två risker på golvet. Vilka?'],
    'Glaset kan skära, och vätskan kan skada huden. Läraren vet vad vätskan är och hur den ska tas om hand.'),
  T('I salen hänger en filt som kan läggas över en liten brand så att elden kvävs. Vad heter den?', 'brandfilt', ['brandfilten','en brandfilt','brand filt','brandfiltar'],
    [['filt','Du är nära. Vad heter filten som är till för just eld?'],['brandsläckare','En brandsläckare sprutar något på elden. Vad heter filten?']],
    ['Vad ska filten skydda mot?','Ordet är sammansatt av två ord. Det ena är filt.'],
    'Brandfilten stänger ute syret, så att elden slocknar. Läraren använder den. Eleverna ska veta var den finns och hålla avstånd.', 'Vad heter filten som används om något börjar brinna?'),
  V('Majas grupp är klar med sin laboration. Vid nästa bänk arbetar en grupp fortfarande. Får Maja ta av sig skyddsglasögonen?', 'Nej, det kan stänka från de andra.',
    [['Ja, den egna gruppen är klar.','Kan något hända vid bänken bredvid?'],['Ja, om Maja tittar åt ett annat håll.','Vet man i förväg när och var det stänker?']],
    ['Varifrån kan ett stänk komma?','Tänk på hela salen och inte bara på den egna bänken.'],
    'Så länge någon i salen laborerar kan något stänka. Därför har alla glasögonen på sig tills läraren säger till.')
];

const S2 = [
  V('Tabellen visar märkningen på två lösningar av samma ämne, väteperoxid. Vad visar den?', 'Högre koncentration ger större risk.',
    [['Farosymbolen beror bara på vilket ämne det är.','Det är samma ämne på båda raderna. Är symbolen densamma?'],['Varning är allvarligare än Fara.','Vilken lösning innehåller mest väteperoxid? Vilket signalord har den?']],
    ['Vad är lika och vad är olika på de två raderna?','Jämför hur mycket ämne som finns i lösningen med vad symbolen betyder.'],
    'Lösningen på 10 % har symbolen frätande och signalordet Fara. Den på 6 % har utropstecknet och Varning. Samma ämne är farligare när det finns mer av det i lösningen.',
    TABELL('Väteperoxid i vatten', ['Halt','Symbol','Signalord'], [['6 %','utropstecken','Varning'],['10 %','frätande','Fara']])),
  V('En grupp har skrivit en riskbedömning. På vilken rad passar inte skyddet till risken?', 'Den heta plattan',
    [['Stänk i ögonen','Vad skyddar glasögonen?'],['Skadlig gas','Vad gör ett dragskåp med luften?'],['Flaskan välter','Kan någon stöta till en flaska som står långt från kanten?']],
    ['Vad är det som kan ta skada på varje rad?','Fråga vid varje rad: Skulle risken bli mindre med det här skyddet?'],
    'Skyddsglasögon hindrar inte att någon bränner handen. Bättre är en skylt där det står att plattan är het, och att låta den svalna.',
    TABELL('Gruppens riskbedömning', ['Risk','Skydd'], [['stänk i ögonen','skyddsglasögon'],['skadlig gas','dragskåp'],['den heta plattan','skyddsglasögon'],['flaskan välter','ställ den mitt på bänken']])),
  V('En grupp ska använda en lösning som irriterar ögonen. De andra grupperna arbetar bara med saltvatten. Vilken plats passar bäst för gruppen?', 'Bänk 3',
    [['Bänk 1','Vad ligger nära bänk 1? Är det vad gruppen behöver vid ett stänk?'],['Bänk 2','Den är närmare än bänk 1. Finns det en bänk som är ännu närmare det som behövs?']],
    ['Vad kan hända med just den lösningen?','Leta upp den utrustning som behövs om det händer. Vilken bänk är närmast?'],
    'Den allvarligaste risken är stänk i ögat. Bänk 3 är närmast ögonduschen, så sköljningen kan börja snabbt.', SALEN),
  V('En skål av glas har stått på en värmeplatta. Hett glas ser likadant ut som kallt. Vilken åtgärd minskar risken för brännskador mest?', 'Sätta en skylt med ”Het” och vänta',
    [['Känna efter snabbt med ett finger','Vad händer med fingret om glaset är hett?'],['Vänta tills glaset har bytt färg','Vad säger texten om hur hett glas ser ut?']],
    ['Hur ska någon som inte såg försöket veta att skålen är het?','Åtgärden ska fungera utan att någon rör vid glaset.'],
    'Det går inte att se att glaset är hett. Med en skylt vet alla det, och när skålen har fått svalna är risken borta.'),
  O('Någon har fått ett frätande ämne i ögat. Ordna det som händer.', ['Läraren ringer 112 och begär Giftinformation medan sköljningen fortsätter.','Ögat sköljs direkt, och någon ropar på läraren.','Läraren och eleven följer råden de får.','Giftinformation frågar vad ämnet heter och ger råd.'], 'BADC',
    ['Vad kan inte vänta ens en minut?','Råden kan komma först när någon har ringt.'],
    'Sköljningen börjar direkt (B). Läraren ringer under tiden (A). Giftinformation ger råd (D), och råden följs (C).', 'Vad är viktigast de första sekunderna? Vem ringer sedan?'),
  V('Två grupper har ställt var sin bägare på samma bänk. Vätskorna är genomskinliga, och ingen bägare har en lapp. Vilken risk är störst?', 'Någon tar fel bägare.',
    [['Vätskorna avdunstar snabbare än de brukar.','Påverkar en lapp hur snabbt något avdunstar?'],['Bägarna går sönder av att stå tätt.','Skulle en lapp hindra det? Vad är det som saknas här?']],
    ['Vad skulle en lapp på bägaren ha berättat?','Kan man se vad en genomskinlig vätska är?'],
    'Utan lapp vet ingen vad som är vad. Då kan någon använda eller hälla ihop fel vätskor. Därför märks alla kärl.'),
  V('En lärare har fått några droppar av en svag lösning på handen och har sköljt länge. Inget gör ont, men läraren vill fråga om det räcker. Vart passar det att ringa?', 'Till Giftinformationscentralen, 010-456 67 00',
    [['Till larmnumret, 112','När ska man använda 112? Är det bråttom här?'],['Till polisen, 114 14','Handlar frågan om något som polisen kan svara på?']],
    ['Är det akut eller inte?','Det finns ett nummer för akut fara och ett för frågor om kemikalier som kan vänta en stund. Vem kan mest om ämnen som skadar kroppen?'],
    'När det inte är akut kan man ringa Giftinformationscentralen på 010-456 67 00. Vid akut fara ringer man 112 och begär Giftinformation.'),
  N('En klass har 8 grupper. Först skulle varje grupp få 25 ml syra, men läraren ändrar till 5 ml. Hur många milliliter mindre syra finns det nu i salen?', 160,
    [[20,'Så mycket mindre får en grupp. Hur många grupper är det?'],[40,'Så mycket syra finns det nu. Hur mycket mindre är det än förut?'],[200,'Så mycket skulle det ha varit från början. Hur mycket är det nu?'],[240,'Har mängden ökat eller minskat för varje grupp?']],
    ['Hur mycket mindre får varje grupp?','Räkna ut skillnaden för en grupp. Hur många grupper gäller den?'],
    '25 − 5 = 20 ml mindre per grupp. 8 · 20 = 160 ml. Med mindre mängd blir det mindre att spilla, och risken blir lägre.'),
  T('På etiketter för farliga kemikalier finns två olika signalord. Vilket av dem används när faran är allvarligast?', 'Fara', ['faran','ordet fara'],
    [['varning','Varning är det ena signalordet. Vilket är det andra?'],['giftig','Det beskriver vad ämnet kan göra. Vilka är de två signalorden?'],['frätande','Det är betydelsen av en farosymbol. Vilka är de två signalorden?'],['farlig','Du är nära. Hur står det på etiketten?']],
    ['Vilka två signalord finns?','Det ena är Varning. Det andra har färre bokstäver.'],
    'Signalorden är Varning och Fara. Fara betyder att risken är allvarligare.', 'Vilka är de två signalorden? Vilket av dem är starkast?')
];

const S3 = [
  V('En klass har bedömt tre risker före en laboration. Vilken risk är viktigast att göra något åt först?', 'Stänk av syra i ögat',
    [['Vatten spills på bänken','Det händer ofta. Men hur illa blir det?'],['En penna rullar ner på golvet','Hur illa blir det om det händer?']],
    ['Räcker det att veta hur ofta något händer?','Väg ihop de två kolumnerna för varje rad.'],
    'Ett stänk i ögat händer inte så ofta, men det kan ge en allvarlig skada. En riskbedömning väger ihop hur troligt och hur allvarligt det är.',
    TABELL('Tre risker', ['Risk','Troligt?','Allvarligt?'], [['vatten spills på bänken','mycket','lite'],['stänk av syra i ögat','ganska','mycket'],['en penna rullar ner på golvet','ganska','lite']])),
  V('Elias säger: ”Vi gjorde ett liknande försök förra veckan och inget hände. Då behövs ingen ny riskbedömning.” Vad har Elias missat?', 'Ämnen eller mängder kan vara andra nu.',
    [['En riskbedömning måste göras samma dag.','Är det dagen som spelar roll? Vad kan skilja mellan försöken?'],['Riskbedömningar görs bara för farliga försök.','Hur vet man att ett försök är ofarligt innan man har bedömt det?']],
    ['Vad betyder ”liknande”? Är det samma sak som ”likadant”?','Att inget hände en gång visar inte att inget kan hända. Vad kan skilja mellan försöken?'],
    'En riskbedömning gäller ett visst försök, med vissa ämnen, mängder, elever och utrustning. Ändras något av det kan riskerna vara andra.'),
  V('En grupp ska värma vatten till 40 °C. Först var tanken att använda en öppen låga. Vilken ändring tar bort risken att något börjar brinna?', 'Att ta varmt vatten ur kranen',
    [['Att ha brandfilten nära bänken','Den hjälper om det brinner. Men kan det fortfarande börja brinna?'],['Att sätta upp långt hår','Det minskar risken. Men finns lågan kvar?']],
    ['Vad är det som gör att något kan börja brinna?','Skilj på att ta bort en fara och att skydda sig mot den.'],
    'Med varmt kranvatten behövs ingen låga alls, och då försvinner risken. De andra åtgärderna är bra, men lågan finns kvar.'),
  V('Före en laboration byter läraren till en svagare lösning. Eleverna ska ändå ha skyddsglasögon. Hiba tycker att det är onödigt att göra båda sakerna. Vilket svar är bäst?', 'Även en svag lösning kan skada ögat.',
    [['Glasögon behövs bara om lösningen luktar starkt.','Går det att lukta sig till om något skadar ögat? Vad är det glasögonen stoppar?'],['En svag lösning stänker mer än en stark.','Beror stänket på koncentrationen? Vad ändras när lösningen blir svagare?']],
    ['Vad gör den svagare lösningen, och vad gör glasögonen?','Tänk på vad som händer om det stänker trots allt.'],
    'Den svagare lösningen gör skadan mindre om något händer. Glasögonen hindrar stänket från att nå ögat. Ögat är känsligt, så båda skydden behövs.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Vilka två signalord finns, och vilket är starkast?'],['Mening 2','Vad händer med risken när en lösning späds?'],['Mening 4','När har man nytta av att veta vad som kan hända, före eller efter?']],
    ['Finns det något skydd som hjälper i alla lägen?','Fråga vid varje mening: Kan det finnas ett undantag?'],
    'Skyddsglasögon minskar risken mycket, men något kan ändå gå fel. Därför ska alla veta var ögonduschen finns.',
    RADER('Signalordet Fara används för allvarligare faror än Varning.','En utspädd lösning kan ha en annan märkning än en koncentrerad.','Den som har skyddsglasögon behöver inte veta var ögonduschen finns.','Riskbedömningen görs innan laborationen börjar.')),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med det man kan se.', ['Därför har alla skyddsglasögon, och flaskan står nära ögonduschen.','På flaskan finns symbolen frätande.','Det allvarligaste som kan hända är då ett stänk i ögat.','Den betyder att ämnet kan skada hud och ögon.'], 'BDCA',
    ['Vad syftar ”Den” på?','Gå från det man ser, till vad det betyder, till vad som kan hända, till vad man gör.'],
    'Symbolen syns på flaskan (B). Den har en betydelse (D). Då vet man vad det värsta är (C) och kan välja skydd (A).', 'Vilken mening är ett beslut? Vad måste man veta innan man kan fatta det?'),
  N('En klass ger varje risk två tal från 1 till 3 och gångrar dem till ett riskvärde. Sedan byter läraren till en svagare lösning, och allvaret för stänk ändras från 3 till 1. Vilket är nu det högsta riskvärdet i tabellen?', 4,
    [[6,'Så var det för stänk före bytet. Vilket tal har ändrats?'],[3,'Räkna alla tre raderna. Finns det en rad med högre värde?'],[2,'Det är det nya värdet för stänk. Hur stora är de andra riskerna nu?'],[5,'Ska talen läggas ihop eller gångras?']],
    ['Vilken rad ändras när lösningen byts?','Räkna ut ett nytt riskvärde för stänk. Jämför sedan med de andra raderna.'],
    'Stänk: 2 · 1 = 2. Trasigt glas: 2 · 2 = 4. Spill på bänken: 3 · 1 = 3. Nu är trasigt glas störst med 4. Före bytet hade stänk 2 · 3 = 6.',
    TABELL('Före bytet', ['Risk','Troligt','Allvar'], [['stänk i ögat','2','3'],['glas går sönder','2','2'],['spill på bänken','3','1']])),
  V('I texten görs flera saker som är bra. Vilken av dem minskar risken att samma olycka händer igen?', 'Flaskorna ställs i en balja mitt på bänken.',
    [['Noah ropar på läraren direkt.','Det hjälpte efteråt. Men hindrar det att en flaska välter?'],['Noah håller armen under vatten länge.','Det gjorde skadan mindre. Men hindrar det att en flaska välter?']],
    ['Vad var orsaken till att flaskan välte?','Skilj på det som hjälper när olyckan har hänt och det som förebygger nästa.'],
    'Flaskan stod vid kanten, och där är den i vägen för armar. Mitt på bänken välter den inte lika ofta, och baljan samlar upp spill. Att ropa och skölja är viktigt, men det hjälper när något redan har hänt.', TILLBUD),
  V('Ingen blev skadad. Varför skrev läraren ändå upp vad som hände?', 'Skolan kan se vad som behöver ändras.',
    [['Noah ska få en varning för slarv.','Vad ändrades till nästa lektion? Handlade det om Noah eller om flaskorna?'],['Klassen ska minnas vad den lärde sig om syror.','Handlar anteckningen om syror eller om en olycka? Vad ändrades till nästa lektion?']],
    ['Vad gjorde klassen annorlunda nästa gång?','Tänk på andra klasser som ska använda samma sal och samma flaskor.'],
    'En händelse som nästan blev en skada visar var riskerna finns. När den skrivs upp kan skolan ändra något, så att det inte händer igen. Syftet är inte att hitta någon att skylla på.', TILLBUD)
];

omrade({ arskurs:'7', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak7-saker-i-labbet', spar:1, uppgift:S1[2] },
    { del:'kemi-ak7-saker-i-labbet', spar:1, uppgift:S1[4] },
    { del:'kemi-ak7-saker-i-labbet', spar:2, uppgift:S2[0] },
    { del:'kemi-ak7-saker-i-labbet', spar:2, uppgift:S2[1] },
    { del:'kemi-ak7-saker-i-labbet', spar:3, uppgift:S3[0] },
    { del:'kemi-ak7-saker-i-labbet', spar:3, uppgift:S3[2] }
  ],
  delar:{
'kemi-ak7-saker-i-labbet': {
  titel:'Säker i labbet',
  forklaring:[
    'Före en [[laboration]] görs en [[riskbedömning]]. Den svarar på tre frågor: Vad kan hända? Hur allvarligt är det? Hur skyddar vi oss? Läraren ansvarar för den och skriver ner den. Klassen kan vara med och tänka.',
    '[[Etiketten|etikett]] visar en [[farosymbol]] och ofta ett [[signalord]]: Varning eller Fara. Fara är allvarligast. Risken beror också på mängden och på [[koncentrationen|koncentration]]. En mindre mängd och en svagare lösning ger lägre risk.',
    'Bäst är att ta bort en risk. Går det inte väljer man skydd som passar: [[skyddsglasögon]] mot stänk, uppsatt hår vid eld, [[dragskåp]] mot skadlig gas. Märk alla kärl. Ät och drick aldrig i labbet.',
    'Händer något: säg till läraren direkt. Den som får ett stänk i ögat ropar på läraren, håller isär ögonlocken och sköljer genast med mycket vatten, helst ljummet, i [[ögonduschen|ögondusch]] i minst 15 minuter. Är ämnet frätande eller okänt ringer läraren 112 så snart det går och begär Giftinformation, medan sköljningen fortsätter. Är det inte akut kan en vuxen ringa Giftinformationscentralen, 010-456 67 00.'
  ],
  exempel:{ titel:'Exempel: En risk i taget', steg:[
    'En klass ska lösa färgat salt i vatten i höga, smala glas.',
    'Vad kan hända? Ett högt glas välter när någon sträcker sig över bänken.',
    'Hur allvarligt är det? Ämnet är ofarligt, men glaset kan gå sönder och skära någon.',
    'Hur skyddar vi oss? Klassen byter till låga bägare av plast. Då är risken för glasbitar borta.',
    'Om något ändå spills säger gruppen till läraren och torkar upp.'] },
  ord:{
    'laboration':'Ett planerat försök i NO-salen.',
    'riskbedömning':'Man skriver ner vad som kan hända, hur allvarligt det är och hur man skyddar sig.',
    'risk':'Något som kan hända och som kan skada någon.',
    'etikett':'Texten och bilderna på en förpackning.',
    'farosymbol':'En svart bild i en röd romb som visar hur ett ämne kan vara farligt.',
    'signalord':'Ordet Varning eller Fara på en etikett.',
    'koncentration':'Hur mycket av ett ämne som finns i en viss mängd lösning.',
    'skyddsglasögon':'Glasögon som skyddar ögonen mot stänk.',
    'ögondusch':'En kran eller flaska som sköljer ögonen vid stänk.',
    'dragskåp':'Ett skåp med fläkt som suger bort gaser.',
    'brandfilt':'En filt som kväver en liten brand.',
    'frätande':'Kan skada hud, ögon och material.',
    'späda':'Att blanda med vatten så att lösningen blir svagare.',
    'giftinformationscentralen':'Ger råd om ämnen som kan vara farliga för kroppen. Vid akuta fall svarar de dygnet runt.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    uppgift:'En klass ska undersöka hur snabbt socker löser sig i varmt vatten. Läraren häller upp vatten från en vattenkokare i bägare av glas. Varje grupp rör ner socker och tar tid.\n\nSkriv en riskbedömning på 6–8 meningar. Välj minst två risker. Berätta för varje risk hur allvarlig den är och vilket skydd som passar.',
    checklista:['Jag har med minst två risker och har skrivit hur allvarliga de är.','Jag har ett skydd som passar varje risk.','Jag har skrivit vad gruppen gör om något händer.','Jag har skrivit 6–8 meningar.'],
    exempel:'En risk är att någon välter bägaren med varmt vatten. Det är …',
    modell:{
      1:'En risk är att det varma vattnet rinner ut på någon. Det är ganska allvarligt, för man kan bränna sig. Därför står bägaren mitt på bänken. En annan risk är att bägaren går sönder. Då kan man skära sig, och det är också ganska allvarligt. Därför rör vi försiktigt och bär inte omkring på bägaren. Om något händer säger vi till läraren direkt.',
      2:'Den allvarligaste risken är att någon får hett vatten på sig, för det kan ge en brännskada. Läraren kan minska risken genom att låta vattnet svalna till ungefär 50 grader innan grupperna får det. Bägaren ska stå mitt på bänken så att ingen stöter till den. En annan risk är att glaset går sönder och att någon skär sig. Det är inte lika troligt, men det kan ändå ge ett djupt sår. Därför rör vi försiktigt med en sked av plast och bär inte omkring på bägaren. Händer något av detta säger vi till läraren direkt, och ingen plockar upp glasbitar med händerna.',
      3:'Sockret är ofarligt, så riskerna i det här försöket kommer från värmen och glaset. Hett vatten är den allvarligaste risken, eftersom en brännskada kan uppstå på några sekunder. Den risken går nästan att ta bort: försöket fungerar också med varmt vatten ur kranen. Glas som går sönder är mindre troligt, men det kan ge skärsår. Med bägare av plast försvinner även den risken. Går det inte att byta ut glaset står bägarna mitt på bänken, och ingen bär omkring på dem. Om någon ändå bränner sig ropar gruppen på läraren direkt, så att huden kan kylas med svalt vatten. Jag väljer alltså först att ta bort risker och sedan att skydda mot dem som är kvar.'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
