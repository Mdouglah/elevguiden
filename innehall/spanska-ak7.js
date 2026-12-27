/* ==========================================================
   ELEVGUIDEN – SPANSKA ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (spanska åk 7) === */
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

const DEL = 'spanska-ak7-min-vardag';
/* En klocka med visare: KLOCKA(9, 30). Minuterna 0, 15, 30 eller 45. Korta visaren: 30° per timme + 0,5° per minut, långa: 6° per minut */
const KLOCKA = (tim, min) => {
  const p = (grader, r) => [(150 + r * Math.sin(grader * Math.PI / 180)).toFixed(1), (100 - r * Math.cos(grader * Math.PI / 180)).toFixed(1)];
  const visare = (grader, r, w) => { const [x, y] = p(grader, r); return `<line x1="150" y1="100" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`; };
  let siffror = '';
  for (let i = 1; i <= 12; i++) { const [x, y] = p(i * 30, 74); siffror += `<text x="${x}" y="${(+y + 5).toFixed(1)}" text-anchor="middle">${i}</text>`; }
  const nasta = tim % 12 + 1, kort = { 0:`på ${tim}`, 15:`en bit efter ${tim}`, 30:`mitt emellan ${tim} och ${nasta}`, 45:`en bit före ${nasta}` }[min];
  return { instr:'Titta på klockan.', figure:`<svg viewBox="0 0 300 200" role="img" aria-label="En klocka. Den korta visaren pekar ${kort}. Den långa visaren pekar på ${min / 5 || 12}."><circle cx="150" cy="100" r="90" fill="none" stroke="currentColor" stroke-width="3"/>${siffror}${visare(tim * 30 + min / 2, 38, 6)}${visare(min * 6, 58, 3)}<circle cx="150" cy="100" r="5" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/></svg>` };
};

const A1 = [
  E('Någon frågar vad klockan är. Vad svarar du?', 'Son las dos.',
    [['Es las dos.','Talet stämmer. Men är ”las dos” en timme eller flera?'],['Son las doce.','Den långa visaren pekar på 12. Vilken visare berättar timmen?']],
    ['Vilken visare visar timmen?','Från två och uppåt är det flera timmar. Då används ”son”.'],
    'Den korta visaren pekar på 2 och den långa på 12. Klockan är två: ”Son las dos.”', KLOCKA(2, 0)),
  V('När börjar lektionen i teckning?', '6.30',
    [['5.30','Så blir det om man tänker på svenska ”halv sex”. Räknar spanskan från timmen som har varit eller den som kommer?'],['6.15','Timmen stämmer. Är ”media” en kvart eller en halvtimme?']],
    ['Vilken timme hör du?','”Y media” betyder ”och en halv”. Lägg en halvtimme till timmen.'],
    '”Las seis y media” är 6.30, alltså halv sju på svenska.', HOR('¡Hola, Rocío! La clase de dibujo empieza a las seis y media.')),
  V('Abel har skrivit ett meddelande. Vilken tid på söndagen är Abel redan uppe?', '11.30',
    [['10.30','När går Abel upp? Är 10.30 före eller efter den tiden?'],['10.00','”Diez” är tio. Vilket tal står i meddelandet?']],
    ['Vad betyder ”me levanto”?','”Once” är 11. Vilken av tiderna kommer efter det?'],
    'Abel går upp klockan elva på söndagar. Klockan 11.30 är Abel alltså uppe.', ESP('Abel', 'Los domingos me levanto a las once. ¡Me encanta dormir!')),
  S('Klockan är 4.15. Vilket ord saknas?', 'cuarto', ['quince'],
    [['cuatro','Du är nära! ”Cuatro” är 4. Vad heter en fjärdedel av en timme?'],['media','Det är en halvtimme. Hur många minuter är det här?'],['cuarta','Du är nära! Vilken bokstav slutar ordet på?'],['15','Tiden stämmer. Vilket ord liknar det svenska ”kvart”?']],
    ['Hur mycket har gått efter klockan fyra?','Ordet liknar det svenska ordet för 15 minuter och börjar på cu-.'],
    '4.15 är en kvart över fyra: ”Son las cuatro y cuarto.” Man kan också säga ”las cuatro y quince”.', 'Hur många minuter har gått? Vilket spanskt ord liknar ”kvart”?', ESP(null, 'Son las cuatro y ___.')),
  E('Klockan är 1.00. Någon frågar vad klockan är. Vad svarar du?', 'Es la una.',
    [['Son las una.','”Son” och ”las” används om flera timmar. Hur många timmar är ”una”?'],['A la una.','Det svarar på när något händer. Vad frågar personen om?']],
    ['Är ett en timme eller flera?','Alla andra timmar har ”son las”. Vid ett är det bara en timme, så båda orden ändras.'],
    'Bara vid ett säger man ”Es la una”. Från två till tolv säger man ”Son las …”.', ESP(null, '—Perdona, ¿qué hora es?')),
  E('Eloy är trött och går till sin säng. Vad säger Eloy?', 'Me acuesto.',
    [['Me levanto.','Det gör man på morgonen. Är Eloy på väg upp eller ner?'],['Me ducho.','Då behövs vatten. Vart är Eloy på väg?']],
    ['Är det början eller slutet på Eloys dag?','Två av svaren gör många på morgonen. Vilket är kvar?'],
    '”Me acuesto” betyder ”jag lägger mig”.'),
  S('Vilket ord saknas? Det betyder ”jag äter frukost” och börjar på d.', 'desayuno', ['yo desayuno'],
    [['desayuna','Så säger man om någon annan. Vilken ändelse hör ihop med ”jag”?'],['desayunar','Det betyder ”att äta frukost”. Vilken ändelse hör ihop med ”jag”?'],['desayunas','Det betyder ”du äter frukost”. Vilken ändelse hör ihop med ”jag”?'],['despierto','Det handlar om att vakna. Vad heter det man gör med brödet?']],
    ['Vilken måltid äter man på morgonen?','När man berättar om sig själv slutar många verb på -o. Det här har åtta bokstäver.'],
    '”Desayuno pan con tomate” betyder ”Jag äter bröd med tomat till frukost”.', 'Ordet börjar på d och slutar på -o. Vad heter ”jag äter frukost”?', ESP(null, 'Por la mañana ___ pan con tomate a las ocho.')),
  L('Ordna dagen. Börja med morgonen.', ['Ceno a las nueve.', 'Me levanto a las siete.', 'Vuelvo a casa a las cuatro.', 'Como a las dos.'], 'BDCA',
    ['Vad gör man allra först på dagen?','”Como” betyder ”jag äter” och är ofta lunch. ”Ceno” är kvällens måltid.'],
    'Först går personen upp (B), äter lunch klockan två (D), går hem klockan fyra (C) och äter middag klockan nio (A).', 'Vilken måltid är på kvällen? Vad händer mellan lunchen och den?'),
  V('Vad gör personen klockan åtta på kvällen?', 'Äter middag',
    [['Gör läxor','Det gör personen på eftermiddagen. Vad hör du efter ”a las ocho”?'],['Lagar middag','Säger personen ”cocino” eller ”ceno”?']],
    ['Vilket verb hör du efter ”a las ocho”?','”Ceno” hör ihop med ”la cena”, kvällens måltid.'],
    '”A las ocho ceno con mi abuelo” betyder ”Klockan åtta äter jag middag med min morfar eller farfar”.', HOR('Por la tarde hago los deberes. A las ocho ceno con mi abuelo.'))
];

const A2 = [
  E('Någon frågar vad klockan är. Vad svarar du?', 'Son las nueve y media.',
    [['Son las diez y media.','Så blir det om man tänker på svenska ”halv tio”. Vilken timme har den korta visaren redan passerat?'],['Son las nueve y cuarto.','Timmen stämmer. Var pekar den långa visaren när det är en kvart över?']],
    ['Vilken timme har varit?','Säg timmen som har varit och lägg till en halvtimme.'],
    'Klockan är 9.30, halv tio på svenska. På spanska säger man nio och en halv: ”las nueve y media”.', KLOCKA(9, 30)),
  S('Klockan är 10.45. Vilka två ord saknas?', 'menos cuarto', ['menos quince'],
    [['y cuarto','Då är klockan 11.15. Är klockan före eller efter elva?'],['menos cuatro','Du är nära! ”Cuatro” är 4. Vad heter en kvart?'],['y tres cuartos','Så säger man inte om klockan 10.45. Hur långt är det kvar till elva?'],['menos media','Hur många minuter är det kvar till elva: 15 eller 30?']],
    ['Är klockan före eller efter elva?','Första ordet betyder ”minus” och det andra ”en kvart”.'],
    '10.45 är en kvart före elva: ”Son las once menos cuarto.”', 'Hur många minuter är det kvar till elva? Första ordet betyder ”minus”.', ESP(null, 'Son las once ___.')),
  E('Vad passar i luckan?', 'A las',
    [['Son las','Så säger man vad klockan är just nu. Vad frågar personen om?'],['En las','”En” passar till exempel före en plats. Vilket ord börjar frågan med?']],
    ['Frågar personen vad klockan är, eller när något händer?','Titta på frågans första ord. Samma ord kommer tillbaka i svaret.'],
    '”¿A qué hora …?” frågar när något händer. Då svarar man ”A las nueve”.', ESP(null, '—¿A qué hora cenas?', '—___ nueve.')),
  V('Hur lång tid har Lidia mellan skolan och träningen?', '45 minuter',
    [['30 minuter','Slutar skolan ”y media” eller ”y cuarto”?'],['15 minuter','Så många minuter efter fem slutar skolan. Hur långt är det till sex?']],
    ['Vilka två tider hör du?','Skriv tiderna med siffror. ”Y cuarto” är en kvart över.'],
    'Lidia går från skolan 5.15 och tränar 6.00. Det är 45 minuter emellan.', HOR('Soy Lidia. Los martes salgo del colegio a las cinco y cuarto. A las seis entreno en el parque.')),
  V('Var är Kike troligen klockan ett på lördagen?', 'Vid poolen',
    [['Hemma vid frukosten','När äter Kike frukost? Vad händer efter det?'],['Hemma med gitarren','Gitarren hör ihop med ”por la tarde”. Vart går Kike före det?']],
    ['Vilken tid i texten ligger närmast klockan ett?','”A las doce y media” är 12.30. Vart går Kike då?'],
    'Kike går till ”la piscina”, poolen, klockan 12.30. Klockan ett är Kike troligen kvar där.',
    ESP('El sábado de Kike', 'Vivo en Cartagena, en Colombia. Los sábados desayuno a las diez con mi madre y su novia.', 'A las doce y media voy a la piscina con mi prima. Por la tarde leo o toco la guitarra. Ceno a las ocho y me acuesto a las once.')),
  E('Du pratar med en kompis om kompisens morgon. Hur säger du ”Du går upp klockan sju”?', 'Te levantas a las siete.',
    [['Me levantas a las siete.','Verbet har rätt ändelse. Men vilket litet ord hör ihop med ”du”?'],['Te levanto a las siete.','Det lilla ordet stämmer. Men vilken ändelse hör ihop med ”du”?']],
    ['Vem handlar meningen om?','Två saker ska passa ihop: det lilla ordet och ändelsen. ”Jag” har ”me” och -o.'],
    'Till ”du” hör både ”te” och ändelsen -as: ”Te levantas a las siete.”'),
  S('Mina berättar om sin bror. Skriv de två orden som saknas. De betyder ”lägger sig”.', 'se acuesta', ['se va a dormir', 'se va a la cama', 'mi hermano se acuesta'],
    [['me acuesto','Så säger Mina om sig själv. Vilka två delar ändras när det är brodern?'],['acuesta','Verbet stämmer. Vilket litet ord behövs före?'],['se acosta','Du är nära! Vokalen i mitten är densamma som i ”me acuesto”. Hur blir det?'],['se acuesto','Du är nära! Vilken ändelse har verbet när det handlar om någon annan?'],['te acuestas','Så säger man till ”du”. Vem handlar meningen om?'],['se levanta','Det betyder ”går upp”. Vad gör brodern på kvällen?']],
    ['Hur säger man ”jag lägger mig”? Vad ändras när det är någon annan?','”Me” byts mot ”se” och verbet slutar på -a i stället för -o.'],
    '”Jag” har ”me” och -o. Om någon annan säger man ”se” och -a: ”Mi hermano se acuesta a las diez.”', 'Utgå från ”me acuesto”. Vad händer med ”me” och med ändelsen?', ESP(null, 'Es de noche. Mi hermano ___ a las diez.')),
  N('Hur många minuter är det kvar tills bussen går?', 20,
    [[10,'Så många minuter har gått efter åtta. När går bussen?'],[30,'Så många minuter efter åtta går bussen. Vad är klockan nu?'],[50,'”Las ocho y media” är 8.30, inte 9.00. Hur långt är det då från 8.10?']],
    ['Vilka två tider hör du?','”Y media” är 30 minuter efter timmen. ”Y diez” är 10 minuter efter.'],
    'Bussen går 8.30 och klockan är 8.10. Det är 20 minuter kvar.', HOR('El autobús sale a las ocho y media. Ahora son las ocho y diez.')),
  V('I Peru, Colombia och flera andra länder i Latinamerika säger många ”un cuarto para las ocho”. Vilken tid är det?', '7.45',
    [['8.15','Då har klockan passerat åtta. ”Para” visar vart man är på väg. Är det före eller efter?'],['8.45','Hur långt är det kvar till åtta? Kan klockan då vara mer än åtta?']],
    ['Vad betyder ”un cuarto”?','Ordagrant är det ungefär ”en kvart till åtta”. Hur mycket är kvar till åtta?'],
    'Det är en kvart kvar till åtta, alltså 7.45. I Spanien säger man det med ordet ”menos”.')
];

const A3 = [
  V('Klockan visar när Greta kommer till bion. Filmen börjar ”a las siete y cuarto”. Hur länge ska Greta vänta?', '30 minuter',
    [['15 minuter','Är det 15 minuter till sju, eller till filmen?'],['60 minuter','Skriv båda tiderna med siffror. Är klockan 6.15 eller 6.45?']],
    ['Vad är klockan när Greta kommer?','Den långa visaren på 9 betyder en kvart före. Räkna först till hel timme och sedan till filmen.'],
    'Klockan är 6.45 och filmen börjar 7.15. Det är 15 + 15 = 30 minuter.', KLOCKA(6, 45)),
  E('Axel vill träffa en kompis från Peru klockan halv sju. Axel skriver: ”A las siete y media.” Vad skulle Axel ha skrivit?', 'A las seis y media.',
    [['A las siete menos cuarto.','Då blir det 6.45. Vad är halv sju med siffror?'],['A las siete menos media.','Tanken är rätt, men så säger man inte på spanska. Vilken timme räknar man från?']],
    ['Vad är halv sju med siffror?','På svenska säger man timmen som kommer. Vilken timme säger man på spanska?'],
    'Halv sju är 6.30, alltså sex och en halv: ”las seis y media”. ”Las siete y media” är 7.30, så kompisen hade kommit en timme senare.'),
  V('Vad kan man säga om personens dag?', 'Personen sover på dagen',
    [['Personen sover på natten','När går personen och lägger sig? Är det morgon eller kväll?'],['Personen arbetar på dagen','Vad hör du efter ”trabajo”?']],
    ['Vilka tider hör till morgonen och vilka hör till kvällen?','”De la tarde” och ”de la mañana” visar vilken del av dagen det är.'],
    'Personen arbetar ”por la noche” och lägger sig ”a las nueve de la mañana”. Då sover personen på dagen.', HOR('Trabajo en un hospital por la noche. Me levanto a las cinco de la tarde. Me acuesto a las nueve de la mañana.')),
  V('Vem har längst tid mellan lunchen och middagen?', 'Maite',
    [['Fabio','Hur många timmar går från ett till sju? Jämför med Maite.'],['Det är lika länge','Räkna timmarna för var och en. Blir det samma tal?']],
    ['Vilket ord visar lunchen och vilket visar middagen?','”Como” är lunchen här och ”ceno” middagen. Räkna timmarna för var och en.'],
    'Maite äter 14.30 och 21.30, alltså 7 timmar emellan. Fabio äter 13.00 och 19.00, alltså 6 timmar.',
    ESP('Dos personas', 'Maite (Bilbao): Como a las dos y media y ceno a las nueve y media.', 'Fabio (Lima): Como a la una y ceno a las siete.')),
  S('Vilka tre ord saknas i frågan? Svaret visar vad personen undrar.', 'A qué hora', ['y a qué hora', 'y tú a qué hora'],
    [['cuándo','Det betyder ”när” och passar också, men det är ett ord. Hur frågar man med tre ord om ett klockslag?'],['qué hora','Du är nära! Vilket litet ord börjar svaret med? Det behövs i frågan också.'],['qué hora es','Då frågar man vad klockan är nu. Vad svarar personen på?'],['a qué','Du är nära! Vilket ord betyder ”timme” eller ”klockslag”?']],
    ['Är svaret en tid, en plats eller en person?','Svaret börjar med ”a”. Frågan börjar med samma ord. Sedan kommer orden för ”vilken” och ”timme”.'],
    '”¿A qué hora te acuestas?” betyder ”Vilken tid lägger du dig?”.', 'Svaret är ett klockslag. Hur frågar man ”vilken tid” på spanska, med tre ord?', ESP(null, '—¿___ te acuestas?', '—A las diez y media.')),
  E('”Me visto” betyder ”jag klär på mig” och ”te vistes” betyder ”du klär på dig”. Vad passar i luckan?', 'se viste',
    [['me viste','Verbet passar till Paloma. Men vilket litet ord hör ihop med någon annan än ”jag” och ”du”?'],['se vistes','Det lilla ordet stämmer. Men -s på slutet hör ihop med ”du”. Vilken form är kvar?']],
    ['Vem handlar meningen om: jag, du eller någon annan?','Jämför med ”me levanto – te levantas – se levanta”. Vad händer med -s?'],
    '”Paloma se viste” betyder ”Paloma klär på sig”. ”Se” hör ihop med någon annan, och verbet har inget -s.', ESP(null, 'Paloma se ducha y después ___ muy rápido.')),
  L('Gör en text om en dag. Titta på orden som visar ordningen.', ['Después me ducho y desayuno.', 'Al final del día me acuesto.', 'Primero me levanto a las seis y cuarto.', 'A las siete salgo de casa.'], 'CADB',
    ['Vilket ord visar början och vilka ord visar slutet?','”Primero” betyder ”först” och ”después” betyder ”efter det”. Var är personen när man duschar?'],
    'Först går personen upp 6.15 (C). Efter det kommer dusch och frukost (A), sedan går personen hemifrån 7.00 (D) och till sist är det läggdags (B).', 'Vad betyder ”primero” och ”al final del día”? Kan man duscha hemma när man har gått?'),
  V('Hur dags tränar Gema i dag?', '17.30',
    [['16.30','Det är Gemas vanliga tid. Vad säger Gema efter ”pero hoy”?'],['15.30','Betyder ”más tarde” tidigare eller senare?']],
    ['När tränar Gema i vanliga fall, och vad är annorlunda i dag?','”Más tarde” betyder ”senare”. Hur mycket senare?'],
    'Den vanliga tiden är 16.30. I dag är det ”una hora más tarde”, en timme senare: 17.30.', HOR('Hola, soy Gema. Normalmente entreno a las cuatro y media de la tarde. Pero hoy entreno una hora más tarde. ¿Vienes?')),
  S('Elsa vaknar klockan sex, och det gör du också i den här uppgiften. Skriv de två orden som saknas.', 'Me despierto', ['yo me despierto'],
    [['me despierta','Det lilla ordet stämmer. Vilken ändelse hör ihop med ”jag”?'],['despierto','Verbet stämmer. Vilket litet ord behövs före när det är ”jag”?'],['se despierto','Du är nära! Vilket litet ord hör ihop med ”jag”?'],['me desperto','Du är nära! Vokalerna i mitten är desamma som hos Elsa. Hur blir det då?'],['me levanto','Det betyder ”jag går upp”. Vilket verb används om Elsa?']],
    ['Vad ändras när man byter från ”Elsa” till ”jag”?','Både det lilla ordet och ändelsen byts, men mitten av verbet är densamma.'],
    '”Se” byts mot ”me” och -a mot -o: ”Me despierto a las seis.”', 'Utgå från det som står om Elsa. Vilka två saker ändras när det är ”jag”?', ESP(null, 'Elsa se despierta a las seis.', 'Yo también: ___ a las seis.'))
];

omrade({
  arskurs:7, amne:'spanska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[5] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[5] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[8] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: Mi día',
  forklaring:[
    '”¿Qué hora es?” betyder ”Vad är klockan?”. Man svarar ”Son las tres” eller ”Es la una”. Bara vid ett säger man ”es la”.',
    '[[Y cuarto|y cuarto]] är kvart över, [[y media]] är en halvtimme över och [[menos cuarto]] är kvart i. Se upp: ”las siete y media” är 7.30, alltså halv åtta på svenska. Man räknar från timmen som har varit.',
    'När något händer säger man ”a las”: ”Como a las dos.” Vid ett säger man ”a la una”.',
    'Många ord om vardagen har ett litet ord före verbet. Det ändras efter personen: [[me levanto]] (jag), ”te levantas” (du), ”se levanta” (någon annan).'
  ],
  exempel:{ titel:'Exempel: Säg 5.30 på spanska', steg:[
    'Klockan är 5.30. På svenska säger man ”halv sex”.',
    'Vilken timme har varit? Fem: ”las cinco”.',
    'Lägg till en halvtimme: ”las cinco y media”.',
    'Vad är klockan? ”Son las cinco y media.” När händer det? ”Entreno a las cinco y media.”'
  ] },
  ord:{
    'y cuarto':'kvart över',
    'y media':'halv, en halvtimme över timmen',
    'menos cuarto':'kvart i. I flera länder säger man ”un cuarto para las …”.',
    'me levanto':'jag går upp',
    'me acuesto':'jag lägger mig',
    'me ducho':'jag duschar',
    'como':'jag äter. I Spanien ofta om lunchen.',
    'ceno':'jag äter middag, på kvällen',
    'los deberes':'läxan. I många länder säger man ”la tarea”.',
    'vuelvo a casa':'jag går hem, jag kommer hem'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'es',
    uppgift:'Hitta på en person med en ovanlig dag, till exempel någon som bor på en båt eller i en rymdstation. Skriv om dagen på spanska, 4–6 meningar. Skriv i jag-form. Allt ska vara påhittat.',
    checklista:['Har du skrivit 4–6 meningar?','Finns det minst tre klockslag?','Har du använt minst ett verb med ”me”, till exempel ”me levanto”?','Kommer sakerna i rätt ordning?'],
    exempel:'Soy astronauta. Me levanto a las …',
    modell:{
      1:'Soy panadera. Me levanto a las tres. Empiezo el trabajo a las cuatro. Como a las doce. Me acuesto a las siete.',
      2:'Soy astronauta y vivo en una estación espacial. Me levanto a las seis y desayuno sopa. A las ocho y media limpio las ventanas. Por la tarde escribo mensajes a la Tierra. Me acuesto a las diez menos cuarto.',
      3:'Me llamo Telmo y trabajo en un faro, en una isla pequeña. Me levanto a las cinco menos cuarto y me ducho con agua fría. A las seis desayuno y miro el mar. Por la mañana cuento los barcos y escribo los números. A las siete y media de la tarde ceno pescado con arroz. Leo un poco y me acuesto a las diez.'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (spanska åk 7) === */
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

const DEL = 'spanska-ak7-lasa-en-meny';
/* En meny på spanska: tabell med spansk röst och en rad som förklarar bokstäverna */
const MENY = (titel, pris, rader) => ({ figure: TABELL(titel, ['La carta', 'Letras', pris], rader).figure.replace('class="lastext"', 'class="lastext" lang="es"')
  + ESP(null, 'V = vegetariano, G = gluten, L = leche, F = frutos secos').figure });
const CADIZ = MENY('Café Las Olas, Cádiz', 'Euros', [
  ['té', '–', '1,30'], ['zumo de manzana', '–', '2,40'], ['batido de plátano', 'L', '2,90'], ['bocadillo de tortilla', 'G V', '3,60'],
  ['ensalada de arroz', 'V', '4,20'], ['tarta de chocolate', 'G L V', '3,10'], ['galleta de nuez', 'G F V', '1,20']]);
const QUITO = MENY('Café del Volcán, Quito', 'Dólares', [
  ['jugo de mora', '–', '2,25'], ['chocolate caliente', 'L', '2,00'], ['pan de yuca', 'L V', '0,75'], ['empanada de carne', 'G', '1,80'],
  ['humita con queso', 'L V', '1,75'], ['sopa de papa', 'L V', '3,50']]);

const MED = (meny, rad) => ({ ...meny, figure: meny.figure + ESP(null, rad).figure });

const A1 = [
  V('Hur mycket kostar det?', '4,10 €',
    [['14,10 €','14 heter ”catorce”. Vilket tal hör du före ”euros”?'],['4,02 €','2 heter ”dos”. Vilket tal hör du efter ”con”?']],
    ['Vilket tal kommer före ”euros” och vilket kommer efter ”con”?','”Con” står där kommat står i priset. Efter det kommer centen.'],
    '”Cuatro euros con diez” är 4 euro och 10 cent: 4,10 €.', HOR('Un té y un pastel. Son cuatro euros con diez, por favor.')),
  E('Du vill ha ett te. Vad säger du till den som serverar?', 'Quiero un té, por favor.',
    [['¿Cuánto cuesta el té verde?','Då får du veta priset. Hur säger du att du vill ha teet?'],['Aquí tiene su té, señora.','Så säger den som serverar. Vem är du i samtalet?']],
    ['Är du gästen eller den som serverar?','Ett av svaren har ordet för ”jag vill ha”.'],
    '”Quiero un té, por favor” betyder ”Jag vill ha ett te, tack”. Man kan också säga ”Para mí, un té, por favor”.'),
  V('Vad kostar en milkshake med banan?', '2,90 €',
    [['2,40 €','Den raden är en juice med äpple. Vilken rad är också en dryck, men med banan?'],['3,10 €','Den raden är något sött att äta. Vilka rader är drycker?']],
    ['Vilka rader på menyn är drycker?','”Batido” är en milkshake. Leta upp den raden och läs priset till höger.'],
    '”Batido de plátano” är en milkshake med banan. Den kostar 2,90 €. I många länder säger man ”banana” eller ”guineo”.', { instr:'Läs menyn och svara på frågan.', ...CADIZ }),
  S('Ni har ätit klart och vill betala. Vilka två ord saknas? De betyder ”notan”.', 'la cuenta', ['cuenta', 'nuestra cuenta'],
    [['la carta','Det är menyn. Vad vill man ha när man ska betala?'],['el cuenta','Du är nära! Är ordet ett el-ord eller ett la-ord?'],['la cuento','Du är nära! Vilken bokstav slutar ordet på?'],['la nota','Ordet liknar svenskan. Men på caféer i Spanien används ett annat ord. Vilket ord börjar på cu-?']],
    ['Vad får man på ett papper när man ska betala?','Det andra ordet börjar på cu- och är släkt med ordet för ”räkna”.'],
    '”¿Nos trae la cuenta, por favor?” betyder ”Kan vi få notan, tack?”.', 'Det första ordet är ”la”. Det andra börjar på cu-. Vad heter ”notan”?', ESP(null, '¿Nos trae ___, por favor?')),
  V('Vad vill gästen inte ha på smörgåsen?', 'Tomat',
    [['Ost','Vilket ord står före ”queso”: ”de” eller ”sin”?'],['Skinka','Säger gästen ”jamón”? Vilket ord kommer efter ”sin”?']],
    ['Vilket litet ord betyder ”utan”?','”Sin” betyder ”utan”. Vad kommer direkt efter det?'],
    '”Sin tomate” betyder ”utan tomat”. ”Un bocadillo de queso” är en smörgås med ost.', HOR('Buenos días. Quiero un bocadillo de queso, pero sin tomate, por favor.')),
  E('Den som serverar frågar: ”¿Y para beber?” Vad passar att svara?', 'Un zumo de naranja.',
    [['Una ensalada de tomate.','Det är något att äta. Vad betyder ”beber”?'],['Son dos euros con diez.','Det är ett pris. Vem brukar säga det?']],
    ['Vad gäller frågan: mat, dryck eller pris?','”Beber” betyder ”dricka”. ”Comer” betyder ”äta”.'],
    '”¿Y para beber?” betyder ”Och att dricka?”. ”Un zumo de naranja” är en apelsinjuice.'),
  E('Raquel är allergisk mot nötter. Vad på menyn kan Raquel inte välja?', 'galleta de nuez',
    [['tarta de chocolate','Vilka bokstäver har den raden? Finns bokstaven för nötter där?'],['bocadillo de tortilla','Vilka bokstäver har den raden? Finns bokstaven för nötter där?']],
    ['Vad betyder bokstäverna under menyn?','”Frutos secos” betyder nötter. Vilken bokstav är det?'],
    'F står för ”frutos secos”, nötter. Bara ”galleta de nuez”, en kaka med valnöt, har F.', { instr:'Läs menyn och svara på frågan.', ...CADIZ }),
  S('En kaka kostar 1,20 €. Vilket tal saknas? Skriv det med ett spanskt ord.', 'veinte', ['veinte céntimos'],
    [['20','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['doce','Det är 12. Vad heter 20?'],['vente','Du är nära! Vilka två vokaler står efter v?'],['viente','Du är nära! I vilken ordning står de två vokalerna efter v?'],['dos','Hur många cent är det efter kommat: 2 eller 20?']],
    ['Vilket tal står efter kommat i priset?','Talet är två gånger tio. Ordet börjar på v.'],
    '1,20 € säger man ”un euro con veinte”.', 'Titta efter kommat: 20. Vad heter talet på spanska?', ESP(null, '—¿Cuánto cuesta la galleta?', '—Un euro con ___.')),
  L('Ordna samtalet på caféet.', ['—Aquí tiene. Son tres euros.', '—Buenos días. ¿Qué desea?', '—Un café con leche, por favor.', '—Gracias. ¡Adiós!'], 'BCAD',
    ['Vad säger den som serverar allra först?','”¿Qué desea?” betyder ungefär ”Vad önskar du?”. Priset kommer efter beställningen.'],
    'Den som serverar hälsar och frågar (B). Gästen beställer (C), får kaffet och priset (A) och tackar (D).', 'Vilken replik är en fråga till gästen? Vad måste gästen göra innan priset kommer?')
];

const A2 = [
  N('Gästens beställning står under menyn. Hur många dollar kostar den?', 3.75,
    [[3,'Hur många ”panes de yuca” vill gästen ha?'],[1.5,'Så mycket kostar två bröd. Vad kostar drycken?'],[4.5,'Hur många av varje sak vill gästen ha? Vilken sak är det två av?']],
    ['Vilka saker beställer gästen, och hur många av varje?','Räkna först ut vad två ”panes de yuca” kostar. Lägg sedan till drycken.'],
    'Två ”panes de yuca” kostar 0,75 + 0,75 = 1,50. Med ”jugo de mora” blir det 1,50 + 2,25 = 3,75 dollar. I Ecuador betalar man med dollar.', { instr:'Läs menyn. Skriv svaret som ett tal, till exempel 1,50.', ...MED(QUITO, 'Quiero un jugo de mora y dos panes de yuca, por favor.') }),
  S('Hugo tål inte mjölk och frågar om soppan. Vilket ord saknas? Det betyder ”innehåller”.', 'lleva', ['contiene', 'tiene'],
    [['llevo','Du är nära! Den formen hör ihop med ”jag”. Vad är det som innehåller mjölk?'],['llevas','Du är nära! Den formen hör ihop med ”du”. Vad är det som innehåller mjölk?'],['llama','Det hör ihop med namn. Vilket verb börjar också på ll men handlar om vad som finns i maten?'],['es','Det betyder ”är”. Är soppan mjölk, eller finns det mjölk i den?']],
    ['Vad vill Hugo veta om soppan?','Ordet börjar på ll-. Det kan också betyda ”bär” eller ”har på sig”.'],
    '”¿La sopa lleva leche?” betyder ”Innehåller soppan mjölk?”. ”¿Tiene leche?” går också bra.', 'Ordet börjar på ll- och slutar på -a. Vad heter ”innehåller”?', ESP(null, '—¿La sopa ___ leche?', '—No, es solo de verduras.')),
  E('Gästen vill också ha en smörgås. Vilken passar?', 'bocadillo de tomate',
    [['bocadillo de jamón','Vad är ”jamón”? Vad säger gästen om ”carne”?'],['bocadillo de atún','”Atún” är tonfisk. Vad säger gästen om ”pescado”?']],
    ['Vilka två saker äter gästen inte?','”No como … ni …” betyder ”jag äter varken … eller …”.'],
    'Gästen äter varken kött (”carne”) eller fisk (”pescado”). Då passar smörgåsen med tomat.', HOR('Una ensalada de arroz, por favor. No como carne ni pescado. ¿Qué bocadillos tienen?')),
  E('Den som serverar frågar: ”¿Algo más?” Du är nöjd med det du har beställt. Vad svarar du?', 'No, gracias. Nada más.',
    [['Sí, gracias. Un pastel de limón.','Då beställer du något till. Vad ska du säga om du är nöjd?'],['No, gracias. No como pescado.','Början passar. Men frågar personen om du äter fisk?']],
    ['Vad betyder ”más”?','”Algo” betyder ”något” och ”más” betyder ”mer”. Vill du ha något mer?'],
    '”¿Algo más?” betyder ”Något mer?”. ”Nada más” betyder ”inget mer”.'),
  N('Hur många euro får gästen tillbaka?', 3.6,
    [[4.6,'6,40 och 4,60 blir 11. Hur mycket är det från 6,40 upp till 10?'],[4.4,'Hur mycket är det från 6,40 till 7, och sedan till 10?'],[3.4,'Räkna från 6,40 till 7,00. Är det 40 eller 60 cent?']],
    ['Vad kostar det, och hur mycket lämnar gästen?','”Cuarenta” är 40. Räkna först upp till hela 7 euro.'],
    'Det kostar 6,40 € och gästen lämnar 10 €. 10 − 6,40 = 3,60 €. Växeln heter ”el cambio”.', { instr:'Skriv svaret som ett tal, till exempel 1,50.', ...ESP(null, '—Son seis euros con cuarenta.', '—Aquí tiene: diez euros.') }),
  V('På ett café i Mexiko säger en gäst: ”Disculpe, mesero.” Vem vill gästen prata med?', 'Den som serverar',
    [['Den som lagar maten','Den personen heter ”el cocinero” eller ”la cocinera”. Vem pratar gästen oftast med?'],['Den som sitter bredvid','”Mesero” är ett yrke. Vilket ord liknar det, om du tänker på ett bord (”mesa”)?']],
    ['Vilket ord gömmer sig i ”mesero”?','”La mesa” är bordet. Vem på caféet kommer till borden?'],
    '”Mesero” säger man bland annat i Mexiko. I Spanien säger man oftast ”camarero”. Det är samma yrke.'),
  N('Vad kostar en kopp kaffe? Svara i euro.', 1.4,
    [[2.8,'Det är priset för två kaffe. Vad kostar en?'],[2.4,'”Dos euros con ochenta” är 2,80. Vad blir hälften av det?'],[4.8,'Det är hela summan. Vilken del gäller kaffet?']],
    ['Hur många kaffe gäller priset du hör?','”Ochenta” är 80. Dela priset för kaffet på två.'],
    'Två kaffe kostar 2,80 €. Ett kaffe kostar 2,80 / 2 = 1,40 €.', { instr:'Skriv svaret som ett tal, till exempel 2,50.', ...HOR('Dos cafés, dos euros con ochenta. Una tostada, dos euros. En total son cuatro euros con ochenta.') }),
  E('Vilken beställning är rätt?', 'Para mí, una tostada y un té.',
    [['Para mí, un tostada y una té.','Början stämmer. Vilket ord hör ihop med ett ord på -a, ”un” eller ”una”?'],['Para yo, una tostada y un té.','Maten stämmer. Men efter ”para” byter ”yo” form. Vilket ord blir det?']],
    ['Två saker ska stämma: ordet efter ”para” och orden före maten. Vilka är de?','”La tostada” är ett la-ord och ”el té” är ett el-ord.'],
    'Efter ”para” säger man ”mí”. Det heter ”una tostada” och ”un té”.'),
  E('En gäst har en sedel på 5 euro och vill ha en dryck och något att äta. Vad räcker pengarna till?', 'zumo de manzana y galleta de nuez',
    [['té y ensalada de arroz','Lägg ihop 1,30 och 4,20. Är det mer eller mindre än 5?'],['batido de plátano y bocadillo de tortilla','Lägg ihop 2,90 och 3,60. Är det mer eller mindre än 5?']],
    ['Vad blir summan för varje förslag?','Börja med de hela eurona. Vilka förslag går över 5 redan med dem och lite till?'],
    '2,40 + 1,20 = 3,60 €. De andra kostar 1,30 + 4,20 = 5,50 € och 2,90 + 3,60 = 6,50 €.', { instr:'Läs menyn och svara på frågan.', ...CADIZ })
];

const A3 = [
  E('Elio är vegetarian och tål inte gluten. Olga tål inte mjölk. De vill beställa samma mat. Vad passar båda?', 'ensalada de arroz',
    [['bocadillo de tortilla','Den är vegetarisk och utan mjölk. Vilken bokstav gör att den inte passar Elio?'],['tarta de chocolate','Den är vegetarisk. Vilka två andra bokstäver står på raden?']],
    ['Vilka tre saker ska stämma?','Maten ska ha V, men varken G eller L. Gå igenom raderna en i taget.'],
    '”Ensalada de arroz” har V men varken G eller L. De andra två har G, och tårtan har också L.', { instr:'Läs menyn och svara på frågan.', ...CADIZ }),
  V('Den som serverar räknar ihop notan. Stämmer summan?', 'Nej, den är 1 euro för hög',
    [['Ja, den stämmer precis','Lägg ihop de två priserna. Är det samma som ”en total”?'],['Nej, den är 1 euro för låg','Den stämmer inte. Men är 4,60 mer eller mindre än det du räknar ut?']],
    ['Vilka två priser hör du?','Skriv priserna med siffror och lägg ihop. Jämför med det som kommer efter ”en total”.'],
    '2,40 + 1,20 = 3,60 €. Personen säger 4,60 €, alltså 1 euro för mycket. Då kan man säga: ”Perdone, creo que hay un error.”', HOR('Un zumo de manzana, dos euros con cuarenta. Una galleta de nuez, un euro con veinte. En total son cuatro euros con sesenta.')),
  E('Den som serverar säger: ”Aquí tiene, señor.” Gästen vill svara med samma artiga ton. Vilket svar passar?', 'Gracias. ¿Me trae también un té?',
    [['Gracias. ¿Me traes también un té?','Nästan alla ord stämmer. Hör verbet med -s ihop med ”tú” eller ”usted”?'],['Gracias. Tráeme también un té, ¿vale?','Hur låter ”¿vale?” och formen ”tráeme”: artigt eller vardagligt?']],
    ['Vilket ord visar att den som serverar är artig?','”Aquí tiene” hör ihop med ”usted”. Hur slutar verbet då?'],
    'Med ”usted” heter det ”trae”, utan -s: ”¿Me trae un té?”. På caféer i Spanien säger många också ”tú” till varandra.'),
  V('För vem passar tårtan inte?', 'En person som är allergisk mot nötter',
    [['En person som är allergisk mot mjölk','Vad betyder ”no lleva leche”?'],['En person som är vegetarian och äter ägg','Nämns det något kött? Vad kommer efter ”pero”?']],
    ['Vad finns i tårtan, och vad finns inte i den?','”Pero” betyder ”men”. Det som kommer efter är viktigt för en del gäster.'],
    'Tårtan har ingen mjölk, ”pero lleva nueces”, men den har valnötter.', ESP(null, '—¿La tarta lleva leche?', '—No, no lleva leche, pero lleva nueces y huevo.')),
  S('En gäst beställer för sig själv och en kompis. Vilka två ord saknas? De betyder ”till mig”.', 'Para mí', [],
    [['para yo','Du är nära! Efter ”para” byter ”yo” form. Vad blir det?'],['por mí','Du är nära! Både ”por” och ”para” kan betyda ”för”. Vilket av dem står längre fram i repliken?'],['a mí','Det används till exempel med ”me gusta”. Vilket ord står före ”mi amiga” i repliken?'],['para me','Du är nära! ”Me” står före verb. Vilken form står efter ”para”?']],
    ['Hur beställer gästen åt sin kompis? Titta på slutet av repliken.','Det första ordet finns redan i repliken. Det andra är en form av ”yo”.'],
    '”Para mí, un café. Y para mi amiga, un té.” betyder ”Till mig en kaffe. Och till min kompis ett te.” ”Mí” med accent är ”mig”, ”mi” utan accent är ”min”.', 'Titta på hur gästen beställer åt kompisen. Vad byter du ut ”mi amiga” mot?', ESP(null, '—¿Qué desean?', '—___, un café. Y para mi amiga, un té.')),
  N('Några gäster beställer det som står under menyn. De betalar med 10 dollar. Hur många dollar får de tillbaka?', 0.75,
    [[2.75,'Hur många ”chocolates calientes” beställer de?'],[9.25,'Det är vad maten kostar. Hur mycket är kvar av 10?'],[1.75,'Lägg ihop en gång till: 3,50 + 4,00 + 1,75. Vad blir det?']],
    ['Vad kostar hela beställningen?','Börja med de två kopparna choklad. Lägg sedan till soppan och humitan.'],
    '3,50 + 2,00 + 2,00 + 1,75 = 9,25. 10 − 9,25 = 0,75 dollar. ”Humita” är en maträtt av majs.', { instr:'Läs menyn. Skriv svaret som ett tal, till exempel 1,50.', ...MED(QUITO, 'Una sopa de papa, dos chocolates calientes y una humita con queso, por favor.') }),
  V('Varför ändrar gästen sin beställning?', 'Gästen vill undvika mjölk',
    [['Drycken kostar för mycket','Säger gästen något om priset? Vad frågar gästen om?'],['Drycken är slut för dagen','Säger någon att den är slut? Vad kommer före ”Entonces no”?']],
    ['Vad frågar gästen om drycken?','”Entonces no” betyder ”då blir det inte den”. Vad fick gästen veta precis före?'],
    'Gästen frågar ”¿Lleva leche?”. När svaret är ja väljer gästen en juice i stället.', HOR('Quiero un batido de plátano. ¿Lleva leche? ¿Sí? Entonces no. Un zumo, por favor.')),
  V('Nayra från Bolivia är i Madrid. Nayra säger ”jugo de naranja”, men på menyn står det ”zumo de naranja”. Vad gäller?', 'Orden betyder samma sak',
    [['Orden betyder olika frukter','Vilket ord i namnen är frukten? Är det samma ord båda gångerna?'],['Nayra har lärt sig fel ord','Spanska talas i många länder. Måste ett ord vara fel för att det är annorlunda?']],
    ['Vilket ord är olika och vilket är lika i de två namnen?','Jämför med svenska: ”macka” och ”smörgås”. Kan två ord vara rätt?'],
    'Båda är apelsinjuice. ”Zumo” säger man i Spanien och ”jugo” i Latinamerika. Båda orden är rätt.'),
  S('Priset på en milkshake är 2,90 €. Skriv svaret med ord på spanska, fyra ord.', 'dos euros con noventa', ['dos euros y noventa', 'dos euros noventa', 'dos con noventa', 'dos noventa', 'son dos euros con noventa', 'cuesta dos euros con noventa', 'dos euros con noventa céntimos', 'dos euros y noventa céntimos'],
    [['dos euros con nueve','Då blir det 2,09 €. Vad heter 90?'],['dos euro con noventa','Du är nära! Är det en euro eller flera?'],['doce euros con noventa','Det är 12,90 €. Vad heter 2?'],['dos euros con noveinta','Du är nära! ”Veinte” och ”treinta” har ”ei”, men inte 90. Hur skrivs 90?'],['dos euros con setenta','Det är 2,70 €. Hur börjar 90, om du tänker på ”nueve”?']],
    ['Vilka två tal finns i priset?','Säg först hela euro. Sedan kommer ett ord som står i stället för kommat, och sist tiotalet, som börjar på nov-.'],
    '2,90 € säger man ”dos euros con noventa”. Kortare kan man säga ”dos noventa”.', 'Dela priset i två delar: 2 euro och 90 cent. Vilket litet ord står emellan?', ESP(null, '—¿Cuánto cuesta el batido?', '—___.'))
];

omrade({
  arskurs:7, amne:'spanska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[6] },
    { del:DEL, spar:2, uppgift:A2[3] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[1] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: En el café',
  forklaring:[
    'På ett café läser man [[la carta]], menyn. Man beställer med ”Quiero …” eller [[para mí]]: ”Para mí, un café, por favor.” När man vill betala ber man om [[la cuenta]].',
    'I ett pris säger man ”con” där kommat står: 5,30 € är ”cinco euros con treinta”. Tiotalen är ”veinte” (20), ”treinta” (30), ”cuarenta” (40), ”cincuenta” (50), ”sesenta” (60), ”setenta” (70), ”ochenta” (80) och ”noventa” (90).',
    'Bokstäver på menyn visar vad maten innehåller, till exempel G för gluten och F för [[frutos secos]]. Man kan också fråga: ”¿La tarta [[lleva]] huevo?” Den som inte vill ha något säger [[sin]]: ”sin queso”.',
    'Orden är olika i olika länder. Juice heter ”zumo” i Spanien och ”jugo” i Latinamerika. Båda är rätt.'
  ],
  exempel:{ titel:'Exempel: Räkna ihop en nota', steg:[
    'Du hör: ”Una sopa, cinco euros con cincuenta. Un agua, un euro con diez.”',
    'Skriv priserna med siffror: 5,50 och 1,10.',
    'Lägg ihop: 5,50 + 1,10 = 6,60.',
    'På spanska: ”Son seis euros con sesenta.”'
  ] },
  ord:{
    'la carta':'menyn',
    'la cuenta':'notan, räkningen',
    'para mí':'till mig, för mig',
    'lleva':'innehåller',
    'sin':'utan',
    'frutos secos':'nötter',
    'el zumo':'juicen (i Spanien). I Latinamerika: ”el jugo”.',
    'el bocadillo':'smörgåsen, ofta av baguette',
    'el batido':'milkshaken',
    'la galleta':'kakan, kexet'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'es',
    uppgift:'Hitta på ett samtal på ett café. En gäst beställer och någon serverar. Skriv samtalet på spanska, 4–6 meningar. Börja en ny rad när en ny person talar.',
    checklista:['Har du skrivit 4–6 meningar?','Hälsar någon först?','Beställer gästen med ”quiero” eller ”para mí”, och säger ”por favor”?','Finns det ett pris?'],
    exempel:'—¡Hola! Quiero …',
    modell:{
      1:'—¡Hola! Quiero un té, por favor.\n—Muy bien. Es un euro.\n—Gracias.',
      2:'—Buenas tardes. ¿Qué desea?\n—Para mí, un bocadillo de queso y un zumo, por favor.\n—Aquí tiene. Son cinco euros con veinte.\n—Muchas gracias.',
      3:'—Buenos días. No puedo comer huevo. ¿La tarta de zanahoria lleva huevo?\n—Sí, pero la ensalada de frutas no.\n—Entonces, para mí, una ensalada y un café con leche, por favor.\n—Son seis euros con diez.'
    }
  }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (spanska åk 7) === */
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

const DEL = 'spanska-ak7-fraga-om-vagen';
/* Två påhittade stadskartor. Husen är rutor [namn, x, y, bredd, höjd] och gatorna är de tomma banden mellan dem.
   KARTA_A: man går uppåt från stjärnan. Tvärgator vid y 166–190 och y 66–90. KARTA_B: man går åt höger. Tvärgator vid x 106–130 och x 204–228. */
const HUS = l => l.map(([n, x, y, b, h]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + b / 2}" y="${y + h / 2 + 5}" text-anchor="middle" lang="es">${n}</text>`).join('');
const STJARNA = (x, y) => `<polygon points="${[...Array(10)].map((_, i) => { const r = i % 2 ? 4.5 : 10, v = i * Math.PI / 5; return `${(x + r * Math.sin(v)).toFixed(1)},${(y - r * Math.cos(v)).toFixed(1)}`; }).join(' ')}" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/>`;
const KARTA_A = { instr:'Titta på kartan. Du börjar vid stjärnan och går åt pilens håll.', figure:`<svg viewBox="0 0 300 290" role="img" aria-label="En karta. Du börjar vid stjärnan längst ner på huvudgatan och går uppåt. Två gator korsar huvudgatan. Före den första gatan: till vänster farmacia och längre bort tienda, till höger mercado och längre bort piscina. Mellan den första och den andra gatan: till vänster parque och längre bort cine, till höger hotel och längre bort escuela. Efter den andra gatan: till vänster banco och längre bort museo, till höger teatro och längre bort playa.">${HUS([
  ['museo', 4, 14, 64, 48], ['banco', 72, 14, 64, 48], ['teatro', 164, 14, 64, 48], ['playa', 232, 14, 64, 48],
  ['cine', 4, 96, 64, 64], ['parque', 72, 96, 64, 64], ['hotel', 164, 96, 64, 64], ['escuela', 232, 96, 64, 64],
  ['tienda', 4, 196, 64, 48], ['farmacia', 72, 196, 64, 48], ['mercado', 164, 196, 64, 48], ['piscina', 232, 196, 64, 48]])}<path d="M150 252V206M144 214L150 206L156 214" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(150, 266)}</svg>` };
const KARTA_B = { instr:'Titta på kartan. Du börjar vid stjärnan och går åt pilens håll.', figure:`<svg viewBox="0 0 300 236" role="img" aria-label="En karta. Du börjar vid stjärnan längst till vänster på huvudgatan och går åt höger på kartan. Två gator korsar huvudgatan. Före den första gatan: på din vänstra sida café och längre bort lago, på din högra sida librería och längre bort zoo. Mellan den första och den andra gatan: på din vänstra sida banco och längre bort museo, på din högra sida plaza och längre bort iglesia. Efter den andra gatan: på din vänstra sida hospital och längre bort estadio, på din högra sida puerto och längre bort hotel.">${HUS([
  ['lago', 34, 6, 72, 46], ['museo', 130, 6, 74, 46], ['estadio', 228, 6, 68, 46],
  ['café', 34, 56, 72, 46], ['banco', 130, 56, 74, 46], ['hospital', 228, 56, 68, 46],
  ['librería', 34, 130, 72, 46], ['plaza', 130, 130, 74, 46], ['puerto', 228, 130, 68, 46],
  ['zoo', 34, 180, 72, 46], ['iglesia', 130, 180, 74, 46], ['hotel', 228, 180, 68, 46]])}<path d="M28 116H74M66 110L74 116L66 122" fill="none" stroke="currentColor" stroke-width="2"/>${STJARNA(14, 116)}</svg>` };
const MED = (karta, ...rader) => ({ ...karta, figure: karta.figure + ESP(null, ...rader).figure });

const A1 = [
  E('Vilken plats beskriver personen?', 'el mercado',
    [['la farmacia','Den ligger vid samma gata. Men vad betyder ”a la derecha”?'],['el hotel','Den ligger på rätt sida. Men vilken plats ligger bredvid ”la piscina”?']],
    ['Åt vilket håll går du, och vilken sida är då till höger?','”Al lado de” betyder ”bredvid”. Leta upp ”la piscina” på kartan.'],
    '”A la derecha” är till höger och ”al lado de la piscina” betyder bredvid simhallen eller poolen. Det är marknaden, ”el mercado”.', { ...KARTA_A, ...HOR('Estás en la estrella. Sigue hasta la primera calle. Está a la derecha, al lado de la piscina.') }),
  V('En turist säger: ”Perdona, ¿dónde está el museo?” Vad vill turisten?', 'Hitta till museet',
    [['Veta vad museet kostar','Då frågar man ”¿Cuánto cuesta?”. Vad betyder ”dónde”?'],['Veta när museet öppnar','Då frågar man ”¿A qué hora abre?”. Vad betyder ”dónde”?']],
    ['Vilket frågeord använder turisten?','”Dónde” frågar efter en plats. ”Perdona” betyder ”ursäkta”.'],
    '”¿Dónde está el museo?” betyder ”Var ligger museet?”.'),
  E('Din kompis ska svänga åt vänster. Vad säger du?', 'Gira a la izquierda.',
    [['Gira a la derecha.','”Gira” betyder ”sväng”. Men åt vilket håll är ”derecha”?'],['Sigue por esta calle.','Då fortsätter kompisen på samma gata. Vilket ord betyder ”sväng”?']],
    ['Vilka två saker ska du säga: vad kompisen ska göra och åt vilket håll?','”Derecha” är höger. Vilket är ordet för andra hållet?'],
    '”Gira” betyder ”sväng” och ”a la izquierda” betyder ”till vänster”.'),
  S('Vägen till parken har inga svängar. Vilket ord saknas? Tillsammans med ”todo” betyder det ”rakt fram”.', 'recto', ['derecho', 'seguido'],
    [['derecha','Det betyder ”höger”. Ska man svänga?'],['recta','Du är nära! Ordet slutar på samma vokal som ”todo”. Vilken?'],['directo','Du är nära i betydelsen. Vilket kortare ord, på fem bokstäver, står efter ”todo”?']],
    ['Ska man svänga eller fortsätta?','Ordet har fem bokstäver och börjar på re-.'],
    '”Sigue todo recto” betyder ”Gå rakt fram”. I många länder i Latinamerika säger man ”derecho”. Det liknar ”derecha”, som betyder ”höger”.', 'Ordet har fem bokstäver och börjar på re-. Hur säger man ”rakt fram”?', ESP(null, 'Sigue todo ___ hasta el parque.')),
  E('”El parque está al lado de …” Vilken plats passar?', 'el cine',
    [['el hotel','Mellan parken och hotellet går en gata. Vilken plats ligger precis intill parken?'],['la farmacia','Mellan parken och apoteket går en gata. Vilken plats ligger precis intill parken?']],
    ['Vad betyder ”al lado de”?','Det betyder ”bredvid”. Vilken plats har ingen gata mellan sig och parken?'],
    'Biografen, ”el cine”, ligger bredvid parken: ”El parque está al lado del cine.” ”De” och ”el” blir ”del”.', KARTA_A),
  V('Du kommer ut från banken. Var är affären?', 'På andra sidan gatan',
    [['Bredvid banken','Då hade personen sagt ”al lado de”. Vad betyder ”enfrente de”?'],['Bakom banken','Då hade personen sagt ”detrás de”. Vad betyder ”enfrente de”?']],
    ['Vilka ord beskriver platsen?','”Enfrente de” betyder ”mittemot”. Vad brukar finnas mellan två hus som ligger så?'],
    '”La tienda está enfrente del banco” betyder ”Affären ligger mittemot banken”.', HOR('¿La tienda? Está enfrente del banco. Solo tienes que cruzar la calle.')),
  E('Någon har hjälpt dig att hitta. Vad säger du?', 'Muchas gracias.',
    [['De nada.','Så svarar den som har hjälpt till. Vem är du här?'],['Lo siento.','Det betyder ”förlåt” eller ”tyvärr”. Vad säger man när man har fått hjälp?']],
    ['Är du den som har fått hjälp eller den som har hjälpt till?','Ett av svaren är det man säger tillbaka när någon tackar.'],
    '”Muchas gracias” betyder ”Tack så mycket”. Den andra svarar ”De nada”, varsågod.', ESP(null, '—El banco está allí, a la derecha.', '—¡Ah, sí! ___')),
  N('Någon säger: ”Toma la tercera calle a la derecha.” Hur många gator går du förbi innan du svänger?', 2,
    [[3,'Du ska svänga in på den tredje gatan. Går du förbi den då?'],[1,'Då svänger du på den andra gatan. Vad betyder ”tercera”?'],[0,'Då svänger du på den första gatan. Vad betyder ”tercera”?']],
    ['Vilken gata i ordningen ska du svänga in på?','”Primera” är första, ”segunda” är andra. Vad kommer sedan?'],
    '”La tercera calle” är den tredje gatan. Du går förbi den första och den andra, alltså två.'),
  S('Vilket ord saknas? Det betyder ”nära” och är motsatsen till ”lejos”.', 'cerca', ['cerquita'],
    [['cerco','Du är nära! Vilken vokal slutar ordet på?'],['acerca','Du är nära! Ordet börjar med en konsonant. Vilken bokstav är för mycket?'],['lejos','Det betyder ”långt bort”. Vad är motsatsen?']],
    ['Är stranden långt bort eller inte? Titta på svaret.','Ordet har fem bokstäver, börjar på c och slutar på a.'],
    '”Está muy cerca” betyder ”Den ligger mycket nära”.', 'Ordet har fem bokstäver och börjar på c. Vad heter ”nära”?', ESP(null, '—¿La playa está lejos?', '—No, está muy ___.'))
];

const A2 = [
  E('Vilken plats beskriver personen?', 'la playa',
    [['el teatro','Den ligger på rätt sida av rätt gata. Men vad betyder ”al final de la calle”?'],['la escuela','Den ligger längst bort. Men på vilken sida är den när du har svängt?']],
    ['Vilken gata ska du ta, och åt vilket håll svänger du?','När du har svängt åt höger går du mot kartans högra kant. Vad är då till vänster om dig?'],
    'Du tar den andra gatan åt höger. Till vänster ligger teatern och sist, ”al final de la calle”, stranden.', { ...KARTA_A, ...HOR('Estás en la estrella. Toma la segunda calle a la derecha. Está a la izquierda, al final de la calle.') }),
  S('Du undrar om det finns en bank i närheten. Vilket ord saknas? Det betyder ”finns det”.', 'hay', [],
    [['está','Det använder man om en viss plats: ”¿Dónde está el banco?”. Vad säger man när man undrar om det finns någon?'],['es','Det betyder ”är”. Vilket ord betyder ”finns det”?'],['ahí','Du är nära, men det betyder ”där”. Vilka tre bokstäver har ordet för ”finns det”?'],['ay','Det låter likadant, men betyder ”aj”. Vilken tyst bokstav saknas först?'],['tiene','Det betyder ”har”. Vilket kort ord betyder ”finns det”?']],
    ['Vet du att det finns en bank, eller är det just det du frågar om?','Ordet har bara tre bokstäver. Den första hörs inte.'],
    '”¿Hay un banco por aquí?” betyder ”Finns det en bank här i närheten?”. ”Hay” används med ”un” och ”una”.', 'Ordet har tre bokstäver och börjar på h. Vad heter ”finns det”?', ESP(null, 'Perdona, ¿___ un banco por aquí?')),
  E('Någon vill till hotellet. Vilken beskrivning stämmer?', 'Toma la primera calle a la derecha. Está a la izquierda.',
    [['Toma la primera calle a la derecha. Está a la derecha.','Svängen stämmer. Men vad har man på höger sida när man har svängt?'],['Toma la primera calle a la izquierda. Está a la derecha.','Åt vilket håll ligger hotellet när man går från stjärnan?']],
    ['Vilken gata går till hotellet, och åt vilket håll svänger man?','Tänk dig att du har svängt. Vad är till vänster och vad är till höger om dig nu?'],
    'Man tar första gatan åt höger. Då ligger hotellet till vänster och marknaden till höger.', KARTA_A),
  E('Vilken mening är rätt?', 'El cine está al lado del parque.',
    [['El cine está al lado de el parque.','Alla ord är rätt var för sig. Men vad händer när ”de” och ”el” möts?'],['El cine está a lado del parque.','Slutet stämmer. Men vad ska det stå före ”lado”?']],
    ['Vad skiljer meningarna åt?','”De” och ”el” skrivs ihop till ett ord. Det gör också ”a” och ”el”.'],
    '”De + el” blir ”del” och ”a + el” blir ”al”: ”al lado del parque”. Med ”la” ändras inget: ”al lado de la plaza”.'),
  V('Var ska du svänga?', 'Vid trafikljuset',
    [['Vid torget','”La plaza” är torget. Vad säger personen precis efter ”cruza la plaza”?'],['Vid parken','Nämner personen ”el parque”? Vilka två platser hör du?']],
    ['Personen nämner två platser. Vid vilken ska du svänga?','”No gires” betyder ”sväng inte”. Vilken plats hör ihop med det?'],
    'Du ska svänga vid ”el semáforo”, trafikljuset. ”Pero no gires allí” betyder ”men sväng inte där”, alltså inte vid torget.', HOR('Cruza la plaza, pero no gires allí. Sigue un poco más. Gira a la izquierda en el semáforo.')),
  V('Hur känner man igen Danis hus?', 'Det ligger bredvid ett bageri',
    [['Det ligger bredvid tunnelbanan','Vid tunnelbanan börjar vägen. Vad står det om huset i slutet?'],['Det ligger mitt på torget','Torget ska man gå över. Vad står det om huset i slutet?']],
    ['Vilken mening handlar om själva huset?','”Entre … y …” betyder ”mellan … och …”. Vad ligger på var sida?'],
    'Danis hus ligger ”entre una panadería y un café”, mellan ett bageri och ett café.',
    ESP('Un mensaje de Dani', '¡Hola! La fiesta es en la calle Olmo, número ocho. Sal del metro y cruza la plaza. Toma la segunda calle a la izquierda. Mi casa está entre una panadería y un café. ¡Hasta luego!')),
  S('Kiosken ligger mittemot skolan. Vilket ord saknas?', 'enfrente', ['en frente', 'justo enfrente'],
    [['frente','Du är nära! Vilka två bokstäver börjar ordet på?'],['delante','Det betyder ”framför”, på samma sida. Vad säger man om det som är på andra sidan gatan?'],['al lado','Det betyder ”bredvid”. Vad heter ”mittemot”?'],['cerca','Det betyder ”nära”. Vad heter ”mittemot”?'],['enfrento','Du är nära! Vilken bokstav slutar ordet på?']],
    ['På vilken sida av gatan ligger kiosken?','Ordet börjar på en- och liknar ordet ”front”.'],
    '”El quiosco está enfrente de la escuela” betyder ”Kiosken ligger mittemot skolan”.', 'Ordet börjar på en- och har åtta bokstäver. Vad heter ”mittemot”?', ESP(null, 'El quiosco está ___ de la escuela, al otro lado de la calle.')),
  L('Ordna samtalet på gatan.', ['—De nada. ¡Adiós!', '—Perdona, ¿dónde está la playa?', '—Sigue por esta calle y gira a la derecha.', '—¡Muchas gracias!'], 'BCDA',
    ['Hur börjar man när man vill fråga en person på gatan?','”De nada” betyder ”varsågod”. Vad måste någon ha sagt precis före?'],
    'Någon frågar (B) och får vägen (C). Personen tackar (D), och den andra svarar ”De nada” (A).', 'Vilken replik är en fråga? Vad svarar man på ”Muchas gracias”?'),
  V('Vägen går till museet, men ett ord är fel. Vad behöver ändras?', 'Sidan där museet ligger',
    [['Vilken gata man tar','Museet ligger längst upp på kartan. Är det inte den andra gatan som går dit?'],['Hållet man svänger åt','Museet ligger till vänster på kartan. Stämmer inte svängen?']],
    ['Var hamnar du om du följer vägen precis som det står?','Tänk dig att du har svängt åt vänster på den andra gatan. Vilken plats har du på vänster sida, och vilken på höger?'],
    'Man tar andra gatan åt vänster. Då ligger museet till höger, inte till vänster. På vänster sida ligger biografen.', MED(KARTA_A, 'Toma la segunda calle a la izquierda. El museo está a la izquierda, al final de la calle.'))
];

const A3 = [
  E('En person frågar dig om vägen. Vilket svar håller samma artiga ton hela tiden?', 'Siga por esta calle y cruce la plaza.',
    [['Sigue por esta calle y cruza la plaza.','Så säger man till en kompis. Vilket ord för ursäkta använder personen?'],['Sigue por esta calle y cruce la plaza.','Ett av verben är artigt. Passar båda?']],
    ['Säger personen ”perdona” eller ”perdone”?','”Perdone” hör ihop med ”usted”. Båda verben i svaret ska då ha den formen.'],
    'Till ”usted” säger man ”siga” och ”cruce”. Till ”tú” säger man ”sigue” och ”cruza”. Blanda inte.', HOR('Perdone, ¿dónde está la estación? No soy de aquí.')),
  S('Titta på mönstret. Vilket ord saknas i raden för ”usted”?', 'Pase', ['pase usted'],
    [['pasa','Så säger man till ”tú”. Vilken vokal byts när det är ”usted”?'],['paso','Det betyder ”jag passerar”. Vilken vokal slutar ”tome” på?'],['pases','Du är nära! Den formen hör ihop med ”no” och ”tú”. Vilken bokstav är för mycket?'],['pasas','Det betyder ”du passerar”. Titta på hur ”toma” blir ”tome”. Vad händer?']],
    ['Vad händer med den sista vokalen i ”toma” när det blir ”usted”?','”Toma” blir ”tome”. Gör samma sak med det andra verbet.'],
    'Verb på -ar byter -a mot -e: ”toma – tome” och ”pasa – pase”. ”Pase el puente” betyder ”Gå över bron”.', 'Jämför ”toma” och ”tome”. Vilken bokstav byts? Gör samma sak.', ESP(null, 'Tú: Toma la primera calle. Usted: Tome la primera calle.', 'Tú: Pasa el puente. Usted: ___ el puente.')),
  E('Vilken plats beskriver personen?', 'el hotel',
    [['la iglesia','Den ligger vid rätt gata, långt bort. Men på vilken sida är den när du har svängt?'],['el puerto','Den ligger på rätt sida av rätt gata. Men vad betyder ”al final de la calle”?'],['el estadio','Den ligger långt bort vid rätt gata. Men åt vilket håll ska du svänga från stjärnan?']],
    ['Du går åt höger på kartan. Åt vilket håll på kartan svänger du då, om du svänger åt höger?','Vrid kartan så att pilen pekar uppåt. Räkna gatorna och sväng sedan.'],
    'När du svänger åt höger på den andra gatan går du neråt på kartan. Till vänster ligger hamnen och sist hotellet.', { ...KARTA_B, ...HOR('Toma la segunda calle a la derecha. Está a la izquierda, al final de la calle.') }),
  E('Du går från stjärnan och tar första gatan till vänster. Vilken plats har du först på höger sida?', 'el banco',
    [['el café','Den ligger vid samma gata. Men är den på vänster eller höger sida när du går uppåt?'],['la plaza','Den ligger åt andra hållet. Åt vilket håll på kartan är vänster när du kommer från stjärnan?'],['el museo','Den ligger på rätt sida. Men kommer du till den först?']],
    ['Åt vilket håll på kartan går du när du har svängt?','Du går uppåt på kartan nu. Vilken plats är närmast på höger sida?'],
    'Du går uppåt på kartan. Till höger kommer först banken och sedan museet. Till vänster kommer kaféet och sedan sjön.', KARTA_B),
  E('Personen vänder och går samma väg tillbaka. På vilken sida är sjukhuset då?', 'a la derecha',
    [['a la izquierda','Sjukhuset står kvar, men personen har vänt sig om. Vad händer då med höger och vänster?'],['enfrente','Ligger sjukhuset rakt framför eller vid sidan av vägen?']],
    ['Står du själv still, vad händer med din vänstra sida när du vänder dig om?','Höger och vänster beror på åt vilket håll man går.'],
    'När man vänder byter höger och vänster plats. Då är sjukhuset ”a la derecha”.', ESP(null, 'Voy por la avenida. El hospital está a la izquierda.')),
  S('Vilket ord saknas i meningen under kartan? Det betyder ”mellan”.', 'entre', [],
    [['enter','Du är nära! I vilken ordning står de sista bokstäverna?'],['en','Det betyder ”i” eller ”på”. Vilket längre ord börjar likadant?'],['enfrente','Det betyder ”mittemot”. Vad säger man när något har en sak på var sida?'],['al lado','Det betyder ”bredvid”. Vad säger man när något har en sak på var sida?']],
    ['Hur många platser nämns utom torget, och var ligger de?','Ordet har fem bokstäver och börjar på en-. Det står ofta tillsammans med ”y”.'],
    '”La plaza está entre la librería y el puerto” betyder ”Torget ligger mellan bokhandeln och hamnen”.', 'Ordet har fem bokstäver och börjar på en-. Vad heter ”mellan”?', MED(KARTA_B, 'La plaza está ___ la librería y el puerto.')),
  E('Samira vet att staden har ett zoo och vill hitta dit. Vilken fråga är rätt?', '¿Dónde está el zoo?',
    [['¿Dónde hay el zoo?','”Hay” betyder ”finns”. Passar det ihop med ”el”, alltså en bestämd plats?'],['¿Está un zoo por aquí?','”Está” används om en bestämd plats. Passar det ihop med ”un”?']],
    ['Vet Samira redan att platsen finns?','Med ”un” och ”una” används ”hay”. Med ”el” och ”la” används det andra verbet.'],
    'Samira frågar efter en bestämd plats: ”¿Dónde está el zoo?” Vet man inte om det finns något frågar man ”¿Hay un zoo por aquí?”.'),
  V('Vad ska personen göra först?', 'Åka buss',
    [['Gå över bron','Vad ska personen göra ”hasta el puente”, alltså fram till bron?'],['Gå över gatan','Det kommer efter ”allí”, där. Vad måste personen göra för att komma dit?']],
    ['I vilken ordning kommer sakerna?','”Toma” kan betyda både ”ta gatan” och ”ta bussen”. Vad ska personen ta?'],
    'Först tar personen buss nummer fem till bron, ”hasta el puente”. Där går personen över gatan.', HOR('¿La piscina? Está un poco lejos. Toma el autobús número cinco hasta el puente. Allí cruza la calle.')),
  V('Berta och Tito beskriver vägen till hamnen, ”el puerto”. Vems beskrivning stämmer?', 'Bertas',
    [['Titos','Följ Titos väg med fingret. Vilken plats ligger till vänster vid den första gatan?'],['Bådas','De säger olika gator. Kan båda leda till samma plats?']],
    ['Vad är det enda som skiljer de två beskrivningarna åt?','Följ en beskrivning i taget från stjärnan. Vad har du på vänster sida när du har svängt?'],
    'Bertas väg går till den andra gatan, åt höger. Där ligger hamnen till vänster. Titos väg leder till torget.', MED(KARTA_B, 'Berta: Toma la segunda calle a la derecha. El puerto está a la izquierda.', 'Tito: Toma la primera calle a la derecha. El puerto está a la izquierda.'))
];

omrade({
  arskurs:7, amne:'spanska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:2, uppgift:A2[1] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[2] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: ¿Dónde está …?',
  forklaring:[
    'Letar du efter en bestämd plats frågar du ”¿Dónde está el teatro?”. Undrar du om det finns någon i närheten frågar du ”¿Hay una tienda por aquí?”.',
    'Vägen beskriver man med [[sigue]] [[todo recto]] (gå rakt fram), [[gira]] (sväng) och ”toma la primera calle” (ta första gatan). Hållet är [[a la derecha]] eller [[a la izquierda]]. Höger och vänster räknas från den som går.',
    'En plats kan ligga [[al lado de]], [[enfrente de]] eller ”entre” två andra. ”De” och ”el” blir ”del”: ”al lado del teatro”.',
    'Till en kompis säger man ”perdona, sigue, gira”. Till en vuxen man inte känner säger många ”perdone, siga, gire”.'
  ],
  exempel:{ titel:'Exempel: Följ en vägbeskrivning', steg:[
    'Du frågar: ”Perdona, ¿dónde está la biblioteca?”',
    'Du får svaret: ”Toma la tercera calle a la izquierda. La biblioteca está a la derecha.”',
    'Räkna gatorna. Gå förbi två och sväng åt vänster vid den tredje.',
    'Titta åt höger när du har svängt. Det är din högra sida som gäller, inte kartans.'
  ] },
  ord:{
    'sigue':'fortsätt, gå. Till ”usted”: ”siga”.',
    'gira':'sväng. Till ”usted”: ”gire”.',
    'todo recto':'rakt fram. I många länder i Latinamerika: ”todo derecho”.',
    'a la derecha':'till höger',
    'a la izquierda':'till vänster',
    'la calle':'gatan',
    'al lado de':'bredvid',
    'enfrente de':'mittemot',
    'al final de':'i slutet av',
    'cruza':'gå över. Till ”usted”: ”cruce”.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'es',
    uppgift:'Hitta på en liten stad. En turist frågar om vägen och någon svarar. Skriv samtalet på spanska, 4–6 meningar. Använd ingen riktig adress. Börja en ny rad när en ny person talar.',
    checklista:['Har du skrivit 4–6 meningar?','Börjar turisten med ”perdona” eller ”perdone”?','Finns det minst en vägbeskrivning, till exempel ”sigue” eller ”gira”?','Tackar turisten eller frågar något mer?'],
    exempel:'—Perdona, ¿dónde está …?',
    modell:{
      1:'—Perdona, ¿dónde está el parque?\n—Sigue todo recto. Está a la derecha.\n—¡Gracias!',
      2:'—Perdona, ¿hay una panadería por aquí?\n—Sí. Toma la primera calle a la izquierda. La panadería está al lado del banco.\n—¡Muchas gracias!\n—De nada.',
      3:'—Perdone, señora, ¿dónde está el museo del queso?\n—Siga todo recto y cruce el puente. Después, gire a la derecha. El museo está enfrente de la fuente, entre dos casas azules.\n—¿Está lejos?\n—No, está muy cerca.'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
