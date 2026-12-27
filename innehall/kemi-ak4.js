/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 4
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
/* GLAS(['A','botten'], ['B','klar'], ['C','yta']): glas med vatten. botten = korn på botten, yta = bitar på ytan, klar = inget syns */
const GLAS = (...g) => { const x0 = i => (300 - g.length * 100) / 2 + i * 100 + 15, t = { botten:'korn ligger på botten', yta:'bitar flyter på ytan', klar:'inget annat än klar vätska syns' };
  return { figure:`<svg viewBox="0 0 300 140" role="img" aria-label="${g.length} glas med vatten, efter omrörning. ${g.map(([n, s]) => `Glas ${n}: ${t[s]}`).join('. ')}.">${g.map(([n, s], i) => { const x = x0(i); let r = '';
    if (s === 'botten') for (let k = 0; k < 13; k++) r += `<circle cx="${x + 8 + (k % 7) * 9 + (k > 6 ? 4 : 0)}" cy="${k > 6 ? 97 : 105}" r="3.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1"/>`;
    if (s === 'yta') for (let k = 0; k < 3; k++) r += `<rect x="${x + 7 + k * 20}" y="33" width="15" height="11" rx="2" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.2"/>`;
    return `<line x1="${x}" y1="38" x2="${x + 70}" y2="38" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/>${r}<path d="M${x} 12V111H${x + 70}V12" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x + 35}" y="132" text-anchor="middle">${n}</text>`; }).join('')}</svg>` }; };
/* TRATT(true): filter i tratt över en mugg. true = korn ligger kvar i filtret */
const TRATT = korn => ({ figure:`<svg viewBox="0 0 300 200" role="img" aria-label="En tratt med filter står över en mugg. ${korn ? 'Något kornigt ligger i filtret, märkt med ett frågetecken.' : 'Filtret är tomt.'} Klar vätska har runnit ner i muggen."><path d="M60 20L112 82V108H128V82L180 20" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M70 20L120 80L170 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/>${korn ? [[120,70],[113,62],[121,60],[128,62],[107,54],[115,52],[124,52],[133,54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1"/>`).join('') + '<line x1="140" y1="56" x2="205" y2="56" stroke="currentColor" stroke-width="1"/><text x="212" y="61">?</text>' : ''}<text x="190" y="30">filter</text><path d="M85 118V190H155V118" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="85" y1="150" x2="155" y2="150" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/><text x="166" y="172">klar vätska</text></svg>` });
/* RUTNAT([['kväve', 78], …]): 100 rutor. Första fylls, andra får ring, tredje är tom */
const RUTNAT = (vem, d) => { let s = ''; const typ = i => i < d[0][1] ? 0 : i < d[0][1] + d[1][1] ? 1 : 2;
  const ruta = (x, y, t) => `<rect x="${x}" y="${y}" width="14" height="14" ${t === 0 ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="1"/>${t === 1 ? `<circle cx="${x + 7}" cy="${y + 7}" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>` : ''}`;
  for (let i = 0; i < 100; i++) s += ruta(4 + (i % 10) * 14, 4 + Math.floor(i / 10) * 14, typ(i));
  d.forEach(([n, v], i) => { s += ruta(160, 20 + i * 40, i) + `<text x="182" y="${32 + i * 40}">${n}: ${v}</text>`; });
  return { figure:`<svg viewBox="0 0 300 150" role="img" aria-label="${vem}: luften som 100 rutor. ${d.map(([n, v]) => `${v} ${v === 1 ? 'ruta' : 'rutor'} ${n}`).join(', ')}.">${s}</svg>` }; };
/* Ett glas som trycks rakt ner i vatten, med en kork under */
const UPPNED = { figure:`<svg viewBox="0 0 300 170" role="img" aria-label="Ett glas hålls upp och ner. Det är nertryckt i en skål med vatten. Under glaset flyter en kork, nära glasets kant. I glaset ovanför korken finns inget vatten. Utanför glaset står vattnet högre."><path d="M30 25V160H270V25" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M30 50H112M188 50H270M112 128H188" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/><path d="M112 138V34H188V138" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="138" y="119" width="24" height="15" rx="3" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><text x="60" y="100" text-anchor="middle">vatten</text><text x="150" y="112" text-anchor="middle">kork</text></svg>` };
/* En våg med två bollar. Sidan A väger ner */
const VAG = { figure:`<svg viewBox="0 0 300 160" role="img" aria-label="En våg med två skålar och en boll i varje. Skålen med boll A har åkt ner. Skålen med boll B har åkt upp."><path d="M150 45V150M110 150H190M65 65L235 25" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M65 65L35 125H95ZM235 25L205 85H265Z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="65" cy="107" r="17" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><circle cx="235" cy="67" r="17" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><path d="M30 125H100M200 85H270" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="65" y="145" text-anchor="middle">A</text><text x="235" y="105" text-anchor="middle">B</text></svg>` };

/* ---------- Del 1: Ämnens egenskaper (kemi-ak4-amnens-egenskaper) ---------- */
const KULOR = TABELL('Tre kulor', ['Kula av', 'Flyter?', 'Dras till magnet?'], [['trä','ja','nej'],['järn','nej','ja'],['glas','nej','nej']]);
const PROV = TABELL('Fyra prov', ['Prov', 'Färg', 'Löser sig i vatten?', 'Dras till magnet?'], [['1','vitt','ja','nej'],['2','vitt','nej','nej'],['3','vitt','ja','nej'],['4','grått','nej','ja']]);

const E1 = [
  V('En bit choklad ligger i solen. Den blir mjuk och börjar rinna. Vilken egenskap ser du?', 'Den smälter i värme.',
    [['Den löser sig i vatten.','Finns det något vatten här? Vad är det som påverkar chokladen?'],['Den dras till en magnet.','Finns det någon magnet här? Vad är det som påverkar chokladen?']],
    ['Vad gör solen med chokladen?','Något fast blir flytande. Vad är det som får det att hända?'],
    'Chokladen blir varm och går från fast till flytande. Den smälter.'),
  T('En nyckel av järn dras till en magnet. Vad kallas egenskapen? Nyckeln är ___. (Ordet börjar på m.)', 'magnetisk', ['magnetiskt','magnetiska'],
    [['metall','Metall är det som nyckeln är gjord av. Vilket ord berättar att en magnet drar i den?'],['magnet','Det är magneten som drar. Vad heter ordet som beskriver nyckeln?']],
    ['Vad är det som drar i nyckeln?','Ordet liknar namnet på den sak som drar.'],
    'Järn dras till en magnet. Då säger man att järn är magnetiskt.', 'Vilket ord berättar att en magnet drar i något?'),
  V('Ett fönster är gjort av glas. Vilken mening berättar om en egenskap hos glaset?', 'Det går att se igenom.',
    [['Det sitter i ett klassrum.','Det berättar var fönstret är. Vad säger något om hur glas är?'],['Det putsades i måndags.','Det berättar vad någon har gjort. Vad säger något om hur glas är?']],
    ['Vad menas med en egenskap?','Leta efter meningen som gäller även när glaset sitter någon annanstans.'],
    'En egenskap berättar hur ett ämne är. Att fönstret sitter i ett klassrum säger inget om ämnet glas.'),
  V('Klassen har lagt sand i ett glas vatten och korkbitar i ett annat. I vilket glas är korken?', 'Glas B',
    [['Glas A','Var ligger bitarna i glas A? Brukar kork sjunka?'],['Inget av glasen','Titta på båda glasen. Var skulle kork hamna?']],
    ['Flyter kork eller sjunker den?','Titta var bitarna finns i varje glas.'],
    'Kork flyter på vatten. Bitarna i glas B är på ytan. Sanden har sjunkit i glas A.', GLAS(['A','botten'], ['B','yta'])),
  V('En kula sjunker i vatten och dras till en magnet. Vilken kula är det?', 'Kulan av järn',
    [['Kulan av trä','Titta på raden för trä. Sjunker den kulan?'],['Kulan av glas','Titta på raden för glas. Vad händer med magneten?']],
    ['Vilka två saker vet du om kulan?','Leta först efter kulor som inte flyter. Titta sedan på magneten.'],
    'Bara järnkulan både sjunker och dras till magneten.', KULOR),
  V('Det står en skål med vitt pulver i NO-salen. Du tror att det är socker. Vad gör du?', 'Jag frågar läraren vad det är.',
    [['Jag smakar på ett enda korn.','Kan du veta säkert vad pulvret är? Vad kan hända om du har fel?'],['Jag luktar riktigt nära skålen.','Pulvret kan komma in i näsan. Vem vet vad som finns i skålen?']],
    ['Vad vet du säkert om pulvret?','Många ämnen är vita. Några av dem är farliga.'],
    'Man smakar aldrig på ett okänt ämne och luktar inte nära. Läraren vet vad som finns i skålen.'),
  O('En grupp vill veta om en bit är av järn. Ordna det som händer.', ['De ser att biten fastnar på magneten.','De undrar: Kan biten vara av järn?','De håller en magnet nära biten.','De svarar: Ja, biten kan vara av järn.'], 'BCAD',
    ['Vad kommer först, frågan eller svaret?','Man måste hålla fram magneten innan man kan se vad som händer.'],
    'Gruppen har en fråga (B), testar (C), ser vad som händer (A) och svarar på frågan (D).', 'Vad behöver gruppen göra innan de kan se något?'),
  N('Hur många av meningarna berättar om en egenskap hos ämnet järn?', 3,
    [[4,'En av meningarna säger bara var något är. Vilken?'],[2,'Läs alla fyra en gång till. Vilka gäller för allt järn?'],[1,'Det finns fler. Vad mer gäller för allt järn?']],
    ['Vilka meningar berättar hur järn är?','Fråga om varje mening: Gäller det för allt järn?'],
    'Mening 1, 2 och 4 berättar om ämnet järn. Mening 3 säger bara var en spik ligger.',
    RADER('Järn är hårt.','Järn dras till en magnet.','Järnspiken ligger i lådan.','Järn kan rosta.')),
  V('En droppe matolja hamnar i en skål med vatten. Oljan lägger sig på ytan. Vad visar det?', 'Matolja flyter på vatten.',
    [['Matolja löser sig i vatten.','Går det fortfarande att se oljan? Var är den?'],['Matolja sjunker i vatten.','Var ligger oljan: överst eller underst?']],
    ['Var är oljan?','Titta på platsen: på ytan, på botten eller ingenstans?'],
    'Oljan ligger överst. Den flyter på vattnet och löser sig inte i det.')
];

const E2 = [
  V('Många stekpannor är av järn men har handtag av trä. Vilken egenskap hos trä är till nytta här?', 'Värme går långsamt genom trä.',
    [['Värme går fort genom trä.','Då skulle handtaget bli lika varmt som pannan. Hur vill man att handtaget ska kännas?'],['Trä smälter när det blir varmt.','Blir trä flytande av värme? Hur vill man att handtaget ska kännas?']],
    ['Vad skulle hända med handen om handtaget blev lika varmt som pannan?','Tänk på hur fort värmen flyttar sig genom järn och genom trä.'],
    'Värmen går långsamt genom trä. Därför går det att hålla i handtaget. Vi väljer ofta ämnen efter deras egenskaper.'),
  V('Tre glas har fått varsitt ämne: ris, salt eller kork. Läraren har rört om. I vilket glas är saltet?', 'Glas C',
    [['Glas A','Där syns korn på botten. Vad brukar hända med salt i vatten?'],['Glas B','Där flyter något. Vad brukar hända med salt i vatten?']],
    ['Vad händer med lite salt när man rör om i vatten?','Ett av ämnena löser sig. Hur ser vattnet ut då?'],
    'Saltet har löst sig, så det syns inte i glas C. Riset ligger på botten i A och korken flyter i B.', GLAS(['A','botten'], ['B','yta'], ['C','klar'])),
  V('Läraren häller ihop två ämnen. Det börjar bubbla, fast ingen värmer. Vad beror bubblorna troligen på?', 'Ämnena reagerar och bildar en gas.',
    [['Ämnena smälter och blir till en enda klump.','Smälter något utan värme här? Vad finns inuti en bubbla?'],['Ämnena försvinner och blir till ingenting.','Kan ett ämne bli ingenting? Vad finns inuti en bubbla?']],
    ['Vad finns inuti en bubbla?','När vissa ämnen möts bildas något nytt.'],
    'En del ämnen reagerar med varandra. Då bildas nya ämnen. Är ett av dem en gas kan det bubbla. Sådana försök gör läraren eller ni tillsammans med läraren.'),
  T('Hiba rör ner socker i varmt te. Sockret syns inte längre, men teet smakar sött. Sockret har ___ sig.', 'löst', ['löst upp','upplöst','lösts upp'],
    [['smält','Att smälta handlar om värme. Vad kallas det när ett ämne blandar sig med vattnet och inte syns?'],['försvunnit','Sockret finns ju kvar, för teet smakar sött. Vad kallas det när ett ämne blandar sig med vattnet och inte syns?']],
    ['Vad kallas det när ett ämne blandar sig så fint med vatten att det inte syns?','Ordet hör ihop med ”lösning”.'],
    'Sockret har löst sig i teet. Det finns kvar, men i så små delar att vi inte ser dem.', 'Sockret finns kvar men syns inte. Vad kallas det?'),
  V('Ett okänt prov löser sig inte i vatten. Det dras inte till en magnet. Vilket ämne kan det vara?', 'Sand',
    [['Järnpulver','Titta i kolumnen om magneten. Stämmer järnpulver?'],['Salt','Titta i kolumnen om vatten. Stämmer salt?']],
    ['Vilka två svar ska provet ha i tabellen?','Leta efter raden där det står nej på båda ställena.'],
    'Sand är det enda ämnet i tabellen som har ”nej” i båda kolumnerna.',
    TABELL('Tre ämnen', ['Ämne','Löser sig i vatten?','Dras till magnet?'], [['järnpulver','nej','ja'],['salt','ja','nej'],['sand','nej','nej']])),
  V('Två glas innehåller genomskinliga vätskor. Omar säger: ”Man ser igenom båda, så båda är vatten.” Vad stämmer?', 'Flera olika vätskor är genomskinliga.',
    [['Alla genomskinliga vätskor är vatten.','Tänk på vatten med löst salt. Är det bara vatten?'],['Vatten är aldrig helt genomskinligt.','Tänk på ett glas vatten från kranen. Kan du se igenom det?']],
    ['Räcker en egenskap för att veta vad något är?','Tänk på saltvatten. Hur ser det ut?'],
    'Saltvatten och ättika är också genomskinliga. Man behöver fler tester, och man smakar aldrig.'),
  O('Ämnena värms sakta. Raderna visar när de smälter. Ordna dem från det som smälter först till det som smälter sist.', ['Guld: 1 064 grader','Is: 0 grader','Järn: 1 538 grader','Tenn: 232 grader'], 'BDAC',
    ['Vilket ämne behöver minst värme för att smälta?','Ordna talen från det minsta till det största.'],
    'Is smälter vid 0 grader, tenn vid 232, guld vid 1 064 och järn vid 1 538. När ett ämne smälter är en egenskap.', 'Titta på talen. Vilket är minst, och vilket kommer sedan?'),
  V('Elias ska göra en liten båt av en enda bit material, utan hål inuti. Den ska flyta och får inte lösa sig i vatten. Vilken bit passar?', 'En bit kork',
    [['En sockerbit','Vad händer med socker i vatten efter en stund?'],['En bit järn','Vad händer om man lägger en bit järn i vatten?']],
    ['Vilka två egenskaper behöver materialet?','Pröva varje material mot båda kraven.'],
    'Kork flyter och löser sig inte. Socker löser sig. En bit järn sjunker.'),
  V('En stor spik av järn dras till en magnet. Vad händer troligen med en mycket liten spik av järn?', 'Den dras också till magneten.',
    [['Den är för liten för magneten.','Är det storleken eller ämnet som avgör? Vad är båda spikarna gjorda av?'],['Den puttas bort av magneten.','Vad hände med den stora spiken? Vad är båda gjorda av?']],
    ['Vad är lika hos de två spikarna?','Fundera på om egenskapen hör till ämnet eller till storleken.'],
    'Båda är av järn. Att järn är magnetiskt beror på ämnet, inte på hur stor biten är.')
];

const E3 = [
  V('Noah lägger en sockerbit i vatten. Efter en minut finns en liten bit kvar. ”Då löser sig inte socker i vatten”, säger Noah. Vad har Noah missat?', 'Sockret behöver mer tid för att lösa sig.',
    [['Socker kan bara smälta, inte lösa sig.','Vad behövs för att något ska smälta? Finns det här?'],['Bara pulver kan lösa sig i vatten.','Biten har blivit mindre. Vart har resten av sockret tagit vägen?']],
    ['Hur stor var biten från början, och hur stor är den nu?','Vad händer troligen om Noah väntar en stund till?'],
    'Biten har blivit mindre, så en del av sockret har redan löst sig. Noah bestämde sig för tidigt.'),
  V('Vilka två prov kan vara samma ämne?', 'Prov 1 och prov 3',
    [['Prov 1 och prov 2','De har samma färg. Vad händer med dem i vatten?'],['Prov 2 och prov 4','Inget av dem löser sig. Vad skiljer dem åt?']],
    ['Vilka rader har samma svar överallt?','Jämför två rader i taget, kolumn för kolumn.'],
    'Prov 1 och 3 är vita, löser sig i vatten och dras inte till en magnet. Alla svar är lika.', PROV),
  V('Två vita prov fick samma svar i tre tester. Maja säger: ”Då är det säkert samma ämne.” Varför är det för tidigt att säga så?', 'Olika ämnen kan ha några egenskaper som är lika.',
    [['Samma ämne får nya egenskaper vid varje test.','Skulle salt sluta lösa sig i vatten i morgon? Vad kan två olika ämnen ha gemensamt?'],['Tester kan aldrig berätta något om ett ämne.','Testerna sa ju något. Räcker det för att vara helt säker?']],
    ['Kan två olika ämnen båda vara vita?','Tänk på salt och socker. Hur många egenskaper har de gemensamt?'],
    'Salt och socker är båda vita, löser sig i vatten och är inte magnetiska. Ändå är de olika ämnen. Fler tester behövs.'),
  V('Du har en bit järn och en bit aluminium. De är lika stora och målade blå. Vilket test skiljer dem bäst?', 'Hålla en magnet intill dem',
    [['Se vilken som är blåast','Båda är målade. Säger färgen något om ämnet under?'],['Se om de löser sig i vatten','Löser sig någon av metallerna i vatten? Vad blir skillnaden?']],
    ['Vilken egenskap har bara den ena av dem?','Ett bra test ger olika svar för de två bitarna.'],
    'Järn dras till en magnet men inte aluminium. Därför ger magneten olika svar. De andra testerna ger samma svar för båda.'),
  N('Ämnet är vitt. Det löser sig inte i vatten. Det dras inte till en magnet. Vilket prov är det?', 2,
    [[1,'Färgen stämmer. Vad händer med prov 1 i vatten?'],[3,'Färgen stämmer. Vad händer med prov 3 i vatten?'],[4,'Prov 4 löser sig inte. Stämmer färgen och magneten?']],
    ['Vilka prov är vita?','Stryk ett prov i taget som inte stämmer med det du vet.'],
    'Prov 1, 2 och 3 är vita. Av dem är det bara prov 2 som inte löser sig i vatten.', { ...PROV, instr:'Skriv provets nummer.' }),
  V('Elias säger: ”Glaskulan är rund och glasburken är hög. Alltså är glas både ett runt och ett högt ämne.” Vad blandar Elias ihop?', 'Sakens form och ämnets egenskaper',
    [['Glasets färg och glasets hårdhet','Nämner Elias färg eller hårdhet? Vad betyder rund och hög?'],['Kulans ålder och burkens ålder','Säger Elias något om ålder? Vad betyder rund och hög?']],
    ['Vad skulle hända med formen om man gjorde något annat av glaset?','Fundera på vad som är lika hos kulan och burken.'],
    'Rund och hög är former. De hör till sakerna. Ämnet glas är till exempel hårt i båda två.'),
  V('En regnjacka ska hålla dig torr och gå att packa i en liten väska. Vilket tyg passar bäst?', 'Tyg B',
    [['Tyg A','Det håller dig torr. Går det att packa ihop?'],['Tyg C','Det går att packa ihop. Vad händer när det regnar?']],
    ['Vilka två kolumner handlar om det jackan ska klara?','Stryk först tyget som släpper igenom vatten.'],
    'Tyg B släpper inte igenom vatten och är mjukt. Alla tre tål tvätt, så den kolumnen hjälper inte.',
    TABELL('Tre tyger', ['Tyg','Släpper igenom vatten?','Mjukt?','Tål tvätt?'], [['A','nej','nej','ja'],['B','nej','ja','ja'],['C','ja','ja','ja']])),
  O('Omar har tre bitar: en av trä, en av järn och en av glas. Ordna det som händer så att det hänger ihop.', ['Bara träbiten flyter. De andra två sjunker.','Omar håller magneten mot de två som sjönk.','Omar lägger alla tre bitarna i vatten.','En bit fastnar. Det är järn, så den sista är glas.'], 'CABD',
    ['Vilket test måste Omar ha gjort innan några bitar har sjunkit?','Para ihop varje test med det som händer.'],
    'Omar lägger bitarna i vatten (C) och ser att träet flyter (A). Sedan testar Omar de andra med magneten (B) och vet vilken som är järn (D).', 'Vilken mening är ett test, och vilken visar vad som hände i det testet?'),
  V('Smak är en egenskap. Ändå smakar en kemist inte på ämnen för att ta reda på vad de är. Varför?', 'Ett farligt ämne kan se ofarligt ut.',
    [['Alla ämnen smakar likadant.','Smakar salt och socker likadant? Vad är det som är riskabelt?'],['Smaken försvinner vid försök.','Tappar ett ämne sin smak? Vad är det som är riskabelt?']],
    ['Vad kan hända om man har fel om ämnet?','Det går inte alltid att se om något är farligt.'],
    'Många ämnen är vita eller genomskinliga. Några är farliga. Därför använder man andra tester och smakar aldrig.')
];

/* ---------- Del 2: Blanda och separera (kemi-ak4-blanda-och-separera) ---------- */
const HAV = TEXT('Salt ur havet', 'I flera varma länder tar man salt ur havet. Havsvatten leds in i låga, breda dammar. Där får vattnet stå.', 'Solen och vinden gör att vattnet avdunstar. Varje dag blir det lite mindre vatten i dammen. Till slut ligger ett vitt lager av salt på botten.', 'Då samlar man ihop saltet i stora högar. Arbetet går bäst på platser där det är varmt, torrt och regnar sällan.');
const FYRA = TABELL('Fyra ämnen i samma hink', ['Ämne', 'Storlek', 'Magnet drar?', 'Löser sig?'], [['kastanjer','stora','nej','nej'],['järnkulor','små','ja','nej'],['socker','små','nej','ja'],['fint grus','små','nej','nej']]);

const B1 = [
  T('Sara rör ihop russin och havregryn i en skål. Båda finns kvar, tillsammans. Vad kallas det? En ___.', 'blandning', ['en blandning','blandningen'],
    [['lösning','I en lösning syns inte ämnet som har löst sig. Syns russinen?'],['röra','Det går att säga i köket. Vilket ord använder man i kemi?']],
    ['Vad kallas det när flera ämnen är tillsammans?','Ordet hör ihop med ”blanda”.'],
    'Flera ämnen tillsammans kallas en blandning. Varje ämne finns kvar.', 'Tänk på vad Sara gör med russinen och havregrynen. Vilket ord hör ihop med det?'),
  V('Några plastkulor har hamnat i strösocker. Vad använder du för att få bort kulorna?', 'En sil',
    [['En magnet','Dras plast till en magnet? Vad är det som skiljer kulorna från sockret?'],['Ett fat i solen','Vad skulle avdunsta här? Vad är det som skiljer kulorna från sockret?']],
    ['Vad är det som skiljer kulorna från sockret?','Jämför hur stora kulorna och sockerkornen är.'],
    'Sockret är så smått att det går igenom silens hål. Kulorna är större och stannar kvar.'),
  V('Skruvar av järn ligger bland knappar av plast. En magnet får upp skruvarna. Varför fungerar det?', 'Järn dras till magneten men inte plast.',
    [['Skruvarna är mindre än knapparna.','Bryr sig en magnet om storleken? Vad är skruvarna gjorda av?'],['Plast dras till magneten men inte järn.','Vilka saker följde med magneten upp?']],
    ['Vad är skruvarna gjorda av, och vad är knapparna gjorda av?','Magneten använder en egenskap som bara det ena materialet har.'],
    'Järn är magnetiskt, men plast är det inte. Magneten använder den skillnaden.'),
  V('Läraren häller vatten med sand genom ett filter. Vad ligger kvar vid frågetecknet?', 'Sanden',
    [['Vattnet','Titta i muggen. Vart har vattnet tagit vägen?'],['Både sanden och vattnet','Något har runnit ner i muggen. Vad är det?']],
    ['Vad kan rinna igenom ett papper med pyttesmå hål?','Titta vad som finns i filtret och vad som finns i muggen.'],
    'Vattnet rinner igenom filtret. Sandkornen är för stora för hålen och stannar kvar.', TRATT(true)),
  N('Vilken blandning kan du separera med en magnet?', 2,
    [[1,'Dras salt eller vatten till en magnet?'],[3,'Dras sand eller vatten till en magnet?'],[4,'Dras ris eller socker till en magnet?']],
    ['Vad måste finnas i blandningen för att magneten ska hjälpa?','Leta efter något som är gjort av järn.'],
    'Nycklarna är av järn och dras till magneten. Kottarna ligger kvar.',
    { ...RADER('salt och vatten','nycklar av järn och kottar','sand och vatten','ris och socker'), instr:'Skriv blandningens nummer.' }),
  O('Läraren visar hur man får tillbaka salt ur saltvatten. Ordna stegen.', ['Vattnet är borta och saltet ligger kvar.','Läraren häller saltvatten på ett fat.','Det blir lite mindre vatten för varje dag.'], 'BCA',
    ['Hur ser fatet ut i början?','Tänk på hur mycket vatten som finns på fatet i varje mening.'],
    'Först hälls saltvattnet på fatet (B). Vattnet avdunstar lite i taget (C). Till slut finns bara saltet kvar (A).', 'När är det mest vatten på fatet, och när är det minst?'),
  V('Elias rör ner lite salt i ett glas vatten. Saltet syns inte längre. Var är det?', 'Kvar i vattnet',
    [['Ingenstans, det är borta','Kan ett ämne bli ingenting? Vad skulle ligga kvar om vattnet avdunstade?'],['Uppe i luften ovanför glaset','Har något lämnat glaset? Vad skulle ligga kvar om vattnet avdunstade?']],
    ['Har någon tagit bort saltet?','Att något inte syns behöver inte betyda att det är borta.'],
    'Saltet har löst sig. Det finns kvar i vattnet i så små delar att vi inte ser dem.'),
  V('En burk innehåller korkbitar och sand. Läraren häller i vatten. Vad händer?', 'Korken flyter och sanden sjunker.',
    [['Korken sjunker och sanden flyter.','Vad gör sand på en badstrand när den hamnar i vattnet? Vad gör kork?'],['Både korken och sanden löser sig.','Har du sett sand lösa sig på en badstrand? Vad gör kork i vatten?']],
    ['Vad gör kork i vatten?','Tänk på var varje ämne hamnar.'],
    'Kork flyter på vatten och sand sjunker. Nu går det att ta bort korken från ytan. Så kan man också separera.'),
  V('Klassen har gjort en blandning av grus och vatten. Nu ska de separera den. Vad ska de göra?', 'Få isär gruset och vattnet',
    [['Röra om tills allt är lika','Då blandas det ännu mer. Vad betyder separera?'],['Hälla i ett ämne till','Då finns det fler ämnen i blandningen. Vad betyder separera?']],
    ['Vad betyder ordet separera?','Det är motsatsen till att blanda.'],
    'Att separera är att få isär ämnena i en blandning igen.')
];

const B2 = [
  V('En blandning av sand, salt och vatten hälls genom ett filter. Sanden stannar i filtret, men inte saltet. Varför?', 'Saltet har löst sig i vattnet.',
    [['Sanden är brun och saltet är vitt.','Kan ett filter känna av färg? Vad har hänt med saltet i vattnet?'],['Saltet har smält av vattnet.','Smälta handlar om värme. Vad gör salt i vatten?']],
    ['Vad händer med salt i vatten?','Ett filter stoppar sådant som är större än hålen i pappret.'],
    'När saltet har löst sig är delarna så små att de följer med vattnet genom filtret. Sandkornen är för stora.'),
  V('Klassen har planerat hur tre blandningar ska separeras. Vilken rad behöver de ändra?', 'Socker i vatten',
    [['Ris och järnkulor','Dras järnkulor till en magnet? Fungerar det sättet?'],['Sand i vatten','Kan sandkorn gå igenom ett filter? Fungerar det sättet?']],
    ['I vilken blandning har ett ämne löst sig?','Pröva en rad i taget: Vad stannar, och vad följer med?'],
    'Sockret har löst sig och följer med vattnet genom filtret. Om vattnet i stället får avdunsta blir sockret kvar.',
    TABELL('Vår plan', ['Blandning','Sätt'], [['ris och järnkulor','magnet'],['sand i vatten','filter'],['socker i vatten','filter']])),
  V('Läraren häller saltvatten genom ett filter. Vad finns i muggen efteråt?', 'Vatten med salt i',
    [['Vatten utan något salt','Syns det något salt i filtret? Var är saltet då?'],['Salt utan något vatten','Vad är det för vätska i muggen? Var är saltet?']],
    ['Vad ligger kvar i filtret?','Om saltet inte är kvar i filtret, var är det då?'],
    'Filtret är tomt. Det lösta saltet har följt med vattnet ner i muggen.', TRATT(false)),
  T('Ett fat med vatten står i ett fönster. Efter en vecka är fatet torrt. Vattnet har blivit en gas i luften. Vattnet har ___.', 'avdunstat', ['dunstat','avdunstat bort','dunstat bort','dunstat av','förångats','förångat'],
    [['kokat','Vatten kokar vid 100 grader. Blir det så varmt i ett fönster? Vad heter det när det sker långsamt?'],['försvunnit','Vattnet finns kvar i luften. Vad kallas det när vatten blir en gas?'],['smält','När något smälter blir det flytande. Vad blev vattnet här?'],['torkat','Fatet har torkat. Vad heter det som vattnet gjorde när det blev en gas?']],
    ['Vad kallas det när vatten sakta blir en gas?','Samma sak händer med en vattenpöl som torkar i solen.'],
    'Vattnet har avdunstat. Det har blivit vattenånga, en gas som vi inte ser.', 'Vattnet blev en gas, fast det inte kokade. Vad kallas det?'),
  O('Grus och salt har blandats. Ordna stegen så att klassen får tillbaka båda ämnena.', ['Häll allt genom ett filter. Gruset stannar.','Låt vattnet avdunsta. Saltet blir kvar.','Häll vatten i blandningen och rör om.'], 'CAB',
    ['Vilket av ämnena löser sig i vatten?','Saltet måste lösa sig innan det kan gå igenom filtret.'],
    'Vattnet löser saltet (C). Filtret stoppar gruset (A). När vattnet avdunstar blir saltet kvar (B).', 'Vad måste hända med saltet innan ett filter kan hjälpa?'),
  V('Vad gör solen med vattnet i dammarna?', 'Den får vattnet att avdunsta.',
    [['Den får saltet att avdunsta.','Vad ligger kvar på botten till slut? Vad är det som har lämnat dammen?'],['Den får saltet att smälta.','Är saltet flytande till slut? Vad händer med vattnet?']],
    ['Vad blir det mindre av för varje dag?','Läs det andra stycket en gång till.'],
    'Solens värme gör att vattnet avdunstar. Saltet avdunstar inte, så det blir kvar.', HAV),
  V('Varför går det bäst att ta salt ur havet där det är varmt och torrt?', 'Vattnet avdunstar snabbare där.',
    [['Saltet smälter snabbare där.','Behöver saltet smälta? Vad är det som ska bort ur dammen?'],['Regnet fyller dammarna där.','Vad står det om regnet? Vad händer om det kommer mer vatten i dammen?']],
    ['Vad måste hända med vattnet i dammen?','Tänk på tvätt som hänger ute. När torkar den snabbast?'],
    'Vattnet ska bort för att saltet ska bli kvar. Värme och torr luft gör att det går snabbare.', HAV),
  V('I en dammsugare går luften igenom en påse. Dammet stannar i påsen. Vilket sätt att separera liknar det?', 'Att filtrera',
    [['Att avdunsta','Blir något till gas här? Vad gör påsen?'],['Att använda magnet','Fastnar dammet för att det är magnetiskt? Vad gör påsen?']],
    ['Vad stannar kvar, och vad går igenom?','Påsen har mycket små hål. Vilket redskap liknar den?'],
    'Påsen fungerar som ett filter. Luften går igenom, men dammkornen är för stora för hålen.'),
  V('Läraren har rört om i tre glas. Vilket glas innehåller en lösning?', 'Glaset med socker och vatten',
    [['Glaset med grus och vatten','Syns gruset fortfarande? Vad händer med ett ämne i en lösning?'],['Glaset med matolja och vatten','Var hamnar oljan efter en stund? Vad händer med ett ämne i en lösning?']],
    ['I vilket glas syns bara en klar vätska?','I en lösning har ett ämne löst sig.'],
    'Sockret löser sig i vattnet. Då har man fått en lösning. Gruset sjunker och oljan flyter.')
];

const B3 = [
  V('Klassen har tagit bort kastanjerna och järnkulorna. Nu är bara socker och fint grus kvar. Varför hjälper inte den grova silen?', 'Kornen är för lika i storlek.',
    [['Gruset är magnetiskt.','Titta i tabellen. Vad står det om grus och magnet?'],['Sockret fastnar i hålen.','Titta på storleken. Går små korn igenom en grov sil?']],
    ['Vilken egenskap använder en sil?','Jämför socker och fint grus i kolumnen Storlek.'],
    'En sil skiljer stort från smått. Både sockret och gruset har små korn. Men bara sockret löser sig i vatten, så där går det att skilja dem åt.', FYRA),
  O('Kastanjer, järnkulor, socker och fint grus ligger i samma hink. Alla ska skiljas åt. Ordna planen så att varje steg går att göra.', ['Häll vatten på det som är kvar. Filtrera bort gruset.','Ta upp kastanjerna med en grov sil.','Låt vattnet avdunsta från sockervattnet.','Dra en magnet genom det som gick igenom silen.'], 'BDAC',
    ['Vilket steg behöver inget annat före sig?','Leta efter ord som visar vad som redan har hänt, till exempel ”det som är kvar”.'],
    'Silen tar kastanjerna (B). Magneten tar järnkulorna ur det som gick igenom (D). Vatten och filter tar gruset (A). När vattnet avdunstar blir sockret kvar (C).', 'Vad måste redan vara gjort innan man kan ha sockervatten?'),
  V('Hiba häller saltvatten genom ett filter. Filtret är tomt. ”Då fanns det inget salt i vattnet”, säger Hiba. Vad har Hiba missat?', 'Löst salt går igenom ett filter.',
    [['Salt fastnar alltid i ett filter.','Då borde Hiba ha sett saltet i filtret. Hur små är delarna när saltet har löst sig?'],['Ett filter släpper bara igenom luft.','Rann vattnet igenom? Vad kan ha följt med?']],
    ['Var kan saltet finnas om det inte är i filtret?','Hiba kunde låta vattnet i muggen avdunsta. Vad skulle ligga kvar?'],
    'Saltet är löst och följer med vattnet. Ett tomt filter visar alltså inte att saltet saknas.'),
  V('Två okända pulver har blandats. Kornen är lika stora och inget av dem är magnetiskt. Vad är viktigast att ta reda på?', 'Om bara det ena löser sig i vatten',
    [['Om de båda har samma färg','Hjälper färgen när kornen är så små? Vilket sätt att separera finns kvar att pröva?'],['Hur mycket det finns av dem','Hjälper mängden dig att få isär dem? Vilket sätt finns kvar att pröva?']],
    ['Vilka sätt fungerar inte här?','Silen och magneten hjälper inte. Vad behöver du veta för att kunna använda ett filter?'],
    'Om ett av dem löser sig kan man använda vatten, filter och avdunstning. Läraren väljer ämnena, så att de är säkra.'),
  V('Salt och socker har blandats. Liam föreslår: ”Vi häller på vatten och filtrerar.” Vad händer?', 'Båda ämnena går igenom filtret.',
    [['Båda ämnena stannar i filtret.','Vad händer med salt och socker i vatten?'],['Bara sockret stannar i filtret.','Löser sig socker i vatten? Vad händer då i filtret?']],
    ['Vad händer med salt i vatten? Och med socker?','Ett filter hjälper bara om ämnena gör olika.'],
    'Både salt och socker löser sig i vatten. Då följer båda med igenom, och de är fortfarande blandade.'),
  N('Läraren löser 10 gram salt i 100 gram vatten. Sedan får allt vatten avdunsta. Hur många gram salt ligger kvar?', 10,
    [[0,'Saltet blev osynligt, men försvann det? Vad är det som avdunstar?'],[100,'Så mycket vägde vattnet. Är det vattnet eller saltet som ligger kvar?'],[110,'Så mycket vägde vatten och salt tillsammans. Vad är det som har lämnat fatet?'],[90,'Behöver du räkna med vattnet? Hur mycket salt hade läraren från början?']],
    ['Avdunstar saltet eller vattnet?','Fundera på om något av saltet har lämnat fatet.'],
    'Bara vattnet avdunstar. Allt salt är kvar, alltså 10 gram.'),
  V('Stora muttrar av järn och små kulor av järn ligger i samma låda. Vilket sätt fungerar för att skilja dem åt?', 'En sil med lagom stora hål',
    [['En stark magnet','Vad är muttrarna gjorda av? Och kulorna?'],['Vatten och ett filter','Löser sig någon av dem i vatten? Hur skiljer de sig åt?']],
    ['Vad är lika hos muttrarna och kulorna, och vad är olika?','Ett bra sätt använder något som är olika.'],
    'Båda är av järn, så magneten tar båda. Men de är olika stora. Då hjälper en sil.'),
  V('På en återvinningsstation blandas burkar av stål och burkar av aluminium. En stark magnet hänger över dem. Vad händer?', 'Bara stålburkarna följer med upp.',
    [['Bara aluminiumburkarna följer med.','Stål görs mest av järn. Vilken av metallerna dras då till en magnet?'],['Alla burkarna följer med upp.','Dras alla metaller till en magnet? Tänk på aluminium.']],
    ['Vilken av metallerna är magnetisk?','Stål görs mest av järn.'],
    'Stål är mest järn och dras till magneten. Aluminium gör inte det. Så kan man sortera burkarna.'),
  V('Sara säger: ”När man blandar salt och sand blir det ett nytt ämne.” Vad visar bäst att det inte stämmer?', 'Det går att få tillbaka både saltet och sanden.',
    [['Blandningen får plats i samma burk som förut.','Säger platsen något om vilka ämnen som finns? Vad kan man få ut ur blandningen?'],['Blandningen är ljusare än vad sanden var.','Det låter mer som att något har ändrats. Vad kan man få ut ur blandningen?']],
    ['Har saltet och sanden kvar sina egenskaper?','Tänk på vad som händer om man tar vatten och filter till hjälp.'],
    'I en blandning finns varje ämne kvar med sina egenskaper. Därför går det att separera dem.')
];

/* ---------- Del 3: Luften omkring oss (kemi-ak4-luften) ---------- */
const HUNDRA = RUTNAT('Diagram', [['kväve', 78], ['syre', 21], ['andra gaser', 1]]);
const ANDAS = TABELL('Av 100 delar luft är ungefär', ['Gas', 'Luft vi andas in', 'Luft vi andas ut'], [['kväve','78','78'],['syre','21','17'],['koldioxid','mindre än 1','4']]);

const A1 = [
  V('Du häller ut allt vatten ur en flaska. Vad finns i flaskan nu?', 'Luft',
    [['Ingenting','Vad kan komma in i flaskan när vattnet rinner ut? Det behöver inte synas.'],['Bara syre','Är det bara en enda gas omkring oss?']],
    ['Vad finns runt omkring flaskan?','När vattnet rinner ut kommer något annat in.'],
    'När vattnet rinner ut går luft in. Luft syns inte, men den finns där. Den är en blandning av flera gaser.'),
  V('Läraren trycker ner en torr tvättsvamp i vatten och kramar den. Det kommer bubblor. Vad är det i bubblorna?', 'Luft som fanns i svampen',
    [['Svamp som löser sig i vattnet','Är svampen mindre efteråt? Vad finns i en torr svamps hål?'],['Vatten som har blivit varmt','Har någon värmt vattnet? Vad finns i en torr svamps hål?']],
    ['Vad finns i hålen när svampen är torr?','Bubblor i vatten är en gas.'],
    'Hålen i en torr svamp är fulla av luft. När man kramar svampen pressas luften ut.'),
  V('Ett glas trycks rakt ner i vatten. Varför kommer vattnet inte ända upp i glaset?', 'Luften i glaset tar plats.',
    [['Glaset är helt tomt.','Vad fanns i glaset innan det trycktes ner? Räknas det?'],['Korken suger upp vattnet.','Kork släpper knappt in vatten. Vad mer finns i glaset?']],
    ['Vad fanns i glaset innan det trycktes ner?','Två saker får inte plats på samma ställe.'],
    'Glaset är fullt av luft. Luften tar plats, så vattnet kommer bara en liten bit in.', UPPNED),
  T('En dykare har luft i en flaska på ryggen. Vilken gas i den luften behöver kroppen?', 'syre', ['syrgas','syret','syrgasen','syre gas'],
    [['luft','Luft är en blandning av flera gaser. Vilken av dem behöver kroppen?'],['koldioxid','Koldioxid andas vi ut. Vilken gas behöver kroppen?'],['kväve','Kväve finns det mest av, men kroppen använder det inte när vi andas. Vilken gas behöver vi?']],
    ['Är det hela luften eller en del av den som kroppen använder?','Ordet börjar på s.'],
    'Kroppen behöver syre. Det är ungefär en femtedel av luften.', 'Det är en av gaserna i luften. Vilken använder kroppen?'),
  V('Figuren visar luften som 100 rutor. Vilken gas finns det mest av?', 'Kväve',
    [['Syre','Räkna i figuren. Hur många rutor har syre?'],['Koldioxid','Koldioxid är en liten del av ”andra gaser”. Hur många rutor är det?']],
    ['Vilken sorts ruta finns det flest av?','Läs talen bredvid figuren.'],
    'Av 100 rutor är 78 kväve. Syre är 21. Många tror att luft mest är syre, men så är det inte.', HUNDRA),
  V('När märker du att luft tar plats?', 'När en såpbubbla växer',
    [['När en isbit smälter','Vad händer med isen? Är det luft som fyller något?'],['När en lampa tänds','Vad händer med lampan? Är det luft som fyller något?']],
    ['I vilket exempel fyller luften något?','Vad finns inuti varje sak?'],
    'Inuti såpbubblan finns luft. Luften tar plats. Ju mer luft, desto större blir bubblan.'),
  O('En luftmadrass ska användas. Ordna det som händer.', ['Läraren pumpar in luft.','Madrassen är tjock och full.','Madrassen ligger platt på golvet.'], 'CAB',
    ['Hur ser madrassen ut före pumpningen?','Leta efter orsaken till att madrassen blir tjock.'],
    'Madrassen är platt (C). Luft pumpas in (A). Luften tar plats, så madrassen blir tjock (B).', 'Vad är det som gör madrassen tjock? Vad kommer före det?'),
  V('En flagga fladdrar i vinden. Vad är vind?', 'Luft som rör sig',
    [['Kyla som rör sig','Kan en vind vara varm? Vad är det som rör sig?'],['Ljud som rör sig','Kan det blåsa fast det är tyst? Vad är det som rör sig?']],
    ['Vad är det som puttar på flaggan?','Det syns inte, men du kan känna det mot kinden.'],
    'Vind är luft som rör sig. Den puttar på flaggan. Det visar att luften finns, fast vi inte ser den.'),
  V('I vilken sak är det en gas som fyller saken?', 'En uppblåst fotboll',
    [['En full vattenflaska','Vad är vatten: fast, flytande eller gas?'],['En låda full av sand','Vad är sandkorn: fasta eller gas?']],
    ['Vad finns inuti varje sak?','En gas sprider ut sig och syns ofta inte.'],
    'Fotbollen är full av luft, och luft är gas. Vatten är flytande, och sandkorn är fasta.')
];

const A2 = [
  N('Tänk dig luften som 100 lika stora delar. Ungefär 78 delar är kväve och 1 del är andra gaser. Resten är syre. Hur många delar är syre?', 21,
    [[22,'Du har tagit bort kvävet. Vilka gaser är kvar att ta bort?'],[79,'Det är kväve och andra gaser tillsammans. Hur mycket är kvar upp till 100?'],[99,'Du har tagit bort de andra gaserna. Vad mer är inte syre?']],
    ['Hur många delar är inte syre?','Lägg ihop kväve och andra gaser. Räkna sedan hur mycket som fattas till 100.'],
    '78 + 1 = 79 och 100 − 79 = 21. Ungefär 21 delar av 100 är syre, alltså ungefär en femtedel.'),
  V('Bollarna är likadana, men läraren har pumpat in mer luft i boll A. Vad visar vågen?', 'Luft väger något.',
    [['Luft väger ingenting.','Vad är det enda som skiljer bollarna åt? Vilken sida har åkt ner?'],['Luft gör bollen mindre tung.','Vilken boll har mest luft? Har den åkt upp eller ner?']],
    ['Vad är det enda som skiljer bollarna åt?','Den sida som väger mest åker ner.'],
    'Det enda som skiljer är luften. Boll A har mer luft och väger mer. Alltså väger luft något, fast det är lite.', VAG),
  V('Noah håller för hålet på en cykelpump och trycker in handtaget. Det tar emot. Varför?', 'Luften i pumpen tar plats.',
    [['Pumpen är alldeles tom.','Vad finns i pumpen när handtaget är utdraget?'],['Luften har blivit till vatten.','Kommer det något vatten ur pumpen? Vad är det som är instängt?']],
    ['Vad är instängt i pumpen när hålet är täckt?','Tänk på vad som annars kommer ut ur hålet.'],
    'Luften är instängd och tar plats. Den går att trycka ihop lite, men sedan tar det emot.'),
  V('En burk är full av torr sand. Läraren häller i vatten. Då kommer det upp bubblor. Varför?', 'Vattnet puttar ut luften mellan kornen.',
    [['Sanden löser sig och blir till en gas.','Finns sanden kvar i burken? Vad fanns mellan kornen?'],['Vattnet börjar koka när det möter sanden.','Är sanden het? Vad fanns mellan kornen?']],
    ['Är det helt fullt mellan sandkornen?','Det finns små mellanrum. Vad finns i dem när sanden är torr?'],
    'Mellan kornen finns luft. När vattnet tar den platsen stiger luften upp som bubblor.'),
  V('Glaset i figuren är nertryckt i vatten. Nu lutar läraren glaset så att luften bubblar ut. Vad händer med korken?', 'Den följer med vattnet uppåt i glaset.',
    [['Den sjunker ner till skålens botten.','Flyter kork eller sjunker den? Vad fyller glaset när luften åker ut?'],['Den stannar kvar på samma ställe.','Vad händer med vattnet när luften inte längre tar plats?']],
    ['Vad kommer in i glaset när luften åker ut?','Korken ligger på vattenytan. Vart tar ytan vägen?'],
    'När luften försvinner ut får vattnet plats i glaset. Ytan stiger, och korken flyter med.', UPPNED),
  T('Vi andas ut mer av en viss gas än vi andas in. Växter tar upp samma gas ur luften. Vad heter gasen?', 'koldioxid', ['koldioxiden','co2','kol dioxid','koldioxidgas'],
    [['syre','Syre använder kroppen när vi andas in. Vilken gas andas vi ut mer av?'],['kväve','Av kväve andas vi ut lika mycket som vi andas in. Vilken gas blir det mer av?'],['luft','Luft är hela blandningen. Vilken av gaserna är det?']],
    ['Är det gasen kroppen behöver eller gasen kroppen gör sig av med?','Ordet börjar på ”kol”.'],
    'Vi andas ut koldioxid. Växter tar upp koldioxid och använder den när de växer.', 'Det är en gas som kroppen gör sig av med. Vad heter den?'),
  V('Vad skiljer luften vi andas ut från luften vi andas in?', 'Den har mer koldioxid.',
    [['Den har bara koldioxid.','Titta i kolumnen längst till höger. Vilka fler gaser finns där?'],['Den har inget syre kvar.','Titta på raden för syre. Vad står det längst till höger?']],
    ['På vilka rader är talen olika?','Jämför talen på varje rad, en gas i taget.'],
    'Koldioxiden ökar från mindre än 1 del till ungefär 4 delar av 100. Det finns ändå mycket kväve och syre kvar.', ANDAS),
  V('Elias säger: ”Luft och syre är samma sak.” Vilket svar är bäst?', 'Syre är en av gaserna i luften.',
    [['Ja, luft är ett annat ord för syre.','Vilka fler gaser finns i luften?'],['Syre är den största delen av luften.','Vilken gas finns det mest av? Är det syre?']],
    ['Är luften en enda gas?','Tänk på vad det finns mest av i luften.'],
    'Luft är en blandning. Syre är ungefär en femtedel. Det mesta är kväve.'),
  O('Tänk dig luften som 10 000 lika stora delar. Raderna visar hur många av dem som är varje gas. Ordna från mest till minst.', ['Argon: ungefär 90 delar','Koldioxid: ungefär 4 delar','Kväve: ungefär 7 800 delar','Syre: ungefär 2 100 delar'], 'CDAB',
    ['Vilket tal är störst?','Ordna talen från det största till det minsta.'],
    'Kväve har 7 800 delar, syre 2 100, argon 90 och koldioxid 4. Det finns alltså mycket lite koldioxid i luften.', 'Jämför talen. Vilket är störst, och vilket kommer sedan?')
];

const A3 = [
  V('Hiba tittar i en burk och säger: ”Det syns inget, så den är tom.” Vilket försök med läraren visar bäst att det finns något i burken?', 'Trycka ner burken i vatten med öppningen nedåt',
    [['Lysa in i burken med en lampa','Luft syns inte ens i starkt ljus. Hur kan man märka att den tar plats?'],['Vända burken och se vad som faller','Faller luft ut så att man ser det? Hur kan man märka att den tar plats?']],
    ['Vilken egenskap hos luft går att visa?','Luften syns inte. Men något annat kan visa att platsen är upptagen.'],
    'Vattnet kommer inte in i hela burken, eftersom luften tar plats där. Så kan man visa något som inte syns.'),
  N('En liter luft väger lite mer än 1 gram. Räkna med 1 gram. Ungefär hur många gram väger luften i en luftmadrass som rymmer 200 liter?', 200,
    [[0,'Väger luft ingenting? Vad står det om en liter?'],[1,'Så mycket väger en liter. Hur många liter finns i madrassen?'],[201,'Varje liter väger 1 gram. Hur mycket väger då 200 liter?']],
    ['Vad väger en liter? Hur många liter är det?','Tänk först på 2 liter och sedan på 10 liter. Hur fortsätter det?'],
    '200 liter väger ungefär 200 · 1 = 200 gram. En liter luft väger nästan inget, men många liter väger en del tillsammans.'),
  V('Klassen vägde samma boll två gånger. Vad visar tabellen?', 'Luften som pumpades in väger 5 gram.',
    [['Luft väger alltid 5 gram, var den än finns.','Hur mycket luft handlar det om här? Väger mer luft lika mycket?'],['Luft väger inget, för bollen väger nästan lika mycket.','Är talen helt lika? Vad är det som skiljer?']],
    ['Vad hände med bollen mellan de två vägningarna?','Räkna ut skillnaden mellan talen. Vad är det som har kommit till?'],
    '425 − 420 = 5. Det enda som kom till var luft. Alltså väger den luften 5 gram.',
    TABELL('Samma boll före och efter', ['När','Bollen väger'], [['före pumpningen','420 gram'],['efter pumpningen','425 gram']])),
  V('Klassen undrar: ”Blir en boll tyngre med mer luft?” Vilket försök ger ett säkert svar?', 'Väga samma boll före och efter pumpning',
    [['Väga en fotboll och en badboll fulla av luft','Vad mer än luften skiljer bollarna åt?'],['Väga samma boll två gånger utan att pumpa','Vad ändras i försöket? Vad ville klassen veta?']],
    ['Vad är det enda som ska ändras?','Leta efter försöket där bara mängden luft är olika.'],
    'För att svaret ska bli säkert får bara en sak ändras. Här är det mängden luft. Bollen är samma båda gångerna.'),
  V('Hur ser man i tabellen att kroppen använder syre men inte kväve?', 'Syret minskar, men kvävet är lika mycket.',
    [['Det finns mer kväve än syre i luften.','Det stämmer. Men visar det vad kroppen använder? Jämför in och ut.'],['Kvävet ökar när vi andas ut.','Läs raden för kväve. Är talen olika?']],
    ['Vad händer med ett tal om kroppen använder gasen?','Jämför in och ut på raden för syre. Gör sedan likadant med kväve.'],
    'Syret går från 21 till 17 delar, så kroppen har använt en del. Kvävet är 78 både in och ut.', ANDAS),
  V('En tratt sitter helt tätt i halsen på en flaska. Läraren häller i vatten, men det mesta stannar i tratten. Varför?', 'Luften i flaskan kommer inte ut.',
    [['Flaskan är redan full av vatten.','Var är vattnet? Vad är det då i flaskan?'],['Det finns ingen luft i flaskan.','En tom flaska ser tom ut. Vad är den fylld av?']],
    ['Vad finns i flaskan innan vattnet kommer?','Vad måste ut för att vattnet ska få plats?'],
    'Flaskan är full av luft. När tratten sitter tätt kan luften inte ta sig ut. Då får vattnet inte plats.'),
  O('En tratt har suttit tätt i en flaska. Ordna så att varje sak leder till nästa.', ['Läraren lyfter tratten lite.','Vattnet rinner ner i flaskan.','Vattnet står stilla i tratten.','Luften i flaskan kan pysa ut.'], 'CADB',
    ['Hur är det innan någon gör något?','Vad måste hända med luften innan vattnet får plats?'],
    'Vattnet står stilla (C). Läraren lyfter tratten (A). Då kan luften pysa ut (D), och vattnet får plats i flaskan (B).', 'Vad måste lämna flaskan innan vattnet kan rinna ner?'),
  V('Omar har ritat ett diagram över luften. Vad är fel i det?', 'Syre och kväve har bytt plats.',
    [['Andra gaser borde vara störst.','Hur stor del av luften är argon och koldioxid?'],['Syre finns inte alls i luften.','Vad behöver vi när vi andas? Hur mycket finns det av det?']],
    ['Vilken gas finns det mest av i luften?','Jämför med det du vet: Ungefär en femtedel är syre.'],
    'Ungefär 78 av 100 delar är kväve och 21 är syre. I Omars diagram är det tvärtom.', RUTNAT('Omars diagram', [['syre', 78], ['kväve', 21], ['andra gaser', 1]])),
  V('En kall, tät flaska ställs på ett bord en varm dag. Snart är utsidan blöt. Varifrån kommer vattnet?', 'Från vattenånga i luften',
    [['Från vattnet inuti flaskan','Flaskan är tät. Kan vattnet gå igenom den?'],['Från bordet under flaskan','Är bordet blött? Kan vatten klättra uppåt längs flaskan?']],
    ['Vad finns runt omkring flaskan?','I luften finns lite vatten som gas. Vad kan hända när den blir kall?'],
    'Luften innehåller vattenånga, som vi inte ser. När den kyls av den kalla flaskan blir den till små droppar.')
];

omrade({ arskurs:'4', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak4-amnens-egenskaper', spar:1, uppgift:E1[4] },
    { del:'kemi-ak4-blanda-och-separera', spar:1, uppgift:B1[1] },
    { del:'kemi-ak4-luften', spar:1, uppgift:A1[0] },
    { del:'kemi-ak4-amnens-egenskaper', spar:2, uppgift:E2[1] },
    { del:'kemi-ak4-blanda-och-separera', spar:2, uppgift:B2[0] },
    { del:'kemi-ak4-luften', spar:2, uppgift:A2[7] },
    { del:'kemi-ak4-blanda-och-separera', spar:3, uppgift:B3[4] },
    { del:'kemi-ak4-luften', spar:3, uppgift:A3[5] }
  ],
  delar:{
'kemi-ak4-amnens-egenskaper': {
  titel:'Ämnens egenskaper',
  forklaring:[
    'Allt omkring dig är gjort av olika [[ämnen|ämne]], till exempel vatten, järn, socker och glas. Varje ämne har sina [[egenskaper|egenskap]].',
    'En egenskap berättar hur ämnet är eller vad som händer med det. Vilken färg har det? [[Smälter|smälta]] det i värme? Flyter det? [[Löser det sig|löser sig]] i vatten? Är det [[magnetiskt|magnetisk]]?',
    'En del ämnen [[reagerar|reagera]] med varandra. Då bildas nya ämnen. Ibland bubblar det.',
    'Två ämnen kan se likadana ut. Då behövs flera tester. Man smakar aldrig på ett okänt ämne. Försöken gör ni i klassrummet med läraren.'
  ],
  exempel:{ titel:'Exempel: Is eller glas?', steg:[
    'Två genomskinliga bitar ser likadana ut. Den ena är av is och den andra av glas.',
    'Läraren lägger bitarna på var sitt fat i klassrummet.',
    'Efter en stund är den ena biten en liten pöl. Den har smält.',
    'Den andra biten är lika hård som förut.',
    'Is smälter i rumsvärme, men det gör inte glas. Den egenskapen skiljer dem åt.'] },
  ord:{
    'ämne':'Det som saker är gjorda av, till exempel järn, vatten eller socker.',
    'egenskap':'Hur ett ämne är, eller vad som händer med det. Till exempel att järn är hårt.',
    'smälta':'Att gå från fast till flytande när det blir varmt, som när is blir vatten.',
    'löser sig':'Ämnet blandar sig så fint med vattnet att det inte syns. Det finns kvar i vattnet.',
    'magnetisk':'Dras till en magnet, som järn gör.',
    'reagera':'När ämnen påverkar varandra så att det bildas nya ämnen.'
  },
  antal:8,
  spar:{ 1:E1, 2:E2, 3:E3 },
  skriv:{
    uppgift:'Två små kulor är målade i samma färg. Den ena är av järn. Den andra är av trä. Hur kan klassen ta reda på vilken som är vilken?\n\nSkriv 3–5 meningar. Berätta om minst ett test och vad som händer med varje kula.',
    checklista:['Jag har skrivit om minst ett test.','Jag har skrivit vad som händer med järnkulan.','Jag har skrivit vad som händer med träkulan.','Jag har skrivit 3–5 meningar.'],
    exempel:'Klassen kan lägga kulorna i …',
    modell:{
      1:'Klassen kan hålla en magnet nära kulorna. Järnkulan dras till magneten. Träkulan ligger kvar.',
      2:'Klassen kan lägga båda kulorna i vatten. Järnkulan sjunker till botten. Träkulan flyter på ytan. Då vet klassen vilken som är vilken, fast färgen är samma.',
      3:'Färgen hjälper inte, för den är lika på båda kulorna. Därför måste klassen testa en egenskap som skiljer järn från trä. Järn är magnetiskt, så järnkulan dras till en magnet, men det gör inte träkulan. Sedan kan klassen kontrollera svaret i vatten. Där ska träkulan flyta och järnkulan sjunka.'
    }
  }
},
'kemi-ak4-blanda-och-separera': {
  titel:'Blanda och separera',
  forklaring:[
    'I en [[blandning]] finns flera ämnen tillsammans. Varje ämne har kvar sina egenskaper. Har ett ämne löst sig i vatten kallas det en [[lösning]]. Ämnet syns inte, men det finns kvar.',
    'Att [[separera]] är att få isär ämnena igen. Då använder man något som skiljer dem åt.',
    'En sil skiljer stort från smått. En magnet tar det som är [[magnetiskt|magnetisk]], till exempel järn. Ett [[filter|filtrera]] stoppar korn som inte har löst sig.',
    'Ett ämne som har löst sig följer med vattnet igenom filtret. Då kan man låta vattnet [[avdunsta]]. Ämnet blir kvar.'
  ],
  exempel:{ titel:'Exempel: Pärlor, gem och sand', steg:[
    'I en låda ligger stora pärlor av trä, gem av järn och sand.',
    'Vad är magnetiskt? Bara gemen. Magneten tar upp dem.',
    'Vad skiljer pärlorna från sanden? Storleken. I silen stannar pärlorna.',
    'Sanden rinner igenom silen. Nu är alla tre skilda åt.'] },
  ord:{
    'blandning':'Flera ämnen tillsammans. Varje ämne finns kvar.',
    'lösning':'En vätska där ett ämne har löst sig, till exempel saltvatten.',
    'separera':'Att få isär ämnena i en blandning.',
    'magnetisk':'Dras till en magnet, som järn gör.',
    'filtrera':'Att hälla något genom ett papper med mycket små hål. Kornen stannar och vattnet rinner igenom.',
    'avdunsta':'När vatten sakta blir en gas och går upp i luften, som när en pöl torkar.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'I en burk ligger korkbitar, sand och salt i en enda röra. Hur kan en klass få isär de tre ämnena tillsammans med sin lärare?\n\nSkriv 3–5 meningar. Berätta i vilken ordning de gör, och vad som händer med varje ämne.',
    checklista:['Jag har skrivit hur de får bort korken och sanden.','Jag har skrivit hur de får tillbaka saltet.','Stegen står i en ordning som fungerar.','Jag har skrivit 3–5 meningar.'],
    exempel:'Först häller läraren vatten i burken. Då …',
    modell:{
      1:'De häller vatten i burken och tar bort korken som flyter. Sedan häller de allt i ett filter, och sanden stannar där. Till sist får vattnet avdunsta, så att saltet ligger kvar.',
      2:'Först häller de vatten i burken och rör om. Korken flyter, så den kan de ta upp med en sked. Sedan filtrerar de vattnet, och sanden stannar i filtret. Saltet har löst sig och följer med vattnet. När vattnet har avdunstat ligger saltet kvar på fatet.',
      3:'De börjar med vatten, eftersom de tre ämnena gör olika i vatten. Korken flyter och går att ta bort från ytan. Sanden sjunker och löser sig inte, så den stannar när de filtrerar. Saltet har löst sig och går igenom filtret. Därför måste de till sist låta vattnet avdunsta, så att saltet blir kvar.'
    }
  }
},
'kemi-ak4-luften': {
  titel:'Luften omkring oss',
  forklaring:[
    'Luft syns inte, men den är inte ingenting. Luft är en blandning av [[gaser|gas]]. Den finns i rummet, i ”tomma” flaskor och i hålen i en tvättsvamp.',
    'Luft tar plats. Därför blir en badring tjock när den fylls. Där luften är får vattnet inte plats, om inte luften kan komma ut.',
    'Luft väger också något. En liter luft väger lite mer än ett gram.',
    'Tänk dig luften som 100 delar. Ungefär 78 är [[kväve]] och 21 är [[syre]]. Den sista delen är mest [[argon]] och lite [[koldioxid]]. I luften finns också [[vattenånga]], olika mycket olika dagar.'
  ],
  exempel:{ titel:'Exempel: Vad finns i luftkudden?', steg:[
    'I ett paket ligger en kudde av plast. Den ser tom ut.',
    'Läraren trycker på kudden. Det tar emot. Något är i vägen.',
    'Läraren klipper ett litet hål. Det pyser, och kudden blir platt.',
    'Det som pyste ut var luft. Kudden var alltså full av luft från början.'] },
  ord:{
    'gas':'Något som sprider ut sig och fyller hela platsen. Ofta syns det inte.',
    'kväve':'Den gas som det finns mest av i luften.',
    'syre':'En gas i luften som vi behöver när vi andas.',
    'argon':'En gas som det finns lite av i luften.',
    'koldioxid':'En gas som vi andas ut och som växter tar upp.',
    'vattenånga':'Vatten som är gas. Det syns inte.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{
    uppgift:'En kompis säger: ”Luft är ingenting, för man kan inte se den.” Förklara varför det inte stämmer.\n\nSkriv 3–5 meningar. Ta med minst ett exempel som visar att luft finns.',
    checklista:['Jag har skrivit att luft är något, fast den inte syns.','Jag har minst ett exempel.','Jag har förklarat vad exemplet visar.','Jag har skrivit 3–5 meningar.'],
    exempel:'Luft syns inte, men man kan märka den när …',
    modell:{
      1:'Luft finns, fast den inte syns. När man pumpar en boll blir den hård. Det visar att luften tar plats i bollen.',
      2:'Det stämmer att luft inte syns, men den finns ändå. När man blåser upp en badring blir den tjock. Då är det luften som tar plats. Man kan också känna luft mot kinden när det blåser.',
      3:'Att något inte syns betyder inte att det är ingenting. Luft är en blandning av gaser, mest kväve och syre. En boll som har fått mer luft väger lite mer än förut, och det visar att luft väger något. Om man trycker en mugg upp och ner i vatten kommer vattnet inte ända upp. Det visar att luften också tar plats.'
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* GLAS(['A','botten'], ['B','klar'], ['C','yta']): glas med vatten. botten = korn på botten, yta = bitar på ytan, klar = inget syns */
const GLAS = (...g) => { const x0 = i => (300 - g.length * 100) / 2 + i * 100 + 15, t = { botten:'korn ligger på botten', yta:'bitar flyter på ytan', klar:'inget annat än klar vätska syns' };
  return { figure:`<svg viewBox="0 0 300 140" role="img" aria-label="${g.length} glas med vatten, efter omrörning. ${g.map(([n, s]) => `Glas ${n}: ${t[s]}`).join('. ')}.">${g.map(([n, s], i) => { const x = x0(i); let r = '';
    if (s === 'botten') for (let k = 0; k < 13; k++) r += `<circle cx="${x + 8 + (k % 7) * 9 + (k > 6 ? 4 : 0)}" cy="${k > 6 ? 97 : 105}" r="3.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1"/>`;
    if (s === 'yta') for (let k = 0; k < 3; k++) r += `<rect x="${x + 7 + k * 20}" y="33" width="15" height="11" rx="2" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.2"/>`;
    return `<line x1="${x}" y1="38" x2="${x + 70}" y2="38" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/>${r}<path d="M${x} 12V111H${x + 70}V12" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x + 35}" y="132" text-anchor="middle">${n}</text>`; }).join('')}</svg>` }; };

/* ---------- Vad löser sig i vatten? (kemi-ak4-vad-loser-sig) ---------- */
const L1 = [
  V('Tre ämnen har rörts ner i vatten. I vilket glas har ämnet löst sig?', 'Glas B',
    [['Glas A','Syns ämnet i glas A? Var ligger det?'],['Glas C','Syns ämnet i glas C? Var är det?']],
    ['Hur ser det ut när ett ämne har löst sig?','Leta efter glaset där du inte ser några korn eller bitar.'],
    'I glas B syns inget ämne längre. Det har löst sig. I A ligger det på botten, och i C flyter det.', GLAS(['A','botten'], ['B','klar'], ['C','yta'])),
  V('Amira rör ner en sked strösocker i vatten. Snart syns inget socker. Vad har hänt?', 'Sockret har löst sig.',
    [['Sockret har försvunnit.','Kan ett ämne bli ingenting? Vad skulle ligga kvar om vattnet torkade bort?'],['Sockret har smält.','Smälta handlar om värme. Vad är det sockret har mött här?']],
    ['Finns sockret kvar i glaset?','Tänk på vad det heter när ett ämne blandar sig så fint med vatten att det inte syns.'],
    'Sockret har löst sig. Det finns kvar i vattnet, men i så små delar att vi inte ser dem.'),
  N('En klass testar salt och ris. De tar 2 dl vatten till saltet. Hur många deciliter vatten ska de ta till riset för att testet ska vara rättvist?', 2,
    [[1,'Är det lika mycket som till saltet? Vad ska vara lika i ett rättvist test?'],[4,'Är det lika mycket som till saltet? Vad ska vara lika i ett rättvist test?'],[3,'Är det lika mycket som till saltet? Vad ska vara lika i ett rättvist test?']],
    ['Vad är det enda som ska vara olika i testet?','Bara ämnet ändras. Hur blir det då med vattnet?'],
    'De tar 2 dl till båda. I ett rättvist test är allt lika, utom det man undersöker.'),
  T('Före testet skriver Sara: ”Jag tror att riset inte löser sig.” Vad kallas det? Det är Saras ___.', 'gissning', ['en gissning','gissningen','hypotes','en hypotes'],
    [['resultat','Resultatet får man efter testet. Vad kallas det man tror före?'],['slutsats','Slutsatsen kommer sist. Vad kallas det man tror före?'],['fråga','Sara frågar inget här. Vad kallas det man tror ska hända?']],
    ['Har Sara gjort testet än?','Leta efter ordet ”tror”. Vad gör man när man inte vet än?'],
    'Det Sara tror före testet är en gissning. I kemi kan man också säga hypotes.', 'Sara vet inte än. Vad kallas det man tror ska hända?'),
  V('Vilket ämne löste sig inte?', 'Ris',
    [['Salt','Läs raden för salt. Syntes saltet efteråt?'],['Honung','Läs raden för honung. Syntes honungen efteråt?']],
    ['Hur märker man att något inte har löst sig?','Leta efter ämnet som fortfarande syns.'],
    'Riskornen låg kvar på botten. Då har de inte löst sig.',
    TABELL('Efter omrörning', ['Ämne','Så såg det ut'], [['salt','syns inte'],['ris','ligger på botten'],['honung','syns inte']])),
  O('I vilken ordning gör en grupp sitt test? Ordna stegen.', ['Skriva vad som hände i tabellen','Skriva en gissning','Röra ner ämnet i vattnet'], 'BCA',
    ['Vad kan man bara göra innan man vet svaret?','Fundera på vad som måste hända innan man kan skriva i tabellen.'],
    'Först gissar gruppen (B). Sedan testar de (C). Direkt efteråt skriver de vad som hände (A).', 'Vad skriver man före testet, och vad skriver man efter?'),
  V('En grupp undrar vilka ämnen som löser sig i vatten. Vad ska vara olika i glasen?', 'Vilket ämne de tar',
    [['Hur mycket vatten de tar','Då vet man inte om det var vattnet eller ämnet som gjorde skillnad. Vad undrar gruppen över?'],['Hur länge de rör om','Då vet man inte om det var tiden eller ämnet som gjorde skillnad. Vad undrar gruppen över?']],
    ['Vad är det gruppen vill veta?','Det man undersöker ska ändras. Allt annat ska vara lika.'],
    'Gruppen undersöker ämnena. Därför är bara ämnet olika. Vattnet och tiden är lika.'),
  V('Läraren rör ner peppar i vatten. Små mörka korn syns fortfarande. Har pepparn löst sig?', 'Nej, kornen finns kvar att se.',
    [['Ja, för kornen har blivit blöta.','Räcker det att något blir blött? Vad händer med ett ämne som löser sig?'],['Ja, för kornen är väldigt små.','Går det att se dem? Vad händer med ett ämne som löser sig?']],
    ['Syns pepparn efter omrörningen?','När ett ämne har löst sig ser man inga korn.'],
    'Kornen syns fortfarande. Då har pepparn inte löst sig, fast kornen är små och blöta.'),
  V('Vilken mening är ett resultat?', 'Saltet gick inte att se i vattnet efter omrörningen.',
    [['Jag tror att saltet kommer att lösa sig.','Är det här skrivet före eller efter testet? Vad visar ordet ”tror”?'],['Kan salt lösa sig i kallt vatten eller inte?','Hur slutar meningen? Berättar den något som har hänt?']],
    ['Vad får man veta när testet är gjort?','En av meningarna är en fråga och en är en gissning.'],
    'Ett resultat berättar vad som hände. ”Jag tror” visar en gissning.')
];

const L2 = [
  V('En grupp testar salt och ris. Vad gör testet orättvist?', 'De rörde olika länge.',
    [['De tog två olika ämnen.','Det är ämnena de undersöker. Vad mer är olika i tabellen?'],['De tog lika mycket vatten.','Ska vattnet vara lika eller olika? Titta på de andra kolumnerna.']],
    ['Vilka kolumner är lika, och vilka är olika?','Ämnet får vara olika. Finns det något mer som skiljer?'],
    'Saltet rördes i 20 sekunder och riset i 60. Då vet man inte om skillnaden beror på ämnet eller på tiden.',
    TABELL('Gruppens test', ['Ämne','Vatten','Rörde om'], [['1 tesked salt','2 dl','20 sekunder'],['1 tesked ris','2 dl','60 sekunder']])),
  V('En klass la en likadan sockerbit i tre glas. Bara vattnets temperatur var olika, allt annat var lika. Vad visar diagrammet?', 'Det gick snabbast i det varma vattnet.',
    [['Det gick snabbast i det kalla vattnet.','En lång stapel betyder lång tid. Vilken stapel är kortast?'],['Det gick lika snabbt i alla tre glasen.','Är staplarna lika långa? Vad betyder en kort stapel?']],
    ['Vad betyder en lång stapel här: snabbt eller långsamt?','Diagrammet visar tid. Leta efter den kortaste tiden.'],
    'I det varma vattnet tog det 2 minuter. I det kalla tog det 8. Socker löser sig snabbare i varmt vatten.',
    STAPLAR('Tid tills sockerbiten löst sig', 'minuter', 8, 2, [['kallt', 8], ['ljummet', 5], ['varmt', 2]])),
  V('Utan omrörning löste sig sockret på 6 minuter. Med omrörning tog det 1 minut. Allt annat var lika. Vilken slutsats passar?', 'Socker löser sig snabbare om man rör.',
    [['Socker löser sig bara om man rör.','Vad hände i glaset där ingen rörde?'],['Omrörning spelar ingen roll för sockret.','Var tiderna lika? Vad var det som skilde glasen?']],
    ['Löste sig sockret i båda glasen?','Jämför tiderna. Vad var det enda som skilde?'],
    'Sockret löste sig i båda glasen, men det gick snabbare med omrörning.'),
  V('I vilket exempel är det något som smälter, inte löser sig?', 'Smör blir flytande i värmen.',
    [['Socker rörs ner i vatten och syns inte.','Behövdes det värme? Vad blandades sockret med?'],['Salt blir osynligt i en skål med vatten.','Behövdes det värme? Vad blandades saltet med?']],
    ['Vad behövs för att något ska smälta?','För att lösa sig behöver ett ämne en vätska. Vad behövs för att smälta?'],
    'Smöret blir flytande av värme. Det smälter. Socker och salt blandar sig med vatten. De löser sig.'),
  N('Tabellen visar hur fem ämnen såg ut efter omrörning. Hur många av dem löste sig?', 3,
    [[2,'Så många löste sig inte. Vilka är det som inte syns?'],[5,'Syns något av ämnena fortfarande? Hur är det med dem?'],[4,'Pröva en rad i taget. Vilka ämnen syns fortfarande?']],
    ['Hur ser det ut när ett ämne har löst sig?','Räkna raderna där ämnet inte syns.'],
    'Salt, socker och honung syns inte. De tre har löst sig. Riset och korken syns fortfarande.',
    TABELL('Fem ämnen i vatten', ['Ämne','Så såg det ut'], [['salt','syns inte'],['kork','flyter på ytan'],['socker','syns inte'],['ris','ligger på botten'],['honung','syns inte']])),
  T('Efter testet skriver gruppen svaret på sin fråga: ”Salt löser sig i vatten, men inte ris.” Vad kallas det? Det är gruppens ___. (Ordet börjar på sl.)', 'slutsats', ['en slutsats','slutsatsen'],
    [['resultat','Resultatet är det som hände i glasen. Vad kallas svaret på frågan?'],['gissning','Gissningen skrivs före testet. Vad kallas svaret efteråt?']],
    ['Är det skrivet före eller efter testet?','Det svarar på frågan som gruppen hade från början.'],
    'Det kallas en slutsats. Den bygger på resultatet och svarar på frågan.', 'Gruppen har testat och svarar nu på sin fråga. Vad kallas det svaret?'),
  O('Ordna undersökningen från början till slut.', ['Vi kom fram till att salt löser sig, men inte ris.','Vi undrade: Löser sig salt och ris i vatten?','Vi såg att saltet inte syntes och att riset låg kvar.','Vi planerade: lika mycket vatten i båda glasen.'], 'BDCA',
    ['Vad börjar en undersökning med?','Leta efter frågan, planen, resultatet och slutsatsen.'],
    'Först kommer frågan (B), sedan planen (D), resultatet (C) och sist slutsatsen (A).', 'Vilken mening är frågan, och vilken är svaret på den?'),
  V('En klass undrar: ”Löser sig salt snabbare i varmt vatten?” Vad ska de ändra mellan glasen?', 'Vattnets temperatur',
    [['Hur mycket salt de tar','Då är två saker olika. Vad är det klassen vill veta?'],['Vilket ämne de tar','Frågan gäller salt hela tiden. Vad är det klassen vill veta?']],
    ['Vilket ord i frågan visar vad de vill jämföra?','Det man undrar över är det enda som ska ändras.'],
    'Klassen vill veta om värmen gör skillnad. Då är bara temperaturen olika. Saltet, vattenmängden och omrörningen är lika.'),
  V('En grupp glömde skriva upp hur mycket salt de tog. Varför är det ett problem?', 'Ingen kan göra om testet likadant.',
    [['Saltet kan inte lösa sig i vattnet.','Påverkas saltet av vad gruppen skriver? Vad behöver man veta för att göra om testet?'],['Gruppens gissning blir fel.','Gissningen skrevs före testet. Vad behöver man veta för att göra om testet?']],
    ['Vad använder man anteckningar till?','Tänk dig att en annan grupp vill göra samma test. Vad måste de veta?'],
    'Då vet ingen hur mycket salt som ska vara med nästa gång. Skriv upp allt direkt, så går det att göra om testet och jämföra.')
];

const L3 = [
  V('Salt har rörts ner i vatten. Maja säger: ”Saltet är borta.” Hur kan klassen och läraren visa att det finns kvar?', 'Låta vattnet torka bort från ett fat',
    [['Smaka på vattnet','Man smakar inte på försök i kemi. Hur kan man få fram saltet i stället?'],['Hälla vattnet genom ett filter','Vad händer med löst salt i ett filter?']],
    ['Hur kan man ta bort vattnet men inte saltet?','Tänk på vad som händer när ett fat med saltvatten står länge.'],
    'När vattnet har torkat bort ligger saltet kvar på fatet. Då syns det att saltet var där hela tiden.'),
  N('Läraren löser 20 gram socker i 200 gram vatten. Hur många gram väger sockervattnet?', 220,
    [[200,'Så mycket vägde vattnet. Sockret syns inte, men är det borta?'],[180,'Blir det mindre när man häller i något? Vad händer med sockret?'],[20,'Så mycket vägde sockret. Vad finns mer i glaset?']],
    ['Finns sockret kvar när det har löst sig?','Tänk på allt som finns i glaset, även det som inte syns.'],
    '200 + 20 = 220. Sockret finns kvar i vattnet, så det väger lika mycket som förut.'),
  V('En klass rör ner mer och mer salt i samma glas. Vilken slutsats passar till tabellen?', 'Bara en viss mängd salt löser sig.',
    [['Salt löser sig inte alls i vatten.','Vad hände med de första teskedarna?'],['Hur mycket salt som helst löser sig.','Vad låg på botten efter 10 teskedar?']],
    ['Vad ändras i tabellen när det blir mycket salt?','Jämför de två översta raderna med de två nedersta.'],
    'Först löser sig allt. Till slut blir det salt kvar på botten, trots omrörning. Vattnet kan bara lösa en viss mängd.',
    TABELL('Salt i 1 dl vatten', ['Så mycket salt','Salt kvar på botten?'], [['2 teskedar','nej'],['4 teskedar','nej'],['10 teskedar','ja'],['12 teskedar','ja']])),
  V('Elias har testat salt och socker. Båda löste sig. Elias säger: ”Alla vita korn löser sig i vatten.” Vad är bäst att testa nu?', 'Vita riskorn',
    [['Mer av samma salt','Vad vet Elias redan om salt? Vad skulle kunna visa att regeln är fel?'],['Brunt socker','Regeln gäller vita korn. Vad skulle kunna visa att den är fel?']],
    ['Vad behöver man hitta för att visa att regeln inte stämmer?','Leta efter något som är vitt men som kanske gör på ett annat sätt.'],
    'Riskorn är vita men löser sig inte. Ett enda sådant exempel visar att regeln inte gäller alla vita korn.'),
  V('Tre grupper testade samma sorts salt. Grupp 3 fick ett annat resultat. Vad är den troligaste orsaken?', 'De rörde inte om i glaset.',
    [['Salt löser sig bara ibland.','Gjorde alla grupper precis likadant? Jämför raderna.'],['De hade för mycket vatten.','Titta på kolumnen Vatten. Är något olika där?']],
    ['Vad gjorde grupp 3 som de andra inte gjorde?','Jämför raderna, en kolumn i taget.'],
    'Allt var lika utom omrörningen. Därför är det den som troligen gav ett annat resultat.',
    TABELL('Salt i vatten efter 1 minut', ['Grupp','Vatten','Rörde om?','Syns saltet?'], [['1','2 dl','ja','nej'],['2','2 dl','ja','nej'],['3','2 dl','nej','ja']])),
  V('En grupp gör samma test tre gånger. Varför är det bra?', 'Då märks det om något gick fel en av gångerna.',
    [['Gissningen blir rätt den tredje gången.','Kan ett test ändra vad man trodde från början? Vad ser man om svaren är olika?'],['Ämnet löser sig bättre för varje gång.','Varje test börjar om med nytt ämne. Vad ser man om svaren är olika?']],
    ['Vad skulle du tro om två svar var lika och ett var annorlunda?','Tänk på att man kan råka mäta fel.'],
    'Får man samma svar flera gånger kan man lita mer på det. Är ett svar annorlunda får man leta efter vad som blev fel.'),
  N('Klassen undrar: ”Löser sig små sockerkorn snabbare än stora?” Vilken plan ger ett rättvist test?', 2,
    [[1,'Hur många saker är olika i den planen? Titta på vattnet.'],[3,'Vad är det klassen vill jämföra? Är kornen olika i den planen?'],[4,'Hur många saker är olika i den planen? Titta på omrörningen.']],
    ['Vad är det enda som ska vara olika?','Pröva en plan i taget. Räkna hur många saker som skiljer.'],
    'I plan 2 är bara kornens storlek olika. I plan 1 och 4 är två saker olika. I plan 3 är kornen lika stora.',
    { ...RADER('Små korn i varmt vatten och stora korn i kallt vatten.','Små korn och stora korn i lika mycket och lika varmt vatten. Ingen rör om.','Små korn i båda glasen, men olika mycket vatten.','Små korn med omrörning och stora korn utan omrörning.'), instr:'Skriv planens nummer.' }),
  O('Sara ska berätta om sin undersökning för klassen. Ordna meningarna så att det går att följa med.', ['Efteråt syntes inte sockret, men sanden låg på botten.','Därför säger jag att socker löser sig, men inte sand.','Jag ville veta om socker och sand löser sig i vatten.','Jag tog en sked av varje i lika mycket vatten och rörde.'], 'CDAB',
    ['Vad behöver klassen veta allra först?','Leta efter vad Sara ville veta, vad Sara gjorde, vad som hände och vad det betyder.'],
    'Sara börjar med frågan (C), sedan hur testet gjordes (D), vad som hände (A) och sist slutsatsen (B).', 'Vad syftar ”efteråt” och ”därför” på? Vad måste komma före dem?'),
  V('Två webbsidor säger olika. Vilken sida är bäst att lita på?', 'Sida 2, för den berättar om ett försök',
    [['Sida 1, för den är kortast att läsa','Blir något sant av att det är kort? Vilken sida visar hur man vet?'],['Båda lika mycket, för båda är webbsidor','De säger ju olika. Vilken av dem visar hur man vet?']],
    ['Vilken sida förklarar hur man vet att det stämmer?','Leta efter något som har hänt, inte bara något som påstås.'],
    'Sida 2 berättar vad någon gjorde och vad som hände. Det går att kontrollera. Det är också bra att jämföra med läroboken.',
    TEXT('Två webbsidor', 'Sida 1: ”Saltet försvinner i vatten.”', 'Sida 2: ”Saltet finns kvar. Vattnet fick torka bort, och då låg saltet på fatet.”'))
];

omrade({ arskurs:'4', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak4-vad-loser-sig', spar:1, uppgift:L1[1] },
    { del:'kemi-ak4-vad-loser-sig', spar:1, uppgift:L1[6] },
    { del:'kemi-ak4-vad-loser-sig', spar:2, uppgift:L2[0] },
    { del:'kemi-ak4-vad-loser-sig', spar:2, uppgift:L2[4] },
    { del:'kemi-ak4-vad-loser-sig', spar:3, uppgift:L3[2] },
    { del:'kemi-ak4-vad-loser-sig', spar:3, uppgift:L3[6] }
  ],
  delar:{
'kemi-ak4-vad-loser-sig': {
  titel:'Vad löser sig i vatten?',
  forklaring:[
    'En del ämnen [[löser sig]] i vatten. Då syns de inte längre, men de finns kvar i vattnet. Andra ämnen löser sig inte. De ligger på botten, flyter eller gör vattnet grumligt.',
    'Att lösa sig är inte samma sak som att [[smälta]]. För att smälta behövs värme. För att lösa sig behövs en vätska, till exempel vatten.',
    'I ett [[rättvist test]] ändrar man bara en sak, till exempel ämnet. Allt annat är lika: hur mycket vatten man tar, hur mycket ämne och hur länge man rör. Får man samma svar flera gånger kan man lita mer på det.',
    'En undersökning börjar med en fråga och en [[gissning]]. Sedan testar man och skriver ner sitt [[resultat]]. Sist kommer en [[slutsats]] som svarar på frågan. Försöket gör ni i klassrummet med läraren.'
  ],
  exempel:{ titel:'Exempel: Löser sig honung och ris?', steg:[
    'Fråga: Löser sig honung och ris i vatten?',
    'Gissning: Jag tror att honungen löser sig, men inte riset.',
    'Test: 2 dl vatten i varje glas, en tesked ämne, lika lång tid att röra. Bara ämnet är olika.',
    'Resultat: Honungen syns inte längre. Riset ligger på botten.',
    'Slutsats: Honung löser sig i vatten, men det gör inte ris.'] },
  ord:{
    'löser sig':'Ämnet blandar sig så fint med vattnet att det inte syns. Det finns kvar i vattnet.',
    'smälta':'Att gå från fast till flytande när det blir varmt, som när is blir vatten.',
    'rättvist test':'Ett test där bara en sak ändras. Allt annat är lika.',
    'gissning':'Det man tror ska hända. Man skriver den före testet.',
    'resultat':'Det som hände i testet.',
    'slutsats':'Svaret på frågan, när man har tittat på resultatet.'
  },
  antal:8,
  spar:{ 1:L1, 2:L2, 3:L3 },
  skriv:{
    uppgift:'En klass ville veta om socker och kork löser sig i vatten. De tog 2 dl vatten till varje ämne och rörde lika länge. Sockret syntes inte efteråt. Korkbitarna flöt på ytan.\n\nSkriv en kort redovisning, 3–5 meningar. Berätta vad klassen ville veta, hur de gjorde, vad som hände och vad de kom fram till.',
    checklista:['Jag har skrivit vad klassen ville veta och hur de gjorde.','Jag har skrivit resultatet för båda ämnena.','Jag har skrivit en slutsats som svarar på frågan.','Jag har skrivit 3–5 meningar.'],
    exempel:'Klassen ville veta om …',
    modell:{
      1:'Klassen ville veta om socker och kork löser sig i vatten. De rörde ner ämnena i lika mycket vatten. Sockret syntes inte, men korken flöt. Socker löser sig i vatten, men inte kork.',
      2:'Klassen ville veta om socker och kork löser sig i vatten. De tog 2 dl vatten till varje ämne och rörde lika länge. Efteråt syntes inte sockret. Korkbitarna flöt på ytan. Slutsatsen är att socker löser sig i vatten, men att kork inte gör det.',
      3:'Klassen undersökte om socker och kork löser sig i vatten. Testet var rättvist, för bara ämnet var olika, medan vattnet och tiden var lika. Sockret syntes inte efteråt, men korkbitarna flöt på ytan. Därför är slutsatsen att socker löser sig i vatten och att kork inte gör det. Sockret finns ändå kvar i vattnet, och det skulle synas om vattnet fick torka bort.'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
