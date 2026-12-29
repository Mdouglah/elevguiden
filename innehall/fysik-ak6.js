/* ==========================================================
   ELEVGUIDEN – FYSIK ÅRSKURS 6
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
/* ---------- Figurer ---------- */
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(bx)}" y2="${r(by)}" stroke="currentColor" stroke-width="2"/><polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
/* Energikedja uppifrån och ner. rader: [plats, energiform, sidopil med värme?] */
const KEDJA = rader => { const H = 46, G = 26; let s = '';
  rader.forEach(([plats, form, v], i) => { const y = 4 + i * (H + G);
    s += `<rect x="6" y="${y}" width="206" height="${H}" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="109" y="${y + 19}" text-anchor="middle">${esc(plats)}</text><text x="109" y="${y + 37}" text-anchor="middle" style="font-weight:700">${esc(form)}</text>`;
    if (i < rader.length - 1) s += PIL(109, y + H + 1, 109, y + H + G - 1);
    if (v) s += PIL(213, y + H / 2, 246, y + H / 2) + `<text x="250" y="${y + H / 2 + 5}">värme</text>`; });
  return SVG(rader.length * (H + G) - G + 8, `Energikedja: ${rader.map(([p, f, v]) => `${p}: ${f === '?' ? 'frågetecken' : f}${v ? ', och en pil ut med värme' : ''}`).join('. Pil till ')}.`, s); };
/* Berg- och dalbana från sidan. h = höjden i punkterna A, B, C … Banan är vågrät i varje punkt. */
const BANA = hojder => { const n = hojder.length, X = i => 30 + i * 240 / (n - 1), Y = h => 150 - h; let d = `M${X(0)},${Y(hojder[0])}`;
  for (let i = 1; i < n; i++) { const m = (X(i - 1) + X(i)) / 2; d += ` C${m},${Y(hojder[i - 1])} ${m},${Y(hojder[i])} ${X(i)},${Y(hojder[i])}`; }
  return SVG(182, `Berg- och dalbana från sidan. ${hojder.map((h, i) => `${'ABCDE'[i]} ligger ${h / 10} meter upp`).join(', ')}.`,
    `<line x1="8" y1="160" x2="292" y2="160" stroke="currentColor" stroke-width="1.5"/><text x="8" y="177">Förenklad bild</text><path d="${d}" fill="none" stroke="currentColor" stroke-width="3"/>` +
    hojder.map((h, i) => `<circle cx="${X(i)}" cy="${Y(h)}" r="5" fill="currentColor"/><text x="${X(i)}" y="${Y(h) - 11}" text-anchor="middle" style="font-weight:700">${'ABCDE'[i]}</text>`).join('')); };

/* ---------- Del 1: Energi som omvandlas ---------- */
const E1 = [
  V('Ett äpple hänger stilla högt uppe i ett träd. Vilken energi har äpplet för att det är högt upp?', 'Lägesenergi',
    [['Rörelseenergi','Rör sig äpplet just nu?'],['Elektrisk energi','Går det någon ström genom äpplet? Vad är det med platsen som ger energi?']],
    ['Vad skulle hända med äpplet om det lossnade?','Namnet på energiformen berättar var saken är, inte vad den gör.'],
    'Äpplet är högt upp och kan falla. Energin i något som är högt upp heter lägesenergi.'),
  V('En brödrost är i gång. Vilken energi går in i brödrosten?', 'Elektrisk energi',
    [['Värme','Värmen känns när brödrosten är på. Går den in eller kommer den ut?'],['Lägesenergi','Spelar det någon roll hur högt upp brödrosten står?']],
    ['Vad behöver brödrosten vara kopplad till för att fungera?','Skilj på det som går in och det som kommer ut. Brödet märker det som kommer ut.'],
    'Brödrosten får elektrisk energi genom sladden. Den omvandlas till värme och lite ljus.'),
  T('Ett tåg rullar genom landskapet. Vad heter energin i något som rör sig?', 'rörelseenergi', ['rörelse','rörelse energi','rörelseenergin','kinetisk energi'],
    [['lägesenergi','Den energin beror på hur högt upp något är. Vad gör tåget?'],['elektrisk energi','Den kan driva tåget. Men vad heter energin i själva farten?']],
    ['Vad gör tåget just nu?','Ordet är sammansatt. Den andra delen är ”energi”.'],
    'Allt som rör sig har rörelseenergi. Ju snabbare tåget går, desto mer rörelseenergi har det.', 'Tänk på vad tåget gör. Vilken energiform hör ihop med det?'),
  V('Kedjan visar energins väg från vinden till en spis. Vad ska stå i stället för frågetecknet?', 'Elektrisk energi',
    [['Kemisk energi','Kemisk energi finns till exempel i ved och mat. Vad går genom en ledning?'],['Strålningsenergi','Den energin kommer från solen. Vad är det spisen får genom sin sladd?']],
    ['Vad behöver spisen för att bli varm?','Vindkraftverket och spisen hör ihop genom ledningar.'],
    'Vindkraftverket omvandlar vindens rörelseenergi till elektrisk energi. Spisen omvandlar den till värme.', KEDJA([['Vinden','rörelseenergi'],['I ledningen','?'],['Spisen','värme']])),
  O('Ett vattenkraftverk ger ström till en lampa. Ordna det som händer.',
    ['Lampan lyser.','Vattnet står stilla högt uppe i en damm.','Vattnet strömmar ner med hög fart.','Ett hjul snurrar och ger elektrisk energi.'], 'BCDA',
    ['Var är vattnet från början?','Fråga vid varje rad: Vad måste ha hänt precis innan?'],
    'Vattnet står högt och har lägesenergi (B). Det strömmar ner och får rörelseenergi (C). Hjulet ger elektrisk energi (D), och lampan ger ljus (A).',
    'Vad får hjulet att snurra, och vad behöver lampan för att lysa?'),
  N('En hårtork får 100 delar elektrisk energi. 10 delar blir rörelse i luften. Resten blir värme. Hur många delar blir värme?', 90,
    [[110,'Kan det komma ut mer energi än det gick in?'],[10,'10 delar är rörelsen. Hur mycket är resten?'],[100,'Om allt blev värme, vad skulle då flytta luften?']],
    ['Hur mycket energi ska det bli sammanlagt efteråt?','Det som kommer ut är tillsammans lika mycket som det som gick in.'],
    '100 − 10 = 90. Energin försvinner inte, så 90 delar har blivit värme.'),
  V('En radio går på batteri. Till slut tystnar den. Vad har hänt med energin som fanns i batteriet?', 'Den har bytt form.',
    [['Den har förstörts.','Kan energi förstöras? Vad kom ut ur radion medan den spelade?'],['Den ligger kvar i radion.','Skulle radion vara tyst då? Vad kom ut ur den?']],
    ['Vad kom ut ur radion medan den spelade?','Tänk på vad energiprincipen säger om energi som används.'],
    'Batteriets kemiska energi har blivit elektrisk energi och sedan ljud och värme. Energin finns kvar, men inte i batteriet.'),
  V('I vilken av de här sakerna finns kemisk energi som en kropp kan använda?', 'I en banan',
    [['I ett snurrande hjul','Hjulet rör sig. Vilken energiform är det?'],['I en solstråle','Solen ger strålningsenergi. Vad är det kroppen behöver äta?']],
    ['Varifrån får musklerna sin energi?','Kemisk energi finns i sådant som kan ätas eller eldas.'],
    'Maten vi äter innehåller kemisk energi. Musklerna omvandlar den till rörelse och värme.'),
  V('En vagn åker i en berg- och dalbana. Vid vilken bokstav har vagnen mest lägesenergi?', 'Vid B',
    [['Vid A','Titta på hela banan. Är A den högsta punkten?'],['Vid D','Hur högt upp är D? Vad beror lägesenergin på?']],
    ['Vad beror lägesenergin på?','Jämför hur långt det är från varje punkt ner till marken.'],
    'B är den högsta punkten. Där har vagnen mest lägesenergi.', BANA([50, 120, 30, 70, 10])),
];
const E2 = [
  V('En vagn rullar från A till B i en berg- och dalbana. Ingen motor hjälper till. Vilken omvandling sker mest på vägen?', 'Lägesenergi blir rörelseenergi',
    [['Rörelseenergi blir lägesenergi','Då skulle vagnen vara på väg uppåt. Åt vilket håll är den på väg?'],['Lägesenergi försvinner','Vad händer med vagnens fart på vägen ner? Kan energi försvinna?']],
    ['Vad händer med vagnens höjd, och vad händer med farten?','Den ena energiformen minskar och den andra ökar.'],
    'Vagnen kommer lägre ner, så lägesenergin minskar. Samtidigt ökar farten, så rörelseenergin blir större.', BANA([120, 20, 70, 20])),
  V('Omar mixar en kall smoothie mycket länge. Den blir lite varmare, fast mixern inte har någon värmeplatta. Vad är en del av förklaringen?', 'Rörelsen i smoothien omvandlas till värme',
    [['Kylan i smoothien har tagit slut','Är kyla en energiform? Vad har mixern tillfört?'],['Mixern skapar ny energi av ingenting','Vad säger energiprincipen? Varifrån får mixern sin energi?']],
    ['Vilken energi går in i mixern, och vilken energi får smoothien?','Smoothien snurrar fort men stannar när mixern stängs av. Vart tog den energin vägen?'],
    'Mixern omvandlar elektrisk energi till rörelse. När smoothien bromsas mot sig själv och kannan blir rörelsen till värme.'),
  V('En bensinbil rullar i hög fart. Föraren bromsar hårt och bilen stannar. Vart tog det mesta av rörelseenergin vägen?', 'Den blev värme i bromsarna',
    [['Den tog slut i bromsarna','Kan energi ta slut? Hur känns en broms som har arbetat hårt?'],['Den åkte tillbaka till tanken','Vad finns i tanken? Kan bromsen göra ny bensin?']],
    ['Vad händer när två ytor pressas och gnids mot varandra?','Rörelseenergin har bytt form. Vilken form brukar en del av energin få vid varje omvandling?'],
    'Bromsarna gnids mot en skiva vid hjulet. Då omvandlas rörelseenergin till värme, som sprids till luften.'),
  N('Av 100 delar elektrisk energi blir 60 delar rörelse i en borrmaskin. Hur många delar elektrisk energi behövs för att det ska bli 120 delar rörelse?', 200,
    [[120,'Då skulle all elektrisk energi bli rörelse. Vad händer med resten?'],[160,'Du lade till 60. Men hur många gånger så mycket är 120 som 60?'],[72,'Räknade du ut hur mycket rörelse 120 delar ger? Här är det rörelsen som ska bli 120.']],
    ['Hur många gånger så mycket är 120 som 60?','Ska det komma ut mer måste det också gå in mer.'],
    '120 är dubbelt så mycket som 60. Då behövs dubbelt så mycket in: 2 · 100 = 200 delar.'),
  O('Hur kan solen värma en kastrull soppa på en elspis? Ordna energins väg.',
    ['Vattnet strömmar ner genom ett kraftverk, och ett hjul snurrar.','Solen värmer havet, så att vatten stiger som vattenånga.','Elektrisk energi blir värme på spisen.','Regn fyller en damm högt uppe i fjällen.'], 'BDAC',
    ['Vad gör solen med vattnet i havet?','Vattnet måste komma högt upp innan det kan strömma ner.'],
    'Solen lyfter vatten från havet (B). Det regnar över fjällen (D). Vattnet strömmar ner och driver kraftverket (A). Spisen ger värme (C).',
    'Hur kom vattnet högt upp, och vad måste hända innan spisen kan få elektrisk energi?'),
  V('Elias säger: ”Ett batteri skapar energi.” Vilken mening är bättre?', 'Batteriet omvandlar energi',
    [['Batteriet samlar energi ur luften','Var finns batteriets energi redan från början?'],['Batteriet förstör energi när det används','Kan energi förstöras? Vad blir det av batteriets energi?']],
    ['Kan energi skapas?','Inuti batteriet finns kemisk energi redan innan någon slår på apparaten.'],
    'Ingen sak kan skapa energi. Batteriets kemiska energi omvandlas till elektrisk energi när det används.'),
  V('Två likadana rum är lika varma. Dörrarna är stängda. I rum A står en stor teve på hela kvällen. I rum B är teven av. Vad händer?', 'Rum A blir lite varmare än B',
    [['Rum B blir lite varmare än A','Går det in någon energi i teven i rum B?'],['Rummen förblir lika varma','Vart tar tevens energi vägen när bilden har lyst och ljudet har tystnat?']],
    ['Vilken energi går in i teven, och vad blir den till slut?','Tänk på hur baksidan av en teve brukar bli när den har varit på länge.'],
    'Teven i rum A får elektrisk energi. Den blir ljus, ljud och värme. Till slut blir nästan allt värme i rummet.'),
  T('En regel säger att energi inte kan skapas eller förstöras, bara byta form. Vad heter regeln?', 'energiprincipen', ['energiprincip','energi principen','energi-principen','termodynamikens första huvudsats'],
    [['energikedjan','En energikedja är en bild av energins väg. Vad heter regeln?'],['omvandling','Det är när energi byter form. Vad heter regeln?']],
    ['Vad brukar en viktig regel inom fysiken kallas?','Ordet är sammansatt av ”energi” och ett ord som betyder ungefär regel.'],
    'Regeln heter energiprincipen. Den gäller alltid och överallt.', 'Du har kanske tänkt på något annat om energi. Vilket ord betyder ungefär ”regel”?'),
  V('En klass har skrivit vad som går in och vad man vill få ut. En rad är vänd åt fel håll. Vilken?', 'Vindkraftverk',
    [['Elvisp','Visparna snurrar. Vilken energi får elvispen genom sladden?'],['Solcell','Vad träffar solcellen, och vad kan den driva sedan?'],['Vedspis','Vad finns i veden, och vad vill man ha ut?']],
    ['Vad får saken att fungera, och vad använder man den till?','Pröva en rad i taget. Vad är det som driver saken?'],
    'Vindkraftverket får rörelseenergi från vinden och ger elektrisk energi. Raden beskriver en fläkt i stället.', TABELL('Olika sorters energi, in och ut', ['Sak','In','Ut'], [['Elvisp','elektrisk','rörelse'],['Solcell','strålning','elektrisk'],['Vindkraftverk','elektrisk','rörelse'],['Vedspis','kemisk','värme']])),
];
const E3 = [
  V('Två bilar får 100 delar energi var. Tabellen visar ungefär vad energin blir. Vilken slutsats stämmer?', 'Elbilen kommer längre på samma mängd energi',
    [['Elbilen förstör mindre energi än bensinbilen','Är summan mindre än 100 i någon rad? Vad kan alltså inte ha hänt med energin?'],['Bensinbilen får mer energi, för den blir varmare','Hur många delar får varje bil? Vad visar värmen?']],
    ['Vilken kolumn visar det man vill ha ut av en bil?','Räkna ihop delarna i varje rad. Jämför sedan rörelsen.'],
    'Båda får 100 delar, och ingen energi förstörs. Men i elbilen blir en större del rörelse, så den kommer längre.', TABELL('Vad blir 100 delar energi?', ['Bil','Rörelse','Värme'], [['Bensinbil','25','75'],['Elbil','80','20']])),
  V('Sara säger: ”Energin i min dator försvinner, för jag måste ladda den varje dag.” Vilken iakttagelse visar bäst att energin finns kvar någonstans?', 'Luften runt datorn blir varmare',
    [['Datorn är lika stor som förut','Säger storleken något om vart energin tog vägen?'],['Batteriet går att ladda igen','Då kommer ny energi in. Vad visar vart den gamla tog vägen?']],
    ['Vad skulle man kunna märka utanför datorn?','Energi som har bytt form går ofta att känna, se eller höra.'],
    'Batteriets energi har blivit ljus, ljud och värme. Den varmare luften visar att energin har spridits, inte försvunnit.'),
  N('Ett kraftverk eldar bränsle med 100 delar kemisk energi. 40 delar blir elektrisk energi. Den går till en dammsugare, där 15 delar blir rörelse. Hur många av de 100 delarna har blivit värme sammanlagt?', 85,
    [[60,'60 delar blev värme i kraftverket. Vad hände i dammsugaren?'],[25,'25 delar blev värme i dammsugaren. Vad hände i kraftverket?'],[45,'Du räknade 100 − 40 − 15. Men de 15 delarna är en del av de 40. Vad är kvar när bara rörelsen räknas bort?']],
    ['På hur många ställen blir det värme?','Räkna ut värmen i kraftverket först och värmen i dammsugaren sedan.'],
    'I kraftverket blir 100 − 40 = 60 delar värme. I dammsugaren blir 40 − 15 = 25 delar värme. 60 + 25 = 85.'),
  V('Någon har ritat en ny berg- och dalbana. Vagnen ska starta stilla vid A och rulla utan motor hela vägen. Vad händer?', 'Den når inte upp till C',
    [['Den når C tack vare farten vid B','Varifrån kom energin till farten vid B? Räcker den till en högre topp?'],['Den når C om vagnen väger mer','En tyngre vagn har mer energi, men vad kräver det att lyfta den? Var är C jämfört med A?']],
    ['Hur mycket lägesenergi behövs vid C jämfört med vid A?','Vagnen kan inte få mer energi än den hade från start. En del blir dessutom värme.'],
    'Vagnen har bara den energi den hade vid A. C ligger högre, så energin räcker inte. En del blir också värme på vägen.', BANA([90, 20, 120, 20])),
  O('Fyra maskiner får olika mycket energi. Ordna dem efter hur stor del av energin som blir det man vill ha. Börja med den största delen.',
    ['Får 50 delar, ger 40 delar nytta','Får 100 delar, ger 50 delar nytta','Får 200 delar, ger 60 delar nytta','Får 100 delar, ger 90 delar nytta'], 'DABC',
    ['Hur mycket nytta skulle varje maskin ge om alla fick 100 delar?','Maskin C får dubbelt så mycket som 100. Maskin A får hälften.'],
    'Av 100 delar ger D 90, A 80, B 50 och C 30. Maskin C ger mer nytta än B, men den behöver mycket mer energi.',
    'Har du jämfört nyttan utan att se på vad som gick in? Vad blir det om alla får 100 delar?'),
  V('Maja hoppar från golvet och upp på en låda i gympasalen. Vilken kedja visar energins väg?', 'Kemisk energi → rörelseenergi → lägesenergi',
    [['Lägesenergi → kemisk energi → rörelseenergi','Var är Maja från början: högt eller lågt? Varifrån får musklerna sin energi?'],['Rörelseenergi → kemisk energi → lägesenergi','Vad finns i musklerna innan Maja har börjat röra sig?']],
    ['Vad använder musklerna, och var hamnar Maja till slut?','Dela upp hoppet i tre lägen: före hoppet, under hoppet och efteråt.'],
    'Musklerna använder kemisk energi från maten. Den blir rörelse i hoppet. På lådan är Maja högre upp och har fått lägesenergi. En del blev värme.'),
  V('I en hall står tusentals datorer. Varmt vatten leder bort värmen till hus i närheten. Vilken slutsats kan man dra?', 'Värme från en omvandling kan komma till nytta',
    [['Datorerna skapar energi som husen kan använda','Varifrån får datorerna sin energi?'],['Husen får elektrisk energi genom det varma vattnet','Vilken energiform bär vattnet med sig?']],
    ['Vilken energi går in i datorerna, och vad blir den?','Värme som sprids ut i luften är knepig att använda. Vad gör man i stället här?'],
    'Datorernas elektriska energi blir värme. Här samlas värmen upp i vatten innan den sprids. Då kan den värma hus.'),
  V('En elmotor drar upp en säck sand. Motorn får 60 delar elektrisk energi, och 45 delar blir lägesenergi i säcken. Säcken får sedan falla. Hur mycket rörelseenergi har den precis innan den når marken?', 'Högst 45 delar',
    [['Ungefär 60 delar','Hur mycket energi hade säcken högst upp? Vart tog resten vägen?'],['Exakt 15 delar','15 delar blev värme när säcken drogs upp. Vad hade säcken högst upp?']],
    ['Hur mycket energi hade säcken när den hängde högst upp?','När säcken faller byter dess egen energi form. Motorns värme följer inte med.'],
    'Säcken hade 45 delar lägesenergi. När den faller blir det rörelseenergi. Den kan inte bli mer än 45, och lite blir värme i luften.'),
  V('Hiba har ritat en energikedja för en skidåkare som åker lift upp, åker ner och stannar. Vad ska ändras?', 'I sista rutan ska det stå värme',
    [['I första rutan ska det stå värme','Vad driver liftens motor?'],['Lägesenergi och rörelseenergi ska byta plats','Vad har skidåkaren mest av högst upp? Och på väg ner?']],
    ['Vilken ruta säger emot energiprincipen?','Skidorna gnids mot snön och åkaren mot luften. Vad blir rörelsen då?'],
    'Energi kan inte bli ingenting. När skidåkaren bromsar blir rörelseenergin värme i snön, skidorna och luften.', KEDJA([['Liftens motor','elektrisk energi'],['Högst upp','lägesenergi'],['På väg ner','rörelseenergi'],['När åkaren har stannat','ingenting']])),
];

/* ---------- Del 2: Solsystemet ---------- */
/* Cirklar i rätt storlek jämfört med varandra: [bokstav, diameter i km] */
const KLOT = rader => { const R = rader.map(r => r[1] / 142984 * 50), sum = R.reduce((a, b) => a + 2 * b, 0), g = (300 - sum) / (R.length + 1); let x = 0;
  return SVG(146, `Cirklar i rätt storlek jämfört med varandra. ${rader.map(([b, d]) => `${b}: ${d > 100000 ? 'mycket stor' : d > 30000 ? 'mellanstor' : 'mycket liten'} cirkel`).join('. ')}. Avstånden mellan cirklarna stämmer inte.`,
    rader.map(([b], i) => { const cx = x + g + R[i]; x += g + 2 * R[i]; return `<circle cx="${Math.round(cx * 10) / 10}" cy="54" r="${Math.round(R[i] * 10) / 10}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1"/><text x="${Math.round(cx * 10) / 10}" y="122" text-anchor="middle" style="font-weight:700">${b}</text>`; }).join('') + '<text x="150" y="139" text-anchor="middle">Storlekarna stämmer, avstånden inte.</text>'); };
/* Avstånd från solen i rätt skala på en linje, 9 bildpunkter per AE */
const LINJE = punkter => { const X = a => Math.round((12 + a * 9) * 10) / 10; let s = `<line x1="12" y1="50" x2="292" y2="50" stroke="currentColor" stroke-width="1.5"/>`;
  for (let v = 0; v <= 30; v += 10) s += `<line x1="${X(v)}" y1="50" x2="${X(v)}" y2="62" stroke="currentColor" stroke-width="1.5"/><text x="${X(v)}" y="78" text-anchor="middle">${v}</text>`;
  s += punkter.map(([b, a]) => `<circle cx="${X(a)}" cy="50" r="4.5" fill="currentColor"/><text x="${X(a)}" y="36" text-anchor="middle" style="font-weight:700">${b}</text>`).join('') + '<text x="4" y="16">solen</text>' + PIL(12, 20, 12, 47) + '<text x="150" y="98" text-anchor="middle">AE från solen</text>';
  return SVG(104, `Linje med avstånd från solen i AE, från 0 till 30. ${punkter.map(([b, a]) => `${b} ligger vid ungefär ${fmt(Math.round(a))}`).join(', ')}.`, s); };
/* Solen i mitten och cirkelrunda banor. banor: [radie, vinkel i grader (0 = höger, moturs), text] */
const BANOR = (banor, lapp, text) => { const m = 100; let s = `<circle cx="150" cy="${m}" r="10" fill="currentColor"/>`;
  banor.forEach(([r, v, b]) => { const x = Math.round((150 + r * Math.cos(v * Math.PI / 180)) * 10) / 10, y = Math.round((m - r * Math.sin(v * Math.PI / 180)) * 10) / 10;
    s += `<circle cx="150" cy="${m}" r="${r}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>` + (b === null ? '' : `<circle cx="${x}" cy="${y}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>${b ? `<text x="${x + (Math.cos(v * Math.PI / 180) < -0.3 ? -10 : 10)}" y="${y - 8}" text-anchor="${Math.cos(v * Math.PI / 180) < -0.3 ? 'end' : 'start'}" style="font-weight:700">${b}</text>` : ''}`); });
  return SVG(216, text, s + `<text x="150" y="212" text-anchor="middle">${lapp}</text>`); };

const S1 = [
  V('En kväll syns Venus som en klar ljusprick på himlen. Venus är en planet. Varför syns den?', 'Solens ljus studsar på den',
    [['Den brinner som ett ljus','Vad är det i solsystemet som lyser själv?'],['Den är en liten stjärna','Vad är skillnaden mellan en stjärna och en planet?']],
    ['Lyser planeter av sig själva?','Tänk på månen. Varifrån kommer dess ljus?'],
    'Planeter lyser inte själva. Vi ser Venus för att solljus studsar på den och når våra ögon.'),
  V('Bilden visar de fyra planeterna närmast solen. Vad heter planeten X?', 'Mars',
    [['Venus','Räkna banorna från solen. Vilket nummer har X?'],['Jupiter','Är Jupiter en av de fyra planeterna närmast solen?']],
    ['Vilket nummer har X, om du räknar från solen?','Säg planeternas namn i ordning från solen och räkna på fingrarna.'],
    'X är den fjärde planeten från solen. Ordningen är Merkurius, Venus, jorden, Mars.', BANOR([[24,200,''],[44,75,''],[64,320,''],[86,140,'X']], 'Förenklad bild', 'Solen i mitten och fyra planeter i var sin bana. Planeten i den yttersta av de fyra banorna är märkt X. Förenklad bild.')),
  O('Ordna planeterna. Börja med den som är närmast solen.', ['Saturnus','Venus','Neptunus','Mars'], 'BDAC',
    ['Vilka två hör till de inre planeterna?','Ta de inre planeterna först. Jämför sedan de två yttre.'],
    'Venus (B) är nummer 2 från solen, Mars (D) nummer 4, Saturnus (A) nummer 6 och Neptunus (C) nummer 8.',
    'Titta på ordningen i förklaringen. Vilka är inre planeter och vilka är yttre?'),
  V('De tre cirklarna är jorden, Jupiter och Neptunus. Vilken bokstav är jorden?', 'P',
    [['Q','Q är störst av de tre. Hur stor är jorden jämfört med de yttre planeterna?'],['R','R är mellanstor. Finns det en mindre cirkel?']],
    ['Hör jorden till de inre eller de yttre planeterna?','Jämför hur stora de inre planeterna är med de yttre.'],
    'Jorden är en inre planet och mycket mindre än Jupiter och Neptunus. P är jorden, Q är Jupiter och R är Neptunus.', KLOT([['Q',142984],['P',12756],['R',49528]])),
  T('Varje planet följer samma väg runt solen, varv efter varv. Vad kallas vägen?', 'omloppsbana', ['en omloppsbana','omloppsbanan','bana','banan','omloppsbanor'],
    [['varv','Ett varv är en gång runt. Vad heter själva vägen?'],['cirkel','Vägen är nästan en cirkel. Men vad kallas den?']],
    ['Vad gör planeten längs vägen?','Ordet är sammansatt av ”omlopp” och ett ord för en väg som man kan springa på.'],
    'Vägen kallas omloppsbana. Varje planet har sin egen.', 'Leta i förklaringen efter ordet för planetens väg. Vilket är det?'),
  N('I en modell betyder 1 cm 10 miljoner km. Venus är ungefär 110 miljoner km från solen. Hur många centimeter blir det i modellen?', 11,
    [[1100,'Har du multiplicerat? Ska avståndet bli större eller mindre i modellen?'],[100,'Har du räknat 110 − 10? Hur många gånger får 10 plats i 110?']],
    ['Hur många gånger får 10 miljoner plats i 110 miljoner?','Varje centimeter tar hand om 10 miljoner km. Räkna 10, 20, 30 …'],
    '110 / 10 = 11. Venus ska ligga 11 cm från solen i modellen.'),
  V('Diagrammet visar hur breda de inre planeterna är. Vilka två är nästan lika stora?', 'Jorden och Venus',
    [['Mars och Merkurius','Skillnaden är 2. Finns det ett par med mindre skillnad?'],['Jorden och Mars','Den ena stapeln är nästan dubbelt så lång. Vilka två är nästan lika?']],
    ['Vilka två staplar slutar nästan på samma ställe?','Jämför staplarna två och två. Räkna ut skillnaden för varje par.'],
    'Venus är ungefär 12 och jorden 13 tusen km bred. Skillnaden är bara 1 tusen km.', STAPLAR('Planeternas bredd', 'tusen km', 15, 5, [['Merkurius',5],['Venus',12],['Jorden',13],['Mars',7]])),
  V('Mellan Mars och Jupiter ligger asteroidbältet. Vad finns där?', 'Stenar och klippblock',
    [['Ringar av is runt solen','Vilken planet är känd för sina ringar? Vad är en asteroid gjord av?'],['En nionde planet','Hur många planeter har solsystemet?']],
    ['Vad är en asteroid?','Asteroiderna går runt solen, precis som planeterna, men de är mycket mindre.'],
    'Asteroidbältet är fullt av stenar och klippblock som går runt solen. Det är ändå mycket långt mellan dem.'),
  N('Jorden går ett varv runt solen på ungefär 365 dagar. Mars behöver ungefär 687 dagar. Hur många dagar längre tar ett varv för Mars?', 322,
    [[1052,'Du har lagt ihop. Vilket räknesätt visar skillnaden?'],[687,'Det är hela varvet för Mars. Hur mycket är det mer än för jorden?']],
    ['Vilket räknesätt visar hur stor en skillnad är?','Räkna från 365 upp till 687, till exempel i två steg.'],
    '687 − 365 = 322. Mars är längre från solen och behöver 322 dagar mer.'),
];
const S2 = [
  V('Vilket mönster visar tabellen?', 'Längre bort från solen ger längre tid för ett varv',
    [['Längre bort från solen ger kortare tid för ett varv','Jämför Venus och Saturnus. Vem behöver längst tid?'],['En större planet behöver alltid längre tid för ett varv','Står det i tabellen hur stora planeterna är?']],
    ['Vad händer med tiden när du läser tabellen uppifrån och ner?','Jämför båda kolumnerna. Ökar de tillsammans, eller ökar den ena när den andra minskar?'],
    'Både avståndet och tiden ökar. Planeter långt från solen har en längre väg att gå, och de rör sig också långsammare.', TABELL('Fyra planeter', ['Planet','Avstånd','Ett varv'], [['Venus','0,7 AE','225 dagar'],['Mars','1,5 AE','687 dagar'],['Jupiter','5,2 AE','ungefär 12 år'],['Saturnus','9,6 AE','ungefär 29 år']])),
  V('Linjen visar de yttre planeternas avstånd till solen i rätt skala. Vilken bokstav är Saturnus?', 'B',
    [['A','A är den närmaste av de fyra. Vilken yttre planet kommer först?'],['C','Hur många AE från solen ligger C? Vilket nummer har Saturnus av de yttre planeterna?']],
    ['I vilken ordning kommer de yttre planeterna?','Hitta först den yttre planet som är närmast solen. Gå sedan utåt.'],
    'A är Jupiter, B Saturnus, C Uranus och D Neptunus. Saturnus ligger ungefär 10 AE från solen.', LINJE([['A',5.2],['B',9.6],['C',19.2],['D',30.1]])),
  N('I en modell är jorden en kula som är 2 cm bred. Jupiter är ungefär 11 gånger så bred som jorden. Hur många centimeter bred ska Jupiter vara i modellen?', 22,
    [[13,'Har du lagt ihop 11 och 2? Vad betyder ”gånger så bred”?'],[11,'Då skulle jorden vara 1 cm. Hur bred är den i modellen?']],
    ['Hur många jordkulor på rad behövs för att nå tvärs över Jupiter?','Kulorna är 2 cm var. Lägg dem i tanken bredvid varandra.'],
    '11 · 2 = 22. Jupiter ska vara 22 cm bred.'),
  V('Neptunus är mycket kall, ungefär 200 minusgrader. Vad är den viktigaste orsaken?', 'Solen är så långt borta',
    [['Neptunus är så stor','Jupiter är ännu större. Är den kallast? Vad värmer planeterna?'],['Solen lyser bara på inre planeter','Kan något stoppa solljuset på vägen ut? Hur starkt är ljuset när det kommer fram?']],
    ['Vad är det som värmer planeterna?','Tänk på en lägereld. Hur känns värmen när man går längre bort?'],
    'Neptunus ligger 30 gånger så långt från solen som jorden. Då är solljuset mycket svagt och värmer lite.'),
  V('Mars behöver nästan två jordår för ett varv runt solen. I kväll noterar en klass var i sin bana Mars är. Var är Mars om precis ett jordår?', 'Ungefär ett halvt varv bort',
    [['Tillbaka på samma plats','Vem är tillbaka efter ett jordår? Hur långt har Mars hunnit?'],['Nästan två varv bort','Tar det två år att gå ett varv, eller hinner Mars två varv på ett år?']],
    ['Hur stor del av sitt varv hinner Mars på ett år?','Rita en cirkel i tanken. Hela cirkeln tar nästan två år.'],
    'Hela varvet tar nästan två år. På ett år hinner Mars därför bara drygt halva varvet.'),
  O('Ordna planeterna efter storlek. Börja med den minsta.', ['Jorden','Jupiter','Mars','Neptunus'], 'CADB',
    ['Vilka två är inre planeter?','Jorden är störst av de inre planeterna. Vilken är störst av alla?'],
    'Mars (C) är mindre än jorden (A). Neptunus (D) är nästan 4 gånger så bred som jorden, och Jupiter (B) är störst.',
    'Är de inre eller de yttre planeterna störst? Börja med den gruppen som är minst.'),
  T('Rymden är full av himlakroppar. En del är stora klot av het gas som lyser själva. Vad kallas en sådan?', 'stjärna', ['en stjärna','stjärnor','stjärnan'],
    [['planet','Lyser en planet själv?'],['måne','En måne går runt en planet. Lyser den själv?'],['solen','Solen är en sådan. Men vad heter alla av samma sort?']],
    ['Vad är solen för något?','På natten syns många av dem som små prickar, för de är så långt borta.'],
    'Ett klot av het gas som lyser själv är en stjärna. Solen är den stjärna som ligger närmast oss.', 'Vilket ord används om solen och om de prickar som lyser själva på natten?'),
  V('Ett blad i en bok har tappat rubriken. Där står: ”Planeten är 51 000 km bred och består mest av is och gas. Den ligger 19 AE från solen.” Vilken slutsats stämmer?', 'Det är en yttre planet',
    [['Det är en inre planet','Hur långt från solen ligger de inre planeterna? Vad är de gjorda av?'],['Det är en stjärna','Vilken är den enda stjärnan i solsystemet? Kan den ligga 19 AE från sig själv?']],
    ['Vad skiljer inre och yttre planeter?','Jämför tre saker med jorden: bredden, avståndet och vad planeten består av.'],
    'Planeten är stor, ligger långt bort och består mest av is och gas. Allt det passar på en yttre planet. Det är Uranus.'),
  N('Solens ljus behöver ungefär 8 minuter för att nå jorden, som ligger 1 AE bort. Hur många minuter behöver ljuset ungefär för att gå 5 AE, nästan till Jupiter?', 40,
    [[13,'Har du lagt ihop 8 och 5? Hur lång tid tar varje AE?'],[8,'Är Jupiter lika nära som jorden?']],
    ['Hur lång tid tar varje AE?','Ljuset går lika fort hela vägen. Det behöver 8 minuter för varje AE.'],
    '5 · 8 = 40 minuter. När vi ser Jupiter ser vi alltså gammalt ljus.'),
];
const S3 = [
  V('En klass gör en modell där 1 cm betyder 100 miljoner km. En planet har hamnat fel. Vilken?', 'Saturnus',
    [['Jupiter','Dela 780 med 100. Stämmer det med tabellen?'],['Uranus','Dela 2 870 med 100. Stämmer det med tabellen?']],
    ['Hur räknar man om från verkligheten till modellen?','Pröva alla rader på samma sätt. Dela med 100.'],
    '1 430 / 100 = 14,3. Saturnus ska alltså ligga 14,3 cm från solen, inte 10,4.', TABELL('Avstånd från solen', ['Planet','Verkligheten','Modellen'], [['Jupiter','780 miljoner km','7,8 cm'],['Saturnus','1 430 miljoner km','10,4 cm'],['Uranus','2 870 miljoner km','28,7 cm']])),
  N('Neptunus ligger ungefär 4 500 miljoner km från solen. En klass vill få plats med hela avståndet på en linje som är 30 cm. Hur många miljoner km ska 1 cm betyda?', 150,
    [[4470,'Har du räknat 4 500 − 30? Hur mycket får varje centimeter ta hand om?'],[15,'Kontrollera: 30 · 15. Blir det 4 500?'],[1500,'Kontrollera: 30 · 1 500. Blir det 4 500?']],
    ['Hur ska 4 500 miljoner km fördelas på 30 cm?','Dela först med 10 och sedan med 3.'],
    '4 500 / 30 = 150. En centimeter ska betyda 150 miljoner km. Det är ungefär lika långt som från jorden till solen.'),
  V('Tänk dig en ny planet runt solen. Den behöver 5 jordår för ett varv. Var borde dess bana ligga?', 'Mellan Mars och Jupiter',
    [['Mellan jorden och Mars','Hur lång tid tar varvet för Mars? Är 5 år kortare eller längre?'],['Mellan Jupiter och Saturnus','Då skulle varvet ta mer än 12 år. Hur lång tid tar det här varvet?']],
    ['Vilket samband finns mellan avståndet och tiden för ett varv?','Leta efter två tider i tabellen som 5 år ligger emellan.'],
    'Ju längre bort, desto längre tid. 5 år ligger mellan 1,9 och 12 år. Banan borde alltså ligga mellan Mars och Jupiter.', TABELL('Tid för ett varv runt solen', ['Planet','Tid'], [['Jorden','1 år'],['Mars','1,9 år'],['Jupiter','ungefär 12 år'],['Saturnus','ungefär 29 år']])),
  N('Jupiter behöver ungefär 12 år för ett varv runt solen. Uranus behöver ungefär 84 år. Hur många varv hinner Jupiter medan Uranus går ett varv?', 7,
    [[72,'Det är skillnaden i år. Hur många 12-årsvarv får plats i 84 år?'],[96,'Har du lagt ihop? Vad frågas det efter: år eller varv?']],
    ['Vad gör Jupiter under de 84 åren?','Räkna 12, 24, 36 … tills du kommer till 84.'],
    '84 / 12 = 7. Jupiter hinner 7 varv medan Uranus går ett.'),
  V('Liam säger: ”Ju längre en planet är från solen, desto kallare är den.” Planeterna i tabellen står i ordning från solen. Vad visar siffrorna?', 'Det stämmer ofta, men Venus passar inte in',
    [['Det stämmer för alla planeterna i tabellen','Jämför de två översta raderna. Vad borde vara varmast enligt Liam?'],['Det stämmer aldrig, för Venus är varmast av alla','Titta på resten av tabellen. Vad händer efter Venus?']],
    ['Vilken planet borde vara varmast om Liam har rätt?','Gå neråt en rad i taget. Sjunker temperaturen varje gång?'],
    'Venus är varmare än Merkurius, fast den ligger längre bort. Venus har ett tjockt lager gas som håller kvar värmen. För de andra sjunker temperaturen utåt.', TABELL('Medeltemperatur', ['Planet','Ungefär'], [['Merkurius','167 grader'],['Venus','464 grader'],['Jorden','15 grader'],['Mars','−65 grader'],['Jupiter','−110 grader']])),
  V('Linjen visar de yttre planeterna i rätt skala: Jupiter (J), Saturnus (S), Uranus (U) och Neptunus (N). Var är det längst mellan två banor som ligger intill varandra?', 'Mellan Uranus och Neptunus',
    [['Mellan Saturnus och Uranus','Läs av båda avstånden på linjen. Är det här steget verkligen längst?'],['Mellan Jupiter och Saturnus','Är steget mellan J och S längre eller kortare än de andra?']],
    ['Hur många AE är det ungefär mellan varje par?','Räkna ut tre skillnader, till exempel S minus J. Läs av så noga du kan.'],
    'J–S är drygt 4 AE, S–U knappt 10 AE och U–N ungefär 11 AE. Mellan banorna för Uranus och Neptunus är det alltså längst.', LINJE([['J',5.2],['S',9.6],['U',19.2],['N',30.1]])),
  O('Fyra asteroider har olika avstånd till solen. 1 AE är ungefär 150 miljoner km. Ordna dem från närmast till längst bort.', ['300 miljoner km','1 AE','3 AE','100 miljoner km'], 'DBAC',
    ['Hur kan du göra så att alla avstånd har samma enhet?','Skriv om AE till miljoner km. Då går de att jämföra.'],
    'B är 150 miljoner km och C är 3 · 150 = 450 miljoner km. Ordningen blir 100 (D), 150 (B), 300 (A) och 450 (C).',
    'Har alla avstånden samma enhet när du jämför? Hur många miljoner km är 1 AE?'),
  V('Ibland är Mars nära jorden, och ibland är den mycket längre bort. Vilken modell förklarar det bäst?', 'Två elever går i olika takt runt en lampa',
    [['Två kulor i rätt storlek ligger på ett bord','Ändras avståndet mellan kulorna? Vad är det som ska förklaras?'],['Två snören visar banornas avstånd till solen','Snörena visar hur långt det är till solen. Men vad är det som rör sig?']],
    ['Vad måste röra sig för att avståndet ska ändras?','Jorden och Mars behöver olika lång tid för sina varv. Vilken modell visar det?'],
    'Planeterna går runt solen i olika takt. Ibland är de på samma sida om solen, ibland på var sin sida. Det syns bara i en modell som rör sig.'),
  N('Bilden visar jorden (J) och Mars (M) när de står på var sin sida om solen. Jorden är 1 AE från solen och Mars är 1,5 AE från solen. Hur många AE är det mellan planeterna?', 2.5,
    [[0.5,'Så långt är det när de står på samma sida. Var står de nu?'],[1.5,'Det är från solen till Mars. Hur långt är det från solen till jorden?']],
    ['Vad passerar man på vägen från jorden till Mars i bilden?','Dela upp vägen i två bitar: fram till solen och vidare från solen.'],
    '1 + 1,5 = 2,5 AE. När planeterna är på samma sida om solen är det bara ungefär 0,5 AE mellan dem.', BANOR([[56,180,'J'],[84,0,'M']], 'Banorna i skala, kloten förenklade', 'Solen i mitten. Jorden, J, är till vänster om solen. Mars, M, är till höger om solen i en större bana. De står på var sin sida om solen.')),
];

/* ---------- Del 3: Vad är väder? ---------- */
/* Högt tryck till vänster och lågt till höger */
const TRYCK = () => SVG(130, 'En plats med högt lufttryck, märkt H, till vänster. En plats med lågt lufttryck, märkt L, till höger. Mellan dem finns ett frågetecken. Förenklad bild.',
  `<circle cx="60" cy="54" r="34" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="240" cy="54" r="34" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="63" text-anchor="middle" style="font-size:26px;font-weight:700">H</text><text x="240" y="63" text-anchor="middle" style="font-size:26px;font-weight:700">L</text><text x="150" y="63" text-anchor="middle" style="font-size:26px">?</text><text x="60" y="106" text-anchor="middle">högt tryck</text><text x="240" y="106" text-anchor="middle">lågt tryck</text><text x="150" y="126" text-anchor="middle">Förenklad bild</text>`);
const VA1 = [
  V('Tabellen visar vädret på tre orter en dag i mars. Var är det troligast att nederbörden faller som snö?', 'I Luleå',
    [['I Kalmar','Hur många grader är det i Kalmar? Vad händer med snö då?'],['I Örebro','Finns det någon nederbörd i Örebro den här dagen?']],
    ['Vilka orter har nederbörd?','Jämför temperaturen på de orter där det faller något.'],
    'I Luleå är det nederbörd och 6 minusgrader, så den faller som snö. I Kalmar är det för varmt, och i Örebro är det uppehåll.', TABELL('Vädret klockan 14', ['Ort','Temperatur','Nederbörd'], [['Luleå','−6 grader','ja'],['Örebro','−2 grader','nej'],['Kalmar','7 grader','ja']])),
  V('En varmluftsballong fylls med varm luft. Sedan lyfter den från marken. Varför?', 'Varm luft stiger',
    [['Kall luft stiger','Vilken luft finns i ballongen? Åt vilket håll går kall luft?'],['Vinden trycker upp ballongen','Ballonger lyfter helst när det är nästan vindstilla. Vad är speciellt med luften inuti?']],
    ['Vad är det för skillnad på luften inuti och utanför?','Tänk på vilken luft som väger minst, om man jämför lika stora mängder.'],
    'En liter av den varma luften i ballongen väger mindre än en liter av den kalla luften utanför. Därför stiger ballongen.'),
  V('Björkarna på skolgården svajar en blåsig dag. Vad är orsak och vad är verkan?', 'Luft rör sig, och då svajar grenarna',
    [['Grenarna svajar, och då blir det vind','Kan det blåsa på en plats utan träd, till exempel ute på havet?'],['Löven blir kalla, och då svajar grenarna','Svajar grenarna varje gång det är kallt? Vad knuffar på dem?']],
    ['Vad finns runt grenarna och kan knuffa på dem?','Tänk dig ett öppet hav utan träd. Kan det blåsa där?'],
    'Luften knuffar på grenarna, så att de svajar. Det blåser även där det inte finns några träd.'),
  T('En segelbåt får fart när luft trycker mot seglet. Vad kallas luft som rör sig?', 'vind', ['vinden','en vind','blåst','vindar'],
    [['storm','Storm är när det blåser mycket hårt. Vad är det gemensamma ordet?'],['lufttryck','Lufttrycket kan få luften att röra sig. Vad heter det när den rör sig?']],
    ['Vad känner man mot kinden ute på en öppen plats?','Samma sak får grenar att svaja och drakar att flyga.'],
    'Luft som rör sig kallas vind.', 'Vad väntar en seglare på när båten ligger still?'),
  O('En varm sommardag bildas ett moln. Ordna det som händer.', ['Luften stiger och blir kallare.','Solen värmer marken.','Vattenångan i luften kondenserar till ett moln.','Luften närmast marken blir varm.'], 'BDAC',
    ['Vad värmer luften nära marken?','Ångan måste kylas innan den kan bli droppar. När kyls den?'],
    'Solen värmer marken (B). Marken värmer luften (D). Luften stiger och kyls (A). Då blir ångan små droppar (C).',
    'Vad måste bli varmt först, och var blir luften kall?'),
  V('Bilden visar två platser med olika lufttryck. Åt vilket håll vill luften strömma?', 'Från H mot L',
    [['Från L mot H','Var trycker luften hårdast? Åt vilket håll borde den knuffas?'],['Ingen luft strömmar','Är trycket lika stort på båda platserna?']],
    ['Var trycker luften hårdast?','Tänk på en uppblåst ballong. Åt vilket håll går luften när man öppnar den?'],
    'Luften strömmar från högt tryck mot lågt tryck. Det är så vindar uppstår.', TRYCK()),
  N('Diagrammet visar hur mycket det regnade på fyra dagar. Hur många millimeter regnade det sammanlagt?', 22,
    [[12,'12 är bara den regnigaste dagen. Vad händer om du tar med alla?'],[4,'Räknade du dagarna, eller bara måndagen? Vad visar staplarna tillsammans?']],
    ['Vilket räknesätt behövs när det står ”sammanlagt”?','Läs av varje stapel. En dag har ingen stapel. Hur mycket regnade det då?'],
    '4 + 0 + 12 + 6 = 22 millimeter.', STAPLAR('Regn på fyra dagar', 'millimeter', 12, 2, [['måndag',4],['tisdag',0],['onsdag',12],['torsdag',6]])),
  V('En sporthall värms upp. Hallen är hög, och ingen fläkt blandar luften. Var är luften varmast?', 'Uppe vid taket',
    [['Nere vid golvet','Åt vilket håll rör sig varm luft?'],['Lika varmt överallt','Vad händer med varm luft när ingen fläkt blandar den?']],
    ['Vad gör varm luft när den omges av kallare luft?','Tänk på vart luften i en varmluftsballong vill.'],
    'Varm luft stiger och samlas uppe vid taket. Kallare luft stannar längst ner.'),
  V('Ett moln har funnits på himlen hela dagen. Nu börjar det regna ur det. Vad har hänt?', 'Dropparna har blivit större',
    [['Molnet är fullt av vattenånga','Är det ånga som faller när det regnar? Vad består molnet av?'],['Molnet krockade med ett annat','Kan det regna från ett ensamt moln? Vad måste hända med dropparna?']],
    ['Vad består molnet av, och varför har det hållit sig uppe hela dagen?','Jämför dimma med regn. Vad är olika?'],
    'Molnets droppar är först så små att de håller sig uppe. När de har vuxit väger de mer och faller som regn.'),
];
const VA2 = [
  V('Det är vinter. Någon öppnar ytterdörren till en varm hall. Kylan känns först vid fötterna. Varför?', 'Kall luft sjunker och rinner in längs golvet',
    [['Kall luft stiger upp från golvet mot taket','Vart går varm luft? Vart tar då den kalla vägen?'],['Golvet drar till sig all kyla i hallen','Var kommer den kalla luften ifrån, och hur rör den sig?']],
    ['Vilken luft väger mest, om man jämför lika stora mängder?','Den varma luften inne tar platsen uppe vid taket. Vilken plats är då kvar?'],
    'En liter kall luft väger mer än en liter varm luft. Därför strömmar den in lågt, medan varm luft går ut högre upp.'),
  V('En klass har mätt temperaturen på marken en solig dag i juni. Ingen vind blåser. Var stiger luften troligen mest?', 'Över asfalten',
    [['Över gräset','Finns det en varmare yta i tabellen?'],['Över dammen','Vattnet är kallast. Vilken luft stiger: varm eller kall?']],
    ['Vad värmer luften närmast marken?','Den varmaste ytan värmer luften ovanför sig mest. Vad gör varm luft?'],
    'Asfalten är varmast och värmer luften mest. Varm luft stiger, och svalare luft strömmar till från sidorna.', TABELL('Mätt klockan 14', ['Yta','Temperatur'], [['Asfalt','45 grader'],['Gräs','28 grader'],['Damm med vatten','19 grader']])),
  V('Lufttryck mäts i hektopascal (hPa). Två orter ligger 300 km från varandra. Vilken dag blåser det troligen mest mellan orterna?', 'Onsdag',
    [['Måndag','Hur stor är skillnaden i tryck på måndagen?'],['Tisdag','Trycket är högt på båda orterna. Men hur stor är skillnaden?']],
    ['Vad är det som får luft att strömma?','Räkna ut skillnaden mellan orterna för varje dag.'],
    'Skillnaden är 2 hPa på måndagen, 1 på tisdagen och 20 på onsdagen. Ju större skillnad, desto mer blåser det.', TABELL('Lufttryck i hPa', ['Dag','Ort 1','Ort 2'], [['Måndag','1 010','1 008'],['Tisdag','1 031','1 030'],['Onsdag','1 005','985']])),
  V('Två dagar är lika varma. Ändå torkar tvätten på linan fortare den blåsiga dagen. Varför?', 'Vinden för bort fuktig luft',
    [['Vinden gör vattnet varmare','Dagarna är lika varma. Vad gör vinden med luften runt tvätten?'],['Vinden suger in vatten i tyget','Då skulle tvätten bli blötare. Vart ska vattnet?']],
    ['Vad händer med vattnet i tyget när tvätten torkar?','Luften närmast tvätten blir full av vattenånga. Vad händer med den luften när det blåser?'],
    'Vattnet avdunstar till luften runt tvätten. När vinden byter ut den fuktiga luften mot torrare kan mer vatten avdunsta.'),
  O('En solig dag uppstår en svag vind mellan en skog och en åker. Ordna orsak och verkan.', ['Den varma luften över åkern stiger.','Luft från skogen strömmar in över åkern.','Någon som står på åkern känner vind.','Solen värmer åkern mer än skogen.'], 'DABC',
    ['Vad sätter i gång allt?','När luft stiger blir det mindre luft kvar vid marken. Vad händer då?'],
    'Solen värmer åkern (D). Luften över åkern stiger (A). Luft från skogen strömmar till (B), och det känns som vind (C).',
    'Vad måste hända innan luft kan strömma till från sidan?'),
  N('Vid marken är luften 18 grader. Ingen vattenånga kondenserar än. När sådan luft stiger blir den ungefär 1 grad kallare för varje 100 meter. Hur många grader är luften när den har stigit 600 meter?', 12,
    [[24,'Blir luften varmare eller kallare när den stiger?'],[6,'Så många grader kallare blir luften. Hur varm är den då?'],[17,'1 grad gäller 100 meter. Hur många hundra meter är 600?']],
    ['Hur många gånger får 100 meter plats i 600 meter?','Räkna först ut hur mycket temperaturen sjunker.'],
    '600 / 100 = 6, så luften blir 6 grader kallare. 18 − 6 = 12 grader.'),
  V('Diagrammet visar en solig dag. Solen stod som högst ungefär klockan 13. Varför är det ändå varmast klockan 16?', 'Marken fortsätter att värma luften',
    [['Solen är närmast oss klockan 16','Ändras avståndet till solen under en dag så att det märks? Vad värmer luften?'],['Luften värms bara på kvällen','Vad visar staplarna mellan klockan 7 och 13?']],
    ['Vad värmer luften: solen direkt eller marken?','Tänk på en sten i solen. När är den varmast: genast eller efter en stund?'],
    'Solen värmer marken, och marken värmer luften. Det tar tid. Därför är det ofta varmast några timmar efter att solen stod som högst.', STAPLAR('Temperatur i juni', 'grader', 25, 5, [['klockan 7',12],['klockan 10',17],['klockan 13',21],['klockan 16',23],['klockan 19',20]])),
  T('SMHI räknar ut hur vädret troligen blir i morgon och berättar det. Vad kallas en sådan förutsägelse?', 'prognos', ['en prognos','väderprognos','en väderprognos','prognosen','prognoser','väderprognosen','väderleksprognos'],
    [['väderrapport','En väderrapport kan också berätta hur vädret är nu. Vad heter en förutsägelse?'],['gissning','SMHI använder många mätningar. Vad kallas det då?']],
    ['Gäller den hur vädret var eller hur det kommer att bli?','Ordet börjar på p och används också om ekonomi och val.'],
    'En förutsägelse om vädret kallas prognos. Den bygger på mätningar och beräkningar.', 'Vilket ord i förklaringen betyder förutsägelse?'),
  V('Amira och en vuxen är i en stor park när det börjar åska. Vad är tryggast?', 'Att gå in i ett hus',
    [['Att stå under ett högt träd','Vad slår blixten ofta ner i?'],['Att stå kvar på gräsplanen','Vad är högst på en öppen gräsplan?']],
    ['Vilka platser träffas ofta av blixten?','Tänk på vad som sticker upp, både i parken och på en öppen plan.'],
    'Inomhus är tryggast. En bil med tak är också bra, om dörrar och fönster är stängda. Undvik höga träd, öppna platser och vatten.'),
];
const VA3 = [
  V('En väderapp skrev: ”70 procents risk för regn i dag.” Dagen blev torr. Var prognosen fel?', 'Nej, det kunde också bli torrt',
    [['Ja, det skulle ha regnat','Betyder 70 procent att regnet är säkert?'],['Ja, det skulle regna större delen av dagen','Säger 70 procent hur länge det regnar, eller hur troligt regnet är?']],
    ['Hur många procent är helt säkert?','Tänk dig tio dagar med samma prognos. Regnar det alla tio?'],
    '70 procents risk betyder ungefär att det regnar 7 av 10 sådana dagar. 3 av 10 blir torra. En enda dag visar inte om prognosen var dålig.'),
  V('Tre platser har olika luft. Var är det troligast att det bildas moln?', 'Plats A',
    [['Plats B','Vad behöver finnas i luften för att det ska bli droppar?'],['Plats C','Vad händer med temperaturen när luft sjunker? Kyls ångan då?']],
    ['Vilka två saker behövs för att ett moln ska bildas?','Det måste finnas ånga, och den måste kylas. Var händer båda?'],
    'På plats A finns mycket vattenånga, och luften kyls när den stiger. På B finns nästan ingen ånga. På C sjunker luften och blir varmare.', TABELL('Luften på tre platser', ['Plats','Vattenånga','Luften'], [['A','mycket','stiger'],['B','nästan ingen','stiger'],['C','mycket','sjunker']])),
  V('Det faller snö ur ett moln. Tabellen visar temperaturen på vägen ner. Vad kommer fram till marken?', 'Regn',
    [['Snö','Hur varmt är det de sista 1 000 metrarna? Vad händer med snöflingorna?'],['Hagel','Hagel är isklumpar som växer i molnet. Vad blir en snöflinga på väg genom varm luft?']],
    ['Vid vilken temperatur smälter snö?','Följ en snöflinga neråt i tabellen. Var blir det varmare än 0 grader?'],
    'Från 1 000 meter och neråt är det varmare än 0 grader. Snön smälter och blir regn. Så börjar mycket av regnet i Sverige.', TABELL('Temperaturen på vägen ner', ['Höjd','Temperatur'], [['2 000 meter','−5 grader'],['1 000 meter','2 grader'],['500 meter','5 grader'],['vid marken','9 grader']])),
  N('Luften vid marken är 20 grader. När den stiger blir den ungefär 1 grad kallare för varje 100 meter, så länge inget moln har bildats. Vid 8 grader börjar vattenångan i den kondensera. På hur många meters höjd börjar molnet?', 1200,
    [[12,'12 är hur många grader luften måste kylas. Hur många meter är det?'],[800,'8 grader är temperaturen där uppe. Hur många grader har luften kylts?'],[2000,'Då skulle luften vara 0 grader. När börjar ångan kondensera?']],
    ['Hur många grader måste luften kylas?','Varje grad motsvarar 100 meter uppåt.'],
    '20 − 8 = 12 grader. 12 · 100 = 1 200 meter. Där börjar molnets undersida.'),
  V('Noah säger: ”Det blåser alltid mest när det är kallt.” Tabellen visar fyra dagar. Vad är rimligast att säga?', 'Temperaturen ensam avgör inte vinden',
    [['Noah har rätt, för den kallaste dagen blåste det','Jämför den kallaste dagen med de andra. Blåste det mest då?'],['Det är tvärtom, för varma dagar blåser det mest','Titta på dagen med 14 grader. Passar den in?']],
    ['Hur ser vinden ut när du går från kallast till varmast?','Leta efter en dag som inte passar med det Noah säger. Leta sedan efter en som inte passar med motsatsen.'],
    'Vinden följer inte temperaturen. Det är skillnader i lufttryck som avgör hur mycket det blåser.', TABELL('Fyra dagar i samma stad', ['Temperatur','Vind (meter per sekund)'], [['−10 grader','2'],['−2 grader','9'],['6 grader','10'],['14 grader','3']])),
  O('Fyra par av orter ligger lika långt ifrån varandra. Lufttrycket står i hPa. Var blåser det troligen mest? Ordna från mest till minst.', ['1 020 och 1 012','1 015 och 1 014','1 008 och 988','1 002 och 987'], 'CDAB',
    ['Vad jämför du: hur högt trycket är eller hur olika det är?','Räkna ut skillnaden i varje par.'],
    'Skillnaderna är A 8, B 1, C 20 och D 15. Störst skillnad ger mest vind: C, D, A, B.',
    'Har du ordnat efter hur högt trycket är? Vad är det som får luften att strömma?'),
  V('Två nätter i samma by var lika varma på kvällen. Vad är den bästa förklaringen till skillnaden på morgonen?', 'Molnen höll kvar en del av markens värme',
    [['Molnen tog emot solens värme under natten','Var är solen på natten? Varifrån kommer värmen då?'],['Den klara natten hade solen värmt marken mindre','Hur varmt var det på kvällen de två dagarna? När skilde det sig?']],
    ['Vart tar markens värme vägen under natten?','Följ värmens väg från marken och uppåt. Vad möter den en molnig natt?'],
    'På natten strålar marken ut värme. En klar natt försvinner mycket av den ut i rymden. Moln skickar tillbaka en del, så det blir mildare.', TABELL('Temperatur i byn', ['Natt','Kväll','Morgon'], [['Klar himmel','8 grader','−1 grad'],['Många moln','8 grader','5 grader']])),
  V('En klass vill visa vind med en modell. En bordsfläkt blåser på en liten pappersflagga. Vad kan modellen inte visa?', 'Varför luften ute börjar röra sig',
    [['Att vind är luft som rör sig','Vad är det som kommer ur fläkten?'],['Att starkare vind gör att flaggan rör sig mer','Vad skulle hända med flaggan om fläkten gick snabbare?']],
    ['Vad sätter i gång luften i modellen, och vad gör det ute?','Pröva varje svar. Kan man se det med en fläkt och en flagga?'],
    'I modellen är det en motor som får luften att röra sig. Ute är det solens värme och skillnader i lufttryck. Det syns inte i modellen.'),
  N('1 millimeter regn ger 1 liter vatten på varje kvadratmeter. Ett platt tak är 50 kvadratmeter. Det regnar 6 millimeter, och allt vatten rinner ner i en tunna som rymmer 200 liter. Hur många liter får inte plats?', 100,
    [[300,'Så mycket regnar det på taket. Hur mycket får plats i tunnan?'],[150,'50 kvadratmeter får 1 liter var för varje millimeter. Hur mycket blir det efter 6 millimeter?'],[200,'Så mycket får plats. Hur mycket regnade det på hela taket?']],
    ['Hur mycket vatten kommer det på hela taket?','Räkna ut allt regn på taket först. Jämför sedan med tunnan.'],
    '50 · 6 = 300 liter på taket. 300 − 200 = 100 liter får inte plats.'),
];

/* ---------- Var kommer energin ifrån? (fysik-ak6-energikallor) ---------- */
const EK1 = [
  V('Vilken av de här är en energikälla?', 'Solen på himlen',
    [['Ett vägguttag','Var har elen i uttaget gjorts någonstans?'],['En skrivbordslampa som är tänd','Ger lampan energi från början, eller får den energi från något?']],
    ['Var börjar energin?','Leta efter det som inte behöver få energi från en sladd.'],
    'Solen är en energikälla. Uttaget och lampan får energi från något annat.'),
  V('Familjen Berg eldar ved i sin kamin. Vilken sorts bränsle är ved?', 'Biobränsle',
    [['Kärnbränsle','Kommer ved från en metall eller från en växt?'],['Inget bränsle','Vad händer med veden i kaminen?']],
    ['Vad är ved gjord av?','Ordet börjar på bio, som betyder liv.'],
    'Ved kommer från träd. Bränsle från växter kallas biobränsle.'),
  T('Vinden tar inte slut, hur mycket vi än använder den. Vad kallas energikällor som fylls på hela tiden eller växer upp igen?', 'förnybara', ['förnybar','förnybar energi','förnybara energikällor','fornybara'],
    [['återvinning','Då gör man nya saker av gamla. Vilket ord handlar om energi som inte tar slut?'],['ny','Du är nära. Vilket ord betyder att något kan bli nytt igen?']],
    ['Vilket ord i ordlistan betyder att något inte tar slut?','Ordet börjar på för och har ”ny” i mitten.'],
    'De kallas förnybara. Sol, vind, vatten och biobränsle hör dit.', 'Titta i ordlistan. Vad kallas energi som inte tar slut?'),
  V('En bil körs på bensin. Vad är bensinen gjord av?', 'Olja',
    [['Vatten','Kan vatten brinna i en motor?'],['Sand','Kan sand brinna? Vad pumpas upp ur marken och blir bensin?']],
    ['Vad pumpas upp ur marken och ur havets botten?','Det är svart, trögt och flytande.'],
    'Bensin görs av olja. Oljan tar slut, för det tar miljontals år innan ny bildas.'),
  O('Hur blir det bensin i tanken? Ordna det som händer.', ['Människor borrar och pumpar upp oljan.','Mycket små växter och djur dör och sjunker till havets botten.','Oljan görs om till bensin.','Under miljontals år blir resterna till olja.'], 'BDAC',
    ['Vad hände för allra längst sedan?','Kan människor pumpa upp oljan innan den har bildats?'],
    'Först sjönk växter och djur till botten (B). Resterna blev olja (D). Sedan pumpas den upp (A) och blir bensin (C).', 'Vad måste finnas innan det kan bli olja? Vad görs allra sist?'),
  V('Kol brinner i ett kraftverk. Vilken gas bildas då, som gör klimatet varmare?', 'Koldioxid',
    [['Syre','Syre behövs för att elden ska brinna. Vad blir det sedan?'],['Helium','Den gasen finns i ballonger. Vad bildas när något med kol i brinner?']],
    ['Vilken gas andas du ut?','Gasens namn börjar på samma tre bokstäver som bränslet.'],
    'När kol brinner bildas koldioxid. Mer koldioxid i luften gör klimatet varmare.'),
  N('En by får 100 delar el. 35 delar kommer från vind och 40 delar från vatten. Resten kommer från solceller. Hur många delar är det?', 25, [[75,'Så mycket är vind och vatten tillsammans. Hur mycket saknas till 100?'],[60,'Du har räknat 100 − 40. Vilken källa glömde du?']],
    ['Hur mycket är vind och vatten tillsammans?','Lägg ihop 35 och 40. Hur långt är det sedan till 100?'],
    '35 + 40 = 75. 100 − 75 = 25 delar från solceller.'),
  V('En lax ska simma uppför en älv för att lägga sin rom. Vad kan stoppa den?', 'En damm vid ett kraftverk',
    [['En solcell på ett tak','Finns taket i laxens väg?'],['Ett vindkraftverk som står på ett berg','Var är laxen, och var är berget?']],
    ['Vad kan byggas tvärs över en älv?','Tänk på hur vattenkraft fungerar.'],
    'Dammen spärrar älven. På några platser bygger man en särskild väg förbi, så att fiskarna kommer fram.'),
  V('När ger solceller ingen el?', 'När det är mörkt',
    [['När det blåser','Vad behöver en solcell för att fungera?'],['När det är kallt men soligt','Behöver solcellen värme eller ljus?']],
    ['Vad behöver en solcell?','Tänk på ordets första tre bokstäver.'],
    'Solceller gör el av ljus. På natten finns inget solljus, så då blir det ingen el.')
];

const EK2 = [
  V('Ali säger: ”Vår elbil behöver ingen energikälla. Vi laddar den ju i väggen.” Vad har Ali missat?', 'Elen har gjorts i ett kraftverk',
    [['En elbil använder ingen energi','Vad händer om man aldrig laddar bilen?'],['Elen finns i väggen redan när huset byggs','Vad händer i uttaget vid ett strömavbrott?']],
    ['Vad finns i andra änden av elledningen?','Följ elen baklänges från väggen till kraftverket.'],
    'El är ingen energikälla. Den görs i kraftverk av till exempel vatten, vind eller kol.'),
  V('Både ved och kol kommer från växter. Varför säger man att kol tar slut men inte ved?', 'Nya träd växer upp på några årtionden',
    [['Kol kan inte brinna','Vad används kol till i ett kraftverk?'],['Ved ger ingen koldioxid när den brinner i en kamin eller panna','Vad bildas när ved brinner?']],
    ['Hur lång tid tar det att få nytt av varje sort?','Ett träd kan bli stort under en människas liv. Hur lång tid tar det för kol?'],
    'Nya träd kan växa upp på några årtionden. Kol behöver miljontals år.'),
  V('Vad är en nackdel med kärnkraft?', 'Avfallet är farligt mycket länge',
    [['Den fungerar bara när det blåser','Vad är det som ger energin i ett kärnkraftverk?'],['Den släpper ut mer koldioxid än alla andra kraftverk','Brinner det kol eller olja i ett kärnkraftverk?']],
    ['Vad blir kvar när bränslet är använt?','Det måste förvaras säkert i ungefär 100 000 år.'],
    'Det använda bränslet är farligt i ungefär 100 000 år och måste förvaras säkert. En fördel är att kärnkraft ger lite koldioxid.'),
  V('Det är natt och helt vindstilla. Vilken energikälla kan ändå ge el?', 'Vatten bakom en damm',
    [['Vind','Vad händer med vindkraftverket när det är vindstilla?'],['Solljus','Vad saknas på natten?']],
    ['Vilken källa kan man spara och släppa på när man vill?','Vattnet finns kvar i sjön tills någon öppnar luckan.'],
    'Vattnet bakom dammen går att spara. När luckan öppnas blir det el, även på natten.'),
  N('En dusch på 10 minuter behöver ungefär 4 kilowattimmar energi till varmvattnet. Hur många kilowattimmar behövs om man duschar i 5 minuter?', 2, [[8,'Då har du räknat för en dubbelt så lång dusch. Är 5 minuter mer eller mindre än 10?'],[9,'Du har lagt ihop talen. Hur stor del av 10 minuter är 5 minuter?']],
    ['Är 5 minuter längre eller kortare tid än 10?','5 är hälften av 10. Vad blir då hälften av energin?'],
    '5 minuter är hälften av 10 minuter. 4 / 2 = 2 kilowattimmar.'),
  T('I kärnkraftverk används en metall som bryts i gruvor. Vad heter metallen?', 'uran', ['uranet','urán'],
    [['järn','Järn finns i spikar. Vilken metall används som bränsle?'],['plutonium','Det ämnet kan bildas i verket. Vad heter metallen som bryts i gruvor?']],
    ['Vilken metall i ordlistan hör ihop med kärnkraft?','Namnet liknar planeten Uranus.'],
    'Metallen heter uran. Den tar slut, precis som kol och olja.', 'Titta i ordlistan. Vilken metall är bränsle i kärnkraftverk?'),
  V('Diagrammet visar elen i en påhittad stad. All el är 100 delar. Hur många delar kommer från en källa som tar slut?', '10 delar',
    [['25 delar','Du har räknat med biobränslet. Kan träd växa upp igen?'],['90 delar','Det är de källor som inte tar slut. Vilken är kvar?']],
    ['Vilken av de fyra källorna bildades under miljontals år?','Vatten, vind och bio fylls på eller växer upp igen.'],
    'Bara kol tar slut. Stapeln för kol visar 10 delar.', STAPLAR('Elen i staden', 'delar', 50, 10, [['Vatten',45],['Vind',30],['Biobränsle',15],['Kol',10]])),
  O('Ordna händelserna så att de blir en kedja av orsaker.', ['Klimatet blir varmare.','Ett kraftverk eldar kol.','Mer koldioxid samlas i luften.','Glaciärer i bergen smälter.'], 'BCAD',
    ['Vad startar kedjan?','Vad måste hända i luften innan klimatet ändras?'],
    'Kolet eldas (B). Koldioxiden i luften ökar (C). Klimatet blir varmare (A), och glaciärer smälter (D).', 'Börja med det som människor gör. Vad är det sista som händer?'),
  V('En skola i Sverige vill ha solceller som ger så mycket el som möjligt. Var ska de sitta?', 'På ett tak mot söder',
    [['Under höga träd','Hur mycket solljus kommer fram under träden?'],['På en vägg mot norr där det alltid är skugga','Var på himlen är solen mitt på dagen i Sverige?']],
    ['Var kommer det mest solljus?','I Sverige står solen i söder mitt på dagen.'],
    'Solen står i söder mitt på dagen. Ett tak utan skugga åt det hållet får mycket ljus.')
];

const EK3 = [
  V('Någon skriver på nätet: ”Vindkraftverk dödar alla fåglar.” Vilket svar är mest rättvist?', '”De kan skada en del fåglar.”',
    [['”De skadar aldrig fåglar.”','Vad kan hända om en fågel flyger in i ett blad?'],['”Fåglar är inte viktiga, så det spelar ingen roll alls.”','Handlar det svaret om vad som är sant?']],
    ['Vad är fel med ordet ”alla”?','Leta efter ett svar som varken överdriver eller döljer något.'],
    'Fåglar kan skadas, men långt ifrån alla. Man kan minska risken genom att välja plats med omsorg.'),
  V('Tabellen beskriver en påhittad dal. Vilken energikälla passar bäst där?', 'Vattenkraft',
    [['Vindkraft','Läs raden om vind. Räcker det?'],['Solceller','Hur mycket sol når ner i dalen?']],
    ['Vad finns det mycket av i dalen?','Gå igenom raderna. Vilken källa får ett bra villkor?'],
    'Dalen har en stor älv men lite vind och sol. Vattenkraft passar bäst, men man måste tänka på fiskarna.', TABELL('Dalen Djupvik', ['Fråga','Svar'], [['Vind','nästan aldrig'],['Sol','bergen skuggar'],['Vatten','stor älv med fall'],['Fisk','öring som vandrar']])),
  N('I en skog huggs 900 träd varje år till biobränsle. Varje år planteras 750 nya. Hur många färre träd finns det efter 4 år?', 600, [[150,'Det är skillnaden för ett år. Hur många år gäller frågan?'],[3600,'Så många huggs på fyra år. Vad händer med de nya träden?']],
    ['Hur många träd försvinner varje år, om du räknar med de nya?','Räkna först 900 − 750. Tänk sedan på alla fyra åren.'],
    '900 − 750 = 150 färre per år. 150 · 4 = 600. Biobränsle kan alltså ta slut om man hugger för mycket.'),
  V('Elis säger: ”El är alltid rent. Det kommer ju ingen rök ur uttaget.” Vad är den bästa kritiken?', 'Röken kan finnas vid kraftverket',
    [['Uttag kan också ryka','Är det uttaget som är problemet, eller hur elen görs?'],['El är alltid smutsigt, hur man än gör den','Ger ett vindkraftverk rök när det snurrar?']],
    ['Var görs elen?','Jämför el från vind med el från kol.'],
    'Det beror på hur elen görs. El från kol ger rök och koldioxid vid kraftverket, även om det inte syns hemma.'),
  V('Du ska ta reda på hur vindkraftverk påverkar fladdermöss. Vilken källa är bäst?', 'En rapport från forskare',
    [['En film med dramatisk musik','Hur kan du kontrollera det som sägs i filmen?'],['En annons från ett företag som säljer vindkraftverk','Vad vill företaget att du ska tycka?']],
    ['Vem har undersökt saken och vill inte sälja något?','Bra källor visar hur man har räknat och mätt.'],
    'Forskare har räknat och mätt, och andra kan kontrollera det. Annonsen vill sälja, och filmen vill skapa känslor.'),
  V('En kommun vill påverka miljön så lite som möjligt. Vilket förslag är bäst?', 'Att använda mindre energi',
    [['Att byta vind mot kol','Vilken av dem ger mest koldioxid?'],['Att bygga så många kraftverk som möjligt av alla sorter','Påverkar kraftverk miljön när de byggs?']],
    ['Finns det någon energikälla som inte påverkar alls?','Vilken energi behöver man aldrig göra?'],
    'Alla energikällor påverkar miljön. Den energi som inte används behöver aldrig göras.'),
  T('Kol, olja och naturgas har bildats av växter och djur som dog för miljontals år sedan. Vad kallas de med ett gemensamt ord? … bränslen', 'fossila', ['fossil','fossila bränslen','fossilt'],
    [['gamla','Ja, de är gamla. Vilket ord används också om rester av djur i sten?'],['farliga','Leta efter ett ord som handlar om hur de har bildats. Vilket?']],
    ['Vad kallas ett avtryck av ett djur i en sten?','Ordet börjar på fos.'],
    'De kallas fossila bränslen. De tar slut, för nya hinner inte bildas.', 'Titta i ordlistan. Vilket ord hör ihop med kol, olja och naturgas?'),
  O('Ordna efter hur snabbt det kommer nytt. Börja med det snabbaste.', ['Olja.','Vind.','Ved från en gran.'], 'BCA',
    ['Vilken kan komma tillbaka redan i dag?','En gran behöver flera årtionden. Vilken tar ännu längre tid?'],
    'Vind kommer hela tiden (B). En gran växer upp på flera årtionden (C). Olja tar miljontals år (A).', 'Tänk på tiden: timmar, årtionden eller miljontals år. Vad hör till vad?'),
  V('Vad har vind, ved och vattenkraft gemensamt?', 'Solen ligger bakom alla tre',
    [['Alla tre behöver en damm','Var finns dammen när man eldar ved?'],['Alla tre släpper ut koldioxid hela tiden när de används','Vad släpper ett vindkraftverk ut när det snurrar?']],
    ['Vad får vinden att blåsa och träden att växa?','Tänk på vad som får vatten att avdunsta och bli regn.'],
    'Solen värmer luften så att det blåser. Den får träd att växa och vatten att avdunsta och bli regn i älvarna.')
];

omrade({
  arskurs:'6', amne:'fysik', omrade:'fysiken-i-naturen-och-samhallet', namn:'Fysiken i naturen och samhället',
  vadKanDu:[
    { del:'fysik-ak6-energi-omvandlas', spar:1, uppgift:E1[3] },
    { del:'fysik-ak6-energikallor', spar:1, uppgift:EK1[0] },
    { del:'fysik-ak6-solsystemet', spar:1, uppgift:S1[1] },
    { del:'fysik-ak6-energi-omvandlas', spar:2, uppgift:E2[2] },
    { del:'fysik-ak6-solsystemet', spar:2, uppgift:S2[2] },
    { del:'fysik-ak6-vader', spar:2, uppgift:VA2[2] },
    { del:'fysik-ak6-energikallor', spar:3, uppgift:EK3[3] },
    { del:'fysik-ak6-solsystemet', spar:3, uppgift:S3[2] }
  ],
  delar:{
    'fysik-ak6-energi-omvandlas': {
      titel:'Energi som omvandlas',
      forklaring:[
        '[[Energi]] får saker att hända. Den finns i olika [[energiformer|energiform]], till exempel [[rörelseenergi]], [[lägesenergi]], [[kemisk energi]], [[elektrisk energi]], [[strålningsenergi]], ljus och värme. Ljud är också energi.',
        'Energi kan inte skapas eller förstöras. Den byter bara form. Det kallas [[energiprincipen]]. När energin byter form sker en [[omvandling]]. Vägen kan ritas som en [[energikedja]], där pilen betyder ”blir”.',
        'Vid varje omvandling blir en del värme. Värmen är inte försvunnen energi. Men den sprids ut i luften och sakerna runt omkring, och då är det knepigt att använda den igen. Därför behöver apparater ny energi hela tiden.',
        'Det kommer alltid ut lika mycket energi som det går in. Om 100 delar går in och 30 delar blir rörelse, har de andra 70 delarna blivit något annat, oftast värme.'],
      exempel:{ titel:'Exempel: Elorgeln', steg:['Samir spelar på en elorgel. Den har en sladd, så elektrisk energi går in.','I högtalaren blir en del av energin till rörelse. Den rör sig fram och tillbaka och ger ljud.','Efter en timme är elorgeln lite varm. En del av energin har alltså blivit värme direkt.','Ljudet träffar väggar och möbler. Till slut har också den energin blivit värme i rummet.','Ingen energi har försvunnit. Den har bytt form och spridits.'] },
      ord:{ 'energi':'Det som får saker att hända, till exempel att något rör sig, lyser eller blir varmt.', 'energiform':'Ett sätt som energi kan finnas på, till exempel ljus eller rörelse.', 'rörelseenergi':'Energin i något som rör sig.', 'lägesenergi':'Energin i något som är högt upp och kan falla.', 'kemisk energi':'Energin i till exempel mat, ved, bensin och batterier.', 'elektrisk energi':'Energin som går genom sladdar från uttag och batterier.', 'strålningsenergi':'Energin i solens strålar.', 'energiprincipen':'Regeln att energi inte kan skapas eller förstöras, bara byta form.', 'omvandling':'När energi byter från en form till en annan.', 'energikedja':'En bild med pilar som visar energins väg från form till form.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ uppgift:'Leo åker sparkcykel. Leo står först stilla högst upp på en liten kulle, rullar ner och fortsätter ut på en plan gång. Efter en stund stannar sparkcykeln. Leo säger: ”Nu är energin borta.”\n\nFörklara för Leo vad som har hänt med energin. Skriv 6–10 meningar.',
        checklista:['Jag nämner minst två energiformer.','Jag skriver var energin är när sparkcykeln har stannat.','Jag förklarar varför energin inte är borta.','Jag har skrivit 6–10 meningar.'],
        exempel:'Högst upp på kullen hade du lägesenergi. När du rullade ner …',
        modell:{
          1:'Högst upp på kullen hade du lägesenergi. När du rullade ner blev den rörelseenergi. Därför gick det fort. På den plana gången gnids hjulen mot marken. Då blir rörelsen till värme. Till slut stannar du. Men energin är inte borta, för energi kan bara byta form.',
          2:'Energin är inte borta, Leo. När du stod på kullen hade du lägesenergi, eftersom du var högt upp. På vägen ner omvandlades den till rörelseenergi, och farten ökade. Sedan rullade du på plan mark. Där bromsade luften och marken sparkcykeln lite hela tiden. Rörelseenergin blev då värme i hjulen, marken och luften. När sparkcykeln stod still hade all rörelseenergi bytt form. Värmen har spridits så mycket att du inte märker den.',
          3:'Energiprincipen säger att energi inte kan förstöras, så den måste finnas någonstans. Högst upp på kullen hade du lägesenergi. Den omvandlades till rörelseenergi när du rullade ner. Redan då blev en liten del värme, eftersom hjulen gnids mot marken och du mot luften. På den plana gången fick du ingen ny energi. Därför blev farten lägre för varje meter, medan värmen ökade lika mycket som rörelseenergin minskade. När du stannade fanns all energi från kullen kvar som värme i hjulen, marken och luften. Den är så utspridd att den inte kan få dig att rulla igen. För att komma upp på kullen behöver du ny energi, och den får dina muskler från maten.' } },
    },
    'fysik-ak6-energikallor': {
      titel:'Var kommer energin ifrån?',
      forklaring:[
        'En [[energikälla]] är något vi får energi från. El är ingen energikälla. Den görs av något annat, till exempel vatten eller vind.',
        'Sol, vind, vatten och [[biobränsle]] är [[förnybara|förnybar]]. De fylls på hela tiden eller växer upp igen. Kol, olja och naturgas är [[fossila|fossil]] och tar slut. [[Uran]] i kärnkraftverk tar också slut.',
        'När kol, olja och gas brinner bildas mycket [[koldioxid]], som gör klimatet varmare. Kärnkraft ger lite koldioxid, men avfallet är farligt i ungefär 100 000 år.',
        'Förnybara källor påverkar också miljön. En [[damm]] hindrar fiskar. Vindkraftverk låter och kan skada fåglar. Det bästa för miljön är att inte använda mer energi än vi behöver.'
      ],
      exempel:{ titel:'Exempel: Följ energin baklänges', steg:[
        'Frågan är varifrån energin i en brödrost kommer.',
        'Gå ett steg bakåt: brödrosten får el från uttaget. Elen kommer genom ledningar från ett kraftverk.',
        'Gå ett steg till: i det här kraftverket eldas flis från skogen. Flis är biobränsle.',
        'Slutsats: Energikällan är biobränsle. Den är förnybar om nya träd får växa upp. Röken och koldioxiden är nackdelar.'] },
      ord:{ 'energikälla':'Något vi får energi från.', 'förnybar':'Tar inte slut, eller växer upp igen.', 'fossil':'Bildad av växter och djur som dog för miljontals år sedan.', 'biobränsle':'Bränsle från växter, till exempel ved och flis.', 'uran':'En metall som är bränsle i kärnkraftverk.', 'koldioxid':'En gas som bildas när till exempel kol brinner. Den gör klimatet varmare.', 'damm':'En vägg tvärs över en älv som samlar vatten.', 'solcell':'En platta som gör el av ljus.', 'glaciär':'Ett stort lager is på land som finns kvar året runt.', 'kilowattimme':'Ett mått på energi. Förkortas kWh.' },
      antal:8, spar:{ 1:EK1, 2:EK2, 3:EK3 },
      skriv:{
        uppgift:'En ny skola ska byggas i en påhittad stad. Skriv ett förslag till dem som bestämmer: Vilka två energikällor ska skolan använda? Förklara varför och skriv en nackdel med varje. Skriv 6–10 meningar.',
        checklista:['Jag väljer två energikällor.','Jag förklarar varför jag väljer dem.','Jag skriver en nackdel med varje.','Jag använder ordet förnybar på rätt sätt.','Jag har skrivit 6–10 meningar.'],
        exempel:'Skolan ska använda … och …, för … En nackdel är …',
        modell:{
          1:'Jag tycker att skolan ska använda sol och vind. Båda är förnybara, så de tar inte slut. Solceller kan sitta på taket. En nackdel är att det inte blir någon el på natten. Vindkraft ger el när det blåser. En nackdel är att vindkraftverk låter.',
          2:'Mitt förslag är solceller och biobränsle. Solcellerna får plats på taket och är tysta. De ger mest el på sommaren. En nackdel är att material till dem måste brytas i gruvor. Biobränsle kan värma skolan på vintern. Det är förnybart, för nya träd kan växa upp. En nackdel är att det blir rök och koldioxid när man eldar.',
          3:'Skolan behöver energi hela året, så den bör ha två källor som fungerar vid olika tider. Jag föreslår solceller och vindkraft. Båda är förnybara och ger inga utsläpp när de används. Solceller ger mest el på sommaren, men det blåser ofta mer på vintern. Därför kan de hjälpa varandra. En nackdel med solceller är att de inte ger el på natten. En nackdel med vindkraft är att verken kan skada fåglar och att de hörs. En mörk kväll utan vind måste skolan ändå få el från något annat. Därför ska skolan också släcka lampor och spara energi.'
        }
      }
    },
    'fysik-ak6-solsystemet': {
      titel:'Solsystemet',
      forklaring:[
        'I mitten av [[solsystemet]] finns solen. Den är en [[stjärna]] och lyser själv. Åtta [[planeter|planet]] går runt solen, var och en i sin egen [[omloppsbana]]. Från solen räknat är de: Merkurius, Venus, jorden, Mars, Jupiter, Saturnus, Uranus och Neptunus.',
        'De fyra närmast solen är [[inre planeter]]. De är små och har en yta av sten. Jorden är störst av dem. Sedan kommer [[asteroidbältet]]. De fyra längst bort är [[yttre planeter]]. De är stora, består mest av gas och is och ligger långt ifrån varandra. Jupiter är störst av alla.',
        'Avstånden är enorma. Därför mäter man i [[astronomisk enhet]], AE. 1 AE är ungefär 150 miljoner km, lika långt som från jorden till solen. Ju längre från solen en planet är, desto längre tid tar ett varv, och desto mindre solljus får den.',
        'En [[modell]] i [[skala]] gör det stora litet nog att få plats. Titta aldrig rakt mot solen, och absolut inte genom kikare. Det kan skada ögonen för alltid.'],
      exempel:{ titel:'Exempel: Solsystemet på ett snöre', steg:['Nora vill visa avstånden på ett snöre och bestämmer att 1 cm ska betyda 50 miljoner km.','Jorden är 150 miljoner km från solen. 150 / 50 = 3. Jorden får en knut 3 cm från solen.','Mars är 230 miljoner km från solen. 230 / 50 = 4,6. Mars får en knut vid 4,6 cm.','Neptunus är 4 500 miljoner km från solen. 4 500 / 50 = 90. Den knuten hamnar vid 90 cm.','Snöret visar avstånden rätt, men knutarna visar inte hur stora planeterna är.'] },
      ord:{ 'solsystemet':'Solen och allt som går runt den, till exempel planeter, månar och asteroider.', 'stjärna':'Ett klot av het gas som lyser själv. Solen är en stjärna.', 'planet':'Ett stort klot som går runt en stjärna och inte lyser själv.', 'omloppsbana':'Vägen som en planet går runt solen.', 'inre planeter':'De fyra planeterna närmast solen: Merkurius, Venus, jorden och Mars.', 'yttre planeter':'De fyra planeterna längst från solen: Jupiter, Saturnus, Uranus och Neptunus.', 'asteroidbältet':'Ett område mellan Mars och Jupiter med mängder av asteroider, som är stenar och klippblock.', 'astronomisk enhet':'Avståndet mellan jorden och solen, ungefär 150 miljoner km. Förkortas AE.', 'modell':'Något som visar hur verkligheten är, ofta förminskat och förenklat.', 'skala':'Hur mycket mindre eller större en modell är än verkligheten.' },
      antal:8, spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{ uppgift:'Jämför planeterna Merkurius och Neptunus. Använd uppgifterna här och det du vet om solsystemet. Skriv 6–10 meningar.\n\nMerkurius: 4 900 km bred, 0,4 AE från solen, ett varv tar 88 dagar, har en yta av sten.\nNeptunus: 49 500 km bred, 30 AE från solen, ett varv tar 165 år, består mest av is och gas.',
        checklista:['Jag jämför både storlek och avstånd till solen.','Jag nämner en likhet.','Jag förklarar varför ett varv tar olika lång tid.','Jag har skrivit 6–10 meningar.'],
        exempel:'Merkurius och Neptunus är båda planeter, men de är mycket olika. Merkurius är …',
        modell:{
          1:'Båda är planeter och går runt solen. Merkurius är liten och har en yta av sten. Neptunus är stor och består mest av is och gas. Merkurius är närmast solen. Neptunus är längst bort. Därför har Neptunus en mycket längre väg att gå. Ett varv tar 165 år för Neptunus men bara 88 dagar för Merkurius.',
          2:'Merkurius och Neptunus är båda planeter, och ingen av dem lyser själv. Men de skiljer sig mycket åt. Neptunus är ungefär tio gånger så bred som Merkurius. Merkurius är en inre planet med en yta av sten, medan Neptunus är en yttre planet av mest is och gas. Merkurius ligger bara 0,4 AE från solen. Neptunus ligger 30 AE bort och får mycket lite solljus. Ett varv tar 88 dagar för Merkurius men 165 år för Neptunus. Det beror på att Neptunus har en mycket längre bana och rör sig långsammare.',
          3:'Merkurius och Neptunus är den första och den sista planeten från solen. Båda går i en omloppsbana runt samma stjärna, och båda syns bara för att de speglar solens ljus. Skillnaderna är större än likheterna. Neptunus är 49 500 km bred, alltså ungefär tio gånger så bred som Merkurius. Skillnaden i avstånd är ännu större, för 30 AE är 75 gånger så långt som 0,4 AE. Därför får Neptunus mycket svagt solljus och är iskall. Avståndet förklarar också tiden för ett varv. Neptunus har en mycket längre väg att gå och rör sig dessutom långsammare, så varvet tar 165 år i stället för 88 dagar. De visar tydligt skillnaden mellan en inre planet av sten och en yttre planet av is och gas.' } },
    },
    'fysik-ak6-vader': {
      titel:'Vad är väder?',
      forklaring:[
        '[[Väder]] är hur luften är på en plats just nu: varm eller kall, blåsig, molnig eller blöt. Solen driver vädret. Den värmer marken, och marken värmer luften. Men allt blir inte lika varmt.',
        'En liter varm luft väger mindre än en liter kall luft. Därför stiger varm luft och kall luft sjunker. När luft stiger strömmar annan luft till. Luft som rör sig är [[vind]]. Den strömmar från högt [[lufttryck]] mot lågt. Ju större skillnaden är, desto mer blåser det.',
        'Vatten [[avdunstar|avdunsta]] och blir osynlig [[vattenånga]]. När luften stiger blir den kallare, och ångan [[kondenserar|kondensera]] till små droppar eller iskristaller. Det är ett [[moln]]. När de har vuxit faller de som [[nederbörd]]. Är det varmt på vägen ner smälter snö till regn.',
        'SMHI gör en [[prognos]] som visar hur vädret troligen blir. Om det åskar: gå in i ett hus eller sätt dig i en bil med tak och stäng dörrar och fönster. Undvik höga träd, öppna platser och vatten.'],
      exempel:{ titel:'Exempel: Vinddraget i tältet', steg:['En klass har ett stort tält på skolgården. Solen skiner, och luften inne i tältet blir varm.','Läraren öppnar en lucka högt upp. Den varma luften stiger ut genom luckan.','Nu blir det plats för annan luft. Svalare luft strömmar in genom öppningen längst ner.','Eleverna som sitter vid öppningen känner ett drag. Det är en liten vind som solen har satt i gång.'] },
      ord:{ 'väder':'Hur luften är på en plats just nu, till exempel temperatur, vind och regn.', 'vind':'Luft som rör sig från ett ställe till ett annat.', 'lufttryck':'Hur hårt luften trycker. Det mäts i hektopascal, hPa.', 'avdunsta':'När vatten blir till vattenånga.', 'vattenånga':'Vatten som är gas. Det syns inte.', 'kondensera':'När vattenånga kyls och blir till små droppar.', 'moln':'Massor av mycket små droppar eller iskristaller i luften.', 'nederbörd':'Vatten som faller från molnen: regn, snö eller hagel.', 'prognos':'En förutsägelse om hur något troligen blir.' },
      antal:8, spar:{ 1:VA1, 2:VA2, 3:VA3 },
      skriv:{ uppgift:'En morgon i juli är det klart och nästan vindstilla. Mitt på dagen är marken varm, och det börjar blåsa lite. På eftermiddagen har det blivit stora moln, och sedan kommer en regnskur.\n\nFörklara varför vädret ändrades. Skriv 6–10 meningar.',
        checklista:['Jag förklarar varför det började blåsa.','Jag förklarar hur molnen bildades.','Jag förklarar varför det började regna.','Jag har skrivit 6–10 meningar.'],
        exempel:'På morgonen värmde solen marken. Då blev luften närmast marken …',
        modell:{
          1:'Solen värmde marken. Då blev luften nära marken varm. Varm luft stiger. Annan luft strömmade till, och det blev vind. Högt upp blev luften kall. Då blev vattenångan till små droppar i moln. Dropparna växte och föll som regn.',
          2:'På morgonen började solen värma marken, och marken värmde luften. Vatten från marken och växterna avdunstade och blev vattenånga. Den varma luften steg uppåt. Då strömmade svalare luft till från sidorna, och därför började det blåsa. Högre upp blev luften kallare. Där kondenserade vattenångan till små droppar, och det bildades moln. Under eftermiddagen växte dropparna. När de blev stora föll de som regn.',
          3:'Det var solen som satte i gång allt. Den värmde marken under förmiddagen, men en del ytor blev varmare än andra. Över de varmaste ytorna steg luften, och trycket vid marken blev lite lägre där. Luft från platser med högre tryck strömmade dit, och det märktes som vind. Luften som steg tog med sig vattenånga som hade avdunstat från mark och växter. För varje hundra meter blev luften kallare, och till slut kondenserade ångan till droppar. Därför såg man molnen först efter några timmar, när mycket varm luft hade hunnit stiga. I de stora molnen slog små droppar ihop sig och iskristaller växte. När de vägde för mycket för att hållas uppe föll de, och skuren kom.' } },
    },
  },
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
/* Tabell. Lägg som sista argument. */
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* ---------- Figurer ---------- */
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(bx)}" y2="${r(by)}" stroke="currentColor" stroke-width="2"/><polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
/* Energikedja uppifrån och ner. rader: [plats, energiform, sidopil med värme?] */
const KEDJA = rader => { const H = 46, G = 26; let s = '';
  rader.forEach(([plats, form, v], i) => { const y = 4 + i * (H + G);
    s += `<rect x="6" y="${y}" width="206" height="${H}" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="109" y="${y + 19}" text-anchor="middle">${esc(plats)}</text><text x="109" y="${y + 37}" text-anchor="middle" style="font-weight:700">${esc(form)}</text>`;
    if (i < rader.length - 1) s += PIL(109, y + H + 1, 109, y + H + G - 1);
    if (v) s += PIL(213, y + H / 2, 246, y + H / 2) + `<text x="250" y="${y + H / 2 + 5}">värme</text>`; });
  return SVG(rader.length * (H + G) - G + 8, `Energikedja: ${rader.map(([p, f, v]) => `${p}: ${f === '?' ? 'frågetecken' : f}${v ? ', och en pil ut med värme' : ''}`).join('. Pil till ')}.`, s); };
const G1 = [
  V('På en etikett står det: ”De här ullvantarna skapar egen värme.” Vantarna har inget batteri. Varifrån kommer värmen i vantarna?', 'Från handen i vanten',
    [['Från ullen i vanten','Är en vante varm när den har legat ensam i en kall hall?'],['Från luften utanför','Är luften ute varmare eller kallare än vanten?']],
    ['Vad i vanten har egen energi från mat?','Jämför en vante som någon har på sig med en som ligger på en hylla.'],
    'Kroppen omvandlar energi från maten till värme. Vanten skapar ingen värme, den isolerar. Då stannar handens värme kvar längre.'),
  V('En trädgårdslampa har en solcell och ett batteri. Den lyser på natten utan sladd. Varifrån kommer energin till ljuset?', 'Från solen under dagen',
    [['Från marken där den står','Vad är solcellen till för?'],['Från ingenstans, det är gratis','Kan energi skapas? Vad gjorde lampan medan det var ljust?']],
    ['Vad gör solcellen på dagen?','Batteriet kan spara energi från en tid till en annan.'],
    'På dagen omvandlar solcellen solens strålning till elektrisk energi, som laddar batteriet. På natten lyser lampan med den energin.'),
  T('Ett företag säger att deras fönster släpper ut lite värme. De visar mätningar som andra kan göra om. Vad kallas det som visar att ett påstående stämmer? Ordet börjar på b.', 'belägg', ['ett belägg','belägget','beläggen','bevis'],
    [['påstående','Påståendet är det som sägs. Vad kallas det som visar att det stämmer?'],['källa','Källan är den som upplysningen kommer från. Vad kallas det som visar att den stämmer?']],
    ['Vad behöver företaget visa för att man ska kunna tro på det?','Ordet slutar som ”skägg”.'],
    'Mätningar och tester som visar att något stämmer kallas belägg.', 'Leta i förklaringen. Vilket ord används om mätningar och tester som visar att något stämmer?'),
  N('Ett elektriskt element får 100 delar elektrisk energi. I en annons står det att elementet ger 130 delar värme. Hur många delar värme kan annonsen inte förklara?', 30,
    [[130,'Så mycket lovar annonsen. Hur mycket energi gick in?'],[100,'Så mycket går in. Hur mycket mer lovar annonsen?'],[230,'Har du lagt ihop? Vad ska jämföras här?']],
    ['Kan det komma ut mer energi än det går in?','Jämför det som går in med det som annonsen lovar.'],
    '130 − 100 = 30. Elementet får bara 100 delar, så 30 delar skulle ha kommit från ingenting. Det går inte.'),
  V('I en annons står det: ”Vår elsparkcykel kräver ingen energi!” Vad visar kedjan om påståendet?', 'Den får energi när den laddas',
    [['Den gör egen energi när den rullar','Åt vilket håll pekar pilarna? Vad kommer före rörelsen?'],['Den behöver ingen energi alls','Vad står det i den översta rutan?']],
    ['Var börjar kedjan?','Följ pilarna baklänges från hjulen.'],
    'Kedjan börjar med elektrisk energi från laddaren. Påståendet stämmer inte: sparkcykeln behöver energi, men den fylls på i förväg.', KEDJA([['Laddaren','elektrisk energi'],['Batteriet','kemisk energi'],['Hjulen','rörelseenergi']])),
  V('Ett nytt duschmunstycke sägs spara varmvatten. Vad ska man mäta för att se om det stämmer?', 'Hur många liter som rinner på en minut',
    [['Hur många centimeter strålen når från väggen','Säger strålens längd hur mycket vatten som går åt?'],['Hur många grader det är i badrummet','Vad är det som ska sparas: vatten eller värme i rummet?']],
    ['Vad påstår man att munstycket sparar?','Måttet ska handla om precis det som påståendet handlar om.'],
    'Påståendet handlar om hur mycket vatten som går åt. Då mäter man liter per minut med det gamla och det nya munstycket.'),
  V('I en broschyr står det: ”En tvätt i 30 grader använder mindre energi än en i 60 grader.” Diagrammet visar mätningar med samma tvättmaskin. Vad visar det?', 'Påståendet stämmer',
    [['Påståendet stämmer inte','Vilken stapel är kortast? Vad betyder en kort stapel?'],['Diagrammet säger inget om det','Vad visar staplarna för 30 och 60 grader?']],
    ['Vilka två staplar handlar påståendet om?','Diagrammet visar energi. Jämför längden på de två staplarna.'],
    'Stapeln för 30 grader är kortare än den för 60 grader. En stor del av energin går åt till att värma vattnet.', STAPLAR('Energi till en tvätt', 'delar energi', 100, 20, [['30 grader',35],['40 grader',55],['60 grader',100]])),
  O('En grupp ska granska ett påstående om en matta som sägs hålla golvet varmt. I vilken ordning passar stegen?', ['Skriv om påståendet stämmer.','Läs noga vad som påstås.','Mät temperaturen på golvet med och utan matta.','Bestäm hur mätningen ska gå till.'], 'BDCA',
    ['Vad måste gruppen veta innan de kan planera?','Planen kommer före mätningen. Vad gör man med resultatet?'],
    'Läs påståendet (B), planera mätningen (D), mät (C) och skriv vad ni kom fram till (A).',
    'Går det att mäta innan man vet vad som påstås och hur man ska göra?'),
  V('Maja laddar mobilen och tror att all energi hamnar i batteriet. Vilken iakttagelse talar emot det?', 'Laddaren blir varm',
    [['Laddaren har en lång sladd','Säger sladdens längd vart energin tar vägen?'],['Mobilen blir fulladdad','Det visar att en del energi kom fram. Men kom all energi fram?']],
    ['Vad är det för tecken på att energi har tagit en annan väg?','Vid varje omvandling blir en del energi något man kan känna.'],
    'Den varma laddaren visar att en del av energin har blivit värme. Den delen kom aldrig till mobilen.'),
];
const G2 = [
  V('Ett tips på nätet lyder: ”Kyl köket en varm dag genom att lämna kylskåpet öppet.” Ett kylskåp flyttar värme från insidan till baksidan, och motorn får elektrisk energi. Hur blir det i köket efter några timmar?', 'Lite varmare',
    [['Mycket svalare','Vart tar värmen vägen som kylskåpet flyttar? Vad blir motorns energi till?'],['Precis som förut','Går det in någon energi i köket genom sladden?']],
    ['Var hamnar värmen som kylskåpet flyttar?','Räkna med all energi som kommer in i rummet, också den genom sladden.'],
    'Värmen flyttas bara från framsidan till baksidan, så den stannar i köket. Motorns elektriska energi blir också värme. Köket blir lite varmare.'),
  N('I en annons står det att vattenkokare B använder minst energi. Tabellen visar vad de använde när vattnet kokade. Hur många delar energi behöver B för 2 liter, om den kokar 1 liter två gånger?', 220,
    [[110,'Så mycket går åt för 1 liter. Hur mycket behövs för 2 liter?'],[200,'Det är kokare A. Vad behöver B?'],[310,'Har du lagt ihop A och B? Frågan gäller bara B.']],
    ['Kokade de lika mycket vatten i mätningen?','För att jämföra måste båda värma lika mycket. Hur många gånger måste B koka?'],
    '2 · 110 = 220 delar. För lika mycket vatten använder B alltså mer än A, som använder 200. Annonsen jämför olika mängder.', TABELL('Mätning av två vattenkokare', ['Kokare','Vatten','Energi'], [['A','2 liter','200 delar'],['B','1 liter','110 delar']])),
  V('Två tehuvor av tyg sägs hålla en tekanna varm. En klass vill veta vilken som isolerar bäst. Läraren häller upp det varma vattnet. Vilken plan är rättvis?', 'Lika mycket och lika varmt vatten i båda',
    [['Varmare vatten under den tjocka huvan','Hur vet man då om det är huvan eller vattnet som gör skillnad?'],['Mer vatten under den tunna huvan','Svalnar mycket och lite vatten lika fort? Vad ska vara olika?']],
    ['Vad är det enda som ska vara olika?','Allt som kan påverka hur fort vattnet svalnar måste vara likadant, utom huvan.'],
    'Bara huvan ska vara olika. Då beror skillnaden i temperatur på huvan.'),
  V('En annons säger: ”Batteriet i vår elcykel laddas medan du trampar. Därför blir det mindre jobb för dig hela vägen, och du behöver aldrig ansluta en laddare!” Varför låter det otroligt?', 'Energin till batteriet måste komma från benen',
    [['Ett batteri kan inte laddas av en cykel som rullar','Rörelse kan bli elektrisk energi. Men vem ger rörelsen?'],['En cykel har ingen energi när någon trampar på den','Vad heter energin i något som rör sig? Varifrån kommer den?']],
    ['Vem eller vad tillför energi, om ingen laddare används?','Följ energin baklänges från batteriet. En del blir dessutom värme på vägen.'],
    'Utan laddare kommer all energi från den som trampar. En del blir värme. Batteriet kan då inte ge tillbaka mer än benen har gett, så det blir inte mindre jobb sammanlagt.'),
  T('En termoskanna håller soppan varm utan att ge någon energi. Den hindrar värmen från att sprida sig. Vad gör kannan? Skriv verbet: Den ___.', 'isolerar', ['isolera','isolerar värmen','isolerar soppan','är isolerad','isolerad'],
    [['värmer','Får soppan ny energi från kannan? Vad gör kannan i stället?'],['skapar','Kan en kanna skapa energi? Vad gör den med värmen som redan finns?']],
    ['Vad gör en tjock vägg i ett hus på vintern?','Ordet börjar på i. Hantverkare gör det med väggar och tak.'],
    'Kannan isolerar. Värmen i soppan sprids långsammare, men ingen ny värme kommer till.', 'Leta efter ordet i förklaringen som handlar om att hindra värme från att sprida sig. Vilket är det?'),
  V('En värmepump får 100 delar elektrisk energi och ger 300 delar värme inne i huset. Någon säger att mätningen måste vara fel. Vilken förklaring är bäst?', 'Pumpen hämtar värme utifrån',
    [['Pumpen gör 3 delar värme av 1 del el','Kan energi skapas? Varifrån kan resten komma?'],['Mätaren måste vara trasig','Har all energi som går in räknats med? Vad gör en värmepump?']],
    ['Varifrån kan de andra 200 delarna komma?','Den elektriska energin är inte det enda som går in. Vad flyttar pumpen?'],
    'Pumpen använder 100 delar el för att flytta 200 delar värme från luften eller marken ute. 100 + 200 = 300. Energiprincipen stämmer.'),
  O('En högtalare laddas på kvällen och spelar musik nästa dag. Ordna energins väg.', ['Högtalaren ger ljud och lite värme.','Laddaren tar emot elektrisk energi.','Batteriet innehåller mer kemisk energi än förut.','Batteriet ger elektrisk energi till högtalaren.'], 'BCDA',
    ['Vad händer på kvällen, och vad händer nästa dag?','Batteriet är i mitten av vägen. Vad kommer före och vad kommer efter?'],
    'Laddaren får elektrisk energi (B). Den sparas som kemisk energi (C). Nästa dag ger batteriet elektrisk energi (D), som blir ljud och värme (A).',
    'Var finns energin under natten, och hur kom den dit?'),
  V('Ett företag säger att deras gardiner sänker energin till uppvärmning. De mätte utan gardiner i januari och med gardiner i april. Energin blev mycket lägre i april. Varför är belägget svagt?', 'Det är varmare ute i april',
    [['Gardiner kan inte isolera alls','Tyg kan hindra värme från att sprida sig. Men vad mer var olika?'],['Energin borde ha ökat i april','Behövs det mer eller mindre värme på våren? Vad beror det på?']],
    ['Vad var olika mellan mätningarna, förutom gardinerna?','Tänk på hur mycket ett hus behöver värmas under olika månader.'],
    'I april behöver ett hus mindre värme, även utan gardiner. Mätningarna ska göras när det är lika kallt ute.'),
  V('En annons för en spis lyder: ”9 av 10 kunder känner att de använder mindre energi nu.” Vilket belägg skulle vara starkare?', 'Mätningar före och efter bytet',
    [['Svar från ännu fler kunder','Kan man känna hur mycket energi en spis använder?'],['Ett löfte från den som säljer','Vill säljaren att du köper? Vad visar löftet?']],
    ['Vad skulle visa hur mycket energi som gick åt?','En känsla kan vara fel. Vad kan andra kontrollera?'],
    'Att känna något är inte att mäta. Om energin mäts på samma sätt med den gamla och den nya spisen går det att jämföra.'),
];
const G3 = [
  V('Tre lampor påstås ge mest ljus för energin. Lumen visar hur mycket ljus lampan ger. Alla har varit tända lika länge. Vilken lampas påstående stämmer?', 'Lampa C',
    [['Lampa A','Den använder minst energi. Men hur mycket ljus ger den för varje del?'],['Lampa B','Den ger mycket ljus, men den använder också mest energi. Hur många lumen blir det för varje del?']],
    ['Hur mycket ljus ger varje lampa för 1 del energi?','Dela lumen med antalet delar för varje lampa.'],
    'A ger 360 / 4 = 90, B ger 800 / 10 = 80 och C ger 880 / 8 = 110 lumen för varje del energi. C ger mest.', TABELL('Tre lampor', ['Lampa','Energi','Ljus'], [['A','4 delar','360 lumen'],['B','10 delar','800 lumen'],['C','8 delar','880 lumen']])),
  V('På en film syns en leksaksbil med en vindsnurra på taket. Texten lyder: ”Fartvinden snurrar snurran och laddar batteriet. Bilen kör för evigt!” Vad är fel i tanken?', 'Snurran tar sin energi från bilens fart',
    [['Snurran kan inte ge någon elektrisk energi','Vad gör ett vindkraftverk? Var kommer vinden ifrån på bilen?'],['Batteriet hinner inte bli fullt så snabbt','Skulle bilen köra för evigt med mer tid? Varifrån kommer energin?']],
    ['Varför blåser det på snurran?','Följ energin ett helt varv: batteri, hjul, fart, snurra, batteri. Vad blir det vid varje omvandling?'],
    'Fartvinden finns bara för att bilen kör. Snurran bromsar bilen och ger tillbaka mindre än den tar, för en del blir värme. Till slut stannar bilen.'),
  N('Element A får 100 delar elektrisk energi och ger 100 delar värme. Element B får också 100 delar och säljs med orden ”dubbelt så effektivt”. Element B har bara en värmetråd och hämtar ingen värme utifrån. Hur många delar värme kan B ge som mest?', 100,
    [[200,'Varifrån skulle de andra 100 delarna komma?'],[50,'Betyder ”dubbelt så effektivt” hälften så mycket värme? Hur mycket energi går in?']],
    ['Hur mycket energi går in i element B?','Pröva löftet mot energiprincipen. Vad är gränsen för det som kan komma ut?'],
    'Det kan inte komma ut mer energi än det går in. B kan ge högst 100 delar, precis som A. Löftet kan inte stämma.'),
  V('En matta i kylskåpet sägs spara energi. En tidning mätte tre veckor utan matta och tre med. Allt annat var lika. Vad är den rimligaste slutsatsen?', 'Mätningen visar ingen tydlig skillnad',
    [['Mattan sparar energi, för 69 är mindre än 72','Du jämför två veckor. Vad händer om du tar med alla sex?'],['Mattan ökar energin, för 68 är mindre än 71','Vilka andra veckor finns? Är skillnaden större än den mellan vanliga veckor?']],
    ['Hur mycket skiljer sig veckorna utan matta från varandra?','Räkna ihop alla tre veckorna i varje kolumn och jämför.'],
    'Utan matta blev det 70 + 72 + 68 = 210. Med matta blev det 71 + 69 + 70 = 210. Veckorna varierar lite av sig själva. Mattan gjorde ingen skillnad som syns.', TABELL('Delar energi per vecka', ['Vecka','Utan matta','Med matta'], [['1','70','71'],['2','72','69'],['3','68','70']])),
  V('Tre påståenden gäller en jacka utan batteri. Vilket går ihop med energiprincipen?', 'Den gör att kroppens värme sprids långsammare',
    [['Den gör ett kallt rum varmare när den hänger där','Vilken energi skulle jackan ge ifrån sig?'],['Den ger kroppen mer värme än kroppen själv gör','Varifrån skulle den värmen komma?']],
    ['Vilket påstående kräver ingen ny energi?','Fråga för varje påstående: Varifrån kommer energin?'],
    'Jackan har ingen egen energi. Den kan inte värma något, men den isolerar. Då stannar kroppens värme kvar längre.'),
  V('En annons lyder: ”Vår ugn blir varm på halva tiden!” En läsare tänker: ”Då använder den halva energin.” Vad behöver man veta för att avgöra det?', 'Hur mycket energi den använder tills den är varm',
    [['Hur många minuter den behöver för att bli varm igen','Tiden står redan i annonsen. Säger den hur mycket energi som gick åt varje minut?'],['Hur många grader varm den kan bli som allra mest','Handlar läsarens tanke om temperaturen eller om energin?']],
    ['Vad säger annonsen egentligen, och vad har läsaren lagt till?','En ugn kan bli varm snabbt för att den får mer energi varje minut.'],
    'Annonsen handlar om tid, inte om energi. Får ugnen dubbelt så mycket energi varje minut är energin densamma. Därför måste energin mätas.'),
  O('Fyra saker har testats före och efter en förbättring. Ordna dem efter hur stor del av energin som sparas. Börja med den största delen.', ['Från 100 till 90 delar','Från 50 till 25 delar','Från 200 till 150 delar','Från 40 till 38 delar'], 'BCAD',
    ['Är det antalet delar eller hur stor del som ska jämföras?','Räkna ut hur mycket som sparas av varje 100 delar.'],
    'B sparar 25 av 50, alltså hälften. C sparar 50 av 200, en fjärdedel. A sparar 10 av 100, en tiondel. D sparar 2 av 40, en tjugondel.',
    'Har du jämfört hur många delar som sparas? Vad händer om du jämför med vad de hade från början?'),
  V('Tre källor skriver om samma sorts dörrlist, som ska hålla kvar värmen i hus. Vilken slutsats är rimligast?', 'Listen sparar troligen ungefär 10 delar av 100',
    [['Listen sparar troligen ungefär 40 delar av 100','Hur vet butiken det? Vad kom de som mätte fram till?'],['Källorna är olika, så man kan inte veta något alls','Är alla tre lika starka? Vilka är nästan överens?']],
    ['Vilka källor har mätt?','Jämför hur många hus som har undersökts. Är några av källorna nästan överens?'],
    'Butiken visar ingen mätning och vill sälja. De två som har mätt är nästan överens, och en av dem har mätt i många hus. Därför är ungefär 10 rimligast.', TABELL('Så mycket sparas av 100 delar', ['Källa','Sparas','Mätning'], [['Butiken som säljer','40 delar','ingen visas'],['En tidning','9 delar','3 hus'],['Forskare','11 delar','60 hus']])),
  V('I ett blad om torktumlare står det: ”En full maskin använder mindre energi än en halvfull.” Vad visar mätningen?', 'Det stämmer för varje kilo, men inte för varje gång',
    [['Det stämmer för varje gång, men inte för varje kilo','Hur många delar går åt en gång med full maskin? Och med halvfull?'],['Det stämmer både för varje gång och för varje kilo','Jämför kolumnen för energi. Vilket tal är störst?']],
    ['Vad jämför man: en körning eller ett kilo tvätt?','Dela energin med antalet kilo på varje rad.'],
    'En körning med full maskin använder mer: 100 mot 60 delar. Men per kilo blir det 100 / 4 = 25 mot 60 / 2 = 30. Påståendet borde säga vad som jämförs.', TABELL('En torktumlare', ['Maskinen','Tvätt','Energi'], [['Halvfull','2 kilo','60 delar'],['Full','4 kilo','100 delar']])),
];

omrade({
  arskurs:'6', amne:'fysik', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'fysik-ak6-granska-energipastaende', spar:1, uppgift:G1[1] },
    { del:'fysik-ak6-granska-energipastaende', spar:1, uppgift:G1[5] },
    { del:'fysik-ak6-granska-energipastaende', spar:2, uppgift:G2[2] },
    { del:'fysik-ak6-granska-energipastaende', spar:2, uppgift:G2[7] },
    { del:'fysik-ak6-granska-energipastaende', spar:3, uppgift:G3[2] },
    { del:'fysik-ak6-granska-energipastaende', spar:3, uppgift:G3[0] },
  ],
  delar:{
    'fysik-ak6-granska-energipastaende': {
      titel:'Stämmer det om energi?',
      forklaring:[
        'Ett [[påstående]] är något som någon säger är sant. För att veta om det stämmer behövs [[belägg]], till exempel en mätning som andra kan göra om. Fråga också vem som är [[källa]]. Den som gör [[reklam]] vill sälja något.',
        'Pröva påståendet mot [[energiprincipen]]: energi kan inte skapas eller försvinna, bara byta form. Fråga: Varifrån kommer energin? Vart tar den vägen? Det kan aldrig komma ut mer energi än det går in.',
        'Mät det som påståendet handlar om, och gör ett [[rättvist test]]. Vill du veta vad som är mest [[effektivt|effektiv]] måste du jämföra lika mycket av båda, till exempel energi per liter. Lampors ljus mäts i [[lumen]].',
        'En del låter konstigt men stämmer. En [[värmepump]] kan ge mer värme än den elektriska energi den får, för den hämtar också värme utifrån. Annat låter bra men stämmer inte. En filt ger ingen värme, den [[isolerar]]. Tester med vägguttag och elektriska apparater lämnar du till vuxna.'],
      exempel:{ titel:'Exempel: Vattenhjulet som aldrig stannar', steg:['En film visar ett vattenhjul som driver en pump. Pumpen lyfter upp vattnet igen. Texten lyder: ”Snurrar för evigt!”','Vad påstås? Att hjulet aldrig behöver ny energi.','Varifrån kommer energin? Från vattnet som rinner ner. Men pumpen behöver energi för att lyfta samma vatten.','Vart tar den vägen? En del blir värme när hjulet och pumpen gnids. Då räcker den inte för att lyfta allt vatten.','Slutsats: påståendet kan inte stämma. Det finns nog en motor som inte syns.'] },
      ord:{ 'påstående':'Något som någon säger är sant.', 'belägg':'Det som visar att något stämmer, till exempel en mätning eller ett test.', 'källa':'Den eller det som en upplysning kommer från.', 'reklam':'Text eller bild som vill få dig att köpa något. En annons är reklam.', 'energiprincipen':'Regeln att energi inte kan skapas eller försvinna, bara byta form.', 'rättvist test':'Ett test där bara en sak ändras och allt annat är lika.', 'lumen':'Ett mått på hur mycket ljus en lampa ger.', 'värmepump':'En maskin som använder elektrisk energi för att flytta värme utifrån och in i ett hus.', 'isolerar':'Hindrar värme från att sprida sig.', 'effektiv':'Något är effektivt om en stor del av energin blir det man vill ha.' },
      antal:8, spar:{ 1:G1, 2:G2, 3:G3 },
      skriv:{ uppgift:'Du ser en annons: ”Fläkten Solo! Ge den en liten knuff, så slutar den aldrig snurra. Den har inget batteri och ingen sladd, och den behöver ingen vind. Alla våra kunder är nöjda!”\n\nGranska påståendet. Skriv 6–10 meningar.',
        checklista:['Jag skriver vad annonsen påstår.','Jag använder energiprincipen i min förklaring.','Jag skriver vilket belägg jag vill se.','Jag har skrivit 6–10 meningar.'],
        exempel:'Annonsen påstår att fläkten snurrar för alltid. Men en fläkt som snurrar …',
        modell:{
          1:'Annonsen påstår att fläkten snurrar för alltid. Det tror jag inte på. Energiprincipen säger att energi inte kan skapas. Fläkten får bara energi från knuffen. Den energin blir vind och värme. Sedan stannar fläkten. Jag vill se en mätning av hur länge den snurrar.',
          2:'Annonsen påstår att fläkten kan snurra för alltid efter en enda knuff. Då måste man fråga varifrån energin kommer. Fläkten har inget batteri, ingen sladd och ingen vind, så den får bara energi från knuffen. Energiprincipen säger att energi inte kan skapas. När fläkten snurrar knuffar den på luften, och delarna gnids mot varandra. Rörelseenergin sprids då till luften och blir värme. Därför måste fläkten stanna efter en stund. Att kunderna är nöjda är inget belägg för att den snurrar för alltid. Jag vill se ett test där någon som inte säljer fläkten mäter hur länge den snurrar.',
          3:'Annonsen påstår att en liten knuff räcker för att fläkten ska snurra för alltid. Jag prövar det med energiprincipen: energi kan inte skapas, bara byta form. Det enda som går in är rörelseenergin från knuffen, eftersom fläkten saknar batteri, sladd och vind. Men en fläkt ska sätta fart på luften, och då lämnar energi fläkten hela tiden. Dessutom blir en del värme där delarna gnids mot varandra. Den kan alltså snurra en stund, men inte för alltid. Orden ”alla våra kunder är nöjda” säger inget om hur länge den snurrar, och de kommer från någon som vill sälja. Ett bra belägg vore ett test som är gjort av någon annan, där tiden mäts flera gånger med lika stora knuffar. Om fläkten ändå fortsatte i flera veckor skulle jag leta efter en energikälla som annonsen inte berättar om.' } },
    },
  },
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
