/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 5: Geografiska förhållanden, mönster och processer. */
/* Klimat, höjder, dagslängd och befolkning är verkliga, avrundade värden (norden.org, SMHI, normalvärden 1991–2020). Personerna är påhittade. */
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

const VADER = TABELL('Ungefärlig medeltemperatur 1991–2020, i grader', ['Ort','Januari','Juli'], [['Helsingfors','−3','18'],['Köpenhamn','2','18'],['Tórshavn','4','11']]);
const ORTER = TABELL('Ungefärlig medeltemperatur i januari 1991–2020', ['Ort','Breddgrad','Grader'], [['Köpenhamn','56','2'],['Helsingfors','60','−3'],['Tórshavn','62','4'],['Nuuk','64','−8']]);

const S1 = [
  V('Elin skriver upp Nordens fem länder: Sverige, Norge, Danmark och Island. Ett land saknas. Vilket?', 'Finland',
    [['Grönland','Grönland är en del av Norden. Men är det ett eget land eller hör det till ett annat land?'],['Estland','Estland ligger nära, på andra sidan Östersjön. Räknas det till Norden?']],
    ['Vilket nordiskt land ligger öster om Sverige?','Tänk på städerna Stockholm, Oslo, Köpenhamn, Reykjavik och Helsingfors. Vilken stad har inget land i Elins lista?'],
    'De fem länderna är Sverige, Norge, Danmark, Finland och Island. Grönland, Färöarna och Åland hör också till Norden, men de är inte egna länder.'),
  V('Ett fartyg åker in i en lång och smal vik från havet. Höga berg stupar ner på båda sidor. Var är fartyget?', 'I en fjord',
    [['I en älv','En älv är rinnande vatten på väg mot havet. Vad är det här för sorts vatten?'],['I en skärgård','I en skärgård finns många öar. Vad finns runt fartyget här?']],
    ['Är vattnet en del av havet?','Leta bland orden för en plats där havet når långt in mellan berg.'],
    'En lång och smal havsvik mellan branta berg heter fjord. Norges kust har många fjordar.'),
  V('Färöarna är en grupp öar i Atlanten. Där finns ett parlament som bestämmer om skola och fiske. Danmark sköter till exempel försvaret. Vad är Färöarna?', 'Ett område med eget självstyre',
    [['Ett av Nordens fem länder','Färöarna bestämmer mycket själva. Men vem sköter försvaret?'],['En vanlig dansk kommun','En kommun har inget eget parlament. Vad kallas det när ett område bestämmer om mycket själv?']],
    ['Bestämmer Färöarna om allt, om inget eller om en del?','Självstyre betyder att ett område bestämmer om mycket själv, fast det hör till ett land.'],
    'Färöarna hör till Danmark men bestämmer om mycket själva. Det kallas självstyre. Grönland och Åland har också självstyre.'),
  V('Läs tabellen. Vilken ort har både den mildaste vintern och den svalaste sommaren?', 'Tórshavn',
    [['Köpenhamn','Vintern är ganska mild där. Men titta på juli. Finns det någon ort med lägre tal?'],['Helsingfors','Titta på talet för januari. Är minus tre det varmaste av de tre?']],
    ['Vilken kolumn visar vintern, och vilken visar sommaren?','En mild vinter har ett högt tal i januari. En sval sommar har ett lågt tal i juli.'],
    'Tórshavn på Färöarna har 4 grader i januari och 11 grader i juli. Havet runt öarna gör att vintern blir mild och sommaren sval.', VADER),
  T('I Reykjavik finns Islands regering. Stockholm har samma roll i Sverige. Vad kallas en sådan stad med ett ord?', 'huvudstad', ['huvudstaden','en huvudstad','huvudstäder','hufvudstad'],
    [['storstad','En storstad har många invånare. Vad heter staden där landets regering finns?'],['stad','Ja, det är en stad. Men vad kallas just den stad där regeringen finns?']],
    ['Vad har Oslo, Helsingfors och Köpenhamn gemensamt?','Ordet består av två ord. Det första är en kroppsdel.'],
    'Den stad där landets regering finns heter huvudstad. Den är ofta landets största stad, men inte i alla länder.', 'Ordet handlar om stadens roll i landet. Vilken stad är viktigast när landet styrs?'),
  V('Dela in Grönland i tio lika stora rutor. Ungefär åtta av dem är täckta av tjock is. Var ligger städerna?', 'Vid kusten, där marken är isfri',
    [['Mitt på ön, där isen är tjockast','Vad behöver man för att bygga hus och ha en hamn? Finns det mitt på isen?'],['Jämnt fördelade över hela ön','Tänk på de åtta rutorna med is. Går det bra att bygga städer där?']],
    ['Var på en ö smälter eller saknas isen troligen?','Tänk på vad människor behöver: mark att bygga på, fisk och båtar.'],
    'Mitt på Grönland ligger en tjock inlandsis. Längs kusten finns isfri mark och hav att fiska i. Därför ligger städerna där.'),
  O('Breddgraden visar hur långt norrut en ort ligger. Ett större tal är längre norrut. Ordna orterna från söder till norr.', ['Luleå, breddgrad 66','Köpenhamn, breddgrad 56','Tromsø, breddgrad 70','Stockholm, breddgrad 59'], 'BDAC',
    ['Vilken ort ska stå först om du börjar längst i söder?','Det minsta talet är längst i söder. Leta sedan upp nästa tal.'],
    'Köpenhamn (B) har det minsta talet och ligger längst i söder. Sedan kommer Stockholm (D), Luleå (A) och Tromsø (C).', 'Betyder ett stort tal att orten ligger långt norrut eller långt söderut?'),
  N('I Köpenhamn är det ungefär 2 grader i januari och 18 grader i juli. Hur många grader varmare är juli?', 16,
    [[20,'Du har lagt ihop talen. Vad gör man när man vill veta skillnaden?'],[18,'Så varmt är det i juli. Hur mycket mer är det än i januari?']],
    ['Vill du veta summan eller skillnaden?','Börja på talet för januari. Hur många steg är det upp till talet för juli?'],
    'Skillnaden är 18 − 2 = 16 grader.'),
  V('På en vägskylt i norra Sverige står ortens namn på svenska och på ett samiskt språk. Vad är det bästa skälet?', 'Samer bor där och språket är levande',
    [['Skylten är gammal och har inte bytts ut','Nya skyltar kan också ha två namn. Vilka i området talar samiska?'],['Turister från Ryssland ska hitta dit','Skylten är till för alla som bor och reser där. Vilket folk har samiska som språk?']],
    ['Vilka talar samiska?','Sápmi är samernas område. Vilka delar av Norden ingår i det?'],
    'Norra Sverige är en del av Sápmi, samernas område. Där används både svenska och samiska språk i dag. Därför kan skyltar ha båda namnen.')
];
const S2 = [
  V('En av orterna ligger vid Norges kust. Den andra ligger vid norra Östersjön. Vilken av dem ligger vid Norges kust?', 'Ort A, för vintern är mild där',
    [['Ort B, för sommaren är varm där','Vad gör det varma havsvattnet med vintern vid Norges kust?'],['Ort B, för den ligger mest söderut','Hur långt söderut orten ligger avgör inte allt. Vilken vinter passar vid ett varmt hav?']],
    ['Vad för Golfströmmen med sig till Norges kust?','Jämför talen för januari. Vilken ort borde vara kallast om bara breddgraden spelade roll?'],
    'Ort A ligger längre norrut men har mildare vinter. Det beror på att varmt vatten från Atlanten når Norges kust. Ort A är Tromsø och ort B är Luleå.',
    TABELL('Två orter, ungefärliga värden 1991–2020', ['','Ort A','Ort B'], [['Breddgrad','70','66'],['Januari','−3 grader','−9 grader'],['Juli','12 grader','16 grader']])),
  V('På Island odlas tomater inomhus i växthus även på vintern. Lampor ger ljus. Varifrån kommer värmen ofta?', 'Från varmt vatten djupt i marken',
    [['Från solen som lyser hela vintern','På vintern är dagarna korta på Island. Vad finns under marken på en vulkanö?'],['Från vindar som är varma året om','Vindarna på Island är ofta kalla. Vad finns under marken på en vulkanö?']],
    ['Vad är speciellt med marken på Island?','Tänk på vulkaner och heta källor. Vad händer med vattnet i marken?'],
    'Island är en vulkanö. Djupt i marken är det mycket varmt, och det värmer vattnet. Det varma vattnet leds in i växthus och hus.'),
  V('Skandinavien brukar betyda Sverige, Norge och Danmark. Norden är ett större område. Vilken resa slutar utanför Skandinavien men inom Norden?', 'Från Oslo till Helsingfors',
    [['Från Oslo till Köpenhamn','Köpenhamn ligger i Danmark. Hör Danmark till Skandinavien?'],['Från Oslo till Tallinn','Tallinn är Estlands huvudstad. Hör Estland till Norden?']],
    ['Vilka länder finns i Norden men inte i Skandinavien?','Ta reda på vilket land varje resa slutar i. Pröva sedan båda villkoren.'],
    'Helsingfors ligger i Finland. Finland hör till Norden men brukar inte räknas till Skandinavien. Samma sak gäller Island.'),
  V('Titta på diagrammet. Vilket påstående stämmer?', 'Norges högsta punkt är högre än Finlands och Färöarnas ihop.',
    [['Finlands högsta punkt är dubbelt så hög som Färöarnas.','Var slutar staplarna för Finland och Färöarna? Räcker det till dubbelt?'],['Ålands högsta punkt är mer än hälften så hög som Färöarnas.','Hur lång är Ålands stapel om du jämför med hälften av Färöarnas?']],
    ['Vilka staplar behöver du jämföra i varje påstående?','Läs av ungefär var staplarna slutar. Räkna sedan med de talen.'],
    'Finlands stapel slutar vid ungefär 1 300 och Färöarnas vid ungefär 900. Tillsammans är det ungefär 2 200. Norges stapel slutar vid nästan 2 500.',
    STAPLAR('Högsta punkten', 'meter över havet', 3000, 1000, [['Norge',2469],['Finland',1324],['Färöarna',880],['Åland',129]])),
  V('Tabellen visar hur många som bor på varje kvadratkilometer i två länder. Vad är en viktig orsak till skillnaden?', 'I Danmark passar mer av marken för hus och åkrar.',
    [['I Danmark finns det högre berg som skyddar mot vind.','Läs raden om marken. Finns det höga berg i Danmark?'],['På Island är hela marken täckt av städer och vägar.','Läs raden om marken. Vad täcker stora delar av Island?']],
    ['Var är det enklast att bygga och odla?','Jämför marken i de två länderna. Vad kan man göra på en slätt men inte på en glaciär?'],
    'Danmark är platt och har bördig jord. Där går det att bygga och odla nästan överallt. Stora delar av Island är berg, is och lava. Där bor nästan ingen.',
    TABELL('Danmark och Island år 2024', ['Land','Invånare per km²','Marken'], [['Danmark','ungefär 139','platt, bördig jord'],['Island','ungefär 4','berg, is och lava']])),
  O('Varför blir vintern mild vid Norges kust? Ordna från orsak till följd.', ['Snön smälter ofta vid kusten.','Vattnet värmer luften ovanför havet.','Havsströmmen för varmt vatten norrut.','Vinden tar med sig den varma luften in över land.'], 'CBDA',
    ['Var börjar värmen sin resa?','Följ värmen: först i vattnet, sedan i luften. Hur kommer den till land?'],
    'Havsströmmen för varmt vatten norrut (C). Vattnet värmer luften (B). Vinden tar luften in över land (D). Då smälter snön ofta (A).', 'Var finns värmen först: i vattnet, i luften eller på land?'),
  N('I Nuuk på Grönland är det ungefär −8 grader i januari och 7 grader i juli. Hur många grader varmare är juli?', 15,
    [[1,'Du har räknat som om båda talen var plusgrader. Var ligger nollan?'],[7,'Så långt är det från noll. Hur långt är det från −8 upp till noll?'],[8,'Så långt är det upp till noll. Hur långt är det sedan till julis tal?']],
    ['Vad händer när termometern går från minus till plus?','Räkna i två delar. Gå först upp till noll. Fortsätt sedan uppåt.'],
    'Från −8 upp till 0 är det 8 steg. Från 0 till 7 är det 7 steg. 8 + 7 = 15 grader.'),
  V('Läs texten. Vad visar den om språk och länder?', 'Språket avgör inte vilket land ett område hör till.',
    [['Ett område med eget parlament är alltid ett land.','Åland har ett parlament. Vem sköter ändå avtal med andra länder?'],['De som talar samma språk bor i samma land.','Svenska talas på Åland. I vilket land ligger Åland?']],
    ['Vilket språk talar de flesta på Åland? Vilket land hör öarna till?','Pröva varje påstående mot texten. Säger texten emot det?'],
    'På Åland talar de flesta svenska, men öarna hör till Finland. Språk och landsgränser följer alltså inte alltid varandra.',
    TEXT('Åland', 'Åland är tusentals öar mellan Sverige och Finland. De hör till Finland. De flesta som bor där talar svenska.', 'Åland har ett eget parlament. Det bestämmer till exempel om skola och sjukvård. Finland sköter avtal med andra länder.')),
  V('En klass ritar en karta över Norden. De vill också visa Sápmi, samernas område. Vad är viktigt att tänka på?', 'Området går över flera länders gränser.',
    [['Området är ett eget land med egen gräns.','Sápmi har ingen egen landsgräns. I vilka länder ligger det?'],['Området finns bara längst i norr i Sverige.','Bor det samer också i Norge och Finland?']],
    ['I vilka länder bor samer sedan lång tid?','Sápmi är äldre än dagens gränser i Norden. Hur kan man visa det på en karta?'],
    'Sápmi sträcker sig över delar av Norge, Sverige, Finland och Ryssland. Samerna levde där innan dagens gränser fanns. Därför kan området inte ritas inne i ett enda land.')
];
const S3 = [
  V('Elias säger: ”Ju längre norrut en ort ligger, desto kallare är vintern.” Vilka två orter visar att det inte alltid stämmer?', 'Tórshavn och Helsingfors',
    [['Nuuk och Helsingfors','Nuuk ligger längre norrut och är kallare. Talar det för eller emot Elias?'],['Köpenhamn och Helsingfors','Helsingfors ligger längre norrut och är kallare. Talar det för eller emot Elias?']],
    ['Vad måste gälla för den ort som ligger längst norrut av de två?','Leta efter ett par där den nordligaste orten är varmast.'],
    'Tórshavn ligger längre norrut än Helsingfors men är 7 grader varmare i januari. Tórshavn ligger på öar i ett hav som är milt på vintern.', ORTER),
  V('Havsvatten blir varmt långsamt och kallt långsamt. En väderstation mäter 5 grader i januari och 11 grader i juli. Var ligger den troligen?', 'På en liten ö långt ute i Atlanten',
    [['I en skog långt inne i Finland','Där blir marken varm på sommaren och kall på vintern. Är skillnaden i mätningen stor eller liten?'],['På en slätt mitt i södra Sverige','Där når sommaren oftast över 11 grader. Vilken plats har nästan samma väder året om?']],
    ['Är skillnaden mellan vinter och sommar stor eller liten?','Tänk på vad som händer med luften när det finns vatten åt alla håll.'],
    'Skillnaden är bara 6 grader. Havet värmer på vintern och kyler på sommaren. Så blir det på en liten ö långt ute i havet.'),
  V('Grönland är ungefär 2 166 000 km² stort. En femtedel är isfri. Sverige är ungefär 450 000 km². Vad kan man säga om Grönlands isfria del?', 'Den är nästan lika stor som hela Sverige.',
    [['Den är ungefär en femtedel av Sverige.','En femtedel av vad? Dela Grönlands yta, inte Sveriges.'],['Den är ungefär fem gånger så stor som Sverige.','Så stor är hela Grönland, med isen. Hur stor är en femtedel?']],
    ['Vilket tal ska delas i fem delar?','Räkna ungefär: 2 000 000 / 5. Jämför med Sveriges yta.'],
    'En femtedel av 2 166 000 är ungefär 433 000 km². Sverige är ungefär 450 000 km². Den isfria delen är alltså nästan lika stor som Sverige.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Danmarks högsta punkt är lägre än 200 meter. Är det ett fjäll?'],['Mening 2','Åland hör till Finland. Vilket språk talar de flesta där?'],['Mening 4','Tänk på Sápmi. Går det över någon gräns?']],
    ['Vilka områden i Norden är inte egna länder?','Räkna upp de fem länderna. Jämför sedan med meningarna.'],
    'Mening 3 är fel. Grönland hör till Danmark och har eget självstyre. De fem länderna är Sverige, Norge, Danmark, Finland och Island.',
    RADER('Danmark har inga fjäll.','Det finns områden utanför Sverige där många talar svenska.','Grönland är ett av Nordens fem länder.','Samer bor i flera av Nordens länder.')),
  V('Ett vattenkraftverk behöver vatten som faller från hög höjd. Norge får mycket el från vatten. Danmark får nästan ingen. Varför?', 'Norge har höga berg och Danmark är platt.',
    [['Norge har kust och Danmark ligger inåt land.','Titta på Danmark: halvön Jylland och många öar. Finns det kust där?'],['Norge har regn och Danmark är nästan torrt.','Det regnar i Danmark också. Men vad behöver vattnet för att få fart?']],
    ['Vad behöver vattnet förutom att det finns mycket av det?','Tänk dig regnet som landar i de två länderna. Var kan det rinna brant nedåt?'],
    'I Norge rinner vatten från höga berg ner mot havet. Där får vattnet kraft. Danmark är platt, så vattnet faller nästan inte alls. Danmark får i stället mycket el från vind.'),
  V('Tabellen visar hur länge det är dag den 21 december. Luleå ligger mellan Stockholm och Tromsø. Vad är en rimlig dagslängd i Luleå?', 'Ungefär 3 timmar',
    [['Ungefär 7 timmar','Så lång är dagen i Köpenhamn. Ligger Luleå norr eller söder om Stockholm?'],['Ungefär 10 timmar','Vad händer med dagen i december när man kommer längre norrut?']],
    ['Blir dagen längre eller kortare ju längre norrut man kommer i december?','Svaret ska passa in mellan två av raderna i tabellen. Vilka två?'],
    'I december blir dagen kortare ju längre norrut man kommer. Luleå måste därför ha mer än 0 och mindre än 6 timmar.',
    TABELL('Dagens längd den 21 december', ['Ort','Tid'], [['Köpenhamn','ungefär 7 timmar'],['Stockholm','ungefär 6 timmar'],['Tromsø','0 timmar']])),
  O('Hur blev en djup dal till en fjord? Ordna händelserna.', ['En tjock is fyller dalen och gräver den djupare.','Havsvatten fyller den djupa dalen.','En å gräver en smal dal i berget.','Isen smälter och drar sig tillbaka.'], 'CADB',
    ['Vad måste ha hänt innan havet kan komma in i dalen?','Börja med ån. Fundera sedan på vad som kom före smältningen.'],
    'Först grävde en å en dal (C). Sedan fyllde isen dalen och gjorde den djupare (A). Isen smälte (D). Till sist kom havet in (B), och dalen blev en fjord.', 'Kan havet fylla dalen medan isen ligger kvar?'),
  V('Omar säger: ”Island betyder isens land. Därför är Island kallast i Norden på vintern.” Vad stämmer bäst med tabellen?', 'Reykjavik har mildare vinter än Luleå men svalare sommar.',
    [['Reykjavik har kallare vinter än Luleå och kallare sommar.','Titta på januari. Vilket av talen är lägst?'],['Reykjavik har mildare vinter än Luleå och varmare sommar.','Januari stämmer. Men vilken ort är varmast i juli?']],
    ['Kan man lita på att ett namn beskriver vädret?','Jämför först de två talen för januari. Jämför sedan talen för juli.'],
    'I Reykjavik är det ungefär 1 grad i januari och 12 grader i juli. Luleå har kallare vinter och varmare sommar. Havet runt Island gör skillnaden mindre.',
    TABELL('Ungefärlig medeltemperatur, i grader', ['Ort','Januari','Juli'], [['Reykjavik','1','12'],['Luleå','−9','16']])),
  V('Nora säger: ”Varje språk i Norden hör till bara ett land.” Vilket exempel talar tydligast emot det?', 'Nordsamiska talas i Norge, Sverige och Finland.',
    [['Isländska talas mest på Island, där det är vanligast.','Passar exemplet med det Nora säger, eller går det emot?'],['I Norge talas både norska och flera samiska språk.','Exemplet visar att ett land har flera språk. Men vad säger Nora om varje språk?']],
    ['Vad måste ett exempel visa för att gå emot Nora?','Leta efter ett språk som finns i mer än ett land.'],
    'Nordsamiska talas i tre länder. Då stämmer det inte att varje språk hör till ett enda land. Språken har följt människorna, inte gränserna.')
];

omrade({ arskurs:'5', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak5-norden', spar:1, uppgift:S1[1] },
    { del:'geografi-ak5-norden', spar:1, uppgift:S1[3] },
    { del:'geografi-ak5-norden', spar:2, uppgift:S2[0] },
    { del:'geografi-ak5-norden', spar:2, uppgift:S2[2] },
    { del:'geografi-ak5-norden', spar:3, uppgift:S3[1] },
    { del:'geografi-ak5-norden', spar:3, uppgift:S3[5] }
  ],
  delar:{
    'geografi-ak5-norden':{
      titel:'Norden',
      forklaring:[
        '[[Norden]] är fem länder. De är Sverige (huvudstad Stockholm), Norge (Oslo), Danmark (Köpenhamn), Finland (Helsingfors) och Island (Reykjavik).',
        'Färöarna, Grönland och Åland hör också till Norden. De har [[självstyre]]. Färöarna och Grönland hör till Danmark. Åland hör till Finland. I norr ligger [[Sápmi|sápmi]], samernas område. Det går över flera länders gränser.',
        'Naturen är olika. Norge har [[fjäll]] och [[fjordar|fjord]]. Danmark är platt. Finland har skog och många sjöar. Island har vulkaner och [[glaciärer|glaciär]].',
        'Klimatet beror inte bara på hur långt norrut en plats ligger. Havet spelar stor roll. [[Golfströmmen|golfströmmen]] för varmt vatten mot Norges kust. Därför är vintern mild där.'
      ],
      exempel:{ titel:'Exempel: varför är Danmark och Norge så olika?', steg:[
        'Jag jämför två länder. Danmark är platt. Norge har höga fjäll.',
        'Jag frågar: Vad betyder det för människorna?',
        'På platt mark är det enkelt att odla. I Danmark är mer än hälften av marken åkrar.',
        'I Norge är bara en liten del av marken åkrar. Där är det brant och högt.',
        'Slutsats: Naturen påverkar vad man kan använda marken till.'
      ] },
      ord:{
        'norden':'Sverige, Norge, Danmark, Finland och Island, och dessutom Färöarna, Grönland och Åland.',
        'huvudstad':'Den stad där landets regering finns.',
        'självstyre':'När ett område bestämmer om mycket själv, fast det hör till ett land.',
        'sápmi':'Samernas område. Det ligger i Norge, Sverige, Finland och Ryssland.',
        'fjäll':'Höga berg där det inte växer träd högst upp.',
        'fjord':'En lång och smal havsvik mellan branta berg.',
        'glaciär':'En stor och tjock is på land som finns kvar hela året.',
        'golfströmmen':'En varm havsström i Atlanten. Den gör vintern mildare vid Norges kust.',
        'havsström':'Vatten i havet som rör sig åt ett bestämt håll, ungefär som en flod.',
        'breddgrad':'Ett tal som visar hur långt norrut en plats ligger. Större tal betyder längre norrut här i Norden.',
        'medeltemperatur':'Ett genomsnitt av många mätningar av temperaturen.',
        'parlament':'En grupp som folket har valt. Gruppen bestämmer om lagar.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'I Helsingfors är det ungefär −3 grader i januari och 18 grader i juli. I Tórshavn på Färöarna är det ungefär 4 grader i januari och 11 grader i juli. Jämför klimatet på de två platserna. Förklara vad havet har för betydelse. Skriv 4–7 meningar.',
        checklista:['Jag jämför både vintern och sommaren.','Jag använder minst två av talen.','Jag förklarar vad havet gör.','Jag har skrivit 4–7 meningar.'],
        exempel:'I Tórshavn är vintern … än i Helsingfors. Det beror på att …',
        modell:{
          1:'Vintern är mildare i Tórshavn. Där är det 4 grader i januari. I Helsingfors är det −3 grader. Sommaren är varmare i Helsingfors. Tórshavn ligger mitt i havet, och havet gör vintern mild.',
          2:'I januari är det 4 grader i Tórshavn men −3 grader i Helsingfors. I juli är det tvärtom, för då är det varmast i Helsingfors. Tórshavn ligger på öar i Atlanten. Havet blir varmt långsamt och kallt långsamt. Därför blir vintern mild och sommaren sval. Helsingfors påverkas mer av land.',
          3:'Skillnaden mellan januari och juli är 21 grader i Helsingfors men bara 7 grader i Tórshavn. Orsaken är att Tórshavn har hav åt alla håll. Vatten blir varmt långsamt och kallt långsamt. På vintern värmer havet luften, och på sommaren kyler det den. Helsingfors ligger vid Östersjön men nära stora landområden. Land blir snabbt varmt på sommaren och snabbt kallt på vintern. Tórshavn ligger lite längre norrut, så breddgraden kan inte förklara den milda vintern.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 5: Geografins metoder och verktyg. */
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

/* Kartskisser med riktiga mått: g = antal pixlar per centimeter på kartan. Skissen är ritad för övningen. */
const PRICK = (x, y, n, dx = 0, dy = -12) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/><text x="${x + dx}" y="${y + dy}" text-anchor="middle">${esc(n)}</text>`;
const STOCK = (() => { const x0 = 40, p = 28, y = 92; let s = '';
  for (let k = 0; k < 4; k++) s += `<rect x="${x0 + k * 2 * p}" y="${y}" width="${2 * p}" height="9" style="fill:${k % 2 ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="1.5"/>`;
  for (let k = 0; k <= 4; k++) s += `<text x="${x0 + k * 2 * p}" y="${y + 26}" text-anchor="middle">${k * 2}</text>`;
  return { figure:`<svg viewBox="0 0 300 126" role="img" aria-label="Kartan är ritad för övningen. Två platser, Byn och Sjön, ligger på samma rad. Under dem finns en skalstock med talen 0, 2, 4, 6 och 8 kilometer. En prickad linje går från Byn ner till 0. En prickad linje går från Sjön ner till skalstocken, mitt emellan talen 4 och 8.">${PRICK(x0, 36, 'Byn')}${PRICK(x0 + 6 * p, 36, 'Sjön')}<path d="M${x0} 44V${y}M${x0 + 6 * p} 44V${y}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 4" fill="none"/>${s}<text x="${x0 + 8 * p + 12}" y="${y + 10}">km</text></svg>` }; })();
const VAGEN = (() => { const g = 40, A = [40, 130], D = [240, 130], B = [A[0] + 2 * g * Math.cos(50 * Math.PI / 180), A[1] - 2 * g * Math.sin(50 * Math.PI / 180)];
  /* C ligger 4 cm från B och 1 cm från D */
  const dx = D[0] - B[0], dy = D[1] - B[1], d = Math.hypot(dx, dy), a = (16 * g * g - g * g + d * d) / (2 * d), h = Math.sqrt(16 * g * g - a * a), C = [B[0] + a * dx / d + h * dy / d, B[1] + a * dy / d - h * dx / d];
  const r = p => p.map(v => v.toFixed(1)).join(' ');
  return { figure:`<svg viewBox="0 0 300 170" role="img" aria-label="Kartan är ritad för övningen. En väg går från Skolan till Bron, 2 centimeter, vidare till Kvarnen, 4 centimeter, och till Torget, 1 centimeter. En streckad rak linje går från Skolan till Torget, 5 centimeter."><path d="M${r(A)}L${r(B)}L${r(C)}L${r(D)}" stroke="currentColor" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M${r(A)}L${r(D)}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5" fill="none"/>${PRICK(A[0], A[1], 'Skolan', 0, 24)}${PRICK(B[0], B[1], 'Bron')}${PRICK(C[0], C[1], 'Kvarnen')}${PRICK(D[0], D[1], 'Torget', 0, 24)}<text x="34" y="94" text-anchor="middle">2 cm</text><text x="${((B[0] + C[0]) / 2).toFixed(1)}" y="${((B[1] + C[1]) / 2 - 9).toFixed(1)}" text-anchor="middle">4 cm</text><text x="272" y="110" text-anchor="middle">1 cm</text><text x="140" y="148" text-anchor="middle">5 cm</text></svg>` }; })();

const S1 = [
  N('På en karta är 1 cm lika med 5 km. Mellan två byar är det 4 cm på kartan. Hur många kilometer är det i verkligheten?', 20,
    [[9,'Du har lagt ihop 4 och 5. Varje centimeter är 5 km. Hur många sådana delar finns det?'],[4,'Så många centimeter är det på kartan. Hur långt är varje centimeter på riktigt?'],[5,'Så långt är en enda centimeter. Hur många centimeter är det mellan byarna?']],
    ['Hur långt är 1 cm på den här kartan?','Rita fyra streck i rad. Skriv 5 km på varje streck.'],
    'Varje centimeter är 5 km. Det är 4 cm mellan byarna. 4 · 5 = 20 km.'),
  V('En karta visar en hel ö på ett papper. Vad berättar kartans skala?', 'Hur mycket mindre kartan är än ön',
    [['Hur många platser som finns på ön','Platserna ser man på kartan. Vad behöver man veta för att räkna ut ett avstånd?'],['Åt vilket håll norr är från ön','Det visar nordpilen. Vad har skalan med storlek att göra?']],
    ['Kan en karta vara lika stor som ön?','Tänk på vad som har hänt med ön när den fick plats på ett papper.'],
    'Kartan är en förminskad bild av ön. Skalan säger hur mycket den är förminskad.'),
  N('Titta på kartan och skalstocken. Hur många kilometer är det mellan Byn och Sjön?', 6,
    [[3,'Räknade du rutorna? Titta på talen under dem. Hur lång är varje ruta?'],[8,'Där slutar skalstocken. Var hamnar linjen från Sjön?']],
    ['Vad visar talen under skalstocken?','Följ den prickade linjen från Sjön rakt ner. Vilket tal står där?'],
    'Den prickade linjen från Sjön hamnar vid 6 på skalstocken. Linjen från Byn hamnar vid 0. Då är det 6 km emellan.', STOCK),
  V('Mellan ett torp och en kiosk ligger en sjö. En väg går runt sjön. Vilken sträcka är fågelvägen?', 'Rakt från torpet över sjön till kiosken',
    [['Längs vägen runt sjön till kiosken','Så åker en bil. Hur tar sig en fågel fram?'],['Längs stranden fram till kiosken','Stranden svänger runt vattnet. Behöver en fågel följa stranden?']],
    ['Måste en fågel följa en väg?','Tänk dig ett snöre som är spänt mellan två platser. Hur går det?'],
    'Fågelvägen är det raka avståndet mellan två platser. En fågel kan flyga rakt över sjön.'),
  N('Linus cyklar 5 km, 4 km och 2 km längs en väg till torget. Fågelvägen dit är 8 km. Hur många kilometer längre är vägen än fågelvägen?', 3,
    [[11,'Så lång är hela vägen. Hur mycket längre är den än fågelvägen?'],[19,'Du har lagt ihop vägen och fågelvägen. Vad vill man veta här?']],
    ['Hur lång är hela vägen?','Lägg ihop de tre delarna. Jämför sedan med fågelvägen.'],
    'Vägen är 5 + 4 + 2 = 11 km. Fågelvägen är 8 km. 11 − 8 = 3 km längre.'),
  T('Längst ner på många kartor finns en linje med streck och kilometer. Man kan jämföra avstånd med den. Vad heter linjen?', 'skalstock', ['skalstocken','en skalstock','skal stock'],
    [['skala','Skalan är hur mycket kartan är förminskad. Vad heter linjen som visar den?'],['skalan','Skalan är hur mycket kartan är förminskad. Vad heter linjen som visar den?'],['linjal','En linjal har man i handen. Vad heter linjen som är ritad på kartan?'],['måttstock','Nära. Men ordet börjar med något som kartan har. Vad visar hur förminskad kartan är?']],
    ['Vad heter det som visar hur mycket kartan är förminskad?','Ordet slutar med ett ord för en rak bit trä.'],
    'Linjen heter skalstock. Den visar hur långt en bit av kartan är i verkligheten.', 'Ordet är sammansatt. Den första delen handlar om hur förminskad kartan är. Vad heter det?'),
  O('På en karta är 1 cm lika med 3 km. Samira vill veta hur långt det är mellan två byar. Ordna det Samira gör.', ['Tar antalet centimeter gånger 3.','Svarar med ett antal kilometer.','Läser av hur många centimeter det är.','Lägger linjalen mellan byarna.'], 'DCAB',
    ['Vad måste Samira ha innan det går att räkna?','Börja med det Samira gör med händerna. Vad kommer efter det?'],
    'Först lägger Samira linjalen på kartan (D) och läser av (C). Sedan räknar Samira om (A) och svarar i kilometer (B).', 'Kan man räkna om centimetrarna innan man har mätt dem?'),
  V('Du ska hitta till ett bibliotek i en stadsdel. Vilken karta passar bäst?', 'Kartan där 1 cm är 100 meter',
    [['Kartan där 1 cm är 10 kilometer','Hur stor blir en hel stadsdel på den kartan? Syns gatorna?'],['Kartan där 1 cm är 100 kilometer','En sådan karta visar hela länder. Går det att hitta ett hus på den?']],
    ['Behöver du se små gator eller hela landet?','Tänk dig en gata på 200 meter. Hur lång blir den på varje karta?'],
    'När 1 cm är 100 meter syns gatorna tydligt. På de andra kartorna blir stadsdelen bara en prick.'),
  V('På en karta är 1 cm lika med 10 km. Det är 7 cm mellan två städer. Ayan svarar: 7 km. Vad har Ayan glömt?', 'Att räkna om till verkligheten',
    [['Att börja mäta på linjalens nolla','Måttet 7 cm är rätt. Vad ska man göra med måttet sedan?'],['Att följa vägen mellan städerna','Frågan är hur 7 cm blev 7 km. Hur långt är varje centimeter?']],
    ['Är varje centimeter 1 km på den här kartan?','Läs skalan en gång till. Jämför med svaret.'],
    'Varje centimeter är 10 km. Ayan har mätt rätt men inte räknat om. Rätt svar är 7 · 10 = 70 km.')
];
const S2 = [
  N('En karta har skalan 1 : 200 000. Då är 1 cm på kartan 200 000 cm i verkligheten. Hur många kilometer är 1 cm? (1 km = 100 000 cm)', 2,
    [[200,'Hur många gånger ryms 100 000 cm i 200 000 cm?'],[20,'Räkna nollorna en gång till. Hur många gånger ryms 100 000 i 200 000?'],[2000,'Så många meter är det. Hur många kilometer är det?']],
    ['Hur många centimeter är 1 km?','Jämför 200 000 med 100 000. Hur många gånger ryms det mindre talet?'],
    '100 000 cm är 1 km. 200 000 / 100 000 = 2. Alltså är 1 cm på kartan 2 km i verkligheten.'),
  N('Hiba har en vandringskarta där 1 cm är 250 meter. Stigen till utsikten är 6 cm på kartan. Hur många meter är stigen?', 1500,
    [[256,'Du har lagt ihop talen. Varje centimeter är 250 meter. Hur många centimeter är stigen?'],[1250,'Har du räknat med fem centimeter? Hur många är det?'],[150,'Kontrollera nollorna. Hur mycket är 4 · 250?']],
    ['Hur långt är 2 cm på den här kartan?','Två centimeter är 500 meter. Hur många sådana par finns i 6 cm?'],
    'Varje centimeter är 250 meter. 6 · 250 = 1 500 meter. Det är en och en halv kilometer.'),
  V('Tre kartor visar samma park. Vilken karta visar flest detaljer, till exempel bänkar och små stigar?', 'Karta C',
    [['Karta A','Där är 1 cm en hel kilometer. Hur stor blir en park då?'],['Karta B','Jämför med de andra. På vilken karta är 1 cm den kortaste sträckan?']],
    ['På vilken karta blir parken störst?','Tänk på hur många centimeter en stig på 200 meter blir på varje karta.'],
    'På karta C är 1 cm bara 50 meter. Där blir parken stor, och små saker får plats.',
    TABELL('Kartor över samma park', ['Karta','Skala','1 cm är'], [['A','1 : 100 000','1 km'],['B','1 : 20 000','200 m'],['C','1 : 5 000','50 m']])),
  V('Tabellen visar avstånd från samma stad. Varför är skillnaden så stor för Norrby?', 'Vägen till Norrby går troligen runt något stort.',
    [['Fågelvägen till Norrby är längre än den till Östby.','Titta i tabellen. Vilken by ligger närmast fågelvägen?'],['Kartan har en annan skala för resan till Norrby.','Avstånden är redan i kilometer. Vad kan få en väg att svänga långt?']],
    ['Vad kan hindra en väg från att gå rakt?','Jämför vägen och fågelvägen för varje by. Vad kan ligga i vägen?'],
    'Norrby ligger bara 18 km bort fågelvägen, men vägen är 41 km. Då måste vägen gå runt något, till exempel en fjord, en sjö eller ett berg.',
    TABELL('Avstånd från staden', ['By','Fågelvägen','Vägen'], [['Östby','20 km','24 km'],['Norrby','18 km','41 km']])),
  N('Kerstin ritar en karta där 1 cm är 4 km. En cykelled är 28 km lång. Hur många centimeter blir leden på kartan?', 7,
    [[112,'Du har räknat gånger. Ska kartan bli större eller mindre än verkligheten?'],[24,'Du har dragit bort 4. Hur många delar på 4 km ryms i 28 km?'],[32,'Du har lagt ihop talen. Hur många delar på 4 km ryms i 28 km?']],
    ['Går du från verklighet till karta eller tvärtom?','Varje centimeter ska räcka till 4 km. Hur många sådana behövs?'],
    '28 km delas i delar på 4 km. 28 / 4 = 7. Leden blir 7 cm på kartan.'),
  V('I går mätte Noah avstånd på en karta. I dag förstorar Noah kartan i en kopiator. Allt på pappret blir dubbelt så stort. Vad stämmer fortfarande?', 'Skalstocken som är ritad på kartan',
    [['Texten ”1 cm = 2 km” under kartan','Avstånden på pappret har blivit längre. Är 1 cm fortfarande 2 km?'],['Måtten i centimeter från i går','Allt på pappret har växt. Vad händer med antalet centimeter?']],
    ['Vad växer lika mycket som kartan?','Tänk på vad som är ritat och vad som är skrivet med ord och siffror.'],
    'Skalstocken är ritad på kartan. Den blir dubbelt så lång när kartan blir dubbelt så stor. Därför stämmer den. Texten med 1 cm stämmer inte längre.'),
  N('På kartan är 1 cm lika med 3 km. Hur många kilometer är vägen från Skolan till Torget, förbi Bron och Kvarnen?', 21,
    [[15,'Så lång är den streckade linjen. Vilken linje är vägen?'],[7,'Så många centimeter är vägen. Hur långt är varje centimeter?'],[36,'Du har räknat med den streckade linjen också. Åker man på den?']],
    ['Vilka delar består vägen av?','Lägg ihop vägens centimeter. Räkna sedan om till kilometer.'],
    'Vägen är 2 + 4 + 1 = 7 cm på kartan. Varje centimeter är 3 km. 7 · 3 = 21 km. Den streckade linjen är fågelvägen.', VAGEN),
  V('På karta A är 1 cm lika med 1 km. På karta B är 1 cm lika med 2 km. Samma skidtur finns på båda. Hur ser turen ut på karta B?', 'Hälften så lång som på karta A',
    [['Dubbelt så lång som på karta A','Varje centimeter räcker längre på karta B. Behövs det fler eller färre centimeter?'],['Lika lång som på karta A','Turen är lika lång på riktigt. Men är kartorna lika mycket förminskade?']],
    ['På vilken karta räcker en centimeter längst?','Pröva med en tur på 8 km. Hur många centimeter blir den på varje karta?'],
    'En tur på 8 km blir 8 cm på karta A men 4 cm på karta B. Karta B är mer förminskad.'),
  V('En karta har ingen skala. Men du vet att vägen mellan två byar är 12 km. På kartan är den 4 cm. Hur räknar du ut andra avstånd?', 'Räkna med att 1 cm är 3 km.',
    [['Räkna med att 1 cm är 8 km.','Du har dragit bort 4 från 12. Hur kan 12 km delas på 4 cm?'],['Räkna med att 1 cm är 1 km.','Pröva: hur lång blir vägen mellan byarna då? Stämmer det?']],
    ['Hur många kilometer hör till varje centimeter?','Dela den kända sträckan i lika stora delar, en för varje centimeter.'],
    '4 cm är 12 km. Då är 1 cm lika med 12 / 4 = 3 km. Med det kan man räkna ut andra avstånd på samma karta.')
];
const S3 = [
  V('Nora säger: ”En karta i 1 : 500 000 visar mer detaljer än en i 1 : 50 000, för talet är större.” Vad har Nora missat?', 'Ett större tal betyder att kartan är mer förminskad.',
    [['Ett större tal betyder att kartan är ritad på större papper.','Skalan säger inget om pappret. Vad säger den om verkligheten?'],['Talet säger bara hur många platser som är med på kartan.','Platserna räknas inte i skalan. Vad jämför skalan?']],
    ['Vad betyder talet efter kolon?','Räkna ut hur långt 1 cm är på de två kartorna. Vilken karta har plats för små saker?'],
    'På den ena kartan är 1 cm lika med 5 km. På den andra är 1 cm bara 500 meter. Kartan i 1 : 50 000 är mindre förminskad och har plats för fler detaljer.'),
  N('Avståndet mellan två öar är 6 cm på karta A, där 1 cm är 5 km. På karta B är 1 cm lika med 3 km. Hur många centimeter är det mellan öarna på karta B?', 10,
    [[30,'Så många kilometer är det i verkligheten. Hur många centimeter blir det på karta B?'],[18,'Du har räknat 6 · 3. Vilken karta hör måttet 6 cm till?'],[4,'Skillnaden mellan kartorna räcker inte. Hur långt är det i verkligheten?'],[8,'Räkna i två steg. Hur många kilometer är det mellan öarna?']],
    ['Vad är lika på de två kartorna?','Ta reda på det verkliga avståndet först. Använd sedan karta B.'],
    'I verkligheten är det 6 · 5 = 30 km. På karta B är varje centimeter 3 km. 30 / 3 = 10 cm.'),
  V('Fatima hinner cykla högst 13 km. På kartan är 1 cm lika med 2 km. Vilken väg kan Fatima välja?', 'Vägen förbi kvarnen',
    [['Vägen längs sjön','Lägg ihop de två delarna och räkna om till kilometer. Blir det högst 13?'],['Vägen över berget','Lägg ihop de två delarna och räkna om till kilometer. Blir det högst 13?']],
    ['Vilka tal i tabellen hör till samma väg?','Räkna ut hur många centimeter 13 km är på kartan. Vilken väg är kortare än så?'],
    'Vägen förbi kvarnen är 4 + 2 = 6 cm, alltså 12 km. Vägen längs sjön är 16 km och vägen över berget 14 km.',
    TABELL('Tre vägar till torget', ['Väg','Första delen','Andra delen'], [['längs sjön','5 cm','3 cm'],['förbi kvarnen','4 cm','2 cm'],['över berget','2 cm','5 cm']])),
  V('En räddningshelikopter kan flyga fågelvägen. En bil måste följa vägen. Till vilken stuga gör helikoptern störst nytta?', 'Björkstugan, där vägen är mycket längre än fågelvägen',
    [['Mosstugan, där fågelvägen är längre än till Björkstugan','Helikoptern flyger längst dit. Men hur mycket kortare än bilens väg är det?'],['Mosstugan, där bilen kan köra nästan hela vägen rakt','Om vägen är nästan rak, hur mycket tjänar man på att flyga?']],
    ['Hur många kilometer sparar helikoptern till varje stuga?','Räkna ut skillnaden mellan vägen och fågelvägen på varje rad.'],
    'Till Björkstugan sparar helikoptern 35 − 14 = 21 km. Till Mosstugan sparar den bara 22 − 20 = 2 km.',
    TABELL('Avstånd till två stugor', ['Stuga','Fågelvägen','Vägen'], [['Björkstugan','14 km','35 km'],['Mosstugan','20 km','22 km']])),
  N('En kanal är 2 km lång. På en karta är den 5 cm. Hur många meter är 1 cm på kartan?', 400,
    [[10,'Du har räknat 2 · 5. Vad händer om du delar kanalen i fem lika delar?'],[250,'Vilket tal delade du med? Hur många centimeter är kanalen?'],[4000,'Hur många meter är 2 km? Räkna nollorna en gång till.'],[40,'Hur många meter är 2 km? Räkna nollorna en gång till.']],
    ['Hur många meter är 2 km?','Dela kanalen i lika många delar som det finns centimeter.'],
    '2 km är 2 000 meter. Kanalen är 5 cm på kartan. 2 000 / 5 = 400. Varje centimeter är 400 meter.'),
  V('Hanna räknar ut ett avstånd på en karta. Skalan är 1 : 40 000 och måttet är 5 cm. På vilken rad blir det fel?', 'Rad 4',
    [['Rad 2','100 cm är 1 meter. Hur många meter är 40 000 cm?'],['Rad 3','Varje centimeter är 400 meter. Hur mycket blir fem sådana?']],
    ['Vilka enheter byts på varje rad?','Kontrollera en rad i taget. Räkna nollorna när en enhet byts.'],
    '1 km är 1 000 meter. Då är 2 000 meter 2 km, inte 20 km. Rad 1, 2 och 3 stämmer.',
    RADER('1 cm på kartan är 40 000 cm i verkligheten.','40 000 cm är 400 meter.','5 cm på kartan är 5 · 400 = 2 000 meter.','2 000 meter är 20 km.')),
  O('Fyra kartor är lika stora på pappret. Ordna dem efter hur stort område de visar. Börja med det minsta området.', ['En karta i skala 1 : 1 000 000','En karta i skala 1 : 250 000','En karta i skala 1 : 10 000','En karta i skala 1 : 50 000'], 'CDBA',
    ['Vilken karta är minst förminskad?','Ju mer förminskad kartan är, desto mer av världen får plats. Vad betyder det för talen?'],
    'Ett litet tal efter kolon betyder att kartan är lite förminskad och visar ett litet område. Ordningen är C, D, B, A.', 'Räkna ut hur långt 1 cm är på två av kartorna. Vilken visar då minst?'),
  V('En väg slingrar sig på kartan. Du vill veta hur lång den är. Vilket sätt ger det säkraste måttet?', 'Lägga en tråd längs vägen och sedan mäta tråden',
    [['Mäta rakt från start till mål och lägga till en centimeter','Hur vet man att det ska vara just en centimeter? Hur kan man följa svängarna?'],['Mäta rakt från start till mål två gånger och jämföra','Då får man samma mått igen. Vilken sträcka är det man mäter?']],
    ['Vad missar en rak linjal?','Vägen svänger. Vad kan svänga på samma sätt som vägen?'],
    'En rak linjal mäter fågelvägen. En tråd kan följa svängarna. När man sträcker ut tråden går den att mäta med linjal.'),
  V('Omar mäter samma väg med tråd på två kartor. Omar räknar rätt båda gångerna. Varför blir svaren olika?', 'Små svängar syns inte på den mer förminskade kartan.',
    [['Vägen är ritad som en rak linje på båda kartorna.','Då skulle svaren bli lika. Vad kan skilja kartorna åt?'],['Den mer förminskade kartan har fel skala för vägar.','Omar räknade rätt. Vad händer med små saker när allt blir mindre?']],
    ['På vilken karta får små detaljer plats?','Jämför skalorna. Vad händer med en liten kurva när kartan förminskas mycket?'],
    'I skala 1 : 500 000 är det inte plats för små kurvor. Vägen ritas då rakare. Därför blir måttet kortare än på kartan i 1 : 50 000.',
    TABELL('Samma väg på två kartor', ['Skala','Omars svar'], [['1 : 50 000','23 km'],['1 : 500 000','20 km']]))
];

omrade({ arskurs:'5', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak5-skala-och-avstand', spar:1, uppgift:S1[0] },
    { del:'geografi-ak5-skala-och-avstand', spar:1, uppgift:S1[3] },
    { del:'geografi-ak5-skala-och-avstand', spar:2, uppgift:S2[1] },
    { del:'geografi-ak5-skala-och-avstand', spar:2, uppgift:S2[5] },
    { del:'geografi-ak5-skala-och-avstand', spar:3, uppgift:S3[0] },
    { del:'geografi-ak5-skala-och-avstand', spar:3, uppgift:S3[1] }
  ],
  delar:{
    'geografi-ak5-skala-och-avstand':{
      titel:'Skala och avstånd',
      forklaring:[
        'En karta är en förminskad bild av verkligheten. [[Skalan|skala]] visar hur mycket den är förminskad. Då kan man räkna ut ett [[avstånd]].',
        'Mät på kartan i centimeter. Ta reda på hur långt 1 cm är i verkligheten. Räkna sedan gånger. På många kartor finns också en [[skalstock]] att jämföra med.',
        'Skalan 1 : 100 000 betyder att 1 cm på kartan är 100 000 cm på riktigt. Det är 1 [[kilometer]]. Ett större tal efter kolon betyder att kartan är mer förminskad. Då visar den ett större område men färre [[detaljer]].',
        '[[Fågelvägen|fågelvägen]] är det raka avståndet. Vägen är nästan alltid längre, för den går runt sjöar, berg och hus. I appen får du alla mått i texten. Mät inte på skärmen, för skärmar är olika stora.'
      ],
      exempel:{ titel:'Exempel: hur långt är det till fyren?', steg:[
        'På kartan står det: 1 cm är 6 km.',
        'Mellan hamnen och fyren är det 3 cm på kartan.',
        'Varje centimeter är 6 km. Jag räknar 3 · 6 = 18.',
        'Jag svarar med rätt enhet: 18 km fågelvägen.',
        'Rimligt? Ja, avståndet på riktigt ska vara mycket större än 3 cm.'
      ] },
      ord:{
        'skala':'Hur mycket mindre kartan är än verkligheten.',
        'avstånd':'Hur långt det är mellan två platser.',
        'skalstock':'En linje på kartan som visar hur långt en bit är i verkligheten.',
        'kilometer':'1 000 meter. Förkortas km.',
        'fågelvägen':'Det raka avståndet mellan två platser.',
        'förminskad':'Gjord mindre än den är på riktigt.',
        'detaljer':'Små saker, till exempel stigar och hus på en karta.',
        'kolon':'Tecknet : som står mellan talen i en skala.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Du har två kartor. Karta A visar en park, och där är 1 cm lika med 50 meter. Karta B visar ett helt län, och där är 1 cm lika med 5 km. Förklara skillnaden mellan kartorna. När har man nytta av dem? Skriv 4–7 meningar.',
        checklista:['Jag förklarar vad skala betyder.','Jag skriver vilken karta som är mest förminskad.','Jag ger ett exempel för varje karta.','Jag har skrivit 4–7 meningar.'],
        exempel:'Skalan visar hur mycket kartan är förminskad. På karta A …',
        modell:{
          1:'Skalan visar hur mycket kartan är förminskad. Karta B är mest förminskad. På karta A ser man stigar och bänkar. Den är bra när man letar efter lekplatsen. Karta B är bra när man ska åka bil till en annan stad.',
          2:'Skalan berättar hur mycket mindre kartan är än verkligheten. På karta A är 1 cm bara 50 meter, så där får små saker plats. Den passar när man ska hitta en bänk i parken. På karta B är 1 cm hela 5 km. Den är mer förminskad och visar ett större område. Den passar när man planerar en bilresa.',
          3:'Skala betyder hur mycket kartan är förminskad. På karta B är 1 cm 5 000 meter, och på karta A är 1 cm 50 meter. Karta B är alltså 100 gånger mer förminskad. Därför får ett helt län plats, men en park blir bara en liten prick. Den som ska köra genom länet har nytta av karta B. Den som letar efter en stig i parken behöver karta A. Ingen karta är bäst till allt, för det beror på vad man ska göra.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografins-metoder-och-verktyg === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 5: Hållbar utveckling. */
/* Alla texter och namn är skrivna för övningen. Reglerna följer Naturvårdsverkets sidor om allemansrätten, lästa 2026-12-25. */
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

const S1 = [
  V('Skogen ägs av familjen Berg. Hiba och en vuxen vill gå en promenad där. Får de det?', 'Ja, allemansrätten gäller i skogen',
    [['Nej, bara den som äger skogen får gå där','Så är det i många länder. Vad gör allemansrätten möjligt i Sverige?'],['Ja, om de betalar en avgift till familjen','Kostar det något att gå i skogen? Vad säger allemansrätten?']],
    ['Vad betyder allemansrätten?','Dela upp ordet: alle – mans – rätt. Vem har rätten?'],
    'Allemansrätten betyder att alla får vara i naturen, också på mark som någon annan äger. De ska visa hänsyn mot djur, natur och människor.'),
  V('En stig går genom en hage med kor. Det finns en grind. Vad är viktigast när man har gått igenom grinden?', 'Att stänga den efter sig',
    [['Att lämna den på glänt för nästa person','Vad kan korna göra om grinden inte är stängd?'],['Att klättra över den nästa gång','En grind kan gå sönder. Hur använder man den på bästa sätt?']],
    ['Varför har markägaren satt upp ett stängsel?','Tänk på djuren i hagen. Vad händer om de kommer ut på en väg?'],
    'Djuren ska inte kunna smita ut. Därför stänger man grinden. I hagen är man lugn och håller långt avstånd till djuren.'),
  V('Leo vill ta med kottar och en torr kvist hem till ett bygge. Vad får Leo ta?', 'Det som redan ligger på marken',
    [['Det som går att bryta av för hand','Vad händer med ett träd som får ett sår? Kan man ta något som trädet har tappat?'],['Det som växer längst ner på trädet','Växer grenen fortfarande? Hur kan Leo få kvistar utan att skada trädet?']],
    ['Kan man ta något från naturen utan att skada det som lever?','Levande grenar får man inte bryta. Vad finns det mer i skogen?'],
    'Man får ta kottar och torra kvistar som ligger på marken. Man får inte bryta av levande grenar. Då får trädet sår och kan dö.'),
  T('Några växter i naturen är ovanliga och skyddade enligt lag. Dem får man inte plocka. Vad kallas de med ett ord?', 'fridlysta', ['fridlyst','fridlysta växter','de är fridlysta','fridlysta blommor','fridlysning'],
    [['skyddade','Ja, de är skyddade. Men det finns ett eget ord som börjar på fri. Vilket?'],['ovanliga','De är ofta ovanliga. Vad kallas de när lagen skyddar dem?'],['förbjudna','Det är förbjudet att plocka dem. Vilket ord används om själva växterna?']],
    ['Vilket ord har med frid, alltså lugn och ro, att göra?','Ordet börjar på fri och har nio bokstäver när det handlar om flera växter.'],
    'Växterna är fridlysta. På länsstyrelsens webbplats kan man se vilka de är. De är olika i olika delar av landet.', 'Ordet säger att växterna ska få vara i fred. Hur börjar det?'),
  V('Området närmast ett hus kallas hemfridszon. Där har de som bor rätt att vara ifred. Var kan man troligen sätta sig och fika?', 'På en kulle långt från husen',
    [['På gräsmattan bredvid ett växthus','Vem använder gräsmattan? Kan de som bor där känna sig störda?'],['Vid en utemöbel framför en stuga','Utemöbeln hör till stugan. Är platsen långt från huset?']],
    ['Vem kan bli störd på varje plats?','Tänk på hur långt det är till närmaste hus där någon bor.'],
    'Fikar man länge behöver man vara längre bort än när man bara går förbi. På kullen stör man ingen. De andra platserna hör till ett hem.'),
  O('En klass ska ha picknick i skogen. Ordna det som är klokt att göra med skräpet.', ['Samla ihop allt skräp efter maten.','Packa en påse för skräp hemma.','Slänga påsen i en soptunna.','Titta en gång till att inget ligger kvar på marken.'], 'BADC',
    ['Vad behöver klassen göra redan innan de åker?','Vad är sist: att slänga påsen eller att titta efter på platsen?'],
    'Först packar man en påse (B). Efter maten samlar man ihop skräpet (A) och tittar en gång till (D). Till sist slänger man påsen (C).', 'Kan man samla skräp utan att ha något att lägga det i?'),
  V('Skylten sitter vid ett naturreservat, ett skyddat område. Vad stämmer?', 'Man får gå där men följer skyltens regler',
    [['Man får inte gå där eftersom det är skyddat','Läs skylten. Vad säger den om att gå?'],['Man får göra som i vilken skog som helst','Läs skylten. Vad är inte tillåtet just här?']],
    ['Gäller samma regler överallt i naturen?','Läs en rad i taget. Vad får man göra, och vad får man inte göra?'],
    'I ett naturreservat får man oftast vara, men det kan finnas egna regler. De skyddar växter, djur och mark. Därför läser man skylten först.',
    TEXT('Naturreservatet Storängen (skrivet för övningen)', 'Välkommen hit! Gå på stigarna.', 'Ha hunden i koppel hela året.', 'Tält är inte tillåtet.')),
  V('En vuxen och ett barn vill plocka blåbär i en skog. De är osäkra på en del av bären. Vad är klokast?', 'Bara äta bär som den vuxna känner igen säkert',
    [['Smaka på ett enda bär av varje sort först','Några bär är giftiga. Räcker det med ett för att bli sjuk?'],['Äta de bär som fåglarna i skogen också brukar äta','Fåglar tål en del bär som människor inte tål. Vad kan man lita på i stället?']],
    ['Vad måste man veta om ett bär innan man äter det?','Man får plocka vilda bär. Men vem kan avgöra om de går att äta?'],
    'Allemansrätten säger att man får plocka vilda bär. Den säger inte vilka som går att äta. Ät bara det som en vuxen säkert känner igen.'),
  N('En grupp går en slinga på 6 km. De plockar upp skräp som andra har lämnat. På varje kilometer hittar de 4 burkar. Hur många burkar plockar de upp?', 24,
    [[10,'Du har lagt ihop talen. Det är 4 burkar på varje kilometer. Hur många kilometer går de?'],[20,'Kontrollera antalet kilometer. Har du räknat med alla?']],
    ['Hur många burkar är det på 2 km?','Rita en rad med sex streck, ett för varje kilometer. Skriv 4 på varje.'],
    'Det är 6 kilometer med 4 burkar på varje. 6 · 4 = 24 burkar.'),
T('Det har inte regnat på länge, och skogen är torr. Kommunen beslutar att man inte får göra upp eld i naturen. Vad kallas ett sådant beslut?', 'eldningsförbud', ['ett eldningsförbud','eldningsförbudet','eldningsforbud','eldnings förbud'],
    [['brandlarm','Ett brandlarm säger till när det brinner. Vad heter beslutet som gör att det inte börjar brinna?'],['brandfara','Brandfaran är skälet. Vad heter själva beslutet?'],['förbud','Ja, det är ett förbud. Vad är det man inte får göra?']],
    ['Vad är det man inte får göra?','Sätt ihop två ord: ett som handlar om att elda och ett som betyder att man inte får.'],
    'Det heter eldningsförbud. Ibland är det skärpt, och då är reglerna ännu strängare. Kolla alltid vad som gäller i kommunen innan ni går ut.', 'Ordet börjar på elda. Vad kallas det när man inte får göra något?')
];
const S2 = [
  V('En åker är full av vete i juli. På andra sidan åkern ligger badplatsen. Varför ska man ta vägen runt?', 'Vetet trampas ner och går förlorat.',
    [['Åkern räknas som en tomt där någon bor.','En tomt ligger vid ett hus. Vad är det man skyddar på en åker?'],['Marken på en åker är för mjuk att gå på.','Marken bär nog. Men vad står i vägen för fötterna?']],
    ['Vem har arbetat med det som växer på åkern?','Tänk på vad vetet ska bli. Vad händer om många går där?'],
    'På åkern växer mat som en bonde har sått. Går man där trampas skörden ner. Därför går man runt, till exempel på en väg eller stig.'),
  V('Vid en sjö finns en brygga långt från alla hus. Den syns inte från något hus. En familj vill bada från den. Vad gäller?', 'De får låna den en stund men flyttar sig om ägaren kommer.',
    [['De får inte röra den, för någon annan har byggt den.','Bryggan ligger inte på en tomt. Kan man låna den utan att störa?'],['De får ha den hela dagen, för de kom dit först.','Vem äger bryggan? Vad gör man om ägaren vill använda den?']],
    ['Stör familjen någon där?','Tänk på både familjen och ägaren. Hur kan det bli bra för båda?'],
    'En brygga som ligger långt från tomter får man låna en kort stund. Behöver ägaren bryggan ska man flytta sig. Hör bryggan till en tomt får man inte vara där.'),
  V('En stor grupp scouter vill tälta med 25 tält på en äng en natt. Varför måste de fråga markägaren?', 'Många tält sliter mycket mer på marken än några få.',
    [['Allemansrätten gäller inte för föreningar och grupper.','Allemansrätten gäller alla. Vad är speciellt med just den här gruppen?'],['Man måste fråga om lov varje gång man tältar.','Två eller tre tält en natt går oftast bra. Vad är annorlunda här?']],
    ['Vad händer med gräset när väldigt många är på samma plats?','Jämför med en familj som har ett tält. Vad blir skillnaden?'],
    'Ett par tält någon enstaka natt går oftast bra. Men 25 tält sliter hårt på marken och ger mer skräp. Därför ska en stor grupp fråga markägaren om lov.'),
  V('Tabellen visar en stig i en skog. Vad är den troligaste förklaringen till att stigen har blivit bredare?', 'Många cyklar när marken är blöt och går runt lerpölar.',
    [['Träden vid stigen har vuxit och tagit mer plats.','Om träden tar mer plats, blir stigen bredare då? Vad har ökat i tabellen?'],['Markägaren har byggt om stigen till en bilväg.','Står det något om bilar? Vad har ökat i tabellen?']],
    ['Vad är annorlunda år 2025 jämfört med år 2015?','Vad händer med mjuk mark när många däck och skor kör och trampar där?'],
    'Fler använder stigen, och många cyklar när den är blöt. Då blir det lera, och folk tar vägen bredvid. Så blir stigen bredare och växter försvinner.',
    TABELL('En stig i skogen (skrivet för övningen)', ['','År 2015','År 2025'], [['Cyklar per vecka','20','190'],['Efter regn','få cyklar','många cyklar'],['Stigens bredd','1 meter','3 meter']])),
  V('I april ruvar fåglarna på en liten ö. Ruva betyder att ligga på äggen och värma dem. En familj paddlar förbi. Vad är bäst?', 'Att paddla förbi på långt avstånd utan att gå i land',
    [['Att gå i land och titta på fåglarna helt tyst','Fåglarna kan ändå bli rädda. Vad händer med äggen om de flyger iväg?'],['Att gå i land på den sida av ön där inga bon syns från kanoten','Hur vet man var bona finns? Kan fåglarna bli rädda ändå?']],
    ['Vad händer med äggen om fågeln flyger iväg?','Tänk på vad ägget behöver och hur nära man kan komma utan att störa.'],
    'En rädd fågel lämnar boet, och då blir äggen kalla. Allemansrätten kräver hänsyn mot djuren. På en del öar är det dessutom förbjudet att gå i land.'),
  O('Alma och en vuxen planerar en natt i tält i ett naturreservat. Ordna det de gör.', ['De packar ihop och kontrollerar att inget ligger kvar.','De läser reservatets regler på länsstyrelsens webbplats.','De sätter upp tältet på en plats där det är tillåtet.','De packar och reser till reservatet.'], 'BDCA',
    ['Vad behöver de veta innan de packar tältet?','Tänk: före resan, resan, kvällen och morgonen.'],
    'Först läser de reglerna (B). Sedan packar de och reser (D). På plats sätter de upp tältet där det är tillåtet (C). På morgonen packar de ihop allt (A).', 'I en del reservat får man inte tälta alls. När är det bra att få veta det?'),
  V('Fiske med spö är fritt längs havets kust och i Sveriges fem största sjöar. I andra sjöar gäller andra regler. Amir och en vuxen vill fiska i en liten skogssjö. Vad behövs?', 'Ett fiskekort eller lov från den som har rätt till fisket',
    [['Bara ett spö, för fiske ingår i allemansrätten','Är skogssjön en av de fem största sjöarna? Vad står det om andra sjöar?'],['Inget alls, om de släpper tillbaka alla fiskar de får','Reglerna gäller själva fisket. Vad krävs i mindre sjöar?']],
    ['Är den lilla sjön en av de fem största?','Alla får vara vid sjön. Men vem bestämmer om man får fånga fisken?'],
    'Fiske ingår inte i allemansrätten. I små sjöar behöver man ett fiskekort eller lov. Kortet hjälper också till att skydda fisken i sjön.'),
  V('En markägare spikar upp skylten ”Privat skog – gå inte här” mitt i skogen. Inget hus finns nära. Vad är rätt att göra?', 'Berätta om skylten för kommunen',
    [['Riva ner skylten och ta med den hem','Skylten är någon annans. Vem kan avgöra om den får sitta där?'],['Vända om, för ägaren bestämmer vem som får gå','Gäller allemansrätten i skogen? Vem kan kontrollera skylten?']],
    ['Får en markägare stänga ute folk från en vanlig skog?','Fundera på vem som sköter regler på en ort. Får man själv ta bort andras saker?'],
    'I en vanlig skog får alla gå. En skylt som stänger ute folk kräver tillstånd från kommunen. Man får inte ta ner den själv, men man kan säga till kommunen.'),
  V('Naturvårdsverket säger att man ska ta med matrester hem. Farah säger: ”Ett äpple är ju natur.” Vilket svar till Farah är bäst?', 'Djur kan bli sjuka av rester, och andra vill ha en fin plats.',
    [['Äpplen ruttnar aldrig, så skräpet ligger kvar för alltid.','Ett äpple ruttnar till slut. Vilka kan ändå få problem av matrester?'],['Allt som är natur får ligga kvar, så äpplet är okej.','Vad säger Naturvårdsverket om matrester? Vad kan hända med djuren?']],
    ['Vilka mer än människor kan hitta matresterna?','Allemansrätten handlar om hänsyn. Vem ska man visa hänsyn till här?'],
    'Ett äpple bryts ner, men det tar tid. Matrester kan göra djur sjuka. Lämnar många rester blir platsen tråkig för nästa besökare.'),
V('Det är inget eldningsförbud. Moa och en vuxen vill göra upp en liten eld. Det finns ingen färdig eldstad. Var är det klokast att elda?', 'På grus nära vatten, långt från träd och torrt gräs',
    [['På en slät berghäll, för sten kan aldrig börja brinna','Berget brinner inte. Men vad kan hända med sten som blir mycket varm?'],['På mossa i skogen, för den är mjuk och ofta fuktig','Vad händer om det ligger kvar glöd nere i mossan?']],
    ['Vad kan ta skada eller börja brinna på varje plats?','Tänk på två saker: marken under elden och hur ni ska släcka den.'],
    'Grus och sand brinner inte. En berghäll kan spricka av värmen, och i mossa kan det glöda länge utan att det syns. Släck elden med mycket vatten. Låt den vuxna kontrollera att det inte finns någon glöd kvar. Stoppa aldrig handen i askan.')
];
const S3 = [
  V('Läs texten. Vilken förklaring visar bäst att allemansrätten är både en rätt och ett ansvar?', 'De fick tälta, men de såg till att platsen blev som förut.',
    [['De fick tälta, och de hade tur med vädret hela natten.','Rätten finns med. Men vad gjorde de för naturen och för andra?'],['De frågade ingen, för rätten är viktigare än ansvaret.','Säger texten att ansvaret är mindre viktigt? Vad gjorde de på morgonen?']],
    ['Vad fick gruppen göra? Vad tog de ansvar för?','Leta efter två saker: något de hade rätt till och något de gjorde av hänsyn.'],
    'Gruppen använde sin rätt när de tältade på någon annans mark. De tog ansvar när de valde tålig mark, höll avstånd och lämnade platsen fin.',
    TEXT('En natt vid Långtjärn', 'Tre vuxna vänner tältade en natt i en skog som ett företag äger. De letade länge efter en bra plats. En äng med ovanliga blommor valde de bort. Till slut fann de torr och hård mark. Närmaste hus låg långt bort, bakom en kulle.', 'På morgonen hittade de en gammal plastpåse som någon annan hade lämnat. Den tog de med. När de gick syntes bara lite platt gräs. En vecka senare hade gräset rest sig. Då kunde ingen se att de hade varit där. De berättade för andra om platsen.')),
  V('Två personer vill göra saker i samma skog. Vems sak kräver markägarens lov, och varför?', 'Oskars, för mossan växer sakta och tas i stor mängd.',
    [['Leilas, för bären hör till den som äger skogen.','Vilda bär får plockas. Vad skiljer Oskars plan från Leilas?'],['Ingens, för allt som växer vilt får plockas fritt.','Gäller det stora mängder av allt? Tänk på hur fort det växer upp igen.']],
    ['Hur mycket tar var och en, och vad händer sedan?','Jämför hur snabbt bär och mossa kommer tillbaka.'],
    'Vilda bär får man plocka, och nya kommer nästa år. Små mängder mossa får man ta för eget bruk. Men tio säckar är mycket, och mossa växer sakta. Då måste man fråga.',
    TABELL('Planer i skogen', ['Person','Vill ta','Växer upp igen'], [['Leila','en hink blåbär','nästa år'],['Oskar','tio säckar mossa','efter många år']])),
  V('Aylin säger: ”Det finns ingen regel om hur många meter från ett hus man får gå. Då får man gå hur nära man vill.” Vad har Aylin missat?', 'De som bor där får inte störas.',
    [['Regeln är alltid hundra meter.','Aylin har rätt i att det inte finns ett bestämt antal meter. Vad avgör i stället?'],['Man får aldrig gå förbi ett hus.','Man får passera hus. Men vad ska man tänka på?']],
    ['Varför finns det en hemfridszon?','Jämför ett hus bakom en tät häck med ett hus på en öppen slätt. Var syns man mest?'],
    'Det finns inget bestämt antal meter. Det som avgör är om de som bor där blir störda. Vid en tät häck kan man gå nära, men på öppen mark behövs längre avstånd.'),
  V('Kommunen vill att färre bryter mot reglerna vid en utsiktsplats. Vilket förslag löser det största problemet i tabellen?', 'Fler soptunnor och skyltar om skräp',
    [['Fler skyltar om hundar i koppel','Titta på raden med lösa hundar. Är det flest fall där?'],['Ett staket runt hela utsiktsplatsen','Då kan ingen komma dit. Hur kan man lösa det vanligaste problemet?']],
    ['Vilken rad har det största talet?','Välj ett förslag som passar till just den raden. Får folk fortfarande besöka platsen?'],
    'Skräp är det vanligaste problemet, med 48 fall. Soptunnor och skyltar gör att fler tar hand om sitt skräp. Då kan alla fortfarande använda platsen.',
    TABELL('Problem under en sommar (skrivet för övningen)', ['Problem','Antal'], [['Skräp','48'],['Lösa hundar','7'],['Brutna grenar','12']])),
  V('En förening vill samla in skräp vid en strand. Vilken plan är bäst för både naturen och människorna?', 'Städa i september, när fåglarnas ungar har blivit stora',
    [['Städa i maj, när skräpet syns bäst mellan de små bona','Vad gör fåglarna på stranden i maj? Hur påverkas de av många människor?'],['Städa i juli, och be alla badande att lämna stranden en dag','Får människor vara på stranden? Finns det en tid då ingen störs?']],
    ['Vilka använder stranden under olika delar av året?','Tänk på vad fåglar gör på våren och vad människor gör på sommaren.'],
    'På våren har många fåglar ägg och ungar. I juli är det många som badar. I september stör man färre, och skräpet blir ändå borta.'),
  O('Så kan en omtyckt plats slitas. Ordna från orsak till följd.', ['Hundratals besökare går på samma ställe.','Regnet sköljer bort den lösa jorden.','En bild på platsen sprids till många.','Växterna trampas ner och jorden syns.'], 'CADB',
    ['Varför kommer det plötsligt fler besökare?','Växternas rötter håller fast jorden. Vad händer när växterna är borta?'],
    'Bilden sprids (C). Många kommer (A). Växterna trampas ner (D). Då håller inga rötter fast jorden, och regnet sköljer bort den (B).', 'Vad måste ha hänt med växterna innan regnet kan ta med sig jorden?'),
  V('Här är tre regler. Stäng grinden till hagen. Gå inte över en åker med vete. Låt inte hunden springa lös på våren. Vad har reglerna gemensamt?', 'De skyddar djur eller växter mot skada.',
    [['De gäller bara under vissa månader.','Stämmer det också för grinden?'],['De skyddar människor mot farliga djur.','Vem har nytta av att vetet får stå kvar?']],
    ['Vad kan hända om någon bryter mot varje regel?','Skriv en följd för varje regel. Vad är likt i dem?'],
    'Är grinden öppen kan korna komma ut på en väg. Vetet kan trampas ner. En lös hund kan skrämma fåglar som har ungar. Reglerna finns för att inget ska skadas.'),
  V('Många vill kunna gå överallt. En bonde vill skydda sin åker. Vilken lösning visar mest hänsyn åt båda håll?', 'Bonden och kommunen gör en stig längs åkerns kant.',
    [['Bonden stänger all mark, även skogen bredvid åkern.','Vem får sin vilja igenom då? Gäller allemansrätten i skogen?'],['Alla går rakt över åkern men bara en gång var.','Vad händer med skörden om hundra personer går en gång var?']],
    ['Vad behöver var och en: de som går och bonden?','Pröva varje lösning två gånger. Först som den som går, sedan som bonden.'],
    'En stig vid sidan om gör att folk kommer fram och att skörden får växa. De andra förslagen är bra bara för den ena sidan.'),
  N('Ett tält sliter bort växter på 5 m². En grupp har 12 tält. Den andra har 3 tält. Hur många kvadratmeter mer sliter den stora gruppen?', 45,
    [[60,'Så mycket sliter den stora gruppen. Hur mycket sliter den lilla?'],[15,'Så mycket sliter den lilla gruppen. Vad är frågan?'],[9,'Så många fler tält är det. Hur mycket sliter varje tält?'],[75,'Du har lagt ihop grupperna. Vad betyder ”hur mycket mer”?']],
    ['Hur många fler tält har den stora gruppen?','Räkna ut hur mycket varje grupp sliter. Jämför sedan talen.'],
    'Den stora gruppen sliter 12 · 5 = 60 m². Den lilla sliter 3 · 5 = 15 m². 60 − 15 = 45 m² mer. Det är ett skäl till att stora grupper ska fråga om lov.'),
V('En familj vill grilla vid en fast grillplats i skogen. Det är torrt, och på radion säger de att det är eldningsförbud i flera kommuner. Vad måste familjen ta reda på?', 'Om förbudet gäller i kommunen, och om det är skärpt',
    [['Om det finns andra som grillar där just nu','Kan man vara säker på att andra följer reglerna?'],['Om grillplatsen har plats för hela familjen','Det är bra att veta. Men säger det om det är tillåtet att grilla?']],
    ['Är reglerna lika överallt och vid alla förbud?','Det finns två sorters förbud. Vad kan skilja dem åt på en fast grillplats?'],
    'Vid eldningsförbud kan det vara tillåtet att grilla på fasta grillplatser. Vid skärpt eldningsförbud får man oftast inte grilla där heller. Kommunens eller länsstyrelsens webbplats visar vad som gäller. Är familjen osäker tar de med mat som inte behöver värmas.')
];

omrade({ arskurs:'5', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak5-allemansratten', spar:1, uppgift:S1[0] },
    { del:'geografi-ak5-allemansratten', spar:1, uppgift:S1[2] },
    { del:'geografi-ak5-allemansratten', spar:2, uppgift:S2[1] },
    { del:'geografi-ak5-allemansratten', spar:2, uppgift:S2[2] },
    { del:'geografi-ak5-allemansratten', spar:3, uppgift:S3[2] },
    { del:'geografi-ak5-allemansratten', spar:3, uppgift:S3[7] }
  ],
  delar:{
    'geografi-ak5-allemansratten':{
      titel:'Allemansrätten',
      forklaring:[
        '[[Allemansrätten|allemansrätten]] betyder att alla får vara i naturen i Sverige. Det gäller också på mark som någon annan äger. Man får till exempel gå, cykla, bada och plocka vilda bär.',
        'Rätten är också ett ansvar. Man visar [[hänsyn]] till djur, växter, [[markägaren|markägare]] och andra människor. Fråga dig: Stör jag någon? Förstör jag något?',
        'Allemansrätten gäller inte på en [[tomt]] eller i [[hemfridszonen|hemfridszon]] nära ett hus. Man går inte där det växer säd eller små planterade träd. Man får inte plocka [[fridlysta|fridlyst]] växter, bryta levande grenar eller lämna skräp.',
        'Man får tälta någon enstaka natt långt från hus. Från 1 mars till 20 augusti får hundar inte springa lösa. I ett [[naturreservat]] kan det finnas egna regler. Gå ut i naturen med en vuxen, och ät bara bär och svamp som en vuxen säkert känner igen.',
        'Elda bara tillsammans med en vuxen. Välj helst en färdig eldstad, eller grus och sand. Elda inte på en berghäll, för den kan spricka. Ha vatten nära, och släck elden helt med vatten innan ni går.',
        'När det är torrt kan kommunen eller länsstyrelsen besluta om [[eldningsförbud]]. Då får man inte göra upp eld i naturen, men ibland får man grilla på en fast grillplats. Vid [[skärpt eldningsförbud]] får man oftast inte grilla där heller. Kolla alltid vad som gäller i kommunen innan ni går ut.'
      ],
      exempel:{ titel:'Exempel: får man paddla och gå i land?', steg:[
        'En familj paddlar kanot. De vill gå i land och äta matsäck.',
        'Fråga 1: Stör vi någon? Det finns inget hus i närheten.',
        'Fråga 2: Förstör vi något? De sitter på en stor sten, inte bland växter.',
        'De ser ingen skylt om att fåglar måste få vara ifred.',
        'Alltså får de gå i land. De tar med allt skräp när de åker.'
      ] },
      ord:{
        'allemansrätten':'Rätten för alla att vara i naturen, också på mark som någon annan äger.',
        'eldningsförbud':'Ett beslut om att man inte får göra upp eld i naturen, eftersom det är torrt och kan börja brinna.',
        'skärpt eldningsförbud':'Ett strängare förbud. Då får man oftast inte grilla på fasta grillplatser i naturen heller.',
        'hänsyn':'Att tänka på andra så att ingen blir störd och inget förstörs.',
        'markägare':'Den som äger marken.',
        'tomt':'Marken runt ett hus där någon bor.',
        'hemfridszon':'Området närmast ett hus. Där har de som bor rätt att vara ifred.',
        'fridlyst':'Skyddad enligt lag. Växten eller djuret får inte tas eller skadas.',
        'naturreservat':'Ett område där naturen är skyddad och har egna regler.',
        'hage':'En plats med stängsel där djur äter gräs.',
        'länsstyrelsen':'En myndighet som bland annat sköter naturreservat i ett län.',
        'slita':'Här: att använda en plats så mycket att marken och växterna skadas.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'En ny elev har flyttat till Sverige från ett land utan allemansrätt. Förklara vad allemansrätten är. Berätta om både rätten och ansvaret. Skriv 4–7 meningar.',
        checklista:['Jag skriver vad man får göra.','Jag skriver något man inte får göra.','Jag förklarar varför man ska visa hänsyn.','Jag har skrivit 4–7 meningar.'],
        exempel:'I Sverige får alla vara i naturen, även om … Men man måste också …',
        modell:{
          1:'I Sverige får alla vara i naturen. Man får gå i skogen fast någon annan äger den. Man får också plocka vilda bär. Man får inte gå på någons tomt. De som bor där vill vara ifred.',
          2:'Allemansrätten betyder att alla får vara i naturen. Man får gå, bada och tälta en natt på mark som någon annan äger. Men man måste visa hänsyn. Därför får man inte lämna skräp, för djur kan bli skadade. Man får inte heller gå över en åker där det växer mat. Då förstörs det som bonden har sått.',
          3:'I Sverige finns allemansrätten, som gör att alla får vara i naturen. Man behöver inte äga marken eller betala för att gå där. Man får till exempel bada, plocka bär och tälta någon natt. Rätten fungerar bara om alla också tar ansvar. Om många bryter grenar eller går över åkrar blir naturen och bonden lidande. Därför håller man avstånd till hus och tar med sitt skräp. I ett naturreservat läser man reglerna först, eftersom de kan vara strängare där.'
        }
      }
    }
  }
});

})();
/* === SLUT: hallbar-utveckling === */
