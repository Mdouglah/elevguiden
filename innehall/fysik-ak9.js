/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: fysiken-i-naturen-och-samhallet === */
/* === fysik åk 9: Fysiken i naturen och samhället === */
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
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const r1 = n => Math.round(n * 10) / 10;
/* Förenklad atom: p protoner (+) och n neutroner i kärnan (en i mitten, sex runt om, resten ytterst), skal: antal elektroner per ring. */
const ATOM = (p, n, skal) => { const cx = 150, cy = 104, k = p + n; let s = '', np = 0;
  for (let i = 0; i < k; i++) { const ring = i === 0 ? 0 : i < 7 ? 1 : 2, m = ring === 1 ? Math.min(6, k - 1) : k - 7, a = ring === 1 ? (i - 1) / m : (i - 7) / m, r = [0, 19, 38][ring];
    const x = r1(cx + r * Math.sin(2 * Math.PI * a)), y = r1(cy - r * Math.cos(2 * Math.PI * a)), plus = Math.floor((i + 1) * p / k) > np; if (plus) np++;
    s += `<circle cx="${x}" cy="${y}" r="9" ${plus ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="1.5"/>` + (plus ? `<text x="${x}" y="${r1(y + 5)}" text-anchor="middle">+</text>` : ''); }
  skal.forEach((e, j) => { const r = [64, 92][j], v0 = [0.4, 0.9][j], g = 9 / r; let d = '';
    for (let i = 0; i < e; i++) { const a = v0 + 2 * Math.PI * i / e, b = v0 + 2 * Math.PI * (i + 1) / e, P = v => `${r1(cx + r * Math.sin(v))} ${r1(cy - r * Math.cos(v))}`;
      d += `<path d="M${P(a + g)} A${r} ${r} 0 ${b - a - 2 * g > Math.PI ? 1 : 0} 1 ${P(b - g)}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>`;
      const x = r1(cx + r * Math.sin(a)), y = r1(cy - r * Math.cos(a)); d += `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${r1(y + 4.5)}" text-anchor="middle">−</text>`; }
    s += d; });
  s += `<text x="150" y="226" text-anchor="middle">+ proton, tom kula neutron, − elektron</text><text x="150" y="246" text-anchor="middle">Modellen är inte i skala.</text>`;
  return SVG(252, `Förenklad modell av en atom, inte i skala. I kärnan finns ${p} kulor med plustecken och ${n} kulor utan tecken. Runt kärnan finns ${skal.join(' och ')} små kulor med minustecken på ${skal.length === 1 ? 'en ring' : 'två ringar'}.`, s); };
/* Andelen instabila kärnor som finns kvar. h: halveringstid, max: sista tiden (fyra halveringstider). */
const KURVA = (h, max, enhet) => { const x0 = 50, x1 = 280, y0 = 190, y1 = 34, X = v => r1(x0 + v / max * (x1 - x0)), Y = v => r1(y0 - v / 100 * (y0 - y1)); let s = '';
  for (let v = 0; v <= max; v += h) s += `<line x1="${X(v)}" y1="${y1}" x2="${X(v)}" y2="${y0}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${X(v)}" y="${y0 + 18}" text-anchor="middle">${v}</text>`;
  for (let v = 0; v <= 100; v += 25) s += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${x0 - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  const p = []; for (let i = 0; i <= 100; i++) { const t = max * i / 100; p.push(`${X(t)},${Y(100 * Math.pow(0.5, t / h))}`); }
  s += `<polyline points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="3"/><text x="4" y="16">Kvar (procent)</text><text x="${x1}" y="${y0 + 36}" text-anchor="end">Tid (${enhet})</text>`;
  return SVG(232, `Kurva över hur många procent av de instabila kärnorna som finns kvar. Tid 0: 100 procent. ${[1, 2, 3, 4].map(i => `${h * i} ${enhet}: ${fmt(100 / 2 ** i)} procent`).join('. ')}.`, s); };
const PRICK = (x, y, r, fylld) => `<circle cx="${x}" cy="${y}" r="${r}" ${fylld ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="1.5"/>`;
const BANA = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>`;
const TX = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
/* Äldre världsbild: jorden i mitten, månen, solen och Jupiter på var sin cirkel (40, 68 och 96 från mitten). */
const VARLD = () => SVG(236, 'Modell med jorden i mitten. Runt jorden går månen på den innersta cirkeln, solen på nästa och Jupiter på den yttersta. Inte i skala.',
  BANA(150, 104, 40) + BANA(150, 104, 68) + BANA(150, 104, 96) + PRICK(150, 104, 9, 1) + TX(150, 130, 'jorden')
  + `<circle cx="150" cy="64" r="5" fill="currentColor"/>` + TX(150, 55, 'månen') + `<circle cx="218" cy="104" r="10" fill="currentColor"/>` + TX(250, 109, 'solen', 'start')
  + `<circle cx="54" cy="104" r="7" fill="currentColor"/>` + TX(54, 130, 'Jupiter') + TX(150, 228, 'Inte i skala.'));
/* Solen i mitten, Venus bana 58 och jordens bana 80 (0,72 : 1). Tre lägen för Venus. */
const VENUS = () => SVG(226, 'Solen i mitten med Venus bana och jordens bana runt om. Jorden är längst ner. Venus är utsatt i tre lägen. Läge A är bortom solen, sett från jorden. Läge B är nära jorden, mellan jorden och solen. Läge C är vid sidan av solen. Himlakropparnas storlek är inte i skala.',
  BANA(150, 96, 58) + BANA(150, 96, 80) + `<circle cx="150" cy="96" r="12" fill="currentColor"/>` + TX(150, 126, 'solen') + PRICK(150, 176, 8, 1) + TX(166, 192, 'jorden', 'start')
  + [[165, 40, 'A', 0, -9], [135, 152, 'B', -15, 14], [206.6, 82, 'C', 13, 5]].map(([x, y, n, dx, dy]) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>` + `<text x="${x + dx}" y="${y + dy}" text-anchor="middle" style="font-weight:700">${n}</text>`).join('')
  + TX(150, 218, 'Kropparnas storlek är inte i skala.'));

/* ---------- Del 1: Energikällor och klimat ---------- */
const ELAR = TABELL('Sveriges elproduktion i TWh', ['Energislag','2010','2025'], [['Vattenkraft','66,8','66,9'],['Kärnkraft','55,6','44,8'],['Vindkraft','3,5','39,0'],['Värmekraft','19,1','11,8']]);
const E1 = [
  V('I vilken grupp är alla energikällorna förnybara?', 'Vind, sol och biobränsle',
    [['Vatten, vind och uran','Uran är bränslet i kärnkraftverk. Bildas det nytt uran i berget?'],['Sol, vatten och naturgas','Naturgas är ett fossilt bränsle. Hur lång tid tar det för naturen att bilda ny?']],
    ['Vad ska hända med en energikälla för att den ska kallas förnybar?','Pröva ett ord i taget i varje grupp. Det räcker att ett av dem tar slut för att gruppen ska falla bort.'],
    'Vind och sol tar inte slut, och nya växter kan ge nytt biobränsle. Uran och naturgas förnyas inte.'),
  N('Ett element har effekten 1,5 kW. Det går hela tiden i 4 timmar. Hur många kilowattimmar (kWh) använder det?', 6,
    [[5.5,'Du har lagt ihop talen. Hur räknar man när samma effekt pågår i flera timmar?'],[0.375,'Du har delat effekten med tiden. Blir energin mindre när elementet är på längre?'],[6000,'Effekten är redan i kilowatt. Behöver något göras om?']],
    ['Hur mycket energi går åt på en enda timme?','Använd E = P · t, med effekten i kilowatt och tiden i timmar.'],
    'E = P · t = 1,5 kW · 4 h = 6 kWh.'),
  V('Tabellen visar Sveriges elproduktion under två år. Vilket energislag ökade mest i TWh?', 'Vindkraft',
    [['Vattenkraft','Vattenkraften är störst. Men hur mycket skiljer sig de två åren åt?'],['Kärnkraft','Jämför de två talen för kärnkraft. Åt vilket håll gick det?'],['Värmekraft','Jämför de två talen för värmekraft. Åt vilket håll gick det?']],
    ['Frågar uppgiften efter det största talet eller den största ökningen?','Räkna ut skillnaden mellan 2025 och 2010 för varje rad.'],
    'Vindkraften ökade från 3,5 till 39,0 TWh, alltså med 35,5 TWh. Vattenkraften var nästan oförändrad. De andra två minskade. Källa: SCB.', ELAR),
  O('Så fungerar växthuseffekten. Ordna stegen från början till slut.', ['Marken sänder ut värmestrålning','Solljuset går genom atmosfären','En del av värmestrålningen skickas tillbaka mot marken','Marken tar upp ljuset och blir varmare','Växthusgaser tar upp en del av värmestrålningen'], 'BDAEC',
    ['Varifrån kommer energin från början?','Marken måste värmas innan den kan skicka ut mer värmestrålning. Vad händer med strålningen på vägen ut?'],
    'Solljuset når marken, som värms och sänder ut värmestrålning. Växthusgaserna tar upp en del av den och skickar en del tillbaka.', 'Vad måste ha hänt med marken innan den kan stråla ut värmen? Vad kan gaserna ta upp först då?'),
  V('Ett kraftvärmeverk eldar med grenar och toppar som blivit över i skogen. Vilken energikälla använder verket?', 'Biobränsle',
    [['Fossilt bränsle','Hur länge sedan växte träden som grenarna kommer från?'],['Geotermisk energi','Geotermisk energi är värme från jordens inre. Var fanns energin här innan den hamnade i grenarna?']],
    ['Vad är bränslet gjort av?','Bränslet kommer från växter som levde nyligen. Vilket av orden börjar med en del som betyder liv?'],
    'Grenar och toppar är biobränsle: växter som har levt nyligen. Verket ger både el och fjärrvärme.'),
  V('Ozonlagret finns högt upp i atmosfären. Vilken uppgift har det för livet på jorden?', 'Det tar upp mycket av solens UV-strålning',
    [['Det hindrar markens värme från att lämna jorden','Det är växthusgasernas huvudroll. Vilken sorts strålning från solen är ozonlagret känt för?'],['Det samlar upp koldioxid från fossila bränslen','Koldioxid blandas i hela luften. Vilken strålning når marken om ozonlagret blir tunt?']],
    ['Vad skyddar ozonlagret huden och ögonen mot?','Tänk på varför forskare varnar för mer solbränna där ozonlagret är tunt.'],
    'Ozonlagret tar upp en stor del av solens UV-strålning. Det är en annan sak än växthuseffekten.'),
  N('Diagrammet visar elen från ett hus med solceller. Hur många gånger så mycket el gav solcellerna i juni som i februari?', 4,
    [[600,'Du har räknat ut skillnaden i kWh. Hur räknar man när frågan är hur många gånger så mycket?'],[0.25,'Du har delat det lilla talet med det stora. Vilken månad ska du börja med?'],[2,'Läs av staplarna igen. Hur långt når juni?']],
    ['Vad är värdet för varje månad?','Dela värdet för juni med värdet för februari.'],
    'Juni: 800 kWh. Februari: 200 kWh. 800 : 200 = 4. I Sverige ger solceller mest el på sommaren.',
    STAPLAR('El från solceller på ett tak', 'kWh', 800, 200, [['februari',200],['april',600],['juni',800],['oktober',200]])),
  T('I ett kärnkraftverk blir vatten till ånga. Ångan får ett hjul med många skovlar att snurra. Hjulet driver en generator som ger el. Vad kallas hjulet?', 'turbin', ['turbinen','en turbin','ångturbin','ångturbinen','turbinhjul'],
    [['generator','Generatorn gör el av rörelsen. Vad heter delen som ångan trycker på?'],['reaktor','I reaktorn klyvs atomkärnor så att det blir varmt. Vad snurrar sedan?']],
    ['Vilken del får rörelseenergi av ångan?','Samma sorts del finns i vattenkraftverk, där vattnet trycker på skovlarna. Ordet står i ordförklaringarna.'],
    'Hjulet kallas turbin. Kärnkraft, vattenkraft och biobränsle använder alla en turbin och en generator.', 'Leta bland ordförklaringarna. Vad heter hjulet som ånga eller vatten får att snurra?'),
  V('Kärnkraft ger mycket låga utsläpp av koldioxid. Varför räknas den ändå inte som förnybar?', 'Uranet förnyas inte när det har använts',
    [['Avfallet måste förvaras under lång tid','Det är en nackdel. Men vad handlar ordet förnybar om?'],['Kraftverken tar många år att bygga','Säger byggtiden något om ifall bränslet tar slut?']],
    ['Vad betyder ordet förnybar?','Ordet handlar om själva energikällan, inte om utsläpp, avfall eller kostnad.'],
    'Förnybar betyder att energikällan fylls på hela tiden. Uran bryts ur berg och förnyas inte. Låga utsläpp och förnybar är två olika egenskaper.'),
];
const E2 = [
  N('En frys har medeleffekten 25 W. Hur många kilowattimmar använder den på 30 dygn?', 18,
    [[18000,'Det är svaret i wattimmar. Hur många wattimmar går det på en kilowattimme?'],[0.75,'Du har räknat med 30 timmar. Hur många timmar är 30 dygn?'],[750,'Du har räknat 25 · 30. Vilken enhet ska tiden ha?']],
    ['Vilka enheter måste effekten och tiden ha för att svaret ska bli i kWh?','Gör om dygn till timmar och watt till kilowatt innan du multiplicerar.'],
    '30 dygn är 30 · 24 = 720 h. 25 W = 0,025 kW. E = P · t = 0,025 · 720 = 18 kWh.'),
  N('En speldator har effekten 200 W. Den är på 5 timmar om dagen i 10 dagar. Elen kostar 2 kr per kWh. Hur många kronor kostar elen?', 20,
    [[10,'Du har räknat ut energin i kWh. Vad kostar den?'],[2,'Du har räknat med en enda dag. Hur många dagar gäller frågan?'],[20000,'Priset gäller kilowattimmar. Vilken enhet har din energi?']],
    ['Vad behöver du veta innan du kan använda priset?','Räkna först ut hur många timmar datorn är på sammanlagt. Skriv effekten i kilowatt.'],
    'Tiden är 5 · 10 = 50 h. E = P · t = 0,2 kW · 50 h = 10 kWh. Kostnaden är 10 · 2 = 20 kr.'),
  N('Tabellen visar elproduktionen i ett land under ett år. Hur många procent av elen är förnybar?', 60,
    [[48,'Du har lagt ihop rätt energislag. Men svaret ska vara i procent. Hur stor del av hela produktionen är det?'],[85,'Du har räknat med kärnkraften. Är uran förnybart?'],[55,'Har du fått med alla tre förnybara energislag?'],[75,'Du har räknat med naturgasen. Är den förnybar?']],
    ['Vilka rader i tabellen är förnybara energikällor?','Lägg ihop de förnybara raderna. Dela sedan med summan av alla rader.'],
    'Förnybart: 30 + 14 + 4 = 48 TWh. Allt: 80 TWh. 48 : 80 = 0,60 = 60 %.',
    TABELL('Elproduktion under ett år', ['Energislag','TWh'], [['Vattenkraft','30'],['Kärnkraft','20'],['Vindkraft','14'],['Naturgas','12'],['Solkraft','4']])),
  V('Människor släpper ut koldioxid, och halten i luften ökar. Vad ändras då i växthuseffekten?', 'Mer av markens värmestrålning fångas upp',
    [['Mer av solens ljus kommer fram till marken','Koldioxid släpper igenom solljuset ungefär som förut. Vilken strålning är det gasen tar upp?'],['Mer UV-strålning släpps in och värmer marken','UV-strålningen hör ihop med ozonlagret. Vilken strålning går från marken och utåt?']],
    ['Vilken sorts strålning tar koldioxid upp?','Följ energin: solljus in, något annat ut. Var på vägen gör gasen skillnad?'],
    'Koldioxid tar upp en del av värmestrålningen från marken. Mer koldioxid gör att mer värme stannar kvar. Det är den förstärkta växthuseffekten.'),
  N('Jordens medeltemperatur är ungefär 15 °C. Den naturliga växthuseffekten gör jorden ungefär 33 grader varmare än den annars skulle vara. Ungefär vilken medeltemperatur skulle jorden ha utan växthuseffekt? Svara i °C.', -18,
    [[18,'Kontrollera tecknet. Är svaret över eller under noll när du tar bort 33 från 15?'],[48,'Du har lagt till 33 grader. Blir det varmare eller kallare utan växthuseffekten?']],
    ['Skulle jorden vara varmare eller kallare utan växthuseffekten?','Börja på 15 på en termometer och gå 33 steg åt rätt håll.'],
    '15 − 33 = −18. Utan den naturliga växthuseffekten skulle medeltemperaturen vara ungefär −18 °C. Den naturliga växthuseffekten behövs alltså. Problemet är att den förstärks.'),
  V('En natt blåser det hårt, och vindkraftverken ger mer el än vad som behövs. Vattenkraftverken körs då på låg effekt. Vad är vinsten med det?', 'Vattnet sparas till en dag med mindre vind',
    [['Vinden fyller på vattnet i dammarna','Dammarna fylls av regn och smält snö. Vad händer med vattnet när mindre av det släpps ut?'],['Vattenkraften slutar då att påverka älven','Dammen finns kvar i älven. Vad kan man göra med vattnet som inte används i natt?']],
    ['Vad händer med vattnet i dammen när turbinerna går långsamt?','Jämför vatten och vind. Vilken av energikällorna går det att spara till senare?'],
    'Vatten bakom en damm är lagrad energi. När det blåser sparas vattnet, och när vinden är svag släpps mer vatten på. Så kan energikällorna komplettera varandra.'),
  V('Ett vindkraftverk har effekten 3 MW när det går för fullt. Under ett helt år skulle det då ge ungefär 26 000 MWh. I verkligheten gav det 9 000 MWh. Vilken är den viktigaste orsaken?', 'Vinden är oftast för svag för full effekt',
    [['Den mesta elen försvinner i ledningarna från verket','En liten del av elen blir värme i ledningarna. Kan det förklara en så stor skillnad?'],['3 MW är verkets medeleffekt under året','Vad skulle verket ha gett om medeleffekten var 3 MW?']],
    ['Vad måste gälla under årets alla timmar för att verket ska ge 26 000 MWh?','Talet 26 000 räknar med full effekt dag och natt. Hur är vädret i verkligheten?'],
    'Full effekt kräver ganska hård vind, och så blåser det bara en del av tiden. Därför jämför man kraftverk både efter effekt och efter hur mycket energi de ger på ett år.'),
  V('En energikälla har de här egenskaperna: mycket låga utsläpp av koldioxid, ger el oavsett väder, är inte förnybar. Vilken är det?', 'Kärnkraft',
    [['Vattenkraft','Två av egenskaperna passar. Men tar vattnet i älven slut?'],['Naturgas','Naturgas är inte förnybar. Vad bildas när den brinner?'],['Solkraft','Ger solceller el oavsett väder?']],
    ['Vilken egenskap stryker flest alternativ?','Pröva en egenskap i taget och stryk de energikällor som inte passar.'],
    'Kärnkraft har mycket låga utsläpp av koldioxid och påverkas lite av vädret, men uranet förnyas inte. Vattenkraft är förnybar, naturgas ger mycket koldioxid och solkraft beror på vädret.'),
  V('En rubrik säger: ”Hålet i ozonlagret är orsaken till att klimatet blir varmare.” Vilken rättelse är bäst?', 'Främsta orsaken är mer växthusgaser i luften',
    [['Hålet i ozonlagret gör i stället klimatet mycket kallare','Ozonlagret påverkar främst en annan sorts strålning. Vilka gaser håller kvar markens värmestrålning?'],['Klimatet blir varmare av att solen har kommit närmare','Jordens bana har inte ändrats så. Vad har ökat i luften sedan människor började elda fossila bränslen?']],
    ['Vad påverkar ozonlagret, och vad påverkar växthusgaserna?','Skilj mellan UV-strålning in till marken och värmestrålning ut från marken.'],
    'Uppvärmningen beror främst på mer koldioxid och andra växthusgaser. Ozonlagret skyddar mot UV-strålning. Det blev tunnare av andra utsläpp, som länderna har kommit överens om att minska.'),
];
const E3 = [
  V('En insändare om energi har fyra meningar. Vilken av dem går att kontrollera med mätningar?', 'Kommunens solceller gav 40 000 kWh förra året.',
    [['Solceller är den finaste energikällan som finns.','Hur skulle man mäta vad som är finast?'],['Kommunen borde ha satsat på något annat.','Ordet borde visar vad någon tycker. Finns det något att mäta?'],['Vindkraftverk passar inte in i vårt landskap.','Människor kan tycka olika om samma landskap. Vilken mening innehåller något som en mätare visar?']],
    ['Vad är skillnaden mellan fakta och en åsikt?','Leta efter en mening som två personer med olika åsikter ändå kan kontrollera på samma sätt.'],
    'Mängden el visas av en elmätare. De andra meningarna är värderingar. De kan vara viktiga i en debatt, men de går inte att avgöra med en mätning.'),
  N('En skola byter 10 lampor. De gamla har effekten 36 W, de nya 16 W. Lamporna lyser 2 000 timmar per år. Hur många kilowattimmar sparar skolan på ett år?', 400,
    [[40,'Du har räknat med en enda lampa. Hur många byter skolan?'],[720,'Det är vad de gamla lamporna använder. Vad är skillnaden mot de nya?'],[320,'Det är vad de nya lamporna använder. Hur mycket mindre är det än förut?'],[400000,'Det är svaret i wattimmar. Vilken enhet frågar uppgiften efter?']],
    ['Hur mycket lägre blir effekten för varje lampa?','Räkna ut hur mycket effekten minskar för alla lampor tillsammans. Gör om till kilowatt före multiplikationen.'],
    'Varje lampa sparar 36 − 16 = 20 W. Tio lampor sparar 200 W = 0,2 kW. E = P · t = 0,2 · 2 000 = 400 kWh.'),
  V('Sverige producerade ungefär 145 TWh el år 2010 och 167 TWh år 2025. Vattenkraften gav ungefär 67 TWh båda åren. Vad hände med vattenkraftens andel av elen?', 'Den minskade, fast mängden var lika stor',
    [['Den var oförändrad, för mängden var lika stor','Andel betyder del av det hela. Var det hela lika stort båda åren?'],['Den ökade, för det producerades mer el','Mer el kom från andra energislag. Vad händer med vattenkraftens del av en större summa?']],
    ['Vad ska 67 delas med för varje år?','Räkna ut 67 : 145 och 67 : 167. Jämför.'],
    '67 : 145 ≈ 0,46 och 67 : 167 ≈ 0,40. Andelen minskade från ungefär 46 % till 40 %, eftersom den sammanlagda produktionen ökade. Källa: SCB.'),
  N('År 2025 producerade Sverige ungefär 167 TWh el. Landet importerade 5 TWh och använde 133 TWh. Resten exporterades. Hur många TWh exporterades?', 39,
    [[34,'Du har räknat 167 − 133. Vad hände med elen som köptes in?'],[29,'Du har dragit bort importen. Får landet mer eller mindre el när det importerar?'],[295,'Du har lagt ihop produktion och användning på ett sätt som inte går. Vad finns att använda, och vad går bort?']],
    ['Hur mycket el fanns det sammanlagt, både egen och inköpt?','All el som finns måste antingen användas eller exporteras.'],
    'Tillgång: 167 + 5 = 172 TWh. Export: 172 − 133 = 39 TWh. Källa: SCB, avrundade tal.'),
  V('Noah skriver: ”Solceller ger el utan koldioxid. Därför har de inga utsläpp alls.” Vad behöver läggas till för att texten ska stämma?', 'Tillverkning och transport ger en del utsläpp',
    [['Solcellerna släpper ut koldioxid när solen lyser','Brinner det något i en solcell? När under solcellens livstid används bränsle?'],['Solceller ger mer koldioxid än kolkraft','Ett kolkraftverk eldar kol hela tiden. Gör en solcell det?']],
    ['Vilka delar av solcellens livstid har Noah inte tagit med?','Följ solcellen från fabriken till taket. Var används energi på vägen?'],
    'När solceller används bildas ingen koldioxid. Men det går åt energi att tillverka och frakta dem. Räknat på hela livstiden är utsläppen låga, men inte noll. Alla kraftverk behöver jämföras på samma sätt.'),
  V('En ö ska klara sig på sol och vind. Tabellen visar behovet och vad anläggningarna ger i MWh. I vilken månad måste ön få el från något mer?', 'Januari',
    [['April','Lägg ihop sol och vind i april. Är summan större eller mindre än behovet?'],['Juli','Vinden är svag i juli. Men hur mycket ger solen?'],['Oktober','Lägg ihop sol och vind i oktober. Räcker det precis eller inte?']],
    ['Vad ska du jämföra behovet med?','Lägg ihop sol och vind för varje månad.'],
    'Januari: 5 + 70 = 75 MWh, men behovet är 90. Det saknas 15 MWh. April och juli ger överskott, och i oktober räcker elen precis.',
    TABELL('El på ön (MWh)', ['Månad','Behov','Sol','Vind'], [['Januari','90','5','70'],['April','60','30','45'],['Juli','40','45','25'],['Oktober','70','15','55']])),
  V('Mätningar visar att luften nära marken har blivit varmare sedan 1980. Mycket högt upp i atmosfären har luften i stället blivit kallare. Vilken förklaring passar bäst ihop med båda mätningarna?', 'Växthusgaser håller kvar mer värme längre ner',
    [['Solen har börjat stråla mycket starkare än förut','Vad borde då ha hänt med luften högt upp, som också värms av solen?'],['Värmen från marken stiger och samlas högst upp','Vad borde temperaturen högst upp då ha gjort?']],
    ['Vad förutsäger varje förklaring om luften högt upp?','Stryk de förklaringar som säger att det borde bli varmare även högt upp.'],
    'Om solen var orsaken borde det bli varmare även högt upp. Mönstret, varmare nere och kallare uppe, passar med att mer växthusgaser håller kvar värme nära marken. Ett tunnare ozonlager har också bidragit till kylan högt upp.'),
  V('Fyra personer argumenterar i en debatt. Vilket argument bygger på ett fel i fysiken?', 'Bygg mer vindkraft, för då lagas ozonlagret.',
    [['Bygg mer kärnkraft, för den ger el när det är vindstilla.','Beror ett kärnkraftverk på vinden? Stämmer påståendet, även om man tycker olika om slutsatsen?'],['Bygg inte kärnkraft, för avfallet är radioaktivt länge.','Är det använda bränslet radioaktivt under lång tid?'],['Bygg inte vindkraft här, för verken syns och hörs.','Går det att se och höra vindkraftverk på nära håll?']],
    ['Vilket påstående efter ordet ”för” är inte sant?','Bortse från vad du själv tycker. Pröva bara om skälet stämmer.'],
    'Vindkraft kan minska utsläppen av koldioxid, men det lagar inte ozonlagret. De andra skälen stämmer. Hur mycket de väger mot varandra är en fråga om värderingar.'),
  O('Fyra apparater används olika länge. Ordna dem efter hur mycket energi de använder. Börja med den som använder mest.', ['Vattenkokare: 2 000 W i 0,1 timme','Lampa: 10 W i 50 timmar','Tv: 100 W i 8 timmar','Dammsugare: 600 W i 0,5 timme'], 'CBDA',
    ['Räcker det att jämföra effekten?','Multiplicera watt och timmar för varje rad. Då får du energin i wattimmar.'],
    'Tv: 800 Wh. Lampa: 500 Wh. Dammsugare: 300 Wh. Vattenkokare: 200 Wh. Vattenkokaren har störst effekt men använder minst energi, eftersom den är på så kort tid.', 'Har du ordnat efter effekten? Vad mer påverkar hur mycket energi det blir?'),
];

/* ---------- El och magnetism (fysik-ak9-el-och-magnetism) ---------- */
/* En magnet på väg in i en spole som är kopplad till en lampa */
const SPOLE = SVG(130, 'En spole av tråd är kopplad till en liten lampa. Det finns inget batteri. En stavmagnet är till höger om spolen. En pil visar att magneten rör sig in mot spolen.',
  `${[0,1,2,3,4,5].map(i => `<path d="M${60 + i * 15} 22q13 26 5 52" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}<path d="M60 22H28V92M140 74V108H42" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="28" cy="108" r="14" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><path d="M18 98L38 118M38 98L18 118" stroke="currentColor" stroke-width="1.5"/>${TX(84, 126, 'lampa')}<rect x="190" y="36" width="80" height="24" fill="none" stroke="currentColor" stroke-width="2"/><path d="M230 36V60" stroke="currentColor" stroke-width="2"/>${TX(210, 53, 'N')}${TX(250, 53, 'S')}<path d="M250 82H200M210 75L200 82L210 89" fill="none" stroke="currentColor" stroke-width="2"/>`);

const EM1 = [
  V('En leksaksbil har ett batteri och en elmotor. Vad gör motorn?', 'Den gör rörelse av el',
    [['Den gör el av rörelse','Vad kommer in i motorn från batteriet, och vad gör hjulen sedan?'],['Den lagrar el till senare','Vilken del i bilen är det som lagrar energi: motorn eller batteriet?']],
    ['Vad får motorn från batteriet?','Följ energin: från batteriet, genom motorn och ut till hjulen.'],
    'Motorn får el från batteriet och får hjulen att snurra. El blir rörelse.'),
  V('En magnet är på väg in i en spole. Vad händer i kretsen?', 'Det går ström till lampan',
    [['Inget, för batteri saknas','Kan en magnet som rör sig göra samma jobb som ett batteri?'],['Magneten slutar vara magnet','Vad är det som ändras i spolen när magneten kommer närmare?']],
    ['Är magneten i bilden stilla, eller rör den sig?','När en magnet rör sig i en spole ändras magnetfältet där. Tänk på vad det leder till i tråden.'],
    'När magneten rör sig ändras magnetfältet i spolen. Då uppstår en spänning, och ström går genom lampan. Det behövs inget batteri.', SPOLE),
  T('En dörr hålls låst av en elektromagnet. Så blir det strömavbrott, och låset har inget batteri. Är dörren låst eller olåst?', 'olåst', ['den är olåst','dörren är olåst','olåst dörr','upplåst'],
    [['låst','Vad behöver en elektromagnet för att vara magnetisk? Finns det kvar vid strömavbrottet?']],
    ['Vad behöver en elektromagnet för att hålla fast något?','En elektromagnet är bara magnetisk när det går ström i spolen.'],
    'Utan ström försvinner magnetismen. Då hålls dörren inte fast längre, så den är olåst.', 'Välj ett av de två orden i frågan. Vad händer med magnetismen när strömmen försvinner?'),
  V('Sladden till en brödrost är inkopplad, och brödet rostas. Vad finns runt ledarna i sladden just då?', 'Ett magnetfält',
    [['Ett lager av gnistor','Skulle det gå att röra vid en hel sladd om den gnistrade?'],['Samma sak som utan ström','Vad skapar strömmen runt en ledare?']],
    ['Går det ström i sladden när brödet rostas?','Runt varje ledare med ström finns något som kan påverka en kompass.'],
    'Runt ledare med ström finns ett magnetfält. I en vanlig sladd är det svagt, eftersom strömmen går åt båda hållen bredvid varandra.'),
  V('Nour bygger en elektromagnet som lyfter för få muttrar. Vad gör den starkare?', 'Fler varv tråd',
    [['Kärna av trä','Blir trä magnetiskt? Vilket ämne brukar en magnet dra till sig?'],['Ett nästan tomt batteri','Blir strömmen större eller mindre när batteriet tar slut?']],
    ['Vad händer med magnetfältet när många varv hjälps åt?','Varje varv med ström ger lite magnetfält. Tänk på vad som händer när de läggs ihop.'],
    'Magnetfälten från varven läggs ihop. Fler varv med samma ström ger ett starkare magnetfält.'),
  V('I ett vattenkraftverk finns en generator. Vad får den att snurra?', 'Vatten som strömmar',
    [['El från ett batteri','En generator ska ge el. Vad måste den då få in i stället?'],['Värme från vattnet','Är vattnet i en älv varmt? Vad gör vattnet när det faller?']],
    ['Vad måste en generator få in för att kunna ge el?','Tänk på vad som händer när vatten faller ner mot ett hjul.'],
    'Vattnet faller och driver ett hjul runt. Hjulet snurrar generatorn, som gör el av rörelsen.'),
  O('En gammal ringklocka har en elektromagnet. Ordna vad som händer när någon trycker på knappen.', ['Klubban slår på klockan','Knappen sluter kretsen','Spolen blir magnetisk och drar i klubban','Det går ström i spolen'], 'BDCA',
    ['Vad måste hända först för att ström ska kunna gå?','Först sluts kretsen. Sedan går strömmen. Fundera på vad strömmen gör med spolen.'],
    'Knappen sluter kretsen (B). Ström går i spolen (D). Då blir spolen magnetisk och drar i klubban (C). Klubban slår på klockan (A).', 'Börja med handen på knappen. Vad måste ske innan spolen kan bli magnetisk?'),
  V('En enkel cykellampa får el från en generator som drivs av hjulet. Den har inget batteri. När slocknar lampan?', 'När cykeln står still',
    [['När det blir ljust ute','Känner en enkel lampa av om det är ljust? Vad är det som ger den el?'],['När cykeln går nerför','Snurrar hjulet långsammare eller snabbare i en nedförsbacke?']],
    ['Vad måste hjulet göra för att generatorn ska ge el?','Utan rörelse i generatorn finns ingen spänning.'],
    'Generatorn ger el bara när hjulet snurrar. När cykeln stannar går det ingen ström, och lampan slocknar.'),
  V('I vilket par har båda sakerna en elmotor?', 'Hiss och elvisp',
    [['Elvisp och läslampa','Vad gör läslampan med elen: ljus eller rörelse?'],['Hiss och stearinljus','Använder ett stearinljus någon el?']],
    ['Vilka saker använder el för att något ska röra sig?','Pröva varje sak för sig: finns det något som snurrar eller flyttas av el?'],
    'I en hiss drar en elmotor upp korgen. I en elvisp snurrar en elmotor visparna. En läslampa ger ljus, inte rörelse.')
];

const EM2 = [
  V('En dörr ska kunna låsas upp med en knapp i receptionen. Varför sitter det en elektromagnet i dörren och inte en vanlig magnet?', 'Den kan stängas av',
    [['Den väger alltid mindre','En elektromagnet har både spole och kärna. Är vikten viktig för knappen?'],['Den är billigare','Hjälper priset knappen att låsa upp dörren?']],
    ['Vad ska knappen kunna ändra på?','Jämför de två magneterna: vilken av dem är magnetisk hela tiden?'],
    'Knappen bryter strömmen, och då försvinner magnetismen. En vanlig magnet är magnetisk hela tiden och skulle hålla kvar dörren.'),
  V('Moa håller en spole i ena handen och en magnet i den andra. Moa går framåt i rummet utan att ändra avståndet mellan dem. Vad händer i spolen?', 'Ingen ström, för båda följs åt',
    [['Ström, för magneten rör sig framåt','Rör sig magneten i förhållande till spolen, eller bara i förhållande till golvet?'],['Ström, för båda är i rörelse','Ändras avståndet mellan dem när båda rör sig?']],
    ['Ändras avståndet mellan magneten och spolen?','Det som räknas är om magnetfältet genom spolen ändras.'],
    'Magneten och spolen rör sig lika. Magnetfältet genom spolen ändras inte, så ingen spänning uppstår.'),
  T('En ficklampa laddas när man skakar den. Då åker en magnet fram och tillbaka genom en spole. Vilken sorts energi hos magneten omvandlas till elenergi?', 'rörelseenergi', ['rörelse','rörelseenergin','kinetisk energi','rörelse energi'],
    [['magnetenergi','Magneten är lika stark efteråt. Vad hos magneten är det handen skapar när den skakar?'],['värmeenergi','Blir ficklampan varm först? Vad gör magneten inne i röret?']],
    ['Vad gör magneten när ficklampan skakas?','Ordet består av det magneten gör, följt av ordet energi.'],
    'Handen ger magneten rörelseenergi. När magneten åker genom spolen blir en del av den elenergi.', 'Tänk på vad magneten gör inne i ficklampan. Vad kallas den energin?'),
  N('Hugo testade samma spole med 30 varv tre gånger. Tabellen visar hur många muttrar den lyfte. Hur många muttrar blev det i genomsnitt?', 6, [[18,'Det är summan av alla tre testen. Vad ska du göra med summan sedan?'],[7,'Det är det vanligaste värdet. Hur räknar man ut ett genomsnitt?']],
    ['Hur räknar man ut ett genomsnitt av tre tal?','Lägg ihop de tre värdena. Dela sedan med antalet test.'],
    '4 + 7 + 7 = 18 och 18 : 3 = 6. I genomsnitt lyfte spolen 6 muttrar. Flera test gör resultatet säkrare.', TABELL('30 varv', ['Test','Muttrar'], [['1','4'],['2','7'],['3','7']])),
  V('Ivo lindar tråd i 25 varv runt en träpinne och kopplar till ett batteri. Magneten lyfter nästan inget. Vilken ändring hjälper mest?', 'Byta pinnen mot en järnskruv',
    [['Byta tråden mot ett snöre av bomull','Leder bomull ström? Vad behövs för att det ska bli ett magnetfält?'],['Ta bort hälften av varven','Blir magnetfältet starkare eller svagare med färre varv?']],
    ['Vad kan finnas inuti spolen för att göra magnetfältet starkare?','Ett av ämnena blir självt magnetiskt i en spole med ström.'],
    'En kärna av järn blir magnetisk i spolen och gör magnetfältet mycket starkare. Trä gör inte det.'),
  V('En enkel elmotor med vanliga magneter snurrar medurs. Vad händer om batteriet vänds, så att strömmen går åt andra hållet?', 'Den snurrar moturs',
    [['Den stannar helt','Finns det fortfarande ström i spolen?'],['Den snurrar dubbelt så fort','Har strömmen blivit större, eller bara bytt riktning?']],
    ['Vad händer med spolens nordpol och sydpol när strömmen byter håll?','När strömmen vänds byter spolens poler plats. Då byter också krafterna riktning.'],
    'När strömmen vänds byter spolens magnetpoler plats. Krafterna verkar åt andra hållet, och motorn snurrar moturs.'),
  O('Ordna stegen från vattnet i dammen till elen i ledningen.', ['Magneter och spolar rör sig förbi varandra','Vatten faller genom ett rör','Det går ström ut i ledningen','Ett hjul med skovlar börjar snurra'], 'BDAC',
    ['Vad sätter i gång allting?','Följ energin: först vattnet, sedan hjulet. Vad sitter ihop med hjulet?'],
    'Vattnet faller (B) och får hjulet att snurra (D). Då rör sig magneter och spolar förbi varandra i generatorn (A), och ström går ut i ledningen (C).', 'Börja vid vattnet. Vad träffar vattnet, och vad driver det i sin tur?'),
  V('I en elgitarr sitter en magnet med en spole under varje stålsträng. Strängen svänger och ändrar magnetfältet. Vad händer i spolen?', 'Ström går i takt med strängen',
    [['Jämn ström går hela tiden','Ändras magnetfältet när strängen är helt stilla?'],['Ljudet från strängen leds genom tråden','Är det ljudvågor eller ström som går i en koppartråd?']],
    ['Vad ändras i spolen varje gång strängen svänger?','När magnetfältet genom en spole ändras uppstår en spänning. Hur ofta ändras det här?'],
    'Strängen ändrar magnetfältet fram och tillbaka. Då uppstår en ström som svänger lika fort som strängen. Förstärkaren gör den till starkt ljud.'),
  V('En cykelgenerator är tyngre att trampa när lampan är tänd än när lampan är urkopplad. Varför?', 'Benen ger lampan dess energi',
    [['Lampan väger mer när den är tänd','Kan ljus göra en lampa tyngre? Varifrån kommer lampans energi?'],['Ljuset från lampan trycker cykeln bakåt','Märks någon sådan kraft av en ficklampa? Tänk på energin i stället.']],
    ['Varifrån kommer energin som blir till ljus?','Energi kan inte skapas ur ingenting. Någon måste göra ett större arbete när lampan lyser.'],
    'Lampans energi kommer från den som cyklar. När ström går i generatorn bromsar magnetfältet rörelsen, och benen måste arbeta mer.')
];

const EM3 = [
  V('Samma maskin med magneter och spolar kan vara både motor och generator. Vad avgör vilket den är?', 'Om den får in el eller rörelse',
    [['Om magneterna är av järn eller av något annat ämne','Påverkar magnetens ämne vad som kommer in i maskinen?'],['Om den är stor eller liten','Kan det finnas små generatorer och stora motorer?']],
    ['Vad är det som skiljer en motor från en generator?','Rita två pilar: en in i maskinen och en ut. Vad står det på dem i de två fallen?'],
    'En motor får in el och ger rörelse. En generator får in rörelse och ger el. Delarna kan vara desamma.'),
  V('Elias vill bygga en maskin där en motor driver en generator, som ger all el till motorn. Varför stannar den?', 'En del energi blir värme',
    [['Magneterna är för svaga','Skulle starkare magneter skapa ny energi?'],['Generatorn måste vara större än motorn','Kan en större generator ge ut mer energi än den får in?']],
    ['Kommer all energi tillbaka till motorn varje varv?','Tänk på friktion och på tråd som blir varm.'],
    'I varje steg blir lite energi värme genom friktion och resistans. Motorn får tillbaka mindre än den gav, och maskinen stannar.'),
  V('Lova vill veta hur antalet varv påverkar en elektromagnet. Tabellen visar två test. Vad är problemet med undersökningen?', 'Två saker har ändrats',
    [['Kärnan är av fel ämne','Vad händer med järn i en spole? Och är kärnan olika i testen?'],['Antalet varv påverkar inte magneten','Kan man veta det av de här testen? Vad mer skiljer dem åt?']],
    ['Vilka kolumner är olika i de två testen?','I ett rättvist test ändras bara det man vill undersöka.'],
    'Både antalet varv och batteriets spänning har ändrats. Då går det inte att veta vad som gjorde magneten starkare.', TABELL('Lovas test', ['Varv','Batteri','Kärna','Lyfter'], [['20','1,5 V','järn','5 muttrar'],['40','3 V','järn','19 muttrar']])),
  T('En mätare ger utslag åt höger när en magnets nordpol förs in i spolen. Åt vilket håll ger den utslag när samma magnet dras ut igen?', 'vänster', ['åt vänster','till vänster','vänster håll'],
    [['höger','Magnetfältet ökade när magneten fördes in. Vad gör det när den dras ut?'],['inget','Är magneten stilla när den dras ut?']],
    ['Ökar eller minskar magnetfältet i spolen när magneten dras ut?','Motsatt ändring ger motsatt riktning på strömmen.'],
    'När magneten förs in ökar magnetfältet i spolen. När den dras ut minskar det. Då går strömmen åt andra hållet, och utslaget blir åt vänster.', 'Svara med ett håll. Är ändringen likadan eller tvärtom när magneten dras ut?'),
  V('En trådlös laddplatta har en spole, och mobilen har en annan. Strömmen i plattan byter riktning hela tiden. Varför skulle det inte fungera med en jämn ström?', 'Magnetfältet skulle inte ändras',
    [['En jämn ström har inget magnetfält alls','Runt vilka ledare finns det magnetfält: alla med ström, eller bara vissa?'],['Mobilen saknar en magnet','Är det en magnet eller en ändring som behövs för att spänning ska uppstå?']],
    ['Vad krävs för att det ska uppstå en spänning i mobilens spole?','Fundera på hur magnetfältet från plattan ser ut om strömmen är precis lika hela tiden.'],
    'En jämn ström ger ett magnetfält som är likadant hela tiden. För att en spänning ska uppstå i mobilens spole måste magnetfältet ändras.'),
  N('En generator får in 500 J rörelseenergi. 100 J av dem blir värme och resten blir el. Hur många procent blir el?', 80, [[20,'Det är andelen som blir värme. Hur mycket är kvar till elen?'],[400,'Det är antalet joule som blir el. Hur stor del av 500 är det?']],
    ['Hur många joule är kvar när värmen är borträknad?','Räkna först ut hur många joule som blir el. Jämför sedan med det som kom in.'],
    '500 − 100 = 400 J blir el. 400 : 500 = 0,8 = 80 %.'),
  V('En magnet förs in i en spole vid tiden 1 s. Vad hände troligen vid 3 s?', 'Den drogs ut snabbare',
    [['Den låg helt still','Vad visar mätaren när inget ändras?'],['Den fördes in en gång till','Vilket tecken har värdet när magneten förs in?']],
    ['Vad betyder det att värdet är negativt?','Tecknet visar åt vilket håll strömmen går. Storleken visar hur snabbt magnetfältet ändrades.'],
    'Minustecknet visar att strömmen gick åt andra hållet, så magneten drogs ut. Värdet är större, så det gick snabbare.', TABELL('Spänningen i spolen', ['Tid','Spänning'], [['0 s','0 mV'],['1 s','4 mV'],['2 s','0 mV'],['3 s','−8 mV'],['4 s','0 mV']])),
  V('Samma magnet släpps på samma sätt genom två spolar. Spole A har 100 varv och spole B har 300 varv. Var blir spänningen störst?', 'I B, för varje varv bidrar',
    [['I A, för tråden är kort','Tråden är kortare och har mindre resistans. Men var uppstår spänningen?'],['Lika i båda, för magneten är samma','Räknas bara magneten, eller också hur många varv den passerar?']],
    ['Vad händer i varje enskilt varv när magneten passerar?','Det uppstår en liten spänning i varje varv. De läggs ihop.'],
    'I varje varv uppstår en liten spänning. Varven sitter efter varandra, så spänningarna läggs ihop. Spole B har tre gånger så många varv.'),
  O('En spole är kopplad till en mätare. Ordna händelserna efter hur stor spänning de ger. Börja med den största.', ['Magneten ligger stilla i spolen','Magneten faller snabbt genom spolen','Magneten skjuts sakta genom spolen','En dubbelt så stark magnet faller lika snabbt'], 'DBCA',
    ['Vilken händelse ger ingen spänning alls?','Två saker spelar roll: hur stark magneten är och hur snabbt magnetfältet ändras.'],
    'Störst blir det med den starka magneten som faller snabbt (D). Sedan kommer den vanliga magneten som faller (B), den som skjuts sakta (C) och sist den som är stilla (A).', 'Leta först upp den som ger noll. Jämför sedan farten och hur stark magneten är.')
];

/* ---------- Del 2: Atomer och strålning ---------- */
const A1 = [
  N('Figuren visar en modell av en atom. Masstalet är antalet partiklar i kärnan. Vilket masstal har atomen?', 11,
    [[5,'Du har räknat protonerna. Vilka fler partiklar finns i kärnan?'],[6,'Du har räknat neutronerna. Vilka fler partiklar finns i kärnan?'],[16,'Har du räknat med elektronerna? Var i atomen finns de?']],
    ['Vilka två sorters partiklar finns i kärnan?','Räkna både kulorna med plus och de tomma kulorna i mitten.'],
    'Kärnan har 5 protoner och 6 neutroner. Masstalet är 5 + 6 = 11. Atomen är bor-11.', ATOM(5, 6, [2, 3])),
  V('En atom har 12 protoner och en annan har 13. Kan de vara atomer av samma grundämne?', 'Nej, för antalet protoner avgör grundämnet',
    [['Ja, om de har lika många neutroner i kärnan','Vilken partikel är det som avgör grundämnet?'],['Ja, om de har samma masstal','Kan två olika grundämnen ha samma antal partiklar i kärnan?']],
    ['Vad är det som gör att en atom hör till ett visst grundämne?','Atomnumret i periodiska systemet räknar en viss sorts partikel. Vilken?'],
    'Alla atomer av ett grundämne har lika många protoner. 12 protoner är magnesium och 13 är aluminium.'),
  N('Aluminium har 13 protoner. Hur många neutroner har en atom av aluminium-27?', 14,
    [[27,'27 är masstalet. Vad räknas där, utom neutronerna?'],[40,'Du har lagt ihop talen. Räknas protonerna redan med i 27?'],[13,'Så många är protonerna. Hur många partiklar blir kvar till 27?']],
    ['Vad betyder talet 27 efter namnet?','Masstalet är protoner och neutroner tillsammans. Ta bort dem du redan känner till.'],
    'Masstal = protoner + neutroner. 27 − 13 = 14 neutroner.'),
  V('Vad har strålningen från en wifi-router, en läslampa och ett varmt element gemensamt?', 'Den är icke-joniserande',
    [['Den är radioaktiv','Radioaktiv strålning kommer från instabila atomkärnor. Finns det sådana i routern?'],['Den går att se','Vilken av de tre kan ögat se?']],
    ['Har någon av dem så mycket energi att den kan slå loss elektroner?','Tänk på ordningen efter våglängd. Ligger radiovågor, synligt ljus och värmestrålning på den långa eller den korta sidan?'],
    'Radiovågor, synligt ljus och värmestrålning har för lite energi för att slå loss elektroner från atomer. De är icke-joniserande.'),
  V('En väska går genom en röntgenapparat på flygplatsen. Är väskan radioaktiv efteråt?', 'Nej, ingen strålning blir kvar i väskan',
    [['Ja, men bara de första timmarna efteråt','Röntgenstrålningen slutar när apparaten stängs av. Vad skulle fortsätta att stråla?'],['Ja, om det finns saker av metall i den','Metall stoppar mer av strålningen. Blir metallens atomkärnor instabila av det?']],
    ['Vad måste finnas i ett föremål för att det ska vara radioaktivt?','Jämför med en lampa som lyser på väskan. Fortsätter väskan att lysa när lampan är släckt?'],
    'Röntgenstrålning går igenom väskan eller tas upp av den. Atomkärnorna blir inte instabila, så väskan blir inte radioaktiv. Det gäller också människor som röntgas i vården.'),
  N('Ett radioaktivt ämne har halveringstiden 6 timmar. Från början finns 80 miljoner instabila kärnor. Hur många miljoner finns kvar efter 12 timmar?', 20,
    [[40,'Så många finns kvar efter 6 timmar. Vad händer under de nästa 6?'],[0,'Efter varje halveringstid finns hälften av resten kvar. Hur många är hälften av 40?'],[60,'Så många har sönderfallit. Hur många är kvar?']],
    ['Hur många halveringstider ryms i 12 timmar?','Räkna ut vad som är kvar efter 6 timmar. Ta sedan hälften av det.'],
    'Efter 6 timmar: 40 miljoner. Efter 12 timmar: 20 miljoner. Kärnorna halveras två gånger.'),
  V('Solens UV-strålning kan skada huden. Vilket skydd är bäst, enligt Strålsäkerhetsmyndigheten?', 'Kläder som täcker huden',
    [['Solkräm på hela kroppen','Solkräm är ett komplement där kläderna inte täcker. Vad stoppar mer av strålningen?'],['Att svalka sig i vattnet','Känns det svalt betyder det inte att UV-strålningen är svagare. Vad kan stoppa den innan den når huden?']],
    ['Vad kan ta upp strålningen innan den når huden?','Tänk på skydd som en skärm. Vilket av förslagen fungerar hela tiden, utan att behöva fyllas på?'],
    'Tyg tar upp UV-strålning och är det bästa skyddet. Skugga hjälper också, och solkräm används där kläderna inte täcker. Solen är starkast mellan klockan 11 och 15.'),
  T('En partikel i atomkärnan har ingen elektrisk laddning. Vad heter den?', 'neutron', ['neutronen','neutroner','en neutron','neutronerna'],
    [['proton','Protonen finns i kärnan. Men vilken laddning har den?'],['elektron','Finns elektronen i kärnan? Vilken laddning har den?']],
    ['Vilka två sorters partiklar finns i kärnan?','Den ena är positiv. Vad heter den, och vad heter den andra?'],
    'Neutronen är neutral, alltså utan laddning. Protonen är positiv och elektronen negativ.', 'Läs första stycket i förklaringen. Vilken partikel i kärnan saknar laddning?'),
  O('Ordna från minst till störst.', ['En guldatom','En proton','Ett sandkorn','Kärnan i en guldatom'], 'BDAC',
    ['Vilka av sakerna ryms inuti en atom?','Kärnan är uppbyggd av mindre partiklar. Sandkornet består av väldigt många atomer.'],
    'Protonen är en del av kärnan. Kärnan är en mycket liten del av atomen. Ett sandkorn består av enormt många atomer.', 'Vilken sak är en del av vilken? Var finns protonen?'),
];
const A2 = [
  V('Tabellen visar tre atomer. Vilka två är isotoper av samma grundämne?', 'P och Q',
    [['Q och R','De har lika många neutroner. Är det neutronerna som avgör grundämnet?'],['P och R','Jämför antalet protoner i P och R. Är det lika?']],
    ['Vad måste vara lika för att två atomer ska vara samma grundämne?','Isotoper har samma antal av den ena partikeln och olika antal av den andra. Jämför kolumnerna.'],
    'P och Q har båda 8 protoner, så båda är syre. De har olika många neutroner och är därför isotoper: syre-16 och syre-18. R är fluor.',
    TABELL('Tre atomer', ['Atom','Protoner','Neutroner'], [['P','8','8'],['Q','8','10'],['R','9','10']])),
  N('En neutral atom har masstalet 23 och 12 neutroner. Hur många elektroner har den?', 11,
    [[12,'Så många är neutronerna. Vilken partikel är det lika många av som elektroner?'],[23,'Masstalet räknar kärnans partiklar. Hur många av dem är protoner?'],[35,'Du har lagt ihop talen. Räknas neutronerna redan med i masstalet?']],
    ['Vilken partikel i kärnan är lika många som elektronerna i en neutral atom?','Räkna först ut antalet protoner med hjälp av masstalet.'],
    'Protoner: 23 − 12 = 11. I en neutral atom är elektronerna lika många som protonerna, alltså 11. Det är natrium-23.'),
  V('En stark röd lampa kan inte slå loss elektroner från atomer. Det kan svag röntgenstrålning. Vad är skillnaden?', 'Varje energipaket i röntgenstrålningen är större',
    [['Röntgenstrålningen går mycket snabbare än ljuset','All elektromagnetisk strålning går lika fort i vakuum. Vad beror energin på i stället?'],['Röntgenstrålningen har mycket längre våglängd','Tänk på ordningen efter våglängd. På vilken sida ligger röntgen?']],
    ['Hänger energin i varje paket ihop med våglängden eller med hur stark lampan är?','En stark lampa skickar många små energipaket. Behövs det många paket, eller ett tillräckligt stort, för att en elektron ska slås loss?'],
    'Kort våglängd ger större energipaket. En stark lampa ger fler paket, men vart och ett är för litet. Därför är rött ljus icke-joniserande hur starkt det än är.'),
  N('Diagrammet visar hur jod-131 sönderfaller. Ämnet används i sjukvården. Hur många dygn är halveringstiden?', 8,
    [[16,'Hur många procent är kvar då? Hur många ska det vara efter en halveringstid?'],[32,'Halveringstiden är inte tiden tills nästan allt är borta. Vad säger ordet?'],[4,'Läs av var kurvan är nere på 50 procent. Vilken tid står det under?']],
    ['Hur många procent finns kvar efter en halveringstid?','Hitta 50 på den lodräta axeln. Gå åt höger till kurvan och sedan rakt ner.'],
    'Vid 50 procent är tiden 8 dygn. Efter 8 dygn till är det 25 procent kvar. Halveringstiden är alltså 8 dygn.', KURVA(8, 32, 'dygn')),
  N('Ett ämne har halveringstiden 2 timmar. Från början finns 240 miljoner instabila kärnor. Hur många miljoner finns kvar efter 6 timmar?', 30,
    [[80,'Du har delat med 3. Vad händer med antalet under varje halveringstid?'],[40,'Du har delat med antalet timmar. Hur många gånger halveras antalet på 6 timmar?'],[60,'Så många finns kvar efter 4 timmar. Hur lång tid är det till 6?'],[120,'Så många finns kvar efter 2 timmar. Hur många halveringar till hinns med?']],
    ['Hur många halveringstider är 6 timmar?','Skriv en rad för varje halveringstid och halvera talet på varje rad.'],
    '6 timmar är 3 halveringstider. 240 → 120 → 60 → 30. Det finns 30 miljoner kvar.'),
  V('Plåster och sprutor kan göras fria från bakterier med gammastrålning i en fabrik. Varför går de bra att använda efteråt?', 'Strålningen stannar inte kvar i materialet',
    [['Gammastrålning är inte joniserande','Gammastrålning har mycket kort våglängd. På vilken sida av gränsen hamnar den?'],['Plast har en mycket kort halveringstid','Halveringstid gäller ämnen med instabila kärnor. Har vanlig plast sådana?']],
    ['Blir atomkärnorna i plåstret instabila av strålningen?','Skilj mellan att bli bestrålad och att innehålla ett radioaktivt ämne.'],
    'Gammastrålningen skadar bakteriernas celler men gör inte materialet radioaktivt. Att något har blivit bestrålat betyder inte att det själv strålar.'),
  V('Radonhalten i ett hus mäts med en liten dosa. Strålsäkerhetsmyndigheten säger att mätningen bör pågå i minst två månader under den kalla delen av året. Vilket är skälet till att den ska vara så lång?', 'Halten varierar mycket från dag till dag',
    [['Radonet behöver två månader för att sönderfalla','Radon sönderfaller på några dygn, men det kommer nytt från marken. Vad händer med halten när vädret växlar?'],['Dosan måste själv bli radioaktiv först','Dosan registrerar strålning. Varför kan ett enda dygn ge ett värde som inte är typiskt?']],
    ['Vad är risken med att bara mäta under ett dygn?','Tänk på mätvärden som varierar. Hur får man ett medelvärde som går att lita på?'],
    'Radonhalten ändras med väder, årstid och ventilation. En lång mätning ger ett medelvärde som går att lita på. Är halten hög går den att sänka, till exempel med bättre ventilation.'),
  V('Ett solarium får inte låta personer under 18 år sola. Vilket skäl stämmer med hur UV-strålning fungerar?', 'UV-strålning kan skada cellerna i huden',
    [['UV-strålning gör huden radioaktiv en tid','Blir något radioaktivt av att bli bestrålat med UV?'],['UV-strålning går rakt igenom hela kroppen','Hur djupt når UV-strålningen? Jämför med röntgen.']],
    ['Vad händer i huden när någon bränner sig i solen?','Tänk på vilken del av kroppen som UV-strålningen når först.'],
    'UV-strålning når huden och ögonen och kan skada celler där. Skador från unga år ökar risken för hudcancer senare. Därför har lagen en gräns vid 18 år.'),
  V('Figuren visar en atom. Vilken atom är en annan isotop av samma grundämne?', 'En med 4 protoner och 6 neutroner',
    [['En med 5 protoner och 5 neutroner','Hur många protoner har atomen i figuren? Får det antalet ändras?'],['En med 5 protoner och 4 neutroner','Här har de två antalen bytt plats. Vilket av dem bestämmer grundämnet?']],
    ['Hur många kulor med plustecken finns det i figuren?','Leta efter ett alternativ med lika många protoner men ett annat antal neutroner.'],
    'Atomen i figuren har 4 protoner och 5 neutroner, alltså beryllium-9. En isotop har också 4 protoner men ett annat antal neutroner, till exempel beryllium-10 med 6.', ATOM(4, 5, [2, 2])),
];
const A3 = [
  V('En mätare räknar strålning från ett ämne. Tabellen visar vad som händer när olika skärmar sätts emellan. Alfastrålning stoppas av papper, betastrålning av några millimeter aluminium. Gammastrålning går till stor del igenom båda. Vilken strålning sänder ämnet ut?', 'Beta och gamma',
    [['Alfa och beta','Vad hände med värdet när papperet sattes dit? Finns det alfastrålning?'],['Bara gamma','Varför sjönk värdet så mycket med aluminium?'],['Alla tre','Vad borde ha hänt med värdet vid papperet om det fanns alfastrålning?']],
    ['Vilken skärm ändrade värdet, och vilken gjorde det inte?','Ta en skärm i taget. Papper testar alfa. Aluminium testar beta. Det som går igenom aluminiumet är något annat.'],
    'Papperet ändrade nästan inget, så det finns ingen alfastrålning. Aluminium tog bort en stor del, så det finns betastrålning. Resten går igenom aluminiumet, och det är gammastrålning. Försöket görs av utbildad personal.',
    TABELL('Mätarens värde', ['Skärm','Per minut'], [['Ingen','600'],['Papper','598'],['Aluminium, 5 mm','210']])),
  N('Ett sjukhus får ett ämne med halveringstiden 6 timmar. Vid leveransen finns 800 miljoner instabila kärnor. Efter hur många timmar finns 100 miljoner kvar?', 18,
    [[48,'Du har räknat 800 : 100 = 8 och sedan 8 · 6. Hur många gånger behöver 800 halveras för att bli 100?'],[3,'Det är antalet halveringar. Hur lång tid tar varje?'],[12,'Hur många är kvar efter två halveringar?']],
    ['Hur många gånger måste 800 halveras för att bli 100?','Skriv talen efter varandra: 800, sedan hälften, och så vidare. Räkna stegen, inte talen.'],
    '800 → 400 → 200 → 100 är 3 halveringar. 3 · 6 = 18 timmar.'),
  N('Kol-14 har halveringstiden 5 730 år. I en gammal träbit finns 25 procent kvar av det kol-14 som fanns när trädet levde. Ungefär hur många år gammal är träbiten?', 11460,
    [[5730,'Efter en halveringstid är 50 procent kvar. Hur mycket är kvar här?'],[22920,'Du har räknat med fyra halveringstider. Hur många gånger halveras 100 för att bli 25?'],[17190,'Du har räknat med tre halveringstider. Hur många gånger halveras 100 för att bli 25?']],
    ['Hur många halveringar går det från 100 procent till 25 procent?','Multiplicera antalet halveringar med halveringstiden.'],
    '100 % → 50 % → 25 % är 2 halveringar. 2 · 5 730 = 11 460 år.'),
  V('Vid en vanlig röntgen av lungorna är stråldosen liten. En skiktröntgen, som ger många bilder i genomskärning, har ofta högre dos. När är det rimligt att en läkare ändå väljer skiktröntgen?', 'När den ger ett svar som den vanliga bilden inte ger',
    [['När patienten vill ha fler bilder för säkerhets skull','Räcker det att någon vill? Vad ska nyttan vägas mot?'],['När strålningen från apparaten inte är joniserande','Båda metoderna använder röntgenstrålning. Vilken sort är den?']],
    ['Vad ska vägas mot stråldosen?','Fundera på vad läkaren behöver veta för att kunna ge rätt vård.'],
    'Nyttan ska vara större än risken. Dosen hålls så låg som möjligt, men undersökningen ska ge det svar som behövs.'),
  V('Atom X har masstalet 40 och 18 protoner. Atom Y har masstalet 40 och 20 protoner. Nisha drar slutsatsen att de är samma grundämne. Vilken uppgift visar att slutsatsen är fel?', 'Antalet protoner är olika',
    [['Antalet neutroner är olika','Isotoper av ett och samma grundämne har olika många neutroner. Kan det då avgöra saken?'],['Masstalet är detsamma','Det är det Nisha bygger på. Vad är det som bestämmer grundämnet?']],
    ['Vad bestämmer vilket grundämne en atom är?','Jämför de uppgifter som står om X och Y. Vilken av dem har med atomnumret att göra?'],
    'Grundämnet bestäms av antalet protoner. X är argon-40 och Y är kalcium-40. Två olika grundämnen kan ha samma masstal.'),
  V('På en sajt står det: ”Mobiler strålar precis som röntgenapparater, så de skadar cellerna på samma sätt.” Vilken invändning är bäst?', 'Radiovågor har för lite energi för att slå loss elektroner',
    [['Radiovågor har kortare våglängd än röntgenstrålning','Vilken av dem har kort våglängd? Vad betyder det för energin?'],['Mobiler sänder inte ut någon strålning när man ringer','Hur når samtalet masten? Vilken sorts strålning är det?']],
    ['Vad är det i röntgenstrålning som gör att den kan skada celler?','Jämför våglängd och energi. På vilken sida av gränsen för joniserande strålning ligger mobilens radiovågor?'],
    'Ordet strålning används om båda, men radiovågor är inte joniserande. De kan bara värma lite. Strålsäkerhetsmyndigheten ser inga säkerställda hälsorisker, men rekommenderar för säkerhets skull handsfree eller högtalare vid samtal.'),
  V('Tabellen visar radonhalten i ett hus vid fyra mätningar. Bq/m³ är enheten. Tänk dig att ägaren bara hade mätt i juli. Vilken slutsats hade varit rimlig?', 'Värdet i juli säger inte säkert hur halten är på vintern',
    [['Halten är under 100 Bq/m³ under hela året','Titta på de andra månaderna. Hade ägaren kunnat veta det efter en enda mätning?'],['Radonet i huset är borta och kommer inte tillbaka','Radon kommer hela tiden från marken. Varför är halten ändå låg i juli?']],
    ['Hur mycket varierar halten mellan månaderna?','Tänk på vad som är annorlunda med fönster och uppvärmning på sommaren.'],
    'Halten varierar med årstiden. En mätning gäller bara den tid då den gjordes. Därför mäter man under den kalla delen av året. Ägaren kan sedan sänka halten, till exempel med bättre ventilation.',
    TABELL('Radonhalt i ett hus', ['Månad','Bq/m³'], [['Januari','260'],['April','190'],['Juli','90'],['Oktober','180']])),
  O('Vad händer när joniserande strålning träffar en cell? Ordna stegen.', ['Atomen får positiv laddning','Strålningen träffar en atom i cellen','Cellen lagar oftast skadan','En elektron slås loss från atomen','Molekylen som atomen sitter i ändras'], 'BDAEC',
    ['Vad menas med att joniserande strålning kan slå loss något?','En atom som förlorar något negativt får en annan laddning. Det måste hända innan molekylen ändras.'],
    'Strålningen träffar en atom och slår loss en elektron. Då har atomen fler protoner än elektroner och blir positiv. Molekylen kan ändras, men cellen lagar oftast sådana skador.', 'Vad måste atomen förlora innan den kan bli positivt laddad?'),
  N('Uran-238 har 92 protoner. En kärna sänder ut en alfapartikel, som består av 2 protoner och 2 neutroner. Hur många neutroner har kärnan kvar?', 144,
    [[146,'Så många neutroner hade kärnan från början. Hur många följde med alfapartikeln?'],[234,'Det är det nya masstalet. Hur många av partiklarna är neutroner?'],[142,'Hur många av alfapartikelns fyra partiklar är neutroner?'],[90,'Så många protoner finns kvar. Vad frågar uppgiften efter?']],
    ['Hur många neutroner hade kärnan innan den sände ut alfapartikeln?','Använd masstalet för att få fram neutronerna. Ta sedan bort dem som åkte iväg.'],
    'Från början: 238 − 92 = 146 neutroner. Efteråt: 146 − 2 = 144. Kärnan har nu 90 protoner och är ett annat grundämne, torium-234.'),
];

/* ---------- Del 3: Universum och världsbilder ---------- */
const U1 = [
  V('I en rymdtext står ordet ljusår. Vad är det man anger med ljusår?', 'Hur långt bort något är',
    [['Hur länge något varar','Ordet slutar på år. Men vad är det ljuset hinner med under det året?'],['Hur starkt något lyser','Ordet börjar på ljus. Handlar det om styrkan eller om vägen som ljuset tar sig?']],
    ['Mäter man en tid, en sträcka eller en styrka?','Tänk på jämförelsen ”en dagsmarsch”. Vad anger den?'],
    'Ett ljusår är en sträcka: så långt ljuset hinner på ett år.'),
  O('Ordna efter avståndet från jorden. Börja med det som är närmast.', ['Stjärnan Sirius','Planeten Mars','Triangelgalaxen, utanför Vintergatan','Månen','Vintergatans mitt'], 'DBAEC',
    ['Vilka av dem hör till solsystemet?','Ta solsystemet först, sedan stjärnor i vår galax, och sist det som ligger utanför galaxen. Vintergatans mitt är mycket längre bort än de stjärnor som lyser starkast på himlen.'],
    'Månen och Mars finns i solsystemet. Sirius är en av de närmaste stjärnorna. Vintergatans mitt är tusentals ljusår bort. Triangelgalaxen är en annan galax och ligger längst bort.', 'Vilka hör till solsystemet, vilka till Vintergatan och vilken ligger utanför?'),
  N('Stjärnan Vega är 25 ljusår bort. Vilket år lämnade ljuset Vega, om det når jorden år 2030?', 2005,
    [[2055,'Ljuset har redan kommit fram 2030. Lämnade det Vega före eller efter?'],[2030,'Så är det bara om ljuset kommer fram på en gång. Hur länge har det varit på väg?']],
    ['Hur många år har ljuset varit på väg?','Räkna bakåt från året då ljuset kommer fram.'],
    'Ljuset har färdats i 25 år. 2030 − 25 = 2005. Vi ser alltså Vega som den såg ut 2005.'),
  V('Bilden visar en världsbild. Vad kallas den?', 'Geocentrisk',
    [['Heliocentrisk','Helio betyder sol. Vad står i mitten på bilden?'],['Galaktisk','Bilden visar ingen galax. Vad är det allt går runt?']],
    ['Vilken himlakropp finns i mitten?','Den första delen av ordet säger vad som är i mitten. Geo betyder jord och helio betyder sol.'],
    'Jorden står i mitten. Geo betyder jord, så världsbilden är geocentrisk.', VARLD()),
  V('I mer än tusen år räknade de flesta lärda i Europa med att jorden stod stilla i mitten. Vilket var ett gott skäl att tro det då?', 'Solen ser ut att gå runt oss varje dag',
    [['Ingen hade ännu börjat följa planeterna','Människor följde planeterna noga, långt före teleskopet. Vad såg de varje dag på himlen?'],['Man visste inte att jorden är rund','Redan i antikens Grekland visste många lärda att jorden är rund. Vad ser man på himlen från morgon till kväll?']],
    ['Vad kan man se utan teleskop?','Ställ dig i tanken på en äng från soluppgång till solnedgång. Vad känns stilla, och vad ser ut att röra sig?'],
    'Från marken känns det som att jorden står stilla, och solen ser ut att röra sig över himlen. Den geocentriska modellen passade bra med det man såg.'),
  V('Vad hör till galaxen Vintergatan?', 'Solen och miljarder andra stjärnor',
    [['Bara solen och dess åtta planeter','Vad heter solen med sina planeter? Är det större eller mindre än en galax?'],['Alla stjärnor och galaxer som finns','Vad heter allt som finns? Hur många galaxer är Vintergatan?']],
    ['Vad är en galax?','Ordna solsystem, galax och universum efter storlek. Vad ryms i den mellersta?'],
    'Vintergatan är en galax med hundratals miljarder stjärnor. Solen är en av dem.'),
  N('Ljuset färdas ungefär 300 000 km på en sekund. Hur många kilometer hinner det på 4 sekunder?', 1200000,
    [[75000,'Du har delat. Hinner ljuset längre eller kortare på 4 sekunder än på en?'],[120000,'Räkna nollorna. Vad är 4 · 300 000?'],[300004,'Du har lagt ihop talen. Hur långt kommer ljuset under varje sekund?']],
    ['Hur långt kommer ljuset under varje ny sekund?','Räkna 4 · 3 först. Sätt sedan dit nollorna.'],
    's = v · t = 300 000 · 4 = 1 200 000 km. Det är ungefär tre gånger så långt som till månen.'),
  V('Forskare säger att universum utvidgas. Vad betyder det?', 'Avstånden mellan galaxerna blir större',
    [['Stjärnorna och planeterna sväller','Är det himlakropparna som ändras, eller rymden mellan dem?'],['Jorden glider längre från solen','Tyngdkraften håller ihop solsystemet. Vad är det som flyttar sig isär på de allra största avstånden?']],
    ['Vad är det som ändras: sakerna i rymden eller avstånden mellan dem?','Tänk på galaxer som ligger mycket långt från varandra.'],
    'När universum utvidgas ökar avstånden mellan galaxer som är långt från varandra. Galaxer, solsystem och planeter hålls ihop av krafter och sväller inte.'),
  T('Kopernikus gav 1543 ut en bok med en heliocentrisk modell. Vilken himlakropp finns i mitten av en sådan modell?', 'solen', ['sol','en sol','vår sol'],
    [['jorden','Med jorden i mitten heter modellen geocentrisk. Vad betyder helio?'],['månen','Månen går runt en planet. Vilken himlakropp går planeterna runt?']],
    ['Vad betyder den första delen av ordet?','Det är samma del som i grundämnet helium, som först upptäcktes i ljuset från den här himlakroppen.'],
    'Helio betyder sol. I den heliocentriska modellen går jorden och de andra planeterna runt solen.', 'Läs i förklaringen vad helio betyder. Vilken himlakropp är det?'),
];
const U2 = [
  V('Bilden visar tre lägen för Venus. I vilket läge ser Venus nästan rund och liten ut i ett teleskop på jorden?', 'Läge A',
    [['Läge B','Där är Venus nära jorden. Vilken sida är belyst, och syns den från jorden?'],['Läge C','Där syns ungefär halva den belysta sidan. I vilket läge syns nästan hela?']],
    ['Vilken sida av Venus lyser solen på i varje läge?','Titta från jorden mot Venus. Välj läget där den belysta sidan är vänd mot jorden och avståndet är stort.'],
    'I läge A är Venus på andra sidan solen. Den belysta sidan är vänd mot jorden, och avståndet är stort. Därför ser Venus liten och nästan rund ut. I läge B syns bara en smal skära.', VENUS()),
  N('En rymdsond är så långt bort att en radiosignal behöver 45 minuter för att nå den. Signalen går med ljusets fart. Forskarna skickar en fråga, och sonden svarar direkt. Efter hur många minuter kommer svaret till jorden?', 90,
    [[45,'Då har frågan precis kommit fram. Hur lång tid tar svaret?'],[22.5,'Du har halverat tiden. Hur många gånger går en signal hela sträckan?']],
    ['Vilka sträckor ska signalerna gå?','Tänk på frågan och svaret som två resor.'],
    'Frågan tar 45 minuter dit, och svaret tar 45 minuter hem. 45 + 45 = 90 minuter.'),
  V('Sara fyller 15 år i dag och tittar på tre stjärnor. Vilken stjärnas ljus, det som når jorden i kväll, började sin resa innan Sara föddes?', 'Vega',
    [['Sirius','Hur många år är ljuset på väg från Sirius? Är det mer eller mindre än 15?'],['Barnards stjärna','Hur gammal var Sara när det ljuset gav sig av?']],
    ['Hur länge har ljuset från varje stjärna varit på väg?','Avståndet i ljusår säger hur många år resan tar. Jämför med Saras ålder.'],
    'Ljuset från Vega har färdats i 25 år. Det gav sig av 10 år innan Sara föddes. Ljuset från de andra två gav sig av när Sara redan fanns.',
    TABELL('Avstånd till tre stjärnor', ['Stjärna','Ljusår'], [['Barnards stjärna','6,0'],['Sirius','8,6'],['Vega','25']])),
  V('Jorden snurrar, och i Sverige rör sig marken med flera hundra kilometer i timmen. Varför märker vi det inte?', 'Vi, luften och marken rör oss tillsammans',
    [['Tyngdkraften tar bort markens rörelse','Tyngdkraften drar oss mot jorden. Gör den så att jorden slutar snurra?'],['Rörelsen är för långsam för att kännas','Hur snabbt är flera hundra kilometer i timmen, jämfört med en bil?']],
    ['Hur känns det att sitta i ett tåg som går med jämn fart?','I ett jämnt tåg ligger koppen still på bordet. Vad har koppen, bordet och du gemensamt?'],
    'Allt omkring oss rör sig med samma jämna fart. Då finns inget i närheten att jämföra med, precis som i ett tåg som går jämnt.'),
  V('Redan på 200-talet f.Kr. föreslog Aristarkos att jorden går runt solen. En invändning var att stjärnorna då borde se ut att flytta sig lite under året, men ingen såg det. Vad är förklaringen?', 'Stjärnorna är så långt bort att flytten är mycket liten',
    [['Stjärnorna följer med jorden i banan runt solen','Går andra stjärnor runt vår sol? Hur ser ett träd nära och ett berg långt bort ut från en bil?'],['Stjärnorna ligger på samma avstånd som planeterna','Då borde flytten ha synts tydligt. Vad betyder det att den inte syntes?']],
    ['Vad ser ut att flytta sig mest när du åker bil: något nära eller något långt bort?','Använd bilresan på stjärnorna. Vad säger det om avståndet?'],
    'Ju längre bort något är, desto mindre ser det ut att flytta sig. Stjärnorna är mycket längre bort än någon kunde veta då. Invändningen var klok, men avståndet var okänt.'),
  V('En deg med russin jäser. Tabellen visar avståndet från ett russin till tre andra. Degen är en modell av universum och russinen är galaxer. Vilket russin har flyttat sig längst från det första?', 'Det som var längst bort från början',
    [['Det som var närmast från början','Räkna ut hur många centimeter varje avstånd har ökat. Vilket ökade mest?'],['Alla har flyttat sig lika långt','Alla avstånd blev dubbelt så stora. Är det samma sak som lika många centimeter?']],
    ['Hur mycket har varje avstånd ökat?','Räkna efter minus före på varje rad.'],
    'Ökningen är 1, 2 och 3 cm. Det russin som låg längst bort har flyttat sig mest. På samma sätt rör sig avlägsna galaxer snabbare bort från oss än galaxer på närmare håll.',
    TABELL('Avstånd i degen', ['Russin','Före','Efter'], [['K','1 cm','2 cm'],['L','2 cm','4 cm'],['M','3 cm','6 cm']])),
  N('Ljuset går ungefär 18 miljoner kilometer på en minut. Venus är ungefär 108 miljoner kilometer från solen. Ungefär hur många minuter behöver ljuset från solen till Venus?', 6,
    [[90,'Du har dragit bort 18 en gång. Hur många gånger ryms 18 i 108?'],[126,'Du har lagt ihop talen. Hur långt kommer ljuset på två minuter?'],[8,'Så lång tid tar det till jorden. Ligger Venus närmare eller längre bort?']],
    ['Hur långt har ljuset kommit efter två minuter?','Hur många sträckor på 18 miljoner kilometer ryms i hela vägen?'],
    't = s : v = 108 : 18 = 6 minuter. Vägen till jorden är längre, och dit behöver ljuset ungefär 8 minuter.'),
  V('Kopernikus modell hade solen i mitten och cirklar som banor. Planeternas uppmätta lägen stämde ändå inte helt. År 1609 visade Kepler att Mars bana är en ellips, en lite tillplattad cirkel. Vad visar det om hur kunskap växer?', 'En del av en modell kan ändras och en annan behållas',
    [['En modell som inte stämmer helt måste slängas direkt','Behöll Kepler solens plats, eller började han om från början?'],['Mätningar bör rättas så att de passar modellen','Vad ändrade Kepler: mätningarna eller formen på banan?']],
    ['Vad hade Keplers modell gemensamt med Kopernikus modell, och vad var nytt?','Jämför två saker: vad som finns i mitten och vilken form banan har.'],
    'Kepler behöll solens plats men bytte formen på banan, så att modellen stämde med mätningarna. Så förbättras ofta en modell steg för steg.'),
  O('Världsbilden har ändrats när människor har fått veta mer. Ordna från äldst till nyast.', ['Vintergatan är en av många galaxer','Jorden är i mitten av allt','Solen är en av många stjärnor i Vintergatan','Solen är i mitten av allt'], 'BDCA',
    ['Vilken världsbild passar bäst med det man ser utan teleskop?','För varje steg blir vår egen plats mindre och universum större.'],
    'Först sågs jorden som mitten, sedan solen. Senare förstod man att solen är en av många stjärnor i Vintergatan, och på 1920-talet att Vintergatan är en av många galaxer.', 'Vilken bild har det största universumet? Den bör komma sist. Vilken bild har jorden i mitten?'),
];
const U3 = [
  V('Tre modeller tävlade på 1600-talet. I teleskop såg man att Venus ibland är nästan rund. Då måste Venus vara på andra sidan solen, sett från jorden. Vilken eller vilka modeller faller bort?', 'Bara modell 1',
    [['Modell 1 och 3','Vad går Venus runt i modell 3? Kan den då hamna på andra sidan solen?'],['Modell 2 och 3','I båda går Venus runt solen. Kan den då hamna bakom solen?'],['Bara modell 3','Vad går Venus runt i modell 3? Jämför med modell 1.']],
    ['I vilka modeller kan Venus hamna på andra sidan solen?','Ta en modell i taget och rita var Venus kan vara i förhållande till solen och jorden.'],
    'I modell 1 är Venus aldrig bortom solen och kan därför aldrig se nästan rund ut. I modell 2 och 3 går Venus runt solen. Observationen räckte alltså inte för att skilja modell 2 från modell 3. Det krävdes fler belägg.',
    RADER('Allt går runt jorden. Venus är alltid mellan jorden och solen.','Alla planeter, även jorden, går runt solen.','Planeterna går runt solen. Solen går runt jorden, som står stilla.')),
  N('En rymdsond har en fart som är en tiotusendel av ljusets. Ungefär hur många år behöver sonden till Barnards stjärna, som är 6 ljusår bort?', 60000,
    [[6000,'Kontrollera antalet nollor. Hur många nollor har tiotusen?'],[600000,'Kontrollera antalet nollor. Hur många nollor har tiotusen?'],[10006,'Du har lagt ihop talen. Hur mycket längre tid tar det när farten är tiotusen gånger mindre?'],[6,'Så lång tid behöver ljuset. Hur mycket långsammare är sonden?']],
    ['Hur lång tid behöver ljuset för samma sträcka?','Sondens fart är en tiotusendel av ljusets. Hur många gånger så lång tid tar resan?'],
    'Ljuset behöver 6 år. Sonden behöver 10 000 gånger så lång tid: 6 · 10 000 = 60 000 år.'),
  V('Tänk dig en lärd person på 1550-talet som har läst Kopernikus bok och tvekar. Vilket av skälen bygger på en observation?', 'En sten som släpps från ett torn landar rakt nedanför',
    [['En bok som är så ny har bara några få läsare ännu','Säger antalet läsare något om hur jorden rör sig?'],['De flesta lärda håller fast vid den äldre modellen','Det är vad andra tycker. Vad kan personen själv se eller mäta?']],
    ['Vilket skäl kan någon kontrollera med egna ögon?','Skilj mellan vad människor tycker, hur ny en bok är och något som går att se hända.'],
    'Man såg att stenen landade rakt nedanför och tänkte att den borde hamna efter om jorden rörde sig. Det var ett genomtänkt skäl. Först senare förstod man att stenen följer med i jordens rörelse medan den faller.'),
  V('En natt ser astronomer två stjärnor explodera samtidigt på himlen. Stjärna X är 2 000 ljusår bort och stjärna Y är 5 000 ljusår bort. Vilken explosion hände först?', 'Den i stjärna Y',
    [['Den i stjärna X','Ljuset från X har haft en kortare väg. Gav det sig av tidigare eller senare?'],['De hände samtidigt','Vi såg dem samtidigt. Har ljuset varit på väg lika länge?']],
    ['Hur länge har ljuset från varje explosion varit på väg?','Ljuset kom fram samma natt. Vilket ljus måste då ha startat tidigast?'],
    'Ljuset från Y har färdats i 5 000 år och från X i 2 000 år. De kom fram samtidigt, så Y exploderade ungefär 3 000 år tidigare.'),
  N('Tabellen visar tre galaxer och hur fort de rör sig bort från oss. Mönstret gäller även galax D, som är 300 miljoner ljusår bort. Vilken fart bör D ha, i km/s?', 6600,
    [[4600,'Du har lagt till 200. Hur mycket ökar farten för varje 100 miljoner ljusår?'],[2200,'Så stor är farten på 100 miljoner ljusår. Hur många gånger så långt bort är D?'],[13200,'Kontrollera vad du har multiplicerat. Hur många gånger ryms 100 i 300?']],
    ['Vad händer med farten när avståndet blir dubbelt så stort?','Räkna ut farten för varje 100 miljoner ljusår. Använd den för D.'],
    'Farten ökar med 2 200 km/s för varje 100 miljoner ljusår. 3 · 2 200 = 6 600 km/s.',
    TABELL('Galaxer som rör sig bort', ['Galax','Miljoner ljusår','km/s'], [['A','100','2 200'],['B','200','4 400'],['C','400','8 800']])),
  V('År 1851 hängde Foucault upp en lång pendel i Paris. Den svängde fram och tillbaka i flera timmar. Sett från golvet vred sig pendelns riktning sakta, fast ingen knuffade den. Vad är förklaringen?', 'Golvet vrider sig med jorden under pendeln',
    [['Solens dragning får pendeln att byta riktning','Solens dragning på pendeln är mycket liten. Vad är det mer som kan ha rört sig: pendeln eller det den jämförs med?'],['Luften i salen skjuter pendeln åt sidan','Luften bromsar pendeln. Skulle det ge en jämn vridning åt samma håll hela tiden?']],
    ['Vad jämför man pendelns riktning med?','Tänk dig att du står på en karusell som snurrar långsamt och tittar på något som svänger rakt fram och tillbaka.'],
    'Pendeln fortsätter att svänga i nästan samma riktning medan jorden vrider sig under den. Människor kunde se att jorden snurrar utan att titta på himlen.'),
  V('Nästan alla avlägsna galaxer rör sig bort från oss. Omar drar slutsatsen att vi är i universums mitt. Vad är problemet med slutsatsen?', 'Samma sak skulle synas från vilken galax som helst',
    [['Universums mitt ligger i stället i Vintergatans mitt','Vintergatans mitt är mitten av en enda galax. Vad ser någon som bor i en annan galax?'],['Galaxerna rör sig egentligen inte bort från varandra','Observationen stämmer. Är det bara vi som skulle se den?']],
    ['Vad skulle någon i en annan galax se?','Tänk på en ballong med prickar som blåses upp. Hur ser det ut från var och en av prickarna?'],
    'När alla avstånd växer ser det från varje galax ut som att de andra rör sig bort. Observationen visar därför inte att just vi är i mitten.'),
  N('Vintergatan är ungefär 100 000 ljusår tvärs över. I en modell får 1 ljusår vara 1 mm. Hur många meter tvärs över blir Vintergatan i modellen?', 100,
    [[100000,'Det är svaret i millimeter. Hur många millimeter är en meter?'],[1000,'Kontrollera omvandlingen. Hur många millimeter går det på en meter?'],[10000,'Det är svaret i centimeter. Vilken enhet frågar uppgiften efter?'],[10,'Kontrollera omvandlingen. Hur många millimeter går det på en meter?']],
    ['Hur många millimeter blir Vintergatan i modellen?','Gör sedan om millimeter till meter. En meter är 1 000 mm.'],
    '100 000 ljusår blir 100 000 mm. 100 000 : 1 000 = 100 m. I samma modell är solsystemets planeter för små för att synas.'),
  V('Vilket omdöme om den geocentriska världsbilden är mest rättvist?', 'Den förklarade det man kunde se, men klarade inte nya observationer',
    [['Den var en ren gissning, eftersom den saknade både mätningar och beräkningar','Astronomer kunde räkna ut planeternas lägen ganska bra med den. Är det en ren gissning?'],['Den var lika bra som dagens världsbild, eftersom båda är modeller','Båda är modeller. Men klarar de lika många observationer?']],
    ['Vad kunde modellen, och var tog den slut?','Ett rättvist omdöme tar med både styrkor och begränsningar. Vilket alternativ gör det?'],
    'Den geocentriska modellen byggde på noggranna observationer och gick att räkna med. När teleskopet visade nya saker behövdes en bättre modell.'),
];

omrade({
  arskurs:'9', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak9-energikallor', spar:1, uppgift:E1[0] },
    { del:'fysik-ak9-el-och-magnetism', spar:1, uppgift:EM1[7] },
    { del:'fysik-ak9-atomer-och-stralning', spar:1, uppgift:A1[2] },
    { del:'fysik-ak9-universum', spar:1, uppgift:U1[0] },
    { del:'fysik-ak9-el-och-magnetism', spar:2, uppgift:EM2[1] },
    { del:'fysik-ak9-atomer-och-stralning', spar:2, uppgift:A2[4] },
    { del:'fysik-ak9-energikallor', spar:3, uppgift:E3[1] },
    { del:'fysik-ak9-universum', spar:3, uppgift:U3[3] }
  ],
  delar:{
    'fysik-ak9-energikallor': {
      titel:'Energikällor och klimat',
      forklaring:[
        'En [[energikälla]] är något vi kan få energi från. Sol, vind, vatten och [[biobränsle]] är [[förnybara|förnybar]]. Kol, olja och naturgas är [[fossila bränslen|fossilt bränsle]] och tar slut. Kärnkraft använder [[uran]]. Den är inte förnybar men har mycket låga utsläpp av [[koldioxid]]. Alla energikällor har fördelar och nackdelar.',
        '[[Effekt]] (P) är hur snabbt energi används. Den mäts i watt (W) eller kilowatt (kW). Energi räknas ut med E = P · t. Med effekten i kW och tiden i timmar blir svaret i [[kilowattimmar|kilowattimme]] (kWh). Ett lands el mäts i [[TWh|twh]]. År 2025 producerade Sverige ungefär 167 TWh. Mest kom från vattenkraft, kärnkraft och vindkraft (SCB).',
        'Solljuset värmer marken, som sänder ut värmestrålning. [[Växthusgaser|växthusgas]] tar upp en del av den och skickar en del tillbaka. Det är den naturliga [[växthuseffekten|växthuseffekt]], som gör jorden varm nog för liv. När fossila bränslen brinner ökar koldioxiden, och växthuseffekten förstärks.',
        '[[Ozonlagret|ozonlager]] är en annan sak. Det tar upp mycket av solens UV-strålning. Länder, företag och forskare arbetar med att minska utsläppen: ny el utan fossila bränslen, apparater som använder mindre energi och bättre sätt att lagra el.'],
      exempel:{ titel:'Exempel: Två sätt att värma en stuga', steg:['En stuga värms med element på 3 kW. De är på i 8 timmar. E = P · t = 3 · 8 = 24 kWh.','En värmepump hämtar en del av värmen ur luften. Den ger lika mycket värme men använder 1 kW el. E = 1 · 8 = 8 kWh.','Skillnaden är 24 − 8 = 16 kWh el på en dag.','Hur stora utsläppen blir beror också på var elen kommer ifrån: förnybara energikällor, kärnkraft eller fossila bränslen.'] },
      ord:{ 'energikälla':'Något som vi kan få energi från, till exempel vind eller olja.', 'förnybar':'Tar inte slut, för den fylls på hela tiden.', 'fossilt bränsle':'Kol, olja och naturgas. De har bildats av döda växter och djur under miljontals år.', 'biobränsle':'Bränsle från växter eller avfall, till exempel ved, flis och biogas.', 'uran':'Ett grundämne som används som bränsle i kärnkraftverk.', 'koldioxid':'En gas (CO₂) som bildas bland annat när bränslen med kol i brinner.', 'effekt':'Hur mycket energi som används varje sekund. Mäts i watt (W). 1 000 W = 1 kW och 1 000 kW = 1 MW.', 'kilowattimme':'En mängd energi, kWh. Så mycket går åt när 1 kW används i en timme. 1 000 kWh = 1 MWh.', 'twh':'Terawattimme. En miljard kilowattimmar.', 'växthusgas':'En gas som tar upp värmestrålning, till exempel vattenånga, koldioxid och metan.', 'växthuseffekt':'Gaser i luften håller kvar en del av värmen från marken.', 'ozonlager':'Ett lager högt upp i atmosfären med gasen ozon. Det tar upp UV-strålning.', 'turbin':'Ett hjul med skovlar som vatten, ånga eller vind får att snurra.', 'generator':'En maskin som gör om rörelse till el.', 'värmekraft':'El från bränslen som eldas, till exempel biobränsle, avfall eller fossila bränslen.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ uppgift:'Ett vandrarhem på fjället får all el från en generator som drivs med diesel, ett fossilt bränsle. Ägarna funderar på två förslag: solceller på taket eller ett litet vattenkraftverk i en bäck som fryser till en del på vintern.\n\nJämför förslagen. Förklara också varför dieseln påverkar klimatet. Skriv 6–8 meningar.',
        checklista:['Jag skriver en fördel och en nackdel med varje förslag.','Jag förklarar hur dieseln förstärker växthuseffekten.','Jag skriver vad ägarna bör tänka på när de väljer.','Jag har skrivit 6–8 meningar.'],
        exempel:'När diesel brinner bildas koldioxid. Solceller har fördelen att …',
        modell:{
          1:'När diesel brinner bildas koldioxid. Koldioxiden tar upp värmestrålning från marken, så växthuseffekten blir starkare. Solceller är förnybara och ger ingen koldioxid när de används. Nackdelen är att de ger lite el på vintern. Vattenkraft är också förnybar och ger el både dag och natt. Nackdelen är att bäcken fryser till en del, och att fiskar kan påverkas. Ägarna bör ta reda på när på året de behöver mest el.',
          2:'Diesel är ett fossilt bränsle. När det brinner ökar mängden koldioxid i luften, och då fångas mer av markens värmestrålning upp. Det förstärker växthuseffekten. Solceller tar inte plats i naturen när de sitter på ett tak, men på fjället ger de nästan ingen el mitt i vintern. Vattenkraftverket kan ge el även på natten, men det får mindre vatten när bäcken fryser, och livet i bäcken kan störas. Båda förslagen är förnybara. Ägarna bör jämföra hur mycket el de behöver varje månad med hur mycket varje förslag ger.',
          3:'När diesel brinner frigörs kol som har legat i berget i miljontals år, och mängden koldioxid i luften ökar. Mer av markens värmestrålning tas då upp, vilket förstärker den naturliga växthuseffekten. Solcellerna är enkla att sätta upp och passar om vandrarhemmet har flest gäster på sommaren, men i december ger de nästan ingenting. Vattenkraften ger jämnare el över dygnet, men mindre när bäcken fryser, och den kan påverka fiskar och andra djur. Inget av förslagen räcker alltså säkert under hela vintern. Därför bör ägarna mäta både elbehovet och bäckens flöde under ett år innan de väljer. En möjlighet är att kombinera förslagen och ha kvar dieseln som reserv, så att utsläppen ändå blir mycket mindre.' } },
    },
    'fysik-ak9-el-och-magnetism': {
  titel:'El och magnetism',
  forklaring:[
    'Runt en ledare med ström finns ett [[magnetfält]]. Lindar man tråden till en [[spole]] läggs magnetfälten från varven ihop. Med en kärna av järn blir det en stark [[elektromagnet]]. Den kan slås av och på.',
    'En [[motor]] gör rörelse av el. Strömmen gör spolen magnetisk, och krafter mellan spolen och andra magneter får den att snurra.',
    'Det går också åt andra hållet. När magnetfältet genom en spole ändras uppstår en spänning. Det kallas [[induktion]]. Om kretsen är sluten går det ström. Är magneten stilla händer ingenting.',
    'En [[generator]] gör el av rörelse. Vatten, vind eller ånga får den att snurra. Ju snabbare magnetfältet ändras, desto större blir spänningen.'
  ],
  exempel:{ titel:'Exempel: Vindsnurran på segelbåten', steg:[
    'En segelbåt har en liten vindsnurra och en elektrisk vinsch som drar upp ankaret.',
    'Vinden snurrar magneter förbi spolar i vindsnurran. Magnetfältet i spolarna ändras, och ström går till båtens batteri. Vindsnurran är en generator.',
    'När ankaret ska upp går ström från batteriet till vinschen. Där gör strömmen en spole magnetisk, så att axeln snurrar. I vinschen sitter alltså en motor.',
    'Slutsats: Titta på vad som kommer in och vad som kommer ut. Då ser du om det är en motor eller en generator.'] },
  ord:{
    'magnetfält':'Området runt en magnet eller en ström, där andra magneter påverkas.',
    'spole':'Tråd som är lindad i många varv.',
    'elektromagnet':'En spole, ofta med järn i, som är magnetisk när det går ström.',
    'motor':'En maskin som gör rörelse, till exempel av el.',
    'induktion':'När en spänning uppstår för att magnetfältet genom en spole ändras.',
    'generator':'En maskin som gör el av rörelse.'
  },
  antal:8,
  spar:{ 1:EM1, 2:EM2, 3:EM3 },
  skriv:{
    uppgift:'En ficklampa har en vev i stället för batteri. Lampan lyser när någon vevar. En elvisp har en sladd, och visparna snurrar när den slås på.\n\nFörklara hur de två sakerna fungerar och jämför dem. Skriv 6–8 meningar.',
    checklista:['Jag har skrivit vad som händer med magneter och spole i ficklampan.','Jag har skrivit vad strömmen gör i elvispen.','Jag har använt orden motor och generator.','Jag har skrivit vad som skiljer dem åt.','Jag har skrivit 6–8 meningar.'],
    exempel:'När någon vevar på ficklampan snurrar …',
    modell:{
      1:'När någon vevar på ficklampan snurrar en magnet nära en spole. Då går det ström till lampan. Ficklampan har en generator. I elvispen går det ström i en spole. Spolen blir magnetisk, och visparna börjar snurra. Elvispen har en motor. Skillnaden är att generatorn gör el av rörelse och att motorn gör rörelse av el.',
      2:'I ficklampan sitter en generator. När någon vevar rör sig en magnet förbi en spole. Då ändras magnetfältet i spolen, och ström går till lampan. När vevandet slutar slocknar lampan. I elvispen sitter en motor. Strömmen från uttaget gör en spole magnetisk, och krafter mellan magneterna snurrar visparna. Skillnaden är att ficklampan får in rörelse och ger el, medan elvispen får in el och ger rörelse.',
      3:'Ficklampan och elvispen innehåller nästan samma delar: magneter och spolar. I ficklampan driver handen en generator. Magnetfältet genom spolen ändras, och då induceras en spänning som ger ström till lampan. Vevar man snabbare lyser den starkare. I elvispen går energin åt andra hållet. Strömmen gör spolen till en elektromagnet, och krafterna från de andra magneterna får motorn att snurra. Skillnaden är alltså vad som kommer in: rörelse i generatorn och el i motorn. I båda blir en del av energin värme.'
    }
  }
},
'fysik-ak9-atomer-och-stralning': {
      titel:'Atomer och strålning',
      forklaring:[
        'I atomens [[kärna|atomkärna]] finns [[protoner|proton]] (+) och [[neutroner|neutron]] (ingen laddning). Runt kärnan finns [[elektroner|elektron]] (−). I en neutral atom är elektronerna lika många som protonerna. Antalet protoner bestämmer grundämnet. [[Masstalet|masstal]] är protoner och neutroner tillsammans. Atomer av samma grundämne med olika många neutroner kallas [[isotoper|isotop]].',
        'Elektromagnetisk strålning ordnas efter [[våglängd]]: radiovågor, mikrovågor, värmestrålning, synligt ljus, UV, röntgen och gamma. Kort våglängd ger mycket energi i varje [[energipaket]]. [[Joniserande strålning]], som röntgen och gamma, kan slå loss elektroner och skada celler. Mobiler och wifi använder radiovågor och mikrovågor, som inte är joniserande. UV räknas också som icke-joniserande men kan ändå skada huden.',
        'Ett [[radioaktivt|radioaktiv]] ämne har instabila kärnor som [[sönderfaller|sönderfall]] och sänder ut alfa-, beta- eller gammastrålning. Efter en [[halveringstid]] finns hälften kvar. Man skyddar sig med avstånd, kort tid och skärm.',
        'Det som blir [[bestrålat]] med röntgen blir inte radioaktivt. När apparaten stängs av är strålningen borta. I vården används strålning för att undersöka och behandla, och dosen hålls så låg som möjligt. [[Radon]] är en radioaktiv gas från marken. Halten i hus går att mäta och att sänka.'],
      exempel:{ titel:'Exempel: Kobolt i tre steg', steg:['Kobolt har 27 protoner. En neutral koboltatom har då 27 elektroner.','Kobolt-59 har 59 − 27 = 32 neutroner. Den är stabil.','Kobolt-60 har 60 − 27 = 33 neutroner. Den är en isotop av samma grundämne, men den är radioaktiv.','Halveringstiden för kobolt-60 är ungefär 5 år. Av 1 000 kärnor finns ungefär 500 kvar efter 5 år och 250 efter 10 år.'] },
      ord:{ 'atomkärna':'Atomens lilla, tunga mitt med protoner och neutroner.', 'proton':'En partikel i kärnan med positiv laddning.', 'neutron':'En partikel i kärnan utan laddning.', 'elektron':'En partikel runt kärnan med negativ laddning.', 'masstal':'Antalet protoner och neutroner tillsammans. I aluminium-27 är masstalet 27.', 'isotop':'Atomer av samma grundämne med olika många neutroner.', 'våglängd':'Avståndet mellan två vågtoppar.', 'energipaket':'Strålning tas upp i små portioner av energi. De kallas också fotoner.', 'joniserande strålning':'Strålning med så mycket energi att den kan slå loss elektroner från atomer.', 'icke-joniserande':'Har för lite energi för att slå loss elektroner från atomer.', 'radioaktiv':'Har instabila kärnor som sönderfaller och sänder ut strålning.', 'sönderfall':'När en instabil kärna ändras och sänder ut strålning.', 'halveringstid':'Tiden tills hälften av de instabila kärnorna har sönderfallit.', 'bestrålat':'Träffat av strålning.', 'radon':'En radioaktiv gas utan lukt som bildas i marken.', 'stråldos':'Ett mått på hur mycket joniserande strålning kroppen tar emot.' },
      antal:8, spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ uppgift:'Alva har läst på nätet: ”Den som röntgas blir radioaktiv, och det är därför personalen går ut ur rummet.”\n\nFörklara vad som är fel, och varför personalen ändå går ut. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad joniserande strålning är.','Jag förklarar varför man inte blir radioaktiv av röntgen.','Jag förklarar varför personalen går ut, med minst ett av orden avstånd, tid och skärm.','Jag har skrivit 6–8 meningar.'],
        exempel:'Röntgenstrålning är joniserande. Det betyder att …',
        modell:{
          1:'Röntgenstrålning är joniserande. Det betyder att den kan slå loss elektroner från atomer. Strålningen kommer från en apparat. När apparaten stängs av är strålningen borta. Patienten blir därför inte radioaktiv. Personalen går ut för att de arbetar med röntgen varje dag. Väggen är en skärm som skyddar dem.',
          2:'Röntgenstrålning är joniserande, vilket betyder att den har så mycket energi att den kan slå loss elektroner från atomer. Den kommer från en apparat och finns bara så länge apparaten är på. Ett radioaktivt ämne har instabila atomkärnor. Kroppens kärnor blir inte instabila av röntgen, så patienten strålar inte efteråt. Personalen går alltså inte ut för att patienten strålar. De går ut för att de är med vid många undersökningar och vill hålla sin egen dos låg. Avståndet och skärmen skyddar dem.',
          3:'Texten blandar ihop två saker: att bli bestrålad och att vara radioaktiv. Röntgenstrålning är joniserande, så den kan slå loss elektroner från atomer och skada celler. Men den kommer från en apparat och påverkar inte kärnorna i kroppens atomer. Ett radioaktivt ämne har instabila kärnor, och sådana skapas inte av röntgen. Därför strålar patienten inte när apparaten är avstängd, precis som ett rum inte lyser när lampan är släckt. En patient får en liten dos någon enstaka gång och har nytta av bilden. Personalen är med vid många undersökningar varje dag, och därför skyddar de sig med avstånd och skärm.' } },
    },
    'fysik-ak9-universum': {
      titel:'Universum och världsbilder',
      forklaring:[
        'Jorden hör till solsystemet. Solen är en av hundratals miljarder stjärnor i vår [[galax]], [[Vintergatan|vintergatan]]. I [[universum]] finns enormt många galaxer.',
        'Avstånd i rymden mäts i [[ljusår]]. Ett ljusår är en sträcka: så långt ljuset hinner på ett år. Är en stjärna 40 ljusår bort har ljuset varit på väg i 40 år. Vi ser stjärnan som den var då.',
        'En [[världsbild]] är en modell av hur universum är uppbyggt. I den [[geocentriska|geocentrisk]] är jorden i mitten (geo = jord). Den passade bra med det människor såg varje dag, och astronomer kunde räkna med den. I den [[heliocentriska|heliocentrisk]] är solen i mitten (helio = sol). Kopernikus gav ut en sådan modell 1543.',
        'Med teleskopet kom nya observationer. Galilei såg från 1610 månar som går runt Jupiter och att Venus har [[faser|fas]]. På 1920-talet visade Hubble att det finns andra galaxer och att avlägsna galaxer rör sig bort från oss. Universum [[utvidgas|utvidgning]]. Världsbilden har alltså ändrats när människor har fått nya belägg.'],
      exempel:{ titel:'Exempel: En stjärna med planeter', steg:['En stjärna med planeter ligger 40 ljusår bort.','Ljuset som når oss i kväll gav sig av för 40 år sedan.','Om någon där tittade på jorden i kväll skulle de se jorden som den var för 40 år sedan.','Skickar vi en radiosignal i dag når den fram om 40 år. Radiosignaler går lika fort som ljuset.'] },
      ord:{ 'galax':'Miljarder stjärnor, gas och stoft som hålls ihop av tyngdkraften.', 'vintergatan':'Galaxen som solen och jorden hör till.', 'universum':'Allt som finns: alla galaxer och rymden mellan dem.', 'ljusår':'Sträckan som ljuset färdas på ett år, ungefär 9 500 miljarder km.', 'världsbild':'En modell av hur universum är uppbyggt.', 'geocentrisk':'Med jorden i mitten.', 'heliocentrisk':'Med solen i mitten.', 'fas':'Hur stor del av den belysta sidan vi ser, till exempel halvmåne.', 'utvidgning':'Att något blir större. I universum växer avstånden mellan galaxerna.', 'observation':'Något man ser eller mäter.', 'ellips':'En cirkel som är lite tillplattad.', 'pendel':'En tyngd som svänger fram och tillbaka i ett snöre eller en vajer.', 'teleskop':'Ett instrument som gör att man kan se saker långt bort.' },
      antal:8, spar:{ 1:U1, 2:U2, 3:U3 },
      skriv:{ uppgift:'Jämför den geocentriska och den heliocentriska världsbilden. Förklara varför den första var rimlig när den kom, och vad som fick människor att ändra sig. Skriv 6–8 meningar.',
        checklista:['Jag skriver vad som är i mitten i varje världsbild.','Jag skriver en observation som passade med den geocentriska världsbilden.','Jag skriver en observation som talade emot den.','Jag har skrivit 6–8 meningar.'],
        exempel:'I den geocentriska världsbilden är jorden i mitten. Det var rimligt, eftersom …',
        modell:{
          1:'I den geocentriska världsbilden är jorden i mitten. I den heliocentriska är solen i mitten. Förr tänkte många att jorden stod stilla. Det var rimligt, för solen ser ut att gå över himlen varje dag. Sedan kom teleskopet. Galilei såg månar som gick runt Jupiter. Då visste man att allt inte går runt jorden.',
          2:'I den geocentriska världsbilden står jorden stilla i mitten, och allt annat går runt den. I den heliocentriska går jorden och de andra planeterna runt solen. Den första var rimlig, eftersom solen ser ut att röra sig över himlen och vi inte känner att jorden rör sig. Kopernikus gav ut sin modell med solen i mitten 1543, men många tvekade. När Galilei använde teleskop såg han att Jupiter har egna månar. Han såg också att Venus har faser, vilket passar om Venus går runt solen. Nya observationer gjorde alltså att den heliocentriska modellen blev mer trovärdig.',
          3:'Den geocentriska världsbilden har jorden i mitten, medan den heliocentriska har solen där. Den geocentriska var ingen dum idé: marken känns stilla, solen ser ut att gå runt oss och astronomer kunde räkna ut var planeterna skulle synas. Kopernikus modell från 1543 gav en annan förklaring till samma rörelser, men den räckte inte för att övertyga alla. Avgörande blev nya observationer. Galilei såg att Jupiter har månar, så allt kan inte gå runt jorden. Han såg också att Venus ibland är nästan rund, vilket är omöjligt om Venus alltid är mellan jorden och solen. I dag vet vi att inte heller solen är i universums mitt, så även den heliocentriska modellen har fått ändras.' } },
    },
  }
});
})();
/* === SLUT: fysiken-i-naturen-och-samhallet === */
/* === SLUT: fysiken-i-naturen-och-samhallet === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* === fysik åk 9: Systematiska undersökningar och granskning av information === */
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
/* Modell (linje genom två punkter) och mätvärden (prickar) i samma diagram. x och y: [max, steg]. */
const DIAGRAM = (x, y, xnamn, ynamn, linje, prickar, text) => { const x0 = 46, x1 = 280, y0 = 190, y1 = 34, X = v => Math.round(x0 + v / x[0] * (x1 - x0)), Y = v => Math.round(y0 - v / y[0] * (y0 - y1)); let s = '';
  for (let v = 0; v <= x[0]; v += x[1]) s += `<line x1="${X(v)}" y1="${y1}" x2="${X(v)}" y2="${y0}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${X(v)}" y="${y0 + 18}" text-anchor="middle">${v}</text>`;
  for (let v = 0; v <= y[0]; v += y[1]) s += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 3"/><text x="${x0 - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  s += `<line x1="${X(linje[0])}" y1="${Y(linje[1])}" x2="${X(linje[2])}" y2="${Y(linje[3])}" stroke="currentColor" stroke-width="2.5"/>`;
  prickar.forEach(([a, b]) => { s += `<circle cx="${X(a)}" cy="${Y(b)}" r="5.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>`; });
  s += `<text x="4" y="16">${esc(ynamn)}</text><text x="${x1}" y="${y0 + 36}" text-anchor="end">${esc(xnamn)}</text><text x="46" y="250">Linje: modellen. Prickar: mätningar.</text>`;
  return { figure:`<svg viewBox="0 0 300 258" role="img" aria-label="${esc(text)}" style="font-size:14px">${s}</svg>` }; };
const FJADER = 'En stark fjäder hängs upp. Modellen säger att den blir 2 cm längre för varje kilo som hängs på.';
const NEPTUNUS = TEXT('Två planeter som inte följde tidtabellen', 'På 1800-talet användes Newtons modell för tyngdkraft för att räkna ut var planeterna skulle synas. Den stämde mycket bra, utom för två planeter.',
  'Uranus kom sakta ur kurs. Några forskare tänkte att en okänd planet drog i den. De räknade ut var den borde finnas. En kväll år 1846 riktades ett teleskop dit, och där fanns Neptunus, mycket nära den uträknade platsen.',
  'Också Merkurius bana avvek lite. Då prövade man samma idé: kanske fanns en okänd planet närmare solen. Man letade i många år men hittade ingen. År 1915 kom Einstein med en ny modell för tyngdkraften, och den gav rätt bana för Merkurius. Newtons modell används ändå fortfarande, för den är enklare och räcker för det mesta.');

/* ---------- Modeller och deras gränser ---------- */
const M1 = [
  V('En arkitekt bygger en modell av ett hus i kartong. Allt är en hundradel så stort som i det färdiga huset. Vad visar modellen bra?', 'Hur rummen ligger',
    [['Hur varmt det blir i huset','Kartong och riktiga väggar släpper igenom olika mycket värme. Vad har modellen gemensamt med huset?'],['Hur väl väggarna stoppar ljud','Är modellens väggar av samma material som husets?']],
    ['Vad har modellen gemensamt med det riktiga huset?','Form och proportioner är lika, men materialet är ett annat. Vilket alternativ beror bara på formen?'],
    'Modellen har rätt form och proportioner. Den visar hur rummen ligger, men inte värme eller ljud, eftersom materialet är ett annat.'),
  N('En fjäder blir längre när vikter hängs på. Tabellen visar mätningar. Modellen säger att fjädern blir lika mycket längre för varje ny vikt. Hur många centimeter längre bör den bli med 5 vikter?', 15,
    [[12,'Så mycket blir det med 4 vikter. Vad händer när en till hängs på?'],[9,'Så mycket längre är den med 3 vikter. Hur många vikter gäller frågan?'],[5,'Det är antalet vikter. Hur många centimeter ger varje vikt?']],
    ['Hur mycket längre blir fjädern för varje vikt?','Se hur talen i tabellen ökar. Fortsätt mönstret till 5 vikter.'],
    'Varje vikt ger 3 cm. 5 · 3 = 15 cm. Det är en förutsägelse. Den behöver testas, för modellen kan sluta stämma när fjädern sträcks mycket.',
    TABELL('Fjädern', ['Vikter','Längre med'], [['1','3 cm'],['2','6 cm'],['3','9 cm']])),
  V('En grupp undersöker en leksaksbil på en ramp. Vilken mening är en förutsägelse?', 'Om rampen blir högre, så rullar bilen längre.',
    [['Bilen rullade 85 cm när vi släppte den.','Det har redan hänt och är uppmätt. Vad kallas det?'],['Bilen är röd och har fyra hjul av plast.','Det är en beskrivning. Säger den vad som ska hända i ett test?']],
    ['Vilken mening handlar om något som ännu inte har hänt?','En förutsägelse kan ofta skrivas med två små ord. Vilka?'],
    'En förutsägelse säger vad modellen tror ska hända: om … så … Den går att testa. Det som redan är mätt är en observation.'),
  V('En krockdocka används i bilfabriker. Den är lika stor och väger lika mycket som en människa. Vad är en förenkling i den modellen?', 'Dockan kan inte spänna musklerna',
    [['Dockan sitter i en riktig bil','Är det en skillnad mellan dockan och en människa?'],['Dockan väger som en människa','Det är något som är likt. Vad är annorlunda?']],
    ['Vad kan en människa göra som en docka inte kan?','En förenkling är något som har lämnats bort i modellen.'],
    'En människa spänner musklerna och håller emot. Det har lämnats bort i dockan. Den ger ändå viktig kunskap om hur bilbälten och krockkuddar fungerar.'),
  O('En grupp gör en modell för hur ett gummiband sträcks. Ordna stegen.', ['De jämför det uppmätta talet med det uträknade','De bestämmer en regel: 4 cm längre för varje vikt','De ser att gummibandet blir längre med vikter','De räknar ut hur långt bandet borde bli med fyra vikter','De hänger på fyra vikter och mäter'], 'CBDEA',
    ['Vad måste gruppen ha sett innan de kan hitta på en regel?','Uträkningen ska göras före mätningen. Annars är det ingen förutsägelse.'],
    'Först kommer observationen, sedan modellen, förutsägelsen och testet. Till sist jämför gruppen. Stämmer det inte ändrar de modellen.', 'Gör gruppen uträkningen före eller efter mätningen? Varför spelar det roll?'),
  N('En modellbil är byggd i skala 1:20. Allt på den riktiga bilen är 20 gånger så stort. Modellbilen är 22 cm lång. Hur många centimeter lång är den riktiga bilen?', 440,
    [[42,'Du har lagt ihop talen. Vad betyder 20 gånger så stort?'],[1.1,'Du har delat. Är den riktiga bilen kortare än modellen?'],[4.4,'Det är svaret i meter. Vilken enhet frågar uppgiften efter?']],
    ['Vilken av bilarna är störst?','Varje centimeter på modellen motsvarar 20 cm på den riktiga bilen.'],
    '22 · 20 = 440 cm, alltså 4,4 m.'),
  T('En modell tar med det viktigaste och lämnar bort många detaljer. Vad kallas det när man gör så? Svara med ett substantiv som börjar på för-.', 'förenkling', ['en förenkling','förenklingen','förenklingar','förenkla','att förenkla'],
    [['förutsägelse','Det är vad modellen säger ska hända. Vad heter det när detaljer lämnas bort?'],['förklaring','En modell kan ge en förklaring. Men vad har man gjort med verkligheten när detaljer saknas?']],
    ['Blir verkligheten mer eller mindre invecklad i modellen?','Ordet bygger på ett vanligt ord som är motsatsen till krånglig.'],
    'Det kallas förenkling. Tack vare den blir modellen möjlig att använda.', 'Ordet står i förklaringen. Vad har man gjort med verkligheten när detaljer lämnas bort?'),
  V('Linjen är en modell av hur te svalnar i en mugg. Prickarna är mätningar. Hur länge stämmer modellen med mätningarna?', 'De första 10 minuterna',
    [['De första 30 minuterna','Var ligger pricken vid 30 minuter, jämfört med linjen?'],['Hela tiden','Ligger alla prickar på linjen?'],['Bara i början, vid 0 minuter','Vilka fler prickar ligger på linjen?']],
    ['Vad betyder det att en prick ligger på linjen?','Följ linjen från vänster till höger. Vid vilken tid ligger en prick för första gången bredvid den?'],
    'Vid 0, 5 och 10 minuter ligger prickarna på linjen. Vid 20 minuter är teet varmare än modellen säger. Efter 10 minuter blir modellen sämre, för te svalnar långsammare ju närmare rummets temperatur det kommer.',
    DIAGRAM([40, 10], [80, 20], 'Tid (minuter)', 'Temperatur (°C)', [0, 80, 40, 16], [[0, 80], [5, 72], [10, 64], [20, 54], [30, 46], [40, 40]], 'Diagram med tid i minuter och temperatur i grader. Modellen är en rak linje från 80 grader vid 0 minuter till 16 grader vid 40 minuter. Vid 10 minuter visar den 64 grader, vid 20 minuter 48, vid 30 minuter 32. Mätningarna: 0 minuter 80 grader, 5 minuter 72, 10 minuter 64, 20 minuter 54, 30 minuter 46, 40 minuter 40.')),
  V('En flygsimulator är en modell av ett flygplan. Piloter övar i den, men den kan inte visa allt. Vad betyder det för simulatorn?', 'Den är användbar men har begränsningar',
    [['Den är felaktig och bör inte användas','Alla modeller saknar något. Vad kan piloterna ändå öva på?'],['Den är lika bra som verkligheten','Visar den allt? Vad står det i uppgiften?']],
    ['Måste en modell visa allt för att vara till nytta?','Fundera på vad man kan öva på i en simulator, och vad som saknas.'],
    'Alla modeller har begränsningar. Simulatorn är bra för att öva på att läsa instrument och hantera ovanliga händelser, även om den inte är exakt som verkligheten.'),
];
const M2 = [
  V('En enkel modell säger att farten hos något som faller ökar med 10 m/s varje sekund. För en fallskärmshoppare med stängd skärm ger modellen 200 m/s efter 20 sekunder. Den uppmätta farten är ungefär 55 m/s. Vad är förklaringen?', 'Luftmotståndet är inte med i modellen',
    [['Tyngdkraften slutar att verka efter en stund','Drar jorden i hopparen hela vägen ner? Vilken kraft verkar åt andra hållet?'],['Modellen gäller bara för mycket tunga föremål','Det är inte tyngden som är problemet. Vad möter hopparen på vägen ner?']],
    ['Vilka krafter verkar på en person som faller genom luften?','Modellen räknar bara med en kraft. Vilken har lämnats bort?'],
    'Modellen räknar bara med tyngdkraften. I luft växer luftmotståndet med farten, tills farten inte ökar mer. För en sten som faller en kort bit ger modellen ändå ett bra svar.'),
  N('En modell för en fjäder säger: längden är 12 cm, och den ökar med 2 cm för varje 100 g. Hur lång blir fjädern med 350 g, enligt modellen? Svara i centimeter.', 19,
    [[7,'Så mycket längre blir den. Hur lång var den från början?'],[14,'Du har räknat med 100 g. Hur mycket hänger på fjädern?'],[18,'Du har räknat med 300 g. Hur mycket ger de sista 50 g?'],[49,'Du har räknat med 14 cm för varje 100 g. Vilket av talen ökar, och vilket är lika hela tiden?']],
    ['Vilken del av längden finns även utan vikt?','Räkna ut hur många gånger 100 g ryms i 350 g. Hur mycket längre blir fjädern då?'],
    '350 : 100 = 3,5. Ökningen är 3,5 · 2 = 7 cm. Längden är 12 + 7 = 19 cm.'),
  V('Två grupper har gjort var sin modell för hur långt en boll rullar. Tabellen visar vad modellerna säger och vad som mättes, i meter. Vilken modell är bäst för de här försöken?', 'Modell A, för felen är små i alla försök',
    [['Modell B, för den har exakt rätt i ett försök','Titta på de andra två försöken. Hur stora är felen där?'],['Ingen av dem, för båda har något fel','Måste en modell vara exakt? Vilken ligger närmast mätningarna i det stora hela?']],
    ['Hur långt ifrån mätningen är varje modell i varje försök?','Räkna ut felet för A och B på varje rad. Jämför alla raderna, inte bara en.'],
    'A har felen 0,1, 0 och 0,2 m. B har felen 0, 0,8 och 1,9 m. A ligger nära mätningarna i alla försök.',
    TABELL('Så långt rullar bollen', ['Mätt','Modell A','Modell B'], [['1,1','1,0','1,1'],['2,0','2,0','2,8'],['3,2','3,0','5,1']])),
  V('Ingenjörer prövar en liten modell av en bro i en vindtunnel. Modellen klarar vinden bra. Vad måste gälla för att testet ska säga något om den riktiga bron?', 'Vinden i tunneln liknar vinden på platsen',
    [['Modellen väger lika mycket som bron','En liten modell kan inte väga lika mycket. Vad är det testet handlar om?'],['Modellen är lika lång som bron','Då vore det ingen liten modell. Vilken del av verkligheten måste testet likna?']],
    ['Vad är det som prövas i vindtunneln?','Fundera på vad som skulle hända om testet gjordes i svag vind, men bron byggs där det ofta stormar.'],
    'En modell behöver inte vara lik i allt, men den måste vara lik i det som testas. Blåser det på ett annat sätt på platsen säger testet inte mycket.'),
  V('En meteorolog kör samma datormodell tio gånger med lite olika startvärden. För i morgon ger alla tio regn. För dag nio ger fem regn och fem sol. Vad är den bästa slutsatsen?', 'Prognosen för dag nio är mer osäker',
    [['Modellen är trasig, för svaren blir olika','Startvärdena var olika. Vad händer med små skillnader när modellen räknar många dagar framåt?'],['Det blir halvmulet på dag nio','Är blandningen av svar en beskrivning av vädret, eller av hur säker modellen är?']],
    ['Vad säger det om en prognos när alla tio svaren är lika?','Jämför de två dagarna. Vad betyder det att svaren sprider sig?'],
    'Små skillnader från början växer när modellen räknar långt framåt. När svaren sprider sig är prognosen osäker. Det är en begränsning som meteorologer känner till och berättar om.'),
  V('En grupp testar sin modell en gång. Förutsägelsen stämmer. Liam skriver: ”Modellen är bevisad och gäller alltid.” Vad bör Liam skriva i stället?', 'Modellen har klarat ett test, men bör prövas på fler sätt',
    [['Modellen är troligen fel, eftersom den bara har testats en gång','Ett lyckat test stärker modellen. Vad saknas för att lita mer på den?'],['Modellen är rätt för den här gången, och då behövs inga fler test','Hur vet gruppen att modellen stämmer när något ändras?']],
    ['Hur mycket kan ett enda test visa?','Tänk på andra vikter, höjder eller farter än dem som gruppen har prövat.'],
    'Ett lyckat test gör att vi litar mer på modellen. Men den kan ha gränser som syns först när man prövar andra värden.'),
  V('En kommun ritar en karta över cykelvägarna. Kartan är platt, fast jorden är rund. Räcker modellen?', 'Ja, jordens rundning märks knappt på korta sträckor',
    [['Nej, en platt karta blir alltid fel och går inte att använda','Hur stort blir felet när kartan bara visar en kommun?'],['Ja, eftersom jorden är helt platt just inom en enda kommun','Jorden är rund överallt. Varför spelar det ändå liten roll här?']],
    ['Hur stort blir felet för den som ska cykla några kilometer?','Jämför kommunens storlek med hela jordens. Vad används kartan till?'],
    'Felet blir så litet att det inte påverkar den som cyklar. En enkel modell räcker när felet är litet för den fråga man har.'),
  N('Ett modellflygplan är byggt i skala 1:50. Från vingspets till vingspets är det 60 cm. Hur många meter är det på det riktiga planet?', 30,
    [[3000,'Det är svaret i centimeter. Hur många centimeter är en meter?'],[1.2,'Du har delat. Är det riktiga planet mindre än modellen?'],[300,'Kontrollera omvandlingen. Hur många centimeter går det på en meter?']],
    ['Hur många gånger så stort är det riktiga planet?','Räkna först i centimeter. Gör sedan om till meter.'],
    '60 · 50 = 3 000 cm = 30 m.'),
  V('Ett datorprogram räknar ut hur lång tid det tar att tömma en sporthall. I modellen går alla lika fort. Programmet säger 3 minuter, men en övning tar 5 minuter. Vilken ändring gör troligen modellen bättre?', 'Låta personerna gå olika fort och få vänta vid dörrarna',
    [['Låta datorn räkna ut tiden med många fler decimaler än i dag','Blir svaret närmare 5 minuter av fler decimaler? Vad saknas i modellen?'],['Låta alla gå fortare, så att programmets tid blir kortare','Var programmets tid för lång eller för kort?']],
    ['Vad händer i verkligheten som inte finns med i modellen?','Den riktiga tiden var längre. Vilken ändring gör att modellen också ger en längre tid, av en rimlig orsak?'],
    'I verkligheten går en del långsammare, och det blir kö vid dörrarna. När det tas med blir modellen mer lik övningen. Sedan behöver den testas igen.'),
];
const M3 = [
  V(FJADER + ' Tabellen visar modellen och mätningarna. Vilken slutsats är rimligast?', 'Modellen räcker upp till ungefär 3 kg',
    [['Modellen är fel för alla vikter i tabellen','Jämför modell och mätning på de tre första raderna. Vad ser du?'],['Mätningarna över 3 kg måste vara fel','Vad kan ha hänt med fjädern när den drogs ut mycket? Är det alltid mätningen som har fel?']],
    ['På vilka rader är modell och mätning lika?','Leta efter raden där de börjar skilja sig åt.'],
    'Till och med 3 kg stämmer modellen. Vid 4 och 5 kg blir fjädern längre än modellen säger, för den börjar dras ut för mycket. Modellen har en gräns men är användbar under den.',
    TABELL('Så mycket längre blir fjädern', ['Vikt','Modell','Mätt'], [['1 kg','2 cm','2 cm'],['2 kg','4 cm','4 cm'],['3 kg','6 cm','6 cm'],['4 kg','8 cm','9 cm'],['5 kg','10 cm','14 cm']])),
  V('Modell 1 räknar ut en restid med sträcka delat med medelfart. Modell 2 tar också med köer, backar och vägarbeten, men kräver mycket data. För vilken fråga räcker modell 1?', 'Tar resan ungefär tre eller ungefär sex timmar?',
    [['Hinner ambulansen fram på högst åtta minuter?','Hur stort fel går det att acceptera i den frågan?'],['Vilken av två nästan lika långa vägar är snabbast just nu?','Skillnaden är liten. Vad kan avgöra den, som modell 1 inte har med?']],
    ['I vilken fråga spelar ett fel på tio minuter minst roll?','Jämför hur noggrant svar varje fråga kräver.'],
    'En enkel modell räcker när felet är litet jämfört med det man vill veta. Skillnaden mellan tre och sex timmar är stor. För ambulansen och för två nästan lika vägar spelar minuterna roll.'),
  V('Två modeller säger hur långt en vagn rullar när rampen får olika höjd. Gruppen har tid med ett enda test. Vilken höjd bör de välja?', '40 cm',
    [['10 cm','Vad säger modellerna om den höjden? Kan testet då avgöra vilken som är bäst?'],['20 cm','Modellerna skiljer sig bara 3 cm där. Hur mycket kan en mätning variera?']],
    ['Vid vilken höjd ger modellerna mest olika svar?','Räkna ut skillnaden mellan modellerna på varje rad.'],
    'Vid 40 cm är skillnaden 40 cm. Då visar testet tydligt vilken modell som ligger närmast. Vid 10 cm säger båda samma sak, så där går det inte att skilja dem åt.',
    TABELL('Så långt rullar vagnen (cm)', ['Höjd (cm)','Modell A','Modell B'], [['10','20','20'],['20','40','43'],['40','80','120']])),
  V('Läs texten. Uranus följde inte den uträknade banan. Varför var det ändå rimligt att behålla Newtons modell?', 'En okänd planet kunde förklara avvikelsen',
    [['En avvikelse på bara en planet går att strunta i','Struntade forskarna i avvikelsen? Vad gjorde de med den?'],['Det fanns ingen möjlighet att testa modellen','Vad gjorde man med teleskopet 1846?']],
    ['Vad fanns det för en tänkbar orsak till att Uranus kom ur kurs?','När något inte stämmer kan modellen vara fel. Men det kan också saknas en uppgift. Vilken?'],
    'Modellen behövde inte vara fel. Det kunde finnas något man inte kände till. Idén gav en förutsägelse som gick att testa, och Neptunus hittades nära den uträknade platsen.', NEPTUNUS),
  V('Läs texten. Vad var det som skilde Merkurius från Uranus?', 'Förutsägelsen om en ny planet stämde inte',
    [['Ingen försökte förklara avvikelsen förrän 1915','Vad letade man efter i många år?'],['Merkurius bana gick inte att mäta noga','Hur visste man att banan avvek lite?']],
    ['Vad hände när man testade idén om en okänd planet i de två fallen?','Jämför vad teleskopen visade för Uranus och för Merkurius.'],
    'För Uranus hittades den okända planeten. För Merkurius hittades ingen. Då behövdes en ny modell, och Einsteins gav rätt bana. Newtons modell räcker ändå för det mesta.', NEPTUNUS),
  N('En stegräknare har en modell: varje steg är 70 cm. Milas steg är i verkligheten 75 cm. Mila tar 4 000 steg. Hur många meter fel visar stegräknaren?', 200,
    [[5,'Så många centimeter blir felet för ett steg. Hur många steg tar Mila?'],[20000,'Det är felet i centimeter. Vilken enhet frågar uppgiften efter?'],[2800,'Det är sträckan som stegräknaren visar. Hur långt gick Mila egentligen?'],[3000,'Så långt gick Mila. Vad visar stegräknaren?']],
    ['Hur stort är felet för varje steg?','Ett litet fel upprepas i varje steg. Räkna ut hela felet i centimeter och gör om till meter.'],
    'Felet är 75 − 70 = 5 cm per steg. 4 000 · 5 = 20 000 cm = 200 m. Stegräknaren visar 2 800 m, men Mila gick 3 000 m. Små fel i en modell kan växa när de upprepas.'),
  V('På en platt världskarta ser den kortaste vägen mellan Stockholm och Tokyo ut som en rak linje. På en jordglob ser man att den kortaste vägen går i en båge långt norrut. Vad är förklaringen?', 'Kartan plattar ut en rund yta, så avstånd blir fel',
    [['Jordgloben är för liten för att visa avstånd rätt','Storleken gör inget så länge proportionerna stämmer. Vilken av modellerna har jordens form?'],['Bågen på jordgloben är egentligen en längre väg','Spänn i tanken ett snöre mellan städerna på globen. Var hamnar det?']],
    ['Vilken modell har samma form som jorden?','Tänk på vad som händer med ett apelsinskal som ska tryckas platt.'],
    'Det går inte att platta ut en rund yta utan att något blir fel. En platt karta fungerar bra för små områden, men för långa resor är globen en bättre modell.'),
  V('Tre modeller ger var sin förutsägelse om en vagn på en ramp. Vilken förutsägelse går bäst att testa?', 'Med 30 cm höjd rullar vagnen mellan 90 och 100 cm.',
    [['Med hög höjd rullar vagnen ganska långt, om allt går som det ska.','Hur långt är ganska långt? Vilket resultat skulle visa att den är fel?'],['Med 30 cm höjd kan vagnen rulla både kort och långt.','Finns det något resultat som inte passar? Vad lär man sig då av testet?']],
    ['Vilket resultat skulle visa att förutsägelsen är fel?','Pröva med ett tal, till exempel 60 cm. Vilken av förutsägelserna skulle då falla?'],
    'En bra förutsägelse kan visa sig vara fel. Rullar vagnen 60 cm stämmer inte modellen. De andra två passar med nästan vilket resultat som helst.'),
  V('En enkel modell säger att allt som släpps från 2 meters höjd landar efter ungefär 0,6 sekunder, vad det än är. För vilket föremål blir felet störst?', 'Ett platt pappersark',
    [['En stålkula','Hur mycket bromsas en liten och tung kula av luften på 2 meter?'],['En apelsin','Apelsinen har större yta än en kula. Men hur mycket väger den jämfört med ett papper?']],
    ['Vilket föremål bromsas mest av luften?','Jämför hur stor yta föremålet har med hur mycket det väger.'],
    'Pappersarket har stor yta men väger lite. Därför bromsar luften det mycket, och det landar långt senare än modellen säger. För stålkulan och apelsinen är felet litet. Modellens gräns beror alltså på vad den används till.'),
];

omrade({
  arskurs:'9', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak9-modeller', spar:1, uppgift:M1[2] },
    { del:'fysik-ak9-modeller', spar:1, uppgift:M1[7] },
    { del:'fysik-ak9-modeller', spar:2, uppgift:M2[1] },
    { del:'fysik-ak9-modeller', spar:2, uppgift:M2[6] },
    { del:'fysik-ak9-modeller', spar:3, uppgift:M3[0] },
    { del:'fysik-ak9-modeller', spar:3, uppgift:M3[2] },
  ],
  delar:{
    'fysik-ak9-modeller': {
      titel:'Modeller och deras gränser',
      forklaring:[
        'En [[modell]] är en förenklad bild av verkligheten. Den kan vara ett föremål, en ritning, en formel eller ett datorprogram. Modellen tar med det viktigaste och lämnar bort resten. Det kallas [[förenkling]].',
        'En bra modell hjälper oss att förklara och att göra en [[förutsägelse]]: om … så … Förutsägelsen jämförs med en [[observation]] i ett [[test]]. Stämmer den litar vi mer på modellen. Stämmer den inte ändrar vi modellen, eller letar efter något vi har missat.',
        'Alla modeller har en [[begränsning]], en gräns där de slutar fungera. Det betyder inte att de är dåliga. En enkel modell räcker när felet är litet för den fråga man har. Behövs ett noggrannare svar behövs en noggrannare modell.'],
      exempel:{ titel:'Exempel: Hur länge brinner ljuset?', steg:['Observation: ett smalt stearinljus blir 2 cm kortare på en timme.','Modell: ljuset blir lika mycket kortare varje timme.','Förutsägelse: om ljuset är 20 cm högt, så räcker det i 20 : 2 = 10 timmar.','Test: läraren låter ett likadant ljus brinna och mäter varje timme. Efter 3 timmar är det 14 cm, precis som modellen säger.','Begränsning: modellen räknar inte med drag från ett fönster. Den passar inte heller för ett ljus som är tjockare nertill.'] },
      ord:{ 'modell':'En förenklad bild av verkligheten som hjälper oss att förklara och förutsäga.', 'förenkling':'Att ta med det viktiga och lämna bort detaljer.', 'förutsägelse':'Vad modellen säger ska hända: om … så …', 'observation':'Något man ser, hör eller mäter.', 'test':'Ett försök där man jämför förutsägelsen med verkligheten.', 'begränsning':'Det som modellen inte kan visa, eller där den slutar fungera.', 'skala':'Hur många gånger större eller mindre modellen är. 1:20 betyder att verkligheten är 20 gånger så stor.', 'simulator':'En maskin eller ett program som härmar verkligheten.', 'luftmotstånd':'Luftens bromsande kraft på något som rör sig.', 'vindtunnel':'Ett rör med fläktar där man prövar hur luft strömmar runt saker.', 'prognos':'En förutsägelse, till exempel om vädret.', 'avvikelse':'När något skiljer sig från det väntade.' },
      antal:8, spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{ uppgift:'En skola vill veta hur lång tid matkön tar. Elevrådet gör en modell: varje elev tar 10 sekunder vid maten, och ingen stannar. I kön står 60 elever.\n\nSkriv vad modellen förutsäger, hur elevrådet kan testa den och vilken begränsning den har. Skriv 6–8 meningar.',
        checklista:['Jag räknar ut vad modellen förutsäger.','Jag beskriver ett test.','Jag skriver minst en begränsning och hur modellen kan bli bättre.','Jag har skrivit 6–8 meningar.'],
        exempel:'Modellen säger att kön tar 60 · 10 = …',
        modell:{
          1:'Modellen säger att kön tar 60 · 10 = 600 sekunder. Det är 10 minuter. Elevrådet kan testa modellen med ett tidtagarur. De mäter från den första eleven till den sista. Sedan jämför de tiden med 10 minuter. En begränsning är att en del elever tar längre tid än andra. Modellen blir bättre om de mäter hur lång tid olika elever tar.',
          2:'Modellen förutsäger att kön tar 60 · 10 = 600 sekunder, alltså 10 minuter. Elevrådet kan testa den genom att ta tid på kön en vanlig dag och jämföra. De bör göra det flera dagar, för kön kan vara olika lång. En begränsning är att modellen räknar med att alla tar lika lång tid. En del tar mer sallad, och ibland måste maten fyllas på. Om den riktiga tiden är 14 minuter behöver modellen ändras. Då kan de lägga till tid för påfyllning.',
          3:'Enligt modellen tar kön 60 · 10 = 600 sekunder, det vill säga 10 minuter. Förutsägelsen går att testa: om modellen stämmer ska den sista eleven få mat ungefär 10 minuter efter den första. Elevrådet bör mäta flera dagar och anteckna vilken mat som serveras. Modellen är en förenkling, för den räknar med att alla är lika snabba och att ingen stannar. Visar mätningarna 9, 10 och 11 minuter räcker den bra för att planera lunchen. Visar de i stället 15 minuter på dagar med soppa har modellen nått sin gräns. Då kan elevrådet ha en egen tid per elev för varje sorts mat. En mer invecklad modell är bara värd arbetet om skolan behöver ett noggrannare svar.' } },
    },
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
