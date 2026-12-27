/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 4: Geografins metoder och verktyg. */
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

/* Kartor över påhittade platser. S ritar en symbol runt punkten (x, y). */
const L = 'stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const S = {
  skola:(x, y) => `<rect x="${x - 8}" y="${y - 2}" width="16" height="11" fill="currentColor"/><path d="M${x} ${y - 2}V${y - 15}L${x + 9} ${y - 11}L${x} ${y - 7}" ${L}/>`,
  kyrka:(x, y) => `<circle cx="${x}" cy="${y + 4}" r="6" fill="currentColor"/><path d="M${x} ${y}V${y - 14}M${x - 5} ${y - 9}H${x + 5}" ${L}/>`,
  lek:(x, y) => `<path d="M${x - 10} ${y + 9}L${x - 6} ${y - 9}H${x + 6}L${x + 10} ${y + 9}M${x} ${y - 9}V${y + 4}M${x - 4} ${y + 4}H${x + 4}" ${L}/>`,
  camping:(x, y) => `<path d="M${x - 11} ${y + 9}L${x} ${y - 9}L${x + 11} ${y + 9}ZM${x - 4} ${y + 9}L${x} ${y + 1}L${x + 4} ${y + 9}" ${L}/>`,
  skog:(x, y) => `<path d="M${x - 6} ${y + 4}L${x} ${y - 11}L${x + 6} ${y + 4}ZM${x} ${y + 4}V${y + 9}" ${L}/>`,
  bad:(x, y) => [-5, 3].map(d => `<path d="M${x - 11} ${y + d}q3.7 -6 7.3 0t7.3 0t7.3 0" ${L}/>`).join(''),
  hamn:(x, y) => `<path d="M${x - 11} ${y + 2}H${x + 11}L${x + 6} ${y + 9}H${x - 6}ZM${x} ${y + 2}V${y - 11}L${x + 8} ${y - 2}H${x}" ${L}/>`,
  fyr:(x, y) => `<path d="M${x - 5} ${y + 9}L${x - 3} ${y - 5}H${x + 3}L${x + 5} ${y + 9}ZM${x - 6} ${y - 9}L${x - 12} ${y - 12}M${x + 6} ${y - 9}L${x + 12} ${y - 12}" ${L}/><circle cx="${x}" cy="${y - 9}" r="3" fill="currentColor"/>`,
  kiosk:(x, y) => `<path d="M${x - 9} ${y + 9}V${y - 2}H${x + 9}V${y + 9}ZM${x - 11} ${y - 2}L${x - 7} ${y - 9}H${x + 7}L${x + 11} ${y - 2}" ${L}/>`,
  stuga:(x, y) => `<path d="M${x - 9} ${y + 9}V${y - 1}L${x} ${y - 10}L${x + 9} ${y - 1}V${y + 9}Z" fill="currentColor"/>`,
  skydd:(x, y) => `<path d="M${x - 10} ${y + 8}H${x + 8}V${y - 8}L${x - 10} ${y + 8}" ${L}/>`,
  vag:(x, y) => `<path d="M${x - 12} ${y}H${x + 12}" stroke="currentColor" stroke-width="4" fill="none"/>`,
  bro:(x, y) => `<path d="M${x - 12} ${y - 10}L${x - 8} ${y - 6}H${x + 8}L${x + 12} ${y - 10}M${x - 12} ${y + 10}L${x - 8} ${y + 6}H${x + 8}L${x + 12} ${y + 10}" ${L}/>`
};
/* Nordpil med mitten i (x, y). håll: 0 = uppåt, 90 = åt höger */
const PIL = (x, y, v) => { const r = v * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), p = (a, b) => `${(x + dx * a - dy * b).toFixed(1)} ${(y + dy * a + dx * b).toFixed(1)}`;
  return `<path d="M${p(-14, 0)}L${p(6, 0)}" stroke="currentColor" stroke-width="2.5"/><path d="M${p(14, 0)}L${p(4, 6)}L${p(4, -6)}Z" fill="currentColor"/><text x="${(x + dx * 23).toFixed(1)}" y="${(y + dy * 23 + 5).toFixed(1)}" text-anchor="middle" style="font-weight:700">N</text>`; };
/* Ram med kartan (höjd h) och teckenförklaring i två kolumner under */
const KARTA = (namn, h, inne, tecken, alt) => { const H = h + 42 + Math.ceil(tecken.length / 2) * 32; let s = `<rect x="2" y="2" width="296" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>${inne}<text x="4" y="${h + 24}" style="font-weight:700">Teckenförklaring</text>`;
  tecken.forEach(([t, n], i) => { const x = i % 2 ? 170 : 18, y = h + 50 + Math.floor(i / 2) * 32; s += S[t](x, y) + `<text x="${x + 20}" y="${y + 5}">${esc(n)}</text>`; });
  return { figure:`<svg viewBox="0 0 300 ${H}" role="img" aria-label="${esc(namn)}. ${esc(alt)}">${s}</svg>` }; };
const BY = KARTA('Karta över byn Ekbacka', 236,
  `<path d="M148 2q-10 30 0 60t0 60t0 60t0 56M158 2q-10 30 0 60t0 60t0 60t0 56" ${L}/><rect x="140" y="92" width="26" height="8" style="fill:var(--n-terracotta)"/><path d="M2 96H298" stroke="currentColor" stroke-width="4"/>${S.bro(153, 96)}`
  + S.skola(75, 74) + S.kyrka(225, 74) + S.lek(75, 196) + S.camping(225, 196) + S.skog(42, 28) + S.skog(62, 24) + S.skog(82, 28) + S.bad(188, 146) + `<text x="168" y="228">ån</text>` + PIL(275, 34, 0),
  [['skola','skola'],['kyrka','kyrka'],['lek','lekplats'],['camping','camping'],['skog','skog'],['bad','badplats'],['bro','bro'],['vag','väg']],
  'Nordpilen pekar uppåt. En å rinner uppifrån och ner mitt på kartan. En väg går från vänster till höger och korsar ån på en bro. Till vänster om ån finns skog högst upp, sedan skolan vid vägen och lekplatsen längst ner. Till höger om ån finns kyrkan vid vägen, en badplats vid ån och campingen längst ner. Under kartan finns en teckenförklaring.');
const TALLON = KARTA('Karta över ön Tallön', 230,
  `<path d="M40 60Q60 15 130 22T255 60Q285 110 262 165T150 212T48 180Q18 120 40 60Z" ${L}/>`
  + S.hamn(75, 116) + S.fyr(225, 116) + S.kiosk(75, 60) + S.stuga(75, 176) + PIL(150, 60, 90),
  [['hamn','hamn'],['fyr','fyr'],['kiosk','kiosk'],['stuga','stuga']],
  'Nordpilen pekar åt höger. Hamnen ligger till vänster på ön. Fyren ligger rakt till höger om hamnen. Kiosken ligger rakt ovanför hamnen på bilden och stugan rakt nedanför. Under kartan finns en teckenförklaring.');
const SKOGEN = KARTA('Karta över ett naturområde', 190,
  `<path d="M150 2V192" stroke="currentColor" stroke-width="4"/>` + S.skydd(60, 45) + S.skydd(95, 140) + S.skydd(200, 40) + S.skydd(245, 95) + S.skydd(190, 150)
  + S.skog(30, 90) + S.skog(110, 80) + S.skog(45, 165) + S.skog(215, 125) + S.skog(262, 165) + PIL(275, 34, 0),
  [['skydd','vindskydd'],['skog','skog'],['vag','väg']],
  'Nordpilen pekar uppåt. En väg går rakt uppifrån och ner mitt på kartan. Till vänster om vägen finns 2 vindskydd. Till höger om vägen finns 3 vindskydd. Det finns också skog på båda sidor. Under kartan finns en teckenförklaring.');
const FARG = TABELL('Färgerna på Leos karta', ['Färg','Betyder'], [['Blå','vatten'],['Grön','skog'],['Gul','åker'],['Grå','hus']]);

const S1 = [
  V('Vad ligger rakt söder om skolan?', 'Lekplatsen',
    [['Kyrkan','Kyrkan ligger till höger om skolan på bilden. Vilket väderstreck är det?'],['Skogen','Skogen ligger åt samma håll som nordpilen pekar. Vart är söder då?']],
    ['Åt vilket håll pekar nordpilen?','Söder är motsatt håll mot norr. Sätt fingret på skolan och gå åt det hållet.'],
    'Nordpilen pekar uppåt på kartan. Då är söder nedåt. Rakt nedanför skolan ligger lekplatsen.', BY),
  V('Leta efter symbolen med två vågor vid ån. Vad betyder den?', 'Badplats',
    [['Bro','Bron finns där vägen korsar ån. Hur ser dess symbol ut i teckenförklaringen?'],['Camping','Hur ser campingens symbol ut i teckenförklaringen? Har den vågor?']],
    ['Var på kartan står det vad symbolerna betyder?','Leta upp vågorna under kartan. Läs ordet bredvid.'],
    'I teckenförklaringen står symbolen med två vågor för badplats.', BY),
  V('Hiba ritar en karta över ett torg. På torget står ett runt parasoll. Hur ritar Hiba parasollet?', 'Som en hel cirkel',
    [['Som en pinne med tak','Så ser parasollet ut från sidan. Varifrån ser man torget på en karta?'],['Som en halv cirkel','Så ser tyget ut från sidan. Vad ser en fågel som flyger över?']],
    ['Varifrån tittar man när man ritar en karta?','Tänk dig att du flyger över torget och tittar rakt ner.'],
    'En karta visar platsen uppifrån. Uppifrån syns bara det runda tyget. Det blir en cirkel.'),
  T('Bredvid kartan finns en ruta. Den visar vad symboler och färger betyder. Vad heter rutan?', 'teckenförklaring', ['teckenförklaringen','en teckenförklaring','tecken förklaring','teckenforklaring'],
    [['nordpil','Nordpilen visar var norr är. Vad heter rutan som förklarar tecknen?'],['nordpilen','Nordpilen visar var norr är. Vad heter rutan som förklarar tecknen?'],['symbol','Symbolen är det lilla tecknet. Vad heter rutan där det förklaras?']],
    ['Vad är ett annat ord för symbol?','Ordet är långt. Det består av två ord som sitter ihop.'],
    'Rutan heter teckenförklaring. Den förklarar vad kartans tecken betyder.', 'Rutan förklarar kartans tecken. Hur kan man sätta ihop de orden?'),
  V('Du står på en skolgård och tittar mot norr. Vilket väderstreck har du bakom ryggen?', 'Söder',
    [['Öster','Öster är åt höger när du tittar mot norr. Vad är rakt bakom?'],['Väster','Väster är åt vänster när du tittar mot norr. Vad är rakt bakom?']],
    ['Vilket väderstreck är motsatsen till norr?','Rita ett plus. Skriv N högst upp. Vad står längst ner?'],
    'Söder är rakt motsatt håll mot norr. Därför har du söder bakom dig.'),
  O('Omar har en karta. Omar vill veta var man kan tälta. I vilken ordning gör Omar?', ['Letar efter samma symbol ute på kartan.','Letar upp ordet camping i teckenförklaringen.','Tittar på hur campingens symbol ser ut.'], 'BCA',
    ['Vet Omar från början hur symbolen ser ut?','Var kan Omar ta reda på hur symbolen ser ut? Börja där.'],
    'Först letar Omar upp ordet (B). Bredvid ordet finns symbolen (C). Sedan kan Omar leta efter den på kartan (A).', 'Vad måste Omar veta innan det går att leta på kartan?'),
  V('På kartan finns ett långt, smalt, blått band. Det går genom något grönt. Vad är det?', 'En å genom en skog',
    [['En väg mellan två åkrar','Vad betyder blått i tabellen? Kan man köra bil på det?'],['En stig genom en skog','Skogen stämmer. Men vad betyder det blå i tabellen?']],
    ['Vad betyder blått, och vad betyder grönt?','Läs raden för varje färg. Tänk sedan på formen: långt och smalt.'],
    'Blått betyder vatten och grönt betyder skog. Ett långt och smalt vatten är en å eller en bäck.', FARG),
  V('En karta är förenklad. Allt får inte plats. Vad brukar inte finnas med på en karta?', 'En bil som är parkerad',
    [['En väg mellan två byar','Vägen ligger kvar år efter år. Vad flyttar på sig?'],['En stor sjö','Sjön ligger kvar år efter år. Vad flyttar på sig?']],
    ['Vad av detta är borta i morgon?','En karta ska stämma länge. Vad stämmer bara en kort stund?'],
    'Vägar och sjöar ligger kvar. Bilen kör snart vidare. Därför ritar man inte ut den på kartan.'),
  V('Du står vid kyrkan. Du följer vägen västerut över bron. Vilken plats kommer du till?', 'Skolan',
    [['Campingen','Campingen ligger söder om kyrkan. Åt vilket håll är väster på kartan?'],['Badplatsen','Badplatsen ligger på samma sida om ån som kyrkan. Vad finns på andra sidan bron?']],
    ['Åt vilket håll på bilden är väster?','När norr är uppåt på kartan är väster åt vänster. Följ vägen med fingret.'],
    'Norr är uppåt på kartan. Då är väster åt vänster. Vägen går över bron och fram till skolan.', BY)
];
const S2 = [
  V('Vad ligger norr om hamnen?', 'Fyren',
    [['Kiosken','Kiosken ligger ovanför hamnen på bilden. Åt vilket håll pekar nordpilen?'],['Stugan','Stugan ligger nedanför hamnen på bilden. Åt vilket håll pekar nordpilen?']],
    ['Åt vilket håll pekar pilen med N?','Lägg fingret på hamnen. Flytta det åt samma håll som pilen.'],
    'På den här kartan pekar nordpilen åt höger. Till höger om hamnen ligger fyren. Den ligger alltså norr om hamnen.', TALLON),
  V('Du går från hamnen till stugan. Åt vilket väderstreck går du?', 'Österut',
    [['Söderut','Söder är motsatt håll mot nordpilen. Går du åt vänster på bilden?'],['Västerut','Titta mot norr med pilen. Ligger stugan på din högra eller din vänstra sida?']],
    ['Var är norr på den här kartan?','Tänk dig att du tittar åt pilens håll. Öster är alltid på din högra sida då.'],
    'Norr är åt höger på bilden. Den som tittar mot norr har öster på sin högra sida. Det är nedåt på bilden, och där ligger stugan.', TALLON),
  V('Samira börjar vid lekplatsen. Samira går rakt norrut till vägen och sedan österut över bron. Vilken plats är närmast nu?', 'Kyrkan',
    [['Skolan','Skolan ligger väster om ån. Vilken sida är Samira på efter bron?'],['Campingen','Campingen ligger öster om ån men långt från vägen. Vad ligger vid vägen?']],
    ['Var är Samira efter första delen av vägen?','Följ med fingret, en del i taget. Stanna när du har gått över bron.'],
    'Norrut från lekplatsen kommer Samira till vägen vid skolan. Österut går vägen över bron. Där ligger kyrkan.', BY),
  V('Karim har ritat en karta över en park. Där finns fem svarta prickar. Det finns ingen teckenförklaring. Vad blir problemet?', 'Ingen vet vad prickarna betyder.',
    [['Ingen vet var prickarna finns.','Prickarna syns på kartan. Vad är det man inte får veta om dem?'],['Ingen vet hur många prickarna är.','Det går att räkna dem. Vad är det man inte får veta om dem?']],
    ['Vad brukar man läsa i en teckenförklaring?','En prick kan vara en bänk, ett träd eller en papperskorg. Hur ska man veta?'],
    'Teckenförklaringen berättar vad en symbol betyder. Utan den kan prickarna vara vad som helst.'),
  V('Nordost ligger mitt emellan norr och öster. Åt vilket håll ligger kyrkan från lekplatsen?', 'Nordost',
    [['Sydost','Ligger kyrkan högre upp eller längre ner än lekplatsen på kartan? Vad säger det om norr och söder?'],['Nordväst','Ligger kyrkan åt vänster eller åt höger på kartan? Vad säger det om öster och väster?']],
    ['Måste du både uppåt och åt sidan på kartan?','Dela upp det: Är det norr eller söder? Är det öster eller väster? Sätt ihop orden.'],
    'Från lekplatsen ligger kyrkan både norrut och österut. Det hållet heter nordost.', BY),
  O('Fyra platser ligger längs en gata. Kiosken ligger väster om torget. Torget ligger väster om biblioteket. Simhallen ligger öster om biblioteket. Ordna platserna från väster till öster.', ['Biblioteket','Kiosken','Simhallen','Torget'], 'BDAC',
    ['Vilken plats har ingen annan plats väster om sig?','Rita ett streck. Skriv V till vänster och Ö till höger. Sätt ut en plats i taget.'],
    'Kiosken ligger längst i väster (B). Sedan kommer torget (D), biblioteket (A) och simhallen (C).', 'Vilken plats ligger allra längst åt väster?'),
  V('En symbol ska vara liten, enkel och visa vad platsen är. Vilken passar bäst för en cykelverkstad?', 'En cykel och ett verktyg',
    [['Ett foto av hela verkstaden','Ett foto har många små delar. Går det att se dem när bilden är liten?'],['En prick i samma färg som husen','Pricken är liten och enkel. Men visar den vad platsen är?']],
    ['Vilket förslag går att förstå fast det är litet?','Pröva varje förslag: Är det enkelt? Visar det vad platsen är?'],
    'En cykel och ett verktyg är enkla att rita små. De visar också vad man gör på platsen.'),
  N('Ett vindskydd är ett litet skydd där man kan vila. Hur många vindskydd ligger öster om vägen?', 3,
    [[5,'Du har räknat alla vindskydd. Vilka ligger på den östra sidan?'],[2,'Så många ligger på ena sidan. Åt vilket håll är öster på kartan?'],[4,'Räkna en gång till. Har du räknat med en symbol som betyder något annat?']],
    ['Vilken sida av vägen är den östra?','Titta på nordpilen. Hitta sedan vindskyddets symbol i teckenförklaringen.'],
    'Norr är uppåt på kartan, så öster är åt höger. Till höger om vägen finns 3 vindskydd.', SKOGEN),
  T('Maja tittar mot norr. Sedan vrider sig Maja ett kvarts varv åt höger. Vilket väderstreck tittar Maja mot nu?', 'öster', ['österut','mot öster','öst','åt öster','ost'],
    [['väster','Väster är åt vänster när man tittar mot norr. Vad är åt höger?'],['söder','Till söder måste Maja vrida sig ett halvt varv. Hur långt är ett kvarts varv?']],
    ['Hur mycket är ett kvarts varv?','Rita ett plus med N högst upp. Gå ett steg åt höger runt pluset.'],
    'När man tittar mot norr är öster åt höger. Ett kvarts varv åt höger ger öster.', 'Rita ett plus med N högst upp. Vad heter armen till höger?')
];
const S3 = [
  V('Liam säger: ”Kiosken ligger norr om hamnen, för den ligger högre upp på bilden.” Vad har Liam missat?', 'Nordpilen pekar inte uppåt här.',
    [['Kiosken finns inte med på kartan.','Leta efter kioskens symbol. Vad säger pilen med N?'],['Hamnen ligger högre upp än kiosken.','Titta på hamnen och kiosken igen. Vad säger pilen med N?']],
    ['Vad måste man titta på innan man säger var norr är?','Hitta N på kartan. Stämmer det med vad Liam tänker?'],
    'De flesta kartor har norr uppåt, men inte alla. Här pekar nordpilen åt höger. Då ligger kiosken väster om hamnen.', TALLON),
  V('På många kartor är norr uppåt. Är norr uppåt också i verkligheten?', 'Nej, norr är ett håll längs marken.',
    [['Ja, norr är uppåt mot himlen.','Tänk dig att du går norrut. Lyfter du från marken?'],['Nej, norr är alltid rakt fram.','Tänk dig att du vänder dig om. Flyttar norr på sig då?']],
    ['Vad händer om du lägger kartan på ett bord?','Tänk dig att du går mot norr. Vart går dina fötter?'],
    'Uppåt är mot himlen. Norr är ett håll längs marken, som de andra väderstrecken. Det är bara på kartbilden som norr brukar ritas uppåt.'),
  V('Fatima ska vandra i två dagar och sova ute. Vilken karta passar bäst, och varför?', 'Karta B, för den visar stigarna.',
    [['Karta A, för den visar större vägar.','Vägarna finns på karta A. Men var går man när man vandrar?'],['Karta A, för den visar fler städer.','Städerna finns på karta A. Behöver Fatima dem under vandringen?']],
    ['Vad behöver Fatima hitta under vandringen?','Läs en rad i taget. Fråga: Har Fatima nytta av det här?'],
    'Fatima går på stigar och behöver någonstans att sova. Karta B visar stigar och vindskydd. Karta A passar bättre för den som kör bil.',
    TABELL('Två kartor över samma område', ['Visar','Karta A','Karta B'], [['Stora vägar','ja','några'],['Städer','ja','nej'],['Stigar','nej','ja'],['Vindskydd','nej','ja']])),
  V('Från ett torn ligger en damm åt sydost. Du står vid dammen och ska tillbaka till tornet. Åt vilket håll går du?', 'Nordväst',
    [['Sydost','Åt det hållet gick du från tornet. Vad är motsatt håll?'],['Nordost','Norr stämmer. Men vad är motsatsen till öster?']],
    ['Vad är motsatsen till söder? Och till öster?','Byt båda delarna i ordet mot sina motsatser.'],
    'Motsatsen till söder är norr. Motsatsen till öster är väster. Därför går du åt nordväst.'),
  V('En ny elev ska gå från skolan till campingen. Vilken beskrivning fungerar bäst?', 'Följ vägen österut till kyrkan. Gå sedan söderut.',
    [['Gå rakt mot sydost hela vägen från skolan till campingen.','Hållet stämmer. Men vad ligger i vägen mellan skolan och campingen?'],['Gå söderut till lekplatsen. Gå sedan rakt österut därifrån.','Vad måste eleven ta sig över? Finns det en bro där?']],
    ['Var kan man ta sig över ån?','Följ varje beskrivning med fingret. Går det att gå hela vägen?'],
    'Ån rinner mellan skolan och campingen. Den enda bron ligger på vägen. Därför måste eleven följa vägen österut först.', BY),
  V('Vilken slutsats passar bäst när du jämför kartorna?', 'Fler människor bor troligen där nu.',
    [['Skogen har troligen blivit större.','Titta på raden med skog. Åt vilket håll har den ändrats?'],['Färre människor åker dit nu.','Titta på raderna med hus och vägar. Vad brukar fler hus betyda?']],
    ['Vad finns det mer av på den nya kartan?','Läs en rad i taget. Vad kan fler hus och en skola bero på?'],
    'Det finns fler hus, en skola och fler vägar på den nya kartan. Det tyder på att fler människor bor där.',
    TABELL('Samma plats på två kartor (skrivet för övningen)', ['På kartan','År 1960','År 2020'], [['Hus','4','65'],['Skog','stor','liten'],['Skola','nej','ja'],['Vägar','1','6']])),
  N('Elias har en karta med rutor. Elias går 4 rutor norrut, 3 rutor österut och 6 rutor söderut. Hur många rutor söder om starten slutar Elias?', 2,
    [[6,'Elias började med att gå norrut. Vad händer med de rutorna?'],[10,'Norrut och söderut är motsatta håll. Ska de läggas ihop?'],[13,'Alla rutor räknas inte. Vilka steg går i nord och syd?']],
    ['Vilket av stegen påverkar inte hur långt söderut Elias är?','Rita vägen på ett rutat papper. Jämför starten och slutet.'],
    'Steget österut ändrar inget åt norr eller söder. Elias går 4 norrut och 6 söderut. 6 − 4 = 2 rutor söder om starten.'),
  V('Ayan har ritat en karta med symboler och teckenförklaring. En kompis läser: ”Gå västerut från grinden.” Kompisen vet ändå inte vart det är. Vad saknas?', 'Nordpilen',
    [['En symbol för grinden','Kompisen hittar grinden. Vad behövs för att veta var väster är?'],['Namnet på platsen','Ett namn är bra att ha. Men visar det var väster är?']],
    ['Vilket ord i beskrivningen går inte att förstå med hjälp av kartan?','Vad på en karta visar väderstrecken?'],
    'Utan nordpil vet man inte åt vilket håll på bilden väster är. Vet man var norr är kan man räkna ut de andra hållen.'),
  V('En karta över en stor skog visar bara de breda stigarna. De små är borttagna. Vad blir följden?', 'Kartan blir tydligare men berättar mindre.',
    [['Kartan blir fel och går inte att använda längre.','De breda stigarna stämmer fortfarande. Kan kartan vara till hjälp ändå?'],['Kartan visar allt men blir svagare i färgen.','De små stigarna är borta. Visar kartan verkligen allt?']],
    ['Vad blir bättre när man tar bort saker? Vad blir sämre?','Tänk dig alla små stigar inritade. Hur skulle kartan se ut?'],
    'Alla kartor är förenklade. När man väljer bort saker syns det viktigaste tydligare. Men då får man veta mindre om resten.')
];

omrade({ arskurs:'4', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak4-kartans-sprak', spar:1, uppgift:S1[0] },
    { del:'geografi-ak4-kartans-sprak', spar:1, uppgift:S1[6] },
    { del:'geografi-ak4-kartans-sprak', spar:2, uppgift:S2[3] },
    { del:'geografi-ak4-kartans-sprak', spar:2, uppgift:S2[7] },
    { del:'geografi-ak4-kartans-sprak', spar:3, uppgift:S3[0] },
    { del:'geografi-ak4-kartans-sprak', spar:3, uppgift:S3[2] }
  ],
  delar:{
    'geografi-ak4-kartans-sprak':{
      titel:'Kartans språk',
      forklaring:[
        'En [[karta]] visar en plats uppifrån. Den är [[förenklad]]. Bara det viktigaste är med.',
        'En [[symbol]] är ett litet tecken för något på platsen. Färger betyder också något. Blått är ofta vatten. [[Teckenförklaringen|teckenförklaring]] berättar vad allt betyder.',
        'De fyra [[väderstrecken|väderstreck]] är norr, söder, öster och väster. [[Nordpilen|nordpil]] visar var norr är. Ofta är norr uppåt på kartan, men inte alltid. Titta på pilen först.',
        'När du tittar mot norr är öster åt höger, väster åt vänster och söder bakom dig. Mellan väderstrecken finns fyra håll till: [[nordost]], [[sydost]], [[sydväst]] och [[nordväst]].'
      ],
      exempel:{ titel:'Exempel: hitta kaféet i en park', steg:[
        'Jag har en karta över en park. Jag vill hitta kaféet.',
        'I teckenförklaringen står att en kopp betyder kafé.',
        'Jag letar efter koppen på kartan. Den finns bredvid en damm.',
        'Nordpilen pekar uppåt på den här kartan. Då är öster åt höger.',
        'Koppen är till höger om dammen. Kaféet ligger alltså öster om dammen.'
      ] },
      ord:{
        'karta':'En förenklad bild av en plats, sedd uppifrån.',
        'förenklad':'Gjord enklare. Bara det viktigaste är kvar.',
        'symbol':'Ett litet tecken som visar vad som finns på en plats.',
        'teckenförklaring':'En ruta som visar vad symboler och färger på kartan betyder.',
        'väderstreck':'De fyra hållen norr, söder, öster och väster.',
        'nordpil':'En pil på kartan som visar åt vilket håll norr är.',
        'nordost':'Mitt emellan norr och öster.',
        'sydost':'Mitt emellan söder och öster.',
        'sydväst':'Mitt emellan söder och väster.',
        'nordväst':'Mitt emellan norr och väster.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'En kompis har ritat en karta utan teckenförklaring och utan nordpil. Förklara varför kartan behöver båda. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad en teckenförklaring visar.','Jag skriver vad en nordpil visar.','Jag ger ett exempel på vad som kan bli fel.','Jag har skrivit 3–5 meningar.'],
        exempel:'Teckenförklaringen visar vad symbolerna betyder. Utan den …',
        modell:{
          1:'Teckenförklaringen visar vad symbolerna betyder. Utan den vet man inte vad en prick är. Nordpilen visar var norr är. Utan den kan man gå åt fel håll.',
          2:'Kartan behöver en teckenförklaring, för den visar vad symbolerna betyder. En ring kan annars vara både en damm och ett bord. Den behöver också en nordpil, för den visar var norr är. Om någon säger ”gå norrut” kan man annars gå åt fel håll.',
          3:'En teckenförklaring visar vad symbolerna och färgerna betyder. Utan den kan läsaren tro att en ring är en damm, fast den är ett runt bord. En nordpil visar var norr är. Alla kartor har inte norr uppåt, så man kan inte bara gissa. Med båda två kan också en person som aldrig har varit där hitta rätt.'
        }
      }
    }
  } });
})();
/* === SLUT: geografins-metoder-och-verktyg === */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 4: Geografiska förhållanden, mönster och processer. Fakta kontrollerade 2026-12-25. */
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

/* Förenklad höjdprofil från väst till öst i norra Sverige. Inte i rätt skala. */
const PROFIL = { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Förenklad skiss av norra Sverige från väst till öst, sedd från sidan. A till vänster är höga, spetsiga toppar. B är en lång sluttning med granar. C är platt mark längst ner vid vattnet. D till höger är havet. Skissen har inte rätt skala.">
<text x="150" y="16" text-anchor="middle">Norra Sverige från sidan (förenklat)</text>
<path d="M4 172V78L22 48L38 70L56 34L76 74L92 66L120 100L170 128L212 146L240 150V172Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
<path d="M240 156q7 -5 14 0t14 0t14 0t14 0M240 166q7 -5 14 0t14 0t14 0t14 0" fill="none" stroke="currentColor" stroke-width="1.8"/>
${[[118,99],[136,109],[154,119],[172,129],[190,137]].map(([x, y]) => `<path d="M${x - 6} ${y - 4}L${x} ${y - 20}L${x + 6} ${y - 4}ZM${x} ${y - 4}V${y + 1}" fill="none" stroke="currentColor" stroke-width="1.7"/>`).join('')}
<text x="56" y="100" text-anchor="middle" style="font-weight:700">A</text><text x="146" y="150" text-anchor="middle" style="font-weight:700">B</text><text x="222" y="140" text-anchor="middle" style="font-weight:700">C</text><text x="268" y="144" text-anchor="middle" style="font-weight:700">D</text>
<text x="4" y="192">väster</text><text x="296" y="192" text-anchor="end">öster</text></svg>` };
const TOPPAR = TABELL('Den högsta platsen i fyra områden', ['Område','Meter över havet'], [['Öland','55'],['Skåne','212'],['Småland','377'],['Härjedalen','1 796']]);
const SKOG = TABELL('Så stor del av marken är skog, år 2020', ['Plats','Av 100 rutor'], [['Hela Sverige','68'],['Gävleborgs län','89'],['Värmlands län','83'],['Jämtlands län','70']]);
const JORDBRUK = TABELL('Så stor del av marken används till jordbruk, år 2020', ['Plats','Av 100 rutor'], [['Skåne län','45'],['Södermanlands län','23'],['Blekinge län','14'],['Hela Sverige','7']]);

const S1 = [
  V('I vilket naturlandskap vandrar Alma?', 'I fjällen',
    [['På Skånes slätter','Slätten är platt och har åkrar. Vad säger texten om träd och höjd?'],['I Mellansvenska sänkan','Där är marken låg med stora sjöar. Går Alma uppåt eller nedåt?']],
    ['Vad händer med träden när Alma kommer högre upp?','Leta efter något i texten som inte finns i juli på de flesta platser.'],
    'Alma går högt upp. Där växer inga träd, och det finns snö i juli. Så är det i fjällen.',
    TEXT('Almas vandring','Det är juli. Alma går uppför hela förmiddagen. Först är det björkar längs stigen. Sedan blir de låga och krokiga.','Till slut finns inga träd alls. Alma ser långt åt alla håll. I en skugga ligger snö kvar. Längre bort betar renar.')),
  V('Zeynep cyklar i två timmar utan en enda backe. Åkrarna är stora. Vad cyklar Zeynep på?', 'En slätt',
    [['En älv','En älv är ett stort vatten som rinner. Vad kallas platt mark?'],['Ett fjäll','Ett fjäll är ett högt berg. Hur är marken där Zeynep cyklar?']],
    ['Hur är marken om det inte finns några backar?','Leta efter ordet som betyder platt land.'],
    'Platt land utan backar kallas slätt. Där finns ofta stora åkrar.'),
  T('För länge sedan låg en flera kilometer tjock is över hela Sverige. Vad kallas en sådan is?', 'inlandsis', ['inlandsisen','en inlandsis','inlands is','inlandsisar'],
    [['istid','Istiden är tiden då det var kallt. Vad heter själva isen?'],['istiden','Istiden är tiden då det var kallt. Vad heter själva isen?'],['glaciär','En glaciär är oftast mindre och ligger i berg. Vad heter isen som täcker ett helt land?']],
    ['Vad täcker isen: bara en sjö, eller hela landet?','Ordet slutar på is. Början handlar om marken långt från kusten.'],
    'Isen kallas inlandsis. Den täckte land, inte bara vatten.', 'Isen låg över land. Hur kan ordet börja då?'),
  V('Titta på skissen. De stora älvarna börjar högt upp och rinner mot havet. Vid vilken bokstav börjar de?', 'A',
    [['C','Platsen ligger lågt, nära havet. Rinner vatten uppåt eller nedåt?'],['D','Där är havet. Är det början eller slutet för älven?']],
    ['Åt vilket håll rinner vatten, uppåt eller nedåt?','Leta efter den högsta platsen på skissen.'],
    'Vatten rinner nedåt. Den högsta platsen är fjällen vid A. Därifrån rinner älvarna genom skogen till havet.', PROFIL),
  V('Linus letar efter ett område med låg mark, slätter och mycket stora sjöar. Vilken rad i tabellen passar?', 'Mellansvenska sänkan',
    [['Fjällen','Hur är marken i fjällen, hög eller låg? Vad vill Linus ha?'],['Sydsvenska höglandet','Där finns sjöar. Men är marken låg?']],
    ['Vilka tre saker letar Linus efter?','Pröva en sak i taget. Stryk raderna som inte stämmer.'],
    'I Mellansvenska sänkan är marken låg. Där ligger stora sjöar som Vänern, Vättern och Mälaren.',
    TABELL('Tre naturlandskap', ['Namn','Marken','Vatten'], [['Fjällen','hög och brant','bäckar'],['Mellansvenska sänkan','låg','mycket stora sjöar'],['Sydsvenska höglandet','högre','många små sjöar']])),
  V('Mitt i en skog ligger en ensam, jättestor sten. Den är av en annan sorts berg än marken under. Hur kom den troligen dit?', 'Inlandsisen bar dit den.',
    [['Den växte upp ur marken.','Kan stenar växa? Vad kunde flytta stora stenar för länge sedan?'],['En älv rullade dit den.','Rinnande vatten flyttar grus och mindre stenar. Vad var starkt nog för en jättestor sten?']],
    ['Vad kunde flytta tunga stenar för tusentals år sedan?','Tänk på vad som täckte hela Sverige och sakta rörde sig.'],
    'Isen rörde sig sakta och tog med sig stenar. När isen smälte blev de kvar. En sådan sten kallas flyttblock.'),
  O('Ordna det som hände med marken i norra Sverige.', ['Marken börjar höja sig.','Isen trycker ner marken.','Isen smälter bort.'], 'BCA',
    ['Vad hände medan isen låg kvar?','Tänk på en kudde. Vad händer med den när någon sätter sig, och när någon reser sig?'],
    'Först tryckte den tunga isen ner marken (B). Sedan smälte isen (C). Då försvann tyngden, och marken började höja sig (A).', 'Kan marken höja sig medan den tunga isen ligger kvar?'),
  V('Läs tabellen. I vilket av områdena finns det fjäll?', 'Härjedalen',
    [['Småland','Småland är högt för att ligga i söder. Finns det något område som är mycket högre?'],['Skåne','Skåne har en ås som är 212 meter. Finns det något område som är mycket högre?']],
    ['Vad är ett fjäll?','Jämför talen. Vilket sticker ut från de andra?'],
    'Fjäll är höga berg där inga träd växer högst upp. Bara Härjedalen har en så hög topp, 1 796 meter över havet.', TOPPAR),
  V('Ett båthus byggdes vid vattnet i norra Sverige för 150 år sedan. Nu står det på torra land, en bit från havet. Vad är den troliga orsaken?', 'Marken har höjt sig.',
    [['Båthuset har flyttat sig.','Huset står där det byggdes. Vad kan ha ändrats runt huset?'],['Havet har torkat ut.','Havet finns kvar längre bort. Vad gör marken i norra Sverige sakta?']],
    ['Vad händer fortfarande med marken i norra Sverige?','Tänk på vad som hände när den tunga isen försvann.'],
    'Marken i norra Sverige höjer sig lite varje år. Stranden flyttar sig då sakta utåt. Det kallas landhöjning.')
];
const S2 = [
  V('Tänk dig att marken delas i 100 lika stora rutor. Vad visar tabellen?', 'Nästan halva Skåne används till jordbruk.',
    [['Nästan hela Sverige används till jordbruk.','Titta på raden för hela Sverige. Hur många rutor av 100 är det?'],['Blekinge har mer jordbruk än Södermanland.','Jämför talen för de två länen. Vilket är störst?']],
    ['Hur många rutor är hälften av 100?','Jämför varje svar med rätt rad i tabellen.'],
    'I Skåne är 45 rutor av 100 jordbruksmark. Det är nästan hälften. I hela Sverige är det bara 7 av 100.', JORDBRUK),
  V('En del av ett landskap är formad av naturen. En annan del är formad av människor. Vad har människor format?', 'En åker med rader av raps',
    [['En älv som rinner till havet','Älven rann där långt före människorna. Vad kräver arbete varje år?'],['En sten som isen har lämnat','Isen bar dit stenen. Vad kräver arbete varje år?']],
    ['Vad hade inte funnits om ingen hade arbetat där?','Tänk bort alla människor. Vad försvinner?'],
    'Människor har röjt marken, plöjt och sått. Älven och stenen har naturen format.'),
  V('I maj och juni är det ofta mycket vatten i de stora älvarna i Norrland. Vad är en viktig orsak?', 'Snön i fjällen smälter.',
    [['Inlandsisen smälter.','Inlandsisen försvann för nästan 10 000 år sedan. Vad smälter varje år?'],['Havet rinner in i älven.','Åt vilket håll rinner en älv? Vad händer i fjällen när det blir varmt?']],
    ['Var börjar älvarna, och hur är det där på vintern?','Tänk på vad som händer i fjällen när våren kommer.'],
    'Älvarna börjar i fjällen. Där ligger mycket snö på vintern. När den smälter rinner vattnet ner i älvarna.'),
  V('Vad är den bästa förklaringen till skalen?', 'Marken var havsbotten förr.',
    [['Fåglar har tappat dem.','En fågel tappar ett skal här och där. Hur många skal hittar Yusuf?'],['Isen har gjort dem av sten.','Skal görs av djur. Var lever musslor?']],
    ['Var lever musslor?','Tänk på vad isen gjorde med marken, och på vad marken har gjort sedan dess.'],
    'Isen tryckte ner marken. Havet täckte den låga marken, och där levde musslor. Sedan höjde sig marken och blev land.',
    TEXT('Skal i jorden','Yusufs klass besöker en plats i västra Sverige. Den ligger flera kilometer från havet.','Guiden gräver lite i en slänt. Jorden är full av vita skal. Det är musslor, och de är tusentals år gamla.','– Hur kan de ligga här, mitt på land? undrar Yusuf.')),
  O('Ett flyttblock är en stor sten som isen har flyttat. Ordna händelserna.', ['Isen smälter och blocket blir kvar.','Isen bryter loss ett block ur berget.','Människor ser blocket i skogen.','Isen bär blocket långt bort.'], 'BDAC',
    ['Var satt stenen från början?','Vad måste hända innan isen kan bära stenen?'],
    'Isen bryter loss blocket (B) och bär det (D). När isen smälter ligger blocket kvar (A). Långt senare ser människor det (C).', 'Var var stenen innan isen kom?'),
  V('Varför finns det fler stora åkrar på slätten än på höglandet? Använd tabellen.', 'Marken är platt och jorden är djup.',
    [['Slätten ligger närmare fjällen.','Läs raden för slätten. Står det något om fjäll? Vad står det om marken?'],['Slätten har mer skog och myr.','Titta i tabellen igen. Vilket område har mest skog?']],
    ['Vad behövs för att köra en stor traktor?','Jämför hur marken är i de två områdena.'],
    'Det går bra att plöja stora ytor där marken är platt och jorden djup. På höglandet är det stenigt, så där finns mer skog.',
    TABELL('Två naturlandskap i södra Sverige', ['Namn','Marken','Vanligt där'], [['Skånes slätter','platt, djup jord','åkrar'],['Sydsvenska höglandet','stenig, backar','skog och myr']])),
  N('På en plats i norr höjer sig marken 9 millimeter varje år. Hur många millimeter höjer den sig på 5 år?', 45,
    [[14,'Du har lagt ihop talen. Hur mycket blir 9 millimeter, fem gånger?'],[9,'Så mycket är det på ett år. Hur mycket blir det på fem?'],[40,'Du är nära. Räkna 9, 18, 27 och fortsätt. Hur många steg ska det vara?']],
    ['Hur mycket höjer sig marken på 2 år?','Fortsätt på samma sätt, ett år i taget, tills du har kommit till fem.'],
    'Marken höjer sig 9 mm varje år. 5 · 9 = 45. Det blir 45 mm på 5 år.'),
  V('Varför höjer sig marken mer på den norra platsen?', 'Isen var tjockare och tyngre där.',
    [['Det är kallare i luften där.','Kall luft lyfter inte marken. Vad var det som tryckte ner marken?'],['Det finns fler berg och träd där.','Berg och träd lyfter inte marken. Vad var det som tryckte ner marken?']],
    ['Vad tryckte ner marken från början?','Tänk dig en tung och en ännu tyngre sten på en kudde. Var blir gropen djupast?'],
    'Där isen var tjockast trycktes marken ner mest. Därför har den mest att höja sig tillbaka.',
    TABELL('Landhöjning varje år (SMHI)', ['Plats','Ungefär'], [['Kusten vid Norra Kvarken, i norr','nästan 10 mm'],['Södra Skåne','1 mm']])),
  V('En klippa vid kusten är len och rund. På den finns långa, raka repor åt samma håll. Vad har troligen gjort reporna?', 'Stenar som satt fast i isen',
    [['Vågor som slår mot klippan','Vågor kan göra klippan len. Men gör vatten raka repor i sten?'],['Rötter från gamla träd','Rötter växer åt olika håll. Hur ser reporna ut?']],
    ['Vad är hårt nog för att repa berg?','Isen rörde sig åt ett håll. Vad kunde sitta fast i den, längst ner?'],
    'Isen var full av sten och grus. När den gled fram skrapade stenarna mot berget. Därför går reporna åt samma håll.')
];
const S3 = [
  V('Farah säger: ”Inlandsisen har byggt upp fjällen.” Vad stämmer bättre?', 'Fjällen fanns före isen, men isen slipade dem.',
    [['Fjällen kom efter isen, när marken höjde sig.','Marken höjer sig bara lite varje år. Räcker det till höga berg på 10 000 år?'],['Fjällen är gjorda av is som blev till sten.','Is blir vatten när den smälter. Kan den bli berg?']],
    ['Vad kom först, bergen eller isen?','Isen kunde flytta och slipa. Kunde den bygga ett berg?'],
    'Fjällen är mycket äldre än inlandsisen. Isen gled över dem, slipade dem och gjorde dalarna bredare.'),
  V('Tänk bara på landhöjningen. Vilken by behöver troligen först göra bryggan längre, och varför?', 'Nordby, för där blir vattnet vid bryggan lägre.',
    [['Söderby, för där sjunker marken snabbast.','Sjunker marken eller höjer den sig? Jämför talen för byarna.'],['Nordby, för där stiger havet över bryggan.','Rätt by. Men vad händer med vattnet vid bryggan när marken går upp?']],
    ['Vad händer med stranden när marken höjer sig?','Räkna ut hur mycket marken höjer sig på 50 år i varje by.'],
    'I Nordby höjer sig marken 30 cm på 50 år. I Söderby är det 5 cm. När marken höjer sig blir det för lite vatten vid bryggan.',
    TABELL('Två byar vid havet (skrivet för övningen)', ['By','Så mycket höjer sig marken'], [['Nordby','6 mm varje år'],['Söderby','1 mm varje år']])),
  V('Vilken ledtråd visar säkrast att platsen inte ligger i fjällen?', 'Att den högsta platsen är 370 meter',
    [['Att det finns stenar i marken','Stenar finns på många platser, också i fjällen. Vilken ledtråd kan aldrig stämma i fjällen?'],['Att det finns en liten sjö','Små sjöar finns också i fjällen. Vilken ledtråd kan aldrig stämma där?']],
    ['Hur höga är berg i fjällen, ungefär?','Pröva varje ledtråd: Kan det vara så i fjällen också?'],
    'Fjälltoppar är ofta över 1 000 meter höga. Stenar och små sjöar finns på många platser. Därför säger höjden mest.',
    TEXT('Ett vykort','Hej!','Vi bor i en stuga bredvid en liten sjö. Runt oss är det granskog. Det är stenigt i marken, så vi snubblar ibland.','I går gick vi upp till den högsta platsen i hela området. På skylten stod det 370 meter över havet. Därifrån såg vi bara skog, sjöar och en gammal gård.','Hälsningar från Malik')),
  V('I en dal slutar träden vid ungefär 900 meter. Vilken förklaring passar bäst med tabellen?', 'Högre upp är sommaren för kall för träden.',
    [['Högre upp är solen för stark för träden.','Titta på talen i tabellen. Blir det varmare eller kallare högre upp?'],['Längre ner är sommaren för kall för träden.','Var är det varmast enligt tabellen? Var växer träden?']],
    ['Vad händer med temperaturen när man går uppåt?','Jämför platsen vid 300 meter med platsen vid 1 100 meter.'],
    'Det blir kallare ju högre upp man kommer. Träd behöver en tillräckligt varm och lång sommar för att växa.',
    TABELL('Värmen i en fjälldal (skrivet för övningen)', ['Höjd','Medeltal i juli'], [['300 meter','14 grader'],['700 meter','11 grader'],['1 100 meter','8 grader']])),
  N('Marken på en ö höjer sig 5 millimeter varje år. Hur många centimeter höjer den sig på 40 år?', 20,
    [[200,'Så många millimeter är det. Hur många millimeter går det på en centimeter?'],[45,'Du har lagt ihop talen. Hur mycket blir 5 millimeter, 40 gånger?'],[2,'Du har kanske delat en gång för mycket. Hur många centimeter är 200 millimeter?']],
    ['Vilken enhet ska svaret ha?','Räkna först ut hur många millimeter det blir. Byt sedan till centimeter.'],
    '40 · 5 = 200 mm. Det går 10 mm på 1 cm. 200 / 10 = 20 cm.'),
  O('I norra Sverige kan en havsvik bli en sjö. Ordna händelserna.', ['Viken skiljs från havet och blir en sjö.','Marken under vikens öppning höjer sig.','Vattnet i sjön blir långsamt sött.','Öppningen mot havet blir smalare.'], 'BDAC',
    ['Vad är det som händer hela tiden med marken?','Kan vattnet bli sött medan havsvatten fortfarande rinner in?'],
    'Marken höjer sig (B). Då blir öppningen smalare (D). Till slut är viken en sjö (A). Regn och bäckar gör sedan vattnet sött (C).', 'Vad måste hända för att viken ska skiljas från havet?'),
  V('Oliver säger: ”Marken höjer sig för att isen under marken växer.” Vad har Oliver missat?', 'Isen är borta, och marken går sakta tillbaka.',
    [['Isen är kvar, men den ligger i fjällens dalar.','Inlandsisen försvann för nästan 10 000 år sedan. Vad gör marken utan tyngden?'],['Isen växer, men bara i södra Sverige.','Finns inlandsisen kvar i Sverige? Vad gör marken utan tyngden?']],
    ['Var låg isen, under eller ovanpå marken?','Tänk på en madrass när någon har rest sig.'],
    'Isen låg ovanpå marken och tryckte ner den. Den smälte för länge sedan. Marken är seg och höjer sig mycket långsamt.'),
  V('Vad stämmer för både fjällen och slätterna i Mellansvenska sänkan?', 'Isen har påverkat hur de ser ut.',
    [['Havet har täckt dem en gång.','Slätterna låg under vatten. Kunde havet nå upp till fjällens toppar?'],['Isen har slipat bort allt berg.','Titta på fjällen. Finns det berg kvar där?']],
    ['Vad låg över hela Sverige under istiden?','Pröva varje svar två gånger: först för fjällen, sedan för slätterna.'],
    'Isen slipade fjällen. Den tryckte också ner den låga marken, som blev havsbotten. Där samlades lera som nu är slätt.',
    TEXT('Från is till landskap','Inlandsisen låg över hela Sverige. I fjällen gled den genom dalarna och gjorde dem bredare.','När isen smälte täckte vatten den låga marken i mellersta Sverige. På botten samlades fin lera.','Sedan höjde sig marken. Den platta lerbottnen blev torrt land. Där finns i dag många åkrar.')),
  V('Isak säger: ”68 av 100 rutor i Sverige är skog. Då är det 68 rutor i varje län.” Vad är fel?', 'Länen är olika. Talet gäller hela landet.',
    [['Tabellen är fel. Alla län har lika mycket skog.','Jämför två av länen. Är talen lika?'],['Isak har läst fel. Det är 89 rutor i Sverige.','Vilken rad gäller talet 89? Vilken rad gäller hela Sverige?']],
    ['Vilken rad har Isak läst?','Jämför talet för hela Sverige med talen för länen.'],
    'Talet 68 gäller hela Sverige tillsammans. En del län har mer skog och andra har mindre. Gävleborgs län har 89 av 100.', SKOG)
];

omrade({ arskurs:'4', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak4-sveriges-landskap', spar:1, uppgift:S1[0] },
    { del:'geografi-ak4-sveriges-landskap', spar:1, uppgift:S1[6] },
    { del:'geografi-ak4-sveriges-landskap', spar:2, uppgift:S2[5] },
    { del:'geografi-ak4-sveriges-landskap', spar:2, uppgift:S2[7] },
    { del:'geografi-ak4-sveriges-landskap', spar:3, uppgift:S3[0] },
    { del:'geografi-ak4-sveriges-landskap', spar:3, uppgift:S3[2] }
  ],
  delar:{
    'geografi-ak4-sveriges-landskap':{
      titel:'Sveriges naturlandskap',
      forklaring:[
        'Ett [[naturlandskap]] är hur naturen ser ut i ett område. I nordväst finns [[fjäll]]. I resten av Norrland finns stora barrskogar och breda [[älvar|älv]] som rinner till havet.',
        'I Mellansvenska sänkan är marken låg. Där finns stora sjöar. Sydsvenska höglandet är högre, stenigt och har mycket skog. Längst i söder finns Skånes [[slätter|slätt]] med åkrar.',
        'För länge sedan låg en tjock [[inlandsis]] över hela Sverige. Den rörde sig sakta, slipade berg och bar med sig sten och grus. Blandningen som blev kvar kallas [[morän]]. En ensam stor sten kallas [[flyttblock]].',
        'Isen var så tung att den tryckte ner marken. När isen smälte började marken höja sig igen. Det kallas [[landhöjning]]. Den pågår fortfarande, mest i norr.'
      ],
      exempel:{ titel:'Exempel: läsa ett landskap', steg:[
        'Jag ser en bild. Jag vill veta vilket naturlandskap det är.',
        'Marken är kuperad. Det betyder att den har backar. Där växer gran och tall.',
        'Genom skogen rinner ett brett vatten med stark ström.',
        'Det är inte en slätt, för marken är inte platt. Det är inte högt uppe i fjällen, för där växer inga träd.',
        'Barrskog och en bred älv passar bäst med Norrlands skogar och älvar.'
      ] },
      ord:{
        'naturlandskap':'Hur naturen ser ut i ett område, till exempel berg, skog eller slätt.',
        'fjäll':'Höga berg, ofta över 1 000 meter. Högst upp växer inga träd.',
        'älv':'Ett stort och brett vatten som rinner till havet eller en stor sjö.',
        'slätt':'Platt land, ofta med åkrar.',
        'inlandsis':'En mycket tjock is som täcker ett helt land.',
        'morän':'En blandning av sten, grus, sand och lera som isen har lämnat.',
        'flyttblock':'En stor sten som isen har flyttat.',
        'landhöjning':'Marken höjer sig sakta sedan den tunga isen smälte.',
        'jordbruk':'Att odla växter och ha djur för att få mat.',
        'län':'En del av Sverige. Sverige har 21 län.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Jämför fjällen och Skånes slätter. Hur ser marken ut, och vad finns där? Förklara en skillnad. Skriv 3–5 meningar.',
        checklista:['Jag skriver hur marken ser ut på båda platserna.','Jag skriver vad som växer på båda platserna.','Jag förklarar en skillnad med ordet därför eller för.','Jag har skrivit 3–5 meningar.'],
        exempel:'I fjällen är marken hög. På slätten är den …',
        modell:{
          1:'I fjällen är marken hög. Högst upp växer inga träd, för där är det kallt. I Skåne är marken platt. Där växer raps och vete på stora åkrar.',
          2:'Fjällen är höga berg, men Skånes slätter är platta. Högst upp i fjällen växer bara gräs, mossa och låga buskar. Där är sommaren för kall och kort för träd. På slätten är det varmare och jorden är djup. Därför finns det stora åkrar där.',
          3:'Fjällen är höga och branta, medan Skånes slätter är låga och platta. Högt upp i fjällen är sommaren kort och kall. Därför växer där mest gräs, mossa och små buskar. På slätten är sommaren längre och jorden djup, så där odlar man vete och raps. En likhet är att inlandsisen har legat över båda platserna.'
        }
      }
    }
  } });
})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 4: Hållbar utveckling. Fakta kontrollerade 2026-12-25. */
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

/* En brunn i genomskärning: regn, mark, grundvatten och ett rör till huset */
const BRUNN = { figure:`<svg viewBox="0 0 300 230" role="img" aria-label="Ett hus och en brunn, sedda från sidan med marken uppskuren. A är ett moln med regn. B är det översta lagret jord och grus. C är ett lager längre ner, där det finns vatten mellan gruskornen. D är brunnen, ett rör som går från markytan ner till lager C. Ett smalare rör går från brunnen till huset.">
<path d="M40 48a13 13 0 0 1 4 -25a19 19 0 0 1 36 -3a15 15 0 0 1 11 28Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M50 58l-4 12M64 58l-4 12M78 58l-4 12M57 76l-4 12M71 76l-4 12" stroke="currentColor" stroke-width="1.8"/>
<rect x="4" y="160" width="292" height="64" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/><path d="M4 160H296" stroke="currentColor" stroke-width="1.6" stroke-dasharray="7 4"/><path d="M4 104H296M4 224H296" stroke="currentColor" stroke-width="2"/>
${[[20,176],[52,190],[92,174],[118,204],[190,180],[222,206],[258,178],[284,200],[36,212],[84,212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="currentColor" stroke-width="1.3"/>`).join('')}
${[[24,122],[46,144],[96,124],[118,146],[196,126],[232,142],[264,122],[286,146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="none" stroke="currentColor" stroke-width="1.3"/>`).join('')}
<rect x="146" y="92" width="20" height="104" fill="none" stroke="currentColor" stroke-width="2"/><path d="M141 92H171" stroke="currentColor" stroke-width="4"/><path d="M166 114H236V92" fill="none" stroke="currentColor" stroke-width="3"/>
<path d="M212 104V68L242 42L272 68V104" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><text x="242" y="84" text-anchor="middle">hus</text>
<text x="102" y="36" style="font-weight:700">A</text><text x="70" y="137" text-anchor="middle" style="font-weight:700">B</text><text x="70" y="202" text-anchor="middle" style="font-weight:700">C</text><text x="156" y="84" text-anchor="middle" style="font-weight:700">D</text></svg>` };
const ORTER = TABELL('Två orter (skrivet för övningen)', ['Ort','Vattnet tas från'], [['Kolvik','en stor sjö'],['Sandby','en brunn i en grusås']]);

const S1 = [
  V('En kommun hämtar sitt vatten från en stor sjö. Vad kallas sådant vatten?', 'Ytvatten',
    [['Grundvatten','Grundvatten finns nere i marken. Var finns vattnet i en sjö?'],['Avloppsvatten','Avloppsvatten är vatten som någon har använt. Har någon använt vattnet i sjön hemma?']],
    ['Finns sjöns vatten nere i marken eller ovanpå den?','Tänk på ordet yta. Var är en yta?'],
    'Vatten i sjöar och åar syns på ytan. Det kallas ytvatten.'),
  V('Vid vilken bokstav finns grundvattnet?', 'C',
    [['A','Där är vattnet i luften. Var finns vatten nere i marken?'],['B','Där är marken torrare. Hur långt ner måste röret gå för att nå vatten?']],
    ['Vart går röret i brunnen?','Följ röret D ner till dess slut. Vad finns det där?'],
    'Grundvatten är vatten som finns nere i marken, mellan sten och grus. Brunnen går ner till C för att nå det.', BRUNN),
  O('Tuvas hus har en egen brunn. Hur kommer regnet till kranen?', ['En pump tar upp vattnet genom brunnen.','Det regnar på marken.','Vattnet sipprar ner och blir grundvatten.'], 'BCA',
    ['Var är vattnet allra först?','Kan pumpen ta upp vatten som inte har kommit ner i marken än?'],
    'Först regnar det (B). Vattnet sipprar sakta ner i marken (C). Sedan kan pumpen ta upp det (A).', 'Var är vattnet innan det hamnar i marken?'),
  V('Amir sköljer en tallrik. Vattnet rinner ner i hålet i diskhon. Var hamnar det först?', 'I avloppsröret',
    [['I vattenledningen','Vattenledningen för rent vatten till huset. Vilket rör tar bort smutsigt vatten?'],['I grundvattnet','Grundvattnet finns långt ner i marken. Vad sitter under diskhon?']],
    ['Är vattnet rent eller smutsigt nu?','Det finns två sorters rör i ett hus. Det ena tar vatten in. Vad gör det andra?'],
    'Använt vatten rinner bort genom avloppet. Det är rör som för smutsigt vatten från huset.'),
  T('Rent vatten som går bra att dricka har ett eget namn. Vad kallas det?', 'dricksvatten', ['dricksvattnet','dricks vatten','kranvatten','dricksvatten.'],
    [['ytvatten','Ytvatten finns i sjöar och måste renas först. Vad kallas vattnet när det går att dricka?'],['grundvatten','Grundvatten finns i marken. Vad kallas vattnet när det går att dricka?']],
    ['Vad gör man med vattnet?','Ordet består av två delar. Den andra är vatten.'],
    'Vatten som är rent nog att dricka kallas dricksvatten.', 'Tänk på vad man gör med vattnet när man är törstig. Hur kan ordet börja?'),
  V('Ibrahim har sköljt morötter i en skål med vatten. Hur kan vattnet komma till nytta en gång till?', 'Ibrahim vattnar blommor med det.',
    [['Ibrahim häller ut det i diskhon.','Då rinner vattnet bort. Vem eller vad kan behöva vatten med lite jord i?'],['Ibrahim häller nytt vatten i skålen.','Då går det åt mer vatten. Hur kan det gamla vattnet användas?']],
    ['Vem behöver vatten som inte måste vara helt rent?','Vattnet är bara lite jordigt. Vad växer i jord?'],
    'Blommor klarar vatten med lite jord i. Då används samma vatten två gånger.'),
  V('Vart ska en använd våtservett?', 'I papperskorgen',
    [['I toaletten','Våtservetten löses inte upp som toalettpapper. Vad kan hända i rören?'],['I handfatet','Där är hålet smalt. Vad händer om servetten fastnar?']],
    ['Vad händer med en våtservett i vatten?','Den håller ihop länge. Var gör den ingen skada?'],
    'Våtservetter håller ihop i vatten och kan ge stopp i rören. I toaletten ska bara kiss, bajs och toalettpapper hamna.'),
  N('Titta på diagrammet. Hur många liter går det åt på 6 minuter?', 60,
    [[40,'Det är stapeln för 4 minuter. Vilken stapel visar 6 minuter?'],[80,'Det är stapeln för 8 minuter. Vilken stapel visar 6 minuter?'],[6,'Det är antalet minuter. Var på axeln slutar stapeln?']],
    ['Vilken stapel handlar om 6 minuter?','Följ stapelns slut rakt ner till talen.'],
    'Stapeln för 6 minuter slutar vid 60. Det går åt 60 liter.',
    STAPLAR('Så mycket vatten ger duschen', 'liter', 80, 20, [['4 minuter',40],['6 minuter',60],['8 minuter',80]])),
  V('En brunn har alltid ett tätt lock. Vad är ett viktigt skäl, förutom att ingen ska ramla i?', 'Smuts ska inte komma ner i vattnet.',
    [['Vattnet ska inte rinna uppåt ur brunnen.','Vattnet ligger längst ner i brunnen. Vad kan falla ner uppifrån?'],['Vattnet ska bli varmare i brunnen.','Vattnet i marken är kallt, och det är bra. Vad kan falla ner uppifrån?']],
    ['Vad ska man använda vattnet till?','Tänk på löv, djur och smuts vid brunnen. Vad gör locket?'],
    'Människor ska dricka vattnet. Locket hindrar smuts, löv och små djur från att hamna där.')
];
const S2 = [
  V('Grundvatten är ofta renare än vattnet i en sjö. Vad är en orsak?', 'Marken silar bort en del smuts.',
    [['Vattnet i marken är nytt varje dag.','Det tar lång tid för vatten att nå ner. Vad passerar det på vägen?'],['Kylan i marken tar bort all smuts.','Kyla tar inte bort smuts. Vad passerar vattnet på väg ner?']],
    ['Vad passerar vattnet på väg ner i marken?','Tänk på ett kaffefilter. Vad stannar i filtret?'],
    'Vattnet sipprar sakta genom sand och grus. Då fastnar en del smuts. Marken fungerar som en sil.'),
  V('En grusås är en lång kulle av sand och grus. Smuts hamnar i den stora sjön. Vilken ort måste genast ta reda på om dricksvattnet är säkert?', 'Kolvik',
    [['Sandby','Var hämtar Sandby sitt vatten enligt tabellen?'],['Båda orterna lika snabbt','Tar båda orterna vatten från sjön? Läs tabellen igen.']],
    ['Var hämtar varje ort sitt vatten?','Leta efter ordet sjö i tabellen.'],
    'Kolvik tar sitt vatten från sjön. Sandby tar vatten ur en brunn i en grusås, alltså grundvatten.', ORTER),
  N('En kran droppar. Varje dygn försvinner 5 liter vatten. Hur många liter blir det på en vecka?', 35,
    [[12,'Du har lagt ihop talen. Hur mycket blir 5 liter, sju gånger?'],[30,'Du är nära. Hur många dygn har en vecka?'],[25,'Räkna alla dagar, också helgen. Hur många dygn blir det?']],
    ['Hur många dygn är det på en vecka?','Hur mycket blir det på två dygn? Fortsätt så.'],
    'En vecka har 7 dygn. 7 · 5 = 35. Det blir 35 liter.'),
  V('Sommaren är torr. Kommunen säger att ingen får vattna gräset med kommunens vatten. Varför?', 'Vattnet ska räcka till det som är viktigast.',
    [['Gräset ska lära sig att leva utan vatten.','Beslutet handlar om människors behov. Vad behöver alla vatten till varje dag?'],['Vattnet är för smutsigt för gräset.','Man dricker samma vatten. Vad är problemet när det inte regnar?']],
    ['Vad händer med vattnet i marken och sjöarna när det inte regnar?','Jämför: Vad händer om gräset blir gult? Vad händer om ingen har dricksvatten?'],
    'När det är torrt finns det mindre vatten. Människor och djur måste ha dricksvatten. Gräset klarar sig ofta och blir grönt igen.'),
  O('Var tar vattnet vägen när Leila har sköljt händerna? Ett reningsverk är en plats där använt vatten görs renare.', ['Reningsverket tar bort det mesta av smutsen.','Vattnet rinner genom avloppsröret.','Vattnet rinner ner i hålet i handfatet.','Det renade vattnet släpps ut i havet.'], 'CBAD',
    ['Var är vattnet precis när Leila är klar?','Vad måste hända innan vattnet får rinna ut i havet?'],
    'Vattnet rinner ner i hålet (C) och genom avloppsröret (B). Reningsverket gör det renare (A). Sedan släpps det ut (D).', 'Var är vattnet först, i huset eller i reningsverket?'),
  V('Varmt stekfett hälls ner i diskhon varje dag. Vad kan hända i röret?', 'Fettet stelnar och kan ge stopp.',
    [['Fettet försvinner när det möter vatten.','Fett och vatten blandar sig dåligt. Vad händer med fett som blir kallt?'],['Fettet gör röret renare och halare.','Fettet är kladdigt. Vad händer med det när det blir kallt?']],
    ['Hur ser smör ut när det är varmt, och när det är kallt?','Röret i marken är kallt. Vad blir fettet där?'],
    'Kallt fett blir hårt och fastnar i röret. Lite mer fastnar varje gång. Det är bättre att torka ur stekpannan med papper.'),
  V('Så här används 100 liter vatten hemma. En kommun vill hjälpa folk att spara så mycket som möjligt. Vad ska kommunen börja med?', 'Kortare tid i duschen',
    [['Mindre vatten i matlagningen','Hur många av 100 liter går till mat och dryck? Finns det något större?'],['Toaletter som spolar mindre','Det sparar vatten. Men vilken rad i tabellen är störst?']],
    ['Var används det mest vatten?','Leta upp det största talet. Vilket förslag hör ihop med den raden?'],
    'Mest vatten går till att tvätta sig och duscha. Därför kan kortare tid i duschen ge störst skillnad.',
    TABELL('Av 100 liter vatten hemma (Svenskt Vatten 2026)', ['Till vad','Ungefär'], [['Tvätta sig och duscha','40 liter'],['Toaletten','20 liter'],['Mat och dryck','7 liter'],['Annat, till exempel tvätt och disk','33 liter']])),
  V('Nils duschar kortare. Då sparar Nils vatten. Vad mer sparar Nils?', 'Energi som värmer vattnet',
    [['Regn som faller över sjön','Det regnar lika mycket ändå. Vad behövs för att vattnet ska bli varmt?'],['Rör som går till huset','Rören är lika många. Vad behövs för att vattnet ska bli varmt?']],
    ['Vilken temperatur har vattnet i en skön dusch?','Vattnet är kallt när det kommer till huset. Vad måste hända sedan?'],
    'Vattnet är kallt från början. Det behövs energi för att värma det. Mindre varmvatten betyder mindre energi.'),
  V('Familjen Sahlin har en egen brunn. Vem ska se till att vattnet i den är säkert att dricka?', 'Familjen, som äger brunnen',
    [['Grannen, som bor närmast','Grannen använder inte brunnen. Vem äger den?'],['Ingen, för brunnsvatten är alltid rent','Marken silar bort en del. Men kan något ändå komma ner i en brunn?']],
    ['Vem äger brunnen?','Kommunen tar hand om sitt vattenverk. Vem tar hand om något man själv äger?'],
    'Den som har en egen brunn har själv ansvaret. Livsmedelsverket råder ägaren att testa vattnet minst vart tredje år.')
];
const S3 = [
  V('Kan vattnet i ett glas en gång ha varit i havet?', 'Ja, vatten går runt mellan hav, luft och land.',
    [['Nej, havet är salt och glaset har sött vatten.','Vad händer med saltet när havsvatten dunstar? Dunstar betyder att vattnet blir till ånga.'],['Nej, vattnet i kranen är nytt och oanvänt.','Tillverkas vatten i vattenverket? Var kom vattnet ifrån innan?']],
    ['Vart tar vattnet vägen när solen värmer havet?','Följ en droppe: hav, luft, moln. Vad händer sedan?'],
    'Vatten dunstar från havet, och saltet stannar kvar. Ångan blir moln och regn. Regnet rinner till sjöar och ner i marken.'),
  V('En skola har en odling. Klassen vill spara vatten men har inga pengar till det i år. Vilken idé ska klassen välja först?', 'Vattna på kvällen när det är svalt',
    [['Köpa en slang som bara droppar','Den idén sparar mest. Men vad står det i kolumnen Kostar?'],['Lägga ett täcke av löv på jorden','Den kostar inget. Finns det en till som är gratis men sparar mer?']],
    ['Vilka två saker måste idén klara?','Stryk först det som kostar pengar. Jämför sedan talen som är kvar.'],
    'Två idéer kostar inget. Av dem sparar kvällsvattning mest, 40 liter varje dag. På kvällen dunstar mindre vatten bort.',
    TABELL('Idéer för odlingen (skrivet för övningen)', ['Idé','Sparar per dag','Kostar'], [['Droppslang','60 liter','mycket'],['Vattna på kvällen','40 liter','inget'],['Löv på jorden','15 liter','inget']])),
  V('Tove säger: ”Vi har en stor sjö i kommunen. Då kan dricksvattnet aldrig ta slut.” Vad har Tove missat?', 'Vattenverket hinner bara rena en viss mängd.',
    [['Vattnet i sjön räcker bara till några få hus.','Sjön är stor. Vad måste hända med vattnet innan man kan dricka det?'],['Vattnet i sjön blir salt om man tar för mycket.','Sjöar i Sverige har sött vatten. Vad måste hända med vattnet innan man kan dricka det?']],
    ['Kan man dricka vattnet direkt ur sjön?','Vad händer med vattnet mellan sjön och kranen? Hur fort kan det gå?'],
    'Vattnet i sjön är inte färdigt dricksvatten. Vattenverket måste göra det rent, och det tar tid. Använder alla mycket samtidigt kan det bli brist.'),
  V('En gård ska gräva en ny brunn. Grundvattnet rinner sakta nerför backen, från norr till söder. Vilken plats är bäst för brunnen?', 'Norr om gödselhögen, högre upp',
    [['Söder om gödselhögen, längre ner','Åt vilket håll rinner grundvattnet? Vad kan det ta med sig dit?'],['Precis bredvid gödselhögen, på samma höjd','Hur nära är smutsen då? Vad händer när det regnar?']],
    ['Vad händer när regn rinner genom gödsel och ner i marken?','Rita backen. Rita en pil som visar åt vilket håll vattnet rinner.'],
    'Gödsel är bajs från djur. Regn kan ta med sig smuts ner till grundvattnet. Vattnet rinner söderut, så en brunn norr om högen är säkrare.'),
  N('En dusch ger 9 liter vatten i minuten. Rosa duschade förut 8 minuter varje dag. Nu duschar Rosa 6 minuter. Hur många liter sparar Rosa på en vecka?', 126,
    [[18,'Så mycket sparar Rosa på en dag. Hur många dagar är en vecka?'],[378,'Så mycket använder Rosa nu på en vecka. Hur mycket mindre är det än förut?'],[504,'Så mycket använde Rosa förut på en vecka. Hur mycket mindre är det nu?'],[14,'Så många minuter sparar Rosa på en vecka. Hur mycket vatten kommer på varje minut?']],
    ['Hur många minuter kortare är duschen nu?','Räkna först ut vad Rosa sparar på en dag. Gå sedan vidare till sju dagar.'],
    'Duschen är 8 − 6 = 2 minuter kortare. 2 · 9 = 18 liter på en dag. 7 · 18 = 126 liter på en vecka.'),
  V('En by leder bort mycket vatten från en å till sina åkrar. Längre ner längs ån ligger en annan by. Vad blir en trolig följd?', 'Byn längre ner får mindre vatten i ån.',
    [['Byn längre ner får mer vatten i ån.','Åt vilket håll rinner vattnet? Vad händer när en del tas bort på vägen?'],['Ingen by märker det, för ån fylls på.','Regnet fyller på ån. Men var tas vattnet bort, före eller efter den andra byn?']],
    ['Vilken by når vattnet först?','Tänk på ett sugrör med ett hål i mitten. Vad händer med vattnet efter hålet?'],
    'Vattnet når den första byn först. Det som tas där rinner inte vidare. Därför behöver byarna komma överens.'),
  O('Hur kan en torr vinter märkas nästa sommar? Ordna händelserna.', ['Brunnarna har lite vatten.','Det kommer lite regn och snö på vintern.','Lite vatten sipprar ner i marken.','Kommunen ber alla att vattna mindre.'], 'BCAD',
    ['Vad är den första orsaken i kedjan?','Fråga vid varje rad: Vad måste ha hänt innan?'],
    'Vintern är torr (B). Då når lite vatten ner i marken (C). Brunnarna får lite vatten (A). Därför ber kommunen folk att vattna mindre (D).', 'Vad fyller på vattnet i marken?'),
  V('Några elever gör affischer i Sverige. Vilken affisch har ett skäl som stämmer?', 'Spara vatten! Det krävs arbete och energi att göra det rent.',
    [['Spara vatten! Allt vatten i Sverige är snart slut.','Sverige har många sjöar och mycket regn. Vad är det då som kostar?'],['Spara vatten! Vatten som du använder försvinner för alltid.','Vart tar vattnet vägen efter reningsverket? Är det borta då?']],
    ['Vad måste hända med vattnet innan det kommer till kranen?','Pröva varje affisch: Är det som står där sant?'],
    'Sverige har mycket vatten, och vattnet går runt. Men att rena, pumpa och värma det kräver arbete och energi. Det är ett sant skäl.'),
  V('En kommun kan ta vatten både från en sjö och från marken. Varför är det klokt att ha båda?', 'Om det ena inte går att använda finns det andra.',
    [['Sjövatten och grundvatten måste alltid blandas.','Titta i tabellen. Kan var och en av dem användas ensam?'],['Då behöver kommunen inte rena vattnet från sjön.','Läs raden för sjön. Vad står det om rening?']],
    ['Vad kan gå fel med varje sorts vatten?','Läs kolumnen Problem. Händer samma problem på båda ställena samtidigt?'],
    'Sjön kan bli smutsig. Grundvattnet kan bli för lite när det är torrt. Har kommunen båda klarar den sig bättre om något händer.',
    TABELL('Två sorters vatten', ['Från','Rening','Problem'], [['Sjön','behövs mycket','kan bli smutsig'],['Marken','behövs ofta lite','kan ta slut vid torka']]))
];

omrade({ arskurs:'4', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak4-vattnet-vi-anvander', spar:1, uppgift:S1[1] },
    { del:'geografi-ak4-vattnet-vi-anvander', spar:1, uppgift:S1[3] },
    { del:'geografi-ak4-vattnet-vi-anvander', spar:2, uppgift:S2[0] },
    { del:'geografi-ak4-vattnet-vi-anvander', spar:2, uppgift:S2[6] },
    { del:'geografi-ak4-vattnet-vi-anvander', spar:3, uppgift:S3[1] },
    { del:'geografi-ak4-vattnet-vi-anvander', spar:3, uppgift:S3[2] }
  ],
  delar:{
    'geografi-ak4-vattnet-vi-anvander':{
      titel:'Vattnet vi använder',
      forklaring:[
        'Vattnet vi dricker kommer från naturen. Vatten i sjöar och åar kallas [[ytvatten]]. Vatten nere i marken kallas [[grundvatten]]. Regn och snö fyller på båda.',
        'I ett [[vattenverk]] görs vattnet rent. Sedan går det i [[vattenledningar|vattenledning]] till husen. En del hus har en egen [[brunn]].',
        'Använt vatten rinner bort genom [[avloppet|avlopp]] till ett [[reningsverk]]. Där blir det renare. Sedan släpps det ut i en å, en sjö eller havet.',
        'Sverige har mycket vatten. Men det behövs arbete och energi för att rena, pumpa och värma det. Vid torka kan vattnet också ta slut på en del platser. Därför är det bra att [[spara vatten]].'
      ],
      exempel:{ titel:'Exempel: slangen på kolonilotten', steg:[
        'Moa vattnar grönsaker med en slang. Det går åt mycket vatten.',
        'Jag undrar hur Moa kan använda mindre dricksvatten.',
        'Grönsakerna behöver vatten, men det måste inte vara renat.',
        'Moa kan samla regnvatten från taket i en tunna med lock.',
        'Då räcker dricksvattnet till annat, och regnet kommer till nytta.'
      ] },
      ord:{
        'ytvatten':'Vatten i sjöar, åar och älvar.',
        'grundvatten':'Vatten som finns nere i marken, mellan sten och grus.',
        'vattenverk':'En plats där vatten görs rent så att det går att dricka.',
        'vattenledning':'Rör som för rent vatten till husen.',
        'brunn':'Ett djupt hål eller rör ner till vattnet i marken.',
        'avlopp':'Rör som för bort använt vatten.',
        'reningsverk':'En plats där använt vatten görs renare innan det släpps ut.',
        'dricksvatten':'Vatten som är rent nog att dricka.',
        'spara vatten':'Att använda mindre vatten eller samma vatten två gånger.',
        'torka':'När det har regnat för lite under lång tid.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Ett hus har egen brunn. Ett annat hus får vatten från kommunen. Jämför hur vattnet kommer till kranen. Skriv 3–5 meningar.',
        checklista:['Jag skriver var vattnet kommer ifrån i båda husen.','Jag skriver vem som ser till att vattnet är rent.','Jag skriver en sak som är lika eller olika.','Jag har skrivit 3–5 meningar.'],
        exempel:'I huset med egen brunn kommer vattnet från …',
        modell:{
          1:'I det ena huset kommer vattnet från en brunn. De som bor där ser till att det är rent. I det andra huset kommer vattnet från en sjö. Där gör kommunens vattenverk vattnet rent.',
          2:'Huset med egen brunn får grundvatten. En pump tar upp vattnet, och ägaren testar om det är rent. Det andra huset får vatten från en sjö. Kommunens vattenverk renar det, och sedan går det i långa rör till kranen.',
          3:'Vattnet kommer från naturen till båda husen. I huset med brunn är det grundvatten som pumpas upp på gården. Ägaren har själv ansvar för att vattnet är bra. Det andra huset får vatten från en sjö, och kommunens vattenverk gör det rent. En skillnad är att brunnen kan få för lite vatten vid torka, medan en stor sjö ofta räcker längre.'
        }
      }
    }
  } });
})();
/* === SLUT: hallbar-utveckling === */
