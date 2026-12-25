/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: imperialism-och-varldskrig-cirka-1850-1950 === */
/* Historia åk 9: Imperialism och världskrig */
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

const HEDI = TEXT('Hédi Fried berättar',
  'Hédi Fried föddes 1924 i en judisk familj i staden Sighet i Rumänien. Hon växte upp med sina föräldrar och en yngre syster. Våren 1944 förde nazisterna och deras medhjälpare bort familjen till ett läger. Hédi Fried och systern överlevde. De kom till Sverige sommaren 1945.',
  'Hédi Fried blev psykolog. I mer än trettio år besökte hon svenska skolor och berättade om det hon hade varit med om. Eleverna fick fråga om vad som helst. Till sist samlade hon många av frågorna och svaren i en bok. Hon dog 2022, 98 år gammal.');
const ARKIV = TEXT('Arkivet i mjölkkannorna',
  'År 1940 stängde nazisterna in hundratusentals judar i ett getto i Warszawa i Polen. Ett getto var ett avspärrat område. En av de instängda var historikern Emanuel Ringelblum. Han förstod att nazisterna själva skulle berätta sin egen bild av det som hände.',
  'Därför startade han en hemlig grupp. Där fanns lärare, författare, studenter och sekreterare. De samlade dagböcker, teckningar, affischer, dikter och matkort. De bad människor skriva om sin vardag, om skolan, om arbetet och om motståndet.',
  'När faran ökade lade gruppen papperen i metallådor och mjölkkannor. De grävde ner dem i tre omgångar. Nästan ingen i gruppen överlevde, för nazisterna mördade dem.',
  'Efter kriget letade överlevande efter arkivet. En del hittades 1946 och en annan 1950. Den tredje delen är fortfarande borta. I dag använder forskare i hela världen papperen.');

const S1 = [
  V('Före 1933 var judar i Tyskland till exempel lärare, musiker, läkare och affärsägare. En del var religiösa och andra inte. Varför börjar många museer om Förintelsen med den tiden?', 'Då möter besökaren människor med egna liv, inte bara förföljelsen.',
    [['Då ser besökaren att andra världskriget började redan före 1933.','Vilket år började kriget? Vad hände år 1933?'],['Då ser besökaren hur Tyskland styrdes när kriget var slut.','När slutade kriget? Ligger 1933 före eller efter?']],
    ['Vad får man veta om en person som bara beskrivs som förföljd?','Tänk på yrken, familjer och vänner. Vad visar de om människorna?'],
    'De som nazisterna förföljde hade vanliga liv. De var grannar, kollegor och klasskamrater. När man börjar där blir det tydligt vad nazisterna tog ifrån dem. Omkring en halv miljon judar bodde i Tyskland 1933, mindre än en av hundra invånare.'),
  O('Ordna händelserna från den första till den sista.', ['En ny lag tar ifrån judar i Tyskland deras medborgarskap.','De allierade besegrar Tyskland, och kriget i Europa är slut.','Hitler och nazisterna får makten i Tyskland.','Tyskland anfaller Polen, och andra världskriget börjar.'], 'CADB',
    ['Kunde nazisterna införa lagar innan de hade makten?','Förföljelsen började i fredstid. Vilka två händelser ligger före kriget?'],
    'Nazisterna fick makten i januari 1933 (C). Nürnberglagarna kom 1935 (A). Tyskland anföll Polen den 1 september 1939 (D), och kriget i Europa slutade i maj 1945 (B). Nazisterna förföljde alltså judar i flera år innan kriget började.', 'Vad måste nazisterna ha innan de kan skriva lagar? Och vad hände före kriget?'),
  V('År 1935 bestämde nazisterna att judar inte längre var medborgare i Tyskland. Vad visar det om hur förföljelsen gick till?', 'Staten använde lagar för att ta ifrån judar rättigheter.',
    [['Staten följde en lag som hade funnits sedan före 1933.','Vem hade makten 1935? När fick de den?'],['Staten började med sådana lagar först när kriget kom.','Vilket år började kriget? Jämför med året i frågan.']],
    ['Vem bestämmer vilka lagar som gäller i ett land?','Vad får en medborgare göra, till exempel vid ett val? Vad händer när staten tar bort den rätten?'],
    'Den som inte räknas som medborgare får svagare skydd. Lagarna förbjöd också judar att gifta sig med icke-judar. Det var alltså staten som tog ifrån människor deras rättigheter, med hjälp av lagar och tjänstemän.'),
  T('En person berättar i en domstol eller i en intervju. Det handlar om något som personen själv har varit med om. Vad kallas berättelsen? Skriv ett ord.', 'vittnesmål', ['vittnesmålet','ett vittnesmål','vittnesmålen','vittnesberättelse','vittnesbörd'],
    [['vittne','Det är personen. Vad kallas det som personen berättar?'],['bevis','Berättelsen kan bli ett bevis. Vilket ord visar att den kommer från någon som själv var där?']],
    ['Vad kallas den som har sett något hända?','Ordet är sammansatt. Den första delen handlar om personen som såg.'],
    'Det kallas vittnesmål. Tusentals överlevande har berättat om Förintelsen i böcker, domstolar och inspelningar. Tillsammans med dokument och fynd på platserna gör de att vi vet mycket om vad nazisterna gjorde.', 'Vilket ord finns för en person som har sett något? Bygg vidare på det.'),
  N('Hösten 1943 flydde många från Danmark till Sverige i båtar. Omkring 7 200 av dem var judar. Omkring 680 var deras familjemedlemmar som inte var judar (källa: USHMM). Ungefär hur många personer räddades till Sverige?', 7880,
    [[6520,'Du har räknat ut skillnaden. Alla kom fram till Sverige. Hur räknar man då?'],[7200,'Det är en av grupperna. Vilka fler kom med båtarna?'],[14000,'Kontrollera hundratalen. Vad är 680 skrivet under 7 200?']],
    ['Vilka två grupper flydde i båtarna?','Lägg ihop de två talen.'],
    '7 200 + 680 = 7 880 personer. Fiskare och många andra danskar hjälpte till. Sverige öppnade gränsen för dem. De flesta judar i Danmark överlevde därför kriget.'),
  V('I september 1943 fick den tyske diplomaten Georg Duckwitz veta att nazisterna tänkte gripa judarna i Danmark. Han varnade danskarna i hemlighet. Vad visar det?', 'Även en person som arbetade för Tyskland kunde välja att hjälpa.',
    [['Fiskarna i Sverige fick veta planen före alla andra.','Vem fick veta planen först, enligt frågan? Vem berättade för danskarna?'],['Varningen kom fram först när båtarna redan hade nått Sverige.','Vad kom först: varningen eller flykten? Varför behövdes varningen?']],
    ['Vem arbetade Duckwitz för?','Vad kunde Duckwitz ha gjort i stället? Vad riskerade han?'],
    'Duckwitz hade kunnat vara tyst. Han valde att varna, trots att det var farligt för honom. Tack vare varningen hann många gömma sig. Människor med olika uppgifter gjorde olika val, och valen fick stor betydelse.'),
  V('Den 2 augusti är minnesdag för folkmordet på romer. Varför finns det en särskild dag för det?', 'Nazisterna mördade också romer, och det dröjde länge innan stater erkände det.',
    [['Kriget i Europa slutade den 2 augusti, och då slutade också förföljelsen av romer.','Vilken månad 1945 slutade kriget i Europa? Vad är det man minns den här dagen?'],['FN bestämde den 2 augusti att alla folk i världen har samma rättigheter.','Handlar dagen om ett beslut i FN eller om något som nazisterna gjorde?']],
    ['Vad gjorde nazisterna mot romer?','Fundera på varför en händelse behöver en egen dag. Vad händer med det som ingen talar om?'],
    'Nazisterna och deras medhjälpare mördade en stor del av Europas romer. Den västtyska regeringen erkände det som folkmord först 1982. Nazisterna förföljde också personer med funktionsnedsättning, homosexuella, politiska motståndare och Jehovas vittnen.'),
  V('En historiker har hittat en tysk lag från 1935, tryckt i statens egen tidning. Vilken fråga kan lagen svara på?', 'Vad förbjöd staten för människor?',
    [['Hur upplevde familjerna lagen?','Vem skrev lagen? Vilken sorts källa berättar om känslor och vardag?'],['Vad sade grannarna till varandra?','Skriver man ner grannars samtal i en lag? Var skulle man kunna hitta dem?']],
    ['Vem har skrivit källan, och varför?','Vad står det i en lag? Vad står det inte?'],
    'Lagen visar vad de som styrde bestämde. Den visar inte hur det var att leva med den. För det behövs andra källor, till exempel dagböcker, brev och intervjuer. Olika källor svarar på olika frågor.'),
  V('Läs texten. Vad gör Hédi Frieds berättelse till en viktig källa?', 'Hon berättar om sådant som hon själv har varit med om.',
    [['Hon berättar om sådant som hon har läst i skolböcker.','Vad står det att hon själv var med om våren 1944?'],['Hon berättar om hela kriget i alla länder i Europa.','Kan en enda person ha sett allt? Vad är det hon vet mest om?']],
    ['Vad står det att hon berättade om i skolorna?','Jämför med en person som är född 1990 och har läst om kriget. Vad skiljer dem åt?'],
    'Hédi Fried var där själv. Därför kan hon svara på frågor som inget dokument svarar på, till exempel hur det kändes. En enda berättelse visar en del av det som hände. Historiker lägger ihop många berättelser med andra källor.', HEDI)
];
const S2 = [
  V('Nazisterna införde förbud och lagar mot judar under flera år, ett steg i taget. Hur kan det ha påverkat människor som inte själva var förföljda?', 'Många vande sig, för varje steg verkade lite större än det förra.',
    [['Många reagerade starkast i slutet, för då hade stegen pågått längst.','Reagerar man oftast mer eller mindre på något som har pågått länge?'],['Många blev mer uppmärksamma, för varje steg kom som en överraskning.','Kommer det tionde förbudet lika oväntat som det första?']],
    ['Vad är det för skillnad på en stor förändring och många små?','Tänk på hur man reagerar på den första regeln och på den tionde.'],
    'Historiker menar att de många stegen är en del av förklaringen. Det som först väckte uppseende blev till slut vardag. En del höll med nazisterna. Andra var rädda för att protestera i en diktatur. Att förklara är inte att ursäkta. Därför lyfter många fram hur viktigt det är att reagera tidigt.'),
  V('I juli 1938 möttes 32 länder i Évian i Frankrike. De talade om judar som ville fly från Tyskland och Österrike. Nästan inget av länderna ville ta emot fler. Vad ledde det till?', 'Många som ville fly hade ingenstans att ta vägen.',
    [['Många som ville fly fick komma till Frankrike.','Vad svarade nästan alla länder? Var Frankrike ett av dem som sade ja?'],['Många som ville fly kunde resa först när kriget började.','Blev det enklare att lämna landet när kriget började? Vad svarade länderna 1938?']],
    ['Vad behöver den som flyr för att kunna lämna sitt land?','Länderna höll sina gränser stängda. Vad händer då med dem som vill resa?'],
    'Ländernas nej gjorde att många blev kvar. Bara Dominikanska republiken erbjöd sig att ta emot fler. Ansvaret för förföljelsen låg hos nazisterna. Men andra länders beslut påverkade hur många som kunde rädda sig.'),
  N('I slutet av 1938 började några länder rädda judiska barn. Barnen fick komma dit utan sina föräldrar. Storbritannien tog emot omkring 10 000 barn och Sverige omkring 500 (källa: Forum för levande historia). Hur många gånger så många barn som Sverige tog Storbritannien emot?', 20,
    [[9500,'Det är skillnaden i antal barn. Hur många gånger får 500 plats i 10 000?'],[2,'Kontrollera nollorna. Hur mycket är 2 · 500?'],[200,'Kontrollera nollorna. Hur mycket är 200 · 500?']],
    ['Vilket räknesätt visar hur många gånger 500 får plats i 10 000?','Dela 10 000 med 500. Du kan stryka två nollor i båda talen.'],
    '10 000 / 500 = 20 gånger så många. Storbritannien hade också fler invånare än Sverige, ungefär sju gånger så många. Skillnaden var alltså stor även då. Familjer och föreningar i båda länderna hjälpte barnen.'),
  V('Läs texten. Varför samlade gruppen också vardagliga saker, som matkort och teckningar?', 'De ville att framtiden skulle få veta sanningen från dem själva.',
    [['De ville visa hur staden hade sett ut före kriget.','När samlade gruppen papperen? Vilken tid handlar de om?'],['De ville spara saker som ägarna kunde hämta senare.','Vad trodde Ringelblum att nazisterna skulle berätta? Vad behövdes då?']],
    ['Vad trodde Ringelblum att nazisterna skulle berätta?','Leta i det första stycket. Vad skulle saknas om bara den ena sidan berättade?'],
    'Ringelblum ville att de förföljda själva skulle få berätta. Små saker visar hur människor levde, vad de åt och vad de hoppades på. Att samla dem i hemlighet var ett sätt att göra motstånd. År 1943 gjorde judar i Warszawa också väpnat uppror.', ARKIV),
  V('Tabellen visar hur Sverige handlade vid tre tillfällen. Vilken förändring visar den?', 'Sverige gick från att stänga ute många till att ta emot dem.',
    [['Sverige gick från att ta emot många till att stänga ute dem.','Läs raderna i tidsordning. Vad händer vid gränsen 1938, och vad händer 1943?'],['Sverige gjorde ungefär likadant under hela tiden.','Jämför den första raden med den sista. Är beslutet detsamma?']],
    ['Vad gjorde Sverige 1938, och vad gjorde Sverige 1943?','Skriv ett ord för varje rad: stänger eller öppnar.'],
    'År 1938 lät staten polisen stoppa många judar vid gränsen. Från slutet av 1942 ville Sverige i stället ta emot dem. Då visste fler vad nazisterna gjorde. Forskare diskuterar varför beslutet ändrades och varför det dröjde.',
    TABELL('Sverige och judar på flykt', ['År','Vad Sverige gjorde'], [['1938','Polisen stoppar många judar vid gränsen.'],['1942','Staten erbjuder judar i Norge att komma.'],['1943','Staten välkomnar alla judar från Danmark.']])),
  T('En stat eller en grupp försöker utplåna ett helt folk. År 1948 kom många av världens länder överens om att det alltid är ett brott. Vad kallas brottet? Skriv ett ord.', 'folkmord', ['folkmordet','ett folkmord','genocid','folkmorden'],
    [['krigsbrott','Krigsbrott kan gälla många saker. Vilket ord visar att det är riktat mot ett folk?'],['mord','Mord gäller en eller några personer. Vilket ord visar att det gäller ett helt folk?']],
    ['Vad är det för slags brott, och vem är det riktat mot?','Ordet är sammansatt. Den första delen betyder ”en grupp människor med gemensam kultur”.'],
    'Det kallas folkmord. Juristen Raphael Lemkin skapade det engelska ordet 1944, bland annat med tanke på det nazisterna gjorde. FN:s regler säger också att stater ska förebygga brottet, inte bara straffa det.', 'Sätt ihop två ord: ett för en grupp människor och ett för brottet.'),
  O('Ordna händelserna under hösten 1943, från den första till den sista.', ['Fiskare tar dem över Öresund på natten.','En tysk diplomat varnar danskarna för vad nazisterna planerar.','De som har kommit fram får mat och tak över huvudet i Sverige.','Judiska familjer lämnar sina hem och gömmer sig nära kusten.'], 'BDAC',
    ['Varför lämnade familjerna sina hem just då?','Vad måste ha hänt innan båtarna kunde ta med dem?'],
    'Varningen kom först (B). Familjerna gömde sig hos vänner, på sjukhus och i kyrkor (D). Fiskare tog dem över sundet (A), och i Sverige fick de hjälp (C). Räddningen krävde att många personer gjorde var sin del.', 'Vad behövde familjerna få veta innan de kunde gömma sig?'),
  V('Tjänstemän skrev listor. Chefer skrev uppsägningar. Andra planerade tågen. En historiker vill förstå hur nazisterna kunde förfölja så många. Vilken fråga hjälper mest?', 'Vilka utförde arbetet, och vilka val gjorde de?',
    [['Vilken av lagarna kom först, och vilket år var det?','Berättar ett årtal vilka som gjorde det praktiska arbetet?'],['Vilket land anföll Tyskland först, och varför just det?','Handlar tjänstemännen och cheferna om hur kriget började?']],
    ['Vad har de tre grupperna i frågan gemensamt?','Pröva varje fråga: handlar svaret om människorna som gjorde arbetet?'],
    'Nazisternas ledare bestämde, men de kunde inte göra allt själva. Många hjälpte till genom att göra sitt vanliga arbete. En del höll med, och andra ville inte förlora sitt jobb. Att det var deras vanliga arbete tar inte bort ansvaret.'),
  V('Från 1939 mördade nazisterna personer med funktionsnedsättning. Sommaren 1941 protesterade en tysk biskop i kyrkan, och oron spreds. Hitler stoppade morden officiellt, men nazisterna fortsatte att mörda i hemlighet. Vad visar det?', 'Protester kunde påverka nazisterna, men de slutade inte.',
    [['Protester påverkade inte alls vad nazisterna gjorde.','Vad gjorde Hitler efter protesterna? Var det samma sak som förut?'],['Protester fick nazisterna att sluta helt och för alltid.','Vad står det i slutet av frågan om vad som hände sedan?']],
    ['Vad ändrades efter protesten, och vad ändrades inte?','Läs den sista meningen före frågan i två delar. Vad säger varje del?'],
    'Nazisterna var rädda för oro bland folket och ändrade sitt sätt att arbeta. Men de fortsatte att mörda i hemlighet. Händelsen visar att det gick att säga ifrån. Den visar också att en enda protest inte räckte.')
];
const S3 = [
  V('Läs texten. En forskare vill beskriva livet i gettot med hjälp av arkivet. Vad behöver forskaren tänka på?', 'En del av arkivet har aldrig hittats.',
    [['Allt i arkivet är skrivet efter kriget.','När samlade gruppen papperen?'],['Allt i arkivet är skrivet av Ringelblum.','Vilka fanns i gruppen, och vilka bad de skriva?']],
    ['Är arkivet fullständigt?','Läs det sista stycket. Hur mycket har man hittat?'],
    'Två delar finns, men den tredje är borta. Papperen skrevs medan det hände, av många olika personer. Därför är de mycket värdefulla. Forskare jämför dem också med vittnesmål och andra dokument. Unesco har tagit upp arkivet på sin lista över världens viktiga dokument.', ARKIV),
  V('Efter kriget ställde segrarna nazistiska ledare inför domstol i Nürnberg. Åklagarna använde tusentals dokument som tyska myndigheter själva hade skrivit. Varför var de så starka bevis?', 'De var skrivna av förövarna medan det pågick.',
    [['De var skrivna av segrarna när kriget var slut.','Vilka hade skrivit dokumenten enligt frågan? När gjorde de det?'],['De var skrivna av överlevande som mindes det.','Vad heter de källor som överlevande lämnar? Vilka skrev de här?']],
    ['Vem hade skrivit dokumenten, och vem ställdes inför domstol?','Fundera på vad en åtalad kan säga om ett papper som den egna myndigheten har skrivit.'],
    'Ledarna kunde inte säga att fienden hade hittat på uppgifterna. Protokoll, order och brev visade vad de hade bestämt. Överlevande berättade också i domstolen. Olika källor pekade åt samma håll, och det gör kunskapen mycket säker.'),
  V('Två överlevande berättar om samma dag i samma läger. Den ena minns att det var i mars och den andra i april. Hur bör en historiker arbeta?', 'Jämföra med andra källor för att hitta rätt månad',
    [['Använda datumet i den berättelse som är längst','Blir ett datum säkrare av att berättelsen är lång? Var kan datumet också finnas?'],['Använda april, för det senaste datumet är oftast rätt','Vad talar för att det senare datumet är säkrare? Vad behöver man leta efter?']],
    ['Vad är de två överens om, och vad skiljer?','Vilka andra källor kan ha ett datum? Tänk på brev, listor och protokoll.'],
    'Människor minns ofta själva händelsen väl men kan ta fel på dagen. Båda har berättat om något de har varit med om. Ett dokument kan ge månaden. Dokumentet säger däremot inget om hur det var, och det gör berättelserna.'),
  V('Nazisterna förföljde judar redan före 1939. Under kriget övergick de till massmord. Hur hänger det ihop med kriget?', 'De styrde över fler länder och kunde dölja mer av det de gjorde.',
    [['De fick makten i Tyskland först när kriget hade börjat.','Vilket år fick nazisterna makten? Vad säger frågan om tiden före 1939?'],['De hade inga lagar mot judar i Tyskland förrän kriget kom.','Vad bestämde staten 1935? Var det före eller efter att kriget började?']],
    ['Vilka områden kom under nazisternas makt när Tyskland anföll andra länder?','Tänk på två saker: hur många människor de styrde över, och vad omvärlden kunde se.'],
    'I de länder Tyskland tog levde miljoner judar. Där styrde nazisterna med våld, och de censurerade nyheterna. Kriget var inte orsaken ensamt. Antisemitism, diktatur och många medhjälpare fanns redan. Men kriget gav nazisterna möjligheter som de använde.'),
  V('Sverige sålde järnmalm till Tyskland under kriget. Historiker A: ”Malmen hjälpte Tyskland att kriga.” Historiker B: ”Regeringen var rädd för anfall och behövde kol.” (skrivet för övningen) Vad är frågan de egentligen diskuterar?', 'Om regeringens skäl räckte för att sälja malmen',
    [['Om Sverige verkligen sålde någon malm till Tyskland','Säger någon av dem att det inte hände?'],['Om Sverige deltog i striderna på Tysklands sida','Nämner någon av dem svenska soldater? Vad är det Sverige gjorde?']],
    ['Vad håller båda med om?','A talar om följder och B om skäl. Vilken fråga ligger mellan de två?'],
    'Båda vet att malmen såldes. A visar följden, och B förklarar beslutet. Att förklara är inte samma sak som att försvara. Den som vill bedöma Sveriges roll behöver båda delarna, och även att Sverige senare räddade många.'),
  O('Så har minnet av Förintelsen vuxit fram. Ordna från den första händelsen till den sista.', ['FN gör den 27 januari till en minnesdag för hela världen.','En domstol i Nürnberg dömer nazistiska ledare.','Sverige får en nationell minnesdag den 27 januari.','Sovjetiska soldater befriar lägret Auschwitz-Birkenau.'], 'DBCA',
    ['Vilken händelse har gett minnesdagen sitt datum?','Två av raderna hör till 1940-talet och två till 2000-talet. Sverige hade dagen före FN.'],
    'Lägret befriades den 27 januari 1945 (D). Domarna i Nürnberg kom 1946 (B). Sverige har haft minnesdagen sedan 2001 (C), och FN beslutade om den 2005 (A). Det dröjde alltså mer än femtio år innan dagen fanns.', 'Vilka händelser hör ihop med krigsslutet, och vilka kom mycket senare?'),
  V('Le Chambon ligger i Frankrike. Där och i byarna runt om gömde invånarna omkring 5 000 personer mellan 1940 och 1944. Omkring 3 000 av dem var judar. De bodde på gårdar, i skolor och på pensionat. Vad förklarar bäst att det gick?', 'Många hjälptes åt och litade på varandra.',
    [['Invånarna började hjälpa först när kriget var slut.','Vilka år gömde de människor? När slutade kriget?'],['Byarna låg i ett land som inte var med i kriget.','I vilket land låg byarna? Vad hände med det landet 1940?']],
    ['Hur många olika sorters platser nämns?','Vad måste alla på en skola och en gård göra för att ingen ska få veta något?'],
    'En ensam person kunde gömma några få. Här samarbetade präster, lärare, bönder och barn. De ordnade falska papper och sade inget till polisen. Exemplet visar vad en grupp kan göra när många väljer att hjälpa.'),
  N('En person var 14 år när kriget slutade 1945. Personen har berättat om sitt liv under Förintelsen i en inspelad intervju. Hur gammal fyller personen år 2030?', 99,
    [[85,'Så många år har gått sedan 1945. Hur gammal var personen då?'],[71,'Du har dragit ifrån 14. Var personen yngre eller äldre än ett nyfött barn 1945?']],
    ['Hur många år är det mellan 1945 och 2030?','Räkna ut åren först. Lägg sedan till åldern vid krigets slut.'],
    '2030 − 1945 = 85 år, och 85 + 14 = 99 år. De som minns Förintelsen är i dag mycket gamla. Därför har museer och arkiv spelat in tusentals berättelser. Då kan också framtida elever lyssna på dem.'),
  T('En del människor hjälpte dem som nazisterna förföljde, trots att det var farligt. Vad kallas modet att säga ifrån eller hjälpa, även när man själv riskerar något? Skriv ett ord.', 'civilkurage', ['civilkuraget','civil kurage','civilkourage','civil courage','moraliskt mod'],
    [['mod','Mod stämmer. Men vilket längre ord används när en vanlig person vågar stå upp för andra?'],['hjältemod','Det liknar. Vilket ord används om vanliga medborgare, inte om hjältar i krig?']],
    ['Vilket ord använder man när en vanlig person vågar säga ifrån?','Den andra delen, -kurage, betyder ”mod”. Den första delen används om personer som inte är militärer.'],
    'Det kallas civilkurage. Ordet handlar om vanliga människor. Den som hjälpte under kriget var ofta rädd men gjorde det ändå. Yad Vashem i Israel har hedrat tusentals personer från många länder som räddade judar.', 'Ordet har två delar. Den andra betyder ”mod”. Vad kallas en person som inte är militär?')
];

omrade({ arskurs:'9', amne:'historia', omrade:'imperialism-och-varldskrig-cirka-1850-1950', namn:'Imperialism och världskrig, cirka 1850–1950',
  vadKanDu:[
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:1, uppgift:S1[1] },
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:1, uppgift:S1[2] },
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:2, uppgift:S2[1] },
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:2, uppgift:S2[7] },
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:3, uppgift:S3[1] },
    { del:'historia-ak9-andra-varldskriget-forintelsen', spar:3, uppgift:S3[3] }
  ],
  delar:{
    'historia-ak9-andra-varldskriget-forintelsen':{
      titel:'Andra världskriget och Förintelsen',
      forklaring:[
        'Nazisterna fick makten i Tyskland 1933. Då levde omkring en halv miljon judar i landet, med yrken, familjer och vänner. Nazisterna spred [[antisemitism]] och en falsk lära om ”raser”. Staten tog ifrån judar deras arbeten och 1935 deras medborgarskap. I november 1938 förstörde nazister synagogor och butiker. Många vanliga människor deltog eller tittade bort. En del hjälpte.',
        'År 1939 anföll Tyskland Polen, och [[andra världskriget]] började. Det slutade 1945. Under kriget mördade nazisterna och deras [[medhjälpare]] omkring sex miljoner judar. Det kallas [[Förintelsen|förintelsen]]. De mördade också romer och personer med funktionsnedsättning. De förföljde även homosexuella och politiska motståndare.',
        'Judar gjorde motstånd på många sätt. De gömde varandra, skrev ner vad som hände och gjorde uppror. Vi vet vad nazisterna gjorde genom deras egna dokument, platserna och överlevandes [[berättelser|vittnesmål]].',
        'Det kan kännas tungt att läsa om det här. Då är det bra att prata med en vuxen, till exempel hemma eller på elevhälsan. Du kan också ringa BRIS på 116 111.'
      ],
      exempel:{ titel:'Exempel: ett beslut i november 1938', steg:[
        'Vad hände? Judiska barn fick inte längre gå i vanliga tyska skolor.',
        'Vem bestämde? Den nazistiska regeringen.',
        'Vilka fler var med? Rektorer och tjänstemän som genomförde beslutet.',
        'Vad betydde det? Barnen skildes från sina klasskamrater, och kamraterna såg att det skedde.',
        'Slutsats: ett enda beslut ledde till att många människor måste välja hur de skulle handla.'
      ] },
      ord:{
        'andra världskriget':'Kriget 1939–1945 mellan Tyskland, Italien och Japan på ena sidan och de allierade på den andra.',
        'förintelsen':'Nazisternas folkmord på omkring sex miljoner judar i Europa.',
        'antisemitism':'Hat och fördomar mot judar.',
        'medhjälpare':'Personer som hjälpte nazisterna, i Tyskland och i andra länder.',
        'getto':'Ett avspärrat område där nazisterna tvingade judar att bo.',
        'förövare':'Någon som planerar eller utför brott mot andra.',
        'vittnesmål':'En berättelse från någon som själv har varit med.',
        'medborgare':'Den som hör till ett land enligt lagen och har alla rättigheter där.',
        'allierade':'Länder som samarbetar i krig. Här Storbritannien, Sovjetunionen, USA och andra som stred mot Tyskland.',
        'romer':'Ett folk som finns i många länder. I Sverige är romer en nationell minoritet.',
        'synagoga':'En judisk gudstjänstlokal.',
        'diplomat':'En person som arbetar för sitt land i ett annat land.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Den 27 januari är Förintelsens minnesdag. Förklara varför dagen finns. Berätta vad Förintelsen var och vem som låg bakom den. Ge ett exempel på hur förföljelsen ökade steg för steg. Skriv också hur vi vet vad som hände eller varför det är viktigt att minnas. Skriv 6–8 meningar.',
        checklista:['Jag berättar vad Förintelsen var och vem som låg bakom den.','Jag ger ett exempel på hur förföljelsen ökade steg för steg.','Jag förklarar hur vi vet det eller varför vi minns.','Jag har skrivit 6–8 meningar.'],
        exempel:'Den 27 januari minns vi … Nazisterna tog först ifrån judar … Senare …',
        modell:{
          1:'Den 27 januari minns vi Förintelsen. Under andra världskriget mördade nazisterna och deras medhjälpare omkring sex miljoner judar. Det började med lagar. År 1935 tog nazisterna ifrån judar deras medborgarskap. Sedan blev förföljelsen värre för varje år. Vi minns för att hedra människorna och för att något liknande inte ska hända igen.',
          2:'Förintelsens minnesdag finns för att vi ska minnas dem som nazisterna förföljde och mördade. Nazisterna och deras medhjälpare mördade omkring sex miljoner judar och även många romer. Det började inte med mord utan med lagar och förbud. Först förlorade judar arbeten i staten, och 1935 tog staten ifrån dem medborgarskapet. År 1938 förstörde nazister synagogor och butiker. Vi vet vad som hände genom tyska dokument och genom överlevande som har berättat. Dagen är den 27 januari, eftersom lägret Auschwitz-Birkenau befriades då 1945. Den påminner oss om att reagera tidigt när människor förlorar sina rättigheter.',
          3:'Den 27 januari 1945 befriade sovjetiska soldater lägret Auschwitz-Birkenau, och därför minns vi Förintelsen den dagen. Nazisterna och deras medhjälpare mördade omkring sex miljoner judar. Folkmordet föregicks av flera år då staten steg för steg tog ifrån judar arbete, medborgarskap och skolgång. Varje steg krävde att någon skrev, stämplade eller teg. Samtidigt visar räddningen över Öresund 1943 att människor kunde välja att hjälpa. Vår kunskap bygger på nazisternas egna dokument, på platserna och på de förföljdas berättelser. De som minns är nu få, och därför har ansvaret att berätta gått vidare till oss andra. Minnesdagen handlar alltså både om människorna då och om hur vi skyddar varandras rättigheter nu.'
        }
      }
    }
  } });
})();
/* === SLUT: imperialism-och-varldskrig-cirka-1850-1950 === */

/* === OMRÅDE: demokratisering-och-okad-globalisering-cirka-1900-till-nutid === */
/* Historia åk 9: Demokratisering och ökad globalisering */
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

const VARDAG = TEXT('Två vardagar 1975 (skriven för övningen)',
  'Jana är femton år och bor i Rostock i Östtyskland. På eftermiddagen spelar Jana handboll. På kvällen ser familjen på teve. Mormor bor i Hamburg i Västtyskland, bara några timmar bort. Mormor får komma på besök. Men Jana får inte resa dit.',
  'Klaus är också femton och bor i Hamburg. Klaus spelar trummor i ett band. På sommaren reser familjen till Danmark. Klaus pappa är orolig för sitt jobb, för varvet säger upp folk.',
  'Båda har prov i matematik på fredag. Båda har hört vuxna tala om kärnvapen med låg röst.');
const KEDJAN = TEXT('Den långa kedjan',
  'Estland, Lettland och Litauen var självständiga länder före andra världskriget. I augusti 1939 kom Hitlers Tyskland och Stalins Sovjetunionen överens i hemlighet. De delade upp områden mellan sig. Året därpå tog Sovjetunionen över de tre länderna. Under många år var det farligt att säga att det hade gått till så.',
  'I slutet av 1980-talet fick människor i Sovjetunionen tala friare. Den 23 augusti 1989 var det precis femtio år sedan avtalet. Då gick mer än en miljon människor ut på vägarna. De höll varandra i händerna från Tallinn genom Riga till Vilnius. Kedjan var ungefär 60 mil lång.',
  'Ingen bar vapen. Många sjöng. Bilder av kedjan visades i hela världen. Mindre än ett år senare förklarade Litauen att landet var självständigt. År 1991 var alla tre länderna fria.');
const BOCKER = TEXT('Två läroböcker om samma mur (skrivna för övningen)',
  'Bok 1, tryckt i Östtyskland 1965: ”I augusti 1961 säkrade vår stat sin gräns i Berlin. Skyddsvallen stoppade spioner från väst. Den stoppade också dem som köpte upp våra billiga varor och sålde dem i Västberlin. Sedan dess har freden i Europa blivit säkrare.”',
  'Bok 2, tryckt i Västtyskland 1965: ”I augusti 1961 spärrade kommunisterna in sitt eget folk. Fängelsemuren skilde familjer åt. I vår del av staden lever alla i frihet och välstånd. Hela den fria världen står bakom oss.”',
  'Böckerna skrevs för elever i samma ålder. De handlar om samma dag och samma mur. Ingen av dem berättar vad den andra sidan säger. Den första nämner inte att miljoner människor hade lämnat landet. Den andra nämner inte att det också fanns arbetslösa och fattiga i väst. Ingen av dem låter någon som bodde nära muren berätta.');

const A1 = [
  V('Både USA och Sovjetunionen hade så många kärnvapen att de kunde svara på ett anfall. Det kallas terrorbalans. Vad ledde den till?', 'Ingen av dem vågade anfalla den andra först.',
    [['Båda gjorde sig av med alla sina kärnvapen.','Hade det funnits någon balans utan vapen? Vad gjorde att de var rädda för varandra?'],['Den som hade flest vapen fick bestämma över den andra.','Hjälper det att ha flest om den andra ändå kan svara?']],
    ['Vad skulle hända med den som anföll först?','Tänk dig två personer med var sin sten i ett hus av glas.'],
    'Den som anföll skulle själv bli förstörd. Därför undvek supermakterna att kriga direkt mot varandra. Det är en orsak till att kriget kallas kallt. Men vapnen gjorde också att många människor levde med oro.'),
  V('I land A bestämmer staten hur många skor fabrikerna ska tillverka. Ett enda parti får styra. I land B bestämmer företagen själva, och flera partier tävlar i val. Vilket land liknar Östtyskland under kalla kriget?', 'Land A, för där styr staten både ekonomin och politiken.',
    [['Land B, för där får människor välja mellan flera partier.','Hur många partier hade makten i Östtyskland? Vilket block hörde landet till?'],['Båda, för i öst fanns både fria val och egna företag.','Vem bestämde över fabrikerna i öst? Kunde man rösta bort partiet?']],
    ['Vad kännetecknade länderna i östblocket?','Titta på två saker: vem bestämmer över fabriken, och vem får styra landet?'],
    'Östtyskland var en diktatur med planekonomi. Staten bestämde vad som skulle tillverkas. Land B liknar Västtyskland, som var en demokrati med marknadsekonomi. Men alla länder på USA:s sida var inte demokratier.'),
  N('Östtyskland började bygga Berlinmuren 1961. År 1989 öppnades den. Hur många år hade muren då delat staden? Räkna bara med årtalen.', 28,
    [[38,'Kontrollera tiotalen. Hur långt är det från 1961 till 1981, och sedan till 1989?'],[18,'Kontrollera tiotalen. Vilket år är det 18 år efter 1961?']],
    ['Vilket räknesätt visar hur lång tid som har gått?','Räkna från 1961 till 1980 först. Hur många år är det kvar till 1989?'],
    '1989 − 1961 = 28 år. Den som föddes i Berlin 1961 hann alltså bli vuxen innan staden var hel igen. Muren gick mellan gator, parker och ibland mellan släktingar.'),
  O('Kubakrisen i oktober 1962 kunde ha lett till krig. Ordna händelserna.', ['De två ledarna skickar brev till varandra och kommer överens.','USA stoppar fartyg som är på väg till Kuba.','Ett amerikanskt flygplan fotograferar sovjetiska robotar på Kuba.','Sovjetunionen tar hem robotarna.'], 'CBAD',
    ['Hur fick USA veta att det fanns robotar på Kuba?','Tog Sovjetunionen hem robotarna före eller efter att de hade kommit överens?'],
    'Fotografierna kom först (C). USA stoppade fartygen (B), och ledarna förhandlade (A). Sedan togs robotarna hem (D). Hela krisen varade i ungefär två veckor. Den slutade med samtal i stället för strid.', 'Vad måste USA veta innan det kan stoppa fartygen? Börja där.'),
  V('Läs texten. Vilken skillnad mellan Janas och Klaus liv berodde på hur Östtyskland styrdes?', 'Jana får inte resa till sin mormor i Hamburg.',
    [['Jana spelar handboll, och Klaus spelar trummor.','Är det staten som har bestämt det, eller är det olika intressen?'],['Jana har prov på fredag, men det har inte Klaus.','Läs det sista stycket. Vilka har prov?']],
    ['Vad skulle Jana vilja men inte få göra?','Skilj på det de själva väljer och det en regering har bestämt.'],
    'Staten i öst lät inte vanliga människor resa fritt till väst. Mycket annat var likt: skola, sport, teve och oro för krig. Det var alltså vanliga liv på båda sidor, men reglerna runt dem skilde sig åt.', VARDAG),
  V('Sommaren 1948 stängde Sovjetunionen vägarna till Västberlin i nästan ett år. USA och Storbritannien flög dit mat och kol. Varför körde de inte igenom med stridsvagnar i stället?', 'En strid kunde ha startat ett nytt stort krig.',
    [['Flygplanen var billigare än att köra på vägen.','Vad är dyrast: hundratusentals flygningar eller lastbilar? Vad var de rädda för?'],['Det fanns ingen väg mellan Västtyskland och Berlin.','Vad är det Sovjetunionen har stängt enligt frågan?']],
    ['Vilka skulle ha mött varandra på vägen?','Andra världskriget hade slutat tre år tidigare. Vad ville alla undvika?'],
    'Sovjetiska och amerikanska soldater hade då stått mot varandra. Flygplanen gav staden mat utan att någon behövde skjuta. I maj 1949 öppnade Sovjetunionen vägarna igen. Händelsen visar hur de två sidorna prövade varandra.'),
  T('USA byggde fler robotar. Då byggde Sovjetunionen fler. Då byggde USA ännu fler. Vad kallas det när länder tävlar om att ha flest och bäst vapen? Skriv ett ord.', 'kapprustning', ['kapprustningen','en kapprustning','upprustning','kapp rustning','vapenkapplöpning'],
    [['krig','De stred ju inte. Vad kallas själva tävlingen om vapen?'],['nedrustning','Det är när vapnen blir färre. Vad händer med antalet här?']],
    ['Vad gör man om man springer ”i kapp” med någon?','Sätt ihop en del som betyder ”tävla” med ett ord för att skaffa vapen.'],
    'Det kallas kapprustning. Båda sidor sade att de försvarade sig, men den andra sidan såg det som ett hot. Från 1970-talet kom de överens om att begränsa några sorters vapen.', 'Ordet slutar på -rustning. Vilken förled visar att det är en tävling?'),
  V('År 1957 sände Sovjetunionen upp Sputnik, den första satelliten. Den kunde bara sända ut pip. Varför blev många i USA ändå oroliga?', 'En så stark raket kunde också bära vapen till USA.',
    [['En så liten satellit kunde fotografera hela USA.','Vad kunde Sputnik göra enligt frågan? Vad var det som var starkt?'],['En sådan satellit kunde falla ner och starta ett krig.','Var det satelliten eller raketen som var ett hot? Vad mer kan en raket bära?']],
    ['Vad behövs för att få upp en satellit i rymden?','Tänk på raketen och inte på satelliten. Vad mer kan den användas till?'],
    'Raketen visade att Sovjetunionen kunde nå långt. Tävlingen om rymden handlade alltså både om vetenskap och om militär styrka. Den gav också nytta: i dag använder vi satelliter för väder, kartor och telefoner.'),
  V('Sverige gick inte med i Nato och inte i Warszawapakten under kalla kriget. Vad ville Sverige uppnå?', 'Att kunna stå utanför om det blev krig',
    [['Att kunna bestämma över båda sidor','Var Sverige starkare än supermakterna? Vad ville ett litet land slippa?'],['Att kunna klara sig utan ett eget försvar','Sverige hade ett stort försvar då. Varför behövs det om ingen lovar att hjälpa till?']],
    ['Vad måste ett land göra om det har lovat att hjälpa andra i krig?','Titta på en karta i tankarna: vilka två sidor låg Sverige mellan?'],
    'Den som inte är med i någon militär allians är alliansfri. Sverige ville inte dras in i ett krig mellan blocken. Därför byggde landet ett starkt eget försvar. Sedan den 7 mars 2024 är Sverige med i Nato.')
];
const A2 = [
  V('Mellan 1949 och 1961 lämnade omkring 2,7 miljoner människor Östtyskland. Många var unga och hade utbildning. Hur hänger det ihop med att staten byggde muren 1961?', 'Landet förlorade människor som behövdes, och ledarna ville stoppa det.',
    [['Landet hade fått för många invånare, och ledarna ville minska antalet.','Blev det fler eller färre i Östtyskland under de åren?'],['Landet ville hindra människor från väst att flytta in och ta deras jobb.','Åt vilket håll flyttade de 2,7 miljonerna?']],
    ['Vad händer med sjukhus och fabriker när läkare och ingenjörer lämnar landet?','Åt vilket håll gick flytten? Vilken sida hade mest att vinna på en mur?'],
    'Ledarna i öst sade att muren skyddade mot väst. Men den byggdes för att folk inte skulle kunna lämna landet. Vakter hade order att skjuta på dem som försökte. En stat som måste stänga in sina invånare visar att många är missnöjda.'),
  V('När Angola blev självständigt 1975 stred flera grupper om makten. Sovjetunionen och Kuba hjälpte en sida. USA och Sydafrika hjälpte en annan. Hur påverkade det troligen kriget?', 'Det blev längre, för båda sidor fick nya vapen utifrån.',
    [['Det blev kortare, för supermakterna ville ha fred snabbt.','Vad skickade länderna: fredsmäklare eller hjälp till strid?'],['Det blev ofarligare, för striden gällde bara idéer.','Vad använde grupperna sin hjälp till? Vilka bodde där striden var?']],
    ['Vad händer med ett krig när den som håller på att förlora får ny hjälp?','Supermakterna stred inte mot varandra. Vilka fick betala priset?'],
    'Hjälpen utifrån gjorde att ingen sida behövde ge upp. Kriget i Angola fortsatte med avbrott till 2002. Det hade också egna orsaker i landet. För människorna där var det kalla kriget inte kallt.'),
  N('År 1986 fanns det ungefär 64 000 kärnvapen i militära lager i världen. År 2026 fanns det knappt 10 000. Räkna med 10 000. Hur många färre är det?', 54000,
    [[74000,'Du har lagt ihop talen. Vad visar skillnaden mellan två år?'],[63000,'Kontrollera nollorna i 10 000. Hur mycket är 64 000 − 10 000?']],
    ['Vad ska du räkna ut: summan eller skillnaden?','Räkna i tusental: 64 minus 10.'],
    '64 000 − 10 000 = 54 000 färre (källa: Bulletin of the Atomic Scientists 2013 och Federation of American Scientists 2026). Det är mer än åtta av tio. USA och Sovjetunionen, senare Ryssland, skrev avtal om att ta bort vapen. Avtal kan alltså göra skillnad, även mellan motståndare.'),
  V('Läs texten. Varför valde människorna just den 23 augusti?', 'Dagen påminde om avtalet som hade tagit ifrån dem friheten.',
    [['Dagen var den då de tre länderna hade blivit fria igen.','När blev länderna fria enligt texten? Vad hände femtio år före kedjan?'],['Dagen var den då andra världskriget hade tagit slut.','Vad står det om augusti 1939? Var kriget slut då?']],
    ['Vad hände i augusti 1939?','Leta efter ”femtio år” i texten. Vad räknar man ifrån?'],
    'Avtalet från 1939 hade varit hemligt, och sovjetiska ledare hade förnekat det. Genom att välja årsdagen berättade människorna sin egen historia för världen. En fredlig protest kan alltså också handla om att få säga vad som har hänt.', KEDJAN),
  V('År 1954 hjälpte USA:s underrättelsetjänst CIA till att avsätta Guatemalas president, som folket hade valt. USA sade att det var för att stoppa kommunismen. Efteråt styrdes landet av militärer. Vad är motsägelsen?', 'USA sade sig försvara demokrati men hjälpte till att avsätta en vald ledare.',
    [['USA sade sig vara emot kommunismen men hjälpte till att införa den i landet.','Vilka styrde efteråt? Var det kommunister?'],['USA sade sig vara neutralt men hade redan lämnat försvarsalliansen Nato.','Lämnade USA Nato? Vad handlade USA:s löfte om demokrati om?']],
    ['Vad brukade USA säga att landet stod för?','Jämför orden med handlingen: hur hade presidenten fått sin makt?'],
    'USA kallade sig ledare för den fria världen men stödde flera diktaturer. Sovjetunionen talade om folkets makt men krossade folkets protester i Östeuropa. När man granskar kalla kriget bör man jämföra ord och handling på båda sidor.'),
  O('Ungern hörde till östblocket. Ordna händelserna hösten 1956, från orsak till följd.', ['Hundratusentals människor i Budapest kräver frihet och fria val.','Sovjetunionen skickar många fler trupper och slår ner upproret.','Omkring 200 000 människor flyr från landet.','En ny regering säger att Ungern ska lämna Warszawapakten.'], 'ADBC',
    ['Varför fick landet en ny regering?','Vad reagerade Sovjetunionen på? Och vad flydde människor ifrån?'],
    'Protesterna kom först (A), och en ny regering ville lämna Warszawapakten (D). Då skickade Sovjetunionen många fler trupper (B), och många flydde (C). USA hjälpte inte Ungern militärt, eftersom det kunde ha lett till ett stort krig.', 'Vilket krav började allt med? Vad fick det Sovjetunionen att göra?'),
  T('På 1970-talet skrev supermakterna avtal om vapen. Ledarna besökte varandra, och risken för krig verkade mindre. Ordet för en sådan lugnare tid är motsatsen till spänning. Vilket ord är det?', 'avspänning', ['avspänningen','avspänd','en avspänning','détente','detente','avspänningspolitik'],
    [['fred','Tävlingen fortsatte ju, så det var inte riktigt fred. Vilket ord innehåller ”spänning”?'],['upptining','Det passar som bild. Men vilket ord är bildat av ”spänning”?']],
    ['Vilken förled gör att ett ord betyder ”bort” eller ”mindre”, som i avkoppling?','Sätt förleden framför ordet spänning.'],
    'Tiden kallas avspänning. Den tog slut omkring 1980, bland annat efter att Sovjetunionen hade gått in i Afghanistan. Kalla kriget var alltså inte lika kallt hela tiden. Det växlade mellan kriser och lugnare år.', 'Ta ordet spänning och sätt en kort förled framför som betyder ”bort”.'),
  V('I Östtyskland fanns en hemlig polis, Stasi. År 1989 hade den omkring 91 000 anställda. Ungefär dubbelt så många andra lämnade uppgifter om grannar, vänner och kollegor. Hur påverkade det vardagen?', 'Många blev försiktiga med vad de sade och till vem.',
    [['Många blev modigare, för polisen skyddade dem som klagade.','Vad hände med den som klagade på staten? Vem kunde lyssna?'],['Många märkte inget, för Stasi arbetade bara i andra länder.','Vilka lämnades det uppgifter om enligt frågan?']],
    ['Hur gör man om man inte vet vem som för saker vidare?','Tänk på ett samtal vid ett fikabord. Vad skulle man låta bli att säga?'],
    'Man kunde inte veta vem som var uppgiftslämnare. Därför talade många fritt bara med dem de litade mest på. Också i väst övervakade staten en del människor för deras åsikter, men i mycket mindre skala. I dag får den som bevakades läsa sin mapp.'),
  V('På 1950-talet undersökte Sverige om landet skulle skaffa egna kärnvapen. År 1968 skrev Sverige under ett avtal om att låta bli. Vilket argument talade emot egna kärnvapen?', 'Vapnen kunde göra Sverige till ett viktigare mål i ett krig.',
    [['Vapnen kunde få fiender att tveka innan de anföll Sverige.','Det är ett argument. Men talar det för eller emot egna kärnvapen?'],['Vapnen kunde göra Sverige mindre beroende av andra länder.','Skulle den som tycker så säga ja eller nej till vapnen?']],
    ['Vilket argument skulle den som säger nej använda?','Skriv ”för” eller ”emot” vid varje argument.'],
    'De andra två argumenten användes av dem som var för. Motståndarna sade också att vapnen var dyra och att de var fel. Debatten pågick i nästan tjugo år. Den visar att också ett alliansfritt land påverkades av kapprustningen.')
];
const A3 = [
  V('Läs de två texterna. Vad gör båda böckerna?', 'De utelämnar det som får den egna sidan att se sämre ut.',
    [['De ljuger om att det byggdes en mur i Berlin 1961.','Säger någon av dem att det inte hände? Vad är de överens om?'],['De försöker visa hur den andra sidan tänkte och varför.','Vad står det i sista stycket om den andra sidan?']],
    ['Vad står inte i den första boken, och vad står inte i den andra?','Läs det sista stycket. Vad har de två luckorna gemensamt?'],
    'Den första boken nämner inte flykten till väst. Den andra nämner inte problemen i väst. Var för sig ser de fullständiga ut. Men båda har inte lika rätt om muren. Den byggdes för att stänga in folket.', BOCKER),
  V('Läs de två texterna. Vilka ord visar tydligast att författarna värderar muren och inte bara beskriver den?', 'Skyddsvallen och fängelsemuren',
    [['Augustidagen och Västberlin','Skulle någon på den andra sidan säga emot de orden?'],['Läroböckerna och eleverna','Är orden positiva, negativa eller neutrala?']],
    ['Vilka ord skulle den andra sidan aldrig använda?','Byt ut ordet mot ”muren”. Vad försvinner då ur meningen?'],
    'Orden pekar på samma mur. ”Skydd” låter bra, och ”fängelse” låter hemskt. Ett neutralt ord är ”muren”. Leta efter sådana ord i en källa. De visar vad författaren vill att läsaren ska känna.', BOCKER),
  V('En natt 1983 larmade ett sovjetiskt datorsystem om att robotar var på väg från USA. Officeren Stanislav Petrov bedömde att det var ett tekniskt fel. Han hade rätt. Vad visar händelsen om terrorbalansen?', 'Den var beroende av att enskilda människor bedömde läget rätt.',
    [['Den var helt säker, för tekniken visade alltid rätt.','Vad visade datorn den natten? Stämde det?'],['Den hade upphört, för supermakterna litade på varandra.','Varför fanns larmet om de litade på varandra?']],
    ['Vad hade kunnat hända om Petrov hade litat på datorn?','Vad var det som avgjorde: vapnen, tekniken eller bedömningen?'],
    'Några historiker säger att kärnvapnen hindrade ett stort krig. Andra säger att världen också hade tur. Händelsen visar varför båda sidor har något att peka på. Efteråt förbättrades systemen, och länderna fortsatte att förhandla.'),
  N('Under luftbron till Berlin flög västmakterna dit ungefär 2 300 000 ton mat, kol och annat. Det tog ungefär 460 dagar. Hur många ton blev det per dag i genomsnitt?', 5000,
    [[500,'Kontrollera nollorna. Hur mycket är 460 · 500?'],[50000,'Kontrollera nollorna. Hur mycket är 460 · 50 000?']],
    ['Vilket räknesätt ger ”per dag”?','Dela tonnen med dagarna. Stryk först en nolla i båda talen: 230 000 / 46.'],
    '2 300 000 / 460 = 5 000 ton per dag. Det mesta var kol till värme och el. Talet visar hur mycket västmakterna var beredda att betala för att behålla sin del av staden. Luftbron blev också ett sätt att vinna stöd.'),
  V('År 1955 möttes 29 länder från Asien och Afrika i Bandung i Indonesien. Många av dem hade nyss varit kolonier. Flera ville inte höra till något av blocken. Vilket skäl är troligast?', 'De ville inte styras av en ny stormakt.',
    [['De låg för långt bort för att blocken skulle bry sig.','Var låg Korea och Vietnam? Brydde sig supermakterna om dem?'],['De ville slippa att ha egna försvar.','Säger frågan något om försvar? Vad hade länderna just blivit fria från?']],
    ['Vad hade länderna just blivit fria från?','Tänk på vad en stormakt ofta kräver av den som får hjälp.'],
    'Länderna hade kämpat för att bestämma själva. Att välja block kunde betyda att lyda någon ny. En del tog ändå emot hjälp från båda håll. Kalla kriget ser alltså annorlunda ut från Indonesien eller Indien än från Berlin.'),
  O('Ordna händelserna som ledde till att kalla kriget tog slut.', ['Polen håller ett val där motståndarna till kommunistpartiet får ställa upp.','Sovjetunionen upplöses och blir femton länder.','Människor strömmar genom Berlinmuren när gränsen öppnas.','Michail Gorbatjov blir ledare för Sovjetunionen och vill förändra landet.'], 'DACB',
    ['Vad måste ändras i Sovjetunionen innan länderna i öst vågar ändra sig?','Polen var först av de tre andra. Vad kom sist av allt?'],
    'Gorbatjov blev ledare 1985 (D). Polen hade valet i juni 1989 (A), och muren öppnades i november samma år (C). Sovjetunionen upplöstes i december 1991 (B). När ett land vågade och inte stoppades följde fler efter.', 'Vilken rad gör de andra möjliga? Vilken rad kan bara hända en gång, allra sist?'),
  T('Efter andra världskriget delades Europa i öst och väst. Winston Churchill liknade gränsen vid en ridå, alltså ett draperi på en teater. Men den här var av en hård metall. Vad kallas gränsen? Skriv ett ord.', 'järnridån', ['järnridå','en järnridå','järn ridå','järn ridån','järnridåen'],
    [['Berlinmuren','Muren delade en stad. Vilket ord gäller gränsen genom hela Europa?'],['gränsen','Den hade ett eget namn. Vilken metall och vilket tyg på en teater finns i ordet?']],
    ['Vilken metall använder man till spik och räls?','Sätt ihop metallen med ordet i frågan.'],
    'Den kallas järnridån. Churchill använde bilden i ett tal 1946. En ridå döljer det som finns bakom, och järn släpper inte igenom någon. Bilden kommer från väst. I öst talade ledarna i stället om att skydda sin gräns.', 'Ordet har två delar: en metall och ett draperi. Vilken metall är hård och används till räls?'),
  V('När Kubakrisen var över trodde många att bara Sovjetunionen hade backat. Men USA hade i hemlighet lovat att ta bort sina robotar i Turkiet. Det blev känt långt senare. Hur ändrar det bilden av krisen?', 'Lösningen byggde på att båda sidor gav upp något.',
    [['Lösningen byggde på att USA hotade mer än förut.','Är löftet om Turkiet ett hot eller en eftergift?'],['Lösningen byggde på att Turkiet anföll Kuba.','Vad var det som fanns i Turkiet, och vem tog bort det?']],
    ['Vad lämnade var och en av de två sidorna ifrån sig?','Jämför vad folk visste 1962 med vad vi vet nu.'],
    'Sovjetunionen tog hem robotarna från Kuba, och USA tog hem sina från Turkiet 1963. USA ville hålla det hemligt för att inte se svagt ut. När nya dokument blir offentliga kan historien behöva skrivas om.'),
  V('Sverige sade att landet skulle vara neutralt i krig. En utredning 1994 visade att Sverige i hemlighet hade förberett samarbete med västländer. Vilket skäl kan regeringen ha haft för att hålla det hemligt?', 'Sovjetunionen kunde annars se Sverige som en motståndare.',
    [['Västländerna kunde annars vägra att handla med Sverige.','Vilka var det Sverige samarbetade med? Vem skulle bli arg?'],['Svenskarna kunde annars tro att kriget redan var slut.','Skulle hjälp från väst få folk att tro på fred? Vem lyssnade också på vad Sverige sade?']],
    ['Vilket land skulle reagera starkast om det fick veta?','Sverige låg nära Sovjetunionen. Vad byggde neutraliteten på?'],
    'Neutraliteten fungerade bara om båda sidor trodde på den. En del menar att hemligheten skyddade Sverige. Andra kritiserar att folket och riksdagen inte fick veta. Båda synsätten finns i debatten om Sveriges roll.')
];

const KVARN = TEXT('Den gamla kvarnen i Hedby (skrivet för övningen)',
  'Kvarnen i Hedby är från 1790. Nu använder flera den. En forskare tar prover av träet för att ta reda på vilka år den byggdes om.',
  'Bagaren säljer ”kvarnbröd” med en bild av kvarnen på påsen. Mjölet kommer från en modern fabrik.',
  'Aron, som är sjuttio år, går ofta dit. Arons farfar var mjölnare där. ”Här känner jag varifrån jag kommer”, säger Aron.',
  'Varje sommar håller kommunen en fest vid kvarnen. Nya och gamla invånare lagar mat ihop. Kommunen vill att alla ska känna att de hör till Hedby.');
const KVARN2 = TEXT('Den gamla kvarnen i Hedby (skrivet för övningen)',
  'Kvarnen i Hedby är från 1790. Nu använder flera den. En forskare tar prover av träet för att ta reda på vilka år den byggdes om.',
  'Bagaren säljer ”kvarnbröd” med en bild av kvarnen på påsen. Mjölet kommer från en modern fabrik.',
  'Aron, som är sjuttio år, går ofta dit. Arons farfar var mjölnare där. ”Här känner jag varifrån jag kommer”, säger Aron.',
  'Varje sommar håller kommunen en fest vid kvarnen. Nya och gamla invånare lagar mat ihop. Kommunen vill att alla ska känna att de hör till Hedby.',
  'Nu ska en ny skylt sättas upp vid kvarnen. Forskaren, bagaren, Aron och kommunen får skriva var sin kort text till den. Den som läser skylten ska förstå varför kvarnen är viktig för just den som skriver.');
const GATAN = TEXT('Ska gatan byta namn? (skrivet för övningen)',
  'I staden Marby finns Berkers gata. Den fick sitt namn 1921 efter fabrikören Otto Berker. Berker betalade stadens första sjukhus. Nya forskningsrön visar att Berker också lät barn arbeta natt i fabriken, trots att lagen förbjöd det.',
  'Selma vill byta namn. ”Ett gatunamn är en hyllning. Staden säger vem vi ska se upp till. Ge gatan namn efter arbetarna i stället.”',
  'Hamza vill behålla namnet. ”Ett gatunamn är ett minne från sin tid. Tar vi bort det glömmer vi både sjukhuset och barnen. Sätt upp en skylt som berättar allt.”',
  'Ett tredje förslag är att behålla gatan men döpa en ny park efter en av arbetarna. Kommunen har bett ett museum att skriva en rapport innan politikerna bestämmer. Många i staden har redan skickat in egna förslag till museet.');

const B1 = [
  V('Ett hotell heter Riddarborgen, men huset byggdes 2015. I baren serveras dryck i plåtbägare. Historia kan användas på olika sätt. Vilket sorts historiebruk är tydligast här?', 'Kommersiellt, för hotellet vill locka gäster och tjäna pengar.',
    [['Vetenskapligt, för hotellet vill ta reda på hur riddare levde.','Undersöker hotellet något? Vad vill det att gästerna ska göra?'],['Moraliskt, för hotellet vill minnas en orättvisa mot riddare.','Nämns det någon orättvisa? Vad är målet med ett hotell?']],
    ['Vad vill ägaren uppnå med namnet?','Fråga: Vem? Hur? Varför? Vad är svaret på varför?'],
    'Historien används för att sälja rum och dryck. Det kallas kommersiellt historiebruk. Det behöver inte vara fel, så länge ingen tror att huset är från medeltiden. Man kan alltid fråga vem som tjänar på att historien används.'),
  V('Idris lär sig väva samma mönster som en gammelmormor vävde. ”Då känner jag mig som en del av något större”, säger Idris. Varför använder Idris historien?', 'För att förstå vem Idris själv är',
    [['För att kunna sälja tyget dyrare','Säger Idris något om pengar? Vad är det Idris känner?'],['För att övertyga någon i en debatt','Finns det någon Idris vill påverka? Vem är vävningen till för?']],
    ['Vad säger Idris att vävningen gör?','Lyssna på orden ”jag känner mig”. Vad handlar de om?'],
    'När historien hjälper en person att förstå sig själv kallas det existentiellt historiebruk. Det kan vara mat, sånger, platser eller föremål. Det behöver inte vara vetenskapligt undersökt för att vara viktigt för den som gör det.'),
  V('En forskare undersöker en gammal brygga och skriver en rapport. Vad gör att det är ett vetenskapligt sätt att använda historia?', 'Rapporten visar källorna, så att andra kan kontrollera den.',
    [['Rapporten är lång och har många ovanliga ord på varje sida.','Blir något vetenskapligt av att vara krångligt? Vad behöver andra forskare veta?'],['Rapporten säger det som de flesta i byn redan trodde.','Vad händer om de flesta har fel? Hur kan man pröva det?']],
    ['Hur kan någon annan ta reda på om forskaren har rätt?','Tänk på vad som skiljer en rapport från en berättelse vid lägerelden.'],
    'Vetenskap ska kunna prövas. Därför berättar forskaren vilka källor och metoder som har använts. Då kan någon annan hitta ett fel eller bygga vidare. Resultatet får gärna gå emot det som folk tror.'),
  T('Många har hört att Napoleon var ovanligt kort. Men han var ungefär lika lång som andra franska män på den tiden. Vad kallas en berättelse som många tror på men som inte stämmer? Skriv ett ord.', 'myt', ['myten','en myt','myter','historisk myt'],
    [['lögn','En lögn är någon som luras med flit. Vad kallas det när många tror på och sprider något utan att veta?'],['saga','En saga vet vi är påhittad. Vad kallas det när folk tror att det är sant?']],
    ['Ordet används också om gamla berättelser om gudar. Vilket är det?','Ordet har bara tre bokstäver.'],
    'Det kallas myt. Myten om Napoleon spreds bland annat genom engelska skämtteckningar. En myt kan leva länge, för den är rolig att berätta. Därför är det bra att fråga: Hur vet vi det?', 'Tänk på ett kort ord för en berättelse som många tror på. Hur börjar det?'),
  O('Så kan ett gammalt skepp få en plats i dagens samhälle. Ordna händelserna.', ['En butik säljer muggar med en bild från utställningen.','En dykare hittar ett okänt vrak.','Forskare undersöker vraket och tar reda på hur gammalt det är.','Museet öppnar en utställning med det som forskarna har kommit fram till.'], 'BCDA',
    ['Vad måste museet veta innan det kan berätta om skeppet?','Varifrån kommer bilden på muggen?'],
    'Dykaren hittar vraket (B), och forskarna undersöker det (C). Museet visar resultatet (D), och butiken säljer muggar (A). Samma skepp används alltså först för att få kunskap och sedan för att tjäna pengar.', 'Vilken rad måste komma först för att någon ska veta att skeppet finns?'),
  N('En medeltidsmarknad har 3 000 besökare som betalar 80 kronor var. Marknaden kostar 150 000 kronor att ordna (skrivet för övningen). Hur många kronor blir det i vinst?', 90000,
    [[240000,'Så mycket betalar besökarna. Vad måste marknaden betala?'],[390000,'Du har lagt ihop. Ska kostnaden läggas till eller dras ifrån?']],
    ['Hur mycket får marknaden in från alla besökare?','Räkna ut inkomsten först. Dra sedan ifrån kostnaden.'],
    '3 000 · 80 = 240 000 kronor in. 240 000 − 150 000 = 90 000 kronor i vinst. Marknaden är alltså en affär. Samtidigt kan besökare lära sig något eller känna gemenskap. Ett evenemang kan ha flera syften på samma gång.'),
  V('Läs texten. Varför använder kommunen den gamla kvarnen?', 'För att människor ska känna gemenskap',
    [['För att ta reda på kvarnens ålder','Vem i texten undersöker det? Vad gör kommunen på sommaren?'],['För att kunna sälja mer bröd','Vem i texten säljer bröd? Vad vill kommunen att folk ska känna?']],
    ['Vad gör kommunen varje sommar?','Leta i det sista stycket. Vad vill kommunen med festen?'],
    'Kommunen använder historien för att skapa gemenskap. Det räknas som politiskt historiebruk, även om det inte handlar om partier. Politik är också att få människor att vilja leva tillsammans på en plats.', KVARN),
  V('I staden Norrby arbetade kvinnor med farliga ämnen i en fabrik på 1890-talet. Ägarna visste om faran men sade inget. Nu sätter staden upp en skylt som berättar det. Vad är syftet?', 'Att erkänna en orättvisa och lära av den',
    [['Att få fler att vilja köpa saker från fabriken','Skulle skylten få någon att vilja köpa? Vad berättar den om ägarna?'],['Att visa att arbetet i fabriken var ofarligt','Vad visste ägarna enligt frågan? Vad står på skylten?']],
    ['Vad gjorde ägarna fel?','Vad vill staden att den som läser skylten ska tänka på?'],
    'När historien används för att peka på något som var fel kallas det moraliskt historiebruk. Skylten kan inte ändra det som hände. Men den visar att staden tar det på allvar och vill att det inte ska upprepas.'),
  V('Två kommuner ska kanske slås ihop. Vid ett möte säger en ledare: ”Våra bygder har hört ihop sedan 1600-talet. Därför bör vi rösta ja.” (skrivet för övningen) Hur används historien?', 'Som stöd för ett beslut i dag',
    [['Som underhållning efter mötet','Vad vill ledaren att de som lyssnar ska göra?'],['Som ett ämne för ny forskning','Undersöker ledaren något, eller vill ledaren övertyga?']],
    ['Vad vill ledaren att folk ska göra?','Titta på ordet ”därför”. Vad är det som historien ska leda till?'],
    'Ledaren använder historien för att få stöd för en idé. Det är politiskt historiebruk. Uppgiften kan vara sann, men den bevisar inte att det är klokt att slå ihop kommunerna nu. Den som är emot kan säkert hitta en annan historia.')
];
const B2 = [
  V('I en park står en staty av en general från 1700-talet. En del vill ta bort den. Alla tre vill att den ska stå kvar. Vems argument handlar om att vi ska kunna granska historien?', 'Eva: ”Med en skylt kan vi prata om vad generalen gjorde.”',
    [['Jon: ”Det kostar mycket pengar att flytta en så tung staty.”','Handlar det om historien eller om något praktiskt?'],['Mio: ”Statyn är vacker och passar bra bland träden i parken.”','Handlar det om hur den ser ut eller om vad den berättar?']],
    ['Vad menas med att granska något?','Vilket argument skulle inte passa om statyn var en vanlig sten?'],
    'Eva vill använda statyn för att lära och diskutera. De som vill ta bort en staty säger ofta att platsen i parken är en hyllning. En del kommuner flyttar statyer till museer. Det finns alltså fler lösningar än att riva eller behålla.'),
  V('Läs texten. Vilka två använder kvarnens historia på helt olika sätt?', 'Forskaren som söker kunskap och Aron som söker rötter',
    [['Forskaren som söker kunskap och Aron som söker nya kunder','Säljer Aron något? Vad är det Aron känner vid kvarnen?'],['Bagaren som säljer bröd och Aron som mäter trä','Vem är det som tar prover? Vad gör Aron där?']],
    ['Varför kommer var och en till kvarnen?','Skriv ett ord för varje person: kunskap, pengar, tillhörighet eller gemenskap.'],
    'Forskarens bruk är vetenskapligt och Arons är existentiellt. Bagarens är kommersiellt. Ingen av dem har mer rätt till kvarnen. Men frågorna de ställer är olika, och därför berättar de olika historier om samma hus.', KVARN2),
  V('En webbsida visar ett foto från en strejk 1931. Den som gjorde sidan har klippt bort poliserna ur bilden och skriver: ”Det var alldeles lugnt.” Varför är det ett missbruk av historien?', 'Bilden är ändrad med flit och visar något falskt.',
    [['Bilden är så gammal att den inte får visas på nätet.','Är det åldern som är problemet? Vad har hänt med bilden?'],['Bilden är tagen av en fotograf som kan ha haft en åsikt.','Det kan den ha haft. Men vad gjorde den som gjorde sidan?']],
    ['Vad har personen gjort med fotot?','Jämför originalet och den nya bilden. Vad kan den som ser sidan inte få veta?'],
    'Att välja en bild är inte missbruk, för man måste alltid välja. Men att ändra en källa och dölja det är att lura. Den som tittar kan inte upptäcka det själv. Ett sätt att kontrollera är att leta upp originalet i ett arkiv.'),
  N('En historiker granskar en film om 1700-talet. Av 20 scener har 14 stöd i källor (skrivet för övningen). Hur många procent av scenerna saknar stöd?', 30,
    [[70,'Så många procent har stöd. Vad frågar uppgiften efter?'],[6,'Så många scener saknar stöd. Hur många procent är 6 av 20?']],
    ['Hur många scener saknar stöd?','Räkna ut 6 av 20. Hur många blir det av 100?'],
    '20 − 14 = 6 scener. 6 / 20 = 0,30 = 30 procent. Att en scen saknar stöd betyder inte alltid att den är fel. Ibland finns det helt enkelt inga källor, och då måste filmaren gissa.'),
  V('I en spelfilm möts två berömda personer på ett kafé. I verkligheten träffades de aldrig, men de skrev brev till varandra. Varför kan en filmare göra så?', 'Mötet gör brevens idéer tydliga för publiken.',
    [['Mötet bevisar att historikerna har haft fel.','Kan en scen i en film vara ett bevis? Vad bygger historiker på?'],['Mötet räknas som sant, för båda personerna har funnits.','Räcker det att två personer har funnits för att de ska ha träffats?']],
    ['Vad är roligast att titta på: två som pratar eller två som skriver?','Vad vill filmaren att publiken ska förstå?'],
    'En spelfilm ska berätta och beröra, inte bevisa. Den kan vara trogen idéerna men ändra händelserna. Då är den ingen bra källa till vad som hände. Många filmer skriver i slutet vad som är ändrat, och det är till hjälp för publiken.'),
  O('Så kan något påhittat bli något som ”alla vet”. Ordna händelserna.', ['En historiker letar i arkiv och hittar inga tecken på någon gång.','Barn som läste skolboken blir vuxna och visar turister var gången låg.','En författare hittar på en hemlig gång under slottet i en roman.','En skolbok skriver av romanen som om det vore fakta.'], 'CDBA',
    ['Var kom idén om gången ifrån först?','Vilka behöver ha läst om den innan de kan visa den för turister?'],
    'Författaren hittar på (C), och skolboken kopierar (D). Läsarna för den vidare som vuxna (B), tills någon prövar den mot källor (A). Ju fler som berättar något, desto sannare känns det. Men antalet berättare är inget bevis.', 'Vem hittade på det, och vem trodde på det efter det? Följ berättelsen från person till person.'),
  T('Idrottsföreningen Vikby IK grundades 1926. År 2026 firar den att den är precis 100 år med en match och gamla foton (skrivet för övningen). Vad kallas en sådan fest när något fyller ett jämnt antal år? Skriv ett ord.', 'jubileum', ['jubileet','ett jubileum','jubileer','jubileumsfest','jubileumsår','100-årsjubileum'],
    [['födelsedag','Det liknar en födelsedag. Men vilket ord används för städer, företag och föreningar?'],['invigning','En invigning är när något öppnas första gången. Vad heter det när man firar många år efteråt?']],
    ['Vilket ord hör ihop med att jubla?','Ordet börjar på jub- och slutar på -um.'],
    'Det kallas jubileum. Då används historien mycket. Föreningen kan vilja tacka dem som var med förr och locka nya medlemmar. Samma fest kan alltså ha flera syften.', 'Ordet börjar som ”jubla”. Hur slutar det?'),
  V('I ett friluftsmuseum får besökarna baka bröd i en stuga från 1850. På en skylt står det: ”Så levde alla i Sverige.” Stugan tillhörde en bonde med stor gård. Hur kan skylten bli bättre?', 'Den kan berätta vem som bodde där och vilka som inte levde så.',
    [['Den kan få ett äldre årtal, för då levde alla på det sättet.','Hade alla likadana liv tidigare? Vilket ord är problemet?'],['Den kan säga att alla i Europa levde så och inte bara i Sverige.','Blir det mer rätt om man byter till ett större område?']],
    ['Vilket ord i texten på skylten är problemet?','Tänk på en piga, en renskötare och en fabrikör år 1850. Bodde de så här?'],
    'Ordet ”alla” stämmer inte. En rik bonde, en piga och en arbetare i staden hade olika liv. Museet gör något bra när besökare får pröva. Men det måste säga vems vardag det är som visas.'),
  V('På ett mjölkpaket finns en teckning av en liten röd ladugård med tre kor. Mjölken kommer från en modern gård med flera hundra kor. Vilken fråga hjälper dig mest att granska bilden?', 'Vad vill företaget att jag ska känna när jag ser den?',
    [['Vilket år lärde sig människor att mjölka kor?','Det är en intressant fråga. Men säger svaret något om bilden på paketet?'],['Hur många liter mjölk ger en ko varje dag?','Hjälper svaret dig att förstå varför teckningen ser ut som den gör?']],
    ['Vem har valt teckningen, och varför?','Jämför teckningen med gården. Varför visar paketet inte gården?'],
    'Bilden väcker en känsla av förr i tiden: lugnt, litet och naturligt. Sådan längtan till en svunnen tid kallas nostalgi. Företaget ljuger kanske inte, men det låter bilden säga något annat än verkligheten. Då är det bra att fråga vem och varför.')
];
const B3 = [
  V('Läs texten. Vad är Selma och Hamza egentligen oense om?', 'Om ett gatunamn hyllar en person eller påminner om en tid',
    [['Om Otto Berker lät barn arbeta på natten i sin fabrik','Säger Hamza emot forskningen? Vad vill Hamza att skylten ska berätta?'],['Om staden ska berätta om sin historia eller vara tyst','Vad vill Selma att gatan ska heta i stället? Är det att vara tyst?']],
    ['Vad säger var och en att ett gatunamn är?','Leta efter meningarna som börjar ”Ett gatunamn är …”.'],
    'Båda godtar fakta om Berker, och båda vill berätta om arbetarna. Men Selma ser namnet som en hyllning, och Hamza ser det som ett minne av tiden. Den som ser vad oenigheten gäller kan hitta en lösning, till exempel det tredje förslaget.', GATAN),
  V('Läs texten. Vilken fråga bör museet svara på för att hjälpa både Selma och Hamza?', 'Varför valde staden just det namnet 1921, och vem fick bestämma?',
    [['Hur många personer bor på Berkers gata i dag?','Säger antalet något om varför gatan fick sitt namn?'],['Vad skulle Otto Berker själv ha tyckt om att byta namn?','Går det att ta reda på? Vad behöver man veta om beslutet i stället?']],
    ['Vad behöver man veta för att avgöra om namnet var en hyllning?','Pröva varje fråga: går den att besvara med källor, och ändrar svaret diskussionen?'],
    'Protokoll från 1921 kan visa om staden ville tacka för sjukhuset och om någon protesterade då. Det påverkar bådas argument. Museet kan ge kunskap, men det kan inte bestämma. Vilket namn gatan ska ha är till slut en politisk fråga.', GATAN),
  V('Bron i Sundby byggdes 1742 av folk från två byar. I ett tal säger en ledare från den ena byn: ”År 1742 byggde vi bron. Den är vår.” Årtalet är rätt. Vad är problemet?', 'Talet säger inget om den andra byns arbete.',
    [['Talet säger inget om hur lång bron är.','Skulle längden ändra vem som har rätt till bron?'],['Talet säger fel, för 1742 fanns inga broar.','Vad står det om årtalet i frågan?']],
    ['Vilka byggde bron?','Vad kan den som lyssnar tro som inte stämmer?'],
    'En berättelse kan bestå av sanna delar och ändå ge fel bild, om något viktigt saknas. Här används historien för att kräva något i dag. Då räcker det inte att kontrollera årtalet. Man måste också fråga vad som inte sägs.'),
  V('Ett dataspel utspelar sig i 1400-talets Lübeck. Historiker har hjälpt till med husen och kläderna. Huvudpersonen och kuppen mot stadens råd är påhittade. Hur bör en elev använda spelet i ett arbete om 1400-talet?', 'Som en bild av miljön, men inte av vad som hände',
    [['Som källa till vad som hände, för historiker har varit med','Vad hjälpte historikerna till med? Vad är påhittat?'],['Inte alls, för det finns inget sant i något som är ett spel','Vad vet du om husen och kläderna i det här spelet?']],
    ['Vilka delar har historiker arbetat med, och vilka har de inte det?','Dela spelet i två högar: det som bygger på källor och det som är påhittat.'],
    'Samma spel kan vara bra i en fråga och dåligt i en annan. Eleven bör ändå kontrollera miljön mot en bok eller ett museum. Den som avfärdar allt missar det som går att lära sig.'),
  N('En historiker räknar sidor i två läroböcker. I boken från 1960 handlar 6 av 120 sidor om kvinnor. I boken från 2020 är det 36 av 150 sidor (skrivet för övningen). Med hur många procentenheter har andelen ökat?', 19,
    [[30,'Det är hur många fler sidor det är. Hur stor del av varje bok är det?'],[24,'Så stor är andelen i boken från 2020. Hur stor var den 1960?'],[5,'Så stor är andelen i boken från 1960. Hur stor var den 2020?']],
    ['Hur många procent är 6 av 120?','Räkna ut andelen för varje bok. Procentenheter är skillnaden mellan de två procenttalen.'],
    '6 / 120 = 5 procent, och 36 / 150 = 24 procent. 24 − 5 = 19 procentenheter. Kvinnorna i historien blev inte fler mellan 1960 och 2020. Det är synen på vad som är viktigt att berätta som har ändrats.'),
  O('I staden Lunda tog skolan förr ifrån barn deras modersmål (skrivet för övningen). Ordna hur staden tar itu med sin historia.', ['Forskarna lämnar en rapport om vad skolan gjorde.','Stadens ledare ber om ursäkt på ett öppet möte.','Staden ger forskare i uppdrag att läsa skolans arkiv.','Några som gick i skolan berättar offentligt vad de var med om.'], 'DCAB',
    ['Vad fick staden att börja undersöka?','Kan ledarna veta vad de ska be om ursäkt för innan rapporten är klar?'],
    'Berättelserna kom först (D) och ledde till uppdraget (C). Rapporten visade vad skolan hade gjort (A), och sedan bad ledarna om ursäkt (B). Vetenskap och moral hör ihop här: kunskapen gör ursäkten trovärdig.', 'Vems röster var det som satte i gång allt? Vad behövdes före ursäkten?'),
  T('Berättelser om förr kan hjälpa en grupp att känna: det här är vi. Vilket ord betyder känslan av vem man är och vad man hör ihop med? Skriv ett ord.', 'identitet', ['identiteten','en identitet','identiteter','självbild'],
    [['personlighet','Det är hur en person är. Vilket ord används också om grupper och länder?'],['kultur','Kultur är det en grupp gör och delar. Vad kallas själva känslan av att höra dit?']],
    ['Vilket ord finns i början av ”id-kort”?','Id är en förkortning. Vilket långt ord är det en förkortning av?'],
    'Det kallas identitet. En person kan ha flera på samma gång, till exempel som göteborgare, musiker och barnbarn. Historiebruk kan stärka en grupp. Men det kan också stänga andra ute, om berättelsen säger att bara några hör dit.', 'Vad står id för i id-kort? Utgå från det.'),
  V('Ett museum har färglagt svartvita foton från 1908. Forskare vet färgen på uniformerna men har gissat resten. Besökarna säger att människorna känns närmare. Vad bör museet göra?', 'Visa bilderna och berätta vad som är känt och vad som är gissat',
    [['Visa bilderna utan text, så att känslan inte förstörs','Vad kan besökarna tro om de inte får veta att något är gissat?'],['Sluta visa bilderna, för en ändrad bild lär aldrig ut något','Vad säger besökarna att de får ut av bilderna? Finns det ett sätt att behålla det?']],
    ['Vad vinner besökaren på färgerna, och vad kan besökaren missförstå?','Leta efter ett svar som tar vara på fördelen och löser problemet.'],
    'Färgerna kan väcka intresse, men de är inte en del av originalet. Skillnaden mot att lura någon är att museet är öppet med vad det har gjort. Samma regel gäller bilder som en dator har skapat: berätta hur de har kommit till.'),
  V('Vid floden Ister stred två riken 1514. I det ena landet firar man dagen som en seger. I det andra håller man en stilla minnesstund (skrivet för övningen). Vad visar det?', 'Samma händelse kan betyda olika för dem som minns.',
    [['Ett av länderna måste ha fel om att slaget ägde rum.','Säger något av länderna att det inte hände?'],['Båda länderna har glömt vad som hände vid floden.','Skulle de samlas varje år om de hade glömt?']],
    ['Vad är lika i de två ländernas minne, och vad är olika?','Skilj på händelsen och känslan. Vilken av dem är de oense om?'],
    'Händelsen är densamma, men den betyder seger för den ena och förlust för den andra. Berättar man bara den ena sidan blir bilden halv. Därför har några länder skrivit gemensamma läroböcker, till exempel Tyskland och Frankrike.')
];

omrade({ arskurs:'9', amne:'historia', omrade:'demokratisering-och-okad-globalisering-cirka-1900-till-nutid', namn:'Demokratisering och ökad globalisering, cirka 1900 till nutid',
  vadKanDu:[
    { del:'historia-ak9-kalla-kriget', spar:1, uppgift:A1[0] },
    { del:'historia-ak9-historiebruk', spar:1, uppgift:B1[0] },
    { del:'historia-ak9-kalla-kriget', spar:1, uppgift:A1[5] },
    { del:'historia-ak9-historiebruk', spar:2, uppgift:B2[2] },
    { del:'historia-ak9-kalla-kriget', spar:2, uppgift:A2[0] },
    { del:'historia-ak9-historiebruk', spar:2, uppgift:B2[7] },
    { del:'historia-ak9-kalla-kriget', spar:3, uppgift:A3[7] },
    { del:'historia-ak9-historiebruk', spar:3, uppgift:B3[2] }
  ],
  delar:{
    'historia-ak9-kalla-kriget':{
      titel:'Kalla kriget',
      forklaring:[
        'Efter andra världskriget fanns två [[supermakter|supermakt]]: USA och Sovjetunionen. Runt USA bildades ett block med [[Nato|nato]]. Runt Sovjetunionen bildades ett annat med [[Warszawapakten|warszawapakten]]. I öst var länderna diktaturer med [[planekonomi]]. I väst fanns många demokratier, men USA stödde också diktaturer.',
        'Supermakterna krigade aldrig direkt mot varandra, för båda hade [[kärnvapen]]. De tävlade i stället med vapen, rymdfärder och [[propaganda]]. De stödde också olika sidor i krig, till exempel i Korea och Vietnam. Där var kriget inte kallt.',
        'Flera gånger var läget farligt, till exempel i Berlin 1948 och på Kuba 1962. Ledarna löste kriserna genom att förhandla. Människor på båda sidor levde vanliga liv men med olika regler och frihet.',
        'Sverige var [[alliansfritt|alliansfri]]. På 1980-talet hade Sovjetunionen dålig ekonomi. Ledaren Gorbatjov ville förändra landet och gav människor mer frihet. År 1989 öppnades Berlinmuren efter stora protester, och 1991 upplöstes Sovjetunionen. Då var kalla kriget slut.'
      ],
      exempel:{ titel:'Exempel: hur blev Korea två länder?', steg:[
        'Före: Japan styrde Korea fram till 1945.',
        'Beslut: när Japan förlorade tog Sovjetunionen hand om norra delen och USA om södra.',
        'Följd: 1948 bildades två stater med olika styre.',
        'Krig: 1950 anföll nord syd. Stormakter hjälpte var sin sida. Kriget slutade 1953 nästan där det började.',
        'Slutsats: en gräns som två supermakter drog delar ännu ett folk.'
      ] },
      ord:{
        'järnridån':'Ett namn på gränsen mellan öst och väst i Europa under kalla kriget.',
        'supermakt':'Ett land som är så starkt att det påverkar hela världen.',
        'nato':'En försvarsallians från 1949 med USA, Kanada och länder i Västeuropa. Den finns kvar i dag.',
        'warszawapakten':'Sovjetunionens allians med länder i Östeuropa, 1955–1991.',
        'allians':'Länder som har lovat att hjälpa varandra i krig.',
        'alliansfri':'Att inte vara med i någon militär allians.',
        'kärnvapen':'Vapen med mycket stor sprängkraft.',
        'planekonomi':'När staten bestämmer vad som ska tillverkas och vad det ska kosta.',
        'marknadsekonomi':'När företag och köpare till stor del bestämmer vad som tillverkas.',
        'propaganda':'Information som ska få människor att tycka på ett visst sätt.',
        'kommunism':'En idé om att staten ska äga fabriker och jord så att alla får det lika.',
        'robot':'Här: ett vapen som flyger av sig självt mot ett mål.',
        'neutral':'Att inte ta ställning för någon sida i ett krig.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{
        uppgift:'Varför tog kalla kriget slut? Förklara minst två orsaker och hur de hänger ihop. Du kan till exempel skriva om ekonomin i Sovjetunionen, Gorbatjovs förändringar eller människors protester. Ge ett exempel på en händelse. Skriv också om en följd. Skriv 6–8 meningar.',
        checklista:['Jag förklarar minst två orsaker och hur de hänger ihop.','Jag ger ett exempel på en händelse.','Jag skriver om en följd.','Jag har skrivit 6–8 meningar.'],
        exempel:'En orsak var att … Det ledde till att … Samtidigt …',
        modell:{
          1:'En orsak var att Sovjetunionens ekonomi gick dåligt. Vapnen kostade mycket pengar. Därför ville ledaren Gorbatjov förändra landet. Människor fick tala friare. Då vågade fler protestera, och 1989 öppnades Berlinmuren. En följd var att Tyskland blev ett land igen.',
          2:'Kalla kriget tog slut av flera orsaker. Sovjetunionen lade mycket pengar på vapen, och i affärerna saknades varor. Gorbatjov försökte lösa det genom att ge människor mer frihet. Då blev det också möjligt att protestera utan att trupper kom. I Polen fick motståndare till partiet ställa upp i ett val 1989. Samma höst öppnades Berlinmuren efter stora demonstrationer. En följd var att länderna i Östeuropa kunde välja sina egna regeringar. Till slut upplöstes också Sovjetunionen.',
          3:'Ingen enda orsak räcker för att förklara varför kalla kriget tog slut. Sovjetunionens dåliga ekonomi gjorde att ledningen måste ändra något. Gorbatjov valde öppenhet och lät bli att skicka trupper till Östeuropa. Det valet gjorde stor skillnad, för 1956 hade sovjetiska trupper slagit ner upproret i Ungern. Men friheten användes av människor som länge hade velat ha förändring. När Polen höll val och ingen stoppade det vågade fler, och i november 1989 öppnades Berlinmuren. En följd var att Tyskland enades, en annan att många i öst förlorade sina arbeten. Ekonomin, ledarens beslut och folkets mod förstärkte alltså varandra.'
        }
      }
    },
    'historia-ak9-historiebruk':{
      titel:'Hur används historia?',
      forklaring:[
        '[[Historiebruk]] betyder att människor använder historien i dag. Forskare vill ta reda på vad som hände. Det kallas [[vetenskapligt]] bruk. Andra vill förstå vem de själva är. Det kallas [[existentiellt]].',
        'Historien kan också användas [[moraliskt]], för att erkänna en orättvisa. Den kan användas [[politiskt]], för att skapa gemenskap eller få stöd för en idé. Företag använder den [[kommersiellt]], för att sälja.',
        'Samma historia kan användas på flera sätt samtidigt. Ställ därför tre frågor: Vem använder historien? Hur? Varför?',
        'Ibland ändrar någon historien med flit eller döljer något viktigt för att lura andra. Då är det ett [[missbruk]]. Det bästa skyddet är att jämföra med källor.'
      ],
      exempel:{ titel:'Exempel: en sång om en gammal strejk', steg:[
        'Vem? En kör av pensionerade hamnarbetare.',
        'Hur? De sjunger om strejken 1909 på torget varje år.',
        'Varför? Några vill minnas sina farföräldrar. Andra vill att folk ska tänka på arbetares rättigheter i dag.',
        'Sorter: både existentiellt och politiskt historiebruk.',
        'Kontroll: sången säger att alla i staden strejkade. Tidningar från 1909 visar att det var ungefär hälften.'
      ] },
      ord:{
        'historiebruk':'Hur människor använder historien i dag, och varför.',
        'vetenskapligt':'För att ta reda på vad som har hänt, med källor som andra kan kontrollera.',
        'existentiellt':'För att förstå vem man är och var man hör hemma.',
        'moraliskt':'För att erkänna och lära av något som var fel.',
        'politiskt':'För att skapa gemenskap eller få stöd för en idé.',
        'kommersiellt':'För att tjäna pengar.',
        'missbruk':'När någon ändrar eller döljer historien för att lura andra.',
        'källa':'Något som berättar om det som har hänt, till exempel ett brev eller ett föremål.',
        'hyllning':'När man visar att man ser upp till någon.',
        'arkiv':'En plats där gamla papper och bilder sparas.',
        'procentenhet':'Skillnaden mellan två procenttal.'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{
        uppgift:'Staden Ådala fyller 300 år (skrivet för övningen). Det finns två förslag. Förslag 1: en utställning där historiker berättar om både rikedomen och fattigdomen i staden. Förslag 2: en fest med gamla kläder, försäljning och tal om ”den lyckliga staden”. Jämför hur historien används i de två förslagen. Vem gör det, hur och varför? Skriv också vad som kan saknas i ett av dem. Skriv 6–8 meningar.',
        checklista:['Jag använder frågorna vem, hur och varför.','Jag nämner minst två sorters historiebruk.','Jag skriver vad som kan saknas i ett av förslagen.','Jag har skrivit 6–8 meningar.'],
        exempel:'I det första förslaget är det … som använder historien. Syftet är att … Det andra förslaget …',
        modell:{
          1:'I utställningen är det historiker som använder historien. De vill berätta vad som hände. Det är vetenskapligt historiebruk. På festen säljer man saker för att tjäna pengar. Det är kommersiellt historiebruk. I talen om den lyckliga staden saknas de som var fattiga.',
          2:'De två förslagen använder samma historia på olika sätt. I utställningen visar historiker vad källorna säger, även om det som var orättvist. Det är vetenskapligt och delvis moraliskt historiebruk. Festen ordnas av staden och av försäljare. Den är kommersiell, men den är också politisk, för den ska skapa gemenskap. Det är inte fel att ha roligt tillsammans. Men talen om en lycklig stad utelämnar dem som var fattiga. En skylt på festen kan visa vägen till utställningen.',
          3:'Båda förslagen firar samma stad, men de svarar på olika frågor. Historikerna frågar vad som hände och visar källor som andra kan pröva. De som ordnar festen frågar hur invånarna ska känna sig, och de använder historien politiskt och kommersiellt. Festen når troligen fler, också barn och nyinflyttade. Därför spelar det stor roll vad som sägs i talen. Uttrycket ”den lyckliga staden” döljer att många var fattiga och ger en halv bild. Bäst blir det om historikerna får hjälpa till med talen. Då bygger gemenskapen på en sann berättelse.'
        }
      }
    }
  } });
})();
/* === SLUT: demokratisering-och-okad-globalisering-cirka-1900-till-nutid === */
