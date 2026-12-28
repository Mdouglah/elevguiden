/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 9: Kropp och hälsa. */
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

/* ---------- Gener och arv ---------- */
/* Korsningsschema: överst och till vänster står föräldrarnas alleler, i rutorna ungarnas. En ruta kan vara '?'. */
const SKEMA = (topp, sida, rutor, om) => { const t = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="18">${s}</text>`;
  let s = `<text x="180" y="14" text-anchor="middle">förälder 1</text><text x="10" y="110">förälder 2</text>${t(145, 38, topp[0])}${t(215, 38, topp[1])}${t(95, 85, sida[0])}${t(95, 145, sida[1])}`;
  rutor.forEach((r, i) => { const x = 110 + (i % 2) * 70, y = 48 + Math.floor(i / 2) * 60; s += `<rect x="${x}" y="${y}" width="70" height="60" fill="none" stroke="currentColor" stroke-width="2"/>${t(x + 35, y + 37, r)}`; });
  return { figure:`<svg viewBox="0 0 300 178" role="img" aria-label="Korsningsschema för ${om}. Förälder 1 har ${topp.join(' och ')} överst. Förälder 2 har ${sida.join(' och ')} till vänster. Rutorna, från vänster till höger: ${rutor.map(r => r === '?' ? 'frågetecken' : r).join(', ')}.">${s}</svg>` }; };

const G1 = [
  T('I cellkärnan ligger DNA packat i långa enheter. En hund har 78 sådana i nästan varje cell. Vad kallas en sådan enhet?', 'kromosom', ['kromosomer','kromosomen','kromosomerna'],
    [['gen','En gen är en del av DNA:t. Vad heter hela den packade enheten?'],['cell','Enheterna ligger inne i cellen. Vad heter de?']],
    ['Vad heter det som ligger i par i cellkärnan?','Ordet börjar på k. Varje sådan innehåller många gener.'],
    'Den kallas kromosom. Hundar har 78 kromosomer i 39 par. I varje par kommer en från varje biologisk förälder.', 'Vad kallas DNA som är packat i cellkärnan?'),
  N('En katt har 38 kromosomer i sina vanliga celler. En könscell har hälften så många. Hur många kromosomer finns i en äggcell från en katt?', 19,
    [[38,'Så många finns i en vanlig cell. Hur många har en könscell?'],[76,'Du har fördubblat. Har en könscell fler eller färre än en vanlig cell?']],
    ['Har könsceller fler eller färre kromosomer än andra celler?','När äggcellen och spermien möts ska det bli 38 tillsammans.'],
    '38 : 2 = 19 kromosomer. Äggcellen har 19 och spermien har 19. Tillsammans blir det 38 i kattungens första cell.'),
  V('Hos kaniner är kort päls (K) dominant och lång päls (k) recessiv. En kanin har allelerna Kk. Hur ser pälsen ut?', 'Den är kort.',
    [['Den är lång.','Hur många k behövs för att den recessiva egenskapen ska synas?'],['Den är halvlång.','Blandas egenskaperna när den ena är dominant?']],
    ['Vilken av bokstäverna står för den dominanta allelen?','Vad räcker det med för att en dominant egenskap ska synas?'],
    'Pälsen är kort. Ett K räcker, för K är dominant. Kaninen bär ändå på allelen för lång päls och kan föra den vidare.'),
  V('Hos en sorts tomat är röd frukt (R) dominant och gul frukt (r) recessiv. Vilka alleler har en planta med gula tomater?', 'rr',
    [['Rr','Vad händer med färgen om det finns ett R?'],['RR','Vilken färg ger R?']],
    ['Hur många recessiva alleler måste finnas för att egenskapen ska synas?','Stryk de svar där det finns en dominant allel.'],
    'Gult är recessivt och syns bara när plantan har två likadana, rr. Både RR och Rr ger röda tomater.'),
  V('Hos en del kor är ”utan horn” (H) dominant och ”horn” (h) recessiv. Vad ska stå i rutan med frågetecknet?', 'Hh',
    [['HH','Vilken bokstav står till vänster om rutan?'],['hh','Vilken bokstav står rakt ovanför rutan?']],
    ['Vilka två bokstäver möts i rutan?','Gå rakt upp från rutan och ta en bokstav. Gå sedan rakt åt vänster och ta en till.'],
    'Rakt ovanför står H och till vänster står h. I rutan ska det stå Hh. En sådan kalv får inga horn, för H är dominant.',
    SKEMA(['H','h'],['h','h'],['Hh','hh','?','hh'],'horn hos kor')),
  N('Korsningsschemat visar två kaniner. K ger kort päls och är dominant. k ger lång päls. Hur många av de fyra rutorna visar ungar med lång päls?', 2,
    [[1,'Leta i varje ruta. Hur många rutor har två små k?'],[4,'Alla rutor har minst ett k. Räcker det för lång päls?'],[3,'Vilka rutor saknar ett stort K?']],
    ['Vilka alleler ger lång päls?','Gå igenom en ruta i taget och leta efter två likadana, små bokstäver.'],
    'Lång päls kräver kk. Två av rutorna har kk. Varje unge har alltså 2 chanser av 4 att få lång päls, det vill säga 50 procent.',
    SKEMA(['K','k'],['k','k'],['Kk','kk','Kk','kk'],'päls hos kaniner')),
  V('En jordgubbsplanta skickar ut en lång reva. Där revan når jorden växer en ny planta. Den har bara en förälder. Vad gäller för den nya plantans gener?', 'De är likadana som förälderns gener.',
    [['De är hälften så många som förälderns.','När halveras antalet: när en reva växer eller när könsceller bildas?'],['De är nya och kommer från jorden.','Vad tar växten upp ur jorden? Finns det gener där?']],
    ['Har det behövts några könsceller här?','Revan är en del av den gamla plantan. Vad händer med DNA när vanliga celler delar sig?'],
    'Den nya plantan växer fram genom vanlig celldelning. Då kopieras allt DNA. Föräldern och den nya plantan har därför samma gener.'),
  V('En gren från en hortensia sätts i sur jord, och en annan gren från samma buske sätts i jord som inte är sur. Den första plantan får blå blommor och den andra får rosa. Plantorna har samma gener. Vad förklarar skillnaden?', 'Miljön',
    [['Generna','Vad står det i uppgiften om plantornas gener?'],['En dominant allel','Kan två plantor med samma gener ha olika alleler?']],
    ['Vad är lika för plantorna, och vad är olika?','Det som är lika kan inte förklara en skillnad.'],
    'Generna är desamma, men jorden är olika. Hos vissa hortensior beror färgen på hur sur jorden är. Egenskaper kan alltså påverkas av både gener och miljö.'),
  V('Varifrån kommer generna i en hundvalps celler?', 'Hälften från varje biologisk förälder',
    [['Mest från den förälder som valpen liknar','Hur många kromosomer kommer från varje könscell? Beror det på utseendet?'],['Mest från modern, för valpen växer i hennes mage','Vilka två celler bildade valpens första cell?']],
    ['Vilka två celler möts när en valp blir till?','Äggcellen och spermien har lika många kromosomer.'],
    'En kromosom i varje par kommer från äggcellen och en från spermien. En valp kan ändå likna den ena föräldern mer, för alla alleler syns inte.')
];
const G2 = [
  V('Hos en del kor är ”utan horn” (H) dominant och ”horn” (h) recessiv. En ko och en tjur utan horn får en kalv som får horn. Vad kan man säga om föräldrarna?', 'Båda har allelerna Hh.',
    [['Båda har allelerna HH.','Kan kalven då få ett h?'],['Den ena har HH och den andra hh.','Hur skulle föräldern med hh se ut?']],
    ['Vilka alleler måste kalven ha för att få horn?','Kalven har fått ett h från varje förälder. Vad måste föräldrarna också ha, eftersom de saknar horn?'],
    'Kalven har hh och har fått ett h från varje förälder. Föräldrarna saknar horn, så de har också ett H. Båda är Hh. Den recessiva allelen fanns där hela tiden men syntes inte.'),
  N('Hos majs är lila korn (P) dominant och gula korn (p) recessiv. Två plantor med allelerna Pp korsas. Majskolven får 400 korn. Ungefär hur många gula korn kan man vänta sig?', 100,
    [[300,'Vilken färg får korn med PP eller Pp?'],[200,'Hälften av rutorna i schemat har Pp. Vilken färg ger det?'],[133,'Förhållandet är 3 till 1. Hur många delar är det tillsammans?']],
    ['Vilka alleler ger gula korn?','Rita ett korsningsschema. Hur stor del av rutorna har pp?'],
    'Schemat ger PP, Pp, Pp och pp. En ruta av fyra blir gul. 400 : 4 = 100 korn. Det är det antal man kan vänta sig, men slumpen gör att det sällan blir exakt så.'),
  V('Enligt ett korsningsschema väntar man sig 95 gula korn av 380 på en majskolv. När kornen räknas är 101 gula. Vad är den rimligaste förklaringen?', 'Slumpen ger ofta små avvikelser från schemat.',
    [['Korsningsschemat är fel.','Hur stor är skillnaden jämfört med alla korn på kolven?'],['Den gula allelen har blivit dominant.','Kan en allel byta egenskap för att det blev sex korn fler?']],
    ['Visar ett korsningsschema vad som måste hända eller vad som är troligt?','Jämför med att singla slant 100 gånger. Blir det alltid exakt 50 av varje?'],
    'Schemat visar chansen för varje korn. Vilken allel ett korn får avgörs av slumpen. Därför hamnar resultatet nära det väntade men sällan exakt på det.'),
  V('Hos en sorts möss är svart päls (B) dominant och brun päls (b) recessiv. En svart mus får ungar med en brun. Några av ungarna är bruna. Vilka alleler har den svarta musen?', 'Bb',
    [['BB','Vilken färg skulle alla ungar få då?'],['bb','Vilken färg skulle musen själv ha då?']],
    ['Vilka alleler har en brun unge?','Den bruna ungen har fått ett b från varje förälder.'],
    'En brun unge har bb och har fått ett b från den svarta musen. Musen är själv svart, så den har också ett B. Den har alltså Bb.'),
  V('Hos lejongap ger allelerna AA röda blommor och BB vita blommor. Plantor med AB får rosa blommor. Vad visar det?', 'Ingen av allelerna är helt dominant över den andra.',
    [['Den röda allelen är dominant över den vita.','Vilken färg skulle AB då ha fått?'],['Den vita allelen är recessiv och syns därför inte.','Är blommorna med AB lika röda som de med AA?']],
    ['Hur skulle blommorna med AB se ut om det röda var dominant?','Jämför färgen hos AB med färgen hos AA och BB.'],
    'Blommorna med AB ser varken ut som AA eller BB. Båda allelerna påverkar färgen. Så fungerar en del egenskaper. Regeln om dominant och recessiv gäller alltså inte alla gener.'),
  N('Hos lejongap ger allelerna AA röda blommor, AB rosa och BB vita. Två rosa plantor korsas och ger 80 nya plantor. Ungefär hur många av dem kan man vänta sig blir rosa?', 40,
    [[20,'Så många väntas bli röda. I hur många rutor står det AB?'],[60,'Det är alla som har minst ett A. Får alla de samma färg?'],[80,'Kan två rosa plantor ge ungar med AA eller BB?']],
    ['Vilka kombinationer kan två plantor med AB ge?','Fyll i ett korsningsschema och räkna rutorna med en av varje bokstav.'],
    'Schemat ger AA, AB, AB och BB. Två rutor av fyra är AB, alltså hälften. 80 : 2 = 40 rosa plantor.'),
  O('Ordna hur en kattunge får sina gener.', ['Den första cellen får kromosomer från båda föräldrarna.','Det bildas könsceller med hälften av kromosomerna.','Cellen delar sig många gånger och DNA kopieras varje gång.','Äggcellen och spermien smälter samman.'], 'BDAC',
    ['Vad måste finnas innan två könsceller kan mötas?','Kattungen börjar som en enda cell. Vad händer före och efter det?'],
    'Könsceller bildas (B) och smälter samman (D). Då får den första cellen kromosomer från båda (A). När den delar sig kopieras DNA (C), så nästan alla celler får samma gener.', 'Kan cellen dela sig innan äggcellen och spermien har mötts?'),
  V('En siameskatt har samma gener för pälsfärg i hela kroppen. Ändå är öronen, tassarna och svansen mörka, medan resten är ljus. Färgen bildas bara där huden är svalare. Vad visar det?', 'Miljön påverkar hur en gen märks.',
    [['Öronen har andra gener än magen.','Vad står det i uppgiften om generna i kroppens olika delar?'],['Pälsfärgen har inget med gener att göra.','Alla kattraser får inte mörka öron. Vad skiljer dem åt?']],
    ['Vad är lika i öronen och på magen, och vad är olika?','Temperaturen är inte en gen. Vad är den i stället?'],
    'Katten har en allel som bara ger mörk färg där det är svalt. Genen och temperaturen avgör alltså tillsammans hur pälsen ser ut. Så är det med många egenskaper: arv och miljö samspelar.'),
  N('En häst har 64 kromosomer i sina vanliga celler och en åsna har 62. Mulan är en unge till en häst och en åsna. Könscellerna har hälften så många kromosomer som vanliga celler. Hur många kromosomer har en mula i sina vanliga celler?', 63,
    [[126,'Du har lagt ihop alla. Hur många finns i varje könscell?'],[32,'Så många kommer från hästen. Hur många kommer från åsnan?'],[31,'Så många kommer från åsnan. Hur många kommer från hästen?']],
    ['Hur många kromosomer finns i hästens könscell, och hur många i åsnans?','Räkna ut varje könscell för sig och lägg ihop.'],
    'Hästen: 64 : 2 = 32. Åsnan: 62 : 2 = 31. Mulan: 32 + 31 = 63 kromosomer. Det är ett udda tal, så alla kan inte bilda par. Därför kan mulor nästan aldrig få ungar.')
];
const G3 = [
  V('Hos en del kor är ”utan horn” (H) dominant och ”horn” (h) recessiv. En bonde vill veta om en tjur utan horn har HH eller Hh. Vilken plan ger det säkraste svaret?', 'Många kalvar med kor som har horn',
    [['Många kalvar med kor som har HH','Hur skulle alla de kalvarna se ut, oavsett tjurens alleler?'],['En enda kalv med en ko som har horn','Vad vet bonden om just den kalven inte får horn?']],
    ['Vilken ko ger säkert ett h till sin kalv?','Tänk ut vilka kalvar det blir om tjuren har HH, och vilka det blir om den har Hh. När syns skillnaden?'],
    'Kor med horn har hh. Har tjuren HH får ingen kalv horn. Har tjuren Hh får ungefär hälften horn. Med många kalvar syns skillnaden tydligt, men en enda kalv kan sakna horn av en slump.'),
  N('Hos en sorts tomat är röd frukt (R) dominant och gul frukt (r) recessiv. En planta med RR korsas med en planta med rr. De nya plantorna korsas sedan med varandra och ger 120 plantor. Ungefär hur många av de 120 väntas få röda tomater?', 90,
    [[120,'Det gäller den första generationen. Vilka alleler har de plantor som korsas sedan?'],[30,'Så många väntas få gula. Hur många är kvar?'],[60,'Så många väntas ha Rr. Vilka fler får röd frukt?']],
    ['Vilka alleler får alla plantor i den första generationen?','Gör ett schema för varje generation. Räkna rutorna med minst ett R i det andra schemat.'],
    'Första korsningen: RR och rr ger bara Rr. Andra korsningen: Rr och Rr ger RR, Rr, Rr och rr. Tre av fyra är röda. 0,75 · 120 = 90 plantor.'),
  N('Hos kaniner är kort päls (K) dominant och lång päls (k) recessiv. Två kaniner med Kk får två ungar. Varje unge får sina alleler oberoende av den andra. Hur många procent är chansen att båda ungarna får lång päls?', 6.25,
    [[25,'Det är chansen för en unge. Hur stor del av de gångerna gäller det också nästa unge?'],[50,'Ska chanserna läggas ihop? Blir det mer troligt att det händer två gånger än en?'],[12.5,'Du har halverat. Vad är en fjärdedel av en fjärdedel?']],
    ['Hur stor är chansen att en unge får kk?','När två saker ska hända båda två multiplicerar man chanserna. Skriv dem i decimalform.'],
    'Chansen för en unge med kk är 1 av 4 = 0,25. För båda: 0,25 · 0,25 = 0,0625 = 6,25 %.'),
  V('Två kaniner har varje gång 1 chans på 4 att få en unge med lång päls. De tre första ungarna får kort päls. Vad gäller för den fjärde?', 'Chansen är fortfarande 1 på 4.',
    [['Den får säkert lång päls.','Betyder 1 på 4 att det alltid blir exakt en av fyra?'],['Chansen är nu större än 1 på 4.','Kan den nya ungens alleler påverkas av syskonens?']],
    ['Minns slumpen vad som har hänt förut?','Jämför med en tärning. Vad är chansen för en sexa när du precis har slagit tre ettor?'],
    'Varje unge är en ny dragning. Chansen är 1 på 4 varje gång. Schemat visar vad som är troligt i genomsnitt för många ungar, inte ordningen i en kull.'),
  V('Hos marsvin är svart päls (B) dominant och brun päls (b) recessiv. Tabellen visar ungarna från tre korsningar. I vilken av dem hade föräldrarna troligen Bb och bb?', 'Korsning 3',
    [['Korsning 1','Kan en förälder med bb och en med Bb få enbart svarta ungar så många gånger?'],['Korsning 2','Där är ungefär en fjärdedel bruna. Hur stor del väntar du dig av Bb och bb?']],
    ['Hur stor del bruna ungar ger Bb och bb i ett korsningsschema?','Räkna ut ungefär hur stor del som är bruna i varje rad.'],
    'Bb och bb ger hälften svarta och hälften bruna. Det passar korsning 3. I korsning 2 är ungefär en fjärdedel bruna, som för Bb och Bb. I korsning 1 har troligen en av föräldrarna BB.',
    TABELL('Marsvinsungar', ['Korsning','Svarta','Bruna'], [['1','40','0'],['2','31','9'],['3','19','21']])),
  V('En rubrik lyder: ”Forskare har hittat genen för längd. Nu går det att räkna ut exakt hur lång en människa blir.” Vad är den viktigaste invändningen?', 'Många gener påverkar längden, och det gör miljön också.',
    [['Längden beror bara på miljön och inte på generna.','Har generna alls ingen betydelse för hur långa olika arter och individer blir?'],['Genen för längd går bara att se hos växter.','Finns gener hos både växter och människor?']],
    ['Räcker det med en gen för att förklara en sådan egenskap?','Längd varierar steglöst. Hur många olika resultat ger en enda gen med två alleler?'],
    'De flesta egenskaper hos människor styrs av många gener och påverkas av miljön. Längden påverkas av tusentals ställen i DNA och till exempel av mat under uppväxten. Ett enkelt korsningsschema räcker inte.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Tänk på en kanin med Kk. Vilka alleler kan den ge sin unge?'],[3,'Jämför RR och Rr hos en röd tomat. Vad syns utanpå?'],[4,'Tänk på två grenar från samma buske som växer i olika jord. Blir de alltid lika?']],
    ['Vilken mening blandar ihop vad som syns med vad som är vanligt?','Säger ordet dominant något om hur många i en grupp som har allelen?'],
    'Mening 2 stämmer inte. Dominant betyder att allelen syns när den finns. Det säger inget om hur vanlig den är. Hos många koraser är horn vanligast fast allelen för horn är recessiv.',
    { ...RADER('En recessiv allel kan föras vidare fast den inte syns.','En dominant allel är alltid vanligare än en recessiv.','Två organismer kan se lika ut men ha olika alleler.','Två organismer med samma gener kan se olika ut.'), instr:'Skriv meningens nummer.' }),
  V('En odlare vill veta om ljuset påverkar hur höga blommorna i en sort blir. Skillnader i gener ska inte störa resultatet. Vilken plan är bäst?', 'Grenar från en planta, hälften i starkt ljus',
    [['Frön från många plantor, hälften i starkt ljus','Har alla de fröna samma gener?'],['Grenar från en planta, alla i starkt ljus','Vad kan odlaren jämföra med?']],
    ['Vad ska vara lika och vad ska vara olika i försöket?','Hur får man många plantor med samma gener? Och hur ser man vad ljuset gör?'],
    'Grenar från samma planta har samma gener. Sätter man hälften i starkt och hälften i svagt ljus, och har allt annat lika, beror en skillnad i höjd troligen på ljuset.'),
  V('Hos en sorts tomat är röd frukt (R) dominant och gul frukt (r) recessiv. Varje år slänger en odlare alla plantor med gul frukt och sparar frön från de röda. Ändå dyker det upp gula tomater igen, år efter år. Varför?', 'Allelen r finns dold hos röda plantor.',
    [['Allelen R blir till r när plantan åldras.','Ändras generna av att en planta blir äldre?'],['Odlaren har sparat för få frön varje år.','Vad i de sparade fröna kan ge gul frukt?']],
    ['Vilka alleler kan en röd planta ha?','Två röda plantor kan ge en gul. När händer det?'],
    'Röda plantor kan ha Rr. När två sådana korsas får en av fyra plantor i genomsnitt rr och gul frukt. Allelen blir ovanligare för varje år, men den försvinner långsamt eftersom den inte syns.')
];

/* ---------- Relationer, sexualitet och samtycke ---------- */
const R1 = [
  V('Hiba och Vera är ihop. Hiba vill hålla Vera i handen på stan men vet inte om Vera vill det bland folk. Vad är ett bra sätt att ta reda på det?', 'Fråga Vera och lyssna på svaret.',
    [['Ta Veras hand, för de är ju ihop.','Räcker det att vara ihop för att veta vad den andra vill just nu?'],['Titta om andra par på stan håller hand.','Säger andra par något om vad Vera vill?']],
    ['Vem vet vad Vera vill?','Det Vera vill kan vara olika på olika platser och olika dagar.'],
    'Bara Vera vet. En kort fråga räcker, och båda svaren är okej. Att fråga är vanlig omtanke, också när man har varit ihop länge.'),
  T('Alla som är med vill, och de visar det med ord eller handling. Vilket ord brukar man använda för det?', 'samtycke', ['samtycket','samtycker','samtycka','ett samtycke'],
    [['respekt','Respekt är viktigt, men vilket ord betyder att alla vill och visar det?'],['tillåtelse','Det ligger nära. Vilket ord handlar om att alla som är med vill?'],['frivillighet','Det är nästan samma sak. Vilket ord börjar på ”sam-”?']],
    ['Vad är gemensamt för alla som är med: att de känner varandra eller att de vill?','Ordet börjar på samma sätt som ”samarbete”.'],
    'Det kallas samtycke. Det gäller i stort och smått: en kram, en kyss, en bild och sex. Man kan ändra sig när som helst.', 'Vilket ord betyder att alla som är med vill och visar det?'),
  V('Elias och Noah kramas efter en film. Noah säger: ”Nu räcker det.” Vad visar respekt?', 'Elias släpper taget direkt.',
    [['Elias frågar varför innan Elias släpper.','Behöver Noah ge ett skäl för att det ska gälla?'],['Elias kramar lite till, för Noah ville ju nyss.','Vad är det som gäller: vad Noah ville förut eller vad Noah säger nu?']],
    ['När börjar det Noah säger att gälla?','Pröva varje svar: Får Noah bestämma över sin egen kropp just då?'],
    'Noahs ord gäller genast. Man behöver inte förklara varför man vill sluta. Den andra kan bli lite besviken, men det är inte Noahs ansvar.'),
  V('Vad betyder begreppet sexuell läggning?', 'Vem man kan bli kär i eller attraherad av',
    [['Vilket kön man själv känner att man har','Det handlar om vem man är. Vad handlar läggning om?'],['Hur många man har varit ihop med hittills','Har man en läggning även om man aldrig har varit ihop med någon?']],
    ['Handlar begreppet om en själv eller om vem man dras till?','Tänk på orden homosexuell, bisexuell och heterosexuell. Vad beskriver de?'],
    'Sexuell läggning handlar om vem man kan bli kär i eller attraherad av. Man kan till exempel vara homosexuell, bisexuell eller heterosexuell. En del känner lite eller ingen sexuell attraktion och kallar sig asexuella. Ingen behöver bestämma sig eller berätta.'),
  V('Vilket av de här skyddar mot både könssjukdomar och graviditet?', 'Kondom',
    [['P-piller','De skyddar mot det ena. Hindrar en tablett smitta mellan två personer?'],['Klamydiatest','Ett test visar om man har en infektion. Skyddar det i förväg?']],
    ['Vad behövs för att hindra smitta från en person till en annan?','Pröva varje alternativ med två frågor: Stoppar det smitta? Hindrar det en graviditet?'],
    'Kondom eller femidom skyddar mot båda, enligt 1177. På en ungdomsmottagning kan man få råd om skydd, och där är alla välkomna oavsett läggning och kön.'),
  V('En vuxen person har blivit utsatt för ett brott för en månad sedan. Personen är inte i fara nu men vill ha stöd av någon som lyssnar. Vart passar det bäst att ringa?', 'Brottsofferjouren, 116 006',
    [['Larmnumret, 112','När ska man ringa det numret? Pågår det en akut fara?'],['BRIS, 116 111','För vilken ålder finns BRIS?']],
    ['Är det bråttom, och hur gammal är personen?','Stryk först det nummer som är till för akut fara. Se sedan vilka de andra är till för.'],
    'Brottsofferjouren stöder den som har utsatts för brott, också utan polisanmälan. Man kan vara anonym. Den som är under 18 år kan ringa både dit och till BRIS. Vid akut fara ringer man 112.'),
  V('Sara har tagit en bild på sina vänner och vill lägga ut den. Omar syns på bilden. Vad är rätt sak att göra först?', 'Fråga Omar om det är okej.',
    [['Lägga ut den och ta bort den om Omar klagar.','Hur många kan ha sett eller sparat bilden innan dess?'],['Lägga ut den, för Omar visste att den togs.','Är det samma sak att vilja vara med på en bild och att vilja ha den på nätet?']],
    ['Vad har Omar hittills sagt ja till?','Att bli fotograferad är en sak. Att bli visad för många är en annan.'],
    'Ett ja till fotot är inte ett ja till att det sprids. Den som lägger ut bilden har ansvar för att fråga först.'),
  V('En svensk lag från 2018 handlar om när sex är ett brott. Vad är det avgörande i den lagen?', 'Om alla deltar frivilligt',
    [['Om alla känner varandra','Kan någon man känner göra något mot ens vilja?'],['Om någon har protesterat högt','En del blir tysta och stilla när de är rädda. Vad är det lagen frågar efter?']],
    ['Vad måste gälla för alla som är med?','Lagen handlar om viljan hos dem som är med.'],
    'Lagen säger att sex ska vara frivilligt. Den som har sex med någon som inte deltar frivilligt begår ett brott, och ansvaret är helt och hållet den personens. Den som vill prata om det kan vända sig till skolans elevhälsa, ungdomsmottagningen eller BRIS, 116 111.'),
  V('Amir berättar för Yusuf att Amir är kär i en kille i nian. Amir säger: ”Det stannar mellan oss.” Vad visar att Yusuf är en bra vän?', 'Yusuf berättar det inte för någon.',
    [['Yusuf berättar det bara för en person till.','Vad bad Amir om? Vem får bestämma vilka som ska veta?'],['Yusuf frågar killen i nian vad killen tycker om Amir.','Vad bad Amir om? Vem bestämmer när killen ska få veta?']],
    ['Vems sak är det att berätta?','Läs vad Amir säger en gång till.'],
    'Vem man är kär i är ens egen sak att berätta. Förtroende betyder att den andra kan lita på det man har lovat. Det gäller i vänskap lika mycket som i kärlek.')
];
const R2 = [
  V('Lova och Ali är ihop. I vilken av situationerna försöker Lova kontrollera Ali?', 'Lova bestämmer vilka Ali får följa på nätet.',
    [['Lova blir besviken när Ali inte hinner ses.','Får man vara besviken? Bestämmer Lova något åt Ali då?'],['Lova frågar varje dag hur Ali har haft det.','Är det en fråga eller ett krav? Kan Ali svara som Ali vill?']],
    ['I vilken situation förlorar Ali rätten att välja själv?','Skilj på att känna något, att fråga något och att bestämma något.'],
    'Att vara besviken eller nyfiken är vanligt. Kontroll är när en person bestämmer över den andra. Den som blir kontrollerad har inte gjort något fel och kan prata med till exempel kuratorn på skolan.'),
  V('I Sverige är sex med någon som är under 15 år förbjudet. Vad är syftet med gränsen?', 'Att skydda barn från att bli utnyttjade',
    [['Att tala om när man är redo för sex','Är alla redo på samma födelsedag? Vad är lagen till för?'],['Att straffa den som är under 15 år','Vem är det lagen vill skydda?']],
    ['Vem har ansvaret enligt lagen: den som är under eller den som är över gränsen?','En åldersgräns i lagen kan vara till för att skydda. Vem behöver skydd här?'],
    'Gränsen finns för att skydda barn och unga. Lagen riktar sig mot den som har sex med ett barn, inte mot barnet. Den är inte till för att straffa två unga som är nästan lika gamla och som båda vill. Då tittar man på ålder, mognad och om båda verkligen ville. Över 15 år gäller fortfarande att allt ska vara frivilligt. Ingen måste vara redo vid en viss ålder. Den som är under 15 år och har frågor eller har varit med om något kan alltid prata med elevhälsan, ungdomsmottagningen eller BRIS, 116 111.'),
  V('En privat bild på en elev har skickats vidare mellan flera personer utan att eleven ville det. Vem har ansvar för spridningen?', 'Alla som har skickat bilden vidare',
    [['Bara den som började sprida den','Vad har de andra gjort med bilden?'],['Bara företaget bakom appen','Vem valde att trycka på ”skicka”?']],
    ['Vad har varje person i kedjan valt att göra?','Räkna upp dem som gjorde att bilden nådde fler.'],
    'Var och en som skickar vidare har ansvar för det. Att sprida nakenbilder av någon som inte vill det är ett brott, även om personen har skickat bilden själv till någon. Är personen under 18 år kan det också vara ett brott för andra att ha bilden kvar. Den som har fått en sådan bild ska inte skicka den vidare, utan berätta för en vuxen. Den som är med på bilden har inte gjort fel och kan få hjälp av till exempel elevhälsan, BRIS (116 111) eller polisen (114 14).'),
  V('På en affisch står det: ”Skolkuratorn berättar aldrig något för någon.” Affischen är inte helt riktig. Vad behöver läggas till?', 'Kuratorn måste agera om en ung person far illa.',
    [['Kuratorn ska berätta allt för klassens lärare.','Ska kuratorn berätta allt? När måste kuratorn agera, och för vem?'],['Kuratorn får bara lyssna och aldrig hjälpa till.','Vad är kuratorns arbete på skolan?']],
    ['Finns det något som är viktigare än tystnadsplikten?','Alla som arbetar i skola och vård har en särskild plikt när det gäller den som är under 18 år.'],
    'Kuratorn har tystnadsplikt. Men är någon under 18 år och kan fara illa måste kuratorn kontakta socialtjänsten, så att personen får hjälp. Det kallas anmälningsplikt. Det finns fler undantag. Ibland kan till exempel en vårdnadshavare eller en lärare behöva få veta något. Fråga gärna kuratorn vad som gäller innan du berättar.'),
  V('Maja har sagt ja till att vara med i en väns videoklipp. Dagen därpå ångrar sig Maja, innan klippet har lagts ut. Vad gäller?', 'Maja får ta tillbaka sitt ja.',
    [['Majas ja gäller, för det gavs först.','Kan man vilja en sak i dag och en annan i morgon?'],['Majas nej gäller om Maja har ett bra skäl.','Vem ska i så fall avgöra om skälet är bra nog?']],
    ['Är ett ja ett löfte som man måste hålla?','Pröva regeln på en kram. Vad händer om man vill sluta mitt i?'],
    'Ett ja gäller bara så länge man vill. Samma sak gäller en kram, en kyss och sex. Den som får ett ändrat svar visar respekt genom att sluta, utan att kräva en förklaring.'),
  V('Ett vuxet par använder p-piller men inte kondom. Ingen av dem har testat sig. Vad saknar de skydd mot?', 'Könssjukdomar',
    [['Graviditet','Vad är p-piller till för?'],['Både graviditet och könssjukdomar','Vilket av de två skyddar p-piller mot?']],
    ['Vad gör p-piller, och vad gör de inte?','Fråga vad som hindrar smitta från att gå mellan två personer.'],
    'P-piller skyddar mot graviditet men inte mot könssjukdomar. Kondom skyddar mot båda. De flesta som har klamydia får inga symtom, och testet är gratis på en mottagning. Mer information finns hos 1177 och UMO.'),
  T('Vad kallas en persons egen känsla av vilket kön hen har? Skriv det sammansatta ord som börjar på ”köns”.', 'könsidentitet', ['könsidentiteten','köns identitet','könsidentiteter','könstillhörighet'],
    [['läggning','Läggning handlar om vem man dras till. Vad heter det som handlar om vem man är?'],['könsuttryck','Könsuttryck är till exempel kläder och frisyr. Vad heter själva känslan av vem man är?']],
    ['Handlar det om vem man är eller om vem man blir kär i?','Den andra delen av ordet betyder ”vem man är”.'],
    'Det heter könsidentitet. En transperson har en annan könsidentitet än det kön som registrerades vid födseln. Den som är cis känner sig som det kön som registrerades. Könsidentiteten säger inget om vem man blir kär i.', 'Vilket ord på ”köns-” handlar om vem man känner att man är?'),
  V('Diskrimineringslagen skyddar mot att bli sämre behandlad för sin sexuella läggning. Vad betyder det i skolan?', 'Alla ska behandlas lika väl, oavsett läggning.',
    [['Skyddet gäller bara den som är homosexuell.','Står det i uppgiften att lagen bara gäller en viss läggning?'],['Eleverna måste berätta om sin läggning för skolan.','Behöver skolan veta något för att behandla alla lika väl?']],
    ['Vilka har en sexuell läggning?','Lagen talar om vad som är förbjudet. Vem måste göra något: skolan eller eleven?'],
    'Lagen gäller alla, och ingen behöver berätta om sin läggning. Lagen skyddar också könsidentitet och könsuttryck, som i lagen heter ”könsöverskridande identitet eller uttryck”. Den som blir illa behandlad kan prata med en vuxen på skolan.'),
  V('Lo vill kyssas. Kim säger: ”Inte i dag.” Lo frågar om och om igen, tills Kim säger: ”Okej då.” Varför är det inte ett frivilligt ja?', 'Lo har tjatat sig till svaret.',
    [['Ett ja gäller bara om det är skrivet.','Behöver frivillighet visas på papper? Vad hände före Kims svar?'],['Man kan aldrig ändra ett nej till ett ja.','Kan man ändra sig av egen vilja? Vad fick svaret att ändras här?']],
    ['Vad hade Kim redan svarat?','Fråga dig vad som fick svaret att ändras: Kims egen vilja eller Los frågor.'],
    'Kim hade redan svarat. Ett ja som kommer av tjat är inte ett fritt val, och det är Lo som har ansvar för att sluta fråga. Den som känner sig pressad av någon kan prata med skolsköterskan, kuratorn eller BRIS, 116 111.')
];
const R3 = [
  V('När går det Felix gör från omtanke till kontroll?', 'När Felix kräver bevis och svarar med tystnad',
    [['När Felix frågar om Adam har kommit hem','Får Adam svara som Adam vill då? Händer något om svaret dröjer?'],['När de skriver till varandra varje kväll','Är det antalet meddelanden eller vad de används till som är viktigt?']],
    ['Vad händer med Adam om Adam inte gör som Felix vill?','Jämför första och andra stycket. I vilket av dem finns det ett krav och ett straff?'],
    'Att fråga om någon har kommit hem är omtanke. När Felix kräver en bild och slutar prata om den inte kommer, styr Felix vad Adam gör. Det är Felix som har ansvar för det. Adam har inte gjort något fel. Den som känner igen sig kan prata med till exempel kuratorn eller ungdomsmottagningen.',
    TEXT('Kom hem säkert', 'Adam och Felix är ihop. Felix skriver ofta på kvällen: ”Kom du hem säkert?” Adam svarar ibland direkt och ibland nästa morgon. Båda är nöjda med det.', 'Efter en tid vill Felix ha en bild som visar var Adam är. Kommer det ingen bild pratar Felix inte med Adam på flera dagar. Felix säger: ”Jag gör det bara för att jag bryr mig.”')),
  V('Någon skriver på nätet: ”Enligt samtyckeslagen måste man skriva på ett kontrakt före sex.” Vilken rättelse stämmer med lagen?', 'Lagen kräver frivillighet, inte papper.',
    [['Kontraktet behövs bara den första gången.','Står det något om kontrakt i lagen alls?'],['Lagen gäller bara dem som inte är ihop.','Gör lagen skillnad på om man är ihop eller inte?']],
    ['Hur kan man visa att man vill, enligt lagen?','Ett papper kan bara visa vad någon tyckte när det skrevs. Vad händer om personen ändrar sig?'],
    'Lagen säger att man ska se på om frivilligheten har visats med ord, handling eller på annat sätt. Ett kontrakt skulle inte ens hjälpa, för man får alltid ändra sig. Ett sätt att kontrollera påståendet är att läsa hos UMO eller Riksdagen.'),
  V('Enligt brottsbalken kan frivillighet visas med ord, med handling eller på annat sätt. Vad betyder det för den som är osäker på vad den andra vill?', 'Den ska ta reda på det och annars låta bli.',
    [['Den får räkna med ett ja tills den hör ett nej.','Vad är det lagen kräver: ett nej eller frivillighet?'],['Den behöver bara lyssna på ord och inte på kroppen.','På vilka fler sätt än ord kan man visa vad man vill, enligt texten?']],
    ['Vem har ansvar för att veta: den som vill något eller den andra?','Lagen utgår från frivillighet. Vad vet man om den när man är osäker?'],
    'Är man osäker vet man inte om den andra vill. Då pausar man och frågar. Den som ändå fortsätter kan göra sig skyldig till ett brott. I lagen finns också brottet oaktsam våldtäkt. Det gäller den som är grovt oaktsam, till exempel struntar i en tydlig risk att den andra inte vill. Elevhälsan, ungdomsmottagningen och BRIS, 116 111, hjälper både den som har blivit utsatt och den som är orolig för att ha gått över någons gräns.'),
  V('Tabellen beskriver tre hjälpvägar. P är 16 år och vill testa sig för klamydia. Q är 45 år och har blivit utsatt för ett brott. R är 14 år och vill chatta om något jobbigt. Vilket förslag passar bäst?', 'P till 1, Q till 3, R till 2',
    [['P till 2, Q till 3, R till 1','Vilken av hjälpvägarna kan ta ett prov?'],['P till 1, Q till 2, R till 3','Vilken hjälpväg är bara till för den som är under 18 år?']],
    ['Vad behöver var och en: ett prov, stöd efter ett brott eller någon att skriva med?','Börja med den person som bara kan få hjälp på ett ställe. Kontrollera sedan åldern för de andra.'],
    'På ungdomsmottagningen kan P testa sig. Brottsofferjouren stöder Q, oavsett ålder. R är under 18 år och kan chatta med BRIS. Vet man inte vart man ska vända sig kan skolsköterskan eller kuratorn hjälpa till att välja.',
    TABELL('Tre hjälpvägar', ['Vart','För vem','Hjälp'], [['1 Ungdoms\u00ADmottagning','unga','råd, prov'],['2 BRIS 116 111','under 18','chatt, råd'],['3 Brottsoffer\u00ADjouren 116 006','brottsoffer','stöd, råd']])),
  N('Tänk dig att 200 personer testar sig för klamydia. 10 procent av dem har infektionen. Av dem som har den märker 3 av 4 ingenting. Hur många personer har klamydia utan att märka något?', 15,
    [[20,'Så många har infektionen. Hur många av dem märker ingenting?'],[5,'Så många märker något. Hur många är de andra?'],[150,'Du har räknat 3 av 4 på alla 200. Hur många har infektionen?']],
    ['Hur många av de 200 har infektionen?','Räkna i två steg: först de som har klamydia, sedan de av dem som inte märker något.'],
    '0,10 · 200 = 20 personer har klamydia. 0,75 · 20 = 15 märker ingenting. Talen är skrivna för övningen, men 1177 skriver att de flesta inte får några symtom. Därför kan man inte lita på att det märks. Testet är gratis på en mottagning.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Den ena delen handlar om vem man dras till och den andra om vem man är. Kan båda gälla?'],[3,'Gäller respekt bara när man är kär i varandra?'],[4,'Vad gör var och en som skickar en bild vidare?']],
    ['Vilken mening använder ordet ”alltid” om en känsla?','Fråga om det som står i meningen kan användas för att begränsa någon.'],
    'Mening 2 stämmer inte. Svartsjuka är en känsla som många har ibland. Den bevisar ingenting om kärlek och ger ingen rätt att bestämma över någon. Vill man prata om en relation finns elevhälsan, ungdomsmottagningen och BRIS, 116 111.',
    { ...RADER('En person kan vara både homosexuell och transperson.','Svartsjuka är alltid ett bevis på kärlek.','Också en vän kan gå över någons gränser.','Den som är ihop med någon har rätt att träffa sina egna vänner.'), instr:'Skriv meningens nummer.' }),
  V('I en film kysser en person plötsligt en annan mitt i en mening. Musiken blir romantisk och sedan är de ihop. En elev ska skriva en saklig kritik av scenen. Vilken mening passar bäst?', 'Scenen visar inte om den andra ville.',
    [['Alla filmer ger en falsk bild av kärlek.','Kan man säga det om alla filmer efter att ha sett en scen?'],['Filmer borde inte få handla om kyssar.','Är det kyssen eller sättet den visas på som är frågan?']],
    ['Vad får tittaren inte veta?','En saklig kritik pekar på något bestämt i scenen och överdriver inte.'],
    'Scenen hoppar över frågan om den andra ville bli kysst. Musiken får det att verka självklart. I filmer syns det ofta inte hur man tar reda på vad någon vill, men i verkligheten går det bra att fråga.'),
  V('Nova berättar för Ella att någon har spridit en privat bild på Nova. Ella vill vara ett bra stöd. Vad är bäst att säga?', '”Det är inte ditt fel. Ska vi prata med kuratorn?”',
    [['”Säg inget till någon, så glömmer alla det snart.”','Får Nova någon hjälp då? Vem kan hjälpa till att få bort en bild?'],['”Vi tar reda på vem det var och hämnas i kväll.”','Kan det göra läget värre? Vem har till uppgift att utreda ett brott?']],
    ['Vad behöver den som har blivit illa behandlad få höra?','Ett bra stöd lägger inte skulden på Nova och låter ingen vara ensam med problemet.'],
    'Ansvaret ligger hos den som spred bilden. En vuxen kan hjälpa till att anmäla det och få bort bilden. Man kan prata med elevhälsan, ungdomsmottagningen eller BRIS (116 111). Polisen har nummer 114 14 när det inte är akut.'),
  V('I en debatt säger någon: ”Den som inte har något att dölja kan ge sitt lösenord till sin partner.” Vilket motargument är starkast?', 'Privatliv är en rätt, inte ett tecken på lögn.',
    [['Lösenord är för långa för att komma ihåg.','Handlar påståendet om minnet eller om tillit?'],['Den som frågar om lösenord är alltid elak.','Kan man veta det om alla? Vad är det i själva påståendet som inte håller?']],
    ['Vad antar påståendet om den som säger nej?','Pröva tanken på en dagbok. Betyder en stängd dagbok att någon ljuger?'],
    'Påståendet får ett nej att se misstänkt ut. Men alla har rätt till ett privatliv, också i ett förhållande. Meddelanden innehåller dessutom sådant som vänner har berättat i förtroende. Tillit är att inte behöva kontrollera.')
];

const GA = 'biologi-ak9-gener-och-arv', RS = 'biologi-ak9-relationer-och-samtycke';
omrade({ arskurs:'9', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:GA, spar:1, uppgift:G1[2] },
    { del:RS, spar:1, uppgift:R1[0] },
    { del:GA, spar:1, uppgift:G1[5] },
    { del:RS, spar:2, uppgift:R2[4] },
    { del:GA, spar:2, uppgift:G2[1] },
    { del:RS, spar:2, uppgift:R2[5] },
    { del:GA, spar:3, uppgift:G3[4] },
    { del:RS, spar:3, uppgift:R3[1] }
  ],
  delar:{
    [GA]:{
      titel:'Gener och arv',
      forklaring:[
        'I cellkärnan finns [[DNA|dna]], packat i [[kromosomer|kromosom]]. En [[gen]] är en del av DNA:t som påverkar en egenskap. Kromosomerna ligger i par. I varje par kommer en från varje [[biologisk förälder]]. [[Könsceller|könscell]] har bara en av varje par.',
        'En gen kan finnas i olika varianter, [[alleler|allel]]. En [[dominant]] allel syns om man har en eller två. En [[recessiv]] allel syns bara om man har två likadana. Den kan ändå föras vidare när den inte syns.',
        'Ett [[korsningsschema]] visar vilka kombinationer som kan bli till och hur stor chansen är. Vilken kombination en unge får avgörs av slumpen. Resultatet hamnar därför nära det väntade när ungarna är många, men sällan exakt på det.',
        'Alla egenskaper är inte så enkla. Ibland är ingen allel helt dominant. De flesta egenskaper hos människor styrs av många gener och påverkas av miljön. Därför räknar vi här på växter och djur.'
      ],
      exempel:{ titel:'Exempel: Marsvin med virvlar', steg:[
        'Hos marsvin är päls med virvlar (V) dominant och slät päls (v) recessiv.',
        'Ett marsvin med VV får ungar med ett som har vv.',
        'Den ena föräldern ger alltid V. Den andra ger alltid v.',
        'Alla fyra rutor i schemat blir därför Vv.',
        'Slutsats: Alla ungar får virvlar, men alla bär också på allelen för slät päls.'
      ] },
      ord:{
        'dna':'Molekylen som bär arvsanlagen.',
        'kromosom':'Packat DNA i cellkärnan. En kromosom innehåller många gener.',
        'gen':'En del av DNA:t som påverkar en egenskap.',
        'allel':'En variant av en gen, till exempel K eller k.',
        'dominant':'Syns även om man bara har en sådan allel.',
        'recessiv':'Syns bara om man har två likadana alleler.',
        'korsningsschema':'En ruta med fyra fält som visar vilka alleler ungarna kan få.',
        'korsa':'Låta två växter eller djur få avkomma med varandra.',
        'könscell':'En äggcell eller en spermie. Den har hälften av kromosomerna.',
        'biologisk förälder':'Den som man har fått hälften av sina gener från.',
        'generation':'Ett led av föräldrar eller ungar.'
      },
      antal:8,
      spar:{ 1:G1, 2:G2, 3:G3 },
      skriv:{ uppgift:'En hundtidning har fått en fråga: ”Våra två svarta labradorer har fått åtta valpar. Tre av dem är bruna. Hur är det möjligt?” Skriv tidningens svar. Hos svarta och bruna labradorer är svart (B) dominant och brunt (b) recessivt. (Gula labradorer har en annan förklaring och behövs inte här.) Skriv 6–8 meningar.',
        checklista:['Jag använder orden dominant och recessiv och förklarar dem.','Jag skriver vilka alleler föräldrarna och de bruna valparna har.','Jag förklarar vad slumpen betyder för antalet bruna valpar.','Jag har skrivit 6–8 meningar.'],
        exempel:'Hej! Det är helt möjligt, och förklaringen finns i hundarnas gener …',
        modell:{
          1:'Det är möjligt att två svarta hundar får bruna valpar. Svart är dominant. Det betyder att det räcker med ett B för att hunden ska bli svart. Brunt är recessivt och syns bara när hunden har två b. Era hundar har båda Bb. De bruna valparna har fått ett b från varje förälder och har bb. Hur många det blir beror på slumpen.',
          2:'Hej! Förklaringen är att båda era hundar bär på en allel för brun päls. Svart är dominant, så en hund med Bb blir svart. Brunt är recessivt och syns bara hos en hund med bb. När två hundar med Bb får valpar är chansen 1 på 4 att en valp får bb. Av åtta valpar väntar man sig alltså ungefär två bruna. Ni fick tre, och det beror på slumpen. Ingenting är fel med valparna eller deras föräldrar.',
          3:'Hej! Era hundar är svarta, men de bruna valparna avslöjar att båda har allelerna Bb. En dominant allel, som B, syns även när det bara finns en. En recessiv allel, som b, kan däremot vara dold i flera generationer och syns först när en valp får två. Varje valp i er kull hade 1 chans på 4 att få bb. Det väntade antalet av åtta är därför två, men varje valp är en ny dragning. Tre bruna är alltså inget konstigt i en så liten kull. Först med hundratals valpar skulle andelen hamna nära en fjärdedel.'
        } }
    },
    [RS]:{
      titel:'Relationer, sexualitet och samtycke',
      forklaring:[
        'En bra relation bygger på respekt och förtroende. Båda får ha egna vänner och säga nej. När en person bestämmer över den andra kallas det [[kontroll]]. Vem man blir kär i hör till ens [[sexuella läggning|sexuell läggning]]. Vilket kön man själv känner att man har är ens [[könsidentitet]]. Alla har samma rättigheter, och ingen behöver berätta.',
        '[[Samtycke|samtycke]] betyder att alla som är med vill och visar det. Man får ändra sig när som helst. Tystnad är inte ett ja. Enligt [[samtyckeslagen]] från 2018 ska sex alltid vara frivilligt. Huvudregeln i lagen är att sex med någon under 15 år är ett brott, även om personen säger ja. Ansvaret ligger alltid hos den som går över gränsen, aldrig hos den som blir utsatt.',
        'Kondom skyddar mot [[könssjukdomar|könssjukdom]] och graviditet. Andra [[preventivmedel]], som p-piller, skyddar bara mot graviditet. De flesta som har klamydia märker inget. Därför är det bra att testa sig efter sex utan kondom.',
        'Vill du prata med någon? Elevhälsan på din skola och ungdomsmottagningen finns för dig. UMO.se har fakta för unga. BRIS har nummer 116 111 för dig under 18 år. Brottsofferjouren har 116 006. Vid akut fara: ring 112. Du kan också få hjälp om du är orolig för att du själv har gått över någons gräns. Skolans kurator och vården har [[tystnadsplikt]], men måste kontakta socialtjänsten om någon under 18 år kan fara illa. Det finns några fler undantag. Fråga gärna vad som gäller innan du berättar.'
      ],
      exempel:{ titel:'Exempel: En kram på perrongen', steg:[
        'Situation: Mira och Tove är nya vänner. Mira brukar kramas i stället för att säga hej då. Tove står stilla med händerna i fickorna.',
        'Vad vet Mira? Tove har inte sagt nej, men inte heller visat att en kram är okej.',
        'Vad gör Mira? Mira frågar: ”Kram eller vinka?”',
        'Tove svarar: ”Vinka.” Mira ler och vinkar.',
        'Slutsats: Mira tog reda på vad Tove ville i stället för att gissa. Det tog två sekunder.'
      ] },
      ord:{
        'samtycke':'Att alla som är med vill och visar det med ord eller handling.',
        'frivillig':'När man själv vill, utan att någon tvingar, tjatar eller pressar.',
        'samtyckeslagen':'Den del av brottsbalken som säger att sex måste vara frivilligt. Den gäller sedan den 1 juli 2018.',
        'brottsbalken':'Den lag som beskriver många av brotten i Sverige.',
        'kontroll':'När en person bestämmer över en annan, till exempel vem den andra får träffa.',
        'sexuell läggning':'Vem man kan bli kär i eller attraherad av.',
        'könsidentitet':'Vilket kön man själv känner att man har.',
        'transperson':'En person som inte känner sig som det kön som registrerades vid födseln.',
        'könssjukdom':'En infektion som kan smitta vid sex, till exempel klamydia.',
        'preventivmedel':'Något som skyddar mot graviditet, till exempel p-piller. Kondom skyddar också mot könssjukdomar.',
        'tystnadsplikt':'Att den som arbetar inom till exempel vården inte får berätta vidare det man säger. Det finns undantag.',
        'anmälningsplikt':'Att den som arbetar i till exempel skola och vård måste kontakta socialtjänsten om någon under 18 år kan fara illa.',
        'diskriminering':'När någon behandlas sämre för till exempel sin läggning eller könsidentitet.'
      },
      antal:8,
      spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{ uppgift:'En skola gör ett informationsblad till sina nya elever. Skriv en kort faktatext om var man kan få hjälp och vad som skiljer hjälpvägarna åt. Välj minst tre: elevhälsan, ungdomsmottagningen, BRIS, Brottsofferjouren och 112. Skriv bara fakta och inget om dig själv. Skriv 6–8 meningar.',
        checklista:['Jag beskriver minst tre hjälpvägar.','Jag skriver vad som skiljer dem åt, till exempel ålder eller vilken hjälp man får.','Jag skriver när man ska ringa 112.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det finns flera ställen dit man kan vända sig, och de hjälper till med olika saker …',
        modell:{
          1:'Det finns flera ställen där man kan få hjälp. På skolan finns elevhälsan. Där kan man prata med en kurator eller en skolsköterska. BRIS är till för den som är under 18 år. Man kan ringa 116 111 eller chatta. På ungdomsmottagningen kan man få råd och testa sig för könssjukdomar. Är det akut fara ska man ringa 112.',
          2:'Olika hjälpvägar passar för olika saker. Elevhälsan finns på skolan, så dit kan man gå under skoldagen. Ungdomsmottagningen är en del av vården, och där kan man både prata och ta prover. BRIS är för den som är under 18 år och går att ringa eller chatta med, utan att säga sitt namn. Brottsofferjouren stöder den som har blivit utsatt för brott, oavsett ålder. Numret är 116 006. Vid akut fara ringer man 112.',
          3:'Vilken hjälp som passar beror på vad som har hänt och hur bråttom det är. Vid akut fara ringer man alltid 112. Är det inte akut kan man börja hos elevhälsan, för den finns nära och kan hjälpa till att hitta rätt. Ungdomsmottagningen kan göra sådant som de andra inte kan, till exempel ta prover. BRIS och Brottsofferjouren nås på telefon, och hos båda kan man vara anonym. Skillnaden är att BRIS är för alla under 18 år, medan Brottsofferjouren stöder den som har utsatts för brott. Personal i skolan och vården har tystnadsplikt, men de måste kontakta socialtjänsten om någon under 18 år kan fara illa. Det är bra att veta innan man berättar.'
        } }
    }
  }
});
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 9: Natur och miljö. */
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

/* ---------- Människan och ekosystemen ---------- */
const ORN = TEXT('Havsörnen och gifterna', 'Havsörnen är en av våra största rovfåglar. Den har mycket breda vingar och syns på långt håll när den seglar över vattnet. Vid Östersjön äter den fisk och sjöfåglar. På 1970-talet var den nära att försvinna därifrån. Paren byggde bon och lade ägg år efter år, men få ägg kläcktes. Skalen var tunna och gick sönder.', 'Forskare hittade två gifter i äggen: DDT, som användes mot insekter, och PCB, som fanns i bland annat elektrisk utrustning. Gifterna hade följt med vattnet ut i havet. De bryts ner mycket långsamt och lagras i djurens fett.', 'Under 1970-talet började Sverige och andra länder förbjuda ämnena. På 1980-talet började örnarna få fler ungar. I dag finns havsörnen åter längs kusten, enligt Naturvårdsverket.');

const E1 = [
  V('Sjögull är en främmande vattenväxt med gula blommor. En motorbåt kör rakt igenom en matta av sjögull, så att bitar av växten lossnar. Vad kan bli följden?', 'Sjögull börjar växa på fler platser.',
    [['Mattan växer tätare, men bara på samma plats.','Vart tar bitar som flyter i vattnet vägen?'],['Bitarna dör så snart de har lossnat från bottnen.','Kan en bit av en växt leva vidare och få nya rötter?']],
    ['Vad händer med bitarna när de har lossnat?','Följ en av bitarna med vattnet till nästa vik.'],
    'Bitar som lossnar kan flyta iväg, slå rot och bilda nya bestånd. Därför ber Havs- och vattenmyndigheten båtförare att inte köra genom sjögull.'),
  T('En fiskart växer till med 40 ton per år. Varje år tar båtarna upp 70 ton. Vad kallas det när man fiskar mer än vad som hinner växa till?', 'överfiske', ['överfisket','överfiska','överfiskning','utfiskning','överfiskat'],
    [['övergödning','Övergödning handlar om för mycket näring. Vad är det för mycket av här?'],['fiske','Allt fiske är inte för stort. Vilket ord visar att det är för mycket?']],
    ['Vad händer med antalet fiskar år efter år?','Ordet är sammansatt. Första delen betyder ”för mycket”.'],
    'Det kallas överfiske. Beståndet, alltså alla fiskar av arten i området, minskar med 70 − 40 = 30 ton varje år.', 'Vilket ord betyder att man tar upp för mycket fisk?'),
  O('Vitryggig hackspett äter insektslarver som lever i döda lövträd. Ordna orsakskedjan.', ['Hackspetten hittar mindre mat.','Insekterna får färre träd att leva i.','Döda björkar och aspar tas bort ur skogen.'], 'CBA',
    ['Vilken händelse är det människan som gör?','Fråga efter varje steg: vad händer sedan?'],
    'De döda träden tas bort (C). Då får insekterna färre livsmiljöer (B), och hackspetten hittar mindre mat (A). En åtgärd är att lämna kvar döda lövträd.', 'Vad måste ha hänt innan insekterna blir färre?'),
  N('Fladdermöss av arten brunlångöra undviker starkt ljus. Diagrammet visar hur många som räknades vid en kyrka före och efter att väggarna fick strålkastare. Hur många färre fladdermöss var det efteråt?', 40,
    [[20,'Så många var kvar. Hur många hade försvunnit?'],[80,'Ska du lägga ihop staplarna eller jämföra dem?'],[60,'Så många var det före. Hur stor är skillnaden mellan staplarna?']],
    ['Vad visar den övre stapeln, och vad visar den undre?','Läs av båda staplarna och räkna ut skillnaden.'],
    '60 − 20 = 40 färre fladdermöss. Diagrammet är skrivet för övningen, men forskare har sett att brunlångöron har minskat vid upplysta kyrkor i Sverige.',
    STAPLAR('Fladdermöss vid kyrkan','antal',80,20,[['före ljuset',60],['efter ljuset',20]])),
  V('Vilket av exemplen beskriver en målkonflikt?', 'Ett kraftverk ger el men stoppar laxens väg till lekplatserna.',
    [['En sjö får renare vatten och samtidigt fler fiskar.','Krockar de två sakerna, eller går de åt samma håll?'],['En skola planterar träd och får mer skugga på gården.','Finns det något mål som blir sämre av träden i exemplet?']],
    ['I vilket exempel är det två bra saker som krockar?','Leta efter ett exempel där man vinner något och samtidigt förlorar något.'],
    'El från vattenkraft är ett bra mål. Att laxen kan nå sina lekplatser är också ett bra mål. När båda inte går att nå helt på samma gång finns en målkonflikt.'),
  V('En damm i en å gör att öringen inte kan simma upp till platserna där den lägger sin rom. Kraftverket ska vara kvar. Vilken åtgärd passar bäst?', 'Bygga en väg för fisken förbi dammen',
    [['Mata öringen nedanför dammen varje vår','Är det mat som öringen saknar?'],['Göra dammen högre så att vattnet blir djupare','Vad händer med hindret om dammen blir högre?']],
    ['Vad är det som hindrar öringen?','En bra åtgärd gör något åt själva orsaken till problemet.'],
    'Problemet är att vägen är stängd. En fiskväg, till exempel en liten bäck runt dammen, kan låta en del av fiskarna passera medan kraftverket är kvar.'),
  V('Den som fiskar hummer måste släppa tillbaka hummer som är för små. Vad är det viktigaste skälet?', 'De ska hinna få avkomma innan de fångas.',
    [['De är en främmande art i Sverige.','Vill man ha fler eller färre av en art som man släpper tillbaka?'],['De är farliga för andra djur i havet.','Skulle man släppa tillbaka dem då?']],
    ['Vad behöver ske för att det ska finnas hummer också om tio år?','Tänk på vad en ung hummer ännu inte har gjort.'],
    'Minimimåttet gör att fler humrar hinner föröka sig innan de får fångas. Då kan beståndet hålla sig kvar fast människor fiskar.'),
  V('Regnvatten från gator för med sig smuts och näringsämnen. En kommun leder vattnet till en damm innan det rinner ut i en sjö. Vad är dammen bra för?', 'En del av smutsen och näringen stannar i dammen.',
    [['Sjön får mer näring än den fick förut.','Vad har hunnit sjunka till botten innan vattnet når sjön?'],['Vattnet i dammen blir rent nog att dricka.','Vad är målet: dricksvatten eller en renare sjö?']],
    ['Vad händer med smuts när vattnet står nästan stilla?','Jämför vattnet som rinner in i dammen med vattnet som rinner ut.'],
    'I det lugna vattnet sjunker smuts till botten, och växter tar upp en del av näringen. Då når mindre av det sjön, och risken för övergödning minskar.'),
  V('Fjällräven lever på kalfjället. När klimatet blir varmare kan den större rödräven leva högre upp på fjället än förut. Vad kan bli följden för fjällräven?', 'Den får konkurrens om maten.',
    [['Den påverkas inte, för de är två olika arter.','Kan två arter äta samma sorts byten?'],['Den får fler byten när det finns två rävarter.','Blir det mer eller mindre mat till var och en?']],
    ['Vad äter de båda rävarna?','Båda jagar bland annat smågnagare. Vad händer när fler söker samma mat?'],
    'Rödräven tar byten och lyor som fjällräven behöver. I Sverige hjälper man fjällräven, till exempel med foderplatser. Arbetet har gett resultat: arten har blivit vanligare sedan år 2000.')
];
const E2 = [
  V('I havet fanns bara små mängder av gifterna i vattnet. Varför blev just havsörnen så hårt drabbad?', 'Den äter djur som redan har samlat gifter i sina kroppar.',
    [['Den dricker mer vatten än andra djur gör.','Var lagras gifterna enligt texten: i vattnet eller i djurens fett?'],['Den bodde närmast platsen där gifterna gjordes.','Vad står det om var örnen lever? Vad äter den?']],
    ['Var i näringskedjan finns örnen?','En fisk äter många små djur, och örnen äter många fiskar. Vad händer med mängden gift i varje led?'],
    'Gifterna bryts ner långsamt och lagras i fett. I varje led i näringskedjan samlas mer. Örnen finns högst upp och får därför i sig mest.', ORN),
  V('Gifterna förbjöds på 1970-talet, men det dröjde till 1980-talet innan örnarna började få fler ungar. Vad är den bästa förklaringen?', 'Gifterna fanns kvar länge i naturen.',
    [['Förbudet hade ingen verkan på örnarna.','Vad hände med ungarna till slut?'],['Örnarna fick först lära sig att bygga bon.','Vad gjorde örnparen redan under 1970-talet, enligt texten?']],
    ['Försvinner ett gift samma dag som det förbjuds?','Leta i texten efter hur snabbt ämnena bryts ner.'],
    'DDT och PCB bryts ner mycket långsamt. Det tog tid innan halterna i fisken och örnarna sjönk. En åtgärd kan alltså vara rätt även om resultatet dröjer.', ORN),
  N('Ett bestånd av sill är 1 200 ton. Det växer till med 20 procent på ett år. Under samma år fiskas 150 ton. Räkna först ut tillväxten på hela beståndet och dra sedan bort fångsten. Hur många ton är beståndet efter året?', 1290,
    [[1050,'Du har dragit bort fisket. Vad har du glömt att lägga till?'],[1440,'Så stort hade det blivit utan fiske. Vad ska dras bort?'],[1590,'Ska det som fiskas läggas till eller dras bort?'],[1070,'Du har räknat med 20 ton. Hur mycket är 20 procent av 1 200?']],
    ['Hur många ton är 20 procent av beståndet?','Lägg till tillväxten och dra bort fångsten.'],
    'Tillväxt: 0,20 · 1 200 = 240 ton. Efter året: 1 200 + 240 − 150 = 1 290 ton. Fångsten är mindre än tillväxten, så beståndet ökar.'),
  V('En gångväg går längs en å där fladdermöss jagar. Många vill ha ljus där för att känna sig trygga, men fladdermössen undviker ljus. Vilket förslag tar hänsyn till båda målen?', 'Låga lampor som tänds när någon går där',
    [['Starka lampor som lyser upp hela ån','Vilket av målen tar det förslaget hänsyn till?'],['Inga lampor alls, vare sig sommar eller vinter','Vad betyder det för dem som går där i mörker?']],
    ['Vilka är de två målen som krockar?','Pröva varje förslag två gånger: en gång för gångvägen och en gång för fladdermössen.'],
    'Lampor som sitter lågt, lyser neråt och bara tänds vid behov ger ljus på vägen men lämnar ån mörk större delen av natten. Det är en kompromiss: inget av målen nås helt, men båda får något.'),
  O('En dikad mosse är full av torv, alltså gamla växter som inte har brutits ner. Marken ska bli blöt igen. Ordna det som händer.', ['Mindre koldioxid lämnar marken.','Vattnet stiger i torven.','Diket läggs igen.','Syret når inte torven, så den bryts ner långsammare.'], 'CBDA',
    ['Vad är det människan gör?','Nedbrytarna i torven behöver syre. När får de mindre av det?'],
    'Diket läggs igen (C), vattnet stiger (B), nedbrytningen går långsammare (D) och mindre koldioxid lämnar marken (A). En blöt mosse är också livsmiljö för grodor och fåglar.', 'Vad måste hända innan syret stängs ute från torven?'),
  V('Stillahavsostronet är en främmande art på västkusten. Det tar plats och föda från blåmusslor. Samtidigt bildar det rev där en del små djur kan gömma sig. Vad visar exemplet?', 'En ny art kan gynna några arter och missgynna andra.',
    [['Främmande arter är bra för alla djur i havet.','Vad händer med blåmusslorna?'],['Främmande arter påverkar bara människor.','Vilka djur nämns i uppgiften?']],
    ['Vilka vinner och vilka förlorar när ostronet kommer?','Gör två listor: arter som får det bättre och arter som får det sämre.'],
    'Ostronet påverkar olika arter på olika sätt. Det räknas som invasivt i Sverige, för det kan förändra miljön mycket. Men för att förstå följderna måste man se hela ekosystemet.'),
  V('Vid en sjö byggdes ett nytt reningsverk. Tabellen visar läget före och tio år efter. Varför är det fortfarande mycket alger?', 'Fosfor lossnar från bottnen.',
    [['Reningsverket släpper ut mer än förut.','Jämför tabellens första rad före och efter. Vad har hänt?'],['Algerna klarar sig nu utan fosfor.','Hur mycket fosfor finns det i vattnet efter tio år?']],
    ['Varifrån kan fosforn komma om det inte är från land?','Läs tabellens rader en i taget. Vilken källa har inte minskat?'],
    'Sjön har samlat fosfor i bottnen i många år. En del lossnar och når vattnet igen. Därför kan en sjö behöva fler åtgärder än att stoppa utsläppen, till exempel att binda fosforn i bottnen.',
    TABELL('Fosfor i sjön, kilo per år', ['Källa','Före','Efter'], [['Från land','900','150'],['Från bottnen','400','400']])),
  N('Regnvatten från ett bostadsområde för med sig 40 kg fosfor per år mot en sjö. En ny damm fångar 45 procent av fosforn. Hur många kilo per år når ändå sjön?', 22,
    [[18,'Så mycket fångar dammen. Hur mycket fortsätter?'],[5,'45 är procent, inte kilo. Hur många kilo är 45 procent av 40?'],[55,'55 är andelen i procent. Hur många kilo är det?']],
    ['Hur stor andel rinner vidare?','Räkna ut hur många kilo dammen fångar, eller hur många procent som blir kvar i vattnet.'],
    'Dammen fångar 0,45 · 40 = 18 kg. Till sjön når 40 − 18 = 22 kg per år. Dammen gör nytta, men ensam räcker den kanske inte.'),
  V('Olika åtgärder kräver olika beslut. För vilken av dem behöver flera länder komma överens?', 'En gräns för sillfisket i Nordsjön',
    [['Nya lampor vid en gångväg i en stad','Vem bestämmer över lamporna i en stad?'],['Fler döda träd kvar i en skog','Behöver andra länder vara med när en skogsägare låter träd stå kvar?']],
    ['I vilket fall rör sig djuren mellan olika länders vatten?','Fråga för varje åtgärd: vem äger eller bestämmer över platsen?'],
    'Sillen simmar mellan olika länders vatten, och båtar från flera länder fiskar den. Om bara ett land minskar sitt fiske kan de andra ta mer. Därför behövs avtal.')
];
const E3 = [
  V('Tabellen visar tre val för en gammal damm i en å. Elin säger: ”Det viktigaste är att laxen kommer tillbaka, även om vi förlorar el.” Vilket val stöder Elins argument bäst?', 'Att riva dammen',
    [['Att bygga en fiskväg','Hur stor del av laxarna kommer förbi då? Vad sätter Elin främst?'],['Att inte göra något','Vad händer med laxen då, enligt tabellen?']],
    ['Vilken kolumn är viktigast för Elin?','Jämför bara den kolumnen först. Kontrollera sedan vad Elin är beredd att förlora.'],
    'Elin sätter laxen före elen. Då passar rivning bäst, för alla laxar kan passera. Någon som sätter elen främst kan med samma tabell komma fram till fiskvägen. Tabellen avgör inte vad som är viktigast, det är en värdering.',
    TABELL('Tre val (siffrorna är skrivna för övningen)', ['Val','El kvar','Lax förbi'], [['Inget','100 %','0 %'],['Fiskväg','95 %','60 %'],['Riva','0 %','100 %']])),
  N('2 000 unga laxar simmar ner mot havet. På vägen finns tre kraftverk. Vid varje kraftverk klarar sig 80 procent av dem som kommer dit. Hur många når havet?', 1024,
    [[800,'Du har dragit bort 20 procent av 2 000 tre gånger. Hur många kommer fram till det andra kraftverket?'],[1600,'Så många klarar det första. Hur många kraftverk är kvar?'],[1280,'Så många klarar de två första. Vad är kvar?']],
    ['Hur många laxar kommer fram till det andra kraftverket?','Räkna ut 80 procent en gång för varje kraftverk, och börja varje gång med dem som är kvar.'],
    '0,80 · 2 000 = 1 600. 0,80 · 1 600 = 1 280. 0,80 · 1 280 = 1 024 laxar. Flera hinder i rad ger tillsammans en stor påverkan, och därför måste man se på hela ån.'),
  V('Sjögull är en främmande vattenväxt. I vik A klippte man av växten. I vik B täckte man den med mörk duk. Vad kan man säga utifrån tabellen?', 'Duken verkar fungera bättre, men fler vikar behöver prövas.',
    [['Det är bevisat att duk alltid fungerar i alla sjöar.','Hur många vikar har prövats med duk?'],['Metoderna är lika bra, för båda ändrade ytan.','Åt vilket håll ändrades ytan i vik A?']],
    ['I vilken vik minskade växten?','En bra slutsats säger både vad resultatet visar och hur säkert det är.'],
    'I vik B minskade sjögullen, och i vik A ökade den. Avklippta bitar kan slå rot på nya ställen. Men en vik av varje sort är lite. Vikarna kan ha varit olika från början.',
    TABELL('Yta med sjögull, m² (skrivet för övningen)', ['Vik','Före','Efter'], [['A, klippt','40','70'],['B, duk','40','5']])),
  V('Att täcka en främmande vattenväxt med mörk duk dödar också andra växter under duken. I vilket läge är åtgärden mest rimlig?', 'När växten är ny och täcker en liten yta',
    [['När växten redan täcker nästan hela sjön','Hur mycket av sjöns övriga växter skulle då hamna under duk?'],['När ingen vet vilken växt det är','Vad kan gå förlorat om man täcker en växt som hör hemma där?']],
    ['När är skadan på andra växter som minst, och chansen att lyckas som störst?','Väg två saker mot varandra i varje läge: vad man vinner och vad man skadar.'],
    'En liten, ny yta kan gå att få bort helt, och få andra växter skadas. Är hela sjön täckt blir skadan stor och chansen liten. Därför är det värdefullt att upptäcka främmande arter tidigt.'),
  N('Ett fiskbestånd är 800 ton och växer till med 25 procent på ett år. Målet är att beståndet ska vara 880 ton när året är slut. Räkna tillväxten på hela beståndet. Hur många ton kan fiskas under året?', 120,
    [[200,'Det är hela tillväxten. Vad blir beståndet om allt det fiskas?'],[1000,'Så stort blir beståndet utan fiske. Hur stort ska det vara?'],[80,'Så mycket ska beståndet öka. Hur mycket växer det till under året?'],[125,'25 är procent. Hur många ton är 25 procent av 800?']],
    ['Hur stort skulle beståndet bli utan fiske?','Jämför det talet med målet.'],
    'Utan fiske: 800 + 0,25 · 800 = 1 000 ton. Målet är 880 ton. 1 000 − 880 = 120 ton kan fiskas. Fiskar man mindre än tillväxten får beståndet chans att öka.'),
  V('När en dikad mosse görs blöt igen minskar utsläppen av koldioxid, men utsläppen av metan ökar. Någon säger: ”Metan är en växthusgas. Alltså är det dåligt för klimatet att göra mossar blöta.” Vad saknas i resonemanget?', 'En jämförelse av alla gaser tillsammans',
    [['Ett bevis för att metan inte är en växthusgas','Stämmer det att metan är en växthusgas? Vad är det då som fattas?'],['En uppgift om hur många mossar som finns i världen','Behövs det för att veta vad som händer på den här mossen?']],
    ['Vilken gas pratar personen inte om?','En följd går åt ett håll och en annan åt motsatt håll. Vad måste man göra då?'],
    'Man måste väga det man vinner mot det man förlorar. Skogsstyrelsen bedömer att näringsrik, dikad torvmark i södra Sverige i genomsnitt ger klimatnytta när den blir blöt igen. På mager mark i norr är nyttan liten eller osäker.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Tänk på en äng som blir skog. Får alla arter det bättre?'],[3,'Kan en art störas av både fiske och för lite föda?'],[4,'Kan en skogsägare få mindre betalt i dag och ett rikare djurliv om tjugo år?']],
    ['Vilken mening säger att något alltid blir på ett visst sätt?','Pröva meningarna på potatis och tulpaner. De kommer från andra delar av världen.'],
    'Mening 2 stämmer inte. Många främmande arter, som potatis, sprider sig inte i naturen. Bara de som sprider sig och skadar naturen kallas invasiva.',
    { ...RADER('En åtgärd kan hjälpa en art och missgynna en annan.','Alla främmande arter blir invasiva.','Flera orsaker kan bidra till att en art minskar.','En åtgärd kan ha olika följder på kort och lång sikt.'), instr:'Skriv meningens nummer.' }),
  V('Fisket av hummer stoppas i ett område. Forskare vill veta om stoppet gör att hummern ökar. Vilket upplägg ger det säkraste svaret?', 'Räkna före och efter, både där och på en plats med fiske',
    [['Räkna hummer många gånger i området när stoppet har pågått i några år','Vad ska siffrorna jämföras med?'],['Räkna före och efter i området, men inte på någon annan plats','Hur vet man att hummern inte hade ökat ändå, till exempel av varmare vatten?']],
    ['Vad mer än stoppet kan ändra antalet hummer?','Det behövs två jämförelser: en i tid och en mellan platser.'],
    'Hummern kan öka eller minska av andra orsaker, som vädret. Om den ökar mer i området utan fiske än på den liknande platsen med fiske, är det troligt att stoppet är orsaken.'),
  V('En ort vill bygga en båtbrygga i en lugn vik där gäddan lägger sin rom bland växterna. Tre personer säger var sitt argument. Vilket argument väger in både naturen och människors behov?', '”Bygg vid klipporna, så får viken vara i fred.”',
    [['”Bygg i viken, för där är det närmast till affären.”','Vems behov nämns? Vad händer med gäddans rom?'],['”Bygg ingenting någonstans, för gäddan behöver viken.”','Vems behov nämns? Vad händer med dem som har båt?']],
    ['Vilka är de två intressena i frågan?','Stryk de argument som bara nämner det ena intresset.'],
    'Förslaget vid klipporna ger plats åt båtarna och lämnar gäddans lekplats orörd. Det kan ändå finnas nackdelar, till exempel mer blåst eller högre kostnad, så förslaget behöver undersökas.')
];

const EK = 'biologi-ak9-manniskan-och-ekosystemen';
/* ---------- Ny del: Genteknik. Fakta: Gentekniknämnden, Jordbruksverket, Nobelprize.org, EMA, lag (2006:351) ---------- */
const GK = 'biologi-ak9-genteknik';
const D1 = [
  V('Vilket är ett exempel på genteknik?', 'En gen från en bakterie sätts in i en bomullsplanta.',
    [['Två hundraser korsas för att få valpar med tjock päls.','Ändrade någon direkt i DNA, eller valde man bara föräldrar?'],['En odlare ger tomaterna mer ljus, vatten och näring.','Ändras plantornas gener av ljus och vatten?']],
    ['I vilket exempel arbetar någon direkt med generna?','Korsning och skötsel har människor hållit på med i tusentals år.'],
    'Vid genteknik arbetar man direkt med DNA i ett laboratorium. Vid korsning väljer man föräldrar, och slumpen avgör vilka gener ungarna får.'),
  T('Personer med diabetes typ 1 behöver ett ämne som sänker blodsockret. I dag gör förändrade bakterier eller jästceller ämnet i stora tankar. Vad heter ämnet?', 'insulin', ['insulinet','insuline','insolin','human insulin','humaninsulin'],
    [['socker','Socker höjer blodsockret. Vad heter ämnet som sänker det?'],['penicillin','Penicillin används mot bakterier. Vilket ämne sänker blodsockret?']],
    ['Kroppen gör det normalt i bukspottkörteln.','Ordet börjar på ins-.'],
    'Ämnet heter insulin. Tidigare togs det från grisar och kor. Nu gör förändrade celler insulin som är likadant som, eller mycket likt, det kroppen själv gör.', 'Vilket ämne i kroppen sänker blodsockret? Det börjar på ins-.'),
  V('Gensaxen har två delar: en guide och ett protein som klipper. En forskare byter ut guiden men behåller proteinet. Vad ändras?', 'Platsen där DNA klipps',
    [['Hur vasst proteinet är','Vilken av delarna är det som klipper?'],['Hur många celler djuret har','Vad är guidens uppgift?']],
    ['Vad gör en guide på ett museum eller en resa?','Den ena delen hittar och den andra klipper.'],
    'Guiden bestämmer var saxen ska klippa. Därför kan samma sax användas till många olika gener. Det är en stor anledning till att metoden blev så vanlig.'),
  V('En museivårdare vill veta om ett gammalt skinn kommer från en varg eller en hund. Vad behöver göras med provets DNA?', 'Läsa av det och jämföra',
    [['Klippa i det och ändra det','Vill vårdaren veta något eller förändra något?'],['Flytta det till en bakterie','Behöver man göra något nytt för att få svaret?']],
    ['Ska något förändras?','Vad måste man jämföra för att se vilket djur det är?'],
    'Man läser DNA från skinnet och jämför med DNA från vargar och hundar. Då ändras ingenting. Att läsa DNA är också genteknik.'),
  O('Ordna hur bakterier kan göra ett läkemedel åt människor.', ['Bakterierna blir många i en stor tank och gör ämnet.','Genen för ämnet sätts in i bakterier.','Ämnet renas och blir läkemedel.','Forskare tar fram människans gen för ämnet.'], 'DBAC',
    ['Vad måste man ha innan man kan sätta in det i bakterierna?','Vad måste göras innan en patient kan få läkemedlet?'],
    'Forskarna tar fram genen (D) och sätter in den i bakterier (B). Bakterierna blir fler och gör ämnet (A). Till sist renas det (C), så att inga bakterier följer med.', 'Vad behöver forskarna ha allra först? Och vad är det sista innan läkemedlet är klart?'),
  V('En häst har klonats. Det nya fölet har samma gener som den första hästen. Kommer fölet att bli likadant på alla sätt?', 'Nej, miljön och träningen påverkar också.',
    [['Ja, för generna bestämmer allt hos ett djur.','Blir enäggstvillingar likadana i allt de gör?'],['Nej, för en klon får alltid helt andra gener.','Vad står det i frågan om fölets gener?']],
    ['Tänk på enäggstvillingar. De har nästan samma gener.','Vad mer än gener påverkar hur ett djur blir?'],
    'Fölet får samma gener, men mat, träning och händelser i livet blir andra. Därför kan det springa olika fort och bete sig på ett eget sätt.'),
  N('En odlare testar DNA hos 250 små plantor. 12 procent av dem har en gen som skyddar mot mögel. Hur många plantor är det?', 30,
    [[12,'Det är procenten. Hur många plantor är 12 procent av 250?'],[300,'Så många plantor finns inte ens. Kontrollera var kommat ska vara.'],[25,'Det är 10 procent. Hur mycket är 2 procent till?']],
    ['Hur mycket är 10 procent av 250?','10 procent är 25. Hur mycket är 2 procent?'],
    '10 procent av 250 är 25 och 2 procent är 5. Det blir 25 + 5 = 30 plantor. Tack vare testet behöver odlaren inte vänta på mögel för att välja rätt.'),
  V('Vad betyder det att en växt är genetiskt modifierad?', 'Dess gener har ändrats med genteknik.',
    [['Den innehåller gener, till skillnad från andra växter.','Finns det någon levande växt som saknar gener?'],['Den har odlats helt utan jord och solljus.','Handlar ordet genetiskt om odlingen eller om DNA?']],
    ['Modifiera betyder ändra.','Vad är det som är ändrat, enligt ordet genetiskt?'],
    'Modifiera betyder ändra. Alla växter har gener, även de som växer vilt. Skillnaden är att någon har ändrat i dem med genteknik. Förkortningen är GMO.'),
  V('Var kommer CRISPR, alltså gensaxen, från början ifrån?', 'Från bakteriers eget skydd mot virus',
    [['Från en fabrik som gör operationssaxar','Är gensaxen gjord av metall?'],['Från en gen som bara finns hos människor','Vilka mycket små organismer studerade forskarna?']],
    ['Forskarna hittade den i naturen.','Vilka små organismer kan också angripas av virus?'],
    'Bakterier kan klippa sönder DNA från virus som angriper dem. Forskare lärde sig att styra saxen till andra platser. Emmanuelle Charpentier och Jennifer Doudna fick Nobelpriset för det.')
];
const D2 = [
  V('En potatissort har fått en gen från en vild potatis. Sorten tål bladmögel bättre. Vilken möjlighet ger det?', 'Odlaren kan använda mindre medel mot mögel.',
    [['Odlaren behöver aldrig mer vattna sin åker.','Vad är det sorten tål: torka eller mögel?'],['Odlaren kan vara säker på att inget går fel.','Kan en enda egenskap skydda mot allt?']],
    ['Vad brukar odlare göra när möglet kommer?','Vilken egenskap har potatisen fått?'],
    'Bladmögel är en vanlig sjukdom på potatis, och många åkrar sprutas flera gånger per år. Tål sorten möglet räcker det med mindre. Möglet kan dock förändras, så att skyddet blir sämre.'),
  V('En majs gör ett gift som dödar vissa insekter. Den odlas på samma fält i många år. Efter en tid hjälper giftet sämre. Vad är den bästa förklaringen?', 'Insekter som tålde giftet överlevde och fick ungar.',
    [['Insekterna tränade sig på att äta giftig majs.','Kan en insekt träna upp en egenskap och låta den gå i arv?'],['Majsen blev trött på att göra samma gift.','Kan en växt bli trött så som en människa?']],
    ['Alla insekter i en art är inte likadana.','Vilka insekter var kvar och fick ungar?'],
    'Det är naturligt urval. Några få insekter tålde giftet från början, och de fick flest ungar. Därför brukar odlare också så vanlig majs i närheten, så att insekter som inte tål giftet finns kvar.'),
  V('En patient har en lungsjukdom. Läkare ändrar en gen i cellerna i patientens lungor. Senare får patienten ett barn. Vad gäller för ändringen?', 'Barnet ärver den inte.',
    [['Barnet ärver den helt säkert.','Vilka celler blir till ett barn?'],['Barnet ärver den om det är en pojke.','Finns ändringen i de celler som barnet blir till av?']],
    ['I vilka celler finns ändringen?','Vilka celler förs vidare till ett barn?'],
    'Bara äggceller och spermier förs vidare till ett barn. Ändringen finns i lungorna och stannar hos patienten. Därför är frågorna större när någon vill ändra i ett befruktat ägg.'),
  T('Forskare tar DNA från en hudcell hos en katt. De sätter in det i ett ägg utan eget DNA. En ny katt föds med samma gener som den första. Vad kallas metoden?', 'kloning', ['kloningen','klona','klonning','klon','kloninng','att klona'],
    [['avel','Vid avel väljer man två föräldrar. Här kommer alla gener från en enda katt. Vad heter det?'],['korsning','Vid korsning blandas gener från två djur. Här kommer de från ett. Vad heter det?']],
    ['Metoden användes för att få fram fåret Dolly.','Ordet börjar på klo-.'],
    'Metoden heter kloning. Den lyckas ofta först efter många försök, och en del djur blir sjuka. Därför handlar frågorna mycket om hur djuren mår.', 'Vad heter det när man gör en ny individ med samma gener? Det börjar på klo-.'),
  V('Gensaxen kan ibland klippa på en plats som liknar den rätta. Vad är klokast att göra innan cellerna används i en behandling?', 'Undersöka cellernas DNA efter klippet',
    [['Klippa en gång till på samma sätt','Hjälper det att upprepa om man inte vet vad som hände?'],['Använda dem direkt, för fel är ovanliga','Vad kan hända om en viktig gen blev skadad?']],
    ['Hur kan man upptäcka ett klipp på fel plats?','Vilken annan genteknisk metod visar hur DNA ser ut?'],
    'Man läser av cellernas DNA och letar efter ändringar på fel ställen. Celler med farliga fel används inte. Flera metoder behövs alltså tillsammans.'),
  N('En ny behandling kostar 20 miljoner kronor en gång. Den vanliga vården kostar 500 000 kronor per år. Efter hur många år har den vanliga vården kostat lika mycket? (Talen är påhittade.)', 40,
    [[4,'Kontrollera nollorna. Hur mycket kostar den vanliga vården på 10 år?'],[400,'Kontrollera nollorna. Hur mycket kostar den vanliga vården på 2 år?'],[20,'Så många miljoner är det. Hur många år räcker en miljon till?']],
    ['Hur många år räcker en miljon kronor till?','En miljon räcker i 2 år. Hur länge räcker 20 miljoner?'],
    '20 000 000 delat med 500 000 är 40 år. Men priset visar inte hur mycket en behandling betyder för den som är sjuk. Därför väger man in mer än pengar.'),
  V('I EU gäller nya regler från sommaren 2028. Tabellen visar tre växter. Vilken av dem måste även då följa de stränga GMO-reglerna?', 'Växt 1',
    [['Växt 2','Kunde ändringen i växt 2 ha uppstått av sig själv? Vad betyder det för reglerna?'],['Växt 3','Har någon använt genteknik på växt 3?']],
    ['Vilken ändring hade aldrig kunnat uppstå genom att korsa två växter?','Reglerna blir mildare bara för små ändringar som liknar dem som sker i naturen.'],
    'Växt 1 har fått en gen från en helt annan art, och då gäller GMO-reglerna. Växt 2 ska i stort sett behandlas som en vanlig växt, men en myndighet måste först kontrollera den. Växt 3 är framtagen med vanlig korsning.',
    TABELL('Tre växter (påhittade)', ['Växt','Så har den fått sin egenskap'], [['1','en gen från en bakterie har satts in'],['2','gensaxen har gjort en liten ändring, som också kan uppstå naturligt'],['3','två sorter har korsats']])),
  V('Robin gör ett DNA-test. Svaret säger: ”Du har högre risk än de flesta att få sjukdomen.” Vad betyder det?', 'Risken är större, men det är inte säkert att Robin blir sjuk.',
    [['Robin har redan sjukdomen men har inte märkt något än.','Visar testet hur Robin mår i dag eller vad som kan hända?'],['Robin kommer helt säkert att bli sjuk någon gång i livet.','Betyder högre risk samma sak som säkert?']],
    ['Vad betyder ordet risk?','Vad mer än gener kan påverka om man blir sjuk?'],
    'En risk är en chans att något händer, inte ett säkert besked. För många sjukdomar spelar flera gener och miljön roll. Därför bör en läkare förklara sådana svar.'),
  V('Tabellen visar skörden för två sorters majs. När lönar det sig mest att odla sort B?', 'År med många skadliga insekter',
    [['År med få skadliga insekter','Vilken sort gav störst skörd när insekterna var få?'],['Alla år, för den ger alltid mest','Jämför talen i kolumnen för få insekter.']],
    ['Jämför A och B i en kolumn i taget.','Hur stor är skillnaden när insekterna är många?'],
    'Med många insekter ger sort B 8 ton och sort A bara 5. Med få insekter ger A lite mer. En egenskap är alltså bra i en miljö men inte i alla. Fröna kan också kosta olika mycket.',
    TABELL('Skörd i ton per hektar (påhittade tal)', ['Sort','Få insekter','Många insekter'], [['A: vanlig','9','5'],['B: tål insekter','8,5','8']]))
];
const D3 = [
  V('Tre personer pratar om en ny gröda. Vilket påstående går att undersöka med ett försök?', '”Fälten med grödan behövde sprutas färre gånger.”',
    [['”Människan borde låta naturen vara i fred.”','Kan man mäta vad någon borde göra?'],['”Det är viktigare med billig mat än med valfrihet.”','Är det ett resultat eller en åsikt om vad som är viktigast?']],
    ['Vilket påstående går att räkna eller mäta?','Ord som borde och viktigare visar ofta en värdering.'],
    'Antalet sprutningar går att räkna och jämföra. De två andra är värderingar. De är viktiga i samtalet, men ett försök kan inte avgöra vem som har rätt.'),
  V('Noor säger: ”Det är onaturligt, alltså är det farligt.” Vad är problemet med argumentet?', 'Naturligt eller inte säger inget om hur farligt något är.',
    [['Allt som människan gör är naturligt och därför helt ofarligt.','Finns det något som människan har gjort som är farligt?'],['Allt som finns i naturen är farligt och måste undvikas.','Är blåbär och källvatten farliga?']],
    ['Kan du komma på något naturligt som är farligt?','Kan du komma på något onaturligt som hjälper människor?'],
    'Flugsvamp är naturlig och giftig. Glasögon är onaturliga och till hjälp. Vill Noor visa att något är farligt behövs undersökningar av just den saken.'),
  O('Ordna hur en ny genbehandling brukar prövas innan den får användas.', ['En liten grupp patienter får behandlingen.','Behandlingen testas på celler i laboratorium.','En myndighet granskar resultaten och säger ja eller nej.','Fler patienter får behandlingen och följs länge.'], 'BADC',
    ['Var kan man börja utan att någon människa tar en risk?','Vad måste myndigheten ha för att kunna säga ja eller nej?'],
    'Man börjar med celler (B), sedan en liten grupp (A) och därefter fler patienter (D). Till sist granskar myndigheten resultaten (C). Varje steg minskar risken för nästa. För ovanliga sjukdomar kan grupperna vara små hela vägen.', 'Var är risken för människor minst? Och när finns det resultat att granska?'),
  N('Gensaxen lyckas ändra 40 procent av cellerna. En behandling kräver 60 miljoner ändrade celler. Hur många miljoner celler måste man börja med?', 150,
    [[24,'Du har räknat ut 40 procent av 60. Är 60 hela mängden eller bara en del?'],[100,'Vad blir 40 procent av 100? Räcker det till 60?'],[84,'Du har lagt till 40 procent. Pröva: vad blir 40 procent av 84?']],
    ['60 miljoner är 40 procent av det man söker. Hur mycket är 10 procent?','10 procent är 15 miljoner. Hur mycket är 100 procent?'],
    '40 procent är 60 miljoner, så 10 procent är 15 miljoner och 100 procent är 150 miljoner. Kontroll: 40 procent av 150 är 60.'),
  V('Elis har ett syskon, Tove, med samma biologiska föräldrar. Elis vill skicka sitt DNA till ett företag på nätet. Tove säger: ”Det angår mig också.” Vad menar Tove?', 'Svaret säger också något om släktingarnas gener.',
    [['Tove måste enligt lag betala hälften av vad testet kostar.','Handlar det om pengar eller om vad testet visar?'],['Syskon har exakt samma gener, så svaret gäller båda helt.','Får alla syskon precis samma gener från föräldrarna?']],
    ['Hur mycket av generna delar syskon ungefär?','Vad kan företaget få veta om personer som inte har sagt ja?'],
    'Syskon med samma biologiska föräldrar delar ungefär hälften av de gener som skiljer människor åt. Testet kan därför visa något om Tove, som inte har fått välja. Man bör också fråga vad företaget får göra med uppgifterna.'),
  V('I en film vill föräldrar ändra ett befruktat ägg så att barnet blir bra på musik. Ingen i filmen är sjuk. Vilket är det starkaste argumentet emot?', 'Barnet kan inte säga ja och måste leva med riskerna.',
    [['Barnet kanske hellre vill spela fotboll än spela piano.','Är det den största risken med att ändra i ett ägg?'],['Föräldrar får aldrig fatta några beslut om sina barn.','Bestämmer föräldrar aldrig något för ett litet barn?']],
    ['Vem tar risken, och vem får bestämma?','Jämför nyttan med risken när ingen är sjuk.'],
    'Det finns ingen sjukdom att behandla, så nyttan är liten jämfört med risken. Barnet kan inte tacka nej, och ändringen kan ärvas vidare. Hur musikalisk man blir beror dessutom på många gener och på övning. I Sverige är sådana ändringar förbjudna.'),
  V('Ett företag har patent på en ny vetesort. Odlare måste köpa nya frön varje år och får inte spara egna. Vilken fråga väcker det främst?', 'Vem ska ha makten över fröna till vår mat?',
    [['Hur mycket vatten och näring behöver den nya vetesorten?','Handlar patent om odlingen eller om vem som får använda något?'],['Är brödet från vetesorten farligare att äta än annat bröd?','Säger ett patent något om hur farligt något är?']],
    ['Vad betyder det att ha patent på något?','Vem vinner på regeln, och vem blir beroende av någon annan?'],
    'Patent gör att företaget kan tjäna pengar på sitt arbete och ta fram fler sorter. Men odlare kan bli beroende av företaget. Frågan handlar om makt och rättvisa, inte om ifall grödan är farlig.'),
  T('En ögonsjukdom beror på en gen som inte fungerar. Läkare för in en fungerande gen i ögats celler. Vad kallas det att behandla en sjukdom med gener? Ordet är sammansatt av två delar.', 'genterapi', ['genterapin','gen terapi','gen-terapi','genterapier','gentherapi','genterapie'],
    [['operation','En operation kan vara en del av det. Vad heter det när själva genen är behandlingen?'],['medicin','Medicin är ett bredare ord. Vad heter det när genen är behandlingen?']],
    ['Den ena delen är det som ändras i cellerna.','Den andra delen är ett annat ord för behandling och börjar på t.'],
    'Det kallas genterapi. Gen är det som förs in eller ändras, och terapi betyder behandling. Målet är att hjälpa en patient, och ändringen ska inte gå i arv.', 'Sätt ihop gen med ett annat ord för behandling. Vad blir det?'),
  V('Forskare vill sprida en gen som gör att en myggart nästan försvinner. Myggan sprider malaria. Vad behöver man främst undersöka i naturen först?', 'Vilka djur och växter som är beroende av myggan',
    [['Hur man får genen att sprida sig ännu snabbare i naturen','Vad behöver man veta innan man sprider något som inte går att ta tillbaka?'],['Om myggan biter mest på dagen eller mest på natten','Visar det vad som händer med andra arter när myggan försvinner?']],
    ['Vad händer i en näringsväv när en art försvinner?','Vem äter myggor, och vad gör myggorna mer än att bita?'],
    'Malaria dödar hundratusentals människor varje år, så nyttan kan bli stor. Men andra djur kan äta myggan, och en gen som har spridits är nästan omöjlig att ta tillbaka. Därför prövar forskare mycket försiktigt.')
];

omrade({ arskurs:'9', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:EK, spar:1, uppgift:E1[0] },
    { del:GK, spar:1, uppgift:D1[0] },
    { del:EK, spar:1, uppgift:E1[4] },
    { del:GK, spar:1, uppgift:D1[2] },
    { del:EK, spar:2, uppgift:E2[2] },
    { del:GK, spar:2, uppgift:D2[2] },
    { del:EK, spar:3, uppgift:E3[1] },
    { del:GK, spar:3, uppgift:D3[0] }
  ],
  delar:{
    [EK]:{
      titel:'Människan och ekosystemen',
      forklaring:[
        'Ett [[ekosystem]] är allt levande på en plats och miljön där. Människan påverkar ekosystem på flera sätt: genom [[övergödning]], [[överfiske]], gifter, [[främmande arter|främmande art]], förlorade [[livsmiljöer|livsmiljö]] och utsläpp av [[växthusgaser|växthusgas]].',
        'En påverkan ger ofta följder i flera led. Det kan man visa med en [[orsakskedja]]. Fråga ”Vad händer sedan?” efter varje steg. Flera orsaker kan verka på samma gång, och följderna kan dröja i många år.',
        '[[Åtgärder|åtgärd]] kan göras av enskilda personer, kommuner, företag, länder och av flera länder tillsammans. Många åtgärder har fungerat. Men ofta finns en [[målkonflikt]]: två bra mål krockar. Då väger man för- och nackdelar mot varandra. Två personer kan ha samma fakta och ändå komma fram till olika svar, för de tycker att olika saker är viktigast.'
      ],
      exempel:{ titel:'Exempel: Träden i bäcken', steg:[
        'Påverkan: Man tar bort alla omkullfallna träd ur en bäck, så att det går att paddla där.',
        'Vad händer sedan? Vattnet rinner snabbare, och det finns färre gömställen.',
        'Och sedan? Små öringar blir oftare uppätna, och beståndet minskar.',
        'Åtgärd: Lägg tillbaka några stockar.',
        'Målkonflikt: Paddlarna vill ha fritt vatten. Öringen behöver stockar. En kompromiss är att lägga stockarna längs den ena sidan.'
      ] },
      ord:{
        'ekosystem':'Allt levande på en plats och miljön som det lever i.',
        'övergödning':'När för mycket näring, som kväve och fosfor, kommer ut i vatten eller mark.',
        'överfiske':'När man fiskar mer än vad som hinner växa till.',
        'främmande art':'En art som människan har flyttat till en plats där den inte fanns förut.',
        'invasiv':'En främmande art som sprider sig och skadar naturen.',
        'livsmiljö':'Den plats och de förhållanden som en art behöver för att leva.',
        'växthusgas':'En gas som gör att jorden behåller mer värme, till exempel koldioxid och metan.',
        'orsakskedja':'Steg som visar hur en orsak leder till följder.',
        'åtgärd':'Något man gör för att lösa eller minska ett problem.',
        'målkonflikt':'När två bra mål krockar med varandra.',
        'bestånd':'Alla individer av en art i ett område.',
        'rom':'Fiskars ägg.',
        'fosfor':'Ett näringsämne som får alger att växa.',
        'torv':'Gamla växter i en mosse som nästan inte har brutits ner.',
        'kompromiss':'En lösning där alla får en del av det de vill ha.'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ uppgift:'I en å finns en gammal damm med ett litet kraftverk. Kommunen funderar på att riva dammen, så att laxen kan simma upp. Kraftverket ger el till ungefär hundra hus. Några boende tycker också om den lugna dammen, där de fiskar och ser fåglar. Skriv en insändare där du väger för och emot och föreslår vad kommunen ska göra. Det finns inget facit för vad du ska tycka. Skriv 6–8 meningar.',
        checklista:['Jag skriver ett skäl för att riva dammen och ett skäl emot.','Jag förklarar en följd för ekosystemet i flera steg.','Jag skriver ett förslag och varför jag väljer det.','Jag har skrivit 6–8 meningar.'],
        exempel:'Dammen har funnits länge, och det finns bra skäl både för att riva den och för att ha den kvar …',
        modell:{
          1:'Kommunen funderar på att riva dammen. Ett skäl för är att laxen kan simma upp i ån. Då kan den lägga sin rom, och det blir fler laxar. Fler laxar ger mer mat åt andra djur. Ett skäl emot är att vi förlorar el till hundra hus. Jag tycker att kommunen ska bygga en fiskväg. Då får en del av laxarna komma förbi, och vi har kvar elen.',
          2:'Dammen i ån är en målkonflikt, för både el och lax är viktiga. I dag når laxen inte sina lekplatser. Därför läggs ingen rom där, och det blir färre unga laxar i ån. Om dammen rivs kan laxen komma tillbaka. Samtidigt försvinner elen till ungefär hundra hus och en plats som många tycker om. Jag föreslår att kommunen river dammen, för elen går att få från andra håll. Laxen har däremot ingen annan väg.',
          3:'Frågan om dammen handlar om vad vi tycker är viktigast, inte bara om fakta. När vägen är stängd kan laxen inte leka högre upp, och då blir unga laxar och djuren som äter dem färre. En rivning skulle öppna hela ån. Den skulle också ta bort elen till hundra hus och livsmiljön för fåglarna vid det lugna vattnet. En fiskväg är en kompromiss, men bara en del av laxarna hittar den. Jag föreslår ändå att kommunen börjar med en fiskväg och räknar laxarna i fem år. Är de fortfarande få bör dammen rivas. Då bygger beslutet på hur det faktiskt går i vår å.'
        } }
    },
    [GK]: {
      titel:'Genteknik',
      forklaring:[
        '[[Genteknik]] är metoder för att läsa, flytta eller ändra [[DNA|dna]]. Med ett DNA-test läser man utan att ändra. Man kan också flytta en [[gen]] från en art till en annan. Därför kan bakterier i dag göra insulin som människor behöver. En organism vars gener har ändrats med genteknik kallas [[GMO|gmo]].',
        'Med [[gensaxen|gensax]] CRISPR-Cas9 kan forskare klippa på en bestämd plats i DNA. En guide hittar platsen och ett protein klipper. När cellen lagar klippet kan genen stängas av eller ändras. Vid [[kloning]] får ett nytt djur samma gener som ett annat.',
        'Genteknik ger möjligheter: nya läkemedel, [[genterapi]] mot allvarliga sjukdomar och växter som tål sjukdomar. Men det finns också risker. Klippet kan hamna fel, nya egenskaper kan spridas i naturen och behandlingar kan bli så dyra att inte alla får dem.',
        'En viktig fråga är om ändringen kan [[ärvas|ärftlig]]. Ändras en patients blodceller stannar ändringen hos patienten. Ändras ett befruktat ägg som blir ett barn kan ändringen föras vidare till kommande generationer. Att göra så är förbjudet i Sverige.',
        'Fakta kan visa vad som händer. Men vad som är rätt handlar också om [[värderingar|värdering]]. Därför kan två personer känna till samma fakta och ändå tycka olika.'
      ],
      exempel:{ titel:'Exempel: Väga för och emot (växter som tål torka)', steg:[
        'Fråga: Ska forskare få ta fram vete som tål torka med hjälp av gensaxen?',
        'Fakta: Torka blir vanligare på många platser, och då minskar skörden.',
        'Möjlighet: Mer mat från samma åker, också torra år.',
        'Risk: Egenskapen kan spridas till vilda växter, om de kan korsas med vetet.',
        'Värdering: En person tycker att maten är viktigast. En annan vill vara mer försiktig.',
        'Slutsats med skäl: Jag säger ja, om man först undersöker på små fält om egenskapen sprids.'
      ] },
      ord:{
        'genteknik':'Metoder för att läsa, flytta eller ändra gener.',
        'dna':'Molekylen som bär arvsanlagen.',
        'gen':'En del av DNA som påverkar en egenskap.',
        'gmo':'En organism vars gener har ändrats med genteknik.',
        'gensax':'Ett verktyg som klipper DNA på en bestämd plats. Kallas också CRISPR-Cas9.',
        'kloning':'Att göra en ny individ med samma gener som en annan.',
        'genterapi':'Att behandla en sjukdom med hjälp av gener.',
        'ärftlig':'Kan föras vidare från föräldrar till barn.',
        'värdering':'Vad någon tycker är bra, rätt eller viktigt.',
        'patent':'En rätt att ensam få använda eller sälja en uppfinning under en viss tid.',
        'protein':'Ett ämne som cellen bygger och som har en viss uppgift.',
        'gröda':'En växt som man odlar.'
      },
      antal:8,
      spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{
        uppgift:'Almsjukan är en svampsjukdom som har dödat många almar i Sverige. Tänk dig att forskare vill ändra en gen hos almen med gensaxen, så att trädet tål sjukdomen. Skriv en insändare om vad du tycker. Förklara metoden kort, ta upp en möjlighet och en risk och ge skäl för din åsikt. Skriv 7–9 meningar.',
        checklista:['Jag förklarar kort vad gensaxen gör.','Jag tar upp minst en möjlighet och en risk.','Jag skriver vad jag tycker och ger skäl.','Jag har skrivit 7–9 meningar.'],
        exempel:'Många almar dör av almsjukan. Med gensaxen kan forskare … En möjlighet är … En risk är … Jag tycker …',
        modell:{
          1:'Många almar dör av almsjukan. Med gensaxen kan forskare klippa i trädets DNA. Då kan en gen ändras så att almen tål sjukdomen. En möjlighet är att almarna finns kvar i våra parker. En risk är att något annat också ändras i trädet. Jag tycker att forskarna ska få försöka. Skälet är att många fåglar och insekter lever i almar. Men de ska börja med få träd.',
          2:'Almsjukan har dödat många almar i Sverige. Nu kan gensaxen kanske hjälpa. En guide hittar rätt plats i trädets DNA, och ett protein klipper där så att en gen ändras. Möjligheten är stor, för almen är viktig för många insekter och lavar. Men ett träd lever länge och sprider sina frön med vinden. Om något blir fel kan det spridas i skogen. Därför tycker jag att vi ska vänta med att plantera ut träden. Först ska forskarna följa dem i många år på en plats där fröna inte kan spridas.',
          3:'Ska vi rädda almen med en gensax? Forskare kan klippa på en bestämd plats i trädets DNA, så att en gen ändras och trädet kanske tål almsjukan. Det vore en stor vinst, eftersom flera hotade arter är beroende av almen. En risk är att de ändrade träden sprider sig och att vi inte kan ta tillbaka dem. Någon säger säkert att människan inte ska lägga sig i naturen. Men naturen är redan påverkad, för det var handel med virke som spred sjukdomen mellan länder. Att inte göra något är också ett val. Jag säger ja, om försöken görs stegvis och om resultaten är öppna för alla. Då kan vi avbryta i tid om något går fel.'
        }
      }
    }
  }
});
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 9: Systematiska undersökningar och granskning av information. */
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

/* ---------- Granska en forskningsnyhet ---------- */
const CYKEL = TEXT('Cykla till skolan och bli mer koncentrerad! (skriven för övningen)', 'Nyheten: Nu är det klart att cykelturen på morgonen gör elever bättre på att koncentrera sig.', 'Studien: 900 elever svarade på hur de tar sig till skolan och gjorde ett test med 40 uppgifter. De som cyklade löste i genomsnitt 2 fler uppgifter än de som åkte buss. Forskarna skriver: ”Vi såg en skillnad, men vi valde inte vilka som skulle cykla. Vi kan därför inte säga vad skillnaden beror på.”');

const F1 = [
  V('En skolklass fick krukväxter i sitt klassrum. Efter två veckor sa många elever att de kände sig piggare. En nyhet skriver att växterna gav resultatet. Vilken grupp hade behövts för att kunna jämföra?', 'En liknande klass utan krukväxter',
    [['En liknande klass med fler krukväxter','Hur ser man då vad som hade hänt utan växter?'],['Lärarna som undervisar i klassen','Har de också varit i rummet med växterna?']],
    ['Hur vet man att eleverna inte hade blivit piggare ändå?','En jämförelsegrupp får inte det man testar. Allt annat ska vara så lika som möjligt.'],
    'Kanske blev alla piggare för att det blev ljusare ute eller för att ett prov var över. Hade en klass utan växter blivit lika pigg, kan det inte vara växterna som är orsaken.'),
  N('En nyhet har rubriken ”De flesta elever sover bättre med öppet fönster”. I studien var 24 elever med, och 18 av dem sa att de sov bättre. Hur många procent av eleverna är det?', 75,
    [[18,'Det är antalet elever. Hur stor del av alla är det?'],[25,'Så stor del sa inte att de sov bättre. Vilka frågar uppgiften efter?'],[6,'Så många elever sa inte att de sov bättre. Vilken grupp gäller frågan?']],
    ['Hur stor del av de 24 eleverna är 18?','Dela delen med det hela och gör om till procent.'],
    '18 : 24 = 0,75 = 75 %. Andelen är stor, men det var bara 24 elever. Rubriken säger ”de flesta elever”, som om studien gällde alla elever.'),
  V('I en studie fick tolv hundar träna på att hämta saker när de hörde ett ord. Efter ett halvår kunde de i genomsnitt 20 ord var. Studien är skriven för övningen. Vilken rubrik stämmer med studien?', 'Tolv hundar lärde sig cirka tjugo ord var',
    [['Hundar förstår allt som människor säger','Hur många ord handlade studien om?'],['Alla hundar kan lära sig tjugo ord på ett halvår','Hur många hundar var med? Var alla sorters hundar med?']],
    ['Vilka var med i studien, och vad kunde de efteråt?','Stryk rubriker med ord som gör resultatet större än det var.'],
    'Rubriken ska säga samma sak som studien: vilka som var med och vad man mätte. Orden ”allt” och ”alla” lovar mycket mer än tolv hundar kan visa.'),
  T('Städer som har många bibliotek har ofta också många kaféer. De två sakerna följs åt, men det betyder inte att den ena leder till den andra. Vad kallas det när två saker följs åt?', 'samband', ['sambandet','ett samband','korrelation','korrelationen','samvariation'],
    [['orsak','Leder biblioteken till kaféer? Vilket ord säger bara att två saker följs åt?'],['orsakssamband','Då skulle den ena leda till den andra. Vet man det här?']],
    ['Vet man att det ena får det andra att hända?','Ordet börjar på ”sam-”.'],
    'Det kallas samband. Här finns troligen en tredje sak bakom: stora städer har många invånare och därför mer av båda.', 'Vilket ord betyder att två saker följs åt?'),
  V('På en skola med årskurs 1–9 läser elever med stora skor snabbare än elever med små skor. Vad är den troligaste förklaringen?', 'Äldre elever har större fötter och läser snabbare.',
    [['Stora skor gör att man läser snabbare.','Skulle en elev i ettan läsa snabbare med större skor på?'],['Snabb läsning gör att fötterna växer mer.','Hur skulle läsningen kunna påverka fötterna?']],
    ['Finns det en tredje sak som påverkar både skorna och läsningen?','Jämför en elev i årskurs 1 med en elev i årskurs 9. Vad skiljer dem åt?'],
    'Åldern ligger bakom båda. När man blir äldre växer fötterna, och man har övat mer på att läsa. Skor och läsning har ett samband, men det ena är inte orsaken till det andra.'),
  V('En studie säger att en viss ryggsäck är skönast att bära. Företaget som säljer ryggsäcken har betalat studien. Vad är klokast att göra med den upplysningen?', 'Granska hur studien är gjord och leta efter fler.',
    [['Räkna med att resultatet är fel.','Blir en mätning automatiskt fel av vem som betalar?'],['Räkna med att resultatet är säkert.','Kan företaget vinna något på ett visst resultat?']],
    ['Kan den som betalar tjäna på resultatet?','Det finns ett läge mellan att tro på allt och att inte tro på något.'],
    'Den som betalar kallas finansiär. Att ett företag betalar gör inte resultatet fel, men det är ett skäl att titta noga på hur studien är gjord och om andra har kommit fram till samma sak.'),
  V('Forskare såg att zebrafiskar simmade mer i rött ljus än i vitt. En nyhet skriver: ”Rött ljus gör dig piggare!” Nyheten är skriven för övningen. Vad är det största problemet med rubriken?', 'Studien handlade om fiskar, inte om människor.',
    [['Studien borde ha använt blått ljus också.','Skulle rubriken stämma bättre då? Vem är ”dig” i rubriken?'],['Fiskar går inte att använda i forskning.','Vad kan man lära sig av studien om man håller sig till fiskar?']],
    ['Vem undersöktes, och vem talar rubriken om?','Jämför orden i rubriken med orden i den första meningen.'],
    'Resultat från djur gäller inte alltid för människor. Studien kan ge en idé om vad man kan undersöka vidare, men den visar inget om hur människor påverkas.'),
  V('Vilken mening visar att forskaren är osäker på sitt resultat?', '”Resultatet tyder på att ljudet påverkar sömnen.”',
    [['”Resultatet bevisar att ljudet påverkar sömnen.”','Hur säker låter någon som skriver ”bevisar”?'],['”Nu vet vi att ljudet påverkar sömnen.”','Finns det något ord här som visar tvekan?']],
    ['Vilket verb i meningarna lämnar plats för att det kan vara annorlunda?','Jämför verben: bevisar, vet, tyder på.'],
    'Orden ”tyder på” betyder att resultatet pekar åt ett håll men inte är säkert. När en nyhet byter ut dem mot ”bevisar” har osäkerheten försvunnit på vägen.'),
  V('I en studie lyssnade 4 personer på havsljud, och 3 av dem somnade snabbare än vanligt. Varför säger det inte så mycket?', 'Slumpen kan spela stor roll när så få är med.',
    [['Tre av fyra är mindre än hälften.','Hur många procent är tre av fyra?'],['Studier med få deltagare är alltid fel.','Kan ett resultat vara osäkert utan att vara fel?']],
    ['Vad händer med resultatet om en enda person hade somnat sent?','Jämför med att singla slant fyra gånger. Hur ofta blir det tre av samma sort?'],
    'Med fyra deltagare ändrar en enda person resultatet från 75 till 50 procent. Med många deltagare jämnar tillfälligheter ut sig, och resultatet blir säkrare.')
];
const F2 = [
  V('Vilken annan förklaring till skillnaden i studien är möjlig?', 'De som cyklar bor närmare och får sova längre.',
    [['Testet hade 40 uppgifter och inte färre.','Gjorde båda grupperna samma test? Kan det då förklara en skillnad?'],['Eleverna som åkte buss var med i studien.','Förklarar det varför grupperna fick olika resultat?']],
    ['Vad mer kan skilja dem som cyklar från dem som åker buss?','En annan förklaring måste kunna göra att just den ena gruppen löser fler uppgifter.'],
    'Eleverna valde själva hur de tog sig till skolan. Grupperna kan därför skilja sig åt på flera sätt, till exempel i sömn. Då vet man inte om det är cyklingen som gör skillnaden.', CYKEL),
  V('Vilken rubrik beskriver studien bäst?', 'Elever som cyklar löste något fler uppgifter i ett test',
    [['Cykling ger elever bättre koncentration i skolan','Kan studien säga vad som är orsaken?'],['Cykling påverkar inte elevers koncentration alls','Visar studien att det inte finns någon påverkan, eller att man inte vet?']],
    ['Säger studien vad skillnaden beror på?','Skilj på en rubrik som säger att två saker följs åt och en som säger att den ena leder till den andra.'],
    'Studien visar ett samband mellan att cykla och att lösa fler uppgifter. Rubriken ska inte säga att cyklingen är orsaken. Den ska inte heller säga att cykling saknar betydelse, för det vet man inte.', CYKEL),
  N('En nyhet har rubriken ”Kraftig ökning av skadade frön!” I studien var 4 av 1 000 frön skadade förra året och 6 av 1 000 i år. Med hur många procent har antalet skadade frön ökat?', 50,
    [[2,'Så många fler frön är det. Hur stor del är 2 av de 4 från förra året?'],[0.2,'Du har jämfört med alla 1 000 frön. Vad var antalet skadade från början?'],[150,'Så stort är det nya antalet jämfört med det gamla. Hur stor är själva ökningen?'],[33.3,'Du har delat med årets antal. Vilket år ska man jämföra med?']],
    ['Hur många fler skadade frön är det, och hur många var det från början?','Dela ökningen med det antal som fanns från början.'],
    'Ökningen är 6 − 4 = 2 frön. 2 : 4 = 0,50 = 50 %. Det låter mycket, men det gäller bara 2 frön till på 1 000. En bra nyhet berättar både ökningen i procent och de verkliga talen.'),
  V('I en studie prövade 200 personer en ny sorts glasögon för läsning vid skärm. Alla visste att glasögonen skulle vara bättre än vanliga. Sedan fick de säga hur trötta ögonen kändes. Vad gör resultatet osäkert?', 'Det de väntade sig kan ha påverkat svaren.',
    [['200 personer är för få för att man ska kunna räkna.','Är 200 få jämfört med 4 eller 10? Vad visste deltagarna i förväg?'],['Trötta ögon går inte att fråga om i en studie.','Kan man fråga om upplevelser? Vad kan färga svaren här?']],
    ['Vad visste deltagarna innan de svarade?','Tänk på vad som händer när någon säger: ”Smaka, den här är mycket godare!”'],
    'Den som väntar sig en förbättring märker den ofta tydligare. Därför låter forskare gärna deltagarna vara ovetande om vilken sort de har fått, och jämför med en grupp som har vanliga glasögon.'),
  V('Forskare vill veta om musik gör att elever arbetar längre i skolträdgården. Eleverna får själva välja om de vill vara i gruppen med musik. Varför är det ett problem?', 'Grupperna kan vara olika redan från början.',
    [['Eleverna i grupperna får inte göra samma arbete.','Står det något om att arbetet är olika? Vad är det eleverna väljer?'],['Musik går inte att använda i en undersökning.','Vad kan man mäta när den ena gruppen har musik?']],
    ['Vilka elever väljer troligen musiken?','Tänk dig att de som tycker mest om att arbeta ute väljer samma grupp.'],
    'De som väljer musik kanske tycker om trädgården mer, eller har vänner i gruppen. Lottning gör att sådana skillnader fördelas av slumpen, så att grupperna blir ungefär lika.'),
  V('Tabellen visar hur samma resultat beskrivs i tre led. Var blir resultatet först säkrare än det var?', 'I pressmeddelandet',
    [['I forskarnas artikel','Vad betyder ”kan bidra till”?'],['I nyheten','Hur beskrevs resultatet i ledet före?']],
    ['Vilket ord visar osäkerhet, och i vilket led försvinner det?','Läs uppifrån och ner och jämför verben.'],
    'Artikeln säger ”kan bidra till”. I pressmeddelandet, en kort text till journalister, har ”kan” försvunnit. Nyheten går ännu längre och skriver ”löser”. En överdrift kan alltså börja innan journalisten har skrivit något.',
    TABELL('Växter och luften i klassrum (skrivet för övningen)', ['Led','Så står det'], [['Artikeln','Växter kan bidra till bättre luft.'],['Pressmeddelandet','Växter bidrar till bättre luft.'],['Nyheten','Växter löser problemet med luften.']])),
  V('En studie undersökte reaktionstiden hos 300 elitspelare i bordtennis. En nyhet skriver: ”Så snabba är svenskarna!” Vad är fel?', 'Elitspelare är inte som folk i allmänhet.',
    [['300 är för få för att räkna ut ett medelvärde.','Går det att räkna ut ett medelvärde av 300 tal? Vilka var de 300?'],['Reaktionstid går inte att mäta hos människor.','Hur mätte forskarna de 300 spelarna? Vilka gäller resultatet för?']],
    ['Vilka var med, och vilka talar rubriken om?','Fråga om deltagarna är typiska för den grupp som nämns i rubriken.'],
    'Elitspelare tränar sin reaktion varje dag. Resultatet säger något om dem men inte om alla i Sverige. Många deltagare hjälper inte om de är av fel sort för frågan.'),
  N('I ett försök med bönplantor fick grupp A ljus dygnet runt, och grupp B fick vanligt dagsljus. Efter tre veckor var plantorna i grupp A 14, 17 och 20 cm höga. I grupp B var de 11, 12 och 16 cm. Hur många centimeter högre är medelvärdet i grupp A än i grupp B?', 4,
    [[12,'Det är skillnaden mellan summorna. Hur många plantor finns i varje grupp?'],[17,'Det är medelvärdet i grupp A. Vad är det i grupp B?'],[13,'Det är medelvärdet i grupp B. Vad är det i grupp A?']],
    ['Vad är medelvärdet i varje grupp?','Lägg ihop höjderna i en grupp och dela med antalet plantor. Jämför sedan grupperna.'],
    'Grupp A: (14 + 17 + 20) : 3 = 17 cm. Grupp B: (11 + 12 + 16) : 3 = 13 cm. Skillnaden är 17 − 13 = 4 cm. Med tre plantor per grupp är resultatet osäkert, för en enda planta påverkar mycket.'),
  V('Under tre dagar prövade en grupp att lägga undan mobilen en timme före läggdags. De somnade i genomsnitt lite snabbare än en jämförelsegrupp. En nyhet skriver: ”En timme utan mobil löser sömnproblemen för alltid.” Vad säger studien inget om?', 'Vad som händer efter en längre tid',
    [['Om grupperna skilde sig åt under dagarna','Vad står det om hur snabbt grupperna somnade?'],['Om det fanns någon att jämföra med','Läs den andra meningen igen. Vilka jämfördes?']],
    ['Hur länge pågick studien?','Jämför tiden i studien med orden i slutet av rubriken.'],
    'Tre dagar visar inget om månader eller år. Studien hade en jämförelsegrupp, och det är bra, men den säger bara något om en kort tid. Orden ”för alltid” har ingen täckning.')
];
const F3 = [
  V('Tre studier har undersökt om en app med glosor gör att elever lär sig fler ord. Vilken studie ger det säkraste svaret på om det är appen som gör skillnaden?', 'Studie B',
    [['Studie A','Den har flest deltagare. Men vem valde vilka som skulle använda appen?'],['Studie C','Grupperna är lottade. Vad betyder antalet deltagare för slumpen?']],
    ['Vad behövs för att skilja en orsak från ett samband?','Titta först på upplägget. Jämför sedan antalet deltagare hos dem som har rätt upplägg.'],
    'I studie A valde eleverna själva, så de som redan tyckte om språk kan ha valt appen. I B och C är grupperna lottade, men C har bara 12 elever. Studie B har både lottning och ganska många deltagare.',
    TABELL('Tre studier (skrivna för övningen)', ['Studie','Elever','Grupper'], [['A','2 000','valde själva'],['B','160','lottade'],['C','12','lottade']])),
  O('Alla källorna handlar om ifall gröna växter gör att man blir mindre trött av skärmarbete. Ordna dem från det svagaste stödet till det starkaste.', ['En person berättar om sin egen erfarenhet.','En sammanvägning av många studier med lottade grupper.','En studie med 20 deltagare utan jämförelsegrupp.','En studie med 200 deltagare i två lottade grupper.'], 'ACDB',
    ['Vilka av källorna har en jämförelsegrupp?','Jämför två i taget. Fråga: Finns det en jämförelsegrupp? Hur många är med? Har fler kommit fram till samma sak?'],
    'En enda person (A) säger minst. 20 deltagare (C) är fler, men utan jämförelsegrupp vet man inte orsaken. Lottade grupper (D) är starkare. Starkast är många bra studier som vägs samman (B).', 'Hur många är med i varje källa, och finns det något att jämföra med?'),
  V('Forskare undrar om en promenad i skogen sänker pulsen mer än en lika lång promenad i en stad. Vilket upplägg kan visa om det är skogen som gör skillnaden?', 'Lotta vilka som går i skogen och vilka som går i staden',
    [['Mäta pulsen före och efter hos många som går i skogen','Hur vet man då om det är skogen eller själva promenaden som påverkar?'],['Jämföra dem som brukar gå i skogen med dem som brukar gå i staden','Kan de två grupperna skilja sig åt på fler sätt än var de går?']],
    ['Vad ska vara den enda skillnaden mellan grupperna?','Pröva varje upplägg: Finns det något att jämföra med? Kan grupperna vara olika från början?'],
    'Med lottning blir grupperna ungefär lika från början, och båda går lika långt. Skiljer sig pulsen efteråt beror det troligen på platsen. De andra uppläggen blandar ihop skogen med något annat.'),
  V('Ett företag säljer lampor. Det har låtit göra tio studier om lampornas effekt på koncentrationen. På webbplatsen visas två studier, och båda har bra resultat. Vad behöver man veta innan man tror på effekten?', 'Vad de åtta andra studierna visade',
    [['Hur många lampor företaget har sålt','Säger försäljningen något om lamporna fungerar?'],['Vilken färg lamporna har i de två studierna','Vad saknas i bilden som företaget visar upp?']],
    ['Hur stor del av resultaten får läsaren se?','Tänk dig att någon kastar tio frisparkar och bara visar filmen från de två som gick i mål.'],
    'Om man bara visar de resultat som passar blir bilden skev. Kanske visade de andra åtta ingen effekt. Hela underlaget behövs. Därför registrerar forskare ofta sina studier i förväg.'),
  N('Tänk dig att forskare prövar 60 olika samband som egentligen inte finns. I 5 procent av fallen ser det av en slump ut som om sambandet finns. Hur många av de 60 kommer i genomsnitt att se verkliga ut?', 3,
    [[5,'5 är procent. Hur många samband är 5 procent av 60?'],[57,'Så många ser inte verkliga ut. Hur många är de andra?'],[12,'Du har delat 60 med 5. Hur räknar man ut 5 procent?'],[30,'Kontrollera decimalen. Skrivs 5 procent som 0,5 eller 0,05?']],
    ['Vad är 5 procent i decimalform?','Multiplicera andelen med antalet samband.'],
    '0,05 · 60 = 3 samband. Den som letar på många ställen hittar nästan alltid något. Därför behöver ett överraskande resultat prövas igen av andra.'),
  V('Två studier har undersökt om ljudet av regn gör att man läser längre. Vilken bedömning är mest rimlig?', 'Studie A väger tyngre, men den bör göras om av andra.',
    [['Studie B väger tyngre, för inget företag har betalat den.','Räcker det att betalningen är oberoende? Hur är studie B upplagd?'],['Ingen av dem säger något, för båda har brister.','Är en liten brist lika allvarlig som en stor? Vilken studie har en jämförelse?']],
    ['Vilka styrkor och svagheter har varje studie?','Gör en lista för varje studie: antal, grupper och vem som betalade. Vad påverkar säkerheten mest?'],
    'Studie A har många deltagare och lottade grupper, men ett företag har betalat. Studie B är oberoende men har bara 15 deltagare och ingen jämförelse. Upplägget gör A starkare. Att ett företag har betalat är ett skäl att vilja se fler studier.',
    TABELL('Regnljud och läsning (skrivet för övningen)', ['Fråga','Studie A','Studie B'], [['Deltagare','400','15'],['Grupper','lottade','en enda'],['Betalades av','ett företag','staten']])),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Kan andra forskare missa något när de granskar?'],[3,'Tänk på en metod som sparar två sekunder om dagen. Är den viktig fast skillnaden är verklig?'],[4,'Vad vill du veta om en mätning som inte gick att upprepa?']],
    ['Vilken mening blandar ihop två saker som följs åt med varför de gör det?','Pröva meningarna på ett exempel: Det säljs fler paraplyer de dagar då fler åker buss.'],
    'Mening 2 stämmer inte. Ett samband kan bero på att den ena saken leder till den andra, men det kan också finnas en tredje sak bakom eller vara en slump. Sambandet ensamt avgör inte det.',
    { ...RADER('En artikel som andra forskare har granskat kan ändå ha fel.','Om två saker följs åt måste den ena vara orsak till den andra.','En skillnad kan vara verklig men för liten för att spela roll i vardagen.','Ett resultat blir säkrare när andra forskare får samma svar.'), instr:'Skriv meningens nummer.' }),
  V('En studie visar att personer som somnar sent använder mobilen mer på kvällen. En nyhet skriver: ”Mobilen gör att du somnar sent.” Vilken förklaring vänder på orsak och verkan?', 'Den som inte kan somna tar fram mobilen.',
    [['Den som är tonåring gör båda sakerna mer.','Det är en tredje sak bakom båda. Vad skulle det betyda att vända på ordningen?'],['Den som har mobilen framme får ljus i ögonen.','Vilken riktning har den förklaringen: från mobil till sömn eller från sömn till mobil?']],
    ['Vad kommer först i nyhetens förklaring, och vad kommer sedan?','Byt plats på de två sakerna och se om det fortfarande låter rimligt.'],
    'Nyheten säger att mobilen leder till att man somnar sent. Det kan också vara tvärtom: man ligger vaken och tar då fram mobilen. Kanske stämmer båda. För att veta mer behövs ett försök med lottade grupper.'),
  V('Någon säger: ”Forskare ändrar sig hela tiden. Då kan man lika gärna strunta i forskning.” Vilket svar är bäst?', 'Nya data gör svaren bättre, och mycket är väl prövat.',
    [['Forskare ändrar sig aldrig när de väl har publicerat något.','Vad gör en forskare när nya mätningar visar något annat?'],['En ny studie är alltid säkrare än alla gamla tillsammans.','Vad väger tyngst: en enda studie eller många som visar samma sak?']],
    ['Är det en styrka eller en svaghet att kunna ändra sig när man får veta mer?','Skilj på en enda ny studie och kunskap som har prövats många gånger, till exempel att växter behöver ljus.'],
    'Att rätta sig efter nya data är en del av forskningen. En enda ny studie är osäker. Men kunskap som har prövats på många sätt ändras sällan helt. Frågan är alltså inte om man ska lita på forskning, utan hur säkert just det här resultatet är.')
];

const FN = 'biologi-ak9-granska-forskningsnyhet';
omrade({ arskurs:'9', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:FN, spar:1, uppgift:F1[0] },
    { del:FN, spar:1, uppgift:F1[4] },
    { del:FN, spar:2, uppgift:F2[1] },
    { del:FN, spar:2, uppgift:F2[2] },
    { del:FN, spar:3, uppgift:F3[0] },
    { del:FN, spar:3, uppgift:F3[7] }
  ],
  delar:{
    [FN]:{
      titel:'Granska en forskningsnyhet',
      forklaring:[
        'Forskare gör en [[studie]] och skriver en artikel, som andra forskare granskar. Sedan skickas ofta ett [[pressmeddelande]] till journalister, och till sist kommer en nyhet med en rubrik. I varje led kan något försvinna eller överdrivas.',
        'Fråga först hur studien är gjord. Vilka var [[deltagare]]: människor, djur eller celler? Hur många var de? Fanns det en [[jämförelsegrupp]]? Var grupperna [[lottade|lottning]]? Vem var [[finansiär]], alltså betalade?',
        'Skilj på [[samband]] och [[orsak]]. Två saker kan följas åt för att den ena leder till den andra. Men det kan också vara tvärtom, bero på en tredje sak eller vara en slump. Ett försök med lottade grupper kan ge bättre svar om orsaken.',
        'Jämför till sist rubriken med det forskarna själva skriver. Ord som ”kan” och ”tyder på” visar [[osäkerhet]]. Att ett resultat är osäkert betyder inte att det är fel. Fråga hur säkert det är och om fler studier visar samma sak.'
      ],
      exempel:{ titel:'Exempel: Tomater och kaffesump (skrivet för övningen)', steg:[
        'Rubriken: ”Kaffesump ger dig dubbelt så många tomater!”',
        'Studien: Fem plantor fick kaffesump i jorden och fem fick vanlig jord. De med kaffesump gav i genomsnitt 9 tomater. De andra gav 8.',
        'Bra med studien: Det fanns en jämförelsegrupp.',
        'Osäkert: Tio plantor är få. En tomat i skillnad kan vara en slump.',
        'Rubrik mot studie: 9 är inte dubbelt så många som 8.',
        'Bättre rubrik: ”Något fler tomater med kaffesump i ett litet försök.”'
      ] },
      ord:{
        'studie':'En vetenskaplig undersökning.',
        'deltagare':'De personer, djur eller växter som är med i en studie.',
        'jämförelsegrupp':'En grupp som inte får det man testar, så att man kan jämföra.',
        'lottning':'När slumpen avgör vilken grupp en deltagare hamnar i.',
        'samband':'När två saker följs åt. Den ena behöver inte leda till den andra.',
        'orsak':'Det som får något annat att hända.',
        'pressmeddelande':'En kort text som till exempel ett universitet skickar till journalister.',
        'finansiär':'Den som betalar för en studie.',
        'osäkerhet':'Hur mycket ett resultat kan ha påverkats av till exempel slumpen.',
        'medelvärde':'Summan av alla värden delad med antalet värden.',
        'puls':'Hur många slag hjärtat slår på en minut.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ uppgift:'Läs nyheten och studien. De är skrivna för övningen. Skriv en granskning till skoltidningen. Skriv 6–8 meningar.\n\nNyheten: ”Akvarium i klassrummet ger lugnare elever!”\n\nStudien: En klass med 25 elever fick ett akvarium. Efter en månad sa läraren att det var lugnare på lektionerna. Ingen annan klass undersöktes. En butik som säljer akvarier betalade studien.',
        checklista:['Jag skriver vad studien faktiskt undersökte.','Jag tar upp två saker som gör resultatet osäkert och förklarar varför.','Jag föreslår en bättre rubrik eller ett bättre upplägg.','Jag har skrivit 6–8 meningar.'],
        exempel:'Rubriken lovar att alla klasser blir lugnare med ett akvarium, men det visar inte studien …',
        modell:{
          1:'Nyheten säger att ett akvarium ger lugnare elever. Studien undersökte bara en klass med 25 elever. Det fanns ingen jämförelsegrupp. Därför vet man inte om klassen hade blivit lugnare ändå. Dessutom betalade en butik som säljer akvarier. Den kan tjäna på resultatet. En bättre rubrik är: ”En lärare tycker att klassen blev lugnare med akvarium.”',
          2:'Rubriken säger att akvariet är orsaken till lugnet, men det kan studien inte visa. Den handlade om en enda klass, och det var läraren som bedömde om det var lugnare. Läraren visste om akvariet och kan ha väntat sig en förändring. Det fanns inte heller någon klass utan akvarium att jämföra med. Något annat kan därför ha gjort skillnaden, till exempel nya platser i klassrummet. Att en butik betalade är ett skäl att granska noga. En bättre rubrik vore: ”Lugnare i en klass med akvarium – men orsaken är okänd.”',
          3:'Studien visar att en lärare upplevde sin klass som lugnare en månad efter att akvariet kom. Det är ett samband i tid, inte ett bevis för en orsak. Utan jämförelsegrupp vet vi inte om andra klasser också blev lugnare under samma månad. Måttet är också osäkert, för läraren visste vad som prövades och kan ha påverkats av sina förväntningar. Finansiären säljer akvarier, och därför behövs fler studier från någon annan. Ett bättre upplägg är att lotta 40 klasser till två grupper, där hälften får akvarium. Någon som inte vet vad studien handlar om kan sedan mäta ljudet på lektionerna. Först då går det att säga något säkrare om vad akvariet gör.'
        } }
    }
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
