/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 5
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
/* Tabell. Lägg som sista argument. */
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* ---------- Figurer: kretsar, partiklar, jordklot ---------- */
const LINJE = (p, w = 2.5) => `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
const PRICK = (x, y, r = 3.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const LAMPA = (x, y, r = 13) => { const d = r * Math.SQRT1_2; return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.5"/>${LINJE([[x - d, y - d], [x + d, y + d]], 1.5)}${LINJE([[x - d, y + d], [x + d, y - d]], 1.5)}`; };
/* Batteri med mitten i (cx, y) och halva bredden b. Minus till vänster, plus till höger. Kontakterna sitter i cx − b − 5 och cx + b + 5. */
const BATTERI = (cx, y, b = 24) => `<rect x="${cx - b}" y="${y - 12}" width="${2 * b}" height="24" fill="none" stroke="currentColor" stroke-width="2.5"/>${LINJE([[cx - b - 5, y], [cx - b, y]], 5)}${LINJE([[cx + b, y], [cx + b + 5, y]], 5)}<text x="${cx - b + 10}" y="${y + 6}" text-anchor="middle" style="font-size:18px;font-weight:700">−</text><text x="${cx + b - 10}" y="${y + 6}" text-anchor="middle" style="font-size:18px;font-weight:700">+</text>`;
/* En sladd på sidan x mellan y1 och y2: hel, glapp, på (stängd brytare) eller av (öppen brytare) */
const SIDA = (x, y1, y2, sort) => { const m = (y1 + y2) / 2; return sort === 'hel' ? LINJE([[x, y1], [x, y2]]) : LINJE([[x, y1], [x, m - 13]]) + LINJE([[x, m + 13], [x, y2]]) + (sort === 'glapp' ? '' : PRICK(x, m - 13) + PRICK(x, m + 13) + (sort === 'på' ? LINJE([[x, m - 13], [x, m + 13]], 4) : LINJE([[x, m + 13], [x - 19, m - 6]], 4))); };
/* KRETS([{ namn, v, h, lampor }], text): v och h är vänster och höger sladd: hel, glapp, saknas, minus (h: går till minuspolen), på, av */
const KRETS = (delar, lapp = false) => { const W = 300 / delar.length, y1 = 46, y2 = lapp ? 136 : 122, ORD = { glapp:'har ett mellanrum mitt på', saknas:'saknas', hel:'är hel', på:'har en strömbrytare i läget stängd', av:'har en strömbrytare i läget öppen' };
  const rita = ({ namn = '', v = 'hel', h = 'hel', lampor = 1 }, i) => { const x0 = i * W, L = x0 + (W > 200 ? 50 : 12), R = x0 + W - (W > 200 ? 50 : 12), cx = x0 + W / 2, ls = lampor === 1 ? [cx] : [cx - 40, cx + 40], a = cx - 29, b = cx + 29; let s = namn ? `<text x="${x0 + 8}" y="20" style="font-weight:700">${namn}</text>` : '';
    s += ls.map(x => LAMPA(x, y1)).join('') + BATTERI(cx, y2) + PRICK(ls[0] - 13, y1) + PRICK(ls[ls.length - 1] + 13, y1);
    if (ls.length > 1) s += LINJE([[ls[0] + 13, y1], [ls[1] - 13, y1]]) + PRICK(ls[0] + 13, y1) + PRICK(ls[1] - 13, y1);
    if (v !== 'saknas') s += LINJE([[ls[0] - 13, y1], [L, y1]]) + SIDA(L, y1, y2, v) + LINJE([[L, y2], [a, y2]]) + PRICK(a, y2);
    if (h === 'minus') s += LINJE([[ls[ls.length - 1] + 13, y1], [R, y1], [R, y2 - 28], [a, y2 - 28], [a, y2]]);
    else if (h !== 'saknas') s += LINJE([[ls[ls.length - 1] + 13, y1], [R, y1]]) + SIDA(R, y1, y2, h) + LINJE([[R, y2], [b, y2]]) + PRICK(b, y2);
    if (lapp) s += (lampor === 1 ? `<text x="${cx}" y="24" text-anchor="middle">lampa</text>` : ls.map((x, k) => `<text x="${x}" y="24" text-anchor="middle">lampa ${k + 1}</text>`).join('')) + `<text x="${cx}" y="${y2 + 30}" text-anchor="middle">batteri</text>`;
    return s; };
  const text = ({ namn = '', v = 'hel', h = 'hel', lampor = 1 }) => `${namn ? `Krets ${namn}: ` : ''}${lampor === 2 ? 'Två lampor sitter efter varandra. ' : ''}Sladden från batteriets minuspol till lampans vänstra sida ${ORD[v]}. ${h === 'minus' ? 'Sladden från lampans högra sida går också till minuspolen. Ingen sladd går till pluspolen' : `Sladden från pluspolen till lampans högra sida ${ORD[h]}`}.`;
  return { figure:`<svg viewBox="0 0 300 ${y2 + (lapp ? 38 : 20)}" role="img" aria-label="${delar.map(text).join(' ')}">${delar.map(rita).join('')}</svg>` }; };
/* SAKER([[namn, sak, höger sladd], …]): tre kretsar med lampan till vänster och en sak i kretsens överkant */
const SAKER = delar => ({ figure:`<svg viewBox="0 0 300 146" role="img" aria-label="${delar.map(([n, s, h]) => `Krets ${n}: batteri, lampa och en bit ${s} mellan två sladdar. ${h === 'glapp' ? 'En av sladdarna har ett mellanrum mitt på.' : 'Alla sladdar är hela.'}`).join(' ')}">${delar.map(([n, sak, h], i) => { const x = i * 100, L = x + 18, R = x + 92, y1 = 46, y2 = 126, cx = x + 55;
  return `<text x="${x + 8}" y="20" style="font-weight:700">${n}</text><rect x="${x + 30}" y="${y1 - 13}" width="52" height="26" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x + 56}" y="${y1 + 5}" text-anchor="middle">${sak}</text>` +
    LINJE([[x + 30, y1], [L, y1], [L, 73]]) + LAMPA(L, 86) + LINJE([[L, 99], [L, y2], [cx - 29, y2]]) + BATTERI(cx, y2) + LINJE([[x + 82, y1], [R, y1]]) + SIDA(R, y1, y2, h) + LINJE([[R, y2], [cx + 29, y2]]); }).join('')}</svg>` });

/* RUTOR(['gas', 'tomrum', …]): partikelmodell med en bokstav över varje ruta */
const PART = { gas:[[12,14],[44,30],[20,52],[52,60]], tomrum:[], vätska:[[9,30],[22,34],[35,28],[49,33],[57,44],[10,44],[24,47],[39,42],[47,56],[13,58],[29,59],[58,58]],
  fast:[0,1,2,3,4].flatMap(r => [0,1,2,3,4].map(k => [9 + k * 11.75, 9 + r * 11.75])) };
const PTEXT = { gas:'få partiklar långt isär', tomrum:'inga partiklar alls', vätska:'partiklar nära varandra utan ordning i rutans nedre del', fast:'partiklar tätt ihop i raka rader' };
const RUTOR = sorter => { const n = sorter.length, g = 300 / n; return { figure:`<svg viewBox="0 0 300 118" role="img" aria-label="${sorter.map((s, i) => `Ruta ${'ABCD'[i]}: ${PTEXT[s]}`).join('. ')}.">${sorter.map((s, i) => { const x = i * g + (g - 66) / 2; return `<text x="${x + 33}" y="18" text-anchor="middle" style="font-weight:700">${'ABCD'[i]}</text><rect x="${x}" y="26" width="66" height="66" fill="none" stroke="currentColor" stroke-width="2"/>${PART[s].map(([a, b]) => PRICK(x + a, 26 + b, 4)).join('')}`; }).join('')}<text x="150" y="113" text-anchor="middle">Förenklad bild</text></svg>` }; };

/* KLOT(mitt, radie, lut, ljus): jorden från sidan. lut 1 = nordpolen lutar åt höger, −1 = åt vänster (23,4 grader). ljus 'v' eller 'h' = sidan mot solen.
   Skuggan täcker precis halva klotet. En breddgrad är ett rakt streck vinkelrätt mot axeln. */
const GRAD = Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
/* NATT: ränder på den mörka halvan. LUGN ger text och linjer en ljus kant mot ränderna. */
const NATT = '<defs><pattern id="natt" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="2.6"/></pattern></defs>';
const LUGN = 'paint-order:stroke;stroke:var(--t-bg,var(--n-tint));stroke-width:6px;stroke-linejoin:round';
const KLOT = (cx, cy, r, lut, ljus, { bredd = [], prickar = [] } = {}) => { const n = [lut * Math.sin(23.4 * GRAD), -Math.cos(23.4 * GRAD)], e = [-n[1], n[0]], P = (f, k = 0) => [r1(cx + r * (n[0] * Math.sin(f * GRAD) + k * e[0] * Math.cos(f * GRAD))), r1(cy + r * (n[1] * Math.sin(f * GRAD) + k * e[1] * Math.cos(f * GRAD)))], ut = d => [r1(cx + n[0] * d), r1(cy + n[1] * d)];
  const [ax, ay] = ut(r), [bx, by] = ut(r + 12), [sx, sy] = ut(-r), [tx, ty] = ut(-r - 12), [nx, ny] = ut(r + 22), m = ljus === 'v' ? 1 : 0;
  return `<path d="M${cx},${cy - r} A${r},${r} 0 0 ${m} ${cx},${cy + r} Z" fill="url(#natt)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.5"/>${LINJE([[ax, ay], [bx, by]], 3)}${LINJE([[sx, sy], [tx, ty]], 3)}<text x="${nx}" y="${ny + 5}" text-anchor="middle">N</text>` +
    bredd.map(f => { const [a, b] = [P(f, -1), P(f, 1)]; const l = `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"`; return `${l} style="stroke:var(--t-bg,var(--n-tint))" stroke-width="5"/>${l} stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/>`; }).join('') + prickar.map(([f, t]) => { const [x, y] = P(f); return `<circle cx="${x}" cy="${y}" r="8" style="fill:var(--t-bg,var(--n-tint))"/>` + PRICK(x, y, 5) + (t ? `<text x="${x - 4}" y="${y + (f < 0 ? -11 : 21)}" text-anchor="middle" style="font-weight:700;${LUGN}">${t}</text>` : ''); }).join(''); };
const PIL5 = (x1, x2, y) => { const s = Math.sign(x2 - x1); return `<line x1="${x1}" y1="${y}" x2="${x2 - s * 9}" y2="${y}" stroke="currentColor" stroke-width="2"/><polygon points="${x2},${y} ${x2 - s * 10},${y - 5} ${x2 - s * 10},${y + 5}" fill="currentColor"/>`; };
/* JORDEN(lut, prickar): solljus från vänster */
const JORDEN = (lut, prickar, text) => ({ figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Jorden från sidan. Solljuset kommer från vänster. Den högra halvan är mörk. Jordaxeln lutar så att nordpolen, märkt N, pekar snett ${lut > 0 ? 'åt höger' : 'åt vänster'}. ${text} Förenklad bild.">${NATT}${KLOT(190, 92, 62, lut, 'v', { bredd:[0, ...prickar.map(p => p[0])], prickar })}${[50, 92, 134].map(y => PIL5(20, 100, y)).join('')}<text x="20" y="30">solljus</text><text x="150" y="196" text-anchor="middle">Förenklad bild</text></svg>` });
/* BANA(lutning vid A, lutning vid B, namn): solen i mitten och jorden på två platser */
const BANA = (la, lb, na, nb) => ({ figure:`<svg viewBox="0 0 300 178" role="img" aria-label="Solen i mitten. Jorden är ritad på två platser: ${na} till vänster om solen och ${nb} till höger om solen. Nordpolen är märkt N. Vid ${na} pekar nordpolen snett åt ${la > 0 ? 'höger' : 'vänster'}. Vid ${nb} pekar nordpolen snett åt ${lb > 0 ? 'höger' : 'vänster'}. En prick visar Sverige. Förenklad bild.">${NATT}${KLOT(56, 88, 34, la, 'h', { prickar:[[60, '']] })}${KLOT(244, 88, 34, lb, 'v', { prickar:[[60, '']] })}<circle cx="150" cy="88" r="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/><text x="150" y="56" text-anchor="middle">solen</text><text x="56" y="18" text-anchor="middle" style="font-weight:700">${na}</text><text x="244" y="18" text-anchor="middle" style="font-weight:700">${nb}</text><text x="150" y="154" text-anchor="middle">Pricken är Sverige.</text><text x="150" y="173" text-anchor="middle">Förenklad bild</text></svg>` });
/* DYGN: jorden rakt ovanifrån nordpolen. Solljus från höger. Jorden snurrar moturs: A dag, B kväll, C natt, D morgon. */
const DYGN = (() => { const cx = 110, cy = 96, r = 56, q = 30, v = [15, 150].map(d => [r1(cx + q * Math.cos(d * GRAD)), r1(cy - q * Math.sin(d * GRAD))]), t = [-Math.sin(150 * GRAD), -Math.cos(150 * GRAD)], [ex, ey] = v[1];
  return { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Jorden rakt ovanifrån nordpolen. Solljuset kommer från höger, så den högra halvan är ljus och den vänstra är mörk. En pil visar att jorden snurrar moturs. Fyra platser vid jordens kant: A längst till höger, B överst, C längst till vänster och D nederst. Förenklad bild.">${NATT}<path d="M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} Z" fill="url(#natt)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.5"/>${PRICK(cx, cy, 3)}<text x="${cx}" y="${cy + 19}" text-anchor="middle" style="${LUGN}">N</text>
<path d="M${v[0]} A${q},${q} 0 0 0 ${v[1]}" fill="none" style="stroke:var(--t-bg,var(--n-tint))" stroke-width="8"/><path d="M${v[0]} A${q},${q} 0 0 0 ${v[1]}" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="${[[ex + t[0] * 11, ey - t[1] * -11], [ex + t[1] * 6, ey - t[0] * 6], [ex - t[1] * 6, ey + t[0] * 6]].map(p => p.map(r1).join(',')).join(' ')}" fill="currentColor"/>
${[[1,0,'A',14,5],[0,-1,'B',0,-9],[-1,0,'C',-14,5],[0,1,'D',0,20]].map(([a, b, n, dx, dy]) => PRICK(cx + a * r, cy + b * r, 5) + `<text x="${cx + a * r + dx}" y="${cy + b * r + dy}" text-anchor="middle" style="font-weight:700">${n}</text>`).join('')}${[56, 96, 136].map(y => PIL5(285, 205, y)).join('')}<text x="285" y="36" text-anchor="end">solljus</text><text x="150" y="196" text-anchor="middle">Förenklad bild</text></svg>` }; })();

/* ---------- Del 1: Få lampan att lysa (fysik-ak5-fa-lampan-att-lysa) ---------- */
const TEST = TABELL('Lyser lampan?', ['Sak i kretsen','Material','Lyser?'], [['Bordskniv','stål','ja'],['Mugg','porslin','nej'],['Ring','guld','ja'],['Rör','koppar','ja'],['Pennstift','grafit','ja']]);
const E1 = [
  V('Följ sladdarna i de tre kretsarna. Vilken krets är sluten?', 'Krets B',
    [['Krets A','Följ sladden på höger sida. Kommer du hela vägen till batteriet?'],['Krets C','Hur många av batteriets poler har en sladd?']],
    ['Kan du följa vägen hela varvet runt utan att lyfta fingret?','Börja vid batteriets pluspol. Gå genom lampan och tillbaka till minuspolen.'],
    'I krets B går vägen från pluspolen, genom lampan och till minuspolen. I A är det ett glapp. I C saknas en sladd.', KRETS([{ namn:'A', h:'glapp' }, { namn:'B' }, { namn:'C', h:'saknas' }])),
  V('Amira trycker på en knapp på en leksaksbil. Då tänds bilens lampor. Vad gör knappen med kretsen?', 'Den stänger kretsen',
    [['Den öppnar kretsen','Vad händer med strömmen när en krets är öppen?'],['Den delar kretsen','Kan strömmen gå runt i en krets som är delad?']],
    ['Kan strömmen gå runt innan Amira trycker?','När lamporna lyser finns det en hel väg för strömmen. Vad har knappen då gjort med glappet?'],
    'Knappen är en strömbrytare. När Amira trycker försvinner glappet och kretsen blir sluten. En stängd krets är alltså en krets där strömmen kan gå.'),
  V('Läraren har en krets med ett glapp. Vilken sak kan läraren sätta i glappet så att lampan lyser?', 'En sked av stål',
    [['En sked av plast','Leder plast ström? Vad finns runt en sladd?'],['En sked av trä','Är trä en ledare eller en isolator?']],
    ['Vilket av materialen är en metall?','Formen är densamma. Det är materialet som avgör.'],
    'Stål är en metall och leder ström. Plast och torrt trä är isolatorer.'),
  N('Ett batteri och en lamphållare står en bit från varandra på bordet. Hur många sladdar behövs minst för att lampan ska lysa?', 2,
    [[1,'Då kan strömmen gå från batteriet till lampan. Hur kommer den tillbaka?'],[3,'Räkna vägarna: en till lampan och en tillbaka. Behövs det fler?']],
    ['Vilken väg behöver strömmen gå?','Tänk på vägen till lampan och på vägen tillbaka till batteriet.'],
    'En sladd behövs från den ena polen till lampan och en från lampan till den andra polen. Det blir 2 sladdar.'),
  T('Koppar, stål och silver har något gemensamt: ström kan gå genom dem. Vad kallas ett material som ström kan gå genom?', 'ledare', ['en ledare','ledaren','elektrisk ledare','elledare','strömledare'],
    [['isolator','Det ordet betyder att ström inte kan gå genom materialet. Vad är motsatsen?'],['metall','Alla tre är metaller. Men vad kallas ett material som ström kan gå genom, även om det inte är metall?']],
    ['Vad gör materialet med strömmen: stoppar det den eller för det den vidare?','Ordet kommer av verbet leda.'],
    'Ett material som ström kan gå genom kallas ledare. Metaller är bra ledare.', 'Tänk på verbet leda. Vad kallas den eller det som leder?'),
  V('Du ser att sladden till en golvlampa har gått sönder. Lampan sitter i vägguttaget. Vad gör du?', 'Rör den inte och säger till en vuxen',
    [['Tejpar fast plasten där den har gått sönder','Vad kan hända om du rör vid metallen i sladden? Vem kan hjälpa till?'],['Flyttar på lampan så att ingen snubblar på den','Vad kan hända om du tar i den trasiga sladden? Vem kan hjälpa till?']],
    ['Vad finns det inuti sladden som plasten ska skydda mot?','Strömmen från vägguttaget är mycket farligare än den från ett litet batteri.'],
    'Rör aldrig en trasig sladd. Strömmen från vägguttaget kan vara livsfarlig. Säg till en vuxen direkt.'),
  V('Läraren tar bort lite av plasten längst ut på en sladd. Sedan sätts sladden fast i batteriet. Varför tas plasten bort?', 'Metallen måste få kontakt',
    [['Plasten suger upp strömmen','Tar plasten emot ström, eller stoppar den strömmen?'],['Sladden blir för varm annars','Är det värme eller kontakt som saknas när plast ligger mot polen?']],
    ['Vilken del av sladden leder strömmen?','Plasten är en isolator. Vad händer om bara plasten rör vid polen?'],
    'Strömmen går i metallen inuti sladden. Plasten stoppar strömmen. Därför måste metallen röra vid polen.'),
  O('En krets är sluten. Hiba följer strömmens väg med fingret och börjar vid batteriets pluspol. Ordna stegen.',
    ['Fingret går genom lampan.','Fingret följer sladden från pluspolen till lampan.','Fingret kommer till batteriets minuspol.','Fingret följer sladden från lampan mot batteriet.'], 'BADC',
    ['Var börjar Hiba, och vad kommer först på vägen?','Efter lampan är det en bit kvar innan varvet är klart.'],
    'Vägen går från pluspolen i en sladd (B), genom lampan (A), i nästa sladd (D) och till minuspolen (C).',
    'Vad möter fingret först när det lämnar pluspolen? Och var slutar varvet?'),
  V('En lampa lyser i en sluten krets. Elias lossar den ena sladden från batteriet. Vad händer med lampan?', 'Den slocknar direkt',
    [['Den lyser hälften så starkt','Kan strömmen gå runt med bara en sladd?'],['Den lyser tills dess ström är slut','Ligger det ström sparad i lampan? Vad behövs för att den ska lysa?']],
    ['Är kretsen fortfarande sluten?','Följ vägen från den ena polen till den andra. Kommer du hela varvet runt nu?'],
    'När sladden lossnar blir kretsen öppen. Då går ingen ström, och lampan slocknar direkt.'),
];
const E2 = [
  V('Elias har satt fast alla sladdar, men lampan lyser inte. Vad ska Elias ändra?', 'Flytta en sladd till pluspolen',
    [['Dra en sladd till från minuspolen','Hur många poler måste vara med i kretsen? Vilken saknas?'],['Byta till längre sladdar','Är det längden som är fel, eller var sladdarna sitter?']],
    ['Vid vilken pol sitter de två sladdarna?','Strömmen ska gå från den ena polen till den andra.'],
    'Båda sladdarna sitter på minuspolen. Då har strömmen ingen väg från den ena polen till den andra. En sladd ska till pluspolen.', KRETS([{ h:'minus' }], true)),
  N('En strömmätare visar hur mycket ström som går i en sladd. I sladden före lampan visar mätaren 20. Vad visar en likadan mätare i sladden efter lampan?', 20,
    [[0,'Om ingen ström gick efter lampan, hur skulle den då komma tillbaka till batteriet?'],[10,'Förbrukas strömmen i lampan, eller går den vidare?'],[40,'Kan det komma mer ström ut ur lampan än det gick in?']],
    ['Vad händer med strömmen i lampan: tar den slut eller går den vidare?','Tänk på ett vattenhjul i en bäck. Försvinner vattnet när det har drivit runt hjulet?'],
    'Strömmen förbrukas inte i lampan. Lika mycket går ut som in. Mätaren visar 20 där också.'),
  V('Ett par ska testa saker i en krets. Vilka två saker får lampan att lysa när de provas en i taget?', 'Ett häftstift av stål och en silverked',
    [['Ett häftstift av stål och en glaskula','Häftstiftet är av metall. Är glas en ledare?'],['Ett gummiband och en silverked','Silver är en metall. Men vad finns utanpå många sladdar för att stoppa ström?']],
    ['Vilka av materialen är metaller?','Båda sakerna måste vara ledare. Pröva dem en i taget.'],
    'Stål och silver är metaller och leder ström. Glas och gummi är isolatorer.'),
  V('Ett gem av stål har röd plast runt om. Sara sätter sladdarnas klämmor mitt på gemet, men lampan lyser inte. Resten av kretsen fungerar. Varför?', 'Klämmorna rör bara vid plasten',
    [['Stål kan inte leda någon ström','Vilken sorts material är stål? Vad är det som är utanpå?'],['Den röda färgen har förbrukat strömmen','Kan strömmen gå in i gemet alls? Vad är i vägen?']],
    ['Vad är gemet gjort av inuti, och vad är det gjort av utanpå?','Klämman måste ha kontakt med ett material som leder.'],
    'Stålet leder ström, men plasten utanpå är en isolator. Klämmorna når inte fram till metallen.'),
  V('En strömbrytare sitter mellan batteriet och lampan. Hiba flyttar den till andra sidan av lampan. Vad händer när Hiba öppnar strömbrytaren där?', 'Lampan slocknar som förut',
    [['Lampan lyser, för den får ström först','Kan strömmen gå in i lampan om den inte kan komma tillbaka till batteriet?'],['Lampan lyser, fast svagare','Går det lite ström, eller ingen alls, när kretsen är öppen?']],
    ['Är kretsen sluten när strömbrytaren är öppen?','Ett glapp stoppar strömmen i hela kretsen, var det än sitter.'],
    'När strömbrytaren är öppen finns ett glapp. Då går ingen ström någonstans i kretsen, så lampan slocknar.'),
  T('En tång för elarbete har handtag av gummi. Gummi leder inte ström. Vad kallas ett sådant material?', 'isolator', ['en isolator','isolatorn','isolatorer','isolerande','isolerande material'],
    [['ledare','Ledare är material som ström kan gå genom. Vad är motsatsen?'],['gummi','Gummi är materialets namn. Vad kallas alla material som inte leder ström?']],
    ['Vad är motsatsen till en ledare?','Ordet börjar på iso.'],
    'Gummi är en isolator. Det skyddar handen, för strömmen kan inte gå genom gummit.', 'Leta efter ordet för material som stoppar ström. Vad är motsatsen till ledare?'),
  O('Ett par vill ta reda på om en okänd sak leder ström. Läraren är med. I vilken ordning passar stegen?',
    ['Se efter om lampan lyser nu.','Lossa en sladd så att det blir ett glapp.','Bygg en krets och se att lampan lyser.','Skriv om saken är en ledare eller en isolator.','Sätt den okända saken i glappet.'], 'CBEAD',
    ['Hur vet paret att kretsen fungerar innan de testar saken?','Glappet måste finnas innan man kan sätta något i det.'],
    'Först visar paret att kretsen fungerar (C). De gör ett glapp (B), sätter in saken (E), tittar på lampan (A) och skriver sist vad de kom fram till (D).',
    'Vad måste fungera innan man börjar testa? Och vad måste man se innan man kan skriva svaret?'),
  V('Omar har ett litet batteri och en sladd, men ingen lampa. Läraren säger att sladden aldrig får gå direkt mellan polerna. Varför?', 'Sladden och batteriet blir heta',
    [['Batteriet får för mycket ström i sig','Fylls batteriet på, eller lämnar det ifrån sig energi? Vad händer med sladden?'],['Sladden blir en isolator','Kan metallen i sladden bli ett annat material? Vad händer när mycket ström går?']],
    ['Går det lite eller mycket ström när inget finns i vägen?','Tänk på vad mycket ström gör med det den går genom.'],
    'Utan lampa går det mycket ström på en gång. Då blir sladden och batteriet heta, och man kan bränna sig. Därför gör man aldrig så.'),
  V('En väggklocka har stannat. Med ett nytt batteri går den igen. Vad hade tagit slut?', 'Energin i det gamla batteriet',
    [['Strömmen som låg i sladdarna','Ligger strömmen kvar i sladdarna, eller går den bara när kretsen är sluten?'],['Metallen i det gamla batteriet','Ser ett tomt batteri mindre ut? Vad är det batteriet lämnar ifrån sig?']],
    ['Vad får klockan från batteriet?','Strömmen går runt i kretsen. Men något i batteriet minskar hela tiden.'],
    'Batteriet ger energi till klockan. När energin är slut kan batteriet inte driva runt någon ström.'),
];
const E3 = [
  V('En lampa lyser inte. En klass byter ut en del i taget och sätter sedan tillbaka den gamla. Var satt felet?', 'I sladden',
    [['I lampan','Vad hände när klassen satte dit en ny lampa?'],['I batteriet','Vad hände när klassen satte dit ett nytt batteri?']],
    ['Vilket byte fick lampan att lysa?','Om ett byte inte hjälper var den gamla delen troligen hel.'],
    'Lampan lyste först när sladden byttes. Alltså var det sladden som var trasig.', TABELL('Klassens felsökning', ['Klassen bytte','Lyste lampan?'], [['Batteriet','nej'],['Lampan','nej'],['En sladd','ja']])),
  V('Maja säger: ”Lampan förbrukar strömmen, så ingen ström går tillbaka.” Vilken iakttagelse visar bäst att det inte stämmer?', 'Strömmen är lika stor före och efter lampan',
    [['Lampan blir varm när den har lyst en lång stund','Säger värmen något om vad som går i sladden efter lampan?'],['Batteriet tar slut när lampan har lyst länge','Vad är det som tar slut i batteriet? Säger det något om strömmen efter lampan?']],
    ['Var måste man mäta för att veta om ström går tillbaka?','Maja påstår något om sladden efter lampan. Leta efter det som handlar om den.'],
    'Om lampan förbrukade strömmen skulle den vara mindre efter lampan. Men den är lika stor. Det är energin i batteriet som minskar.'),
  V('I kretsen sitter två lampor efter varandra, och båda lyser. Lampa 1 skruvas ur sin hållare. Vad händer med lampa 2?', 'Den slocknar',
    [['Den lyser som förut','Kan strömmen komma förbi den tomma hållaren?'],['Den lyser starkare','Blir det mer ström till lampa 2, eller bryts vägen?']],
    ['Vad blir det i kretsen där lampa 1 satt?','Följ vägen från pluspolen till minuspolen. Finns det mer än en väg?'],
    'Det finns bara en väg för strömmen. När lampa 1 är borta blir det ett glapp, så lampa 2 slocknar.', KRETS([{ lampor:2 }], true)),
  V('Tre par har satt var sin sak i en krets. I vilken krets lyser lampan?', 'Krets B',
    [['Krets A','Koppar leder ström. Men är resten av vägen hel?'],['Krets C','Vägen är hel. Men vad gör trä med strömmen?']],
    ['Vilka två saker måste stämma för att lampan ska lysa?','Kontrollera först att alla sladdar är hela. Kontrollera sedan materialet i rutan.'],
    'I B är vägen hel, och järn leder ström. I A finns ett glapp. I C är trä en isolator.', SAKER([['A','koppar','glapp'],['B','järn','hel'],['C','trä','hel']])),
  N('En klass har testat fem saker. Grafit är inte en metall. Hur många av sakerna som ledde ström är gjorda av metall?', 3,
    [[4,'Fyra saker ledde ström. Är alla fyra gjorda av metall?'],[5,'Lyste lampan för alla fem? Titta i den sista kolumnen.'],[1,'Då räknade du sakerna som inte är metall. Vilka av sakerna är av metall?']],
    ['Vilka saker fick lampan att lysa?','Ta bort de saker som inte är av metall från dem som ledde ström.'],
    'Kniven, ringen, röret och pennstiftet ledde ström. Stiftet är av grafit, som inte är en metall. Kvar är 3.', TEST),
  V('Liam säger: ”Bara metaller leder ström.” Vilken sak i tabellen visar att det inte stämmer? Grafit är inte en metall.', 'Pennstiftet',
    [['Muggen','Ledde muggen ström? Vad krävs för att visa att Liam har fel?'],['Ringen','Vad är ringen gjord av? Passar det med det Liam säger?']],
    ['Vad måste en sak vara för att Liam ska ha fel?','Leta efter något som ledde ström utan att vara metall.'],
    'Pennstiftet är av grafit. Grafit är inte en metall men leder ändå ström. Alltså är inte alla ledare metaller.', TEST),
  V('Nora bygger en låda. En lampa i lådan ska tändas när locket öppnas och släckas när locket stängs. Hur ska strömbrytaren arbeta?', 'Stänga kretsen när locket öppnas',
    [['Öppna kretsen när locket öppnas','Lyser en lampa när kretsen är öppen?'],['Hålla kretsen sluten hela tiden','Vad händer då med lampan när locket är stängt?']],
    ['Ska kretsen vara sluten eller öppen när lampan lyser?','Blanda inte ihop locket med kretsen. De arbetar tvärtom här.'],
    'Lampan ska lysa när locket är öppet. Då ska strömbrytaren stänga kretsen, så att den blir sluten. När locket stängs ska kretsen öppnas.'),
  O('En lampa tänds när någon trycker på en strömbrytare. Ordna orsak och verkan.',
    ['Ström går genom lampan.','Metallbitarna i strömbrytaren möts.','Lampan lyser.','Någon trycker på strömbrytaren.','Kretsen blir sluten.'], 'DBEAC',
    ['Vad händer inuti strömbrytaren när någon trycker?','Fråga dig för varje steg: Vad måste ha hänt precis innan?'],
    'Trycket (D) gör att metallbitarna möts (B). Då är kretsen sluten (E), ström går genom lampan (A) och den lyser (C).',
    'Vad startar allt? Och vad måste vara sant om kretsen innan ström kan gå?'),
  V('Leo säger: ”I skolan rör vi vid batteriets poler. Då är det inte farligt att peta i vägguttaget.” Vad är fel i Leos tanke?', 'Vägguttaget ger mycket farligare ström',
    [['Vägguttaget ger ingen ström utan en lampa','Kan en kropp också leda ström? Vad händer om man rör vid metallen?'],['Batterierna i skolan är också livsfarliga','Får klassen använda små batterier med läraren? Vad är skillnaden mot vägguttaget?']],
    ['Vad skiljer ett litet batteri från ett vägguttag?','Tänk på varför klassen får använda det ena men aldrig det andra.'],
    'Ett litet batteri driver bara lite ström genom kroppen. Strömmen från vägguttaget kan vara livsfarlig. Stoppa aldrig något i ett vägguttag.'),
];

/* ---------- Del 2: Hur färdas ljud? (fysik-ak5-hur-fardas-ljud) ---------- */
const FART = TABELL('Så långt går ljudet på en sekund', ['Material','Sort','Ungefär'], [['Luft','gas','340 m'],['Helium','gas','1 000 m'],['Vatten','vätska','1 500 m'],['Stål','fast material','5 000 m']]);
const J1 = [
  V('Noah slår på en trumma. Vad är det som gör ljudet?', 'Skinnet vibrerar',
    [['Skinnet blir varmt','Känner man värme eller rörelse om man lägger handen på trumman?'],['Skinnet blir tunnare','Ser trumman annorlunda ut efter slaget? Vad gör skinnet precis när det låter?']],
    ['Vad händer med trummans skinn precis efter slaget?','Allt som låter gör snabba, små rörelser fram och tillbaka.'],
    'Slaget får skinnet att vibrera. Vibrationerna går vidare genom luften till örat.'),
  V('Ljud kan gå genom gas, vätska och fasta material. Vilket av detta är en vätska?', 'Juicen i ett glas',
    [['Luften i en fotboll','Är luft en gas eller en vätska?'],['Asfalten på en skolgård','Rinner asfalten på skolgården ut, eller behåller den sin form?']],
    ['Vad kan man hälla?','En vätska rinner och får samma form som kärlet.'],
    'Juicen rinner och är en vätska. Luften är en gas. Asfalten på skolgården är ett fast material.'),
  V('Bilden är en modell av partiklar. Vilken ruta visar en gas?', 'Ruta C',
    [['Ruta A','Hur nära varandra är partiklarna i A? Är det så i luft?'],['Ruta B','Är partiklarna i B tätt ihop eller långt isär?']],
    ['Är partiklarna i en gas nära varandra eller långt isär?','Tänk på luft. Du kan röra handen genom den, för det är långt mellan partiklarna.'],
    'I en gas är partiklarna få och långt isär, som i ruta C. Ruta A visar ett fast material och ruta B en vätska.', RUTOR(['fast','vätska','gas'])),
  V('En delfin klickar under vattnet. En annan delfin en bit bort hör klicket. Vad förde ljudet vidare?', 'Vattnet mellan dem',
    [['Luften ovanför dem','Var är delfinerna? Vad finns det mellan dem?'],['Ljuset från ytan','Kan ljus vibrera så att det hörs? Vad finns runt delfinerna?']],
    ['Vad finns det mellan de två delfinerna?','Ljud behöver ett material att gå genom. Det måste inte vara luft.'],
    'Vattnet är fullt av partiklar som kan vibrera. Därför går ljudet genom vattnet från den ena delfinen till den andra.'),
  T('En lärare pumpar ut luften ur ett glaskärl. Till slut finns nästan inga partiklar kvar. Vad kallas en plats utan partiklar?', 'tomrum', ['ett tomrum','tomrummet','vakuum','vacuum','vakum'],
    [['tom','Du är på rätt väg. Vilket ord blir det om platsen är som ett rum?'],['rymden','I rymden är det nästan så. Vad kallas en sådan plats, var den än finns?']],
    ['Finns det något kvar i kärlet som kan vibrera?','Ordet är sammansatt av två korta ord.'],
    'En plats utan partiklar kallas tomrum. Ett annat ord är vakuum. Där kan ljud inte gå.', 'Ordet är sammansatt. Vad kallar du en låda utan innehåll?'),
  N('Ljudet går ungefär 340 meter på en sekund i luft. En båt tutar. Hur många meter går ljudet på 2 sekunder?', 680,
    [[340,'Så långt går ljudet på en sekund. Hur långt går det på två?'],[170,'Då delade du med 2. Går ljudet längre eller kortare på två sekunder?'],[342,'Då lade du till 2. Hur långt går ljudet under den andra sekunden?']],
    ['Går ljudet längre på två sekunder än på en?','Ljudet går 340 meter under den första sekunden och lika långt under nästa.'],
    '340 + 340 = 680 meter, eller 2 · 340 = 680.'),
  V('En knackning ska gå lika lång väg genom luft, vatten och trä. Var kommer den fram sist?', 'Genom luften',
    [['Genom vattnet','Hur långt går ljudet på en sekund i vatten? Finns det en kortare stapel?'],['Genom träet','Är stapeln för trä kort eller lång? Vad betyder det?']],
    ['Vad visar en kort stapel: hög fart eller låg fart?','Det material där ljudet hinner kortast på en sekund är det långsammaste.'],
    'I luft hinner ljudet bara ungefär 340 meter på en sekund. Det är minst av de tre, så där kommer knackningen fram sist.', STAPLAR('Så långt går ljudet på en sekund', 'meter (ungefär)', 4000, 1000, [['luft',340],['vatten',1500],['trä',3800]])),
  O('Någon plingar på en cykel. Hur kommer ljudet till Amiras öra? Ordna stegen.',
    ['Trumhinnan i Amiras öra vibrerar.','Ringklockan börjar vibrera.','Vibrationerna går genom luften.','Ett finger trycker på ringklockan.'], 'DBCA',
    ['Vad sätter i gång ringklockan?','Följ ljudet från cykeln mot örat. Vad finns mellan dem?'],
    'Fingret trycker (D), klockan vibrerar (B), vibrationerna går genom luften (C) och trumhinnan vibrerar (A).',
    'Var börjar ljudet, och var slutar det? Vad ligger däremellan?'),
  V('Hiba lägger handen på en högtalare som spelar musik. Vad kan Hiba känna?', 'Snabba, små rörelser',
    [['Partiklar som flyger ut','Åker materialet i väg, eller rör det sig fram och tillbaka på sin plats?'],['Ingenting, ljud hörs bara','Vad gör en sak som låter? Kan det kännas?']],
    ['Vad gör en sak som låter?','Tänk på ordet vibration.'],
    'Högtalaren vibrerar när den låter. Vibrationer är snabba, små rörelser fram och tillbaka, och de kan kännas.'),
];
const J2 = [
  V('Ljud går mycket snabbare i järn än i luft. Vad i partikelmodellen förklarar det bäst?', 'Partiklarna i järn sitter tätt ihop',
    [['Partiklarna i järn är långt isär','Är det långt eller kort mellan partiklarna i ett fast material?'],['Partiklarna i järn åker med ljudet','Flyttar partiklarna sig till örat, eller knuffar de på varandra?']],
    ['Hur skiljer sig partiklarna i ett fast material från dem i en gas?','Tänk dig att en knuff ska vidare. När går det fort: om den som tar emot är nära eller långt borta?'],
    'I järn sitter partiklarna tätt och är bundna till varandra. Då förs en vibration vidare mycket snabbt.'),
  V('En väckarklocka ringer i ett glaskärl. Läraren pumpar långsamt ut luften. Vad händer med ljudet?', 'Det blir allt svagare',
    [['Det blir allt starkare','Finns det fler eller färre partiklar som kan föra ljudet vidare?'],['Det låter som förut','Klockan vibrerar som förut. Men hur kommer vibrationerna till glaset?']],
    ['Vad för ljudet från klockan till glaset?','Tänk på vad som händer när det blir färre och färre partiklar.'],
    'Luften för ljudet vidare. Ju mindre luft som är kvar, desto svagare blir ljudet, fast klockan ringer som förut.'),
  N('Sara är inomhus och ser en blixt. Sara hör knallen efter 9 sekunder. Ljudet går ungefär 1 kilometer på 3 sekunder. Hur många kilometer bort var blixten?', 3,
    [[27,'Då räknade du 9 gånger 3. Hur många gånger får 3 sekunder plats i 9 sekunder?'],[9,'9 är antalet sekunder. Hur långt går ljudet på 3 sekunder?'],[6,'Då drog du bort 3 från 9. Hur många grupper med 3 sekunder finns det i 9?']],
    ['Hur många gånger får 3 sekunder plats i 9 sekunder?','Efter 3 sekunder har ljudet gått 1 kilometer. Fortsätt på samma sätt.'],
    '9 / 3 = 3 kilometer. När det åskar är det tryggast att vara inomhus. Hör du åska ute går du in.'),
  V('Omar ser en trummare långt bort på en stor plan. Omar ser slaget först och hör det lite senare. Varför?', 'Ljuset är mycket snabbare än ljudet',
    [['Trumman låter en stund efter slaget','Hör trummaren själv slaget direkt? Vad är skillnaden för Omar?'],['Ljudet väntar en stund i trumman','Kan ljud vänta? Hur lång väg har det till Omar?']],
    ['Vad måste komma fram till Omar för att Omar ska se, och vad för att höra?','Båda startar samtidigt och går lika långt. Vilket kommer fram först?'],
    'Ljuset kommer fram nästan direkt. Ljudet går bara ungefär 340 meter på en sekund, så det kommer senare.'),
  V('Samma ljud har gått 1 000 meter genom luft, vatten och stål. Tabellen visar tiderna men inte vilket material det var. Vilken rad är luft?', 'Rad 2',
    [['Rad 1','Är 0,7 sekunder den längsta tiden?'],['Rad 3','Kommer ljudet fram snabbt eller långsamt på rad 3? Hur är det i luft?']],
    ['Går ljudet snabbt eller långsamt i luft jämfört med de andra?','Låg fart betyder att det tar lång tid att komma fram.'],
    'Ljudet går långsammast i luft. Då tar det längst tid, 2,9 sekunder. Rad 1 är vatten och rad 3 är stål.', TABELL('Tid för 1 000 meter', ['Rad','Tid (ungefär)'], [['1','0,7 s'],['2','2,9 s'],['3','0,2 s']])),
  T('Allt är byggt av mycket små delar. När ljud går genom ett material knuffar delarna på varandra. Vad kallas delarna?', 'partiklar', ['partikel','partiklarna','partiklar i materialet','molekyler','molekyl','atomer','atom'],
    [['vibrationer','Vibrationer är rörelsen. Vad kallas det som rör sig?'],['vibration','Vibration är rörelsen. Vad kallas det som rör sig?'],['ljud','Ljudet är det som förs vidare. Vad kallas delarna som för det vidare?']],
    ['Vad är det som saknas i ett tomrum?','Ordet börjar på p.'],
    'Delarna kallas partiklar. De knuffar på varandra och för vibrationen vidare.', 'Titta i förklaringen. Vad är det ljudet förs vidare från och till?'),
  V('Liam är i badhuset med en vuxen. Med huvudet under vattnet hör Liam musik från en högtalare som sitter i vattnet. Liam säger: ”Då måste det finnas luft emellan.” Stämmer det?', 'Nej, vattnet för ljudet vidare',
    [['Ja, ljud går bara genom luft','Kan ljud gå genom andra material än gaser?'],['Nej, ljudet behöver inget material','Hur är det i ett tomrum? Hörs ljud där?']],
    ['Vad finns det mellan högtalaren och Liams öra?','Ljud behöver partiklar. Var finns det partiklar här?'],
    'Vatten har partiklar som kan vibrera. Ljudet behöver ett material, men det måste inte vara luft.'),
  O('En högtalare spelar i rummet bredvid. Omar hör musiken genom väggen. Ordna ljudets väg.',
    ['Väggen vibrerar.','Luften i Omars rum vibrerar.','Högtalaren vibrerar.','Luften i rummet med högtalaren vibrerar.','Omars trumhinna vibrerar.'], 'CDABE',
    ['Var börjar ljudet?','Följ vägen genom det ena rummet, genom väggen och in i det andra rummet.'],
    'Högtalaren (C), luften där (D), väggen (A), luften hos Omar (B) och till sist trumhinnan (E).',
    'Vad är närmast högtalaren, och vad är närmast örat? Vad finns mitt emellan?'),
  V('På månen finns nästan ingen luft. En sten faller ner från en klippa en bit bort från en astronaut. Varför hör astronauten ingen smäll?', 'Inga partiklar för ljudet till hjälmen',
    [['Stenar vibrerar aldrig på månen','Kan en sten som slår i marken vibrera? Vad saknas på vägen till örat?'],['Ljudet fryser fast i kylan','Kan ljud gå genom kalla saker, som is? Vad saknas på månen?']],
    ['Vad finns det mellan stenen och hjälmen?','Stenen och marken vibrerar. Men vibrationen måste kunna gå vidare.'],
    'Det finns nästan inga partiklar mellan stenen och hjälmen. Då kan vibrationen inte gå den vägen.'),
];
const J3 = [
  V('Två astronauter är ute i rymden. Radion fungerar inte. När de håller hjälmarna mot varandra hör de varandra svagt. Varför?', 'Hjälmarna för ljudet vidare',
    [['Ljudet hoppar över tomrummet','Kan ljud gå där det inte finns några partiklar? Vad rör vid vad?'],['Rymden har luft nära hjälmarna','Finns det luft utanför hjälmen? Vad är det som rör vid varandra?']],
    ['Vad ändras när hjälmarna rör vid varandra?','Följ ljudet: mun, luft i hjälmen, hjälm … Vad kommer sedan?'],
    'Inne i hjälmen finns luft. Rösten får hjälmen att vibrera. När hjälmarna rör vid varandra förs vibrationen direkt till den andra hjälmen.'),
  N('Maja och en vuxen ropar mot en hög bergvägg. Ljudet studsar tillbaka som ett eko, och de hör det efter 2 sekunder. Ljudet går 340 meter på en sekund. Hur många meter är det till bergväggen?', 340,
    [[680,'680 meter är hela vägen. Vart har ljudet gått under de 2 sekunderna?'],[170,'Hur lång tid tar det för ljudet att bara gå fram till väggen?']],
    ['Vilken väg har ljudet gått när de hör ekot?','Ljudet går både fram och tillbaka på 2 sekunder. Hur lång tid tar vägen fram?'],
    'Ljudet går fram på 1 sekund och tillbaka på 1 sekund. På 1 sekund går det 340 meter, så väggen är 340 meter bort.'),
  V('Noah säger: ”Ljudet går alltid lika fort i alla gaser.” Vad visar tabellen?', 'Farten är olika i olika gaser',
    [['Noah har rätt om alla gaser','Vilka två material är gaser? Vad står det på deras rader?'],['Gaser är snabbare än vatten','Jämför raderna för gaserna med raden för vatten. Vilket tal är störst?']],
    ['Vilka rader handlar om gaser?','Jämför talen på de två raderna.'],
    'Luft och helium är båda gaser. Men ljudet går 340 meter i luft och 1 000 meter i helium på en sekund. Farten beror på mer än om det är en gas.', FART),
  V('En forskare skickar ljud genom ett okänt material. Ljudet går 4 400 meter på en sekund. Vad är rimligast att tro om materialet?', 'Att det är ett fast material',
    [['Att det är en gas som luft','Hur långt går ljudet på en sekund i gaserna? Är 4 400 i närheten?'],['Att det är en vätska som vatten','Hur långt går ljudet i vatten? Är 4 400 nära det talet?']],
    ['Vilken rad i tabellen ligger närmast 4 400 meter?','Jämför med alla tre sorterna. Tabellen ger en god gissning, inte ett säkert svar.'],
    '4 400 meter ligger närmast stål, som är ett fast material. Det är inget bevis, men det är den rimligaste tanken.', FART),
  V('En klass står i ring och håller varandra i händerna. En elev trycker till med handen, och tryckningen skickas vidare runt ringen. Vad visar det om ljud?', 'Rörelsen går vidare, men partiklarna stannar kvar',
    [['Partiklarna åker med ljudet hela vägen till örat','Vilka är partiklarna i modellen? Flyttar de sig runt i ringen?'],['Partiklarna rör sig bara om de sitter långt isär','Skulle tryckningen gå vidare om eleverna stod långt ifrån varandra?']],
    ['Vad är det som flyttar sig runt i ringen: eleverna eller tryckningen?','Eleverna är partiklar i modellen. Tryckningen är vibrationen.'],
    'Eleverna står kvar, men tryckningen går runt. På samma sätt förs vibrationen vidare, medan partiklarna bara rör sig lite fram och tillbaka.'),
  O('Fyra ljud startar samtidigt. På en sekund går ljud ungefär 340 meter i luft, 1 500 meter i vatten och 5 000 meter i stål. Vilket kommer fram först? Ordna från först till sist.',
    ['3 000 meter genom vatten','340 meter genom luft','15 000 meter genom stål','1 700 meter genom luft'], 'BACD',
    ['Hur många sekunder tar varje ljud på sig?','Räkna ut hur många gånger en sekunds sträcka får plats i hela vägen.'],
    'Tiderna är 1 sekund (B), 2 sekunder (A), 3 sekunder (C) och 5 sekunder (D). Både farten och sträckan spelar roll.',
    'Räknade du ut tiden för varje ljud, eller jämförde du bara sträckan eller bara farten?'),
  V('Elias är inomhus med sin familj. De mäter tiden mellan blixt och knall tre gånger. Vad visar tabellen om åskvädret?', 'Det kommer närmare',
    [['Det är på väg bort','Får ljudet längre eller kortare väg att gå när tiden minskar?'],['Det stannar på samma ställe','Är tiderna lika? Vad betyder det för avståndet?']],
    ['Blir tiden längre eller kortare för varje blixt?','Lång tid betyder att ljudet har gått en lång väg.'],
    'Tiden minskar från 12 till 6 sekunder. Då har ljudet kortare väg, så åskan kommer närmare. Familjen stannar inomhus tills åskan har dragit förbi.', TABELL('Från blixt till knall', ['Klockan','Tid'], [['16.00','12 s'],['16.10','9 s'],['16.20','6 s']])),
  V('En klass undrar om ljud hörs bäst genom en träskiva eller en skumgummiskiva. Vilket försök kan ge ett säkert svar?', 'Lika knackning på två lika tjocka skivor',
    [['Hårdare knackning på skivan av skumgummi','Om knackningen är olika, vad kan då göra att ljuden låter olika?'],['Lika knackning på en tjock och en tunn skiva','Om skivorna är olika tjocka, vet man då om det är materialet som spelar roll?']],
    ['Vad är det klassen vill jämföra?','Allt utom materialet ska vara lika.'],
    'Bara materialet får skilja. Därför ska knackningen och tjockleken vara lika. Försöket gör ni i klassrummet med läraren.'),
  V('Ett fönster har två glasrutor. Mellan dem är nästan all luft borttagen. Varför släpper fönstret in mindre ljud från gatan?', 'Mellanrummet har få partiklar',
    [['Glas kan aldrig vibrera','Kan ljud gå genom fasta material som glas?'],['Mellanrummet suger in ljudet','Vad behövs för att ljudet ska gå från den yttre rutan till den inre?']],
    ['Vad behöver ljudet för att komma från den ena rutan till den andra?','Jämför mellanrummet med ett tomrum.'],
    'Den yttre rutan vibrerar, men det finns få partiklar som kan föra vibrationen till den inre rutan. Lite ljud går ändå genom kanterna.'),
];

/* ---------- Del 3: Dag, natt och årstider (fysik-ak5-dag-natt-arstider) ---------- */
/* Dagslängder: Malmö och Umeå enligt timeanddate.com 2026, avrundade. Kiruna: midnattssol och polarnatt (SMHI). */
const ORTER = TABELL('Så länge är solen uppe, från söder till norr', ['Ort','Juni','December'], [['Malmö','17,5 h','7 h'],['Umeå','21 h','4 h'],['Kiruna','24 h','0 h']]);
const D1 = [
  V('Solljuset kommer från höger. Vid vilken plats är det mitt i natten?', 'Plats C',
    [['Plats A','Är plats A på den ljusa eller den mörka halvan?'],['Plats B','Plats B är på gränsen mellan ljust och mörkt. Vilken plats är mitt på den mörka sidan?']],
    ['Vilken halva av jorden får inget solljus?','Leta efter platsen som är längst bort från ljuset.'],
    'Plats C är mitt på den mörka halvan, bortvänd från solen. Där är det mitt i natten.', DYGN),
  V('På morgonen syns solen i öster och på kvällen i väster. Varför ser det ut som att solen flyttar sig?', 'Jorden snurrar runt sin axel',
    [['Solen går runt jorden varje dag','Är det solen eller jorden som rör sig så att det blir dag och natt?'],['Molnen skjuter solen framåt','Flyttar sig solen även när det är molnfritt?']],
    ['Vad gör jorden under ett dygn?','Tänk på en karusell. Vad ser ut att röra sig när du åker runt?'],
    'Jorden snurrar, och vi följer med. Därför ser det ut som att solen rör sig över himlen.'),
  N('Jorden snurrar ett varv på ett dygn, ungefär 24 timmar. Hur många varv snurrar den på 72 timmar?', 3,
    [[72,'72 är antalet timmar. Hur många timmar tar ett varv?'],[2,'Två varv är 48 timmar. Hur många timmar är kvar till 72?'],[48,'Då drog du bort 24 en gång. Hur många gånger får 24 plats i 72?']],
    ['Hur många timmar tar ett varv?','Räkna 24, 48 och så vidare tills du når 72.'],
    '24 + 24 + 24 = 72. Jorden snurrar 3 varv.'),
  T('Hur lång tid tar det för jorden att gå ett varv runt solen? Skriv ordet som fattas: ett ___', 'år', ['ett år','året','1 år'],
    [['dygn','Ett dygn är tiden för ett varv runt jordens egen axel. Hur lång tid tar varvet runt solen?'],['månad','Hur många månader hinner gå innan samma årstid kommer tillbaka?']],
    ['Hur lång tid går det från en sommar till nästa?','Det är ungefär 365 dagar.'],
    'Jorden går ett varv runt solen på ett år, ungefär 365 dagar.', 'Hur länge väntar du från en födelsedag till nästa?'),
  V('Nordpolen är märkt N. Åt vilket håll lutar norra halvklotet i bilden?', 'Mot solen',
    [['Bort från solen','Från vilket håll kommer ljuset? Åt vilket håll pekar N?'],['Varken mot eller bort','Står axeln rakt upp, eller lutar den åt något håll?']],
    ['Från vilket håll kommer solljuset?','Jämför pilarnas sida med den sida som N lutar åt.'],
    'Ljuset kommer från vänster, och N lutar åt vänster. Norra halvklotet lutar alltså mot solen. Då är det sommar i Sverige.', JORDEN(-1, [], 'En streckad linje visar ekvatorn.')),
  N('Hur många timmar kortare är dagen i Malmö i december än i mars?', 5,
    [[7,'7 timmar är hela dagen i december. Hur mycket skiljer det från mars?'],[19,'Då lade du ihop. Hur räknar man ut en skillnad?'],[10.5,'Då jämförde du med juni. Vilken rad gäller mars?']],
    ['Vilka två rader ska du jämföra?','Räkna mars minus december.'],
    '12 − 7 = 5. Dagen är 5 timmar kortare i december än i mars.', TABELL('Så länge är solen uppe i Malmö', ['Dag','Ungefär'], [['20 mars','12 timmar'],['21 juni','17,5 timmar'],['21 december','7 timmar']])),
  V('Varför är det varmare i Sverige i juni än i december?', 'Solen står högre och är uppe längre',
    [['Jorden är som närmast solen i juni','Är det avståndet som ger årstiderna? Vad gör jordaxelns lutning?'],['Solen brinner starkare under sommaren','Har Australien också sommar i juni? Vad säger det om solen?']],
    ['Vad är annorlunda med solen på himlen i juni?','Tänk på hur högt solen står och hur länge det är ljust.'],
    'I juni lutar norra halvklotet mot solen. Då står solen högt och dagarna är långa. Det gör att det blir varmare.'),
  O('Följ en skola i Sverige under ett dygn i mars. Börja mitt i natten. Ordna stegen.',
    ['Skolan är i ljuset, och solen står som högst.','Skolan snurrar in i ljuset.','Skolan är på den mörka halvan.','Skolan snurrar ut ur ljuset.'], 'CBAD',
    ['På vilken halva av jorden är skolan mitt i natten?','Morgonen kommer när skolan lämnar mörkret.'],
    'Natt (C), morgon när skolan snurrar in i ljuset (B), mitt på dagen (A) och kväll när den snurrar ut ur ljuset (D).',
    'När är skolan på väg från mörker till ljus: på morgonen eller på kvällen?'),
  V('En lampa är solen och en boll är jorden. En prick på bollen är på den mörka sidan. Lampan står still. Hur får pricken dag?', 'Snurra bollen ett halvt varv',
    [['Snurra bollen ett helt varv','Var hamnar pricken efter ett helt varv?'],['Flytta bollen närmare lampan','Hamnar pricken på den ljusa sidan om bollen bara flyttas närmare?']],
    ['Vad är det på riktigt som gör att natt blir dag?','Pricken ska till motsatt sida av bollen.'],
    'Efter ett halvt varv är pricken vänd mot lampan. På samma sätt snurrar Sverige in i ljuset.'),
];
const D2 = [
  V('Jorden är ritad på två platser i sin bana runt solen. Var är det vinter i Sverige?', 'Vid plats A',
    [['Vid plats B','Lutar norra halvklotet mot eller bort från solen vid B?'],['Vid båda platserna','Lutar norra halvklotet åt samma håll i förhållande till solen vid A och B?']],
    ['Var är solen, sett från varje plats?','Leta efter platsen där N lutar bort från solen.'],
    'Vid A lutar norra halvklotet bort från solen. Då får Sverige korta dagar och låg sol: vinter. Vid B är det sommar.', BANA(-1, -1, 'A', 'B')),
  V('Jorden snurrar åt pilens håll. Solljuset kommer från höger. Vid vilken plats är det kväll?', 'Plats B',
    [['Plats D','Är plats D på väg in i ljuset eller ut ur det?'],['Plats A','Plats A är vänd rakt mot solen. Vilken tid på dagen är det då?']],
    ['Vad händer med ljuset på en plats när det blir kväll?','Två platser ligger på gränsen. Följ pilen och se vilken som är på väg in i mörkret.'],
    'Plats B har varit i ljuset och snurrar in i mörkret. Där är det kväll. Plats D snurrar in i ljuset, så där är det morgon.', DYGN),
  V('Vad kan man se i tabellen?', 'Jorden är längst från solen under vår sommar',
    [['Jorden är närmast solen under vår sommar','Vilket tal är störst: det i januari eller det i juli?'],['Jorden är lika långt från solen hela året','Är de två talen lika?']],
    ['När är avståndet störst?','Vilken årstid har Sverige den månaden?'],
    'Avståndet är störst i juli, när det är sommar i Sverige. Alltså är det inte avståndet som ger oss sommar.', TABELL('Från jorden till solen', ['Tid','Avstånd (ungefär)'], [['Början av januari','147 miljoner km'],['Början av juli','152 miljoner km']])),
  V('Elin ska besöka en vän i Argentina i juli. Argentina ligger på södra halvklotet. Vilken årstid är det där då?', 'Vinter',
    [['Sommar','Vilken årstid har Sverige i juli? Är det likadant på södra halvklotet?'],['Vår','Hur långt från Sveriges årstid är årstiden på andra halvklotet?']],
    ['Lutar södra halvklotet mot eller bort från solen i juli?','När norra halvklotet lutar mot solen gör södra halvklotet tvärtom.'],
    'I juli lutar norra halvklotet mot solen och södra halvklotet bort från den. Därför är det vinter i Argentina.'),
  N('I Kiruna är solen uppe hela dygnet i mitten av juni. Hur många timmar är solen uppe under 3 sådana dygn?', 72,
    [[24,'24 timmar är ett dygn. Hur många dygn gäller frågan?'],[36,'Då räknade du med 12 timmar per dygn. Går solen ner någon gång?']],
    ['Hur många timmar är det på ett dygn?','Solen går aldrig ner. Räkna alla timmar i 3 dygn.'],
    '3 · 24 = 72 timmar. Solen är uppe även mitt i natten. Det kallas midnattssol.'),
  V('Vilket mönster visar tabellen om dagens längd i juni och december?', 'Skillnaden är störst längst norrut',
    [['Skillnaden är störst längst söderut','Räkna ut skillnaden för Malmö och för Kiruna. Vilken är störst?'],['Skillnaden är lika på alla orter','Hur mycket skiljer det mellan juni och december på varje ort?']],
    ['Hur mycket skiljer det mellan juni och december på varje ort?','Orterna står från söder till norr. Följ skillnaden nedåt i tabellen.'],
    'Skillnaden är 10,5 timmar i Malmö, 17 i Umeå och 24 i Kiruna. Den växer ju längre norrut man kommer.', ORTER),
  V('En klar dag i december skiner solen mitt på dagen. Ändå värmer den mycket mindre än i juni. Varför?', 'Solen står lågt på himlen',
    [['Solen är längre bort i december','När är jorden närmast solen: i januari eller i juli?'],['Solen är kallare under vintern','Har södra halvklotet också vinter i december? Vad säger det om solen?']],
    ['Hur högt står solen mitt på dagen i december?','När ljuset kommer snett sprids det ut över en större yta.'],
    'I december lutar norra halvklotet bort från solen. Solen står lågt, och ljuset kommer snett. Då värmer det mindre på varje plats.'),
  T('Jorden snurrar runt en tänkt linje från nordpolen till sydpolen. Vad heter linjen?', 'jordaxel', ['jordaxeln','jordens axel','axel','axeln','en axel'],
    [['ekvatorn','Ekvatorn går runt jordens mitt. Vad heter linjen från pol till pol?'],['ekvator','Ekvatorn går runt jordens mitt. Vad heter linjen från pol till pol?']],
    ['Vad kallas pinnen som ett hjul snurrar runt?','Sätt ihop ordet jord med namnet på det som ett hjul snurrar runt.'],
    'Linjen heter jordaxel. Den lutar och pekar åt samma håll hela året.', 'Vad snurrar ett hjul runt? Sätt ihop det med ordet jord.'),
  O('Följ dagarna i Sverige under ett år. Börja vid midsommar. Ordna stegen.',
    ['Dagarna blir längre igen under våren.','Dagarna är som längst.','Dagarna är som kortast.','Dagarna blir kortare under hösten.'], 'BDCA',
    ['Hur långa är dagarna vid midsommar?','Vilken årstid kommer efter sommaren? Vad händer med dagarna då?'],
    'Vid midsommar är dagarna längst (B). På hösten blir de kortare (D), på vintern är de kortast (C) och på våren blir de längre (A).',
    'Vad gäller vid midsommar? Och vilken årstid kommer sedan?'),
];
const D3 = [
  V('Jordaxeln lutar ungefär 23 grader. Tänk dig att den lutade dubbelt så mycket. Hur skulle det bli i Sverige?', 'Större skillnad mellan sommar och vinter',
    [['Mindre skillnad mellan sommar och vinter','Vad händer med skillnaden om axeln inte lutar alls? Vad händer om den lutar mer?'],['Sommar under hela året i hela landet','Skulle norra halvklotet fortfarande luta bort från solen en del av året?']],
    ['Vad är det som ger årstiderna?','Tänk först på en jord utan lutning. Öka sedan lutningen steg för steg.'],
    'Det är lutningen som ger årstiderna. Med mer lutning skulle Sverige luta ännu mer mot solen på sommaren och ännu mer bort från den på vintern.'),
  V('Noah har ritat jorden i juni och i december. Vad är fel i bilden?', 'Axeln pekar inte åt samma håll',
    [['Solen ska inte vara i mitten','Vad är det jorden går runt? Var ska solen då vara?'],['Axeln ska inte luta alls','Vad skulle hända med årstiderna om axeln stod rakt upp?']],
    ['Vad gäller för jordaxeln under hela året?','Jämför åt vilket håll N pekar på de två platserna.'],
    'Jordaxeln pekar åt samma håll hela året. I Noahs bild lutar N mot solen båda gångerna. Då skulle Sverige ha sommar i både juni och december.', BANA(1, -1, 'juni', 'dec')),
  V('Vilket faktum visar bäst att årstiderna inte beror på jordens avstånd till solen?', 'Chile har vinter när Sverige har sommar',
    [['Jorden går runt solen på ungefär ett år','Säger det något om varför det blir varmt eller kallt?'],['Solen är mycket större än jorden','Hjälper solens storlek oss att förstå sommar och vinter?']],
    ['Vad skulle hända på hela jorden om avståndet avgjorde?','Leta efter något som inte kan stämma om avståndet ger årstiderna.'],
    'Om avståndet avgjorde skulle hela jorden ha sommar samtidigt. Men Chile, på södra halvklotet, har vinter när Sverige har sommar.'),
  V('Bilden visar jorden en dag i december. X och Y är två platser. De streckade linjerna visar vägen när jorden snurrar. Var är dagen längst?', 'Vid Y',
    [['Vid X','Hur stor del av linjen genom X ligger i ljuset?'],['Lika lång vid X och Y','Jämför linjerna. Ligger lika stor del av dem i ljuset?']],
    ['Hur stor del av varje linje ligger på den ljusa sidan?','En plats har dag medan den är på den ljusa delen av sin linje.'],
    'Större delen av linjen genom Y ligger i ljuset, men bara en liten del av linjen genom X. Därför är dagen längst vid Y, på södra halvklotet.', JORDEN(1, [[55, 'X'], [-35, 'Y']], 'Tre streckade linjer går tvärs över jorden: ekvatorn, en linje genom X på norra halvklotet och en linje genom Y på södra halvklotet. Mer än hälften av linjen genom Y ligger på den ljusa sidan. Mindre än hälften av linjen genom X gör det.')),
  N('En vinterdag går solen upp klockan 8 och ner klockan 15. Hur många timmar av dygnet är solen nere?', 17,
    [[7,'7 timmar är solen uppe. Hur många timmar har hela dygnet?'],[9,'9 timmar är det från solnedgången till midnatt. Hur många timmar är solen nere före klockan 8?'],[23,'Då lade du ihop klockslagen. Hur många timmar är det från 8 till 15?']],
    ['Hur många timmar är solen uppe?','Dra bort de timmarna från hela dygnet.'],
    'Solen är uppe från 8 till 15, alltså 7 timmar. 24 − 7 = 17 timmar.'),
  V('Tabellen visar dagens längd på tre orter. Vilken ort ligger på södra halvklotet?', 'Ort 3',
    [['Ort 1','Är dagen längst i juni eller i december där? Vilken sommar är det?'],['Ort 2','Dagen är lika lång hela året där. Var på jorden är det så?']],
    ['När är dagarna långa: på sommaren eller på vintern?','På södra halvklotet är det sommar i december. Hur ska raden då se ut?'],
    'Ort 3 har längst dag i december, så där är det sommar då. Ort 1 ligger långt norrut. Ort 2 ligger vid ekvatorn.', TABELL('Dagens längd på tre orter', ['Ort','Juni','December'], [['Ort 1','21 h','4 h'],['Ort 2','12 h','12 h'],['Ort 3','9,5 h','15 h']])),
  V('En klass lyser med samma ficklampa på ett papper, från samma avstånd. Vad hjälper försöket oss att förstå om vintern?', 'Snett ljus sprids ut och värmer mindre',
    [['Snett ljus kommer från en svagare sol','Var det samma lampa båda gångerna? Vad ändrades?'],['En bred fläck ger mer ljus överallt','Lampan ger lika mycket ljus. Vad händer när det ska räcka till en större yta?']],
    ['Vad är lika och vad är olika de två gångerna?','Samma ljus ska räcka till en större fläck. Hur mycket får då varje del?'],
    'Lampan ger lika mycket ljus båda gångerna. När det kommer snett delas det på en större yta. På vintern står solen lågt, så ljuset kommer snett.', TABELL('Ficklampan på pappret', ['Lampan lyser','Ljusfläckens längd'], [['Rakt uppifrån','10 cm'],['Snett från sidan','25 cm']])),
  V('Sverige har en sommardag. Samtidigt är det både natt och vinter i Nya Zeeland. Vad beror det på?', 'Jordens snurr ger natten, lutningen ger vintern',
    [['Lutningen ger natten, jordens snurr ger vintern','Vad händer på ett dygn, och vad händer på ett år? Vilken orsak passar till vad?'],['Avståndet till solen ger både natten och vintern','Kan två platser på samma jord vara så olika långt från solen? Vad ger dag och natt?']],
    ['Vad gör att det blir natt, och vad gör att det blir vinter?','Ta en sak i taget. Natten hör till dygnet, vintern hör till året.'],
    'Nya Zeeland ligger nästan på andra sidan jorden, så där är det natt när Sverige har dag. Landet ligger på södra halvklotet, som lutar bort från solen under vår sommar.'),
  O('Det är december. Ordna platserna från kortast till längst dag.',
    ['En stad i södra Australien','Malmö i södra Sverige','En stad vid ekvatorn','Umeå i norra Sverige'], 'DBCA',
    ['Vilket halvklot lutar bort från solen i december?','I december blir dagarna kortare ju längre norrut man kommer. Hur blir det då söderut?'],
    'Umeå har kortast dag (D), sedan Malmö (B). Vid ekvatorn är dagen ungefär 12 timmar (C). I Australien är det sommar och dagen är längst (A).',
    'Vilken plats ligger längst norrut? Och var är det sommar i december?'),
];

/* ---------- Varmt och kallt (fysik-ak5-varmt-och-kallt) ---------- */
const VK1 = [
  V('Moa har kalla händer. Moa lägger handen på en varm katt. Åt vilket håll går värmen?', 'Från katten till handen',
    [['Från handen till katten','Vilken av dem är varmast?'],['Den går inte alls','Vad känner Moa i handen efter en stund?']],
    ['Vilken är varmast, katten eller handen?','Värmen börjar där det är varmast.'],
    'Katten är varmare än handen. Värme går från det varmare till det kallare, alltså från katten till handen.'),
  N('På morgonen är det 4 grader ute. På eftermiddagen är det 9 grader varmare. Hur många grader är det då?', 13, [[5,'Du har räknat 9 − 4. Blir det varmare eller kallare under dagen?'],[9,'Det är ändringen. Hur varmt var det från början?']],
    ['Blir talet större eller mindre när det blir varmare?','Börja på 4 och gå 9 steg uppåt.'],
    '4 + 9 = 13. Det är 13 grader på eftermiddagen.'),
  T('Vad heter saken som man mäter temperatur med?', 'termometer', ['termometern','en termometer','febertermometer'],
    [['temperatur','Det är det man mäter. Vad heter saken man mäter med?'],['grader','Grader är enheten. Vad heter själva saken?']],
    ['Vad använder man för att se om någon har feber?','Ordet börjar på termo och slutar på meter.'],
    'Saken heter termometer. Den visar temperaturen i grader.', 'Titta i ordlistan. Vad mäter man temperaturen med?'),
  V('Nils ska till skogen med en flaska varm saft. Vad ska Nils linda runt flaskan för att saften ska vara varm länge?', 'En tjock halsduk av ull',
    [['Ett tunt papper','Hur mycket stilla luft får plats i ett tunt papper?'],['En blöt handduk som har legat ute hela natten i kylan','Är handduken varmare eller kallare än saften?']],
    ['Vilket material håller mest luft stilla?','Tänk på vad du själv tar på dig när det är kallt.'],
    'Tjock ull har många små fickor med luft som står stilla. Då går värmen ut långsamt.'),
  O('Ordna från det kallaste till det varmaste.', ['Vatten som kokar.','En isbit från frysen.','En frisk människas kropp.','Luften i ett klassrum.'], 'BDCA',
    ['Vad är kallast av allt?','En kropp är ungefär 37 grader. Är klassrummet varmare eller kallare än så?'],
    'Isbiten är under 0 grader (B). Klassrummet är ungefär 20 (D), kroppen 37 (C) och kokande vatten 100 (A).', 'Vad är kallast? Jämför sedan klassrummet med din kropp.'),
  V('En glass ligger på en tallrik i solen. Den smälter. Varför?', 'Värme går in i glassen',
    [['Kylan rinner ut','Vad är det som flyttar sig, kyla eller värme?'],['Glassen ger bort sin värme till luften runt omkring','Är glassen varmare eller kallare än luften?']],
    ['Vilket är varmast, luften eller glassen?','Värmen går alltid till det som är kallare.'],
    'Luften och solen är varmare än glassen. Värme går in i glassen, och då smälter den.'),
  V('Ett rum är 20 grader. Tabellen visar tre muggar i rummet. Från vilken mugg går det värme till rummet?', 'Mugg C',
    [['Mugg A','Är 8 grader varmare eller kallare än rummet?'],['Mugg B','Vad händer när muggen och rummet har samma temperatur?']],
    ['Vilken mugg är varmare än rummet?','Jämför varje tal med 20.'],
    'Bara mugg C är varmare än 20 grader. Därför går värmen från mugg C till rummet.', TABELL('Tre muggar', ['Mugg','Temperatur'], [['A','8 grader'],['B','20 grader'],['C','45 grader']])),
  V('Idris vill veta vilken av två vantar som håller värmen bäst. Idris lägger en flaska med varmt vatten i varje vante. Vad måste vara lika?', 'Mängden vatten i flaskorna',
    [['Vantarnas material','Vad är det Idris vill jämföra?'],['Temperaturen i flaskorna efteråt','Kan man bestämma resultatet i förväg?']],
    ['Vad är det enda som ska skilja i testet?','Vantarna ska vara olika. Allt annat ska vara likadant.'],
    'Bara vantarna ska vara olika. Mycket vatten svalnar långsammare än lite vatten, så mängden måste vara lika.'),
  V('En mugg varmt te står kvar på bordet hela natten. Rummet är 21 grader. Hur varmt är teet på morgonen?', 'Ungefär 21 grader',
    [['Ungefär 0 grader','Kan teet bli kallare än rummet av sig själv?'],['Lika varmt som på kvällen','Vad har hänt med värmen under natten?']],
    ['Hur länge fortsätter värmen att gå ut från teet?','Värmen slutar gå när två saker är lika varma.'],
    'Värmen går från teet till rummet tills de har samma temperatur. Då är teet ungefär 21 grader.')
];

const VK2 = [
  V('Det är plusgrader ute. Några barn sätter en tjock vinterjacka på en snögubbe. Vad händer?', 'Den smälter långsammare',
    [['Den smälter snabbare','Har jackan någon egen värme?'],['Den smälter precis lika snabbt som utan jackan på sig','Vad gör jackan med värmen från luften?']],
    ['Varifrån kommer värmen som smälter snön?','Jackan bromsar värmen. Åt vilket håll går den här?'],
    'Luften är varmare än snön. Jackan bromsar värmen på väg in, så snögubben står kvar längre.'),
  T('Husväggar fylls med ett tjockt material, så att värmen stannar inne längre. Vad heter det att göra så?', 'isolera', ['isolering','isolerar','att isolera','isolerat'],
    [['värma','Materialet har ingen egen värme. Vad gör det i stället?'],['bygga','Det är en del av bygget. Vilket ord betyder att bromsa värmen?']],
    ['Vilket ord i ordlistan betyder att värmen går långsamt?','Ordet börjar på iso.'],
    'Det heter att isolera. Värmen går då långsammare genom väggen.', 'Titta i ordlistan. Vilket ord handlar om att bromsa värme?'),
  N('En kopp te svalnar från 70 grader till 58 grader på 4 minuter. Hur många grader svalnar den per minut, om det går lika snabbt hela tiden?', 3, [[12,'Det är hur mycket teet svalnade på alla minuterna. Hur mycket blir det på en?'],[48,'Du har räknat 12 · 4. Ska svaret bli större eller mindre än 12?']],
    ['Hur många grader svalnade teet på alla fyra minuterna?','Dela skillnaden lika på fyra minuter.'],
    '70 − 58 = 12 grader. 12 / 4 = 3 grader per minut.'),
  V('Två tunna tröjor ovanpå varandra kan vara varmare än en tröja som är lika tjock som båda. Varför?', 'Luft stannar mellan tröjorna',
    [['Två tröjor väger mer','Är det vikten som bromsar värmen?'],['Den yttre tröjan ger värme till den inre hela dagen','Varifrån kommer värmen från början?']],
    ['Vad finns i springan mellan tröjorna?','Tänk på vad ull och dun håller kvar i små fickor.'],
    'Mellan tröjorna finns luft som står nästan stilla. Den leder värme dåligt, så kroppens värme går ut långsammare.'),
  V('Tuva lägger en frusen kylklamp bredvid en ljummen flaska vatten i en väska. Vattnet blir kallare. Vad händer?', 'Värme går från vattnet till klampen',
    [['Kyla går från klampen till vattnet','Vad är det som kan flytta sig mellan två saker?'],['Värme går från klampen till vattnet','Vilken av dem är varmast?']],
    ['Vilken är varmast, flaskan eller klampen?','Det som blir kallare har gett bort något. Vad?'],
    'Vattnet är varmare än klampen. När värme går från vattnet till klampen blir vattnet kallare.'),
  V('Många kastruller av metall har handtag av plast. Varför?', 'Plast leder värme långsamt',
    [['Plast är alltid kall','Vad händer med plast som ligger i solen?'],['Metall kan inte bli varm på en spis som är på','Vad händer med själva kastrullen när maten kokar?']],
    ['Vad vill du inte ska hända när du tar i handtaget?','Jämför hur snabbt värme går genom metall och genom plast.'],
    'Värme går snabbt genom metall men långsamt genom plast. Därför kan man oftast hålla i handtaget.'),
  O('En grupp ska testa två material. Ordna det de gör.', ['De mäter en gång till efter tio minuter.','De häller lika mycket varmt vatten i burkarna och mäter.','De lindar in burkarna i var sitt material.','De räknar ut hur mycket varje burk har svalnat.'], 'CBAD',
    ['Vad bör vara klart innan det varma vattnet hälls i?','Vad behöver gruppen veta för att kunna räkna ut skillnaden?'],
    'Först lindar de in burkarna (C). Sedan häller de i vattnet och mäter (B), mäter igen (A) och räknar ut skillnaden (D).', 'Ska burkarna lindas in före eller efter att vattnet hälls i? Vad kommer allra sist?'),
  V('Tre flaskor med varmt vatten hade olika material runt sig. Diagrammet visar hur många grader de svalnade på en timme. Vilket material höll värmen bäst?', 'Ull',
    [['Plast','Betyder en lång stapel att flaskan höll värmen eller förlorade den?'],['Papper','Finns det en flaska som svalnade mindre?']],
    ['Är det bra eller dåligt att svalna många grader?','Den som håller värmen bäst har svalnat minst.'],
    'Flaskan med ull svalnade bara 6 grader. Därför höll ullen värmen bäst.', STAPLAR('Så mycket svalnade flaskorna', 'grader', 20, 5, [['Papper',14],['Ull',6],['Plast',17]])),
  V('Två likadana pizzor är lika varma. En ligger på en tallrik. En ligger i en stängd kartong. Den i kartongen är varm längst. Varför?', 'Kartongen bromsar värmen',
    [['Kartongen är varm själv','Hur varm är en kartong innan pizzan läggs i?'],['Pizzan på tallriken var mindre från början än den andra','Vad står det i frågan om pizzorna?']],
    ['Vad skiljer de två pizzorna åt?','Runt pizzan i kartongen finns stillastående luft.'],
    'Kartongen och luften i den bromsar värmen på väg ut. På tallriken går värmen fritt ut i rummet.')
];

const VK3 = [
  V('En grupp testar bomull och papper. Tabellen visar vad de gjorde. Burken med papper svalnade mest. Kan de säga att bomull är bäst?', 'Nej, vattenmängden var olika',
    [['Ja, siffrorna visar det','Läs raden om vatten. Är burkarna lika?'],['Nej, för tiden var olika för de två burkarna','Läs raden om tid en gång till.']],
    ['Hur många saker skiljer mellan burkarna?','I ett bra test ska bara materialet vara olika.'],
    'Både materialet och mängden vatten var olika. Lite vatten svalnar snabbare, så gruppen vet inte vad som gjorde skillnaden.', TABELL('Gruppens test', ['','Bomull','Papper'], [['Vatten','3 dl','1 dl'],['Tid','10 min','10 min'],['Starttemperatur','50 grader','50 grader']])),
  N('Två burkar är 50 grader från början. Efter en stund är burken med ull 44 grader och burken utan ull 35 grader. Hur många grader mer har burken utan ull svalnat?', 9, [[15,'Så mycket svalnade burken utan ull. Hur mycket svalnade den andra?'],[6,'Så mycket svalnade burken med ull. Vad är skillnaden mellan burkarna?']],
    ['Hur mycket har varje burk svalnat?','Räkna 50 − 44 och 50 − 35. Jämför sedan svaren.'],
    'Med ull: 50 − 44 = 6. Utan ull: 50 − 35 = 15. 15 − 6 = 9 grader mer.'),
  V('En reklam säger: ”Vår filt har egen värme!” Filten har ingen sladd och inget batteri. Vad gör filten egentligen?', 'Den håller kvar kroppens värme',
    [['Den gör ny värme','Vad skulle filten göra om den låg ensam i ett kallt rum?'],['Den suger in värme från rummet och ger den till dig','Vilken är varmast, kroppen eller rummet?']],
    ['Varifrån kommer värmen under filten?','Tänk dig filten utan någon under. Skulle den bli varm?'],
    'Kroppen är varmare än rummet. Filten bromsar kroppens värme på väg ut. Därför känns det varmt.'),
  V('Leo tar med iskallt vatten i en termos till stranden. Efter tre timmar är vattnet fortfarande kallt. Varför?', 'Termosen bromsar värmen utifrån',
    [['Termosen gör kyla','Finns det någon motor eller is i en termos?'],['En termos fungerar bara med varma drycker som te','Hur gick det med det kalla vattnet i frågan?']],
    ['Åt vilket håll vill värmen gå en varm dag på stranden?','En termos bromsar värme åt båda hållen.'],
    'Det är varmare utanför än i termosen. Väggarna bromsar värmen på väg in, så vattnet är kallt länge.'),
  V('Tabellen visar hur en skål soppa svalnar. Vad kan man se?', 'Soppan svalnar snabbast i början',
    [['Soppan svalnar lika mycket hela tiden','Räkna skillnaden mellan varje rad. Är den lika stor?'],['Soppan svalnar snabbast i slutet','Hur många grader svalnar den mellan 20 och 30 minuter?']],
    ['Hur mycket svalnar soppan mellan två rader?','Räkna 60 − 48, sedan 48 − 40 och sedan 40 − 35.'],
    'Soppan svalnar 12, sedan 8 och sedan 5 grader. När skillnaden mot rummet blir mindre går värmen långsammare.', TABELL('Soppan i skålen', ['Tid','Temperatur'], [['0 min','60 grader'],['10 min','48 grader'],['20 min','40 grader'],['30 min','35 grader']])),
  V('Två hus är lika varma inne. Det har snöat lika mycket på taken. På hus A ligger snön kvar. På hus B har den smält. Vilket tak håller värmen inne bäst?', 'Taket på hus A',
    [['Taket på hus B','Varifrån kom värmen som smälte snön?'],['De är lika bra','Varför är det då skillnad på snön?']],
    ['Vad behövs för att snö ska smälta?','Om värme går ut genom taket, vad händer med snön ovanpå?'],
    'På hus B gick värme ut genom taket och smälte snön. På hus A stannade mer av värmen inne.'),
  T('Elsa jämför två material. Allt är lika utom materialet: vatten, burk, tid och plats. Vad kallas ett sådant test?', 'rättvist', ['rättvist test','ett rättvist test','rattvist','rättvis'],
    [['lika','Det beskriver sakerna i testet. Vad kallas hela testet?'],['bra','Ja, men det finns ett särskilt ord. Vad kallas det när ingen får en fördel?']],
    ['Vad säger man om ett spel där alla har samma chans?','Ordet i ordlistan börjar på rätt.'],
    'Det kallas ett rättvist test. Då vet Elsa att det är materialet som gör skillnaden.', 'Titta i ordlistan. Vad kallas ett test där bara en sak ändras?'),
  O('Fyra kärl får lika mycket vatten på 60 grader. Ordna från det som svalnar snabbast till det som svalnar långsammast.', ['En termos med lock.','En tunn mugg utan lock.','En tunn mugg med lock.','En tunn mugg med lock och en tjock yllestrumpa.'], 'BCDA',
    ['Vilket kärl har inget alls som bromsar värmen?','Räkna vad varje kärl har som hjälper: lock, ull eller dubbla väggar med tomrum.'],
    'Muggen utan lock svalnar snabbast (B). Ett lock hjälper (C), ull hjälper mer (D), och termosen är bäst (A).', 'Vilket kärl har minst skydd? Vilket är gjort för att hålla värmen i många timmar?'),
  V('Hugo har en väska som håller värmen kvar. Hugo lägger varm mat och glass tätt ihop i den. Vad händer?', 'Glassen får värme av maten',
    [['Båda håller sig som de är','Väskan bromsar värmen genom väggen. Vad händer inne i väskan?'],['Maten blir varmare av att ligga bredvid den kalla glassen','Åt vilket håll går värmen mellan maten och glassen?']],
    ['Vad skiljer maten och glassen åt?','Väskan stoppar värme som ska ut eller in. Den stoppar inte värme mellan sakerna i den.'],
    'Värme går från maten till glassen. Glassen smälter och maten svalnar. De behöver ligga i var sin väska.')
];

omrade({ arskurs:'5', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak5-fa-lampan-att-lysa', spar:1, uppgift:E1[0] },
    { del:'fysik-ak5-hur-fardas-ljud', spar:1, uppgift:J1[3] },
    { del:'fysik-ak5-varmt-och-kallt', spar:1, uppgift:VK1[5] },
    { del:'fysik-ak5-fa-lampan-att-lysa', spar:2, uppgift:E2[1] },
    { del:'fysik-ak5-hur-fardas-ljud', spar:2, uppgift:J2[1] },
    { del:'fysik-ak5-dag-natt-arstider', spar:2, uppgift:D2[0] },
    { del:'fysik-ak5-varmt-och-kallt', spar:3, uppgift:VK3[0] },
    { del:'fysik-ak5-dag-natt-arstider', spar:3, uppgift:D3[2] }
  ],
  delar:{
    'fysik-ak5-fa-lampan-att-lysa': {
      titel:'Få lampan att lysa',
      forklaring:[
        'En lampa lyser när [[ström]] går genom den. Strömmen behöver en hel väg: från batteriets ena [[pol]], genom lampan och tillbaka till den andra polen. En sådan väg kallas [[elektrisk krets]].',
        'När vägen är hel är det en [[sluten krets]]. Finns det ett [[glapp]] är kretsen öppen, och ingen ström går. En [[strömbrytare]] stänger och öppnar kretsen. Lampan förbrukar inte strömmen: lika mycket går ut som in. Det är energin i batteriet som tar slut.',
        'Metaller är [[ledare]]. De leder ström. Plast, gummi, glas och torrt trä är [[isolatorer|isolator]]. De leder inte ström. En sladd har metall inuti och plast utanpå.',
        'Bygga kretsar gör ni i klassrummet med läraren, bara med små batterier. Koppla aldrig en sladd direkt mellan batteriets poler. Då blir sladden och batteriet heta. Rör aldrig vägguttag eller trasiga sladdar. Säg till en vuxen.'],
      exempel:{ titel:'Exempel: Pannlampan som slocknade', steg:[
        'Sara har en pannlampa med batteri. Plötsligt slocknar den.',
        'Sara och en vuxen öppnar luckan. Batteriet har glidit, så att den ena polen inte rör vid metallbiten i lampan.',
        'Det är ett glapp. Kretsen är öppen, och ingen ström går.',
        'De skjuter batteriet på plats. Nu är kretsen sluten igen, och lampan lyser.'] },
      ord:{ 'ström':'Elektrisk ström är el som rör sig genom till exempel en sladd.', 'pol':'Batteriet har två poler: pluspolen (+) och minuspolen (−).', 'elektrisk krets':'En väg där ström kan gå runt.', 'sluten krets':'En krets utan glapp, där strömmen kan gå hela vägen runt.', 'glapp':'Ett mellanrum där kretsen är bruten.',
        'strömbrytare':'En knapp som stänger eller öppnar en krets.', 'ledare':'Ett material som leder ström, till exempel metall.', 'isolator':'Ett material som inte leder ström, till exempel plast.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ uppgift:'Nora har byggt en krets av ett batteri, en lampa och två sladdar. Lampan lyser inte. Förklara vad som kan vara fel och varför lampan då inte lyser. Skriv 4–7 meningar.',
        checklista:['Jag nämner minst två saker som kan vara fel.','Jag använder orden krets och ström.','Jag skriver vad Nora kan prova.','Jag har skrivit 4–7 meningar.'],
        exempel:'En lampa lyser bara om kretsen är sluten. Därför kan Nora först titta efter …',
        modell:{
          1:'En sladd kan ha lossnat. Då är det ett glapp i kretsen. Ingen ström går, så lampan lyser inte. Batteriet kan också vara slut. Nora kan sätta fast sladden eller prova ett nytt batteri.',
          2:'Lampan lyser bara om strömmen kan gå hela vägen runt i kretsen. Kanske har en sladd lossnat, så att det är ett glapp. Det kan också vara så att båda sladdarna sitter på samma pol. Då går det inte heller någon ström genom lampan. Nora kan följa vägen med fingret från den ena polen till den andra. Om vägen är hel kan Nora prova ett nytt batteri.',
          3:'För att lampan ska lysa måste kretsen vara sluten. Ett glapp var som helst stoppar strömmen i hela kretsen, till exempel om en klämma bara rör vid plasten på en sladd. Plast är en isolator, så strömmen kommer inte fram till metallen. Lampan kan också vara trasig, och då är vägen bruten inuti den. Nora kan byta en del i taget: först batteriet, sedan lampan och sist sladdarna. Om lampan börjar lysa efter ett byte vet Nora var felet satt.' } } },
    'fysik-ak5-hur-fardas-ljud': {
      titel:'Hur färdas ljud?',
      forklaring:[
        '[[Ljud]] börjar med att något gör en [[vibration]]. Allt är byggt av mycket små [[partiklar|partikel]]. De knuffar på varandra och för vibrationen vidare. I örat får den [[trumhinnan|trumhinna]] att vibrera, och då hör vi.',
        'Ljud kan gå genom en [[gas]], en [[vätska]] och ett [[fast material]]. I ett [[tomrum]] finns inga partiklar. Där kan ljud inte gå.',
        'På en sekund går ljudet ungefär 340 meter i luft, 1 500 meter i vatten och 5 000 meter i stål. I fasta material sitter partiklarna tätt och är bundna till varandra. Därför går ljudet ofta snabbast där.',
        'Ljus är mycket snabbare än ljud. Därför ser vi en blixt innan vi hör knallen. När det åskar är det tryggast att vara inomhus.'],
      exempel:{ titel:'Exempel: Gitarren', steg:[
        'Omar drar i en sträng på en gitarr. Strängen vibrerar.',
        'Gitarrens trä börjar också vibrera. Träet är ett fast material.',
        'Träet knuffar på luften. Partiklarna i luften för vibrationen vidare.',
        'Trumhinnan i Omars öra vibrerar. Omar hör tonen.'] },
      ord:{ 'ljud':'Vibrationer som förs vidare genom ett material och som vi kan höra.', 'vibration':'En snabb, liten rörelse fram och tillbaka.', 'partikel':'En mycket liten del. Allt är byggt av partiklar.', 'trumhinna':'En tunn hinna i örat som vibrerar när ljud kommer fram.',
        'gas':'Ett ämne där partiklarna är långt isär, till exempel luft.', 'vätska':'Ett ämne som rinner, till exempel vatten. Partiklarna är nära varandra.', 'fast material':'Något som behåller sin form, till exempel trä och stål. Partiklarna sitter tätt ihop.', 'tomrum':'En plats där det inte finns några partiklar.' },
      antal:8, spar:{ 1:J1, 2:J2, 3:J3 },
      skriv:{ uppgift:'En val sjunger i havet. En annan val långt bort hör sången. Förklara hur ljudet kommer fram, och varför sången inte skulle höras genom ett tomrum. Skriv 4–7 meningar.',
        checklista:['Jag använder orden vibration och partiklar.','Jag skriver vad ljudet går genom.','Jag förklarar varför ljud inte kan gå genom ett tomrum.','Jag har skrivit 4–7 meningar.'],
        exempel:'När valen sjunger börjar vattnet runt den att …',
        modell:{
          1:'Valen gör en vibration i vattnet. Vattnet har partiklar. Partiklarna knuffar på varandra och för ljudet vidare. Så kommer sången till den andra valen. I ett tomrum finns inga partiklar, så där hörs ingen sång.',
          2:'När valen sjunger börjar vattnet runt den vibrera. En vibration förs vidare från partikel till partikel genom vattnet. Till sist når vibrationen den andra valens öra. Vatten är en vätska, men ljudet behöver ingen luft för att komma fram. I ett tomrum finns inga partiklar som kan vibrera. Därför skulle sången inte höras där.',
          3:'Valens sång börjar som en vibration. Partiklarna i vattnet knuffar på varandra, så att vibrationen förs vidare. Varje partikel rör sig bara lite fram och tillbaka, men ljudet kan gå mycket långt. I vatten går ljudet ungefär 1 500 meter på en sekund, och det är mer än fyra gånger så fort som i luft. Därför når sången snabbt fram till den andra valen. Ett tomrum saknar partiklar. Då finns det inget som kan föra vibrationen vidare, hur starkt valen än sjunger.' } } },
    'fysik-ak5-varmt-och-kallt': {
      titel:'Varmt och kallt',
      forklaring:[
        '[[Värme]] går alltid från det som är varmare till det som är kallare. Den går tills båda har samma [[temperatur]].',
        'Kyla är inget som flyttar sig. När du håller i en snöboll går värme från handen till snön. Därför känns handen kall.',
        'Vi mäter temperatur i grader med en [[termometer]].',
        'Ull, dun och bubbelplast håller luften stilla i små fickor. Då går värmen långsamt. Det kallas att [[isolera]]. En jacka har ingen egen värme, men den håller kvar din. Samma material kan hålla kalla saker kalla.'
      ],
      exempel:{ titel:'Exempel: Varför blir sängen varm?', steg:[
        'Kim lägger sig i en kall säng. Efter en stund är det varmt under täcket.',
        'Vad är varmast? Kim är 37 grader. Sängen är ungefär 18 grader.',
        'Åt vilket håll går värmen? Från Kim till sängen och luften under täcket.',
        'Varför stannar värmen? Täcket är fullt av luft som står stilla. Det isolerar, så att värmen går ut långsamt.'] },
      ord:{ 'värme':'Energi som går från något varmare till något kallare.', 'temperatur':'Hur varmt något är. Mäts i grader.', 'termometer':'Saken man mäter temperatur med.', 'isolera':'Att göra så att värme går långsamt.', 'rättvist test':'Ett test där bara en sak ändras och resten är lika.', 'material':'Det som en sak är gjord av, till exempel ull eller plast.', 'termos':'En flaska med dubbla väggar som bromsar värme.' },
      antal:8, spar:{ 1:VK1, 2:VK2, 3:VK3 },
      skriv:{
        uppgift:'En yngre kusin säger: ”Lägg inte filten runt glassen, då blir den varm!” Skriv ett svar till kusinen. Förklara åt vilket håll värmen går och vad filten gör. Skriv 5–8 meningar.',
        checklista:['Jag skriver åt vilket håll värmen går.','Jag förklarar vad filten gör.','Jag använder ordet isolera eller förklarar vad det betyder.','Jag har skrivit 5–8 meningar.'],
        exempel:'Filten har ingen egen värme. Värmen går från …',
        modell:{
          1:'Hej! Filten är inte varm själv. Luften är varmare än glassen. Därför går värmen från luften till glassen. Filten bromsar värmen. Då är glassen kall längre.',
          2:'Hej! Jag förstår att du tänker så, för en filt gör dig varm. Men filten har ingen egen värme. Värme går alltid från det varmare till det kallare. Nu är luften varmare än glassen, så värmen vill gå in i glassen. Filten isolerar, alltså bromsar den värmen. Därför smälter glassen långsammare.',
          3:'Hej! En filt känns varm på dig, men det är din egen värme som stannar kvar. Filten har små fickor med luft som står stilla. Genom den luften går värmen långsamt, och det kallas att isolera. Värme går alltid från det varmare till det kallare. När filten ligger runt dig bromsar den värmen på väg ut. När den ligger runt glassen bromsar den värmen på väg in. Till slut smälter glassen ändå, men det tar längre tid.'
        }
      }
    },
    'fysik-ak5-dag-natt-arstider': {
      titel:'Dag, natt och årstider',
      forklaring:[
        'Jorden snurrar runt sin [[jordaxel]]. Ett varv tar ett [[dygn]], ungefär 24 timmar. Den halva som är vänd mot solen har dag. Den andra halvan har natt. Solen ser ut att röra sig över himlen, men det är jorden som snurrar.',
        'Jorden går också runt solen. Det varvet tar ett [[år]]. Jordaxeln lutar och pekar åt samma håll hela året.',
        'I juni lutar [[norra halvklotet]] mot solen. Då står solen högt i Sverige, och dagarna är långa. Det är sommar. I december lutar det bort från solen, och vi har vinter. På [[södra halvklotet]] är det tvärtom. Vid [[ekvatorn]] är dagen ungefär 12 timmar hela året.',
        'Avståndet till solen ger inte årstiderna. Jorden är faktiskt längst från solen i början av juli. Titta aldrig rakt mot solen, inte ens med solglasögon. Det kan skada ögonen.'],
      exempel:{ titel:'Exempel: Ett samtal till Japan', steg:[
        'Samir ringer en kusin i Japan en vinterdag. Klockan är 16 i Sverige, och det är snart kväll.',
        'Kusinen säger att klockan är 24 i Japan. Där är det mitt i natten.',
        'Japan ligger österut och snurrar därför in i mörkret före Sverige.',
        'Jorden fortsätter att snurra. Åtta timmar senare är det midnatt i Sverige också.'] },
      ord:{ 'jordaxel':'En tänkt linje genom jorden från nordpolen till sydpolen. Jorden snurrar runt den.', 'dygn':'En dag och en natt tillsammans, ungefär 24 timmar.', 'år':'Tiden det tar för jorden att gå ett varv runt solen, ungefär 365 dagar.', 'norra halvklotet':'Jordens norra halva. Där ligger Sverige.', 'södra halvklotet':'Jordens södra halva. Där ligger till exempel Australien.', 'ekvatorn':'En tänkt linje runt jordens mitt. Den delar jorden i två halvor.' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ uppgift:'Samir i Sverige och Lucia i Chile pratar på video i december. Hos Samir är det vinter, men Lucia har sommar. Chile ligger på södra halvklotet. Förklara varför de har olika årstider. Skriv 4–7 meningar.',
        checklista:['Jag skriver att jordaxeln lutar.','Jag skriver vilket halvklot som lutar mot solen i december.','Jag skriver något om dagarnas längd eller hur högt solen står.','Jag har skrivit 4–7 meningar.'],
        exempel:'Jordaxeln lutar. I december …',
        modell:{
          1:'Jordaxeln lutar. I december lutar norra halvklotet bort från solen. Då har Samir korta dagar och vinter. Södra halvklotet lutar mot solen. Därför har Lucia sommar.',
          2:'Jordaxeln lutar åt samma håll hela året. I december lutar norra halvklotet bort från solen. I Sverige står solen då lågt, och dagarna är korta. Samtidigt lutar södra halvklotet mot solen. I Chile står solen högt och är uppe länge. Därför har Lucia sommar när Samir har vinter.',
          3:'De har olika årstider därför att jordaxeln lutar. Under december lutar södra halvklotet mot solen. Då får Chile långa dagar, och solen står högt, så att ljuset värmer mer på varje plats. Sverige ligger på norra halvklotet, som då lutar bort från solen. Där är dagarna korta, och ljuset kommer snett. Avståndet till solen kan inte vara orsaken, för Sverige och Chile är på samma jord och nästan lika långt från solen. Ett halvår senare är det tvärtom.' } } },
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
/* ---------- Figurer: pendeln ---------- */
/* PENDEL: snöret är 112 px och vinkeln 28 grader. A längst till vänster, B längst ner, C längst till höger. */
const PENDEL = (() => { const L = 112, g = 28 * Math.PI / 180, px = 150, py = 18, r = 11, r1 = v => Math.round(v * 10) / 10, dx = L * Math.sin(g), dy = L * Math.cos(g), P = [[px - dx, py + dy, 'A', -20, 5], [px, py + L, 'B', 0, 30], [px + dx, py + dy, 'C', 20, 5]];
  return { figure:`<svg viewBox="0 0 300 172" role="img" aria-label="En pendel hänger från ett fäste. Vikten är ritad på tre ställen: A längst ut till vänster, B längst ner i mitten och C längst ut till höger."><line x1="100" y1="${py}" x2="200" y2="${py}" stroke="currentColor" stroke-width="5"/>${P.map(([x, y, n, a, b], i) => { const k = (L - r) / L; return `<line x1="${px}" y1="${py}" x2="${r1(px + (x - px) * k)}" y2="${r1(py + (y - py) * k)}" stroke="currentColor" stroke-width="2"${i ? ' stroke-dasharray="5 4"' : ''}/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" ${i ? 'fill="none"' : 'style="fill:var(--n-terracotta-soft)"'} stroke="currentColor" stroke-width="2"/><text x="${r1(x + a)}" y="${r1(y + b)}" text-anchor="middle" style="font-weight:700">${n}</text>`; }).join('')}</svg>` }; })();
/* MATTEN: tre mått från fästet: till viktens överkant, mitt och underkant */
const MATTEN = (() => { const y0 = 20, c = 130, r = 20, m = [[60, c - r, '1'], [205, c, '2'], [255, c + r, '3']];
  return { figure:`<svg viewBox="0 0 300 184" role="img" aria-label="En pendel som hänger rakt ner. Tre mått börjar vid fästet. Mått 1 slutar vid viktens överkant. Mått 2 slutar vid viktens mitt. Mått 3 slutar vid viktens underkant."><line x1="100" y1="${y0}" x2="160" y2="${y0}" stroke="currentColor" stroke-width="5"/><line x1="130" y1="${y0}" x2="130" y2="${c - r}" stroke="currentColor" stroke-width="2"/><circle cx="130" cy="${c}" r="${r}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><circle cx="130" cy="${c}" r="2.5" fill="currentColor"/>${m.map(([x, y, n]) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="2"/><line x1="${x - 7}" y1="${y0}" x2="${x + 7}" y2="${y0}" stroke="currentColor" stroke-width="2"/><line x1="${x - 7}" y1="${y}" x2="${x + 7}" y2="${y}" stroke="currentColor" stroke-width="2"/><line x1="${x < 130 ? x + 7 : x - 7}" y1="${y}" x2="130" y2="${y}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/><text x="${x}" y="13" text-anchor="middle" style="font-weight:700">${n}</text>`).join('')}</svg>` }; })();

/* ---------- Pendeln (fysik-ak5-pendeln) ---------- */
/* Tiderna är räknade för en enkel pendel med små utslag och 9,82 m/s², avrundade till hela eller tiondels sekunder. Små mätfel är inlagda.
   Tio svängningar: 16 cm 8,0 s · 25 cm 10,0 s · 30 cm 11,0 s · 36 cm 12,0 s · 40 cm 12,7 s · 49 cm 14,0 s · 60 cm 15,5 s · 64 cm 16,0 s · 100 cm 20,1 s · 120 cm 22,0 s */
const TRE = STAPLAR('Tid för tio svängningar', 'sekunder', 20, 5, [['16 cm',8],['36 cm',12],['64 cm',16]]);
const P1 = [
  V('Vikten släpps vid A. När har pendeln gjort en hel svängning?', 'När vikten är tillbaka vid A',
    [['När vikten kommer fram till C','Då har pendeln svängt åt ena hållet. Vad är kvar?'],['När vikten passerar B första gången','Hur stor del av vägen fram och tillbaka har vikten gått då?']],
    ['Vad menas med en hel svängning: bara fram, eller fram och tillbaka?','Följ vikten med fingret från A tills den är där den började.'],
    'En hel svängning är fram och tillbaka: från A till C och hela vägen tillbaka till A.', PENDEL),
  V('Bilden visar tre mått. Vilket mått ska man använda för pendelns längd?', 'Mått 2',
    [['Mått 1','Var slutar mått 1? Är det mitt i vikten?'],['Mått 3','Var slutar mått 3? Är det mitt i vikten?']],
    ['Var på vikten ska längden sluta?','Titta på pricken i vikten. Vilket mått slutar i samma höjd som den?'],
    'Pendelns längd är från fästet till mitten av vikten. Det är mått 2.', MATTEN),
  N('En lång pendel gör tio svängningar på 20 sekunder. Hur många sekunder tar en svängning?', 2,
    [[200,'Tar en svängning längre eller kortare tid än tio svängningar?'],[10,'10 är antalet svängningar. Hur ska de 20 sekunderna delas upp?'],[20,'20 sekunder är tiden för alla tio. Hur lång tid blir det för en?']],
    ['Tar en svängning längre eller kortare tid än tio?','Dela tiden lika på tio svängningar.'],
    '20 / 10 = 2. En svängning tar 2 sekunder.'),
  V('Diagrammet visar tre pendlar med olika längd. Vilken pendel gör tio svängningar på kortast tid?', 'Den på 16 cm',
    [['Den på 36 cm','Finns det en stapel som är kortare?'],['Den på 64 cm','Betyder en lång stapel kort tid eller lång tid?']],
    ['Vad visar staplarna: längd eller tid?','Den kortaste stapeln visar den kortaste tiden.'],
    'Pendeln på 16 cm gör tio svängningar på 8 sekunder. Det är kortast tid av de tre.', TRE),
  V('Liam startar och stoppar alltid klockan lite för sent eller för tidigt. Liam vill veta tiden för en svängning. Vilket sätt ger säkrast svar?', 'Mäta tio svängningar och dela med tio',
    [['Mäta en svängning men titta mycket noga','Går en svängning långsamt nog för att man ska hinna trycka exakt rätt?'],['Räkna sekunderna tyst i huvudet i stället','Blir det säkrare att räkna i huvudet än med en klocka?']],
    ['Vad händer med ett litet fel om det delas upp på många svängningar?','Felet när man trycker är ungefär lika stort, hur länge man än mäter.'],
    'Felet när Liam trycker delas upp på tio svängningar. Då blir det mycket mindre för varje svängning.'),
  T('En gunga hänger i kedjor. Ett lod hänger i ett snöre. Båda kan svänga fram och tillbaka. Vad kallas en sak som hänger och svänger så?', 'pendel', ['en pendel','pendeln','pendlar'],
    [['svängning','Svängningen är rörelsen fram och tillbaka. Vad kallas saken som svänger?'],['gunga','En gunga är ett exempel. Vad är det gemensamma ordet för gungan och lodet?']],
    ['Vad har en gunga och en vikt i ett snöre gemensamt?','En del gamla klockor har en sådan som svänger.'],
    'Det kallas pendel. En pendel är en vikt som hänger och svänger fram och tillbaka.', 'Tänk på en gammal golvklocka. Vad är det som svänger i den?'),
  V('En klass hänger olika många likadana kulor i samma punkt på en pendel. Längden är 49 cm hela tiden. Vad visar tabellen?', 'Tiden är nästan lika',
    [['Fler kulor ger längre tid','Jämför raderna för 1 och 3 kulor. Blev tiden längre?'],['Fler kulor ger kortare tid','Jämför raderna för 1 och 2 kulor. Blev tiden kortare?']],
    ['Hur mycket skiljer det mellan tiderna?','En skillnad på en tiondels sekund kan bero på när man tryckte på stoppuret.'],
    'Tiderna är 14,0, 14,1 och 14,0 sekunder. Skillnaden är så liten att den kan vara ett mätfel. Vikten ändrar inte tiden.', TABELL('Tid för tio svängningar', ['Antal kulor','Tid'], [['1','14,0 s'],['2','14,1 s'],['3','14,0 s']])),
  O('Ett par ska mäta tiden för tio svängningar i klassrummet. I vilken ordning gör de stegen?',
    ['Stoppa uret när den tionde svängningen är klar.','Dra vikten lite åt sidan.','Skriv upp tiden.','Släpp vikten och starta stoppuret samtidigt.'], 'BDAC',
    ['Vad måste göras innan vikten kan släppas?','Tiden går att skriva upp först när uret har stannat.'],
    'Vikten dras åt sidan (B). Den släpps när uret startar (D). Uret stoppas efter tio svängningar (A), och tiden skrivs upp (C).',
    'Var är vikten innan den släpps? Och när vet paret vilken tid det blev?'),
  N('Hur många sekunder längre tid tar tio svängningar med pendeln på 64 cm än med pendeln på 16 cm?', 8,
    [[16,'16 sekunder är hela tiden för 64 cm. Hur lång tid tog den på 16 cm?'],[4,'Då jämförde du med 36 cm. Vilken stapel gäller 16 cm?'],[48,'48 är skillnaden i centimeter. Vad visar staplarna?'],[24,'Då lade du ihop tiderna. Hur räknar man ut en skillnad?']],
    ['Vilka två staplar ska du jämföra?','Läs av tiderna. Räkna den längsta minus den kortaste.'],
    '64 cm tog 16 sekunder och 16 cm tog 8 sekunder. 16 − 8 = 8 sekunder.', TRE),
];
const P2 = [
  N('Noah säger ”ett” redan när vikten släpps. Sedan räknar Noah upp ett steg varje gång vikten är tillbaka och stoppar klockan vid ”tio”. Hur många hela svängningar har pendeln gjort?', 9,
    [[10,'Hade pendeln svängt någon gång när Noah sa ”ett”?'],[11,'Började Noah räkna för tidigt eller för sent?']],
    ['Hur många svängningar har pendeln gjort när Noah säger ”ett”?','Vid ”två” har pendeln gjort en svängning. Vid ”tre” har den gjort två.'],
    'Noah sa ”ett” innan pendeln hade svängt. Vid ”tio” har den gjort 9 svängningar. Säg ”noll” när vikten släpps, så blir det rätt.'),
  V('Ett par mäter tio svängningar fyra gånger med samma pendel. Vad är en rimlig förklaring till försök 3?', 'De stoppade efter nio svängningar',
    [['Pendeln blev trött efter två försök','Vad visar försök 4? Hade tiden ändrats även då?'],['Vikten blev tyngre av att svänga','Kan en vikt bli tyngre av att svänga? Påverkar vikten tiden?']],
    ['Är tiden i försök 3 längre eller kortare än de andra?','En svängning tar ungefär 1,6 sekunder. Jämför med hur mycket som fattas i försök 3.'],
    'I försök 3 fattas ungefär 1,6 sekunder. Det är lika mycket som en svängning. Paret räknade troligen fel och bör mäta en gång till.', TABELL('Tid för tio svängningar', ['Försök','Tid'], [['1','16,0 s'],['2','15,9 s'],['3','14,4 s'],['4','16,1 s']])),
  V('En klass har mätt tre pendlar. Vilken tid är rimligast för en pendel på 64 cm?', 'Ungefär 16 s',
    [['Ungefär 12 s','Ska tiden vara kortare eller längre än för 49 cm?'],['Ungefär 22 s','Ska tiden vara kortare eller längre än för 100 cm?']],
    ['Mellan vilka två rader i tabellen hamnar 64 cm?','Längre pendel ger längre tid. Tiden måste ligga mellan de två radernas tider.'],
    '64 cm är mellan 49 och 100 cm. Tiden ska vara mellan 14 och 20 sekunder. Av de tre passar bara ungefär 16.', TABELL('Tid för tio svängningar', ['Längd','Tid'], [['25 cm','10 s'],['49 cm','14 s'],['100 cm','20 s']])),
  V('Nora har en pendel med en kula i ett snöre. Nora vill att varje svängning ska ta längre tid. Vad ska Nora göra?', 'Göra snöret längre',
    [['Göra snöret kortare','Svänger en kort pendel på kort eller lång tid?'],['Byta till en tyngre kula','Vad händer med tiden när bara vikten ändras?']],
    ['Vad är det som påverkar tiden för en svängning?','Jämför en kort gunga med en lång. Vilken svänger långsammast?'],
    'En längre pendel tar längre tid på sig för varje svängning. Kulans vikt ändrar inte tiden.'),
  V('Två par mäter tio svängningar med varsin pendel på 36 cm. Det ena paret får 12,0 sekunder och det andra 12,2 sekunder. Vad är rimligast att tro?', 'Skillnaden är troligen ett mätfel',
    [['Paret med 12,2 har en tyngre kula','Påverkar kulans vikt tiden?'],['Paret med 12,0 har räknat fel','Hur stor skulle skillnaden bli om någon räknade bort en hel svängning?']],
    ['Är skillnaden stor eller liten?','Det tar lite tid att trycka på stoppuret. Hur stor skillnad kan det ge?'],
    'Skillnaden är bara 0,2 sekunder på tio svängningar. Så mycket kan det skilja när man trycker på stoppuret. Pendlarna svänger ungefär lika snabbt.'),
  N('Sara mäter tio svängningar tre gånger och får 12,1, 12,0 och 11,9 sekunder. Ungefär hur många sekunder tar en svängning? Svara med en decimal.', 1.2,
    [[12,'12 sekunder är tiden för tio svängningar. Hur lång tid blir det för en?'],[120,'Tar en svängning längre eller kortare tid än tio?'],[0.12,'Då delade du med 100. Hur många svängningar mätte Sara varje gång?'],[36,'Då lade du ihop alla försöken. Hur lång tid tog ungefär ett försök?']],
    ['Vilket tal ligger mitt bland Saras tre tider?','Dela den tiden på antalet svängningar.'],
    'Tiderna är ungefär 12 sekunder. 12 / 10 = 1,2. En svängning tar ungefär 1,2 sekunder.'),
  V('En klass undrar om vikten påverkar tiden. De byter från en liten kula till en mycket större, i samma snöre. Varför måste de mäta pendelns längd igen?', 'Den stora kulans mitt hamnar längre ner',
    [['Den stora kulan svänger alltid snabbare','Är det redan bevisat, eller är det just det klassen undersöker?'],['Den stora kulan gör stoppuret långsammare','Kan kulan påverka stoppuret? Vad mer på pendeln kan ha ändrats?']],
    ['Mellan vilka två punkter mäter man pendelns längd?','Tänk dig den lilla och den stora kulan i samma snöre. Var är mitten på dem?'],
    'Längden mäts till kulans mitt. I en stor kula är mitten längre från snörets ände. Då ändras både vikten och längden, om man inte gör snöret lite kortare.'),
  T('Ett par mäter samma pendel tre gånger. Tiderna skiljer sig lite, fast inget har ändrats. Vad kallas små fel som kommer när man mäter? Ordet börjar på mät.', 'mätfel', ['ett mätfel','mätfelet','mätfelen','mät fel','mätosäkerhet','mätosäkerheten'],
    [['mätning','Mätningen är det paret gör. Vad kallas det som inte blir exakt?'],['mätare','En mätare är ett verktyg. Vad kallas det som inte blir exakt?']],
    ['Vad är det som gör att två mätningar av samma sak inte blir exakt lika?','Sätt ihop mät med ett ord för något som inte är rätt.'],
    'Det kallas mätfel. Mätfel går aldrig att få bort helt, men de blir mindre om man mäter noga och flera gånger.', 'Ordet är sammansatt av mät och ett kort ord. Vad kallas något som inte är rätt?'),
  O('Fyra pendlar svänger med små svängningar. Ordna dem från kortast till längst tid för en svängning.',
    ['Snöre med liten kula, längd 90 cm','Snöre med tung kula, längd 40 cm','Snöre med tung kula, längd 60 cm','Snöre med liten kula, längd 20 cm'], 'DBCA',
    ['Vilken av de två upplysningarna påverkar tiden?','Bortse från det som inte spelar roll. Ordna sedan efter det andra.'],
    'Vikten ändrar inte tiden. Det gör längden: 20, 40, 60 och 90 cm.',
    'Ordnade du efter kulan eller efter längden? Vilket av dem ändrar tiden?'),
];
const P3 = [
  V('En klass har mätt tre pendlar. Vilka två ska man jämföra för att se om vikten påverkar tiden?', 'Pendel 2 och 3',
    [['Pendel 1 och 2','Hur många saker skiljer sig mellan pendel 1 och 2?'],['Pendel 1 och 3','Är kulorna olika många? Vad är det då som skiljer sig?']],
    ['Vad ska vara olika, och vad ska vara lika?','Leta efter två rader med samma längd men olika många kulor.'],
    'Pendel 2 och 3 är lika långa men har olika många kulor. Tiden är densamma, så vikten påverkar inte.', TABELL('Tid för tio svängningar', ['Pendel','Längd och kulor','Tid'], [['1','36 cm, 1 kula','12,0 s'],['2','64 cm, 3 kulor','16,0 s'],['3','64 cm, 1 kula','16,0 s']])),
  N('Titta på paren i tabellen. I varje par är tiden dubbelt så lång för den långa pendeln. Hur många gånger så lång är den långa pendeln som den korta?', 4,
    [[2,'Det är tiden som är 2 gånger så lång. Hur många gånger får 16 cm plats i 64 cm?'],[48,'48 är skillnaden i centimeter. Hur många gånger får 16 plats i 64?'],[75,'75 är skillnaden i centimeter. Hur många gånger får 25 plats i 100?']],
    ['Hur många gånger får den korta längden plats i den långa?','Prova med 16 och 64. Kontrollera sedan med 25 och 100.'],
    '4 · 16 = 64 och 4 · 25 = 100. För dubbelt så lång tid behövs en pendel som är 4 gånger så lång.', TABELL('Tid för tio svängningar', ['Par','Kort pendel','Lång pendel'], [['A','16 cm: 8 s','64 cm: 16 s'],['B','25 cm: 10 s','100 cm: 20 s']])),
  V('Elias säger: ”En dubbelt så lång pendel tar dubbelt så lång tid.” Vad visar mätningarna?', 'Tiden ökar, men den blir inte dubbelt så lång',
    [['Tiden blir dubbelt så lång varje gång, som Elias säger','Vad är dubbelt så mycket som 11,0? Vilken tid står det för 60 cm?'],['Tiden ändras inte alls när pendeln görs längre','Jämför tiderna uppifrån och ner. Är de lika?']],
    ['Vad skulle tiden vara vid 60 cm om Elias hade rätt?','Jämför det talet med tabellen. Gör likadant för 120 cm.'],
    'Om Elias hade rätt skulle 60 cm ge 22,0 sekunder. Men tiden blev 15,5. Längre pendel ger längre tid, men inte dubbelt så lång.', TABELL('Tid för tio svängningar', ['Längd','Tid'], [['30 cm','11,0 s'],['60 cm','15,5 s'],['120 cm','22,0 s']])),
  V('Ett par mäter samma pendel fyra gånger: 14,0, 14,1, 17,8 och 14,0 sekunder. Vad är bäst att göra med måttet 17,8?', 'Mäta igen och skriva vad som hände',
    [['Stryka det utan att berätta för någon','Hur ska andra då veta vad paret har gjort?'],['Behålla det och stryka de andra tre','Vilka mått stämmer med varandra? Vilket sticker ut?']],
    ['Passar 17,8 ihop med de andra måtten?','Ett mått som sticker ut kan bero på ett misstag. Hur kan paret ta reda på det, och vad behöver andra få veta?'],
    'Måttet sticker ut, så något gick troligen fel. En ny mätning visar vilket värde som är rimligt. Paret ska vara ärligt och skriva att ett mått ströks och varför.'),
  N('En pendel gör tio svängningar på 20 sekunder. Hur många svängningar gör den på en minut?', 30,
    [[3,'3 är hur många gånger 20 sekunder får plats i en minut. Hur många svängningar blir det?'],[60,'60 är antalet sekunder. Hur lång tid tar en svängning?'],[120,'Då räknade du 2 svängningar per sekund. Tar en svängning 2 sekunder eller en halv?'],[50,'50 svängningar är 5 gånger 10. Hur många gånger får 20 sekunder plats i en minut?']],
    ['Hur många gånger får 20 sekunder plats i en minut?','En minut är 60 sekunder. På varje 20 sekunder gör pendeln tio svängningar.'],
    '60 / 20 = 3. Pendeln gör 3 · 10 = 30 svängningar på en minut.'),
  V('Tre par vill veta hur lång tid en svängning tar för samma pendel. Vilket par får det säkraste svaret?', 'Par C',
    [['Par A','Hur mycket spelar ett litet tryckfel roll när man bara mäter en svängning?'],['Par B','Hur skulle par B märka om de råkade räkna fel?']],
    ['Vilka två saker gör en mätning säkrare?','Jämför både hur många svängningar varje par mäter och hur många gånger.'],
    'Par C mäter många svängningar, så att tryckfelet blir litet. De mäter också flera gånger, så att ett misstag syns.', TABELL('Så mäter paren', ['Par','Svängningar varje gång','Antal mätningar'], [['A','1','3'],['B','10','1'],['C','10','3']])),
  V('En klass släpper en pendel på 49 cm från tre olika startlägen. Vilken slutsats stämmer bäst med tabellen?', 'Små startlägen ger nästan samma tid',
    [['Startläget påverkar aldrig någon pendel','Har klassen testat alla startlägen, även mycket stora?'],['Större startläge ger mycket längre tid','Hur stor är skillnaden mellan tiderna?']],
    ['Hur stor är skillnaden mellan den längsta och den kortaste tiden?','En slutsats får bara säga det som klassen har testat.'],
    'Tiderna skiljer bara en tiondels sekund. Men klassen har bara testat små startlägen, så de vet inget om stora.', TABELL('Tid för tio svängningar', ['Vikten drogs ut','Tid'], [['5 cm','14,0 s'],['10 cm','14,1 s'],['15 cm','14,1 s']])),
  O('Ett par vill göra en pendel som gör tio svängningar på 12 sekunder. De provar sig fram. Ordna det som hände.',
    ['Tiden blev 12,7 s. De gjorde snöret kortare och tog 30 cm.','De började med 40 cm.','Tiden blev 12,0 s, och de skrev upp längden.','Tiden blev 11,0 s. De gjorde snöret längre och tog 36 cm.'], 'BADC',
    ['Vilken längd hörde till varje tid?','Blev tiden för lång eller för kort? Då vet du åt vilket håll de ändrade.'],
    '40 cm (B) gav 12,7 sekunder, för lång tid (A). 30 cm gav 11,0 sekunder, för kort tid (D). 36 cm gav 12,0 sekunder (C).',
    'Vilken längd provade paret först? Och vilken längd hade de när tiden blev 11,0 sekunder?'),
  V('På en webbsida står det: ”Byt till en tyngre vikt men behåll längden, så gör pendeln fler svängningar på en minut.” Vilket resultat talar emot det?', 'Tung och liten vikt gav samma tid',
    [['Lång och kort pendel gav olika tid','Handlar webbsidan om längden eller om vikten?'],['Pendeln stannade till slut','Säger det något om vad vikten gör med tiden?']],
    ['Vad är det webbsidan påstår att man ska ändra?','Leta efter ett resultat som handlar om just den saken.'],
    'Webbsidan påstår att vikten ändrar tiden. Om en tung och en liten vikt ger samma tid vid samma längd stämmer det inte.'),
];

omrade({ arskurs:'5', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak5-pendeln', spar:1, uppgift:P1[0] },
    { del:'fysik-ak5-pendeln', spar:1, uppgift:P1[3] },
    { del:'fysik-ak5-pendeln', spar:2, uppgift:P2[2] },
    { del:'fysik-ak5-pendeln', spar:2, uppgift:P2[4] },
    { del:'fysik-ak5-pendeln', spar:3, uppgift:P3[0] },
    { del:'fysik-ak5-pendeln', spar:3, uppgift:P3[5] },
  ],
  delar:{
    'fysik-ak5-pendeln': {
      titel:'Pendeln',
      forklaring:[
        'En [[pendel]] är en vikt som hänger och svänger fram och tillbaka. En [[svängning]] är hela vägen: fram och tillbaka till [[startläget|startläge]]. Pendelns [[längd|pendelns längd]] mäts från fästet till viktens mitt.',
        'En längre pendel tar längre tid på sig för varje svängning. Vikten ändrar inte tiden. För att veta säkert ändrar man bara en [[variabel]] i taget. Det kallas ett [[rättvist test]].',
        'Det är knepigt att trycka på stoppuret i exakt rätt ögonblick. Därför mäter man tio svängningar och delar tiden med tio. Man mäter också flera gånger. Små skillnader är ofta [[mätfel]]. Sticker ett mått ut mäter man igen.',
        'Efter mätningen drar man en [[slutsats]]. Försöket gör ni i klassrummet med läraren. Ingen står där pendeln svänger.'],
      exempel:{ titel:'Exempel: En nyckel i ett band', steg:[
        'Hiba hänger en nyckel i ett band. Från fästet till nyckelns mitt är det 50 cm.',
        'Hiba mäter tio svängningar tre gånger: 14,2 s, 14,1 s och 14,3 s.',
        'Tiderna är nästan lika. Skillnaderna är mätfel. Mitt bland dem ligger 14,2 s.',
        'Hiba delar med tio. En svängning tar ungefär 1,4 s.'] },
      ord:{ 'pendel':'En vikt som hänger och kan svänga fram och tillbaka.', 'svängning':'Hela vägen fram och tillbaka till startläget.', 'startläge':'Stället där man släpper vikten.', 'pendelns längd':'Avståndet från fästet till viktens mitt.', 'variabel':'Något som man kan ändra i en undersökning, till exempel längden.',
        'rättvist test':'Ett test där man bara ändrar en sak och låter allt annat vara lika.', 'mätfel':'Små fel som kommer när man mäter, till exempel när man trycker lite för sent.', 'slutsats':'Det man kommer fram till av resultatet.' },
      antal:8, spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{ uppgift:'Ett par har mätt tio svängningar fyra gånger med samma pendel. De fick 16,0 s, 16,1 s, 12,8 s och 15,9 s. Förklara vad som kan ha hänt och hur paret kan mäta så säkert som möjligt. Skriv 4–7 meningar.',
        checklista:['Jag skriver vilket mått som sticker ut.','Jag ger en möjlig förklaring till det måttet.','Jag skriver vad paret kan göra för att mäta säkrare.','Jag har skrivit 4–7 meningar.'],
        exempel:'Tre av måtten är nästan lika. Men ett …',
        modell:{
          1:'Måttet 12,8 s sticker ut. De andra är nästan lika. Kanske räknade paret fel. De kan mäta en gång till och räkna högt.',
          2:'Tre av måtten är ungefär 16 s, men ett är 12,8 s. Det måttet sticker ut. Paret kan ha räknat fel och stoppat klockan för tidigt. De bör mäta en gång till. Den ena kan räkna högt, och den andra kan sköta stoppuret. Då är det större chans att det blir rätt.',
          3:'Måttet 12,8 s sticker ut, för de andra ligger mellan 15,9 och 16,1 s. Så små skillnader är vanliga mätfel. Men mer än 3 sekunder är för mycket för att bero på hur snabbt man trycker. En svängning tar ungefär 1,6 s, så paret kan ha stoppat klockan två svängningar för tidigt. De bör göra om mätningen och börja räkna på noll när vikten släpps. De ska också skriva att ett mått ströks och varför. Då kan andra lita på resultatet.' } } },
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
