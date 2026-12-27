/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Teknik åk 4: Tekniska lösningar. Alla namn och situationer är skrivna för övningen. Fakta kontrollerade 2026-12-25. */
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

/* ---------- Figurer: kretsar med brytare ---------- */
const LINJE = (p, w = 2.5) => `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
const PRICK = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor"/>`;
/* Brytare med mitten i (x, y): på = armen ligger mot båda prickarna, av = armen står snett uppåt och det är ett glapp, sladd = hel sladd */
const ARM = (x, y, lage, h = 12) => lage === 'sladd' ? LINJE([[x - h, y], [x + h, y]]) : PRICK(x - h, y) + PRICK(x + h, y) + (lage === 'på' ? LINJE([[x - h, y], [x + h, y]], 5) : LINJE([[x - h, y], [x + h / 2, y - 1.4 * h]], 5));
/* KRETSAR([{ namn, serie:['på','av'] } eller { namn, sida:['av','på'], huvud:'av' }], sak): serie = efter varandra, sida = bredvid varandra. sak: lampa, eller en bokstav i cirkeln. */
const KRETSAR = (lista, sak = 'lampa') => { const W = 300 / lista.length, y1 = 40, yB = 80, y2 = 154, r = 12, d = r * Math.SQRT1_2;
  const LAGE = { 'på':'är stängd: armen rör båda prickarna', 'av':'är öppen: armen står uppåt och det är ett glapp', 'sladd':'är en hel sladd' };
  const rita = ({ namn = '', serie, sida, huvud }, i) => { const x0 = i * W, m = W > 200 ? 60 : W > 120 ? 24 : 16, L = x0 + m, R = x0 + W - m, cx = x0 + W / 2, yl = sida ? 117 : 97, nr = (serie || sida).length > 1 && !sida?.includes('sladd');
    let s = namn ? `<text x="${x0 + 4}" y="18" style="font-weight:700">${namn}</text>` : '';
    const rad = (lagen, y, start) => { const h = R - L < 90 ? 9 : 12, xs = lagen.length === 2 ? [L + Math.max(15, (R - L) / 4), R - Math.max(15, (R - L) / 4)] : [cx]; let t = '', fore = L;
      lagen.forEach((l, k) => { t += LINJE([[fore, y], [xs[k] - h, y]]) + ARM(xs[k], y, l, h); fore = xs[k] + h; if (nr) t += `<text x="${xs[k]}" y="${y + 19}" text-anchor="middle">${start + k}</text>`; });
      return t + LINJE([[fore, y], [R, y]]); };
    if (serie) s += rad(serie, y1, 1); else s += rad([sida[0]], y1, 1) + rad([sida[1]], yB, 2) + LINJE([[L, y1], [L, yB]]) + LINJE([[R, y1], [R, yB]]) + [[L, yB], [R, yB]].map(p => PRICK(...p)).join('');
    const ys = serie ? y1 : yB;
    s += LINJE([[R, ys], [R, yl - r]]) + `<circle cx="${R}" cy="${yl}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.5"/>` + (sak === 'lampa' ? LINJE([[R - d, yl - d], [R + d, yl + d]], 1.5) + LINJE([[R - d, yl + d], [R + d, yl - d]], 1.5) : `<text x="${R}" y="${yl + 5}" text-anchor="middle" style="font-weight:700">${sak}</text>`) + LINJE([[R, yl + r], [R, y2], [cx + 20, y2]]);
    s += LINJE([[cx - 20, y2], [L, y2], [L, huvud ? 129 : ys]]) + (huvud ? LINJE([[L, 105], [L, ys]]) + PRICK(L, 105) + PRICK(L, 129) + (huvud === 'på' ? LINJE([[L, 129], [L, 105]], 5) : LINJE([[L, 129], [L - 17, 111]], 5)) + `<text x="${L + 12}" y="122">3</text>` : '');
    s += `<rect x="${cx - 20}" y="${y2 - 11}" width="40" height="22" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${cx - 11}" y="${y2 + 5}" text-anchor="middle" style="font-weight:700">−</text><text x="${cx + 11}" y="${y2 + 5}" text-anchor="middle" style="font-weight:700">+</text>`;
    return s; };
  const ting = sak === 'lampa' ? 'en lampa' : `en cirkel med bokstaven ${sak}`;
  const text = ({ namn = '', serie, sida, huvud }) => `${namn ? `Krets ${namn}: ` : ''}ett batteri och ${ting}. ` + (serie ? (serie.length === 1 ? `Brytaren ${LAGE[serie[0]]}.` : `Två brytare sitter efter varandra. ${serie.map((l, k) => `Brytare ${k + 1} ${LAGE[l]}`).join('. ')}.`) : sida[1] === 'sladd' ? `Brytaren ${LAGE[sida[0]]}. Bredvid brytaren går en hel sladd från brytarens ena sida till den andra.` : `Två brytare sitter bredvid varandra i var sin gren. ${sida.map((l, k) => `Brytare ${k + 1} ${LAGE[l]}`).join('. ')}.`) + (huvud ? ` Brytare 3 sitter i sladden från batteriet, före grenarna. Den ${LAGE[huvud]}.` : '');
  return { figure:`<svg viewBox="0 0 300 172" role="img" aria-label="${lista.map(text).join(' ')}">${lista.map(rita).join('')}</svg>` }; };

/* ---------- Figur: cykeln ---------- */
/* CYKEL({ A:'styre', … }, utan): bokstäver vid delarna. utan:'styre' ritar cykeln utan styre. */
const CYKEL = (marken = {}, utan = '') => { const M = { styre:[[176,24],[206,45]], sadel:[[84,34],[112,59]], kedja:[[98,182],[104,140]], pedal:[[186,182],[160,156]] }, NAMN = { styre:'handtagen högst upp fram', sadel:'delen högst upp i mitten, ovanför ramen', kedja:'slingan mellan de två kugghjulen', pedal:'den lilla plattan längst ut på veven' };
  const hjul = x => `<circle cx="${x}" cy="130" r="46" fill="none" stroke="currentColor" stroke-width="4"/>${[0,1,2,3].map(k => { const a = k * Math.PI / 4 + .2, c = +(43 * Math.cos(a)).toFixed(1), s = +(43 * Math.sin(a)).toFixed(1); return LINJE([[x - c, 130 - s], [x + c, 130 + s]], .8); }).join('')}`;
  const s = hjul(68) + hjul(230) + LINJE([[68,130],[140,130],[122,76],[68,130]], 3.5) + LINJE([[122,76],[207,70],[140,130]], 3.5) + LINJE([[204,utan === 'styre' ? 62 : 46],[230,130]], 3.5) + (utan === 'styre' ? '' : LINJE([[194,46],[204,46],[222,42]], 5)) + LINJE([[122,76],[117,61]], 3.5) + LINJE([[102,61],[134,61]], 7)
    + `<circle cx="140" cy="130" r="13" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="68" cy="130" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/>` + LINJE([[68,123],[140,117]], 1.8) + LINJE([[68,137],[140,143]], 1.8) + LINJE([[140,130],[153,153]], 3) + LINJE([[144,154],[163,154]], 5);
  return { figure:`<svg viewBox="0 0 300 196" role="img" aria-label="En cykel från sidan. ${utan === 'styre' ? 'Den har två hjul, ram, sadel, pedal, kugghjul och kedja. Högst upp fram slutar röret utan något på.' : Object.entries(marken).map(([b, d]) => `${b} pekar på ${NAMN[d]}`).join('. ') + '.'}">${s}${Object.entries(marken).map(([b, d]) => { const [[x, y], q] = M[d]; const l = Math.hypot(q[0] - x, q[1] - y), a = [x + (q[0] - x) * 11 / l, y + (q[1] - y) * 11 / l].map(v => +v.toFixed(1)); return LINJE([a, q], 1.2) + `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-weight:700">${b}</text>`; }).join('')}</svg>` }; };

/* Cykelns framdel sedd uppifrån: styret är vridet, hjulet pekar rakt fram */
const UPPIFRAN = { figure:`<svg viewBox="0 0 300 180" role="img" aria-label="Cykelns framdel sedd uppifrån. Styret är vridet åt sidan. Framhjulet pekar rakt fram.">${LINJE([[92,118],[208,62]], 6)}<rect x="142" y="26" width="16" height="104" rx="8" fill="none" stroke="currentColor" stroke-width="3"/>${LINJE([[150,130],[150,176]], 3.5)}<circle cx="150" cy="90" r="5" fill="currentColor"/><text x="86" y="138" text-anchor="middle">styre</text><text x="166" y="30">framhjul</text><text x="162" y="172">ram</text></svg>` };
/* Bromsens delar framifrån: handtag, en lina med frågetecken och två klossar vid hjulets kant */
const BROMSEN = { figure:`<svg viewBox="0 0 300 190" role="img" aria-label="En broms. Uppe till vänster sitter ett handtag. Från handtaget går en tunn lina, märkt med ett frågetecken, ner till två klossar. Klossarna sitter på var sin sida om hjulets kant.">${LINJE([[20,30],[112,30]], 7)}${LINJE([[104,38],[60,52],[34,50]], 4)}${LINJE([[104,38],[176,44],[196,70],[196,92]], 1.6)}${LINJE([[172,122],[172,100],[196,92],[220,100],[220,122]], 3)}<rect x="172" y="114" width="13" height="22" fill="currentColor"/><rect x="207" y="114" width="13" height="22" fill="currentColor"/><path d="M188 186V122a8 8 0 0 1 16 0V186" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="30" y="74">handtag</text><text x="228" y="130">kloss</text><text x="212" y="180">hjul</text><text x="180" y="36" style="font-weight:700;font-size:20px">?</text></svg>` };
/* Gammalt hjul (streckat, radie 66) och nytt hjul (radie 48) med samma mitt. Klossarna sitter vid det gamla hjulets kant. */
const NYTTHJUL = { figure:`<svg viewBox="0 0 300 180" role="img" aria-label="Två hjul ritade med samma mitt. Det gamla hjulet är en stor streckad ring. Det nya hjulet är en mindre hel ring. Bromsklossen sitter högst upp, vid det gamla hjulets kant."><circle cx="120" cy="104" r="66" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><circle cx="120" cy="104" r="48" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="120" cy="104" r="4" fill="currentColor"/><rect x="109" y="32" width="22" height="12" fill="currentColor"/>${LINJE([[120,32],[120,6]], 4)}<text x="140" y="26">bromskloss</text>${LINJE([[184,88],[204,76]], 1.2)}<text x="208" y="80">gammalt hjul</text>${LINJE([[166,118],[204,130]], 1.2)}<text x="208" y="135">nytt hjul</text></svg>` };

/* ---------- Del 1: Strömbrytaren (teknik-ak4-strombrytaren) ---------- */
const B1 = [
  V('Tre små fläktar har var sin krets. Cirkeln med M är motorn. Vilken motor snurrar?', 'Motorn i krets C',
    [['Motorn i krets A','Titta på armen i brytaren. Når den fram till båda prickarna?'],['Motorn i krets B','Följ sladden med fingret. Var tar vägen slut?']],
    ['I vilken krets kan fingret följa vägen hela varvet runt?','Leta efter glapp vid brytarna.'],
    'I krets C ligger armen mot båda prickarna. Då kan strömmen gå hela vägen runt. I A och B är det ett glapp.', KRETSAR([{ namn:'A', serie:['av'] }, { namn:'B', serie:['av'] }, { namn:'C', serie:['på'] }], 'M')),
  V('Samira har en liten fläkt med batteri. Fläkten går bara medan Samira håller fingret på knappen. Vilken sorts brytare är det?', 'En tryckknapp',
    [['En vippbrytare','En vippbrytare stannar där man ställer den. Gör den här det?'],['Ingen alls','Fläkten startar och stannar. Vilken del styr det?']],
    ['Vad händer när Samira tar bort fingret?','En sort stannar kvar i sitt läge. En annan går tillbaka. Vilken är det här?'],
    'Fläkten stannar när fingret försvinner. Så fungerar en tryckknapp.'),
  V('Zeynep ska rita en ficklampa som man håller i en hand. Var ska brytaren sitta?', 'På sidan, där tummen hamnar',
    [['Längst fram, på glaset','Hur når tummen dit? Vad händer med ljuset om fingret är i vägen?'],['Inuti, bredvid batteriet','Hur ska Zeynep nå brytaren när lampan är stängd?']],
    ['Vilket finger är fritt när man håller i ficklampan?','Tänk dig handen runt lampan. Vart når fingrarna?'],
    'Tummen når sidan av ficklampan. Då kan man tända och släcka med samma hand som håller lampan.'),
  V('Lampan i figuren är släckt. Batteriet och lampan är hela. Vad behöver hända för att den ska lysa?', 'Armen i brytaren ska fällas ner till pricken',
    [['Batteriet ska vändas åt andra hållet','Batteriet är helt. Var i kretsen är det ett glapp?'],['Lampan ska flyttas nära batteriet','Strömmen klarar en lång sladd. Var tar sladden slut?']],
    ['Var är vägen bruten?','Följ sladden från batteriet och runt. Stanna där du inte kommer vidare.'],
    'Det är ett glapp i brytaren. När armen fälls ner möts metallen, och strömmen kan gå runt.', KRETSAR([{ serie:['av'] }])),
  O('En leksaksbuss tutar medan Ines håller inne en knapp. Nu släpper Ines knappen. En fjäder är en spiral av metall som kan tryckas ihop. Ordna händelserna.',
    ['Tutan tystnar.','Fjädern trycker upp knappen.','Ines lyfter fingret.','Metallbitarna i knappen skiljs åt.'], 'CBDA',
    ['Vad gör Ines allra först?','Vad måste röra sig innan metallbitarna kan skiljas åt?'],
    'Ines lyfter fingret (C). Fjädern trycker upp knappen (B). Då skiljs metallbitarna åt (D), och tutan tystnar (A).',
    'Vad kan inte hända förrän fingret är borta?'),
  N('Ett spel har 6 tryckknappar. Varje knapp har en egen lampa och en egen krets. Någon håller inne 2 av knapparna. Hur många lampor är släckta?', 4,
    [[2,'Så många lampor lyser. Hur många är kvar?'],[6,'Så många lampor finns det. Är alla släckta?'],[8,'Då lade du ihop talen. Hur många lampor finns det sammanlagt?']],
    ['Vad händer med en lampa när dess knapp hålls inne?','Räkna först hur många som lyser.'],
    'Två knappar hålls inne, så två lampor lyser. 6 − 2 = 4. Fyra lampor är släckta.'),
  T('En krets kan vara öppen, och då är det ett glapp. Vad kallas en krets utan glapp, där strömmen kan gå hela vägen? Ordet börjar på s.', 'sluten', ['sluten krets','en sluten krets','slutna','stängd','stängd krets','sluten strömkrets'],
    [['ström','Strömmen är det som går i kretsen. Vad kallas själva kretsen?'],['strömbrytare','Det är delen som öppnar och stänger. Vad kallas kretsen när vägen är hel?'],['serie','Serie betyder att saker sitter efter varandra. Vad är motsatsen till en öppen krets?']],
    ['Vad är motsatsen till öppen?','Tänk på ordet sluta, som i att sluta till något.'],
    'En krets utan glapp är en sluten krets. Där kan strömmen gå hela vägen runt.', 'Ordet beskriver en krets där vägen är hel. Vilket ord betyder att något är tillslutet?'),
  V('Ett gratulationskort spelar musik. När kortet är stängt sitter en plastbit mellan två metallbitar. När kortet öppnas dras plastbiten bort. Varför börjar musiken?', 'Metallbitarna kan nudda varandra',
    [['Plastbiten leder ström till ljudet','Plastbiten drogs bort. Leder plast ström?'],['Batteriet laddas när kortet öppnas','Batteriet är likadant hela tiden. Vad ändras mellan metallbitarna?']],
    ['Vad gjorde plastbiten när den satt på plats?','Plast leder inte ström. Vad händer när den inte är i vägen?'],
    'Plasten höll isär metallen. När den dras bort möts metallbitarna. Då går strömmen, och musiken spelar.'),
  V('På en vippbrytare står det I på ena sidan och O på den andra. I betyder på, och O betyder av. Brytaren är nedtryckt vid O. Vad gäller?', 'Kretsen är öppen och ingen ström går',
    [['Kretsen är öppen och strömmen går fram','En öppen krets har ett glapp. Kommer strömmen förbi ett glapp?'],['Kretsen är hel och strömmen går runt','O betyder av. Går det ström när något är av?']],
    ['Är saken på eller av när brytaren är tryckt vid O?','Öppen betyder något annat för en krets än för en vattenkran. Vad finns i en öppen krets?'],
    'O betyder av. Då är kretsen öppen, alltså bruten, och ingen ström går.'),
];
const B2 = [
  V('En stor maskin skär papper med en vass kniv. Den går bara om man trycker på två knappar samtidigt. Knapparna sitter långt isär. Varför är de placerade så?', 'Då är båda händerna borta från kniven',
    [['Då får kniven dubbelt så mycket ström','Två knappar ger inte mer ström. Var är händerna när man trycker?'],['Då kan två personer turas om','Båda knapparna måste tryckas samtidigt. Vad gör det med ens egna händer?']],
    ['Var har den som trycker sina händer?','Tänk på vad som är farligt med maskinen.'],
    'Man behöver en hand till varje knapp. Då kan ingen hand vara vid kniven när den rör sig.'),
  V('En klubbstuga har en ringklocka och två dörrar. Vid varje dörr sitter en knapp. Cirkeln med K är klockan. Någon håller inne knapp 2. Ringer klockan?', 'Ja, strömmen går genom knapp 2',
    [['Nej, knapp 1 stoppar all ström','Finns det en annan väg än den genom knapp 1?'],['Ja, men bara hälften så högt','Vägen genom knapp 2 är hel. Behövs den andra vägen också?']],
    ['Hur många vägar kan strömmen välja mellan?','Börja vid batteriet och följ sladden till K. Pröva båda grenarna.'],
    'Knapparna sitter bredvid varandra. Vägen genom knapp 2 är hel, så klockan ringer fast knapp 1 är öppen.', KRETSAR([{ sida:['av','på'] }], 'K')),
  N('Titta på de tre kretsarna. Hur många av lamporna lyser?', 2,
    [[1,'Har du provat alla vägar i krets C?'],[3,'I en av kretsarna finns bara en väg, och den har ett glapp. Vilken är det?'],[0,'Följ strömmen i krets A. Finns det något glapp där?']],
    ['I vilka kretsar kan strömmen gå hela vägen runt?','Ta en krets i taget. Har kretsen en väg eller två?'],
    'I A är båda brytarna stängda, så lampan lyser. I B är det ett glapp i den enda vägen. I C går strömmen genom den stängda grenen. Två lampor lyser.', KRETSAR([{ namn:'A', serie:['på','på'] }, { namn:'B', serie:['på','av'] }, { namn:'C', sida:['på','av'] }])),
  V('En borrmaskin med batteri går bara så länge man håller inne knappen. Varför är det klokt?', 'Borren stannar om man tappar maskinen',
    [['Borren snurrar fortare med en sådan knapp','Knappen startar och stoppar. Vad händer när handen släpper?'],['Batteriet laddas när man håller knappen inne','Kommer det ström från handen? Vad händer när handen släpper?']],
    ['Vad händer om maskinen glider ur handen?','Jämför med en brytare som stannar kvar i läget på.'],
    'När handen släpper knappen bryts kretsen. Då stannar borren, och risken att någon skadar sig blir mindre.'),
  T('Inuti en tryckknapp finns en spiral av metall. Den trycks ihop när man trycker. Sedan skjuter den upp knappen igen. Vad kallas spiralen?', 'fjäder', ['fjädern','en fjäder','spiralfjäder','fjädrar','tryckfjäder','metallfjäder','resår','stålfjäder'],
    [['sladd','En sladd leder strömmen. Vad kallas spiralen som skjuter tillbaka knappen?'],['gem','Ett gem är böjt, men det trycks inte ihop. Vad finns i en studsande madrass?']],
    ['Vad finns inuti många madrasser och kulspetspennor?','En fågel har något på kroppen som stavas likadant.'],
    'Spiralen heter fjäder. Den gör att knappen går tillbaka av sig själv.', 'Tänk på delen som gör att en kulspetspenna klickar tillbaka. Vad heter den?'),
  V('Loke har byggt en krets med läraren. Brytaren är öppen, men lampan lyser ändå. Vad är felet?', 'En sladd leder strömmen förbi brytaren',
    [['Batteriet är för starkt för brytaren','Batteriet är vanligt. Vilken väg kan strömmen ta i figuren?'],['Lampan har ström kvar sedan förut','En lampa sparar ingen ström. Vilken väg är hel i figuren?']],
    ['Vilken väg kan strömmen ta när brytaren är öppen?','Titta på det som sitter bredvid brytaren i figuren.'],
    'Bredvid brytaren går en hel sladd. Strömmen går den vägen. Loke och läraren behöver ta bort sladden, så att all ström måste gå genom brytaren.', KRETSAR([{ sida:['av','sladd'] }])),
  V('En klass ska välja en metallbit till den rörliga delen i en tryckknapp. Vilken bit passar bäst?', 'Bit 2',
    [['Bit 1','Vad händer med bit 1 när man har tryckt en gång?'],['Bit 3','Kan strömmen gå genom bit 3?']],
    ['Vilka två saker måste den rörliga delen klara?','Stryk först biten som inte leder ström.'],
    'Delen måste leda ström. Den måste också gå tillbaka när man släpper. Bara bit 2 klarar båda.',
    TABELL('Klassens test (skrivet för övningen)', ['Bit','Leder ström','När man böjer den'], [['1','ja','stannar böjd'],['2','ja','går tillbaka'],['3','nej','går tillbaka']])),
  O('En bil har en brytare vid bromspedalen. Vad händer när föraren bromsar? Ordna händelserna.',
    ['Bromsljusen bak på bilen lyser.','Föraren trampar på pedalen.','De som kör bakom ser att bilen bromsar.','Brytaren vid pedalen stänger kretsen.'], 'BDAC',
    ['Vem eller vad sätter i gång allt?','Vad måste ha hänt med kretsen innan ljuset kan synas?'],
    'Föraren trampar (B). Brytaren stänger kretsen (D). Då lyser bromsljusen (A), och de som kör bakom ser det (C).',
    'Vad måste hända först: att ljuset lyser eller att kretsen stängs?'),
  V('En buss har tio stoppknappar. Skylten ska tändas vilken knapp man än trycker på. Hur ska knapparna sitta?', 'Bredvid varandra, med var sin väg',
    [['Efter varandra, i en enda lång väg','Vad händer då när bara en knapp är intryckt? Hur många glapp finns kvar?'],['Efter varandra, med fler batterier','Hjälper fler batterier om det finns glapp i den enda vägen?']],
    ['Hur många knappar ska behöva vara intryckta?','Tänk dig strömmens väg genom knapparna. Räcker det att en väg är hel?'],
    'Med var sin väg räcker det att en knapp är intryckt. Då är en väg hel, och skylten tänds.'),
];
const B3 = [
  V('Du får ändra läget på en enda brytare. Vilken ska du ändra för att lampan ska lysa?', 'Brytare 3',
    [['Brytare 1','Om du stänger brytare 1, kommer strömmen fram till den från batteriet?'],['Brytare 2','Brytare 2 är redan stängd. Vad händer om du öppnar den?']],
    ['Vilken brytare måste all ström gå genom?','Börja vid batteriet och följ vägen. Var är det första glappet?'],
    'All ström måste gå genom brytare 3, och den är öppen. När den stängs går strömmen vidare genom brytare 2 till lampan.', KRETSAR([{ sida:['av','på'], huvud:'av' }])),
  N('Två brytare sitter bredvid varandra och styr samma lampa. Tabellen visar alla sätt som brytarna kan stå på. På hur många av sätten lyser lampan?', 3,
    [[1,'Så är det när brytarna sitter efter varandra. Här finns det två vägar. Vad räcker då?'],[2,'Fick du med raden där båda är stängda?'],[4,'Titta på rad A. Finns det någon hel väg där?']],
    ['Hur många hela vägar behövs när brytarna sitter bredvid varandra?','Gå igenom en rad i taget och skriv lyser eller släckt.'],
    'Det räcker att en väg är hel. Det stämmer på rad B, C och D. Bara på rad A är båda vägarna brutna. Lampan lyser på 3 sätt.',
    TABELL('Brytarnas lägen', ['Sätt','Brytare 1','Brytare 2'], [['A','öppen','öppen'],['B','stängd','öppen'],['C','öppen','stängd'],['D','stängd','stängd']])),
  V('En maskin blandar deg. Den ska bara gå när locket är stängt och startknappen är på. Vilken lösning fungerar?', 'En brytare i locket och en i knappen, efter varandra',
    [['En brytare i locket och en i knappen, bredvid varandra','Då räcker det att en väg är hel. Kan maskinen gå med öppet lock då?'],['En enda brytare, som sitter i startknappen på maskinen','Vad händer om någon trycker på start när locket är öppet?']],
    ['Hur många villkor måste vara uppfyllda samtidigt?','Pröva varje lösning: Låtsas att locket är öppet och att knappen är på.'],
    'När brytarna sitter efter varandra måste båda vara stängda. Är locket öppet finns ett glapp, och då går inte maskinen.'),
  V('Två knappar ska tända samma lampa. De sitter bredvid varandra. En klass testar kretsen. Var är felet?', 'I grenen med knapp 2',
    [['I grenen med knapp 1','Vad händer när bara knapp 1 hålls inne? Fungerar den vägen?'],['I batteriet eller i lampan','Lampan lyser på två rader. Kan batteriet eller lampan vara trasig då?']],
    ['Vad borde ha hänt på varje rad om allt var helt?','Jämför de två raderna där bara en knapp hålls inne.'],
    'Knapp 1 fungerar ensam, så batteriet och lampan är hela. Knapp 2 fungerar inte ensam. Alltså är det ett glapp i den grenen.',
    TABELL('Klassens test', ['Knapp 1','Knapp 2','Lampan'], [['inne','ute','lyser'],['ute','inne','släckt'],['inne','inne','lyser']])),
  V('Rubens pannlampa tänds av misstag i ryggsäcken. Batteriet tar slut. Vilken ändring löser problemet bäst?', 'En brytare som ligger nere i en grop i höljet',
    [['En stor brytare som sticker ut på framsidan','Vad händer när andra saker i ryggsäcken trycker mot den?'],['En brytare som känns mjuk och kräver lite kraft','Vad händer om en bok bara nuddar den?']],
    ['Vad är det som trycker på brytaren i ryggsäcken?','Hur kan man göra det möjligt för ett finger men inte för en bok?'],
    'En bok eller en låda når inte ner i gropen. Ett finger gör det. Då tänds lampan bara när Ruben vill.'),
  V('En stor maskin har en röd knapp för nödstopp. När man har tryckt på den stannar den kvar i intryckt läge. Varför?', 'Maskinen ska inte kunna starta av sig själv',
    [['Maskinen ska kunna startas snabbt igen','Är det bra att den startar snabbt medan någon får hjälp?'],['Knappen ska synas bättre på avstånd','Färgen gör att den syns. Vad händer om knappen hoppar ut igen?']],
    ['Vad skulle hända om knappen hoppade ut direkt?','Någon kanske behöver hjälp vid maskinen. Vad är tryggast då?'],
    'Så länge knappen är intryckt är kretsen öppen. Ingen kan bli överraskad av att maskinen startar medan någon får hjälp.'),
  O('Hur många brytare måste minst vara stängda för att lampan ska lysa? Ordna kretsarna, från det lägsta antalet till det högsta.',
    ['Fyra brytare efter varandra','Tre brytare bredvid varandra','Två brytare efter varandra','Tre brytare efter varandra'], 'BCDA',
    ['När räcker det med en enda stängd brytare?','Tänk på hur många vägar strömmen kan välja i varje krets.'],
    'Bredvid varandra räcker det med 1 stängd brytare (B). Efter varandra måste alla vara stängda: 2 (C), 3 (D) och 4 (A).',
    'Skriv ett tal vid varje krets. Måste alla brytare vara stängda, eller räcker det med en?'),
  V('Tindra säger: ”Lampan är släckt. Alltså måste brytaren vara öppen.” Vad har Tindra missat?', 'Glappet kan sitta på ett annat ställe',
    [['En öppen brytare får lampan att lysa','Vad händer med strömmen när en brytare är öppen?'],['Släckta lampor har alltid en hel krets','Går det ström genom en släckt lampa? Vad kan ha gått sönder?']],
    ['Vad mer kan göra att en lampa är släckt?','Tänk på alla delar i kretsen, inte bara på brytaren.'],
    'En sladd kan ha lossnat, eller lampan kan vara trasig. Batteriet kan också vara slut. Brytaren är bara en möjlig orsak.'),
  V('Ett bibliotek ska välja en brytare som öppnar dörren. Den ska fungera för den som bär böcker och för den som sitter i rullstol. Vilken passar bäst?', 'En stor platta i höjd med armbågen',
    [['En liten vippbrytare högt upp på väggen','Når alla dit? Går den att använda med händerna fulla?'],['Två små knappar som trycks samtidigt','Hur gör den som har böcker i famnen?']],
    ['Vad kan den göra som inte har någon hand fri?','Pröva varje förslag för båda personerna.'],
    'En stor platta går att trycka på med armen eller armbågen. Den sitter så att både den som går och den som sitter når den.'),
];

/* ---------- Del 2: Cykeln som system (teknik-ak4-cykeln-som-system) ---------- */
const C1 = [
  V('Tariq ska svänga. Vilken bokstav visar delen som Tariq vrider på?', 'B',
    [['A','Den delen sitter man på. Vad håller man i när man svänger?'],['C','Den delen trampar man på. Vad håller man i när man svänger?'],['D','Den delen för kraft till bakhjulet. Vad håller man i när man svänger?']],
    ['Vilken del har Tariq händerna på?','Delen sitter ihop med framhjulet.'],
    'B visar styret. När styret vrids följer framhjulet med, och cykeln svänger.', CYKEL({ A:'sadel', B:'styre', C:'pedal', D:'kedja' })),
  N('En verkstad ska byta bromsklossar på 3 cyklar. Varje cykel har 2 hjul, och vid varje hjul sitter 2 klossar. Hur många klossar behövs?', 12,
    [[6,'Så blir det om varje hjul har en kloss, eller om du bara räknade hjulen. Hur många klossar har varje hjul?'],[7,'Då lade du ihop talen. Hur många klossar har en cykel?'],[4,'Så många klossar har en cykel. Hur många cyklar är det?']],
    ['Hur många klossar har en cykel?','Räkna klart en cykel först. Ta sedan alla tre.'],
    'En cykel har 2 · 2 = 4 klossar. 3 · 4 = 12. Det behövs 12 klossar.'),
  T('En del på cykeln har ingen lampa och inget batteri. Men den syns i mörkret när ljuset från en bil träffar den. Vad heter delen?', 'reflex', ['reflexen','reflexer','en reflex','cykelreflex','ekerreflex','kattöga','reflexplatta','cykelreflexer'],
    [['lampa','En lampa lyser själv. Vilken del skickar tillbaka ljus från något annat?'],['lykta','En lykta lyser själv. Vilken del skickar tillbaka ljus från något annat?'],['baklykta','En baklykta lyser själv. Vilken del skickar tillbaka ljus från något annat?']],
    ['Vad kan man också ha på jackan när det är mörkt?','Delen skickar tillbaka ljuset som träffar den.'],
    'En reflex lyser inte själv. Den skickar tillbaka ljus, så att andra ser cykeln.', 'Delen skickar tillbaka ljus från till exempel en bil. Vad heter en sådan som man fäster på jackan?'),
  V('Drivningen är de delar som får cykeln att gå framåt. Vilken del hör inte till drivningen?', 'Styret',
    [['Kedjan','Vad gör kedjan när någon trampar? Hjälper den cykeln framåt?'],['Pedalen','Var hamnar kraften från foten först?']],
    ['Vilka delar rör sig när man trampar rakt fram?','Tänk på vad varje del gör. En av dem bestämmer riktningen.'],
    'Pedalen och kedjan för kraften från foten till bakhjulet. Styret bestämmer åt vilket håll cykeln åker.'),
  V('Framdäcket har tappat det mesta av luften. Vad märker Noor när cykeln rullar?', 'Den går trögt och skumpar',
    [['Kedjan hoppar av direkt','Var sitter kedjan? Går den till framhjulet?'],['Pedalerna slutar snurra','Vilket hjul driver pedalerna? Var är däcket platt?']],
    ['Vad gör luften i ett däck?','Jämför med att rulla en boll som är hård och en som är mjuk.'],
    'Ett platt däck trycks ihop mot marken. Då rullar det trögt, och Noor känner varje sten.'),
  O('En cykel har en lampa med dynamo. En dynamo är en liten maskin som gör ström när hjulet snurrar. Ordna händelserna.',
    ['Dynamon gör ström.','Hjulet snurrar.','Någon trampar.','Lampan lyser.'], 'CBAD',
    ['Vad sätter i gång allt?','Vad behöver dynamon för att kunna göra ström?'],
    'Någon trampar (C). Då snurrar hjulet (B). Dynamon gör ström (A), och lampan lyser (D).',
    'Vad måste snurra innan det kan bli ström?'),
  V('Olas cykel står still. Ola vrider på styret. Figuren visar vad som händer, sett uppifrån. Var är något löst?', 'Mellan styret och framhjulet',
    [['Mellan pedalen och kedjan','Används pedalen när man svänger? Vilka delar borde ha rört sig?'],['Mellan sadeln och ramen','Vad gör sadeln? Vilka delar borde ha rört sig?']],
    ['Vilken del rörde sig, och vilken borde ha följt med?','Felet sitter mellan delen som rör sig och delen som står still.'],
    'Styret rör sig men framhjulet gör det inte. Då är något löst mellan dem. Ola cyklar inte, utan ber en vuxen om hjälp.', UPPIFRAN),
  V('Alva trycker in bromshandtaget, men cykeln saktar inte in. Alva stannar med fötterna. Vad är klokast att göra sedan?', 'Leda cykeln och be en vuxen om hjälp',
    [['Cykla långsamt hem och titta på bromsen där','Vad händer om någon plötsligt går framför cykeln?'],['Skruva på bromsen själv och prova den i en backe','Hur vet Alva att bromsen håller? Vad händer i backen om den inte gör det?']],
    ['Kan Alva stanna säkert om något händer?','En trasig broms ska lagas av någon som kan det.'],
    'Utan broms går det inte att stanna säkert. Därför leder Alva cykeln, och en vuxen hjälper till att laga den.'),
  V('Vad är ramens uppgift på en cykel?', 'Att hålla ihop de andra delarna',
    [['Att föra kraften till bakhjulet','Vilken del går runt kugghjulen och drar? Är det ramen?'],['Att göra cykeln synlig i mörkret','Vilka delar syns i mörkret? Vad sitter fast i ramen?']],
    ['Vad sitter fast i ramen?','Tänk dig att man tar bort ramen. Vad händer med hjul, sadel och styre?'],
    'Hjul, sadel, styre och pedaler sitter ihop med ramen. Den gör att alla delar hamnar på rätt plats.'),
];
const C2 = [
  V('Många cyklar har ett skydd av plast eller plåt runt kedjan. Vad är skyddets viktigaste uppgift?', 'Kläder och fingrar ska inte fastna',
    [['Kedjan ska gå runt fortare','Skyddet rör inte kedjan. Vad kan komma i kläm när kedjan går runt?'],['Hjulet ska inte tappa luft','Var finns luften? Vad sitter skyddet runt?']],
    ['Vad kan hända med ett löst byxben nära kedjan?','Kedjan drar med sig det som fastnar mellan den och kugghjulet.'],
    'Kedjan och kugghjulen kan dra in tyg och klämma fingrar. Skyddet håller dem borta. Det håller också smuts borta från kedjan.'),
  V('En bromskloss har fastnat. Den trycker mot bakhjulet hela tiden. Vilket annat delsystem påverkas mest?', 'Drivningen, för det blir tungt att trampa',
    [['Styrningen, för styret går inte att vrida','Var sitter klossen, fram eller bak? Vilket hjul vrider styret?'],['Ljuset, för lampan får för mycket ström','Vad har klossen med lampan att göra? Vad försöker bakhjulet göra?']],
    ['Vad ska bakhjulet göra när man trampar?','Klossen håller emot. Vem får arbeta mer då?'],
    'Bakhjulet ska snurra när man trampar. Klossen håller emot, så drivningen måste arbeta hårdare. Delsystemen påverkar varandra.'),
  V('Hannas cykel har fotbroms. Hanna bromsar genom att trampa bakåt. Vilken del används både när Hanna kör framåt och när Hanna bromsar?', 'Kedjan',
    [['Styret','Styret används när man svänger. Vad förbinder pedalerna med bakhjulet?'],['Ringklockan','Den varnar andra. Vad förbinder pedalerna med bakhjulet?']],
    ['Hur kommer kraften från foten till bakhjulet?','Bromsen sitter inne i bakhjulet. Vad går mellan pedalen och hjulet?'],
    'Kedjan för kraften från pedalen till bakhjulet, både framåt och bakåt. Om den går av slutar alltså också fotbromsen att fungera.'),
  N('Ekrar är de tunna pinnarna i ett cykelhjul. Varje hjul på en cykel ska ha 36 ekrar. Framhjulet saknar 3 och bakhjulet saknar 2. Hur många ekrar har cykeln nu?', 67,
    [[72,'Så många ska det vara. Hur många saknas?'],[31,'Det är för ett hjul. Hur många hjul har cykeln?'],[77,'Då lade du till de som saknas. Ska det bli fler eller färre?'],[69,'Du drog bort ekrarna som saknas fram. Vad saknas bak?']],
    ['Hur många ekrar har två hela hjul?','Räkna ut hur många som saknas sammanlagt. Dra sedan bort dem.'],
    'Två hjul ska ha 36 + 36 = 72 ekrar. 3 + 2 = 5 saknas. 72 − 5 = 67.'),
  O('Ida och en vuxen lagar en punktering. Slangen är den mjuka ringen med luft inne i däcket. Ordna stegen.',
    ['De klistrar en lapp över hålet.','De tar ut slangen ur däcket.','De lägger tillbaka slangen i däcket.','De letar upp hålet i slangen.'], 'BDAC',
    ['Var är slangen från början?','Kan man klistra en lapp innan man vet var hålet är?'],
    'De tar ut slangen (B) och letar upp hålet (D). Sedan klistrar de en lapp (A) och lägger tillbaka slangen (C).',
    'Vad måste de kunna se innan lappen kan sättas på?'),
  V('En cykelfabrik ska välja material till en ram. Ramen ska vara stark, väga lite och tåla regn. Vilket material passar bäst enligt tabellen?', 'Material 3',
    [['Material 1','Vilket krav klarar inte material 1? Läs kolumnen Vikt.'],['Material 2','Vad står det om styrkan? Vad ska ramen bära?']],
    ['Vilka tre krav har fabriken?','Stryk ett material så fort det missar ett krav.'],
    'Material 1 väger mycket och rostar. Material 2 är svagt. Material 3 klarar alla tre kraven.',
    TABELL('Tre material (skrivet för övningen)', ['Material','Styrka','Vikt','I regn'], [['1','stark','hög','rostar'],['2','svag','låg','tål det'],['3','stark','låg','tål det']])),
  T('Figuren visar en broms. När handtaget kläms in drar en tunn lina av metall åt klossarna. Vad kallas linan vid frågetecknet?', 'vajer', ['vajern','bromsvajer','bromsvajern','en vajer','wire','bromswire','kabel','bromskabel','wajer','bromswajer','stålvajer','stålwire','bromslina'],
    [['kedja','Kedjan har länkar och går till bakhjulet. Vad kallas en lina av tvinnad metall?'],['sladd','En sladd leder ström. Här behövs något som kan dra. Vad kallas linan?']],
    ['Vad kallas en stark lina som är gjord av metalltrådar?','En linbana hänger i en sådan. Ordet börjar på v.'],
    'Linan heter vajer. Den för kraften från handen till bromsen.', 'Tänk på linan som en linbana hänger i. Vad heter den?', BROMSEN),
  V('Rasmus har ritat en cykel men glömt en del. Vilket delsystem saknar något i ritningen?', 'Styrningen',
    [['Drivningen','Drivningen är pedaler, kugghjul och kedja. Finns de i ritningen?'],['Ingen del saknas','Titta längst fram, högst upp. Vad brukar sitta där?']],
    ['Vad behöver den som cyklar för att kunna svänga?','Gå igenom ritningen: hjul, pedal, kedja, sadel. Vad borde sitta där fram?'],
    'Cykeln saknar styre. Då går det inte att svänga, och det är styrningen som inte fungerar.', CYKEL({}, 'styre')),
  V('Mira ska cykla i mörker med en vuxen. Reglerna säger att lyktan fram ska vara vit eller gul. Lyktan bak ska vara röd. Cykeln ska också ha reflexer. Vad saknas?', 'En röd lykta bak',
    [['En vit lykta bak','Vilken färg ska ljuset bak ha enligt reglerna?'],['En röd lykta fram','Vilken färg ska ljuset fram ha? Finns det redan en lykta där?']],
    ['Vilken rad i listan har ett nej?','Jämför listan med reglerna i frågan. Vilken färg och vilken plats gäller?'],
    'Det finns ingen lykta bak. Den ska vara röd. Då kan andra se på färgen åt vilket håll cykeln är på väg.',
    TABELL('Miras kontroll', ['Del','Finns den?'], [['Broms','ja'],['Ringklocka','ja'],['Lykta fram','ja, vit'],['Lykta bak','nej'],['Reflexer','ja']])),
];
const C3 = [
  V('Tabellen jämför en cykel och en sparkcykel utan motor. Vilken slutsats passar bäst?', 'Två system kan lösa samma uppgift på olika sätt',
    [['En sparkcykel är inget system, för den saknar kedja','Har sparkcykeln delar som samverkar? Måste ett system ha just en kedja?'],['Alla delsystem är likadana på cykeln och sparkcykeln','Läs raden om hur de kommer framåt. Är den lika för båda?']],
    ['Vad är lika och vad är olika i tabellen?','Båda kan köras, styras och bromsas. Görs det på samma sätt?'],
    'Båda har ett sätt att komma framåt, styra och bromsa. Men sparkcykeln drivs av foten mot marken, utan pedaler och kedja.',
    TABELL('Två fordon', ['Uppgift','Cykel','Sparkcykel'], [['Framåt','pedal och kedja','foten mot marken'],['Styra','styre','styre'],['Bromsa','kloss vid hjulet','platta vid hjulet']])),
  V('Novas cykel kommer inte framåt. En vuxen håller upp cykeln och kontrollerar en del i taget. Var är felet?', 'Mellan kedjan och bakhjulet',
    [['Mellan pedalen och kedjan','Rör sig kedjan när pedalen trampas? Är den vägen hel då?'],['Mellan styret och framhjulet','Hör framhjulet till drivningen? Var i tabellen tar rörelsen slut?']],
    ['Hur långt kommer rörelsen?','Leta efter raden där svaret byter från ja till nej.'],
    'Rörelsen når kedjan men inte bakhjulet. Därför sitter felet mellan dem, till exempel i det bakre kugghjulet.',
    TABELL('Rör den sig när pedalen går runt?', ['Del','Rör sig'], [['Främre kugghjulet','ja'],['Kedjan','ja'],['Bakhjulet','nej'],['Framhjulet','nej']])),
  N('En klubb har 7 cyklar. Varje cykel behöver 3 batterier till lampan fram och 2 till lampan bak. Klubben har 20 batterier. Hur många batterier till måste klubben köpa?', 15,
    [[35,'Så många behövs sammanlagt. Hur många finns redan?'],[1,'Då räknade du bara med lamporna fram. Vad behöver lamporna bak?'],[5,'Det är vad en cykel behöver. Hur många cyklar är det?'],[55,'Då lade du till batterierna som finns. Behöver klubben köpa dem?']],
    ['Hur många batterier behöver en cykel?','Räkna ut vad alla cyklar behöver. Jämför med det som redan finns.'],
    'En cykel behöver 3 + 2 = 5 batterier. 7 · 5 = 35. Klubben har 20. 35 − 20 = 15.'),
  V('På en liten ö lånar turister cyklar. Vägarna är steniga, och ingen på ön kan laga däck. Vilka däck är klokast, och varför?', 'Däck 2, för de kan inte få punktering',
    [['Däck 1, för de är mjuka att cykla på','Det är en fördel. Men vad händer när ett sådant däck går sönder på ön?'],['Däck 2, för de är mjukast att cykla på','Läs raden om däck 2. Hur känns de? Vilket problem är viktigast på ön?']],
    ['Vilket problem är viktigast att undvika på ön?','Båda däcken har en nackdel. Vilken nackdel går att leva med där?'],
    'Ingen kan laga däck på ön. Då är det viktigast att slippa punktering. Däck 2 är hårdare, men de fungerar hela dagen.',
    TABELL('Två sorters däck', ['Däck','Fyllt med','Punktering','Känns'], [['1','luft','kan få','mjukt'],['2','gummi','kan inte få','hårt']])),
  V('Skruvarna på många olika cyklar har samma storlek. Vad är den största fördelen med det?', 'Samma verktyg passar till många cyklar',
    [['Alla cyklar kan köra lika fort på vägen','Bestämmer skruven farten? När använder man skruvarna?'],['Skruvarna behöver aldrig dras åt igen','Skruvar kan lossna när det skakar. Vad behöver man då?']],
    ['När har man nytta av att veta skruvens storlek?','Tänk dig en verkstad med många olika cyklar.'],
    'Verkstaden klarar sig med få verktyg. En skruv från en cykel kan också passa på en annan. Det kallas standard när många använder samma mått.'),
  V('Minna har alla delar till en cykel i en låda. Delarna är hela. Minna säger: ”Då har jag ett system som fungerar.” Vad har Minna missat?', 'Delarna måste sitta ihop och samverka',
    [['Delarna måste komma från samma fabrik','Kan delar från olika fabriker passa ihop? Vad gör delarna i lådan just nu?'],['Delarna måste vara fler för att räknas','Det finns system med få delar. Vad gör delarna i lådan just nu?']],
    ['Vad gör delarna med varandra när de ligger i lådan?','Vad betyder det att något är ett system?'],
    'I lådan påverkar delarna inte varandra. Först när de sitter ihop på rätt sätt samverkar de. Då blir det ett system.'),
  O('En cykel har stått ute i regnet hela vintern. Ordna orsak och verkan.',
    ['Det blir tungt att trampa.','Oljan på kedjan sköljs bort.','Regnet faller på cykeln.','Kedjan rostar och blir stel.'], 'CBDA',
    ['Vad händer först, innan kedjan har ändrats?','Olja skyddar metall mot vatten. Vad händer när oljan är borta?'],
    'Regnet faller (C) och sköljer bort oljan (B). Utan olja rostar kedjan (D), och då blir det tungt att trampa (A).',
    'Vad skyddar kedjan från rost, och när försvinner det?'),
  V('Många cyklar har två bromsar, en fram och en bak. De fungerar var för sig. Varför är det en bra lösning?', 'Går den ena sönder finns den andra kvar',
    [['Båda måste användas samtidigt för att cykeln ska stanna','Vad står det i frågan om hur de fungerar? Vad händer om en går sönder?'],['Den bakre bromsen hjälper kedjan att driva hjulet','Vad gör en broms med farten? Vilka delar driver cykeln framåt?']],
    ['Vad skulle hända om cykeln hade en enda broms och den gick sönder?','”Var för sig” betyder att de inte behöver varandra.'],
    'En broms är viktig för säkerheten. Därför finns det två. Går en sönder kan man ändå stanna, och sedan ska den lagas.'),
  V('Kenji och en vuxen vill byta till ett mindre framhjul på en cykel. Bromsklossarna sitter fast i ramen. Vad måste de också kontrollera?', 'Att bromsklossarna når det nya hjulet',
    [['Att ringklockan låter som förut','Påverkar hjulets storlek klockan? Vad sitter nära hjulets kant?'],['Att kedjan passar det nya hjulet','Vilket hjul går kedjan till? Vad sitter nära framhjulets kant?']],
    ['Vilken annan del arbetar ihop med framhjulet?','Det nya hjulet är mindre. Var hamnar kanten då?'],
    'På ett mindre hjul hamnar kanten längre från klossarna. Då kan bromsen sluta fungera. Ändrar man en del kan andra delar påverkas.', NYTTHJUL),
];

omrade({ arskurs:'4', amne:'teknik', omrade:'tekniska-losningar', namn:'Tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak4-strombrytaren', spar:1, uppgift:B1[0] },
    { del:'teknik-ak4-cykeln-som-system', spar:1, uppgift:C1[3] },
    { del:'teknik-ak4-strombrytaren', spar:1, uppgift:B1[1] },
    { del:'teknik-ak4-cykeln-som-system', spar:2, uppgift:C2[1] },
    { del:'teknik-ak4-strombrytaren', spar:2, uppgift:B2[2] },
    { del:'teknik-ak4-cykeln-som-system', spar:2, uppgift:C2[2] },
    { del:'teknik-ak4-strombrytaren', spar:3, uppgift:B3[2] },
    { del:'teknik-ak4-cykeln-som-system', spar:3, uppgift:C3[1] }
  ],
  delar:{
    'teknik-ak4-strombrytaren':{
      titel:'Strömbrytaren',
      forklaring:[
        'En [[strömbrytare]] öppnar och stänger en [[krets]]. När brytaren är stängd är kretsen [[sluten]]. Då går strömmen runt. När brytaren är öppen finns ett [[glapp]], och då stannar strömmen.',
        'En [[tryckknapp]] är stängd bara medan man trycker. En [[vippbrytare]] stannar kvar där man ställer den. Vilken som passar beror på vad saken ska göra.',
        'Två brytare kan sitta [[efter varandra|serie]]. Då måste båda vara stängda. De kan också sitta [[bredvid varandra|parallellt]]. Då räcker det att en är stängd.',
        'Kretsar bygger ni i klassrummet med läraren, bara med små batterier. Rör aldrig vägguttag och öppna inte lampor eller apparater.'
      ],
      exempel:{ titel:'Exempel: radion på hyllan', steg:[
        'En radio med batteri har en knapp som man vrider till på.',
        'Jag undrar vilken sorts brytare som sitter i radion.',
        'Musiken fortsätter när man släpper knappen.',
        'Brytaren stannar alltså kvar i läget på, precis som en vippbrytare.',
        'Kretsen är sluten ända tills någon vrider tillbaka knappen.'
      ] },
      ord:{
        'strömbrytare':'En del som öppnar och stänger en krets. Man säger ofta bara brytare.',
        'krets':'En väg där ström kan gå runt.',
        'sluten':'En sluten krets har inget glapp. Strömmen kan gå runt.',
        'öppen':'En öppen krets är bruten. Ingen ström går.',
        'glapp':'Ett mellanrum där vägen är bruten.',
        'tryckknapp':'En brytare som är stängd bara medan man trycker.',
        'vippbrytare':'En brytare som stannar i det läge man ställer den.',
        'serie':'Delarna sitter efter varandra i samma väg.',
        'parallellt':'Delarna sitter bredvid varandra i var sin väg.'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{
        uppgift:'Ett leksakståg har en tryckknapp. Tåget kör bara medan någon håller inne knappen. Barnen vill bygga på banan medan tåget kör. Förklara vilken brytare som passar bättre och hur den fungerar. Skriv 3–5 meningar.',
        checklista:['Jag skriver vilken brytare som passar bättre.','Jag förklarar hur den brytaren fungerar.','Jag använder ordet krets.','Jag har skrivit 3–5 meningar.'],
        exempel:'Med tryckknappen måste någon hela tiden …',
        modell:{
          1:'En vippbrytare passar bättre. Den stannar i läget på. Då är kretsen sluten hela tiden. Barnen har händerna fria och kan bygga.',
          2:'Jag väljer en vippbrytare till tåget. När man vippar den till på stängs kretsen, och tåget kör. Brytaren stannar kvar i det läget. Därför kan barnen bygga på banan samtidigt.',
          3:'En vippbrytare passar bättre än en tryckknapp här. En tryckknapp öppnar kretsen så fort man släpper den, men vippbrytaren stannar kvar. Då fortsätter strömmen att gå, och barnen kan bygga med båda händerna. En nackdel är att någon kan glömma att stänga av tåget. Då tar batteriet slut fortare.'
        }
      }
    },
    'teknik-ak4-cykeln-som-system':{
      titel:'Cykeln som system',
      forklaring:[
        'En cykel är ett tekniskt [[system]]. Det betyder att många delar [[samverkar|samverka]]. Ensam kan ingen del göra jobbet.',
        'Några delar som hör ihop bildar ett [[delsystem]]. [[Drivningen|drivning]] för kraft från pedalen genom [[kugghjul]] och [[kedja]] till bakhjulet. Styrningen bestämmer riktningen. Bromsarna saktar in. Lyktor och [[reflexer|reflex]] gör att cykeln syns.',
        'Går en del sönder kan ett helt delsystem sluta fungera. Ibland påverkas andra delsystem också.',
        'Håll fingrarna borta från kedjan. Fungerar inte bromsen ska man inte cykla. Be en vuxen om hjälp.'
      ],
      exempel:{ titel:'Exempel: ringklockan', steg:[
        'En ringklocka är ett litet delsystem på cykeln.',
        'Jag undrar hur delarna i klockan samverkar.',
        'Tummen trycker på en arm. Armen får en liten hammare att röra sig.',
        'Hammaren slår mot skålen av metall, och det plingar.',
        'Går armen av hjälper det inte att skålen är hel. Klockan blir tyst.'
      ] },
      ord:{
        'system':'Delar som hör ihop och arbetar tillsammans.',
        'delsystem':'En mindre grupp av delar i ett större system.',
        'samverka':'Att arbeta tillsammans.',
        'drivning':'Delarna som får cykeln att gå framåt.',
        'kugghjul':'Ett hjul med tänder runt kanten.',
        'kedja':'Många små länkar som sitter ihop och går runt kugghjulen.',
        'bromskloss':'En liten kloss som trycks mot hjulet så att det saktar in.',
        'reflex':'En del som skickar tillbaka ljus, så att den syns i mörker.'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{
        uppgift:'Jämför en cykel med en kundvagn i en affär. Vilka delar har båda? Vad har bara cykeln? Förklara hur kundvagnen kommer framåt. Skriv 3–5 meningar.',
        checklista:['Jag skriver något som båda har.','Jag skriver något som bara cykeln har.','Jag förklarar hur kundvagnen kommer framåt.','Jag har skrivit 3–5 meningar.'],
        exempel:'Både cykeln och kundvagnen har hjul, men …',
        modell:{
          1:'Båda har hjul och något att hålla i. Bara cykeln har pedaler och kedja. Kundvagnen går framåt när någon skjuter på den.',
          2:'Både cykeln och kundvagnen har hjul, och man styr dem med händerna. Cykeln har en drivning med pedaler, kugghjul och kedja. Det har inte kundvagnen. Den rullar framåt när någon går bakom och skjuter.',
          3:'Cykeln och kundvagnen är båda system av delar som samverkar. Båda har hjul och ett handtag eller styre som man håller i. Men bara cykeln har en drivning, där kedjan för kraften till bakhjulet. Kundvagnen får sin kraft direkt från personen som skjuter. Därför har den färre delar som kan gå sönder.'
        }
      }
    }
  } });
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Teknik åk 4: Arbetsmetoder för utveckling av tekniska lösningar. Alla namn och banor är skrivna för övningen. Programmen är körda med arbete/test-teknik/ak4/robot.mjs. */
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

/* ---------- Figur: robotens bana ---------- */
const HALL = { u:'uppåt', h:'åt höger', n:'nedåt', v:'åt vänster' };
/* BANA(kolumner, rader, start, håll, { hinder:['B2'], mal:'D1', paket:'C4' }, program): rad 1 är överst. program = rader som visas under banan. */
const BANA = (K, R, start, hall, { hinder = [], mal = '', paket = '' } = {}, program = []) => { const c = 40, x0 = 28, y0 = 26, P = r => [x0 + 'ABCDEF'.indexOf(r[0]) * c + c / 2, y0 + (+r[1] - 1) * c + c / 2]; let s = '';
  for (let i = 0; i <= K; i++) s += `<line x1="${x0 + i * c}" y1="${y0}" x2="${x0 + i * c}" y2="${y0 + R * c}"/>`;
  for (let i = 0; i <= R; i++) s += `<line x1="${x0}" y1="${y0 + i * c}" x2="${x0 + K * c}" y2="${y0 + i * c}"/>`;
  s = `<g stroke="currentColor" stroke-width="1.2">${s}</g>`;
  for (let i = 0; i < K; i++) s += `<text x="${x0 + i * c + c / 2}" y="18" text-anchor="middle">${'ABCDEF'[i]}</text>`;
  for (let i = 0; i < R; i++) s += `<text x="14" y="${y0 + i * c + c / 2 + 5}" text-anchor="middle">${i + 1}</text>`;
  for (const r of hinder) { const [x, y] = P(r); s += `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/><path d="M${x - 14} ${y - 14}l28 28M${x + 14} ${y - 14}l-28 28" stroke="currentColor" stroke-width="2"/>`; }
  if (mal) { const [x, y] = P(mal); s += `<path d="M${x - 9} ${y + 15}V${y - 15}" stroke="currentColor" stroke-width="2.5"/><path d="M${x - 9} ${y - 15}L${x + 13} ${y - 7}L${x - 9} ${y + 1}Z" fill="currentColor"/>`; }
  if (paket) { const [x, y] = P(paket); s += `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="font-weight:700">P</text>`; }
  const [x, y] = P(start), v = { u:0, h:90, n:180, v:270 }[hall];
  s += `<g transform="rotate(${v} ${x} ${y})"><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M${x} ${y - 12}L${x + 8} ${y + 1}H${x + 3}V${y + 11}H${x - 3}V${y + 1}H${x - 8}Z" fill="currentColor"/></g>`;
  const lapp = hinder.length === 1 ? `En låda står i ${hinder[0]}. ` : hinder.length ? `Lådor står i ${hinder.slice(0, -1).join(', ')} och ${hinder.at(-1)}. ` : '';
  return { figure:`<div style="max-width:${Math.round((x0 + K * c + 6) * 1.05)}px;margin-bottom:10px"><svg viewBox="0 0 ${x0 + K * c + 6} ${y0 + R * c + 4}" role="img" aria-label="Rutnät med ${K} kolumner och ${R} rader. Kolumnerna heter A till ${'ABCDEF'[K - 1]}. Rad 1 är överst. Roboten står i ${start} och tittar ${HALL[hall]}. ${lapp}${paket ? `Ett paket ligger i ${paket}. ` : ''}${mal ? `Målflaggan står i ${mal}.` : ''}">${s}</svg></div>` + (program.length ? FIG.lastext('Programmet', program.map((r, i) => `${i + 1}. ${r}`)) : '') }; };

const P1 = [
  V('Pilen visar åt vilket håll roboten tittar. Roboten får kommandot vänster. Åt vilket håll tittar den sedan?', 'Uppåt',
    [['Nedåt','Det blir så om roboten vrider sig åt andra hållet. Vilken sida är robotens vänstra?'],['Åt vänster','Vänster räknas från roboten, inte från dig. Hur ser det ut om du vänder dig som den?']],
    ['Hur står du om du vänder dig åt samma håll som roboten?','Vrid dig ett kvarts varv åt din vänstra sida.'],
    'Roboten tittar åt höger. När den vrider sig ett kvarts varv åt sin vänstra sida tittar den uppåt.', BANA(3, 3, 'B2', 'h')),
  V('I vilken ruta står roboten när programmet är klart?', 'C2',
    [['B3','Där är roboten efter det första kommandot. Vad händer sedan?'],['D3','Då gick roboten rakt fram hela tiden. Vad gör den vid kommando 3?'],['C3','Där vrider sig roboten. Vilket kommando kommer efter det?']],
    ['Var står roboten efter de två första kommandona?','Vid kommando 3 stannar den kvar i rutan och vrider sig.'],
    'Roboten går till B3 och C3. Där vrider den sig, så att den tittar uppåt. Sedan går den en ruta till C2.', BANA(4, 3, 'A3', 'h', {}, ['fram','fram','vänster','fram'])),
  N('Roboten ska gå rakt fram till flaggan. Hur många gånger behövs kommandot fram?', 4,
    [[5,'Räknade du med rutan där roboten redan står?'],[3,'Kommer roboten ända fram till flaggans ruta då?']],
    ['I vilken ruta hamnar roboten efter ett fram?','Räkna stegen mellan rutorna. Startrutan räknas inte.'],
    'Roboten går till B2, C2, D2 och E2. Det är 4 steg, så kommandot fram behövs 4 gånger.', BANA(5, 2, 'A2', 'h', { mal:'E2' })),
  V('Roboten ska till flaggan. Vilket kommando ska stå på rad 3?', 'höger',
    [['vänster','Var hamnar roboten om den vrider sig dit? Var är flaggan?'],['fram','Kommer roboten närmare flaggan då? Åt vilket håll måste den titta?']],
    ['Var står roboten efter två fram?','Åt vilket håll behöver roboten titta för att gå mot flaggan?'],
    'Efter två fram står roboten i B2 och tittar uppåt. Flaggan står till höger. Därför ska den vrida sig åt höger.', BANA(4, 4, 'B4', 'u', { mal:'D2' }, ['fram','fram','…','fram','fram'])),
  O('Roboten ska till flaggan. Ordna programmets tre delar.',
    ['fram 1 gång','höger','fram 3 gånger'], 'CBA',
    ['Åt vilket håll måste roboten gå först?','Hur många rutor är det upp? Hur många är det åt sidan?'],
    'Roboten går 3 rutor uppåt (C) och vrider sig åt höger (B). Sedan går den 1 ruta till flaggan (A).',
    'Följ din ordning på banan med fingret. I vilken ruta hamnar roboten?', (f => ({ figure:f + FIG.lastext(null, ['A. fram 1 gång','B. höger','C. fram 3 gånger']) }))(BANA(4, 4, 'A4', 'u', { mal:'B1' }).figure)),
  T('Noor har skrivit höger där det skulle stå vänster. Därför kör roboten åt fel håll. Vad kallas ett sådant fel i ett program? Ordet börjar på b.', 'bugg', ['en bugg','buggen','bug','buggar'],
    [['bana','Banan är rutorna som roboten går på. Vad kallas felet i programmet?'],['kommando','Ett kommando är en instruktion. Vad kallas det när instruktionen är fel?']],
    ['Vad letar den som programmerar efter när något går fel?','Ordet har fyra bokstäver och liknar ett engelskt ord för en insekt.'],
    'Ett fel i ett program kallas bugg. Den som programmerar letar upp felet och rättar det.', 'Ordet har fyra bokstäver och börjar på b. Vad kallas ett fel i ett program?'),
  V('Vilken instruktion kan en robot följa utan att gissa?', 'Gå fram 2 rutor',
    [['Gå bort till dörren','Hur vet roboten var dörren är och hur långt det är dit?'],['Gå fram en liten bit','Hur långt är en liten bit? Vet roboten det?']],
    ['Vilken instruktion säger precis hur långt roboten ska gå?','En robot gör bara det som står. Var saknas det något?'],
    'I den instruktionen står det exakt vad roboten ska göra och hur långt. De andra kan betyda olika saker.'),
  V('Roboten kör programmet. I vilken ruta står den sedan?', 'B2',
    [['D2','Betyder höger att roboten går åt höger, eller att den vrider sig?'],['B4','Roboten tittar nedåt till slut. Men har den gått någonstans?']],
    ['Finns kommandot fram i programmet?','Kommandona vänster och höger ändrar bara åt vilket håll roboten tittar.'],
    'Roboten vrider sig två gånger och tittar då nedåt. Den har inte fått något fram, så den står kvar i samma ruta.', BANA(4, 4, 'B2', 'u', {}, ['höger','höger'])),
  N('Rutan med kryss är en låda. Roboten kan inte gå in där. På vilken rad i programmet tar det stopp? Svara med radens nummer.', 2,
    [[1,'I vilken ruta hamnar roboten efter rad 1? Är den rutan ledig?'],[3,'Kommer roboten så långt? Var står lådan?']],
    ['Var står roboten efter rad 1?','Vilken ruta försöker roboten gå in i sedan?'],
    'Rad 1 tar roboten till B1. På rad 2 ska den gå till C1, men där står lådan. Det tar stopp på rad 2.', BANA(4, 2, 'A1', 'h', { hinder:['C1'], mal:'D1' }, ['fram','fram','fram'])),
];
const P2 = [
  V('Roboten ska till flaggan utan att köra in i lådan. Vilket program fungerar?', 'fram, höger, fram, fram, vänster, fram, fram',
    [['fram, fram, höger, fram, fram, vänster, fram','Vad finns i rutan som roboten når efter två fram?'],['höger, fram, fram, höger, fram, fram, fram','Åt vilket håll tittar roboten efter det andra höger? Var är flaggan?']],
    ['Vilken ruta måste roboten akta sig för?','Följ varje program med fingret. Vrid dig som roboten.'],
    'Roboten går till A3 och vrider sig före lådan. Den går till C3, vrider sig åt vänster och går upp till C1.', BANA(4, 4, 'A4', 'u', { hinder:['A2'], mal:'C1' })),
  N('Roboten ska till flaggan, men ett kommando är fel. På vilken rad är felet? Svara med radens nummer.', 3,
    [[4,'Där märks felet, för roboten går ut från banan. Men vad gjorde att den tittade åt fel håll?'],[1,'Efter rad 1 och 2 står roboten i A3. Är det på väg mot flaggan?'],[2,'Efter rad 1 och 2 står roboten i A3. Är det på rätt rad för flaggan?']],
    ['Åt vilket håll tittar roboten efter varje rad?','Roboten tittar nedåt från början. Vänd dig som den när den ska vrida sig.'],
    'Roboten tittar nedåt i A3. Vrider den sig åt höger går den ut från banan. På rad 3 ska det stå vänster. Då går roboten till C3.', BANA(4, 4, 'A1', 'n', { mal:'C3' }, ['fram','fram','höger','fram','fram'])),
  V('I vilken ruta står roboten när programmet är klart?', 'C1',
    [['D1','Hur många gånger ska roboten gå på rad 3?'],['E1','Där vrider sig roboten. Vad gör den på rad 3?'],['B1','Räkna stegen på rad 3 en gång till. Hur många är de?']],
    ['Var är roboten efter rad 1?','Skriv upp rutan efter varje steg.'],
    'Roboten går 3 rutor uppåt till E1. Den vrider sig åt vänster och går 2 rutor till C1.', BANA(5, 4, 'E4', 'u', {}, ['upprepa 3 gånger: fram','vänster','upprepa 2 gånger: fram'])),
  N('Ett program har två rader. Rad 1: upprepa 3 gånger: fram, fram. Rad 2: fram. Hur många rutor går roboten?', 7,
    [[6,'Så många rutor går den på rad 1. Vad händer på rad 2?'],[3,'Så många gånger upprepas rad 1. Hur många fram görs varje gång?'],[5,'Då lade du ihop 3 och 2. Vad betyder det att något upprepas 3 gånger?'],[9,'Görs rad 2 också 3 gånger?']],
    ['Hur många rutor går roboten varje gång rad 1 görs?','Räkna klart rad 1 först. Lägg sedan till rad 2.'],
    'Rad 1 ger 3 · 2 = 6 rutor. Rad 2 ger 1 ruta till. 6 + 1 = 7.'),
  V('Programmet tar roboten till B2. Nu ska den i stället stanna i A2. Hur ska programmet ändras?', 'Lägg till fram sist',
    [['Lägg till fram först','Vilken rad hamnar roboten på då? Pröva med fingret.'],['Lägg till höger sist','Vad gör höger? Kommer roboten till en ny ruta?']],
    ['Åt vilket håll tittar roboten när den står i B2?','Hur många rutor är det från B2 till A2?'],
    'I B2 tittar roboten åt vänster, mot A2. Ett fram till på slutet räcker. Läggs det först hamnar roboten i B3.', BANA(5, 4, 'D1', 'n', {}, ['fram','höger','fram','fram'])),
  O('Moa har skrivit ett program. Roboten når inte flaggan. Hur kan Moa hitta och rätta felet? Ordna stegen.',
    ['Moa ändrar kommandot som är fel.','Moa kör det nya programmet och ser om det fungerar.','Moa kör det gamla programmet långsamt, ett kommando i taget.','Moa ser vid vilket kommando roboten kör fel.'], 'CDAB',
    ['Vad behöver Moa veta innan något ändras?','Vad är bra att göra allra sist, när programmet är ändrat?'],
    'Moa kör programmet långsamt (C) och ser var det blir fel (D). Sedan ändrar Moa kommandot (A) och kör det nya programmet (B).',
    'Kan man rätta ett kommando innan man vet vilket som är fel?'),
  T('Ett program fungerar inte. Någon går igenom det rad för rad, letar upp felet och rättar det. Vad heter det med ett ord?', 'felsöka', ['felsöker','felsökning','att felsöka','felsökte','debugga','debugging','avlusa'],
    [['programmera','Att programmera är att skriva programmet. Vad heter det när man letar efter felet?'],['testa','Att testa är att prova. Vad heter det när man också letar efter felet?'],['rätta','Det är en del av arbetet. Vilket ord har med både fel och söka att göra?']],
    ['Vad gör man när man letar efter något?','Ordet är sammansatt av två ord. Vad är det man letar efter?'],
    'Det heter att felsöka. Man letar upp felet och rättar det.', 'Ordet är sammansatt. Vad letar man efter, och vad är ett annat ord för leta?'),
  V('Två program har samma kommandon men i olika ordning. Program 1: fram, höger. Program 2: höger, fram. Roboten startar på samma sätt båda gångerna. Vad stämmer?', 'Den hamnar i olika rutor men tittar åt samma håll',
    [['Den hamnar i samma ruta men tittar åt olika håll','Var är roboten efter program 1? Var är den efter program 2?'],['Den hamnar i samma ruta och tittar åt samma håll','Åt vilket håll går roboten i program 1? Är det samma i program 2?']],
    ['Åt vilket håll tittar roboten när den går i varje program?','Följ program 1 från B2. Börja sedan om i B2 med program 2.'],
    'Program 1 tar roboten till B1. Program 2 tar den till C2. Båda gångerna tittar den åt höger på slutet. Ordningen spelar alltså roll.', BANA(3, 3, 'B2', 'u')),
  V('Programmet är skrivet för en robot som tittar uppåt. Men någon har vridit roboten före starten. I vilken ruta hamnar den nu?', 'A3',
    [['C1','Dit kommer den om den tittar uppåt. Åt vilket håll visar pilen?'],['E3','Åt vilket håll pekar pilens spets?']],
    ['Vad menas med fram för en robot?','Titta på pilen. Fram är dit spetsen pekar.'],
    'Roboten tittar åt vänster. Fram betyder dit roboten tittar. Därför går den till B3 och A3. Starten är också viktig för programmet.', BANA(5, 3, 'C3', 'v', {}, ['fram','fram'])),
];
const P3 = [
  N('Roboten ska till flaggan och får inte gå in i lådorna. Varje fram, vänster och höger räknas som ett kommando. Upprepa får inte användas. Vilket är det lägsta antalet kommandon?', 6,
    [[4,'Så många fram behövs. Måste roboten vrida sig på vägen?'],[5,'Då svänger roboten en enda gång. Står det någon låda på den vägen?'],[7,'Det går att klara med färre. Kan en sväng tas bort?'],[8,'Det går att klara med färre. Finns det en kortare väg?']],
    ['Vilka vägar till flaggan är fria?','Räkna både stegen och gångerna roboten vrider sig.'],
    'Ett kort program är höger, fram, fram, vänster, fram, fram. Det är 6 kommandon. Vägen med en enda sväng är stängd av lådan i A1.', BANA(3, 3, 'A3', 'u', { hinder:['A1','B2'], mal:'C1' })),
  V('Alla fyra kommandona på raden upprepas. I vilken ruta står roboten när programmet är klart?', 'C2',
    [['B3','Där är roboten efter en gång. Hur många gånger ska raden göras?'],['C4','Åt vilket håll tittar roboten efter sista kommandot på raden? Går den bara åt sidan?'],['A2','Följ raden igen. När går roboten åt sidan?']],
    ['Var står roboten när raden är gjord en gång?','Åt vilket håll tittar den då? Börja om från den rutan.'],
    'Första gången går roboten till A3 och B3 och tittar uppåt igen. Andra gången går den till B2 och C2. Vägen ser ut som en trappa.', BANA(5, 4, 'A4', 'u', {}, ['upprepa 2 gånger: fram, höger, fram, vänster'])),
  V('Ett långt program är: fram, fram, vänster, fram, fram, vänster. Vilket kort program gör samma sak?', 'upprepa 2 gånger: fram, fram, vänster',
    [['upprepa 2 gånger: fram, vänster','Hur många fram blir det sammanlagt? Hur många har det långa programmet?'],['upprepa 4 gånger: fram, vänster','Hur många gånger vrider sig roboten då? Hur många gånger gör den det i det långa programmet?']],
    ['Vilken del av programmet kommer flera gånger?','Skriv ut varje kort program i sin helhet. Jämför kommando för kommando.'],
    'Delen fram, fram, vänster kommer två gånger efter varandra. Därför räcker det att skriva den en gång och upprepa den 2 gånger.'),
  N('En robot har gått sönder lite. Den kan gå fram och vrida sig åt höger, men inte åt vänster. Hur många höger i rad ger samma riktning som ett vänster?', 3,
    [[1,'Ett höger ger motsatt sida. Rita ett kryss med fyra riktningar. Var hamnar pilen?'],[2,'Då tittar roboten bakåt. Hur mycket fattas?'],[4,'Då har roboten vridit sig ett helt varv. Åt vilket håll tittar den?']],
    ['Åt hur många olika håll kan roboten titta?','Börja uppåt och vrid ett kvarts varv åt höger i taget. När tittar du åt vänster?'],
    'Från uppåt blir det höger, nedåt och sedan vänster. Tre kvarts varv åt höger ger samma riktning som ett kvarts varv åt vänster.'),
  V('Roboten ska till flaggan, men den går ut från banan. Vilken ändring rättar programmet?', 'Rad 3 ska upprepas 2 gånger',
    [['Rad 1 ska upprepas 2 gånger','På vilken rad i rutnätet står flaggan? Når roboten dit då?'],['Rad 2 ska vara vänster','Finns flaggan till vänster eller till höger om roboten?']],
    ['Var står roboten efter varje rad i programmet?','Räkna rutorna från hörnet till flaggan.'],
    'Rad 1 tar roboten till B1. Rad 2 vrider den åt höger. Till D1 är det 2 rutor, men rad 3 säger 3. Då går roboten ut från banan.', BANA(4, 4, 'B4', 'u', { mal:'D1' }, ['upprepa 3 gånger: fram','höger','upprepa 3 gånger: fram'])),
  V('Roboten ska först hämta paketet P och sedan gå till flaggan. Den tar paketet när den går in i rutan. Vilket program fungerar?', 'fram, fram, vänster, fram, fram',
    [['vänster, fram, fram, höger, fram, fram','Kommer roboten till flaggan? Går den genom rutan med paketet?'],['fram, fram, höger, fram, fram','Åt vilket håll tittar roboten efter höger? Var är flaggan?']],
    ['Vilka två rutor måste roboten besöka?','Skriv upp rutorna som varje program går genom.'],
    'Roboten går till C4 och tar paketet. Där vrider den sig åt vänster och går upp till C2. Ett av de andra programmen når flaggan men missar paketet.', BANA(4, 4, 'A4', 'h', { mal:'C2', paket:'C4' })),
  O('Roboten ska till flaggan och titta uppåt när den är framme. Ordna programmets fyra delar.',
    ['vänster','fram 2 gånger','höger','fram 3 gånger'], 'DABC',
    ['Vilken väg är stängd av lådan?','Vad måste roboten göra allra sist för att titta uppåt?'],
    'Roboten går 3 rutor uppåt (D), vrider sig åt vänster (A) och går 2 rutor (B). Sist vrider den sig åt höger (C), så att den tittar uppåt.',
    'Följ din ordning på banan. Kör roboten in i lådan, och åt vilket håll tittar den på slutet?', (f => ({ figure:f + FIG.lastext(null, ['A. vänster','B. fram 2 gånger','C. höger','D. fram 3 gånger']) }))(BANA(4, 4, 'D4', 'u', { hinder:['B3'], mal:'B1' }).figure)),
  V('Figuren visar roboten när programmet är klart. I vilken ruta startade den?', 'B4',
    [['A4','Hur många rutor gick roboten åt sidan? Räkna fram efter höger.'],['C4','Gick roboten bara uppåt? Vad gjorde den på rad 4?'],['B3','Hur många gånger gick roboten uppåt före rad 3?']],
    ['I vilken ruta stod roboten före rad 4?','Gå baklänges genom programmet, en rad i taget.'],
    'Före rad 4 stod roboten i B2. Före rad 3 tittade den uppåt i samma ruta. Den hade gått 2 rutor uppåt, så den startade i B4.', BANA(4, 4, 'C2', 'h', {}, ['fram','fram','höger','fram'])),
  V('Två program tar en robot till samma ruta, och båda fungerar varje gång. Det ena har 12 rader. Det andra har 4 rader och använder upprepa. Elin säger: ”Bara det korta är rätt.” Vad stämmer bäst?', 'Båda är rätt, men det korta är enklare att ändra',
    [['Det långa är fel, för ett program får inte ha så många rader','Kommer roboten fram med det långa programmet? Vad betyder det att ett program är rätt?'],['Det korta är fel, för roboten måste få varje steg skrivet','Vad betyder upprepa för en robot? Gör den alla steg ändå?']],
    ['Vad är viktigast för att ett program ska vara rätt?','Tänk dig att banan ändras. I vilket program behöver man ändra på fler ställen?'],
    'Ett program är rätt om det gör det som var tänkt. Båda klarar det. Men i ett kort program finns färre rader att läsa och ändra.'),
];

omrade({ arskurs:'4', amne:'teknik', omrade:'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn:'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu:[
    { del:'teknik-ak4-programmera-i-steg', spar:1, uppgift:P1[1] },
    { del:'teknik-ak4-programmera-i-steg', spar:1, uppgift:P1[3] },
    { del:'teknik-ak4-programmera-i-steg', spar:2, uppgift:P2[1] },
    { del:'teknik-ak4-programmera-i-steg', spar:2, uppgift:P2[2] },
    { del:'teknik-ak4-programmera-i-steg', spar:3, uppgift:P3[1] },
    { del:'teknik-ak4-programmera-i-steg', spar:3, uppgift:P3[4] }
  ],
  delar:{
    'teknik-ak4-programmera-i-steg':{
      titel:'Programmera i steg',
      forklaring:[
        'Ett [[program]] är instruktioner i rätt ordning. Varje instruktion kallas ett [[kommando]]. En robot gör bara det som står, inget mer.',
        'Roboten här kan tre kommandon. Fram betyder att den går en ruta dit pilen pekar. Vänster och höger betyder att den [[vrider]] sig ett kvarts varv. Då stannar den kvar i rutan. Vänd dig gärna åt samma håll som roboten när du tänker.',
        'Med [[upprepa]] gör roboten samma sak flera gånger. Då blir programmet kortare.',
        'Ett fel i ett program kallas [[bugg]]. Man kan [[felsöka]] genom att följa programmet ett kommando i taget.'
      ],
      exempel:{ titel:'Exempel: roboten i C3', steg:[
        'Roboten står i ruta C3 och tittar åt vänster. Programmet är: fram, höger, fram.',
        'Fram: roboten går en ruta åt vänster, till B3.',
        'Höger: roboten vrider sig i rutan. Den tittade åt vänster, och nu tittar den uppåt.',
        'Fram: roboten går en ruta uppåt, till B2.',
        'Programmet är klart. Roboten står i B2 och tittar uppåt.'
      ] },
      ord:{
        'program':'Kommandon i rätt ordning som en robot eller dator följer.',
        'kommando':'En instruktion, till exempel fram.',
        'vrider':'Att vrida sig är att vända sig åt ett annat håll utan att flytta sig.',
        'upprepa':'Göra samma sak flera gånger.',
        'bugg':'Ett fel i ett program.',
        'felsöka':'Leta upp ett fel och rätta det.'
      },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{
        uppgift:'En robot ska vattna en blomma i ett fönster. Vattenkannan står på bordet och är full. Skriv instruktionerna i rätt ordning. Förklara också vad som händer om ett av stegen glöms bort. Skriv 3–5 meningar.',
        checklista:['Mina steg står i rätt ordning.','Varje steg säger exakt vad roboten ska göra.','Jag förklarar vad som händer om ett steg saknas.','Jag har skrivit 3–5 meningar.'],
        exempel:'Först ska roboten gå 2 steg fram till …',
        modell:{
          1:'Gå 2 steg fram till bordet. Ta kannan i handtaget. Vrid dig åt höger och gå 3 steg till fönstret. Luta kannan över krukan i tre sekunder och räta upp den igen. Glömmer man kannan får blomman inget vatten.',
          2:'Först går roboten 4 steg fram till bordet och tar kannan i handtaget. Sedan vrider den sig åt vänster och går 2 steg till fönstret. Där lutar den kannan över krukan och räknar till tre. Sist räter den upp kannan igen. Om det sista steget saknas fortsätter vattnet att rinna, och golvet blir blött.',
          3:'Gå 4 steg fram till bordet och ta kannan i handtaget. Vrid dig åt höger och gå 3 steg till fönstret. Luta kannan över krukan, räkna till tre och räta upp den igen. Om den inte vrider sig hamnar vattnet på golvet. En människa hade märkt felet, men roboten gör bara det som står.'
        }
      }
    }
  } });
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Teknik åk 4: Teknik, människa, samhälle och miljö. Alla namn, orter och mätvärden är skrivna för övningen. Fakta kontrollerade 2026-12-25. */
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

/* ---------- Figurer: ledningar, torn och avlopp ---------- */
const LINJE = (p, w = 2.5) => `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
const HUS = (x, y, b, h, namn) => `<path d="M${x - b / 2} ${y}V${y - h}L${x} ${y - h - 14}L${x + b / 2} ${y - h}V${y}Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x}" y="${y - 8}" text-anchor="middle" style="font-weight:700">${namn}</text>`;
/* VAG(['hus','avloppsrör','?','havet']): rutor i en rad uppifrån och ner med pilar emellan */
const VAG = (...rutor) => ({ figure:`<svg viewBox="0 0 300 ${rutor.length * 52 - 14}" role="img" aria-label="Fyra rutor med pilar emellan. Uppifrån och ner står det: ${rutor.map(r => r === '?' ? 'frågetecken' : r).join(', ')}.">${rutor.map((r, i) => { const y = i * 52 + 2; return `<rect x="80" y="${y}" width="140" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="150" y="${y + 21}" text-anchor="middle"${r === '?' ? ' style="font-weight:700"' : ''}>${r}</text>` + (i ? LINJE([[150, y - 18], [150, y - 8]]) + `<polygon points="150,${y - 2} 144,${y - 11} 156,${y - 11}" fill="currentColor"/>` : ''); }).join('')}</svg>` });
/* Tre rör från var sitt hus till en brunn i gatan: A lutar uppåt, B är plant, C lutar nedåt */
const LUTNING = { figure:`<svg viewBox="0 0 300 246" role="img" aria-label="Tre hus med var sitt avloppsrör under marken. Husen står till vänster och gatans stora rör är till höger. Rör A går snett uppåt från huset till gatans rör. Rör B går helt plant. Rör C går snett nedåt från huset till gatans rör.">${['A','B','C'].map((n, i) => { const y = 40 + i * 78, a = y + [36, 25, 14][i], b = y + [14, 25, 36][i];
  return `<text x="6" y="${y - 8}" style="font-weight:700">${n}</text>` + `<path d="M30 ${y}V${y - 18}L52 ${y - 32}L74 ${y - 18}V${y}" fill="none" stroke="currentColor" stroke-width="2"/>` + LINJE([[4, y], [296, y]], 1.5) + LINJE([[52, y], [52, a], [232, b]], 5) + `<circle cx="244" cy="${b}" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/>` + (i ? '' : `<text x="296" y="${y - 6}" text-anchor="end">gata</text><text x="100" y="${y - 6}">hus</text>`); }).join('')}</svg>` };
/* Vattentorn och tre hus. Vattenytan i tornet ligger på y = 62. Hus C når över den. */
const TORN = { figure:`<svg viewBox="0 0 300 214" role="img" aria-label="Ett vattentorn och tre hus på plan mark. En streckad linje visar hur högt vattnet står i tornet. Hus A och hus B är lägre än linjen. Hus C är ett höghus som når över linjen.">
<path d="M14 50H74V84L58 100H30L14 84Z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M15 62H73V84L58 99H30L15 84Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>${LINJE([[36,100],[36,180]], 2)}${LINJE([[52,100],[52,180]], 2)}<text x="44" y="42" text-anchor="middle">vattentorn</text>
<path d="M14 62H296" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/>${LINJE([[2,180],[298,180]], 2)}${LINJE([[44,100],[44,194],[258,194]], 3)}${[118,182,258].map(x => LINJE([[x,194],[x,180]], 3)).join('')}
${HUS(118, 180, 40, 34, 'A')}${HUS(182, 180, 40, 84, 'B')}<rect x="236" y="22" width="44" height="158" fill="none" stroke="currentColor" stroke-width="2"/><text x="258" y="172" text-anchor="middle" style="font-weight:700">C</text>${[34,58,82,106,130].map(y => `<path d="M244 ${y}h8v10h-8zM264 ${y}h8v10h-8z" fill="none" stroke="currentColor" stroke-width="1.2"/>`).join('')}<text x="152" y="210" text-anchor="middle">vattenledning</text></svg>` };
/* NAT(läcka): vattnet kommer från vänster. Kranar 1–4 sitter i huvudröret, ett hus efter varje kran. stangd = nummer på stängd kran, lacka = true ritar ett kryss mellan kran 3 och hus C */
const NAT = ({ stangd = 0, lacka = false } = {}) => ({ figure:`<svg viewBox="0 0 300 160" role="img" aria-label="Ett rör under en gata. Vattnet kommer från vänster. I röret sitter i tur och ordning: kran 1, hus A, kran 2, hus B, kran 3, ${lacka ? 'ett kryss där röret läcker, ' : ''}hus C, kran 4, hus D. ${stangd ? `Kran ${stangd} är stängd och har en ring runt sig.` : ''}"><text x="2" y="138">vatten in</text>${LINJE([[22,122],[22,94]], 2)}<polygon points="22,88 16,98 28,98" fill="currentColor"/>${LINJE([[2,82],[274,82]], 4)}${[0,1,2,3].map(i => { const k = 34 + i * 66, h = 74 + i * 66; return `<path d="M${k - 8} 74L${k + 8} 90V74L${k - 8} 90Z" fill="currentColor"/><text x="${k}" y="112" text-anchor="middle">${i + 1}</text>` + (stangd === i + 1 ? `<circle cx="${k}" cy="82" r="15" fill="none" stroke="currentColor" stroke-width="2.5"/>` : '') + LINJE([[h, 82], [h, 58]], 3) + HUS(h, 58, 40, 28, 'ABCD'[i]); }).join('')}${lacka ? LINJE([[179,73],[193,91]], 3.5) + LINJE([[193,73],[179,91]], 3.5) + `<text x="186" y="132" text-anchor="middle">läcka</text>${LINJE([[186,118],[186,96]], 1.2)}` : ''}<text x="298" y="154" text-anchor="end">1–4 är kranar</text></svg>` });
/* Vattenlås: röret böjer sig som ett U och vatten står kvar i böjen */
const VATTENLAS = { figure:`<svg viewBox="0 0 300 190" role="img" aria-label="Röret under en diskho. Röret går ner från diskhon, böjer sig uppåt som ett U och fortsätter sedan åt höger till avloppet. I botten av böjen står vatten kvar och fyller röret."><path d="M60 14H150L138 40H122V106a30 30 0 0 0 60 0V84H292" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M60 14L72 40H100V106a52 52 0 0 0 104 0H292" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M100 106H122a30 30 0 0 0 60 0H204a52 52 0 0 1 -104 0Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>${LINJE([[100,106],[122,106]], 1.5)}${LINJE([[182,106],[204,106]], 1.5)}<text x="160" y="28">diskho</text><text x="152" y="180" text-anchor="middle">vatten står kvar</text>${LINJE([[152,166],[152,148]], 1.2)}<text x="294" y="74" text-anchor="end">till avloppet</text></svg>` };

const W1 = [
  V('Figuren visar vattnets väg ut från ett hus i en stad. Vad ska stå vid frågetecknet?', 'reningsverk',
    [['vattenverk','Vattenverket renar vatten innan vi dricker det. Är vattnet på väg till eller från huset?'],['brunn','Ur en brunn hämtar man vatten. Vad behöver hända med smutsigt vatten?']],
    ['Är vattnet rent eller smutsigt när det kommer dit?','Vad måste göras med vattnet innan det släpps ut i havet?'],
    'I reningsverket tas det mesta av smutsen bort. Sedan kan vattnet släppas ut i havet.', VAG('hus','avloppsrör','?','havet')),
  V('Smutsigt vatten ska rinna av sig själv från huset till röret i gatan. Vilket rör är rätt byggt?', 'Rör C',
    [['Rör A','Åt vilket håll lutar röret? Kan vatten rinna uppför av sig själv?'],['Rör B','Röret är helt plant. Vad får vattnet att rinna vidare?']],
    ['Åt vilket håll rinner vatten av sig själv?','Följ varje rör från huset till ringen i gatan. Går det upp eller ner?'],
    'Vatten rinner neråt. Rör C lutar nedåt från huset, så vattnet rinner till gatan utan pump.', LUTNING),
  T('Vad kallas den höga byggnaden där rent dricksvatten lagras högt upp? Byggnaden finns i många städer.', 'vattentorn', ['vattentornet','ett vattentorn','vattentornen','vatten torn','vattenreservoar','reservoar'],
    [['vattenverk','Där renas vattnet. Vad heter den höga byggnaden där det lagras?'],['reningsverk','Där renas smutsigt vatten. Vad heter den höga byggnaden för rent vatten?'],['torn','Du är på rätt väg. Vad finns inuti tornet?']],
    ['Vad kan man kalla en byggnad som är hög och smal?','Ordet är sammansatt. Vad förvaras i byggnaden?'],
    'Byggnaden kallas vattentorn. Vattnet står högt upp, och därför trycks det ut i ledningarna.', 'Ordet är sammansatt av två ord. Vad finns i byggnaden, och hur ser den ut?'),
  N('En toalett använder 3 liter vatten för varje liten spolning. Hur många liter blir det på 8 små spolningar?', 24,
    [[11,'Då lade du ihop talen. Hur mycket går åt varje gång?'],[21,'Räkna en gång till. Hur mycket är 3 liter, åtta gånger?'],[5,'Då drog du bort. Blir det mer eller mindre vatten för varje spolning?']],
    ['Hur många liter går åt på två spolningar?','Samma antal liter används varje gång.'],
    '8 · 3 = 24. Det går åt 24 liter.'),
  V('Farid vrider på kranen, och vatten kommer med en gång. Vattenverket ligger långt bort. Hur kan det gå så fort?', 'Rören är redan fulla av vatten',
    [['Vattnet rusar hela vägen på en sekund','Tänk på hur långt det är. Var fanns vattnet innan Farid vred på kranen?'],['Kranen gör nytt vatten när den öppnas','Var kommer vattnet ifrån? Vad finns i röret bakom kranen?']],
    ['Var är vattnet när kranen är stängd?','Tänk på en trädgårdsslang som redan är fylld. Vad händer när man öppnar den?'],
    'Vattnet står i rören hela tiden och trycker mot kranen. När den öppnas rinner det närmaste vattnet ut direkt.'),
  V('En vuxen har gamla mediciner som ska bort. Reningsverket klarar inte att ta bort all medicin ur vattnet. Vart ska medicinen?', 'Till ett apotek',
    [['I toaletten','Vart rinner det sedan? Vad står det om reningsverket?'],['I diskhon','Diskhon och toaletten har samma avlopp. Vad står det om reningsverket?']],
    ['Vad händer med medicin som hamnar i avloppet?','Vem kan mycket om mediciner och kan ta hand om dem?'],
    'Apoteket tar emot gamla mediciner. I avloppet kan de följa med vattnet ut och skada djur i sjöarna.'),
  O('Vad händer när någon spolar i toaletten? Cisternen är behållaren med vatten bakom toalettstolen. Ordna händelserna.',
    ['Vattnet i cisternen rinner ner i toalettstolen.','Vattnet stängs av när cisternen är full.','Någon trycker på knappen.','Cisternen börjar fyllas med nytt vatten.'], 'CADB',
    ['Vad sätter i gång spolningen?','Kan cisternen fyllas på innan den har tömts?'],
    'Någon trycker på knappen (C), och vattnet rinner ner (A). Cisternen fylls med nytt vatten (D). När den är full stängs vattnet av (B).',
    'Vad måste vara tomt innan det kan fyllas på?'),
  V('Diagrammet visar hur mycket vatten en liten by använder. Vad är den troligaste förklaringen till den längsta stapeln?', 'Många spolar, duschar och diskar då',
    [['Vattenverket öppnar först då','Används det något vatten på natten? Vad gör människor innan skolan och jobbet?'],['Det regnar mest då','Vad använder människor vattnet till? Vad gör de på den tiden?']],
    ['Vilken tid på dagen har den längsta stapeln?','Vad gör många människor samtidigt den tiden?'],
    'Den längsta stapeln är morgonen. Då går många upp, spolar i toaletten, duschar och äter frukost.',
    STAPLAR('Byns vatten (skrivet för övningen)', 'kubikmeter', 40, 10, [['natt',5],['morgon',40],['dag',20],['kväll',30]])),
  V('Läs texten. Vad behöver en vattentoalett som ett dass klarar sig utan?', 'Rör som för vatten in och ut',
    [['En grop som töms ibland','Vilken av dem har en grop enligt texten?'],['Ett eget hus på gården','Var låg dasset, och var sitter en vattentoalett i dag?']],
    ['Vad fanns inte i dasset enligt texten?','Vad händer när man spolar? Vart ska allt ta vägen?'],
    'En vattentoalett måste få vatten och bli av med det. Därför kom den när hus hade fått ledningar och avlopp.',
    TEXT('Dasset på gården','Förr låg toaletten ofta i ett litet hus på gården. Den kallades dass. Där fanns inget vatten, bara ett hål och en grop eller en tunna. Någon fick tömma den när den blev full.')),
];
const W2 = [
  V('Vattentornet trycker ut vatten i ledningarna utan pump. Vattnet når nästan lika högt som den streckade linjen. Vilket hus behöver en egen pump för att få vatten högst upp?', 'Hus C',
    [['Hus A','Jämför husets höjd med linjen. Når vattnet hela vägen upp?'],['Hus B','Huset är ganska högt. Men ligger taket över eller under linjen?']],
    ['Vad visar den streckade linjen?','Vilket hus når högre än vattnet i tornet?'],
    'Hus C är högre än vattnet i tornet. De övre våningarna får då inget vatten av sig själva. Där behövs en pump.', TORN),
  V('Kran 2 är stängd. Vilka hus har vatten?', 'Bara hus A',
    [['Hus A och hus B','Sitter hus B före eller efter kran 2? Hur ska vattnet komma dit?'],['Alla utom hus B','Hur kommer vattnet till hus C och D? Vad måste det passera?']],
    ['Från vilket håll kommer vattnet?','Följ röret från vänster. Vid vilken kran tar det stopp?'],
    'Vattnet kommer från vänster och stoppas vid kran 2. Hus A sitter före kranen. Hus B, C och D sitter efter.', NAT({ stangd:2 })),
  V('Under diskhon böjer sig röret som ett U. Där står alltid lite vatten kvar. Vad är det bra för?', 'Lukten från avloppet stoppas',
    [['Vattnet kan användas igen till disk','Är vattnet i böjen rent? Vad finns på andra sidan böjen?'],['Diskhon töms fortare med en böj','Går det fortare att rinna genom en böj? Vad finns på andra sidan?']],
    ['Vad skulle kunna komma upp genom ett tomt rör?','Vattnet fyller hela röret i böjen. Vad kan inte passera då?'],
    'Vattnet fungerar som en propp. Luft från avloppet kommer inte förbi. Böjen kallas vattenlås.', VATTENLAS),
  N('På kvällen finns 900 kubikmeter vatten i tornet. En kubikmeter är 1 000 liter. På morgonen använder staden 250 kubikmeter ur tornet. Samtidigt pumpas 100 kubikmeter in. Hur många kubikmeter finns det sedan i tornet?', 750,
    [[650,'Så blir det om ingenting pumpas in. Vad händer med de 100?'],[550,'Då drog du bort allt. Vilket av talen är vatten som kommer in?'],[1250,'Då lade du till allt. Vilket av talen är vatten som rinner ut?']],
    ['Vilket vatten försvinner ur tornet, och vilket kommer in?','Ta en sak i taget. Börja med det som används.'],
    '900 − 250 = 650. Sedan kommer 100 in: 650 + 100 = 750 kubikmeter.'),
  V('I en stad fylls vattentornet mest på natten. Varför passar natten bra?', 'Då använder få människor vatten',
    [['Då är vattnet renare än på dagen','Vattnet renas på samma sätt hela dygnet. Vad gör människor på natten?'],['Då rinner vattnet uppåt av sig själv','Vad måste lyfta upp vattnet i tornet? Vad gör människor på natten?']],
    ['Vad är annorlunda i husen på natten?','Pumparna ger lika mycket hela dygnet. När blir det vatten över?'],
    'På natten sover många. Då går lite vatten till husen, och resten kan fylla tornet. På morgonen finns det mycket att ta av.'),
  O('Ett reningsverk tar bort det största skräpet först och det minsta sist. Ordna stegen.',
    ['Små bakterier äter upp smuts som är för liten för att synas.','Det renade vattnet släpps ut i en sjö.','Ett galler fångar papper och annat stort skräp.','Vattnet rinner långsamt, så att sand sjunker till botten.'], 'CDAB',
    ['Vad fastnar i ett galler, stora eller små saker?','Jämför storleken på skräp, sand och smuts som inte syns.'],
    'Gallret tar det stora skräpet (C). Sedan sjunker sanden (D). Bakterierna tar den smuts som är minst (A). Till slut släpps vattnet ut (B).',
    'Vilket steg tar bort de största sakerna?'),
  T('Ett rör under gatan har spruckit. Vatten rinner ut i marken. Vad har det blivit på röret? Skriv ett ord.', 'läcka', ['en läcka','läckan','vattenläcka','läckage','ett läckage','hål','spricka','rörbrott','vattenläckage','rörläcka'],
    [['stopp','Vid ett stopp kommer inget vatten förbi. Vad kallas det när vatten kommer ut där det inte ska?']],
    ['Vad säger man om en båt eller en hink som släpper igenom vatten?','Ordet börjar på l.'],
    'Det har blivit en läcka. Då försvinner renat vatten, och någon måste laga röret.', 'Vad kallas det när vatten rinner ut genom ett hål?'),
  V('Läs texten. Varför räckte det inte att bygga avloppsrör?', 'Rören flyttade bara smutsen till sjöar och hav',
    [['Rören var för korta för att nå husen','Vart ledde rören enligt texten? Vad hamnade där?'],['Rören gjorde att folk fick sämre toaletter','Blev det bättre eller sämre inne i städerna? Var uppstod problemet?']],
    ['Vad blev bättre, och vad blev sämre?','Var hamnade smutsen när den hade lämnat husen?'],
    'Husen och gatorna blev renare. Men smutsen fanns kvar, fast i sjöar och hav. Därför behövdes också reningsverk.',
    TEXT('När städerna fick avlopp','Förr rann smutsigt vatten ofta i diken längs gatorna. Det luktade illa, och människor kunde bli sjuka. Därför byggde många städer avloppsrör.','Rören ledde vattnet till närmaste sjö eller hav. Nu blev gatorna renare. Men i sjöarna blev det sämre för både fiskar och badare.','Stockholm fick sitt första reningsverk 1934. På 1970-talet byggdes många reningsverk i Sverige. Då blev vattnet i sjöarna renare igen.')),
  V('Strömmen är borta i en timme. Pumparna i vattenverket står stilla. Ändå kommer det vatten i kranarna. Vad är den troligaste förklaringen?', 'Vattnet rinner ner från vattentornet',
    [['Vattnet pumpas av reningsverket','Vad gör reningsverket? Är det vattnet något man dricker?'],['Vattnet sugs upp av kranarna i husen','Har en kran någon pump? Var finns det vatten som står högt upp?']],
    ['Var i staden finns det rent vatten som redan är lagrat?','Vad får vatten att rinna när ingen pump arbetar?'],
    'Tornet står högt och är fyllt med vatten. Det rinner neråt utan ström. Men till slut blir tornet tomt om pumparna inte startar.'),
];
const W3 = [
  V('Röret läcker vid krysset. En kran ska stängas så att läckan stoppas. Så få hus som möjligt ska bli utan vatten. Vilken kran?', 'Kran 3',
    [['Kran 1','Då stoppas läckan. Men hur många hus blir utan vatten?'],['Kran 2','Då stoppas läckan. Men behöver hus B bli utan vatten?'],['Kran 4','Kommer vattnet fram till läckan före eller efter den kranen?']],
    ['Vilka kranar sitter före läckan?','Flera kranar stoppar läckan. Räkna husen som blir utan vatten för var och en.'],
    'Kran 1, 2 och 3 stoppar läckan. Kran 3 sitter närmast, så bara hus C och D blir utan vatten. Hus A och B har kvar sitt.', NAT({ lacka:true })),
  V('Ett ensamt hus ligger 9 kilometer från närmaste vattenledning. Huset ska få vatten. Vilken lösning är klokast, och varför?', 'En egen brunn, för ett så långt rör kostar mycket',
    [['Ett rör från staden, för brunnsvatten går aldrig att dricka','Många hus på landet har en brunn med bra dricksvatten. Vad är problemet med röret?'],['Ett eget vattenverk med torn, för det har städerna','Hur många ska använda vattnet? Behövs något så stort?']],
    ['Hur många hus ska dela på kostnaden?','Jämför hur mycket som måste byggas i varje lösning.'],
    'Nio kilometer rör till ett enda hus blir dyrt. Därför har många hus på landet en egen brunn. I en stad delar många på samma ledning.'),
  N('En skola har 20 spolningar om dagen på en gammal toalett. Den använder 9 liter varje gång. En ny toalett använder 4 liter. Hur många liter sparar skolan på en dag om den byter?', 100,
    [[180,'Så mycket använder den gamla toaletten. Hur mycket använder den nya?'],[80,'Så mycket använder den nya toaletten. Hur mycket mindre är det än den gamla?'],[5,'Så mycket sparas på en spolning. Hur många spolningar är det?'],[260,'Då lade du ihop toaletterna. Vad ska du göra för att se skillnaden?']],
    ['Hur mycket sparas varje gång någon spolar?','Räkna ut skillnaden för en spolning först. Ta sedan alla spolningar.'],
    'På en spolning sparas 9 − 4 = 5 liter. 20 · 5 = 100. Skolan sparar 100 liter på en dag.'),
  V('I en del gamla stadsdelar finns bara ett rör. Där rinner både regn från gatan och avloppsvatten från husen. Vad kan hända när det regnar mycket?', 'Reningsverket får mer vatten än det hinner rena',
    [['Avloppsvattnet blir så rent att det inte behöver renas','Regnet blandas med smutsen. Försvinner smutsen då?'],['Husen får mer dricksvatten i sina kranar','Är det samma rör som går till kranarna? Vart går det här röret?']],
    ['Vart leder röret?','Vad händer när mycket mer vatten än vanligt kommer på en gång?'],
    'Reningsverket hinner bara med en viss mängd. Kommer det för mycket kan en del rinna ut utan att vara renat. Därför har nyare områden ofta ett eget rör för regnet.'),
  V('Tabellen visar en familj i en stad vid tre olika tider. Ett dass är en toalett utan vatten. Vilken slutsats passar bäst?', 'Systemet byggdes ut i flera steg, inte allt på en gång',
    [['Vattentoaletten kom först, och sedan kom kranen i köket','Läs raden för 1910. Vad fanns i köket då, och var var toaletten?'],['Familjen slutade använda vatten när brunnen togs bort','Varifrån kom vattnet efter brunnen? Läs nästa rad.']],
    ['Vad är nytt på varje rad?','Jämför två rader i taget. Ändras allt samtidigt?'],
    'Först kom kranen, och senare kom vattentoaletten. Varje del av systemet krävde nya rör. Därför tog det tid.',
    TABELL('Ett hus i staden (skrivet för övningen)', ['År','Vatten','Toalett'], [['1870','brunn på gården','dass på gården'],['1910','kran i köket','dass på gården'],['1950','kran i kök och bad','inne, med vatten']])),
  V('Melker säger: ”Reningsverket gör avloppsvattnet till dricksvatten och skickar det till kranarna.” Vad stämmer bättre?', 'Det renade vattnet släpps ut i naturen',
    [['Det renade vattnet lagras i vattentornet','I tornet finns vatten som folk ska dricka. Är vattnet från reningsverket så rent?'],['Vattnet blir inte alls renare i verket','Vad gör gallret och bakterierna? Vart tar vattnet vägen sedan?']],
    ['Är vattnet från reningsverket rent nog att dricka?','Det finns två sorters verk. Vilket av dem har ledningar till kranarna?'],
    'Reningsverket tar bort det mesta av smutsen, men vattnet är inte dricksvatten. Det släpps ut i en sjö, en å eller havet. Vattnet i kranen kommer från vattenverket.'),
  O('Hur kan en stad ha fått sitt första vattenverk på 1800-talet? Ordna orsak och verkan.',
    ['Staden beslutar att bygga ett vattenverk.','Många människor flyttar till staden.','Färre blir sjuka när vattnet är rent.','De gamla brunnarna blir smutsiga, och folk blir sjuka av vattnet.'], 'BDAC',
    ['Vad fanns före problemet med brunnarna?','Varför skulle staden vilja bygga något nytt?'],
    'Många flyttar in (B). Då blir brunnarna smutsiga och folk blir sjuka (D). Staden beslutar att bygga (A), och sedan blir färre sjuka (C).',
    'Vilken händelse är problemet, och vad kom före det?'),
  V('En kommun mäter hur mycket vatten som rinner till tre områden. Klockan 3 på natten sover nästan alla. I vilket område finns det troligen ett trasigt rör?', 'Södra',
    [['Norra','Hur mycket rinner det dit på natten jämfört med de andra?'],['Östra','Där används mest på morgonen. Men vad visar talet från natten?']],
    ['Vilken tid borde nästan inget vatten rinna?','Vilket område använder mycket vatten fast alla sover?'],
    'På natten borde lite vatten rinna. I Södra rinner det 40 liter i minuten ändå. Då rinner det troligen ut någonstans. Morgonens tal visar mest hur många som är vakna.',
    TABELL('Liter i minuten (skrivet för övningen)', ['Område','Kl. 3','Kl. 7'], [['Norra','3','60'],['Södra','40','90'],['Östra','4','120']])),
  V('Under en gata med mycket trafik ska ett nytt rör läggas. Varje gång röret lagas måste gatan stängas. Vilket rör är klokast att välja?', 'Rör 1, för gatan behöver stängas mer sällan',
    [['Rör 2, för det är billigast att köpa in från början','Hur ofta måste gatan stängas då? Vad kostar det i tid och arbete?'],['Rör 3, för det är varken bäst eller sämst på något','Är det viktigast på den här platsen? Vad är problemet med just den gatan?']],
    ['Vad är det största problemet på den här gatan?','Läs kolumnen Lagas. Räkna ut ungefär hur ofta det blir på 40 år.'],
    'Rör 1 kostar mest att köpa men lagas bara en gång på 40 år. Rör 2 lagas ungefär fyra gånger på samma tid. På en gata med mycket trafik är det värt mer att slippa gräva.',
    TABELL('Tre rör (skrivet för övningen)', ['Rör','Pris','Lagas'], [['1','högt','vart 40:e år'],['2','lågt','vart 10:e år'],['3','mellan','vart 20:e år']])),
];

omrade({ arskurs:'4', amne:'teknik', omrade:'teknik-manniska-samhalle-och-miljo', namn:'Teknik, människa, samhälle och miljö',
  vadKanDu:[
    { del:'teknik-ak4-vattnets-vag', spar:1, uppgift:W1[0] },
    { del:'teknik-ak4-vattnets-vag', spar:1, uppgift:W1[1] },
    { del:'teknik-ak4-vattnets-vag', spar:2, uppgift:W2[1] },
    { del:'teknik-ak4-vattnets-vag', spar:2, uppgift:W2[4] },
    { del:'teknik-ak4-vattnets-vag', spar:3, uppgift:W3[0] },
    { del:'teknik-ak4-vattnets-vag', spar:3, uppgift:W3[5] }
  ],
  delar:{
    'teknik-ak4-vattnets-vag':{
      titel:'Vattnets väg i huset',
      forklaring:[
        'Vatten och avlopp är ett [[tekniskt system]]. Delarna hänger ihop. I ett [[vattenverk]] renas vatten från en sjö eller från marken. Då blir det [[dricksvatten]].',
        'Pumpar för vattnet vidare i [[ledningar|ledning]]. En del lagras i ett [[vattentorn]]. Tornet är högt, och därför trycks vattnet ut till husen av sin egen tyngd.',
        'Det smutsiga vattnet rinner ut genom [[avloppet|avlopp]]. Sedan kommer det till ett [[reningsverk]]. Ett galler fångar stort skräp, och sand sjunker till botten. Små bakterier äter smuts. Till slut släpps vattnet ut i en sjö eller havet.',
        'Systemet har ändrats. Förr hämtade många vatten ur en brunn på gården. Städerna byggde ledningar och avlopp bland annat för att färre skulle bli sjuka. Alla är inte kopplade till kommunens rör. Många hus på landet har en egen brunn.'
      ],
      exempel:{ titel:'Exempel: duschen i simhallen', steg:[
        'Någon duschar i en simhall. Jag vill följa vattnet genom systemet.',
        'In: rent vatten kommer i en ledning från vattenverket.',
        'I huset: en del av vattnet värms. Kallt och varmt blandas i duschen.',
        'Ut: vattnet rinner ner i golvbrunnen och vidare i avloppet.',
        'Delarna hänger ihop. Blir det stopp i golvbrunnen går det inte att duscha, fast det finns rent vatten.'
      ] },
      ord:{
        'tekniskt system':'Delar som människor har byggt och som arbetar tillsammans.',
        'vattenverk':'En plats där vatten renas så att det går att dricka.',
        'dricksvatten':'Vatten som är rent nog att dricka.',
        'ledning':'Ett rör som vatten går i.',
        'vattentorn':'En hög byggnad där rent vatten lagras.',
        'avlopp':'Rör som för bort smutsigt vatten.',
        'reningsverk':'En plats där smutsigt vatten renas innan det släpps ut.',
        'pump':'En maskin som trycker vatten framåt eller uppåt.',
        'brunn':'Ett djupt hål i marken där man hämtar vatten.'
      },
      antal:8,
      spar:{ 1:W1, 2:W2, 3:W3 },
      skriv:{
        uppgift:'Förr hämtade många familjer i städerna vatten ur en brunn på gården. Jämför med hur det fungerar i dag. Vad har blivit bättre? Finns det någon nackdel med det nya systemet? Skriv 3–5 meningar.',
        checklista:['Jag skriver hur familjen fick vatten förr.','Jag skriver hur vattnet kommer till huset i dag.','Jag skriver en sak som har blivit bättre och en nackdel.','Jag har skrivit 3–5 meningar.'],
        exempel:'Förr gick någon ut till brunnen med en hink. I dag …',
        modell:{
          1:'Förr hämtade familjen vatten i brunnen med en hink. I dag kommer vattnet i rör till kranen. Det är bättre, för ingen behöver bära. En nackdel är att rören kan gå sönder.',
          2:'Förr bar någon i familjen hem vatten från brunnen varje dag. I dag renas vattnet i ett vattenverk och går i ledningar till huset. Nu slipper man bära, och vattnet kontrolleras. En nackdel är att många hus blir utan vatten samtidigt om något går sönder.',
          3:'Förr hämtade familjen vatten ur en brunn, och det tog tid och kraft. I dag kommer renat vatten i ledningar från vattenverket. Det bästa är att vattnet kontrolleras, så att färre blir sjuka. En nackdel är att systemet är stort och måste skötas hela tiden. Blir det fel på ett ställe kan hela kvarteret bli utan vatten.'
        }
      }
    }
  } });
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
