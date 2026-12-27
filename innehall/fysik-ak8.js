/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: fysiken-i-naturen-och-samhallet === */
/* Fysik åk 8: Fysiken i naturen och samhället */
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
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const r1 = n => Math.round(n * 10) / 10;
const LIN = (x1, y1, x2, y2, mer = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="2"${mer}/>`;
/* Kretsschema. ledningar: [x1, y1, x2, y2, [[sort, avstånd från början, text, textens dx, dy], …], streckad?]. Ledningen bryts vid varje del.
   Sorter: + batteri med långa strecket (plus) först, - batteri med långa strecket sist, L lampa, R motstånd, M mätare eller plats (texten står i cirkeln). prickar: [x, y] där ledningar möts. */
const KRETS = (h, text, ledningar, prickar = []) => { let s = ''; const halv = { '+':5, '-':5, L:13, R:20, M:14 };
  ledningar.forEach(([x1, y1, x2, y2, delar = [], streck]) => { const len = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / len, v = (y2 - y1) / len, d = streck ? ' stroke-dasharray="5 4"' : ''; let a = 0;
    delar.forEach(([t, p, n, dx = 0, dy = 0]) => { const cx = x1 + u * p, cy = y1 + v * p, k = halv[t]; s += LIN(x1 + u * a, y1 + v * a, cx - u * k, cy - v * k, d); a = p + k;
      if (t === '+' || t === '-') [[-5, t === '+'], [5, t === '-']].forEach(([o, lang]) => { const l = lang ? 15 : 7; s += `<line x1="${r1(cx + u * o - v * l)}" y1="${r1(cy + v * o - u * l)}" x2="${r1(cx + u * o + v * l)}" y2="${r1(cy + v * o + u * l)}" stroke="currentColor" stroke-width="${lang ? 2 : 4}"/>`; });
      if (t === 'L') s += `<circle cx="${cx}" cy="${cy}" r="13" fill="none" stroke="currentColor" stroke-width="2"/>${LIN(cx - 9.2, cy - 9.2, cx + 9.2, cy + 9.2)}${LIN(cx - 9.2, cy + 9.2, cx + 9.2, cy - 9.2)}`;
      if (t === 'R') { const b = u ? 40 : 16, hh = u ? 16 : 40; s += `<rect x="${cx - b / 2}" y="${cy - hh / 2}" width="${b}" height="${hh}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>`; }
      if (t === 'M') s += `<circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="currentColor" stroke-width="2"${d}/><text x="${cx}" y="${cy + 5}" text-anchor="middle" style="font-weight:700">${n}</text>`;
      else if (n) s += `<text x="${cx + dx}" y="${cy + dy}" text-anchor="middle">${n}</text>`; });
    s += LIN(x1 + u * a, y1 + v * a, x2, y2, d); });
  prickar.forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`; });
  return SVG(h, text, s); };
/* Ström som funktion av spänning. x och y: [max, antal steg]. linjer: [[namn, volt, ampere], …] från origo. */
const UI = (x, y, linjer) => { const x0 = 46, x1 = 270, y0 = 190, y1 = 34, X = v => r1(x0 + v / x[0] * (x1 - x0)), Y = v => r1(y0 - v / y[0] * (y0 - y1)); let s = '';
  for (let i = 0; i <= x[1]; i++) { const v = x[0] * i / x[1]; s += `<line x1="${X(v)}" y1="${y1}" x2="${X(v)}" y2="${y0}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${X(v)}" y="${y0 + 18}" text-anchor="middle">${fmt(r1(v))}</text>`; }
  for (let i = 0; i <= y[1]; i++) { const v = y[0] * i / y[1]; s += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${x0 - 6}" y="${Y(v) + 5}" text-anchor="end">${fmt(r1(v))}</text>`; }
  s += `<text x="4" y="16">Ström (A)</text><text x="${x1}" y="${y0 + 36}" text-anchor="end">Spänning (V)</text>`;
  linjer.forEach(([n, a, b]) => { s += `<line x1="${x0}" y1="${y0}" x2="${X(a)}" y2="${Y(b)}" stroke="currentColor" stroke-width="3"/><text x="${X(a) + 6}" y="${Y(b) + 5}" style="font-weight:700">${n}</text>`; });
  return SVG(232, `Diagram med spänning i volt på den vågräta axeln och ström i ampere på den lodräta. ${linjer.map(([n, a, b]) => `Linje${n ? ' ' + n : 'n'} är rak och går från 0 volt och 0 ampere till ${fmt(a)} volt och ${fmt(b)} ampere`).join('. ')}.`, s); };
/* Vågor som börjar med en topp vid 0. vagor: [[namn, amplitud i rutor, våglängd i m], …]. En ruta är 16 bildpunkter hög. */
const VAG = (max, steg, vagor, text) => { const x0 = 34, b = 250, X = v => r1(x0 + v / max * b), H = 2 * 16 * Math.max(...vagor.map(v => v[1])) + 16; let s = '', y = 8;
  vagor.forEach(([n, a, l]) => { const m = y + H / 2, k = Math.floor(H / 32); for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="${m - k * 16}" x2="${X(v)}" y2="${m + k * 16}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/>`;
    for (let j = -k; j <= k; j++) s += `<line x1="${x0}" y1="${m + j * 16}" x2="${x0 + b}" y2="${m + j * 16}" stroke="currentColor" stroke-width="${j ? 0.6 : 1.4}"${j ? ' stroke-dasharray="3 3"' : ''}/>`;
    const p = []; for (let i = 0; i <= 200; i++) { const v = max * i / 200; p.push(`${X(v)},${r1(m - a * 16 * Math.cos(2 * Math.PI * v / l))}`); }
    s += `<polyline points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5"/>` + (n ? `<text x="6" y="${m + 5}" style="font-weight:700">${n}</text>` : ''); y += H + 6; });
  for (let v = 0; v <= max; v += steg) s += `<text x="${X(v)}" y="${y + 10}" text-anchor="middle">${fmt(v)}</text>`;
  s += `<text x="${x0 + b}" y="${y + 28}" text-anchor="end">Sträcka (m)</text>`;
  return SVG(y + 34, text, s); };
/* Stråle mot en yta. inn: [vinkel mot normalen, 'upp'|'ner' (sidan den kommer från)]. ut: [[namn, vinkel, 'upp'|'ner'], …]. Strålen kommer från vänster och går åt höger. */
const STRALE = (sort, inn, ut, text, mer = '') => { const cx = 150, cy = sort === 'spegel' ? 128 : 112, L = 98, P = (v, upp, sida, l = L) => [cx + sida * l * Math.sin(v * Math.PI / 180), cy + (upp === 'upp' ? -1 : 1) * l * Math.cos(v * Math.PI / 180)];
  const spets = (xa, ya, xb, yb) => { const d = Math.hypot(xb - xa, yb - ya), u = (xb - xa) / d, v = (yb - ya) / d; return `<polygon points="${r1(xb)},${r1(yb)} ${r1(xb - u * 10 - v * 5)},${r1(yb - v * 10 + u * 5)} ${r1(xb - u * 10 + v * 5)},${r1(yb - v * 10 - u * 5)}" fill="currentColor"/>`; };
  let s = sort === 'spegel' ? `<rect x="20" y="${cy}" width="260" height="9" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><text x="20" y="${cy + 26}">spegel</text>`
    : `<rect x="20" y="${cy}" width="260" height="104" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>${LIN(20, cy, 280, cy)}<text x="22" y="${cy - 8}">luft</text><text x="22" y="${cy + 20}">vatten</text>`;
  s += LIN(cx, cy - 104, cx, sort === 'spegel' ? cy : cy + 104, ' stroke-dasharray="6 5"') + `<text x="${cx - 6}" y="16" text-anchor="end">normal</text>`;
  const [ax, ay] = P(inn[0], inn[1], -1), [mx, my] = P(inn[0], inn[1], -1, L * 0.45); s += LIN(ax, ay, cx, cy, ' style="stroke-width:3"') + spets(ax, ay, mx, my);
  ut.forEach(([n, v, sida]) => { const [ex, ey] = P(v, sida, 1), [tx, ty] = P(v, sida, 1, L + 13); s += LIN(cx, cy, cx + (ex - cx) * 0.92, cy + (ey - cy) * 0.92) + spets(cx, cy, ex, ey) + `<text x="${r1(tx)}" y="${r1(ty + 5)}" text-anchor="middle" style="font-weight:700">${n}</text>`; });
  return SVG(sort === 'spegel' ? 160 : 224, text, s + mer); };

/* ---------- Del 1: Ström, spänning och resistans ---------- */
const S1 = [
  V('Kretsschemat visar en krets. Vilka delar sitter i den?', 'Batteri, lampa och motstånd',
    [['Batteri, lampa och amperemeter','En mätare ritas som en cirkel med en bokstav i. Finns det någon sådan här?'],['Batteri och två motstånd','Titta på cirkeln med kryss. Vilken del har den symbolen?']],
    ['Hur många olika symboler finns det längs ledningen?','Jämför varje symbol med beskrivningarna i förklaringen, en i taget.'],
    'Det långa och det korta strecket är batteriet. Cirkeln med kryss är lampan. Rektangeln är motståndet.',
    KRETS(150, 'Kretsschema med en sluten ledning. Överst sitter ett långt och ett kort streck. Till höger sitter en cirkel med ett kryss. Nederst sitter en rektangel.', [[40, 30, 260, 30, [['+', 110]]], [260, 30, 260, 120, [['L', 45]]], [260, 120, 40, 120, [['R', 110]]], [40, 120, 40, 30]])),
  V('En elev kopplar in en mätare i en krets med en liten motor. Displayen visar 0,2 A. Vad har eleven mätt?', 'Strömmen genom motorn',
    [['Spänningen över motorn','Vilken enhet har spänning? Vilken bokstav står på displayen?'],['Motorns resistans','Resistans mäts i ohm. Vad betyder A?']],
    ['Vilken storhet hör ihop med enheten A?','A är förkortningen av ampere. Leta upp ordet i förklaringen.'],
    'A betyder ampere. Det är enheten för ström.'),
  N('Ett motstånd har resistansen 10 Ω. Strömmen genom det är 0,3 A. Hur stor är spänningen över motståndet i volt?', 3,
    [[30,'Kontrollera kommat. Vad blir 10 · 0,3?'],[0.03,'Du har delat strömmen med resistansen. Vilket räknesätt finns i formeln för U?'],[10.3,'Du har lagt ihop talen. Vad betyder punkten i R · I?']],
    ['Vilken formel börjar med U?','Sätt in 10 i stället för R och 0,3 i stället för I.'],
    'U = R · I = 10 Ω · 0,3 A = 3 V.'),
  V('Ett motstånd är kopplat till ett batteri på 3 V. Batteriet byts mot ett på 6 V. Motståndets resistans är densamma. Vad händer med strömmen?', 'Den blir dubbelt så stor',
    [['Den blir hälften så stor','Spänningen driver strömmen. Vad händer när det som driver blir större?'],['Den ändras inte','Resistansen är lika. Men är spänningen lika?']],
    ['Vad är det som driver strömmen i kretsen?','Välj en egen resistans, till exempel 15 Ω, och räkna ut strömmen med båda batterierna.'],
    'Spänningen är dubbelt så stor och resistansen är lika. Då blir strömmen dubbelt så stor. Med 15 Ω: 3 : 15 = 0,2 A och 6 : 15 = 0,4 A.'),
  V('En amperemeter ska visa hur stor strömmen genom motståndet är. P, Q och R är tre platser att välja mellan. Bara en används. Var ska mätaren sitta?', 'På plats P',
    [['På plats Q','Där sitter mätaren bredvid motståndet. Går samma ström genom mätaren som genom motståndet?'],['På plats R','Där hamnar mätaren direkt mellan batteriets poler. Vad händer när nästan inget bromsar strömmen?']],
    ['Vid vilken plats måste strömmen genom motståndet också gå genom mätaren?','Följ strömmen med fingret från batteriets ena pol till den andra.'],
    'Amperemetern kopplas i serie. Vid P går all ström i kretsen genom mätaren. Direkt över batteriet får en amperemeter aldrig sitta: då blir det kortslutning.',
    KRETS(206, 'Kretsschema. Batteriet sitter överst, plats P till höger och motståndet nederst, i samma slinga. Plats Q sitter på en egen streckad ledning bredvid motståndet. Plats R sitter på en egen streckad ledning bredvid batteriet.', [[40, 66, 260, 66, [['+', 110]]], [260, 66, 260, 140, [['M', 37, 'P']]], [260, 140, 40, 140, [['R', 110]]], [40, 140, 40, 66], [100, 66, 100, 24, [], 1], [100, 24, 200, 24, [['M', 50, 'R']], 1], [200, 24, 200, 66, [], 1], [100, 140, 100, 184, [], 1], [100, 184, 200, 184, [['M', 50, 'Q']], 1], [200, 184, 200, 140, [], 1]], [[100, 66], [200, 66], [100, 140], [200, 140]])),
  T('En lång och tunn metalltråd bromsar strömmen mer än en kort och tjock tråd av samma metall. Vad har den långa, tunna tråden mer av? Svara med ordet för storheten som mäts i ohm.', 'resistans', ['resistansen','resistens','elektrisk resistans','motstånd','elektriskt motstånd'],
    [['spänning','Spänning driver strömmen. Vad heter det som bromsar den?'],['ström','Strömmen är det som bromsas. Vad heter själva bromsandet?']],
    ['Vilken av de tre storheterna gör strömmen mindre?','Bokstaven i formeln är R.'],
    'Tråden har större resistans. Resistans är hur mycket något bromsar strömmen, och den mäts i ohm (Ω).', 'Leta i förklaringen efter storheten som har enheten Ω. Vad heter den?'),
  V('En lampa lyser i en krets. Något förs hela tiden från batteriet till lampan och blir till ljus och värme. Vad är det?', 'Energi',
    [['Ny ström, som lampan gör av med','Går strömmen bara till lampan, eller går den vidare runt i kretsen?'],['Resistans från batteriet','Resistansen finns i lampans tråd. Vad är det som blir till ljus och värme?']],
    ['Vad är det ljus och värme är olika former av?','Tänk på vad som tar slut i ett batteri.'],
    'Strömmen går runt i hela kretsen och förbrukas inte. Den för energi från batteriet till lampan, där energin blir ljus och värme.'),
  O('Fyra motstånd kopplas till samma sorts batteri, ett i taget. Ordna dem från störst till minst ström.', ['30 Ω','100 Ω','10 Ω','50 Ω'], 'CADB',
    ['Ger stor eller liten resistans störst ström när spänningen är lika?','Vilket av motstånden bromsar minst? Börja där.'],
    'Spänningen är lika för alla. Då ger minst resistans störst ström. Ordningen är 10, 30, 50 och 100 Ω.', 'Batteriet driver lika mycket varje gång. Vad händer med strömmen när resistansen blir större?'),
  V('Ett batteri ligger på bordet och är inte kopplat till någon krets. En voltmeter sätts mot polerna och visar 1,5 V. Vad betyder det?', 'Batteriet har spänning fast ingen lampa eller motor är inkopplad',
    [['En ström på 1,5 A går ut från batteriet hela tiden medan det ligger på bordet','V är inte enheten för ström. Finns det någon sluten krets som strömmen kan gå runt i?'],['Mätaren måste visa fel, för batteriet är inte inkopplat i någon krets','Behövs en krets för att det ska finnas något som kan driva en ström?']],
    ['Vad är skillnaden mellan det som driver strömmen och själva strömmen?','Jämför med en spänd fjäder som ännu inte har släppts.'],
    'Spänningen finns mellan polerna hela tiden. En ström som märks börjar gå först när något kopplas mellan polerna så att kretsen blir sluten.'),
];
const S2 = [
  N('Ett motstånd på 45 Ω kopplas till ett batteri på 9 V. Hur stor blir strömmen i ampere?', 0.2,
    [[5,'Du har räknat 45 : 9. Vilket av talen är spänningen, och vilket ska den delas med?'],[405,'Du har multiplicerat. Blir strömmen större när resistansen är stor?'],[2,'Kontrollera kommat. Vad blir 2 · 45?']],
    ['Vilken storhet söker du, och vilka två vet du?','Skriv om formeln så att I står ensamt: I = U : R.'],
    'I = U : R = 9 V : 45 Ω = 0,2 A. Kontroll: 45 · 0,2 = 9.'),
  N('En lampa i en ficklampa är kopplad till 6 V. En amperemeter visar 0,5 A. Hur stor är lampans resistans i ohm?', 12,
    [[3,'Du har räknat 6 · 0,5. Det ger inte resistansen. Hur ser formeln ut när R står ensamt?'],[1.2,'Kontrollera kommat. Vad blir 1,2 · 0,5?'],[5.5,'Du har subtraherat. Vilket räknesätt behövs när R ska stå ensamt?']],
    ['Vilket tal ska multipliceras med 0,5 för att det ska bli 6?','Skriv om formeln så att R står ensamt.'],
    'R = U : I = 6 V : 0,5 A = 12 Ω.'),
  V('En batterilampa har ett vridreglage. När man vrider på det ändras resistansen i kretsen. Elias vrider så att resistansen ökar. Vad händer?', 'Strömmen minskar och lampan lyser svagare',
    [['Strömmen minskar och batteriets spänning ökar','Batteriet är detsamma. Varför skulle det driva mer nu?'],['Strömmen ökar och lampan lyser starkare','Resistans bromsar. Vad händer med strömmen när den bromsas mer?']],
    ['Vilken av storheterna ändras inte när Elias vrider?','Tänk på I = U : R. Vad händer med svaret när R blir större och U är lika?'],
    'Batteriets spänning är nästan densamma. När resistansen ökar blir strömmen mindre. Då får lampan mindre energi varje sekund och lyser svagare.'),
  V('Tre motstånd har kopplats till samma batteri, ett i taget. Vilket har störst resistans?', 'Motstånd A',
    [['Motstånd B','B släpper igenom störst ström. Bromsar det mycket eller lite?'],['Motstånd C','C ligger mellan de andra två. Vilket motstånd släpper igenom ännu mindre ström?']],
    ['Vad säger en liten ström om hur mycket motståndet bromsar?','Spänningen är 6 V varje gång. Räkna U : I för varje rad om du är osäker.'],
    'Samma spänning men minst ström betyder störst resistans. A: 6 : 0,2 = 30 Ω. B: 6 : 0,6 = 10 Ω. C: 6 : 0,3 = 20 Ω.',
    TABELL('Batteriet ger 6 V', ['Motstånd','Ström (A)'], [['A','0,2'],['B','0,6'],['C','0,3']])),
  V('En grupp vill mäta strömmen genom motståndet och spänningen över det. Titta på schemat innan läraren låter dem koppla. Vad ska ändras?', 'A och V ska byta plats',
    [['Batteriet ska vändas','Då byter strömmen riktning. Hamnar mätarna rätt av det?'],['Motståndet ska tas bort','Vad ska gruppen då mäta på? Titta på hur mätarna sitter.']],
    ['Vilken mätare ska strömmen gå genom, och vilken ska jämföra två punkter?','A är amperemetern och V är voltmetern. Leta i förklaringen efter hur var och en ska kopplas.'],
    'Amperemetern ska sitta i serie, alltså i samma slinga som motståndet. Voltmetern ska sitta parallellt med motståndet. I schemat är det tvärtom.',
    KRETS(190, 'Kretsschema. Batteriet, en cirkel med bokstaven V och motståndet sitter i samma slinga. En cirkel med bokstaven A sitter på en egen ledning bredvid motståndet.', [[40, 30, 260, 30, [['+', 110]]], [260, 30, 260, 110, [['M', 40, 'V']]], [260, 110, 40, 110, [['R', 110]]], [40, 110, 40, 30], [100, 110, 100, 164], [100, 164, 200, 164, [['M', 50, 'A']]], [200, 164, 200, 110]], [[100, 110], [200, 110]])),
  T('En sladd råkar hamna direkt mellan batteriets två poler. Nästan inget bromsar strömmen, så den blir mycket stor och sladden blir het. Vad kallas det?', 'kortslutning', ['en kortslutning','kortslutningen','kortsluten','kort slutning','kortslutet','kortsluta'],
    [['resistans','Resistansen är nästan noll här. Vad kallas själva felet?'],['sluten krets','Kretsen är sluten, men det gäller också när en lampa lyser. Vad heter det när strömmen får en väg utan broms?']],
    ['Vad är speciellt med vägen som strömmen tar?','Ordet är sammansatt. Den första delen är motsatsen till lång.'],
    'Det kallas kortslutning. Resistansen är nästan noll, så strömmen blir mycket stor.', 'Leta bland ordförklaringarna efter en väg nästan utan resistans. Vad heter den?'),
  N('Diagrammet visar strömmen genom ett motstånd vid olika spänning. Hur stor är motståndets resistans i ohm?', 20,
    [[0.05,'Du har delat strömmen med spänningen. Vilken av dem ska stå först?'],[5,'Har du multiplicerat 10 och 0,5? Hur räknar man ut R?'],[2,'Kontrollera kommat. Hur stor är strömmen vid 10 V?']],
    ['Vilken punkt på linjen går att läsa av exakt på båda axlarna?','Läs av spänningen och strömmen i punkten. Använd sedan R = U : I.'],
    'Vid 10 V är strömmen 0,5 A. R = U : I = 10 : 0,5 = 20 Ω. En annan punkt ger samma svar: 4 : 0,2 = 20 Ω.', UI([10, 5], [0.5, 5], [['', 10, 0.5]])),
  O('Ett par ska ta reda på resistansen hos ett motstånd. Kretsen har ett batteri och en strömbrytare. I vilken ordning gör de stegen?', ['Läraren kontrollerar kopplingen','De räknar ut R = U : I','De ritar ett kretsschema','De sluter strömbrytaren och läser av','De kopplar efter schemat med strömbrytaren öppen'], 'CEADB',
    ['Vad behöver paret innan de vet hur delarna ska sitta?','Vilka två tal måste finnas innan de kan räkna? När får de fram dem?'],
    'Schemat visar hur delarna ska sitta. Sedan kopplar paret, och läraren kontrollerar innan någon ström går. Då kan de läsa av U och I och till sist räkna.', 'Ska kontrollen göras innan eller efter att strömmen börjar gå? Varför?'),
  N('Schemat visar tre amperemetrar och två motstånd. A1 visar 0,2 A. Hur stor är spänningen över motståndet på 20 Ω i volt?', 4,
    [[2,'Du har räknat med motståndet på 10 Ω. Vilket motstånd frågar uppgiften om?'],[6,'Du har räknat med båda motstånden. Hur mycket är resistansen i det som frågan gäller?'],[100,'Du har delat resistansen med strömmen. Vilken formel börjar med U?'],[0.01,'Du har delat strömmen med resistansen. Vilken formel börjar med U?']],
    ['Hur stor ström går genom motståndet på 20 Ω, när slingan inte har några grenar?','Strömmen kan inte försvinna på vägen. Använd den tillsammans med rätt resistans i U = R · I.'],
    'I en slinga utan grenar är strömmen densamma överallt, så alla tre mätarna visar 0,2 A. U = R · I = 20 · 0,2 = 4 V.',
    KRETS(150, 'Kretsschema med en enda slinga. Efter batteriet kommer i tur och ordning amperemeter A1, ett motstånd på 10 ohm, amperemeter A2, ett motstånd på 20 ohm och amperemeter A3.', [[40, 30, 260, 30, [['M', 40, 'A3'], ['-', 110], ['M', 180, 'A1']]], [260, 30, 260, 120, [['R', 45, '10 Ω', -28, 5]]], [260, 120, 40, 120, [['M', 110, 'A2']]], [40, 120, 40, 30, [['R', 45, '20 Ω', 28, 5]]]])),
];
const S3 = [
  N('Ett motstånd på 10 Ω och ett på 20 Ω sitter i serie. De är kopplade till ett batteri på 9 V. Hur stor är strömmen i kretsen i ampere?', 0.3,
    [[0.9,'Du har bara räknat med motståndet på 10 Ω. Bromsar det andra också?'],[0.45,'Du har bara räknat med motståndet på 20 Ω. Bromsar det andra också?'],[0.6,'Har du använt medelvärdet av motstånden? Hur mycket bromsar de tillsammans?'],[270,'Du har multiplicerat. Hur ser formeln ut när I står ensamt?']],
    ['Hur mycket bromsas strömmen sammanlagt när den måste gå genom båda motstånden?','Lägg ihop resistanserna först. Räkna sedan ut strömmen.'],
    'I serie läggs resistanserna ihop: 10 + 20 = 30 Ω. I = U : R = 9 V : 30 Ω = 0,3 A.'),
  N('En lysdiod och ett motstånd sitter i serie. Batteriet ger 9 V. Lysdioden tar 2 V, och resten hamnar över motståndet. Strömmen ska vara 0,02 A. Vilken resistans ska motståndet ha i ohm?', 350,
    [[450,'Du har räknat med hela batteriets spänning. Hur mycket finns kvar till motståndet?'],[100,'Du har räknat med lysdiodens spänning. Vilken spänning ligger över motståndet?'],[0.14,'Du har multiplicerat 7 med 0,02. Hur ser formeln ut när R står ensamt?'],[35,'Kontrollera kommat. Vad blir 35 · 0,02?']],
    ['Hur många volt ligger över motståndet?','Dra bort lysdiodens spänning först. Använd sedan R = U : I.'],
    'Över motståndet ligger 9 − 2 = 7 V. R = U : I = 7 V : 0,02 A = 350 Ω. Motståndet hindrar strömmen från att bli för stor för lysdioden.'),
  V('Diagrammet visar två motstånd, A och B. Vilken jämförelse stämmer?', 'B har fyra gånger så stor resistans som A',
    [['A har fyra gånger så stor resistans som B','A släpper igenom mest ström vid samma spänning. Bromsar A då mer eller mindre?'],['A och B har samma resistans, för båda linjerna är raka','En rak linje visar att resistansen inte ändras. Men hur stor är den för var och en?']],
    ['Hur stor är strömmen genom A och genom B vid samma spänning?','Läs av båda linjerna vid 8 V och räkna ut R för varje motstånd.'],
    'Vid 8 V är strömmen 0,8 A genom A och 0,2 A genom B. A: 8 : 0,8 = 10 Ω. B: 8 : 0,2 = 40 Ω. Den linje som lutar minst hör till störst resistans.', UI([8, 4], [0.8, 4], [['A', 8, 0.8], ['B', 8, 0.2]])),
  V('Tabellen visar mätningar på en liten glödlampa. Tråden i lampan blir varmare när strömmen ökar. Vad visar tabellen om lampans resistans?', 'Den är större när tråden är varm',
    [['Den är lika stor hela tiden','Räkna U : I för varje rad. Får du samma tal?'],['Den är mindre när tråden är varm','Strömmen ökar. Men ökar den lika många gånger som spänningen?']],
    ['Skulle strömmen vara dubbelt så stor vid 2 V som vid 1 V om resistansen inte ändrades?','Räkna ut R = U : I för första och sista raden och jämför.'],
    '1 : 0,1 = 10 Ω. 2 : 0,16 = 12,5 Ω. 4 : 0,25 = 16 Ω. Resistansen ökar alltså när tråden blir varmare. Därför blir strömmen inte fyra gånger så stor när spänningen blir det.',
    TABELL('Mätningar på en glödlampa', ['Spänning (V)','Ström (A)'], [['1','0,10'],['2','0,16'],['4','0,25']])),
  V('Alla tre lamporna i schemat lyser. En av dem kan skruvas ur så att båda de andra slocknar. Vilken?', 'Lampa 1',
    [['Lampa 2','Har strömmen någon annan väg än genom lampa 2? Följ ledningarna.'],['Lampa 3','Finns det en väg runt lampa 3?'],['Det går med vilken som helst av dem','Så är det när alla sitter efter varandra. Sitter alla tre så här?']],
    ['Genom vilken lampa måste all ström gå?','Ta bort en lampa i taget i tanken. Finns det ändå en hel väg från pol till pol?'],
    'All ström går genom lampa 1. Skruvas den ur bryts hela kretsen. Lampa 2 och 3 sitter parallellt. Om en av dem skruvas ur kan strömmen gå genom den andra.',
    KRETS(190, 'Kretsschema. Från batteriet går en ledning genom lampa 1. Sedan delar sig ledningen i två grenar. Lampa 2 sitter i den ena grenen och lampa 3 i den andra. Grenarna möts igen och går tillbaka till batteriet.', [[40, 30, 270, 30, [['-', 60], ['L', 150, '1', 0, 30]]], [270, 30, 270, 160], [270, 100, 40, 100, [['L', 115, '2', 0, 30]]], [270, 160, 40, 160, [['L', 115, '3', 24, -8]]], [40, 160, 40, 30]], [[270, 100], [40, 100]])),
  V('En krets med en lampa fungerar. Sara sätter in en voltmeter i samma slinga, i serie med lampan. Voltmetern är hel, men lampan slocknar. Varför?', 'Voltmeterns stora resistans gör strömmen mycket liten',
    [['Voltmetern tar all spänning, så batteriet laddas ur direkt','Skulle lampan lysa igen om voltmetern togs bort? Vad säger det om batteriet?'],['Voltmetern har ingen resistans, så det blir kortslutning','Vilken av de två mätarna har nästan ingen resistans? Läs om dem i förklaringen.']],
    ['Vad skiljer voltmeterns resistans från amperemeterns?','När delar sitter i serie läggs resistanserna ihop. Vad händer då med strömmen?'],
    'En voltmeter har mycket stor resistans. I serie måste all ström gå genom den, så strömmen blir nästan noll. Kopplad parallellt stör den nästan inte kretsen.'),
  O('Fyra kretsar har var sitt batteri och motstånd. Räkna ut strömmen i varje krets. Ordna från störst till minst ström.', ['9 V och 90 Ω','6 V och 15 Ω','12 V och 60 Ω','3 V och 10 Ω'], 'BDCA',
    ['Räcker det att titta på vem som har störst spänning?','Räkna I = U : R för varje krets innan du ordnar.'],
    'B: 6 : 15 = 0,4 A. D: 3 : 10 = 0,3 A. C: 12 : 60 = 0,2 A. A: 9 : 90 = 0,1 A. Störst spänning gav alltså inte störst ström.', 'Har du ordnat efter spänningen eller efter strömmen? Vad blir U : R för varje krets?'),
  V('En cykelkedja kan vara en modell av en krets. Kedjan är strömmen, pedalerna är batteriet och bakhjulet är lampan. Vad visar modellen bra?', 'Energi förs över fast kedjan inte förbrukas',
    [['Resistansen är alltid lika stor i hela kretsen','Vilken del av cykeln skulle visa det? Vad händer med kedjan när den går varv efter varv?'],['Kedjan nöts bort i hjulet, precis som ström i en lampa','Hur många länkar har kedjan efter ett varv? Hur är det med strömmen efter en lampa?']],
    ['Vad händer med kedjans länkar när de har passerat bakhjulet?','Fundera på vad som kommer till bakhjulet från benen, och vad som går tillbaka till pedalerna.'],
    'Länkarna går runt och kommer tillbaka, lika många som förut. Ändå får hjulet energi från pedalerna. På samma sätt för strömmen energi till lampan utan att förbrukas.'),
  V('Noah mäter 6 V över ett motstånd. Amperemetern visar 200 mA. Noah räknar 6 : 200 och skriver att resistansen är 0,03 Ω. Vad ska Noah ändra?', 'Skriva strömmen i ampere före divisionen',
    [['Multiplicera 6 med 200 i stället för att dela','Vad säger formeln när R står ensamt? Titta i stället på enheterna.'],['Dela 200 med 6, så att det blir ett större tal','Då delas strömmen med spänningen. Vilken enhet ska strömmen ha i Ohms lag?']],
    ['Vilka enheter gäller i U = R · I?','1 A är 1 000 mA. Hur många ampere är 200 mA?'],
    'I Ohms lag ska strömmen vara i ampere. 200 mA = 0,2 A. R = 6 : 0,2 = 30 Ω. Ett motstånd på 0,03 Ω skulle nästan inte bromsa alls.'),
];

/* ---------- Del 2: Elsäkerhet ---------- */
const E1 = [
  V('En vuxen håller i en trasig maskin och sitter fast i strömmen. Du är i närheten. Vad är det första du ska göra?', 'Bryta strömmen utan att röra personen',
    [['Dra loss personen med händerna','Vad kan hända med dig om du rör någon som har ström genom kroppen?'],['Känna efter om personen har puls','Då måste du röra huden. Går strömmen fortfarande genom personen?']],
    ['Vad måste hända innan det är säkert att röra personen?','Tänk på vad som är farligt just nu, både för personen och för dig.'],
    'Bryt strömmen först: dra ut kontakten eller stäng av huvudströmbrytaren. Ring 112 och hämta hjälp. Går det inte att bryta strömmen, rör inte personen och ring 112 direkt.'),
  V('Maja fick ström genom handen från en trasig lampa. Handen kom loss direkt, och Maja känner sig som vanligt. Vad ska Maja göra?', 'Berätta för en vuxen och kontakta vården',
    [['Vänta och se om det gör ont nästa dag','Skador inne i kroppen kan märkas senare. Vem kan avgöra om allt är som det ska?'],['Vila en stund och sedan fortsätta som vanligt','Räcker det att det känns bra på utsidan? Vad har strömmen passerat?']],
    ['Går det alltid att känna om strömmen har skadat något inne i kroppen?','Läs i förklaringen om vad som gäller när allt känns bra efteråt.'],
    'Den som har fått ström genom kroppen ska kontakta vården, också när allt känns bra. Skador kan visa sig senare. Berätta att det var el. Är man osäker kan man ringa 1177. Ring 112 om någon har svårt att andas, får kramp, är eller har varit medvetslös eller har pacemaker.'),
  V('En kaffebryggare, ett element och en brödrost går på samma säkring. Plötsligt löser säkringen ut, och allt stannar. Alla sladdar och apparater är hela. Vad har troligen hänt?', 'Strömmen i ledningarna blev för stor',
    [['Spänningen i uttagen blev för låg','Säkringen känner av ström. Vad händer med strömmen när många apparater är på?'],['Elen räckte inte till och tog slut','Det finns el i resten av huset. Vad är det säkringen håller koll på?']],
    ['Vad händer med strömmen i ledningen när allt är på samtidigt?','Varje apparat behöver sin egen ström. Alla går genom samma ledning i väggen.'],
    'Apparaternas strömmar läggs ihop i ledningen. När summan blir större än säkringen tål bryter den, så att ledningen inte blir för varm och börjar brinna.'),
  V('Sladden till en diskmaskin har en gulgrön ledare. När diskmaskinen fungerar går det ingen ström i den. Vad är den till för?', 'Att leda strömmen till jorden vid ett fel',
    [['Att ge mer ström när maskinen värmer vatten','Då skulle det gå ström i den ofta. När behövs den i stället?'],['Att hålla ihop de andra ledarna i sladden','Den är gjord av koppar. Vad är koppar bra på?']],
    ['När skulle det gå ström i den gulgröna ledaren?','Diskmaskinen har ett hölje av metall. Vad kan hända om en trasig ledning nuddar det?'],
    'Det är jordledaren. Om en trasig ledning nuddar metallhöljet går strömmen genom jordledaren i stället för genom den som rör vid maskinen. Då kan skyddet bryta strömmen.'),
  V('Efter en storm hänger en elledning ner över en gångväg. Vad ska du göra?', 'Hålla dig långt borta och ringa 112',
    [['Peta undan den med en torr gren','Hur nära ledningen kommer du då? Kan strömmen nå dig utan att du rör den?'],['Gå förbi snabbt om den inte gnistrar','Syns det på en ledning om den har ström?']],
    ['Går det att se om ledningen har ström?','Marken runt en nedfallen ledning kan också leda ström. Hur nära är det säkert att gå?'],
    'Räkna alltid med att ledningen har ström. Marken runt den kan leda ström, och strömmen kan hoppa genom luften. Håll långt avstånd, varna andra och ring 112.'),
  T('Runt koppartrådarna i en sladd sitter ett lager plast. Vad kallas ett sådant skydd som inte leder ström? Ordet börjar på ”is”.', 'isolering', ['isoleringen','isolator','isolatorn','isolerande','isolation','isolerar','en isolering','en isolator'],
    [['jordning','Jordningen leder ström vid ett fel. Vad heter lagret som inte leder?'],['säkring','Säkringen sitter i elcentralen. Vad heter plasten runt trådarna?']],
    ['Släpper plasten igenom strömmen eller stoppar den?','Samma ord används om material som håller kvar värmen i ett hus.'],
    'Plasten är isolering. Den gör att man kan hålla i sladden. Är den skadad ska sladden inte användas.', 'Leta bland ordförklaringarna efter ett material som inte leder ström. Vad heter det?'),
  N('En säkring tål 16 A. På den går en kaffebryggare som drar 4 A och en mikrovågsugn som drar 5 A. Hur många ampere till kan kopplas in innan gränsen är nådd?', 7,
    [[9,'9 A är det som redan används. Hur mycket är kvar till 16 A?'],[12,'Du har glömt mikrovågsugnen. Hur mycket drar apparaterna tillsammans?'],[11,'Du har glömt kaffebryggaren. Hur mycket drar apparaterna tillsammans?'],[25,'Du har lagt ihop allt. Vad betyder det att säkringen tål 16 A?']],
    ['Hur stor ström går redan genom säkringen?','Lägg ihop apparaternas strömmar. Jämför sedan med det säkringen tål.'],
    'Apparaterna drar 4 + 5 = 9 A. Kvar är 16 − 9 = 7 A.'),
  O('En ugn med metallhölje är jordad. Ordna det som händer när något går sönder inne i den.', ['Ledningen nuddar ugnens metallhölje','Strömmen går genom jordledaren','En ledning lossnar inne i ugnen','Ett skydd i elcentralen bryter strömmen'], 'CABD',
    ['Vad måste hända innan höljet kan få ström?','Vad är det som skyddet i elcentralen reagerar på? Det måste komma före.'],
    'En ledning lossnar och nuddar höljet. Strömmen leds bort genom jordledaren. Säkringen eller jordfelsbrytaren reagerar på det och bryter strömmen.', 'Kan skyddet bryta innan strömmen har tagit fel väg? Vad är orsaken till vad?'),
  V('En billig mobilladdare blir så het att det luktar bränt. Vad är säkrast att göra?', 'Låta en vuxen bryta strömmen och sluta använda den',
    [['Bara ladda när någon är vaken och hemma','Finns felet i laddaren kvar då? Vad kan värmen leda till?'],['Lägga den på ett svalt stengolv medan den laddar','Blir laddaren hel av det? Vad är det som gör den het?']],
    ['Är det normalt att en laddare luktar bränt?','Tänk på vad som kan hända med isoleringen när plasten blir mycket het.'],
    'Lukten visar att något är fel. En laddare kan bli ljummen, men inte så het. Då kan den börja brinna. Säg till en vuxen, som bryter strömmen, och använd inte laddaren mer. Brinner det: gå ut och ring 112.'),
];
const E2 = [
  V('En familj trycker på testknappen på sin jordfelsbrytare. Strömmen borde brytas, men allt fortsätter att fungera. Vad betyder det?', 'Skyddet är troligen trasigt och ett elinstallationsföretag behövs',
    [['Elen i huset är säker, eftersom ingenting slocknade','Knappen låtsas att det är ett fel. Vad ska en jordfelsbrytare göra då?'],['Knappen fungerar bara när en apparat är trasig','Varför finns det en testknapp, om man inte kan testa när allt är helt?']],
    ['Vad ska jordfelsbrytaren göra när någon testar den?','Fundera på vad som skulle hända vid ett riktigt fel i det huset.'],
    'Vid testet ska jordfelsbrytaren bryta strömmen. Gör den inte det kan man inte lita på den vid ett riktigt fel. Då ska familjen kontakta ett elinstallationsföretag. Elsäkerhetsverkets råd är att testa minst två gånger per år.'),
  V('En häcksax med sladd är farligare att använda i vått gräs än i ett torrt rum. Vilken förklaring är bäst?', 'Fukt ger lägre resistans, så strömmen genom kroppen kan bli större',
    [['Fukt ger högre spänning, så uttaget driver ut mer ström än inne','Spänningen är 230 V både ute och inne. Vad är det fukten ändrar?'],['Fukt ger högre resistans, så strömmen stannar kvar i kroppen','Leder våta saker ström bättre eller sämre än torra? Vad betyder det för resistansen?']],
    ['Vilken av storheterna i Ohms lag påverkas av vatten?','Spänningen är lika stor. Vad händer med strömmen om något bromsar mindre?'],
    'Våt hud, våta skor och våt mark bromsar strömmen mindre. Med samma spänning blir strömmen större. Därför behövs en jordfelsbrytare och sladdar som är gjorda för utomhusbruk. Vänta tills gräset är torrt.'),
  V('I en tvättmaskin läcker 50 mA till jord genom höljet. Det är 0,05 A. I elcentralen finns en säkring på 10 A och en jordfelsbrytare på 30 mA. Vad händer?', 'Bara jordfelsbrytaren bryter strömmen',
    [['Bara säkringen bryter strömmen','Hur stor ström måste gå genom säkringen innan den bryter? Jämför med 0,05 A.'],['Inget av skydden bryter strömmen','Vilket av skydden reagerar på små strömmar som läcker till jord?']],
    ['Vilken gräns har vart och ett av skydden?','Skriv båda gränserna och läckan i samma enhet. 10 A är 10 000 mA.'],
    '50 mA är mer än 30 mA, så jordfelsbrytaren bryter. För säkringen är 50 mA mycket lite jämfört med 10 000 mA. Den märker inte läckan.'),
  N('En skarvsladd tål 10 A. I den sitter en värmefläkt som drar 8 A, två arbetslampor som drar 0,5 A var och en dammsugare som drar 3 A. Hur många ampere för mycket blir det när allt är på?', 2,
    [[12,'12 A är strömmen från alla apparater. Hur mycket mer är det än sladden tål?'],[1.5,'Hur många arbetslampor är det?'],[1,'Har du glömt lamporna? Räkna ihop alla fyra apparaterna. Vad blir det?']],
    ['Hur stor ström går genom sladden när allt är på?','Lägg ihop strömmen från alla fyra apparaterna innan du jämför med 10 A.'],
    'Tillsammans drar de 8 + 0,5 + 0,5 + 3 = 12 A. 12 − 10 = 2 A för mycket. Sladden kan bli het. Några av apparaterna måste flyttas till ett annat uttag.'),
  V('En vuxen har ingen utbildning i el. Vilket arbete måste ett elinstallationsföretag göra?', 'Dra fram ett helt nytt uttag i köket',
    [['Byta en trasig proppsäkring i elcentralen','Hör en ny proppsäkring till den fasta installationen i väggen, eller är den gjord för att bytas?'],['Byta en glödlampa i taklampan','Behöver man ändra något i väggen för det?']],
    ['I vilket av arbetena ändras den fasta elen i huset?','Skilj på saker som är gjorda för att bytas och ledningar som sitter i väggen.'],
    'Nya uttag och ledningar i väggar är fast installation. Det får bara ett elinstallationsföretag göra. En proppsäkring eller glödlampa får en vuxen byta själv, med strömmen bruten. På Elsäkerhetsverkets tjänst Koppla säkert kan man se vad som gäller för andra arbeten.'),
  V('En jordad elektrisk gräsklippare ska användas i trädgården. Vilken skarvsladd passar?', 'Sladd C',
    [['Sladd A','Var är sladd A gjord för att användas?'],['Sladd B','Vad händer med skyddet i gräsklipparen om skarvsladden saknar jordledare?']],
    ['Vilka två krav ställer situationen på sladden?','Stryk en sladd i taget: är den gjord för platsen, och leder den vidare jordningen?'],
    'Sladden ska tåla att användas ute, och den ska vara jordad. Bara C klarar båda kraven. Med en ojordad sladd fungerar inte gräsklipparens jordning.',
    TABELL('Tre hela skarvsladdar', ['Sladd','Gjord för','Jordad'], [['A','inne','ja'],['B','ute','nej'],['C','ute','ja']])),
  O('Du är ensam med en person som sitter fast i ström från en apparat. Ordna det du gör.', ['Kontrollera om personen andas','Se efter varifrån strömmen kommer, utan att röra personen','Berätta för 112 att det är el och hur personen andas','Dra ut kontakten eller stäng av huvudströmbrytaren'], 'BDAC',
    ['När blir det säkert att röra personen?','Vad behöver du veta för att kunna svara på frågorna från 112?'],
    'Se först vad som är farligt. Bryt sedan strömmen. Först då kan du röra personen och kontrollera andningen. Ring 112 och berätta. Är ni flera ringer någon 112 direkt. Går strömmen inte att bryta ringer du 112 på en gång och rör inte personen.', 'Går strömmen fortfarande genom personen när du är framme? Vad måste göras innan du får röra?'),
  V('Ett godståg står still på en station mitt i natten. Inget annat tåg är på väg. Vad gäller för ledningen ovanför tåget?', 'Den har ström hela tiden, så man ska hålla sig långt borta',
    [['Den har bara ström när tåget kör, så då är det säkert att gå nära','Varför skulle ledningen stängas av när ett tåg stannar? Kan andra tåg behöva den?'],['Den är bara farlig om man rör den, så det går bra att vara nära','Kan ström med mycket hög spänning ta sig fram genom luften?']],
    ['Slutar ledningen att ha ström när ett tåg står still?','Tänk på hur hög spänningen är. Behöver man röra ledningen för att skadas?'],
    'Kontaktledningen har ungefär 15 000 V hela tiden. Strömmen kan hoppa genom luften i en ljusbåge till den som kommer nära. Håll dig därför borta från tågvagnar, stolpar och ledningar.'),
  V('En säkring på 10 A löser ut gång på gång. Någon föreslår en säkring på 16 A i stället, men ledningen i väggen är gjord för 10 A. Varför är det en dålig idé?', 'Ledningen kan bli för varm utan att säkringen bryter',
    [['Apparaterna får för hög spänning och går sönder direkt','Ändrar säkringen spänningen i uttaget? Vad är det den begränsar?'],['Den nya säkringen kommer att lösa ut ännu oftare än förut','Tål den nya säkringen mer eller mindre ström än den gamla?']],
    ['Vad är det säkringen ska skydda?','Tänk dig att strömmen är 14 A. Vad gör den nya säkringen, och hur mår ledningen?'],
    'Säkringen ska bryta innan ledningen blir för varm. Med för stor säkring kan 14 A gå i en ledning som bara tål 10 A, och det kan börja brinna. Löser säkringen ut ofta ska man använda färre apparater samtidigt eller låta ett elinstallationsföretag leta efter felet.'),
];
const E3 = [
  V('I ett kök finns en säkring på 10 A och en jordfelsbrytare på 30 mA. Tre hela apparater går på samma säkring och drar 13 A tillsammans. Ingen ström läcker till jord. Vad händer troligen?', 'Säkringen bryter, för strömmen är större än den tål',
    [['Jordfelsbrytaren bryter, för 13 A är mycket mer än 30 mA','Gränsen 30 mA gäller ström som läcker till jord. Hur mycket läcker här?'],['Inget av skydden bryter, för alla apparater är hela','Kan en ledning bli för varm fast apparaterna är hela?']],
    ['Vad reagerar vart och ett av skydden på?','Skilj på hur mycket ström som går i ledningen och hur mycket som läcker till jord.'],
    '13 A är mer än säkringens 10 A, så säkringen bryter innan ledningen blir för varm. Jordfelsbrytaren märker inget, eftersom ingen ström läcker till jord. Skydden reagerar på olika fel, och därför behövs båda.'),
  N('Ett elektriskt element har resistansen 46 Ω och kopplas till 230 V. På samma säkring går redan apparater som drar 8 A. Säkringen tål 16 A. Hur många ampere är kvar till gränsen när elementet också är på?', 3,
    [[5,'5 A är strömmen genom elementet. Hur mycket drar allt tillsammans?'],[8,'Har du räknat med elementet? Hur stor ström drar det?'],[11,'Du har glömt apparaterna som redan var på. Hur mycket drar de?'],[13,'13 A är det som används. Hur mycket är kvar till 16 A?']],
    ['Hur stor ström drar elementet?','Räkna först I = U : R för elementet. Lägg sedan ihop med det som redan används.'],
    'Elementet drar I = U : R = 230 : 46 = 5 A. Tillsammans blir det 8 + 5 = 13 A. Kvar är 16 − 13 = 3 A.'),
  V('En lång skarvsladd sitter på en vinda och är bara lite utrullad. Den driver ett element. Strömmen är mindre än säkringen tål. Ändå blir sladden på vindan mycket het. Varför?', 'Värmen från varven ligger tätt ihop och kommer inte ut',
    [['Strömmen samlas i vindan och blir större för varje varv','I en slinga utan grenar är strömmen lika stor överallt. Vad är det som samlas i stället?'],['Säkringen skickar mer ström när sladden är ihoprullad','Kan en säkring skicka ström? Vad är det enda den gör?']],
    ['Vad händer med värmen från en sladd som ligger fritt på golvet?','Strömmen värmer sladden lite överallt. Jämför hur många varv som ligger intill varandra på vindan.'],
    'Varje bit av sladden blir lite varm av strömmen. På vindan ligger varven tätt, så värmen stannar kvar. Säkringen märker inte det, för strömmen är inte för stor. Därför ska en vinda rullas ut helt innan den används.'),
  V('I ett inlägg på nätet står det: ”Jag fick ström genom handen och mådde bra hela dagen. Därför behöver man inte bry sig om en elstöt.” Vad är svagast i resonemanget?', 'En enda persons upplevelse får gälla för alla',
    [['Det står inte hur många ampere som gick genom handen','Skulle slutsatsen hålla om siffran fanns med? Hur många händelser bygger den på?'],['Det står inte vilken dag och tid det hände','Skulle datumet göra slutsatsen säkrare? Vad bygger den på?']],
    ['Vilket belägg ger inlägget för sin slutsats?','Fundera på hur olika elstötar kan vara, och på hur länge personen har väntat.'],
    'En händelse visar inte vad som gäller i andra fall. Strömmen kan vara större eller ta en annan väg nästa gång. Dessutom kan skador visa sig efter mer än en dag. Elsäkerhetsverkets råd är att kontakta vården om man har fått ström genom kroppen, också när det inte verkar allvarligt. Är man osäker kan man ringa 1177.'),
  V('Man kan hålla i ett litet batteri på 1,5 V med torra händer utan att känna något. Ström från ett vägguttag kan däremot vara livsfarlig. Hur förklarar Ohms lag skillnaden?', 'Kroppen bromsar i båda fallen, men 230 V driver en mycket större ström',
    [['Kroppen bromsar bara ström från batterier och släpper igenom all annan ström','Är det samma kropp i båda fallen? Vilken annan storhet är olika?'],['Uttaget har mindre spänning, men strömmen räcker längre än i ett batteri','Jämför 1,5 V och 230 V. Vilken spänning är störst?']],
    ['Vad är ungefär lika i de två fallen, och vad skiljer sig mycket?','Tänk på I = U : R när R är ungefär lika men U är mycket större.'],
    'Resistansen i kroppen är ungefär lika om huden är torr. Spänningen i uttaget är mer än 150 gånger så stor, och då blir strömmen genom kroppen mycket större. Det är strömmen som skadar.'),
  V('En läslampa har ett hölje av plast. Sladden saknar jordledare, men lampan är märkt med en ruta i en ruta. Märket betyder dubbel isolering. Varför är lampan ändå säker när den är hel?', 'Två lager isolering skiljer handen från strömmen',
    [['Plasten leder strömmen till jorden om det blir fel','Leder plast ström? Vad är plasten bra på i stället?'],['Lampan använder en spänning som är ofarlig att röra','Lampan sitter i ett vanligt uttag. Vilken spänning har det?']],
    ['Vad är det jordledaren annars ska skydda mot?','Kan ett hölje av plast få ström på samma sätt som ett hölje av metall?'],
    'Jordledaren behövs när ett metallhölje kan få ström. Här finns två lager som inte leder. Går det ena sönder finns det andra kvar. Är höljet sprucket ska lampan inte användas.'),
  V('Diagrammet visar hur stor ström fyra apparater drar. Alla går på en säkring som tål 10 A. Vilka två apparater kan vara på samtidigt utan att strömmen blir för stor?', 'Mikron och kaffebryggaren',
    [['Elementet och dammsugaren','Dammsugaren drar minst. Men vad blir summan med elementet?'],['Elementet och kaffebryggaren','Läs av båda staplarna och lägg ihop. Är summan under 10 A?']],
    ['Vilken summa får de två strömmarna högst ha?','Läs av staplarna för varje förslag och lägg ihop.'],
    'Mikron och kaffebryggaren drar 5 + 4 = 9 A. Elementet och dammsugaren drar 9 + 3 = 12 A. Elementet och kaffebryggaren drar 9 + 4 = 13 A.',
    STAPLAR('Ström genom apparaterna', 'ampere (A)', 10, 1, [['Element', 9], ['Mikro', 5], ['Kaffebr.', 4], ['Dammsug.', 3]])),
  V('En jordfelsbrytare har löst ut. En vuxen drar ut alla kontakter, slår på den igen och sätter i en apparat i taget. Tabellen visar vad som hände. Vad är rimligast att tro?', 'Något är fel på brödrosten',
    [['Något är fel på radion','Vad hände när radion var ansluten men brödrosten inte var det?'],['Något är fel på jordfelsbrytaren','Den höll när lampan och radion sattes i. Vad ändrades när den löste ut?']],
    ['Vilken ändring gjordes precis innan strömmen bröts?','Jämför raderna uppifrån. Vad fungerade fortfarande?'],
    'Allt fungerade tills brödrosten sattes i. Då läckte troligen ström till jord, och jordfelsbrytaren bröt som den ska. Brödrosten ska inte användas mer.',
    TABELL('En apparat till i taget', ['Sätts i','Det som händer'], [['Lampa','strömmen är på'],['Radio','strömmen är på'],['Brödrost','löser ut direkt']])),
  N('En jordfelsbrytare ska bryta senast när 30 mA läcker till jord. Även hela apparater kan läcka lite. I ett kök läcker frysen 6 mA, datorn 3 mA och diskmaskinen 8 mA. Hur många milliampere är kvar till 30 mA?', 13,
    [[17,'17 mA är det som läcker nu. Hur mycket är kvar till 30?'],[22,'Du har bara räknat med diskmaskinen. Hur mycket läcker alla tre?'],[47,'Du har lagt ihop allt. Vad betyder gränsen 30 mA?']],
    ['Känner jordfelsbrytaren av varje apparat för sig eller allt som läcker sammanlagt?','Lägg ihop det som läcker från de tre apparaterna först.'],
    'Tillsammans läcker 6 + 3 + 8 = 17 mA. 30 − 17 = 13 mA. Därför kan en jordfelsbrytare lösa ut när många hela apparater är anslutna samtidigt.'),
];

/* ---------- Del 3: Ljus och vågor ---------- */
const L1 = [
  N('Figuren visar en våg som går längs ett rep. Hur lång är våglängden i meter?', 4,
    [[2,'Du har mätt från en topp till närmaste dal. Var kommer nästa topp?'],[8,'Hur många hela vågor finns det på 8 meter?'],[1,'Är det höjden du har läst av? Åt vilket håll mäts våglängden?']],
    ['Mellan vilka två punkter mäter man våglängden?','Läs av på den vågräta axeln var en topp är och var nästa topp är.'],
    'Topparna ligger vid 0 m, 4 m och 8 m. Avståndet mellan två toppar är 4 m.', VAG(8, 1, [['', 2, 4]], 'En våg på ett rep. Den vågräta axeln visar sträckan i meter. Vågen har toppar vid 0, 4 och 8 meter och dalar vid 2 och 6 meter.')),
  V('Figuren visar två ljudvågor i luft, A och B. Hur låter B jämfört med A?', 'Starkare, men med samma tonhöjd',
    [['Högre ton, men lika starkt','Tonhöjden beror på frekvensen. Är avståndet mellan topparna olika?'],['Både starkare och med högre ton','Jämför höjden först och sedan avståndet mellan topparna. Är båda olika?']],
    ['Vad skiljer vågorna åt: höjden, avståndet mellan topparna eller båda?','Leta i förklaringen efter vad en stor amplitud betyder för ett ljud.'],
    'B har större amplitud, så ljudet är starkare. Våglängden är lika, så frekvensen och tonhöjden är lika.', VAG(4, 1, [['A', 1, 2], ['B', 3, 2]], 'Två ljudvågor. Båda har toppar vid 0, 2 och 4 meter. Våg A går 1 ruta upp från mittlinjen. Våg B går 3 rutor upp från mittlinjen.')),
  V('En ljusstråle träffar en spegel från vänster. Den streckade linjen är normalen. Vilken stråle visar hur ljuset reflekteras?', 'Stråle B',
    [['Stråle A','A ligger närmare normalen än strålen som kommer in. Vad gäller för de två vinklarna?'],['Stråle C','C ligger längre från normalen än strålen som kommer in. Ska vinkeln bli större vid en spegel?']],
    ['Vad gäller för vinkeln in och vinkeln ut vid en spegel?','Tänk dig att bilden viks längs normalen. Vilken stråle hamnar på strålen som kommer in?'],
    'Reflektionsvinkeln är lika stor som infallsvinkeln, och båda mäts mot normalen. Bara B ligger lika långt från normalen som strålen som kommer in.',
    STRALE('spegel', [50, 'upp'], [['A', 20, 'upp'], ['B', 50, 'upp'], ['C', 74, 'upp']], 'En stråle träffar en vågrät spegel från vänster. Den bildar vinkeln 50 grader mot normalen. På höger sida är tre strålar ritade: A 20 grader från normalen, B 50 grader och C 74 grader.')),
  N('En lång fjäder ligger på golvet. En elev skakar den så att det går 2 vågor per sekund. Våglängden är 1,5 m. Vilken fart har vågorna i m/s?', 3,
    [[0.75,'Du har delat våglängden med frekvensen. Vilket räknesätt finns i v = f · λ?'],[3.5,'Du har lagt ihop talen. Vad betyder punkten i formeln?'],[1.5,'1,5 m är en enda våg. Hur många vågor hinner gå förbi på en sekund?']],
    ['Hur långt kommer vågen på en sekund om två vågor går förbi?','Sätt in talen i v = f · λ.'],
    'v = f · λ = 2 Hz · 1,5 m = 3 m/s.'),
  V('En ljusstråle går snett från luft ner i vatten. Vilken stråle visar hur ljuset fortsätter i vattnet?', 'Stråle B',
    [['Stråle A','A går bort från normalen. Går ljuset snabbare eller långsammare i vatten än i luft?'],['Stråle C','C fortsätter rakt fram. Vad händer med ljus som går snett in i ett nytt ämne?']],
    ['Kommer ljuset att gå rakt fram eller byta riktning vid ytan?','Ljuset går långsammare i vatten. Läs i förklaringen åt vilket håll det då böjs.'],
    'Ljuset går långsammare i vatten än i luft. Då bryts det mot normalen. Strålen B ligger närmare normalen än strålen i luften.',
    STRALE('vatten', [50, 'upp'], [['A', 72, 'ner'], ['B', 35, 'ner'], ['C', 50, 'ner']], 'En stråle i luft träffar en vattenyta från vänster. Den bildar vinkeln 50 grader mot normalen. I vattnet är tre strålar ritade till höger om normalen: A 72 grader från normalen, B 35 grader och C 50 grader.')),
  T('Ett rop studsar mot en klippvägg och hörs som ett eko. Ljus studsar mot en blank yta. Vilket ord används för vågor som studsar?', 'reflektion', ['reflektionen','reflexion','reflekteras','reflektera','reflekterar','reflekterade'],
    [['brytning','Brytning är när vågen går in i ett nytt ämne och byter riktning. Vad heter det när den studsar tillbaka?'],['eko','Eko är ljudet man hör. Vilket ord gäller både ljud och ljus som studsar?']],
    ['Går vågen in i väggen eller kommer den tillbaka?','En reflex på jackan gör samma sak med ljuset från en billykta.'],
    'Det heter reflektion. Både ljud och ljus kan reflekteras.', 'Leta bland ordförklaringarna efter något som studsar. Vad heter det?'),
  V('En gitarrsträng svänger fram och tillbaka 440 gånger på en sekund. Vilken storhet beskriver det?', 'Frekvensen, som är 440 Hz',
    [['Våglängden, som är 440 m','Våglängd är en sträcka. Vad handlar ”440 gånger på en sekund” om?'],['Amplituden, som är 440 Hz','Amplituden visar hur långt strängen svänger från mitten. Vad talar om hur ofta?']],
    ['Handlar talet om hur långt, hur högt eller hur ofta?','Titta på enheten hertz (Hz) i ordförklaringarna.'],
    'Antalet svängningar per sekund är frekvensen. Den mäts i hertz (Hz).'),
  O('Fyra toner spelas på ett piano. Ordna dem från den mörkaste till den ljusaste tonen.', ['880 Hz','110 Hz','440 Hz','220 Hz'], 'BDCA',
    ['Har en mörk ton hög eller låg frekvens?','Börja med tonen som svänger minst antal gånger per sekund.'],
    'Ju högre frekvens, desto ljusare ton. Ordningen är 110, 220, 440 och 880 Hz.', 'Vad händer med tonen när frekvensen ökar? Vilken ton har lägst frekvens?'),
  V('En lärare ska visa reflektion med en laserpekare. Först plockar läraren bort klockor, speglar och andra blanka saker från borden. Varför?', 'Strålen kan reflekteras in i någons ögon',
    [['Blanka saker suger åt sig ljuset så att strålen försvinner','Vad händer med ljus som träffar en blank yta?'],['Laserljus gör blanka saker så heta att de kan börja brinna','En laserpekare i skolan är svag. Vilken del av kroppen är ändå känslig?']],
    ['Vart tar strålen vägen om den träffar något blankt?','Vilken del av kroppen kan skadas av en smal och stark ljusstråle?'],
    'Blanka ytor reflekterar strålen åt nya håll. En laserstråle får aldrig träffa någons ögon, inte heller via en spegel. Bara läraren använder lasern.'),
];
const L2 = [
  N('En baston har frekvensen 85 Hz. Ljudets fart i luft är 340 m/s. Hur lång är våglängden i meter?', 4,
    [[28900,'Du har multiplicerat. Är det rimligt att en våg är nästan 29 km lång?'],[0.25,'Du har delat frekvensen med farten. Vilket tal ska stå först?'],[255,'Du har subtraherat. Hur ser formeln ut när λ står ensamt?']],
    ['Hur långt kommer ljudet på en sekund, och hur många vågor ska få plats där?','Skriv om v = f · λ så att λ står ensamt.'],
    'λ = v : f = 340 : 85 = 4 m. Kontroll: 85 · 4 = 340.'),
  N('En högtalare under vatten sänder en ton. Ljudets fart i vatten är 1 500 m/s, och våglängden är 3 m. Vilken frekvens har tonen i Hz?', 500,
    [[4500,'Du har multiplicerat. Hur många våglängder på 3 m får plats på 1 500 m?'],[0.002,'Du har delat våglängden med farten. Vilket tal ska stå först?'],[50,'Kontrollera antalet nollor. Vad blir 50 · 3?']],
    ['Hur många vågor går förbi på en sekund om ljudet hinner 1 500 m?','Skriv om v = f · λ så att f står ensamt.'],
    'f = v : λ = 1 500 : 3 = 500 Hz.'),
  V('Figuren visar två ljudvågor i luft. De har samma fart. Vilken ton är ljusast, och varför?', 'B, för fler vågor går förbi varje sekund',
    [['A, för varje våg är längre och når längre bort','Går långa eller korta vågor förbi oftast när farten är lika?'],['Ingen, för vågorna är lika höga i figuren','Höjden visar hur starkt ljudet är. Vad bestämmer tonhöjden?']],
    ['Vad skiljer vågorna åt i figuren?','Räkna hur många hela vågor som får plats på samma sträcka.'],
    'Farten är lika. B har kortare våglängd, så fler vågor går förbi på en sekund. Frekvensen är högre, och tonen är ljusare.', VAG(8, 1, [['A', 2, 4], ['B', 2, 2]], 'Två ljudvågor som är lika höga. Våg A har toppar vid 0, 4 och 8 meter. Våg B har toppar vid 0, 2, 4, 6 och 8 meter.')),
  N('Vinkeln mellan spegeln och strålen som kommer in är 25°. Hur stor är reflektionsvinkeln i grader?', 65,
    [[25,'25° är vinkeln mot spegeln. Från vilken linje mäts reflektionsvinkeln?'],[155,'Du har räknat 180 − 25. Hur stor är vinkeln mellan spegeln och normalen?'],[50,'Du har dubblat vinkeln. Hur stor är vinkeln mellan strålen och normalen?']],
    ['Mot vilken linje mäts infallsvinkeln och reflektionsvinkeln?','Normalen står vinkelrätt mot spegeln. Räkna först ut infallsvinkeln.'],
    'Normalen bildar 90° med spegeln. Infallsvinkeln är 90 − 25 = 65°. Reflektionsvinkeln är lika stor: 65°.',
    STRALE('spegel', [65, 'upp'], [], 'En stråle kommer från vänster och träffar en vågrät spegel. Vinkeln mellan spegeln och strålen är 25 grader. Normalen är ritad vinkelrätt mot spegeln.', (() => { const R = 44, a = 25 * Math.PI / 180; return `<path d="M ${150 - R} 128 A ${R} ${R} 0 0 1 ${r1(150 - R * Math.cos(a))} ${r1(128 - R * Math.sin(a))}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="68" y="122">25°</text>`; })())),
  V('När ljus går snett från luft in i en glasskiva byter det riktning vid ytan. Vad är orsaken?', 'Ljuset går långsammare i glaset',
    [['Ljusets frekvens blir högre i glaset','Frekvensen bestäms av ljuskällan. Vilken annan egenskap ändras i ett nytt ämne?'],['Ljuset studsar mot glasets yta','Det som studsar kommer tillbaka ut i luften. Vad händer med ljuset som går in?']],
    ['Vad skiljer glas från luft när ljus ska ta sig fram?','Tänk på en kundvagn som rullar snett från asfalt in på grus. Vilket hjul bromsas först?'],
    'Ljuset har lägre fart i glas än i luft. När det går snett in bromsas ena sidan av strålen före den andra, och då byter det riktning. Det kallas brytning.'),
  V('En damm speglar träden tydligt när det är vindstilla. När det blåser försvinner spegelbilden. Varför?', 'Vågorna gör att strålarna reflekteras åt olika håll',
    [['Vågorna gör att vattnet slutar reflektera ljuset','Glittrar en sjö när det blåser? Vad säger det om reflektionen?'],['Vinden blåser bort ljuset från träden innan det når ytan','Kan luft i rörelse flytta ljusstrålar? Vad är det som har ändrats på ytan?']],
    ['Hur ser vattenytan ut när det blåser jämfört med när det är lugnt?','Reflektionslagen gäller på varje liten bit av ytan. Åt vilket håll pekar normalen på olika bitar?'],
    'På en slät yta reflekteras strålarna i ordning och ger en bild. På en vågig yta lutar varje liten bit olika. Varje stråle följer ändå reflektionslagen, men de går åt olika håll.'),
  V('Elin knäpper på en gitarrsträng, först försiktigt och sedan hårdare. Strängen är spänd lika mycket båda gångerna. Vad ändras mest i ljudvågen?', 'Amplituden blir större',
    [['Frekvensen blir högre','Låter det som en ny ton eller som samma ton, fast starkare?'],['Ljudets fart blir högre','Farten beror på ämnet som ljudet går genom. Har luften ändrats?']],
    ['Hur skiljer sig ljuden åt när man lyssnar?','Strängen rör sig längre ut från mitten när man knäpper hårdare. Vad heter det måttet?'],
    'Strängen svänger längre ut, så amplituden blir större och ljudet starkare. Den svänger nästan lika många gånger per sekund, så tonen är densamma.'),
  O('En ljusstråle går snett genom en tjock glasskiva och ut på andra sidan. Ordna det som händer.', ['Strålen går rakt fram inne i glaset','Strålen bryts bort från normalen','Strålen går genom luften mot glaset','Strålen bryts mot normalen'], 'CDAB',
    ['Vad händer först när strålen når glaset?','Vid den ena ytan blir ljuset långsammare och vid den andra snabbare. Åt vilket håll bryts det då?'],
    'Strålen kommer genom luften. Vid första ytan blir den långsammare och bryts mot normalen. I glaset går den rakt fram. Vid andra ytan blir den snabbare och bryts bort från normalen.', 'Åt vilket håll bryts ljuset när det blir långsammare? Vid vilken yta händer det?'),
  V('Ett förstoringsglas gör att texten på en burk ser större ut. Vad gör glaset med ljuset från texten?', 'Bryter det, så att strålarna byter riktning',
    [['Reflekterar det, så att strålarna studsar tillbaka','Kommer ljuset igenom glaset till ögat, eller vänder det?'],['Förstärker det, så att strålarna får mer energi','Finns det något batteri i ett förstoringsglas? Vad händer vid glasets yta?']],
    ['Går ljuset genom glaset eller studsar det?','Ljuset går från luft till glas och sedan till luft igen. Vad händer vid varje yta när ytan är böjd?'],
    'Ljuset bryts vid glasets båda böjda ytor. Strålarna byter riktning, så att de ser ut att komma från en större text. Rikta aldrig ett förstoringsglas mot solen.'),
];
const L3 = [
  N('Figuren visar en ljudvåg i vatten. Ljudets fart i vatten är 1 500 m/s. Vilken frekvens har ljudet i Hz?', 300,
    [[600,'Du har mätt från en topp till närmaste dal. Hur långt är det till nästa topp?'],[150,'Hur många hela vågor finns det på 10 meter?'],[7500,'Du har multiplicerat farten med våglängden. Hur ser formeln ut när f står ensamt?'],[1500,'Har du läst av ett rutavstånd? Var ligger topparna?']],
    ['Vilket av talen i v = f · λ kan du läsa av i figuren?','Läs av avståndet mellan två toppar. Dela sedan farten med det.'],
    'Topparna ligger vid 0, 5 och 10 m. λ = 5 m. f = v : λ = 1 500 : 5 = 300 Hz.', VAG(10, 1, [['', 2, 5]], 'En ljudvåg i vatten. Den vågräta axeln visar sträckan i meter. Vågen har toppar vid 0, 5 och 10 meter.')),
  N('En ljusstråle träffar en spegel och reflekteras. Vinkeln mellan strålen som kommer in och strålen som går ut är 80°. Hur stor är infallsvinkeln i grader?', 40,
    [[80,'80° är vinkeln mellan de två strålarna. Var ligger normalen?'],[10,'Du har räknat 90 − 80. Hur delar normalen vinkeln mellan strålarna?'],[50,'50° är vinkeln mellan strålen och spegeln. Mot vad mäts infallsvinkeln?'],[160,'Ska vinkeln dubblas eller delas?']],
    ['Vilka två vinklar bildar tillsammans de 80 graderna?','Rita strålarna och normalen. Vad gäller för vinklarna på var sin sida om normalen?'],
    'Normalen delar vinkeln i två lika stora delar: infallsvinkeln och reflektionsvinkeln. 80 : 2 = 40°.'),
  V('En högtalare sänder samma ton i luft och sedan i vatten. Tabellen visar mätningarna. Vad är lika i luften och i vattnet?', 'Frekvensen',
    [['Våglängden','Jämför raderna i kolumnen med våglängd. Är de lika?'],['Ljudets fart','Jämför raderna i kolumnen med fart. Är de lika?'],['Inget av fart, våglängd och frekvens','Frekvensen står inte i tabellen. Kan du räkna ut den?']],
    ['Vilken storhet saknas i tabellen?','Räkna f = v : λ för båda raderna.'],
    'Luft: 340 : 0,34 = 1 000 Hz. Vatten: 1 500 : 1,5 = 1 000 Hz. Källan bestämmer frekvensen. Farten och våglängden ändras när ljudet går i ett nytt ämne.',
    TABELL('Samma ton i två ämnen', ['Ämne','Fart (m/s)','Våglängd'], [['Luft','340','0,34 m'],['Vatten','1 500','1,5 m']])),
  V('Figuren visar två ljudvågor i luft. Vilken beskrivning av tonerna stämmer?', 'A är starkare och mörkare än B',
    [['A är svagare och mörkare än B','Tonhöjden stämmer. Vad säger vågornas höjd om hur starkt det låter?'],['A är starkare och ljusare än B','Styrkan stämmer. Vad säger våglängden om frekvensen när farten är lika?'],['A är svagare och ljusare än B','Vilken våg har störst amplitud, och vilken har kortast våglängd?']],
    ['Vilka två saker skiljer vågorna åt?','Ta en sak i taget. Höjden hör ihop med styrkan. Vad hör avståndet mellan topparna ihop med?'],
    'A har större amplitud, så den är starkare. A har också längre våglängd. Farten är lika, så frekvensen är lägre och tonen mörkare.', VAG(8, 1, [['A', 2, 8], ['B', 1, 2]], 'Två ljudvågor. Våg A går 2 rutor upp från mittlinjen och har toppar vid 0 och 8 meter. Våg B går 1 ruta upp från mittlinjen och har toppar vid 0, 2, 4, 6 och 8 meter.')),
  V('En lampa under vattnet skickar en stråle snett uppåt mot ytan. Vilken stråle visar hur ljuset fortsätter i luften?', 'Stråle C',
    [['Stråle A','A ligger närmare normalen. Blir ljuset långsammare eller snabbare när det kommer ut i luften?'],['Stråle B','B fortsätter rakt fram. Ändras ljusets fart när det lämnar vattnet?']],
    ['Vad händer med ljusets fart när det går från vatten till luft?','Ljus som blir långsammare bryts mot normalen. Vad borde då hända när det blir snabbare?'],
    'I luften går ljuset snabbare än i vattnet. Då bryts det bort från normalen. Vinkeln mot normalen är störst för C av de tre strålarna.',
    STRALE('vatten', [35, 'ner'], [['A', 18, 'upp'], ['B', 35, 'upp'], ['C', 50, 'upp']], 'En stråle i vatten kommer nerifrån vänster och träffar ytan. Den bildar vinkeln 35 grader mot normalen. I luften är tre strålar ritade till höger om normalen: A 18 grader från normalen, B 35 grader och C 50 grader.')),
  V('En klass har mätt vinklar när en stråle går från luft in i glas. Vinklarna är mätta mot normalen. Vad visar tabellen?', 'Ljus som går in längs normalen byter inte riktning',
    [['Vinkeln i glaset är alltid hälften av vinkeln i luften','Pröva med raden för 20°. Är 13 hälften av 20?'],['Vinkeln i glaset ökar lika mycket för varje steg i luften','Hur mycket ökar vinkeln i glaset från rad till rad? Är stegen lika stora?']],
    ['Vad betyder vinkeln 0° mot normalen?','Pröva varje påstående mot alla rader i tabellen, inte bara en.'],
    'Vid 0° kommer strålen rakt in, längs normalen, och fortsätter rakt fram. Hälften av 20 är 10, inte 13. Ökningen i glaset är 13, 12 och 10 grader, så stegen är inte lika.',
    TABELL('Från luft till glas', ['Vinkel i luften','Vinkel i glaset'], [['0°','0°'],['20°','13°'],['40°','25°'],['60°','35°']])),
  V('Det ekar i en matsal. Skolan har råd att klä en av ytorna med skivor som bara reflekterar 30 % av ljudet. Var minskar ekot mest?', 'På trätaket',
    [['På kakelväggen','Den reflekterar störst del av ljudet. Men hur stor är ytan?'],['På gardinen','Hur mycket reflekterar gardinen redan? Och hur stor är den?']],
    ['Räcker det att veta hur stor del av ljudet varje yta reflekterar?','Väg ihop två saker: hur stor ytan är, och hur mycket den reflekterar i dag.'],
    'Taket är tio gånger så stort som kakelväggen och reflekterar nästan lika stor del. Därför försvinner mest eko om taket kläs. Gardinen är liten och reflekterar redan mindre.',
    TABELL('Ytor i matsalen', ['Yta','Area (m²)','Reflektion'], [['Kakelvägg','15','98 %'],['Trätak','150','90 %'],['Gardin','10','40 %']])),
  V('Ett ekolod skickar ljud mot botten och lyssnar på det som reflekteras. Ju kortare våglängd ljudet har, desto mindre saker kan ekolodet visa. Lod A använder 50 000 Hz och lod B 150 000 Hz i samma vatten. Vilket lod kan visa de minsta sakerna?', 'Lod B, för våglängden är en tredjedel så lång',
    [['Lod A, för lägre frekvens ger kortare våglängd','Farten är lika. Vad händer med våglängden när frekvensen blir lägre?'],['Lod B, för ljudet går tre gånger så fort i vattnet','Båda ljuden går i samma vatten. Vad är det då som skiljer dem åt?']],
    ['Hur hör frekvens och våglängd ihop när farten är lika?','Använd λ = v : f och farten 1 500 m/s för båda loden.'],
    'A: 1 500 : 50 000 = 0,03 m = 3 cm. B: 1 500 : 150 000 = 0,01 m = 1 cm. B har kortast våglängd och kan visa mindre saker.'),
  O('Fyra toner hörs i samma luft. Ljudets fart är 340 m/s. För två av dem vet du våglängden. Ordna från lägst till högst frekvens.', ['Frekvensen är 340 Hz','Våglängden är 2 m','Frekvensen är 1 000 Hz','Våglängden är 4 m'], 'DBAC',
    ['Hur kan du göra så att alla fyra går att jämföra?','Räkna ut frekvensen för B och D med f = v : λ.'],
    'D: 340 : 4 = 85 Hz. B: 340 : 2 = 170 Hz. A är 340 Hz och C är 1 000 Hz.', 'Går det att jämföra en våglängd direkt med en frekvens? Vilken frekvens har B och D?'),
];

omrade({
  arskurs:'8', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak8-strom-spanning', spar:1, uppgift:S1[2] },
    { del:'fysik-ak8-elsakerhet', spar:1, uppgift:E1[0] },
    { del:'fysik-ak8-ljus-och-vagor', spar:1, uppgift:L1[0] },
    { del:'fysik-ak8-strom-spanning', spar:2, uppgift:S2[2] },
    { del:'fysik-ak8-elsakerhet', spar:2, uppgift:E2[2] },
    { del:'fysik-ak8-ljus-och-vagor', spar:2, uppgift:L2[4] },
    { del:'fysik-ak8-strom-spanning', spar:3, uppgift:S3[4] },
    { del:'fysik-ak8-ljus-och-vagor', spar:3, uppgift:L3[1] },
  ],
  delar:{
    'fysik-ak8-strom-spanning': {
      titel:'Ström, spänning och resistans',
      forklaring:[
        '[[Spänning]] (U) är det som driver strömmen. Den mäts i volt (V). [[Ström]] (I) är hur mycket laddning som går runt i kretsen varje sekund. Den mäts i ampere (A). [[Resistans]] (R) är hur mycket något bromsar strömmen. Den mäts i ohm (Ω). Strömmen förbrukas inte i en lampa. Den för energi från batteriet till lampan.',
        '[[Ohms lag]] visar sambandet: U = R · I. Då är I = U : R och R = U : I. Strömmen ska vara i ampere: 1 A = 1 000 [[mA]]. Större spänning ger större ström. Större resistans ger mindre ström.',
        'En [[amperemeter]] mäter ström. Den kopplas [[i serie|serie]], så att strömmen går genom den. En [[voltmeter]] mäter spänning. Den kopplas [[parallellt]], alltså bredvid det man mäter över. En voltmeter har mycket stor resistans och en amperemeter nästan ingen. Därför får en amperemeter aldrig kopplas direkt över ett batteri: det blir [[kortslutning]]. När [[motstånd]] sitter i serie läggs resistanserna ihop.',
        'I ett [[kretsschema]] ritas batteriet som ett långt och ett kort streck, och det långa är pluspolen. En lampa är en cirkel med kryss, ett motstånd är en rektangel och en mätare är en cirkel med A eller V. Alla försök görs med batterier, i klassrummet med läraren. Vägguttaget är livsfarligt att koppla till.'],
      exempel:{ titel:'Exempel: Den lilla fläkten', steg:['En leksaksfläkt är kopplad till ett batteri på 3 V. En amperemeter i serie visar 0,1 A.','Vi vill veta fläktens resistans. R = U : I = 3 : 0,1 = 30 Ω.','Sedan sätts ett motstånd på 30 Ω i serie med fläkten. Om fläktens resistans är oförändrad blir resistansen 30 + 30 = 60 Ω.','I = U : R = 3 : 60 = 0,05 A.','Batteriet är detsamma, men strömmen blev hälften så stor. Fläkten snurrar långsammare.'] },
      ord:{ 'ström':'Hur mycket laddning som går i kretsen varje sekund. Betecknas I och mäts i ampere (A).', 'spänning':'Det som driver strömmen. Betecknas U och mäts i volt (V).', 'resistans':'Hur mycket något bromsar strömmen. Betecknas R och mäts i ohm (Ω).', 'ohms lag':'Sambandet U = R · I.', 'ma':'Milliampere. 1 000 mA = 1 A.', 'amperemeter':'Mäter ström. Kopplas i serie.', 'voltmeter':'Mäter spänning. Kopplas parallellt.', 'serie':'Delarna sitter efter varandra i samma slinga, så att samma ström går genom alla.', 'parallellt':'Delarna sitter på var sin gren, bredvid varandra.', 'motstånd':'En del som är gjord för att bromsa strömmen.', 'kortslutning':'När strömmen får en väg nästan utan resistans. Då blir den mycket stor och ledningen het.', 'kretsschema':'En ritning av en krets med symboler.' },
      antal:8, spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{ uppgift:'Nora bygger en nattlampa. Batteriet ger 6 V, och resistansen i kretsen är 20 Ω. Lampan lyser för starkt.\n\nFörklara två olika sätt att få lampan att lysa svagare. Räkna ut strömmen före och efter för minst ett av dem. Räkna med att lampans resistans inte ändras. Skriv 6–8 meningar.',
        checklista:['Jag använder orden ström, spänning och resistans.','Jag förklarar två olika sätt och varför de fungerar.','Jag räknar ut strömmen före och efter en ändring, med enhet.','Jag har skrivit 6–8 meningar.'],
        exempel:'Från början är strömmen I = 6 : 20 = … Ett sätt att göra strömmen mindre är …',
        modell:{
          1:'Lampan lyser svagare om strömmen blir mindre. Nu är strömmen 6 : 20 = 0,3 A. Nora kan sätta in ett motstånd på 10 Ω i serie. Då blir resistansen 30 Ω. Strömmen blir 6 : 30 = 0,2 A. Nora kan också byta till ett batteri med lägre spänning, för då drivs strömmen mindre.',
          2:'Hur starkt lampan lyser beror på strömmen, och den räknar man ut med I = U : R. Från början är strömmen 6 : 20 = 0,3 A. Det första sättet är att öka resistansen. Om Nora sätter ett motstånd på 40 Ω i serie blir resistansen 60 Ω och strömmen 6 : 60 = 0,1 A. Det andra sättet är att sänka spänningen. Med ett batteri på 3 V blir strömmen 3 : 20 = 0,15 A. I båda fallen blir strömmen mindre, så lampan får mindre energi varje sekund.',
          3:'Strömmen bestäms av två saker: spänningen som driver och resistansen som bromsar. I Noras krets är den 6 V : 20 Ω = 0,3 A. Ett motstånd på 20 Ω i serie ger 40 Ω och strömmen 0,15 A. Ett batteri på 3 V i stället för 6 V ger 3 : 20 = 0,15 A, alltså exakt samma ström. Att fördubbla resistansen och att halvera spänningen gör alltså samma sak med strömmen. Skillnaden är att motståndet blir varmt, så en del av energin från batteriet hamnar där i stället för i lampan. Därför är ett svagare batteri det bättre valet om Nora vill att energin ska räcka länge. I verkligheten ändras lampans resistans när tråden blir kallare, så talen är ungefärliga.' } },
    },
    'fysik-ak8-elsakerhet': {
      titel:'Elsäkerhet',
      forklaring:[
        'Det farliga med el är när ström går genom kroppen. Den kan ge kramp, brännskador och störa hjärtat. Vägguttaget har spänningen 230 V, och det räcker för att vara livsfarligt. Vatten och fukt gör resistansen lägre. Då kan strömmen genom kroppen bli större.',
        'Tre skydd gör olika saker. [[Säkringen|säkring]] bryter när strömmen är större än den tål. Den skyddar ledningarna så att de inte blir för varma och börjar brinna. [[Jordningen|jordning]] leder bort strömmen om ett metallhölje får ström. [[Jordfelsbrytaren|jordfelsbrytare]] bryter snabbt när en liten ström läcker till jord, till exempel genom en människa. Gränsen är ofta 30 [[mA]]. Den skyddar människor och testas med en testknapp. [[Isoleringen|isolering]] runt en sladd leder inte ström.',
        'Så förebygger man: använd bara hela sladdar och apparater, håll el borta från vatten och koppla inte in för mycket på samma uttag. Ledningar i väggar och nya uttag görs av ett [[elinstallationsföretag]]. Håll dig långt borta från elledningar och tåg. Järnvägens ledningar har ungefär 15 000 V hela tiden, och strömmen kan hoppa genom luften i en [[ljusbåge]].',
        'Om någon sitter fast i ström: rör inte personen. Bryt strömmen först, till exempel genom att dra ut kontakten eller stänga av huvudströmbrytaren i [[elcentralen|elcentral]]. Ring 112 och hämta hjälp. Den som har fått ström genom kroppen ska kontakta vården, också när allt känns bra, för skador kan visa sig senare. Är du osäker: ring 1177.'],
      exempel:{ titel:'Exempel: Läckan i diskbänken', steg:['Ett rör läcker. Vatten rinner mot ett grenuttag på golvet i skåpet under diskbänken.','Vatten leder ström. Risken är att strömmen tar vägen genom någon som sträcker in handen.','Ingen rör vattnet eller grenuttaget. En vuxen stänger av huvudströmbrytaren i elcentralen.','Säkringen har inte löst ut. Det betyder inte att det är säkert, för den bryter bara när strömmen är större än den tål.','Ett elinstallationsföretag kontrollerar elen innan strömmen slås på igen.'] },
      ord:{ 'säkring':'Bryter strömmen när den är större än säkringen tål. Skyddar ledningarna mot brand.', 'jordning':'En gulgrön ledare som leder strömmen till jorden om ett metallhölje får ström.', 'jordfelsbrytare':'Bryter strömmen snabbt när ström läcker till jord. Skyddar människor.', 'isolering':'Material som inte leder ström, till exempel plasten runt en sladd.', 'elinstallationsföretag':'Ett företag som är registrerat för att få göra elarbeten.', 'ljusbåge':'Ström som hoppar genom luften vid mycket hög spänning.', 'elcentral':'Skåpet i en bostad där säkringar och jordfelsbrytare sitter.', 'ma':'Milliampere. 1 000 mA = 1 A.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ uppgift:'En familj flyttar in i ett gammalt hus. I elcentralen finns säkringar, men ingen jordfelsbrytare. Någon i familjen säger: ”Det räcker, säkringar bryter ju strömmen.”\n\nFörklara för familjen varför det inte räcker, och vad de bör göra. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad säkringen skyddar.','Jag förklarar vad jordfelsbrytaren reagerar på och vem den skyddar.','Jag skriver vem som ska göra arbetet.','Jag har skrivit 6–8 meningar.'],
        exempel:'En säkring är viktig, men den är gjord för att skydda …',
        modell:{
          1:'En säkring bryter när strömmen blir för stor. Den skyddar ledningarna så att det inte börjar brinna. En människa kan skadas av en mycket mindre ström. Då bryter inte säkringen. Jordfelsbrytaren känner när lite ström läcker till jord och bryter snabbt. Därför bör familjen låta ett elinstallationsföretag sätta in en jordfelsbrytare.',
          2:'Säkringar och jordfelsbrytare bryter båda strömmen, men av olika skäl. En säkring på 10 A bryter först när strömmen är större än 10 A. Den skyddar ledningarna i väggen, så att de inte blir för varma. En mycket mindre ström genom en människa kan vara livsfarlig, och den märker säkringen inte. Jordfelsbrytaren reagerar när en liten ström läcker till jord, till exempel genom en person. Den ska bryta redan vid 30 mA. Familjen bör därför kontakta ett elinstallationsföretag, för sådant arbete får man inte göra själv.',
          3:'Det är sant att säkringar bryter strömmen, men frågan är när de gör det. En säkring på 10 A släpper igenom upp till 10 000 mA, eftersom den bara ska hindra ledningarna från att bli för varma. En jordfelsbrytare ska bryta senast vid 30 mA, och bara när strömmen tar en väg till jord där den inte ska gå. Om någon rör vid en apparat med ett fel är strömmen genom kroppen alldeles för liten för säkringen, men den kan ändå vara livsfarlig. Jordfelsbrytaren kan inte ersätta säkringen heller, för den märker inte att för många apparater är på samtidigt. Därför behövs båda. Familjen bör anlita ett elinstallationsföretag och sedan testa jordfelsbrytaren minst två gånger per år.' } },
    },
    'fysik-ak8-ljus-och-vagor': {
      titel:'Ljus och vågor',
      forklaring:[
        'En [[våg]] för energi framåt utan att ämnet följer med. [[Våglängden|våglängd]] (λ) är avståndet från en topp till nästa. [[Amplituden|amplitud]] är höjden från mittlinjen till en topp. [[Frekvensen|frekvens]] (f) är hur många vågor som går förbi varje sekund, och den mäts i hertz (Hz).',
        'Stor amplitud ger starkt ljud. Hög frekvens ger en ljus ton. För alla vågor gäller v = f · λ, där v är farten. Då är λ = v : f och f = v : λ. Ljud går ungefär 340 m/s i luft och ungefär 1 500 m/s i vatten. Ljud behöver ett ämne att gå genom, men ljus kan gå genom tomrum.',
        '[[Reflektion]] är när vågen studsar mot en yta. Vinklar mäts mot [[normalen|normal]], en tänkt linje vinkelrätt mot ytan. [[Infallsvinkeln|infallsvinkel]] är lika stor som [[reflektionsvinkeln|reflektionsvinkel]]. Det är [[reflektionslagen]].',
        '[[Brytning]] är när ljus byter riktning för att det går snett in i ett ämne där farten är en annan. Från luft till vatten eller glas blir ljuset långsammare och bryts mot normalen. Åt andra hållet blir det snabbare och bryts bort från normalen. Titta aldrig mot solen eller in i en laserstråle. Lasern i klassrummet använder bara läraren.'],
      exempel:{ titel:'Exempel: Visselpipan', steg:['En visselpipa ger en ton med frekvensen 3 400 Hz. Ljudets fart är 340 m/s.','λ = v : f = 340 : 3 400 = 0,1 m. Vågen är alltså 10 cm lång.','Domaren blåser hårdare. Amplituden ökar och ljudet blir starkare, men våglängden är nästan densamma.','Ljudet når en betongvägg med infallsvinkeln 30°. Det reflekteras med vinkeln 30° mot normalen.'] },
      ord:{ 'våg':'En rörelse som för energi framåt utan att ämnet följer med.', 'våglängd':'Avståndet från en vågtopp till nästa. Betecknas λ (lambda) och mäts i meter.', 'amplitud':'Höjden från mittlinjen till en topp. Stor amplitud ger starkt ljud.', 'frekvens':'Antal vågor eller svängningar per sekund. Betecknas f och mäts i hertz (Hz).', 'reflektion':'När ljus eller ljud studsar mot en yta.', 'normal':'En tänkt linje vinkelrätt mot ytan, där strålen träffar.', 'infallsvinkel':'Vinkeln mellan normalen och strålen som kommer in.', 'reflektionsvinkel':'Vinkeln mellan normalen och strålen som studsar ut.', 'reflektionslagen':'Infallsvinkeln är lika stor som reflektionsvinkeln.', 'brytning':'När ljus byter riktning för att det går snett in i ett ämne där farten är en annan.' },
      antal:8, spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{ uppgift:'En kör övar i en stor sal med stenväggar. Först sjunger de en mörk och stark ton. Sedan sjunger de en ljus och svag ton. Efter varje ton hörs ett eko.\n\nBeskriv de två tonerna som vågor och förklara ekot. Skriv 6–8 meningar.',
        checklista:['Jag använder orden amplitud, frekvens och våglängd.','Jag jämför de två tonerna.','Jag förklarar ekot med ordet reflektion.','Jag har skrivit 6–8 meningar.'],
        exempel:'Den mörka tonen har låg frekvens. Eftersom farten är lika för båda tonerna …',
        modell:{
          1:'Den första tonen är stark, så den har stor amplitud. Den är mörk, så frekvensen är låg. Då är våglängden lång. Den andra tonen är svag och har liten amplitud. Den är ljus, så frekvensen är hög och våglängden är kort. Ekot kommer av reflektion, för ljudet studsar mot stenväggarna.',
          2:'Ljud är vågor i luften. Den första tonen är stark och har därför stor amplitud. Den är också mörk, vilket betyder att frekvensen är låg. Båda tonerna går lika fort genom luften, så den låga frekvensen ger en lång våglängd. Den andra tonen är svagare och har mindre amplitud, men högre frekvens och kortare våglängd. Ekot uppstår genom reflektion: ljudet studsar mot de hårda stenväggarna och kommer tillbaka. Den som lyssnar hör först ljudet direkt från kören och sedan det som har studsat.',
          3:'De två tonerna skiljer sig åt på två sätt som inte har med varandra att göra. Styrkan beror på amplituden, så den första tonen har större amplitud än den andra. Tonhöjden beror på frekvensen, och den är lägre för den mörka tonen. Eftersom båda går med ungefär 340 m/s kan våglängden räknas ut med λ = v : f. En mörk ton på 136 Hz får våglängden 2,5 m, medan en ljus ton på 850 Hz bara får 0,4 m. Ekot är en reflektion: ljudet studsar mot stenväggen med samma vinkel ut som in, mätt mot normalen. Det har gått en längre väg än ljudet direkt från kören och kommer därför fram senare. Tjocka gardiner skulle göra ekot svagare, eftersom de reflekterar mindre av ljudet.' } },
    },
  }
});
})();
/* === SLUT: fysiken-i-naturen-och-samhallet === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Fysik åk 8: Systematiska undersökningar och granskning av information */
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
/* ---------- Planera med variabler ---------- */
const P1 = [
  V('En klass lindar koppartråd runt en järnspik och kopplar tråden till ett batteri. Spiken blir en magnet. De provar 20, 40 och 60 varv och räknar hur många gem spiken lyfter. Vilken är den oberoende variabeln?', 'Antalet varv tråd',
    [['Antalet gem som lyfts','Visste klassen antalet gem innan de provade, eller fick de reda på det?'],['Vilket batteri som används','Byter klassen batteri mellan försöken?']],
    ['Vad bestämmer klassen själv och ändrar mellan försöken?','Skilj på det som ändras med flit, det som mäts och det som är lika hela tiden.'],
    'Den oberoende variabeln är den man ändrar med flit. Klassen ändrar antalet varv. Antalet gem mäts, och batteriet är detsamma.'),
  V('En grupp lyser på en solcell från 20 cm, 40 cm och 60 cm. Varje gång läser de av hur många volt solcellen ger. Vilken är den beroende variabeln?', 'Spänningen från solcellen',
    [['Avståndet till lampan','Avståndet bestämde gruppen själv. Vad var det de fick reda på?'],['Hur starkt lampan lyser','Används samma lampa hela tiden? Vad är det gruppen läser av?']],
    ['Vad får gruppen reda på först när de mäter?','Fyll i meningen: ”___ beror kanske på avståndet.”'],
    'Den beroende variabeln är den man mäter. Här är det spänningen, som kanske beror på avståndet till lampan.'),
  V('En klass undrar om en isbit smälter fortare på metall än på trä och plast. De lägger en isbit på varje platta och tar tid. Vad ska hållas lika?', 'Isbitarnas storlek',
    [['Vad plattorna är gjorda av','Vad är det klassen undrar över? Får just det vara lika?'],['Tiden tills isen har smält','Tiden är det klassen mäter. Kan de bestämma den i förväg?']],
    ['Vad skulle ge ett orättvist resultat om det var olika?','Pröva varje alternativ: är det något man ändrar, något man mäter eller något man kan hålla lika?'],
    'Isbitarnas storlek är en kontrollerad variabel. En liten isbit smälter fortare än en stor, och då går det inte att veta vad plattan gör.'),
  N('En ballongraket åker längs ett snöre. Tre försök med lika mycket luft gav 310 cm, 350 cm och 360 cm. Vilket är medelvärdet i cm?', 340,
    [[350,'350 är värdet i mitten. Hur räknar man ut ett medelvärde?'],[1020,'1 020 är summan. Vad ska du göra med den?'],[335,'Du har räknat med det minsta och det största värdet. Hur många mätningar finns det?'],[510,'Hur många mätningar ska summan delas med?']],
    ['Vad gör man med alla mätvärden först?','Lägg ihop de tre värdena och dela med hur många de är.'],
    '310 + 350 + 360 = 1 020. 1 020 : 3 = 340 cm.'),
  V('En grupp ska släppa små fallskärmar av olika storlek från samma höjd. Hypotesen börjar: ”Ju större fallskärmen är, …” Vilken fortsättning går att pröva med en mätning?', '… desto längre tid tar fallet',
    [['… desto bättre är den på att falla','Vad betyder ”bättre”? Vad skulle gruppen mäta?'],['… desto finare ser fallet ut','Skulle alla i gruppen få samma svar på det?']],
    ['Vilken av fortsättningarna går att undersöka med ett stoppur eller ett måttband?','Tänk på vad som skulle stå i tabellen efter försöket.'],
    'Tid går att mäta. Då kan resultatet visa om hypotesen stämmer eller inte. ”Bättre” och ”finare” är åsikter så länge ingen har bestämt vad som ska mätas.'),
  T('Temperaturen i rummet ska vara lika under alla försök, så att den inte påverkar resultatet. Vilken sorts variabel är temperaturen då? Skriv ordet som fattas: en ___ variabel.', 'kontrollerad', ['kontrollerade','kontrollerat','kontroll','konstant','kontrollerad variabel','fast'],
    [['oberoende','Den oberoende variabeln ändras med flit. Ändras temperaturen här?'],['beroende','Den beroende variabeln är det man mäter för att få svar på frågan. Är det därför temperaturen är med?']],
    ['Ska temperaturen ändras, mätas som resultat eller hållas lika?','Leta bland de tre sorternas variabler i förklaringen.'],
    'En variabel som hålls lika kallas kontrollerad variabel.', 'Det finns tre sorters variabler. Vilken av dem hålls lika hela tiden?'),
  O('En grupp ska göra en undersökning. I vilken ordning passar stegen?', ['Bestämma en fråga','Dra en slutsats','Mäta och fylla i tabellen','Planera vad som ska ändras, mätas och hållas lika'], 'ADCB',
    ['Kan man planera innan man vet vad man vill ta reda på?','Vad måste finnas innan man kan dra en slutsats?'],
    'Frågan kommer först. Sedan planeras variablerna. Efter det mäter gruppen, och till sist använder de mätvärdena för en slutsats.', 'Vad behöver gruppen veta innan de börjar mäta? Och vad bygger slutsatsen på?'),
  V('En grupp har mätt hur många gem en elektromagnet lyfter. Samma batteri och samma spik användes varje gång. Vad visar tabellen?', 'Fler varv gav fler gem',
    [['Fler gem gav fler varv','Vad ändrade gruppen, och vad blev resultatet av det?'],['Antalet varv påverkade inte magneten','Jämför första och sista raden. Är antalet gem lika?']],
    ['Vad händer med antalet gem när du läser tabellen uppifrån och ner?','Börja meningen med den variabel som gruppen ändrade.'],
    'När antalet varv ökade från 20 till 60 ökade antalet gem från 4 till 11. Gruppen ändrade varven, så det är varven som kan ha påverkat gemen.',
    TABELL('Elektromagneten', ['Antal varv','Antal gem'], [['20','4'],['40','8'],['60','11']])),
  V('Nora vill veta om ljudet från en högtalare blir svagare längre bort. På 1 m avstånd spelar Nora en ton med hög volym. Hur ska mätningen på 3 m göras?', 'Med samma ton och samma volym',
    [['Med samma ton och lägre volym','Om ljudet blir svagare då, beror det på avståndet eller på volymen?'],['Med en annan ton och samma volym','Hur många saker har ändrats förutom avståndet?']],
    ['Vad är det enda som får skilja mätningarna åt?','Nora undrar över avståndet. Vad händer om något annat också ändras?'],
    'Bara avståndet ska ändras. Om tonen eller volymen också är olika går det inte att veta vad som gjorde ljudet svagare.'),
];
const P2 = [
  V('En grupp gör ett litet hål i en plastflaska med vatten. De ska undersöka hur vattnets höjd över hålet påverkar hur långt strålen når. Vad behöver ändras i planen?', 'Hålet ska vara 3 mm i alla tre försöken',
    [['Hålet ska vara 3 mm, 4 mm och 5 mm i försöken','Då ändras hålet varje gång. Vad är det gruppen vill undersöka?'],['Vattnets höjd ska vara 20 cm i alla tre försöken','Vad blir då den oberoende variabeln?']],
    ['Vilken kolumn ska ha olika värden, och vilken ska ha samma värde?','Skriv först vilken variabel som är oberoende. Kontrollera sedan den andra kolumnen.'],
    'Vattnets höjd är den oberoende variabeln och ska ändras. Hålets storlek är en kontrollerad variabel. I försök 3 är hålet större, så då ändras två saker samtidigt.',
    TABELL('Gruppens plan', ['Försök','Höjd (cm)','Hål (mm)'], [['1','10','3'],['2','20','3'],['3','30','5']])),
  V('Hypotesen är: ”Ju saltare vattnet är, desto längre tid tar det att frysa.” Vilken plan prövar den?', 'Olika mycket salt i lika mycket vatten, i samma frys',
    [['Olika mycket salt i olika mycket vatten, i samma frys','Vad påverkar frystiden förutom saltet i den planen?'],['Lika mycket salt i lika mycket vatten, i olika kalla frysar','Vilken variabel ändras där? Är det den som hypotesen handlar om?']],
    ['Vilken variabel står först i hypotesen, efter ”ju”?','Det som står efter ”ju” ska ändras. Allt annat som påverkar tiden ska vara lika.'],
    'Hypotesen handlar om saltet. Därför ska bara mängden salt ändras. Mängden vatten och frysens temperatur påverkar också tiden, så de måste vara lika.'),
  V('En grupp har mätt spänningen från en solcell på olika avstånd från en lampa. De ska rita ett diagram. Den oberoende variabeln brukar stå på den vågräta axeln. Vad ska stå där?', 'Avståndet till lampan i centimeter',
    [['Spänningen från solcellen i volt','Bestämde gruppen spänningen i förväg, eller läste de av den?'],['Numret på försöket: 1, 2 och 3','Vad vill gruppen att diagrammet ska visa ett samband mellan?']],
    ['Vilken av variablerna bestämde gruppen själv?','Den andra variabeln, som mättes, står på den lodräta axeln. Vilken blir då kvar?'],
    'Gruppen ändrade avståndet med flit, så det är den oberoende variabeln. Spänningen mättes och står på den lodräta axeln.'),
  V('En klass lyser på en solcell med samma lampa. Tabellen visar medelvärden. Vad är rimligast att tro om spänningen vid 50 cm?', 'Den är ungefär 0,8 V',
    [['Den är ungefär 0,5 V','Vad var spänningen vid 60 cm? Bör den vara lägre redan vid 50 cm?'],['Den är ungefär 1,3 V','Vad var spänningen vid 40 cm? Ökar eller minskar den när avståndet blir större?']],
    ['Mellan vilka två rader i tabellen hamnar 50 cm?','Värdet bör ligga mellan spänningarna på de två raderna.'],
    '50 cm ligger mellan 40 cm och 60 cm. Då bör spänningen ligga mellan 1,1 V och 0,6 V. 0,8 V passar i mönstret, men bara en mätning kan visa säkert.',
    TABELL('Solcellen', ['Avstånd (cm)','Spänning (V)'], [['20','2,0'],['40','1,1'],['60','0,6']])),
  N('En grupp ska pröva 4 storlekar på en fallskärm. Varje storlek ska släppas 5 gånger. Ett släpp tar 2 minuter med allt förarbete. Hur många minuter behöver gruppen för alla släpp?', 40,
    [[20,'20 är antalet släpp. Hur lång tid tar varje släpp?'],[10,'Du har räknat med en enda storlek. Hur många storlekar ska prövas?'],[8,'Du har räknat med ett släpp per storlek. Hur många gånger ska varje storlek släppas?'],[11,'Du har lagt ihop talen. Hur många släpp blir det om varje storlek släpps 5 gånger?']],
    ['Hur många släpp blir det sammanlagt?','Räkna ut antalet släpp först. Multiplicera sedan med tiden för ett släpp.'],
    '4 · 5 = 20 släpp. 20 · 2 = 40 minuter. Det är bra att räkna på tiden redan i planen.'),
  V('En grupp undersöker om antalet pumptag påverkar hur långt en ballongraket åker. De gör först alla försök med 10 pumptag och sedan alla med 20. De använder samma ballong, som töjs ut lite för varje gång. Vad är problemet?', 'Ballongens skick ändras samtidigt som pumptagen',
    [['Antalet pumptag borde vara lika i alla försöken','Vad skulle gruppen då få reda på om pumptagen?'],['Sträckan borde bestämmas innan försöken börjar','Sträckan är det gruppen mäter. Vad är det som smyger sig in som en skillnad?']],
    ['Är ballongen likadan i det sista försöket som i det första?','Jämför försöken med 10 och 20 pumptag. Hur många saker skiljer dem åt?'],
    'När gruppen kommer till 20 pumptag är ballongen mer uttöjd. Då skiljer två saker försöken åt. Gruppen kan byta till en ny likadan ballong varje gång eller blanda ordningen på försöken.'),
  O('Fyra grupper undersöker ljudet från en högtalare. Texten visar vad som är olika mellan varje grupps två mätningar. Ordna efter hur många saker som ändras. Börja med minst antal.', ['Avståndet och volymen','Ingenting, för båda mätningarna är likadana','Avståndet, volymen och rummet','Avståndet'], 'BDAC',
    ['Hur många variabler ändras i varje grupp?','Räkna en rad i taget. Vilken rad visar ett försök som går att lita på?'],
    'B ändrar ingenting, D en sak, A två och C tre saker. Bara D kan visa vad avståndet betyder. B visar hur mycket mätvärdena varierar av sig själva.', 'Räkna variablerna i varje rad. Vilken rad har inga ändringar alls?'),
  V('En klass vill veta vilket material som dämpar ljud bäst. De lägger lika tjocka skivor av ull, skumgummi och kartong över en ringklocka och mäter ljudet i decibel (dB). Vilken är den oberoende variabeln?', 'Vilket material skivan är gjord av',
    [['Hur många decibel mätaren visar','Bestämde klassen det i förväg, eller läste de av det?'],['Hur tjock skivan är, mätt i cm','Är tjockleken olika i försöken?']],
    ['Måste en variabel vara ett tal?','Vad byter klassen ut mellan mätningarna?'],
    'Klassen byter material med flit. En oberoende variabel kan alltså vara en sort och inte bara ett tal. Tjockleken är en kontrollerad variabel, och ljudet är den beroende.'),
  V('Läs om försöket. En variabel skulle ha varit kontrollerad, men gruppen råkade ändra den. Vilken?', 'Sorten papper',
    [['Magneten','Vad står det om magneten i texten?'],['Antalet papper','Antalet skulle ändras, för det var det gruppen undersökte. Vad ändrades av misstag?']],
    ['Vad skulle vara lika i alla försöken, men var det inte?','Gå igenom texten och skriv upp vad gruppen använde i varje försök.'],
    'Gruppen bytte från tunt papper till tjock kartong. Då ändrades både antalet och tjockleken på varje papper. Det går inte att veta vad som gjorde att färre gem lyftes.',
    TEXT('Magnet och papper', 'Vi ville veta hur antalet papper mellan en magnet och gemen påverkar hur många gem som fastnar. Vi använde samma magnet hela tiden.', 'I försök 1 lade vi ett tunt papper emellan. Då fastnade 12 gem. I försök 2 lade vi två tunna papper emellan, och 10 gem fastnade. I försök 3 tog det tunna pappret slut. Då lade vi tre bitar tjock kartong emellan. Bara 2 gem fastnade.')),
];
const P3 = [
  V('En klass har provat en elektromagnet på olika sätt. De vill nu veta om antalet batterier påverkar hur många gem den lyfter. Vilka försök ska de jämföra?', 'Försök 2 och 3',
    [['Försök 1 och 2','Vad skiljer de två försöken åt: varven eller batterierna?'],['Försök 1 och 3','Där är skillnaden störst. Men hur många variabler är olika?']],
    ['Vilken variabel ska vara olika, och vilken måste vara lika?','Leta efter två rader med lika många varv.'],
    'Försök 2 och 3 har lika många varv, 40, men olika antal batterier. Då kan skillnaden bero på batterierna. I försök 1 och 3 är både varv och batterier olika.',
    TABELL('Elektromagneten', ['Försök','Varv och batterier','Gem'], [['1','20 varv, 1 st','4'],['2','40 varv, 1 st','8'],['3','40 varv, 2 st','15']])),
  V('En grupp lyser på en solcell genom en glasskiva. I försök 1 är avståndet 20 cm och glaset klart. Solcellen ger 2,0 V. I försök 2 är avståndet 40 cm och glaset blått. Solcellen ger 0,7 V. Vad går inte att säga?', 'Hur mycket det blå glaset påverkade spänningen',
    [['Att spänningen blev lägre när båda sakerna ändrades','Jämför 2,0 V och 0,7 V. Går det att läsa av i mätningen?'],['Att gruppen behöver en mätning till för att förstå skillnaden','Räcker två försök när två variabler har ändrats?']],
    ['Vilka saker är olika i de två försöken?','Tänk dig att någon frågar: ”Var det avståndet eller glaset?” Vad kan gruppen svara?'],
    'Både avståndet och glaset ändrades. Spänningen blev lägre, men gruppen vet inte hur mycket var och en av sakerna gjorde. De behöver till exempel mäta med klart glas på 40 cm.'),
  N('En grupp tar tid på två fallskärmar från samma höjd. Den lilla föll på 1,8 s, 1,8 s och 2,4 s. Den stora föll på 2,5 s, 2,9 s och 3,0 s. Hur många sekunder skiljer det mellan medelvärdena?', 0.8,
    [[0.7,'Du har jämfört de minsta värdena. Vad blir medelvärdena?'],[1.1,'Du har jämfört värdena i mitten. Hur räknar man ut medelvärdet?'],[2.4,'2,4 är skillnaden mellan summorna. Vad måste du göra med varje summa?'],[0.6,'Du har jämfört de största värdena. Vad blir medelvärdena?'],[2.8,'Det är den stora fallskärmens medelvärde. Vad är skillnaden mot den lilla?']],
    ['Vilka två medelvärden behöver du?','Räkna ut summan för varje fallskärm och dela med antalet mätningar. Jämför sedan.'],
    'Liten: 1,8 + 1,8 + 2,4 = 6,0 och 6,0 : 3 = 2,0 s. Stor: 2,5 + 2,9 + 3,0 = 8,4 och 8,4 : 3 = 2,8 s. Skillnaden är 2,8 − 2,0 = 0,8 s.'),
  V('En grupp har släppt två lika stora fallskärmar av olika tyg, fem gånger var. Vilken slutsats håller bäst?', 'Mätningen visar ingen säker skillnad mellan tygen',
    [['Silke faller långsammast, för medelvärdet är störst','Hur stor är skillnaden mellan medelvärdena jämfört med hur mycket värdena varierar?'],['Tyget kan aldrig påverka hur en fallskärm faller','Hur många tyger har gruppen provat? Kan de säga ”aldrig”?']],
    ['Överlappar de två tygernas mätvärden varandra?','Jämför skillnaden mellan medelvärdena med avståndet mellan det lägsta och det högsta värdet.'],
    'Medelvärdena skiljer sig med 0,1 s. Men för samma tyg varierar tiderna med 0,6 s eller mer. En så liten skillnad kan vara en slump. Fler mätningar behövs.',
    TABELL('Fallets tid i sekunder', ['Tyg','Medel','Från – till'], [['Bomull','2,1','1,8 – 2,4'],['Silke','2,2','1,9 – 2,6']])),
  V('En grupp har hypotesen: ”Dubbelt så många varv ger dubbelt så många gem.” Diagrammet visar vad deras elektromagnet lyfte. Hur stämde hypotesen?', 'Den stämde från 20 till 40 varv men inte från 40 till 80',
    [['Den stämde hela vägen, för fler varv gav aldrig färre gem','Räcker det att det inte blir färre? Vad står det i hypotesen?'],['Den stämde inte alls, för två av staplarna är lika långa','Jämför 20 och 40 varv. Vad hände där?']],
    ['Vilka par av staplar visar en dubblering av antalet varv?','Jämför 20 med 40 varv och sedan 40 med 80 varv. Blev gemen dubbelt så många?'],
    'Från 20 till 40 varv ökade antalet från 5 till 10, alltså det dubbla. Från 40 till 80 varv ökade det från 10 till 15, och det är inte det dubbla. Ett mönster kan gälla i en del av mätningen men inte överallt.',
    STAPLAR('Vad elektromagneten lyfte', 'antal gem', 20, 5, [['20 varv', 5], ['40 varv', 10], ['60 varv', 15], ['80 varv', 15]])),
  V('En grupp mätte ljudet från en högtalare med samma ton och volym. På 1 m mätte de före lunch, när det var tyst. På 3 m mätte de under lunchen, när korridoren var full av elever. Båda gångerna visade mätaren 62 dB. Vad är den bästa tolkningen?', 'Avståndet kan ändå spela roll, för bakgrundsljudet ändrades',
    [['Avståndet spelar ingen roll, för mätaren visade samma värde','Var avståndet det enda som skilde mätningarna åt?'],['Mätaren är trasig, för ljud måste alltid bli svagare längre bort','Kan mätaren ha fångat upp något annat ljud än högtalarens?']],
    ['Vilka variabler var olika i de två mätningarna?','Mätaren känner av allt ljud i rummet. Vad mer än högtalaren hördes på 3 m?'],
    'Två saker ändrades: avståndet och ljudet från eleverna. Ljudet från högtalaren kan ha blivit svagare, medan ljudet från korridoren fyllde på. Gruppen behöver mäta igen när det är lika tyst.'),
  V('En grupp gör fallskärmar av samma tyg i olika storlekar. Nora ser ett problem: en större fallskärm väger också mer. Hur kan gruppen undersöka bara storleken?', 'Lägga till små vikter så att alla väger lika mycket',
    [['Byta till ett tunnare tyg på den största fallskärmen','Vilken ny variabel kommer in om tyget är olika?'],['Släppa de tyngre fallskärmarna från en lägre höjd','Vad händer med falltiden om höjden också är olika?']],
    ['Vilka två variabler ändras när fallskärmen blir större?','Den ena ska få ändras. Hur kan den andra göras lika för alla?'],
    'Storleken och massan ändras samtidigt. Om de mindre fallskärmarna får små vikter väger alla lika mycket. Då är massan en kontrollerad variabel, och bara storleken ändras.'),
  O('Fyra klasser har undersökt samma fråga på olika sätt. Ordna från det svagaste till det starkaste underlaget för en slutsats.', ['En variabel ändrades. Varje försök gjordes en gång.','En variabel ändrades. Varje försök gjordes fem gånger, och en annan klass fick samma mönster.','Två variabler ändrades samtidigt. Varje försök gjordes en gång.','En variabel ändrades. Varje försök gjordes fem gånger.'], 'CADB',
    ['Vilket fel gör att det inte går att veta vad som påverkade resultatet?','Titta först på antalet variabler, sedan på antalet mätningar. Vad gör ett resultat ännu säkrare än det?'],
    'I C går det inte att veta vilken variabel som gjorde skillnaden. A ändrar en sak men mäter bara en gång. D har flera mätningar. B har dessutom upprepats av andra med samma resultat.', 'Vilken klass kan inte veta vad som orsakade skillnaden? Vilken har kontrollerats av någon annan?'),
  V('En skiva av ull är 2 cm tjock och släpper igenom 60 dB från en ringklocka. En skiva av skumgummi är 4 cm tjock och släpper igenom 52 dB. Elias tror att det är materialet som gör skillnaden, inte tjockleken. Vilket försök prövar Elias tanke bäst?', 'Ull och skumgummi, båda 4 cm tjocka',
    [['Skumgummi som är 2 cm och 4 cm tjockt','Vilken variabel ändras där: materialet eller tjockleken?'],['Ull som är 4 cm och skumgummi som är 2 cm','Hur många variabler är olika då? Vad vet Elias efteråt?']],
    ['Vilken variabel måste vara lika för att Elias ska kunna pröva sin tanke?','Skriv upp material och tjocklek för varje förslag. I vilket är bara materialet olika?'],
    'Elias vill pröva materialet. Då måste tjockleken vara lika. Om skumgummi fortfarande dämpar bättre än ull stöder det Elias tanke. Om de dämpar lika bra var det troligen tjockleken som gjorde skillnaden.'),
];

omrade({
  arskurs:'8', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak8-variabler', spar:1, uppgift:P1[0] },
    { del:'fysik-ak8-variabler', spar:1, uppgift:P1[2] },
    { del:'fysik-ak8-variabler', spar:2, uppgift:P2[0] },
    { del:'fysik-ak8-variabler', spar:2, uppgift:P2[7] },
    { del:'fysik-ak8-variabler', spar:3, uppgift:P3[0] },
    { del:'fysik-ak8-variabler', spar:3, uppgift:P3[6] },
  ],
  delar:{
    'fysik-ak8-variabler': {
      titel:'Planera med variabler',
      forklaring:[
        'En [[variabel]] är något som kan ändras i en undersökning. Den [[oberoende variabeln|oberoende variabel]] är det du ändrar med flit. Den [[beroende variabeln|beroende variabel]] är det du mäter. De [[kontrollerade variablerna|kontrollerad variabel]] håller du lika hela tiden. En variabel kan vara ett tal, som längd, eller en sort, som material.',
        'Ändra bara en oberoende variabel i taget. Om två saker ändras samtidigt går det inte att veta vilken av dem som gjorde skillnaden. Ibland ändras något utan att man tänker på det, till exempel temperaturen i rummet.',
        'En [[hypotes]] säger vad du tror ska hända och varför. Den ska gå att pröva med en mätning: ”Ju …, desto …, eftersom …”.',
        'Mätvärden varierar alltid lite. Mät därför flera gånger och räkna ut [[medelvärdet|medelvärde]]. Är skillnaden mellan två medelvärden mindre än variationen i mätningarna kan den vara en slump. Slutsatsen gäller bara det du har mätt. Försöken i uppgifterna läser du om här. Egna försök gör ni i klassrummet med läraren.'],
      exempel:{ titel:'Exempel: Den svarta och den vita burken', steg:['Fråga: Blir vatten varmare i en svart burk än i en vit när en lampa lyser på burkarna?','Oberoende variabel: burkens färg. Beroende variabel: vattnets temperatur efter 20 minuter.','Kontrollerade variabler: samma sorts burk, lika mycket vatten, samma temperatur från början, samma lampa och samma avstånd.','Hypotes: Vattnet i den svarta burken blir varmast, eftersom svarta ytor tar upp mer av ljuset.','Gruppen mäter tre gånger för varje burk och räknar ut medelvärden innan de drar en slutsats.'] },
      ord:{ 'variabel':'Något som kan ändras i en undersökning.', 'oberoende variabel':'Det du ändrar med flit.', 'beroende variabel':'Det du mäter. Det beror kanske på den oberoende variabeln.', 'kontrollerad variabel':'Det du håller lika i alla försök.', 'hypotes':'Vad du tror ska hända och varför. Den ska gå att pröva.', 'medelvärde':'Summan av alla mätvärden delad med antalet.', 'elektromagnet':'En magnet av tråd som är lindad runt järn. Den är magnetisk när ström går i tråden.', 'solcell':'En skiva som gör om ljus till elektrisk energi.', 'decibel':'Enheten för hur starkt ett ljud är. Förkortas dB.' },
      antal:8, spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{ uppgift:'En grupp ska släppa kulor i en låda med torr sand. Varje kula gör en grop. Frågan är: Hur påverkar kulans massa hur bred gropen blir?\n\nSkriv en plan för undersökningen. Skriv 6–8 meningar.',
        checklista:['Jag skriver vilken variabel som är oberoende och vilken som är beroende.','Jag skriver minst två kontrollerade variabler.','Jag skriver en hypotes med ”eftersom”.','Jag har skrivit 6–8 meningar.'],
        exempel:'Den oberoende variabeln är kulans massa. Vi använder tre kulor som väger …',
        modell:{
          1:'Den oberoende variabeln är kulans massa. Den beroende variabeln är gropens bredd. Vi släpper alla kulor från samma höjd. Vi har samma sand och gör den slät före varje släpp. Vår hypotes är att en tyngre kula gör en bredare grop, eftersom den har mer energi. Vi släpper varje kula tre gånger och räknar ut medelvärdet.',
          2:'Den oberoende variabeln är kulans massa, och vi använder tre kulor med olika massa. Den beroende variabeln är gropens bredd, som vi mäter med linjal i millimeter. Alla kulor släpps från 50 cm höjd, och vi knuffar dem inte. Sanden ska vara torr, lika djup och slät före varje släpp. Hypotesen är att ju tyngre kulan är, desto bredare blir gropen, eftersom en tung kula har mer energi när den träffar sanden. Vi släpper varje kula fem gånger. Sedan räknar vi ut medelvärdet för varje kula och jämför dem.',
          3:'Vi ändrar kulans massa och mäter gropens bredd i millimeter. Massan är alltså den oberoende variabeln och bredden den beroende. Ett problem är att en tyngre kula av samma material också är större, och då ändras två variabler samtidigt. Därför använder vi hellre lika stora kulor av trä, glas och stål, så att bara massan skiljer sig åt. Höjden är 50 cm varje gång, och sanden är torr, lika djup och slät före varje släpp. Hypotesen är att ju tyngre kulan är, desto bredare blir gropen, eftersom en tyngre kula har mer energi att flytta sand med. Varje kula släpps fem gånger, och vi antecknar det lägsta och det högsta värdet vid sidan av medelvärdet. Om medelvärdena skiljer sig mindre än mätvärdena varierar kan vi inte säga att massan spelar roll.' } },
    },
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
