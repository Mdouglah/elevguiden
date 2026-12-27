/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 4: Natur och miljö. Fakta kontrollerade 2026-12-24. */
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

/* Pilfigur: NAT(beskrivning, höjd, [[namn, x, y], …], [[från, till], …]). Pilen betyder ”äts av”. */
const NAT = (H, noder, pilar) => { const B = n => n.length * 8 + 14, G = Object.fromEntries(noder.map(([n, x, y]) => [n, { x, y }]));
  const kant = (p, q, n) => { const dx = q.x - p.x, dy = q.y - p.y, t = Math.min(B(n) / 2 / Math.max(Math.abs(dx), .01), 13 / Math.max(Math.abs(dy), .01)); return [p.x + dx * t, p.y + dy * t]; };
  let s = '';
  pilar.forEach(([a, b]) => { const [x1, y1] = kant(G[a], G[b], a), [x2, y2] = kant(G[b], G[a], b), v = Math.atan2(y2 - y1, x2 - x1), P = d => `${(x2 - 11 * Math.cos(v + d)).toFixed(1)},${(y2 - 11 * Math.sin(v + d)).toFixed(1)}`;
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-width="1.8"/><polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${P(.42)} ${P(-.42)}" fill="currentColor"/>`; });
  noder.forEach(([n, x, y]) => { s += `<rect x="${x - B(n) / 2}" y="${y - 13}" width="${B(n)}" height="26" rx="8" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.3"/><text x="${x}" y="${y + 5}" text-anchor="middle">${esc(n)}</text>`; });
  return { figure:`<svg viewBox="0 0 300 ${H}" role="img" aria-label="Figur med pilar. ${pilar.map(([a, b]) => `Pil från ${a} till ${b}`).join('. ')}.">${s}</svg>` }; };

/* ---------- Del 1: Livet i en skogsdunge ---------- */
const VAV = NAT(210, [['kattuggla',48,22],['räv',148,22],['lodjur',250,22],['skogssork',95,102],['rådjur',225,102],['hassel',75,184],['lingon',210,184]],
  [['hassel','skogssork'],['lingon','skogssork'],['hassel','rådjur'],['lingon','rådjur'],['skogssork','kattuggla'],['skogssork','räv'],['rådjur','lodjur']]);
const KEDJA = NAT(200, [['kattuggla',150,20],['skogssork',150,98],['hassel',150,176]], [['hassel','skogssork'],['skogssork','kattuggla']]);
const FELKEDJA = NAT(200, [['kattuggla',150,20],['skogssork',150,98],['hassel',150,176]], [['kattuggla','skogssork'],['skogssork','hassel']]);
const SOPP = TEXT('Hemlig hjälp under björken',
  'Under en björk växer en brun svamp. Den heter björksopp. Det du ser är bara en liten del av svampen.',
  'Resten finns i jorden. Där växer tunna svamptrådar. De ligger tätt runt björkens rötter och når långt ut i marken.',
  'Trådarna tar upp vatten och näring som björken får del av. Björken betalar tillbaka. Den gör socker med hjälp av solljus. En del av sockret går ner till svampen.',
  'Båda får något som de behöver. Därför växer björksoppen nära björkar.');
const KRATTA = TEXT('Två dungar vid en skola',
  'Vid en skola finns två små dungar. I båda växer björkar och lingonris.',
  'I den norra dungen krattas alla löv bort varje höst. De körs därifrån med en vagn. Marken blir ren och tom.',
  'I den södra dungen får löven ligga. Där kryper gråsuggor och maskar. På våren är många av löven nästan borta, och jorden är mörk.',
  'Efter flera år jämför klassen dungarna. Lingonriset är lägre och glesare i den norra dungen än i den södra.');

const S1 = [
  V('Hasseln är en buske med gröna blad. Den gör sin egen näring med solljus. Vad är hasseln?', 'En producent',
    [['En konsument','En konsument äter andra. Hur får hasseln sin näring?'],['En nedbrytare','En nedbrytare lever av döda växter och djur. Vad använder hasseln i stället?']],
    ['Äter hasseln något, eller gör den sin näring själv?','Tänk på ordet producera. Det betyder att göra något.'],
    'Hasseln gör sin egen näring med solljus. Den som gör sin egen näring är en producent.'),
  V('Vem i tabellen är en nedbrytare?', 'Gråsuggan',
    [['Skogssorken','Sorken äter levande växter. Vem äter något som är dött?'],['Kattugglan','Ugglan jagar djur. Vem äter något som är dött?']],
    ['Vad lever en nedbrytare av?','Läs vad varje djur äter. Leta efter något som inte lever längre.'],
    'Döda löv är döda växtdelar. Gråsuggan äter dem och hjälper till att göra dem till jord.',
    TABELL('Vad äter de?', ['Djur','Äter mest'], [['Skogssork','frön, bär och gröna växter'],['Kattuggla','sorkar och möss'],['Gråsugga','döda löv']])),
  V('Titta på pilen från hasseln till skogssorken. Vad betyder den?', 'Hasseln äts av sorken.',
    [['Hasseln äter sorken.','Kan en buske äta en sork? Vem av dem äter den andra?'],['Hasseln växer på sorken.','Pilen handlar om mat. Vem är mat åt vem?']],
    ['Vem av de två är mat åt den andra?','En pil i en näringskedja går från den som äts till den som äter.'],
    'Pilen betyder ”äts av”. Skogssorken äter hasselns nötter.', KEDJA),
  O('Gör en näringskedja. Börja med den som gör sin egen näring.', ['Hare','Kungsörn','Klöver'], 'CAB',
    ['Vem av de tre är en växt?','Fråga sedan: Vem äter växten? Vem äter det djuret?'],
    'Klövern gör sin egen näring (C). Haren äter klöver (A). Kungsörnen kan ta haren (B).', 'Vilken av dem behöver inte äta någon annan?'),
  V('Ett träd växer och skuggar lingonriset. Vad får lingonriset mindre av?', 'Solljus',
    [['Jord','Jorden ligger kvar runt rötterna. Vad stoppas av ett träds skugga?'],['Döda löv','Trädet släpper löv varje höst. Vad stoppas av skuggan?']],
    ['Vad är det som saknas i en skugga?','Tänk på vad växten använder när den gör sin näring.'],
    'Skugga betyder att mindre ljus når växten. Då kan lingonriset göra mindre näring.'),
  V('Vad har hänt med stocken?', 'Svampen har brutit ner veden.',
    [['Solen har smält veden.','Trä smälter inte. Vad växte inne i stocken?'],['Veden har börjat växa igen.','Björken är död. Vad växte inne i stocken?']],
    ['Vad fanns i veden medan den blev mjuk?','En svamp i död ved är en nedbrytare. Vad gör en sådan?'],
    'Svamptrådarna lever av den döda veden. Till slut faller den sönder och blir till jord.',
    TEXT('Den gamla stocken','En björk har fallit i dungen. Först är stocken hård. Sedan växer vita svamptrådar i veden.','Flera år senare är stocken mjuk. Den går att smula sönder.')),
  T('Många näringskedjor hänger ihop i dungen. Vad kallas det med ett ord?', 'näringsväv', ['en näringsväv','näringsväven','näringsvävar','näringsnät','ett näringsnät','födoväv','en födoväv'],
    [['näringskedja','En kedja är bara en rad. Vad kallas det när många kedjor hänger ihop?'],['ekosystem','I ett ekosystem ingår också mark, vatten och luft. Vilket ord finns för kedjor som hänger ihop?']],
    ['Vad kan man göra av många trådar som korsar varandra?','Ordet börjar med näring. Slutet låter som något man gör av garn.'],
    'Det kallas en näringsväv. Trådarna i en väv korsar varandra, och det gör näringskedjorna också.', 'Tänk på trådar som korsar varandra. Vad blir det av dem?'),
  V('Omar har sorterat tre arter. Vilken har hamnat fel?', 'Rådjuret',
    [['Björken','Björken har gröna blad och använder solljus. Vad är den då?'],['Svampen i stocken','Svampen lever av död ved. Vad kallas den som gör det?']],
    ['Vem av de tre måste äta växter för att få näring?','Gå igenom en rad i taget. Fråga: Hur får den sin näring?'],
    'Rådjuret äter växter. Därför är det en konsument, inte en producent.',
    TABELL('Omars tabell', ['Art','Grupp'], [['Björk','producent'],['Rådjur','producent'],['Svamp i en stock','nedbrytare']])),
  V('Vad använder björken när den gör sin egen näring?', 'Solljus, vatten och luft',
    [['Döda löv och maskar','Det är nedbrytarna som lever av döda löv. Vad når björkens blad från himlen?'],['Frön och bär från marken','Björken har ingen mun. Vad når dess blad från himlen?']],
    ['Vad finns runt bladen och vad tar rötterna upp?','En av sakerna kommer från himlen på dagen.'],
    'Björken gör näring av vatten och en gas i luften. Solljuset ger den kraft att göra det.')
];
const S2 = [
  V('Skogssorkarna blir mycket färre ett år. Vilka djur i figuren får då mindre mat?', 'Kattugglan och räven',
    [['Rådjuret och lodjuret','Går det någon pil från skogssorken till dem? Vart går sorkens pilar?'],['Hasseln och lingonen','De är växter. Vart går pilarna från skogssorken?']],
    ['Vilka äter skogssorken?','Sätt fingret på skogssorken. Följ pilarna som går därifrån.'],
    'Två pilar går från skogssorken. De går till kattugglan och räven, så de får mindre mat.', VAV),
  N('Hur många producenter finns i figuren?', 2,
    [[7,'Du har räknat alla arter. Vilka av dem gör sin egen näring?'],[5,'Du har räknat djuren. Vilka arter är inte djur?'],[1,'Du har hittat en. Finns det fler växter?']],
    ['Vilka arter i figuren är växter?','Titta längst ner i figuren. Där börjar pilarna.'],
    'Hassel och lingon är växter som gör sin egen näring. Det är 2 producenter. De fem djuren är konsumenter.', VAV),
  V('Vad får svampen av björken?', 'Socker',
    [['Vatten','Vattnet går åt andra hållet. Vad gör björken med hjälp av solljus?'],['Döda löv','Texten handlar om levande rötter. Vad gör björken med hjälp av solljus?']],
    ['Vem gör något med hjälp av solljus i texten?','Läs det tredje stycket. Vad betalar björken med?'],
    'Björken gör socker med hjälp av solljus. En del av sockret går till svampen.', SOPP),
  V('Ett högt hus byggs bredvid björken. Nu får den mycket mindre solljus. Vad händer troligen med svampen?', 'Den får mindre socker.',
    [['Den börjar göra eget socker.','Kan en svamp göra näring av solljus? Varifrån får den sitt socker?'],['Den får mer vatten av björken.','I texten går vattnet från svampen till björken. Vad går åt andra hållet?']],
    ['Vad gör björken med hjälp av solljus?','Läs det tredje stycket. Vem får en del av det som björken gör?'],
    'Björken behöver solljus för att göra socker. Med mindre ljus blir det mindre socker. Då får svampen också mindre.', SOPP),
  V('I en sjö finns pyttesmå alger. De gör näring med solljus. Små djur äter algerna. Vad är algerna?', 'Producenter',
    [['Konsumenter','Konsumenter äter andra. Hur får algerna sin näring?'],['Nedbrytare','Nedbrytare lever av döda växter och djur. Hur får algerna sin näring?']],
    ['Vad använder algerna för att få näring?','Orden fungerar likadant i sjön som i skogen. Vem i dungen gör som algerna?'],
    'Algerna gör sin egen näring med solljus. Därför är de producenter, precis som växterna i skogen.'),
  V('Nötskrikan gömmer ekollon i marken på hösten. En del av dem äts aldrig upp. Hur kan det hjälpa eken?', 'Nya ekar kan börja växa.',
    [['Eken slipper göra egen näring.','Eken gör sin näring med sina blad. Vad är ett ekollon för något?'],['Eken får tillbaka sina gamla löv.','Löven från i höstas blir jord. Vad är ett ekollon för något?']],
    ['Vad kan ett frö bli om det ligger i jord?','Ett ekollon är ekens frukt med ett frö i.'],
    'Ekollonet kan gro där fågeln gömde det. Fågeln får mat och eken får nya plantor.'),
  O('Ett löv kan bli till näring igen. Ordna det som händer.', ['Gråsuggor och svampar bryter ner lövet.','Björken släpper ett löv.','Björkens rötter tar upp näringen.','Lövets näring hamnar i jorden.'], 'BADC',
    ['Vad måste hända innan någon kan bryta ner lövet?','Börja uppe i trädet. Sluta nere vid rötterna.'],
    'Lövet faller (B). Nedbrytarna tar hand om det (A). Näringen hamnar i jorden (D). Rötterna tar upp den (C).', 'Var är lövet först, i trädet eller i jorden?'),
  V('Varför har lingonriset nytta av nedbrytarna?', 'De ger jorden näring som lingonriset kan ta upp.',
    [['De gör solljus som lingonriset kan använda.','Solljuset kommer från solen. Vad gör nedbrytarna med döda löv?'],['De skrämmer bort djur som äter av lingonriset.','En gråsugga skrämmer inget rådjur. Vad gör nedbrytarna med döda löv?']],
    ['Vad blir döda löv till när nedbrytarna är klara?','Tänk på vad lingonriset tar upp med sina rötter.'],
    'Nedbrytarna gör döda växter och djur till jord med ny näring. Den tar lingonriset upp med rötterna.'),
  T('Skogssorken äter hasselnötter. Kattugglan äter skogssorken. En sommar är det mörkt och mulet nästan varje dag. Vem av de tre påverkas direkt av att ljuset saknas?', 'hasseln', ['hassel','hasselbusken','busken','en hassel','hasselnötter','hasselnöten'],
    [['skogssorken','Sorken äter nötter. Vem behöver ljuset för att göra näring?'],['kattugglan','Ugglan äter sorkar. Vem behöver ljuset för att göra näring?']],
    ['Vem av de tre använder solljus för att göra näring?','Leta efter producenten i kedjan.'],
    'Hasseln är producenten. Den behöver ljus för att göra näring. Sedan kan sorken och ugglan också märka av det.', 'Vem av de tre är en växt?', { instr:'Skriv namnet på en av de tre.' })
];
const S3 = [
  V('Tänk dig att hasseln försvinner. Vad stämmer med figuren?', 'Skogssorken har lingon kvar att äta.',
    [['Skogssorken har inget kvar att äta.','Hur många pilar går till skogssorken? Var börjar de?'],['Rådjuret märker ingen skillnad alls.','Titta på rådjurets pilar. Går någon av dem från hasseln?']],
    ['Vilka pilar går till skogssorken?','Ta bort hasseln och dess pilar i tanken. Vad är kvar?'],
    'Skogssorken har två pilar till sig, från hasseln och från lingonen. En är kvar. Rådjuret förlorar också en sorts mat.', VAV),
  V('Sara säger: ”Kattugglan äter inga växter. Då behöver den inga växter.” Vad har Sara missat?', 'Sorken som ugglan äter lever av växter.',
    [['Ugglan gör egen näring i solljus.','Det är bara växterna som gör så i dungen. Vilka djur äter ugglan, och vad äter de?'],['Ugglan äter döda löv när det är vinter.','Ugglan jagar djur hela året. Vad äter de djuren?']],
    ['Vad äter djuren som ugglan äter?','Följ näringskedjan bakåt från ugglan.'],
    'Utan växter får sorkarna ingen mat. Då får ugglan inte heller någon. Därför behöver också djur som äter djur växter.'),
  V('Ett litet träd växte i en stor kruka i fem år. Det fick bara vatten. Vad visar tabellen?', 'Trädet är nästan inte alls byggt av jord.',
    [['Trädet är byggt av jorden som fanns i krukan.','Hur mycket jord har försvunnit? Räcker det till ett så tungt träd?'],['Trädet har ätit upp hälften av jorden.','Jämför jordens vikt före och efter. Har hälften försvunnit?']],
    ['Hur mycket har trädets vikt ändrats? Och jordens?','Jämför kolumnerna. Vilken av dem är nästan likadan?'],
    'Trädet väger 11 kg mer, men jorden är nästan kvar. Trädet har byggt sig av vatten och luft med hjälp av solljus.',
    TABELL('Trädet i krukan', ['Tid','Trädet','Torr jord'], [['Start','1 kg','40 kg'],['Efter fem år','12 kg','nästan 40 kg']])),
  V('Vad är en rimlig förklaring till att lingonriset växer sämre i den norra dungen?', 'Mindre näring kommer tillbaka till jorden.',
    [['Löven på marken skrämmer bort lingonen.','I vilken dunge ligger löven kvar? Hur mår lingonriset där?'],['Det finns för många gråsuggor i dungen.','I vilken dunge kryper gråsuggorna? Hur mår lingonriset där?']],
    ['Vad händer med löven i den norra dungen?','Tänk på vad löven blir till i den södra dungen.'],
    'När löven körs bort har nedbrytarna mindre att arbeta med. Då blir det mindre ny näring i jorden.', KRATTA),
  V('Klassen tror att krattningen är orsaken till skillnaden. Vad behöver de ta reda på för att bli säkrare?', 'Om dungarna får lika mycket sol',
    [['Om vagnen kör fort eller sakta','Vagnens fart ändrar inte vad som växer. Vad behöver lingonriset?'],['Vad klassen gissade från början','En gissning ändrar inte vad som växer. Vad behöver lingonriset?']],
    ['Kan något annat än löven vara olika i dungarna?','Tänk på allt en växt behöver.'],
    'Om den norra dungen är mörkare kan det också ge glesare lingonris. Då beror skillnaden kanske inte bara på krattningen.', KRATTA),
  V('Jämför figuren med kedjan hassel – skogssork – kattuggla. Vad visar figuren som kedjan inte visar?', 'Att sorken äter mer än en sorts växt',
    [['Att ugglan äter skogssorken','Det syns i kedjan också. Hur många pilar går till sorken i figuren?'],['Att sorken äter av hasseln','Det syns i kedjan också. Vilka fler pilar har figuren?']],
    ['Vilka pilar finns i figuren men inte i kedjan?','Titta på pilarna som går till skogssorken.'],
    'I figuren går en pil från lingon till sorken. Djur äter ofta flera saker. Därför säger näringsväven mer än en enda kedja.', VAV),
  V('Några forskare räknar sorkar och ugglans ungar i en skog. Vad visar tabellen?', 'Många sorkar och många ungar samma år',
    [['Många sorkar och få ungar samma år','Titta på år 2. Är båda talen stora eller små?'],['Lika många ungar vartenda år','Läs kolumnen med ungar uppifrån och ner. Är talen lika?']],
    ['Vilket år fanns det flest sorkar? Hur många ungar fanns då?','Jämför år 2 med år 3.'],
    'År 2 är båda talen störst och år 3 är båda minst. Sorkarna är ugglans mat. Med mer mat kan den föda upp fler ungar.',
    TABELL('Sorkar och ugglor', ['År','Sorkar','Ugglans ungar'], [['År 1','40','2'],['År 2','90','5'],['År 3','15','0'],['År 4','45','2']])),
  O('Tänk dig en dunge där alla nedbrytare försvinner. Ordna det som händer.', ['Växterna får mindre näring ur jorden.','Döda löv blir liggande i högar.','Djuren som äter växter får mindre mat.'], 'BAC',
    ['Vad gör nedbrytarna i vanliga fall?','Börja med löven på marken. Gå sedan till växterna och sist till djuren.'],
    'Löven blir liggande (B). Då kommer ingen ny näring till jorden och växterna får mindre (A). När växterna blir färre får djuren mindre mat (C).', 'Vad ändras direkt när ingen bryter ner löven?'),
  V('Noah har ritat en näringskedja. Pilen ska betyda ”äts av”. Vad har blivit fel?', 'Pilarna pekar åt fel håll.',
    [['Ugglan äter inte sorkar.','Sorkar är viktig mat för ugglan. Vad säger Noahs pil mellan dem?'],['Hasseln ska inte vara med.','En näringskedja börjar med en växt. Vad säger Noahs pilar?']],
    ['Vad säger pilen från kattugglan om du läser den högt?','Läs så här: ”… äts av …”. Stämmer det?'],
    'Noahs figur säger att ugglan äts av sorken. Pilarna ska gå från hasseln till sorken och från sorken till ugglan.', FELKEDJA)
];

/* ---------- Del 2: Känn igen träd och växter ---------- */
const NYCKEL = TABELL('Nyckel till fem träd i parken', ['Fråga','Ja','Nej'], [
  ['1. Har trädet barr?','Gå till 2','Gå till 3'],['2. Sitter barren två och två?','Tall','Gran'],
  ['3. Är bladet delat i småblad?','Ask','Gå till 4'],['4. Har bladet ett litet hack i toppen?','Klibbal','Lind']]);
const BLOMNYCKEL = TABELL('Nyckel till fyra blommor', ['Fråga','Ja','Nej'], [
  ['1. Är blomman gul?','Maskros','Gå till 2'],['2. Sitter många små blommor i en boll?','Vitklöver','Gå till 3'],['3. Är blomman blå?','Blåsippa','Vitsippa']]);
/* Två kvistar: A med korta barr ett och ett, B med långa barr i par */
const KVISTAR = (() => { let s = '<line x1="70" y1="40" x2="70" y2="190" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line x1="220" y1="40" x2="220" y2="190" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>';
  const l = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;
  for (let y = 50; y <= 182; y += 11) s += l(70, y, 48, y - 9) + l(70, y + 5, 92, y - 4);
  for (let y = 72; y <= 184; y += 36) s += l(220, y, 168, y - 30) + l(220, y, 164, y - 17) + l(220, y - 14, 272, y - 44) + l(220, y - 14, 276, y - 31);
  return { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Två kvistar med barr. Kvist A har korta barr som sitter ett och ett. Kvist B har långa barr som sitter två och två."><text x="70" y="18" text-anchor="middle">Kvist A</text><text x="220" y="18" text-anchor="middle">Kvist B</text>${s}</svg>` }; })();
/* Ett blad med fyra par småblad och ett i toppen, på ett gemensamt skaft */
const SMABLAD = (() => { const e = (x, y, v) => `<ellipse cx="${x}" cy="${y}" rx="33" ry="11" transform="rotate(${v} ${x} ${y})" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.8"/>`; let s = '<line x1="150" y1="225" x2="150" y2="66" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
  for (const y of [70, 102, 134, 166]) s += e(118, y, 18) + e(182, y, -18);
  return { figure:`<svg viewBox="0 0 300 235" role="img" aria-label="Ett skaft med avlånga delar. Fyra delar sitter på vänster sida, fyra på höger sida och en i toppen.">${s}${e(150, 36, 90)}</svg>` }; })();
const FICKA = TEXT('Lövet i jackfickan',
  'Elias hittar ett gammalt löv i jackfickan. Lövet är nästan runt. Kanten har små vågor. Skaftet är långt och platt.',
  'Elias håller i skaftet och blåser. Lövet fladdrar hit och dit.',
  'Då minns Elias träden vid busshållplatsen. Deras löv rasslade och darrade, fast det nästan inte blåste. Där måste lövet ha fastnat i fickan.');
const GRONT = TEXT('Vad är det för träd?',
  'Det är januari. Maja och Omar tittar på ett högt träd vid skolan.',
  '– Det är en gran, säger Maja. Trädet är grönt fast det är vinter.',
  '– Jag tror att det är en tall, säger Omar.',
  'Omar tar upp en kvist som ligger på marken. Barren är långa. De sitter två och två. Maja tittar upp. Högt uppe är stammen orange. De bestämmer sig för att hämta en nyckel och pröva kvisten tillsammans.');

const T1 = [
  V('Tallens barr sitter två och två. Vilken kvist kommer från en tall?', 'Kvist B',
    [['Kvist A','Titta där barren sitter fast. Sitter de ett och ett eller i par?'],['Båda kvistarna','Jämför kvistarna. Sitter barren likadant på dem?']],
    ['Hur sitter barren fast på varje kvist?','Leta efter barr som sitter ihop i par.'],
    'På kvist B sitter barren två och två och är långa. Så är det på tallen. Kvist A liknar en gran.', KVISTAR),
  V('Amiras löv är inte ett barr. Bladet är delat i småblad. Vilket träd leder nyckeln till?', 'Ask',
    [['Lind','Svaret på fråga 3 är ja för Amiras löv. Vart leder ja?'],['Gran','Granen har barr. Vad svarar Amira på fråga 1?']],
    ['Vad blir svaret på fråga 1?','Gå dit svaret visar. Läs sedan den frågan.'],
    'Fråga 1: nej, gå till 3. Fråga 3: ja. Där står ask.', NYCKEL),
  T('Tall och gran har smala, spetsiga blad. Vad kallas sådana blad?', 'barr', ['ett barr','barren','barrblad'],
    [['kottar','Kottarna bär fröna. Vad kallas de smala, gröna bladen?'],['barrträd','Det är trädet som heter så. Vad kallas själva bladen?']],
    ['Vad brukar ligga på golvet under en julgran?','Ordet finns också i början av namnet på hela trädgruppen.'],
    'De kallas barr. Träd med barr heter barrträd.', 'Tänk på en julgran. Vad faller av den?'),
  V('Lönnens blad ser ut som en hand med utspärrade fingrar. Vad kallas ”fingrarna” på bladet?', 'Flikar',
    [['Skaft','Skaftet håller fast bladet vid grenen. Vad kallas delarna som sticker ut?'],['Småblad','Småblad är helt skilda från varandra. Lönnens delar sitter ihop. Vad kallas de då?']],
    ['Sitter delarna ihop i mitten?','Delarna sticker ut mellan djupa hack i kanten.'],
    'Delar som sticker ut mellan djupa hack kallas flikar. De sitter ihop, så lönnens blad är ett enda blad.'),
  V('Vilken fråga passar bäst i en nyckel?', 'Har bladet en sågad kant?',
    [['Är bladet vackert?','Alla tycker inte lika. Vilken fråga får samma svar av alla som tittar?'],['Vad är det för blad?','Det är det du vill ta reda på. Vilken fråga går att svara ja eller nej på?']],
    ['Vilken fråga kan du svara ja eller nej på genom att titta?','Alla som ser bladet ska kunna ge samma svar.'],
    'Kanten går att se. Alla kan svara ja eller nej och få samma svar.'),
  N('Omar har en kvist med barr. Omar börjar på fråga 1 i nyckeln. Vilken fråga ska Omar gå till sedan?', 2,
    [[3,'Dit går man om svaret är nej. Har Omars kvist barr?'],[4,'Den frågan handlar om breda blad. Vad är svaret på fråga 1?'],[1,'Där är Omar redan. Vad svarar Omar, och vart leder svaret?']],
    ['Är svaret på fråga 1 ja eller nej?','Läs på raden för fråga 1. Titta i rätt kolumn.'],
    'Kvisten har barr, så svaret är ja. Under ”Ja” står det ”Gå till 2”.', { ...NYCKEL, instr:'Skriv frågans nummer.' }),
  O('Hur använder man en nyckel? Ordna stegen.', ['Jag svarar ja eller nej.','Jag läser den första frågan.','Jag går dit svaret visar.'], 'BAC',
    ['Vad måste du göra innan du kan svara?','Tänk: läsa, svara, gå vidare.'],
    'Först läser du frågan (B). Sedan svarar du (A). Svaret visar vart du ska gå (C).', 'Kan du svara på en fråga som du inte har läst?'),
  V('Vilket av träden i tabellen är ett barrträd?', 'Gran',
    [['Lönn','Lönnens blad är breda. Vilket träd har smala, spetsiga blad?'],['Asp','Aspens blad är runda. Vilket träd har smala, spetsiga blad?']],
    ['Vad har ett barrträd för sorts blad?','Läs kolumnen om bladen, en rad i taget.'],
    'Granen har barr. Lönn och asp har breda blad och är lövträd.',
    TABELL('Tre träd', ['Träd','Bladen'], [['Lönn','breda, med spetsiga flikar'],['Gran','korta, smala och vassa'],['Asp','nästan runda']])),
  V('Vad visar figuren?', 'Ett sammansatt blad',
    [['Ett blad med flikar','Flikar sitter ihop med varandra. Gör delarna i figuren det?'],['En kvist med barr','Barr är smala som nålar. Hur breda är delarna i figuren?']],
    ['Sitter delarna ihop, eller är de skilda från varandra?','Alla delarna sitter på samma skaft. Vad kallas ett blad som är delat så?'],
    'Bladet är delat i småblad på ett gemensamt skaft. Det kallas ett sammansatt blad. Rönn och ask har sådana.', SMABLAD)
];
const T2 = [
  V('Hiba ser en vit blomma på våren. Den sitter ensam på sin stjälk. Vilken växt leder nyckeln till?', 'Vitsippa',
    [['Vitklöver','Den leder ja på fråga 2 till. Hur många blommor sitter på stjälken?'],['Blåsippa','Den leder ja på fråga 3 till. Vilken färg har Hibas blomma?']],
    ['Vad blir svaret på fråga 1?','Svara på en fråga i taget och följ svaren neråt.'],
    'Fråga 1: nej, den är inte gul. Fråga 2: nej, den sitter ensam. Fråga 3: nej, den är inte blå. Då är det en vitsippa.', BLOMNYCKEL),
  V('Vilka frågor går man igenom för att komma till klibbal?', '1, 3 och 4',
    [['1, 2 och 4','Fråga 2 handlar om barr. Har klibbalen barr?'],['1, 2, 3 och 4','Man läser bara frågorna som svaren leder till. Vart leder nej på fråga 1?']],
    ['Har klibbalen barr eller breda blad?','Börja på fråga 1. Skriv upp varje fråga som du kommer till.'],
    'Klibbalen har inte barr. Nej på fråga 1 leder till fråga 3. Nej på fråga 3 leder till fråga 4. Fråga 2 hoppar man över.', NYCKEL),
  V('Vilket träd kommer Elias löv troligen från?', 'Asp',
    [['Ek','Ekens blad har rundade flikar. Vilken form har Elias löv?'],['Rönn','Rönnens blad är delat i småblad. Vilken form har Elias löv?']],
    ['Vilken form har lövet, och hur ser skaftet ut?','Stryk de träd som har småblad eller flikar.'],
    'Runda blad med långa, platta skaft som darrar i vinden är typiskt för aspen.', FICKA),
  V('Varför fladdrar lövet så mycket när Elias blåser?', 'Skaftet är långt och platt.',
    [['Lövet är gammalt och torrt.','Löven på träden vid busshållplatsen fladdrade också. Vad har de gemensamt med Elias löv?'],['Kanten har små vågor.','Lövet rör sig där det sitter fast. Vilken del är det?']],
    ['Vilken del av lövet böjer sig när det blåser?','Läs hur delen som Elias håller i ser ut.'],
    'Ett långt, platt skaft böjer sig vid minsta vind. Därför darrar aspens löv.', FICKA),
  V('Klibbalen har små bruna ”kottar” på grenarna. Ändå är den ett lövträd. Hur vet man det?', 'Den har breda blad, inte barr.',
    [['Den har kottar, precis som granen.','Då skulle den ju räknas till barrträden. Vad ska man titta på i stället?'],['Den växer ofta nära vatten.','Olika sorters träd kan växa vid vatten. Vad ska man titta på i stället?']],
    ['Vad är skillnaden mellan ett lövträd och ett barrträd?','Titta på bladen i stället för på frukten.'],
    'Det är bladen som avgör. Klibbalen har breda, runda blad och är ett lövträd.'),
  V('Det är februari. Parken är full av kala träd. Vad kan hjälpa dig att känna igen en ask?', 'De stora, svarta knopparna',
    [['De delade gröna bladen','Finns det blad på asken i februari? Vad finns kvar på kvistarna?'],['Den gula färgen på löven','Löven har fallit i februari. Vad finns kvar på kvistarna?']],
    ['Vilka delar av trädet finns kvar på vintern?','Titta på det som sitter ytterst på kvistarna.'],
    'Askens knoppar sitter på kvistarna hela vintern. De är stora och svarta.'),
  N('Figuren visar ett sammansatt blad. Hur många småblad har det?', 9,
    [[8,'Du har räknat dem på sidorna. Sitter det något i toppen också?'],[4,'Du har räknat paren. Hur många småblad är det i ett par?'],[1,'Det är ett blad, men frågan gäller delarna. Hur många är de?']],
    ['Hur många småblad sitter på varje sida?','Räkna båda sidorna och toppen.'],
    'Det är 4 på vänster sida, 4 på höger sida och 1 i toppen. 4 + 4 + 1 = 9.', SMABLAD),
  V('Du vill skilja björk och rönn åt. Vilken fråga fungerar?', 'Är bladet delat i småblad?',
    [['Har kanten små tänder?','Läs den kolumnen. Får träden olika svar?'],['Har trädet barr?','Båda är lövträd. Får de olika svar på den frågan?']],
    ['På vilken fråga får träden olika svar?','Jämför raderna i tabellen. Leta efter det som inte är lika.'],
    'Rönnens blad är delat i småblad, men inte björkens. Då får de olika svar. På de andra frågorna får båda samma svar.',
    TABELL('Björk och rönn', ['Träd','Kanten','Bladet'], [['Björk','små tänder','helt'],['Rönn','små tänder','delat i småblad']])),
  V('Sara har ett löv från en lind. Sara råkar svara ja på fråga 1. Vad händer?', 'Nyckeln leder till fel träd.',
    [['Nyckeln leder till lind ändå.','Följ ja på fråga 1. Vilka träd kan man hamna på då?'],['Nyckeln rättar det i fråga 2.','Läs fråga 2. Handlar den om breda blad?']],
    ['Vart leder ja på fråga 1?','Se vilka namn som finns på raden för fråga 2.'],
    'Ja leder till fråga 2, och där finns bara tall och gran. Därför är det bra att titta noga och börja om ifall svaret verkar konstigt.', NYCKEL)
];
const T3 = [
  V('Lärken är ett träd med mjuka barr. Barren blir gula och faller av på hösten. Noah säger: ”Då är lärken ett lövträd.” Vad har Noah missat?', 'Det är bladens form som avgör.',
    [['Lärken är grön hela vintern.','Läs om lärkens höst en gång till. Vad händer med barren?'],['Alla barrträd tappar allt på hösten.','Tänk på granen på vintern. Har den barr kvar?']],
    ['Vad menas med ett barrträd?','Fundera på vad lärken har på grenarna under sommaren.'],
    'Ett barrträd är ett träd med barr. Lärken har barr och är ett barrträd, även om barren faller av på hösten.'),
  V('Pröva ett löv från en rönn i nyckeln. Rönnens blad är delat i småblad. Vad händer?', 'Nyckeln säger ask fast det är en rönn.',
    [['Nyckeln säger rönn och det stämmer.','Leta efter namnet rönn i nyckeln. Finns det där?'],['Nyckeln säger lind fast det är en rönn.','Vad svarar du på fråga 3? Vart leder det svaret?']],
    ['Vilka träd finns med i nyckeln?','Svara på fråga 1 och fråga 3. Läs namnet du kommer till.'],
    'Nyckeln är gjord för fem träd och rönnen är inte med. Då kan den ge ett namn som inte stämmer.', NYCKEL),
  V('Du vill lägga till rönn i nyckeln. Vilken ny fråga skiljer den från asken?', 'Är knopparna svarta?',
    [['Är bladet delat i småblad?','Titta i tabellen. Vad svarar de två träden på den frågan?'],['Har trädet breda blad?','Båda är lövträd. Får de olika svar på frågan?']],
    ['Vad är olika hos de två träden?','En bra fråga ger ja för det ena trädet och nej för det andra.'],
    'Askens knoppar är svarta. Rönnens är mörkt lila och håriga. Den frågan ger olika svar. Bladen är delade hos båda.',
    TABELL('Ask och rönn', ['Träd','Bladet','Knopparna'], [['Ask','delat i småblad','svarta'],['Rönn','delat i småblad','mörkt lila, med grå hår']])),
  V('Vilken första fråga delar de fyra träden i två lika stora grupper?', 'Har trädet barr?',
    [['Har bladet små tänder?','Räkna hur många träd som får ja. Blir grupperna lika stora?'],['Har trädet några blad?','Barr är också blad. Hur många träd skulle svara nej?']],
    ['Hur många träd svarar ja på varje fråga?','Fyra träd i två lika stora grupper blir två i varje.'],
    'Tall och gran svarar ja. Björk och ek svarar nej. Det blir två i varje grupp. Då räcker det med en fråga till för varje grupp.',
    TABELL('Fyra träd', ['Träd','Sorts blad','Små tänder i kanten'], [['Tall','barr','nej'],['Gran','barr','nej'],['Björk','breda','ja'],['Ek','breda','nej']])),
  V('Vem har det starkaste skälet?', 'Omar, för barren sitter i par.',
    [['Maja, för trädet är grönt i januari.','Vilka barrträd är gröna på vintern? Är det bara granen?'],['Ingen, för alla barrträd ser lika ut.','Jämför tallens och granens barr. Hur sitter de?']],
    ['Vilket av skälen passar bara på ett av träden?','Pröva varje skäl på både tall och gran.'],
    'Granens barr sitter ett och ett. Tallens sitter två och två. Omars skäl skiljer träden åt. Den orange stammen passar också på tallen.', GRONT),
  V('Varför räcker inte Majas skäl?', 'Tallen är också grön på vintern.',
    [['Granen är brun på vintern.','Tänk på granar i snö. Vilken färg har de?'],['Det går inte att se färger i januari.','Maja ser ju att trädet är grönt. Vilka andra träd är det?']],
    ['Vilka träd är gröna i januari?','Ett skäl är starkt om det bara passar på ett av träden.'],
    'Både tall och gran har gröna barr på vintern. Därför visar färgen inte vilket av träden det är.', GRONT),
  V('Två löv har fallit från samma lind. Det ena är stort som en hand. Det andra är hälften så stort. Vad är det dåligt att fråga om i en nyckel?', 'Hur stort bladet är',
    [['Hur bladets kant ser ut','Ändras kanten för att lövet är litet? Vad är det som skiljer löven åt?'],['Om bladet är delat','Är lindens små löv delade? Vad är det som skiljer löven åt?']],
    ['Vad är olika på löven fast de kommer från samma träd?','Frågan ska ge samma svar för alla löv från trädet.'],
    'Storleken kan vara olika på samma träd. Form och kant är säkrare att fråga om.'),
  V('Liam har ett löv från en lind. Bladet är helt. Liam skriver: ”Fråga 1: nej. Fråga 3: ja. Det är en ask.” Var blev det fel?', 'På fråga 3',
    [['På fråga 1','Har linden barr? Vad ska svaret på fråga 1 vara?'],['På fråga 4','Kom Liam till fråga 4? Vilka frågor har Liam skrivit upp?']],
    ['Vad är rätt svar på varje fråga för en lind?','Kontrollera Liams svar ett i taget med nyckeln.'],
    'Lindens blad är inte delat i småblad. Svaret på fråga 3 ska vara nej. Då kommer Liam till fråga 4 och sedan till lind.', NYCKEL),
  T('Hiba svarar nej på alla frågor som nyckeln leder till. Vilket träd kommer Hiba fram till?', 'lind', ['linden','en lind'],
    [['gran','Till fråga 2 kommer man bara med ja på fråga 1. Vart leder nej?'],['ask','Dit leder ja på fråga 3. Vart leder nej?'],['klibbal','Dit leder ja på fråga 4. Vart leder nej?'],['tall','Dit kommer man med två ja. Vart leder nej på fråga 1?']],
    ['Vart leder nej på fråga 1?','Följ kolumnen ”Nej”, men hoppa bara dit den visar.'],
    'Nej på fråga 1 leder till 3. Nej på fråga 3 leder till 4. Nej på fråga 4 ger lind.', 'Börja på fråga 1. Vad står det under ”Nej”?', { ...NYCKEL, instr:'Skriv trädets namn.' })
];

omrade({ arskurs:'4', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:'biologi-ak4-livet-i-en-skogsdunge', spar:1, uppgift:S1[0] },
    { del:'biologi-ak4-kann-igen-trad', spar:1, uppgift:T1[0] },
    { del:'biologi-ak4-livet-i-en-skogsdunge', spar:1, uppgift:S1[3] },
    { del:'biologi-ak4-kann-igen-trad', spar:2, uppgift:T2[1] },
    { del:'biologi-ak4-livet-i-en-skogsdunge', spar:2, uppgift:S2[0] },
    { del:'biologi-ak4-kann-igen-trad', spar:2, uppgift:T2[7] },
    { del:'biologi-ak4-livet-i-en-skogsdunge', spar:3, uppgift:S3[1] },
    { del:'biologi-ak4-kann-igen-trad', spar:3, uppgift:T3[7] }
  ],
  delar:{
    'biologi-ak4-livet-i-en-skogsdunge':{
      titel:'Livet i en skogsdunge',
      forklaring:[
        'En skogsdunge är en liten skog. Där lever många [[arter|art]]: växter, djur och svampar. De behöver varandra. Tillsammans med mark, vatten och luft bildar de ett [[ekosystem]].',
        'Växterna är [[producenter|producent]]. De gör sin egen näring med solljus. Djuren är [[konsumenter|konsument]]. De äter växter eller andra djur.',
        '[[Nedbrytare|nedbrytare]] är till exempel svampar, maskar och gråsuggor. De gör döda växter och djur till jord med ny näring.',
        'En [[näringskedja]] visar vem som äts av vem. Många kedjor som hänger ihop är en [[näringsväv]]. Under marken kan [[svamptrådar]] och träd också hjälpa varandra.'
      ],
      exempel:{ titel:'Exempel: ekollonet', steg:[
        'Jag undrar hur ek, nötskrika och hök hänger ihop.',
        'Eken gör sin egen näring med solljus. Den är producent och kommer först.',
        'Nötskrikan är en fågel som äter ekollon. Den är konsument.',
        'Höken kan ta nötskrikan. Den är också konsument.',
        'Kedjan blir: ek → nötskrika → hök. Pilen betyder ”äts av”.',
        'När eken släpper löv tar nedbrytarna hand om dem. Då kommer näring tillbaka till jorden.'
      ] },
      ord:{
        'art':'En sorts växt, djur eller svamp.',
        'ekosystem':'Allt levande på en plats, tillsammans med mark, vatten, luft och ljus.',
        'producent':'En växt eller alg som gör sin egen näring med solljus.',
        'konsument':'Ett djur som äter växter eller andra djur.',
        'nedbrytare':'Djur, svampar och bakterier som gör döda växter och djur till jord.',
        'näringskedja':'En rad som visar vem som äts av vem.',
        'näringsväv':'Många näringskedjor som hänger ihop.',
        'svamptrådar':'Svampens tunna trådar. De växer i jord eller i död ved.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Jämför en producent och en nedbrytare i skogsdungen. Förklara hur de har nytta av varandra. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad en producent gör.','Jag skriver vad en nedbrytare gör.','Jag ger exempel på en av varje.','Jag förklarar hur de har nytta av varandra.'],
        exempel:'En producent gör sin egen näring med solljus. Ett exempel är …',
        modell:{
          1:'En björk är en producent. Den gör sin egen näring med solljus. En gråsugga är en nedbrytare och äter döda löv. Björken får ny näring ur jorden, och gråsuggan får löv att äta.',
          2:'En producent gör sin egen näring med solljus. Det gör till exempel lingonriset. En nedbrytare, till exempel en svamp, lever av döda växter. När lingonriset släpper gamla blad får svampen mat. Svampen gör bladen till jord med näring som lingonriset kan ta upp.',
          3:'Hasseln är en producent, för den gör sin egen näring med solljus. Daggmasken är en nedbrytare och lever av döda växtdelar. Den behöver alltså hasselns löv. Hasseln behöver också daggmasken, eftersom näringen i löven annars skulle ta lång tid att komma tillbaka till jorden. Därför går näringen runt i dungen.'
        }
      }
    },
    'biologi-ak4-kann-igen-trad':{
      titel:'Känn igen träd och växter',
      forklaring:[
        'Du kan känna igen många växter genom att titta noga. Att veta namnen på växter och djur kallas [[artkunskap]].',
        '[[Barrträd|barrträd]] har [[barr]]. Tallens barr är långa och sitter två och två. Granens barr är korta och sitter ett och ett. [[Lövträd|lövträd]] har breda blad.',
        'Titta på bladets form, kant och [[skaft]]. Har det [[flikar|flik]]? Är kanten [[sågad|sågad kant]]? Är det ett [[sammansatt blad]]?',
        'En [[nyckel]] ställer en fråga i taget. Du svarar ja eller nej och följer svaret. Till slut är ett namn kvar.'
      ],
      exempel:{ titel:'Exempel: en nyckel till tre träd', steg:[
        'Fråga 1: Har trädet barr? Ja: gran. Nej: gå till fråga 2.',
        'Fråga 2: Är bladet delat i småblad? Ja: rönn. Nej: björk.',
        'Jag har ett löv som är format som en trekant. Kanten är sågad.',
        'Fråga 1: Nej, det är inget barr. Jag går till fråga 2.',
        'Fråga 2: Nej, bladet är helt. Då säger nyckeln björk.',
        'Jag tittar på trädet. Barken är vit. Det passar med björk.'
      ] },
      ord:{
        'artkunskap':'Att känna igen växter, djur och svampar och veta vad de heter.',
        'barrträd':'Träd med barr, till exempel tall och gran.',
        'lövträd':'Träd med breda blad, till exempel björk, ek och asp.',
        'barr':'Smala, spetsiga blad.',
        'skaft':'Den smala delen som håller fast bladet vid kvisten.',
        'flik':'En del av bladet som sticker ut mellan två djupa hack.',
        'sågad kant':'Kanten har små tänder, som en såg.',
        'sammansatt blad':'Ett blad som är delat i flera småblad på samma skaft.',
        'nyckel':'Frågor med ja eller nej som leder till ett namn.'
      },
      antal:8,
      spar:{ 1:T1, 2:T2, 3:T3 },
      skriv:{
        uppgift:'Jämför en gran och en björk. Förklara hur man kan skilja dem åt på sommaren och på vintern. Skriv 3–5 meningar.',
        checklista:['Jag skriver om granens barr.','Jag skriver om björkens blad.','Jag skriver om både sommar och vinter.','Jag använder ordet barrträd eller lövträd.'],
        exempel:'Granen är ett barrträd. Barren är …',
        modell:{
          1:'Granen är ett barrträd med korta barr. Björken är ett lövträd med breda blad. På sommaren tittar jag på bladen. På vintern är granen grön, men björken har inga blad.',
          2:'Granen är ett barrträd. Barren är korta och sitter ett och ett. Björken är ett lövträd, och bladen har en sågad kant. På sommaren skiljer jag dem åt på bladen. På vintern är granen grön, men björken är kal.',
          3:'På sommaren tittar jag på bladen. Granen är ett barrträd med korta barr som sitter ett och ett, och björken är ett lövträd med breda, sågade blad. På vintern har björken tappat sina blad, men granen har barren kvar. Då kan jag också titta på barken, eftersom björkens bark är vit och granens är brun. Barken går att använda hela året.'
        }
      }
    }
  } });
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 4: Kropp och hälsa. Fakta kontrollerade mot 1177 2026-12-24. */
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

/* Enkel kropp framifrån med fem numrerade organ. Ingen ansiktsform, inget kön. */
const KROPP = (() => { const f = 'style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.8"';
  /* strecket slutar vid cirkelns kant */
  const nr = (n, x, y, x2, y2) => { const d = 12 / Math.hypot(x2 - x, y2 - y); return `<line x1="${x}" y1="${y}" x2="${(x2 - (x2 - x) * d).toFixed(1)}" y2="${(y2 - (y2 - y) * d).toFixed(1)}" stroke="currentColor" stroke-width="1.2"/><circle cx="${x2}" cy="${y2}" r="12" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x2}" y="${y2 + 5}" text-anchor="middle">${n}</text>`; };
  return { figure:`<svg viewBox="0 0 300 270" role="img" aria-label="En kropp framifrån med fem numrerade organ. Nummer 1 sitter i huvudet. Nummer 2 är två stora organ, ett på varje sida i bröstet. Nummer 3 är ett litet organ mellan dem. Nummer 4 är en rundad påse under bröstet. Nummer 5 är ett långt, veckat rör längst ner i magen.">
<path d="M136 66 V78 Q100 82 96 104 V240 Q96 258 112 258 H188 Q204 258 204 240 V104 Q200 82 164 78 V66" fill="none" stroke="currentColor" stroke-width="2.2"/><ellipse cx="150" cy="38" rx="27" ry="32" fill="none" stroke="currentColor" stroke-width="2.2"/>
<ellipse cx="150" cy="27" rx="19" ry="14" ${f}/><path d="M142 98 Q112 98 110 150 Q124 160 142 148 Z" ${f}/><path d="M158 98 Q188 98 190 150 Q176 160 158 148 Z" ${f}/>
<path d="M152 122 Q142 116 141 128 Q142 142 157 152 Q170 140 167 127 Q161 116 152 122 Z" ${f}/><path d="M154 162 Q160 172 174 166 Q188 168 182 184 Q172 200 150 192 Q160 182 154 162 Z" ${f}/>
<path d="M118 206 H178 Q188 206 188 213 Q188 220 178 220 H122 Q112 220 112 227 Q112 234 122 234 H178 Q188 234 188 241 Q188 248 178 248 H140" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
${nr(1, 166, 27, 240, 27)}${nr(2, 114, 130, 50, 112)}${nr(3, 164, 134, 250, 118)}${nr(4, 180, 178, 250, 180)}${nr(5, 114, 227, 50, 220)}</svg>` }; })();
const SARA = STAPLAR('Saras puls', 'slag på en minut', 150, 50, [['läser',80],['rullar sakta',100],['rullar fort',140]]);
const NOAH = TABELL('Noahs puls', ['När?','Slag på en minut'], [['Före hopprepet','82'],['Direkt efter hopprepet','138'],['Fem minuter senare','88']]);
const RESA = TEXT('Pannkakans resa',
  'Liam tuggar på en pannkaka. Tänderna mosar den och Liam sväljer. Maten åker ner till magsäcken.',
  'Där knådas maten och blandas med magsaft. Den blir som en tunn gröt.',
  'Sedan kommer tunntarmen. Det är ett smalt rör som ligger i många veck. Tunntarmen tar upp näring ur maten. Näringen går över till blodet och följer med det runt i kroppen.',
  'Det som blir kvar går vidare till tjocktarmen. Den tar upp vatten.');

const K1 = [
  V('Amira läser en rolig serie och skrattar. Vilket organ förstår skämtet?', 'Hjärnan',
    [['Levern','Levern arbetar med blodet. Vilket organ tänker?'],['Magsäcken','Magsäcken arbetar med maten. Vilket organ tänker?']],
    ['Vilket organ använder du när du tänker?','Organet sitter i huvudet.'],
    'Hjärnan tolkar det Amira ser och läser. Den styr också munnen när Amira skrattar.'),
  N('Vilket nummer i figuren visar lungorna?', 2,
    [[1,'Nummer 1 sitter i huvudet. Var hamnar luften när man andas in?'],[3,'Nummer 3 pumpar blod. Vilka organ är större och sitter på var sin sida om det?'],[4,'Nummer 4 är en påse för mat. Var hamnar luften?'],[5,'Nummer 5 är ett långt rör. Var hamnar luften?']],
    ['Var i kroppen hamnar luften när man andas in?','Leta efter två stora organ som sitter bredvid varandra.'],
    'Lungorna sitter i bröstet, en på varje sida. De har nummer 2.', { ...KROPP, instr:'Skriv numret.' }),
  V('Elias håller två fingrar på handleden och känner små slag. Vilket organ gör att det slår där?', 'Hjärtat',
    [['Lungorna','Lungorna arbetar med luften. Vilket organ trycker runt blodet?'],['Njurarna','Njurarna renar blodet. Vilket organ trycker runt det?']],
    ['Vad är det som rör sig i handleden?','Varje slag är blod som trycks fram. Vad är det som trycker?'],
    'Hjärtat pumpar blodet genom kroppen. Slagen man känner kallas puls.'),
  O('Hur går maten genom kroppen? Ordna från början till slut.', ['Tunntarmen','Magsäcken','Munnen','Tjocktarmen'], 'CBAD',
    ['Var börjar du när du äter?','Den smala tarmen kommer före den tjocka.'],
    'Maten går från munnen (C) till magsäcken (B). Sedan kommer tunntarmen (A) och sist tjocktarmen (D).', 'Var stoppar du in maten? Vart går den när du sväljer?'),
  V('Noah dricker vatten. Efter en stund behöver Noah kissa. Vilket organ har gjort urinen?', 'Njurarna',
    [['Lungorna','Läs raden om lungorna. Vad arbetar de med?'],['Levern','Levern renar också blodet. Men vad gör den mer? Läs raden igen.']],
    ['På vilken rad står ordet urin?','Läs vad varje organ gör.'],
    'Njurarna renar blodet och gör urin. I urinen finns sådant som kroppen vill bli av med.',
    TABELL('Organens jobb', ['Organ','Jobb'], [['Lungorna','tar in syre'],['Levern','renar blodet och gör galla'],['Njurarna','renar blodet och gör urin']])),
  T('Hjärtat, hjärnan och levern har var sitt jobb. Vad kallas sådana delar av kroppen?', 'organ', ['ett organ','organen','organer'],
    [['muskler','Hjärtat är en muskel, men inte levern. Vilket ord passar på alla tre?'],['kroppsdelar','Det är de också. Vilket ord används om delar inuti som har ett eget jobb?']],
    ['Vad har hjärtat, hjärnan och levern gemensamt?','Ordet börjar på o och har fem bokstäver.'],
    'En del av kroppen som har ett eget jobb kallas ett organ.', 'Ordet börjar på o. Vilket kan det vara?'),
  V('Vad händer i bröstet när man andas in?', 'Lungorna fylls med luft.',
    [['Magsäcken fylls med luft.','Magsäcken är till för mat. Vart ska luften?'],['Hjärtat fylls med luft.','Hjärtat är fullt av blod. Vart ska luften?']],
    ['Vilket organ tar emot luften?','Bröstet blir lite större. Vad är det som växer där inne?'],
    'Luften går ner i lungorna, och de blir större. Där tar kroppen in syre.'),
  V('Hiba har skrivit om tre organ. Vilken rad har blivit fel?', 'Raden om hjärtat',
    [['Raden om hjärnan','Hjärnan styr kroppen. Stämmer den raden?'],['Raden om tunntarmen','Tunntarmen skickar näring till blodet. Stämmer den raden?']],
    ['Vilket jobb har varje organ?','Gå igenom en rad i taget. Vilken rad har fått ett annat organs jobb?'],
    'Hjärtat pumpar blod. Det är magsäcken och tarmarna som arbetar med maten.',
    TABELL('Hibas tabell', ['Organ','Jobb'], [['Hjärnan','styr kroppen'],['Hjärtat','knådar maten'],['Tunntarmen','tar upp näring']])),
  V('Omar har ätit ett päron. Var blandas päronet med magsaft?', 'I magsäcken',
    [['I lungorna','Dit ska bara luft. Vart kommer maten när man har svalt?'],['I tjocktarmen','Dit kommer maten sist. Vart kommer den när man nyss har svalt?']],
    ['Vart kommer maten först när man har svalt?','Organet ser ut som en påse.'],
    'Magsäcken knådar maten och blandar den med magsaft. Då blir den som en tunn gröt.')
];
const K2 = [
  V('Sara använder rullstol. Diagrammet visar Saras puls. Varför slår hjärtat fortast när Sara rullar fort?', 'Armarnas muskler behöver mer syre.',
    [['Hjärtat får ta över lungornas jobb.','Lungorna arbetar också mer. Vad är det Saras armar gör?'],['Blodet behövs inte i armarna då.','Armarna arbetar hårt. Vad behöver de från blodet?']],
    ['Vad arbetar mest när Sara rullar fort?','Muskler som arbetar behöver något från luften. Blodet kommer med det.'],
    'Musklerna arbetar mer och behöver mer syre. Därför pumpar hjärtat fortare, så att blodet hinner fram med det.', SARA),
  T('Blodet går från lungorna, genom hjärtat och ut till musklerna. Vad har blodet hämtat i lungorna som musklerna behöver?', 'syre', ['syret','syrgas'],
    [['luft','Bara en del av luften går över till blodet. Vad heter den delen?'],['näring','Näringen hämtas i tunntarmen. Vad hämtas i lungorna?'],['blod','Blodet är det som fraktar. Vad fraktar det?']],
    ['Vad tar lungorna ut ur luften?','Det är en gas. Ordet har fyra bokstäver.'],
    'Lungorna tar in syre från luften. Syret går över till blodet, och blodet tar det till musklerna.', 'Tänk på luften i lungorna. Vad behöver kroppen från den?'),
  V('Var går näringen i pannkakan över till blodet?', 'I tunntarmen',
    [['I magsäcken','Där knådas maten. Var står det att näringen lämnar maten?'],['I tjocktarmen','Där tas vatten upp. Var står det att näringen lämnar maten?']],
    ['I vilket stycke nämns blodet?','Läs vilket organ det stycket handlar om.'],
    'Tunntarmen tar upp näringen ur maten, och därifrån går den över till blodet.', RESA),
  V('Hur kan Liams tår få näring av pannkakan?', 'Blodet tar med näringen dit.',
    [['Maten glider ner i benen.','Maten stannar i magsäcken och tarmarna. Vad är det som når ut i hela kroppen?'],['Lungorna blåser dit näringen.','Lungorna arbetar med luft. Vad är det som når ut i hela kroppen?']],
    ['Vad händer med näringen efter tunntarmen?','Något rinner runt i hela kroppen, ända till tårna.'],
    'Näringen går över till blodet i tunntarmen. Blodet rinner sedan runt i hela kroppen.', RESA),
  V('Tjocktarmen tar upp vatten. Vad händer med det som är kvar av maten?', 'Det blir fastare.',
    [['Det blir rinnigare.','Vatten försvinner därifrån. Blir det blötare eller torrare då?'],['Det blir till blod.','Vattnet kan gå till blodet. Men vad händer med det som är kvar?']],
    ['Hur ändras lera när vattnet försvinner ur den?','Tänk på något blött som torkar.'],
    'När vatten försvinner blir resten torrare och fastare. Det lämnar kroppen som bajs.'),
  V('Vad har levern och njurarna gemensamt?', 'Båda renar blodet.',
    [['Båda gör urin.','Det gör bara ett av organen. Vad gör båda med blodet?'],['Båda gör galla.','Det gör bara ett av organen. Vad gör båda med blodet?']],
    ['Vad arbetar båda organen med?','Jämför deras jobb. Ta bort det som bara ett av dem gör.'],
    'Båda renar blodet. Levern gör dessutom galla, och njurarna gör urin.'),
  O('En boll rullar mot Omar. Omar fångar den. Ordna det som händer.', ['Hjärnan skickar en signal till armen.','Ögonen ser bollen.','Armens muskler rör handen.','Hjärnan förstår att en boll kommer.'], 'BDAC',
    ['Vad måste Omar märka innan hjärnan kan bestämma något?','Tänk: se, förstå, bestämma, göra.'],
    'Ögonen ser bollen (B). Hjärnan förstår vad det är (D) och skickar en signal (A). Då rör musklerna handen (C).', 'Kan handen röra sig innan hjärnan har skickat en signal?'),
  V('Maja sover djupt. Vilka av kroppens organ arbetar?', 'Alla, men en del arbetar lugnare',
    [['Bara hjärtat, resten står helt stilla','Maja andas också. Vilka fler organ måste arbeta?'],['Bara hjärnan, för den drömmer','Kan hjärnan klara sig utan blod och syre? Vilka organ ger den det?']],
    ['Andas man när man sover? Slår hjärtat?','Tänk på vad kroppen behöver hela dygnet.'],
    'Hjärtat slår, lungorna andas och njurarna renar blodet hela natten. Många organ arbetar lite lugnare i sömnen.'),
  V('I en fontän trycker en maskin runt samma vatten hela dagen. Vilket organ liknar maskinen mest?', 'Hjärtat',
    [['Njurarna','Njurarna liknar mer ett filter. Vilket organ trycker runt något?'],['Magsäcken','Magsäcken skickar maten vidare. Vilket organ trycker runt samma sak om och om igen?']],
    ['Vad gör maskinen med vattnet?','Leta efter ett organ som gör samma sak med blodet.'],
    'Maskinen är en pump. Hjärtat är också en pump, som trycker runt blodet i kroppen.')
];
const K3 = [
  V('Maja skriver: ”Njurarna gör urin av maten i magsäcken.” Vad borde det stå i stället?', 'Njurarna gör urin av blodet.',
    [['Njurarna gör urin av luften.','Luften hör till lungorna. Vad är det njurarna renar?'],['Magsäcken gör urin av maten.','Magsäcken knådar maten. Vad är det njurarna renar?']],
    ['Vad renar njurarna?','Rätta bara den del av meningen som inte stämmer.'],
    'Njurarna får inget direkt från magsäcken. De tar bort ämnen som inte behövs ur blodet och gör urin av dem.'),
  V('Vad visar Noahs mätningar?', 'Pulsen blev lugnare när Noah vilade.',
    [['Pulsen var lika snabb hela tiden.','Jämför de tre talen. Är de lika?'],['Pulsen var snabbast före hopprepet.','Vilket tal är störst? När mättes det?']],
    ['Vad händer med talen från rad till rad?','Jämför talet direkt efter hopprepet med det sista talet.'],
    'Pulsen gick upp från 82 till 138 när Noah hoppade. Efter fem minuter var den nere på 88.', NOAH),
  V('Elias läser tabellen och säger: ”Alla får pulsen 138 av hopprep.” Varför håller inte slutsatsen?', 'Mätningen gäller bara en person.',
    [['Puls går inte att mäta i siffror.','Tabellen har siffror för pulsen. Vems puls är det?'],['Hopprep ändrar inte pulsen.','Jämför de två första talen. Ändrades pulsen?']],
    ['Vem har mätt sin puls?','Elias säger ”alla”. Hur många är med i tabellen?'],
    'Tabellen handlar bara om Noah. Pulsen är olika hos olika personer, och det är helt som det ska vara.', NOAH),
  N('En av meningarna stämmer inte. Vilken?', 3,
    [[1,'Hjärtat drar ihop sig när det slår. Det gör en muskel. Vilken mening är konstig?'],[2,'Blodet måste till lungorna. Vad ska det göra där?'],[4,'Muskler behöver syre. Var har blodet hämtat det?']],
    ['Var får blodet sitt syre?','Pröva varje mening: Hör organet ihop med jobbet?'],
    'Blodet hämtar syre i lungorna, inte i magsäcken. Därför är mening 3 fel.',
    { ...RADER('Hjärtat är en muskel.','Hjärtat pumpar blod till lungorna.','Blodet hämtar syre i magsäcken.','Blodet lämnar syre till musklerna.'), instr:'Skriv meningens nummer.' }),
  V('Vilka organ hjälps åt så att näring från lunchen når benen?', 'Magsäcken, tunntarmen och hjärtat',
    [['Lungorna, njurarna och tjocktarmen','Vilket organ tar upp näringen? Finns det med här?'],['Hjärnan, lungorna och njurarna','Vilka organ arbetar med maten? Finns de med här?']],
    ['Var tas näringen upp? Hur kommer den till benen?','Följ maten till blodet. Följ sedan blodet till benen.'],
    'Magsäcken knådar maten. Tunntarmen tar upp näringen till blodet. Hjärtat pumpar blodet till benen.'),
  V('Hiba säger: ”När jag andas in går luften ut i fingrarna.” Vad stämmer bättre?', 'Syre följer med blodet till fingrarna.',
    [['Luften går via magsäcken till fingrarna.','Vart går luften när man andas in? Hur kommer syret vidare därifrån?'],['Fingrarna får aldrig något från luften.','Fingrarnas muskler behöver syre. Hur kan det komma dit?']],
    ['Vart går luften när man andas in?','Luften stannar i ett organ, men en del av den tas upp. Vad tar den vidare?'],
    'Luften går till lungorna. Där går syre över till blodet, och blodet går till fingrarna.'),
  O('Hur kommer syre till en muskel? Ordna stegen.', ['Hjärtat pumpar blodet till muskeln.','Luften går ner i lungorna.','Syret går över till blodet.','Muskeln använder syret.'], 'BCAD',
    ['Var finns syret innan det kommer in i kroppen?','Syret måste vara i blodet innan det kan åka med till muskeln.'],
    'Luften kommer till lungorna (B). Syret går över till blodet (C). Hjärtat pumpar det till muskeln (A), som använder syret (D).', 'Hur kommer syret in i kroppen?'),
  V('En klass vill veta om pulsen blir snabbare av att dansa. Vad ska klassen jämföra?', 'Samma persons puls före och efter dansen',
    [['En persons puls före och en annans efter','Pulsen är olika hos olika personer. Hur vet man då att det är dansen som ändrar den?'],['Två personers puls när båda sitter still','Var kommer dansen in? Vad vill klassen veta?']],
    ['Vad ska vara det enda som är olika mellan mätningarna?','Om personen byts ut är två saker olika.'],
    'När det är samma person är det dansen som skiljer mätningarna åt. Försöket gör ni i klassrummet med läraren.'),
  V('En lärare blåser upp en ballong för att visa hur en lunga arbetar. Vad visar ballongen inte?', 'Att syre går över till blodet',
    [['Att lungan blir större av luft','Vad händer med ballongen när luften kommer in?'],['Att luften kan gå ut igen','Vad händer om läraren släpper ut luften?']],
    ['Vad kan du se på ballongen?','Fundera på vad lungan gör som en ballong inte kan.'],
    'Ballongen visar att lungan fylls och töms. Men runt en ballong finns inget blod som kan ta upp syre. En modell visar bara en del av verkligheten.')
];

omrade({ arskurs:'4', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:'biologi-ak4-kroppens-organ', spar:1, uppgift:K1[1] },
    { del:'biologi-ak4-kroppens-organ', spar:1, uppgift:K1[4] },
    { del:'biologi-ak4-kroppens-organ', spar:2, uppgift:K2[5] },
    { del:'biologi-ak4-kroppens-organ', spar:2, uppgift:K2[0] },
    { del:'biologi-ak4-kroppens-organ', spar:3, uppgift:K3[4] },
    { del:'biologi-ak4-kroppens-organ', spar:3, uppgift:K3[8] }
  ],
  delar:{
    'biologi-ak4-kroppens-organ':{
      titel:'Kroppens organ',
      forklaring:[
        'Inne i kroppen finns många [[organ]]. Varje organ har ett eget jobb. Alla kroppar är olika, men organen hjälps åt.',
        'Hjärnan tänker och styr. Lungorna tar in [[syre]]. Hjärtat är en muskel som pumpar runt blodet. Slagen kallas [[puls]].',
        'Magsäcken knådar maten med [[magsaft]]. Tunntarmen tar upp näring till blodet. Tjocktarmen tar upp vatten. Allt detta kallas [[matsmältning]].',
        'Levern och njurarna renar blodet. Levern gör också [[galla]], och njurarna gör [[urin]].'
      ],
      exempel:{ titel:'Exempel: Elias blåser upp en badring', steg:[
        'Elias vill blåsa upp en badring. Hjärnan bestämmer vad kroppen ska göra.',
        'Hjärnan skickar signaler till musklerna.',
        'Lungorna fylls med luft. Kroppen tar in syre.',
        'Syret går över till blodet. Hjärtat pumpar runt det.',
        'Elias blåser ut luften i badringen.',
        'Minst tre organ har hjälpts åt: hjärnan, lungorna och hjärtat.'
      ] },
      ord:{
        'organ':'En del av kroppen som har ett eget jobb.',
        'syre':'En gas i luften som kroppen behöver.',
        'puls':'Hjärtats slag. De kan kännas till exempel på handleden.',
        'magsaft':'En vätska i magsäcken som hjälper till att bryta ner maten.',
        'matsmältning':'När kroppen bryter ner maten och tar upp näringen.',
        'galla':'En vätska från levern som hjälper till att bryta ner fett.',
        'urin':'Ett annat ord för kiss.'
      },
      antal:8,
      spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Nora spelar trummor på en konsert. Förklara hur minst två organ i kroppen hjälps åt när Nora spelar. Skriv 3–5 meningar.',
        checklista:['Jag nämner minst två organ.','Jag skriver vad varje organ gör.','Jag förklarar hur de hjälps åt.','Jag har skrivit 3–5 meningar.'],
        exempel:'När Nora spelar trummor bestämmer hjärnan …',
        modell:{
          1:'Hjärnan styr Noras armar. Hjärtat pumpar blod till armarna. De hjälps åt så att Nora kan spela.',
          2:'Hjärnan lyssnar på musiken och styr Noras armar. Musklerna i armarna behöver syre. Lungorna tar in syre från luften. Hjärtat pumpar blodet med syret till armarna. Därför orkar Nora spela.',
          3:'Hjärnan tolkar musiken och skickar signaler till armarnas muskler. När musklerna arbetar behöver de mer syre och näring. Lungorna tar in syre, och tunntarmen har tagit upp näring ur maten. Hjärtat pumpar blodet som tar med sig båda delarna till musklerna. Tillsammans gör organen att Nora orkar spela hela konserten.'
        }
      }
    }
  } });
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 4: Systematiska undersökningar och granskning av information. Fakta kontrollerade 2026-12-24. Mätvärdena är skrivna för övningen. */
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

/* Rutat papper där de fyllda rutorna visar hur mycket av lövet som är kvar: RUTOR([['Start', 12], ['Efter en månad', 7]]) – två rutnät med 4 × 4 rutor */
const RUTOR = (par) => { let s = ''; par.forEach(([n, k], i) => { const x0 = 20 + i * 150; s += `<text x="${x0 + 56}" y="15" text-anchor="middle">${esc(n)}</text>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${x0 + c * 28}" y="${26 + r * 28}" width="28" height="28" ${r * 4 + c < k ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="1.3"/>${r * 4 + c < k ? `<circle cx="${x0 + c * 28 + 14}" cy="${40 + r * 28}" r="4" fill="currentColor"/>` : ''}`; });
  return { figure:`<svg viewBox="0 0 300 145" role="img" aria-label="Två rutnät. ${par.map(([n, k]) => `${n}: ${k} fyllda rutor`).join('. ')}.">${s}</svg>` }; };
const KYLA = STAPLAR('Så mycket löv var kvar', 'rutor', 20, 5, [['kylskåp',18],['klassrum',9]]);
const PUMPA = TEXT('Pumpan på komposten',
  'I början av november la en klass en gammal pumpa på skolans kompost. Flera gånger gick de dit med läraren, tog ett foto och skrev vad de såg.',
  'Redan i november hade pumpan fått vita, luddiga fläckar. Det var mögel. I januari var pumpan hårdfrusen. Den såg nästan ut som i december.',
  'I mars blev det varmare. Då sjönk pumpan ihop. Maskar och gråsuggor kröp i den. I juni var pumpan borta. Kvar fanns mörk jord och några frön.');
const ASK = TABELL('Rutor som var kvar av löven', ['Tid','Asklöv','Eklöv'], [['Start','20','20'],['6 veckor','10','17'],['12 veckor','3','13']]);
const NAT = TEXT('Två påsar i rabatten',
  'En klass undrar vilka som bryter ner löv. De lägger lika många björklöv i två påsar av nät.',
  'Den ena påsen har stora hål. Där kan maskar och gråsuggor krypa in. Den andra har så små hål att de inte får plats. Påsarna ligger bredvid varandra i samma rabatt.',
  'Efter tre månader öppnar klassen påsarna. Den med stora hål är nästan tom. I den andra finns de flesta löven kvar. Men de har blivit mörka och mjuka, och några har vitt ludd.');

const L1 = [
  O('Ett löv ligger länge på marken. Ordna det som händer.', ['Lövet har blivit till mörk mull.','Lövet är helt och gult.','Lövet är brunt och har många hål.'], 'BCA',
    ['Hur ser lövet ut när det nyss har fallit?','Leta efter det som är mest likt ett färskt löv. Sluta med det som är mest likt jord.'],
    'Först är lövet helt (B). Sedan får det hål (C). Till slut är det mull (A).', 'Vilket löv har nyss fallit från trädet?'),
  V('Vem av dessa är en nedbrytare?', 'Gråsuggan som äter döda löv',
    [['Räven som jagar en mus i snön','Räven äter djur som den fångar. Vem lever av något dött på marken?'],['Björken som får nya blad','Björken gör sin egen näring. Vem lever av något dött på marken?']],
    ['Vad gör en nedbrytare?','Leta efter någon som tar hand om döda växter.'],
    'Gråsuggan äter döda löv och hjälper till att göra dem till jord. Därför är den en nedbrytare.'),
  T('Under träden ligger ett lager av döda löv och kvistar. Vad kallas det lagret?', 'förna', ['förnan','en förna'],
    [['mull','Mull är det som löven blir till. Vad heter lagret innan det har blivit jord?'],['jord','Jorden ligger under. Vad heter lagret av löv ovanpå?'],['kompost','En kompost gör människor. Vad heter lagret i skogen?']],
    ['Vilket nytt ord har du läst om lagret på marken?','Ordet börjar på f och har fem bokstäver.'],
    'Lagret av döda löv och kvistar kallas förna.', 'Ordet börjar på f. Titta i förklaringen. Vad heter lagret?'),
  V('Maja ritar av ett löv varje måndag och skriver datum bredvid. Vad gör Maja?', 'Dokumenterar',
    [['Gissar','En gissning gör man innan. Vad gör Maja med det som syns?'],['Sorterar','Att sortera är att lägga i grupper. Vad gör Maja med det som syns?']],
    ['Varför skriver Maja datum?','Maja sparar det som syns, så att det går att jämföra senare.'],
    'Att skriva och rita det man ser kallas att dokumentera.'),
  N('En klass lägger ett löv på rutat papper. De fyllda rutorna visar hur mycket löv som är kvar. Hur många rutor löv har försvunnit?', 5,
    [[7,'Så många rutor är kvar. Hur många fanns det från början?'],[12,'Så många rutor fanns från början. Hur många är kvar?'],[19,'Du har lagt ihop talen. Hur räknar man ut hur mycket som har försvunnit?']],
    ['Hur många fyllda rutor fanns det från början?','Räkna de fyllda rutorna i båda rutnäten. Räkna sedan ut skillnaden.'],
    'Från början var det 12 rutor. Efter en månad var det 7. 12 − 7 = 5.', RUTOR([['Start',12],['Efter en månad',7]])),
  V('Vad har troligen gjort hålen i löven?', 'Små djur som äter döda löv',
    [['Regn som har runnit på brädan','Regn gör löv blöta. Vilka fanns under brädan?'],['Brädan som har legat på dem','En bräda kan platta till löven. Vilka fanns under den?']],
    ['Vilka kryper under brädan?','Tänk på vad de djuren brukar äta.'],
    'Gråsuggor äter döda löv. Därför är det troligt att de har gjort hålen.',
    TEXT('Under brädan','Hiba och läraren lyfter på en gammal bräda på skolgården. Där är det mörkt och fuktigt.','Tre gråsuggor kryper undan. Några bruna löv under brädan har många små hål.')),
  V('En klass vill veta om löv bryts ner fortare i värme än i kyla. Vad ska vara olika i försöket?', 'Temperaturen',
    [['Sorten av löv','Då vet man inte om det var lövet eller värmen. Vad vill klassen undersöka?'],['Mängden jord','Då vet man inte om det var jorden eller värmen. Vad vill klassen undersöka?']],
    ['Vad handlar klassens fråga om?','Bara en sak ska vara olika. Den saken finns i frågan.'],
    'Frågan gäller värme och kyla. Allt annat ska vara lika. Försöket gör ni i klassrummet med läraren.'),
  V('Vad händer till slut med löven som ligger kvar i skogen?', 'De blir till mull.',
    [['De blir gröna igen.','Ett dött löv börjar inte leva igen. Vad gör nedbrytarna med det?'],['De blir till sten.','Löven blir mjukare, inte hårdare. Vad gör nedbrytarna med dem?']],
    ['Vad gör nedbrytarna med löven?','Tänk på den mörka jorden under förnan.'],
    'Nedbrytarna gör löven till mull. I mullen finns näring som växterna kan ta upp.'),
  V('En klass har letat smådjur i förna tillsammans med läraren. Vad gör de när de är klara?', 'Släpper ut djuren och tvättar händerna',
    [['Tar med djuren hem i en burk','Djuren behöver sin fuktiga plats. Var mår de bäst?'],['Smakar på mullen för att känna skillnad','Man smakar aldrig på något i en undersökning. Vad är bra för både djuren och händerna?']],
    ['Var hör djuren hemma?','Tänk på djuren först och på händerna sedan.'],
    'Djuren får komma tillbaka till sin plats. I jord finns bakterier och annat som är för litet för att synas. Därför tvättar man händerna.')
];
const L2 = [
  V('Löv låg i jord i ett kylskåp och i ett klassrum i åtta veckor. Från början var det 20 rutor löv på varje plats. Vad visar diagrammet?', 'Löven bröts ner mer i klassrummet.',
    [['Löven bröts ner mer i kylskåpet.','En lång stapel betyder mycket löv kvar. Var är det minst kvar?'],['Löven bröts ner lika mycket.','Jämför staplarnas längd. Är de lika långa?']],
    ['Var är det minst löv kvar?','Staplarna visar det som är kvar, inte det som är borta.'],
    'I klassrummet var bara 9 av 20 rutor kvar. I kylskåpet var 18 kvar. Alltså hade mer brutits ner i klassrummet.', KYLA),
  V('Varför försvinner löven så långsamt i ett kylskåp?', 'Nedbrytarna arbetar långsammare i kyla.',
    [['Löven växer och blir större i kyla.','Löven är döda. Kan de växa? Vilka är det som gör jobbet?'],['Kylan gör om lövet till is och mull.','Mull kommer inte av kyla. Vilka är det som gör löv till mull?']],
    ['Vilka är det som bryter ner löven?','Tänk på hur de påverkas av att det är kallt.'],
    'Det är levande varelser som bryter ner löven. Bakterier, svampar och smådjur arbetar långsammare när det är kallt.'),
  V('En klass vill veta om löv bryts ner fortare i jord än i sand. Titta på planen. Vad måste ändras för att försöket ska bli rättvist?', 'Lövens sort',
    [['Lådornas plats','Jämför raden om plats. Är den lika för lådorna?'],['Mängden vatten','Jämför raden om vatten. Är den lika i lådorna?']],
    ['Hur många rader är olika i planen?','Bara det som klassen vill undersöka ska vara olika.'],
    'Klassen vill jämföra jord och sand. Då ska fyllningen vara olika, men löven ska vara lika. Nu är två saker olika.',
    TABELL('Klassens plan', ['Sak','Låda 1','Låda 2'], [['Fyllning','3 dl jord','3 dl sand'],['Plats','klassrum','klassrum'],['Vatten','1 dl','1 dl'],['Löv','4 björklöv','4 eklöv']])),
  N('En grupp har mätt samma löv i sex veckor. Hur många rutor försvann mellan vecka 2 och vecka 4?', 5,
    [[12,'Så många rutor var kvar vecka 4. Hur många var kvar vecka 2?'],[8,'Räknade du från start? Frågan börjar vid vecka 2. Hur många rutor var kvar då?'],[17,'Så många rutor var kvar vecka 2. Hur många var kvar vecka 4?'],[4,'Det är skillnaden mellan vecka 4 och 6. Vilka veckor gäller frågan?']],
    ['Vilka två rader behöver du läsa?','Ta talet för vecka 2 minus talet för vecka 4.'],
    'Vecka 2 var 17 rutor kvar. Vecka 4 var 12 kvar. 17 − 12 = 5.',
    TABELL('Gruppens tabell', ['Vecka','Rutor kvar'], [['Start','20'],['Vecka 2','17'],['Vecka 4','12'],['Vecka 6','8']])),
  V('Vilken nedbrytare såg klassen först på pumpan?', 'Mögel',
    [['Maskar','När nämns maskarna i texten? Vad syntes redan i november?'],['Gråsuggor','När nämns gråsuggorna i texten? Vad syntes redan i november?']],
    ['Vad hade hänt redan i november?','Läs början av det andra stycket. Vad var de vita fläckarna?'],
    'Redan i november syntes vita, luddiga fläckar. Det var mögel, som är en sorts svamp.', PUMPA),
  V('Varför såg pumpan nästan likadan ut i januari som i december?', 'Det var för kallt för nedbrytarna.',
    [['Den hade redan blivit till jord.','När stod det att pumpan var borta? Hur var den i januari?'],['Det fanns inga nedbrytare på den.','Vad hade klassen sett på pumpan redan i november?']],
    ['Hur var vädret i januari?','Tänk på hur nedbrytare arbetar när det fryser.'],
    'Pumpan var hårdfrusen. När det är så kallt arbetar nedbrytarna nästan inte alls.', PUMPA),
  V('En klass mäter sina löv samma dag varje vecka. Varför är det bra?', 'Mätningarna går att jämföra.',
    [['Löven bryts ner fortare då.','Kan en linjal eller ett papper påverka nedbrytarna? Vad har klassen siffrorna till?'],['Alla får rätt på sin gissning.','En gissning blir inte rätt av att man mäter ofta. Vad har klassen siffrorna till?']],
    ['Vad vill klassen se när den läser alla siffror?','Tänk om det ibland gick tre dagar och ibland en månad.'],
    'När det alltid går lika lång tid syns det hur mycket löven ändras varje vecka.'),
  O('En klass ska göra en undersökning. Ordna stegen.', ['Vi jämför resultatet med vår gissning.','Vi ställer en fråga.','Vi startar försöket och dokumenterar.','Vi gissar vad som ska hända.'], 'BDCA',
    ['Vad måste klassen veta innan den kan gissa?','Man gissar före försöket och jämför efteråt.'],
    'Först kommer frågan (B). Sedan gissar klassen (D). Så startar försöket (C). Sist jämför de med gissningen (A).', 'Vad kan man göra innan försöket har börjat?'),
  V('Hur kan ett dött löv hjälpa trädet det kom från?', 'Rötterna tar upp näring från mullen.',
    [['Trädet växer ihop med det döda lövet.','Lövet lossnar för gott på hösten. Vad blir det till på marken?'],['Trädets nya blad äter det döda lövet.','Blad kan inte äta. Vad blir lövet till, och vilken del av trädet når dit?']],
    ['Vad blir lövet till när nedbrytarna är klara?','Vilken del av trädet finns nere i jorden?'],
    'Nedbrytarna gör lövet till mull med näring. Trädets rötter tar upp näringen ur jorden.')
];
const L3 = [
  V('Vilken slutsats stämmer med tabellen?', 'Asklöven bröts ner fortare än eklöven.',
    [['Alla sorters löv bryts ner lika fort.','Jämför talen efter 12 veckor. Är de lika?'],['Eklöven bröts inte ner alls under tiden.','Hur många rutor ek fanns vid starten? Hur många var kvar?']],
    ['Vilket löv hade minst kvar efter 12 veckor?','Jämför start och slut för varje sorts löv.'],
    'Av asklöven var 3 rutor kvar och av eklöven 13. Båda bröts ner, men asklöven gick fortare.', ASK),
  N('Hur många fler rutor försvann av asklöven än av eklöven på 12 veckor?', 10,
    [[17,'Så många rutor ask försvann. Hur många rutor ek försvann?'],[7,'Så många rutor ek försvann. Hur många rutor ask försvann?'],[24,'Du har lagt ihop talen. Hur räknar man ut hur många fler?']],
    ['Hur många rutor försvann av varje sort?','Räkna först ut ask, sedan ek. Jämför sedan de två svaren.'],
    'Ask: 20 − 3 = 17. Ek: 20 − 13 = 7. Skillnaden är 17 − 7 = 10 rutor.', ASK),
  V('Vilken slutsats passar bäst med det som hände?', 'Smådjuren gör mycket, men inte allt.',
    [['Smådjuren gör allt, ingen annan hjälper till.','Vad hade hänt med löven i påsen där djuren inte kom in?'],['Smådjuren gör ingenting, löven försvinner ändå.','Vilken påse var nästan tom? Vilka kunde komma in i den?']],
    ['Vad var olika mellan påsarna?','Titta på båda resultaten. Ändrades löven också där djuren inte kom in?'],
    'Där djuren kom in försvann nästan allt. Men löven ändrades också i den andra påsen. Alltså hjälper någon mer till.', NAT),
  V('Vilka har troligen gjort löven mörka och mjuka i påsen med små hål?', 'Svampar och bakterier',
    [['Maskar och gråsuggor','Hur stora är hålen i den påsen? Får de djuren plats?'],['Fåglar och möss','De är ännu större än maskar. Vilka är små nog att komma in?']],
    ['Vilka nedbrytare är så små att de kommer in överallt?','Tänk på vad vitt ludd på ett löv kan vara.'],
    'Svampar och bakterier är mycket små. Det vita luddet är svamp. De kan bryta ner löv även när djuren inte kommer åt dem.', NAT),
  V('Liam la ett enda löv i värme och ett enda löv i kyla. Hur kan försöket bli säkrare?', 'Ha flera löv på varje plats',
    [['Titta på löven en enda gång','Får man veta mer eller mindre då? Vad händer om ett löv är ovanligt?'],['Byta sorts löv på ena platsen','Då är två saker olika. Vad händer om ett löv är ovanligt?']],
    ['Tänk om just det ena lövet var trasigt från början. Vad händer med resultatet?','Ett enda löv kan vara ovanligt. Hur märker man det?'],
    'Med flera löv ser man om de flesta visar samma sak. Då spelar ett ovanligt löv mindre roll.'),
  V('Sara jämför två burkar. Löven i burk 1 bröts ner mest. Sara säger: ”Det beror på solen.” Varför kan Sara inte veta det?', 'Två saker var olika i burkarna.',
    [['Löven var av samma sort i burkarna.','Det är bra att de var lika. Vad var olika?'],['Burkarna hade lika mycket jord.','Det är bra att det var lika. Vad var olika?']],
    ['Vilka rader är olika i tabellen?','Räkna dem. Hur många får det vara i ett rättvist försök?'],
    'Både ljus och vatten var olika. Det kan lika gärna vara vattnet som gjorde skillnaden.',
    TABELL('Saras burkar', ['Sak','Burk 1','Burk 2'], [['Plats','i solen','i skuggan'],['Vatten','2 dl','inget'],['Jord','3 dl','3 dl'],['Löv','5 lindlöv','5 lindlöv']])),
  V('Omar gissade att hela löv bryts ner fortare än rivna löv. Resultatet blev tvärtom. Vad är bäst att göra?', 'Skriva resultatet och fundera på varför',
    [['Ändra siffrorna så att gissningen stämmer','Då visar siffrorna inte vad som hände. Vad kan man lära sig av det riktiga resultatet?'],['Slänga allt, för försöket misslyckades','En gissning som inte stämmer är inte ett misslyckande. Vad har Omar fått veta?']],
    ['Vad har Omar lärt sig som Omar inte visste förut?','Forskare gissar ofta fel. Vad har de resultatet till?'],
    'Resultatet är viktigt även när gissningen inte stämde. Kanske kommer nedbrytarna åt rivna löv på fler ställen. Det kan klassen undersöka vidare.'),
  N('Ett löv blir mindre i samma takt hela tiden. Hur många rutor är troligen kvar vecka 9?', 6,
    [[12,'Så många var kvar vecka 6. Vad händer på tre veckor till?'],[0,'Hur många rutor försvinner på tre veckor? Räcker det för att allt ska vara borta?'],[9,'Det är veckans nummer. Hur många rutor försvinner på tre veckor?'],[18,'Så många var kvar vecka 3. Blir lövet större eller mindre?']],
    ['Hur många rutor försvinner på tre veckor?','Fortsätt mönstret i tabellen ett steg till.'],
    'Det försvinner 6 rutor på tre veckor. 12 − 6 = 6. Det är en förutsägelse. Man vet inte säkert förrän man har mätt.',
    TABELL('Ett löv i en låda', ['Vecka','Rutor kvar'], [['Start','24'],['Vecka 3','18'],['Vecka 6','12'],['Vecka 9','?']])),
  V('På en webbsida står det: ”Alla löv i skogen blir jord på en vecka.” Hur kan du bäst ta reda på om det stämmer?', 'Jämföra med en faktabok och med mätningar',
    [['Räkna hur många som har gillat sidan','Många kan gilla något som är fel. Var finns fakta om hur lång tid det tar?'],['Se efter om sidan har fina bilder av löv','Fina bilder kan finnas på en sida med fel. Var finns fakta om hur lång tid det tar?']],
    ['Vad behöver man för att kunna kontrollera ett påstående?','Fråga dig: Säger någon annan källa samma sak? Vad visar försök?'],
    'Två källor är säkrare än en. Mätningar visar dessutom att löv ofta behöver många månader eller ännu längre tid.')
];

omrade({ arskurs:'4', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'biologi-ak4-vad-hander-med-lovet', spar:1, uppgift:L1[0] },
    { del:'biologi-ak4-vad-hander-med-lovet', spar:1, uppgift:L1[6] },
    { del:'biologi-ak4-vad-hander-med-lovet', spar:2, uppgift:L2[0] },
    { del:'biologi-ak4-vad-hander-med-lovet', spar:2, uppgift:L2[2] },
    { del:'biologi-ak4-vad-hander-med-lovet', spar:3, uppgift:L3[5] },
    { del:'biologi-ak4-vad-hander-med-lovet', spar:3, uppgift:L3[2] }
  ],
  delar:{
    'biologi-ak4-vad-hander-med-lovet':{
      titel:'Vad händer med ett löv?',
      forklaring:[
        'Under träden ligger döda löv och kvistar. Lagret kallas [[förna]]. Till slut blir förnan till [[mull]], en mörk jord med näring.',
        'Det är [[nedbrytare]] som gör jobbet. Små djur äter och river sönder löven. Svampar och [[bakterier|bakterie]] gör resten. De arbetar bäst när det är fuktigt och inte för kallt.',
        'I en [[undersökning]] börjar man med en fråga och en gissning. Försöket är [[rättvist]] när bara en sak är olika.',
        'Man behöver också [[dokumentera]]: rita, mäta och skriva datum. Då går det att jämföra. Försöket gör ni i klassrummet med läraren.'
      ],
      exempel:{ titel:'Exempel: hela eller rivna löv?', steg:[
        'Frågan: Bryts rivna löv ner fortare än hela löv?',
        'Klassen gissar: Ja, för nedbrytarna kommer åt rivna löv på fler ställen.',
        'Det som är olika: I låda 1 är löven hela. I låda 2 är de rivna.',
        'Det som är lika: sorten av löv, jorden, vattnet och platsen.',
        'Varje vecka ritar klassen löven och skriver datum.',
        'Till sist jämför klassen resultatet med gissningen.'
      ] },
      ord:{
        'förna':'Lagret av döda löv och kvistar på marken.',
        'mull':'Mörk jord med näring. Den kommer från döda växter och djur.',
        'nedbrytare':'Djur, svampar och bakterier som gör döda växter och djur till jord.',
        'bakterie':'En mycket liten varelse. Den syns bara i mikroskop.',
        'undersökning':'Ett sätt att ta reda på något genom att titta, mäta eller göra försök.',
        'rättvist':'Ett försök är rättvist när bara en sak är olika och allt annat är lika.',
        'dokumentera':'Att skriva, rita eller fotografera det man ser.'
      },
      antal:8,
      spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{
        uppgift:'En klass undrar: Bryts löv ner fortare i värme än i kyla? Skriv en plan för klassens försök. Skriv 3–5 meningar. Du ska bara planera. Försöket gör ni i klassrummet med läraren.',
        checklista:['Jag skriver vad som ska vara olika.','Jag skriver minst två saker som ska vara lika.','Jag skriver hur klassen ska dokumentera.','Jag gissar vad som händer.'],
        exempel:'Klassen lägger löv i två lådor med jord. Det enda som är olika är …',
        modell:{
          1:'En låda med löv står i värme och en låda står i kyla. Jorden och löven är lika. Klassen ritar löven varje vecka. Jag gissar att löven i värme försvinner först.',
          2:'Klassen lägger löv i två lådor med jord. Den ena lådan står i ett kylskåp och den andra i klassrummet. Löven, jorden och vattnet är lika i lådorna. Varje måndag ritar klassen löven och skriver datum. Jag gissar att löven i klassrummet bryts ner fortast.',
          3:'Det enda som ska vara olika är temperaturen, så en låda står i ett kylskåp och en i klassrummet. Båda lådorna är mörka och har samma sorts löv, lika mycket jord och lika mycket vatten. Klassen lägger flera löv i varje låda, eftersom ett enda löv kan vara ovanligt. Varje vecka mäter klassen löven på rutat papper och skriver in antalet rutor i en tabell. Jag gissar att löven i värme bryts ner fortast, för nedbrytarna arbetar långsammare i kyla.'
        }
      }
    }
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
