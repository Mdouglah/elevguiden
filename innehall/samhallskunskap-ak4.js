/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: individer-och-gemenskaper === */
/* Samhällskunskap åk 4: Individer och gemenskaper. Fakta kontrollerade 2026-12-25. */
/* Alla texter, namn och mätvärden är skrivna för övningen. */
(function(){

/* V(fråga, rätt svar, [[felsvar, förklaring], …], [ledtrådar], lösning, tillägg) */
const V = (prompt, ratt, fel, hints, solution, mer = {}) => fast({ kind:'choice', instr:'Välj det svar som passar bäst.', prompt,
  options:[ratt, ...fel.map(f => f[0])], answer:ratt, hints, solution,
  diagnose: raw => { const f = fel.find(x => x[0] === raw); return f ? f[1] : null; }, ...mer });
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

const BYGG = TEXT('Fredag i byggklubben', 'I byggklubben visar alla sina byggen på fredagar. De andra brukar säga ”snyggt”. Mer än så säger ingen.',
  'Tages bro rasar varje gång. Tage vill gärna ha tips, men vågar inte fråga. Så gör man ju inte här.',
  'En dag säger Maryam:',
  '– Kan vi inte säga en sak som är bra och ställa en fråga?',
  'De provar. Då berättar Tage om bron. Tre personer har idéer. Nästa fredag står bron stadigt. Och två andra har börjat be om hjälp.');
const NADJA = TEXT('Två kvällar i veckan', 'På tisdagar är Nadja i teatergruppen. Där pratar alla högt och skämtar mycket. Den som har en idé ropar ut den. Nadja ropar mest av alla.',
  'På torsdagar spelar Nadja schack. Där är det tyst. Man viskar om man måste säga något. Nadja sitter still i en timme och tänker.',
  'En kväll kommer mamman till en kompis i schackklubben förbi teatern.',
  '– Är det där Nadja? säger hon förvånat. Jag trodde att Nadja var en tyst person.');
const ROST = TABELL('Vilket tema vill klassen ha? (skrivet för övningen)', ['Tema','Räcka upp handen','Hemliga lappar'], [['Rymden','17','10'],['Havet','3','8'],['Djur','2','4']]);

const G1 = [
  V('Fem barn bygger en koja. Sanna ritar, Bilal bär grenar och Kajsa knyter rep. Vad är det Sanna, Bilal och Kajsa har i gruppen?', 'Olika roller',
    [['Olika normer','En norm är en oskriven regel. Vad berättar meningen om i stället?'],['Olika grupper','Bygger de samma koja eller var sin?']],
    ['Gör alla samma sak, eller har var och en sin uppgift?','Tänk på en teater. Vad kallas det som varje person spelar?'],
    'En roll är den uppgift eller plats man har i en grupp. Här har var och en sin uppgift, och tillsammans blir det en koja.'),
  V('I kören blir alla tysta när ledaren lyfter handen. Ingen har skrivit ner det. Alla bara vet. Vad är det exempel på?', 'En norm',
    [['En lag','Lagar gäller i hela landet och är nedskrivna. Är det så här?'],['En roll','En roll är en persons uppgift. Vad är det som alla i kören följer?']],
    ['Är regeln skriven eller oskriven?','Tänk på vad det heter när alla vet hur man brukar göra.'],
    'En norm är en oskriven regel för hur man ska vara. Man lär sig den genom att se hur andra gör.'),
  V('Vad visar tabellen om Elliot?', 'Elliot hör till flera grupper.',
    [['Elliot får bara ha en grupp i taget.','Hur många rader finns det för samma vecka?'],['Elliot är tillsammans med samma personer jämt.','Jämför den högra kolumnen, rad för rad. Står det samma sak?']],
    ['Vilka är Elliot tillsammans med på onsdagen? Och på lördagen?','Räkna raderna. Varje rad är en egen grupp.'],
    'Elliot hör till en kör, en familj och en schackklubb samtidigt. Så är det för de flesta. Man kan höra till många grupper.',
    TABELL('Elliots vecka', ['Dag','Vad?','Med vem?'], [['Måndag','sjunger','kören'],['Onsdag','lagar mat','mormor och morbror'],['Lördag','spelar schack','schackklubben']])),
  V('Vad har de tre familjerna gemensamt?', 'De som är med hör ihop.',
    [['Alla har lika många vuxna.','Hur många vuxna finns i varje familj? Räkna.'],['Alla bor på en enda plats.','Läs om Li en gång till. Var bor Li?']],
    ['Vad är olika i familjerna? Vad blir då kvar som är lika?','Pröva varje svar på alla tre barnen.'],
    'Familjer kan se ut på många sätt. Det som är lika är att människorna hör ihop. En familj är en grupp.',
    TEXT('Tre familjer', 'Mira bor med sina två mammor och en lillebror.', 'Samuel bor med sin pappa och sin farmor.', 'Li bor varannan vecka hos sin mamma och varannan vecka hos sin pappa.')),
  V('Yusuf är ny i dansgruppen och känner ingen. Efter några veckor hejar alla på Yusuf. Yusuf känner: ”Här hör jag hemma.” Vad har Yusuf fått?', 'Tillhörighet',
    [['Grupptryck','Känns det som att Yusuf måste göra något? Eller är det en annan känsla?'],['En oskriven regel','En regel säger hur man ska göra. Vad är det Yusuf känner?']],
    ['Vad känner Yusuf nu som inte fanns i början?','Titta på de sista orden. Vilket av svaren betyder att höra till?'],
    'Tillhörighet är känslan av att höra till en grupp. Den kan göra att man känner sig trygg.'),
  V('I läsgruppen berättar alla om böcker de tycker om. Nora brukar inte läsa hemma. Nu lånar Nora också en bok. Hur har gruppen påverkat Nora?', 'Nora har fått lust att prova något.',
    [['Nora har blivit tvingad att läsa.','Säger någon att Nora måste? Vad är det som får Nora att låna boken?'],['Nora har inte påverkats alls.','Vad gör Nora nu som Nora inte gjorde förut?']],
    ['Vad gör Nora annorlunda nu?','Att påverka betyder att få någon att tycka eller göra något. Vad har de andra gjort?'],
    'Grupper påverkar oss, ofta utan att någon tänker på det. Här gav gruppen Nora en god idé.'),
  V('Tre saker gäller på samma fritids. Vilken av dem är en skriven regel?', 'På en skylt står det: ”Inga skor i hallen.”',
    [['De flesta sitter på samma plats vid mellanmålet.','Har någon skrivit att de ska göra så? Eller har det bara blivit så?'],['De som kommer brukar säga hej till de andra.','Var står det? Eller är det något man bara gör?']],
    ['Vilken av dem kan man läsa sig till?','Normer är oskrivna. Leta efter den som inte är det.'],
    'Skylten är skriven, så alla kan läsa regeln. De andra två är normer. Dem märker man genom att se hur folk gör.'),
  O('Haris är ny i en grupp som odlar grönsaker. Ordna det som händer.', ['En vecka senare gör Haris likadant utan att fråga.','Haris kommer till odlingen för första gången.','Haris ser att alla sköljer sina verktyg.'], 'BCA',
    ['Var måste Haris vara för att kunna se vad de andra gör?','Först ser man en norm. Sedan kan man följa den.'],
    'Haris kommer dit (B), ser hur de andra gör (C) och gör sedan likadant (A). Så lär man sig ofta en norm.', 'Kan Haris göra som de andra innan Haris har sett dem?'),
  V('I skolan är Amina elev. I simklubben hjälper Amina de yngre. Hemma är Amina storasyskon. Vad visar det?', 'En person kan ha flera roller.',
    [['Amina måste välja en av rollerna.','Har Amina valt bort någon grupp? Hur många roller räknar du till?'],['Rollen är densamma i alla grupper.','Är det samma sak att vara elev som att hjälpa yngre?']],
    ['Vad är Amina på varje plats?','Räkna platserna. Räkna sedan rollerna.'],
    'Vi har olika roller i olika grupper. Amina lär sig i en grupp och hjälper andra i en annan.')
];
const G2 = [
  V('Vilken norm fanns i byggklubben i början?', 'Man säger bara att byggena är snygga.',
    [['Man frågar alltid de andra om tips.','Vågar Tage fråga i början? Varför inte?'],['Man måste bygga en bro varje fredag.','Bygger alla en bro? Vad brukar de säga till varandra?']],
    ['Vad brukar de andra göra när någon visar ett bygge?','Leta efter ordet ”brukar”.'],
    'Ingen hade skrivit regeln. Ändå sa alla bara ”snyggt”. Det är en norm.', BYGG),
  V('Vad blev följden av den nya normen?', 'Fler vågade be om hjälp.',
    [['Färre ville visa sina byggen.','Vad gör Tage och två andra när normen har ändrats?'],['Alla började bygga likadana broar.','Vem bygger en bro i texten? Vad gör de andra?']],
    ['Vad händer efter att de har provat Maryams idé?','Läs slutet av texten. Vad gör ”två andra”?'],
    'När det blev vanligt att ställa frågor kändes det tryggare att be om hjälp. En grupp kan ändra sina normer.', BYGG),
  V('Varför har grupperna olika normer?', 'De gör helt olika saker när de träffas.',
    [['Den ena gruppen är bättre än den andra.','Behöver båda grupperna låta likadant? Vad håller de på med?'],['Den ena gruppen har inga normer alls.','Står det något om hur man gör på båda raderna?']],
    ['Vad gör man i varje grupp?','Tänk dig att de bytte normer med varandra. Vad skulle hända?'],
    'Den som läser behöver lugn. Den som hejar vill höras. En norm som passar i en grupp kan bli konstig i en annan.',
    TABELL('Två grupper', ['Grupp','Så brukar man göra'], [['Läsgruppen','pratar tyst'],['Hejarklacken','sjunger högt']])),
  V('Fyra elever gör en affisch om vargar. Alla väljer att rita. Ingen tar rollen att skriva. Vad är den troligaste följden?', 'Texten blir inte klar.',
    [['Bilderna blir färre.','Hur många är det som ritar?'],['Alla blir klara mycket snabbare.','Vad är kvar att göra när bilderna är färdiga?']],
    ['Vilken uppgift tar ingen hand om?','Tänk på vad som ska finnas på affischen när den är klar.'],
    'När alla har samma roll blir något annat ogjort. Därför kan det vara bra att prata om rollerna först.'),
  V('I vilken situation gör grupptryck att Lo går emot sin egen vilja?', 'Lo säger att filmen är bra, fast Lo tycker tvärtom.',
    [['Lo skrattar åt samma film som de andra, för att den är rolig.','Tycker Lo som de andra, eller låtsas Lo?'],['Lo går hem när filmen är slut, precis som de andra gör.','Vill Lo stanna kvar? Finns det något som Lo egentligen vill?']],
    ['I vilken situation tycker Lo en sak men gör en annan?','Det räcker inte att alla gör likadant. Vad vill Lo själv?'],
    'Grupptryck är när gruppen påverkar vad man gör. Här säger Lo något annat än Lo tycker. Det är mycket vanligt, och Lo kan ändra sig.'),
  V('Tre personer gissar hur många bönor det är i en burk. Sedan får de höra varandras svar och gissa en gång till. Vad visar tabellen?', 'Två ändrade sig när de hörde de andra.',
    [['Ingen av dem ändrade sin första gissning.','Jämför Evas två tal. Är de lika?'],['Alla tre ändrade sig när de hörde de andra.','Titta på Sols två tal. Vad ser du?']],
    ['Vems tal är likadant båda gångerna?','Kom gissningarna närmare varandra eller längre ifrån?'],
    'Eva höjde sin gissning och Ravi sänkte sin. Sol höll fast. Ingen bad dem att ändra sig. Ändå påverkade gruppen dem.',
    TABELL('Bönor i burken (skrivet för övningen)', ['Namn','Först','Sedan'], [['Eva','40','60'],['Ravi','100','70'],['Sol','65','65']])),
  V('För hundra år sedan sa elever ofta ”magistern” till sin lärare. I dag säger de flesta elever lärarens förnamn. Vad visar det?', 'Normer kan ändras med tiden.',
    [['Normer är desamma i alla tider.','Säger elever samma sak nu som då?'],['Skolan hade inga normer förr.','Vad brukade eleverna säga då? Är inte det också en norm?']],
    ['Vad gjorde man då, och vad gör man nu?','Jämför de två meningarna. Är något annorlunda?'],
    'Det som var vanligt förr kan kännas ovanligt nu. Normer görs av människor. Därför kan de också ändras.'),
  V('Ali säger: ”Grupptryck är alltid dåligt.” Vad har Ali missat?', 'En grupp kan också få oss att göra något bra.',
    [['En grupp kan bara påverka den som är yngst i gruppen.','Påverkas vuxna också av andra? Vad säger Ali om hur trycket är?'],['En grupp kan aldrig få någon att ändra det hen gör.','Vad är grupptryck, om ingen ändrar sig?']],
    ['Vilket ord i Alis mening gör att den inte stämmer?','Finns det grupper där folk hjälper varandra att våga?'],
    'Om alla i en grupp plockar upp efter sig vill nog en ny person göra det också. Grupptryck kan alltså leda till både bra och dåliga saker.'),
  V('På lägret vill gruppen strunta i disken. Saga säger: ”Jag tänker hjälpa till.” Då säger Melvin: ”Jag med.” Hur kan Melvin påverka de andra?', 'Fler kan våga säga vad de tycker.',
    [['Ingen annan får ändra sig efter det.','Vad hände med Melvin efter att Saga hade sagt något?'],['Saga måste diska själv.','Hur många är det som ska hjälpa till nu?']],
    ['Är Saga ensam om att tycka så nu?','Tänk på hur det är att vara ensam och hur det är att vara två.'],
    'När två säger samma sak är det inte lika ensamt. Då kan fler våga. Så kan en person ändra en grupp.')
];
const G3 = [
  V('Vilken är den bästa förklaringen till att Nadja är tyst på torsdagar?', 'I schackklubben är normen en annan.',
    [['Nadja tycker inte om att spela schack.','Står det något om att Nadja inte trivs? Hur gör de andra i klubben?'],['Nadja är trött efter teatern i veckan.','Säger texten att Nadja är trött? Hur gör de andra i klubben?']],
    ['Hur gör alla andra på teatern? Och i schackklubben?','Jämför hur man pratar i de två grupperna.'],
    'I teatergruppen pratar alla högt. I schackklubben viskar man. Nadja följer normen på båda ställena.', NADJA),
  V('Vilken slutsats passar bäst?', 'Man kan visa olika sidor i olika grupper.',
    [['Man är bara sig själv i en av sina grupper.','Kan både den högljudda och den tysta vara riktiga Nadja?'],['Man blir en tyst person av att spela schack.','Är Nadja tyst på tisdagar också?']],
    ['Vad ser den som bara träffar Nadja på torsdagar?','Fundera på om en person kan vara på flera sätt utan att låtsas.'],
    'Den som bara ser Nadja i en grupp vet inte allt om Nadja. Vi har flera roller, och alla kan vara en del av oss.', NADJA),
  V('I en kompisgrupp pratar alla jämt om samma teveserie. Det är inte menat att vara elakt. Vem märker normen mest?', 'Den som inte har sett serien',
    [['Den som kan mest om serien','Får den personen vara med i pratet?'],['Den som kom på att prata om den','Är det något hinder för den personen?']],
    ['För vem blir det knepigt att vara med i pratet?','En norm syns ofta först när man inte passar in i den.'],
    'De som passar in tänker sällan på normen. Den som står utanför märker den direkt. Därför är det bra att fråga hur andra har det.'),
  V('Klassen röstar två gånger om samma sak. Vad är en rimlig förklaring till att det blev olika?', 'Några såg hur de andra röstade först.',
    [['Några fler elever var med andra gången.','Räkna ihop rösterna i varje kolumn. Blir det olika många?'],['Ingen ville egentligen välja rymden.','Hur många skrev rymden på sin lapp, när ingen såg?']],
    ['Vad är skillnaden mellan att räcka upp handen och att skriva en lapp?','Antalet elever är 22 båda gångerna. Vad mer var olika?'],
    'När man räcker upp handen ser alla vad man väljer. Då kan man påverkas av de andra. Med hemliga lappar är det tryggare att välja själv.', ROST),
  N('Hur många fler röster fick havet när rösterna var hemliga?', 5,
    [[8,'Det är alla röster på lapparna. Hur många hade havet redan?'],[11,'Du har lagt ihop talen. Vad betyder ”fler”?'],[7,'Det är hur mycket rymden ändrades. Vilken rad gäller frågan?']],
    ['Vilka två tal finns på raden om havet?','Fråga dig hur långt det är från det ena talet till det andra.'],
    '8 − 3 = 5. Havet fick 5 röster fler när rösterna var hemliga.', ROST),
  V('Vidar brukar vara den som skämtar i gruppen. En dag vill Vidar berätta om något allvarligt. Alla skrattar, för de tror att det är ett skämt. Vad visar det om roller?', 'En roll kan göra att andra inte ser hela personen.',
    [['En roll är något som man har för alltid.','Kan Vidar och gruppen göra på ett annat sätt nästa gång?'],['En roll har ingen betydelse för hur andra lyssnar på en.','Varför skrattade de andra?']],
    ['Vad väntar sig gruppen av Vidar?','Jämför det Vidar ville med det som de andra trodde.'],
    'Gruppen var van vid att Vidar skämtar. Därför hörde de inte att det var allvar. Man får byta roll, och gruppen kan hjälpa till genom att fråga.'),
  V('Du och en vuxen går till ett badhus för första gången. På en skylt står: ”Duscha innan du badar.” I bastun viskar alla, utan att det står någonstans. Vad är knepigast att veta i förväg?', 'Att man viskar i bastun',
    [['Att man ska duscha före badet','Hur kan en ny besökare få veta det?'],['Båda är lika knepiga att veta','Kan man läsa om båda på en skylt?']],
    ['Vilken av dem är skriven? Vilken är oskriven?','Tänk på hur en ny person får reda på varje sak.'],
    'Skylten går att läsa. Normen måste man märka genom att se på andra. Därför kan nya personer göra fel utan att mena det.'),
  V('Elsa säger: ”Jag följer inga normer.” Samma dag ställer sig Elsa sist i kön och säger tack för maten. Vad stämmer?', 'Elsa följer normer utan att tänka på det.',
    [['Elsa har rätt, för ingen har bett Elsa att göra så.','Behöver någon be en att följa en norm? Hur lär man sig den?'],['Elsa följer en lag om hur man ska stå i kö.','Finns det en sådan lag? Vad kallas en regel som inte är skriven?']],
    ['Vad gör Elsa som många andra också brukar göra?','Jämför det Elsa säger med det Elsa gör.'],
    'Att stå i kö och säga tack är normer. Vi är så vana vid många normer att vi inte märker dem.'),
  V('Några på fritids bygger en stad av lådor. De har hemliga namn på alla hus. Nya personer förstår inget och slutar komma. Vilken förändring ger fler en chans att höra till?', 'Att alltid förklara namnen för den som är ny',
    [['Att byta ut de hemliga namnen varje vecka','Vet den som är ny vad namnen betyder då?'],['Att bara de som kan namnen får bjuda in','Vad händer då med den som inte kan dem?']],
    ['Varför slutar de nya att komma?','Välj förändringen som tar bort just det hindret.'],
    'De nya vet inte vad namnen betyder. När någon förklarar kan de vara med. Då kan gruppen behålla sin stad och ändå ta emot fler.')
];

omrade({ arskurs:4, amne:'samhallskunskap', omrade:'individer-och-gemenskaper', namn:'Individer och gemenskaper',
  vadKanDu:[
    { del:'samhallskunskap-ak4-jag-och-gruppen', spar:1, uppgift:G1[0] }, { del:'samhallskunskap-ak4-jag-och-gruppen', spar:1, uppgift:G1[6] },
    { del:'samhallskunskap-ak4-jag-och-gruppen', spar:2, uppgift:G2[2] }, { del:'samhallskunskap-ak4-jag-och-gruppen', spar:2, uppgift:G2[7] },
    { del:'samhallskunskap-ak4-jag-och-gruppen', spar:3, uppgift:G3[2] }, { del:'samhallskunskap-ak4-jag-och-gruppen', spar:3, uppgift:G3[7] }
  ],
  delar:{
    'samhallskunskap-ak4-jag-och-gruppen': {
      titel:'Jag och gruppen',
      forklaring:[
        'Alla människor hör till flera [[grupper|grupp]]. Det kan vara en familj, en klass, en förening eller några vänner. Familjer ser olika ut.',
        'I en grupp har man olika [[roller|roll]]. En person kanske leder, en annan lyssnar och en tredje kommer på idéer. Du kan ha en roll i en grupp och en annan roll i nästa.',
        'Varje grupp har också [[normer|norm]]. De är oskrivna regler för hur man ska vara. En grupp kan ge [[tillhörighet]].',
        'Ibland gör vi som gruppen vill. Det kallas [[grupptryck]]. Det kan få oss att våga något bra. Men det kan också få oss att göra något vi inte vill. Känns det jobbigt kan du prata med en vuxen.'
      ],
      exempel:{ titel:'Exempel: En teatergrupp', steg:[
        'Grupp: Tio personer spelar teater tillsammans.',
        'Roller: Någon spelar kung. Någon annan sköter ljuset.',
        'Norm: Alla är tysta när någon står på scenen. Det står inte på något papper.',
        'Tillhörighet: Efteråt äter de smörgåsar ihop och känner att de hör till.'] },
      ord:{ 'grupp':'Två eller fler personer som hör ihop.', 'roll':'Den uppgift eller plats man har i en grupp.', 'norm':'En oskriven regel för hur man ska vara.', 'tillhörighet':'Känslan av att höra till en grupp.',
        'grupptryck':'När gruppen påverkar vad man gör.' },
      antal:8, spar:{ 1:G1, 2:G2, 3:G3 },
      skriv:{
        uppgift:'Hitta på en förening, till exempel en cirkusskola. Förklara vilka roller och normer som kan finnas där. Berätta hur gruppen kan påverka den som är ny. Skriv 3–5 meningar.',
        checklista:['Jag ger exempel på en roll.','Jag ger exempel på en norm.','Jag skriver hur gruppen påverkar den som är ny.','Jag har skrivit 3–5 meningar.'],
        exempel:'I cirkusskolan finns det flera roller, till exempel …',
        modell:{
          1:'I cirkusskolan finns en ledare. En norm är att man klappar när någon har övat. Då vågar den som är ny också prova.',
          2:'I orienteringsklubben har några rollen att visa kartan. Andra har med sig frukt. En norm är att alla väntar på den som kommer sist. Den som är ny kan känna sig trygg, för ingen blir lämnad.',
          3:'I filmklubben finns olika roller, till exempel den som filmar och den som skriver. En norm är att man aldrig avbryter när någon berättar om en idé. Den är oskriven, så den som är ny måste lyssna och titta på de andra. Normen gör att fler vågar prata. Men om alla alltid gillar samma sorts film kanske den som är ny inte vågar säga något annat.'
        }
      }
    }
  }
});

})();
/* === SLUT: individer-och-gemenskaper === */

/* === OMRÅDE: samhallsresurser-och-fordelning === */
/* Samhällskunskap åk 4: Samhällsresurser och fördelning. Fakta kontrollerade 2026-12-25. */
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

const HONUNG = TEXT('Karims bin', 'Karim har fem bikupor bakom sitt hus. Varje sommar säljer Karim honung på torget. En lördag i augusti säljer Karim honung för 1 600 kronor.',
  'Men allt är inte Karims att använda. Glasburkarna kostade 250 kronor. Platsen på torget kostade 150 kronor.',
  'En kund undrar varför honungen inte är billigare.',
  '– Bina arbetar gratis, säger Karim och skrattar. Men det gör inte jag! Och burkarna växer inte på träd.');
const MASKIN = TABELL('Två sätt att köpa en tvättmaskin (skrivet för övningen)', ['Sätt','Betalar','När?'], [['Spara först','4 000 kr','om 8 månader'],['Låna','4 400 kr','nu']]);

const P1 = [
  V('Hedda kör buss. En gång i månaden kommer det pengar från bussbolaget till Hedda. Varför får Hedda dem?', 'Det är lön för Heddas arbete.',
    [['Det är ränta på pengar som Hedda sparat.','Vem betalar ränta, en bank eller ett bussbolag?'],['Det är pengar som Hedda har lånat.','Ska pengar som man har arbetat för lämnas tillbaka?']],
    ['Vad gör Hedda för bussbolaget?','Tänk på vem som betalar, och vad den får i stället.'],
    'Hedda arbetar för bussbolaget. Därför får Hedda lön. Så tjänar många vuxna sina pengar.'),
  V('Familjen Nyström flyttar till en tom lägenhet. Vilken sak är mest ett behov?', 'En spis',
    [['En stor teve','Vad kan familjen inte klara sig utan? Pröva teven mot det.'],['Ett brädspel','Spelet är roligt. Men måste man ha det för att leva och må bra?']],
    ['Vad måste familjen kunna göra varje dag?','Ett behov är något man måste ha. En önskan är något man vill ha.'],
    'Man måste äta, och då behöver man kunna laga mat. Teven och spelet är önskningar. Önskningar är också okej att ha.'),
  T('Tove har pengar på ett sparkonto. Efter ett år lägger banken dit lite mer pengar. Vad kallas de pengarna?', 'ränta', ['räntan','en ränta','räntor','sparränta'],
    [['lön','Lön får man för ett arbete. Vad kallas det banken betalar till den som sparar?'],['lån','Ett lån ska betalas tillbaka. Vad kallas det banken betalar till den som sparar?']],
    ['Vad betalar banken till den som sparar?','Ordet börjar på r. Det finns i ordlistan.'],
    'Pengarna kallas ränta. Banken får använda pengarna som sparas och kan betala lite för det.', 'Det är inte lön, för Tove har inte arbetat för banken. Vad heter det då?'),
  N('Tove lägger 15 kronor i en burk varje vecka. Hur många kronor har Tove lagt i burken efter 4 veckor?', 60,
    [[19,'Du har lagt ihop 15 och 4. Hur många gånger lägger Tove 15 kronor?'],[45,'Det räcker till tre veckor. Hur många veckor är det?'],[50,'Räkna en gång till. Hur mycket är 15 + 15, och sedan lika mycket till?']],
    ['Hur många gånger lägger Tove pengar i burken?','Räkna ut två veckor först. Hur mycket blir det efter två veckor till?'],
    '4 · 15 = 60. Tove har lagt undan 60 kronor. Lite i taget kan bli mycket.'),
  O('Ordna det som händer med Heddas pengar.', ['Hedda betalar hyran.','Hedda arbetar en hel månad.','Hedda får sin lön.'], 'BCA',
    ['Vad gör Hedda för att få pengar?','Hedda behöver ha pengar innan hyran kan betalas.'],
    'Hedda arbetar (B), får lön (C) och kan betala hyran (A). Pengar tjänas först och används sedan.', 'Vad måste Hedda göra innan det blir någon lön?'),
  V('Vad använder Hedda mest pengar till?', 'Hyran',
    [['Maten','Titta på stapeln för mat. Finns det någon som är längre?'],['Resorna','Är den stapeln lång eller kort? Vilken är längst?']],
    ['Vilken stapel är längst?','Följ varje stapel åt höger. Vilken når längst?'],
    'Stapeln för hyra är längst, 8 000 kronor. Att ha någonstans att bo är ett behov, och det kostar ofta mycket.',
    STAPLAR('Heddas månad', 'kronor', 8000, 2000, [['Hyra', 8000],['Mat', 4000],['Resor', 1000],['Sparar', 1000]])),
  V('Idun vill köpa ett tält som kostar mer än Idun har just nu. Idun lägger undan lite pengar varje månad. Varför är det en bra plan?', 'Pengarna räcker till tältet längre fram.',
    [['Tältet blir billigare för varje månad.','Vad är det som ändras varje månad, tältets pris eller Iduns pengar?'],['Idun behöver inte betala för tältet då.','Vad ska pengarna som Idun lägger undan användas till?']],
    ['Vad händer med Iduns pengar för varje månad?','Att spara betyder att lägga undan pengar till senare.'],
    'Varje månad har Idun lite mer. Till slut räcker pengarna. Då behöver Idun inte låna.'),
  V('Hedda betalar maten med kort. Inga sedlar syns. Varifrån kommer pengarna?', 'Från Heddas konto i banken',
    [['Från affärens egen kassa','Vem är det som ska betala, och vem ska få pengar?'],['Från själva kortet','Finns det pengar inne i kortet? Vad är det kortet visar för affären?']],
    ['Vart kom Heddas lön när Hedda fick den?','Kortet är som en nyckel. Till vad?'],
    'Kortet hör ihop med ett konto. När Hedda betalar flyttas pengar från Heddas konto till affären. Då har Hedda mindre kvar.'),
  V('Stellan är 72 år och arbetar inte längre. Varje månad får Stellan ändå pengar. Vad är det troligaste?', 'Stellan får pension.',
    [['Stellan får lön.','Lön får man för ett arbete. Arbetar Stellan nu?'],['Stellan betalar ränta.','Får man pengar när man betalar, eller ger man bort dem?']],
    ['Vad får många äldre som har slutat arbeta?','Alla pengar kommer inte från lön. Tänk på Stellans ålder.'],
    'Pension är pengar som man får när man har blivit äldre och slutat arbeta. Den som är sjuk eller söker arbete kan också få stöd.')
];
const P2 = [
  N('Hur många kronor har Karim kvar när burkarna och platsen på torget är betalda?', 1200,
    [[1350,'Du har tagit bort burkarna. Kostade något mer?'],[1450,'Du har tagit bort platsen på torget. Kostade något mer?'],[2000,'Du har lagt till kostnaderna. Får Karim de pengarna eller betalar Karim dem?']],
    ['Vilka två saker har Karim betalat för?','Lägg ihop kostnaderna först. Ta sedan bort dem från pengarna som kom in.'],
    '250 + 150 = 400 och 1 600 − 400 = 1 200. Karim har 1 200 kronor kvar.', HONUNG),
  V('Vad menar Karim med att burkarna inte växer på träd?', 'Karim måste också betala för saker.',
    [['Burkar av glas är omöjliga att köpa.','Vad kostade glasburkarna?'],['Honungen borde vara helt gratis.','Karim svarar på varför honungen kostar pengar. Vad vill Karim förklara?']],
    ['Vad hade kunden undrat?','Leta efter vad burkarna kostade. Varför säger Karim det till kunden?'],
    'Det kostar pengar att sälja honung. Därför behöver Karim ta betalt. Resten är betalningen för Karims arbete.', HONUNG),
  V('Ellen behöver glasögon för att se tavlan. Ellen väljer mellan vanliga bågar och guldfärgade bågar som kostar mer. Vad är Ellens behov?', 'Att kunna se bra',
    [['Att ha guldfärgade bågar','Ser Ellen bättre med guldfärg?'],['Att ha två par glasögon','Hur många par behövs för att se tavlan?']],
    ['Vad klarar Ellen sig inte utan?','Dela upp saken i två: det man måste ha och det man gärna vill ha.'],
    'Behovet är att se. Färgen är en önskan. Samma sak kan alltså vara både ett behov och en önskan.'),
  N('En gitarr kostar 1 200 kronor. Bo har redan 400 kronor. Bo kan spara 100 kronor i månaden. Hur många månader tar det innan pengarna räcker?', 8,
    [[12,'Du har räknat som om Bo började från noll. Hur mycket har Bo redan?'],[4,'Så många månader motsvarar pengarna som Bo redan har. Hur mycket saknas?'],[16,'Du har lagt ihop pengarna. Ska det Bo redan har läggas till priset?']],
    ['Hur mycket pengar saknas?','Räkna först ut vad som är kvar till 1 200. Dela sedan upp det i hundralappar.'],
    '1 200 − 400 = 800 och 800 / 100 = 8. Det tar 8 månader.'),
  O('Idun sparar i en bank. Ordna det som händer.', ['Banken lägger till ränta.','Idun sätter in pengar på sitt sparkonto.','Idun tar ut pengarna och räntan.','Pengarna ligger kvar på kontot i ett år.'], 'BDAC',
    ['Vad måste Idun göra först?','Räntan kommer efter en tid. Vad gör pengarna under den tiden?'],
    'Idun sätter in pengar (B). De ligger kvar (D). Banken lägger till ränta (A). Sedan tar Idun ut allt (C).', 'Kan banken betala ränta innan Idun har satt in något?'),
  V('Tore lånar 5 000 kronor av banken. När allt är betalt har Tore lämnat tillbaka 5 400 kronor. Varför blev det mer?', 'Banken tar betalt för lånet.',
    [['Tore räknade fel på hur mycket det var.','Säg att Tore har räknat rätt. Vad är då resten?'],['Banken gav Tore ränta för lånet.','Vem betalade 400 kronor, och vem fick dem?']],
    ['Hur mycket mer blev det?','Den som sparar får ränta. Hur är det för den som lånar?'],
    'De 400 kronorna är ränta. Den som lånar betalar ränta till banken. Därför kostar det att låna.'),
  V('I januari kostar elen 600 kronor mer än vanligt för Hedda. Vilken utgift kan bäst vänta, om Hedda tänker på behov och önskan?', 'Konsertbiljetten',
    [['Medicinen','Är medicinen något Hedda kan vara utan?'],['Hyran','Vad händer om Hedda inte betalar för sitt boende?']],
    ['Vilka saker på listan måste Hedda ha?','En utgift är något man betalar för. Vilken av dem är en önskan?'],
    'Hyra, mat och medicin är behov. Konserten är en önskan. Den kan vänta tills Hedda har mer pengar över.',
    TABELL('Heddas utgifter (skrivet för övningen)', ['Utgift','Kostar'], [['Hyra','8 000 kr'],['Mat','4 000 kr'],['Medicin','300 kr'],['Konsertbiljett','600 kr']])),
  V('Selma tränar ett fotbollslag två kvällar i veckan. Selma får inga pengar för det. Vad stämmer?', 'Det är ett arbete, men utan lön.',
    [['Det är inget arbete, för det ger ingen lön.','Gör Selma något som andra har nytta av? Behövs det tid och kraft?'],['Det är ett lån som laget ska betala tillbaka.','Har någon lånat pengar? Vad är det Selma ger till laget?']],
    ['Vad gör Selma för laget?','Är det bara det man får betalt för som är viktigt?'],
    'Selma gör en viktig insats för laget utan att få lön. Att ta hand om barn eller laga mat hemma är också arbete utan lön.'),
  V('Mio säger: ”Banken ger ränta. Då får alla som har med banken att göra mer pengar.” Vad har Mio missat?', 'Den som lånar betalar ränta.',
    [['Den som sparar betalar ränta.','Vem får banken använda pengar från?'],['Banken har ingen ränta alls.','Vad kallas det som banken betalar på ett sparkonto?']],
    ['Finns det människor som gör något annat i banken än att spara?','Räntan kan gå åt två håll. Vem får den, och vem betalar den?'],
    'Ränta är pengar man får när man sparar, men betalar när man lånar. Därför beror det på vad man gör i banken.')
];
const P3 = [
  V('En jacka har kostat 500 kronor. Nu kostar den 400. Viggo har redan en bra jacka men säger: ”Om vi köper den sparar vi 100 kronor!” Vad har Viggo missat?', 'De har 400 kronor mindre efter köpet.',
    [['Jackan kostar egentligen 100 kronor.','Vad står det att den kostar nu?'],['De får 100 kronor av affären efter köpet.','Får de pengar i handen, eller betalar de?']],
    ['Hur mycket pengar går från Viggos familj till affären?','Jämför två val: att köpa jackan och att inte köpa den.'],
    'Priset är lägre, men de betalar ändå 400 kronor. Att spara är att lägga undan pengar. Behöver man en jacka kan det däremot vara ett bra köp.'),
  V('Leonie är 17 år och kan välja mellan två sommarjobb. Lönen är för en dag. Resan betalar Leonie själv. Vilket jobb ger mest pengar kvar efter en dag?', 'Jobbet i parken',
    [['Jobbet i kiosken','Vad måste Leonie betala varje dag för att komma till kiosken?'],['Jobben ger lika mycket','Ta bort resan från varje lön. Blir det samma tal?']],
    ['Vad är kvar av lönen när resan är betald?','Räkna en rad i taget: lönen minus resan.'],
    'Kiosken: 360 − 50 = 310 kronor. Parken: 320 − 0 = 320 kronor. Den högsta lönen gav alltså inte mest kvar.',
    TABELL('Två sommarjobb (skrivet för övningen)', ['Jobb','Lön','Resa'], [['Kiosken','360 kr','50 kr'],['Parken','320 kr','0 kr']])),
  V('Ture bor långt från sitt arbete. Dit går ingen buss. Sam bor mitt i en stad med bussar överallt. Båda vill ha en bil. Vad är den bästa slutsatsen?', 'Bilen är mer ett behov för Ture än för Sam.',
    [['Bilen är alltid en önskan, för den kostar mycket.','Kan något vara dyrt och ändå behövas? Hur tar sig Ture till arbetet?'],['Bilen är lika mycket ett behov för dem båda två.','Hur kan Sam resa? Kan Ture göra likadant?']],
    ['Vad händer för var och en om det inte finns någon bil?','Jämför hur de kan ta sig till arbetet.'],
    'Ture behöver bilen för att komma till sitt arbete. Sam kan ta bussen. Vad som är ett behov kan bero på hur man lever.'),
  V('En familj har fått sin tvättmaskin förstörd. Vilket är ett bra skäl för dem att låna, fast det kostar mer?', 'De behöver kunna tvätta redan nu.',
    [['De slipper betala tillbaka pengarna.','Vad betyder det att låna?'],['De betalar mindre pengar till slut.','Jämför talen i kolumnen ”Betalar”. Vilket är störst?']],
    ['Vad är bättre med att låna än att spara, enligt tabellen?','Titta på kolumnen ”När?”. Vad gör familjen under tiden?'],
    'Lånet kostar 400 kronor mer, men maskinen kommer direkt. Den som kan vänta betalar mindre. Vad som är bäst beror på hur familjen har det.', MASKIN),
  N('En klass behöver 1 800 kronor till en resa. De har redan 600 kronor. De säljer burkar med kakor. Varje burk ger 40 kronor. Hur många burkar behöver de sälja?', 30,
    [[45,'Du har räknat med hela resan. Hur mycket har klassen redan?'],[15,'Du har räknat med pengarna som klassen redan har. Hur mycket saknas?'],[60,'Du har lagt till de 600 kronorna. Ska de läggas till eller tas bort?']],
    ['Hur mycket pengar saknas?','Räkna ut vad som är kvar till 1 800. Fundera sedan på hur många gånger 40 ryms i det.'],
    '1 800 − 600 = 1 200 och 1 200 / 40 = 30. De behöver sälja 30 burkar.'),
  V('Hedda brukar spara lite varje månad. I februari gick cykeln sönder, och lagningen kostade 900 kronor. Vad visar diagrammet och texten tillsammans?', 'Något oväntat kan ändra en plan.',
    [['Hedda har slutat att spara för gott.','Vad händer i mars?'],['Hedda fick ingen lön i februari.','Står det något om lönen? Vad fick Hedda betala då?']],
    ['Vad är annorlunda i februari?','Jämför diagrammet med det som texten säger om cykeln.'],
    'I februari behövdes pengarna till cykeln. I mars kunde Hedda spara igen. Sparade pengar kan hjälpa när något oväntat händer.',
    STAPLAR('Så mycket sparade Hedda', 'kronor', 1000, 250, [['Januari', 1000],['Februari', 0],['Mars', 750]])),
  V('Förr bytte människor ibland varor. En bonde har ägg och vill ha skor. Skomakaren vill inte ha ägg. Hur löser pengar det problemet?', 'Skomakaren kan ta betalt och köpa något annat.',
    [['Bonden kan få skorna utan att ge något för dem.','Vad ska skomakaren få för sitt arbete?'],['Skomakaren måste ta emot äggen ändå.','Vad är det pengar kan användas till, som ägg inte kan?']],
    ['Vad kan skomakaren göra med pengar, men inte med ägg?','Tänk på var bonden kan få pengar ifrån, och vad skomakaren vill ha.'],
    'Bonden säljer äggen till någon som vill ha dem. Sedan betalar bonden skorna med pengar. Skomakaren kan köpa vad som helst för dem.'),
  V('Karim säljer sin egen honung. Hedda har lön från ett bussbolag. Det regnar hela juli, och få går till torget. Vad är den troligaste skillnaden?', 'Karims pengar ändras mer än Heddas.',
    [['Heddas lön blir lägre när det regnar.','Kör bussarna även när det regnar?'],['Båda tjänar lika lite den månaden.','Vem av dem behöver kunder på torget?']],
    ['Vad behöver Karim för att tjäna pengar? Vad behöver Hedda?','Tänk på vem som påverkas när torget är tomt.'],
    'Karim tjänar pengar när någon köper. Hedda får sin lön ändå. Det finns olika sätt att tjäna pengar, och de kan vara olika säkra.'),
  V('Alva säger: ”Den som inte sparar är dålig på pengar.” Vilket svar visar bäst vad Alva har missat?', '”En del har inget kvar när behoven är betalda.”',
    [['”En del tycker att pengar är tråkigt att räkna på.”','Handlar det om att vilja eller om att kunna spara?'],['”En del sparar hemma i en burk och inte på banken.”','Sparar den personen, eller inte? Vem pratar Alva om?']],
    ['Vad måste betalas innan man kan spara?','Tänk på hyra, mat och kläder. Räcker pengarna lika långt för alla?'],
    'Hyra och mat kommer först. Priser och löner är olika. Därför säger sparandet inget om hur duktig någon är.')
];

omrade({ arskurs:4, amne:'samhallskunskap', omrade:'samhallsresurser-och-fordelning', namn:'Samhällsresurser och fördelning',
  vadKanDu:[
    { del:'samhallskunskap-ak4-pengar', spar:1, uppgift:P1[1] }, { del:'samhallskunskap-ak4-pengar', spar:1, uppgift:P1[7] },
    { del:'samhallskunskap-ak4-pengar', spar:2, uppgift:P2[3] }, { del:'samhallskunskap-ak4-pengar', spar:2, uppgift:P2[5] },
    { del:'samhallskunskap-ak4-pengar', spar:3, uppgift:P3[2] }, { del:'samhallskunskap-ak4-pengar', spar:3, uppgift:P3[0] }
  ],
  delar:{
    'samhallskunskap-ak4-pengar': {
      titel:'Var kommer pengarna ifrån?',
      forklaring:[
        'De flesta vuxna tjänar pengar genom att arbeta. Då får de [[lön]]. Man kan också sälja något. Den som har slutat arbeta kan få [[pension]]. Den som är sjuk eller söker arbete kan få stöd.',
        'Pengarna används till [[behov]], till exempel mat och en bostad. Blir det pengar över kan de användas till en [[önskan]]. Det man betalar för kallas [[utgifter|utgift]].',
        'Man kan också [[spara]]. På ett [[sparkonto]] i en bank kan man få [[ränta]]. Den som lånar pengar betalar i stället ränta.',
        'Hur en person eller en familj tjänar, använder och sparar pengar kallas [[privatekonomi]]. Alla har olika mycket pengar. Det säger inget om hur bra man är.'
      ],
      exempel:{ titel:'Exempel: Agnetas månad', steg:[
        'Tjäna: Agneta arbetar i ett växthus och får lön.',
        'Använda: Agneta betalar hyra, mat och ett busskort. Det är behov.',
        'Använda: Agneta köper en ny pusselbok. Det är en önskan.',
        'Spara: 200 kronor blir över. Agneta lägger dem på sitt sparkonto.'] },
      ord:{ 'lön':'Pengar man får för sitt arbete.', 'pension':'Pengar man får när man har blivit äldre och slutat arbeta.', 'behov':'Något man måste ha för att leva och må bra.', 'önskan':'Något man vill ha men klarar sig utan.', 'utgift':'Något man betalar för.',
        'spara':'Lägga undan pengar till senare.', 'sparkonto':'Ett konto i en bank där man sparar pengar.', 'ränta':'Pengar man får när man sparar, eller betalar när man lånar.', 'privatekonomi':'Hur en person eller en familj tjänar, använder och sparar pengar.' },
      antal:8, spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{
        uppgift:'Familjen Berg har 1 000 kronor kvar den här månaden. Ett barn behöver vinterskor. Alla vill gärna gå på bio. De vill också spara lite. Vad tycker du att de ska göra? Förklara. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad familjen kan göra med pengarna.','Jag använder ordet behov.','Jag använder ordet önskan.','Jag har skrivit 3–5 meningar.'],
        exempel:'Jag tycker att familjen Berg först ska … eftersom det är …',
        modell:{
          1:'Vinterskor är ett behov. Bio är en önskan. Jag tycker att de ska köpa skorna först.',
          2:'Jag tycker att familjen ska köpa skorna först. Skor är ett behov på vintern. Bion är en önskan, så den kan vänta. Om det blir pengar över kan de spara dem till bion nästa månad.',
          3:'Jag tycker att familjen ska börja med vinterskorna, för de är ett behov. Kanske kan de hitta ett par begagnade, så att det blir pengar över. Bion är en önskan. Men det är också viktigt att ha roligt ihop, så de kan se en film hemma. Resten kan de spara, om något oväntat händer.'
        }
      }
    }
  }
});

})();
/* === SLUT: samhallsresurser-och-fordelning === */

/* === OMRÅDE: granskning-av-samhallsfragor === */
/* Samhällskunskap åk 4: Granskning av samhällsfrågor. Fakta kontrollerade 2026-12-25. */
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

/* Annons som affisch: stor rubrik, två rader och en liten rad längst ner */
const ANNONS = (stor, r1, r2, liten) => ({ figure:`<svg viewBox="0 0 300 190" role="img" aria-label="En annons. Överst med stora bokstäver: ${esc(stor)} Under: ${esc(r1)} ${esc(r2)} Längst ner med små bokstäver: ${esc(liten)}"><rect x="4" y="4" width="292" height="182" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="16" width="272" height="50" rx="8" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.2"/><text x="150" y="49" text-anchor="middle" style="font-size:22px;font-weight:700">${esc(stor)}</text><text x="150" y="98" text-anchor="middle" style="font-size:17px">${esc(r1)}</text><text x="150" y="124" text-anchor="middle" style="font-size:17px">${esc(r2)}</text><line x1="14" y1="148" x2="286" y2="148" stroke="currentColor" stroke-width="1"/><text x="150" y="171" text-anchor="middle" style="font-size:13px">${esc(liten)}</text></svg>` });
const SNURRA = ANNONS('SNURREFAX', 'Snurran som snurrar', 'för evigt!', 'Säljs av Snurrebolaget AB.');
const KUDDE = TEXT('Reklamfilmen om Molnkudd', 'Filmen börjar i ett grått rum. Ett barn ligger i sängen och ser trött ut. Klockan ringer. Musiken är långsam och dov.',
  'Sedan får barnet en ny kudde. Den heter Molnkudd. Plötsligt blir rummet gult och varmt. Musiken blir snabb och glad.',
  'Barnet hoppar upp, dansar till köket och skrattar med hela familjen. En röst säger: ”Molnkudd. För bättre morgnar.”',
  'Filmen säger inte vad kudden är gjord av. Den säger inte heller vad den kostar.');
const VERA = TEXT('Ett inlägg på nätet', 'Vera har många följare. I dag visar Vera en lampa som heter Glimmis. Ett företag har betalat Vera för att göra det.',
  'Vera skriver: ”Min nya favorit! Jag släcker aldrig den här. Skriv koden VERA när du köper, så får du 20 kronor rabatt.”',
  'Under bilden står arton ord med små bokstäver. Det första är ”mysigt”. Det sista är ”reklam”.',
  'På kvällen har 900 personer tryckt på hjärtat. Många frågar var man kan köpa lampan.');

const A1 = [
  V('Vem är avsändare av annonsen?', 'Snurrebolaget AB',
    [['Snurrefax','Det är varans namn. Vem är det som säljer den?'],['Den som läser annonsen','Läsaren får budskapet. Vem har betalat för det?']],
    ['Vem vill sälja något här?','Avsändaren är den som har gjort och betalat reklamen. Läs hela annonsen, också det som är litet.'],
    'Längst ner står vem som säljer snurran. Avsändaren står ofta med små bokstäver.', SNURRA),
  V('En annons säger: ”Alla på din skola har redan en Plaskis! Har du?” Vilket knep används?', 'Den får dig att tro att alla andra har den.',
    [['Den visar en känd person som du kanske tycker om.','Nämns någon person i annonsen? Vilka pratar den om?'],['Den säger att varan snart tar slut i affären.','Står det något om att det är bråttom? Vad står det om din skola?']],
    ['Vilka pratar annonsen om?','Hur kan det kännas att vara den enda som inte har något?'],
    'Många vill vara som de andra. Det vet den som gör reklam. Men hur kan företaget veta vad alla på din skola har?'),
  V('På en affisch står det: ”Krispolino – börja dagen krispigt!” Det är reklam för flingor. Vad vill avsändaren?', 'Att du ska köpa flingorna',
    [['Att du ska gå upp tidigare','Affischen pratar om dagens början. Men vad är det företaget säljer?'],['Att du ska lära dig om mat','Får du veta något om vad som finns i flingorna?']],
    ['Vad tjänar företaget på?','Tänk på vad som händer i affären om reklamen fungerar.'],
    'Ett företag betalar för reklam för att vi ska köpa något eller tycka om det.'),
  V('Vilken av texterna är reklam?', '”Prova Krispolino – godast på morgonen!”',
    [['”Flingor görs ofta av majs, havre eller vete.”','Vill den texten sälja något, eller berätta något?'],['”Frukosten på lägret börjar klockan åtta.”','Vad vill den som har skrivit att du ska veta?']],
    ['Vilken text vill få dig att köpa något?','Leta efter en vara med ett namn och ord som låter väldigt bra.'],
    'Reklamen nämner en viss vara och säger att den är godast. De andra två texterna ger bara upplysningar.'),
  T('Reklam vill få dig att tycka eller göra något. Vilket ord betyder det? Reklam vill p___ dig.', 'påverka', ['påverkar','att påverka','påverkan'],
    [['prata','Att prata är att säga något. Vilket ord betyder att få någon att göra något?'],['pressa','Att pressa är hårdare. Vilket ord passar när någon vill ändra det du tycker?']],
    ['Vad händer med det du tycker, om reklamen fungerar?','Ordet har sju bokstäver.'],
    'Att påverka är att få någon att tycka eller göra något. Människor påverkar varandra hela tiden, inte bara i reklam.', 'Ordet börjar på p och har sju bokstäver. Vad gör reklam med det vi tycker?'),
  V('En annons säger: ”Tuffsol – solglasögonen med den coola färgen! Köp dem i dag.” Vad får du inte veta?', 'Om de skyddar ögonen mot solen',
    [['Att de har en cool färg','Läs annonsen igen. Står det något om färgen?'],['Vad solglasögonen heter','Vilket ord i annonsen är ett namn?']],
    ['Vad använder man solglasögon till?','Gå igenom svaren ett i taget. Finns det i annonsen?'],
    'Annonsen pratar bara om färgen. Det viktigaste står inte där. Då kan man fråga i affären eller leta på en annan plats.'),
  V('Ett inlägg på nätet börjar så här: ”REKLAM för Plaskis. Titta på min nya vattenflaska!” Hur vet du säkert att det är reklam?', 'Det är märkt med ordet reklam.',
    [['Det handlar om en flaska.','Kan man skriva om sin flaska utan att det är reklam?'],['Det finns på nätet.','Är allt på nätet reklam?']],
    ['Vilket ord i inlägget berättar det?','I Sverige ska reklam vara tydligt märkt. Vad betyder det att märka något?'],
    'Reklam ska gå att känna igen direkt. Därför står ordet först. Det kan också stå ”annons”.'),
  O('Så kan en reklamfilm komma till. Ordna det som händer.', ['Många ser filmen, och några köper varan.','Ett företag vill sälja en ny vara.','Företaget betalar för att göra en film.'], 'BCA',
    ['Vem har en anledning att göra reklam?','Filmen måste vara klar innan någon kan se den.'],
    'Företaget har en vara att sälja (B). Det betalar för en film (C). Sedan hoppas företaget att många köper (A).', 'Vad måste finnas innan någon vill göra reklam för det?'),
  V('En annons säger: ”Bara tre kvar! Köp innan någon annan hinner!” Hur vill avsändaren att du ska känna dig?', 'Stressad, så att du köper fort',
    [['Lugn, så att du hinner jämföra','Får du tid att jämföra om det är bråttom?'],['Glad, för att andra får en också','Vad händer enligt annonsen om någon annan hinner först?']],
    ['Vilka ord handlar om tid?','Hur är det att bestämma sig när man har bråttom?'],
    'Knepet är att göra det bråttom. Då hinner man inte tänka efter. Det går alltid bra att vänta och fundera.')
];
const A2 = [
  V('Vad vill filmen få den som tittar att tro?', 'Att kudden gör morgnarna gladare',
    [['Att kudden är billigare än andra kuddar','Vad säger filmen om priset?'],['Att alla barn är trötta på morgonen','Vad är annorlunda i filmen efter att kudden har kommit?']],
    ['Hur är barnet före kudden? Hur är barnet efteråt?','Jämför filmens början med slutet. Vad kom emellan?'],
    'Filmen visar en trött morgon utan kudden och en glad morgon med den. Då verkar det som om kudden är orsaken.', KUDDE),
  V('Varför ändras både färgerna och musiken i filmen?', 'Så att kudden hör ihop med glädje',
    [['Så att man ser vad kudden är gjord av','Vad säger filmen om vad kudden är gjord av?'],['Så att man förstår att det har blivit kväll','Vad gör barnet när rummet blir gult?']],
    ['När i filmen ändras de?','Hur känns gult och varmt? Hur känns grått och långsamt?'],
    'Färger och musik ger känslor. När de blir glada precis som kudden kommer hör vi ihop dem i tanken. Det är ett knep.', KUDDE),
  V('Ett paket med flingor har en tecknad uggla och en labyrint på baksidan. Vilka vill företaget troligen nå?', 'Barn som äter frukost',
    [['Den som äger en matbutik','Vem blir mest nyfiken på en labyrint på ett paket?'],['Vuxna som vill spara pengar','Säger paketet något om priset? Vem lockas av en labyrint?']],
    ['Vem har roligt av det som finns på paketet?','Målgrupp betyder de personer som reklamen vill nå. Vilken målgrupp passar här?'],
    'Tecknade figurer och spel lockar ofta barn. Barn kan sedan fråga en vuxen om att köpa. Därför är barn en målgrupp.'),
  V('Ett företag betalar Vera för att visa en ryggsäck. Vera skriver bara: ”Titta vilken fin ryggsäck!” Vad saknas?', 'Att det är reklam',
    [['Att Vera tycker om den','Vad betyder ”fin”? Har Vera sagt vad Vera tycker?'],['Att det är en ryggsäck','Läs Veras text. Nämns saken?']],
    ['Vad vet inte följarna om Vera och företaget?','Tänk på vem som har betalat. Hur ska man kunna se det?'],
    'När någon får betalt för att visa en vara är det reklam. Enligt lagen ska det synas tydligt. Annars tror följarna att det bara är ett tips.'),
  V('På ett paket står det: ”Nu ännu krispigare!” Vilken fråga hjälper dig mest att granska löftet?', '”Krispigare än vad?”',
    [['”Vad kostar de?”','Bra att veta när man ska köpa. Men säger priset om löftet är sant?'],['”Var säljs de?”','Säger platsen något om hur krispiga de är?']],
    ['Vad jämför företaget med?','Ordet ”krispigare” är en jämförelse. Vad är det som saknas?'],
    'Företaget säger inte vad det jämför med. Det kan vara de gamla flingorna eller flingor som har blivit mjuka. Då vet man inte vad löftet är värt.'),
  N('En jojo kostar 45 kronor. På skylten står det: ”Ta tre – betala för två!” Love ville ha en jojo men tar tre. Hur många kronor betalar Love?', 90,
    [[135,'Du har räknat med alla tre. Hur många ska Love betala för?'],[45,'Så mycket kostar en jojo. Hur många ska Love betala för?'],[15,'Du har delat med tre. Hur många ska Love betala för?']],
    ['Hur många jojor ska Love betala för?','Leta på skylten efter hur många som är med i priset.'],
    '2 · 45 = 90. Love betalar 90 kronor. Erbjudandet gjorde att Love betalade mer än Love hade tänkt.'),
  V('Kommunen har en skylt: ”Använd reflex när det är mörkt.” Ett företag har en skylt: ”Köp reflexen Blänke!” Vad är den viktigaste skillnaden?', 'Företaget vill tjäna pengar på sin skylt.',
    [['Kommunen vill inte påverka någon med sin skylt.','Vad vill kommunen att människor ska göra i mörkret?'],['Företaget ljuger, men kommunen säger det som är sant.','Vet du att företaget ljuger? Vad vet du om varför det har en skylt?']],
    ['Vem är avsändare av varje skylt?','Fråga båda: Vad vill du att jag ska göra, och varför?'],
    'Båda vill påverka. Kommunen vill att folk ska synas och vara säkra. Företaget vill sälja just sin reflex. Därför är frågan om avsändare viktig.'),
  V('Malte säger: ”Allt i reklam är lögn.” Vilket svar är bäst?', 'Reklam kan vara sann men hoppa över saker.',
    [['Reklam är alltid sann, för annars är den förbjuden.','Det är förbjudet att lura folk. Men betyder det att ingen gör det, eller att allt berättas?'],['Reklam är sann om det är en känd person som pratar.','Blir något sant av att en känd person säger det?']],
    ['Vilka ord i meningarna gör att de blir för stora?','Tänk dig en annons som säger rätt pris men inte nämner att varan går sönder snabbt.'],
    'Mycket i reklam stämmer. Men avsändaren väljer vad som ska vara med. Därför frågar man också: Vad får jag inte veta?'),
  V('En annons visar tre kunder. Alla säger: ”Bästa cykelkorgen någonsin!” Men 200 personer har köpt korgen. Vad kan företaget ha valt bort?', 'Kunder som inte var nöjda',
    [['Kunder som tyckte om korgen','Vill företaget visa eller gömma dem?'],['Kunder som inte har cykel','Vilka har köpt en cykelkorg? Vad kan de ha tyckt?']],
    ['Hur många kunder får du inte höra?','Vem har valt vilka tre som är med?'],
    'Vi får höra 3 av 200. Företaget väljer dem som säger något bra. De andra kan ha tyckt likadant, eller något helt annat.')
];
const A3 = [
  V('Reklamen säger: ”Flaskan Plaskis håller drycken iskall hela dagen!” Klassen mäter hur varmt vattnet är. Vad visar tabellen?', 'Löftet stämmer bara en kort stund.',
    [['Löftet stämmer hela dagen.','Vad är temperaturen efter 6 timmar? Är det iskallt?'],['Drycken är lika varm hela tiden.','Jämför den första raden med den sista. Är talen lika?']],
    ['Vad händer med temperaturen uppifrån och ner?','Jämför ordet ”iskall” med det sista talet.'],
    'Vattnet är kallt i början. Efter 6 timmar är det 16 grader, och det är inte iskallt. Löftet i reklamen var större än det flaskan klarade.',
    TABELL('Vattnet i flaskan (skrivet för övningen)', ['Tid','Temperatur'], [['Vid start','4 grader'],['Efter 2 timmar','8 grader'],['Efter 6 timmar','16 grader']])),
  V('Några elever testar snurran från annonsen. Den snurrar i ungefär fyra minuter varje gång. Hur kan en ärlig annons låta?', '”Snurrar i flera minuter!”',
    [['”Snurrar längst i världen!”','Har eleverna jämfört med alla snurror i världen?'],['”Snurrar nästan för evigt!”','Hur länge snurrar den? Är det nära för evigt?']],
    ['Vad vet eleverna säkert efter testet?','Pröva varje annons mot testet. Går den att visa?'],
    'Fyra minuter är flera minuter. Det kan alla kontrollera. En ärlig annons kan också låta bra.', SNURRA),
  V('Två annonser säljer samma sorts cykellås. Vilken hjälper dig mest att jämföra med andra lås?', 'B, för den går att kontrollera.',
    [['A, för den har många som gillar låset.','Hur vet du att alla gillar det? Går det att mäta?'],['Båda lika mycket, för det är samma sorts lås.','Vad får du veta om låset i A? Och i B?']],
    ['Vad får du veta om själva låset i varje annons?','Tänk dig att du har ett annat lås bredvid. Vilka uppgifter kan du jämföra?'],
    'I B finns pris, längd och hur mycket låset väger. Det går att jämföra. I A finns bara stora ord.',
    TEXT('Två annonser', 'A: ”Världens tryggaste lås! Alla älskar det. Köp nu!”', 'B: ”Låset är 90 cm långt och väger 1 kilo. Det kostar 249 kronor.”')),
  V('Varför är det bra för företaget att följarna skriver en egen kod för Vera?', 'Då syns det hur många som köper tack vare Vera.',
    [['Då kan inga andra än Veras vänner köpa lampan.','Vem som helst kan se inlägget. Vad får företaget veta när någon skriver koden?'],['Då tjänar företaget mer på varje lampa som säljs.','Koden ger 20 kronor rabatt. Blir priset högre eller lägre?']],
    ['Vad får företaget veta varje gång någon skriver koden?','Företaget har betalat Vera. Vad vill det nog ta reda på sedan?'],
    'Varje kod visar att köparen kom från Veras inlägg. Då vet företaget om reklamen fungerar. Rabatten är också ett knep som lockar.', VERA),
  V('Ordet ”reklam” finns med i Veras inlägg. Varför är det ändå ett problem?', 'Många ser det inte.',
    [['Ordet är inte sant.','Har Vera fått betalt? Är det då reklam?'],['Ordet får bara stå i tidningar.','Ska reklam på nätet också vara märkt?']],
    ['Var i inlägget står ordet?','Tänk dig att du bläddrar snabbt. Hur mycket hinner du läsa?'],
    'Ordet står sist, bland arton små ord. Reklam ska vara tydligt märkt, så att man ser det direkt. Då kan man granska den.', VERA),
  V('Företaget säger: ”Vår reklam gjorde att många fler köpte snurran i vecka 2.” Vad gör att man inte kan vara säker?', 'Marknaden kan också ha lockat köpare.',
    [['Det såldes färre snurror i vecka 2.','Jämför talen för vecka 1 och vecka 2. Vilket är störst?'],['Det fanns ingen reklam i vecka 2.','Vad står det i den sista kolumnen för vecka 2?']],
    ['Hur många saker var annorlunda i vecka 2?','Om två saker händer samtidigt, hur vet man då vilken som är orsaken?'],
    'I vecka 2 fanns både reklam och en marknad i staden. Vi vet inte vilken av dem som betydde mest. Företaget nämner bara reklamen.',
    TABELL('Sålda snurror (skrivet för övningen)', ['Vecka','Sålda','Vad hände?'], [['1','20','inget särskilt'],['2','60','reklam, marknad'],['3','25','inget särskilt']])),
  V('En liten teater sätter upp affischer om sin nya pjäs. Där står dag, tid och pris. Vilket är ett bra skäl för att reklam kan vara till nytta?', '”Man får veta att något finns.”',
    [['”Man slipper tänka efter själv.”','Är det bra att inte tänka efter? Vad får man veta av affischen?'],['”Man måste gå dit när man har sett den.”','Måste man göra det som reklamen vill?']],
    ['Vad vet du efter att ha läst affischen som du inte visste förut?','Tänk på både teatern och på den som tycker om teater.'],
    'Reklam kan berätta om saker man vill veta. Teatern får publik, och publiken hittar en pjäs. Man kan ändå granska reklamen och välja själv.'),
  V('En kommun funderar på att ta bort all reklam från skolbussen. Vilket skäl handlar om hur reklam påverkar barn?', '”Barn som åker kan inte välja bort att se den.”',
    [['”Bussen blir snabbare att tvätta utan affischer.”','Det kan vara sant. Men handlar det om barnen som åker?'],['”Kommunen får pengar från företagen som syns där.”','Är det ett skäl för eller emot reklam? Vem handlar det om?']],
    ['Vad är annorlunda på en buss, jämfört med en tidning man kan lägga ifrån sig?','Leta efter skälet som handlar om dem som ser reklamen.'],
    'På bussen sitter man där man sitter. Därför kan man påverkas utan att ha valt det. Andra tycker att pengarna till kommunen är viktigare. Man kan tycka olika.'),
  V('Vilka två av annonserna använder samma knep?', '1 och 2',
    [['1 och 3','Vad säger 3 om tiden? Vad är det som lockar där?'],['2 och 3','Vad säger 2 om en person? Vad är det som lockar där?']],
    ['Vilket knep används i varje annons?','Ge varje knep ett namn, till exempel bråttom, känd person eller stort löfte.'],
    'Annons 1 och 2 säger att det är bråttom, fast med olika ord. Annons 3 använder en känd person.',
    RADER('”Endast fem cyklar kvar i butiken!”','”Priset gäller fram till klockan tolv!”','”Sångaren Zelda Blom älskar vår cykel!”'))
];

omrade({ arskurs:4, amne:'samhallskunskap', omrade:'granskning-av-samhallsfragor', namn:'Granskning av samhällsfrågor',
  vadKanDu:[
    { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:1, uppgift:A1[2] }, { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:1, uppgift:A1[5] },
    { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:2, uppgift:A2[3] }, { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:2, uppgift:A2[6] },
    { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:3, uppgift:A3[2] }, { del:'samhallskunskap-ak4-vad-vill-reklamen', spar:3, uppgift:A3[8] }
  ],
  delar:{
    'samhallskunskap-ak4-vad-vill-reklamen': {
      titel:'Vad vill reklamen?',
      forklaring:[
        '[[Reklam]] är ett budskap som ett företag betalar för. Företaget är [[avsändare]]. Det vill att du ska köpa något eller tycka om det.',
        'Reklam vill [[påverka]] och använder olika [[knep]]. Några knep är stora löften, kända personer, glada känslor och att det är bråttom. Ett annat är att säga att alla andra redan har varan.',
        'Du kan [[granska]] reklam med fyra frågor: Vem är avsändaren? Vad vill de att jag ska göra? Vilka knep används? Vad får jag inte veta?',
        'Reklam ska vara tydligt märkt, så att man ser att det är reklam. Det gäller också när en [[influencer]] får betalt för att visa något.'
      ],
      exempel:{ titel:'Exempel: Granska en annons', steg:[
        'Annonsen: ”Bäring – ryggsäcken som gör skolvägen till ett äventyr!” Under står: Väskhuset AB.',
        'Vem är avsändaren? Väskhuset AB.',
        'Vad vill de? Att någon ska köpa ryggsäcken.',
        'Vilket knep används? Ett stort löfte och en spännande känsla.',
        'Vad får jag inte veta? Hur mycket som får plats och om den tål regn.'] },
      ord:{ 'reklam':'Ett budskap som ett företag betalar för, så att vi ska köpa något eller tycka om det.', 'avsändare':'Den som har gjort och betalat ett budskap.', 'påverka':'Få någon att tycka eller göra något.',
        'knep':'Ett smart sätt att få någon att göra något.', 'granska':'Titta noga och ställa frågor om det man ser.', 'influencer':'En person som många följer på nätet.', 'målgrupp':'De personer som reklamen vill nå.', 'rabatt':'När man får betala ett lägre pris.' },
      antal:8, spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{
        uppgift:'Granska den här annonsen för en cykellampa: ”Strålis lyser starkast i hela världen! Skynda dig, snart är den slut! Hälsningar Strålbolaget.” Skriv 3–5 meningar.',
        checklista:['Jag skriver vem avsändaren är.','Jag skriver vad de vill att man ska göra.','Jag skriver minst ett knep.','Jag har skrivit 3–5 meningar.'],
        exempel:'Avsändaren är … De vill att …',
        modell:{
          1:'Avsändaren är Strålbolaget. De vill att jag ska köpa lampan. Ett knep är att det är bråttom.',
          2:'Avsändaren är Strålbolaget, som vill att man ska köpa lampan. Ett knep är ett stort löfte: den lyser starkast i hela världen. Ett annat knep är att det är bråttom. Jag får inte veta vad lampan kostar.',
          3:'Avsändaren är Strålbolaget. De vill att man ska köpa lampan snabbt, innan man hinner jämföra. Ett knep är det stora löftet, men de skriver inte vem som har mätt ljuset. Ett annat knep är att lampan snart är slut. Jag skulle vilja veta priset och hur länge batteriet räcker innan jag bestämmer mig.'
        }
      }
    }
  }
});

})();
/* === SLUT: granskning-av-samhallsfragor === */
