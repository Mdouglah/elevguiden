/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 4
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
/* Lästext och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* ---------- Figurer: krafter, magneter, skuggor ---------- */
const HALL = { h:'åt höger', v:'åt vänster', u:'uppåt', n:'nedåt' }, RUTA = 20;
/* PIL(x, y, håll, längd i rutor): kraftpil från (x, y). Spetsen ingår i längden. */
const PIL = (x, y, hall, n) => { const [dx, dy] = { h:[1,0], v:[-1,0], u:[0,-1], n:[0,1] }[hall], L = n * RUTA, X = x + dx * L, Y = y + dy * L, bx = X - dx * 11, by = Y - dy * 11;
  return `<line x1="${x}" y1="${y}" x2="${bx}" y2="${by}" stroke="currentColor" stroke-width="4"/><polygon points="${X},${Y} ${bx - dy * 8},${by - dx * 8} ${bx + dy * 8},${by + dx * 8}" fill="currentColor"/>`; };
const NAT = (w, h) => { let s = ''; for (let x = 0; x <= w; x += RUTA) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`; for (let y = 0; y <= h; y += RUTA) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  return `<g stroke="currentColor" stroke-width="0.6" stroke-opacity="0.35">${s}</g>`; };
const LADA = (x, y, namn) => `<rect x="${x}" y="${y}" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x + 20}" y="${y + 25}" text-anchor="middle">${esc(namn)}</text>`;
const rutor = n => `${n} ${n === 1 ? 'ruta' : 'rutor'}`;
/* KRAFTER(lådans vänsterkant i rutor, [[namn, {h:3, v:2}], …], sak): en låda per rad på rutat papper, pilar åt sidorna */
const KRAFTER = (kant, rader, sak = 'Låda') => { const h = rader.length * 60 + 20;
  return { figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="Rutat papper. ${rader.map(([n, p]) => `${sak} ${n}`.trim() + ` har ${Object.entries(p).map(([d, l]) => `en pil ${HALL[d]} som är ${rutor(l)} lång`).join(' och ')}`).join('. ')}.">${NAT(300, h)}${rader.map(([n, p], i) => { const x = kant * RUTA, y = 20 + i * 60;
    return LADA(x, y, n) + Object.entries(p).map(([d, l]) => PIL(d === 'h' ? x + 40 : x, y + 20, d, l)).join(''); }).join('')}</svg>` }; };
/* RIKTNING([[namn, håll, rutor], …]): saker bredvid varandra med en pil var */
const RIKTNING = (delar, sak = 'Korg') => ({ figure:`<svg viewBox="0 0 300 160" role="img" aria-label="${delar.map(([n, d, l]) => `${sak} ${n}`.trim() + ` har en pil ${HALL[d]}`).join('. ')}.">${delar.map(([n, d, l], i) => { const x = (delar.length === 1 ? 130 : i * 100 + 16), y = 60;
  return LADA(x, y, n) + PIL(d === 'h' ? x + 40 : d === 'v' ? x : x + 20, d === 'u' ? y : d === 'n' ? y + 40 : y + 20, d, l); }).join('')}</svg>` });
/* MAGNETER([[namn, 'NS', 'SN'], …]): stavmagneter i rad. Bokstäverna läses från vänster. */
const MAGNETER = rader => { const n = rader[0].length - 1, w = n > 2 ? 80 : 110, g = n > 2 ? 15 : 30, x0 = n > 2 ? 15 : 28, h = rader.length * 52 + 8, pol = p => p === '?' ? 'ett frågetecken' : p;
  return { figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${rader.map(([namn, ...m]) => (namn ? `Par ${namn}: ` : '') + m.map((p, i) => `stavmagnet ${i + 1} har ${pol(p[0])} till vänster och ${pol(p[1])} till höger`).join(', ')).join('. ')}.">${rader.map(([namn, ...m], r) => { const y = 10 + r * 52;
    return (namn ? `<text x="6" y="${y + 23}">${namn}</text>` : '') + m.map((p, i) => { const x = x0 + i * (w + g);
      return `<rect x="${x}" y="${y}" width="${w}" height="36" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + 36}" stroke="currentColor" stroke-width="2.5"/><text x="${x + w / 4}" y="${y + 25}" text-anchor="middle" style="font-size:20px;font-weight:700">${p[0]}</text><text x="${x + w * 3 / 4}" y="${y + 25}" text-anchor="middle" style="font-size:20px;font-weight:700">${p[1]}</text>`; }).join(''); }).join('')}</svg>` }; };
/* SKUGGA(figurens avstånd från lampan i cm): väggen är 90 cm från lampan och figuren 6 cm hög. Skuggan = 6 · 90 / avståndet. 240 px = 90 cm. */
const SKUGGA = d => { const k = 240 / 90, lx = 20, y = 78, vx = lx + 240, fx = lx + d * k, f = 3 * k, s = 3 * 90 / d * k;
  return { figure:`<svg viewBox="0 0 300 156" role="img" aria-label="En lampa till vänster och en vägg till höger. Mellan dem står en liten figur. Två streckade ljusstrålar går från lampan förbi figurens överkant och nederkant till väggen. På väggen, mellan strålarna, syns skuggan.">
<circle cx="${lx}" cy="${y}" r="7" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/><text x="2" y="${y + 26}">lampa</text>
<line x1="${lx}" y1="${y}" x2="${vx}" y2="${y - s}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="${lx}" y1="${y}" x2="${vx}" y2="${y + s}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="${fx}" y1="${y - f}" x2="${fx}" y2="${y + f}" stroke="currentColor" stroke-width="6"/><text x="${fx}" y="${y - f - 22}" text-anchor="middle">figur</text>
<line x1="${vx}" y1="8" x2="${vx}" y2="148" stroke="currentColor" stroke-width="2"/><line x1="${vx + 5}" y1="${y - s}" x2="${vx + 5}" y2="${y + s}" stroke="currentColor" stroke-width="9"/><text x="${vx - 8}" y="18" text-anchor="end">vägg</text><text x="${vx - 8}" y="150" text-anchor="end">skugga</text></svg>` }; };
/* STOLPE: en stolpe med skuggan på marken till höger, ljuskällan syns inte */
const STOLPE = { figure:`<svg viewBox="0 0 300 130" role="img" aria-label="En stolpe står på marken. Skuggan ligger på marken till höger om stolpen."><line x1="10" y1="96" x2="290" y2="96" stroke="currentColor" stroke-width="1.5"/><line x1="130" y1="96" x2="130" y2="20" stroke="currentColor" stroke-width="7"/><line x1="134" y1="101" x2="230" y2="101" stroke="currentColor" stroke-width="9" stroke-opacity="0.7"/><text x="120" y="40" text-anchor="end">stolpe</text><text x="182" y="124" text-anchor="middle">skugga</text></svg>` };
/* TRESOLAR: solen till vänster i tre rutor. Solen (18, 40), stolpens topp (50, 72), marken y = 112. Riktig skugga: 40 · 32 / 32 = 40 px åt höger. */
const TRESOLAR = { figure:`<svg viewBox="0 0 300 140" role="img" aria-label="Tre rutor. I varje ruta står solen snett uppe till vänster om en stolpe. A: skuggan ligger till vänster om stolpen. B: skuggan ligger till höger om stolpen. C: skuggan ligger på båda sidorna om stolpen.">${['A','B','C'].map((b, i) => { const x = i * 100;
  return `<rect x="${x + 3}" y="3" width="94" height="134" fill="none" stroke="currentColor" stroke-width="1"/><text x="${x + 80}" y="22">${b}</text><circle cx="${x + 18}" cy="40" r="9" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/><text x="${x + 10}" y="22">sol</text><line x1="${x + 8}" y1="112" x2="${x + 92}" y2="112" stroke="currentColor" stroke-width="1.5"/><line x1="${x + 50}" y1="112" x2="${x + 50}" y2="72" stroke="currentColor" stroke-width="5"/><line x1="${x + (b === 'B' ? 52 : 10)}" y1="117" x2="${x + (b === 'A' ? 48 : 90)}" y2="117" stroke="currentColor" stroke-width="8" stroke-opacity="0.7"/>`; }).join('')}</svg>` };

/* ---------- Del 1: Dra, skjuta, lyfta (fysik-ak4-krafter) ---------- */
const K1 = [
  V('Noah tar tag i handtaget på en byrålåda. Lådan kommer ut mot Noah. Vad gör Noah med lådan?', 'Drar den',
    [['Skjuter den','Åt vilket håll rör sig lådan, mot Noah eller bort från Noah?'],['Lyfter den','Rör sig lådan uppåt eller ut ur byrån?']],
    ['Kommer lådan närmare Noah eller längre bort?','Att skjuta är att flytta något bort från sig. Vad heter det när saken kommer mot en?'],
    'Lådan kommer mot Noah. Då drar Noah den. Ett drag är en kraft.'),
  V('Pilen visar kraften på en korg. Vad gör någon med korgen?', 'Lyfter den',
    [['Skjuter den åt sidan','Åt vilket håll pekar pilen?'],['Trycker den nedåt','Var är pilens spets, över eller under korgen?']],
    ['Åt vilket håll pekar spetsen på pilen?','Kraften verkar åt samma håll som pilen pekar.'],
    'Pilen pekar uppåt. Då är kraften riktad uppåt, som när man lyfter.', RIKTNING([['','u',3]])),
  V('Vilken låda får den största kraften?', 'Låda B',
    [['Låda A','Hur många rutor lång är pilen vid A? Finns det en längre pil?'],['Låda C','Hur många rutor lång är pilen vid C? Finns det en längre pil?']],
    ['Vad berättar pilens längd?','Räkna rutorna vid varje pil och jämför.'],
    'En längre pil betyder en större kraft. Pilen vid B är 6 rutor, längst av de tre.', KRAFTER(2, [['A',{h:2}],['B',{h:6}],['C',{h:4}]])),
  N('En ruta betyder 1 newton. Hur många newton är kraften på vagnen?', 5,
    [[4,'Räkna rutorna en gång till. Fick du med rutan där spetsen är?'],[6,'Började du räkna vid vagnens kant?'],[7,'Räknade du med vagnens egna rutor?']],
    ['Var börjar pilen och var slutar den?','Räkna rutorna från vagnens kant till pilens spets.'],
    'Pilen är 5 rutor lång. Varje ruta är 1 newton. Kraften är 5 newton.', KRAFTER(3, [['',{h:5}]], 'Vagnen')),
  V('Ett äpple hänger still på en gren. Åt vilket håll drar tyngdkraften i äpplet?', 'Nedåt, mot jorden',
    [['Uppåt, mot grenen','Vart hamnar äpplet om stjälken går av?'],['Inget håll, det hänger still','Slutar jorden dra i saker som är still? Vad händer om stjälken går av?']],
    ['Vad händer med äpplet om det lossnar?','Jorden drar i alla saker, även när de är still.'],
    'Tyngdkraften drar alltid nedåt mot jorden. Stjälken håller emot, så äpplet hänger kvar.'),
  V('Hiba skjuter en stol mot ett bord. Hur ska pilen för Hibas kraft ritas?', 'Så att den pekar mot bordet',
    [['Så att den pekar mot Hiba','Skjuter Hiba stolen till sig eller ifrån sig?'],['Så att den pekar mot taket','Lyfter Hiba stolen, eller vart ska den?']],
    ['Vart är stolen på väg?','Pilen pekar åt det håll som kraften verkar.'],
    'Hiba skjuter stolen mot bordet. Kraften verkar åt det hållet, så pilen pekar mot bordet.'),
  T('Längd kan mätas i meter. Vad heter enheten som kraft mäts i? Skriv hela ordet. Enheten förkortas N.', 'newton', [],
    [['n','N är förkortningen. Hur skrivs hela ordet?'],['kilogram','Kilogram är enheten för hur mycket något väger på en våg. Vilken enhet börjar på N?'],['meter','Meter är enheten för längd. Vilken enhet börjar på N?']],
    ['Vad står det i förklaringen om hur kraft mäts?','Ordet har sex bokstäver och börjar på n.'],
    'Kraft mäts i newton. Det förkortas N.', 'Enheten börjar på n och har sex bokstäver. Vilket ord är det?'),
  V('En puck glider över golvet i gympasalen. Den saktar in och stannar. Vad bromsar pucken mest?', 'Friktionen mot golvet',
    [['Tyngdkraften, som drar bakåt','Åt vilket håll drar tyngdkraften, bakåt eller nedåt?'],['Ingenting, kraften i den tog slut','Kan en kraft ligga sparad i pucken? Vad glider pucken mot?']],
    ['Vad rör pucken vid när den glider?','Vad heter kraften som bromsar när två ytor glider mot varandra?'],
    'Pucken glider mot golvet. Då bromsar friktionen, och pucken stannar till slut.'),
  V('Diagrammet visar hur stor kraft som behövs för att hålla upp tre saker. I vilken av sakerna drar jorden mest?', 'Ordboken',
    [['Vattenflaskan','Hur lång är stapeln för flaskan? Finns det en längre stapel?'],['Mössan','Hur lång är stapeln för mössan jämfört med de andra?']],
    ['Vilken sak behöver störst kraft för att hållas uppe?','Jämför staplarnas längd.'],
    'Det behövs 12 N för att hålla upp ordboken. Det är mest av de tre, för jorden drar mest i den.', STAPLAR('Kraft för att hålla upp', 'newton (N)', 15, 5, [['flaska',5],['mössa',1],['ordbok',12]])),
];
const K2 = [
  V('Sara drar en kartong åt vänster med 3 N. Sedan drar Sara åt samma håll med 6 N. Vad händer med kraftpilen?', 'Den blir dubbelt så lång',
    [['Den byter riktning','Drar Sara åt ett nytt håll? Vad är det som ändras?'],['Den blir hälften så lång','Blir kraften större eller mindre?']],
    ['Är det kraftens storlek eller riktning som ändras?','Jämför 3 och 6. Hur visar man storleken med en pil?'],
    '6 N är dubbelt så mycket som 3 N. Därför blir pilen dubbelt så lång. Riktningen är densamma.'),
  V('En låda står still på ett mycket halt golv. Två barn börjar dra i den. Pilarna visar deras krafter. Vad händer med lådan?', 'Den börjar röra sig åt höger',
    [['Den börjar röra sig åt vänster','Vilken pil är längst? Åt vilket håll pekar den?'],['Den står kvar, för båda drar','Är de två krafterna lika stora?']],
    ['Vilken av de två krafterna är störst?','Räkna rutorna på varje sida. Den största kraften bestämmer.'],
    'Kraften åt höger är 6 rutor och kraften åt vänster är 2 rutor. Kraften åt höger är störst, så lådan rör sig dit.', KRAFTER(4, [['',{v:2,h:6}]], 'Lådan')),
  V('Omar kastar en boll rakt upp. Bollen har lämnat handen och är på väg uppåt. Åt vilket håll drar tyngdkraften då?', 'Nedåt hela tiden',
    [['Uppåt tills bollen vänder','Vad är det som gör att bollen saktar in på vägen upp?'],['Inget håll förrän bollen faller','Slutar jorden dra i bollen när den är i luften? Varför saktar den in?']],
    ['Varför kommer bollen ner igen?','Tyngdkraften byter inte riktning, även om bollen gör det.'],
    'Jorden drar alltid bollen nedåt. Därför saktar den in på vägen upp, vänder och faller.'),
  O('Amira ska mäta hur stor kraft som behövs för att hålla upp en kastrull. Amira har en newtonmätare, ett verktyg som mäter kraft. I vilken ordning görs stegen?',
    ['Läs av mätaren när kastrullen hänger still.','Häng kastrullen i mätarens krok.','Kontrollera att den tomma mätaren visar noll.','Skriv upp värdet i newton.'], 'CBAD',
    ['Vad behöver Amira kontrollera innan något hänger i mätaren?','Man kan inte läsa av något förrän kastrullen hänger där.'],
    'Först kontrolleras att den tomma mätaren visar noll. Sedan hänger Amira i kastrullen, läser av och skriver upp värdet.',
    'Vad måste vara gjort innan kastrullen hängs upp? Och vad kan man skriva upp innan man har läst av?'),
  N('Tabellen visar kraften som behövs för att hålla upp en ryggsäck. Böckerna är likadana. Hur många newton ökar kraften för varje bok?', 7,
    [[4,'4 N gäller den tomma ryggsäcken. Hur mycket mer blev det med en bok?'],[11,'11 N är ryggsäcken och boken tillsammans. Hur mycket kommer från boken?'],[14,'14 N är ökningen för två böcker. Hur mycket blir det för en?']],
    ['Hur mycket skiljer det mellan den tomma ryggsäcken och ryggsäcken med en bok?','Räkna 11 minus 4. Kontrollera med nästa rad.'],
    '11 − 4 = 7 och 18 − 11 = 7. Varje bok ökar kraften med 7 newton.', TABELL('Kraft för att hålla upp ryggsäcken', ['Innehåll','Kraft (N)'], [['Tom','4'],['1 bok','11'],['2 böcker','18']])),
  V('Maja cyklar på en plan väg och slutar trampa. Cykeln rullar allt saktare. Varför?', 'Friktion och luft bromsar cykeln',
    [['Cykelns egen kraft har tagit slut','Kan en kraft ligga sparad i cykeln? Vad rör vid cykeln och bromsar?'],['Tyngdkraften drar cykeln bakåt','Vägen är plan. Åt vilket håll drar tyngdkraften?']],
    ['Vad är det som håller emot när cykeln rullar?','Tänk på vägen under hjulen och på luften framför.'],
    'Cykeln fortsätter rulla en stund av sig själv. Men friktion och luft bromsar den, så farten minskar.'),
  V('Liam lyfter en korg. En av pilarna visar tyngdkraften på korgen. Vilken?', 'Pilen vid B',
    [['Pilen vid A','Den pilen visar en kraft uppåt. Åt vilket håll drar jorden?'],['Pilen vid C','Den pilen visar en kraft åt sidan. Åt vilket håll drar jorden?']],
    ['Vem eller vad drar i korgen när det gäller tyngdkraften?','Leta efter pilen som pekar mot jorden.'],
    'Tyngdkraften drar nedåt, så pilen vid B visar den. Pilen vid A passar till Liams lyft.', RIKTNING([['A','u',2],['B','n',2],['C','h',2]])),
  T('Golvet i entrén har blivit blött. Elias sko halkar till. Vilken kraft mellan skon och golvet har blivit mindre?', 'friktion', ['friktionen','friktionskraft','friktionskraften'],
    [['tyngdkraft','Jorden drar lika mycket i Elias som förut. Vilken kraft gör att skon får fäste?'],['tyngdkraften','Jorden drar lika mycket i Elias som förut. Vilken kraft gör att skon får fäste?']],
    ['Vad är det som gör att en sko får fäste?','Det är kraften som bromsar när två ytor glider mot varandra.'],
    'Friktionen mellan skon och golvet blev mindre av vattnet. Då glider skon.', 'Tänk på kraften som bromsar när ytor glider mot varandra. Vad heter den?'),
  N('Hiba och Omar skjuter en bänk åt samma håll. Hiba skjuter med 20 N och Omar med 30 N. Hur många newton blir krafterna tillsammans?', 50,
    [[10,'Då drog du bort. Skjuter de mot varandra eller åt samma håll?'],[30,'Det är bara Omars kraft. Vad gör Hiba?'],[20,'Det är bara Hibas kraft. Vad gör Omar?']],
    ['Hjälps Hiba och Omar åt, eller håller de emot varandra?','Krafter åt samma håll läggs ihop.'],
    'De skjuter åt samma håll. Då läggs krafterna ihop: 20 + 30 = 50 newton.'),
];
const K3 = [
  V('En lampa hänger still i en sladd från taket. Vilken förklaring stämmer?', 'Sladden drar uppåt lika mycket som jorden drar nedåt',
    [['Inga krafter alls verkar på lampan när den hänger still','Vad händer om sladden går av? Vad säger det om krafterna?'],['Sladden drar uppåt, men jorden slutar att dra i lampan','Vad skulle få lampan att falla om sladden gick av?']],
    ['Vad skulle hända om sladden gick av?','Två krafter kan ta ut varandra. Hur stora måste de vara då?'],
    'Jorden drar nedåt och sladden drar uppåt. Krafterna är lika stora och tar ut varandra. Därför hänger lampan still.'),
  V('Sara säger: ”En puck på isen har en kraft framåt inuti sig. När kraften tar slut stannar pucken.” Vad stämmer bättre?', 'Pucken glider vidare tills något bromsar den',
    [['Pucken får ny kraft framåt av isen hela tiden','Knuffar isen på pucken, eller håller den emot lite?'],['Pucken stannar när tyngdkraften tar slut','Kan tyngdkraften ta slut? Åt vilket håll drar den?']],
    ['Behöver någon knuffa pucken hela vägen?','Tänk på vad som skiljer en puck på is från en puck på ett grovt golv.'],
    'Klubban knuffar bara så länge den rör vid pucken. Sedan glider pucken vidare. Friktion och luft bromsar tills den stannar.'),
  N('En ruta är 1 newton. Hur många newton till behövs åt vänster för att krafterna ska bli lika stora?', 4,
    [[3,'Det är kraften som redan finns åt vänster. Hur mycket fattas upp till kraften åt höger?'],[7,'Det är kraften åt höger. Men en del av den hålls redan emot. Hur mycket fattas?'],[10,'Då lade du ihop krafterna. Hur stor är skillnaden mellan dem?']],
    ['Hur stora är krafterna på varje sida?','Räkna ut skillnaden mellan höger och vänster.'],
    'Åt höger är det 7 N och åt vänster 3 N. 7 − 3 = 4. Det behövs 4 newton till åt vänster.', KRAFTER(5, [['',{v:3,h:7}]], 'Lådan')),
  V('Ryggsäcken är densamma på alla tre platserna, med samma saker i. Vad visar tabellen?', 'Tyngdkraften är olika stor på olika platser',
    [['Det finns ingen tyngdkraft på månen','Vilket värde står på raden för månen? Är det noll?'],['Ryggsäcken har färre saker i sig på månen','Vad står det i frågan om innehållet?']],
    ['Vad är lika i alla tre raderna och vad är olika?','Innehållet är detsamma. Vad är det då som ändrar kraften?'],
    'Ryggsäcken är densamma, men kraften är olika. Alltså drar jorden, Mars och månen olika mycket.', TABELL('Så stor är tyngdkraften på ryggsäcken', ['Plats','Kraft (ungefär)'], [['Jorden','60 N'],['Mars','23 N'],['Månen','10 N']])),
  V('Maja drog vagn A med 3 N och vagn B med 6 N, åt höger. Sedan ritade Maja pilarna. Vad är fel i bilden?', 'Pil B ska vara längre än pil A',
    [['Pilarna ska vara lika långa','Var krafterna lika stora?'],['Pilarna ska peka åt vänster','Åt vilket håll drog Maja vagnarna?']],
    ['Vilken vagn fick den största kraften?','Jämför pilarnas längd i bilden med krafterna i texten.'],
    'Vagn B fick den största kraften, så pil B ska vara längst. I bilden är det tvärtom.', KRAFTER(3, [['A',{h:6}],['B',{h:3}]], 'Vagn')),
  O('Fyra kraftpilar är ritade i samma skala. Ordna dem från minsta till största kraft.',
    ['En pil åt höger, 4 cm lång','En pil åt vänster, 2 cm lång','En pil uppåt, 7 cm lång','En pil nedåt, 5 cm lång'], 'BADC',
    ['Vad visar kraftens storlek, pilens riktning eller pilens längd?','Titta bara på hur långa pilarna är.'],
    'Längden visar storleken: 2, 4, 5 och 7 cm. Riktningen säger bara åt vilket håll kraften verkar.',
    'Vilken del av beskrivningen säger hur stor kraften är?'),
  V('Två likadana papper släpps samtidigt från samma höjd. Det ena är platt, det andra är hopknycklat till en boll. Bollen landar först. Varför?', 'Luften bromsar det platta papperet mer',
    [['Bollen väger mer än det platta papperet','Pappren var likadana. Blir ett papper tyngre av att knycklas ihop?'],['Jorden drar bara i pappersbollen','Vad händer med det platta papperet till slut? Vad drar det nedåt?']],
    ['Vad är lika och vad är olika hos de två pappren?','Båda väger lika mycket. Vilket papper tar emot mest luft?'],
    'Pappren väger lika mycket. Men det platta papperet möter mer luft och bromsas mer. Därför faller det saktare.'),
  N('Jorden drar i 1 kilo med ungefär 10 N. En krok håller för högst 50 N. På kroken hänger redan en påse på 3 kilo. Hur många kilo till kan kroken hålla?', 2,
    [[5,'5 kilo är det kroken håller sammanlagt. Hur mycket hänger redan där?'],[20,'20 är antalet newton som är kvar. Hur många kilo är det?'],[47,'Då blandades newton och kilo ihop. Hur många newton drar jorden i påsen med?']],
    ['Hur många kilo håller kroken sammanlagt?','50 N är 5 kilo. Ta bort det som redan hänger där.'],
    'Kroken håller 50 N, alltså 5 kilo. Påsen väger 3 kilo. 5 − 3 = 2 kilo till.'),
  V('Två lag drar i ett rep. Båda drar med 300 N, och repet rör sig inte. Sedan börjar en person till dra med det högra laget. Alla andra drar som förut. Vad händer?', 'Repet börjar röra sig åt höger',
    [['Repet rör sig inte, för båda lagen drar','Varför rörde sig repet inte från början? Gäller det fortfarande?'],['Repet börjar röra sig åt vänster','Vilket lag drar med störst kraft nu?']],
    ['Varför rörde sig repet inte från början?','Jämför krafterna åt vänster och höger när en person till hjälper till.'],
    'Först var krafterna lika stora och tog ut varandra. Nu är kraften åt höger störst, så repet rör sig dit.'),
];

/* ---------- Del 2: Magneter (fysik-ak4-magneter) ---------- */
const AVSTAND = STAPLAR('Häftstift som magneten lyfte', 'antal häftstift', 12, 3, [['0 cm bort',12],['1 cm bort',5],['2 cm bort',2]]);
const SKROT = TEXT('Kranen med magneten', 'På en skrotgård finns en kran med en stor magnet. Föraren sänker magneten mot en hög med skrot. En del saker fastnar och följer med upp i luften. Resten ligger kvar.',
  'I högen ligger järnrör, kopparrör, cykelramar av stål och fönsterkarmar av aluminium. Föraren lyfter flera gånger, tills inget mer fastnar. Sedan kommer en lastbil och hämtar det som är kvar.');
const M1 = [
  V('Vilken sak fastnar på en magnet?', 'En gryta av järn',
    [['En ring av guld','Guld är en metall. Men drar en magnet till sig alla metaller?'],['En mugg av porslin','Finns det järn i en mugg av porslin?']],
    ['Vilket material drar magneter till sig?','Titta på vad varje sak är gjord av.'],
    'Magneter drar till sig järn. Guld är en metall, men fastnar inte. Porslin fastnar inte heller.'),
  V('Två magneter ligger nära varandra som på bilden. Vad gör de?', 'De drar till sig varandra',
    [['De stöter bort varandra','Vilka två poler ligger närmast varandra? Är de lika eller olika?'],['De påverkar inte varandra','Vad brukar hända när två magneter kommer nära varandra?']],
    ['Vilka två poler ligger närmast varandra?','Se om det är samma bokstav eller olika bokstäver i mitten.'],
    'I mitten möts S och N. Olika poler drar till sig varandra.', MAGNETER([['','NS','NS']])),
  T('En magnet har två poler. Den ena heter nordpol. Vad heter den andra?', 'sydpol', ['sydpolen','syd pol','syd'],
    [['nordpol','Det är namnet på den första polen. Vilket väderstreck är motsatt?'],['s','S är förkortningen. Vad heter polen med hela ordet?']],
    ['Vilket väderstreck är motsatsen till norr?','Polen förkortas S.'],
    'Polerna heter nordpol (N) och sydpol (S).', 'Vilket väderstreck ligger mitt emot norr? Sätt ihop det med ordet pol.'),
  V('Sara håller en magnet en liten bit ovanför ett häftstift av stål. Häftstiftet hoppar upp till magneten. Vad visar det?', 'Magneten drar på avstånd',
    [['Magneten är klibbig','Rörde magneten vid häftstiftet innan det hoppade?'],['Häftstiftet väger ingenting','Låg häftstiftet kvar på bordet före? Vad drog upp det?']],
    ['Rörde magneten vid häftstiftet när det började röra sig?','Tänk på vad som fanns mellan magneten och häftstiftet.'],
    'Häftstiftet rörde sig innan magneten kom fram. Kraften från en magnet kan alltså verka på avstånd.'),
  V('Omar har en läskburk av aluminium och en konservburk av stål. Omar håller en magnet mot dem. Vad händer?', 'Bara konservburken fastnar',
    [['Båda fastnar, för båda är metall','Är det alla metaller som fastnar? Vad är läskburken gjord av?'],['Bara läskburken fastnar','Vilken av burkarna innehåller mycket järn?']],
    ['Vad är varje burk gjord av?','Stål är mest järn. Hur är det med aluminium?'],
    'Stål är mest järn, så konservburken fastnar. Aluminium är en metall som inte fastnar.'),
  V('Ett litet barn har råkat svälja en magnet. Vad gör du först?', 'Hämtar en vuxen direkt',
    [['Väntar för att se om det gör ont','Kan man se på utsidan vad som händer i magen? Vem kan hjälpa till?'],['Ger barnet ett glas vatten','Vatten tar inte bort magneten. Vem kan ringa och fråga vad man ska göra?']],
    ['Vem kan hjälpa till fort?','En svald magnet kan vara farlig även om barnet mår bra just då.'],
    'Hämta en vuxen direkt, även om barnet mår bra. Den vuxna ringer 1177 eller 112. Är det mer än en magnet ska barnet till sjukhus. Hittar du ingen vuxen ringer du 112 själv.'),
  V('Klassen har provat fyra saker med en magnet. Vad har sakerna som fastnade gemensamt?', 'De innehåller järn',
    [['De är gjorda av metall','Koppar är också en metall. Fastnade kopparröret?'],['De är vassa','Är en kedja vass? Titta på materialet i tabellen.']],
    ['Vilka två saker fastnade, och vad är de gjorda av?','Stål är mest järn. Jämför med kopparröret.'],
    'Saxen och kedjan fastnade. Stål är mest järn, så båda innehåller järn. Kopparröret är metall men fastnade inte.',
    TABELL('Vad fastnade?', ['Sak','Material','Fastnade?'], [['Sax','stål','ja'],['Rör','koppar','nej'],['Kedja','järn','ja'],['Slev','trä','nej']])),
  V('De två magneterna drar till sig varandra. Vilken pol finns vid frågetecknet närmast mitten?', 'En sydpol',
    [['En nordpol','Då möts två likadana poler. Vad gör lika poler med varandra?'],['Det går inte att veta','Magneterna drar till sig varandra. Vad säger det om polerna som möts?']],
    ['Vilken pol har den vänstra magneten närmast mitten?','När magneter drar till sig varandra möts olika poler.'],
    'Den vänstra magneten har N mot mitten. Olika poler drar till sig varandra, så den högra har S mot mitten.', MAGNETER([['','SN','??']])),
  N('Tre magneter lyfte häftstift. Hur många fler häftstift lyfte magnet B än magnet C?', 6,
    [[9,'Det är alla häftstift som B lyfte. Hur många fler är det än C?'],[3,'Det är antalet för C, eller skillnaden mellan A och B. Vilka två magneter ska du jämföra?'],[12,'Då lade du ihop B och C. Hur stor är skillnaden?']],
    ['Hur många häftstift lyfte B, och hur många lyfte C?','Läs av de två staplarna. Räkna ut skillnaden.'],
    'B lyfte 9 häftstift och C lyfte 3. 9 − 3 = 6.', STAPLAR('Så många häftstift lyftes', 'antal häftstift', 12, 3, [['magnet A',6],['magnet B',9],['magnet C',3]])),
];
const M2 = [
  V('En magnet sitter fast på dörren till kylskåpet, men inte på dörren till skafferiet. Vad beror det på?', 'Kylskåpets dörr innehåller stål',
    [['Kylskåpets dörr är kallare','Är utsidan av dörren kall? Vilket material drar en magnet till sig?'],['Kylskåpets dörr är slätare','Fastnar en magnet på en slät glasruta? Vad är det som avgör?']],
    ['Vad behöver en sak innehålla för att en magnet ska fastna?','Skafferidörren är av trä. Vad kan kylskåpsdörren vara gjord av?'],
    'Magneten drar till sig stål, som är mest järn. Skafferidörren av trä innehåller inget järn.'),
  V('Vilket par stöter bort varandra?', 'Par B',
    [['Par A','Vilka poler möts i mitten av par A? Är de lika eller olika?'],['Par C','Vilka poler möts i mitten av par C? Är de lika eller olika?']],
    ['Vilka poler möts i mitten av varje par?','Lika poler stöter bort varandra. Leta efter två likadana bokstäver bredvid varandra.'],
    'I par B möts S och S. Lika poler stöter bort varandra. I de andra paren möts olika poler.', MAGNETER([['A','NS','NS'],['B','NS','SN'],['C','SN','SN']])),
  V('Två leksaksvagnar kör mot varandra med framsidan först. Då stöter de bort varandra. Omar vänder båda vagnarna ett halvt varv. Vad händer när baksidorna närmar sig varandra?', 'De stöter bort varandra',
    [['De drar till sig varandra','Vilka poler möts när båda är vända? Är de lika eller olika?'],['Ingenting, för magneterna är vända','Slutar en magnet att fungera när man vänder den?']],
    ['Vilken pol sitter bak på varje vagn?','Se om polerna som möts är lika eller olika.'],
    'Först möttes två nordpoler. När båda vagnarna är vända möts två sydpoler. Lika poler stöter bort varandra.',
    TEXT('Så sitter magneterna','Varje vagn har en stavmagnet. Nordpolen sitter framåt och sydpolen bakåt.')),
  V('Klassen har provat samma magnet på tre avstånd. Vad visar diagrammet?', 'Längre avstånd ger mindre kraft',
    [['Längre avstånd ger större kraft','Var lyfte magneten flest häftstift, nära eller långt bort?'],['Avståndet spelar ingen roll','Är staplarna lika långa?']],
    ['Var lyfte magneten flest häftstift?','Följ staplarna uppifrån och ner. Vad händer när avståndet ökar?'],
    'Magneten lyfte 12, sedan 5 och sedan 2 häftstift. Ju längre bort, desto mindre kraft.', AVSTAND),
  O('Klassen undrar om kraften från en magnet går genom tyg. Försöket görs med läraren. I vilken ordning passar stegen?',
    ['Skriv ner vad som hände.','Skriv en gissning.','Svara på klassens fråga.','Håll tyget mellan magneten och ett häftstift.'], 'BDAC',
    ['Vad gör man innan man provar?','Klassen kan svara på frågan först när de har skrivit ner vad som hände.'],
    'Först gissar man. Sedan provar man och skriver ner vad som hände. Sist svarar man på frågan.',
    'Vad ska vara klart innan försöket börjar? Och vad bygger svaret på?'),
  V('Ett skrin ska stängas med ett magnetlås. Magneten sitter i locket. Vad ska sitta i kanten så att locket hålls stängt?', 'En liten bit järn',
    [['En liten bit koppar','Koppar är en metall. Men fastnar den på en magnet?'],['En liten bit plast','Drar magneter till sig plast?']],
    ['Vad drar en magnet till sig?','Biten i kanten måste dras till magneten i locket.'],
    'Magneten i locket drar till sig järnet i kanten. Koppar och plast skulle inte fungera.'),
  T('I en skål ligger fyra bitar: koppar, järn, silver och aluminium. En magnet hålls ovanför. En av bitarna åker upp. Vilken?', 'järn', ['järnet','järnbiten','järnbit','en järnbit'],
    [['koppar','Koppar är en metall som inte dras till magneter. Vilken av de andra gör det?'],['silver','Silver är en metall som inte dras till magneter. Vilken av de andra gör det?'],['aluminium','Aluminium är en metall som inte dras till magneter. Vilken av de andra gör det?']],
    ['Drar magneter till sig alla metaller?','Stål är till största delen gjort av samma metall.'],
    'Järn dras till magneten. Koppar, silver och aluminium är också metaller, men de ligger kvar.', 'Välj ett av de fyra materialen. Vilket av dem finns det mest av i stål?'),
  V('Två ringmagneter är trädda på en pinne av trä. Den övre svävar en bit ovanför den undre. Varför?', 'Lika poler är vända mot varandra',
    [['Olika poler är vända mot varandra','Vad gör olika poler, drar de ihop sig eller stöter de bort?'],['Tyngdkraften når inte den övre','Slutar jorden dra i saker som svävar? Vad är det som trycker uppåt?']],
    ['Drar magneterna till sig varandra, eller stöter de bort?','Något trycker den övre ringen uppåt. Vilka poler stöter bort varandra?'],
    'Lika poler möts och stöter bort varandra. Kraften uppåt är lika stor som tyngdkraften, så ringen svävar.'),
  V('Vad ligger kvar i högen när kranen är klar?', 'Kopparrör och fönsterkarmar',
    [['Bara fönsterkarmar','Vad är de olika rören gjorda av? Fastnar båda sorterna?'],['Järnrör och cykelramar','Vad är de gjorda av? Skulle de följa med magneten eller ligga kvar?']],
    ['Vad är varje sak i högen gjord av?','Ta bort allt som innehåller järn. Vad är kvar?'],
    'Järn och stål följer med magneten. Koppar och aluminium är metaller som inte fastnar, så de ligger kvar.', SKROT),
];
const M3 = [
  V('Elias säger: ”En större magnet är alltid starkare.” Vad visar tabellen?', 'Den minsta magneten var starkast',
    [['Elias har rätt, störst var starkast','Hur många häftstift lyfte den största magneten? Lyfte någon annan fler?'],['Alla magneter var lika starka','Lyfte magneterna lika många häftstift?']],
    ['Vilken magnet lyfte flest häftstift, och hur lång är den?','Jämför kolumnen för längd med kolumnen för häftstift.'],
    'Magnet B är minst men lyfte flest. Styrkan beror också på vad magneten är gjord av. Elias regel stämmer inte alltid.',
    TABELL('Tre magneter', ['Magnet','Längd','Häftstift'], [['A','8 cm','6'],['B','2 cm','14'],['C','5 cm','9']])),
  V('Tre magneter ligger på rad. Alla drar till sig den som ligger bredvid. Hur är den mittersta vänd?', 'N till vänster och S till höger',
    [['S till vänster och N till höger','Vilken pol på den första magneten möter den mittersta? Vad gör två likadana poler?'],['Den kan vara vänd åt båda hållen','Prova att vända den i tanken. Vilka poler möts då?']],
    ['Vilken pol på den vänstra magneten är närmast den mittersta?','Olika poler drar till sig varandra. Kontrollera båda sidorna.'],
    'Den vänstra magneten har S mot mitten, så där behövs N. Den högra har N mot mitten, så där behövs S.', MAGNETER([['','NS','??','NS']])),
  V('Klassen vill veta om en magnet drar bäst genom tyg eller genom trä. Vilket försök ger ett säkert svar?', 'Samma magnet, lika tjockt tyg och trä',
    [['Samma magnet, tunt tyg och tjockt trä','Om träet är tjockare, vet man då om det är träet eller avståndet som gör skillnaden?'],['Två olika magneter, lika tjockt tyg och trä','Om magneterna är olika starka, vad händer med jämförelsen?']],
    ['Vad är den enda saken som får vara olika?','Bara materialet ska ändras. Kontrollera magneten och tjockleken.'],
    'Bara materialet får ändras. Magneten och tjockleken ska vara lika. Annars vet man inte vad som gjorde skillnaden.'),
  V('En stavmagnet går av på mitten. Båda bitarna fungerar fortfarande som magneter. Vad gäller då för bitarna?', 'Varje bit har både N och S',
    [['En bit är bara N och en bit är bara S','Hur många poler har varje magnet?'],['Varje bit har bara en nordpol','Vad behöver varje magnet ha förutom en nordpol?']],
    ['Hur många poler har en magnet?','Varje bit är en egen magnet. Då gäller samma regel för den.'],
    'Alla magneter har en nordpol och en sydpol. Det gäller också bitarna. Det går inte att få en ensam pol genom att dela magneten.'),
  V('Maja håller en magnet mot ett blankt handtag. Den fastnar inte. Maja säger: ”Då är handtaget inte av metall.” Vad är fel i slutsatsen?', 'En del metaller dras inte till magneter',
    [['Magneten måste ha varit trasig','Kan det finnas en annan förklaring, även om magneten fungerar?'],['Blanka saker fastnar aldrig på magneter','Kan en blank sax av stål fastna? Är det ytan som avgör?']],
    ['Vilka metaller fastnar inte på en magnet?','Kan handtaget vara av metall ändå?'],
    'Handtaget kan vara av till exempel aluminium. Det är en metall som inte fastnar. Försöket visar bara att handtaget inte dras till magneten.'),
  N('En magnet på en tavla håller högst 7 pappersark. Varje häfte har 2 ark. Hur många hela häften kan magneten hålla?', 3,
    [[4,'4 häften är 8 ark. Hur många ark klarar magneten?'],[7,'7 är antalet ark. Hur många ark är det i varje häfte?'],[3.5,'Det går inte att hänga upp ett halvt häfte. Hur många hela blir det?']],
    ['Hur många ark blir det med 2 häften? Med 3?','Prova dig fram och jämför med 7 ark. Fler ark gör att magneten kommer längre från tavlan.'],
    '3 häften är 6 ark. 4 häften är 8 ark, och då räcker inte kraften. Magneten håller 3 häften.'),
  O('Samma magnet drar i fyra likadana häftstift på olika avstånd. Ordna dem från störst till minst kraft.',
    ['Häftstiftet är 3 cm från magneten.','Häftstiftet är 1 cm från magneten.','Häftstiftet är 5 cm från magneten.','Häftstiftet rör vid magneten.'], 'DBAC',
    ['Vad händer med kraften när avståndet blir större?','Börja med det häftstift som är närmast.'],
    'Kraften är störst när häftstiftet rör vid magneten. Sedan blir den mindre: 1 cm, 3 cm och 5 cm.',
    'Vilket häftstift är allra närmast magneten? Och vilket är längst bort?'),
  V('Hiba har två likadana stavar av metall. Den ena är en magnet. Hiba undrar om den andra också är en magnet. Vad skulle visa det säkert?', 'Två ändar stöter bort varandra',
    [['Två ändar drar till sig varandra','Vad gör en magnet med en vanlig järnbit? Vad kan man då inte veta?'],['Stavarna väger lika mycket','Säger vikten något om poler?']],
    ['Vad händer om den andra staven bara är en vanlig järnbit?','En magnet drar till sig järn. Men kan den stöta bort det?'],
    'En magnet drar till sig vanligt järn, så det säger inte säkert. Men bara två magneter kan stöta bort varandra.'),
  V('En klass har provat fyra kastruller med en magnet. Vad visar tabellen?', 'En del rostfritt stål fastnar',
    [['Allt stål fastnar','Titta på alla rader med stål. Fastnade varje kastrull?'],['Inget rostfritt stål fastnar','Titta på båda raderna med rostfritt stål. Blev det samma svar?']],
    ['Vad hände med de två kastrullerna av rostfritt stål?','Svaret måste stämma med alla rader i tabellen.'],
    'En kastrull av rostfritt stål fastnade och en gjorde det inte. Det finns alltså olika sorters rostfritt stål.',
    TABELL('Fyra kastruller', ['Kastrull','Material','Fastnade?'], [['1','stål','ja'],['2','rostfritt stål','nej'],['3','rostfritt stål','ja'],['4','koppar','nej']])),
];

/* ---------- Del 3: Ljus och skugga (fysik-ak4-ljus-och-skugga) ---------- */
/* Stolpen är 3 m. Värdena är ungefärliga för juni i Mellansverige (sommartid): solhöjd cirka 37, 54, 35 och 19 grader. */
const SKOLGARD = STAPLAR('Stolpens skugga en dag i juni', 'meter', 10, 2, [['kl. 9',4],['kl. 13',2],['kl. 17',4],['kl. 19',9]]);
const MATT = TABELL('Skuggan på väggen', ['Från lampan till figuren','Skuggans höjd'], [['15 cm','36 cm'],['30 cm','18 cm'],['45 cm','12 cm']]);
const L1 = [
  V('Vilken sak är en ljuskälla?', 'Ett tänt stearinljus',
    [['En spegel','Ger spegeln eget ljus, eller studsar ljus från något annat?'],['Månen','Månen ser ljus ut. Men varifrån kommer ljuset?']],
    ['Vilken sak ger eget ljus?','Tänk dig ett helt mörkt rum. Vilken sak skulle lysa ändå?'],
    'Ett tänt stearinljus ger eget ljus. Spegeln och månen skickar bara vidare ljus från något annat.'),
  V('En lampa lyser snett uppifrån på en stolpe. Titta på skuggan. På vilken sida av stolpen är lampan?', 'Till vänster',
    [['Till höger','Där ligger skuggan. Är skuggan på samma sida som lampan?'],['Rakt ovanför','Var hade skuggan hamnat om lampan var rakt ovanför?']],
    ['På vilken sida ligger skuggan?','Skuggan hamnar alltid på motsatt sida från ljuset.'],
    'Skuggan ligger till höger. Den hamnar på motsatt sida från ljuset. Därför är lampan till vänster.', STOLPE),
  V('En katt sitter i solen. Bakom katten syns en skugga på marken. Varför?', 'Katten stoppar solljuset',
    [['Marken speglar katten','Syns kattens ögon och färger i skuggan, som i en spegel?'],['Katten skickar ut mörker','Kan mörker skickas ut? Vad händer med ljuset som träffar katten?']],
    ['Vart tar ljuset vägen när det träffar katten?','Ljus går rakt fram. Det kan inte svänga runt katten.'],
    'Ljuset går rakt fram och stoppas av katten. Platsen bakom får mindre ljus. Det är skuggan.'),
  T('En glasruta släpper igenom ljus, så att man ser klart genom den. Vad kallas ett sådant material? Ordet börjar på ”genom”.', 'genomskinligt', ['genomskinlig'],
    [['ogenomskinligt','Det ordet betyder att ljuset stoppas. Vad händer med ljuset i glasrutan?'],['ogenomskinlig','Det ordet betyder att ljuset stoppas. Vad händer med ljuset i glasrutan?']],
    ['Stoppar glaset ljuset, eller går ljuset igenom?','Ordet är sammansatt. Andra delen hör ihop med ordet skina.'],
    'Glaset är genomskinligt. Ljuset skiner igenom.', 'Ordet börjar på genom. Vad gör ljuset när det kommer till glaset?'),
  V('Tre saker hålls framför en lampa. Vilken ger den mörkaste skuggan?', 'En skärbräda av trä',
    [['En klar glasskiva','Stoppar glaset ljuset, eller går det mesta igenom?'],['Ett tunt, vitt tyg','Kommer en del av ljuset igenom ett tunt tyg?']],
    ['Vilken sak stoppar mest ljus?','Ju mer ljus som stoppas, desto mörkare blir skuggan.'],
    'Träet stoppar allt ljus. Genom glaset och det tunna tyget kommer det ljus, så deras skuggor blir ljusare.'),
  V('Amira har skuggteater. Lampan och väggen står still. Amira flyttar figuren närmare lampan. Vad händer med skuggan?', 'Den blir större',
    [['Den blir mindre','Titta på strålarna. Blir det bredare eller smalare mellan dem om figuren är nära lampan?'],['Den blir lika stor','Figuren är lika stor. Men stoppar den lika mycket ljus nära lampan?']],
    ['Stoppar figuren mer eller mindre ljus nära lampan?','Ljusstrålarna går isär från lampan. Tänk dig att figuren flyttas åt vänster i bilden.'],
    'Nära lampan stoppar figuren mer av ljuset. Därför blir skuggan på väggen större.', SKUGGA(30)),
  N('Diagrammet visar hur lång skuggan av en stolpe var. Hur många meter längre var skuggan klockan 19 än klockan 13?', 7,
    [[9,'9 meter är hela skuggan klockan 19. Hur lång var den klockan 13?'],[5,'Då jämförde du med klockan 9 eller 17. Vilken stapel gäller klockan 13?'],[11,'Då lade du ihop. Hur stor är skillnaden?']],
    ['Hur lång var skuggan klockan 19, och hur lång var den klockan 13?','Läs av de två staplarna och räkna ut skillnaden.'],
    'Klockan 19 var skuggan 9 meter. Klockan 13 var den 2 meter. 9 − 2 = 7 meter.', SKOLGARD),
  V('Du vill veta var solen är på himlen. Vilket sätt är säkert för ögonen?', 'Att titta på skuggorna på marken',
    [['Att titta mot solen med solglasögon på','Räcker vanliga solglasögon för att skydda ögonen från solen?'],['Att titta snabbt rakt mot solen','Kan även en kort titt vara farlig för ögonen?']],
    ['Kan man ta reda på var solen är utan att titta mot den?','Skuggor ligger på motsatt sida från ljuset.'],
    'Titta aldrig rakt mot solen, inte ens med solglasögon. Det kan skada ögonen. Skuggan pekar bort från solen, så den räcker.'),
  O('Hur blir det en skugga av en hand på väggen? Ordna stegen.',
    ['Handen stoppar en del av ljuset.','Ljuset går rakt fram mot handen.','Det blir mörkare på väggen bakom handen.','Lampan tänds.'], 'DBAC',
    ['Vad måste finnas innan det kan bli en skugga?','Följ ljuset från lampan till väggen.'],
    'Lampan tänds, ljuset går rakt fram, handen stoppar en del av det och väggen bakom blir mörkare.',
    'Var börjar ljuset sin väg? Vad träffar det först, handen eller väggen?'),
];
const L2 = [
  V('Lampan och väggen står still. När figuren flyttas närmare lampan blir skuggan större. Varför?', 'Figuren stoppar mer av ljuset',
    [['Figuren blir själv större','Kan en pappersfigur växa? Vad är det som ändras?'],['Lampan lyser starkare','Har någon ändrat lampan? Vad är det som har flyttats?']],
    ['Vad händer med ljusstrålarna när de lämnar lampan?','Strålarna går isär. Nära lampan täcker figuren en större del av dem.'],
    'Ljusstrålarna går isär från lampan. Nära lampan stoppar figuren en större del av ljuset, och skuggan blir större.', SKUGGA(22.5)),
  V('Diagrammet visar skuggan av en stolpe. När stod solen högst på himlen?', 'Klockan 13',
    [['Klockan 19','Då är skuggan längst. Står solen högt eller lågt när skuggor är långa?'],['Klockan 9','Finns det en tid då skuggan är kortare?']],
    ['Blir skuggan lång eller kort när solen står högt?','Leta efter den kortaste stapeln.'],
    'När solen står högt blir skuggan kort. Skuggan var kortast klockan 13.', SKOLGARD),
  V('Sara har en randig tröja. I solen syns inga ränder i skuggan. Varför?', 'Skuggan visar bara var ljuset stoppas',
    [['Skuggan visar bara ryggen på tröjan','Skulle ränderna synas i skuggan om Sara vände sig om?'],['Skuggan är för liten för att visa ränder','Skulle ränderna synas i en stor skugga?']],
    ['Vad är en skugga egentligen?','Alla delar av tröjan stoppar ljuset, både mörka och ljusa ränder.'],
    'En skugga är ingen bild av Sara. Den är en plats dit mindre ljus når. Både mörka och ljusa ränder stoppar ljuset.'),
  V('Lampan står still 90 cm från väggen. En gång blev skuggan 14 cm hög. Var stod figuren då?', 'Mellan 30 och 45 cm från lampan',
    [['Närmare lampan än 15 cm','Skulle skuggan bli högre eller lägre än 36 cm då?'],['Mellan 15 och 30 cm från lampan','Hur hög är skuggan vid 15 cm och vid 30 cm? Ligger 14 cm mellan dem?']],
    ['Mellan vilka två värden i högra kolumnen ligger 14 cm?','Hitta raderna med de två värdena. Titta sedan i vänstra kolumnen.'],
    '14 cm ligger mellan 18 cm och 12 cm. Då stod figuren mellan 30 och 45 cm från lampan.', MATT),
  V('Omar och en vuxen går hem på kvällen. De går bort från en gatlykta. Vad händer med Omars skugga på marken?', 'Den blir längre',
    [['Den blir kortare','Tänk på solen. Blir skuggor korta eller långa när ljuset kommer från sidan?'],['Den är lika lång','Kommer ljuset lika mycket uppifrån när Omar är långt bort?']],
    ['Kommer ljuset uppifrån eller mer från sidan när Omar är långt bort?','Jämför med solen: den ger långa skuggor när den står lågt.'],
    'Långt från lyktan kommer ljuset mer från sidan. Då blir skuggan längre, precis som när solen står lågt.'),
  V('En mulen dag syns nästan inga skuggor på skolgården, fast det är ljust. Varför?', 'Molnen sprider ljuset åt många håll',
    [['Solen lyser inte när det är mulet','Varifrån kommer då dagsljuset?'],['Moln gör saker genomskinliga','Kan du se rakt igenom en vägg när det är mulet?']],
    ['Kommer ljuset från ett håll eller från många håll när det är mulet?','En tydlig skugga behöver ljus som mest kommer från ett håll.'],
    'Solen lyser ovanför molnen. Molnen sprider ljuset, så det kommer från många håll. Då blir skuggorna mycket svaga.'),
  O('En lampa står 100 cm från en vägg. Samma figur hålls på fyra platser mellan dem. Ordna från största till minsta skugga.',
    ['50 cm från lampan','80 cm från lampan','20 cm från lampan','35 cm från lampan'], 'CDAB',
    ['Var är skuggan störst, nära lampan eller nära väggen?','Börja med platsen som är närmast lampan.'],
    'Ju närmare lampan, desto större skugga. Ordningen är 20, 35, 50 och 80 cm från lampan.',
    'Vilken plats är närmast lampan? Vad gör det med skuggan?'),
  T('I ett rum ska det vara helt mörkt när gardinen är fördragen. Gardinens tyg måste stoppa allt ljus. Vad kallas ett sådant tyg? Ordet slutar på ”skinligt”.', 'ogenomskinligt', ['ogenomskinlig'],
    [['genomskinligt','Då släpper tyget igenom ljus. Vad behöver du sätta framför för att det ska bli motsatsen?'],['genomskinlig','Då släpper tyget igenom ljus. Vad behöver du sätta framför för att det ska bli motsatsen?']],
    ['Ska ljuset gå igenom tyget eller stoppas?','Tänk på ordet för glas. Du behöver motsatsen till det ordet.'],
    'Tyget ska vara ogenomskinligt. Det betyder att ljuset stoppas.', 'Tänk på ordet för något som ljuset inte kan skina igenom. Hur börjar ord som betyder motsatsen, som olik och ovän?'),
  V('Tre elever har ritat en stolpe och solen. Vem har ritat skuggan rätt?', 'Elev B',
    [['Elev A','På vilken sida är solen i bild A? Vart når ljuset inte?'],['Elev C','Kan det bli skugga på den sida där solen lyser?']],
    ['På vilken sida av stolpen är solen?','Följ ljuset från solen förbi stolpens topp ner till marken.'],
    'Solen är till vänster. Ljuset stoppas av stolpen och skuggan hamnar till höger, som i bild B.', TRESOLAR),
];
const L3 = [
  V('Elias säger: ”En skugga är en spegelbild.” Vad visar bäst att det inte stämmer?', 'Skuggan har inga ögon och färger',
    [['Skuggan rör sig när jag rör mig','Gör en spegelbild också så? Visar det då någon skillnad?'],['Skuggan har en form som liknar min','Har en spegelbild också en form som liknar din? Vad skiljer dem åt?']],
    ['Vad kan du se i en spegel men inte i en skugga?','Leta efter något som är olika hos skuggan och spegelbilden.'],
    'I en spegel syns färger och ansikte. I skuggan syns bara var ljuset har stoppats. Att den rör sig är lika för båda.'),
  V('En stol står mitt i ett rum. Den har två skuggor, för en lampa lyser från vänster och en från höger. Den vänstra lampan släcks. Vad händer?', 'Skuggan till höger försvinner',
    [['Skuggan till vänster försvinner','Vilken lampa gav skuggan till vänster? Är den fortfarande tänd?'],['Båda skuggorna försvinner','En lampa lyser fortfarande. Vad händer bakom stolen då?']],
    ['På vilken sida av stolen hamnar skuggan från den vänstra lampan?','Tänk på en lampa i taget. Varje lampa ger sin egen skugga.'],
    'Den vänstra lampan gav skuggan till höger, så den försvinner. Den högra lampan lyser än, så skuggan till vänster är kvar.'),
  N('En pappersfigur är 6 cm hög. Lampan står 90 cm från väggen. Hur många centimeter hög blir skuggan om figuren hålls precis intill väggen?', 6,
    [[12,'12 cm är skuggan när figuren är 45 cm från lampan. Blir den större eller mindre vid väggen?'],[0,'Stoppar figuren fortfarande ljus när den är vid väggen?'],[90,'90 cm är avståndet till väggen. Hur hög är figuren?']],
    ['Vad händer med skuggans höjd när figuren kommer närmare väggen?','Intill väggen hinner strålarna inte gå isär efter figuren. Jämför skuggan med figuren själv.'],
    'Skuggan blir mindre ju närmare väggen figuren är. Precis intill väggen blir skuggan lika hög som figuren, 6 cm.', MATT),
  V('Noah vill veta om avståndet till lampan påverkar skuggans storlek. Vilken plan ger ett säkert svar?', 'Flytta figuren men låt lampa och vägg stå still',
    [['Flytta figuren och byt till en ny lampa varje gång','Om skuggan ändras, vet Noah då om det beror på avståndet eller lampan?'],['Byt figur varje gång men håll dem på samma plats','Vad ändrar Noah då, avståndet eller figuren?']],
    ['Vad är den enda saken Noah ska ändra?','Noah undrar över avståndet. Allt annat ska vara lika.'],
    'Noah undersöker avståndet. Då ska bara avståndet ändras. Figuren, lampan och väggen ska vara lika hela tiden.'),
  V('Klassen har mätt skuggan av samma figur. Lampan och väggen stod still. Vilket mått borde de mäta en gång till?', 'Måttet vid 45 cm',
    [['Måttet vid 15 cm','Skuggan ska vara störst nära lampan. Passar 36 cm in i mönstret?'],['Måttet vid 75 cm','Skuggan ska vara liten långt från lampan. Passar 7 cm in i mönstret?']],
    ['Hur borde skuggan ändras när figuren flyttas bort från lampan?','Gå igenom raderna uppifrån. Var bryts mönstret?'],
    'Skuggan borde bli mindre för varje rad. Men vid 45 cm blev den större än vid 30 cm. Det måttet är troligen fel.',
    TABELL('Klassens mått', ['Från lampan till figuren','Skuggans höjd'], [['15 cm','36 cm'],['30 cm','18 cm'],['45 cm','29 cm'],['75 cm','7 cm']])),
  V('En stolpe i Stockholm är 2 meter hög. Skuggan mättes mitt på dagen i tre olika månader. Vad visar tabellen?', 'Solen står lägst i december',
    [['Solen lyser inte i december','Kan det bli en skugga utan ljus?'],['Stolpen är högre i december','Kan en stolpe växa? Vad är det annars som ändras?']],
    ['När är skuggan längst?','Vad betyder en lång skugga för hur solen står?'],
    'Skuggan är längst i december. Långa skuggor blir det när solen står lågt.', TABELL('Skuggans längd mitt på dagen', ['Månad','Längd (ungefär)'], [['Juni','1,5 m'],['Mars','3 m'],['December','16 m']])),
  V('Solen är i öster på morgonen och i väster på kvällen. På morgonen pekar en stolpes skugga mot väster. Åt vilket håll pekar den på kvällen?', 'Mot öster',
    [['Mot väster','Var är solen på kvällen? Kan skuggan peka mot solen?'],['Åt samma håll hela dagen','Solen byter plats på himlen. Vad gör det med skuggan?']],
    ['Var är solen på kvällen?','Skuggan pekar bort från ljuset. Vilket väderstreck är motsatt?'],
    'På kvällen är solen i väster. Skuggan hamnar på motsatt sida, så den pekar mot öster.'),
  O('En stolpe är 1 meter hög. En lampa hänger 2 meter från stolpen. Den flyttas till fyra olika höjder. Ordna från längsta till kortaste skugga.',
    ['Lampan hänger 3 meter upp.','Lampan hänger 8 meter upp.','Lampan hänger 5 meter upp.','Lampan hänger 2 meter upp.'], 'DACB',
    ['Ger en låg eller en hög lampa längst skugga?','Jämför med solen på kvällen och mitt på dagen.'],
    'Ju lägre lampan hänger, desto längre skugga. Ordningen är 2, 3, 5 och 8 meter.',
    'Tänk på solen: när är skuggorna längst, när den står lågt eller högt?'),
  V('Hiba ska välja material till en lampskärm. Ljuset ska komma ut i rummet, men glödlampan ska inte synas tydligt. Vilket material passar bäst?', 'Den vita plasten',
    [['Det klara glaset','Vad står det i sista kolumnen för glaset? Var det så Hiba ville ha det?'],['Den tjocka kartongen','Hur mycket ljus kommer igenom kartongen?']],
    ['Vilka två saker vill Hiba ha?','Pröva varje material mot båda önskemålen.'],
    'Den vita plasten släpper igenom en del ljus men sprider det. Då lyser skärmen utan att glödlampan syns tydligt.',
    TABELL('Tre material', ['Material','Ljus som går igenom','Syns lampan tydligt?'], [['Klart glas','nästan allt','ja'],['Vit plast','en del','nej'],['Tjock kartong','inget','nej']])),
];

omrade({ arskurs:'4', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak4-krafter', spar:1, uppgift:K1[2] },
    { del:'fysik-ak4-magneter', spar:1, uppgift:M1[4] },
    { del:'fysik-ak4-ljus-och-skugga', spar:1, uppgift:L1[1] },
    { del:'fysik-ak4-krafter', spar:2, uppgift:K2[2] },
    { del:'fysik-ak4-magneter', spar:2, uppgift:M2[1] },
    { del:'fysik-ak4-ljus-och-skugga', spar:2, uppgift:L2[1] },
    { del:'fysik-ak4-krafter', spar:3, uppgift:K3[1] },
    { del:'fysik-ak4-ljus-och-skugga', spar:3, uppgift:L3[1] },
  ],
  delar:{
    'fysik-ak4-krafter': {
      titel:'Dra, skjuta, lyfta',
      forklaring:[
        'När du drar upp ett blixtlås eller skjuter in en stol använder du en [[kraft]]. En kraft är ett drag eller en knuff.',
        'En kraft har en riktning och en storlek. Vi visar den med en [[kraftpil]]. Pilen pekar åt det håll kraften verkar. En längre pil betyder en större kraft. Kraft mäts i [[newton]], som förkortas N.',
        'Jorden drar i allt. Den kraften heter [[tyngdkraft]] och drar nedåt. [[Friktion]] är en kraft som bromsar när ytor glider mot varandra.',
        'Flera krafter kan verka på samma sak. Är de lika stora och riktade åt motsatta håll tar de ut varandra. En sak som redan rör sig fortsätter tills något bromsar den.'],
      exempel:{ titel:'Exempel: En dörr som går trögt', steg:[
        'Sara ska öppna en dörr. Sara tar tag i handtaget och drar. Kraften är ett drag.',
        'Kraften verkar mot Sara. Därför pekar kraftpilen mot Sara.',
        'Dörren går trögt. Sara drar hårdare. Nu är kraften större, så pilen ritas längre.',
        'Riktningen är densamma. Bara längden på pilen har ändrats.'] },
      ord:{ 'kraft':'Ett drag eller en knuff.', 'kraftpil':'En pil som visar åt vilket håll en kraft verkar och hur stor den är.', 'newton':'Enheten för kraft. Den förkortas N.',
        'tyngdkraft':'Kraften som drar allt nedåt mot jorden.', 'friktion':'En kraft som bromsar när ytor glider mot varandra.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{ uppgift:'Omar skjuter en stor flyttkartong över golvet. När Omar slutar skjuta stannar kartongen. Förklara vad som händer med hjälp av krafter. Skriv 3–5 meningar.',
        checklista:['Jag skriver åt vilket håll Omars kraft verkar.','Jag skriver vilken kraft som bromsar kartongen.','Jag förklarar varför kartongen stannar.','Jag har skrivit 3–5 meningar.'],
        exempel:'Omar skjuter kartongen framåt. Då verkar en kraft …',
        modell:{
          1:'Omar skjuter kartongen framåt. Kraften verkar framåt. Friktionen mot golvet bromsar. När Omar slutar skjuta finns bara friktionen kvar, så kartongen stannar.',
          2:'När Omar skjuter verkar en kraft framåt på kartongen. Samtidigt bromsar friktionen mellan kartongen och golvet. Kartongen rör sig så länge Omar skjuter tillräckligt hårt. När Omar slutar bromsar friktionen kartongen, och den stannar.',
          3:'Omars kraft är riktad framåt, och friktionen är riktad bakåt. För att kartongen ska börja röra sig måste Omars kraft vara större än friktionen. När Omar släpper finns ingen kraft framåt längre. Kartongen stannar snabbt, därför att friktionen mot golvet är stor. På ett halt golv hade den glidit längre, för då är friktionen mindre.' } } },
    'fysik-ak4-magneter': {
      titel:'Magneter',
      forklaring:[
        'En [[magnet]] drar till sig saker av [[järn]]. Stål är mest järn, så de flesta saker av stål fastnar också. Men bara en del metaller fastnar. Guld, silver, koppar och aluminium gör det inte.',
        'Varje magnet har en [[nordpol]] (N) och en [[sydpol]] (S). Olika poler [[drar till sig|dra till sig]] varandra. Lika poler [[stöter bort|stöta bort]] varandra.',
        'Kraften från en magnet kan verka på avstånd. Den går också genom till exempel tyg och papper. Ju längre bort saken är, desto mindre blir kraften.',
        'Stoppa aldrig magneter i munnen. Små, starka magneter är farliga att svälja. Har någon svalt en magnet hämtar du en vuxen direkt. Den vuxna ringer 1177 eller 112.'],
      exempel:{ titel:'Exempel: Ett tåg av magneter', steg:[
        'Liam har två tågvagnar med magneter i ändarna. Vagnarna ska kopplas ihop, men de stöter bort varandra.',
        'Då är det lika poler som möts, till exempel N och N.',
        'Liam vänder den ena vagnen. Nu möts N och S.',
        'Olika poler drar till sig varandra, så vagnarna fastnar i varandra.'] },
      ord:{ 'magnet':'En sak som drar till sig järn och har två poler.', 'järn':'En metall. Stål är mest järn.', 'nordpol':'Den ena änden av en magnet. Den förkortas N.', 'sydpol':'Den andra änden av en magnet. Den förkortas S.',
        'dra till sig':'Dra något närmare sig.', 'stöta bort':'Skjuta något ifrån sig.' },
      antal:8, spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{ uppgift:'Lina säger: ”Alla metaller fastnar på magneter, och en stor magnet är alltid starkast.” Skriv ett svar till Lina och förklara vad som stämmer. Skriv 3–5 meningar.',
        checklista:['Jag skriver att bara en del metaller fastnar.','Jag ger exempel på en metall som fastnar och en som inte gör det.','Jag svarar på det Lina säger om stora magneter.','Jag har skrivit 3–5 meningar.'],
        exempel:'Bara en del metaller fastnar. Till exempel …',
        modell:{
          1:'Bara en del metaller fastnar på en magnet. Järn fastnar. Koppar fastnar inte. En liten magnet kan vara starkare än en stor.',
          2:'Det stämmer inte att alla metaller fastnar. En magnet drar till sig järn, men inte aluminium. Därför kan en läskburk ligga kvar. En stor magnet är inte heller alltid starkast, för det beror också på vad den är gjord av.',
          3:'Du har delvis rätt, Lina, för en del metaller fastnar. Järn och det mesta av stålet dras till en magnet, men guld, koppar och aluminium gör det inte. Storleken avgör inte heller allt. En liten magnet av ett starkt material kan lyfta mer än en stor. Vill man veta vilken som är starkast får man jämföra dem på samma sätt, till exempel hur många häftstift de lyfter.' } } },
    'fysik-ak4-ljus-och-skugga': {
      titel:'Ljus och skugga',
      forklaring:[
        'Solen och en tänd lampa är [[ljuskällor|ljuskälla]]. De ger eget [[ljus]]. Ljuset går rakt fram i [[ljusstrålar|ljusstråle]].',
        'En [[ogenomskinlig]] sak stoppar ljuset. Bakom saken blir det en [[skugga]], på motsatt sida från ljuskällan. En [[genomskinlig]] sak, som en glasruta, släpper igenom ljuset.',
        'Skuggan på en vägg blir större när saken är närmare lampan. Skuggor på marken blir långa när solen står lågt och korta när den står högt.',
        'Titta aldrig rakt mot solen, inte ens med solglasögon. Det kan skada ögonen. Lys inte heller någon i ögonen.'],
      exempel:{ titel:'Exempel: En fågel i skuggteatern', steg:[
        'En lampa lyser mot en vägg. Maja håller en pappersfågel mellan lampan och väggen.',
        'Ljuset går rakt fram. En del av det stoppas av fågeln.',
        'Bakom fågeln når mindre ljus fram. Där syns en skugga på väggen.',
        'Maja flyttar fågeln närmare lampan. Då stoppar den mer av ljuset, och skuggan blir större.'] },
      ord:{ 'ljus':'Det som gör att vi kan se. Det kommer från en ljuskälla.', 'ljuskälla':'Något som ger eget ljus, till exempel solen.', 'ljusstråle':'En rak linje som visar vilken väg ljuset går.', 'skugga':'En plats dit mindre ljus når, för att något är i vägen.',
        'genomskinlig':'Släpper igenom ljus, så att man ser igenom.', 'ogenomskinlig':'Stoppar ljuset.' },
      antal:8, spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{ uppgift:'En klass gör skuggteater. En drake av papper ska se ut att växa på väggen. Förklara hur skuggan blir till och hur eleverna kan få den att växa. Skriv 3–5 meningar.',
        checklista:['Jag skriver att draken stoppar ljuset.','Jag skriver åt vilket håll draken ska flyttas.','Jag använder ordet ljus eller ljusstrålar.','Jag har skrivit 3–5 meningar.'],
        exempel:'Lampan lyser mot väggen. Draken av papper …',
        modell:{
          1:'Lampan lyser mot väggen. Draken stoppar ljuset, och då blir det en skugga. Eleverna flyttar draken närmare lampan. Då blir skuggan större.',
          2:'Ljuset från lampan går rakt fram. Draken av papper stoppar en del av ljuset, så det blir en skugga på väggen. För att skuggan ska växa flyttar eleverna draken närmare lampan. Då stoppar draken mer av ljuset.',
          3:'Ljusstrålarna går rakt fram från lampan och sprider sig åt olika håll. När draken är i vägen stoppas en del av dem, och bakom den blir det en skugga på väggen. Nära lampan ligger strålarna tätt. Därför stoppar draken en större del av ljuset om den flyttas mot lampan, och skuggan växer. Lampan och väggen ska stå still, så att det bara är draken som ändrar skuggan.' } } },
  } });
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
/* Tabell. Lägg som sista argument. */
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Undersök friktion (fysik-ak4-undersok-friktion) ---------- */
const DRAG = STAPLAR('Kraft för att dra klossen', 'newton (N)', 10, 2, [['gummimatta',9],['filt',6],['kakel',2]]);
const GLED = STAPLAR('Så långt gled klossen', 'cm', 80, 20, [['plastgolv',70],['kork',40],['filt',20]]);
const F1 = [
  V('En klass drar en kloss över en gummimatta och sedan över kakel. De har samma kloss och drar lika sakta. Vad ändrar klassen?', 'Underlaget',
    [['Klossen','Är det samma kloss båda gångerna?'],['Hur fort de drar','Vad står det om hur de drar?']],
    ['Vad är olika de två gångerna?','Gå igenom sakerna i texten: klossen, farten och ytan.'],
    'Klossen och farten är lika. Det är bara underlaget som ändras: först gummimatta, sedan kakel.'),
  V('Diagrammet visar hur stor kraft som behövdes. Var var friktionen störst?', 'På gummimattan',
    [['På filten','Hur många newton är det på filten? Finns det en längre stapel?'],['På kaklet','Är 2 N mycket eller lite jämfört med de andra?']],
    ['På vilket underlag behövdes mest kraft?','Mer kraft för att dra betyder mer friktion. Jämför staplarna.'],
    'På gummimattan behövdes 9 N. Det är mest, så där var friktionen störst.', DRAG),
  V('Friktion kan både hjälpa och störa. När hjälper den?', 'När du går i en trappa',
    [['När du flyttar en stor byrå','Vill du att byrån ska glida eller bromsas?'],['När du öppnar en låda som kärvar','Vill du att lådan ska bromsas?']],
    ['När är det bra att något inte glider?','Tänk på vad som händer om friktionen försvinner i varje exempel.'],
    'I trappan gör friktionen att skorna får fäste. Med byrån och lådan vill man i stället ha mindre friktion.'),
  O('En klass ska göra en undersökning. I vilken ordning passar stegen?',
    ['Dra en slutsats.','Skriv en gissning.','Mät och skriv upp resultatet.','Skriv frågan ni vill ha svar på.'], 'DBCA',
    ['Vad behöver man veta innan man kan gissa?','Gissningen kommer före mätningen. Slutsatsen bygger på resultatet.'],
    'Först kommer frågan, sedan gissningen, sedan mätningen. Sist drar man en slutsats av resultatet.',
    'Vad gissar man om? Och vad behöver man ha för att dra en slutsats?'),
  V('En matta i hallen glider när man går på den. Vad kan man lägga under mattan så att friktionen blir större?', 'Ett nät av gummi',
    [['En slät plastpåse','Glider mattan bättre eller sämre på slät plast?'],['Ett lager blankt papper','Känns blankt papper halt eller strävt?']],
    ['Ska mattan glida mer eller mindre?','Tänk på hur varje sak känns. Vilken får bäst fäste mot golvet?'],
    'Gummi får bra fäste mot golvet. Friktionen blir större, så mattan ligger still.'),
  N('Hur många newton mer behövdes på filten än på kaklet?', 4,
    [[6,'6 N är kraften på filten. Hur mycket mer är det än på kaklet?'],[8,'Då lade du ihop. Hur stor är skillnaden?'],[3,'Då jämförde du gummimattan och filten. Vilka två underlag gäller frågan?']],
    ['Hur stor var kraften på filten, och hur stor var den på kaklet?','Läs av de två staplarna och räkna ut skillnaden.'],
    'På filten behövdes 6 N och på kaklet 2 N. 6 − 2 = 4 newton.', DRAG),
  T('Innan klassen mäter skriver alla vad de tror ska hända. Vad kallas det man skriver då? Ordet börjar på ”g”.', 'gissning', ['en gissning','gissningen','hypotes','en hypotes'],
    [['slutsats','En slutsats skriver man efter mätningen. Vad heter det man skriver före?'],['resultat','Resultatet får man av mätningen. Vad heter det man skriver före?']],
    ['Vet klassen redan svaret, eller tror de något?','Ordet hör ihop med ett verb som betyder att svara fast man inte vet säkert.'],
    'Det kallas en gissning. Man skriver den före mätningen. Den får gärna visa sig vara fel.', 'Det är något man tror, innan man vet. Vilket ord på g passar?'),
  V('Hiba jämför två mattor. Hiba drar en bok över den första mattan. Vad ska Hiba dra över den andra mattan?', 'Samma bok',
    [['En tjockare bok','Om boken är en annan, vet Hiba då om det är mattan som gör skillnad?'],['Något som glider bättre','Vad är det Hiba vill jämföra, mattorna eller sakerna?']],
    ['Vad är det Hiba vill jämföra?','Bara en sak får ändras i ett rättvist test. Här är det mattan.'],
    'Hiba jämför mattorna. Då ska bara mattan ändras. Boken ska vara densamma.'),
  V('En grind går trögt. En vuxen droppar olja i gångjärnen, och grinden går smidigt. Vad gjorde oljan?', 'Den gjorde friktionen mindre',
    [['Den gjorde friktionen större','Går grinden trögare eller smidigare efter oljan?'],['Den gjorde att grinden väger mindre','Ändras vikten av några droppar? Vad händer mellan delarna i gångjärnet?']],
    ['Vad händer när gångjärnets delar glider mot varandra?','Känns olja hal eller sträv?'],
    'Oljan är hal. Då glider gångjärnets delar bättre mot varandra, och friktionen blir mindre.'),
];
const F2 = [
  V('Samma kloss fick glida ner från samma ramp ut på tre golv. Diagrammet visar hur långt den gled. Var var friktionen störst?', 'På filten',
    [['På plastgolvet','Där gled klossen längst. Bromsades den mycket eller lite?'],['På korken','Finns det ett golv där klossen stannade tidigare?']],
    ['Glider klossen långt eller kort när den bromsas mycket?','Här visar staplarna sträckan, inte kraften. Tänk efter vad en kort stapel betyder.'],
    'Klossen gled kortast på filten. Den bromsades alltså mest där, och friktionen var störst.', GLED),
  V('Omar drar en kloss sakta över kakel. Sedan drar Omar samma kloss med snabba ryck över en filt. Varför är testet inte rättvist?', 'Omar drar på olika sätt',
    [['Omar byter underlag','Är det inte underlagen Omar vill jämföra? Vad mer ändras?'],['Omar har samma kloss','Ska klossen vara lika eller olika i ett rättvist test?']],
    ['Vilka två saker ändrar Omar?','Underlaget ska ändras. Vad borde ha varit lika?'],
    'Bara underlaget skulle ändras. Men Omar ändrade också sättet att dra. Då vet man inte vad som gav skillnaden.'),
  V('En klass drog samma kloss över torrt och vått kakel. Vilken slutsats passar till resultatet?', 'Vattnet gjorde friktionen mindre här',
    [['Vatten gör friktionen mindre överallt','Hur många sorters golv har klassen testat? Kan de veta något om alla?'],['Vattnet gjorde klossen tyngre att dra','Behövdes det mer eller mindre kraft på det våta kaklet?']],
    ['Behövdes det mer eller mindre kraft på det våta kaklet?','En slutsats får bara säga det som mätningen visar.'],
    'Kraften gick från 3 N till 1 N, så friktionen blev mindre. Men klassen har bara testat kakel, så de vet inget om andra golv.',
    TABELL('Kraft för att dra klossen', ['Underlag','Kraft (N)'], [['Torrt kakel','3'],['Vått kakel','1']])),
  N('Sara mäter samma sak fyra gånger och får 5 N, 5 N, 9 N och 5 N. Vilket mått borde Sara kontrollera?', 9,
    [[5,'5 N kom flera gånger. Vilket mått skiljer sig från de andra?'],[4,'4 är skillnaden mellan måtten, eller antalet mätningar. Vilket av måtten sticker ut?']],
    ['Vilka mått liknar varandra?','Leta efter det mått som inte passar ihop med de andra.'],
    'Tre mått är 5 N, men ett är 9 N. Det kan ha blivit fel, till exempel ett ryck. Därför är det bra att mäta flera gånger.'),
  V('Noah skjuter en tom blomlåda över ett stengolv. Sedan fylls lådan med jord, och den går mycket trögare. Vad har hänt med friktionen?', 'Den är större, för lådan trycker hårdare',
    [['Den är mindre, för lådan står stadigare','Behövs det mer eller mindre kraft för att skjuta lådan nu?'],['Den är lika stor, för golvet är detsamma','Golvet är lika. Men varför går lådan då trögare?']],
    ['Behövs det mer eller mindre kraft när lådan är full?','Tänk på hur hårt lådan trycker mot golvet när den är tom och när den är full.'],
    'Den fulla lådan trycker hårdare mot golvet. Då blir friktionen större, fast golvet är detsamma.'),
  O('Samma kloss fick glida ner från samma ramp ut på fyra underlag. Ordna underlagen från minst till störst friktion.',
    ['Filt: klossen gled 20 cm','Plastgolv: klossen gled 70 cm','Kork: klossen gled 40 cm','Gummimatta: klossen gled 10 cm'], 'BCAD',
    ['Bromsades klossen mycket eller lite där den gled långt?','Minst friktion är det där klossen gled längst. Börja där.'],
    'Ju längre klossen gled, desto mindre bromsades den. Ordningen är 70, 40, 20 och 10 cm.',
    'Var bromsades klossen minst, där den gled långt eller där den gled kort?'),
  V('En buss bromsar på en isig väg. Den behöver längre sträcka för att stanna än på torr väg. Varför?', 'Friktionen mot vägen är mindre',
    [['Bussen väger mindre på vintern','Ändras bussens vikt av att det är is på vägen?'],['Isen knuffar bussen framåt','Kan is knuffa, eller är det något som bromsar sämre?']],
    ['Vad är det som gör att däcken får fäste?','Jämför isen med en torr väg. Vilken är halast?'],
    'På is är friktionen mellan däck och väg mindre. Då bromsas bussen sämre och behöver längre sträcka.'),
  V('Elias gissade att filten skulle ge mest friktion. Mätningen visade att det var gummimattan. Vad ska Elias skriva i sin slutsats?', 'Att gummimattan gav mest friktion',
    [['Att filten gav mest friktion','Bygger en slutsats på gissningen eller på mätningen?'],['Att mätningen måste vara fel','Måste en mätning vara fel för att gissningen var det?']],
    ['Vad är skillnaden mellan en gissning och en slutsats?','Slutsatsen ska stämma med det klassen har mätt.'],
    'En slutsats bygger på mätningen. Det gör inget att gissningen inte stämde. Elias har lärt sig något nytt.'),
  T('Amira ändrar bara underlaget. Klossen, farten och mätaren är lika hela tiden. Vad kallas ett sådant test? Fyll i: ett ___ test.', 'rättvist', ['rättvis','rättvisa','rättvist test','ett rättvist test'],
    [['orättvist','Vad är det som gör ett test orättvist? Har Amira gjort så?'],['bra','Det finns ett särskilt ord för när bara en sak ändras. Vilket är det?']],
    ['Hur många saker ändrar Amira?','Ordet används också när alla får lika mycket.'],
    'Det är ett rättvist test, för bara en sak ändras. Då vet Amira att det är underlaget som gör skillnaden.', 'Tänk på ordet i förklaringen för ett test där man bara ändrar en sak. Vilket är det?'),
];
const F3 = [
  V('Noah drog två klossar. Noah säger: ”Filt ger mer friktion än kakel.” Varför kan Noah inte vara säker?', 'Både klossen och underlaget ändrades',
    [['Friktion går inte att mäta i newton','Vad visar kraften när man drar klossen i jämn fart?'],['Noah hann bara mäta med två klossar','Hade tre olika klossar gjort testet rättvist?']],
    ['Vad är olika mellan de två raderna i tabellen?','Räkna hur många saker som är ändrade. Hur många får det vara?'],
    'Klossen var olika, och underlaget var olika. Då vet man inte vad som gav skillnaden. Samma kloss skulle ha använts.',
    TABELL('Noahs mätning', ['Kloss','Underlag','Kraft (N)'], [['Stor kloss','filt','8'],['Liten kloss','kakel','2']])),
  V('En kloss har en bred sida och en smal sida. Klassen undrar om det spelar roll vilken sida den glider på. Vilket test ger svar?', 'Samma kloss på båda sidorna, på samma golv',
    [['Två olika klossar på var sin sida, på samma golv','Om klossarna är olika, vad kan skillnaden bero på då?'],['Samma kloss på den breda sidan, på två olika golv','Vad ändras i det testet, sidan eller golvet?']],
    ['Vad är den enda saken som ska ändras?','Frågan handlar om sidan. Klossen och golvet ska alltså vara lika.'],
    'Bara sidan får ändras. Därför ska det vara samma kloss och samma golv.'),
  N('En klass drar likadana böcker i en hög över ett golv. Vilken kraft kan man vänta sig med 4 böcker, om mönstret fortsätter? Svara i newton.', 12,
    [[9,'9 N gäller 3 böcker. Hur mycket ökar kraften för en bok till?'],[10,'Då ökade du med 1. Hur mycket ökar kraften mellan raderna?'],[18,'Då lade du ihop alla tre kraftvärdena. Hur mycket ökar det för varje bok?']],
    ['Hur mycket ökar kraften för varje bok?','Från 3 till 6 till 9. Fortsätt på samma sätt.'],
    'Kraften ökar med 3 N för varje bok. 9 + 3 = 12 newton. Fler böcker trycker hårdare mot golvet, så friktionen blir större.',
    TABELL('Kraft för att dra böckerna', ['Antal böcker','Kraft (N)'], [['1','3'],['2','6'],['3','9']])),
  V('Två par elever har dragit var sin kloss över samma filt och samma kork. Vad kan man säga om resultaten?', 'Båda paren fick mest friktion på filten',
    [['Ett av paren måste ha mätt fel','Kan paren ha haft olika klossar? Är ordningen mellan underlagen lika?'],['Friktionen på en filt är alltid 6 newton','Fick det andra paret också 6 N? Vad kan ha varit olika?']],
    ['Vilket underlag gav högst värde för varje par?','Siffrorna är olika. Men är ordningen lika?'],
    'Par 2 kan ha haft en kloss som vägde mer. Siffrorna blev olika, men båda paren fick högst värde på filten.',
    TABELL('Två pars mätningar', ['Underlag','Par 1','Par 2'], [['Filt','6 N','9 N'],['Kork','4 N','6 N']])),
  V('En klass har dragit samma kloss tre gånger på kork och tre gånger på trä. Vilken slutsats är rimligast?', 'Skillnaden är för liten för att avgöra',
    [['Trä ger mest friktion, försök 3 visar det','Räcker ett enda försök? Vad visade de andra två?'],['Kork ger mest friktion, försök 2 visar det','Räcker ett enda försök? Vad visade de andra två?']],
    ['Hur mycket skiljer det mellan kork och trä i de tre försöken?','Jämför alla tre försöken, inte bara ett.'],
    'Båda underlagen gav 4, 4 och 5 N, i olika ordning. Resultaten är lika, så klassen kan inte säga vilket som bromsar mest.',
    TABELL('Kraft i newton', ['Underlag','Försök 1','Försök 2','Försök 3'], [['Kork','4','5','4'],['Trä','4','4','5']])),
  V('Liam säger: ”Släta ytor ger alltid liten friktion.” Vad visar tabellen?', 'Det beror också på materialet',
    [['Liam har rätt om alla släta ytor','Titta på raden för slätt gummi. Är det liten friktion?'],['Skrovliga ytor ger alltid mest friktion','Vilken rad har högst värde? Är den ytan skrovlig?']],
    ['Vilka ytor är släta, och vilka värden har de?','Jämför de två släta ytorna med varandra.'],
    'Både plasten och gummit är släta, men gummit gav mycket mer friktion. Alltså spelar materialet också roll.',
    TABELL('Samma kloss på tre ytor', ['Yta','Kraft (N)'], [['Slät plast','2'],['Skrovlig plast','3'],['Slätt gummi','9']])),
  O('En klass vill veta om en bräda blir halare när den är våt. De har bara en bräda och en kloss. I vilken ordning ska de göra?',
    ['Dra klossen på den våta brädan och läs av.','Dra klossen på den torra brädan och läs av.','Häll lite vatten på brädan.','Jämför de två värdena.'], 'BCAD',
    ['Kan de mäta på torr bräda efter att vattnet är på?','De behöver två värden innan de kan jämföra.'],
    'De mäter först på den torra brädan. Sedan häller de på vatten, mäter igen och jämför.',
    'Vad måste göras medan brädan fortfarande är torr? Och när kan man jämföra?'),
  V('I en annons står det: ”Vår pulka glider längst! Vi testade vår i en brant backe och andra pulkor i en flack backe.” Varför ska man tvivla?', 'Pulkorna testades i olika backar',
    [['Annonsen jämför två sorters pulkor','Är det inte just pulkorna som ska jämföras? Vad borde ha varit lika?'],['Pulkor har ingen friktion mot snö','Varför stannar en pulka till slut om det inte finns någon friktion?']],
    ['Vad borde ha varit lika i testet?','Räkna vad som är olika: pulkorna och något mer.'],
    'I en brant backe får pulkan högre fart och glider längre. Skillnaden kan bero på backen och inte på pulkorna. Testet är inte rättvist.'),
  V('På en cykel vill man ha stor friktion på vissa ställen och liten på andra. Vad stämmer?', 'Stor i bromsen, liten där hjulet snurrar runt sin axel',
    [['Liten i bromsen, stor där hjulet snurrar runt sin axel','Vad händer när du bromsar om friktionen är liten?'],['Liten både i bromsen och mellan däcket och vägen','Vad händer i en sväng om däcket inte får fäste?']],
    ['Var ska cykeln bromsas, och var ska den snurra fritt?','Tänk på vad som händer om friktionen är liten på varje ställe.'],
    'Bromsen behöver stor friktion för att stoppa hjulet. Runt axeln ska friktionen vara liten, så att hjulet snurrar fritt.'),
];

omrade({ arskurs:'4', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak4-undersok-friktion', spar:1, uppgift:F1[1] },
    { del:'fysik-ak4-undersok-friktion', spar:1, uppgift:F1[7] },
    { del:'fysik-ak4-undersok-friktion', spar:2, uppgift:F2[0] },
    { del:'fysik-ak4-undersok-friktion', spar:2, uppgift:F2[1] },
    { del:'fysik-ak4-undersok-friktion', spar:3, uppgift:F3[4] },
    { del:'fysik-ak4-undersok-friktion', spar:3, uppgift:F3[7] },
  ],
  delar:{
    'fysik-ak4-undersok-friktion': {
      titel:'Undersök friktion',
      forklaring:[
        '[[Friktion]] är en kraft som bromsar när ytor glider mot varandra. Hur stor den blir beror bland annat på [[underlaget|underlag]]. En skrovlig yta bromsar ofta mer än en slät.',
        'Friktionen kan mätas med en [[newtonmätare]]. Man drar en sak sakta i jämn fart och läser av medan den glider. Ju fler newton, desto större friktion.',
        'I ett [[rättvist test]] ändrar man bara en sak. Allt annat ska vara lika. Då vet man vad som gjorde skillnaden.',
        'Man börjar med en [[gissning]]. Sedan mäter man, gärna flera gånger, och skriver upp resultatet direkt. Sist drar man en [[slutsats]]. Försöket gör ni i klassrummet med läraren.'],
      exempel:{ titel:'Exempel: Vilken strumpa halkar minst?', steg:[
        'Maja vill jämföra en slät strumpa med en strumpa som har gummiprickar.',
        'Maja ändrar bara strumpan. Samma kloss ligger i strumpan, golvet är detsamma och Maja drar lika sakta.',
        'Maja gissar att prickarna bromsar mest. Sedan mäter Maja: 3 N för den släta strumpan och 7 N för den med prickar.',
        'Slutsats: strumpan med gummiprickar gav störst friktion på det här golvet. Gissningen stämde.'] },
      ord:{ 'friktion':'En kraft som bromsar när ytor glider mot varandra.', 'underlag':'Ytan som något står eller glider på.', 'newtonmätare':'Ett verktyg som mäter kraft i newton (N).',
        'rättvist test':'Ett test där man bara ändrar en sak och låter allt annat vara lika.', 'gissning':'Det man tror ska hända, innan man testar.', 'slutsats':'Det man kommer fram till av resultatet.' },
      antal:8, spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ uppgift:'En klass vill veta vilket tyg som glider bäst över ett golv: ull, jeanstyg eller siden. Skriv en plan för ett rättvist test. Du ska bara skriva planen, inte göra testet. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad som ska ändras.','Jag skriver minst två saker som ska vara lika.','Jag skriver hur man mäter.','Jag har skrivit 3–5 meningar.'],
        exempel:'Klassen sätter tyget runt en kloss. Det enda som ändras är …',
        modell:{
          1:'Klassen ändrar bara tyget. De har samma kloss och samma golv. De drar klossen med en newtonmätare. Tyget som behöver minst kraft glider bäst.',
          2:'Klassen sätter ett tyg i taget runt en kloss. Det enda som ändras är tyget. Klossen och golvet ska vara lika, och de ska dra lika sakta varje gång. De mäter kraften med en newtonmätare och skriver upp värdet direkt. Tyget som behöver minst kraft glider bäst.',
          3:'Klassen ändrar bara tyget: ull, jeanstyg eller siden. Klossen, golvet och farten ska vara lika, annars vet man inte om skillnaden beror på tyget. De drar klossen med en newtonmätare och läser av medan den glider. Varje tyg testas tre gånger, så att ett misstag syns. Tyget som behöver minst kraft har minst friktion på just det golvet.' } } },
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
