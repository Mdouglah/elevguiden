/* ==========================================================
   ELEVGUIDEN – FRANSKA ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall === */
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak7-min-vardag';
const MED = (figur, ...rader) => ({ ...figur, figure: figur.figure + FRA(null, ...rader).figure });
/* Analog klocka: KLOCKA(timme 1–12, minuter 0, 15, 30 eller 45). Visarna räknas ut: 30 grader per timme, 6 grader per minut. */
const KLOCKA = (tim, min) => {
  const p = (grader, r) => [(150 + r * Math.sin(grader * Math.PI / 180)).toFixed(1), (100 - r * Math.cos(grader * Math.PI / 180)).toFixed(1)];
  const visare = (grader, r, w) => { const [x, y] = p(grader, r); return `<line x1="150" y1="100" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`; };
  let siffror = '';
  for (let i = 1; i <= 12; i++) { const [x, y] = p(i * 30, 74); siffror += `<text x="${x}" y="${(+y + 5).toFixed(1)}" text-anchor="middle">${i}</text>`; }
  const nasta = tim % 12 + 1, kort = { 0:`på ${tim}`, 15:`en bit efter ${tim}`, 30:`mitt emellan ${tim} och ${nasta}`, 45:`en bit före ${nasta}` }[min];
  return { instr:'Titta på klockan.', figure:`<svg viewBox="0 0 300 200" role="img" aria-label="En klocka. Den korta visaren pekar ${kort}. Den långa visaren pekar på ${min / 5 || 12}."><circle cx="150" cy="100" r="90" fill="none" stroke="currentColor" stroke-width="3"/>${siffror}${visare(tim * 30 + min / 2, 38, 6)}${visare(min * 6, 58, 3)}<circle cx="150" cy="100" r="5" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/></svg>` };
};

const A1 = [
  V('Klockan är 12.30 och du vill köpa bröd i Trois-Rivières i Kanada. Läs skylten på bageriet. Vad gäller?', 'Det är öppet nu',
    [['Det har stängt för dagen','Vilken tid står efter ”à”? Är klockan mer än så?'],['Det öppnar om en stund','Vilken tid står efter ”de”? Har den varit?']],
    ['Vad betyder bokstaven h efter siffrorna?','”De … à …” betyder ”från … till …”. Ligger 12.30 mellan de två tiderna?'],
    '”Ouvert de 7 h à 13 h” betyder ”Öppet från 7 till 13”. På franska skriver man h, som i ”heure”, mellan timmar och minuter: 12 h 30.', FRA('Boulangerie', 'Ouvert de 7 h à 13 h')),
  S('Vilket tal saknas i meningen under klockan? Skriv det med ett franskt ord.', 'dix', [],
    [['onze','Den korta visaren har inte kommit fram till 11 än. Vilken timme har den precis gått förbi?'],['trois','Den långa visaren pekar på 3. Vad visar den: timmar eller minuter?'],['deux','Det är 2. Var pekar den korta visaren?'],['10','Timmen stämmer. Hur skriver man talet med bokstäver?'],['neuf','Det är 9. Vilken timme har den korta visaren precis gått förbi?']],
    ['Vilken av visarna visar timmen?','”Et quart” är kvarten som den långa visaren visar. Den korta visaren har precis gått förbi timmen.'],
    'Klockan är 10.15: ”Il est dix heures et quart.” ”Et quart” betyder ”kvart över”.', 'Titta på den korta visaren. Vilken timme har den precis gått förbi, och vad heter talet på franska?', MED(KLOCKA(10, 15), 'Il est ___ heures et quart.')),
  V('Du hör någon i trappan. Vad har hänt?', 'Personen är försenad',
    [['Personen har kommit för tidigt','Låter det lugnt eller stressat? Vad ska personen hinna med?'],['Personen har ledig dag','Vad säger personen om bussen? Behöver man bussen då?']],
    ['Hur låter personen, och vad gör bussen?','”En retard” är motsatsen till ”à l’heure”, som betyder ”i tid”.'],
    '”Je suis en retard” betyder ”Jag är sen”. ”Mon bus part” betyder ”Min buss går”.', HOR('Oh non, il est huit heures ! Je suis en retard ! Mon bus part dans deux minutes.')),
  E('Du har planterat blommor och har jord på fingrarna. Vad säger du när du går till kranen?', 'Je me lave les mains.',
    [['Je me lave les dents.','Verbet stämmer. Men ”les dents” är tänderna. Vad är det som är smutsigt?'],['Je m’habille vite.','Då tar man på sig kläder. Vad gör man vid en kran?']],
    ['Vilket verb betyder ”tvätta sig”?','”Les mains” är händerna och ”les dents” är tänderna.'],
    '”Je me lave les mains” betyder ”Jag tvättar händerna”. ”Me” visar att man gör det på sig själv.'),
  V('Läs affischen. När börjar fyrverkeriet?', 'Klockan 24',
    [['Klockan 12','”Midi” är mitt på dagen. Vilket ord står på affischen?'],['Klockan 20','Står det något tal på affischen? Vad kommer efter ”à”?']],
    ['Vilket ord på affischen är en tid?','Ordet börjar på ”mi-”, mitt i. ”Nuit” betyder ”natt”.'],
    '”Minuit” är midnatt, klockan 24 eller 0. ”Midi” är klockan 12 på dagen. ”Un feu d’artifice” är ett fyrverkeri.', FRA(null, 'Grand feu d’artifice', 'Samedi à minuit, sur la plage')),
  V('Vilken dag sover Maxence längst?', 'På lördagen',
    [['På tisdagen','Vilken tid vaknar Maxence då? Jämför med den andra dagen.'],['Det är lika länge','Vilka två tider står det efter ”jusqu’à”?']],
    ['Vilka två dagar skriver Maxence om?','”Jusqu’à” betyder ”till” eller ”ända till”. Vilken av tiderna är senast?'],
    '”Le samedi, je dors jusqu’à neuf heures” betyder ”På lördagar sover jag till klockan nio”. På tisdagar är det till sju.', FRA('Maxence', 'Le mardi, je dors jusqu’à sept heures.', 'Le samedi, je dors jusqu’à neuf heures !')),
  S('Vilket verb saknas? Tillsammans med ”me” betyder det ”går upp”. Det börjar på l.', 'lève', ['me lève', 'je me lève'],
    [['lave','Du är nära! Det betyder ”tvättar”. Vilken vokal ska bytas ut?'],['lever','Det betyder ”att gå upp”. Hur slutar verbet med ”je”?'],['lèves','Den formen hör ihop med ”tu”. Vem är det som berättar?'],['lev','Du är nära! Vilken vokal saknas på slutet?'],['couche','Så säger man på kvällen. Vad gör man på morgonen?'],['réveille','Det betyder ”vaknar”. Vilket verb på l betyder ”går upp”?']],
    ['Vad gör man när väckarklockan har ringt?','Verbet har samma ändelse som i ”j’habite”. Det skiljer bara en vokal från verbet för ”tvättar”.'],
    '”Je me lève à six heures” betyder ”Jag går upp klockan sex”. ”Me” behövs: man lyfter upp sig själv.', 'Verbet börjar på l och har fyra bokstäver. Vilken ändelse har det med ”je”?', FRA(null, 'Mon réveil sonne et je me ___ à six heures.')),
  V('Personen kommer hem från skolan. Vad är ”un goûter”?', 'Något man äter',
    [['En läxa man skriver','Vilka saker räknar personen upp? Kan man skriva med dem?'],['Ett spel man spelar','Vilka saker räknar personen upp? Kan man spela med dem?']],
    ['Vad kommer personen att ta fram till ”le goûter”?','Du hör ”une pomme” och ”du pain”. Var i hemmet finns de?'],
    '”Le goûter” är ett mellanmål på eftermiddagen. Här är det bröd och ett äpple. ”Du pain” är bröd och har inget med det engelska ”pain” att göra.', HOR('Je rentre à la maison à quatre heures. J’ai faim ! Pour le goûter, je prends du pain et une pomme.')),
  L('Alla tiderna är på förmiddagen eller mitt på dagen. Ordna dem från den tidigaste till den senaste.', ['Il est midi.', 'Il est neuf heures moins le quart.', 'Il est neuf heures et demie.', 'Il est huit heures et quart.'], 'DBCA',
    ['Vilka av tiderna ligger före klockan nio?','”Moins le quart” är en kvart före timmen. ”Et demie” är en halvtimme efter timmen.'],
    '8.15 (D), 8.45 (B), 9.30 (C) och 12.00 (A). ”Neuf heures et demie” är halv tio: en halvtimme efter nio.', 'Skriv varje tid med siffror först. Är ”moins le quart” före eller efter timmen? Och ”et demie”?')
];

const A2 = [
  V('Du hör tiden i radion på kvällen. Vad är klockan om du säger den på svenska?', 'Halv nio',
    [['Halv åtta','Vilken timme säger rösten? Räknar man halvtimmen före eller efter den på franska?'],['Halv elva','Du kan ha hört ”vingt-deux”. Vilket tal kommer före ”heures”?']],
    ['Vilka två tal säger rösten?','I radio säger man ofta alla 24 timmarna. Vad är 20.30 på en klocka med visare?'],
    '”Vingt heures trente” är 20.30, alltså halv nio på kvällen. Till en kompis räknar man oftast bara till tolv.', HOR('Bonsoir à tous, à Dakar et ailleurs ! Il est vingt heures trente. Voici les informations.')),
  V('Klockan på bilden hänger i ett väntrum. Den rätta tiden är ”dix heures et quart”. Vad är fel med klockan på väggen?', 'Den går 15 minuter före',
    [['Den går 15 minuter efter','Skillnaden stämmer. Men visar väggklockan en senare eller en tidigare tid än den rätta?'],['Den går 30 minuter före','Vad betyder ”et quart”? Hur långt är det därifrån till tiden på bilden?']],
    ['Vad visar klockan på bilden, och vad är den rätta tiden med siffror?','”Et quart” är en kvart över. Jämför de två tiderna: vilken är senast?'],
    'Väggklockan visar 10.30 och den rätta tiden är 10.15. Klockan går alltså 15 minuter före.', KLOCKA(10, 30)),
  S('På svenska säger man ”halv tolv”. Vilket ord saknas när man säger samma tid på franska?', 'demie', [],
    [['quart','Det är en fjärdedel, 15 minuter. Hur många minuter över elva är halv tolv?'],['trente','Så kan man säga utan ”et”: ”onze heures trente”. Vilket ord kommer efter ”et”?'],['deux','Det är 2. Vilket ord betyder ”halv”?'],['midi','Det är klockan 12. Vilket ord betyder ”halv”?'],['demi','Du är nära! ”Heure” är ett une-ord. Vilken vokal får ordet på slutet då?']],
    ['Hur många minuter har gått sedan klockan elva?','På franska lägger man till en halv timme till timmen som har varit. Ordet liknar engelskans eller svenskans ”semi-”.'],
    'Halv tolv är 11.30: ”Il est onze heures et demie.” På svenska räknar man mot nästa timme, på franska från timmen som har varit.', 'Du behöver ordet för ”halv”. Det har fem bokstäver och börjar på d.', FRA(null, 'Il est onze heures et ___.')),
  E('Du vill säga att du inte går upp tidigt. Vilken mening är rätt?', 'Je ne me lève pas tôt.',
    [['Je me ne lève pas tôt.','Alla ord är med. Men vad kommer direkt efter ”je” när man nekar?'],['Je ne me pas lève tôt.','Början stämmer. Men på vilken sida om verbet står ”pas”?']],
    ['Vilka ord hör ihop med verbet ”lève”?','”Me” och verbet håller ihop. ”Ne” står före de två och ”pas” efter.'],
    '”Ne … pas” står runt både ”me” och verbet: ”Je ne me lève pas tôt.” ”Tôt” betyder ”tidigt” och ”tard” betyder ”sent”.'),
  S('Vilket verb saknas? På franska säger man ordagrant att man ”tar” frukosten. Verbet börjar på p.', 'prends', ['je prends'],
    [['prend','Du är nära! Så skriver man med ”il” och ”elle”. Vilken bokstav har verbet på slutet med ”je”?'],['prendre','Det betyder ”att ta”. Vilken form har verbet med ”je”?'],['prens','Du är nära! Vilken tyst bokstav saknas mitt i ordet?'],['prenez','Den formen hör ihop med ”vous”. Vem är det som berättar?'],['mange','Det betyder ”äter”. Vilket verb på p betyder ”tar”?']],
    ['Vem är det som berättar?','Verbet heter ”prendre”. Med ”je” och ”tu” slutar det på -ds.'],
    '”Je prends le petit-déjeuner” betyder ”Jag äter frukost”. Samma verb används om dryck och buss: ta te, ta bussen.', 'Verbet heter ”prendre”. Vilka två bokstäver slutar det på med ”je”?', FRA(null, 'Je ___ le petit-déjeuner avec mes deux papas.')),
  V('Det är lov, och du vill ringa Merveille på förmiddagen utan att störa. Vilken tid passar bäst?', '10.30',
    [['9.00','Vad gör Merveille och Merveilles moster då?'],['7.30','När går Merveille upp på lovet?']],
    ['Vilka tider på förmiddagen är Merveille upptagen eller sover?','”Faire le ménage” betyder ”städa”. ”Jusqu’à” visar när det är slut.'],
    'Merveille går upp klockan åtta och städar till klockan tio. Sedan kommer lunchen klockan tolv. Kinshasa är huvudstad i Kongo-Kinshasa.', FRA('Les vacances de Merveille', 'J’habite à Kinshasa avec ma tante et mes deux cousins. Pendant les vacances, je me lève à huit heures. Avec ma tante, je fais le ménage jusqu’à dix heures. À midi, on mange tous ensemble. L’après-midi, je vais à la chorale.')),
  V('Du planerar en utflykt som börjar klockan 14. Vilken dag kan personen följa med?', 'På fredagen',
    [['På måndagen','Fredagen är annorlunda. När slutar personen alla andra dagar?'],['På onsdagen','Är onsdagen en av ”les autres jours”? När slutar personen då?']],
    ['Vilken dag nämner personen med namn?','”Les autres jours” betyder ”de andra dagarna”. Vilken av tiderna är före klockan 14?'],
    'På fredagar slutar personen klockan tolv (”midi”). De andra dagarna är det klockan fyra, och då har utflykten redan börjat.', HOR('Le vendredi, je finis à midi. Mais les autres jours, je finis à quatre heures.')),
  V('En okänd person på gatan frågar: ”Excusez-moi, vous avez l’heure ?” Vad vill personen?', 'Veta vad klockan är',
    [['Prata med dig i en timme','”Une heure” kan vara en timme. Men här står det ”l’heure”. Vad kan man ha på armen?'],['Köpa din klocka','Säger personen något om att köpa? Vad kan man läsa av på en klocka?']],
    ['Vad kan en främling behöva snabb hjälp med?','Ordagrant betyder det ”Har ni timmen?”. Tänk på vad ”Il est quelle heure ?” betyder.'],
    '”Vous avez l’heure ?” är ett vanligt sätt att fråga vad klockan är. Man svarar till exempel ”Il est trois heures”.'),
  E('En del av texten behöver ändras. Vilken?', 'je me habille',
    [['je me réveille','”Me” står före en konsonant här. Behöver det ändras?'],['je me brosse','”Me” står före en konsonant här. Behöver det ändras?']],
    ['Vad händer med ”me” före en vokal?','H är tyst på franska. Vilket av verben låter som om det börjar på en vokal?'],
    'Det ska vara ”je m’habille”, jag klär på mig. ”Me” blir ”m’” före en vokal och före ett tyst h.', FRA(null, 'Le matin, je me réveille avec de la musique. Après, je me habille et je me brosse les dents.'))
];

const A3 = [
  V('Violette i Montréal sover till klockan åtta. En kusin i Paris vill inte väcka Violette. Vilken är den första hela timmen i Paris som kusinen kan ringa?', 'Klockan 14',
    [['Klockan 8','Så mycket är klockan hos Violette. Hur mycket är den i Paris då?'],['Klockan 12','Vad är klockan i Montréal när den är tolv i Paris? Är Violette vaken?'],['Klockan 2','Är klockan mer eller mindre i Paris än i Montréal?']],
    ['Hur många timmar skiljer det mellan städerna?','”Midi” är klockan 12. Räkna hur långt det är från sex till tolv. Lägg till det på Violettes tid.'],
    'Klockan är sex timmar mer i Paris. När den är 8 i Montréal är den 8 + 6 = 14 i Paris.', FRA(null, 'En janvier, quand il est midi à Paris, il est six heures du matin à Montréal.')),
  E('Rania ska ringa sin mormor ”dans un quart d’heure”. När ringer Rania?', 'à midi',
    [['à midi et quart','Där finns ordet ”quart”. Men vad är klockan nu, och vad blir den om en kvart?'],['à onze heures et demie','Då har tiden redan varit. ”Dans” betyder ”om”, framåt i tiden. Vad blir klockan då?']],
    ['Vad är klockan nu?','”Dans un quart d’heure” betyder ”om en kvart”. Flytta den långa visaren tre siffror framåt.'],
    'Klockan är 11.45. Om en kvart är den 12.00: ”à midi”.', KLOCKA(11, 45)),
  S('”Je me lève” betyder ”jag går upp”. ”On” betyder ofta ”vi” i talspråk, men verbet får samma form som med ”il” och ”elle”. Vilket litet ord saknas?', 'se', [],
    [['nous','Det hör ihop med ”nous”: ”nous nous levons”. Vilket litet ord hör ihop med ”il”, ”elle” och ”on”?'],['me','Det hör ihop med ”je”. Vilket ord står före verbet här?'],['te','Det hör ihop med ”tu”. Vilket ord står före verbet här?'],['vous','Det hör ihop med ”vous”. Vilket ord står före verbet här?']],
    ['Vilket ord före verbet bestämmer det lilla ordet: ”on” eller ”ma sœur”?','”Je” hör ihop med ”me” och ”tu” med ”te”. Vad säger man om en annan person, till exempel med ”il”?'],
    '”On se lève tard” betyder ”Vi går upp sent”. Det heter ”je me, tu te, il se, elle se, on se”.', 'Det lilla ordet har två bokstäver. Vilket hör ihop med ”il” och ”on”?', FRA(null, 'Le dimanche, ma sœur et moi, on ___ lève tard.')),
  V('Zoé från Québec bjuder Côme från Lyon på ”le dîner”. Côme kommer klockan 19 och maten är slut. Läs Zoés förklaring. Varför blev det fel?', 'Ordet betyder lunch för Zoé',
    [['Zoé menade en annan dag','Skriver Zoé något om dagar? Vilka mål på dagen nämns?'],['Côme har skrivit fel tid','Vad tror Côme att ”le dîner” är? Vad är det för Zoé?']],
    ['När på dagen äter man ”le dîner” hos Zoé?','”À midi” är klockan tolv. I Frankrike äter många ”le dîner” på kvällen.'],
    'I Québec säger många ”déjeuner, dîner, souper” om morgon, mitt på dagen och kväll. I Frankrike säger man oftast ”petit-déjeuner, déjeuner, dîner”. Båda är riktig franska.', FRA(null, 'Zoé : Chez nous, on déjeune le matin, on dîne à midi et on soupe le soir !')),
  S('På biljetten står det 16 h 45. Du skriver till en kompis på ett mer vardagligt sätt. Vilka tre ord saknas?', 'moins le quart', ['moins quart', 'moins un quart', 'moins quinze'],
    [['et quart','Då blir det 5.15. Är 16.45 före eller efter klockan fem?'],['et demie','Då blir det 5.30. Hur många minuter är det kvar till klockan fem?'],['moin le quart','Du är nära! Vilken tyst bokstav saknas i det första ordet?'],['quarante-cinq','Så säger man efter ”seize heures”. Men här står det ”cinq heures”. Hur säger man ”kvart i”?'],['moins la quart','Du är nära! ”Quart” är ett le-ord. Hur blir det då?']],
    ['Vilken timme är 16.45 nära, och är det före eller efter?','Du behöver ordet för ”minus” och sedan ”kvarten”.'],
    '16.45 är kvart i fem: ”cinq heures moins le quart”. Ordagrant är det ”fem timmar minus kvarten”.', 'Är det en kvart före eller efter klockan fem? ”Minus” börjar på m.', FRA(null, 'Rendez-vous à la gare à cinq heures ___ !')),
  V('När måste personen åka hemifrån?', '17.30',
    [['17.40','Då kommer personen fram precis när lektionen börjar. Vad vill personen hinna med före?'],['17.50','Då ska personen redan vara framme. Hur lång tid tar resan?']],
    ['Vilken tid börjar lektionen, och vilka två andra tal hör du?','Räkna baklänges från klockan sex: först tiden som personen vill vara där i förväg, sedan resan.'],
    'Lektionen börjar 18.00. Personen vill vara där tio minuter före, 17.50. Resan tar 20 minuter, så det blir 17.30.', HOR('Mon cours de danse commence à six heures du soir. À vélo, il me faut vingt minutes. Et je veux arriver dix minutes avant.')),
  V('Baptiste har skrivit om en söndag. Något kan inte stämma. Vad?', 'Tiden för tekoppen',
    [['Tiden på kvällen','Kan man inte lägga sig vid midnatt?'],['Platsen för måltiden klockan elva','Kan man inte äta ute på balkongen?']],
    ['Vad gör Baptiste först, enligt klockslagen?','Skriv tiderna med siffror och sätt dem i ordning. Vad måste man göra innan man går till köket?'],
    'Baptiste dricker te i köket 9.30 men går upp först klockan 10. En av de tiderna måste vara fel.', FRA('Mon dimanche', 'Le dimanche, je me lève à dix heures. À neuf heures et demie, je prends un thé dans la cuisine. À onze heures, je mange sur le balcon. Je me couche à minuit.')),
  L('Två kompisar bestämmer en tid. Ordna samtalet.', ['— À deux heures ? Non, je fais la sieste.', '— D’accord, à quatre heures. À plus tard !', '— Tu es libre cet après-midi, vers deux heures ?', '— Alors, vers quatre heures ?'], 'CADB',
    ['Vilken fråga kommer med det första förslaget?','”Alors” betyder ”då” och kommer med ett nytt förslag. Vad har hänt före det?'],
    'Någon föreslår klockan två (C), men då sover kompisen middag (A). Ett nytt förslag är klockan fyra (D), och det blir bra (B).', 'Vilka två tider föreslås, och vilken av dem får ett ja?'),
  V('Hur dags lägger sig personen på lördagar?', 'Det säger personen inte',
    [['Klockan tio','Vad betyder ”sauf le samedi”?'],['Före klockan tio','Säger personen om det blir tidigare eller senare på lördagar?']],
    ['Vad är annorlunda på lördagar?','”Toujours” betyder ”alltid” och ”sauf” betyder ”utom”. Får du veta någon annan tid?'],
    'Personen lägger sig alltid klockan tio, utom på lördagar. Vi vet att det är en annan tid då, men inte vilken.', HOR('Je me couche toujours à dix heures, sauf le samedi. Le samedi, je regarde un film avec mes cousins.'))
];

omrade({
  arskurs:7, amne:'franska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[3] },
    { del:DEL, spar:1, uppgift:A1[4] },
    { del:DEL, spar:2, uppgift:A2[1] },
    { del:DEL, spar:2, uppgift:A2[3] },
    { del:DEL, spar:3, uppgift:A3[4] },
    { del:DEL, spar:3, uppgift:A3[8] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: Ma journée',
  forklaring:[
    '”Il est quelle heure ?” betyder ”Vad är klockan?”. Man svarar ”Il est cinq heures”. Klockan ett heter ”une heure”, utan s. Klockan 12 heter [[midi]] på dagen och [[minuit]] på natten.',
    '[[Et quart|et quart]] är kvart över och [[moins le quart]] är kvart i. [[Et demie|et demie]] är en halvtimme över timmen som har varit: ”trois heures et demie” är 3.30, halv fyra på svenska.',
    'När något händer säger man ”à”: ”Je mange à midi.”',
    'Många verb om vardagen har ett litet ord före sig, för att man gör något med sig själv: [[je me lève]], ”tu te lèves”, ”il se lève”. ”Me” blir ”m’” före en vokal och ett tyst h: [[je m’habille]].'
  ],
  exempel:{ titel:'Exempel: Säg 1.30 på franska', steg:[
    'Klockan är 1.30. På svenska säger man ”halv två”.',
    'Vilken timme har varit? Ett: ”une heure”.',
    'Lägg till en halvtimme: ”une heure et demie”.',
    'Vad är klockan? ”Il est une heure et demie.” När händer det? ”Je chante à une heure et demie.”'
  ] },
  ord:{
    'et quart':'kvart över',
    'et demie':'halv, en halvtimme över timmen. Efter ”midi” och ”minuit” skriver man ”et demi”.',
    'moins le quart':'kvart i. I Québec säger många ”moins quart” i vardagligt tal.',
    'midi':'klockan 12 på dagen',
    'minuit':'midnatt, klockan 24',
    'je me lève':'jag går upp',
    'je m’habille':'jag klär på mig',
    'je me couche':'jag lägger mig',
    'le petit-déjeuner':'frukosten. I Belgien, Schweiz och Québec säger många ”le déjeuner”.',
    'jusqu’à':'till, ända till'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'fr',
    uppgift:'Tre påhittade personer delar en lägenhet med ett enda badrum. En av dem skriver en lapp om sina tider, så att det inte blir kö. Skriv lappen på franska i jag-form, 4–6 meningar.',
    checklista:['Har du skrivit 4–6 meningar?','Finns det minst två klockslag med ”à”?','Finns det minst två verb med ”me” eller ”m’”, till exempel ”je me lave”?','Berättar personen om både morgonen och kvällen?'],
    exempel:'Salut ! Le matin, je me lève à …',
    modell:{
      1:'Salut ! Le matin, je me lève à six heures. Je me lave à sept heures. Le soir, je mange à six heures. Je me couche à dix heures.',
      2:'Bonjour, vous deux ! Le matin, je me réveille à sept heures et quart. Je me douche à sept heures et demie et je m’habille dans ma chambre. Le soir, je me brosse les dents à dix heures. Et vous ?',
      3:'Chers amis, voici mes heures ! Du lundi au vendredi, je me lève à six heures moins le quart, parce que je travaille au marché. Je me douche vite et je sors de la salle de bains à six heures. Le soir, je prends un long bain vers neuf heures, sauf le mardi. Je me couche à dix heures et demie. Et toi, Aya, tu te lèves tard le dimanche ?'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception === */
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak7-lasa-en-meny';
/* Menyn i Dakar: varor, innehåll och pris i franc CFA. Orden är franska, så tabellen läses med fransk röst */
const DAKAR = { instr:'Läs menyn och svara på frågan.', figure: TABELL('Café Baobab, Dakar', ['Produits', 'Contient', 'Francs CFA'], [
  ['café', '–', '500'], ['jus de gingembre', '–', '1 000'], ['jus de mangue', '–', '1 200'], ['omelette', 'œufs', '1 500'],
  ['sandwich au thon', 'poisson, gluten', '2 000'], ['riz au poulet', 'viande', '2 500'], ['gâteau au coco', 'œufs, gluten', '1 000']]).figure.replace('class="lastext"', 'class="lastext" lang="fr"') };
const MED = (figur, ...rader) => ({ ...figur, figure: figur.figure + FRA(null, ...rader).figure });
const FORMULE = ['Formules du midi', 'Soupe + plat : 13 €', 'Plat + dessert : 14 €', 'Soupe + plat + dessert : 17 €'];

const A1 = [
  E('Du är törstig och vill ha något kallt. Vad på menyn väljer du?', 'jus de gingembre',
    [['riz au poulet','”Riz” är ris och ”poulet” är kyckling. Är det något man dricker?'],['gâteau au coco','Det finns kokos i. Men vad är ”un gâteau”: något man äter eller dricker?']],
    ['Vilka rader på menyn är drycker?','Leta efter ett ord som betyder ”saft” eller ”juice”. Det har tre bokstäver.'],
    '”Le jus” är juicen. ”Le gingembre” är ingefära, och ingefärsjuice är vanligt i flera länder i Västafrika. ”Un gâteau” är en kaka.', DAKAR),
  V('Du hjälper till på ett café. Vad ställer du på bordet?', 'Soppa och en kanna vatten',
    [['Soppa och en flaska saft','”Une carafe” är en kanna. Vad betyder ”eau”?'],['En smörgås och ett glas vatten','Vilket ord hör du efter ”je vais prendre une”?']],
    ['Vilka två saker beställer gästen?','”Je vais prendre” betyder ”jag tar”. Den ena saken är varm mat och den andra en dryck.'],
    '”Une soupe à l’oignon” är en löksoppa och ”une carafe d’eau” är en kanna vatten. I Frankrike kan man be om vanligt kranvatten till maten.', HOR('Bonjour ! Je vais prendre une soupe à l’oignon. Et une carafe d’eau, merci.')),
  V('Du letar efter ett bord klockan 18.50 och ser en lapp på ett av dem. Vad betyder den?', 'Någon har bokat bordet till 19',
    [['Bordet blir ledigt klockan 19','”Réservée” liknar ett svenskt ord. Är bordet då ledigt eller upptaget?'],['Caféet stänger klockan 19','Vilket ord står före ordet ”réservée”? Handlar lappen om hela caféet?']],
    ['Vad är det som är ”réservée”?','”Pour 19 h” säger när. Vem ska sitta där då?'],
    '”Table réservée pour 19 h” betyder ”Bordet är reserverat till klockan 19”. Då är det bäst att välja ett annat.', FRA(null, 'Table réservée pour 19 h')),
  S('Vilket ord saknas i den artiga frasen? Hela frasen betyder ”tack” när man ber om något.', 'plaît', ['s’il vous plaît', 'vous plaît'],
    [['plais','Du är nära! Vilken tyst bokstav slutar ordet på?'],['plai','Du är nära! Vilken tyst bokstav saknas på slutet?'],['plaire','Det är verbets hela form. Vilken form står i den fasta frasen?'],['merci','Det säger man när man har fått något. Här ber man om något. Vad kommer efter ”s’il vous”?'],['plat','Det betyder ”maträtt”. Du är nära: vilken bokstav saknas i mitten?']],
    ['Ber personen om något eller har personen fått något?','Ordet börjar på pl- och har fem bokstäver. Till en kompis säger man ”s’il te …” med samma ord sist.'],
    '”S’il vous plaît” betyder ordagrant ”om det behagar er”. Man säger det när man ber om något, och ”merci” när man har fått det.', 'Ordet har fem bokstäver och börjar på pl-. Vilken fras säger man när man ber om något?', FRA(null, 'Deux cafés, s’il vous ___ !')),
  V('Du köper en paj. Vad vill personen veta?', 'Om du äter här eller tar med den',
    [['Om du vill ha den varm eller kall','Säger personen något om temperatur? ”Sur place” betyder ”på platsen”.'],['Om du betalar med kort eller mynt','Säger personen något om pengar? ”Emporter” betyder ”ta med”.']],
    ['Vilka två saker får du välja mellan?','”Sur place” är ”på platsen”. Vad är motsatsen till att äta på platsen?'],
    '”Sur place ou à emporter ?” betyder ”Äta här eller ta med?”. Du kan svara ”Sur place” eller ”À emporter”.', HOR('Voilà, une tarte aux tomates. C’est sur place ou à emporter ?')),
  V('Priset på en kopp kaffe är skrivet med ord på en skylt. Hur mycket kostar kaffet?', '1,80 €',
    [['1,24 €','Du har lagt ihop 4 och 20. Vad gör man med de två talen i ”quatre-vingts”?'],['4,20 €','Vilket tal står före ”euro”?']],
    ['Vilket tal står före ”euro”, och vilket står efter?','”Quatre-vingts” är 4 · 20. Det är centen.'],
    '”Un euro quatre-vingts” är 1 euro och 80 cent. I Belgien och Schweiz kan man säga på samma sätt, men i delar av Schweiz hör man ”huitante”.', FRA(null, 'Le café : un euro quatre-vingts')),
  E('Nils tål inte ägg. Vad behöver Nils säga till personalen?', 'Je suis allergique aux œufs.',
    [['Je voudrais deux œufs, merci.','”Je voudrais” betyder ”jag skulle vilja ha”. Vill Nils ha ägg?'],['Les œufs sont dans la cuisine ?','Då frågar Nils var äggen är. Får personalen veta att Nils inte tål dem?']],
    ['Vad måste personalen få veta?','Ett av svaren har ett ord som liknar det svenska ”allergisk”.'],
    '”Je suis allergique aux œufs” betyder ”Jag är allergisk mot ägg”. ”Un œuf” är ett ägg och ”des œufs” är flera.'),
  S('Du vill se menyn. Vilket ord saknas? Det börjar på c och kan också betyda ”karta”.', 'carte', ['la carte'],
    [['menu','”Le menu” är ofta flera rätter till ett pris, och det är ett le-ord. Vilket la-ord på c betyder ”meny”?'],['card','Så säger man på engelska. Vilka bokstäver slutar det franska ordet på?'],['cart','Du är nära! Vilken vokal saknas på slutet?'],['karte','Du är nära! Vilken bokstav börjar det franska ordet på?'],['chaise','Det är en stol. Vad vill du läsa?']],
    ['Vad vill du läsa innan du beställer?','Ordet har fem bokstäver. Det används också om spelkort, vykort och kartor.'],
    '”La carte” är menyn. Samma ord betyder också ”karta” och ”kort”. Sammanhanget visar vad som menas.', 'Ordet har fem bokstäver och börjar på c. Vad läser man på ett café?', FRA(null, 'Bonjour ! Je peux voir la ___ ?')),
  L('Måltiden är nästan slut. Ordna samtalet.', ['— Oui, très bon, merci !', '— Non merci, juste l’addition.', '— Tout va bien ? Le plat est bon ?', '— Super. Vous voulez un café ?'], 'CADB',
    ['Vilken av frågorna handlar om maten på tallriken?','”L’addition” är notan. När ber man om den?'],
    'Först undrar personalen om maten var god (C), och gästen säger ja (A). Sedan kommer frågan om kaffe (D). Gästen vill bara ha notan (B).', 'Vilken fråga svarar man ”Oui, très bon” på? Vilken svarar man ”Non merci” på?')
];

const A2 = [
  V('En gäst vill ha varmrätt och efterrätt men ingen soppa. Vad kostar det?', '14 €',
    [['13 €','Vad ingår för det priset? Finns det någon efterrätt med?'],['17 €','Vad ingår för det priset? Vill gästen ha allt det?']],
    ['Vilka ord på skylten betyder varmrätt och efterrätt?','”Le plat” är rätten man äter som huvudmål. ”Le dessert” kommer sist.'],
    '”Plat + dessert” kostar 14 €. ”Une formule” är flera rätter till ett fast pris.', FRA(...FORMULE)),
  E('Du äter inte kött. Hur säger du det?', 'Je ne mange pas de viande.',
    [['Je ne mange pas la viande.','Då menar du ett visst kött. Vilket litet ord använder man efter ”pas” när man inte äter något alls av en sorts mat?'],['Je ne mange pas du viande.','”Du” står före le-ord i jakande meningar. Vad händer efter ”pas”?']],
    ['Vilket litet ord skiljer meningarna åt?','I ”Je mange de la viande” står ”de la”. Efter ”pas” blir det kortare. Vad är kvar?'],
    'Efter ”ne … pas” blir ”du”, ”de la” och ”des” bara ”de”: ”Je mange de la viande”, men ”Je ne mange pas de viande”.'),
  V('Vad kan gästen byta ut?', 'Pommes fritesen mot ris',
    [['Kycklingen mot fisk','Vad är det som står efter ”à la place”? Är det kyckling?'],['Riset mot sallad','Vad kommer rätten med från början? Lyssna på ”avec”.']],
    ['Vad består dagens rätt av?','”À la place des …” betyder ”i stället för …”. Vad kommer efter de orden?'],
    'Dagens rätt är kyckling med pommes frites. ”Du riz à la place des frites” betyder ”ris i stället för pommes frites”.', HOR('Le plat du jour, c’est du poulet avec des frites. Si vous voulez, vous pouvez prendre du riz à la place des frites.')),
  V('Notan under menyn har ett fel. Vilket?', 'Smörgåsarna är för billiga',
    [['Kaffet har fått ett för högt pris','Vad kostar en kopp på menyn? Hur mycket blir två?'],['Kakan har fel pris','Vad kostar en kaka på menyn? Jämför med notan.']],
    ['Hur många har gästerna tagit av varje sak?','Räkna varje rad: antalet gånger priset på menyn. Vilken rad stämmer inte?'],
    'Två smörgåsar kostar 2 · 2 000 = 4 000 francs, men på notan står det 2 000. Kaffet (2 · 500) och kakan stämmer.', MED(DAKAR, 'L’addition', '2 cafés : 1 000', '2 sandwichs au thon : 2 000', '1 gâteau au coco : 1 000')),
  S('Gästen är törstig men vill inte ha någon juice. Vilket ord saknas? Det betyder ”vatten”.', 'eau', ['eau plate', 'eau gazeuse', 'eau minérale'],
    [['water','Så säger man på engelska. Det franska ordet har tre vokaler. Vilka?'],['l’eau','Vatten är rätt ord. Men behövs artikeln efter ”d’”?'],['aqua','Så hette det på latin. Vilket är det franska ordet med tre vokaler?'],['au','Du är nära! Vilken vokal saknas först?'],['eaux','Du är nära! Det är flera vatten. Hur skrivs ordet när det är ett?']],
    ['Vad står det före luckan, och vad säger det om nästa ord?','Ordet har bara vokaler, tre stycken, och uttalas som ett o.'],
    '”Un verre d’eau” är ett glas vatten. ”De” blir ”d’” före en vokal.', 'Ordet har tre bokstäver, alla vokaler. Det låter som ett o. Vilket är det?', FRA(null, 'Pas de jus pour moi. Un verre d’___, s’il vous plaît.')),
  V('Vilken frukt eller vilka bär finns i pajen?', 'Vindruvor',
    [['Russin','Russin är torkade: ”raisins secs”. Vilket ord hör du efter ”raisins” här?'],['Citron','Citron finns i en av efterrätterna. Är det i pajen?']],
    ['Vilken efterrätt är en paj?','”Une tarte” är en paj. Ordet efter ”aux” liknar ett engelskt ord. Lyssna också på ordet ”frais”, som betyder ”färska”.'],
    '”Des raisins frais” är färska vindruvor. Russin heter ”raisins secs”, ordagrant ”torra druvor”. I ”pain aux raisins” menar man ändå russin. ”La mousse au citron” är en citronmousse.', HOR('En dessert, nous avons une tarte aux raisins frais et une mousse au citron. La tarte est encore chaude !')),
  V('Längst ner på menyn på en restaurang i Strasbourg står det ”Service compris”. Vad betyder det?', 'Serveringen ingår i priset',
    [['Personalen förstår flera språk','”Comprendre” kan betyda ”förstå”. Men var står texten, och vad handlar en meny om?'],['Gästerna hämtar maten själva','Vem sköter ”le service” på en restaurang?']],
    ['Varför står texten på en meny, bredvid priserna?','”Compris” kommer av ett verb som betyder både ”förstå” och ”innehålla”. Vilken betydelse passar här?'],
    '”Service compris” betyder att betalningen för serveringen redan finns i priset. Man måste alltså inte lägga till dricks.'),
  S('Du vill veta vad allt kostar tillsammans. Vilket frågeord saknas?', 'combien', ['combien en tout'],
    [['comment','Det betyder ”hur” eller ”vad”. Vilket frågeord handlar om hur mycket?'],['combient','Du är nära! Vilken bokstav är för mycket på slutet?'],['quoi','Det betyder ”vad”. Vilket frågeord handlar om hur mycket?'],['quand','Det betyder ”när”. Vilket frågeord handlar om hur mycket?'],['combian','Du är nära! Vilken vokal ska bytas ut i slutet?']],
    ['Vad är det för sorts svar du får: ett tal, en tid eller en plats?','Ordet betyder ”hur mycket” och slutar på -bien.'],
    '”Ça fait combien ?” betyder ”Hur mycket blir det?”. Svaret börjar ofta med ”Ça fait …” och ett pris.', 'Frågeordet betyder ”hur mycket”. Det slutar på samma sätt som ordet för ”bra”.', FRA(null, '— Ça fait ___ ?', '— Dix-huit euros.')),
  V('Salma har skrivit om ett café i Casablanca i Marocko. Du vill dit men inte stå i kö. När går du?', 'På en tisdag på förmiddagen',
    [['På en lördag på eftermiddagen','Vad skriver Salma om ”le week-end”?'],['På en söndag på förmiddagen','Söndagen hör till ”le week-end”. Vad skriver Salma om de dagarna?']],
    ['Vilka två tider i veckan jämför Salma?','”Beaucoup de monde” betyder ”mycket folk”. ”Calme” är motsatsen.'],
    'På helgen är det mycket folk och man får vänta länge. ”Le mardi matin, c’est très calme” betyder ”På tisdag förmiddag är det väldigt lugnt”.', FRA('Un bon café', 'J’aime beaucoup ce café. Le thé est parfumé et les gâteaux aux amandes sont délicieux. Mais attention : le week-end, il y a beaucoup de monde et on attend longtemps. Le mardi matin, c’est très calme.', 'Salma'))
];

const A3 = [
  E('En gäst säger ”Donnez-moi la carte !” till personalen. Det låter som en order. Vilken mening är artigare och passar till en okänd vuxen?', 'Je pourrais avoir la carte, s’il vous plaît ?',
    [['Tu me donnes la carte, s’il te plaît ?','Den är vänlig. Men vilket ord för ”du” står där?'],['Je veux voir la carte tout de suite, monsieur !','”Monsieur” är artigt. Men vad betyder ”je veux” och ”tout de suite”?']],
    ['Två saker ska stämma: tonen och ordet för ”du”. Vilken mening klarar båda?','En fråga låter mjukare än en order. Leta efter ”vous”.'],
    '”Je pourrais avoir … ?” betyder ”Skulle jag kunna få …?”. ”Je voudrais” är också artigt. ”Je veux” låter som ett krav.'),
  V('En person beställer pannkakor till tre. Hur ska makens pannkaka vara?', 'Utan ost',
    [['Med dubbel ost','Vem ska ha den? Lyssna på ”pour moi”.'],['Med ost och svamp','Nämner personen svamp? Vems beställning liknar makens?']],
    ['Vem ska ha vad, i den ordning du hör det?','”La même chose que …” betyder ”samma sak som …”. Vems pannkaka är det?'],
    'Maken ska ha samma sak som dottern, och den pannkakan är utan ost. ”Sans” betyder ”utan”.', HOR('Une crêpe sans fromage pour ma fille. Pour moi, une crêpe avec double fromage. Et pour mon mari, la même chose que ma fille.')),
  () => numQ({ instr:'Läs menyn. Skriv svaret som ett tal.', prompt:'Du har en sedel på 5 000 francs CFA och vill bjuda så många som möjligt på mangojuice. Hur många glas räcker pengarna till?', answer:4,
    wrongs:[[5,'Fem glas mangojuice kostar 5 · 1 200. Räcker pengarna då, eller har du tagit priset på en annan juice?'],[3,'Tre glas kostar 3 600. Räcker det som är kvar till ett glas till?'],[10,'Så många koppar kaffe räcker pengarna till. Vilken rad gäller mangojuice?']],
    hints:['Vad kostar ett glas mangojuice?','Lägg ihop priset ett glas i taget. När går du över 5 000?'],
    solution:'Ett glas kostar 1 200 francs CFA. Fyra glas kostar 4 800 och fem kostar 6 000. Pengarna räcker till fyra. Franc CFA används i Senegal och flera andra länder i Afrika.', figure:DAKAR.figure }),
  S('Regeln är: ”le riz – je mange du riz” och ”la soupe – je mange de la soupe”. Sylt heter ”la confiture”. Vilka två ord saknas?', 'de la', [],
    [['du','Det står före le-ord. Vilken artikel har ”confiture”?'],['la','Du har artikeln. Vilket ord behövs före den när man menar ”lite sylt”?'],['une','”Une” är en hel sak. Är sylt något man räknar?'],['de','Det räcker efter ”pas”. Men är meningen nekande?'],['des','Det står före flera saker. Är ”la confiture” flera?']],
    ['Är ”confiture” ett le-ord eller ett la-ord?','Jämför med soppan i regeln. Vad står framför den?'],
    'När man menar ”lite av” något säger man ”du” före le-ord och ”de la” före la-ord: ”de la confiture”. På svenska säger man bara ”sylt”.', 'Titta på artikeln i ”la confiture”. Vilken av de två meningarna i regeln liknar den?', FRA(null, 'Sur ma crêpe, je mets ___ confiture.')),
  N('Hur många euro sparar en gäst på att ta hela ”la formule” i stället för att köpa de tre sakerna var för sig?', 5,
    [[16,'Så mycket kostar ”la formule”. Vad kostar de tre sakerna var för sig, och vad blir skillnaden?'],[21,'Så mycket kostar sakerna var för sig. Vad kostar ”la formule”, och vad blir skillnaden?'],[1,'Har du räknat med alla tre sakerna: soppa, varmrätt och efterrätt?'],[2,'Räkna ihop de tre priserna en gång till. Vad blir det?']],
    ['Vad kostar soppan, varmrätten och efterrätten tillsammans?','Dra bort priset för ”la formule” från summan.'],
    '5 + 10 + 6 = 21 €. ”La formule complète” kostar 16 €. 21 − 16 = 5 €.', FRA('Le midi', 'Soupe : 5 €', 'Plat : 10 €', 'Dessert : 6 €', 'Formule complète : 16 €')),
  L('Något är inte som det ska med maten. Ordna samtalet.', ['— Merci, c’est gentil.', '— Voilà une autre soupe. Attention, elle est très chaude !', '— Excusez-moi, ma soupe est froide.', '— Oh, pardon ! Je vous apporte une autre soupe tout de suite.'], 'CDBA',
    ['Vem säger att något är fel?','”Froide” är kall och ”chaude” är varm. Vad händer med soppan?'],
    'Gästen säger att soppan är kall (C). Personalen ber om ursäkt och lovar en ny (D). Den nya kommer och är väldigt varm (B). Gästen tackar (A).', 'När säger man ”pardon”, och när säger man ”voilà”? Vad har hänt mellan de två?'),
  V('Personen bokar bord i telefon. Vad är ett önskemål men inget måste?', 'Att sitta vid ett fönster',
    [['Att det är plats för sex','Säger personen ”si possible” om antalet?'],['Att det är klockan åtta','Säger personen ”si possible” om tiden?']],
    ['Vilka tre saker ber personen om?','”Si possible” betyder ”om det går”. Vilken av sakerna hör ihop med de orden?'],
    '”Près d’une fenêtre, si possible” betyder ”nära ett fönster, om det går”. Antalet och tiden är däremot bestämda.', HOR('Bonjour, je voudrais une table pour six personnes, ce soir à huit heures. Près d’une fenêtre, si possible. Merci !')),
  V('Personalen frågar: ”Vous prenez le menu ou vous mangez à la carte ?” Vad är skillnaden?', '”Le menu” är flera rätter till ett pris',
    [['”Le menu” är listan man läser','Så är det på svenska. Men vad heter listan på franska?'],['”À la carte” betyder att man betalar med kort','”Carte” kan betyda ”kort”. Men handlar frågan om att äta eller om att betala?']],
    ['Vad får man välja mellan i frågan?','Uttrycket ”à la carte” finns också på svenska. Då väljer man varje rätt själv.'],
    '”Le menu” är oftast ett paket med flera rätter till ett fast pris. ”À la carte” betyder att man väljer varje rätt från listan. Listan heter ”la carte”.'),
  E('Fatou är allergisk mot jordnötter, ”les arachides”, och vill äta kycklingrätten. Kolumnen ”Contient” visar bara ägg, fisk, kött och gluten. Vad bör Fatou säga?', 'Est-ce qu’il y a des arachides dans le riz au poulet ?',
    [['Un riz au poulet, s’il vous plaît. Merci !','Kan Fatou vara säker på vad som finns i rätten? Vad visar menyn inte?'],['Je n’aime pas beaucoup les arachides.','Tycker Fatou inte om dem, eller tål Fatou dem inte? Vad behöver Fatou få veta?']],
    ['Står det på menyn om det finns nötter i maten?','Menyn säger ingenting om jordnötter. Vem kan veta mer?'],
    '”Est-ce qu’il y a … ?” betyder ”Finns det …?”. Menyn tar bara upp några ämnen, så det är säkrast att fråga personalen. I Frankrike säger många ”cacahuètes” om jordnötter.', DAKAR)
];

omrade({
  arskurs:7, amne:'franska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:1, uppgift:A1[5] },
    { del:DEL, spar:2, uppgift:A2[1] },
    { del:DEL, spar:2, uppgift:A2[6] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[7] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: Au café',
  forklaring:[
    'På ett café läser man [[la carte]], menyn. Man beställer artigt med ”[[Je voudrais|je voudrais]] …” eller ”Je vais prendre …”, och lägger till [[s’il vous plaît]]. Le-ord får ”un” och la-ord ”une”: ”un sirop, une limonade”.',
    'I ett pris säger man ”euro” där kommat står: 3,60 € är ”trois euros soixante”. När du vill betala ber du om [[l’addition]].',
    'Tål du inte något säger du ”Je suis [[allergique]] à …”. Med flera saker blir det ”aux”: ”allergique aux noix”. Undrar du om något finns i maten frågar du ”[[Est-ce qu’il y a|est-ce qu’il y a]] … ?”.',
    'Pengarna är olika. I Frankrike och Belgien betalar man med euro, i Schweiz med schweiziska franc och i Senegal med franc CFA.'
  ],
  exempel:{ titel:'Exempel: Räkna ihop en nota', steg:[
    'Du hör: ”Une limonade, trois euros soixante. Une gaufre, quatre euros vingt.”',
    'Skriv priserna med siffror: 3,60 och 4,20.',
    'Lägg ihop: 3,60 + 4,20 = 7,80.',
    'På franska: ”Ça fait sept euros quatre-vingts.”'
  ] },
  ord:{
    'la carte':'menyn. Kan också betyda ”karta” eller ”kort”.',
    'je voudrais':'jag skulle vilja ha, ett artigt sätt att beställa',
    's’il vous plaît':'tack, när man ber om något. Till en kompis: ”s’il te plaît”.',
    'l’addition':'notan, räkningen. Ordet är femininum.',
    'allergique':'allergisk',
    'est-ce qu’il y a':'finns det',
    'le plat':'maträtten',
    'la formule':'flera rätter till ett fast pris',
    'l’œuf':'ägget. Ordet är maskulinum.',
    'la viande':'köttet'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'fr',
    uppgift:'En påhittad person vill hämta lunch på ett café på väg till tåget. Skriv personens meddelande till caféet på franska, 4–6 meningar. Caféet ska få veta vad personen vill ha och när maten hämtas.',
    checklista:['Har du skrivit 4–6 meningar?','Beställer personen artigt, till exempel med ”je voudrais”?','Står det vilken tid personen kommer?','Finns det en fråga, till exempel om priset eller om vad maten innehåller?'],
    exempel:'Bonjour ! Je voudrais une salade et …',
    modell:{
      1:'Bonjour ! Je voudrais une salade. Je voudrais aussi un café. J’arrive à midi. Ça fait combien ? Merci !',
      2:'Bonjour ! Je voudrais un sandwich au fromage et une bouteille d’eau, s’il vous plaît. C’est à emporter. J’arrive à onze heures et demie. Est-ce qu’il y a du sésame dans le pain ? Je suis allergique au sésame.',
      3:'Bonjour, madame ! Mon train part à une heure et je voudrais prendre deux repas à emporter. Pour moi, une quiche sans jambon, parce que je ne mange pas de viande. Pour mon collègue, le plat du jour, s’il vous plaît. J’arrive à midi et quart. Est-ce que je peux payer par carte ?'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak7-fraga-om-vagen';
/* Kartor med uträknade mått.
   ROND: en rondell med mitten i (150, 140). Du kommer nerifrån. Utfarterna räknas i körriktningen, motsols: 1 = åt höger, 2 = uppåt, 3 = åt vänster.
   COLLEGE: en korridor på en skola. Du går åt höger på kartan, så rummen högst upp ligger till vänster och rummen längst ner till höger.
   Vägarna är prövade i arbete/test-sprak/franska7/vagar.mjs. */
const HUS = l => l.map(([n, x, y, b, h]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + b / 2}" y="${y + h / 2 + 5}" text-anchor="middle" lang="fr" style="font-size:13px">${n}</text>`).join('');
/* GATOR: gator med tydlig kant. Alla kanter ritas först, så att korsningarna blir öppna. */
const GATOR = (...d) => { const v = (s, b) => d.map(p => `<path d="${p}" fill="none" ${s} stroke-width="${b}" stroke-linecap="round"/>`).join(''); return v('stroke="currentColor"', 19) + v('style="stroke:var(--t-bg,var(--n-tint))"', 16) + v('stroke="currentColor" stroke-opacity="0.22"', 16); };
const STJARNA = (x, y) => `<polygon points="${[...Array(10)].map((_, i) => { const r = i % 2 ? 4.5 : 10, v = i * Math.PI / 5; return `${(x + r * Math.sin(v)).toFixed(1)},${(y - r * Math.cos(v)).toFixed(1)}`; }).join(' ')}" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/>`;
const HUS_ROND = [['école', 44, 20, 84, 36], ['cinéma', 172, 20, 84, 36], ['parc', 10, 82, 76, 36], ['poste', 214, 82, 76, 36],
  ['musée', 10, 162, 76, 36], ['gare', 214, 162, 76, 36], ['banque', 44, 226, 84, 36], ['café', 172, 226, 84, 36]];
const ROND = { instr:'Titta på kartan. Du cyklar från stjärnan åt pilens håll.', figure:`<svg viewBox="0 0 300 300" role="img" aria-label="En karta med en rondell i mitten. Du kommer nerifrån, från stjärnan. Vid vägen ligger banque på vänster sida och café på höger sida. Från rondellen går tre andra vägar. Vid vägen åt höger på kartan ligger poste ovanför vägen och gare nedanför. Vid vägen uppåt ligger école till vänster på kartan och cinéma till höger. Vid vägen åt vänster på kartan ligger parc ovanför vägen och musée nedanför.">${GATOR('M150 270V174', 'M184 140H288', 'M150 106V14', 'M116 140H12', 'M184 140a34 34 0 1 1 -68 0a34 34 0 1 1 68 0')}<circle cx="150" cy="140" r="16" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/>${HUS(HUS_ROND)}<path d="M150 264V222M144 230L150 222L156 230" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(150, 278)}</svg>` };
const HUS_COL = [['accueil', 34, 18, 70, 56], ['cantine', 106, 18, 70, 56], ['musique', 178, 18, 70, 56], ['toilettes', 34, 110, 70, 56], ['infirmerie', 106, 110, 70, 56], ['gymnase', 178, 110, 70, 56], ['cour', 254, 60, 38, 64]];
const DORRAR = [69, 141, 213].map(x => `<path d="M${x - 8} 74H${x + 8}M${x - 8} 110H${x + 8}" stroke="currentColor" stroke-width="5"/>`).join('');
const COLLEGE = { instr:'Titta på kartan över skolan. Du börjar vid stjärnan och går åt pilens håll.', figure:`<svg viewBox="0 0 300 184" role="img" aria-label="En karta över en korridor på en skola. Du börjar vid stjärnan längst till vänster på kartan och går åt höger på kartan. Ovanför korridoren ligger först accueil, sedan cantine och sist musique. Nedanför korridoren ligger först toilettes, sedan infirmerie och sist gymnase. Varje rum har en dörr mot korridoren. I slutet av korridoren ligger cour.">${HUS(HUS_COL)}${DORRAR}<path d="M34 92H60M52 86L60 92L52 98" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(18, 92)}</svg>` };
const MED = (figur, ...rader) => ({ ...figur, figure: figur.figure + FRA(null, ...rader).figure });

const A1 = [
  V('Du är i ett stort varuhus och vill gå ut. Läs skylten. Åt vilket håll går du?', 'Åt vänster',
    [['Åt höger','Vilket ord har pilen åt höger? Vill du gå in eller ut?'],['Rakt fram','Vart pekar pilarna på skylten?']],
    ['Vilket av orden betyder ”utgång”?','”Entrée” liknar ett svenskt ord för platsen där man kommer in. Då är det andra ordet utgången.'],
    '”La sortie” är utgången och ”l’entrée” är ingången. Pilen vid ”sortie” pekar åt vänster.', FRA(null, '← Sortie', 'Entrée →')),
  E('En elev vid stjärnan har ont i knät och behöver ”l’infirmerie”, rummet där man får hjälp. Vad säger du?', 'C’est la deuxième porte à droite.',
    [['C’est la première porte à droite.','Sidan stämmer. Men vilket rum har den första dörren där?'],['C’est la deuxième porte à gauche.','Dörrens nummer stämmer. Men på vilken sida är rummet när man går åt pilens håll?']],
    ['På vilken sida är rummet, och hur många dörrar är det dit?','Tänk att du går åt pilens håll. Rummen längst ner på kartan är då på din högra sida.'],
    'Infirmerie är den andra dörren på höger sida: ”la deuxième porte à droite”. ”La porte” är dörren.', COLLEGE),
  V('Någon beskriver vägen med de här orden. I vilken ordning gör du?', 'Svänger höger, går sedan rakt fram',
    [['Går rakt fram, svänger sedan höger','Vilken del av beskrivningen kommer först?'],['Svänger höger två gånger','”Droite” och ”droit” skiljer sig med en bokstav. Betyder de samma sak?']],
    ['Vilka två riktningar står det?','”À droite” är höger. ”Tout droit” utan e är något annat. ”Puis” betyder ”sedan”.'],
    '”À droite” betyder ”till höger” och ”tout droit” betyder ”rakt fram”. Bokstaven e på slutet gör skillnaden.', FRA(null, 'À droite, puis tout droit.')),
  S('Du ska till andra sidan floden. Vilket ord saknas? Det betyder ”bron” och börjar på p.', 'pont', ['le pont'],
    [['bron','Så säger man på svenska. Det franska ordet börjar på p. Vilket är det?'],['port','Du är nära! Det är en hamn. Vilken bokstav ska bytas ut?'],['point','Du är nära! Det är en punkt. Vilken bokstav är för mycket?'],['pon','Du är nära! Vilken tyst bokstav saknas på slutet?'],['parc','Det är en park. Hur kommer man över en flod?'],['porte','Det är en dörr. Hur kommer man över en flod?']],
    ['Vad går man på för att komma över en flod?','Ordet har fyra bokstäver och slutar på ett tyst t.'],
    '”Traversez le pont” betyder ”Gå över bron”. ”Traverser” är att gå över något.', 'Ordet har fyra bokstäver och börjar på p. Vad bygger man över en flod?', FRA(null, 'Pour aller sur l’autre rive, traversez le ___.')),
  E('Den första utfarten i rondellen är vägen åt höger på kartan. Vilken plats beskriver personen?', 'la gare',
    [['la poste','Utfarten stämmer. Men på vilken sida har du posten när du cyklar bort från rondellen?'],['le musée','Vilken utfart leder dit: den första eller den tredje?']],
    ['Vilken väg är den första utfarten?','Sväng ut på vägen. Kartans nederkant är nu på din högra sida.'],
    'Du tar första utfarten, åt höger på kartan. Då ligger stationen till höger om dig och posten till vänster. ”Le rond-point” är rondellen.', { ...ROND, ...HOR('Au rond-point, prenez la première sortie. C’est à droite.') }),
  V('Du frågar någon om vägen och får det här svaret. Vad gör du sedan?', 'Frågar en annan person',
    [['Går dit personen pekar','Säger personen åt vilket håll du ska gå?'],['Väntar på att personen följer med','Lovar personen att följa med dig?']],
    ['Kan personen hjälpa dig?','”Je ne suis pas d’ici” har en nekning. ”Ici” betyder ”här”. Vad är det personen inte är?'],
    '”Je ne suis pas d’ici” betyder ”Jag är inte härifrån”. Personen känner inte till staden, så det är bäst att fråga någon annan.', HOR('Ah, désolée, je ne suis pas d’ici. Je ne connais pas la ville. Bonne chance !')),
  E('Du behöver plåster och letar efter ett apotek. Vad säger du?', 'Pardon, je cherche une pharmacie.',
    [['Pardon, j’achète une pharmacie.','”Acheter” betyder ”köpa”. Vill du köpa hela apoteket?'],['Pardon, je suis une pharmacie.','”Je suis” betyder ”jag är”. Vad vill du säga att du gör?']],
    ['Vilket verb betyder ”letar efter”?','Verbet börjar på ch-. På franska behövs inget ord för ”efter”.'],
    '”Je cherche une pharmacie” betyder ”Jag letar efter ett apotek”. Verbet är ”chercher”.'),
  E('Titta på matsalen, ”la cantine”, och sjukrummet, ”l’infirmerie”. Vad passar i meningen under kartan?', 'en face de',
    [['à côté de','Då ligger rummen vägg i vägg på samma sida. På vilken sida av korridoren ligger vart och ett?'],['au bout de','Det betyder ”i slutet av”. Är något av rummen där korridoren tar slut?']],
    ['Ligger de två rummen på samma sida av korridoren?','Tänk att du går ut genom matsalens dörr. Vad ser du rakt framför dig?'],
    'Rummen ligger mittemot varandra, på var sin sida om korridoren: ”en face de”. ”À côté de” betyder ”bredvid”.', MED({ ...COLLEGE, instr:'Titta på kartan över skolan.' }, 'La cantine est ___ l’infirmerie.')),
  L('Någon beskriver vägen från stationen till ett kafé i en park. Ordna meningarna.', ['Après la place, entrez dans le parc.', 'Le café est au milieu du parc.', 'Traversez la place devant la gare.', 'Sortez de la gare.'], 'DCAB',
    ['Var är du från början?','”Sortez” betyder ”gå ut” och ”entrez” betyder ”gå in”. Vilken plats nämns i två meningar efter varandra?'],
    'Du går ut från stationen (D), över torget framför den (C) och in i parken (A). Kaféet ligger mitt i parken (B). ”La place” är ett torg.', 'Vilken mening börjar på stationen, och vilken slutar vid kaféet? Vad ligger mellan stationen och parken?')
];

const A2 = [
  E('Du ska till ”l’hôpital”, sjukhuset. Vad passar i luckan? Regeln är: ”à” + ”le” blir ”au”, ”à la” ändras inte och ”à l’” står före en vokal eller ett tyst h.', 'à l’',
    [['au','”Hôpital” är ett le-ord. Men vilken bokstav börjar ordet på, och hörs den?'],['à la','Är ”hôpital” ett la-ord? Titta på hur artikeln skrivs i frågan.']],
    ['Vad händer med artikeln när ordet börjar på ett tyst h?','Sätt ”à” framför ordet precis som det står i frågan, med artikeln.'],
    '”Pour aller à l’hôpital ?” är ett vanligt sätt att fråga om vägen. ”Au musée, à la plage, à l’hôpital.”', FRA(null, 'Pardon, pour aller ___ hôpital ?')),
  E('Vilken plats beskriver personen? Utfarterna räknas i körriktningen: den första är åt höger på kartan.', 'le musée',
    [['le parc','Utfarten stämmer. Men på vilken sida har du parken när du cyklar bort från rondellen?'],['l’école','Den ligger vid den andra utfarten. Vilken säger personen?'],['la poste','Vilken utfart leder dit? Vilken säger personen?']],
    ['Vilken väg är den tredje utfarten?','När du cyklar åt vänster på kartan är kartans nederkant på din vänstra sida.'],
    'Den tredje utfarten går åt vänster på kartan. Då ligger museet till vänster om dig och parken till höger.', { ...ROND, ...HOR('Au rond-point, prenez la troisième sortie. Ensuite, regardez à gauche. C’est là.') }),
  S('Till en kompis säger du: ”Tourne à gauche !” Nu är det två kompisar som ska göra samma sak. Vilket ord saknas?', 'Tournez', [],
    [['tourne','Så säger man till en enda kompis. Vilken ändelse har verbet när man talar till flera?'],['tournes','Den ändelsen hör ihop med ”tu”. Hur många kompisar är det?'],['tourner','Det betyder ”att svänga”, och det låter likadant. Vilken bokstav slutar formen för ”vous” på?'],['tournent','Så skriver man om några andra. Vem talar du till?'],['tourné','Det låter likadant. Men vilka två bokstäver slutar formen för ”vous” på?']],
    ['Vilket ord för ”ni” använder man till flera personer?','Med ”vous” får verbet samma ändelse som i ”vous habitez”.'],
    '”Tournez à gauche” säger man till flera personer eller till en vuxen man inte känner. ”Vous” sätts inte ut i en uppmaning.', 'Tänk på formen som hör ihop med ”vous”. Vilken ändelse har ”vous habitez”?', FRA(null, 'Salut, vous deux ! ___ à gauche !')),
  V('Du ska vattna Léonies växter. Var är nyckeln?', 'I en låda bakom huset',
    [['Under en av krukorna vid dörren','Vad skriver Léonie om krukorna? Nämns nyckeln i samma mening?'],['I köket, bredvid fönstret','Vad är det som finns i köket?']],
    ['Vilket ord betyder ”nyckeln”?','”La clé” är nyckeln. ”Derrière” är motsatsen till ”devant”, som betyder ”framför”.'],
    '”La clé est dans la boîte rouge, derrière la maison” betyder ”Nyckeln är i den röda lådan, bakom huset”. I köket finns växterna.', FRA('Merci pour ton aide !', 'Entre par le petit portail. Devant la porte, il y a trois pots vides. La clé est dans la boîte rouge, derrière la maison. Les plantes sont dans la cuisine, à côté de la fenêtre. Merci ! Léonie')),
  S('Du går åt pilens håll. På vilken sida ligger gymnastiksalen? Skriv ordet som saknas i meningen.', 'droite', ['à droite', 'la droite'],
    [['droit','Du är nära! Utan den sista vokalen betyder det ”rakt”, som i ”tout droit”. Vilken vokal saknas?'],['gauche','Rummen högst upp på kartan är på den sidan. Var ligger ”le gymnase”?'],['right','Så säger man på engelska. Vilket franskt ord betyder det?'],['höger','Du har hittat sidan. Vad heter den på franska?']],
    ['Vilken hand har du mot rummen längst ner när du går åt pilens håll?','Tänk på att det finns två ord som liknar varandra: ett för ”rakt fram” och ett för sidan. Sidan slutar på en vokal.'],
    'Gymnastiksalen är den tredje dörren på höger sida: ”la troisième porte à droite”. ”Tout droit” utan e betyder ”rakt fram”.', 'Bestäm först sidan: höger eller vänster? Skriv sedan ordet på franska. Vilken bokstav slutar det på?', MED(COLLEGE, 'Le gymnase, c’est la troisième porte à ___.')),
  V('Du cyklar och ser skylten. Vad gör du?', 'Tar en annan gata',
    [['Fortsätter rakt fram på samma gata','”Barrée” betyder att något är i vägen. Kommer du fram där?'],['Lämnar cykeln och väntar där','Vad visar ”déviation”: en plats att vänta på eller en väg att ta?']],
    ['Vad är problemet, och vad föreslår skylten?','”Rue barrée” betyder ”avstängd gata”. ”Par” betyder ”via” eller ”genom”.'],
    '”Rue barrée” betyder att gatan är avstängd. ”Déviation” är en omväg, här via rue des Cerises.', FRA('Rue barrée', 'Déviation par la rue des Cerises')),
  V('Du är på bottenvåningen i ett hus. Vart ska du?', 'En trappa upp, till den blå dörren',
    [['En trappa upp, till den gröna dörren','Vilket litet ord hör du före ”la porte verte”?'],['Till den blå dörren på bottenvåningen','Vad betyder ”montez l’escalier”? Stannar du kvar på bottenvåningen då?']],
    ['Vilka två färger hör du, och vilken av dem är rätt?','”Montez l’escalier” betyder ”gå uppför trappan”. ”Pas” visar vad som inte gäller.'],
    '”Le premier étage” är en trappa upp. Bottenvåningen heter ”le rez-de-chaussée”. Dörren är blå, ”bleue”, inte grön, ”verte”.', HOR('Montez l’escalier. Au premier étage, cherchez la porte bleue. Attention, pas la porte verte !')),
  V('Du och en kompis cyklar. Plötsligt ropar kompisen: ”Fais demi-tour !” Vad ska du göra?', 'Vända och cykla tillbaka',
    [['Stanna i en halvtimme','”Demi” betyder ”halv”. Men står det något om tid?'],['Cykla halva vägen till','”Un tour” är ett varv. Åt vilket håll pekar du efter ett halvt varv?']],
    ['Vad blir det om man snurrar ett halvt varv?','”Demi” är halv och ”un tour” är ett varv. Åt vilket håll tittar du sedan?'],
    '”Faire demi-tour” betyder ”vända om”. Efter ett halvt varv är man vänd åt andra hållet.'),
  E('Kompisen ska inte stanna vid den här bron utan vid den som kommer allra först på vägen. Vad passar i luckan? ”Le pont” är bron.', 'premier',
    [['première','Så säger man med la-ord: ”la première rue”. Vilken artikel har ”pont”?'],['premiers','Det är för flera broar. Hur många broar ska kompisen stanna vid?']],
    ['Är ”pont” ett le-ord eller ett la-ord?','Ordet för ”första” har två former i singular. Den som hör ihop med la-ord slutar på -e.'],
    '”Le premier pont” men ”la première rue”. ”Deuxième” och ”troisième” är däremot lika för le-ord och la-ord.', FRA(null, 'Arrête-toi au ___ pont.'))
];

const A3 = [
  E('Nu kommer du från andra hållet: från skolgården, ”la cour”, och går mot stjärnan. Vilket rum har den första dörren på vänster sida?', 'le gymnase',
    [['la musique','Den dörren är också bland de två första. Men på vilken sida har du den när du går åt det här hållet?'],['l’accueil','Då har du räknat från stjärnan. Var börjar du nu?']],
    ['Vilka två dörrar kommer du till först från skolgården?','Vänd på kartan i tanken, så att du går uppåt. Vad byter plats då?'],
    'Från skolgården kommer man först till musiken och gymnastiksalen. När man går åt vänster på kartan är rummen längst ner på ens vänstra sida.', { ...COLLEGE, instr:'Titta på kartan över skolan.' }),
  S('Bredvid heter ”à côté de”. ”De” och ”le” dras ihop till ett ord. Kaféet ligger bredvid hamnen, och hamnen heter ”le port”. Vilka två ord saknas?', 'du port', [],
    [['de le port','Alla delar är med. Men vad blir ”de” och ”le” tillsammans?'],['de port','Du är nära! Vad händer med ”le”?'],['du porte','Du är nära! Ordet för ”hamn” har ingen vokal på slutet. Hur skrivs det i frågan?'],['de la port','”De la” står före la-ord. Vilken artikel har ordet i frågan?'],['le port','Platsen stämmer. Vad händer med ”de” från ”à côté de”?'],['des port','”Des” är för flera. Hur många hamnar är det?'],['du pont','Du är nära! Det är en bro. Hur skrivs ordet för ”hamn” i frågan?']],
    ['Vilken artikel har ordet för ”hamn”?','Det heter ”en face de la gare” men ”en face du parc”. Vilken av dem liknar det här?'],
    '”De” och ”le” blir ”du”: ”à côté du port”. ”De la” och ”de l’” ändras inte.', 'Tänk på ”en face du parc”. Vad blir ”de” och ”le” tillsammans, och vilket ord kommer sedan?', FRA(null, 'Le café est à côté ___.')),
  V('En cykelguide säger: ”Au rond-point, prenez la quatrième sortie.” Vart leder det?', 'Tillbaka mot stjärnan',
    [['Upp mot skolan och bion','Vilken utfart är det: den andra eller den fjärde? Räkna från höger.'],['Bort mot parken och museet','Vilken utfart är det: den tredje eller den fjärde? Räkna från höger.']],
    ['Hur många vägar går ut från rondellen, om du räknar med den du kom på?','Räkna motsols: den första är åt höger på kartan. Vilken väg blir nummer fyra?'],
    'Första utfarten går åt höger, andra uppåt och tredje åt vänster. Den fjärde är vägen du kom på. Så säger man när någon ska vända.', ROND),
  V('Klockan är 21 och grinden till parken är låst. Hur kommer du till teatern?', 'Runt parken på gatan',
    [['Genom parken','När går man genom parken? Vad är det som måste vara öppet?'],['Över torget framför teatern','Nämner personen något torg? Vad ska man göra ”sinon”?']],
    ['Vilka två vägar beskriver personen, och vad bestämmer vilken man tar?','”Si” betyder ”om” och ”sinon” betyder ”annars”.'],
    '”Si le portail est ouvert, traversez le parc” gäller inte, för grinden är låst. ”Sinon, faites le tour par la rue” betyder ”Annars, gå runt på gatan”.', HOR('Le théâtre est derrière le parc. Si le portail est ouvert, traversez le parc. Sinon, faites le tour par la rue.')),
  V('En ny elev har fått en beskrivning av matsalen. Vad i beskrivningen stämmer inte med kartan?', 'Vad som ligger mittemot',
    [['Vilken sida matsalen ligger på','Vilken sida är rummen högst upp på när man går åt pilens håll?'],['Dörrens nummer i ordningen','Räkna dörrarna på vänster sida från stjärnan. Vilken nummer har matsalen?']],
    ['Vilka tre saker säger beskrivningen om matsalen?','Pröva en sak i taget på kartan: sidan, dörrens nummer och rummet mittemot.'],
    'Matsalen är den andra dörren till vänster. Men mittemot ligger ”l’infirmerie”, inte ”les toilettes”.', MED(COLLEGE, 'La cantine est la deuxième porte à gauche, en face des toilettes.')),
  L('Irène har gått vilse och ringer till en kompis. Ordna samtalet.', ['— Une église et une grande fontaine.', '— Allô ? C’est Irène. Je suis perdue !', '— Super, je connais. Ne bouge pas, j’arrive !', '— Pas de panique. Qu’est-ce que tu vois autour de toi ?'], 'BDAC',
    ['Vem ringer, och varför?','”Qu’est-ce que tu vois ?” betyder ”Vad ser du?”. Vilken replik svarar på det?'],
    'Irène berättar vad som har hänt: ”Je suis perdue” betyder ”Jag har gått vilse” (B). Kompisen frågar vad Irène ser (D), och svaret är en kyrka och en fontän (A). Kompisen känner igen platsen och kommer (C).', 'Vad måste kompisen veta innan det går att säga ”Je connais”?'),
  V('Mamadou går med barnvagn och har gott om tid. Vilken väg till hamnen passar bäst, och varför?', 'Stranden, för där är det platt',
    [['Byn, för den vägen är kortare','Det är sant att den är kortare. Men vad finns det på den vägen som är knepigt med barnvagn?'],['Stranden, för den vägen är kortare','Vägen kan passa. Men vilken av tiderna är kortast?']],
    ['Vad står det om varje väg: tiden och hur vägen ser ut?','”Des escaliers” är trappor och ”plat” betyder platt. Vad är viktigast med barnvagn?'],
    'Vägen genom byn tar 15 minuter men har många trappor. Vägen längs stranden tar en halvtimme men är platt. Mamadou har gott om tid.', FRA('Pour aller au port', 'Par la plage : une demi-heure à pied. C’est plat et très joli.', 'Par le village : quinze minutes à pied. Attention, il y a beaucoup d’escaliers !')),
  S('Till en enda plats frågar man ”Où est la gare ?”. Här gäller frågan något i plural. Vilket verb saknas?', 'sont', ['se trouvent'],
    [['est','Det hör ihop med en enda sak. Titta på ”les”. Vilken form hör ihop med flera?'],['son','Du är nära! Det betyder ”hans” eller ”hennes”. Vilken tyst bokstav saknas?'],['es','Den formen hör ihop med ”tu”. Vilken hör ihop med ”les toilettes”?'],['êtes','Den formen hör ihop med ”vous”. Vilken hör ihop med ”les toilettes”?'],['ont','Det betyder ”har”. Vilken form av ”är” liknar det?']],
    ['Är ”les toilettes” singular eller plural?','Verbet är ”être”: je suis, tu es, il est … Vad säger man om flera?'],
    '”Où sont les toilettes ?” betyder ”Var är toaletten?”. På franska är ordet oftast plural, även om det bara är en toalett. I bland annat Belgien och Québec säger en del också ”la toilette”.', 'Verbet är ”être”. Vilken form hör ihop med ”ils” och ”elles”?', FRA(null, 'Excusez-moi, où ___ les toilettes ?')),
  V('Personen ändrar sig mitt i beskrivningen. Var ska du svänga?', 'Andra gatan till vänster',
    [['Andra gatan till höger','Vad säger personen direkt efter ”non, pardon”?'],['Första gatan till vänster','Hör du ”première” eller ”deuxième”? Ändrar personen den delen?']],
    ['Vad ändrar personen: gatan eller hållet?','Efter ”non, pardon” kommer rättelsen. Det som inte rättas gäller fortfarande.'],
    '”Non, pardon, à gauche” betyder ”Nej, förlåt, till vänster”. Det är fortfarande den andra gatan, precis efter bageriet.', HOR('Prenez la deuxième rue à droite. Non, pardon, à gauche ! C’est juste après la boulangerie.'))
];

omrade({
  arskurs:7, amne:'franska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:1, uppgift:A1[4] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[7] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[3] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: Où est … ?',
  forklaring:[
    'Du frågar om vägen med ”Excusez-moi, où est la bibliothèque ?”, ”Je cherche …” eller ”Pour aller à … ?”. Till en kompis säger du ”Excuse-moi” eller ”Pardon”.',
    'I svaret hör du ofta [[tout droit]] (rakt fram), [[à gauche]] och [[à droite]]. Se upp: ”droit” utan e är rakt, ”droite” med e är höger. Vänster och höger räknas från den som går.',
    '”Tournez” (sväng) och ”prenez” (ta) säger man till en okänd vuxen eller till flera. Till en kompis säger man ”tourne” och ”prends”.',
    'En plats kan ligga [[à côté de]] eller [[en face de]] något. ”De” och ”le” blir ”du”: ”en face du parc”. I en rondell, [[un rond-point|le rond-point]], räknar man utfarterna i körriktningen.'
  ],
  exempel:{ titel:'Exempel: Följ en vägbeskrivning', steg:[
    'Du frågar: ”Excusez-moi, où est la piscine ?”',
    'Du får svaret: ”Prenez la troisième rue à gauche. La piscine est à droite.”',
    'Räkna gatorna på vänster sida. Gå förbi två och sväng vid den tredje.',
    'Titta åt höger när du har svängt. Det är din högra sida som gäller, inte kartans.'
  ] },
  ord:{
    'tout droit':'rakt fram',
    'à gauche':'till vänster',
    'à droite':'till höger',
    'à côté de':'bredvid',
    'en face de':'mittemot',
    'au bout de':'i slutet av',
    'le rond-point':'rondellen',
    'la sortie':'utgången från ett hus, eller utfarten från en rondell',
    'la porte':'dörren',
    'traversez':'gå över. Till en kompis: ”traverse”.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'fr',
    uppgift:'En påhittad person ordnar en skattjakt i en park för sina vänner. Skriv beskrivningen av vägen till skatten på franska, 4–6 meningar. Hitta på parken och allt som finns där.',
    checklista:['Har du skrivit 4–6 meningar?','Finns det minst två riktningar, till exempel ”tout droit” eller ”à gauche”?','Använder du samma form hela vägen: ”tournez” till flera eller ”tourne” till en?','Står det var skatten är, till exempel bredvid något?'],
    exempel:'Salut ! Entrez dans le parc et …',
    modell:{
      1:'Bonjour ! Entrez dans le parc. Allez tout droit. Tournez à gauche. Le trésor est à côté du banc.',
      2:'Salut, les pirates ! Entrez dans le parc et allez tout droit. Traversez le petit pont. Tournez à droite après la fontaine. Le trésor est en face du grand arbre.',
      3:'Chère Jeanne, voici le chemin du trésor ! Commence à la fontaine et va tout droit jusqu’à la statue. Prends le deuxième chemin à gauche et compte dix pas. Si tu vois un banc rouge, tu es au bon endroit. Le trésor est entre le banc et le vieux mur. Mais attention, tu as seulement vingt minutes !'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
