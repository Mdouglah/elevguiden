/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 8: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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

const MAT = TEXT('Mat och kunskap (skriven för övningen)', 'Det är lördag i ett buddhistiskt tempel i Sverige. Lamai kör buss till vardags. I dag har Lamai med sig ris och grönsaker till munkarna.',
  'Munken Somchai tar emot maten. Somchai har studerat Buddhas lära i tjugo år. Efter måltiden berättar Somchai hur man kan öva sig i tålamod.',
  '– Utan er skulle vi inte få någon mat, säger Somchai.', '– Utan er skulle vi glömma läran, svarar Lamai.',
  'Vid dörren sätter Lamai på sig skorna. Om en timme börjar passet på buss 4.');
const PIL = TEXT('Den andra pilen (skriven för övningen)', 'Elton spelar trumpet. På konserten blir en ton fel. Två dagar senare tänker Elton fortfarande på tonen.',
  '– Jag är helt värdelös, säger Elton till sin vän Thi.', 'Thi är buddhist och berättar om en gammal liknelse.',
  '– Den som blir träffad av en pil får ont. Det går inte alltid att undvika. Men sedan kan man börja skälla på sig själv. Då skjuter man en pil till. Den andra pilen skjuter man själv.',
  '– Så jag får inte vara ledsen?', '– Jo. Den första pilen gör ont, och det är som det ska. Men du kan lägga märke till när du sträcker dig efter den andra.',
  'Elton är tyst en stund. Sedan tar Elton fram trumpeten och spelar stället igen, långsamt.');
const BREV = TEXT('Brev från ett kloster (skrivet för övningen)', 'Kära Elin!', 'Du undrar om jag har slutat bry mig om er nu när jag är nunna. Du har läst att begär ger lidande. Borde jag då inte sluta tycka om min familj?',
  'Jag har bott här i sex år, och jag tänker på dig varje dag. Att tycka om någon är att vilja att den personen har det bra. Begär är något annat. Då vill jag att du ska vara som jag behöver.',
  'När du flyttade till Umeå grät jag hela kvällen. Jag hade kunnat be dig att stanna kvar. I stället önskade jag dig en fin första dag. Det var inte enkelt.',
  'I dag övar jag på samma sak, fast med små ting. Vår gamla katt väljer alltid någon annans knä. Jag försöker glädjas med den som får katten.', 'Kram från din moster Tenzin');

const K1 = [
  V('Vad ger Lamai och Somchai varandra?', 'Lamai ger mat, och Somchai ger kunskap.',
    [['Lamai ger skjuts, och Somchai ger mat.','Vad har Lamai med sig till templet? Och vem tar emot det?'],['Lamai ger kunskap, och Somchai ger tröst.','Vem av dem har studerat läran i tjugo år?']],
    ['Vad gör var och en av dem i texten?','Läs replikerna. Vad säger de att de skulle vara utan?'],
    'Lamai kommer med ris och grönsaker. Somchai berättar om Buddhas lära. I många länder hjälper munkar och vanliga familjer varandra på det sättet.', MAT),
  V('Lekfolk är buddhister som inte är munkar eller nunnor. Vem i texten hör till lekfolket, och hur märks det?', 'Lamai, som har ett vanligt arbete',
    [['Somchai, som har studerat länge','Vad är Somchai, enligt texten?'],['Båda två, för de är i templet','Kan man vara i ett tempel utan att vara munk?']],
    ['Vem av dem lever som munk?','Leta efter vad Lamai gör på vardagarna och efter besöket.'],
    'Lamai kör buss och hör till lekfolket. De flesta buddhister är lekfolk med arbete, familj och fritid. En mindre del är munkar eller nunnor.', MAT),
  V('Titeln Buddha betyder ”den uppvaknade”. Mannen hette Siddhartha Gautama. Hur ser många buddhister på honom?', 'Som en lärare som visade en väg',
    [['Som en gud som skapade världen','Hur blev han kallad Buddha? Räcker det för att ha skapat världen?'],['Som en kung som skrev landets lagar','Styrde han över människor, eller visade han hur man kan leva?']],
    ['Vad gör den som har vaknat och vill hjälpa andra att vakna?','Skilj på att skapa, att styra och att undervisa.'],
    'Buddha var en människa som undervisade. Buddhismen har ingen gud som skapar allt. En del buddhister vänder sig också till andra buddhor i sina böner.'),
  V('Den första sanningen i buddhismen säger att livet också är tungt ibland. Ett skäl är att allt förändras. Vilken händelse visar det tydligast?', 'En nära vän flyttar till en annan stad.',
    [['En buss går klockan åtta varje morgon.','Är det något som förändras där?'],['En ny låt är rolig redan första gången.','Är den stunden tung? Vad skulle behöva hända för att den ska bli det?']],
    ['I vilken händelse tar något fint slut?','Leta efter både en förändring och en känsla av saknad.'],
    'Vänskapen var fin, men vardagen ändras när vännen flyttar. Ordet lidande täcker allt från små besvikelser till stor sorg. Det betyder inte att hela livet är hemskt.'),
  T('Många buddhister har ett mål. Det är att bli fri från lidande och från kretsloppet av liv och återfödelse. Vad kallas målet?', 'nirvana', ['nibbana','nirvāna','nirvána'],
    [['meditation','Meditation är något man övar. Vad heter det man vill nå?'],['karma','Karma handlar om handlingar och följder. Vad heter friheten från kretsloppet?'],['moksha','Det ordet används i hinduismen. Vilket ord använder buddhister?']],
    ['Är målet en plats, en övning eller en frihet?','Ordet börjar på N och har sju bokstäver.'],
    'Målet heter nirvana. Många förklarar ordet med bilden av en eld som har slocknat. Det som brinner är begär, hat och okunskap.', 'Tänk på ordet för frihet från lidande. Vilket ord på N är det?'),
  V('Begär är att klamra sig fast vid något eller att alltid vilja ha mer. Var syns begär?', 'Ines har ett nytt spel men tänker bara på nästa.',
    [['Ines är hungrig och äter en smörgås till lunch.','Vill Ines hela tiden ha mer, eller behöver kroppen mat?'],['Ines tycker om sitt spel och lånar gärna ut det.','Klamrar sig Ines fast vid spelet?']],
    ['I vilken mening blir Ines aldrig nöjd?','Skilj på ett behov, på glädje och på att alltid vilja ha mer.'],
    'Ines hinner inte glädjas åt spelet, för tankarna är redan vid nästa. Enligt den andra sanningen gör sådant begär livet tyngre. Att äta när man är hungrig är inget problem.'),
  O('Många buddhister mediterar, alltså tränar sin uppmärksamhet i lugn och ro. Ordna det som händer när Yuki mediterar.', ['Yuki låter tanken passera och känner på andningen igen.','Yuki sätter sig ner och börjar följa sin andning.','Yuki märker att tankarna har vandrat till en läxa.'], 'BCA',
    ['Vad måste Yuki göra allra först?','Man kan inte släppa en tanke innan man har märkt den.'],
    'Yuki börjar följa andningen (B), märker en tanke (C) och släpper den (A). Att tankarna vandrar är inget misslyckande. Att märka det är själva övningen.', 'När märker Yuki tanken, och när släpper Yuki den?'),
  V('Tabellen visar buddhismens tre stora riktningar. Haruto i Japan ber om att alla levande varelser ska få det bra. Vilken riktning passar bäst?', 'Mahayana',
    [['Theravada','I vilka länder är den riktningen vanlig, enligt tabellen?'],['Vajrayana','Var är den riktningen vanlig? Stämmer det med Haruto?']],
    ['Var bor Haruto, och vad ber Haruto om?','Jämför med båda kolumnerna i tabellen.'],
    'Japan står på raden för mahayana, och där är tanken på att hjälpa alla viktig. Tabellen är förenklad. Riktningarna finns i många länder och har mycket gemensamt.',
    TABELL('Tre riktningar', ['Riktning','Vanlig i','Viktigt för många'], [['Theravada','Thailand, Sri Lanka','de äldsta texterna'],['Mahayana','Japan, Vietnam','att hjälpa alla att nå målet'],['Vajrayana','Tibet, Mongoliet','ritualer med en lärare']])),
  N('Den åttafaldiga vägen har åtta delar. Tre handlar om hur man talar, handlar och försörjer sig. Tre handlar om att träna sinnet. Resten handlar om hur man förstår livet. Hur många delar är det?', 2,
    [[5,'Du har bara räknat bort en av grupperna. Vilken grupp är kvar att räkna bort?'],[6,'Det är de två grupperna tillsammans. Hur många av de åtta är kvar?']],
    ['Hur många delar är redan nämnda?','Lägg ihop de två grupperna och jämför med åtta.'],
    '3 + 3 = 6 och 8 − 6 = 2. De två kallas rätt förståelse och rätt avsikt. Vägen handlar alltså om att förstå, att handla och att träna sinnet.')
];
const K2 = [
  V('Vad är den andra pilen för Elton?', 'Att skälla på sig själv i två dagar',
    [['Att spela en ton fel på konserten','Vilken pil är det som händer utan att man vill?'],['Att behöva spela stället en gång till','Gör det mer ont, eller hjälper det Elton vidare?']],
    ['Vem skjuter den andra pilen?','Skilj på det som hände på konserten och det Elton gjorde efteråt.'],
    'Den felspelade tonen är den första pilen. Orden ”jag är värdelös” är den andra. Liknelsen visar hur lidandet kan växa av hur vi möter det. Det betyder inte att det är ens eget fel att man mår dåligt. Är det tungt länge ska man prata med en vuxen.', PIL),
  V('Elton frågar: ”Så jag får inte vara ledsen?” Vad är tanken bakom svaret från Thi?', 'Känslan får finnas, men den behöver inte växa.',
    [['Känslor är farliga och ska tryckas bort.','Vad säger Thi om att den första pilen gör ont?'],['Känslan försvinner bara om man slutar spela.','Vad gör Elton i slutet av texten?']],
    ['Säger Thi ja eller nej till att vara ledsen?','Läs det Thi säger om båda pilarna.'],
    'Thi säger att den första pilen gör ont, ”och det är som det ska”. Den andra går att märka och lägga ner. Buddhismen handlar alltså inte om att sakna känslor.', PIL),
  V('Enligt den andra sanningen har lidandet en orsak. Varför ser många buddhister det som en hoppfull tanke?', 'Det som har en orsak kan också ta slut.',
    [['Då vet man vems fel det är att någon har det tungt.','Handlar sanningen om att döma någon, eller om att förstå?'],['Då slipper man allt som är tungt i livet.','Säger den första sanningen att man kan slippa allt?']],
    ['Vad kan man göra när man känner till orsaken till ett problem?','Tänk på en cykel som låter konstigt. Vad ändras när du hittar orsaken?'],
    'Om man vet varför något uppstår kan man påverka det. Så leder den andra sanningen till den tredje, att lidandet kan upphöra. Den fjärde visar hur man övar.'),
  V('Rin och Kai ger lika mycket till en insamling. Rin vill hjälpa. Kai vill att andra ska se det. I buddhismen är avsikten viktig för karma, alltså för vad en handling leder till. Hur tänker då många buddhister?', 'Samma gåva kan ge olika karma.',
    [['Båda får samma karma, för gåvan är lika stor.','Vad är olika mellan Rin och Kai? Spelar det roll i buddhismen?'],['Karma beror på hur mycket gåvan kostar.','Nämner uppgiften priset eller avsikten som viktig?']],
    ['Vad är lika, och vad är olika hos Rin och Kai?','Avsikt är det man vill med en handling. Jämför vad de vill.'],
    'Handlingen är likadan, men avsikterna skiljer sig. Kais gåva hjälper ändå någon. Karma är till för att granska sina egna avsikter, inte för att döma andra.'),
  O('Så här berättas det om Siddhartha Gautama, som kallas Buddha. Ordna det som händer.', ['Siddhartha undervisar andra om vägen han har funnit.','Siddhartha växer upp i rikedom.','Siddhartha mediterar länge och förstår hur lidandet kan ta slut.','Siddhartha möter sjukdom och ålderdom och lämnar sitt hem.'], 'BDCA',
    ['Vad hade Siddhartha sett innan sökandet började?','Den som ska undervisa om en väg måste först ha hittat den.'],
    'Han växer upp (B), ser att livet också är tungt (D), förstår (C) och undervisar (A). Berättelsen har skrivits ner i flera versioner, och detaljerna skiljer sig.', 'Vad fick Siddhartha att börja söka, och vad hände när sökandet var klart?'),
  V('Den åttafaldiga vägen ritas ofta som ett hjul med åtta ekrar, alltså pinnarna mellan mitten och kanten. Vad visar hjulet, som en trappa inte visar?', 'Man övar alla delarna samtidigt.',
    [['Man tar en del i taget, i en viss ordning.','Vilken av bilderna har ett första och ett sista steg?'],['Man är färdig när man har övat en gång.','Vad händer med ett hjul som ska föra någon framåt?']],
    ['Vad händer med ett hjul om en av ekrarna saknas?','Jämför hur trappsteg och ekrar används.'],
    'Alla ekrar behövs hela tiden för att hjulet ska hålla. På samma sätt stöder delarna varandra. Den som talar sant får till exempel ett lugnare sinne när den mediterar.'),
  V('Diagrammet visar vad 100 buddhister i en stad gör minst en gång i månaden. Staplarna blir tillsammans mer än 100. Vad förklarar det bäst?', 'En person kan göra flera av sakerna.',
    [['Några har svarat utan att vara buddhister.','Vilka fick frågan, enligt uppgiften?'],['Någon av staplarna måste vara fel ritad.','Kan samma person finnas med i två staplar?']],
    ['Måste var och en välja bara en sak?','Tänk på Lan, som både tänder ljus hemma och går till templet. I hur många staplar finns Lan?'],
    'Den som både tänder ljus och mediterar räknas två gånger. Diagrammet visar också att inget av svaren gäller alla. Buddhister visar sin religion på olika sätt.',
    STAPLAR('Vad gör 100 buddhister?', 'antal (skrivet för övningen)', 80, 20, [['tänder ljus',60],['mediterar',40],['i templet',40],['ger gåvor',20]])),
  V('I mahayana är bodhisattva ett viktigt ideal. En bodhisattva vill nå uppvaknande för att kunna hjälpa alla andra dit. Vilken bild passar bäst?', 'En klättrare som vänder om och hjälper andra upp',
    [['En klättrare som är först på toppen och njuter av utsikten','Vem har nytta av att klättraren kom upp?'],['En klättrare som stannar nere och väntar på bättre väder','Är klättraren på väg mot målet?']],
    ['Vem tänker en bodhisattva på förutom sig själv?','Bilden ska visa både ett mål och omtanke om andra.'],
    'Bodhisattvan har målet i sikte men vill ha med sig alla. Idealet bygger på medkänsla. Också i theravada är medkänsla viktigt, men ordet bodhisattva används på ett annat sätt.'),
  N('På en stilla helg i ett tempel mediterar gruppen fyra gånger om dagen. Varje pass är 45 minuter. Hur många timmar om dagen mediterar gruppen?', 3,
    [[180,'Det är antalet minuter. Hur många timmar är det?'],[2,'Räkna en gång till. Hur många minuter blir två pass?'],[4,'Det är antalet pass. Är varje pass en hel timme?']],
    ['Hur många minuter blir det sammanlagt?','Räkna först ut två pass, och dubbla sedan.'],
    '45 · 4 = 180 minuter, och 180 / 60 = 3 timmar. En del buddhister åker på sådana helger. Många andra mediterar sällan eller aldrig.')
];
const K3 = [
  V('Hur skiljer Tenzin på att tycka om någon och på begär?', 'Begäret vill att den andra ska passa mina behov.',
    [['Begäret är en svagare känsla än att tycka om.','Jämför Tenzin hur starka känslorna är?'],['Begäret gäller saker, men man tycker om personer.','Vem handlar exemplet om Umeå om?']],
    ['Vad vill den som tycker om någon, enligt brevet?','Jämför de två meningarna: ”den personen har det bra” och ”vara som jag behöver”.'],
    'Att tycka om är att önska den andra något gott. Begäret utgår från det egna behovet. Därför kan en person vara buddhist och ha nära band till sin familj.', BREV),
  V('Varför övar Tenzin på något så litet som vem katten väljer?', 'Det är samma övning som när Elin flyttade, fast i liten skala.',
    [['Katten har blivit viktigare för Tenzin än familjen.','Vem tänker Tenzin på varje dag?'],['Små saker väcker inga känslor, så de går att öva på utan besvär.','Vad skulle Tenzin helst vilja när katten väljer knä?']],
    ['Vad vill Tenzin ha i de två exemplen, och vad önskar Tenzin i stället?','Läs meningen som börjar med ”I dag övar jag”.'],
    'Båda gångerna vill Tenzin ha något för egen del men försöker glädjas med den andra. Den som övar i det lilla är mer förberedd när något stort händer. Så tänker många buddhister om övning i vardagen.', BREV),
  V('Många buddhister menar att det inte finns något jag som är evigt och oförändrat. De jämför med en flod. Namnet är detsamma, men vattnet är alltid nytt. Vad säger bilden om en människa?', 'Man har samma namn men förändras hela tiden.',
    [['Man är precis samma person hela livet.','Är vattnet i floden detsamma i morgon?'],['Man kan inte påverka vart livet är på väg.','Handlar bilden om vad man kan styra, eller om vad som är sig likt?']],
    ['Vad är lika med floden från dag till dag, och vad är nytt?','Byt ut floden mot en person som är 5 år och sedan 50.'],
    'Kropp, tankar och kunskaper ändras hela tiden. Ändå fortsätter vi att använda samma namn. Tanken kan göra det enklare att släppa en gammal bild av sig själv.'),
  V('Ett ljus tänder nästa ljus. Många buddhister använder den bilden för återfödelse. Många hinduer talar i stället om en själ som byter kropp. Vad är skillnaden?', 'I ljusbilden förs något vidare utan att en själ flyttar.',
    [['I ljusbilden spelar det ingen roll hur man har levt.','Skulle det andra ljuset brinna utan det första?'],['I ljusbilden lever samma själ vidare för alltid.','Är det samma låga, eller en ny som har tänts av den första?']],
    ['Vad går från det ena ljuset till det andra?','Jämför: finns det något som är exakt detsamma i båda bilderna?'],
    'Den nya lågan beror på den gamla men är inte samma låga. Buddhismen lär att det finns ett samband men ingen evig själ. Där skiljer den sig från det många hinduer tror.'),
  V('Buddha liknade sin lära vid en flotte. Man bygger flotten för att komma över en flod. Sedan bär man inte med sig den på land. Vad säger liknelsen om reglerna i läran?', 'Reglerna är ett hjälpmedel på vägen mot målet.',
    [['Reglerna är viktigare än målet man vill nå fram till.','Vad är resans mål i liknelsen, flotten eller stranden?'],['Reglerna kan man strunta i redan från början.','Hur skulle det gå mitt på floden utan flotte?']],
    ['Vad behövs flotten till, och när är den färdig?','Byt ut flotten mot reglerna och stranden mot målet.'],
    'Flotten är nödvändig på vattnet men är inte resans mål. Så beskrev Buddha också läran. Liknelsen varnar för att klamra sig fast, till och med vid något bra.'),
  V('Många buddhister följer fem levnadsregler. En av dem brukar översättas så här: ”Jag åtar mig att öva på att inte ljuga.” Vad skiljer den från ”Du ska inte ljuga”?', 'Den är ett löfte man ger sig själv.',
    [['Den gäller bara munkar och nunnor.','Vilka följer reglerna, enligt uppgiften?'],['Den gör det tillåtet att ljuga ibland.','Säger orden ”öva på” att målet är att ljuga lite?']],
    ['Vem talar i de två meningarna?','Jämför orden ”jag åtar mig” och ”du ska”.'],
    'Den som säger regeln tar själv på sig att öva. Ordet ”öva” visar att man kan misslyckas och försöka igen. De fem reglerna gäller lekfolk också.'),
  V('Tabellen visar tre buddhister. Du ska skriva en mening som stämmer på alla tre. Vilken går att använda?', 'De hämtar vägledning ur Buddhas lära.',
    [['De mediterar en stund varje dag.','Hos vem i tabellen står det något om att meditera?'],['De tror samma sak om återfödelse.','Vad står det om Erik? Och vad vet du om de andra?']],
    ['Vad har alla tre raderna gemensamt?','Pröva varje mening mot alla tre. En enda rad räcker för att den inte ska hålla.'],
    'De tre lever på olika sätt, men alla utgår från läran. Meningar som gäller alla blir ofta ganska allmänna. Därför skriver man hellre ”många” eller ”en del”.',
    TABELL('Tre buddhister (skrivet för övningen)', ['Namn och land','Så lever de'], [['Kyoko, Japan','ber till buddhan Amida'],['Nimal, Sri Lanka','läser de äldsta texterna'],['Erik, Sverige','mediterar men tror inte på återfödelse']])),
  V('Siddhartha Gautama levde för omkring 2 500 år sedan. De äldsta texterna om honom skrevs ner flera hundra år senare. Hur bör man skriva om hans liv?', '”Enligt berättelsen lämnade han ett palats.”',
    [['”Han lämnade palatset en varm natt i maj.”','Hur skulle någon kunna veta det så långt efteråt?'],['”Han är en påhittad person från en saga.”','Räcker det att texterna är sena för att veta det?']],
    ['Hur säker kan man vara när källan är så ung jämfört med händelsen?','Leta efter ord som visar varifrån uppgiften kommer.'],
    'De flesta forskare tror att han har levt. Men detaljerna i berättelsen går inte att kontrollera. Orden ”enligt berättelsen” är ärliga och visar respekt för båda sakerna.'),
  O('Ordna meningarna till ett resonemang som en buddhist kan föra. Börja med det som gäller allt i livet.', ['Därför blir jag besviken gång på gång.','Allt i livet förändras.','Om jag övar mig i att släppa taget blir förändringen inte lika tung.','Ändå försöker jag hålla fast vid att allt ska vara som förut.'], 'BDAC',
    ['Vilken mening säger något om hela livet, och vilken ger ett råd?','Ordet ”därför” behöver en orsak före sig. Ordet ”ändå” behöver något att gå emot.'],
    'Allt förändras (B), men jag håller fast (D) och blir besviken (A). Rådet kommer sist (C). Resonemanget följer samma ordning som de fyra ädla sanningarna: problem, orsak och väg ut.', 'Vad är orsaken till besvikelsen, och i vilken mening står den?')
];

/* ---------- Inriktningar (religion-ak8-inriktningar) ---------- */
const I1 = [
  V('Vad är en inriktning?', 'En grupp inom en religion',
    [['Ett heligt hus','Är sunni ett hus eller en grupp människor?'],['En ny religion som inte liknar någon annan','Har inriktningarna i islam samma heliga bok eller olika?']],
    ['Vad har katoliker och protestanter gemensamt?','De delar det viktigaste men tolkar en del på olika sätt. Vad är de då tillsammans?'],
    'En inriktning är en grupp inom en religion. Den delar det viktigaste med de andra men tolkar en del på sitt sätt.'),
  V('Nikolaj är präst, gift och har två barn. Kyrkan firar jul den 7 januari. Vilken inriktning är det troligen?', 'Den ortodoxa',
    [['Den katolska','Brukar katolska präster vara gifta?'],['Den protestantiska','När firas jul i Svenska kyrkan? Stämmer det med datumet?']],
    ['Vilket av de två tecknen säger mest: äktenskapet eller datumet?','Några kyrkor i Östeuropa följer en äldre kalender för jul och påsk.'],
    'En del ortodoxa kyrkor följer en äldre kalender och firar jul den 7 januari. Ortodoxa präster kan vara gifta.'),
  T('I ortodoxa kyrkor hänger målade heliga bilder av Jesus, Maria och helgon. Vad kallas en sådan bild?', 'ikon', ['ikoner','en ikon','ikonen'],
    [['tavla','Det är en sorts tavla. Vilket ord används för de heliga bilderna?'],['staty','En staty är formad i till exempel sten. Vad kallas den målade bilden?']],
    ['Vilket ord har också blivit namnet på små bilder på en skärm?','Ordet har fyra bokstäver och börjar på i.'],
    'En målad helig bild kallas ikon. Många ortodoxa kristna tänder ljus och ber framför den.', 'Titta i ordlistan. Vilket ord betyder en målad helig bild?'),
  V('Vilka kyrkor hör Svenska kyrkan till?', 'De protestantiska',
    [['De katolska','Har Svenska kyrkan påven som ledare?'],['De östliga ortodoxa','Var i Europa är de ortodoxa kyrkorna vanligast?']],
    ['Vad hände med kyrkan i Sverige på 1500-talet?','Svenska kyrkan följer Martin Luthers tankar. Vilka kyrkor växte fram då?'],
    'Svenska kyrkan är en luthersk kyrka, och de lutherska kyrkorna är protestantiska.'),
  V('Ester är ortodox jude. På fredagen före solnedgången tänder Ester lampan i hallen. Den får sedan lysa hela sabbaten. Varför?', 'Att trycka på knappen räknas som arbete',
    [['Strömbrytaren är trasig','Varför skulle Ester då kunna tända den på fredagen?'],['Elektriskt ljus är förbjudet för judar alla dagar i veckan','Använder Ester lampan på sabbaten eller inte?']],
    ['Vad ska man vila från på sabbaten?','Lampan får lysa. Vad är det Ester undviker att göra?'],
    'Sabbaten är en vilodag. I ortodox judendom räknas det som ett slags arbete att slå på och av elektricitet.'),
  N('Av 100 kristna i världen är ungefär 50 katoliker, 37 protestanter och 1 hör till andra grupper. Resten är ortodoxa. Hur många är det?', 12, [[88,'Det är de andra grupperna tillsammans. Hur många återstår av 100?'],[13,'Har du räknat med den som hör till andra grupper?']],
    ['Hur många blir de tre första grupperna tillsammans?','Lägg ihop 50, 37 och 1. Dra sedan bort summan från 100.'],
    '50 + 37 + 1 = 88. 100 − 88 = 12. Ungefär 12 av 100 kristna är ortodoxa.'),
  V('Reza är shiamuslim och Emine är sunnimuslim. Vad har de gemensamt?', 'Koranen och tron på en Gud',
    [['Samma moské','Måste två muslimer gå till samma moské?'],['Exakt samma syn på vem som skulle leda efter Muhammed','Vad var det grupperna blev oense om från början?']],
    ['Vad är det viktigaste i islam?','Tänk på den heliga boken och på trosbekännelsen.'],
    'Båda inriktningarna har Koranen och tror på en enda Gud. De ser olika på vem som skulle leda efter Muhammed.'),
  O('Ordna händelserna från den äldsta till den nyaste.', ['Reformjudendomen växer fram på 1800-talet.','Kyrkorna i öst och väst skiljs åt på 1000-talet.','Muslimer blir oense om ledaren på 600-talet.','Protestantiska kyrkor bildas på 1500-talet.'], 'CBDA',
    ['Vilket århundrade är längst tillbaka i tiden?','Jämför talen: 600, 1000, 1500 och 1800.'],
    '600-talet (C), 1000-talet (B), 1500-talet (D) och 1800-talet (A). Inriktningar har bildats under hela historien.', 'Lägsta talet är äldst. Vilken händelse har det?'),
  V('I Leas synagoga är rabbinen en kvinna. Var och en funderar själv över hur de religiösa reglerna ska följas. Vilken inriktning passar bäst?', 'Reformjudendom',
    [['Ortodox judendom','Gäller reglerna som de alltid har gjort i Leas synagoga?'],['Shia','Till vilken religion hör en synagoga?']],
    ['Vem bestämmer hur reglerna följs i Leas synagoga?','En av inriktningarna låter varje person välja mer själv. Vilken?'],
    'I reformjudendomen får var och en fundera över hur reglerna ska följas. Där har kvinnor kunnat bli rabbiner sedan 1970-talet.')
];

const I2 = [
  V('Selma döptes som bebis i Svenska kyrkan. Tim döptes vid 16 års ålder i en frikyrka. Båda är kristna. Vad beror skillnaden på?', 'Kyrkorna tolkar dopet olika',
    [['Selma döptes av misstag','Är det ovanligt att bebisar döps i Svenska kyrkan?'],['Tim är mer kristen än Selma, eftersom Tim var äldre','Kan åldern vid dopet mäta hur kristen någon är?']],
    ['Vem väljer dopet när ett barn är nyfött, och vem väljer när man är 16?','Båda kyrkorna döper. Vad betyder dopet för dem?'],
    'I Svenska kyrkan ser man dopet som en gåva som också små barn får. I en del frikyrkor ska man själv ha valt att tro först.'),
  V('Protestantiska kyrkor i två länder har bestämt olika i samma fråga. I den katolska kyrkan gäller samma beslut i båda länderna. Vad förklarar det?', 'Protestanter saknar en gemensam ledare',
    [['Protestanter läser aldrig Bibeln','Vad står i centrum i de protestantiska kyrkorna?'],['Katoliker i olika länder får inte prata med varandra om sin tro','Varifrån kommer beslut som gäller alla katoliker?']],
    ['Vem kan bestämma för alla katoliker?','Finns det någon med samma uppgift för alla protestanter?'],
    'Påven leder katoliker i hela världen. De protestantiska kyrkorna bestämmer var för sig, och därför kan besluten bli olika.'),
  T('En dag varje år sörjer många shiamuslimer Husayn, som dödades år 680. Många sunnimuslimer fastar den dagen av ett annat skäl. Vad heter dagen?', 'ashura', ['ashuradagen','ashoura','aschura','asura'],
    [['ramadan','Ramadan är en hel månad. Vad heter dagen?'],['id al-fitr','Då firar man att fastan är slut. Vad heter sorgedagen?']],
    ['Vilket ord i ordlistan är en sorgedag?','Namnet börjar på a och har sex bokstäver.'],
    'Dagen heter ashura. Samma dag kan alltså ha olika mening i två inriktningar.', 'Titta i ordlistan. Vad heter dagen då många sörjer Husayn?'),
  V('Zaynab är shiamuslim och Hassan sunnimuslim. Båda fastar under ramadan och ber varje dag. Bönen skiljer sig i några detaljer. Vilken beskrivning är rättvis?', 'Mycket är lika, en del är olika',
    [['Allt är precis lika','Vad står det i frågan om bönen?'],['De har två helt olika religioner med varsin helig bok','Vilken bok läser båda?']],
    ['Vad gör båda två?','Räkna det som är lika och det som är olika. Vad är störst?'],
    'De delar bok, fasta och bön. Några detaljer skiljer. En rättvis beskrivning tar med båda delarna.'),
  V('Tre rabbiner talar om de religiösa lagarna. En säger: ”De gäller fortfarande, men vi kan tolka dem på nytt när livet ändras.” Vilken inriktning passar bäst?', 'Konservativ judendom',
    [['Ortodox judendom','Tolkas lagarna på nytt där, eller gäller de som förut?'],['Reformjudendom','Säger rabbinen att lagarna gäller eller att var och en väljer?']],
    ['Vilka två saker säger rabbinen om lagarna?','Inriktningen ligger mellan de två andra. Namnet betyder ungefär ”som bevarar”.'],
    'Konservativ judendom vill bevara lagarna men också kunna tolka dem på nytt. Den kallas också masorti.'),
  N('Det finns ungefär 2 miljarder muslimer i världen. Räkna med att 10 procent är shiamuslimer. Hur många miljoner är det?', 200, [[20,'Hur många miljoner är 2 miljarder? Kontrollera nollorna.'],[1800,'Det är resten, alltså 90 procent. Hur mycket är 10 procent?']],
    ['Hur många miljoner är 2 miljarder?','2 miljarder är 2 000 miljoner. En tiondel av det är svaret.'],
    '2 miljarder = 2 000 miljoner. 10 % av 2 000 är 200. Det är ungefär 200 miljoner människor.'),
  V('En elev skriver: ”Ortodoxa judar och ortodoxa kristna hör till samma grupp.” Vad har eleven missat?', 'Ordet används i två religioner',
    [['Ortodox är en stad','Vad brukar ordet beskriva: en plats eller en tro?'],['Ortodoxa judar är egentligen en sorts kristna','Vilken helig bok läser man i en synagoga?']],
    ['Vad betyder ordet ortodox?','Det betyder ungefär ”rätt lära”. Kan två religioner använda samma ord?'],
    'Ortodox betyder ungefär ”rätt lära”. Både en del kristna och en del judar använder ordet, men de hör till olika religioner.'),
  O('Ordna händelserna så att de blir en kedja av orsaker.', ['Luther vägrar ta tillbaka det han har skrivit.','Luther kritiserar kyrkan år 1517.','Nya kyrkor växer fram i norra Europa.','Påven kräver att Luther tar tillbaka kritiken.'], 'BDAC',
    ['Vad måste ha hänt innan någon kan kräva något tillbaka?','Börja med kritiken. Sluta med det som blev resultatet.'],
    'Först kommer kritiken (B). Påven kräver att den tas tillbaka (D). Luther vägrar (A). Till slut växer nya kyrkor fram (C).', 'Kan Luther vägra innan påven har krävt något? Vad är början på allt?'),
  V('I en undersökning i USA sade ungefär 32 av 100 judar att de inte hör till någon inriktning. Vad visar det?', 'Alla väljer inte en inriktning',
    [['Siffran måste vara fel','Måste alla i en religion höra till en inriktning?'],['De 32 har slutat vara judar och bytt religion','Vad kallar de sig själva i undersökningen?']],
    ['Vad har de 32 svarat att de är?','Man kan höra till en religion och en kultur på flera sätt.'],
    'De ser sig som judar men inte som en del av en viss inriktning. Bilden med tre inriktningar visar alltså inte alla människor.')
];

const I3 = [
  V('En tidning skriver: ”Islam sörjer i dag.” Det handlar om en sorgedag som är viktig för shiamuslimer. Vilken rubrik är mer rättvis?', '”Många shiamuslimer sörjer i dag”',
    [['”Ingen muslim är glad i dag”','Har alla muslimer samma känsla den dagen?'],['”Alla muslimer i hela världen sörjer i dag”','Vilken grupp är det dagen är viktig för?']],
    ['Vilka gäller nyheten?','En bra rubrik nämner rätt grupp och undviker ”alla”.'],
    'Rubriken ska säga vilken grupp det handlar om. Ordet ”många” visar att människor också inom gruppen gör olika.'),
  V('I ett påhittat land är det krig. En person säger: ”Det beror på att två inriktningar hatar varandra.” Grupperna har bott som grannar i hundra år. Striden gäller också vem som får makten och oljan. Vad är den bästa kritiken?', 'Det finns fler orsaker',
    [['Olja är värdelös','Varför skulle någon strida om den då?'],['Religion har aldrig någon betydelse i en konflikt','Kan religion vara en av flera orsaker?']],
    ['Vad mer än religion nämns i frågan?','Grupperna levde i fred länge. Vad kan ha ändrats?'],
    'Konflikter har oftast flera orsaker, till exempel makt och pengar. Den som bara skyller på religion missar det.'),
  V('Tabellen visar om kvinnor kan leda gudstjänsten. Vilken slutsats stämmer?', 'Det skiljer inom båda religionerna',
    [['Kristna säger alltid nej','Läs raden om Svenska kyrkan.'],['Judiska församlingar säger alltid ja, men kristna säger alltid nej','Läs de två raderna om judendom. Står det samma sak?']],
    ['Vad står det på de två raderna för kristendom?','Jämför raderna inom en religion i taget.'],
    'I båda religionerna finns både ja och nej. Skillnaden går alltså inte mellan religionerna utan mellan inriktningarna.', TABELL('Kan kvinnor vara präst eller rabbin?', ['Inriktning','Religion','Svar'], [['Katolska kyrkan','kristendom','nej'],['Svenska kyrkan','kristendom','ja'],['Ortodox','judendom','oftast nej'],['Reform','judendom','ja']])),
  N('En kurs om religion har 240 deltagare. 60 av dem är ortodoxa kristna. Hur många procent är det?', 25, [[4,'Du har räknat 240 : 60. Hur stor del är 60 av 240?'],[60,'Det är antalet personer. Hur stor del av alla är det?']],
    ['Hur stor del av 240 är 60?','Dela 60 med 240. Gör sedan om svaret till procent.'],
    '60 : 240 = 0,25 = 25 %. Det är en fjärdedel.'),
  V('En klass har läst om flera inriktningar. En elev frågar läraren: ”Vilken är den riktiga?” Vilket svar passar i skolan?', '”Vi jämför dem, men väljer inte.”',
    [['”Den som är störst.”','Blir något mer sant av att många tycker det?'],['”Den äldsta, för den har alltid haft rätt i allt.”','Kan skolan avgöra vilken tro som är sann?']],
    ['Vad är skolans uppgift när det gäller religion?','Undervisningen ska vara saklig. Vad betyder det för frågan om vem som har rätt?'],
    'I skolan beskriver och jämför man religioner. Vad som är sant i en tro avgör varje människa själv.'),
  V('Reformjudar och många protestanter tycker att varje person själv ska läsa och tolka de heliga texterna. Vad visar det?', 'Likheter finns mellan religioner',
    [['De har samma heliga bok','Läser man Nya testamentet i en synagoga?'],['Reformjudar är egentligen en sorts protestanter som har bytt namn','Räcker en likhet för att det ska vara samma grupp?']],
    ['Vad är lika och vad är fortfarande olika mellan dem?','De hör till olika religioner men svarar lika på en fråga. Vilken?'],
    'Två inriktningar i olika religioner kan svara lika på en fråga. Ibland liknar de varandra mer i den frågan än andra i den egna religionen.'),
  T('På 1500-talet krävde Martin Luther och andra förändringar i kyrkan. Det ledde till de protestantiska kyrkorna. Vad kallas hela händelsen?', 'reformationen', ['reformation','kyrkoreformationen','den protestantiska reformationen'],
    [['reform','Det är en enskild förändring. Vad heter hela händelsen?'],['revolutionen','Då störtas ofta en regering. Vilket ord används om kyrkan?']],
    ['Vilket ord i ordlistan handlar om 1500-talet?','I ordet finns ”reform”, som betyder förändring.'],
    'Händelsen kallas reformationen. Den ledde till många nya kyrkor, också i Sverige.', 'Titta i ordlistan. Vilket ord börjar på reform och handlar om kyrkan?'),
  O('Ordna från det som gäller flest människor till det som gäller minst antal.', ['Läser Koranen som helig bok.','Tror på en enda Gud.','Ser Ali som den förste imamen.'], 'BAC',
    ['Vilket av påståendena stämmer på både kristna, muslimer och judar?','Vilket stämmer på alla muslimer, och vilket bara på en inriktning?'],
    'Kristna, muslimer och judar tror på en enda Gud (B). Muslimer läser Koranen (A). Shiamuslimer ser Ali som den förste imamen (C).', 'Räkna religioner och inriktningar. Vilket påstående gäller i flera religioner?'),
  V('Marta och Pablo är katoliker. Marta tycker att kvinnor borde få bli präster. Pablo tycker inte det. Vad visar det?', 'Man kan tycka olika i samma inriktning',
    [['Marta är protestant','Vad står det i frågan att Marta är?'],['Båda måste lämna kyrkan och starta varsin ny inriktning','Måste alla i en grupp vara överens om allt?']],
    ['Vad har Marta och Pablo gemensamt?','Kyrkans beslut är en sak. Vad varje medlem tycker är en annan.'],
    'En inriktning har gemensamma beslut, men medlemmarna kan ha olika åsikter. Därför ska man inte gissa vad en person tycker.')
];

omrade({ arskurs:8, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak8-buddhismen', spar:1, uppgift:K1[2] },
    { del:'religion-ak8-buddhismen', spar:1, uppgift:K1[5] },
    { del:'religion-ak8-inriktningar', spar:1, uppgift:I1[6] },
    { del:'religion-ak8-buddhismen', spar:2, uppgift:K2[2] },
    { del:'religion-ak8-inriktningar', spar:2, uppgift:I2[0] },
    { del:'religion-ak8-buddhismen', spar:2, uppgift:K2[5] },
    { del:'religion-ak8-buddhismen', spar:3, uppgift:K3[2] },
    { del:'religion-ak8-inriktningar', spar:3, uppgift:I3[2] }
  ],
  delar:{
    'religion-ak8-buddhismen': {
      titel:'Buddhismen',
      forklaring:[
        'Buddhismen växte fram i norra Indien och Nepal för omkring 2 500 år sedan. Siddhartha Gautama ville förstå varför livet kan göra ont. Han kallas [[Buddha]], ”den uppvaknade”. Många buddhister ser honom som en lärare, inte som en gud.',
        'Läran börjar med [[de fyra ädla sanningarna]]. Livet är också tungt ibland, för allt förändras. Det kallas [[lidande]]. Lidandet växer av [[begär]], alltså att vi klamrar oss fast vid saker. Lidandet kan ta slut. Vägen dit är [[den åttafaldiga vägen]]: att förstå, att handla väl och att träna sinnet.',
        'Målet för många är [[nirvana]], frihet från lidande och återfödelse. På vägen övar man sig i medkänsla och att tala sant. Många använder [[meditation]]. Det man gör med avsikt får följder, och det kallas [[karma]]. Karma är till för att granska de egna handlingarna, inte för att döma andra.',
        'Tre stora riktningar är [[theravada]], [[mahayana]] och [[vajrayana]]. En del buddhister är munkar eller nunnor. De flesta är [[lekfolk]] med arbete och familj. I Sverige finns både tempel och grupper som möts för att meditera.'
      ],
      exempel:{ titel:'Exempel: De fyra sanningarna i vardagen', steg:[
        'Nima har längtat efter en utflykt. När dagen kommer ösregnar det. Nima är besviken. Det är den första sanningen: livet är tungt ibland.',
        'Varför blir det tyngre? Nima håller fast vid att dagen måste bli precis som planerat. Det är den andra sanningen: begär.',
        'Kan det släppa? Ja. Det är den tredje sanningen: lidandet kan ta slut.',
        'Vad kan Nima öva på? Att märka tanken, släppa den och se vad dagen ändå kan ge. Det hör till vägen, den fjärde sanningen. Att vara besviken är inget fel.'] },
      ord:{ 'buddha':'Titel som betyder ”den uppvaknade”. Används oftast om Siddhartha Gautama.', 'de fyra ädla sanningarna':'Fyra tankar som Buddhas lära bygger på: lidandet finns, har en orsak, kan ta slut, och det finns en väg.', 'lidande':'Allt i livet som är tungt, från små besvikelser till stor sorg.',
        'begär':'Att klamra sig fast vid något eller alltid vilja ha mer.', 'den åttafaldiga vägen':'Åtta sätt att öva sig, till exempel att tala sant och att vara uppmärksam.', 'nirvana':'Frihet från lidande och från kretsloppet av återfödelse.', 'meditation':'Att träna uppmärksamhet och lugn.', 'meditera':'Att träna uppmärksamhet och lugn.',
        'karma':'Tanken att det man gör med avsikt får följder.', 'theravada':'Riktning som är vanlig i bland annat Thailand och Sri Lanka. Bygger på de äldsta texterna.', 'mahayana':'Riktning som är vanlig i bland annat Japan, Kina och Vietnam. Att hjälpa alla är viktigt.', 'vajrayana':'Riktning som är vanlig i Tibet och Mongoliet.',
        'lekfolk':'Troende som inte är munkar, nunnor eller präster.', 'sangha':'Buddhisternas gemenskap. Ibland menas bara munkar och nunnor.', 'medkänsla':'Att märka när någon har det tungt och vilja hjälpa.', 'återfödelse':'Tanken att något förs vidare till ett nytt liv efter döden.', 'liknelse':'En kort berättelse som förklarar en tanke med en bild.', 'bodhisattva':'Den som vill nå uppvaknande för att hjälpa alla andra dit.', 'ideal':'En förebild att sträva mot.', 'avsikt':'Det man vill med en handling.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Sumana är nunna i ett kloster. Minh är sjukskötare och har två barn. Båda är buddhister och försöker följa den åttafaldiga vägen. Jämför hur de kan göra det i sin vardag. Skriv 6–8 meningar.',
        checklista:['Jag skriver minst en likhet och en skillnad.','Jag ger ett exempel från Sumanas dag och ett från Minhs dag.','Jag använder och förklarar minst två ämnesord.','Jag har skrivit 6–8 meningar.'],
        exempel:'Båda försöker …, men Sumana … En dag på sjukhuset kan Minh …',
        modell:{
          1:'Sumana och Minh är båda buddhister. Båda försöker tala sant och inte skada någon. Sumana bor i ett kloster och kan meditera varje morgon. Meditation är att träna sitt lugn. Minh hör till lekfolket, alltså buddhister som inte är munkar eller nunnor. På sjukhuset övar Minh genom att lyssna på en orolig patient.',
          2:'Sumana och Minh följer samma väg men i olika vardag. En likhet är att båda övar medkänsla, alltså vill hjälpa den som har det tungt. En skillnad är hur mycket tid de har. Sumana lever i ett kloster och mediterar flera gånger om dagen. Minh hör till lekfolket, alltså dem som inte är munkar eller nunnor. Minh har både arbete och barn. Därför kan övningen bli att ta ett lugnt andetag innan nästa patient.',
          3:'Den åttafaldiga vägen handlar om att förstå, handla väl och träna sinnet. Sumana och Minh har alltså samma mål för sin övning. Sumana är nunna och har en dag som är byggd kring meditation, alltså träning i uppmärksamhet. Minh hör till lekfolket, alltså de som inte bor i kloster, och har arbete och barn. När ett barn skriker i affären kan Minh märka sin irritation och ändå svara vänligt. Sumana kan i sin tur behöva tålamod när någon i klostret stör. Skillnaden ligger därför mest i vardagen, inte i vad de övar på. Ingen av dem är mer buddhist än den andra.' } }
    },
    'religion-ak8-inriktningar': {
      titel:'Inriktningar i kristendom, islam och judendom',
      forklaring:[
        'En [[inriktning]] är en grupp inom en religion. Inriktningarna delar det viktigaste, till exempel den heliga boken. De svarar ofta olika på tre frågor: Vem leder? Hur ska reglerna tolkas? Hur firar man?',
        'I kristendomen är de [[katolska|katolsk]], [[ortodoxa|ortodox]] och [[protestantiska|protestantisk]] kyrkorna störst. [[Påven]] leder katolikerna. De ortodoxa kyrkorna är självständiga och har [[ikoner|ikon]]. De protestantiska växte fram under [[reformationen]].',
        'I islam är [[sunni]] störst och [[shia]] näst störst. De blev oense om vem som skulle leda efter Muhammed. På [[ashura]] sörjer många shiamuslimer Husayn.',
        'I judendomen skiljer sig synen på de religiösa lagarna. I ortodox judendom gäller de som förut. I [[konservativ]] judendom kan de tolkas på nytt. I [[reformjudendom]] väljer var och en mer själv. Ingen inriktning är mer rätt än en annan, och människor i samma inriktning lever på olika sätt.'
      ],
      exempel:{ titel:'Exempel: Jämför på ett rättvist sätt', steg:[
        'Uppgiften är att jämföra en katolsk kyrka och en frikyrka i samma stad.',
        'Börja med det gemensamma: båda är kristna, läser Bibeln och firar jul och påsk.',
        'Välj sedan en fråga, till exempel vem som leder. Den katolska kyrkan hör till en världskyrka med påven. Frikyrkan bestämmer mycket själv.',
        'Kontrollera orden: skriv ”många” och ”ofta”, och döm inte. Slutsats: samma religion, men olika sätt att organisera sig.'] },
      ord:{ 'inriktning':'En grupp inom en religion som tolkar en del på sitt sätt.', 'katolsk':'Hör till den katolska kyrkan, som är störst i kristendomen.', 'ortodox':'Betyder ungefär ”rätt lära”. Används om en del kyrkor och om en inriktning i judendomen.', 'protestantisk':'Hör till de kyrkor som växte fram på 1500-talet, till exempel Svenska kyrkan.',
        'påven':'Ledaren för den katolska kyrkan. Bor i Vatikanstaten i Rom.', 'ikon':'En målad helig bild i ortodoxa kyrkor.', 'reformationen':'Förändringarna i kyrkan på 1500-talet som ledde till de protestantiska kyrkorna.', 'sunni':'Den största inriktningen i islam.', 'shia':'Den näst största inriktningen i islam.',
        'ashura':'En dag då många shiamuslimer sörjer Husayn. Många sunnimuslimer fastar då.', 'imam':'Den som leder bönen. I shia också en av ledarna efter Muhammed.', 'konservativ':'Vill bevara. En inriktning i judendomen som också kallas masorti.', 'reformjudendom':'En inriktning i judendomen där var och en väljer mer själv hur reglerna följs.', 'rabbin':'En lärare och ledare i judendomen.', 'sabbat':'Judendomens vilodag, från fredag kväll till lördag kväll.', 'frikyrka':'En protestantisk kyrka som är fristående från Svenska kyrkan.' },
      antal:8, spar:{ 1:I1, 2:I2, 3:I3 },
      skriv:{
        uppgift:'Marek går i en katolsk kyrka och Signe i Svenska kyrkan. De ska berätta för en klass om vad som är lika och olika i deras kyrkor. Skriv vad de kan säga. Förklara också vad en av skillnaderna beror på. Skriv 6–8 meningar.',
        checklista:['Jag skriver minst en likhet och en skillnad.','Jag förklarar vad en skillnad beror på.','Jag använder och förklarar ett ämnesord.','Jag skriver utan att döma.','Jag har skrivit 6–8 meningar.'],
        exempel:'Båda kyrkorna …, men i den katolska kyrkan … Det beror på att …',
        modell:{
          1:'Marek och Signe är båda kristna. I båda kyrkorna läser man Bibeln och firar påsk. I den katolska kyrkan är påven ledare. Påven är den som leder katoliker i hela världen. Svenska kyrkan har inte påven som ledare. Det beror på att den skildes från den katolska kyrkan på 1500-talet.',
          2:'Marek och Signe börjar med det som är lika. Båda kyrkorna tror på Jesus, läser Bibeln och döper barn. Sedan berättar Marek att prästen i den katolska kyrkan är en man som inte är gift. Signe berättar att prästen i Svenska kyrkan är en kvinna. Skillnaden beror på att kyrkorna tolkar traditionen olika. Svenska kyrkan är protestantisk, alltså en av kyrkorna som växte fram på 1500-talet. Den har kunnat fatta egna beslut sedan dess.',
          3:'Marek och Signe hör till samma religion men till olika inriktningar, alltså grupper som tolkar en del på sitt sätt. Båda kyrkorna har Bibeln, dopet och nattvarden. Den tydligaste skillnaden är vem som leder. Marek berättar att påvens beslut gäller katoliker i hela världen. Signe berättar att Svenska kyrkan bestämmer själv genom ett kyrkomöte. Det beror på reformationen på 1500-talet, då kyrkan i Sverige bröt med påven. Därför kan Svenska kyrkan ha kvinnor som präster, medan den katolska kyrkan inte har det. Ingen av dem säger att den andra gör fel, och båda vet att medlemmarna i deras egen kyrka kan tycka olika.'
        }
      }
    }
  }
});
})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 8: Religion och samhälle. Fakta kontrollerade 2026-12-25. */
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

const GRANN = TEXT('Vad är viktigast för dig? (skriven för övningen)', 'En lokaltidning har frågat tre grannar vad som är viktigast för dem.',
  'Gurpreet, snickare: ”Jag är sikh och bär turban varje dag. Den påminner mig om att vara ärlig och att hjälpa andra. Det är det viktigaste för mig.”',
  'Signe, pensionär: ”Jag är med i Svenska kyrkan men går sällan dit. Viktigast är nog mina barnbarn och min trädgård.”',
  'Yonas, student: ”Jag är kristen och ber varje kväll. Men om någon frågar vem jag är svarar jag: basist.”');
const TUR = TEXT('Middag på körresan (skriven för övningen)', 'Kören är på turné, och ledaren Björn har beställt mat.',
  '– Amir, din tallrik är halal, alltså tillåten i islam, säger Björn. Det har jag ordnat.',
  '– Tack, säger Amir. Men min familj är kristen. Den kommer från Irak. Och jag äter inte kött alls.',
  '– Oj. Linnea, du tar väl korven?', '– Nej tack, säger Linnea. Jag är muslim och äter inte gris.',
  'Björn vänder sig till Oskar, som brukar tala om sin judiska farfar.', '– Du då, Oskar? Kosher, alltså mat som följer judiska regler?', '– Jag är jude och äter allt, säger Oskar och tar två korvar.',
  'Björn sätter sig ner och skrattar åt sig själv.', '– Jag har gissat på er allihop. I morgon ställer jag samma fråga till alla: ”Är det något du inte äter?”',
  '– Bra, säger Linnea. Då kan vi också berätta om Elsa, som inte tål nötter.');
const RAD = TEXT('I radiostudion (skriven för övningen)', 'Programledaren har tre gäster: Devi, som är hindu, Ruben, som är jude, och Astrid, som är humanist.',
  '– Devi, vad tycker hinduer om musik i templet?', '– Jag kan berätta vad jag tycker, säger Devi. Vi är över en miljard människor. Jag kan inte svara åt dem.',
  '– Ruben, hur känns det att vara jude?', '– Just nu känns det mest som att ha glömt sitt paraply, säger Ruben. Jag är också pappa och kock. Men vid högtiderna är det judiska det viktigaste av allt. Då vill jag gärna att det syns.',
  'Astrid harklar sig.', '– Mig frågar ingen vad som är viktigt. Folk tror att den som inte har en gud inte har något. Men alla människors lika värde är det viktigaste jag vet.',
  'Programledaren tittar på sitt papper. Där står tio frågor. Programledaren stryker nio av dem och skriver en ny.');

const L1 = [
  V('Tillhörighet är att vara en del av en gemenskap. Praktik är det man gör, till exempel ber. Tro är det man är övertygad om. Vad får vi säkert veta om Signe och Svenska kyrkan?', 'Signe har en tillhörighet.',
    [['Signe har en stark tro.','Säger Signe något om vad Signe är övertygad om?'],['Signe har en daglig praktik.','Hur ofta går Signe till kyrkan?']],
    ['Vad säger Signe rakt ut om kyrkan?','Pröva ett ord i taget: tro, praktik, tillhörighet. Vilket har stöd i texten?'],
    'Signe är medlem, och det är en tillhörighet. Vad Signe tror vet vi inte. En medlem kan tro mycket, lite eller inte alls.', GRANN),
  V('Yonas ber varje kväll men svarar ”basist” på frågan om vem Yonas är. Vad visar det?', 'Tron är en av flera delar i identiteten.',
    [['Tron betyder ingenting för Yonas.','Vad gör Yonas varje kväll?'],['Tron är något Yonas vill dölja.','Vad berättar Yonas för tidningen?']],
    ['Kan en person ha flera saker som är viktiga?','Räkna upp allt vi får veta om Yonas.'],
    'Identitet är vem man är och känner sig vara. Den har många delar. Yonas är kristen, student och basist på samma gång och väljer själv vad som kommer först.', GRANN),
  V('Religion kan synas som tro, praktik och tillhörighet. Praktik är det man gör. Vilken mening om Avital handlar om praktik?', 'Avital tänder ljus på fredagskvällen.',
    [['Avital är övertygad om att Gud finns.','Är det något Avital gör, eller något Avital tänker?'],['Avital känner sig hemma bland andra judar.','Är det en handling, eller en känsla av gemenskap?']],
    ['Vad skulle man kunna se om man var där?','Leta efter ett verb som beskriver en handling.'],
    'Att tända ljus är något man gör. Att vara övertygad hör till tro, och att känna sig hemma hör till tillhörighet. Många har alla tre, och en del har bara en.'),
  T('Leo har aldrig träffat Mei men har redan bestämt sig för hur Mei är. Leo utgår bara från Meis religion. Vad kallas en sådan åsikt?', 'fördom', ['fördomar','en fördom','fördommar','fördomm'],
    [['identitet','Identitet är vem Mei är. Vad kallas det som Leo har bestämt i förväg?'],['tro','Tro är vad någon är övertygad om i sin religion. Vad kallas Leos åsikt om Mei?']],
    ['När bestämde sig Leo, före eller efter mötet?','Ordet börjar på för- och slutar på ett ord för något som en domstol ger.'],
    'Det är en fördom: man dömer i förväg. Leo kan ändra sig genom att träffa Mei, lyssna och fråga. En religion säger inte hur en enskild person är.', 'Åsikten finns redan före mötet. Vilket ord på för- passar?'),
  V('Ida har ett kors i en kedja runt halsen. Noel säger till andra att Ida är kristen. Sedan får Noel veta att Ida har fått kedjan av en vän. Vad hade varit bättre av Noel?', 'Att låta Ida själv berätta om sin tro',
    [['Att fråga en av Idas vänner i stället','Vem vet bäst vad korset betyder för Ida?'],['Att läsa mer om vad kors betyder','Skulle en bok kunna säga vad just Ida tror?']],
    ['Vem vet vad Ida tror?','En sak kan betyda olika för olika personer. Hur får man reda på vad den betyder för någon?'],
    'För många kristna är korset viktigt, men Idas kors är ett minne av en vän. Bara Ida kan säga vad det betyder. Man behöver inte heller berätta om sin tro om man inte vill.'),
  O('En människas syn på religion kan ändras under livet. Ordna det som händer Thea.', ['Som vuxen går Thea med i en buddhistisk grupp.','Som barn följer Thea med sin familj till kyrkan.','I tonåren börjar Thea undra och läser om flera religioner.'], 'BCA',
    ['Vilka ord i raderna visar hur gammal Thea är?','Man undrar ofta innan man väljer något nytt.'],
    'Thea börjar i familjens kyrka (B), undrar (C) och hittar en ny gemenskap (A). Andra stannar i samma religion hela livet eller lämnar religion helt. Alla tre vägarna förekommer.', 'I vilken ålder händer varje sak?'),
  V('Rasmus är humanist och tror inte på någon gud. För Rasmus är alla människors lika värde viktigast. Varje torsdag träffar Rasmus en grupp som tänker likadant. Vad stämmer?', 'Rasmus har både värderingar och en gemenskap.',
    [['Rasmus har värderingar men ingen gemenskap.','Vad händer på torsdagarna?'],['Rasmus har en gemenskap men inga värderingar.','Vad är viktigast för Rasmus?']],
    ['Vad får du veta om vad Rasmus tycker och om vilka Rasmus träffar?','Kontrollera de två sakerna en i taget: värderingar och gemenskap.'],
    'Lika värde är en värdering, och torsdagsgruppen är en gemenskap. En livsåskådning utan gud kan också vara en stor del av vem man är.'),
  V('Tabellen visar varför tre personer går på gudstjänst sent på julafton. Vem går för gemenskapen?', 'Ellen',
    [['Josef','Vem riktar sig Josef till, enligt tabellen?'],['Karin','Vad är det Karin vill höra?']],
    ['Vilket skäl handlar om andra människor?','Skilj på tro, musik och att träffa andra.'],
    'Ellen går för att träffa folk från byn. Josefs skäl handlar om tro, och Karins om musik. Den som ser dem i kyrkan kan inte veta vilket skäl de har.',
    TABELL('Varför går du? (skrivet för övningen)', ['Namn','Skäl'], [['Josef','vill tacka Gud'],['Ellen','träffar alla från byn'],['Karin','älskar orgeln']])),
  N('En ungdomsgrupp i en kyrka har 32 medlemmar. En fjärdedel säger att de kommer mest för sin tro. Resten kommer mest för vännernas skull. Hur många är det?', 24,
    [[8,'Det är de som kommer mest för sin tro. Hur många är resten?'],[28,'Du har dragit bort fyra personer. Hur många är en fjärdedel av 32?'],[16,'Det är hälften. Hur stor del är kvar när en fjärdedel är borta?']],
    ['Hur många är en fjärdedel av 32?','Räkna ut fjärdedelen och ta bort den från hela gruppen.'],
    '32 / 4 = 8, och 32 − 8 = 24. Samma grupp betyder alltså olika saker för dem som är med. Man kan också ha flera skäl på en gång.')
];
const L2 = [
  V('Vilket misstag gör Björn med alla tre?', 'Björn tror sig veta innan de har svarat.',
    [['Björn frågar för mycket om vad de tror på.','Ställer Björn några öppna frågor före den sista repliken?'],['Björn beställer mat som ingen i kören tycker om.','Handlar problemet om smaken eller om gissningarna?']],
    ['Vad bygger Björn sina gissningar på?','Jämför vad Björn säger till Amir, Linnea och Oskar med vad de svarar.'],
    'Björn gissar utifrån namn och familj. Amir är kristen, Linnea är muslim och Oskar äter allt. Björn menar väl men tillskriver dem vanor, alltså bestämmer åt dem.', TUR),
  V('Björns nya fråga är: ”Är det något du inte äter?” Varför är den bättre?', 'Den är lika för alla och pekar inte ut någon.',
    [['Den visar vilken religion var och en har.','Behöver Björn veta det för att beställa mat?'],['Den gör att alla till slut äter samma sak.','Kommer svaren att bli lika?']],
    ['Vilka får den nya frågan, och vad behöver de berätta?','Tänk på Elsa. Hade Björn fått veta om nötterna med de gamla frågorna?'],
    'Frågan gäller alla och ger det Björn behöver veta. Ingen måste förklara sin religion. Den fångar också sådant som inte har med religion att göra, som allergi.', TUR),
  V('Farmor i Vietnam och barnbarnet i Växjö är buddhister. De hör till samma riktning och tror på samma saker. Farmor går till templet varje vecka. Barnbarnet tänder ljus hemma, för templet ligger långt bort. Vad förklarar skillnaden bäst?', 'Platsen där de bor',
    [['Riktningen de hör till','Vad står det om riktningen?'],['Styrkan i deras tro','Vad säger uppgiften om vad de tror på?']],
    ['Vad är lika mellan dem, och vad är olika?','Stryk det som är lika. Vad finns kvar?'],
    'Tro och riktning är desamma, men avståndet till ett tempel är olika. Land, familj, ålder och egna val gör att människor med samma religion lever olika.'),
  V('Ylva ber till Gud på sina promenader i skogen men är inte med i någon församling. En vän säger: ”Då är du väl inte troende.” Vilka två saker blandar vännen ihop?', 'Tro och tillhörighet',
    [['Tro och språk','Säger vännen något om vilket språk Ylva ber på?'],['Praktik och ålder','Säger vännen något om hur gammal Ylva är?']],
    ['Vad saknar Ylva, och vad har Ylva?','Vännen drar en slutsats om en sak av att en annan sak saknas. Vilka två?'],
    'Ylva har en tro och en praktik men ingen församling. Man kan tro utan att vara medlem och vara medlem utan att tro. Därför behöver man hålla isär orden.'),
  V('En del av identiteten får man, till exempel av sin familj. En annan del väljer man själv. Vad är ett eget val?', 'Simran börjar lära ut sikhisk musik.',
    [['Simran får sitt namn av sin mormor.','Vem bestämde namnet?'],['Simran växer upp med två språk hemma.','Kan ett litet barn välja vilka språk familjen talar?']],
    ['Vem bestämmer i varje exempel?','Leta efter något som Simran själv gör eller låter bli.'],
    'Namn och första språk får man av andra. Att undervisa i musik väljer Simran. Ofta hänger det ihop: musiken kan ha funnits i familjen, men beslutet är Simrans.'),
  O('En gissning om en klasskamrat kan få följder. Ordna det som händer.', ['Några gissar att Alva inte får se på film.','Alva berättar hur det är, och gruppen ser att gissningen var fel.','Klassen får höra att Alvas familj är med i en frikyrka.','Alva blir inte tillfrågad om filmkvällen.'], 'CADB',
    ['Vad fick klassen veta först?','Gissningen måste komma före det den leder till.'],
    'De hör om kyrkan (C), gissar (A) och låter bli att fråga (D). Sedan rättar Alva dem (B). Hade de frågat direkt hade ingen blivit utanför. En vuxen kan hjälpa till om någon hålls utanför.', 'Vad ledde gissningen till? Och när fick gruppen veta hur det var?'),
  V('Diagrammet visar vad 60 personer i en församling sätter främst. Vad kan man säga utifrån det?', 'De flesta sätter något annat än tron främst.',
    [['De flesta har slutat att tro på Gud.','Betyder ”främst” att det andra saknas helt?'],['Hälften av dem sätter tron främst.','Hur många är hälften av 60? Hur lång är den stapeln?']],
    ['Vilken fråga har de svarat på?','Lägg ihop de två staplar som inte är tron. Jämför med 60.'],
    'Gemenskap och tradition är 30 + 10 = 40 av 60. Men de 40 kan ändå vara troende. Diagrammet visar vad som kommer först, inte allt som betyder något.',
    STAPLAR('Vad kommer främst för dig?', 'antal (skrivet för övningen)', 40, 10, [['gemenskap',30],['tron',20],['tradition',10]])),
  V('Paulina är handbollsdomare på lördagar, barnbarn hos sin polska mormor och hjälper prästen i katolska kyrkan. Någon frågar: ”Vem är du egentligen?” Vilket svar passar bäst med ordet identitet?', 'Paulina är allt detta, men olika delar syns på olika platser.',
    [['Paulina är den som syns i kyrkan, för religion är alltid viktigast.','Vem avgör vad som är viktigast för Paulina?'],['Paulina är den som syns hos mormor, för familjen kommer alltid först.','Slutar Paulina att vara domare när mormor är med?']],
    ['Försvinner de andra delarna när Paulina byter plats?','Tänk på vad som är sant om Paulina på en vanlig lördag och söndag.'],
    'En person har flera roller samtidigt. Situationen avgör vad som märks mest. Paulina avgör själv vad som betyder mest.'),
  N('120 personer skrev fem ord om vilka de är (skrivet för övningen). 36 av dem skrev ett ord om sin religion eller livsåskådning. Hur många procent är det?', 30,
    [[36,'Det är antalet personer. Hur stor del är det av 120?'],[84,'Det är antalet som valde andra ord. Vad frågas det efter?'],[70,'Det är delen som valde andra ord. Hur stor är den andra delen?']],
    ['Hur många personer är 10 procent av 120?','10 procent är 12 personer. Hur många tolvor får plats i 36?'],
    '36 / 120 = 0,3 = 30 procent. De andra valde ord om till exempel familj, språk eller musik. Religion kan ändå betyda något för dem. De fick bara skriva fem ord.')
];
const L3 = [
  V('Vad är det Devi och Ruben båda säger nej till?', 'Att en person ska svara för en hel grupp',
    [['Att någon talar om religion i radio','Säger någon av dem att ämnet är fel?'],['Att frågorna är för långa att besvara','Handlar deras svar om frågornas längd?']],
    ['Hur svarar Devi på frågan om hinduer?','Se vad frågorna till Devi och Ruben har gemensamt. Vem förväntas svaret gälla?'],
    'Devi svarar för sig själv, och Ruben påminner om att vara mer än jude. Båda vill bli sedda som personer. Ruben vill samtidigt att det judiska syns, när det är viktigt.', RAD),
  V('Vilken ny fråga passar bäst med det gästerna har sagt?', '”Vad är viktigt för dig en vanlig dag?”',
    [['”Vad är viktigast för de flesta hinduer?”','Vad svarade Devi på en sådan fråga?'],['”Vad betyder högtiderna för judar i Sverige?”','Vem skulle Ruben svara för då?']],
    ['Vilken av frågorna kan alla tre svara på för sin egen del?','Pröva också frågan på Astrid.'],
    'Frågan är öppen och gäller en person. Religionen får plats i svaret om gästen själv vill. Den fungerar lika bra för Astrid, som inte har någon gud.', RAD),
  V('Astrids problem är ett annat än Devis. Vad är Astrids problem?', 'Andra tror att något fattas och frågar därför inte.',
    [['Andra vill att Astrid talar för alla humanister.','Har Astrid fått någon sådan fråga?'],['Andra vet redan vad som är viktigt för Astrid.','Vad säger Astrid att folk tror?']],
    ['Får Astrid för många frågor, eller för få?','Läs vad Astrid säger att folk tror om den som inte har en gud.'],
    'Devi får en fråga som är för bred. Astrid får ingen alls, för folk tror att det är tomt där. I båda fallen har andra bestämt i förväg i stället för att lyssna.', RAD),
  V('Någon säger till Maria: ”Du är inte en riktig kristen, för du går aldrig i kyrkan.” Vilken motfråga prövar själva påståendet?', '”Vem bestämmer vad som är riktigt?”',
    [['”Hur ofta går du i kyrkan själv?”','Handlar det om påståendet, eller om den som säger det?'],['”Vilken kyrka i stan menar du?”','Blir påståendet mer eller mindre rätt av svaret?']],
    ['Vilket ord i påståendet bygger allt annat på?','Personen har gjort en egen regel för vem som räknas. Hur granskar man en sådan regel?'],
    'Ordet ”riktig” döljer en regel som talaren har bestämt själv. Kristna har olika svar på vad som är viktigast. En del lyfter fram tron, andra gemenskapen eller hur man handlar.'),
  V('Forskare frågade samma 100 personer två saker (skrivet för övningen). 70 svarade ja på ”Tillhör du en religion?”. 40 svarade ja på ”Tror du på Gud?”. En sajt skriver: ”30 personer ljuger!” Vad är en bättre förklaring?', 'Frågorna mäter två olika saker.',
    [['Några av dem har svarat på fel fråga.','Går det att svara ärligt ja på den ena och nej på den andra?'],['Några bytte religion mellan frågorna.','Behöver någon ha ändrat sig för att svaren ska gå ihop?']],
    ['Vilket ord i varje fråga är viktigast?','Tänk på en person som är medlem men osäker på om Gud finns. Vad svarar den?'],
    'Den ena frågan gäller tillhörighet och den andra tro. Någon kan höra till utan att tro på en gud. Alla religioner har inte heller en gud i centrum, till exempel buddhismen.'),
  V('Tabellen visar varför tre judiska män bär kippa, en liten rund mössa. Du ser en person med kippa på bussen. Vad kan du veta?', 'Att den betyder något, men inte exakt vad',
    [['Att personen bär den hela dagen','Vem i tabellen gör inte det?'],['Att personen bär den för sin tro','Vems skäl i tabellen handlar om något annat?']],
    ['Har de tre samma skäl?','Pröva varje påstående mot alla tre raderna.'],
    'Skälen är respekt för Gud, familjen och en viss plats. Utifrån syns ingen skillnad. Samma sak gäller turban, slöja, kors och andra symboler.',
    TABELL('Varför bär du kippa? (skrivet för övningen)', ['Namn','Svar'], [['Adam','av respekt för Gud'],['Noam','för att höra ihop med min familj'],['Eli','bara i synagogan, för det är vanan där']])),
  V('Idris säger: ”Religion är något man får av sin familj.” Moa säger: ”Religion är något man väljer.” Vilket exempel stöder båda?', 'Tove växte upp i en kyrka och valde som vuxen att stanna.',
    [['Tove döptes som spädbarn, för det ville båda föräldrarna.','Vem gjorde valet i det exemplet?'],['Tove gick som vuxen med i en religion som var ny för alla i släkten.','Vad fick Tove av sin familj i det exemplet?']],
    ['Vad måste finnas med för att båda ska få rätt?','Leta efter både något från uppväxten och ett eget beslut.'],
    'Kyrkan kom från uppväxten, och beslutet att stanna var Toves. Få och välja behöver alltså inte vara motsatser. De flesta människors identitet är en blandning.'),
  V('Laget Kyrkans fotboll vill byta namn, så att fler vågar börja. En del medlemmar är oroliga att bönen före träningen försvinner. Vilket förslag tar hänsyn till båda?', 'Nytt namn, och den som vill samlas till bön före träningen.',
    [['Samma namn, och bara den som är medlem i kyrkan får vara med i laget.','Vad händer då med dem som laget vill nå?'],['Nytt namn, och ingen får tala om sin tro på träningen.','Vad var en del medlemmar oroliga för?']],
    ['Vad vill den ena gruppen, och vad vill den andra?','Pröva varje förslag två gånger: en gång för nya spelare och en gång för dem som vill be.'],
    'Förslaget öppnar laget för fler och låter bönen finnas kvar för den som vill. De andra förslagen löser bara den ena gruppens problem. En gemenskap kan rymma människor med olika tro när praktiken är frivillig.'),
  V('En arbetsplats vill att alla skriver sin religion på namnskylten. Syftet är att visa mångfald, alltså att många olika människor arbetar där. Vilket argument emot bygger på rätten till sin egen identitet?', 'Var och en ska själv få välja vad som ska synas.',
    [['Kunderna läser ändå sällan vad som står på skyltarna.','Handlar det om den anställdas rätt, eller om nyttan?'],['De flesta som arbetar där har redan samma religion.','Spelar det någon roll för rätten att låta bli?']],
    ['Vilket argument utgår från den som bär skylten?','Skilj på om skyltarna är till nytta och om någon har rätt att kräva dem.'],
    'Religion är något man får berätta om eller hålla för sig själv. Syftet kan vara gott, men tvånget tar bort valet. Mångfald kan visas på sätt där alla själva bestämmer.')
];

omrade({ arskurs:8, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak8-religion-och-identitet', spar:1, uppgift:L1[2] }, { del:'religion-ak8-religion-och-identitet', spar:1, uppgift:L1[6] },
    { del:'religion-ak8-religion-och-identitet', spar:2, uppgift:L2[2] }, { del:'religion-ak8-religion-och-identitet', spar:2, uppgift:L2[7] },
    { del:'religion-ak8-religion-och-identitet', spar:3, uppgift:L3[4] }, { del:'religion-ak8-religion-och-identitet', spar:3, uppgift:L3[6] }
  ],
  delar:{
    'religion-ak8-religion-och-identitet': {
      titel:'Religion och identitet',
      forklaring:[
        '[[Identitet]] är vem man är och känner sig vara. Den har många delar: familj, språk, vänner, intressen och arbete. En religion eller en annan [[livsåskådning]] kan vara en stor, en liten eller ingen del.',
        'Religion kan synas på tre sätt. [[Tro]] är det man är övertygad om. [[Praktik]] är det man gör, till exempel ber eller firar högtider. [[Tillhörighet]] är att vara en del av en gemenskap. En person kan ha en av delarna utan de andra.',
        'Två personer med samma religion kan leva mycket olika. Det kan bero på riktning, land, familj, ålder och egna val. Synen på religion kan också ändras under livet.',
        'Ibland gissar andra vad någon tror, till exempel utifrån namn eller kläder. Då [[tillskriver|tillskriva]] de personen något. Det kan bli en [[fördom]]. Personen själv vet bäst. Ingen måste berätta om sin tro, och ingen variant är mer äkta än en annan.'
      ],
      exempel:{ titel:'Exempel: Så beskriver du en person utan att gissa', steg:[
        'Leif hjälper till på kyrkans loppis varje vår och känner alla som arbetar där. Leif är osäker på om Gud finns.',
        'Fråga först: Gör Leif något? Ja, hjälper till på loppisen. Känner Leif gemenskap? Ja, det verkar så.',
        'Fråga sedan: Tror Leif? Leif är osäker. Skriv det, och gissa inte mer.',
        'Skriv försiktigt: ”Leif har en tillhörighet till kyrkan men är osäker i sin tro.” Då har du bara skrivit det du vet.'] },
      ord:{ 'identitet':'Vem man är och känner sig vara. Också hur andra ser på en.', 'livsåskådning':'Ett sätt att se på livet och på vad som är viktigt, med eller utan religion.', 'tro':'Det man är övertygad om, till exempel att Gud finns.', 'praktik':'Det man gör i sin religion, till exempel ber, fastar eller firar.',
        'tillhörighet':'Att vara och känna sig som en del av en gemenskap.', 'tillskriva':'Att bestämma åt någon annan vad den är eller tycker.', 'fördom':'En åsikt om en person eller grupp som man har bestämt i förväg.', 'församling':'En grupp som möts för sin religion, till exempel i en kyrka.', 'humanist':'Person med en livsåskådning utan gud, där människors lika värde är viktigt.',
        'sikh':'Person som följer sikhismen, en religion från Punjab, som i dag ligger i Indien och Pakistan.', 'turban':'Ett långt tyg som lindas runt huvudet. Många sikher bär turban.', 'frikyrka':'Kristen kyrka som aldrig har hört till staten.', 'kippa':'En liten rund mössa som en del judar bär.', 'halal':'Det som är tillåtet i islam, till exempel viss mat.', 'kosher':'Mat som följer judiska regler.', 'mångfald':'Att många olika människor eller sätt att leva finns tillsammans.', 'värdering':'Något man tycker är viktigt eller rätt.' },
      antal:8, spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{
        uppgift:'En tidning ska göra ett reportage om Mikaela, 15 år, som är kristen. Redaktören vill ha rubriken ”Så lever en kristen tonåring”. Skriv ett mejl till redaktören. Förklara vad som är problemet med rubriken och föreslå en bättre. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför en person inte kan stå för en hel grupp.','Jag använder minst två av orden tro, praktik och tillhörighet.','Jag föreslår en ny rubrik och säger varför den är bättre.','Jag har skrivit 6–8 meningar.'],
        exempel:'Rubriken låter som om alla … Mikaela kan ha en stark …, medan någon annan …',
        modell:{
          1:'Hej! Jag tycker att rubriken borde ändras. Den låter som om alla kristna tonåringar lever som Mikaela. Men en del har en stark tro och ber varje dag. Andra känner mest tillhörighet, alltså att de hör till gemenskapen. Skriv hellre ”Möt Mikaela, 15 år”. Då handlar texten om en person.',
          2:'Hej! Er rubrik lovar mer än reportaget kan hålla. Ni har träffat en person, men rubriken låter som om den gäller alla kristna tonåringar. Kristna unga kan ha olika tro, och deras praktik ser olika ut. En del ber varje kväll, och andra går bara i kyrkan på julafton. Mikaela är säkert också mycket annat än kristen. Jag föreslår rubriken ”Mikaela om tro, vänner och musik”. Den visar att det är Mikaelas egen berättelse.',
          3:'Hej! Jag har en invändning mot rubriken ”Så lever en kristen tonåring”. Den gör en enda person till bild för en stor grupp. Två kristna i samma klass kan ha helt olika tro, praktik och tillhörighet. Den ena kanske ber varje dag men saknar församling. Den andra kan sjunga i kyrkan och vara osäker på Gud. Jag föreslår: ”Mikaela, 15: Tron är en del av mig”. Då hör läsaren Mikaelas röst och förstår att andra kan svara annorlunda.' } }
    }
  }
});
})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 8: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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

const POANG = TEXT('En poäng för mycket (skriven för övningen)', 'Samis lag har vunnit en frågetävling med en enda poäng. De har redan fått pokalen.',
  'På kvällen läser Sami protokollet, alltså listan med poängen. En fråga har räknats två gånger. Egentligen vann det andra laget.',
  'Tre tankar går runt i huvudet på Sami:', '”I reglerna står att fel ska anmälas.”', '”Det andra laget får inte priset som det har vunnit.”', '”En ärlig person säger till, också när det kostar något.”');
const ORK = TEXT('Den vissna orkidén (skriven för övningen)', 'Vera har lovat att vattna grannen Gunnars orkidé i två veckor. Vera har glömt det. Nu ligger alla blommor på golvet, och Gunnar kommer hem i morgon. I affären finns en orkidé som ser precis likadan ut.',
  '– Köp den nya, säger Hugo. Gunnar blir glad, och ingen tar skada.', '– Nej, man får inte lura någon, säger Siri. Det gäller även om det aldrig märks.',
  '– Jag undrar vad en granne som man kan lita på skulle göra, säger Vera.', 'Nästa dag ringer Vera på hos Gunnar med två krukor.',
  '– Jag glömde att vattna. Förlåt. Jag har köpt en ny, om du vill ha den.', 'Gunnar tittar på den gamla orkidén.', '– Den här brukar blomma om igen, säger Gunnar. Men den får gärna sällskap.');
const ROLL = TEXT('Rollen (skriven för övningen)', 'Moa leder en teatergrupp för unga och har lovat Adil huvudrollen. Adil har övat i tre veckor. Då börjar Wilma i gruppen. När Wilma sjunger blir det helt tyst i rummet.',
  'Pjäsen ska ge pengar till en ny scen för hela gruppen. Ledarna samlas i köket.', '– Ge Wilma rollen, säger Pontus. Då kommer fler, och alla får en scen.', '– Vi har lovat, säger Yasmin. Ett löfte är ett löfte.',
  '– Jag vill vara en rättvis ledare, säger Moa. Men jag vet inte vad det betyder här.', 'Det blir tyst en stund.', '– Har någon pratat med Adil? säger Pontus till sist.');

const E1 = [
  V('Dygdetik handlar om vilka goda egenskaper en människa visar. Vilken av Samis tankar hör till dygdetiken?', '”En ärlig person säger till, också när det kostar något.”',
    [['”Det andra laget får inte priset som det har vunnit.”','Handlar tanken om en egenskap, eller om vad som händer andra?'],['”I reglerna står att fel ska anmälas.”','Handlar tanken om en egenskap, eller om en regel?']],
    ['Vilken tanke beskriver hur en människa är?','Leta efter ett ord för en god egenskap.'],
    'Ärlighet är en dygd, alltså en god egenskap. Regeln hör till pliktetiken, och det andra lagets pris är en följd. Alla tre tankarna pekar här åt samma håll.', POANG),
  V('Konsekvensetik handlar om vad en handling leder till. Vilken av Samis tankar hör dit?', '”Det andra laget får inte priset som det har vunnit.”',
    [['”En ärlig person säger till, också när det kostar något.”','Handlar tanken om vad som händer, eller om vem man vill vara?'],['”I reglerna står att fel ska anmälas.”','Skulle regeln gälla även om ingen drabbades?']],
    ['Vilken tanke beskriver något som händer någon annan?','Tänk framåt i tiden. Vad blir resultatet om Sami är tyst?'],
    'Tanken handlar om en följd för det andra laget. En konsekvensetiker försöker räkna med alla som påverkas: båda lagen, arrangören och Sami.', POANG),
  V('Tre personer säger varför man ska lämna tillbaka en lånad bok i tid. Vem talar om vilken sorts person man vill vara?', 'Cleo: ”Jag vill vara någon man kan lita på.”',
    [['Ali: ”Andra står i kö för att läsa boken.”','Talar Ali om sig själv, eller om vad som händer andra?'],['Bea: ”Man ska följa tiden som står på kvittot.”','Talar Bea om en egenskap, eller om en regel?']],
    ['Vems skäl innehåller en god egenskap?','Fråga om varje person: följd, regel eller egenskap?'],
    'Cleo vill vara pålitlig. Det är en dygd. Ali tänker på följder och Bea på en regel. Alla tre lämnar tillbaka boken, men av olika skäl.'),
  T('”Behandla andra som du själv vill bli behandlad.” Den tanken finns i många religioner och livsåskådningar. Vad kallas den? Den … regeln.', 'gyllene', ['gyllne','den gyllene','gyllene regeln','den gyllene regeln','guldregeln','gyllende'],
    [['silver','Nära. Vilken metall brukar stå för det mest värdefulla?'],['pliktetik','Pliktetik är en hel modell. Vad kallas just den här regeln?']],
    ['Vilken färg brukar något mycket värdefullt ha?','Ordet kommer från en ädel metall och börjar på G.'],
    'Den kallas den gyllene regeln. Den finns i olika former i bland annat judendomen, kristendomen, islam, buddhismen och hinduismen. Också många humanister använder den.', 'Ordet betyder ungefär ”gjord av guld”. Vilket ord är det?'),
  V('Filosofen Aristoteles menade att en dygd ofta ligger mellan för lite och för mycket. Den som är snål ger för lite. Den som slösar ger för mycket. Vilken dygd ligger mellan dem?', 'Generositet',
    [['Förmögenhet','Är det en egenskap, eller något man har?'],['Uthållighet','Handlar uthållighet om att ge, eller om att orka länge?']],
    ['Vad kallas det att gärna ge lagom mycket?','Dygden ska handla om att ge.'],
    'Generositet är att ge gärna och klokt. På samma sätt ligger mod mellan feghet och dumdristighet, alltså att ta onödiga risker. Vad som är lagom beror på situationen.'),
  O('Aristoteles menade att man får goda egenskaper genom att öva. Ordna det som händer Lo.', ['Till slut känns det naturligt för Lo att säga som det är.','Lo berättar om en spräckt kopp, fast det tar emot.','Lo gör på samma sätt nästa gång och gången därpå.'], 'BCA',
    ['Hur känns det första gången man gör något modigt?','En vana kräver flera försök. Vilken rad visar försöken?'],
    'Första gången tar det emot (B). Lo upprepar det (C), och till slut är det en vana (A). Enligt dygdetiken blir man ärlig av att handla ärligt. Det är som att öva på ett instrument.', 'Vilken rad visar första gången, och vilken visar vanan?'),
  V('En glasflaska ligger på en lekplats. Farida säger: ”Plocka upp den, annars kan någon skära sig.” Nils säger: ”Plocka upp den, för man ska inte lämna skräp.” Vad är olika?', 'Skälen de ger',
    [['Handlingen de vill se','Vad vill Farida och Nils att man ska göra?'],['Platsen de talar om','Talar de om olika lekplatser?']],
    ['Vad vill båda att någon ska göra?','Läs det som står efter kommat i båda meningarna.'],
    'Båda vill att flaskan plockas upp. Farida tänker på en följd och Nils på en regel. Modellerna ger ofta samma svar men av olika skäl.'),
  N('Ett hus ska bestämma när tvättstugan stänger. Klockan 22: 12 hushåll får bättre tider, men 3 störs. Klockan 20: 7 hushåll får bättre tider, och inget störs. Räkna som en konsekvensetiker: hushåll som får det bättre minus hushåll som störs. Hur stort är det högsta resultatet?', 9,
    [[7,'Det är resultatet för klockan 20. Vad blir det för klockan 22?'],[12,'Det är alla som får det bättre klockan 22. Vad ska dras bort?'],[15,'Du har lagt ihop. Ska de som störs räknas som något bra eller dåligt?']],
    ['Vad blir resultatet för varje tid?','Räkna ut 12 − 3 och 7 − 0. Jämför sedan.'],
    'Klockan 22 ger 12 − 3 = 9, och klockan 20 ger 7. Men räkningen säger inte hur mycket de tre störs. Därför räcker det sällan att bara räkna antal.'),
  V('I en match för sjuåringar gör ett barn sitt första mål, men bollen var ute. Alla jublar. Domaren säger: ”Målet räknas inte, för reglerna gäller lika för alla.” Vilken modell använder domaren?', 'Pliktetik',
    [['Konsekvensetik','Talar domaren om hur barnen kommer att må?'],['Dygdetik','Talar domaren om egenskaper hos en bra människa?']],
    ['Vad stöder domaren sitt beslut på?','Skilj på följder, regler och egenskaper.'],
    'Domaren utgår från en regel som gäller oavsett känslor. Det är pliktetik. En konsekvensetiker hade kanske frågat vad som händer med spelglädjen och med det andra laget.')
];
const E2 = [
  V('Hugo tänker på följder. Vad har Hugo glömt att räkna med?', 'Att Gunnar kan upptäcka bytet',
    [['Att man inte får lura någon','Är det en följd, eller en regel?'],['Att Vera bör vara pålitlig','Är det en följd, eller en egenskap?']],
    ['Vad säger Hugo att det blir för resultat?','Svaret ska vara något som kan hända, inte en regel eller en egenskap.'],
    'Hugo räknar bara med det som går bra. Upptäcker Gunnar bytet kan det skada förtroendet mer än en vissen blomma. En konsekvensetiker behöver räkna med det också.', ORK),
  V('Veras lösning passar ihop med flera modeller. Varför?', 'Vera är ärlig och gör samtidigt skadan mindre.',
    [['Vera följer Hugos råd men väntar en dag.','Vad ville Hugo att Gunnar skulle få veta?'],['Vera låter Gunnar avgöra vem som hade rätt.','Får Gunnar höra något om samtalet?']],
    ['Vad säger Vera, och vad har Vera med sig?','Pröva lösningen mot regeln, mot följden och mot egenskapen.'],
    'Vera ljuger inte, och det passar Siris regel. Gunnar får en ny blomma, vilket är en god följd. Att våga berätta visar mod och ärlighet. En tredje väg kan ibland förena modellerna.', ORK),
  V('Tabellen visar gyllene regeln i tre traditioner, med enkla ord. Vad ber den kristna formen om, som de två andra inte säger rakt ut?', 'Att göra gott, inte bara låta bli att skada',
    [['Att inte utsätta andra för sådant man själv ogillar','I vilka rader står det?'],['Att först få något gott av den andra','Säger någon rad att den andra måste börja?']],
    ['Vilka rader innehåller ordet ”inte”?','Jämför: vad räcker det att låta bli, och vad måste man göra?'],
    'Två av formerna säger vad man ska låta bli. Den tredje säger vad man ska göra. Tanken är nära släkt i alla tre. Liknande ord finns i islam, buddhismen, hinduismen och humanismen.',
    TABELL('Gyllene regeln', ['Tradition','Med enkla ord'], [['Judendom','Gör inte mot andra det du själv avskyr.'],['Kristendom','Gör mot andra det du vill att de ska göra mot dig.'],['Konfucianism','Gör inte mot andra det du inte vill själv.']])),
  V('Elis har råkat repa grannens cykel. Grannen frågar syskonet Sam om Sam vet något. Sam vill säga som det är men vill också stå på Elis sida. Vilka två dygder krockar?', 'Ärlighet och lojalitet',
    [['Mod och generositet','Handlar det om att ge bort något?'],['Tålamod och rättvisa','Handlar det om att vänta?']],
    ['Vilka två saker vill Sam?','Att säga som det är och att stå på någons sida. Vilka egenskaper är det?'],
    'Dygder kan dra åt olika håll. En klok lösning är att Sam ber Elis att själv berätta. Då kan Sam vara ärlig utan att svika. Dygdetiken kallar det att använda sitt omdöme.'),
  O('En förening ska välja kassör, den som sköter pengarna. Ordna meningarna till ett resonemang. Börja med vad uppdraget är.', ['Alltså passar Malin för uppdraget.','En kassör tar hand om andras pengar.','Därför behöver en kassör vara ärlig.','Just den egenskapen har Malin visat i många år.'], 'BCDA',
    ['Vilken mening beskriver uppdraget, och vilken är slutsatsen?','”Just den egenskapen” måste syfta på en egenskap som redan är nämnd.'],
    'Uppdraget (B) kräver en dygd (C). Malin har den (D), och därför passar Malin (A). Resonemanget utgår från egenskaper, som i dygdetiken.', 'Vad syftar ”just den egenskapen” på?'),
  V('Vid ett möte vill både Nour och Pelle vara modiga. Nour säger emot direkt. Pelle väntar och pratar med ordföranden efteråt. Båda tycker att de var modiga. Vilken svaghet hos dygdetiken visar det?', 'Den säger inte alltid exakt vad man ska göra.',
    [['Den bryr sig inte om vad som är gott hos människor.','Vad är det Nour och Pelle båda försöker vara?'],['Den räknar bara med hur många som blir nöjda.','Vilken annan modell är det som räknar så?']],
    ['Har Nour och Pelle samma mål?','De har samma dygd men gör olika. Vad saknas då i modellen?'],
    '”Var modig” kan betyda olika saker i samma situation. Dygdetiken kräver därför omdöme. Styrkan är att den ser till hela människan, inte bara till en enda handling.'),
  V('Selma säger: ”Vi ska bjuda in den nya grannen till gårdsfesten, för då blir stämningen bättre.” Hur låter samma åsikt med ett pliktetiskt skäl?', '”Vi ska bjuda in, för alla på gården ska få vara med.”',
    [['”Vi ska bjuda in, för då kommer det ännu fler gäster.”','Är det en regel, eller en följd?'],['”Vi ska bjuda in, för vi vill vara gästfria människor.”','Är det en regel, eller en egenskap?']],
    ['Vilket skäl låter som en regel?','En regel gäller oavsett hur festen blir. Vilket svar gör det?'],
    'Att alla ska få vara med är en regel. Fler gäster är en följd, och gästfrihet är en dygd. Åsikten är densamma i alla tre, men skälet byts ut.'),
  N('En klubb måste stänga en kväll i veckan. Tisdag: 24 personer förlorar 1 timme var. Torsdag: 9 personer förlorar 4 timmar var. Hur många timmar mindre går förlorade sammanlagt om klubben stänger på tisdagar?', 12,
    [[36,'Det är timmarna på torsdagen. Hur många är det på tisdagen?'],[15,'Du har jämfört antalet personer. Hur många timmar förlorar de?'],[60,'Du har lagt ihop dagarna. Vad ska du göra när du jämför?']],
    ['Hur många timmar förlorar varje grupp tillsammans?','Räkna personer gånger timmar för varje dag. Jämför sedan.'],
    '24 · 1 = 24 och 9 · 4 = 36. Skillnaden är 12 timmar. Tisdag drabbar fler personer men var och en mindre. En konsekvensetiker behöver tänka på båda sakerna.'),
  V('Det är torka, och Elton funderar på att vattna sin odling hela natten. Elton har frågat två saker: ”Vilken regel gäller i föreningen?” och ”Vad gör en ansvarsfull odlare?” Vilken fråga saknas för att alla tre modellerna ska vara med?', '”Hur påverkas de andra av att jag vattnar?”',
    [['”Får man vattna på natten enligt föreningens regler?”','Vilken av frågorna har Elton redan ställt om regler?'],['”Hur är man en granne som visar omtanke?”','Vilken av frågorna har Elton redan ställt om egenskaper?']],
    ['Vilken modell hör varje fråga till?','En fråga gäller en regel och en gäller en egenskap. Vad brukar den tredje modellen titta på?'],
    'Regeln hör till pliktetiken och ansvarsfull till dygdetiken. Konsekvensetikens fråga om följder saknas. Vattnet kan ta slut för andra. Med alla tre frågorna blir beslutet mer genomtänkt.')
];
const E3 = [
  V('Pontus använder följder för att Wilma ska få rollen. Hur kan man använda följder för att Adil ska ha den kvar?', '”Om vi bryter löften kan fler sluta lita på oss.”',
    [['”Ett löfte ska hållas, vad som än händer.”','Handlar det om en följd, eller om en plikt?'],['”En pålitlig ledare står för sitt ord.”','Handlar det om en följd, eller om en egenskap?']],
    ['Alla tre svaren stöder Adil. Vilket av dem beskriver något som kan hända?','Skilj på regel, egenskap och följd. Vilket svar pekar framåt i tiden?'],
    'Samma modell kan stödja båda sidor. Det beror på vilka följder man räknar med och hur långt fram man tänker. Därför är en konsekvensetiker inte alltid på Pontus sida.', ROLL),
  V('Varför är den sista frågan från Pontus viktig för alla tre modellerna?', 'Adil kan ge en upplysning som ändrar läget.',
    [['Adil har bestämmanderätt över alla roller.','Vem leder gruppen, enligt texten?'],['Adil har redan gått med på att lämna rollen.','Vet ledarna vad Adil tycker?']],
    ['Vad vet ledarna om vad Adil själv vill?','Tänk på vad som händer med löftet om Adil hellre vill dela på rollen.'],
    'Ledarna talar om Adil men inte med Adil. Kanske vill Adil dela på rollen eller spela en annan. Då ändras både löftet och följderna. Bra resonemang behöver rätt upplysningar.', ROLL),
  V('Nikita tycker om raka besked och säger till Elin: ”Din teckning är sned.” Elin blir ledsen. Nikita säger: ”Men så vill jag själv bli behandlad!” Vad behöver Nikita lägga till i den gyllene regeln?', 'Att tänka på vad Elin vill ha',
    [['Att alltid säga exakt samma sak till alla','Fungerade det för Elin?'],['Att aldrig säga något om andras teckningar','Är det omöjligt att ge ett bra råd?']],
    ['Vill Nikita och Elin ha samma sak?','Regeln utgår från en själv. Vem mer behöver finnas med i tanken?'],
    'Människor vill bli behandlade på olika sätt. Den gyllene regeln fungerar bäst om man försöker se det från den andras håll. Nikita kunde ha frågat: ”Vill du ha tips?”'),
  V('Ett bibliotek funderar på att ta bort avgiften för sena böcker. Tabellen visar tre argument. Vilka två pekar åt samma håll?', 'Konsekvensetikens och dygdetikens',
    [['Konsekvensetikens och pliktetikens','Vad vill pliktargumentet: ha kvar avgiften eller ta bort den?'],['Pliktetikens och dygdetikens','Vad vill pliktargumentet, och vad vill dygdargumentet?']],
    ['Vad vill varje argument: ta bort avgiften eller ha den kvar?','Skriv ”ta bort” eller ”ha kvar” efter varje rad.'],
    'Fler läsare och generositet talar för att ta bort avgiften. Pliktargumentet talar för att ha den kvar. Med andra argument hade modellerna kunnat peka åt andra håll.',
    TABELL('Avgiften på biblioteket', ['Modell','Argument'], [['Konsekvens','Utan avgift vågar fler låna igen.'],['Plikt','Den som bryter sitt löfte ska betala.'],['Dygd','Ett generöst bibliotek har tålamod.']])),
  V('En simmare blir trött långt ut. Badvakten Kim simmar dit och hjälper. Tage, som nyss har lärt sig simma, ropar på hjälp och kastar ut en livboj. Aristoteles menade att rätt handling beror på vem man är och vad man kan. Vem visar mod?', 'Båda, för de gör det som passar deras förmåga.',
    [['Bara Kim, för mod är att ta den största risken.','Vad kallas det att ta en risk man inte klarar?'],['Bara Tage, för mod är att aldrig ta någon risk.','Vad kallas det att aldrig våga något?']],
    ['Vad hade hänt om Tage hade simmat ut?','Mod ligger mellan feghet och dumdristighet. Var ligger de två?'],
    'Kim är utbildad för att simma ut. För Tage är det modiga att larma och kasta livbojen. Mitten ligger alltså inte på samma ställe för alla.'),
  V('Theo har fått en tröja av sin faster och tycker inte om den. Theo funderar på att säga: ”Precis vad jag ville ha!” Vilken ny upplysning borde ändra svaret från en konsekvensetiker, men knappast från en pliktetiker?', 'Fastern kommer nog att märka att det inte är sant.',
    [['Fastern har själv lärt Theo att man inte ska ljuga.','Handlar det om en följd, eller om en regel?'],['Fastern tycker att Theo är en ärlig person.','Handlar det om en följd, eller om en egenskap?']],
    ['Vad behöver en konsekvensetiker veta för att räkna rätt?','Leta efter något som ändrar vad som händer sedan.'],
    'Om lögnen upptäcks blir följderna sämre, och då ändras räkningen. För pliktetikern var det fel redan innan. Theo kan i stället säga något sant: ”Tack för att du tänkte på mig.”'),
  V('Två dygdetiker är oense om en laguttagning. Den ena vill låta en trött spelare vila. Den andra vill att alla ska få lika mycket speltid. Vad förklarar bäst att de är oense?', 'De sätter olika dygder främst.',
    [['De räknar olika många vinster.','Talar någon av dem om att vinna?'],['De följer olika regelböcker.','Nämner någon av dem en regel?']],
    ['Vilken god egenskap visar var och en av dem?','Den ena tänker på omtanke. Vad tänker den andra på?'],
    'Den ena lyfter fram omtanke och den andra rättvisa. Båda är dygder. Att använda samma modell betyder alltså inte att man får samma svar.'),
  V('Många buddhister följer regeln att inte ljuga. De övar sig också i medkänsla och tänker på hur handlingar påverkar andra. Vilka modeller liknar det?', 'Alla tre modellerna',
    [['Bara pliktetiken','Vilken del handlar om regler? Vilka delar blir över?'],['Bara dygdetiken','Vilken del handlar om en egenskap? Vilka delar blir över?']],
    ['Hur många olika sorters skäl finns i texten?','Dela upp texten i tre delar: regel, egenskap och påverkan.'],
    'Regeln liknar plikt, medkänsla är en dygd, och påverkan är en följd. Religioner och livsåskådningar blandar ofta skälen. Modellerna är verktyg för att sortera dem.'),
  V('En robotgräsklippare ska programmeras. Ingenjör A vill ha regeln: ”Stanna alltid när något rör sig.” Ingenjör B vill att den räknar ut vad som ger minst skada. Vilken styrka har förslaget från A?', 'Man vet i förväg vad den kommer att göra.',
    [['Den väger in alla följder innan den stannar.','Vems förslag handlar om att räkna på följder?'],['Den anpassar sig efter varje ny situation.','Gör en regel med ordet ”alltid” det?']],
    ['Vad är alltid likadant i förslaget från A?','Tänk på en igelkott, ett löv och en boll. Vad gör klipparen varje gång?'],
    'En fast regel är förutsägbar, och det är en styrka hos pliktetiken. Svagheten är att klipparen stannar för ett löv också. Förslaget från B är smidigare men kan räkna fel.')
];

omrade({ arskurs:8, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak8-etiska-dilemman', spar:1, uppgift:E1[2] }, { del:'religion-ak8-etiska-dilemman', spar:1, uppgift:E1[6] },
    { del:'religion-ak8-etiska-dilemman', spar:2, uppgift:E2[3] }, { del:'religion-ak8-etiska-dilemman', spar:2, uppgift:E2[6] },
    { del:'religion-ak8-etiska-dilemman', spar:3, uppgift:E3[3] }, { del:'religion-ak8-etiska-dilemman', spar:3, uppgift:E3[5] }
  ],
  delar:{
    'religion-ak8-etiska-dilemman': {
      titel:'Etiska dilemman',
      forklaring:[
        'I ett [[dilemma]] har varje val en nackdel. Då kan man pröva flera sätt att tänka. [[Konsekvensetik]] frågar: Vad leder till det bästa för alla som berörs? [[Pliktetik]] frågar: Vilken regel eller plikt gäller?',
        '[[Dygdetik]] frågar: Hur handlar en god människa? En [[dygd]] är en god egenskap, till exempel ärlighet, mod eller omtanke. Filosofen Aristoteles menade att en dygd ofta ligger mellan för lite och för mycket. Man blir god genom att öva.',
        '[[Gyllene regeln]] säger att man ska behandla andra som man själv vill bli behandlad. Den finns i flera religioner och livsåskådningar.',
        'Modellerna kan ge samma svar av olika skäl eller helt olika svar. Åsikten har inget facit, men skälen kan vara mer eller mindre genomtänkta. Om någon far illa är det inte ett dilemma att lösa själv. Då berättar man för en vuxen.'
      ],
      exempel:{ titel:'Exempel: Tre frågor om samma val', steg:[
        'Ebbes vän ska sluta i bandet men ber Ebbe att inte berätta det än. I morgon ska bandet betala en resa för alla.',
        'Konsekvensetik: Vad händer? Om Ebbe är tyst betalar bandet för en plats som ingen använder.',
        'Pliktetik: Vilken regel gäller? Ett löfte ska hållas.',
        'Dygdetik: Hur handlar en modig vän? Den säger till vännen att bandet behöver få veta.',
        'Jämför: Här drar följderna och löftet åt olika håll. Ofta pekar modellerna åt samma håll men av olika skäl.'] },
      ord:{ 'dilemma':'Ett val där alla alternativ har nackdelar.', 'konsekvensetik':'Att bedöma en handling efter vad den leder till.', 'pliktetik':'Att bedöma en handling efter regler och plikter.', 'dygdetik':'Att fråga vad en god människa skulle göra.', 'dygd':'En god egenskap, till exempel ärlighet, mod eller rättvisa.',
        'gyllene regeln':'Behandla andra som du själv vill bli behandlad.', 'plikt':'Något man är skyldig att göra.', 'omdöme':'Förmågan att avgöra vad som är klokt i en viss situation.', 'lojalitet':'Att stå på någons sida.', 'generositet':'Att gärna ge och dela med sig.', 'dumdristighet':'Att ta risker utan att tänka efter.', 
        'konfucianism':'En tradition från Kina som bygger på läraren Konfucius tankar.', 'resonemang':'Tankar i ordning, med skäl för och emot.' },
      antal:8, spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'En granne har betalat Isak för två timmars gräsklippning och sedan rest bort. Isak blir klar på en timme. Ska Isak säga till? Visa hur två av modellerna konsekvensetik, pliktetik och dygdetik kan resonera, och jämför dem. Skriv 6–8 meningar.',
        checklista:['Jag använder två av modellerna och säger vad de frågar efter.','Jag ger ett skäl som passar varje modell.','Jag jämför: ger modellerna samma svar eller olika?','Jag har skrivit 6–8 meningar.'],
        exempel:'Konsekvensetiken frågar … Då kan man tänka att Isak … Pliktetiken frågar i stället …',
        modell:{
          1:'Konsekvensetiken frågar vad som händer sedan. Om Isak säger till kan grannen lita på Isak nästa gång. Det är en bra följd för båda. Pliktetiken frågar vilken regel som gäller. Man ska inte ta betalt för arbete som man inte har gjort. Båda modellerna säger att Isak ska berätta, men skälen är olika.',
          2:'Konsekvensetiken frågar vad som blir bäst för alla som berörs. Om Isak är tyst får Isak behålla pengarna, men förtroendet kan försvinna om det kommer fram. Dygdetiken frågar hur en god människa handlar. En ärlig person berättar att arbetet gick fortare. Den kan också vara generös och erbjuda sig att rensa ogräs den andra timmen. Modellerna pekar åt samma håll här. Skillnaden är att den ena räknar följder och den andra tänker på egenskaper.',
          3:'Pliktetiken frågar vilken plikt Isak har. Gällde avtalet två timmar ska Isak arbeta så länge eller säga till. Men avtalet kan också förstås som att gräsmattan skulle bli klippt. Då har Isak gjort sin plikt. Dygdetiken frågar i stället vad en ärlig människa gör när ingen annan ser det. Den berättar. Pliktetikens svar beror alltså på hur man tolkar avtalet. Dygdetiken är tydligare just här.' } }
    }
  }
});
})();
/* === SLUT: etik-och-livsfragor === */
