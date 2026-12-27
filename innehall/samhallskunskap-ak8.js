/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: rattigheter-och-rattsskipning === */
/* Samhällskunskap åk 8: Rättigheter och rättsskipning. Fakta och lagar kontrollerade 2026-12-25. */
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

const VAGG = TEXT('Färgen på biblioteket (skriven för övningen)', 'En måndag är bibliotekets vägg full av färg. Birgitta, som arbetar där, anmäler det till polisen.',
  'Polisen pratar med Ahmed, som såg en person med ryggsäck sent på söndagen. En kamera i närheten visar samma person. Polisen misstänker Fredrik, 22 år.',
  '– Det var inte jag, säger Fredrik.', 'Åklagaren tycker att bevisen räcker, och det blir rättegång i tingsrätten. Domstolen kommer fram till att det var Fredrik. Fredrik ska betala böter. Dessutom ska Fredrik betala skadestånd till kommunen, som äger väggen.');
const SKOR = TEXT('Skorna som aldrig kom (skriven för övningen)', 'Femton personer köper skor i samma nätbutik. Alla betalar, men inga skor kommer. Kunderna anmäler butiken, och polisen utreder.',
  'Martin driver butiken. Martin misstänks för bedrägeri, alltså att ha lurat andra för att få pengar.', '– Jag tänkte skicka skorna, säger Martin i tingsrätten. Fabriken svek mig.',
  'Försvararen visar ett mejl. Där skriver fabriken att skorna är slut. Mejlet är från den 3 maj.', '– Titta på datumet, säger åklagaren. Alla femton kunder betalade efter den 3 maj. Butiken var öppen i två veckor till.',
  'Domstolen lyssnar på båda sidor. Den dömer Martin för bedrägeri. Martin ska också betala tillbaka till kunderna.', '– Jag tycker att domen är fel, säger Martin. Jag tänker överklaga.');
const MOTOR = TEXT('Kontot Ortens nytt (skriven för övningen)', 'I mars skriver kontot Ortens nytt: ”Nu är tjuven som tog båtklubbens motor fast!” Under texten finns en bild på Jennys hus. Fyrtio personer delar inlägget.',
  'I juni är det rättegång. Ett vittne har sett en röd bil vid klubben, och Jenny har en röd bil. Försvararen visar ett kvitto. Det visar att Jenny var i en annan stad den kvällen.',
  'Domstolen friar Jenny. Kontot Ortens nytt skriver ingenting om det.', 'I augusti står Jenny i kön på apoteket. En granne vänder sig om.', '– Var det inte du som tog motorn?',
  'Jenny ringer sin syster Åsa på vägen hem.', '– Jag är friad, säger Jenny. Men det verkar inte ha nått fram till alla.');

const D1 = [
  V('Ett vittne är en person som har sett eller hört något viktigt. Ahmed är vittne. Vad ska Ahmed göra i rättegången?', 'Berätta vad Ahmed såg',
    [['Avgöra om det var Fredrik','Vem kommer fram till det, enligt texten?'],['Försvara Fredrik mot åklagaren','Har Ahmed fått i uppgift att hjälpa Fredrik?']],
    ['Vad vet Ahmed som ingen annan vet?','Skilj på att berätta, att hjälpa och att döma.'],
    'Ett vittne berättar så noga det går och ska tala sanning. Vittnet behöver inte veta vem som är skyldig. Domstolen väger vittnets ord mot de andra bevisen.', VAGG),
  V('Böter betalas till staten. Skadestånd betalas till den som har drabbats av brottet. Vem får skadeståndet i texten?', 'Kommunen',
    [['Staten','Vilka pengar går till staten?'],['Ahmed','Har Ahmed fått något förstört?']],
    ['Vem har fått en utgift när väggen måste tvättas?','Leta efter vem som äger väggen.'],
    'Kommunen äger väggen och får skadeståndet. Böterna är straffet och går till staten. En person kan alltså få betala både böter och skadestånd för samma sak.', VAGG),
  V('Någon har tagit en gräsklippare. Polisen misstänker Lennart, men Lennart säger nej. Vem avgör om Lennart är skyldig?', 'Domstolen',
    [['Polisen','Vad är polisens uppgift: att utreda eller att döma?'],['Åklagaren','Åklagaren kan kräva att Lennart döms. Vem bestämmer om det blir så?']],
    ['Vem lyssnar på båda sidor innan den bestämmer sig?','Polisen samlar uppgifter, och åklagaren lägger fram bevis. Vem är kvar?'],
    'Bara en domstol kan döma någon som nekar. Fram till dess räknas Lennart som oskyldig. Det kallas oskuldspresumtion och gäller för alla.'),
  T('Den som har blivit utsatt för ett brott har ett särskilt namn i en rättegång. Vilket ord är det? Det börjar på måls…', 'målsägande', ['målsäganden','målsägare','en målsägande','malsagande'],
    [['vittne','Ett vittne har sett eller hört något. Vad kallas den som brottet har drabbat?'],['tilltalad','Den tilltalade är den som är åtalad. Vad kallas den som brottet har drabbat?'],['målsman','Målsman är ett äldre ord för vårdnadshavare. Vad heter den som har drabbats av ett brott?']],
    ['Är det den som är misstänkt, eller den som har drabbats?','Andra delen av ordet liknar ”säga”. Personen får säga vad den har varit med om.'],
    'Ordet är målsägande. Personen får berätta vad som har hänt och kan kräva skadestånd. Den som är orolig inför rättegången kan få hjälp av ett vittnesstöd, som är gratis.', 'Ordet börjar på måls och gäller den som har drabbats. Vilket ord är det?'),
  O('Ordna det som händer under en rättegång i tingsrätten.', ['Domstolen bestämmer hur domen ska bli.','Åklagaren säger vad den tilltalade är åtalad för.','Den tilltalade och vittnena blir förhörda.'], 'BCA',
    ['Vad måste alla i rummet veta först?','Domstolen kan inte bestämma sig innan den har lyssnat.'],
    'Först säger åklagaren vad saken gäller (B). Sedan kommer förhören (C). Sist bestämmer domstolen (A). Ordningen gör att alla får säga sitt innan någon döms.', 'Vad behöver domstolen ha hört innan den kan döma?'),
  V('Rebecka är åtalad för att ha tagit en jacka i en affär. Omar är Rebeckas försvarare. Vad är Omars uppgift?', 'Att se till att Rebeckas sida kommer fram',
    [['Att bestämma om Rebecka ska dömas','Vilka i rättssalen dömer?'],['Att bevisa att Rebecka tog jackan','Vem har till uppgift att visa det?']],
    ['Vem är det Omar ska hjälpa?','Tänk på vad ordet försvara betyder.'],
    'Försvararen är ofta advokat och hjälper den tilltalade. Omar granskar bevisen och ser till att Rebecka behandlas rätt. Försvararen behövs även om Rebecka har gjort det.'),
  V('I tingsrätten dömer oftast en domare och tre nämndemän. Domaren är jurist. Nämndemännen har andra yrken, till exempel lärare eller snickare. Varför är de med?', 'För att vanliga invånare ska vara med och döma',
    [['För att domaren ska slippa lyssna på alla vittnen','Vilka lyssnar under rättegången: bara några, eller alla fyra?'],['För att rättegången ska bli klar på kortare tid','Går det fortare när fler ska komma överens?']],
    ['Vad skiljer nämndemännen från domaren?','Tänk på vilka som finns i samhället och vilka som annars skulle bestämma ensamma.'],
    'Nämndemännen ger insyn och fler erfarenheter. Varje nämndeman har en egen röst, precis som domaren. Politikerna i kommunfullmäktige väljer nämndemännen till tingsrätten.'),
  N('Tingsrättens dom kommer den 4 mars. Den som inte är nöjd har tre veckor på sig att överklaga. Vilket datum i mars är den sista dagen?', 25,
    [[7,'Du har räknat tre dagar. Hur många dagar är tre veckor?'],[24,'Nära. Tre veckor efter en onsdag är också en onsdag. Räkna 7 dagar i taget. Var hamnar du?'],[18,'Det är två veckor. Hur många veckor har man på sig?']],
    ['Hur många dagar är tre veckor?','Hoppa en vecka i taget från den 4 mars.'],
    '3 · 7 = 21 och 4 + 21 = 25. Att överklaga är att be en högre domstol pröva målet. Både åklagaren och den som har dömts kan göra det.'),
  V('Ida har fått sin cykel stulen och tänker på det hela tiden. Ida har inte anmält det till polisen än. Vem ger gratis stöd till den som har drabbats av ett brott, även utan anmälan?', 'Brottsofferjouren',
    [['Tingsrätten','Vad gör en tingsrätt? Är den till för samtal om hur man mår?'],['Åklagaren','Vad arbetar åklagaren med, bevis eller samtal?']],
    ['Vem av dem har till uppgift att lyssna och ge stöd?','Titta på vilka ord som namnen är byggda av.'],
    'Brottsofferjouren har telefon 116 006. Där får också vittnen stöd, och anhöriga till den som har gjort ett brott. Unga kan även ringa Bris på 116 111 eller prata med en vuxen på skolan. Är det bråttom gäller 112.')
];
const D2 = [
  V('Vilken uppgift stöder mest att Martin lurade kunderna med flit?', 'Martin tog betalt fast skorna var slut.',
    [['Kunderna fick vänta länge på sina skor.','Kan en försening bero på något annat än att någon luras?'],['Butiken fanns bara på nätet, inte i stan.','Är det ovanligt eller fel att ha en butik på nätet?']],
    ['Vad visste Martin den 3 maj?','Jämför datumet på mejlet med när kunderna betalade.'],
    'Efter den 3 maj visste Martin att det inte fanns några skor. Ändå tog butiken emot pengar. Det talar emot att det var ett misstag. Mejlet blev alltså ett bevis för åklagaren.', SKOR),
  V('Martin döms trots försvararens arbete. Varför var försvararen ändå viktig?', 'Domstolen fick höra båda sidor före domen.',
    [['Kunderna får tillbaka sina pengar fortare.','Vem hjälper försvararen, kunderna eller Martin?'],['Åklagaren måste börja om från början.','Vad gjorde åklagaren när mejlet visades?']],
    ['Vad fick Martin möjlighet att göra?','Vad hade saknats i rättssalen om bara åklagaren hade talat?'],
    'En dom blir säkrare när bevisen har granskats från två håll. Det är en del av rättssäkerheten. Den gäller också den som till slut döms.', SKOR),
  V('Polisen har utrett ett klotter. Det enda beviset är ett vittne som ”kanske” kände igen Göran. Åklagaren läser utredningen. Vad händer troligen?', 'Åklagaren väljer att inte åtala Göran.',
    [['Åklagaren låter domstolen gissa vem det var.','Får en domstol döma på en gissning?'],['Åklagaren kräver att Göran visar sin oskuld.','Vem är det som måste bevisa något?']],
    ['Hur starka är bevisen?','Åtal väcks när bevisen räcker för en dom. Gör de det här?'],
    'Åtal betyder att åklagaren vill att domstolen dömer någon. Då måste bevisen räcka. Ett osäkert vittne gör inte det. Kommer det nya bevis kan ärendet öppnas igen.'),
  V('Per är åtalad för att ha tagit en släpkärra. Domstolen friar Per, för bevisen räcker inte. En granne säger: ”Då är det bevisat att Per inte gjorde det.” Vad har grannen missförstått?', 'Domen säger bara att brottet inte har bevisats.',
    [['Domen säger att ingen har tagit någon släpkärra.','Har domstolen prövat om kärran är borta, eller vem som tog den?'],['Domen säger att åklagaren har ljugit om Per.','Är svaga bevis samma sak som lögn?']],
    ['Vad måste åklagaren visa för att någon ska dömas?','Skilj på ”bevisat oskyldig” och ”inte bevisat skyldig”.'],
    'Domstolen prövar om brottet är bevisat utom rimligt tvivel. Annars ska personen frias och räknas som oskyldig. Per behöver alltså inte bevisa något.'),
  V('Tabellen visar vad som gäller i december 2026. Klara är 14 år och har klottrat på en mur. Vad händer troligen?', 'Socialtjänsten pratar med Klara och familjen.',
    [['Domstolen dömer Klara till ungdomstjänst.','Räknas klotter till de allvarligaste brotten? Vad gäller då för en 14-åring?'],['Ingen gör något, för Klara är under 15 år.','Vem tar över när en domstol inte kan döma?']],
    ['På vilken rad i tabellen finns Klara?','Titta på vilka brott en 14-åring kan dömas för. Hör klotter dit?'],
    'Klara kan inte dömas för klotter. Socialtjänsten tar reda på om Klara behöver stöd. Familjen kan ändå få betala skadestånd. Regeln för 14-åringar började gälla den 10 september 2026.',
    TABELL('Vem kan dömas?', ['Ålder','Vad gäller'], [['under 14 år','kan inte dömas'],['14 år','kan dömas bara för de allvarligaste brotten'],['15–17 år','kan dömas, ofta till särskilda påföljder för unga'],['från 18 år','kan dömas som vuxen']])),
  O('En dom kan prövas i flera domstolar. Ordna det som händer.', ['Hovrätten prövar målet och ändrar domen.','Tingsrätten dömer Sigrid för att ha stulit en båt.','Sigrid överklagar tingsrättens dom.','Riksåklagaren, landets högsta åklagare, överklagar hovrättens dom till Högsta domstolen.'], 'BCAD',
    ['Vilken domstol är först?','En överklagan kommer alltid efter en dom och före nästa domstol.'],
    'Tingsrätten dömer (B), Sigrid överklagar (C) och hovrätten prövar (A). Sedan överklagar riksåklagaren (D). Högsta domstolen tar bara upp en liten del av målen. Det är oftast sådana som blir viktiga för framtiden.', 'Vilken dom kommer först? Vad måste någon göra för att nästa domstol ska pröva målet?'),
  V('En 16-åring som döms för en stöld får ofta ungdomstjänst, alltså arbete utan lön. En vuxen kan få en annan påföljd för samma sak. Vilken tanke ligger bakom?', 'Unga ska få stöd att ändra riktning.',
    [['Unga ska slippa ansvar för det de gör.','Är ungdomstjänst att slippa ansvar?'],['Unga ska få längre straff än vuxna.','Tyder ungdomstjänst på det?']],
    ['Vad kan en 16-åring lära sig av att arbeta?','Tänk på att en ung person har hela vuxenlivet framför sig.'],
    'Den som är ung tar ansvar men ska också få en väg vidare. Den som har gjort fel är en person som kan ändra sig. Därför finns särskilda påföljder för unga.'),
  N('En nätbutik har lurat 15 kunder på 900 kronor var. Ägaren döms att betala tillbaka allt. Hittills har 6 kunder fått sina pengar. Hur många kronor ska ägaren fortfarande betala?', 8100,
    [[13500,'Det är summan för alla 15. Hur många har redan fått sina pengar?'],[5400,'Det är det som är betalt. Hur mycket är kvar?'],[9,'Det är antalet kunder som väntar. Hur mycket ska var och en ha?']],
    ['Hur många kunder väntar fortfarande?','Räkna ut antalet kunder som är kvar och sedan summan.'],
    '15 − 6 = 9 kunder, och 9 · 900 = 8 100 kronor. Kan den dömda inte betala finns ibland en försäkring. Målsäganden kan också få hjälp av Kronofogden.'),
  V('Domaren Stig ska döma i ett mål om en stulen traktor. Stig är bror till den som äger traktorn. Vad bör hända?', 'En annan domare tar över målet.',
    [['Stig dömer men berättar inget.','Kan den tilltalade lita på domen om det kommer fram?'],['Stig dömer ensam, utan nämndemän.','Blir Stig mer opartisk av att vara ensam?']],
    ['Kan man lita på att Stig behandlar båda sidor lika?','En domstol ska vara opartisk, alltså inte stå på någons sida.'],
    'Även om Stig försöker vara rättvis kan andra tvivla på domen. Den som är nära någon i målet får inte döma. Det skyddar både den tilltalade och målsäganden.')
];
const D3 = [
  V('Vilken princip i rättssäkerheten struntade kontot i när det skrev i mars?', 'Man är oskyldig tills en domstol har dömt.',
    [['Man har rätt att få en dom prövad igen.','Fanns det någon dom i mars?'],['Man har rätt att få hjälp av en försvarare.','Handlar inlägget om vem som hjälper Jenny?']],
    ['Vad kallar kontot Jenny? Vad var bestämt då?','Jämför datumet för inlägget med datumet för rättegången.'],
    'Kontot skrev ”tjuven” tre månader före rättegången. Då var Jenny bara misstänkt. Principen heter oskuldspresumtion. Den gäller domstolar, men den är också klok för den som skriver på nätet.', MOTOR),
  V('Vad visar händelsen på apoteket?', 'En anklagelse kan leva kvar efter att någon har friats.',
    [['En friande dom gäller bara under en kort tid.','Har domen ändrats mellan juni och augusti?'],['En granne kan göra en domstols beslut ogiltigt.','Vad är det grannen saknar: makt eller information?']],
    ['Vad vet grannen, och vad vet grannen inte?','Tänk på vad kontot skrev i mars och vad det skrev i juni.'],
    'Fyrtio personer delade inlägget, men kontot berättade aldrig att Jenny blev friad. Därför är Jenny fortfarande ”tjuven” för en del. Den som blir uthängd kan få stöd av en vuxen, Bris eller Brottsofferjouren.', MOTOR),
  V('En gammal princip säger: ”Det är bättre att skyldiga går fria än att en oskyldig döms.” Vilken regel i en rättegång bygger på samma tanke?', 'Ingen döms om det finns en annan rimlig förklaring.',
    [['Böterna ska betalas till staten och inte till den som har drabbats.','Skyddar det den som är oskyldig?'],['Domaren och nämndemännen ska ha var sin röst.','Säger det något om hur starka bevisen måste vara?']],
    ['Vilket misstag vill principen helst undvika?','Leta efter en regel som minskar risken att döma av misstag. Vad kräver den?'],
    'Brottet ska vara bevisat utom rimligt tvivel. Finns det ett sådant tvivel ska den tilltalade frias. Priset är att en del skyldiga inte döms. Samhället har valt det för att skydda alla mot felaktiga domar.'),
  V('Tabellen jämför två påhittade länder. I land A döms nästan alla som regeringen ogillar. Vilken rad förklarar det bäst?', 'Raden om domare',
    [['Raden om lagen','Är de två rutorna på den raden olika?'],['Raden om åhörare','Kan öppna dörrar hindra att en domare får sparken?']],
    ['På vilka rader skiljer sig länderna?','Tänk på vad en domare i land A riskerar.'],
    'Lagen är lika sträng i båda länderna. Men domare i land A kan förlora arbetet om de friar fel person. Oberoende domstolar är därför en viktig del av en demokrati.',
    TABELL('Två länder', ['','Land A','Land B'], [['Lagen','stöld är brott','stöld är brott'],['Domare','kan avskedas av regeringen','kan inte avskedas för en dom'],['Åhörare','får komma in','får komma in']])),
  V('En rättegång är oftast öppen, så att vem som helst får sitta och lyssna. Vilket är det viktigaste skälet till det?', 'Alla kan se om domstolen följer reglerna.',
    [['Åhörarna kan hjälpa till att bestämma domen.','Vilka dömer i tingsrätten? Hör åhörarna, de som lyssnar, dit?'],['Den tilltalade ska skämmas inför andra.','Vad räknas den tilltalade som innan domen har kommit?']],
    ['Vad kan hända i en domstol som ingen får se in i?','Tänk på vem som ska kunna lita på domen: bara de som är där eller hela samhället?'],
    'När rättegången är öppen kan invånare och journalister granska domstolen. Det hör till rättssäkerheten. Ibland stänger domstolen dörrarna, till exempel för att skydda en ung person eller någons privatliv.'),
  V('Tabellen visar två vittnen till samma stöld av en moped. Vems uppgifter bör väga tyngst?', 'Vittne 1, som stod nära och hördes snabbt',
    [['Vittne 2, som hann läsa på om händelsen','Vad kan hända med minnet när man läser vad andra säger?'],['Båda lika mycket, för båda var på platsen','Hade de lika bra möjlighet att se?']],
    ['Vad gör ett minne säkrare, och vad gör det osäkrare?','Jämför rad för rad. Vem har bäst läge på varje rad?'],
    'Vittne 1 såg bättre och hördes innan minnet hade påverkats. Vittne 2 kan vara helt ärlig och ändå blanda ihop det sedda med det lästa. Därför granskar domstolen hur en uppgift har kommit till.',
    TABELL('Två vittnen (skrivet för övningen)', ['','Vittne 1','Vittne 2'], [['Avstånd','6 meter','70 meter'],['Ljus','gatlampa','mörkt'],['Förhör','samma kväll','efter två månader'],['Läst om stölden','nej','ja, på nätet']])),
  V('Robin dömdes för stöld som 17-åring och gjorde klart sin ungdomstjänst. Nu är Robin 22 och har fått arbete i en cykelaffär. En kollega säger: ”En tjuv är alltid en tjuv.” Vilket svar möter kollegan bäst?', '”Robin har tagit sitt straff och kan ha ändrat sig.”',
    [['”Robin har egentligen aldrig gjort något fel.”','Stämmer det med domen?'],['”Robin borde ha fått en helt annan påföljd.”','Säger det något om vem Robin är i dag?']],
    ['Vilket ord i kollegans mening är problemet?','Kollegan säger ”alltid”. Vad har hänt sedan Robin var 17?'],
    'Domen gällde en handling, inte hela människan. Påföljden är genomförd. Svaret döljer inte brottet men säger emot att det bestämmer allt som kommer sedan.'),
  O('Orden visar hur mycket som har prövats. Ordna från det som har prövats minst till det som har prövats mest.', ['En domstol har dömt Nils.','Polisen misstänker Nils efter några förhör.','Åklagaren har åtalat Nils efter hela utredningen.','Någon skriver på nätet att det var Nils.'], 'DBCA',
    ['Vem har kontrollerat något i varje rad?','Åklagaren bestämmer sig när polisens utredning är klar. Vem kommer efter åklagaren?'],
    'Ett påstående på nätet är inte prövat alls (D). Polisen har börjat utreda (B), och åklagaren har läst allt (C). Domstolen har hört båda sidor (A). Orden misstänkt, åtalad och dömd betyder alltså olika saker.', 'Vilken rad bygger på minst kontroll, och i vilken har båda sidor fått tala?'),
  V('Lena är försvarare åt en person som har erkänt en stöld i en affär. En åhörare undrar varför Lena behövs när allt redan är klart. Vilket är det bästa svaret?', 'Erkännandet ska granskas, och påföljden ska bli rättvis.',
    [['Lena ska få domstolen att glömma att personen har erkänt.','Får en försvarare dölja det som redan är sagt?'],['Lena ska ta över arbetet från åklagaren i slutet.','Kan samma person både åtala och försvara?']],
    ['Vad är kvar att bestämma när någon har erkänt?','Tänk på om ett erkännande alltid stämmer och på vad som händer sedan.'],
    'Det händer att någon erkänner något den inte har gjort. Dessutom ska domstolen välja påföljd. Försvararen ser till att allt som talar för personen också kommer fram.')
];

omrade({ arskurs:8, amne:'samhallskunskap', omrade:'rattigheter-och-rattsskipning', namn:'Rättigheter och rättsskipning',
  vadKanDu:[
    { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:1, uppgift:D1[2] }, { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:1, uppgift:D1[5] },
    { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:2, uppgift:D2[2] }, { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:2, uppgift:D2[3] },
    { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:3, uppgift:D3[2] }, { del:'samhallskunskap-ak8-fran-brott-till-dom', spar:3, uppgift:D3[8] }
  ],
  delar:{
    'samhallskunskap-ak8-fran-brott-till-dom': {
      titel:'Från brott till dom',
      forklaring:[
        'När ett brott anmäls gör polisen en utredning, en [[förundersökning]]. [[Åklagaren|åklagare]] bestämmer om bevisen räcker för [[åtal]]. Då blir det rättegång i [[tingsrätten]]. Där dömer oftast en domare och tre [[nämndemän]].',
        'Den som är åtalad kallas [[tilltalad]] och har rätt till en [[försvarare]]. Den som har drabbats kallas [[målsägande]]. Alla räknas som oskyldiga tills en domstol har dömt. Det kallas [[oskuldspresumtion]]. Åklagaren ska bevisa brottet. Den som är missnöjd med domen kan [[överklaga]]. Allt detta hör till [[rättssäkerhet]].',
        'Den som döms får en [[påföljd]], till exempel böter. Huvudregeln är att den som var under 15 år när brottet begicks inte kan dömas. Men sedan den 10 september 2026 kan en 14-åring dömas för vissa allvarliga brott. Det undantaget gäller i fem år. Unga får ofta särskilda påföljder.',
        'Har du eller någon du känner drabbats av ett brott? Prata med en vuxen du litar på. Brottsofferjouren har 116 006 och Bris 116 111. De lyssnar också om någon i familjen är misstänkt eller dömd. Ring 112 när det är bråttom.'
      ],
      exempel:{ titel:'Exempel: Vem gör vad?', steg:[
        'En dator försvinner från ett kontor. Chefen anmäler det till polisen.',
        'Fråga: Vem samlar bevis? Polisen, i förundersökningen.',
        'Fråga: Vem bestämmer om det blir åtal? Åklagaren.',
        'Fråga: Vem avgör om den tilltalade är skyldig? Domstolen, efter att ha hört båda sidor.',
        'Tre olika delar gör alltså tre olika saker. Då kan de kontrollera varandra.'] },
      ord:{ 'utom rimligt tvivel':'När det inte finns någon annan rimlig förklaring än att den tilltalade är skyldig.', 'förundersökning':'Utredningen av ett misstänkt brott. Polisen eller en åklagare leder den.', 'åklagare':'Den som bestämmer om åtal och ska bevisa brottet i rättegången.', 'åtal':'När åklagaren begär att en domstol ska pröva om någon är skyldig.', 'tingsrätten':'Den domstol som prövar ett brott först.',
        'nämndemän':'Invånare som dömer tillsammans med domaren men inte är jurister.', 'tilltalad':'Den som är åtalad för ett brott.', 'försvarare':'Den som hjälper den tilltalade, ofta en advokat.', 'målsägande':'Den som har blivit utsatt för ett brott.', 'vittne':'Den som har sett eller hört något viktigt och berättar det i rätten.',
        'oskuldspresumtion':'Att alla räknas som oskyldiga tills en domstol har dömt.', 'överklaga':'Att be en högre domstol pröva en dom igen.', 'rättssäkerhet':'Att alla behandlas lika och rättvist av lagen, med regler som är kända i förväg.', 'påföljd':'Det en domstol bestämmer att den dömda ska få, till exempel böter.',
        'böter':'Pengar som den dömda betalar till staten.', 'skadestånd':'Pengar som den dömda betalar till den som har drabbats.', 'hovrätten':'Domstolen som prövar mål som har överklagats från tingsrätten.', 'ungdomstjänst':'Påföljd för unga: arbete utan lön och samtal.', 'fria':'Att en domstol beslutar att någon inte ska dömas.', 'socialtjänsten':'Den del av kommunen som ger stöd till barn, unga och familjer.', 'opartisk':'Att inte stå på någons sida.', 'jurist':'Person som är utbildad i lagar.' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{
        uppgift:'Någon föreslår: ”Låt polisen utreda, åtala och döma. Då går allt fortare.” Skriv ett svar som förklarar varför polis, åklagare och domstol har olika uppgifter. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad polis, åklagare och domstol gör.','Jag ger minst ett skäl för att uppgifterna är delade.','Jag använder ordet rättssäkerhet eller oskuldspresumtion och förklarar det.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det kanske skulle gå fortare, men … Polisen har till uppgift att … Om samma personer också dömer …',
        modell:{
          1:'Det kanske går fortare, men det blir inte säkrare. Polisen utreder vad som har hänt. Åklagaren bestämmer om bevisen räcker för åtal. Domstolen lyssnar på båda sidor och dömer. Om polisen gjorde allt skulle ingen annan upptäcka ett misstag. Rättssäkerhet betyder att alla ska behandlas lika och rättvist, och då behövs flera som kontrollerar.',
          2:'Förslaget sparar kanske tid, men det tar bort viktiga kontroller. Polisen samlar bevis i en förundersökning. Åklagaren läser utredningen och avgör om den räcker för åtal. Domstolen har inte varit med och utrett, och därför kan den lyssna på båda sidor. Om polisen också dömde kunde den vilja få rätt i sin egen misstanke. Då blir oskuldspresumtionen svag, alltså att man är oskyldig tills en domstol har dömt. Det är bättre att vänta lite på en dom som går att lita på.',
          3:'Det stämmer att en enda myndighet kunde arbeta snabbare. Men uppgifterna är delade av ett skäl: varje steg granskar det förra. Polisen utreder, åklagaren prövar om bevisen håller, och domstolen dömer. Den som har letat efter en misstänkt i flera månader kan börja se allt som bevis. En domstol som är ny i saken upptäcker fler luckor. Det är viktigt för rättssäkerheten, alltså att alla behandlas lika och rättvist. Delningen skyddar den som är oskyldig, men också den som har drabbats. En dom på svaga bevis kan nämligen betyda att den skyldiga går fri.' } }
    }
  }
});
})();
/* === SLUT: rattigheter-och-rattsskipning === */

/* === OMRÅDE: beslutsfattande-och-politiska-ideer === */
/* Samhällskunskap åk 8: Beslutsfattande och politiska idéer. Fakta kontrollerade 2026-12-25. */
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

const TORG = TEXT('Torget i Lillby (skriven för övningen)', 'Tre invånare i den påhittade kommunen Lillby talar om torget.',
  '– Låt var och en öppna en butik där utan en massa tillstånd, säger Agnes. Människor vet själva vad de vill sälja och köpa.',
  '– Torget ska se ut som det alltid har gjort, säger Bashir. Det har fungerat i hundra år. Ändra lite i taget om något måste ändras.',
  '– Kommunen ska bygga ett hus där alla får vara utan att betala, säger Cecilia. Då blir torget till för alla, inte bara för den som har pengar.',
  'I september är det val. Alla tre tänker rösta.');
const BUSS = TEXT('Ska bussen vara gratis? (skriven för övningen)', 'Tre påhittade partier debatterar i den påhittade kommunen Strandvik.',
  '– Gör bussen gratis för alla, säger Parti A. Då kan alla ta sig till arbete och skola, oavsett hur mycket pengar de har. Vi betalar den tillsammans genom skatten.',
  '– Då betalar även den som aldrig åker, säger Parti B. Låt människor behålla mer av sin lön och själva välja hur de vill resa.',
  '– Bussen har fungerat med biljetter i femtio år, säger Parti C. Pröva med en linje först. Om det går bra kan vi fortsätta.',
  'En åhörare räcker upp handen.', '– Alla tre säger att de vill Strandviks bästa. Hur kan ni då vara så oense?');
const TRYGG = TEXT('Fyra tal om trygghet (skrivna för övningen)', 'Fyra påhittade partier håller tal i ett påhittat land. Alla använder ordet trygghet.',
  'Parti A: ”Trygghet är att veta att vården finns, vad man än tjänar. Den betalar vi tillsammans.”',
  'Parti B: ”Trygghet är att själv få bestämma över sitt liv, sin lön och sina åsikter.”',
  'Parti C: ”Trygghet är att det mesta är sig likt: familjen, föreningen och lagarna vi har prövat länge.”',
  'Parti D: ”Trygghet är att slippa bråk. Därför ska vårt parti styra utan fler val och stänga de tidningar som klagar.”',
  'Publiken applåderar efter varje tal. Efteråt säger en person: ”De tycker ju samma sak, alla fyra.”');

const P1 = [
  V('Konservatism är idén att bevara det som fungerar och ändra försiktigt. Vem i texten låter mest konservativ?', 'Bashir',
    [['Agnes','Vill Agnes bevara reglerna för torget eller ta bort dem?'],['Cecilia','Vill Cecilia ha torget som förut eller bygga något nytt?']],
    ['Vem talar om hur det har varit tidigare?','Leta efter orden ”alltid” och ”lite i taget”.'],
    'Bashir vill behålla torget och ändra i små steg. Det är en konservativ tanke. En enda åsikt säger ändå inte allt om en människa.', TORG),
  V('Vad verkar vara viktigast för Cecilia?', 'Att alla kan vara med, oavsett pengar',
    [['Att butikerna får sälja vad de vill','Vem i texten talar om att sälja och köpa?'],['Att torget ser ut som för hundra år sedan','Vem i texten talar om hur det alltid har sett ut?']],
    ['Vem ska få vara i huset, enligt Cecilia?','Läs det Cecilia säger efter ordet ”då”.'],
    'Cecilia talar om jämlikhet, alltså att alla ska ha lika goda möjligheter. Den tanken är central i socialismen. Också andra idéer kan vilja ha ett sådant hus, men av andra skäl.', TORG),
  T('Liberalism, konservatism och socialism är exempel på samma sak: en samling idéer om hur samhället bör vara. Vad är ämnesordet för en sådan samling idéer? Det börjar på ideo…', 'ideologi', ['ideologier','en ideologi','idéologi','ideologin','idiologi'],
    [['parti','Ett parti är en grupp som ställer upp i val. Vad heter idéerna som partiet kan bygga på?'],['demokrati','Demokrati är ett sätt att styra. Vad heter en samling idéer om samhället?']],
    ['Vilket kortare ord känner du igen i början?','Slutet är detsamma som i biologi och geologi.'],
    'Ordet är ideologi. En ideologi beskriver hur samhället är, hur det borde vara och hur man kommer dit. Partier kan blanda idéer från flera ideologier.', 'Ordet börjar på ideo och slutar som biologi. Vilket är det?'),
  V('I liberalismen är individens frihet det viktigaste. Vilket förslag passar bäst med den idén?', 'Låt varje familj välja skola själv.',
    [['Låt skolan se ut som den gjorde förr.','Handlar det om att välja, eller om att bevara?'],['Låt alla skolor få exakt samma pengar.','Handlar det om frihet, eller om jämlikhet?']],
    ['I vilket förslag bestämmer den enskilda människan mest?','Leta efter ett förslag om egna val.'],
    'Eget val är en liberal tanke. Kritiker frågar om alla har lika goda möjligheter att välja. Liberaler kan svara att staten ska ge alla en god utbildning.'),
  N('Ett påhittat land har 40 platser i parlamentet. Parti A får 18, Parti B får 9 och Parti C får 13. A och B går ihop och röstar ja till en lag. C röstar nej. Med hur många röster vinner ja-sidan?', 14,
    [[27,'Det är alla som röstar ja. Hur många fler är de än nej-sidan?'],[5,'Du har bara räknat med Parti A. Vilka fler röstar ja?'],[4,'Du har jämfört Parti C med Parti B. Vilka två partier röstar ja tillsammans?']],
    ['Hur många röstar ja?','Lägg ihop A och B. Jämför sedan med C.'],
    '18 + 9 = 27 och 27 − 13 = 14. Partier med olika idéer behöver ofta komma överens. Det kallas att kompromissa.'),
  V('Agnes, Bashir och Cecilia i texten vill olika saker. Vad har de ändå gemensamt?', 'De vill avgöra frågan genom val.',
    [['De vill att kommunen ska bygga ett hus.','Vem är det som föreslår huset?'],['De vill ta bort regler på torget.','Vem är det som vill ha färre tillstånd?']],
    ['Vad gör alla tre i september?','Leta efter en mening som gäller alla tre.'],
    'De tycker olika men tänker rösta. I en demokrati löser man oenighet genom samtal och val. Så kan olika politiska idéer leva sida vid sida.', TORG),
  V('Solidaritet är ett viktigt ord i socialismen. Det betyder att man ställer upp för varandra, också för dem man inte känner. Vad är ett exempel?', 'Alla betalar skatt till vården, även den som är frisk.',
    [['Var och en sparar till sin egen vård om den blir sjuk.','Ställer man upp för andra då?'],['Vården arbetar på samma sätt som för femtio år sedan.','Handlar det om att hjälpa, eller om att bevara?']],
    ['Vem har nytta av pengarna i varje exempel?','Leta efter ett exempel där man hjälper någon man inte känner.'],
    'Den friska betalar för den som är sjuk just nu. Senare kan det vara tvärtom. Också många liberaler och konservativa vill ha gemensam vård, men de kan betona andra skäl.'),
  O('Politiska idéer växer fram när samhället ändras. Ordna det som hände, från äldst till yngst.', ['Gröna idéer om miljön blir vanliga i politiken på 1900-talets andra hälft.','Tänkare på 1700-talet kräver mer frihet från kungens makt.','Arbetare i 1800-talets fabriker går samman och kräver bättre villkor.'], 'BCA',
    ['Vilka århundraden står i raderna?','1700-talet är åren 1700–1799. Vad kommer sedan?'],
    'Kraven på frihet (B) hör till liberalismens början, och arbetarnas krav (C) till socialismens. De gröna idéerna (A) blev stora senare. Nya problem ger ofta nya politiska idéer.', 'Vilket århundrade hör varje rad till?'),
  V('Alla politiska idéer får kritik. Konservatismen vill bevara det som fungerar och ändra försiktigt. Vilken kritik får den ofta?', 'Den kan låta orättvisor leva kvar för länge.',
    [['Den vill ändra allt i samhället på en gång.','Vad säger konservatismen om snabba ändringar?'],['Den tycker att gamla vanor är värdelösa.','Vad vill konservatismen göra med det som har fungerat?']],
    ['Vad kan hända med något orättvist om man ändrar långsamt?','Kritiken måste passa ihop med det idén verkligen säger.'],
    'Den som väntar kan bevara även det som är dåligt. Konservativa kan svara att snabba ändringar ofta får följder som ingen har tänkt på. Också liberalism och socialism får kritik.')
];
const P2 = [
  V('Vad är det konservativa i det Parti C säger?', 'Att pröva i liten skala innan man ändrar allt',
    [['Att den som åker buss ska betala sin egen resa','Säger C att biljetterna är viktigast för rättvisans skull?'],['Att alla ska kunna åka, hur lite de än tjänar','Vilket parti har det som sitt skäl?']],
    ['Hur vill Parti C att en förändring ska gå till?','Läs vad C säger om en linje.'],
    'C säger inte nej utan vill gå fram steg för steg. Tanken är att det som har fungerat länge är värt försiktighet. Kritiker kan säga att förändringen då tar för lång tid.', BUSS),
  V('Varför kan partierna vara så oense, fast alla vill Strandviks bästa?', 'De tycker att olika värden är viktigast.',
    [['De har fått olika uppgifter om vad bussen kostar.','Tvistar de om några siffror?'],['De bryr sig egentligen inte om bussen.','Vad ägnar de debatten åt?']],
    ['Vad är viktigast för A, för B och för C?','Skriv ett ord för varje parti, till exempel frihet. Är orden samma?'],
    'A betonar jämlikhet, B frihet och C försiktighet. Ett värde är något man tycker är viktigt. När värdena krockar räcker det inte att bara räkna på vad bussen kostar.', BUSS),
  V('Liberaler är oense om vad frihet kräver. Ayla säger: ”Alla får ta körkort. Men om kursen är för dyr är friheten bara på papper.” Vad menar Ayla?', 'Frihet kräver också en verklig möjlighet.',
    [['Frihet är att få göra allt utan regler.','Säger Ayla att reglerna för körkort ska bort?'],['Frihet är mindre viktig än pengar.','Är det friheten eller hindret som Ayla klagar på?']],
    ['Vad hindrar den som inte har råd?','Skilj på att något är tillåtet och att det går att göra.'],
    'Ayla skiljer på frihet från förbud och frihet att kunna göra något. En del liberaler vill därför att staten hjälper till. Andra menar att staten då bestämmer för mycket.'),
  V('En kritiker säger om socialismen: ”Om alla får lika mycket slutar folk att anstränga sig.” Vilket svar skulle en socialist kunna ge?', '”Trygga människor vågar pröva och arbetar bättre.”',
    [['”Nej, för var och en måste få välja helt själv.”','Vilken ideologi sätter den egna friheten först?'],['”Nej, för vi har delat lika här i alla tider.”','Vilken ideologi stöder sig mest på det som har varit?']],
    ['Vad är viktigast för en socialist?','Svaret ska möta kritiken om ansträngning och passa med jämlikhet.'],
    'Socialisten kan mena att trygghet ger arbetslust. Dessutom vill många socialister minska skillnader, inte ta bort dem helt. Vem som har rätt är en fråga man kan diskutera och undersöka.'),
  N('I en påhittad kommun röstar 95 politiker om en ny idrottshall. 44 röstar nej, och ingen avstår. Med hur många röster vinner ja-sidan?', 7,
    [[51,'Det är antalet som röstar ja. Hur många fler är de än nej-sidan?'],[44,'Det är nej-rösterna. Hur många röstar ja?'],[6,'Räkna ut antalet ja en gång till. Vad är 95 − 44?']],
    ['Hur många röstar ja?','Räkna först ut ja-rösterna. Ta sedan bort nej-rösterna.'],
    '95 − 44 = 51 och 51 − 44 = 7. Förslaget går igenom fast nästan hälften är emot. Därför är det viktigt att även den mindre sidan får tala.'),
  O('En kommun ska bestämma om en musikskola. Ordna det som händer.', ['Politikerna röstar, och förslaget går igenom.','Föräldrar och unga skriver till politikerna att musikskolan saknas.','Partierna lägger fram olika förslag som bygger på deras idéer.','Partierna ger efter lite var och gör två förslag till ett.'], 'BCDA',
    ['Vad fick politikerna att börja tala om saken?','Vad måste finnas innan partierna kan göra två förslag till ett?'],
    'Invånarna väcker frågan (B), partierna ger förslag (C) och möts (D). Sist röstar de (A). Idéerna syns tydligast i förslagen, och kompromissen blandar dem.', 'Vad måste finnas innan partierna kan komma överens? Och när är det dags att rösta?'),
  V('En talare säger: ”Vi har fått det här samhället av dem som levde före oss. Vi ska vårda det och lämna det vidare i gott skick.” Vilken ideologi ligger närmast?', 'Konservatism',
    [['Liberalism','Talar talaren främst om den enskildas frihet?'],['Socialism','Talar talaren om skillnader mellan rika och fattiga?']],
    ['Vilka tre tider talar talaren om?','Vilken idé betonar arv och tradition?'],
    'Samhället ses som ett arv mellan generationer. Det är en konservativ tanke. En grön politiker kan säga nästan samma sak om naturen. Orden behöver alltså läsas i sitt sammanhang.'),
  V('Gröna idéer sätter miljön och kommande generationer främst. Tre personer är för en ny järnväg. Vem har ett grönt skäl?', 'Ulf: ”Då släpper vi ut mindre, och barnbarnen får det bättre.”',
    [['Tora: ”Då kan den som saknar bil också ta sig till ett arbete.”','Handlar Toras skäl om miljön, eller om lika möjligheter?'],['Pim: ”Då får företag och resenärer fler sätt att välja mellan.”','Handlar Pims skäl om miljön, eller om frihet?']],
    ['Vem tänker på naturen och på framtiden?','Alla tre säger ja. Titta bara på skälen.'],
    'Ulf tänker på utsläpp och barnbarn. Tora tänker på jämlikhet och Pim på valfrihet. Samma förslag kan alltså få stöd från flera ideologier.'),
  V('Mira vill ha låg skatt, stark vård för alla och bevara gamla byggnader. En vän säger: ”Du måste välja en ideologi.” Vilket svar passar bäst med hur politiska idéer fungerar?', '”Jag kan hämta idéer från flera håll.”',
    [['”Jag har alltså ingen politisk åsikt.”','Hur många åsikter räknar Mira upp?'],['”Jag är bara liberal, för jag sade skatten först.”','Avgör ordningen vad som är viktigast?']],
    ['Varifrån kommer var och en av Miras åsikter?','Låg skatt, vård för alla, gamla hus. Är det samma ideologi varje gång?'],
    'Många människor och partier blandar idéer. Ibland krockar de: stark vård kostar pengar, och låg skatt kan ge mindre att betala med. Partier är oense om hur mycket. Då måste Mira tänka efter vad som ska gå först.')
];
const P3 = [
  V('Personen i publiken säger att alla fyra tycker samma sak. Vad har personen missat?', 'Partierna fyller samma ord med olika innehåll.',
    [['Partierna talar om fyra helt olika ämnen.','Vilket ord använder alla fyra?'],['Partierna menar egentligen inte vad de säger.','Går det att veta något om det av texten?']],
    ['Vad betyder trygghet för A, och vad betyder det för B?','Byt ut ordet trygghet i varje tal mot det som partiet menar.'],
    'A menar gemensam vård, B eget bestämmande och C sådant som är prövat. Fina ord som trygghet, frihet och rättvisa låter bra hos alla. Fråga därför alltid vad talaren menar.', TRYGG),
  V('A, B och C är oense men kan alla finnas i en demokrati. Varför är Parti D ett annat slags fall?', 'D vill ta bort möjligheten att välja bort D.',
    [['D vill ha mer ordning än de andra partierna.','Är det odemokratiskt att vilja ha ordning?'],['D har en åsikt som de flesta inte håller med om.','Får man ha ovanliga åsikter i en demokrati?']],
    ['Vad händer med valen och tidningarna om D får styra?','Skilj på en åsikt om samhället och ett förslag som stoppar andras åsikter.'],
    'Utan val och fri press går det inte att byta ut den som styr. Då är det en diktatur. En demokrati tål stor oenighet. Men den bygger på att alla får vara med nästa gång också.', TRYGG),
  V('Tabellen visar en styrka och en kritik för varje ideologi. En ruta är tom. Vad passar bäst där?', 'Stora skillnader i makt och pengar kan växa.',
    [['Den enskilda människan får för lite att säga till om.','Vad är det liberalismen sätter främst?'],['Gamla vanor får för stor plats i samhället.','Vilken ideologi brukar få den kritiken?']],
    ['Vad kan hända när var och en bestämmer mer själv?','Kritiken ska peka på baksidan av just den styrka som står på raden.'],
    'Frihet kan leda till att några får mycket mer än andra. Liberaler kan svara att lika rättigheter och utbildning motverkar det. Varje ideologi har alltså både en styrka och en kritik att möta.',
    TABELL('Styrka och kritik', ['Ideologi','Styrka','Kritik'], [['Liberalism','egna val','?'],['Konservatism','stabilitet','orätt kan leva kvar'],['Socialism','lika villkor','staten kan få för stor makt']])),
  V('Partierna i en påhittad stad debatterar en ny bro. Vilken mening är en värdefråga och kan alltså inte avgöras med mätningar?', '”Bron är viktigare än ett nytt bibliotek.”',
    [['”Bron kostar mer än ett nytt bibliotek.”','Hur kan man ta reda på vad något kostar?'],['”Bron gör vägen till sjukhuset kortare.”','Går det att mäta en väg?']],
    ['Vilken mening kan två personer vara oense om även när alla siffror är kända?','Leta efter ett ord som visar vad någon tycker.'],
    '”Viktigare” beror på vad man värderar. Kostnad och avstånd går att kontrollera. I en bra debatt håller man isär fakta och värden.'),
  V('Tre partier vill alla ge mer pengar till idrottsklubbar. A: ”Alla barn ska ha råd att vara med.” B: ”Fler klubbar ger fler att välja mellan.” C: ”Klubbarna har hållit ihop bygden i hundra år.” Vad visar det?', 'Samma beslut kan vila på olika ideologier.',
    [['Partierna har i hemlighet samma ideologi.','Är skälen från A, B och C lika?'],['Ideologier har ingen betydelse i kommuner.','Vad är det som gör att skälen skiljer sig?']],
    ['Vad är lika hos partierna, och vad är olika?','Koppla varje skäl till ett värde: jämlikhet, frihet eller tradition.'],
    'Beslutet är detsamma, men A tänker på jämlikhet, B på frihet och C på tradition. Därför kan partier samarbeta i en fråga och vara oense i nästa.'),
  N('250 personer fick välja vad som är viktigast i politiken (skrivet för övningen). 40 procent valde frihet. 90 personer valde jämlikhet. Resten valde tradition. Hur många valde tradition?', 60,
    [[100,'Det är de som valde frihet. Vilka fler ska räknas bort?'],[120,'Du har räknat bort 40 och 90. Är 40 ett antal eller en andel?'],[160,'Du har bara räknat bort jämlikhet. Hur många valde frihet?']],
    ['Hur många personer är 40 procent av 250?','10 procent är 25 personer. Räkna ut frihet först och ta sedan bort båda grupperna.'],
    '0,4 · 250 = 100. 250 − 100 − 90 = 60. Ingen av grupperna är större än hälften. För att få en majoritet behöver minst två av dem komma överens.'),
  V('Socialliberaler vill både ha stor personlig frihet och att staten hjälper till. Hur kan de argumentera för gratis skola utan att lämna frihetstanken?', '”Den som har fått utbildning kan välja sitt liv.”',
    [['”Den som är rik ska inte få mer än andra.”','Vilket värde bygger det skälet på?'],['”Den skola vi har ärvt ska vi föra vidare.”','Vilket värde bygger det skälet på?']],
    ['Alla tre är skäl för gratis skola. Vilket av dem handlar om frihet?','Leta efter ett ord som hör ihop med att bestämma själv.'],
    'Skolan ses som ett sätt att göra människor fria. De andra skälen bygger på jämlikhet och tradition. Så kan en idé om frihet leda till en större roll för staten.'),
  V('Tabellen visar vad tre påhittade partier vill. En sajt vill placera dem på en enda linje från vänster till höger. Varför blir det missvisande?', 'Partierna skiljer sig åt i två frågor på samma gång.',
    [['Partierna är överens om skatten men inte om traditionen.','Stämmer det med kolumnen för skatt?'],['Partierna är för små för att kunna jämföras med varandra.','Står det något om storlek i tabellen?']],
    ['Vilka partier är lika om skatten? Är samma partier lika om traditionen?','Försök placera B bredvid ett parti som är likt i båda kolumnerna.'],
    'B är likt A om skatten men likt C om traditionen. En linje visar bara en skillnad i taget. Vänster och höger är användbara ord, men de säger inte allt.',
    TABELL('Tre påhittade partier', ['Parti','Skatt','Tradition'], [['A','högre','ändra mycket'],['B','högre','bevara'],['C','lägre','bevara']])),
  V('En elev ska beskriva konservatismen så att även en konservativ person kan nicka. Vilken mening är mest rättvis?', '”Konservativa vill ändra försiktigt och ta vara på det som fungerar.”',
    [['”Konservativa är rädda för allt som är nytt i samhället.”','Skulle en konservativ person själv säga så?'],['”Konservativa har förstått att gamla lösningar alltid är bäst.”','Är det en beskrivning, eller tar meningen ställning?']],
    ['Vilken mening beskriver utan att håna eller hylla?','Leta efter värdeord som ”rädda” och ”alltid bäst”.'],
    'En rättvis beskrivning går att känna igen sig i. Meningen med ordet ”rädda” gör idén sämre än den är. Meningen med ”alltid är bäst” gör den bättre än den är. Samma prov går att göra med liberalism och socialism.')
];

/* Demokrati och diktatur: kriterier och länder kontrollerade 2026-12-27 (Freedom House, Freedom in the World 2026; regeringsformen). */
const BREV = TEXT('Två brev (skrivna för övningen)', 'Yara och Milan bor i två påhittade länder. De skriver till varandra.',
  '”Hej Milan! På söndag är det val här. Fem partier har tält på torget. I går frågade en reporter statsministern varför tågen alltid är sena. Hela landet såg det på tv. Mamma tror att regeringen förlorar.” Yara',
  '”Hej Yara! Här är det också val på söndag. Det finns ett parti på valsedeln. En reporter skrev om att broar är dåligt byggda. Dagen efter var tidningen stängd. Alla vet redan vem som vinner.” Milan');
const RADIO = TEXT('Radio Kusten (skriven för övningen)', 'I det påhittade landet Kustland har Radio Kusten sänt nyheter i trettio år. I våras berättade radion att ministrar hade gett uppdrag till sina egna företag.',
  'Regeringen svarade med en ny regel. Alla nyheter ska läsas av en myndighet innan de sänds. ”Det är för att stoppa lögner”, säger ministern.',
  'Radion gick till domstol. Domaren sade att regeln bryter mot landets grundlag. En vecka senare fick domaren sluta. Den nya domaren är ministerns gamla kollega.',
  'Kustland har fortfarande fyra partier, och nästa val är om två år.');
const TAL = TEXT('Talet på torget (skriven för övningen)', 'Presidenten i det påhittade landet Merania talar till folket.',
  '”Nittiotvå av hundra väljare röstade på mig. Det finns inget land som är mer demokratiskt än vårt! Vi har val, vi har en grundlag och vi har ett parlament. Den som klagar har helt enkelt förlorat.”',
  'I publiken står Liam. Liam vet att två kandidater greps före valet. Ingen utifrån fick se när rösterna räknades. Parlamentet har aldrig sagt nej till presidenten.');

const D1 = [
  V('Läs breven. Vad kan väljarna i Yaras land göra på söndag som väljarna i Milans land inte kan?', 'Välja mellan flera partier',
    [['Gå till en vallokal och lägga en röst i valet','Är det val bara i Yaras land?'],['Räkna rösterna efter valet','Står det något om vem som räknar?']],
    ['Vad finns på valsedeln i de två länderna?','Jämför tälten på torget med Milans valsedel.'],
    'Båda länderna har val, men bara Yaras land har något att välja mellan. Ett val behöver flera alternativ för att folket ska kunna byta ut dem som styr.', BREV),
  V('Läs breven. Vad händer i Milans land när en reporter granskar makten?', 'Tidningen får inte ge ut fler nummer.',
    [['Reportern får ett bättre arbete på tv.','Vad hände dagen efter?'],['Politikerna lagar broarna direkt.','Står det att broarna blev lagade?']],
    ['Vad hände efter artikeln om broarna?','Läs den mening som börjar med ”Dagen efter”.'],
    'Tidningen stängdes. När staten stoppar det som får skrivas kallas det censur. Då vågar färre berätta om sådant som är fel.', BREV),
  T('I Norge är en kung statschef. Kungen har ärvt uppdraget. Vad kallas ett land som har en kung eller drottning som statschef? (Ordet börjar på m.)', 'monarki', ['en monarki','monarkin','monarkier'],
    [['republik','En republik har ingen kung eller drottning. Vad är motsatsen?'],['demokrati','Norge är också en demokrati. Men vilket ord handlar om kungen?'],['kungarike','Ja, det säger man också. Men vilket ämnesord börjar på m?']],
    ['Handlar frågan om hur demokratiskt landet är eller om vem som är statschef?','Ordet är motsatsen till republik. Danmark är också ett sådant land.'],
    'Norge är en monarki. Det är också en demokrati, för folket väljer dem som styr. De två orden svarar på olika frågor.', 'Ordet handlar om vem som är statschef. Vad kallas det när det är en kung?'),
  V('Finland har en president som folket väljer. Landet har ingen kung. Vad är Finland?', 'En republik',
    [['Ett kungarike','Vem är statschef i ett kungarike?'],['En diktatur','Kan folket välja någon annan i Finland?']],
    ['Vem är statschef i Finland?','Finland har ingen kung. Vilket ord passar för ett sådant land?'],
    'Finland är en republik, för statschefen är en president. Finland är också en demokrati, för presidenten och riksdagen väljs i fria val.'),
  V('En domstol är oberoende när ingen politiker får styra den. Vilken domstol är oberoende?', 'Domaren följer lagen, även när ministern blir arg.',
    [['Domaren ringer ministern innan domen blir klar.','Vem kan påverka domen då?'],['Domaren byts ut varje gång en minister förlorar.','Vad händer med en domare som dömer mot ministern?']],
    ['Vem bestämmer hur domen blir i varje svar?','Leta efter domaren som inte behöver vara rädd.'],
    'En oberoende domare följer lagen och inget annat. Då kan också en minister bli dömd. Det skyddar alla, både de som har makt och de som inte har det.'),
  O('Så byts makten ut i en demokrati. Ordna det som händer.', ['De som har styrt lämnar över till vinnarna.','Partierna berättar vad de vill göra.','Rösterna räknas så att alla kan kontrollera dem.','Folket röstar.'], 'BDCA',
    ['Vad behöver väljarna veta innan de röstar?','Vad måste vara klart innan man vet vem som har vunnit?'],
    'Först berättar partierna vad de vill (B). Folket röstar (D), och rösterna räknas öppet (C). Sedan lämnar förlorarna över makten (A). Det sista är viktigt: i en diktatur händer det inte.', 'Kan man lämna över makten innan rösterna är räknade?'),
  V('Yttrandefrihet betyder att man får säga vad man tycker om dem som styr. Vilket exempel visar yttrandefrihet?', 'Ida har en skylt mot regeringen utanför riksdagen.',
    [['Ida väljer musik till skolans fest.','Handlar det om att kritisera dem som styr?'],['Ida röstar i hemlighet i en vallokal.','Det är en viktig rättighet. Men säger Ida något öppet då?']],
    ['I vilket exempel säger Ida sin åsikt öppet?','Leta efter någon som kritiserar makten utan att straffas.'],
    'I en demokrati får man kritisera regeringen, också på en skylt. Den som gör det ska inte behöva vara rädd. Friheten har gränser: man får till exempel inte hota någon.'),
  N('Ett index ger länder 0–100 poäng för hur fria de är. Det påhittade landet Fjordia hade 88 poäng. På ett år sjönk det med 15 poäng. Hur många poäng har Fjordia nu?', 73,
    [[103,'Du har lagt ihop. Betyder ”sjönk” mer eller mindre?'],[83,'Du har tagit bort 5. Hur många poäng skulle bort?']],
    ['Ska talet bli större eller mindre än 88?','Ta bort 10 först och sedan 5.'],
    '88 − 15 = 73. Ett tal som sjunker säger att något har ändrats. För att förstå vad måste man läsa mer, till exempel om val, medier och domstolar.'),
  V('I ett land får kvinnor och män rösta, men en liten grupp med ett eget språk får det inte. Vad saknas för att landet ska vara demokratiskt?', 'Lika rättigheter för alla',
    [['Ett större antal partier','Hjälper fler partier den som inte får rösta?'],['En president i stället för en kung','Löser det problemet för den lilla gruppen?']],
    ['Vem får inte vara med?','Tänk på vad gruppen med det egna språket behöver.'],
    'I en demokrati gäller rättigheterna alla vuxna medborgare, också små grupper. Annars är det bara en del av folket som styr.')
];
const D2 = [
  V('Läs texten. Regeringen säger att regeln ska stoppa lögner. Vad blir följden för folket i Kustland?', 'De får bara veta det som myndigheten släpper fram.',
    [['De slipper höra alla nyheter som inte är sanna eller viktiga.','Vem avgör vad som är sant här? Var nyheten om ministrarna en lögn?'],['De får själva vara med och granska nyheterna.','Vem läser nyheterna innan de sänds?']],
    ['Vem läser nyheterna först enligt regeln?','Tänk på vad som hade hänt med nyheten om ministrarna.'],
    'Regeln är censur. Den som ska granskas får bestämma vad som sägs. Lögner är ett verkligt problem, men i en demokrati bemöts de med fakta och fler röster, inte med förhandskontroll.', RADIO),
  V('Läs texten. Varför är bytet av domare allvarligt?', 'Nu är risken större att regeringen kan bryta mot lagen utan att stoppas.',
    [['Den nya domaren har mycket mindre erfarenhet än den som fick sluta.','Står det något om erfarenhet? Vem känner den nya domaren?'],['En domare måste alltid arbeta kvar tills nästa val.','Väljs domare i val? Varför fick domaren sluta?']],
    ['Vad hade den första domaren kommit fram till?','Vem har nytta av att domaren byts ut?'],
    'Domaren förlorade arbetet efter att ha dömt mot regeringen. Andra domare lär sig då att vara tysta. Domstolar som inte vågar säga nej skyddar inte grundlagen.', RADIO),
  V('En klasskamrat säger: ”Monarki betyder att kungen bestämmer.” Vilket exempel visar att det inte alltid stämmer?', 'I Danmark är kungen statschef, men folket väljer dem som styr.',
    [['I Frankrike finns ingen kung, och folket väljer president.','Är Frankrike en monarki? Vad behöver ett motexempel ha?'],['I Saudiarabien är kungen statschef och styr landet.','Visar det exemplet att klasskamraten har fel?']],
    ['Vilket land måste exemplet handla om: ett med kung eller ett utan?','Leta efter ett land som har kung men där någon annan har makten.'],
    'Danmark är en monarki och en demokrati, precis som Sverige. Kungen har uppgifter vid ceremonier och tar emot gäster men styr inte landet. För att visa att en regel inte alltid stämmer räcker det med ett exempel.'),
  V('I parlamentarism måste regeringen tålas av parlamentet. I presidentstyre väljer folket presidenten i ett eget val. I vilket fall handlar det om parlamentarism?', 'Regeringen avgår när parlamentet inte längre tål den.',
    [['Presidenten sitter kvar i fyra år, fast parlamentet är missnöjt.','Kan parlamentet få presidenten att avgå i det exemplet?'],['Folket röstar samma dag på en president och på ett parlament.','Hur får den som leder landet sin makt där?']],
    ['Vem kan få regeringen att sluta i varje exempel?','Sök efter ett samband mellan regering och parlament.'],
    'I parlamentarism är regeringen beroende av parlamentet. I presidentstyre har presidenten ett eget uppdrag från folket. Båda sätten finns i demokratier.'),
  V('Tabellen visar tre påhittade länder. Vilket land är minst demokratiskt?', 'Vesta',
    [['Osta','Osta har kung. Men vad står det om valet och medierna?'],['Sunda','I Sunda är valet jämnt. Är det ett problem för demokratin?']],
    ['Vilken kolumn hjälper dig, och vilken gör det inte?','Leta efter landet där ledaren fick nästan alla röster och staten styr medierna.'],
    'Vesta har en president, men ledaren satt kvar med 97 procent av rösterna och medierna styrs av staten. Osta har kung men fria val. Vem som är statschef avgör alltså inte.',
    TABELL('Tre påhittade länder', ['Land','Statschef','Valet','Medier'], [['Osta','kung','ny ledare','fria'],['Vesta','president','samma ledare, 97 %','staten styr'],['Sunda','president','jämnt, 51 mot 49 %','fria']])),
  O('En ledare tar bort demokratin steg för steg. Ordna det som händer i det påhittade landet Grania.', ['När nästa val kommer finns ingen motståndare kvar att rösta på.','Ledaren vinner ett fritt val.','Ledaren ändrar vallagen så att bara godkända partier får ställa upp.','Det största motståndarpartiet blir inte godkänt.'], 'BCDA',
    ['Vad måste ledaren ha innan vallagen kan ändras?','Vilken regel gör att partiet kan stoppas? Fanns den från början?'],
    'Ledaren vinner först ett riktigt val (B). Sedan ändras vallagen (C), och motståndarna stoppas (D). Nästa val blir ett val utan alternativ (A). Demokratier kan alltså försvinna i små steg.', 'Vad är det som gör att motståndarpartiet kan stoppas?'),
  V('Tyskland och USA är båda republiker. I Tyskland måste regeringen ha stöd i parlamentet. I USA leder en folkvald president regeringen. Vad visar det?', 'Republiker kan styras på olika sätt.',
    [['Tyskland är egentligen en monarki.','Har Tyskland en kung eller drottning?'],['Bara USA kan vara en demokrati.','Vem väljer parlamentet i Tyskland?']],
    ['Vad har länderna gemensamt, och vad skiljer dem åt?','Skilj på två frågor: Finns det en kung? Vem leder regeringen, och vem kan byta ut den?'],
    'Ordet republik säger bara att landet saknar kung och drottning. Tyskland har parlamentarism, precis som Sverige. USA har presidentstyre. Ett land som är republik kan alltså ha vilket som helst av de två.'),
  N('I det påhittade landet Lindmark har 4 000 personer rösträtt. 75 procent av dem röstar. Av dem som röstar väljer 60 procent samma parti. Hur många personer röstar på det partiet?', 1800,
    [[2400,'Du har räknat 60 procent av alla. Hur många röstade?'],[3000,'Så många röstade. Hur många av dem valde partiet?'],[5400,'Kan fler ha röstat på partiet än det finns väljare?']],
    ['Hur många röstade?','75 procent är tre fjärdedelar. Räkna sedan 60 procent av svaret.'],
    '0,75 · 4 000 = 3 000 röstade. 0,6 · 3 000 = 1 800. Partiet har stöd av 1 800 av 4 000. Det är mindre än hälften av alla. De andras rättigheter måste skyddas, oavsett hur stort det vinnande partiet är.'),
  V('I ett land vill 80 procent förbjuda en religiös minoritet att bygga en samlingslokal. Domstolen säger nej. Var domstolens beslut odemokratiskt?', 'Nej, i en demokrati skyddas också minoriteters rättigheter.',
    [['Ja, i en demokrati ska majoriteten alltid få sin vilja igenom.','Vad händer med den som är i minoritet om det alltid är så?'],['Nej, i en demokrati är det domstolar som stiftar lagarna.','Skriver domstolen lagar, eller kontrollerar den dem?']],
    ['Räcker det att många vill något för att det ska vara rätt?','Tänk på vilka fler regler en demokrati har än att rösta.'],
    'Demokrati är mer än att räkna röster. Grundlagar och domstolar ser till att en majoritet inte kan ta ifrån andra deras rättigheter.')
];
const D3 = [
  V('Läs texten. Vilken uppgift hjälper dig mest att avgöra om siffran 92 går att lita på?', 'Ingen utifrån fick se när rösterna räknades.',
    [['Presidenten höll sitt tal på ett torg.','Påverkar platsen hur rösterna räknades?'],['Den som klagar har förlorat valet.','Är det Liam som säger det?']],
    ['Hur vet man att en siffra om röster är riktig?','Skilj på det presidenten säger och det Liam vet.'],
    'En siffra är bara värd något om den går att kontrollera. I fria val får partier, journalister och observatörer se räkningen. Att kandidater greps gör dessutom att valet inte var rättvist från början.', TAL),
  V('Läs texten. Presidenten nämner val, grundlag och parlament. Vad visar exemplet om sådana ord?', 'Ett land kan ha allt på pappret utan att det fungerar.',
    [['Ett land som har val, grundlag och parlament är alltid en demokrati.','Vad har parlamentet i Merania aldrig gjort?'],['Diktaturer brukar sakna både val och parlament.','Vad finns i Merania enligt talet?']],
    ['Vad har parlamentet gjort med sin makt?','Jämför vad presidenten säger att landet har med vad Liam vet händer.'],
    'Många diktaturer har val, grundlag och parlament. Frågan är om de fungerar: kan parlamentet säga nej, och kan den som styr förlora? Därför räcker det inte att bocka av en lista.', TAL),
  V('Någon vill veta om demokratin i ett land har blivit starkare eller svagare på tio år. Vilka uppgifter hjälper mest?', 'Samma frågor om val, medier och domstolar, besvarade varje år',
    [['Resultatet i det senaste valet, med alla partiers procent','Vad kan man jämföra med om man bara har ett år?'],['En intervju där landets ledare beskriver sin egen politik','Vem har intresse av att det ser bra ut?']],
    ['Vad behöver man för att se en förändring?','Tänk på både tid och på att mäta samma sak varje gång.'],
    'För att se en förändring behövs samma mått vid flera tillfällen. Så arbetar de som gör demokratiindex, till exempel Freedom House och V-Dem. Flera källor är bättre än en.'),
  V('Tabellen visar poäng från Freedom House för år 2025. Skalan är 0–100. Vilken slutsats håller?', 'Både monarkier och republiker finns högt upp på skalan.',
    [['Monarkier får högre poäng än republiker eftersom de har en kung.','Jämför Norge och Finland. Vad händer med din slutsats?'],['Republiker som Kuba har låga poäng för att de saknar kung.','Finland saknar också kung. Vilka poäng har Finland?']],
    ['Vilka två länder ligger högst? Vilket statsskick har de?','Pröva varje svar mot alla fyra länderna.'],
    'Norge (monarki) och Finland (republik) ligger nästan lika. Saudiarabien (monarki) och Kuba (republik) ligger också lika, men längst ner. Statschefen förklarar alltså inte poängen.',
    TABELL('Frihet i fyra länder 2025 (Freedom House 2026)', ['Land','Statsskick','Poäng'], [['Finland','republik','100'],['Norge','monarki','99'],['Saudiarabien','monarki','9'],['Kuba','republik','9']])),
  V('Under en allvarlig kris vill regeringen få bestämma utan parlamentet. Vilken regel skyddar demokratin bäst?', 'Makten gäller i 30 dagar och kan tas tillbaka av parlamentet.',
    [['Makten gäller tills regeringen själv säger att krisen är över.','Vem har intresse av att krisen inte tar slut?'],['Makten gäller så länge medierna inte kritiserar besluten.','Vad händer med granskningen då?']],
    ['Vem avgör när det är slut i varje förslag?','Leta efter ett förslag med både en tidsgräns och någon som kontrollerar.'],
    'I en kris kan snabba beslut behövas. Men någon annan än regeringen måste kunna avgöra när krisläget är slut. En tidsgräns och ett parlament som kontrollerar minskar risken att makten aldrig lämnas tillbaka.'),
  V('Noor och Elias diskuterar presidentstyre. Noor säger: ”Folket får välja ledaren direkt.” Vilket svar från Elias är ett sakligt argument emot?', '”En dålig ledare kan sitta kvar tills nästa val, även om parlamentet är missnöjt.”',
    [['”Den som gillar presidenter förstår inte demokrati.”','Handlar det om presidentstyre eller om Noor?'],['”Då får väljarna veta vem som kommer att leda landet.”','Är det ett argument för eller emot?']],
    ['Vilket svar talar om hur systemet fungerar?','Ett sakligt argument handlar om saken och pekar på en nackdel.'],
    'Presidentstyre ger ett direkt val men också en ledare som sitter en bestämd tid. I parlamentarism kan regeringen bytas mellan valen. Båda systemen har styrkor och svagheter.'),
  O('Du ska bedöma hur demokratiskt ett land är. Ordna arbetet.', ['Dra en slutsats och skriv hur säker du är.','Bestäm vilka frågor du ska ställa om landet.','Jämför källorna och se var de skiljer sig åt.','Leta efter svar i minst två källor.'], 'BDCA',
    ['Vad måste du veta innan du kan leta?','Kan man jämföra källor innan man har hittat dem?'],
    'Frågorna kommer först (B), annars letar man bara efter det man redan tror. Sedan söker man i flera källor (D), jämför dem (C) och drar en slutsats (A).', 'Vilket steg kräver att du redan har två källor framför dig?'),
  V('Ett demokratiindex görs av en organisation i ett av de länder som får poäng. Hur bör man använda indexet?', 'Läsa hur poängen räknas ut och jämföra med ett index från ett annat håll',
    [['Låta bli att använda det, eftersom en organisation aldrig kan vara neutral','Vilken källa skulle då gå att använda?'],['Lita på det helt, eftersom siffror inte kan påverkas av den som räknar','Vem väljer vilka frågor som ger poäng?']],
    ['Vem väljer frågorna bakom siffran?','Leta efter svaret som varken kastar bort källan eller litar blint på den.'],
    'Alla källor har en avsändare. En bra källa visar hur den har räknat, så att andra kan kontrollera. Säger två olika index ungefär samma sak blir slutsatsen säkrare.'),
  V('Tänk dig att ett folk röstar ja till att aldrig mer hålla val. Omröstningen är fri, och 60 procent säger ja. Vad är problemet ur demokratins synvinkel?', 'De som ändrar sig, och de som växer upp senare, kan inte välja.',
    [['Omröstningen är inte giltig, eftersom minst 90 procent borde ha sagt ja.','Skulle problemet vara borta om 90 procent hade röstat ja?'],['Folket kan inte rösta om hur landet ska styras.','Vem bestämmer annars i en demokrati?']],
    ['Vilka påverkas av beslutet om tjugo år?','Tänk på vad som gör att man kan rätta till ett misstag i en demokrati.'],
    'En demokrati måste gå att ändra i nästa val. Den som röstar bort valen tar ifrån framtidens människor deras röst. Därför har många länder grundlagar som hindrar att demokratin avskaffas snabbt.')
];

/* Sverige och EU: fakta kontrollerade 2026-12-27 (riksdagen.se, val.se, EU-kommissionen). */
const LURAR = TEXT('Trasiga hörlurar (skriven för övningen)', 'Sannas hörlurar har gått sönder. Det är bara batteriet, men det går inte att byta. Affären säger: ”Köp nya.”',
  'Sanna skriver till en svensk ledamot i Europaparlamentet. Ledamoten svarar: ”Vi har fått många sådana mejl. Jag har frågat EU-kommissionen om det går att göra en gemensam regel.”',
  'Ett år senare kommer kommissionen med ett förslag: batteriet i hörlurar ska gå att byta. Företagen säger att det blir dyrt. Parlamentet och ministerrådet diskuterar i flera månader. Till slut enas de. Företagen får tre år på sig att ändra sina hörlurar.');
const FISK = TEXT('Torsken i havet (skriven för övningen)', 'Fyra påhittade länder delar på ett hav: Alvia, Bodia, Celia och Dovia. Fiskare i alla fyra länderna fångar torsk. Varje år blir torskarna färre.',
  'Alvia bestämmer ensamt att fiska mindre. ”Då räddar vi torsken”, säger ministern. Men året efter är det ännu färre torskar i havet. Fiskarna i Alvia har förlorat pengar. Båtarna från de andra länderna har fångat mer än förut.',
  'Nu möts de fyra länderna. De bestämmer tillsammans hur mycket varje land får fånga.');
const DEBATT = TEXT('Vem ska bestämma om ljudet? (skriven för övningen)', 'EU-kommissionen föreslår en gräns för hur högt en konsert får låta. Två personer debatterar.',
  '”Artister reser mellan länder, och publiken gör det också. Öron är lika känsliga i Lissabon som i Luleå. En gemensam gräns är enkel och skyddar alla.” Dahlia',
  '”En konsert hålls på en enda plats. Länder har olika lokaler och olika vanor. Riksdagen kan bestämma det här själv, och då kan väljarna här ändra beslutet i nästa val.” Rasmus',
  'Riksdagen har åtta veckor på sig att säga vad den tycker om förslaget.');

const E1 = [
  V('Läs texten. Vem i EU skrev förslaget om batterier?', 'EU-kommissionen',
    [['Europaparlamentet','Ledamoten ställde en fråga. Men vem kom med förslaget?'],['Ministerrådet','Vad gjorde ministerrådet enligt texten?']],
    ['Vad hände ett år senare?','Skilj på den som får idén, den som föreslår och de som beslutar.'],
    'EU-kommissionen skriver förslag till nya EU-lagar. Sanna och ledamoten kunde påverka, men de kunde inte själva lägga fram lagen.', LURAR),
  V('Läs texten. Vad gjorde Sanna för att påverka?', 'Sanna skrev till någon som folket har valt.',
    [['Sanna röstade i en folkomröstning.','Står det något om en omröstning för folket?'],['Sanna bestämde regeln för företagen.','Vilka enades om regeln till slut?']],
    ['Vad gjorde Sanna efter att affären hade svarat?','Vem fick mejlet, och hur hade den personen fått sin plats?'],
    'Ledamöterna i Europaparlamentet är valda av folket och kan föra frågor vidare. Ett mejl bestämmer inget, men många mejl visar att en fråga är viktig.', LURAR),
  T('EU:s medlemmar är länder. Sverige är ett av dem. Vad kallas ett land som är med i EU?', 'medlemsland', ['medlemsländer','ett medlemsland','medlemsstat','medlemsstater','EU-land','medlem'],
    [['europeiskt land','Alla länder i Europa är inte med i EU. Vad kallas de som är med?'],['union','Unionen är alla länder tillsammans. Vad kallas ett av länderna?']],
    ['Vad kallas man när man är med i en förening?','Sätt ihop det ordet med ordet land.'],
    'Ett land som är med i EU kallas medlemsland. EU har 27 medlemsländer. Norge och Schweiz ligger i Europa men är inte medlemmar.', 'Vad kallas den som är med i en klubb? Lägg till ordet land.'),
  V('I ministerrådet sitter en minister från varje lands regering. EU ska besluta om renare luft. Vem åker dit från Sverige?', 'Den minister som ansvarar för miljön',
    [['Den ledamot som fick flest röster i EU-valet','I vilken del av EU sitter de som väljs i EU-valet?'],['Den kommissionär som kommer från Sverige','Arbetar en kommissionär för Sverige eller för hela EU?']],
    ['Vad betyder det första ledet i ordet ministerråd?','Vilken del av regeringen handlar frågan om?'],
    'Vilken minister som åker beror på frågan. Vid frågor om jordbruk kommer jordbruksministrarna och vid frågor om miljö miljöministrarna.'),
  O('En ny EU-lag blir till. Ordna det som händer.', ['Lagen börjar gälla i medlemsländerna.','Europaparlamentet och ministerrådet enas om texten.','EU-kommissionen lägger fram ett förslag.','Europaparlamentet och ministerrådet föreslår ändringar.'], 'CDBA',
    ['Vad måste finnas innan någon kan föreslå ändringar?','Enas de före eller efter att de har diskuterat ändringarna?'],
    'Kommissionen lägger fram förslaget (C). Parlamentet och ministerrådet vill ändra (D) och enas sedan (B). Därefter börjar lagen gälla (A).', 'Vilken del av EU arbetar med lagen allra först?'),
  V('Oliver fyller 18 år i mars 2029 och är svensk medborgare. EU-valet hålls senare samma år. Vad kan Oliver göra då?', 'Rösta på ett parti till Europaparlamentet',
    [['Rösta på vem som ska bli minister i ministerrådet','Vem väljer ministrarna i ett land?'],['Rösta om vilka EU-lagar som ska gälla','Röstar folket på lagar eller på dem som beslutar om lagar?']],
    ['Vilken del av EU väljer folket?','Tänk på hur det går till i ett riksdagsval.'],
    'I EU-valet röstar man på partier och kandidater till Europaparlamentet. Det är val vart femte år. I Sverige får man rösta när man har fyllt 18.'),
  N('Europaparlamentet har 720 ledamöter. 21 av dem kommer från Sverige. Hur många kommer från andra länder?', 699,
    [[741,'Du har lagt ihop talen. Är de 21 redan med bland de 720?'],[701,'Kontrollera entalen. Vad är 20 minus 1?']],
    ['Ska svaret bli större eller mindre än 720?','Ta bort 20 först. Ta sedan bort 1.'],
    '720 − 21 = 699. De svenska ledamöterna måste alltså samarbeta med andra för att få igenom något. I parlamentet sitter ledamöterna i grupper efter sina politiska idéer, inte efter land.'),
  V('EU bestämmer bara i de frågor där länderna har gett EU rätt att göra det. Vilken fråga bestämmer Sverige själv?', 'Vilka ämnen eleverna läser i skolan',
    [['Vilka ämnen som är förbjudna i leksaker','Leksaker säljs i många länder. Vem gör reglerna?'],['Hur mycket en mobil får kosta att använda på resa i EU','Gäller det bara i Sverige eller i alla EU-länder?']],
    ['Vilken fråga handlar bara om det som händer inne i Sverige?','Leta efter något som inte säljs eller används över gränserna.'],
    'Varje land bestämmer själv över sin skola. Leksaker och mobiler används och säljs över gränserna, och där har EU gemensamma regler.'),
  V('Kommissionen kontrollerar att länderna följer EU-lagarna. Ett land låter bli att rena sitt avloppsvatten, trots att lagen kräver det. Vad kan hända?', 'Landet får en tillsägelse och kan få betala böter.',
    [['Landet får göra som det vill, eftersom det är självständigt.','Vad har landet gått med på som medlem?'],['Landet förlorar genast sin plats i Europaparlamentet.','Börjar man med en sådan åtgärd? Vad gör man först?']],
    ['Vad händer om någon bryter mot en regel som alla har kommit överens om?','Tänk på vad som brukar komma först: en varning eller ett straff.'],
    'Kommissionen säger först till landet. Rättar det sig inte kan EU-domstolen döma landet att betala böter. Annars skulle reglerna bara gälla dem som vill.')
];
const E2 = [
  V('Läs texten. Varför hjälpte det inte att Alvia fiskade mindre?', 'De andra länderna fångade torsken i stället.',
    [['Fiskarna i Alvia fortsatte att fiska i hemlighet.','Står det i texten? Vilkas båtar fångade mer?'],['Torsken simmade iväg till ett annat hav.','Hur många länder delar på havet?']],
    ['Vad gjorde båtarna från Bodia, Celia och Dovia?','Jämför vad ett land gör med vad de andra gör.'],
    'Torsken följer inga gränser. Om ett land slutar fånga den tar andra över. Därför kan en del problem bara lösas gemensamt.', FISK),
  V('Läs texten. Vilken annan fråga liknar den om torsken mest?', 'Smutsig luft som blåser mellan länder',
    [['Köer till en simhall i en huvudstad','Vilka länder berörs av kön?'],['Nya namn på gatorna i en liten by','Vem utanför byn påverkas?']],
    ['Vad är speciellt med problemet i havet?','Leta efter något som rör sig över gränser och som ett land inte kan lösa ensamt.'],
    'Luft och fisk rör sig över gränser. Då räcker det inte att ett land ändrar sig. Köer och gatunamn kan en kommun lösa själv.', FISK),
  V('Tabellen visar vilka som sitter i EU:s delar. Vilken rad är fel?', 'Rad 3',
    [['Rad 1','Var kommer kommissionärerna ifrån, och vad ska de tänka på?'],['Rad 2','Vem väljer ledamöterna i Europaparlamentet?']],
    ['Vem väljer dem som sitter på varje plats?','Tänk på vad ordet minister betyder. Var arbetar en minister till vardags?'],
    'I ministerrådet sitter ministrar från ländernas regeringar. Folket väljer dem inte direkt till EU. Däremot väljer folket riksdagen, och regeringen måste tålas av den.',
    TABELL('Vilka sitter var?', ['Rad','Del av EU','Vilka sitter där?'], [['1','EU-kommissionen','en person från varje land'],['2','Europaparlamentet','folkvalda'],['3','Ministerrådet','valda i EU-valet']])),
  N('I ministerrådet krävs oftast att minst 15 av 27 länder säger ja. Länderna måste också ha minst 65 procent av EU:s befolkning. 13 länder har sagt ja, och de har 70 procent av befolkningen. Hur många länder till behövs minst?', 2,
    [[14,'Så många länder har inte sagt ja än. Behövs alla?'],[12,'Räkna från 13. Hur långt är det till 15?'],[0,'Befolkningen räcker. Men räcker antalet länder?']],
    ['Vilket av de två villkoren är inte uppfyllt?','Jämför 13 med det antal länder som krävs.'],
    'Befolkningen räcker redan, men länderna är för få. 15 − 13 = 2. Båda villkoren måste vara uppfyllda samtidigt.'),
  V('En förordning gäller direkt i alla EU-länder. Ett direktiv anger ett mål som varje land gör en egen lag av. EU bestämmer att alla länder ska minska sitt matavfall med en tredjedel, men varje land väljer hur. Vad är det?', 'Ett direktiv',
    [['En förordning','Är det samma regler i alla länder, eller får de välja hur?'],['En rekommendation','Får länderna strunta i målet?']],
    ['Vad är gemensamt, och vad får länderna bestämma?','Leta efter orden ”varje land väljer hur”.'],
    'Målet är gemensamt men vägen dit väljer varje land. Därför är det ett direktiv. I Sverige gör riksdagen då en svensk lag.'),
  V('Sveriges regering ska rösta i ministerrådet. Före mötet träffar ministern EU-nämnden i riksdagen. Varför?', 'Så att riksdagen kan påverka vad Sverige säger',
    [['Så att riksdagen kan rösta i stället för ministern','Vem är det som åker till mötet?'],['Så att riksdagen får veta resultatet före alla andra','Har omröstningen hänt när de träffas?']],
    ['Vilka har folket valt: ministern eller ledamöterna i riksdagen?','Tänk på varför mötet hålls före och inte efter.'],
    'Regeringen behöver stöd i riksdagen också i EU-frågor. Därför säger EU-nämnden vad den tycker före mötet. På det sättet kan väljarna i Sverige påverka via riksdagen.'),
  V('Hugo är 14 år och vill påverka vad ministerrådet säger om en ny plastlag. Vem ska Hugo skriva till?', 'Sveriges miljöminister',
    [['En svensk ledamot i Europaparlamentet','Ledamoten beslutar också om lagar. Men i vilken del av EU?'],['Den svenska kommissionären','Föreslår eller beslutar kommissionen? Vilka sitter i ministerrådet?']],
    ['Vilka möts i ministerrådet?','Vilken del av regeringen handlar plast och natur om?'],
    'I ministerrådet möts ministrar från ländernas regeringar. Alla får skriva till en minister, också den som inte får rösta än. Vill Hugo påverka Europaparlamentet är det i stället en ledamot som är rätt.'),
  O('Så påverkade en grupp unga vuxna i en påhittad berättelse. Ordna det som händer.', ['Kommissionen svarar vad den tänker göra.','De registrerar sitt förslag hos EU.','En miljon EU-medborgare i minst sju länder har skrivit under.','De samlar namn i flera länder.'], 'BDCA',
    ['Måste förslaget finnas innan man kan skriva under det?','När måste kommissionen svara: före eller efter att en miljon har skrivit under?'],
    'Förslaget registreras (B), namnen samlas in (D) tills de är en miljon (C), och då måste kommissionen svara (A). Det kallas medborgarinitiativ. Kommissionen måste ta ställning men behöver inte säga ja.', 'Vad måste vara klart innan man kan börja samla namn?'),
  V('”EU bestämmer allt i Sverige numera”, säger Vera. Vilket svar är mest rättvisande?', 'EU bestämmer i en del frågor, och Sverige är med och beslutar.',
    [['EU ger bara råd, så Sverige kan bestämma i alla frågor.','Vad händer om ett land bryter mot en EU-lag?'],['EU bestämmer i alla frågor, men Sverige får information.','Vilka från Sverige sitter i EU:s olika delar?']],
    ['Finns det frågor som EU inte får bestämma om?','Leta efter svaret som stämmer både för skolan och för regler om leksaker.'],
    'EU har makt i de frågor som länderna har lämnat över, till exempel handel. Andra frågor, som skolan, bestämmer Sverige. Och i EU är Sverige själv med, genom ministrar och ledamöter.')
];
const E3 = [
  V('Läs texten. EU ska bara besluta när det ger ett bättre resultat än om länderna gör det själva. Det kallas närhetsprincipen. Vem i debatten lutar sig mot den?', 'Rasmus, som menar att frågan kan lösas i Sverige',
    [['Dahlia, som menar att öron är lika i alla länder','Talar det för beslut nära människor eller för ett gemensamt?'],['Båda, eftersom de är överens om att ljudet är för högt','Säger Rasmus något om hur högt det låter?']],
    ['Vem vill att beslutet tas närmare dem som berörs?','Leta efter den som talar om riksdagen.'],
    'Rasmus menar att ett land kan lösa frågan självt. Dahlia menar att resor gör frågan gemensam. Närhetsprincipen ger inget färdigt svar, men den säger vilken fråga man ska ställa.', DEBATT),
  V('Läs texten. Vilken fråga skulle bäst hjälpa riksdagen att avgöra vem som har rätt?', 'Blir skyddet för öronen bättre med en gemensam gräns än med egna?',
    [['Vilken av debattörerna har varit på flest konserter?','Säger det något om vem som bör besluta?'],['Tycker de flesta svenskar om musik från andra länder?','Hur hänger musiksmak ihop med en gräns för ljud?']],
    ['Vad ska EU visa för att få besluta?','Leta efter frågan som jämför två sätt att nå samma mål.'],
    'Riksdagen prövar om målet nås bättre gemensamt. Är svaret nej kan riksdagen invända. Om tillräckligt många länders parlament gör det måste kommissionen tänka om.', DEBATT),
  V('Tabellen visar tre omröstningar i ministerrådet. Det krävs minst 15 länder och minst 65 procent av befolkningen. Vilken omröstning blir ett ja?', 'Omröstning B',
    [['Omröstning A','Länderna är många. Hur stor del av befolkningen har de?'],['Omröstning C','Befolkningen räcker. Hur många länder är det?']],
    ['Hur många villkor ska du pröva i varje rad?','Stryk först raderna där länderna är för få. Titta sedan på befolkningen.'],
    'Bara B klarar båda villkoren. A har många små länder men för liten del av befolkningen. C har stora länder men för få. Reglerna tvingar stora och små länder att samarbeta.',
    TABELL('Tre omröstningar (skrivet för övningen)', ['','Länder som säger ja','Del av folket'], [['A','19','58 %'],['B','15','66 %'],['C','12','74 %']])),
  V('I frågor om gemensam utrikespolitik måste oftast alla 27 länder vara överens. 26 länder säger ja och ett säger nej. Vilken nackdel visar exemplet?', 'Ett enda land kan stoppa det som de andra vill.',
    [['De stora länderna bestämmer över de små länderna.','Vem får sin vilja igenom här: de många eller den enda?'],['Ett land kan tvingas till något det inte vill.','Kunde landet säga nej?']],
    ['Vad händer med förslaget?','Jämför med regeln om 15 av 27 länder. Vad är annorlunda?'],
    'När alla måste vara överens kan ett land stoppa beslutet. Fördelen är att inget land blir tvingat. Nackdelen är att besluten kan ta lång tid eller inte bli av. Därför diskuterar länderna vilka frågor som ska kräva att alla säger ja.'),
  N('Ett medborgarinitiativ behöver en miljon underskrifter på tolv månader. Efter fem månader har en grupp 370 000. Hur många tusen underskrifter per månad behövs i genomsnitt under resten av tiden? (Svara i tusental: 50 betyder 50 000.)', 90,
    [[74,'Så många tusen per månad samlade de i början. Räcker det för att hinna?'],[126,'Du har delat på fem månader. Hur många månader är kvar?'],[90000,'Du har räknat rätt men skrivit hela talet. Hur många tusen är det?']],
    ['Hur många underskrifter saknas, och hur många månader är kvar?','Räkna i tusental: 1 000 − 370 saknas. Dela det på 7 månader.'],
    '1 000 − 370 = 630 tusen saknas. 630 : 7 = 90 tusen per månad. I början fick de 74 tusen per månad, så de måste öka takten. Namnen måste dessutom komma från minst sju länder.'),
  V('En påhittad tidning skriver: ”EU TVINGAR SVERIGE att byta skyltar!” I verkligheten röstade Sveriges regering ja i ministerrådet, och de svenska ledamöterna röstade olika. Vad är missvisande i rubriken?', 'Den döljer att Sverige var med och beslutade.',
    [['Den säger att skyltarna ska bytas, fast det inte stämmer.','Står det att lagen inte gäller?'],['Den säger att EU kan göra lagar som gäller i Sverige.','Kan EU göra det?']],
    ['Vilka från Sverige var med?','Vad får ordet ”tvingar” läsaren att tro?'],
    'EU är inte någon utanför som bestämmer över Sverige. Svenska ministrar och ledamöter är med. Det kan ändå hända att Sverige röstas ner. Därför är det bra att ta reda på hur omröstningen gick. En rubrik som ”EU löser allt åt Sverige” hade varit lika missvisande.'),
  V('Tre personer är kritiska till EU. Vem har ett argument som handlar om demokrati?', 'Idris: ”Besluten fattas långt bort, och få vet vem de ska rösta bort.”',
    [['Lova: ”Avgiften till EU är hög, och pengarna behövs i våra egna kommuner.”','Handlar det om pengar eller om att kunna påverka?'],['Majken: ”Reglerna gör att små företag måste fylla i för många papper.”','Handlar det om arbete eller om makt?']],
    ['Vilket argument handlar om hur människor kan påverka?','Demokrati handlar bland annat om att kunna byta ut dem som beslutar.'],
    'Idris talar om avstånd och ansvar. Den som är för EU kan svara att folket väljer Europaparlamentet och att regeringen svarar inför riksdagen. De andra argumenten gäller ekonomi och är också värda att diskutera.'),
  V('Två länder i EU har samma mål från ett direktiv: renare sjöar. Det ena landet höjer avgiften på utsläpp. Det andra förbjuder ett ämne i tvättmedel. Har något av länderna gjort fel?', 'Nej, ett direktiv låter länderna välja väg om målet nås.',
    [['Ja, alla EU-länder måste ha exakt samma lagar.','Vad är skillnaden mellan ett direktiv och en förordning?'],['Nej, ett direktiv är ett råd som länderna får strunta i.','Vad händer om sjöarna inte blir renare?']],
    ['Vad bestämmer EU i ett direktiv, och vad bestämmer länderna?','Titta på om länderna har samma mål eller samma metod.'],
    'Direktivet anger målet, och länderna väljer metod. Det gör att lagen kan passa olika länder. Men når ett land inte målet kan kommissionen agera.'),
  O('En minister beskriver hur Sverige ändrade en EU-lag om båtmotorer. Ordna händelserna.', ['Ministern föreslår i ministerrådet att små båtar ska slippa kravet.','Riksdagens EU-nämnd säger att Sverige ska kräva undantag för små båtar.','Den ändrade lagen antas av ministerrådet och parlamentet.','Kommissionen föreslår att alla båtmotorer ska vara tysta.'], 'DBAC',
    ['Vad måste EU-nämnden ha läst innan den kan kräva ett undantag?','Får ministern uppdraget före eller efter mötet i ministerrådet?'],
    'Kommissionen lägger fram förslaget (D). EU-nämnden säger vad Sverige ska driva (B). Ministern tar upp det i ministerrådet (A). Till sist antas den ändrade lagen (C).', 'Var får ministern sitt uppdrag ifrån, och när?')
];

omrade({ arskurs:8, amne:'samhallskunskap', omrade:'beslutsfattande-och-politiska-ideer', namn:'Beslutsfattande och politiska idéer',
  vadKanDu:[
    { del:'samhallskunskap-ak8-politiska-ideer', spar:1, uppgift:P1[3] },
    { del:'samhallskunskap-ak8-demokrati-och-diktatur', spar:1, uppgift:D1[3] },
    { del:'samhallskunskap-ak8-eu', spar:1, uppgift:E1[4] },
    { del:'samhallskunskap-ak8-politiska-ideer', spar:2, uppgift:P2[6] },
    { del:'samhallskunskap-ak8-demokrati-och-diktatur', spar:2, uppgift:D2[4] },
    { del:'samhallskunskap-ak8-eu', spar:2, uppgift:E2[4] },
    { del:'samhallskunskap-ak8-demokrati-och-diktatur', spar:3, uppgift:D3[1] },
    { del:'samhallskunskap-ak8-eu', spar:3, uppgift:E3[2] }
  ],
  delar:{
    'samhallskunskap-ak8-politiska-ideer': {
      titel:'Politiska idéer',
      forklaring:[
        'En [[ideologi]] är en samling idéer om hur samhället bör vara. Tre som har betytt mycket är liberalism, konservatism och socialism. Partier och människor blandar ofta idéer från flera av dem.',
        '[[Liberalism]] sätter individens frihet och lika rättigheter främst. [[Konservatism]] vill ta vara på det som fungerar och ändra steg för steg. [[Socialism]] vill ha [[jämlikhet]] och att viktiga saker ägs eller styrs gemensamt. Det finns fler idéer, till exempel gröna idéer och feminism.',
        'Alla ideologier har styrkor och får kritik. Liberalismen ger egna val men kan få frågan om skillnaderna blir för stora. Konservatismen ger stabilitet men kan få frågan om orättvisor lever kvar. Socialismen vill ge lika villkor men kan få frågan om staten får för stor makt.',
        'I en [[demokrati]] får idéerna tävla i fria val. I en [[diktatur]] går det inte att välja bort den som styr. När du läser ett förslag kan du fråga: Vilket värde är viktigast för den som talar?'
      ],
      exempel:{ titel:'Exempel: Vilken idé ligger bakom?', steg:[
        'Förslag: ”Kommunen ska låna ut musikinstrument gratis, så att alla barn kan spela.”',
        'Fråga: Vilket värde lyfts fram? Att alla ska ha samma möjlighet. Det är jämlikhet.',
        'Vilken ideologi betonar det mest? Socialismen.',
        'Pröva en gång till: Kan någon annan vara för? Ja. En liberal kan säga att barnen får fler val. En konservativ kan säga att musiken i bygden lever vidare.',
        'Slutsats: Titta på skälet, inte bara på förslaget.'] },
      ord:{ 'ideologi':'En samling idéer om hur samhället är och bör vara.', 'liberalism':'Ideologi som sätter individens frihet och lika rättigheter främst.', 'konservatism':'Ideologi som vill bevara det som fungerar och ändra försiktigt.', 'socialism':'Ideologi som sätter jämlikhet främst och vill att mer ägs eller styrs gemensamt.',
        'jämlikhet':'Att alla är lika mycket värda och har lika goda möjligheter.', 'solidaritet':'Att ställa upp för varandra, också för dem man inte känner.', 'feminism':'Idén att kvinnor och män ska ha samma makt och möjligheter.', 'gröna idéer':'Idéer som sätter miljön och kommande generationer främst.',
        'demokrati':'Styre där folket bestämmer genom fria val och där alla får säga vad de tycker.', 'diktatur':'Styre där folket inte kan välja bort den som har makten.', 'individ':'En enskild människa.', 'kompromiss':'En lösning där alla ger efter lite.', 'kompromissa':'Att mötas så att alla ger efter lite.', 'tradition':'Något som har gjorts på samma sätt länge.', 'värde':'Något man tycker är viktigt, till exempel frihet.', 'majoritet':'Fler än hälften.', 'opinion':'Vad många människor tycker i en fråga.' },
      antal:8, spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{
        uppgift:'Den påhittade kommunen Sjövik kan köpa stadens gamla biograf, som annars stängs. Välj två av ideologierna liberalism, konservatism och socialism. Förklara hur var och en kan se på frågan, utan att säga vem som har rätt. Skriv 6–8 meningar.',
        checklista:['Jag säger vad som är viktigast i de två ideologierna.','Jag ger ett skäl från varje ideologi som handlar om biografen.','Jag beskriver båda lika rättvist och tar inte ställning.','Jag har skrivit 6–8 meningar.'],
        exempel:'För en liberal är … viktigt. Därför kan … En socialist tänker mer på …',
        modell:{
          1:'I liberalismen är individens frihet viktigast. En liberal kan säga att ett företag ska få köpa biografen i stället för kommunen. Då slipper invånarna betala med skatten. I socialismen är jämlikhet viktigast. En socialist kan vilja att kommunen köper biografen och har billiga biljetter. Då kan fler gå på bio.',
          2:'Konservatismen vill ta vara på det som har fungerat länge. En konservativ kan tycka att biografen är en del av stadens historia och bör räddas. Samtidigt kan samma person vilja vara försiktig med kommunens pengar. Liberalismen sätter individens frihet främst. En liberal kan mena att biobesökarna ska betala, inte alla genom skatten. En annan liberal kan vara för köpet om staden annars saknar kultur att välja mellan. Båda ideologierna kan alltså ge skäl både för och emot.',
          3:'Socialismen betonar jämlikhet och gemensamma lösningar. En socialist kan se biografen som något för alla, även för den som har lite pengar. Därför kan ett köp vara rimligt, fast det kostar. Konservatismen betonar arv och försiktig förändring. En konservativ kan också vilja rädda huset, men för att det bär på stadens minnen. De två kan alltså rösta lika av olika skäl. Skillnaden märks först när de ska bestämma vad huset ska användas till. Socialisten talar kanske om låga priser och den konservativa om att bevara salongen.' } }
    },
    'samhallskunskap-ak8-demokrati-och-diktatur': {
      titel:'Demokrati och diktatur',
      forklaring:[
        'I en [[demokrati]] kan folket byta ut dem som styr. I en [[diktatur]] går det inte. Men det räcker inte att fråga om det hålls val. Många diktaturer har också val.',
        'Ställ därför flera frågor: Är valen fria, med flera partier? Kan den som styr förlora? Får medierna granska utan [[censur]]? Är domstolarna [[oberoende]]? Gäller rättigheterna alla, också minoriteter?',
        'En [[monarki]] har en kung eller drottning som statschef. En [[republik]] har ingen kung eller drottning, utan oftast en president. Det säger inget om hur demokratiskt landet är. Sverige är en monarki och en demokrati. Belarus är en republik och en diktatur.',
        'I [[parlamentarism]] måste regeringen tålas av parlamentet, som i Sverige. I [[presidentstyre]] väljer folket en president som leder regeringen, som i Uruguay. Det finns organisationer som ger länder poäng för hur fria de är. Ett sådant [[index]] är en hjälp, men man behöver också läsa vad som ligger bakom siffran.'
      ],
      exempel:{ titel:'Exempel: Är det påhittade landet Bergia en demokrati?', steg:[
        'I Bergia finns en drottning. Det säger bara att landet är en monarki.',
        'Fria val? Ja. Sex partier ställde upp i det senaste valet.',
        'Kan makten bytas? Ja. Regeringen förlorade och lämnade över.',
        'Medier och domstolar? En tidning avslöjade fusk med skatten, och en minister dömdes.',
        'Slutsats: Mycket talar för att Bergia är en demokrati. Men en fråga är kvar: Har alla grupper samma rättigheter?'] },
      ord:{ 'demokrati':'Folkstyre. Folket kan byta ut dem som styr i fria val.', 'diktatur':'När en person eller grupp har makten och inte går att välja bort.', 'censur':'När staten stoppar eller ändrar det som får skrivas, sägas eller visas.', 'oberoende':'Som inte styrs av någon annan. En oberoende domstol följer bara lagen.',
        'monarki':'Land där en kung eller drottning är statschef.', 'republik':'Land utan kung eller drottning, oftast med en president som statschef.', 'parlamentarism':'När regeringen måste ha stöd av eller tålas av det folkvalda parlamentet.', 'presidentstyre':'När folket väljer en president som leder regeringen.',
        'index':'Ett tal som räknas ut från flera mätningar, så att man kan jämföra.', 'statschef':'Den som företräder ett land, till exempel en kung eller president.', 'parlament':'En folkvald församling som beslutar om lagar. I Sverige heter den riksdagen.', 'yttrandefrihet':'Rätten att säga vad man tycker, också om dem som styr.', 'grundlag':'En lag som är viktigare än andra lagar och som skyddar demokratin.', 'minoritet':'En mindre grupp i ett samhälle, till exempel en grupp med ett eget språk.', 'observatör':'En person som är på plats för att se att något går rätt till.' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{
        uppgift:'I det påhittade landet Solmark finns en folkvald president. Landet har tre partier och val vart fjärde år. I år har presidenten förbjudit demonstrationer och bytt ut domare som har dömt mot presidenten. Hur demokratiskt är Solmark? Skriv 6–8 meningar.',
        checklista:['Jag tar upp minst två frågor man kan ställa om ett land.','Jag nämner något som talar för demokrati och något som talar emot.','Jag använder uppgifter ur texten som skäl.','Jag avslutar med en slutsats.','Jag har skrivit 6–8 meningar.'],
        exempel:'I Solmark finns … Det talar för att … Men presidenten har …',
        modell:{
          1:'Solmark har både bra och dåliga tecken. Det finns tre partier, och folket får rösta vart fjärde år. Det talar för demokrati. Men presidenten har förbjudit demonstrationer. Då kan människor inte visa vad de tycker. Presidenten byter också ut domare som säger nej. Min slutsats är att Solmark har val men att demokratin är hotad.',
          2:'Om man bara tittar på valen ser Solmark ut som en demokrati. Folket väljer president, och det finns tre partier. Men demokrati är mer än val. När demonstrationer är förbjudna minskar yttrandefriheten. Presidenten byter dessutom ut domare som dömer emot, så domstolarna är inte längre oberoende. Då finns det färre som kan säga ifrån när presidenten bryter mot lagen. Min slutsats är att Solmark fortfarande har delar av en demokrati men rör sig bort från den.',
          3:'Solmark har fria val på pappret, med tre partier och en folkvald president. Det viktiga är om presidenten också kan förlora nästa gång. Två förändringar gör mig tveksam. Förbudet mot demonstrationer hindrar motståndare från att nå ut. När presidenten byter ut domarna försvinner den kontroll som kunde ha stoppat förbudet. De två sakerna förstärker varandra. Jag vet inte hur det är med medierna, och det skulle jag vilja undersöka. Med det jag vet är Solmark en försvagad demokrati, inte en färdig diktatur.' } }
    },
    'samhallskunskap-ak8-eu': {
      titel:'Sverige och EU',
      forklaring:[
        '[[EU|eu]] är ett samarbete mellan 27 länder i Europa. Sverige har varit [[medlemsland]] sedan 1995. EU bestämmer bara i de frågor där länderna har gett EU rätt att göra det, till exempel handel och miljö. Varje land bestämmer själv över sin skola.',
        '[[EU-kommissionen|eu-kommissionen]] föreslår nya lagar och kontrollerar att de följs. [[Europaparlamentet|europaparlamentet]] och [[ministerrådet]] beslutar tillsammans. Folket väljer Europaparlamentet vart femte år. I ministerrådet sitter en minister från varje lands regering.',
        'I ministerrådet räcker det oftast inte med mer än hälften. Minst 15 länder måste säga ja, och de måste ha minst 65 procent av EU:s befolkning. I en del frågor måste alla länder vara överens.',
        'En [[förordning]] gäller direkt i alla länder. Ett [[direktiv]] anger ett mål som varje land gör en egen lag av. Man kan påverka genom att rösta, kontakta politiker eller skriva under ett [[medborgarinitiativ]]. Riksdagen kan också påverka vad regeringen säger i EU.'
      ],
      exempel:{ titel:'Exempel: Vem ska man vända sig till?', steg:[
        'Ella tycker att färgämnen i godis ska kontrolleras bättre.',
        'Fråga först: Säljs varan över gränserna? Ja. Då finns det troligen EU-regler.',
        'Vem kan föreslå en ny regel? EU-kommissionen.',
        'Vilka beslutar? Europaparlamentet och ministerrådet.',
        'Ella kan skriva till en svensk ledamot i Europaparlamentet eller till den minister som ansvarar för mat.'] },
      ord:{ 'eu':'Europeiska unionen. Ett samarbete mellan 27 länder i Europa.', 'medlemsland':'Ett land som är med i EU.', 'eu-kommissionen':'Den del av EU som föreslår nya lagar och kontrollerar att de följs.', 'europaparlamentet':'Den del av EU som folket väljer. Beslutar om lagar tillsammans med ministerrådet.',
        'ministerrådet':'Den del av EU där en minister från varje lands regering möts och beslutar.', 'förordning':'En EU-lag som gäller direkt och lika i alla medlemsländer.', 'direktiv':'Ett mål från EU som varje land gör en egen lag av.', 'medborgarinitiativ':'När minst en miljon EU-medborgare från minst sju länder ber kommissionen om ett förslag.',
        'kommissionär':'En person som arbetar i ledningen för EU-kommissionen. Det finns en från varje land.', 'närhetsprincipen':'Att EU bara ska besluta när det ger bättre resultat än om länderna gör det själva.', 'eu-nämnden':'En grupp i riksdagen som regeringen måste prata med före möten i ministerrådet.', 'minister':'En person i ett lands regering.', 'ledamot':'En person som är vald till ett parlament.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'EU-kommissionen föreslår i en påhittad nyhet att alla kylskåp ska gå att laga i minst tio år. Förklara hur förslaget kan bli en EU-lag. Beskriv också ett sätt att påverka och hur lagen kan märkas i vardagen. Skriv 6–8 meningar.',
        checklista:['Jag skriver vilka som beslutar om förslaget.','Jag beskriver ett sätt att påverka och vem man når då.','Jag ger ett exempel på hur lagen märks i vardagen.','Jag har skrivit 6–8 meningar.'],
        exempel:'Förslaget går först till … För att det ska bli en lag måste …',
        modell:{
          1:'EU-kommissionen har skrivit ett förslag om kylskåp. Nu ska Europaparlamentet och ministerrådet läsa det. De kan ändra i texten. Båda måste säga ja för att det ska bli en lag. Den som vill påverka kan skriva till en svensk ledamot i Europaparlamentet. Om lagen kommer kan en familj laga kylskåpet i stället för att köpa ett nytt.',
          2:'Förslaget kommer från EU-kommissionen, men den kan inte besluta själv. Europaparlamentet och ministerrådet måste enas om samma text. I ministerrådet behövs oftast minst 15 länder som säger ja. Man kan påverka genom att skriva till den svenska ministern, som röstar där. Man kan också kontakta en ledamot i Europaparlamentet. Blir förslaget en lag måste företagen ha reservdelar i minst tio år. I vardagen märks det genom att fler kylskåp går att laga och att mindre slängs.',
          3:'Kommissionens förslag är bara början. Parlamentet kan vilja ha en längre tid och ministerrådet en kortare, så de får förhandla. I ministerrådet krävs att både antalet länder och deras befolkning räcker. Sverige påverkar genom sin minister, som först måste prata med EU-nämnden i riksdagen. En vanlig person kan därför skriva både till en riksdagsledamot och till en ledamot i Europaparlamentet. Kylskåp säljs över gränserna, och det är ett skäl till att ha en gemensam regel. I vardagen kan lagen betyda färre köp av nya kylskåp. Ett kylskåp kan å andra sidan bli dyrare att köpa.' } }
    }
  }
});
})();
/* === SLUT: beslutsfattande-och-politiska-ideer === */

/* === OMRÅDE: individer-och-gemenskaper === */
/* Samhällskunskap åk 8: Individer och gemenskaper. Fakta och lagar kontrollerade 2026-12-25. */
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

const LAGER = TEXT('Hur säger man hej? (skriven för övningen)', 'Fyra unga musiker träffas på ett läger. Hanna sträcker fram handen. Luca lutar sig fram för att kindpussa. Aiko bugar lite. Pavel nickar bara.',
  'Hanna får luft i handen, och Luca pussar nästan Aikos hår. Det blir tyst. Sedan börjar alla fyra skratta.', '– Hur gör ni andra hemma? frågar Pavel.',
  'De provar allas sätt i tur och ordning. Ingen säger åt Pavel att nicka mindre. Men nästa morgon märker Pavel att de andra vinkar när de möts. Då börjar Pavel också vinka.');
const VERK = TEXT('Bilverkstaden (skriven för övningen)', 'Lo är mekaniker och har arbetat i verkstaden i sex år. Lo är den enda kvinnan där. Jens sitter i receptionen och svarar i telefon.',
  'En kund, Roland, kommer in och ser Lo.', '– Hej! Kan du hämta en mekaniker? Det låter konstigt när jag bromsar.', '– Du pratar med en, säger Lo. När låter det, i början eller hela tiden?',
  'Roland vänder sig till Jens.', '– Är det verkligen den här personen som ska laga bilen?', '– Lo är den som kan bromsar bäst av oss, säger Jens och fortsätter att skriva.',
  'Roland blir röd i ansiktet.', '– Förlåt. Jag tog visst för givet hur en mekaniker ser ut.', '– Det händer, säger Lo. Men det händer mig varje vecka.',
  'En timme senare rullar bilen ut utan ett ljud.');
const FEST = TEXT('Klädkoden (skriven för övningen)', 'Elevrådet planerar en fest. På förslaget till affischen står det: ”Klänning för tjejer, kostym för killar.”',
  '– Bra, säger Albin. Då vet alla vad som gäller. Förra året visste jag inte vad man skulle ha på sig. Jag var nervös i en vecka.',
  '– Jag är varken tjej eller kille, säger Kim. Vad ska jag ha?', '– Och jag vill ha kostym, säger Saga. Jag är tjej.',
  'Albin tänker en stund.', '– Så det jag tycker är skönt är det som stänger ute er.', '– Inte tryggheten, säger Kim. Bara halva meningen.',
  'De tar fram en penna. Albin stryker några ord, och Saga skriver nya. Sedan läser de affischen högt för varandra.');

const N1 = [
  V('En norm är en förväntan om hur man ska bete sig. Ofta märks den inte förrän någon bryter mot den. Varför blev det tyst när de fyra hälsade?', 'De var vana vid olika normer.',
    [['De ville inte lära känna varandra.','Vad gör de direkt efteråt?'],['De hade glömt hur man hälsar.','Visste var och en hur man gör hemma?']],
    ['Vad gjorde var och en när de skulle säga hej?','Var och en gjorde det som är vanligt hemma. Vad hände då?'],
    'Alla fyra gjorde ”som man brukar”, men det var fyra olika sätt. Så syns det att normer skiljer sig mellan platser och grupper. Ingen av hälsningarna är mer riktig än en annan.', LAGER),
  V('Pavel börjar vinka fast ingen har sagt till. Hur lärde sig Pavel gruppens norm?', 'Genom att se vad de andra gjorde',
    [['Genom att läsa lägrets regler','Nämns några skrivna regler i texten?'],['Genom att få en tillsägelse','Vad säger de andra till Pavel om nickandet?']],
    ['Vad märker Pavel nästa morgon?','Letar du efter något någon säger, eller något Pavel ser?'],
    'De flesta normer lär vi oss genom att titta på andra. Därför kan de kännas självklara, fast någon en gång har börjat. Pavel hade också kunnat fortsätta att nicka.', LAGER),
  V('Sanktioner är reaktioner som visar om man har följt en norm. De kan vara positiva eller negativa. Vilket är ett exempel på en positiv sanktion?', 'Någon tackar dig för att du höll upp dörren.',
    [['Någon suckar när du går före i kön.','Känns en suck som beröm eller som kritik?'],['Någon går förbi utan att märka dig.','Har personen reagerat på något du gjorde?']],
    ['Vilken reaktion gör att man vill göra likadant igen?','Positiv betyder här uppmuntrande.'],
    'Ett tack visar att man gjorde det som förväntades. En suck är en negativ sanktion. Båda är små, men tillsammans formar de hur vi beter oss.'),
  V('En lag är beslutad och nedskriven. En norm är en förväntan som oftast inte är nedskriven. Vad är en norm?', 'Man säger ”tack för maten” efter middagen.',
    [['Man kör på höger sida av vägen i Sverige.','Var finns den regeln nedskriven?'],['Man betalar skatt på sin lön varje månad.','Vem har beslutat det?']],
    ['Vad kan polis eller myndigheter bry sig om, och vad kan de inte?','Fråga om varje mening: Kan man bryta mot lagen här?'],
    'Den som glömmer att tacka för maten bryter inte mot någon lag. Någon kanske höjer på ögonbrynen. Högertrafik och skatt är däremot bestämda i lag.'),
  T('”Alla äldre är dåliga på datorer.” Vad kallas en sådan förenklad bild av hur alla i en grupp är? Ordet börjar på stereo…', 'stereotyp', ['stereotyper','en stereotyp','stereotypi','sterotyp','stereotypen'],
    [['norm','En norm är en förväntan om hur man ska vara. Vad kallas en förenklad bild av hur alla i en grupp är?'],['fördom','Nära. Bilden kan leda till en fördom. Vilket ord på stereo- är det för själva bilden?']],
    ['Gäller bilden en enda person eller alla i gruppen?','Början är som i stereo, och slutet är ett ord för en sort.'],
    'Ordet är stereotyp. Den säger ”alla” men stämmer aldrig på alla. En del äldre har till exempel arbetat med datorer hela livet.', 'Ordet är stereo- och sedan ett ord på tre bokstäver. Vilket?'),
  V('I en grupp förväntas alla svara på meddelanden direkt. Vem begränsas mest av den normen?', 'Den som tränar flera timmar varje kväll',
    [['Den som gärna har telefonen framme','Är det krångligt för den personen att svara fort?'],['Den som inte är med i gruppen alls','Gäller förväntan den personen?']],
    ['Vem har ofta inte möjlighet att svara?','Tänk på vad personerna gör på kvällen.'],
    'Den som tränar kan inte titta på telefonen. För någon annan känns normen bara trevlig. Samma norm kan alltså vara enkel för en person och tung för en annan.'),
  V('På en blankett står det ”Mammans namn” och ”Pappans namn”. Ali har två pappor, och Vilma bor med sin morfar. Vilken ändring gör att blanketten passar alla?', 'Skriv ”Vårdnadshavare 1” och ”Vårdnadshavare 2”.',
    [['Skriv ”Pappans namn” på båda raderna.','Passar det för Vilma?'],['Skriv att raderna bara gäller en del familjer.','Hur fyller Ali och Vilma i sina uppgifter då?']],
    ['Vilket ord passar för alla vuxna som har ansvar för ett barn?','Pröva varje förslag på Ali, på Vilma och på en familj med mamma och pappa.'],
    'Vårdnadshavare är den som har ansvar för barnet enligt lagen. Ordet passar många slags familjer. Den gamla blanketten byggde på en norm om hur en familj ser ut.'),
  N('Normer och lagar kan ändras. Den 1 maj 2009 fick par av samma kön rätt att gifta sig i Sverige. Hur många år hade det gått den 1 maj 2026?', 17,
    [[16,'Nära. Räkna från 2009 till 2019 först. Hur många år är kvar till 2026?'],[27,'Räkna en gång till. Hur många år är det från 2009 till 2019?'],[7,'Det är åren från 2019. Hur många år var det före det?']],
    ['Hur många år är det från 2009 till 2019?','Lägg till åren från 2019 till 2026.'],
    '2026 − 2009 = 17 år. Före lagen fanns registrerat partnerskap, en annan form för par av samma kön. I dag gäller äktenskapet lika för alla par.'),
  O('En ny vana kan bli en norm. Ordna det som händer vid ett musikrum.', ['Den som går in med skor får höra: ”Här tar man av sig.”','En dag tar några av sig skorna, för mattan är ny.','Fler gör likadant, och snart står alla skor utanför.'], 'BCA',
    ['Vad börjar med att bara några gör det?','När någon får en tillsägelse, har vanan redan blivit en norm eller inte?'],
    'Några börjar (B), fler följer efter (C), och till slut förväntas alla göra så (A). Ingen har skrivit en regel. Tillsägelsen är sanktionen som visar att normen finns.', 'Vilken rad visar början, och vilken visar att det har blivit en förväntan?')
];
const N2 = [
  V('Vilken norm bygger Rolands första fråga på?', 'Att en mekaniker är en man',
    [['Att en kund ska hälsa först','Är det hälsningen som blir fel?'],['Att en mekaniker är vänlig','Säger Roland något om hur Lo är som person?']],
    ['Vad ser Roland, och vad drar Roland för slutsats?','Roland säger själv i slutet vad som togs för givet.'],
    'Roland såg en kvinna och trodde att det måste vara någon annan som lagade bilar. Roland ville inget illa. Men för Lo, som möter det varje vecka, blir det tungt.', VERK),
  V('Vad gör Jens för att normen ska få mindre makt?', 'Jens svarar med vad Lo kan.',
    [['Jens tar själv över lagningen.','Vem får laga bilen till slut?'],['Jens låtsas inte höra frågan.','Vad säger Jens till Roland?']],
    ['Vad vill Roland få veta, och vad får Roland för svar?','Läs vad Jens säger om bromsar.'],
    'Jens talar om kunskap, inte om kön, och gör det helt lugnt. Den som står bredvid kan alltså påverka en norm med en enda mening.', VERK),
  V('Malte använder rullstol och målar tavlor. En tidning skriver: ”Trots rullstolen har Malte blivit konstnär.” Vad är problemet med meningen?', 'Den låter som om rullstolen vore ett hinder för att måla.',
    [['Den berättar att Malte använder rullstol, vilket är hemligt.','Är det i sig fel att nämna en rullstol?'],['Den säger att Malte målar sämre än andra konstnärer.','Säger meningen något om hur tavlorna är?']],
    ['Vad betyder ordet ”trots” i meningen?','Byt ut rullstolen mot glasögon. Hur låter det då?'],
    'Ordet ”trots” visar en förväntan om vad en person med funktionsnedsättning kan. Rullstolen kan i stället vara det som tar Malte till ateljén. Skriv om tavlorna, och nämn stolen om den har betydelse.'),
  V('På fikarasten säger Nils: ”Min flickvän och jag var på bio.” Ingen reagerar. Jakob säger: ”Min pojkvän och jag var på bio.” Någon svarar: ”Oj, vad modigt av dig att berätta!” Svaret är vänligt menat. Vad visar det ändå?', 'Att bara det ena räknas som vanligt',
    [['Att ingen på rasten vill höra om Jakobs helg','Var svaret ovänligt?'],['Att Nils och Jakob har gjort helt olika saker','Vad berättar var och en om sin helg?']],
    ['Hur olika blir svaren till Nils och till Jakob?','De berättar samma sak om sin helg. Vad är det som får en reaktion?'],
    'Nils behöver inte vara modig för att tala om sin helg. Normen att par består av en kvinna och en man syns i skillnaden. Ett svar som ”Vad såg ni?” hade fungerat för båda.'),
  V('Diskriminering är när någon behandlas sämre av ett skäl som finns i diskrimineringslagen. Där finns sju skäl, till exempel kön, ålder och funktionsnedsättning. Vad är diskriminering?', 'Ett gym nekar Siv att bli medlem för att Siv är döv.',
    [['Ett gym nekar Siv att bli medlem för att det är fullt.','Vad är orsaken till att Siv får nej?'],['Ett gym höjer priset för alla medlemmar på en gång.','Behandlas någon sämre än de andra?']],
    ['Vad är orsaken i varje exempel?','Leta efter ett exempel där orsaken är ett av skälen i lagen.'],
    'Att vara döv är en funktionsnedsättning enligt lagen. Siv får nej av det skälet och kan anmäla till Diskrimineringsombudsmannen, DO. De andra skälen är könsöverskridande identitet eller uttryck, etnisk tillhörighet, religion eller annan trosuppfattning och sexuell läggning.'),
  O('Normer kan ändras när någon säger till. Ordna det som händer i en fotbollsklubb.', ['Klubben bjuder in alla 15-åringar till nästa kurs.','Klubben skriver bara till killarna om en domarkurs.','Ebba frågar varför tjejerna inte fick brevet.','Ledarna ser att de inte har tänkt på det.'], 'BCDA',
    ['Vad är det Ebba reagerar på?','Ledarna behöver förstå problemet innan de ändrar något.'],
    'Brevet går bara till killar (B), Ebba frågar (C), ledarna förstår (D) och ändrar (A). Ofta är normen en vana och ingen ond tanke. En fråga kan räcka för att den ska synas.', 'Vad måste ha hänt innan Ebba kan fråga, och innan ledarna kan ändra sig?'),
  V('I tre åldersgrupper fick 100 personer var svara. Diagrammet visar hur många som tycker att telefonen får vara framme vid middagen. Vilken slutsats passar bäst?', 'Normen är olika stark i olika åldrar.',
    [['Alla unga vill ha telefonen framme.','Hur många av de unga tycker det? Är det alla?'],['De flesta över 60 år vill ha telefonen framme.','Hur hög är stapeln för den gruppen? Är det mer än hälften av 100?']],
    ['Vad händer med staplarna när åldern stiger?','Se upp med ordet ”alla”. Vad säger siffrorna?'],
    'Bland de yngsta svarar 60 ja, och bland de äldsta 20. Men 40 av de yngsta svarar inte ja, så gruppen är inte lika inuti. Diagrammet visar hur det är men inte varför.',
    STAPLAR('Telefonen får vara framme', 'av 100 (skrivet för övningen)', 80, 20, [['15–25 år',60],['26–60 år',40],['över 60 år',20]])),
  V('På ett bibliotek finns normen att man är tyst i läsesalen. Rut tar med sig ett litet barn som gråter och känner blickarna. Vad visar det om normer?', 'En norm kan hjälpa några och bli tung för andra.',
    [['En norm som blir tung för någon borde alltid tas bort.','Vad händer då med dem som behöver läsa i lugn?'],['En norm som hjälper några är aldrig ett problem.','Hur känns det för Rut?']],
    ['Vem har nytta av tystnaden, och vem har det inte?','Se efter om svaret säger ”alltid” eller ”aldrig”. Stämmer det?'],
    'Tystnaden hjälper den som läser, men Rut känner sig ovälkommen. Biblioteket kan ha ett rum där barn får låta. Ofta går det att anpassa utan att ta bort det som är bra.'),
  N('En skolbok har 40 bilder på människor som arbetar. På 30 av bilderna är det en man. På resten är det en kvinna. Hur många procent av bilderna visar en kvinna?', 25,
    [[10,'Det är antalet bilder. Hur stor del är det av 40?'],[75,'Det är andelen bilder med män. Vad blir kvar till 100?'],[30,'Det är antalet bilder med män. Hur många visar en kvinna?']],
    ['Hur många bilder visar en kvinna?','Räkna ut antalet först. Jämför sedan med alla 40.'],
    '40 − 30 = 10, och 10 / 40 = 0,25 = 25 procent. Ingen enskild bild är fel. Men tillsammans kan de ge en skev bild av vem som arbetar med vad.')
];
const N3 = [
  V('Albin har en poäng som är viktig att ta med. Vilken?', 'Tydliga förväntningar kan göra människor trygga.',
    [['Traditioner blir bättre ju mindre man ändrar dem.','Är det Albins skäl, eller handlar det om nervositet?'],['En fest blir roligare om alla klär sig likadant.','Talar Albin om att ha roligt, eller om att veta vad som gäller?']],
    ['Varför var Albin nervös förra året?','Skilj på det Albin behöver och på hur affischen löser det.'],
    'Albin vill veta vad som gäller. Det är ett rimligt behov. Problemet är att förslaget delar in alla i två grupper. Behovet går att möta på ett annat sätt.', FEST),
  V('Vilken text på affischen passar både Albin, Kim och Saga?', '”Klä dig fint, till exempel i kostym eller klänning.”',
    [['”Det spelar ingen roll vad du har på dig.”','Hjälper det Albin att veta vad som gäller?'],['”Tjejer och killar får välja mellan kostym och klänning.”','Vem blir utan i den meningen?']],
    ['Vad behöver Albin, och vad behöver Kim?','Pröva varje text på alla tre. Får någon problem?'],
    'Texten säger vad som väntas men delar inte upp efter kön. Albin får sin trygghet, Saga sin kostym, och Kim nämns inte som ett undantag. Så ändrar man en norm utan att ta bort det bra i den.', FEST),
  V('I en klubb brukar alla 25 medlemmarna skrika en ramsa. 20 tycker att det är tråkigt. 22 svarar att de tror att de andra gillar den. Varför lever normen kvar?', 'Var och en tror sig vara ganska ensam om sin åsikt.',
    [['De flesta tycker egentligen att ramsan är rolig att skrika.','Hur många tyckte att den var tråkig?'],['Klubben har skrivit in i sina regler att alla ska skrika.','Står det något om skrivna regler?']],
    ['Vad tycker de flesta, och vad tror de att andra tycker?','Tänk dig att alla är tysta om sin åsikt. Vad ser man då?'],
    'Alla ser att andra skriker med och tror att de vill. Ingen säger något. En anonym fråga eller en enda röst kan räcka för att normen ska falla.'),
  V('I ett land är ungefär 9 av 10 förskollärare kvinnor (skrivet för övningen). Någon säger: ”Det visar att män inte passar för yrket.” Vad är svagheten i resonemanget?', 'Siffran visar hur det är men inte varför.',
    [['Siffran är för låg för att betyda något.','Är 9 av 10 en liten andel?'],['Siffran gäller bara dem som redan arbetar.','Är det ett fel, om man vill veta hur det är i yrket?']],
    ['Vad mer än förmåga kan påverka vilket yrke någon väljer?','Tänk på vad som kan ha hänt långt innan någon söker ett arbete.'],
    'Normer, lön, förebilder och vad andra säger kan påverka valet. Statistik beskriver ett läge. För att förklara det behövs andra undersökningar. Den som arbetar i yrket har redan visat att kön inte avgör förmågan.'),
  V('Tabellen visar två annonser för samma borrmaskin. Vad gör annons 1 som annons 2 inte gör?', 'Den säger vem som borde borra.',
    [['Den berättar hur stark maskinen är.','I vilken annons finns fakta om maskinen?'],['Den visar att maskinen är av bra kvalitet.','Finns det något om kvalitet i annons 1?']],
    ['Vem får läsaren se i varje annons?','Tänk på vem som kan känna att annonsen inte är till för dem.'],
    'Annons 1 kopplar borrandet till pappor. Annons 2 handlar om hyllan och om maskinen. Reklam behöver inte ljuga för att föra en norm vidare. Det räcker att samma bild visas många gånger.',
    TABELL('Två annonser (skrivet för övningen)', ['','Annons 1','Annons 2'], [['Text','”Till världens bästa pappa”','”Hyllan sitter på en kvart”'],['Bild','man med borr','händer och en hylla'],['Fakta','inga','18 volt, 1,2 kg']])),
  V('Ett badhus söker en badvakt. Vilket krav är sakligt, alltså har med arbetet att göra?', '”Du ska kunna simma och livrädda.”',
    [['”Du ska vara en ung person i laget.”','Räddar man bättre av att vara i en viss ålder?'],['”Du ska ha svenska som modersmål.”','Räcker det att kunna språket, eller måste det vara det första man lärde sig?']],
    ['Vad måste en badvakt klara på jobbet?','Fråga om varje krav: Skulle arbetet bli farligare utan det?'],
    'Att livrädda är själva arbetet. Kraven på ålder och modersmål stänger ute människor som kan klara jobbet bra. Sådana krav kan vara diskriminering, för ålder och etnisk tillhörighet finns i lagen.'),
  V('Tabellen visar två lagar i Sverige. Någon säger: ”Först ändras vad folk tycker, sedan ändras lagen, och så är det klart.” Vad missar personen?', 'Att en ny lag också kan påverka vad folk tycker',
    [['Att lagar aldrig har något med normer att göra','Varför skulle riksdagen ändra en lag om ingen tyckte annorlunda?'],['Att alla i ett land byter åsikt samma dag','Är det troligt? Och vad har det med lagen att göra?']],
    ['Kan påverkan gå åt båda hållen?','Tänk på ett barn som växer upp efter 2009. Vad ser det som vanligt?'],
    'Människor krävde lika rätt, och lagen ändrades. När fler par sedan kunde gifta sig blev det vanligare att se. Normer och lagar påverkar varandra fram och tillbaka, och arbetet blir sällan ”klart”.',
    TABELL('Par av samma kön i Sverige', ['År','Vad blev möjligt?'], [['1995','att registrera partnerskap'],['2009','att gifta sig']])),
  V('Sofia är döv och talar svenskt teckenspråk. Sofia säger: ”För mig är det ett språk och en kultur, inte ett fel som ska lagas.” En annan döv person ser det mest som en funktionsnedsättning. Hur kan man hantera det?', 'Låta var och en beskriva sin egen identitet',
    [['Använda det ord som lagen använder för alla','Säger lagen hur en person känner sig?'],['Låta de flesta i gruppen avgöra vad som gäller','Vad händer med den som känner annorlunda?']],
    ['Vem vet bäst hur Sofia ser på sig själv?','Två personer i samma grupp svarar olika. Måste en av dem ha fel?'],
    'Båda beskriver sig själva, och båda kan ha rätt om sig. Lagen behöver ord för att skydda människor, men orden bestämmer inte någons identitet. Fråga och lyssna i stället för att gissa.'),
  V('Tim har nagellack, och några i klassen kommenterar det elakt varje dag. En kompis säger: ”Ta bort lacket, så slutar de.” Vad är en bättre väg?', 'Kompisen följer med Tim till en vuxen på skolan.',
    [['Kompisen ber Tim att vänta och se om det går över.','Hur länge har det pågått? Vem får bära problemet då?'],['Kompisen börjar kommentera de andras kläder i stället.','Får Tim det bättre av det?']],
    ['Vem är det som behöver ändra sitt beteende?','Rådet lägger ansvaret på Tim. Vem har ansvar för att elakheter i skolan slutar?'],
    'Tim har inte gjort något fel. Skolan är skyldig att ta reda på vad som händer och få det att sluta. Prata med en lärare, kurator eller annan vuxen. Bris finns på 116 111.')
];

omrade({ arskurs:8, amne:'samhallskunskap', omrade:'individer-och-gemenskaper', namn:'Individer och gemenskaper',
  vadKanDu:[
    { del:'samhallskunskap-ak8-identitet-och-normer', spar:1, uppgift:N1[2] }, { del:'samhallskunskap-ak8-identitet-och-normer', spar:1, uppgift:N1[3] },
    { del:'samhallskunskap-ak8-identitet-och-normer', spar:2, uppgift:N2[4] }, { del:'samhallskunskap-ak8-identitet-och-normer', spar:2, uppgift:N2[7] },
    { del:'samhallskunskap-ak8-identitet-och-normer', spar:3, uppgift:N3[3] }, { del:'samhallskunskap-ak8-identitet-och-normer', spar:3, uppgift:N3[5] }
  ],
  delar:{
    'samhallskunskap-ak8-identitet-och-normer': {
      titel:'Identitet och normer',
      forklaring:[
        '[[Normer]] är förväntningar på hur man ska vara. De är oftast inte nedskrivna. Vi lär oss dem genom att se vad andra gör. Vi lär oss också av [[sanktioner]], till exempel ett leende eller en suck.',
        'Normer kan göra vardagen enklare, som att man ställer sig i kö. De kan också begränsa, till exempel när ett yrke ses som bara för män. Då bygger de ofta på en [[stereotyp]], en förenklad bild av en hel grupp.',
        'Din [[identitet]] är vem du är och känner dig vara. Människor har olika kön, [[könsidentitet]], [[sexuell läggning]], funktionsförmåga och familj. Normer säger ibland att bara en del av det är vanligt. Men normer kan ändras, och det har de alltid gjort.',
        'Lagen förbjuder [[diskriminering]] av sju skäl, bland annat kön, ålder och religion. Diskrimineringsombudsmannen, DO, arbetar mot den. Blir du eller någon annan illa behandlad? Berätta för en vuxen på skolan eller ring Bris på 116 111.'
      ],
      exempel:{ titel:'Exempel: Undersök en norm', steg:[
        'I en hiss står alla med ansiktet mot dörren. Ingen har bestämt det.',
        'Vad är normen? Man vänder sig mot dörren och pratar lågt.',
        'Vad händer om någon gör tvärtom? De andra tittar undrande. Det är en sanktion.',
        'Vem får hjälp av normen? Den som vill vara i fred. Vem kan begränsas? Den som behöver be om hjälp med knapparna.',
        'Kan den ändras? Ja, om några börjar säga hej.'] },
      ord:{ 'normer':'Förväntningar på hur man ska vara och bete sig.', 'norm':'En förväntan på hur man ska vara och bete sig.', 'sanktioner':'Reaktioner som visar om man har följt en norm, till exempel beröm eller en suck.', 'stereotyp':'En förenklad bild av hur alla i en grupp är.', 'identitet':'Vem man är och känner sig vara.',
        'könsidentitet':'Det kön man känner sig som. En del känner sig som varken kvinna eller man.', 'sexuell läggning':'Vilka man kan bli kär i, till exempel om man är heterosexuell, homosexuell eller bisexuell.', 'diskriminering':'När någon behandlas sämre av ett skäl som finns i lagen, till exempel kön eller ålder.', 'funktionsnedsättning':'När kroppen, synen, hörseln eller tänkandet fungerar på ett sätt som omgivningen inte alltid är byggd för.',
        'könsöverskridande identitet eller uttryck':'Lagens ord för att någon inte följer normerna för kön, till exempel i kläder eller i hur den känner sig.', 'etnisk tillhörighet':'Till exempel nationellt ursprung eller hudfärg.', 'saklig':'Något som har med saken att göra.', 'vårdnadshavare':'Den som har ansvar för ett barn enligt lagen.', 'partnerskap':'En form för par av samma kön före 2009, som liknade äktenskap.', 'kindpussa':'Att hälsa genom att pussa på eller nära kinden.' },
      antal:8, spar:{ 1:N1, 2:N2, 3:N3 },
      skriv:{
        uppgift:'Välj en av normerna: ”Man kommer i tid”, ”Man hälsar på grannar i trapphuset” eller ”Man pratar inte med främlingar på bussen”. Undersök vem den hjälper, vem den kan begränsa och hur den kan ändras. Skriv om påhittade personer, inte om dig själv. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad en norm är och vilken jag har valt.','Jag ger ett exempel på någon som får hjälp och någon som begränsas.','Jag ger ett förslag på hur normen kan ändras.','Jag har skrivit 6–8 meningar.'],
        exempel:'En norm är … Den hjälper till exempel den som … Men för den som …',
        modell:{
          1:'En norm är en förväntan på hur man ska göra. Jag har valt normen att man kommer i tid. Den hjälper Noor, som slipper stå och vänta på de andra. Den begränsar Elof, som åker med en buss som ofta är sen. Elof kan få sura blickar, fast det är bussen som är försenad. Gruppen kan ändra normen genom att säga att det är okej att komma tio minuter sent.',
          2:'En norm är en förväntan som oftast inte är nedskriven. Jag undersöker normen att man hälsar på grannar i trapphuset. Den hjälper Berit, som bor ensam och blir glad av ett hej. Den kan begränsa Emil, som är blyg och ibland väntar bakom dörren tills trappan är tom. Om Emil inte hälsar kan grannarna tro att Emil är otrevlig. Det är en negativ sanktion. Normen kan bli snällare om en nick eller ett leende också räknas.',
          3:'En norm är en förväntan som vi ofta märker först när någon bryter mot den. Jag har valt normen att man inte pratar med främlingar på bussen. Den hjälper Aron, som har arbetat hela natten och vill vila. Den kan däremot begränsa Mirjam, som är ny i staden och inte vågar fråga om vägen. Ingen har förbjudit samtal, men en blick räcker som sanktion. Därför kan många sitta tysta fast de gärna hade pratat. Normen kan ändras om några börjar ställa korta, vänliga frågor och märker när någon vill vara i fred. Då finns lugnet kvar, men det blir enklare att be om hjälp.' } }
    }
  }
});
})();
/* === SLUT: individer-och-gemenskaper === */
