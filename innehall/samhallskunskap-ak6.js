/* ==========================================================
   ELEVGUIDEN – SAMHÄLLSKUNSKAP ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: beslutsfattande-och-politiska-ideer === */
/* Samhällskunskap åk 6: Beslutsfattande och politiska idéer. Fakta kontrollerade 2026-12-25. */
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

const BUSS = TEXT('Bussen som gick för tidigt (skriven för övningen)', 'Vilda är tolv år och åker buss hem från skolan. I höst går bussen klockan 15.00. Skolan slutar 15.05. Nästa buss går en timme senare.', 'Vilda skriver till kommunen. Dagen efter kommer ett svar: ”Vi har ansvar för skolan. Men det är regionen som bestämmer när bussarna går.”', 'Vilda skickar då sin fråga till regionen. Där samlar man in synpunkter före varje ny tidtabell. Flera elever berättar om samma problem.', 'I januari går bussen 15.15.');
const AMB = TEXT('En ambulans till (skriven för övningen)', 'I Region Ådal bor många i söder, nära sjukhuset. I norr är det långt mellan husen. Där kan det ta fyrtio minuter innan ambulansen kommer.',
  'Några politiker vill bygga en ny ambulansstation i norr. Andra säger nej. De menar att pengarna behövs till fler sköterskor på sjukhuset.', 'Regionen låter en grupp tjänstemän undersöka saken. Tjänstemän är anställda och tar fram fakta åt politikerna. Gruppen räknar på tider och kostnader.',
  'Noel är sexton år och bor i norr. Noel samlar in berättelser från grannar och läser upp dem på ett öppet möte.', 'I regionfullmäktige blir det en lång debatt. Till slut går två partier ihop om ett förslag. En ambulans ska stå i norr, men i en gammal brandstation. Då kostar det mindre, och det blir pengar kvar till två sköterskor.', 'Förslaget får flest röster.');
const TORG = TEXT('Ska torget bli bilfritt? (skriven för övningen)', 'Två insändare i Lövhamra Tidning.',
  '”Stäng torget för bilar! Förra året körde 3 000 bilar över torget varje dag. Barn ska kunna röra sig fritt. Ett torg är till för människor, inte för motorer. Det blir också vackrare med träd och bänkar. Lugn och säkerhet är viktigare än att spara fem minuter.” Ellen',
  '”Låt bilarna vara kvar! Jag har en affär vid torget. Många av mina kunder kommer från byar utan buss. De måste kunna parkera nära. Jag vill också ha ett säkert torg, men sänk farten i stället. Var och en ska få välja hur man tar sig till stan. Frihet är viktigt.” Hamid',
  'Kommunfullmäktige ska besluta i maj. Till dess får alla som bor i kommunen skicka in sina synpunkter. Politikerna har lovat att läsa allt.');

const K1 = [
  V('Yosef har brutit armen och får gips på sjukhuset. Vilken del av samhället har ansvar för att sjukhuset fungerar?', 'Regionen',
    [['Kommunen','Kommunen har ansvar för till exempel skolan. Vem har ansvar för vården?'],['Riksdagen','Riksdagen beslutar om lagar. Vem sköter sjukhusen i ett län?']],
    ['Är ett sjukhus till för en enda kommun eller för ett större område?','Tänk på delen som är större än en kommun men mindre än hela landet.'],
    'Regionen har ansvar för sjukvården. Ett sjukhus är dyrt, och därför delar flera kommuner på det.'),
  V('Från och med i år gäller en ny lag i hela Sverige. Vilka har beslutat om den?', 'Ledamöterna i riksdagen',
    [['Ministrarna i regeringen','Regeringen får föreslå lagar. Men vilka röstar om dem?'],['Politikerna i kommunen','Hur stort område bestämmer en kommun över?']],
    ['Vilka har folket valt för att besluta om lagar för hela landet?','Det är 349 personer som möts i Stockholm. Vad heter deras församling?'],
    'Bara riksdagen kan besluta om lagar. Regeringen skriver ofta förslagen och ser till att besluten blir av.'),
  O('Mira är 18 år och röstar i en vallokal, alltså platsen där man röstar. Ordna det som händer.', ['Mira visar legitimation och lämnar sina kuvert.','Mira tar valsedlar och går bakom en skärm.','Mira lägger en valsedel i varje kuvert.'], 'BCA',
    ['Vad behöver Mira ha innan kuverten kan fyllas?','Ingen ska se vad Mira väljer. När är kuverten klara att lämna?'],
    'Mira tar valsedlar (B), lägger dem i kuvert (C) och lämnar kuverten (A). En valsedel är ett papper med partiets namn. Ingen kan se vad Mira har röstat på.', 'Kan Mira lämna kuverten innan de är fyllda?'),
  V('Varför kunde kommunen inte ändra busstiden?', 'Regionen bestämmer över bussarna.',
    [['Kommunen fick frågan för sent.','Säger svaret något om det? Vad har kommunen ansvar för?'],['Vilda är för ung för att få svar.','Fick Vilda något svar? Vad stod det?']],
    ['Vad svarar kommunen?','Skilj på skolan och bussen. Vem sköter vad?'],
    'Kommunen har ansvar för skolan, men här bestämmer regionen över bussarna. Därför måste man veta vem man ska fråga.', BUSS),
  V('Hur fick regionen veta om problemet?', 'Elever berättade hur tiden passade.',
    [['Politiker åkte med bussen en dag.','Står det i texten? Vem tog kontakt med regionen?'],['Elever röstade i ett val i regionen.','Hur gammal måste man vara för att rösta? Vad gjorde eleverna?']],
    ['Vad gör Vilda efter kommunens svar?','Vad samlar regionen in före en ny tidtabell?'],
    'Regionen tog emot synpunkter. Man kan alltså påverka utan att ha rösträtt.', BUSS),
  T('I ett land väljer folket vilka som ska styra. Alla får säga vad de tycker, och det finns flera partier att välja mellan. Vad kallas ett sådant sätt att styra?', 'demokrati', ['en demokrati','demokratin','demokratiskt','demokati','demokrati.'],
    [['diktatur','I en diktatur har en person eller en grupp all makt. Vem har makten här?'],['val','Val är när man röstar. Vad kallas hela sättet att styra?']],
    ['Vem har makten i landet, en person eller folket?','Ordet kommer från grekiskan och betyder ungefär folkstyre.'],
    'Det kallas demokrati. Då behövs fria val, flera partier och rätten att säga vad man tycker.', 'Leta efter ett ord på d som betyder ungefär folkstyre. Vilket är det?'),
  N('I ett kommunfullmäktige sitter 45 politiker. 28 röstar ja till ett förslag. 3 avstår, alltså röstar varken ja eller nej. Resten röstar nej. Hur många röstar nej?', 14,
    [[17,'Du har tagit bort dem som röstar ja. Vilka fler röstar inte nej?'],[42,'Du har tagit bort dem som avstår. Vilka fler röstar inte nej?'],[31,'Det är de som röstar ja och de som avstår. Hur många är kvar?']],
    ['Hur många har gjort något annat än att rösta nej?','Lägg ihop dem som röstar ja och dem som avstår. Hur många är kvar av alla?'],
    '28 + 3 = 31. 45 − 31 = 14 röstar nej. Förslaget går igenom, för fler röstar ja än nej.'),
  V('Siri ska rösta för första gången men vet inte vad partierna vill. Vad hjälper Siri mest att välja själv?', 'Att läsa vad flera partier vill göra',
    [['Att välja partiet som har flest affischer','Vad säger antalet affischer om partiets förslag?'],['Att fråga en granne och rösta likadant','Vems åsikt blir det då?']],
    ['Vad behöver man veta för att kunna jämföra?','Leta efter det svar där Siri får fakta om mer än ett parti.'],
    'Partierna berättar före valet vad de vill göra. Den som jämför flera kan hitta det parti som passar bäst med de egna tankarna.'),
  V('Tabellen visar vad tre påhittade partier vill. Vilka två kan enklast göra ett gemensamt förslag?', 'Björkpartiet och Åpartiet',
    [['Björkpartiet och Stigpartiet','Jämför de två raderna. Vill de samma sak i någon av frågorna?'],['Stigpartiet och Åpartiet','Jämför de två raderna. Vill de samma sak i någon av frågorna?']],
    ['På vilka två rader står det samma sak i en kolumn?','Gå ner i en kolumn i taget. Leta efter ord som är lika.'],
    'Björkpartiet och Åpartiet vill båda bygga ett badhus. De tycker olika om skatten och måste prata om den. Så samarbetar partier ofta.',
    TABELL('Tre partier (skrivet för övningen)', ['Parti','Badhus','Skatt'], [['Björkpartiet','bygga','höja'],['Stigpartiet','vänta','sänka'],['Åpartiet','bygga','samma']]))
];
const K2 = [
  V('Vilken sorts beslut blev det till slut i Region Ådal?', 'En lösning där båda sidor fick en del',
    [['En lösning där den ena sidan fick allt','Vad fick de som ville ha fler sköterskor?'],['En lösning där frågan sköts upp ett år','Blev det ett beslut på mötet?']],
    ['Vad ville de två sidorna från början?','Jämför med det sista förslaget. Vad finns kvar från var och en?'],
    'Norr fick en ambulans, och sjukhuset fick två sköterskor. En sådan lösning kallas kompromiss. Båda sidor ger upp något och får något.', AMB),
  V('Vad visade Noels berättelser, som tjänstemännens siffror inte visade?', 'Hur det är att bo långt från sjukhuset',
    [['Hur många minuter ambulansen behöver','Vilka räknade på tiderna?'],['Hur mycket en ny station skulle kosta','Vilka räknade på kostnaderna?']],
    ['Från vilka samlade Noel in berättelser?','Vad kan den som bor på en plats berätta, som inte syns i en siffra?'],
    'Tjänstemännen räknade på tider och kostnader. Grannarna berättade hur det märks i vardagen. Båda sakerna hjälper politikerna, som sedan beslutar.', AMB),
  O('Så blir ett förslag en lag. Ordna stegen.', ['Riksdagens ledamöter debatterar och röstar.','Regeringen lämnar ett förslag till riksdagen.','Lagen börjar gälla i hela landet.','En mindre grupp i riksdagen, ett utskott, granskar förslaget.'], 'BDAC',
    ['Vem måste göra något innan riksdagen har något att arbeta med?','Granskningen ska hjälpa ledamöterna att bestämma sig. Ska den då ske före eller efter röstningen?'],
    'Regeringen föreslår (B), utskottet granskar (D), riksdagen röstar (A) och lagen börjar gälla (C). Också riksdagens ledamöter får lämna förslag.', 'Kan man rösta om något som ingen har föreslagit eller granskat?'),
  V('I kommunvalet får den rösta som är 18 år, bor i kommunen och är medborgare i Sverige eller ett annat EU-land. I riksdagsvalet måste man vara svensk medborgare. Vem får rösta i kommunvalet men inte i riksdagsvalet?', 'Tomasz',
    [['Lena','Lena är svensk medborgare. Vilka val får Lena då rösta i?'],['Kim','Hur gammal är Kim? Vilken ålder gäller?']],
    ['Vilka i tabellen är minst 18 år?','Titta sedan på medborgarskapet. Vem passar i den första regeln men inte i den andra?'],
    'Tomasz är vuxen, bor i kommunen och är medborgare i ett EU-land. Medborgare i länder utanför EU kan också få rösta i kommunvalet, oftast efter tre år i Sverige.',
    TABELL('Tre som bor i kommunen (skrivet för övningen)', ['Namn','Ålder','Medborgare i'], [['Lena','46 år','Sverige'],['Tomasz','30 år','Polen'],['Kim','17 år','Sverige']])),
  N('I en kommun har 12 000 personer rösträtt. Om 10 procent av dem skriver under kan de begära en folkomröstning. En grupp har 950 namn. Hur många namn saknas?', 250,
    [[1200,'Så många namn behövs. Hur många har gruppen redan?'],[11050,'Behöver alla med rösträtt skriva under? Hur stor del räcker?'],[2150,'Du har lagt ihop talen. Hur långt är det kvar från 950?']],
    ['Hur många personer är 10 procent av 12 000?','Tio procent är en tiondel. Räkna ut den och jämför med namnen som finns.'],
    '12 000 / 10 = 1 200 namn behövs. 1 200 − 950 = 250 namn saknas. I en folkomröstning röstar alla med rösträtt om en enda fråga.'),
  V('I ett fullmäktige finns 31 platser. Två partier vill samarbeta och få mer än hälften av platserna. Vilket av paren i svaren klarar det?', 'Björkpartiet och Stigpartiet',
    [['Åpartiet och Stigpartiet','Lägg ihop deras platser. Är det mer än hälften av 31?'],['Åpartiet och Fyrpartiet','Lägg ihop deras platser. Hur många behövs?']],
    ['Hur många platser är mer än hälften av 31?','Hälften är 15,5, så det behövs minst 16. Pröva ett par i taget.'],
    '13 + 5 = 18, och det är mer än hälften. Åpartiet och Stigpartiet får bara 15. Mer än hälften kallas majoritet.',
    TABELL('Platser i fullmäktige (skrivet för övningen)', ['Parti','Platser'], [['Björkpartiet','13'],['Åpartiet','10'],['Stigpartiet','5'],['Fyrpartiet','3']])),
  V('I Lövhamra är konstskolan gratis för barn. I grannkommunen kostar den 400 kronor. Hur kan det vara olika?', 'Varje kommun väljer en del saker själv.',
    [['Den ena kommunen måste bryta mot lagen.','Säger lagen vad en konstskola ska kosta?'],['Regionen bestämmer priset i varje kommun.','Vad har regionen mest ansvar för?']],
    ['Måste alla kommuner göra exakt lika?','En del måste kommunen göra, till exempel ha skolor. Hör en konstskola dit?'],
    'Kommuner måste följa lagen, men mycket får de bestämma själva. Det kallas kommunalt självstyre. Därför kan avgifter och fritidsutbud skilja sig åt.'),
  V('Två partier vill att fler barn ska idrotta. Det ena vill sänka avgiften för alla. Det andra vill ge pengar bara till dem som behöver det mest. Vad är de oense om?', 'Vilken väg som bäst leder till målet',
    [['Om idrott är bra för barn','Vad vill båda partierna att fler barn ska göra?'],['Vem som får besluta i frågan','Säger partierna något om vem som bestämmer?']],
    ['Vad är lika i de två förslagen?','Skilj på målet och vägen dit.'],
    'Båda har samma mål. Det ena partiet tänker att alla ska få lika. Det andra tänker att den som behöver mest ska få mest. Båda tankarna är vanliga i politiken.'),
  V('Tage säger: ”Vår kommun borde göra en egen lag, så att tolvåringar får köra moped här.” Vad har Tage missat?', 'Att bara riksdagen kan besluta om lagar',
    [['Att en sådan lag kräver ett ja från regionen','Beslutar regionen om lagar?'],['Att kommunen måste fråga alla tolvåringar först','Skulle kommunen få göra lagen om alla tolvåringar sa ja?']],
    ['Gäller en lag i en kommun eller i hela landet?','Tänk på hur det skulle vara att köra genom tio kommuner med olika lagar.'],
    'Lagar gäller i hela landet, och riksdagen beslutar om dem. Kommunen bestämmer om annat, till exempel lekplatser och cykelvägar.')
];
const K3 = [
  V('Vilket påstående i insändarna går att kontrollera med fakta?', 'Hur många bilar som kör över torget',
    [['Att lugn är viktigare än att spara tid','Kan man mäta vad som är viktigast?'],['Att ett torg blir vackrare med träd','Tycker alla lika om vad som är vackert?']],
    ['Vilket påstående handlar om något man kan räkna?','Pröva: Skulle två personer som mäter noga få samma svar?'],
    'Bilar går att räkna. Vad som är viktigast eller vackrast är värderingar. I en debatt behövs båda, men man bör veta vilket som är vilket.', TORG),
  V('Vad är Ellen och Hamid egentligen oense om?', 'Vad som väger tyngst, lugn eller frihet att välja',
    [['Om torget ska vara säkert för dem som går där','Läs vad Hamid skriver om säkerhet. Vad vill båda?'],['Om det är kommunen som ska fatta beslutet','Skriver någon av dem om vem som bestämmer?']],
    ['Vilket ord använder var och en om det som är viktigast?','Läs slutet av varje insändare. Där säger de vad de sätter först.'],
    'Båda vill ha ett säkert torg. Ellen sätter lugn och säkerhet först. Hamid sätter friheten att välja först. Ofta handlar politik om hur man rangordnar bra saker.', TORG),
  V('Sverige har oftast val där folket väljer politiker. Ibland har man folkomröstning om en fråga. För vilken fråga passar en folkomröstning bäst?', 'Ska vår kommun delas i två kommuner?',
    [['Hur ska kommunen använda alla sina pengar nästa år?','Hur många små beslut ryms i den frågan? Kan man svara ja eller nej?'],['Vilken medicin ska sjukhuset köpa in till barn?','Vilka kunskaper behövs för att svara på den?']],
    ['Vilken fråga går att svara ja eller nej på?','Tänk också på om frågan berör alla och om många kan sätta sig in i den.'],
    'Delningen är en tydlig fråga som berör alla. Budgeten består av hundratals val, och medicin kräver särskild kunskap. Därför väljer vi politiker som hinner läsa på.'),
  N('En kommun har 8 000 personer med rösträtt. I en folkomröstning röstar tre fjärdedelar av dem. Hälften av dem som röstar säger ja. Hur många röstar ja?', 3000,
    [[4000,'Du har tagit hälften av alla. Röstade alla?'],[6000,'Så många röstade. Hur stor del av dem sa ja?'],[2000,'Det är en fjärdedel av alla. Hur många är tre fjärdedelar?'],[1000,'Du har räknat med en fjärdedel. Hur stor del röstade?']],
    ['Hur många personer röstar över huvud taget?','Räkna ut en fjärdedel av 8 000 och ta den tre gånger. Dela sedan i två.'],
    '8 000 / 4 = 2 000. 3 · 2 000 = 6 000 röstar. 6 000 / 2 = 3 000 röstar ja. De är färre än hälften av alla som hade kunnat rösta.'),
  V('I Sverige får en minister inte säga till en domare hur en rättegång ska sluta. Vad är det viktigaste skälet?', 'Den som styr ska inte kunna styra domen.',
    [['Domaren har mer att göra än ministern.','Handlar regeln om tid eller om makt?'],['Ministern får inte läsa landets lagar.','Lagarna är öppna för alla. Vad skulle kunna hända om ministern bestämde domen?']],
    ['Vad kan hända om samma person har all makt?','Tänk dig att en minister själv står inför rätta. Vem bör då döma?'],
    'När makten är delad kan ingen bestämma allt. Domare ska följa lagen och inte lyda politiker. Det skyddar också den som tycker annorlunda än regeringen.'),
  V('En tidning får veta att en politiker har gett ett uppdrag till sin egen kusins firma. Tidningen skriver om det. Politikern blir arg. Varför är det ändå bra för demokratin?', 'Väljarna får veta hur makten används.',
    [['Tidningen kan bestämma vem som ska avgå.','Vem har rätt att byta ut politiker?'],['Politiker får aldrig ge uppdrag till en firma.','Får en kommun köpa tjänster? Vad var särskilt med just den här firman?']],
    ['Vad behöver man veta när man ska rösta nästa gång?','Tänk på vem som annars skulle ha berättat om saken.'],
    'Journalister granskar dem som har makt. Tidningen bestämmer inget, men väljarna kan använda kunskapen. Politikern ska också få svara.'),
  O('Ordna besluten efter hur många som berörs. Börja med det som berör minst antal människor.', ['Regionen stänger en avdelning på länets sjukhus.','Klassrådet väljer spel till rasten.','Riksdagen ändrar åldern för pension.','Kommunen flyttar alla badplatser vid sjön.'], 'BDAC',
    ['Vilket beslut gäller bara ett klassrum?','Fråga vid varje beslut: Vilka märker det? En klass, en kommun, flera kommuner eller hela landet?'],
    'Klassen är minst (B), sedan kommunen (D), regionen (A) och hela landet (C). Ofta fattas beslut nära dem som berörs.', 'Vilket område är störst: kommunen, regionen eller landet?'),
  V('I ett påhittat land är det val vart fjärde år. Bara ett parti får vara med. Den som klagar i en tidning kan bli straffad. Är landet en demokrati?', 'Nej, för folket kan inte välja något annat.',
    [['Ja, för folket får rösta vart fjärde år.','Vad händer om man vill rösta på ett annat parti?'],['Nej, för valen kommer för sällan.','Hur ofta är det val i Sverige? Är det antalet år som är problemet?']],
    ['Vad mer än val behövs i en demokrati?','Tänk på vad väljarna kan välja mellan och vad de får säga.'],
    'Ett val utan alternativ är inget verkligt val. I en demokrati finns flera partier, fria tidningar och rätten att säga vad man tycker.'),
  V('I en påhittad kommun vill 70 procent stoppa en liten förening från att hyra en lokal. Föreningen följer alla lagar. Varför kan majoriteten ändå inte bestämma det?', 'Rättigheter gäller också för den som är i minoritet.',
    [['Det krävs minst 80 procent för ett sådant beslut.','Skulle det bli rättvist om tio procent till sa ja?'],['Små föreningar får bestämma över kommunen.','Bestämmer föreningen över andra, eller vill den bara behandlas lika?']],
    ['Vad skulle hända om de många alltid fick bestämma över de få?','Byt plats i tanken. Vilket skydd vill man ha om man själv är i den lilla gruppen?'],
    'I en demokrati bestämmer majoriteten mycket, men inte allt. Lagar skyddar alla människors rättigheter. Kommunen ska behandla alla lika.')
];

/* Partier, val och regering: regler kontrollerade 2026-12-27 (riksdagen.se, val.se). Bara påhittade partier i uppgifterna. */
const EKO = TEXT('Valet på Ekö (skriven för övningen)', 'Ekö är ett påhittat land. Parlamentet, alltså de folkvalda, har 50 platser. Det finns tre partier.', 'Månpartiet får 21 platser. Stjärnpartiet får 16 platser. Solpartiet får 13 platser.',
  'Månpartiet firar, för det är störst. Men nästa dag säger Stjärnpartiet och Solpartiet: ”Vi har pratat med varandra. Vi vill styra tillsammans.”');
const DAL = TEXT('Sju långa veckor (skriven för övningen)', 'I det påhittade landet Dalland har parlamentet 200 platser. Efter valet föreslår talmannen Freja som statsminister. 112 säger nej, och förslaget stoppas.',
  'Freja och Milo leder var sitt parti. Freja vill bygga järnvägar. Milo vill sänka skatten. Landet har inte råd med båda sakerna på en gång. De möts varje dag i flera veckor.',
  'Till slut säger Milo: ”Vi bygger en järnväg i stället för tre. Då kan vi sänka skatten lite.” Freja suckar men nickar.',
  'Talmannen föreslår Freja igen. Nu säger 95 nej, 88 ja och 17 avstår. Freja blir statsminister, och Milo blir minister.');
const GRANSK = TEXT('Frågan i kammaren (skriven för övningen)', 'I det påhittade landet Nordö lovade regeringen att bygga tjugo nya simhallar. Efter tre år finns det fyra.',
  'Alva sitter i parlamentet men hör till ett parti som inte är med i regeringen. Alva ställer en fråga till ministern i kammaren, alltså salen där parlamentet möts: ”Var är de andra sexton?”',
  'Ministern svarar att priset på betong har stigit. Alva har läst en rapport. ”Priset steg först i år”, säger Alva. Tidningarna skriver om svaret. En månad senare lägger regeringen fram en ny plan med datum för varje simhall.');

const R1 = [
  V('Ett parti är en grupp människor med liknande idéer om samhället. Vad gör ett parti?', 'Berättar vad det vill ändra och ställer upp i val',
    [['Dömer den som har brutit mot en lag och bestämmer straffet','Vilka arbetar med det: partier eller domstolar?'],['Bestämmer vad människor ska rösta på','Vem väljer vad du ska rösta på?']],
    ['Vad vill ett parti att väljarna ska veta?','Tänk på affischer och tal före ett val.'],
    'Partier samlar människor med liknande idéer. De berättar vad de vill, och sedan väljer folket. Därför blir det enklare att veta vad man röstar på.'),
  V('Läs texten. Kan Månpartiet bestämma allt själv?', 'Nej, 21 är mindre än hälften av 50.',
    [['Ja, för Månpartiet har fått flest platser av alla.','Hur många platser har de andra två tillsammans?'],['Nej, 50 platser är för få för ett land.','Beror det på hur många platser som finns?']],
    ['Vad är hälften av 50?','Jämför 21 med hälften. Är det mer eller mindre?'],
    'Hälften av 50 är 25. Månpartiet har bara 21. Det är störst men har ingen majoritet. Majoritet betyder mer än hälften.', EKO),
  N('Läs texten. Hur många platser har Stjärnpartiet och Solpartiet tillsammans?', 29,
    [[37,'Så många har Månpartiet och Stjärnpartiet. Vilka två gäller frågan?'],[34,'Så många har Månpartiet och Solpartiet. Vilka två gäller frågan?'],[19,'Räkna tiotalen en gång till. Vad är 10 + 10?']],
    ['Vilka två tal behöver du?','Lägg ihop 16 och 13.'],
    '16 + 13 = 29. Det är mer än hälften av 50. Därför kan de två mindre partierna styra tillsammans.', EKO),
  T('Partier som får många röster får många platser i riksdagen. En sådan plats har ett eget namn. Det börjar på man… Vilket ord är det?', 'mandat', ['ett mandat','mandatet','mandaten','mandater'],
    [['stol','Man sitter på en stol, men vad heter själva platsen som partiet får?'],['ledamot','Ledamoten är personen. Vad heter platsen?'],['röst','Rösten kommer från väljaren. Vad får partiet för rösterna?']],
    ['Vad fördelas mellan partierna när rösterna är räknade?','Ordet har sex bokstäver. Du hittar det i förklaringen om riksdagsvalet.'],
    'Platsen heter mandat. Riksdagen har 349 mandat. Ju fler röster ett parti får, desto fler mandat.', 'Ordet betyder en plats i riksdagen. Hur fortsätter det efter man…?'),
  V('Statsministern leder regeringen. Hur får Sverige en statsminister?', 'Riksdagen röstar om ett förslag från talmannen.',
    [['Folket röstar på en person i ett eget val till statsminister.','Vad röstar man på i riksdagsvalet: ett parti eller en statsminister?'],['Kungen väljer den som passar bäst.','Får kungen bestämma i politiken?']],
    ['Vem leder arbetet i riksdagen och lägger fram förslaget?','Folket väljer riksdagen. Vad gör riksdagen sedan?'],
    'Talmannen föreslår en person, och riksdagen röstar. Folket väljer alltså inte statsministern direkt. Men folket väljer dem som röstar.'),
  V('En minister har ansvar för en del av det som regeringen gör. Vem bestämmer vilka som blir ministrar?', 'Statsministern',
    [['Talmannen','Talmannen föreslår en person. Vilken?'],['Väljarna','Står ministrarnas namn på valsedeln?']],
    ['Vem är chef för regeringen?','Tänk på en lagledare som väljer sitt lag.'],
    'Statsministern väljer ministrar när riksdagen har godkänt förslaget. Ministrarna har olika områden, till exempel skola eller miljö.'),
  O('Ett nytt parti vill komma in i riksdagen. Ordna det som händer.', ['Partiet får platser i riksdagen.','Några personer med samma idéer startar ett parti.','Tillräckligt många röstar på partiet.','Partiet berättar för väljarna vad det vill.'], 'BDCA',
    ['Vad måste finnas innan någon kan rösta på det?','Behöver väljarna veta något innan de röstar?'],
    'Först startar partiet (B). Sedan berättar det vad det vill (D). Om tillräckligt många röstar på det (C) får det platser (A). Gränsen är oftast fyra procent av rösterna.', 'Kan man rösta på ett parti som ingen har hört talas om?'),
  V('De partier som inte är med i regeringen kallas ofta opposition. Vad gör de?', 'De granskar regeringen och ger egna förslag.',
    [['De åker hem och väntar på nästa val.','Har de fortfarande sina platser i riksdagen?'],['De måste rösta ja till allt som regeringen föreslår.','Får de tycka något annat?']],
    ['Har de kvar sina platser efter valet?','Tänk på vem som annars skulle säga till om något blir fel.'],
    'Oppositionen sitter kvar i riksdagen. Den ställer frågor, granskar och lägger egna förslag. Då kan väljarna jämföra.'),
  V('Ett parti vill bygga ett bibliotek. Ett annat vill bygga en fotbollsplan. De bygger ett mindre bibliotek och en liten bollplan. Vad är det ett exempel på?', 'En kompromiss',
    [['En majoritet','Majoritet handlar om antal. Vad har partierna gjort med sina idéer?'],['En folkomröstning','Har folket röstat om det här?']],
    ['Fick båda precis det de ville?','Vad kallas det när alla ger upp något och alla får något?'],
    'I en kompromiss ger alla upp något. Partier behöver ofta kompromissa, för ett ensamt parti har sällan mer än hälften av platserna.')
];
const R2 = [
  V('Läs texten. Varför stoppades Freja första gången?', 'Mer än hälften av 200 sade nej.',
    [['Milo hade redan blivit statsminister.','Vad blev Milo till slut?'],['Freja hade inte tänkt på skatten.','Vad står det om omröstningen?']],
    ['Hur många sade nej, och hur många är hälften?','Hälften av 200 är 100. Jämför med talet i texten.'],
    '112 är mer än 100. Då stoppas förslaget. Andra gången sade bara 95 nej, och då gick det igenom.', DAL),
  V('Läs texten. Vad gav Freja upp för att få bli statsminister?', 'Två av sina tre järnvägar',
    [['Hela sin plan om järnvägar','Hur många järnvägar blir det?'],['Sin plats i parlamentet','Står det något om det?']],
    ['Vad ville Freja från början, och vad blev det till slut?','Läs vad Milo säger om järnvägarna.'],
    'Freja får en järnväg i stället för tre. Milo får sänka skatten, men bara lite. Båda gav upp något och båda fick något.', DAL),
  V('Läs texten. Fler sade nej än ja den andra gången. Ändå blev Freja statsminister. Hur kan det komma sig?', 'De som sade nej var färre än hälften av alla.',
    [['De som avstod räknas som ja-röster.','Vad betyder det att avstå? Säger man ja då?'],['Talmannen fick bestämma när det blev jämnt.','Var det lika många ja och nej?']],
    ['Vad krävs för att stoppa ett förslag?','Jämför 95 med hälften av 200. Bry dig inte om ja-rösterna.'],
    'För att stoppa förslaget behövs mer än 100 nej. Det var bara 95. Så fungerar det också i Sverige: riksdagen behöver inte älska förslaget, det räcker att den tål det.', DAL),
  V('Tabellen visar vad tre påhittade partier vill. Vilka två har enklast att samarbeta?', 'Klövern och Vallmon',
    [['Klövern och Tisteln','Titta på en kolumn i taget. I hur många är de överens?'],['Vallmon och Tisteln','Titta på en kolumn i taget. I hur många är de överens?']],
    ['I hur många frågor tycker varje par lika?','Räkna lika svar för varje par. Paret med flest är svaret.'],
    'Klövern och Vallmon är överens om skolan och parkerna. Bara skatten skiljer dem åt. Då räcker det med en kompromiss.',
    TABELL('Tre påhittade partier', ['Parti','Skatten','Fler lärare','Fler parker'], [['Klövern','höja','ja','ja'],['Vallmon','sänka','ja','ja'],['Tisteln','sänka','nej','nej']])),
  V('Partier är ofta oense om hur mycket skatt människor ska betala. Vilken mening förklarar bäst varför?', 'De tycker olika om vad som ska betalas gemensamt.',
    [['Partierna får inte veta hur mycket skatt som kommer in till landet.','Är det en hemlighet, eller tycker de olika om vad som är viktigt?'],['De måste vara oense, för så står det i lagen.','Får partier komma överens om de vill?']],
    ['Vad används skatten till?','Tänk på två frågor: Vad ska vi betala tillsammans? Vad ska var och en betala själv?'],
    'Högre skatt kan ge mer pengar till det gemensamma. Lägre skatt gör att var och en får behålla mer. Partierna väger det olika, och båda sidor har skäl för det de tycker.'),
  N('Ett påhittat parlament har 80 platser. Parti A har 34 platser. Hur många platser till behöver partiet minst för att få mer än hälften?', 7,
    [[6,'Då blir det 40. Är 40 mer än hälften av 80, eller precis hälften?'],[46,'Så många platser har de andra. Behöver A alla?'],[41,'Så många platser behövs det. Hur många har A redan?']],
    ['Vad är hälften av 80? Vad är mer än det?','Det behövs 41 platser. Räkna från 34.'],
    'Hälften är 40, så det behövs minst 41. 41 − 34 = 7. Partiet kan leta efter ett litet parti att samarbeta med.'),
  O('Efter valet i ett påhittat land. Ordna det som händer.', ['Statsministern presenterar sina ministrar.','Partiledarna berättar för talmannen vilka de kan samarbeta med.','Parlamentet godkänner förslaget.','Talmannen lägger fram ett namn.'], 'BDCA',
    ['Vad behöver talmannen veta innan namnet läggs fram?','Kan ministrarna väljas innan statsministern är godkänd?'],
    'Talmannen pratar med partierna (B) och lägger fram ett namn (D). Parlamentet godkänner (C). Sedan kommer ministrarna (A).', 'Vem får reda på vad partierna vill, och varför behövs det först?'),
  V('Tor säger: ”Regeringen har 44 av 100 platser. Då kan den aldrig få igenom något.” Vad har Tor missat?', 'Andra partier kan rösta ja i en del frågor.',
    [['Regeringen får rösta två gånger.','Hur många röster har varje plats?'],['44 är mer än hälften av 100.','Vad är hälften av 100?']],
    ['Vilka har de andra 56 platserna? Måste de alltid säga nej?','Tänk på ett förslag som många partier gillar.'],
    'En regering kan ha färre än hälften av platserna. Då måste den prata med andra partier om varje förslag. Det kan ta tid, men fler får vara med och påverka.'),
  V('På valdagen är det tre val: till riksdagen, till regionen och till kommunen. Ines röstar på ett parti till riksdagen och ett annat till kommunen. Är det tillåtet?', 'Ja, man kan tycka olika om olika frågor.',
    [['Nej, då räknas ingen av rösterna.','Är det ett val eller flera olika val?'],['Ja, men bara om partierna samarbetar.','Vem bestämmer hur en väljare får rösta?']],
    ['Hur många valsedlar lägger man på valdagen?','Kommunen och riksdagen bestämmer om olika saker. Vad kan det betyda för väljaren?'],
    'Det är tre olika val med tre valsedlar. Man får välja olika partier. Någon kan till exempel gilla ett partis idéer om skolor i kommunen och ett annat partis idéer om försvaret.')
];
const R3 = [
  V('Läs texten. Hur kunde Alva påverka regeringen utan att vara med i den?', 'Genom att fråga öppet och visa fakta',
    [['Genom att rösta bort ministern','Står det något om en omröstning?'],['Genom att själv bygga simhallar','Vem bygger simhallarna?']],
    ['Vad gjorde Alva i kammaren?','Vad hände efter att tidningarna hade skrivit?'],
    'Alva använde en rapport och ställde frågan så att alla hörde. Tidningarna spred svaret, och regeringen måste göra något. Så kan oppositionen påverka mellan valen.', GRANSK),
  V('Läs texten. Vad visar Alvas svar om betongen?', 'Att ministerns förklaring inte räcker',
    [['Att betong har blivit billigare','Vad säger Alva om priset i år?'],['Att regeringen aldrig ville ha simhallar','Går det att veta det från texten?']],
    ['När steg priset? När lovade regeringen att bygga?','Regeringen hade tre år på sig. Hur var priset de första åren?'],
    'Priset steg först i år. De första åren kan alltså inte förklaras med betongen. Alva säger inte att ministern ljuger, utan visar att något saknas i svaret.', GRANSK),
  V('Tabellen visar platserna i ett påhittat parlament med 100 platser. Två partier ska bilda regering och ha mer än hälften. Lind och Alm vägrar att samarbeta. Ek och Rönn vägrar också. Vilka två partier kan det bli?', 'Lind och Rönn',
    [['Lind och Ek','Räkna platserna. Blir det mer än hälften, eller precis hälften?'],['Alm och Rönn','Räkna platserna. Blir det mer än hälften, eller precis hälften?']],
    ['Vilka par är kvar när du har strukit dem som vägrar?','Räkna platserna i varje par. Vilket får minst 51?'],
    'Lind och Rönn får 40 + 14 = 54. Lind och Ek får 50, och det är bara precis hälften. Alm och Rönn får också 50. Både siffrorna och viljan att samarbeta avgör.',
    TABELL('Platser', ['Parti','Platser'], [['Lind','40'],['Alm','36'],['Rönn','14'],['Ek','10']])),
  V('I en del länder måste ett parti få fyra eller fem procent av rösterna för att få platser. Vilket är ett skäl emot en sådan gräns?', 'De som röstar på små partier får ingen som talar för dem.',
    [['Det blir enklare att bilda en regering när det är färre partier.','Är det ett skäl för eller emot gränsen?'],['Stora partier förlorar alla sina platser.','Påverkas ett parti med trettio procent av gränsen?']],
    ['Vem drabbas av gränsen?','Tänk dig ett parti med tre procent. Vad händer med de rösterna?'],
    'Gränsen gör att det blir färre partier och ofta enklare att bilda regering. Men röster på de minsta partierna ger inga platser. Sverige har en gräns på fyra procent.'),
  V('Tre partier lovar olika saker. Vilket löfte är enklast för väljarna att kontrollera efter fyra år?', '”Vi ska anställa 500 fler poliser.”',
    [['”Vi ska göra landet till en bättre plats.”','Hur mäter man det?'],['”Vi ska alltid lyssna på folket.”','Hur kan man veta om det har hänt?']],
    ['Vilket löfte går att räkna?','Tänk på vad du skulle leta efter om fyra år.'],
    'Antalet poliser går att räkna före och efter. De andra löftena låter bra men kan betyda nästan vad som helst. Det är klokt att fråga: Hur ska vi veta om ni har gjort det?'),
  V('Ett påhittat parlament har 60 platser. Ett förslag till statsminister stoppas om mer än hälften säger nej. 28 säger nej och 20 säger ja. Björkpartiet (2 platser) och Tallpartiet (10 platser) avstår. Vad hade hänt om bara ett av dem hade sagt nej i stället?', 'Bara Tallpartiet hade kunnat stoppa förslaget.',
    [['Båda partierna hade kunnat stoppa förslaget var för sig.','Räkna 28 + 2. Är det mer än hälften av 60?'],['Inget av partierna hade kunnat stoppa förslaget.','Räkna 28 + 10. Är det mer än hälften av 60?']],
    ['Hur många nej krävs när det finns 60 platser?','Pröva partierna ett i taget. Lägg ihop deras platser med de 28.'],
    'Det krävs minst 31 nej. 28 + 10 = 38, så Tallpartiet hade kunnat stoppa förslaget. 28 + 2 = 30 är bara precis hälften. Den som avstår hjälper alltså till att släppa fram förslaget.'),
  V('Tre partier vill alla ha bättre skolor. Det första vill ha mindre klasser. Det andra vill ge lärarna högre lön. Det tredje vill låta elever välja skola. Vad visar det?', 'Partier kan ha samma mål men välja olika vägar.',
    [['Partierna har olika mål men samma väg.','Vad vill alla tre uppnå?'],['Det spelar ingen roll vilket av partierna man röstar på.','Blir skolan likadan oavsett vilket förslag som vinner?']],
    ['Vad är lika och vad är olika?','Skriv målet på en rad och de tre förslagen under.'],
    'Alla vill ha bättre skolor, men de tror på olika lösningar. När man jämför partier räcker det alltså inte att fråga vad de vill. Man måste också fråga hur.'),
  O('En regering i ett påhittat land tappar sitt stöd. Ordna från orsak till följd.', ['Partierna börjar prata om en ny regering.','Två partier i regeringen blir oense om ett kraftverk.','Regeringen har inte längre stöd av tillräckligt många och avgår.','Det ena partiet lämnar regeringen.'], 'BDCA',
    ['Vad är det första problemet?','Kan stödet försvinna innan partiet har lämnat regeringen?'],
    'Partierna blir oense (B). Det ena lämnar (D). Då saknas stödet, och regeringen avgår (C). Till sist börjar arbetet med en ny (A). En regering kan alltså bytas ut också mellan valen.', 'Vad är det som gör att regeringen förlorar sitt stöd?'),
  V('Två elever diskuterar. Mira: ”Det är bäst när ett enda parti har majoritet.” Otto: ”Det är bäst när flera måste samarbeta.” Vilket skäl passar Mira?', '”Då går det fort att fatta beslut, och alla vet vem som har ansvaret.”',
    [['”Då måste förslagen passa fler människor än de som röstade på det största partiet.”','Vem får mest inflytande då: ett parti eller flera?'],['”Då kan ett parti inte ändra allt på en gång.”','Är det en fördel med ett parti eller med flera?']],
    ['Vad är bra med att bara ett parti bestämmer?','Pröva varje skäl: Stämmer det när ett parti styr själv?'],
    'Ett parti med majoritet kan besluta snabbt, och ansvaret är tydligt. När flera samarbetar får fler påverka, men det tar längre tid. Båda har bra skäl. Det är en fråga om vad man tycker är viktigast.')
];

omrade({ arskurs:6, amne:'samhallskunskap', omrade:'beslutsfattande-och-politiska-ideer', namn:'Beslutsfattande och politiska idéer',
  vadKanDu:[
    { del:'samhallskunskap-ak6-sa-fattas-beslut', spar:1, uppgift:K1[0] },
    { del:'samhallskunskap-ak6-partier-och-val', spar:1, uppgift:R1[1] },
    { del:'samhallskunskap-ak6-sa-fattas-beslut', spar:1, uppgift:K1[1] },
    { del:'samhallskunskap-ak6-sa-fattas-beslut', spar:2, uppgift:K2[2] },
    { del:'samhallskunskap-ak6-partier-och-val', spar:2, uppgift:R2[6] },
    { del:'samhallskunskap-ak6-partier-och-val', spar:2, uppgift:R2[7] },
    { del:'samhallskunskap-ak6-sa-fattas-beslut', spar:3, uppgift:K3[7] },
    { del:'samhallskunskap-ak6-partier-och-val', spar:3, uppgift:R3[4] }
  ],
  delar:{
    'samhallskunskap-ak6-sa-fattas-beslut': {
      titel:'Kommun, region och stat',
      forklaring:[
        'Sverige är en [[demokrati]]. Folket väljer politiker i [[val]] vart fjärde år. Politikerna hör oftast till ett [[parti]]. Ett parti är en grupp som har liknande idéer om samhället.',
        '[[Kommunen|kommun]] har ansvar för till exempel skolor och lekplatser. [[Regionen|region]] har ansvar för sjukvården. Staten har ansvar för det som gäller hela landet.',
        'I kommunen beslutar [[kommunfullmäktige]], och i regionen beslutar [[regionfullmäktige]]. [[Riksdagen]] beslutar om lagar. [[Regeringen]] styr landet och ser till att riksdagens beslut blir av.',
        'Den som är 18 år kan ha [[rösträtt]]. Men också den som är yngre kan påverka. Man kan skriva till politiker, samla namn eller gå med i en förening.'
      ],
      exempel:{ titel:'Exempel: Vem ska jag vända mig till?', steg:[
        'Någon har klottrat på en skylt vid skolgården.',
        'Fråga först: Hur stort område gäller det? Bara en plats i kommunen.',
        'Fråga sedan: Vem har ansvar för skolor? Det har kommunen.',
        'Därför skickar man ett meddelande till kommunen och inte till riksdagen.'] },
      ord:{ 'demokrati':'Folkstyre. Folket väljer vilka som ska bestämma, och alla får säga vad de tycker.', 'val':'När folket röstar.', 'parti':'En grupp med liknande idéer om samhället, som man kan rösta på.', 'kommun':'Ett område med egna politiker. Sverige har 290 kommuner.',
        'region':'Ett större område med flera kommuner. Sverige har 21 regioner.', 'kommunfullmäktige':'De folkvalda som beslutar i kommunen.', 'regionfullmäktige':'De folkvalda som beslutar i regionen.', 'riksdagen':'349 folkvalda som beslutar om lagar för hela landet.',
        'regeringen':'Statsministern och de andra ministrarna. De styr landet.', 'rösträtt':'Rätten att rösta i val.', 'majoritet':'Mer än hälften.', 'minoritet':'Mindre än hälften, den mindre gruppen.', 'kompromiss':'En lösning där båda sidor ger upp något.',
        'folkomröstning':'När de som har rösträtt röstar om en enda fråga.', 'ledamot':'En person som är vald till riksdagen eller ett fullmäktige.', 'utskott':'En mindre grupp i riksdagen som granskar förslag.', 'medborgare':'Den som hör till ett land enligt lagen.', 'budget':'En plan för hur pengar ska användas.', 'insändare':'En text som en läsare skickar till en tidning.', 'värdering':'Vad någon tycker är bra eller viktigt.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'I en påhittad kommun vill eleverna ha ett tak över cykelstället vid skolan. Ingen av dem har rösträtt. Förklara hur de kan påverka och vem som beslutar. Skriv 6–10 meningar.',
        checklista:['Jag skriver vem som beslutar.','Jag beskriver minst ett sätt att påverka utan rösträtt.','Jag förklarar varför politikerna kan säga ja eller nej.','Jag har skrivit 6–10 meningar.'],
        exempel:'Det är kommunen som … Eleverna kan …, för då …',
        modell:{
          1:'Kommunen har ansvar för skolan. Därför är det kommunen som beslutar om taket. Eleverna får inte rösta, men de kan skriva till politikerna. De kan också samla namn. Politikerna kan säga ja om många cyklar till skolan. De kan säga nej om pengarna behövs till annat.',
          2:'Skolan hör till kommunen, så det är kommunen som beslutar. Eleverna har inte rösträtt, men de kan ändå påverka. Först kan de räkna hur många cyklar som blir blöta. Sedan kan de skriva till politikerna och skicka med sina siffror. Politikerna kan säga ja, eftersom fler då cyklar till skolan. De kan också säga nej, eftersom pengarna ska räcka till mycket.',
          3:'Det är kommunen som har ansvar för skolan, och därför beslutar kommunens politiker om taket. Eleverna är under 18 år och får inte rösta. De kan ändå påverka på flera sätt. Ett sätt är att ta reda på vad taket kostar och hur många som cyklar. Fakta gör det enklare för politikerna att säga ja. Ett annat sätt är att be den lokala tidningen skriva om saken. Men politikerna måste jämföra med annat, till exempel nya böcker. Kanske kan de mötas i en kompromiss, med tak över halva cykelstället.'
        }
      }
    },
    'samhallskunskap-ak6-partier-och-val': {
      titel:'Partier, val och regering',
      forklaring:[
        'Ett [[parti]] är en grupp människor med liknande idéer om samhället. Partier föreslår lagar och ställer upp i val. De är oense om en del frågor, till exempel hur hög skatten ska vara.',
        'I riksdagsvalet röstar folket på partier. Ju fler röster ett parti får, desto fler [[mandat]] får det i riksdagen. Det finns 349 mandat. Mer än hälften kallas [[majoritet]].',
        'Sedan ska Sverige få en [[regering]]. [[Talmannen|talman]] föreslår en [[statsminister]], och riksdagen röstar. Om mer än hälften säger nej stoppas förslaget. Annars är det godkänt. Statsministern väljer sedan ministrar.',
        'Ett parti har sällan majoritet. Därför måste partier ofta samarbeta och göra en [[kompromiss]]. Det största partiet är inte alltid med i regeringen. Partierna som inte är med i regeringen kallas ofta [[opposition]]. De granskar regeringen och ger egna förslag.'
      ],
      exempel:{ titel:'Exempel: Vilka kan styra tillsammans?', steg:[
        'Ett påhittat parlament har 30 platser. Parti A har 14, parti B har 9 och parti C har 7.',
        'Hälften av 30 är 15. Det behövs alltså minst 16 platser för en majoritet.',
        'A är störst men har bara 14.',
        'A och B har 23 tillsammans. A och C har 21. B och C har precis 16.',
        'Alla tre paren räcker. Nu beror det på vilka partier som kan komma överens.'] },
      ord:{ 'parti':'En grupp människor med liknande idéer om samhället, som man kan rösta på.', 'mandat':'En plats i riksdagen.', 'majoritet':'Mer än hälften.', 'regering':'Statsministern och de andra ministrarna. De styr landet.', 'talman':'Den som leder arbetet i riksdagen.', 'statsminister':'Den som leder regeringen.',
        'kompromiss':'En lösning där alla ger upp något.', 'opposition':'Partier som inte är med i regeringen.', 'minister':'En person i regeringen med ansvar för ett område.', 'parlament':'De folkvalda som beslutar om lagar. I Sverige heter parlamentet riksdagen.', 'avstå':'Att varken rösta ja eller nej.', 'procent':'Hundradelar. 4 procent är 4 av 100.' },
      antal:8, spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{
        uppgift:'I det påhittade landet Björnland har parlamentet 100 platser. Rävpartiet har 42, Ugglepartiet 33 och Lopartiet 25. Rävpartiet är störst, men efter valet bildar Ugglepartiet och Lopartiet regering. Förklara för en yngre elev hur det kan bli så. Skriv 6–10 meningar.',
        checklista:['Jag använder ordet majoritet.','Jag använder siffror ur texten.','Jag berättar hur en statsminister blir vald.','Jag har skrivit 6–10 meningar.'],
        exempel:'Rävpartiet fick flest platser. Men det räcker inte, för …',
        modell:{
          1:'Rävpartiet är störst med 42 platser. Men 42 är inte mer än hälften av 100. Det har alltså ingen majoritet. Ugglepartiet har 33 och Lopartiet har 25. Tillsammans har de 58. Talmannen föreslår en statsminister från ett av de partierna. Parlamentet röstar, och de flesta säger inte nej. Därför får de två partierna styra.',
          2:'Man kan tro att det största partiet alltid får bestämma. Så är det inte. Rävpartiet har 42 av 100 platser, och det är mindre än hälften. Om alla andra säger nej kan partiet inte styra. Ugglepartiet och Lopartiet har pratat med varandra och gjort en kompromiss. De har 58 platser tillsammans, och det är en majoritet. Talmannen föreslår därför någon av deras ledare som statsminister. När parlamentet röstar är det bara Rävpartiet som säger nej. Förslaget går igenom.',
          3:'I ett val tävlar partierna om platser, men det är inte som ett lopp där den som är först vinner allt. Rävpartiet har flest platser, 42 av 100. Ändå har 58 platser gått till andra partier. Talmannen föreslår en statsminister, och förslaget stoppas om mer än hälften i parlamentet röstar nej. Ugglepartiet och Lopartiet kan säga nej tillsammans, för de har majoritet. De kan också enas om en egen statsminister. Då måste båda ge upp något de har lovat. Rävpartiet blir opposition och kan granska dem. Om de två partierna blir osams kan allt ändras igen.' } }
    }
  }
});

})();
/* === SLUT: beslutsfattande-och-politiska-ideer === */

/* === OMRÅDE: samhallsresurser-och-fordelning === */
/* Samhällskunskap åk 6: Samhällsresurser och fördelning. Fakta kontrollerade 2026-12-25. */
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

const FOT = TEXT('Foten på isen (skriven för övningen)', 'Omar halkar på isen en lördag. Foten gör ont. En ambulans kommer efter tolv minuter.', 'På sjukhuset tar de en röntgenbild. Foten är bruten. Omar får gips och kryckor. På måndagen kommer en taxi som kör Omar till skolan.',
  '– Vad kostar allt det här? frågar Omar.', '– Många tusen kronor, säger sköterskan. Men du behöver inte betala det själv.', '– Vem betalar då?', '– Alla som betalar skatt. Förra året var det min tur att bli hjälpt.');
const MOTE = TEXT('Tre miljoner (skriven för övningen)', 'Det är sent på kvällen i Lövhamra. Politikerna sitter kvar i kommunhuset. Nästa år har kommunen tre miljoner kronor att fördela. Önskelistan är längre än så.',
  'Äldreboendet behöver fler som arbetar på natten. Det kostar två miljoner. Skolan i byn vill ha en ny speciallärare och nya böcker. Det kostar en miljon. Taket på ishallen läcker. Att laga det kostar också två miljoner.',
  '– Vi kan höja skatten, säger Ulla. Då räcker det till allt.', '– Då får alla mindre kvar av sin lön, säger Pär. Vi kan i stället vänta med ishallen.', '– Om vi väntar blir skadan större, säger Zeinab. Då kostar taket kanske tre miljoner om två år.', 'Det blir tyst. Alla tre har rätt i det de säger. Ändå måste de bestämma sig före jul.');
const DEB = TEXT('Två röster om skatten (skriven för övningen)', 'Lokalradion har bjudit in två politiker.', '– Vi vill höja skatten lite, säger Ingela. Då kan vi anställa fler på förskolorna. Barnen får mer tid med vuxna. Alla bidrar, och alla får del av det.',
  '– Vi vill sänka den, säger Robin. Då har människor mer pengar kvar. De vet själva bäst vad de behöver. Fler kanske vill flytta hit, och då kan kommunen få in mer pengar till slut.',
  '– Men om ingen flyttar hit? frågar Ingela. Då måste ni spara på något.', '– Och om höjningen gör att folk flyttar härifrån? svarar Robin.', 'Programledaren bryter in.', '– Är det något ni håller med varandra om?', '– Ja, säger båda. Förskolan ska vara bra.', '– Och pengarna ska inte slösas bort, säger Robin.', 'Ingela nickar.');

const K1 = [
  V('Nour köper en tröja för 200 kronor. En del av priset är skatt. Affären skickar den delen till staten. Vad heter skatten?', 'Moms',
    [['Kommunalskatt','Den skatten dras från lönen. Vilken skatt ligger i priset på en vara?'],['Avgift','En avgift betalar man för en viss tjänst. Vilken skatt ligger i priset på nästan allt man köper?']],
    ['Betalar Nour skatten på sin lön eller när Nour handlar?','Ordet är kort och börjar på m. Det står ofta på kvittot.'],
    'Skatten heter moms. Den som handlar betalar den, också den som är barn. På de flesta varor är momsen 25 procent.'),
  N('Elin har en lön på 28 000 kronor. En fjärdedel går till skatt. Hur många kronor har Elin kvar?', 21000,
    [[7000,'Så mycket går till skatt. Hur mycket är kvar?'],[14000,'Du har räknat med hälften. Hur stor del går till skatt?'],[24000,'Är en fjärdedel samma sak som 4 000 kronor?']],
    ['Hur mycket är en fjärdedel av 28 000?','Dela lönen i fyra lika delar. Hur många av delarna får Elin behålla?'],
    '28 000 / 4 = 7 000 kronor i skatt. 28 000 − 7 000 = 21 000 kronor är kvar.'),
  V('Vad menar sköterskan med att det var ”min tur att bli hjälpt”?', 'Att alla kan behöva vården någon gång',
    [['Att sköterskan hade betalat mest i skatt','Säger sköterskan något om hur mycket hen har betalat?'],['Att man bara får hjälp en gång om året','Säger texten att det finns en gräns?']],
    ['Vad hände sköterskan förra året?','Jämför sköterskan då med Omar nu. Vad är lika?'],
    'Ingen vet i förväg vem som blir sjuk eller skadad. När alla betalar skatt finns hjälpen där för den som behöver den.', FOT),
  V('Vilket i texten betalas med skattepengar?', 'Ambulansen, röntgenbilden och gipset',
    [['Bara taxin på måndagen','Hur kom Omar till sjukhuset? Betalade Omar för det?'],['Ingenting, för sjukhuset är gratis att driva','Vad säger sköterskan att allt kostar?']],
    ['Vad fick Omar hjälp med på lördagen?','Leta efter det sköterskan säger om vem som betalar.'],
    'Vården kostar mycket, och det mesta betalas med skatt. Vuxna betalar ofta en liten avgift när de besöker sjukhuset.', FOT),
  T('Skola, sjukvård och hjälp till äldre betalas mest med skatt. Tillsammans ska de ge trygghet genom hela livet. Vad kallas allt detta med ett ord? Ordet börjar på väl…', 'välfärd', ['välfärden','en välfärd','valfard','välfard','välferd','välfärd.'],
    [['välgörenhet','Välgörenhet är gåvor som man ger frivilligt. Vad kallas det som skatten betalar?'],['välstånd','Välstånd är att ett land är rikt. Vad kallas skola, vård och omsorg tillsammans?']],
    ['Vad kallas samhällets trygghet för alla?','Den andra delen av ordet låter nästan som ”färd”.'],
    'Det kallas välfärd. Till välfärden hör också pengar till den som är sjuk eller har små barn.', 'Leta efter ett ord som börjar på väl och slutar på färd. Vilket är det?'),
  O('Följ skattepengarna. Ordna det som händer.', ['Kommunen betalar lön till en lärare.','Peder arbetar en månad i ett snickeri.','Snickeriet drar av skatten från Peders lön och skickar den vidare.'], 'BCA',
    ['Vad måste hända innan det finns någon lön?','Kan kommunen använda pengarna innan de har kommit fram?'],
    'Peder arbetar (B), snickeriet drar skatten (C) och kommunen använder pengarna (A). Läraren betalar också skatt på sin lön, så pengarna går runt.', 'Varifrån kommer pengarna som kommunen använder?'),
  V('En avgift betalas bara av den som använder en viss tjänst. Vilket är en avgift?', 'Tove betalar för sin båtplats i hamnen.',
    [['Tove betalar moms på en ny jacka i affären.','Moms finns på nästan alla varor. Är det en tjänst som bara en del använder?'],['Tove betalar en del av lönen till kommunen.','Får bara Tove nytta av de pengarna?']],
    ['Vad får Tove direkt tillbaka i varje svar?','Pröva: Slipper den betala som inte använder tjänsten?'],
    'Bara den som har en båt i hamnen betalar för platsen. Moms och kommunalskatt är skatter. De går till sådant som många använder.'),
  V('Tabellen visar hur en kommun använder 100 kronor. LSS-stöd är hjälp till en del personer med funktionsnedsättning. Vilka två delar kostar tillsammans lika mycket som skola och förskola?', 'Äldreomsorg och övrigt',
    [['Äldreomsorg och LSS-stöd','Lägg ihop de två talen. Blir det 45?'],['Övrigt och LSS-stöd','Lägg ihop de två talen. Blir det 45?']],
    ['Hur många kronor går till skola och förskola?','Lägg ihop två tal i taget tills du får samma summa.'],
    '25 + 20 = 45 kronor. Skola och äldreomsorg är de största delarna i de flesta kommuner.',
    TABELL('100 kronor (skrivet för övningen)', ['Del','Kronor'], [['Skola och förskola','45'],['Äldreomsorg','25'],['LSS-stöd','10'],['Övrigt','20']])),
  V('Kaj är sjuk i tre veckor och kan inte arbeta. Då får Kaj pengar i stället för lön. En del kommer från arbetsplatsen och en del från staten. Varför finns ett sådant stöd?', 'Så att man klarar sig när man inte kan arbeta',
    [['Så att man ska bli frisk på kortare tid','Vad betalar man med pengarna, medicin eller mat och hyra?'],['Så att arbetsplatsen ska slippa ha någon anställd','Vem är det som behöver hjälp när Kaj är sjuk?']],
    ['Vad händer med lönen när man inte kan arbeta?','Mat och hyra kostar också när man är sjuk. Vad gör stödet då?'],
    'Vem som helst kan bli sjuk. Stödet gör att man kan betala mat och hyra ändå. Det kallas socialförsäkring och betalas gemensamt.')
];
const K2 = [
  V('Vilket problem har politikerna i Lövhamra?', 'Det de vill göra kostar mer än de har.',
    [['Ingen vet vad de olika sakerna kostar.','Vilka summor nämns i texten?'],['De är oense om vad ett äldreboende är.','Säger någon att äldreboendet inte behövs?']],
    ['Vad blir summan om man lägger ihop hela önskelistan?','Jämför summan med det kommunen har nästa år.'],
    '2 + 1 + 2 = 5 miljoner, men det finns bara tre. Då måste de välja, vänta eller få in mer pengar. Så är det i nästan alla kommuner.', MOTE),
  V('Vilken är nackdelen med Pärs förslag, enligt Zeinab?', 'Taket kan bli dyrare att laga längre fram.',
    [['Människor får mindre kvar av lönen.','Vems förslag gäller den nackdelen?'],['Äldreboendet får ingen personal alls.','Vad vill Pär vänta med?']],
    ['Vad händer med taket om man väntar?','Jämför vad taket kostar nu med vad det kan kosta om två år.'],
    'Att vänta sparar pengar i år, men skadan växer. Varje val har en baksida. Därför måste politiker tänka på både nu och senare.', MOTE),
  N('Momsen är 6 kronor på en bok och 25 kronor på ett spel, om varan kostar 100 kronor utan moms. En klass köper tre sådana böcker och ett sådant spel. Hur många kronor blir momsen sammanlagt?', 43,
    [[31,'Hur många böcker köper klassen?'],[443,'Det är hela priset. Hur stor del av det är moms?'],[93,'Vilken vara köper de tre av?'],[124,'Är momsen lika stor på böcker och spel?']],
    ['Hur mycket moms blir det på alla böckerna?','Räkna böckerna för sig. Lägg sedan till momsen på spelet.'],
    '3 · 6 = 18 kronor. 18 + 25 = 43 kronor i moms. Staten har alltså olika moms på olika varor.'),
  V('Momsen är lägre på böcker än på de flesta andra varor. Vad vill staten troligen uppnå med det?', 'Att fler ska ha råd att köpa böcker',
    [['Att affärer ska sluta att sälja böcker','Blir en bok billigare eller dyrare av låg moms?'],['Att staten ska få in mer pengar på böcker','Ger en lägre skatt mer eller mindre pengar per bok?']],
    ['Vad händer med priset när momsen är låg?','Tänk på vad ett lägre pris kan få människor att göra.'],
    'Låg moms kan ge ett lägre pris. Riksdagen kan alltså använda skatten för att göra vissa saker billigare. Nackdelen är att staten får in mindre pengar.'),
  V('Diagrammet visar vad vård, skola och omsorg kostar för en person på ett år i olika åldrar. Vilken slutsats passar bäst?', 'Kostnaden är störst för barn och äldre.',
    [['Kostnaden är störst mitt i livet.','Vilken stapel är kortast?'],['Kostnaden är lika stor hela livet.','Är staplarna lika långa?']],
    ['Vilken stapel är kortast, och vilka är längre?','Tänk på vem som går i skolan och vem som oftare behöver vård.'],
    'Barn går i skola, och äldre behöver ofta mer vård. Mitt i livet arbetar många och betalar skatt. Så får man del av välfärden i olika delar av livet.',
    STAPLAR('Kostnad per person (skrivet för övningen)', 'tusen kronor', 150, 50, [['0–19 år',100],['20–64 år',50],['över 65 år',150]])),
  V('En målare säger: ”Du får billigare målning om vi hoppar över kvittot. Då betalar jag ingen skatt.” Vad blir följden om många gör så?', 'Det blir mindre pengar till skola och vård.',
    [['Skolor och sjukhus slipper att köpa färg.','Varifrån kommer pengarna till skolor och sjukhus?'],['Alla målare får högre lön från staten.','Betalar staten målarens lön här?']],
    ['Vart skulle skatten ha gått?','Följ pengarna. Vem får mindre när skatten inte betalas?'],
    'Det kallas svartarbete och är olagligt. De gemensamma pengarna blir mindre. Målaren kan också sakna skydd om det händer en olycka.'),
  V('Jämför de två personerna i tabellen. Vad stämmer?', 'Bea betalar både fler kronor och en större del.',
    [['Bea betalar fler kronor men en mindre del.','Jämför procenten. Vem har den högsta?'],['Båda betalar lika stor del av sin lön.','Titta i kolumnen ”Del”. Står det samma procent?']],
    ['Vilka två kolumner behöver du jämföra?','Titta först på procenten och sedan på kronorna.'],
    'Bea betalar 30 procent och Alf 20 procent. I Sverige betalar den som har hög lön ofta en större del. En del tycker att det är rättvist, andra tycker att skillnaden borde vara mindre.',
    TABELL('Skatt på lön (skrivet för övningen)', ['Namn','Lön','Del','Skatt'], [['Alf','20 000 kr','20 %','4 000 kr'],['Bea','60 000 kr','30 %','18 000 kr']])),
  O('Staten kan skicka pengar till kommunerna. Ordna händelserna.', ['Kommunen anställer två undersköterskor.','Riksdagen beslutar om mer pengar till äldreomsorgen.','Gun, som är 88 år, får hjälp fler gånger om dagen.','Staten betalar ut pengarna till kommunen.'], 'BDAC',
    ['Var börjar det, hos Gun eller hos dem som beslutar?','Kommunen kan inte anställa förrän pengarna finns. Vad märker Gun allra sist?'],
    'Riksdagen beslutar (B), staten betalar ut (D), kommunen anställer (A) och Gun får mer hjälp (C). Beslut långt bort kan alltså märkas hemma hos någon.', 'Vad måste finnas innan kommunen kan anställa någon?'),
  V('Milla säger: ”Den som aldrig är sjuk får ingenting för sin skatt.” Vad har Milla missat?', 'Att skatten också går till vägar, skolor och polis',
    [['Att den som aldrig är sjuk slipper betala skatt','Får friska personer behålla hela lönen?'],['Att skatten bara går till dem som har små barn','Vilka använder vägar och bibliotek?']],
    ['Vad mer än vård betalas med skatt?','Tänk på allt du passerar på en promenad genom en stad.'],
    'Alla använder något som skatten betalar, till exempel gator och räddningstjänst. Dessutom är det en trygghet att vården finns, även om man inte behöver den i år.')
];
const K3 = [
  V('Vad är Ingela och Robin överens om?', 'Att barnen ska ha en förskola som är bra',
    [['Att skatten behöver ändras åt samma håll','Vad vill var och en göra med skatten?'],['Att fler kommer att flytta till kommunen','Vem tror det, och vem är tveksam?']],
    ['Vad svarar de när programledaren frågar?','Läs slutet. Skilj på målet och på vägen dit.'],
    'De har samma mål men olika idéer om hur man når det. Den ena litar mest på gemensamma lösningar. Den andra litar mest på att människor väljer själva.', DEB),
  V('Båda säger ”om” när de talar om vad som kan hända. Vad visar det?', 'Att följderna av ett beslut är osäkra',
    [['Att båda talar om saker som redan har hänt','Har skatten ändrats ännu?'],['Att den som använder ordet har fel','Kan man ha en rimlig tanke fast man inte är säker?']],
    ['Vet någon av dem säkert vart människor kommer att flytta?','Tänk på skillnaden mellan att veta och att gissa om framtiden.'],
    'Ingen vet säkert hur människor gör när skatten ändras. Därför bör väljare fråga båda: Vad gör ni om det inte blir som ni tror?', DEB),
  V('Två skolor ska dela på pengar till läxhjälp. Skolorna är lika stora, men på den ena behöver fler elever hjälp. Vilket argument stöder att den skolan får mer?', 'Pengarna bör gå dit där behovet är störst.',
    [['Alla skolor bör få exakt lika mycket.','Skulle den ena skolan få mer om man följde den regeln?'],['Skolorna bör turas om att få pengarna.','Handlar det argumentet om behov eller om tur?']],
    ['Vad är olika mellan skolorna?','Leta efter argumentet som bygger på just den skillnaden.'],
    'Argumentet bygger på behov. Ett annat argument är att lika för alla är enklast och tydligast. Politiker väger ofta de två tankarna mot varandra.'),
  N('Liv tjänar 32 000 kronor och betalar 30 procent av lönen i skatt. Samma månad handlar Liv varor där momsen är 200 kronor. Hur många kronor betalar Liv i skatt och moms sammanlagt?', 9800,
    [[9600,'Det är skatten på lönen. Vad betalar Liv mer?'],[22600,'Du har räknat med det Liv har kvar. Hur mycket är 30 procent av lönen?'],[9400,'Ska momsen läggas till eller dras bort?'],[3400,'Du har räknat med 10 procent. Hur många procent är skatten?']],
    ['Hur mycket är 10 procent av 32 000?','Ta tio procent tre gånger. Lägg sedan till momsen.'],
    '10 procent är 3 200 kronor. 3 · 3 200 = 9 600 kronor. 9 600 + 200 = 9 800 kronor. Man betalar alltså skatt både när man tjänar pengar och när man handlar.'),
  V('Tabellen jämför två påhittade länder. Lönen är från början lika stor. Vilken slutsats stöds av tabellen?', 'Båda länderna har en fördel och en nackdel.',
    [['Alla människor har det bättre i land A.','Vad har man kvar av lönen i land A?'],['Alla människor har det bättre i land B.','Vad händer i land B om man behöver sjukhuset ofta?']],
    ['Vad är bra och vad är mindre bra i varje land?','Tänk på två personer: en som ofta är sjuk och en som nästan aldrig är det.'],
    'I land A är vården billig, men man har mindre kvar av lönen. I land B är det tvärtom. Vad som är bäst beror på vad man tycker är viktigast.',
    TABELL('Två länder (skrivet för övningen)', ['Land','Kvar av lönen','En dag på sjukhus'], [['A','18 000 kr','100 kr'],['B','24 000 kr','4 000 kr']])),
  V('Ett land har en särskild skatt på plastkassar. Skatten ska ge pengar och få människor att använda färre kassar. Vad händer om nästan alla slutar köpa kassar?', 'Miljömålet nås, men pengarna blir få.',
    [['Båda målen nås, och pengarna blir många.','Varifrån kommer pengarna om ingen köper kassar?'],['Inget av målen nås, för skatten är kvar.','Hur har människor ändrat det de gör?']],
    ['Vilka två mål har skatten?','Pröva ett mål i taget. Vad händer med vart och ett när färre köper kassar?'],
    'Skatten har två mål som drar åt olika håll. Ju bättre den fungerar för miljön, desto mindre pengar ger den. Då kan staten inte räkna med samma inkomst varje år.'),
  V('På en ö betalar 200 hushåll till en gemensam brandbil. Ett hushåll säger: ”Vi betalar inte. Bilen finns ju ändå.” Varför är det ett problem om fler tänker så?', 'Till slut finns det inte pengar till bilen.',
    [['Till slut får ön för många brandbilar.','Vad händer med pengarna när färre betalar?'],['Till slut vill ingen bo kvar på ön.','Det kan man inte veta. Vad händer först med bilen?']],
    ['Vad händer om hälften av hushållen slutar betala?','Tänk på vad bilen kostar och hur många som delar på den.'],
    'En person som inte betalar märks knappt. Men om många gör så försvinner det som alla behöver. Det är ett skäl till att skatt inte är frivillig.'),
  O('Unga flyttar från en liten kommun. Ordna följderna till en kedja.', ['Politikerna måste välja vad kommunen ska spara på.','Färre som arbetar bor kvar i kommunen.','Resorna till biblioteket blir längre, för ett av två har stängt.','Kommunen får in mindre skatt.'], 'BDAC',
    ['Vad händer allra först när unga flyttar?','Fråga vid varje steg: Vad måste ha hänt innan det här kan hända?'],
    'Färre arbetar i kommunen (B), och skatten minskar (D). Då måste politikerna välja (A), och ett bibliotek stänger (C). Staten kan hjälpa till genom att skicka pengar.', 'Vad får kommunen pengar från? Vad händer när de pengarna minskar?'),
  V('En rubrik säger: ”Kommunen dubblar pengarna till skolbiblioteken!” Summan har gått från 5 000 till 10 000 kronor. Den ska räcka till tio skolor. Vad döljer rubriken?', 'Att summan är liten för varje skola',
    [['Att pengarna egentligen har minskat','Är 10 000 mer eller mindre än 5 000?'],['Att skolorna inte har några bibliotek','Säger texten något om att bibliotek saknas?']],
    ['Hur många kronor får varje skola?','Dela den nya summan på skolorna. Hur många böcker räcker det till?'],
    '10 000 / 10 = 1 000 kronor per skola. Det räcker till några få böcker. Rubriken är sann, men man behöver också veta hur mycket pengar det gäller.')
];

omrade({ arskurs:6, amne:'samhallskunskap', omrade:'samhallsresurser-och-fordelning', namn:'Samhällsresurser och fördelning',
  vadKanDu:[
    { del:'samhallskunskap-ak6-skatt-och-valfard', spar:1, uppgift:K1[0] }, { del:'samhallskunskap-ak6-skatt-och-valfard', spar:1, uppgift:K1[1] },
    { del:'samhallskunskap-ak6-skatt-och-valfard', spar:2, uppgift:K2[5] }, { del:'samhallskunskap-ak6-skatt-och-valfard', spar:2, uppgift:K2[4] },
    { del:'samhallskunskap-ak6-skatt-och-valfard', spar:3, uppgift:K3[4] }, { del:'samhallskunskap-ak6-skatt-och-valfard', spar:3, uppgift:K3[6] }
  ],
  delar:{
    'samhallskunskap-ak6-skatt-och-valfard': {
      titel:'Skatt och välfärd',
      forklaring:[
        '[[Skatt]] är pengar som människor och företag betalar till det gemensamma. Den som arbetar betalar [[kommunalskatt]] på sin lön. Den som handlar betalar [[moms]]. Den ligger redan i priset.',
        'Skatten betalar det mesta av [[välfärden|välfärd]], till exempel skola, sjukvård och hjälp till äldre. Den går också till vägar och polis. En [[avgift]] är något annat. Den betalar man för en viss tjänst.',
        'Pengarna räcker inte till allt. Därför gör politikerna en [[budget]] och väljer. En högre skatt kan ge mer pengar till det gemensamma. En lägre skatt ger människor mer kvar att bestämma över själva. Partierna tycker olika om vad som är bäst.'
      ],
      exempel:{ titel:'Exempel: Så räknar du 30 procent', steg:[
        'En lön är 24 000 kronor. Skatten är 30 procent.',
        'Börja med 10 procent. Det är en tiondel: 24 000 / 10 = 2 400 kronor.',
        '30 procent är tre sådana delar: 3 · 2 400 = 7 200 kronor.',
        'Kvar av lönen: 24 000 − 7 200 = 16 800 kronor.'] },
      ord:{ 'skatt':'Pengar som människor och företag måste betala till stat, region och kommun.', 'kommunalskatt':'Skatt på lön. Den går till kommunen och regionen.', 'moms':'Skatt som ligger i priset på varor och tjänster.', 'välfärd':'Det gemensamma som ska ge trygghet, till exempel skola, vård och omsorg.',
        'avgift':'Pengar som man betalar för en viss tjänst.', 'budget':'En plan för hur pengar ska användas.', 'socialförsäkring':'Gemensamma pengar till den som till exempel är sjuk eller hemma med små barn.', 'omsorg':'Hjälp i vardagen, till exempel för äldre.',
        'svartarbete':'Arbete där man låter bli att betala skatt. Det är olagligt.', 'tjänst':'Något någon gör åt en annan, till exempel klipper håret.', 'behov':'Det någon måste ha.', 'hushåll':'De som bor tillsammans och delar på mat och kostnader.', 'argument':'Ett skäl för eller emot något.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En påhittad kommun funderar på att höja skatten för att anställa fler lärare. Förklara en fördel och en nackdel med förslaget. Du behöver inte skriva vad du själv tycker. Skriv 6–10 meningar.',
        checklista:['Jag förklarar vad skatten ska användas till.','Jag skriver en fördel och förklarar den.','Jag skriver en nackdel och förklarar den.','Jag har skrivit 6–10 meningar.'],
        exempel:'En fördel är att … eftersom … En nackdel är att …',
        modell:{
          1:'Kommunen vill höja skatten. Pengarna ska gå till fler lärare. En fördel är att eleverna kan få mer hjälp. En nackdel är att människor får mindre kvar av lönen. Då kan de inte köpa lika mycket. Politikerna måste därför väga fördelen mot nackdelen.',
          2:'Kommunen vill höja skatten för att kunna anställa fler lärare. En fördel är att varje lärare då får färre elever. Eleverna kan få hjälp snabbare. En nackdel är att alla som arbetar får mindre pengar kvar. Det märks mest för den som har låg lön. Därför måste politikerna jämföra fördelen med nackdelen.',
          3:'Förslaget är att höja skatten och använda pengarna till fler lärare. En fördel är att eleverna kan få mer hjälp. På lång sikt kan det betyda att fler klarar skolan och får ett arbete. Då betalar de själva skatt. En nackdel är att människor får mindre kvar av sin lön redan nu. En del kanske flyttar till en kommun med lägre skatt. Ett annat sätt är att spara på något annat, men då märks det där. Partier som vill nå samma mål kan därför välja olika vägar.'
        }
      }
    }
  }
});

})();
/* === SLUT: samhallsresurser-och-fordelning === */

/* === OMRÅDE: individer-och-gemenskaper === */
/* Samhällskunskap åk 6: Individer och gemenskaper. Fakta kontrollerade 2026-12-25. */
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

const CAFE = TEXT('Finska på torsdagar (skriven för övningen)', 'På biblioteket är det språkcafé. Runt bordet sitter sex personer. De talar finska.',
  'Veikko är pensionär och har talat finska hela livet. Aino är busschaufför. Ainos föräldrar kunde finska men talade svenska med sina barn.', '– Nu lär jag mig som vuxen, säger Aino. Jag förstår mer varje vecka.', 'Bredvid sitter Milo, tolv år. Milo spelar in ett klipp om ord som bara sverigefinnar använder.',
  '– Fiikata! skrattar Veikko. Det säger ingen i Finland. Det betyder att fika.');
const SKOLA = TEXT('Språket som blev tyst (skriven för övningen)', 'Året är 1935. Hilma är åtta år och bor i Tornedalen. Hemma talar alla meänkieli. I skolan är det svenska som gäller. Så har staten bestämt. På rasten säger Hilma något på meänkieli till en vän. Läraren säger åt Hilma att vara tyst.',
  'Hilma blir vuxen och får egna barn. Med dem talar Hilma svenska.', '– Jag ville att det skulle gå bra för dem i skolan, berättar Hilma långt senare.', 'Barnen förstår lite meänkieli men talar det inte. Barnbarnet Jonna kan bara några få ord.',
  'När Jonna är tjugo år börjar Jonna på en kurs. Första lektionen handlar om väder och mat. Efter ett år ringer Jonna till Hilma och pratar i tio minuter, bara på meänkieli.', 'Det blir tyst i luren en stund.', '– Nu måste du ringa varje söndag, säger Hilma.');
const SAMRAD = TEXT('Ett möte för sent (skriven för övningen)', 'Lövhamra kommun ska börja med äldreomsorg på finska. Politikerna är stolta. De har redan valt ett hus, skrivit en broschyr och bestämt vilken dag det ska öppna. Efter det bjuder de in den finska föreningen.',
  '– Vad fint, säger Seija från föreningen. Men huset ligger långt från bussen. Och broschyren finns bara på nätet. Många av våra äldre har ingen dator.', '– Vi ville överraska er, säger en politiker.', '– Vi hade hellre blivit tillfrågade, svarar Seija.',
  'Kommunen backar. Under våren träffas de fyra gånger. Föreningen berättar vad de äldre önskar. En del vill ha finska tidningar. Andra tycker att det viktigaste är att någon i personalen förstår finska på natten.', 'I september öppnar boendet, i ett annat hus. Det tog längre tid, men nu är kön lång.');

const K1 = [
  V('Tabellen visar dagar då fyra av de nationella minoriteterna firas eller uppmärksammas. En skola vill göra något på själva dagen. För vilken grupp har de flesta skolor sommarlov då?', 'Tornedalingar',
    [['Romer','Vilken månad står på den raden? Har skolan sommarlov då?'],['Sverigefinnar','Vilken månad står på den raden? Har skolan sommarlov då?']],
    ['Vilka månader har skolan sommarlov?','Leta efter en sommarmånad i den andra kolumnen.'],
    'Tornedalingarnas dag är den 15 juli. Sverige har fem nationella minoriteter. Den femte är judar.',
    TABELL('Fyra dagar', ['Grupp','Dag'], [['Samer','6 februari'],['Sverigefinnar','24 februari'],['Romer','8 april'],['Tornedalingar','15 juli']])),
  V('Emils mormor är tornedaling. Emil funderar på om Emil också är det. Vem avgör den frågan?', 'Emil själv',
    [['Emils skola','Får en skola bestämma vilken grupp en elev hör till?'],['Kommunen','Har kommunen en lista över vem som är vad?']],
    ['Kan någon annan veta hur man ser på sig själv?','Tänk på vem frågan handlar om.'],
    'I Sverige avgör var och en själv om man hör till en nationell minoritet. Ingen får tvinga en, och ingen får hindra en. Man kan också höra till flera grupper.'),
  V('Vid en väg står en skylt med två namn på samma ort. Det ena är på svenska och det andra på samiska. Vad visar skylten?', 'Att båda språken hör till platsen',
    [['Att orten har bytt namn nyligen','Skulle man då skriva båda namnen? Vilka språk är det?'],['Att vägen leder till två olika orter','Hur många orter gäller skylten, enligt frågan?']],
    ['Vilka har bott på platsen och gett den namn?','Två namn, men en plats. Vad säger det om dem som bor där?'],
    'Platsen har namn på båda språken, eftersom människor har talat båda där. När namnen syns på skyltar blir språket en del av vardagen för alla.'),
  V('En tidning ska skriva om hur tornedalingar lever i dag. Den har bara en bild från år 1900. Vad är problemet med bilden?', 'Den visar inte hur människor lever nu.',
    [['Den visar en plats som inte finns kvar.','Finns Tornedalen i dag? Vad kan ha ändrats där?'],['Den visar vilket språk människor talar.','Kan man se på en bild vilket språk någon talar?']],
    ['Vilken tid ska texten handla om?','Jämför med när bilden togs. Vad kan ha ändrats sedan dess?'],
    'En gammal bild kan berätta om förr. Men tornedalingar i dag har olika yrken och intressen, precis som andra. Då behövs nya bilder.'),
  N('Sverige har 290 kommuner. År 2026 har 85 av dem ett särskilt ansvar för ett eller flera minoritetsspråk. Hur många kommuner har inte det?', 205,
    [[375,'Du har lagt ihop talen. Ska svaret vara större än 290?'],[215,'Kontrollera tiotalen. Vad är 290 − 80?'],[195,'Kontrollera tiotalen. Vad är 290 − 80, och sedan 5 till?']],
    ['Ska de 85 räknas med eller tas bort?','Ta bort 80 först och sedan 5.'],
    '290 − 85 = 205 kommuner. Områdena kallas förvaltningsområden. Där kan man till exempel få förskola och äldreomsorg på språket.'),
  T('Ett språk talas mest i Tornedalen, i norra Sverige. Namnet betyder ”vårt språk”. Det är ett av Sveriges fem nationella minoritetsspråk. Vad heter det?', 'meänkieli', ['meankieli','meän kieli','mean kieli','meänkeli','menkieli','meänkielli','meenkieli','mäenkieli'],
    [['finska','Finska är ett eget minoritetsspråk. Vad heter språket som är släkt med finska och talas i Tornedalen?'],['samiska','Samiska talas i Sápmi. Vilket språk har ett namn som betyder ”vårt språk”?'],['jiddisch','Jiddisch är ett judiskt språk. Vilket språk hör till Tornedalen?']],
    ['Vilka fem minoritetsspråk finns det?','”Kieli” betyder språk. Vad kommer före?'],
    'Språket heter meänkieli. Det är släkt med finska. De andra minoritetsspråken är finska, jiddisch, romani chib och samiska.', 'Språkets namn slutar på kieli, som betyder språk. Vilket är det?'),
  O('Så har judars rättigheter i Sverige ändrats. Ordna från äldst till nyast.', ['Judar får samma rättigheter som andra medborgare.','Staten bestämmer att judar bara får bo i några få städer.','Judar blir en av fem nationella minoriteter.'], 'BAC',
    ['Var reglerna hårdast i början eller i slutet?','Erkännandet som nationell minoritet kom så sent som år 2000.'],
    'Reglerna kom 1782 (B). År 1870 fick judar samma rättigheter (A). År 2000 blev de en nationell minoritet (C). Det tog alltså lång tid.', 'Kan man få samma rättigheter innan man har haft färre? Vad kom då först?'),
  V('Varför lär sig Aino finska som vuxen?', 'Ainos föräldrar talade svenska med barnen.',
    [['Aino behöver finska för att köra buss.','Säger texten att finskan har med arbetet att göra?'],['Aino har nyss flyttat till Sverige.','Vad får vi veta om Ainos barndom?']],
    ['Vilket språk hörde Aino hemma som barn?','Leta efter meningen om Ainos föräldrar.'],
    'Aino hörde inte så mycket finska som barn. Många gör som Aino och lär sig släktens språk senare i livet.', CAFE),
  V('Vad visar ordet ”fiikata”?', 'Att sverigefinnar har skapat egna ord',
    [['Att ordet är vanligt i hela Finland','Vad säger Veikko om Finland?'],['Att finska och svenska är samma språk','Vilket svenskt ord liknar det? Räcker det för att språken ska vara lika?']],
    ['Var används ordet, och var används det inte?','Säg ordet högt. Vilket svenskt ord hör du i det?'],
    'Ordet är en blandning av svenska och finska. Språk lever och förändras där människor möts. Sverigefinska har flera sådana ord.', CAFE)
];
const K2 = [
  V('Vem hade bestämt att det bara skulle vara svenska i Hilmas skola?', 'Staten',
    [['Hilmas föräldrar','Vilket språk talade familjen hemma?'],['Barnen i klassen','Vad gör Hilma på rasten? Hade barnen valt själva?']],
    ['Vilket ord står i meningen ”Så har … bestämt”?','Läraren säger till, men vem har gjort regeln? Leta i det första stycket.'],
    'Staten ville att alla skulle tala svenska. I Tornedalen fick många barn inte använda sitt språk i skolan. År 2023 skrev en kommission att staten och Svenska kyrkan hade ansvar för det.', SKOLA),
  V('Vad visar texten om hur ett språk kan försvinna och komma tillbaka?', 'Ett förbud kan märkas i flera generationer.',
    [['Ett förbud slutar märkas när skolan är slut.','Vilket språk talar Hilma med sina egna barn? Varför?'],['Ett språk som har tystnat går inte att lära sig.','Vad gör Jonna när Jonna är tjugo år?']],
    ['Vilka tre generationer finns i texten, och vad kan var och en?','Följ språket från Hilma till barnen och till Jonna.'],
    'Hilma slutade föra språket vidare, och barnbarnet kunde bara några ord. Men Jonna lärde sig det igen. Ett språk kan alltså komma tillbaka om någon får chansen.', SKOLA),
  V('År 1782 bestämde kungen och staten att judar bara fick bo i Stockholm, Göteborg och Norrköping. Andra invånare hade inte den regeln. Vad gjorde regeln orättvis?', 'Den gällde bara människor i en viss grupp.',
    [['Den frågade inte städerna om lov.','Hade regeln blivit rättvis om städerna sa ja?'],['Den gjorde att städerna växte för fort.','Står det i frågan? Vem fick inte välja?']],
    ['Vem fick inte välja var de skulle bo?','Jämför med andra invånare. Vad var olika?'],
    'Regeln byggde på vilken grupp man hörde till, inte på vad man hade gjort. Reglerna togs bort steg för steg under 1800-talet. Alla människor har rätt att behandlas lika.'),
  V('Under en stor del av 1900-talet fick romska familjer ofta inte stanna länge på en plats. Kommuner och myndigheter bestämde det. Därför fick många barn inte gå i skolan. Vad hade behövt ändras först?', 'Reglerna om hur länge de fick stanna',
    [['Antalet skolor som fanns i landet','Hade fler skolor hjälpt den som måste resa vidare?'],['Antalet veckor på skolans sommarlov','Hade ett kortare lov hjälpt den som måste resa vidare?']],
    ['Vad var orsaken till att barnen inte fick gå i skolan?','Följ kedjan baklänges. Vem hade gjort regeln?'],
    'Det var regler från samhället som stängde ute barnen. Många romer kämpade för sin rätt till bostad och skola. En av dem var författaren Katarina Taikon.'),
  V('Paavo bor i Skåne och talar både svenska och finska. Paavo vill skriva ett brev till Skatteverket på finska. Lagen ger alla rätt att skriva dit på finska, meänkieli eller samiska. Vad gäller för Paavo?', 'Paavo får skriva på finska.',
    [['Paavo måste först flytta norrut.','Säger lagen att man måste bo på en viss plats?'],['Paavo måste skriva på svenska.','Får bara den som saknar svenska använda rätten?']],
    ['Vilka gäller lagen, enligt frågan?','Leta efter ordet ”alla”. Finns det något villkor efter det?'],
    'Rätten gäller i hela landet och också för den som kan svenska. Syftet är att språken ska användas, inte bara finnas.'),
  N('En elev har undervisning i romani chib 40 minuter i veckan. Ett läsår har 36 sådana veckor. Hur många timmar blir det på ett läsår?', 24,
    [[1440,'Det är minuter. Hur många minuter går det på en timme?'],[36,'Är varje lektion en hel timme?'],[76,'Du har lagt ihop talen. Hur många minuter blir det om varje vecka har 40?'],[14.4,'Du har delat med 100. Hur många minuter går det på en timme?']],
    ['Hur många minuter blir det på 36 veckor?','Räkna ut minuterna först. Gör sedan om dem till timmar.'],
    '36 · 40 = 1 440 minuter. 1 440 / 60 = 24 timmar. Den som hör till en nationell minoritet kan få undervisning i språket, även om man är nybörjare.'),
  V('Romani chib har många former, som kallas varieteter. Två personer som talar var sin form förstår kanske inte varje ord. En kommun ska översätta en broschyr. Vad bör kommunen göra?', 'Fråga vilka former som talas i kommunen',
    [['Välja den form som har kortast ord','Hjälper korta ord den som talar en annan form?'],['Skriva en rad på varje form av språket','Vem kan då läsa hela broschyren?']],
    ['Vem ska kunna läsa broschyren?','Vad behöver kommunen veta om läsarna innan den översätter?'],
    'Det finns flera romska grupper i Sverige, och de talar olika former av romani chib. De som ska läsa vet bäst vad som fungerar.'),
  O('Så har meänkieli och tornedalingar behandlats av staten. Ordna från äldst till nyast.', ['Meänkieli blir ett nationellt minoritetsspråk.','Sverige och Finland får en gräns längs älven, mitt i ett område med samma språk.','En kommission berättar vad förbudet i skolan ledde till.','Staten öppnar skolor där bara svenska får användas.'], 'BDAC',
    ['Vad måste ha hänt innan någon kan undersöka det?','Gränsen kom 1809. Språket fick skydd år 2000. Vad ligger mellan, och vad kom efter?'],
    'Gränsen kom 1809 (B) och skolorna 1888 (D). Språket blev minoritetsspråk år 2000 (A). Kommissionen blev klar 2023 (C).', 'Kom skolorna före eller efter att språket fick skydd?'),
  V('Nellie säger: ”Man måste kunna finska för att vara sverigefinne.” Vad är fel i det?', 'Man kan höra till gruppen utan att tala språket.',
    [['Man måste vara född i Finland för att få räknas.','Många sverigefinnar är födda i Sverige. Vem avgör vad man är?'],['Man måste kunna både finska och meänkieli.','Är det antalet språk som avgör?']],
    ['Vem bestämmer om man hör till gruppen?','Tänk på någon vars föräldrar inte förde språket vidare.'],
    'Var och en avgör själv om man är sverigefinne. Språket är viktigt för många, men en del har aldrig fått chansen att lära sig det.')
];
const K3 = [
  V('Vilket misstag gjorde kommunen i början?', 'Den bestämde innan den hade frågat.',
    [['Den frågade innan den hade bestämt.','När kom föreningen med, före eller efter valet av hus?'],['Den ville inte ha någon omsorg på finska.','Vad är politikerna stolta över i början?']],
    ['I vilken ordning händer sakerna i första stycket?','Politikerna menade väl. Vad visste de ändå inte om de äldre?'],
    'Kommunen hade god vilja men saknade kunskap. Lagen säger att minoriteter ska få påverka i frågor som rör dem. Då måste man fråga tidigt.', SAMRAD),
  V('Vad är det starkaste beviset i texten för att samtalen gav resultat?', 'Många vill bo i det nya huset.',
    [['Politikerna var stolta från början.','När var de stolta? Hade de då pratat med föreningen?'],['Det tog längre tid än det var tänkt.','Visar tiden att det blev bra?']],
    ['Vad vet vi om boendet efter september?','Leta efter något som visar vad de äldre själva väljer.'],
    'Kön är lång, så boendet passar det många vill ha. Fyra möten kostade tid men gjorde beslutet bättre.', SAMRAD),
  V('Jämför raderna i tabellen. Vilken är den största förändringen?', 'Staten ska skydda det som den förr motarbetade.',
    [['Staten har slutat bry sig om vilka språk som talas.','Vad säger lagen att staten ska göra i dag?'],['Staten bestämmer numera vem som hör till en grupp.','Säger tabellen något om vem som avgör det?']],
    ['Vad gjorde staten förr, och vad ska staten göra nu?','Läs varje rad från vänster till höger. Vad händer med statens roll?'],
    'Förr hindrade staten språk och rättigheter. I dag säger lagen att språk och kultur ska skyddas. Men skador från förr försvinner inte bara för att lagen ändras.',
    TABELL('Förr och nu', ['Fråga','Förr','I dag'], [['Språk i skolan','meänkieli stoppades','rätt till undervisning'],['Bostad','judar fick bo i få städer','alla får bo var de vill'],['Inflytande','andra bestämde','ska få påverka']])),
  V('En grupp vill att deras språk ska bli ett nationellt minoritetsspråk. Tabellen visar tre krav och hur det är för gruppen. Vad saknas?', 'Språket har inte talats här tillräckligt länge.',
    [['Gruppen har inte ett eget språk.','Vad står på raden om språket?'],['Gruppen vill inte ha skyddet själv.','Vad står på raden om viljan?']],
    ['Hur många krav är uppfyllda?','Jämför kolumnerna på varje rad. Var stämmer de inte överens?'],
    'Kravet är ungefär hundra år, och språket har talats här i 45 år. Hur många som talar språket är inget krav. Gruppen har förstås samma rättigheter som andra i Sverige.',
    TABELL('Tre krav (gruppen är skriven för övningen)', ['Krav','Gruppen'], [['ett eget språk','ja'],['talat här i cirka 100 år','i 45 år'],['de som talar det vill själva','ja']])),
  V('En film från 1960 heter ”Hela Sveriges historia”. De nationella minoriteterna nämns inte alls. Vad kan man säkert lära sig av det?', 'Vad de som gjorde filmen valde att ta med',
    [['Att minoriteterna inte fanns i Sverige då','Hur länge har minoriteterna funnits här?'],['Att minoriteterna inte ville vara med i filmen','Vet vi om någon frågade dem?']],
    ['Vem bestämmer vad som får plats i en film?','Skilj på det som har hänt och det som någon har valt att berätta.'],
    'Filmen är en källa till hur man tänkte 1960. Att någon saknas i en berättelse betyder inte att de saknades i verkligheten.'),
  V('En elev har rätt till undervisning i jiddisch. Rektorn letar men hittar ingen lärare i närheten. Vad visar det om rättigheter?', 'De behöver också resurser för att fungera.',
    [['De gäller bara den som bor i en stor stad.','Säger frågan att rätten är borta, eller att något fattas?'],['De är inte värda något om de står i en lag.','Hade rektorn behövt leta om det inte fanns någon lag?']],
    ['Vad finns redan, och vad fattas?','Jämför med rätten att låna böcker. Vad mer än en regel behövs?'],
    'Lagen gör att skolan måste försöka. Men det behövs också lärare, böcker och pengar. En möjlighet är undervisning på distans, alltså via skärm.'),
  N('Kommunens äldreomsorg har 300 anställda. 10 procent av dem talar finska. De ska delas lika mellan fem boenden. Hur många anställda som talar finska får varje boende?', 6,
    [[30,'Så många talar finska. Hur många boenden ska de delas mellan?'],[60,'Du har delat alla anställda. Hur många av dem talar finska?'],[25,'Du har dragit bort 5. Ska de delas lika eller tas bort?']],
    ['Hur många är 10 procent av 300?','Räkna ut hur många som talar finska. Dela dem sedan på boendena.'],
    '300 / 10 = 30 personer talar finska. 30 / 5 = 6 på varje boende. Då kan det finnas någon som förstår finska både dag och natt.'),
  V('Omkring 700 000 personer i Sverige har finsk bakgrund. Många av dem kan inte finska. Vilken förklaring passar bäst?', 'Språket förs inte alltid vidare till barnen.',
    [['De som har räknat måste ha gjort fel.','Är bakgrund och språk samma sak?'],['Bara vuxna räknas när man mäter språk.','Säger frågan något om ålder?']],
    ['Vad är skillnaden mellan att ha en bakgrund och att kunna ett språk?','Tänk på vad som kan hända på två generationer om man mest talar svenska.'],
    'Att ha finsk bakgrund är inte samma sak som att kunna finska. En del familjer slutade tala finska hemma, ibland för att andra såg ner på språket. Därför är undervisning viktig för många.'),
  V('I texter står det att ”omkring” så många hör till en viss minoritet. Varför finns inga exakta tal?', 'Var och en avgör själv, och staten för ingen lista.',
    [['Grupperna är för små för att gå att räkna.','Går det att räkna en liten grupp om man har en lista?'],['Myndigheterna vet, men får inte berätta det.','Finns det någon lista att berätta ur?']],
    ['Vad skulle behövas för att få ett exakt tal?','Vem avgör om man hör till en grupp? Måste man berätta det för någon?'],
    'Sverige registrerar inte vilken minoritet människor hör till. Sådana listor kan missbrukas. Därför får man nöja sig med ungefärliga tal.')
];

omrade({ arskurs:6, amne:'samhallskunskap', omrade:'individer-och-gemenskaper', namn:'Individer och gemenskaper',
  vadKanDu:[
    { del:'samhallskunskap-ak6-nationella-minoriteter', spar:1, uppgift:K1[1] }, { del:'samhallskunskap-ak6-nationella-minoriteter', spar:1, uppgift:K1[5] },
    { del:'samhallskunskap-ak6-nationella-minoriteter', spar:2, uppgift:K2[2] }, { del:'samhallskunskap-ak6-nationella-minoriteter', spar:2, uppgift:K2[4] },
    { del:'samhallskunskap-ak6-nationella-minoriteter', spar:3, uppgift:K3[2] }, { del:'samhallskunskap-ak6-nationella-minoriteter', spar:3, uppgift:K3[5] }
  ],
  delar:{
    'samhallskunskap-ak6-nationella-minoriteter': {
      titel:'Sveriges nationella minoriteter',
      forklaring:[
        'En [[minoritet]] är en mindre grupp i ett land. Sverige har fem [[nationella minoriteter|nationell minoritet]]: judar, romer, samer, [[sverigefinnar]] och [[tornedalingar]]. Den sista gruppen kallas ofta tornedalingar, kväner och lantalaiset. Alla fem grupperna har funnits här mycket länge.',
        'De har också egna språk: [[jiddisch]], [[romani chib]], samiska, finska och [[meänkieli]]. Samerna är dessutom ett [[urfolk]].',
        'Staten har behandlat grupperna orättvist. Förr fick en del inte bo var de ville. Många barn fick inte tala sitt språk i skolan. År 2000 erkände Sverige de fem grupperna. En lag säger att språk och kultur ska skyddas. Den säger också att grupperna ska få [[inflytande]].',
        'I varje grupp lever människor på olika sätt. De har olika yrken, intressen och åsikter. Var och en avgör själv om man hör till en grupp.'
      ],
      exempel:{ titel:'Exempel: Två frågor om en grupp', steg:[
        'En text handlar om människor som har flyttat till Sverige från Chile.',
        'Fråga först: Är de en minoritet? Ja, de är en mindre grupp i landet.',
        'Fråga sedan: Är de en nationell minoritet? Nej. Det är bara de fem grupper som staten har erkänt.',
        'De har ändå samma värde och samma mänskliga rättigheter som alla andra.'] },
      ord:{ 'minoritet':'En mindre grupp i ett land eller en större grupp.', 'nationell minoritet':'En grupp som har funnits länge i landet och som staten har erkänt.', 'sverigefinnar':'Människor i Sverige med finsk bakgrund som ser sig som sverigefinnar.', 'tornedalingar':'En folkgrupp med rötter i Tornedalen i norr.',
        'jiddisch':'Ett judiskt språk. Det är släkt med tyska och har många ord från hebreiska.', 'romani chib':'Romernas språk. Det har flera olika former.', 'meänkieli':'Tornedalingarnas språk. Det är släkt med finska.', 'urfolk':'Ett folk som levde i ett område långt innan dagens gränser drogs.',
        'inflytande':'Att få vara med och påverka.', 'förvaltningsområde':'Kommuner och regioner med särskilt ansvar för finska, meänkieli eller samiska.', 'erkänna':'Att officiellt säga att något gäller.', 'generation':'Människor som är födda ungefär samtidigt, till exempel föräldrar och barn.',
        'kommission':'En grupp som får i uppdrag att undersöka något.', 'varietet':'En form av ett språk.', 'resurser':'Det som behövs för att göra något, till exempel pengar och personal.', 'broschyr':'Ett litet häfte med information.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Varför har Sverige en lag som skyddar de nationella minoriteternas språk? Förklara med hjälp av det som hände förr och vad lagen kan betyda i dag. Skriv 6–10 meningar.',
        checklista:['Jag nämner minst en nationell minoritet och ett språk.','Jag skriver något som staten gjorde förr.','Jag ger exempel på vad skyddet kan betyda i dag.','Jag har skrivit 6–10 meningar.'],
        exempel:'Förr bestämde staten att … Därför … I dag kan …',
        modell:{
          1:'Tornedalingar är en nationell minoritet. Ett av språken i Sverige är meänkieli. Förr fick många barn inte tala meänkieli i skolan. Staten hade bestämt det. I dag kan barn få undervisning i språket. Då kan språket leva vidare.',
          2:'Sverige har fem nationella minoriteter. En av dem är tornedalingar, och deras språk är meänkieli. Förr bestämde staten att barnen bara skulle tala svenska i skolan. Därför slutade många att använda språket hemma. I dag skyddar en lag språken. Barn kan få undervisning, och äldre kan få hjälp på sitt språk i en del kommuner. Då kan språket leva vidare.',
          3:'Sverige har en lag som skyddar bland annat finska, samiska och meänkieli. Ett skäl är att staten förr motarbetade språken. I Tornedalen fick många barn inte tala meänkieli i skolan. Följden blev att en del föräldrar slutade föra språket vidare. Staten har alltså ett ansvar för att språken har blivit svagare. I dag kan elever få undervisning, och i en del kommuner finns äldreomsorg på språket. Men en lag räcker inte om det saknas lärare. Därför behövs också pengar och vilja.'
        }
      }
    }
  }
});

})();
/* === SLUT: individer-och-gemenskaper === */
