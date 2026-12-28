/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 5: Natur och miljö. */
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

/* Bladet som en fabrik: pilar in till vänster, pilar ut till höger. */
const FABRIK = { figure:`<svg viewBox="0 0 300 170" role="img" aria-label="En ruta där det står Grönt blad i ljus. Två pilar går in i rutan: vatten och koldioxid. Två pilar går ut ur rutan: socker och ett frågetecken."><rect x="110" y="30" width="80" height="110" rx="10" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><text x="150" y="80" text-anchor="middle">Grönt</text><text x="150" y="97" text-anchor="middle">blad i ljus</text>${[[62,'vatten'],[117,'koldioxid']].map(([y, t]) => `<text x="50" y="${y - 8}" text-anchor="middle">${t}</text><line x1="12" y1="${y}" x2="98" y2="${y}" stroke="currentColor" stroke-width="2"/><path d="M98 ${y - 5} L108 ${y} L98 ${y + 5} Z" fill="currentColor"/>`).join('')}${[[62,'socker'],[117,'?']].map(([y, t]) => `<text x="240" y="${y - 8}" text-anchor="middle">${t}</text><line x1="192" y1="${y}" x2="278" y2="${y}" stroke="currentColor" stroke-width="2"/><path d="M278 ${y - 5} L288 ${y} L278 ${y + 5} Z" fill="currentColor"/>`).join('')}</svg>` };
const BUBBLOR = STAPLAR('Bubblor på en minut', 'bubblor', 40, 10, [['lampan nära',35],['längre bort',15],['släckt',0]]);
const AVSTAND = TABELL('Bubblor med syre på en minut', ['Lampan','Bubblor'], [['10 cm bort','42'],['20 cm bort','19'],['40 cm bort','6'],['släckt','0']]);
const SALLAD = TEXT('Sallad utan jord',
  'I ett växthus växer flera tusen salladsplantor. Men där finns ingen jord. Plantorna sitter i hål i långa rännor, och rötterna hänger ner i vatten.',
  'I vattnet finns lite mineraler. Det är ämnen som växter annars tar upp ur jorden. De behövs, men bara i små mängder.',
  'Över plantorna sitter starka lampor. På vintern är de tända många timmar varje dag. Luften i växthuset byts ut hela tiden med stora fläktar.',
  'Efter några veckor har varje litet frö blivit ett stort salladshuvud. Personalen skördar, sköljer rännorna och sätter dit nya små plantor. Ingen har burit in en enda säck jord.');
const BURK = TEXT('Trädgården i glasburken',
  'Sara har en stor glasburk med lock. I burken finns fuktig jord, en liten ormbunke och lite mossa. Locket har varit stängt i två år. Ändå är växterna gröna.',
  'Vattnet går runt. Det blir droppar på glaset och rinner ner i jorden igen.',
  'Gaserna går också runt. I ljuset tar växterna in koldioxid och släpper ut syre. Men växterna använder också syre, dygnet runt. Det gör även de små nedbrytarna i jorden. När levande varelser använder syre bildas koldioxid.',
  'Burken står på en ljus hylla, men inte i stark sol. Då skulle det bli för varmt där inne.');
const DAMM = TABELL('Syre i vattnet i en damm', ['Klockan','Syre (mg per liter)'], [['06','5'],['12','8'],['18','10'],['24','7']]);

const S1 = [
  V('Maja ställer en tomatplanta i ett soligt fönster. I vilken del av plantan görs det mesta av sockret?', 'I de gröna bladen',
    [['I de vita rötterna','Rötterna ligger i mörk jord. Vilken del av plantan får mest ljus?'],['I jorden i krukan','Jorden är ingen del av plantan. Vilken del av plantan får mest ljus?']],
    ['Vad behöver växten från solen för att göra socker?','Leta efter den del som är grön och vänd mot ljuset.'],
    'Fotosyntesen sker i växtens gröna delar, och mest i bladen. Där når ljuset fram.'),
  T('Figuren visar vad som går in i ett blad och vad som kommer ut. Vilken gas ska stå vid frågetecknet?', 'syre', ['syret','syrgas','syrgasen','o2'],
    [['koldioxid','Koldioxiden är på väg in i bladet. Vilken gas kommer ut?'],['luft','Luft är en blandning av flera gaser. Vilken av dem är det som bladet gör?'],['vatten','Vattnet är på väg in. Vilken gas bildas i bladet?']],
    ['Vilken gas andas människor och djur in för att leva?','Koldioxid går in. Leta efter den andra gasen i förklaringen om fotosyntes.'],
    'I fotosyntesen gör bladet socker. Samtidigt bildas syre, som går ut i luften.', 'Vad heter gasen som bildas när växten gör socker?', FABRIK),
  V('Tre likadana krukväxter står i samma rum. Vilken av dem kan göra mest socker?', 'Växt 3',
    [['Växt 1','Vad fattas för växt 1? Läs raden igen.'],['Växt 2','Vad fattas för växt 2? Läs raden igen.']],
    ['Vad behöver en växt för att göra socker?','Luft med koldioxid finns i hela rummet. Kontrollera ljuset och vattnet, en rad i taget.'],
    'Växt 3 har både ljus och vatten, och koldioxiden finns i luften. Växt 1 saknar ljus och växt 2 saknar vatten.',
    TABELL('Krukväxterna', ['Växt','Plats','Jorden'], [['Växt 1','i ett mörkt skåp','fuktig'],['Växt 2','i fönstret','helt torr'],['Växt 3','i fönstret','fuktig']])),
  V('Det regnar på marken runt en solros. Hur kommer vattnet till bladen?', 'Rötterna tar upp det och stjälken leder det uppåt.',
    [['Bladen dricker regnet, och stjälken leder det nedåt.','Det mesta av vattnet hamnar i marken. Vilken del av solrosen finns där?'],['Solen drar upp det ur marken och in i bladen.','Solen ger ljus. Vilken del av solrosen sitter nere i den blöta jorden?']],
    ['Vilken del av solrosen når vattnet i jorden?','Följ vägen nerifrån och upp.'],
    'Rötterna tar upp vatten ur jorden. I stjälken finns tunna rör som leder vattnet upp till bladen.'),
  V('Omar säger: ”Jorden är växtens mat.” Vad lever växten av egentligen?', 'Socker som den gör själv',
    [['Jord som rötterna äter','Rötterna tar upp vatten och små mängder mineraler. Vad gör bladen i ljuset?'],['Vatten från vattenkannan','Vatten behövs, men det är inte hela svaret. Vad gör bladen av vattnet?']],
    ['Vad gör bladen när det är ljust?','En växt har ingen mun. Den gör sin egen mat.'],
    'Växten gör socker av vatten och koldioxid med hjälp av ljus. Sockret är växtens mat. Ur jorden kommer vatten och lite mineraler.'),
  O('Hur växer en växt? Ordna det som händer.', ['Växten bygger ett nytt blad av sockret.','Vatten och koldioxid kommer in i växten.','Socker görs i ljuset.'], 'BCA',
    ['Vad måste växten ha innan den kan göra något?','Först kommer det som behövs in. Sedan görs något av det. Till sist används det.'],
    'Först kommer vatten och koldioxid in (B). Sedan görs socker i ljuset (C). Till sist används sockret när växten bygger ett nytt blad (A).', 'Kan växten bygga av sockret innan sockret är gjort?'),
  V('En krukväxt har stått länge vid ett fönster. Nu lutar nästan alla blad mot rutan. Vad vinner växten på det?', 'Bladen får mer ljus.',
    [['Bladen får mer jord.','Jorden ligger i krukan. Vad kommer in genom rutan?'],['Bladen får mer socker från solen.','Solen skickar inget socker. Vad är det som kommer från solen?']],
    ['Vad kommer in genom ett fönster på dagen?','Tänk på vad bladen använder när de gör socker.'],
    'Växten växer mot ljuset. Med mer ljus på bladen kan den göra mer socker.'),
  N('Vattenpest är en växt som lever under vatten. I ljus kommer det små bubblor med syre från den. En klass räknar bubblorna. Hur många fler bubblor kom det när lampan var nära än när den var längre bort?', 20,
    [[35,'Det är alla bubblor när lampan var nära. Hur många var det när den var längre bort?'],[15,'Det är bubblorna när lampan var längre bort. Hur stor är skillnaden mellan staplarna?'],[50,'Du har lagt ihop talen. Vad gör man för att få reda på hur många fler?']],
    ['Vilka två staplar ska du jämföra?','Läs av båda staplarna. Räkna sedan ut skillnaden.'],
    '35 − 15 = 20. Det kom 20 fler bubblor när lampan var nära.', BUBBLOR),
  V('Det är natt och helt mörkt ute. Vad gör en björk inte då?', 'Den gör inget nytt socker.',
    [['Den använder inget syre.','En björk lever också på natten. Använder levande växter syre?'],['Den lever inte, för solen är borta.','Björken är grön och levande nästa morgon också. Vad i björken behöver ljus?']],
    ['Vad behöver fotosyntesen som saknas på natten?','Björken lever hela dygnet. Men en sak kan den bara göra i ljus.'],
    'Fotosyntesen behöver ljus. På natten gör björken inget nytt socker. Men den lever och använder syre, precis som på dagen.')
];
const S2 = [
  V('Vattenpest lever under vatten. I ljus kommer det bubblor med syre från växten. Varför blev det färre bubblor när lampan flyttades bort?', 'Mindre ljus ger mindre fotosyntes.',
    [['Växten hade slut på vatten.','Vattenpest lever nere i vattnet. Vad ändrades när lampan flyttades?'],['Växten behövde mer syre från lampan.','En lampa ger inget syre. Vad ger den?']],
    ['Vad får växten mindre av när lampan står längre bort?','Bubblorna är syre. När bildas syre i en växt?'],
    'Syret bildas i fotosyntesen, och den behöver ljus. Med mindre ljus går fotosyntesen långsammare. Då blir det färre bubblor.', BUBBLOR),
  V('Vad visar växthuset om hur växter växer?', 'En växt kan bli stor utan att stå i jord.',
    [['En växt kan bli stor utan att få något ljus.','Vad sitter över plantorna, och när är det tänt?'],['En växt kan bli stor utan att få några mineraler.','Läs om vattnet i rännorna. Vad finns i det?']],
    ['Vad fattas i växthuset som brukar finnas i en rabatt?','Gå igenom vad plantorna får: vatten, mineraler, ljus och luft.'],
    'Salladen fick vatten, mineraler, ljus och luft med koldioxid, men ingen jord. Ändå blev den stor. Växten är alltså inte byggd av jord.', SALLAD),
  V('En vinterdag går alla lampor i växthuset sönder. Vad får plantorna då mindre av i sina blad?', 'Socker',
    [['Mineraler','Mineralerna finns i vattnet, och det rinner som vanligt. Vad behöver bladen ljus till?'],['Koldioxid','Koldioxiden finns i luften som fläktarna byter ut. Vad behöver bladen ljus till?']],
    ['Vad används ljuset från lamporna till?','Tänk på vad ett blad gör när det är ljust.'],
    'Utan starkt ljus går fotosyntesen långsamt. Då görs det mindre socker, och plantorna växer sämre.', SALLAD),
  V('Noah säger: ”Människor andas in syre. Växter tar bara in koldioxid.” Vad har Noah missat?', 'Växter använder också syre.',
    [['Växter tar aldrig in koldioxid.','Växter behöver koldioxid för att göra socker. Vilken gas till behöver de för att leva?'],['Människor andas in ren koldioxid.','Människor behöver syre. Stämmer det som Noah säger om växterna?']],
    ['Vilken gas behöver nästan allt levande, dygnet runt?','Ordet ”bara” är viktigt i det Noah säger.'],
    'Växter tar in koldioxid i ljus. Men de lever och behöver också syre, både dag och natt. I starkt ljus gör de mer syre än de använder.'),
  V('En potatisplanta tappar nästan alla blad mitt i sommaren. Vad händer troligen med potatisarna i jorden?', 'De växer sämre.',
    [['De växer lika bra, för de får sin mat av jorden.','Ur jorden kommer vatten och lite mineraler. Var görs sockret?'],['De växer bättre, för de får mer ljus.','Potatisarna ligger i mörk jord. Vilken del av plantan använder ljuset?']],
    ['Vad gör bladen som potatisarna behöver?','Växten kan flytta socker från en del till en annan. Vad händer när det görs mindre?'],
    'Med få blad görs mindre socker. Då blir det mindre som kan föras ner och sparas i potatisarna.'),
  O('En damm med vattenväxter täcks av en tjock, svart duk. Ordna det som händer.', ['Växterna slutar göra syre.','Det blir mindre syre i vattnet.','Växterna får inget ljus.'], 'CAB',
    ['Vad är det första som duken stoppar?','Varje händelse ska orsaka nästa.'],
    'Duken stoppar ljuset (C). Utan ljus blir det ingen fotosyntes, så växterna gör inget syre (A). Växter och djur fortsätter använda syre, så det blir mindre kvar (B).', 'Vad är det duken stoppar allra först?'),
  V('En del odlare släpper in mer koldioxid i sina växthus när det är ljust. Varför gör de det?', 'Då kan plantorna göra mer socker.',
    [['Då slipper plantorna få vatten.','Plantorna behöver vatten ändå. Vad gör bladen av koldioxid?'],['Då blir det mer jord åt plantorna.','Koldioxid är en gas och blir inte jord. Vad gör bladen av den?']],
    ['Vad använder växten koldioxid till?','Koldioxid är en av de saker som växten bygger sitt socker av.'],
    'Koldioxid behövs i fotosyntesen. Med mer koldioxid, och nog med ljus och vatten, kan plantorna göra mer socker och växa bättre.'),
  T('Ett träd bygger ved av ett ämne från luften. Vilket ämne är det?', 'koldioxid', ['koldioxiden','co2'],
    [['syre','Syre bildas i fotosyntesen. Vilken gas går in i bladen?'],['vatten','Vatten kommer upp genom rötterna. Vilken gas från luften använder bladen?'],['kol','Nära. Vad heter gasen i luften som innehåller kol?'],['kväve','Den gasen finns i luften, men bladen gör inte socker av den. Vilken gas använder de?']],
    ['Vilken gas tar bladen in när de gör socker?','Namnet på gasen har fyra stavelser.'],
    'Bladen tar in koldioxid och gör socker av den och av vatten. Trädet använder sockret för att bygga ved. Därför kommer en stor del av trädet från luften.', 'Vilken gas går in i bladet i fotosyntesen?'),
  V('En krukväxt har blad som är gröna i mitten och vita i kanten. Var i bladet görs sockret?', 'I den gröna mitten',
    [['I den vita kanten','Vilken färg har den del av en växt där fotosyntesen sker?'],['Lika mycket överallt','Ljuset når hela bladet. Men vad saknas i den vita delen?']],
    ['Vad är det i bladet som fångar ljuset?','Tänk på klorofyll. Vilken färg har det?'],
    'Klorofyllet är grönt och fångar ljuset. I den vita kanten finns nästan inget klorofyll, så där görs inget socker.')
];
const S3 = [
  V('En lind har vuxit i en park i hundra år. Elias tittar på marken runt den och säger: ”Om trädet var byggt av jord borde det vara en stor grop här.” Marken är platt. Vad talar det för?', 'Trädet är byggt av något annat än jord.',
    [['Trädet har slutat växa för länge sedan.','En lind växer så länge den lever. Vad skulle ha hänt med marken om trädet åt jord?'],['Trädet har fått ny jord varje gång det regnat.','Regn är vatten, inte jord. Vad säger den platta marken om vad trädet är byggt av?']],
    ['Vad borde ha hänt med jorden om trädet hade använt den?','Jämför vad Elias väntade sig med hur det ser ut.'],
    'Ett stort träd väger flera ton. Om allt kom från jorden skulle mycket jord vara borta. Trädet har byggts av koldioxid och vatten med hjälp av ljus.'),
  V('En klass räknar bubblorna från en vattenväxt. Lampan flyttas mellan mätningarna. Vilken slutsats passar bäst med tabellen?', 'Ju starkare ljus, desto mer syre.',
    [['Växten gör lika mycket syre hela tiden.','Jämför talen i den högra kolumnen. Är de lika?'],['Växten gör syre bara när lampan är 10 cm bort.','Titta på raderna för 20 cm och 40 cm. Var det helt utan bubblor?']],
    ['Vad händer med antalet bubblor för varje rad neråt?','Ljuset blir svagare när lampan flyttas bort. Hur ändras syret då?'],
    'Bubblorna blir färre när ljuset blir svagare, och utan ljus kommer inga alls. Mer ljus gav alltså mer syre.', AVSTAND),
  V('En klass räknar bubblor från en växt under vatten. De flyttar lampan, för de vill bara ändra ljuset. Vad mer kan ha varit olika mellan mätningarna?', 'Hur varmt vattnet var',
    [['Vilken sorts växt det var','Klassen använde samma växt hela tiden. Vad mer än ljus kommer från en stark lampa?'],['Hur lång en minut är','En minut är alltid lika lång. Vad mer än ljus kommer från en stark lampa?']],
    ['Hur blir luften runt en stark lampa som har lyst länge?','Tänk på vad som händer med vattnet när lampan står tätt intill.'],
    'En stark lampa kan värma vattnet när den står nära. Då är två saker olika, både ljuset och värmen. En lampa som inte blir varm gör försöket säkrare.', AVSTAND),
  V('Locket har varit stängt i två år. Varför har inte koldioxiden tagit slut?', 'Allt levande i burken gör ny koldioxid.',
    [['Växterna använder aldrig någon koldioxid.','Vad tar växterna in i ljuset, enligt texten?'],['Koldioxiden kommer in genom glaset.','Glaset och locket är täta. Vad bildas när levande varelser använder syre?']],
    ['Vem i burken använder syre, och vad bildas då?','Läs stycket om gaserna. Följ koldioxiden runt.'],
    'Växterna och nedbrytarna använder syre, och då bildas koldioxid. I ljuset tar växterna in den igen. Så går gaserna runt.', BURK),
  V('Tänk dig att burken ställs i ett mörkt skåp i flera månader. Vad är det största problemet för växterna?', 'De kan inte göra nytt socker.',
    [['Vattnet i burken tar slut.','Locket är stängt. Vart skulle vattnet ta vägen?'],['De får för mycket syre.','Vad behövs för att växterna ska göra syre? Finns det i skåpet?']],
    ['Vad fanns på hyllan som inte finns i skåpet?','Fundera på vad som stannar när ljuset försvinner.'],
    'Utan ljus blir det ingen fotosyntes. Växterna lever en tid på socker som de har sparat. Sedan har de inget kvar.', BURK),
  V('I dammen lever många växter och smådjur. Varför minskar syret mellan klockan 18 och 24?', 'Syre används, men inget nytt görs i mörkret.',
    [['Växterna andas bara in syre på natten, aldrig på dagen.','Växter använder syre hela dygnet. Vad är det de slutar göra när det blir mörkt?'],['Djuren sover, och då försvinner syret av sig självt.','Djuren använder syre också när de sover. Vad slutar växterna göra när det blir mörkt?']],
    ['När på dygnet fylls syret på, och av vem?','Allt levande i dammen använder syre hela tiden. Vad är det som ändras när solen går ner?'],
    'På dagen gör växterna mer syre än som används, så det ökar. När det blir mörkt stannar fotosyntesen. Men växter och djur använder fortfarande syre, så det minskar.', DAMM),
  O('En björk sparar socker till nästa år. Ordna händelserna. Börja på sommaren.', ['Det sparade sockret används till nya blad.','Bladen gör mycket socker.','Björken har inga blad och ingen fotosyntes.','En del av sockret sparas i stammen och rötterna.'], 'BDCA',
    ['När på året har björken blad?','Björken måste göra socker innan den kan spara det. Den måste spara det innan den kan använda det.'],
    'På sommaren gör bladen socker (B). En del sparas (D). På vintern är björken kal (C). På våren används det sparade sockret till nya blad (A).', 'Vad måste ha hänt innan björken kan använda sparat socker?'),
  V('En krukväxt har fått för mycket vatten i flera veckor. All luft mellan jordkornen är borta. Växten står i ljus, men mår dåligt. Vad är den bästa förklaringen?', 'Rötterna får för lite syre.',
    [['Rötterna får för lite ljus.','Rötter ligger alltid i mörk jord. Vad fanns i luften som nu är borta?'],['Rötterna kan inte längre göra socker.','Rötter gör aldrig socker. Vad fanns i luften som nu är borta?']],
    ['Vad finns i luft som levande delar av en växt behöver?','Växter behöver mer än koldioxid. Tänk på vad rötterna använder dygnet runt.'],
    'Rötterna lever och behöver syre. Normalt finns det luft mellan jordkornen. När vattnet fyller alla hål får rötterna för lite syre och tar skada.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'I starkt ljus görs mycket syre i fotosyntesen. Blir det mer än växten själv behöver?'],[2,'Växten lever på natten också. Vad behöver den då?'],[4,'Vad använder bladen när de gör socker?']],
    ['Vad behövs för att en växt ska göra syre?','Läs varje mening och fråga: Är det ljust eller mörkt? Kan fotosyntesen ske då?'],
    'Mening 3 stämmer inte. Syre bildas i fotosyntesen, och den stannar i mörker. Då använder växten syre men gör inget nytt syre.', { ...RADER('I starkt ljus gör växten mer syre än den använder.','I mörker använder växten syre.','I mörker gör växten mycket syre.','I ljus tar växten in koldioxid.'), instr:'Skriv meningens nummer.' })
];

/* ---------- Del 2: Djurens anpassningar ---------- */
/* Två fågelhuvuden i profil, vända åt höger: A med lång, nedåtböjd näbb, B med kort, tjock näbb */
const NABBAR = { figure:`<svg viewBox="0 0 300 190" role="img" aria-label="Två fågelhuvuden från sidan. Fågel A har en näbb som är lång, smal och böjd nedåt. Fågel B har en näbb som är kort och tjock."><text x="12" y="48">A</text><path d="M86 38 Q190 34 236 88 Q184 52 84 54 Z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="62" cy="46" r="26" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="70" cy="40" r="3" fill="currentColor"/><text x="12" y="146">B</text><path d="M84 129 L118 146 L84 159 Z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="62" cy="144" r="26" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="70" cy="138" r="3" fill="currentColor"/></svg>` };
const SNO = STAPLAR('Så djupt sjönk djuren i snön', 'cm', 40, 10, [['lodjur',10],['rådjur',35]]);
const SEGLARE = TEXT('Fågeln som nästan aldrig landar',
  'Tornseglaren är en mörk fågel med långa, smala vingar. Den flyger nästan hela livet. En ung tornseglare kan vara i luften i flera månader utan att landa.',
  'Maten finns också i luften. Tornseglaren flyger med öppen mun och fångar små insekter. Munnen är liten när den är stängd, men mycket bred när den öppnas.',
  'Benen är korta. Med de vassa klorna kan fågeln hålla sig fast på en vägg. Men på marken kan den nästan inte gå.',
  'Tornseglaren kommer till Sverige när sommaren börjar och bygger bo högt upp, ofta under takpannor. Redan i augusti flyger de flesta mot Afrika.');
const MATARE = TEXT('Fjärilen och de svarta träden',
  'Björkmätaren är en fjäril. De flesta är ljusa med små mörka prickar. Några få är nästan svarta. Fjärilarna ärver färgen av sina föräldrar.',
  'På dagen sitter fjärilen stilla på träd. Fåglar letar efter den och äter dem som de ser.',
  'På 1800-talet byggdes många fabriker i England. Röken innehöll sot, som gjorde trädens stammar mörka. Efter många år var nästan alla björkmätare nära fabrikerna svarta. På landet, där stammarna var ljusa, var de flesta fjärilar fortfarande ljusa.',
  'Långt senare blev luften renare. Stammarna nära fabrikerna blev ljusare igen.');
const TANG = TABELL('Pärlor som klassen hann ta upp', ['Tång','Pärlor på ytan','Pärlor djupt i sanden'], [['kort tång','16','2'],['lång tång','9','12']]);

const A1 = [
  V('Uttern jagar fisk i kallt vatten, också på vintern. Vad hjälper den att hålla värmen?', 'Den mycket täta pälsen',
    [['Den långa svansen','Svansen hjälper uttern att simma. Vad ligger runt hela kroppen?'],['De känsliga morrhåren','Morrhåren hjälper uttern att hitta fisk. Vad ligger runt hela kroppen?']],
    ['Vad har uttern mellan huden och det kalla vattnet?','Tänk på vad en tjock jacka gör på vintern.'],
    'Utterns päls är så tät att den håller kvar luft. Luften gör att uttern inte förlorar så mycket värme i vattnet.'),
  V('Ökenräven lever i en het öken. På dagen ligger den i en håla under sanden. På natten är den ute och jagar. Hur hjälper det beteendet räven?', 'Den slipper den värsta hettan.',
    [['Den slipper leta efter mat.','Räven jagar på natten. Vad är det som är värst mitt på dagen i öknen?'],['Den får mer solljus.','Under sanden är det mörkt. Hur är det ovanför sanden mitt på dagen?']],
    ['Hur är det ute i öknen mitt på dagen?','Jämför hur varmt det är i solen med hur varmt det är i en håla.'],
    'I hålan är det svalare än uppe i solen. På natten blir det svalare i öknen, och då kan räven jaga.'),
  V('Vilken näbb passar bäst för att dra upp maskar djupt ur mjuk lera?', 'Näbb A',
    [['Näbb B','Hur långt ner i leran skulle den näbben nå?'],['Båda lika bra','Jämför näbbarna. Når de lika djupt?']],
    ['Var finns maten?','Jämför hur långa näbbarna är. Vilken når längst ner?'],
    'Näbb A är lång och smal och når djupt ner i leran. Storspoven har en sådan näbb. Näbb B är kort och stark och passar till att knäcka frön.', NABBAR),
  T('En vandrande pinne är en insekt. Den är smal och brun och ser ut som en kvist. Fåglar flyger ofta förbi utan att se den. Vad kallas en sådan färg och form med ett ord?', 'kamouflage', ['kamoflage','kamouflaget','camouflage','kamuflage','ett kamouflage'],
    [['anpassning','Ja, det är en anpassning. Men vilken sort? Vad kallas det när djuret smälter in?'],['förklädnad','Det liknar det. Men vilket ord används om djur som smälter in i sin livsmiljö?']],
    ['Vad kallas det när ett djur smälter in i det som finns runt om?','Ordet börjar på k. Det används också om gröna och bruna kläder som inte ska synas i skogen.'],
    'Det kallas kamouflage. Färgen och formen gör att insekten inte syns bland kvistarna.', 'Tänk på att smälta in. Vad kallas det?'),
  V('En anpassning kan vara en del av kroppen eller ett beteende. Vilken av de här är ett beteende?', 'Björnen ligger i ide på vintern.',
    [['Björnen har en tjock päls.','Pälsen sitter på björnen. Vad är något som björnen gör?'],['Björnen har långa klor.','Klorna är en del av tassen. Vad är något som björnen gör?']],
    ['Vad är skillnaden mellan att ha något och att göra något?','Leta efter det som inte är en del av kroppen.'],
    'Ett beteende är något djuret gör. Björnen ligger i ide när det finns lite mat. Päls och klor är delar av kroppen.'),
  V('Hur ska meningen sluta? ”Lodjuret har breda tassar för att …”', 'inte sjunka så djupt i snön.',
    [['höra sitt byte på långt håll.','Det gör lodjuret med öronen. Vad används tassarna till?'],['smälta in bland träden.','Det handlar om pälsens färg. Vad används tassarna till?']],
    ['Var går lodjuret på vintern?','Jämför med att gå i snö med smala skor eller med breda snöskor.'],
    'Breda tassar fördelar vikten på en större yta. De fungerar ungefär som snöskor, så lodjuret sjunker inte så djupt.'),
  V('Fladdermusen jagar insekter i mörkret. Den skickar ut höga ljud som studsar mot insekten och kommer tillbaka. Vilket sinne hittar den insekten med?', 'Hörseln',
    [['Luktsinnet','Fladdermusen skickar ut ljud. Vilket sinne tar emot ljud?'],['Smaken','Den kan smaka först när insekten är fångad. Vilket sinne tar emot ljud?']],
    ['Vad är det som studsar tillbaka till fladdermusen?','Tänk på ett eko i ett stort rum. Hur märker du det?'],
    'Fladdermusen lyssnar efter ekot av sitt eget ljud. Så kan den veta var insekten är, fast det är mörkt.'),
  O('Hur klarar björnen vintern? Ordna det som händer. Börja i slutet av sommaren.', ['Björnen ligger i ide och äter ingenting.','Björnen äter mycket bär och får ett tjockt lager fett.','Björnen kommer ut ur idet och letar mat.'], 'BAC',
    ['När finns det mogna bär i skogen?','Björnen lever på sitt fett när den ligger i ide. När måste den ha ätit?'],
    'I slutet av sommaren äter björnen mycket (B). Under vintern ligger den i ide och lever på sitt fett (A). På våren kommer den ut (C).', 'Vad måste björnen göra innan den kan ligga en hel vinter utan mat?'),
  V('Tornseglaren äter bara insekter som flyger. På vintern flyger nästan inga insekter i Sverige. Vilket beteende gör att den får mat ändå?', 'Den flyttar till varmare länder.',
    [['Den sover i ett ide i marken.','Det gör till exempel björnen. Men tornseglaren har långa vingar. Vad kan den göra?'],['Den börjar äta frön vid fågelbord.','Den äter bara insekter som flyger. Var finns det sådana på vintern?']],
    ['Var finns det flygande insekter när det är vinter här?','Tänk på vad många fåglar gör på hösten.'],
    'Tornseglaren flyger till Afrika. Där finns det insekter i luften också när det är vinter i Sverige.')
];
const A2 = [
  V('En egenskap kan vara bra på ett sätt och sämre på ett annat. Vad är tornseglaren sämre på?', 'Att gå på marken',
    [['Att fånga insekter i luften','Hur ser munnen ut när den öppnas, enligt texten?'],['Att hålla sig fast på en vägg','Vad står det om klorna?']],
    ['Vad står det om fågelns ben?','Leta efter ordet ”men”. Vad kommer efter det?'],
    'Benen är korta och passar inte för att gå. Men tornseglaren lever nästan hela tiden i luften, så där passar kroppen bra.', SEGLARE),
  V('En sommar är det kallt och regnigt i flera veckor. Hur påverkar det troligen tornseglaren?', 'Den får mindre mat.',
    [['Den får mer mat.','Vad äter tornseglaren? Flyger det mycket sådant i kallt regn?'],['Den märker ingen skillnad.','Var hittar tornseglaren sin mat? Hur blir det där när det regnar?']],
    ['Vad äter tornseglaren, och var finns maten?','Fundera på hur många små insekter du ser i luften när det regnar.'],
    'Tornseglaren fångar insekter som flyger. I kyla och regn flyger få insekter. En anpassning till en viss sorts mat gör djuret beroende av den maten.', SEGLARE),
  V('Ökenräven är en liten räv med mycket stora öron. Hur hjälper öronen räven i hettan?', 'Kroppen släpper ut värme genom dem.',
    [['De samlar vatten när det regnar.','Det regnar nästan aldrig i öknen. Vad flyter genom öronen och är varmt?'],['De håller kvar värmen i kroppen.','Behöver räven bli varmare i öknen? Vad behöver den i stället?']],
    ['Vad är rävens största problem en varm dag?','Öronen är tunna och har mycket blod nära huden. Vart kan värmen i blodet ta vägen?'],
    'Blodet är varmt. När det rinner genom de stora, tunna öronen går värme ut i luften. Öronen hjälper också räven att höra byten under sanden.'),
  V('En flundra är en platt fisk som ligger på botten. Huden kan bli ljusare eller mörkare. Flundran simmar från ljus sand till mörka stenar och lägger sig där. Vad händer troligen?', 'Huden blir mörkare.',
    [['Huden blir ljusare.','Hur skulle en ljus fisk synas mot mörka stenar?'],['Huden blir genomskinlig.','Huden kan ändra färg, men inte försvinna. Vilken färg har den nya botten?']],
    ['Vilken färg gör att fisken syns minst på den nya platsen?','Tänk på kamouflage. Fisken ska likna botten.'],
    'Flundran får en färg som liknar botten. På mörka stenar blir den mörkare. Då är det färre rovdjur och byten som upptäcker den.'),
  V('Elias säger: ”Lodjuret tränade i snön tills tassarna blev breda.” Vad stämmer bättre?', 'Tassarnas form har ärvts från föräldrarna.',
    [['Lodjuret önskade sig breda tassar och fick det.','Kan ett djur ändra sin kropp genom att önska? Varifrån får en unge sin kropp?'],['Tassarna växer när de blir kalla.','Lodjuret har breda tassar på sommaren också. Varifrån får en unge sin kropp?']],
    ['Varför har redan en liten lodjursunge stora tassar?','Tänk på ordet ärva.'],
    'Lodjuret har ärvt sina tassar. För länge sedan klarade sig de med breda tassar bäst i snön och fick flest ungar. Därför har nästan alla lodjur sådana tassar i dag.'),
  T('På hösten gömmer ekorren nötter och kottar. Dem äter den på vintern. Är den anpassningen en del av kroppen eller ett beteende?', 'beteende', ['ett beteende','beteendet','beteenden'],
    [['kropp','Tänderna och tassarna hör till kroppen. Men att gömma mat, är det något ekorren har eller gör?'],['kroppen','Att gömma mat, är det något ekorren har eller något den gör?'],['en del av kroppen','Att gömma mat, är det något ekorren har eller något den gör?']],
    ['Är det här något ekorren har, eller något den gör?','Leta efter det ord i meningen som berättar vad ekorren gör på hösten.'],
    'Att gömma mat är något ekorren gör. Därför är det ett beteende. Det hjälper den att få mat på vintern.', 'Välj mellan orden kropp och beteende. Vad gör ekorren?', { instr:'Skriv kropp eller beteende.' }),
  V('Ett lodjur jagar ett rådjur i djup snö. Vad är troligt om du tittar på diagrammet?', 'Rådjuret blir trött fortare.',
    [['Lodjuret blir trött fortare.','Vilket av djuren sjunker djupast? Hur känns det att springa då?'],['Snön spelar ingen roll.','Jämför staplarna. Sjunker djuren lika djupt?']],
    ['Vilket av djuren sjunker djupast?','Tänk på hur det är att springa i snö som når långt upp på benen.'],
    'Rådjuret sjönk 35 cm och lodjuret bara 10 cm. Rådjuret måste kämpa mer för varje steg. I djup snö har lodjuret en fördel.', SNO),
  V('En grodas hud är tunn och måste hållas fuktig. Grodan tar in en del av sitt syre genom huden. Vilken plats passar bäst för en groda en torr sommardag?', 'Skuggan under blöta löv',
    [['En solig, varm sten','Vad händer med något vått som ligger i solen?'],['En torr grusväg','Vad händer med huden om allt runt om är torrt?']],
    ['Vad får inte hända med grodans hud?','Leta efter den plats där det är både svalt och vått.'],
    'Under blöta löv håller sig huden fuktig. Då kan grodan också ta in syre genom den. Många grodor är ute mest på natten och när det regnar.'),
  V('Ett djur har simhud mellan tårna. Pälsen är tät. Öronen går att stänga. Vilken livsmiljö passar det i?', 'Vid en sjö i skogen',
    [['I en torr öken','Vad ska ett djur ha simhud till där det inte finns vatten?'],['Högt uppe på en klippa','Vad behöver ett djur för att klättra? Vad har det här djuret i stället?']],
    ['Vad använder man simhud till?','Fundera på när det är bra att kunna stänga öronen.'],
    'Simhuden hjälper djuret att simma. Den täta pälsen håller värmen i vattnet, och öronen kan stängas när det dyker. Bävern har alla tre.')
];
const A3 = [
  V('Varför blev de svarta fjärilarna vanligast nära fabrikerna?', 'Fåglarna missade dem, så de fick fler ungar.',
    [['Sotet i luften färgade fjärilarnas vingar svarta.','Vad står det i texten om hur fjärilarna får sin färg?'],['De ljusa fjärilarna bestämde sig för att byta färg.','Kan en fjäril välja sin färg? Vad står det om hur de får den?']],
    ['Vilka fjärilar syntes bäst på de mörka stammarna?','Fundera på vilka som blev uppätna, och vilka som levde kvar och fick ungar.'],
    'På mörka stammar såg fåglarna de ljusa fjärilarna bäst och åt fler av dem. De svarta levde oftare kvar och fick ungar som ärvde färgen. Efter många år var de flesta svarta.', MATARE),
  V('Vad hände troligen nära fabrikerna när luften hade varit ren i många år?', 'De ljusa fjärilarna blev vanligare igen.',
    [['De svarta fjärilarna blev ännu fler.','Hur syns en svart fjäril på en ljus stam?'],['Varje svart fjäril blev ljus.','En fjäril behåller sin färg hela livet. Vilka fjärilar får då flest ungar?']],
    ['Vilken färg hade stammarna när luften blev ren?','Fundera på vilken fjäril fåglarna ser bäst på en sådan stam.'],
    'På ljusa stammar syns de svarta fjärilarna bäst och blir oftare uppätna. De ljusa får fler ungar. Så har det också blivit i verkligheten.', MATARE),
  V('Både lodjuret och ökenräven har päls under tassarna. Vilken förklaring passar för båda?', 'Pälsen skyddar tassen mot marken.',
    [['Pälsen håller tassen varm i snön.','Det kan passa för lodjuret. Finns det snö i den heta öknen?'],['Pälsen håller tassen sval i sanden.','Det kan passa för ökenräven. Går lodjuret i het sand?']],
    ['Hur är marken där lodjuret går? Och där ökenräven går?','Pröva varje svar på båda djuren, ett i taget.'],
    'Marken är iskall för lodjuret och brännhet för ökenräven. Pälsen skyddar i båda fallen. Samma anpassning kan vara till nytta i olika livsmiljöer.'),
  V('Vad har de tre djurens beteenden gemensamt?', 'De hjälper när det är ont om mat på vintern.',
    [['De gör att djuren slipper äta på sommaren.','Alla tre behöver mycket mat på sommaren. När på året är maten ett problem?'],['De visar att djuren trivs bäst när det är kallt.','En av dem lämnar landet när det blir kallt. Vad är det som tar slut då?']],
    ['Vilket problem har alla tre på vintern?','Djuren gör olika saker. Fråga om vart och ett: Vad skulle hända annars?'],
    'Björnen lever på sitt fett, tornseglaren flyger till en plats med insekter och ekorren har gömt mat. De löser samma problem på olika sätt.',
    TABELL('Tre djur', ['Djur','Vad det gör'], [['björn','ligger i ide'],['tornseglare','flyger till Afrika'],['ekorre','gömmer nötter och kottar']])),
  V('Storspoven har en lång, böjd näbb. Med den drar den upp daggmaskar ur mjuk, fuktig mark. Vad blir problemet om marken torkar ut och blir hård?', 'Näbben når inte ner till maskarna.',
    [['Näbben blir kortare för varje dag.','Näbbens form ändras inte av att marken är hård. Vad ändras med marken?'],['Maskarna blir för stora för näbben.','Torka gör inte maskarna större. Hur är det att sticka ner något i hård jord?']],
    ['Vad är det i livsmiljön som har ändrats?','En anpassning passar till en viss miljö. Vad händer när miljön inte längre är likadan?'],
    'Den långa näbben är en fördel bara när marken är mjuk. I hård mark kommer den inte ner. När livsmiljön ändras kan en anpassning bli till mindre nytta.'),
  O('På brun mark lever gröna och bruna skalbaggar. Fåglar äter skalbaggar. Ordna det som händer.', ['De bruna skalbaggarna får flest ungar.','Fåglarna upptäcker mest gröna skalbaggar och äter dem.','Efter många år är de flesta skalbaggarna bruna.','Ungarna ärver den bruna färgen.'], 'BADC',
    ['Vilka skalbaggar syns bäst på den bruna marken?','De som inte blir uppätna kan få ungar. Vad får ungarna av sina föräldrar?'],
    'Fåglarna äter mest gröna skalbaggar (B). Då finns det fler bruna som får ungar (A). Ungarna ärver färgen (D). Till slut är de flesta bruna (C).', 'Vad måste hända innan det blir flest bruna skalbaggar?'),
  V('En klass låtsas att tänger är fågelnäbbar. De plockar pärlor under en minut, först på ytan och sedan djupt i sand. Vilken slutsats passar bäst?', 'Bästa näbben beror på var maten finns.',
    [['Den långa näbben är bäst överallt.','Titta på kolumnen för ytan. Vilken tång tog flest pärlor där?'],['Den korta näbben är bäst överallt.','Titta på kolumnen för djup sand. Vilken tång tog flest pärlor där?']],
    ['Vilken tång var bäst på ytan? Och djupt ner?','Jämför en kolumn i taget. Vinner samma tång båda gångerna?'],
    'Den korta tången var bäst på ytan (16 mot 9). Den långa var bäst djupt ner (12 mot 2). Därför kan fåglar med olika näbbar leva på samma strand.', TANG),
  V('Tre elever förklarar varför den vandrande pinnen ser ut som en kvist. Vem har den bästa förklaringen?', 'Hiba',
    [['Liam','Kan en insekt välja hur den ska se ut? Vem säger i stället vad utseendet leder till?'],['Noah','Det Noah säger är sant. Men förklarar det varför utseendet är till nytta?']],
    ['Vad ska en förklaring av en anpassning innehålla?','Leta efter den som säger både hur djuret ser ut och hur det hjälper djuret att överleva.'],
    'Hiba säger både vad insekten har (den liknar en kvist) och hur det hjälper (fåglar ser den inte). Liam tror att den har valt själv. Noah beskriver bara.',
    TABELL('Elevernas förklaringar', ['Elev','Förklaring'], [['Liam','Den bestämde sig för att likna en kvist, så att den kan gömma sig.'],['Hiba','Den liknar en kvist. Därför missar fåglarna den, och den lever längre.'],['Noah','Den är smal och brun. Den äter blad och är mest vaken på natten.']])),
  V('Uttern har inget tjockt lager av fett. I stället håller den täta pälsen kvar luft närmast huden. Vad händer om pälsen kladdar ihop av smuts och luften försvinner?', 'Uttern fryser i vattnet.',
    [['Uttern blir för varm i vattnet.','Vad är det luften gör? Vad händer när den är borta?'],['Uttern simmar som vanligt, med fettet som skydd.','Läs den första meningen igen. Har uttern ett tjockt lager fett?']],
    ['Vad är det som håller uttern varm?','Gå ett steg i taget: Smuts, ingen luft, och sedan?'],
    'Luften i pälsen skyddar mot kylan. Utan den når det kalla vattnet huden. Därför sköter uttern sin päls noga och behöver rent vatten.')
];

omrade({ arskurs:'5', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:'biologi-ak5-hur-vaxer-en-vaxt', spar:1, uppgift:S1[2] },
    { del:'biologi-ak5-djurens-anpassningar', spar:1, uppgift:A1[4] },
    { del:'biologi-ak5-hur-vaxer-en-vaxt', spar:1, uppgift:S1[4] },
    { del:'biologi-ak5-djurens-anpassningar', spar:2, uppgift:A2[4] },
    { del:'biologi-ak5-hur-vaxer-en-vaxt', spar:2, uppgift:S2[3] },
    { del:'biologi-ak5-djurens-anpassningar', spar:2, uppgift:A2[6] },
    { del:'biologi-ak5-hur-vaxer-en-vaxt', spar:3, uppgift:S3[5] },
    { del:'biologi-ak5-djurens-anpassningar', spar:3, uppgift:A3[6] }
  ],
  delar:{
    'biologi-ak5-hur-vaxer-en-vaxt':{
      titel:'Hur växer en växt?',
      forklaring:[
        'En växt gör sin egen mat. Det kallas [[fotosyntes]]. I de gröna bladen finns [[klorofyll]], som fångar ljuset. Med hjälp av ljuset gör växten socker av vatten och [[koldioxid]].',
        'Rötterna tar upp vattnet. Koldioxiden kommer in i bladen från luften. När sockret görs bildas också [[syre]].',
        'Växten bygger blad, stjälk och rötter av sockret. En del sparas till senare. Därför kommer det mesta av en torkad växt från luften och vattnet. Ur jorden får växten vatten och lite [[mineraler|mineral]].',
        'Växter lever, så de använder också syre, både dag och natt. Då bildas koldioxid. I starkt ljus gör växten mer syre än den använder.'
      ],
      exempel:{ titel:'Exempel: en morot blir till', steg:[
        'Jag undrar vad en morot är byggd av. Den växer ju nere i jorden.',
        'Moroten är en rot. Där nere är det mörkt, så där blir det ingen fotosyntes.',
        'Ovanför jorden finns gröna blad. De får ljus och tar in koldioxid.',
        'Roten tar upp vatten, som leds till bladen.',
        'I bladen görs socker. En del av det förs ner och sparas i moroten.',
        'Moroten är alltså mest byggd av vatten och koldioxid, inte av jord.'
      ] },
      ord:{
        'fotosyntes':'När växten gör socker av vatten och koldioxid med hjälp av ljus. Då bildas också syre.',
        'klorofyll':'Det gröna ämnet i bladen. Det fångar ljuset.',
        'koldioxid':'En gas som finns i luften. Växter använder den när de gör socker.',
        'syre':'En gas i luften som nästan allt levande behöver.',
        'mineral':'Ett ämne i jorden som växten behöver lite av för att må bra.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Ett litet solrosfrö kan bli en solros som är två meter hög. Förklara hur det går till. Varifrån kommer det som solrosen är byggd av? Skriv 4–7 meningar.',
        checklista:['Jag använder ordet fotosyntes.','Jag skriver vad som kommer från luften.','Jag skriver vad rötterna tar upp.','Jag har skrivit 4–7 meningar.'],
        exempel:'Solrosen har stora, gröna blad som fångar ljuset. I bladen …',
        modell:{
          1:'Solrosen växer med hjälp av fotosyntes. Bladen tar in koldioxid från luften. Rötterna tar upp vatten. I ljuset gör bladen socker. Solrosen bygger sin stjälk av sockret.',
          2:'Solrosen gör sin egen mat med fotosyntes. Rötterna tar upp vatten ur jorden, och bladen tar in koldioxid från luften. Med hjälp av solljuset görs socker i de gröna bladen. Då bildas också syre. Solrosen använder sockret för att bygga stjälk, blad och frön.',
          3:'Många tror att solrosen är byggd av jord, men det stämmer inte. Ur jorden tar rötterna vatten och bara lite mineraler. Bladen tar in koldioxid från luften. I fotosyntesen gör växten socker av koldioxiden och vattnet med hjälp av ljus. Av sockret bygger solrosen sin höga stjälk. Därför kommer en stor del av solrosen från luften, fast det inte syns.'
        }
      }
    },
    'biologi-ak5-djurens-anpassningar':{
      titel:'Djurens anpassningar',
      forklaring:[
        'Djur lever i olika [[livsmiljöer|livsmiljö]]. En [[anpassning]] är en egenskap som hjälper djuret att [[överleva]] där. Den kan vara en del av kroppen, till exempel en näbb. Den kan också vara ett [[beteende]], till exempel att ligga i ide.',
        'Man förklarar en anpassning med ”för att”: Vad har djuret, och hur hjälper det? Färg och form som gör att djuret inte syns kallas [[kamouflage]]. Många djur i kalla hav har ett tjockt lager fett, [[späck]].',
        'Djuret har inte valt sina anpassningar. De [[ärvs|ärva]] från föräldrarna. Djur med en egenskap som hjälper får ofta fler ungar. Efter mycket lång tid har nästan alla den egenskapen.',
        'En anpassning passar till en viss miljö. Ändras miljön kan samma egenskap bli till mindre nytta.'
      ],
      exempel:{ titel:'Exempel: sälen i det kalla havet', steg:[
        'Var lever djuret? Sälen lever i havet, och vattnet är ofta kallt.',
        'Vad är ett problem där? Kroppen förlorar värme i kallt vatten.',
        'Vad har sälen som hjälper? Den har ett tjockt lager späck under huden.',
        'Jag förklarar: Sälen har späck för att hålla värmen i det kalla vattnet.',
        'Har sälen valt det? Nej. Den har ärvt det av sina föräldrar.'
      ] },
      ord:{
        'livsmiljö':'Platsen där ett djur lever, med allt som finns där.',
        'anpassning':'En egenskap som hjälper djuret att klara sig där det lever.',
        'överleva':'Att klara sig och fortsätta leva.',
        'beteende':'Något som djuret gör, till exempel flytta söderut eller gömma mat.',
        'kamouflage':'Färg, mönster eller form som gör att djuret smälter in och inte syns.',
        'späck':'Ett tjockt lager fett under huden.',
        'ärva':'Att få en egenskap från sina föräldrar.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{
        uppgift:'Jämför två av djuren: uttern, lodjuret, tornseglaren och ökenräven. Förklara en anpassning hos vart och ett av de två djuren. Skriv 4–7 meningar.',
        checklista:['Jag skriver var båda djuren lever.','Jag beskriver en anpassning hos varje djur.','Jag förklarar hur anpassningen hjälper, till exempel med ”för att”.','Jag har skrivit 4–7 meningar.'],
        exempel:'Lodjuret lever i skogar där det kan vara djup snö. Det har …',
        modell:{
          1:'Uttern lever vid sjöar och hav. Den har tät päls för att hålla värmen i vattnet. Tornseglaren lever mest i luften. Den har långa vingar för att kunna flyga länge.',
          2:'Lodjuret lever i skogar där det ofta är snö på vintern. Det har breda tassar för att inte sjunka så djupt. Ökenräven lever i en het öken. Den har stora öron för att kroppen ska bli av med värme. Båda djuren har en kropp som passar där de lever.',
          3:'Lodjuret och ökenräven lever i mycket olika miljöer. Lodjuret går i djup snö i skogen och har breda tassar för att inte sjunka. Ökenräven lever i en het öken och har stora öron för att bli av med värme. Den ligger också i en håla på dagen, och det är ett beteende. Båda har päls under tassarna, men den skyddar mot kyla hos lodjuret och mot het sand hos ökenräven. Inget av djuren har valt sina anpassningar, utan de har ärvt dem.'
        }
      }
    }
  } });
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 5: Kropp och hälsa. */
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

/* Matens väg som en kedja av rutor. En ruta har ett frågetecken. */
const KEDJA = (() => { const d = [[52,30,'munnen'],[150,30,'?'],[248,30,'magsäcken'],[248,110,'tunntarmen'],[150,110,'tjocktarmen'],[52,110,'ändtarmen']], p = (a, b, c, e) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="currentColor" stroke-width="2"/>`;
  const s = d.map(([x, y, t]) => `<rect x="${x - 43}" y="${y - 17}" width="86" height="34" rx="8" ${t === '?' ? 'fill="none" stroke-dasharray="5 4"' : 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"'} stroke="currentColor" stroke-width="1.8"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`).join('');
  const h = (x, y, r) => `<path d="M${x - 5 * r} ${y - 4} L${x + 3 * r} ${y} L${x - 5 * r} ${y + 4} Z" fill="currentColor"/>`;
  return { figure:`<svg viewBox="0 0 300 140" role="img" aria-label="Sex rutor i rad med pilar mellan: munnen, en ruta med frågetecken, magsäcken, tunntarmen, tjocktarmen och ändtarmen.">${s}${p(95, 30, 101, 30)}${h(103, 30, 1)}${p(193, 30, 199, 30)}${h(201, 30, 1)}${p(248, 47, 248, 86)}<path d="M243 85 L248 93 L253 85 Z" fill="currentColor"/>${p(205, 110, 199, 110)}${h(197, 110, -1)}${p(107, 110, 101, 110)}${h(99, 110, -1)}</svg>` }; })();
/* Två väggar på rutat papper: A rak och 10 rutor lång, B med fem utskott. B:s linje är 5 · (3 + 1 + 3 + 1) = 40 rutor lång. */
const VAGGAR = (() => { const c = 27, x0 = 15; let s = '';
  const nat = (y, r) => { for (let i = 0; i <= r; i++) s += `<line x1="${x0}" y1="${y + i * c}" x2="${x0 + 10 * c}" y2="${y + i * c}" stroke="currentColor" stroke-width="0.6" stroke-opacity=".8"/>`; for (let i = 0; i <= 10; i++) s += `<line x1="${x0 + i * c}" y1="${y}" x2="${x0 + i * c}" y2="${y + r * c}" stroke="currentColor" stroke-width="0.6" stroke-opacity=".8"/>`; };
  nat(24, 1); s += `<line x1="${x0}" y1="${24 + c}" x2="${x0 + 10 * c}" y2="${24 + c}" stroke="currentColor" stroke-width="4"/>`;
  nat(90, 3); const b = 90 + 3 * c; let d = `M${x0} ${b}`; for (let i = 0; i < 5; i++) d += ` v${-3 * c} h${c} v${3 * c} h${c}`;
  s += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>`;
  return { figure:`<svg viewBox="0 0 300 182" role="img" aria-label="Två väggar på rutat papper. Båda är 10 rutor breda. Vägg A är en rak linje. Vägg B har fem utskott. Varje utskott går 3 rutor upp, 1 ruta åt sidan och 3 rutor ner. Efter varje utskott kommer 1 ruta rak vägg.">${s}<text x="${x0}" y="16">Vägg A</text><text x="${x0}" y="82">Vägg B</text></svg>` }; })();
const TIDER = TABELL('Så länge kan maten vara i varje del', ['Del','Tid'], [['Matstrupen','ungefär 10 sekunder'],['Magsäcken','ungefär 4 timmar'],['Tunntarmen','3–7 timmar'],['Tjocktarmen','från 3 timmar till 2 dygn']]);
const BROD = TEXT('Brödet som blev sött',
  'Omar äter en bit mjukt bröd. Det finns inget socker i degen. Omar tuggar och tuggar, mycket längre än vanligt. Då händer något. Brödet börjar smaka lite sött!',
  'Bröd innehåller mycket stärkelse. Den är byggd av många små sockerdelar som sitter ihop i långa kedjor. Kedjorna är för stora för att smaka sött.',
  'I saliven finns enzymer. De är som små saxar som klipper isär kedjorna. När några kedjor har klippts finns det små sockerdelar på tungan.',
  'De flesta kedjorna är ändå hela när Omar sväljer. De klipps färdigt längre ner, i tunntarmen. Först då är delarna så små att de kan gå över till blodet.');
const BAKTERIER = TEXT('De som bor i tjocktarmen',
  'I tjocktarmen lever ett mycket stort antal bakterier. De flesta gör ingen skada. Kroppen har tvärtom nytta av dem.',
  'I bönor, grönsaker och bröd finns fibrer. Det är delar av växter som kroppens egna enzymer inte kan bryta ner. Därför åker fibrerna hela vägen genom tunntarmen.',
  'När fibrerna kommer till tjocktarmen tar bakterierna över. De bryter ner en del av dem och lever av det. Då bildas gas. Bakterierna gör också K-vitamin, som kroppen kan använda.',
  'Gasen måste ta vägen någonstans. En del går ut genom ändtarmen. Det händer alla människor, varje dag.');

const M1 = [
  T('Figuren visar matens väg genom kroppen. Vad ska stå i rutan med frågetecknet?', 'matstrupen', ['matstrupe','en matstrupe','mat strupen'],
    [['luftstrupen','I det röret går luften till lungorna. Vad heter röret som maten går i?'],['halsen','Röret går genom halsen. Men vad heter själva röret?'],['levern','Maten passerar inte levern. Vad heter röret från munnen till magsäcken?'],['svalget','Svalget ligger längst bak i munnen. Vad heter det långa röret efter det?']],
    ['Vad passerar maten på vägen från munnen till magsäcken?','Det är ett rör. Namnet säger vad som går i det.'],
    'Mellan munnen och magsäcken går matstrupen. Det är ett rör som är ungefär 25 centimeter långt hos en vuxen.', 'Vad heter röret som går ner till magsäcken?', KEDJA),
  V('Noah tuggar en bit morot. Vad händer med biten i munnen?', 'Den krossas och blandas med saliv.',
    [['Den knådas och blandas med magsaft.','Magsaften finns längre ner. Vilken vätska finns i munnen?'],['Den går rakt över till blodet.','Morotsbiten är för stor. Vad gör tänderna med den först?']],
    ['Vad gör tänderna? Vad blir maten blöt av?','Tänk på hur biten känns precis innan man sväljer.'],
    'Tänderna krossar moroten. Saliven gör den blöt, så att den glider ner. Enzymer i saliven börjar också bryta ner maten.'),
  V('Var i kroppen är maten? ”Här är det surt. Starka muskler knådar maten så att den blir som en soppa.”', 'I magsäcken',
    [['I munnen','I munnen finns saliv, och den är inte sur. Var finns den sura vätskan?'],['I tjocktarmen','Där är det mesta av maten redan nedbrutet. Var knådas den?']],
    ['Var finns magsaften?','Två ord hjälper dig: surt och knådar.'],
    'Magsäckens muskler knådar maten med magsaft, som är mycket sur. Maten blir som en tunn gröt eller soppa.'),
  V('Tunntarmens vägg är full av små blodkärl. Vad hämtar blodet där?', 'Näring från maten',
    [['Magsaft från magsäcken','Magsaften hjälper till att bryta ner maten. Vad är det kroppen behöver ur maten?'],['Luft från lungorna','Syre hämtar blodet i lungorna. Vad finns det gott om i tunntarmen?']],
    ['Varför äter människor mat?','Maten är nu nedbruten till mycket små delar. Vart ska de?'],
    'I tunntarmen är maten nedbruten till mycket små delar. Näringen går genom väggen till blodet. Blodet tar den vidare ut i kroppen.'),
  N('Tabellen visar hur långa delarna är hos en vuxen person. Hur många centimeter längre är tunntarmen än tjocktarmen?', 200,
    [[350,'Det är hela tunntarmens längd. Hur lång är tjocktarmen?'],[500,'Du har lagt ihop längderna. Vad gör man för att få reda på hur mycket längre?'],[325,'Du har jämfört med matstrupen. Vilken rad gäller tjocktarmen?']],
    ['Vilka två rader ska du jämföra?','Räkna ut skillnaden mellan de två längderna.'],
    '350 − 150 = 200. Tunntarmen är 200 centimeter längre, alltså 2 meter. Den får plats i magen eftersom den ligger i många slingor.',
    TABELL('Längder', ['Del','Längd'], [['Matstrupen','25 cm'],['Tunntarmen','350 cm'],['Tjocktarmen','150 cm']])),
  V('Tunntarmen är längre än tjocktarmen. Varför heter den ändå tunntarmen?', 'Den är smalare än tjocktarmen.',
    [['Den är kortare än tjocktarmen.','Läs den första meningen igen. Vilken av tarmarna är längst?'],['Den tar bara emot tunn soppa.','Namnet handlar om tarmen, inte om maten. Vad betyder tunn om ett rör?']],
    ['Vad menar man när man säger att ett rör är tunt?','Orden tunn och tjock säger inget om längden.'],
    'Tunntarmen är ett smalt rör och tjocktarmen är ett bredare rör. Namnen handlar om hur breda de är, inte om hur långa de är.'),
  V('Vad är ändtarmens uppgift?', 'Att samla avföringen tills man går på toaletten',
    [['Att knåda resterna och blanda dem med mer magsaft','Det sker mycket tidigare på vägen. Vad är kvar när maten nått ända hit?'],['Att hämta den mesta näringen och ge den till blodet','Det har redan hänt i tunntarmen. Vad är kvar när maten nått ända hit?']],
    ['Var på matens väg ligger ändtarmen?','Namnet hjälper dig. Vad händer allra sist?'],
    'Ändtarmen är den sista delen. Där samlas det som kroppen inte använder. När den blir full känner man att det är dags att gå på toaletten.'),
  O('Sara äter en bit banan. Ordna det som händer.', ['Näringen går över till blodet.','Bananen tuggas.','Bananen trycks ner genom matstrupen.','Bananen knådas i magsäcken.'], 'BCDA',
    ['Var börjar matens väg?','Följ banan uppifrån och ner. Näringen kan gå till blodet först när maten är nedbruten.'],
    'Bananen tuggas i munnen (B). Den trycks ner genom matstrupen (C). I magsäcken knådas den (D). I tunntarmen går näringen över till blodet (A).', 'Var i kroppen är bananen först?'),
  V('Varför måste maten brytas ner till mycket små delar?', 'Annars kan näringen inte gå över till blodet.',
    [['Annars smakar maten ingenting i munnen.','Smaken känner man redan i munnen. Vart ska näringen ta vägen sedan?'],['Annars kan magsäcken inte knåda maten.','Magsäcken knådar maten medan den ännu är i bitar. Vart ska näringen ta vägen sedan?']],
    ['Hur kommer näringen från tarmen ut i kroppen?','Tänk på hur små delar som kan gå genom en tarmvägg.'],
    'Bara mycket små delar kan gå genom tunntarmens vägg till blodet. Det är därför kroppen bryter ner maten i flera steg.')
];
const M2 = [
  V('I en rymdstation svävar allting. Maten faller inte neråt av sig själv. Hur kan astronautens mat ändå komma till magsäcken?', 'Muskler i matstrupen trycker den framåt.',
    [['Saliven drar den med sig neråt.','I rymdstationen rinner inte heller saliv neråt. Vad i matstrupen kan röra sig?'],['Magsäcken suger in den som en dammsugare.','Magsäcken suger inte. Vad finns runt hela matstrupen?']],
    ['Vad finns i matstrupens vägg?','Maten faller inte, varken i rymden eller på jorden. Den får hjälp.'],
    'Matstrupens muskler drar ihop sig bakom maten, som en våg. Då trycks den mot magsäcken. Det fungerar också när allting svävar.'),
  V('En klass lägger lika mycket socker i två glas med vatten. Vad i matens väg kan försöket hjälpa oss att förstå?', 'Varför tänderna är viktiga',
    [['Varför magsaften är sur','Det fanns bara vatten i båda glasen. Vad var olika med sockret?'],['Varför tjocktarmen tar upp vatten','Försöket mäter hur fort socker löses. Vad var olika med sockret?']],
    ['Vad var den enda skillnaden mellan glasen?','Vilken del av kroppen gör stora bitar till små?'],
    'Det krossade sockret löstes upp fortare, för vattnet kom åt mer av det. På samma sätt kommer saliv och magsaft åt mer av maten när den är tuggad.',
    TABELL('Sockret i vattnet', ['Glas','Borta efter'], [['1: en hel sockerbit','4 minuter'],['2: en krossad sockerbit','1 minut']])),
  V('När man sväljer stänger struplocket luftstrupen. Hiba dricker vatten och börjar skratta mitt i. Sedan hostar Hiba. Vad har troligen hänt?', 'Lite vatten kom in i luftstrupen.',
    [['Lite vatten kom in i matstrupen.','Där ska vattnet vara. Vilket annat rör börjar i halsen?'],['Magsäcken blev full av luft.','Hostan hjälper halsen. Vilket rör ska det bara vara luft i?']],
    ['Vad gör struplocket när man skrattar?','I halsen finns två rör. Vilket av dem försöker hostan göra rent?'],
    'När man skrattar är struplocket öppet, för då går luft ut. Då kan lite vatten hamna i luftstrupen. Hostan trycker ut det igen.'),
  V('Varför började brödet smaka sött?', 'Stärkelsen delades till små sockerdelar.',
    [['Det fanns gömt socker i degen.','Vad står det om degen i början av texten?'],['Saliven är söt från början.','Saliven smakar nästan ingenting. Vad gör enzymerna i den?']],
    ['Vad är stärkelse byggd av?','Läs om de små saxarna. Vad blir kvar när de har klippt?'],
    'Enzymerna i saliven klippte isär en del av stärkelsen. Då blev det små sockerdelar, och de smakar sött.', BROD),
  V('Tänk dig att Omar bara tuggar några få gånger och sväljer. Vad händer med det mesta av stärkelsen?', 'Den bryts ner i tunntarmen.',
    [['Den går hel över till blodet.','Vad står det om hur små delarna måste vara?'],['Den stannar kvar i munnen.','Omar har svalt brödet. Var klipps kedjorna färdigt?']],
    ['Var finns det fler ställen än munnen där kedjorna klipps?','Läs det sista stycket i texten.'],
    'Saliven hinner bara börja. Tunntarmen gör det mesta av jobbet, både när man tuggar länge och när man tuggar kort.', BROD),
  V('Maten passerar aldrig levern. Ändå hjälper levern till med maten. Hur?', 'Den gör galla som hjälper till med fettet.',
    [['Den gör saliv som blöter maten.','Saliv görs i munnen. Vad gör levern som rinner till tunntarmen?'],['Den knådar maten med sina muskler.','Vilket organ knådar maten? Levern gör i stället en vätska. Vilken?']],
    ['Vad skickar levern till tunntarmen?','Fett och vatten blandar sig inte så gärna. Vad behövs då?'],
    'Levern gör galla. Den rinner ner i början av tunntarmen och delar fettet i små droppar. Då kommer enzymerna åt det.'),
  N('Tunntarmens insida är full av små utskott, tarmludd. Figuren är en modell. Vägg A är 10 rutor lång. Följ linjen i vägg B. Hur många rutor lång är den?', 40,
    [[10,'Så bred är väggen. Men linjen går upp och ner också. Hur många rutor går den runt ett utskott?'],[30,'Du har räknat det som går upp och ner. Vilka korta bitar åt sidan fattas?'],[35,'Du har räknat utskotten. Har du med den raka biten efter varje utskott?'],[8,'Så lång är linjen för ett utskott och biten efter. Hur många utskott finns det?']],
    ['Hur många rutor går linjen runt ett enda utskott?','Räkna så här för ett utskott: upp, åt sidan, ner och biten efter. Hur många utskott finns det?'],
    'Ett utskott är 3 + 1 + 3 = 7 rutor och biten efter är 1 ruta. Det blir 8. Fem sådana är 5 · 8 = 40. Tarmluddet gör ytan mycket större, så mer näring kan tas upp.', { ...VAGGAR, instr:'Skriv antalet rutor.' }),
  V('Tabellen visar tider som är vanliga hos vuxna. I vilken del kan tiden skilja sig mest från gång till gång?', 'Tjocktarmen',
    [['Magsäcken','Där står bara en tid. I vilken del är det längst mellan den kortaste och den längsta tiden?'],['Tunntarmen','Där är skillnaden 4 timmar. Finns det en del med större skillnad?']],
    ['Vilka rader har både en kortaste och en längsta tid?','Ett dygn är 24 timmar. Jämför skillnaden i varje rad.'],
    'I tjocktarmen kan maten vara från 3 timmar till 2 dygn, alltså 48 timmar. I tunntarmen är skillnaden bara 4 timmar. Alla kroppar är inte likadana.', TIDER),
  V('Ibland är resterna av maten kvar ovanligt länge i tjocktarmen. Hur blir avföringen då?', 'Hårdare, för mer vatten har tagits upp',
    [['Blötare, för mer vatten har kommit till','Åt vilket håll går vattnet i tjocktarmen?'],['Likadan, för tarmen gör inget med resterna','Vad är tjocktarmens uppgift?']],
    ['Vad tar tjocktarmen upp ur resterna?','Tänk på en våt svamp som sakta torkar. Hur känns den?'],
    'Tjocktarmen tar upp vatten. Ju längre resterna är kvar, desto mer vatten hinner gå tillbaka till kroppen.')
];
const M3 = [
  V('Skalet på ett majskorn består av fibrer. Kroppens enzymer kan inte bryta ner dem. Ibland syns gula skal i avföringen. Maja säger: ”Då har kroppen inte fått någon näring av majsen.” Vad har Maja missat?', 'Det som fanns inuti kan ha tagits upp.',
    [['Skalet har tagits upp av tunntarmen.','Skalet syns i avföringen. Har det då tagits upp?'],['Majsen har aldrig varit i magsäcken.','All mat passerar magsäcken. Vad fanns innanför skalet?']],
    ['Vad består ett majskorn av, mer än skalet?','Det som syns är bara en del av majsen. Vad kan ha hänt med resten?'],
    'Inuti majskornet finns stärkelse, och den kan enzymerna bryta ner. Ofta är det bara skalet som är kvar. Att skalet syns betyder inte att allt är kvar.'),
  V('En lärare visar en modell av matstrupen. Läraren lägger en boll i en lång strumpa. Sedan kramar läraren strumpan bakom bollen, om och om igen, så att bollen flyttar sig. Vad visar modellen inte?', 'Att maten är blandad med saliv',
    [['Att maten går genom ett rör','Vad liknar strumpan i modellen?'],['Att muskler trycker på bakom maten','Vad gör lärarens händer i modellen?']],
    ['Vad motsvarar strumpan, bollen och händerna?','Gå igenom svaren ett i taget. Vilket av dem finns inte i modellen?'],
    'Strumpan är matstrupen, bollen är maten och händerna är musklerna. Men bollen är torr och hel. En modell visar bara en del av verkligheten.'),
  V('Tänk dig två tarmar som är lika långa. I tarm A är insidan slät. I tarm B finns tarmludd. Samma mat rinner genom båda, lika fort. Var tar blodet upp mest näring?', 'I tarm B, för ytan är större',
    [['I tarm A, för maten glider fortare','Maten rinner lika fort i båda. Vad är det som skiljer tarmarna åt?'],['Lika mycket, för längden är lika','Längden är lika. Men är insidans yta lika stor?']],
    ['Vad är lika och vad är olika hos tarmarna?','Näringen måste gå genom väggen. Var finns det mest vägg att gå igenom?'],
    'Tarmluddet gör att insidan får mycket större yta. Då kan mer näring gå över till blodet på samma sträcka.'),
  V('Elias skriver: ”I magsäcken blir maten färdig. Efter magsäcken är det bara skräp kvar.” Vad är fel?', 'Den mesta näringen tas upp efter magsäcken.',
    [['Maten kommer aldrig till magsäcken.','Matstrupen leder just dit. Men vad händer efteråt?'],['Magsäcken tar upp allt vatten i maten.','Det mesta av vattnet tas upp längre ner. Och var tas näringen upp?']],
    ['Var går näringen över till blodet?','Kommer den delen före eller efter magsäcken?'],
    'Magsäcken knådar maten och börjar bryta ner den. Efter magsäcken kommer tunntarmen. Där bryts maten ner färdigt, och där tas näringen upp.'),
  V('En tugga mat var 4 timmar i magsäcken, 5 timmar i tunntarmen och 15 timmar i tjocktarmen. Vad hände där tuggan var längst tid?', 'Vatten togs upp ur resterna.',
    [['Näringen togs upp till blodet.','Var sker det mest? Hur länge var tuggan där?'],['Maten knådades med magsaft.','Var sker det? Hur länge var tuggan där?']],
    ['I vilken del var tuggan längst tid?','Ta först reda på delen. Fråga sedan: Vad är den delens uppgift?'],
    'Tuggan var längst i tjocktarmen, 15 timmar. Där tas vatten upp ur det som är kvar. Tillsammans blev det 24 timmar, ett helt dygn.'),
  V('Varför når fibrerna ända fram till bakterierna i tjocktarmen?', 'Tunntarmens enzymer kan inte dela dem.',
    [['Tunntarmen är för kort för att hinna.','Tunntarmen är flera meter lång. Vad står det om fibrer och enzymer?'],['Bakterierna drar ner dem från magsäcken.','Bakterierna bor i tjocktarmen. Vad står det om fibrer och enzymer?']],
    ['Vad händer i tunntarmen med det som enzymerna kan bryta ner?','Läs det andra stycket. Vad är speciellt med fibrer?'],
    'Det som enzymerna kan bryta ner går över till blodet i tunntarmen. Fibrerna bryts inte ner där. Därför åker de vidare till tjocktarmen.', BAKTERIER),
  V('Vad är den bästa sammanfattningen av hur bakterierna och kroppen har det tillsammans?', 'Båda har nytta av varandra.',
    [['Bara bakterierna har nytta av det.','Bakterierna får fibrer att leva av. Får kroppen något tillbaka?'],['Bara kroppen har nytta av det.','Kroppen får ett vitamin. Vad får bakterierna?']],
    ['Vad får bakterierna, och vad får kroppen?','Skriv två listor i tanken. Är någon av dem tom?'],
    'Bakterierna får en plats att bo på och fibrer att leva av. Kroppen får K-vitamin. Båda har alltså nytta av varandra.', BAKTERIER),
  O('En smörgås med smör har kommit till tunntarmen. Vad händer med fettet? Ordna stegen.', ['Gallan delar fettet i små droppar.','Levern gör galla.','Enzymer bryter ner dropparna, och delarna tas upp.','Gallan rinner till tunntarmen.'], 'BDAC',
    ['Var kommer gallan ifrån?','Gallan måste finnas innan den kan rinna någonstans. Fettet måste delas innan det kan tas upp.'],
    'Levern gör galla (B). Den rinner till tunntarmen (D) och delar fettet i små droppar (A). Då kommer enzymerna åt fettet, och delarna kan tas upp (C).', 'Vad måste finnas innan fettet kan delas i små droppar?'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'I saliven finns enzymer. Vad gör de?'],[3,'Tunntarmen tar upp mycket vatten, och tjocktarmen tar resten. Vilken mening är då fel?'],[4,'Levern gör galla. Passerar maten levern?']],
    ['Vilken del har tarmludd, och vad är det till för?','Läs en mening i taget. Fråga: Är det rätt del av kroppen för den uppgiften?'],
    'Mening 2 stämmer inte. Blodet hämtar den mesta näringen i tunntarmen. Där finns tarmluddet, som gör ytan stor.', { ...RADER('Maten börjar brytas ner redan i munnen.','Blodet hämtar den mesta näringen i tjocktarmen.','Vatten tas upp i både tunntarmen och tjocktarmen.','Levern hjälper till fast maten inte passerar den.'), instr:'Skriv meningens nummer.' })
];

/* ---------- Frisk och sjuk ---------- */
/* Fakta kontrollerade 2026-12-28 (1177, Folkhälsomyndigheten). Personerna och siffrorna är påhittade. */
const RORELSE = TABELL('Iris vecka (minuter)', ['Dag','Cyklar','Leker ute'], [['Måndag','15','50'],['Tisdag','20','10'],['Onsdag','0','40']]);
const KALAS = TEXT('Kalaset (skriven för övningen)',
  'Mio kräks på fredagskvällen. På lördagen mår Mio bra igen, och klockan tolv börjar elvaårskalaset. Åtta barn äter popcorn ur samma skål.',
  'På söndagen är tre av gästerna magsjuka. Leia är en av dem. Leia kräks sista gången klockan 18.',
  'På måndagen är Leia pigg. Klockan 17 börjar simträningen. ”Då går jag dit!” säger Leia. ”Har det gått ett helt dygn då?” undrar pappa.');
const PUMP = TEXT('Vilgots pump (skriven för övningen)',
  'Vilgot har typ 1-diabetes. Kroppen har slutat göra insulin. Insulin hjälper kroppen att använda sockret i blodet. Därför får Vilgot insulin från en liten pump, dag och natt.',
  '”Har du ätit för mycket godis?” frågar en ny klasskamrat.',
  '”Nej, det beror inte på vad jag har ätit”, säger Vilgot. ”Kroppens försvar tog fel och skadade cellerna som gör insulin.”',
  '”Kan jag få det av dig?” ”Nej. Du kan låna min penna utan att bli sjuk.”');
const MAGE = TABELL('Magsjuka elever i en skola (påhittade siffror)', ['Dag','Sjuka'], [['Måndag','1'],['Tisdag','3'],['Onsdag','7'],['Torsdag','13']]);

const H1 = [
  V('Varför blir man förkyld?', 'Ett virus har kommit in i kroppen.',
    [['Man har ätit för lite frukt.','Frukt är bra för kroppen. Men vad är det som smittar?'],['Man har frusit ute på rasten.','Det kan kännas kallt och obehagligt. Men vad är det som smittar?']],
    ['Vad är det som kan smitta?','Det är så litet att det inte syns.'],
    'Förkylning beror nästan alltid på ett virus. Det går från person till person utan att någon ser det. Det är inte någons fel att bli förkyld.'),
  V('Alva känner att en nysning är på väg. Det finns inget papper i närheten. Vad är bäst att göra?', 'Nysa i armvecket',
    [['Nysa i händerna','Vad tar Alva i med händerna sedan?'],['Nysa rakt fram','Vart flyger dropparna då?']],
    ['Var ska dropparna hamna för att inte nå någon annan?','Vilken del av kroppen tar man nästan aldrig i saker med?'],
    'I armvecket fastnar många av dropparna i tyget. Då hamnar de inte på händerna, och färre flyger iväg till någon annan.'),
  T('Nils tar tempen. Termometern visar 38,6 grader. Vad kallas det när kroppen är så varm?', 'feber', ['febern','hög feber','har feber','man har feber'],
    [['sjuk','Nils kan vara sjuk. Men vad kallas det när kroppen är för varm?'],['varm','Ja, kroppen är varm. Vad heter det när den är 38 grader eller mer?'],['förkylning','Det är en sjukdom. Vad kallas det att kroppen är för varm?']],
    ['Det är ett tecken på att kroppen arbetar mot en sjukdom.','Vad brukar man säga att en person har när pannan är het?'],
    'Det kallas feber när kroppen är 38 grader eller varmare. Den hjälper kroppens försvar, för virus och bakterier trivs sämre när det är varmt.', 'Vad säger man att en person har när termometern visar 38 grader eller mer?'),
  V('Vilken av de här sjukdomarna smittar inte?', 'Astma',
    [['Influensa','Den beror på ett virus. Vad kan ett virus göra?'],['Vinterkräksjuka','Vad brukar hända i en klass när någon får den?']],
    ['Vilka av dem beror på ett virus?','En av sjukdomarna handlar om luftrör som är känsliga.'],
    'Vid astma är luftrören känsliga. Det kommer inte av ett virus från någon annan. Man kan leka och dela saker som vanligt.'),
  N('Man ska tvätta händerna med tvål i ungefär 30 sekunder. Lo sjunger en ramsa som tar 10 sekunder. Hur många gånger ska Lo sjunga ramsan?', 3,
    [[20,'Du har räknat 30 − 10. Hur många gånger får 10 plats i 30?'],[40,'Du har lagt ihop talen. Hur många gånger får 10 plats i 30?'],[300,'Du har räknat 30 · 10. Hur många gånger får 10 plats i 30?']],
    ['Hur lång tid har gått när Lo har sjungit ramsan två gånger?','Räkna 10, 20 och så vidare tills du är framme.'],
    '10 + 10 + 10 = 30. Lo ska sjunga ramsan 3 gånger. Då hinner tvålen få bort det mesta av smutsen, virusen och bakterierna.'),
  V('Noel har klappat en hund och ska äta en smörgås. Vad ska Noel göra först?', 'Tvätta händerna med tvål och vatten',
    [['Torka av händerna på tröjan','Försvinner det som inte syns då?'],['Skölja fingertopparna i kallt vatten','Var på händerna kan det finnas bakterier? Vad mer än vatten behövs?']],
    ['Vad kan finnas på händerna fast det inte syns?','Vad gör att smuts släpper från huden?'],
    'Tvålen gör att smuts, virus och bakterier släpper från huden. Sedan sköljer vattnet bort dem. Det är bra att göra före maten och efter toaletten.'),
  O('Tuva ska tvätta händerna före maten. Ordna det som händer.', ['Tuva gnuggar in tvålen i ungefär 30 sekunder.','Tuva torkar händerna torra.','Tuva blöter händerna och tar tvål.','Tuva sköljer bort tvålen.'], 'CADB',
    ['Vad behövs på händerna innan man kan gnugga?','Vad måste bort innan man torkar sig?'],
    'Tuva tar vatten och tvål (C) och gnuggar (A). Då släpper smuts, virus och bakterier från huden. Vattnet sköljer bort dem (D). Sist torkar Tuva händerna (B).', 'Vad behöver Tuva göra innan tvålen kan sköljas bort?'),
  V('Barn mår bra av att röra sig minst 60 minuter om dagen. Vilken dag gör Iris det?', 'På måndagen',
    [['På tisdagen','Hur mycket blir 20 + 10?'],['På onsdagen','Hur många minuter leker Iris ute den dagen? Räcker det?']],
    ['Lägg ihop minuterna för varje dag.','Vilken dag blir det 60 eller mer?'],
    'På måndagen blir det 15 + 50 = 65 minuter. All rörelse räknas ihop. Hjärtat, musklerna och skelettet blir starkare, och många sover bättre.', RORELSE),
  V('Samir ligger vaken för att det snurrar många oroliga tankar i huvudet. Vad är ett bra första steg?', 'Berätta för en vuxen som Samir litar på',
    [['Hålla tankarna för sig själv','Vem kan hjälpa till om ingen vet?'],['Titta på mobilen tills tankarna är borta','Vad gör ljuset och alla intryck med den som ska sova?']],
    ['Hälsa handlar också om hur man har det i tankarna.','Vad kan göra att Samir inte är ensam med oron?'],
    'Att må bra gäller både kroppen och tankarna. En vuxen hemma, läraren, skolsköterskan eller kuratorn kan lyssna och hjälpa. Man kan också ringa Bris på 116 111 eller chatta på bris.se.')
];
const H2 = [
  V('Läs om kalaset. Hur kan smittan ha spridits?', 'Många händer tog ur samma skål.',
    [['Barnen åt mycket popcorn på kort tid.','Kan popcorn ge flera barn samma magsjuka? Vad mer hade barnen gemensamt?'],['Barnen var ute i kylan för länge.','Står det något om det i texten? Vad gjorde alla barnen?']],
    ['Vad gjorde alla åtta barnen på kalaset?','Mio kräktes kvällen före. Vad kan finnas kvar på händerna?'],
    'Man kan smitta fast man mår bra igen. Smittan kan ha följt med en hand till skålen och sedan till fler händer. Det syns inte utanpå, så det är inte Mios fel. Därför är rådet att vänta minst ett dygn.', KALAS),
  V('Läs om kalaset. Har det gått ett dygn för Leia när simträningen börjar?', 'Nej, det fattas en timme.',
    [['Ja, för det är en ny dag.','Hur många timmar är ett dygn?'],['Ja, det har gått en timme mer än ett dygn.','Vad är klockan 24 timmar efter söndag klockan 18?']],
    ['Hur många timmar är ett dygn?','Börja vid Leias sista kräkning. Vad är klockan 24 timmar senare?'],
    'Ett dygn är 24 timmar. Från söndag klockan 18 till måndag klockan 18 är det ett dygn. Klockan 17 fattas det en timme. Leia kan vänta till nästa träning.', KALAS),
  T('Man kan tvätta händerna, vaccinera sig och borsta tänderna för att en sjukdom inte ska komma. Vad kallas det med ett ord? Att …', 'förebygga', ['att förebygga','förebyggande','förebygger','före bygga'],
    [['förhindra','Det betyder nästan samma sak. Vilket ord börjar på före-?'],['skydda','Det är nära. Vilket ord börjar på före-?'],['bota','Det gör man när någon redan är sjuk. Vad gör man i förväg?'],['behandla','Det gör man när någon redan är sjuk. Vad gör man i förväg?']],
    ['Gör man det innan eller efter att någon blir sjuk?','Ordet börjar på före-.'],
    'Det kallas att förebygga. Då gör man något i förväg. Att behandla är det man gör när sjukdomen redan har kommit.', 'Vilket ord betyder att göra något i förväg så att det inte blir dåligt?'),
  V('Yasmin har influensa. Varför får Yasmin inte antibiotika?', 'Den verkar på bakterier, inte på virus.',
    [['Den är bara till för vuxna personer.','Barn kan också få antibiotika. Vad beror influensa på?'],['Febern måste bli högre först.','Vad är det som gör Yasmin sjuk: virus eller bakterier?']],
    ['Vad beror influensa på?','Vad är det antibiotika kan stoppa?'],
    'Influensa beror på ett virus. Antibiotika kan inte stoppa virus. Yasmin behöver vila och dricka. Blir någon mycket sjuk ska vården bedöma vad som behövs.'),
  V('Tabellen visar hur två personer mår. Vem har troligen influensa?', 'Lo, för febern är hög och kroppen värker.',
    [['Kim, för näsan rinner mycket mer än hos den andra.','Vid vilken sjukdom är snuva det vanligaste?'],['Kim, för temperaturen är lägre och Kim är bara lite trött.','Vilken av sjukdomarna är oftast kraftigast?']],
    ['Vilken av sjukdomarna brukar vara kraftigast?','Jämför temperaturen och hur kroppen känns.'],
    'Influensa är oftast kraftigare än en förkylning, med hög feber och värk i kroppen. Tabellen ger en ledtråd, men det behövs ett prov för att veta säkert.',
    TABELL('Så mår de', ['','Kim','Lo'], [['Temperatur','37,9','39,6'],['Näsan','rinner','lite täppt'],['Kroppen','lite trött','värker']])),
  O('Ett virus kommer in i kroppen. Ordna det som händer.', ['I värmen går det långsammare för viruset att bli fler.','Viruset kommer in genom näsan.','Kroppen är frisk, och temperaturen blir som vanligt.','Försvaret märker viruset och höjer temperaturen.'], 'BDAC',
    ['Vad måste hända innan försvaret kan märka något?','Vad är det för nytta med att kroppen blir varm?'],
    'Viruset kommer in (B). Försvaret höjer temperaturen (D). I värmen går det långsammare för viruset att bli fler (A), och försvaret hinner ikapp. Sedan blir temperaturen som vanligt (C).', 'Varför blir kroppen varm? Vad har hänt före?'),
  N('En skola har 240 elever. En dag i februari är en sjättedel av eleverna hemma och sjuka. Hur många elever är i skolan?', 200,
    [[40,'Så många är hemma. Hur många är kvar i skolan?'],[234,'Du har tagit bort 6 elever. Hur många är en sjättedel av 240?'],[280,'Du har lagt till de sjuka. Är de i skolan eller hemma?']],
    ['Hur mycket är 240 delat med 6?','Räkna först ut hur många som är sjuka. Ta sedan bort dem från alla elever.'],
    '240 / 6 = 40 elever är hemma. 240 − 40 = 200 elever är i skolan. När de sjuka vilar hemma är det färre som kan bli smittade.'),
  V('Vad gör ett vaccin?', 'Det låter kroppen öva innan smittan kommer.',
    [['Det gör en sjuk person frisk på en dag.','Får man vaccin före eller efter att man har blivit sjuk?'],['Det skyddar mot alla sjukdomar på en gång.','Varför finns det då olika vaccin?']],
    ['När får man ett vaccin: före eller efter sjukdomen?','Tänk på hur ett lag gör före en match.'],
    'Vaccinet visar kroppen något ofarligt som liknar smittan. Då lär sig försvaret känna igen den. I Sverige är vaccinerna i barnvaccinationsprogrammet gratis.'),
  V('Astma smittar inte. Ändå kan Elis få mer besvär av sin astma när en kompis är förkyld. Varför?', 'Elis kan bli förkyld, och då påverkas luftrören.',
    [['Kompisens förkylning kan göras om till astma i luften mellan dem.','Vad är det som smittar: förkylningen eller astman?'],['Elis får astma på nytt varje gång någon hostar i närheten.','Har Elis astma redan innan kompisen hostar?']],
    ['Vad kan Elis bli smittad av?','Hur är luftrören hos den som har astma?'],
    'Förkylningen smittar, men inte astman. Luftrören är känsliga hos Elis, så en förkylning kan göra dem trängre. Då kan medicin som man andas in hjälpa.')
];
const H3 = [
  V('Tabellen visar hur många elever som är magsjuka varje dag. Hur förändras antalet?', 'Det ökar mer för varje dag.',
    [['Det ökar lika mycket varje dag.','Hur stor är ökningen från måndag till tisdag? Och från onsdag till torsdag?'],['Det ökar mindre för varje dag.','Jämför den första ökningen med den sista. Vilken är störst?']],
    ['Räkna ut hur många fler det är varje dag.','Från måndag till tisdag är det 2 fler. Hur är det sedan?'],
    'Det blir 2 fler, sedan 4 fler och sedan 6 fler. Ökningen blir större för varje dag. Därför är det bra att stoppa smittan tidigt.', MAGE),
  V('Vad kan förklara att de sjuka ökar som i tabellen?', 'Fler sjuka kan smitta ännu fler.',
    [['En person smittar alla andra.','Hur skulle tisdagen se ut om en enda elev smittade alla?'],['Alla blev smittade samtidigt.','Hur skulle tabellen se ut om alla blev sjuka på en gång?']],
    ['Hur många kan föra smittan vidare på måndagen? Och på onsdagen?','Tänk på vad varje ny sjuk elev kan göra med smittan.'],
    'Varje elev som blir sjuk kan smitta flera andra. Ju fler som är sjuka, desto fler vägar finns det för smittan. Stannar några hemma i tid blir det färre vägar.', MAGE),
  V('Läs om Vilgot. Vad tror klasskamraten först, som inte stämmer?', 'Att diabetes kommer av godis',
    [['Att Vilgot får insulin också på natten','Vad står det i texten om dag och natt?'],['Att man kan låna Vilgots penna','Vem säger det, och stämmer det?']],
    ['Vad är det första klasskamraten frågar?','Jämför den frågan med det Vilgot svarar.'],
    'Klasskamraten trodde att godis var orsaken. Typ 1-diabetes beror inte på vad man har ätit. Det är inte Vilgots fel, och det är bra att fråga så att man får veta.', PUMP),
  V('Läs om Vilgot. Varför behövs pumpen också när Vilgot mår bra?', 'Kroppen gör inget eget insulin.',
    [['Pumpen lär kroppen att göra insulin igen.','Vad har hänt med cellerna som gör insulin?'],['Insulinet hindrar att andra blir smittade.','Vad säger Vilgot om att låna pennan?']],
    ['Vad är det kroppen har slutat med?','Behöver kroppen använda socker bara när man är sjuk?'],
    'Kroppen använder socker hela tiden, också när man sover. Utan insulin fungerar det inte. Insulinet botar inte sjukdomen, men med det kan Vilgot leka, idrotta och gå i skolan.', PUMP),
  T('Freja och Elias har båda ont i halsen och hostar. Ändå har de olika sjukdomar. Läkaren säger: ”Samma ______ kan finnas vid flera sjukdomar. Därför tar vi ett prov.” Vilket ord saknas?', 'symtom', ['symptom','ett symtom','symtomen','ett symptom','symptomen'],
    [['sjukdom','Freja och Elias har olika sjukdomar. Vad är det som är lika?'],['virus','Provet kan visa om det är ett virus. Vad kallas det man märker, till exempel hosta?'],['tecken','Ja, det betyder tecken. Vilket ord använder läkaren?']],
    ['Vad är lika hos Freja och Elias?','Ordet betyder tecken på att man är sjuk.'],
    'Ordet är symtom. Hosta och ont i halsen är symtom som finns vid flera sjukdomar. Därför behöver vården ibland ta ett prov för att veta vad det är.', 'Vad kallas det man märker när man är sjuk, till exempel hosta?'),
  N('Tänk dig att en person blir sjuk på dag 1. Varje person som blir sjuk smittar två nya dagen efter, och sedan inga fler. Hur många nya blir sjuka på dag 5?', 16,
    [[31,'Så många är det om man räknar ihop alla dagar. Hur många är nya på dag 5?'],[8,'Det är de nya på dag 4. Hur många blir det nästa dag?'],[10,'Du har lagt till 2 varje dag. Men varje person smittar två. Vad händer med antalet?'],[32,'Det är de nya på dag 6. Räkna dagarna en gång till. Vilket tal hör till dag 5?']],
    ['På dag 2 är det 2 nya. Hur många nya smittar de?','Skriv upp dag för dag. Vad händer med antalet varje gång?'],
    '1, 2, 4, 8, 16. Antalet nya dubblas varje dag. I verkligheten går det inte så jämnt, men modellen visar varför en smitta kan växa fort.'),
  V('Många är magsjuka på en skola. Rektorn köper handsprit till matsalen. Vad är det bästa rådet till rektorn?', 'Se till att alla hinner tvätta händerna med tvål.',
    [['Köp mer handsprit och ställ en flaska på varje bord i matsalen.','Räcker handsprit mot magsjuka?'],['Ta bort handspriten och vänta tills alla är friska igen.','Hur sprids smittan medan man väntar?']],
    ['Vad tar bäst bort virus som ger magsjuka?','Rektorn vill stoppa smittan före maten. Vad behövs i matsalen?'],
    'Handsprit räcker inte mot virus som ger magsjuka. Tvål och vatten sköljer bort dem. Då behövs både tvål och tid, till exempel fem minuter före lunchen.'),
  V('Två elever har halsfluss. Den ena får antibiotika men inte den andra. Hur kan det vara rätt i båda fallen?', 'Den ena kan ha bakterier och den andra virus.',
    [['Den ena är längre och behöver därför mer medicin än den andra.','Vad är det antibiotika verkar på?'],['Den andra har haft ont i halsen förut och är därför van.','Vad kan halsfluss bero på?']],
    ['Halsfluss kan bero på två olika saker. Vilka?','Vad kan antibiotika stoppa, och vad kan den inte stoppa?'],
    'Halsfluss kan bero på bakterier eller virus. Antibiotika verkar bara på bakterier. Vården kan ta ett prov i halsen. Ibland går det också över utan medicin.'),
  V('En bebis är för liten för att få vaccin mot mässling. Hur kan bebisen ändå få skydd?', 'Genom att de flesta runt omkring är vaccinerade',
    [['Genom att bebisen får antibiotika i förväg av en läkare','Mässling beror på ett virus. Vad verkar antibiotika på?'],['Genom att bebisen är inomhus hela vintern','Kan någon ta med sig viruset hem?']],
    ['Hur kommer viruset fram till bebisen?','Tänk på vägen. Vad händer om personerna på vägen inte blir sjuka?'],
    'Mässlingsviruset går från människa till människa. När de flesta är vaccinerade hittar det sällan fram till bebisen. Vaccinet skyddar alltså fler än den som får det.')
];

const MV = 'biologi-ak5-matens-vag';
const FS = 'biologi-ak5-frisk-och-sjuk';
omrade({ arskurs:'5', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:MV, spar:1, uppgift:M1[0] },
    { del:FS, spar:1, uppgift:H1[3] },
    { del:MV, spar:1, uppgift:M1[3] },
    { del:FS, spar:2, uppgift:H2[3] },
    { del:MV, spar:2, uppgift:M2[5] },
    { del:FS, spar:2, uppgift:H2[7] },
    { del:MV, spar:3, uppgift:M3[3] },
    { del:FS, spar:3, uppgift:H3[7] }
  ],
  delar:{
    'biologi-ak5-matens-vag':{
      titel:'Matens väg genom kroppen',
      forklaring:[
        'Kroppen behöver [[näring]] från maten. Först måste maten brytas ner till mycket små delar. Det kallas [[matsmältning]]. I munnen tuggas maten och blandas med [[saliv]]. Ämnen som kallas [[enzymer|enzym]] börjar bryta ner den.',
        'När man sväljer stänger [[struplocket]] luftstrupen. Maten hamnar i [[matstrupen]], och musklerna där trycker den till [[magsäcken]]. Den knådar maten med sur [[magsaft]].',
        'I [[tunntarmen]] bryts maten ner färdigt. [[Galla|galla]] från levern hjälper till med fettet. Näringen går genom väggen till blodet. Små utskott, [[tarmludd]], gör ytan stor.',
        '[[Tjocktarmen]] tar upp vatten ur det som är kvar. Där lever också många bakterier. Till sist samlas resterna, avföringen, i [[ändtarmen]]. Hela vägen tar ofta ungefär ett dygn, men det är olika.'
      ],
      exempel:{ titel:'Exempel: ett glas vatten', steg:[
        'Jag undrar vart vattnet tar vägen när någon dricker.',
        'Vatten behöver inte tuggas. På någon sekund är det nere i magsäcken.',
        'Där stannar det inte länge, för det behöver inte knådas.',
        'I tunntarmen går det mesta av vattnet över till blodet.',
        'Tjocktarmen tar upp det mesta av vattnet som är kvar.',
        'Vattnet går samma väg som maten, men det behöver inte brytas ner.'
      ] },
      ord:{
        'näring':'Det i maten som kroppen behöver för att växa, röra sig och må bra.',
        'matsmältning':'När maten bryts ner till så små delar att kroppen kan ta upp dem.',
        'saliv':'Vätskan i munnen.',
        'enzym':'Ett ämne i kroppen som delar maten i mindre delar.',
        'struplocket':'Ett litet lock som stänger luftstrupen när man sväljer.',
        'matstrupen':'Röret från munnen till magsäcken.',
        'magsäcken':'En påse av muskler som knådar maten.',
        'magsaft':'Den sura vätskan i magsäcken.',
        'tunntarmen':'En lång, smal tarm där näringen går till blodet.',
        'galla':'En vätska som levern gör. Den delar fett i små droppar.',
        'tarmludd':'Mycket små utskott på tunntarmens insida.',
        'tjocktarmen':'En bredare tarm som tar upp vatten.',
        'ändtarmen':'Den sista, korta delen. Där samlas avföringen.'
      },
      antal:8,
      spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{
        uppgift:'Du är reporter och följer med en tugga ris genom kroppen. Berätta vad som händer på vägen. Skriv 4–7 meningar.',
        checklista:['Jag börjar i munnen och tar delarna i rätt ordning.','Jag skriver vad som händer i minst tre delar.','Jag skriver var näringen går till blodet.','Jag har skrivit 4–7 meningar.'],
        exempel:'Här är vi i munnen! Tänderna krossar riskornen och …',
        modell:{
          1:'I munnen krossar tänderna riset. Musklerna i matstrupen trycker ner det. I magsäcken knådas riset med magsaft. I tunntarmen går näringen till blodet.',
          2:'Resan börjar i munnen, där riset tuggas och blandas med saliv. Musklerna i matstrupen trycker det till magsäcken. Där knådas det med sur magsaft. I tunntarmen bryts riset ner till mycket små delar, och näringen går till blodet. Tjocktarmen tar upp vatten ur det som är kvar.',
          3:'Här i munnen krossar tänderna riskornen, och enzymer i saliven börjar dela stärkelsen. Struplocket stänger luftstrupen, och tuggan trycks ner genom matstrupen. I magsäcken knådas riset med sur magsaft, så att det blir som en soppa. Sedan kommer vi till tunntarmen, där väggen är full av tarmludd. Den stora ytan gör att mycket näring kan gå till blodet. I tjocktarmen tas vatten upp, och resterna samlas i ändtarmen.'
        }
      }
    },
    'biologi-ak5-frisk-och-sjuk':{
      titel:'Frisk och sjuk',
      forklaring:[
        'Många sjukdomar beror på [[virus]] eller [[bakterier|bakterie]]. De är så små att de inte syns. En sjukdom som går från en person till en annan [[smittar|smitta]]. Smittan kan komma med droppar när någon hostar eller nyser, och via händer och saker.',
        'Man kan [[förebygga]] sjukdomar. Tvätta händerna med tvål i ungefär 30 sekunder. Nys i armvecket. Stanna hemma när du är sjuk. Ett [[vaccin]] låter kroppen öva i förväg.',
        'När kroppen är 38 grader eller varmare kallas det [[feber]]. Den hjälper kroppens försvar. [[Antibiotika|antibiotika]] är medicin som verkar på bakterier men inte på virus.',
        'En del sjukdomar smittar inte, till exempel [[astma]] och typ 1-diabetes. Det är inte någons fel att bli sjuk. Kroppen mår bra av sömn, rörelse, mat och av att ha någon att prata med. Undrar du något om din kropp kan du fråga skolsköterskan.'
      ],
      exempel:{ titel:'Exempel: Nora har ont i halsen', steg:[
        'Nora har ont i halsen, är snuvig och har 38,2 grader.',
        'Vad kan det vara? Det liknar en förkylning. Den beror nästan alltid på ett virus.',
        'Hjälper antibiotika? Nej, inte mot virus. Nora behöver vila och dricka.',
        'Kan Nora smitta? Ja. Därför stannar Nora hemma och hostar i armvecket.',
        'När kan Nora gå till skolan? När febern har varit borta ett dygn utan medicin och Nora orkar en hel skoldag.'
      ] },
      ord:{
        'virus':'Något mycket litet som kan göra oss sjuka. Det måste in i kroppens celler för att bli fler.',
        'bakterie':'En mycket liten levande cell. De flesta är ofarliga, men några gör oss sjuka.',
        'smitta':'När en sjukdom går från en person till en annan.',
        'förebygga':'Göra något i förväg så att något dåligt inte händer.',
        'vaccin':'Något man får i förväg så att kroppen kan öva på att stoppa en sjukdom.',
        'feber':'När kroppen är 38 grader eller varmare.',
        'antibiotika':'Medicin som verkar på bakterier men inte på virus.',
        'astma':'Sjukdom där luftrören är känsliga. Den smittar inte.',
        'insulin':'Ett ämne som hjälper kroppen att använda sockret i blodet.',
        'typ 1-diabetes':'Sjukdom där kroppen har slutat göra insulin. Den smittar inte.',
        'symtom':'Tecken på att man är sjuk, till exempel hosta.',
        'dygn':'24 timmar.'
      },
      antal:8,
      spar:{ 1:H1, 2:H2, 3:H3 },
      skriv:{
        uppgift:'Fotbollslaget Kometen ska åka på cup och sova i en skola. Förra året blev halva laget magsjukt. Skriv råd till laget, så att fler får vara friska i år. Förklara varför råden hjälper. Skriv 4–7 meningar.',
        checklista:['Jag berättar hur smittan kan spridas.','Jag ger minst två råd.','Jag förklarar varför råden hjälper.','Jag skriver vad den som blir sjuk ska göra.','Jag har skrivit 4–7 meningar.'],
        exempel:'Hej Kometen! Magsjuka sprids snabbt via händerna. Därför …',
        modell:{
          1:'Magsjuka sprids med händerna. Tvätta händerna med tvål före maten, för då sköljs viruset bort. Drick ur din egen flaska, så att smittan inte går vidare. Den som blir sjuk ska vila och säga till en ledare.',
          2:'Hej Kometen! Magsjuka beror på ett virus som sprids snabbt via händer och saker. Tvätta händerna med tvål och vatten före maten och efter toaletten. Då sköljs viruset bort. Dela inte vattenflaskor, för då kan smittan gå från mun till mun. Den som blir sjuk ska säga till en ledare och vila på ett eget ställe.',
          3:'Hej Kometen! När många sover och äter nära varandra finns det många vägar för smittan. Magsjuka beror på ett virus som följer med händerna till handtag, bollar och mat. Därför ska alla tvätta händerna med tvål i ungefär 30 sekunder före maten. Den som kräks ska vila för sig själv, så att färre blir smittade. Den ska också vänta minst ett dygn efter den sista kräkningen innan den spelar igen, för man kan smitta fast man mår bra. Det är inte någons fel att bli sjuk, så var snälla mot varandra.'
        }
      }
    }
  } });
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 5: Systematiska undersökningar och granskning av information. */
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

/* Två kurvor: grodda frön av 20, dag 1–8. Punkterna i VARM och SVAL är värdena i figuren. */
const VARM = [0, 0, 6, 14, 17, 18, 18, 18], SVAL = [0, 0, 0, 0, 0, 1, 3, 6];
const KURVOR = (() => { const X = d => 40 + (d - 1) * 32, Y = v => 186 - v * 7.5; let s = '';
  for (let v = 0; v <= 20; v += 5) s += `<line x1="40" y1="${Y(v)}" x2="264" y2="${Y(v)}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="32" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  for (let d = 1; d <= 8; d++) s += `<text x="${X(d)}" y="205" text-anchor="middle">${d}</text>`;
  const k = (a, dash) => `<polyline points="${a.map((v, i) => `${X(i + 1)},${Y(v)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" ${dash ? 'stroke-dasharray="7 5"' : ''}/>` + a.map((v, i) => `<circle cx="${X(i + 1)}" cy="${Y(v)}" r="3.5" fill="currentColor"/>`).join('');
  return { figure:`<svg viewBox="0 0 300 230" role="img" aria-label="Diagram med två kurvor över grodda frön av 20, dag 1 till 8. 20 grader: ${VARM.join(', ')}. 10 grader: ${SVAL.join(', ')}."><text x="0" y="14">Grodda rädisfrön av 20</text>${s}${k(VARM)}${k(SVAL, 1)}<text x="224" y="96" text-anchor="middle">20 grader</text><text x="200" y="138" text-anchor="middle">10 grader</text><text x="152" y="225" text-anchor="middle">dag</text></svg>` }; })();
const DAGAR = TABELL('Grodda rädisfrön (av 12)', ['Dag','Grodda frön'], [['1','0'],['2','3'],['3','8'],['4','10'],['5','10']]);
const TEMP = TABELL('Rädisfrön i jord', ['Jorden','Syns ovanför jorden efter'], [['5 grader','29 dagar'],['10 grader','11 dagar'],['20 grader','4 dagar']]);
const SOCKER = TABELL('Grodda rädisfrön efter en vecka', ['Skål','Grodda frön av 20'], [['vanligt vatten','18'],['lite socker i vattnet','16'],['mycket socker i vattnet','2']]);

const F1 = [
  V('En klass undrar om ärtor gror fortare när de först har legat i vatten över natten. De sår 10 ärtor i låda 1 och 10 ärtor i låda 2. Vad ska vara olika?', 'Om ärtorna har legat i vatten',
    [['Hur mycket jord det är i lådorna','Handlar klassens fråga om jorden? Vad är det de undrar över?'],['Vilken sorts ärtor det är','Handlar frågan om olika sorter? Vad är det de undrar över?']],
    ['Vad är det klassen vill ta reda på?','Det som frågan handlar om ska vara olika. Allt annat ska vara lika.'],
    'Klassen vill veta vad en natt i vatten gör. Därför ska bara det vara olika. Jorden, sorten, värmen och ljuset ska vara lika.'),
  V('En klass vattnar frön i skål 1 med kallt te. Fröna i skål 2 får vanligt vatten, som frön brukar få. Vilken skål är kontrollen?', 'Skål 2',
    [['Skål 1','Där har klassen ändrat något. I vilken skål är allt som vanligt?'],['Ingen av dem','En av skålarna är som vanligt, så att det går att jämföra. Vilken?']],
    ['Vad är en kontroll till för?','Leta efter den skål där klassen inte har ändrat något.'],
    'Kontrollen är den omgång där inget är ändrat. Klassen jämför skålen med te med skålen med vanligt vatten.'),
  V('Elias sår ett enda frö i varje kruka. Fröet i den ena krukan gror inte. Elias vet inte om det beror på krukan eller på fröet. Vad är bäst att ändra till nästa gång?', 'Lägga flera frön i varje kruka',
    [['Ha större krukor med samma frön','Då är det fortfarande ett frö i varje. Vad händer om just det fröet är skadat?'],['Titta på krukorna oftare','Då ser Elias mer, men det är fortfarande bara ett frö i varje. Vad kan bli fel då?']],
    ['Vad kan ha hänt med just det fröet?','Ett frö kan vara skadat. Hur gör man så att det spelar mindre roll?'],
    'Ett enda frö kan vara skadat av en slump. Med flera frön i varje kruka märks det inte lika mycket om något inte gror.'),
  N('Hur många nya frön grodde mellan dag 2 och dag 3?', 5,
    [[8,'Så många hade grott sammanlagt på dag 3. Hur många av dem hade redan grott på dag 2?'],[11,'Du har lagt ihop talen. Räknas samma frön två gånger då?'],[3,'Så många hade grott på dag 2. Hur många fler var det dagen efter?']],
    ['Hur många hade grott på dag 2? Och på dag 3?','Tabellen visar alla frön som har grott hittills. Räkna ut skillnaden.'],
    '8 − 3 = 5. Fem nya frön grodde mellan dag 2 och dag 3.', DAGAR),
  V('Vad hände mellan dag 4 och dag 5?', 'Inga nya frön grodde.',
    [['Tio nya frön grodde.','Tabellen visar alla frön som har grott hittills. Hur många var det redan dag 4?'],['Alla frön hade grott.','Hur många frön sådde klassen? Läs rubriken.']],
    ['Vilka tal står på raderna för dag 4 och dag 5?','Vad betyder det när talet är likadant två dagar i rad?'],
    'Det var 10 grodda frön båda dagarna. Alltså kom inga nya. Två av de 12 fröna hade inte grott.', DAGAR),
  O('Vad händer när ett frö gror? Ordna stegen.', ['En liten rot tränger ut.','Fröet suger upp vatten och sväller.','De gröna bladen öppnar sig i ljuset.'], 'BAC',
    ['Vad behöver ett torrt frö först?','Roten kommer före bladen, så att den lilla växten kan ta upp vatten.'],
    'Fröet suger upp vatten (B). Sedan tränger roten ut (A). Till sist kommer skottet upp, och bladen öppnar sig (C).', 'Kan ett torrt frö börja växa innan det har fått något att dricka?'),
  V('Ett pumpafrö har legat i en papperspåse i klassrummet i ett år. Det har inte grott. Vad är det som saknas?', 'Vatten',
    [['Jord','Ett frö kan gro på en våt pappersbit. Vad finns där men inte i påsen?'],['Ljus','De flesta frön kan gro i mörker. Vad är det som får fröet att svälla?']],
    ['Vad händer med fröet allra först när det gror?','Luft och lagom värme finns i klassrummet. Vad är det tredje som ett frö behöver?'],
    'Ett frö behöver vatten, luft och lagom värme för att gro. I påsen är det torrt. Därför händer inget.'),
  V('Fyra elever ska räkna grodda frön. Vilken regel gör att alla räknar likadant?', 'Räkna fröet när en rot syns.',
    [['Räkna fröet när det ser piggt ut.','Vad är piggt? Tycker alla fyra likadant?'],['Räkna fröet när du tror att det gror.','Två elever kan tro olika saker. Vad kan alla se?']],
    ['Vilken regel handlar om något som alla kan se?','Pröva: Kan två elever titta på samma frö och svara olika?'],
    'En rot syns eller syns inte. Då får alla samma svar. Ord som ”piggt” kan betyda olika saker för olika personer.'),
  V('En ärta gror på vått papper, helt utan jord. Den lilla växten växer ändå de första dagarna. Var kommer näringen ifrån?', 'Från ärtan själv',
    [['Från papperet','Papperet håller bara kvar vattnet. Vad finns inuti ett frö?'],['Från luften i rummet','Luften behövs, men växten har inga gröna blad än. Vad finns inuti ett frö?']],
    ['Varför är en ärta så stor jämfört med den lilla roten?','Fröet har ett litet matförråd med sig. Var ligger det?'],
    'I fröet finns sparad näring. Den räcker tills växten har fått gröna blad och kan göra eget socker.')
];
const F2 = [
  V('En klass undrar hur djupt man ska så solrosfrön. Tabellen visar deras plan. Fröna i kruka 1 grodde bäst. Varför vet klassen ändå inte om det beror på djupet?', 'Krukorna stod på olika platser.',
    [['Krukorna hade olika många frön.','Titta på raden med antal. Är den lika för krukorna?'],['Fröna låg olika djupt.','Det är just det klassen vill undersöka. Vilken rad till är olika?']],
    ['Vilka rader i planen är olika?','En rad ska vara olika, den som frågan handlar om. Finns det en till?'],
    'Djupet ska vara olika, för det är frågan. Men platsen är också olika. Då vet man inte om det är djupet eller platsen som gör skillnad.',
    TABELL('Klassens plan', ['Vad','Kruka 1','Kruka 2'], [['Djup','2 cm','8 cm'],['Antal frön','12','12'],['Plats','fönstret','hyllan']])),
  V('Diagrammet visar rädisfrön på vått papper, i 20 grader och i 10 grader. Vad skiljer kurvorna åt?', 'Fröna i 10 grader började gro senare.',
    [['Fröna i 10 grader började gro tidigare.','Vilken kurva lämnar bottenlinjen först?'],['Inga frön i 10 grader grodde under veckan.','Titta på den streckade kurvan dag 8. Ligger den kvar på noll?']],
    ['Vilken dag börjar varje kurva gå uppåt?','Följ den streckade linjen från vänster till höger.'],
    'I 20 grader hade de första fröna grott dag 3. I 10 grader kom det första fröet dag 6. Frön gror ofta långsammare när det är svalt.', KURVOR),
  N('Hur många fler frön hade grott i 20 grader än i 10 grader på dag 8?', 12,
    [[18,'Så många hade grott i 20 grader. Hur många hade grott i 10 grader?'],[6,'Så många hade grott i 10 grader. Hur stor är skillnaden?'],[24,'Du har lagt ihop talen. Vad gör man för att få reda på hur många fler?']],
    ['Var på diagrammet hittar du dag 8?','Läs av båda kurvorna längst till höger. Räkna ut skillnaden.'],
    'Dag 8 hade 18 frön grott i 20 grader och 6 frön i 10 grader. 18 − 6 = 12.', KURVOR),
  V('En klass spelar musik för 20 frön varje dag. 18 av dem gror. Klassen skriver: ”Musiken hjälpte fröna.” Vad fattas i försöket?', 'Frön som inte får någon musik',
    [['Fler låtar att välja mellan','Då får alla frön fortfarande musik. Vad ska klassen jämföra med?'],['En elev som tycker om musik','Vad eleverna tycker ändrar inte fröna. Vad ska klassen jämföra med?']],
    ['Hur många frön hade grott utan musik?','För att veta det behöver klassen en kontroll. Hur ska den se ut?'],
    'Kanske hade 18 frön grott ändå. Det går inte att veta utan en kontroll, alltså likadana frön som sköts på samma sätt men utan musik.'),
  V('Amira sår 10 frön i två krukor. Allt är lika i krukorna. I den ena gror 9 frön och i den andra 8. Vad är den troligaste förklaringen?', 'Det är en slump.',
    [['Den ena krukan har fått mer ljus.','Vad står det om hur krukorna sköttes?'],['Amira har räknat fel båda gångerna.','Det finns inget som tyder på det. Är alla frön precis likadana?']],
    ['Är alla frön i en påse precis likadana?','Skillnaden är bara ett frö. Vad kan en så liten skillnad bero på?'],
    'Frön är lite olika, och några gror inte. Därför blir det sällan exakt samma tal. En liten skillnad kan vara en slump.'),
  V('På en fröpåse står det: ”Gror på 6–10 dagar i 20 grader.” I klassrummet är det 17 grader. Efter 7 dagar har inget hänt. Vad är klokast?', 'Vänta några dagar till och fortsätta titta',
    [['Skriva att alla frön i påsen är döda','Vad betyder 6–10 dagar? Och hur varmt är det i klassrummet?'],['Gräva upp fröna och så nya i samma kruka','Vad kan pågå nere i jorden utan att det syns? Hur lång tid har gått?']],
    ['Vad säger talen på påsen?','Jämför temperaturen på påsen med den i klassrummet. Vad gör det med tiden?'],
    'Det kan ta upp till 10 dagar i 20 grader. I klassrummet är det lite svalare, så det kan ta längre tid. Det är för tidigt att dra en slutsats.'),
  V('En klass räknar grodda frön varje dag. På torsdagen glömmer de att räkna. Vad ska de skriva i tabellen för torsdagen?', 'Att ingen räknade den dagen',
    [['Ett tal mitt emellan onsdag och fredag','Såg klassen det talet? Vad är sant om torsdagen?'],['Talet noll, eftersom de inte vet','Noll betyder att inga frön hade grott. Är det vad klassen vet?']],
    ['Vad vet klassen säkert om torsdagen?','Ett resultat ska visa vad man har sett, inte vad man tror.'],
    'I tabellen ska det bara stå sådant som klassen har sett. Det är helt okej att skriva att en dag saknas. De andra dagarna går ändå att använda.'),
  T('En klass prövar en ny sorts gödsel på 30 frön. 30 andra frön sköts precis likadant, men utan gödsel. Vad kallas den omgången som inte har fått gödsel?', 'kontroll', ['kontrollen','en kontroll','kontrollgrupp','kontrollgruppen','kontrollförsök','kontrollförsöket','en kontrollgrupp','ett kontrollförsök'],
    [['jämförelse','Rätt tanke, de används för att jämföra. Vilket ord finns för själva omgången?'],['resultat','Resultatet är det som händer. Vad kallas omgången som man jämför med?']],
    ['Vad använder man den omgången till?','Ordet börjar på k. Det används också när man kollar att något stämmer.'],
    'Den kallas kontroll. Klassen jämför fröna som fick gödsel med kontrollen. Då syns det om gödseln gjorde någon skillnad.', 'Vad kallas omgången där inget är ändrat?'),
  O('Tre klasser gör samma försök. Allt är lika utom hur många frön de sår i varje skål. Ordna efter hur säkert resultatet blir. Börja med det säkraste.', ['10 frön i varje skål','1 frö i varje skål','50 frön i varje skål'], 'CAB',
    ['Vad händer med resultatet om ett enda frö är skadat?','Ju fler frön, desto mindre betyder ett ovanligt frö.'],
    'Med 50 frön spelar ett skadat frö nästan ingen roll (C). Med 10 frön märks det mer (A). Med 1 frö kan slumpen avgöra allt (B).', 'I vilken skål betyder ett enda skadat frö mest?')
];
const F3 = [
  V('En klass sår rädisfrön i jord som är 5 grader. Efter två veckor syns ingenting. Klassen skriver: ”Rädisor kan inte gro i 5 grader.” Jämför med tabellen. Vad har gått fel?', 'De slutade titta för tidigt.',
    [['De hade för varm jord.','Jorden var 5 grader. Leta upp den raden. Hur lång tid tar det?'],['De sådde fel sorts frön.','Tabellen handlar också om rädisfrön. Vilken tid står på raden för 5 grader?']],
    ['Hur många dagar är två veckor?','Leta upp raden för 5 grader. Jämför med hur länge klassen väntade.'],
    'Två veckor är 14 dagar. Enligt tabellen tar det 29 dagar i 5 grader. Att inget har hänt än är inte samma sak som att det aldrig händer.', TEMP),
  V('Jorden i en odlingslåda är 15 grader. När syns rädisorna troligen?', 'Efter 5–10 dagar',
    [['Efter 1–3 dagar','Då skulle det gå fortare än i 20 grader. Är 15 grader varmare än det?'],['Efter 12–28 dagar','Då skulle det ta längre tid än i 10 grader. Är 15 grader kallare än det?']],
    ['Mellan vilka två rader i tabellen ligger 15 grader?','Tiden borde också hamna mellan de två raderna.'],
    '15 grader ligger mellan 10 och 20 grader. Då borde tiden ligga mellan 4 och 11 dagar.', TEMP),
  V('Två klasser har sått samma sorts frön på olika sätt. I klass A grodde 9 av 10 frön. I klass B grodde 12 av 20 frön. Vilket sätt verkar bäst?', 'Sätt A, för nästan alla frön grodde',
    [['Sätt B, för flest frön grodde','Klass B sådde också fler frön. Hur stor del av dem grodde?'],['Lika bra, för båda fick frön att gro','Hur många av 20 hade grott om det gick lika bra som för klass A?']],
    ['Hur många frön sådde varje klass?','Tänk dig att klass A hade sått 20 frön. Hur många hade grott då, ungefär?'],
    'I klass A grodde 9 av 10. Med 20 frön skulle det bli ungefär 18. I klass B grodde bara 12 av 20. Man måste titta på hur stor del som grodde.'),
  V('Liam trodde att socker är bra för frön, eftersom växter lever av socker. En klass prövade. Vilken slutsats passar med tabellen?', 'Mycket socker hindrar fröna från att gro.',
    [['Fröna gror bättre ju mer socker de får.','Läs tabellen uppifrån och ner. Ökar eller minskar talen?'],['Lite socker hindrar nästan alla frön.','Hur många grodde på raden med lite socker?']],
    ['Vad händer med talen när det blir mer socker i vattnet?','Jämför varje skål med kontrollen, den med vanligt vatten.'],
    'Med mycket socker grodde bara 2 av 20 frön. Mycket socker i vattnet gör att fröet får in för lite vatten. Växten gör sitt socker själv, i bladen.', SOCKER),
  V('Kan klassen skriva så här: ”Alla sorters frön gror sämst i vatten med mycket socker”?', 'Nej, de har bara prövat rädisfrön.',
    [['Ja, för skillnaden var så stor.','Skillnaden var stor för rädisfrön. Vet klassen något om bönor eller solrosor?'],['Ja, för de använde 60 frön.','Många frön är bra. Men hur många olika sorter var det?']],
    ['Vilken sorts frön handlar tabellen om?','En slutsats ska inte säga mer än vad försöket har prövat.'],
    'Försöket säger något om rädisfrön. Andra sorter kan fungera likadant, men det vet klassen inte än. Då måste de pröva fler sorter.', SOCKER),
  N('Tre grupper gjorde samma försök. Varje grupp hade 10 torra ärtor och 10 ärtor som hade legat i vatten över natten. Lägg ihop gruppernas resultat. Hur många fler ärtor från vattnet hade grott på dag 3?', 9,
    [[3,'Det är skillnaden i en av grupperna. Vad blir det för alla tre?'],[21,'Så många av ärtorna från vattnet hade grott. Hur många torra hade grott?'],[12,'Så många torra ärtor hade grott. Hur många från vattnet?'],[33,'Du har lagt ihop alla tal i tabellen. Vilka två summor ska du jämföra?']],
    ['Vad blir summan i varje kolumn?','Räkna först ihop de torra. Räkna sedan ihop dem från vattnet. Jämför summorna.'],
    'Från vattnet: 7 + 8 + 6 = 21. Torra: 3 + 4 + 5 = 12. 21 − 12 = 9. När grupperna lägger ihop sina resultat blir det säkrare.',
    TABELL('Grodda ärtor dag 3', ['Grupp','Torra','Från vattnet'], [['Grupp 1','3','7'],['Grupp 2','4','8'],['Grupp 3','5','6']])),
  V('I en annons står det: ”I vår jord grodde dubbelt så många frön!” Tabellen visar hur företaget gjorde. Varför är annonsen inte att lita på?', 'Fröna fick olika lång tid.',
    [['De använde för många frön.','Många frön är bra i ett försök. Vad skiljer krukorna åt, utom jorden?'],['Krukorna hade olika många frön.','Läs raden med antal frön igen. Vad skiljer krukorna åt, utom jorden?']],
    ['Vad skulle vara den enda skillnaden mellan krukorna?','Gå igenom raderna. Vilka är olika?'],
    'Fröna i den andra jorden fick bara hälften så lång tid. Kanske hade lika många grott där efter 8 dagar. Därför vet man inte om det är jorden som gjorde skillnaden.',
    TABELL('Företagets försök', ['Vad','Deras jord','Annan jord'], [['Antal frön','30','30'],['Temperatur','20 grader','20 grader'],['Räknade fröna','efter 8 dagar','efter 4 dagar']])),
  V('En klass undrar: Behöver bönor jord för att gro? De har en kruka med fuktig jord i fönstret. Vad ska de jämföra med?', 'Bönor på vått papper i fönstret',
    [['Bönor på torrt papper i fönstret','Då är vattnet också olika. Vad ska vara det enda som skiljer?'],['Bönor på vått papper i ett skåp','Då är ljuset också olika. Vad ska vara det enda som skiljer?']],
    ['Vad är det klassen vill ta bort i jämförelsen?','Räkna skillnaderna mellan krukan och varje svar. Bara en är tillåten.'],
    'Bara jorden ska vara borta. Vattnet och platsen ska vara lika. Om bönorna gror på papperet behöver de inte jord för att gro.'),
  V('En klass har skrivit tre meningar om sitt försök med ärtor. Vilken av dem är en slutsats?', 'En natt i vatten får ärtor att gro fortare.',
    [['På dag 3 hade sju ärtor fått en liten rot.','Det är något klassen såg och räknade. Vilken mening säger vad försöket betyder?'],['Vi lade tio ärtor i var och en av lådorna.','Det berättar hur klassen gjorde. Vilken mening säger vad försöket betyder?']],
    ['Vad är skillnaden mellan det man ser och det man kommer fram till?','Leta efter meningen som svarar på en fråga om ärtor i allmänhet.'],
    'En slutsats är det svar man kommer fram till av resultatet. Att räkna rötter är ett resultat. Att lägga tio ärtor i en låda är en del av metoden, alltså hur man gjorde.')
];

const VF = 'biologi-ak5-vad-behover-froet';
omrade({ arskurs:'5', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:VF, spar:1, uppgift:F1[6] },
    { del:VF, spar:1, uppgift:F1[3] },
    { del:VF, spar:2, uppgift:F2[0] },
    { del:VF, spar:2, uppgift:F2[3] },
    { del:VF, spar:3, uppgift:F3[0] },
    { del:VF, spar:3, uppgift:F3[6] }
  ],
  delar:{
    'biologi-ak5-vad-behover-froet':{
      titel:'Vad behöver fröet?',
      forklaring:[
        'Ett frö som börjar växa [[gror|gro]]. Fröet behöver vatten, luft och lagom värme. De flesta frön behöver varken jord eller ljus för att gro, för de har sparad näring i sig. Men när bladen kommer behöver växten ljus.',
        'I ett [[rättvist test]] ändrar man bara en sak. Den omgång där inget är ändrat kallas [[kontroll]]. Utan den vet man inte vad som hade hänt ändå.',
        'Frön är lite olika. Därför använder man många frön. Då betyder [[slumpen|slump]] mindre, och resultatet blir säkrare.',
        'Räkna fröna flera dagar och skriv i en tabell. Det du ser är [[resultatet|resultat]]. Det svar du kommer fram till är en [[slutsats]]. Försöket gör ni i klassrummet med läraren.'
      ],
      exempel:{ titel:'Exempel: linser och ljus', steg:[
        'Frågan: Gror linser lika bra i mörker som i ljus?',
        'Det som är olika: Skål 1 står öppen i ljuset. Skål 2 står bredvid under en tät låda.',
        'Det som är lika: 30 linser i varje skål, vått papper och samma värme.',
        'Klassen räknar varje dag. En lins räknas när roten syns.',
        'Resultatet: Efter fyra dagar har 27 linser grott i ljuset och 28 i mörkret.',
        'Slutsatsen: Linser kan gro i mörker. De behöver alltså inte ljus för att gro.'
      ] },
      ord:{
        'gro':'När ett frö börjar växa och får en rot.',
        'rättvist test':'Ett försök där bara en sak är olika och allt annat är lika.',
        'kontroll':'Den omgång där inget är ändrat. Man jämför med den.',
        'slump':'Något som bara råkar bli så, utan att någon har ändrat något.',
        'resultat':'Det som hände i försöket, till exempel hur många frön som grodde.',
        'slutsats':'Det svar man kommer fram till av resultatet.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{
        uppgift:'Läs om ett försök. Förklara vad som gör att man inte kan lita på slutsatsen, och hur försöket kan göras bättre. Skriv 4–7 meningar.\n\nNoah vattnade ett bönfrö med mineralvatten. Fröet grodde efter fem dagar. Noah skrev: ”Mineralvatten får bönor att gro fortare.”',
        checklista:['Jag skriver att det saknas en kontroll, alltså något att jämföra med.','Jag skriver varför ett enda frö är för lite.','Jag skriver minst en sak som ska vara lika.','Jag har skrivit 4–7 meningar.'],
        exempel:'Noah vet inte hur fort bönan hade grott med vanligt vatten. Därför …',
        modell:{
          1:'Noah har inget att jämföra med. Det behövs bönor som får vanligt vatten. Ett enda frö är för lite, för det kan vara en slump. Noah kan ta två skålar med tio bönor i varje. Alla ska stå lika varmt.',
          2:'Noah har ingen kontroll. Kanske hade bönan grott lika fort med vanligt vatten. Dessutom är ett frö för lite, eftersom frön är olika. Det är bättre att ha 20 bönor med mineralvatten och 20 bönor med vanligt vatten. Bönorna ska få lika mycket vatten och stå på samma plats.',
          3:'Slutsatsen säger att bönor gror fortare, men fortare än vad? Noah har ingen kontroll med vanligt vatten att jämföra med. Ett enda frö kan också vara ovanligt snabbt av en slump. Därför skulle jag ta två skålar och så 20 bönor i varje. Den ena får mineralvatten och den andra lika mycket vanligt vatten, men värmen, ljuset och sorten är lika. Sedan räknar man varje dag hur många som har grott. Först då går det att säga om mineralvattnet gör någon skillnad för just den sortens bönor.'
        }
      }
    }
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
