/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Område: Tekniska lösningar (teknik åk 8) */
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
/* Lästext och tabell. Lägg som sista argument. */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const r1 = n => Math.round(n * 10) / 10;
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}">${esc(t)}</text>`;
const PUNKT = (x, y, r = 4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="currentColor"/>`;
const SPETS = (x, y, u, v) => `<polygon points="${r1(x)},${r1(y)} ${r1(x - u * 9 - v * 5)},${r1(y - v * 9 + u * 5)} ${r1(x - u * 9 + v * 5)},${r1(y - v * 9 - u * 5)}" fill="currentColor"/>`;
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; return LIN(x1, y1, x2 - u * 9, y2 - v * 9) + SPETS(x2, y2, u, v); };
/* Böjd pil medsols runt (cx, cy). Vinklar i grader, 0 = rakt upp. */
const RUNT = (cx, cy, R, a, b) => { const P = g => [cx + R * Math.sin(g * Math.PI / 180), cy - R * Math.cos(g * Math.PI / 180)], [x1, y1] = P(a), [x2, y2] = P(b - 12), [x3, y3] = P(b), L = Math.hypot(x3 - x2, y3 - y2);
  return `<path d="M${r1(x1)} ${r1(y1)}A${R} ${R} 0 ${b - 12 - a > 180 ? 1 : 0} 1 ${r1(x2)} ${r1(y2)}" fill="none" stroke="currentColor" stroke-width="2"/>` + SPETS(x3, y3, (x3 - x2) / L, (y3 - y2) / L); };
const RUTA = (x, y, b, h, t = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${b}" height="${h}" rx="3" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>` + (t ? TXT(x + b / 2, y + h / 2 + 5, t) : '');
/* Kam: radien i pixlar är bas + h på en topp. toppar = [vinkel, …], bredd = halva toppens bredd i grader. Vinkel 0 = rakt upp. */
const KAM = (bas, h, toppar, bredd) => v => { let R = bas; toppar.forEach(t => { const d = Math.abs(((v - t) % 360 + 540) % 360 - 180); if (d < bredd) R = Math.max(R, bas + h * Math.cos(d / bredd * Math.PI / 2) ** 2); }); return R; };
const KAMBILD = (cx, cy, f, vrid = 0) => { let p = ''; for (let a = 0; a < 360; a += 4) { const R = f(a - vrid), g = a * Math.PI / 180; p += `${r1(cx + R * Math.sin(g))},${r1(cy - R * Math.cos(g))} `; }
  return `<polygon points="${p.trim()}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>` + PUNKT(cx, cy); };
/* Följare med spets rakt ovanför axeln */
const FOLJ = (cx, cy, R, langd = 40) => { const y = cy - R; return `<polygon points="${r1(cx)},${r1(y)} ${cx - 6},${r1(y - 11)} ${cx + 6},${r1(y - 11)}" fill="currentColor"/>` + LIN(cx, y - 11, cx, y - langd, 5); };
/* Vev och vevstake som driver en kolv åt höger. th i grader, 0 = rakt åt höger. */
const VEV = (cx, cy, r, l, th) => { const a = th * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), k = x + Math.sqrt(l * l - (y - cy) ** 2);
  return { x, y, k, bild:`<circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="none" stroke="currentColor" stroke-width="2"/>` + PUNKT(cx, cy) + LIN(cx, cy, x, y, 5) + LIN(x, y, k, cy, 5) + `<rect x="${r1(k)}" y="${cy - 14}" width="26" height="28" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>` + PUNKT(x, y, 5) + PUNKT(k, cy, 5) }; };
/* Kryss i rad: armarnas längd L, vinkel mot vågrätt i grader */
const SAX = (x0, y0, n, L, v) => { const w = L * Math.cos(v * Math.PI / 180), h = L * Math.sin(v * Math.PI / 180); let s = '';
  for (let i = 0; i < n; i++) { const x = x0 + i * w; s += LIN(x, y0, x + w, y0 + h, 4) + LIN(x, y0 + h, x + w, y0, 4) + PUNKT(x + w / 2, y0 + h / 2, 4); }
  for (let i = 0; i <= n; i++) s += PUNKT(x0 + i * w, y0, 4) + PUNKT(x0 + i * w, y0 + h, 4);
  return { s, w, h }; };
/* Rutor under varandra med pilar emellan */
const FLODE = (text, rutor) => SVG(rutor.length * 46 - 10, text, rutor.map((t, i) => RUTA(50, 4 + i * 46, 200, 28, t) + (i ? PIL(150, i * 46 - 13, 150, 3 + i * 46) : '')).join(''));

/* ---------- Del 1: Länkar och mekanismer ---------- */
const K1 = KAM(32, 19.2, [90], 60);
const EX = v => { const a = v * Math.PI / 180; return 11 * Math.cos(a) + Math.sqrt(26 * 26 - (11 * Math.sin(a)) ** 2); };
const DIAG = KAM(0, 1, [90, 270], 40);
const v1 = VEV(62, 62, 34, 100, 55), v3 = VEV(62, 62, 34, 100, 0);
const M1 = [
  V('Figuren visar en leksak i en låda. En vev sitter ihop med en stång som sticker upp genom ett hål. På stången sitter en groda. Någon vevar runt åt samma håll hela tiden. Hur rör sig grodan?', 'Upp och ner, om och om igen',
    [['Runt, åt samma håll som veven','Stången går genom ett hål. Kan den snurra runt med veven där?'],['Uppåt hela tiden, tills den lossnar','Vad gör vevens ände när den har passerat sin högsta punkt?']],
    ['Var är vevens ände när handtaget har gått ett halvt varv?','Följ stången med ögonen under ett helt varv. Hålet styr stången åt vilka håll?'],
    'Veven snurrar runt. Hålet gör att stången bara kan röra sig uppåt och neråt. Därför far grodan upp och ner en gång per varv.',
    SVG(200, 'En låda i genomskärning. Nere i lådan sitter ett hjul med en stång fäst nära kanten. Stången går upp till en andra stång, som går genom ett hål i lådans lock. Överst sitter en groda. En böjd pil visar att hjulet snurrar.',
      `<rect x="80" y="84" width="140" height="112" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="155" r="30" fill="none" stroke="currentColor" stroke-width="2"/>` + PUNKT(150, 155) + LIN(150, 155, 168, 143, 4) + LIN(168, 143, 150, 100, 4) + PUNKT(168, 143) + PUNKT(150, 100) + LIN(150, 100, 150, 52, 4)
      + `<ellipse cx="150" cy="40" rx="22" ry="14" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><circle cx="141" cy="25" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="159" cy="25" r="5" fill="none" stroke="currentColor" stroke-width="2"/>` + RUNT(150, 155, 37, 100, 200) + TXT(166, 78, 'hål', 'start') + TXT(236, 160, 'vev', 'start') + LIN(232, 156, 174, 145, 1))),
  V('På ett mikroskop vrider du på en ratt. Då flyttas bordet med provet rakt uppåt eller neråt. Vilka delar gör troligast om rörelsen?', 'Kugghjul och kuggstång',
    [['Kam, axel och en följare','En kam lyfter och släpper ner samma sak på varje varv. Gör bordet det?'],['Vev och vevstake','En vev vänder rörelsen två gånger på varje varv. Vänder bordet av sig självt?']],
    ['Vilken rörelse gör handen, och vilken rörelse gör bordet?','Bordet fortsätter åt samma håll så länge du vrider åt samma håll. Vilka delar kan ge det?'],
    'Ratten vrider ett kugghjul. Kuggarna griper i en rak stång med kuggar, och den flyttar bordet. Rotationen blir en rak rörelse.'),
  N('Figuren visar en kam och måtten från axeln ut till kanten. Kammen snurrar ett varv. En stång vilar på kanten rakt ovanför axeln. Hur många millimeter lyfts stången som mest?', 12,
    [[32,'Det är måttet från axeln till spetsen. Hur högt sitter stången redan när den vilar på den runda delen?'],[52,'Du har lagt ihop måtten. Vad är skillnaden mellan stångens högsta och lägsta läge?'],[20,'Det är stångens lägsta läge. Hur mycket högre kommer den?']],
    ['Hur långt från axeln är stången i sitt lägsta och i sitt högsta läge?','Jämför de två måtten i figuren.'],
    'Lägst är stången 20 mm från axeln och högst 32 mm. 32 − 20 = 12. Stången lyfts 12 mm.',
    SVG(150, 'En kam som liknar ett ägg. Från axeln till den runda kanten är det 20 millimeter. Från axeln till spetsen är det 32 millimeter. En stång vilar på kanten rakt ovanför axeln.', KAMBILD(130, 105, K1) + FOLJ(130, 105, 32, 90) + LIN(130, 105, 181, 105, 1.5, 'stroke-dasharray="4 3"') + LIN(130, 105, 98, 105, 1.5, 'stroke-dasharray="4 3"') + TXT(188, 110, '32 mm', 'start') + TXT(90, 110, '20 mm', 'end') + TXT(144, 30, 'stång', 'start'))),
  T('Två stela delar sitter ihop så att de kan vridas mot varandra. Det gör halvorna i en tång. Vad kallas stället där de sitter ihop?', 'led', ['leden','en led','ledpunkt','ledpunkten','vridpunkt','vridpunkten','gångjärn','ledgång'],
    [['skruv','En skruv kan hålla ihop delarna. Men vad heter stället där de kan vridas?'],['länkarm','Det är namnet på en av de stela delarna. Vad heter stället mellan dem?'],['axel','En axel kan sitta i stället. Vilket ord använder vi också om knät och armbågen?']],
    ['Vilket ord används också om knät och armbågen?','Ordet är kort. Det finns i förklaringen, i stycket om länkarmar.'],
    'Stället heter led. Där kan delarna vridas utan att lossna från varandra.', 'Tänk på kroppen: vad heter stället där armen kan böjas?'),
  V('En linjär rörelse går rakt. Vilken av de här rörelserna är linjär?', 'En låda dras ut ur en byrå',
    [['En gunga svänger på lekplatsen','Gungan följer en båge. Är en båge rak?'],['Ett blad snurrar i en mixer','Bladet går runt sin axel. Går det någonsin rakt?']],
    ['Vilken sak rör sig längs ett rakt streck?','Rita rörelsens väg i luften med ett finger.'],
    'Byrålådan glider rakt utåt. Gungan svänger i en båge, och mixerns blad roterar.'),
  V('Figuren visar en hopfällbar grind av länkarmar i kryss. Någon drar ut grinden så att den blir bredare. Vad händer med grindens höjd?', 'Den blir mindre',
    [['Den blir större','Armarna är lika långa hela tiden. Vad händer med dem när de vrids mot golvet?'],['Den är densamma','Titta på ett kryss. Kan det bli bredare utan att något annat ändras?']],
    ['Vad händer med vinkeln mellan två armar i ett kryss?','Tänk på en öppen sax. Jämför bredden och höjden när den öppnas mer.'],
    'Armarna vrids och hamnar mer på tvären. Krysset blir bredare men lägre. Armarna är lika långa hela tiden.',
    (() => { const g = SAX(58, 14, 4, 88, 60); return SVG(112, 'En grind av fyra kryss i rad. Länkarmarna sitter ihop i mitten av varje kryss och i ändarna. Två pilar pekar utåt, en åt vänster och en åt höger.', g.s + PIL(46, 52, 12, 52) + PIL(58 + 4 * g.w + 12, 52, 58 + 4 * g.w + 46, 52)); })()),
  V('Roterande betyder runt, och linjär betyder rakt. En stor borrmaskin i en verkstad står på golvet. Borren snurrar och sänks rakt ner i en planka. Vilka rörelser gör borren?', 'Både roterande och linjär',
    [['Bara roterande','Borren snurrar. Men hur kommer den djupare ner i plankan?'],['Bara linjär','Borren går rakt ner. Men vad gör den hela tiden på vägen?']],
    ['Vad gör borren samtidigt som den går neråt?','Titta på en rörelse i taget: en som skär i träet och en som flyttar borren.'],
    'Borren snurrar runt sin axel, och det är en roterande rörelse. Samtidigt flyttas den rakt neråt, och det är en linjär rörelse. En del kan alltså göra två rörelser på en gång.'),
  O('En papperskorg har en pedal. Den öppnas när någon trampar på pedalen. Ordna det som händer.',
    ['En stång på baksidan skjuts uppåt.','Foten trycker ner pedalen.','Locket fälls uppåt och öppnas.','En länkarm under korgen vrids och trycker på stången.'], 'BDAC',
    ['Var börjar rörelsen?','Följ rörelsen från golvet och uppåt. Vilken del rör vid nästa del?'],
    'Foten trycker på pedalen (B). Länkarmen under korgen vrids (D). Den skjuter upp stången (A), och stången öppnar locket (C).',
    'Varje del måste få sin rörelse av en annan del. Vilken del sitter närmast foten?'),
  N('Figuren visar en vev som driver en kolv. Kolven vänder längst till höger och längst till vänster. Avståndet mellan vändlägena är två gånger vevarmens längd. Hur många centimeter är det?', 14,
    [[7,'Det är vevarmens längd. Hur långt flyttas vevens ände från höger sida till vänster sida?'],[28,'Så långt rör sig kolven fram och tillbaka under ett helt varv. Hur långt är det från det ena vändläget till det andra?'],[9,'Du har adderat 2. Vad betyder ”två gånger” längden?']],
    ['Hur lång är vevarmen i figuren?','Vevens ände går från längst till höger till längst till vänster. Hur många vevarmar ryms på den sträckan?'],
    'Vevarmen är 7 cm. 2 · 7 = 14. Kolven rör sig 14 cm mellan vändlägena.',
    SVG(136, 'Ett hjul med en vevarm som är 7 centimeter lång. En vevstake går från vevarmens ände till en kolv, som glider mellan två raka väggar.', v1.bild + LIN(140, 46, 262, 46, 2) + LIN(140, 78, 262, 78, 2) + TXT(66, 129, 'vevarm 7 cm') + LIN(62, 115, 70, 52, 1) + TXT(200, 100, 'kolv'))),
];
const KAMTRE = ['A','B','C'].map((b, i) => [b, 55 + i * 95, [KAM(24, 0, [], 1), KAM(18, 16, [0], 35), KAM(20, 11, [0, 120, 240], 40)][i]]);
const M2 = [
  V('En modell visar en haj som ligger stilla nästan hela tiden. En gång per varv hoppar den upp snabbt. Hajen sitter på en stång som vilar på en kam. Vilken kam i figuren passar?', 'Kam B',
    [['Kam A','Kam A är helt rund, och axeln sitter i mitten. Vad händer med stången då?'],['Kam C','Hur många gånger per varv lyfter kam C stången?']],
    ['Hur många toppar ska kammen ha om hajen hoppar en gång per varv?','Den runda delen av en kam håller stången stilla. Vilken kam har både en lång rund del och en topp?'],
    'Kam B är rund nästan hela varvet, så hajen ligger stilla. Toppen lyfter stången en gång per varv.',
    SVG(100, 'Tre kammar, alla med axeln markerad. A är en cirkel med axeln i mitten. B är rund men har en smal topp. C har tre toppar med lika långt avstånd.', KAMTRE.map(([b, x, f]) => KAMBILD(x, 46, f) + TXT(x, 96, b)).join(''))),
  N('Ett kugghjul med 24 kuggar griper i en kuggstång. På kuggstången är det 3 mm från en kugg till nästa. Kugghjulet snurrar ett varv. Hur många millimeter flyttas kuggstången?', 72,
    [[8,'Du har delat. Varje kugg flyttar stången en liten bit. Hur många sådana bitar blir det på ett varv?'],[27,'Du har adderat. Hur långt flyttas stången av två kuggar, och av tre?'],[24,'Det är antalet kuggar. Hur långt flyttar varje kugg stången?']],
    ['Hur långt flyttas stången när hjulet vrids en enda kugg?','På ett varv griper hjulets alla kuggar i stången, en i taget.'],
    'Varje kugg flyttar stången 3 mm. På ett varv passerar 24 kuggar. 24 · 3 = 72. Stången flyttas 72 mm.'),
  V('En gammal slipsten drivs med foten. Foten trampar en bräda upp och ner. En stång från brädan sitter fast i en vev på stenens axel. Vad gör mekanismen?', 'Fram och tillbaka blir roterande',
    [['Roterande blir fram och tillbaka','Vad är det foten gör, och vad är det stenen gör? Vilken rörelse kommer först?'],['Linjär blir fram och tillbaka','Hur rör sig en slipsten som används?']],
    ['Vilken rörelse går in i mekanismen, och vilken kommer ut?','Skriv först hur foten rör sig. Skriv sedan hur stenen rör sig.'],
    'Fotens rörelse upp och ner är en rörelse fram och tillbaka. Veven gör om den, så att stenen roterar.'),
  V('En domkraft lyfter en bil vid däckbyte på en verkstad. Mekanikern vrider veven många varv. Bilen lyfts bara några centimeter. Varför är mekanismen gjord så?', 'Handens långa väg ger en stor kraft på bilen',
    [['Många varv gör att bilen väger mindre än förut','Ändras bilens tyngd när den lyfts? Vad är det som ändras?'],['Veven ger både längre väg och större kraft','Hur lång är bilens väg jämfört med handens?']],
    ['Jämför hur långt handen rör sig med hur långt bilen rör sig. Vad får man i utbyte?','Kraft gånger väg är ungefär lika stort in och ut.'],
    'Handen rör sig långt med liten kraft. Bilen rör sig kort, men med stor kraft. En lång väg har bytts mot större kraft.'),
  V('Figuren visar armen till en skrivbordslampa. Två lika långa länkarmar sitter bredvid varandra, med leder i båda ändar. Någon lyfter armen. Hur står lampans fäste då?', 'Upprätt, precis som förut',
    [['Det lutar mer ju högre det lyfts','Vad skulle hända om det bara fanns en arm? Vad ändrar den andra armen?'],['Det snurrar runt ett helt varv','Fästet hålls av två leder. Kan det snurra fritt?']],
    ['Vilken form bildar de två armarna, väggen och lampans fäste?','I en parallellogram är motstående sidor alltid parallella. Vilken sida sitter fast i väggen?'],
    'Armarna, väggen och fästet bildar en parallellogram. Fästet är därför alltid parallellt med väggen. Lampan pekar åt samma håll i alla lägen.',
    (() => { const a = -20 * Math.PI / 180, x = 40, L = 150, dx = L * Math.cos(a), dy = L * Math.sin(a); return SVG(150, 'En vägg till vänster. Två lika långa länkarmar går parallellt snett uppåt från väggen till ett lodrätt fäste. Det sitter en led i varje ände av armarna. En lampa sitter på fästet.', LIN(30, 20, 30, 146, 6) + LIN(30, 85, x, 85, 4) + LIN(30, 125, x, 125, 4) + LIN(x, 85, x + dx, 85 + dy, 5) + LIN(x, 125, x + dx, 125 + dy, 5) + LIN(x + dx, 85 + dy, x + dx, 125 + dy, 5) + [[x, 85], [x, 125], [x + dx, 85 + dy], [x + dx, 125 + dy]].map(p => PUNKT(...p, 5)).join('') + `<polygon points="${r1(x + dx)},${r1(100 + dy)} ${r1(x + dx + 50)},${r1(92 + dy)} ${r1(x + dx + 50)},${r1(122 + dy)}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>` + TXT(46, 26, 'vägg', 'start') + TXT(130, 140, 'länkarmar')); })()),
  V('En klass har gjort en modell av en skjutdörr. En motor snurrar ett kugghjul, och kugghjulet flyttar en kuggstång på dörren. Motorn kan bara snurra åt ett håll. Dörren öppnas, men sedan går den inte att stänga. Vad måste ändras?', 'Motorn måste kunna snurra åt båda hållen',
    [['Kuggstången måste göras längre i båda ändarna','Vad händer med en längre kuggstång när motorn fortsätter åt samma håll?'],['Kugghjulet måste få fler kuggar','Fler kuggar ändrar hur långt dörren går per varv. Ändras riktningen?']],
    ['Åt vilket håll går en kuggstång när kugghjulet byter riktning?','Jämför med en vev. Vilken av mekanismerna vänder av sig själv?'],
    'En kuggstång vänder inte av sig själv. När motorn byter håll går stången tillbaka, och dörren stängs.'),
  T('En skiva med ojämn kant snurrar på en axel. En stång vilar på kanten och lyfts när kanten buktar ut. Skivan heter kam. Vad heter stången?', 'följare', ['följaren','en följare','kamföljare','kamföljaren','lyftare','ventillyftare','stötstång','följarstång'],
    [['vevstake','En vevstake sitter fast med en led. Vad heter stången som bara vilar på kammen?'],['kolv','En kolv kan drivas av en stång. Men vad gör den här stången hela tiden med kammens kant?'],['kuggstång','En kuggstång har kuggar. Har den här stången det?']],
    ['Vad gör stången med kammens kant hela varvet?','Ordet är bildat av ett verb. Det finns i förklaringen, i samma stycke som kammen.'],
    'Stången heter följare. Den följer kammens kant, så kammens form bestämmer hur stången rör sig.', 'Stången har kontakt med kanten hela tiden. Vilket ord i förklaringen beskriver det?'),
  O('Samma runda skiva visas i fyra lägen. Axeln sitter inte i mitten av skivan. Ordna lägena efter hur högt stången sitter. Börja med det lägsta.',
    ['','','',''], 'CADB',
    ['Hur långt är det från axeln rakt upp till kanten i varje läge?','Axeln är den svarta pricken. Den ligger på samma höjd i alla fyra bilderna. Jämför stängernas spetsar.'],
    'Stången sitter lägst när axeln är nära den kant som är överst (C). Den sitter högst när axeln är långt från den kanten (B). Ordningen är C, A, D, B.',
    'Titta bara på stångens spets. Hur långt är det från spetsen ner till den svarta pricken i varje läge?',
    SVG(140, 'En rund skiva i fyra lägen, A till D. Axeln, en svart prick, sitter en bit från skivans mitt. En stång vilar på kanten rakt ovanför axeln. I A är det lite längre från axeln upp till kanten än i C. I D är det längre än i A. I B är det längst.', [['A', 112], ['B', 0], ['C', 180], ['D', 62]].map(([b, vr], i) => { const x = 40 + i * 74; return KAMBILD(x, 82, EX, vr) + FOLJ(x, 82, EX(-vr), 32) + TXT(x, 136, b); }).join(''))),
  N('En griptång med saxlänk plockar upp skräp. Den har 5 kryss. När handtaget trycks in blir varje kryss 4 cm längre. Hur många centimeter längre blir hela saxlänken?', 20,
    [[4,'Så mycket längre blir ett enda kryss. Vad händer med de andra kryssen samtidigt?'],[9,'Du har adderat. Kryssen sitter efter varandra. Hur mycket längre blir två kryss tillsammans?']],
    ['Vad händer med de andra kryssen när ett kryss blir längre?','Rita kryssen i rad och skriv ökningen under varje kryss.'],
    'Alla kryssen ändras samtidigt. 5 · 4 = 20. Hela länken blir 20 cm längre.'),
];
const M3 = [
  N('I en griptång trycker handen med kraften 90 newton (N), och handtaget rör sig 3 cm. Spetsen rör sig 18 cm. Kraft gånger väg är lika stort in och ut, om vi bortser från friktion. Hur stor är kraften vid spetsen i newton?', 15,
    [[270,'Det är kraft gånger väg vid handtaget. Hur stor kraft ger samma tal när vägen är 18 cm?'],[540,'Blir kraften större eller mindre när spetsen rör sig längre än handen?'],[5,'Du har delat 90 med 18. Vilken väg rörde sig handtaget?'],[30,'Du har delat 90 med 3. Hur många gånger så lång är spetsens väg som handtagets?']],
    ['Hur många gånger så lång är spetsens väg som handtagets väg?','Räkna ut kraft gånger väg vid handtaget. Samma tal ska gälla vid spetsen.'],
    'Vid handtaget: 90 · 3 = 270. Vid spetsen: kraften gånger 18 ska också bli 270. 270 / 18 = 15. Kraften är 15 N.'),
  V('Diagrammet visar hur högt en stång lyfts när en kam snurrar ett varv. Vilken kam ger diagrammet?', 'Kam C',
    [['Kam A','Hur många gånger lyfts stången i diagrammet? Hur många toppar har kam A?'],['Kam B','Kam B har tre toppar. Hur många toppar har kurvan?']],
    ['Hur många gånger per varv lyfts stången i diagrammet?','Varje topp på kammen ger en topp på kurvan. Räkna båda.'],
    'Kurvan har två toppar med lika långt emellan. Kam C har två toppar mitt emot varandra. Mellan topparna är kammen rund, så där ligger stången stilla.',
    (() => { const X = v => 40 + v / 360 * 230, Y = h => 86 - h * 50; let p = ''; for (let v = 0; v <= 360; v += 5) p += `${v ? 'L' : 'M'}${r1(X(v))} ${r1(Y(DIAG(v)))}`; const K = [['A', KAM(18, 14, [0], 40)], ['B', KAM(19, 12, [0, 120, 240], 40)], ['C', KAM(18, 14, [90, 270], 40)]];
      return SVG(224, 'Ett diagram över stångens höjd under ett varv. Kurvan är låg, går upp till en topp efter ett kvarts varv, är låg igen efter ett halvt varv, går upp till en lika hög topp efter tre kvarts varv och blir sedan låg. Under diagrammet finns tre kammar. A har en topp, B har tre toppar och C har två toppar mitt emot varandra.', LIN(40, 24, 40, 90) + LIN(40, 90, 276, 90) + `<path d="${p}" fill="none" stroke="currentColor" stroke-width="3"/>` + TXT(8, 16, 'Stångens höjd', 'start') + TXT(158, 110, 'ett varv') + K.map(([b, f], i) => KAMBILD(55 + i * 95, 160, f) + TXT(55 + i * 95, 216, b)).join('')); })()),
  V('Figuren visar en vev och en kolv i ett särskilt läge. Vevarmen och vevstaken ligger i en rak linje. Hjulet står stilla. Någon trycker på kolven i pilens riktning, men hjulet börjar inte snurra. Varför?', 'Kraften går rakt mot axeln och kan inte vrida den',
    [['Vevstaken är för lång för att hjulet ska kunna snurra','Samma vevstake fungerar i andra lägen. Vad är särskilt med just det här läget?'],['Kolven kan bara dra, inte trycka','En stel vevstake kan både dra och trycka. Åt vilket håll pekar kraften?']],
    ['Åt vilket håll pekar kraften jämfört med hjulets axel?','Tänk på en dörr. Vad händer om du trycker på dörrens kant, rakt in mot gångjärnen?'],
    'För att vrida ett hjul måste kraften gå vid sidan av axeln. Här pekar den rakt mot axeln. Läget kallas dödläge. Ett tungt svänghjul som redan snurrar tar veven förbi det.',
    SVG(136, 'Ett hjul med en vevarm som pekar rakt åt höger. Vevstaken fortsätter i samma raka linje till en kolv. En pil trycker på kolven från höger, rakt mot hjulets axel.', v3.bild + LIN(178, 44, 262, 44, 2) + LIN(178, 80, 262, 80, 2) + PIL(284, 62, 226, 62) + TXT(66, 129, 'hjul') + TXT(212, 104, 'kolv'))),
  V('En kam lyfter en stång som vilar på den. När maskinen går långsamt fungerar allt. När den går fort hinner stången inte ner innan nästa topp kommer. Vilken ändring löser problemet?', 'En fjäder som trycker stången mot kammen',
    [['En längre stång så att den når högre upp','Problemet är att stången inte hinner ner. Påverkar längden det?'],['En kam med fler toppar på samma varv','Då kommer nästa topp ännu tidigare. Vad behöver stången i stället?']],
    ['Vad är det som får stången att gå ner igen?','Kammen kan bara trycka uppåt. Något annat måste trycka neråt, och det måste gå fort.'],
    'Kammen lyfter stången men drar inte ner den. En fjäder trycker tillbaka den snabbt, så att den har kontakt med kammen hela tiden.'),
  V('Rima säger: ”Jag byter till en vevarm som är dubbelt så lång. Då rör sig kolven dubbelt så långt, och den trycker lika hårt.” Motorn är densamma. Vad är fel?', 'Kolven trycker med mindre kraft när vägen blir längre',
    [['Kolven rör sig lika långt med båda vevarmarna','Vevarmens ände går i en cirkel. Vad händer med cirkeln när armen blir längre?'],['Kolven trycker med större kraft när vevarmen blir längre','Motorn är densamma. Kan man få både längre väg och större kraft från den?']],
    ['Vilken del av det Rima säger handlar om väg, och vilken del handlar om kraft?','Kraft gånger väg är ungefär lika stort före och efter bytet.'],
    'Rima har rätt om vägen. Men samma motor kan inte ge både dubbelt så lång väg och lika stor kraft. Kraften blir ungefär hälften.'),
  N('En kam med 3 toppar sitter på en motor som snurrar 40 varv per minut. Varje topp lyfter en liten hammare, som sedan faller och slår ett slag. Hur många slag blir det på en halv minut?', 60,
    [[120,'Så många slag blir det på en hel minut. Hur många blir det på en halv?'],[20,'Det är antalet varv på en halv minut. Hur många slag blir det på varje varv?'],[40,'Det är antalet varv på en minut. Vad händer på varje varv?']],
    ['Hur många slag blir det på ett varv?','Räkna först ut hur många varv motorn gör på en halv minut.'],
    'På en halv minut snurrar motorn 40 / 2 = 20 varv. Varje varv ger 3 slag. 20 · 3 = 60.'),
  V('En lucka i en maskin ska skjutas 25 cm rakt åt sidan. Den ska kunna stanna var som helst på vägen. Tabellen visar tre färdiga mekanismer. Vilken passar bäst?', 'Mekanism 3',
    [['Mekanism 1','Hur långt räcker rörelsen i mekanism 1? Hur långt ska luckan gå?'],['Mekanism 2','Mekanism 2 når tillräckligt långt. Men klarar den båda kraven?']],
    ['Vilka två krav ska mekanismen klara?','Stryk först de mekanismer som inte når 25 cm. Pröva sedan det andra kravet.'],
    'Mekanism 1 når bara 4 cm. Mekanism 2 når 30 cm men vänder på varje varv och stannar säkert bara i ändlägena. Mekanism 3 klarar båda kraven.',
    TABELL('Tre mekanismer (skrivet för övningen)', ['Mekanism','Längsta väg','Stannar säkert'], [['1. Kam','4 cm','högst upp och längst ner'],['2. Vev','30 cm','i ändlägena'],['3. Kuggstång','60 cm','var som helst']])),
  O('En mekanisk fågel flaxar när någon vevar. Kammen sitter på samma axel som veven. Ordna rörelsens väg genom mekanismen.',
    ['Följaren trycks uppåt.','Vingen fälls ut.','Handen vrider veven.','En länkarm vid fågelns kropp vrids runt sin led.','Kammens topp kommer fram under följaren.'], 'CEADB',
    ['Vad startar alla rörelser?','Fråga vid varje rad: Vilken annan del måste ha rört sig först?'],
    'Handen vrider veven och axeln (C). Då kommer kammens topp fram (E) och lyfter följaren (A). Följaren trycker på länkarmen (D), och länkarmen fäller ut vingen (B).',
    'Vilken del sitter på samma axel som veven? Vilken del rör den vid?'),
  V('En grupp har ritat en vev, en vevstake och en kolv. Figuren visar måtten. Kolven glider i ett rakt rör till höger om axeln. Vad händer när någon försöker veva?', 'Hjulet fastnar innan det har gått ett helt varv',
    [['Kolven rör sig längre än i en vanlig vev','Kolven sitter ihop med vevstaken. Räcker vevstaken när veven pekar rakt upp?'],['Hjulet snurrar runt, men kolven står stilla','Kolven sitter ihop med hjulet. Kan hjulet röra sig utan att kolven påverkas?']],
    ['Vilken del är längst, vevarmen eller vevstaken?','Tänk dig att vevarmen pekar rakt upp. Når vevstaken ner till kolvens linje?'],
    'När vevarmen pekar rakt upp är dess ände 5 cm ovanför kolvens linje. Vevstaken är bara 3 cm och når inte ner. Därför tar det stopp. Vevstaken måste vara längre än vevarmen.',
    (() => { const w = VEV(80, 72, 50, 30, 25); return SVG(150, 'Ett hjul med en vevarm som är 5 centimeter lång. Vevstaken är 3 centimeter lång och går från vevarmens ände till en kolv till höger om hjulet.', w.bild + TXT(80, 144, 'vevarm 5 cm') + LIN(82, 130, 98, 66, 1) + TXT(180, 34, 'vevstake 3 cm', 'start') + LIN(178, 32, 140, 58, 1) + TXT(w.k + 13, 106, 'kolv')); })()),
];

/* ---------- Del 2: Från skog till mjölkpaket ---------- */
const S1 = [
  V('En påse av brunt papper ska tillverkas. Vad börjar tillverkningen med?', 'Trä från till exempel gran och tall',
    [['Papper som ligger på en stor rulle','Papperet är redan bearbetat. Vad är det gjort av?'],['Lim som håller ihop påsens botten','Limmet behövs i slutet. Vad är själva påsen gjord av?']],
    ['Vad fanns före papperet?','Gå baklänges från påsen till papperet, och sedan ett steg till.'],
    'Papper görs av träfibrer. Därför börjar tillverkningen med trä. Papperet på rullen är ett steg på vägen.'),
  V('Figuren visar de första stegen i en kartongfabrik. Vad kommer ut ur kokaren?', 'En blöt gröt av fibrer',
    [['Tunna skivor av torrt trä','Flisen kokas i vätska. Är den torr efteråt?'],['Färdiga ark av kartong','Vad måste göras med något blött innan det kan bli ett torrt ark?']],
    ['Vad händer med träbitar som kokas länge i en vätska?','Kokningen löser upp det som håller ihop träets fibrer.'],
    'När flisen kokas lossnar fibrerna från varandra. Det blir en blöt gröt som kallas massa. Den torkas senare till kartong.',
    FLODE('Fyra rutor under varandra med pilar emellan: stockar, barken tas bort, stockarna huggs till flis, flisen kokas. Den sista pilen går till en ruta med ett frågetecken.', ['stockar','barken tas bort','huggs till flis','flisen kokas','?'])),
  O('En låda av wellpapp är gjord av tre lager papper. Det mittersta är vågigt. Ordna stegen.',
    ['Två släta papper limmas på det vågiga.','Massan pressas och torkas till papper på rullar.','Skivorna skärs till och viks till lådor.','Ett av papperen pressas mellan två rullar med vågig yta och blir vågigt.'], 'BDAC',
    ['Vad måste finnas innan något kan bli vågigt?','Fråga vid varje rad: Vad använder man i det här steget, och var kom det ifrån?'],
    'Först görs papperet (B). Sedan blir ett papper vågigt (D). De släta papperen limmas på (A). Till sist skärs och viks lådan (C).',
    'Kan man limma på det vågiga papperet innan det är vågigt? Vilken rad gör papperet?'),
  V('Figuren visar väggen i ett juicepaket, förstorad från sidan. Vilket lager gör att paketet står stadigt och är styvt?', 'Lager B, kartongen',
    [['Lager A, plasten på utsidan','Plasten är tunn som en påse. Kan en tunn plastpåse stå själv?'],['Lager C, plasten på insidan','Vad är plasten på insidan till för?']],
    ['Vilket lager är tjockast?','Jämför med en plastpåse och en skokartong. Vilken av dem står utan stöd?'],
    'Kartongen är tjock och styv, så den bär paketet. Plasten är mycket tunn. Den håller juicen inne och fukten ute.',
    SVG(136, 'Tre lager bredvid varandra. A är ett tunt lager plast på utsidan. B är ett tjockt lager kartong. C är ett tunt lager plast på insidan, mot juicen.', `<rect x="90" y="10" width="10" height="84" fill="none" stroke="currentColor" stroke-width="2"/><rect x="100" y="10" width="70" height="84" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><rect x="170" y="10" width="10" height="84" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(95, 112, 'A') + TXT(135, 112, 'B') + TXT(175, 112, 'C') + TXT(82, 56, 'utsida', 'end') + TXT(190, 56, 'juice', 'start') + TXT(135, 56, 'kartong') + TXT(95, 128, 'plast') + TXT(175, 128, 'plast'))),
  T('Glas börjar med sand. Stål börjar med järnmalm. Papper börjar med trä. Vad kallas det material som man börjar med?', 'råvara', ['råvaran','råvaror','en råvara','råmaterial','råmaterialet','råämne'],
    [['produkt','Det är det färdiga i slutet. Vad heter det som finns allra först?'],['material','Det är ett material, men vilket ord betyder att det ännu inte är bearbetat?'],['massa','Massa är ett steg på vägen till papper. Vad heter det man börjar med?']],
    ['Vilket ord i förklaringen betyder det man börjar med?','Första delen av ordet betyder ungefär obearbetad, som i mat som inte är tillagad.'],
    'Ordet är råvara. Råvaran kommer från naturen och bearbetas till en produkt.', 'Titta i första stycket i förklaringen. Vad heter det som finns före alla steg?'),
  V('Ett sågverk gör plankor av runda stockar. Då blir det mycket sågspån. Spånet pressas till små stavar, som kallas pellets och kan eldas i en panna. Vad är spånet för sågverket?', 'Något som blir över men är till nytta',
    [['Skräp som måste läggas på en tipp','Vad händer med spånet enligt texten?'],['Det som sågverket främst vill tillverka','Varför sågar man stockarna? Är det för spånets skull?']],
    ['Vad ville sågverket göra, och vad blev över?','Läs vad spånet används till. Kastas det, eller kommer det till användning?'],
    'Sågverket vill göra plankor. Spånet blir över, men det kan säljas som pellets. Sådant kallas en restprodukt.'),
  N('Ett sågverk sågar 100 kg stock. Det blir 50 kg plankor och 35 kg flis. Resten är bark och spån. Hur många kilogram är resten? (Skrivet för övningen.)', 15,
    [[85,'Det är plankorna och flisen tillsammans. Hur mycket är kvar av 100 kg?'],[50,'Du har bara räknat bort plankorna. Vad mer ska räknas bort?'],[65,'Du har bara räknat bort flisen. Vad mer ska räknas bort?']],
    ['Hur mycket väger plankorna och flisen tillsammans?','Allt som sågas finns kvar någonstans. Delarna ska bli 100 kg tillsammans.'],
    '50 + 35 = 85 och 100 − 85 = 15. Bark och spån väger 15 kg.'),
  V('En lastbil från en kartongfabrik kommer till ett mejeri. Vad har den troligen med sig?', 'Tryckt kartong som ska vikas till paket',
    [['Färdiga paket som redan är fyllda med mjölk','Var finns mjölken, på kartongfabriken eller på mejeriet?'],['Flis som ska kokas till massa','Var ligger kokaren, på mejeriet eller på fabriken?']],
    ['Vad gör man på ett mejeri, och vad gör man på en kartongfabrik?','Dela upp stegen: vem gör kartongen, och vem har mjölken?'],
    'Kartongfabriken gör och trycker kartongen. Mejeriet viker den till paket och fyller dem med mjölk.'),
  V('En fabrik använder vatten från en å. Vattnet renas innan det släpps ut igen. Klassen läser en tabell med prover från samma dag. Vad visar den?', 'Ån var lika ren nedanför fabriken som ovanför',
    [['Fabriken hade inte använt något vatten den dagen','Säger tabellen hur mycket vatten fabriken använde?'],['Vattnet inne i fabriken var lika rent som ån','Vilken siffra hör till vattnet före reningen?']],
    ['Vilka två rader i tabellen handlar om ån?','Jämför raden ovanför fabriken med raden nedanför.'],
    'Både ovanför och nedanför fabriken fanns 4 mg fibrer per liter. Vattnet före reningen hade 300 mg. Reningen fungerade den dagen.',
    TABELL('Fibrer i vattnet (skrivet för övningen)', ['Plats','Fibrer per liter'], [['Ån, ovanför fabriken','4 mg'],['I fabriken, före reningen','300 mg'],['Ån, nedanför fabriken','4 mg']])),
];
const S2 = [
  V('Figuren visar ett kretslopp för pappersförpackningar. Vilket steg saknas vid frågetecknet?', 'Insamling och sortering',
    [['Plantering av nya träd','Fibrerna finns redan i de använda förpackningarna. Hur kommer de tillbaka till fabriken?'],['Fyllning av paketen på mejeriet','Förpackningen är redan använd. Vad måste hända med den nu?']],
    ['Var finns förpackningen när den är tom?','Titta på rutorna före och efter frågetecknet. Hur kommer förpackningen från hemmet till fabriken?'],
    'Den använda förpackningen måste samlas in och sorteras. Annars kan fabriken inte använda fibrerna igen, och kretsloppet bryts.',
    SVG(190, 'Fyra rutor i en ring med pilar medsols: fabriken gör papper, papperet blir förpackningar, förpackningen används, och en ruta med ett frågetecken. Från frågetecknet går en pil tillbaka till fabriken.', RUTA(90, 6, 120, 34, 'fabrik: papper') + RUTA(176, 78, 120, 34, 'ny förpackning') + RUTA(90, 150, 120, 34, 'används') + RUTA(4, 78, 120, 34, '?') + PIL(212, 28, 236, 75) + PIL(236, 115, 212, 164) + PIL(88, 164, 64, 115) + PIL(64, 75, 88, 28))),
  N('Ett massabruk kokar 240 ton torr ved. Av den blir 45 procent massa. Resten löses upp i kokvätskan. Hur många ton löses upp? (Skrivet för övningen.)', 132,
    [[108,'Det är massan. Hur mycket av veden är kvar till vätskan?'],[195,'Du har räknat 240 − 45. Men 45 är procent. Hur många ton är 45 procent av 240?'],[55,'Det är hur många procent som löses upp. Hur många ton är det?']],
    ['Hur många procent av veden blir inte massa?','Räkna först ut 1 procent eller 10 procent av 240 ton.'],
    '100 − 45 = 55 procent löses upp. 10 procent av 240 är 24 och 5 procent är 12. 5 · 24 + 12 = 132 ton.'),
  V('I trä sitter fibrerna ihop med ett ämne som heter lignin. När flisen kokas löses ligninet upp i kokvätskan. Sedan eldas vätskan i en särskild panna. Vad får fabriken ut av det?', 'Värme och el, och kemikalier till nästa kok',
    [['Fler fibrer, som gör kartongen tjockare','Fibrerna är redan bortsilade. Vad händer med något som eldas?'],['Rent dricksvatten, som säljs till staden','Vätskan innehåller lignin och kemikalier. Vad blir det när den brinner?']],
    ['Vad får man när ett ämne från trä brinner?','Kemikalierna i kokvätskan brinner inte upp. Vad kan man göra med dem?'],
    'Ligninet brinner och ger energi som fabriken använder. Kemikalierna blir kvar och kan användas i nästa kok.'),
  V('En äggkartong görs ofta av returpapper. Ett mjölkpaket görs mest av ny fiber från skogen. Vad är det bästa skälet till skillnaden?', 'Nya fibrer är längre och ger starkare kartong',
    [['Returpapper kan bara användas en enda gång till','Papper kan återvinnas flera gånger. Vad händer med fibrerna varje gång?'],['Ägg väger mindre än ett paket med mjölk','Tyngden spelar roll. Men vad är det i materialet som gör det starkt?']],
    ['Vad händer med fibrerna när papper återvinns?','Jämför vad de två förpackningarna måste tåla: vikt, fukt och stötar.'],
    'När papper återvinns blir fibrerna kortare. Det räcker för en äggkartong, som ska dämpa stötar. Ett mjölkpaket måste vara starkt och tåla fukt.'),
  V('En soppa ska kunna stå på en hylla i flera månader utan kylskåp. Ljus och syre förstör soppan. Vätskan får inte heller läcka ut. Vad behöver förpackningen enligt tabellen?', 'Kartong, plast och aluminium',
    [['Kartong med plast på båda sidor','Läs raden för plast. Stoppar den både ljus och syre?'],['Kartong med aluminium på insidan','Läs raden för aluminium. Vad behövs mellan aluminiumet och kartongen?']],
    ['Vilka tre saker måste stoppas?','Läs en rad i taget och pröva varje svar mot kraven. Läs också det som står under tabellen.'],
    'Aluminiumet stoppar ljus och syre. Plasten håller tätt och limmar ihop lagren. Kartongen gör paketet styvt.',
    { figure: TABELL('Tre lager', ['Material','Stoppar','Uppgift'], [['Kartong','lite ljus','gör styv'],['Plast','vätska','tätar och limmar'],['Aluminium','ljus och syre','skyddar']]).figure + TEXT(null, 'Aluminiumet sitter mellan lager av plast. Utan plast fäster det inte vid kartongen.').figure }),
  T('När man gör massa blir det bark och kokvätska över. När man sågar plankor blir det spån. Allt det går att använda till något annat. Vad kallas sådant som blir över men är till nytta?', 'restprodukt', ['restprodukter','restprodukten','en restprodukt','biprodukt','biprodukter','sidoprodukt','sidoström','sidoströmmar'],
    [['avfall','Avfall är sådant som ingen använder. Vad heter det när det kommer till nytta?'],['råvara','Det kan bli råvara i en annan fabrik. Men vad kallas det i fabriken där det blev över?'],['produkt','Det är det fabriken ville göra. Vilket ord betyder att det blev över?']],
    ['Vilket ord i förklaringen är motsatsen till avfall?','Ordet består av två delar. En av dem betyder det som är kvar.'],
    'Det kallas restprodukt eller biprodukt. Fabriken kan elda, sälja eller använda den i stället för att slänga den.', 'Titta i tredje stycket i förklaringen. Vad skiljer det från avfall?'),
  O('Tomma dryckeskartonger kommer till en återvinningsfabrik. Ordna stegen.',
    ['Fibergröten pressas och torkas till nytt papper.','Kartongerna rörs runt i en stor tank med vatten.','Plasten silas bort från gröten.','Fibrerna mjuknar och lossnar från plasten.'], 'BDCA',
    ['Hur kan man få isär papper och plast som sitter ihop?','Tänk på vad som händer med papper som ligger länge i vatten. Tänk sedan på vad som är kvar i silen.'],
    'Kartongerna blandas med vatten (B). Fibrerna lossnar (D). Plasten silas bort (C). Till sist blir fibrerna nytt papper (A).',
    'Kan plasten silas bort innan den har lossnat? Vad är det som får den att lossna?'),
  N('Diagrammet visar varifrån en kartongfabrik får sin energi, i procent. Hur många procent kommer från trädet? (Skrivet för övningen.)', 80,
    [[60,'Du har tagit den största stapeln. Finns det en stapel till som kommer från trädet?'],[20,'Du har bara räknat barken. Vad innehåller kokvätskan?'],[90,'Du har räknat med elen som köps utifrån. Kommer den från fabrikens egna stockar?']],
    ['Vilka av staplarna är sådant som följde med stocken in i fabriken?','Kokvätskan innehåller ämnen som har lösts ut ur veden.'],
    'Barken och kokvätskan kommer från trädet. 60 + 20 = 80 procent. Resten är köpt el och olja.',
    STAPLAR('Fabrikens energi', 'procent', 60, 20, [['kokvätska', 60], ['bark', 20], ['köpt el', 10], ['olja', 10]])),
  V('Figuren visar fem steg i en fabrik. Det finns inget lager mellan stegen. En dag går torken sönder. Vad händer i resten av fabriken?', 'Stegen före stannar, och stegen efter blir utan',
    [['Bara torken stannar, och resten arbetar som vanligt','Vart ska den blöta massan ta vägen när torken står still?'],['Stegen före går fortare för att hinna ikapp','Vad händer med allt som de gör medan torken är trasig?']],
    ['Vart går det som kommer från pressen?','Tänk på en kö. Vad händer bakom den som stannar, och vad händer framför?'],
    'I en process hänger stegen ihop. Den blöta massan kan inte tas emot, så stegen före måste stanna. Stegen efter får inget att arbeta med.',
    FLODE('Fem rutor under varandra med pilar emellan: koka, pressa, torka, trycka, skära.', ['koka','pressa','torka','trycka','skära'])),
];
const S3 = [
  N('Tänk dig 100 kg nya fibrer. Efter användning samlas 80 procent in. Av det som samlas in blir 75 procent nytt papper. Sedan går det nya papperet samma väg en gång till. Hur många kilogram av fibrerna finns kvar efter två varv? (Skrivet för övningen.)', 36,
    [[60,'Så mycket finns kvar efter ett varv. Vad händer på det andra varvet?'],[20,'Du har räknat bort 40 kg på båda varven. Förloras lika många kilo när det finns mindre papper?'],[64,'Du har bara räknat med insamlingen. Vad försvinner i fabriken?']],
    ['Hur mycket finns kvar efter det första varvet?','Räkna ut 80 procent först. Ta sedan 75 procent av det. Gör om samma sak med det nya talet.'],
    'Varv 1: 80 kg samlas in, och 75 procent av 80 är 60 kg. Varv 2: 80 procent av 60 är 48 kg, och 75 procent av 48 är 36 kg.'),
  V('Skulle alla förpackningar av papper kunna göras av gammalt papper, år efter år, utan nya träd?', 'Nej, för fibrerna slits varje gång de används igen',
    [['Ja, för fibrer kan återvinnas hur många gånger som helst','Vad händer med en fiber när papperet löses upp och pressas gång på gång?'],['Nej, för gammalt papper får inte användas till förpackningar','Många lådor är gjorda av returpapper. Vad är i stället problemet med fibrerna?']],
    ['Vad händer med fibrernas längd för varje varv i kretsloppet?','Tänk på både styrkan och på det papper som aldrig samlas in.'],
    'Fibrerna blir kortare och svagare för varje varv. En del papper samlas inte heller in. Därför behöver kretsloppet nya fibrer hela tiden.'),
  V('Tabellen visar tre förpackningar för en liter äppelmust. Någon säger: ”Kartongen är bäst för miljön, det syns i tabellen.” Varför räcker inte tabellen?', 'Den visar inte tillverkningen och hur mycket som återvinns',
    [['Den visar inte vilken av förpackningarna som väger allra minst','Läs kolumnen med vikter. Vad säger den?'],['Den visar inte vad förpackningarna är gjorda av','Läs den första kolumnen. Vilka material står där?']],
    ['Vad behöver man veta om en förpackning, från råvara till återvinning?','Titta på vad kolumnerna handlar om. Vilka delar av förpackningens liv finns inte med?'],
    'Vikten spelar roll för transporten. Men tillverkningen, hur många gånger flaskan används och hur mycket som återvinns påverkar också. Det står inte i tabellen.',
    TABELL('En liter must (skrivet för övningen)', ['Förpackning','Vikt','Plats i pall'], [['Kartong','35 g','liten'],['Plastflaska','40 g','större'],['Glasflaska','450 g','större']])),
  V('Ett företag byter paket till sin havregrädde. Det nya paketet saknar aluminium och är enklare att återvinna. Men grädden håller i 2 månader i stället för 6. Vilken nackdel för miljön kan bytet ge?', 'Mer grädde hinner bli dålig och slängs',
    [['Fler tomma paket hamnar i återvinningen','Är det en nackdel för miljön att mer återvinns?'],['Paketen blir svagare och tyngre','Står det något om paketets styrka eller vikt i texten?']],
    ['Vad händer med mat som håller kortare tid?','Jämför vad som krävs för att göra maten med vad som krävs för att göra paketet.'],
    'Att göra mat kräver också råvaror, energi och transporter. Om mer grädde slängs kan vinsten med det nya paketet försvinna. Förpackningens uppgift är att skydda maten.'),
  V('Kartong kommer från skogar där träd fälls. Vilken mening tar med både en fördel och en nackdel?', 'Nya träd växer upp, men arter i gammal skog kan bli utan plats',
    [['Nya träd planteras, och skogen blir snart precis som den var','Hinner en ung skog få gamla träd och döda stammar på några år?'],['Träd binder koldioxid, och trä kan ersätta plast från olja','Båda delarna är fördelar. Vad kan vara en nackdel?']],
    ['Vilken del av varje mening är en fördel, och vilken är en nackdel?','Leta efter en mening där de två delarna drar åt olika håll.'],
    'Trä är förnybart, eftersom nya träd kan växa upp. Samtidigt behöver en del arter gammal skog. Den som ska värdera en råvara måste ta med båda.'),
  V('Tuva säger om ett paket: ”Det är gjort av skog. Då är det helt förnybart.” Paketet har ett lager vanlig plast på insidan. Vad har Tuva missat?', 'Att vanlig plast oftast görs av olja',
    [['Att träd inte är en förnybar råvara','Växer det upp nya träd efter att gamla har fällts?'],['Att plasten försvinner när paketet töms','Finns plastlagret kvar när mjölken är slut?']],
    ['Vilka material finns i paketet?','Ta ett material i taget. Vilken råvara kommer det ifrån, och växer den ut igen?'],
    'Kartongen kommer från träd, som är en förnybar råvara. Vanlig plast görs oftast av olja, som inte är det. Det finns också plast av växter.'),
  N('Tre sågverk sågar 200 ton stock var. Hos varje sågverk blir 30 procent av stocken flis. All flis säljs till ett massabruk. Hälften av flisen blir massa. Hur många ton massa blir det? (Skrivet för övningen.)', 90,
    [[180,'Det är all flis från de tre sågverken. Hur stor del av flisen blir massa?'],[30,'Du har räknat på ett enda sågverk. Hur många sågverk säljer flis?'],[300,'Du har tagit hälften av stockarna. Hur stor del av stockarna blir flis?']],
    ['Hur mycket flis kommer från ett sågverk?','Räkna i ordning: flis från ett sågverk, flis från alla tre och sedan massa.'],
    '30 procent av 200 är 60 ton flis. 3 · 60 = 180 ton. Hälften blir massa: 180 / 2 = 90 ton.'),
  O('Samma trä kan göra nytta flera gånger innan det till sist blir värme. Ordna så att träet används så många gånger som möjligt.',
    ['Hyllan mals ner, och bitarna pressas till en spånskiva.','Plankorna blir en bokhylla.','Spånskivan eldas och ger värme till hus.','Stocken sågas till plankor.'], 'DBAC',
    ['Vad händer med träet när det eldas? Går det att använda efter det?','Börja med den största träbiten. Bitarna blir mindre för varje steg.'],
    'Stocken blir plankor (D), och plankorna blir en hylla (B). När hyllan är utsliten blir den en spånskiva (A). Först sist eldas träet (C), för då är det borta.',
    'Vilket steg gör att träet aldrig kan användas igen? Var ska det stå?'),
  V('År 2025 återvanns nästan 100 procent av Sveriges pappersförpackningar, enligt de siffror som företagen rapporterade. Ändå hittar man pappersförpackningar i soporna som eldas. Vad kan förklara det? (Källa: Naturvårdsverket, 2026)', 'Fler förpackningar säljs än vad företagen har rapporterat',
    [['Förpackningar som eldas räknas också som återvunnet material','Blir något nytt material när papper eldas?'],['Samma förpackning samlas in två gånger och räknas dubbelt','Kan ett paket som har blivit nytt papper samlas in som samma paket igen?']],
    ['Procent betyder en del av något. Vad är ”det hela” i den här siffran?','Vad händer med procenten om man tror att det finns färre förpackningar än det gör?'],
    'Man delar det återvunna med det som har sålts. Är den sålda mängden för låg i rapporterna blir procenten för hög. Naturvårdsverket skriver att mängden troligen är underskattad.'),
];

omrade({ arskurs:8, amne:'teknik', omrade:'tekniska-losningar', namn:'Tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak8-lankar-och-mekanismer', spar:1, uppgift:M1[4] },
    { del:'teknik-ak8-fran-ravara-till-forpackning', spar:1, uppgift:S1[0] },
    { del:'teknik-ak8-lankar-och-mekanismer', spar:1, uppgift:M1[2] },
    { del:'teknik-ak8-fran-ravara-till-forpackning', spar:2, uppgift:S2[0] },
    { del:'teknik-ak8-lankar-och-mekanismer', spar:2, uppgift:M2[0] },
    { del:'teknik-ak8-fran-ravara-till-forpackning', spar:2, uppgift:S2[6] },
    { del:'teknik-ak8-lankar-och-mekanismer', spar:3, uppgift:M3[4] },
    { del:'teknik-ak8-fran-ravara-till-forpackning', spar:3, uppgift:S3[5] },
  ],
  delar: {
    'teknik-ak8-lankar-och-mekanismer': {
      titel:'Länkar och mekanismer',
      forklaring: [
        'En [[mekanism]] tar emot en rörelse och gör om den till en annan. Rörelsen kan vara [[roterande]] (runt), [[linjär]] (rakt) eller gå fram och tillbaka. Fråga alltid: Vilken rörelse går in, och vilken kommer ut?',
        '[[Länkarmar|länkarm]] är stela delar som sitter ihop med [[leder|led]]. En [[vev]] och en [[vevstake]] gör om runt till fram och tillbaka, eller tvärtom. En [[kam]] är en skiva som lyfter en [[följare]]. Ett kugghjul som griper i en [[kuggstång]] gör om runt till rakt.',
        'I en [[saxlänk]] sitter länkarmar i kryss. Alla kryss ändras samtidigt. Därför kan en liten rörelse i ena änden bli en lång rörelse i den andra.',
        'Ingen mekanism ger mer kraft gratis. Blir vägen längre blir kraften mindre. Kraft gånger väg är ungefär lika stort in och ut. En del går bort som [[friktion]]. Håll aldrig händerna i en maskin som är igång.',
      ],
      exempel: { titel:'Exempel: pumpen vid ett gammalt vattenverk', steg:[
        'Ett vattenhjul snurrar i en bäck. Rörelsen in är roterande.',
        'På hjulets axel sitter en vev. En vevstake går från veven till pumpens kolv.',
        'Kolven går fram och tillbaka i ett rör och trycker upp vatten. Det är rörelsen ut.',
        'Mekanismen är vev och vevstake. Den gör om runt till fram och tillbaka.'] },
      ord: {
        'mekanism':'Delar som tar emot en rörelse och gör om den till en annan.',
        'roterande':'Rör sig runt en axel, som ett hjul.',
        'linjär':'Rör sig rakt.',
        'länkarm':'En stel del som för en rörelse vidare.',
        'led':'Stället där två delar sitter ihop och kan vridas mot varandra.',
        'vev':'En arm på en axel. Armens ände går runt i en cirkel.',
        'vevstake':'Stången mellan en vev och en kolv. Den har en led i varje ände.',
        'kolv':'En del som glider fram och tillbaka i ett rör.',
        'axel':'Stången som något snurrar runt.',
        'kam':'En skiva med ojämn kant, eller en rund skiva med axeln vid sidan av mitten.',
        'följare':'Stången som vilar på en kam och lyfts och sänks av den.',
        'kuggstång':'En rak stång med kuggar. Den flyttas av ett kugghjul.',
        'saxlänk':'Länkarmar som sitter i kryss och kan dras ut och tryckas ihop.',
        'friktion':'En kraft som bromsar när ytor glider mot varandra.',
      },
      antal: 8,
      spar: { 1:M1, 2:M2, 3:M3 },
      skriv: {
        uppgift:'En affär vill ha en figur i skyltfönstret som vinkar med handen. En motor snurrar hela tiden åt samma håll. Handen ska röra sig fram och tillbaka.\n\nJämför två förslag: en vev med länkarmar, och en kam med en följare. Välj ett av dem och motivera. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit vilken rörelse som går in och vilken som kommer ut.','Jag har beskrivit båda förslagen.','Jag har valt ett förslag och skrivit varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'Motorn ger en roterande rörelse, men handen ska röra sig fram och tillbaka. Veven kan sitta direkt på motorns axel …',
        modell: {
          1:'Motorn snurrar runt. Handen ska röra sig fram och tillbaka. En vev kan driva en länkarm som sitter på handen. Då vinkar handen en gång på varje varv. En kam kan i stället lyfta handen uppåt, och sedan faller den ner. Jag väljer veven, för den kan både trycka och dra.',
          2:'Rörelsen in är roterande, och rörelsen ut ska gå fram och tillbaka. I det första förslaget sitter en vev på motorns axel. En länkarm för rörelsen vidare till handen, som vinkar mjukt på varje varv. I det andra förslaget lyfter en kam en följare som sitter under handen. Kammen kan bara trycka, så handen måste falla ner av sin egen tyngd. Jag väljer veven och länkarmarna. De styr handen åt båda hållen, även när motorn går fort.',
          3:'Motorn ger en roterande rörelse, men handen ska gå fram och tillbaka. En vev med länkarmar ger en jämn vinkning, och handen styrs hela tiden åt båda hållen. Längden på vevarmen bestämmer hur långt handen rör sig. En kam med följare ger större frihet, för kammens form bestämmer rörelsen. Handen kan till exempel vinka två gånger snabbt och sedan vila. Nackdelen är att följaren bara vilar på kammen och kan behöva en fjäder. Jag väljer ändå kammen, eftersom en hand som vilar emellanåt ser mer levande ut. Om affären bara vill ha en enkel och hållbar lösning är veven bättre.',
        },
      },
    },
    'teknik-ak8-fran-ravara-till-forpackning': {
      titel:'Från skog till mjölkpaket',
      forklaring: [
        'En [[råvara]] är det man börjar med. I en [[industriell process]] bearbetas råvaran i flera steg tills den har blivit en [[produkt]]. Varje steg behöver det som steget före har gjort.',
        'Mjölkpaketet börjar i skogen. Stockarna får barken borttagen och huggs till [[flis]]. Flisen kokas till [[massa]], som pressas och torkas till [[kartong]]. Kartongen får ett tunt lager plast och trycks. På mejeriet viks den till paket och fylls.',
        'I varje steg blir något över. En [[restprodukt]] är till nytta någon annanstans. Flis från sågverk blir massa, och bark eldas och ger energi. Det som ingen använder är [[avfall]].',
        'Efter användningen kan fibrerna bli nytt papper i ett [[kretslopp]]. Men fibrerna blir kortare och svagare varje gång. Därför behövs också nya fibrer.',
      ],
      exempel: { titel:'Exempel: en skärbräda av björk', steg:[
        'Råvara: en stock av björk.',
        'Bearbetning: stocken sågas, träet torkas, bitarna hyvlas, limmas ihop och slipas.',
        'Restprodukt: hyvelspån blir strö i ett stall.',
        'Produkt: en skärbräda som kan användas i många år.',
        'Slutet: den utslitna brädan eldas i ett verk som ger värme. Träet kan inte användas igen efter det.'] },
      ord: {
        'råvara':'Det material man börjar med. Det kommer från naturen.',
        'industriell process':'Tillverkning i fabrik, i flera steg som alltid görs på samma sätt.',
        'produkt':'Det färdiga som säljs eller används.',
        'flis':'Små träbitar som en stock har huggits till.',
        'massa':'Blöt gröt av träfibrer. Av den gör man papper och kartong.',
        'fiber':'Tunna trådar i trä. De ger papper och kartong dess styrka.',
        'kartong':'Tjockt och styvt papper.',
        'restprodukt':'Något som blir över i tillverkningen men kan användas till något annat.',
        'avfall':'Sådant som blir över och som ingen använder.',
        'kretslopp':'När ett material används om och om igen i stället för att ta slut.',
        'returpapper':'Använt papper som har samlats in för att bli nytt papper.',
        'förnybar':'En råvara som växer eller fylls på igen, till exempel trä.',
      },
      antal: 8,
      spar: { 1:S1, 2:S2, 3:S3 },
      skriv: {
        uppgift:'En kompis säger: ”När man gör en skokartong av ett träd blir en massa trä bara slängt.”\n\nFörklara hur det går till, från stocken till den färdiga kartongen. Ta med minst två saker som blir över och vad de används till. Avsluta med vad som kan hända med kartongen när den är utsliten. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit stegen i rätt ordning.','Jag har tagit med två saker som blir över och vad de används till.','Jag har skrivit vad som kan hända med den utslitna kartongen.','Jag har skrivit 6–8 meningar.'],
        exempel:'Först tas barken bort från stocken. Barken slängs inte, för den kan …',
        modell: {
          1:'Först tas barken bort från stocken. Barken eldas och ger värme till fabriken. Sedan huggs stocken till flis, och flisen kokas till massa. Kokvätskan eldas också och ger energi. Massan torkas till kartong, som skärs och viks. När kartongen är utsliten kan den samlas in och bli nytt papper.',
          2:'En skokartong börjar som en stock. Barken tas bort och eldas, så att fabriken får värme. Stocken huggs till flis, som kokas till massa. Vätskan från kokningen innehåller ämnen från träet, och den eldas också. Massan pressas och torkas till kartong. Kartongen skärs till, och bitarna som blir över kan bli massa igen. Det mesta av trädet kommer alltså till nytta. En utsliten kartong kan samlas in, och fibrerna blir nytt papper.',
          3:'Din kompis tanke är vanlig, men nästan hela stocken används. Barken tas bort först och eldas, vilket ger ånga och el. Stocken huggs till flis och kokas, så att fibrerna lossnar från varandra. Ungefär hälften av veden blir massa, och resten löses i kokvätskan. Den eldas i en egen panna, och kemikalierna i den används igen. Massan torkas till kartong, som skärs och viks till en låda. När lådan är utsliten kan den bli nytt papper, men fibrerna blir kortare för varje gång. De mest slitna fibrerna kan till sist eldas och ge värme.',
        },
      },
    },
  },
});
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Område: Arbetsmetoder för utveckling av tekniska lösningar (teknik åk 8) */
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
/* Lästext och tabell. Lägg som sista argument. */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
/* Program. Varje mellanslag i början av en rad flyttar in raden ett steg: raden hör till raden ovanför som slutar med kolon. */
const PROG = (titel, ...rader) => ({ figure:`<div class="lastext"><h3>${esc(titel)}</h3>${rader.map(r => { const n = r.length - r.trimStart().length; return `<p style="margin:4px 0 4px ${n * 22}px${n ? ';border-left:2px solid currentColor;padding-left:10px' : ''}">${esc(r.trim())}</p>`; }).join('')}</div>` });
const IHOP = (...f) => ({ figure: f.map(x => x.figure).join('') });
/* Rutor i rad: f = fylld, x = kryss, b = både fylld och kryss, - = tom */
const RUTRAD = (y, namn, tecken) => TXT(12, y + 21, namn) + [...tecken].map((t, i) => { const x = 28 + i * 33; return `<rect x="${x}" y="${y}" width="29" height="29" ${t === 'f' || t === 'b' ? 'fill="currentColor"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/>` + (t === 'x' ? `<path d="M${x + 6} ${y + 6}L${x + 23} ${y + 23}M${x + 23} ${y + 6}L${x + 6} ${y + 23}" stroke="currentColor" stroke-width="3"/>` : ''); }).join('');

/* ---------- Del: Program med villkor ---------- */
const P1 = [
  V('Programmet styr en vattenkokare. Vattnet är precis 95 grader. Vad gör kokaren?', 'Den stänger av värmen',
    [['Den fortsätter att värma','Vad betyder ”minst 95”? Räknas 95 med?'],['Den gör inget av det','Programmet har två vägar. Kan svaret på frågan vara varken ja eller nej?']],
    ['Vad är svaret på programmets fråga när vattnet är 95 grader?','”Minst 95” betyder 95 eller mer. Pröva om 95 passar in.'],
    '”Minst 95” betyder 95 eller mer. Svaret på frågan är ja, så kokaren stänger av värmen.',
    PROG('Vattenkokaren', 'för alltid:', ' om vattnet är minst 95 grader:', '  stäng av värmen', ' annars:', '  sätt på värmen')),
  N('Hur många gånger piper maskinen när programmet körs?', 4,
    [[3,'Så många pip ger upprepningen. Finns det ett pip till någonstans?'],[6,'Vilken av raderna med pip står inne i upprepningen? Vilken står utanför?'],[2,'Du har räknat raderna med pip. Hur många gånger körs den rad som står i upprepningen?']],
    ['Vilka rader görs om, och vilken rad görs bara en gång?','Bara de indragna raderna hör till upprepningen. Skriv ett streck för varje pip.'],
    'Först piper maskinen 1 gång. Sedan körs upprepningen 3 varv med ett pip i varje. 1 + 3 = 4.',
    PROG('Signalen', 'pip', 'upprepa 3 gånger:', ' pip', ' blinka')),
  V('En tvättmaskin ska fylla på vatten tills det når ett streck. Ibland behövs mycket vatten och ibland lite. Vilken rad ska stå överst i upprepningen?', 'upprepa tills vattnet når strecket',
    [['upprepa 10 gånger','Vad händer om det bara behövs lite vatten den här gången?'],['för alltid','När skulle maskinen sluta fylla på?']],
    ['Vet man i förväg hur många gånger maskinen ska fylla på?','Vad är det som ska avgöra när det räcker: ett antal, eller något som händer?'],
    'Antalet varv är olika varje gång. Därför ska maskinen fylla på tills något händer: vattnet når strecket.'),
  T('Ett program frågar: ”Är luckan stängd?” Svaret är ja eller nej, och det bestämmer vad programmet gör sedan. Vad kallas en sådan fråga i ett program?', 'villkor', ['villkoret','ett villkor','villkorssats','if-sats','om-sats'],
    [['sensor','En sensor känner av luckan. Vad heter själva frågan i programmet?'],['upprepning','En upprepning gör samma rader flera gånger. Vad heter frågan med svaret ja eller nej?'],['bugg','En bugg är ett fel. Är det något fel på frågan?']],
    ['Vilket ord i förklaringen betyder en fråga med svaret ja eller nej?','Samma ord används när någon säger: ”Du får låna den om du lämnar tillbaka den i dag.”'],
    'Frågan är ett villkor. Programmet väljer väg beroende på om svaret är ja eller nej.', 'Titta i första stycket i förklaringen. Vad heter frågan som styr vägen?'),
  V('Programmet styr skylten vid ett parkeringshus. Tabellen visar hur många platser som är lediga. När visar skylten FULLT?', 'Klockan 10',
    [['Klockan 8','Hur många platser är lediga klockan 8? Är det 0?'],['Klockan 12','Det finns få platser klockan 12. Men vad frågar programmet efter?']],
    ['Vilket tal måste sensorn räkna till för att svaret ska bli ja?','Läs en rad i tabellen i taget och ställ programmets fråga.'],
    'Programmet visar FULLT bara när antalet lediga platser är 0. Det händer klockan 10. Tre lediga platser är få, men inte 0.',
    IHOP(PROG('Skylten', 'för alltid:', ' om antalet lediga platser är 0:', '  visa FULLT', ' annars:', '  visa LEDIGT'), TABELL('Lediga platser', ['Klockan','Platser'], [['8','14'],['10','0'],['12','3']]))),
  O('En maskin i en fabrik fyller flaskor med saft. Ordna raderna i programmet för en flaska.',
    ['stäng kranen','vänta tills flaskan står under kranen','skicka vidare den fyllda flaskan','öppna kranen','vänta tills saften når flaskans märke'], 'BDEAC',
    ['Vad skulle hända om kranen öppnades först av allt?','Gå igenom programmet i tanken. Var är flaskan, och var är saften, efter varje rad?'],
    'Flaskan måste stå på plats (B) innan kranen öppnas (D). Maskinen väntar tills märket är nått (E). Sedan stängs kranen (A), och flaskan skickas vidare (C).',
    'Skulle saft hamna på golvet med din ordning? Vad måste vara sant innan kranen öppnas?'),
  V('En handtork ska blåsa varje gång någon håller händerna under den. Men den blåser aldrig. När torken startades på morgonen stod ingen där. Vad är fel i programmet?', 'Frågan ställs bara en gång, när torken startas',
    [['Torken blåser när ingen håller fram händerna','Vad säger raden under frågan? När ska den blåsa?'],['Programmet väntar för kort tid på varje person','Hur länge väntar programmet? Finns det någon rad om det?']],
    ['Hur många gånger körs programmets rader?','Vad behövs runt raderna för att torken ska fråga om och om igen?'],
    'Programmet körs en gång på morgonen. Då är svaret nej, och sedan är programmet slut. Raderna måste ligga i ”för alltid”.',
    PROG('Handtorken', 'starta torken', 'om händer finns under torken:', ' blås varm luft i 10 sekunder')),
  V('Vilket av de här programmen bör gå för alltid, så länge maskinen är på?', 'Ett program som letar efter rök i ett kök',
    [['Ett program som skriver ut tre biljetter','När är det programmet klart med sin uppgift?'],['Ett program som blandar en deg i fem minuter','Vad händer med degen om programmet aldrig slutar?']],
    ['Vilken uppgift blir aldrig klar?','Tänk efter för varje program: när vet det att det kan sluta?'],
    'Röken kan komma när som helst, så programmet måste fråga om och om igen. De andra två uppgifterna har ett tydligt slut.'),
  N('En robot lägger bollar i en låda. Det ligger 4 bollar i lådan från början. Programmet frågar före varje varv. Hur många varv kör det?', 3,
    [[5,'Du har räknat från en tom låda. Hur många bollar fanns där redan?'],[6,'Så många bollar läggs i. Hur många läggs i på varje varv?'],[4,'Pröva: Hur många bollar finns i lådan efter tre varv? Ska programmet köra ett varv till?']],
    ['Hur många bollar fattas i lådan från början?','Skriv antalet bollar efter varje varv. Ställ frågan före nästa varv.'],
    '4, sedan 6, 8 och 10. Efter 3 varv är svaret på frågan ja, och programmet slutar.',
    PROG('Bollroboten', 'upprepa tills lådan har minst 10 bollar:', ' lägg i 2 bollar')),
];
const P2 = [
  N('Programmet styr en lampa i en skidbacke. Tabellen visar fem stunder. I hur många av dem lyser lampan?', 2,
    [[4,'Du har räknat alla stunder med minst ett ja. Vad betyder ”och” i villkoret?'],[3,'Du har bara tittat på en av kolumnerna. Vilka två saker måste vara sanna samtidigt?']],
    ['Hur många saker måste stämma för att lampan ska tändas?','Gå igenom en rad i taget. Lampan lyser bara om båda svaren är ja.'],
    '”Och” betyder att båda måste vara sanna. Det stämmer på tisdag och fredag. Lampan lyser i 2 av stunderna.',
    IHOP(PROG('Lampan i backen', 'för alltid:', ' om det är mörkt och backen är öppen:', '  tänd lampan', ' annars:', '  släck lampan'), TABELL('Fem stunder', ['Dag','Mörkt','Öppen'], [['Måndag','ja','nej'],['Tisdag','ja','ja'],['Onsdag','nej','ja'],['Torsdag','nej','nej'],['Fredag','ja','ja']]))),
  V('En våg på en flygplats skriver ut en lapp till varje väska. En väska väger 35 kg. Vad skriver programmet?', 'TUNG',
    [['FÖR TUNG','Programmet läser uppifrån. Vilken fråga ställs först, och vad blir svaret?'],['Först TUNG och sedan FÖR TUNG','”Annars om” prövas bara när frågan före har fått nej. Vad fick den?']],
    ['Vilket är det första villkoret som är sant för 35 kg?','När ett villkor är sant hoppar programmet över resten av vägarna.'],
    '35 är mer än 20, så den första vägen väljs. Programmet kommer aldrig till frågan om 30 kg. Det är en bugg. Frågan om 30 kg borde stå först.',
    PROG('Vågen', 'om väskan väger över 20 kg:', ' skriv TUNG', 'annars om väskan väger över 30 kg:', ' skriv FÖR TUNG', 'annars:', ' skriv OK')),
  N('En maskin vattnar plantor från en tank. Tanken har 50 liter från början. Frågan ställs före varje varv. Hur många varv kör programmet?', 4,
    [[3,'Hur många liter är kvar efter tre varv? Är det mindre än 10?'],[5,'Skriv hur mycket som är kvar efter fjärde varvet. Vad svarar programmet då?'],[2,'Det är antalet liter som är kvar till sist. Hur många varv kördes?']],
    ['Hur många liter är kvar efter det första varvet?','Gör en rad för varje varv. Ställ frågan innan du drar bort nästa 12 liter.'],
    '50, 38, 26, 14, 2. Före det fjärde varvet finns 14 liter, och det är inte mindre än 10. Efter 4 varv är 2 liter kvar, och programmet slutar.',
    PROG('Tanken', 'upprepa tills tanken har mindre än 10 liter:', ' vattna med 12 liter')),
  V('En robot packar skruvar i en tom ask. Vad händer när programmet körs?', 'Det slutar aldrig, för antalet blir inte exakt 10',
    [['Det slutar efter 4 varv, när asken har 12 skruvar','Vad frågar programmet efter? Är 12 samma sak som exakt 10?'],['Det slutar efter 3 varv, och sista varvet ger bara 1','Kan roboten lägga i färre än 3 skruvar? Vad står det på raden?']],
    ['Hur många skruvar finns i asken efter varje varv?','Räkna 0, 3, 6 och vidare. Leta efter talet i villkoret.'],
    'Antalet blir 0, 3, 6, 9, 12, 15 … Talet 10 hoppas över. Svaret på frågan blir aldrig ja. Med ”minst 10” hade programmet slutat efter 4 varv.',
    PROG('Skruvroboten', 'upprepa tills asken har exakt 10 skruvar:', ' lägg i 3 skruvar')),
  V('Vid ett garage står det: ”Högsta höjd 200 cm.” En bil som är 200 cm hög får köra in. Programmet styr bommen. Vilken bil behandlas fel?', 'En bil som är precis 200 cm hög',
    [['En bil som är 199 cm hög','Vad svarar programmet på frågan för 199? Är det rätt enligt skylten?'],['En bil som är 201 cm hög','Får den bilen köra in enligt skylten? Vad gör bommen?']],
    ['Vad betyder ”under 200”, och vad betyder ”högst 200”?','Testa programmet med ett värde precis under, precis på och precis över gränsen.'],
    'Under 200 betyder att 200 inte räknas med. Bilen på 200 cm stoppas, fast den får köra in. Villkoret ska vara ”högst 200 cm”.',
    PROG('Bommen', 'om bilen är under 200 cm hög:', ' öppna bommen', 'annars:', ' visa STOPP')),
  T('Rader som körs om och om igen kallas en upprepning. Programmerare använder ofta ett kort ord från engelskan i stället. Vilket ord?', 'loop', ['loopen','en loop','loopar','slinga'],
    [['bugg','En bugg är ett fel. Vilket ord liknar i stället något som går runt?'],['repeat','Det är ett engelskt kommando. Vilket ord används också på svenska om en ögla eller en runda?']],
    ['Vilket ord används också om en berg- och dalbana som gör en rund sväng?','Ordet har fyra bokstäver. Två av dem är likadana och står bredvid varandra.'],
    'Ordet är loop. Det betyder ungefär ögla: programmet går tillbaka till början av raderna och kör dem igen.', 'Tänk på något som går runt och kommer tillbaka. Vilket kort ord finns för det?'),
  O('En automat säljer frukt. Ordna raderna så att kunden bara får frukt när hela summan är betald.',
    [' släpp ner frukten','annars:','vänta tills kunden har valt en frukt',' visa hur mycket som fattas','om hela summan är betald:'].map(x => x.trim()), 'CEABD',
    ['Vad måste automaten veta innan den kan kontrollera summan?','Vad ska hända när svaret är ja? Den raden står direkt under frågan.'],
    'Först väljer kunden (C). Sedan ställs frågan (E). Är svaret ja kommer frukten (A). Annars (B) visar automaten vad som fattas (D).',
    'Vilken rad ska stå direkt under ”om hela summan är betald”? Vad hör till ”annars”?'),
  V('Sex lampor sitter i rad. En maskin börjar vid lampa 1. Vilka lampor är tända när programmet är klart?', '1, 3 och 5',
    [['1, 2 och 3','Hur många steg går maskinen efter varje lampa?'],['2, 4 och 6','Vad gör maskinen först i varje varv, tänder den eller går den?']],
    ['Vid vilken lampa står maskinen i början av varje varv?','Peka på lampa 1. Följ raderna i tre varv.'],
    'Varv 1: lampa 1 tänds, och maskinen går till lampa 3. Varv 2: lampa 3 tänds. Varv 3: lampa 5 tänds. Sedan går maskinen två steg till, förbi raden.',
    IHOP(SVG(62, 'Sex lampor i rad, numrerade från 1 till 6. En pil visar att maskinen står vid lampa 1.', [1,2,3,4,5,6].map(i => `<circle cx="${i * 45 - 8}" cy="40" r="17" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(i * 45 - 8, 45, i)).join('') + `<polygon points="37,20 31,8 43,8" fill="currentColor"/>` + TXT(52, 15, 'start', 'start')), PROG('Lamporna', 'upprepa 3 gånger:', ' tänd lampan', ' gå 2 steg åt höger'))),
  V('En lampa ska lysa bara medan en knapp hålls nere. Lampan är släckt från början. Vad händer med det här programmet?', 'Lampan tänds men släcks aldrig',
    [['Lampan blinkar så länge knappen är nere','Finns det någon rad som släcker lampan mellan varven?'],['Lampan släcks när någon släpper knappen','Vilken rad säger vad som ska hända när svaret är nej?']],
    ['Vad gör programmet när svaret på frågan är nej?','Leta efter en rad som släcker lampan.'],
    'När knappen släpps blir svaret nej, men då gör programmet ingenting. Lampan fortsätter att lysa. Det saknas ”annars: släck lampan”.',
    PROG('Knappen', 'för alltid:', ' om knappen är nere:', '  tänd lampan')),
];
const P3 = [
  N('En maskin trär pärlor på ett snöre. Snöret är tomt från början. Hur många pärlor sitter på snöret när programmet är klart?', 13,
    [[12,'Du har räknat med en blå pärla på vart tredje varv. Men frågan gäller antalet pärlor på snöret. Räknas de blå också?'],[9,'Det är de röda pärlorna. När kommer det en blå?'],[18,'Kommer det en blå pärla på varje varv? Vad säger villkoret?']],
    ['Hur många pärlor finns på snöret efter det tredje varvet?','Skriv en rad för varje varv. Räkna alla pärlor på snöret när du ställer frågan.'],
    'Antalet efter varje varv: 1, 2, 4, 5, 7, 8, 10, 11, 13. En blå pärla kommer när antalet är 3, 6, 9 och 12. Det blir 9 röda och 4 blå, alltså 13.',
    PROG('Pärlorna', 'upprepa 9 gånger:', ' trä på en röd pärla', ' om antalet pärlor på snöret går att dela med 3:', '  trä på en blå pärla')),
  V('En torktumlare kör: ”upprepa tills tvätten är torr: torka 1 minut”. En dag går sensorn sönder och svarar alltid nej. Vilken rad skyddar bäst mot att maskinen går för länge?', 'upprepa tills tvätten är torr eller 120 minuter har gått',
    [['upprepa tills tvätten är torr och 120 minuter har gått','Med ”och” måste båda vara sanna. Kan det hända när sensorn alltid svarar nej?'],['upprepa 120 gånger, även om tvätten redan är torr','Då stannar maskinen. Men vad händer varje dag när sensorn är hel?']],
    ['Vad behöver hända för att upprepningen ska sluta när sensorn är trasig?','Pröva varje rad två gånger: en gång med hel sensor och en gång med trasig.'],
    'Med ”eller” räcker det att en av sakerna är sann. En hel sensor stoppar maskinen när tvätten är torr. En trasig sensor stoppas av tiden.'),
  V('Priya har testat två program en gång. Båda körde 8 varv. Det ena har ”upprepa 8 gånger” och det andra ”upprepa tills hyllan är full”. Priya säger: ”De gör samma sak.” Vad är fel?', 'Ett enda test visar inte vad som händer med en annan hylla',
    [['Programmen kan aldrig köra lika många varv på samma hylla','De gjorde det i testet. Vad är det som kan ändras nästa gång?'],['Programmet med ”upprepa 8 gånger” kör alltid för få varv','Det blev rätt i testet. När skulle det bli fel?']],
    ['Vad händer om hyllan är större eller redan har några saker på sig?','Byt hylla i tanken. Vilket av programmen ändrar antalet varv?'],
    'I testet råkade hyllan ha 8 platser. Med en annan hylla kör det ena programmet ändå 8 varv, men det andra anpassar sig. Flera olika test behövs.'),
  V('En pump håller en källare torr. Programmet är: om vattnet är över 10 cm, starta pumpen, annars stanna den. Vattnet står kring 10 cm. Pumpen startar och stannar hela tiden och slits. Vilken ändring är bäst?', 'Starta över 10 cm och stanna först under 4 cm',
    [['Starta över 5 cm och stanna under 5 cm','Vad händer när vattnet står kring 5 cm?'],['Låt pumpen gå för alltid utan att fråga','Då slutar den växla. Men vad händer när källaren är torr?']],
    ['Vad händer med vattnet alldeles efter att pumpen har startat?','Vad händer om start och stopp har olika gränser, långt ifrån varandra?'],
    'Med två olika gränser måste vattnet sjunka från 10 till 4 cm innan pumpen stannar. Den går då en längre stund och startar mer sällan.'),
  N('En städrobot har 100 procent batteri. Frågan ”mindre än 20 procent?” ställs före varje varv. Hur många varv kör programmet?', 9,
    [[8,'Hur mycket batteri är kvar efter åtta varv? Är 20 mindre än 20?'],[6,'Du har dragit bort 15 på varje varv. Vad händer när batteriet är under 50?'],[17,'Du har dragit bort 5 på varje varv. Vad händer medan batteriet är 50 eller mer?']],
    ['Hur mycket batteri är kvar när roboten börjar städa långsamt?','Skriv procenten före varje varv. Läs om-raden innan du drar bort något.'],
    '100, 85, 70, 55, 40: fyra varv med full fart. Sedan 35, 30, 25, 20, 15: fem varv långsamt. Vid 20 kör den ett varv till, för 20 är inte mindre än 20. 4 + 5 = 9.',
    PROG('Städroboten', 'upprepa tills batteriet är mindre än 20 procent:', ' om batteriet är mindre än 50 procent:', '  städa långsamt (drar 5 procent)', ' annars:', '  städa med full fart (drar 15 procent)')),
  V('Programmet ritar i åtta rutor, från ruta 1 till ruta 8. Vilken rad i figuren blir resultatet?', 'Rad B',
    [['Rad A','Titta på ruta 6. Talet 6 går att dela med både 3 och 2. Vilken fråga ställs först?'],['Rad C','Vad ska hända med ruta 1? Går talet 1 att dela med 3 eller 2?']],
    ['Vad händer med ruta 6?','Gå igenom rutorna en i taget. Så fort ett svar är ja går programmet vidare till nästa ruta.'],
    'Ruta 3 och 6 fylls, för de går att dela med 3. Ruta 2, 4 och 8 får kryss. Ruta 1, 5 och 7 är tomma. Ruta 6 får inget kryss, för programmet har redan valt väg.',
    IHOP(PROG('Mönstret', 'för varje ruta, från 1 till 8:', ' om rutans tal går att dela med 3:', '  fyll rutan', ' annars om rutans tal går att dela med 2:', '  rita ett kryss', ' annars:', '  lämna rutan tom'),
      SVG(142, 'Tre rader med åtta rutor. Rad A: tom, kryss, fylld, kryss, tom, kryss, tom, kryss. Rad B: tom, kryss, fylld, kryss, tom, fylld, tom, kryss. Rad C: kryss, tom, fylld, tom, kryss, fylld, kryss, tom.', [1,2,3,4,5,6,7,8].map((n, i) => TXT(42 + i * 33, 14, n)).join('') + RUTRAD(22, 'A', '-xfx-x-x') + RUTRAD(62, 'B', '-xfx-f-x') + RUTRAD(102, 'C', 'x-f-xfx-')))),
  O('Fyra program klappar en gång på varje varv i den innersta upprepningen. Ordna programmen från minst antal klapp till flest. Frågor ställs före varje varv.',
    ['upprepa 5 gånger: klappa','summan är 0. upprepa tills summan är minst 12: klappa och lägg till 4','upprepa 2 gånger: upprepa 4 gånger: klappa','talet är 20. upprepa tills talet är under 10: klappa och dra bort 3'], 'BDAC',
    ['Hur många varv kör varje program?','Skriv summan eller talet före varje varv. En upprepning inuti en annan körs om för varje yttre varv.'],
    'B: 0, 4, 8, 12 ger 3 klapp. D: 20, 17, 14, 11, 8 ger 4 klapp. A ger 5 klapp. C ger 2 · 4 = 8 klapp.',
    'Räkna klappen i varje program för sig. När blir svaret på frågan ja i B och i D?'),
  V('Två program styr en markis över ett fönster. Just nu är det mulet: det regnar inte och solen skiner inte. Markisen är infälld. Vad händer?', 'Med program 1 är den infälld, med program 2 fälls den ut',
    [['Med program 1 fälls den ut, med program 2 är den infälld','Vilket av programmen gör något när det varken regnar eller är sol?'],['Med båda programmen är den infälld, för det är ingen sol','Frågar program 2 efter solen? Vad gör ”annars”?']],
    ['Vad svarar varje fråga när det är mulet?','”Annars” gäller alltid när svaret är nej, inte bara när solen skiner.'],
    'I program 1 är båda svaren nej, så inget händer. I program 2 är svaret på regnfrågan nej. Då körs ”annars”, och markisen fälls ut.',
    IHOP(PROG('Program 1', 'för alltid:', ' om det regnar:', '  fäll in markisen', ' om solen skiner:', '  fäll ut markisen'), PROG('Program 2', 'för alltid:', ' om det regnar:', '  fäll in markisen', ' annars:', '  fäll ut markisen'))),
  V('En hissdörr har programmet: ”om knappen är tryckt: stäng dörren”. Någon kan stå i öppningen när dörren stängs. Vilket villkor är säkrast och fungerar ändå i vardagen?', 'om knappen är tryckt och öppningen är tom: stäng dörren',
    [['om knappen är tryckt eller öppningen är tom: stäng dörren','Med ”eller” räcker ett ja. Vad händer om någon står i öppningen och knappen är tryckt?'],['om knappen är tryckt och någon står i öppningen: stäng dörren','När stängs dörren då? Vem står i vägen?']],
    ['Vilka två saker måste vara sanna innan dörren får stängas?','Pröva med en person i öppningen och en tryckt knapp. Vad gör varje villkor?'],
    'Dörren ska bara stängas när båda sakerna är sanna. Då behövs ”och”. Står någon i öppningen blir svaret nej, även om knappen är tryckt.'),
];

/* ---------- Skriv en teknisk rapport (teknik-ak8-teknisk-rapport). Alla grupper, saker och mätvärden är påhittade. ---------- */
const TR1 = [
  V('En grupp har byggt en hållare för blöta paraplyer. I rapporten står: ”I regn blir golvet i hallen blött och halt.” Vilken del av rapporten är det?', 'Behovet',
    [['Testet','Berättar meningen vad som hände när hållaren provades?'],['Lösningen','Står det något om hur hållaren är byggd?']],
    ['Berättar meningen varför något behövs eller hur det är byggt?','Vilket problem beskrivs?'],
    'Meningen berättar om problemet. Det är behovet, alltså varför saken behövs.'),
  V('Vilken mening är saklig?', 'Hyllan höll för 12 kilo böcker.',
    [['Hyllan blev superbra och stark.','Hur stark? Kan läsaren mäta ”superbra”?'],['Alla i gruppen älskar hyllan.','Berättar det något om hyllan eller om gruppen?']],
    ['Vilken mening går att kontrollera?','Leta efter en siffra i stället för en åsikt.'],
    'En saklig mening berättar hur det är. Siffran 12 kilo går att kontrollera. Åsikter hör inte hemma i rapporten.'),
  T('”Lampan ska lysa i minst fem timmar.” Meningen berättar vad lampan måste klara. Vad kallas en sådan regel för en teknisk lösning?', 'krav', ['kravet','ett krav','kraven'],
    [['behov','Behovet är problemet. Vilket ord gäller det som lösningen måste klara?'],['önskemål','Ett önskemål är något som vore bra. Vad heter det när det är ett måste?']],
    ['Är det något lampan får göra eller måste göra?','Ordet har fyra bokstäver och börjar på kr.'],
    'Det är ett krav. Krav ska gå att testa. Fem timmar går att mäta med en klocka.', 'Tänk på något som måste uppfyllas. Vilket ord börjar på kr?'),
  O('Ordna rapportens delar så att läsaren kan följa arbetet från början.', ['Test: den höll för 3 kilo men inte för 5.','Behov: krokarna i hallen räcker inte.','Lösning: en list av trä med sex krokar.'], 'BCA',
    ['Vad måste läsaren veta först: varför, hur eller vad som hände?','Kan man testa något innan man har byggt det?'],
    'Först varför saken behövs (B), sedan hur den är byggd (C) och sist vad testet visade (A).', 'Börja med problemet. Vad måste vara byggt innan det kan testas?'),
  V('Varför ska rapporten innehålla en skiss?', 'Läsaren ser hur delarna sitter ihop.',
    [['Rapporten ska bli längre och finare.','Vem har nytta av att rapporten är lång?'],['Läsaren slipper läsa om testet.','Kan en skiss visa hur många dagar något höll?']],
    ['Vad är enklare att visa med en bild än med ord?','Tänk på någon som vill bygga en likadan.'],
    'En skiss med mått och ord visar form och delar snabbt. Texten behövs ändå för att berätta varför och hur det gick.'),
  N('En grupp testade en flotte av kork tre gånger. Den bar 200 gram, 240 gram och 220 gram. Vad är medelvärdet i gram?', 220, [[660,'Det är alla tre tillsammans. Vad ska du göra sedan för att få ett medelvärde?'],[240,'Det är det största värdet. Hur räknar man ut ett medelvärde?']],
    ['Vad blir de tre talen tillsammans?','Dela summan med antalet tester.'],
    '200 + 240 + 220 = 660. 660 : 3 = 220 gram. Ett medelvärde visar resultatet av flera tester med ett tal.'),
  V('Första testet gick dåligt: lådan läckte. Vad ska gruppen göra med det i rapporten?', 'Berätta om det och vad som ändrades.',
    [['Hoppa över det så att lådan ser bättre ut.','Kan läsaren då förstå varför lådan ser ut som den gör?'],['Skriva att lådan var tät.','Är det sant?']],
    ['Vad kan någon annan lära sig av ett test som gick fel?','Hur ska läsaren annars förstå förbättringen?'],
    'Ett test som går fel visar vad som behöver ändras. Det gör rapporten ärlig och hjälper den som vill bygga vidare.'),
  V('Vem ska kunna förstå en teknisk rapport?', 'Någon som inte var med och byggde',
    [['Bara de som byggde saken','Behöver de en rapport för att veta vad de själva gjorde?'],['Bara den som är ingenjör och har arbetat länge med teknik','Hur ska du då förklara ord som inte alla kan?']],
    ['Vem har mest nytta av att läsa den?','Tänk på någon som vill bygga en likadan nästa år.'],
    'Rapporten är till för dem som inte var med. Därför måste den vara tydlig och förklara ord som kan vara nya.'),
  V('I vilken del av rapporten hör den här meningen hemma? ”Efter testet bytte vi pappret mot plast, för pappret blev blött.”', 'Förbättring',
    [['Krav','Berättar meningen vad saken måste klara, eller vad som ändrades?'],['Behov','Behovet finns innan man börjar bygga. När händer det här?']],
    ['Vad var det som ändrades?','Kommer meningen före eller efter testet?'],
    'Meningen berättar vad som ändrades efter testet och varför. Det är förbättringen.')
];

const TR2 = [
  V('Läs utdraget ur en rapport. Vilken uppgift saknas för att någon annan ska kunna bygga en likadan ramp?', 'Rampens längd och höjd',
    [['Vem i gruppen som sågade','Behöver man veta det för att bygga?'],['Vad gruppen tyckte om arbetet','Påverkar det hur rampen ska se ut?']],
    ['Tänk dig att du står med en bräda i handen. Vad behöver du veta?','Materialet står i texten. Vad står inte?'],
    'Utan mått går det inte att bygga en likadan. Namn och tyckande påverkar inte konstruktionen.', TEXT('Lösning (skriven för övningen)', 'Rampen är gjord av en bräda av furu. Undersidan har två stöd av trä. Ovanpå sitter sandpapper så att hjulen får bra grepp.')),
  V('Tabellen visar ett test av tre lock till en termos. Kravet är minst 60 grader efter fyra timmar. Vad ska stå i rapporten?', 'Lock B klarade kravet, men inte A och C.',
    [['Alla tre locken höll vattnet varmt.','Vad säger kravet? Jämför varje rad med 60.'],['Lock A var bäst, för det var billigast.','Står det något om pris i tabellen eller i kravet?']],
    ['Vilken siffra ska du jämföra med?','Gå igenom raderna. Vilka är 60 eller mer?'],
    'Bara lock B var över 60 grader. I rapporten jämför man varje resultat med kravet.', TABELL('Efter fyra timmar', ['Lock','Temperatur'], [['A','52 grader'],['B','64 grader'],['C','58 grader']])),
  V('Vilket krav är skrivet så att det går att testa?', 'Bron ska hålla för 5 kilo i en minut.',
    [['Bron ska vara stark och hållbar.','Hur vet du när den är tillräckligt stark?'],['Bron ska se modern ut i den stad där den står.','Kan två personer mäta samma sak och få samma svar?']],
    ['Vilket krav kan två personer testa och få samma svar?','Leta efter något som går att mäta.'],
    'Vikt och tid går att mäta. Då kan alla vara överens om bron klarade kravet.'),
  T('I rapporten står: ”Vi mätte hur länge batteriet räckte. Det räckte i 6 timmar.” Vad kallas den del av rapporten som berättar vad man provade och mätte?', 'test', ['testet','testdelen','testning','resultat','resultatet'],
    [['lösning','Lösningen berättar hur saken är byggd. Vad heter det när man provar den?'],['krav','Kravet bestäms före. Vad gör man för att se om det är uppfyllt?']],
    ['Vad gjorde gruppen med batteriet?','Ordet har fyra bokstäver och används också om ett prov.'],
    'Det är testet. Där står vad man gjorde, vad man mätte och vad resultatet blev.', 'Gruppen provade och mätte. Vilket kort ord passar?'),
  O('Fyra anteckningar från ett bygge. Ordna dem som i en rapport.', ['Vi satte dit en tyngre fot. Då stod den kvar.','Lampan föll när vinden var 5 meter per sekund.','Lampan ska stå stadigt utomhus.','Lampan har en stång av bambu och en fot av trä.'], 'CDBA',
    ['Vilken anteckning är ett krav? Vilken beskriver bygget?','Ändringen kommer efter testet. Vad kommer före testet?'],
    'Krav (C), lösning (D), test (B) och förbättring (A).', 'Tänk krav, lösning, test, förbättring. Vilken anteckning hör till vilken del?'),
  V('En grupp skriver: ”Hjulen gnisslade. Vi tror att det beror på att axeln är sned.” Varför är det bra att skriva ”vi tror”?', 'Läsaren ser vad som är mätt och vad som är en gissning.',
    [['Gruppen slipper ta ansvar om någon del av vagnen går sönder.','Handlar rapporten om skuld eller om kunskap?'],['Rapporten blir roligare att läsa.','Är målet med en rapport att roa?']],
    ['Hörde gruppen gnisslet? Har de mätt axeln?','Vad är säkert, och vad är inte undersökt?'],
    'Gnisslet är något de såg och hörde. Orsaken är en tolkning. Läsaren måste kunna skilja dem åt.'),
  N('Kravet är att en vagn ska rulla minst 4 meter. Fem tester gav 3,5 m, 4,2 m, 4,0 m, 4,6 m och 3,8 m. Hur många av testerna klarade kravet?', 3, [[2,'Räcker det att rulla precis 4 meter? Läs ordet ”minst” igen.'],[5,'Jämför varje tal med 4. Är 3,5 tillräckligt?']],
    ['Vad betyder ”minst 4 meter”?','Gå igenom talen ett i taget. Är det 4 eller mer?'],
    '4,2, 4,0 och 4,6 är minst 4 meter. Det är tre av fem tester. Så kan det också stå i rapporten.'),
  V('Yasmin läser gruppens rapport och frågar: ”Vad är en list?” Hur bör gruppen ändra rapporten?', 'Förklara ordet första gången det används',
    [['Ta bort hela stycket där ordet finns','Vad händer med det som läsaren behövde veta?'],['Skriva ordet med större bokstäver','Förstår Yasmin ordet bättre om det syns mer?']],
    ['Kan det finnas fler läsare som undrar samma sak?','Vad gör en ordlista för nytta?'],
    'Fackord får vara med, men de ska förklaras. En kort förklaring inom parentes räcker ofta.'),
  V('Diagrammet visar hur många dagar växterna fick vatten med tre olika snören. Vilken mening beskriver diagrammet sakligt?', 'Tunt snöre räckte längst, i 8 dagar.',
    [['Tunt snöre är alltid bäst för alla växter.','Har gruppen testat alla växter? Vad visar diagrammet egentligen?'],['Tjockt snöre räckte nästan lika länge som tunt.','Läs av de två staplarna. Hur många dagar skiljer?']],
    ['Vilken mening säger bara det som går att läsa av?','Läs av längden på varje stapel.'],
    'Diagrammet visar dagar för just de här tre snörena. Ordet ”alltid” påstår mer än testet visar.', STAPLAR('Så länge räckte vattnet', 'dagar', 10, 2, [['Tjockt',4],['Mellan',6],['Tunt',8]]))
];

const TR3 = [
  V('Mellan två tester bytte gruppen både batteri och lampa. Nu lyser ficklampan dubbelt så länge. Vad kan de skriva i rapporten?', 'Ändringarna hjälpte tillsammans, men vi vet inte hur mycket var och en gjorde.',
    [['Det nya batteriet gjorde hela skillnaden.','Hur vet de att det inte var lampan?'],['Den nya lampan drar mindre ström än den gamla, så det var bara den som gjorde att det gick bättre.','Har de testat lampan med det gamla batteriet?']],
    ['Hur många saker ändrades samtidigt?','Vad skulle de ha behövt testa för att veta säkert?'],
    'När två saker ändras på en gång går det inte att säga vilken som hjälpte. Ett bättre test ändrar en sak i taget.'),
  V('Läs avsnittet. Vad är det största problemet med det som en testdel i en rapport?', 'Det går inte att veta hur testet gjordes.',
    [['Det är för kort för att vara med i en rapport.','Kan en kort testdel vara bra om rätt saker står där?'],['Det nämner inte vem som har skrivit texten.','Skulle ett namn göra att du kan göra om testet?']],
    ['Försök göra om testet utifrån texten. Vad behöver du veta?','Hur tung last? Hur många gånger? Hur mätte de?'],
    'Det saknas last, antal försök och mått. Utan det kan ingen kontrollera resultatet eller göra om testet.', TEXT('Test (skriven för övningen)', 'Vi testade stolen och den höll. Sedan testade vi den igen och då höll den också. Alla blev nöjda.')),
  V('Två grupper har löst samma behov: att bära fyra muggar på en gång. Kravet är att inget spills på 20 meter. Vilken slutsats stämmer med tabellen?', 'Bricka 2 är säkrare, men den väger mer.',
    [['Bricka 1 är bäst i alla avseenden.','Jämför raden om spill. Vilken bricka klarade kravet flest gånger?'],['Brickorna är lika bra, för båda väger under ett kilo.','Är vikten ett krav i uppgiften?']],
    ['Vilken rad hör ihop med kravet?','Vad är en fördel och vad är en nackdel med varje bricka?'],
    'Bricka 2 klarade kravet 9 gånger av 10. Den är tyngre, och det bör också stå i rapporten.', TABELL('Tio försök var', ['Fråga','Bricka 1','Bricka 2'], [['Utan spill','4 av 10','9 av 10'],['Vikt','300 gram','650 gram']])),
  T('Slutet av en rapport berättar om lösningen klarade kraven och vad nästa steg är. Vad kallas det man kommer fram till sist? Slut…', 'sats', ['slutsats','slutsatsen','satsen','slutsatser'],
    [['resultat','Resultatet är det man mätte. Vad heter det man kommer fram till av resultatet?'],['ord','Ett slutord är mer en hälsning. Vad heter det man drar av ett resultat?']],
    ['Man ”drar” den när man har alla fakta.','Ordet slutar på samma ord som en grammatisk mening, till exempel huvud…'],
    'Det kallas slutsats. Den bygger på testerna och svarar på om lösningen uppfyllde behovet.', 'Man drar en slut… Vilken ändelse passar?'),
  N('En grupp vill förbättra en isolerad låda. I test 1 sjönk temperaturen 24 grader på två timmar. Efter förbättringen sjönk den 18 grader. Med hur många procent minskade temperaturfallet?', 25, [[6,'Det är skillnaden i grader. Hur stor del är den av 24?'],[75,'Så stor del är kvar. Hur stor del har försvunnit?'],[33,'Du har jämfört med 18. Vilket värde gällde före förbättringen?']],
    ['Hur många grader bättre blev det?','Jämför skillnaden med värdet från början.'],
    '24 − 18 = 6 grader. 6 : 24 = 0,25 = 25 procent. Procent gör det enklare att jämföra olika förbättringar.'),
  V('En grupp testade sin cykelhållare på en enda cykel. I rapporten står: ”Hållaren passar alla cyklar.” Hur bör meningen ändras?', '”Hållaren passade cykeln vi testade. Fler cyklar behöver provas.”',
    [['”Hållaren passar säkert nästan alla cyklar i hela världen.”','Hur många cyklar har de provat?'],['”Hållaren passar.”','Vad är det som den passar? Får läsaren veta hur mycket som är testat?']],
    ['Vad vet gruppen säkert?','Leta efter meningen som säger precis så mycket som testet visar.'],
    'En rapport ska inte påstå mer än testerna visar. Då vet läsaren också vad som är kvar att undersöka.'),
  O('En ingenjör läser en rapport om en stol som gick sönder i ett test. Ordna hur rapporten används.', ['Gör ett nytt test på samma sätt som förut.','Läser vilken del som gick sönder och vid vilken last.','Ändrar bara den delen.','Jämför det nya resultatet med det gamla.'], 'BCAD',
    ['Vad måste ingenjören veta innan något kan ändras?','Kan man jämföra resultat innan det finns två?'],
    'Först läser ingenjören vad som hände (B), ändrar delen (C), testar likadant (A) och jämför (D). Det fungerar bara om rapporten är noggrann.', 'Börja med att läsa. Vad behövs innan man kan jämföra?'),
  V('Företag skriver ofta rapporter om olyckor och fel, också när det är pinsamt för företaget. Vad är det bästa skälet?', 'Andra kan undvika samma fel.',
    [['Det ger företaget bättre reklam.','Är det god reklam att något gick fel?'],['Felet försvinner när man skriver ner det.','Kan en text laga en maskin?']],
    ['Vem kan ha nytta av att läsa om ett fel?','Tänk på flygplan. Varför utreder man varje olycka så noga?'],
    'När fel beskrivs öppet kan andra lära av dem. Så har till exempel flyget blivit säkrare.'),
  V('Du ska korta en rapport till två meningar åt någon som snabbt ska välja en lösning. Vad är viktigast att ha med?', 'Behovet och om lösningen klarade kraven',
    [['Alla mått och en lista över allt material som användes','Hinner någon läsa det på två meningar?'],['Vilka dagar gruppen arbetade','Hjälper datumen läsaren att välja?']],
    ['Vad måste läsaren veta för att kunna välja?','Vad är frågan, och vad är svaret?'],
    'En sammanfattning ger det viktigaste: varför saken behövs och hur bra den fungerade. Detaljerna finns i rapporten.')
];

omrade({ arskurs:8, amne:'teknik', omrade:'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn:'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak8-programmera-villkor', spar:1, uppgift:P1[0] },
    { del:'teknik-ak8-programmera-villkor', spar:1, uppgift:P1[2] },
    { del:'teknik-ak8-teknisk-rapport', spar:1, uppgift:TR1[1] },
    { del:'teknik-ak8-programmera-villkor', spar:2, uppgift:P2[7] },
    { del:'teknik-ak8-teknisk-rapport', spar:2, uppgift:TR2[2] },
    { del:'teknik-ak8-programmera-villkor', spar:2, uppgift:P2[2] },
    { del:'teknik-ak8-programmera-villkor', spar:3, uppgift:P3[1] },
    { del:'teknik-ak8-teknisk-rapport', spar:3, uppgift:TR3[0] }
  ],
  delar: {
    'teknik-ak8-programmera-villkor': {
      titel:'Program med villkor',
      forklaring: [
        'Ett [[villkor]] är en fråga som programmet får svaret ja eller nej på. Frågan går ofta till en [[sensor]]. Med ”om … [[annars]] …” väljer programmet väg. Raderna som är indragna hör till raden ovanför.',
        'En [[upprepning]] gör samma rader flera gånger. ”Upprepa 5 gånger” kör ett bestämt antal [[varv]]. ”Upprepa tills” kör till dess svaret blir ja. Här ställs frågan före varje varv. ”För alltid” slutar inte så länge maskinen är på.',
        'Var noga med gränsen. ”Över 10” räknar inte med 10, men ”minst 10” gör det. ”Under 10” räknar inte med 10, men ”högst 10” gör det. ”Och” kräver att båda sakerna är sanna. Med ”eller” räcker det med en.',
        'Ett fel i ett program heter [[bugg]]. En vanlig bugg är en [[oändlig loop]]: en upprepning som borde sluta men aldrig gör det. Testa därför programmet med flera olika värden.',
      ],
      exempel: { titel:'Exempel: automaten med handsprit', steg:[
        'Programmet är: för alltid: om en hand är under sensorn: ge en dos och vänta 2 sekunder. annars: gör inget.',
        'Villkoret är frågan: Är en hand under sensorn?',
        'Ingen hand: svaret är nej. Automaten väntar och frågar igen.',
        'En hand: svaret är ja. Automaten ger en dos.',
        'Väntetiden behövs. Annars frågar programmet igen direkt och ger många doser till samma hand.'] },
      ord: {
        'villkor':'En fråga med svaret ja eller nej. Svaret bestämmer vad programmet gör.',
        'annars':'Det som görs när svaret på frågan är nej.',
        'sensor':'En del som känner av något, till exempel ljus, vikt eller rörelse.',
        'upprepning':'Rader i ett program som körs flera gånger. Kallas också loop.',
        'varv':'En gång genom raderna i en upprepning.',
        'bugg':'Ett fel i ett program.',
        'oändlig loop':'En upprepning som aldrig slutar fast den borde.',
      },
      antal: 8,
      spar: { 1:P1, 2:P2, 3:P3 },
      skriv: {
        uppgift:'En automatisk matskål ska ge en katt mat klockan 7 och klockan 17. Den ska bara fylla på om skålen är tom.\n\nFörklara hur programmet fungerar. Beskriv villkoret och vilken upprepning som behövs. Beskriv också något som kan gå fel och hur man skyddar sig. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit villkoret som en fråga med svaret ja eller nej.','Jag har skrivit vilken upprepning programmet behöver.','Jag har skrivit om något som kan gå fel och ett skydd.','Jag har skrivit 6–8 meningar.'],
        exempel:'Programmet måste kontrollera klockan hela tiden, så raderna ligger i ”för alltid”. Frågan är: …',
        modell: {
          1:'Programmet körs för alltid. Det frågar om klockan är 7 eller 17. Det frågar också om skålen är tom. Om båda svaren är ja fyller automaten på mat. Annars gör den ingenting. Maten kan ta slut i behållaren, och då behövs en lampa som varnar.',
          2:'Programmet ligger i ”för alltid”, eftersom det ska fungera varje dag. Villkoret är: Är klockan 7 eller 17, och är skålen tom? Om svaret är ja ger automaten en portion. Annars väntar den och frågar igen. Ett problem är att katten kan äta upp maten på en minut. Då är klockan fortfarande 7 och skålen tom, så katten får en portion till. Därför ska programmet vänta en timme efter varje portion.',
          3:'Programmet behöver ”för alltid”, eftersom det måste kontrollera klockan varje dag. Villkoret har två delar: klockan är 7 eller 17, och skålen är tom. Mellan delarna står ”och”, för båda måste vara sanna. Om svaret är ja ger automaten en portion och väntar sedan en timme. Utan väntetiden kan en snabb katt få flera portioner medan klockan är 7. Ett annat problem är att sensorn i skålen kan bli smutsig och alltid svara nej. Då får katten ingen mat alls. Därför ska en lampa blinka om automaten inte har gett mat på ett dygn.',
        },
      },
    },
    'teknik-ak8-teknisk-rapport': {
      titel:'Skriv en teknisk rapport',
      forklaring:[
        'En [[teknisk rapport|rapport]] berättar för någon som inte var med vad ni byggde, varför och hur bra det fungerade.',
        'Rapporten har fasta delar. [[Behov]]: vilket problem finns? [[Krav]]: vad måste lösningen klara? Lösning: hur är den byggd? Test: vad gjorde ni och vad visade mätningen? [[Förbättring]]: vad ändrades och varför?',
        'Språket ska vara [[sakligt|saklig]]. Skriv ”hyllan höll för 12 kilo” i stället för ”hyllan blev jättebra”. Siffror går att kontrollera.',
        'Skilj på det ni såg och det ni tror. Ta också med det som gick fel, för det förklarar varför ni ändrade något. Påstå inte mer än testerna visar.'
      ],
      exempel:{ titel:'Exempel: från anteckning till rapport', steg:[
        'Anteckningen är: ”Kartonghyllan rasade direkt haha, vi tejpade mer och då gick det.”',
        'Fråga vad som hände: hur mycket last låg det på hyllan? Gruppen minns: 2 kilo.',
        'Fråga vad som ändrades: de satte dubbel kartong under hyllan. Sedan höll den för 2 kilo i en timme.',
        'Rapporttexten blir: ”I test 1 rasade hyllan med 2 kilo last. Vi förstärkte undersidan med dubbel kartong. I test 2 höll hyllan för 2 kilo i en timme.”'] },
      ord:{ 'rapport':'En text med fasta delar som berättar vad man har gjort och kommit fram till.', 'behov':'Problemet, alltså varför saken behövs.', 'krav':'Något som lösningen måste klara. Ska gå att testa.', 'saklig':'Berättar hur det är, inte vad man tycker.', 'förbättring':'En ändring som gör lösningen bättre.', 'skiss':'En enkel teckning som visar hur något ser ut.', 'medelvärde':'Summan av alla värden delad med antalet värden.', 'slutsats':'Det man kommer fram till med hjälp av resultatet.', 'isolerad':'Skyddad så att värme inte kommer ut eller in så snabbt.' },
      antal:8, spar:{ 1:TR1, 2:TR2, 3:TR3 },
      skriv:{
        uppgift:'Skriv en kort teknisk rapport om mobilstället i anteckningarna. Använd rubrikerna Behov, Krav, Lösning, Test och Förbättring. Anteckningar: Mobilen ramlar när man lagar mat efter recept. Ska stå stadigt och tåla vatten. Vikt kartong, 12 cm bred. Test: stod i en timme men blev mjukt av vatten. Bytte till plast från en förpackning. Nytt test: stod i en timme och tålde vatten. Skriv 6–10 meningar.',
        checklista:['Alla fem delarna finns med.','Jag använder siffror från anteckningarna.','Jag skriver sakligt, utan att tycka.','Jag förklarar varför materialet byttes.','Jag har skrivit 6–10 meningar.'],
        exempel:'Behov: När man lagar mat efter recept … Krav: Stället ska …',
        modell:{
          1:'Behov: Mobilen ramlar när man lagar mat efter recept. Krav: Stället ska stå stadigt och tåla vatten. Lösning: Stället är gjort av vikt kartong. Det är 12 cm brett. Test: Stället stod i en timme. Men kartongen blev mjuk av vatten. Förbättring: Vi bytte till plast. Då tålde stället vatten.',
          2:'Behov: När man lagar mat efter ett recept i mobilen ramlar den ofta. Krav: Stället ska stå stadigt i minst en timme och tåla vatten. Lösning: Den första modellen var av vikt kartong och 12 cm bred. Test 1: Mobilen stod kvar i en timme, men kartongen blev mjuk när den blev blöt. Förbättring: Vi bytte kartongen mot plast från en förpackning, eftersom plast inte suger upp vatten. Test 2: Mobilen stod kvar i en timme och stället tålde vatten. Båda kraven var då uppfyllda.',
          3:'Behov: Den som lagar mat efter ett recept i mobilen behöver ha den stående, men den ramlar ofta. Krav: Stället ska hålla mobilen stadigt i minst en timme och tåla vatten. Lösning: Stället viks av ett enda stycke och är 12 cm brett. Den första modellen gjordes av kartong. Test 1: Mobilen stod kvar i en timme, men kartongen blev mjuk av vatten. Bara ett av kraven var alltså uppfyllt. Förbättring: Vi behöll formen och bytte bara materialet, till plast från en förpackning. Test 2: Stället klarade båda kraven. Vi har testat med en enda mobil, så vi vet inte om stället klarar en som är tyngre.'
        }
      }
    }
  },
});
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Område: Teknik, människa, samhälle och miljö (teknik åk 8) */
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
/* Lästext och tabell. Lägg som sista argument. */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const r1 = n => Math.round(n * 10) / 10;
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, bx = x2 - u * 9, by = y2 - v * 9;
  return LIN(x1, y1, bx, by) + `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx - v * 5)},${r1(by + u * 5)} ${r1(bx + v * 5)},${r1(by - u * 5)}" fill="currentColor"/>`; };
const RUTA = (x, y, b, h, t = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${b}" height="${h}" rx="3" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>` + (t ? TXT(x + b / 2, y + h / 2 + 5, t) : '');
/* Transformator: två ringar som går in i varandra, med namn */
const TRAFO = (x, y, namn = '', dx = 32, dy = 5) => `<circle cx="${x}" cy="${y - 6}" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y + 6}" r="10" fill="none" stroke="currentColor" stroke-width="2"/>` + (namn ? TXT(x + dx, y + dy, namn) : '');

/* ---------- Del 1: Elens väg till uttaget ---------- */
const KEDJA = SVG(282, 'Elens väg uppifrån och ner. Kraftverk, sedan en transformator, stamnät 400 000 volt, en transformator, regionnät 130 000 volt, en transformator märkt X, lokalnät 10 000 volt, en transformator och sist hus 230 volt.',
  [['kraftverk'],['stamnät 400 000 V'],['regionnät 130 000 V'],['lokalnät 10 000 V'],['uttag i hus 230 V']].map(([t], i) => RUTA(40, 4 + i * 61, 190, 28, t) + (i < 4 ? LIN(135, 32 + i * 61, 135, 33 + i * 61) + TRAFO(135, 48.5 + i * 61, i === 2 ? 'X' : '') : '')).join(''));
const E1 = [
  V('Figuren visar elens väg. Ringarna är transformatorer. Vad gör transformatorn vid X?', 'Den sänker spänningen till 10 000 V',
    [['Den höjer spänningen till 130 000 V','Åt vilket håll går elen i figuren? Vilken ruta kommer före X?'],['Den lagrar el till nästa dag','Vad är det som är olika i rutan före X och rutan efter?']],
    ['Vilken spänning står i rutan ovanför X, och vilken i rutan under?','Elen går uppifrån och ner. Jämför talen.'],
    'Före X är spänningen 130 000 V, och efter X är den 10 000 V. Transformatorn sänker alltså spänningen.', KEDJA),
  N('I en stor ledning är spänningen 220 000 V. En transformator sänker den till 20 000 V. Hur många gånger så hög är den första spänningen som den andra?', 11,
    [[200000,'Det är skillnaden i volt. Frågan är hur många gånger 20 000 ryms i 220 000. Hur räknar du då?'],[1100,'Kontrollera nollorna. Hur många gånger ryms 20 tusen i 220 tusen?'],[110,'Kontrollera nollorna. Hur många gånger ryms 20 tusen i 220 tusen?']],
    ['Räknar man med plus, minus, gånger eller delat när frågan är ”hur många gånger så hög”?','Stryk lika många nollor i båda talen innan du delar.'],
    '220 000 / 20 000 = 11. Den första spänningen är 11 gånger så hög.'),
  V('En grävmaskin skadar en kabel i ett villaområde. Tjugo hus blir utan el, men resten av staden har el. Vilken del av elnätet är skadad?', 'Lokalnätet',
    [['Stamnätet','Stamnätet för el till stora delar av landet. Hur många skulle märka ett fel där?'],['Kraftverket','Resten av staden har el. Vad betyder det för kraftverket?']],
    ['Vilken del av nätet är närmast husen?','Tänk på hur många som blir utan el. Ju längre bort från husen felet är, desto fler märker det.'],
    'Lokalnätet för elen den sista biten till husen. Därför märks felet bara i några hus.'),
  T('I ett elnät måste det varje sekund produceras lika mycket el som det används. Vad kallas det när de två är lika stora?', 'balans', ['balansen','i balans','jämvikt','effektbalans','kraftbalans','balanserat'],
    [['spänning','Spänning mäts i volt. Vilket ord säger att två saker är lika stora?'],['frekvens','Frekvensen visar hur det går. Men vad heter det när de två är lika stora?']],
    ['Vilket ord används om en våg som står rakt?','Ordet används också om en person som går på en lina utan att falla.'],
    'Det kallas balans. Om användningen ökar måste också produktionen öka, annars kommer nätet ur balans.', 'Tänk på en gammaldags våg med två skålar. Vad är den i när skålarna väger lika mycket?'),
  V('En boll hamnar innanför stängslet till en transformatorstation. På stängslet sitter en skylt med en blixt. Vad är rätt att göra?', 'Låta bollen ligga och be en vuxen ringa elnätsföretaget',
    [['Klättra över snabbt medan någon annan håller vakt','Hjälper det att någon vaktar mot el med hög spänning?'],['Peta ut bollen genom stängslet med en lång pinne','El med hög spänning kan hoppa genom luften. Hur nära kommer pinnen och handen?']],
    ['Vad betyder skylten med blixten?','Vilka får gå in där, och vem kan be dem om hjälp?'],
    'Där inne är spänningen livsfarlig, och strömmen kan hoppa utan att man rör något. Bara utbildad personal får gå in. En boll går att ersätta. Är någon i fara ringer man 112.'),
  V('Vattenkraftverk, vindkraftverk och kärnkraftverk använder olika energikällor. Vad är lika i alla tre?', 'En generator snurrar och ger el',
    [['Vatten kokas till ånga först','I vilket av de tre behövs värme? Behövs det när vinden driver bladen?'],['De ger bara el när det blåser','Vilket av de tre beror på vinden?']],
    ['Vad behöver snurra för att det ska bli el i alla tre?','Något får en axel att snurra: vatten, vind eller ånga. Vad sitter på axeln?'],
    'Vatten, vind eller ånga får en axel att snurra. På axeln sitter en generator, som gör rörelsen till el. Solceller fungerar på ett annat sätt och har ingen generator.'),
  O('Ordna det som händer i ett vattenkraftverk.',
    ['Generatorn gör rörelsen till el.','Vatten från dammen forsar ner genom ett rör.','Transformatorn höjer spänningen innan elen går ut i nätet.','Vattnet får turbinen att snurra.'], 'BDAC',
    ['Var finns energin innan något har börjat röra sig?','Följ energin: vatten, rörelse, el. Vad görs med elen sist?'],
    'Vattnet forsar ner (B) och snurrar turbinen (D). Turbinen driver generatorn, som ger el (A). Till sist höjs spänningen (C).',
    'Vad får turbinen att snurra? Och kan spänningen höjas innan det finns någon el?'),
  V('Mätaren visar frekvensen i elnätet. Just nu är den 50 hertz (Hz). Strax före middagen sätter många på spisen, men kraftverken producerar lika mycket som förut. Åt vilket håll går visaren?', 'Åt vänster, till strax under 50 Hz',
    [['Åt höger, till strax över 50 Hz','Då används mer el än som produceras. Får generatorerna det tyngre eller inte?'],['Den står kvar på precis 50 Hz','Vad krävs för att visaren ska stå stilla? Är det så just nu?']],
    ['Används det mer eller mindre el än som produceras?','Tänk på en cykel i en uppförsbacke. Vad händer med farten om du trampar lika hårt som förut?'],
    'Användningen är större än produktionen. Generatorerna bromsas lite, och frekvensen sjunker under 50 Hz. Kraftverken måste öka.',
    (() => { const P = (g, R) => [150 + R * Math.sin(g * Math.PI / 180), 112 - R * Math.cos(g * Math.PI / 180)]; let s = ''; for (let i = -4; i <= 4; i++) s += LIN(...P(i * 15, 78), ...P(i * 15, i % 2 ? 84 : 90)); const [a, b] = [P(-66, 84), P(66, 84)];
      return SVG(142, 'En rund mätare märkt hertz. Skalan går från 49,8 till vänster till 50,2 till höger. Visaren pekar rakt upp på 50.', `<path d="M${r1(a[0])} ${r1(a[1])}A84 84 0 0 1 ${r1(b[0])} ${r1(b[1])}" fill="none" stroke="currentColor" stroke-width="2"/>` + s + LIN(150, 112, 150, 40, 4) + `<circle cx="150" cy="112" r="6" fill="currentColor"/>` + TXT(...P(-60, 108), '49,8') + TXT(...P(60, 108), '50,2') + TXT(150, 14, '50') + TXT(150, 134, 'hertz (Hz)')); })()),
  V('Strömmen bryts i en stadsdel. Alla lampor slocknar i samma ögonblick. Varför lyser de inte vidare en stund på el som finns kvar i ledningarna?', 'Ledningarna lagrar ingen el, den görs när den används',
    [['Elen i ledningarna rinner tillbaka till kraftverket','Är elen något som ligger i ledningen och kan rinna, som vatten i ett rör?'],['Lamporna är inställda på att släckas samtidigt','Vad händer med alla andra apparater i husen? Är de också inställda så?']],
    ['När görs den el som en lampa använder just nu?','Jämför elnätet med ett batteri. Vilket av dem är gjort för att lagra energi?'],
    'I elnätet görs elen i samma stund som den används. Ledningarna är ingen lagringsplats. Den som vill spara energi behöver till exempel ett batteri eller en damm.'),
];
const E2 = [
  N('En ledning för hela tiden lika mycket el, men spänningen kan väljas. När spänningen dubblas blir förlusten en fjärdedel. Hur stor blir förlusten vid 400 kV, i megawatt (MW)?', 2,
    [[4,'Du har delat med 2. Hur stor del av förlusten är kvar när spänningen dubblas?'],[0,'Förlusten blir mindre och mindre, men tar den slut? Vad är en fjärdedel av 8?']],
    ['Vad händer med talen i tabellen från den första raden till den andra?','Från 200 till 400 kV dubblas spänningen en gång till. Gör samma sak med förlusten.'],
    'Från 100 till 200 kV blir 32 till 8, en fjärdedel. Från 200 till 400 kV blir 8 till 2. Förlusten är 2 MW. Därför används hög spänning på långa sträckor.',
    TABELL('En lång ledning (skrivet för övningen)', ['Spänning','Förlust'], [['100 kV','32 MW'],['200 kV','8 MW'],['400 kV','?']])),
  V('Figuren visar ledningar mellan ett kraftverk och tre orter. Vilken ledning är mest sårbar, så att en ort blir utan el om bara den går av?', 'Ledningen mellan B och C',
    [['Ledningen mellan kraftverket och A','Finns det en annan väg till A om den ledningen går av?'],['Ledningen mellan A och B','Kan både A och B få el på något annat sätt?']],
    ['Vilken ort har bara en väg till kraftverket?','Ta bort en ledning i taget med fingret. Följ sedan de andra till varje ort.'],
    'A och B kan få el från två håll. C har bara ledningen från B. Går den av blir C utan el. En till ledning till C skulle göra nätet säkrare.',
    SVG(150, 'Ett kraftverk är kopplat till ort A och till ort B. Ort A och ort B är också kopplade till varandra. Ort C är bara kopplad till ort B.', LIN(50, 75, 140, 25, 3) + LIN(50, 75, 140, 125, 3) + LIN(140, 25, 140, 125, 3) + LIN(140, 125, 255, 125, 3) + `<rect x="8" y="58" width="84" height="34" style="fill:var(--t-bg,var(--n-tint))"/><rect x="8" y="58" width="84" height="34" fill="none" stroke="currentColor" stroke-width="2"/>`.replace('fill="none"', 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"') + TXT(50, 80, 'kraftverk') + [['A', 140, 25], ['B', 140, 125], ['C', 255, 125]].map(([b, x, y]) => `<circle cx="${x}" cy="${y}" r="17" style="fill:var(--t-bg,var(--n-tint))"/><circle cx="${x}" cy="${y}" r="17" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>` + TXT(x, y + 5, b)).join(''))),
  N('En region använder 140 megawatt (MW). Den får 60 MW från vattenkraft, 45 MW från vindkraft och 35 MW från ett kraftvärmeverk. Då minskar vinden, så att vindkraften ger 25 MW. Samtidigt ökar användningen med 10 MW. Hur många MW mer måste vattenkraften ge?', 30,
    [[20,'Du har räknat med vinden. Vad mer ändrades?'],[10,'Du har räknat med användningen. Vad mer ändrades?'],[90,'Så mycket ska vattenkraften ge sammanlagt. Hur mycket mer är det än förut?']],
    ['Var nätet i balans från början?','Räkna ut hur mycket vinden minskade. Vad måste också täckas?'],
    'Från början: 60 + 45 + 35 = 140, balans. Vinden minskar med 20 MW och användningen ökar med 10 MW. 20 + 10 = 30 MW mer behövs.'),
  V('Diagrammet visar hur mycket el en stad använder vid fyra tider på dygnet. Ett lager har 40 eldrivna truckar som laddas i tre timmar. När avlastar laddningen nätet bäst?', 'Med start klockan 02, när de flesta sover',
    [['Med start klockan 07, när arbetsdagen börjar','Hur mycket el använder staden vid den tiden? Behövs det mer då?'],['Med start klockan 17, när truckarna har kört klart','Det är praktiskt. Men vilken stapel är högst i diagrammet?']],
    ['Vid vilken tid är det mest plats kvar i nätet?','Jämför staplarna. Tänk på vad som händer med en stapel om laddningen läggs till.'],
    'Klockan 02 använder staden minst el. Laddning då gör att de höga topparna inte blir ännu högre. Det kallas att flytta användningen.',
    STAPLAR('Stadens elanvändning', 'megawatt (skrivet för övningen)', 40, 10, [['kl. 02', 10], ['kl. 07', 30], ['kl. 12', 25], ['kl. 17', 40]])),
  V('Tabellen beskriver tre energikällor utan att säga vilka de är. Vilken beskrivning passar på vindkraft?', 'Källa 2',
    [['Källa 1','Vilken energikälla har dammar som kan släppa på mer eller mindre vatten?'],['Källa 3','Vilken energikälla ger radioaktivt avfall?']],
    ['Vilken av källorna kan människor inte styra helt själva?','Läs raderna om nackdelar. Vad måste finnas för att ett vindkraftverk ska snurra?'],
    'Vindkraft beror på vädret, och verken syns och hörs. Källa 1 är vattenkraft, och källa 3 är kärnkraft. Alla tre har mycket låga utsläpp av koldioxid när de är i gång.',
    TABELL('Tre energikällor', ['Källa','Fördel','Nackdel'], [['1','kan styras snabbt','dammar ändrar älvar'],['2','bränslet är gratis','elen beror på vädret'],['3','ger jämn el','avfall som strålar']])),
  T('Växelströmmen i elnätet svänger fram och tillbaka 50 gånger per sekund i Sverige. Antalet svängningar per sekund mäts i hertz. Vad heter storheten?', 'frekvens', ['frekvensen','nätfrekvens','elfrekvens','frekvensen i nätet'],
    [['spänning','Spänning mäts i volt. Vad är det som mäts i hertz?'],['effekt','Effekt mäts i watt. Vad är det som mäts i hertz?'],['ström','Ström mäts i ampere. Vad heter antalet svängningar per sekund?']],
    ['Vilket ord används också om toner, där hertz är enheten?','Ordet finns i stycket om balans i förklaringen.'],
    'Storheten är frekvens. Den ska vara 50 Hz och visar om produktionen och användningen är lika stora.', 'Vad heter storheten som berättar hur ofta något svänger på en sekund?'),
  O('Under en storm faller ett träd på en elledning i skogen. Ordna det som händer.',
    ['Montörer reser ut och tar bort trädet.','Skydd i nätet bryter strömmen i ledningen.','Kontrollrummet ser på sina skärmar vilken ledning som är avstängd.','Strömmen kopplas på igen.','Trädet slår emot ledningen.'], 'EBCAD',
    ['Vad måste ha hänt innan någon vet att något är fel?','Bara utbildade montörer arbetar vid ledningen. Vad behöver de veta innan de reser ut?'],
    'Trädet träffar ledningen (E). Skydden bryter strömmen direkt (B). Kontrollrummet ser felet (C) och skickar montörer (A). När allt är lagat kopplas strömmen på (D). Alla andra håller sig långt borta. Den som ser en skadad ledning ringer 112.',
    'Vad sker av sig självt på en gång, och vad måste människor göra efteråt?'),
  V('Ett nätföretag gräver ner sina ledningar i skogen. Förut hängde de i stolpar. Vilken beskrivning innehåller både en fördel och en nackdel?', 'Stormar skadar dem inte, men fel tar längre tid att hitta',
    [['Träd faller inte på dem, och de syns inte i landskapet','Båda är fördelar. Vad kan bli krångligare när något ligger under marken?'],['De är dyra att gräva ner, och fel tar längre tid att hitta','Båda är nackdelar. Varför gör företaget det ändå?']],
    ['Vad skyddar marken mot, och vad gör marken krångligare?','Dela varje svar i två halvor. Är halvorna för eller emot?'],
    'Nedgrävda ledningar skyddas mot träd och is. Men när något går sönder måste felet letas upp och grävas fram. Företaget väger det ena mot det andra.'),
  V('Efter ett kraftverk höjs spänningen med en transformator. Vad händer i ledningen när lika mycket el förs med högre spänning?', 'Strömmen blir mindre, så mindre energi blir värme',
    [['Strömmen blir större, så elen kommer fram fortare','Effekten är lika stor. Vad måste hända med strömmen när spänningen ökar?'],['Elen räcker till fler, för det blir mer energi','Kan en transformator skapa energi? Vad är det den ändrar?']],
    ['Effekten är spänning gånger ström. Vad händer med strömmen om spänningen ökar och effekten är densamma?','Ledningen blir varm av strömmen. Vad betyder en mindre ström för värmen?'],
    'Samma effekt kan föras med hög spänning och liten ström. En mindre ström värmer ledningen mindre. Då går mindre energi förlorad på vägen.'),
];
const E3 = [
  V('År 2025 kom ungefär 39 av Sveriges 167 terawattimmar (TWh) el från vindkraft. Det är nästan en fjärdedel. Någon säger: ”Då kommer nästan en fjärdedel från vinden varje dag.” Vad är fel? (Källa: SCB)', 'Ett helt års summa säger inget om en enskild dag',
    [['Vindkraften gav egentligen mer än hälften av elen','Jämför 39 med hälften av 167. Stämmer det?'],['Siffran gäller bara de dagar då det blåste mycket','Siffran gäller 2025. Vilka dagar räknas med i ett år?']],
    ['Är vinden lika stark alla dagar på året?','Tänk på ett medelvärde. Vad kan gömma sig bakom det?'],
    'Vissa dagar ger vinden mycket mer än en fjärdedel, och andra dagar nästan inget. Därför behövs andra källor, lagring eller handel med andra länder för att hålla balansen.'),
  N('Tre städer behöver 120, 90 och 150 megawatt (MW) en kall kväll. I området finns ett kraftverk som ger 40 MW. Resten kommer genom en ledning som klarar högst 300 MW. Hur många MW måste städerna minska sin användning med?', 20,
    [[60,'Du har räknat som om inget producerades i området. Vad ger kraftverket där?'],[320,'Så mycket behöver komma genom ledningen. Hur mycket klarar den?'],[340,'Så mycket el finns det högst. Hur mycket behöver städerna?']],
    ['Hur mycket behöver städerna tillsammans?','Räkna ut hur mycket el som högst kan komma till städerna. Jämför med behovet.'],
    'Behovet är 120 + 90 + 150 = 360 MW. Det finns högst 300 + 40 = 340 MW. 360 − 340 = 20 MW måste bort.'),
  V('Ett stort kraftverk stannar plötsligt. Nätet behöver hjälp inom en sekund, och hjälpen måste räcka i fem timmar. Tabellen visar tre reserver. Vilken plan är bäst?', 'Batteriet först, och sedan vattenkraften',
    [['Bara batteriet, för det är snabbast','Hur länge räcker batteriet? Hur länge behövs hjälpen?'],['Vattenkraften först, och sedan batteriet','Hur lång tid tar det innan vattenkraften ger hjälp? Vad händer med nätet så länge?']],
    ['Vilka två krav ska planen klara?','Ingen reserv klarar båda kraven själv. Hur kan de hjälpas åt?'],
    'Batteriet hjälper direkt men tar slut efter en timme. Under tiden hinner vattenkraften i gång, och den orkar i många timmar. Olika reserver har olika styrkor.',
    TABELL('Reserver (skrivet för övningen)', ['Reserv','Startar på','Räcker i'], [['Batteri','under 1 s','1 timme'],['Vattenkraft','1 minut','10 timmar'],['Gasturbin','15 minuter','3 dygn']])),
  V('I norra Sverige finns mycket vattenkraft. I söder bor fler människor. En dag finns det gott om el i norr, men i söder är det ont om el. Vilken förklaring är rimligast?', 'Ledningarna mellan norr och söder klarar inte mer',
    [['Elen har tagit slut på den långa vägen','En del blir värme, men hur stor del? Kan all el försvinna så?'],['Elen från vattenkraft kan inte användas i söder','Är el från vattenkraft en annan sorts el? Vad finns mellan norr och söder?']],
    ['Vad måste finnas mellan ett kraftverk och den som använder elen?','Tänk på en väg med för få filer. Det finns bilar, men vad är problemet?'],
    'Varje ledning klarar bara en viss effekt. När den är fullt använd kommer ingen mer el fram. Det kallas flaskhals. Fler ledningar eller mer produktion i söder kan hjälpa.'),
  V('Fyra elever jämför energikällor. Vilken mening stämmer?', 'Alla källor påverkar miljön någonstans, från bygget till slutet',
    [['Förnybara källor påverkar inte miljön när de väl är byggda','Vad händer med fisken i en älv med en damm? Är vattenkraft förnybar?'],['Kärnkraft släpper ut mycket koldioxid när den är i gång','Brinner något i en reaktor? Vad är det som är radioaktivt?'],['En källa som inte kan styras gör ingen nytta i ett elnät','Vad kan vattenkraften göra när det blåser mycket?']],
    ['Stämmer meningen för varje källa du känner till?','Leta efter ett motexempel till varje mening. En mening klarar sig.'],
    'Material ska brytas, något ska byggas, och till sist ska det rivas. Dammar, vindkraftverk, gruvor och avfall påverkar på olika sätt. Därför jämför man flera saker när man väljer.'),
  V('Ett hus har solceller på taket. Mitt på en solig dag blir det strömavbrott i området. Huset har inget batteri. Då stänger solcellernas anläggning av sig själv. Varför är den byggd så?', 'Den som lagar ledningen ska inte få ström i sig',
    [['Solceller måste få el från nätet för att solen ska värma dem','Solceller gör el av ljus. Vad kan hända om de skickar ut el i en trasig ledning?'],['Elen räcker bara till att driva själva anläggningen','På en solig dag ger taket mycket el. Vem kan ta skada av den?']],
    ['Vart går elen från taket om ledningen utanför är trasig?','Tänk på montörerna. Vad tror de om en ledning som är utan ström?'],
    'Anläggningen är kopplad till elnätet. Utan avstängning skulle ledningen kunna få ström från huset. Då vore det farligt för montörerna. Vissa hus har utrustning som kopplar bort huset från nätet först.'),
  O('En stor produktion försvinner plötsligt från elnätet. Ordna det som händer i nätet.',
    ['Snabba reserver hindrar frekvensen från att sjunka mer.','Frekvensen är tillbaka på 50 Hz, och de snabba reserverna får vila.','Ett kraftverk kopplas bort av ett fel.','Kraftverk med långsammare start höjer sin produktion.','Generatorerna bromsas, och frekvensen börjar sjunka.'], 'CEADB',
    ['Vad är orsaken till allt det andra?','Vad måste hända först av allt med frekvensen: att den slutar sjunka, eller att den kommer tillbaka?'],
    'Kraftverket försvinner (C), och frekvensen sjunker (E). Snabba reserver stoppar fallet (A). Sedan tar långsammare kraftverk över (D). Till sist är frekvensen normal, och de snabba reserverna är redo igen (B).',
    'När behövs de snabba reserverna? Vad måste ha tagit över innan de kan vila?'),
  V('Figuren visar ett elnät med transformatorerna T1 till T7 och byarna A till D. Byarna C och D är utan el. A och B har el. Det finns bara ett fel. Var sitter det troligast?', 'I T3',
    [['I T1','Vilka byar får sin el genom T1? Har alla de blivit utan?'],['I T6','Vilken by får el genom T6? Förklarar det att två byar är utan?']],
    ['Vilka delar passerar elen på väg till både C och D?','Följ vägen från C och D uppåt. Var möts de? Stryk delar som A och B också behöver.'],
    'C och D får båda sin el genom T1 och T3. T1 måste fungera, eftersom A och B har el. Ett enda fel i T3 förklarar allt.',
    (() => { const X = [45, 115, 185, 255]; return SVG(232, 'Ett nät som ett träd. Stamnätet går till T1. Från T1 går elen till T2 och T3. T2 går till T4 och T5. T3 går till T6 och T7. T4 går till by A, T5 till by B, T6 till by C och T7 till by D.', RUTA(100, 2, 100, 24, 'stamnät') + LIN(150, 26, 150, 34) + TRAFO(150, 50, 'T1') + LIN(150, 66, 150, 74) + LIN(80, 74, 220, 74) + [80, 220].map((x, i) => LIN(x, 74, x, 82) + TRAFO(x, 98, 'T' + (i + 2)) + LIN(x, 114, x, 124) + LIN(x - 35, 124, x + 35, 124)).join('') + X.map((x, i) => LIN(x, 124, x, 132) + TRAFO(x, 148, 'T' + (i + 4), 24) + LIN(x, 164, x, 176) + RUTA(x - 27, 176, 54, 26, 'by ' + 'ABCD'[i])).join('')); })()),
  V('Nour har ett avtal om ”el från vindkraft”. Nour säger: ”Elen i mitt uttag kommer alltså bara från vindkraftverk.” Vad stämmer bäst?', 'Elen blandas i nätet, men avtalet styr vilken el som betalas',
    [['Uttaget får bara el när det blåser, så som avtalet säger','Fungerar uttaget en vindstilla dag? Vad betyder det?'],['En egen ledning går från vindkraftverken till dem med avtalet','Hur många ledningar skulle det bli? Vilket nät använder alla?']],
    ['Kan man se på elen i en ledning var den gjordes?','Tänk på en sjö med vatten från flera åar. Vilken å kommer ett glas vatten från?'],
    'All el i nätet blandas. Med avtalet köper företaget in ursprungsgarantier för lika mycket el från vindkraft som kunden använder. Det påverkar vem som får betalt, inte vilken el som kommer i uttaget.'),
];

/* ---------- Del 2: Vem passar för teknik? ---------- */
const HANDTAG = SVG(210, 'En automat med tre knappar på olika höjd. Knapp X sitter 160 centimeter över golvet, knapp Y 130 centimeter och knapp Z 95 centimeter.',
  `<rect x="100" y="6" width="100" height="184" fill="none" stroke="currentColor" stroke-width="2"/>` + LIN(20, 190, 285, 190, 3) + [['X', 160], ['Y', 130], ['Z', 95]].map(([b, h]) => { const y = 190 - h; return `<circle cx="150" cy="${y}" r="12" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>` + TXT(150, y + 5, b) + LIN(166, y, 214, y, 1, 'stroke-dasharray="4 3"') + TXT(220, y + 5, h + ' cm', 'start'); }).join('') + TXT(60, 207, 'golv'));
const V1 = [
  V('Teknik är lösningar som människor har tagit fram för att uppfylla behov. Vilket av de här är teknik, fast det inte behöver el?', 'Ett lås med nyckel',
    [['En fors i skogen','Vem har gjort forsen? Är den en lösning som någon har tagit fram?'],['En vild blåbärsbuske','Vem har bestämt hur busken ska fungera?']],
    ['Vilken av sakerna har människor kommit på och tillverkat?','Fråga om varje sak: Vilket behov löser den, och vem gjorde den?'],
    'Låset är gjort av människor och löser ett behov: att skydda saker. Forsen och busken finns i naturen utan att någon har uppfunnit dem.'),
  V('Omar arbetar som undersköterska. Omar hjälper en person från sängen till en stol med en lyft som drivs av ett batteri. Vad är tekniken till för här?', 'Att göra flytten trygg för båda',
    [['Att ersätta Omar i arbetet','Vem styr lyften och pratar med personen?'],['Att visa hur starka batterier är','Vilket problem fanns innan någon uppfann lyften?']],
    ['Vad kan bli tungt eller osäkert utan lyften?','Tänk både på den som blir flyttad och på Omars rygg.'],
    'Lyften löser ett behov i vården. Personen flyttas mjukt, och Omar slipper lyfta tungt. Omar behöver kunna både tekniken och bemötandet.'),
  T('Någon har en färdig åsikt om en hel grupp människor, utan att veta om den stämmer. Vad kallas det?', 'fördom', ['fördomar','en fördom','fördomen','förutfattad mening','stereotyp','stereotypi','förutfattad åsikt'],
    [['föreställning','En föreställning kan handla om vad som helst. Vilket ord används när den gäller en grupp människor och inte är prövad?'],['norm','En norm är en oskriven regel. Vad heter en åsikt om en grupp som ingen har kontrollerat?'],['fakta','Fakta går att kontrollera. Vad heter en åsikt som ingen har kontrollerat?']],
    ['Vad heter det när man bestämmer sig om människor innan man vet?','Ordet börjar som ”före”: man dömer först och tar reda på sedan.'],
    'Det kallas fördom. Ett bra sätt att pröva den är att fråga: Hur vet vi det?', 'Åsikten finns före kunskapen. Vilket ord i förklaringen passar?'),
  V('Ett företag gör en vattenkran som startas med en sensor. Den ska sitta på en förskola. Företaget har testat den med tio vuxna, och det gick bra. Vilka fattas i testet?', 'Barnen som ska tvätta händerna där',
    [['Fler vuxna från samma företag','Vilka ska använda kranen varje dag?'],['De som skruvar ihop kranen i fabriken','Deras kunskap behövs. Men vilka ska använda kranen när den är klar?']],
    ['Vilka ska använda kranen när den är klar?','Tänk på armarnas längd och hur högt kranen sitter.'],
    'Barn når inte lika långt och är inte lika långa som vuxna. Fungerar kranen för barnen? Det vet man först när de har fått prova.'),
  V('Skolan har en teknikklubb. På affischen står det att nybörjare är välkomna. Samir har inte läst den. Samir tror att alla i klubben redan kan programmera, och går därför inte dit. Vad stoppar Samir?', 'En föreställning om vilka som får vara med',
    [['En regel om att alla måste kunna programmera','Vad står det på affischen? Finns regeln?'],['Ett prov som alla måste klara före start','Nämns något prov i texten? Vad är det Samir tror?']],
    ['Vad är fakta om klubben, och vad är det Samir tror?','Jämför texten på affischen med det Samir tänker.'],
    'Klubben är öppen för nybörjare. Det som stoppar Samir är en bild av klubben som inte stämmer. Tydlig information till alla kan ändra bilden.'),
  V('Tabellen visar tre yrken med teknik och en vanlig väg till varje yrke. Vad visar tabellen?', 'Vägarna till teknikyrken är olika långa',
    [['Alla teknikyrken kräver högskola','Läs raden om elektrikern. Vilken utbildning står där?'],['Drifttekniker måste ha gått på högskola','Läs raden om driftteknikern. Vilken utbildning står där?']],
    ['Vilka utbildningar står i tabellen?','Jämför alla tre raderna innan du väljer.'],
    'Elektrikern har gått gymnasiet, drifttekniker kan utbildas på yrkeshögskola och civilingenjören på högskola. Alla tre arbetar med teknik, och alla tre behövs.',
    TABELL('Vägar till tre yrken', ['Yrke','Vanlig väg'], [['Elektriker','gymnasiet, el och energi'],['Drifttekniker','yrkeshögskola'],['Civilingenjör','högskola, 5 år']])),
  V('Figuren visar en automat som säljer biljetter. En person som sitter i rullstol når knappar mellan 40 och 120 cm över golvet. De flesta som står når mellan 70 och 180 cm. Vilken plats passar bäst för köpknappen?', 'Vid Z, som båda når',
    [['Vid X, i ögonhöjd för många','Vilka når 160 cm? Når den som sitter dit?'],['Vid Y, mitt på automaten','130 cm är nära. Men är det under gränsen 120 cm?']],
    ['Vilka höjder når båda personerna?','Pröva varje knapp mot båda måtten.'],
    'Båda når höjder mellan 70 och 120 cm. Bara Z, på 95 cm, ligger där. En sådan plats gör att fler kan köpa sin biljett själva.', HANDTAG),
  V('En fritidsgård vill att många ska våga komma till en byggkväll. Ingen behöver kunna något i förväg. Vilken rubrik bjuder in flest?', '”Bygg en lampa. Vi visar hur du gör!”',
    [['”Byggkväll för dig som redan är expert”','Vilka känner sig välkomna av den rubriken? Stämmer den med kvällen?'],['”Byggkväll. Ta med egna verktyg”','Vad tänker den som inte har några verktyg hemma?']],
    ['Vad kan få någon att tro att kvällen inte är för den?','Läs rubrikerna som en person som aldrig har byggt något.'],
    'Rubriken säger vad man får göra och att man får hjälp. De andra två får det att låta som om man måste kunna något eller äga något först.'),
  V('Läs texten. Vad visar den om vägar till teknik?', 'Man kan börja med en bok och begagnade delar',
    [['Man måste vara färdig ingenjör innan man bygger','Vad hade William läst när vindkraftverket blev klart?'],['Man måste ha nya delar från en fabrik','Vad byggde William av?']],
    ['Vad hade William att arbeta med?','Leta efter var kunskapen kom ifrån och var delarna kom ifrån.'],
    'William lärde sig av en biblioteksbok och använde sådant som fanns i närheten. Utbildningen kom senare. Det finns många sätt att börja.',
    TEXT('Vindkraftverket i Wimbe', 'William Kamkwamba växte upp i byn Wimbe i Malawi, i södra Afrika. År 2001 var han tonåring och gick inte i skolan just då.', 'I biblioteket hittade han en bok om energi. På en bild syntes vindkraftverk. Han byggde ett eget av bland annat trä, cykeldelar och metallskrot. Det gav el till hans familjs hus.', 'Senare fick han gå vidare i skolan. År 2014 tog han examen från ett universitet i USA.')),
];
const V2 = [
  V('Läs texten om krockdockan. Varför spelar det roll vilka dockor som används i krocktest?', 'Bilens skydd formas efter den kropp som dockan liknar',
    [['Dockans kropp avgör hur hårt bilen krockar i testet','Är det dockan eller farten som bestämmer krocken? Vad mäter dockan?'],['Dockorna visar hur ofta olika bilar krockar i trafiken','Sitter dockorna i ett test eller ute i trafiken? Vad mäter de?']],
    ['Vad gör de som bygger bilen med mätningarna från dockan?','Tänk på ett bilsäte som är inställt efter en enda kropp. Vilka andra ska sitta där?'],
    'Ingenjörerna ändrar säten och nackstöd efter mätningarna. Liknar dockorna bara en del av användarna vet man mindre om skyddet för de andra.',
    TEXT('En ny krockdocka', 'I ett krocktest sitter dockor i bilen. Givare i dockorna mäter hur kroppen påverkas. Länge var de vanligaste dockorna byggda efter en genomsnittlig man.', 'Forskaren Astrid Linder vid VTI, ett forskningsinstitut för vägar och trafik, ledde arbetet med något nytt. År 2022 visades en docka byggd efter en genomsnittlig kvinna. Den används för att testa hur säten skyddar nacken när en bil blir påkörd bakifrån.', 'I arbetet deltog forskare och företag från flera länder.')),
  O('Så kom knappen som startar ett samtal på mobilen till. Ordna händelserna.',
    ['Ingenjören Laila Ohlgren föreslår att man slår hela numret först och sedan trycker på en knapp.','Knappen skrivs in i reglerna för det nya mobilnätet NMT.','Samtal från telefoner i bilar bryts ofta medan man slår numret, siffra för siffra.','Idén testas 1979 med mer än tusen uppringningar från en bil.'], 'CADB',
    ['Vilket behov fanns från början?','Vad behöver man veta om en idé innan den blir en regel för alla?'],
    'Först fanns problemet (C). Sedan kom idén (A). Den testades många gånger (D), och därefter blev den en del av reglerna (B). Ohlgren testade tillsammans med kollegan Östen Mäkitalo.',
    'Kan en idé testas innan någon har kommit på den? Och varför kom någon på den?'),
  V('Ett företag söker en person som ska sköta maskinerna i ett badhus. Företaget lär upp den som får jobbet. Vilket krav i annonsen stänger ute människor i onödan?', '”Du har skruvat med motorer sedan du var liten.”',
    [['”Du kan arbeta vissa kvällar och helger.”','Badhuset har öppet på kvällar. Hör kravet till arbetet?'],['”Du kan läsa instruktioner och varningstexter.”','Vad kan hända om någon missar en varning vid en maskin?']],
    ['Vilket krav behövs för att klara arbetet, och vilket behövs inte?','Företaget lär upp den nya. Vad behöver man då inte ha gjort förut?'],
    'Den nya får lära sig maskinerna på plats. Kravet på vad man gjorde som barn handlar inte om arbetet. Då låter kanske någon som skulle passa bra bli att söka.'),
  V('År 2025 tog 3 190 personer examen inom teknik och tillverkning på yrkeshögskolan. Ungefär 25 av 100 var kvinnor och 75 av 100 var män. Vilken fråga kan siffrorna svara på? (Källa: SCB, 2026)', 'Hur många av dem som tog examen som var kvinnor',
    [['Varför så många valde just den utbildningen','Siffrorna räknar personer. Vad skulle man behöva göra för att få veta deras skäl?'],['Hur det kommer att se ut om tio år framåt','Siffrorna gäller 2025. Kan de ändras?']],
    ['Vad har SCB räknat?','Skilj på ”hur många”, ”varför” och ”hur blir det sedan”.'],
    'Siffrorna visar vad människor har valt ett visst år. De visar inte varför, och de visar inte vad någon kan eller passar för. Vill man veta skälen måste man fråga.'),
  V('En grupp gör en karta i mobilen med den kortaste vägen till fots. Efter starten klagar många. Vägen går ofta i trappor. Den som drar en barnvagn eller en tung resväska kommer inte fram. Vilken fråga borde gruppen ha ställt tidigt?', 'Vilka ska gå här, och vad har de med sig?',
    [['Vilka färger syns bäst på kartan i solljus?','Det är en bra fråga. Men skulle den ha visat problemet med trapporna?'],['Hur snabbt räknar mobilen ut den kortaste vägen?','Vägen var kort och räknades ut. Vad var det som inte fungerade?']],
    ['Vad visste gruppen inte om användarna?','Problemet handlade om människor med olika behov, inte om mobilen.'],
    'Gruppen tänkte på en användare som går fritt i trappor. Hade de frågat vilka som ska gå hade de kunnat lägga till ett val: ”väg utan trappor”.'),
  T('I en grupp finns ofta oskrivna regler för hur man brukar vara och göra. En sådan regel kan påverka vad människor tror passar dem. Vad kallas en oskriven regel?', 'norm', ['normen','normer','en norm','sociala normer','social norm'],
    [['lag','En lag är nedskriven och beslutad. Vad heter regeln som ingen har skrivit ner?'],['fördom','En fördom är en åsikt om en grupp. Vad heter en oskriven regel?'],['vana','En vana kan en enda person ha. Vad heter det när en hel grupp förväntar sig samma sak?']],
    ['Vilket ord i förklaringen handlar om vad en grupp förväntar sig?','Ordet har bara fyra bokstäver.'],
    'En oskriven regel kallas norm. Normer kan ändras, till exempel när människor ser att det går att göra på andra sätt.', 'Det handlar om vad en grupp ser som vanligt. Vilket ord i förklaringen betyder det?'),
  N('Ett företag har 50 anställda och köper skyddshandskar i en enda storlek. De passar 18 personer. Då köper företaget en storlek till, och den passar 21 av de andra. Hur många har fortfarande inga handskar som passar?', 11,
    [[32,'Så många var utan efter det första köpet. Vad hände sedan?'],[39,'Så många har fått handskar som passar. Hur många är kvar?'],[29,'Du har bara räknat bort de 21. Vilka mer har handskar som passar?']],
    ['Hur många har fått handskar som passar efter båda köpen?','Räkna bort alla som har fått rätt storlek från alla anställda.'],
    '18 + 21 = 39 har handskar som passar. 50 − 39 = 11. Skydd som inte passar skyddar sämre, så företaget behöver ännu en storlek.'),
  V('Kanten på en trottoar kan slutta ner mot gatan. Det gör man för att den som använder rullstol ska kunna komma över. Vilka fler har nytta av det?', 'Den som drar en vagn, en väska eller går med rollator',
    [['Ingen annan, för lösningen är gjord för rullstolar','Vad har hjul och ska över gatan?'],['Bara den som kör bil och vill parkera på trottoaren','Är sluttningen till för bilar? Vilka rör sig på trottoaren?']],
    ['Vad mer än en rullstol har hjul?','Stå vid ett övergångsställe i tanken. Vilka passerar under en dag?'],
    'En lösning som tas fram för några kan hjälpa många. Därför lönar det sig att fråga människor med olika behov.'),
  V('Kofi säger: ”Jag tycker om att lyssna på människor och lösa deras problem. Då finns inget teknikyrke för mig.” Vad stämmer bäst?', 'Många teknikyrken börjar med att förstå vad någon behöver',
    [['Kofi kan söka teknikyrken men får då sluta arbeta med människor','Vem ska använda det som Kofi tar fram eller lagar? Hur vet man vad de behöver?'],['Kofi måste först bli bra på att bygga och sedan prata med människor','Måste det komma i den ordningen? Vad gör man först när något ska utvecklas?']],
    ['Vad måste man ta reda på innan man utvecklar något?','Tänk på en person som tar fram hjälpmedel eller lagar maskiner hos kunder.'],
    'Den som utvecklar, säljer, installerar eller lagar teknik möter ofta användare. Att lyssna är en viktig del av arbetet. Kofis intresse är en styrka i många teknikyrken.'),
];
const V3 = [
  V('Figuren visar en ond cirkel för en app. Vad ska stå vid frågetecknet?', 'Företaget får få synpunkter från gruppen',
    [['Gruppen får appen gratis av företaget','Leder det till att appen testas med färre från gruppen?'],['Appen fungerar allt bättre för gruppen','Vad står i rutan före? Använder människor en app mindre när den blir bättre?']],
    ['Vad händer när få i gruppen använder appen?','Frågetecknet ska vara en följd av rutan före och en orsak till rutan efter.'],
    'Få användare i gruppen ger få synpunkter. Då testar företaget mindre med gruppen, och appen passar ännu sämre. Cirkeln bryts om företaget bjuder in gruppen till testerna.',
    SVG(206, 'Fyra rutor i en ring med pilar medsols. Överst: få i gruppen testar. Till höger: appen passar dem sämre. Nederst: få i gruppen använder den. Till vänster: ett frågetecken. Från frågetecknet går en pil till den översta rutan.', RUTA(70, 4, 160, 40, '') + TXT(150, 21, 'få i gruppen') + TXT(150, 38, 'testar appen') + RUTA(176, 82, 120, 42, '') + TXT(236, 99, 'appen passar') + TXT(236, 116, 'dem sämre') + RUTA(70, 162, 160, 40, '') + TXT(150, 179, 'få i gruppen') + TXT(150, 196, 'använder appen') + RUTA(4, 82, 120, 42, '?') + PIL(216, 46, 236, 80) + PIL(236, 126, 216, 160) + PIL(84, 160, 64, 126) + PIL(64, 80, 84, 46))),
  V('Ett företag testar en app med två åldersgrupper. Tabellen visar hur många som fick problem. Företaget säger: ”Bara 5 av 50 fick problem, så appen är klar.” Vad har företaget missat?', 'Problemen är mycket vanligare i den grupp som testades minst',
    [['Problemen är lika vanliga i båda grupperna i den här tabellen','Räkna för 10 personer i varje grupp. Blir det lika många?'],['Problemen är vanligast hos dem som är mellan 15 och 60 år','Hur många av de 45 fick problem? Jämför med den andra gruppen.']],
    ['Hur stor del av varje grupp fick problem?','Jämför 2 av 45 med 3 av 5.'],
    'I den ena gruppen fick 2 av 45 problem, i den andra 3 av 5. Fem personer är få, så företaget måste testa med fler över 60 år innan appen är klar.',
    TABELL('Test av appen (skrivet för övningen)', ['Ålder','Testade','Problem'], [['15–60 år','45','2'],['över 60 år','5','3']])),
  V('En gymnasieskola tror att många har en smal bild av teknikprogrammet. Skolan låter därför alla i åk 9 i kommunen pröva fyra olika teknikuppgifter under en dag. Hur kan skolan bäst ta reda på om bilden har ändrats?', 'Ställa samma frågor till eleverna före och efter dagen',
    [['Fråga lärarna på programmet om de tyckte att dagen var bra','Vems bild är det skolan vill veta något om?'],['Räkna hur många uppgifter som eleverna hann göra klart','Säger antalet uppgifter något om vad eleverna tänker om teknik?']],
    ['Vad är det skolan vill veta: om dagen var rolig, eller om något har ändrats?','För att se en ändring behövs två mätningar. När ska de göras?'],
    'En ändring syns bara om man jämför före och efter med samma frågor. Då kan skolan se om bilden av programmet har blivit bredare.'),
  V('En bok om teknikens historia har 40 namn. Nästan alla är från Europa och Nordamerika. Al-Jazari är inte med. Han levde i det som i dag är Turkiet. År 1206 skrev han en bok med ritningar av maskiner. Vad är den bästa slutsatsen?', 'Bokens urval visar bara en del av historien',
    [['Boken har med alla som var viktiga för tekniken','Vem saknas enligt texten? Kan fler saknas?'],['Maskiner började ritas i böcker först på 1900-talet','Vilket år skrev al-Jazari sin bok, enligt texten?']],
    ['Vem har bestämt vilka namn som är med i boken?','Ett enda exempel räcker för att visa att något saknas. Vilket exempel ger texten?'],
    'Någon har valt vilka som ska vara med. Den som bara läser den boken får en smal bild av vilka som har utvecklat teknik. Fler källor ger en rikare bild.'),
  V('Ett badhus har fått ny teknik som renar vattnet. En ingenjör har ritat den. Badhusets drifttekniker sköter den och lyssnar på pumparna varje dag. Teknikern hittar ofta fel innan något stannar. Vilken slutsats passar bäst?', 'Tekniken behöver både den som ritar och den som sköter',
    [['Tekniken är färdig så fort ingenjören har ritat den','Vem märker felen när pumparna har gått i ett år?'],['Teknikern behövs först när en pump har stannat helt','När hittar teknikern felen, enligt texten?']],
    ['Vad kan ingenjören om badhusets teknik, och vad kan teknikern?','Ta bort en av personerna i tanken. Vad händer med reningen efter en tid?'],
    'Ingenjören har räknat och ritat. Driftteknikern känner maskinerna i vardagen och hittar fel tidigt. Det är olika kunskaper, och båda behövs för att vattnet ska vara rent.'),
  N('Ett bibliotek testar en ny lånemaskin med 80 personer. 15 procent kan inte läsa texten på den. Efter en ändring testas maskinen av samma 80 personer. Nu är det 5 procent som inte kan läsa den. Hur många fler kan läsa texten efter ändringen?', 8,
    [[10,'Det är skillnaden i procent. Hur många personer är det av 80?'],[12,'Så många kunde inte läsa från början. Hur många är det efter ändringen?'],[4,'Så många kan inte läsa efter ändringen. Hur många var det före?'],[76,'Så många kan läsa texten efter ändringen. Hur många kunde det före?']],
    ['Hur många personer är 15 procent av 80?','Räkna ut antalet personer före och efter. Jämför sedan.'],
    '15 procent av 80 är 12 personer, och 5 procent är 4 personer. 12 − 4 = 8 fler kan läsa. Fyra kan fortfarande inte läsa, så maskinen kan behöva en röst som läser upp texten.'),
  V('En verkstad hittar alla nya medarbetare genom att fråga dem som redan arbetar där: ”Har ni någon kompis som vill börja?” Vilken följd kan det få?', 'Verkstaden missar personer som skulle passa bra',
    [['Verkstaden får veta vilka i landet som är skickligast','Når frågan hela landet? Vilka får höra om jobbet?'],['Verkstaden får sökande med mycket olika bakgrund','Vilka umgås de som arbetar där med? Blir kretsen stor?']],
    ['Vilka får höra om jobbet, och vilka får inte det?','Jämför med en annons som alla kan läsa.'],
    'Frågan når bara dem som känner någon på verkstaden. Andra som skulle passa får aldrig veta att jobbet finns. En öppen annons når fler.'),
  V('Ett museum har en trappa vid entrén. Det finns två förslag. A: en ramp på baksidan, där man ringer på en klocka. B: en ny entré utan trappa, som alla använder. Båda gör att alla kommer in. Vad är den viktigaste skillnaden för besökarna?', 'Med B kan alla gå in samma väg utan att be om hjälp',
    [['Med A kommer fler in, för då finns det två olika ingångar','Båda förslagen släpper in alla. Vad måste en del göra i A?'],['Med B måste de flesta gå en omväg runt hela museet','Var ligger den nya entrén? Vilka går runt i förslag A?']],
    ['Vad behöver en besökare som inte kan gå i trappor göra i varje förslag?','Tänk på hur besöket börjar för olika personer.'],
    'I A måste en del gå runt huset och vänta på hjälp. I B börjar besöket likadant för alla. B kan kosta mer, så museet får väga det mot nyttan.'),
  V('En klass har hört att man alltid arbetar ensam i teknikyrken. Hur kan klassen bäst pröva om det stämmer?', 'Fråga personer i flera olika teknikyrken om deras arbetsdag',
    [['Fråga klassen vad de flesta tror och räkna rösterna noga','Visar en omröstning hur det är, eller vad klassen tror?'],['Titta på en film där en uppfinnare arbetar i sin källare','Hur många yrken visar filmen? Är den gjord för att visa hur det brukar vara?']],
    ['Vem vet hur en arbetsdag i ett teknikyrke ser ut?','Ett ”alltid” faller om man hittar ett enda exempel på motsatsen. Var letar man?'],
    'De som arbetar i yrkena vet hur det går till. Med flera yrken blir bilden säkrare. Ordet ”alltid” är värt att pröva, för det räcker med ett undantag.'),
];

omrade({ arskurs:8, amne:'teknik', omrade:'teknik-manniska-samhalle-och-miljo', namn:'Teknik, människa, samhälle och miljö',
  vadKanDu: [
    { del:'teknik-ak8-elens-vag', spar:1, uppgift:E1[0] },
    { del:'teknik-ak8-teknik-och-yrkesval', spar:1, uppgift:V1[0] },
    { del:'teknik-ak8-elens-vag', spar:1, uppgift:E1[2] },
    { del:'teknik-ak8-teknik-och-yrkesval', spar:2, uppgift:V2[2] },
    { del:'teknik-ak8-elens-vag', spar:2, uppgift:E2[1] },
    { del:'teknik-ak8-teknik-och-yrkesval', spar:2, uppgift:V2[7] },
    { del:'teknik-ak8-elens-vag', spar:3, uppgift:E3[2] },
    { del:'teknik-ak8-teknik-och-yrkesval', spar:3, uppgift:V3[1] },
  ],
  delar: {
    'teknik-ak8-elens-vag': {
      titel:'Elens väg till uttaget',
      forklaring: [
        'Elen görs i ett [[kraftverk]]. I de flesta kraftverk snurrar en [[generator]]. Sedan går elen genom [[stamnätet]], [[regionnätet]] och [[lokalnätet]] till husen. Alla delar behöver varandra. Stamnätet kallas också transmissionsnätet.',
        'En [[transformator]] ändrar [[spänningen|spänning]]. På långa sträckor är spänningen hög, upp till 400 000 volt. Då blir strömmen mindre, och mindre energi går förlorad som värme. Nära husen sänks spänningen. I uttaget är den 230 volt.',
        'Elnätet lagrar ingen el. Det måste vara i [[balans]]: lika mycket ska produceras som används, varje sekund. Balansen syns på [[frekvensen|frekvens]], som ska vara 50 [[hertz]]. Används det mer än som produceras sjunker frekvensen.',
        'Alla [[energikällor|energikälla]] har fördelar och nackdelar. Vattenkraft går att styra men påverkar älvar. Kärnkraft ger jämn el men radioaktivt avfall. Vind och sol är förnybara men beror på vädret. Gå aldrig nära elledningar eller in i en transformatorstation. Ring 112 vid fara.',
      ],
      exempel: { titel:'Exempel: elen till en gatlampa i Malmö', steg:[
        'Ett vattenkraftverk i norr släpper vatten genom en turbin. Generatorn ger el.',
        'En transformator höjer spänningen. Stamnätet för elen långt söderut.',
        'Transformatorer sänker spänningen i flera steg, först till regionnätet och sedan till lokalnätet.',
        'Lampan tänds. I samma stund måste något kraftverk producera lite mer.'] },
      ord: {
        'kraftverk':'En anläggning som gör el.',
        'generator':'En maskin som gör rörelse till el.',
        'turbin':'Ett hjul med skovlar som snurras av vatten, ånga eller gas.',
        'stamnätet':'Sveriges största elledningar, med 220 000 eller 400 000 volt.',
        'regionnätet':'Ledningar som för elen från stamnätet till olika delar av landet.',
        'lokalnätet':'Ledningarna den sista biten, till hus, skolor och affärer.',
        'transformator':'En apparat som höjer eller sänker spänningen.',
        'spänning':'Det som driver strömmen. Mäts i volt (V). 1 000 volt är 1 kilovolt (kV).',
        'balans':'När det produceras lika mycket el som det används.',
        'frekvens':'Hur många gånger per sekund strömmen svänger fram och tillbaka.',
        'hertz':'Enhet för antal svängningar per sekund. Förkortas Hz.',
        'megawatt':'Enhet för stor effekt, alltså hur mycket energi som används varje sekund. Förkortas MW.',
        'energikälla':'Det vi får energi från, till exempel vatten, vind, sol eller uran.',
        'reserv':'Något som kan hjälpa till när det vanliga inte räcker.',
      },
      antal: 8,
      spar: { 1:E1, 2:E2, 3:E3 },
      skriv: {
        uppgift:'En mycket varm sommardag går fläktar och kylanläggningar för fullt. Elen räcker inte riktigt till i en stad. Där finns ett sjukhus, en fabrik och många hem.\n\nFörklara varför elnätet måste vara i balans och vad som händer om användningen blir för stor. Föreslå vem som kan minska sin användning först, och motivera. Skriv 6–8 meningar.',
        checklista: ['Jag har förklarat ordet balans.','Jag har skrivit vad som händer med frekvensen.','Jag har föreslagit vem som minskar först och skrivit varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'I ett elnät måste det produceras lika mycket el som det används. Den här dagen används det mer, och därför …',
        modell: {
          1:'Elnätet måste vara i balans. Det betyder att det produceras lika mycket el som det används. Den här dagen används för mycket el. Då sjunker frekvensen under 50 Hz. Fabriken kan minska först, om den kan köra några maskiner senare. Sjukhuset ska inte minska, för där behövs elen till vård.',
          2:'I ett elnät ska produktionen och användningen vara lika stora varje sekund. Det kallas balans. När alla vill kyla sina rum samtidigt ökar användningen. Om kraftverken inte kan ge mer sjunker frekvensen under 50 Hz. I värsta fall måste delar av nätet kopplas bort. Fabriken kan minska först, för den kan ofta flytta en del arbete till natten. Hemmen kan vänta med tvätt och laddning av bilar. Sjukhuset ska ha el hela tiden, eftersom människors liv beror på det.',
          3:'Elnätet lagrar ingen el, så produktionen måste följa användningen hela tiden. En mycket varm dag ökar användningen snabbt, och då bromsas generatorerna lite. Frekvensen sjunker under 50 Hz, vilket är en signal till reserverna. Räcker de inte måste någon använda mindre. Fabriken är ett bra första val, för där ger ett enda beslut stor effekt. Men alla fabriker kan inte stanna snabbt utan att maskiner skadas. Hemmen kan bidra genom att ladda bilar senare på natten. Sjukhuset bör vara sist och ha egen reservkraft, eftersom ett avbrott där kan vara livsfarligt.',
        },
      },
    },
    'teknik-ak8-teknik-och-yrkesval': {
      titel:'Vem passar för teknik?',
      forklaring: [
        '[[Teknik]] är lösningar som människor har tagit fram för att uppfylla behov. Det kan vara datorer och maskiner, men också ett blixtlås, en tandborste eller en bro. Nästan alla yrken använder teknik.',
        'En [[föreställning]] är en bild vi har av hur något är. Ibland stämmer den inte. En [[fördom]] är en färdig åsikt om en grupp, utan att man vet. En [[norm]] är en oskriven regel för hur man brukar göra. Allt detta kan påverka vad människor provar, väljer och arbetar med.',
        'Bilden av teknik påverkar också tekniken. Den som utvecklar något tänker ofta på en [[användare]] som liknar en själv. Då kan produkten passa andra sämre. Därför behöver många olika människor vara med och testa.',
        'Det finns många vägar till teknikyrken: gymnasiet, yrkeshögskola, högskola eller att lära sig på jobbet. Siffror om yrken visar vad människor har valt. De visar inte vad någon kan. Fråga gärna: Hur vet vi det?',
      ],
      exempel: { titel:'Exempel: rollatorn', steg:[
        'Behovet: Aina Wifalk var kurator i Västerås och hade själv nedsatt rörelseförmåga. Hon visste vad som var jobbigt i vardagen för den som behöver stöd när den går.',
        'Idén: År 1978 såg hon en vagn för böcker på ett bibliotek. En liknande vagn kunde ge stöd när man går.',
        'Arbetet: Ett företag byggde en första modell. Ungefär tre år senare började rollatorn tillverkas.',
        'Slutsatsen: Hon var inte ingenjör, men hon kände användarna. Den kunskapen behövs också i teknik.'] },
      ord: {
        'teknik':'Lösningar som människor har tagit fram för att uppfylla behov.',
        'föreställning':'En bild man har i huvudet av hur något är. Den kan stämma eller inte.',
        'fördom':'En färdig åsikt om en grupp människor, utan att man vet om den stämmer.',
        'norm':'En oskriven regel för hur man brukar vara eller göra i en grupp.',
        'användare':'Den som använder en produkt eller en tjänst.',
        'ingenjör':'En person som är utbildad för att utveckla och beräkna tekniska lösningar.',
        'tekniker':'En person som till exempel bygger, sköter eller lagar teknik.',
        'yrkeshögskola':'Utbildning till ett yrke efter gymnasiet. Den är ofta ett till tre år.',
        'examen':'Ett bevis på att man har klarat en hel utbildning.',
      },
      antal: 8,
      spar: { 1:V1, 2:V2, 3:V3 },
      skriv: {
        uppgift:'Ett företag ska göra en skärm som visar vägen på ett stort sjukhus. De som utvecklar skärmen är vana vid datorer och har aldrig varit på sjukhuset.\n\nFörklara hur deras föreställningar kan påverka skärmen. Föreslå vilka som ska testa den och varför. Skriv 6–8 meningar.',
        checklista: ['Jag har gett ett exempel på en föreställning som utvecklarna kan ha.','Jag har skrivit hur den kan påverka skärmen.','Jag har föreslagit minst två sorters användare som ska testa, och skrivit varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'Utvecklarna kanske tror att alla är vana vid att trycka på skärmar. Då kan de göra …',
        modell: {
          1:'Utvecklarna är vana vid datorer. De kanske tror att alla andra också är det. Då kan de göra små knappar och använda krångliga ord. En person som aldrig har använt en sådan skärm bör testa den. Då syns det vilka ord som är krångliga. En person som ser dåligt bör också testa den. Då märker företaget om texten är för liten.',
          2:'Utvecklarna kan ha en föreställning om att alla kan läsa en karta på en skärm. Då finns det risk att de bara visar en karta utan förklaring. Besökare på ett sjukhus kan vara stressade och ha bråttom. Skärmen borde testas av någon som är där för första gången. Den borde också testas av någon som håller på att lära sig svenska. Då syns onödigt krångliga ord. Personalen kan berätta vart besökare oftast går fel. Med deras hjälp blir skärmen bättre för alla.',
          3:'Den som utvecklar något utgår ofta från sig själv utan att märka det. Här kan utvecklarna tro att besökarna är lugna, ser bra och är vana vid skärmar. På ett sjukhus är många i stället trötta, oroliga eller har ont. Därför bör skärmen testas på plats, inte bara på företagets kontor. Jag skulle bjuda in besökare med olika ålder, syn och språk, och någon som använder rullstol. Alla ska få hitta till samma avdelning, så att företaget kan jämföra var det tar stopp. En invändning är att testerna tar tid. Men om besökarna ändå måste fråga i receptionen har skärmen inte löst behovet.',
        },
      },
    },
  },
});
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
