/* ==========================================================
   ELEVGUIDEN – TYSKA ÅRSKURS 7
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
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak7-min-vardag';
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
  E('Någon frågar: ”Wie spät ist es?” Vad svarar du?', 'Es ist halb sechs.',
    [['Es ist halb fünf.','Den korta visaren har passerat 5. Vilken timme är den på väg mot?'],['Es ist sechs Uhr.','Då skulle den långa visaren peka på 12. Var pekar den?']],
    ['Mellan vilka två timmar står den korta visaren?','”Halb” räknar man på samma sätt som svenska ”halv”: mot timmen som kommer.'],
    'Klockan är 5.30, halv sex. På tyska: ”Es ist halb sechs.”', KLOCKA(5, 30)),
  V('När börjar simkursen?', '4.20',
    [['3.40','Då är det tjugo minuter kvar till fyra. Hör du ”vor” eller ”nach”?'],['4.12','12 heter ”zwölf”. Vilken ändelse har talet du hör?']],
    ['Vilket tal hör du före ”nach”?','”Nach” betyder ”efter” eller ”över”. Vilken timme har passerat?'],
    '”Zwanzig nach vier” är tjugo över fyra: 4.20. ”Nach” betyder att timmen har passerat och ”vor” att den inte har kommit än.', HOR('Hallo, hier ist Marie! Der Schwimmkurs beginnt um zwanzig nach vier.')),
  E('Verbet heter ”aufstehen”, gå upp. Emil går upp klockan sex. Vad säger Emil?', 'Ich stehe um sechs Uhr auf.',
    [['Ich aufstehe um sechs Uhr.','Verbet är delbart. Var i meningen ska den första delen, ”auf”, stå?'],['Ich stehe um sechs Uhr.','Då betyder det att Emil står. Vilken liten del saknas?']],
    ['Hur många delar har verbet ”aufstehen”?','Delen ”stehe” står på plats två. Den lilla delen flyttar till slutet av meningen.'],
    '”Aufstehen” delas: ”Ich stehe um sechs Uhr auf.” Den första delen, ”auf”, hamnar sist.'),
  S('Vilket ord saknas? Det betyder ”äter frukost” och börjar på f.', 'frühstücke', ['ich frühstücke'],
    [['frühstück','Du är nära! Så heter måltiden, frukosten. Vilken ändelse har verbet med ”ich”?'],['frühstücken','Det betyder ”att äta frukost”. Vilken ändelse hör ihop med ”ich”?'],['frühstückt','Så säger man om någon annan. Vilken ändelse hör ihop med ”ich”?'],['frühstückst','Den formen hör ihop med ”du”. Vilken ändelse hör ihop med ”ich”?'],['früstücke','Du är nära! Efter ü finns en bokstav som man inte hör. Vilken?']],
    ['Vilken måltid hör ihop med morgonen?','Verbet är släkt med ”früh”, som betyder ”tidig”. Det har samma ändelse som ”ich esse”.'],
    '”Am Morgen frühstücke ich um sieben Uhr mit Opa” betyder ”På morgonen äter jag frukost klockan sju med morfar”. ”Das Frühstück” är frukosten.', 'Ordet börjar på ”früh”. Vad heter ”äter frukost” med ”ich”?', TYS(null, 'Am Morgen ___ ich um sieben Uhr mit Opa.')),
  E('Vad passar i luckan?', 'Um',
    [['Es ist','Så säger man vad klockan är just nu. Vad frågar personen om?'],['Am','”Am” passar före en dag eller en del av dagen, som ”am Montag”. Är ”ein Uhr” en dag?']],
    ['Frågar personen vad klockan är, eller när något händer?','”Wann” betyder ”när”. Vilket litet ord betyder ”klockan” när något händer?'],
    '”Um ein Uhr” betyder ”klockan ett”. ”Um” säger när något händer, och ”es ist” vad klockan är nu.', TYS(null, '—Wann isst du?', '—___ ein Uhr.')),
  V('När kan Milo och Dana ses?', '4.00',
    [['3.00','Vad gör Dana då? Vad betyder ”nach Hause”?'],['3.30','Vad gör Dana mellan tre och fyra? Vilken mening har ordet ”Zeit”?']],
    ['Vad gör Dana klockan tre, och vad gör Dana sedan?','”Ich habe Zeit” betyder ”jag har tid”. Vilket klockslag hör ihop med det?'],
    'Dana kommer hem klockan tre och äter sedan. ”Um vier Uhr habe ich Zeit” betyder ”Klockan fyra har jag tid”.', TYS(null, 'Hi Milo! Ich komme um drei Uhr nach Hause. Dann esse ich etwas. Um vier Uhr habe ich Zeit. Dana')),
  V('Vad gör personen nu?', 'Lägger sig',
    [['Går upp','Då hör man ”ich stehe … auf”. Vad betyder ”müde”?'],['Bäddar sängen','”Bett” är säng. Men vilket verb hör du: ”gehe” eller ”mache”?']],
    ['Vilken tid på dagen säger man ”Gute Nacht”?','”Müde” betyder ”trött”. Vart går man då?'],
    '”Ich gehe ins Bett” betyder ”Jag går och lägger mig”. Ordagrant: jag går i säng.', HOR('Ich bin so müde! Ich gehe jetzt ins Bett. Gute Nacht!')),
  L('Ordna dagen. Börja med morgonen.', ['Um ein Uhr essen wir Suppe.', 'Am Abend spielen wir Schach.', 'Um halb neun stehe ich auf.', 'Um neun Uhr kaufe ich Brot.'], 'CDAB',
    ['Vad gör man allra först på dagen?','”Abend” är kväll, och ”ein Uhr” är här mitt på dagen. Vilka klockslag kommer före det?'],
    'Först går personen upp (C) och köper bröd (D). Klockan ett äter de soppa (A), och på kvällen spelar de schack (B).', 'Vilken mening är på morgonen? Vilket klockslag kommer sedan?'),
  S('Klockan är 8.45. Vilket ord saknas?', 'Viertel', ['ein Viertel', 'fünfzehn', 'fünfzehn Minuten', '15', '15 Minuten', 'eine Viertelstunde'],
    [['vier','Du är nära! ”Vier” är 4. Vad heter en fjärdedel av en timme?'],['halb','Då är det en halvtimme. Hur många minuter är det kvar till nio?'],['vierzig','Det är 40. Hur många minuter är det kvar till nio?'],['vierzehn','Det är 14. Vad heter en kvart?'],['kvart','Så säger man på svenska. Det tyska ordet börjar som ”vier”. Hur slutar det?'],['vietel','Du är nära! Ordet börjar precis som ”vier”. Vilken bokstav saknas?']],
    ['Hur många minuter är det kvar till nio?','Ordet betyder ”fjärdedel” och börjar som talet fyra.'],
    '8.45 är en kvart i nio: ”Es ist Viertel vor neun.” ”Vor” betyder ”före”.', 'Hur mycket är kvar till nio: en halvtimme eller en kvart? Ordet börjar som talet fyra.', TYS(null, 'Es ist ___ vor neun.'))
];

const A2 = [
  E('Någon frågar vad klockan är. Vad svarar du?', 'Es ist Viertel vor acht.',
    [['Es ist Viertel nach acht.','Har klockan passerat åtta? Vad betyder ”nach”?'],['Es ist Viertel vor sieben.','Den långa visaren stämmer. Men vilken timme är den korta visaren nästan framme vid?']],
    ['Vilken timme är den korta visaren nästan framme vid?','Den långa visaren på 9 betyder att en kvart är kvar.'],
    'Klockan är 7.45. ”Viertel vor acht” betyder kvart i åtta.', KLOCKA(7, 45)),
  S('Verbet är ”aufräumen”, städa. Vilket ord saknas?', 'räume', [],
    [['aufräume','Verbet är delbart. Var står ”auf” redan i meningen?'],['räumen','Du är nära! Vilken ändelse hör ihop med ”ich”?'],['räumt','Så säger man om någon annan. Vilken ändelse hör ihop med ”ich”?'],['stehe','Då betyder det ”går upp”. Vilket verb ska du använda här?'],['raum','Det är nästan ordet för ”rum”. Vilken ändelse får verbet med ”ich”?']],
    ['Vilken del av verbet står redan sist i meningen?','Ta bort den delen från verbet. Sätt sedan dit ändelsen som hör ihop med ”ich”.'],
    '”Ich räume mein Zimmer auf” betyder ”Jag städar mitt rum”. ”Auf” flyttar till slutet.', 'Vilken del av ”aufräumen” finns redan i meningen? Vad är kvar?', TYS(null, 'Am Samstag ___ ich mein Zimmer auf.')),
  N('Personen är på stationen i god tid. Hur många minuter är det till tåget går?', 45,
    [[15,'”Halb acht” är 7.30, inte 8.00 eller 8.30. Hur långt är det till 8.15?'],[60,'Skriv båda tiderna med siffror. Är ”Viertel nach acht” 8.15 eller 8.30?'],[75,'Går tåget 8.15 eller 8.45? Vad betyder ”nach”?']],
    ['Vilka två tider hör du?','Räkna först från ”halb acht” till hel timme. Lägg sedan till en kvart.'],
    '”Halb acht” är 7.30 och ”Viertel nach acht” är 8.15. 30 + 15 = 45 minuter.', HOR('Der Zug fährt um Viertel nach acht. Ich bin schon um halb acht am Bahnhof.')),
  V('Vad gör Lorenz före frukosten?', 'Hämtar korna',
    [['Vandrar i bergen','När på dagen gör Lorenz det? Titta på orden före ”wandere”.'],['Lagar mat med sin moster','Det händer klockan sex på kvällen. Vad händer på morgonen?']],
    ['Vilka ord visar ordningen på morgonen?','”Zuerst” betyder ”först” och ”dann” betyder ”sedan”. Vad kommer efter ”zuerst”?'],
    '”Zuerst hole ich die Kühe” betyder ”Först hämtar jag korna”. Sedan äter de bröd med ost. En ”Alm” är en betesmark i bergen. Sydtyrolen ligger i norra Italien, och där talar många tyska.',
    TYS('Im Sommer auf der Alm', 'Ich heiße Lorenz und wohne in Südtirol. Im Sommer helfe ich meiner Tante auf der Alm. Um halb sechs stehe ich auf. Zuerst hole ich die Kühe, dann essen wir Brot mit Käse.', 'Am Nachmittag wandere ich oder schlafe ein bisschen. Um sechs Uhr kochen wir zusammen. Um neun Uhr gehe ich ins Bett.')),
  E('Verbet heter ”fernsehen”, se på tv. Vilken mening är rätt?', 'Um acht Uhr sehe ich fern.',
    [['Um acht Uhr ich sehe fern.','Verbet är delat på rätt sätt. Men vad står på plats två i en tysk mening?'],['Um acht Uhr fernsehe ich.','Verbet står på rätt plats. Men vart ska den första delen ta vägen?']],
    ['Vilka två regler gäller: för verbets plats och för delbara verb?','”Um acht Uhr” är plats ett. Verbet är plats två, och den lilla delen står sist.'],
    '”Um acht Uhr sehe ich fern.” När tiden står först kommer verbet före ”ich”, precis som i svenskan: Klockan åtta ser jag på tv.'),
  E('En vuxen hemma frågar dig. Vad passar att svara?', 'Um halb fünf.',
    [['Es ist halb fünf.','Så säger man vad klockan är nu. Vad betyder ”wann”?'],['Mit dem Bus.','Det säger hur du kommer. Vad betyder ”wann”?']],
    ['Vilket frågeord hör du?','”Wann” frågar efter tiden när något händer. Vilket litet ord börjar svaret med då?'],
    '”Wann kommst du heute nach Hause?” betyder ”När kommer du hem i dag?”. ”Um halb fünf” är klockan halv fem.', HOR('Wann kommst du heute nach Hause?')),
  S('Klockan är 2.30 på natten. Vilka två ord saknas?', 'halb drei', ['halb 3', 'zwei Uhr dreißig', 'zwei Uhr 30'],
    [['halb zwei','Då är klockan 1.30. Vilken timme är på väg?'],['halb vier','Då är klockan 3.30. Vilken timme är på väg?'],['zwei halb','Tanken är rätt, men ordet för ”halv” står först. Vilken timme räknar man mot?'],['halb nach zwei','Så säger man på engelska. På tyska behövs bara två ord. Vilken timme räknar man mot?']],
    ['Vilken timme kommer härnäst?','Tyskan räknar på samma sätt som svenskan: en halvtimme före nästa timme.'],
    '2.30 är halv tre: ”halb drei”. Man kan också säga ”zwei Uhr dreißig”.', 'Hur säger man tiden på svenska? Gör likadant på tyska, med två ord.', TYS(null, 'Es ist ___. Das Baby schläft nicht!')),
  V('I delar av Tyskland och Österrike säger man ”drei viertel fünf”. Man tänker att tre fjärdedelar av timmen fram till fem har gått. Vilken tid är det?', '4.45',
    [['5.45','Är klockan på väg mot fem, eller har den passerat fem?'],['3.05','”Drei viertel” är tre fjärdedelar, inte klockan tre. Hur många minuter är det?']],
    ['Hur många minuter är tre fjärdedelar av en timme?','Jämför med ”halb fünf”. Då har halva timmen gått fram till fem.'],
    'Tre fjärdedelar av en timme är 45 minuter. Klockan är alltså 4.45. Många säger i stället ”Viertel vor fünf”. Båda är rätt.'),
  V('Nora skriver ett meddelande. Vilken dag skriver Nora det?', 'På en torsdag',
    [['På en fredag','”Morgen ist Freitag”: är det i dag eller nästa dag?'],['På en lördag','När sover Nora länge? Är det i dag?']],
    ['”Morgen” har stor bokstav här bara för att det står först. Vad betyder ordet när det inte har ”der” framför sig?','”Morgen” betyder här ”i morgon”. Vilken dag är det i morgon?'],
    '”Morgen ist Freitag” betyder ”I morgon är det fredag”. Då är det torsdag i dag. ”Der Morgen” betyder morgonen och har alltid stor bokstav.', TYS(null, 'Morgen ist Freitag. Da stehe ich früh auf, denn wir machen einen Ausflug. Am Samstag schlafe ich lang!'))
];

const A3 = [
  E('Vad är klockan?', 'Es ist halb eins.',
    [['Es ist halb zwölf.','Då är klockan 11.30. Har den korta visaren passerat 12?'],['Es ist halb ein Uhr.','Timmen stämmer. Men ”Uhr” används inte med ”halb”. Vad heter 1 när det står för sig självt?']],
    ['Vilken timme kommer efter tolv?','Två saker ska stämma: timmen som kommer, och formen av talet när ”Uhr” inte är med.'],
    'Klockan är 12.30, halv ett. Man säger ”ein Uhr” men ”halb eins”.', KLOCKA(12, 30)),
  N('Hur många timmar per dag arbetar personen?', 8,
    [[9,'När går personen upp, och när börjar arbetet?'],[12,'Det är klockslaget när personen är ledig. Hur länge har arbetet hållit på då?'],[4,'Räkna från klockan fyra till klockan tolv. Hur många timmar är det?']],
    ['Vilka tre klockslag hör du, och vad händer vid vart och ett?','”Meine Arbeit beginnt” betyder ”mitt arbete börjar” och ”frei” betyder ”ledig”. Räkna mellan de två tiderna.'],
    'Arbetet börjar klockan fyra och personen är ledig klockan tolv. Det är 8 timmar. Att gå upp klockan tre hör inte till arbetstiden.', HOR('Ich fahre einen Bus. Um drei Uhr stehe ich auf. Meine Arbeit beginnt um vier Uhr. Um zwölf Uhr habe ich frei.')),
  S('Vilken fråga ger det svaret? Skriv de tre orden som saknas.', 'stehst du auf', ['stehst du morgens auf', 'stehst du morgen auf', 'stehen Sie auf', 'steht ihr auf'],
    [['aufstehst du','Verbet är delbart. Vart flyttar ”auf”?'],['du stehst auf','Orden stämmer. Men vad kommer direkt efter frågeordet ”wann”?'],['stehe du auf','Du är nära! Vilken ändelse hör ihop med ”du”?'],['steht du auf','Du är nära! En bokstav saknas i ändelsen för ”du”. Vilken?'],['stehen du auf','Du är nära! Vilken ändelse hör ihop med ”du”?'],['stehst auf du','Orden stämmer. Men vilket ord ska stå allra sist?'],['kommst du auf','Titta på verbet i svaret. Vilket är det?']],
    ['Vilket verb finns i svaret, och vilka två delar har det?','I en fråga med ”wann” kommer verbet direkt, sedan personen och sist den lilla delen.'],
    '”Wann stehst du auf?” betyder ”När går du upp?”. Också i frågor hamnar ”auf” sist.', 'Använd samma verb som i svaret men med formen för ”du”. Vilken del står sist?', TYS(null, '—Wann ___?', '—Ich stehe um halb sieben auf.')),
  V('Hur mycket senare äter familjen Duarte än familjen Kunz på kvällen?', '1 timme och 15 minuter',
    [['15 minuter','”Halb sieben” är inte 7.30. Vad är det med siffror?'],['30 minuter','När slutar mamman arbeta, och när äter familjen?']],
    ['Vilka två tider hör ihop med ”essen”?','Skriv tiderna med siffror. Räkna först från 6.30 till hel timme.'],
    'Kunz äter ”um halb sieben”, 6.30. Duarte äter ”um Viertel vor acht”, 7.45. Det är 1 timme och 15 minuter emellan. Tyska talas både i Schweiz och Luxemburg.',
    TYS('Zwei Familien am Abend', 'Familie Kunz (Bern): Wir essen um halb sieben. Dann spielen wir oft Karten oder lesen.', 'Familie Duarte (Luxemburg): Meine Mutter arbeitet bis sieben Uhr. Wir essen um Viertel vor acht. Dann räumen wir zusammen auf.')),
  E('En elev har skrivit tre meningar. Vilken behöver rättas?', 'Ich einkaufe am Freitag.',
    [['Am Freitag koche ich Suppe.','Vilket ord står på plats två? Är det verbet?'],['Ich rufe am Freitag Opa an.','”Anrufen” är delbart. Var står ”an”?']],
    ['Vilka av verben är delbara?','”Einkaufen” betyder ”handla”. Var ska den första delen stå när verbet är delbart?'],
    'Det ska vara ”Ich kaufe am Freitag ein”, jag handlar på fredag. ”Ein” flyttar till slutet, precis som ”an” i ”Ich rufe … an”.'),
  L('Gör en mening som betyder ”På kvällen ringer jag min mormor.” Börja med ”Am Abend”.', ['meine Oma', 'an', 'Am Abend', 'ich', 'rufe'], 'CEDAB',
    ['Vad kommer på plats två efter ”Am Abend”?','”Anrufen” betyder ”ringa” och är delbart. Vilken del ska stå sist?'],
    'Meningen blir ”Am Abend rufe ich meine Oma an.” Verbet står på plats två, sedan ”ich”, och ”an” står sist. ”Oma” är både mormor och farmor.', 'Verbet ska stå direkt efter ”Am Abend”. Vilken liten del hamnar sist?'),
  V('När stänger biblioteket i morgon?', '7.30',
    [['6.30','Det är tiden i dag. Vad är annorlunda i morgon?'],['5.30','”Halb sieben” är 6.30. Betyder ”später” tidigare eller senare?']],
    ['Vilken tid gäller i dag, med siffror?','”Eine Stunde” är en timme. ”Später” är släkt med ”spät”, som betyder ”sen”.'],
    'I dag stänger biblioteket ”um halb sieben”, 6.30. I morgon stänger det en timme senare: 7.30.', HOR('Guten Tag, hier ist die Bibliothek. Heute schließen wir um halb sieben. Morgen schließen wir eine Stunde später.')),
  E('En elev intervjuar en okänd vuxen för skoltidningen. Vilken fråga har rätt ton och rätt form?', 'Wann beginnen Sie mit der Arbeit?',
    [['Wann beginnst du mit der Arbeit?','Formen är rätt. Men passar ”du” till en okänd vuxen?'],['Wann beginnst Sie mit der Arbeit?','Ordet för ”du” är artigt. Men vilken ändelse får verbet då?']],
    ['Två saker ska stämma: ordet för ”du” och verbets ändelse. Vilka hör ihop?','Med artigt ”Sie” har verbet samma ändelse som i sin hela form.'],
    'Till en okänd vuxen säger man ”Sie”, och då slutar verbet på -en: ”Wann beginnen Sie …?”'),
  S('Säg samma sak, men börja med ”Am Sonntag”. Skriv de två orden som saknas.', 'backe ich', [],
    [['ich backe','Orden stämmer. Men vad ska stå på plats två när dagen står först?'],['backen ich','Ordningen stämmer. Vilken ändelse hör ihop med ”ich”?'],['backe','Verbet stämmer. Vem är det som bakar?'],['backt ich','Ordningen stämmer. Vilken ändelse hör ihop med ”ich”?']],
    ['Vilket ord står på plats två i den första meningen?','Verbet stannar på plats två. När dagen står först flyttar personen till efter verbet.'],
    '”Am Sonntag backe ich Brot.” Verbet är alltid på plats två i en vanlig mening. ”Backen” betyder ”baka”.', '”Am Sonntag” är plats ett. Vad kommer på plats två, och vad kommer sedan?', TYS(null, 'Ich backe am Sonntag Brot.', 'Am Sonntag ___ Brot.'))
];

omrade({
  arskurs:7, amne:'tyska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[4] },
    { del:DEL, spar:3, uppgift:A3[6] },
    { del:DEL, spar:3, uppgift:A3[8] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Mein Tag',
  forklaring:[
    '”[[Wie spät ist es?|wie spät ist es?]]” betyder ”Vad är klockan?”. Man svarar ”Es ist zehn Uhr”. Med [[halb]] räknar man som på svenska: ”halb zehn” är halv tio, 9.30. En kvart heter [[Viertel|viertel]]: ”Viertel nach zehn” (10.15) och ”Viertel vor zehn” (9.45).',
    'När något händer säger man [[um]]: ”Ich esse um zwölf Uhr.”',
    'En del verb är delbara. ”Aufstehen” (gå upp) delas i meningen: ”Ich stehe um neun Uhr auf.” Den lilla delen hamnar sist. Så gör också ”fernsehen”, ”aufräumen”, ”einkaufen” och ”anrufen”.',
    'Verbet står på plats två. Börjar du med tiden kommer verbet före ”ich”: ”Um zwölf Uhr esse ich.”'
  ],
  exempel:{ titel:'Exempel: Bygg en mening med ”abwaschen” (diska)', steg:[
    'Du vill säga: Klockan sju diskar jag.',
    'Börja med tiden: ”Um sieben Uhr …”',
    'Dela verbet: ”ab” och ”waschen”. Sätt ”wasche” på plats två: ”Um sieben Uhr wasche ich …”',
    'Sätt den lilla delen sist: ”Um sieben Uhr wasche ich ab.”'
  ] },
  ord:{
    'wie spät ist es?':'vad är klockan? Man kan också säga ”Wie viel Uhr ist es?”.',
    'halb':'halv. Man räknar mot timmen som kommer, som på svenska.',
    'viertel':'kvart, fjärdedel',
    'um':'klockan, när något händer',
    'aufstehen':'gå upp ur sängen',
    'fernsehen':'se på tv',
    'aufräumen':'städa, plocka undan',
    'nach hause':'hem. ”Zu Hause” betyder ”hemma”.',
    'das frühstück':'frukosten',
    'früh':'tidig, tidigt'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'de',
    uppgift:'En påhittad person ska få en gäst hemma i helgen. Skriv personens meddelande till gästen om hur en lördag brukar vara. Skriv på tyska i jag-form, 4–6 meningar. Hitta på allt.',
    checklista:['Har du skrivit 4–6 meningar?','Finns det minst två klockslag med ”um”?','Finns det minst ett delbart verb, till exempel ”aufstehen”, med den lilla delen sist?','Står verbet på plats två i dina meningar?'],
    exempel:'Hallo! Am Samstag stehe ich um …',
    modell:{
      1:'Hallo! Am Samstag stehe ich um neun Uhr auf. Um zehn Uhr esse ich. Dann spiele ich Karten. Am Abend sehe ich fern.',
      2:'Hallo, lieber Gast! Am Samstag schlafe ich lang. Ich stehe um halb zehn auf. Um elf Uhr kaufe ich mit meinem Vater ein. Am Abend sehen wir zusammen fern.',
      3:'Liebe Kaya! Am Samstag stehe ich schon um Viertel vor sieben auf, denn mein Hund ist wach. Um halb acht esse ich Brot mit Honig. Danach räume ich mein Zimmer auf. Am Nachmittag habe ich Zeit und wir gehen in den Park. Um wie viel Uhr isst du gern?'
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
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak7-lasa-en-meny';
/* En meny på tyska: tabell med tysk röst. Rader under menyn läggs till med MED(meny, rad). */
const MENY = (titel, pris, rader) => ({ instr:'Läs menyn och svara på frågan.', figure: TABELL(titel, ['Speisekarte', 'Info', pris], rader).figure.replace('class="lastext"', 'class="lastext" lang="de"') });
const GRAZ = MENY('Café Sonnenplatz, Graz', 'Euro', [
  ['Himbeersaft', '–', '3,20'], ['Kakao', '–', '3,90'], ['Semmel mit Käse', '–', '3,40'], ['Erdäpfelsuppe', 'vegan', '4,80'],
  ['Palatschinken mit Marmelade', '–', '6,20'], ['Nusskipferl', 'mit Nüssen', '2,30']]);
const LUZERN = MENY('Café Seerose, Luzern', 'Franken', [
  ['Tee', '–', '4.50'], ['Apfelschorle', '–', '5.20'], ['heisse Schokolade', '–', '5.80'], ['Gipfeli', '–', '2.10'],
  ['Nussgipfel', 'mit Nüssen', '3.60'], ['Tagessuppe', 'vegan', '7.40'], ['Käsekuchen', '–', '6.30']]);
const MED = (meny, ...rader) => ({ ...meny, figure: meny.figure + TYS(null, ...rader).figure });

const A1 = [
  V('Hur mycket ska du betala?', '5,30 €',
    [['5,13 €','13 heter ”dreizehn”. Vilken ändelse hör du i talet efter ”Euro”?'],['3,50 €','Båda siffrorna finns med. Men vilket tal kommer före ”Euro”?']],
    ['Vilket tal kommer före ”Euro”, och vilket kommer efter?','”Euro” står där kommat står i priset. Efter det kommer centen.'],
    '”Fünf Euro dreißig” är 5 euro och 30 cent: 5,30 €. ”Das macht …” betyder ”Det blir …”.', HOR('Eine Brezel und ein Saft. Das macht fünf Euro dreißig, bitte.')),
  E('Du vill beställa ett glas vatten. Vad säger du?', 'Ich hätte gern ein Wasser.',
    [['Ich habe gern ein Wasser.','”Ich habe” betyder ”jag har”. Vilken form betyder ”jag skulle vilja ha”?'],['Was kostet ein Wasser?','Då får du veta priset. Hur säger du att du vill ha vattnet?']],
    ['Vill du ha något, eller vill du veta något?','”Ich hätte gern …” är en fast fras. Vad använder man den till?'],
    '”Ich hätte gern …” betyder ”Jag skulle vilja ha …”. Man kan också säga ”Ich nehme …” eller ”Für mich …”.'),
  V('Någon på ett café i Luzern vill ha en croissant utan nötter. Vad kostar den?', '2.10 Franken',
    [['3.60 Franken','Vad står det i mitten på den raden?'],['6.30 Franken','Den raden är en kaka med färskost. Vilken rad är ett litet bakverk med ett annat namn på croissant?']],
    ['Vilka två rader har nästan samma namn?','I Schweiz heter en croissant ”Gipfeli”. Titta sedan på priset till höger.'],
    '”Gipfeli” kostar 2.10. ”Nussgipfel” är med nötter. I Schweiz betalar man med franc, ”Franken”, och skriver ofta punkt i priset. Där skriver man också ss i stället för ß: ”heisse”.', LUZERN),
  S('Du har ätit klart. Vilket ord saknas? Det betyder ”betala” och börjar på z.', 'zahlen', ['bezahlen'],
    [['zahle','Du är nära! Vilken form har ett verb när det står sist efter ”möchte”?'],['zahlt','Du är nära! Vilken form har ett verb när det står sist efter ”möchte”?'],['zahl','Det betyder ”tal”. Vilka två bokstäver behövs för att det ska bli ett verb?'],['betala','Så säger man på svenska. Det tyska ordet börjar på z och slutar som ”essen”. Vilket är det?']],
    ['Vad gör man sist på ett café, innan man går?','Efter ”möchte” står verbet sist och i sin hela form, som ”essen” och ”trinken”.'],
    '”Ich möchte bitte zahlen” betyder ”Jag skulle vilja betala, tack”. Efter ”möchte” står verbet sist och i sin hela form.', 'Ordet börjar på z. Vad gör man med pengarna innan man går?', TYS(null, '—Entschuldigung! Ich möchte bitte ___.')),
  E('Du och en kompis vill betala var för sig. Vad svarar du?', 'Getrennt, bitte.',
    [['Zusammen, bitte.','”Zusammen” betyder ”tillsammans”. Hur vill ni betala?'],['Gern, danke.','Det svarar inte på frågan. Vilka två saker kan man välja mellan?']],
    ['Vilka två ord finns i frågan?','”Zusammen” betyder ”tillsammans”. Vad betyder då det andra ordet?'],
    '”Zusammen oder getrennt?” betyder ”Tillsammans eller var för sig?”.', HOR('Gern, hier ist die Rechnung. Zusammen oder getrennt?')),
  E('Personalen ställer fram din kaka och säger ”Bitte schön!”. Vad svarar du?', 'Danke schön!',
    [['Bitte schön!','Så säger den som ger något. Är det du som ger eller får?'],['Entschuldigung!','Så säger man när man vill ha uppmärksamhet eller be om ursäkt. Vad säger man när man får något?']],
    ['Är du den som ger eller den som får?','”Bitte” kan betyda ”varsågod”. Vad säger man tillbaka?'],
    '”Bitte schön!” betyder här ”Varsågod!” och ”Danke schön!” betyder ”Tack så mycket!”.'),
  E('Det heter ”die Suppe”. Vad passar i luckan?', 'eine',
    [['einen','Den formen hör ihop med der-ord, som ”der Kakao”. Vilken artikel har ”Suppe”?'],['ein','Den formen hör ihop med das-ord, som ”das Wasser”. Vilken artikel har ”Suppe”?']],
    ['Vilken artikel har ordet?','”Die” och ordet för ”en” slutar på samma vokal.'],
    '”Die Suppe” blir ”eine Suppe”: ”Ich nehme eine Suppe.” Der-ord får ”einen” och das-ord får ”ein” när man beställer.', TYS(null, '—Was möchten Sie?', '—Ich nehme ___ Suppe, bitte.')),
  E('Levi äter bara veganskt. Vad på menyn passar säkert för Levi?', 'Tagessuppe',
    [['Käsekuchen','”Käse” är ost. Vad betyder veganskt?'],['Nussgipfel','Vad står det i mitten på den raden? Säger det något om mjölk eller ägg?']],
    ['Vilket ord i den mittersta spalten hjälper Levi?','Veganskt är utan något från djur, till exempel mjölk, ägg och kött.'],
    '”Tagessuppe” är dagens soppa, och där står det ”vegan”. Om de andra raderna får man fråga personalen.', LUZERN),
  S('En smörgås kostar 3,40 €. Vilket tal saknas? Skriv det med ett tyskt ord.', 'vierzig', ['vierzig Cent'],
    [['vierzehn','Du är nära! Det är 14. Vilken ändelse har tiotalen?'],['40','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['vier','Hur många cent är det efter kommat: 4 eller 40?'],['fierzig','Du är nära! Ljudet stämmer. Vilken bokstav börjar ”vier” på?'],['fünfzig','Det är 50. Vad heter 40?']],
    ['Vilket tal står efter kommat i priset?','Talet är fyra gånger tio. Tiotalen slutar på -zig.'],
    '3,40 € säger man ”drei Euro vierzig”.', 'Titta efter kommat: 40. Vad heter talet på tyska?', TYS(null, '—Was kostet das Brot mit Käse?', '—Drei Euro ___.'))
];

const A2 = [
  N('Gästens beställning står under menyn. Hur många euro kostar den?', 10.7,
    [[7.3,'Hur många ”Semmeln” vill gästen ha?'],[6.8,'Så mycket kostar smörgåsarna. Vad kostar drycken?'],[11.2,'Vilken sak är det två av, och vilken är det en av?']],
    ['Vad betyder ”zweimal” och ”einmal”?','Räkna först ut vad två ”Semmel mit Käse” kostar. Lägg sedan till kakaon.'],
    '”Zweimal” är två och ”einmal” är en. 3,40 + 3,40 + 3,90 = 10,70 euro. ”Semmel” säger man i Österrike och Bayern om det som i andra delar av Tyskland heter ”Brötchen”.', { ...MED(GRAZ, 'Zweimal Semmel mit Käse und einmal Kakao, bitte.'), instr:'Läs menyn. Skriv svaret som ett tal, till exempel 1,50.' }),
  S('Det heter ”der Tee”. Vilket ord saknas? Det betyder ”en” här.', 'einen', [],
    [['ein','Du är nära! Det passar till das-ord när man beställer. Vad händer med der-ord?'],['eine','Den formen hör ihop med die-ord. Vilken artikel har ”Tee”?'],['einem','Du är nära! Vilken bokstav slutar ordet på efter ”ich hätte gern”?'],['den','Då säger du ”teet”, ett visst te. Vad heter ”en”?']],
    ['Vilken artikel har ”Tee”: der, die eller das?','Efter ”ich hätte gern” blir ”der” till ”den”. Ordet för ”en” får samma ändelse.'],
    '”Der Tee” blir ”einen Tee” när man vill ha eller tar något. Die-ord och das-ord ändras inte: ”eine Suppe, ein Wasser”.', 'Tee är ett der-ord. Vilken ändelse får ordet för ”en” när man beställer?', TYS(null, '—Guten Tag! Was möchten Sie trinken?', '—Ich hätte gern ___ Tee, bitte.')),
  V('Vad behöver personalen svara på?', 'Om det finns mjölk i kakan',
    [['Om kakan är färsk i dag','Hör du något om ”heute” eller ”frisch”? Vad frågar gästen efter?'],['Om systern kan få en gaffel','Vad säger gästen om systern?']],
    ['Vilken mening är en fråga?','”Allergie” liknar det svenska ordet. Vilket ord för något man dricker hör du?'],
    '”Ist im Kuchen Milch?” betyder ”Är det mjölk i kakan?”. Systern har en mjölkallergi, så svaret är viktigt.', HOR('Ist im Kuchen Milch? Meine Schwester hat eine Milchallergie.')),
  V('På ett café frågar personalen: ”Was bekommen Sie?” Vad betyder det?', 'Vad vill du ha?',
    [['Vad har hänt?','”Bekommen” liknar ett svenskt ord, men betyder något annat. Vad brukar personalen fråga?'],['När kommer du?','”Kommen” betyder ”komma”. Men vad betyder verbet med ”be-” framför?']],
    ['Vad brukar personalen fråga först på ett café?','”Bekommen” betyder ”få”. Vad blir frågan ordagrant?'],
    '”Bekommen” betyder ”få”. Ordagrant frågar personalen ”Vad får du?”, alltså ”Vad får det lov att vara?”. Det svenska ”bekomma” betyder något annat.'),
  N('Du betalar med en sedel på 20 euro. Hur många euro får du tillbaka?', 11.8,
    [[12.2,'20 − 8 är 12. Ska de 20 centen läggas till eller dras bort?'],[11.2,'Räkna från 8,20 upp till 9. Är det 20 eller 80 cent?'],[8.2,'Det är priset. Hur mycket är kvar av 20?']],
    ['Vilket pris hör du?','Räkna först från priset upp till närmaste hela euro, och sedan till 20.'],
    '”Acht Euro zwanzig” är 8,20 €. 20 − 8,20 = 11,80 €. Växeln heter ”das Wechselgeld”.', { ...HOR('So, das macht zusammen acht Euro zwanzig.'), instr:'Skriv svaret som ett tal, till exempel 1,50.' }),
  E('En gäst från Hamburg frågar efter ”Kartoffelsuppe”. Vilken rad på menyn i Graz visar du?', 'Erdäpfelsuppe',
    [['Nusskipferl','”Kartoffel” är potatis. Är den här raden något bakat eller en soppa?'],['Semmel mit Käse','”Käse” är ost. Vilken rad är en soppa?']],
    ['Vad är ”Kartoffel” på svenska, och vad är ”Suppe”?','I Österrike har potatis ett annat namn. Det betyder ordagrant ”jordäpplen”.'],
    'Potatis heter ofta ”Erdäpfel” i Österrike och ”Kartoffeln” i Tyskland. Båda orden är rätt.', GRAZ),
  L('Ordna samtalet på caféet.', ['—Zusammen. Hier sind zwanzig Euro.', '—Entschuldigung, die Rechnung, bitte!', '—Danke! Und drei Euro zurück.', '—Gern. Zusammen oder getrennt?'], 'BDAC',
    ['Vad säger gästen först för att få betala?','”Die Rechnung” är notan. ”Zurück” betyder ”tillbaka”. När får gästen växel?'],
    'Gästen ber om notan (B). Personalen frågar hur de vill betala (D). Gästen svarar och lämnar pengar (A), och får växel (C).', 'Vilken replik svarar på ”Zusammen oder getrennt?”? När kan man få pengar tillbaka?'),
  V('Du vill äta frukost på caféet på en tisdag. Hur dags slutar de servera den?', 'Klockan 11',
    [['Klockan 14','Vad börjar man servera klockan 14?'],['Klockan 18','Det är när caféet stänger. Vilken tid hör ihop med ”Frühstück”?']],
    ['Vilken rad handlar om frukosten?','”Bis” betyder ”till” och ”ab” betyder ”från”. Vilket av orden står efter ”Frühstück”?'],
    '”Frühstück bis 11 Uhr” betyder ”Frukost till klockan 11”. ”Ruhetag” är dagen när caféet är stängt.', TYS('Café am Markt', 'Montag: Ruhetag', 'Dienstag bis Sonntag: 9 bis 18 Uhr', 'Frühstück bis 11 Uhr', 'Kuchen und Eis ab 14 Uhr')),
  S('Vilket verb saknas? Svaret är ett pris, och verbet börjar på k.', 'kostet', [],
    [['kosten','Den formen passar när det är flera saker. Hur många ”Limonade” frågar gästen om?'],['koste','Du är nära! Vilken bokstav saknas på slutet?'],['kostar','Så skriver man på svenska. Vilken ändelse har verb på tyska om en sak, till exempel ”der Kuchen heißt”?'],['kost','Du är nära! Vilka två bokstäver saknas på slutet?'],['macht','”Das macht” säger man om hela summan. Vilket verb använder man om en enda sak på menyn?']],
    ['Vad får gästen veta i svaret?','Ordet börjar på k och liknar svenskan. Om en enda sak slutar verbet på -t.'],
    '”Was kostet die Limonade?” betyder ”Vad kostar läsken?”. Man kan också fråga ”Wie viel …?”.', 'Ordet börjar på k. Vilken ändelse får verbet när det är en sak?', TYS(null, '—Was ___ die Limonade?', '—Zwei Euro neunzig.'))
];

const A3 = [
  E('En gäst har beställt två saker. Vilka två är det?', 'Tee und Nussgipfel',
    [['Apfelschorle und Gipfeli','Räkna 5.20 + 2.10. Blir det samma summa som du hör?'],['heisse Schokolade und Nussgipfel','Räkna 5.80 + 3.60. Blir det samma summa som du hör?']],
    ['Vilken summa hör du?','Skriv summan med siffror. Räkna sedan ihop priserna för varje förslag.'],
    '”Acht Franken zehn” är 8.10. 4.50 + 3.60 = 8.10. De andra blir 7.30 och 9.40.', { ...LUZERN, ...HOR('So, bitte schön. Das macht acht Franken zehn.') }),
  E('Det heter ”die Suppe”, ”der Kakao” och ”das Wasser”. Vilken beställning är rätt?', 'Ich nehme eine Suppe und einen Kakao.',
    [['Ich nehme eine Suppe und ein Kakao.','Soppan stämmer. Vad händer med der-ord efter ”ich nehme”?'],['Ich nehme einen Wasser und eine Suppe.','Soppan stämmer. Är ”Wasser” ett der-ord eller ett das-ord?']],
    ['Vilken artikel har varje sak?','Bara der-ord får ändelsen -en när man beställer. Vilket av orden är det här?'],
    'Der-ord får ”einen”: ”einen Kakao”. Die-ord får ”eine” och das-ord ”ein”: ”eine Suppe, ein Wasser”.'),
  S('Läs hela repliken. Vilket ord saknas: det som betyder ”med” eller det som betyder ”utan”?', 'ohne', [],
    [['mit','Då kommer löken med. Vad säger gästen i nästa mening?'],['ohna','Du är nära! Vilken vokal slutar ordet på?'],['nicht','Det betyder ”inte” och hör ihop med verbet. Vilket ord passar före en sak?'],['keine','Det betyder ”inga”. Gästen väljer mellan orden för ”med” och ”utan”. Vilket passar?'],['aus','Det betyder ofta ”från”. Vilket ord betyder ”utan”?']],
    ['Tycker gästen om lök? Titta på den sista meningen.','Motsatsen till ”mit” har fyra bokstäver och börjar på en vokal.'],
    '”Einen Salat ohne Zwiebeln” betyder ”En sallad utan lök”. Gästen säger ”Ich mag keine Zwiebeln”.', 'Läs den sista meningen. Vill gästen ha lök eller inte?', TYS(null, '—Einen Salat ___ Zwiebeln, bitte. Ich mag keine Zwiebeln.')),
  E('Pavel sitter på caféet i Graz och har skrivit en lapp. Vilken rad på menyn kan passa Pavel?', 'Palatschinken mit Marmelade',
    [['Nusskipferl','Det är sött. Men vad står det i mitten på raden?'],['Erdäpfelsuppe','Den har inga nötter. Men är den söt?']],
    ['Vilka två saker ska stämma?','”Etwas Süßes” är något sött. Stryk det som inte går för någon med nötallergi.'],
    '”Palatschinken” är tunna pannkakor. De är söta och på raden står inget om nötter. Pavel bör ändå berätta om sin allergi: ”Ich habe eine Nussallergie.”', MED(GRAZ, 'Pavel: Ich möchte etwas Süßes essen. Aber ich habe eine Nussallergie!')),
  V('Notan är på 9,20 €. Gästen lämnar 10 € och säger: ”Stimmt so.” Vad händer?', 'Personalen behåller 80 cent',
    [['Gästen får tillbaka 80 cent','Säger gästen något om att få pengar tillbaka? Vad betyder ”stimmt”?'],['Personalen räknar om notan','”Stimmt” betyder ”stämmer”. Är något fel då?']],
    ['Vad blir skillnaden mellan 9,20 och 10, och vem får den?','”Stimmt so” betyder ungefär ”det är jämnt så”.'],
    '”Stimmt so” säger man när personalen får behålla växeln som dricks, ”Trinkgeld”.'),
  V('Du hade tänkt beställa pannkakor. Vad betyder det du hör?', 'Du får välja något annat',
    [['Du får vänta en liten stund','Säger personalen något om att vänta? Vad betyder ”keine … mehr”?'],['Du får pannkakor med strudel','Vad kommer efter ”aber”? Är det ett tillägg eller ett annat förslag?']],
    ['Är det en god eller dålig nyhet? Vilket ord visar det?','”Leider” betyder ”tyvärr”. ”Keine … mehr” betyder ”inga … längre”.'],
    '”Heute haben wir leider keine Pfannkuchen mehr” betyder ”I dag har vi tyvärr inga pannkakor kvar”. Personalen föreslår äppelstrudel i stället.', HOR('Oh, heute haben wir leider keine Pfannkuchen mehr. Aber wir haben noch Apfelstrudel. Der ist warm!')),
  N('Tre vänner delar lika på notan. Hur många franc betalar var och en?', 6.6,
    [[19.8,'Det är hela notan. Hur många är de som delar?'],[3.6,'Hur många te beställer de?'],[10.8,'Hur många te och hur många kakor beställer de?']],
    ['Vad kostar hela beställningen?','Räkna först ut vad tre te kostar. Lägg till kakan och dela sedan på tre.'],
    '3 · 4.50 = 13.50. 13.50 + 6.30 = 19.80. Delat på tre blir det 6.60 franc. En franc är 100 ”Rappen”.', { ...MED(LUZERN, 'Dreimal Tee und einmal Käsekuchen mit drei Gabeln, bitte.'), instr:'Läs menyn. Skriv svaret som ett tal, till exempel 1,50.' }),
  S('En kompis har frågat: ”Was kostet die Brezel?” Nu gäller det två brezlar. Vilket ord saknas?', 'kosten', [],
    [['kostet','Den formen hör ihop med en enda sak. Hur många är det nu?'],['kostest','Den formen hör ihop med ”du”. Vad handlar frågan om?'],['koste','Du är nära! Vilken bokstav saknas på slutet när det är flera?'],['kostar','Så skriver man på svenska. Vilken ändelse har tyska verb när det är flera?']],
    ['Vad är skillnaden mellan kompisens fråga och den nya?','När det är flera saker har verbet samma form som i sin hela form.'],
    'En sak: ”Was kostet die Brezel?” Flera saker: ”Was kosten zwei Brezeln?” Verbet slutar på -en när det är flera.', 'Det är två brezlar nu. Vilken ändelse får verbet när det är flera?', TYS(null, 'Was ___ zwei Brezeln?')),
  V('Personalen frågar: ”Und was möchtet ihr trinken?” Vem pratar personalen troligen med?', 'Två ungdomar',
    [['En ensam ung gäst','Till en ung person säger man ”Was möchtest du?”. Vad visar ”ihr”?'],['En okänd äldre person','Då säger man ”Was möchten Sie?”. Vad visar ”ihr”?']],
    ['Tyskan har tre ord för ”du” och ”ni”. Vilket av dem står i frågan?','”Du” är en person, ”ihr” är flera som man säger ”du” till, och ”Sie” är artigt.'],
    '”Ihr” betyder ”ni” och används till flera personer som man säger ”du” till. Till vuxna gäster säger man oftast ”Was möchten Sie?”.')
];

omrade({
  arskurs:7, amne:'tyska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[7] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[3] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[1] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Im Café',
  forklaring:[
    'På ett café läser man [[die Speisekarte|die speisekarte]], menyn. Man beställer med ”[[Ich hätte gern|ich hätte gern]] …” eller ”Ich nehme …”. Der-ord får då ”einen”: ”der Salat – einen Salat”. Die-ord får ”eine” och das-ord ”ein”.',
    'I ett pris säger man ”Euro” där kommat står: 6,50 € är ”sechs Euro fünfzig”. I Schweiz betalar man med [[Franken|franken]].',
    'När du vill betala säger du ”Zahlen, bitte!”. Då kan du få frågan [[Zusammen oder getrennt?|zusammen oder getrennt?]]',
    'Orden är olika i olika länder. En liten fralla heter ”Brötchen” i stora delar av Tyskland och ”Semmel” i Österrike. Båda är rätt.'
  ],
  exempel:{ titel:'Exempel: Räkna ihop en nota', steg:[
    'Du hör: ”Ein Salat, sieben Euro zehn. Ein Eis, zwei Euro sechzig.”',
    'Skriv priserna med siffror: 7,10 och 2,60.',
    'Lägg ihop: 7,10 + 2,60 = 9,70.',
    'På tyska: ”Das macht neun Euro siebzig.”'
  ] },
  ord:{
    'die speisekarte':'menyn',
    'ich hätte gern':'jag skulle vilja ha, ett artigt sätt att beställa',
    'das macht':'det blir (om summan)',
    'zusammen oder getrennt?':'tillsammans eller var för sig?',
    'franken':'schweizerfranc, pengarna i Schweiz och Liechtenstein',
    'die rechnung':'notan, räkningen',
    'der kuchen':'kakan, tårtbiten',
    'die brezel':'brezeln, en salt kringla. I Bayern säger många ”Brezn”.',
    'die nuss':'nöten. Flera: ”die Nüsse”.',
    'die apfelschorle':'äppeljuice med bubbelvatten'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'de',
    uppgift:'Fyra påhittade vänner sitter på ett café, och en av dem beställer åt alla. Skriv vad den personen säger till personalen. Skriv på tyska, 4–6 meningar.',
    checklista:['Har du skrivit 4–6 meningar?','Börjar personen med en hälsning?','Använder personen ”ich hätte gern” eller ”wir nehmen”, och säger ”bitte”?','Finns det en fråga, till exempel om ett pris eller en allergi?'],
    exempel:'Guten Tag! Ich hätte gern einen …',
    modell:{
      1:'Guten Tag! Ich hätte gern einen Tee. Wir nehmen auch drei Brezeln, bitte. Was kostet das? Haben Sie auch Kuchen?',
      2:'Hallo! Wir nehmen zwei Kakao und zwei Wasser, bitte. Ich hätte auch gern ein Stück Apfelkuchen. Sind im Kuchen Nüsse? Mein Freund hat eine Nussallergie.',
      3:'Grüß Gott! Für mich eine Suppe und ein Wasser, bitte. Meine Freundin hätte gern einen Salat ohne Käse. Wir nehmen auch zweimal Palatschinken. Sind die Palatschinken mit Marmelade? Wir möchten bitte getrennt zahlen.'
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
/* N(fråga, rätt tal, [[fel tal, förklaring], …], [ledtrådar], lösning, tillägg): skriv enheten i frågan */
const N = (prompt, answer, wrongs, hints, solution, mer = {}) => () => numQ({ instr:'Skriv svaret som ett tal.', prompt, answer, wrongs, hints, solution, ...mer });
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak7-fraga-om-vagen';
/* Två påhittade kartor. Gatorna är breda ljusa streck och husen är rutor [namn, x, y, bredd, höjd].
   KARTA_A: man går uppåt. Gata åt vänster vid y 190, gata åt höger med trafikljus vid y 130 och en tvärgata överst vid y 60.
   KARTA_B: man går åt vänster på kartan. Tvärgata vid x 226, bron vid x 140 och tvärgata vid x 66.
   Vägarna är prövade i arbete/test-sprak/tyska7/vagar.mjs. */
const HUS = l => l.map(([n, x, y, b, h]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + b / 2}" y="${y + h / 2 + 5}" text-anchor="middle" lang="de" style="font-size:13px">${n}</text>`).join('');
/* GATOR: gator med tydlig kant. Alla kanter ritas först, så att korsningarna blir öppna. */
const GATOR = (...d) => { const v = (s, b) => d.map(p => `<path d="${p}" fill="none" ${s} stroke-width="${b}" stroke-linecap="round"/>`).join(''); return v('stroke="currentColor"', 17) + v('style="stroke:var(--t-bg,var(--n-tint))"', 14) + v('stroke="currentColor" stroke-opacity="0.22"', 14); };
const STJARNA = (x, y) => `<polygon points="${[...Array(10)].map((_, i) => { const r = i % 2 ? 4.5 : 10, v = i * Math.PI / 5; return `${(x + r * Math.sin(v)).toFixed(1)},${(y - r * Math.cos(v)).toFixed(1)}`; }).join(' ')}" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/>`;
const HUS_A = [['Bad', 14, 8, 80, 36], ['Kirche', 108, 8, 84, 36], ['Zoo', 206, 8, 80, 36], ['Park', 14, 76, 118, 40], ['Museum', 168, 76, 118, 40],
  ['Schule', 14, 142, 118, 34], ['Kino', 168, 144, 118, 34], ['Post', 14, 206, 118, 34], ['Hotel', 168, 206, 118, 34]];
const HUS_B = [['Zoo', 153, 12, 62, 40], ['Theater', 153, 64, 62, 40], ['Rathaus', 236, 64, 60, 40], ['Park', 4, 64, 48, 40], ['Markt', 80, 64, 46, 40],
  ['Bad', 4, 136, 48, 40], ['Bank', 80, 136, 46, 40], ['Café', 153, 136, 62, 40], ['Hotel', 236, 136, 60, 40], ['Kino', 80, 188, 46, 40], ['Museum', 153, 188, 62, 40]];
const KARTA_A = { instr:'Titta på kartan. Du börjar vid stjärnan och går åt pilens håll.', figure:`<svg viewBox="0 0 300 288" role="img" aria-label="En karta. Du börjar vid stjärnan längst ner och går uppåt på en gata. Först kommer Hotel på höger sida och en gata åt vänster. Vid den gatan ligger Post på den nedre sidan och Schule på den övre. Sedan kommer ett trafikljus, Ampel, och en gata åt höger. Vid den gatan ligger Museum på den övre sidan och Kino på den nedre. Gatan slutar vid en tvärgata. Rakt fram ligger Kirche, till vänster Bad och Park och till höger Zoo.">${GATOR('M150 262V60', 'M150 190H20', 'M150 130H280', 'M20 60H280')}${HUS(HUS_A)}<rect x="145" y="119" width="10" height="22" rx="3" style="fill:var(--t-bg,var(--n-tint))"/><rect x="145" y="119" width="10" height="22" rx="3" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor"/><circle cx="150" cy="125" r="2" fill="currentColor"/><circle cx="150" cy="130" r="2" fill="currentColor"/><circle cx="150" cy="135" r="2" fill="currentColor"/><text x="138" y="134" text-anchor="end" lang="de">Ampel</text><path d="M150 256V222M144 230L150 222L156 230" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(150, 270)}</svg>` };
const KARTA_B = { instr:'Titta på kartan. Du börjar vid stjärnan och går åt pilens håll.', figure:`<svg viewBox="0 0 300 240" role="img" aria-label="En karta. Du börjar vid stjärnan längst till höger och går åt vänster på kartan. Först korsar du en gata. Uppåt vid den gatan ligger Rathaus på kartans högra sida och Theater och sedan Zoo på den vänstra. Neråt ligger Hotel på kartans högra sida och Café och sedan Museum på den vänstra. Efter gatan går vägen på en bro, Brücke, över en flod. Efter bron korsar du en gata till. Uppåt vid den gatan ligger Markt på kartans högra sida och Park på den vänstra. Neråt ligger Bank och sedan Kino på kartans högra sida och Bad på den vänstra.">${GATOR('M276 120H14', 'M226 14V228', 'M66 60V228')}<path d="M131 34V110M149 34V110M131 130V232M149 130V232" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/><path d="M126 111H154M126 129H154" fill="none" stroke="currentColor" stroke-width="3"/>${HUS(HUS_B)}<text x="150" y="24" text-anchor="end" lang="de">Brücke</text><path d="M140 32V104M136 98L140 105L144 98" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M270 120H240M248 114L240 120L248 126" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(284, 120)}</svg>` };
const MED = (karta, ...rader) => ({ ...karta, figure: karta.figure + TYS(null, ...rader).figure });

const A1 = [
  E('Vilken plats beskriver personen?', 'die Schule',
    [['die Post','Den ligger vid rätt gata. Men på vilken sida har du den när du har svängt?'],['das Kino','Den ligger till höger på kartan. Åt vilket håll ska du svänga från stjärnan?']],
    ['Åt vilket håll svänger du, och vid vilken gata?','När du har svängt går du mot kartans vänstra kant. Vad är då på höger sida om dig?'],
    'Du tar den första gatan till vänster. Då ligger skolan till höger, ”rechts”, och posten till vänster, ”links”.', { ...KARTA_A, ...HOR('Geh geradeaus. Nimm die erste Straße links. Es ist auf der rechten Seite.') }),
  E('Någon förklarar vägen, men du hör inte. Vad säger du?', 'Wie bitte?',
    [['Bitte schön!','Så säger man när man ger något eller när någon tackar. Vad säger man för att få höra igen?'],['Wie geht’s?','Då frågar du hur personen mår. Vad vill du egentligen?']],
    ['Vad vill du att personen ska göra?','Ett av svaren är en kort, artig fråga som betyder ungefär ”förlåt, vad sa du?”.'],
    '”Wie bitte?” betyder ”Förlåt?” eller ”Vad sa du?”. Man kan också säga ”Noch einmal, bitte”, en gång till.'),
  E('Din kompis ska inte svänga alls. Vad säger du?', 'Geh geradeaus.',
    [['Geh nach rechts.','”Rechts” liknar ”rakt”, men vad betyder det?'],['Geh nach links.','Åt vilket håll är ”links”?']],
    ['Vilka av svaren betyder att man svänger?','”Links” och ”rechts” är två håll. Vad är kvar?'],
    '”Geradeaus” betyder ”rakt fram”. ”Rechts” betyder ”höger” och ”links” ”vänster”.'),
  S('Vilket ord saknas? Det betyder ”långt” (långt bort) och börjar på w.', 'weit', [],
    [['lang','Det används om hur lång en sak är eller hur länge något varar. Vilket ord säger man om avstånd?'],['wit','Du är nära! Två vokaler står i mitten. Vilka?'],['weiter','Du är nära! Det betyder ”längre bort” eller ”vidare”. Hur ser ordet ut utan ändelse?'],['wiet','Du är nära! I vilken ordning står de två vokalerna?'],['weg','Det betyder ”väg” eller ”bort”. Vad heter ”långt”?']],
    ['Tar det lång eller kort tid att gå till slottet?','Ordet har fyra bokstäver och är motsatsen till ”nah”.'],
    '”Ist es weit zum Schloss?” betyder ”Är det långt till slottet?”. ”Nein, nur zwei Minuten” betyder ”Nej, bara två minuter”.', 'Ordet börjar på w och har fyra bokstäver. Vad heter ”långt bort”?', TYS(null, '—Ist es ___ zum Schloss?', '—Nein, nur zwei Minuten zu Fuß.')),
  E('Du går rakt fram tills gatan tar slut. Vad har du framför dig?', 'die Kirche',
    [['der Zoo','Den ligger överst på kartan, men åt ena sidan. Vad ligger rakt fram?'],['das Museum','Det ligger vid gatan med trafikljuset. Var tar gatan från stjärnan slut?']],
    ['Var tar gatan från stjärnan slut?','Följ gatan med fingret förbi trafikljuset, ända upp. Vad ligger mitt framför dig?'],
    'Gatan slutar vid tvärgatan överst. Där ligger kyrkan: ”Die Kirche ist vor dir.”', KARTA_A),
  V('Var ska Elif och kompisen mötas?', 'Vid trafikljuset',
    [['Vid busshållplatsen','Den heter ”die Haltestelle”. Vilket ord står efter ”bis zur”?'],['Vid korsningen med kiosken','Står det något om en kiosk? Vilket ord står efter ”bis zur”?']],
    ['Vilket ord säger hur långt kompisen ska gå?','”Bis zur” betyder ”fram till”. ”Ich warte dort” betyder ”jag väntar där”.'],
    '”Bis zur Ampel” betyder ”fram till trafikljuset”. Där väntar Elif.', TYS(null, 'Geh vom Bahnhof bis zur Ampel. Ich warte dort. Elif')),
  V('Du har bråttom till arenan. Vad är bäst?', 'Att åka buss',
    [['Att gå','Hur många minuter tar det ”zu Fuß”?'],['Att cykla','Nämner personen cykel? Vilka två sätt hör du?']],
    ['Vilka två tider hör du?','”Zu Fuß” betyder ”till fots”. Vilket av sätten går fortast?'],
    'Till fots tar det tjugo minuter men med buss bara fem. ”Mit dem Bus” betyder ”med buss”.', HOR('Das Stadion? Zu Fuß sind es zwanzig Minuten. Mit dem Bus sind es nur fünf Minuten.')),
  E('En äldre person som du inte känner frågar om vägen. Vad säger du?', 'Gehen Sie geradeaus.',
    [['Geh geradeaus.','Så säger man till en kompis. Vilken form är artig?'],['Gehen du geradeaus.','Verbet är artigt. Men passar ”du” ihop med den formen?']],
    ['Säger man ”du” eller ”Sie” till en okänd vuxen?','I den artiga formen står verbet först och sedan det artiga ordet för ”du”.'],
    'Till en okänd vuxen säger man ”Gehen Sie …”, till en kompis ”Geh …”.'),
  L('Ordna samtalet på gatan.', ['—Danke! Tschüss!', '—Ja. Geh hier links, dann siehst du ihn.', '—Hallo! Gibt es hier einen Spielplatz?', '—Bitte. Viel Spaß!'], 'CBAD',
    ['Vilken replik är en fråga?','”Bitte” kan betyda ”varsågod”. Vad måste någon ha sagt precis före?'],
    'Någon frågar efter en lekplats (C) och får vägen (B). Personen tackar (A) och den andra svarar ”Bitte. Viel Spaß!”, varsågod och ha så kul (D).', 'Vilken replik svarar på frågan? Vad säger man när någon tackar?')
];

const A2 = [
  E('Vilken plats beskriver personen?', 'der Park',
    [['der Markt','Den ligger vid rätt gata. Men på vilken sida har du den när du har svängt?'],['das Bad','Det ligger vid rätt gata, men åt andra hållet. Vilket håll är ”rechts” när du kommer över bron?']],
    ['Vilken gata kommer direkt efter bron?','Du går åt vänster på kartan. Svänger du åt höger går du uppåt. Vad är då till vänster om dig?'],
    'Efter bron svänger du åt höger och går uppåt på kartan. Då är parken till vänster och marknaden till höger.', { ...KARTA_B, ...HOR('Geh über die Brücke. Nimm dann die erste Straße rechts. Es ist auf der linken Seite.') }),
  E('Det heter ”der Bahnhof”. Vad passar i luckan?', 'zum',
    [['zur','Det passar till die-ord, som ”zur Post”. Vilken artikel har ”Bahnhof”?'],['nach','Det används med städer och länder, som ”nach Wien”. Är stationen en stad?']],
    ['Vilken artikel har ordet efter luckan?','”Zu” och artikeln skrivs ihop. Der-ord och das-ord får samma form, die-ord en annan.'],
    '”Zu dem” blir ”zum”: ”zum Bahnhof”. ”Zu der” blir ”zur”: ”zur Post”.', TYS(null, 'Entschuldigung, wie komme ich ___ Bahnhof?')),
  E('Någon vill gå från stjärnan till biografen. Vilken beskrivning stämmer?', 'Geh bis zur Ampel und dann rechts. Es ist rechts.',
    [['Geh bis zur Ampel und dann rechts. Es ist links.','Svängen stämmer. Men vad har man på vänster sida när man har svängt?'],['Geh bis zur Ampel und dann links. Es ist rechts.','Åt vilket håll går gatan vid trafikljuset?']],
    ['Vid vilken gata ligger biografen, och åt vilket håll svänger man dit?','Tänk dig att du har svängt. Vad är till vänster och vad är till höger om dig nu?'],
    'Vid trafikljuset svänger man åt höger. Då ligger biografen till höger och museet till vänster.', KARTA_A),
  V('Vad gör Livia direkt efter resan med spårvagnen?', 'Går över bron',
    [['Ringer på dörren','Det kommer allra sist. Vad ska Livia göra före det?'],['Köper bröd i bageriet','Bageriet hjälper Livia att hitta. Står det att Livia ska handla?']],
    ['Vilket ord visar vad som händer sedan?','”Steig aus” betyder ”kliv av”. Vad står i meningen efter?'],
    '”Geh dann zu Fuß über die Brücke” betyder ”Gå sedan till fots över bron”. I Schweiz säger man ”das Tram”. I Tyskland säger många ”die Straßenbahn”.',
    TYS('Der Weg zu uns', 'Hallo Livia! Wir wohnen jetzt in der Schweiz. Nimm am Bahnhof das Tram und steig am Marktplatz aus. Geh dann zu Fuß über die Brücke. Unser Haus ist grün und steht neben einer kleinen Bäckerei. Klingle zweimal! Bis Samstag, Nino')),
  E('En okänd vuxen frågar dig. Vilket svar har rätt ton och rätt form?', 'Nehmen Sie die dritte Straße links.',
    [['Nimm die dritte Straße links.','Vägen är tydlig. Men passar formen till en okänd vuxen?'],['Nehmen du die dritte Straße links.','Verbet är artigt. Vilket ord hör ihop med det?']],
    ['Säger personen ”Entschuldige” eller ”Entschuldigen Sie”?','Svara med samma ton. Verb och ”du” eller ”Sie” ska passa ihop.'],
    '”Entschuldigen Sie” är artigt. Då svarar man ”Nehmen Sie …”. Till en kompis säger man ”Nimm …”.', TYS(null, '—Entschuldigen Sie, ich suche die Apotheke.', '—___')),
  S('Kompisen ska gå förbi den första gatan och svänga på gata nummer två. Vilket ordningstal saknas?', 'zweite', ['zwote', '2.', 'zweite Straße', 'nächste', 'nächste Straße'],
    [['andere','Det liknar svenska ”andra” men betyder ”en annan”. Vilket ord kommer efter ”erste” när man räknar gator?'],['zwei','Det är talet 2. Vilken ändelse får det när det är nummer två i ordningen?'],['zweiten','Du är nära! Titta på ändelsen i ”die erste”. Vilken blir det här?'],['zweit','Du är nära! Titta på ändelsen i ”die erste”. Vilken bokstav saknas?'],['dritte','Då går kompisen förbi två gator. Vilken gata kommer direkt efter den första?']],
    ['Vilken gata i ordningen är det?','Ta talet två och lägg till samma ändelse som i ”vier – vierte”.'],
    '”Nimm die zweite” betyder ”Ta den andra”. ”Erste, zweite, dritte” är första, andra, tredje. Tyska ”andere” betyder ”annan”. Man kan också säga ”Nimm die nächste”.', 'Gatan är nummer två. Hur blir talet två när det säger ordningen?', TYS(null, 'Nimm nicht die erste Straße. Nimm die ___!')),
  V('Du förklarar vägen för en turist. Vad vill turisten att du ska göra?', 'Prata saktare',
    [['Prata högre','Då hade turisten sagt ”lauter”. Vad betyder ”langsamer”?'],['Prata engelska','Nämner turisten engelska? Vilket språk hör du namnet på?']],
    ['Varför har turisten problem? Lyssna på den sista meningen.','”Langsam” betyder ”långsam”. Vad händer när man lägger till -er?'],
    '”Langsamer, bitte!” betyder ”Långsammare, tack!”. ”Ein bisschen Deutsch” är ”lite tyska”.', HOR('Langsamer, bitte! Ich spreche nur ein bisschen Deutsch.')),
  E('Vilken mening stämmer med kartan?', 'Das Theater ist neben dem Zoo.',
    [['Das Rathaus ist neben dem Markt.','”Neben” betyder ”bredvid”. Vad finns mellan de två platserna?'],['Das Bad ist gegenüber vom Hotel.','”Gegenüber von” betyder ”mittemot”. Vilken plats ligger på andra sidan gatan från hotellet?']],
    ['Vad betyder ”neben” och ”gegenüber”?','Kontrollera en mening i taget på kartan. Bredvid betyder att inget ligger emellan.'],
    'Teatern och djurparken ligger bredvid varandra, på samma sida av gatan. Hotellet ligger mittemot kaféet, inte badet.', { ...KARTA_B, instr:'Titta på kartan.' }),
  N('Hur många meter är det till hållplatsen? Skriv svaret med siffror.', 350,
    [[200,'Det är vägen fram till svängen. Hur långt är det efter svängen?'],[250,'”Hundertfünfzig” är 150, inte 50. Vad blir det tillsammans med 200?'],[150,'Det är bara den sista biten. Vad kommer före svängen?']],
    ['Hur många delar har vägen?','”Zweihundert” är 200. ”Noch” betyder ”till”, alltså mer. Lägg ihop delarna.'],
    '”Zweihundert” är 200 och ”hundertfünfzig” är 150. 200 + 150 = 350 meter. ”Die Haltestelle” är hållplatsen.', HOR('Geh zweihundert Meter geradeaus. Geh dann nach links. Von dort sind es noch hundertfünfzig Meter bis zur Haltestelle.'))
];

const A3 = [
  E('Vilken plats beskriver personen?', 'das Museum',
    [['das Café','Det ligger på rätt sida av rätt gata. Men vad betyder ”bis zum Ende”?'],['das Hotel','Det ligger vid rätt gata. Men på vilken sida är det när du har svängt?'],['der Zoo','Den ligger längst bort. Men åt vilket håll på kartan är vänster när du kommer från stjärnan?']],
    ['Du går åt vänster på kartan. Åt vilket håll på kartan svänger du då, om du svänger åt vänster?','Vrid kartan så att pilen pekar uppåt. Följ sedan vägen till slutet av gatan.'],
    'När du svänger åt vänster går du neråt på kartan. Till höger ligger först kaféet och sist museet. Hotellet ligger till vänster.', { ...KARTA_B, ...HOR('Nimm die erste Straße links. Geh bis zum Ende der Straße. Es ist auf der rechten Seite.') }),
  S('Titta på mönstret. Vilka två ord saknas i den artiga formen?', 'Fragen Sie', [],
    [['frag sie','Du är nära! Vilken ändelse har verbet i ”Fahren Sie”?'],['fragen','Verbet stämmer. Vilket ord kommer efter verbet i den artiga formen?'],['fragen du','Verbet stämmer. Vilket ord för ”du” är artigt?'],['fragt sie','Du är nära! Vilken ändelse har verbet i ”Fahren Sie”?'],['sie fragen','Orden stämmer. Men vad står först när man ger ett råd eller en uppmaning?']],
    ['Vad händer med ”Fahr” när det blir artigt?','Verbet får sin hela form, och sedan kommer det artiga ordet för ”du”.'],
    'Kompis: ”Frag die Fahrerin!” Artigt: ”Fragen Sie die Fahrerin!” ”Die Fahrerin” är föraren.', 'Jämför ”Fahr” och ”Fahren Sie”. Gör samma sak med ”Frag”.', TYS(null, 'du: Fahr mit dem Bus! Sie: Fahren Sie mit dem Bus!', 'du: Frag die Fahrerin! Sie: ___ die Fahrerin!')),
  E('Nu har du handlat på marknaden och går tillbaka över bron mot stjärnan. På vilken sida har du teatern?', 'links',
    [['rechts','Det stämmer när man kommer från stjärnan. Vad händer med höger och vänster när man går åt andra hållet?'],['geradeaus','Ligger teatern mitt på vägen eller vid sidan av den?']],
    ['Åt vilket håll på kartan går du nu?','Du går åt höger på kartan. Vad är då uppåt på kartan: din vänstra eller din högra sida?'],
    'Från bron mot stjärnan går du åt höger på kartan. Då är allt som ligger ovanför vägen på din vänstra sida: ”links”.', { ...KARTA_B, instr:'Titta på kartan.' }),
  E('En fråga kan byggas in i en annan fråga. Då hamnar verbet sist. Vilken fråga är rätt?', 'Wissen Sie, wo die Haltestelle ist?',
    [['Wissen Sie, wo ist die Haltestelle?','Så ser den korta frågan ut. Vad händer med ”ist” när ”Wissen Sie” står före?'],['Wissen Sie, die Haltestelle ist wo?','Orden stämmer. Vilket ord kommer direkt efter kommat?']],
    ['Vilket verb hör till delen efter kommat?','Efter kommat kommer först frågeordet, sedan platsen och allra sist verbet.'],
    '”Wo ist die Haltestelle?” blir ”Wissen Sie, wo die Haltestelle ist?”. Det betyder ”Vet du var hållplatsen är?” och låter artigare.'),
  E('Någon har skrivit en vägbeskrivning till en okänd vuxen. Ett av verben har fel form. Vilket?', 'geh',
    [['Fahren','Vilket ord står efter det? Är det artigt?'],['Nehmen','Vilket ord står efter det? Är det artigt?']],
    ['Vilka verb har ”Sie” efter sig?','Hela texten ska ha samma ton. Vilket verb står utan ”Sie”?'],
    'Det ska vara ”Dann gehen Sie nach rechts”. ”Geh” säger man bara till någon man säger ”du” till.', TYS(null, 'Fahren Sie mit dem Bus bis zum Rathaus. Dann geh nach rechts. Nehmen Sie dort die zweite Straße links.')),
  V('Hur ska personen ta sig till andra sidan floden?', 'Med båt',
    [['Till fots över bron','”Zu” kan betyda ”stängd”. Vad är det som är ”zu” i dag?'],['Med buss från rådhuset','Säger personen något om en buss? Vilket verb och vilket färdmedel hör du?']],
    ['Vad har hänt med bron?','”Leider” betyder ”tyvärr”. Vad föreslår personen i stället?'],
    '”Die Brücke ist heute leider zu” betyder ”Bron är tyvärr stängd i dag”. ”Das Boot kostet nichts”: båten kostar ingenting.', HOR('Die Brücke ist heute leider zu. Aber da unten fährt ein Boot auf die andere Seite. Das Boot kostet nichts.')),
  S('Det heter ”das Bad” och ”zum Bad”. Posten heter ”die Post”. Vilka två ord saknas i frågan om posten?', 'zur Post', ['zu der Post'],
    [['zum post','Det passar till der-ord och das-ord. Vad blir det med ett die-ord?'],['zu post','Du är nära! Artikeln saknas. Hur skrivs ”zu” och ”der” ihop?'],['nach post','”Nach” används med städer och länder. Vilket ord används med platser i staden?'],['zu die post','Tanken är rätt. Men efter ”zu” ändras ”die”. Vad blir det, och hur skrivs det ihop?'],['in die post','Då går man in i huset. Vilket ord finns i ”zum Bad”?']],
    ['Vilken artikel har platsen man letar efter?','”Zum” är hopsatt av ”zu” och ”dem”. Med ett die-ord är det ”zu” och ”der” som sätts ihop.'],
    '”Zu der” blir ”zur”: ”Wie komme ich zur Post?” ”Zu dem” blir ”zum”: ”zum Bad”.', 'Utgå från ”zum Bad”. Hur ändras det lilla ordet när det är ett die-ord?', TYS(null, '—Wie komme ich zum Bad?', '—Dort, links.', '—Und wie komme ich ___?')),
  L('Ordna vägbeskrivningen.', ['Geh an der Ampel nach rechts.', 'Klingle dort bei Familie Sommer.', 'Steig am Rathaus aus dem Bus.', 'Das dritte Haus nach der Ampel ist unser Haus.', 'Geh vom Rathaus geradeaus bis zur Ampel.'], 'CEADB',
    ['Var börjar vägen, och var slutar den?','Leta efter platser som nämns i två meningar, till exempel ”Rathaus” och ”Ampel”. Vad måste komma före?'],
    'Först kliver man av bussen vid rådhuset (C) och går till trafikljuset (E). Där går man åt höger (A) till det tredje huset (D). Sist ringer man på (B).', 'Vilken mening tar dig till trafikljuset? Vad kan du göra först när du är där?'),
  E('Du står vid kyrkan och går ner mot stjärnan. Hur kommer du till biografen?', 'An der Ampel links. Das Kino ist rechts.',
    [['An der Ampel rechts. Das Kino ist rechts.','Det passar den som kommer från stjärnan. Åt vilket håll svänger man från kyrkan?'],['An der Ampel links. Das Kino ist links.','Svängen stämmer. Tänk dig att du har svängt: vad ligger på vänster sida?']],
    ['Du går neråt på kartan. Åt vilket håll på kartan är din vänstra hand?','Vrid kartan så att kyrkan är längst ner. Följ sedan vägen med fingret.'],
    'När du går neråt är kartans högra sida din vänstra. Du svänger åt vänster vid trafikljuset och har biografen till höger.', { ...KARTA_A, instr:'Titta på kartan.' })
];

omrade({
  arskurs:7, amne:'tyska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:1, uppgift:A1[4] },
    { del:DEL, spar:2, uppgift:A2[1] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[3] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Wo ist …?',
  forklaring:[
    'Du frågar om vägen med ”Entschuldigung, wo ist das Theater?” eller ”Wie komme ich zum Theater?”. Der-ord och das-ord får [[zum]], die-ord får [[zur]]: ”zum Markt, zur Schule”.',
    'I svaret hör du ofta [[geradeaus]] (rakt fram), [[links]] och [[rechts]]. ”Bis zur [[Ampel|die ampel]]” betyder ”fram till trafikljuset”. Vänster och höger räknas från den som går.',
    'Till en kompis säger man ”Geh …” och ”Nimm …”. Till en vuxen man inte känner säger man ”Gehen Sie …” och ”Nehmen Sie …”.',
    'Förstår du inte? Säg ”Wie bitte?”, ”Noch einmal, bitte” eller ”Langsamer, bitte”.'
  ],
  exempel:{ titel:'Exempel: Följ en vägbeskrivning', steg:[
    'Du frågar: ”Entschuldigung, wie komme ich zur Bibliothek?”',
    'Du får svaret: ”Geh über die Kreuzung. Nimm dann die vierte Straße rechts. Die Bibliothek ist links.”',
    'Gå över korsningen. Räkna gatorna på höger sida: gå förbi tre och sväng vid den fjärde.',
    'Titta åt vänster när du har svängt. Det är din vänstra sida som gäller, inte kartans.'
  ] },
  ord:{
    'geradeaus':'rakt fram',
    'links':'vänster, till vänster',
    'rechts':'höger, till höger',
    'die ampel':'trafikljuset',
    'die kreuzung':'korsningen',
    'die brücke':'bron',
    'zum':'till, före der-ord och das-ord (”zu” + ”dem”)',
    'zur':'till, före die-ord (”zu” + ”der”)',
    'neben':'bredvid',
    'gegenüber von':'mittemot'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'de',
    uppgift:'Ett påhittat museum skriver på sin hemsida hur besökarna hittar dit från stationen. Skriv texten på tyska, 4–6 meningar. Använd den artiga formen med ”Sie” och ingen riktig adress.',
    checklista:['Har du skrivit 4–6 meningar?','Använder du ”Sie” hela vägen, till exempel ”Gehen Sie”?','Finns det minst två riktningar, till exempel ”geradeaus” eller ”links”?','Står det var museet ligger, till exempel bredvid något?'],
    exempel:'Willkommen im Uhrenmuseum! Gehen Sie vom Bahnhof …',
    modell:{
      1:'Willkommen! Gehen Sie vom Bahnhof geradeaus. Dann gehen Sie nach links. Das Museum ist rechts. Es ist neben dem Park.',
      2:'Willkommen im Käsemuseum! Gehen Sie vom Bahnhof geradeaus bis zur Ampel. Nehmen Sie dort die erste Straße rechts. Gehen Sie über die Brücke. Das Museum ist neben dem Park.',
      3:'Liebe Gäste, so finden Sie das Uhrenmuseum: Gehen Sie vom Bahnhof immer geradeaus bis zur Kirche. Nehmen Sie dann die zweite Straße links und gehen Sie über die Kreuzung. Das Museum steht gegenüber vom Theater, neben einem kleinen Café. Es ist nicht weit, nur zehn Minuten zu Fuß. Haben Sie Fragen? Fragen Sie im Bahnhof!'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
