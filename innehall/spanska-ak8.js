/* ==========================================================
   ELEVGUIDEN – SPANSKA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (spanska åk 8) === */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar, och tabell med spansk text */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const ESTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="es"') });
const NR = { instr:'Skriv meningens nummer.' };

const CARTAGENA = ESP('Un mensaje de Nora',
  '¡Hola, Iker! Estoy en Cartagena, en Colombia. La ciudad está en la costa y es muy bonita. En el centro hay calles antiguas y casas de muchos colores. También hay una muralla muy larga, y por la tarde mucha gente pasea por allí.',
  'Mi hotel está al lado de una plaza pequeña. En la plaza hay dos cafés y siempre hay música.',
  'Mañana voy a una isla en barco. Si llueve, voy al museo. ¿Y tú? ¿Vas a la playa esta semana?');

const A1 = [
  V('Vart åker personen på eftermiddagen?', 'till stranden',
    [['till marknaden','Dit åker personen också, men när på dagen är det?'],['till museet','Nämner rösten något museum? Vilka två platser hör du?']],
    ['Vilka två tider på dagen hör du?','”Por la tarde” betyder på eftermiddagen. Vilken plats kommer efter de orden?'],
    '”Por la tarde voy a la playa” = på eftermiddagen åker jag till stranden. Marknaden är på förmiddagen.', HOR('¡Hola! Estoy en Montevideo. Por la mañana voy al mercado. Por la tarde voy a la playa en bicicleta.')),
  E('Du vill veta om det finns något hotell i närheten. Vad frågar du?', '¿Hay un hotel por aquí?',
    [['¿Está un hotel por aquí?','”Está” säger var en viss sak ligger. Vet du redan vilket hotell det gäller?'],['¿Hay el hotel por aquí?','”El hotel” är ett visst hotell. Letar du efter ett visst eller vilket som helst?']],
    ['Frågar du om något finns eller var en viss sak ligger?','Vilket hotell som helst duger. Behöver du då ”un” eller ”el”?'],
    '”Hay” betyder det finns, och efter ”hay” kommer ”un” eller ”una”: ¿Hay un hotel? = Finns det något hotell?'),
  S('Du står vid luckan på en busstation. Skriv det spanska ordet för ”biljett”.', 'billete', ['un billete','el billete','boleto','un boleto','el boleto','pasaje','un pasaje','el pasaje','tiquete','un tiquete','el tiquete','ticket','un ticket','tique','un tique'],
    [['biljett','Det är det svenska ordet. Vilket spanskt ord börjar på samma två bokstäver?'],['bilete','Du är nära! Vilken bokstav mitt i ordet ska vara dubbel?']],
    ['Vad köper man innan man går på bussen?','I Spanien börjar ordet på ”bi” och har sju bokstäver. Andra länder har andra ord.'],
    '”Un billete para Quito, por favor” = en biljett till Quito, tack. I många länder säger man ”boleto” eller ”pasaje”. Alla är riktiga.', 'Vilket ord använder man för det papper eller den kod som visar att man har betalat resan?', ESP(null, '—Buenos días. Un ___ para Quito, por favor.', '—Muy bien. Son cuatro dólares.')),
  V('Var finns det alltid musik, enligt Nora?', 'på det lilla torget',
    [['vid den långa muren','Där promenerar många på eftermiddagen. I vilken mening står ordet ”música”?'],['på ön','Dit åker Nora i morgon. I vilken mening står ordet ”música”?']],
    ['Vilket ord i texten liknar ”musik”?','Läs hela den meningen. Vilken plats handlar den om?'],
    '”En la plaza hay dos cafés y siempre hay música” = på torget finns två caféer och det är alltid musik där.', CARTAGENA),
  E('Vilket ord passar i luckan?', 'hay',
    [['están','Det passar när man säger var vissa fontäner ligger, till exempel ”las fuentes están …”. Står det ”las” här?'],['es','”Es” betyder är. Vill meningen säga att något är eller att något finns?']],
    ['Vad vill meningen berätta om parken?','”Tres fuentes” är tre fontäner, och de är nya för den som lyssnar. Vilket ord presenterar något nytt?'],
    '”En el parque hay tres fuentes” = i parken finns det tre fontäner. ”Hay” är likadant för en sak och för flera.', ESP(null, 'En el parque ___ tres fuentes.')),
  E('Omar bor 200 meter från museet och går dit. Hur säger man det?', 'Omar va a pie.',
    [['Omar va en pie.','”En” passar med fordon, som ”en tren”. Är foten ett fordon?'],['Omar va con pie.','På svenska säger man ”till fots”. Vilket litet ord använder spanskan just här?']],
    ['Åker Omar i något fordon?','Fordon har ”en”: en metro, en barco. Att gå har ett annat litet ord.'],
    '”Ir a pie” betyder gå till fots. Med fordon säger man ”en”: en tren, en metro, en bicicleta.'),
  V('Från vilken perrong går tåget?', '4',
    [['10','Det talet hör ihop med ”a las”. Är det en perrong eller en tid?'],['14','Fyra och fjorton liknar varandra. Hör du ”cuatro” eller ”catorce”?']],
    ['Vilket ord betyder perrong?','”El andén” är perrongen. Vilket tal kommer direkt efter det ordet?'],
    '”Sale del andén cuatro” = det går från perrong 4. Klockan tio är tiden.', HOR('Atención, por favor. El tren para Córdoba sale a las diez. Sale del andén cuatro.')),
  N('Vilken mening är inte rätt på spanska?', 2,
    [[1,'Här står det var ett visst hotell ligger. Passar ”está” då?'],[3,'Här står det att en park finns. Vilken artikel ska stå efter ”hay”?']],
    ['I vilka meningar står ”hay”, och vilket ord kommer efter?','Efter ”hay” passar ”un” och ”una”, men inte ”el” och ”la”.'],
    'Mening 2 ska vara ”Hay un hotel en la plaza” (det finns ett hotell) eller ”El hotel está en la plaza” (hotellet ligger där).', { ...ESPR('El hotel está en el centro.','Hay el hotel en la plaza.','Hay un parque grande.'), ...NR }),
  V('Vad får personen veta?', 'Hamnen är nära.',
    [['Hamnen ligger långt bort.','Det är vad personen undrar. Vad svarar den andra?'],['Hamnen öppnar om fem minuter.','Fem minuter nämns, men handlar det om öppettider eller om vägen dit?']],
    ['Är svaret ja eller nej?','”Lejos” betyder långt bort, ”cerca” betyder motsatsen.'],
    '”No, está cerca, a cinco minutos de aquí” = nej, den ligger nära, fem minuter härifrån.', ESP(null, '—Perdón, ¿el puerto está lejos?', '—No, está cerca, a cinco minutos de aquí.'))
];

const A2 = [
  V('Hur tar sig Valentina till skolan?', 'med linbana',
    [['med buss','Bussen nämns, men vilket litet ord står före ”voy en autobús”?'],['med tåg','Berg nämns, men hör du ordet för tåg?']],
    ['Vilket fordon säger Valentina nej till?','Efter ”no voy en …” kommer ”voy en …”. Vilket fordon nämns där? Valentina ser bergen från det.'],
    '”Voy en teleférico” = jag åker linbana. I La Paz i Bolivia är linbanan en del av den vanliga kollektivtrafiken.', HOR('Hola, soy Valentina. Vivo en La Paz, en Bolivia. No voy al colegio en autobús. Voy en teleférico. Es rápido y veo las montañas.')),
  E('Klockan är 9.20 och du är på busstationen i Quito. Du vill vara i Otavalo före klockan tolv. Vilken buss tar du?', 'el autobús de las 9.45',
    [['el autobús de las 8.30','Hinner du med den om klockan redan är 9.20?'],['el autobús de las 10.30','När är den framme? Är det före tolv?']],
    ['Vilka bussar har inte gått än?','”Sale” är när bussen går och ”llega” när den är framme. Titta på båda.'],
    'Bussen 8.30 har redan gått, och bussen 10.30 är framme 12.35. Bussen 9.45 är framme 11.50.', ESTAB('Autobuses de Quito a Otavalo', ['Autobús','Sale','Llega'], [['A','8.30','10.30'],['B','9.45','11.50'],['C','10.30','12.35']])),
  S('Skriv ordet som saknas. Det betyder ”långt”.', 'lejos', ['muy lejos','está lejos'],
    [['cerca','Det betyder nära. Är tolv kilometer nära eller långt bort?'],['largo','Det betyder lång, till exempel en lång gata. Här gäller det avståndet. Vilket ord är motsatsen till ”cerca”?'],['lejo','Du är nära! Vilken bokstav saknas på slutet?']],
    ['Är flygplatsen nära centrum?','Ordet är motsatsen till ”cerca” och börjar på l.'],
    '”Está lejos del centro” = den ligger långt från centrum. ”Largo” betyder lång, som en lång gata.', 'Vilket ord är motsatsen till ”cerca”?', ESP(null, 'El aeropuerto no está cerca. Está ___ del centro, a doce kilómetros.')),
  E('Du ska till Granada och hem igen samma dag. Vad säger du i luckan?', 'Ida y vuelta, por favor.',
    [['Solo ida, por favor.','Då kommer du till Granada. Hur kommer du hem?'],['Dos billetes de ida, por favor.','Det låter som en biljett var till två personer. Hur många är ni?']],
    ['Hur många gånger ska du åka?','”Ida” är resan dit. Vilket ord behövs för resan tillbaka?'],
    '”Ida y vuelta” betyder tur och retur. ”Solo ida” är enkel resa.', ESP(null, '—Hola. Un billete para Granada, por favor.', '—¿Solo ida o ida y vuelta?', '—___')),
  E('Vilket ord passar i luckan?', 'del',
    [['de el','Du tänker rätt om orden. Men vad händer när ”de” och ”el” står intill varandra?'],['de la','Heter det ”el puerto” eller ”la puerto”?']],
    ['Heter det ”el puerto” eller ”la puerto”?','”De” och ”el” smälter ihop till ett ord, precis som ”a” och ”el” blir ”al”.'],
    'De + el = del: La estación está cerca del puerto. Stationen ligger nära hamnen.', ESP(null, 'La estación está cerca ___ puerto.')),
  V('Vad gör Nora om det regnar?', 'går på museum',
    [['åker båt till en ö','Det är planen, men vad står det efter ”Si llueve”?'],['sitter på caféet','Caféerna finns på torget. Vad står det efter ”Si llueve”?']],
    ['Vilket ord betyder ”om”?','Leta upp ”Si llueve” i det sista stycket. ”Llueve” betyder det regnar.'],
    '”Si llueve, voy al museo” = om det regnar går jag på museum. Annars blir det en ö med båt.', CARTAGENA),
  L('Ordna samtalet på tågstationen.', ['—¿Para hoy o para mañana?','—Son doce euros. El tren sale a las tres.','—Buenas tardes. Quiero un billete para Salamanca.','—Para hoy, por favor.'], 'CADB',
    ['Vem hälsar först, och vad vill personen ha?','Frågan ”¿Para hoy o para mañana?” behöver ett svar. Vilken replik svarar?'],
    'Först hälsningen och önskan (C), sedan frågan om dagen (A), svaret (D) och till sist priset och tiden (B).', 'Vilken replik börjar med en hälsning, och vilken replik svarar på en fråga?'),
  N('En mening är inte rätt på spanska. Vilken?', 3,
    [[1,'Meningen säger att två museer finns. Passar ”hay” då?'],[2,'Meningen säger var vissa caféer ligger. Är de flera?']],
    ['Vilka meningar säger att något finns, och vilka säger var något ligger?','”La estación” är en viss station. Vilket ord behövs då?'],
    'Mening 3 ska vara ”La estación está cerca del parque”. ”Está” säger var en viss sak ligger.', { ...ESPR('En la ciudad hay dos museos.','Los cafés están en la plaza.','La estación hay cerca del parque.'), ...NR }),
  V('Vad är nytt med bussen i dag?', 'Den går senare.',
    [['Den går tidigare.','Jämför de två tiderna. Kommer halv fyra före eller efter tre?'],['Den är inställd.','Säger rösten att bussen inte går alls, eller att tiden är en annan?']],
    ['Vilka två tider hör du?','Rösten säger ”no sale a las tres”. Vilken tid kommer efter ”hoy sale”?'],
    'Bussen går ”a las tres y media” (halv fyra) i stället för klockan tre. Alltså en halvtimme senare.', HOR('Perdón, señores viajeros. El autobús para Santa Marta no sale a las tres. Hoy sale a las tres y media.'))
];

const A3 = [
  V('Du väntar på perrong 2 och ska till Toledo. Klockan är tolv. Vad behöver du göra?', 'byta perrong nu',
    [['stanna kvar där du är','Vilken perrong säger rösten nej till?'],['komma tillbaka i kväll','Säger rösten att tiden är en annan, eller är den ”la misma”?']],
    ['Vad är nytt, och vad är som förut?','”La misma” betyder densamma. Gäller det perrongen eller tiden?'],
    'Tåget går från perrong 7, inte 2. Tiden är densamma, kvart över tolv, så du har en kvart på dig att byta.', HOR('Atención, por favor. El tren para Toledo sale hoy del andén siete, no del andén dos. La hora es la misma: las doce y cuarto.')),
  E('Sara ska från Valencia till Alicante och tillbaka och har 35 euro. Sara vill åka så snabbt som möjligt för pengarna. Vad passar?', 'el tren B',
    [['el tren A','Det är snabbast. Men vad kostar det fram och tillbaka?'],['el autobús','Pengarna räcker. Men finns det något snabbare som pengarna också räcker till?']],
    ['Hur många resor ska Sara betala?','Priset gäller en resa. Räkna ut priset för två och jämför med 35 euro.'],
    'Tåg A kostar 2 · 24 = 48 euro. Tåg B kostar 2 · 17 = 34 euro. Bussen kostar 2 · 14 = 28 euro men tar längre tid. Tåg B är snabbast av dem som pengarna räcker till.', ESTAB('De Valencia a Alicante', ['Transporte','Tiempo','Precio (ida)'], [['tren A','1 h 30 min','24 €'],['tren B','2 h','17 €'],['autobús','2 h 30 min','14 €']])),
  E('I vilken mening räknar den som talar med att du redan vet vilket torg det gäller?', 'La plaza está al lado del río.',
    [['Hay una plaza al lado del río.','”Una plaza” är ett torg du får höra om för första gången. Vilken artikel visar något känt?'],['En el centro hay una plaza grande.','”Hay una” presenterar något nytt. Vilken artikel visar något känt?']],
    ['Vad är skillnaden mellan ”una plaza” och ”la plaza”?','”Hay” presenterar något nytt. ”Está” berättar mer om något man redan känner till.'],
    '”La plaza está …” gäller ett visst torg. ”Hay una plaza …” presenterar ett torg som är nytt för den som lyssnar.'),
  S('Skriv ordet som saknas. Personen ska både dit och hem.', 'vuelta', ['la vuelta','regreso','y vuelta'],
    [['volver','Det är verbet, att komma tillbaka. Vilket ord hör ihop med ”ida”?'],['vuelto','Du är nära! Ordet har samma sista bokstav som ”ida”. Vilken?'],['ida','Det är resan dit. Vad heter resan hem?']],
    ['Vad gör personen på söndag?','Ordet kommer från verbet ”volver”. O blir ue, precis som i ”vuelvo”.'],
    '”Ida y vuelta” betyder tur och retur. ”Vuelvo el domingo” = jag kommer tillbaka på söndag. I Mexiko säger man också ”viaje redondo”.', 'Personen kommer hem på söndag. Vilket ord hör ihop med ”vuelvo”?', ESP(null, '—¿Solo ida?', '—No, vuelvo el domingo. Ida y ___, por favor.')),
  V('Vad har de två städerna gemensamt, enligt texterna?', 'Man kan åka buss i båda.',
    [['Båda ligger vid vattnet.','I vilken text står det om en strand? Står det något om vatten i den andra?'],['Båda har en linbana.','Vilken stad har ”teleférico”? Nämns det i båda texterna?']],
    ['Vilka platser och vilka fordon står det om i varje text?','Stryk det som bara står i en av texterna. Vad blir kvar?'],
    'Montevideo: ”voy en autobús o en bicicleta”. La Paz: ”también hay muchos autobuses”. Stranden finns bara i den första texten och linbanan bara i den andra.',
    { figure: ESP('Montevideo, Uruguay', 'Montevideo está en la costa. Hay playas y un paseo muy largo al lado del agua. La ciudad es bastante plana. Yo voy en autobús o en bicicleta.').figure + ESP('La Paz, Bolivia', 'La Paz está a gran altura, entre montañas. Hay muchas calles en cuesta. Mucha gente va al trabajo en teleférico, y también hay muchos autobuses.').figure }),
  E('Du frågar en äldre person som du inte känner. Vilken fråga har artigt tilltal hela vägen?', 'Perdone, ¿sabe dónde está el puerto?',
    [['Perdona, ¿sabes dónde está el puerto?','Den passar till en kompis. Vilken ändelse har verbet när man säger ”usted”?'],['Perdone, ¿sabes dónde está el puerto?','Början är artig. Men vem är ”sabes” till, tú eller usted?']],
    ['Vilket tilltal passar, tú eller usted?','Med ”usted” slutar verbet utan -s: usted habla, usted sabe. Kontrollera båda orden i frågan.'],
    '”Perdone” och ”sabe” är båda usted-former. ”Perdona” och ”sabes” hör till tú. Blandar man låter det ojämnt.'),
  V('Elias vill berätta var hotellet ligger och skriver ”Mi hotel hay cerca de la playa”. Vilken förklaring hjälper Elias?', 'Hay säger att något finns, inte var en viss sak ligger.',
    [['Hay kan inte stå i samma mening som cerca.','Man kan säga ”Hay un hotel cerca”. Vad är annorlunda i Elias mening?'],['Hay används bara om flera saker, inte om en enda.','Man kan säga ”Hay un hotel”. Vad är annorlunda i Elias mening?']],
    ['Är ”mi hotel” något nytt eller ett visst hotell?','Pröva reglerna på meningen ”Hay un hotel cerca”, som är riktig. Vilken regel stämmer då?'],
    'Det ska vara ”Mi hotel está cerca de la playa”. ”Está” säger var en viss sak ligger.'),
  V('Varför väljer Mateo bussen?', 'Den stannar i centrum.',
    [['Den är snabbare än tåget.','Mateo säger ”más lento” om bussen. Betyder det snabbare?'],['Den är bekvämare än tåget.','Vilket fordon säger Mateo är ”cómodo”?']],
    ['Vad är bra med tåget, och vad är mindre bra?','Mateo har en stor väska. Var ligger tågstationen?'],
    'Tåget är bekvämt, men stationen ligger långt från centrum. Bussen är långsammare men kommer ända in till centrum, och Mateo har en stor väska.', HOR('Soy Mateo. Mañana voy a Cuenca. El tren es cómodo, pero la estación está lejos del centro. El autobús es más lento, pero llega al centro. Tengo una maleta grande, así que voy en autobús.')),
  V('Vad gör Regina varje morgon?', 'åker buss',
    [['åker med en lastbil','I Spanien är ”camión” en lastbil. Men har en lastbil fyrtio sittplatser och hållplatser?'],['åker tåg','Står det något om räls eller tåg? Vad stannar vid skolan?']],
    ['Vad får man veta om fordonet i texten?','Det har fyrtio platser, och man köper ”boleto”. Vilket fordon kan det vara?'],
    'I Mexiko kallas bussen ofta ”camión”. I Spanien betyder ordet lastbil. Resten av texten visar vad som menas.', ESP('Regina, Puebla (México)', 'Cada mañana compro mi boleto y tomo el camión. Hay cuarenta asientos, pero casi siempre está lleno. Para cerca de mi colegio.'))
];

omrade({ arskurs:8, amne:'spanska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'spanska-ak8-resa-i-staden', spar:1, uppgift:A1[1] },
    { del:'spanska-ak8-resa-i-staden', spar:1, uppgift:A1[6] },
    { del:'spanska-ak8-resa-i-staden', spar:2, uppgift:A2[3] },
    { del:'spanska-ak8-resa-i-staden', spar:2, uppgift:A2[1] },
    { del:'spanska-ak8-resa-i-staden', spar:3, uppgift:A3[2] },
    { del:'spanska-ak8-resa-i-staden', spar:3, uppgift:A3[7] }
  ],
  delar:{
    'spanska-ak8-resa-i-staden': {
      titel:'Spanska: De viaje',
      forklaring:[
        'När du reser behöver du ord för platser: [[la estación]], [[el puerto]], la playa (stranden), el mercado (marknaden) och el museo.',
        '”Hay” betyder det finns och presenterar något nytt: Hay un puerto. Hay muchas playas. ”Está” säger var en viss sak ligger: El puerto está [[cerca de]] la playa. El museo está [[lejos de]] aquí. När ”de” möter ”el” blir det ”del”.',
        'Fordon har ”en”: en tren, en metro, en barco. Att gå heter [[a pie]]. ”Voy a” betyder jag ska till: Voy a la estación en metro. ”A” och ”el” blir ”al”: Voy al museo.',
        'På stationen köper du [[el billete]], till exempel [[ida y vuelta]]. Tåget går från [[el andén]]. ”Sale a las dos” = det går klockan två, ”llega a las tres” = det är framme klockan tre.'
      ],
      exempel:{ titel:'Exempel: berätta om en strand i Málaga', steg:[
        'Berätta först att något finns. Använd ”hay” och ”un” eller ”una”: En Málaga hay una playa grande.',
        'Berätta sedan var den ligger. Nu är stranden känd, så du använder ”la” och ”está”: La playa está cerca del centro.',
        'Säg till sist hur du tar dig dit. Fordon har ”en”: Voy a la playa en bicicleta.'
      ] },
      ord:{
        'la estación':'stationen, för tåg eller buss',
        'el puerto':'hamnen',
        'cerca de':'nära: cerca de la plaza',
        'lejos de':'långt från: lejos de la plaza',
        'a pie':'till fots',
        'el billete':'biljetten. I många länder i Amerika säger man el boleto eller el pasaje.',
        'ida y vuelta':'tur och retur. Bara ida är enkel resa.',
        'el andén':'perrongen',
        'el teleférico':'linbanan',
        'al lado de':'bredvid: al lado de la plaza'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'es',
        uppgift:'En påhittad kompis ska resa till en stad som du hittar på. Skriv ett meddelande på spanska, 5–7 meningar. Berätta vad som finns i staden, var något ligger och hur man tar sig dit.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag använder ”hay” om minst två platser.','Jag använder ”está” om var något ligger.','Jag har med minst ett fordon med ”en”, eller ”a pie”.'],
        exempel:'¡Hola, Leo! En la ciudad hay un mercado muy grande.',
        modell:{
          1:'¡Hola, Leo! En la ciudad hay una playa. La playa está cerca de la estación. También hay un museo. El museo está en el centro. Vas al museo en metro.',
          2:'¡Hola, Leo! En Villa Azul hay un puerto y dos playas. También hay un mercado con mucha fruta. El mercado está al lado de la estación. La playa está lejos del centro, pero vas en autobús. El billete cuesta dos euros.',
          3:'¡Hola, Leo! En Villa Azul hay un puerto antiguo y un museo de barcos. El museo está al lado del puerto, así que vas a pie. La playa está más lejos. Vas en autobús o en bicicleta, y la bicicleta es más divertida. El autobús sale de la plaza a las diez y llega a las diez y media. En la plaza también hay un café muy bueno.' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (spanska åk 8) === */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar, tabell med spansk text och tillägg för sifferfrågor */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const ESTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="es"') });
const NR = { instr:'Skriv meningens nummer.' };

/* Väderkarta: tre rutor med stad, vädersymbol och grader. KARTA([['Lima','moln',18], …]) – namn på högst 10 tecken */
const SYMBOL = {
  sol: x => `<circle cx="${x}" cy="62" r="13" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.8"/>` + [0,45,90,135,180,225,270,315].map(g => { const r = g * Math.PI / 180, p = d => `${(x + d * Math.cos(r)).toFixed(1)}`, q = d => `${(62 + d * Math.sin(r)).toFixed(1)}`; return `<line x1="${p(18)}" y1="${q(18)}" x2="${p(25)}" y2="${q(25)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`; }).join(''),
  moln: (x, y = 72) => `<path d="M${x - 20} ${y} a10 10 0 0 1 2 -19 a14 14 0 0 1 26 -5 a12 12 0 0 1 12 24 z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,
  regn: x => SYMBOL.moln(x, 66) + [-12, 0, 12].map(d => `<line x1="${x + d + 2}" y1="73" x2="${x + d - 3}" y2="86" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`).join(''),
  snö: x => SYMBOL.moln(x, 66) + [-12, 2, 16].map(d => [0, 60, 120].map(g => { const r = g * Math.PI / 180, a = 5 * Math.cos(r), b = 5 * Math.sin(r); return `<line x1="${(x + d - a).toFixed(1)}" y1="${(80 - b).toFixed(1)}" x2="${(x + d + a).toFixed(1)}" y2="${(80 + b).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>`; }).join('')).join('')
};
const KARTA = rutor => { const grad = t => String(t).replace('-', '−') + ' °C';
  return { figure:`<svg viewBox="0 0 300 130" role="img" aria-label="Väderkarta med tre städer. ${rutor.map(([s, v, t]) => `${esc(s)}: ${v}, ${grad(t)}`).join('. ')}.">${rutor.map(([s, v, t], i) => { const x = 50 + i * 100;
    return `<rect x="${x - 47}" y="4" width="94" height="120" rx="8" fill="none" stroke="currentColor" stroke-width="1.2"/><text x="${x}" y="24" text-anchor="middle" style="font-size:14px">${esc(s)}</text>${SYMBOL[v](x)}<text x="${x}" y="112" text-anchor="middle" style="font-size:15px">${grad(t)}</text>`; }).join('')}</svg>` }; };

const BARILOCHE = ESP('El tiempo en julio',
  'Me llamo Tomás y vivo en Bariloche, una ciudad del sur de Argentina. La ciudad está al lado de un lago y cerca de las montañas. Aquí julio es un mes de invierno.',
  'Hoy es sábado. Por la mañana hace sol, pero hace mucho frío: cuatro grados bajo cero. Voy a esquiar con mi tía. Por la tarde hace viento y la máxima es de cinco grados. Por la noche nieva.',
  'Mi amiga Vera vive en Málaga, en España. Ella me escribe: «¡Qué suerte! Aquí hace muchísimo calor.»');

const B1 = [
  V('Vad behöver du ha med dig i eftermiddag?', 'ett paraply',
    [['ett par solglasögon','Vilket väderord hör du, sol eller regn?'],['en varm mössa','Säger rösten något om kyla? Vilket väderord hör du?']],
    ['Vilket väderord hör du i första meningen?','”Llueve” betyder det regnar. Vad skyddar mot det?'],
    '”Llueve por la tarde” = det regnar på eftermiddagen. ”Un paraguas” är ett paraply.', HOR('Hoy en Quito llueve por la tarde. Necesitas un paraguas.')),
  E('Flaggorna fladdrar och träden böjer sig. Vad säger du om vädret?', 'Hace viento.',
    [['Es viento.','På svenska säger man ”det är”. Vilket verb använder spanskan om sol, kyla och blåst?'],['Está viento.','”Está” passar med ”nublado”. Vilket verb passar med ”viento”?']],
    ['Vad är det för väder?','Tänk på hur man säger att det är soligt: ___ sol. Samma verb behövs här.'],
    '”Hace viento” = det blåser. ”Hace” används också i hace sol, hace frío och hace calor.'),
  S('Vita flingor faller. Skriv verbet som saknas.', 'nieva', ['está nevando','nieva mucho'],
    [['nieve','Det är saken, snön. Vilken bokstav slutar verbet på?'],['hace nieva','Verbet står ensamt, utan ”hace”. Vad blir kvar?'],['neva','Du är nära! I nutid blir e till två vokaler. Vilka?'],['llueve','Det betyder det regnar. Vad heter det när flingorna är vita?']],
    ['Vad är det som faller?','Verbet heter ”nevar”. I nutid blir e till ie.'],
    '”Hoy nieva en las montañas” = i dag snöar det i bergen. ”La nieve” är snön.', 'Verbet kommer från ”nevar”. Hur ser det ut i nutid?', ESP(null, 'Hoy ___ en las montañas.')),
  V('Hur kallt är det i Bariloche?', '−6 °C',
    [['6 °C','Talet stämmer. Men vad betyder ”bajo cero”?'],['−16 °C','”Seis” och ”dieciséis” liknar varandra. Vilket hör du?']],
    ['Vilket tal hör du, och vad kommer efter ordet ”grados”?','”Cero” betyder noll och ”bajo” betyder under.'],
    '”Seis grados bajo cero” = sex grader under noll, alltså −6 °C.', HOR('Buenas noches desde Bariloche. Ahora hace mucho frío. La temperatura es de seis grados bajo cero.')),
  E('Titta på väderkartan. Vilken mening stämmer?', 'En Cusco hace sol.',
    [['En Lima llueve.','Titta på symbolen under Lima. Ser du några droppar?'],['En Iquitos está nublado y no llueve.','Titta under molnet vid Iquitos. Vad ser du där?']],
    ['Vilken symbol har varje stad?','”Hace sol” = soligt, ”está nublado” = molnigt, ”llueve” = det regnar. Jämför med symbolerna.'],
    'Cusco har en sol. Lima har ett moln utan regn och Iquitos har ett moln med regn.', KARTA([['Lima','moln',18],['Cusco','sol',19],['Iquitos','regn',30]])),
  V('När är det soligt?', 'i morgon',
    [['på morgonen','Då skulle det stå ”por la mañana”. Vad betyder ”mañana” när det står ensamt?'],['hela dagen i dag','”Hoy” är i dag. Vilket väder hör ihop med det ordet?']],
    ['Vilka två tidsord finns i texten?','”Mañana” kan betyda två saker. Titta om det står ”por la” framför.'],
    '”Mañana hace sol” = i morgon är det soligt. ”Por la mañana” betyder på morgonen eller förmiddagen.', ESP(null, 'Hoy está nublado. Mañana hace sol.')),
  N('Vilken mening är inte rätt på spanska?', 2,
    [[1,'Kyla säger man med ”hace”. Vilken mening har ett verb för mycket?'],[3,'”Nublado” står med ”está”. Vilken mening har ett verb för mycket?']],
    ['Vilket ord är ett verb i varje mening?','Regnet har ett eget verb. Behövs det ett till?'],
    'Mening 2 ska vara ”Llueve mucho”. Verbet ”llueve” står ensamt, utan ”hace”.', { ...ESPR('Hace mucho frío.','Hace llueve mucho.','Está nublado.'), ...NR }),
  V('Klassen vill äta matsäck ute och slippa regn. När passar det bäst?', 'på förmiddagen',
    [['på eftermiddagen','Vilket väderord står efter ”por la tarde”?'],['på kvällen','Vilket väderord står efter ”por la noche”?']],
    ['Vilket väder är det på de tre tiderna?','”Llueve” betyder det regnar. Vilken tid på dagen står utan regn?'],
    '”Por la mañana hace sol” = på förmiddagen är det soligt. Sedan regnar det både på eftermiddagen och på kvällen.', ESP('El tiempo en Valdivia', 'Hoy el tiempo cambia mucho. Por la mañana hace sol y no hace viento. Por la tarde está nublado y llueve un poco. Por la noche llueve mucho.')),
  E('En kompis ringer från en annan stad. Vilket svar passar i luckan?', 'Hace mucho calor.',
    [['Son las dos y media.','”Tiempo” kan betyda både tid och väder. Vad betyder ”¿Qué tiempo hace?”']  ,['Tengo mucho calor.','Så säger man om sig själv. Gäller frågan dig eller vädret?']],
    ['Vad gäller frågan: vädret, klockan eller hur du mår?','Frågan har ordet ”hace”. Samma ord passar i svaret.'],
    '”¿Qué tiempo hace?” = hur är vädret? Klockan frågar man om med ”¿Qué hora es?”', ESP(null, '—¿Qué tiempo hace hoy?', '—___'))
];

const B2 = [
  V('Hur är vädret på eftermiddagen?', 'soligt och blåsigt',
    [['dimmigt och soligt','Dimman finns med. Men vilken tid på dagen hör den till?'],['regnigt och blåsigt','Blåsten stämmer. Hör du ”llueve” någonstans?']],
    ['Vilken del av rapporten gäller eftermiddagen?','Lyssna efter ”por la tarde”. Vilka två väderord kommer efter?'],
    '”Por la tarde hace sol y hace viento” = på eftermiddagen är det soligt och blåser. Dimman är på förmiddagen.', HOR('Buenos días desde Montevideo. Por la mañana hay niebla. Por la tarde hace sol y hace viento. La máxima es de diecinueve grados.')),
  N('Vilken är den högsta temperaturen i Zaragoza? Svara i grader.', 16,
    [[3,'Det är ”la mínima”. Vad heter den högsta?'],[6,'”Seis” och ”dieciséis” liknar varandra. Vilket tal börjar med ”dieci”?'],[13,'Tretton heter ”trece”. Vilket tal hör du efter ”la máxima”?']],
    ['Vilka två temperaturer säger rösten?','”La máxima” är den högsta och ”la mínima” den lägsta.'],
    '”La máxima es de dieciséis grados” = den högsta temperaturen är 16 grader. Den lägsta är 3 grader.', HOR('Hoy hace buen tiempo en Zaragoza. Por la noche hace un poco de frío. La mínima es de tres grados y la máxima es de dieciséis grados.')),
  S('Himlen är grå, men det regnar inte. Skriv ordet som saknas. Det börjar på n.', 'nublado', ['nuboso','muy nublado','está nublado'],
    [['nube','Det är ett moln. Här behövs ordet som betyder molnigt. Hur slutar det?'],['nublada','Du är nära! Om vädret slutar ordet på en annan vokal. Vilken?'],['niebla','Det betyder dimma. Vad heter molnigt?']],
    ['Vad täcker himlen när den är grå?','Ordet hör ihop med ”la nube”, molnet, och slutar på -ado.'],
    '”Está nublado” = det är molnigt. Det ordet står med ”está”, inte med ”hace”.', 'Ordet betyder molnigt och hör ihop med ”la nube”. Hur kan det sluta?', ESP(null, 'No hace sol y no llueve. El cielo está gris. Está ___.')),
  V('När blåser det i Soria?', 'i morgon på förmiddagen',
    [['i dag på förmiddagen','Står det ”hoy” eller ”mañana” först i meningen?'],['i morgon på kvällen','Vad betyder ”por la mañana”?']],
    ['Hur många gånger står ordet ”mañana”?','Det första står ensamt. Det andra står efter ”por la”. Då betyder de olika saker.'],
    'Det första ”mañana” betyder i morgon. ”Por la mañana” betyder på morgonen eller förmiddagen.', ESP(null, 'Mañana por la mañana hace viento en Soria.')),
  V('Samira vill stanna inne och läsa den dag det regnar. Vilken dag blir det?', 'fredagen',
    [['torsdagen','Vilket väder står efter ”el jueves”? Regnar det då?'],['båda dagarna','Är vädret likadant båda dagarna?']],
    ['Vilket väder hör till vilken dag?','”Va a llover” handlar om något som inte har hänt än. ”Llover” betyder regna.'],
    '”El viernes va a llover” = på fredag kommer det att regna. ”Va a” + verb berättar vad som ska hända.', ESP('Dos días', 'El jueves hace sol y no hace viento. El viernes va a llover todo el día.')),
  E('Titta på väderkartan. Vilken mening stämmer?', 'En Burgos nieva y hace frío.',
    [['En Burgos llueve y hace frío.','Titta på det som faller från molnet. Är det droppar eller flingor?'],['En Almería hay niebla y hace viento.','Titta på symbolen för Almería. Visar den dimma eller något annat?']],
    ['Vad faller från molnen, och hur många grader är det?','Raka streck är regn och stjärnor är snö. Titta också på minustecknet.'],
    'Burgos har snö och −1 °C, alltså kallt. Vitoria har regn och Almería har sol.', KARTA([['Vitoria','regn',7],['Burgos','snö',-1],['Almería','sol',17]])),
  L('Ordna väderrapporten i tidsordning.', ['Por la tarde llueve y hace viento.','¡Buenos días! Este es el tiempo para hoy.','¿Y mañana? Mañana hace sol todo el día.','Por la mañana hace sol, pero hace frío.'], 'BDAC',
    ['Hur börjar en väderrapport?','Vad kommer först på dagen, ”la mañana” eller ”la tarde”? Och vilken dag kommer sist?'],
    'Hälsningen (B), förmiddagen (D), eftermiddagen (A) och till sist i morgon (C).', 'Vilken rad hälsar, och vilken rad handlar om en annan dag?'),
  V('Varför kan Tomás åka skidor i juli?', 'Det är vinter där då.',
    [['Det snöar där hela året.','Vad står det om månaden juli i det första stycket?'],['Det är varmt i Málaga då.','Det stämmer, men är det skälet till att det finns snö hos Tomás?']],
    ['I vilket land bor Tomás, och vilken årstid är det?','Leta efter ordet ”invierno” i det första stycket.'],
    '”Aquí julio es un mes de invierno.” Argentina ligger på södra halvklotet, där årstiderna är omvända mot i Spanien och Sverige.', BARILOCHE),
  E('Rummet är varmt, men du fryser. Vad säger du om dig själv?', 'Tengo frío.',
    [['Hace frío.','Så säger man om vädret eller rummet. Är det rummet som är kallt?'],['Estoy frío.','På svenska säger man ”jag är”. Vilket verb använder spanskan om att frysa, vara hungrig och vara törstig?']],
    ['Gäller det dig eller vädret?','Tänk på hur man säger sin ålder på spanska. Samma verb behövs här.'],
    '”Tengo frío” = jag fryser. ”Hace frío” = det är kallt. ”Tener” används också i tengo hambre och tengo sed.')
];

const B3 = [
  V('En kör vill sjunga utomhus på lördag. Det får inte regna och ska vara varmare än tio grader. Vilken plats passar?', 'huvudstaden',
    [['kusten','Vilka två väderord hör till ”la costa”? Går det att slippa regn där?'],['bergen','Det är soligt där. Men hur många grader är det?']],
    ['Vilket väder har var och en av de tre platserna?','Stryk platsen med regn och platsen med ”bajo cero”. Vad blir kvar?'],
    'I huvudstaden är det molnigt utan regn och 15 grader. Vid kusten regnar det, och i bergen är det 8 grader under noll.', HOR('El tiempo para el sábado. En la costa hace viento y llueve. En las montañas hace sol, pero hace mucho frío: ocho grados bajo cero. En la capital está nublado, sin lluvia, con quince grados.')),
  V('Tabellen visar hur varmt det brukar vara mitt på dagen. Vilken slutsats stämmer?', 'Städerna har sommar i olika månader.',
    [['Bariloche är kallast hela året.','Jämför städerna i januari. Vilken är varmast då?'],['Båda städerna är varmast i juli.','Titta på Bariloche. Är julitalet större än januaritalet?']],
    ['I vilken månad är varje stad varmast?','Jämför talen på samma rad först. Läs sedan raderna mot varandra.'],
    'Madrid är varmast i juli och Bariloche i januari. Bariloche ligger på södra halvklotet, där årstiderna är omvända.', ESTAB('Temperatura máxima media', ['Ciudad','Enero','Julio'], [['Madrid','10 °C','32 °C'],['Bariloche','21 °C','6 °C']])),
  S('Skriv verbet som saknas. Titta på vilken form som behövs efter ”va a”.', 'nevar', ['nevar mucho','nevar más'],
    [['nieva','Så säger man om det som händer nu. Vilken form står efter ”va a”?'],['nieve','Det är saken, snön. Vad heter verbet snöa?'],['nievar','Du är nära! I ordboken finns inget i i ordet. Hur blir det?'],['llover','Rätt form! Men vilket väder nämns i den första meningen?']],
    ['Vad händer i dag, och vad kommer att hända i morgon?','Efter ”va a” står verbet i sin hela form, som i ordboken. Då försvinner i:et i ”nieva”.'],
    '”Mañana también va a nevar” = i morgon kommer det också att snöa. Efter ”va a” står hela formen: nieva, men va a nevar.', 'Vilket verb hör ihop med ”nieva”? Hur ser det ut i ordboken?', ESP(null, 'Hoy nieva en la sierra. Mañana también va a ___.')),
  E('Elena har skrivit ”Mañana hace llueve y está viento”. Vilken rättning stämmer helt?', 'Mañana llueve y hace viento.',
    [['Mañana hace lluvia y está viento.','Kontrollera båda delarna. Vilket verb hör ihop med ”viento”?'],['Mañana llueve y está viento.','Den första delen är rätt nu. Hur är det med den andra?']],
    ['Vilka två väder handlar meningen om?','Kontrollera ett väder i taget: har det ett eget verb, eller behöver det ”hace”?'],
    '”Llueve” är ett eget verb och står utan ”hace”. Blåst säger man med ”hace”: hace viento.'),
  V('Klockan är 15. Vad är det bästa rådet till någon som ska cykla klockan 16?', 'Räkna med blåst, men inte med regn.',
    [['Räkna med regn hela eftermiddagen.','Vilken rapport säger det, och vad säger den som är nyare?'],['Räkna med sol och ingen blåst.','Solen stämmer. Vad mer säger rapporten från klockan 15?']],
    ['Vilken av rapporterna är nyast?','”Ya no llueve” betyder att det inte regnar längre. Läs vad som kommer sedan.'],
    'Rapporten från klockan 15 är nyast: det regnar inte längre, solen skiner och det blåser mycket.', ESP('Radio Sierra', '7.00: Hoy va a llover toda la tarde. La máxima es de catorce grados.', '15.00: ¡Buenas noticias! Ya no llueve y hace sol. Pero hace mucho viento, sobre todo en las calles del centro.')),
  V('När är det dimma?', 'i morgon på förmiddagen',
    [['i dag på förmiddagen','Vilken dag handlar hela meningen om? Titta på det första ordet.'],['i morgon på eftermiddagen','Vilket väder står efter ”por la tarde”?']],
    ['Vilken dag handlar meningen om?','”Mañana” står på två ställen. Vilket av dem har ”por la” framför sig?'],
    'Det första ordet säger att allt gäller i morgon. Sedan betyder ”por la mañana” på förmiddagen, och då är det ”niebla”, dimma.', ESP(null, 'Mañana hace sol por la tarde, pero por la mañana hay niebla.')),
  V('En kusin ska hälsa på Abril i Bogotá i juli. Vilket råd passar?', 'Ta med en tröja till kvällen.',
    [['Ta med kläder för varma nätter.','Hur är det på kvällen, enligt Abril? Hör du ”fresco”?'],['Vänta till en månad som är varmare.','Vad säger Abril om temperaturen under året?']],
    ['Vad säger Abril om temperaturen, och vad om kvällen?','”Cambia poco” betyder förändras lite. ”Fresco” betyder svalt.'],
    'Temperaturen förändras lite under året, och på kvällen är det svalt. En tröja behövs därför oavsett månad.', HOR('Soy Abril y vivo en Bogotá. Aquí no hay un verano y un invierno como en España. La temperatura cambia poco durante el año. La ciudad está a gran altura, y por la noche hace fresco.')),
  E('Titta på väderkartan. Vilken mening stämmer?', 'En Lima hace menos calor que en Asunción.',
    [['En Ushuaia hace más calor que en Lima.','Titta på tecknet framför talet vid Ushuaia. Är det varmare än i Lima?'],['En Asunción llueve y hace mucho calor.','Värmen kan stämma. Men vilken symbol har Asunción?']],
    ['Vilken stad är varmast, och vilken är kallast?','”Más … que” betyder mer än och ”menos … que” mindre än. Pröva varje mening mot talen.'],
    'Lima har 17 °C och Asunción 24 °C. Alltså är det mindre varmt i Lima. Ushuaia har −2 °C och är kallast.', KARTA([['Ushuaia','snö',-2],['Lima','moln',17],['Asunción','sol',24]])),
  N('En rapport kommer från Punta Arenas i södra Chile. En mening kan inte stämma. Vilken?', 1,
    [[2,'Det är vanligt med blåst vid havet. Vilken mening har en månad och en årstid?'],[3,'Tre grader passar för en kall månad. Vilken mening passar inte ihop med det?']],
    ['På vilket halvklot ligger Chile?','Tänk på vilken årstid det är i södra Chile när det är sommar i Sverige.'],
    'Chile ligger på södra halvklotet. I juli är det vinter där, inte sommar. Tre grader passar för vintern.', { ...ESPR('Es julio y aquí es verano.','Hoy hace viento en la costa.','La máxima es de tres grados.'), ...NR })
];

omrade({ arskurs:8, amne:'spanska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'spanska-ak8-vaderrapporten', spar:1, uppgift:B1[1] },
    { del:'spanska-ak8-vaderrapporten', spar:1, uppgift:B1[3] },
    { del:'spanska-ak8-vaderrapporten', spar:2, uppgift:B2[0] },
    { del:'spanska-ak8-vaderrapporten', spar:2, uppgift:B2[3] },
    { del:'spanska-ak8-vaderrapporten', spar:3, uppgift:B3[3] },
    { del:'spanska-ak8-vaderrapporten', spar:3, uppgift:B3[0] }
  ],
  delar:{
    'spanska-ak8-vaderrapporten': {
      titel:'Spanska: El tiempo',
      forklaring:[
        'När du lyssnar på en väderrapport räcker det med tre saker: platsen, vädret och hur många grader det är. Du behöver inte förstå varje ord.',
        'Mycket väder sägs med ”hace”: [[hace sol]], [[hace viento]], hace frío (det är kallt), hace calor (det är varmt). Men det heter [[está nublado]], och regn och snö har egna verb: [[llueve]], [[nieva]].',
        '”Tres [[grados]] [[bajo cero]]” är −3 °C. [[La máxima|la máxima]] är den högsta temperaturen. ”Va a” och ett verb berättar vad som ska hända: ”Va a nevar” = det kommer att snöa.',
        'Ordet ”mañana” betyder i morgon när det står ensamt, men ”por la mañana” betyder på morgonen eller förmiddagen. I Chile och Argentina är årstiderna omvända: där är det vinter i juli.'
      ],
      exempel:{ titel:'Exempel: lyssna efter tre saker', steg:[
        'Du hör: ”En Cuenca hace sol por la tarde. La máxima es de catorce grados.”',
        'Platsen: Cuenca. Ett namn på en stad kommer ofta först, efter ”en”.',
        'Vädret: ”hace sol”, alltså soligt. ”Por la tarde” säger när: på eftermiddagen.',
        'Graderna: ”catorce”, 14. Det är det varmaste det blir, för rösten säger ”la máxima”.'
      ] },
      ord:{
        'hace sol':'det är soligt',
        'hace viento':'det blåser',
        'está nublado':'det är molnigt',
        'llueve':'det regnar. Verbet heter llover.',
        'nieva':'det snöar. Verbet heter nevar.',
        'hay niebla':'det är dimma',
        'grados':'grader',
        'bajo cero':'under noll, minusgrader',
        'la máxima':'den högsta temperaturen. La mínima är den lägsta.',
        'por la tarde':'på eftermiddagen'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{ lang:'es',
        uppgift:'Klassen ska på friluftsdag i morgon, men den påhittade eleven Nico är inte i skolan i dag. Skriv ett meddelande till Nico på spanska, 5–7 meningar. Hitta på platsen. Berätta om vädret i dag och i morgon, och vad Nico ska ta med sig.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag berättar om minst två sorters väder.','Jag har med hur många grader det är.','Jag berättar vad som gäller i morgon, med ordet ”mañana”.','Jag berättar vad Nico behöver ta med sig.'],
        exempel:'¡Hola, Nico! Hoy hace sol en Puerto Azul.',
        modell:{
          1:'¡Hola, Nico! Hoy hace sol. Hace calor: veintiocho grados. Mañana llueve y hace viento. La máxima es de quince grados. Necesitas un paraguas.',
          2:'¡Hola, Nico! Hoy en Puerto Azul hace sol por la mañana, pero por la tarde hace viento. La máxima es de dieciocho grados. Mañana está nublado y va a llover. No hace mucho frío. Necesitas un paraguas y una chaqueta.',
          3:'¡Hola, Nico! Hoy hace buen tiempo en Puerto Azul: hace sol y la máxima es de veinte grados. Por la noche hace fresco, así que necesitas una chaqueta. Mañana es diferente. Por la mañana hay niebla y por la tarde va a llover mucho. Hace solo diez grados. Si llueve, vamos al museo.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (spanska åk 8) === */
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
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });
/* Numrerade spanska meningar, tabell med spansk text och tillägg för sifferfrågor */
const ESPR = (...r) => ESP(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const ESTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="es"') });
const NR = { instr:'Skriv meningens nummer.' };

const MERCADO = ESP('En el mercado de Pisac, Perú',
  '—Buenos días. ¿En qué puedo ayudarle?',
  '—Buenos días. Busco un bolso para mi madre. ¿Cuánto cuesta este?',
  '—¿El bolso rojo? Cuesta sesenta soles. Es de lana.',
  '—Es muy bonito, pero es demasiado grande. ¿Tiene uno más pequeño?',
  '—Sí, tengo este azul y este verde. Los dos cuestan treinta y cinco soles.',
  '—El verde es perfecto, porque a mi madre le gusta mucho ese color. Me lo llevo.',
  '—Muy bien. ¿Algo más?',
  '—No, nada más, gracias.');
const MOCHILA = ESP('En la tienda de mochilas',
  '—Buenas tardes. Busco una mochila para el colegio.',
  '—Muy bien. ¿De qué color la quiere?',
  '—Negra, si es posible. Llevo muchos libros, así que necesito una grande.',
  '—Tengo esta negra. Cuesta veinte euros.',
  '—Mmm, es bonita, pero mis libros no caben.',
  '—Entonces tengo esta gris. Es más grande y cuesta veintiocho euros. También hay una roja, muy grande, por cuarenta y cinco.',
  '—La roja me gusta mucho, pero quiero pagar treinta euros como máximo.');

const C1 = [
  V('Vad letar kunden efter?', 'en halsduk',
    [['en mössa','Vad har man ”en el cuello”, runt halsen eller på huvudet?'],['en ryggsäck','Vad har man ”en el cuello”? Är det en väska?']],
    ['Vilket ord kommer efter ”busco”?','”El cuello” är halsen. Vilket plagg passar där på vintern?'],
    '”Busco una bufanda” = jag letar efter en halsduk. ”El cuello” är halsen.', HOR('Hola, buenas tardes. Busco una bufanda roja para el invierno. La quiero de lana, porque siempre tengo frío en el cuello.')),
  E('Du vill veta vad ett par stövlar kostar. Vad frågar du?', '¿Cuánto cuestan las botas?',
    [['¿Cuánto cuesta las botas?','Är ”las botas” en sak eller flera?'],['¿Cuánto cuestas las botas?','Den ändelsen passar till ”tú”. Är det dig man frågar om priset på?']],
    ['Är ”las botas” ental eller flertal?','Verbet följer saken. Flera saker ger -n på slutet.'],
    '”Las botas” är flertal, därför ”cuestan”. För en sak säger man ”cuesta”: ¿Cuánto cuesta el gorro?'),
  S('Vad frågar expediten om? Skriv ordet som saknas.', 'talla', ['la talla','talle','tamaño'],
    [['tala','Du är nära! Vilken bokstav ska vara dubbel?'],['color','Svaret är en bokstav, M. Är det en färg?'],['número','Det använder man ofta om skor. Här är svaret en bokstav. Vilket ord passar för kläder?']],
    ['Vad betyder S, M och L på kläder?','Ordet börjar på t och har två l i Spanien.'],
    '”¿Qué talla?” = vilken storlek? I Argentina säger man ”talle”.', 'Svaret är ”la M”. Vad är det för sorts uppgift om ett plagg?', ESP(null, '—¿Qué ___ necesita?', '—La M, por favor.')),
  V('En expedit kommer fram och säger detta. Vad vill personen?', 'hjälpa dig',
    [['ta betalt av dig','Då skulle personen säga ett pris. Vad betyder ”ayudar”?'],['visa dig utgången','Finns ordet för utgång i frågan? Vad betyder ”ayudar”?']],
    ['När i ett köp brukar man höra den frågan, i början eller på slutet?','Verbet är ”ayudar”. Tänk på vad en expedit brukar erbjuda.'],
    '”¿En qué puedo ayudarle?” = vad kan jag hjälpa dig med? ”Le” visar att expediten är artig och säger usted.', ESP(null, '¿En qué puedo ayudarle?')),
  E('Vilken beskrivning av en svart ryggsäck är rätt?', 'una mochila negra',
    [['una mochila negro','Är ”mochila” maskulint eller feminint? Titta på ”una”.'],['una negro mochila','Var står färgen på spanska, före eller efter saken?']],
    ['Är det ”un” eller ”una” framför mochila?','Färgen står efter saken och får samma ändelse som den.'],
    '”Mochila” är feminint, därför ”negra”. Färgen står efter: una mochila negra, un bolso negro.'),
  E('Du provar en kjol, ”la falda”, och vill köpa den. Vad säger du?', 'Me la llevo.',
    [['Me lo llevo.','Det säger man om ett ord med ”el”. Heter det ”el falda” eller ”la falda”?'],['Me las llevo.','Det säger man om flera saker. Hur många kjolar köper du?']],
    ['Är ordet maskulint eller feminint, och är det en eller flera?','Det lilla ordet i mitten följer artikeln: el blir lo, la blir la.'],
    '”La falda” är feminint och en enda sak, därför ”me la llevo” = jag tar den.'),
  N('Du köper ”la gorra” och ”el cinturón”. Hur många euro blir det tillsammans?', 23,
    [[17,'Det är kepsen och handskarna. Vilken rad står ”el cinturón” på?'],[24,'Det är handskarna och bältet. Vilken rad står ”la gorra” på?'],[15,'Det är bara den ena saken. Vad ska du lägga till?']],
    ['Vilka två rader i prislistan behöver du?','”La gorra” är kepsen och ”el cinturón” är bältet. Lägg ihop de två priserna.'],
    'Kepsen kostar 8 euro och bältet 15 euro. 8 + 15 = 23 euro.', ESTAB('Precios', ['Artículo','Precio'], [['la gorra','8 €'],['los guantes','9 €'],['el cinturón','15 €']])),
  V('Vad är problemet?', 'Jackan är för lång.',
    [['Jackan är för kort.','Kunden vill ha en ”más corta”. Hur är då den här jackan?'],['Jackan är för dyr.','Säger kunden något om priset? Vad kommer efter ”demasiado”?']],
    ['Vad är bra med jackan, och vad kommer efter ”pero”?','”Demasiado” betyder för, för mycket. ”Corta” är motsatsen till ”larga”.'],
    '”Es demasiado larga” = den är för lång. ”Larga” betyder lång, inte stor. Kunden frågar därför efter en kortare.', HOR('Esta chaqueta es muy bonita, pero es demasiado larga. ¿Tiene una más corta?')),
  V('Klockan är fem på eftermiddagen. Vad kostar ett par handskar?', '7,50 €',
    [['12 €','Vad betyder ”antes”? Gäller det priset nu?'],['4,50 €','Så mycket sparar man. Vilket pris står efter ”ahora”?']],
    ['Vad betyder ”antes” och ”ahora”?','Erbjudandet gäller ”hasta las seis”. Är klockan sex än?'],
    '”Antes” = förut, ”ahora” = nu. Erbjudandet gäller till klockan sex, så handskarna kostar 7,50 €.', ESP('¡Solo hoy!', 'Todos los guantes de oferta.', 'Antes: 12 €. Ahora: 7,50 €.', 'Hasta las seis de la tarde.'))
];

const C2 = [
  N('Hur mycket ska kunden betala? Svara i euro.', 41,
    [[23,'Det är bara skjortan. Vad mer köper kunden?'],[18,'Det är bara kjolen. Vad mer köper kunden?'],[31,'Lyssna på tiotalen igen. Är skjortan ”trece” eller ”veintitrés”?']],
    ['Hur många saker nämner expediten?','Skriv ner talen: ”dieciocho” och ”veintitrés”. Lägg ihop dem.'],
    'Kjolen kostar 18 euro och skjortan 23 euro. 18 + 23 = 41 euro.', HOR('Muy bien. La falda cuesta dieciocho euros y la camisa cuesta veintitrés euros. ¿Paga las dos cosas juntas?')),
  E('Handskarna är för små för dig. Vad frågar du?', '¿Los tiene en una talla más grande?',
    [['¿Los tiene en una talla más pequeña?','Då blir de ännu mindre. Vad behöver du i stället?'],['¿Los tiene en otro color más bonito?','Är det färgen som är problemet?']],
    ['Vad är problemet med handskarna?','”Más grande” betyder större och ”más pequeña” betyder mindre.'],
    '”¿Los tiene en una talla más grande?” = har ni dem i en större storlek? ”Los” syftar på ”los guantes”.'),
  S('Var provar man kläder? Skriv ordet som saknas.', 'probador', ['el probador','vestidor','el vestidor','cambiador','el cambiador'],
    [['probar','Det är verbet, att prova. Vad heter platsen? Lägg till en ändelse.'],['provador','Du är nära! Hur stavas verbet ”probar”, med b eller v?'],['probadores','Titta på ordet framför luckan. Är det ental eller flertal?']],
    ['Vad vill kunden göra med klänningen?','Platsen har fått sitt namn av verbet ”probar”, prova, och slutar på -dor.'],
    '”El probador” är provhytten. I Mexiko säger man ofta ”vestidor”. Båda är riktiga.', 'Ordet hör ihop med ”probar”, att prova. Vilken ändelse får platsen?', ESP(null, '—¿Puedo probarme el vestido?', '—Claro. El ___ está al fondo, a la derecha.')),
  E('Du vill köpa skorna, ”los zapatos”. Vad säger du?', 'Me los llevo.',
    [['Me las llevo.','Det säger man om ord med ”las”. Vilken artikel har zapatos?'],['Me lo llevo.','Det säger man om en enda sak. Är ”los zapatos” ental eller flertal?']],
    ['Vilken artikel har ”zapatos”?','Ordet i mitten följer sakens genus och antal.'],
    '”Los zapatos” är maskulint flertal, därför ”me los llevo” = jag tar dem.'),
  V('Varför köper kunden inte den röda väskan?', 'Den är för stor.',
    [['Den är för liten.','Kunden frågar efter en ”más pequeño”. Hur är då den röda?'],['Den har fel färg.','Kunden säger ”muy bonito” om den. Vad kommer efter ”pero”?']],
    ['Vad säger kunden direkt efter ”Es muy bonito, pero …”?','”Demasiado grande” är skälet. Jämför med det kunden frågar efter sedan.'],
    '”Es demasiado grande” = den är för stor. Kunden tar i stället en mindre, grön väska för 35 soles.', MERCADO),
  L('Ordna samtalet i butiken.', ['—Aquí tiene. Cuesta treinta euros.','—Hola. Busco un paraguas negro.','—Perfecto. Me lo llevo.','—¿Grande o pequeño?','—Pequeño, por favor.'], 'BDEAC',
    ['Vad måste expediten veta först?','Frågan med ”o” (eller) får ett svar på ett av orden. När säger man ”me lo llevo”, i början eller på slutet?'],
    'Kunden säger vad den letar efter (B), expediten frågar om storleken (D), kunden svarar (E), expediten visar och säger priset (A) och kunden bestämmer sig (C).', 'Vilken replik svarar på frågan om stor eller liten, och vilken avslutar köpet?'),
  V('Vad vill Bruno köpa?', 'en t-shirt',
    [['en vinterjacka','Vad står det om ärmarna, ”las mangas”? Passar det på en jacka?'],['ett par shorts','Har shorts ärmar? Vad betyder ”manga corta”?']],
    ['Vilka ledtrådar om plagget finns i texten?','”De manga corta” betyder med korta ärmar och ”de algodón” betyder av bomull.'],
    'Plagget är av bomull och har korta ärmar. I Argentina heter det ”remera”, i Spanien ”camiseta”, i Mexiko ofta ”playera” och i Chile ”polera”.', ESP('Bruno, Mendoza (Argentina)', 'Busco una remera azul de manga corta, de algodón. Es para el verano. ¿Cuánto sale?')),
  V('Vad bestämmer sig kunden för?', 'att inte köpa rocken nu',
    [['att köpa rocken på en gång','Vad är kundens första ord? Säger kunden ”me lo llevo”?'],['att prova rocken en gång till','Vad ska kunden titta på? Hör du något om att prova?']],
    ['Tycker kunden om rocken, och vad kommer efter ”pero”?','”Voy a mirar en otra tienda” = jag ska titta i en annan affär.'],
    'Kunden tackar nej: rocken är fin men lite dyr, och kunden ska titta i en annan affär. Det går bra att säga så.', HOR('No, gracias. El abrigo es muy bonito, pero es un poco caro. Voy a mirar en otra tienda. ¡Hasta luego!')),
  N('Vilken mening är inte rätt på spanska?', 3,
    [[1,'”Los zapatos” och ”marrones” är båda flertal. Passar färgen i de andra meningarna?'],[2,'”La camisa” och ”blanca” hör ihop. Passar färgen i de andra meningarna?']],
    ['Vilken färg hör till vilken sak?','Färgen ska ha samma genus och antal som saken. Titta på ändelserna.'],
    'Mening 3 ska vara ”Los guantes son rojos”. ”Los guantes” är flertal, därför -s.', { ...ESPR('Los zapatos son marrones.','La camisa es blanca.','Los guantes son rojo.'), ...NR })
];

const C3 = [
  V('Hur talar expediten till kunden, och vad visar det?', 'artigt, för verben är ”necesita” och ”quiere”',
    [['som till en kompis, för verben är ”necesita” och ”quiere”','Verben stämmer. Men vilken ändelse har de när man säger ”tú”?'],['till flera kunder på en gång, för rösten säger ”señora”','Är ”señora” ental eller flertal? Titta på verbens ändelser.']],
    ['Vilken ändelse har verbet när man säger ”tú”?','Tú necesitas, usted necesita. Vilken form hör du?'],
    '”Necesita” och ”quiere” är usted-former, det artiga tilltalet. Till en kompis säger man ”necesitas” och ”quieres”.', HOR('Buenas tardes, señora. ¿Qué talla necesita? ¿Quiere probarse el abrigo?')),
  N('Någon vill köpa tre skjortor så billigt som möjligt. Hur många euro kostar det?', 48,
    [[54,'Det är tre skjortor en och en. Kan man använda erbjudandet till två av dem?'],[45,'Du har räknat 15 euro styck. Gäller erbjudandet den tredje skjortan när den köps ensam?'],[30,'Det räcker till två skjortor. Vad kostar den tredje?']],
    ['Vad betyder skylten: hur många skjortor får man för 30 euro?','Dela upp köpet: två skjortor med erbjudandet och en utan.'],
    'Två skjortor kostar 30 euro och den tredje 18 euro. 30 + 18 = 48 euro.', ESP('Oferta de la semana', 'Una camisa: 18 €.', 'Dos camisas: 30 €.')),
  S('Jämför priserna och skriv ordet som saknas. Det börjar på b.', 'barato', ['económico'],
    [['barata','Du är nära! Heter det ”el cinturón” eller ”la cinturón”?'],['caro','Det betyder dyr. Vilket bälte har det lägre priset?'],['bajo','Det betyder låg. Man kan säga det om ett pris, men bältet är något annat. Vilket ord betyder billig?'],['bueno','Det betyder bra. Vad säger siffrorna om priset?']],
    ['Vilket bälte har det lägre priset?','Ordet är motsatsen till ”caro”. Det ska passa till ”el cinturón”.'],
    '”Más barato” = billigare. ”El cinturón” är maskulint, därför slutar ordet på -o.', 'Vad är motsatsen till ”caro”? Och vilken ändelse passar till ”el cinturón”?', ESP(null, 'El cinturón negro cuesta veinte euros y el marrón cuesta doce. El marrón es más ___.')),
  E('Du köper både byxorna och skjortan, ”los pantalones y la camisa”. Vad säger du om allt tillsammans?', 'Me los llevo.',
    [['Me las llevo.','Det passar när alla sakerna är feminina. Är de det?'],['Me la llevo.','Då tar du bara skjortan. Hur många saker köper du?']],
    ['Är det en eller flera saker, och har de samma genus?','I en blandad grupp räcker det med ett maskulint ord för att hela gruppen ska bli maskulin.'],
    'När maskulina och feminina ord blandas används maskulint flertal: ”me los llevo”. Bara feminina saker hade gett ”me las llevo”.'),
  V('Vilken ryggsäck passar bäst med det kunden har sagt?', 'den grå',
    [['den svarta','Färgen är rätt. Men vad händer med böckerna? Vad betyder ”no caben”?'],['den röda','Den är stor och fin. Men vad kostar den, och hur mycket vill kunden betala?']],
    ['Vilka tre saker är viktiga för kunden?','Pröva varje ryggsäck mot storleken, färgen och priset. Vilket krav är viktigast enligt kunden?'],
    'Böckerna får inte plats i den svarta, och den röda kostar mer än 30 euro. Den grå är stor och kostar 28 euro. Färgen blev inte den kunden tänkte, men ”si es posible” visar att den inte är viktigast.', MOCHILA),
  E('Expediten säger usted till dig, och du vill vara lika artig. Du vill ha tröjan, ”el jersey”, i en annan färg. Vad passar?', '¿Lo tiene en otro color, por favor?',
    [['¿Lo tienes en otro color, por favor?','”Por favor” är artigt. Men vem är ”tienes” till, tú eller usted?'],['Quiero otro color. Este no me gusta.','Man förstår. Men är det en fråga, och låter det lika artigt som expediten?']],
    ['Vilken verbform hör till ”usted”?','Leta efter en fråga där verbet slutar utan -s.'],
    '”¿Lo tiene …?” är usted-form. ”Tienes” är tú-form. I en del butiker säger alla tú, men här följer du expediten.'),
  E('Vad svarar kunden på expeditens fråga?', 'Con tarjeta, gracias.',
    [['La talla M, por favor.','Frågar expediten om storleken? Vad betyder ”paga”?'],['Sí, me los llevo todos.','Kunden har redan bestämt sig. Vad vill expediten välja mellan?']],
    ['Vad betyder ”paga”, och vilka två saker får kunden välja mellan?','”En efectivo” betyder med sedlar och mynt. Vad är det andra sättet?'],
    'Expediten frågar om kunden betalar med kort eller kontanter: ”¿Con tarjeta o en efectivo?”', HOR('Muy bien, son treinta y cuatro euros con cincuenta. Aquí tiene la bolsa. ¿Paga con tarjeta o en efectivo?')),
  V('En ryggsäck kostar 90 i en butik i Lima och 90 i en butik i Quito. Är priset detsamma?', 'Nej, 90 gäller olika valutor.',
    [['Ja, talet är 90 på båda ställena.','Talet är lika. Men vad står det i spalten ”Moneda”?'],['Ja, båda länderna använder dollar.','Titta på raden för Perú. Vilken valuta står där?']],
    ['Vad behöver man veta om ett pris, förutom talet?','Leta upp länderna i tabellen. Lima ligger i Peru och Quito i Ecuador.'],
    'I Peru betalar man med sol och i Ecuador med amerikanska dollar. 90 soles och 90 dollar är inte lika mycket pengar.', ESTAB('Países y monedas', ['País','Moneda'], [['Perú','el sol'],['Ecuador','el dólar estadounidense'],['Guinea Ecuatorial','el franco CFA'],['México','el peso mexicano']])),
  N('En replik passar inte in i samtalet. Vilken?', 3,
    [[1,'Så kan ett köp börja. Vilket svar hör inte ihop med frågan före?'],[2,'Expediten frågar om färgen. Får den frågan rätt sorts svar?'],[4,'Expediten visar en vit falda. Passar det med resten? Vilket svar är konstigt?']],
    ['Vilken replik är en fråga, och vad handlar den om?','Jämför frågan om ”color” med svaret. Vad borde kunden ha sagt?'],
    'Expediten frågar om färgen, men svaret i rad 3 är en storlek. Där borde det stå en färg, till exempel ”Blanca, por favor”.', { ...ESPR('—Hola. Busco una falda.', '—Muy bien. ¿De qué color?', '—La S, por favor.', '—Aquí tiene una blanca.'), instr:'Skriv replikens nummer.' })
];

omrade({ arskurs:8, amne:'spanska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'spanska-ak8-handla', spar:1, uppgift:C1[1] },
    { del:'spanska-ak8-handla', spar:1, uppgift:C1[7] },
    { del:'spanska-ak8-handla', spar:2, uppgift:C2[3] },
    { del:'spanska-ak8-handla', spar:2, uppgift:C2[1] },
    { del:'spanska-ak8-handla', spar:3, uppgift:C3[5] },
    { del:'spanska-ak8-handla', spar:3, uppgift:C3[4] }
  ],
  delar:{
    'spanska-ak8-handla': {
      titel:'Spanska: De compras',
      forklaring:[
        'Fråga om [[el precio]] så här: ”¿Cuánto cuesta el reloj?” för en sak och ”¿Cuánto cuestan los calcetines?” för flera. Färgen står efter saken och följer den: un reloj blanco, unas gafas blancas.',
        '[[La talla|la talla]] är storleken på kläder. Passar något inte kan du säga ”es [[demasiado]] pequeño” (för litet) eller ”es [[un poco caro]]” och fråga efter något annat: ”¿Tiene otro?”',
        'Vill du köpa säger du ”[[me lo llevo]]”. Det lilla ordet följer saken: me lo llevo (el reloj), me la llevo (la chaqueta), me los llevo (los calcetines), me las llevo (las gafas). Blandar du el-ord och la-ord blir det ”los”.',
        'I butiker säger många [[usted]], det artiga tilltalet: ”¿Tiene …?” i stället för ”¿Tienes …?” Orden för kläder och pengar är olika i olika länder, och alla är riktiga.'
      ],
      exempel:{ titel:'Exempel: köpa ett par sandaler', steg:[
        'Säg vad du letar efter: ”Busco unas sandalias.”',
        '”Las sandalias” är flertal. Därför frågar du: ”¿Cuánto cuestan?”',
        'Fråga artigt efter en annan färg: ”¿Las tiene en negro?”',
        'Bestäm dig. ”Las sandalias” är feminint flertal, så du säger: ”Me las llevo.” Annars går det bra att säga: ”No, gracias.”'
      ] },
      ord:{
        'el precio':'priset',
        'la talla':'storleken på kläder. I Argentina el talle.',
        'demasiado':'för, för mycket: demasiado pequeño är för liten',
        'un poco caro':'lite dyr. Motsatsen är barato.',
        'de oferta':'på rea, till ett lägre pris än förut',
        'me lo llevo':'jag tar den. Lo byts mot la, los eller las efter saken.',
        'usted':'du, när man är artig. Verbet slutar utan -s: usted tiene.',
        'los guantes':'handskarna',
        'el cinturón':'bältet',
        'la falda':'kjolen'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{ lang:'es',
        uppgift:'Skriv ett samtal på spanska mellan en kund och en expedit på en marknad, 5–7 meningar. Kunden letar efter en sak som du väljer, men något är inte som kunden vill ha det, till exempel färgen eller storleken. Hur slutar det?',
        checklista:['Samtalet har 5–7 meningar.','Kunden säger vad den letar efter.','Någon frågar om priset med ”cuesta” eller ”cuestan”, eller säger priset.','Något är fel, till exempel färgen eller storleken.','Kunden bestämmer sig på slutet: ”Me lo llevo” (eller la, los, las) eller ”No, gracias”.'],
        exempel:'—Buenos días. Busco un gorro azul.',
        modell:{
          1:'—Hola. Busco un gorro azul.\n—Este cuesta seis euros.\n—Es demasiado pequeño.\n—Este es más grande.\n—Me lo llevo.',
          2:'—Buenos días. ¿En qué puedo ayudarle?\n—Busco una taza roja. ¿Cuánto cuesta esta?\n—Cuesta siete euros, pero solo la tengo en verde.\n—También me gusta el verde. Me la llevo.',
          3:'—Buenos días. ¿En qué puedo ayudarle?\n—Busco unos guantes negros, pero estos son demasiado grandes. ¿Los tiene en una talla más pequeña?\n—Sí, pero solo en gris, y cuestan once euros.\n—El gris es bonito, pero prefiero el negro. No, gracias, voy a mirar en otra tienda.' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
