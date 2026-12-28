/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: beslutsfattande-och-politiska-ideer === */
/* Samhällskunskap åk 5: Beslutsfattande och politiska idéer. Fakta kontrollerade 2026-12-25. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const BACKEN = TEXT('Lampor vid pulkabacken (skriven för övningen)', 'I Älvsta blir det mörkt tidigt på vintern. Då går det inte att åka pulka efter skolan. Ines, 11 år, vill ha lampor vid backen.',
  'Älvsta tar emot medborgarförslag. Det är idéer från dem som bor i kommunen, även barn. Ines skriver ett förslag.', 'Jonna är anställd i kommunen. Jonna räknar ut att fyra lampor kostar 200 000 kronor.',
  'Politikerna i nämnden diskuterar. En vill ha lamporna direkt. En annan vill hellre laga en trasig gångväg. En tredje föreslår två lampor i år.', 'Sedan röstar de. Sju röstar för två lampor, och fyra röstar emot.', 'I november tänds de två lamporna.');
const TOMTEN = { figure: TEXT('Tomten vid sjön (skriven för övningen)', 'Vid sjön i Älvsta ligger en stor gräsplan. Många går med sina hundar där. Politikerna ska välja mellan två förslag.').figure
  + TABELL('Två förslag', ['','Bostäder','Park'], [['Vad?','60 lägenheter','ny park med scen'],['Pengar','ger 8 miljoner','kostar 3 miljoner'],['Gräsplanen','försvinner','blir kvar']]).figure };

const K1 = [
  V('En morgon är vattnet i kranen brunt i hela Älvsta. Vem har ansvar för att ordna det?', 'Kommunen',
    [['Regionen','Regionen har hand om sjukhus och vård. Är det ett sådant problem?'],['Riksdagen','Riksdagen stiftar lagar för hela landet. Vem sköter rören i Älvsta?']],
    ['Vem sköter det som finns nära där människor bor?','Tänk på rören under gatorna. Går de i en stad eller genom hela landet?'],
    'Kommunen ansvarar för vatten och avlopp. Därför är det kommunen som letar efter felet och berättar för invånarna.'),
  V('Ulla är 85 år och bor hemma. Ulla behöver hjälp att handla och städa. Vem kan ge den hjälpen?', 'Äldreomsorgen i kommunen',
    [['Sjukhuset i regionen','Är Ulla sjuk, eller behöver Ulla hjälp i sin vardag?'],['Polisen i staten','Har det hänt något brott hos Ulla?']],
    ['Vilken sorts hjälp är det Ulla behöver?','Skilj på vård när man är sjuk och hjälp i vardagen.'],
    'Kommunen ansvarar för äldreomsorgen. Den kan ge hjälp hemma eller en plats på ett äldreboende.'),
  V('Jonna är anställd i kommunen och ritar lekplatser. Bertil är politiker i kommunfullmäktige. Vad skiljer dem åt?', 'Bertil är vald av invånarna.',
    [['Jonna bestämmer över skatten.','Vem fattar beslut om pengarna, de anställda eller politikerna?'],['Bertil bygger sina egna lekplatser.','Vad är det politiker gör på sina möten?']],
    ['Hur har var och en fått sin uppgift?','En av dem kan bytas ut i ett val. Vem?'],
    'Politiker väljs i val och fattar beslut. De som är anställda kallas tjänstemän. De gör arbetet som politikerna har beslutat om.'),
  V('Maja arbetar och betalar kommunalskatt. Var i Älvsta kan man se vad skatten används till?', 'På skolan, där lärarna får lön',
    [['I affären, där mjölken får nytt pris','Vem bestämmer priset i en affär?'],['På banken, där Maja sparar pengar','Vems pengar ligger på Majas konto?']],
    ['Vad av det här sköter kommunen?','Kommunalskatten betalar sådant som alla har tillsammans.'],
    'Skatten går till det som kommunen ansvarar för. Skolan är en stor del. Affären och banken är företag.'),
  T('Politikerna i en grupp fattar kommunens viktigaste beslut. Invånarna röstar fram dem i val. Vad heter gruppen? Ordet börjar på kommun…', 'kommunfullmäktige', ['fullmäktige','kommunfullmäktig','kommunfullmäktiga','kommun fullmäktige','kommunfullmäktigen'],
    [['kommunstyrelsen','Kommunstyrelsen leder arbetet. Vad heter den större gruppen som väljs i valet?'],['kommunstyrelse','Kommunstyrelsen leder arbetet. Vad heter den större gruppen som väljs i valet?'],['riksdagen','Riksdagen beslutar för hela landet. Vad heter gruppen i kommunen?'],['regeringen','Regeringen styr landet. Vad heter gruppen i kommunen?']],
    ['Vad heter det möte där en kommuns politiker röstar?','Den andra delen av ordet börjar på full.'],
    'Gruppen heter kommunfullmäktige. Den kallas ofta bara fullmäktige.', 'Ordet har två delar. Den första är kommun. Vad kommer sedan?'),
  N('Det var val till kommunfullmäktige i september 2026. Det är val vart fjärde år. Vilket år är nästa val?', 2030,
    [[2027,'Det är året efter. Hur ofta är det val?'],[2029,'Räkna ett år i taget. Hur många steg har du tagit?'],[2031,'Räkna ett år i taget. Hur många steg har du tagit?'],[2034,'Det är också ett valår. Men finns det ett val före det?']],
    ['Hur många år går det mellan valen?','Börja på 2026 och räkna framåt ett år i taget.'],
    '2026 + 4 = 2030. Då får invånarna välja politiker igen.'),
  O('Lampan vid gångvägen i Älvsta är trasig. Ordna det som händer.', ['Bosse gör en anmälan på kommunens webbplats.','En person från kommunen byter lampan.','Bosse ser att lampan är trasig.'], 'CAB',
    ['Hur får kommunen veta att lampan är trasig?','Börja med det som Bosse märker.'],
    'Bosse ser felet (C), anmäler det (A), och kommunen lagar (B). Att anmäla fel är ett sätt att påverka sin kommun.', 'Kan kommunen laga något som ingen har berättat om?'),
  V('Enligt lag måste varje kommun ha ett bibliotek. En simhall är däremot frivillig. Vad betyder det för Älvsta?', 'Kommunen får själv välja om den vill ha simhall.',
    [['Kommunen får inte bygga någon simhall alls.','Betyder frivilligt att något är förbjudet?'],['Kommunen måste ha både simhall och bibliotek.','Vilken av de två sakerna står i lagen?']],
    ['Vad är skillnaden mellan ”måste” och ”frivillig”?','Läs den första meningen och den andra var för sig.'],
    'En del måste alla kommuner göra, till exempel ha skola och bibliotek. Annat väljer de själva. Därför kan kommuner se olika ut.'),
  V('Vad betalar Älvsta näst mest för, enligt diagrammet?', 'Omsorg',
    [['Skola','Hur lång är stapeln för skola jämfört med alla andra?'],['Vägar','Finns det någon stapel som är längre än den för vägar, men kortare än den längsta?']],
    ['Vilken stapel är längst?','Sätt fingret på den längsta stapeln. Leta sedan efter den som kommer därefter.'],
    'Skolan kostar 40 kronor av 100. Därefter kommer omsorgen med 30. Omsorg är hjälp till äldre och till andra som behöver stöd.',
    STAPLAR('Av 100 kr (skrivet för övningen)', 'kronor', 40, 10, [['Skola',40],['Omsorg',30],['Vägar',10],['Annat',20]]))
];
const K2 = [
  V('Vad är Jonnas uppgift när förslaget om lamporna kommer?', 'Att ta reda på fakta åt politikerna',
    [['Att bestämma om lamporna ska köpas','Vilka är det som röstar i texten?'],['Att övertyga Ines om att ändra sig','Säger texten att Jonna pratar med Ines?']],
    ['Vad gör Jonna i texten?','Skilj på den som räknar ut något och den som beslutar.'],
    'Jonna är tjänsteman. Jonna räknar ut vad lamporna kostar. Sedan är det politikerna i nämnden som röstar.', BACKEN),
  V('Ines får inte rösta i val. Hur kunde Ines ändå påverka?', 'Idén kom upp på politikernas möte.',
    [['Alla röstade precis som Ines ville.','Hur många lampor blev det till slut? Vad röstade de fyra?'],['Ines fick sitta med i nämnden.','Vad är det Ines gör i texten? Vilka är med och röstar?']],
    ['Vad hade hänt om Ines inte hade skrivit?','Att påverka är inte alltid att få allt man vill.'],
    'Politikerna diskuterade för att Ines hade skickat sitt förslag. Det blev två lampor. Ines påverkade, men bestämde inte själv.', BACKEN),
  V('Kommunfullmäktiges möten är öppna. Vem som helst får komma och lyssna. Varför är det bra för demokratin?', 'Invånarna kan se hur politikerna röstar.',
    [['Invånarna får rösta om allt på mötet.','Vad får besökarna göra på mötet, enligt texten?'],['Politikerna slipper förklara vad de tycker.','Är det enklare att gömma sig när andra lyssnar?']],
    ['Vad får man veta när man lyssnar på ett möte?','Tänk på nästa val. Vad vill man veta om politikerna då?'],
    'Den som lyssnar får veta vem som tycker vad. Då kan man välja politiker i nästa val. Det är bara politikerna som röstar på mötet.'),
  V('Två politiker i Älvsta är oense om skatten. Den ena vill höja den, och den andra vill sänka den. Vilket skäl passar för att sänka skatten?', '”Invånarna får mer pengar över.”',
    [['”Skolan får råd med fler lärare.”','Får kommunen mer eller mindre pengar när skatten sänks?'],['”Biblioteket kan ha öppet längre.”','Vem betalar för att biblioteket ska vara öppet?']],
    ['Vem får behålla pengarna när skatten blir lägre?','Pröva varje skäl: Behöver kommunen mer pengar för att det ska gå?'],
    'Med lägre skatt behåller invånarna mer av sin lön. Med högre skatt får kommunen mer pengar till skola och bibliotek. Människor väger de sakerna olika. Det är därför man röstar.'),
  N('Kommunfullmäktige i Älvsta har 41 politiker. Alla är på mötet och röstar ja eller nej. Hur många måste minst rösta ja för att ja ska få fler röster än nej?', 21,
    [[20,'Hur många röstar nej då? Vilken sida är störst?'],[22,'Det räcker. Men räcker det också med en röst mindre?'],[41,'Måste alla tycka lika? Pröva med några färre.'],[40,'Hur många skulle rösta nej då? Kan du ta bort fler?']],
    ['Vad är hälften av 41, ungefär?','Pröva dig fram. Räkna ut hur många som röstar nej och jämför.'],
    'Om 21 röstar ja röstar 20 nej. Då vinner ja. Den sida som har fler än hälften har en majoritet.'),
  V('Många barnfamiljer flyttar till Älvsta. Vad behöver kommunen planera för?', 'Fler platser i förskolan',
    [['Fler läkare på sjukhuset','Det kan behövas. Men är det kommunen eller regionen som sköter sjukhus?'],['Fler poliser i staden','Det kan behövas. Men är det kommunen eller staten som har hand om polisen?']],
    ['Vilket av de tre har kommunen ansvar för?','Kommun, region och stat har olika uppgifter. Pröva en i taget.'],
    'Förskola är kommunens ansvar. Regionen har hand om sjukhusen, och staten har hand om polisen.'),
  O('Älvsta behöver en ny förskola. Ordna det som händer.', ['Kommunfullmäktige röstar ja till förslaget.','De första barnen kommer till förskolan.','Tjänstemän räknar ut vad en förskola kostar.','En byggfirma bygger huset.'], 'CADB',
    ['Vad behöver politikerna veta innan de röstar?','Ingen bygger innan beslutet är fattat.'],
    'Först tar tjänstemännen fram fakta (C). Sedan röstar politikerna (A). Efter det byggs huset (D), och barnen kan komma (B).', 'Vad måste vara klart innan någon får börja bygga?'),
  V('Tre små kommuner har räddningstjänst tillsammans. De delar på brandbilar och personal. Vad är det troligaste skälet?', 'De kan hjälpa varandra och dela på kostnaden.',
    [['Staten säger nej till egna brandbilar.','Kommuner ansvarar för räddningstjänsten. Vem väljer då hur de gör?'],['De vill att regionen ska ta över ansvaret.','Vilka är det som samarbetar i texten?']],
    ['Vad kostar det att ha brandbilar och personal dygnet runt?','Tänk på vad små kommuner kan vinna på att samarbeta.'],
    'Kommunerna ansvarar för räddningstjänsten. Brandbilar och personal kostar mycket. Därför samarbetar många kommuner.'),
  V('Tim säger: ”Ordföranden i kommunstyrelsen bestämmer allt i kommunen.” Vad är fel?', 'De viktigaste besluten röstas fram i fullmäktige.',
    [['Ordföranden bestämmer bara om skolan i kommunen.','Är det en enda person som bestämmer om skolan?'],['Ordföranden får bara bestämma när det är valår.','Fattas det beslut också mellan valen?']],
    ['Hur fattas beslut när många ska vara med?','Hur många politiker är med och röstar när något viktigt ska avgöras?'],
    'Kommunstyrelsen leder arbetet, och ordföranden är viktig. Men de största besluten fattas av kommunfullmäktige. Där röstar många politiker.')
];
const K3 = [
  V('Vem kan bli mest besviken om politikerna väljer bostäderna?', 'Hundägare som använder gräsplanen',
    [['Familjer som letar efter lägenhet','Får de familjerna något av förslaget?'],['De som vill att kommunen får in pengar','Vilket av förslagen ger pengar?']],
    ['Vad händer med gräsplanen i förslaget?','Vem är det som använder platsen i dag?'],
    'Med bostäder försvinner gräsplanen. Familjer får nya hem och kommunen får pengar. Ett beslut är ofta bra för några och sämre för andra.', TOMTEN),
  V('En politiker vill ha parken och säger: ”Parken är bäst för alla.” Vilken mening hade varit mer ärlig?', '”Parken är bra för många, men den kostar pengar.”',
    [['”Parken är bra för alla, och den kostar ingenting.”','Vad står det på raden om pengar?'],['”Parken är bäst, för ingen vill ha lägenheter där.”','Vet vi det? Vad står det i texten?']],
    ['Finns det någon nackdel med parken i tabellen?','Ett ärligt argument visar också vad man väljer bort.'],
    'Parken har fördelar, men den kostar 3 miljoner och ger inga nya bostäder. Den som säger det också kan fortfarande tycka att parken är bäst.', TOMTEN),
  N('I Älvsta betalar man 20 kronor i skatt till kommunen för varje 100 kronor man tjänar. Till regionen betalar man 11 kronor. Sam tjänar 30 000 kronor. Hur många kronor går till kommunen?', 6000,
    [[9300,'Du har räknat med två skatter. Vilken frågar uppgiften efter?'],[3300,'Det är skatten till regionen. Vilken frågar uppgiften efter?'],[600,'Hur många hundralappar går det på 30 000? Räkna nollorna en gång till.'],[24000,'Det är vad som är kvar. Vad är det som går till kommunen?']],
    ['Hur många gånger får 100 plats i 30 000?','Räkna 20 kronor för varje hundralapp. Alla tal i uppgiften behövs inte.'],
    '30 000 / 100 = 300. 300 · 20 = 6 000 kronor. Skatten till regionen går bland annat till sjukvården.'),
  V('I Älvsta betalar man för vattnet efter hur mycket man använder. Skolan betalas med skatt av alla som tjänar pengar. Vilket är ett bra skäl för att skolan betalas så?', 'Alla barn ska kunna gå i skolan.',
    [['Skolan kostar nästan ingenting.','Tänk på lärare, lokaler och mat. Är det billigt?'],['Bara elever har nytta av skolan.','Vem behöver läkare, snickare och lärare när eleverna blir vuxna?']],
    ['Vad skulle hända om varje familj betalade för sin egen plats?','Fundera på vem som då kanske inte skulle få gå.'],
    'Om alla hjälps åt kan varje barn gå i skolan, oavsett vad familjen tjänar. Vatten betalas mest med en avgift. Den som använder mer betalar mer.'),
  V('På torsdag ska en nämnd i Älvsta besluta om en busshållplats ska flyttas. Agneta vill att den ska vara kvar. Vilket sätt når dem som bestämmer i tid?', 'Att mejla politikerna i nämnden i dag',
    [['Att rösta på några andra i nästa val','När är nästa val, före eller efter torsdag?'],['Att skriva till riksdagen i Stockholm','Vem är det som fattar beslutet om hållplatsen?']],
    ['Vem beslutar, och när?','Pröva två saker: Når det rätt personer? Hinner det fram?'],
    'Nämnden beslutar på torsdag. Då måste Agneta nå just de politikerna före mötet. Att rösta är viktigt, men det är för sent för den här frågan.'),
  V('En kommun med få invånare får in lite skatt. Då får den pengar från staten också. Vad är det bästa skälet för det?', 'Skolan ska vara bra var man än bor.',
    [['Staten vill äga skolorna på landet.','Ger man någon pengar för att äga deras skola?'],['Små kommuner behöver inte ha skola.','Vad säger lagen att alla kommuner måste ha?']],
    ['Vad måste alla kommuner klara, också de små?','Jämför ett barn i en liten kommun med ett barn i en stor. Vad ska vara lika?'],
    'Alla kommuner har samma ansvar, till exempel för skolan. Men de får in olika mycket skatt. Pengar från staten gör skillnaden mindre.'),
  V('Diagrammet visar hur många av 100 som röstade i två delar av Älvsta. Vilket problem kan det ge?', 'Politikerna får veta mindre om vad Söder vill.',
    [['Rösterna från Norr räknas två gånger var.','Hur mycket är en röst värd, oavsett var man bor?'],['De som bor i Söder får inte rösta nästa gång.','Kan man förlora sin rösträtt för att man inte röstade?']],
    ['I vilken del röstade färre?','Tänk på vad en röst berättar för politikerna.'],
    'Varje röst väger lika mycket. Men om färre röstar i Söder hörs deras åsikter mindre i valet. De kan ändå påverka på andra sätt.',
    STAPLAR('Röstade (skrivet för övningen)', 'av 100', 100, 20, [['Norr',80],['Söder',60]])),
  V('Före valet lovar en politiker i Älvsta en ny simhall, fler lärare och lägre skatt. Vilken fråga hjälper dig mest att pröva löftena?', '”Hur ska allt det betalas?”',
    [['”När är det val nästa gång?”','Vad får du veta om löftena genom det svaret?'],['”Hur djup blir simhallen?”','Hjälper svaret dig att förstå om alla tre löftena går ihop?']],
    ['Vad kostar pengar, och vad ger mindre pengar?','Lägg ihop löftena. Går de att göra samtidigt?'],
    'Simhall och lärare kostar pengar, men lägre skatt ger mindre pengar. Politikern kan ha ett svar, till exempel att spara på något annat. Därför är det bra att fråga.'),
  V('Tre elever har var sin idé. Vems idé ska skickas till kommunen?', 'Lovas idé, för kommunen sköter fritidsgården',
    [['Emmas idé, för kommunen sköter sjukhusen','Vem har hand om sjukvården?'],['Wilmers idé, för kommunen stiftar lagarna','Vilka stiftar lagar i Sverige?']],
    ['Vem bestämmer om det som varje elev vill ändra?','Kommun, region och stat har olika uppgifter. Para ihop en idé i taget.'],
    'Fritidsgården sköts av kommunen. Sjukhusen hör till regionen. Lagar stiftas av riksdagen. Den som skickar sin idé rätt får svar snabbare.',
    TABELL('Tre idéer', ['Elev','Idé'], [['Lova','Fritidsgården ska ha öppet på söndagar.'],['Emma','Sjukhuset ska ha ett större lekrum.'],['Wilmer','Alla ska ha cykelhjälm enligt lag, även vuxna.']]))
];

omrade({ arskurs:5, amne:'samhallskunskap', omrade:'beslutsfattande-och-politiska-ideer', namn:'Beslutsfattande och politiska idéer',
  vadKanDu:[
    { del:'samhallskunskap-ak5-kommunen', spar:1, uppgift:K1[1] }, { del:'samhallskunskap-ak5-kommunen', spar:1, uppgift:K1[4] },
    { del:'samhallskunskap-ak5-kommunen', spar:2, uppgift:K2[5] }, { del:'samhallskunskap-ak5-kommunen', spar:2, uppgift:K2[3] },
    { del:'samhallskunskap-ak5-kommunen', spar:3, uppgift:K3[4] }, { del:'samhallskunskap-ak5-kommunen', spar:3, uppgift:K3[7] }
  ],
  delar:{
    'samhallskunskap-ak5-kommunen': {
      titel:'Vad gör kommunen?',
      forklaring:[
        'Sverige har 290 [[kommuner|kommun]]. Kommunen ansvarar för mycket som finns nära dig: förskola, skola, äldreomsorg, bibliotek, vatten, sophämtning och räddningstjänst. [[Regionen]] har hand om sjukvården. [[Staten]] har hand om till exempel polisen.',
        'Mycket av det kommunen gör betalas med [[kommunalskatt]]. Den som tjänar pengar betalar en del av sin lön. En del saker, som vatten, betalas mest med avgifter.',
        'Vart fjärde år är det [[val]]. Då väljer invånarna [[politiker]] till [[kommunfullmäktige]]. De fattar de viktigaste [[besluten|beslut]]. Kommunstyrelsen och olika [[nämnder|nämnd]] leder arbetet. [[Tjänstemän]] gör det som är beslutat.',
        'Man måste vara 18 år för att rösta. Men också barn kan påverka. Man kan skriva till politiker, lämna förslag eller vara med i ett ungdomsråd. I en del kommuner kan man skicka in ett [[medborgarförslag]].'
      ],
      exempel:{ titel:'Exempel: Vem ska få idén?', steg:[
        'Några elever vill ha en bänk vid cykelvägen till skolan.',
        'Fråga först: Vem sköter platsen? Vägen är kommunens.',
        'Fråga sedan: Vem beslutar? Politikerna i nämnden som har hand om gator.',
        'Fråga till sist: Hur når man dem? Eleverna skriver ett brev med förslag och skäl.'] },
      ord:{ 'kommun':'Ett område med egna politiker som bestämmer om till exempel skola och bibliotek.', 'regionen':'Ett större område med många kommuner. Regionen ansvarar för sjukvården.', 'staten':'Det som är gemensamt för hela landet, till exempel riksdagen, regeringen och polisen.',
        'kommunalskatt':'En del av lönen som betalar det kommunen gör.', 'val':'När människor röstar fram politiker.', 'politiker':'En person som är vald att fatta beslut för andra.', 'kommunfullmäktige':'Politikerna som fattar de viktigaste besluten i kommunen. De väljs av invånarna.',
        'beslut':'När något bestäms.', 'nämnd':'En mindre grupp politiker som har hand om en sak, till exempel skolan.', 'tjänstemän':'De som är anställda i kommunen och gör arbetet. En av dem kallas tjänsteman.', 'medborgarförslag':'En idé som en invånare skickar till kommunens politiker. Alla kommuner har inte det.',
        'majoritet':'Mer än hälften.', 'omsorg':'Hjälp till äldre och till andra som behöver stöd i vardagen.', 'invånare':'De som bor på en plats.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Några elever vill ha en cykelpump vid skolan. Förklara hur idén kan bli verklighet i en kommun. Vem får veta om den, vem tar reda på fakta och vem beslutar? Skriv 4–7 meningar.',
        checklista:['Jag skriver hur eleverna berättar om sin idé.','Jag använder orden politiker och tjänstemän.','Jag skriver vem som beslutar.','Jag har skrivit 4–7 meningar.'],
        exempel:'Först kan eleverna … Sedan …',
        modell:{
          1:'Först skriver eleverna till kommunen. Sedan tar tjänstemän reda på vad en pump kostar. Efter det röstar politiker om idén. Säger de ja får skolan en pump.',
          2:'Eleverna skriver ett brev till politikerna i kommunen. I brevet förklarar de varför pumpen behövs. Kommunens tjänstemän räknar ut vad den kostar. Sedan diskuterar politikerna i en nämnd. De röstar, och flest röster vinner. Om det blir ja sätter kommunen upp pumpen.',
          3:'Barn får inte rösta i val, men de kan påverka ändå. Eleverna kan samla namn och skicka ett förslag till politikerna. Tjänstemän tar reda på vad pumpen kostar och var den kan stå. Sedan beslutar politikerna i en nämnd. De måste väga pumpen mot andra saker, för pengarna räcker inte till allt. Det kan bli nej, eller en pump på en annan plats. Då kan eleverna fråga varför och försöka igen.'
        }
      }
    }
  }
});

})();
/* === SLUT: beslutsfattande-och-politiska-ideer === */

/* === OMRÅDE: rattigheter-och-rattsskipning === */
/* Samhällskunskap åk 5: Rättigheter och rättsskipning. Fakta kontrollerade 2026-12-25. */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const ART = TABELL('Fyra artiklar (med egna ord)', ['Artikel','Handlar om'], [['7','rätt till ett namn'],['24','rätt till hälsa och vård'],['30','rätt till sitt språk och sin kultur'],['31','rätt till lek, vila och fritid']]);
const LAGRET = TEXT('Lägret på Björkö (skriven för övningen)', 'Tjugo barn är på sommarläger. Första kvällen samlar ledarna alla i ring.', '– Vad vill ni göra i veckan? frågar ledaren Hiba. Vi skriver upp allt.',
  'Barnen föreslår skattjakt, pannkakor och disko. Elvira räcker upp handen.', '– Kan vi bada mitt i natten?', 'Det blir tyst. Några ropar ja. Ledarna pratar med varandra en stund.',
  '– Vi har tänkt på det, säger Hiba. Det blir nej till nattbadet. I mörkret kan vi inte se om någon behöver hjälp. Men vi kan ha ett sent kvällsbad i poolen, när lamporna är tända. Vad säger ni om det?',
  'Elvira ser besviken ut. Sedan nickar Elvira.', '– Bara vi får ha pannkakor efteråt!');
const SPEL = TEXT('Mio och den nya kontakten (skriven för övningen)', 'Mio, 12 år, spelar ett spel på nätet. Där har Mio fått en ny kontakt. Kontakten skriver varje kväll och säger: ”Berätta inte för någon att vi pratar.”',
  'Mios pappa märker att Mio är tyst och orolig.', '– Är det något som har hänt? frågar pappa.', '– Det är mitt privata, säger Mio. Jag har rätt till privatliv!',
  'Pappa funderar. Mio har rätt i att det finns en sådan rättighet. Samtidigt har barn rätt att bli skyddade när något kan vara farligt. Och varför vill en okänd person att Mio ska hålla det hemligt?');

const K1 = [
  V('Ines ska opereras i örat. Läkaren berättar hur det går till. Sedan frågar läkaren vad Ines tycker och undrar. Vilken rättighet handlar det om?', 'Rätten att säga sin mening',
    [['Rätten att leka och ha fritid','Frågar läkaren om vad Ines gör på sin fritid?'],['Rätten till ett eget namn','Är det namnet som läkaren undrar över?']],
    ['Vad får Ines göra när läkaren frågar?','Läs den tredje meningen. Vad vill läkaren veta?'],
    'Barn har rätt att säga vad de tycker om sådant som rör dem. Vuxna ska lyssna på riktigt. Det gäller också på sjukhuset.'),
  V('En rättighet är något som alla barn ska ha. Vilket av det här är en rättighet enligt barnkonventionen?', 'Att få vård när man är sjuk',
    [['Att få en ny telefon varje år','Det kan man önska sig. Men behöver alla barn det för att må bra?'],['Att få slippa alla läxor','Det kan vara skönt. Men är det något som alla barn måste ha?']],
    ['Vad behöver alla barn för att leva och utvecklas?','Skilj på det man önskar sig och det man måste ha.'],
    'Vård är något alla barn behöver. Barnkonventionen säger att barn har rätt till hälsa och vård. En ny telefon är en önskan.'),
  N('Barnkonventionen gäller alla som inte har fyllt 18 år. Alva fyller 11 år i dag. Hur många år till gäller den för Alva?', 7,
    [[6,'Räkna uppåt från 11. Kom du hela vägen till 18?'],[8,'Räkna uppåt från 11. Gick du ett steg för långt?'],[29,'Du har lagt ihop talen. Vad frågar uppgiften efter?'],[18,'Då slutar den gälla. Hur lång tid är det dit från 11?']],
    ['Hur gammal är Alva när barnkonventionen slutar gälla?','Räkna hur många år det är från 11 till den åldern.'],
    '18 − 11 = 7. Om sju år fyller Alva 18 och är vuxen enligt lagen.'),
  V('Leo hinner inte med i skolan och behöver mer hjälp. Vem har ansvaret för att Leo får sin rätt till utbildning?', 'De vuxna på skolan',
    [['Leos kompisar i klassen','Kompisar kan vara snälla och hjälpa till. Men vems jobb är det?'],['Leo själv, som är elev','Kan ett barn se till att det finns lärare och tid?']],
    ['Vem kan ordna mer tid och fler lärare?','Fundera på vilka som har lovat att barn ska få sina rättigheter.'],
    'Det är alltid vuxna och samhället som har ansvaret för barns rättigheter. Leo får gärna säga till, men ansvaret är inte Leos.'),
  V('Ett bibliotek säger: ”Bara barn som är födda i Sverige får lånekort.” Vilken princip i barnkonventionen bryter det mot?', 'Alla barn har lika värde.',
    [['Barn har rätt till privatliv.','Läser någon barnens hemligheter här?'],['Barn har rätt till vila.','Handlar regeln om att barnen är trötta?']],
    ['Vilka barn får lånekort, och vilka får inte?','Vad är det som skiljer grupperna åt? Får man göra skillnad för det?'],
    'Regeln behandlar barn olika för var de är födda. Det är diskriminering. Barnkonventionen gäller lika för alla barn i landet.'),
  T('Nästan alla länder i världen är med i en organisation som arbetar för fred och rättigheter. Där skrevs barnkonventionen. Vad heter organisationen? Du får skriva förkortningen.', 'FN', ['Förenta nationerna','Förenta Nationerna','F.N.','UN','FN:s','United Nations'],
    [['EU','EU är ett samarbete i Europa. Vad heter organisationen för hela världen?'],['Unicef','Unicef arbetar för barn och är en del av något större. Vad heter det?'],['NATO','NATO är ett samarbete om försvar. Vad heter organisationen där nästan alla länder är med?']],
    ['Vilken organisation har nästan alla länder som medlemmar?','Förkortningen har två bokstäver.'],
    'Den heter FN, Förenta nationerna. FN sa ja till barnkonventionen år 1989.', 'Tänk på organisationen för hela världen. Hur förkortas den?'),
  O('En familj ska välja fritidsaktivitet till Samira. Ordna så att Samiras mening får betydelse.', ['De vuxna bestämmer och berättar varför.','Samira säger vad som låter roligt.','De vuxna berättar vilka aktiviteter som finns.'], 'CBA',
    ['Vad behöver Samira veta innan Samira kan tycka något?','Om de vuxna bestämmer först, vad händer då med Samiras mening?'],
    'Först får Samira veta vad som finns (C). Sedan säger Samira sin mening (B). Till sist bestämmer de vuxna och förklarar (A).', 'När måste Samira få prata för att det ska ha betydelse?'),
  V('Love skriver dagbok. Ett syskon tar boken och läser högt ur den för sina vänner. Vilken av Loves rättigheter handlar det om?', 'Rätten till privatliv',
    [['Rätten till utbildning','Handlar dagboken om skolan?'],['Rätten till fritid','Är problemet att Love inte får vara ledig?']],
    ['Vad är det som är Loves eget i berättelsen?','Tänk på vem som får bestämma om någon annan ska läsa en dagbok.'],
    'Barn har rätt till ett privatliv. Dagboken är Loves. Love kan be en vuxen om hjälp att få tillbaka den.'),
  V('En kommun vill ta bort den enda lekparken. Vilken artikel passar bäst för barnen att ta upp?', 'Artikel 31',
    [['Artikel 24','Vad handlar den artikeln om? Är det vården som ändras?'],['Artikel 7','Läs raden i tabellen. Handlar den om platser att vara på?']],
    ['Vad gör man i en lekpark?','Läs den högra kolumnen, en rad i taget.'],
    'Artikel 31 handlar om lek, vila och fritid. En artikel är en numrerad del av barnkonventionen.', ART)
];
const K2 = [
  V('Ledarna sa nej till nattbadet. Bröt de mot barnens rätt att säga sin mening?', 'Nej, de lyssnade och förklarade sitt svar.',
    [['Ja, barn har rätt att få som de vill.','Betyder rätten att säga vad man tycker att man alltid får bestämma?'],['Nej, barn får inte tycka något om faror.','Fick Elvira komma med sitt förslag? Var det fel att fråga?']],
    ['Vad gjorde ledarna innan de svarade?','Skilj på att bli lyssnad på och att få som man vill.'],
    'Barnen fick frågan, och ledarna tänkte på förslaget. De förklarade sitt nej och kom med en ny idé. Att bli lyssnad på är inte samma sak som att bestämma.', LAGRET),
  V('Vad vägde tyngst när ledarna sa nej till nattbadet?', 'Vad som är bäst för barnen',
    [['Vad som är roligast för barnen','Vilket förslag var några barn mest glada för? Blev det så?'],['Vad som är enklast för ledarna','Vilket skäl ger Hiba? Handlar det om ledarna?']],
    ['Vilket skäl ger Hiba för sitt nej?','Vad kan hända i mörkret, enligt Hiba?'],
    'Ledarna tänkte på säkerheten. Barnets bästa är en viktig princip i barnkonventionen. Vuxna ska tänka på den när de beslutar om barn.', LAGRET),
  V('Sverige lovade att följa barnkonventionen redan 1990. Den 1 januari 2020 blev den svensk lag. Vad ändrades då?', 'Domstolar ska följa den som andra lagar.',
    [['Barn i Sverige fick sina första rättigheter.','Fanns det inget löfte före 2020? Läs den första meningen.'],['Andra länder måste följa Sveriges lagar.','Gäller en svensk lag i till exempel Norge?']],
    ['Vad är skillnaden mellan ett löfte och en lag?','Vem använder lagen när människor är oense?'],
    'Löftet fanns redan. När konventionen blev lag måste domstolar och myndigheter följa den på samma sätt som andra svenska lagar.'),
  V('Tim är döv och ska se en teater med klassen. Teatern ordnar en tolk som visar allt på teckenspråk. Vilken tanke i barnkonventionen följer teatern?', 'Alla barn ska kunna vara med.',
    [['Alla barn ska få exakt samma sak.','Behöver de som hör också en tolk?'],['Alla barn ska få se teater.','Skulle Tim förstå pjäsen utan tolk? Räcker det att sitta i salongen?']],
    ['Vad skulle hända för Tim utan tolk?','Tänk på om lika värde alltid betyder likadan hjälp.'],
    'Barn med funktionsnedsättning har rätt att vara med på samma sätt som andra. Då behövs ibland något mer, till exempel en tolk.'),
  V('Elle är same och får lära sig samiska i skolan. Vilken rättighet hjälper till att skydda det?', 'Rätten till sitt språk och sin kultur',
    [['Rätten till vila och fritid','Är Elle ledig, eller lär sig Elle något?'],['Rätten att bestämma allt i sin skola','Handlar det om att Elle bestämmer allt själv?']],
    ['Vad är det Elle får lära sig?','Vad kan hända med ett språk om barnen inte får lära sig det?'],
    'Barn som hör till ett urfolk eller en minoritet har rätt till sitt språk och sin kultur. Samerna är ett urfolk.'),
  V('En kommun ändrar reglerna för fritids. Brevet till barnen är fullt av långa ord som ingen förstår. Vad bör kommunen göra?', 'Skriva ett brev som barnen kan förstå',
    [['Be barnen vänta tills de har blivit äldre','Hinner barnen då säga något om de nya reglerna?'],['Skicka samma brev en gång till','Blir orden mer begripliga andra gången?']],
    ['Vad behöver man förstå för att kunna säga sin mening?','Vad är felet: att brevet inte kom fram eller hur det var skrivet?'],
    'Barn har rätt till information som de förstår. Annars kan de inte säga vad de tycker. Det är de vuxna som ska göra texten begriplig.'),
  V('En skola frågade 20 elever efter ett möte om matsalen. Vad fungerade minst bra?', 'Att berätta vad som hände sedan',
    [['Att låta eleverna säga sin mening','Hur många av de 20 fick göra det?'],['Att bjuda in eleverna till mötet','Hur många av de 20 var med?']],
    ['Vilken rad har det lägsta talet?','Läs vad den raden handlar om. Vad fick eleverna inte veta?'],
    'Nästan alla fick prata, men bara 6 av 20 fick veta vad som bestämdes. Att lyssna på riktigt är också att berätta vad det ledde till.',
    TABELL('Mötet om matsalen (skrivet för övningen)', ['Fråga','Ja'], [['Var du med på mötet?','20'],['Fick du säga vad du tyckte?','18'],['Fick du veta vad som bestämdes?','6']])),
  O('Så blev barnkonventionen till och kom in i svensk lag. Ordna det som hände.', ['Barnkonventionen blir lag i Sverige.','FN säger ja till den färdiga texten.','Länder arbetar tillsammans med att skriva en text.','Sverige lovar att följa konventionen.'], 'CBDA',
    ['Kan ett land lova att följa en text som inte är klar?','Löftet kom före lagen i Sverige.'],
    'Länderna skriver (C). FN säger ja 1989 (B). Sverige lovar att följa den 1990 (D). År 2020 blir den lag här (A).', 'Vad måste finnas innan FN kan säga ja?'),
  V('Ola säger: ”Barnkonventionen är till för barn i fattiga länder.” Vad har Ola missat?', 'Den gäller alla barn, även i Sverige.',
    [['Den gäller bara barn som är sjuka.','Vilka barn har rätt att till exempel gå i skolan?'],['Den gäller bara barn här i Sverige.','Vilka var det som skrev konventionen, ett land eller många?']],
    ['Vilka är alla de barn som konventionen handlar om?','Tänk på privatliv, skola och lek. Behövs det bara i vissa länder?'],
    'Rättigheterna är samma för alla barn. Också i rika länder finns det barn som inte får det de har rätt till.')
];
const K3 = [
  V('Vilka två av Mios rättigheter möts i berättelsen?', 'Rätten till privatliv och rätten till skydd',
    [['Rätten till utbildning och rätten till fritid','Handlar det Mio och pappa pratar om skolan?'],['Rätten till ett namn och rätten till vård','Är Mio sjuk, eller är det något annat som oroar pappa?']],
    ['Vilken rättighet nämner Mio, och vilken tänker pappa på?','Läs det sista stycket. Vad har barn också rätt till?'],
    'Mio har rätt till privatliv. Barn har också rätt att bli skyddade mot sådant som kan vara farligt. Ibland måste vuxna väga två rättigheter mot varandra. Mio har inte gjort något fel.', SPEL),
  V('Vad kan pappa göra så att båda Mios rättigheter får betydelse?', 'Förklara sin oro och prata med Mio om kontakten',
    [['Läsa allt som Mio har skrivit utan att säga något','Vilken rättighet glömmer pappa då bort?'],['Låta Mio vara i fred och inte fråga något mer','Vilken rättighet glömmer pappa då bort?']],
    ['Vad blir det av skyddet i varje förslag, och vad blir det av privatlivet?','Pröva varje svar mot båda rättigheterna.'],
    'Pappa har ansvaret för att Mio är trygg, även om Mio inte vill prata. Men pappa gör det öppet. Mio har inte gjort något fel. Om någon vill att du håller en kontakt hemlig, berätta för en vuxen du litar på. Du kan också ringa BRIS, 116 111.', SPEL),
  V('Länderna måste med jämna mellanrum berätta för FN hur barn har det. Experter skriver sedan vad som behöver bli bättre. Vad är nyttan med det?', 'Alla kan se om ett land inte håller sitt löfte.',
    [['FN kan byta ut regeringen i ett land som gör fel.','Vad är det experterna gör, enligt texten?'],['Länderna behöver inte tänka på barn mellan gångerna.','När gäller rättigheterna, ibland eller alltid?']],
    ['Vad händer om ingen kontrollerar ett löfte?','Vad får andra veta när experterna har skrivit?'],
    'FN kan inte styra länderna. Men när bristerna skrivs ner kan alla se dem. Då blir det pinsamt att inte göra något, och människor i landet kan kräva förändring.'),
  V('Kommunen ska välja öppettider för fritidsgården. Vilket argument bygger på barnets bästa?', '”Barn behöver sova före en skoldag.”',
    [['”Flest barn röstade på förslag A.”','Det säger vad barnen tycker. Är det alltid samma sak som vad de mår bra av?'],['”Förslag B kostar minst pengar.”','Vem är det bra för?']],
    ['Vad betyder barnets bästa?','Leta efter argumentet som handlar om hur barn mår.'],
    'Barnets bästa handlar om vad barn mår bra av. Vad barnen själva tycker är också viktigt och ska vägas in. Kommunen får väga ihop allt och förklara sitt beslut.',
    TABELL('Två förslag (skrivet för övningen)', ['','Förslag A','Förslag B'], [['Vardagar','till 23','till 20'],['Lördagar','stängt','till 22'],['Barnens röster','34','21']])),
  V('En kommun vill veta vad barn tycker om en ny park. Den frågar bara dem som är med i elevrådet. Vilka riskerar kommunen att missa?', 'De som sällan säger något högt',
    [['De som redan är med i elevrådet','Vilka är det kommunen frågar?'],['De som har fyllt arton år','Är det barn eller vuxna kommunen vill höra?']],
    ['Vilka brukar vara med i ett elevråd?','Alla barn har rätt att säga sin mening. Vilka får inte frågan här?'],
    'Elevrådet är bra, men där finns bara några få. Kommunen kan också ha en enkät, bilder att rita på eller samtal i små grupper. Då hörs fler.'),
  V('En ledare på fritids säger: ”Bara de som har varit duktiga får gå ut och leka i dag.” Vad är problemet, om man tänker på barnkonventionen?', 'Lek är en rättighet och inte en belöning.',
    [['Barnen borde bestämma alla regler.','Säger konventionen att barn ska bestämma allt?'],['Lek är något som bara små barn har rätt till.','Vilka barn gäller konventionen för?']],
    ['Måste man göra något för att få en rättighet?','Jämför med vård. Ska bara duktiga barn få gå till läkaren?'],
    'Rättigheter behöver man inte förtjäna. Alla barn har rätt till lek och vila. Ledaren kan prata med den som har gjort fel på ett annat sätt.'),
  V('En kommun säger: ”Vi följer barnkonventionen.” Vilken uppgift visar det bäst?', '”Barnen fick frågan, och planen ändrades.”',
    [['”Vi har en affisch om FN i vårt stadshus.”','Vad blir annorlunda för barnen av en affisch?'],['”Vi har flest barn av alla kommuner här.”','Säger antalet barn något om hur de har det?']],
    ['Vad måste hända för att en rättighet ska märkas?','Skilj på att säga något och att göra något.'],
    'Det syns i vad kommunen gör. När barnens åsikter leder till en ändring har någon lyssnat på riktigt.'),
  V('Vuxna kan rösta i val. Det kan inte barn. Hur hänger det ihop med barns rätt att säga sin mening?', 'Den ger barn ett annat sätt att påverka.',
    [['Den ger barn rätt att rösta i nästa val.','Hur gammal måste man vara för att rösta?'],['Den gör att barn inte behöver följa lagar.','Handlar rättigheten om att slippa lagar?']],
    ['Vad kan vuxna göra som barn inte kan?','Om man inte får rösta, hur får politikerna då veta vad man tycker?'],
    'Beslut om skolor och parker påverkar barn. När barn inte får rösta är det viktigt att vuxna frågar och lyssnar.'),
  V('Barnombudsmannen är en myndighet. Den träffar barn, till exempel på sjukhus, och skriver till regeringen om vad barnen har berättat. Varför just till regeringen?', 'Regeringen kan föreslå nya lagar.',
    [['Regeringen arbetar på sjukhusen.','Vilka arbetar på sjukhus?'],['Regeringen fostrar alla barn.','Vilka har hand om barnen i vardagen?']],
    ['Vem kan ändra något som gäller i hela landet?','Tänk på vad regeringen gör som ett enda sjukhus inte kan göra.'],
    'Om många barn berättar om samma problem kan en lag eller regel behöva ändras. Regeringen föreslår lagar, och riksdagen beslutar om dem.')
];

const VL = 'samhallskunskap-ak5-varfor-lagar';
const L1 = [
  V('Vilket av det här är en lag i Sverige, alltså något som gäller i hela landet?', 'Man får inte köra bil när man är full.',
    [['Man ska ta av sig mössan vid matbordet.','Gäller det i hela landet, eller bestämmer varje familj?'],['Den som är yngst i spelet får börja.','Vilka är det som följer den regeln?']],
    ['Vad gäller för alla, var de än bor?','Vilken regel kan rädda liv i trafiken?'],
    'Lagen om alkohol och bilkörning gäller alla i Sverige. Den skyddar både den som kör och andra i trafiken. De andra är regler som en familj eller några vänner kan bestämma själva.'),
  T('Folket i Sverige röstar fram 349 personer. De beslutar om landets lagar. Vad kallas de tillsammans?', 'riksdagen', ['riksdag','riksdan','en riksdag','rikdagen','riksdagen i sverige'],
    [['regeringen','Regeringen kommer ofta med förslag. Vilka röstar om dem?'],['polisen','Polisen ser till att lagar följs. Vilka beslutar om dem?'],['kungen','Kungen bestämmer inte om lagar. Vilka har folket valt?']],
    ['De arbetar i ett stort hus i Stockholm.','Ordet börjar på riks-.'],
    'Det är riksdagen. Regeringen skriver de flesta förslagen, men riksdagen röstar och beslutar.', 'Vilka väljer folket vart fjärde år för att besluta om lagar?'),
  V('Alla bilar måste ha bromsar som fungerar. Vilket är det viktigaste skälet till den regeln?', 'Att skydda människor',
    [['Att bilar ska se likadana ut','Syns det på en bil om bromsarna fungerar?'],['Att fler ska köpa bil','Hjälper regeln affären, eller hjälper den dem som går över gatan?']],
    ['Vad kan hända om bromsarna inte fungerar?','Tänk på den som går över gatan.'],
    'Regeln skyddar den som sitter i bilen och alla runt omkring. Många lagar finns just för att skydda människor.'),
  V('Vem tar emot en anmälan när någon har fått sin moped stulen?', 'Polisen',
    [['Domstolen','Domstolen kommer in senare. Vem börjar ta reda på vad som har hänt?'],['Kommunen','Kommunen sköter till exempel skolor och parker. Vem arbetar med brott?']],
    ['Vem tar reda på vad som har hänt?','Vem kan man ringa på telefonnummer 114 14?'],
    'Man anmäler till polisen, som sedan utreder. På 114 14 når man polisen när det inte är bråttom. Vid fara ringer man 112.'),
  T('En person har kört för fort. Straffet blir att betala pengar till staten. Vad kallas straffet?', 'böter', ['bot','boter','böterna','en bot','böte','penningböter'],
    [['skatt','Skatt betalar man utan att ha gjort något fel. Vad kallas det när det är ett straff?'],['skadestånd','De pengarna går till den som har blivit utsatt. Vad heter straffet där pengarna går till staten?']],
    ['Ordet börjar på bö-.','Det är ett vanligare straff än fängelse.'],
    'Straffet heter böter. Hur mycket man ska betala beror på vad man har gjort och ibland på vad man tjänar.', 'Vad kallas ett straff där man betalar pengar? Ordet börjar på bö-.'),
  V('Hanna hittar en plånbok på en bänk i parken. Vad ska Hanna göra?', 'Lämna den till polisen eller till ägaren',
    [['Ta hand om pengarna och lämna resten','Vems är pengarna?'],['Ta den, för den som hittar något får behålla det','Slutar plånboken att vara någons bara för att den ligger på en bänk?']],
    ['Vem saknar plånboken?','Vad skulle du själv vilja att den som hittade din sak gjorde?'],
    'Den som hittar något ska lämna det till ägaren eller polisen. Om ägaren får tillbaka sin sak kan den som hittade den ofta få hittelön.'),
  V('I skolans ordningsregler står det: ”Vi springer inte i matsalen.” Varför är det inte en lag?', 'Regeln gäller bara på den skolan.',
    [['Regeln är inte viktig för någon.','Vad kan hända om många springer med varm mat?'],['Regeln står på ett papper.','Skrivs inte lagar också ner?']],
    ['Var gäller regeln, och var gäller den inte?','Vilka har bestämt den?'],
    'Skolans regler gäller på skolan, och en lag gäller i hela landet. Båda är till för att det ska fungera när många är tillsammans.'),
  O('Någon har krossat fönstret i en butik. Ordna det som händer.', ['Domstolen bestämmer om någon ska dömas.','Butikens ägare anmäler till polisen.','Polisen tar reda på vad som har hänt.'], 'BCA',
    ['Hur får polisen veta att något har hänt?','Vad behöver domstolen veta för att kunna bestämma?'],
    'Ägaren anmäler (B), polisen utreder (C) och domstolen bestämmer (A). Alla brott leder inte till en rättegång. Ibland går det inte att ta reda på vem som gjorde det.', 'Vad måste hända före rättegången för att domstolen ska veta vad som har hänt?'),
  N('I Sverige kom det en regel om bilbälte i framsätet 1975. År 1986 kom regeln för vuxna i baksätet. Hur många år senare var det?', 11,
    [[9,'Räkna uppåt från 1975. Hur långt är det till 1986?'],[10,'Du är nära. Vilket år är det tio år efter 1975?'],[12,'Räkna uppåt från 1975. Gick du ett steg för långt?']],
    ['Börja på 1975. Vilket år är det tio år senare?','Tio år senare är det 1985. Hur mycket är kvar till 1986?'],
    '1986 − 1975 = 11. Regler kan ändras när man lär sig mer. När man såg att bältet räddade liv i framsätet blev det dags för baksätet.')
];
const L2 = [
  V('Två grannar vill båda ha äpplena från ett träd som står mitt emellan deras tomter. Vad kan lagar hjälpa till med här?', 'Att lösa bråket så att det blir rättvist',
    [['Att ge äpplena till den som ropar högst','Får den som är tystare då samma chans?'],['Att bestämma vilka äpplen som smakar bäst','Är det smaken de är oense om?']],
    ['Vad är de två oense om?','Hur kan man bestämma så att samma sak gäller för båda?'],
    'När det finns en lag kan man titta efter vad som gäller. Då behöver inte den starkaste eller den som skriker mest vinna.'),
  V('Isak, 10 år, cyklar till skolan. I Sverige måste den som är under 15 år ha cykelhjälm. Isaks syster Klara är 16 år. Vad gäller för dem?', 'Isak måste ha hjälm, men Klara får välja.',
    [['Båda måste ha hjälm, för de är syskon.','Handlar regeln om familjen eller om åldern?'],['Ingen måste ha hjälm på väg till skolan.','Säger regeln något om vart man cyklar?']],
    ['Vilken ålder står i regeln?','Är 16 mer eller mindre än 15?'],
    'Regeln gäller den som är under 15 år. Hjälmen skyddar huvudet lika bra på en 16-åring, så det är klokt att ha den ändå. Barn får inte böter om de glömmer hjälmen.'),
  V('Vad är skillnaden mellan böter och skadestånd?', 'Böter går till staten, och skadestånd går till den som är utsatt.',
    [['Böter går till den som är utsatt, och skadestånd går till polisen.','Vilket av orden innehåller ordet skada? Vem har fått skadan?'],['Det finns ingen skillnad, för båda orden betyder att betala skatt.','Betalar alla det här, eller bara den som har gjort något?']],
    ['Titta på ordet skadestånd. Vem har fått en skada?','Vilket av dem är ett straff?'],
    'Böter är ett straff. Skadestånd ska ersätta det som har gått sönder eller blivit fel. Samma person kan behöva betala båda.'),
  N('En domstol bestämmer att Alex ska betala 40 dagsböter på 50 kronor. Då betalar Alex 50 kronor 40 gånger om. Hur många kronor blir det?', 2000,
    [[90,'Du har lagt ihop talen. Vad blir 50 kronor 40 gånger om?'],[200,'Kontrollera nollorna. Vad är 40 gånger 5, och vad är 40 gånger 50?'],[20000,'Kontrollera nollorna. Vad är 40 gånger 50?']],
    ['Vilket räknesätt passar till ”40 gånger om”?','4 · 5 är 20. Hur många nollor ska du sätta till?'],
    '40 · 50 = 2 000 kronor. Summan för varje dag beror på hur mycket man tjänar. Då känns straffet ungefär lika mycket för den som är rik och den som inte är det.'),
  V('Nova är 9 år och har tagit godis i en affär utan att betala. Vad händer troligen?', 'Vuxna pratar med Nova om vad som har hänt.',
    [['En domstol dömer Nova till fängelse.','Kan ett barn på 9 år dömas till straff?'],['Ingen gör någonting, för Nova är ett barn.','Bryr sig de vuxna om att Nova har gjort fel?']],
    ['Vad behöver ett barn som har gjort fel?','Skilj på att få ett straff och att få hjälp att göra rätt.'],
    'Den som är 9 år kan inte dömas till straff. Men det är ändå fel att ta något. Affären kan ringa hem, och ibland pratar socialtjänsten med familjen. Den vill hjälpa och inte straffa.'),
  V('Stölden påverkar också någon som varken stal kassan eller blev av med den. Hur?', 'Morfar vågar inte gå ut på kvällen.',
    [['Kiosken måste köpa en ny kassa.','Vem blev av med kassan?'],['Den som stal får betala böter.','Var den personen där när det hände?']],
    ['Vilka personer finns i texten? Vem har inget med kiosken att göra?','Leta efter någon som känner något när den hör vad som har hänt.'],
    'Ett brott kan göra även andra oroliga. Därför säger man att brott påverkar hela samhället, inte bara den som blir utsatt.',
    TEXT('Kassan i kiosken (skriven för övningen)', 'En natt stjäl någon kassan i en kiosk. Kiosken måste köpa en ny. Polisen hittar personen, som får böter.', 'Morfar läser om det i tidningen. – Jag går inte ut på kvällen längre, säger morfar.')),
  O('En ny lag blir till. Ordna det som händer.', ['Riksdagen röstar och säger ja.','Regeringen lämnar ett förslag till riksdagen.','Lagen börjar gälla för alla.','Politiker i riksdagen läser och diskuterar förslaget.'], 'BDAC',
    ['Vad behövs innan någon kan diskutera?','Kan lagen börja gälla innan någon har röstat?'],
    'Regeringen lämnar ett förslag (B), det diskuteras (D), riksdagen röstar (A) och lagen börjar gälla (C). Det tar ofta lång tid, för många ska få säga vad de tycker.', 'Vad måste politikerna ha framför sig för att kunna diskutera? När kan de rösta?'),
  T('I Sverige gäller samma lagar för en minister som för en bagare. Vilket ord saknas? ”Alla är ___ inför lagen.”', 'lika', ['jämlika','likadana','lika värda','likvärdiga','lika.'],
    [['samma','Du tänker rätt. Vilket ord passar i meningen ”Alla är … inför lagen”?'],['olika','Det är tvärtom. Vad blir det om du tar bort början av ordet?']],
    ['Ordet har fyra bokstäver.','Vad är motsatsen till olika?'],
    'Alla är lika inför lagen. Det betyder att den som är rik, känd eller har makt ska dömas på samma sätt som andra.', 'Vad är motsatsen till olika?'),
  V('En stad har en regel: ”Alla måste åka tåg till jobbet.” Tågen går bara i ena halvan av staden. Vad är problemet med regeln?', 'En del människor kan inte följa den.',
    [['Den gäller bara för några få människor i staden.','Vilka säger regeln att den gäller för?'],['Den säger inte vad man ska göra.','Vad står det att man måste göra?']],
    ['Hur gör den som bor där det inte går några tåg?','Är regeln rättvis för båda halvorna av staden?'],
    'En bra regel ska gå att följa. Annars gör människor fel fast de vill göra rätt. Därför frågar man många innan en ny lag blir till.')
];
const L3 = [
  V('I en stad får man spela musik i parken hela natten i juni. Den 1 juli börjar en ny lag gälla: ingen hög musik efter klockan 23. Tuva spelade hög musik en natt i juni. Kan Tuva straffas?', 'Nej, för då var det inte förbjudet.',
    [['Ja, för nu är det förbjudet.','Vad gällde den natten när Tuva spelade?'],['Ja, för Tuva borde ha gissat att det skulle komma en ny lag.','Kan man följa en lag som inte finns än?']],
    ['Jämför dagen när Tuva spelade med dagen när lagen började gälla.','Vad kunde Tuva veta i juni?'],
    'Ingen får straffas för något som inte var brottsligt när det gjordes. Så står det i regeringsformen, en av Sveriges grundlagar. Annars skulle man aldrig kunna vara trygg.'),
  V('Vad är Edda och Frank oense om?', 'Hur man bäst får folk att sluta köra för fort',
    [['Om det är farligt att köra för fort','Vad säger båda om farten vid skolan?'],['Om barn ska få gå själva till skolan','Säger någon av dem något om det?']],
    ['Vad vill båda uppnå?','Titta på vad de föreslår. Vad är det som är olika?'],
    'Båda vill att bilarna ska köra långsammare. Edda tror på högre böter och Frank på att bygga om vägen. Det finns ofta flera sätt att lösa ett problem.',
    TEXT('Två röster (skrivna för övningen)', 'Edda: ”Bilarna kör för fort vid skolan. Det är farligt. Höj böterna!”', 'Frank: ”Bilarna kör för fort vid skolan. Det är farligt. Bygg ett gupp på vägen!”')),
  V('Tabellen visar hur många som körde för fort på en väg. Den 1 maj kom en ny fartkamera. Vad kan man säga säkert?', 'Färre körde för fort efter den 1 maj.',
    [['Kameran är det enda som fick folk att sakta ner.','Kan något annat ha hänt samtidigt, till exempel ett vägarbete?'],['Ingen kör för fort där längre.','Vilket tal står det vid juni?']],
    ['Vad står det i tabellen, och vad är en gissning?','Jämför talen före och efter den 1 maj.'],
    'Tabellen visar att det blev färre, från 80 till 25. Kameran är en trolig orsak, men tabellen kan inte bevisa det. Man kan jämföra med en väg som inte har någon kamera.',
    TABELL('Bilar som körde för fort på en dag (påhittade siffror)', ['Månad','Antal bilar'], [['Mars','80'],['April','76'],['Maj','31'],['Juni','25']])),
  V('En lag säger: ”Det är förbjudet att störa.” Varför är den lagen inte bra skriven?', 'Man vet inte vad som räknas som att störa.',
    [['Den är för kort, för lagar måste vara långa.','Är det längden som gör att man förstår en lag?'],['Den borde bara gälla dem som stör ofta.','Vet man då vad som är förbjudet?']],
    ['Stör den som skrattar? Den som borrar i väggen?','Kan två personer tolka lagen på olika sätt?'],
    'En lag behöver vara tydlig, så att alla kan veta vad som gäller. Bättre är till exempel: ”Det är förbjudet att spela hög musik ute efter klockan 23.”'),
  V('I ett påhittat land skriver kungen alla lagar själv. Lagarna gäller inte kungen. Vad är det största problemet för folket?', 'Kungen kan göra fel utan att någon kan stoppa det.',
    [['Kungen får mycket att göra och blir trött.','Vem är det mest synd om: kungen eller den som inte får vara med och bestämma?'],['Kungen måste lära sig att skriva långa och krångliga texter.','Är det folkets problem eller kungens?']],
    ['Vad händer om kungen tar något från en bonde?','Vem kan säga nej till kungen?'],
    'När den som har makt slipper följa lagen kan andra inte känna sig trygga. I Sverige måste alla följa lagarna, också statsministern och kungen. Undantaget är att kungen inte kan åtalas så länge den är kung.'),
  N('En skola har 200 elever. Före den nya cykelbanan kom 90 med cykel. Efteråt är det 60 procent som cyklar. Hur många fler elever är det som cyklar nu?', 30,
    [[120,'Så många cyklar nu. Hur många fler är det än förut?'],[60,'Det är procenten. Hur många elever är 60 procent av 200?'],[210,'Du har lagt ihop talen. Hur stor är skillnaden?']],
    ['Räkna först ut 60 procent av 200.','10 procent av 200 är 20. Hur mycket är 60 procent?'],
    '60 procent av 200 är 120, och 120 − 90 = 30. Man kan få folk att göra något på flera sätt. Ibland hjälper en lag, och ibland räcker det att göra det enklare att välja rätt.'),
  T('Förr fick man röka på restauranger i Sverige. År 2005 blev det förbjudet. Vilket ord passar? ”En lag behöver inte vara likadan för alltid. När samhället får ny kunskap kan riksdagen ___ den.”', 'ändra', ['ändra på','andra','ändrar','förändra','byta','byta ut','uppdatera','göra om'],
    [['bryta','Den som bryter mot en lag gör fel. Vad gör riksdagen när den vill att lagen ska bli annorlunda?'],['följa','Alla ska följa lagen. Vad gör riksdagen när lagen behöver bli annorlunda?']],
    ['Vad gör man med en text som behöver bli annorlunda?','Ordet börjar på bokstaven ä.'],
    'Riksdagen kan ändra lagar. När man visste mer om hur farlig röken är för dem som arbetar på restauranger ändrades lagen.', 'Vad gjorde riksdagen med lagen 2005, så att den blev annorlunda?'),
  O('Så här kan ett bråk växa när det inte finns några lagar. Exemplet är påhittat. Ordna händelserna.', ['Till slut vågar ingen på gatan prata med sina grannar.','Beata målar grannens staket grönt utan att fråga.','Grannen blir arg och klipper ner Beatas buskar.','Fler på gatan väljer sida och börjar hämnas på varandra.'], 'BCDA',
    ['Vad är det allra första som händer?','Varför klipper grannen ner buskarna?'],
    'Beata målar (B), grannen hämnas (C), fler blir indragna (D) och till slut vågar ingen prata (A). Med lagar kan någon utanför bråket avgöra vad som gäller. Då slutar det tidigare.', 'Vad gör en granne arg i början? Och hur många är med i bråket på slutet?'),
  V('En person på 30 år och ett barn på 10 år har båda målat på en vägg som inte är deras. Bara den vuxna kan få ett straff. Vad är det bästa skälet till skillnaden?', 'Barn förstår inte alltid vad det de gör leder till.',
    [['Det är billigare att tvätta bort det barnet har målat.','Beror kostnaden på vem som har målat?'],['Barn får göra vad de vill tills de fyller 18 år.','Är det tillåtet för barnet att måla på väggen?']],
    ['Vad kan en vuxen som ett barn fortfarande håller på att lära sig?','Vad hjälper ett barn mest: straff eller stöd?'],
    'Det är lika fel att måla på väggen, men ett barn kan inte ta lika stort ansvar som en vuxen. Vuxna och socialtjänsten ska hjälpa barnet att göra rätt. Familjen kan ändå få betala för skadan.')
];

omrade({ arskurs:5, amne:'samhallskunskap', omrade:'rattigheter-och-rattsskipning', namn:'Rättigheter och rättsskipning',
  vadKanDu:[
    { del:'samhallskunskap-ak5-barnkonventionen', spar:1, uppgift:K1[1] }, { del:VL, spar:1, uppgift:L1[0] },
    { del:'samhallskunskap-ak5-barnkonventionen', spar:1, uppgift:K1[4] }, { del:VL, spar:1, uppgift:L1[3] },
    { del:'samhallskunskap-ak5-barnkonventionen', spar:2, uppgift:K2[2] }, { del:VL, spar:2, uppgift:L2[2] },
    { del:'samhallskunskap-ak5-barnkonventionen', spar:3, uppgift:K3[3] }, { del:VL, spar:3, uppgift:L3[3] }
  ],
  delar:{
    'samhallskunskap-ak5-barnkonventionen': {
      titel:'Barnkonventionen',
      forklaring:[
        '[[Barnkonventionen]] är en överenskommelse om barns [[rättigheter|rättighet]]. [[FN]] sa ja till den 1989. Den har 54 [[artiklar|artikel]] och gäller alla under 18 år. Sedan 2020 är den lag i Sverige.',
        'Fyra tankar är viktigast. Alla barn har lika värde, och ingen får [[diskrimineras|diskriminering]]. Vuxna ska tänka på [[barnets bästa]]. Barn har rätt till liv och utveckling. Barn har rätt att säga sin mening och bli lyssnade på.',
        'Att säga sin mening är inte samma sak som att alltid få bestämma. Vuxna ska lyssna, tänka på vad som är bäst för barnet och förklara sitt beslut.',
        'Det är vuxna och samhället som har ansvaret, aldrig barnet. Om du eller någon annan har det jobbigt: berätta för en vuxen som du litar på. Du kan också ringa [[BRIS]] på 116 111.'
      ],
      exempel:{ titel:'Exempel: Vilken rättighet handlar det om?', steg:[
        'Ett barn har fötts. Föräldrarna väljer namnet Melker, och namnet skrivs in hos Skatteverket.',
        'Fråga först: Vad får barnet? Ett namn, och samhället vet att barnet finns.',
        'Fråga sedan: Varför är det viktigt? Den som är inskriven kan få vård och en plats i skolan.',
        'Då handlar det om artikel 7: rätten till ett namn.'] },
      ord:{ 'barnkonventionen':'En överenskommelse mellan länder om vilka rättigheter alla barn har.', 'rättighet':'Något som alla ska ha och som man inte behöver förtjäna.', 'fn':'Förenta nationerna. Nästan alla länder i världen är med.', 'artikel':'En numrerad del i en överenskommelse eller lag.',
        'diskriminering':'När någon behandlas sämre för till exempel språk, kön eller religion.', 'barnets bästa':'Det som är bäst för barnet. Vuxna ska tänka på det när de beslutar om barn.', 'bris':'En organisation som barn och unga under 18 år kan ringa, chatta med eller mejla.',
        'domstol':'En plats där det avgörs vad som gäller enligt lagen.', 'myndighet':'En del av staten eller kommunen med ett särskilt ansvar.', 'urfolk':'Ett folk som fanns på en plats innan dagens gränser drogs. Samerna är ett urfolk.', 'privatliv':'Det som är ens eget och som andra inte får läsa eller sprida.', 'princip':'En viktig tanke som andra regler bygger på.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En kommun ska bygga ett nytt bibliotek. Förklara hur kommunen kan följa barnkonventionen. Ta med två rättigheter eller principer. Skriv 4–7 meningar.',
        checklista:['Jag skriver om två rättigheter eller principer.','Jag ger exempel på vad kommunen kan göra.','Jag skriver att det är vuxna som har ansvaret.','Jag har skrivit 4–7 meningar.'],
        exempel:'Barn har rätt att … Därför kan kommunen …',
        modell:{
          1:'Barn har rätt att säga sin mening. Därför kan kommunen fråga barn vad de vill ha. Alla barn har lika värde. Därför ska alla kunna komma in i huset. De vuxna i kommunen har ansvaret för det.',
          2:'Barn har rätt att säga sin mening. Kommunen kan bjuda in elever innan huset ritas. Alla barn har också lika värde. Därför behövs en hiss och böcker på flera språk. Kommunen kan inte säga ja till allt, men den ska förklara varför. Det är de vuxna som har ansvaret för att det blir så.',
          3:'Kommunen bör fråga barn tidigt, för de har rätt att säga sin mening. Det räcker inte att fråga några få, för då hörs bara de som vågar prata. Kommunen kan ha en enkät i alla skolor. Den ska också tänka på barnets bästa. Om barnen vill ha öppet till midnatt kan de vuxna säga nej, men då ska de förklara varför. Efteråt ska barnen få veta vad deras svar ledde till. De vuxna i kommunen har ansvaret, inte barnen.'
        }
      }
    },
    [VL]: {
      titel:'Varför har vi lagar?',
      forklaring:[
        'En [[lag]] är en regel som [[riksdagen]] har beslutat. Den gäller alla i hela landet. Andra regler gäller bara på en viss plats, till exempel skolans ordningsregler.',
        'Vi har lagar av flera skäl. De skyddar människor. De gör att samma sak gäller för alla. De hjälper oss också att lösa bråk, så att det inte är den starkaste som bestämmer.',
        'Den som bryter mot en lag begår ett [[brott]] och kan få ett [[straff]], till exempel [[böter]] eller fängelse. Polisen tar reda på vad som har hänt. En [[domstol]] bestämmer om någon ska [[dömas|döma]]. Den utsatta kan få [[skadestånd]].',
        'Den som är under 15 år får nästan aldrig straff. Om ett barn har begått ett brott kan [[socialtjänsten]] hjälpa barnet och familjen.',
        'Ett brott påverkar många, till exempel den som blir utsatt, familjen och andra som blir oroliga. Har du varit med om något? Berätta för en vuxen som du litar på eller ring Bris på 116 111.'
      ],
      exempel:{ titel:'Exempel: Varför finns den här regeln?', steg:[
        'I Sverige måste den som cyklar i mörker ha lampa på cykeln.',
        'Fråga först: Vad kan hända utan regeln? Bilister ser inte den som cyklar.',
        'Fråga sedan: Vem skyddas? Den som cyklar, men också de som går eller kör på samma väg.',
        'Fråga till sist: Vad händer om någon bryter mot den? En vuxen kan få böter.',
        'Slutsats: Regeln finns för att skydda människor.'] },
      ord:{ 'lag':'En regel som riksdagen har beslutat och som gäller alla i landet.', 'riksdagen':'De som folket har valt för att besluta om lagar.', 'brott':'Något som är förbjudet i lagen.', 'straff':'Det en domstol kan bestämma när någon har begått ett brott, till exempel böter.', 'böter':'Ett straff där man ska betala pengar till staten.', 'domstol':'En plats där det bestäms om någon har begått ett brott och vad straffet blir.', 'döma':'När en domstol bestämmer att någon har begått ett brott och vad straffet blir.', 'skyldig':'Den som har gjort det som är förbjudet.', 'skadestånd':'Pengar till den som har blivit utsatt.', 'socialtjänsten':'De i kommunen som ska hjälpa barn och familjer.',
        'regeringen':'De som styr landet och föreslår nya lagar.', 'minister':'En person som är med i regeringen.', 'hittelön':'En belöning till den som lämnar tillbaka något.', 'dagsböter':'Böter där summan beror på hur mycket man tjänar.', 'anmäla':'Att berätta för polisen om ett brott.', 'grundlag':'De viktigaste lagarna i ett land.', 'åtala':'Att låta en domstol pröva om någon har begått ett brott.' },
      antal:8, spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{
        uppgift:'I det påhittade landet Solien säljs leksaker som går sönder så att små barn kan sätta delar i halsen. Där finns ingen lag om leksaker. Skriv ett förslag till en lag. Förklara varför den behövs, vem den skyddar och vad som ska hända om någon bryter mot den. Skriv 4–7 meningar.',
        checklista:['Jag skriver tydligt vad lagen säger.','Jag förklarar varför lagen behövs och vem den skyddar.','Jag skriver vad som händer om någon bryter mot den.','Jag har skrivit 4–7 meningar.'],
        exempel:'Min lag säger att … Den behövs för att … Den skyddar … Den som bryter mot lagen …',
        modell:{
          1:'Min lag säger att leksaker för små barn inte får ha lösa smådelar. Den behövs för att barn kan sätta delarna i halsen. Lagen skyddar de minsta barnen. Den som säljer farliga leksaker ska betala böter.',
          2:'Min lag säger att alla leksaker ska provas innan de säljs. De får inte gå sönder i små bitar. Lagen behövs för att föräldrar inte kan se i affären om en leksak håller. Den skyddar små barn, som gärna stoppar saker i munnen. Lagen gäller alla affärer, både stora och små. Den som bryter mot lagen får böter och måste ta tillbaka leksakerna.',
          3:'Min lag säger att leksaker för barn under tre år ska vara hela och utan lösa smådelar. Den är tydlig, för den säger vilka leksaker och vilken ålder det gäller. Lagen skyddar små barn, som inte själva förstår faran. Den är också bra för affärer som gör rätt, för då gäller samma sak för alla. Den som bryter mot lagen ska betala böter. Har ett barn blivit skadat ska familjen få skadestånd. Någon måste också kontrollera leksakerna, annars hjälper inte lagen.' } }
    }
  }
});

})();
/* === SLUT: rattigheter-och-rattsskipning === */

/* === OMRÅDE: information-och-kommunikation === */
/* Samhällskunskap åk 5: Information och kommunikation. Fakta kontrollerade 2026-12-25. */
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

const MOTE = TEXT('Morgonmötet på Radio Granby (skriven för övningen)', 'Klockan är sju. Redaktionen på Radio Granby har möte. I sändningen klockan åtta finns det plats för två nyheter. Men det har kommit tre tips.',
  '– Vattnet i norra Granby måste kokas innan man dricker det, säger Adil. Jag har pratat med kommunen, och de säger att det gäller från i dag.',
  '– En man har samlat på fyra tusen mössor, säger Lova. Jag har varit där och sett dem. Det var helt otroligt!',
  '– Någon skriver på nätet att en känd fotbollsspelare ska flytta hit, säger Pim. Men jag har inte fått tag på någon som vet säkert.',
  'Alla tittar på Petra. Petra är ansvarig utgivare och bestämmer till sist.');
const PARKEN = TEXT('Utkast: Bråk om skateparken (skrivet för övningen)', 'Skateparken i Granby låter för mycket. Det säger två personer som bor i huset bredvid. Nu vill de att parken stängs klockan sju varje kväll.',
  '– Det dunkar hela kvällen, och jag kan inte ha fönstret öppet, säger Rolf.', '– Ingen har frågat oss som bor här, säger grannen Mona.',
  'Skateparken byggdes i fjol och är öppen till klockan tio. Kommunen ska besluta om tiderna i nästa månad.', 'Reportern Isa lämnar sin text till Harald, som är ansvarig utgivare. Harald läser den två gånger. Sedan säger Harald att den inte är klar.');

const K1 = [
  V('Vad av det här är mest en nyhet i Granby i dag?', 'Bron stängdes i morse, och ingen vet hur länge.',
    [['Bron byggdes av sten för tio år sedan.','När hände det? Är det något nytt?'],['Bron går över ån, precis som förut.','Har något ändrats?']],
    ['Vad är det som nyss har hänt?','En nyhet berättar något som läsarna inte redan vet.'],
    'Att bron är stängd är nytt, och det påverkar dem som ska över ån. De andra uppgifterna kan vara sanna, men de är inga nyheter.'),
  V('En nyhet ska svara på läsarens frågor. Vilken fråga får inget svar i texten?', 'Varför älgen kom dit',
    [['När älgen syntes','Vilket ord berättar om dag eller tid?'],['Var älgen gick runt','Vilken plats nämns i texten?']],
    ['Vad står det i texten om dag, plats och skäl?','Stryk en fråga i taget när du har hittat svaret.'],
    'Vi får veta vad (en älg), var (på skolgården) och när (på tisdagsmorgonen). Men inte varför. En reporter kan fråga någon som kan mycket om älgar.',
    TEXT('Älg på besök (skriven för övningen)', 'En älg gick omkring på Granbyskolans gård på tisdagsmorgonen. Eleverna fick stanna inne. Efter en kvart gick älgen tillbaka till skogen.')),
  V('I tidningen står det: ”Granbys lekplatser är tråkiga. Kommunen borde skämmas!” Vad är det?', 'Åsikt',
    [['Nyhet','Berättar texten om något som har hänt?'],['Reklam','Vill texten sälja något till dig?']],
    ['Berättar texten vad som har hänt eller vad någon tycker?','Titta på orden ”tråkiga” och ”borde”.'],
    '”Tråkiga” och ”borde” visar vad skribenten tycker. Andra kan tycka annorlunda. Åsikter får finnas i en tidning, men läsaren ska kunna se att det är en åsikt.'),
  V('I går försvann strömmen i hela Granby i två timmar. Varför blir det en nyhet?', 'Det påverkar många.',
    [['Det händer varje dag.','Hur ofta försvinner strömmen i en hel stad?'],['Det är en åsikt.','Är det något någon tycker, eller något som har hänt?']],
    ['Hur många märkte att strömmen försvann?','Tänk på alla som lagade mat, arbetade eller åkte hiss.'],
    'Alla i staden märkte det. När något påverkar många vill många veta vad som hände. Det var också nytt och nära läsarna.'),
  T('Några personer arbetar tillsammans med att göra en tidning eller ett nyhetsprogram. De väljer vad som ska vara med. Vad kallas gruppen?', 'redaktion', ['redaktionen','en redaktion','redaktioner','nyhetsredaktion','nyhetsredaktionen','tidningsredaktion'],
    [['journalister','Så kallas personerna. Vad heter gruppen som de arbetar i?'],['reportrar','Så kallas personerna. Vad heter gruppen som de arbetar i?'],['tidning','Det är vad de gör. Vad heter gruppen som gör den?']],
    ['Vad heter platsen eller gruppen där journalister arbetar?','Ordet börjar på red.'],
    'Gruppen heter redaktion. Där arbetar till exempel reportrar, fotografer och redigerare.', 'Tänk på gruppen och inte på en enda person. Vad börjar på red?'),
  O('Ordna vägen från tips till nyhet.', ['Reportern ringer och kontrollerar om det stämmer.','Redaktionen får ett tips om en läcka i badhuset.','Nyheten läggs ut så att alla kan läsa.'], 'BAC',
    ['Vad måste reportern ha fått innan det finns något att kontrollera?','Kontrollen ska vara klar innan någon får läsa.'],
    'Tipset kommer (B). Reportern kontrollerar (A). Sedan publiceras nyheten, alltså läggs ut så att alla kan läsa (C).', 'Ska man kontrollera före eller efter att alla har läst?'),
  V('Reportern Saga får ett anonymt tips om att en bro är farlig. Vad bör Saga göra först?', 'Ringa den som har ansvar för bron',
    [['Skriva nyheten före alla andra','Vad händer om tipset inte stämmer?'],['Fråga läsarna om de tror på det','Vet läsarna om bron är farlig?']],
    ['Vet Saga att tipset stämmer?','Vem borde veta hur bron mår?'],
    'Ett tips är inte en nyhet än. Saga måste kontrollera det med någon som vet, gärna flera. Den som ger uppgifter till en nyhet kallas källa.'),
  V('En tidning skriver fel namn på en person. Vem har ansvar enligt lagen för det som står i tidningen?', 'Den ansvariga utgivaren',
    [['Den som köpte tidningen','Kan en läsare bestämma vad som trycks?'],['Den som gav tipset','Bestämmer tipsaren vad som publiceras?']],
    ['Vem har bestämt att texten får vara med?','En person på tidningen har till uppgift att säga ja eller nej.'],
    'Varje tidning har en ansvarig utgivare. Den personen bestämmer till sist och har ansvaret, även om en reporter har skrivit fel.'),
  V('Torgmarknaden i Granby ska byta plats. Granbys tidning skriver om det. Tidningar i andra länder gör det inte. Vad är skälet?', 'Det är nära läsarna i Granby.',
    [['Det är hemligt i andra länder.','Skulle någon behöva hemlighålla ett torg?'],['Det är bara sant i Granby.','Kan något vara sant på en plats men inte på en annan?']],
    ['Vilka har nytta av att veta var marknaden är?','Tänk på vem som läser varje tidning.'],
    'Det som händer nära läsarna är ofta viktigare för dem. Därför har olika tidningar olika nyheter.')
];
const K2 = [
  V('Vilken nyhet bör komma först i sändningen, och varför?', 'Vattnet, för många måste få veta det nu',
    [['Mössorna, för de är roliga att höra om','Vad händer om någon missar nyheten om mössorna?'],['Fotbollsspelaren, för sport är populärt','Vad har Pim inte lyckats göra?']],
    ['Vad händer om lyssnarna inte får veta det?','Jämför tipsen: Vem påverkas, och hur bråttom är det?'],
    'Den som dricker vattnet kan bli sjuk. Det är viktigt, det är bråttom och Adil har kontrollerat det. Mössorna kan passa som den andra nyheten.', MOTE),
  V('Varför är det klokt av Petra att vänta med nyheten om fotbollsspelaren?', 'Ingen har kunnat bekräfta den.',
    [['Ingen i Granby bryr sig om sport.','Står det något om vad lyssnarna gillar?'],['Den handlar om en känd person.','Är det förbjudet att berätta om kända personer?']],
    ['Vem har Pim inte fått tag på?','Jämför med hur Adil vet att vattnet måste kokas.'],
    'Uppgiften kommer från ett inlägg på nätet. Pim har inte hittat någon som vet säkert. Då är det ett rykte och inte en nyhet. Att bekräfta är att visa att något stämmer.', MOTE),
  V('Taket på en förskola i Granby läcker. Förskolan stängs i två veckor. Barnen får vara på en annan förskola så länge. Vilken rubrik passar bäst till nyheten?', '”Läckande tak stänger förskola i två veckor”',
    [['”Därför är Granbys förskolor sämst i landet”','Säger texten något om andra förskolor?'],['”Kaos i Granby – barnen har ingenstans att gå”','Vad händer med barnen, enligt texten?']],
    ['Vad är det viktigaste som har hänt?','Pröva varje rubrik mot texten. Lovar den något som inte står där?'],
    'En bra rubrik berättar det viktigaste och stämmer med texten. De andra rubrikerna låter spännande men är inte sanna.'),
  V('Tre meningar står i en text om torget i Granby. Vilken mening är en åsikt?', 'Mening 3',
    [['Mening 1','Går det att kontrollera hur många träd det blir?'],['Mening 2','Är det någon som tycker något, eller går det att kontrollera?']],
    ['Vilka meningar går att kontrollera?','Leta efter ett ord som visar vad skribenten tycker.'],
    '”Slöseri” visar vad skribenten tycker. De andra meningarna går att kontrollera. I en nyhet ska åsikter komma från någon som får säga dem, inte från reportern.',
    RADER('Kommunen planterar femtio träd på torget.', 'Arbetet börjar i april.', 'Det är slöseri med pengar.')),
  V('En nyhetssajt har en text om sömn. Överst står det: ”Annons från Sängkungen”. Varför måste det stå så?', 'Läsaren ska se att någon har betalat för texten.',
    [['Läsaren ska tro att det är en nyhet.','Vem har skrivit texten på riktigt? Vad säger ordet annons?'],['Läsaren ska veta att texten är ny.','Säger ordet annons något om tiden?']],
    ['Vem står bakom texten?','Tänk på skillnaden mellan att vilja berätta och att vilja sälja.'],
    'En annons är reklam. Den som läser ska kunna skilja reklam från nyheter. Därför märks den.'),
  V('En cyklist har råkat ut för en olycka i Granby. Tidningen berättar om olyckan men skriver inte vad cyklisten heter. Vad är det troligaste skälet?', 'Tidningen tar hänsyn till cyklisten.',
    [['Tidningen vill göra det mer spännande.','Blir en olycka en gåta som läsaren ska lösa?'],['Tidningen får aldrig skriva namn.','Har du sett namn i nyheter om till exempel idrott?']],
    ['Hur kan det kännas att läsa om sig själv efter en olycka?','Behöver läsarna namnet för att förstå vad som har hänt?'],
    'Tidningar har egna regler om hänsyn. De ska tänka efter innan de skriver namn på någon som har råkat illa ut. Nyheten går att förstå ändå.'),
  V('Diagrammet visar hur många som klickade på tre nyheter. Redaktionen lägger ändå nyheten om skatten överst. Vilket är det bästa skälet?', 'Den påverkar alla som bor i kommunen.',
    [['Den har redan flest klick av de tre.','Vilken stapel är längst?'],['Den är roligare att läsa än de andra.','Vad visar antalet klick om det?']],
    ['Är det som flest klickar på alltid det viktigaste?','Jämför nyheterna: Vem märker av varje sak i sitt liv?'],
    'Många klickade på hunden, för den var rolig. Men skatten påverkar alla. En redaktion väljer både sådant som är viktigt och sådant som är intressant.',
    STAPLAR('Klick (skrivet för övningen)', 'personer', 800, 200, [['Kändishund',800],['Ny kiosk',400],['Ny skatt',200]])),
  O('Också en tidning kan göra fel. Ordna det som händer.', ['En läsare mejlar och säger att dagen är fel.','Tidningen skriver att konserten är på fredag.','Tidningen publicerar en rättelse.','Redaktionen ringer dem som ordnar konserten.'], 'BADC',
    ['Vad är det läsaren reagerar på?','En rättelse talar om vad som var fel. Vad måste redaktionen veta innan den skriver den?'],
    'Tidningen skriver fel (B). Läsaren hör av sig (A). Redaktionen kontrollerar (D) och rättar (C). Att rätta sina fel gör att fler kan lita på tidningen.', 'Kan redaktionen rätta innan den vet vad som stämmer?'),
  V('Ett nyhetsprogram för barn och en tidning om pengar har helt olika nyheter samma dag. Vad är den bästa förklaringen?', 'De tänker på olika läsare och tittare.',
    [['En av dem har hittat på allt.','Kan två olika saker hända samma dag?'],['Lagen säger att de måste vara olika.','Bestämmer lagen vad de skriver om, eller väljer de själva?']],
    ['Vem är varje program eller tidning till för?','Tänk på vad ett barn vill veta och vad en som läser om pengar vill veta.'],
    'Att välja vad som är viktigt kallas nyhetsvärdering. Redaktioner väljer olika, för de har olika publik.')
];
const K3 = [
  V('Vems röst saknas mest i Isas text?', 'De som åker i parken',
    [['De som bor i huset bredvid','Vilka är Rolf och Mona?'],['De som arbetar på tidningen','Ska reportern vara med i sin egen nyhet?']],
    ['Vilka får säga något i texten?','Vilka påverkas om parken stängs tidigare?'],
    'Bara de som vill stänga tidigare får prata. De som åker i parken påverkas mest av ett beslut. En allsidig nyhet låter olika sidor komma till tals.', PARKEN),
  V('Harald tycker inte att texten är klar. Vilken av Haralds meningar är det bästa skälet att vänta?', '”Vi har bara hört den ena sidan.”',
    [['”En annan tidning var före.”','Blir Isas text bättre av att vänta för det?'],['”Texten kan få för få klick en måndag.”','Handlar det om nyheten är rättvis och sann?']],
    ['Vad saknas i texten?','Leta efter skälet som handlar om hur väl nyheten stämmer med verkligheten.'],
    'Läsarna får en skev bild om bara grannarna får prata. Kommunen beslutar först nästa månad, så det finns tid att ringa fler.', PARKEN),
  V('Varje dag kör hundratals bussar tryggt i Granby. En dag glider en tom buss ner i ett dike. Bara det blir en nyhet. Vad kan läsarna få för felaktig bild?', 'Att det ofta går illa med bussar',
    [['Att bussar aldrig glider av vägen','Vad har läsarna just läst om?'],['Att bussarna har slutat gå','Står det i nyheten att bussarna har slutat gå?']],
    ['Vad får läsarna inte veta om alla de andra bussarna?','Tänk på varför det ovanliga blir en nyhet, men inte det vanliga.'],
    'Det ovanliga blir en nyhet, inte det som går bra. Därför kan världen verka farligare än den är. Man kan fråga sig: Hur ofta händer det här?'),
  V('Två sajter skriver om en brand. Snabbt Nu skriver direkt, men skriver fel gata. Lugna Nyheter skriver en timme senare, och allt stämmer. Vad visar jämförelsen?', 'Att det kan löna sig att kontrollera först',
    [['Att den som är snabbast har bäst nyheter','Vad blev fel hos den som var först?'],['Att gamla nyheter alltid är sanna nyheter','Räcker det att vänta, eller måste man göra något under tiden?']],
    ['Vad var bra och dåligt hos varje sajt?','Tänk på dem som bor på gatan som råkade nämnas.'],
    'Snabbhet är bra när något är bråttom. Men fel gata kan skrämma människor. Lugna Nyheter använde timmen till att kontrollera.'),
  V('Tidningen i Granby skriver att kommunen har slösat med pengar. Uppgifterna stämmer. Kommunen vill att tidningen tar bort texten. Varför är det viktigt att kommunen inte får bestämma det?', 'Tidningen ska kunna granska dem som har makt.',
    [['Tidningen ska kunna skriva vad som helst om alla.','Finns det lagar och regler även för en tidning?'],['Tidningen ska slippa prata med kommunen.','Är det bra om kommunen inte får svara på kritiken?']],
    ['Hur skulle invånarna få veta om misstagen annars?','Tänk på vad som händer om den som gör fel också bestämmer vad som får skrivas.'],
    'Det är den ansvariga utgivaren som bestämmer, inte kommunen. Så kan invånarna få veta hur deras pengar används. Kommunen ska få svara, men inte stoppa texten.'),
  V('En rubrik säger: ”Dubbelt så många cyklar stulna i Granby!” Jämför med tabellen. Vad bör man säga om rubriken?', 'Den stämmer, men talen är små.',
    [['Den är falsk, för ökningen är mindre.','Hur mycket är dubbelt så mycket som 2?'],['Den stämmer, så det är farligt.','Hur många cyklar handlar det om i en hel stad?']],
    ['Vad är dubbelt så mycket som det första talet?','Fundera på hur du hade tänkt om rubriken hade sagt ”två fler”.'],
    'Från 2 till 4 är dubbelt så många. Men det är bara två cyklar till på ett helt år. En sann rubrik kan ändå ge fel känsla. Därför behöver man se talen.',
    TABELL('Stulna cyklar i Granby (skrivet för övningen)', ['År','Antal'], [['I fjol','2'],['I år','4']])),
  V('På måndagen är stormen den största nyheten. På fredagen ligger den långt ner på sajten. Inget i texten har ändrats. Vad är det troligaste skälet?', 'Nyheten är inte lika ny längre.',
    [['Nyheten var inte sann från början.','Står det att något i texten var fel?'],['Nyheten har aldrig varit viktig.','Var låg den på måndagen?']],
    ['Vad har hänt mellan måndag och fredag?','Tänk på vad läsarna redan vet på fredagen.'],
    'Något som är nytt på måndag känner många till på fredag. Då får andra händelser platsen. Det betyder inte att stormen är oviktig för dem som drabbades.'),
  V('Moa skriver en krönika, en text med egna tankar. Den innehåller riktiga siffror om hur många böcker barn lånar. Hugo säger: ”Siffrorna stämmer, så texten är en nyhet.” Vad har Hugo missat?', 'En åsikt kan också bygga på fakta.',
    [['En krönika får inte innehålla fakta.','Vad finns med i Moas krönika?'],['Allt som är sant är också en nyhet.','Är det en nyhet att solen går upp?']],
    ['Vad är en krönika till för?','Skilj på siffrorna i texten och på vad Moa vill säga med dem.'],
    'Moa använder fakta för att stödja sina tankar. Det gör åsikten starkare, men det är fortfarande en åsikt. Därför ska texten märkas som en krönika.'),
  V('Under en månad skriver en sajt 20 nyheter om ishockey och en om dans. I Granby dansar lika många barn som det spelar ishockey. Vad kan det leda till?', 'Att dans verkar mindre vanligt än det är',
    [['Att dans blir förbjudet på sikt i Granby','Kan en sajt förbjuda något?'],['Att alla nyheter om ishockey är falska','Säger texten att något är osant?']],
    ['Vad tror den som bara läser sajten?','Jämför antalet nyheter med antalet barn.'],
    'Allt kan vara sant och ändå ge en skev bild. Det redaktionen väljer påverkar vad läsarna tror är vanligt och viktigt.')
];

omrade({ arskurs:5, amne:'samhallskunskap', omrade:'information-och-kommunikation', namn:'Information och kommunikation',
  vadKanDu:[
    { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:1, uppgift:K1[3] }, { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:1, uppgift:K1[7] },
    { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:2, uppgift:K2[2] }, { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:2, uppgift:K2[4] },
    { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:3, uppgift:K3[2] }, { del:'samhallskunskap-ak5-vad-ar-en-nyhet', spar:3, uppgift:K3[7] }
  ],
  delar:{
    'samhallskunskap-ak5-vad-ar-en-nyhet': {
      titel:'Vad är en nyhet?',
      forklaring:[
        'En [[nyhet]] berättar om något som nyss har hänt eller snart ska hända. Den ska vara viktig eller intressant för många. Och den ska vara kontrollerad.',
        'Varje dag kommer fler tips än som får plats. [[Redaktionen|redaktion]] väljer. Det kallas [[nyhetsvärdering]]. Vanliga skäl är att något är nytt, nära läsarna, ovanligt eller påverkar många.',
        '[[Journalister|journalist]] kontrollerar tips med [[källor|källa]]. Den [[ansvariga utgivaren|ansvarig utgivare]] bestämmer till sist vad som [[publiceras]] och har ansvaret. Blir något fel ska det rättas.',
        'I tidningar finns också [[åsikter|åsikt]] och [[reklam]]. En åsikt är vad någon tycker. Reklam vill sälja något och ska vara märkt. [[Medier]] väljer olika nyheter, för de har olika läsare och tittare.'
      ],
      exempel:{ titel:'Exempel: Är det en nyhet?', steg:[
        'Ett tips kommer: ”En stor gran har fallit över vägen till Granbyskolan.”',
        'Är det nytt? Ja, det hände i natt.',
        'Påverkar det många? Ja, alla som ska till skolan måste ta en annan väg.',
        'Stämmer det? En reporter ringer kommunen, som säger att det är sant. Nu kan tipset bli en nyhet.'] },
      ord:{ 'nyhet':'Kontrollerad information om något som nyss har hänt eller snart ska hända.', 'redaktion':'De som arbetar tillsammans med att göra en tidning eller ett nyhetsprogram.', 'nyhetsvärdering':'Att välja vilka händelser som ska bli nyheter och vilken som är viktigast.',
        'journalist':'En person som samlar in, kontrollerar och berättar nyheter. En journalist som är ute och frågar kallas ofta reporter.', 'källa':'Den person eller text som en uppgift kommer från.', 'ansvarig utgivare':'Personen som bestämmer till sist vad som publiceras och som har ansvaret enligt lagen.', 'publiceras':'Läggs ut eller trycks så att alla kan läsa, höra eller se.',
        'åsikt':'Det någon tycker.', 'reklam':'Ett budskap som vill få dig att köpa något. En annons är reklam.', 'medier':'Till exempel tidningar, radio, teve och nyhetssajter.', 'rubrik':'Orden med stora bokstäver ovanför en text.', 'krönika':'En text i en tidning där någon skriver sina egna tankar.', 'rättelse':'En text där tidningen talar om vad som blev fel och vad som stämmer.', 'allsidig':'När olika sidor får komma till tals.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Du arbetar på Radio Granby och har två tips. Tips 1: Vattnet stängs av i hela Granby på onsdag. Tips 2: En papegoja har lärt sig att vissla skolans ringsignal. Vilket ska komma först? Förklara varför. Skriv också vad som är bra med det andra tipset. Skriv 4–7 meningar.',
        checklista:['Jag skriver vilket tips som ska komma först.','Jag ger två skäl.','Jag skriver något om det andra tipset.','Jag har skrivit 4–7 meningar.'],
        exempel:'Jag väljer tips … Det ska komma först för att …',
        modell:{
          1:'Jag väljer tips 1. Det påverkar alla i Granby. Det är också bråttom, för det händer på onsdag. Papegojan är rolig, men den kan vänta.',
          2:'Tips 1 ska komma först. Vattnet stängs av i hela Granby, så det påverkar många. Lyssnarna behöver också veta det i tid. Då hinner de fylla några flaskor. Papegojan är ovanlig och gör folk glada. Den kan komma sist i programmet.',
          3:'Jag lägger tips 1 först, för det påverkar alla som bor i Granby. Det är också bråttom, eftersom lyssnarna måste hinna förbereda sig. Innan vi sänder ringer jag kommunen och kontrollerar vilken tid det gäller. Tips 2 påverkar nästan ingen. Men det är ovanligt och nära lyssnarna, och det är skäl som också räknas. Om bara allvarliga saker får vara med kan världen verka tråkigare än den är. Därför får papegojan avsluta sändningen.'
        }
      }
    }
  }
});

})();
/* === SLUT: information-och-kommunikation === */
