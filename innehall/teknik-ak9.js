/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Område: Tekniska lösningar (teknik åk 9) */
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

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const LINJE = (x1, y1, x2, y2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${mer}/>`;
/* Karta med platser och vägar. platser: { A:[x, y, 'namn', dx, dy] }, vagar: [['A','B'], …] */
const NAT = (h, text, platser, vagar, mer = '') => SVG(h, text, vagar.map(([a, b]) => LINJE(platser[a][0], platser[a][1], platser[b][0], platser[b][1])).join('') + mer
  + Object.values(platser).map(([x, y, n, dx = 0, dy = -13]) => `<circle cx="${x}" cy="${y}" r="7" fill="currentColor"/>` + TXT(x + dx, y + dy, n, dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle')).join(''));

const T1 = [
  V('En färja går mellan fastlandet och en ö. Infrastruktur är det som är byggt för att fordonen ska kunna användas. Vilken del hör till infrastrukturen?', 'Kajen där färjan lägger till',
    [['Färjan som bär bilarna','Färjan rör sig och bär last. Vad kallas den sortens del i ett transportsystem?'],['Kaptenen som styr färjan','Kaptenen är en människa i systemet. Vad är byggt och står kvar när färjan åker?'],['Turlistan med alla avgångar','Turlistan styr när färjan går. Vilken del är ett byggt föremål som färjan behöver?']],
    ['Vad måste finnas på plats innan färjan kan ta emot bilar?','Fråga om varje del: rör den sig, bestämmer den något, eller är den byggd och står kvar?'],
    'Kajen är byggd för färjan och står kvar. Färjan är fordonet, kaptenen är en människa i systemet och turlistan hör till styrningen.'),
  N('Tidslinjen visar Gustavs resa. Hur många minuter tar hela resan?', 27,
    [[21,'Du har räknat tiden i fordonen. Vad gör Gustav mellan dem?'],[18,'Du har räknat bussen och bytet. Vad kommer sist på tidslinjen?'],[15,'Du har räknat bytet och spårvagnen. Vad kommer först?']],
    ['Vilka delar består resan av från start till mål?','Räkna också med tiden då Gustav inte sitter i något fordon.'],
    '12 + 6 + 9 = 27 minuter. Bytet är också en del av resan. Därför måste tidtabellerna för buss och spårvagn passa ihop.',
    SVG(92, 'Tidslinje för en resa med tre delar efter varandra. Buss 12 minuter, byte 6 minuter och spårvagn 9 minuter.',
      [['Buss', 12, 12, 1], ['Byte', 6, 132, 0], ['Spårvagn', 9, 192, 1]].map(([n, m, x, f]) => `<rect x="${x}" y="28" width="${m * 10}" height="30" ${f ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none" stroke-dasharray="5 4"'} stroke="currentColor" stroke-width="2"/>` + TXT(x + m * 5, 20, n) + TXT(x + m * 5, 78, m + ' min')).join(''))),
  V('En spårvagn står vid en hållplats. Motorn har ström, rälsen är hel och föraren är på plats. En signal framför visar rött. Vilken del av systemet gör att vagnen väntar?', 'Styrningen',
    [['Energin','Motorn har ström. Vad är det som säger till föraren att vänta?'],['Infrastrukturen','Rälsen är hel. Vilken del bestämmer när vagnen får köra?'],['Fordonet','Vagnen fungerar. Vad ser föraren framför sig?']],
    ['Vad är annorlunda om vagnen i stället får köra?','Stryk de delar som enligt texten fungerar som de ska.'],
    'Signalen hör till styrningen. Den ser till att två fordon inte är på samma plats samtidigt. Att vagnen väntar är alltså inte ett fel.'),
  T('Bussar, tunnelbana, spårvagnar och färjor går efter en tidtabell. Alla som har biljett får åka med. Vad kallas sådan trafik med ett enda ord?', 'kollektivtrafik', ['kollektivtrafiken','kollektiv trafik','lokaltrafik','lokaltrafiken','linjetrafik','persontrafik','allmänna kommunikationer'],
    [['godstrafik','Gods är varor. Vad är det som åker med här?'],['biltrafik','I en bil åker man med sitt eget sällskap. Vad heter det när många olika resenärer delar fordon?']],
    ['Vad har de fyra fordonen gemensamt?','Ordet slutar på trafik. Första delen betyder att något är gemensamt för många.'],
    'Det kallas kollektivtrafik. Kollektiv betyder gemensam.', 'Tänk på vilka som får åka med. Finns det ett ord för trafik som många delar?'),
  O('En container med cyklar ska från en fabrik till en butik i ett annat land. En container är en stor låda av stål. Ordna resan.', ['En kran lyfter containern från tåget till fartyget','En lastbil hämtar containern vid fabriken','Fartyget åker över havet','Containern lyfts från lastbilen till ett godståg','En ny lastbil kör containern från hamnen till butiken'], 'BDACE',
    ['Vilket fordon kan komma ända fram till fabrikens port?','Titta efter vad som måste ha hänt före varje lyft. Var kommer containern ifrån?'],
    'Lastbil, godståg, fartyg och lastbil igen. Containern har samma mått överallt. Därför kan den byta fordon utan att någon packar om cyklarna.', 'Läs varifrån containern lyfts i varje rad. Vilket fordon måste den då redan ha åkt med?'),
  V('En storm river ner en kontaktledning, alltså elledningen över rälsen. Rälsen är hel. Vilket tåg i tabellen kan ändå köra hela sträckan?', 'Tåg 3',
    [['Tåg 1','Varifrån får tåg 1 sin energi?'],['Tåg 2','Hur långt räcker batteriet jämfört med sträckan utan ledning?']],
    ['Vilken del av systemet är borta?','Kontrollera för varje tåg om det klarar 40 km utan el från ledningen.'],
    'Tåg 3 har sin energi med sig i tanken. Tåg 1 behöver ledningen hela tiden, och batteriet i tåg 2 räcker bara halva vägen.',
    TABELL('40 km utan kontaktledning', ['Tåg','Energi','Räcker till'], [['Tåg 1','El från ledningen','0 km'],['Tåg 2','Batteri','20 km'],['Tåg 3','Diesel','600 km']])),
  V('I en rondell ska den som kör in lämna företräde åt dem som redan är där. Vad händer troligast om regeln försvinner?', 'Förare blir osäkra på vem som ska köra först',
    [['Bilarna behöver mer bränsle för att köra runt','Vägen är lika lång som förut. Vad var det regeln bestämde?'],['Rondellen klarar fler bilar än förut','Hur går det om två förare tror att det är deras tur?']],
    ['Vad behöver två förare veta när de möts?','Tänk på vad regeln gör. Den ändrar varken bilarna eller asfalten.'],
    'Regler är en del av transportsystemet. När alla kan räkna med samma ordning blir trafiken säkrare och flyter bättre.'),
  V('Kartan visar vägar och platser. Bron stängs för reparation. Vilken plats kan man då inte åka till från Alby?', 'Dalen',
    [['Cedern','Följ vägen från Alby med fingret. Måste man över bron för att nå Cedern?'],['Berga','Finns det någon väg från Alby som inte går över älven?']],
    ['På vilken sida om älven ligger varje plats?','Börja i Alby. Följ alla vägar som inte går över bron.'],
    'Dalen ligger på andra sidan älven och bron är enda vägen dit. Berga och Cedern ligger på samma sida som Alby.',
    NAT(170, 'Karta med fyra platser och en älv. Alby har väg till Berga och till Cedern. Berga och Cedern har väg till varandra. Från Cedern går en väg över älven till Dalen. Där vägen korsar älven finns en bro.',
      { A:[35, 40, 'Alby'], B:[135, 40, 'Berga'], C:[85, 120, 'Cedern', 0, 24], D:[260, 120, 'Dalen', 0, 24] }, [['A','B'],['A','C'],['B','C'],['C','D']],
      `<path d="M185 10 C175 60 195 90 185 160" fill="none" stroke="currentColor" stroke-width="7" style="stroke-opacity:.8"/>` + TXT(197, 30, 'älv', 'start') + `<rect x="172" y="113" width="28" height="14" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(186, 106, 'bro'))),
  V('Ett företag ska skicka 900 ton stålplåt 500 km. Det finns järnväg ända fram till kunden. Leveransen får ta två dygn. Vilket sätt passar bäst?', 'Ett godståg',
    [['Ett transportflygplan','Flyg går fort, men hur mycket kan ett plan lyfta? Är det bråttom?'],['En stor lastbil','En lastbil tar några tiotal ton. Hur många turer skulle det bli?']],
    ['Vad är viktigast här: hur fort det går eller hur mycket som ryms?','Jämför 900 ton med vad varje fordon ungefär kan bära.'],
    'Ett godståg kan ta hela lasten på en gång. Järnvägen finns redan, och två dygn räcker. Hade lasten varit liten eller bråttom kunde svaret ha blivit ett annat.'),
];
const T2 = [
  V('Kartan visar järnvägen mellan Norr och Söder. En av stationerna måste stängas i en vecka, och då kan inga tåg köra genom den. Vilken får inte stängas om tågen ändå ska kunna gå mellan Norr och Söder?', 'Station 3',
    [['Station 1','Leta efter en väg som inte går genom station 1. Finns det en?'],['Station 4','Vad kan tågen göra på vägen förbi station 4?'],['Station 5','Följ rälsen genom station 4 i stället. Kommer tåget fram?']],
    ['Vilka stationer har en annan väg vid sidan av sig?','Ta bort en station i taget och försök hitta en väg från Norr till Söder.'],
    'All trafik går genom station 3. Runt de andra finns det en annan väg. En plats som allt måste passera kallas ibland en flaskhals.',
    NAT(200, 'Karta över järnväg. Norr har räls till station 1 och till station 2. Båda har räls till station 3. Från station 3 går räls till station 4 och till station 5. Båda har räls till Söder.',
      { N:[22, 100, 'Norr', 0, 35], 1:[85, 45, '1'], 2:[85, 155, '2', 0, 25], 3:[150, 100, '3', 0, -14], 4:[215, 45, '4'], 5:[215, 155, '5', 0, 25], S:[276, 100, 'Söder', 0, 35] }, [['N','1'],['N','2'],['1','3'],['2','3'],['3','4'],['3','5'],['4','S'],['5','S']])),
  N('På ett enkelspår kan tåg bara mötas vid vissa stationer. Tåg A är framme vid mötesstationen 10.12 och måste vänta på tåg B. Tåg B ska komma 10.15 men är 9 minuter sent. Hur många minuter får tåg A vänta?', 12,
    [[9,'Så sent är tåg B. Men väntade tåg A redan innan dess?'],[3,'Så länge skulle tåg A ha väntat enligt tidtabellen. När kommer tåg B i dag?'],[6,'Du har dragit bort 3 från 9. Blir väntan kortare när tåg B är sent?']],
    ['När kommer tåg B fram i dag?','Räkna ut den nya ankomsttiden först. Jämför den sedan med 10.12.'],
    'Tåg B kommer 10.24. Från 10.12 till 10.24 är det 12 minuter. Ett sent tåg gör alltså andra tåg sena när de delar räls.'),
  V('Diagrammet visar utsläpp av växthusgaser i Sverige 2025, i miljoner ton. Inrikes flyg är resor mellan orter i Sverige. Lastbilar betyder här tunga lastbilar. Vilket påstående stöds av diagrammet?', 'Personbilarna släppte ut mer än dubbelt så mycket som de tunga lastbilarna',
    [['En flygresa inom Sverige släpper ut mindre per person än en bilresa','Staplarna visar allt flyg och alla bilar sammanlagt. Vad behöver du veta för att räkna per person?'],['Personbilar, lastbilar och inrikes flyg står för alla utsläpp i landet','Diagrammet visar tre sorters transporter. Vad finns det mer som släpper ut växthusgaser?'],['Utsläppen från personbilarna har ökat jämfört med året före','Hur många år visar diagrammet?']],
    ['Vad visar en stapel: en resa, en person eller hela året?','Pröva varje påstående. Finns alla uppgifter som behövs i diagrammet?'],
    'Dubbla värdet för tunga lastbilar är 8,4, och personbilarna ligger på 9,5. De andra påståendena kräver uppgifter som inte finns här. Källa: Naturvårdsverket, utsläpp 2025.',
    STAPLAR('Utsläpp 2025', 'miljoner ton', 10, 2, [['personbilar',9.5],['lastbilar',4.2],['inrikes flyg',0.3]])),
  V('En järnvägsväxel har rörliga skenor som leder tåget åt rätt håll. Många växlar i Sverige har värme. Vilket problem förebygger värmen?', 'Snö och is hindrar skenorna från att röra sig',
    [['Kall räls gör att tågets motor får för lite ström','Växeln styr tågets väg. Vad i växeln måste kunna flyttas?'],['Kalla hjul glider av rälsen när tåget svänger','Värmen sitter i växeln och inte i hjulen. Vad kan fastna där på vintern?']],
    ['Vad händer i en växel när ett tåg ska svänga av?','Tänk på vad vintervädret kan lägga mellan två delar som ska röra sig.'],
    'Om is fastnar kan växeln inte läggas om, och då blir tågen stående. Värmen är ett skydd som gör järnvägen mer pålitlig. Källa: Trafikverket.'),
  T('En stad har bara en enda bussdepå. När den får strömavbrott står all busstrafik still. Vad kallas risken att ett helt system stannar när en enda del går sönder?', 'sårbarhet', ['sårbarheten','känslighet','hög sårbarhet','sårbart'],
    [['säkerhet','Säkerhet är nästan motsatsen. Vad kallas svagheten i systemet?'],['risk','Risk ingår i förklaringen. Vilket av ämnesorden i delen passar?'],['infrastruktur','Depån hör till infrastrukturen. Men vad kallas egenskapen att en enda del kan stoppa allt?']],
    ['Är det här en styrka eller en svaghet i systemet?','Ordet är släkt med ett ord för en skada på huden.'],
    'Det kallas sårbarhet. En reserv, till exempel en andra depå, gör sårbarheten mindre.', 'Leta bland ordförklaringarna. Vilket ord handlar om vad som händer när en del faller bort?'),
  V('En förare av en tung lastbil får köra högst 4,5 timmar i sträck. Sedan krävs 45 minuters rast enligt EU:s regler. En resa tar 6 timmar att köra. Föraren startar 07.00 och tar hela rasten på en gång. När är lastbilen tidigast framme?', '13.45',
    [['13.00','Då har föraren kört 6 timmar i ett sträck. Vad säger regeln?'],['14.30','Räkna antalet raster. Hur mycket är kvar att köra efter den första?'],['12.15','Du har dragit bort rasten. Kommer man fram tidigare av att stanna?']],
    ['Hur många raster måste föraren ta på en resa på 6 timmar?','Lägg ihop körtiden och den tid då lastbilen står still.'],
    '6 timmar körning och 45 minuters rast är 6 timmar och 45 minuter. 07.00 plus 6.45 är 13.45. Regeln skyddar mot trötthet, och den som planerar transporten måste räkna med den.'),
  V('Nadia säger: ”En elbil behöver ingen infrastruktur, för den behöver inte tankas.” Vad är fel i tanken?', 'Den behöver fortfarande vägar, laddplatser och elnät',
    [['Elbilar är fordon, och bara tåg har infrastruktur','Vad kör bilar på? Är det något som är byggt?'],['Laddplatser räknas som energi och inte som byggda saker','Strömmen är energin. Men vad är själva stolpen med uttaget?']],
    ['Vad måste vara byggt för att en elbil ska komma fram?','Tänk på både vägen och platsen där bilen får ny energi.'],
    'Infrastruktur är allt som är byggt för fordonen. När fordonen byter energi från bensin till el behöver också infrastrukturen ändras.'),
  O('En öppningsbar bro ska släppa igenom en hög båt. Ordna det som händer.', ['Bommarna fälls ner framför bilarna','Båten får grön signal och kör igenom','Båten anropar den som sköter bron','Själva bron öppnas','Bilarna får röd signal'], 'CEADB',
    ['Vem är det som startar händelserna?','Förarna måste bli varnade innan något hinder kommer ner. När är det säkert att flytta på vägbanan?'],
    'Båten anropar, bilarna får rött, bommarna fälls, bron öppnas och sist får båten grönt. Styrningen ser till att varje steg är klart innan nästa börjar.', 'Vad måste vara stoppat innan bron öppnas? Vad behöver förarna se innan bommen kommer?'),
  V('En stad har lånecyklar. Tabellen visar hur många som står på två platser. Mönstret är likadant varje vardag. Många på Höjden klagar på att det saknas cyklar efter klockan 8. Vilken åtgärd passar bäst?', 'Köra tillbaka cyklar till Höjden varje natt och låta fler stå där',
    [['Ställa ut fler cyklar i centrum så att alla hittar en','Hur många cyklar finns redan i centrum klockan 9? Var saknas de?'],['Stänga platsen på Höjden och bara ha cyklar i centrum','Var bor de som behöver cykla på morgonen?'],['Sänka priset så att fler vill låna på morgonen','Vad händer med de cyklar som finns om ännu fler vill låna?']],
    ['Åt vilket håll åker de flesta på morgonen?','Jämför raderna. Var blir det tomt, och var samlas cyklarna?'],
    'Cyklarna följer med människorna till centrum. Systemet behöver alltså fler cyklar på Höjden när morgonen börjar. Transporten av cyklar är också en del av systemet.',
    TABELL('Lånecyklar en vardag (skrivet för övningen)', ['Plats','Kl. 7','Kl. 9'], [['Höjden','40','2'],['Centrum','10','46']])),
];
const T3 = [
  V('En ö ska få en fast bro eller en färja till. Tabellen visar planerarnas uppgifter. Mkr betyder miljoner kronor. Vilket argument för färjan stöds av tabellen?', 'Höga segelbåtar kan passera fritt',
    [['Resan går snabbare för alla på ön','Jämför restiden, inklusive väntan. Vilket förslag är snabbast?'],['Trafiken går även vid storm','Vad händer med färjan när det blåser hårt?'],['Den blir billigare i längden','Jämför både byggkostnad och årskostnad över 50 år. Vad blir summan?']],
    ['På vilka rader ser färjan bättre ut än bron?','Pröva varje argument mot en rad. Vad gäller vid storm, och vad blir kostnaden efter 50 år?'],
    'Bron stoppar höga båtar, men färjan gör det inte. Bron är snabbare och fungerar oftare. Efter 50 år har bron kostat 900 + 50 · 2 = 1 000 mkr. Färjan har kostat 100 + 50 · 30 = 1 600 mkr.',
    TABELL('Två förslag (skrivet för övningen)', ['','Bro','Färja'], [['Byggs för','900 mkr','100 mkr'],['Per år','2 mkr','30 mkr'],['Restid','5 min','25 min'],['Vid storm','öppen','stängd'],['Båtar','högst 20 m','alla höjder']])),
  N('Ett godståg drar 24 vagnar med 50 ton last i varje. En lastbil tar 40 ton last. Hur många lastbilar behövs för samma last?', 30,
    [[1200,'Det är lasten i ton. Hur många lastbilar behövs för att bära den?'],[24,'Då skulle en lastbil bära lika mycket som en vagn. Gör den det?'],[34,'Du har lagt till skillnaden 10. Vad ska hela lasten delas med?']],
    ['Hur stor är tågets hela last?','Räkna först ut lasten i ton. Fråga sedan hur många gånger 40 ryms i den.'],
    '24 · 50 = 1 200 ton. 1 200 / 40 = 30 lastbilar. Lastbilarna kan å andra sidan köra ända fram till en adress utan järnväg.'),
  V('En kommun gjorde en väg bredare så att köerna skulle försvinna. Tabellen visar morgontrafiken. Ingen ny stadsdel har byggts. Vilken förklaring passar bäst till resultatet?', 'När det gick fortare valde fler att ta bilen den vägen',
    [['Vägen blev för smal när den byggdes om','Vägen fick fler filer. Vad har hänt med antalet bilar?'],['Bilarna kör långsammare på en bredare väg','År 1 var kön bara 2 minuter. Hur gick det då för bilarna på den breda vägen?'],['De som bor där har slutat åka på morgonen','Åt vilket håll har antalet bilar ändrats?']],
    ['Vad hände direkt efter ombygget, och vad hände sedan?','Följ antalet bilar. Tänk på hur människor väljer när en väg plötsligt går snabbt.'],
    'Först minskade kön. Då blev vägen mer lockande, och trafiken växte tills kön kom tillbaka. Människornas val är en del av systemet, så en ändring kan ge en oväntad följd.',
    TABELL('Trafik kl. 7–8 (skrivet för övningen)', ['År','Bilar','Kö'], [['Före','1 800','12 min'],['År 1','2 100','2 min'],['År 3','2 900','12 min']])),
  V('Kartan visar fyra byar och vägarna mellan dem. Kommunen har råd att bygga en väg till. Sedan ska alla byar kunna nå varandra även om en av vägarna stängs, vilken det än är. Vilken ny väg klarar det?', 'En väg mellan Ask och Dal',
    [['En väg mellan Ask och Cedern','Stäng vägen mellan Cedern och Dal. Hur tar man sig då till Dal?'],['En väg mellan Björk och Dal','Stäng vägen mellan Ask och Björk. Hur tar man sig då till Ask?']],
    ['Vilka byar har bara en väg i dag?','Rita in ett förslag i taget. Stäng sedan en väg i taget och se om någon by blir ensam.'],
    'Med en väg mellan Ask och Dal bildas en ring. I en ring finns det alltid en väg åt andra hållet. De andra förslagen lämnar en by med en enda väg.',
    NAT(140, 'Karta med fyra byar i en kedja. Ask har väg till Björk. Björk har väg till Cedern. Cedern har väg till Dal. Det finns inga andra vägar.',
      { A:[30, 100, 'Ask', 0, 26], B:[105, 40, 'Björk'], C:[195, 40, 'Cedern'], D:[270, 100, 'Dal', 0, 26] }, [['A','B'],['B','C'],['C','D']])),
  V('Tabellen visar hur sent ett tåg kom under 20 dagar. Den som ska byta till bussen hinner om tåget är mindre sent än bytestiden. Planerarna vill öka bytestiden från 3 till 8 minuter. Vad blir följden?', 'Resan blir 5 minuter längre, men bytet missas 6 färre dagar',
    [['Resan blir 5 minuter längre, men bytet missas aldrig mer','Titta på sista raden. Räcker 8 minuter de dagarna?'],['Resan blir lika lång, men bytet missas 8 färre dagar','När går bussen om bytet får ta längre tid? Och hur många dagar missas bytet ändå?']],
    ['Hur många dagar missas bytet i dag, med 3 minuter?','Räkna sedan de dagar då inte ens 8 minuter räcker. Jämför de två talen.'],
    'Med 3 minuter missas bytet 6 + 2 = 8 dagar. Med 8 minuter missas det 2 dagar. Det är 6 färre. Priset är 5 minuter längre resa varje dag. Planerarna måste väga snabbt mot säkert.',
    TABELL('Så sent kom tåget (skrivet för övningen)', ['Försening','Dagar'], [['0–2 minuter','12'],['3–7 minuter','6'],['8 minuter eller mer','2']])),
  V('I en hamn styrdes varje kran av en person i kranen. Nu styrs alla kranar från ett kontor genom ett datanät. Vilken ny sårbarhet har hamnen fått?', 'Ett fel i nätet kan stoppa alla kranar samtidigt',
    [['En förare som blir sjuk stoppar alla kranar','Kan någon annan på kontoret ta över? Vad är det nu alla kranar delar?'],['Kranarna orkar inte längre lyfta lika tunga lådor','Kranarnas kraft är oförändrad. Vad är det som är nytt i systemet?']],
    ['Vad har alla kranar gemensamt nu, som de inte hade förut?','Tänk på vad som händer om just den gemensamma delen slutar fungera.'],
    'Förut var kranarna oberoende av varandra. Nu är de beroende av samma nät. Samtidigt slipper förarna sitta högt upp. En reservförbindelse kan minska sårbarheten.'),
  V('Tabellen visar två lastbilar. Båda startar med fullt batteri eller full tank. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Jämför 300 km med räckvidden för båda. Behöver någon stanna?'],['Mening 2','Räcker 350 km till en resa på 600 km?'],['Mening 4','Jämför lasten i tabellen. Hur stor är skillnaden?']],
    ['Vilken rad i tabellen behöver du för varje mening?','Jämför resans längd med räckvidden. När räcker det med det som finns från start?'],
    'Dieselbilen kommer 1 000 km på en tank och klarar därför 900 km utan att stanna. De andra meningarna stämmer med tabellen.',
    { figure: TABELL('Två lastbilar (skrivet för övningen)', ['','Diesel','El'], [['Räckvidd','1 000 km','350 km'],['Fylla på','10 min','60 min'],['Last','28 ton','26 ton']]).figure + RADER('Båda klarar 300 km utan att fylla på.','Ellastbilen måste ladda minst en gång på 600 km.','Dieselbilen måste tanka minst en gång på 900 km.','Dieselbilen tar 2 ton mer last per tur.').figure }),
  N('En bilfärja tar 30 bilar. Överfarten tar 25 minuter. I varje hamn tar det 10 minuter att lasta av och på. Färjan går hela tiden i 14 timmar. Hur många bilar kan den som mest köra till ön på en dag?', 360,
    [[720,'Du har räknat båda riktningarna. Vilka turer går till ön?'],[1008,'Du har räknat med 25 minuter per överfart, men utan hamntid. Vad gör färjan mellan överfarterna?'],[12,'Det är antalet turer till ön. Hur många bilar ryms på varje?']],
    ['Hur lång tid går det från att färjan lämnar fastlandet tills den kan lämna det igen?','Räkna två överfarter och två hamnar som ett varv. Hur många varv ryms på 14 timmar?'],
    'Ett varv är 25 + 10 + 25 + 10 = 70 minuter. 14 timmar är 840 minuter. 840 / 70 = 12 varv. 12 · 30 = 360 bilar till ön. Tiden i hamnen påverkar alltså hur mycket systemet klarar.'),
  V('Tunga lastbilar får inte längre köra genom centrum. De måste ta vägen runt staden. Kartan visar båda vägarna. Vilken följd behöver kommunen undersöka först?', 'Hur trafiken förbi skolan ändras',
    [['Hur trafiken i centrum ökar','Lastbilarna får inte köra i centrum. Åt vilket håll ändras trafiken där?'],['Hur lastbilarna slutar behövas','Varorna ska fortfarande fram. Vart tar lastbilarna vägen?'],['Hur vägen runt staden blir kortare','Jämför kilometertalen på kartan. Blir vägen kortare av en ny regel?']],
    ['Var kör lastbilarna efter den nya regeln?','Följ den väg som är kvar. Vad ligger längs den?'],
    'Lastbilarna försvinner inte. De flyttar till vägen runt staden, och där ligger skolan. En lösning på en plats kan ge ett problem på en annan. Man måste se på hela systemet.',
    NAT(180, 'Karta med två vägar från Hamnen till Lagret. Den raka vägen går genom Centrum och är 4 km. Vägen runt staden går förbi Skolan och är 9 km. Kartan är inte i skala.',
      { H:[30, 130, 'Hamnen', 0, 26], C:[150, 130, 'Centrum', 0, 26], L:[268, 130, 'Lagret', 0, 26], S:[150, 35, 'Skolan'] }, [['H','C'],['C','L'],['H','S'],['S','L']], TXT(150, 116, '4 km') + TXT(248, 70, '9 km') + TXT(150, 176, 'Inte i skala.'))),
];
omrade({
  arskurs: 9, amne: 'teknik', omrade: 'tekniska-losningar', namn: 'Tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak9-transportsystem', spar:1, uppgift: T1[0] },
    { del:'teknik-ak9-transportsystem', spar:1, uppgift: T1[7] },
    { del:'teknik-ak9-transportsystem', spar:2, uppgift: T2[0] },
    { del:'teknik-ak9-transportsystem', spar:2, uppgift: T2[1] },
    { del:'teknik-ak9-transportsystem', spar:3, uppgift: T3[3] },
    { del:'teknik-ak9-transportsystem', spar:3, uppgift: T3[2] },
  ],
  delar: {
    'teknik-ak9-transportsystem': {
      titel: 'Transportsystem',
      forklaring: [
        'Ett [[transportsystem]] flyttar människor och [[gods]]. Det består av fem sorters delar: [[fordon]], [[infrastruktur]], [[energi]], [[styrning]] och regler, och människor.',
        'Delarna är beroende av varandra. Om en del slutar fungera påverkas de andra. Hur stor risken är att allt stannar kallas [[sårbarhet]]. En [[reserv]], till exempel en väg till, gör systemet mindre sårbart.',
        'Transporter behövs, men de påverkar också miljön. En ändring på ett ställe kan ge en följd på ett annat. Därför måste man se på hela systemet, inte bara på fordonet.'
      ],
      exempel: { titel: 'Exempel: en linbana i en stad', steg: ['Fordon: vagnarna som hänger i en vajer.','Infrastruktur: stolparna, vajern och stationerna.','Energi: el till motorn som drar vajern.','Styrning: personal som sänker farten när det blåser. Människor: resenärer och personal.','Om elen försvinner stannar alla vagnar. En reservmotor kan då köra vagnarna till stationen.'] },
      ord: {
        'transportsystem':'Alla delar som tillsammans flyttar människor och varor.',
        'gods':'Varor som ska flyttas från en plats till en annan.',
        'fordon':'Det som rör sig och bär människor eller varor, till exempel en buss eller ett fartyg.',
        'infrastruktur':'Det som är byggt för fordonen: vägar, räls, broar, hamnar och stationer.',
        'energi':'Det som driver fordonen, till exempel el eller diesel.',
        'styrning':'Det som bestämmer när och hur fordonen får köra, till exempel signaler och tidtabeller.',
        'sårbarhet':'Hur stor risken är att ett system stannar när en del går sönder.',
        'reserv':'Något som kan ta över när den vanliga delen inte fungerar.',
        'kollektivtrafik':'Bussar, tåg och andra fordon som många resenärer delar.',
        'kontaktledning':'Elledningen ovanför rälsen som tåget får ström från.'
      },
      antal: 8,
      spar: { 1: T1, 2: T2, 3: T3 },
      skriv: {
        uppgift: 'I ett stadscentrum levereras paket med skåpbilar. Nu vill staden att lastcyklar med elmotor ska köra ut paketen den sista biten.\n\nFörklara hur minst tre delar av transportsystemet påverkas. Ta också med en nackdel. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit 6–8 meningar.','Jag har skrivit om minst tre delar av systemet.','Jag har förklarat hur två av delarna hänger ihop.','Jag har tagit med en nackdel.'],
        exempel: 'Fordonen byts från skåpbilar till lastcyklar. Då behövs det också …',
        modell: {
          1: 'Fordonen blir lastcyklar i stället för skåpbilar. Infrastrukturen måste ändras. Cyklarna behöver breda cykelvägar. De behöver också en plats där paketen lastas om. Energin blir el från ett batteri. Batteriet måste laddas, så omlastningsplatsen behöver el. En nackdel är att en cykel tar färre paket än en bil.',
          2: 'När fordonen byts till lastcyklar ändras mer än fordonen. Cyklarna behöver cykelvägar som är breda nog och en plats utanför centrum där paketen lastas om. Den platsen måste ha el, eftersom cyklarnas batterier ska laddas där. Så hänger energin ihop med infrastrukturen. Styrningen påverkas också, för rutterna måste planeras om. En nackdel är att varje cykel tar färre paket. Då behövs fler turer och fler förare.',
          3: 'Ett byte till lastcyklar påverkar hela systemet och inte bara fordonen. Stora lastbilar kommer inte längre ända fram, så staden behöver en omlastningsplats i utkanten. Där ska paketen sorteras och batterierna laddas, vilket kopplar ihop infrastruktur och energi. Det blir mindre buller i centrum, men fler cyklar ska samsas med dem som redan cyklar där. Därför kan det behövas bredare banor eller regler för när leveranserna får köra. En nackdel är att stora saker, som en soffa, inte får plats på en cykel. Staden kan behålla några skåpbilar för sådana leveranser. De bilarna blir också en reserv när snö hindrar cyklarna.'
        }
      }
    }
  }
});
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Område: Arbetsmetoder för utveckling av tekniska lösningar (teknik åk 9) */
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

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const LINJE = (x1, y1, x2, y2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${mer}/>`;
const r1 = n => Math.round(n * 10) / 10;
/* Punkter i ett diagram över vikt (gram) och tid (timmar). Streckade linjer visar kraven. */
const PUNKTER = (rader, maxVikt, minTid) => { const X = v => r1(45 + v / 300 * 235), Y = t => r1(180 - t / 10 * 150); let s = LINJE(45, 180, 285, 180) + LINJE(45, 24, 45, 180);
  for (const v of [100, 200, 300]) s += LINJE(X(v), 180, X(v), 185) + TXT(X(v), 200, v);
  for (const t of [0, 2, 4, 6, 8, 10]) s += LINJE(40, Y(t), 45, Y(t)) + TXT(36, Y(t) + 5, t, 'end');
  s += LINJE(X(maxVikt), 24, X(maxVikt), 180, 'stroke-dasharray="6 5"') + LINJE(45, Y(minTid), 285, Y(minTid), 'stroke-dasharray="6 5"');
  rader.forEach(([n, v, t]) => { s += `<circle cx="${X(v)}" cy="${Y(t)}" r="6" fill="currentColor"/>` + TXT(X(v) - 10, Y(t) + (n === 'D' ? 16 : -7), n, 'end'); });
  return SVG(222, `Diagram med vikt i gram och lystid i timmar för fyra batterier. ${rader.map(([n, v, t]) => `${n}: ${v} gram, ${t} timmar`).join('. ')}. Streckade linjer visar kraven: högst ${maxVikt} gram och minst ${minTid} timmar.`, s + TXT(4, 14, 'Lystid (timmar)', 'start') + TXT(285, 218, 'Vikt (gram)', 'end')); };
/* Karta med rutnät. En ruta är 1 km. platser: [[kolumn, rad, 'namn', dy], …], linje: [[kolumn, rad], …] eller null. */
const KARTA = (kol, rad, text, platser, linje) => { const c = 32, x0 = 40, y0 = 28, X = k => x0 + k * c, Y = r => y0 + r * c; let s = '';
  for (let k = 0; k <= kol; k++) s += `<line x1="${X(k)}" y1="${Y(0)}" x2="${X(k)}" y2="${Y(rad)}" stroke="currentColor" stroke-width="0.6"/>`;
  for (let r = 0; r <= rad; r++) s += `<line x1="${X(0)}" y1="${Y(r)}" x2="${X(kol)}" y2="${Y(r)}" stroke="currentColor" stroke-width="0.6"/>`;
  if (linje) s += `<polyline points="${linje.map(([k, r]) => `${X(k)},${Y(r)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="5" style="stroke-opacity:.8"/>`;
  s += platser.map(([k, r, n, dy = -12]) => `<circle cx="${X(k)}" cy="${Y(r)}" r="7" fill="currentColor"/>` + TXT(X(k), Y(r) + dy, n)).join('');
  return SVG(Y(rad) + 52, text, s + LINJE(x0, Y(rad) + 40, x0 + c, Y(rad) + 40) + TXT(x0 + c + 8, Y(rad) + 45, '= 1 km', 'start')); };

/* ---------- Del 1: Utveckla en produkt ---------- */
const P1 = [
  V('En kund beskriver sin nya matlåda: ”Den måste rymma 8 dl. Den får inte läcka. Den får väga högst 300 g. Den får gärna vara blå.” Vad är ett önskemål och inte ett krav?', 'Att den är blå',
    [['Att den inte läcker','Vad säger kunden om läckor: måste eller gärna?'],['Att den rymmer 8 dl','Vilket ord använder kunden om storleken?'],['Att den väger högst 300 g','Skulle kunden godta en låda på 500 g?']],
    ['Vilka ord visar att något måste gälla?','Leta efter det enda som lådan kan sakna och ändå bli godkänd.'],
    'Ordet gärna visar ett önskemål. Ett krav måste uppfyllas. Ett önskemål gör produkten bättre men får vänta om det krockar med ett krav.'),
  V('En grupp ska utveckla en pall som går att fälla ihop. Figuren visar förslaget framifrån. Kraven är: sitthöjd 45–50 cm, bredd högst 45 cm och vikt högst 3 kg. Vilket krav klarar förslaget inte?', 'Sitthöjden',
    [['Bredden','Hur bred är pallen på bilden? Jämför med högst 45 cm.'],['Vikten','Vikten står under pallen. Är den över eller under 3 kg?']],
    ['Vilka tre mått ska du jämföra?','Ta ett krav i taget och läs av samma mått i figuren.'],
    'Pallen är 40 cm hög, men kravet är 45–50 cm. Bredden 42 cm och vikten 2 kg klarar kraven. Gruppen behöver alltså längre ben.',
    SVG(180, 'En pall framifrån med två ben i kryss. Sitsen är 42 cm bred. Pallen är 40 cm hög. Vikten är 2 kg.',
      `<rect x="80" y="36" width="126" height="10" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>` + LINJE(92, 46, 194, 156) + LINJE(194, 46, 92, 156) + LINJE(80, 22, 206, 22) + LINJE(80, 17, 80, 27) + LINJE(206, 17, 206, 27) + TXT(143, 14, '42 cm') + LINJE(226, 36, 226, 156) + LINJE(221, 36, 231, 36) + LINJE(221, 156, 231, 156) + TXT(236, 101, '40 cm', 'start') + TXT(143, 176, 'Vikt: 2 kg'))),
  V('En poängmatris är en tabell där varje idé får poäng för varje egenskap. En grupp har tre idéer till en regnjacka för hundar. 5 är bäst. Vilken idé får högst summa?', 'Idé B',
    [['Idé A','Den har högst poäng för tyget. Vad blir summan av alla tre raderna?'],['Idé C','Räkna ihop kolumnen igen. Har du fått med alla tre raderna?']],
    ['Ska du jämföra en rad eller hela kolumnen?','Lägg ihop de tre poängen under varje idé.'],
    'A: 5 + 2 + 2 = 9. B: 4 + 4 + 3 = 11. C: 2 + 3 + 5 = 10. En idé kan vinna utan att vara bäst på allt.',
    TABELL('Poängmatris', ['Egenskap','A','B','C'], [['Tätt tyg','5','4','2'],['Går att ta på','2','4','3'],['Pris','2','3','5']])),
  N('En grupp har mätt hur stor kraft fyra sorters lim håller för. Kravet är minst 40 newton. Hur många av limmen klarar kravet?', 2,
    [[1,'Ett av limmen ligger precis på 40. Vad betyder ordet minst?'],[3,'Läs av staplarna igen. Hur långt når lim A?'],[4,'Alla håller för något. Men vilka når ända fram till kravet?']],
    ['Var på axeln ligger kravet?','Dra en tänkt linje rakt upp vid 40. Vilka staplar når dit eller längre?'],
    'Lim B håller för 40 newton och lim C för 50. Båda klarar kravet, för minst 40 betyder 40 eller mer.',
    STAPLAR('Så stor kraft höll limmet för', 'newton', 60, 10, [['lim A',30],['lim B',40],['lim C',50],['lim D',20]])),
  O('En grupp har många idéer till ett bättre handtag och ska välja en. Ordna arbetet.', ['Gruppen räknar ihop poängen för varje idé','Gruppen ger varje idé poäng för varje egenskap','Gruppen bestämmer vilka egenskaper som är viktiga','Gruppen bygger den idé som fick högst summa'], 'CBAD',
    ['Vad måste gruppen veta innan den kan ge poäng?','Tänk på vad som behöver finnas före varje steg: en lista, poäng eller en summa.'],
    'Först bestäms egenskaperna, sedan får idéerna poäng och till sist räknas summan ut. Då väljer gruppen med hjälp av kraven och inte efter vem som talar mest.', 'Går det att räkna ihop poäng som ingen har gett än? Vad ska poängen handla om?'),
  T('En grupp bygger en första version av en ny resväska för att pröva om idén fungerar. Vad kallas en sådan första version? Ordet börjar på p.', 'prototyp', ['prototypen','en prototyp','pilotmodell','provmodell'],
    [['produkt','Produkten är det färdiga som ska användas. Vad kallas den tidiga versionen man testar?'],['prov','Provet är själva testet. Vad heter saken man testar?'],['plan','En plan finns på papper. Vad heter det man bygger för att testa?']],
    ['Är resväskan färdig att säljas, eller ska den testas?','Ordet finns i förklaringen. Det har åtta bokstäver.'],
    'Det kallas prototyp. Den behöver inte vara snygg. Den ska visa om idén fungerar och vad som måste ändras.', 'Tänk på vad som byggs tidigt i arbetet. Vilket ord på p står i förklaringen?'),
  V('En grupp utvecklar en termos. Med tjockare väggar håller den drycken varm längre, men den blir också tyngre. Gruppen väljer mellantjocka väggar. Vad är valet ett exempel på?', 'En kompromiss mellan värme och vikt',
    [['Ett test av hur länge drycken är varm','Mäter gruppen något när den väljer tjocklek? Vad gör den i stället?'],['Ett nytt behov hos dem som köper termosen','Köparna vill samma sak som förut. Vilka två egenskaper drar åt olika håll?']],
    ['Vilka två egenskaper går inte att få fullt ut samtidigt?','Titta på vad som blir bättre och vad som blir sämre med tjocka väggar.'],
    'En kompromiss är en lösning mitt emellan. Gruppen får lite av båda: ganska varm dryck och en termos som inte väger så mycket.'),
  V('Kravet på en ny reflex är att den ska synas på 125 meters håll i mörker. I testet syns den på 90 meter. Vad är bäst att göra nu?', 'Göra ytan större och testa på samma sätt igen',
    [['Ändra kravet till 90 meter så att reflexen klarar det','Varför fanns kravet från början? Blir reflexen säkrare av ett lägre krav?'],['Testa i dagsljus i stället, för då syns den bättre','När ska reflexen användas?'],['Göra ytan större och börja sälja den direkt','Hur vet gruppen att ändringen räckte?']],
    ['Vad är det som ska förbättras: kravet, testet eller reflexen?','Tänk på hur gruppen kan veta om en ändring hjälpte.'],
    'Kravet finns för att den som bär reflexen ska synas i tid. Därför ändrar man produkten och inte kravet. Samma test igen visar om ändringen räckte.'),
  V('En radio ska användas av fjällräddare som har tjocka handskar. Den ska gå att starta i mörker. Vilken startknapp passar bäst?', 'En stor knapp som sticker ut',
    [['En pekskärm med flera val','Hur fungerar en skärm med tjocka handskar?'],['En liten knapp i en djup grop','Når en handske ner i gropen?'],['En slät knapp som inte känns','Hur hittar man knappen i mörker?']],
    ['Vem ska använda radion, och hur?','Pröva varje knapp i tanken med tjocka handskar i mörker.'],
    'En stor knapp går att hitta och trycka på med handskar. Behovet hos användaren avgör vad som är en bra lösning.'),
];
const P2 = [
  V('En grupp väljer mellan tre förslag till en skolstol. Vikten visar hur viktig egenskapen är. Poängen multipliceras med vikten innan man lägger ihop. Vilket förslag vinner?', 'Förslag B',
    [['Förslag A','Du har kanske lagt ihop poängen direkt. Vad händer när hållbarhet räknas tre gånger?'],['Förslag C','Räkna rad för rad: poäng gånger vikt. Vad blir summan för C?']],
    ['Vilken egenskap påverkar resultatet mest?','Räkna hållbarhet · 3, komfort · 1 och pris · 1 för varje förslag. Lägg sedan ihop.'],
    'A: 3 · 3 + 5 + 5 = 19. B: 5 · 3 + 3 + 4 = 22. C: 4 · 3 + 4 + 3 = 19. Utan vikter hade A vunnit med 13 poäng. Vikterna visar vad som är viktigast.',
    TABELL('Matris med vikter', ['Egenskap (vikt)','A','B','C'], [['Hållbarhet (3)','3','5','4'],['Komfort (1)','5','3','4'],['Pris (1)','5','4','3']])),
  V('En kund skriver: ”Stolen ska vara bekväm.” Kravet måste gå att testa. Vilken omskrivning fungerar bäst?', 'Minst 8 av 10 testpersoner sitter i 30 minuter utan att byta ställning',
    [['Stolen ska vara mycket bekvämare än alla andra stolar som finns i dag','Hur skulle man mäta det? Vad betyder mycket bekvämare?'],['Stolen ska ha ett mjukt tyg som de flesta brukar tycka om att sitta på','Det beskriver en lösning. Hur vet man om resultatet blev bekvämt?']],
    ['Vad skulle två grupper göra för att få samma svar på testet?','Leta efter ett tal, en tid eller ett antal som går att kontrollera.'],
    'Ett bra krav säger vad som mäts och var gränsen går. Då kan olika personer göra testet och komma fram till samma svar. Hur stolen ska byggas lämnas öppet.'),
  V('Kravet på en cykellampa är att den ska lysa minst 6 timmar. Gruppen testar tre likadana lampor. Vilken slutsats är rimligast?', 'Något skiljer lampa 3 från de andra och måste undersökas',
    [['Kravet är uppfyllt, för två av tre lampor klarar det','Vad händer för den som köper en lampa som lampa 3?'],['Kravet är uppfyllt, för medelvärdet är över 6 timmar','Får köparen ett medelvärde eller en enda lampa?'],['Kravet var för strängt, för en lampa klarade det inte','Två lampor klarade det. Vad säger det om kravet?']],
    ['Vad lovar kravet: några lampor eller varje lampa?','Jämför de tre resultaten. Vilket sticker ut, och varför spelar det roll?'],
    'Medelvärdet är ungefär 6,1 timmar, men det döljer att en lampa slocknar för tidigt. Därför testar man flera exemplar. Ett enda test hade kunnat missa problemet.',
    TABELL('Lystid för tre likadana lampor', ['Lampa','Timmar'], [['1','6,5'],['2','6,6'],['3','5,2']])),
  T('Innan arbetet börjar skriver gruppen en lista med allt som produkten måste klara. Varje punkt går att testa. Vad kallas listan? Skriv ett ord.', 'kravspecifikation', ['kravspecifikationen','kravspec','kravlista','kravlistan','specifikation','en kravspecifikation'],
    [['testprotokoll','I protokollet skriver man vad som hände i testet. Vad heter listan man testar mot?'],['önskelista','Det här är sådant produkten måste klara. Vilket ord börjar med det?'],['instruktion','En instruktion säger hur man gör. Vad heter listan över vad resultatet ska klara?']],
    ['Är punkterna på listan något som måste gälla eller något som vore trevligt?','Ordet är sammansatt. Första delen är det vi kallar något som måste uppfyllas.'],
    'Det kallas kravspecifikation. Den används två gånger: när man väljer idé och när man värderar resultatet.', 'Leta i ordförklaringarna. Vad kallas en lista med sådant som produkten måste klara?'),
  V('Ett tält ska hålla regnet ute. Men människor andas ut fuktig luft. Den måste kunna komma ut, annars blir tältet blött inuti. Vilken lösning klarar båda behoven bäst?', 'Öppningar högt upp under en flik av tyg',
    [['Ett helt tätt tyg utan några öppningar alls','Regnet stannar ute. Men vart tar den fuktiga luften vägen?'],['Stora öppna hål mitt i taket på tältet','Den fuktiga luften kommer ut. Vad kommer in?'],['Ett tunnare tyg som väger mindre att bära','Vikten var inte problemet. Vilka två saker ska lösningen klara?']],
    ['Vad ska kunna passera, och vad ska stoppas?','Pröva varje förslag två gånger: först med regn, sedan med fuktig luft inifrån.'],
    'Fliken skyddar mot regnet, och den varma fuktiga luften stiger och går ut under den. När två krav drar åt olika håll kan en smart konstruktion ibland klara båda.'),
  N('Ett företag ska tillverka 500 vattenflaskor. Verktyget som formar flaskorna kostar 20 000 kr. Materialet kostar 15 kr per flaska. Hur många kronor kostar varje flaska att tillverka?', 55,
    [[15,'Det är bara materialet. Vem betalar för verktyget?'],[40,'Det är verktygets del av kostnaden. Vad saknas?'],[27500,'Det är kostnaden för alla flaskor. Vad blir det för en?']],
    ['Vilka två kostnader finns det?','Fördela verktygets pris på alla flaskor. Lägg sedan till materialet.'],
    'Verktyget: 20 000 / 500 = 40 kr per flaska. Med materialet blir det 40 + 15 = 55 kr. Görs fler flaskor blir verktygets del av priset mindre.'),
  O('En grupp testar en prototyp av en vattenkanna. Den droppar. Ordna det som händer.', ['Gruppen byter packningen mot en mjukare','Kannan droppar i det första testet','Gruppen ser att dropparna kommer från packningen vid pipen','Gruppen skriver i protokollet att kannan nu är tät','Gruppen gör om testet på samma sätt'], 'BCAED',
    ['Vad måste gruppen veta innan den byter en del?','Skilj på att upptäcka ett problem, att hitta orsaken och att kontrollera lösningen.'],
    'Först märks problemet, sedan hittar gruppen orsaken. Därefter ändras en enda sak och testet görs om. Först då kan gruppen skriva att kannan är tät.', 'Hur vet gruppen vilken del som ska bytas? Och när kan den skriva att kannan är tät?'),
  V('En pannlampa får ha ett batteri som väger högst 200 gram. Lampan ska lysa i minst 5 timmar. Diagrammet visar fyra batterier. De streckade linjerna är kraven. Vilket batteri klarar båda?', 'Batteri B',
    [['Batteri A','Det väger lite. Hur länge lyser det?'],['Batteri C','Det lyser längst. Vad väger det?'],['Batteri D','Vikten är under gränsen. Ligger punkten över eller under linjen för tid?']],
    ['På vilken sida av varje linje ska punkten ligga?','Högst 200 gram är till vänster om den lodräta linjen. Var finns minst 5 timmar?'],
    'B väger 160 gram och lyser i 7 timmar. A och D slocknar för tidigt, och C väger för mycket. Diagrammet delas av kraven i fyra delar, och bara en del är godkänd.',
    PUNKTER([['A', 80, 3], ['B', 160, 7], ['C', 260, 9], ['D', 190, 4]], 200, 5)),
  N('En grupp värderar ett cykelställ med en matris. Poängen multipliceras med vikten innan man lägger ihop. Vilken summa får cykelstället?', 25,
    [[11,'Du har lagt ihop poängen utan vikter. Vad ska varje poäng multipliceras med?'],[66,'Du har multiplicerat summan av poängen med summan av vikterna. Vad händer om du räknar en rad i taget?'],[17,'Du har lagt ihop alla tal i tabellen. Hur används vikten?']],
    ['Vad betyder det att en egenskap har vikten 3?','Räkna poäng gånger vikt på varje rad. Lägg ihop de tre svaren.'],
    'Säkert: 5 · 3 = 15. Tar lite plats: 2 · 1 = 2. Tål väder: 4 · 2 = 8. Summan är 15 + 2 + 8 = 25.',
    TABELL('Värdering av ett cykelställ', ['Egenskap','Vikt','Poäng'], [['Säkert lås','3','5'],['Tar lite plats','1','2'],['Tål väder','2','4']])),
];
const P3 = [
  V('Två förslag till en brödrost värderas. Med lika vikter är summan 7 för A och 6 för B. Företaget bestämmer att reparerbar ska ha vikten 2 och priset vikten 1. Vad händer?', 'B vinner med 10 mot 9',
    [['A vinner fortfarande, 9 mot 8','Räkna om B. Vad är 4 · 2, och vad ska läggas till?'],['B vinner med 8 mot 4','Du har bara räknat raden för reparerbar. Vad har hänt med priset?'],['Det blir lika mellan A och B','Räkna varje rad för sig: poäng gånger vikt. Vad blir de två summorna?']],
    ['Vilket förslag har mest att vinna på att reparerbar räknas dubbelt?','Räkna om båda summorna med de nya vikterna.'],
    'A: 2 · 2 + 5 = 9. B: 4 · 2 + 2 = 10. Poängen är desamma, men vinnaren byts. Därför bör vikterna bestämmas innan man vet vem som leder.',
    TABELL('Poäng utan vikter', ['Egenskap','A','B'], [['Går att reparera','2','4'],['Pris','5','2']])),
  V('Läs kravlistan för en vattenflaska. Två av kraven går inte att uppfylla samtidigt. Vilka? En liter vatten väger 1 kg.', 'Krav 1 och krav 3',
    [['Krav 1 och krav 2','Kan en hög och smal flaska rymma 1,5 liter? Vilka krav handlar om vatten och vikt?'],['Krav 2 och krav 4','Går det att öppna en flaska som är 28 cm hög med en hand?'],['Krav 3 och krav 4','Måste ett lock för en hand väga mycket?']],
    ['Vad väger vattnet när flaskan är full?','Jämför den vikten med de andra kraven. Vilket krav blir omöjligt?'],
    'Vattnet i en full flaska väger minst 1,5 kg. Då kan flaskan inte väga högst 1 kg. Beställaren måste välja: mindre vatten eller högre vikt.',
    RADER('Flaskan rymmer minst 1,5 liter.','Flaskan är högst 28 cm hög.','Full med vatten väger flaskan högst 1 kg.','Locket går att öppna med en hand.')),
  V('Ett företag utvecklar ett grepp som ska göra burkar enklare att öppna för alla åldrar. Tio 15-åringar har testat, och alla klarade det. Vad är problemet med testet?', 'Testpersonerna liknar inte alla som ska använda greppet',
    [['Tio personer är alltid för många i ett test','Blir ett resultat osäkrare av fler personer? Vilka är det som har testat?'],['Greppet borde testas utan burkar först','Vad ska greppet användas till? Vilka personer saknas?'],['Resultatet är för bra för att vara sant','Ett bra resultat kan stämma. Men för vilka gäller det?']],
    ['Vilka ska använda produkten?','Jämför gruppen som testade med gruppen som produkten är till för.'],
    'Handstyrkan kan vara olika hos barn, vuxna och äldre. Testet säger något om 15-åringar men inte om alla. Gruppen som testar bör likna dem som ska använda produkten.'),
  N('En hylla ska bära 6 pärmar som väger 2,5 kg var. För att ha marginal ska prototypen testas med dubbla lasten. Med hur många kilogram ska den testas?', 30,
    [[15,'Det är den vanliga lasten. Vad säger kravet på marginal?'],[12,'Du har dubblat antalet pärmar. Vad väger de?'],[17,'Du har lagt till 2. Vad betyder dubbla?']],
    ['Vad väger alla pärmar tillsammans?','Räkna ut den vanliga lasten först. Ta sedan med marginalen.'],
    '6 · 2,5 = 15 kg. Dubbla lasten är 30 kg. Marginalen behövs, för någon kan ställa dit mer än planerat och materialet kan bli svagare med åren.'),
  V('En grupp har två prototyper. Prototyp 1 klarar alla 5 krav men bara 1 av 4 önskemål. Prototyp 2 klarar 4 av 5 krav och alla 4 önskemål. Vilken bör gruppen gå vidare med just nu, och varför?', 'Prototyp 1, för varje krav måste vara uppfyllt',
    [['Prototyp 2, för den klarar åtta saker sammanlagt','Räknas ett krav och ett önskemål lika mycket?'],['Prototyp 2, för önskemålen är det som kunden ser','Vad händer med en produkt som inte klarar ett krav?'],['Prototyp 1, för önskemål ska man aldrig bry sig om','Rätt prototyp, men stämmer skälet? När kan önskemål avgöra?']],
    ['Vad skiljer ett krav från ett önskemål?','Kontrollera kraven först. Använd önskemålen bara om båda klarar dem.'],
    'Ett krav som inte uppfylls går inte att väga upp med önskemål. Prototyp 2 kan bli bäst senare, men först måste det sista kravet klaras.'),
  V('En grupp har byggt tre versioner av en krok. Kraven är: vikt högst 450 gram och hålla för minst 50 kg. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Jämför 480 gram med kravet. Stämmer meningen?'],['Mening 2','Kontrollera båda kraven för version 2. Stämmer meningen?'],['Mening 4','Pröva version 3 mot båda kraven. Stämmer meningen?']],
    ['Vad säger tabellen om varje version?','Kontrollera ett tal i taget. Tänk på vad ordet båda betyder i meningarna.'],
    'Version 3 håller för mest, men version 2 väger minst. Den bästa versionen behöver inte vara bäst på varje rad. Den behöver klara alla krav.',
    { figure: TABELL('Tre versioner av en krok', ['Version','Vikt','Håller för'], [['1','480 g','55 kg'],['2','410 g','35 kg'],['3','430 g','60 kg']]).figure + RADER('Version 1 väger för mycket.','Version 2 klarar vikten men håller för lite.','Version 3 väger minst och håller för mest.','Bara version 3 klarar båda kraven.').figure }),
  V('Tabellen visar två arbetslampor. Utsläppen gäller tillverkningen. Vilken slutsats är rimligast?', 'Lampa Y ger mindre utsläpp per år den används',
    [['Lampa X är bäst för klimatet, för den ger minst utsläpp','Hur många X behövs under de 12 år som Y håller?'],['Lamporna är lika bra, för Y ger mer men håller längre','Räkna utsläpp delat med antal år för båda. Blir det lika?'],['Lampa Y ger mer utsläpp per år, för den väger mer','Vikten står inte i tabellen. Vad blir 24 delat med 12?']],
    ['Vad ska man jämföra när två saker håller olika länge?','Dela utsläppen med antalet år för varje lampa.'],
    'X: 9 / 3 = 3 kg per år. Y: 24 / 12 = 2 kg per år. Den som behöver en lampa länge släpper ut mindre med Y. Men köper man Y och slänger den efter ett år gäller inte räkningen.',
    TABELL('Två arbetslampor (skrivet för övningen)', ['Lampa','Utsläpp','Håller'], [['X','9 kg','3 år'],['Y','24 kg','12 år']])),
  N('En knapp kan göras på två sätt. Med 3D-skrivare kostar varje knapp 45 kr. Med gjutform kostar formen 12 000 kr och sedan varje knapp 5 kr. Vid hur många knappar kostar sätten lika mycket?', 300,
    [[240,'Du har delat formens pris med 50. Vad skiljer priset per knapp mellan sätten?'],[2400,'Du har delat med 5. Hur mycket sparar man på varje gjuten knapp?'],[267,'Du har delat med 45. Kostar en gjuten knapp ingenting?']],
    ['Hur mycket billigare är varje gjuten knapp?','Fråga hur många gånger den besparingen behövs för att betala formen.'],
    'Varje gjuten knapp är 45 − 5 = 40 kr billigare. 12 000 / 40 = 300. För färre knappar är 3D-skrivaren billigast, för fler är gjutformen det.'),
  V('Ett företag vill att hörlurar ska hålla längre. Batteriet, som är limmat, ska gå att byta. Då behövs en lucka med skruvar. Vilken beskrivning visar både vinsten och priset för ändringen?', 'De kan användas i fler år men blir lite tjockare',
    [['De kan användas i fler år och får bättre ljud','Vad har luckan med ljudet att göra? Vad blir sämre av luckan?'],['De blir tjockare och går sönder snabbare','Var hittar du vinsten? Varför ville företaget ändra?'],['De blir billigare att göra och får färre delar','Behövs det fler eller färre delar med lucka och skruvar?']],
    ['Vad vill företaget uppnå, och vad tar plats?','Ett bra svar har en fördel och en nackdel som båda följer av luckan.'],
    'Ett batteri som går att byta gör att hörlurarna inte måste slängas när batteriet blir dåligt. Luckan och skruvarna tar plats. När man värderar en lösning nämner man båda.'),
];

/* ---------- Del 2: Planera en busslinje ---------- */
const REGEL = 'En ruta är 1 km. Bussen kör 1 km på 3 minuter.';
const B1 = [
  V('En kommun funderar på en cykelväg. Under två veckor räknar personal hur många som cyklar genom en korsning varje morgon. Vilken fas är det?', 'Undersökning',
    [['Konstruktion','I konstruktionen bestäms hur vägen ska byggas. Vad gör personalen i korsningen?'],['Behov','Behovet är själva problemet. Vad tar man reda på genom att räkna?'],['Förslag','Har någon ritat en lösning än?']],
    ['Bygger de något, ritar de något eller tar de reda på något?','Tänk på vad kommunen har efter två veckor som den inte hade förut.'],
    'Att räkna, mäta och fråga hör till undersökningen. Siffrorna används sedan när kommunen jämför olika förslag.'),
  N('Kartan visar en busslinje från Almby till Torget. En ruta är 1 km. Hur många kilometer kör bussen från början till slut?', 10,
    [[6,'Så långt vore det den kortaste vägen. Hur kör bussen på kartan?'],[8,'Du har missat den sista biten. Var slutar linjen?'],[11,'Räkna rutornas sidor och inte hörnen. Hur många blir det?']],
    ['Var börjar och var slutar linjen?','Räkna en rak bit i taget och lägg ihop dem.'],
    'Uppåt 3 km, åt höger 5 km och nedåt 2 km. 3 + 5 + 2 = 10 km. Den kortaste vägen är 6 km, men då missar bussen husen längst upp.',
    KARTA(7, 3, 'Karta med rutnät. En ruta är 1 km. Busslinjen börjar i Almby, går 3 rutor uppåt, 5 rutor åt höger och 2 rutor nedåt till Torget.', [[0, 3, 'Almby', 22], [5, 2, 'Torget', 22]], [[0, 3], [0, 0], [5, 0], [5, 2]])),
  N('En busslinje är 7 km lång. Bussen kör 1 km på 2 minuter. Den stannar 1 minut vid var och en av de 4 hållplatserna på vägen. Hur många minuter tar resan?', 18,
    [[14,'Du har räknat körtiden. Vad gör bussen vid hållplatserna?'],[11,'Du har lagt ihop 7 och 4. Hur lång tid tar en kilometer?'],[13,'Du har lagt ihop alla tal. Vad ska multipliceras?']],
    ['Vilka två delar består restiden av?','Räkna körtiden först. Lägg sedan till tiden vid hållplatserna.'],
    'Körtid: 7 · 2 = 14 minuter. Hållplatser: 4 · 1 = 4 minuter. 14 + 4 = 18 minuter.'),
  V('En undersökning visar att 60 personer på ett lager slutar 23.30. Den sista bussen därifrån går 22.10. Vilken ändring löser behovet?', 'En sen tur efter 23.30',
    [['Fler turer mellan 16 och 18','När slutar personerna som behöver bussen?'],['En större buss klockan 22.10','Var är personerna klockan 22.10?'],['En ny hållplats närmare lagret','Hjälper det om ingen buss går när de slutar?']],
    ['Är problemet platsen, tiden eller bussens storlek?','Jämför när bussen går med när arbetet slutar.'],
    'Behovet handlar om tiden på dygnet. En buss som går vid fel tid hjälper inte, även om den är stor och stannar nära.'),
  O('En kommun bygger en cykelväg till badhuset. Ordna det som händer.', ['Kommunen jämför tre olika sträckor på kartan','Invånare berättar att vägen till badhuset känns otrygg','Cykelvägen byggs på den valda sträckan','Kommunen tar reda på hur många som cyklar till badhuset och varifrån','Den nya vägen används ett halvår och cyklisterna får svara på frågor'], 'BDACE',
    ['Hur får kommunen veta att något behöver göras?','Fråga vad som måste vara klart innan man kan jämföra sträckor, och innan någon kan använda vägen.'],
    'Först märks behovet, sedan samlar kommunen fakta och jämför. Därefter bygger den, och till sist får cyklisterna pröva. Samma faser används för vägar, skolor och bussar.', 'Kan man jämföra sträckor utan att veta varifrån folk cyklar? Vad måste finnas innan någon kan svara på frågor om vägen?'),
  T('En ny busslinje körs på försök i två månader. Resenärerna får säga vad de tycker, och kommunen kan ändra linjen. Vad heter den fasen?', 'utprövning', ['utprövningen','prövning','provning','test','testning','testfas','testfasen','utprövningsfasen'],
    [['undersökning','Undersökningen görs innan linjen finns. Vad heter fasen när lösningen används på försök?'],['konstruktion','I konstruktionen görs lösningen färdig att använda. Vad kommer efter den?'],['förslag','Ett förslag finns på kartan. Vad heter det när bussen verkligen kör?']],
    ['Finns lösningen bara på papper, eller används den?','Det är den sista fasen. Ordet är släkt med verbet pröva.'],
    'Fasen heter utprövning. Man testar lösningen i verkligheten, eftersom allt inte går att räkna ut på förhand.', 'Tänk på vad kommunen gör med linjen under de två månaderna. Vilken av faserna i förklaringen är det?'),
  V('En hållplats ligger ovanför en trappa med fem steg. Den som har barnvagn, rullstol eller tung väska kommer inte upp. Vilken ändring hjälper flest?', 'En ramp bredvid trappan',
    [['En bänk och ett tak vid hållplatsen','Det är skönt att vänta där. Men hur kommer man upp?'],['Ett högre räcke längs trappan','Går det att rulla en vagn upp med hjälp av ett räcke?'],['Ett skärmtak över trappstegen','Stegen blir torra. Försvinner de för den som har hjul?']],
    ['Vad är det som hindrar resenärerna?','Pröva varje förslag i tanken med något som rullar.'],
    'En ramp fungerar för hjul, för tunga väskor och för den som går. En lösning som passar många behov från början är ofta bättre än att ändra i efterhand.'),
  V('Skolan börjar 8.20. Det tar 5 minuter att gå från hållplatsen till klassrummet. Vilken är den senaste bussen Ming kan ta?', 'Bussen 7.50',
    [['Bussen 7.35','Den hinner. Men finns det en senare som också hinner?'],['Bussen 8.05','När är den framme? Hur mycket klockan när Ming är i klassrummet?']],
    ['När måste Ming senast stiga av bussen?','Räkna baklänges från 8.20. Jämför sedan med tiderna i kolumnen Framme.'],
    'Ming måste vara framme vid hållplatsen senast 8.15. Bussen 7.50 är framme 8.13. Bussen 8.05 kommer för sent. Tidtabellen måste alltså passa skolans tider.',
    TABELL('Tidtabell', ['Avgår','Framme'], [['7.35','7.58'],['7.50','8.13'],['8.05','8.28']])),
  V('En kommun ska göra om en skolgård. Innan någon ritar får eleverna visa var de brukar vara på rasterna. Varför görs det först?', 'Då kan ritningen utgå från hur gården används',
    [['Då behöver kommunen inte göra någon ritning','Kan man bygga en skolgård utan ritning? Vad ska elevernas svar användas till?'],['Då är det bestämt hur gården kommer att se ut','Har någon ritat något än? Vad har kommunen fått veta?']],
    ['Vad vet eleverna som den som ritar inte vet?','Tänk på vad som händer om man ritar först och frågar sedan.'],
    'Undersökningen visar vad som fungerar och vad som saknas. Annars riskerar kommunen att bygga något på en plats där ingen vill vara.'),
];
const B2 = [
  N(`Kartan visar en ny busslinje från Lunda till Centrum. ${REGEL} Den står 2 minuter vid Skolan och 2 minuter vid Badet. Hur många minuter tar resan från Lunda tills bussen kommer fram till Centrum?`, 31,
    [[27,'Du har räknat körtiden. Vad händer vid Skolan och Badet?'],[13,'Du har räknat 1 minut per kilometer. Hur lång tid tar en ruta?'],[29,'Hur många gånger stannar bussen på vägen?'],[22,'Du har räknat 2 minuter per kilometer. Vad står det i frågan?']],
    ['Hur många kilometer kör bussen?','Räkna rutorna längs linjen och gör om dem till minuter. Ta sedan med stoppen.'],
    '2 + 3 + 4 = 9 km. 9 · 3 = 27 minuter. Två stopp på 2 minuter är 4 minuter. 27 + 4 = 31 minuter.',
    KARTA(7, 3, 'Karta med rutnät. En ruta är 1 km. Linjen börjar i Lunda, går 2 rutor åt höger till Skolan, 3 rutor nedåt till Badet och 4 rutor åt höger till Centrum.', [[0, 0, 'Lunda'], [2, 0, 'Skolan'], [2, 3, 'Badet', 22], [6, 3, 'Centrum', 22]], [[0, 0], [2, 0], [2, 3], [6, 3]])),
  V('En kommun jämför tre linjer. Restiden till sista hållplatsen får vara högst 30 minuter. Bussen kör 1 km på 3 minuter och står 2 minuter vid varje hållplats, även den sista. Vilken linje får flest resor och klarar kravet?', 'Linje 1',
    [['Linje 2','Den får flest resor. Räkna 9 · 3 och lägg till tre stopp. Vad blir det?'],['Linje 3','Den klarar tiden. Finns det en annan linje som gör det och får fler resor?']],
    ['Vilket krav måste vara uppfyllt innan du jämför antalet resor?','Räkna restiden för varje linje: kilometer gånger 3 plus antalet stopp gånger 2.'],
    'Linje 1: 6 · 3 + 2 · 2 = 22 minuter. Linje 2: 9 · 3 + 3 · 2 = 33 minuter, för lång. Linje 3: 9 · 3 + 1 · 2 = 29 minuter. Av linje 1 och 3 får linje 1 flest resor.',
    TABELL('Tre linjer (skrivet för övningen)', ['Linje','Längd','Stopp','Resor per dag'], [['1','6 km','2','210'],['2','9 km','3','360'],['3','9 km','1','150']])),
  V('En kommun vill veta varför så få åker buss. Personal delar ut en enkät på bussarna under en vecka. Vad är problemet med undersökningen?', 'De som inte åker buss får inga frågor',
    [['Resenärerna vet inte varför de åker buss','De kan svara för sig själva. Vilka är det kommunen egentligen vill veta något om?'],['En enkät ger bara siffror och inga svar','Man kan ställa öppna frågor i en enkät. Vem är det som får den?'],['Bussarna är för fulla för att dela ut papper','Enligt frågan åker få personer. Vilka träffar personalen aldrig?']],
    ['Vilka människor vill kommunen förstå?','Jämför dem som finns på bussen med dem som frågan handlar om.'],
    'Svaren kommer bara från dem som redan åker. Kommunen måste fråga även dem som tar bilen, cyklar eller stannar hemma.'),
  V('Ett nytt bibliotek har varit öppet i en månad. Då visar det sig att många som arbetar dagtid inte hinner dit. Ingen har frågat dem. I vilken av de tidigare faserna saknades något?', 'Undersökningen',
    [['Konstruktionen','Är det något fel på huset? Vad är det kommunen inte visste?'],['Utprövningen','Det var där problemet upptäcktes. Var kunde det ha upptäckts tidigare?']],
    ['När borde kommunen ha frågat människor om deras tider?','Skilj på var felet märktes och var det uppstod.'],
    'I undersökningen tar man reda på vilka som behöver biblioteket och när. Utprövningen visade luckan. Nu kan kommunen fråga fler och ändra öppettiderna. Så hänger faserna ihop.'),
  T('En buss går var tionde minut på dagen och var trettionde på kvällen. Det finns ett ord för hur ofta bussen går. Vilket?', 'turtäthet', ['turtätheten','avgångsfrekvens','turfrekvens','frekvens','trafiktäthet'],
    [['restid','Restiden är hur lång tid resan tar. Vad heter det när man talar om hur ofta?'],['tidtabell','I tidtabellen kan man läsa alla tider. Vad kallas själva egenskapen att bussen går ofta?'],['hastighet','Hastigheten är hur fort bussen kör. Vad heter det när man talar om hur ofta?']],
    ['Handlar ordet om hur fort bussen kör eller om hur tätt bussarna kommer?','En avgång kallas också en tur. Vilket ord i ordförklaringarna börjar så?'],
    'Ordet är turtäthet. Hög turtäthet betyder kort väntan, men det kräver fler bussar och förare.', 'Leta i ordförklaringarna efter ordet om hur ofta bussen går. Vad kallas en enda avgång?'),
  N('En buss behöver 60 minuter för att köra linjen fram och tillbaka och vara redo igen. En buss ska gå från starten var 12:e minut. Hur många bussar behövs på linjen?', 5,
    [[12,'Det är tiden mellan bussarna. Hur många hinner starta innan den första är tillbaka?'],[48,'Du har dragit bort 12 från 60. Vad händer under de 60 minuterna?'],[6,'Du har räknat med både början och slutet av timmen. Vad kan den första bussen göra efter 60 minuter?']],
    ['När kan den första bussen starta igen?','Skriv upp starttiderna 0, 12, 24 och så vidare. Sluta när den första bussen är tillbaka.'],
    '60 / 12 = 5 bussar. De startar vid 0, 12, 24, 36 och 48 minuter. Vid 60 minuter är den första bussen redo igen.'),
  O('En kommun bygger en lekplats. Något behöver göras om på vägen. Ordna det som händer.', ['Några barn provar, och rampen är för brant för rullstolen','Kommunen ritar en ny ramp med mindre lutning','Föräldrar berättar att barn i rullstol inte kommer upp till rutschbanan','Den första rampen byggs','Den nya rampen byggs'], 'CDABE',
    ['Vad måste ha hänt innan någon kan prova en ramp?','Hitta raden där problemet upptäcks. Vad finns redan då, och vad kommer efter?'],
    'Behovet kommer först. Den första rampen byggs och provas. Provet visar ett problem, och kommunen går tillbaka och ritar om innan den bygger igen.', 'Hur kan barnen veta att rampen är för brant? När ritar kommunen om?'),
  V('Diagrammet visar resor med en linje en vardag. Kommunen har råd med tio turer till per dag. Människor ska kunna åka hem även på kvällen. Vilken plan passar bäst?', 'Tätare turer morgon och eftermiddag, och kvällens turer kvar',
    [['Tätare turer morgon och eftermiddag, och inga turer på kvällen','Hur kommer de 30 personerna hem på kvällen?'],['Lika många nya turer i alla fyra perioderna','Var är bussarna mest fulla? Behövs lika mycket hjälp överallt?'],['Alla nya turer mitt på dagen när bussarna har plats','När reser flest?']],
    ['När är behovet av plats störst?','Använd diagrammet för de nya turerna. Kontrollera sedan kravet om kvällen.'],
    'Flest reser 6–9 och 14–18, så där gör nya turer störst nytta. På kvällen är resorna få, men de är viktiga för dem som behöver dem. Siffror och behov måste användas tillsammans.',
    STAPLAR('Resor per tid på dagen', 'resor', 200, 50, [['kl. 6–9',180],['kl. 9–14',60],['kl. 14–18',150],['kl. 18–22',30]])),
  V('En kommun ska bygga ett nytt badhus. Vilken uppgift hör till konstruktionen?', 'Bestämma mått, material och hur vattnet ska renas',
    [['Fråga simklubben vilka tider den behöver','Vad tar man reda på då? Vilken fas handlar om att samla uppgifter?'],['Låta en skola bada där och skriva ner problem','Vad måste finnas innan någon kan bada?'],['Upptäcka att det gamla badhuset är för litet','Är det en lösning eller ett problem?']],
    ['I vilken fas blir ett valt förslag till något som går att bygga?','Sortera uppgifterna i tid. Vilken kommer efter att man har valt förslag men före öppningen?'],
    'I konstruktionen bestäms detaljerna så att lösningen går att bygga. Behovet, undersökningen och utprövningen har andra uppgifter.'),
];
const B3 = [
  N('En buss ska köra från Näs till Torget. På vägen ska den stanna vid Bion och vid Ängen, i vilken ordning som helst. Bussen kör längs rutnätets linjer. En ruta är 1 km. Hur många kilometer är den kortaste linjen?', 13,
    [[17,'Pröva den andra ordningen. Vad händer om bussen tar Bion först?'],[9,'Så långt är det direkt till Torget. Kommer bussen till båda hållplatserna då?'],[14,'Räkna sidorna på rutorna igen. Hur långt är det mellan Bion och Ängen?']],
    ['Vilka två ordningar finns att välja på?','Räkna tre sträckor för varje ordning och lägg ihop dem. Jämför sedan.'],
    'Näs–Bion–Ängen–Torget: 3 + 6 + 4 = 13 km. Näs–Ängen–Bion–Torget: 5 + 6 + 6 = 17 km. Samma hållplatser kan alltså ge olika restid.',
    KARTA(7, 3, 'Karta med rutnät. En ruta är 1 km. Näs ligger i övre vänstra hörnet. Ängen ligger 5 rutor åt höger från Näs på samma rad. Bion ligger 1 ruta åt höger och 2 rutor nedåt från Näs. Torget ligger 6 rutor åt höger och 3 rutor nedåt från Näs.', [[0, 0, 'Näs'], [5, 0, 'Ängen'], [1, 2, 'Bion', 22], [6, 3, 'Torget', 22]], null)),
  V('Två linjer kostar lika mycket, men kommunen har bara råd med en. Vilket argument för linje B stöds av tabellen?', 'Fler av resenärerna saknar ett annat sätt att resa',
    [['Fler personer kommer att resa med den varje dag','Jämför raden för resor. Vilken linje har flest?'],['Bussarna på linje B kör en kortare sträcka','Står det något om sträckan i tabellen?'],['Resenärerna på linje B blir mer nöjda med turen','Var i tabellen finns uppgifter om vad resenärerna tycker?']],
    ['Vad visar varje rad i tabellen?','Pröva argumenten mot tabellen. Stryk dem som saknar siffror eller som talar för linje A.'],
    'Linje A ger flest resor, men de flesta där kan också cykla eller gå. På linje B skulle 150 personer bli utan resa. Vilken som är bäst beror på vilket mål kommunen har.',
    TABELL('Två linjer (skrivet för övningen)', ['','A','B'], [['Resor per dag','400','340'],['Kan resa på annat sätt','360','190'],['Har bara bussen','40','150']])),
  N('En ny hållplats sparar 15 minuters promenad för 12 resenärer. Men de 60 som redan sitter på bussen får 2 minuter längre resa. Hur många minuter sparar alla resenärer tillsammans?', 60,
    [[180,'Det är vinsten för de 12. Vad förlorar de andra?'],[120,'Det är förlusten för de 60. Vad vinner de 12?'],[13,'Du har jämfört 15 och 2. Gäller de lika många personer?'],[300,'Du har lagt ihop vinst och förlust. Åt vilket håll går varje?']],
    ['Vilka vinner tid, och vilka förlorar tid?','Räkna minuter gånger personer för varje grupp. Jämför sedan.'],
    'Vinst: 12 · 15 = 180 minuter. Förlust: 60 · 2 = 120 minuter. 180 − 120 = 60 minuter. Räkningen talar för hållplatsen, men det finns också annat att väga in, till exempel vad den kostar.'),
  V('En kommun provar en ny skolbusslinje i juli. Få åker med. Politikerna vill lägga ner den. Vilken invändning väger tyngst?', 'Provet gjordes när eleverna hade sommarlov',
    [['En ny linje är alltid tom de första åren','Stämmer alltid? Vad var speciellt med just den här månaden?'],['Kommunen borde ha provat med en större buss','Var problemet att bussen var full? Vilka är linjen till för?'],['Provet visar bara vad chaufförerna tycker','Vad har kommunen räknat: åsikter eller resenärer?']],
    ['Vilka är linjen till för, och var är de i juli?','Fråga dig om provet liknar en vanlig vecka när linjen ska användas.'],
    'Ett prov måste göras under samma förhållanden som linjen är tänkt för. Kommunen bör prova en månad när skolan pågår innan den bestämmer sig.'),
  V('Figuren visar två förslag för samma gata. Med förslag 2 blir bussresan 6 minuter kortare. Vilka resenärer förlorar mest på förslag 2?', 'De som inte kan gå så långt',
    [['De som reser hela vägen till slutet','Hur påverkas deras restid av färre stopp?'],['De som väntar vid den sista hållplatsen','Finns den hållplatsen kvar i båda förslagen?']],
    ['Vad blir längre och vad blir kortare med förslag 2?','Jämför avståndet mellan hållplatserna. Vem märker det mest?'],
    'I förslag 2 är det 900 meter mellan hållplatserna i stället för 300. Den som reser långt vinner tid. Den som har ont, bär tungt eller går med rullator får längre väg till bussen.',
    SVG(150, 'Två linjer på samma gata, 1 800 meter långa. Förslag 1 har sju hållplatser med 300 meter mellan. Förslag 2 har tre hållplatser med 900 meter mellan.',
      TXT(10, 22, 'Förslag 1: 300 m mellan stoppen', 'start') + LINJE(20, 44, 280, 44) + [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${r1(20 + i * 260 / 6)}" cy="44" r="7" fill="currentColor"/>`).join('') + TXT(10, 94, 'Förslag 2: 900 m mellan stoppen', 'start') + LINJE(20, 116, 280, 116) + [0, 1, 2].map(i => `<circle cx="${20 + i * 130}" cy="116" r="7" fill="currentColor"/>`).join(''))),
  V('En väg genom en park ska byggas om. Cyklisterna vill köra rakt och snabbt. De som går med små barn vill slippa cyklar nära sig. Vägen är 5 meter bred. Vilket förslag tar hänsyn till båda?', 'Två skilda banor med en smal kant mellan',
    [['En gemensam väg där cyklarna får köra fort','Vems önskan är uppfylld? Vad händer med den andra gruppen?'],['En gångväg där cykling är förbjuden','De gående blir nöjda. Vart ska cyklisterna ta vägen?'],['En lång omröstning där den största gruppen vinner','Hur går det då för den mindre gruppen? Ryms båda på 5 meter?']],
    ['Vad behöver varje grupp egentligen?','Pröva varje förslag två gånger: en gång som cyklist och en gång som gående.'],
    'Skilda banor ger cyklisterna en rak väg och de gående avstånd till cyklarna. Banorna blir smalare än någon grupp helst vill. Så ser många lösningar i samhället ut.'),
  V('Tabellen visar två busslinjer. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 4',
    [['Mening 1','Jämför raden för resor. Stämmer meningen?'],['Mening 2','Dela resorna med turerna för båda linjerna. Stämmer meningen?'],['Mening 3','Jämför 40 turer med 20. Stämmer meningen?']],
    ['Vilka rader behöver du för varje mening?','För två av meningarna måste du dela ett tal med ett annat.'],
    'Linje 1 kör 12 km på 30 minuter, alltså 24 km på en timme. Linje 2 kör 9 km på 27 minuter, alltså 20 km på en timme. En kort resa betyder inte att bussen kör fortare.',
    { figure: TABELL('Två linjer (skrivet för övningen)', ['','Linje 1','Linje 2'], [['Längd','12 km','9 km'],['Restid','30 min','27 min'],['Turer per dag','40','20'],['Resor per dag','800','600']]).figure + RADER('Linje 1 har flest resor per dag.','Linje 2 har fler resenärer per tur.','Linje 1 går dubbelt så ofta som linje 2.','Linje 2 kör med högre medelfart än linje 1.').figure }),
  N('Mellan klockan 7 och 8 vill 240 personer åka från samma hållplats. Varje buss har plats för 40. Bussarna ska gå med lika långt mellanrum. Hur många minuter blir det mellan två bussar om alla ska få plats?', 10,
    [[6,'Det är antalet bussar under timmen. Hur långt blir det då mellan dem?'],[4,'Du har kanske delat 240 med 60. Vad ska platserna i bussen användas till?'],[12,'Räkna antalet bussar igen. Hur många gånger ryms 40 i 240?']],
    ['Hur många bussar behövs under timmen?','Räkna ut antalet bussar. Dela sedan timmens minuter lika mellan dem.'],
    '240 / 40 = 6 bussar. 60 / 6 = 10 minuter mellan bussarna. I verkligheten kommer inte lika många till varje buss, så kommunen behöver lite marginal.'),
  V('Målet med en ny linje är att fler äldre ska kunna åka till centrum på egen hand. Efter ett halvår ska linjen värderas. Vilken mätning passar målet bäst?', 'Antalet resenärer över 65 år före och efter',
    [['Antalet resenärer sammanlagt på linjen','Säger det något om vilka som åker?'],['Hur många minuter bussen är försenad','Förseningar är bra att veta. Men mäter det om målet är nått?'],['Hur många äldre som bor längs linjen','De kan bo där utan att åka. Vad vill kommunen veta?']],
    ['Vilka handlar målet om, och vad ska de göra?','En bra mätning visar om just det som står i målet har ändrats.'],
    'Mätningen måste gälla rätt grupp och jämföra före och efter. Då syns det om linjen gjorde skillnad. En full buss kan annars dölja att målet inte är nått.'),
];
omrade({
  arskurs: 9, amne: 'teknik', omrade: 'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn: 'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak9-utveckla-en-produkt', spar:1, uppgift: P1[0] },
    { del:'teknik-ak9-planera-kollektivtrafik', spar:1, uppgift: B1[0] },
    { del:'teknik-ak9-planera-kollektivtrafik', spar:1, uppgift: B1[2] },
    { del:'teknik-ak9-utveckla-en-produkt', spar:2, uppgift: P2[0] },
    { del:'teknik-ak9-planera-kollektivtrafik', spar:2, uppgift: B2[1] },
    { del:'teknik-ak9-utveckla-en-produkt', spar:2, uppgift: P2[7] },
    { del:'teknik-ak9-utveckla-en-produkt', spar:3, uppgift: P3[4] },
    { del:'teknik-ak9-planera-kollektivtrafik', spar:3, uppgift: B3[0] },
  ],
  delar: {
    'teknik-ak9-utveckla-en-produkt': {
      titel: 'Utveckla en produkt',
      forklaring: [
        'Ett [[teknikutvecklingsarbete]] börjar med ett [[behov]]. Sedan skriver man en [[kravspecifikation]]. Varje [[krav]] måste uppfyllas och ska gå att testa. Ett [[önskemål]] är bra att få med men inte nödvändigt.',
        'Man tar fram flera idéer och väljer en. En [[poängmatris]] hjälper till att jämföra. Egenskaper som är viktigare kan få en högre [[vikt]].',
        'Sedan bygger man en [[prototyp]] och testar den mot kraven. Att [[värdera]] är att säga vad som fungerar, vad som inte gör det och varför. Ofta behövs en [[kompromiss]], när två krav drar åt olika håll.'
      ],
      exempel: { titel: 'Exempel: en väckarklocka som inte behöver höras', steg: ['Behov: den som inte hör en ringsignal behöver vakna på annat sätt.','Krav: klockan skakar kudden i minst 30 sekunder. Batteriet räcker minst 7 nätter.','Önskemål: den är liten nog för en resväska.','Test: batteriet räcker 5 nätter, så ett krav är inte uppfyllt.','Värdering: ett större batteri löser det, men klockan blir större. Kravet går före önskemålet.'] },
      ord: {
        'teknikutvecklingsarbete':'Arbetet från ett behov till en testad och förbättrad lösning.',
        'behov':'Ett problem som någon vill ha löst.',
        'kravspecifikation':'En lista med allt som produkten måste klara.',
        'krav':'Något som produkten måste klara och som går att testa.',
        'önskemål':'Något som vore bra men som inte är nödvändigt.',
        'poängmatris':'En tabell där varje idé får poäng för varje egenskap.',
        'vikt':'I en matris: ett tal som visar hur viktig en egenskap är.',
        'prototyp':'En tidig version som byggs för att testa en idé.',
        'värdera':'Jämföra resultatet med kraven och bedöma hur bra lösningen är.',
        'kompromiss':'En lösning där man ger efter lite på en sak för att få en annan.',
        'testprotokoll':'En tabell där man skriver vad som hände i varje test.'
      },
      antal: 8,
      spar: { 1: P1, 2: P2, 3: P3 },
      skriv: {
        uppgift: 'I en park drar fåglar ut skräp ur papperskorgarna. En ny papperskorg ska stoppa fåglarna, men alla människor ska kunna använda den.\n\nFörklara hur du skulle utveckla papperskorgen. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit 6–8 meningar.','Jag har skrivit två krav som går att testa.','Jag har beskrivit hur ett av kraven testas.','Jag har skrivit om en kompromiss.'],
        exempel: 'Behovet är att skräpet ska stanna i korgen. Ett krav kan vara …',
        modell: {
          1: 'Behovet är att skräpet ska stanna i korgen. Ett krav är att fåglar inte får ut något skräp på en vecka. Ett annat krav är att öppningen sitter högst 100 cm över marken. Då når också den som sitter i rullstol. Jag bygger en prototyp och ställer den i parken. Varje dag räknar jag skräpet runt korgen. En kompromiss är att öppningen blir liten, så stora kartonger får inte plats.',
          2: 'Behovet är en ren park, och korgen ska fungera för både barn och vuxna. Mitt första krav är att inget skräp ligger runt korgen efter sju dagar. Mitt andra krav är att luckan går att öppna med en hand och liten kraft. Det andra kravet testar jag med tio personer i olika åldrar, och minst nio ska klara det. En tung lucka stoppar fåglarna bäst, men då orkar inte alla öppna den. Därför väljer jag en tunn lucka med en fjäder som stänger den. Efter testet jämför jag resultatet med båda kraven och ändrar det som inte räckte.',
          3: 'Jag börjar med att ta reda på när fåglarna kommer och hur de når skräpet. Kraven måste gå att mäta: högst två skräpbitar på marken efter en vecka, och en öppning som sitter 80–100 cm upp. Jag jämför tre idéer i en poängmatris, där skydd mot fåglar och tillgänglighet får högst vikt. Priset får lägre vikt men ska ändå vara med. Prototypen testas bredvid en gammal korg i samma park, så att båda får lika många besökare. Den viktiga kompromissen är luckan: en tung lucka skyddar bäst men är besvärlig att använda. Klarar prototypen fåglarna men inte tillgängligheten är den inte färdig. Då ändrar jag luckan och gör om båda testerna, eftersom en ändring kan förstöra något som fungerade.'
        }
      }
    },
    'teknik-ak9-planera-kollektivtrafik': {
      titel: 'Planera en busslinje',
      forklaring: [
        'När samhället bygger något nytt går arbetet genom fem [[faser|fas]]: [[behov]], [[undersökning]], [[förslag]], [[konstruktion]] och [[utprövning]]. Det gäller busslinjer, cykelvägar, bibliotek och skolgårdar.',
        'I [[kollektivtrafik]] räknar man på [[restid]]. Den består av körtiden och tiden vid varje [[hållplats]]. Fler hållplatser når fler människor men gör resan längre.',
        'Faserna samverkar. Det man lär sig i en fas används i nästa. Utprövningen kan visa att man måste gå tillbaka. Siffror räcker inte ensamma. Man måste också fråga vem som behöver resan.'
      ],
      exempel: { titel: 'Exempel: en gångbro över en å', steg: ['Behov: skolan ligger 200 meter bort, men omvägen över den gamla bron är 2 km.','Undersökning: kommunen räknar hur många som går omvägen.','Förslag: en rak bro, en bro med sväng eller en liten färja jämförs.','Konstruktion: ingenjörer bestämmer mått och material, och bron byggs.','Utprövning: brons yta blir hal när det regnar. Ingenjörerna går tillbaka till konstruktionen och byter yta.'] },
      ord: {
        'fas':'Ett steg i ett längre arbete.',
        'behov':'Något som människor behöver men saknar.',
        'undersökning':'Man tar reda på fakta, till exempel genom att räkna, mäta eller fråga.',
        'förslag':'En tänkt lösning. Ofta jämför man flera.',
        'konstruktion':'Man bestämmer detaljerna och bygger den valda lösningen.',
        'utprövning':'Lösningen testas i verkligheten.',
        'kollektivtrafik':'Bussar, tåg och andra fordon som många resenärer delar.',
        'restid':'Hur lång tid en resa tar från början till slut.',
        'hållplats':'Platsen där bussen stannar.',
        'turtäthet':'Hur ofta en buss eller ett tåg går.',
        'medelfart':'Sträckan delad med hela restiden.'
      },
      antal: 8,
      spar: { 1: B1, 2: B2, 3: B3 },
      skriv: {
        uppgift: 'En kommun vill bygga en badplats med brygga vid en sjö. Badplatsen ska fungera för människor med olika behov.\n\nFörklara hur minst tre av faserna behövs och hur de hänger ihop. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit 6–8 meningar.','Jag har skrivit om minst tre faser.','Jag har visat hur en fas påverkar en annan.','Jag har tänkt på minst två grupper med olika behov.'],
        exempel: 'I undersökningen tar kommunen reda på vilka som vill bada där. Det påverkar …',
        modell: {
          1: 'Behovet är en badplats som många kan använda. I undersökningen frågar kommunen människor i olika åldrar. En familj med små barn vill ha grunt vatten. En person med rullstol behöver en ramp ner i vattnet. I förslaget ritar kommunen därför både en strand och en ramp. Till sist provar badgästerna platsen. Om de saknar skugga får kommunen gå tillbaka och göra ett nytt förslag.',
          2: 'Kommunen börjar med en undersökning, för annars vet ingen vad badplatsen ska klara. Den mäter hur djupt vattnet är och frågar både simmare och familjer med små barn. Svaren styr förslagen. Simmarna vill ha en lång brygga, men barnen behöver en strand där det är grunt. Kommunen jämför därför två platser vid sjön. I konstruktionen bestäms hur lång bryggan ska vara och vilket material den ska ha. Efter den första sommaren visar utprövningen vad som behöver ändras.',
          3: 'Faserna är ordnade i en rad, men i verkligheten går arbetet ofta fram och tillbaka. Undersökningen måste nå även dem som inte badar i dag, kanske för att vägen ner är brant. Deras svar kan ge förslag som ingen annan hade tänkt på, som en ramp med räcke. Om simmare och småbarnsfamiljer vill ha olika saker får förslagen visa hur platsen kan delas. När ingenjörerna räknar på bryggan kan de upptäcka att isen trycker hårt på vintern. Då måste förslaget ändras innan något byggs. Utprövningen under sommaren är inte slutet, utan ger ny kunskap till nästa ändring. Därför bör kommunen spara lite pengar till den.'
        }
      }
    }
  }
});
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Område: Teknik, människa, samhälle och miljö (teknik åk 9) */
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

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const LINJE = (x1, y1, x2, y2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" ${mer}/>`;
const r1 = n => Math.round(n * 10) / 10;
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, bx = x2 - u * 9, by = y2 - v * 9;
  return LINJE(r1(x1), r1(y1), r1(bx), r1(by)) + `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx - v * 5)},${r1(by + u * 5)} ${r1(bx + v * 5)},${r1(by - u * 5)}" fill="currentColor"/>`; };
/* Rutor under varandra med pilar mellan. En ruta med ? är streckad. runt: pil från sista rutan tillbaka till första. */
const KEDJA = (text, rutor, runt) => { const H = 34, D = 56; return SVG(rutor.length * D - 14, text, rutor.map((t, i) => { const y = 4 + i * D;
  return `<rect x="50" y="${y}" width="200" height="${H}" rx="6" fill="none" stroke="currentColor" stroke-width="2" ${t === '?' ? 'stroke-dasharray="6 5"' : ''}/>` + TXT(150, y + 22, t) + (i ? PIL(150, y - D + H, 150, y - 1) : ''); }).join('')
  + (runt ? LINJE(250, 4 + (rutor.length - 1) * D + 17, 280, 4 + (rutor.length - 1) * D + 17) + LINJE(280, 4 + (rutor.length - 1) * D + 17, 280, 21) + PIL(280, 21, 251, 21) : '')); };
/* Frön efter längd och bredd i mm. Sort A: fyllda cirklar, sort B: tomma fyrkanter. nytt: [längd, bredd] */
const FRON = (nytt) => { const A = [[3, 3], [4, 4], [4, 2.5], [5, 3.5], [3.5, 5]], B = [[9, 6], [10, 7.5], [11, 6], [10.5, 5], [12, 7]], X = v => r1(40 + v / 14 * 240), Y = v => r1(180 - v / 10 * 150);
  let s = LINJE(40, 180, 284, 180) + LINJE(40, 24, 40, 180); for (const v of [0, 2, 4, 6, 8, 10, 12, 14]) s += TXT(X(v), 198, v); for (const v of [2, 4, 6, 8, 10]) s += TXT(32, Y(v) + 5, v, 'end');
  s += A.map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="currentColor"/>`).join('') + B.map(([a, b]) => `<rect x="${r1(X(a) - 6)}" y="${r1(Y(b) - 6)}" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/>`).join('');
  s += `<text x="${X(nytt[0])}" y="${r1(Y(nytt[1]) + 7)}" text-anchor="middle" style="font-size:22px;font-weight:700">?</text>`;
  const L = l => l.map(([a, b]) => `${fmt(a)} och ${fmt(b)}`).join('; ');
  return SVG(238, `Diagram över frön med längd och bredd i millimeter. Sort A, fyllda cirklar: ${L(A)}. Sort B, tomma fyrkanter: ${L(B)}. Det nya fröet, ett frågetecken: ${L([nytt])}.`, s + TXT(4, 14, 'Bredd (mm)', 'start') + TXT(284, 216, 'Längd (mm)', 'end') + `<circle cx="14" cy="229" r="6" fill="currentColor"/>` + TXT(26, 234, 'sort A', 'start') + `<rect x="88" y="223" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(106, 234, 'sort B', 'start') + TXT(170, 234, '? nytt frö', 'start')); };

/* ---------- Del 1: AI, data och övervakning ---------- */
const A1 = [
  V('En app ska känna igen fåglar på deras sång. Vilken träningsdata behöver AI:n i appen?', 'Många inspelningar med rätt fågelnamn till',
    [['En lista med namnen på alla fåglar i landet','Hur ska AI:n veta hur fåglarna låter om den bara får namn?'],['En enda tydlig inspelning av varje fågel','Låter en koltrast exakt likadant varje gång?'],['Många bilder på fåglar i olika färger','Vad ska appen lyssna eller titta på?']],
    ['Vad ska AI:n kunna känna igen: en bild, ett ljud eller ett ord?','Träningsdata är många exempel. Tänk på vad som måste finnas till varje exempel.'],
    'AI:n letar efter mönster i ljuden och kopplar dem till namnen. Därför behövs många inspelningar, och någon måste ha skrivit rätt namn till varje.'),
  V('En robot ska sortera skräp. Diagrammet visar hur många bilder AI:n har tränats på. Vilket skräp kommer roboten troligast att ta fel på?', 'Glas',
    [['Burkar','Burkarna har den längsta stapeln. Hur påverkar många exempel resultatet?'],['Kartong','Hur många bilder av kartong finns det jämfört med de andra?'],['Plast','Vilken stapel är allra kortast?']],
    ['Hur lär sig AI: av många eller få exempel?','Leta efter det skräp som AI:n har sett minst av.'],
    'AI:n har bara sett 100 bilder av glas. Med få exempel är det större risk att den missar mönstret. Fler bilder av glas i olika former hjälper.',
    STAPLAR('Bilder i träningen', 'antal bilder', 1000, 250, [['burkar',1000],['plast',750],['kartong',750],['glas',100]])),
  V('En AI får se en bild av ett träd. Den svarar: ”Ek 71 %, alm 29 %.” Vad betyder svaret?', 'Ek är mest troligt, men det kan vara en alm',
    [['Trädet är till 71 % ek och till 29 % alm','Kan ett träd vara två arter samtidigt? Vad är det AI:n anger i procent?'],['Trädet är säkert en ek, för 71 är mer än 50','Vad säger de 29 procenten om hur säkert svaret är?'],['AI:n har fel, för den borde ge ett enda svar','Procenten visar hur säker gissningen är. Varför kan det vara bra att veta?']],
    ['Vet AI:n, eller gissar den?','Procenten hör till gissningen och inte till trädet.'],
    'AI:n räknar ut vad bilden mest liknar i det den har tränats på. Den gissar, och ibland är gissningen fel. En människa kan kontrollera, till exempel genom att titta på bladen.'),
  T('En dator följer bestämda steg i en viss ordning för att lösa en uppgift. Vad kallas en sådan beskrivning av stegen?', 'algoritm', ['algoritmen','en algoritm','algoritmer'],
    [['program','Ett program är skrivet i kod och kan innehålla många sådana. Vad kallas själva stegen?'],['kod','Koden är hur stegen är skrivna. Vad heter beskrivningen av stegen?'],['data','Data är uppgifterna som datorn räknar på. Vad heter stegen den följer?']],
    ['Handlar frågan om uppgifterna i datorn eller om hur den arbetar?','Ordet finns i förklaringen. Det börjar på samma bokstav som AI.'],
    'Det kallas algoritm. Även ett recept är steg i en viss ordning, men en dators algoritm måste vara helt exakt.', 'Leta i ordförklaringarna. Vilket ord betyder bestämda steg i en viss ordning?'),
  V('En ny ritapp behöver ett ja, ett samtycke, för att få använda personuppgifter. Vera är 11 år och bor i Sverige. Vad gäller enligt lagen?', 'En vårdnadshavare ska godkänna',
    [['Vera får själv säga ja','I Sverige finns en åldersgräns för att själv säga ja på nätet. Är Vera över eller under 13 år?'],['Läraren ska godkänna åt alla i klassen','Appen är inte skolans. Vem har ansvar för Vera hemma?'],['Ingen behöver säga ja om appen är gratis','Ändrar priset vad appen gör med uppgifterna?']],
    ['Vilken ålder har betydelse i den här frågan?','I Sverige är gränsen för eget samtycke till sådana tjänster 13 år.'],
    'Den som har fyllt 13 år kan själv ge samtycke till sådana tjänster i Sverige. För yngre barn krävs en vårdnadshavares ja. Appar kan också ha egna åldersgränser.'),
  V('En kaka är en liten fil som en webbplats sparar i webbläsaren. Vilken kaka behövs för att webbutiken ska fungera?', 'Den som minns vad som ligger i varukorgen',
    [['Den som visar vilka andra sidor man besöker','Vem har nytta av att veta det? Fungerar köpet utan den?'],['Den som väljer reklam efter vad man har läst','Går det att handla om reklamen är en annan?']],
    ['Vad skulle sluta fungera om kakan togs bort?','Pröva varje kaka: är den till för köpet eller för att följa den som handlar?'],
    'Utan den kakan blir varukorgen tom på nästa sida. En sådan nödvändig kaka får sparas utan fråga. För kakor som följer besökaren ska webbplatsen be om lov.'),
  V('En simhall har en kamera vid entrén. Vad ska besökarna få veta?', 'Att det filmas, varför och vem som ansvarar',
    [['Exakt vilka personer som filmades i går','Vad händer med de andra besökarnas integritet då?'],['Ingenting, för en kamera syns ju ändå','Kan man se på en kamera varför den finns eller vem som har filmen?'],['Bara att det finns en kamera någonstans','Räcker det för den som vill ställa en fråga om filmen?']],
    ['Vad behöver man veta för att kunna fråga om filmen?','Tänk på en skylt vid dörren. Vilka uppgifter hjälper besökaren utan att avslöja andra?'],
    'Den som filmar ska informera, till exempel med en skylt. Där bör det stå vem som ansvarar och vad filmen används till. Källa: Integritetsskyddsmyndigheten, IMY.'),
  O('En skola tränar en AI att känna igen löv. Ordna arbetet.', ['Programmet letar efter mönster i bilderna','Någon skriver rätt trädslag till varje bild','Klassen fotograferar många löv','AI:n får gissa på nya bilder som inte var med i träningen'], 'CBAD',
    ['Vad måste finnas innan någon kan skriva namn på bilderna?','AI:n behöver både bild och namn för att hitta mönster. När kan den testas?'],
    'Först samlas bilder, sedan får de rätt namn. Programmet söker mönster, och till sist testas det med nya bilder. Gamla bilder visar inte om AI:n klarar något nytt.', 'Vad behöver programmet ha för att kunna lära sig? När kan man se om det har lyckats?'),
  V('En kommun vill veta hur många som går över torget varje dag. Vilket sätt ger minst intrång i integriteten?', 'En sensor som bara räknar passager',
    [['En kamera som sparar film i en månad','Behövs filmen för att räkna? Vad mer visar den?'],['En kamera som känner igen ansikten','Behöver kommunen veta vilka personerna är?'],['Mobilernas plats, sparad med telefonnummer','Vad kan man få reda på om en person med de uppgifterna?']],
    ['Vad är det enda kommunen behöver veta?','Jämför vad varje sätt samlar in. Vilket samlar inget som går att koppla till en person?'],
    'Kommunen behöver ett antal, inte namn eller ansikten. En regel i GDPR är att inte samla in fler personuppgifter än vad som behövs.'),
];
const A2 = [
  V('En AI skriver ner det människor säger. Den har tränats på inspelningar från tysta rum. Diagrammet visar hur många ord av 100 som blir rätt. Hur kan AI:n bäst bli bättre där den är sämst?', 'Träna den på tal från matsalar och andra platser med mycket ljud',
    [['Träna den på ännu fler inspelningar från tysta rum','Var fungerar den redan bra? Vad har den inte fått höra?'],['Be människor att bara använda den hemma i tystnad','Då slipper man problemet. Men blir AI:n bättre?'],['Låta den gissa två gånger på varje ord i matsalen','Får den något nytt att lära sig av det?']],
    ['Vad skiljer inspelningarna i träningen från matsalen?','Hitta den kortaste stapeln. Vilka exempel saknas?'],
    'Träningsdatan var snedvriden: en sorts miljö saknades. Då blir resultatet sämre just där. Fler exempel av samma slag löser inte det.',
    STAPLAR('Rätt ord av 100', 'rätt ord', 100, 25, [['tyst rum',95],['buss',75],['matsal',50]])),
  N('En AI testas på 250 nya bilder. Den svarar fel på 20 av dem. Hur många procent av svaren är rätt?', 92,
    [[8,'Det är andelen fel. Vad frågar uppgiften efter?'],[230,'Det är antalet rätta svar. Hur stor del av alla 250 är det?'],[80,'Du har dragit 20 från 100. Hur många bilder testades?']],
    ['Hur många svar var rätt?','Dela antalet rätta svar med antalet bilder. Gör om till procent.'],
    '250 − 20 = 230 rätta svar. 230 / 250 = 0,92 = 92 %. En procentsats säger inte vilka bilder som blev fel. Det behöver man också titta på.'),
  V('En AI skulle lära sig skilja cyklar från mopeder. Alla mopeder var fotograferade på asfalt och alla cyklar på gräs. Nu kallar AI:n en cykel på asfalt för moped. Vad har den troligen lärt sig?', 'Att känna igen underlaget',
    [['Att mopeder är vanligare','Texten säger inget om antalet. Vad hade alla mopedbilder gemensamt?'],['Att cyklar saknar motor','Då hade den svarat rätt på bilden. Vad var annorlunda med just den bilden?'],['Att räkna hjulen på fordonet','Båda har två hjul. Vad skilde bilderna åt?']],
    ['Vad hade alla bilder av mopeder gemensamt, förutom mopeden?','Jämför bilden som blev fel med bilderna i träningen.'],
    'AI:n hittade ett mönster som stämde i träningen men inte i verkligheten. Den förstår inte vad en moped är. Därför måste träningsbilderna visa saken på många olika platser.'),
  T('En webbplats vill använda dina uppgifter till något nytt. Den frågar, och du får fritt välja att säga ja eller nej. Vad kallas ett sådant ja i GDPR?', 'samtycke', ['samtycket','ett samtycke','medgivande'],
    [['avtal','Ett avtal är en överenskommelse där båda lovar något. Vad kallas ett fritt ja till att uppgifter används?'],['integritet','Integritet är rätten till ett privat liv. Vad heter själva jaet?'],['tillstånd','Du är nära. Vilket ord använder lagen när en person fritt säger ja?']],
    ['Vad är det du ger när du fritt säger ja?','Ordet finns i ordförklaringarna. Första delen är sam-.'],
    'Det kallas samtycke. Det ska vara frivilligt, och man ska kunna ta tillbaka det.', 'Leta i ordförklaringarna efter ordet för ett fritt ja. Vad heter det?'),
  V('Ett företag låter ett program besluta vilka som får köpa på delbetalning, alltså betala lite i taget. Alma får nej direkt på skärmen. Vad har Alma rätt till enligt GDPR?', 'Att en människa granskar beslutet',
    [['Att få ja nästa gång','Måste ett beslut ändras för att det granskas? Vad kan Alma kräva?'],['Att få se de andra kundernas svar','Vems uppgifter är det? Vad skyddar GDPR?'],['Att programmet stängs av för alla','Regeln gäller beslutet om Alma. Vem kan titta på det en gång till?']],
    ['Vem har fattat beslutet?','Tänk på vad som kan rätta till ett fel som ett program har gjort.'],
    'När ett program ensamt fattar ett viktigt beslut om någon ska personen få veta det. Personen har rätt att få beslutet granskat av en människa. Källa: IMY.'),
  V('En kommun har en chatt där en AI svarar på frågor om bygglov, alltså lov att bygga. Svaren låter som om de kom från en person. Vad kräver EU:s AI-förordning?', 'Att den som skriver får veta att det är en AI',
    [['Att chatten stängs, för AI får inte svara på frågor','Är en sådan chatt förbjuden? Vad behöver den som skriver veta?'],['Att svaren alltid är rätt, annars får kommunen böter','Kan en AI lova det? Vad handlar kravet om öppenhet om?'],['Att en politiker läser varje svar innan det skickas','Hur skulle det gå till? Vad är viktigast för den som läser svaret?']],
    ['Vad kan den som skriver missförstå?','Kravet handlar om öppenhet. Tänk på vem man tror sig prata med.'],
    'Den som pratar med en AI ska få veta det, om det inte är uppenbart. Regeln började gälla i augusti 2026. Då kan man själv avgöra hur mycket man litar på svaret.'),
  V('En skola har haft många cykelstölder. En kamera ska sitta på väggen vid K. Kartan visar tre riktningar. Vilken riktning passar bäst om man väger nyttan mot integriteten?', 'Riktning 2',
    [['Riktning 1','Vad filmas där? Har det hänt något på den platsen?'],['Riktning 3','Vilka finns i den riktningen, och varför ska kameran sitta där?']],
    ['Vilket problem ska kameran lösa?','Följ varje pil. Titta på vad som ligger i den riktningen och vilka som är där.'],
    'Kameran ska bara filma platsen där problemet finns, alltså cykelstället. Barn på en lekplats har ett starkt skydd. Den som vill filma måste väga behovet mot integriteten innan kameran sätts upp.',
    SVG(190, 'Karta över en skolgård sedd uppifrån. Kameran K sitter på väggen längst ner i mitten. Riktning 1 går åt vänster till lekplatsen. Riktning 2 går rakt fram till cykelstället. Riktning 3 går åt höger till bänkarna där elever sitter.',
      LINJE(20, 172, 280, 172, 'style="stroke-width:5"') + `<rect x="138" y="150" width="24" height="18" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(150, 164, 'K') + [[8, 40, 84, 'Lekplats'], [105, 18, 90, 'Cykelställ'], [208, 40, 84, 'Bänkar']].map(([x, y, b, n]) => `<rect x="${x}" y="${y}" width="${b}" height="32" fill="none" stroke="currentColor" stroke-width="1.5"/>` + TXT(x + b / 2, y + 21, n)).join('')
      + PIL(136, 152, 62, 78) + PIL(150, 146, 150, 56) + PIL(164, 152, 238, 78) + TXT(84, 122, '1') + TXT(162, 104, '2') + TXT(216, 122, '3'))),
  V('En butik filmar efter stängning för att upptäcka inbrott. Personalen kontrollerar filmen nästa morgon. Butiken vill spara all film i ett år. Varför är det ett problem enligt GDPR?', 'Filmen sparas längre än vad syftet kräver',
    [['Filmen tar för stor plats i butikens dator','Plats går att köpa. Vad handlar lagen om?'],['Filmen får bara sparas om det blir inbrott','Hur skulle butiken då kunna upptäcka inbrottet?'],['Filmen måste sparas i minst två år','Vill lagen att uppgifter sparas länge eller kort?']],
    ['När har butiken fått veta om det blev inbrott?','Jämför hur länge filmen behövs med hur länge den ska sparas.'],
    'Syftet är att upptäcka inbrott, och det är klart nästa dag. Personuppgifter ska inte sparas längre än de behövs. Visar filmen ett inbrott får den sparas tills polisen har fått den. Källa: IMY.'),
  V('En AI har lärt sig två sorters frön av längd och bredd. Diagrammet visar träningen och ett nytt frö. Vad gissar AI:n troligast?', 'Sort B, för fröet liknar de andra i den gruppen',
    [['Sort A, för den gruppen har kortast frön','Hur långt är det nya fröet? Vilka punkter ligger närmast?'],['Sort A, för den gruppen har fler frön','Räkna frön av varje sort. Vad är det AI:n jämför?'],['Sort B, för den gruppen har fler frön','Räkna frön av varje sort. Vad skiljer egentligen grupperna åt?']],
    ['Vad är det AI:n jämför hos fröna?','Titta på vilken grupp frågetecknet ligger närmast.'],
    'Det nya fröet är 9 mm långt och ungefär 7 mm brett. Det ligger bland sort B. Mönstret är alltså storleken. Båda sorterna har lika många frön i träningen.', FRON([9, 7.2])),
];
const A3 = [
  V('En AI har bara tränats på frön av sort A och sort B. Den kan bara svara A eller B. Nu får den ett frö av en helt annan sort, frågetecknet i diagrammet. Vad händer?', 'Den svarar A eller B, trots att båda är fel',
    [['Den svarar att fröet är av en ny sort','Vilka svar kan AI:n ge?'],['Den lär sig själv vad den nya sorten heter','Vem skulle tala om namnet för den?'],['Den svarar rätt om den får mer tid på sig','Finns det rätta svaret bland dem den kan välja på?']],
    ['Vilka svar har AI:n att välja mellan?','Skilj på vad en människa skulle säga och vad programmet kan säga.'],
    'AI:n kan bara välja bland det den har tränats på. Den märker inte att något är helt nytt. Därför behövs människor som kan se när en fråga ligger utanför AI:ns träning.', FRON([7, 9])),
  N('På en station finns det 5 010 väskor under en dag. 10 av dem är glömda. En AI larmar för alla 10. Av de 5 000 andra larmar den av misstag för 2 %. Hur många larm blir det sammanlagt?', 110,
    [[100,'Det är de falska larmen. Vilka larm till finns det?'],[10,'Det är de riktiga larmen. Hur många av de andra väskorna ger larm?'],[12,'Du har lagt ihop 10 och 2. Vad är 2 % av 5 000?'],[1010,'Kontrollera procenten. Vad är 1 % av 5 000?']],
    ['Vilka två sorters larm finns det?','Räkna ut de falska larmen först. Lägg sedan till de riktiga.'],
    '2 % av 5 000 är 100 falska larm. 100 + 10 = 110 larm. Bara 10 av dem är riktiga. Även en AI som sällan har fel ger många falska larm när den kontrollerar väldigt mycket.'),
  V('Ett bibliotek har fått fönster krossade på nätterna. Några vill ha kameror dygnet runt. Andra vill läsa utan att bli filmade. Vilken regel tar störst hänsyn till båda sidor?', 'Kameror som bara filmar när biblioteket är stängt',
    [['Kameror dygnet runt, men med en tydlig skylt','Skylten informerar. Men blir den som läser filmad ändå?'],['Inga kameror alls, men en låst dörr på dagen','Hur kommer besökarna in? Vad händer med nätterna?'],['Kameror på dagen när flest människor är där','När krossas fönstren?']],
    ['När finns problemet, och när finns läsarna där?','Pröva varje regel från båda sidorna. Vem blir utan det som är viktigt?'],
    'Skadorna sker på natten, och läsarna är där på dagen. En begränsning i tid skyddar huset utan att filma dem som läser. Myndigheten IMY räknar tiden på dygnet som viktig i en sådan avvägning.'),
  V('En kommun lagar gator där flest hål rapporteras i en app. En AI väljer ordningen. Figuren visar vad som händer. I ett område använder få människor appen. Vad blir följden där?', 'Gatorna ser hela ut i datan och lagas sent',
    [['Gatorna får färre hål än i andra områden','Beror hålen på appen eller på vägen? Vad är det som saknas?'],['Gatorna lagas först, för AI:n ser att data saknas','Hur väljer AI:n ordningen? Vad betyder få rapporter för den?'],['Gatorna lagas lika snabbt som alla andra','Följ pilarna. Var i ringen kommer området med få rapporter in?']],
    ['Vad vet AI:n om ett hål som ingen rapporterar?','Följ ringen ett varv för ett område med många rapporter. Gör sedan samma sak för ett med få.'],
    'AI:n ser rapporter och inte hål. Där gatorna lagas märker folk att appen fungerar och rapporterar mer. Skillnaden växer för varje varv. Kommunen kan själv gå och titta på gatorna där få rapporterar.',
    KEDJA('Fyra rutor i en ring med pilar. Många rapporterar hål i appen. AI:n sätter området högt. Gatan lagas snabbt. Fler litar på appen. En pil går tillbaka till den första rutan.', ['Många rapporterar hål', 'AI:n sätter området högt', 'Gatan lagas snabbt', 'Fler litar på appen'], true)),
  V('Zoran har handlat i en nätbutik och ber att få alla sina uppgifter raderade. Butiken tar bort konto, adress och reklamval. Den sparar kvittot, för bokföringslagen kräver det. Har butiken gjort rätt?', 'Ja, för en annan lag kräver att kvittot sparas',
    [['Nej, för GDPR ger alltid rätt till att allt raderas','Gäller rätten utan undantag? Vad säger den andra lagen?'],['Nej, för butiken borde ha sparat adressen till reklam','Vill Zoran ha reklam? Vad har Zoran rätt att säga nej till?'],['Ja, för butiken bestämmer själv vad den vill spara','Butiken har raderat det mesta. Är det butikens vilja eller en lag som gör att kvittot finns kvar?']],
    ['Vilka två lagar möts här?','Jämför uppgifterna som raderades med den som sparades. Varför behandlas de olika?'],
    'Man har ofta rätt att få uppgifter raderade, men det finns undantag. Ett är när en annan lag kräver att de sparas. Butiken får då inte använda kvittot till reklam.'),
  V('En skola erbjuds ett AI-system som läser av elevernas ansikten och visar läraren vilka som verkar uttråkade. Vad gäller i EU?', 'Det är förbjudet att använda så i skolan',
    [['Det är tillåtet om skolan sätter upp en skylt','En skylt räcker ibland för en vanlig kamera. Vad är det systemet försöker ta reda på här?'],['Det är tillåtet om läraren har bett om det','Kan en lärare bestämma över en EU-lag? Vems känslor gäller det?'],['Det är förbjudet att använda AI i skolan över huvud taget','Finns det AI som får användas i skolan? Vad är speciellt med just det här systemet?']],
    ['Vad försöker systemet ta reda på om eleverna?','AI-förordningen förbjuder några få användningar. Tänk på vad som är mest privat.'],
    'AI som ska läsa av känslor på skolor och arbetsplatser är förbjuden i EU sedan februari 2025. Undantag finns för vård och säkerhet. Det är inte heller säkert att ett ansikte visar vad någon känner.'),
  V('Två AI-modeller ska känna igen vilda djur på bilder från en viltkamera. De testades på 100 dagbilder och 100 nattbilder. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Jämför talen för dagbilder. Stämmer meningen?'],['Mening 2','Räkna skillnaden mellan dag och natt för båda modellerna. Stämmer meningen?'],['Mening 4','Vilken modell har flest rätt på natten? Stämmer meningen?']],
    ['Vilka tal behöver du för varje mening?','För en av meningarna måste du lägga ihop dag och natt.'],
    'Modell A: 96 + 70 = 166 rätt. Modell B: 88 + 86 = 174 rätt. B är alltså bäst sammanlagt. Vilken modell som passar beror på när kameran ska användas.',
    { figure: TABELL('Rätt svar av 100', ['Modell','Dag','Natt'], [['A','96','70'],['B','88','86']]).figure + RADER('Modell A är bäst på dagbilder.','Modell B är jämnare än modell A.','Modell A har flest rätt sammanlagt.','Modell B passar bättre för djur som är vakna på natten.').figure }),
  V('Ett företag låter en AI sortera ansökningar till ett jobb. Den är tränad på vilka som har anställts tidigare. Nästan alla av dem gick på samma skola. Hur kan företaget bäst upptäcka om AI:n är snedvriden?', 'Jämföra svaren för lika ansökningar där bara skolan skiljer',
    [['Kontrollera att AI:n svarar lika snabbt på alla ansökningar','Säger farten något om hur AI:n väljer? Vad vill man få veta?'],['Fråga dem som redan är anställda om de är nöjda med AI:n','Vilka är inte med i den gruppen?'],['Träna AI:n en gång till på samma gamla ansökningar','Vad lär den sig av samma exempel?']],
    ['Vilket mönster kan AI:n ha lärt sig av de gamla ansökningarna?','Tänk på ett rättvist test: ändra en enda sak och håll resten lika.'],
    'Skiljer bara skolan och svaren ändå blir olika har AI:n lärt sig fel mönster. Gamla val kan alltså följa med in i nya beslut. Därför måste en människa kontrollera och ansvara.'),
  V('Ett bussbolag satte kameror på hälften av sina bussar. Tabellen visar anmälda stölder per år. Vilken slutsats är rimligast?', 'Minskningen kan ha en annan orsak än kamerorna',
    [['Kamerorna har stoppat nästan hälften av stölderna','Hur gick det på bussarna utan kamera?'],['Kamerorna har gjort att fler stölder anmäls','Åt vilket håll har antalet gått?'],['Bussarna utan kamera har blivit farligare','Jämför 35 med 20. Vad har hänt?']],
    ['Varför är det bra att ha bussar utan kamera med i tabellen?','Räkna minskningen i båda grupperna och jämför.'],
    'Stölderna minskade med 18 respektive 15, ungefär lika stor del i båda grupperna. Något annat kan ha påverkat alla bussar. Den som väger trygghet mot integritet behöver veta om kamerorna verkligen hjälper.',
    TABELL('Stölder (skrivet för övningen)', ['Bussar','Före','Efter'], [['Med kamera','40','22'],['Utan kamera','35','20']])),
];

/* ---------- Del 2: Teknik och vetenskap ---------- */
const S1 = [
  V('År 1799 byggde Alessandro Volta ett batteri som gav jämn ström. År 1807 använde Humphry Davy ett sådant batteri och hittade två okända metaller: kalium och natrium. Vad visar exemplet?', 'Ny teknik gjorde en upptäckt möjlig',
    [['En upptäckt gjorde ny teknik möjlig','Vad fanns först: batteriet eller kunskapen om metallerna?'],['Davy uppfann kalium och natrium','Metallerna fanns redan i naturen. Vad kallas det när man hittar något som finns?'],['Volta visste att metallerna fanns','Säger texten något om det? Vem hittade dem?']],
    ['Vad kom först i tiden?','Skriv upp de två händelserna med årtal. Vilken är en sak, och vilken är en kunskap?'],
    'Batteriet är teknik och kom först. Med strömmen kunde Davy dela upp ämnen och hitta metallerna. Därefter kom ny kunskap om naturens ämnen.'),
  V('En upptäckt är att hitta något som redan finns. Vilken av raderna är en upptäckt?', 'Jorden har ett magnetfält',
    [['Kompassen har en nål av stål','Någon har tillverkat nålen. Vad fanns redan i naturen?'],['En telefon har en inbyggd kompass','Telefonen är byggd av människor. Vilken rad handlar om hur jorden är?'],['Kartan visar väderstrecken','Vem har ritat kartan? Vilken rad skulle stämma även utan människor?']],
    ['Vilket av svaren fanns innan människor gjorde något?','Pröva varje rad: är det en sak som någon har byggt, eller ett sätt som naturen fungerar på?'],
    'Magnetfältet fanns långt före människan. Någon upptäckte det. Kompassen och kartan är uppfinningar som använder kunskapen.'),
  V('Ett instrument hjälper forskare att se eller mäta. Vilket instrument behövs för att mäta hur djupt havet är?', 'Ett ekolod som skickar ljud mot botten',
    [['En barometer som mäter luftens tryck','Var mäter man lufttryck? Vad ska mätas här?'],['Ett teleskop som samlar ljus från rymden','Når ljus till botten på ett djupt hav?'],['En seismometer som känner skakningar i marken','Vad händer om marken är stilla? Vad vill forskarna veta?']],
    ['Vad kan ta sig genom vattnet och tillbaka?','Tänk på vad varje instrument mäter. Vilket av dem kan visa ett avstånd i vatten?'],
    'Ljud går långt i vatten. Ekolodet mäter hur lång tid ljudet tar till botten och tillbaka. Då går det att räkna ut djupet.'),
  T('En forskare prövar en idé på ett planerat sätt för att se om den stämmer. Vad kallas ett sådant försök? Ordet börjar på e.', 'experiment', ['experimentet','ett experiment','experimentera'],
    [['test','Rätt tanke. Men ordet ska börja på e. Vad kallas forskarens försök?'],['erfarenhet','Erfarenhet är det man har lärt sig. Vad heter försöket?'],['expedition','En expedition är en resa. Vad heter det när man prövar en idé?']],
    ['Vad gör forskaren med sin idé?','Ordet står i ordförklaringarna. Det har tio bokstäver.'],
    'Det kallas experiment. Andra ska kunna göra om det och se om de får samma resultat.', 'Leta bland ordförklaringarna efter ett ord på e. Vilket betyder att pröva en idé?'),
  O('Ordna händelserna i solcellens historia, från äldst till nyast.', ['Solceller driver en radio på en satellit i rymden','En forskare upptäcker att ljus kan ge ström','Solceller sitter på många vanliga hustak','Den första användbara solcellen av kisel visas upp'], 'BDAC',
    ['Vad måste någon veta innan en solcell kan byggas?','Skilj på en upptäckt, en första version och en teknik som många använder. När kom den dyra användningen i rymden?'],
    'Effekten upptäcktes 1839. En användbar solcell visades 1954 och användes på en satellit 1958. Först långt senare blev solceller vanliga på hus. Från kunskap till vardag tog det mer än hundra år.', 'Kan en solcell byggas innan någon vet att ljus kan ge ström? Var är tekniken vanlig i dag?'),
  V('Ibn al-Haytham arbetade i Kairo för ungefär tusen år sedan. Med ett mörkt rum med ett litet hål studerade han ljus. Bilden visar hur ljuset går. Varför hamnar trädets topp längst ner på väggen?', 'Ljuset går rakt genom hålet',
    [['Hålet vänder på ljuset så att det svänger','Titta på linjerna i bilden. Är de böjda eller raka?'],['Mörkret drar ner ljuset mot golvet','Titta på linjen från trädets fot. Vart går den?'],['Väggen vänder på bilden som en spegel','Var korsar linjerna varandra: vid väggen eller tidigare?']],
    ['Vilken form har linjerna mellan trädet och väggen?','Följ linjen från toppen med fingret, genom hålet och vidare till väggen.'],
    'Ljuset går i raka linjer. Linjen från toppen går snett neråt genom hålet, och linjen från foten går snett uppåt. Därför blir bilden upp och ner. Rummet var ett instrument som gav ny kunskap om ljus.',
    SVG(190, 'Ett träd står till vänster. I mitten finns en vägg med ett litet hål. Till höger finns en vägg inne i det mörka rummet. En rak linje går från trädets topp genom hålet till en punkt långt ner på väggen. En annan rak linje går från trädets fot genom hålet till en punkt högt upp på väggen.',
      LINJE(40, 150, 40, 80, 'style="stroke-width:5"') + `<circle cx="40" cy="58" r="24" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>` + LINJE(160, 10, 160, 86) + LINJE(160, 98, 160, 170) + LINJE(280, 10, 280, 170) + LINJE(160, 10, 280, 10) + LINJE(160, 170, 280, 170) + LINJE(40, 34, 280, 150, 'stroke-dasharray="5 4"') + LINJE(40, 150, 280, 34, 'stroke-dasharray="5 4"') + TXT(40, 186, 'träd') + TXT(181, 97, 'hål', 'start') + TXT(220, 186, 'mörkt rum'))),
  V('År 1967 såg Jocelyn Bell Burnell en okänd signal i mätningar från ett stort radioteleskop. Den kom från en ny sorts stjärna, en pulsar. Hon hade själv varit med och byggt det. Vad hade hänt utan radioteleskopet?', 'Signalen hade funnits, men ingen hade märkt den',
    [['Pulsaren hade inte funnits där i rymden','Skapade teleskopet stjärnan? Vad är det ett instrument gör?'],['Signalen hade hörts med vanliga öron','Kan öron höra radiovågor? Varför behövdes instrumentet?'],['Hon hade kunnat räkna ut den i förväg','Letade någon efter en sådan signal? Hur hittades den?']],
    ['Vad gör ett instrument med det som redan finns?','Skilj på att något finns och att någon vet om det.'],
    'Pulsarer fanns långt före människan. Ett instrument skapar inte det man upptäcker, men det gör det möjligt att märka. Forskaren behövs också, för någon måste se att mätningen är ovanlig.'),
  V('År 1928 upptäckte Alexander Fleming att en mögelsvamp stoppar bakterier. Ämnet kallas penicillin. Först på 1940-talet fick många människor medicinen. Vad saknades under tiden?', 'Teknik för att framställa så mycket att det räckte åt alla',
    [['Någon som hade sett att ämnet stoppar bakterier','Vad gjorde Fleming redan 1928?'],['Bakterier som medicinen kunde användas mot','Fanns det sjukdomar av bakterier på 1930-talet?'],['Ett namn på ämnet så att det gick att sälja','Skulle ett namn räcka för att göra medicin åt många?']],
    ['Vad skiljer en upptäckt i ett laboratorium från en medicin åt många?','Tänk på vad en fabrik måste klara som ett laboratorium inte klarar.'],
    'En grupp i Oxford visade hur ämnet kunde bli medicin. Sedan utvecklade ingenjörer stora tankar där svampen kunde växa. Många människor behövdes för att gå från upptäckt till användning.'),
  V('Den danska forskaren Inge Lehmann studerade kurvor från seismometrar, instrument som mäter skakningar i marken. År 1936 kom hon fram till något. Vad passar i den tomma rutan?', 'Ny kunskap: jorden har en inre kärna',
    [['Ny uppfinning: en maskin som stoppar jordbävningar','Kan en maskin stoppa en jordbävning? Vad kan kurvor berätta om?'],['Nytt instrument: den första seismometern','Seismometern finns redan i kedjan. Vad kom efter att kurvorna hade studerats?']],
    ['Vad får man när man tolkar mätningar: en sak eller en kunskap?','Vågorna från en jordbävning går genom jorden. Vad kan de då visa?'],
    'Vågorna ändrade riktning på ett sätt som bara kunde förklaras om jorden har en inre kärna. Ingen har varit där. Tekniken gav mätningar, och forskaren gav förklaringen.',
    KEDJA('Tre rutor med pilar mellan. Seismometrar mäter vågor. Lehmann jämför kurvorna. Den sista rutan är tom.', ['Seismometrar mäter vågor', 'Lehmann jämför kurvorna', '?'])),
];
const S2 = [
  N('Ett fartyg skickar ner en ljudsignal med ekolod. Ekot kommer tillbaka efter 6 sekunder. Ljudet går 1 500 meter på en sekund i havsvatten. Hur många meter djupt är havet?', 4500,
    [[9000,'Så långt har ljudet gått sammanlagt. Hur många gånger har det passerat djupet?'],[250,'Du har delat 1 500 med 6. Går ljudet kortare när tiden är längre?'],[1500,'Så långt går ljudet på en sekund. Hur länge var det på väg ner?']],
    ['Vilken väg går ljudet under de 6 sekunderna?','Räkna ut hur många sekunder ljudet behöver för att bara komma ner.'],
    'Hälften av tiden, 3 sekunder, går åt till vägen ner. 3 · 1 500 = 4 500 meter. Ekolodet är teknik som bygger på kunskap om ljud. I sin tur har det gett ny kunskap om havsbotten.',
    SVG(176, 'Ett fartyg på havsytan. En pil går ner till botten och en pil går upp igen. Bredvid står: 6 sekunder ner och upp.',
      `<path d="M95 34 L205 34 L190 52 L110 52 Z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>` + `<rect x="135" y="18" width="30" height="16" fill="none" stroke="currentColor" stroke-width="2"/>` + LINJE(10, 52, 95, 52) + LINJE(205, 52, 290, 52) + LINJE(10, 156, 290, 156, 'style="stroke-width:4"') + PIL(140, 56, 140, 152) + PIL(160, 152, 160, 56) + TXT(172, 100, '6 sekunder', 'start') + TXT(172, 118, 'ner och upp', 'start') + TXT(20, 172, 'havsbotten', 'start'))),
  V('År 1952 lade Marie Tharp ihop djupmätningar från många fartygsresor i Atlanten. Figuren visar mönstret som hon såg i varje rad. Vad var det hon upptäckte?', 'En djup dal mitt i bergskedjan på havets botten',
    [['En platt botten mellan Europa och Amerika','Titta på linjen. Är den plan i mitten?'],['En hög ö som ingen hade sett förut','Når linjen upp till havsytan?'],['En bergskedja utan någon öppning i toppen','Titta noga högst upp på bergen. Vad händer med linjen där?']],
    ['Vad händer med linjen precis i mitten?','Följ botten från vänster till höger. Var går den upp, och var går den plötsligt ner?'],
    'I mitten av bergskedjan finns en dal där havsbotten dras isär. Upptäckten blev ett viktigt stöd för tanken att kontinenterna rör sig. Ekolodet gav siffrorna, men någon behövde jämföra dem och se mönstret.',
    SVG(170, 'Havsbotten i Atlanten från sidan, förenklad och inte i skala. Från vänster är botten låg och jämn. Mot mitten stiger den till höga berg. Precis i mitten går linjen brant ner och upp igen. Till höger sjunker den tillbaka till en jämn botten.',
      LINJE(10, 26, 290, 26) + TXT(12, 18, 'havsytan', 'start') + `<polyline points="10,140 60,138 90,120 105,124 122,92 132,96 143,66 150,112 157,66 168,96 178,92 195,124 210,120 240,138 290,140" fill="none" stroke="currentColor" stroke-width="3"/>` + TXT(12, 163, 'Inte i skala.', 'start'))),
  V('Ångmaskinen pumpade vatten ur gruvor redan 1712. Först 1824 kom Sadi Carnots bok om hur mycket arbete värme som mest kan ge. Vad visar årtalen?', 'Teknik kan fungera innan någon kan förklara den helt',
    [['Teknik kan inte byggas förrän vetenskapen är klar','Vad fanns redan 1712? Vad saknades då?'],['Carnot uppfann ångmaskinen men skrev om den senare','Hur många år skiljer? Vad handlade boken om?'],['Vetenskapen hade ingen nytta av att maskinen fanns','Vad kan Carnot ha studerat när han skrev sin bok?']],
    ['Vad kom först: maskinen eller förklaringen?','Tänk på vad de som byggde de första maskinerna visste och inte visste.'],
    'De som byggde maskinerna prövade sig fram. Maskinerna väckte frågor om värme, och svaren blev en ny del av fysiken. Den kunskapen gjorde sedan senare motorer bättre.'),
  V('I Kina letade Tu Youyou och hennes grupp efter en medicin mot malaria. De försökte få ut ett verksamt ämne, alltså ett ämne som har effekt, ur en växt. Växten heter sommarmalört. De prövade två temperaturer. Vad tyder resultatet på?', 'Värmen förstörde ämnet som hjälper',
    [['Växten innehöll inget ämne som hjälper','Vad hände vid låg temperatur?'],['Kokning gör alla mediciner starkare','Vilket sätt gav effekt: det varma eller det svala?'],['Mer av växten behövdes när den kokades','Säger tabellen något om mängden? Vad är det som skiljer raderna?']],
    ['Vad är det enda som skiljer raderna i tabellen?','Jämför temperaturen med effekten på raderna.'],
    'Ämnet, artemisinin, tålde inte hög värme. Tu Youyou fick idén från en text som var ungefär 1 600 år gammal. Gruppen bytte också ut vattnet mot en annan vätska och fick fram rent ämne 1972. Tu fick Nobelpriset 2015.',
    TABELL('Två temperaturer (förenklat)', ['Temperatur','Effekt'], [['hög','svag'],['låg','stark']])),
  T('En uppfinning är något nytt som någon har skapat. När uppfinningen kommer ut och börjar användas av många har den fått ett annat namn. Vilket?', 'innovation', ['innovationen','en innovation','innovationer'],
    [['upptäckt','En upptäckt är att hitta något som redan finns. Vad heter en uppfinning som sprids och används?'],['produkt','En produkt är något som säljs. Vilket ämnesord handlar om att något nytt kommer till användning?'],['instrument','Ett instrument är ett redskap för att mäta. Vilket ord handlar om något nytt som sprids?']],
    ['Vad är skillnaden mellan en sak i ett laboratorium och en sak som många har?','Ordet finns i ordförklaringarna. Det kommer från ett latinskt ord för att förnya.'],
    'Det kallas innovation. Många uppfinningar blir aldrig innovationer. De kan vara för dyra, eller så löser de inget behov.', 'Leta i ordförklaringarna. Vilket ord handlar om något nytt som verkligen används?'),
  V('Röda lysdioder fanns på 1960-talet. Starka blå kom på 1990-talet, efter lång forskning om nya material. Först då blev lysdioder vanliga som vita lampor i hem. Varför behövdes det blå ljuset?', 'En del av det blå ljuset kan göras om så att lampan lyser vitt',
    [['Blått ljus är det enda som ögat kan se i mörker','Vilken färg vill man att lampan i hemmet ska ha?'],['Röda lysdioder slutade tillverkas när de blå kom','Säger texten det? Vad kunde man göra med blått som inte gick med bara rött?'],['Blått ljus behöver ingen ström för att lysa','Är en lysdiod en sak som använder el? Vad är det man vill få fram?']],
    ['Vilken färg har ljuset i en vanlig lampa, och vad består det av?','Vitt ljus är en blandning av färger. Vilken färg saknades?'],
    'Ett ämne i lampan gör om en del av det blå ljuset till gult. Blått och gult ihop ser vitt ut. Forskarna Akasaki, Amano och Nakamura fick Nobelpriset 2014. Utan kunskapen om material hade lampan inte blivit av.'),
  O('Ordna händelserna så att en leder till nästa.', ['Forskare får med instrumentet veta att två svarta hål har krockat','En teori säger att ljus kan förstärkas på ett särskilt sätt','Laserljus används i ett instrument som mäter mycket små rörelser','Den första lasern byggs'], 'BDCA',
    ['Var börjar kedjan: med en kunskap eller med en sak?','Vad måste finnas innan laserljus kan användas i ett instrument? Vad kan instrumentet sedan ge?'],
    'Teorin kom 1917 från Albert Einstein, den första lasern 1960. Instrumentet LIGO mätte 2015 små vågor i rummet, gravitationsvågor. Kunskap gav teknik, och tekniken gav ny kunskap.', 'Kan ett instrument använda laser innan lasern finns? Vad är resultatet i slutet av kedjan?'),
  V('Gladys West räknade under 1970- och 1980-talen fram noggranna modeller av jordens form. Jorden är inte helt rund. Modellerna kom att användas i GPS. Varför behöver GPS veta jordens form?', 'Annars blir höjd och plats på marken fel',
    [['Annars kan satelliterna falla ner på jorden','Vad håller satelliterna i sin bana? Vad ska mottagaren på marken räkna ut?'],['Annars syns satelliterna inte från marken','Behöver man se satelliterna? Vad vill den som använder GPS veta?'],['Annars räcker inte strömmen i mottagaren','Har ström med jordens form att göra? Vad är det GPS räknar ut?']],
    ['Vad räknar en GPS-mottagare ut?','Satelliterna ger ett avstånd. Tänk på vad som händer om kartan av jordytan inte stämmer.'],
    'GPS räknar ut en punkt i rummet. För att veta var på marken punkten ligger krävs en modell av jordens yta. Där blev matematisk forskning en del av en teknik som många använder.'),
  V('Webbteleskopet i rymden ska fånga svag värmestrålning från avlägsna galaxer. Figuren visar skärmen som sitter mellan solen och teleskopet. Varför behövs den?', 'Ett varmt teleskop skulle störa sina egna mätningar',
    [['Solljuset skulle göra galaxerna svagare','Påverkar solen galaxer långt borta? Vad är det skärmen skuggar?'],['Teleskopet skulle blåsa bort av solens vind','Vad är det teleskopet ska mäta? Vad händer med den mätningen i solljus?'],['Skärmen samlar in ljuset från galaxerna','Åt vilket håll är skärmen vänd? Vad gör den mot solen?']],
    ['Vad är det teleskopet ska mäta?','Varma saker sänder ut värmestrålning. Vad gäller då för teleskopet självt?'],
    'Allt som är varmt sänder ut värmestrålning, även teleskopet. Skärmen håller det kallt så att svaga signaler syns. Forskarnas fråga bestämde alltså hur tekniken måste byggas. Personer i 14 länder bidrog.',
    SVG(150, 'Solen till vänster sänder strålar åt höger. Mellan solen och teleskopet sitter en skärm i fem lager. Strålarna stoppas av skärmen. Teleskopet är i skuggan till höger och riktat bort från solen. Inte i skala.',
      `<circle cx="34" cy="66" r="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>` + TXT(34, 108, 'solen') + [40, 66, 92].map(y => PIL(66, y, 128, y)).join('') + [136, 142, 148, 154, 160].map(x => LINJE(x, 24, x, 108)).join('') + TXT(148, 126, 'skärm') + `<path d="M206 40 Q188 66 206 92" fill="none" stroke="currentColor" stroke-width="4"/>` + LINJE(197, 66, 236, 66) + LINJE(206, 92, 194, 100) + TXT(222, 126, 'teleskop') + TXT(150, 146, 'Inte i skala.'))),
];
const S3 = [
  V('Teorin bakom lasern kom 1917. Den första lasern byggdes 1960. I dag finns laser i fiberkablar, skrivare och operationer. Vilken slutsats om forskning kan man dra?', 'Nyttan kan komma långt senare och på sätt som ingen hade väntat sig',
    [['Forskning utan ett tydligt mål ger aldrig någon nytta','Vad hände 43 år efter teorin?'],['Forskare vet från början vad en ny teori ska användas till','Fanns det fiberkablar 1917? Vem kunde ha gissat det?'],['All forskning leder till teknik om man väntar länge nog','Du har ett enda exempel. Räcker det för att säga all?']],
    ['Vad visste man 1917 om hur teorin skulle användas?','Jämför årtalen. Akta dig för slutsatser med orden alltid och aldrig.'],
    'Ingen kunde veta 1917 vad teorin skulle leda till. Därför är det knepigt att bedöma forskning efter snabb nytta. Ett exempel bevisar ändå inte att all forskning blir teknik.'),
  V('En affisch säger: ”Lysdioden uppfanns 1962 av en enda person.” Tabellen visar några händelser. Vilken rättelse passar bäst?', 'Flera personer utvecklade lysdioden under lång tid',
    [['Lysdioden uppfanns 1927 och har inte ändrats sedan dess','Vad hände 1962 och på 1990-talet?'],['Lysdioden är en upptäckt, för ljus fanns redan i naturen','Fanns lysdioder i naturen? Vad har människor skapat?'],['Lysdioden uppfanns av en person, men det var 1993','Vad hade hänt före 1993? Vilka fler finns i tabellen?']],
    ['Hur många rader i tabellen handlar om lysdioder?','Fråga om någon av raderna ensam räcker för att få dagens lampor.'],
    'Losev, Holonyak och Nakamura bidrog med olika steg, och de var inte ensamma. Frågan vem som uppfann något har ofta inget enkelt svar. Det beror på vad man räknar som början.',
    TABELL('Lysdiodens väg', ['År','Händelse'], [['1927','Oleg Losev beskriver en första lysdiod'],['1962','Nick Holonyak visar en röd lysdiod'],['1993','Shuji Nakamura visar en stark blå']])),
  V('På 1890-talet pressade forskare saft från sjuka tobaksplantor genom ett filter. Bakterier fastnar i filtret. Den filtrerade saften gjorde ändå friska plantor sjuka, och de kunde i sin tur smitta nya. Virus kunde ses först med elektronmikroskopet på 1930-talet. Vad kunde forskarna sluta sig till redan på 1890-talet?', 'Något mindre än bakterier spred sjukdomen',
    [['Bakterier kan inte göra växter sjuka','Försöket gällde en enda sjukdom. Vad säger det om alla andra?'],['Filtret gjorde den friska saften giftig','Kom saften från friska eller sjuka plantor?'],['Ingenting, för de hade inte sett något virus','Måste man se något för att veta att det finns? Vad passerade filtret?']],
    ['Vad stoppade filtret, och vad släppte det igenom?','Om bakterierna är borta och sjukdomen ändå sprids, vad måste då finnas i saften?'],
    'Filtret var ett enkelt tekniskt hjälpmedel som gav ett viktigt bevis. Elektronmikroskopet visade senare hur virus ser ut. Olika teknik kan alltså svara på olika frågor om samma sak.'),
  N('Klockorna i GPS-satelliterna går ungefär 38 miljondels sekunder för fort per dygn. Det beror på Einsteins relativitetsteori. Radiosignalen går 300 meter på en miljondels sekund. Hur många meter fel skulle GPS räkna efter ett dygn om ingen rättade klockorna?', 11400,
    [[1140,'Kontrollera antalet nollor. Vad är 38 · 300?'],[338,'Du har lagt ihop talen. Hur långt går signalen på 38 miljondels sekunder?'],[11.4,'Det är svaret i kilometer. Vilken enhet frågar uppgiften efter?']],
    ['Hur långt går signalen på en miljondels sekund?','Klockan visar 38 sådana för mycket. Vilket räknesätt passar?'],
    '38 · 300 = 11 400 meter, alltså mer än en mil. Därför rättas klockorna. En teori från början av 1900-talet behövs för att hitta rätt med en telefon.'),
  V('Läs tabellen om penicillinet. Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 2',
    [['Mening 1','Räkna 1944 minus 1928. Stämmer meningen?'],['Mening 3','Jämför 1941 med 1944. Stämmer meningen?'],['Mening 4','Räkna 1939 minus 1928. Stämmer meningen?']],
    ['Vilka två årtal behöver du för varje mening?','Skriv händelserna i tidsordning. Jämför sedan ordningen med meningarna.'],
    'Människor fick medicinen 1941, men hur ämnet är uppbyggt visade Dorothy Hodgkin först 1945. Man kunde alltså använda ämnet innan man visste hur det var byggt.',
    { figure: TABELL('Penicillinets väg', ['År','Händelse'], [['1928','Fleming ser att en mögelsvamp stoppar bakterier'],['1939','En grupp i Oxford börjar arbeta med ämnet'],['1941','De första patienterna i Oxford får det'],['1944','En stor fabrik öppnar i USA'],['1945','Hodgkin visar hur ämnet är uppbyggt']]).figure + RADER('Det gick 16 år från upptäckten till den stora fabriken.','Man visste hur ämnet var uppbyggt innan människor fick det.','Människor fick ämnet innan den stora fabriken öppnade.','Gruppen i Oxford började 11 år efter upptäckten.').figure }),
  V('Fyra exempel på teknik och vetenskap står i listan. I tre av dem kom tekniken först och gav ny kunskap. Vilket går åt andra hållet?', 'Exempel 4',
    [['Exempel 1','Hade någon kunnat mäta vindarna där uppe utan ballongen?'],['Exempel 2','Vad behövdes för att se vulkanerna på nära håll?'],['Exempel 3','Vad fanns först: mikrofonen i havet eller kunskapen om sången?']],
    ['Vad nämns som orsak och vad nämns som följd i varje rad?','Skriv T före tekniken och V före kunskapen. I vilken rad kommer V först?'],
    'I exempel 4 kom kunskapen först. Forskare visade på 1880-talet att radiovågor finns, och sedan byggdes sändare och mottagare. I de andra gav tekniken en upptäckt. Båda hållen är vanliga, och ofta följer de på varandra.',
    RADER('Med väderballonger upptäcktes starka vindar högt upp i luften.','Med en rymdsond hittades vulkaner på en av Jupiters månar.','Med mikrofoner i havet upptäcktes att knölvalar sjunger.','Kunskap om radiovågor gjorde det möjligt att skicka meddelanden utan kabel.')),
  V('År 1967 startade Kinas regering ett stort projekt för att hitta en ny medicin mot malaria. Många forskare deltog. År 1972 fick en grupp fram ett ämne som fungerade. Vad drev den här forskningen?', 'Ett problem i samhället som måste lösas',
    [['En nyfiken forskare som arbetade ensam på fritiden','Vem startade projektet, och hur många var med?'],['En ny uppfinning som behövde en användning','Fanns lösningen först, eller fanns problemet först?'],['En tävling om att publicera flest artiklar','Vad skulle projektet leda till?']],
    ['Vem bestämde att forskningen skulle göras, och varför?','Jämför med forskning som börjar i nyfikenhet. Vad fanns först här?'],
    'Här styrde samhället vad som skulle undersökas. Annan forskning börjar i nyfikenhet på hur något fungerar. Båda sätten har gett viktig teknik, så ett land behöver ofta båda.'),
  V('För tusen år sedan fanns varken teleskop eller laser. Ändå räknas Ibn al-Haythams arbete om ljus som ett tidigt exempel på vetenskap. Vilket är det bästa skälet?', 'Han prövade sina idéer med försök som andra kunde göra om',
    [['Han skrev en bok som många forskare läste efter hans död','En bok kan vara känd av många skäl. Vad gör ett arbete vetenskapligt?'],['Han hade rätt i allt han skrev om hur ljuset fungerar','Måste en forskare ha rätt i allt? Hur kan andra kontrollera?'],['Han levde före alla andra som har tänkt på ljus','Säger åldern något om hur han arbetade?']],
    ['Vad skiljer vetenskap från en gissning?','Tänk på sättet att arbeta, inte på hur känd eller gammal personen är.'],
    'Det viktiga är metoden: att pröva och låta andra kontrollera. Instrument gör det möjligt att se mer, men de ersätter inte det sättet att arbeta.'),
  V('År 1967 lästes mätningar från ett radioteleskop för hand, och det kunde ta veckor. I dag söker program igenom mycket mer data på kort tid. Vilken uppgift har forskarna fortfarande?', 'Avgöra vad en ovanlig signal kan bero på',
    [['Läsa varje mätning en gång till utan program','Vad är vinsten med programmet då? Vad kan programmet inte göra?'],['Vänta tills programmet har skrivit en ny teori','Vad letar programmet efter? Vem ställer frågorna?'],['Ta bort alla signaler som ser ovanliga ut','Vad kan man missa om man gör det?']],
    ['Vad är programmet bra på, och vad kräver en förklaring?','Tänk på alla möjliga orsaker till en konstig signal: en stjärna, ett fel eller en störning från jorden.'],
    'Ett program kan hitta mönster, men någon måste fråga vad de betyder och pröva andra förklaringar. När tekniken ändras får forskarna nya uppgifter, men de blir inte onödiga.'),
];
/* ---------- Satelliter och navigering (teknik-ak9-satelliter-navigering). Alla personer och händelser är påhittade om inget annat står. ---------- */
/* Två cirklar runt sändarna 1 och 2 möts i P och Q. */
const TVACIRKLAR = SVG(172, 'Två cirklar runt sändare 1 och sändare 2. Cirklarna möts på två ställen: P högst upp och Q längst ner.',
  '<circle cx="110" cy="86" r="68" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="195" cy="86" r="62" fill="none" stroke="currentColor" stroke-width="2"/>' + [[110,86,'1',-12,5],[195,86,'2',12,5],[157.2,36.7,'P',0,-12],[157.2,135.3,'Q',0,24]].map(([x,y,n,dx,dy]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="currentColor"/>` + TXT(x + dx, y + dy, n)).join(''));
const SN1 = [
  V('En mobil visar var den är på kartan. Vad får den från satelliterna?', 'Radiosignaler med tid och plats',
    [['Foton av marken där mobilen är','Skulle det fungera en natt med tjocka moln?'],['Ett sms med gatans namn och nummer','Vet satelliten vad gatorna heter? Vad kan den berätta om sig själv?']],
    ['Vad behöver mobilen veta för att räkna ut ett avstånd?','Satelliten säger: ”Klockan är … och jag är här.”'],
    'Satelliten sänder ut exakt tid och var den själv är. Mobilen tar emot signalen och räknar ut resten.'),
  V('Vem är det som räknar ut platsen?', 'Mottagaren, till exempel mobilen',
    [['Satelliten som är närmast','Vet satelliten att mobilen finns? Sänder mobilen något till den?'],['En person på en markstation som följer alla mobiler i världen','Hur många mobiler skulle den personen få följa?']],
    ['Vem tar emot signalerna?','Satelliten pratar. Vem lyssnar och räknar?'],
    'Mottagaren lyssnar och räknar själv. Satelliterna vet inte vilka som lyssnar.'),
  T('GPS byggdes av USA. EU har ett eget system med samma namn som en italiensk astronom, som riktade ett teleskop mot Jupiter. Vad heter systemet?', 'Galileo', ['galilei','galileosystemet','galileo galilei'],
    [['glonass','Glonass är det ryska systemet. Vad hette astronomen?'],['beidou','Beidou är det kinesiska systemet. Vad hette astronomen?']],
    ['Vem såg Jupiters månar år 1610?','Förnamnet börjar på Gal.'],
    'Systemet heter Galileo. Många mobiler använder flera system samtidigt, till exempel GPS och Galileo.', 'Tänk på astronomen som upptäckte Jupiters månar. Vad hette han?'),
  O('Hur hittar mobilen sin plats? Ordna det som händer.', ['Mobilen räknar ut avståndet till varje satellit.','Satelliterna sänder ut tid och plats.','Mobilen visar en punkt på kartan.','Mobilen tar emot signalerna.'], 'BDAC',
    ['Vem börjar: satelliten eller mobilen?','Vad måste mobilen ha innan den kan räkna?'],
    'Satelliterna sänder (B), mobilen tar emot (D), räknar ut avstånd (A) och visar platsen (C).', 'Börja med den som sänder. Vad är det sista du ser på skärmen?'),
  N('En radiosignal går 300 000 kilometer på en sekund. Hur många kilometer hinner den på en tiondels sekund?', 30000, [[3000000,'Då har du räknat för tio sekunder. Är en tiondel mer eller mindre än en hel sekund?'],[3000,'Det är en hundradel. Hur delar man i tio delar?']],
    ['Är en tiondels sekund längre eller kortare än en sekund?','Dela 300 000 i tio lika delar.'],
    '300 000 : 10 = 30 000 kilometer. Satelliterna är ungefär 20 000 kilometer bort, så signalen är framme på mindre än en tiondels sekund.'),
  V('Mira åker tåg genom en lång tunnel. Punkten på kartan slutar att röra sig. Varför?', 'Signalen når inte in i berget.',
    [['Satelliterna stänger av när det är mörkt.','Fungerar navigering på natten utomhus?'],['Tåget åker fortare än signalen.','Hur fort går en radiosignal jämfört med ett tåg?']],
    ['Vad finns mellan mobilen och himlen just nu?','Signalen från rymden är mycket svag. Vad kan stoppa den?'],
    'Signalen är svag och kommer inte igenom berg. Det är en begränsning med tekniken.'),
  V('Vilket av de här är en fördel med satellitnavigering?', 'Den fungerar över hela jorden.',
    [['Den fungerar utan ström i mobilen.','Vad händer med mobilen när batteriet är slut?'],['Den fungerar lika bra under tak som under öppen himmel.','Vad behöver signalen för att komma fram?']],
    ['Tänk på en båt mitt på ett hav. Vad har den för nytta av systemet?','Två av svaren stämmer inte med hur tekniken fungerar. Vilka?'],
    'Satelliterna går i banor runt hela jorden. Därför kan man använda dem även mitt på havet eller i en öken.'),
  V('Vad betyder det att någon stör signalen?', 'Någon sänder så att den riktiga signalen inte går fram.',
    [['Någon åker upp och flyttar satelliten.','Behöver man åka till rymden för att överrösta en svag signal?'],['Någon pratar för högt i närheten av mobilen.','Är det ljud eller radio som mobilen tar emot?']],
    ['Vad händer om två pratar samtidigt och den ena är mycket starkare?','Signalen är radio. Vad kan dränka en svag radiosignal?'],
    'En stark radiosändare kan dränka den svaga signalen från rymden. Då vet mottagaren inte var den är.'),
  V('En familj ska vandra i fjällen i fyra dagar och använder mobilen som karta. Vad är den bästa reserven?', 'En papperskarta och en kompass',
    [['En till app i samma mobil','Vad händer med båda apparna om batteriet tar slut?'],['Ett foto av kartan i mobilen','Kan man se fotot om mobilen har slutat fungera?']],
    ['Vad kan gå fel med mobilen på fyra dagar?','En bra reserv ska inte bero på samma sak.'],
    'Papperskartan behöver ingen ström och ingen signal. En reserv ska fungera även när det första slutar fungera.')
];

const SN2 = [
  V('Bilden visar två sändare och två cirklar. Mobilen vet hur långt det är till båda. Var kan den vara?', 'Vid P eller vid Q',
    [['Var som helst inne i cirklarna','Avståndet är exakt. Ligger mobilen då inne i cirkeln eller på linjen?'],['Mitt emellan sändarna','Är det rätt avstånd till båda där? Var är linjerna?']],
    ['På vilka ställen är avståndet rätt till båda sändarna?','Leta efter punkter som ligger på båda linjerna.'],
    'Cirklarna möts på två ställen. Därför behövs ett avstånd till för att veta vilken av punkterna det är.', TVACIRKLAR),
  V('Varför behövs signaler från minst fyra satelliter, när tre avstånd räcker för platsen?', 'Mobilens egen klocka är inte tillräckligt exakt.',
    [['En av satelliterna är alltid trasig.','Skulle man bygga ett system som räknar med det? Vad finns i mobilen men är mindre exakt än i satelliten?'],['Den fjärde ser till att kartan laddas ner.','Kommer kartan från satelliterna eller från internet?']],
    ['Avståndet räknas ut av tiden. Vad händer om mobilens klocka går lite fel?','Satelliterna har atomur. Har mobilen det?'],
    'Den fjärde signalen används för att räkna ut hur fel mobilens klocka går. Sedan blir alla avstånden rätt.'),
  N('En signal från en satellit är framme efter 0,07 sekunder. Den går 300 000 kilometer per sekund. Hur många kilometer bort är satelliten?', 21000, [[210000,'Kontrollera decimalerna: 0,07 är sju hundradelar. Vad är en hundradel av 300 000?'],[2100,'Vad är en hundradel av 300 000? Ta sedan sju sådana.']],
    ['Sträcka = fart · tid. Vilka tal ska in?','En hundradel av 300 000 är 3 000. Hur många hundradelar är det?'],
    '300 000 · 0,07 = 21 000 kilometer. Så räknar mottagaren ut avståndet till varje satellit.'),
  T('I varje satellit sitter en mycket exakt klocka som använder svängningar hos atomer. Vad kallas den?', 'atomur', ['atomuret','atomklocka','ett atomur','atomklockan'],
    [['kvartsur','Kvartsur finns i vanliga armbandsur. Vad heter klockan som använder atomer?'],['stoppur','Ett stoppur mäter en tid mellan två tryck. Vad är det som svänger i den här klockan?']],
    ['Vad är det som svänger i klockan?','Sätt ihop det ordet med ett kort ord för klocka.'],
    'Den kallas atomur. Ett fel på en miljondels sekund ger 300 meters fel i avståndet, så klockan måste vara mycket exakt.', 'Klockan har fått sitt namn av det som svänger. Vad är det?'),
  V('Mellan höga hus visar mobilen att Elis står på fel sida av gatan. Vilken förklaring är troligast?', 'Signalen har studsat mot en vägg och tagit en omväg.',
    [['Satelliten har åkt åt fel håll i sin bana runt hela jorden.','Skulle det bara märkas på en gata mellan höga hus?'],['Husen drar till sig mobilen.','Är det mobilen som flyttar sig eller signalen som påverkas?']],
    ['Vad händer med tiden om signalen går en längre väg?','Om signalen är sen tror mobilen att satelliten är längre bort.'],
    'En signal som studsar kommer fram lite senare. Mobilen räknar då ut ett för långt avstånd, och platsen blir fel.'),
  V('Vilken händelse är en risk för hela samhället, och inte bara ett problem för en enda person?', 'Signalen störs över ett stort havsområde.',
    [['En cyklist glömmer att ladda mobilen.','Hur många påverkas av det?'],['En vandrare tappar mobilen i en bäck i fjällen.','Vem mer än vandraren drabbas?']],
    ['Vilka använder signalen samtidigt på ett hav?','Tänk på fartyg och flygplan. Hur många påverkas i varje fall?'],
    'När många använder samma system påverkas alla samtidigt. I Östersjöområdet rapporterar flygplan störningar nästan varje dag, enligt Transportstyrelsen år 2025.'),
  V('Diagrammet visar ett påhittat test av en mobil på fyra platser. Vad visar det?', 'Felet blir större när himlen är skymd.',
    [['Felet är lika stort på alla fyra platserna.','Jämför stapeln för äng med stapeln för gata. Är de lika långa?'],['Felet är minst inne i ett hus.','Vilken stapel är kortast?']],
    ['Var ser mobilen mest av himlen?','Ordna platserna från minst fel till störst. Vad har de sista gemensamt?'],
    'På ängen är himlen öppen och felet litet. Hus och träd skymmer eller studsar signalen, så felet växer.', STAPLAR('Fel i position', 'meter', 40, 10, [['Äng',5],['Skog',12],['Smal gata',20],['Inne i hus',35]])),
  O('En kapten märker att fartygets position plötsligt hoppar till en plats på land. Ordna vad som bör göras.', ['Jämför med radar, fyrar och sjökort.','Lägg märke till att något inte stämmer.','Rapportera störningen så att andra får veta.','Styr efter det som stämmer med omgivningen.'], 'BADC',
    ['Vad är det första som händer?','Vad behöver kaptenen veta innan fartyget styrs vidare?'],
    'Upptäck felet (B), jämför med annat (A), styr efter det som stämmer (D) och rapportera (C).', 'Börja med misstanken. Säkerheten kommer före rapporten.'),
  V('Isa säger: ”Satelliterna vet var alla mobiler är.” Vad är mest rätt?', 'Mobilen vet sin plats, och en app kan skicka den vidare via internet.',
    [['Isa har rätt, för mobilen svarar satelliten flera gånger i sekunden hela dagen.','Sänder mobilen något till navigeringssatelliten, eller lyssnar den?'],['Ingen kan någonsin få veta var en mobil är.','Kan en app dela platsen om den har fått tillåtelse?']],
    ['Åt vilket håll går signalen: från satelliten, till satelliten eller båda?','Två olika tekniker blandas ihop. Vilken av dem kan skicka vidare platsen?'],
    'Navigeringssatelliterna tar inte emot något från mobilen. Om platsen delas är det en app som gör det, via internet. Därför får man välja i mobilen vilka appar som får se platsen.')
];

const SN3 = [
  V('Satelliternas klockor går lite fortare än klockor på jorden, precis som Einsteins teori säger. Vad skulle hända om ingen rättade det?', 'Felet i position skulle växa varje dag.',
    [['Felet skulle vara lika stort hela tiden.','Går klockan mer och mer fel, eller stannar felet?'],['Inget, för skillnaden är för liten för att märkas.','Hur långt hinner signalen på en miljondels sekund?']],
    ['Tidsfelet samlas på hög. Vad händer då med avståndet?','Signalen går 300 meter på en miljondels sekund.'],
    'Klockorna går ungefär 38 miljondels sekunder för fort per dygn. Utan rättning skulle avståndsfelet växa med flera kilometer om dagen.'),
  N('En mottagares klocka går 0,000 002 sekunder fel. Signalen går 300 000 000 meter per sekund. Hur många meter fel blir avståndet?', 600, [[300,'Det är för en miljondels sekund. Hur många miljondelar är det här?'],[6000,'Räkna nollorna igen. Vad är en miljondel av 300 000 000?']],
    ['Vad är en miljondel av 300 000 000?','0,000 002 är två miljondelar.'],
    '300 000 000 · 0,000 002 = 600 meter. Därför måste klockan rättas med hjälp av en fjärde satellit.'),
  V('EU har byggt Galileo trots att GPS är gratis att använda. Vilket skäl väger tyngst?', 'EU vill inte vara beroende av ett annat lands system.',
    [['GPS fungerar inte i Europa, för satelliterna går bara över USA.','Användes GPS i Sverige innan Galileo fanns?'],['Galileo är enklare att uttala.','Kan namnet vara ett skäl att betala flera miljarder euro?']],
    ['Vem bestämmer över GPS?','Vad händer med flyg, båtar och elnät om ägaren begränsar systemet?'],
    'GPS drivs av USA:s militär. Med ett eget system bestämmer EU själv, och två system kan också komplettera varandra.'),
  V('Tabellen visar tre sätt för en färja att veta var den är. Vilka två ger bäst säkerhet tillsammans om satellitsignalen störs?', 'Radar och fyrar',
    [['GPS och Galileo','Vad händer med båda när satellitsignalen störs?'],['GPS och radar','En av dem försvinner vid störning. Vilka två är kvar?']],
    ['Vilka rader i tabellen påverkas av störningen?','Stryk det som behöver satelliter. Vad har du kvar?'],
    'GPS och Galileo använder båda svaga signaler från rymden, så de kan störas samtidigt. Radar och fyrar fungerar på andra sätt.', TABELL('Hur vet färjan var den är?', ['Sätt','Behöver satelliter?'], [['GPS och Galileo','ja'],['Radar','nej, sänder själv'],['Fyrar och sjökort','nej, man tittar']])),
  T('Signaler kan störas på två sätt. Det ena är att dränka dem med brus. Det andra är att sända signaler som ser riktiga ut men visar fel plats. Vad är signalerna i det andra fallet: svaga eller falska?', 'falska', ['falsk','falskt','de är falska'],
    [['svaga','De riktiga signalerna är svaga. Vad är de som någon har hittat på?'],['starka','De kan vara starka. Men vad är det som gör att de lurar mottagaren?']],
    ['Vad kallar man något som låtsas vara äkta?','Tänk på sedlar som inte är riktiga.'],
    'De är falska. Det kan vara farligare än brus, för mottagaren visar en plats som verkar rätt men inte är det.', 'Signalerna låtsas vara riktiga. Vilket av de två orden passar?'),
  V('Elnät, banker och mobilnät använder satellitsignalerna, fast de inte ska någonstans. Vad använder de?', 'Den exakta tiden',
    [['Kartan över gatorna','Finns gatorna i signalen från satelliten?'],['Farten','Rör sig ett elnät?']],
    ['Vad innehåller signalen, förutom satellitens plats?','Varför måste datorer på olika platser vara överens?'],
    'Signalen innehåller mycket exakt tid. Med den kan system på olika platser arbeta i takt. Därför kan en störning påverka mer än navigering.'),
  V('En kommun vill ta bort alla vägskyltar, för ”alla har ju navigering”. Vilken invändning är starkast?', 'Då finns ingen reserv om systemet slutar fungera.',
    [['Skyltarna är vackra att titta på när man åker förbi.','Är utseendet det viktigaste för den som ska hitta till sjukhuset?'],['Ingen använder navigering i bilen.','Stämmer det med hur många kör i dag?']],
    ['Vad gör en ambulans om signalen störs?','Fundera på vad som händer när alla är beroende av en enda teknik.'],
    'När samhället bara har ett sätt blir det sårbart. Skyltarna behöver ingen signal och hjälper också den som saknar mobil.'),
  O('En forskare vill undersöka hur träd påverkar noggrannheten. Ordna undersökningen.', ['Räkna ut medelvärdet av felet på varje plats.','Välj två platser med känd position: en äng och en skog.','Dra en slutsats och skriv vad som är osäkert.','Mät positionen tjugo gånger på varje plats.'], 'BDAC',
    ['Vad måste väljas innan man kan mäta?','Man behöver mätvärden för att räkna ut ett medelvärde. Vad kommer sist?'],
    'Välj platser (B), mät många gånger (D), räkna medelvärde (A) och dra en slutsats (C). Positionen måste vara känd, annars vet man inte hur stort felet är.', 'Vad behöver finnas innan man kan räkna? Vad är det allra sista?'),
  V('Läs texten. Vilken slutsats har stöd i den?', 'Tekniken sparar bränsle, men gården behöver en plan för avbrott.',
    [['Gården borde sälja traktorn och gå tillbaka till hästar.','Finns det fördelar i texten som skulle försvinna?'],['Avbrottet visar att satellitnavigering aldrig går att lita på.','Hur många dagar av säsongen fungerade den?']],
    ['Vilken fördel nämns, och vilket problem?','Leta efter ett svar som tar med båda sidorna.'],
    'Texten visar både nytta och sårbarhet. En bra slutsats väger båda och överdriver inte ett enstaka avbrott.', TEXT('Raka rader (skriven för övningen)', 'På Lindgården styrs traktorn med hjälp av satelliter. Raderna blir raka, och gården använder 8 procent mindre bränsle än förut.', 'En dag i maj stördes signalen i sex timmar. Ingen på gården hade kört utan hjälp på flera år, så arbetet stod still. Resten av säsongen fungerade allt.'))
];

omrade({
  arskurs: 9, amne: 'teknik', omrade: 'teknik-manniska-samhalle-och-miljo', namn: 'Teknik, människa, samhälle och miljö',
  vadKanDu: [
    { del:'teknik-ak9-ai-och-overvakning', spar:1, uppgift:A1[1] },
    { del:'teknik-ak9-teknik-och-vetenskap', spar:1, uppgift:S1[0] },
    { del:'teknik-ak9-satelliter-navigering', spar:1, uppgift:SN1[1] },
    { del:'teknik-ak9-ai-och-overvakning', spar:2, uppgift:A2[2] },
    { del:'teknik-ak9-teknik-och-vetenskap', spar:2, uppgift:S2[0] },
    { del:'teknik-ak9-satelliter-navigering', spar:2, uppgift:SN2[0] },
    { del:'teknik-ak9-ai-och-overvakning', spar:3, uppgift:A3[3] },
    { del:'teknik-ak9-teknik-och-vetenskap', spar:3, uppgift:S3[2] }
  ],
  delar: {
    'teknik-ak9-ai-och-overvakning': {
      titel: 'AI, data och övervakning',
      forklaring: [
        '[[AI]] är program som hittar [[mönster]] i många exempel, i [[träningsdata]]. Sedan gissar programmet om något nytt. Det vet inte och förstår inte. Är exemplen [[snedvridna|snedvriden]] blir gissningarna det också.',
        'AI och andra program använder [[data]], ibland om människor. I EU skyddar lagen [[GDPR]] [[personuppgifter]]. Man får inte samla in mer än vad som behövs, och inte spara det längre än nödvändigt.',
        '[[Övervakning]] kan ge trygghet, men den kan också minska människors [[integritet]]. Därför måste den som vill filma väga nyttan mot intrånget.',
        'EU har också en [[AI-förordning]]. Några användningar är förbjudna, andra har stränga krav. Reglerna börjar gälla steg för steg.'
      ],
      exempel: { titel: 'Exempel: ett filter för skräppost', steg: ['Träningsdata: många mejl som människor har märkt som skräp eller inte skräp.','Mönster: filtret hittar ord och avsändare som ofta finns i skräp.','Gissning: ett nytt mejl liknar skräp och hamnar i skräpkorgen.','Fel: ett riktigt mejl från en förening innehåller samma ord och fastnar också.','Därför är det bra att en människa kan titta i skräpkorgen.'] },
      ord: {
        'ai':'Artificiell intelligens. Program som hittar mönster i data och gissar.',
        'mönster':'Något som kommer tillbaka på liknande sätt i många exempel.',
        'träningsdata':'Exemplen som AI:n lär sig av.',
        'snedvriden':'Något saknas eller finns för mycket av, så att bilden blir fel.',
        'data':'Uppgifter som samlas in och sparas, till exempel siffror, ljud och bilder.',
        'algoritm':'Bestämda steg i en viss ordning som en dator följer.',
        'gdpr':'EU:s lag om hur personuppgifter får användas.',
        'personuppgifter':'Uppgifter som går att koppla till en levande person.',
        'samtycke':'Ett fritt och tydligt ja till att ens uppgifter används.',
        'övervakning':'Att någon följer vad människor gör, till exempel med kameror.',
        'integritet':'Rätten att ha sådant som är privat för sig själv.',
        'ai-förordning':'EU:s lag om hur AI får utvecklas och användas.',
        'kaka':'En liten fil som en webbplats sparar i webbläsaren.'
      },
      antal: 8,
      spar: { 1: A1, 2: A2, 3: A3 },
      skriv: {
        uppgift: 'Vid en återvinningsplats lämnar människor stora möbler på marken. Kommunen funderar på en kamera med AI som larmar när något ställs på marken.\n\nResonera om förslaget. Ta med en möjlighet, en risk och en regel som du tycker ska gälla. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit 6–8 meningar.','Jag har skrivit om en möjlighet och en risk.','Jag har föreslagit en regel och förklarat varför.','Jag har använt minst två ämnesord från delen.'],
        exempel: 'En möjlighet är att kommunen får veta snabbt när något står på marken. En risk är …',
        modell: {
          1: 'En möjlighet är att kommunen snabbt får veta när en möbel står på marken. Då kan den hämtas samma dag. En risk är att kameran filmar alla som lämnar sina burkar. Det påverkar deras integritet. AI:n kan också gissa fel. Den kanske larmar för en barnvagn. Jag tycker att filmen ska raderas efter en dag. Då finns inte mer data än vad som behövs.',
          2: 'Kameran kan hjälpa kommunen att hålla platsen ren, och det gynnar alla som använder den. Risken är att många människor filmas trots att de inte gör något fel. Dessutom beror resultatet på träningsdatan. Om AI:n mest har sett soffor kan den missa mattor eller larma för en cykel. Min regel är att kameran bara ska visa marken och inte ansikten. Då kan kommunen se möblerna utan att veta vem som var där. En människa bör också titta på varje larm innan något händer.',
          3: 'Kommunen vill lösa ett verkligt problem, men först bör den fråga om det finns ett enklare sätt. Kanske lämnar människor möbler för att de saknar bil till den stora återvinningen. Då hjälper en hämtning varje månad mer än en kamera. Om kameran ändå behövs måste nyttan vägas mot integriteten hos alla som bara slänger sina kartonger. En rimlig regel är att AI:n larmar om saker på marken men inte sparar bilder av människor. Kommunen bör dessutom prova systemet i några månader och räkna både rätta och falska larm. Blir platsen inte renare finns det inget skäl att fortsätta filma. Skylten på platsen ska berätta vem som ansvarar, så att besökarna kan ställa frågor.'
        }
      }
    },
    'teknik-ak9-teknik-och-vetenskap': {
      titel: 'Teknik och vetenskap',
      forklaring: [
        '[[Vetenskap]] är att ta reda på hur världen fungerar. [[Teknik]] är att skapa lösningar. En [[upptäckt]] är något som redan fanns, men som ingen kände till. En [[uppfinning]] är något nytt som människor har skapat.',
        'Tekniken gör upptäckter möjliga. Med nya [[instrument]] kan forskare se och mäta sådant som inte gick att märka förut.',
        'Vetenskapen gör ny teknik möjlig. En uppfinning som kommer till användning kallas [[innovation]]. Ofta går det runt: kunskap ger teknik, som ger nya instrument, som ger ny kunskap. Nästan alltid är det många som har bidragit.'
      ],
      exempel: { titel: 'Exempel: ljus som avslöjar ämnen', steg: ['Upptäckt: 1928 såg C. V. Raman och K. S. Krishnan i Indien att lite av ljuset byter färg när det studsar mot ett ämne.','Kunskap: ändringen är olika för olika ämnen.','Teknik: instrument byggdes som lyser på ett prov och mäter ändringen, i dag med laser.','Ny kunskap: museer kan ta reda på vilka färgämnen som finns i en gammal målning utan att skada den.'] },
      ord: {
        'vetenskap':'Att ta reda på hur världen fungerar på ett sätt som andra kan kontrollera.',
        'teknik':'Lösningar som människor skapar för att klara olika behov.',
        'upptäckt':'När någon hittar något som redan finns men var okänt.',
        'uppfinning':'Något nytt som människor har skapat.',
        'innovation':'En uppfinning som sprids och kommer till användning.',
        'instrument':'Ett redskap för att se, mäta eller undersöka.',
        'experiment':'Ett planerat försök där man prövar en idé.',
        'teori':'En förklaring som är prövad och stämmer med många iakttagelser.',
        'ekolod':'Ett instrument som mäter djup med hjälp av ljud och eko.',
        'seismometer':'Ett instrument som mäter skakningar i marken.'
      },
      antal: 8,
      spar: { 1: S1, 2: S2, 3: S3 },
      skriv: {
        uppgift: 'Den första lyckade vädersatelliten sköts upp 1960. Den fotograferade moln från rymden. I dag används satelliter, datorer och kunskap om luften för att göra väderprognoser.\n\nFörklara hur teknik och vetenskap hjälper varandra när vädret ska förutsägas. Skriv 6–8 meningar.',
        checklista: ['Jag har skrivit 6–8 meningar.','Jag har gett ett exempel på hur teknik ger ny kunskap.','Jag har gett ett exempel på hur kunskap ger bättre teknik.','Jag har använt ordet instrument.'],
        exempel: 'En satellit är ett instrument som ser moln från rymden. Med bilderna kan forskarna …',
        modell: {
          1: 'En satellit är ett instrument i rymden. Den tar bilder av moln över hela jorden. Med bilderna kan forskarna se hur stormar rör sig. Det är teknik som ger ny kunskap. Kunskapen används sedan i datorer. Datorerna räknar ut hur vädret blir i morgon. Då blir prognosen bättre.',
          2: 'Före satelliterna kunde man bara mäta vädret där det fanns människor eller fartyg. Satelliten är ett instrument som visar moln också över öppet hav. Då kunde forskarna följa en storm från början till slut och lära sig mer om hur den växer. Så gav tekniken ny kunskap. Kunskapen skrevs in i datorprogram som räknar på vind, tryck och temperatur. Programmen blev bättre teknik tack vare forskningen. När en prognos blir fel får forskarna dessutom en ny fråga att undersöka.',
          3: 'Väderprognosen visar att teknik och vetenskap är beroende av varandra. Kunskap om rörelse och raketer behövdes för att alls få upp en satellit. Väl i rymden blev den ett instrument som visade molnens mönster över hela hav. Mönstren gav forskarna nya förklaringar till hur stormar bildas. Förklaringarna blev till beräkningar, men de var så många att det krävdes snabbare datorer. Behovet i forskningen drev alltså på tekniken. Samtidigt räcker inte bilder och datorer ensamma, för någon måste avgöra varför en prognos blev fel. Det svaret kan leda till en ny sorts mätare på nästa satellit, och då börjar det om.'
        }
      }
    },
    'teknik-ak9-satelliter-navigering': {
      titel:'Satelliter och navigering',
      forklaring:[
        'Navigeringssatelliter går i banor ungefär 20 000 kilometer över jorden. De sänder hela tiden ut [[radiosignaler|radiosignal]] med exakt tid och var de själva är.',
        'En [[mottagare]], till exempel en mobil, lyssnar. Den mäter hur lång tid signalen har tagit och räknar ut avståndet till varje [[satellit]]. Tre avstånd ger platsen. En fjärde satellit behövs för att rätta mottagarens klocka.',
        'Systemet är globalt. Det finns fyra: GPS (USA), Galileo (EU), Glonass (Ryssland) och Beidou (Kina). Flyg, båtar, ambulanser och lantbruk har stor nytta av dem.',
        'Det finns [[begränsningar|begränsning]]: signalen är svag och når inte in i tunnlar. Höga hus kan ge fel plats. Det finns också risker: signalen kan [[störas|störning]], och då påverkas många på en gång. Därför behövs [[reserver|reserv]] som fungerar utan satelliter.',
        'Satelliten vet inte vem som lyssnar. Om din plats delas är det en app som gör det, via internet. Du kan själv välja i mobilen vilka appar som får se platsen.'
      ],
      exempel:{ titel:'Exempel: Hur långt bort är satelliten?', steg:[
        'Satelliten sänder: ”Klockan är exakt 12.00.” Mobilen tar emot signalen 0,08 sekunder senare.',
        'Signalen går 300 000 kilometer på en sekund.',
        'Avståndet är 300 000 · 0,08 = 24 000 kilometer. Mobilen finns alltså någonstans på det avståndet från satelliten.',
        'Slutsats: ett avstånd räcker inte. Med fler satelliter blir det bara en plats kvar som stämmer med alla.'] },
      ord:{ 'satellit':'En maskin som går i en bana runt jorden.', 'mottagare':'En apparat som tar emot signaler, till exempel en mobil.', 'radiosignal':'Ett meddelande som skickas med radiovågor. Går med ljusets hastighet.', 'position':'Platsen där något är.', 'atomur':'En mycket exakt klocka.', 'störning':'När något hindrar signalen eller gör den fel.', 'begränsning':'Något som tekniken inte klarar.', 'reserv':'Något man kan använda när det vanliga slutar fungera.', 'radar':'En apparat som sänder radiovågor och ser var de studsar.', 'brus':'Oordnade signaler som dränker det man vill höra.', 'sjökort':'En karta över havet för båtar.' },
      antal:8, spar:{ 1:SN1, 2:SN2, 3:SN3 },
      skriv:{
        uppgift:'Ett rederi vill att deras färjor bara ska använda satellitnavigering och ta bort sjökort och radar. Skriv ett svar till rederiet. Förklara kort hur satellitnavigering fungerar. Ge en fördel och en risk eller begränsning. Avsluta med ditt råd. Skriv 6–10 meningar.',
        checklista:['Jag förklarar hur mottagaren räknar ut platsen.','Jag ger en fördel.','Jag ger en risk eller en begränsning.','Jag avslutar med ett råd och ett skäl.','Jag har skrivit 6–10 meningar.'],
        exempel:'Satellitnavigering fungerar så att … En fördel är … Men …',
        modell:{
          1:'Satellitnavigering fungerar så att satelliter sänder ut tid och plats. Färjan tar emot signalerna och räknar ut hur långt bort satelliterna är. Då vet den var den är. En fördel är att det fungerar mitt på havet. Men signalen kan störas, och då vet färjan inte var den är. Mitt råd är att behålla sjökort och radar. Då finns det en reserv.',
          2:'Färjan tar emot radiosignaler från minst fyra satelliter. Den mäter hur lång tid signalerna har tagit och räknar ut avståndet till varje satellit. En fördel är att färjan får veta sin plats på några meter när, även på natten. En risk är att någon stör signalen. Då kan alla färjor i området tappa sin position samtidigt. Radar påverkas inte på samma sätt, för den sänder sina egna radiovågor. Mitt råd är därför att behålla radar och sjökort. Besättningen bör också öva på att använda dem.',
          3:'Satellitnavigering bygger på tid. Varje satellit sänder ut vad klockan är och var satelliten finns, och mottagaren räknar om tiden till ett avstånd. Med minst fyra satelliter går det att bestämma platsen och samtidigt rätta mottagarens klocka. Fördelen är att systemet fungerar på alla hav och i mörker. Signalen är dock svag när den når jorden, så den går att dränka med brus. Den går också att förfalska, och då visar skärmen en plats som verkar rätt men är fel. Det kan vara farligare än att signalen försvinner. Att byta till ett annat satellitsystem hjälper inte alltid, eftersom flera kan störas på en gång. Jag råder er att behålla radar och sjökort och att öva med dem ofta. En reserv är bara värd något om den fungerar på ett annat sätt och om någon kan använda den.'
        }
      }
    }
  }
});
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
