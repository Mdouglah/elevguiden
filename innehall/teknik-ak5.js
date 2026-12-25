/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Teknik åk 5: Tekniska lösningar */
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
/* ---------- Figurer: kugghjul och nätverk ---------- */
const r1 = v => Math.round(v * 10) / 10;
/* Ett kugghjul med rätt antal kuggar. n = kuggar, r = radie, fas = vinkel för en kugg */
const KUGG = (cx, cy, n, r, fas) => { const d = 2 * Math.PI / n, p = []; for (let j = 0; j < n; j++) { const a = fas + j * d; [[-.3, r - 2.5], [-.17, r + 2.5], [.17, r + 2.5], [.3, r - 2.5]].forEach(([f, q]) => p.push(`${r1(cx + q * Math.cos(a + f * d))},${r1(cy + q * Math.sin(a + f * d))}`)); }
  return `<polygon points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="1.8"/>`; };
/* Böjd pil ovanför hjulet: med = medsols, mot = motsols */
const BPIL = (cx, cy, r, sort) => { const R = r + 11, s = sort === 'med' ? 1 : -1, v = [-1, .2], [fran, till] = s > 0 ? v : [v[1], v[0]], P = u => [cx + R * Math.sin(u), cy - R * Math.cos(u)], [sx, sy] = P(fran), [ex, ey] = P(till), tx = s * Math.cos(till), ty = s * Math.sin(till);
  return `<path d="M${r1(sx)},${r1(sy)} A${R},${R} 0 0 ${s > 0 ? 1 : 0} ${r1(ex)},${r1(ey)}" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="${[[ex + tx * 10, ey + ty * 10], [ex - ty * 6, ey + tx * 6], [ex + ty * 6, ey - tx * 6]].map(q => q.map(r1).join(',')).join(' ')}" fill="currentColor"/>`; };
/* HJUL([['A', 16, 'med'], ['B', 24]], text, { k, glapp }): hjul i rad som griper i varandra. Radien är k gånger antalet kuggar. */
const HJUL = (hjul, text, { k = 1.5, glapp = 0 } = {}) => { const R = hjul.map(h => h[1] * k), stor = Math.max(...R), bredd = 2 * R.reduce((a, b) => a + b, 0) + glapp * (hjul.length - 1), cy = stor + 24; let x = 150 - bredd / 2, fas = 0, s = '';
  hjul.forEach(([namn, n, pil], i) => { const r = R[i], cx = x + r; if (i) { const m = hjul[i - 1][1], u = (0 - fas) * m / (2 * Math.PI), v = .5 - u; fas = Math.PI - v * 2 * Math.PI / n; }
    s += KUGG(cx, cy, n, r, fas) + `<text x="${r1(cx)}" y="${cy + 5}" text-anchor="middle">${n}</text><text x="${r1(cx)}" y="${cy + stor + 22}" text-anchor="middle" style="font-weight:700">${namn}</text>` + (pil ? BPIL(cx, cy, r, pil) : ''); x += 2 * r + glapp; });
  return { figure:`<svg viewBox="0 0 300 ${Math.ceil(cy + stor + 30)}" role="img" aria-label="${text}">${s}</svg>` }; };
/* Två hjul med en kedja runt. Kedjan ritas som två raka linjer som nuddar båda hjulen. */
const KEDJA = (() => { const [x1, r, x2, q, cy] = [80, 24, 215, 40, 64], b = Math.acos((r - q) / (x2 - x1)), P = (x, t, s) => [r1(x + t * Math.cos(b)), r1(cy + s * t * Math.sin(b))];
  const L = s => { const [a, c] = P(x1, r, s), [d, e] = P(x2, q, s); return `<line x1="${a}" y1="${c}" x2="${d}" y2="${e}" stroke="currentColor" stroke-width="3" stroke-dasharray="6 2"/>`; };
  return { figure:`<svg viewBox="0 0 300 132" role="img" aria-label="Två kugghjul som inte rör varandra. En kedja går runt båda. A är minst. En pil visar att A snurrar medsols."><circle cx="${x1}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="${x2}" cy="${cy}" r="${q}" fill="none" stroke="currentColor" stroke-width="2.5"/>${L(-1)}${L(1)}${BPIL(x1, cy, r, 'med')}<text x="${x1}" y="${cy + 5}" text-anchor="middle" style="font-weight:700">A</text><text x="${x2}" y="${cy + 5}" text-anchor="middle" style="font-weight:700">B</text><text x="147" y="126" text-anchor="middle">kedja</text></svg>` }; })();
/* Tre lika stora hjul där alla griper i varandra */
const TRE = { figure:`<svg viewBox="0 0 300 172" role="img" aria-label="Tre lika stora kugghjul i en triangel. A är överst, B är nere till vänster och C är nere till höger. Alla tre griper i varandra.">${[[150, 46, 'A'], [112, 111.8, 'B'], [188, 111.8, 'C']].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="38" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-weight:700">${n}</text>`).join('')}<text x="150" y="168" text-anchor="middle">Förenklad bild utan kuggar</text></svg>` };
/* NAT([[namn, 'kabel' | 'wifi', bokstav]], internet, text): enheter till vänster, router i mitten, internet till höger */
const NAT = (enh, inter, text) => { const h = enh.length * 44, ry = h / 2 + 4; const ruta = (x, y, b, t) => `<rect x="${x}" y="${y - 15}" width="${b}" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x + b / 2}" y="${y + 5}" text-anchor="middle">${t}</text>`;
  let s = ruta(150, ry, 58, 'router'); enh.forEach(([n, sort, b], i) => { const y = 24 + i * 44; s += ruta(4, y, 86, n) + `<line x1="90" y1="${y}" x2="150" y2="${r1(ry + (i - (enh.length - 1) / 2) * 9)}" stroke="currentColor" stroke-width="2.5"${sort === 'wifi' ? ' stroke-dasharray="3 5"' : ''}/>` + (b ? `<text x="106" y="${i ? y + (y > ry ? 14 : -8) : y - 6}" text-anchor="middle" style="font-weight:700">${b}</text>` : ''); });
  if (inter) s += ruta(232, ry, 64, 'internet') + `<line x1="208" y1="${ry}" x2="232" y2="${ry}" stroke="currentColor" stroke-width="2.5"/>` + (inter === true ? '' : `<text x="220" y="${ry - 9}" text-anchor="middle" style="font-weight:700">${inter}</text>`);
  const y = h + 22; s += `<line x1="6" y1="${y}" x2="40" y2="${y}" stroke="currentColor" stroke-width="2.5"/><text x="46" y="${y + 5}">kabel</text><line x1="110" y1="${y}" x2="144" y2="${y}" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 5"/><text x="150" y="${y + 5}">wifi</text>`;
  return { figure:`<svg viewBox="0 0 300 ${h + 34}" role="img" aria-label="${text}">${s}</svg>` }; };

/* ---------- Del 1: Kugghjul och utväxling (teknik-ak5-kugghjul) ---------- */
const K1 = [
  V('Kugghjulet A snurrar medsols, åt samma håll som klockans visare. Det griper i hjul B. Hur snurrar B?', 'Motsols',
    [['Medsols','Titta där hjulen möts. Kan B:s kuggar gå uppåt när A:s kuggar trycker dem nedåt?'],['Medsols, men långsammare','Farten kan ändras. Men åt vilket håll trycker A:s kuggar på B?']],
    ['Åt vilket håll rör sig A:s kuggar där de möter B?','Följ en kugg på A med blicken. Den trycker på en kugg i B. Vart måste den kuggen ta vägen?'],
    'A:s kuggar rör sig nedåt där hjulen möts. De trycker B:s kuggar nedåt också. Därför snurrar B motsols, åt andra hållet.',
    HJUL([['A', 16, 'med'], ['B', 24]], 'Två kugghjul som griper i varandra. A till vänster har 16 kuggar. B till höger har 24 kuggar. En pil visar att A snurrar medsols.')),
  N('I en salladsslunga har vevens kugghjul 40 kuggar. Korgens kugghjul har 10 kuggar. Du vrider veven 1 varv. Hur många varv snurrar korgen?', 4,
    [[30,'Du har räknat hur många fler kuggar veven har. Hur många gånger går 10 kuggar in i 40?'],[1,'Hur många kuggar har korgens hjul kvar att möta när det har snurrat ett varv?'],[50,'Ska kuggarna läggas ihop, eller ska du se hur många gånger det lilla hjulet hinner runt?']],
    ['Hur många kuggar passerar när veven går ett varv?','Korgens hjul behöver 10 kuggar för varje varv. Hur långt räcker vevens kuggar?'],
    '40 kuggar passerar. Korgens hjul använder 10 kuggar per varv. 40 / 10 = 4. Korgen snurrar 4 varv.'),
  V('Hjulen A och B griper i varandra. Vilket hjul snurrar flest varv när motorn går?', 'Hjul A',
    [['Hjul B','B har många kuggar. Tar det längre eller kortare tid för B att komma runt ett helt varv?'],['Båda snurrar lika många','Lika många kuggar passerar på båda hjulen. Men hur många kuggar behövs för ett varv på A, och på B?']],
    ['Hur många kuggar måste passera för att varje hjul ska hinna runt?','Tänk på 36 kuggar som passerar. Hur långt har varje hjul kommit då?'],
    'När 36 kuggar har passerat har A snurrat 3 varv och B bara 1 varv. Det lilla hjulet snurrar flest varv.',
    HJUL([['A', 12], ['B', 36]], 'Två kugghjul som griper i varandra. A till vänster har 12 kuggar. B till höger har 36 kuggar.')),
  T('På en handcykel sitter två kugghjul långt från varandra. Runt båda går något som är gjort av många små metallänkar. Vad heter det?', 'kedja', ['en kedja','kedjan','cykelkedja','cykelkedjan','en cykelkedja','rullkedja','drivkedja'],
    [['rem','En rem är slät och ofta av gummi. Vad heter den som är gjord av länkar?'],['länk','En länk är en liten del. Vad heter alla länkar tillsammans?']],
    ['Vad brukar man behöva olja på en cykel?','Ordet har fem bokstäver. Det finns också ett smycke som heter så.'],
    'Det heter kedja. Den för över rörelsen mellan hjul som inte rör varandra.', 'Tänk på en vanlig cykel. Vad går runt kugghjulen vid pedalerna och bakhjulet?'),
  V('Klassen har byggt en modell med en motor. En bit garn har fastnat mellan kugghjulen medan de snurrar. Vad är säkrast?', 'Stänga av motorn och hämta läraren',
    [['Dra ut garnet medan hjulen går sakta','Vad kan hända med fingrarna där två kugghjul möts, även när det går sakta?'],['Hålla fast det största hjulet med handen','Vad händer med handen om motorn fortfarande drar?']],
    ['Vad måste hända innan någon är nära hjulen?','Kuggarna drar in det som kommer mellan dem. Vad får dem att stanna?'],
    'Kugghjul som rör sig kan klämma fingrar. Motorn ska vara avstängd först, och läraren hjälper till med garnet.'),
  V('Omar bygger en skylt som ska snurra sakta. Motorn går fort och har ett kugghjul med 12 kuggar. Vilket kugghjul ska sitta på skylten?', 'Ett med 60 kuggar',
    [['Ett med 12 kuggar','Lika många kuggar på båda. Vad händer då med farten?'],['Ett med 6 kuggar','Hur många varv hinner ett så litet hjul när motorns hjul går ett varv?']],
    ['Vilket hjul behöver mest tid för att komma runt ett varv?','Pröva varje hjul. Hur stor del av ett varv hinner det när motorns 12 kuggar har passerat?'],
    'Ett hjul med många kuggar behöver längre tid för varje varv. Med 60 kuggar går skylten mycket långsammare än motorn.'),
  N('Motorns kugghjul har 8 kuggar. Kugghjulet på en modell av en karusell har 48 kuggar. Hur många varv måste motorns hjul snurra för att karusellen ska snurra 1 varv?', 6,
    [[40,'Du har tagit bort 8 från 48. Hur många gånger får 8 plats i 48?'],[1,'Räcker 8 kuggar för att vrida ett hjul med 48 kuggar hela varvet?'],[56,'Du har lagt ihop kuggarna. Hur många kuggar vrider motorns hjul fram på ett varv?']],
    ['Hur många kuggar vrider motorns hjul fram på ett varv?','Karusellens hjul måste flytta sig 48 kuggar. Räkna med åttans tabell.'],
    'Motorns hjul flyttar fram 8 kuggar per varv. 48 / 8 = 6. Det måste snurra 6 varv.'),
  V('Motorn vrider hjul A, och A snurrar som det ska. Men hjul B står still. Titta på bilden. Varför rör sig inte B?', 'Hjulens kuggar når inte varandra',
    [['B har fler kuggar än A','Ett hjul med fler kuggar kan också snurra. Vad måste kuggarna göra för att trycka på varandra?'],['A snurrar åt fel håll för B','B kan snurra åt båda hållen. Vad finns mellan hjulen i bilden?']],
    ['Hur för A över sin rörelse till B?','Titta på platsen mellan de två hjulen.'],
    'Kugghjul för över rörelsen genom att kuggarna trycker på varandra. Här är det ett mellanrum mellan hjulen, så A trycker inte på B.',
    HJUL([['A', 20, 'med'], ['B', 28]], 'Två kugghjul bredvid varandra. A till vänster har 20 kuggar. B till höger har 28 kuggar. En pil visar att A snurrar medsols. Det är ett mellanrum mellan hjulen.', { glapp:26 })),
  O('Elin kavlar pastadeg i en maskin med vev. Ordna vad som händer, från Elins hand till degen.',
    ['Valsen plattar till degen.','Elin vrider veven, och vevens lilla hjul följer med.','Det stora hjulet vrider valsen.','Det lilla hjulets kuggar trycker runt det stora hjulet.'], 'BDCA',
    ['Var börjar rörelsen?','Leta efter vad som sitter ihop med vad: veven, det lilla hjulet, det stora hjulet, valsen.'],
    'Rörelsen börjar i handen och veven (B). Det lilla hjulet vrider det stora (D). Det stora vrider valsen (C), och valsen plattar degen (A).',
    'Varje del får sin rörelse från delen före. Vad måste röra sig innan valsen kan göra det?'),
];
const K2 = [
  N('Motorns hjul har 14 kuggar och driver en skylts hjul med 56 kuggar. Motorns hjul snurrar 20 varv. Hur många varv snurrar skylten?', 5,
    [[4,'Det är så många varv motorns hjul gör för varje varv på skylten. Hur många gånger får det plats i 20 varv?'],[80,'Då skulle det stora hjulet snurra fortast. Vilket av hjulen snurrar långsammast?'],[20,'Snurrar hjulen lika många varv när de har olika många kuggar?']],
    ['Hur många varv måste motorns hjul göra för att skylten ska snurra ett enda varv?','Räkna 56 / 14 först. Använd sedan svaret och motorns 20 varv.'],
    '56 / 14 = 4. Motorn gör 4 varv för varje varv på skylten. 20 / 4 = 5. Skylten snurrar 5 varv.',
    HJUL([['motorn', 14], ['skylten', 56]], 'Två kugghjul som griper i varandra. Motorns hjul till vänster har 14 kuggar. Skyltens hjul till höger har 56 kuggar.', { k:1.2 })),
  V('Fyra kugghjul sitter i rad. Hjul A snurrar motsols. Vilka av de andra hjulen snurrar också motsols?', 'Bara C',
    [['B och D','B griper direkt i A. Kan två hjul som griper i varandra snurra åt samma håll?'],['B, C och D','Vad händer med riktningen varje gång rörelsen går till nästa hjul?']],
    ['Vad händer med riktningen från ett hjul till grannen?','Skriv riktningen under varje hjul, ett i taget från vänster.'],
    'Riktningen byts för varje hjul: A motsols, B medsols, C motsols och D medsols. Bara C snurrar åt samma håll som A.',
    HJUL([['A', 16, 'mot'], ['B', 22], ['C', 16], ['D', 26]], 'Fyra kugghjul i rad som griper i varandra. Från vänster: A med 16 kuggar, B med 22, C med 16 och D med 26. En pil visar att A snurrar motsols.', { k:1.6 })),
  V('En kedja går runt hjulen A och B. A snurrar medsols. Hur snurrar B?', 'Medsols, för kedjan drar i samma riktning',
    [['Motsols, för hjulen är olika stora','Storleken ändrar farten. Åt vilket håll drar kedjan på ovansidan av hjulen?'],['Motsols, för två hjul byter alltid riktning','Det gäller när kuggarna griper i varandra. Gör de det här?']],
    ['Åt vilket håll rör sig kedjans övre del?','Följ kedjan med blicken: från A:s ovansida till B:s ovansida.'],
    'Kedjans övre del rör sig åt samma håll över båda hjulen. Därför snurrar båda medsols. Hjulen trycker inte direkt på varandra.', KEDJA),
  V('En robot drar en vagn. Motorns kugghjul har 32 kuggar, och robotens drivhjul har ett kugghjul med 32. Sedan byts motorns hjul till ett med 8 kuggar. Vad händer?', 'Roboten går långsammare men drar starkare',
    [['Roboten går fortare och drar starkare','Hur många varv behöver det lilla hjulet nu för att vrida runt det stora? Vad gör det med farten?'],['Roboten går lika fort men drar starkare','Motorn snurrar som förut. Men hur långt vrids drivhjulet för varje varv på motorn?']],
    ['Hur många varv måste motorn göra nu för ett varv på drivhjulet?','Fart och kraft byts mot varandra. Vilken av dem minskar när hjulet snurrar färre varv?'],
    'Nu behöver motorn 4 varv för varje varv på drivhjulet. Farten blir en fjärdedel, men kraften på hjulet blir större.'),
  N('Du ska välja hjul till en modell. Det drivande hjulet har 12 kuggar. Det ska snurra 4 varv för varje varv på det drivna hjulet. Hur många kuggar ska det drivna hjulet ha?', 48,
    [[3,'Då skulle det drivna hjulet vara mindre och snurra fortare. Vilket av hjulen ska gå långsammast?'],[16,'Du har lagt ihop 12 och 4. Hur många kuggar passerar på fyra hela varv?'],[8,'Du har tagit bort 4 från 12. Hur många kuggar passerar på fyra hela varv?']],
    ['Hur många kuggar passerar när det drivande hjulet snurrar 4 varv?','Alla de kuggarna ska räcka till exakt ett varv på det drivna hjulet.'],
    'På 4 varv passerar 4 · 12 = 48 kuggar. Det ska bli ett varv på det drivna hjulet, så det ska ha 48 kuggar.'),
  V('I alla tre paren går det drivande hjulet lika fort. Vilket par ger den långsammaste rörelsen på det drivna hjulet?', 'Par A',
    [['Par B','Räkna drivet delat med drivande. Hur många varv behövs i B, och i de andra?'],['Par C','C har det största hjulet. Men hur stort är hjulet jämfört med det som driver det?']],
    ['Hur många varv måste det drivande hjulet göra för ett varv på det drivna?','Räkna drivet / drivande för varje par och jämför.'],
    'A: 50 / 10 = 5. B: 40 / 20 = 2. C: 75 / 25 = 3. I par A behövs flest varv, så det drivna hjulet går långsammast där.',
    TABELL('Tre par kugghjul', ['Par','Drivande','Drivet'], [['A','10 kuggar','50 kuggar'],['B','20 kuggar','40 kuggar'],['C','25 kuggar','75 kuggar']])),
  V('Två borstar i en skoborstmaskin sitter på var sitt kugghjul. Hjulen griper i varandra, så borstarna snurrar åt olika håll. Nora vill att de ska snurra åt samma håll. Vad ska Nora göra?', 'Sätta ett hjul till mellan dem',
    [['Byta till ett större hjul på den ena borsten','Vad ändras av storleken: farten eller riktningen?'],['Låta motorn snurra åt andra hållet','Då byter båda borstarna riktning. Blir de lika då?']],
    ['Hur många gånger byter rörelsen riktning på vägen från den ena borsten till den andra?','Rita en rad med hjul och skriv riktningen på varje. Hur många hjul behövs?'],
    'Med ett mellanhjul byter rörelsen riktning två gånger. Då snurrar det första och det sista hjulet åt samma håll.'),
  T('Hiba räknar: ”Motorns hjul snurrar 7 varv när det drivna hjulet snurrar 1 varv.” Hiba skriver 7:1. Vad kallas det som Hiba har räknat ut?', 'utväxling', ['utväxlingen','en utväxling','utväxlingsförhållande','utväxlingsförhållandet','utväxlingstal'],
    [['varv','Varv är det Hiba räknar. Vad kallas jämförelsen mellan de två hjulens varv?'],['växel','Du är nära. Vad heter det när man jämför varven på två hjul?'],['växling','Du är nära. Vilken liten förstavelse saknas?']],
    ['Vad heter det när man jämför två kugghjuls varv?','Ordet hör ihop med växel, som på en cykel.'],
    'Det kallas utväxling. 7:1 betyder 7 varv på det drivande hjulet för 1 varv på det drivna.', 'Läs förklaringen till delen igen. Vilket ord används när man jämför hjulens varv?'),
  V('Yusuf säger: ”Det stora hjulet har flest kuggar. Därför snurrar det flest varv.” Vad är fel i tanken?', 'Fler kuggar gör att varje varv tar längre tid',
    [['Antalet kuggar har ingen betydelse för varven','Två hjul med 12 och 48 kuggar griper i varandra. Kommer de runt samtidigt?'],['Hjul som griper i varandra snurrar lika många varv','Lika många kuggar passerar. Men hur många behövs för ett helt varv på varje hjul?']],
    ['Vad måste hända för att ett hjul ska komma runt ett helt varv?','Alla hjulets kuggar måste passera, en i taget. Jämför ett litet och ett stort hjul.'],
    'Alla kuggar måste passera innan ett varv är klart. Ett hjul med många kuggar hinner därför färre varv än ett litet.'),
];
const K3 = [
  N('Hjulen A, B och C sitter i rad. A snurrar 12 varv. Hur många varv snurrar C?', 3,
    [[6,'Så många varv snurrar hjulet i mitten. Hur går det för det sista hjulet?'],[1.5,'Du har räknat med B en gång för mycket. Hur många kuggar passerar från A till C?'],[48,'Då skulle det stora hjulet snurra fortast. Hinner det fler eller färre varv än A?']],
    ['Hur många kuggar passerar när A snurrar 12 varv?','Lika många kuggar passerar på alla tre hjulen. Hur många varv blir det på hjulet med 40?'],
    'A flyttar fram 12 · 10 = 120 kuggar. Lika många passerar B och C. 120 / 40 = 3. C snurrar 3 varv. Hjulet i mitten ändrar inte svaret.',
    HJUL([['A', 10, 'med'], ['B', 20], ['C', 40]], 'Tre kugghjul i rad som griper i varandra. Från vänster: A med 10 kuggar, B med 20 och C med 40. En pil visar att A snurrar medsols.')),
  V('En skylt ska snurra åt samma håll som motorn, men långsammare. Vilken lösning klarar båda kraven?', 'Lösning B',
    [['Lösning A','Farten blir rätt. Men vad händer med riktningen när två hjul griper i varandra?'],['Lösning C','Riktningen blir rätt. Men hur går det med farten när motorn har det största hjulet?']],
    ['Vilka lösningar ger rätt riktning, och vilka ger rätt fart?','Pröva ett krav i taget och stryk det som inte passar.'],
    'I A snurrar skylten åt fel håll. I C går skylten fortare än motorn. I B gör mellanhjulet att riktningen stämmer, och skyltens hjul är störst.',
    TABELL('Tre lösningar', ['Lösning','Motorns hjul','Mellanhjul','Skyltens hjul'], [['A','10 kuggar','inget','40 kuggar'],['B','10 kuggar','20 kuggar','40 kuggar'],['C','40 kuggar','20 kuggar','10 kuggar']])),
  V('Agnes sätter tre kugghjul så att alla griper i varandra. Vad händer när Agnes försöker vrida på A?', 'Hjulen låser sig och går inte att vrida',
    [['Alla tre snurrar åt samma håll','Två hjul som griper i varandra snurrar åt olika håll. Hur många sådana par finns det?'],['B och C snurrar åt samma håll','B och C griper också i varandra. Kan de då snurra åt samma håll?']],
    ['Om A snurrar medsols, åt vilket håll vill A vrida B och C?','B och C får samma riktning av A. Titta sedan på vad som finns mellan B och C.'],
    'A vill vrida både B och C motsols. Men B och C griper i varandra, och då måste de snurra åt olika håll. Båda sakerna går inte samtidigt.', TRE),
  V('En fabrik ska koppla ihop två axlar. De måste alltid hålla exakt samma takt. En slät gummirem är tyst men kan glida lite när det går tungt. Kugghjul låter mer. Vad passar bäst?', 'Kugghjul, för kuggarna håller takten',
    [['Gummirem, för tyst är viktigast här','Vilket krav har fabriken? Klarar remmen det när det går tungt?'],['Kugghjul, för de är tystare än en rem','Valet kan vara rätt. Men stämmer skälet med det som står i texten?']],
    ['Vad måste lösningen klara?','Jämför kravet med det som kan hända med en slät rem. Kontrollera också att skälet stämmer med texten.'],
    'Kravet är exakt samma takt. En slät rem kan glida, men kuggar som griper i varandra kan inte det. Att kugghjulen låter mer är en nackdel som fabriken får ta.'),
  N('Ett drivande hjul har 18 kuggar och snurrar 4 varv. Under tiden snurrar det drivna hjulet 3 varv. Hur många kuggar har det drivna hjulet?', 24,
    [[72,'Så många kuggar passerar sammanlagt. Hur många blir det på vart och ett av de 3 varven?'],[13.5,'Det skulle ge ett mindre hjul. Vilket av hjulen snurrar färst varv, och vad säger det om storleken?'],[17,'Skillnaden i varv är inte skillnaden i kuggar. Hur många kuggar passerar på 4 varv?']],
    ['Hur många kuggar passerar på det drivande hjulets 4 varv?','Lika många kuggar passerar på det drivna hjulet. De ska räcka till 3 varv.'],
    '4 · 18 = 72 kuggar passerar. Det drivna hjulet gör 3 varv på dem. 72 / 3 = 24. Det har 24 kuggar.'),
  V('Leila testar tre motorhjul på en leksaksbil. Bilen ska orka bära 400 gram och vara så snabb som möjligt. Vilket motorhjul väljer Leila?', 'Det med 20 kuggar',
    [['Det med 30 kuggar','Det är snabbast. Men hur mycket orkar bilen bära då?'],['Det med 10 kuggar','Det orkar mest. Men finns det ett snabbare hjul som också orkar 400 gram?']],
    ['Vilka hjul klarar vikten?','Stryk det som inte orkar 400 gram. Jämför sedan tiden för dem som är kvar. Kort tid betyder snabb bil.'],
    'Hjulen med 10 och 20 kuggar orkar 400 gram. Av dem är 20 kuggar snabbast: 6 sekunder. Leila väljer alltså varken det starkaste eller det snabbaste.',
    TABELL('Leilas test (skrivet för övningen)', ['Kuggar','Tid för 2 m','Orkar bära'], [['10','12 s','900 g'],['20','6 s','450 g'],['30','4 s','300 g']])),
  N('Ett hjul har 10 kuggar och ett har 25. De griper i varandra. En kugg på varje hjul är målad röd, och de röda kuggarna möts just nu. Hur många varv ska det lilla hjulet snurra innan de möts nästa gång?', 5,
    [[2.5,'Då har det stora hjulet snurrat ett varv. Men var är den röda kuggen på det lilla hjulet efter ett halvt varv?'],[2,'Så många varv gör det stora hjulet. Hur många varv gör det lilla under samma tid?'],[25,'De möts till slut då också. Men finns det en tidigare gång?']],
    ['Efter hur många kuggar är varje röd kugg tillbaka på sin plats?','Skriv tiotabellen och tjugofemmans tabell. Leta efter det första tal som finns i båda.'],
    'Det lilla hjulets röda kugg är tillbaka efter 10, 20, 30, 40 och 50 kuggar. På det stora är det 25 och 50. Vid 50 möts de. 50 / 10 = 5 varv.'),
  V('Sanna vet två saker: motorns hjul snurrar 60 varv per minut, och det drivna hjulet snurrar medsols. Sanna vill räkna ut hur många varv det drivna hjulet snurrar per minut. Vad mer måste Sanna veta?', 'Hur många kuggar båda hjulen har',
    [['Åt vilket håll motorns hjul snurrar','Riktningen går att räkna ut. Men säger den något om hur fort det går?'],['Hur många kuggar det drivna hjulet har','Räcker det med det ena hjulet? Vad ska talet jämföras med?']],
    ['Vad bestämmer hur många varv det drivna hjulet hinner?','Skriv upp vilka tal du själv skulle behöva för att räkna.'],
    'Varven beror på hur stort det ena hjulet är jämfört med det andra. Därför behövs kuggarna på båda. Riktningen har ingen betydelse för farten.'),
  V('Hjul A snurrar medsols. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 4',
    [['Mening 1','Vad händer med riktningen mellan två hjul som griper i varandra?'],['Mening 2','A har 24 kuggar och B har 12. Hur många varv hinner B på 24 kuggar?'],['Mening 3','Riktningen byts två gånger på vägen från A till C. Var hamnar den då?']],
    ['Vad kan du räkna ut om varje hjul i bilden?','Pröva en mening i taget. Jämför både riktning och antal kuggar.'],
    'A och C har lika många kuggar. Därför snurrar de lika fort, även om ett mindre hjul sitter mellan dem. De andra tre meningarna stämmer.',
    { figure: HJUL([['A', 24, 'med'], ['B', 12], ['C', 24]], 'Tre kugghjul i rad som griper i varandra. Från vänster: A med 24 kuggar, B med 12 och C med 24. En pil visar att A snurrar medsols.', { k:1.7 }).figure + RADER('B snurrar motsols.', 'B snurrar två varv när A snurrar ett.', 'C snurrar medsols.', 'C snurrar hälften så fort som A.').figure }),
];

/* ---------- Del 2: Datorn inuti och nätverket (teknik-ak5-datorn-och-natverket) ---------- */
const D1 = [
  V('En dator får en snabbare processor. Resten av datorn är som förut. Vad blir bättre då?', 'Programmens instruktioner utförs fortare',
    [['Fler filer får plats i datorn','Det beror på hur mycket lagring datorn har. Vad är processorns uppgift?'],['Wifi-signalen når längre bort från routern','Signalen går mellan routern och datorn. Vad är processorns uppgift?']],
    ['Vad gör processorn i en dator?','En del sparar, en del tar emot signaler och en del utför. Vilken är processorn?'],
    'Processorn utför programmens instruktioner. Är den snabbare hinner den med fler instruktioner varje sekund. Lagringen och wifi ändras inte.'),
  V('Bilal skriver ett brev på datorn. Texten syns på skärmen. Bilal har inte sparat än, och programmet sparar inte av sig självt. Var finns texten just nu?', 'I arbetsminnet',
    [['I lagringen','Vad måste Bilal göra för att texten ska hamna där?'],['I molnet','Har texten skickats till en annan plats?']],
    ['Vilken del håller det som datorn använder just nu?','Vad har Bilal inte gjort än? Vilka delar går då att stryka?'],
    'Det som används just nu ligger i arbetsminnet. När Bilal sparar läggs texten också i lagringen. Då finns den kvar när datorn stängs av.'),
  V('Titta på bilden. Vilken sak är kopplad till routern utan sladd?', 'Surfplattan',
    [['Skrivaren','Titta på strecket från skrivaren. Är det helt eller prickat?'],['Datorn','Titta på datorns streck och jämför med förklaringen under bilden. Vad visar det?']],
    ['Vad betyder de två sorternas streck?','Titta längst ner i bilden. Leta sedan upp det streck som betyder wifi.'],
    'Det prickade strecket betyder wifi, alltså en koppling utan sladd. Det går från surfplattan till routern.',
    NAT([['dator', 'kabel'], ['surfplatta', 'wifi'], ['skrivare', 'kabel']], true, 'En router i mitten. En dator och en skrivare är kopplade till routern med hela streck, som betyder kabel. En surfplatta är kopplad med prickat streck, som betyder wifi. Routern är också kopplad till internet.')),
  T('Tre datorer och en skrivare är ihopkopplade, så att de kan skicka information till varandra. Vad kallas en sådan grupp?', 'nätverk', ['ett nätverk','nätverket','datornätverk','ett datornätverk','nät','datornät','lan','lokalt nätverk'],
    [['internet','Internet är många sådana grupper i hela världen. Vad kallas en enda grupp?'],['wifi','Wifi är ett sätt att koppla utan sladd. Vad kallas hela gruppen som är ihopkopplad?'],['router','Routern är en sak som sitter i gruppen. Vad kallas alla tillsammans?']],
    ['Vad kan ihopkopplade trådar kallas, till exempel de som en spindel gör?','Ordet är sammansatt av två delar. Det handlar om många saker som sitter ihop.'],
    'Datorer som är ihopkopplade är ett nätverk. I ett nätverk kan de till exempel dela en skrivare.', 'Tänk på något som består av många trådar som möts. Vilket ord använder man om datorer som sitter ihop så?'),
  V('Ett spel är installerat i en dator. Datorn är avstängd hela natten. På morgonen finns spelet kvar. Var låg det under natten?', 'I lagringen',
    [['I arbetsminnet','Vad händer med arbetsminnet när strömmen är av?'],['I processorn','Processorn utför instruktioner. Är det där saker sparas?']],
    ['Vilken del behåller saker utan ström?','Jämför delarna: en töms när datorn stängs av, och en gör det inte.'],
    'Lagringen behåller program och filer när datorn är avstängd. När spelet startas hämtas det därifrån till arbetsminnet.'),
  V('Ines sparar en berättelse i molnet. Var finns berättelsen då?', 'På datorer på en annan plats',
    [['I luften mellan datorn och routern','Signaler kan gå genom luften. Men kan något sparas där?'],['Bara i arbetsminnet på Ines dator','Vad händer med arbetsminnet när datorn stängs av? Är det ett bra ställe att spara på?']],
    ['Vad behövs för att spara något: en maskin eller bara en signal?','Ordet moln är en bild. Fundera på vad som egentligen tar emot berättelsen.'],
    'Molnet är datorer på en annan plats. Berättelsen skickas dit genom internet och sparas i deras lagring.'),
  O('Maja ska ändra ett ord i en text som redan är sparad. Ordna det som händer.',
    ['Texten hämtas från lagringen till arbetsminnet.','Den ändrade texten läggs i lagringen.','Maja klickar på texten för att öppna den.','Maja byter ut ordet på skärmen.'], 'CADB',
    ['Vad måste hända innan Maja kan se texten?','En text måste vara öppen innan den kan ändras. När är det dags att spara?'],
    'Maja klickar (C). Texten hämtas till arbetsminnet (A). Maja byter ordet (D). Till sist sparas den nya texten i lagringen (B).',
    'Var ligger texten från början? Kan Maja ändra den innan den har hämtats?'),
  V('En dator visar ”God morgon, dags för skolan!” klockan sju varje dag. Den gör det också på söndagar. Varför?', 'Programmet säger varje dag',
    [['Processorn har blandat ihop dagarna','Bestämmer processorn själv, eller följer den något?'],['Arbetsminnet töms inte på helgen','Töms arbetsminnet beroende på dag? Vem har bestämt när texten ska visas?']],
    ['Vem har bestämt när datorn ska visa texten?','Datorn gör bara det som instruktionerna säger. Vad står det troligen i dem?'],
    'Datorn vet inte vad en söndag betyder för skolan. Den som skrev programmet måste lägga till en instruktion om helger.'),
  N('Lagring mäts i gigabyte (GB). En dator har plats för 500 GB. Filer och program tar 320 GB. Hur många GB är lediga?', 180,
    [[820,'Du har lagt ihop talen. Kan det finnas mer ledig plats än hela lagringen?'],[220,'Kontrollera uträkningen. Vad är 500 − 300, och vad ska du sedan ta bort?']],
    ['Ska du lägga ihop eller ta bort?','Ta bort 300 först och sedan 20.'],
    '500 − 320 = 180. Det finns 180 GB ledig lagring.'),
];
const D2 = [
  V('Surfplattan och skrivaren fungerar som vanligt, och surfplattan kan öppna webbsidor. Men datorn når varken skrivaren eller internet. Vilken koppling ska man kontrollera först?', 'Koppling A',
    [['Koppling B','Surfplattan använder den kopplingen. Fungerar surfplattan?'],['Koppling C','Går det att skriva ut från surfplattan? Vad säger det om skrivarens koppling?'],['Koppling D','Surfplattan kan öppna webbsidor. Fungerar vägen till internet då?']],
    ['Vilka kopplingar vet du att de fungerar?','Stryk kopplingarna som surfplattan och skrivaren använder. Vilken är kvar?'],
    'Surfplattan visar att B, C och D fungerar. Bara A, mellan datorn och routern, är kvar. Kanske har en kabel lossnat.',
    NAT([['dator', 'kabel', 'A'], ['surfplatta', 'wifi', 'B'], ['skrivare', 'kabel', 'C']], 'D', 'En router i mitten med fyra kopplingar. A är en kabel till en dator. B är wifi till en surfplatta. C är en kabel till en skrivare. D går från routern till internet.')),
  V('En dator har 8 GB arbetsminne. Programmen i diagrammet är öppna och fyller hela arbetsminnet. Smilla vill starta ett spel som behöver 4 GB. Allt ska få plats i arbetsminnet. Vilket program räcker det att stänga?', 'Filmprogrammet',
    [['Webbläsaren','Hur många GB blir lediga då? Räcker det till spelet?'],['Musikprogrammet','Läs av stapeln. Hur många GB blir lediga?']],
    ['Hur många GB måste bli lediga?','Läs av hur mycket varje program använder. Jämför med spelets 4 GB.'],
    'Spelet behöver 4 GB. Bara filmprogrammet använder så mycket. När det stängs blir 4 GB lediga i arbetsminnet.',
    STAPLAR('Så mycket minne används', 'GB arbetsminne', 5, 1, [['webbläsare', 3], ['film', 4], ['musik', 1]])),
  T('En webbsida ligger på en dator som är igång dygnet runt. Den skickar sidan till alla andra datorer som frågar efter den. Vad kallas en sådan dator?', 'server', ['en server','servern','webbserver','en webbserver','servrar','webserver'],
    [['router','En router kopplar ihop datorer och skickar vidare. Vad kallas datorn som har själva webbsidan?'],['moln','Molnet består av många sådana datorer. Vad heter en av dem?'],['molnet','Molnet består av många sådana datorer. Vad heter en av dem?']],
    ['Vad gör datorn för de andra datorerna?','Ordet är släkt med servera. På en restaurang serverar någon mat till den som beställer.'],
    'En dator som delar ut sidor eller filer till andra kallas server. Ordet kommer från engelskans ”serve”, som betyder att betjäna.', 'Tänk på vad man kallar det när någon kommer med mat till bordet. Vilket ord liknar det?'),
  V('Mobilen visar full wifi-signal. Viktor säger: ”Då måste internet fungera.” Vad är fel i tanken?', 'Signalen visar bara vägen till routern',
    [['Signalen visar hur full lagringen är','Vad har strecken för wifi med lagringen att göra? Vad är det mobilen är kopplad till?'],['Signalen visar hur snabb processorn är','Processorn sitter i mobilen. Vad är det mobilen tar emot signaler från?']],
    ['Vad är mobilen kopplad till när den använder wifi?','Tänk på två sträckor: från mobilen till routern, och från routern vidare ut.'],
    'Wifi är kopplingen mellan mobilen och routern. Internet är nätverken utanför. Vägen dit kan vara bruten, fast signalen till routern är stark.'),
  N('En kamera i ett fågelbord har 64 GB lagring. 40 GB är redan använt. Varje film tar 3 GB. Hur många filmer till får plats?', 8,
    [[24,'Så många GB är lediga. Hur många filmer blir det när varje film tar 3 GB?'],[21,'Du har räknat som om lagringen var tom. Hur mycket är redan använt?'],[21.3,'Du har räknat som om lagringen var tom. Hur mycket är redan använt?'],[72,'Ska varje film göra att fler får plats eller färre?']],
    ['Hur mycket plats finns det kvar?','Räkna först ut de lediga gigabyten. Se sedan hur många treor som får plats.'],
    '64 − 40 = 24 GB är lediga. 24 / 3 = 8. Det får plats 8 filmer till.'),
  V('Linn vill ha många stora program öppna samtidigt. Linn sparar nästan inga filer i datorn. Vilken dator passar bäst?', 'Dator B',
    [['Dator A','Den har mycket av en sak. Är det den sak som används för öppna program?'],['Dator C','Hur mycket plats har den för öppna program jämfört med de andra?']],
    ['Vilken del används när många program är öppna?','Bestäm först vilken kolumn som är viktigast för Linn. Jämför sedan datorerna där.'],
    'Öppna program ligger i arbetsminnet. Dator B har mest. Att den har mindre lagring än A gör inget, för Linn har få filer.',
    TABELL('Tre datorer', ['Dator','Arbetsminne','Lagring'], [['A','8 GB','1 000 GB'],['B','32 GB','250 GB'],['C','4 GB','500 GB']])),
  V('I ett väderprogram står det: ”Om det är mindre än 10 grader, visa en mössa.” Termometern visar exakt 10 grader. Vad gör datorn?', 'Den visar ingen mössa',
    [['Den visar en mössa, för 10 är nästan kallt','Kan datorn tänka ”nästan”? Vad står det exakt i instruktionen?'],['Den visar en mössa, för 10 står i programmet','Vilket ord står före 10? Stämmer det för exakt 10 grader?']],
    ['Är 10 mindre än 10?','Läs instruktionen ord för ord. Datorn gör det som står, inte det man kanske menade.'],
    '10 är inte mindre än 10. Villkoret stämmer inte, så ingen mössa visas. Datorn följer instruktionen exakt.'),
  V('Idris har ett foto som bara finns i molnet. Idris är i en stuga där det inte finns något internet. Kan Idris öppna fotot på sin dator?', 'Nej, datorn når inte fotot',
    [['Ja, för datorn har egen lagring','Lagringen finns. Men ligger just det här fotot där?'],['Ja, om arbetsminnet är stort nog','Arbetsminnet håller det som är öppet. Varifrån ska fotot hämtas?']],
    ['Var finns fotot?','Tänk på vägen från fotot till datorn. Vad behövs för att det ska komma fram?'],
    'Fotot ligger på datorer på en annan plats. Utan internet finns ingen väg dit. Hade Idris också sparat det i sin egen dator hade det gått att öppna.'),
  V('En dator ska alltid stå på samma plats, nära routern. Väggen mellan dem är tjock, så wifi-signalen är svag. Vilken lösning passar bäst?', 'Koppla datorn med kabel till routern',
    [['Byta till en dator med större lagring','Vad är problemet: platsen för filer eller vägen till routern?'],['Stänga av routern när datorn används','Vad gör routern? Når datorn nätverket utan den?']],
    ['Vilken del av systemet fungerar dåligt?','Datorn behöver inte flyttas. Vilket annat sätt finns att koppla den?'],
    'Problemet är signalen genom väggen. En kabel är inte beroende av signalen i luften. Eftersom datorn står still stör inte sladden.'),
];
const D3 = [
  V('Astrid arbetar länge med en berättelse. Den ska gå att öppna utan internet. Den ska också finnas kvar om datorn går sönder. Hur ska Astrid spara?', 'Både i datorns lagring och i molnet',
    [['Bara i molnet, för där går inget sönder','Ett av kraven gäller en plats utan internet. Hur når Astrid molnet då?'],['Bara i datorns lagring, två gånger','Två kopior är en bra tanke. Men vad händer med båda om datorn går sönder?']],
    ['Vilka två krav har Astrid?','Pröva varje sätt mot båda kraven, ett i taget.'],
    'Kopian i datorn går att öppna utan internet. Kopian i molnet finns kvar om datorn går sönder. Tillsammans klarar de båda kraven.'),
  V('Routern i bilden stängs av. Vad går fortfarande att göra?', 'Öppna en fil i dator 1:s egen lagring',
    [['Skriva ut från dator 2 på skrivaren','Följ vägen från dator 2 till skrivaren. Vad måste den gå genom?'],['Skicka en fil från dator 1 till dator 2','Datorerna står kanske bredvid varandra. Men hur är de kopplade?']],
    ['Vilken väg tar varje sak i bilden?','Stryk allt som måste gå genom routern.'],
    'Allt mellan enheterna går genom routern. Men en fil i datorns egen lagring behöver inte gå genom nätverket. Den går att öppna ändå.',
    NAT([['dator 1', 'kabel'], ['dator 2', 'wifi'], ['skrivare', 'wifi']], true, 'En router i mitten. Dator 1 är kopplad till routern med kabel. Dator 2 och en skrivare är kopplade till routern med wifi. Routern är kopplad till internet.')),
  N('Ett nätverk kan hämta 120 megabyte (MB) per minut. Två datorer hämtar samtidigt och delar lika. Den ena hämtar en fil på 480 MB. Hur många minuter tar det?', 8,
    [[4,'Så lång tid hade det tagit om datorn var ensam. Hur mycket får varje dator per minut nu?'],[2,'Datorerna delar på farten. Blir det då mer eller mindre per minut för varje dator?']],
    ['Hur många MB per minut får varje dator?','Dela 120 på de två datorerna först. Se sedan hur många minuter som behövs för 480.'],
    '120 / 2 = 60 MB per minut till varje dator. 480 / 60 = 8. Det tar 8 minuter.'),
  V('Klara gör en liknelse: ”En elev är processorn. Skrivbordet är arbetsminnet. Bokhyllan är lagringen.” En liknelse stämmer aldrig helt. Var stämmer den här sämst?', 'Eleven kan ändra planen, men processorn följer programmet',
    [['Bokhyllan har kvar böckerna på natten, men lagringen töms','Vad händer med lagringen när datorn stängs av?'],['Skrivbordet är litet, men arbetsminnet är alltid störst','Vilket brukar ha mest plats i en dator: arbetsminnet eller lagringen?']],
    ['Vad kan en människa göra som en processor inte kan?','Kontrollera först om det som står om datorn är sant i varje svar.'],
    'En elev kan få en ny idé och göra på ett annat sätt. Processorn utför bara instruktionerna. I resten stämmer liknelsen ganska bra.'),
  V('Theo ser att en film hackar på en dator. Theo testar samma dator på tre sätt. Vilken slutsats passar bäst?', 'Wifi-signalen når dåligt till rum 3',
    [['Datorns processor är för långsam','Det är samma dator i alla test. Hackar filmen i alla?'],['Vägen från routern till internet är bruten','Filmen kommer genom internet. Kunde den visas i något av testen?']],
    ['Vad är lika i testen, och vad är olika?','Jämför de två testen med wifi. Vad är det enda som har ändrats?'],
    'Datorn är densamma, och i rum 1 fungerar både kabel och wifi. Det enda som skiljer det sista testet är rummet. Därför ligger felet troligen i signalen dit.',
    TABELL('Theos test (skrivet för övningen)', ['Test','Koppling','Rum','Filmen'], [['1','kabel','rum 1','bra'],['2','wifi','rum 1','bra'],['3','wifi','rum 3','hackar']])),
  O('Freja öppnar en webbsida om uttrar. Ordna vad som händer.',
    ['Servern skickar sidan tillbaka.','Freja skriver in sidans adress.','Routern skickar frågan ut på internet till en server.','Datorn skickar frågan till routern.','Sidan visas på Frejas skärm.'], 'BDCAE',
    ['Var ligger webbsidan innan Freja har öppnat den?','Följ frågan på vägen ut: från Frejas fingrar till datorn som har sidan. Följ sedan vägen hem.'],
    'Freja skriver adressen (B). Frågan går till routern (D) och ut till servern (C). Servern skickar sidan tillbaka (A), och den visas (E).',
    'Börja med det Freja gör. Kan servern svara innan frågan har kommit fram?'),
  V('En lampa kan bara styras med en app. Appen skickar sin signal genom internet till en server, som sedan tänder lampan. En annan lampa har en vanlig strömbrytare. Vilken nackdel har lampan med app?', 'Den går inte att styra när internet ligger nere',
    [['Den behöver ström, till skillnad från den andra','Vad driver den vanliga lampan? Är det en skillnad mellan dem?'],['Den kan bara styras av den som står bredvid','Signalen går genom internet. Måste man vara nära lampan då?']],
    ['Vilka delar måste fungera för att lampan med app ska tändas?','Räkna upp vägen: app, internet, server, lampa. Jämför med en vanlig strömbrytare.'],
    'Fler delar måste fungera i systemet med app. Bryts en av dem går lampan inte att tända. Fördelen är att man kan styra den på långt håll.'),
  V('Läs om datorn i tabellen. Tre av meningarna under den stämmer. Vilken stämmer inte?', 'Mening 4',
    [['Mening 1','Räkna 512 − 400. Vad blir det?'],['Mening 2','Vad betyder kabel?'],['Mening 3','Vad händer med lagringen när strömmen är av?']],
    ['Vilken del behåller sitt innehåll utan ström?','Pröva en mening i taget. Leta upp rätt rad i tabellen.'],
    'Arbetsminnet töms när datorn stängs av. Bara det som finns i lagringen är kvar.',
    { figure: TABELL('En dator', ['Del','Uppgift'], [['Arbetsminne','16 GB'],['Lagring','512 GB'],['Använd lagring','400 GB'],['Koppling','kabel']]).figure + RADER('Datorn har 112 GB ledig lagring.', 'Datorn är kopplad med sladd.', 'Filerna i lagringen finns kvar när datorn stängs av.', 'Det som är öppet i arbetsminnet finns kvar när datorn stängs av.').figure }),
  V('Datorn säger att lagringen är full. Alva säger: ”Jag stänger alla program, så får jag plats med fler bilder.” Vad är fel i tanken?', 'Stängda program tar lika mycket plats i lagringen',
    [['Stängda program flyttar till molnet av sig själva','Ett program som stängs finns kvar i datorn. Var ligger det?'],['Stängda program fyller arbetsminnet ännu mer','Blir arbetsminnet fullare eller tommare när ett program stängs?']],
    ['Vilken del blir ledigare när man stänger ett program?','Tänk på skillnaden mellan att stänga ett program och att ta bort det.'],
    'När man stänger ett program blir arbetsminnet ledigare. Men programmet ligger kvar i lagringen. För att få plats måste Alva ta bort eller flytta filer.'),
];

omrade({
  arskurs:5, amne:'teknik', omrade:'tekniska-losningar', namn:'Tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak5-kugghjul', spar:1, uppgift:K1[0] },
    { del:'teknik-ak5-datorn-och-natverket', spar:1, uppgift:D1[1] },
    { del:'teknik-ak5-kugghjul', spar:1, uppgift:K1[6] },
    { del:'teknik-ak5-datorn-och-natverket', spar:2, uppgift:D2[0] },
    { del:'teknik-ak5-kugghjul', spar:2, uppgift:K2[1] },
    { del:'teknik-ak5-datorn-och-natverket', spar:2, uppgift:D2[3] },
    { del:'teknik-ak5-kugghjul', spar:3, uppgift:K3[1] },
    { del:'teknik-ak5-datorn-och-natverket', spar:3, uppgift:D3[4] },
  ],
  delar:{
    'teknik-ak5-kugghjul': {
      titel:'Kugghjul och utväxling',
      forklaring:[
        'Ett [[kugghjul]] är ett hjul med tänder. Tänderna kallas [[kuggar|kugg]]. När två kugghjul griper i varandra snurrar de åt olika håll. Det ena snurrar [[medsols]] och det andra [[motsols]].',
        'Hjulet som drar kallas [[drivande]]. Hjulet som blir draget kallas [[drivet]]. Ett litet drivande hjul måste snurra flera [[varv]] för ett enda varv på ett stort hjul.',
        '[[Utväxling]] jämför hjulens varv. Har det drivande hjulet 9 kuggar och det drivna 27 är utväxlingen 3:1. Det drivna hjulet går då långsammare men får större [[kraft]]. Är det drivande hjulet störst blir det tvärtom.',
        'Ett [[mellanhjul]] sitter mellan två andra hjul. En [[kedja]] går runt två hjul som inte rör varandra. Håll aldrig fingrarna nära kugghjul eller kedjor som rör sig.'],
      exempel:{ titel:'Exempel: Glassmaskinen', steg:[
        'Motorn i en glassmaskin har ett kugghjul med 11 kuggar. Skålens kugghjul har 55 kuggar.',
        'Motorns hjul är det drivande. Skålens hjul är det drivna.',
        '55 / 11 = 5. Motorn snurrar 5 varv för varje varv på skålen. Utväxlingen är 5:1.',
        'Skålen går långsamt men med stor kraft. Det behövs när glassen blir tjock.'] },
      ord:{ 'kugghjul':'Ett hjul med tänder som griper i ett annat hjul.', 'kugg':'En tand på ett kugghjul. Flera heter kuggar.', 'medsols':'Åt samma håll som klockans visare.', 'motsols':'Åt andra hållet än klockans visare.', 'drivande':'Det hjul som snurras först och drar det andra.', 'drivet':'Det hjul som dras runt av ett annat hjul.',
        'varv':'När hjulet har snurrat runt en hel gång.', 'utväxling':'Hur många varv det drivande hjulet snurrar för varje varv på det drivna.', 'kraft':'Det som drar eller trycker på något.', 'mellanhjul':'Ett kugghjul som sitter mellan två andra kugghjul.', 'kedja':'Många metallänkar som sitter ihop och går runt två kugghjul.', 'axel':'Stången som ett hjul sitter på.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{ uppgift:'I en maskin sitter två axlar en halv meter från varandra. Rörelsen ska gå från den ena till den andra. Klassen har två förslag: en kedja runt två hjul, eller fyra kugghjul i rad. Jämför förslagen. Skriv 4–7 meningar.',
        checklista:['Jag skriver åt vilket håll det sista hjulet snurrar i båda förslagen.','Jag skriver en fördel eller nackdel med varje förslag.','Jag väljer ett förslag och ger ett skäl.','Jag har skrivit 4–7 meningar.'],
        exempel:'Med en kedja snurrar båda hjulen …',
        modell:{
          1:'Med en kedja snurrar båda hjulen åt samma håll. Med fyra kugghjul snurrar det sista åt andra hållet. Kedjan behöver bara två hjul, men den kan hoppa av. Raden har fler delar som kan gå sönder. Jag väljer kedjan, för den är enklare att bygga.',
          2:'En kedja gör att båda hjulen snurrar åt samma håll. I en rad med fyra kugghjul byter riktningen tre gånger. Då snurrar det sista hjulet åt andra hållet. Kedjan har färre hjul, men den måste vara lagom spänd. Raden sitter stadigt, men den kräver fyra axlar. Jag väljer kedjan, för en halv meter är långt för fyra hjul.',
          3:'De två förslagen ger olika riktning. Med kedjan snurrar båda hjulen åt samma håll. Med fyra hjul i rad snurrar det sista åt andra hållet. Kedjan har bara två hjul, men den kan bli slapp och hoppa av. Raden har fler hjul, och alla måste sitta exakt rätt. Jag väljer kedjan om riktningen inte spelar någon roll. Måste det sista hjulet gå åt andra hållet är raden bättre.' } } },
    'teknik-ak5-datorn-och-natverket': {
      titel:'Datorn inuti och nätverket',
      forklaring:[
        'En dator styrs av [[program]]. Det är instruktioner som människor har skrivit. [[Processorn|processor]] utför instruktionerna mycket snabbt, men den hittar inte på något själv.',
        '[[Arbetsminnet|arbetsminne]] håller det som datorn använder just nu. Det töms när strömmen bryts. [[Lagringen|lagring]] behåller filer och program när datorn är avstängd.',
        'Datorer kan kopplas ihop i ett [[nätverk]] med [[kabel]] eller [[wifi]]. En [[router]] kopplar ihop dem och kopplar nätverket till [[internet]]. Wifi är alltså vägen till routern. Internet är nätverk i hela världen som sitter ihop.',
        '[[Molnet|moln]] är datorer på en annan plats. De kallas [[servrar|server]]. De sparar filer och skickar webbsidor till den som frågar.'],
      exempel:{ titel:'Exempel: Datorn och klossbygget', steg:[
        'Tänk dig någon som bygger en båt av klossar. Byggbeskrivningen är som programmet.',
        'Personen som bygger är som processorn. Den gör ett steg i taget.',
        'Klossarna på bordet är som arbetsminnet. De används just nu, och bordet töms efteråt.',
        'Lådan med alla klossar är som lagringen. Där ligger de kvar till nästa gång.'] },
      ord:{ 'program':'Instruktioner som datorn följer.', 'processor':'Delen som utför programmets instruktioner.', 'arbetsminne':'Delen som håller det datorn använder just nu. Det töms när strömmen bryts.', 'lagring':'Delen som sparar filer och program även när datorn är avstängd.', 'nätverk':'Datorer och andra saker som är ihopkopplade och kan skicka information till varandra.',
        'kabel':'En sladd som för över information.', 'wifi':'En koppling till routern utan sladd.', 'router':'Saken som kopplar ihop ett nätverk och kopplar det till internet.', 'internet':'Många nätverk i hela världen som är ihopkopplade.', 'moln':'Datorer på en annan plats där man kan spara filer genom internet.', 'server':'En dator som delar ut sidor eller filer till andra datorer.', 'gigabyte':'Ett mått på hur mycket som får plats i en dators minne eller lagring. Det skrivs GB. 1 GB är ungefär 1 000 megabyte (MB).' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ uppgift:'Ett bibliotek ska koppla fem datorer till sin router. De kan använda kabel eller wifi. Besökarna vill kunna flytta datorerna mellan borden. Jämför kabel och wifi och välj. Skriv 4–7 meningar.',
        checklista:['Jag skriver en fördel med kabel.','Jag skriver en fördel med wifi.','Jag väljer och ger ett skäl som passar biblioteket.','Jag har skrivit 4–7 meningar.'],
        exempel:'En fördel med kabel är att …',
        modell:{
          1:'En fördel med kabel är att signalen är säker. En fördel med wifi är att man slipper sladdar. Besökarna vill flytta datorerna. Därför väljer jag wifi.',
          2:'Med kabel störs inte kopplingen av väggar och hyllor. Men sladdarna ligger på golvet, och någon kan snubbla. Med wifi går det att bära en dator till ett annat bord. Det vill besökarna kunna göra. Jag väljer därför wifi. Routern bör stå mitt i rummet, så att signalen når alla bord.',
          3:'Kabel ger ofta en jämn och snabb koppling, även när många använder nätet. Nackdelen är att datorn bara kan stå där sladden räcker. Wifi gör det möjligt att flytta runt, men signalen kan bli svag långt från routern. För biblioteket är det viktigast att datorerna går att flytta. Därför väljer jag wifi till de fem datorerna. Innan de bestämmer sig bör de mäta signalen vid varje bord. Är den svag någonstans kan ett bord få kabel.' } } },
  } });
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Teknik åk 5: Arbetsmetoder för utveckling av tekniska lösningar */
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
/* LADA(text): en öppen låda ritad snett uppifrån med längd och höjd, men inget djup */
const LADA = { figure:`<svg viewBox="0 0 300 158" role="img" aria-label="En låda ritad snett framifrån. Längden är märkt 30 cm och höjden är märkt 20 cm. Det finns inga fler mått."><rect x="60" y="50" width="120" height="80" fill="none" stroke="currentColor" stroke-width="2.5"/><polyline points="60,50 96,20 216,20 180,50" fill="none" stroke="currentColor" stroke-width="2.5"/><polyline points="216,20 216,100 180,130" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="120" y="150" text-anchor="middle">30 cm</text><text x="52" y="95" text-anchor="end">20 cm</text></svg>` };
/* HYLLA: 56 cm hög, tre plan på 2 cm och två lika höga fack på 25 cm. 1 cm = 3 enheter. */
const HYLLA = { figure:`<svg viewBox="0 0 300 206" role="img" aria-label="En skiss av en hylla framifrån. Hela höjden är märkt 56 cm. Hyllan har tre vågräta plan: ett överst, ett i mitten och ett nederst. Varje plan är märkt 2 cm tjockt. Mellan planen finns två lika höga fack, märkta med frågetecken.">${[16, 97, 178].map(y => `<rect x="90" y="${y}" width="120" height="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><text x="218" y="${y + 9}">2 cm</text>`).join('')}<line x1="90" y1="16" x2="90" y2="184" stroke="currentColor" stroke-width="2.5"/><line x1="210" y1="16" x2="210" y2="184" stroke="currentColor" stroke-width="2.5"/><text x="150" y="65" text-anchor="middle">?</text><text x="150" y="146" text-anchor="middle">?</text><line x1="74" y1="16" x2="74" y2="184" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="16" x2="80" y2="16" stroke="currentColor" stroke-width="1.5"/><line x1="68" y1="184" x2="80" y2="184" stroke="currentColor" stroke-width="1.5"/><text x="62" y="105" text-anchor="end">56 cm</text></svg>` };
/* PENNFACK: 24 cm långt och 9 cm högt. 1 cm = 8 enheter. */
const PENNFACK = { figure:`<svg viewBox="0 0 300 128" role="img" aria-label="En bild av en låda framifrån. Längden inuti är märkt 24 cm. Höjden är märkt 9 cm."><rect x="60" y="14" width="192" height="72" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="100" x2="252" y2="100" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="94" x2="60" y2="106" stroke="currentColor" stroke-width="1.5"/><line x1="252" y1="94" x2="252" y2="106" stroke="currentColor" stroke-width="1.5"/><text x="156" y="121" text-anchor="middle">24 cm</text><text x="52" y="55" text-anchor="end">9 cm</text></svg>` };

/* ---------- Från idé till modell (teknik-ak5-fran-ide-till-modell) ---------- */
const M1 = [
  V('En klass vill lösa ett problem med sina krukväxter. Vilken av meningarna beskriver problemet, alltså behovet?', 'Växterna torkar när skolan har lov.',
    [['Ett bomullssnöre kan leda vatten till jorden.','Det är ett sätt att lösa något. Vad är det som ska lösas?'],['Efter fem dagar var jorden fortfarande fuktig.','Den meningen berättar om ett resultat. Varför började klassen över huvud taget?']],
    ['Vilken mening berättar vad som är fel?','En av meningarna är en idé och en är ett testresultat. Vilken är kvar?'],
    'Behovet är att växterna torkar. Snöret är en idé, och den fuktiga jorden är ett resultat från ett test.'),
  V('En grupp ska göra en låda till klassens saxar. Kravet ska gå att kontrollera. Vilket krav passar bäst?', 'Lådan ska rymma 12 saxar',
    [['Lådan ska vara riktigt bra','Hur skulle två personer kunna kontrollera det och få samma svar?'],['Lådan ska kännas modern','Tycker alla likadant om vad som är modernt? Vad kan man räkna eller mäta?']],
    ['Vilket av kraven kan man svara ja eller nej på?','Tänk dig att lådan är klar. Vad kan du räkna?'],
    'Man kan räkna saxarna och svara ja eller nej. ”Bra” och ”modern” kan betyda olika saker för olika personer.'),
  O('En grupp gör ett spelbräde för skolgården. Ordna gruppens arbete, från det första till det sista.',
    ['Gruppen ritar ett bräde med kanter och skriver måtten.','Gruppen ser att spelbrickorna blåser bort på rasten.','Gruppen prövar kartongbrädet framför en fläkt.','Gruppen bygger brädet i kartong efter ritningen.'], 'BADC',
    ['Vad gjorde att gruppen ville göra ett nytt bräde?','Vad måste finnas innan man kan bygga efter en ritning, och innan man kan pröva?'],
    'Först finns behovet: brickorna blåser bort (B). Sedan ritar gruppen (A), bygger en modell (D) och testar den (C).',
    'Kan man pröva brädet innan det är byggt? Kan man bygga efter ritningen innan den finns?'),
  N('Bilden visar hur lång en pennlåda är inuti. Den längsta pennan är 18 cm. Hur många cm blir över på längden när pennan ligger i lådan?', 6,
    [[42,'Du har lagt ihop längderna. Vad händer med platsen när pennan läggs i?'],[9,'Det är lådans höjd. Vilket mått visar längden?'],[15,'Du har räknat med höjden. Vilket mått visar längden?']],
    ['Vilket av måtten i bilden visar längden?','Jämför lådans längd med pennans. Hur stor är skillnaden?'],
    'Lådan är 24 cm lång. 24 − 18 = 6. Det blir 6 cm över, så pennan får plats.', PENNFACK),
  T('Aisha har en idé till en fågelholk. Aisha tecknar snabbt av den på papper och skriver några mått bredvid. Vad kallas en sådan snabb teckning?', 'skiss', ['en skiss','skissen','utkast'],
    [['ritning','En ritning är mer noggrann och exakt. Vad kallas den snabba teckningen?'],['modell','En modell bygger man. Vad heter det man ritar snabbt?'],['bild','Det är en bild. Men vad kallas en snabb teckning av en idé?']],
    ['Vad gör man för att visa en idé innan man bygger?','Ordet är kort och har fem bokstäver. Det slutar på två likadana bokstäver.'],
    'Det kallas skiss. Med mått på skissen kan alla i gruppen se hur stort det ska bli.', 'Det är något man ritar snabbt, inte bygger. Vilket ord står i förklaringen till delen?'),
  V('En grupp har testat sin modell av en tidningshållare. Vilket krav klarar modellen inte?', 'Höjden',
    [['Vikten den ska hålla','Jämför raden: vad skulle hållaren klara, och vad klarade den?'],['Att stå själv','Vad står det i kolumnen för testet på den raden?']],
    ['Vad betyder ”högst” i ett krav?','Jämför kolumnerna krav och test, en rad i taget.'],
    'Hållaren får vara högst 30 cm, men modellen är 34 cm. De andra två kraven klarar den.',
    TABELL('Test av hållaren (skrivet för övningen)', ['Vad','Krav','Test'], [['Vikt','håller 2 kg','höll 2 kg'],['Höjd','högst 30 cm','34 cm'],['Stå själv','ja','ja']])),
  V('En grupp har byggt en modell av ett dörrstopp. I testet glider den på golvet när dörren trycker. Vilken ändring passar bäst?', 'Sätta gummi på undersidan',
    [['Måla den i en stark färg','Då syns den bättre. Men vad var det som gick fel i testet?'],['Bygga en exakt likadan till','Vad händer troligen om inget har ändrats?']],
    ['Vad visade testet?','Tänk på vad som finns mellan dörrstoppet och golvet.'],
    'Problemet är att modellen glider. Gummi ger mer friktion, så att den står kvar. En förbättring ska passa det som testet visade.'),
  V('En klass ska göra en träbänk till skolgården. Först bygger de en liten bänk i kartong. Varför gör de det?', 'Det går snabbt att ändra om något är fel',
    [['Kartong håller längre utomhus än trä','Vad händer med kartong i regn? Är den här bänken den färdiga?'],['Då behöver de inte bestämma några krav','Hur vet de annars om bänken är bra? Vad används modellen till?']],
    ['Vad vill klassen veta innan de sågar i dyrt trä?','Jämför hur lång tid det tar att göra om något i kartong och i trä.'],
    'En modell är en enkel version som man lär sig av. Ett fel i kartong tar några minuter att ändra. Bygget gör ni i klassrummet med läraren.'),
  V('Farid ska rita en ny hylla till skolans förråd för idrottssaker. Vem kan bäst berätta vad hyllan måste klara?', 'De som hämtar och lämnar saker där',
    [['De som säljer flest hyllor i staden','De vet mycket om hyllor. Men vet de vad som ska ligga i just det här förrådet?'],['De som tycker om att rita möbler','De kan hjälpa till med skissen. Men vem märker problemen i förrådet?']],
    ['Vem märker vad som är krångligt i förrådet i dag?','Tänk på vem som ska använda hyllan varje vecka.'],
    'De som använder förrådet vet vilka saker som ska få plats och hur högt de når. Det hjälper Farid att skriva bra krav.'),
];
const M2 = [
  V('En skola behöver något att bära sina mätinstrument i. Kraven är: tåla regn, väga högst 300 gram och gå att stänga. Vilken idé klarar alla kraven?', 'Plastburken',
    [['Tygväskan','Den väger lite. Men titta på kolumnen om regn. Klarar den kravet?'],['Plåtlådan','Den tål regn och går att stänga. Hur är det med vikten?'],['Korgen','Hur många av kraven klarar den? Titta på varje kolumn.']],
    ['Vilka idéer faller bort på det första kravet?','Stryk en idé så fort den missar ett krav.'],
    'Tygväskan och korgen tål inte regn. Plåtlådan väger för mycket. Bara plastburken klarar alla tre kraven.',
    TABELL('Fyra idéer', ['Idé','Tål regn','Vikt','Går att stänga'], [['Tygväska','nej','90 g','ja'],['Plåtlåda','ja','800 g','ja'],['Plastburk','ja','150 g','ja'],['Korg','nej','250 g','nej']])),
  V('En grupp bygger en låda runt en fläkt som låter mycket. Efter test 1 gör de väggarna tjockare och luckan mindre på samma gång. I test 2 är det tystare. Vad vet de ändå inte?', 'Vilken av ändringarna som hjälpte',
    [['Om det blev tystare än förut','Vad visade test 2 jämfört med test 1?'],['Hur mycket fläkten lät i test 1','De mätte i test 1. Vad är det som är oklart efter test 2?']],
    ['Hur många saker ändrade de mellan testen?','Tänk dig att bara den ena ändringen gjorde nytta. Hade de kunnat se det?'],
    'De ändrade två saker samtidigt. Då går det inte att veta vilken som gjorde det tystare. Ändra en sak i taget och testa mellan varje.'),
  N('En låda ska rymma 9 brädspel bredvid varandra. Varje spel är 7 cm brett. Det ska också finnas 4 cm luft, så att det går att dra upp ett spel. Hur många cm bred ska lådan vara inuti?', 67,
    [[63,'Så breda är spelen tillsammans. Vilket krav finns kvar?'],[20,'Du har lagt ihop talen. Hur mycket plats tar 9 spel som är 7 cm var?'],[59,'Ska luften ta bort plats eller behövs det mer plats?']],
    ['Hur breda är alla spel tillsammans?','Räkna 9 · 7 och tänk sedan på luften.'],
    '9 · 7 = 63 och 63 + 4 = 67. Lådan ska vara 67 cm bred inuti.'),
  V('En grupp bygger en bricka av kartong. Kravet är att den ska bära minst 5 dl vatten. Gruppen vill bygga vidare på den version som klarar kravet bäst. Vilken väljer de?', 'Version 2',
    [['Version 1','Läs av stapeln. Når den upp till 5 dl?'],['Version 3','Den är nyast och klarar kravet. Finns det en version som bär mer?']],
    ['Vilka staplar når minst till 5?','Jämför längden på de staplar som klarar kravet. Den senaste behöver inte vara bäst.'],
    'Version 2 bar 7 dl och version 3 bar 6 dl. Båda klarar kravet, men version 2 bar mest. Den sista ändringen gjorde alltså brickan svagare.',
    STAPLAR('Så mycket bar brickan', 'dl vatten', 8, 1, [['version 1', 4], ['version 2', 7], ['version 3', 6]])),
  V('Meja har gjort en skiss av en låda. En kompis ska bygga den men saknar ett mått. Vilket?', 'Djupet',
    [['Längden','Titta under lådan. Vad står det där?'],['Höjden','Titta till vänster om lådan. Vad står det där?']],
    ['Vilka tre mått behövs för att bygga en låda?','Kryssa för de mått som står i skissen. Vad är kvar?'],
    'Längden är 30 cm och höjden är 20 cm. Men skissen visar inte djupet, alltså hur långt det är från framsidan till baksidan.', LADA),
  T('Ett teknikarbete börjar ofta med att någon märker ett problem som måste lösas. Vilket annat ord än problem används för det i teknikutveckling?', 'behov', ['ett behov','behovet'],
    [['krav','Kravet säger vad lösningen ska klara. Vad kallas det som gör att man behöver en lösning?'],['idé','Idén är ett förslag på lösning. Vad kommer före den?'],['problem','Det stämmer, men frågan gäller ett annat ord. Vad kallas det som någon behöver få löst?']],
    ['Vad är det som någon saknar eller måste få hjälp med?','Ordet har fem bokstäver och är släkt med ett verb som betyder ”måste ha”.'],
    'Det kallas behov. Behovet är det som ska lösas, och idéerna är olika sätt att lösa det.', 'Tänk på meningen ”Vi måste ha något som …”. Vilket ord passar för det man måste ha?'),
  V('Ett krav på en matlåda är att locket ska gå att öppna med en hand. Vilket test prövar det kravet?', 'Låta fem personer öppna locket med en hand',
    [['Mäta hur brett och hur tjockt locket på lådan är','Måtten är bra att veta. Men visar de om en hand räcker?'],['Vända lådan upp och ner med vatten i','Vad visar det testet: om locket är tätt eller om det går att öppna?']],
    ['Vad handlar kravet om?','Testet ska likna det som händer på riktigt. Vad ska någon göra med locket?'],
    'Testet måste handla om just det krav som ska prövas. Här ska locket öppnas med en hand. Det är bra att flera testar, för händer är olika stora och starka.'),
  V('Nils grupp har byggt en modell som gick sönder i testet. Nils säger: ”Då var allt arbete i onödan.” Vad är fel i tanken?', 'Testet visade vad som behöver ändras',
    [['Modellen klarade nog testet egentligen','Vad hände med modellen? Vad kan gruppen använda det till?'],['Testet kom för tidigt i arbetet','Är det bra eller dåligt att hitta ett fel tidigt?']],
    ['Vad vet gruppen nu som de inte visste före testet?','Titta efter var modellen gick sönder. Vad kan man göra med den kunskapen?'],
    'Ett test som inte går vägen ger kunskap. Gruppen vet nu var modellen är svag och kan förbättra just den delen.'),
  V('En grupp har byggt en modell av en vägvisare i kartong. Den klarar alla test inomhus. Den riktiga vägvisaren ska stå ute hela året. Vad behöver gruppen ändra?', 'Materialet, för kartong blir mjuk av regn',
    [['Skissen, för den ritades före modellen','En skiss ritas alltid före. Vad är skillnaden mellan testet inne och platsen ute?'],['Testet, för ett test inomhus räknas inte','Testet visade något viktigt. Men vad möter vägvisaren ute som inte fanns inne?']],
    ['Vad finns ute som inte fanns i testet?','Tänk på regn, snö och sol. Vilken del av lösningen påverkas?'],
    'En modell får vara av billigt material. Men det färdiga föremålet måste klara platsen där det ska stå. Trä eller metall passar bättre ute.'),
];
const M3 = [
  V('En grupp testar en modell av en bokinlämning till biblioteket. Den klarar alla krav. Men en elev som använder rullstol når inte upp till luckan. Vad bör gruppen göra nu?', 'Gå tillbaka och lägga till ett krav',
    [['Bli klar, för alla krav är uppfyllda','Fungerar lösningen för alla som ska använda den? Vad saknades i kraven?'],['Göra om samma test en gång till','Vad skulle ett nytt likadant test visa? Var i arbetet uppstod problemet?']],
    ['Var i arbetet missades något: i kraven, skissen eller testet?','Modellen gör det som kraven säger. Vad säger kraven inte?'],
    'Kraven sa inget om hur högt luckan fick sitta. Gruppen lägger till ett krav om höjden och ändrar sedan skiss och modell. Så går man ofta tillbaka i arbetet.'),
  N('En grupp ska bygga 3 modeller. Varje modell behöver 35 cm tejp. Alla modeller ska också byggas om en gång, och det tar 15 cm tejp per modell. Hur många cm tejp behövs sammanlagt?', 150,
    [[105,'Så mycket går åt till de första byggena. Vad behövs när modellerna byggs om?'],[120,'Du har räknat med en enda ombyggnad. Hur många modeller ska byggas om?'],[50,'Så mycket behövs till en modell. Hur många ska gruppen bygga?']],
    ['Hur mycket tejp går åt till en modell från början till slut?','Räkna först ihop bygge och ombyggnad för en modell.'],
    '35 + 15 = 50 cm för varje modell. 3 · 50 = 150. Det behövs 150 cm tejp.'),
  V('En grupp testar när en skylt välter framför en fläkt. Vad kan de vara säkra på efter de tre testen?', 'En bredare fot gjorde skylten stadigare',
    [['En tjockare skiva gjorde skylten stadigare','Jämför test 1 och 2. Vad ändrades, och vad hände med resultatet?'],['Båda ändringarna hjälpte lika mycket','Titta på en ändring i taget. Vad hände efter var och en?']],
    ['Vad är det enda som skiljer test 1 från test 2? Och test 2 från test 3?','Skriv en rad om varje ändring och vad den gjorde med vinden som skylten klarade.'],
    'Mellan test 1 och 2 ändrades bara skivan, och resultatet blev detsamma. Mellan test 2 och 3 ändrades bara foten, och då klarade skylten mer vind.',
    TABELL('När välter skylten? (skrivet för övningen)', ['Test','Skiva','Fot','Välter vid'], [['1','tunn','smal','3 m/s'],['2','tjock','smal','3 m/s'],['3','tjock','bred','6 m/s']])),
  V('En grupp har en noggrann skiss med alla mått på en lucka. Vad kan modellen visa som skissen inte visar?', 'Om luckan kärvar när den öppnas',
    [['Hur bred luckan ska vara','Var brukar måtten stå? Behöver man bygga för att se dem?'],['På vilken sida luckan ska sitta','Går det att se i en teckning? Vad kan en teckning aldrig göra?']],
    ['Vad kan en modell göra som en teckning inte kan?','Tänk på sådant som händer när delarna rör sig mot varandra.'],
    'En skiss kan visa mått och placering. Men den rör sig inte. Först när luckan finns på riktigt märker man om den fastnar.'),
  V('Ett företag har mätt hur lång tid det tar att rätta samma fel i en lampa. Vilken slutsats passar bäst?', 'Det lönar sig att leta fel tidigt',
    [['Det är bäst att hoppa över modellen','Vad kostar felet i tid om det hittas först när lampan är färdig?'],['Skisser innehåller fler fel än modeller','Tabellen visar tid. Säger den något om hur många fel det finns?']],
    ['Hur ändras tiden från rad till rad?','Jämför den första och den sista raden. Vad betyder det för när man bör leta?'],
    'Tiden växer för varje steg. Ett fel på skissen kan suddas ut, men en färdig lampa måste kanske göras om. Därför är det klokt att granska och testa tidigt.',
    TABELL('Tid att rätta ett fel (skrivet för övningen)', ['Felet hittas','Tid'], [['på skissen','10 minuter'],['på modellen','2 timmar'],['på färdig lampa','3 veckor']])),
  V('En grupp har tre idéer till en vattentunna för skolans odling. De röstar på den som ser roligast ut. Vilken invändning väger tyngst?', 'Ingen har jämfört idéerna med kraven',
    [['Det ska alltid vara läraren som väljer idén','Vad behövs för ett bra val: en viss person eller ett bra skäl?'],['Tre idéer är för många att välja mellan','Vad är vitsen med att ha flera idéer? Vad ska man jämföra dem med?']],
    ['Vad ska den bästa idén klara?','Tänk dig att den roligaste tunnan läcker. Vad borde gruppen ha tittat på före röstningen?'],
    'Kraven visar vad lösningen måste klara. En rolig idé kan vara bra, men först måste den passa kraven. Efter det kan gruppen gärna rösta.'),
  N('Skissen visar en hylla framifrån. De två facken är lika höga. Hur många cm högt är varje fack?', 25,
    [[28,'Du har delat hela höjden på två. Vad mer finns i höjden, förutom facken?'],[50,'Så höga är båda facken tillsammans. Hur hög är ett av dem?'],[27,'Du har tagit bort ett enda plan. Hur många plan finns i skissen?'],[26,'Du har tagit bort två plan. Hur många plan finns i skissen?']],
    ['Vad består hela höjden av?','Räkna planen i skissen. Ta bort deras tjocklek innan du delar.'],
    'Tre plan på 2 cm tar 6 cm. 56 − 6 = 50 cm är kvar till facken. 50 / 2 = 25. Varje fack är 25 cm högt.', HYLLA),
  V('En grupp testar hur länge en modellbåt håller sig torr inuti. Kravet är minst 20 minuter. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 2',
    [['Mening 1','Vilka staplar når minst till 20? Räkna dem.'],['Mening 3','Vilken stapel är längst?'],['Mening 4','Jämför version 3 med version 2. Vilken stapel är kortast?']],
    ['Vad hände från version 2 till version 3?','Pröva en mening i taget mot staplarna.'],
    'Version 3 höll 15 minuter, men version 2 höll 25. En ändring kan alltså göra en modell sämre. Då är det bra att ha skrivit upp vad man ändrade.',
    { figure: STAPLAR('Så länge var båten torr', 'minuter', 30, 5, [['version 1', 5], ['version 2', 25], ['version 3', 15], ['version 4', 30]]).figure + RADER('Två av versionerna klarar kravet.', 'Varje ny version blev bättre än den före.', 'Version 4 höll längst.', 'Version 3 höll kortare tid än version 2.').figure }),
  V('Två modeller av en stol klarar alla krav. Stol A är ihopskruvad av trä. Stol B är ihoplimmad av trä, plast och metall. Vad talar för stol A?', 'Delarna går att byta och sortera',
    [['Den klarar fler av kraven än B','Vad står det om kraven i texten? Vad är det som skiljer stolarna åt?'],['Den behöver inte testas igen','Hur gick testen för de båda stolarna? Vad betyder det att den är skruvad?']],
    ['Vad händer om ett ben går av på varje stol?','Tänk på hela stolens liv, också på vad som händer när den är utsliten.'],
    'Skruvar går att lossa. Då kan man byta ett trasigt ben, och materialen går att sortera när stolen är utsliten. Limmade material är knepiga att skilja åt.'),
];

omrade({
  arskurs:5, amne:'teknik', omrade:'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn:'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak5-fran-ide-till-modell', spar:1, uppgift:M1[0] },
    { del:'teknik-ak5-fran-ide-till-modell', spar:1, uppgift:M1[5] },
    { del:'teknik-ak5-fran-ide-till-modell', spar:2, uppgift:M2[1] },
    { del:'teknik-ak5-fran-ide-till-modell', spar:2, uppgift:M2[6] },
    { del:'teknik-ak5-fran-ide-till-modell', spar:3, uppgift:M3[2] },
    { del:'teknik-ak5-fran-ide-till-modell', spar:3, uppgift:M3[0] },
  ],
  delar:{
    'teknik-ak5-fran-ide-till-modell': {
      titel:'Från idé till modell',
      forklaring:[
        'Ny teknik börjar ofta med ett [[behov]]. Det är ett problem som behöver lösas. Sedan skriver man [[krav]]. De säger vad lösningen måste klara.',
        'Nästa steg är att hitta på flera [[idéer|idé]] och jämföra dem med kraven. Den valda idén ritas som en [[skiss]] med [[mått]].',
        'Efter skissen bygger man en [[modell]]. Det är en enkel version av lösningen. Modellen får ett [[test]] som visar om den klarar kraven. Bygget gör ni i klassrummet med läraren.',
        'Testet visar vad som kan [[förbättras|förbättra]]. Ändra en sak i taget och testa igen. Då vet man vad som gjorde skillnad. Ibland går man tillbaka till kraven eller skissen.'],
      exempel:{ titel:'Exempel: Kritorna som rullar bort', steg:[
        'Behov: kritorna rullar ner från bordet när någon ritar.',
        'Krav: hållaren ska ha plats för 10 kritor och ligga still på ett bord som lutar lite.',
        'Idé och skiss: en platt bit med tio fåror. Den ritas med mått.',
        'Modell och test: en bit wellpapp med fåror. Två kritor rullar ur när bordet lutar.',
        'Förbättring: djupare fåror. I nästa test ligger alla kritor kvar.'] },
      ord:{ 'behov':'Ett problem som någon behöver få löst.', 'krav':'Det som lösningen måste klara.', 'idé':'En tanke om hur problemet kan lösas.', 'skiss':'En snabb teckning som visar idén.', 'mått':'Hur långt, brett, högt eller djupt något är.', 'modell':'En enkel version av lösningen som man bygger och testar.',
        'test':'Ett prov som visar om modellen klarar kraven.', 'förbättra':'Ändra något så att det blir bättre.', 'version':'Ett av flera försök att göra samma sak. Den andra modellen är version 2.' },
      antal:8, spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{ uppgift:'På en förskolegård blir sandleksakerna blöta och ligger utspridda. Det finns två idéer: en låda med lock eller ett nät som hänger på en krok. Välj en idé och förklara hur du vill arbeta vidare. Skriv 4–7 meningar.',
        checklista:['Jag skriver minst ett krav som går att kontrollera.','Jag väljer en idé och ger ett skäl.','Jag skriver hur en modell kan testas.','Jag har skrivit 4–7 meningar.'],
        exempel:'Ett krav är att … Jag väljer …',
        modell:{
          1:'Ett krav är att 15 leksaker får plats. Ett annat krav är att de är torra. Jag väljer lådan, för den har lock. Vi testar en modell med vatten på locket.',
          2:'Ett krav är att 15 leksaker får plats. Barnen ska också kunna öppna den själva. Jag väljer lådan med lock, för locket stoppar regnet. Nätet släpper igenom vatten. Först ritar vi en skiss med mått. Sedan bygger vi en liten modell och häller vatten på locket. Är det torrt inuti klarar modellen kravet.',
          3:'Leksakerna ska vara torra, 15 stycken ska få plats och barnen ska kunna plocka undan själva. Lådan skyddar mot regn, men locket kan klämma fingrar. Nätet är tryggare för fingrarna, men där blir leksakerna blöta. Jag väljer lådan och lägger till ett krav: locket ska stängas långsamt. Modellen testas både med vatten och med ett lock som släpps. Klarar den inte båda testen ritar vi om locket.' } } },
  } });
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Teknik åk 5: Teknik, människa, samhälle och miljö */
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
/* FRAGA(appens namn, [rader], text): en ruta i en mobil där en app ber om lov */
const FRAGA = (app, rader, text) => ({ figure:`<svg viewBox="0 0 300 ${62 + rader.length * 34}" role="img" aria-label="${text}"><rect x="20" y="4" width="260" height="${54 + rader.length * 34}" rx="14" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="150" y="28" text-anchor="middle" style="font-weight:700">${app}</text>${rader.map((r, i) => `<rect x="40" y="${42 + i * 34}" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><text x="70" y="${56 + i * 34}">${r}</text>`).join('')}</svg>` });
/* MEJL: ett meddelande som låtsas komma från skolan */
const MEJL = { figure:`<svg viewBox="0 0 300 176" role="img" aria-label="Ett mejl. Från: IT-hjälpen. Ämne: Ditt konto stängs! Text: Hej! Ditt skolkonto stängs om 10 minuter. Svara med ditt lösenord, så stoppar vi det. Hälsningar, IT-hjälpen."><rect x="6" y="4" width="288" height="166" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="20" y="28">Från: IT-hjälpen</text><text x="20" y="50" style="font-weight:700">Ämne: Ditt konto stängs!</text><line x1="6" y1="62" x2="294" y2="62" stroke="currentColor" stroke-width="1.5"/><text x="20" y="84">Hej! Ditt skolkonto stängs om</text><text x="20" y="104">10 minuter. Svara med ditt</text><text x="20" y="124">lösenord, så stoppar vi det.</text><text x="20" y="154">Hälsningar, IT-hjälpen</text></svg>` };

/* ---------- Säker och privat på nätet (teknik-ak5-saker-pa-natet) ---------- */
const S1 = [
  V('En personuppgift är information som går att koppla till en levande person. Vilken av de här är en personuppgift?', 'Hannas telefonnummer',
    [['Priset på en ny telefon','Vilken person får du veta något om då?'],['Hur många telefoner som säljs','Gäller det en viss person eller många på en gång?']],
    ['Vilken av dem leder till en viss person?','Pröva varje rad: kan du veta vem det handlar om?'],
    'Numret går att koppla till Hanna. Priset och antalet säger inget om en viss person.'),
  V('En app mäter hur högt ljudet är i klassrummet. Den ber om att få använda tre saker. Vilken behöver appen för att fungera?', 'Mikrofonen',
    [['Platsen','Blir ljudet lägre eller högre av att appen vet var ni är?'],['Kontakterna','I kontakterna finns namn och nummer. Kan man mäta ljud med dem?']],
    ['Vad måste appen kunna göra?','Vilken av sakerna i bilden tar emot ljud?'],
    'Appen måste kunna höra för att mäta ljud. Platsen och kontakterna behövs inte. Till dem går det ofta att säga nej, och appen fungerar ändå.',
    FRAGA('Ljudmätaren vill använda:', ['mikrofonen', 'platsen', 'kontakterna'], 'En ruta i en mobil. Där står: Ljudmätaren vill använda mikrofonen, platsen och kontakterna. Bredvid varje ord finns en tom ruta att kryssa i.')),
  V('Lo har ett kort lösenord: namnet på Los fotbollslag. Vilken ändring gör lösenordet mycket säkrare?', 'Byta till flera ord som inte hör ihop',
    [['Lägga till en etta efter lagets namn','Många gör just så. Hur snabbt kan någon som vet vilket lag Lo är med i gissa det?'],['Skriva lagets namn med stor bokstav','Är det fortfarande samma namn? Vem kan gissa det?']],
    ['Vad kan andra redan veta om Lo?','Tänk på två saker: hur långt lösenordet är och om det hör ihop med Lo.'],
    'Ett långt lösenord av flera ord som inte hör ihop är mycket knepigare att gissa. Lagets namn går att ta reda på, även med en siffra efter.'),
  V('Kian får ett sms med en kod till sitt spelkonto. Sedan skriver någon: ”Hej, jag arbetar på spelet. Skicka koden till mig.” Vad är klokast?', 'Behålla koden och visa en vuxen',
    [['Skicka koden om personen är trevlig','Kan man se på tonen vem som skriver? Vad kan koden öppna?'],['Skicka halva koden för säkerhets skull','Varför vill personen ha koden över huvud taget?']],
    ['Vad används koden till?','Koden är som en nyckel till kontot. Vem ska ha den?'],
    'Koden är till för den som äger kontot. Den som arbetar på ett spel behöver inte be om den. Kian har inte gjort något fel, och en vuxen kan hjälpa till.'),
  T('Rätten att själv få bestämma över sina uppgifter har ett särskilt namn. Det börjar på bokstaven i och har tio bokstäver. Vad heter det?', 'integritet', ['integriteten','personlig integritet','digital integritet'],
    [['internet','Det börjar rätt men är för kort. Vad kallas rätten att bestämma över sina uppgifter?'],['information','Uppgifter är information. Men vad kallas rätten att bestämma över dem?'],['privatliv','Det ligger nära. Vilket ord på i används om rätten till ett privatliv?']],
    ['Vilket ord i förklaringen till delen handlar om att bestämma själv?','Ordet slutar på samma sätt som ordet kvalitet.'],
    'Det kallas integritet. Barn har rätt till det, precis som vuxna.', 'Räkna bokstäverna. Ordet ska börja på i och ha tio. Vilket ord handlar om att bestämma över det som är privat?'),
  V('Tuva får meddelanden som känns obehagliga från ett okänt konto. Vad är bäst att göra?', 'Spara dem och visa en vuxen',
    [['Svara och be den sluta','Det är begripligt att vilja det. Men vad kan hända när den okända får svar?'],['Ta bort dem och inte säga något','Då syns de inte längre. Men hur ska någon kunna hjälpa Tuva?']],
    ['Vem kan hjälpa Tuva, och vad behöver den personen få se?','Tuva ska inte behöva lösa det här ensam. Vad händer om meddelandena försvinner?'],
    'Spara, svara inte och berätta för en vuxen som du litar på. Tuva har inte gjort något fel. Barn och unga kan också ringa Bris på 116 111. Det är gratis, och man behöver inte säga vem man är.'),
  V('Milo vill visa sin solros på nätet men inte avslöja var familjen bor. Vilken bild passar bäst?', 'Solrosen framför en vit vägg',
    [['Solrosen vid husnumret','Vad mer syns i bilden än blomman?'],['Solrosen med gatuskylten bakom','Vad kan någon läsa på skylten?']],
    ['Vad syns i varje bild förutom solrosen?','Titta bakom blomman. Vad skulle en okänd person kunna ta reda på?'],
    'Det som syns bakom kan berätta mer än man tänkt. Husnummer och gatuskyltar visar en plats. En vit vägg gör inte det.'),
  V('En surfplatta visar: ”Det finns en säkerhetsuppdatering.” Varför är det bra att installera den?', 'Den lagar fel som någon kan utnyttja',
    [['Den gör alla lösenord längre','Vem bestämmer hur långt ett lösenord är? Vad är det uppdateringen ändrar?'],['Den tar bort bilder som andra har sparat','Kan surfplattan nå bilder i andras apparater?']],
    ['Vad händer med fel som hittas i ett program?','Tänk på ordet säkerhet. Uppdateringen ändrar själva programmet i surfplattan.'],
    'Program kan ha fel som gör att någon tar sig in. En säkerhetsuppdatering lagar sådana fel. Uppdatera i inställningarna, inte genom en länk i ett meddelande. Fråga en vuxen om du är osäker.'),
  V('Tabellen visar vem som kan se Emres inlägg. Vilken inställning är viktigast att ändra?', 'Den för skolschemat',
    [['Den för teckningen av en val','Vad kan en okänd person få veta om Emre av teckningen?'],['Den för böckerna','Vilka kan se listan i dag? Säger den var Emre är?']],
    ['Vilka inlägg kan alla se?','Vilket av dem berättar var Emre är en viss tid?'],
    'Schemat visar var Emre är och när. Det bör inte synas för alla. En vuxen kan hjälpa till att ändra inställningen eller ta bort inlägget.',
    TABELL('Emres inlägg', ['Inlägg','Vem kan se?'], [['Teckning av en val','alla'],['Skolschema','alla'],['Favoritböcker','bara vänner']])),
];
const S2 = [
  V('Läs Noors tre inlägg. Alla kan se dem. Vad kan en okänd person räkna ut när inläggen läggs ihop?', 'När Noor brukar vara i simhallen',
    [['Vilket lösenord Noor använder','Står det något om konton i inläggen? Vad handlar de om?'],['Var Noors familj bor','Vilken plats nämns i inläggen? Är det ett hem?']],
    ['Vad berättar varje inlägg för sig?','Ett inlägg säger en plats. Vad säger de andra två?'],
    'Inläggen verkar ofarliga ett och ett. Tillsammans visar de plats, veckodag och tid. Därför är det bra att tänka på vad uppgifterna säger ihop.',
    TEXT('Noors inlägg', 'Söndag: I morgon är det simträning igen!', 'Måndag: Bäst med Ekbadets simhall är varmbassängen.', 'Måndag en vecka senare: Klockan fyra som vanligt. Nu kör vi!')),
  V('Någon har kommit åt lösenorden på ett spelforum. Ebba har samma lösenord där och på sitt mejl. Vad bör Ebba göra tillsammans med en vuxen?', 'Byta till olika lösenord på båda ställena',
    [['Byta lösenord bara på spelforumet','Var mer fungerar det lösenord som har kommit ut?'],['Byta till ett nytt lösenord och använda det på båda','Då är det gamla borta. Men vad händer om det nya kommer ut från ett av ställena?']],
    ['Var kan någon logga in med det lösenord som har kommit ut?','Tänk också framåt. Hur kan ett nytt problem på ett ställe stanna där?'],
    'Det gamla lösenordet öppnar båda kontona, så båda måste bytas. Med olika lösenord stannar ett problem på ett enda ställe.'),
  O('Alma har slagit på tvåstegsverifiering. Då räcker det inte med lösenordet. Ordna det som händer när Alma loggar in.',
    ['Sidan ber om en kod och skickar den till mobilen.','Kontot öppnas.','Alma skriver sitt lösenord, och det stämmer.','Alma läser koden i mobilen och skriver in den.'], 'CADB',
    ['Vad är det första en sida brukar fråga efter?','Alma kan inte skriva koden innan den har kommit. När öppnas kontot?'],
    'Först lösenordet (C). Sedan skickas en kod (A), och Alma skriver in den (D). Först då öppnas kontot (B). Den som bara har lösenordet kommer inte in.',
    'Det är två steg: något Alma vet och något Alma får. Vilket kommer först?'),
  V('En elev får mejlet i bilden. Vad visar tydligast att det är en bluff?', 'Det ber om lösenordet',
    [['Det börjar med hej','Brukar vanliga mejl också börja så? Vad vill avsändaren få?'],['Det handlar om ett skolkonto','Skolan kan skriva om skolkonton på riktigt. Vad är det som en riktig IT-hjälp inte behöver?']],
    ['Vad vill avsändaren att eleven ska göra?','Titta på meningen som börjar med ”Svara”. Skulle den som sköter kontona behöva fråga efter det?'],
    'En riktig IT-hjälp ber inte om lösenord. Brådskan, 10 minuter, är ett tecken till. Sådana mejl kallas nätfiske. Svara inte, utan visa mejlet för en lärare.', MEJL),
  T('En app frågar: ”Får jag använda kameran?” Om man säger ja får appen ett lov. Vad kallas ett sådant lov för en app?', 'behörighet', ['en behörighet','behörigheten','behörigheter','appbehörighet','tillstånd','ett tillstånd','åtkomst','tillåtelse'],
    [['inställning','Lovet går att ändra bland inställningarna. Men vad kallas själva lovet?'],['cookie','En cookie är en liten fil från en webbsida. Vad kallas lovet att använda kameran?'],['kaka','En kaka är en liten fil från en webbsida. Vad kallas lovet att använda kameran?']],
    ['Vad har en person som får gå in där andra inte får?','Ordet börjar på be-. En lärare som får undervisa måste också ha det.'],
    'Det kallas behörighet. Man kan ofta säga nej, eller ändra sig senare i inställningarna.', 'Tänk på ordet man använder när någon har rätt att göra något. Vilket ord finns i ordlistan till delen?'),
  V('Sixten har läst sin mejl på en dator i biblioteket och ska gå hem. Vad är viktigast att göra först?', 'Logga ut från mejlen',
    [['Stänga av skärmen','Skärmen blir svart. Men vad möter den som sätter på den igen?'],['Stänga fönstret med mejlen','Fönstret är borta. Men är kontot stängt om nästa person öppnar samma sida?']],
    ['Vem använder datorn efter Sixten?','Vad behöver hända för att nästa person inte ska komma in i kontot?'],
    'Så länge Sixten är inloggad kan nästa person öppna mejlen. När Sixten loggar ut krävs lösenordet igen.'),
  V('En bussapp visar närmaste hållplats. Den frågar när den får veta var mobilen är. Vilket val skyddar mest men låter appen fungera?', 'Bara när appen används',
    [['Alltid','Behöver appen veta var mobilen är mitt i natten?'],['Aldrig','Det skyddar bra. Men kan appen då hitta närmaste hållplats?']],
    ['När behöver appen veta platsen?','Pröva varje val mot två frågor: fungerar appen, och vet den mer än den behöver?'],
    'Appen behöver platsen just när man letar efter en hållplats. Resten av tiden behöver den inte veta var mobilen är.',
    FRAGA('När får bussappen se platsen?', ['alltid', 'bara när appen används', 'aldrig'], 'En ruta i en mobil. Där står: När får bussappen se platsen? Det finns tre val: alltid, bara när appen används och aldrig.')),
  V('Ett innebandylag vill bjuda in publik på en sida som alla kan se. Vilken text ger rätt upplysningar utan att lämna ut spelarnas uppgifter?', '”Vårt lag spelar i Björkhallen på lördag. Välkomna!”',
    [['”Kom på lördag! Ring Rania i målet om du undrar något. Numret står här.”','Vad får alla veta om Rania då? Kan publiken få svar på ett annat sätt?'],['”Se Rania Haddad, 11 år, spela i Björkhallen på lördag!”','Vad behöver publiken veta för att hitta till matchen? Behövs resten?']],
    ['Vad behöver publiken veta?','Stryk sådant som handlar om en viss spelare. Finns tid och plats kvar?'],
    'Publiken behöver veta när och var matchen spelas. Namn, ålder och nummer behövs inte. Då är det bättre att låta bli.'),
  V('Vera säger: ”Ett foto är ingen personuppgift om det inte står något namn.” Vad är fel i tanken?', 'Personen kan kännas igen ändå',
    [['Alla foton har ett namn gömt i bilden','Måste det finnas ett namn för att någon ska veta vem det är?'],['Bara nya foton räknas','Går det att se vem det är på ett foto från förra året?']],
    ['Hur vet du vem en klasskamrat är på ett foto?','Tänk på vad en personuppgift är: något som går att koppla till en viss person.'],
    'Ett ansikte går att koppla till en person, även utan namn. Därför kan foton vara personuppgifter. Det gäller också inspelade röster.'),
];
const S3 = [
  V('En klass ska välja en ritapp. Teckningarna måste gå att spara. Klassen vill lämna ut så få uppgifter som möjligt. Vilken app passar bäst?', 'App C',
    [['App A','Den sparar teckningarna. Men hur många uppgifter vill den ha jämfört med de andra?'],['App B','Den vill inte veta något. Men klarar den det klassen behöver?']],
    ['Vilka appar klarar klassens krav att spara?','Stryk först dem som inte klarar kravet. Jämför sedan uppgifterna.'],
    'App B sparar inte. App A vill ha både namn och plats. App C vill bara ha ett smeknamn och klarar ändå kravet.',
    TABELL('Tre ritappar', ['App','Vill veta','Sparar'], [['A','namn, plats','ja'],['B','inget','nej'],['C','smeknamn','ja']])),
  V('Otto blev lurad att skicka en kod och har förlorat sitt konto. Otto berättar det för några i klassen. Vilket svar hjälper Otto mest?', '”Den som lurade dig har ansvaret. Vi går till en vuxen.”',
    [['”Vi skriver till personen och kräver tillbaka ditt konto.”','Det är snällt att vilja hjälpa. Men vad kan hända när personen får svar?'],['”Vi skaffar ett nytt konto åt dig, så är allting löst.”','Då kan Otto spela igen. Men vem har fortfarande det gamla kontot?']],
    ['Vem kan hjälpa till att få tillbaka ett konto?','Pröva varje svar: får Otto hjälp, och slipper Otto ha mer kontakt med personen?'],
    'Den som lurar någon har ansvaret, inte den som blir lurad. Det kan hända vem som helst, även vuxna. En vuxen kan hjälpa Otto att försöka få tillbaka kontot.'),
  V('Jämför två konton. Konto 1 har ett kort lösenord som används på fem ställen. Konto 2 har ett långt lösenord som bara används där, och en kod i mobilen. Vilken risk finns ändå kvar för konto 2?', 'Någon kan lura ägaren att lämna ut koden',
    [['Lösenordet är snabbt att gissa','Vad står det om längden på lösenordet till konto 2?'],['Lösenordet öppnar också andra konton','På hur många ställen används lösenordet till konto 2?']],
    ['Vilka risker har konto 2 redan skydd mot?','Stryk de risker som längden, det enda stället och koden stoppar. Vad kan tekniken inte stoppa?'],
    'Konto 2 är mycket säkrare. Men ingen teknik hjälper om man själv lämnar ut lösenord och kod. Därför ger man aldrig en kod till någon som ber om den.'),
  V('Karim ska åka buss till sin farbror. För att känna sig trygg delar Karim sin plats med en grupp på 30 personer. Hur kan Karim behålla nyttan men minska risken?', 'Dela med en vuxen under resan',
    [['Dela med gruppen, men be alla hålla det hemligt','Hur många vet ändå var Karim är? Kan Karim vara säker på att ingen berättar?'],['Dela med gruppen, men bara en gång i timmen','Hur många kan fortfarande se var Karim är?']],
    ['Vad är nyttan med att dela platsen, och vem behövs för den?','Tänk på två saker: hur många som ser och hur länge.'],
    'Nyttan är att någon vet var Karim är. Det räcker med en vuxen som Karim litar på, och bara under resan. Då får färre personer veta mer än de behöver.'),
  V('Samir får ett meddelande från ett okänt nummer: ”Hej, det är Juni! Jag har nytt nummer. Skicka koden som du strax får.” Hur kan Samir säkrast ta reda på om det är Juni?', 'Ringa det nummer till Juni som Samir redan har',
    [['Skriva tillbaka och fråga om det verkligen är Juni','Vem svarar på den frågan? Kan man lita på svaret?'],['Titta om kontot har en bild på Juni','Kan någon annan ha sparat och använt en bild på Juni?']],
    ['Vilket sätt går inte genom den okända avsändaren?','Tänk på vem som styr svaret i varje fall.'],
    'En bedragare kan både svara ja och använda Junis bild. Samir behöver fråga på en annan väg, som Samir vet är Junis. Koden ska inte skickas till någon.'),
  N('En klubb samlar in 6 uppgifter om varje barn. Klubben behöver bara 2 av dem. Det finns 40 barn i klubben. Hur många uppgifter slipper klubben spara om den bara samlar in det som behövs?', 160,
    [[80,'Så många uppgifter behöver klubben. Hur många behövs inte?'],[240,'Så många samlar klubben in i dag. Hur många av dem behövs inte?'],[4,'Det gäller ett enda barn. Hur blir det för alla?']],
    ['Hur många uppgifter om varje barn är onödiga?','Räkna först för ett barn och sedan för alla 40.'],
    '6 − 2 = 4 onödiga uppgifter per barn. 4 · 40 = 160. Uppgifter som inte finns kan inte heller komma ut.'),
  V('Ett test på nätet lovar att svara på ”Vilket djur är du?”. Det frågar efter favoritfärg, födelsedag och namnet på din första skola. Vilken tanke är klokast?', 'Testet kan samla uppgifter som det inte behöver',
    [['Testet är säkert, eftersom det bara är på skoj','Kan något vara roligt och ändå samla in uppgifter?'],['Testet måste fråga så för att resultatet ska stämma','Hur hjälper en födelsedag testet att välja mellan en räv och en uggla?']],
    ['Vad behöver testet egentligen veta?','Gå igenom frågorna en i taget. Vilka av dem går att koppla till en viss person?'],
    'En födelsedag och ett skolnamn behövs inte för att välja ett djur. Men de säger något om en verklig person. Man kan låta bli att svara eller fråga en vuxen.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 2',
    [['Mening 1','Vad är en säkerhetsuppdatering till för?'],['Mening 3','Kan man känna igen en person på rösten?'],['Mening 4','Tänk på en ficklampsapp som vill se kontakterna. Kan den lysa ändå?']],
    ['Vad är det ett lösenord ska stoppa?','Pröva en mening i taget. Leta efter ett exempel som visar att den inte stämmer.'],
    'Ett långt lösenord är bra, men det skyddar inte om man berättar det för någon. De andra tre meningarna stämmer.',
    RADER('En uppdatering kan laga fel som gör en app osäker.', 'Ett långt lösenord skyddar, även om en kompis får veta det.', 'En inspelad röst kan vara en personuppgift.', 'En app kan ofta fungera fast man säger nej till något den ber om.')),
  V('Rosa har filmat när Ture sjunger. Filmen ligger ute, och nu vill Ture att den tas bort. Rosa vill ha kvar den. Vilket argument bygger på integritet?', '”Ture syns i filmen och bör få bestämma.”',
    [['”Rosa kan göra en ny film som är bättre.”','Då kanske filmen blir bättre. Men handlar det om vem som bestämmer över uppgifterna?'],['”Filmen har redan visats för många i klassen.”','Vad säger det om vad Ture vill nu?']],
    ['Vad handlar integritet om?','Leta efter det argument som handlar om vem uppgifterna gäller.'],
    'Integritet handlar om att få bestämma över sina egna uppgifter. Bild och röst hör till dem. Vill Rosa inte ta bort filmen kan Ture be en vuxen om hjälp.'),
];

omrade({
  arskurs:5, amne:'teknik', omrade:'teknik-manniska-samhalle-och-miljo', namn:'Teknik, människa, samhälle och miljö',
  vadKanDu:[
    { del:'teknik-ak5-saker-pa-natet', spar:1, uppgift:S1[0] },
    { del:'teknik-ak5-saker-pa-natet', spar:1, uppgift:S1[2] },
    { del:'teknik-ak5-saker-pa-natet', spar:2, uppgift:S2[3] },
    { del:'teknik-ak5-saker-pa-natet', spar:2, uppgift:S2[6] },
    { del:'teknik-ak5-saker-pa-natet', spar:3, uppgift:S3[4] },
    { del:'teknik-ak5-saker-pa-natet', spar:3, uppgift:S3[0] },
  ],
  delar:{
    'teknik-ak5-saker-pa-natet': {
      titel:'Säker och privat på nätet',
      forklaring:[
        'En [[personuppgift]] går att koppla till en levande person. Namn, adress och foton är exempel. [[Integritet]] handlar om rätten att själv bestämma över sina uppgifter. Det du delar kan andra spara och skicka vidare.',
        'Ett bra [[lösenord]] är långt, går inte att gissa och används på ett enda ställe. Med [[tvåstegsverifiering]] behövs också en kod. Den skriver du bara in själv när du loggar in. Ge aldrig lösenord eller koder till någon som ber om dem i ett meddelande eller ett samtal.',
        'Appar ber om [[behörighet]], till exempel till kameran eller platsen. Säg nej till det appen inte behöver. En [[uppdatering]] kan laga fel som gör en app osäker.',
        'Ibland låtsas någon vara en annan för att få uppgifter. Det kallas [[nätfiske]]. Den som lurar någon har ansvaret, inte den som blir lurad. Känns något obehagligt: spara, svara inte och berätta för en vuxen. Bris har telefon 116 111.'],
      exempel:{ titel:'Exempel: Meddelanden i ett spel', steg:[
        'Zoran börjar med ett nytt spel. Inställningen säger att alla får skicka meddelanden till Zoran.',
        'Zoran frågar sig: Vem behöver kunna skriva till mig?',
        'Zoran vill bara spela med två kusiner. Då behöver inte alla kunna skriva.',
        'Zoran och en vuxen ändrar till ”bara vänner”. Spelet är lika roligt, och färre okända kan höra av sig.'] },
      ord:{ 'personuppgift':'Information som går att koppla till en levande person.', 'integritet':'Rätten att själv bestämma över sina uppgifter och vem som får se dem.', 'lösenord':'Hemliga ord eller tecken som skyddar ett konto.', 'tvåstegsverifiering':'När man behöver både lösenord och en kod till för att logga in.', 'behörighet':'Ett lov för en app att använda något, till exempel kameran.',
        'uppdatering':'En ny version av ett program. Den kan laga fel.', 'nätfiske':'När någon låtsas vara en annan för att lura till sig lösenord, koder eller uppgifter.', 'inställning':'Ett val i en app, till exempel vem som får se det du delar.', 'konto':'Din egen plats i en app eller på en sida. Du loggar in för att komma dit.' },
      antal:8, spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{ uppgift:'Ravi ska skaffa ett konto i en app för boktips. Appen vill ha smeknamn, riktigt namn, adress och mikrofon. Appen visar boktips i text. Ge Ravi råd om vad appen behöver och inte behöver, och förklara varför. Skriv 4–7 meningar.',
        checklista:['Jag skriver något som appen behöver och varför.','Jag skriver något som appen inte behöver och varför.','Jag ger ett råd till, till exempel om lösenord eller om att fråga en vuxen.','Jag har skrivit 4–7 meningar.'],
        exempel:'Ravi kan lämna … Men appen behöver inte …',
        modell:{
          1:'Ravi kan skriva ett smeknamn. Då vet de andra vem som ger tipsen. Appen behöver inte adressen, för den skickar inget hem. Ravi kan fråga en vuxen innan kontot skapas.',
          2:'Ett smeknamn räcker för att andra ska se vem som skrev tipset. Det riktiga namnet behövs inte. Adressen visar var Ravi bor, och appen skickar inga böcker. Mikrofonen behövs inte heller, för tipsen är i text. Ravi bör välja ett långt lösenord som inte används någon annanstans. En vuxen kan hjälpa till att skapa kontot.',
          3:'Först kan Ravi fråga sig vad appen ska göra: visa boktips i text. Till det räcker ett smeknamn som inte avslöjar vem Ravi är. Riktigt namn och adress går att koppla till Ravi, och de gör inte tipsen bättre. Mikrofonen kan Ravi säga nej till, eftersom ingen ska prata i appen. Går det inte att skapa kontot utan adress är det klokt att välja en annan app. Ravi bör också titta på vem som kan se tipsen. Är något oklart kan Ravi och en vuxen läsa inställningarna tillsammans.' } } },
  } });
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
