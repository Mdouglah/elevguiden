/* ==========================================================
   ELEVGUIDEN – TYSKA ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (tyska åk 8) === */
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
const TYSR = (...r) => TYS(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TYSTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="de"') });
const NR = { instr:'Skriv meningens nummer.' };

const BOZEN = TYS('Ein Tag in Bozen',
  'Bozen liegt in Südtirol, im Norden von Italien. Dort sprechen viele Menschen Deutsch oder Italienisch. In der Altstadt gibt es enge Straßen und einen großen Platz.',
  'Mit der Seilbahn kommt man in zwölf Minuten nach Oberbozen. Dort oben ist es ruhig, und man sieht viele Berge. Um halb sechs fährt unsere Klasse mit dem Bus zurück ins Hotel.');
const LUX = TYS('Grüße aus Luxemburg',
  'Hallo Mila! Wir sind in Luxemburg. In der Stadt fahren wir oft mit dem Bus. Weißt du was? Das kostet nichts! Auch der Zug ist im ganzen Land kostenlos, aber nur in der zweiten Klasse.',
  'Die Altstadt liegt hoch über einem Tal. Unten gibt es einen Fluss und kleine Häuser. Ein Aufzug fährt nach unten, und danach gehen wir am Wasser spazieren.',
  'Bis bald, Omar');
const WIEN = TYS('Morgen in Wien',
  'Lea: Wollen wir morgen zum Schloss? Es liegt nicht im Zentrum, aber die U-Bahn fährt dorthin.',
  'Tarek: Das Schloss ist schön, aber ich möchte auch schwimmen. An der Donau gibt es einen Strand.',
  'Lea: Gut, zuerst das Schloss. Am Vormittag ist es dort noch ruhig. Danach fahren wir ans Wasser.',
  'Tarek: Super! Ich nehme Brot und Käse mit. Dann brauchen wir kein Restaurant.');

const A1 = [
  V('Hur reser Amira i dag?', 'med båt',
    [['med tåg','Vilken dag gäller tåget: ”heute” eller ”morgen”?'],['med buss','Rösten nämner två färdsätt. Är bussen ett av dem?']],
    ['Vilka två tidsord hör du?','”Heute” betyder i dag. Vilket färdsätt kommer efter det ordet?'],
    '”Heute fahre ich mit dem Schiff” = i dag åker jag båt. Tåget till Bern är i morgon.', HOR('Hallo, hier ist Amira. Ich bin in Luzern, in der Schweiz. Heute fahre ich mit dem Schiff auf dem See. Morgen fahre ich mit dem Zug nach Bern.')),
  E('Det heter ”der Park”. Vilket ord passar i luckan?', 'einen',
    [['ein','Så heter det i ”Das ist ein Park”. Vad händer med ”der”-ord efter ”es gibt”?'],['eine','Den formen hör till ”die”-ord. Vilken artikel har Park?']],
    ['Vilken artikel har ordet, och vad kommer efter ”gibt es”?','Efter ”es gibt” ändras bara ”der”-orden. Formen får två bokstäver till.'],
    'Neben der Schule gibt es einen Park = bredvid skolan finns det en park. Efter ”es gibt”: der → einen, die → eine, das → ein.', TYS(null, 'Neben der Schule gibt es ___ Park.')),
  S('Du letar efter tågstationen i Graz. Skriv ordet som saknas.', 'Bahnhof', ['der Bahnhof','Hauptbahnhof','der Hauptbahnhof'],
    [['Station','Alla förstår dig, men det ordet används mest om små hållplatser. Vad heter en järnvägsstation?'],['Banhof','Du är nära! Vilken bokstav, som inte hörs, saknas efter a?'],['Zug','Det betyder tåg. Vad heter platsen där tågen stannar?']],
    ['Vad heter platsen där tågen stannar?','Ordet börjar på B och har två delar. Den första delen betyder järnväg.'],
    '”Wo ist der Bahnhof?” = var ligger stationen? ”Die Bahn” är järnvägen. Den största stationen i en stad heter ofta Hauptbahnhof.', 'Vilket tyskt ord börjar med ordet för järnväg?', TYS(null, '—Entschuldigung, wo ist der ___?', '—Dort drüben. Der nächste Zug nach Wien fährt auf Gleis drei.')),
  V('I vilket land ligger Bozen?', 'i Italien',
    [['i Österrike','Många talar tyska i Bozen. Men vilket land nämns i den första meningen?'],['i Schweiz','Det finns berg, men vilket land står det efter ”im Norden von”?']],
    ['Vilken mening säger var staden ligger?','”Im Norden von” betyder i norra delen av. Vilket land kommer sedan?'],
    '”Im Norden von Italien” = i norra Italien. I Sydtyrolen är tyska ett officiellt språk tillsammans med italienska.', BOZEN),
  E('Bussen har redan gått, så Elias går till simhallen. Vad säger Elias?', 'Ich gehe zu Fuß.',
    [['Ich gehe mit dem Fuß.','”Mit dem” passar när man åker med ett fordon. Är foten ett fordon?'],['Ich fahre zu Fuß.','”Fahren” betyder åka eller köra. Åker Elias något?']],
    ['Åker Elias något, eller går Elias?','Två saker ska stämma: verbet för att gå och det fasta uttrycket för ”till fots”.'],
    '”Zu Fuß gehen” = gå till fots. ”Fahren” och ”mit dem/der” används när man åker något.'),
  V('Vad kan du göra vid nästa hållplats?', 'byta till en buss',
    [['köpa en biljett','Säger rösten något om biljetter? Vad kan ”umsteigen” betyda?'],['byta till en båt','Vilka två färdmedel nämner rösten?']],
    ['Vilka färdmedel hör du?','”Umsteigen” är att gå av ett färdmedel och på ett annat. Vad kommer efter det ordet?'],
    '”Umsteigen zur U-Bahn und zum Bus Nummer zwölf” = byte till tunnelbanan och buss 12.', HOR('Nächster Halt: Schillerplatz. Umsteigen zur U-Bahn und zum Bus Nummer zwölf. Ausstieg links.')),
  E('Det heter ”die S-Bahn”. Vilka ord passar i luckan?', 'mit der S-Bahn',
    [['mit dem S-Bahn','”Dem” passar till ”der”- och ”das”-ord, som Bus och Fahrrad. Vilken artikel har S-Bahn?'],['mit die S-Bahn','Rätt artikel i ordlistan. Men vad händer med ”die” efter ”mit”?']],
    ['Vilken artikel har ordet?','Efter ”mit” byter artikeln form: der och das blir dem. Vad blir die?'],
    'Wir fahren mit der S-Bahn = vi åker pendeltåg. Efter ”mit”: der → dem, das → dem, die → der.', TYS(null, 'Wir fahren ___ in die Stadt.')),
  V('Var är det lugnt, enligt texten?', 'i Oberbozen',
    [['på torget i Bozen','Vad säger texten om torget: att det är lugnt eller att det är stort?'],['på hotellet','Vad säger texten om hotellet? Står det hur det är där?']],
    ['Vilket ord betyder lugnt?','Leta efter ”ruhig”. Vilken plats menas med ”dort oben”, där uppe?'],
    '”Dort oben ist es ruhig” = där uppe är det lugnt. Meningen före handlar om Oberbozen, dit linbanan går.', BOZEN),
  N('Vilken mening är inte rätt på tyska?', 2,
    [[1,'Här står det var ett hotell ligger. ”Am See” betyder vid sjön. Saknas något ord?'],[3,'”Das Café” blir ”ein Café” efter ”es gibt”. Stämmer det här?']],
    ['Vilken mening handlar om ett färdsätt?','Efter ”mit” behövs en artikel framför färdmedlet. Finns den?'],
    'Mening 2 ska vara ”Wir fahren mit dem Bus zum Hafen” = vi åker buss till hamnen. På tyska behövs artikeln efter ”mit”.', { ...TYSR('Das Hotel liegt am See.','Wir fahren mit Bus zum Hafen.','Am Hafen gibt es ein Café.'), ...NR })
];

const A2 = [
  V('Varför tar personen buss den sista biten?', 'Vaduz har ingen tågstation.',
    [['Tåget till Vaduz är försenat.','Säger rösten något om tid? Vad säger den om ”Bahnhof”?'],['Bussen är billigare än tåget.','Hör du något pris? Vad säger rösten att Vaduz saknar?']],
    ['Vad finns inte i Vaduz?','”Keinen” betyder ingen. Vilket ord kommer efter det?'],
    '”In Vaduz gibt es keinen Bahnhof” = i Vaduz finns ingen station. Därför byter personen till buss i Sargans, som ligger i Schweiz.', HOR('Ich möchte nach Vaduz in Liechtenstein. In Vaduz gibt es keinen Bahnhof. Ich fahre mit dem Zug bis Sargans. Dort steige ich um und nehme den Bus.')),
  E('Jonas har tunga väskor och vill inte byta tåg. Jonas måste vara framme i Salzburg före klockan 15. Vilket tåg passar?', 'der Zug um 9.15 Uhr',
    [['der Zug um 10.20 Uhr','Det är framme i tid. Men vad står det i kolumnen ”Direkt?”'],['der Zug um 12.15 Uhr','Där slipper Jonas byta. Men när är det framme?']],
    ['Vilka två krav har Jonas?','”Ankunft” är när tåget är framme. Kolumnen ”Direkt?” visar om tåget går hela vägen.'],
    'Tåget 9.15 är framme 13.20 och går direkt. Med tåget 10.20 måste man byta, och tåget 12.15 är framme först 16.20.', TYSTAB('Von Graz nach Salzburg', ['Abfahrt','Ankunft','Direkt?'], [['9.15','13.20','ja'],['10.20','14.25','nein'],['12.15','16.20','ja']])),
  S('Skriv verbet som saknas. Det betyder att byta från ett tåg till ett annat och börjar på u.', 'umsteigen', ['Umsteigen','um steigen'],
    [['aussteigen','Det betyder gå av. Vilken början på verbet visar att man byter?'],['einsteigen','Det betyder gå på. Vilken början på verbet visar att man byter?'],['steigen','Den delen stämmer. Vilken liten del saknas i början?']],
    ['Går tåget hela vägen, eller måste man göra något i Olten?','Verbet hör ihop med ”einsteigen” (gå på) och ”aussteigen” (gå av). Bara början är annorlunda.'],
    '”Sie müssen in Olten umsteigen” = ni måste byta i Olten. Efter ”müssen” står verbet i infinitiv sist.', 'Verbet slutar som ”einsteigen” och ”aussteigen”. Hur börjar det?', TYS(null, '—Fährt der Zug direkt nach Bern?', '—Nein, Sie müssen in Olten ___.')),
  E('Meningen säger var simhallen är. Vad passar i luckan?', 'liegt',
    [['gibt es','Det presenterar något nytt, som i ”Hier gibt es ein Schwimmbad”. Är det en viss simhall här?'],['geht','Det betyder går, om någon som rör sig. Rör sig en simhall?']],
    ['Vill meningen säga att något finns, eller var en viss sak är?','”Das Schwimmbad” är en viss simhall. Vilket verb berättar om läge?'],
    'Das Schwimmbad liegt neben der Brücke = simhallen ligger bredvid bron. ”Es gibt” säger att något finns.', TYS(null, 'Das Schwimmbad ___ neben der Brücke.')),
  V('Vad tycker Omar är speciellt med resorna i Luxemburg?', 'Man åker utan att betala.',
    [['Man åker bara med hiss.','Hissen finns, men gäller den resorna i hela landet? Vad skriver Omar efter ”Weißt du was?”'],['Man går eller tar båten överallt.','Vilka färdmedel nämns i det första stycket?']],
    ['Vad kommer efter frågan ”Weißt du was?” (vet du vad)?','”Nichts” betyder ingenting, och ”kostenlos” hör ihop med ”kosten”.'],
    '”Das kostet nichts!” = det kostar ingenting. Kollektivtrafiken i Luxemburg är gratis sedan 2020.', LUX),
  E('Du vill åka till Graz. Vad säger du vid luckan?', 'Eine Fahrkarte nach Graz, bitte.',
    [['Eine Fahrkarte zum Graz, bitte.','”Zum” passar till platser med artikel, som ”zum Bahnhof”. Har Graz någon artikel?'],['Eine Fahrkarte in Graz, bitte.','”In Graz” säger var du är. Vilket litet ord visar vart du ska?']],
    ['Är Graz en stad eller en plats i en stad?','Städer utan artikel har ett eget litet ord för ”till”. Det är inte samma som i ”zum Bahnhof”.'],
    '”Nach” används med städer och de flesta länder: nach Graz, nach Österreich. Till en plats: zum Bahnhof, zur Brücke.'),
  V('När går tåget till Linz i dag?', '10.45',
    [['10.25','Tjugofem hör du, men är det en tid på klockan eller hur länge man får vänta?'],['10.20','Då brukar det gå. Vad är annorlunda i dag?']],
    ['När brukar tåget gå, och vad händer i dag?','”Verspätung” betyder försening. Lägg till minuterna.'],
    '10.20 + 25 minuter = 10.45. ”Verspätung haben” = vara försenad.', HOR('Der Zug nach Linz fährt normalerweise um zehn Uhr zwanzig ab. Heute hat er leider fünfundzwanzig Minuten Verspätung.')),
  L('Ordna samtalet hos cykeluthyraren.', ['—Bis sechs Uhr. Wir möchten zum See.','—Guten Tag. Wir brauchen zwei Fahrräder, bitte.','—Gern. Bis wann brauchen Sie die Räder?','—Gut. Der Radweg zum See ist gleich hier links.'], 'BCAD',
    ['Vem hälsar, och vad vill personen ha?','”Bis wann?” betyder till hur dags. Vilken replik svarar på det?'],
    'Först önskan om två cyklar (B), sedan frågan om tiden (C), svaret ”bis sechs Uhr” (A) och till sist tipset om cykelvägen (D).', 'Vilken replik svarar på frågan ”bis wann”, och vilken replik nämner sjön först?'),
  V('När behöver man betala för en resa i Luxemburg, enligt Omar?', 'när man åker första klass på tåget',
    [['när man åker buss i staden','Vad skriver Omar om bussen?'],['när man åker tåg utanför staden','”Im ganzen Land” betyder i hela landet. Vad gäller där?']],
    ['Vilket undantag finns i meningen om tåget?','”Aber nur” betyder men bara. Vad gäller då för den andra klassen?'],
    'Tåget är gratis ”nur in der zweiten Klasse”, bara i andra klass. Alltså kostar första klass.', LUX)
];

const A3 = [
  V('Vad är smartast att göra först?', 'fika nära stationen',
    [['gå direkt till museet','Vägen är kort. Men när öppnar museet, och vad är klockan nu?'],['ta en buss till museet','Hur långt är det till museet? Och är det öppet?']],
    ['Vad är klockan nu, och när öppnar museet?','”Halb zehn” är 9.30. Vad är redan ”offen”, öppet?'],
    'Klockan är 9.30 och museet öppnar 11. Caféet bredvid stationen är redan öppet, och till museet tar det bara fem minuter.', HOR('Wir sind jetzt am Bahnhof in Freiburg. Das Museum liegt nur fünf Minuten von hier, aber es macht erst um elf Uhr auf. Jetzt ist es halb zehn. Das Café neben dem Bahnhof ist schon offen.')),
  E('Det heter ”der Flughafen”. Vilka två ord passar i luckorna?', 'einen … Der',
    [['ein … Der','Den andra luckan stämmer. Men vad händer med ”der”-ord efter ”es gibt”?'],['einen … Den','Den första luckan stämmer. Men i den andra meningen är flygplatsen subjekt. Vilken form behövs då?']],
    ['Vad gör flygplatsen i varje mening: är den subjekt eller inte?','Efter ”es gibt” ändras artikeln. Framför ”liegt” är flygplatsen subjekt.'],
    'Hier gibt es einen Flughafen. Der Flughafen liegt im Norden = här finns en flygplats. Den ligger i norr. ”Es gibt” har ackusativ, och subjektet har nominativ.', TYS(null, 'Hier gibt es ___ Flughafen. ___ Flughafen liegt im Norden.')),
  N('Du ska åka fyra gånger på en dag. Hur många euro sparar du om du väljer det billigaste alternativet på skylten?', 1.4,
    [[10.4,'Det kostar fyra enkla resor. Vad kostar dagskortet, och vad är skillnaden?'],[9,'Det är priset på dagskortet. Hur mycket billigare är det än fyra resor?'],[6.4,'Du har jämfört med en resa. Hur många gånger ska du åka?']],
    ['Vad kostar fyra enkla resor tillsammans?','”So viele Fahrten, wie Sie möchten” = så många resor ni vill. Jämför det priset med fyra enkla resor.'],
    'Fyra resor: 4 · 2,60 = 10,40 euro. Dagskortet kostar 9,00 euro. 10,40 − 9,00 = 1,40 euro.', TYS('Fahrkarten', 'Eine Fahrt: 2,60 €', 'Tageskarte (so viele Fahrten, wie Sie möchten): 9,00 €')),
  S('Skriv de två orden som saknas. Det heter ”das Fahrrad”.', 'mit dem', ['mit einem','mit meinem','mit unserem'],
    [['mit das','Första ordet stämmer. Men vad händer med ”das” efter det ordet?'],['mit der','Den formen hör till ”die”-ord. Vilken artikel har Fahrrad?'],['mit den','Du är nära! Vilken bokstav ska det sista ordet sluta på?'],['mit','Det är första ordet. Vilken artikel behövs också?'],['auf dem','Artikeln stämmer. Vilket litet ord använder man om färdsätt?']],
    ['Hur säger man vilket färdmedel man åker med?','Efter det första ordet står dativ. Då får ”der” och ”das” samma form.'],
    'Wir fahren mit dem Fahrrad = vi cyklar. Efter ”mit” kommer dativ: das Fahrrad → mit dem Fahrrad.', 'Tänk på ordet för ”med” och på vad som händer med ”das” efter det. Vilka två ord blir det?', TYS(null, 'Heute nehmen wir nicht das Auto. Wir fahren ___ Fahrrad.')),
  E('En skylt på bussen är skriven till alla resenärer, med ”Sie”. Vilken skylt är rätt?', 'Bitte steigen Sie hier nicht ein.',
    [['Bitte steig hier nicht ein.','Vem talar man till med ”steig”: en kompis eller alla resenärer?'],['Bitte steigt Sie hier nicht ein.','”Sie” finns med. Men vilken ändelse har verbet när man säger Sie?']],
    ['Hur ser verbet ut när man säger ”Sie” till någon?','I en uppmaning med ”Sie” står verbet först och slutar på -en. Ordet ”Sie” kommer direkt efter.'],
    '”Steigen Sie bitte ein” är Sie-form, ”steig ein” är du-form. Skylten betyder: Gå inte på här.'),
  V('Vad har Lea och Tarek bestämt?', 'De gör båda sakerna, slottet först.',
    [['De väljer slottet och hoppar över badet.','Vad säger Lea efter ordet ”danach”?'],['De badar först och äter på slottet sedan.','Vad kommer efter ordet ”zuerst” i Leas svar?']],
    ['Vilka två platser föreslås i samtalet?','”Zuerst” betyder först och ”danach” betyder efter det. Vad står efter varje ord?'],
    '”Zuerst das Schloss … Danach fahren wir ans Wasser” = först slottet, sedan åker vi till vattnet.', WIEN),
  V('Varför vill Lea börja med slottet?', 'Det är inte så mycket folk där då.',
    [['Tunnelbanan går bara på förmiddagen.','Tunnelbanan nämns, men står det något om när den går?'],['Slottet ligger mitt i centrum.','Vad betyder ordet ”nicht” i Leas första replik?']],
    ['Vad säger Lea om förmiddagen?','”Noch ruhig” betyder fortfarande lugnt. Vad gör en plats lugn?'],
    '”Am Vormittag ist es dort noch ruhig” = på förmiddagen är det fortfarande lugnt där. Senare kommer det fler besökare.', WIEN),
  V('Samir har skrivit ”In Bern es gibt einen Fluss”. Vad ska ändras?', 'ordföljden: gibt före es',
    [['artikeln: ein i stället för einen','Det heter ”der Fluss”. Vad blir ”der”-ord efter ”es gibt”?'],['verbet: liegt i stället för gibt','Vill Samir säga att en flod finns, eller var en viss flod ligger?']],
    ['Vad står först i meningen?','Verbet står på plats två i en tysk huvudsats. Vilket ord står på plats två hos Samir?'],
    'In Bern gibt es einen Fluss. ”In Bern” är plats ett, och då kommer verbet ”gibt” på plats två.'),
  V('Vad ska passagerarna göra?', 'gå till en annan buss',
    [['vänta i bussen tills vägen öppnar','Vad ber rösten dem att göra: ”einsteigen” eller ”aussteigen”?'],['gå till fots ända till byn','Hur länge ska de gå, och vad väntar bakom bron?']],
    ['Kan bussen köra vidare?','”Aussteigen” är att gå av. Lyssna sedan efter vad som finns ”hinter der Brücke”.'],
    'Vägen är avstängd (gesperrt). Passagerarna går av och går fem minuter till en annan buss, som väntar bakom bron. ”Grüezi” är hej i Schweiz.', HOR('Grüezi! Unser Bus kann heute leider nicht weiterfahren, die Straße ist gesperrt. Bitte steigen Sie hier aus. Ein anderer Bus wartet hinter der Brücke. Sie gehen etwa fünf Minuten zu Fuß.'))
];

omrade({ arskurs:8, amne:'tyska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'tyska-ak8-resa-i-staden', spar:1, uppgift:A1[4] },
    { del:'tyska-ak8-resa-i-staden', spar:1, uppgift:A1[5] },
    { del:'tyska-ak8-resa-i-staden', spar:2, uppgift:A2[1] },
    { del:'tyska-ak8-resa-i-staden', spar:2, uppgift:A2[5] },
    { del:'tyska-ak8-resa-i-staden', spar:3, uppgift:A3[7] },
    { del:'tyska-ak8-resa-i-staden', spar:3, uppgift:A3[0] }
  ],
  delar:{
    'tyska-ak8-resa-i-staden': {
      titel:'Tyska: Auf Reisen',
      forklaring:[
        '”Es gibt” betyder det finns. Efter det får ”der”-orden en ny form: der See → Es gibt einen See. ”Die” och ”das” ändras inte: Es gibt eine Brücke. Es gibt ein Museum.',
        '”Liegt” säger var en viss sak ligger: Die Brücke liegt im Zentrum. Börjar meningen med platsen kommer verbet ändå på plats två: In Basel gibt es einen Zoo.',
        'Färdmedel har ”mit”: mit dem Zug (der), mit dem Auto (das), mit der U-Bahn (die). Att gå heter [[zu Fuß]]. Till en stad: nach Wien. Till en plats: zum Hafen, zur Brücke.',
        'På stationen köper du [[die Fahrkarte]]. [[Die Abfahrt|die abfahrt]] är när tåget går, [[die Ankunft|die ankunft]] är när det är framme. Du väntar på rätt [[Gleis|das gleis]]. Ibland måste du [[umsteigen]], och ibland har tåget [[Verspätung|die verspätung]].'
      ],
      exempel:{ titel:'Exempel: berätta om en sjö i Zürich', steg:[
        'Säg först att något finns. Det heter ”der See”, så artikeln blir ”einen”: In Zürich gibt es einen See.',
        'Säg sedan var den ligger. Nu är sjön känd och subjekt: Der See liegt im Süden der Stadt.',
        'Säg till sist hur du tar dig dit. Det heter ”die S-Bahn”, så det blir ”der” efter ”mit”: Ich fahre mit der S-Bahn zum See.'
      ] },
      ord:{
        'die fahrkarte':'biljetten. I Schweiz säger man ofta das Billett.',
        'die abfahrt':'avgången, när tåget eller bussen går',
        'die ankunft':'ankomsten, när tåget eller bussen är framme',
        'das gleis':'perrongen eller platsen där tåget stannar: Gleis 4',
        'umsteigen':'byta, från ett tåg eller en buss till en annan. Ich steige in Linz um.',
        'die verspätung':'förseningen',
        'zu fuß':'till fots',
        'der fluss':'floden, ån',
        'der hafen':'hamnen'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{ lang:'de',
        uppgift:'Du är guide för en dag i en stad som du hittar på. Skriv på tyska vad du säger till din grupp på morgonen, 5–7 meningar. Berätta vad som finns, var något ligger och hur ni tar er fram.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag använder ”es gibt” om något som finns i staden.','Jag använder ”liegt” om var något ligger.','Jag har med ett färdsätt: ”mit dem”, ”mit der” eller ”zu Fuß”.','Jag har med minst ett klockslag.'],
        exempel:'Guten Morgen! In Blauhafen gibt es einen Fluss.',
        modell:{
          1:'Guten Morgen! In Blauhafen gibt es einen Hafen. Das Museum liegt neben dem Hafen. Wir gehen zu Fuß zum Museum. Um zwölf Uhr essen wir. Am Nachmittag gibt es ein Konzert.',
          2:'Guten Morgen und willkommen in Blauhafen! Hier gibt es einen alten Hafen und viele kleine Cafés. Das Museum liegt im Zentrum. Um zehn Uhr fahren wir mit dem Bus dorthin. Um eins essen wir auf dem Markt. Am Nachmittag gehen wir zu Fuß zum Strand.',
          3:'Guten Morgen und willkommen in Blauhafen! Unsere Stadt ist groß, und es gibt einen alten Hafen und ein Museum über das Meer. Das Museum liegt direkt am Wasser. Um zehn Uhr fahren wir mit der U-Bahn zum Hafen. Dort steigen wir aus und gehen zu Fuß weiter. Um halb zwei fährt unser Schiff, also essen wir schon um zwölf Uhr. Am Abend sind wir wieder am Bahnhof.' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (tyska åk 8) === */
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
const TYSR = (...r) => TYS(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const TYSTAB = (...a) => ({ figure: TABELL(...a).figure.replace('class="lastext"', 'class="lastext" lang="de"') });
const NR = { instr:'Skriv meningens nummer.' };

/* Förenklad väderkarta över Österrike: KARTA({ Linz:['sol', 4], … }). Städerna ligger i rätt väderstreck */
const MOLN = (x, y) => `<path d="M${x - 14} ${y + 8}a7 7 0 0 1 1 -14a9 9 0 0 1 17 -3a7.500 7.500 0 0 1 9 17z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
const VADER = {
  sol:(x, y) => `<circle cx="${x}" cy="${y}" r="7" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(v => { const c = Math.cos(v * Math.PI / 180), s = Math.sin(v * Math.PI / 180); return `<line x1="${(x + 10 * c).toFixed(1)}" y1="${(y + 10 * s).toFixed(1)}" x2="${(x + 15 * c).toFixed(1)}" y2="${(y + 15 * s).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>`; }).join(''),
  moln:(x, y) => MOLN(x, y),
  regn:(x, y) => MOLN(x, y - 4) + [-8, 0, 8].map(d => `<line x1="${x + d}" y1="${y + 8}" x2="${x + d - 3}" y2="${y + 15}" stroke="currentColor" stroke-width="1.8"/>`).join(''),
  sno:(x, y) => MOLN(x, y - 4) + [-9, 0, 9].map(d => `<path d="M${x + d - 3} ${y + 11}h6M${x + d} ${y + 8}v6M${x + d - 2} ${y + 9}l4 4M${x + d + 2} ${y + 9}l-4 4" fill="none" stroke="currentColor" stroke-width="1.1"/>`).join(''),
  vind:(x, y) => `<path d="M${x - 16} ${y - 4}h22a5 5 0 1 0 -5 -5M${x - 16} ${y + 2}h30M${x - 16} ${y + 8}h20a4 4 0 1 1 -4 4" fill="none" stroke="currentColor" stroke-width="1.8"/>`
};
const NAMN = { sol:'sol', moln:'moln', regn:'moln med regn', sno:'moln med snö', vind:'blåst' };
const PLATS = { Linz:[150, 30, 'i norr'], Wien:[248, 62, 'i öster'], Innsbruck:[56, 104, 'i väster'], Graz:[196, 132, 'i söder'] };
const KARTA = data => { const g = t => String(t).replace('-', '−') + ' °C', l = Object.entries(PLATS);
  return { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Förenklad väderkarta över Österrike. ${l.map(([n, p]) => `${n} ${p[2]}: ${NAMN[data[n][0]]}, ${g(data[n][1])}`).join('. ')}."><rect x="2" y="2" width="296" height="196" rx="10" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M30 58V24M24 32L30 22L36 32" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="30" y="74" text-anchor="middle" style="font-size:14px">N</text>${l.map(([n, [x, y]]) => VADER[data[n][0]](x, y) + `<text x="${x}" y="${y + 32}" text-anchor="middle" style="font-size:14px">${n}</text><text x="${x}" y="${y + 49}" text-anchor="middle" style="font-size:14px">${g(data[n][1])}</text>`).join('')}</svg>` }; };

const FOHN = TYS('Der warme Wind',
  'Ich heiße Valentin und wohne in Innsbruck. Die Stadt liegt in Österreich zwischen hohen Bergen. Im Winter ist es hier oft kalt.',
  'Manchmal kommt aber der Föhn. Das ist ein warmer, trockener Wind aus den Bergen. Dann steigt die Temperatur schnell, und der Schnee auf den Straßen schmilzt.',
  'Meine Nachbarin mag den Föhn nicht, denn er ist oft laut. Ich finde ihn gut: Ich kann ohne dicke Jacke Fahrrad fahren.');

const B1 = [
  V('Hur är vädret i Salzburg mitt på dagen?', 'soligt',
    [['kyligt','När blir det kyligt, enligt rösten: på dagen eller på kvällen?'],['molnigt','Hör du något om moln? Vad gör ”die Sonne”?']],
    ['Vilket väderord hör du i den andra meningen?','”Den ganzen Tag” betyder hela dagen. Vad händer då?'],
    '”Heute scheint den ganzen Tag die Sonne” = i dag skiner solen hela dagen. Först på kvällen blir det kyligt (kühl).', HOR('Guten Morgen aus Salzburg! Heute scheint den ganzen Tag die Sonne. Am Abend wird es kühl.')),
  E('Himlen blir mörk, och långt borta mullrar det. Vad är på väg? Välj rätt mening.', 'Es gibt ein Gewitter.',
    [['Es gibt ein Gewicht.','Orden liknar varandra. ”Gewicht” betyder vikt. Vilket ord betyder åska?'],['Es ist sehr windig.','Det handlar om blåst. Vilket väder mullrar?']],
    ['Vad kallas vädret när det mullrar och blixtrar?','Ordet för åskväder är ”das”-ord och hör ihop med ”es gibt”. Se upp med ord som liknar varandra.'],
    '”Es gibt ein Gewitter” = det blir åska. När åskan redan är här kan man säga ”Es blitzt und donnert”. ”Das Gewicht” betyder vikt.'),
  S('Skriv ordet som saknas. Det är motsatsen till ”warm”.', 'kalt', ['sehr kalt','eiskalt','eisig','kühl','frostig'],
    [['kall','Så heter det på svenska. Vilken bokstav slutar det tyska ordet på?'],['kold','Det liknar danska och engelska. Vilken vokal har det tyska ordet?'],['varm','Behöver man mössa och vantar då? Vad är motsatsen?']],
    ['Varför behöver man mössa och vantar?','Ordet börjar på k och har fyra bokstäver. Det liknar det svenska ordet men slutar på en annan konsonant.'],
    'Nimm Mütze und Handschuhe mit! Es ist sehr kalt. = Ta med mössa och vantar! Det är mycket kallt.', 'När behöver man mössa och vantar? Vad är motsatsen till ”warm”?', TYS(null, 'Nimm Mütze und Handschuhe mit! Heute ist es sehr ___.')),
  V('Hur kallt är det i Davos?', '−11 °C',
    [['11 °C','Vilket litet ord kommer före talet?'],['−12 °C','Hör du ”elf” eller ”zwölf”?']],
    ['Vilket tal hör du, och vad kommer före det?','”Elf” kommer direkt efter ”zehn” när man räknar.'],
    '”Es sind minus elf Grad” = det är elva minusgrader. På tyska säger man ”minus” före talet.', HOR('In Davos in der Schweiz liegt heute viel Schnee. Es sind minus elf Grad.')),
  E('Titta på väderkartan. Vilken mening stämmer?', 'Im Süden schneit es.',
    [['Im Westen regnet es.','Vilken stad ligger i väster, till vänster på kartan? Vad visar bilden där?'],['Im Osten ist es windig.','Vilken stad ligger i öster, till höger på kartan? Vad visar bilden där?']],
    ['Vilket väderstreck betyder ”Norden”, ”Osten”, ”Süden” och ”Westen”?','Pilen med N pekar mot norr. Söder är längst ner, väster till vänster och öster till höger.'],
    'Graz ligger i söder, och där visar bilden snö: Im Süden schneit es. I väster (Innsbruck) är det sol och i öster (Wien) molnigt.', KARTA({ Linz:['regn', 5], Wien:['moln', 7], Innsbruck:['sol', 2], Graz:['sno', -1] })),
  V('Ordet ”morgen” finns två gånger. Vad betyder det den andra gången?', 'i morgon',
    [['morgonen','Så är det i hälsningen, efter ”Guten”. Vad visar att den sista meningen handlar om nästa dag?'],['i dag','Vilket ord i texten betyder i dag? Är det samma ord?']],
    ['Vad jämförs med ”heute” i texten?','”Guten Morgen” är en hälsning. Den sista meningen berättar om en annan dag än i dag.'],
    '”Der Morgen” är morgonen, som i ”Guten Morgen”. ”Morgen” utan artikel om en annan dag betyder i morgon: i morgon regnar det.', TYS(null, 'Guten Morgen! Heute ist es windig. Morgen regnet es.')),
  E('Termometern visar tjugo grader. Vad säger du?', 'Es sind zwanzig Grad.',
    [['Es sind zwanzig Grade.','Du har rätt verb. Men ändras ordet för grader när det står efter ett tal?'],['Es haben zwanzig Grad.','Vill du säga att det är eller att de har tjugo grader?']],
    ['Vilket verb betyder är, när det gäller flera?','Ordet för grader ser likadant ut efter alla tal, precis som ”Euro”.'],
    'Es sind zwanzig Grad = det är tjugo grader. ”Grad” får ingen ändelse efter ett tal.'),
  V('Dana är i Eupen och hänger ut tvätt på morgonen. När behöver tvätten senast tas in?', 'före klockan 15',
    [['före klockan 11','Vad står det om förmiddagen, ”am Vormittag”: regnar det då?'],['före klockan 20','När börjar regnet? Är tvätten torr då?']],
    ['När börjar regnet?','”Um drei Uhr” kommer efter ”am Vormittag”. Är det natt eller eftermiddag?'],
    '”Um drei Uhr beginnt der Regen” = klockan tre på eftermiddagen börjar regnet. På förmiddagen är det molnigt men torrt.', TYS('Das Wetter in Eupen', 'Am Vormittag ist es bewölkt, aber es regnet nicht. Um drei Uhr beginnt der Regen.', 'Am Abend ist es wieder trocken, und der Himmel ist klar.')),
  N('Vilken mening är inte rätt på tyska?', 2,
    [[1,'”Bewölkt” är ett adjektiv, molnigt. Passar det efter ”es ist”?'],[3,'”Windig” är ett adjektiv, blåsigt. Passar det efter ”es ist”?']],
    ['Vilka väderord är adjektiv, och vilket är ett verb?','Ett verb behöver inget ”ist” framför sig.'],
    'Mening 2 ska vara ”Es schneit” = det snöar. ”Schneien” är ett verb. Adjektiven har ”ist”: Es ist bewölkt, es ist windig.', { ...TYSR('Es ist heute bewölkt.','Es ist schneit heute.','Es ist heute windig.'), ...NR })
];

const B2 = [
  V('Hur är vädret i Zürich?', 'dimmigt',
    [['soligt','Vilken stad har sol? Lyssna efter namnet före väderordet.'],['snöigt','Var snöar det: i staden eller ”in den Bergen”?']],
    ['Vilka tre platser nämner rösten?','Hoppa över Genève (Genf) och bergen. Vilket väderord kommer efter Zürich?'],
    '”In Zürich gibt es Nebel” = i Zürich är det dimma. Sol är det i Genève, och snö i bergen.', HOR('Das Wetter in der Schweiz: In Genf scheint die Sonne bei neun Grad. In Zürich gibt es Nebel, und es sind nur vier Grad. In den Bergen schneit es.')),
  N('Hur många grader kallare blir det i Hamburg?', 7,
    [[23,'Du har lagt ihop talen. Hur räknar man ut en skillnad?'],[8,'Så många grader blir det i morgon. Hur många är det i dag?'],[15,'Så många grader är det i dag. Hur många blir det i morgon?']],
    ['Vilka två tal hör du?','”Kälter” betyder kallare. Jämför dagens tal med morgondagens.'],
    '15 − 8 = 7 grader kallare. ”Morgen wird es kälter” = i morgon blir det kallare.', HOR('Heute sind es in Hamburg noch fünfzehn Grad. Morgen wird es kälter: Dann sind es nur acht Grad.')),
  S('Skriv väderordet som saknas. Det börjar på w.', 'windig', ['sehr windig'],
    [['wind','Det är substantivet, vind. Vilken ändelse gör det till ett adjektiv, som i ”sonnig”?'],['winden','Du är nära! Vilken ändelse har väderord som ”sonnig”?'],['warm','Får värme en hatt att flyga i väg? Vad är det som öppnar dörren?']],
    ['Vad får en hatt att flyga i väg?','Adjektivet slutar på samma sätt som ”sonnig”.'],
    'Es ist sehr windig = det blåser mycket. Der Wind → windig, die Sonne → sonnig.', 'Vad är det som tar hatten? Gör ett adjektiv av det ordet, som ”sonnig” av ”Sonne”.', TYS(null, 'Mein Hut fliegt weg, und die Tür geht von allein auf. Es ist sehr ___.')),
  V('Alma vill promenera utan regn, snö och stark blåst. Vilken stad på kartan passar bäst?', 'Wien',
    [['Linz','Vad betyder linjerna vid Linz? Vill Alma ha det vädret?'],['Graz','Där är det varmast. Men vad faller från molnet?']],
    ['Vilka tre sorters väder vill Alma slippa?','Gå igenom städerna en i taget och stryk dem som har något Alma vill slippa.'],
    'Wien har bara moln. Linz har blåst, Innsbruck snö och Graz regn. På tyska: In Wien ist es bewölkt.', KARTA({ Linz:['vind', 5], Wien:['moln', 8], Innsbruck:['sno', -3], Graz:['regn', 10] })),
  E('Nu är det varmt, men i natt blir det kallt. Vad säger du?', 'In der Nacht wird es kalt.',
    [['In der Nacht will es kalt.','”Will” betyder vill. Vilket ord betyder blir?'],['In der Nacht es wird kalt.','Vad står på plats två i en tysk mening? Räkna från ”In der Nacht”.']],
    ['Vilket verb betyder blir, och var ska det stå?','”In der Nacht” är plats ett. Verbet kommer direkt efter.'],
    'In der Nacht wird es kalt = i natt blir det kallt. ”Wird” kommer av ”werden”, bli. Verbet står på plats två.'),
  V('Vad händer i Innsbruck när ”der Föhn” kommer?', 'Snön på gatorna smälter.',
    [['Det börjar snöa i bergen.','Vad står det om snön: kommer den eller försvinner den?'],['Det blir kallare i staden.','Vad betyder ”steigt die Temperatur”? Vilket ord beskriver vinden?']],
    ['Är vinden varm eller kall?','”Schmilzt” kommer av ”schmelzen”. Vad händer med snö i varm vind?'],
    '”Der Schnee auf den Straßen schmilzt” = snön på gatorna smälter. Föhn är en varm och torr vind från bergen.', FOHN),
  V('När regnar det?', 'i dag på morgonen',
    [['i morgon bitti','”Heute Morgen” hör ihop. Vilken dag är ”heute”?'],['i morgon eftermiddag','Vad händer i morgon, enligt meningen: regn eller sol?']],
    ['Vilka två ord står först i meningen, och vad betyder de tillsammans?','”Heute Morgen” är en del av dagen i dag. ”Morgen” ensamt är nästa dag.'],
    '”Heute Morgen” = i dag på morgonen. ”Morgen” = i morgon, och då skiner solen. I morgon bitti heter ”morgen früh”.', TYS(null, 'Heute Morgen regnet es, aber morgen scheint die Sonne.')),
  L('Ordna samtalet mellan två kompisar.', ['—Dann gehen wir lieber ins Hallenbad.','—Gehen wir heute an den See?','—Gute Idee! Dort ist das Wetter egal.','—Besser nicht. Am Nachmittag gibt es ein Gewitter.'], 'BDAC',
    ['Vilken replik är ett förslag om att vara utomhus?','”Das Hallenbad” är en simhall. Varför kommer någon på den idén?'],
    'Först förslaget om sjön (B), sedan varningen för åska (D), det nya förslaget (A) och till sist svaret ”bra idé” (C). Vid åska ska man inte bada ute.', 'Vad är problemet med det första förslaget, och vilken replik löser det?'),
  V('Varför gillar Valentin ”der Föhn”?', 'Det går att cykla utan varm jacka.',
    [['Vinden är tyst och lugn.','Vad säger grannen om ljudet? Vad betyder ”laut”?'],['Det går att åka skidor på gatan.','Vad händer med snön på gatorna när vinden kommer?']],
    ['Vad skriver Valentin efter ”Ich finde ihn gut”?','”Ohne” betyder utan. Vad kan Valentin göra utan något?'],
    '”Ich kann ohne dicke Jacke Fahrrad fahren” = jag kan cykla utan tjock jacka. Grannen tycker att vinden är för högljudd.', FOHN)
];

const B3 = [
  V('Du är i norra delen av landet hela helgen och vill paddla i sol. Vilken dag passar?', 'söndagen',
    [['lördagen','Vad säger rösten om norr på lördagen? Blanda inte ihop det med söder.'],['ingen av dagarna','Vad händer med regnet på söndagen? Var hamnar det?']],
    ['Hur är vädret i norr den första dagen?','”Umgekehrt” betyder tvärtom. Vad blir det då av sol och regn?'],
    'På lördagen regnar det i norr. På söndagen är det tvärtom: regnet drar söderut och solen skiner i norr.', HOR('Hier ist das Wetter für das Wochenende. Am Samstag ist es im Süden sonnig, aber im Norden regnet es. Am Sonntag ist es umgekehrt: Der Regen zieht in den Süden, und im Norden scheint die Sonne.')),
  V('Vilken dag ändras temperaturen mest?', 'på onsdagen',
    [['på måndagen','Skillnaden är 7 grader. Finns det en dag med större skillnad?'],['på tisdagen','Skillnaden är 3 grader. Räkna ut de andra dagarna också. Vilken är störst?']],
    ['Hur stor är skillnaden mellan ”Morgen” och ”Mittag” varje dag?','Från −1 till 0 är ett steg. Hur många steg är det sedan upp till 10?'],
    'Montag: 9 − 2 = 7. Dienstag: 7 − 4 = 3. Mittwoch: från −1 till 10 är 11 grader. Mittwoch är onsdag.', TYSTAB('Temperatur in Vaduz', ['Tag','Morgen','Mittag'], [['Montag','2 °C','9 °C'],['Dienstag','4 °C','7 °C'],['Mittwoch','−1 °C','10 °C']])),
  S('Skriv verbet som saknas. Tänk på ändelsen efter ”es”.', 'schneit', ['viel schneit','genug schneit','stark schneit'],
    [['schneien','Det är rätt verb i infinitiv. Vilken ändelse får det efter ”es”?'],['schnee','Det är substantivet, snö. Vilket verb hör till det?'],['geschneit','Den formen handlar om något som redan har hänt. Vad passar till ”morgen”?'],['regnet','Kan man bygga en ”Schneemann” av regn?']],
    ['Vad måste hända för att man ska kunna bygga en ”Schneemann”?','Verbet hör till ”der Schnee”. Efter ”es” får det ändelsen -t, också i bisatsen.'],
    'Wenn es morgen schneit, bauen wir einen Schneemann = om det snöar i morgon bygger vi en snögubbe. Tyskan använder presens om framtiden.', 'Vad behövs för en snögubbe? Vilket verb hör till det ordet, och hur slutar det efter ”es”?', TYS(null, 'Wenn es morgen ___, bauen wir einen Schneemann.')),
  E('Hiba har skrivit ”Morgen es regnet in Bonn”. Vilken rättning stämmer helt?', 'Morgen regnet es in Bonn.',
    [['Morgen regnen es in Bonn.','Ordföljden är rätt. Men vilken ändelse har verbet efter ”es”?'],['Morgen ist es regnet in Bonn.','Verbet står på plats två. Men behövs ”ist” när det redan finns ett verb?']],
    ['Vilket ord står på plats två hos Hiba, och vilket borde stå där?','”Morgen” är plats ett. Behåll verbets form och byt plats på två ord.'],
    'Morgen regnet es in Bonn. När meningen börjar med ett tidsord kommer verbet på plats två och ”es” efter verbet.'),
  V('Många säger ”Es gibt kein schlechtes Wetter, nur falsche Kleidung”. Vem följer det talesättet?', 'Lo, som går ut i regn med stövlar.',
    [['Kim, som väntar inne tills regnet slutar.','Tycker Kim att vädret är dåligt eller att kläderna är fel?'],['Robin, som bara cyklar när solen skiner.','Vad är det som bestämmer för Robin: vädret eller kläderna?']],
    ['Vad är problemet enligt talesättet: vädret eller något annat?','”Falsche Kleidung” betyder fel kläder. Vad ska man alltså göra när det regnar?'],
    'Talesättet betyder: Det finns inget dåligt väder, bara fel kläder. Lo tar på sig rätt kläder och går ut ändå. Samma talesätt finns på svenska.'),
  E('En radioröst ger alla lyssnare ett råd och säger ”Sie” till dem. Vilken mening är rätt? Det heter ”der Schal”.', 'Nehmen Sie heute einen Schal mit!',
    [['Nimm heute einen Schal mit!','Artikeln stämmer. Men vem talar man till med ”nimm”?'],['Nehmen Sie heute ein Schal mit!','Tilltalet stämmer. Men vad händer med ”der”-ord som är objekt?']],
    ['Vilka två saker behöver du kontrollera?','Kontrollera tilltalet, du eller Sie, och artikeln framför ”Schal” som objekt.'],
    'Nehmen Sie heute einen Schal mit! = Ta med en halsduk i dag! ”Nehmen Sie” är Sie-form, och der Schal blir ”einen Schal” som objekt.'),
  N('Titta på väderkartan. Vilken mening stämmer inte?', 3,
    [[1,'Vilken stad ligger i väster? Jämför temperaturen där med den i söder.'],[2,'Vilken stad ligger i öster? Jämför temperaturen där med den i norr.']],
    ['Vilken stad ligger i varje väderstreck?','Kontrollera två saker i varje mening: vädret och jämförelsen. ”Kälter” är kallare, ”wärmer” är varmare.'],
    'Mening 3 stämmer inte: i norr är det 3 °C och i söder −1 °C, så norr är varmare. ”Bewölkt” stämmer, men inte ”kälter”.', { figure: KARTA({ Linz:['moln', 3], Wien:['vind', 6], Innsbruck:['sol', -4], Graz:['sno', -1] }).figure + TYSR('Im Westen scheint die Sonne, aber es ist kälter als im Süden.','Im Osten ist es windig und wärmer als im Norden.','Im Norden ist es bewölkt und kälter als im Süden.').figure, ...NR }),
  V('Varför ber Mia om ett paraply?', 'Jackan skyddar inte mot regnet.',
    [['Paraplyet är kvar på tåget.','Säger Mia något om att ha glömt ett paraply? Vad har Mia på sig?'],['Den som hämtar har inget paraply.','Vad säger Mia om det stora paraplyet hemma? Och vem har problem med vädret just nu?']],
    ['Vad säger Mia om sina kläder?','”Dünn” betyder tunn. Vad händer med en tunn jacka när det regnar ”stark”?'],
    '”Hier regnet es stark, aber ich habe nur eine dünne Jacke dabei” = det regnar mycket, men jag har bara en tunn jacka med mig.', HOR('Hallo Oma, hier ist Mia. Ich sitze im Zug nach Luxemburg. Hier regnet es stark, aber ich habe nur eine dünne Jacke dabei. Kannst du zum Bahnhof kommen? Und bring bitte den großen Regenschirm mit!')),
  V('Varför åker många upp på berget?', 'De vill komma upp ur dimman.',
    [['De vill se dimman på nära håll.','Var ligger dimman: nere i dalen eller uppe på berget?'],['De vill komma undan solen i dalen.','Var skiner solen, enligt texten?']],
    ['Hur är vädret nere, och hur är det uppe?','”Im Tal” är i dalen. ”Deshalb” betyder därför. Vad är skälet i meningen före?'],
    'I dalen ligger det dimma (Nebel), men uppe på berget skiner solen samtidigt. ”Deshalb” (därför) åker många upp.', TYS('Herbst in den Bergen', 'Im Herbst liegt im Tal oft Nebel. Man sieht kaum das Nachbarhaus. Oben auf dem Berg scheint zur gleichen Zeit die Sonne.', 'Deshalb fahren viele Menschen am Sonntag nach oben.'))
];

omrade({ arskurs:8, amne:'tyska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'tyska-ak8-vaderrapporten', spar:1, uppgift:B1[1] },
    { del:'tyska-ak8-vaderrapporten', spar:1, uppgift:B1[7] },
    { del:'tyska-ak8-vaderrapporten', spar:2, uppgift:B2[1] },
    { del:'tyska-ak8-vaderrapporten', spar:2, uppgift:B2[3] },
    { del:'tyska-ak8-vaderrapporten', spar:3, uppgift:B3[3] },
    { del:'tyska-ak8-vaderrapporten', spar:3, uppgift:B3[0] }
  ],
  delar:{
    'tyska-ak8-vaderrapporten': {
      titel:'Tyska: Das Wetter',
      forklaring:[
        'I en väderrapport letar du efter tre saker: platsen, vädret och hur många grader det är. Resten kan du hoppa över.',
        'Regn och snö har egna verb: Es regnet. Es schneit. Andra väderord är adjektiv och har ”ist”: Es ist sonnig, windig, [[bewölkt]]. Åska och dimma har ”es gibt”: Es gibt [[ein Gewitter|das gewitter]]. Es gibt [[Nebel|der nebel]].',
        'Grader: Es sind zehn Grad. Es sind minus fünf Grad. Väderstreck: im Norden, im Osten, im Süden, im Westen. På en tysk karta står O för Osten, alltså öster.',
        '”Morgen” har två betydelser: ”Guten Morgen” och ”heute Morgen” handlar om morgonen, men ”Morgen regnet es” betyder i morgon. Om framtiden räcker det med presens. [[Wird|wird]] betyder blir: Morgen wird es kalt.'
      ],
      exempel:{ titel:'Exempel: lyssna efter tre saker', steg:[
        'Du hör: ”Im Osten ist es heute sonnig. In Dresden sind es siebzehn Grad.”',
        'Platsen: ”im Osten”, i öster. Namnet Dresden hör till samma område.',
        'Vädret: ”sonnig”, soligt. Ordet kommer efter ”ist”.',
        'Graderna: ”siebzehn”, 17. Talet kommer precis före ”Grad”.'
      ] },
      ord:{
        'bewölkt':'molnigt',
        'das gewitter':'åskvädret',
        'der nebel':'dimman',
        'der grad':'graden: zehn Grad, utan ändelse',
        'der regenschirm':'paraplyet',
        'wird':'blir, av verbet werden',
        'trocken':'torr, torrt',
        'der himmel':'himlen',
        'kälter':'kallare. Wärmer betyder varmare.',
        'heute morgen':'i dag på morgonen'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{ lang:'de',
        uppgift:'En påhittad person arbetar på en väderstation högt uppe på ett berg. Skriv personens anteckning för i dag på tyska, 5–7 meningar. Berätta om vädret nu, hur många grader det är och vad som väntar i morgon.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag berättar om minst två sorters väder.','Jag har med hur många grader det är.','Jag berättar om i morgon, med ordet ”morgen”.','Verbet står på plats två, också efter ett tidsord.'],
        exempel:'Heute ist Mittwoch. Es ist sehr windig.',
        modell:{
          1:'Heute ist Montag. Es schneit, und es ist windig. Es sind minus sechs Grad. Ich sehe das Tal nicht. Morgen scheint die Sonne.',
          2:'Heute ist Dienstag, und ich bin oben auf dem Berg. Am Morgen gibt es viel Nebel. Am Nachmittag scheint die Sonne, aber es ist sehr windig. Es sind minus vier Grad. Morgen schneit es wieder. Ich trinke heißen Tee und schreibe die Zahlen auf.',
          3:'Heute ist Freitag, und das Wetter ändert sich schnell. Am Morgen ist der Himmel noch klar, und ich sehe drei Seen im Tal. Um zwölf Uhr sind es minus zwei Grad. Am Nachmittag kommen dunkle Wolken, und es schneit stark. Der Wind ist so laut, dass ich das Radio nicht höre. Morgen wird es kälter, aber trocken. Dann kann ich endlich den Schnee vor der Tür wegräumen.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (tyska åk 8) === */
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
const TYSR = (...r) => TYS(null, ...r.map((x, i) => `${i + 1}. ${x}`));
const NR = { instr:'Skriv meningens nummer.' };

const FLOH = TYS('Auf dem Flohmarkt in Wien',
  '—Grüß Gott! Suchen Sie etwas Besonderes?', '—Ja, ein Geschenk für meinen Bruder. Was kostet diese Uhr?', '—Die kostet fünfundzwanzig Euro.',
  '—Oh, das ist zu viel für mich. Haben Sie etwas anderes?', '—Ja, dieses Kartenspiel. Es ist alt, aber alle Karten sind da. Sieben Euro.',
  '—Perfekt, mein Bruder spielt gern Karten. Ich nehme es.', '—Brauchen Sie ein Sackerl?', '—Ja, bitte. Dann wird das Spiel im Regen nicht nass.');
const MAIL = TYS('Falsche Farbe',
  'Guten Tag,',
  'in meinem Paket ist ein schwarzer Regenschirm. Auf der Rechnung steht aber: Regenschirm, gelb. Der schwarze ist auch schön, aber ich brauche den Schirm für ein Theaterstück. Dort muss er gelb sein.',
  'Können Sie mir bitte den richtigen schicken? Den schwarzen schicke ich dann zurück.',
  'Mit freundlichen Grüßen', 'Noah Lind');

const C1 = [
  V('Vad letar kunden efter?', 'en cykelhjälm',
    [['en blå cykel','Cykeln nämns. Men vilket ord kommer direkt efter ”Ich suche”?'],['en blå mössa','Vad betyder ”Helm”? Vad ska saken användas till?']],
    ['Vilket ord kommer efter ”Ich suche einen …”?','”Für mein Fahrrad” säger vad saken ska användas till.'],
    '”Ich suche einen Helm für mein Fahrrad” = jag letar efter en hjälm till min cykel. Den ska vara blå.', HOR('Guten Tag. Ich suche einen Helm für mein Fahrrad. Er soll blau sein.')),
  E('Du vill veta vad en lampa kostar. Vad frågar du?', 'Was kostet die Lampe?',
    [['Wie kostet die Lampe?','”Wie” betyder hur. Vilket frågeord betyder vad?'],['Was kosten die Lampe?','Rätt frågeord. Men hur många lampor gäller det? Vilken ändelse får verbet då?']],
    ['Gäller frågan en sak eller flera?','En sak har ”kostet”, flera saker har ”kosten”. Frågeordet betyder vad.'],
    'Was kostet die Lampe? = vad kostar lampan? Om flera saker: Was kosten die Lampen?'),
  S('Skriv ordet som saknas. Det är platsen där man betalar.', 'Kasse', ['die Kasse','Kassa','die Kassa'],
    [['Kasten','Det betyder låda. Vad heter platsen där man betalar?'],['Kase','Du är nära! Vilken bokstav ska vara dubbel?'],['Käse','Det betyder ost. Vad heter platsen där man betalar?']],
    ['Vart går man med varorna till sist?','Ordet börjar på K och har fem bokstäver.'],
    'An der Kasse = vid kassan. I Österrike säger man också ”die Kassa”.', 'Vart går man i affären för att betala? Ordet börjar på K.', TYS(null, '—Wo kann ich bezahlen?', '—An der ___, gleich neben der Tür.')),
  E('Det heter ”der Rucksack”. Vilket ord passar i luckan?', 'einen',
    [['ein','Så heter det i ”Das ist ein Rucksack”. Vad händer när ryggsäcken är det man söker?'],['eine','Den formen hör till ”die”-ord. Vilken artikel har Rucksack?']],
    ['Vem söker, och vad är det som söks?','Det som söks är objekt. Då ändras artikeln för ”der”-ord, men inte för ”die” och ”das”.'],
    'Ich suche einen Rucksack = jag letar efter en ryggsäck. Efter ”suchen”: der → einen, die → eine, das → ein.', TYS(null, 'Guten Tag! Ich suche ___ Rucksack für die Schule.')),
  N('Vad kostar koppen, ”die Tasse”? Svara i euro.', 3.8,
    [[5,'Det är priset på tallriken, ”der Teller”. Vilket pris kommer efter ”die Tasse”?'],[8.8,'Du har lagt ihop priserna. Vad kostar bara koppen?'],[3.18,'Hör du ”achtzehn” eller ”achtzig”?']],
    ['Vilka två saker nämns, och i vilken ordning?','I priser säger man euro mellan talen. Det som kommer efter är centen.'],
    '”Die Tasse kostet drei Euro achtzig” = koppen kostar 3,80 euro. Tallriken kostar 5 euro.', HOR('Der Teller kostet fünf Euro, und die Tasse kostet drei Euro achtzig.')),
  E('Det heter ”die Mütze”. Vilket ord passar i luckan?', 'sie',
    [['ihn','”Ihn” passar till ”der”-ord. Vilken artikel har Mütze?'],['es','”Es” passar till ”das”-ord. Vilken artikel har Mütze?']],
    ['Vilken artikel har ordet: der, die eller das?','Som objekt: der → ihn, das → es. Vad blir ”die”?'],
    'Die Mütze → Ich nehme sie = jag tar den.', TYS(null, '—Die Mütze kostet elf Euro.', '—Gut, ich nehme ___.')),
  V('När är affären öppen?', 'på fredag klockan 17',
    [['på lördag klockan 15','Vilken tid stänger affären på ”Samstag”?'],['på söndag klockan 11','Vad betyder ”geschlossen”?']],
    ['Vilka veckodagar står på skylten?','”Samstag” är lördag. Jämför varje tid med raden för den dagen.'],
    'Montag bis Freitag är det öppet 9–18, så fredag klockan 17 går bra. På lördagar stänger affären klockan 13. ”Geschlossen” betyder stängt.', TYS('Öffnungszeiten', 'Montag bis Freitag: 9–18 Uhr', 'Samstag: 9–13 Uhr', 'Sonntag: geschlossen')),
  V('Vad vill kunden göra?', 'titta runt på egen hand',
    [['prova något i butiken','Nämner kunden någon sak eller storlek?'],['få hjälp att hitta något','Vad svarar kunden på frågan om hjälp: ja eller nej?']],
    ['Tackar kunden ja eller nej till hjälp?','”Schauen” betyder titta, och ”nur” betyder bara.'],
    '”Nein danke, ich schaue nur” = nej tack, jag tittar bara.', TYS(null, '—Guten Tag! Brauchen Sie Hilfe?', '—Nein danke, ich schaue nur.')),
  N('Vilken mening är inte rätt på tyska?', 2,
    [[1,'”Das Buch” är en sak. Passar ”kostet” då?'],[3,'”Die Socken” är flera. Passar ”kosten” då?']],
    ['Gäller varje mening en sak eller flera?','En sak har ”kostet” och flera saker har ”kosten”.'],
    'Mening 2 ska vara ”Was kosten die Schuhe?” = vad kostar skorna? Skorna är flera.', { ...TYSR('Was kostet das Buch?','Was kostet die Schuhe?','Was kosten die Socken?'), ...NR })
];

const C2 = [
  N('Hur många euro kostar det stora tältet?', 98,
    [[89,'Du har hört rätt siffror. Vilken av dem säger man först på tyska: entalet eller tiotalet?'],[63,'Det är priset på det lilla tältet. Vad säger rösten om ”das große”?'],[36,'Vilket tält gäller det talet, och vilken siffra är ental?']],
    ['Vilket pris hör till ”klein” och vilket hör till ”groß”?','På tyska säger man entalet före tiotalet: ”einundzwanzig” är 21.'],
    '”Achtundneunzig” = acht (8) + neunzig (90) = 98. Det lilla tältet kostar dreiundsechzig, 63 euro.', HOR('Das kleine Zelt kostet dreiundsechzig Euro. Das große ist leider teurer, es kostet achtundneunzig Euro.')),
  E('På hyllan står skor i storlek 38, men du letar efter 40. Vad frågar du expediten?', 'Haben Sie die Schuhe auch in Größe 40?',
    [['Haben Sie die Schuhe auch auf Größe 40?','Nästan! Vilket litet ord använder tyskan framför storleken?'],['Hast du die Schuhe auch in Größe 40?','Språket är rätt. Men hur talar man oftast till en vuxen expedit?']],
    ['Vilket tilltal passar till personalen?','Kontrollera två saker: verbet till ”Sie” och det lilla ordet framför ”Größe”.'],
    'Haben Sie die Schuhe auch in Größe 40? = Har ni skorna i storlek 40 också? Man säger ”in Größe”.'),
  S('Skriv verbet som saknas. Det betyder att prova kläder.', 'anprobieren', ['mal anprobieren','einmal anprobieren','probieren','anziehen'],
    [['proben','Det betyder öva, till exempel en pjäs. Vilket verb gäller kläder?'],['versuchen','Det betyder försöka. Vilket verb gäller kläder?'],['prüfen','Det betyder kontrollera. Vilket verb gäller kläder?']],
    ['Vad gör man i ett provrum?','Verbet börjar på ”an-” och slutar på ”-ieren”. Efter ”kann ich” står det i infinitiv sist.'],
    'Kann ich die Hose anprobieren? = kan jag prova byxorna? ”Die Kabine” är provrummet.', 'Vad gör man i ”die Kabine”? Verbet börjar på ”an-”.', TYS(null, '—Kann ich die Hose ___?', '—Ja, natürlich. Die Kabine ist dort links.')),
  E('Det heter ”der Tisch”. Vilket svar passar?', 'Ich nehme ihn.',
    [['Ich nehme er.','”Er” är subjekt: Er ist schön. Vilken form behövs när bordet är objekt?'],['Ich nehme es.','På svenska heter det bordet, med -et. Men vilken artikel har ordet på tyska?']],
    ['Är bordet subjekt eller objekt i meningen?','Följ den tyska artikeln, inte den svenska. ”Der”-ord får en egen form som objekt.'],
    'Der Tisch → Er ist schön. Ich nehme ihn. ”Ihn” är objektsformen till ”er”.', TYS(null, '—Und der Tisch hier? Er kostet vierzig Euro.', '—Schön! ___')),
  V('Varför passar kortspelet bra som present?', 'Brodern gillar att spela kort.',
    [['Brodern samlar på gamla saker.','Spelet är gammalt. Men säger kunden att brodern samlar på något?'],['Kortspelet är alldeles nytt.','Vad säger säljaren om spelet: ”neu” eller ”alt”?']],
    ['Vem ska få presenten?','”Mein Bruder spielt gern …” säger vad brodern tycker om att göra.'],
    '”Mein Bruder spielt gern Karten” = min bror tycker om att spela kort. ”Gern” visar att man tycker om något.', FLOH),
  N('Du tar tre par strumpor. Hur många euro betalar du?', 12,
    [[18,'Så mycket kostar tre par utan erbjudandet. Vad betyder ”gratis”?'],[6,'Det är priset på ett par. Hur många par måste du betala?']],
    ['Hur många av paren betalar du för?','”Das dritte Paar” är det tredje paret. Vad kostar det?'],
    'Du betalar två par: 2 · 6 = 12 euro. Det tredje paret är gratis.', TYS('Angebot', 'Ein Paar Socken: 6 €', 'Kaufen Sie zwei Paar! Das dritte Paar ist gratis.')),
  L('Ordna samtalet i lampaffären.', ['—Ja, hier ist er.','—Danke. Dann bekommen Sie eine neue Lampe.','—Guten Tag. Diese Lampe funktioniert nicht.','—Das tut mir leid. Haben Sie den Kassenbon?'], 'CDAB',
    ['Vem börjar, och vad är problemet?','”Der Kassenbon” är kvittot. Vilken replik visar upp det?'],
    'Först problemet (C), sedan frågan om kvittot (D), svaret ”ja, här är det” (A) och till sist lösningen: en ny lampa (B).', 'Vad syftar ”er” på i ”hier ist er”? Vilken replik måste komma före den?'),
  V('Vilken färg är slut?', 'grön',
    [['grå','Vad säger rösten om grått: har de den ”noch”, fortfarande?'],['röd','Vad erbjuder expediten kunden att titta på?']],
    ['Vilka tre färger hör du?','”Leider nicht” betyder tyvärr inte. Vilken färg hör ihop med de orden?'],
    '”Leider nicht in Grün” = tyvärr inte i grönt. Grått och rött finns kvar.', HOR('Den Pullover haben wir leider nicht in Grün. In Grau und in Rot haben wir ihn noch. Möchten Sie ihn in Rot sehen?')),
  V('Vad erbjuder säljaren med frågan om ”ein Sackerl”?', 'en påse',
    [['ett kvitto','Vad kan skydda spelet mot regnet?'],['ett paraply','Regnet nämns. Men vad är det som inte ska bli blött: kunden eller spelet?']],
    ['Vad säger kunden om regnet?','Kunden vill att spelet inte ska bli ”nass”, blött. Vad hjälper mot det?'],
    '”Das Sackerl” är påsen i Österrike och Bayern. I stora delar av Tyskland säger man ”die Tüte”. Båda orden är riktiga.', FLOH)
];

const C3 = [
  V('Vem talar expediten troligen med?', 'en ung kund',
    [['en okänd äldre kund','Vad säger man oftast till vuxna man inte känner? Hör du ”dir” eller ”Ihnen”?'],['flera kunder samtidigt','Då hör man ”euch” och ”sucht”. Vilka former hör du?']],
    ['Vilken ändelse har verbet ”suchen” här?','”Suchst” och ”dir” hör till samma tilltal. Till vem används det?'],
    '”Kann ich dir helfen? Suchst du …?” är du-form. Den används till barn, vänner och ofta till unga. Till vuxna man inte känner säger man oftast ”Sie”.', HOR('Hallo, kann ich dir helfen? Suchst du etwas Bestimmtes? Die Comics stehen dort hinten.')),
  N('Elif köper tre vykort och ett häfte i en kiosk i Basel och betalar med tio franc. Hur mycket växel får Elif? Svara i franc.', 2.3,
    [[7.7,'Så mycket kostar allt. Hur mycket är kvar av tio?'],[5.3,'Du har räknat med ett vykort. Hur många köper Elif?'],[2.7,'Du har räknat med pennan. Vilka saker köper Elif?']],
    ['Vilka varor på listan köper Elif, och hur många?','”Die Postkarte” är vykortet och ”das Heft” är häftet. Räkna ut summan först.'],
    '3 · 1,50 + 3,20 = 7,70 franc. 10 − 7,70 = 2,30 franc tillbaka. I Schweiz betalar man med ”Franken”.', TYS('Preise', 'Postkarte: 1,50 Franken', 'Stift: 2,80 Franken', 'Heft: 3,20 Franken')),
  E('Priset gäller ett par stövlar. Vilka ord passar i luckan?', 'Sie kosten',
    [['Er kostet','Det heter ”der Stiefel” om en stövel. Hur många gäller frågan?'],['Sie kostet','Rätt pronomen. Men vilken ändelse har verbet när det gäller flera?']],
    ['Vilket ord i frågan visar om det är en eller flera?','Titta på ”kosten” i frågan. Pronomenet och verbet i svaret ska också visa flera.'],
    'Die Stiefel (plural) → Sie kosten sechzig Euro. ”Sie” kan betyda både den och de. Verbet visar vilket som menas.', TYS(null, '—Was kosten die Stiefel dort?', '—___ sechzig Euro.')),
  S('Skriv pronomenet som saknas. Det syftar på ”der Mantel” (kappan, rocken).', 'ihn', ['den','diesen','den Mantel','diesen Mantel'],
    [['er','Så heter det när rocken är subjekt. Vad blir formen när den är objekt?'],['es','Det passar till ”das”-ord. Vilken artikel har Mantel?'],['ihm','Det är dativ. Vilken form behövs efter ”haben”?'],['sie','Det passar till ”die”-ord. Vilken artikel har Mantel?']],
    ['Vem är subjekt i frågan, och vad är objekt?','”Haben Sie …?” har ett objekt. Vilken form får pronomenet för ett ”der”-ord då?'],
    'Der Mantel ist schön. Haben Sie ihn auch in Schwarz? = Har ni den i svart också? Subjekt: er. Objekt: ihn.', 'Rocken är objekt efter ”haben”. Vilken form har ”er” då?', TYS(null, 'Der Mantel ist schön. Haben Sie ___ auch in Schwarz?')),
  V('Du ska betala i kassan. Vad vill personen i kassan veta?', 'om du har småpengar',
    [['om du vill ha en mindre storlek','”Klein” kan gälla storlek. Men vad pratar personen om precis före frågan?'],['om du vill ha en liten påse','Nämns någon påse? Vad syftar ”es” på: en sak eller summan?']],
    ['Vad handlar den första meningen om?','”Klein” betyder ”liten”. Vad kan vara litet när man betalar?'],
    '”Haben Sie es klein?” = har du småpengar? Samma ord, ”klein”, används också om storlek. Sammanhanget visar vad som menas.', TYS(null, '—Das macht elf Euro vierzig. Haben Sie es klein?')),
  V('Vad vill Noah att butiken ska göra?', 'skicka ett gult paraply',
    [['skicka pengarna tillbaka','Nämner Noah pengar? Vad betyder ”den richtigen”?'],['skicka ett svart paraply till','Vilken färg fick Noah, och vilken står på fakturan?']],
    ['Vad står det på fakturan, ”auf der Rechnung”?','”Den richtigen” betyder den rätta. Vilken färg skulle det vara?'],
    '”Können Sie mir bitte den richtigen schicken?” = kan ni skicka mig rätt paraply? Det rätta är det gula, som står på fakturan.', MAIL),
  E('Du har provat byxorna, ”die Hose”, men benen är för långa på dem. Hur tackar du nej?', 'Nein danke, sie ist mir leider zu lang.',
    [['Nein danke, er ist mir leider zu lang.','Tonen är bra. Men vilket pronomen hör till ”die Hose”?'],['Nein danke, sie ist mir leider zu lange.','”Lange” handlar om tid, som i ”Ich warte lange”. Vilken form gäller längd?']],
    ['Vilket pronomen hör till ”die Hose”, och vilket ord gäller längd?','På tyska är byxorna ental. Ordet för hur lång en sak är har ingen ändelse efter ”ist”.'],
    '”Sie ist mir leider zu lang” = de är tyvärr för långa för mig. Die Hose är ental: sie ist. ”Leider” gör svaret vänligt.'),
  V('Varför kan Noah inte använda det svarta paraplyet?', 'Rätt färg behövs i en pjäs.',
    [['Det är trasigt och läcker.','Vad skriver Noah om det svarta: att det är fult, trasigt eller fint?'],['Noah tycker inte om färgen.','Vad betyder ”auch schön”? Vad är skälet efter ”aber”?']],
    ['Vad ska paraplyet användas till?','”Das Theaterstück” är en pjäs. Vad säger meningen efter det ordet?'],
    '”Ich brauche den Schirm für ein Theaterstück. Dort muss er gelb sein” = jag behöver det till en pjäs, och där måste det vara gult.', MAIL),
  V('Vilken cykel blir billigast om lyset ska fungera?', 'den blå',
    [['den röda','Den har lägst pris. Men vad är trasigt, och vad kostar det att byta?'],['de kostar lika mycket','Räkna ut vad den röda kostar med ett nytt lyse. Blir det samma som den blå?']],
    ['Vad är fel på en av cyklarna?','”Kaputt” betyder trasig. Lägg till priset för ett nytt lyse, ”ein neues Licht”.'],
    'Den röda: 90 + 30 = 120 euro med nytt lyse. Den blå kostar 110 euro och allt fungerar.', HOR('Das rote Fahrrad kostet neunzig Euro, aber das Licht ist kaputt. Das blaue kostet hundertzehn Euro, und alles funktioniert. Ein neues Licht kostet hier dreißig Euro.'))
];

omrade({ arskurs:8, amne:'tyska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'tyska-ak8-handla', spar:1, uppgift:C1[3] },
    { del:'tyska-ak8-handla', spar:1, uppgift:C1[7] },
    { del:'tyska-ak8-handla', spar:2, uppgift:C2[1] },
    { del:'tyska-ak8-handla', spar:2, uppgift:C2[0] },
    { del:'tyska-ak8-handla', spar:3, uppgift:C3[3] },
    { del:'tyska-ak8-handla', spar:3, uppgift:C3[8] }
  ],
  delar:{
    'tyska-ak8-handla': {
      titel:'Tyska: Einkaufen',
      forklaring:[
        'Så säger du vad du letar efter: ”Ich suche …”. Det du söker är objekt, och då ändras ”der”-orden: der Gürtel → Ich suche einen Gürtel. ”Die” och ”das” ändras inte: eine Tasche, ein Hemd.',
        'Så frågar du om pris: ”Was [[kostet|kosten]] das Hemd?” Om flera saker: ”Was kosten die Handschuhe?” Priset 14,30 € läser man ”vierzehn Euro dreißig”. Entalet sägs först i tal som 48: achtundvierzig.',
        'Byt ut ordet mot ett pronomen: der Gürtel → er, die Tasche → sie, das Hemd → es. Som objekt blir ”er” till ”ihn”: Der Gürtel ist schön. Ich nehme ihn.',
        'Till personalen säger man oftast [[Sie|sie]]: ”Haben Sie das Hemd in [[Größe|die größe]] M?” Ett plagg kan vara zu klein (för litet) eller zu groß (för stort). Med ”leider” (tyvärr) låter du vänlig när du tackar nej.'
      ],
      exempel:{ titel:'Exempel: köpa en skjorta', steg:[
        'Säg vad du letar efter. Det heter ”das Hemd”, så det blir ”ein”: Guten Tag! Ich suche ein Hemd.',
        'Be om rätt storlek med ”Sie”: Haben Sie das Hemd in Größe S?',
        'Fråga om priset. En sak har ”kostet”: Was kostet es?',
        'Bestäm dig. ”Das Hemd” blir ”es”: Gut, ich nehme es.'
      ] },
      ord:{
        'kosten':'kosta: es kostet, sie kosten',
        'die größe':'storleken',
        'sie':'Sie med stor bokstav är ni, det artiga tilltalet. Sie med liten bokstav kan betyda hon, den eller de.',
        'die hose':'byxorna. Ordet är ental på tyska.',
        'der schuh':'skon. Flera: die Schuhe.',
        'die kabine':'provrummet, också die Umkleidekabine',
        'der kassenbon':'kvittot. Man säger också die Rechnung eller die Quittung.',
        'das geschenk':'presenten. Se upp: das Gift är något giftigt.',
        'die tüte':'påsen. I Österrike säger man ofta das Sackerl.',
        'teuer':'dyr. Billig är billig också på tyska.'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{ lang:'de',
        uppgift:'En påhittad kör ska uppträda, och alla vill ha likadana kläder. Skriv körens mejl till en butik på tyska, 5–7 meningar. Berätta vad kören letar efter och fråga om priset. Hitta på körens namn.',
        checklista:['Jag har skrivit 5–7 meningar.','Jag säger vilket plagg kören letar efter och i vilken färg.','Jag skriver vilka storlekar kören behöver.','Jag frågar vad något kostar.','Jag börjar med en hälsning och slutar med ”Mit freundlichen Grüßen” och ett påhittat namn.'],
        exempel:'Guten Tag,\n\nunser Chor sucht …',
        modell:{
          1:'Guten Tag,\n\nwir suchen zwölf T-Shirts für unseren Chor. Die T-Shirts sollen grün sein. Wir brauchen die Größen S, M und L. Haben Sie so viele T-Shirts? Was kostet ein T-Shirt?\n\nMit freundlichen Grüßen\nChor Morgenstern',
          2:'Guten Tag,\n\nunser Chor singt im Mai auf dem Markt. Wir suchen zwanzig Pullover in Rot. Wir brauchen acht Pullover in Größe S und zwölf in Größe L. Haben Sie so viele? Was kosten zwanzig Pullover zusammen? Vielen Dank für Ihre Hilfe!\n\nMit freundlichen Grüßen\nChor Morgenstern',
          3:'Guten Tag,\n\nunser Chor hat bald ein Konzert, und alle möchten die gleiche Jacke tragen. Wir suchen fünfzehn Jacken in Blau oder Grau. Die blaue Jacke in Ihrem Katalog ist sehr schön, aber sie ist leider zu teuer für uns. Was kostet die graue Jacke? Wir brauchen die Größen XS bis XL, denn im Chor singen Kinder und Erwachsene. Können wir zwei Größen im Laden anprobieren? Wenn alles passt, nehmen wir die Jacken sofort.\n\nMit freundlichen Grüßen\nChor Morgenstern' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
