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

omrade({ arskurs:8, amne:'samhallskunskap', omrade:'beslutsfattande-och-politiska-ideer', namn:'Beslutsfattande och politiska idéer',
  vadKanDu:[
    { del:'samhallskunskap-ak8-politiska-ideer', spar:1, uppgift:P1[3] }, { del:'samhallskunskap-ak8-politiska-ideer', spar:1, uppgift:P1[6] },
    { del:'samhallskunskap-ak8-politiska-ideer', spar:2, uppgift:P2[6] }, { del:'samhallskunskap-ak8-politiska-ideer', spar:2, uppgift:P2[7] },
    { del:'samhallskunskap-ak8-politiska-ideer', spar:3, uppgift:P3[2] }, { del:'samhallskunskap-ak8-politiska-ideer', spar:3, uppgift:P3[4] }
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
