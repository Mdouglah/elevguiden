/* ==========================================================
   ELEVGUIDEN – TEKNIK ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: tekniska-losningar === */
/* Område: Tekniska lösningar (teknik åk 6) */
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
/* Lästext och tabell. Lägg som sista argument. */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR(titel, enhet, max, steg, [[namn, värde], …]). Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return LIN(r(x1), r(y1), r(bx), r(by)) + `<polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
const YTA = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>`;
/* Stänger mellan punkter. p = { A:[x, y] }, s = ['AB', …], namn = { A:[dx, dy] } (punkter som ska ha bokstav) */
const STANG = (h, text, p, s, namn = {}, mer = '') => SVG(h, text, s.map(([a, b]) => LIN(...p[a], ...p[b], 4)).join('')
  + Object.values(p).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`).join('')
  + Object.entries(namn).map(([k, [dx, dy]]) => TXT(p[k][0] + dx, p[k][1] + dy, k)).join('') + mer);

/* ---------- Del 1: Starka konstruktioner ---------- */
const TRE = { p:{ a:[30,120], b:[110,120], c:[190,120], d:[270,120], e:[70,50], f:[150,50], g:[230,50] }, s:['ab','bc','cd','ef','fg','ae','eb','bf','fc','cg','gd'] };
const F1 = [
  V('Figuren visar sidan på en lagerhylla. Stängerna är ihopsatta med en skruv i varje hörn, så hörnen kan vridas. Hyllan blir sned. Vilken stång gör den stadig?', 'En stång från A till C',
    [['En stång till från A till B','Den ligger på samma plats som en stång som redan finns. Vilka nya former blir det?'],['En stång från E till F','Då blir det två mindre fyrkanter. Vad händer med dem när någon trycker?']],
    ['Vilken form kan inte tryckas sned?','Pröva att rita varje ny stång i tanken. Titta på vilka former som bildas.'],
    'En stång från A till C delar fyrkanten i två trianglar. En triangel behåller sin form, så hyllan står stadigt.',
    STANG(168, 'En rektangel av fyra stänger. A är hörnet uppe till vänster, B uppe till höger, C nere till höger och D nere till vänster. E är mitt på den övre stången och F mitt på den nedre.', { A:[80,30], E:[150,30], B:[220,30], C:[220,140], F:[150,140], D:[80,140] }, ['AB','BC','CD','DA'], { A:[-15,5], B:[15,5], C:[15,5], D:[-15,5], E:[0,-10], F:[0,20] })),
  N('Figuren visar sidan på en liten gångbro. Hur många trianglar är den byggd av?', 5,
    [[3,'Du har räknat trianglarna som pekar uppåt. Finns det några som pekar neråt?'],[11,'Elva är antalet stänger. Hur många tomrum med tre sidor finns det?'],[2,'Du har räknat trianglarna som pekar neråt. Vilka fler finns?']],
    ['Åt vilka två håll kan en triangel peka?','Börja längst till vänster. Flytta dig ett tomrum i taget åt höger.'],
    'Tre trianglar pekar uppåt och två pekar neråt. 3 + 2 = 5.',
    STANG(140, 'Sidan på en bro av raka stänger. Tre lika långa stänger ligger i rad nertill och två ligger i rad upptill. Sex sneda stänger går i sicksack mellan den övre och den nedre raden.', TRE.p, TRE.s)),
  V('Det har snöat på ett tak över några cykelställ. Taket står på fyra stolpar. Vad är en belastning på taket?', 'Snön som ligger ovanpå',
    [['Stolparna som står under','Stolparna håller emot. Vad är det som trycker på taket?'],['Skruvarna som håller ihop det','Skruvarna håller ihop delarna. Vad är det som taket måste orka bära?']],
    ['Vad är det som taket måste orka bära?','Leta efter det som trycker på taket och inte efter det som håller emot.'],
    'Belastning är en kraft som verkar på en konstruktion. Snön trycker neråt på taket. Stolparna håller emot.'),
  V('Plankor ska bära golvet på en brygga. Figuren visar en planka från kortsidan, på två sätt. Många står på bryggan. När böjer sig plankan minst?', 'När den ligger som B',
    [['När den ligger som A','Hur tjock är plankan uppifrån och ner i A?'],['Lika mycket i A och B','Materialet är lika. Men hur mycket trä finns det uppifrån och ner i A och i B?']],
    ['Åt vilket håll trycker bryggans golv på plankan?','Jämför hur hög plankan är i A och i B.'],
    'I B är plankan högre uppifrån och ner. Då behövs det mer kraft för att böja den, fast det är samma planka. I en brygga skruvas plankorna fast, så att de inte välter.',
    SVG(140, 'En planka sedd från kortsidan. I A ligger den platt: den är bred och låg. I B står den på högkant: den är smal och hög.', YTA(35, 88, 90, 22) + YTA(209, 20, 22, 90) + LIN(15, 111, 145, 111) + LIN(160, 111, 285, 111) + TXT(80, 131, 'A') + TXT(220, 131, 'B'))),
  T('En hög radiomast är byggd av många raka stänger. Stängerna bildar trianglar hela vägen upp. Vad kallas en sådan konstruktion?', 'fackverk', ['fackverket','fackverkskonstruktion','fackverksmast','fackverkstorn','ett fackverk'],
    [['triangel','Triangeln är en av delarna. Vad heter hela konstruktionen av många trianglar?'],['skal','Ett skal är en tunn, böjd yta. Vad heter det när stänger bildar trianglar?'],['balk','En balk är en enda lång del. Vad heter det när många stänger sitter ihop?']],
    ['Vad heter en konstruktion av många trianglar?','Ordet är sammansatt av två ord. Det sista är ”verk”.'],
    'Konstruktionen heter fackverk. Masten blir stark, fast den mest består av luft.', 'Titta i förklaringen. Vilket ord används om många trianglar som sitter ihop?'),
  V('Ett volleybollnät är spänt mellan två stolpar. Nätet drar stolparna inåt, så att de lutar. Vad hjälper bäst?', 'En lina snett ner till marken',
    [['En längre stolpe med samma tjocklek','Vad händer när nätet drar högt upp på en lång stolpe?'],['Ett tyngre nät mellan stolparna','Drar ett tyngre nät mer eller mindre i stolparna?']],
    ['Åt vilket håll drar nätet, och åt vilket håll måste något dra emot?','Tänk på hur stolpen, marken och en sak till kan bilda en triangel.'],
    'Linan fästs på utsidan och drar åt andra hållet. Stolpen, marken och linan bildar en triangel som håller formen.'),
  V('Ett skal är en tunn, böjd yta som bär sig själv. Vilken konstruktion är ett skal?', 'Ett rundat betongtak på en simhall',
    [['En lyftkran av korsade stänger','Är kranen en yta, eller är den byggd av stänger?'],['En rak träbro över en bäck','Är bron böjd som en skål, eller är den rak?']],
    ['Vilken av dem har en form som liknar ett äggskal?','Leta efter både tunt och böjt.'],
    'Det rundade taket är en tunn, böjd yta. Tyngden sprids åt alla håll i skalet och ner mot kanterna.'),
  O('En grupp bygger ett torn av pinnar i klassrummet med läraren. Ordna det som händer.',
    ['Gruppen lägger vikter på tornet och ser att en smal pinne böjs.','Gruppen skissar hur tornet ska se ut.','Gruppen byter den böjda pinnen mot en tjockare.','Gruppen sätter ihop pinnarna så som skissen visar.'], 'BDAC',
    ['Vad behöver gruppen ha innan de kan bygga?','Fråga vid varje rad: Vad måste redan vara gjort?'],
    'Först kommer skissen (B) och sedan bygget (D). Testet visar var tornet är svagt (A). Då vet gruppen vad som ska ändras (C).',
    'Kan man testa något som inte är byggt? Vilken rad måste komma före testet?'),
  V('En flaggstång av metall är ofta ett ihåligt rör. Varför gör man den inte massiv, alltså fylld med metall?', 'Röret väger mindre men är ändå styvt',
    [['Röret blir alltid starkare ju tunnare det är','Vad händer om metallen blir tunn som folie?'],['Luften i röret håller upp stången','Trycker luften i ett öppet rör upp något? Vad är det som är styvt?']],
    ['Vad sparar man på att låta mitten vara tom?','Tänk på både vikten och hur stången klarar blåst.'],
    'Metallen längst ut gör mest nytta när stången böjs. Därför kan mitten vara tom. Då går det åt mindre metall.'),
];
const F2 = [
  V('Tre balkar är lika långa och gjorda av lika mycket stål. Figuren visar dem från kortsidan. Alla belastas uppifrån. Vilken böjs minst?', 'Balk C',
    [['Balk A','A är bred, men hur hög är den uppifrån och ner?'],['Balk B','B är tjock i mitten. Var gör stålet mest nytta när en balk böjs?']],
    ['Vilken balk har mest material långt upp och långt ner?','Jämför höjden först. Titta sedan på var stålet sitter.'],
    'C är högst och har mest stål längst upp och längst ner. Där trycks och dras balken mest när den böjs. Formen heter I-balk.',
    SVG(118, 'Tre balkar sedda från kortsidan. A är en bred och platt rektangel. B är en kvadrat. C ser ut som ett stort I: två breda plattor med en smal vägg emellan. C är högst.', YTA(14, 76, 84, 14) + YTA(132.9, 55.7, 34.3, 34.3) + YTA(224.8, 20, 50.4, 7) + YTA(245.8, 27, 8.4, 56) + YTA(224.8, 83, 50.4, 7) + TXT(56, 110, 'A') + TXT(150, 110, 'B') + TXT(250, 110, 'C'))),
  V('En takstol håller upp ett yttertak. Den tunga snön trycker ner spetsen. Då vill de sneda bjälkarna glida isär nertill. Vad gör den vågräta bjälken?', 'Den dras i båda ändar och håller ihop',
    [['Den trycks ihop av de sneda bjälkarna','Åt vilket håll vill de sneda bjälkarnas fötter röra sig?'],['Den gör ingen nytta när det snöar','Vad skulle hända nertill om den vågräta bjälken togs bort?']],
    ['Åt vilket håll vill de sneda bjälkarnas fötter glida?','Tänk dig ett rep på den vågräta bjälkens plats. Blir repet slakt eller spänt?'],
    'Fötterna vill glida utåt. Den vågräta bjälken dras ut och håller emot. Därför behåller triangeln sin form.',
    SVG(150, 'En takstol: två sneda bjälkar som möts i en spets och en vågrät bjälke nertill. En pil trycker rakt ner på spetsen.', LIN(40, 130, 260, 130, 5) + LIN(40, 130, 150, 55, 5) + LIN(150, 55, 260, 130, 5) + PIL(150, 14, 150, 50) + TXT(162, 28, 'snöns tyngd', 'start'))),
  N('Trianglar byggs i rad av lika långa stänger. Figuren visar tre trianglar. Bredvid varandra delar två trianglar alltid på en stång. Hur många stänger behövs till sex trianglar i rad?', 13,
    [[18,'Du har räknat 6 · 3. Men hur många stänger delas av två trianglar?'],[14,'Du har dubblat stängerna i figuren. Delar den tredje och den fjärde triangeln på en stång?'],[12,'Varje ny triangel kräver två stänger. Hur många kräver den allra första?']],
    ['Hur många nya stänger behövs för varje ny triangel?','Räkna stängerna till den första triangeln för sig. Lägg sedan till de andra trianglarna.'],
    'Den första triangeln kräver 3 stänger. De fem andra kräver 2 var. 3 + 5 · 2 = 13.',
    STANG(135, 'Tre trianglar i rad av lika långa stänger. Trianglarna som ligger bredvid varandra har en gemensam stång.', { a:[70,112], b:[150,112], c:[110,43], d:[190,43], e:[230,112] }, ['ab','bc','ca','cd','bd','de','be'])),
  V('Betong tål att tryckas ihop men spricker när den dras isär. Därför läggs stål i betongen, så kallad armering. Var gör stålet mest nytta i balken i figuren?', 'Vid C, nära undersidan',
    [['Vid A, nära ovansidan','Trycks ovansidan ihop eller dras den isär när balken böjs neråt?'],['Vid B, mitt i balken','Mitten dras ganska lite. Vilken sida blir längst när balken böjs?']],
    ['Vilken sida av balken blir längre när mitten trycks ner?','Tänk på ett suddgummi som böjs. På ena sidan öppnar sig sprickor.'],
    'När mitten trycks ner dras undersidan isär. Där behövs stålet, för stål tål att dras.',
    SVG(140, 'En betongbalk ligger på ett stöd i varje ände. En pil trycker neråt på mitten. Tre streckade linjer visar var stålet kan ligga: A nära ovansidan, B i mitten och C nära undersidan.', `<rect x="24" y="44" width="240" height="60" fill="none" stroke="currentColor" stroke-width="2"/>` + [54, 74, 94].map(y => LIN(32, y, 256, y, 2, 'stroke-dasharray="7 5"')).join('') + TXT(281, 59, 'A') + TXT(281, 79, 'B') + TXT(281, 99, 'C') + PIL(144, 8, 144, 42) + `<polygon points="36,105 24,126 48,126" fill="currentColor"/><polygon points="252,105 240,126 264,126" fill="currentColor"/>`)),
  T('Tänk dig att du sågar av ett rör och tittar på snittet. Du ser en ring. En annan stång har formen av ett L. Vad kallas formen man ser i snittet?', 'profil', ['profilen','tvärsnitt','tvärsnittet','genomskärning','en profil','sektion','tvärsektion'],
    [['form','Ja, det är en form. Men vilket särskilt ord används om formen i snittet?'],['ring','Det är namnet på en av formerna. Vad heter en sådan form med ett gemensamt ord?']],
    ['Vilket ord i förklaringen handlar om formen på en stång eller balk?','Samma ord kan betyda ett ansikte sett från sidan.'],
    'Formen heter profil. Samma mängd material kan bli olika styv beroende på vilken profil den har.', 'Det handlar om formen på det avsågade snittet. Vilket ord används om den formen?'),
  V('Tre grupper har byggt broar av samma sorts pinnar. Läs tabellen. Vilken slutsats passar bäst?', 'Mer material gav inte alltid en starkare bro',
    [['Bron som vägde mest bar också mest','Vilken bro vägde mest, och hur mycket bar den?'],['Alla tre broarna är lika starka för sin vikt','Bron på 100 gram bar 2 kilo. Vad bar bron på 150 gram?']],
    ['Vilken bro vägde mest, och vilken bar mest?','Jämför bro 2 och bro 3 med varandra.'],
    'Bro 2 vägde mest men bar mindre än bro 3. Det spelar roll hur materialet används, inte bara hur mycket det är.',
    TABELL('Tre broar (skrivet för övningen)', ['Bro','Vägde','Bar högst'], [['1','100 g','2 kg'],['2','200 g','3 kg'],['3','150 g','6 kg']])),
  V('Armen på en hög lyftkran är byggd av stänger med tomrum emellan. Vad är fördelen med tomrummen när det blåser?', 'Vinden kan passera mellan stängerna',
    [['Armen blir tyngre och står därför stilla','Väger en arm med tomrum mer eller mindre än en hel?'],['Vinden trycker hårdare så att armen hålls uppe','Vill man att vinden ska trycka hårt på en kran?']],
    ['Vad händer med vinden om armen i stället är en hel vägg?','Jämför ett segel med ett glest staket.'],
    'En hel yta fångar vinden som ett segel. Genom tomrummen blåser en stor del av luften rakt igenom. Armen väger dessutom mindre.'),
  O('Samma sorts planka skruvas fast mellan två stöd. En tung låda ställs på mitten. Ordna från den planka som böjs mest till den som böjs minst.',
    ['2 meter mellan stöden, plankan på högkant','4 meter mellan stöden, plankan ligger platt','1 meter mellan stöden, plankan på högkant','2 meter mellan stöden, plankan ligger platt'], 'BDAC',
    ['Vad händer när det blir längre mellan stöden?','Jämför först de två som ligger platt. Jämför sedan de två som har lika långt mellan stöden.'],
    'Långt mellan stöden och platt böjs mest (B). Kortare avstånd hjälper (D). På högkant är plankan styvare (A), och ännu styvare när avståndet är kort (C).',
    'Har du tänkt på både avståndet och hur plankan ligger? Vilka två rader skiljer sig bara på en sak?'),
  V('En stång i en järnvägsbro har rostat nästan helt av. De andra stängerna är hela. Varför stängs bron för tåg?', 'De andra stängerna får bära mer än de är byggda för',
    [['En rostig stång gör att alla andra också rostar','Smittar rost, eller beror den på luft och vatten? Vad händer med kraften i bron?'],['Bron väger för lite utan den trasiga stången','Är det brons egen vikt som är problemet när ett tåg kommer?']],
    ['Vart tar kraften vägen när en stång inte längre kan bära?','Stängerna hjälps åt att föra tågets tyngd till marken.'],
    'I ett fackverk delar stängerna på kraften. När en inte kan bära får de andra mer. Då kan fler gå sönder.'),
];
const F3 = [
  V('En hyllas ben sitter fast i golvet vid A, B och C. Det finns en sned stång från A till E. Zoe säger: ”Högra rutan har ingen sned stång, så den blir ändå sned.” Varför stämmer det inte?', 'F hålls på plats av stängerna från C och E',
    [['Högra rutan är mindre och därför starkare','Mät i figuren. Är rutorna olika stora?'],['F hålls på plats av sin egen tyngd','Kan ett hörn stå emot ett tryck från sidan bara genom att väga något?']],
    ['Vilka punkter i figuren kan inte flytta sig alls?','A, B och E bildar en triangel som sitter fast i golvet. Se sedan vad F sitter fast i.'],
    'Triangeln A, B och E gör att E står still. C sitter i golvet. F har en stång till var och en av dem och kan inte heller flytta sig.',
    STANG(172, 'En hylla med två lika stora rutor. A, B och C är fästen i golvet. D, E och F är hörnen ovanför dem. Stänger går från A till D, B till E, C till F, D till E och E till F. En sned stång går från A till E.', { A:[45,140], B:[150,140], C:[255,140], D:[45,40], E:[150,40], F:[255,40] }, ['AD','BE','CF','DE','EF','AE'], { A:[0,24], B:[0,24], C:[0,24], D:[0,-12], E:[0,-12], F:[0,-12] }, LIN(10, 147, 290, 147, 2))),
  V('Ett tak ska få nya bärare. En bärare ska klara minst 300 kilo och får väga högst 80 kilo. Priset ska vara så lågt som möjligt. Vilken väljer du?', 'Fackverk av stål',
    [['Massiv stålbalk','Den bär mest av alla. Men vilket av kraven klarar den inte?'],['Planka av trä','Den är billigast. Hur mycket klarar den att bära?'],['Rör av aluminium','Den klarar kraven. Finns det någon som är billigare och också klarar dem?']],
    ['Vilka förslag faller bort redan på de två första kraven?','Stryk dem som bär för lite eller väger för mycket. Jämför priset på dem som är kvar.'],
    'Stålbalken väger för mycket och plankan bär för lite. Fackverket och röret klarar kraven, och fackverket kostar minst av dem.',
    TABELL('Fyra bärare (skrivet för övningen)', ['Sort','Bär','Väger','Pris'], [['Massiv stålbalk','900 kg','140 kg','2 000 kr'],['Fackverk av stål','500 kg','60 kg','2 600 kr'],['Planka av trä','250 kg','40 kg','900 kr'],['Rör av aluminium','350 kg','45 kg','3 400 kr']])),
  N('En liten bro går sönder vid 1 200 kilo. För att vara säker får den bara belastas med en tredjedel av det. En person räknas som 80 kilo. Hur många personer får vara på bron samtidigt?', 5,
    [[15,'Det är antalet när bron går sönder. Hur mycket får den belastas med?'],[400,'Det är antalet kilo som är tillåtet. Hur många personer blir det?'],[45,'Du har gjort belastningen tre gånger så stor. Ska den bli större eller mindre?']],
    ['Hur många kilo får bron belastas med?','Räkna ut en tredjedel först. Se sedan hur många gånger 80 får plats.'],
    '1 200 / 3 = 400. 400 / 80 = 5. Broar byggs alltid så att de klarar mycket mer än de ska bära.'),
  V('Två hyllor hänger på en vägg. Varje hylla hålls av en sned stång. En av stängerna ska bytas mot en lina. En lina kan bara dras, inte tryckas. Var fungerar det?', 'Bara vid hylla A',
    [['Bara vid hylla B','Vad gör stången i B med hyllans ytterkant: drar den uppåt eller trycker den uppåt?'],['Vid både A och B','Tänk dig ett snöre under en hylla. Kan det hålla upp något?']],
    ['I vilken av figurerna sträcks den sneda stången ut?','Tänk på var stången sitter jämfört med hyllan: ovanför eller under.'],
    'I A hänger hyllan i stången, som dras ut. Där fungerar en lina. I B står hyllan på stången, som trycks ihop. En lina skulle bli slak.',
    SVG(150, 'Två hyllor som sitter på en vägg. Pilar visar att hyllorna trycks ner i ytterkanten. A: den sneda stången går från väggen ovanför hyllan ner till hyllans ytterkant. B: den sneda stången går från väggen under hyllan upp till hyllans ytterkant.', LIN(25, 12, 25, 128, 5) + LIN(25, 95, 115, 95, 5) + LIN(25, 30, 115, 95, 3) + PIL(124, 62, 124, 93) + LIN(175, 12, 175, 128, 5) + LIN(175, 50, 265, 50, 5) + LIN(175, 115, 265, 50, 3) + PIL(265, 14, 265, 46) + TXT(75, 145, 'A') + TXT(225, 145, 'B'))),
  V('En sporthall ska få ett nytt tak. Det kan bli ett skal av betong eller ett fackverk av stål. Vad är en fördel som bara skalet har?', 'Det bär tyngden och stänger ute regnet på en gång',
    [['Det har tomrum där vinden och ljuset kan passera','Vilken av de två konstruktionerna består av stänger med tomrum?'],['Det går att skruva isär och flytta till en annan plats','Vilken konstruktion är hopsatt av många lösa delar?']],
    ['Vad måste man lägga på ett fackverk för att det ska bli ett tak?','Jämför en yta med ett nät av stänger.'],
    'Ett skal är en hel yta som både bär och täcker. Ett fackverk bär, men behöver skivor eller plåt ovanpå för att bli tätt.'),
  O('En balk av bara betong, utan stål, ligger på två stöd. Lasten blir för tung. Ordna det som händer.',
    ['En spricka öppnar sig på undersidan.','En tung last ställs på mitten.','Sprickan växer uppåt tills balken går av.','Balken böjs lite neråt.'], 'BDAC',
    ['Vad är orsaken till allt det andra?','Vilken sida av balken dras isär när den böjs?'],
    'Lasten (B) böjer balken (D). Då dras undersidan isär och spricker (A). Sprickan växer uppåt och balken går av (C).',
    'Vad måste hända med balken innan den kan spricka på undersidan?'),
  N('Figuren visar en form med sex sidor av stänger. Hörnen kan vridas. Den ska bli stadig med raka stänger mellan hörnen. Hur många behövs minst?', 3,
    [[6,'Så många hörn finns det. Behöver varje hörn en egen ny stång?'],[2,'Då finns det en fyrkant kvar någonstans. Kan den tryckas sned?'],[9,'Så många stänger går att rita. Men hur många räcker för att bara ha trianglar?']],
    ['Vilken form ska alla tomrum ha när du är klar?','Börja i ett hörn. Dra stänger därifrån till hörnen som inte ligger bredvid.'],
    'Från ett hörn kan man dra tre stänger. Då är formen delad i fyra trianglar och kan inte ändras.',
    STANG(160, 'En sexhörning av sex lika långa stänger. Det finns inga stänger inuti.', { a:[150,15], b:[206,47.5], c:[206,112.5], d:[150,145], e:[94,112.5], f:[94,47.5] }, ['ab','bc','cd','de','ef','fa'])),
  V('Läs om bron. Vilket förslag passar bäst, och varför?', 'Fackverket, för delarna kan bäras fram på stigen',
    [['Stålbalkarna, för de går snabbast att lägga på plats','Hur ska balkarna komma fram till ån? Läs om stigen.'],['Stenbron, för den håller i flera hundra år','Var skulle stenbrons pelare stå? Läs vad som är viktigt för fiskarna.']],
    ['Vilka krav finns det på platsen?','Pröva varje förslag mot stigen och mot ån. Ett förslag måste klara båda.'],
    'Stålbalkarna är för långa för stigen. Stenbron behöver pelare i ån. Fackverket klarar båda kraven, för det är hopsatt av korta delar.',
    TEXT('En ny bro över ån', 'En vandringsled går över en å i skogen. Den gamla bron är rutten, och kommunen ska bygga en ny. Ån är tolv meter bred. Inga pelare får stå i vattnet, för fiskarna leker på botten där. Leka betyder att de lägger rom, alltså ägg.', 'Det finns ingen bilväg till platsen. Allt material måste bäras på en smal stig med tvära svängar. Delar som är längre än tre meter kommer inte fram.', 'Kommunen har fått tre förslag. Det första är två stålbalkar som går från strand till strand i ett enda stycke. De är på plats på en dag. Det andra är en bro av sten med två pelare. Den håller mycket länge. Det tredje är ett fackverk av trä. Det består av många korta delar som skruvas ihop vid ån. Det tar två veckor att bygga, och träet måste oljas in ibland.')),
  V('En grupp har tryckt på pinnar uppifrån tills de böjdes. Pinnarna var lika tjocka men olika långa. Hur kan gruppen använda resultatet i sitt torn?', 'Dela av långa pinnar med stöd på mitten',
    [['Göra tornet av så långa pinnar som möjligt','Vad hände med pinnarna när de blev längre?'],['Använda fler vikter i nästa test','Säger det något om hur tornet ska byggas? Vad skilde pinnarna åt?']],
    ['Vad hände med styrkan när pinnen blev dubbelt så lång?','Hur kan en lång pinne fås att fungera som två korta?'],
    'Korta pinnar bar mycket mer. Ett stöd på mitten gör att en lång pinne fungerar som två korta.',
    STAPLAR('Så mycket bar pinnen', 'hekto', 32, 8, [['10 cm lång',32],['20 cm lång',8],['40 cm lång',2]])),
];

/* ---------- Del 2: Bygg ett larm ---------- */
/* Krets: summern i den övre grenen, batteri och brytare nertill.
   br = lista med 'öppen'/'sluten'. lampa: null, 'lyser' eller 'släckt'. avbrott: true ger ett glapp i högra sladden. */
const KRETS = (text, { br = ['sluten'], lampa = null, avbrott = false, punkter = [], efter = '' } = {}) => { const v = 45, h = 255, u = 48, n = lampa ? 168 : 138, m = 105; let s = '';
  const cy = lampa ? m : (u + n) / 2;
  s += LIN(v, u, 132, u) + LIN(168, u, h, u) + `<circle cx="150" cy="${u}" r="18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M142 ${u - 6} L142 ${u + 6} M150 ${u - 9} L150 ${u + 9} M158 ${u - 6} L158 ${u + 6}" stroke="currentColor" stroke-width="2" fill="none"/>` + TXT(150, 20, 'summer');
  s += LIN(v, u, v, n);
  s += avbrott ? LIN(h, u, h, cy - 13) + LIN(h, cy + 13, h, n) + LIN(h, cy - 13, h + 9, cy - 5) + LIN(h, cy + 13, h + 9, cy + 7) : LIN(h, u, h, n);
  if (lampa) { s += LIN(v, m, 134, m) + LIN(166, m, h, m) + `<circle cx="150" cy="${m}" r="16" fill="none" stroke="currentColor" stroke-width="2"/>` + LIN(139, m - 11, 161, m + 11) + LIN(139, m + 11, 161, m - 11) + TXT(150, m + 34, 'lampa') + `<circle cx="${v}" cy="${m}" r="3.5" fill="currentColor"/><circle cx="${h}" cy="${m}" r="3.5" fill="currentColor"/>`;
    if (lampa === 'lyser') s += LIN(150, m - 21, 150, m - 28) + LIN(134, m - 16, 129, m - 21) + LIN(166, m - 16, 171, m - 21) + LIN(134, m + 16, 129, m + 21) + LIN(166, m + 16, 171, m + 21); }
  const bx = 90; s += LIN(v, n, bx - 5, n) + LIN(bx - 5, n - 15, bx - 5, n + 15) + LIN(bx + 5, n - 8, bx + 5, n + 8, 5) + TXT(bx, n + 32, 'batteri');
  const X = br.length === 1 ? [175] : [140, 200]; let x = bx + 5;
  br.forEach((b, i) => { const a = X[i]; s += LIN(x, n, a, n) + `<circle cx="${a}" cy="${n}" r="4" fill="currentColor"/><circle cx="${a + 32}" cy="${n}" r="4" fill="currentColor"/>` + (b === 'sluten' ? LIN(a, n, a + 32, n, 3) : LIN(a, n, a + 26, n - 21, 3)); x = a + 32; });
  s += LIN(x, n, h, n) + TXT(br.length === 1 ? 191 : 186, n + 32, br.length === 1 ? 'brytare' : 'två brytare');
  return SVG(n + 40, text, s + punkter.map(([p, px, py]) => TXT(px, py, p)).join('') + efter); };
const L1 = [
  V('Figuren visar kretsen i ett larm. Batteriet är nytt och alla delar är hela. Varför är summern tyst?', 'Brytaren är öppen',
    [['Batteriet sitter på fel sida','Spelar det någon roll var i en krets batteriet sitter? Följ sladden runt.'],['Sladden till summern är lös','Följ sladden med blicken. Går den hela vägen fram till summern?']],
    ['Kan strömmen gå hela vägen runt?','Börja vid batteriet. Följ kretsen och leta efter ett ställe där det är glapp.'],
    'Vid brytaren är det ett glapp. Då är kretsen inte sluten, och ingen ström går genom summern.',
    KRETS('En krets med ett batteri, en summer och en brytare. Sladdarna sitter fast i alla delar. Brytarens arm pekar snett uppåt och når inte den andra kontakten.', { br:['öppen'] })),
  V('En klass bygger ett larm till en spelhörna. Larmet ska låta när två pappskivor trycks ihop. Skivornas insidor ska täckas med något. Vilket material fungerar?', 'Tejp av koppar',
    [['Tejp av papper','Kan ström gå genom papper?'],['Tejp av plast','Plast sitter ofta runt sladdar. Vad är plastens uppgift där?']],
    ['Vad måste kunna gå mellan skivorna när de möts?','Tänk på vad sladdar har inuti.'],
    'När skivorna möts ska strömmen kunna gå mellan dem. Koppar är en metall och leder ström. Bygget görs i klassrummet med läraren.'),
  T('I ett larm finns en del som märker att något händer. Den kan känna av till exempel rök, rörelse eller värme. Vad kallas delen?', 'sensor', ['sensorn','givare','givaren','detektor','detektorn','en sensor','avkännare','sensorer'],
    [['summer','Summern gör ljudet. Vad heter delen som märker att något händer?'],['brytare','Brytaren öppnar och sluter kretsen. Vad heter delen som känner av?'],['batteri','Batteriet ger energi. Vad heter delen som känner av?']],
    ['Vilken del är larmets ”ögon” eller ”näsa”?','Ordet liknar det engelska ordet ”sense”, som betyder känna.'],
    'Delen heter sensor. Den märker en förändring och startar larmet.', 'Tänk på vad delen gör: den känner av. Vilket ord i förklaringen passar?'),
  V('Ett larm i en verkstad ska märkas även av den som inte hör. Summern finns redan. Vad ska kopplas till?', 'En lampa som blinkar',
    [['En summer som låter högre','Hjälper ett starkare ljud den som inte hör?'],['En sladd som är längre','Vad gör en sladd? Märks den när larmet går?']],
    ['Vilket sinne kan man använda i stället för hörseln?','Larmet ska ge en signal som syns.'],
    'En blinkande lampa ger ljus i stället för ljud. Med både summer och lampa märker fler personer larmet.'),
  O('Ett läckagelarm med ett litet batteri ligger på golvet under en diskbänk. Ordna det som händer när ett rör börjar läcka.',
    ['Ström går genom vattnet mellan stiften.','Vatten rinner ut på golvet.','Summern låter.','Vattnet når larmets två metallstift.'], 'BDAC',
    ['Vad är orsaken till att larmet går?','Vad måste vattnet göra innan strömmen kan gå?'],
    'Vattnet rinner ut (B) och når stiften (D). Vattnet leder lite ström, så kretsen sluts (A). Då låter summern (C).',
    'Vad måste finnas mellan stiften för att strömmen ska kunna gå?'),
  V('Summern i figuren är tyst, fast brytaren är sluten. Vid vilken bokstav finns felet?', 'Vid B',
    [['Vid A','Följ sladden förbi A. Är den hel?'],['Vid C','Titta på brytaren vid C. Når armen fram till båda kontakterna?']],
    ['Var tar vägen slut för strömmen?','Följ hela kretsen från batteriet och tillbaka. Stanna där det är glapp.'],
    'Vid B har sladden gått av. Kretsen är bruten där, så ingen ström går genom summern.',
    KRETS('En krets med ett batteri, en summer och en brytare. Bokstaven A står vid sladden till vänster om summern. B står vid sladden på höger sida, där två sladdändar inte möts. C står vid brytaren, där armen når båda kontakterna.', { avbrott:true, punkter:[['A',88,38],['B',280,98],['C',191,126]] })),
  N('En brandvarnare bör testas en gång i månaden. I ett hus finns tre brandvarnare. Hur många tester blir det på ett år?', 36,
    [[12,'Så många tester blir det för en brandvarnare. Hur många finns i huset?'],[15,'Du har lagt ihop 12 och 3. Hur många tester görs varje månad?'],[3,'Så många tester blir det på en månad. Hur många månader har ett år?']],
    ['Hur många tester görs varje månad?','Tänk på hur många månader det finns på ett år.'],
    'Det blir 3 tester varje månad. 12 · 3 = 36. En vuxen trycker på testknappen och lyssnar.'),
  V('En ugn piper när maten är klar. Någon har ställt in 20 minuter. Vad startar ljudet?', 'En klocka i ugnen',
    [['Lukten från maten','Vet ugnen hur maten luktar? Vad ställde personen in?'],['Luckan som öppnas','Hörs pipet innan eller efter att någon öppnar?']],
    ['Vad ställde personen in?','Alla larm har något som startar signalen. Här är det inte rök eller rörelse.'],
    'Klockan räknar ner. När tiden är slut sluts kretsen till summern. Ugnen vet inte om maten är färdig.'),
  V('En brandvarnare i ett tak ger ett kort pip ungefär en gång i minuten. Det finns ingen rök. Vad betyder det troligast?', 'Batteriet är nästan slut',
    [['Det brinner i ett annat rum','Vid rök låter varnaren högt om och om igen. Hur låter den här?'],['Varnaren testar sig själv','Vem trycker på testknappen när varnaren ska testas? Vad behöver den energi från?']],
    ['Vad behöver brandvarnaren för att kunna låta?','Jämför ett kort pip då och då med ett högt ljud som inte slutar.'],
    'Korta pip betyder ofta att batteriet snart är slut. Berätta för en vuxen, så att batteriet eller hela varnaren byts.'),
];
const L2 = [
  V('I ett larm sitter en lampa och en summer på varsin väg i kretsen. När brytaren sluts lyser lampan, men summern är tyst. Var kan felet sitta?', 'I summern eller i dess sladdar',
    [['I batteriet, som är helt slut','Lampan lyser. Vad säger det om batteriet?'],['I brytaren, som inte sluter','Skulle lampan lysa om brytaren inte slöt kretsen?']],
    ['Vad vet du om batteriet och brytaren när lampan lyser?','Stryk alla delar som lampan också behöver. Vad är kvar?'],
    'Lampan får ström, så batteriet och brytaren fungerar. Felet måste finnas på vägen som bara går till summern.',
    KRETS('En krets med ett batteri och en sluten brytare. Strömmen har två vägar: en genom summern och en genom lampan. Lampan lyser.', { lampa:'lyser' })),
  V('Ett larm känner av om en låda välter. En kula rullar i ett rör. I B har den rullat mot två kontakter, och summern låter. Varför är kulan av metall och röret av plast?', 'Kulan ska leda ström, men röret ska inte göra det',
    [['Kulan ska väga mycket, men röret ska väga lite','Vad måste kulan göra med de två kontakterna för att summern ska låta?'],['Både kulan och röret ska leda ström till summern','Vad skulle hända med summern hela tiden om röret ledde ström?']],
    ['Vad händer mellan kontakterna när kulan ligger mot dem?','Tänk på vad summern skulle göra om hela röret ledde ström.'],
    'Kulan sluter kretsen när den ligger mot båda kontakterna. Om röret ledde ström skulle summern låta hela tiden.',
    SVG(140, 'Två bilder av ett rör med en kula. I högra änden av röret finns två kontakter med sladdar. A: röret lutar åt vänster och kulan ligger i vänstra änden. B: röret lutar åt höger och kulan ligger mot de två kontakterna.', [['A', 75, -14, -38], ['B', 225, 14, 34]].map(([b, x, r, k]) => `<g transform="translate(${x} 65) rotate(${r})"><rect x="-50" y="-13" width="100" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${k}" cy="2" r="10" fill="currentColor"/>${LIN(45, -7, 62, -7, 3)}${LIN(45, 8, 62, 8, 3)}</g>` + TXT(x, 125, b)).join(''))),
  T('Ett larm kan drivas av ett batteri eller en solcell. Vad är det gemensamma namnet på delen som ger energi till kretsen?', 'energikälla', ['energikällan','strömkälla','strömkällan','spänningskälla','spänningskällan','kraftkälla','en energikälla','elkälla'],
    [['batteri','Ett batteri är ett exempel. Vilket ord passar även på en solcell?'],['summer','Summern använder energi. Vad heter delen som ger den?'],['ledare','Ledaren för strömmen vidare. Varifrån kommer energin?']],
    ['Vad får kretsen från batteriet eller solcellen?','Ordet är sammansatt av två ord. Det sista betyder platsen där något börjar.'],
    'Batteriet och solcellen är energikällor. Utan energikälla går ingen ström, även om kretsen är sluten.', 'Leta efter ett ord som passar på både batteri och solcell. Vad ger de båda?'),
  V('I många brandvarnare finns en liten lampa och en sensor för ljus. Rök ändrar ljuset, och då piper varnaren. Varför kan ånga från en dusch också starta den?', 'Ångan ändrar ljuset på liknande sätt som rök',
    [['Ångan är varm, och varnaren mäter värme','Står det i frågan att varnaren mäter värme? Vad är det den mäter?'],['Ångan innehåller lite rök från varmvattnet','Bildas det rök när vatten blir varmt?']],
    ['Vad är det sensorn egentligen mäter?','Sensorn vet inte vad som är i luften. Den märker bara en sak.'],
    'Sensorn mäter ljus, inte eld. Små vattendroppar i luften påverkar ljuset ungefär som rök. Därför ska varnaren inte sitta precis utanför duschen.'),
  N('Ett växthus har ett larm som låter när det är 5 grader. Klockan 20 är det 17 grader. Temperaturen sjunker 3 grader varje timme. Efter hur många timmar låter larmet?', 4,
    [[12,'Så många grader ska temperaturen sjunka. Hur lång tid tar det?'],[24,'Klockan är 24 när larmet låter. Hur många timmar har gått sedan klockan 20?'],[7,'Har du räknat med hela skillnaden mellan 17 och 5?']],
    ['Hur många grader ska temperaturen sjunka?','Se hur många gånger 3 grader får plats i skillnaden.'],
    '17 − 5 = 12 grader. 12 / 3 = 4 timmar. Larmet låter klockan 24.'),
  V('I kretsen sitter två brytare efter varandra. Vad måste hända för att summern ska låta?', 'Båda brytarna måste slutas samtidigt',
    [['Det räcker att en av brytarna sluts','Följ strömmen. Vad händer när den kommer till brytaren som är öppen?'],['Brytaren närmast batteriet måste slutas','Kan strömmen gå förbi den andra brytaren om den är öppen?']],
    ['Hur många glapp finns det i kretsen nu?','Strömmen måste kunna gå hela varvet. Varje glapp stoppar den.'],
    'Brytarna sitter på samma väg. Är en av dem öppen är kretsen bruten. Därför måste båda slutas.',
    KRETS('En krets med ett batteri, en summer och två brytare efter varandra på samma sladd. Båda brytarnas armar pekar snett uppåt och når inte sina kontakter.', { br:['öppen','öppen'] })),
  V('Ett larm ska varna när en källare börjar svämma över. Golvet lutar mot en brunn i ena hörnet. Var ska sensorn sitta?', 'På golvet bredvid brunnen',
    [['På väggen vid fönstret','Hur mycket vatten måste det vara i källaren innan sensorn blir våt där?'],['På golvet i det högsta hörnet','Åt vilket håll rinner vattnet på ett golv som lutar?']],
    ['Var samlas vattnet allra först?','Larmet ska varna tidigt. Tänk på hur golvet lutar.'],
    'Vattnet rinner mot brunnen. Där märks det först om vattnet inte hinner rinna undan. Då varnar larmet tidigt.'),
  O('Ett akvarium med tropiska fiskar har ett temperaturlarm. Ordna det som händer när något går sönder.',
    ['Sensorn märker att vattnet är under 22 grader.','Akvariets värmare går sönder.','Kretsen sluts och summern låter.','Vattnet blir långsamt kallare.'], 'BDAC',
    ['Vad är den första orsaken?','Vad måste hända med vattnet innan sensorn kan märka något?'],
    'Värmaren går sönder (B). Vattnet svalnar (D). Sensorn märker det (A) och larmet går (C).',
    'Kan sensorn märka något innan vattnet har ändrats? Vilken rad är orsaken till de andra?'),
  V('En grupp har skruvat fast larmets två kontakter på samma list av aluminium. Nu låter summern hela tiden, även när ingen rör larmet. Vilken ändring är bäst?', 'Byt listen mot en av trä',
    [['Byt listen mot en av koppar','Leder koppar ström? Vad blir annorlunda då?'],['Byt till ett svagare batteri','Då låter det svagare. Men är kretsen fortfarande sluten hela tiden?']],
    ['Vilken väg kan strömmen ta mellan kontakterna?','Listen ska hålla fast kontakterna, men den får inte leda ström.'],
    'Aluminium är en ledare, så strömmen går genom listen. Trä är en isolator. Då går strömmen bara när kontakterna möts.'),
];
const L3 = [
  V('Larm A låter när en krets sluts. Larm B låter när en krets bryts. En sladd till sensorn går av i båda larmen, och ingen ser det. Vad händer?', 'B börjar låta, men A är tyst',
    [['A börjar låta, men B är tyst','Bryts eller sluts en krets när en sladd går av?'],['Båda är tysta tills någon lagar dem','Vad är det som får B att låta? Har det hänt nu?']],
    ['Vad händer med en krets när sladden går av?','Läs vad som startar varje larm. Pröva sedan händelsen mot A och mot B.'],
    'En avbruten sladd bryter kretsen. Därför märker B felet själv. A är tyst och fungerar inte. Många larm är byggda som B.'),
  V('En fabrik provar tre inställningar på en rökvarnare. Den får missa högst en av 20 rökar. Den ska också ge så få falsklarm som möjligt. Vilken inställning väljer du?', 'Mellan',
    [['Låg','Den ger inga falsklarm. Men hur många rökar missade den?'],['Hög','Den missar inget. Men finns det en annan som också klarar kravet och ger färre falsklarm?']],
    ['Vilka inställningar klarar kravet om missad rök?','Stryk den som missar för mycket. Jämför falsklarmen för dem som är kvar.'],
    'Låg missar fyra och klarar inte kravet. Mellan och hög klarar det. Mellan ger mycket färre falsklarm.',
    TABELL('Test med 20 rökar (skrivet för övningen)', ['Inställning','Missade','Falsklarm'], [['Låg','4','0'],['Mellan','1','2'],['Hög','0','15']])),
  N('Ett batteri har 900 delar energi. Larmet använder 3 delar varje dygn när det är tyst. Varje gång det låter går det åt 10 delar till. På 20 dygn låter larmet 8 gånger. Hur många delar är kvar?', 760,
    [[840,'Du har räknat med de tysta dygnen. Vad kostar det när larmet låter?'],[820,'Du har räknat med ljudet. Vad använder larmet när det är tyst?'],[140,'Så mycket har larmet använt. Hur mycket är kvar?']],
    ['Vilka två saker använder energi?','Räkna ut varje sak för sig. Lägg ihop dem innan du drar bort dem.'],
    '20 · 3 = 60 och 8 · 10 = 80. Tillsammans 140 delar. 900 − 140 = 760.'),
  V('I kretsen finns en lampa och en summer på varsin väg. Allt fungerar. Sedan vänder någon batteriet, så att plus och minus byter plats. Lampan lyser, men summern är tyst. Inget är trasigt. Varför?', 'Summern måste ha strömmen åt rätt håll',
    [['Strömmen går bara till den närmaste delen','Före bytet fungerade båda. Har avståndet ändrats?'],['Batteriet ger mindre ström när det vänds','Lampan lyser som förut. Vad säger det om strömmen?']],
    ['Vad är det enda som har ändrats?','Batteriet är lika starkt. Fundera på vilken väg runt strömmen tar nu.'],
    'När batteriet vänds går strömmen åt andra hållet. En vanlig glödlampa bryr sig inte om det. Summern är märkt med plus och minus och måste kopplas rätt.',
    KRETS('En krets med ett batteri och en sluten brytare. Strömmen har två vägar: en genom summern och en genom lampan. Lampan lyser.', { lampa:'lyser' })),
  O('En grupp gör ett larm till en regntunna, i skolan med läraren. Ordna arbetet.',
    ['Testet visar att larmet låter först när tunnan rinner över.','Gruppen bestämmer att larmet ska varna innan tunnan är full.','Ett nytt test visar att larmet nu varnar i tid.','Gruppen flyttar kontakterna tio centimeter längre ner.','Gruppen sätter kontakterna högst upp vid tunnans kant.'], 'BEADC',
    ['Vad måste gruppen veta innan de bygger?','Leta efter raden som visar ett problem. Vad kom före den, och vad gjorde gruppen åt den?'],
    'Kravet kommer först (B). Sedan byggs larmet (E) och testas (A). Testet visar vad som ska ändras (D). Till sist testas larmet igen (C).',
    'Vilken rad visar ett problem, och vilken rad löser det?'),
  V('Läs om lagret. Vilken ändring löser problemet utan att larmet blir sämre på det det ska göra?', 'Rikta sensorn så att den inte ser presenningen',
    [['Stäng av larmet varje morgon mellan sex och sju','Vad händer om någon går i gången just då?'],['Byt summern mot en som har svagare ljud','Hör truckförarna larmet lika bra då? Försvinner falsklarmen?']],
    ['Vad är det som rör sig när porten öppnas?','Jämför klockslagen i texten. Ta bort orsaken i stället för signalen.'],
    'Vinden från porten får presenningen att fladdra, och sensorn märker rörelsen. Riktas den bort från presenningen slutar falsklarmen. Den ser fortfarande människor i gången.',
    TEXT('Larmet som låter för ofta', 'I ett stort lager kör truckar med tunga lådor. Vid en smal gång sitter en rörelsesensor. När någon går där låter en summer och en gul lampa blinkar. Då vet truckförarna att de ska köra sakta.', 'De senaste veckorna har larmet låtit fast ingen har gått i gången. Förarna har börjat strunta i ljudet. Ines, som arbetar med säkerhet, skriver upp när det händer. Nästan alla falsklarm kommer mellan sex och sju på morgonen. Då öppnas den stora porten för dagens första lastbilar.', 'Ines ställer sig vid gången klockan sex. När porten går upp drar det kallt längs golvet. En presenning, ett stort plastskynke som täcker några lådor, börjar fladdra. Den hänger mitt framför sensorn. Några sekunder senare låter summern. Den dagen är det blåsigt, och larmet går fyra gånger innan porten stängs.')),
  V('En pump håller en källare torr. Pumpen och dess larm får ström från samma ledning. Larmet ska låta om pumpen stannar. Vad är svagheten?', 'Vid strömavbrott tystnar båda',
    [['Larmet låter varje gång pumpen går','När ska larmet låta enligt frågan?'],['Pumpen går saktare när larmet är tyst','Hur mycket ström drar ett tyst larm? Vad händer om strömmen försvinner?']],
    ['Vad behöver både pumpen och larmet för att fungera?','Tänk på ett tillfälle när pumpen stannar. Fungerar larmet just då?'],
    'Vid ett strömavbrott stannar pumpen, och larmet har inte heller någon energi. Ett eget batteri i larmet löser problemet.'),
  V('Ett hus har källare och två våningar. Brandvarnarna är ihopkopplade. Vad är den största fördelen med det?', 'Alla låter även om röken bara finns i källaren',
    [['De behöver inte testas, för de testar varandra','Kan en varnare trycka på testknappen på en annan?'],['Det räcker att en av dem har en energikälla','Vad behöver varje summer för att kunna låta?']],
    ['Vad händer om det bara är rök på en våning, och någon sover på en annan?','Jämför med varnare som bara låter där de själva sitter.'],
    'En varnare i källaren hörs kanske inte högst upp. När alla låter samtidigt vaknar hela huset, och alla får mer tid att gå ut.'),
  V('Vera bygger ett larm till en brevlåda. Det ska tala om när det finns post. Botten är så smal att ett brev alltid täcker den. Vilken lösning ger rätt svar även med ett enda tunt brev?', 'En lampa upptill som lyser mot en sensor i botten',
    [['En brytare under botten som tunga paket trycker ner','Räcker ett tunt brev för att trycka ner brytaren?'],['En brytare på luckan som sluts när någon öppnar den','Luckan öppnas också när någon hämtar post. Vad vet larmet då?']],
    ['Vad är det larmet ska känna av: tyngd, rörelse eller att något finns där?','Pröva varje lösning med ett tunt brev. Pröva sedan när lådan är tom.'],
    'Brevet skymmer ljuset så länge det ligger i lådan. Då märker sensorn att det finns post. Tyngden av ett brev är för liten, och luckan rör sig även när lådan töms.'),
];

/* ---------- Skal och armering (teknik-ak6-skal-och-armering) ---------- */
const BAGE = SVG(150, 'Ett tunt, böjt skal på marken. En vikt står på toppen.', `<path d="M60 130 Q60 45 150 45 Q240 45 240 130" fill="none" stroke="currentColor" stroke-width="6"/>` + YTA(130, 14, 40, 28) + LIN(30, 133, 270, 133, 2));
const HOPP = SVG(160, 'En platta av betong sticker ut från en vägg till vänster. En person står längst ut till höger. Ovansidan är märkt A och undersidan B.', YTA(20, 40, 36, 110) + YTA(56, 74, 200, 20) + `<circle cx="236" cy="30" r="8" fill="none" stroke="currentColor" stroke-width="2.5"/>` + LIN(236, 38, 236, 58, 3) + LIN(236, 58, 229, 73, 3) + LIN(236, 58, 243, 73, 3) + TXT(130, 66, 'A') + TXT(130, 112, 'B'));
const SA1 = [
  V('Vilket djur har ett hårt skal som skyddar det mjuka inuti?', 'En sköldpadda',
    [['En daggmask','Hur känns en daggmask på utsidan?'],['En katt','Vad har katten ytterst på kroppen?']],
    ['Vilket djur kan dra in huvudet och benen?','Tänk på ett djur med en hård, välvd rygg.'],
    'Sköldpaddans skal är välvt och hårt. Formen gör att det tål mycket.'),
  T('Ett runt tak ser ut som en halv boll. Vad kallas ett sådant tak?', 'kupol', ['en kupol','kupoltak','kupolen'],
    [['tak','Ja, men det finns ett särskilt ord för den runda formen. Vilket?'],['båge','En båge är böjd åt ett håll. Vad kallas det när taket är runt åt alla håll?']],
    ['Vilket ord i ordlistan är ett runt tak?','Ordet har fem bokstäver och börjar på ku.'],
    'Taket kallas kupol. Den är ett skal, för den är tunn och böjd.', 'Titta i ordlistan. Vad kallas ett tak som ser ut som en halv boll?'),
  V('Ett platt plåtark böjer sig när man håller i det. När samma plåt har pressats till en välvd bildörr är den styv. Vad har ändrats?', 'Formen',
    [['Materialet','Är det en annan sorts plåt?'],['Tjockleken på hela plåten','Lägger man till mer plåt när man pressar den?']],
    ['Vad står det att man har gjort med plåten?','Plåten är samma. Hur ser den ut nu?'],
    'Plåten är samma, men den har blivit böjd. En böjd form kan göra ett tunt material styvt.'),
  V('Två barn drar i var sin ände av ett gummiband. Vad händer med gummibandet?', 'Det dras isär',
    [['Det trycks ihop','Rör sig barnens händer mot varandra eller från varandra?'],['Det vrids','Snurrar barnen på bandet?']],
    ['Åt vilka håll drar barnen?','Händerna rör sig från varandra.'],
    'Krafterna går åt var sitt håll, från varandra. Då dras bandet isär.'),
  V('En pelare av betong står under ett tungt tak. Vad gör taket med pelaren?', 'Trycker ihop den',
    [['Drar isär den','Åt vilket håll pressar taket?'],['Lyfter den','Är taket under eller ovanför pelaren?']],
    ['Vad är över pelaren, och vad är under?','Taket pressar neråt och marken håller emot.'],
    'Taket pressar uppifrån och marken håller emot. Pelaren trycks ihop, och det tål betong bra.'),
  O('Ordna hur en balk av betong med stål i görs.', ['Den flytande betongen hälls i formen.','En form byggs av brädor.','Formen tas bort när betongen är hård.','Stängerna av stål läggs på plats i formen.'], 'BDAC',
    ['Vad behövs innan man kan lägga i något?','Kan man lägga stålet på plats när betongen redan är hård?'],
    'Först byggs formen (B). Stålet läggs i (D), betongen hälls över (A), och till sist tas formen bort (C).', 'Vad måste finnas allra först? Ska stålet i före eller efter betongen?'),
  N('I varje balk ska det ligga 4 stänger av stål. Hur många stänger behövs till 7 balkar?', 28, [[11,'Du har lagt ihop talen. Hur många stänger blir det om varje balk får 4?'],[24,'Räkna fyrorna igen. Hur många balkar har du tagit med?']],
    ['Hur många stänger behövs till två balkar?','Lägg till 4 för varje ny balk.'],
    '7 · 4 = 28 stänger.'),
  V('I betong lägger man stål som håller emot när den dras isär. Vilken sak är förstärkt på ett liknande sätt?', 'Ett bildäck med trådar inuti',
    [['Ett glas med vatten i','Gör vattnet glaset starkare?'],['En bulle med socker på','Håller sockret ihop bullen?']],
    ['I vilken sak ligger något starkt inuti ett annat material?','Leta efter tunna, starka trådar.'],
    'I däcket ligger trådar inuti gummit. De håller emot när däcket dras och böjs, precis som stålet i betong.'),
  V('Figuren visar ett skal med en vikt på toppen. Vart leder skalet lasten?', 'Längs sidorna till marken',
    [['Rakt upp i luften','Åt vilket håll trycker vikten?'],['Ingenstans, den stannar på toppen','Vad är det som håller upp skalet?']],
    ['Vad står skalet på?','Följ den böjda linjen med fingret från toppen.'],
    'Lasten går från toppen, ner längs båda sidorna och vidare till marken.', BAGE)
];

const SA2 = [
  V('Arvid har gjutit en platta av bara betong och lagt den över ett dike. Den sprack nertill när någon gick på mitten. Vad ska Arvid göra nästa gång?', 'Lägga in stål nära undersidan',
    [['Måla plattan med tjock färg','Kan färg hålla emot när betongen dras isär?'],['Göra plattan längre men lika tjock','Böjs en längre platta mer eller mindre?']],
    ['På vilken sida började sprickan?','Där betongen dras isär behövs något som håller emot.'],
    'När någon går på mitten dras undersidan isär. Stål nära undersidan håller emot, så att plattan inte spricker.'),
  T('En spricka i en betongbro släpper in vatten till stålet. Vad kan stålet göra då?', 'rosta', ['rostar','det rostar','rost','börja rosta'],
    [['smälta','Stål smälter först när det är mycket hett. Vad händer med järn och stål i vatten?'],['spricka','Betongen kan spricka. Vad händer med stålet när det blir blött länge?']],
    ['Vad händer med en gammal cykel som står ute i regnet?','Stålet får en brun yta. Vad kallas det?'],
    'Stålet kan rosta. Då blir det svagare. Därför lagar man sprickor i broar.', 'Tänk på en cykel som har stått ute länge. Vad händer med metallen?'),
  V('En hel läskburk av tunn plåt är stark. Med en stor buckla på sidan är den mycket svagare. Varför?', 'Bucklan har ändrat formen',
    [['Bucklan syns tydligt','Har det med styrkan att göra?'],['All plåt i burken har bytt material','Är det inte samma plåt som förut?']],
    ['Vad gör ett skal starkt, tjockleken eller formen?','Vid bucklan är plåten inte längre jämnt böjd.'],
    'Den jämna, runda formen sprider lasten. Vid bucklan samlas kraften på ett ställe, och där viker sig plåten.'),
  V('Stålet läggs några centimeter in i betongen och inte ytterst. Varför?', 'Betongen skyddar stålet',
    [['Stålet blir snyggare','Kan man se stålet när balken är klar?'],['Stål kan bara ligga i mitten av en balk','Var i en balk gör stålet mest nytta?']],
    ['Vad kan hända med stål som är ute i regn och snö?','Betongen ligger som ett täcke runt stålet.'],
    'Betongen runt om hindrar vatten och salt från att nå stålet. Därför håller bron längre.'),
  V('En klass har gjutit tre remsor av gips. Diagrammet visar hur många böcker de bar. Vilken slutsats passar bäst?', 'Nätet hjälper mest nertill',
    [['Nätet hjälper inte alls','Jämför den första och den sista stapeln. Vad ser du?'],['Det spelar ingen roll var i gipset som nätet ligger','Är de två staplarna med nät lika långa?']],
    ['Vilken stapel är längst?','Jämför remsan med nät uppe och remsan med nät nere.'],
    'Med nät nere bar remsan 11 böcker, men med nät uppe bara 4. Gipset dras isär nertill, och där håller nätet emot.', STAPLAR('Så många böcker bar gipset', 'böcker', 12, 3, [['Utan nät',3],['Nät uppe',4],['Nät nere',11]])),
  N('En platta utan stål bär 12 kilo. Med stål bär den fyra gånger så mycket. Hur många kilo mer bär den med stål?', 36, [[48,'Så mycket bär plattan med stål. Hur mycket mer är det än 12?'],[16,'Du har lagt ihop 12 och 4. Vad betyder ”fyra gånger så mycket”?']],
    ['Hur mycket bär plattan med stål?','Räkna 4 · 12. Jämför sedan med 12.'],
    '4 · 12 = 48 kilo. 48 − 12 = 36 kilo mer.'),
  O('Det snöar på ett tunt, välvt tak. Ordna hur lasten går.', ['Marken tar emot lasten.','Snön lägger sig på toppen.','Lasten går ner längs takets sidor.','Snön trycker taket neråt.'], 'BDCA',
    ['Vad händer allra först när det snöar?','Var slutar lasten sin väg?'],
    'Snön lägger sig (B) och trycker neråt (D). Lasten går längs sidorna (C) och ner i marken (A).', 'Följ snöns tyngd uppifrån och ner. Vad kommer sist?'),
  V('Ett ägg tål att man trycker med hela handflatan. Men det spricker genast mot kanten på en skål. Varför?', 'Kanten trycker på en liten punkt',
    [['Skålen är kallare än handen','Är det värme eller kraft som knäcker ägget?'],['Ägget har ett mycket tjockare skal mot handen','Är inte skalet ungefär lika tunt runt hela ägget?']],
    ['Hur stor del av ägget nuddar handen, och hur stor del nuddar kanten?','När kraften samlas på ett ställe hinner skalet inte sprida den.'],
    'Handflatan sprider kraften över en stor yta. Kanten samlar den på en liten punkt, och där spricker skalet.'),
  V('Förr blandade man halm i lera när man byggde husväggar. Vad gjorde halmen?', 'Höll ihop leran',
    [['Gjorde leran blöt','Är halm blöt eller torr?'],['Gav djuren mat inne i väggen','Kan djur äta av en vägg som har torkat?']],
    ['Vad händer ofta med lera när den torkar?','Tänk på vad stålet gör i betong.'],
    'Lera får sprickor när den torkar. Halmstråna höll emot, ungefär som stålet i betong.')
];

const SA3 = [
  V('Figuren visar en platta av betong som sitter fast i en vägg. En person står längst ut. Var ska stålet ligga?', 'Nära ovansidan, vid A',
    [['Nära undersidan, vid B','Åt vilket håll böjs plattan? Vilken sida sträcks ut?'],['Bara i väggen','Vilken del är det som böjs?']],
    ['Åt vilket håll vill plattan böja sig?','När yttersta delen går neråt sträcks den ena sidan ut. Vilken?'],
    'Plattan böjs neråt längst ut. Då dras ovansidan isär, och där ska stålet ligga. I en balk på två stöd är det tvärtom.', HOPP),
  V('En skola vill ha en lekplats på taket. Taket ska hålla i många år. Läs tabellen. Vilket tak passar?', 'Tak B',
    [['Tak A','Kan barnen leka på det taket?'],['Tak C','Vad händer när taket utan stål dras isär?']],
    ['Vilka tak går det att leka på?','Ta bort de tak som inte klarar kraven. Vilket är kvar?'],
    'Tak A är välvt och går inte att leka på. Tak C kan spricka. Tak B behöver mest material men klarar kraven.', TABELL('Tre tak', ['Tak','Material','Kan man leka där?'], [['A: skal','40 ton','nej'],['B: platt med stål','90 ton','ja'],['C: platt utan stål','85 ton','ja, men kan spricka']])),
  N('En balk är 6 meter lång. I den ska det ligga tre rader med stål från ände till ände. Varje stång är 2 meter. Hur många stänger behövs?', 9, [[3,'Så många behövs till en rad. Hur många rader är det?'],[18,'Du har räknat 6 · 3. Hur lång är varje stång?']],
    ['Hur många stänger behövs till en rad?','6 / 2 ger antalet i en rad. Tänk sedan på alla rader.'],
    '6 / 2 = 3 stänger i varje rad. 3 · 3 = 9 stänger.'),
  V('En grupp jämför två plattor av gips. Den ena har nät och är 3 cm tjock. Den andra har inget nät och är 2 cm tjock. Den med nät bär mest. Visar testet att nätet hjälper?', 'Nej, två saker var olika',
    [['Ja, den bar ju mest','Vad mer än nätet skiljer plattorna åt?'],['Nej, för nät kan aldrig göra gips starkare','Visar testet att det är omöjligt?']],
    ['Vad skiljer mellan plattorna?','Tjockleken kan också göra en platta starkare.'],
    'Både nätet och tjockleken var olika. Gruppen behöver två lika tjocka plattor för att veta vad som hjälpte.'),
  V('En flygplanskropp är ett tunt skal av plåt. Inuti sitter ringar av metall. Vad gör ringarna?', 'De hindrar plåten från att buckla',
    [['De gör planet tyngre, så att det flyger bättre','Vill man att ett flygplan ska vara tungt?'],['De håller värmen inne','Hur skulle en smal ring kunna göra det?']],
    ['Vad händer med ett tunt skal om det tappar sin form?','Tänk på läskburken. Vad skulle hända om det satt en ring i den?'],
    'Ett tunt skal är starkt så länge det har sin form. Ringarna håller plåten rund.'),
  V('En ingenjör hittar små sprickor på undersidan av en betongbro, mitt emellan två stöd. Varför just där?', 'Där dras betongen isär',
    [['Där är betongen äldst','Göts inte bron vid samma tid?'],['Där trycks betongen ihop hårdast av alla ställen','Vad händer med undersidan när bron böjs neråt?']],
    ['Vad gör bilarnas tyngd med bron?','När bron böjs neråt blir undersidan lite längre.'],
    'Bilarna böjer bron neråt. Då dras undersidan isär, och betong tål det dåligt. Små sprickor är vanliga, men de ska hållas under uppsikt.'),
  T('Vad kallas det med ett ord när man lägger in stål i betong för att göra den starkare?', 'armering', ['armera','armerar','armeringen','armerad','armeringsjärn'],
    [['gjutning','Då hälls betongen i en form. Vad kallas stålet inuti?'],['förstärkning','Ja, det är en förstärkning. Vilket särskilt ord används om betong?']],
    ['Vilket ord finns i rubriken till den här delen?','Ordet börjar på arm.'],
    'Det kallas armering. Betong med stål i kallas armerad betong.', 'Titta i ordlistan. Vad kallas stål som ligger i betong?'),
  O('En klass vill veta om nät gör gips starkare. Ordna stegen.', ['Lägga på en vikt i taget.','Gjuta två lika stora plattor, en med nät och en utan.','Skriva hur mycket varje platta bar.','Låta plattorna hårdna.'], 'BDAC',
    ['Vad måste finnas innan man kan testa?','Kan man lägga vikter på blött gips?'],
    'Plattorna gjuts (B) och hårdnar (D). Sedan läggs vikterna på (A) och resultatet skrivs ner (C).', 'Vad görs allra först? Vad kan man göra först när testet är klart?'),
  V('En balk ligger på två stöd. Oscar säger: ”Lägg stålet precis mitt emellan ovansidan och undersidan, så hjälper det överallt.” Vad är fel?', 'I mitten dras balken nästan inte isär',
    [['Stål kan inte ligga i en balk','Vad har du läst om stål i betong?'],['Stålet ska alltid ligga utanpå balken så att det syns','Vad kan hända med stål i regn?']],
    ['Vilken del trycks ihop, och vilken dras isär?','Mellan de två sidorna finns en del där nästan inget händer.'],
    'Ovansidan trycks ihop och undersidan dras isär. I mitten händer nästan ingenting, så där gör stålet liten nytta.')
];

omrade({
  arskurs: 6, amne: 'teknik', omrade: 'tekniska-losningar', namn: 'Tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak6-fackverk', spar:1, uppgift:F1[0] },
    { del:'teknik-ak6-bygg-ett-larm', spar:1, uppgift:L1[0] },
    { del:'teknik-ak6-skal-och-armering', spar:1, uppgift:SA1[2] },
    { del:'teknik-ak6-fackverk', spar:2, uppgift:F2[0] },
    { del:'teknik-ak6-bygg-ett-larm', spar:2, uppgift:L2[0] },
    { del:'teknik-ak6-skal-och-armering', spar:2, uppgift:SA2[0] },
    { del:'teknik-ak6-fackverk', spar:3, uppgift:F3[3] },
    { del:'teknik-ak6-bygg-ett-larm', spar:3, uppgift:L3[0] }
  ],
  delar: {
    'teknik-ak6-fackverk': {
      titel: 'Starka konstruktioner',
      forklaring: [
        'En [[konstruktion]] är något som är byggt. Den måste klara sin [[belastning]], till exempel bilar, snö eller vind.',
        'En fyrkant av stänger kan tryckas sned. En triangel kan inte ändra form så länge stängerna håller. Många trianglar tillsammans kallas ett [[fackverk]]. Du ser fackverk i kranar, master och broar.',
        'En [[balk]] är en lång del som bär. När den böjs trycks ena sidan ihop och den andra dras isär. Därför spelar balkens [[profil]] stor roll. En hög profil är styvare än en platt.',
        'Det finns fler sätt att bygga starkt. Ett [[skal]] är en tunn, böjd yta. [[Armering]] är stål inuti betong.'
      ],
      exempel: { titel: 'Exempel: gungställningen', steg: ['Någon gungar i en gungställning. Den har två ben på varje sida och en balk högst upp.','Belastningen: personens tyngd drar neråt i balken.','Balken för tyngden ut till benen, och benen för den ner i marken.','Benen på varje sida lutar mot varandra. Tillsammans med marken bildar de en triangel.','Resultatet: ställningen står stadigt, fast gungan rör sig fram och tillbaka.'] },
      ord: {
        'konstruktion':'Något som är byggt av olika delar, till exempel ett torn, en stol eller en bro.',
        'belastning':'Kraft som verkar på en konstruktion, till exempel från människor, snö eller vind.',
        'fackverk':'En konstruktion av raka stänger som bildar många trianglar.',
        'balk':'En lång del som bär något, ofta mellan två stöd.',
        'profil':'Formen du ser om du sågar av en stång eller balk, till exempel en ring eller ett I.',
        'skal':'En tunn, böjd yta som bär sig själv, till exempel ett rundat tak.',
        'armering':'Stål som läggs inuti betong för att den ska tåla att dras.',
        'styv':'Något som är styvt böjer sig inte så mycket.'
      },
      antal: 8,
      spar: { 1: F1, 2: F2, 3: F3 },
      skriv: {
        uppgift: 'En förening vill ha ett utkikstorn för fågelskådare. Beskriv hur tornet kan byggas så att det blir starkt och står stadigt, även när det blåser. Använd orden triangel och belastning. Skriv 6–10 meningar.',
        checklista: ['Jag har skrivit 6–10 meningar.','Jag har använt orden triangel och belastning.','Jag har beskrivit minst två saker som gör tornet starkt eller stadigt.','Jag har förklarat varför de hjälper.'],
        exempel: 'Tornet ska vara bredare nertill än upptill. Då välter det inte så snabbt.',
        modell: {
          1: 'Tornet ska ha fyra ben av trä. Benen står brett isär på marken. Då välter tornet inte så snabbt. Mellan benen sitter sneda brädor. De bildar en triangel på varje sida. Människorna som går upp är en belastning. Därför måste golvet högst upp vara tjockt.',
          2: 'Utkikstornet ska ha fyra ben som står längre isär nertill än upptill. Då krävs det mycket för att tornet ska välta. Benen skruvas fast i betong i marken, så att vinden inte kan lyfta tornet. Mellan benen sitter sneda brädor. Varje sned bräda bildar en triangel, och därför kan tornet inte bli snett. Den största belastningen är människorna som står högst upp. Under golvet ligger därför kraftiga balkar som för tyngden ut till benen. En skylt visar hur många som får gå upp samtidigt.',
          3: 'Ett utkikstorn har två sorters belastning. Människorna trycker rakt neråt, och vinden trycker från sidan. Mot tyngden behövs fyra kraftiga ben och tjocka balkar under golvet. Mot vinden behövs något annat, för raka ben kan vika sig åt sidan. Därför sätter jag sneda brädor mellan benen, så att varje sida får en triangel på varje våning. Benen ska också stå brett isär och sitta fast i marken. Högst upp sätter jag ett räcke runt golvet. Det skyddar människorna och håller samtidigt ihop benen upptill. En nackdel är att tornet tar mer plats på marken. Det är ändå värt det, eftersom säkerheten är viktigast.'
        }
      }
    },
    'teknik-ak6-skal-och-armering': {
      titel:'Skal och armering',
      forklaring:[
        'En konstruktion ska klara en [[last]]. När en balk böjs trycks ena sidan ihop, och den andra dras isär.',
        '[[Betong]] tål att tryckas ihop, men den spricker när den dras isär. Därför gjuter man in stänger av stål där betongen dras isär. Det kallas [[armering]].',
        'Ett [[skal]] är en tunn, böjd yta. Formen leder lasten längs skalet ner till marken. Därför kan ett tunt material bära mycket. En [[kupol]], ett ägg och ett båtskrov är skal.',
        'Stålet i betongen måste skyddas från vatten. Och ett skal måste behålla sin form. En buckla gör det svagare.'
      ],
      exempel:{ titel:'Exempel: Var ska stålet ligga?', steg:[
        'En trappa av betong har tjocka steg. Varje steg vilar på en vägg i båda ändar. Någon ställer sig mitt på.',
        'Hur böjs steget? Mitten går lite neråt.',
        'Vilken sida dras isär? Undersidan sträcks ut. Ovansidan trycks ihop.',
        'Slutsats: Stålet ska ligga nära undersidan, men med betong runt om som skyddar det.'] },
      ord:{ 'last':'Det som tynger en konstruktion, till exempel snö eller bilar.', 'betong':'Ett hårt material av cement, sand, sten och vatten.', 'armering':'Stål som ligger i betong och håller emot när den dras isär.', 'skal':'En tunn, böjd yta som bär sig själv.', 'kupol':'Ett runt tak som ser ut som en halv boll.', 'gjuta':'Att hälla ett flytande material i en form så att det blir hårt.', 'balk':'En lång del som bär, till exempel under ett golv.', 'gips':'Ett vitt pulver som blandas med vatten och blir hårt.' },
      antal:8, spar:{ 1:SA1, 2:SA2, 3:SA3 },
      skriv:{
        uppgift:'En kompis säger: ”En stark konstruktion måste vara tjock.” Skriv ett svar. Förklara med ett exempel på ett skal och ett exempel på betong med stål i. Skriv 6–10 meningar.',
        checklista:['Jag ger ett exempel på ett skal.','Jag förklarar varför formen gör skalet starkt.','Jag förklarar vad stålet i betongen gör.','Jag använder orden tryckas ihop eller dras isär.','Jag har skrivit 6–10 meningar.'],
        exempel:'Det stämmer inte alltid. Ett ägg är tunt, men …',
        modell:{
          1:'Det stämmer inte alltid. Ett ägg har ett tunt skal. Skalet är böjt, så kraften sprids runt hela ägget. Betong kan också göras starkare utan att bli tjock. Man lägger stål i den. Stålet håller emot när betongen dras isär.',
          2:'Jag håller inte med dig. En kupol är ett tunt tak, men den kan ändå bära snö. Det beror på formen. Lasten går längs den böjda ytan ner till väggarna. Betong är ett annat exempel. Den tål att tryckas ihop men spricker när den dras isär. Därför lägger man in stål, som kallas armering. Då kan en smal bro bära många bilar.',
          3:'En tjock konstruktion kan vara stark, men det finns smartare sätt. Ett skal är tunt och böjt, till exempel ett båtskrov. Formen sprider lasten, så att ingen punkt får ta emot allt. Om skalet får en buckla blir det svagare, och det visar att formen är viktig. Betong blir stark på ett annat sätt. När en balk böjs trycks ovansidan ihop, och det klarar betongen. Undersidan dras isär, och där behövs stål. Om man bara gjorde balken tjockare skulle den bli tung och ändå kunna spricka. Rätt form eller rätt material på rätt plats är alltså ofta bättre än mer material.'
        }
      }
    },
    'teknik-ak6-bygg-ett-larm': {
      titel: 'Bygg ett larm',
      forklaring: [
        'Ett larm gör tre saker. Det känner av något, det skickar en signal och det varnar. Delen som känner av kallas [[sensor]].',
        'Larmet har en [[krets]]. Den behöver en [[energikälla]], till exempel ett batteri. Strömmen måste kunna gå hela varvet runt. Då är kretsen sluten. En [[brytare]] kan öppna och sluta den. När ström går genom en [[summer]] hörs ett ljud. Summern har plus och minus och ska kopplas åt rätt håll.',
        'Metall är en [[ledare]]. Plast, trä och papper är [[isolatorer|isolator]]. De används där strömmen inte ska gå.',
        'Bygget gör ni i klassrummet med läraren, och bara med batterier. Tystnar larmet kan ni [[felsöka]]: följ kretsen och kontrollera en del i taget.'
      ],
      exempel: { titel: 'Exempel: frysen som piper', steg: ['En frys börjar pipa när dörren har stått öppen en stund.','Känner av: en liten brytare vid dörren märker att dörren är öppen.','Skickar signal: kretsen sluts, och ström går till summern.','Varnar: summern piper, så att någon stänger dörren innan maten tinar.'] },
      ord: {
        'sensor':'En del som känner av något, till exempel ljus, rök, värme eller rörelse. Kallas också givare.',
        'krets':'En väg som ström kan gå runt i.',
        'energikälla':'Det som ger energi till kretsen, till exempel ett batteri.',
        'brytare':'En del som öppnar och sluter en krets. Kallas också strömbrytare.',
        'summer':'En liten del som ger ljud när ström går genom den.',
        'ledare':'Material som ström kan gå genom, till exempel koppar.',
        'isolator':'Material som ström inte kan gå genom, till exempel plast.',
        'felsöka':'Leta efter ett fel på ett ordnat sätt, en del i taget.',
        'falsklarm':'När ett larm går fast det inte finns någon fara.'
      },
      antal: 8,
      spar: { 1: L1, 2: L2, 3: L3 },
      skriv: {
        uppgift: 'Hitta på ett larm som hjälper människor eller djur. Förklara vad larmet känner av, vad som händer i kretsen och hur det varnar. Skriv också vad som kan ge falsklarm. Skriv 6–10 meningar.',
        checklista: ['Jag har skrivit 6–10 meningar.','Jag har skrivit vad larmet känner av.','Jag har förklarat vad som händer i kretsen.','Jag har gett ett exempel på falsklarm.'],
        exempel: 'Mitt larm talar om när fåglarnas matbord är tomt. En sensor känner hur mycket maten väger.',
        modell: {
          1: 'Mitt larm sitter på ett fågelbord. Det talar om när maten är slut. En sensor känner hur mycket maten väger. När bordet är tomt sluts kretsen. Då går det ström från batteriet till en lampa. Lampan blinkar inne i huset. Om en katt välter bordet kan det bli falsklarm.',
          2: 'Mitt larm hjälper den som matar fåglar på vintern. Under fågelbordet sitter en sensor som känner av tyngd. När det finns frön på bordet är kretsen bruten. När fröna är slut väger bordet mindre, och då sluts kretsen. Ström går från batteriet till en lampa i köksfönstret. Jag valde en lampa i stället för en summer, för ett ljud kan skrämma fåglarna. Snö på bordet kan lura sensorn. Då tror larmet att det finns mat, fast det är tomt.',
          3: 'Mitt larm talar om när ett fågelbord är tomt. En sensor under bordet känner av tyngden. Så länge fröna trycker ner sensorn är kretsen bruten. När nästan all mat är slut åker bordet upp en bit, och en brytare sluter kretsen. Då lyser en lampa inomhus, så att ljudet av en summer inte stör fåglarna. Det finns två sorters fel. Om en stor fågel lyfter från bordet kan lampan blinka till, och det är ett falsklarm. Om det ligger snö på bordet händer det motsatta, och larmet är tyst fast maten är slut. Det andra felet är värre, för då får fåglarna vänta. Därför vill jag ha ett litet tak över bordet.'
        }
      }
    }
  }
});
})();
/* === SLUT: tekniska-losningar === */

/* === OMRÅDE: arbetsmetoder-for-utveckling-av-tekniska-losningar === */
/* Område: Arbetsmetoder för utveckling av tekniska lösningar (teknik åk 6) */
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
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const r1 = n => Math.round(n * 10) / 10;
const LIN = (x1, y1, x2, y2, w = 2, mer = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${mer}/>`;
const TXT = (x, y, t, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}">${esc(t)}</text>`;
const REK = (x, y, b, h) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(b)}" height="${r1(h)}" fill="none" stroke="currentColor" stroke-width="2"/>`;
const PIL = (x1, y1, x2, y2, w = 2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, bx = x2 - u * 8, by = y2 - v * 8;
  return LIN(x1, y1, bx, by, w) + `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx - v * 4)},${r1(by + u * 4)} ${r1(bx + v * 4)},${r1(by - u * 4)}" fill="currentColor"/>`; };
/* Måttlinje med pil i båda ändar och hjälplinjer. Vågrät (under eller över) och lodrät. */
const MB = (x1, x2, y, t, fran = y - 14) => LIN(x1, fran, x1, y + 4, 1) + LIN(x2, fran, x2, y + 4, 1) + PIL((x1 + x2) / 2, y, x1, y, 1.5) + PIL((x1 + x2) / 2, y, x2, y, 1.5) + TXT((x1 + x2) / 2, y + 17, t);
const MH = (y1, y2, x, t, fran = x - 14) => LIN(fran, y1, x + 4, y1, 1) + LIN(fran, y2, x + 4, y2, 1) + PIL(x, (y1 + y2) / 2, x, y1, 1.5) + PIL(x, (y1 + y2) / 2, x, y2, 1.5) + TXT(x + 8, (y1 + y2) / 2 + 5, t, 'start');
/* Föremål av lådor [x, y, z, bredd, djup, höjd], ritat snett. Ge lådorna i den ordning de ska ritas. */
const FORM = (lador, ox, oy, s) => { const P = (x, y, z) => `${r1(ox + s * (x + y / 2))},${r1(oy - s * (z + y / 2))}`, Y = p => `<polygon points="${p.join(' ')}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`;
  return lador.map(([x, y, z, b, d, h]) => Y([P(x, y, z), P(x + b, y, z), P(x + b, y, z + h), P(x, y, z + h)]) + Y([P(x, y, z + h), P(x + b, y, z + h), P(x + b, y + d, z + h), P(x, y + d, z + h)]) + Y([P(x + b, y, z), P(x + b, y + d, z), P(x + b, y + d, z + h), P(x + b, y, z + h)])).join(''); };
/* En vy av rektanglar [x, z, bredd, höjd] med nedre vänstra hörnet i (ox, oy) */
const VY = (rek, ox, oy, s) => rek.map(([x, z, b, h]) => REK(ox + x * s, oy - (z + h) * s, b * s, h * s)).join('');
const FRAM = (x, y) => PIL(x, y + 26, x, y + 6) + TXT(x + 10, y + 24, 'framifrån', 'start');

/* ---------- Del 1: Dokumentera med ritning ---------- */
const STOD = [[0,0,0,6,4,1],[0,0,1,1,4,5]], BANK = [[1,0,0,1,3,3],[6,0,0,1,3,3],[0,0,3,8,3,1]];
const D1 = [
  V('Överst ser du ett bokstöd av två brädor. Under det finns tre raka bilder av samma bokstöd. Vilken bild visar det framifrån?', 'Bild B',
    [['Bild A','Syns det i bild A hur högt bokstödet är? Varifrån tittar man då?'],['Bild C','I bild C syns inte den långa bottenbrädan i sin fulla längd. Vilken sida ser man?']],
    ['Vilken form ser du om du ställer dig rakt framför pilen?','Titta på båda brädorna i figuren överst. Vilken bild visar både hela höjden och hela bottenbrädan?'],
    'Framifrån ser bokstödet ut som ett L. Bild A visar det ovanifrån och bild C från sidan.',
    SVG(278, 'Överst ett bokstöd: en lång bottenbräda ligger ner och en bräda står upp i vänstra änden. En pil visar håll framifrån. Under finns tre bilder. A: en låg, bred rektangel med ett lodrätt streck nära vänstra kanten. B: en form som ett L. C: en hög, smal rektangel med ett vågrätt streck nära botten.', FORM(STOD, 90, 130, 15) + FRAM(135, 132) + VY([[0,0,1,4],[1,0,5,4]], 20, 250, 10) + VY([[0,0,6,1],[0,1,1,5]], 120, 250, 10) + VY([[0,0,4,1],[0,1,4,5]], 230, 250, 10) + TXT(50, 272, 'A') + TXT(150, 272, 'B') + TXT(250, 272, 'C'))),
  V('Leila får en idé till en fågelholk på rasten. Leila vill visa idén för en kompis på en minut. Vilket sätt passar bäst?', 'En skiss för hand',
    [['Ett foto av holken','Finns det någon holk att fotografera än?'],['En ritning med alla mått','Hinner man mäta och rita med linjal på en minut?']],
    ['Hur mycket tid har Leila, och vad finns färdigt?','Bilden behöver visa idén, men den behöver inte vara exakt.'],
    'En skiss går snabbt och visar idén. Måtten kan bestämmas senare, när ritningen görs.'),
  N('Figuren är en ritning av en skylt. Hur många centimeter hög är skylten?', 30,
    [[45,'Titta på måttlinjen vid 45. Går den uppifrån och ner eller från sida till sida?'],[75,'Du har lagt ihop talen. Vilket av dem visar höjden?'],[8,'Det måttet hör till hålet. Vilken måttlinje går längs hela skyltens höjd?']],
    ['Åt vilket håll mäter man höjden?','Leta efter måttlinjen som går från skyltens överkant till underkant.'],
    'Måttlinjen till höger går från överkanten till underkanten. Där står 30 cm. 45 cm är bredden.',
    SVG(170, 'Ritning av en rektangulär skylt med ett runt hål i mitten. Måttlinjen under skylten är märkt 45 cm. Måttlinjen till höger är märkt 30 cm. Vid hålet står det 8 cm.', REK(35, 15, 180, 120) + `<circle cx="125" cy="75" r="16" fill="none" stroke="currentColor" stroke-width="2"/>` + TXT(148, 80, '8 cm', 'start') + MB(35, 215, 149, '45 cm', 139) + MH(15, 135, 229, '30 cm', 219))),
  T('En ritning av en låda har tre bilder. En visar lådan framifrån, en från sidan och en ovanifrån. Vad kallas en sådan bild?', 'vy', ['vyn','vyer','en vy','projektion'],
    [['foto','Ett foto tas med en kamera. Vad heter en ritad bild från ett bestämt håll?'],['skiss','En skiss är snabb och visar en idé. Vad heter en rak bild från ett bestämt håll?'],['mått','Mått är siffrorna. Vad heter själva bilden från ett håll?']],
    ['Vilket ord i förklaringen betyder hur något ser ut från ett håll?','Ordet är mycket kort. Det används också om en vacker utsikt.'],
    'Bilden heter vy. Flera vyer tillsammans visar hela formen.', 'Det handlar om en bild från ett bestämt håll. Vilket kort ord används?'),
  O('Nour gör en nyckelhylla i slöjden och dokumenterar arbetet. Ordna det som händer.',
    ['Nour gör en noggrann ritning av den idé som blev vald.','Nour tar ett foto av den färdiga hyllan.','Nour skissar tre olika idéer.','Nour sågar bitarna efter måtten på ritningen.'], 'CADB',
    ['Vad gör man medan man fortfarande väljer idé?','Vad måste vara klart innan Nour kan såga rätt?'],
    'Skisserna kommer först (C). En idé väljs och ritas noggrant (A). Måtten på ritningen används vid sågen (D). Fotot visar resultatet (B).',
    'Vilken rad behöver mått från en annan rad? Vilken rad kräver att hyllan är färdig?'),
  V('På ritningen av en hylla finns ett streck med en pil i varje ände. Vid strecket står det 60 cm. Vad visar strecket?', 'Hur lång hyllan är mellan pilarna',
    [['Åt vilket håll hyllan ska flyttas','Skulle ett streck som visar en rörelse ha pil i båda ändar?'],['Var man ska såga av hyllan','Pilarna pekar på två kanter. Vad finns mellan dem?']],
    ['Vad berättar siffran 60 cm?','Titta på vad de två pilarna pekar på.'],
    'Strecket är en måttlinje. Den visar varifrån och vart man har mätt. Här är det 60 cm från kant till kant.',
    SVG(100, 'Ritning av en smal hylla. Under hyllan finns ett streck med en pil i varje ände. Pilarna når till hyllans vänstra och högra kant. Under strecket står det 60 cm.', REK(40, 20, 220, 22) + MB(40, 260, 62, '60 cm', 48))),
  V('En trafikkon av plast står på golvet. Vilken form har själva konen om man ritar den rakt från sidan?', 'En triangel',
    [['En cirkel','Var måste man stå för att se konen som en rund ring?'],['En kvadrat','Är konen lika bred högst upp som längst ner?']],
    ['Hur bred är konen längst ner, och hur bred är den högst upp?','Tänk dig konen som en skugga på väggen.'],
    'Från sidan är konen bred nertill och smal upptill, som en triangel. Ovanifrån syns en cirkel.'),
  V('Elin ska fotografera en låda som klassen har byggt. Elin lägger en linjal bredvid lådan innan bilden tas. Varför?', 'Då syns ungefär hur stor lådan är',
    [['Då blir lådan rakare på bilden','Kan linjalen ändra lådans form?'],['Då behövs ingen ritning av lådan','Kan man se lådans insida och alla sidor på ett foto?']],
    ['Vad är knepigt att veta om en sak som man bara ser på bild?','Vad finns det på en linjal som man kan jämföra med?'],
    'På ett foto kan en liten låda se stor ut. Med en linjal i bilden går det att jämföra. För exakta mått behövs ändå en ritning.'),
  N('Figuren visar en hylla framifrån. Varje hyllplan, alltså varje vågrät bräda, ska fästas med 4 skruvar. Hur många skruvar ska stå i materiallistan?', 12,
    [[7,'Du har lagt ihop 3 och 4. Hur många skruvar behöver varje hyllplan?'],[20,'Har du räknat med de två lodräta sidorna? Vilka brädor ska ha 4 skruvar var?'],[4,'Det räcker till ett hyllplan. Hur många hyllplan finns i figuren?']],
    ['Hur många vågräta brädor finns i figuren?','Räkna bara hyllplanen, inte de två sidorna.'],
    'Figuren visar tre hyllplan. 3 · 4 = 12 skruvar.',
    SVG(160, 'En hylla framifrån. Två lodräta brädor är sidorna. Mellan dem sitter vågräta brädor: en högst upp, en i mitten och en längst ner.', REK(80, 12, 10, 136) + REK(210, 12, 10, 136) + REK(90, 20, 120, 10) + REK(90, 75, 120, 10) + REK(90, 130, 120, 10))),
];
const D2 = [
  V('Överst ser du en bänk. Under den finns tre raka bilder av bänken. Vilken bild visar den ovanifrån?', 'Bild C',
    [['Bild A','I bild A syns benen. Kan man se dem rakt uppifrån?'],['Bild B','Bild B är smal och visar höjden. Var står man då?']],
    ['Vilka delar av bänken döljs när man tittar rakt ner på den?','Fråga vid varje bild: Syns bänkens höjd här?'],
    'Ovanifrån ser man bara sitsen, som en lång rektangel. Benen är dolda under den. Bild A visar bänken framifrån och bild B från sidan.',
    SVG(246, 'Överst en bänk: en lång sittbräda på två ben. En pil visar håll framifrån. Under finns tre bilder. A: en lång, smal rektangel som vilar på två ben. B: en liten rektangel ovanpå en kvadrat. C: en lång rektangel utan något annat.', FORM(BANK, 75, 100, 15) + FRAM(135, 104) + VY([[1,0,1,3],[6,0,1,3],[0,3,8,1]], 10, 215, 11) + VY([[0,0,3,3],[0,3,3,1]], 130, 215, 11) + VY([[0,0,8,3]], 200, 215, 11) + TXT(54, 238, 'A') + TXT(146.5, 238, 'B') + TXT(244, 238, 'C'))),
  N('Ritningen visar ett skåp med tre dörrar framifrån. Ett mått har fallit bort. Hur många centimeter bred är dörren i mitten?', 40,
    [[60,'Så breda är två av dörrarna tillsammans. Vad är kvar av hela bredden?'],[75,'Du har bara dragit bort en av dörrarna. Finns det en till med känt mått?'],[50,'Är dörren i mitten hälften av skåpet? Räkna med måtten på de andra dörrarna.']],
    ['Hur breda ska de tre dörrarna vara tillsammans?','Lägg ihop måtten på de två dörrar som du vet. Jämför med hela skåpets bredd.'],
    'Dörrarna på sidorna är 35 + 25 = 60 cm. Hela skåpet är 100 cm. 100 − 60 = 40 cm.',
    SVG(182, 'Ett skåp framifrån med tre dörrar bredvid varandra. Över skåpet finns en måttlinje för hela bredden, märkt 100 cm. Under den vänstra dörren står det 35 cm, under den mittersta ett frågetecken och under den högra 25 cm.', LIN(40, 26, 40, 38, 1) + LIN(260, 26, 260, 38, 1) + PIL(150, 30, 40, 30, 1.5) + PIL(150, 30, 260, 30, 1.5) + TXT(150, 20, '100 cm') + REK(40, 42, 77, 90) + REK(117, 42, 88, 90) + REK(205, 42, 55, 90) + MB(40, 117, 148, '35 cm', 138) + MB(117, 205, 148, '?', 138) + MB(205, 260, 148, '25 cm', 138))),
  V('På en ritning av en bricka står måtten 40 × 25 × 3. Amadou bygger efter ritningen, och brickan blir mindre än en tändsticksask. Vad saknas på ritningen?', 'Vilken enhet måtten har',
    [['Hur många mått det finns','Tre mått räcker för längd, bredd och höjd. Vad betyder talet 40?'],['Vem som har ritat brickan','Skulle ett namn ha hjälpt Amadou att få rätt storlek?']],
    ['Vad kan 40 betyda?','Jämför 40 mm med 40 cm. Vilket av dem har Amadou valt?'],
    '40 kan vara millimeter eller centimeter. Amadou valde millimeter, men den som ritade menade centimeter. Därför ska enheten alltid stå med.'),
  V('Yusuf skriver en bygginstruktion till en hylla. Vilken mening går bäst att följa för den som inte har sett hyllan?', 'Sätt skruven 3 cm från vänster kant.',
    [['Sätt skruven 3 cm in på brädan.','Från vilken kant ska man mäta de 3 centimeterna?'],['Sätt skruven ganska nära vänster kant.','Hur långt är ”ganska nära”? Skulle två personer göra lika?']],
    ['Skulle två personer sätta skruven på samma ställe?','En tydlig instruktion talar om både hur långt och varifrån.'],
    'Meningen har ett mått och talar om varifrån man mäter. Då hamnar skruven på samma ställe, vem som än bygger.'),
  T('Innan bygget börjar skriver gruppen upp allt som behövs: 2 brädor, 8 skruvar och ett gångjärn. Vad kallas en sådan uppräkning?', 'materiallista', ['materiallistan','material lista','en materiallista','stycklista','materialförteckning','inköpslista'],
    [['ritning','En ritning visar form och mått. Vad heter uppräkningen av det som behövs?'],['instruktion','En instruktion säger hur man gör. Vad heter uppräkningen av det som behövs?']],
    ['Vad räknar gruppen upp?','Ordet är sammansatt. Första delen är ett ord för det man bygger av.'],
    'Uppräkningen heter materiallista. Den hjälper gruppen att ha allt framme och inte köpa för mycket.', 'Gruppen räknar upp saker de ska bygga av. Vilket sammansatt ord passar?'),
  V('Ritningen har två vyer av samma föremål. Vilket föremål är det?', 'En pyramid',
    [['En kon','Hur ser en kon ut ovanifrån: har den hörn?'],['Ett tält med rak takås','Takåsen är en lång linje högst upp. Skulle linjerna då mötas i en enda punkt?']],
    ['Vad säger vyn ovanifrån om föremålets botten?','Föremålet måste stämma med båda vyerna. Pröva ett förslag i taget.'],
    'Botten är en kvadrat, och de fyra kanterna möts i en spets. Framifrån syns en triangel. Bara pyramiden stämmer med båda.',
    SVG(140, 'Två vyer. Framifrån: en triangel med spetsen uppåt. Ovanifrån: en kvadrat med två streck från hörn till hörn som korsar varandra i mitten.', `<polygon points="30,105 120,105 75,25" fill="none" stroke="currentColor" stroke-width="2"/>` + REK(180, 15, 90, 90) + LIN(180, 15, 270, 105) + LIN(270, 15, 180, 105) + TXT(75, 128, 'framifrån') + TXT(225, 128, 'ovanifrån'))),
  O('En bygginstruktion till en ask av kartong har hamnat i oordning. Ordna stegen.',
    ['Vik upp de fyra kanterna.','Klipp ut formen längs de yttre linjerna.','Tejpa ihop hörnen.','Rita botten och kanter på kartongen med linjal.'], 'DBAC',
    ['Vad måste finnas på kartongen innan man kan klippa?','Vad händer med hörnen när kanterna viks upp?'],
    'Först ritar man (D) och sedan klipper man (B). När kanterna är uppvikta (A) möts de i hörnen och kan tejpas (C).',
    'Kan man tejpa hörn som inte har vikts än? Vilken rad behöver linjer att följa?'),
  V('En grupp ritar en lekstuga som digital modell i en dator i stället för på papper. Vad är en fördel?', 'De kan ändra ett mått utan att rita om allt',
    [['De behöver inte bestämma några mått alls','Kan datorn veta hur hög stugan ska vara?'],['De vet säkert att stugan håller för snö och vind','Visar en vanlig bild på skärmen hur starkt materialet är?']],
    ['Vad måste man göra med en pappersritning när en vägg ska bli längre?','Tänk på vad som är enkelt på en skärm men tar tid med penna och sudd.'],
    'En digital modell går att ändra och vrida på skärmen. Men gruppen måste fortfarande bestämma måtten och välja material.'),
  V('Gruppen har byggt en robotmodell med röda, blå och gula sladdar. Nu ska den monteras isär och byggas ihop igen på en utställning. Vad är bäst att göra före?', 'Fotografera hur sladdarna sitter, på nära håll',
    [['Skissa hela roboten snabbt på långt håll','Syns det då vart varje sladd går?'],['Mäta hur lång varje sladd är','Hjälper längden den som ska veta var sladden ska sitta?']],
    ['Vad behöver man komma ihåg när roboten byggs ihop igen?','Det är många små detaljer och färger. Vilket sätt fångar dem?'],
    'Ett foto på nära håll visar färger och vart varje sladd går. Det går fort och blir rätt.'),
];
const D3 = [
  V('Ritningen visar en träkloss framifrån och från sidan. Klossen kan vara en kub eller en rund cylinder, som en burk. Vad ska läggas till för att man ska veta?', 'En vy ovanifrån',
    [['En vy bakifrån','Hur skulle en kub och en burk se ut bakifrån?'],['Ett mått på höjden','En kub och en burk kan ha samma höjd. Vad skiljer dem åt?']],
    ['Från vilket håll ser en kub och en burk olika ut?','Tänk dig båda klossarna på ett bord. Gå runt dem i tanken och böj dig sedan över dem.'],
    'Framifrån, från sidan och bakifrån ser båda ut som kvadrater. Ovanifrån är kuben en kvadrat och burken en cirkel.',
    SVG(125, 'Två vyer av en kloss. Framifrån: en kvadrat. Från sidan: en lika stor kvadrat.', REK(35, 12, 80, 80) + REK(185, 12, 80, 80) + TXT(75, 115, 'framifrån') + TXT(225, 115, 'från sidan'))),
  V('En hylla ska ha tre fack bredvid varandra. Något på ritningen kan inte stämma. Vad?', 'Facken är bredare tillsammans än hela hyllan',
    [['Facken måste vara lika breda, alla tre','Finns det något som hindrar att fack är olika breda?'],['Måttet på hyllans höjd passar inte bredden','Kan en hylla vara bredare än den är hög?']],
    ['Vilka mått på ritningen hör ihop med varandra?','Räkna ihop måtten som står i rad. Jämför med det långa måttet.'],
    '25 + 25 + 20 = 70 cm, men hyllan är bara 60 cm bred. Något av måtten är fel. Man måste kontrollera innan man sågar.',
    SVG(182, 'En hylla framifrån med tre fack i rad. Över hyllan finns en måttlinje för hela bredden, märkt 60 cm. Under facken står det 25 cm, 25 cm och 20 cm. Till höger är höjden märkt 30 cm.', LIN(20, 26, 20, 38, 1) + LIN(230, 26, 230, 38, 1) + PIL(125, 30, 20, 30, 1.5) + PIL(125, 30, 230, 30, 1.5) + TXT(125, 20, '60 cm') + REK(20, 42, 75, 90) + REK(95, 42, 75, 90) + REK(170, 42, 60, 90) + MB(20, 95, 148, '25 cm', 138) + MB(95, 170, 148, '25 cm', 138) + MB(170, 230, 148, '20 cm', 138) + MH(42, 132, 244, '30 cm', 234))),
  N('Ritningen visar en bokhylla framifrån. Sidorna är 2 cm tjocka brädor. Hyllplanet ska få plats mellan sidorna. Hur många centimeter långt ska det sågas?', 76,
    [[78,'Du har dragit bort en sida. Hur många sidor har bokhyllan?'],[84,'Ska hyllplanet vara längre än hela bokhyllan? Det ligger mellan sidorna.'],[80,'Det är måttet på hela bokhyllan. Vad mer ska få plats inom 80 cm?']],
    ['Vad ingår i måttet 80 cm?','Följ måttlinjen från kant till kant. Vilka tre delar passerar den?'],
    'I 80 cm ingår två sidor på 2 cm. 80 − 2 − 2 = 76 cm.',
    SVG(160, 'En bokhylla framifrån med två lodräta sidor och ett vågrätt hyllplan mellan dem. Måttlinjen under visar hela bredden från ytterkant till ytterkant: 80 cm. Den vänstra sidans tjocklek är märkt 2 cm.', REK(50, 28, 5, 90) + REK(245, 28, 5, 90) + REK(55, 68, 190, 5) + TXT(52.5, 18, '2 cm') + MB(50, 250, 136, '80 cm', 124))),
  V('Två vyer av samma skåp står på en ritning. Vyn framifrån har höjden 50 cm. Vyn från sidan har höjden 45 cm. Vad vet man säkert?', 'Minst en av vyerna har fel mått',
    [['Båda kan vara rätt, för vyerna är olika','Bredd och djup kan vara olika. Men kan samma skåp ha två höjder?'],['Vyn framifrån är rätt, för den ritas först','Blir ett mått rätt av att det skrivs först?']],
    ['Vilket mått delar de två vyerna?','Tänk dig att du går runt skåpet med en måttstock. Vilket mått borde vara lika?'],
    'Höjden är densamma från alla sidor. Därför kan inte båda stämma. Man måste mäta skåpet eller fråga den som ritade.',
    SVG(150, 'Två vyer av ett skåp. Framifrån: en rektangel med höjden 50 cm. Från sidan: en smalare rektangel med höjden 45 cm.', REK(15, 14, 70, 100) + MH(14, 114, 98, '50 cm', 88) + REK(175, 24, 45, 90) + MH(24, 114, 233, '45 cm', 223) + TXT(50, 138, 'framifrån') + TXT(200, 138, 'från sidan'))),
  V('Läs om insektshotellen. Vad är det viktigaste som grupp Björk borde lägga till?', 'Mått på lådans bredd, höjd och djup',
    [['Fler foton av lådans framsida','Vad kunde klassen i Umeå redan se på fotona? Vad gick inte att se?'],['En skiss av den första idén','Visar en skiss exakt hur det färdiga hotellet blev?']],
    ['Vad blev fel när den andra klassen byggde?','Jämför vad de två grupperna skickade. Vad finns bara i den enes papper?'],
    'Klassen såg på fotona hur hotellet ser ut, men inte hur stort det är. Med mått hade grupp Björks hotell kunnat byggas i rätt storlek.',
    TEXT('Två insektshotell', 'Två grupper i en skola har byggt insektshotell, alltså en låda med små hål där bin kan bo. En klass i Umeå vill bygga likadana. Grupperna skickar sin dokumentation dit.', 'Grupp Björk skickar fyra färgfoton. De visar framsidan, taket och hålen på nära håll. De skickar också en materiallista med trä, spik och bambu. Grupp Tall skickar en ritning med två vyer. Där står lådans bredd, höjd och djup i centimeter. På ritningen står också hur stora hålen är. De har skrivit vilken sorts trä de använde, men de har inget foto.', 'Efter en månad kommer ett brev från Umeå. Hotellet från grupp Tall blev rätt i storlek, men klassen undrar vilken färg det ska ha. Hotellet från grupp Björk blev fint, men det är dubbelt så stort som originalet. Nu ryms det inte på platsen där det skulle stå.')),
  O('En grupp ritar en bänk till skolgården. Något ändras på vägen. Ordna det som händer.',
    ['Gruppen skriver det nya måttet och datumet på ritningen.','Gruppen ritar en bänk som är 150 cm lång.','En annan klass bygger en likadan bänk efter den nya ritningen.','Gruppen mäter platsen och ser att bara 120 cm får plats.'], 'BDAC',
    ['Vad var det första måttet?','Varför behövde måttet ändras, och vem använder ritningen sist?'],
    'Bänken ritas (B). Platsen visar sig vara för liten (D). Ritningen ändras (A). Då bygger den andra klassen rätt (C).',
    'Kan man skriva ett nytt mått innan man vet att det gamla är fel?'),
  V('En låda har ett hemligt fack inuti. Det syns varken framifrån, från sidan eller ovanifrån. Hur visar man facket på bästa sätt på ritningen?', 'Med en bild där lådan är genomskuren',
    [['Med ett foto av lådan när den är stängd','Vad syns på ett foto av en stängd låda?'],['Med fler måttlinjer på lådans utsida','Var sitter facket? Kan mått på utsidan visa dess form?']],
    ['Hur kan man få se något som är dolt av en vägg?','Tänk på hur man tar reda på vad som finns inuti en limpa bröd.'],
    'Man ritar lådan som om den vore itusågad. Då syns facket, och man kan sätta mått på det. En sådan bild kallas snitt.'),
  V('Ett museum lånar ut en gammal målad stol. Om en del går sönder ska den kunna göras om precis likadan. Vilken dokumentation räcker bäst?', 'En ritning med mått och foton i färg',
    [['Många foton i färg från alla håll','Hur ska snickaren veta exakt hur tjockt ett ben är?'],['En ritning med mått från tre håll','Hur ska målaren veta vilken färg och vilket mönster stolen har?']],
    ['Vad behöver snickaren veta, och vad behöver målaren veta?','Pröva varje förslag: Vad kan man inte få reda på av det?'],
    'Ritningen ger form och storlek. Fotona visar färg och mönster. Tillsammans täcker de det som saknas i var och en.'),
  N('Ett bygge är gjort av lika stora klossar. Ritningen visar det framifrån och ovanifrån. Varje ruta är en kloss. Hur många klossar kan bygget ha som mest?', 12,
    [[6,'Så många klossar syns i en vy. Hur djupt är bygget enligt vyn ovanifrån?'],[36,'Du har multiplicerat rutorna i de två vyerna. Vilket mått har räknats två gånger?'],[18,'Hur många rutor är bygget på djupet? Titta på vyn ovanifrån.']],
    ['Hur brett, högt och djupt är bygget, räknat i klossar?','Höjden syns bara framifrån och djupet bara ovanifrån. Bredden syns i båda vyerna.'],
    'Bygget är 3 klossar brett, 2 högt och 2 djupt. 3 · 2 · 2 = 12 klossar.',
    SVG(120, 'Två vyer av ett bygge av klossar. Framifrån: tre rutor i bredd och två rutor på höjden. Ovanifrån: tre rutor i bredd och två rutor på djupet.', [30, 180].map(x => [0, 1, 2].map(i => [0, 1].map(j => REK(x + i * 30, 20 + j * 30, 30, 30)).join('')).join('')).join('') + TXT(75, 105, 'framifrån') + TXT(225, 105, 'ovanifrån'))),
];

omrade({
  arskurs: 6, amne: 'teknik', omrade: 'arbetsmetoder-for-utveckling-av-tekniska-losningar', namn: 'Arbetsmetoder för utveckling av tekniska lösningar',
  vadKanDu: [
    { del:'teknik-ak6-dokumentera', spar:1, uppgift: D1[0] },
    { del:'teknik-ak6-dokumentera', spar:1, uppgift: D1[2] },
    { del:'teknik-ak6-dokumentera', spar:2, uppgift: D2[1] },
    { del:'teknik-ak6-dokumentera', spar:2, uppgift: D2[3] },
    { del:'teknik-ak6-dokumentera', spar:3, uppgift: D3[0] },
    { del:'teknik-ak6-dokumentera', spar:3, uppgift: D3[3] },
  ],
  delar: {
    'teknik-ak6-dokumentera': {
      titel: 'Dokumentera med ritning',
      forklaring: [
        'Att [[dokumentera]] är att visa hur något är tänkt eller byggt. Då kan någon annan förstå det, bygga likadant eller göra det bättre.',
        'En [[skiss]] är snabb och visar idén. En [[ritning]] görs noggrant med linjal. Den har [[mått]] med enhet, till exempel 25 cm. En [[måttlinje]] med pilar visar varifrån och vart man har mätt.',
        'En ritning visar ofta flera [[vyer|vy]]: framifrån, från sidan och ovanifrån. Du ritar bara det du ser rakt från det hållet.',
        'Ett foto visar hur det blev, med färg och material. En [[digital modell]] går att vrida på skärmen. Ofta behövs flera sätt tillsammans, och en [[materiallista]].'
      ],
      exempel: { titel: 'Exempel: en tändsticksask i tre vyer', steg: ['Asken är 5 cm lång, 3 cm bred och 1 cm hög. Den ligger ner med långsidan mot dig.','Framifrån syns en rektangel som är 5 cm bred och 1 cm hög.','Från sidan syns en rektangel som är 3 cm bred och 1 cm hög.','Ovanifrån syns en rektangel som är 5 cm och 3 cm. Höjden syns inte.'] },
      ord: {
        'dokumentera':'Visa med bilder och ord hur något är tänkt eller byggt.',
        'skiss':'En snabb teckning för hand som visar en idé.',
        'ritning':'En noggrann bild med raka linjer och mått.',
        'mått':'Hur långt, brett, högt eller djupt något är, med en enhet.',
        'måttlinje':'Ett streck med pilar i ändarna som visar vad ett mått gäller.',
        'vy':'Hur något ser ut rakt från ett bestämt håll.',
        'materiallista':'En lista över allt som behövs till ett bygge.',
        'digital modell':'Ett föremål som är ritat i en dator och går att vrida och ändra.',
        'bygginstruktion':'Text eller bilder som visar steg för steg hur man bygger.'
      },
      antal: 8,
      spar: { 1: D1, 2: D2, 3: D3 },
      skriv: {
        uppgift: 'En klass har en idé till en odlingslåda med ett lock som går att fälla upp. Klassen har bara en snabb skiss. En snickare ska bygga lådan. Förklara vad snickaren behöver få av klassen och varför varje sak behövs. Skriv 6–10 meningar.',
        checklista: ['Jag har skrivit 6–10 meningar.','Jag har skrivit om minst två sätt att dokumentera.','Jag har förklarat varför varje sätt behövs.','Jag har gett exempel på vad som ska mätas.'],
        exempel: 'Snickaren behöver veta hur lång lådan är. Skissen visar bara ungefär.',
        modell: {
          1: 'Snickaren behöver en ritning med mått. Skissen visar bara idén. På ritningen ska lådans längd, bredd och höjd stå i centimeter. Ritningen ska visa lådan framifrån och från sidan. Från sidan syns det hur locket lutar. Snickaren behöver också en materiallista. Då går det att köpa rätt trä och skruvar.',
          2: 'Skissen räcker inte, för den visar varken mått eller material. Klassen ska göra en ritning med linjal. Den ska visa lådan framifrån, från sidan och ovanifrån. Längd, bredd och höjd ska stå i centimeter. Klassen måste också skriva hur högt locket ska gå att öppna. Till ritningen hör en materiallista med trä, skruvar och gångjärn. Locket är den del som är mest krånglig att rita. Därför kan klassen rita det för sig, både öppet och stängt.',
          3: 'Skissen var bra när klassen valde idé, men en snickare behöver veta mer. Viktigast är en ritning med flera vyer, eftersom en enda bild inte visar hela formen. Vyn från sidan behövs, för där syns det hur locket lutar. Varje mått ska ha en enhet och en måttlinje. Locket ska kunna röra sig, och det är krångligt att visa på papper. Därför kan klassen göra en digital modell där locket går att öppna. En materiallista visar vilket trä som ska användas. När lådan är färdig kan klassen fotografera den. Fotot kan de spara tillsammans med ritningen. Till sist bör snickaren få ställa frågor innan träet sågas.'
        }
      }
    }
  }
});
})();
/* === SLUT: arbetsmetoder-for-utveckling-av-tekniska-losningar === */

/* === OMRÅDE: teknik-manniska-samhalle-och-miljo === */
/* Område: Teknik, människa, samhälle och miljö (teknik åk 6) */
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
/* Lästext och tabell. Lägg som sista argument. */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR(titel, enhet, max, steg, [[namn, värde], …]). Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

/* ---------- Figurer ---------- */
const SVG = (h, text, inne) => ({ figure:`<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(text)}" style="font-size:14px">${inne}</svg>` });
const TXT = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(t)}</text>`;
const PIL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, r = n => Math.round(n * 10) / 10, bx = x2 - u * 9, by = y2 - v * 9;
  return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(bx)}" y2="${r(by)}" stroke="currentColor" stroke-width="2"/><polygon points="${r(x2)},${r(y2)} ${r(bx - v * 5)},${r(by + u * 5)} ${r(bx + v * 5)},${r(by - u * 5)}" fill="currentColor"/>`; };
/* Rutor uppifrån och ner med pilar emellan */
const FLODE = rader => { const H = 32, G = 22; return SVG(rader.length * (H + G) - G + 8, `Rutor uppifrån och ner med pilar emellan: ${rader.map(x => x === '?' ? 'frågetecken' : x).join(', sedan ')}.`,
  rader.map((t, i) => { const y = 4 + i * (H + G); return `<rect x="20" y="${y}" width="260" height="${H}" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>` + TXT(150, y + 21, t) + (i < rader.length - 1 ? PIL(150, y + H + 1, 150, y + H + G - 1) : ''); }).join('')); };
/* Avfallstrappan: fem steg som går neråt åt höger. namn: true skriver ut stegens namn. */
const TRAPPA = namn => SVG(190, namn ? 'En trappa med fem steg uppifrån och ner. 1 förebygga, 2 återanvända, 3 materialåtervinna, 4 energiåtervinna, 5 deponera. Steg 1 är bäst för miljön.' : 'En trappa med fem steg, numrerade 1 till 5 uppifrån och ner. Steg 1 är bäst för miljön.',
  ['förebygga','återanvända','materialåtervinna','energiåtervinna','deponera'].map((t, i) => { const y = 24 + i * 32, b = 160 + i * 32; return `<rect x="4" y="${y}" width="${b}" height="32" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>` + TXT(14, y + 21, namn ? `${i + 1} ${t}` : `Steg ${i + 1}`, 'start'); }).join('') + TXT(4, 15, 'bäst för miljön', 'start'));
/* En modern deponi i genomskärning */
const DEPONI = () => SVG(190, 'En soptipp i genomskärning. Regn faller ovanifrån. A pekar på ett rör som går upp ur avfallet. B pekar på avfallet. C pekar på ett tätt lager under avfallet. Under lagret finns jord.',
  [50, 95, 185, 230].map(x => PIL(x, 6, x - 5, 30)).join('') + `<path d="M20 130 L70 62 L210 62 L260 130 Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><rect x="133" y="30" width="14" height="75" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="131" width="252" height="11" fill="currentColor"/>` + TXT(160, 45, 'A', 'start') + TXT(90, 105, 'B') + TXT(282, 142, 'C') + TXT(140, 172, 'jord'));

/* Ett verk som skickar varmt vatten i rör till tre hus */
const ROR = () => { const L = (d, w = 2) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
  return SVG(150, 'Till vänster ett verk med skorsten. Ett rör går under marken från verket till tre hus till höger. Pilar i röret visar att vattnet går från verket till husen.', L('M10 95 L10 50 L30 50 L30 15 L42 15 L42 50 L80 50 L80 95 Z') + [120, 180, 240].map(x => L(`M${x} 95 L${x} 65 L${x + 22} 45 L${x + 44} 65 L${x + 44} 95 Z`) + PIL(x + 22, 120, x + 22, 97)).join('') + L('M2 95 L298 95', 1.5) + L('M45 95 L45 120 L262 120', 3) + PIL(85, 120, 108, 120) + TXT(45, 80, 'verk') + TXT(155, 142, 'rör med varmt vatten')); };

/* ---------- Del 1: En prylens livscykel ---------- */
const P1 = [
  O('Ett par gummistövlar är gjorda av gummi från ett träd. Ordna stegen i stövlarnas liv.',
    ['Stövlarna formas i en fabrik.','Någon hoppar i vattenpölar med stövlarna.','Vit saft från gummiträd samlas in.','Stövlarna körs med lastbil till affären.'], 'CADB',
    ['Var finns materialet innan det blir en stövel?','Fråga vid varje rad: Finns stövlarna redan? Finns de i affären?'],
    'Den vita saften är råvaran (C). Den blir stövlar i fabriken (A). De körs till affären (D), och sedan används de (B).',
    'Kan stövlarna köras någonstans innan de är gjorda? Vad måste samlas in allra först?'),
  V('Skaftet på en tandborste är gjort av vanlig plast. Vad kommer den plasten oftast från?', 'Olja ur marken',
    [['Sand från en strand','Vad gör man av sand som smälts? Är det genomskinligt?'],['Fibrer från bomull','Bomull blir mjukt tyg. Är skaftet av tyg?']],
    ['Vilken råvara används både till plast och till bensin?','Råvaran är flytande och pumpas upp.'],
    'Det mesta av all plast görs av olja. Det tar miljontals år innan ny olja bildas i naturen.'),
  V('Ett paraply har fått en lös skruv. Minh drar åt skruven och fortsätter använda paraplyet. Vilket steg i avfallstrappan är det?', 'Förebygga',
    [['Återanvända','Då är det oftast någon ny som får använda saken. Har paraplyet blivit avfall eller bytt ägare?'],['Materialåtervinna','Då tar man isär saken och gör något nytt av materialet. Har Minh gjort det?']],
    ['Blev paraplyet avfall?','Läs stegen uppifrån. Vilket ord betyder att se till att något inte händer?'],
    'Paraplyet blir inte avfall alls. Att laga och använda länge är att förebygga, det bästa steget.', TRAPPA(true)),
  V('Tre saker är helt slut. Vilken av dem är elavfall?', 'En sko som blinkar',
    [['En stege av aluminium','Stegen är av metall. Men har den sladd eller batteri?'],['En hink av hård plast','Plast sorteras för sig. Behöver hinken ström för att fungera?']],
    ['Vad är det som gör en sak till elavfall?','Vilken av sakerna behöver ström för att göra det den gör?'],
    'Skon blinkar med ström från ett batteri. Saker med sladd eller batteri är elavfall. Det gäller också skor, kläder och leksaker.'),
  V('Bilden visar livscykeln för en vattenkokare. Vad ska stå vid frågetecknet?', 'En familj kokar tevatten',
    [['Plasten formas i en fabrik','Vilken ruta i bilden handlar redan om fabriken?'],['Metallen bryts i en gruva','Var i bilden finns råvaran?']],
    ['Vad händer mellan affären och insamlingen?','Titta på rutan före och rutan efter. Vad gör man med en vattenkokare?'],
    'Efter affären kommer användningen. Den kan vara i många år, och då går det åt el varje gång.',
    FLODE(['råvaror tas ur naturen','kokaren görs i en fabrik','kokaren körs till affären','?','kokaren lämnas till insamling'])),
  N('Ett par barnskridskor håller i 6 år. Ett barn växer ur dem efter 2 år. Hur många barn kan använda samma par, ett efter ett?', 3,
    [[8,'Du har lagt ihop 6 och 2. Hur många gånger får 2 år plats i 6 år?'],[4,'Så många år är kvar efter det första barnet. Hur många barn räcker de åren till?'],[12,'Räcker skridskorna längre än 6 år? Dela upp åren mellan barnen.']],
    ['Hur många år använder varje barn skridskorna?','Se hur många gånger 2 år får plats i 6 år.'],
    '6 / 2 = 3 barn. När skridskorna går vidare behövs färre nya par.'),
  V('En bokhylla säljs som platta brädor i ett paket. Köparen skruvar ihop den hemma. Vad är en fördel för miljön?', 'Fler hyllor får plats i varje lastbil',
    [['Hyllan behöver inget material från skogen','Vad är brädorna gjorda av?'],['Hyllan behöver aldrig transporteras','Hur kommer paketet till köparen?']],
    ['Hur stor plats tar en färdig hylla jämfört med ett platt paket?','Tänk på hur mycket luft det finns i en färdig hylla.'],
    'En färdig hylla är mest luft. Platta paket tar liten plats, så det behövs färre lastbilar för lika många hyllor.'),
  V('En ficklampa fungerar inte längre. Batterierna går att ta ut. Hur lämnas de?', 'I en insamling för batterier',
    [['I påsen för restavfall','Batterier innehåller ämnen som kan skada naturen. Vad händer med restavfallet?'],['Bland metallförpackningar','Är ett batteri en förpackning som något har legat i?']],
    ['Vad finns inuti ett batteri?','Lösa batterier har en egen insamling. Lampan sorteras för sig.'],
    'Lösa batterier lämnas i batteriinsamlingen. Där tas metaller till vara och farliga ämnen om hand. Lampan är elavfall och lämnas för sig.'),
  V('Tre saker händer med tomma glasburkar. Vilken är återvinning?', 'Burken smälts och blir ett nytt glas',
    [['Burken fylls med ny sylt','Är det samma burk som används, eller har materialet blivit något nytt?'],['Burken blir en vas på bordet','Burken har fått en ny uppgift. Men har glaset gjorts om?']],
    ['I vilket fall finns burken inte kvar som burk?','Återanvända är att använda saken igen. Återvinna är att använda materialet igen.'],
    'När glaset smälts tas materialet till vara. De andra två är återanvändning, för burken finns kvar.'),
];
const P2 = [
  N('Diagrammet visar hur ett tälts klimatpåverkan är fördelad. Hela livet är 100 delar. Hur många delar har redan skett när köparen får tältet?', 80,
    [[70,'Du har räknat med råvara och fabrik. Vad händer mer innan köparen får tältet?'],[90,'Vilket av stegen kommer efter att köparen har fått tältet?'],[20,'Så mycket sker efter köpet. Frågan gäller tiden före.']],
    ['Vilka steg sker innan tältet är hos köparen?','Läs av staplarna för de steg som kommer före användningen. Lägg ihop dem.'],
    'Råvara 40, fabrik 30 och transport 10 sker före köpet. 40 + 30 + 10 = 80 delar. Därför gör det stor nytta att använda tältet länge.',
    STAPLAR('Tältets klimatpåverkan', 'delar av 100', 40, 10, [['råvara',40],['fabrik',30],['transport',10],['användning',10],['avfall',10]])),
  V('Ett bibliotek har en skärm som visar öppettiderna. Den lyser dygnet runt. Nu ska den stängas av på natten. När i skärmens liv minskar påverkan på miljön?', 'När den används, för den drar mindre el',
    [['När den tillverkas, för den kräver mindre metall','Skärmen är redan gjord. Vad är det som ändras på natten?'],['När den transporteras, för den väger mindre än förut','Har skärmens vikt ändrats? Vad är det som ändras på natten?']],
    ['Vad är annorlunda med skärmen på natten nu?','Skärmen är redan gjord och på plats. Vad händer med den nu?'],
    'Skärmen är redan tillverkad och körd till biblioteket. Det som ändras är hur mycket el den drar medan den används.'),
  T('En lampa börjar som malm och olja. Den görs, körs, används och tas till sist om hand. Vad kallas hela den vägen med ett ord?', 'livscykel', ['livscykeln','en livscykel','livscykler'],
    [['återvinning','Det är bara slutet på vägen. Vad heter hela vägen?'],['varukedja','Den slutar när varan når köparen. Vilket ord tar med hela lampans liv?'],['tillverkning','Det är ett av stegen. Vad heter alla steg tillsammans?']],
    ['Vilket ord används också om en fjärils väg från ägg till vuxen?','Ordet är sammansatt av två ord. Det första handlar om att leva.'],
    'Hela vägen heter livscykel. Den börjar långt före affären och slutar när materialet tas om hand.', 'Ordet ska rymma alla stegen, från början till slut. Vilket ord i förklaringen passar?'),
  O('Så blir ett ritblock till. Ordna stegen.',
    ['Pappret skärs till ark och limmas ihop i ena kanten.','En gran fälls i skogen.','Massan pressas och torkas till papper.','Veden blir en blöt massa av fibrer.'], 'BDCA',
    ['Vad är råvaran?','Hur ser materialet ut precis innan det blir ett papper?'],
    'Granen fälls (B). Veden blir massa (D). Massan pressas och torkas till papper (C). Till sist blir pappret ett block (A).',
    'Kan man skära till ark innan det finns papper? Vad görs pappret av?'),
  V('En eltandborste med fast batteri har slutat fungera. Någon slänger den i restavfallet, som eldas. Vad är problemet?', 'Metaller går förlorade och farliga ämnen kan spridas',
    [['Tandborsten tar för stor plats i ugnen','Hur stor är en tandborste? Vad finns inuti den?'],['Plasten i skaftet går inte att elda upp','Plast kan brinna. Vad finns det mer i en eltandborste?']],
    ['Vad finns inuti eltandborsten?','Tänk både på det som är värdefullt och på det som är farligt.'],
    'I motorn och batteriet finns metaller som kan användas igen. Där finns också ämnen som kan skada natur och hälsa. Därför ska den lämnas som elavfall.'),
  V('Två paraplyer är gjorda av lika mycket material. Diagrammet visar hur länge de håller. Vilken slutsats stämmer?', 'Fyra A kräver mer material än ett B',
    [['A är bättre, för det blir fler nya paraplyer','Vad behövs till varje nytt paraply?'],['Det är ingen skillnad, för de väger lika','Hur många av varje behövs under 8 år?']],
    ['Hur många A behövs under de 8 år som ett B håller?','Jämför material för hela tiden, inte för ett enda paraply.'],
    'På 8 år behövs fyra A men bara ett B. Då går det åt fyra gånger så mycket material.',
    STAPLAR('Så länge håller de', 'år', 8, 2, [['paraply A',2],['paraply B',8]])),
  V('En förening lånar ut skidor och pulkor gratis. Många lånar i stället för att köpa. Var minskar påverkan på miljön mest?', 'I tillverkningen, för färre nya behövs',
    [['I användningen, för ingen åker längre','Åker människor mindre när de får låna?'],['I avfallet, för lånade skidor slits aldrig','Slits skidor som många använder?']],
    ['Vad behöver inte göras när många delar på samma skidor?','Gå igenom stegen ett i taget. Var blir det färre av något?'],
    'När många delar på samma skidor behöver färre par tillverkas. Då går det också åt mindre råvaror och färre transporter.'),
  V('Andrej har ritat en trummas väg från råvara till insamling. Två rutor har bytt plats. Vilka?', 'Fabriken och affären',
    [['Affären och användningen','Kan man spela på trumman innan man har köpt den?'],['Råvaran och fabriken','Kan fabriken göra en trumma utan trä och plast?']],
    ['Vad måste vara klart innan trumman kan säljas?','Läs rutorna uppifrån. Stanna där något händer med en trumma som inte finns än.'],
    'Trumman kan inte säljas innan den är gjord. Rätt ordning är råvara, fabrik, affär, användning och insamling.',
    FLODE(['trä och plast tas fram','trumman säljs i en affär','trumman byggs i en fabrik','någon spelar på trumman','materialet lämnas till insamling'])),
  V('Trasiga plastleksaker utan batteri går inte att laga eller återvinna. De bränns i ett verk som gör el och värme. Vilket steg i avfallstrappan är det?', 'Steg 4',
    [['Steg 3','Där blir materialet till nya saker. Finns plasten kvar efter elden?'],['Steg 5','Där läggs avfallet på en plats för gott. Får man el och värme av det?']],
    ['Vad får man ut av plasten när den bränns?','Räkna upp stegen: förebygga, återanvända och så vidare. Vilket handlar om energi?'],
    'Steg 4 är energiåtervinning. Energin tas till vara, men materialet är borta. Därför ligger steget under materialåtervinning.', TRAPPA(false)),
];
const P3 = [
  V('Tabellen visar var i livscykeln två saker påverkar klimatet. Vilket råd passar siffrorna bäst?', 'Använd jackan länge och välj en maskin som drar lite el',
    [['Använd jackan sällan och tvätta med fulla maskiner','Var sker det mesta av jackans påverkan: när den görs eller när den används?'],['Byt jackan ofta och behåll maskinen hur länge som helst','Vad händer i steget ”görs” varje gång jackan byts?']],
    ['Vilket steg har den högsta siffran för varje sak?','Ett bra råd minskar det steg som är störst. Det kan vara olika för de två.'],
    'Jackans påverkan kommer mest när den görs. Därför lönar det sig att ha den länge. Tvättmaskinens kommer mest av elen vid användning.',
    TABELL('Delar av 100 (skrivet för övningen)', ['Steg','Jacka','Tvättmaskin'], [['Görs','80','20'],['Används','10','75'],['Annat','10','5']])),
  N('En affär har gamla lampor som kräver 90 delar energi varje år. Nya lampor kräver 40 delar per år, men det kostar 200 delar energi att tillverka dem. Efter hur många år har bytet sparat lika mycket energi som tillverkningen kostade?', 4,
    [[5,'Du har delat 200 med 40. Hur mycket sparas varje år jämfört med de gamla lamporna?'],[2,'Du har kanske räknat med 90 per år. De nya lamporna drar också energi. Hur stor är skillnaden?'],[50,'Så mycket energi sparas på ett år. Hur många år behövs för 200?']],
    ['Hur många delar sparar affären varje år?','Räkna ut skillnaden mellan de gamla och de nya lamporna. Se hur många gånger den får plats i 200.'],
    '90 − 40 = 50 delar sparas varje år. 200 / 50 = 4 år. Efter det är bytet en vinst.'),
  V('Idris säger: ”Min väska är av återvunnen plast, så den påverkar inte miljön alls.” Vad har Idris glömt?', 'Att det går åt energi att samla in och smälta plasten',
    [['Att återvunnen plast görs av ny olja från marken','Behövs det ny olja när gammal plast används igen?'],['Att återvunnen plast inte räknas som plast längre','Blir plasten ett annat material när den smälts? Vad krävs för att smälta den?']],
    ['Vad måste göras med gammal plast innan den blir en väska?','Följ plasten steg för steg, från insamlingen till affären.'],
    'Återvunnet material sparar råvaror och ofta mycket energi. Men plasten måste samlas in, tvättas, smältas och köras. Påverkan blir mindre, inte noll.'),
  V('Ett företag gör sina trädgårdsspadar av tunnare plast. Då går det åt mindre olja till varje spade. Vilken fråga avgör om det är bra för miljön?', 'Hur länge håller de nya spadarna?',
    [['Hur många färger finns spadarna i?','Påverkar färgen hur många spadar som behöver göras?'],['Hur mycket vägde de gamla spadarna?','Vi vet redan att det går åt mindre olja. Vad kan hända med en tunn spade?']],
    ['Vad är risken med tunnare plast?','Jämför hur mycket plast som går åt under tio år, inte bara till en spade.'],
    'Om en tunn spade går sönder dubbelt så ofta behövs fler spadar. Då kan vinsten försvinna. Därför måste man veta hur länge den håller.'),
  O('Ett hus har fyra våningar med tre lägenheter på varje. Ordna förslagen från det som kräver minst antal borrmaskiner till det som kräver flest.',
    ['Varje lägenhet har en egen.','Två grannar delar på en.','Hela huset delar på en.','Varje våning delar på en.'], 'CDBA',
    ['Hur många lägenheter finns i huset?','Räkna ut antalet maskiner för varje förslag. Skriv talen bredvid bokstäverna.'],
    'Huset har 4 · 3 = 12 lägenheter. C kräver 1 maskin, D kräver 4, B kräver 6 och A kräver 12.',
    'Har du räknat ut hur många maskiner varje förslag kräver? Hur många lägenheter delar på en?'),
  V('Läs om lampan. I vilket steg hade problemet varit enklast att förhindra?', 'När lampan ritades',
    [['När lampan kördes till affären','Vad berodde felet på? Hände något med lampan på vägen?'],['När lampan lämnades till insamling','Då var den redan ett problem. När bestämdes det att lampan inte skulle gå att öppna?']],
    ['Varför gick lampan inte att laga?','Leta efter beslutet som ledde till problemet. När i livscykeln togs det?'],
    'Den som ritade lampan valde att limma ihop den. Valen som görs på ritbordet påverkar hela livscykeln, långt efter att prylen är såld.',
    TEXT('Lampan i läshörnan', 'Biblioteket i Ekby köpte tjugo läslampor. De var snygga och drog lite el. Efter två år slutade en av dem att lysa. Vaktmästaren Rosa trodde att det var en enkel sak. Det var bara den lilla ljuskällan inuti som var trasig, och en ny kostar bara 30 kronor.', 'Men lampan gick inte att öppna. Skärmen var ihoplimmad med foten, och det fanns inte en enda skruv. Rosa skrev till företaget och frågade efter reservdelar. Svaret var att hela lampan måste bytas.', 'Lampan lämnades som elavfall. Där tas metallen till vara, men limmet gjorde det besvärligt att skilja den från plasten. Biblioteket fick köpa en ny lampa.', 'Nu har företaget gjort om modellen. Den nya lampan har fyra skruvar och en ljuskälla som går att byta. Den ser nästan likadan ut som den gamla. Biblioteket har köpt fem.')),
  V('Ett företag limmar ihop ett armbandsur så att det blir helt tätt. Vilken är den bästa beskrivningen av valet?', 'Uret tål vatten bättre men är knepigare att laga',
    [['Uret tål vatten sämre men går att öppna snabbt','Släpper något som är helt tätt in vatten?'],['Uret håller för alltid och behöver aldrig lagas','Kan batteriet ta slut inne i ett tätt ur?']],
    ['Vad är bra med ett tätt ur, och vad blir ett problem när batteriet tar slut?','Ett teknikval har ofta en fördel och en nackdel. Leta efter båda.'],
    'Limmet stänger ute vatten, och det är bra för den som bär uret. Men det blir knepigt att byta batteri. Företaget måste väga det ena mot det andra.'),
  N('En skola har 240 miniräknare. Var fjärde är trasig. En reparatör kan laga 45 av de trasiga. Hur många nya måste skolan köpa för att ha lika många som förut?', 15,
    [[60,'Så många är trasiga. Hur många av dem går att laga?'],[195,'Du har dragit bort 45 från alla miniräknare. Hur många är trasiga från början?'],[45,'Så många går att laga. Hur många trasiga är kvar?']],
    ['Hur många miniräknare är trasiga?','Räkna ut en fjärdedel av 240. Dra sedan bort dem som går att laga.'],
    '240 / 4 = 60 trasiga. 60 − 45 = 15 måste köpas. Utan reparation hade det behövts 60 nya.'),
  V('När en butik säljer ett elektriskt element ska den ta emot kundens gamla element. Varför är det en klok regel?', 'Det gamla kommer till rätt plats utan en resa till',
    [['Butiken kan sälja det gamla elementet som nytt','Får man säga att något använt är nytt? Vad är elementet för sorts avfall?'],['Kunden behöver då inte köpa något nytt','Kunden köper ju ett element. Vad händer med det gamla?']],
    ['Vad behöver kunden göra av med när det nya elementet är köpt?','Tänk på vad som kan hända om det är krångligt att lämna något rätt.'],
    'Det som är enkelt blir oftare gjort. Kunden är redan i butiken. Då blir elementet inte stående i ett förråd eller slängt i restavfallet.'),
];

/* ---------- Del 2: Soporna förr och nu ---------- */
const S1 = [
  V('På 1700-talet kastade många i städerna sitt avfall på gatan eller gården. Det fanns ingen ordnad hämtning. Vad blev ett problem?', 'Sjukdomar kunde spridas',
    [['Plasten låg kvar i hundra år','Fanns det plastförpackningar på 1700-talet?'],['Sopbilarna kom inte fram','När uppfanns bilen? Vad drog vagnarna på 1700-talet?']],
    ['Vad händer med matrester och bajs från djur som ligger länge på en gata?','Tänk på hur vatten från gatan kunde rinna ner i en brunn.'],
    'Smutsen drog till sig råttor och flugor och kunde rinna ner i brunnar. På 1800-talet förstod fler att avfall hör ihop med hälsa.'),
  T('Matavfall kan brytas ner i en tank utan luft. Då bildas en gas som bussar kan köra på. Vad heter gasen?', 'biogas', ['bio gas','bio-gas','biogasen','metan','metangas','fordonsgas','rötgas'],
    [['syre','Syre behövs för att något ska brinna. Vad heter gasen som bildas av matavfallet?'],['bensin','Bensin är flytande och görs av olja. Vad heter gasen från matavfallet?'],['naturgas','Den finns djupt nere i marken. Vad heter gasen som görs av matavfall?']],
    ['Vad är speciellt med matavfall jämfört med olja: har det levt nyligen?','Ordets första del finns också i ”biologi” och betyder liv.'],
    'Gasen heter biogas och består mest av metan. Resterna i tanken blir gödsel.', 'Gasen görs av något som har levt. Vilket ord i förklaringen passar?'),
  V('Bilden visar vad som händer med restavfall i många städer. Vad ska stå vid frågetecknet?', 'avfallet eldas i ett verk',
    [['avfallet läggs på en soptipp','Hur skulle en soptipp kunna göra ett hus varmt?'],['avfallet tvättas och säljs igen','Titta på rutan efter. Vad behövs för att göra värme?']],
    ['Vad kan göra vatten i ett rör varmt?','Rutan efter handlar om värme. Vad måste hända med avfallet först?'],
    'I ett kraftvärmeverk eldas avfallet. Hettan ger el och varmt vatten, som värmer hus genom rör.',
    FLODE(['restavfall läggs i ett kärl','en sopbil hämtar avfallet','?','hus får värme och el'])),
  V('Regn faller på en gammal soptipp som inte har något skydd under sig. Vad händer med regnvattnet?', 'Det tar med sig gifter ner i marken',
    [['Det blir renat av soporna','Vad kan finnas i gamla sopor, till exempel färg och batterier?'],['Det stannar kvar i soporna för alltid','Vart rinner vatten när det blir för mycket av det?']],
    ['Vad rinner vattnet förbi på vägen ner?','Tänk på vatten som rinner genom kaffepulver. Vad händer med vattnet?'],
    'Vattnet löser ämnen ur soporna. Sedan kan det rinna ut i mark och sjöar. Sådant vatten kallas lakvatten.'),
  N('Diagrammet visar en veckas avfall från ett hus. Matavfall och förpackningar sorteras ut. Hur många kilo blir kvar som restavfall? (Skrivet för övningen.)', 2,
    [[10,'Så mycket sorteras ut. Hur mycket är kvar?'],[8,'Du har dragit bort matavfallet. Vad mer sorteras ut?'],[6,'Du har dragit bort förpackningarna. Vad mer sorteras ut?']],
    ['Hur många kilo sorteras ut sammanlagt?','Lägg ihop matavfallet och förpackningarna. Jämför med hela mängden.'],
    '4 + 6 = 10 kilo sorteras ut. 12 − 10 = 2 kilo blir restavfall.',
    STAPLAR('Avfall på en vecka', 'kilo', 12, 2, [['allt avfall',12],['matavfall',4],['förpackning',6]])),
  V('Ett tomt mjölkpaket av papp ska sorteras. I vilken insamling hör det hemma?', 'Pappersförpackningar',
    [['Tidningar','Är mjölkpaketet gjort för att läsas eller för att hålla något?'],['Matavfall','Det har varit mat i paketet. Men vad är själva paketet gjort av?']],
    ['Vad har mjölkpaketet använts till?','Skilj på papper man läser och papper som något har legat i.'],
    'En förpackning är det som en vara har legat i. Mjölkpaketet är en förpackning av papp. Tidningar samlas in för sig.'),
  O('Så har sophämtningen ändrats i en svensk stad. Ordna från äldst till nyast.',
    ['Bilar hämtar allt avfall blandat och kör det till tippen.','Invånarna kastar avfallet på gatan.','Bilar med flera fack hämtar sorterat avfall.','Häst och vagn hämtar avfallet på gårdarna.'], 'BDAC',
    ['Vad fanns före bilarna?','Två rader handlar om bilar. Vilken av dem liknar mest det som finns i dag?'],
    'Först låg avfallet på gatan (B). Sedan kom häst och vagn (D). Bilar tog över på 1900-talet (A). I dag hämtas mycket sorterat (C).',
    'Vilket kom först: hästen eller bilen? När började man sortera?'),
  V('En burk med gammal målarfärg är halvfull. Var ska den lämnas?', 'Där man samlar in farligt avfall',
    [['I avloppet, om man spolar med vatten','Vart tar färgen vägen efter avloppet? Kan ett reningsverk ta bort allt?'],['I restavfallet, om locket är på','Vad kan hända med färgen när påsen pressas ihop?']],
    ['Vad kan färgen göra med djur och vatten om den kommer ut i naturen?','Vissa ämnen måste hållas åtskilda från allt annat avfall.'],
    'Färgrester kan vara farligt avfall. De lämnas till exempel på återvinningscentralen, så att de tas om hand säkert.'),
  V('Förr brände många sitt skräp i en tunna på gården. I dag eldas avfall i stora verk. Vad är bättre med verken?', 'Röken renas innan den släpps ut',
    [['Elden brinner utan rök','Kan en stor eld med sopor vara helt utan rök? Vad gör man med röken?'],['Ingen aska blir kvar efteråt','Finns det något som inte brinner upp, till exempel metall?']],
    ['Vad kommer ut i luften när plast och färgat papper brinner?','Ett verk har filter. Vad stoppar de?'],
    'Rök från brinnande skräp innehåller farliga ämnen. Verken har filter och hög värme. Därför släpps mycket mindre ut.'),
];
const S2 = [
  V('Tabellen visar tre regler om avfall i Sverige. Vilken regel handlar om vem som ska göra arbetet, inte om vart avfallet får ta vägen?', 'Regeln från 2024',
    [['Regeln från 2002','Vad förbjuds i den raden? Är det en plats eller en person?'],['Regeln från 2005','Nämns det någon som ska göra ett arbete i den raden?']],
    ['Vilken rad talar om vem som har ansvaret?','Leta efter en rad där någon får en uppgift.'],
    'Regeln från 2024 ger kommunerna ansvar för att samla in hushållens förpackningar. De andra två stoppar avfall från att läggas på deponi.',
    TABELL('Tre regler', ['År','Vad som gäller'], [['2002','Brännbart avfall får inte läggas på deponi.'],['2005','Organiskt avfall, till exempel mat och papper, får inte läggas på deponi.'],['2024','Kommunerna samlar in förpackningar från hushåll.']])),
  N('En kommun tar hand om 900 ton avfall. En tredjedel eldas. 400 ton blir nytt material. Resten blir biogas och gödsel. Hur många ton är resten?', 200,
    [[300,'Så mycket eldas. Vad är kvar när både det och det nya materialet är borta?'],[500,'Du har dragit bort det som blir nytt material. Vad mer ska bort?'],[600,'Du har dragit bort det som eldas. Vad mer ska bort?']],
    ['Hur många ton eldas?','Räkna ut en tredjedel av 900 först. Dra sedan bort båda delarna.'],
    '900 / 3 = 300 ton eldas. 900 − 300 − 400 = 200 ton.'),
  V('När restavfall eldas får staden el och värme. Vad är en nackdel som finns kvar även i ett modernt verk?', 'Plast som bränns ger koldioxid',
    [['Avfallet tar mer plats efteråt','Vad är störst: en säck skräp eller askan efter den?'],['Värmen går inte att använda','Vad används det varma vattnet till?']],
    ['Vad är den mesta plasten gjord av?','Tänk på klimatet. Vad bildas när något som kommer från olja brinner?'],
    'Den mesta plasten kommer från olja. När den brinner ökar koldioxiden i luften. Därför är det bättre att sortera ut plasten först.'),
  T('Bilden visar ett sätt att värma hus. Verket till vänster värmer vatten, som går i rör till många hus. Vad kallas det?', 'fjärrvärme', ['fjärrvärmen','fjärr värme','fjärrvärmenät','fjärrvärmesystem','fjärrvärmenätet'],
    [['element','Elementen sitter i rummen. Vad heter hela sättet att värma hus på avstånd?'],['varmvatten','Det är det som rinner i rören. Vad kallas uppvärmningen när den kommer långt ifrån?']],
    ['Var görs värmen, och var används den?','Första delen av ordet finns i ”fjärrkontroll” och betyder på avstånd.'],
    'Det heter fjärrvärme, för värmen görs på en plats och används på en annan. Många hus delar på ett verk.', 'Värmen kommer långt ifrån. Vilket sammansatt ord beskriver det?',
    ROR()),
  V('Flaskor och burkar av glas sorteras i två kärl: ofärgat och färgat. Varför räcker det inte med ett?', 'Färgat glas gör det nya glaset färgat',
    [['Färgat glas går inte att smälta','Varför skulle man samla in det om det inte gick att smälta?'],['Ofärgat glas är farligt avfall','Vad har legat i ofärgade glasburkar? Är det något farligt?']],
    ['Vad händer om man smälter en grön flaska tillsammans med en genomskinlig burk?','Jämför med att blanda färger när du målar.'],
    'En enda grön flaska kan färga mycket glas. Hålls de isär kan det ofärgade glaset bli nya genomskinliga burkar.'),
  O('Matavfall blir till nytta i flera steg. Ordna dem.',
    ['Avfallet bryts ner av små organismer i en sluten tank.','Resterna från tanken sprids som gödsel på åkrar.','Matresterna läggs i en egen påse.','Avfallet mals till en gröt på anläggningen.'], 'CDAB',
    ['Var börjar matresterna sin väg?','Vad måste hända med stora bitar innan små organismer kan arbeta snabbt?'],
    'Påsen hämtas (C). Avfallet mals (D) och bryts ner i tanken, där det bildas gas (A). Det som blir kvar är gödsel (B).',
    'Vad kan spridas på åkern innan avfallet har varit i tanken? Vilken rad kommer sist?'),
  V('Bilden visar en modern soptipp i genomskärning. Vad är C till för?', 'Hindra smutsigt vatten från att rinna ner',
    [['Leda bort gasen som bildas i avfallet','Gas stiger. Vilken del av bilden går uppåt ur avfallet?'],['Värma avfallet så att det ruttnar snabbt','Vill man att avfallet ska ruttna? Vad kommer ovanifrån i bilden?']],
    ['Vad finns ovanför C, och vad finns under?','Följ regnet genom avfallet. Vart skulle det ta vägen om C inte fanns?'],
    'C är ett tätt lager. Vattnet som har runnit genom avfallet stannar ovanför och kan samlas upp och renas. Röret vid A leder bort gas.', DEPONI()),
  V('Bilden visar matavfallets väg i en kommun. Många lägger av misstag plastpåsar i kärlet. Vad kan hända?', 'Små plastbitar kan hamna på åkrarna',
    [['Plasten blir också till gödsel','Kan växter använda plast? Ruttnar plast som mat?'],['Matresterna kan inte ruttna längre','Slutar mat att brytas ner för att det ligger plast bredvid?']],
    ['Var hamnar gödseln till sist?','Plast bryts inte ner som mat. Följ plastbiten genom systemet.'],
    'Maskiner tar bort en del av plasten, men inte allt. Resten kan följa med gödseln ut. Därför spelar sorteringen roll för hela systemet.',
    FLODE(['kärl för matavfall','avfallet mals och sållas','tank där avfallet bryts ner','gödsel till åkrarna'])),
  V('Enligt reglerna ska alla kommuner från 2027 hämta förpackningar nära människors hem. Förr fick många åka till en insamlingsplats. Vad är tanken?', 'Att fler ska sortera när det är nära',
    [['Att det ska bli färre förpackningar i affären','Ändras förpackningarna av var kärlet står?'],['Att alla ska slippa betala för sophämtning','Kostar det mer eller mindre när bilar ska hämta på fler platser?']],
    ['Vad gör människor oftare: det som är nära eller det som är långt bort?','Tänk på vad som blir annorlunda för den som har ett tomt paket i handen.'],
    'Är kärlet nära blir det enklare att sortera. Då kan mer material bli nya förpackningar. Alla kommuner hinner kanske inte bli klara i tid.'),
];
const S3 = [
  V('Tabellen visar vad som hände med avfallet i en stad. Vilken slutsats stämmer?', 'Efter 2000 ökade återvinningen mer än eldningen',
    [['Staden slängde mindre 2020 än 1980','Tabellen visar delar av 100. Säger den hur många ton det var?'],['Nästan allt avfall återvanns 2020','Hur stor del återvanns 2020? Vad hände med resten?']],
    ['Hur mycket ändrades varje kolumn mellan 2000 och 2020?','Räkna ut skillnaden för eldat och för återvunnet. Jämför dem.'],
    'Från 2000 till 2020 gick eldat från 45 till 50, alltså 5 delar. Återvunnet gick från 30 till 49, alltså 19 delar.',
    TABELL('Delar av 100 (skrivet för övningen)', ['År','Tipp','Eldat','Återvunnet'], [['1980','70','20','10'],['2000','25','45','30'],['2020','1','50','49']])),
  N('En kommun har 2 000 ton avfall. 25 procent är matavfall. Av matavfallet sorteras 40 procent ut och blir biogas. Hur många ton matavfall blir biogas?', 200,
    [[500,'Så mycket är matavfall. Hur stor del av det sorteras ut?'],[800,'Du har räknat 40 procent av allt avfall. Vad gäller de 40 procenten?'],[1300,'Du har lagt ihop 25 och 40 procent. Men 40 procent gäller bara matavfallet.']],
    ['Hur många ton matavfall finns det?','Räkna ut 25 procent av 2 000 först. Ta sedan 40 procent av det talet.'],
    '25 procent av 2 000 är 500 ton. 40 procent av 500 är 200 ton. Resten av matavfallet eldas med restavfallet.'),
  V('En stad funderar på att bygga ett nytt verk som eldar avfall. Alla är överens om att det ger värme. Vilket argument är ändå ett skäl att tveka?', 'Verket behöver mycket avfall i många år framåt',
    [['Verket tar emot avfall som annars skulle läggas på tippen','Är det ett skäl för eller emot verket?'],['Verket gör att staden behöver köpa mindre bränsle utifrån','Är det bra eller dåligt för staden att slippa köpa bränsle?']],
    ['Vad händer med ett dyrt verk om människor börjar slänga mindre?','Skilj på argument som talar för och argument som talar emot.'],
    'Ett verk är dyrt och används i flera tiotals år. Om staden lyckas minska avfallet kan verket stå halvtomt. Andra tycker att nyttan väger mer, så staden måste jämföra.'),
  V('Tre av meningarna beskriver en förändring. En beskriver en orsak till förändringarna. Vilken?', 'Platsen på tipparna höll på att ta slut.',
    [['Förpackningar började samlas in för sig.','Är det något man började göra, eller är det skälet till att man gjorde det?'],['Verk för att elda avfall byggdes.','Det byggdes något. Vad kan ha varit skälet?'],['Mindre avfall lades på tipparna.','Det blev annorlunda. Vad kan ha gjort att det behövdes?']],
    ['Vilken mening kan svara på frågan ”Varför?”','Pröva att sätta ”eftersom” framför varje mening. Vilken förklarar de andra tre?'],
    'När platsen tar slut måste man göra något annat med avfallet. Därför började man elda, sortera och lägga mindre på tippen.'),
  V('Läs den gamla renhållarens berättelse. Vad kan man inte få veta säkert av den?', 'Hur det såg ut i andra svenska städer',
    [['Hur avfallet kom från gården till tippen','Läs om vagnen och hästen. Beskriver berättaren vägen?'],['Vad som var tungt i arbetet','Leta efter tunnorna och trapporna. Står det något där?']],
    ['Vilken plats och vilken tid handlar berättelsen om?','Pröva varje förslag. Finns det en mening i texten som ger svaret?'],
    'Berättelsen kommer från en person i en stad. Den är värdefull, men för att veta hur det var i andra städer behövs fler källor.',
    TEXT('En renhållare minns (skrivet för övningen)', 'Jag började i renhållningen 1912, när jag var arton år. Vi gick upp klockan fyra. Hästen hette Stjärna och kunde vägen bättre än jag. Hon stannade av sig själv vid varje port.', 'På gårdarna stod tunnor av trä. I dem låg allt möjligt: aska från spisarna, fiskrens och trasiga krukor. Någon plast fanns inte. Tunnorna var så tunga att vi måste vara två. Värst var husen där tunnan stod i källaren, för då skulle den bäras uppför en smal trappa.', 'När vagnen var full körde vi till tippen utanför staden. Där gick människor och letade efter ben, lump och metall som de kunde sälja. Lump är gamla tygbitar, och av dem gjordes papper. Så en del togs faktiskt till vara, även på den tiden.', 'År 1931 kom den första bilen. Den hann med tre gånger så många gårdar. Stjärna fick sluta, och jag lärde mig köra.')),
  O('En ny regel kan ändra ett helt system. Ordna det som händer i en stad.',
    ['Staden bygger ett verk som eldar avfall.','Staden letar efter ett annat sätt att ta hand om sitt brännbara avfall.','Hus i staden får värme genom rör från verket.','En lag förbjuder brännbart avfall på tippen.'], 'DBAC',
    ['Vad är det som tvingar staden att tänka om?','Vad måste finnas innan husen kan få värme från verket?'],
    'Lagen kommer först (D). Staden måste hitta en ny lösning (B). Den bygger ett verk (A), och husen får värme (C).',
    'Vilken rad är orsaken till de andra? Vilken rad kräver att verket redan är byggt?'),
  V('I ett bostadsområde kan soporna sugas genom rör under marken till en samlingsplats. Rören är dyra, men sopbilarna behöver inte köra mellan husen. När passar systemet bäst?', 'När ett helt nytt område ska byggas',
    [['När några få hus ligger långt från varandra','Hur långa och dyra skulle rören bli för varje hus?'],['När husen i området snart ska rivas','Hur länge skulle rören användas? Är det värt kostnaden?']],
    ['När är det enklast att gräva ner rör?','Väg kostnaden för rören mot hur många som får nytta av dem.'],
    'I ett nytt område är marken redan uppgrävd, och många bor tätt. Då delar många på kostnaden. Dessutom blir det mindre trafik mellan husen.'),
  V('En kommun med långt mellan husen börjar hämta sorterade förpackningar vid varje hus. Vilken beskrivning visar både en vinst och en kostnad för miljön?', 'Mer blir nytt material, men sopbilarna kör längre',
    [['Mer blir nytt material, och färre bilar behövs','Hur långt måste bilarna köra när det är långt mellan husen?'],['Det blir dyrare, och bilarna måste köra längre','Det är två nackdelar. Vad är vinsten för miljön?']],
    ['Vad blir bättre, och vad blir sämre?','Svaret ska ha en sak av varje sort, och båda ska gälla miljön.'],
    'Fler förpackningar blir nytt material när det är nära att sortera. Samtidigt drar långa körningar bränsle. Därför kan bilar med flera fack hjälpa.'),
  V('Sverige lägger bara en mycket liten del av hushållens avfall på deponi. Varför behövs deponier ändå?', 'En del avfall är för farligt att använda igen',
    [['De är det billigaste sättet att ta hand om mat','Får matavfall läggas på deponi i Sverige?'],['Allt som återvinns måste först ligga där en tid','Vad händer med en glasburk från kärlet till smältugnen?']],
    ['Vilket avfall vill man inte ha tillbaka i nya saker?','Tänk på giftiga ämnen, till exempel asbest i gamla hus. Var är de säkrast?'],
    'Vissa ämnen ska bort från kretsloppet. Då är en säker deponi bättre än återvinning. Den kontrolleras noga i många år.'),
];

omrade({
  arskurs: 6, amne: 'teknik', omrade: 'teknik-manniska-samhalle-och-miljo', namn: 'Teknik, människa, samhälle och miljö',
  vadKanDu: [
    { del:'teknik-ak6-prylens-livscykel', spar:1, uppgift: P1[4] },
    { del:'teknik-ak6-soporna-forr-och-nu', spar:1, uppgift: S1[2] },
    { del:'teknik-ak6-prylens-livscykel', spar:1, uppgift: P1[8] },
    { del:'teknik-ak6-soporna-forr-och-nu', spar:2, uppgift: S2[2] },
    { del:'teknik-ak6-prylens-livscykel', spar:2, uppgift: P2[0] },
    { del:'teknik-ak6-soporna-forr-och-nu', spar:2, uppgift: S2[6] },
    { del:'teknik-ak6-prylens-livscykel', spar:3, uppgift: P3[0] },
    { del:'teknik-ak6-soporna-forr-och-nu', spar:3, uppgift: S3[0] },
  ],
  delar: {
    'teknik-ak6-prylens-livscykel': {
      titel: 'En prylens livscykel',
      forklaring: [
        'Varje pryl har en [[livscykel]]. Den börjar med en [[råvara]] från naturen. Sedan kommer [[tillverkning]] i en fabrik, transport och användning. Till sist tas prylen om hand.',
        'Alla steg påverkar miljön. Steget som påverkar mest är olika för olika prylar. Därför finns det inget råd som är bäst för alla prylar.',
        '[[Avfallstrappan|avfallstrappan]] visar vad som är bäst för miljön. Högst upp är att [[förebygga]]: använda länge och laga. Sedan kommer [[återanvända]], [[materialåtervinna]], [[energiåtervinna]] och sist [[deponera]].',
        'Saker med sladd eller batteri är [[elavfall]] när de är slut.'
      ],
      exempel: { titel: 'Exempel: en stekpanna av järn', steg: ['Råvara: järnmalm bryts i en gruva.','Tillverkning: järnet smälts och hälls i en form.','Transport: pannan körs till en affär.','Användning: pannan kan användas i många tiotals år.','Slutet: pannan lämnas som metallskrot. Järnet smälts och blir något nytt.'] },
      ord: {
        'livscykel':'En prylens hela väg, från råvaran till att den tas om hand.',
        'råvara':'Något från naturen som man gör saker av, till exempel malm, olja eller trä.',
        'tillverkning':'När en sak görs, ofta i en fabrik.',
        'avfallstrappan':'Fem steg som visar vad som är bäst för miljön att göra med saker och avfall.',
        'förebygga':'Se till att något inte händer. Här: att saker inte blir avfall.',
        'återanvända':'Använda samma sak igen, till exempel köpa eller ge bort begagnat.',
        'materialåtervinna':'Ta till vara materialet och göra något nytt av det.',
        'energiåtervinna':'Elda avfall och använda värmen.',
        'deponera':'Lägga avfall för gott på en särskild plats.',
        'elavfall':'Avfall som har sladd eller batteri.'
      },
      antal: 8,
      spar: { 1: P1, 2: P2, 3: P3 },
      skriv: {
        uppgift: 'En skola har 30 ryggsäckar till utflykter. Dragkedjorna har gått sönder. Förslag 1 är att en skräddare byter dragkedjorna. Förslag 2 är att köpa nya ryggsäckar med starkare dragkedjor. Jämför förslagen med hjälp av livscykeln och välj. Skriv 6–10 meningar.',
        checklista: ['Jag har skrivit 6–10 meningar.','Jag har skrivit om minst två steg i livscykeln.','Jag har valt ett förslag och förklarat varför.','Jag har skrivit en nackdel med mitt val.'],
        exempel: 'Tyget i ryggsäckarna är helt. Det är bara dragkedjan som …',
        modell: {
          1: 'Jag väljer förslag 1. Då behöver bara dragkedjorna tillverkas. Tyget i väskorna är helt och kan användas länge till. Nya väskor kräver råvaror, en fabrik och en lång transport. Dessutom blir de gamla väskorna avfall. En nackdel är att det tar tid att sy i dragkedjorna.',
          2: 'Jag tycker att skolan ska välja förslag 1. Ryggsäckarnas tyg är helt, så det mesta av väskan fungerar. Om skräddaren byter dragkedjorna behöver bara en liten del tillverkas. Köper skolan nya väskor börjar hela livscykeln om. Då behövs råvaror till tyget, energi i fabriken och bränsle till lastbilen. De gamla väskorna blir också avfall. En nackdel med att laga är att klasserna saknar väskor medan skräddaren arbetar. Skolan kan lämna in tio väskor i taget.',
          3: 'Förslag 1 sparar mest i början av livscykeln. Tyg, remmar och spännen finns redan, och bara dragkedjorna måste tillverkas. Med förslag 2 behövs råvaror, fabriker och transporter till trettio hela väskor. Samtidigt blir trettio gamla väskor avfall. Förslag 2 har ändå en fördel, för de nya dragkedjorna är starkare. Går den gamla sorten sönder varje år blir det många resor till skräddaren. Därför vill jag blanda förslagen. Skräddaren kan sy in den starkare sorten i de gamla väskorna. Då håller de längre, och skolan slipper köpa nya. En nackdel är att det kostar lite mer.'
        }
      }
    },
    'teknik-ak6-soporna-forr-och-nu': {
      titel: 'Soporna förr och nu',
      forklaring: [
        'Förr kastades [[avfall]] på gator och gårdar. Under 1800-talet började städer ordna hämtning, för att minska smuts och sjukdomar. Avfallet kördes till en soptipp, en [[deponi]].',
        'På gamla tippar bildas gas som värmer klimatet när mat ruttnar. Vatten som rinner genom avfallet kan ta med sig gifter. Det kallas [[lakvatten]].',
        'I dag är sophanteringen ett [[tekniskt system]] med kärl, bilar, verk och regler. Matavfall blir [[biogas]] och gödsel. Förpackningar blir nytt material. [[Restavfall]] eldas i [[kraftvärmeverk]] och ger el och [[fjärrvärme]].',
        'Systemet har ändrats av flera orsaker: hälsan, miljön, råvarorna och nya lagar. Hur man sorterar kan skilja mellan kommuner.'
      ],
      exempel: { titel: 'Exempel: gamla kläder och tyger', steg: ['Vad hände? Sedan 2025 ska kommunerna samla in textilavfall för sig.','Varför? Tyg kräver mycket råvaror. Det mesta eldades förut.','Vad blev följden? Hela plagg kan användas igen, och en del trasigt tyg kan bli nytt material.','Finns det undantag? Ja. Till exempel mögliga textilier får läggas i restavfallet.'] },
      ord: {
        'avfall':'Det som någon gör sig av med, sopor.',
        'deponi':'En plats där avfall läggs för gott, en soptipp.',
        'lakvatten':'Vatten som har runnit genom avfall och fått med sig ämnen därifrån.',
        'tekniskt system':'Många delar som arbetar tillsammans, till exempel kärl, bilar och verk.',
        'biogas':'Gas som bildas när matavfall bryts ner utan luft. Den kan användas som bränsle.',
        'restavfall':'Det som är kvar när man har sorterat ut allt annat.',
        'kraftvärmeverk':'Ett verk som eldar bränsle och gör både el och värme.',
        'fjärrvärme':'Varmt vatten som går i rör från ett verk och värmer många hus.',
        'förpackning':'Det som en vara ligger i, till exempel en burk eller en påse.'
      },
      antal: 8,
      spar: { 1: S1, 2: S2, 3: S3 },
      skriv: {
        uppgift: 'Jämför sophanteringen i en stad för hundra år sedan med hur den fungerar i dag. Beskriv minst två skillnader. Förklara en orsak till att något har ändrats. Skriv också om något som kan bli bättre. Skriv 6–10 meningar.',
        checklista: ['Jag har skrivit 6–10 meningar.','Jag har beskrivit minst två skillnader mellan förr och nu.','Jag har förklarat en orsak.','Jag har skrivit om något som kan bli bättre.'],
        exempel: 'För hundra år sedan fanns det nästan ingen plast i soporna. Då var det mest aska och matrester.',
        modell: {
          1: 'För hundra år sedan hämtades soporna ofta med häst och vagn. I dag kommer det sopbilar. Förr låg allt i samma tunna. I dag har många kärl för olika saker. En orsak är att gamla burkar och papper kan bli nya. Då behöver man inte hugga ner lika många träd. Det kan bli bättre om skyltarna på kärlen är tydligare.',
          2: 'För hundra år sedan var soporna mest aska, matrester och trasiga saker. Allt lades i samma tunna och kördes till en tipp. I dag finns det mycket fler förpackningar, och de sorteras efter material. En annan skillnad är att avfallet nu ger el, värme och bränsle till bussar. En viktig orsak är nya lagar, som säger vad som inte får läggas på en deponi. Lagarna kom eftersom tipparna skadade både vatten och klimat. Men allt är inte löst. Många förpackningar är gjorda av flera material, och de är knepiga att sortera. Företagen kan hjälpa till genom att använda ett enda material.',
          3: 'För hundra år sedan var målet att få bort soporna från staden. I dag är målet också att använda dem till något. Det syns i hela systemet. Förr behövdes en tunna, en vagn och en tipp, men nu behövs sorterade kärl, olika bilar, tankar för biogas och stora verk. En orsak är att människor har lärt sig mer om hur avfall påverkar vatten och klimat. En annan är att vi slänger mycket mer än förr, eftersom fler saker köps förpackade. Dagens system är bättre för miljön, men det är också känsligare. Om många sorterar fel blir materialet sämre för alla. Därför tror jag att nästa steg är maskiner som sorterar efteråt. De är dyra, men de kan rätta till det som har blivit fel.'
        }
      }
    }
  }
});
})();
/* === SLUT: teknik-manniska-samhalle-och-miljo === */
