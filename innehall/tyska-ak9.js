/* ==========================================================
   ELEVGUIDEN – TYSKA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (tyska åk 9) === */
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

const LIE = TYS('Klein, aber ein eigenes Land',
  'Liechtenstein liegt zwischen der Schweiz und Österreich. Das Land hat nur etwa 41.000 Einwohner (2025). Das sind weniger als in vielen schwedischen Gemeinden.',
  'Die Amtssprache ist Deutsch, aber im Alltag sprechen viele Menschen Dialekt. Man bezahlt mit Schweizer Franken, genau wie in der Schweiz.',
  'In Liechtenstein gibt es viele Firmen. Mehr als die Hälfte der Menschen, die dort arbeiten, wohnt nicht im Land. Sie kommen jeden Tag aus der Schweiz, aus Österreich oder aus Deutschland und fahren am Abend wieder nach Hause.');
const NOTEN = TYS('Eine Sechs!',
  'Levin zieht im Sommer von Hannover nach Bern. In der ersten Schulwoche schreibt die Klasse einen Mathetest. Am Freitag bekommt Levin den Test zurück. Die Note: eine Sechs! In Deutschland ist das die schlechteste Note, und Levin wird ganz rot.',
  'Aber die Lehrerin lächelt: „Super, das ist die beste Note!“ In der Schweiz ist die Sechs nämlich sehr gut und die Eins sehr schlecht.',
  'In Österreich gibt es nur fünf Noten. Dort ist die Eins die beste Note, genau wie in Deutschland.',
  'Am Abend schreibt Levin an die alte Klasse: „Ich habe eine Sechs, und ich freue mich!“');
const BEL = TYS('Ein Land, drei Sprachen',
  'Belgien hat drei Amtssprachen: Niederländisch, Französisch und Deutsch. Im Norden ist Niederländisch die wichtigste Sprache, im Süden Französisch. In der Hauptstadt Brüssel hört man beide Sprachen und viele andere.',
  'Deutsch ist die Amtssprache in neun Gemeinden ganz im Osten. Dort wohnen etwa 80.000 Menschen. Sie haben ein eigenes Parlament in der Stadt Eupen. Es entscheidet zum Beispiel über die Schulen.',
  'Bis 1920 gehörte das Gebiet zu Deutschland. Dann kam es zu Belgien, aber viele Familien sprachen weiter Deutsch. Heute lernen die Kinder dort schon früh auch Französisch.');

const D1 = [
  V('Varför åker många över gränsen till Liechtenstein varje dag?', 'De arbetar där men bor i ett annat land.',
    [['De bor där men arbetar i ett annat land.','Läs meningen med ”wohnt nicht im Land”. Var ligger jobbet, och var ligger hemmet?'],['De handlar där, för allt är billigare.','Står det något om priser i texten? Vad finns det många av i Liechtenstein?']],
    ['Vad finns det gott om i Liechtenstein, enligt det sista stycket?','”Mehr als die Hälfte” betyder mer än hälften. Vad gör de i landet, och var bor de?'],
    '”Mehr als die Hälfte der Menschen, die dort arbeiten, wohnt nicht im Land.” De arbetar i Liechtenstein men bor i ett grannland.', LIE),
  V('På vilket språk har Jannik sina lektioner?', 'på tyska',
    [['på franska','Vad är franskan för Jannik: språket i alla ämnen eller ett språk man lär sig?'],['på båda språken','Vem är det som talar båda språken?']],
    ['Vad säger Jannik efter ”In der Schule”?','”Fremdsprache” är ett främmande språk. Vilket språk är det för Jannik?'],
    '”In der Schule lernen wir auf Deutsch” = i skolan lär vi oss på tyska. Franska är det första främmande språket. Eupen ligger i Belgien.', HOR('Ich heiße Jannik und wohne in Eupen, in Belgien. In der Schule lernen wir auf Deutsch. Französisch ist unsere erste Fremdsprache. Mein Fußballtrainer spricht beide Sprachen.')),
  E('Vilket ord passar i luckan?', 'aber',
    [['weil','Det betyder därför att. Är Sveriges kust ett skäl till hur det är i Österrike?'],['auch','Det betyder också. Är länderna lika på den här punkten?']],
    ['Är länderna lika eller olika här?','Du behöver ordet som betyder men.'],
    'Schweden hat eine lange Küste, aber Österreich hat keine = Sverige har en lång kust, men Österrike har ingen. ”Aber” visar en skillnad.', TYS(null, 'Schweden hat eine lange Küste, ___ Österreich hat keine.')),
  S('Skriv ordet som saknas. Det är linjen på kartan mellan två länder.', 'Grenze', ['die Grenze','Landesgrenze','Staatsgrenze'],
    [['Grense','Du är nära! Vilken bokstav har det tyska ordet i stället för s?'],['Linie','Det betyder linje. Vad heter just linjen mellan två länder?'],['Ecke','Det betyder hörn. Vad heter linjen mellan två länder?']],
    ['Vad passerar man när man reser från ett land till ett annat?','Ordet börjar på G, har sex bokstäver och är ett ”die”-ord.'],
    'Der Zug fährt über die Grenze nach Italien = tåget åker över gränsen till Italien. Mellan Österrike och Italien ligger passet Brenner.', 'Vad finns mellan Österrike och Italien på en karta? Ordet börjar på G.', TYS(null, 'Der Zug fährt von Österreich über die ___ nach Italien.')),
  E('Titta i tabellen. Vilken mening stämmer?', 'Luxemburg hat weniger Einwohner als die Schweiz.',
    [['Österreich hat mehr Einwohner als Schweden.','Jämför 9,2 och 10,6. Vilket tal är störst?'],['Die Schweiz hat mehr Einwohner als Österreich.','Jämför 9,1 och 9,2. Vilket tal är störst?']],
    ['Vad betyder ”mehr … als” och ”weniger … als”?','”Mehr als” är fler än, ”weniger als” är färre än. Jämför två rader i taget.'],
    'Luxemburg har 0,7 miljoner invånare och Schweiz 9,1 miljoner. ”Weniger Einwohner als” = färre invånare än.', TYSTAB('Einwohner in Millionen (Ende 2025)', ['Land','Einwohner'], [['Schweden','10,6'],['Österreich','9,2'],['Schweiz','9,1'],['Luxemburg','0,7']])),
  E('Skylten står på en marknad i Österrike. Vilket ord används för samma sak i Tyskland?', 'Tomaten',
    [['Kartoffeln','De kallas ofta ”Erdäpfel” i Österrike. Vad gör man pizzasås av?'],['Erdbeeren','De är röda, men är det vanligt att ha dem i pizzasås?']],
    ['Vad passar i sallad, soppa och på pizza?','Tänk på en röd grönsak. Vilket av orden på tyska liknar det svenska namnet?'],
    '”Paradeiser” är ett österrikiskt ord för tomater. I Tyskland säger man ”Tomaten”. Båda orden är riktig tyska.', TYS('Heute frisch', 'Rote Paradeiser aus dem Burgenland!', 'Für Salat, Suppe und Pizza')),
  N('Vilken mening visar en likhet mellan två länder?', 2,
    [[1,'Vad gör ordet ”aber” i meningen: visar det något lika eller olika?'],[3,'”Kleiner als” jämför storlek. Är länderna lika stora?']],
    ['Vilket ord betyder också?','”Aber” och ”als” visar här skillnader. Leta efter ordet som visar att något gäller på båda ställena.'],
    '”Auch in Schweden gibt es Berge” = också i Sverige finns det berg. ”Auch” visar en likhet.', { ...TYSR('Schweden hat einen König, aber Österreich hat einen Präsidenten.','Die Schweiz hat hohe Berge, und auch in Schweden gibt es Berge.','Luxemburg ist kleiner als Schweden.'), ...NR }),
  V('Vad visar vägskyltarna där Greta bor?', 'ortnamn på två språk',
    [['ortnamn bara på tyska','Vad betyder ”beide Sprachen”?'],['ortnamn bara på italienska','Meran ligger i Italien. Men hur många språk säger Greta står på skyltarna?']],
    ['Vilka två språk nämner Greta?','”Straßenschilder” är vägskyltar. Vad står det på dem?'],
    '”Auf den Straßenschildern stehen beide Sprachen” = på vägskyltarna står båda språken. Sydtyrolen (Südtirol) ligger i Italien, och där är också tyska officiellt.', HOR('Ich bin Greta aus Meran in Südtirol. Südtirol gehört zu Italien. Zu Hause spreche ich Deutsch, und im Sportverein spreche ich Italienisch. Auf den Straßenschildern stehen beide Sprachen.')),
  V('Vad är likadant i Liechtenstein och Schweiz, enligt texten?', 'pengarna man betalar med',
    [['antalet invånare i landet','Texten säger hur många som bor i Liechtenstein. Säger den samma sak om Schweiz?'],['antalet språk i landet','Vilket språk är officiellt i Liechtenstein? Säger texten något om Schweiz språk?']],
    ['Vilka ord i texten betyder precis som?','Leta efter ”genau wie in der Schweiz”. Vad handlar den meningen om?'],
    '”Man bezahlt mit Schweizer Franken, genau wie in der Schweiz” = man betalar med schweizerfranc, precis som i Schweiz.', LIE)
];

const D2 = [
  V('Varför blir Levin röd i ansiktet?', 'Levin tror att betyget är dåligt.',
    [['Levin har glömt att plugga till provet.','Står det något om plugget? Vad betyder en sexa i Tyskland?'],['Läraren är missnöjd med provet.','Vad gör läraren: ”lächelt”? Vad säger hon?']],
    ['Vad betyder en sexa där Levin bodde förut?','”Die schlechteste Note” är det sämsta betyget. Vet Levin att det är tvärtom i Bern?'],
    'I Tyskland är sexan sämst. Levin vet inte att den är bäst i Schweiz, och därför känns det pinsamt en stund.', NOTEN),
  V('Vad är lika i Tyskland och Österrike, enligt texten?', 'Ettan är det bästa betyget.',
    [['Skalan har lika många betyg.','Hur många betyg finns det i Österrike? Vilken siffra är sämst i Tyskland?'],['Sexan är det bästa betyget.','I vilket land är sexan bäst?']],
    ['Var i texten står ”genau wie in Deutschland”?','”Genau wie” betyder precis som. Vad handlar den meningen om?'],
    '”Dort ist die Eins die beste Note, genau wie in Deutschland.” Men Österrike har fem betyg och Tyskland sex.', NOTEN),
  V('Vad skiljer Paula i Graz från kusinen i Köln?', 'Bara Paula får rösta till parlamentet.',
    [['Bara Paula är sexton år gammal.','Vad betyder ”auch sechzehn”?'],['Bara Paula är intresserad av politik.','Säger Paula något om intresse? Vad måste kusinen vänta på?']],
    ['Hur gamla är Paula och kusinen?','”Wählen” betyder rösta. Vad gäller i Österrike, och vad gäller i Tyskland?'],
    'I Österrike får medborgare rösta från 16 år. Till förbundsdagen i Tyskland är åldern 18, precis som till riksdagen i Sverige.', HOR('Ich bin Paula, ich bin sechzehn und wohne in Graz. In Österreich darf ich schon das Parlament wählen. Meine Cousine in Köln ist auch sechzehn. Aber für die Bundestagswahl muss sie noch zwei Jahre warten.')),
  E('Verbet ”gibt” står sist i meningen. Vilket ord passar då i luckan?', 'während',
    [['aber','Betydelsen passar. Men var står verbet efter ”aber”: på plats två eller sist?'],['deshalb','Det betyder därför och har verbet direkt efter sig. Är det ena en följd av det andra?']],
    ['Vilka ord skickar verbet sist i satsen?','Du behöver ett ord som betyder medan och inleder en bisats.'],
    '”Während” (medan) visar en skillnad och inleder en bisats. Då står verbet sist: … während es in Vaduz keinen Bahnhof gibt.', TYS(null, 'In Wien gibt es viele U-Bahn-Stationen, ___ es in Vaduz keinen Bahnhof gibt.')),
  S('Skriv ordet som saknas på standardtyska. Det betyder än.', 'als', ['Als'],
    [['wie','Så säger många i talspråk. I standardtyska används ”wie” när två saker är lika: so groß wie. Vilket ord behövs när de är olika?'],['dann','Det betyder sedan. Vilket ord hör ihop med ”kleiner”?'],['wenn','Det betyder om eller när. Vilket ord hör ihop med ”kleiner”?'],['also','Du är nära, men det ordet betyder alltså. Vilken bokstav är för mycket?']],
    ['Är de två länderna lika stora?','Efter ”kleiner” och ”größer” använder standardtyskan ett ord på tre bokstäver. Det är inte ”wie”.'],
    'Liechtenstein ist kleiner als Luxemburg = Liechtenstein är mindre än Luxemburg. Vid likhet: so groß wie. I talspråk och dialekt hör man också ”wie” vid skillnader.', 'Ordet hör ihop med jämförelser som ”größer” och ”kleiner”. Vilket är det?', TYS(null, 'Liechtenstein ist kleiner ___ Luxemburg.')),
  E('Vilket ord gör att meningen inte är rättvis?', 'alle',
    [['gern','”Gern” visar att man tycker om något. Går det att säga så om en del människor?'],['Winter','Det säger när på året. Är det fel tid för skidor?']],
    ['Vilka människor gäller meningen?','Pröva att byta ut orden ett i taget. När får den med som inte åker skidor?'],
    'Alla i ett land gör inte samma sak. Skriv hellre ”viele Österreicher” eller ”manche Österreicher”.', TYS(null, 'Im Winter fahren alle Österreicher gern Ski.')),
  V('Vad får man veta om hälsningen ”Moin”?', 'Den passar också på kvällen.',
    [['Den passar bara på morgonen.','Det låter så på ordet. Men vad skriver Ben om kvällen?'],['Den används av Aline i Luzern.','Vem är det som säger ”bei uns” om Moin?']],
    ['Vem berättar om ”Moin”, och var bor den personen?','”Auch am Abend” säger när man kan använda ordet. Vilken tid på dagen är det?'],
    '”Bei uns sagt man Moin, auch am Abend” = hos oss säger man Moin, även på kvällen. Kiel ligger i norra Tyskland. ”Velo” är ett vanligt ord för cykel i Schweiz.', TYS('Ein Chat', 'Aline (Luzern): Ich komme mit dem Velo.', 'Ben (Kiel): Mit was?', 'Aline: Mit dem Fahrrad! Bei uns heißt das so.', 'Ben: Ach so! Und bei uns sagt man Moin, auch am Abend.')),
  N('Hur många procent av de räknade hör inte till den tyska språkgruppen?', 31,
    [[69,'Så stor är den tyska språkgruppen. Hur många är kvar av hundra?'],[27,'Det är en av grupperna. Vilken grupp till ska räknas med?'],[4,'Det är en av grupperna. Vilken grupp till ska räknas med?']],
    ['Vilka två grupper är det som inte är den tyska?','Hela gruppen är 100 procent. Du kan lägga ihop två tal eller dra bort ett.'],
    '27 + 4 = 31 procent. Man kan också räkna 100 − 69 = 31. Ladinska är ett litet språk i Alperna.', TYSTAB('Sprachgruppen in Südtirol (2024)', ['Gruppe','Prozent'], [['Deutsch','69'],['Italienisch','27'],['Ladinisch','4']])),
  E('Was stimmt für alle drei Länder?', 'Deutsch ist dort eine Amtssprache.',
    [['Man bezahlt dort mit Euro.','Titta i kolumnen ”Geld”. Står det samma sak på alla rader?'],['Es gibt dort mehrere Amtssprachen.','Titta på raden för Österrike. Hur många språk står där?']],
    ['Frågan gäller vad som stämmer för alla tre länderna. Hur många rader måste du kontrollera?','Pröva ett svar i taget mot varje rad. Räcker det att det stämmer för två?'],
    'Frågan är: Vad stämmer för alla tre länderna? Tyska finns på alla tre raderna. Schweiz har franc, och Österrike har ett officiellt språk i hela landet. Rätoromanska är ett officiellt språk i Schweiz när myndigheterna har kontakt med dem som talar det.', { ...TYSTAB('Drei Länder', ['Land','Geld','Amtssprachen'], [['Österreich','Euro','Deutsch'],['Luxemburg','Euro','Luxemburgisch, Französisch, Deutsch'],['Schweiz','Franken','Deutsch, Französisch, Italienisch, Rätoromanisch']]), lang:'de' })
];

const D3 = [
  V('Vilken slutsats kan man dra av texten?', 'Språkgränser och landsgränser är inte samma sak.',
    [['De som talar tyska i Belgien har flyttat dit från Tyskland.','Vad var det som ändrades 1920: var familjerna bodde eller vilket land området hörde till?'],['Belgien får snart ett enda officiellt språk.','Säger texten något om framtiden? Hur många språk har landet i dag?']],
    ['Vad hände med området 1920, och vad hände med språket?','En slutsats måste gå att stödja med texten. Pröva varje svar: vilken mening visar det?'],
    'Området bytte land, men många familjer fortsatte att tala tyska. En gräns på kartan ändrar inte vilket språk människor talar hemma.', BEL),
  V('Vilket påstående går emot texten?', 'Tyska är vanligast i hela södra Belgien.',
    [['Beslut om skolor kan fattas i Eupen.','Vad gör parlamentet i Eupen, enligt texten?'],['Man kan höra flera språk i Bryssel.','Vad säger texten om huvudstaden?']],
    ['Vilket språk hör till norr, söder och öster?','Tre påståenden ska jämföras med texten. Leta efter väderstrecken i det första stycket.'],
    'I söder är franska det viktigaste språket. Tyska är officiellt språk i nio kommuner längst i öster.', BEL),
  V('Varför förstår vännen från Berlin mer på lektionerna än på rasten?', 'På lektionerna talas standardtyska.',
    [['På rasten talar klassen franska.','Vilket språk hör till rasten, enligt rösten? Är det ett annat språk än tyska?'],['På lektionerna talar alla långsammare.','Säger rösten något om hur fort man talar?']],
    ['Vilka två sorters tyska nämner rösten?','”Hochdeutsch” är standardtyska. Var används den, och var används ”Schweizerdeutsch”?'],
    'I Zürich talar många schweizertyska till vardags, men man skriver standardtyska (Hochdeutsch) och talar den ofta på lektionerna. Vännen är van vid den.', HOR('In meiner Klasse in Zürich sprechen wir in der Pause Schweizerdeutsch. Im Unterricht sprechen wir fast immer Hochdeutsch, und wir schreiben auch Hochdeutsch. Meine Freundin aus Berlin versteht in der Pause am Anfang fast nichts, aber im Unterricht versteht sie alles.')),
  E('Vilken mening beskriver båda kolumnerna rätt?', 'Österreich ist viel kleiner, hat aber fast so viele Einwohner wie Schweden.',
    [['Österreich ist viel kleiner und hat deshalb nur halb so viele Einwohner wie Schweden.','Ytan stämmer. Men är 9,2 hälften av 10,6?'],['Schweden ist viel größer, hat aber weniger Einwohner als Österreich, nämlich 9,2 Millionen.','Ytan stämmer. Men vilket land hör 9,2 till?']],
    ['Vad jämförs i varje kolumn?','”Fast so viele wie” betyder nästan lika många som. Kontrollera först ytan och sedan invånarna.'],
    'Österrike är ungefär en femtedel så stort som Sverige (land och sjöar, utan havet), men har 9,2 miljoner invånare mot 10,6. Invånarna bor alltså tätare.', TYSTAB('Zwei Länder', ['Land','Fläche (etwa)','Einwohner (2025)'], [['Österreich','84.000 km²','9,2 Millionen'],['Schweden','450.000 km²','10,6 Millionen']])),
  S('Titta på talen. Skriv ordet som saknas. Tillsammans med ”die” ska det visa att det gäller fler än hälften, men inte alla.', 'meisten', ['allermeisten'],
    [['meiste','Du är nära! Det gäller flera personer. Vilken bokstav saknas på slutet?'],['mehr','Det betyder fler. Vilken form betyder flest?'],['viele','Det betyder många. Vad blir ordet efter ”die” när det gäller flest?'],['alle','Är trettio alla av de fyrtio?']],
    ['Hur stor del av fyrtio är trettio: alla, fler än hälften eller några få?','Ordet är släkt med ”mehr”: viel, mehr, am … Efter ”die” i plural slutar det på -en.'],
    'Trettio av fyrtio är fler än hälften, men inte alla: ”die meisten Leute”, de flesta. Viel – mehr – am meisten.', 'Böj ordet för många: viel, mehr … Vad blir den tredje formen efter ”die”?', TYS(null, 'Im Bus sitzen vierzig Leute. Dreißig sprechen Luxemburgisch. Die ___ Leute im Bus sprechen also Luxemburgisch.')),
  E('Ida har skrivit ”In der Schweiz man hat vier Landessprachen, während Schweden hat eine Hauptsprache”. Vilken version är rätt i båda delarna?', 'In der Schweiz hat man vier Landessprachen, während Schweden eine Hauptsprache hat.',
    [['In der Schweiz hat man vier Landessprachen, während Schweden hat eine Hauptsprache.','Början är rätt. Men var står verbet i en bisats efter ”während”?'],['In der Schweiz man hat vier Landessprachen, während Schweden eine Hauptsprache hat.','Slutet är rätt. Men vad ska stå på plats två efter ”In der Schweiz”?']],
    ['Vilken del är huvudsats, och vilken del är bisats?','I huvudsatsen står verbet på plats två. I bisatsen står det sist.'],
    'Huvudsats: In der Schweiz hat man … (verbet på plats två). Bisats: … während Schweden eine Hauptsprache hat (verbet sist).'),
  L('Ordna texten: först landet, sedan språken, en följd av det och till sist en jämförelse.', ['Deshalb wechseln viele Leute im Alltag oft die Sprache.','Luxemburg liegt zwischen Belgien, Deutschland und Frankreich.','In Schweden reicht dagegen im Alltag oft eine Sprache.','Dort sind Luxemburgisch, Französisch und Deutsch Amtssprachen.'], 'BDAC',
    ['Vilken mening presenterar landet?','”Dort” syftar på en plats, ”deshalb” på ett skäl och ”dagegen” (däremot) på en skillnad. Vad måste komma före varje ord?'],
    'Först var landet ligger (B), sedan språken där (D), följden ”deshalb” (A) och till sist jämförelsen med ”dagegen” (C).', 'Vad syftar ”dort” och ”deshalb” på? Vilken mening måste stå precis före?'),
  V('Vilken slutsats stämmer med det som sägs om klassen i Linz?', 'Alla förstår båda orden.',
    [['Alla österrikare säger ”Erdäpfel”.','Hur många blev tillfrågade, och svarade de likadant?'],['Bara tolv förstår ”Kartoffeln”.','Vad är skillnaden mellan att säga ett ord och att förstå det?']],
    ['Vilka två grupper finns i klassen?','Lyssna på den sista meningen: ”Alle verstehen …”. Vad gäller hela klassen?'],
    'Tolv säger ”Erdäpfel” och åtta ”Kartoffeln”, men alla förstår båda. En enda klass räcker inte för att säga något om hela Österrike.', HOR('Eine kleine Umfrage in unserer Klasse in Linz: Zwölf von zwanzig sagen zu Hause Erdäpfel. Acht sagen Kartoffeln. Alle verstehen beide Wörter.')),
  N('I vilken mening behöver läsaren få veta vilket år det gäller?', 2,
    [[1,'Ändras det från år till år var landet ligger?'],[3,'Det är en önskan. Är det ett faktum som går att mäta?']],
    ['Vilken uppgift kan vara sann i år men fel nästa år?','Tänk på vad som ändras när människor föds, dör och flyttar.'],
    'Antalet invånare ändras hela tiden. Skriv därför årtal och källa när du använder en sådan siffra. Läget på kartan är detsamma.', { ...TYSR('Luxemburg liegt neben Belgien.','Luxemburg hat etwa 690.000 Einwohner.','Ich möchte gern Luxemburg besuchen.'), ...NR })
];

omrade({ arskurs:9, amne:'tyska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:'tyska-ak9-lander-och-kultur', spar:1, uppgift:D1[4] },
    { del:'tyska-ak9-lander-och-kultur', spar:1, uppgift:D1[7] },
    { del:'tyska-ak9-lander-och-kultur', spar:2, uppgift:D2[3] },
    { del:'tyska-ak9-lander-och-kultur', spar:2, uppgift:D2[7] },
    { del:'tyska-ak9-lander-och-kultur', spar:3, uppgift:D3[4] },
    { del:'tyska-ak9-lander-och-kultur', spar:3, uppgift:D3[0] }
  ],
  delar:{
    'tyska-ak9-lander-och-kultur': {
      titel:'Tyska: Die deutschsprachigen Länder',
      forklaring:[
        'Tyska är [[officiellt språk|die amtssprache]] i Tyskland, Österrike, Schweiz, Liechtenstein, Luxemburg och Belgien, och dessutom i Sydtyrolen i Italien. I flera av länderna är andra språk också officiella. Tyskan låter lite olika på olika platser, och ingen variant är finare än en annan.',
        'Så jämför du antal: ”Dänemark hat [[mehr]] Einwohner [[als]] Island.” ”Island hat [[weniger]] Einwohner als Dänemark.” En likhet visar du med ”auch” (också) eller ”genau wie” (precis som).',
        'Så visar du en skillnad: ”Norwegen hat hohe Berge, aber Dänemark hat keine.” Med [[während]] (medan) kommer verbet sist: ”Norwegen hat Fjorde, während Dänemark viele Inseln hat.”',
        'Människor i ett land är olika. Skriv ”viele”, [[manche]] (en del) eller ”die meisten” (de flesta) i stället för ”alle”. Använder du en siffra ska du skriva vilket år den gäller.'
      ],
      exempel:{ titel:'Exempel: jämför Schweiz med Sverige', steg:[
        'Börja med ett faktum: Die Schweiz liegt mitten in Europa.',
        'Visa en likhet med ”auch”: In der Schweiz gibt es viele Seen, und auch Schweden hat viele Seen.',
        'Visa en skillnad med ”während” och verbet sist: Schweden ist in der EU, während die Schweiz kein Mitglied ist.',
        'Skriv om människor med ett försiktigt ord: Viele Menschen in der Schweiz wandern gern.'
      ] },
      ord:{
        'die amtssprache':'det officiella språket, som används av myndigheter',
        'der einwohner':'invånaren. Flera: die Einwohner.',
        'die hauptstadt':'huvudstaden',
        'die grenze':'gränsen',
        'mehr':'mer, fler',
        'weniger':'mindre, färre',
        'als':'än, efter mehr, weniger, größer och kleiner',
        'während':'medan. Verbet står sist.',
        'manche':'en del, somliga',
        'die note':'betyget, omdömet på ett prov'
      },
      antal:8,
      spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{ lang:'de',
        uppgift:'Skolan har en temadag om språk. Skriv texten till en affisch på tyska, 6–8 meningar, där du jämför ett tyskspråkigt land med Sverige. Du får använda fakta från listan.\n\nÖsterrike: söder om Tyskland, huvudstad Wien, tyska, 9,2 miljoner invånare (2025), euro.\nSchweiz: ingen kust, fyra språk, 9,1 miljoner invånare (2025), franc.\nLuxemburg: mellan Belgien, Tyskland och Frankrike, tre officiella språk, 0,7 miljoner invånare (2025), euro.\nSverige: kust, 10,6 miljoner invånare (2025), kronor.',
        checklista:['Jag har skrivit 6–8 meningar.','Jag berättar var landet ligger eller vilka språk som talas där.','Jag visar minst en likhet, till exempel med ”auch”.','Jag visar minst en skillnad, med ”aber”, ”während” eller ”als”.','Jag skriver ”viele”, ”manche” eller ”die meisten” om människor, inte ”alle”.'],
        exempel:'Österreich und Schweden sind beide in der EU.',
        modell:{
          1:'Österreich liegt südlich von Deutschland. Die Hauptstadt ist Wien. Die meisten Menschen sprechen dort Deutsch. Österreich hat weniger Einwohner als Schweden. In Österreich gibt es hohe Berge. Auch in Schweden gibt es Berge.',
          2:'Luxemburg liegt zwischen Belgien, Deutschland und Frankreich. Das Land ist sehr klein, aber es hat drei Amtssprachen. Viele Menschen sprechen jeden Tag mehrere Sprachen. Auch in Schweden sprechen viele zu Hause eine andere Sprache. In Luxemburg bezahlt man mit Euro, aber in Schweden mit Kronen. Luxemburg hat viel weniger Einwohner als Schweden. In Luxemburg fährt man kostenlos mit dem Bus.',
          3:'Die Schweiz und Schweden haben auf Deutsch ähnliche Namen, aber es sind zwei ganz verschiedene Länder. Die Schweiz hat keine Küste, während Schweden am Meer liegt. In der Schweiz gibt es vier Landessprachen. Auch in Schweden hört man viele Sprachen, zum Beispiel Finnisch und Samisch. Die meisten Menschen in der Schweiz sprechen Deutsch, aber im Alltag klingt es oft anders als im Schulbuch. In der Schule ist die Sechs dort die beste Note. In Schweden bekommt man Buchstaben. Beide Länder haben eine schöne Natur, und viele Menschen wandern gern.' } }
    }
  } });
})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (tyska åk 9) === */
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
const KONIG = TYS('Die Stimme des Königs',
  'An einem Donnerstag im März hatte die Theatergruppe in Kiel ihren großen Abend. Emil spielte den König. Aber am Nachmittag war Emils Stimme weg.',
  '„Ich kann nicht sprechen“, schrieb Emil auf einen Zettel. Alle waren still. Dann hatte Nour eine Idee.',
  'Am Abend stand Emil auf der Bühne und bewegte nur den Mund. Hinter dem Vorhang saß Nour und sprach den Text. Zuerst merkte niemand etwas. Dann musste Nour laut niesen. „Gesundheit, Majestät!“, rief ein Mann im Publikum.',
  'Alle lachten, auch der König. Am Ende kamen Emil und Nour zusammen auf die Bühne, und der Applaus war lang.');
const ZIEGE = TYS('Die Ziege im Bus',
  'Ladina wohnte in einem kleinen Dorf in den Schweizer Bergen. Jeden Tag fuhr sie mit dem Bus zur Schule.',
  'An einem Morgen im Mai hielt der Bus an der Haltestelle, und die Tür ging auf. Aber zuerst stieg kein Mensch ein, sondern eine Ziege. Sie ging ganz nach hinten und legte sich auf den Boden.',
  'Der Fahrer lachte: „Hat sie eine Fahrkarte?“ Ladina kannte das Tier. „Das ist die Ziege von Herrn Caduff aus dem nächsten Dorf“, sagte sie. „Fahren Sie einfach weiter. Ich glaube, sie will nach Hause.“',
  'Im nächsten Dorf wartete Herr Caduff schon an der Straße. Die Ziege stand auf, stieg aus und lief zu ihm. „Das macht sie jede Woche“, sagte er. „Zu Fuß ist ihr der Weg zu lang.“');
const KLAVIER = TYS('Das Klavier im dritten Stock',
  'In einem alten Haus in Wien übte jemand jeden Abend um sieben Klavier. Es war immer dasselbe Stück, und immer kam derselbe Fehler.',
  'Herr Novak aus dem zweiten Stock ärgerte sich. An einem Abend im November nahm er Papier und Stift und schrieb: „Bitte nicht so laut!“ Dann ging er die Treppe hinauf. Vor der Tür hörte er das Stück noch einmal. Diesmal kam kein Fehler.',
  'Herr Novak stand ganz still. Er faltete den Zettel zusammen und steckte ihn in die Tasche. Dann klopfte er.',
  'Eine Schülerin öffnete. „Entschuldigung, war ich zu laut?“, fragte sie. „Nein“, sagte Herr Novak. „Ich wollte nur fragen: Kannst du das noch einmal spielen?“',
  'Am nächsten Abend standen vor der Tür drei Stühle. Auf jedem saß ein Nachbar.');

const E1 = [
  V('Vilket problem har teatergruppen?', 'Kungen kan inte prata.',
    [['Kungen kan inte sin text.','Vad är det som är ”weg”, borta: texten eller något annat?'],['Kungen kommer inte till teatern.','Var är Emil på kvällen?']],
    ['Vad händer på eftermiddagen?','Problemet kommer ofta efter ”aber”. ”Die Stimme” finns också i rubriken. Vad skriver Emil på lappen?'],
    '”Am Nachmittag war Emils Stimme weg” = på eftermiddagen var Emils röst borta. Emil spelar kungen.', KONIG),
  E('Wer war am Abend hinter dem Vorhang?', 'Nour',
    [['Emil','Emil är kungen. Var står kungen när publiken tittar?'],['ein Mann','Mannen ropar något. Var sitter den som ropar, enligt texten?']],
    ['Vad frågar ”wer” efter: en person, en plats eller en tid?','”Der Vorhang” är ridån. Leta upp meningen där det ordet står.'],
    'Frågan är: Vem var bakom ridån på kvällen? ”Hinter dem Vorhang saß Nour und sprach den Text.” Se upp: ”wer” betyder vem, inte var.', { ...KONIG, lang:'de' }),
  V('Vad betyder ”niesen” i berättelsen?', 'nysa',
    [['skratta','Alla skrattar sedan. Men vad ropar mannen direkt efter ljudet?'],['ropa','Vem är det som ropar? Vad säger man ”Gesundheit!” till?']],
    ['Vad ropar mannen i publiken?','”Gesundheit!” säger man när någon gör det här ljudet. På svenska säger man ”prosit”.'],
    'Mannen ropar ”Gesundheit, Majestät!”, prosit, Ers majestät. Då förstår man att ”niesen” är att nysa. Meningarna runt ett okänt ord hjälper.', KONIG),
  V('Vad var det som lät i trädgården?', 'en igelkott',
    [['en igel','Orden är lika på papperet. Men gör en igel ljud ifrån sig i en trädgård på natten?'],['en katt','Rösten nämner ett djur. Är det ”Katze” du hör?']],
    ['Vilket djur nämner rösten?','”Der Igel” är litet och har taggar. Det liknar ett svenskt ord som betyder något helt annat.'],
    '”Es war nur ein Igel” = det var bara en igelkott. Falsk vän: det svenska djuret igel heter ”der Blutegel” på tyska.', HOR('Meine Schwester wollte im Garten schlafen. Um elf Uhr hörte sie ein Geräusch. Es war nur ein Igel, aber sie ging trotzdem ins Haus.')),
  L('Ordna meningarna så att det blir en berättelse.', ['Zum Schluss aß die ganze Familie Nudeln mit Butter.','Zuerst wollte Papa eine Tomatensoße kochen.','Aber im Schrank gab es keine einzige Tomate.'], 'BCA',
    ['Vad var planen, vad var problemet och hur slutade det?','”Zuerst” betyder först och ”zum Schluss” betyder till sist. Var hör ”aber” hemma?'],
    'Planen: tomatsås (B). Problemet: det fanns inga tomater (C). Lösningen: nudlar med smör (A).', 'Vilken mening berättar om planen, och vilken berättar om lösningen?'),
  S('Skriv frågeordet som saknas. Svaret är en plats.', 'Wo', ['wo'],
    [['wer','Det liknar svenskans var, men det betyder vem. Vad betyder var på tyska?'],['wann','Det frågar efter en tid. Är svaret en tid?'],['was','Det frågar efter en sak. Vad berättar svaret?'],['wohin','Det frågar vart någon är på väg. Står cykeln still?']],
    ['Vad berättar svaret: vem, när eller på vilken plats?','Frågeordet har bara två bokstäver.'],
    'Wo stand das Fahrrad? = Var stod cykeln? Se upp: ”wer” betyder vem och ”wo” betyder var.', 'Svaret är en plats. Vilket kort frågeord hör till platser?', TYS(null, '—___ stand das Fahrrad?', '—Hinter dem Haus.')),
  V('En berättelse har titeln ”Der Bus kam nicht”. Vad handlar den troligen om?', 'en buss som aldrig dök upp',
    [['en buss som var full med folk','Vad betyder det lilla ordet ”nicht”? Vad gjorde bussen inte?'],['en buss som kör i morgon','”Kam” är dåtid. Handlar titeln om något som har hänt eller ska hända?']],
    ['Vilket verb liknar ”kam”?','”Kam” är preteritum av ”kommen”. Lägg till ”nicht”.'],
    '”Der Bus kam nicht” = bussen kom inte. Titeln visar ofta problemet redan innan du börjar läsa.'),
  V('”Ida hatte einen Plan.” Vad får man veta?', 'Ida hade en plan.',
    [['Ida hatade en plan.','Det låter likt, men hata heter ”hassen”. Vilket vanligt verb är ”hatte” dåtid av?'],['Ida har en plan nu.','Då skulle det stå ”hat”. Vad ändras när det står ”hatte”?']],
    ['Vilket vanligt verb kommer ”hatte” av?','”Hat” är nutid. Vad blir samma verb i dåtid på svenska?'],
    '”Hatte” är preteritum av ”haben”: hade. ”War” är preteritum av ”sein”: var.'),
  V('Hur slutar berättelsen?', 'De får tillbaka fler bollar än en.',
    [['De får inte tillbaka sin boll.','Vad gör vaktmästaren med bollen?'],['De får hämta bollen själva.','Vem är det som klättrar upp på stegen?']],
    ['Vad gör vaktmästaren, ”der Hausmeister”?','Lyssna på den sista meningen. ”Dazu noch” betyder dessutom.'],
    'Vaktmästaren kastar ner bollen, och dessutom tre gamla bollar. ”Dazu noch drei alte Bälle!”', HOR('Unser Ball lag auf dem Dach der Schule. Wir riefen den Hausmeister. Er holte eine Leiter und warf den Ball herunter. Dazu noch drei alte Bälle!'))
];

const E2 = [
  V('Vad är huvudinnehållet i berättelsen?', 'En get åker buss hem till sin ägare.',
    [['En get gör att eleverna kommer för sent.','Står det något om att bussen blev sen?'],['En bonde letar i dagar efter sin get.','Verkar Herr Caduff orolig? Vad gör geten ”jede Woche”?']],
    ['Vem gör något ovanligt, och hur slutar det?','Huvudinnehållet ska passa till både början och slutet. Vart är geten på väg?'],
    'Geten går på bussen, åker till nästa by och går av hos Herr Caduff, som äger den.', ZIEGE),
  V('Varför säger Ladina att chauffören bara ska köra vidare?', 'Ladina vet var geten hör hemma.',
    [['Geten har en egen biljett.','Vem frågar om biljetten, och menar den personen allvar?'],['Ladina vill inte bli sen till skolan.','Säger Ladina något om skolan till chauffören? Vad säger Ladina om geten?']],
    ['Vad berättar Ladina om geten?','”Kannte” är dåtid av ”kennen”, känna till. Vad är det Ladina känner till?'],
    'Ladina känner igen geten och vet att Herr Caduff bor i nästa by. Dit är bussen redan på väg.', ZIEGE),
  V('Vad menar Herr Caduff med sin sista replik?', 'Geten åker hellre än går.',
    [['Geten har ont i benen.','Säger Herr Caduff något om att geten är skadad? Hur låter tonen?'],['Geten hittar inte hem själv.','Vad gör geten när bussen stannar? Behöver den hjälp då?']],
    ['Vad är ”zu lang”, enligt Herr Caduff?','”Zu Fuß” betyder till fots. Vad väljer geten i stället?'],
    '”Zu Fuß ist ihr der Weg zu lang” = till fots tycker den att vägen är för lång. Det är ett skämt: geten är bekväm av sig.', ZIEGE),
  V('Varför kom båten inte framåt?', 'Den satt fast vid bryggan.',
    [['Vinden var för stark.','Säger rösten något om vind? Vad pekar kusinen på?'],['De rodde åt fel håll.','Låg båten kvar på samma ställe, eller hamnade den någon annanstans?']],
    ['Vad pekar kusinen på?','”Das Seil” är repet, och ”der Steg” är bryggan. Vad har ingen gjort före turen?'],
    '”Das Boot war noch am Steg festgebunden” = båten var fortfarande fastbunden vid bryggan. Ingen hade lossat repet.', HOR('Wir wollten auf dem See rudern. Nach zehn Minuten waren wir immer noch an derselben Stelle. Meine Cousine lachte und zeigte auf das Seil: Das Boot war noch am Steg festgebunden.')),
  V('Vad betyder ”Regal” i texten?', 'hylla',
    [['regel','Orden liknar varandra. Men kan man ta en bok från en regel?'],['tak','Stolen räcker för att nå dit. Vad brukar böcker stå på?']],
    ['Vad hämtar Tilda där?','Böcker står i rader i den här möbeln.'],
    '”Ganz oben im Regal” = högst upp i hyllan. Regel heter ”die Regel” på tyska. Sammanhanget visar vilket ord det är.', TYS(null, 'Das Buch stand ganz oben im Regal. Tilda stieg auf einen Stuhl und nahm es herunter.')),
  S('Du vill slå upp ”ging” i en ordlista. Skriv verbet så som det står där, i infinitiv.', 'gehen', ['zu gehen','heimgehen','nach Hause gehen'],
    [['gingen','Det är fortfarande dåtid. Vilket verb betyder gå?'],['geht','Det är nutid för er och sie. Vilken ändelse har infinitiv?'],['ging','Så står det i texten. Vilken form har verbet i ordlistan?']],
    ['Vad gjorde Nils klockan åtta?','Starka verb byter vokal i dåtid, som ”singen – sang”. Infinitiv slutar på -en.'],
    '”Ging” är preteritum av ”gehen”, gå. Nils gick hem klockan åtta. Fler sådana: kam – kommen, sah – sehen, lief – laufen.', 'Vilket tyskt verb betyder gå? I infinitiv slutar det på -en.', TYS(null, 'Nils ging um acht Uhr nach Hause.')),
  L('Ordna meningarna så att det blir en berättelse.', ['Nach zwei Stunden war der Turm höher als Papa.','Am Samstag fanden die Zwillinge viele leere Kartons.','Da kam die Katze und sprang hinauf.','Sie bauten daraus einen Turm im Wohnzimmer.'], 'BDAC',
    ['Vad fanns först: kartongerna eller tornet?','”Sie” och ”daraus” syftar på något i meningen före. Vad måste vara klart innan katten kan hoppa upp?'],
    'Först hittar tvillingarna kartonger (B). De bygger ett torn av dem (D), det blir högt (A), och sedan kommer katten (C).', 'Vilka saker syftar ”sie” och ”daraus” på? Vilken mening måste komma före?'),
  V('Du kan inte ordet ”verrostete”. Vad är klokast att göra först?', 'läsa vidare, för resten går att förstå',
    [['slå upp alla ord i meningen','Hur många av orden kan du redan? Behöver du alla för att förstå vad som händer?'],['hoppa över hela berättelsen','Vad vet du redan om traktorn utan det ordet?']],
    ['Vad får du veta om traktorn av de andra orden?','Fråga dig: behöver jag just det här ordet för att förstå vad som händer?'],
    'Man förstår ändå: en gammal traktor körde mycket långsamt genom byn. Ordet betyder rostig. Slå upp det om det visar sig vara viktigt.', TYS(null, 'Der alte, verrostete Traktor fuhr sehr langsam durch das Dorf.')),
  V('Vad fick Jonas att börja röra på sig?', 'en hund i grannhuset',
    [['en tävling på vintern','Vad säger rösten om vintern: hade Jonas lust att träna då?'],['en ny kompis i laget','Hör du något om ett lag? Vem är det som söker hjälp?']],
    ['Vad ändrades mellan vintern och nu?','”Die Nachbarin” är grannen. Vad fick grannen, och vad behövde den?'],
    'Grannen fick en ung hund och sökte hjälp. Nu springer Jonas och hunden tre kilometer varje dag.', HOR('Jonas hatte im Winter keine Lust auf Sport. Dann bekam die Nachbarin einen jungen Hund und suchte Hilfe. Jetzt laufen Jonas und der Hund jeden Tag drei Kilometer.'))
];

const E3 = [
  V('Varför stoppar Herr Novak lappen i fickan?', 'Musiken har ändrat hela planen.',
    [['Lappen är skriven till fel person.','Vem övar varje kväll, och var bor den personen? Är det fel dörr?'],['Herr Novak är rädd att störa någon.','Vad hör Herr Novak precis innan? Står det något om rädsla?']],
    ['Vad händer mellan att lappen skrivs och att den försvinner i fickan?','”Diesmal kam kein Fehler” betyder den här gången kom inget fel. Vad gör Herr Novak då?'],
    'Herr Novak hör stycket utan fel och står alldeles stilla. Nu vill Herr Novak inte klaga längre, utan höra mer. Det står inte rakt ut, men handlingarna visar det.', KLAVIER),
  V('Herr Novak säger ”Ich wollte nur fragen …”. Är det hela sanningen?', 'Nej, planen var först att klaga.',
    [['Ja, det var enda skälet till besöket.','Vad stod det på lappen? Varför följde den med upp?'],['Nej, det hördes ingen musik alls.','Vad hördes utanför dörren?']],
    ['Vad var planen när Herr Novak gick uppför trappan?','Jämför repliken med texten på lappen, ”Bitte nicht so laut!”.'],
    'Lappen visar att Herr Novak först ville klaga på ljudet. Repliken är en vänlig nödlögn, för nu tycker Herr Novak om musiken.', KLAVIER),
  V('Vad visar de tre stolarna i slutet?', 'Fler i huset har börjat lyssna.',
    [['Grannarna väntar på att få klaga.','Hur slutade Herr Novaks besök? Skulle man ta med en stol för att klaga?'],['Eleven ska flytta från huset.','Var står stolarna, och vem sitter på dem?']],
    ['Vem sitter på stolarna, och vid vilken tid på dagen?','Vad händer varje kväll klockan sju bakom dörren?'],
    'Det som först störde har blivit en liten konsert för grannarna. Berättelsen säger det med en bild i stället för att förklara.', KLAVIER),
  V('Vad undrade barnet på museet?', 'om mannen var en staty',
    [['om mannen var sjuk','Vad betyder ”echt”, som barnet frågar om?'],['om mannen var mammans vän','Vem talar barnet med, och vad gäller frågan?']],
    ['Vad är konstigt med mannen?','”Echt” betyder äkta, på riktigt. Vad brukar stå helt stilla på ett museum?'],
    'Mannen rörde sig inte på tio minuter, och barnet frågade: ”Ist der echt?”, är han på riktigt? När mannen log fick barnet svaret.', HOR('Der Mann im Museum stand ganz still. Zehn Minuten lang bewegte er sich nicht. Ein Kind fragte: Mama, ist der echt? Da lächelte der Mann.')),
  E('Vilken sammanfattning har med det viktigaste?', 'Frida schafft ihr Ziel nicht, aber das Lesen macht ihr und der Oma Freude.',
    [['Frida bekommt ein neues Computerspiel und hat keine Zeit mehr für Bücher.','Det är en del av problemet. Men hur slutar berättelsen?'],['Frida liest bis Ende Juli zehn Bücher und gewinnt die Wette gegen ihre Oma.','Hur många böcker fattades den 31 juli?']],
    ['Vad ville Frida, vad hände, och hur blev det till slut?','En sammanfattning har med problemet och slutet, men inte varje detalj. Den måste också stämma.'],
    'Frida når inte sitt mål, tio böcker, men båda två vill läsa vidare. ”Ein Ziel schaffen” = nå ett mål.', TYS('Die Wette', 'Im Juni wettete Frida mit ihrer Oma: „Ich lese zehn Bücher bis Ende Juli!“ Die ersten zwei Bücher las sie schnell. Dann bekam sie ein neues Computerspiel.', 'Am 31. Juli fehlten noch sechs Bücher. „Komm, wir lesen zusammen“, sagte die Oma. Jeden Abend lasen sie laut ein Kapitel. Im August waren sie noch nicht fertig, aber beide wollten unbedingt weiterlesen.')),
  S('Välj mellan ”haben” och ”sein” och skriv verbet i preteritum.', 'hatte', ['Hatte'],
    [['war','På svenska är man hungrig. Men här står substantivet ”Hunger”. Är man eller har man det på tyska?'],['hat','Rätt verb. Men ”kam” visar att det är dåtid. Vad blir formen då?'],['hatten','Rätt verb och rätt tid. Men hur många personer är Mika?'],['habe','Rätt verb. Vilken person och vilken tid behövs?']],
    ['Vad står efter luckan: ett adjektiv eller ett substantiv?','”Großen Hunger” är objekt. Vilket av verben kan ha ett objekt? ”Kam” visar tiden.'],
    'Als Mika nach Hause kam, hatte er großen Hunger = när Mika kom hem var han mycket hungrig. På tyska har man hunger: Hunger haben.', 'Hunger är ett substantiv. Vilket av de två verben hör ihop med det, och hur ser det ut i dåtid?', TYS(null, 'Als Mika nach Hause kam, ___ er großen Hunger.')),
  V('Vad var det som var hett?', 'tallriken',
    [['kocken','”Er” kan syfta på alla tre i meningen före. Vem eller vad behöver man akta sig för att hålla i?'],['servitören','Vad gör servitören i den sista meningen, och varför?']],
    ['Vilka ord i den första meningen är ”der”-ord?','Alla tre är ”der”-ord, så grammatiken räcker inte. Vad gör servitören med handduken?'],
    '”Er war sehr heiß” syftar på der Teller, tallriken. Därför tar servitören en handduk. På tyska kan ”er” vara både personer och saker.', TYS(null, 'Der Koch gab dem Kellner den Teller. Er war sehr heiß. Der Kellner nahm schnell ein Handtuch.')),
  E('Vilken fortsättning löser problemet i berättelsen?', 'Eine Freundin trommelte auf zwei Eimern, und das Konzert begann.',
    [['Die anderen in der Band trugen neue Hemden, und das Plakat war sehr schön.','Vad saknar bandet? Hjälper skjortor och affischer mot det?'],['Der Zug war blau, und im Zug saßen an diesem Abend sehr viele Leute.','Du får veta mer om tåget. Men kommer konserten i gång?']],
    ['Vem saknas, och vad gör den personen i bandet?','”Der Schlagzeuger” spelar trummor. Vilken mening ger bandet något i stället?'],
    '”Eine Freundin trommelte auf zwei Eimern” = en vän trummade på två hinkar. Då har bandet trummor, och konserten kan börja.', TYS(null, 'Um acht sollte das Konzert beginnen. Aber der Schlagzeuger saß noch im Zug, und der Zug stand still.')),
  V('Ella säger ”Ich habe das Fenster zugemacht”, men berättaren skriver ”sagte”. Varför är det olika former av dåtid?', 'Tal har ofta perfekt, berättelser ofta preteritum.',
    [['Perfekt gäller sådant som ska hända senare.','Är fönstret redan stängt när Ella talar?'],['Preteritum gäller bara det som hände för länge sedan.','Hur lång tid är det mellan att Ella stänger fönstret och att Ella berättar det?']],
    ['Vilka ord är sagda högt, och vilka är berättarens?','Tänk på hur människor talar till vardags och hur böcker är skrivna.'],
    'I samtal använder många perfekt: ”Ich habe zugemacht”. I skrivna berättelser är preteritum vanligt: sagte, ging, kam. Båda betyder dåtid.', TYS(null, '„Ich habe das Fenster zugemacht“, sagte Ella.'))
];

omrade({ arskurs:9, amne:'tyska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:'tyska-ak9-lasa-en-berattelse', spar:1, uppgift:E1[0] },
    { del:'tyska-ak9-lasa-en-berattelse', spar:1, uppgift:E1[4] },
    { del:'tyska-ak9-lasa-en-berattelse', spar:2, uppgift:E2[3] },
    { del:'tyska-ak9-lasa-en-berattelse', spar:2, uppgift:E2[5] },
    { del:'tyska-ak9-lasa-en-berattelse', spar:3, uppgift:E3[4] },
    { del:'tyska-ak9-lasa-en-berattelse', spar:3, uppgift:E3[6] }
  ],
  delar:{
    'tyska-ak9-lasa-en-berattelse': {
      titel:'Tyska: Eine Geschichte lesen',
      forklaring:[
        'Du behöver inte förstå varje ord. Leta efter fem saker: [[wer]] (vem), [[wo]] (var), wann (när), [[das Problem|das problem]] och [[die Lösung|die lösung]]. Läs rubriken först och gissa vad som ska hända.',
        'I skrivna berättelser står verben ofta i [[preteritum|das präteritum]]: [[war]] (var), [[hatte]] (hade), sagte (sa), kam (kom), ging (gick), sah (såg). Du behöver bara känna igen dem.',
        'Möter du ett okänt ord kan du gissa av meningarna runt om, leta efter ett ord som liknar eller läsa vidare. Se upp med falska vänner: ”der See” är sjön, inte havet, och ”also” betyder alltså.',
        'Små ord visar hur berättelsen hänger ihop: zuerst (först), dann (sedan), [[plötzlich]] (plötsligt), aber (men), am Ende (till slut).'
      ],
      exempel:{ titel:'Exempel: förstå en kort berättelse', steg:[
        'Texten: ”Am Montag war Olivers Mathebuch im Kühlschrank. ‚Wer war das?‘, fragte Oliver. Der Opa wurde rot.”',
        'Vem och när? Oliver och en morfar eller farfar, på en måndag.',
        'Problemet: matteboken låg i kylskåpet. ”Der Kühlschrank” har två delar: kühl (sval) och Schrank (skåp).',
        'Slutsatsen: ”der Opa” blir röd, ”wurde rot”. Då kan man gissa vem som lade boken där, fast det inte står.'
      ] },
      ord:{
        'wer':'vem. Se upp: det betyder inte var.',
        'wo':'var, på vilken plats',
        'das problem':'problemet, det som går fel',
        'die lösung':'lösningen, det som ordnar problemet',
        'das präteritum':'preteritum, en form av dåtid som är vanlig i berättelser',
        'war':'var, av sein',
        'hatte':'hade, av haben',
        'plötzlich':'plötsligt',
        'der nachbar':'grannen, om en man. Om en kvinna: die Nachbarin.',
        'die bühne':'scenen på en teater'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{ lang:'de',
        uppgift:'En gammal ryggsäck berättar om en dag då något inte gick som planerat. Skriv ryggsäckens berättelse på tyska, 6–8 meningar i dåtid. Du kan använda ”war” och ”hatte” och perfekt (ich habe …). Hitta på personen och platsen.',
        checklista:['Jag har skrivit 6–8 meningar.','Man får veta vem, var och när.','Det finns ett problem.','Problemet får en lösning.','Jag använder ”war” eller ”hatte” minst en gång.'],
        exempel:'Ich bin ein alter Rucksack. Am Sonntag war ich mit Timo am See.',
        modell:{
          1:'Ich bin ein alter Rucksack. Gestern war ich mit Timo am See. Das Wetter war schön. Dann hat es stark geregnet. Alles war nass. Timo hat mich zu Hause auf den Balkon gestellt. Jetzt bin ich wieder trocken.',
          2:'Ich bin ein alter Rucksack und wohne bei Timo. Am Samstag waren wir in den Bergen. Um zwölf Uhr hatte Timo großen Hunger, aber in mir war kein Brot. Das Brot war noch zu Hause auf dem Tisch! Zum Glück hat eine Freundin ihr Essen mit Timo geteilt. Am Abend hat Timo zu Hause das Brot gegessen.',
          3:'Ich bin ein alter Rucksack, und ich habe schon viel gesehen. An einem Freitag im Herbst war ich mit Timo und der ganzen Klasse in einem Museum in Basel. Timo hatte sein Essen und seine Bücher in mir. Um ein Uhr wollten alle essen, aber mein Reißverschluss hat geklemmt. Timo hat gezogen und gezogen, doch nichts hat geholfen. Dann hat eine Frau vom Museum ein Stück Seife geholt. Mit der Seife ging es plötzlich ganz schnell, und Timo hat endlich gegessen. Ich war sehr stolz, denn das Brot war noch weich.' } }
    }
  } });
})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (tyska åk 9) === */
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

const VADUZ = TYS('Mein Samstag',
  'Ich heiße Noemi und wohne in Vaduz in Liechtenstein. Am Samstag habe ich lange auf meinen Cousin gewartet. Wir wollten zusammen klettern. Um zwei Uhr hat er angerufen: „Ich habe den Bus verpasst!“',
  'Also bin ich allein in die Kletterhalle gegangen. Dort habe ich zwei Mädchen aus meiner Schule getroffen, und wir haben zusammen trainiert. Um vier ist mein Cousin doch noch gekommen. Danach haben wir alle Pommes gegessen.');
const HUTTE = TYS('Knödel am Abend',
  'Am Samstag bin ich mit meiner Tante in Südtirol gewandert. Wir sind um acht Uhr losgegangen und wollten in einer Hütte Knödel essen. Um zwölf sind wir endlich angekommen, aber die Hütte war geschlossen. Wir waren müde und hatten großen Hunger.',
  'Vor der Hütte hat eine Frau mit zwei Eseln Pause gemacht. Sie hat uns Brot, Käse und Äpfel gegeben. Wir haben viel gelacht, denn ein Esel hat meinen Apfel gefressen.',
  'Am Nachmittag sind wir langsam zurückgegangen. Die Knödel haben wir erst am Abend im Dorf gegessen. Es war ein langer Tag, aber ich habe sehr gut geschlafen.');
const CHAT = TYS('Chat am Sonntag',
  'Juna: Und, wie war es gestern?', 'Levi: Das Konzert hat um acht angefangen, aber ich bin erst um neun angekommen.', 'Juna: Oh nein! Hast du alles verpasst?',
  'Levi: Nein, nur die erste Band. Die zweite war viel besser!', 'Juna: Und wie bist du nach Hause gekommen?', 'Levi: Mein Vater hat mich abgeholt. Im Auto haben wir laut gesungen.');

const F1 = [
  V('Vad gjorde personen först?', 'lagade sin cykel',
    [['hälsade på en släkting','Vilket tidsord hör till resan till morbrodern?'],['köpte en ny cykel','Vad betyder ”repariert”? Vilket svenskt ord liknar det?']],
    ['Vilka två saker gjorde personen under lördagen?','”Am Nachmittag” är på eftermiddagen. Vad hände före det?'],
    '”Am Samstag habe ich mein Fahrrad repariert” = i lördags lagade jag min cykel. På eftermiddagen cyklade personen till sin ”Onkel”.', HOR('Am Samstag habe ich mein Fahrrad repariert. Am Nachmittag bin ich damit zu meinem Onkel gefahren.')),
  E('Vilket ord passar i luckan?', 'bin',
    [['habe','Det passar till de flesta verb. Men vad gäller när man rör sig från en plats till en annan?'],['ist','Rätt verb. Men vilken form hör till ”ich”?']],
    ['Vad gör personen: rör sig från en plats till en annan eller något annat?','Då tar perfekt ”sein”. Vilken form av ”sein” hör till ”ich”?'],
    'Ich bin mit dem Bus nach Trier gefahren = jag åkte buss till Trier. Vid rörelse från en plats till en annan används ”sein”.', TYS(null, 'Ich ___ mit dem Bus nach Trier gefahren.')),
  S('Skriv verbet ”kaufen” (köpa) i particip.', 'gekauft', ['habe gekauft'],
    [['gekaufen','Början stämmer. Men vilken ändelse har regelbundna verb, som i ”gespielt”?'],['kauft','Slutet stämmer. Vilken liten del saknas i början?'],['kaufte','Det är preteritum. Hur ser participet ut, som i ”gespielt”?'],['kaufen','Det är infinitiv. Vad händer i början och slutet av ordet?']],
    ['Hur blir ”spielen” i particip?','Regelbundna verb får ”ge-” i början och ”-t” på slutet.'],
    'Auf dem Flohmarkt habe ich eine Lampe gekauft = på loppmarknaden köpte jag en lampa. ge + kauf + t.', 'Gör som med ”spielen – gespielt”. Vad får ”kaufen” i början och på slutet?', TYS(null, 'Auf dem Flohmarkt habe ich eine Lampe ___.')),
  E('Vilket tidsord passar i luckan?', 'Gestern',
    [['Morgen','Har det redan hänt eller ska det hända? Vad visar ”habe … gespielt”?'],['Nächste Woche','Det betyder nästa vecka. Är det dåtid?']],
    ['Är meningen i dåtid, nutid eller framtid?','”Habe … gespielt” visar att det redan har hänt.'],
    'Gestern habe ich Gitarre gespielt = i går spelade jag gitarr. ”Morgen” och ”nächste Woche” handlar om framtiden.', TYS(null, '___ habe ich Gitarre gespielt.')),
  N('Vilken mening har fel ordföljd?', 2,
    [[1,'Participet är ”gelesen”. Står det sist?'],[3,'Participet är ”gebacken”. Står det sist?']],
    ['Vilket ord är particip i varje mening?','I perfekt står ”habe” på plats två och participet allra sist.'],
    'Mening 2 ska vara ”Ich habe Musik gehört” = jag lyssnade på musik. Participet står sist.', { ...TYSR('Heute habe ich lange gelesen.','Ich habe gehört Musik.','Am Sonntag habe ich Brot gebacken.'), ...NR }),
  V('Varför kom Noemis kusin sent?', 'Bussen hann gå.',
    [['Kusinen glömde tiden.','Vad säger kusinen i telefonen? Vilket fordon nämns?'],['Klätterhallen var stängd.','Vem var redan i hallen medan kusinen var på väg?']],
    ['Vad säger kusinen i telefonen?','”Verpassen” betyder att inte hinna med något. Vad var det kusinen inte hann med?'],
    '”Ich habe den Bus verpasst!” = jag missade bussen! Kusinen kom först klockan fyra.', VADUZ),
  E('Vad svarar du på frågan?', 'Ich habe lange geschlafen.',
    [['Ich schlafe am Sonntag gern lange.','Det säger vad du brukar tycka om. Vilken tid har frågan?'],['Ich bin lange geschlafen.','Dåtid stämmer. Men rör man sig från en plats till en annan när man sover?']],
    ['Vilken tid står frågan i?','Frågan har ”hast … gemacht”. Svaret behöver också perfekt, med rätt hjälpverb.'],
    '”Was hast du gemacht?” = vad gjorde du? ”Ich habe lange geschlafen” = jag sov länge. ”Schlafen” har ”haben”.', TYS(null, '—Was hast du am Sonntag gemacht?', '—___')),
  V('Vad byggde personen i söndags?', 'en hylla',
    [['en radio','Radion nämns. Men vad gjorde de med den: byggde eller lyssnade?'],['ett hus','”Zu Hause” betyder hemma. Vilket ord kommer före ”gebaut”?']],
    ['Vilket ord står precis före ”gebaut” (byggt)?','”Das Regal” är en sak som böcker kan stå på.'],
    '”… und habe mit meinem Vater ein Regal gebaut” = och byggde en hylla med min pappa. ”Ich bin zu Hause geblieben” = jag stannade hemma.', HOR('Mein Sonntag war ruhig. Ich bin zu Hause geblieben und habe mit meinem Vater ein Regal gebaut. Am Abend haben wir Radio gehört.')),
  V('Vem tränade Noemi med innan kusinen kom?', 'två från sin skola',
    [['ingen alls','Noemi gick dit ensam. Men vem fanns redan i hallen?'],['hela sin familj','Står det något om familjen? Vilka träffade Noemi ”dort”, där?']],
    ['Vad hände när Noemi kom till klätterhallen?','”Getroffen” kommer av ”treffen”, träffa. Vilka träffade Noemi?'],
    '”Dort habe ich zwei Mädchen aus meiner Schule getroffen, und wir haben zusammen trainiert.” De tränade tillsammans.', VADUZ)
];

const F2 = [
  V('Varför lagade pappan troligen soppa åt alla?', 'Som tack för hjälpen',
    [['Någon av dem fyllde år','Säger rösten något om en födelsedag? Vad har alla gjort före maten?'],['Restaurangen var stängd','Nämns någon restaurang? Vad hände precis före maten?']],
    ['Vad gjorde alla innan de åt?','”Der Umzug” är flytten, och ”geholfen” kommer av ”helfen”, hjälpa.'],
    'De hjälpte Samira att flytta och bar tjugo kartonger. ”Danach hat ihr Vater für alle Suppe gekocht” = efteråt lagade Samiras pappa soppa åt alla. Skälet sägs inte rakt ut, men det går att förstå.', HOR('Am Samstag haben wir Samira beim Umzug geholfen. Wir haben zwanzig Kartons in den dritten Stock getragen. Danach hat ihr Vater für alle Suppe gekocht.')),
  S('Skriv verbet ”schreiben” (skriva) i particip.', 'geschrieben', ['hat geschrieben','aufgeschrieben'],
    [['geschreibt','Verbet är oregelbundet, precis som skriva – skrivit. Vilken ändelse får det då?'],['geschreiben','Början och slutet stämmer. Men vad händer med ”ei” i mitten?'],['schrieben','Mitten och slutet stämmer. Vilken liten del saknas i början?'],['schrieb','Det är preteritum. Vad får ordet i början och på slutet i particip?']],
    ['Är verbet regelbundet eller byter det vokal?','Det gör som ”bleiben – geblieben”: ”ge-” i början, ”-en” på slutet och en ny vokal i mitten.'],
    'Am Sonntag hat Kian ein Gedicht geschrieben = i söndags skrev Kian en dikt. ei → ie, precis som bleiben – geblieben.', 'Gör som med ”bleiben – geblieben”. Vad händer med ”ei”?', TYS(null, 'Am Sonntag hat Kian ein Gedicht ___.')),
  E('Du vill berätta om Juris lördag. Vilken mening har rätt ordföljd?', 'Am Samstag hat Juri Schach gespielt.',
    [['Am Samstag Juri hat Schach gespielt.','Vad ska stå på plats två, efter ”Am Samstag”?'],['Am Samstag hat Juri gespielt Schach.','Plats två stämmer. Men var ska participet stå?']],
    ['Vad står på plats ett i alla meningarna?','Hjälpverbet står på plats två och participet allra sist.'],
    'Am Samstag (plats ett) hat (plats två) Juri Schach gespielt (sist). När tidsordet står först kommer Juri efter verbet.'),
  V('Hur fick vandrarna något att äta mitt på dagen?', 'En kvinna delade med sig.',
    [['De köpte Knödel i stugan.','Var stugan öppen när de kom fram?'],['De hade med sig egen matsäck.','Vem gav dem bröd, ost och äpplen?']],
    ['Vad var problemet när de kom fram?','”Gegeben” kommer av ”geben”, ge. Vem gav något till vem?'],
    '”Sie hat uns Brot, Käse und Äpfel gegeben” = kvinnan med åsnorna gav oss bröd, ost och äpplen.', HUTTE),
  V('Varför blev det sent med pluggandet?', 'Ett samtal drog ut på tiden.',
    [['Uppgifterna var för många.','Säger personen något om hur många uppgifter det var?'],['Brodern kom på besök.','Kom brodern dit, eller vad betyder ”angerufen”?']],
    ['Vad hände precis efter planen att plugga?','”Angerufen” kommer av ”anrufen”, ringa. Hur länge pratade de?'],
    '”Dann hat mein Bruder angerufen, und wir haben zwei Stunden geredet” = sedan ringde min bror, och vi pratade i två timmar.', HOR('Am Sonntag wollte ich Mathe lernen. Dann hat mein Bruder angerufen, und wir haben zwei Stunden geredet. Mit Mathe habe ich erst um sieben Uhr begonnen.')),
  S('Skriv verbet ”verkaufen” (sälja) i particip.', 'verkauft', ['haben verkauft','weiterverkauft'],
    [['geverkauft','Slutet stämmer. Men får verb som börjar på ”ver-” också ”ge-”?'],['vergekauft','Slutet stämmer. Men behövs ”ge” när verbet börjar på ”ver-”?'],['verkaufen','Det är infinitiv. Vilken ändelse får ett regelbundet verb i particip?'],['gekauft','Det betyder köpt. Vad heter sålt?']],
    ['Vad händer med ”ge-” när verbet redan börjar på ”ver-”?','Verb på be-, er- och ver- får inget ”ge-”: besuchen – besucht. Hur slutar participet?'],
    'Am Samstag haben wir alte Spiele verkauft = i lördags sålde vi gamla spel. Verb på be-, er- och ver- får inget ”ge-”.', 'Tänk på ”besuchen – besucht”. Hur gör du med ett verb på ”ver-”?', TYS(null, 'Am Samstag haben wir alte Spiele ___. Jetzt haben wir wieder Platz im Schrank.')),
  L('Ordna meningarna om brödbaket.', ['Danach haben wir den Teig in den Ofen geschoben.','Am Abend haben wir das warme Brot gegessen.','Zuerst haben wir Mehl, Hefe, Wasser und Salz gemischt.','Nach vierzig Minuten war das Brot fertig.'], 'CADB',
    ['Vad gör man allra först när man bakar?','Leta efter orden för ordning: zuerst, danach, nach vierzig Minuten och am Abend.'],
    'Först blandar de ingredienserna (C), sedan åker degen in i ugnen (A). Efter fyrtio minuter är brödet klart (D), och på kvällen äter de det (B).', 'Vad måste vara klart innan brödet kan ätas? Vilka tidsord visar ordningen?'),
  E('Din kompis träffade någon i helgen. Du vill veta vilken person det var. Vad frågar du?', 'Wen hast du getroffen?',
    [['Wo hast du getroffen?','”Wo” betyder var. Vill du veta en plats eller en person?'],['Wer hast du getroffen?','Rätt idé. Men är personen subjekt eller objekt i frågan?']],
    ['Vad vill du veta: en plats eller en person?','Subjektet är ”du”. Frågeordet för vem får då samma ändelse som ”den”.'],
    'Wen hast du getroffen? = vem träffade du? Wer → wen som objekt, precis som der → den.'),
  V('När åt vandrarna sina Knödel?', 'på kvällen i byn',
    [['klockan tolv i stugan','Vad var det för fel på planen då?'],['på vägen tillbaka','Vad gjorde de på eftermiddagen? Står det något om mat då?']],
    ['Vad säger det sista stycket om maten?','”Erst am Abend” betyder inte förrän på kvällen.'],
    '”Die Knödel haben wir erst am Abend im Dorf gegessen” = vi åt inte våra Knödel förrän på kvällen i byn. Knödel är ett slags kokta bullar.', HUTTE)
];

const F3 = [
  E('Tre elever har skrivit samma sak. Vem har rätt hjälpverb i båda delarna?', 'Wir haben einen Film gesehen und sind dann nach Hause gelaufen.',
    [['Wir sind einen Film gesehen und sind dann nach Hause gelaufen.','Den andra delen stämmer. Men rör man sig från en plats till en annan när man ser en film?'],['Wir haben einen Film gesehen und haben dann nach Hause gelaufen.','Den första delen stämmer. Men vad händer i den andra delen: rör de sig till en ny plats?']],
    ['Vilka två verb finns i meningen, och vad gör personerna?','Pröva varje del för sig. Vid rörelse till en ny plats behövs ”sein”, annars oftast ”haben”.'],
    'Sehen → wir haben gesehen. Laufen (till en ny plats) → wir sind gelaufen. Man väljer hjälpverb för varje verb.'),
  E('Meron säger: ”Man använder sein bara när någon rör sig.” Vilken mening visar att regeln inte räcker?', 'Ich bin den ganzen Tag zu Hause geblieben.',
    [['Ich bin am Morgen nach Köln gefahren.','Rör sig personen? Passar meningen då in i Merons regel?'],['Ich habe am Nachmittag im Bett gelesen.','Vilket hjälpverb finns här? Kan den meningen säga något om ”sein”?']],
    ['I vilka meningar finns ”sein”?','Leta efter en mening som har ”sein” trots att personen är kvar på samma ställe.'],
    '”Bleiben” (stanna) har ”sein” fast ingen rör sig: ich bin geblieben. Också ”sein” och ”werden” har det: ich bin gewesen, ich bin geworden.'),
  S('Skriv hjälpverbet som saknas i perfekt. Titta på verbet sist och på vem det gäller.', 'ist', ['Ist'],
    [['hat','Personen stämmer. Men vilket hjälpverb har ”kommen”?'],['bist','Rätt verb. Men vem gäller frågan: du eller din syster?'],['sind','Rätt verb. Men hur många systrar gäller det?'],['bin','Rätt verb. Men vem gäller frågan?']],
    ['Rör sig systern från en plats till en annan?','”Deine Schwester” kan bytas mot ”sie”. Vilken form av verbet hör dit?'],
    'Wann ist deine Schwester nach Hause gekommen? = när kom din syster hem? ”Kommen” har ”sein”, och formen för en person är ”ist”.', 'Vilket hjälpverb har ”kommen”, och vilken form hör till ”deine Schwester”?', TYS(null, '—Wann ___ deine Schwester nach Hause gekommen?', '—Um zehn Uhr.')),
  V('Varför är personen nöjd trots att laget förlorade?', 'Personen gjorde sitt första mål.',
    [['Laget fick glass efter matchen.','Glassen stämmer. Men vad står efter ”denn”, som ger skälet?'],['Motståndarna spelade dåligt.','Säger personen något om det andra laget?']],
    ['Vilket ord visar skälet: ”trotzdem”, ”denn” eller ”danach”?','”Zum ersten Mal” betyder för första gången. Vad gjorde personen då?'],
    '”Denn ich habe zum ersten Mal ein Tor geschossen” = för jag gjorde mål för första gången. ”Trotzdem” betyder ändå.', HOR('Am Samstag hat unsere Mannschaft verloren. Trotzdem war es mein bestes Spiel, denn ich habe zum ersten Mal ein Tor geschossen. Danach haben wir alle Eis gegessen.')),
  V('Vad missade Levi på konserten?', 'den första gruppen',
    [['hela konserten','Vad svarar Levi på frågan ”Hast du alles verpasst?”'],['den bästa gruppen','Vilken grupp var ”viel besser”? Hörde Levi den?']],
    ['När började konserten, och när kom Levi?','”Nur” betyder bara. Vad kommer efter det ordet?'],
    '”Nein, nur die erste Band” = nej, bara det första bandet. Levi kom en timme efter start och hörde det andra bandet, som var bättre.', CHAT),
  E('Verbet kommer direkt efter luckan. Vilket ord passar?', 'Deshalb',
    [['Weil','Det visar ett skäl, men var hamnar verbet i en sats med ”weil”?'],['Aber','Det betyder men. Är det konstigt eller väntat att man är inne när det regnar? Och vad brukar stå direkt efter ”aber”?']],
    ['Är den andra meningen en följd av den första?','Ordet betyder därför och står på plats ett. Då kommer verbet på plats två.'],
    'Es hat den ganzen Tag geregnet. Deshalb sind wir drinnen geblieben = det regnade hela dagen. Därför stannade vi inne.', TYS(null, 'Es hat den ganzen Tag geregnet. ___ sind wir drinnen geblieben.')),
  E('Du vill fråga din lärare om helgen och använder ”Sie”. Vilken fråga är rätt?', 'Was haben Sie am Wochenende gemacht?',
    [['Was hast du am Wochenende gemacht?','Frågan är rätt bildad. Men vilket tilltal hör ”hast du” till?'],['Was haben Sie am Wochenende gemachen?','Tilltalet stämmer. Men är ”machen” ett verb på -t eller -en i particip?']],
    ['Vilken form har ”haben” när man säger ”Sie”?','Kontrollera två saker: tilltalet och participet av ”machen”, som är regelbundet.'],
    'Was haben Sie am Wochenende gemacht? ”Sie” har samma form som ”wir”: haben. Machen → gemacht.'),
  V('Vad får man inte veta i chatten?', 'varför Levi kom så sent',
    [['hur Levi tog sig hem','Vad frågar Juna i sin sista replik, och vad svarar Levi?'],['när konserten började','Vilka klockslag skriver Levi?']],
    ['Vilka frågor får Juna svar på?','Leta efter ett svar på varje alternativ. Vilket saknas?'],
    'Levi skriver när konserten började (um acht) och hur resan hem gick (pappan hämtade). Skälet till förseningen nämns aldrig.', CHAT),
  V('Vad blev inte av den här dagen?', 'besöket på museet',
    [['frukosten klockan nio','Hoppade de över frukosten, eller tog den lång tid?'],['besöket på bion','Vad säger rösten om bion: kom de för sent eller ”pünktlich”?']],
    ['Vilka tre saker fanns i planen?','”Gestrichen” betyder struket. Vilken del av planen strök de för att hinna med resten?'],
    'Frukosten tog så lång tid att de strök museet. Till bion kom de i tid: ”pünktlich”.', HOR('Unser Plan war gut: zuerst Frühstück um neun, dann das Museum, dann das Kino. Aber das Frühstück hat sehr lange gedauert. Also haben wir das Museum gestrichen. Ins Kino sind wir pünktlich gekommen.'))
];

omrade({ arskurs:9, amne:'tyska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:'tyska-ak9-min-helg', spar:1, uppgift:F1[1] },
    { del:'tyska-ak9-min-helg', spar:1, uppgift:F1[4] },
    { del:'tyska-ak9-min-helg', spar:2, uppgift:F2[1] },
    { del:'tyska-ak9-min-helg', spar:2, uppgift:F2[4] },
    { del:'tyska-ak9-min-helg', spar:3, uppgift:F3[3] },
    { del:'tyska-ak9-min-helg', spar:3, uppgift:F3[5] }
  ],
  delar:{
    'tyska-ak9-min-helg': {
      titel:'Tyska: Mein Wochenende',
      forklaring:[
        'När du berättar vad som har hänt använder du oftast [[perfekt|das perfekt]]: en form av [[haben]] eller [[sein]] och ett [[particip|das partizip]] sist. ”Ich habe Tee gekocht.” Det kan betyda både jag har kokat te och jag kokade te.',
        'Participet kan se ut på tre sätt. Regelbundet med ge-…-t: kochen → gekocht. Oregelbundet med ge-…-en: trinken → getrunken. Utan ge- när verbet börjar på be-, er- eller ver- eller slutar på -ieren: bezahlen → bezahlt, probieren → probiert.',
        'De flesta verb har ”haben”. ”Sein” används när någon rör sig från en plats till en annan: Ich bin nach Bonn gereist. Också ”bleiben” har ”sein”.',
        'Börjar du med ett tidsord kommer hjälpverbet på plats två: ”[[Gestern|gestern]] habe ich Tee gekocht.” Om hur något var räcker det med ”war” och ”hatte”: Der Tee war heiß.'
      ],
      exempel:{ titel:'Exempel: berätta om en simtur', steg:[
        'Du vill säga att du simmade till en ö i går. Verbet är ”schwimmen”, och participet är oregelbundet: geschwommen.',
        'Haben eller sein? Du rör dig från stranden till ön, alltså ”sein”: ich bin.',
        'Sätt tidsordet först, hjälpverbet på plats två och participet sist: Gestern bin ich zu einer Insel geschwommen.',
        'Berätta hur det var: Das Wasser war kalt.'
      ] },
      ord:{
        'das perfekt':'perfekt, den vanligaste dåtiden när man talar',
        'das partizip':'participet, verbformen som står sist: gekocht, getrunken',
        'haben':'ha: ich habe, du hast, er/sie hat, wir haben',
        'sein':'vara: ich bin, du bist, er/sie ist, wir sind',
        'gestern':'i går',
        'zuerst':'först',
        'danach':'efter det, sedan',
        'zum schluss':'till sist',
        'der flohmarkt':'loppmarknaden',
        'verpassen':'missa, inte hinna med. Particip: verpasst.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{ lang:'de',
        uppgift:'I lördags försvann hela tårtan från skolans kafé. Den påhittade eleven Kim var inte där. Skriv vad Kim berättar för kaféets ”detektiv” om sin lördag, i jag-form på tyska, 6–8 meningar i dåtid.',
        checklista:['Jag har skrivit 6–8 meningar.','Jag har minst tre tidsord eller klockslag.','Jag använder perfekt med ”haben” minst två gånger.','Jag använder perfekt med ”sein” minst en gång.','Hjälpverbet står på plats två och participet sist.'],
        exempel:'Am Samstag war ich nicht im Café. Um neun Uhr habe ich Tee getrunken.',
        modell:{
          1:'Am Samstag war ich nicht im Café. Um neun Uhr habe ich Tee getrunken. Dann habe ich Musik gehört. Um elf Uhr bin ich in die Bibliothek gegangen. Dort habe ich zwei Comics gelesen. Am Abend war ich zu Hause.',
          2:'Am Samstag war ich nicht im Café. Am Morgen habe ich lange geschlafen. Um elf Uhr bin ich mit dem Fahrrad zum See gefahren. Dort habe ich meine Freundin Alma getroffen. Wir haben Karten gespielt und Äpfel gegessen. Um vier Uhr bin ich nach Hause gefahren. Am Abend habe ich mit meinem Opa gekocht.',
          3:'Ich habe die Torte nicht gegessen, denn am Samstag war ich gar nicht in der Stadt. Um acht Uhr bin ich mit dem Zug zu meiner Tante gefahren. Der Zug hatte zwanzig Minuten Verspätung. Zuerst haben wir zusammen ihr altes Boot repariert. Danach sind wir auf den See gerudert und haben dort gegessen. Es war sehr windig, und mein Hut ist ins Wasser gefallen. Erst um neun Uhr bin ich wieder nach Hause gekommen. Fragen Sie meine Tante, sie hat viele Fotos gemacht!' } }
    }
  } });
})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
