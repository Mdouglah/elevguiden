/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 6: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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

const DAG = TEXT('Dörren står öppen (skriven för övningen)', 'Det är ramadan. Trapphuset luktar av kanel och stekt lök. Familjen Haddad har ställt dörren på glänt.',
  'Grannen Rune knackar på med en skål körsbär. Solen har just gått ner. Mamma Dalia räcker fram dadlar och vatten.', '– Hela dagen har jag tänkt på mat, säger Dalia. Då tänker jag också på dem som är hungriga varje dag.',
  'Farfar Yusuf har redan ätit lunch. Yusuf tar medicin och ska inte fasta.', '– Så du är inte med i år? frågar Rune.', '– Jo då, säger Yusuf. För varje dag betalar jag en måltid åt någon som behöver den. Det är mitt sätt.',
  'Lillasyster Amal är sju år och behöver inte fasta. Ändå ville Amal prova att vänta med godiset till kvällen. Nu ligger påsen tom på bordet.', 'Rune skrattar. I tre timmar sitter de och pratar. När Rune går hem är körsbären slut.');
const ID = TEXT('Samma högtid på tre platser (skriven för övningen)', 'Fastemånaden är slut. På många platser i världen firar muslimer id al-fitr.',
  'I Turkiet kallas högtiden ibland för sockerfesten. Barn går runt bland grannar och släktingar, hälsar och får godis. Dagen börjar med att många ber tillsammans.', 'I Indonesien fylls bussar, tåg och färjor före högtiden. Miljoner människor reser hem till sina föräldrar. På bordet står ris som har kokats i flätade blad. Många ber varandra om förlåtelse. Också här samlas man till bön.',
  'I en svensk stad hyr en förening en sporthall. Bönen hålls på morgonen, för moskén är för liten den dagen. Efteråt dricker alla te på läktaren. Någon har bakat kanelbullar. Några måste gå till arbetet, för dagen är inte röd i almanackan.',
  'Alla tre dagarna har samma hälsning: Id mubarak. Det betyder ungefär glad id.');

const K1 = [
  V('Varje år räknar Malik ut vad en bestämd del av sparpengarna blir. Den summan ger Malik till människor som behöver den. Vilken av islams fem pelare är det?', 'Allmosan',
    [['Bönen','Bönen är att vända sig till Gud. Vad är det Malik ger bort?'],['Vallfärden','Vallfärden är en resa till Mecka. Reser Malik någonstans?']],
    ['Vad gör Malik för andra människor?','Tänk på vad varje pelare betyder. En är en resa, en är att tala till Gud och en är att dela med sig.'],
    'Allmosan kallas zakat på arabiska. Då ger man en del av det man äger till dem som behöver. Många muslimer räknar ut den en gång om året.'),
  O('Rania fastar under ramadan. Ordna det som händer under ett dygn. Börja före gryningen.', ['Solen går ner. Rania dricker vatten och äter dadlar.','Rania äter frukost medan det fortfarande är mörkt.','Det börjar ljusna. Nu äter och dricker Rania inget mer.'], 'BCA',
    ['När på dygnet får Rania äta?','Fastan pågår när det är ljust. Vad behöver Rania göra innan den börjar?'],
    'Rania äter i mörkret (B). Fastan börjar i gryningen (C) och slutar när solen går ner (A). Så gör många muslimer under ramadan.', 'Vad gör Rania innan det blir ljust, och vad gör Rania när det blir mörkt igen?'),
  V('I moskén finns en liten nisch, alltså en böj inåt, i en av väggarna. När alla ber vänder de sig åt det hållet, både på dagen och på natten. Vad visar nischen?', 'Var Mecka ligger',
    [['Var solen går upp','På natten finns ingen sol. Vilken stad är viktig när man ber?'],['Var utgången är','Varför skulle alla vända sig mot en dörr? Vilken plats är viktig i islam?']],
    ['Vad är det som är lika varje gång de ber?','Tänk på en stad som är helig i islam.'],
    'Nischen visar riktningen mot Mecka. Dit vänder sig många muslimer när de ber, var i världen de än är.'),
  V('Tabellen visar fyra muslimer under ramadan. Barn, sjuka och resande behöver inte fasta. En av de fyra hör inte till någon av grupperna. Vem?', 'Nadja',
    [['Ilyas','Titta på åldern. Räknas Ilyas som vuxen?'],['Bashir','Hur mår Bashir just nu, enligt tabellen?'],['Samira','Var är Samira den här veckan?']],
    ['Vilka tre grupper nämns i frågan?','Gå igenom en rad i taget. Stryk den som är barn, sjuk eller på resa.'],
    'Ilyas är barn, Bashir är sjuk och Samira är på resa. Nadja är vuxen, frisk och hemma. Gravida behöver inte heller fasta. Den som inte fastar nu kan ofta göra det senare.',
    TABELL('Fyra personer (skrivet för övningen)', ['Namn','Ålder','Just nu'], [['Nadja','34 år','frisk, hemma'],['Ilyas','8 år','frisk, hemma'],['Bashir','51 år','har feber'],['Samira','29 år','på lång resa']])),
  T('Ett ord på arabiska betyder Gud. Muslimer använder det i hela världen. Också kristna som talar arabiska säger så. Vilket ord är det?', 'Allah', ['allah','al-lah'],
    [['Koranen','Koranen är namnet på en bok. Vad heter Gud på arabiska?'],['Muhammed','Muhammed är profetens namn. Vad heter Gud på arabiska?'],['islam','Islam är namnet på religionen. Vad heter Gud på arabiska?']],
    ['Vilket ord brukar man höra när någon ber på arabiska?','Ordet börjar på bokstaven A.'],
    'Ordet är Allah. Det är alltså inte ett namn på en annan gud, utan det arabiska ordet för Gud.', 'Tänk på hur man säger Gud på arabiska. Vilket ord på A passar?'),
  V('Hemma hos Jamila ligger Koranen högst upp i hyllan, i ett vackert tyg. Jamila tvättar händerna innan boken öppnas. Vad visar det?', 'Att boken är helig för Jamila',
    [['Att boken är en present till någon','Boken används hemma hos Jamila. Varför tvättar Jamila händerna?'],['Att boken är för gammal att läsa','Jamila öppnar ju boken. Varför tvättar Jamila händerna först?']],
    ['Hur behandlar man något som är mycket viktigt för en?','Titta på platsen, tyget och händerna. Vad har de gemensamt?'],
    'Koranen är islams heliga bok. Många muslimer visar respekt för den genom hur de tar i den och var de lägger den. Andra har andra vanor.'),
  N('Många muslimer ber fem gånger om dagen. Karim gör det varje dag. Hur många gånger ber Karim på en vecka?', 35,
    [[12,'Du har lagt ihop talen. Hur många gånger blir det om Karim ber fem gånger varje dag?'],[25,'Du har räknat med fem dagar. Hur många dagar har en hel vecka?'],[5,'Det är för en dag. Hur många dagar är det i en vecka?']],
    ['Hur många dagar har en vecka?','Räkna fem böner för varje dag.'],
    '5 · 7 = 35. Bönen är en av de fem pelarna. En del ber alla fem bönerna, andra ber mer sällan.'),
  V('Hamzas moster är på vallfärd i Mecka. Samma vecka firar Hamzas familj en högtid hemma i Sverige. Vilken högtid är det, enligt tabellen?', 'Id al-adha',
    [['Id al-fitr','När firas den, enligt tabellen? Handlar raden om en resa?'],['Ramadan','Ramadan är en månad, och den står inte som högtid i tabellen. Vilken rad nämner Mecka?']],
    ['Vad gör mostern just nu?','Leta i kolumnen ”När?” efter det som mostern gör.'],
    'Id al-adha firas under tiden för vallfärden. Då firar både de som är i Mecka och många muslimer hemma.',
    TABELL('Två högtider i islam', ['Högtid','När?'], [['Id al-fitr','när fastan är slut'],['Id al-adha','under vallfärden till Mecka']])),
  V('Vera tror att de flesta muslimer talar arabiska hemma. Sedan läser Vera att många muslimer bor i Indonesien, Pakistan och Turkiet. Där är andra språk vanligast. Vad kan Vera lära sig av det?', 'Muslimer har många olika modersmål.',
    [['Arabiska används inte alls i islam.','Koranen är skriven på arabiska. Men vilket språk talar människor hemma?'],['Alla muslimer talar minst två språk.','Säger texten hur många språk var och en kan?']],
    ['Hur många länder läser Vera om?','Skilj på språket i Koranen och språket hemma i köket.'],
    'Muslimer bor över hela världen och talar många språk. Arabiska är viktigt i religionen, eftersom Koranen är skriven på arabiska.')
];
const K2 = [
  V('Vad får fastan Dalia att tänka på?', 'Hur det är för människor som saknar mat',
    [['Hur mycket maten kostar i affären','Säger Dalia något om priser? Läs det Dalia säger en gång till.'],['Hur gott det blir med körsbär till kvällen','Rune har med sig körsbär. Men vilka människor talar Dalia om?']],
    ['Vad säger Dalia om sin dag?','Dalia går från sin egen hunger till någon annans. Vems?'],
    'Dalia är hungrig en dag och tänker på dem som är det varje dag. Många muslimer säger att fastan gör dem mer uppmärksamma på andra.', DAG),
  V('Farfar Yusuf fastar inte. Hur är Yusuf ändå med i ramadan?', 'Genom att betala mat åt någon annan',
    [['Genom att vänta med sin lunch','När har Yusuf ätit, enligt texten?'],['Genom att bjuda Rune på dadlar','Vem räcker fram dadlarna?']],
    ['Vad svarar Yusuf när Rune frågar?','Leta efter det Yusuf gör i stället för att fasta.'],
    'Yusuf betalar en måltid åt någon annan för varje dag. Den som inte kan fasta kan alltså ändå delta i fastemånaden.', DAG),
  V('På vallfärden till Mecka bär många män två enkla vita tyg. En chef och en busschaufför ser då likadana ut. Vilken tanke passar det med?', 'Inför Gud är alla lika mycket värda.',
    [['Alla på resan har samma yrke.','Vad arbetar de två personerna med hemma?'],['Vita kläder är finare än andra.','Är det dyra eller enkla tyg? Vad händer med skillnaden mellan chefen och chauffören?']],
    ['Vad kan man se på kläder i vardagen?','Fundera på vad som försvinner när alla har samma enkla tyg.'],
    'Kläderna döljer vem som är rik eller viktig hemma. Många pilgrimer berättar att de känner sig jämlika. En pilgrim är en person på vallfärd.'),
  V('Vallfärden ska göras en gång i livet av den som har möjlighet. Zahra är 80 år och orkar inte resa så långt. Hur kan man tolka regeln för Zahra?', 'Zahra gör inget fel om resan inte blir av.',
    [['Zahra måste resa så fort som möjligt.','Läs slutet av regeln. Vem gäller den?'],['Zahra kan inte vara muslim utan resan.','Vad gäller för den som inte har möjlighet?']],
    ['Vilka ord i regeln handlar om vad man klarar?','Läs den första meningen till slut. Passar slutet på Zahra?'],
    'Regeln gäller den som har möjlighet, till exempel hälsa och pengar till resan. En del ber någon annan att resa i deras ställe.'),
  V('Tabellen visar islams två stora riktningar. Vad blev grupperna oense om från början?', 'Vem som skulle leda efter Muhammed',
    [['Vilken bok som skulle vara helig','Jämför raden om boken. Är den olika i kolumnerna?'],['Vilken stad som skulle vara viktigast','Jämför raden om vallfärden. Är den olika i kolumnerna?']],
    ['På vilken rad är kolumnerna olika?','Gå rad för rad. Stryk det som är lika hos båda.'],
    'När Muhammed hade dött fanns olika tankar om vem som skulle leda. De flesta muslimer är i dag sunni. Mycket är gemensamt för båda grupperna.',
    TABELL('Två riktningar', ['','Sunni','Shia'], [['Bok','Koranen','Koranen'],['Vallfärd','Mecka','Mecka'],['Ledare','valdes i gruppen','ur Muhammeds familj']])),
  O('Tarik går till fredagsbönen. Man ska vara ren när man ber. Talet kommer före den gemensamma bönen. Ordna det som händer.', ['Alla ber tillsammans, sida vid sida.','Tarik tvättar händer, ansikte och fötter.','Tarik går ut och pratar med sina vänner på gården.','Tarik sätter sig, och imamen håller ett tal.'], 'BDAC',
    ['Vad behöver Tarik göra innan bönen kan börja?','Leta efter orden ”före” och ”ren” i frågan. Vad säger de om ordningen?'],
    'Tarik tvättar sig (B) och lyssnar på imamen (D). Sedan ber alla (A). Till sist går Tarik ut (C). En imam är en ledare som ofta leder bönen.', 'Vad säger frågan om tvätten och om talet? Vilket kommer först?'),
  V('En förening hyr en gammal möbelaffär. Den saknar kupol och torn. På golvet ligger mattor, och varje dag kommer muslimer för att be. Kan lokalen vara en moské?', 'Ja, för det är vad man gör där som räknas.',
    [['Nej, för en moské måste ha en kupol och ett torn.','Vad är viktigast, hur huset ser ut eller vad människor gör där?'],['Ja, men bara om någon bygger ett torn på taket.','Behövs tornet för att kunna be tillsammans?']],
    ['Vad använder man en moské till?','Jämför med en skola. Är det huset eller det som händer där som gör det till en skola?'],
    'En moské är en plats där muslimer möts och ber. En del har kupol och torn. Andra ligger i en källare eller ett vanligt hus.'),
  N('En familj fastade från och med den 19 februari till och med den 19 mars 2026. Februari hade 28 dagar det året. Hur många dagar fastade familjen?', 29,
    [[28,'Du har nog glömt att räkna med den första dagen. Hur många dagar är det från 19 till och med 28 februari?'],[30,'Räkna en månad i taget. Hur många dagar i februari och hur många i mars?'],[19,'Det är bara dagarna i mars. Hur många dagar i februari fastade de?'],[38,'Februari börjar inte den 1 här. Från vilken dag ska du räkna?']],
    ['Hur många dagar i februari är det, om både den 19 och den 28 räknas?','Räkna februari för sig och mars för sig. Lägg sedan ihop.'],
    'I februari är det 10 dagar, från 19 till och med 28. I mars är det 19 dagar. 10 + 19 = 29. Ramadan är 29 eller 30 dagar lång. Dagen efter firade familjen id al-fitr.'),
  V('Tabellen visar personer i Koranen och Bibeln. I islam är Isa, alltså Jesus, en profet. Många kristna tror att Jesus är Guds son. Vad visar det?', 'De delar personer men ser olika på dem.',
    [['De berättar om helt olika personer.','Läs en rad från vänster till höger. Vem handlar den om?'],['De tror precis samma sak om Jesus.','Betyder orden profet och Guds son samma sak?']],
    ['Vad är lika på varje rad?','Vad säger frågan om Jesus i de två religionerna?'],
    'Samma person har ett namn på arabiska och ett på svenska. Men religionerna berättar inte samma sak om alla. Mycket är gemensamt, men inte allt.',
    TABELL('Samma person, två namn', ['I Koranen','I Bibeln'], [['Ibrahim','Abraham'],['Musa','Mose'],['Isa','Jesus'],['Maryam','Maria']]))
];
const K3 = [
  V('Vad är gemensamt för firandet på alla tre platserna?', 'Människor samlas och ber den dagen.',
    [['Barnen går runt och får godis hos grannar.','På vilken plats berättar texten om det? Står det om de andra också?'],['Alla är lediga från arbetet hela dagen.','Läs om den svenska staden igen. Vad måste några göra?']],
    ['Vilken handling finns med i alla tre styckena?','Pröva varje svar mot ett stycke i taget. Det räcker att det saknas på en plats.'],
    'Bönen finns med i Turkiet, i Indonesien och i den svenska staden. Godiset och de lediga dagarna nämns inte överallt.', ID),
  V('Vad i texten kommer troligen mer från landet än från islam?', 'Att någon har bakat kanelbullar',
    [['Att man firar när fastemånaden är slut','Är det lika eller olika på de tre platserna? Vad säger det?'],['Att man hälsar med orden Id mubarak','Var används hälsningen, enligt den sista meningen?']],
    ['Vad är lika överallt, och vad finns bara på en plats?','Det som är lika i alla länder hör nog till religionen. Leta efter det andra.'],
    'Kanelbullar är vanliga i Sverige. I Turkiet och Indonesien äter man annat. Samma högtid får alltså olika smak i olika länder.', ID),
  V('Elton ska skriva om hur muslimer firar id. Elton har intervjuat en enda person, som heter Hiba. Hur bör Elton börja sin text?', '”Hiba berättar att familjen brukar …”',
    [['”Alla muslimer brukar på id …”','Hur många muslimer har Elton frågat?'],['”I Sverige firar man id genom att …”','Vet Elton hur andra i Sverige firar?']],
    ['Vad vet Elton säkert efter en intervju?','Välj början som inte lovar mer än vad Elton har tagit reda på.'],
    'En person kan berätta om sig själv, men inte för alla. Vill Elton skriva om många behöver Elton fler källor.'),
  V('Bilal och Rut äter inget från gryning till solnedgång på samma dag. Bilal gör det för att det är ramadan. Rut ska lämna ett prov hos läkaren. Vad gör Bilals dag till en religiös handling?', 'Tanken bakom det som Bilal gör',
    [['Hur länge Bilal är utan mat','Hur länge är Rut utan mat? Är det någon skillnad?'],['Att Bilal blir hungrig på dagen','Blir Rut också hungrig? Vad är det som skiljer dem åt?']],
    ['Vad är exakt lika för Bilal och Rut?','Stryk det som är lika. Vad är kvar?'],
    'Båda gör samma sak utåt. Men Bilal gör det för Gud, och Rut gör det för provet. I islam talar man ofta om avsikten, alltså varför man gör något.'),
  V('I den islamiska kalendern är året ungefär 11 dagar kortare än i vår almanacka. Därför kommer ramadan tidigare för varje år. Vad betyder det för en person i Sverige under ett långt liv?', 'Fastedagarna är ibland korta och ibland långa.',
    [['Fastan blir några dagar längre för varje år som går.','Vad är det som flyttas, månadens början eller månadens längd?'],['Fastan hamnar alltid på vintern när det är mörkt.','Vad händer med datumet efter fem år? Och efter femton?']],
    ['Vad händer med årstiden om datumet flyttas lite varje år?','Tänk på hur länge det är ljust i december och i juni.'],
    'Efter ungefär 33 år har ramadan gått genom alla årstider. En decemberdag är kort, och en junidag är lång. En del i norra Sverige följer därför tiderna i en annan stad.'),
  V('I en almanacka står det: ”Id al-fitr, omkring 9–10 mars 2027”. Varför är datumet inte helt säkert?', 'Månen avgör när en ny månad börjar.',
    [['Varje familj väljer en dag som passar.','Hur skulle man då kunna be tillsammans? Vad finns på himlen som visar tiden?'],['Regeringen bestämmer dagen varje år.','Id är ingen röd dag i Sverige. Vad följer den islamiska kalendern?']],
    ['Vad följer den islamiska kalendern?','Tänk på något som ändrar form på himlen under en månad.'],
    'Den islamiska månaden börjar när den tunna nymånen syns. Den kan synas en dag tidigare eller senare. Därför skriver man ”omkring”.'),
  V('En tidning gjorde en undersökning. Diagrammet visar vad 100 muslimer i en stad svarade. Vilken rubrik är mest rättvis?', '”Fyra av tio ber varje dag”',
    [['”Muslimer ber varje dag”','Hur många av de 100 svarade så? Är det alla?'],['”Få muslimer ber numera”','Lägg ihop de två längsta staplarna. Är det få?']],
    ['Hur många svarade ”varje dag”?','Jämför varje rubrik med staplarna. Säger rubriken mer än vad siffrorna visar?'],
    '40 av 100 ber varje dag, och det är fyra av tio. Lika många ber ibland. Diagrammet visar att muslimer lever på olika sätt.',
    STAPLAR('Så ofta ber de (skrivet för övningen)', 'av 100', 40, 10, [['varje dag',40],['ibland',40],['aldrig',20]])),
  N('En moské lagar 40 portioner mat varje kväll under ramadan. Det året är ramadan 30 dagar. En fjärdedel av all mat ges bort till en förening som delar ut den. Hur många portioner ges bort?', 300,
    [[1200,'Det är alla portioner. Hur stor del av dem ges bort?'],[10,'Det är en fjärdedel av en kväll. Hur många kvällar är det?'],[900,'Det är portionerna som inte ges bort. Vad är en fjärdedel?']],
    ['Hur många portioner lagas under hela månaden?','Räkna ut alla portioner först. Dela dem sedan i fyra lika stora delar.'],
    '40 · 30 = 1 200 portioner. En fjärdedel är 1 200 / 4 = 300. Att dela med sig är en viktig del av ramadan för många.'),
  V('Tabellen visar fasta i tre religioner. Vilken slutsats passar bäst?', 'Fastan ser olika ut men hör till en viktig tid.',
    [['Fastan går till på samma sätt i de tre religionerna.','Läs kolumnen ”Hur?”. Står det samma sak på raderna?'],['Fastan är viktig bara för dem som är muslimer.','Hur många religioner finns med i tabellen?']],
    ['Vad är lika och vad är olika på de tre raderna?','Slutsatsen ska stämma på alla raderna, inte bara på en.'],
    'Alla tre religionerna har en särskild tid då en del fastar. Men längden och reglerna är olika. Och i alla tre finns människor som inte fastar.',
    TABELL('Fasta i tre religioner', ['Religion','När?','Hur?'], [['Islam','ramadan','ingen mat när det är ljust'],['Judendom','jom kippur','ingen mat på ett dygn'],['Kristendom','före påsk','en del avstår viss mat']]))
];

/* ---------- Hinduism och buddhism (religion-ak6-hinduism-buddhism) ---------- */
const H1 = [
  V('Rohans mormor lägger en mango på ett litet bord hemma. På bordet står en bild av en gud. Sedan ber mormor en stund. Vad är bordet?', 'Ett husaltare',
    [['Ett matbord','Mangon är en gåva. Vem är den till?'],['Ett bord för läxor och lek','Vad gör mormor vid bordet?']],
    ['Vad gör mormor där varje dag?','Titta i ordlistan efter en plats hemma där man ber.'],
    'Ett husaltare är en plats hemma där man ber. Många hinduer lägger frukt eller blommor där som en gåva.'),
  V('Vem var Buddha, enligt de flesta buddhister?', 'En lärare som visade en väg',
    [['En gud som har skapat hela världen','Finns det en gud som har skapat världen i buddhismen?'],['En kung i Kina','Var började buddhismen?']],
    ['Vad gjorde Buddha när han hade förstått något viktigt?','Han hade elever. Vad kallas den som har elever?'],
    'Buddha var en människa som undervisade andra. De flesta buddhister ser honom som en lärare.'),
  T('Många hinduer och buddhister tror att den som dör kan födas till ett nytt liv. Vad kallas det?', 'återfödelse', ['återfödelsen','återfödelser','pånyttfödelse','pånyttfödelsen','reinkarnation','aterfodelse'],
    [['födelsedag','Den firar man varje år. Vad kallas det när man föds igen efter döden?'],['uppståndelse','Det ordet används i kristendomen. Vilket ord betyder att födas igen?']],
    ['Vilket ord i ordlistan handlar om att födas en gång till?','Ordet börjar på åter, som betyder igen.'],
    'Det kallas återfödelse. Tanken finns i båda religionerna, men den förklaras på olika sätt.', 'Åter betyder igen. Vad är det som händer igen?'),
  V('En buddhist säger: ”Den som sår ett solrosfrö får en solros.” Bilden handlar egentligen om hur man lever. Vad betyder den?', 'Att det man gör får följder',
    [['Att alla ska odla','Handlar bilden om trädgårdar eller om hur man lever?'],['Att blommor är viktigare än människor','Vad är fröet en bild av?']],
    ['Vad händer om man sår ett tistelfrö i stället?','Fröet är en handling. Vad är då blomman?'],
    'Fröet är det man gör, och blomman är det som händer sedan. Goda handlingar leder till något gott. Det finns ett ord för tanken i ordlistan.'),
  O('Priyas familj firar diwali. Ordna det som händer under dagen.', ['Priya tänder lampor vid dörren.','Familjen städar huset på förmiddagen.','Grannarna kommer och ser alla ljus.','Solen går ner.'], 'BDAC',
    ['Vad gör man medan det är ljust ute?','När passar det att tända lampor? Vad måste ha hänt på himlen då?'],
    'Först städar familjen (B). Sedan går solen ner (D). Då tänder Priya lamporna (A), och grannarna kommer (C).', 'Vad görs på förmiddagen? Tänder man lamporna före eller efter solnedgången?'),
  V('I vilket land bor de flesta hinduer?', 'Indien',
    [['Kina','I Kina finns många buddhister. Var började hinduismen?'],['Brasilien','Ligger Brasilien i Asien, där hinduismen började?']],
    ['I vilken världsdel började hinduismen?','Landet ligger bredvid Nepal och har mer än en miljard invånare.'],
    'De flesta hinduer bor i Indien. I Nepal är också de flesta hinduer. I Sverige finns ungefär 60 000 hinduer.'),
  N('Diwali firas i fem dagar. Ett år är den första dagen den 29 oktober. Oktober har 31 dagar. Vilket datum i november är den sista dagen?', 2, [[3,'Räkna den 29 oktober som dag ett. Vilken är då dag två?'],[34,'Finns det 34 dagar i oktober? Vad händer efter den 31?']],
    ['Vilka datum är dag ett, dag två och dag tre?','Skriv upp fem datum i rad. Efter den 31 oktober börjar november.'],
    '29, 30 och 31 oktober är tre dagar. Sedan kommer 1 och 2 november. Sista dagen är den 2 november.'),
  V('Läs tabellen. Vad stämmer för båda religionerna?', 'Båda har tempel',
    [['Båda har vesak','Läs raden om högtid. Står det samma sak i båda rutorna?'],['Båda började med en lärare','Läs den första raden en gång till.']],
    ['På vilken rad står det samma sak i båda rutorna?','Lägg fingret på en rad i taget och jämför.'],
    'På raden om tempel står det ja i båda rutorna. De andra raderna skiljer sig.', TABELL('Två religioner', ['','Hinduism','Buddhism'], [['En lärare började','nej','ja'],['En ljusfest eller högtid','diwali','vesak'],['Tempel','ja','ja']])),
  V('I ett tempel sitter några människor stilla. De blundar och följer sin andning för att bli lugna och uppmärksamma. Vad gör de?', 'De mediterar',
    [['De sover','Kan man vara uppmärksam när man sover?'],['De väntar på mat','Varför följer de sin andning?']],
    ['Varför sitter de stilla och blundar?','Leta i ordlistan efter ett ord för att träna lugn.'],
    'De mediterar, alltså tränar lugn och uppmärksamhet. Det är vanligt bland buddhister, men också en del hinduer gör det.')
];

const H2 = [
  V('Elliot ser en staty av Buddha och säger: ”Det är buddhisternas skapare av världen.” Vad har Elliot missat?', 'Buddha var en människa',
    [['Buddha är ett land','Vad berättade Buddha för sina elever? Kan ett land göra det?'],['Buddha har skapat bara en del av världen','Finns det någon som har skapat världen i buddhismen?']],
    ['Vad gjorde Buddha innan han blev lärare?','Tänk på hur buddhismen började. Vem var det som hade elever?'],
    'Buddha var en människa som blev lärare. I buddhismen finns ingen gud som har skapat världen.'),
  V('Meera har en bild av guden Krishna hemma. Sanjay har en bild av gudinnan Lakshmi. Båda är hinduer. Vad visar det?', 'Man kan be till olika gudar',
    [['En av dem har fel','Finns det en enda gud som alla hinduer måste välja?'],['De hör till två helt olika religioner','Vad står det i frågan att båda är?']],
    ['Hur många gudar finns det i hinduismen?','Tänk på att hinduismen växte fram ur många traditioner.'],
    'Hinduismen har många gudar. En familj kan ha en gud som är viktigast för dem, och en annan familj kan ha en annan.'),
  V('Tara är buddhist. En geting surrar i köket. Tara fångar den i ett glas och släpper ut den. Vilken tanke passar det med?', 'Att inte skada det som lever',
    [['Att vara rädd','Skulle Tara fånga getingen så lugnt om det handlade om rädsla?'],['Att getingar är heligare än alla andra djur','Skulle Tara göra samma sak med en fluga?']],
    ['Vad hade kunnat hända med getingen i stället?','Tanken gäller alla djur och människor. Vad vill Tara undvika?'],
    'Många buddhister försöker att inte skada något levande. Samma tanke finns hos många hinduer.'),
  V('I Indien ställer Devs kusiner ut lampor på gatan under diwali. I Sverige regnar det, så Dev tänder lamporna i fönstret. Vad visar det?', 'Samma högtid kan firas olika',
    [['Dev firar fel dag','Är det dagen eller platsen som skiljer?'],['Diwali får bara firas av dem som bor i Indien','Firar Dev diwali, fast familjen bor i Sverige?']],
    ['Vad är lika i Indien och i Sverige?','Lampor finns på båda ställena. Vad är det som ändras?'],
    'Det viktiga är ljuset. Hur man gör beror också på platsen, vädret och familjen.'),
  T('Siddhartha Gautama fick en titel som betyder ”den uppvaknade”. Vilken titel?', 'Buddha', ['buddha','buddah','budda','budha'],
    [['Buddhist','Det är en person som följer läran. Vad kallas läraren?'],['Buddhismen','Det är religionen. Vad kallas läraren?']],
    ['Vad kallas läraren som religionen har fått sitt namn efter?','Ta bort slutet -ism från religionens namn.'],
    'Titeln är Buddha. Religionen har fått sitt namn efter den.', 'Religionen heter buddhism. Vad heter läraren?'),
  N('Det finns ungefär 1 200 miljoner hinduer och 300 miljoner buddhister i världen. Hur många gånger så många är hinduerna?', 4, [[900,'Det är skillnaden i miljoner. Hur många gånger ryms 300 i 1 200?'],[3,'Prova: tre gånger 300 är 900. Räcker det till 1 200?']],
    ['Hur många gånger ryms 300 i 1 200?','Räkna 300, 600, 900 och fortsätt.'],
    '1 200 / 300 = 4. Hinduerna är ungefär fyra gånger så många.'),
  V('Linh är buddhist och går nästan aldrig till templet. Hemma mediterar Linh varje kväll. Ett barn frågar om Linh är buddhist på riktigt. Vad är ett bra svar?', 'Ja, man kan öva hemma också',
    [['Nej, aldrig','Vad gör Linh varje kväll?'],['Nej, alla buddhister måste bo i ett tempel','Var bor de flesta människor som är buddhister?']],
    ['Finns det bara ett sätt att vara buddhist?','Jämför det Linh inte gör med det Linh gör varje kväll.'],
    'Människor visar sin religion på olika sätt. En del går ofta till templet, andra övar mest hemma.'),
  O('Din klass ska besöka ett hinduiskt tempel. Där går man utan skor. Ordna det ni gör.', ['Ni går in i templet i strumpor.','Ni ringer och frågar om ni får komma.','Ni ställer skorna vid dörren.','Ni tackar och tar på er skorna.'], 'BCAD',
    ['Vad behöver ni göra innan ni åker dit?','Var ska skorna vara när ni går in?'],
    'Först frågar ni om ni får komma (B). Vid dörren tar ni av skorna (C) och går in (A). Till sist tackar ni och tar på er skorna (D).', 'Vad sker före besöket? Går man in före eller efter att man har tagit av skorna?'),
  V('Hinduismen växte fram under tusentals år ur många traditioner. Vilken bild passar bäst?', 'Ett lapptäcke av många tyger',
    [['En vit duk','Var kommer alla de olika traditionerna in i den bilden?'],['Ett hus som en enda person har byggt själv','Startade en enda person hinduismen?']],
    ['Kom allt från ett ställe eller från många?','Leta efter en bild där många delar har blivit till en helhet.'],
    'Ett lapptäcke är sytt av många tyger. Så har hinduismen fått delar från många traditioner under lång tid.')
];

const H3 = [
  V('Nora skriver: ”Hinduism och buddhism är samma sak, för båda började i Indien och Nepal.” Vilken skillnad borde Nora ta med?', 'Bara den ena har en lärare i mitten',
    [['Bara den ena finns i Asien','Var började båda religionerna?'],['Bara den ena har människor som tror på återfödelse','Finns den tanken i en av religionerna eller i båda?']],
    ['Hur började de två religionerna?','En av dem bygger på vad en bestämd person berättade. Vilken?'],
    'Buddhismen bygger på Buddhas lära. Hinduismen har ingen sådan person. Att två religioner börjar på samma plats gör dem inte till samma religion.'),
  V('I en stor undersökning i Indien sade ungefär 44 av 100 hinduer att de är vegetarianer. En bok skriver: ”Hinduer äter inte kött.” Hur blir meningen bättre?', '”Många hinduer äter inte kött.”',
    [['”Alla hinduer äter kött.”','Hur många av 100 sade att de är vegetarianer?'],['”Inga hinduer i hela världen äter kött.”','Vad gör de andra 56 av 100?']],
    ['Gäller det alla, ingen eller en del?','44 av 100 är nästan hälften. Vilket ord passar till det?'],
    'Nästan hälften är många, men inte alla. Därför passar ordet ”många”.'),
  V('På ett gym i Sverige finns yoga som träning. För många hinduer är yoga också ett sätt att komma närmare det gudomliga. Vilken slutsats är bäst?', 'Samma sak kan ha olika mening',
    [['Yoga är alltid bön','Vad är yoga för den som bara vill bli vigare?'],['Alla som tränar på gymmet har blivit hinduer','Räcker det att göra en rörelse för att byta religion?']],
    ['Varför gör människor yoga på de två platserna?','Rörelserna kan vara lika. Vad är det som skiljer?'],
    'Det som avgör är varför man gör något. På gymmet är det träning, men för andra är det en del av religionen.'),
  N('Buddha levde för ungefär 2 500 år sedan och Jesus för ungefär 2 000 år sedan. Räkna med att det går 25 år mellan varje generation. Hur många generationer ligger mellan dem?', 20, [[500,'Det är antalet år. Hur många gånger ryms 25 år i 500 år?'],[180,'Du har lagt ihop åren. Hur lång tid är det mellan dem?']],
    ['Hur många år är det mellan Buddha och Jesus?','Räkna först ut skillnaden i år. Dela den sedan med 25.'],
    '2 500 − 2 000 = 500 år. 500 / 25 = 20 generationer.'),
  V('Du ska skriva om hur en buddhistisk familj i Sverige firar en högtid. Vilken källa hjälper dig mest?', 'En intervju med en familj',
    [['En resereklam','Vad vill den som gör reklam att du ska göra?'],['En sagobok om drakar i Kina för länge sedan','Handlar boken om verkliga familjer i Sverige i dag?']],
    ['Vem vet mest om hur det går till hemma?','Källan ska handla om rätt plats, rätt tid och rätt sak.'],
    'Familjen kan berätta hur de själva gör. Men du får veta hur en familj gör, inte hur alla gör.'),
  V('I Thailand är de flesta buddhister. Alva träffar en person från Thailand och säger: ”Då är du buddhist!” Vad är fel i tanken?', 'De flesta är inte alla',
    [['Thailand har inga tempel','Vad står det i frågan om människorna i Thailand?'],['Man slutar vara buddhist när man lämnar Thailand','Försvinner en tro när man reser?']],
    ['Vad betyder ”de flesta”?','I Thailand finns också muslimer, kristna och människor utan religion.'],
    'Att något gäller de flesta säger inte vad som gäller just den här personen. Landet avgör inte vad en människa tror.'),
  T('Ordet betyder att det man gör får följder. Det finns i både hinduismen och buddhismen. Vilket ord är det?', 'karma', ['karman'],
    [['orsak','Orsak är det som kommer före. Vilket ord från religionerna handlar om handlingar och följder?'],['straff','Det handlar inte om att bli straffad av någon. Vilket ord i ordlistan passar?']],
    ['Vilket ord i ordlistan handlar om handlingar?','Ordet har fem bokstäver och börjar på k.'],
    'Ordet är karma. Tanken handlar om de egna handlingarna. Den ska inte användas för att skylla på någon som har det tungt.', 'Titta i ordlistan. Vilket ord handlar om att handlingar får följder?'),
  O('Du ska göra en rättvis jämförelse av högtider i två religioner. Ordna stegen.', ['Skriva vad som är lika och vad som är olika.','Välja en högtid från varje religion.','Läsa om båda högtiderna i en bra källa.','Kontrollera att det inte står ”alla” där det ska stå ”många”.'], 'BCAD',
    ['Vad måste du bestämma innan du kan läsa?','Kan du kontrollera texten innan du har skrivit den?'],
    'Först väljer du högtider (B). Sedan läser du (C), skriver jämförelsen (A) och kontrollerar orden till sist (D).', 'Vad är det allra första steget? Vad kan du göra först när texten är skriven?'),
  V('En film om buddhister visar bara munkar i orange kläder. Vad är problemet?', 'De flesta är inte munkar',
    [['Munkar finns inte','Vilka är det man ser i filmen?'],['Orange är en färg som inte passar på film','Är det färgen eller urvalet av människor som är problemet?']],
    ['Hur lever de flesta buddhister?','Tänk på vilka som inte syns: barn, busschaufförer, läkare.'],
    'De flesta buddhister har arbete, familj och vanliga kläder. Filmen visar bara en liten del, och då blir bilden skev.')
];

omrade({ arskurs:6, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak6-islam', spar:1, uppgift:K1[0] },
    { del:'religion-ak6-islam', spar:1, uppgift:K1[7] },
    { del:'religion-ak6-hinduism-buddhism', spar:1, uppgift:H1[7] },
    { del:'religion-ak6-islam', spar:2, uppgift:K2[4] },
    { del:'religion-ak6-hinduism-buddhism', spar:2, uppgift:H2[1] },
    { del:'religion-ak6-islam', spar:2, uppgift:K2[6] },
    { del:'religion-ak6-islam', spar:3, uppgift:K3[2] },
    { del:'religion-ak6-hinduism-buddhism', spar:3, uppgift:H3[5] }
  ],
  delar:{
    'religion-ak6-islam': {
      titel:'Islam',
      forklaring:[
        'Islam är världens näst största religion. Den lär att det finns en enda Gud. På arabiska heter Gud [[Allah]]. Den heliga boken heter [[Koranen]]. Många muslimer tror att Gud gav den till [[profeten|profet]] Muhammed.',
        'Fem viktiga saker kallas [[de fem pelarna|fem pelare]]: [[trosbekännelsen]], [[bönen]], [[allmosan]], [[fastan]] och [[vallfärden]] till Mecka. Man kan be hemma, på arbetet eller i en [[moské]].',
        'Under månaden [[ramadan]] fastar många från gryning till solnedgång. Barn, sjuka, gravida och resande behöver inte fasta. När ramadan är slut firas [[id al-fitr]]. Under tiden för vallfärden firas [[id al-adha]].',
        'De flesta muslimer är [[sunni]], och en mindre del är [[shia]]. Muslimer lever på olika sätt. En del ber varje dag, och andra ber sällan. En del kvinnor bär slöja, andra inte. En del är inte så religiösa men firar ändå id.'
      ],
      exempel:{ titel:'Exempel: Så läser du en mening om en religion', steg:[
        'I en bok står det: ”Muslimer äter dadlar när fastan bryts.”',
        'Fråga först: Vilka gäller det? Det står ”muslimer”, som om det vore alla.',
        'Fråga sedan: Kan det vara olika? Ja. En del börjar med vatten, soppa eller frukt.',
        'Skriv om meningen: ”Många muslimer äter dadlar när fastan bryts.” Nu stämmer den bättre.'] },
      ord:{ 'allah':'Det arabiska ordet för Gud.', 'koranen':'Islams heliga bok. Den är skriven på arabiska.', 'profet':'En person som många troende menar har fått budskap från Gud. I islam är Muhammed den sista profeten.',
        'fem pelare':'Fem viktiga delar i många muslimers religiösa liv.', 'trosbekännelsen':'Att säga att det bara finns en Gud och att Muhammed är Guds profet. Den kallas shahada.', 'bönen':'Att vända sig till Gud. Många ber fem gånger om dagen, vända mot Mecka.',
        'allmosan':'Att ge en del av det man har till dem som behöver. Den kallas zakat.', 'fastan':'Att vara utan mat och dryck en bestämd tid.', 'vallfärden':'Resan till Mecka, för den som har möjlighet. Den kallas hajj.',
        'moské':'En plats där muslimer möts och ber.', 'ramadan':'Fastemånaden i islam. Den följer månens kalender.', 'id al-fitr':'Högtiden när ramadan är slut.', 'id al-adha':'Högtiden under tiden för vallfärden. Den kallas också offerhögtiden.',
        'sunni':'Den största riktningen i islam.', 'shia':'Den näst största riktningen i islam.', 'imam':'En ledare i en moské. Imamen leder ofta bönen.', 'nisch':'En böj inåt i en vägg.', 'pilgrim':'En person som är på vallfärd.', 'riktning':'En grupp inom en religion som tolkar en del saker på sitt sätt.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En skoltidning ska ha en ruta som heter ”Vad är ramadan?”. Skriv texten till rutan. Berätta vad många gör, vilka som inte behöver fasta och varför månaden kan vara viktig. Skriv 6–10 meningar.',
        checklista:['Jag berättar vad många gör under ramadan.','Jag nämner någon som inte behöver fasta.','Jag förklarar varför månaden kan vara viktig.','Jag har skrivit 6–10 meningar.'],
        exempel:'Ramadan är en månad då många muslimer … Men alla …',
        modell:{
          1:'Ramadan är fastemånaden i islam. Många muslimer äter och dricker inget när det är ljust. På kvällen äter de tillsammans. Barn och sjuka behöver inte fasta. Månaden är viktig för att många tänker mer på Gud och på andra. När ramadan är slut firar många högtiden id al-fitr.',
          2:'Ramadan är en månad i den islamiska kalendern. Många muslimer fastar då från gryning till solnedgång. När solen har gått ner äter de, ofta med släkt och vänner. Barn, sjuka, gravida och resande behöver inte fasta. För många är månaden viktig, eftersom de ber mer och hjälper andra. Till sist firas högtiden id al-fitr.',
          3:'Ramadan är fastemånaden i islam, men den handlar om mer än mat. Många muslimer är utan mat och dryck från gryning till solnedgång. Då tänker en del på hur det är att vara hungrig varje dag. Andra tycker att det viktigaste är att be eller att läsa Koranen. Den som är sjuk eller på resa behöver inte fasta. En del ger i stället mat till någon annan. Muslimer firar ramadan på olika sätt, så man bör skriva ”många” och inte ”alla”. När månaden är slut firas id al-fitr.'
        }
      }
    },
    'religion-ak6-hinduism-buddhism': {
      titel:'Hinduism och buddhism, en första bild',
      forklaring:[
        'Hinduismen och buddhismen började i samma del av världen, i Indien och Nepal. Men de är två olika religioner.',
        'Hinduismen växte fram ur många traditioner, och ingen bestämd person startade den. Många hinduer ber till flera gudar, hemma vid ett [[husaltare]] eller i ett tempel. På hösten firar många ljusfesten [[diwali]].',
        'Buddhismen bygger på vad läraren [[Buddha]] berättade för ungefär 2 500 år sedan. I buddhismen finns ingen gud som har skapat världen. Många buddhister [[mediterar|meditera]] och firar högtiden [[vesak]].',
        'Många i båda religionerna tror på [[återfödelse]] och [[karma]]. Många försöker också att inte skada något som lever. Människor lever sin religion på olika sätt, så skriv ”många” och inte ”alla”.'
      ],
      exempel:{ titel:'Exempel: Vilken religion hör det till?', steg:[
        'I en text står det: ”Amma står framför bilden av guden Shiva och ringer i en liten klocka.”',
        'Leta efter ett ord som avslöjar. Här står det ”guden Shiva”.',
        'Jämför med det du vet: många hinduer ber till olika gudar. I buddhismen står läraren Buddha i mitten.',
        'Slutsats: Texten handlar om hinduism. En klocka finns i många religioner, så den räcker inte som ledtråd.'] },
      ord:{ 'husaltare':'En plats hemma där man ber.', 'diwali':'Hinduismens ljusfest på hösten.', 'buddha':'Läraren som buddhismen bygger på. Titeln betyder ”den uppvaknade”.', 'meditera':'Att träna lugn och uppmärksamhet.',
        'vesak':'En högtid till minne av Buddha, ofta vid fullmånen i maj.', 'återfödelse':'Att födas igen till ett nytt liv efter döden.', 'karma':'Tanken att det man gör får följder.', 'tempel':'Ett hus där människor ber eller mediterar.', 'tradition':'Något som människor har gjort länge och lär vidare.', 'generation':'Människor som är ungefär lika gamla, till exempel alla föräldrar.' },
      antal:8, spar:{ 1:H1, 2:H2, 3:H3 },
      skriv:{
        uppgift:'Ett museum ska ha två montrar bredvid varandra: en om hinduismen och en om buddhismen. Skriv skylten som ska hänga mellan dem. Berätta något om varje religion, något som är lika och något som är olika. Skriv 6–10 meningar.',
        checklista:['Jag berättar något om hinduismen.','Jag berättar något om buddhismen.','Jag skriver något som är lika och något som är olika.','Jag skriver ”många” och inte ”alla”.','Jag har skrivit 6–10 meningar.'],
        exempel:'Här möts två religioner. Många hinduer … Buddhismen …',
        modell:{
          1:'Här kan du läsa om två religioner. Många hinduer ber till flera gudar. På hösten firar många diwali med ljus. Buddhismen bygger på en lärare som heter Buddha. Många i båda religionerna tror på återfödelse. En skillnad är att hinduismen inte har någon sådan lärare.',
          2:'Hinduismen och buddhismen började i samma del av världen. Hinduismen växte fram ur många traditioner. Många hinduer har ett husaltare hemma och ber till olika gudar. Buddhismen bygger på vad Buddha lärde ut. Många buddhister mediterar för att träna sitt lugn. En likhet är att många tror på återfödelse. En skillnad är att buddhismen inte har någon gud som har skapat världen.',
          3:'De här två montrarna står bredvid varandra av ett skäl. Hinduismen och buddhismen började båda i Indien och Nepal. Många i båda religionerna tror på återfödelse och på karma, alltså att det man gör får följder. Men de började på olika sätt. Hinduismen är som ett lapptäcke av många traditioner och har många gudar. Buddhismen utgår från en lärare, Buddha. I den finns ingen gud som har skapat världen. Lampan i den ena montern är till för diwali, och lyktan i den andra är till för vesak. Kom ihåg att föremålen visar vad många gör, inte vad alla gör.'
        }
      }
    }
  }
});

})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 6: Religion och samhälle. Fakta kontrollerade 2026-12-25. */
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

const KRAV = TEXT('Långt till kyrkan (skriven för övningen)', 'På 1600-talet bestämde kyrkan och staten att samer skulle bli kristna. Familjerna måste komma till gudstjänsten på bestämda dagar. Den som inte kom kunde få betala böter.',
  'Till kyrkan var det ofta flera dagars resa. Under tiden behövde någon vakta renarna. En del familjer flyttade längre bort från kyrkan. Andra kom till gudstjänsten men höll fast vid sin egen tro hemma.');
const NAMN = TEXT('Två namn (skriven för övningen)', 'En samisk familj reser till kyrkan på 1700-talet. Barnet ska döpas. Prästen säger nej till det samiska namn som familjen har valt. Kyrkan vill ha ett namn ur Bibeln. I kyrkboken skriver prästen därför ”Anna”.',
  'Hemma vid elden får barnet också sitt samiska namn. En släkting från förr har haft det. Det är det namnet som alla i familjen använder. Namnet Anna används mest när prästen eller någon annan utifrån frågar.',
  'Många generationer senare läser Inger i kyrkboken. Inger letar efter sin släkt. Där står bara Anna. Men Ingers äldsta släkting minns ett annat namn, som har gått vidare i släkten.', 'Nu skriver Inger ner båda namnen. I dag får många samiska barn samiska namn. Andra får namn från andra håll, och en del får två.');
const RESA = TEXT('Ur en resebok från 1700-talet (skriven för övningen)', 'Jag har rest i tre veckor för att skriva en bok. Läsarna i Stockholm vill höra om det som är märkligt. Jag ska inte göra dem besvikna.',
  'I dag bodde jag hos två samiska familjer vid en stor sjö. De bjöd mig på fisk och lät mig sova i värmen. De berättade att fjället på andra sidan sjön är viktigt för dem. När vi talade om det sänkte de rösten. Jag frågade om de ber där. Då blev de tysta. En av dem sa bara att prästen kommer på söndag.',
  'De lever som i en saga. Så tror alla samer, från havet till skogarna.', 'Kvinnorna satt längre bort och lagade nät. Jag talade inte med dem. I morgon reser jag vidare. Min bok blir nog tjock.');

const K1 = [
  V('Före kristendomen trodde många samer på en gud för åskan. I en del områden kallades guden Horagalles. I andra områden sa man Dierpmis. Vad visar det?', 'Religionen såg olika ut på olika platser.',
    [['En av grupperna hade glömt gudens namn.','Kan två namn vara riktiga samtidigt? Vad är olika mellan områdena?'],['Alla samer talade samma samiska språk.','Finns det ett eller flera ord för guden? Vad säger det om språken?']],
    ['Vad är lika och vad är olika i de två områdena?','Samernas område är mycket stort. Vad händer med ord och vanor när människor bor långt från varandra?'],
    'Samernas område heter Sápmi. Det är stort, och där finns flera samiska språk. Därför kunde namn och vanor skilja sig åt. Det fanns inte ett enda sätt att tro.'),
  V('Att offra är att ge en gåva till en gud eller en makt. Efter en god fångst gav en familj en del av fisken vid en helig plats. Vad ville familjen troligen visa?', 'Att de var tacksamma för fisken',
    [['Att de hade fångat för lite fisk','Hur gick fisket, enligt frågan?'],['Att de inte tyckte om fisken','Vad brukar man ge i gåva, något man vill bli av med eller något viktigt?']],
    ['Varför ger man någon en gåva?','Fångsten var god. Vad vill man säga då?'],
    'Många samer såg fjäll, sjöar och djur som levande, med en själ. Det kallas att naturen är besjälad. Då var det viktigt att visa tacksamhet. Gåvor till gudar finns i många religioner.'),
  V('En klass vandrar med sin lärare. Läraren berättar att en stor sten är en gammal samisk helig plats. Hur visar klassen bäst respekt?', 'De tittar och låter allt vara som det är.',
    [['De lägger egna småsaker vid stenen.','Vad händer med platsen om många gör så? Vem är platsen viktig för?'],['De tar med en liten bit som ett minne.','Vad händer om alla besökare tar en bit?']],
    ['Vad kan förstöra en gammal plats?','Tänk på hur platsen ser ut när hundra besökare har varit där.'],
    'Heliga platser ska lämnas i fred. Gamla sådana platser är skyddade i lag. Man får inte ändra, skada eller ta något. Många samer bryr sig om platserna också i dag.'),
  T('En samisk sång kan handla om en person, ett djur eller en plats. Kyrkan motarbetade den länge. I dag hörs den på konserter och ibland i kyrkan. Vad kallas den?', 'jojk', ['jojken','en jojk','joik','jojka','jojkar','jojkning','vuolle','luohti','vuelie'],
    [['psalm','En psalm är en sång i kyrkan. Vad heter den samiska sången?'],['kulning','Kulning är ett sätt att ropa på djur. Vad heter den samiska sången?']],
    ['Vad heter samernas egen sång?','Ordet börjar på bokstaven j.'],
    'Den kallas jojk. Många säger att man jojkar någon eller något, inte om någon. Jojken har också burit vidare gamla berättelser.', 'Tänk på samisk musik. Vilket kort ord på j passar?'),
  O('Den samiska religionen skrevs inte ner av samerna själva. Mycket levde vidare i berättelser. Ordna så går en berättelse från förr till nu.', ['En släkting i dag skriver ner berättelsen i en bok.','En mormor berättar för sitt barnbarn vid elden.','Barnbarnet blir vuxet och berättar för sina egna barn.'], 'BCA',
    ['Vem kan berättelsen från början?','Den som skriver boken har hört berättelsen av någon. Av vem?'],
    'Först berättar mormor (B). Barnbarnet minns och berättar vidare (C). Till sist skrivs berättelsen ner (A). Så kan kunskap leva länge utan böcker.', 'Vem måste ha hört berättelsen innan den kan skrivas ner?'),
  V('Vilket problem fick familjerna av kravet på gudstjänst?', 'De måste lämna renarna i flera dagar.',
    [['De fick inte plats i kyrkan med alla barn.','Står det något om hur stor kyrkan var?'],['De visste inte vilken väg de skulle ta.','Vad säger texten om resan? Är det vägen eller tiden som är problemet?']],
    ['Vad behövde någon göra hemma under tiden?','Jämför hur lång resan var med det arbete som väntade.'],
    'Renarna behöver vaktas. En resa på flera dagar gjorde det knepigt att klara arbetet. Kravet tog alltså tid från det familjen levde av.', KRAV),
  V('Vem bestämde att familjerna skulle gå till gudstjänsten?', 'Kyrkan och staten',
    [['Familjerna själva','Vad hände med den som inte kom? Låter det som ett eget val?'],['Samernas egna ledare','Läs den första meningen igen. Vilka nämns där?']],
    ['Vilka nämns i textens första mening?','Den som kan kräva böter är den som har makt. Vem är det i texten?'],
    'Kyrkan och staten bestämde tillsammans. De tvingade samer att följa kristendomen. I dag säger Svenska kyrkan att det var fel.', KRAV),
  V('Tre samer bor i samma stad i dag. Ante går ofta i kyrkan. Risten lever gärna efter äldre samiska traditioner. Jon har ingen religion. Vad säger lagen i Sverige?', 'Alla tre får leva som de själva vill.',
    [['Bara Ante har rätt att visa sin tro.','Kyrkan bestämde förr. Vem får bestämma om sin tro i dag?'],['Jon måste välja en av religionerna.','Betyder frihet att man måste välja något?']],
    ['Vad betyder ordet religionsfrihet?','Friheten gäller både den som tror och den som inte tror.'],
    'I Sverige finns religionsfrihet. Var och en får tro på sitt sätt eller inte alls. Samer tror alltså på olika sätt, precis som andra.'),
  N('Ett samiskt kulturhus har en kväll med samisk musik. Tre artister uppträder i 25 minuter var. Mellan dem är det två pauser på 10 minuter. Hur många minuter är hela kvällen?', 95,
    [[75,'Du har räknat musiken. Vad händer mellan artisterna?'],[85,'Hur många pauser är det?'],[35,'Du har räknat en artist och en paus. Hur många uppträder?'],[105,'Hur många pauser behövs mellan tre artister?']],
    ['Hur många minuter musik är det sammanlagt?','Räkna musiken först. Lägg sedan till pauserna.'],
    '3 · 25 = 75 minuter musik. 2 · 10 = 20 minuter paus. 75 + 20 = 95. Samisk musik är levande i dag.')
];
const K2 = [
  V('Varför hittar Inger inte barnets samiska namn i kyrkboken?', 'Prästen skrev bara namnet som kyrkan godtog.',
    [['Familjen glömde att ge barnet ett samiskt namn.','Vad händer hemma vid elden, enligt texten?'],['Någon har tagit bort sidan ur den gamla boken.','Vad står det på sidan som Inger läser?']],
    ['Vem skrev i kyrkboken?','Jämför det prästen ville med det familjen ville.'],
    'Kyrkan ville ha namn ur Bibeln. Därför finns det samiska namnet inte i källan. Men släkten mindes namnet och förde det vidare.', NAMN),
  V('Vad visar texten om hur familjen levde med religionen på 1700-talet?', 'De hade två traditioner sida vid sida.',
    [['De bytte helt till kyrkans sätt att leva.','Vilket namn används hemma? Varifrån kommer det?'],['De slutade att ha med kyrkan att göra.','Var börjar berättelsen? Varför reser familjen dit?']],
    ['Vad händer i kyrkan, och vad händer hemma?','Skriv en lista för varje plats. Finns bara den ena, eller båda?'],
    'Familjen döpte barnet i kyrkan men gav också ett samiskt namn hemma. Många familjer gjorde så. Ett förbud utifrån betyder inte att allt försvinner.', NAMN),
  V('Du vill veta hur samer själva har berättat om sin religion. Vilken källa kommer närmast?', 'En jojk som har gått från äldre till yngre',
    [['En bok som en missionär skrev på 1600-talet','En missionär ville få människor att byta religion. Vems ord är det i boken?'],['En domares papper från en rättegång på 1680-talet','Kunde människor tala fritt inför en domare?']],
    ['Vem har gjort varje källa?','Leta efter källan där ingen präst eller domare står mellan dig och samerna.'],
    'Jojken har förts vidare av samer. De andra källorna är viktiga, men där valde någon annan orden. Forskare jämför flera sorters källor.'),
  V('Religionen var förbjuden, och staten och kyrkan straffade dem som bröt mot förbudet. Ändå gömde en del familjer sina heliga föremål. Vad visar det?', 'Att ett förbud inte alltid tar bort en tro',
    [['Att familjerna inte kände till förbudet','Varför gömmer man något om man inte vet att det är förbjudet?'],['Att föremålen inte betydde något längre','Gömmer man något som man inte bryr sig om?']],
    ['Varför gömde de föremålen i stället för att slänga dem?','Jämför vad man gör utåt med vad man tänker inom sig.'],
    'Familjerna visste om risken men ville behålla det som var viktigt för dem. Därför levde en del av religionen kvar i hemlighet. En del av kunskapen finns kvar än i dag.'),
  V('Kyrkan sa länge att det var en synd att jojka. En synd är något som kyrkan menar är fel mot Gud. På många platser slutade vuxna att jojka när barnen hörde. Vilken följd fick det troligen?', 'Färre barn lärde sig hur man jojkar.',
    [['Barnen hittade på nya instrument.','Vad behöver ett barn höra för att lära sig en sång?'],['Jojken blev vanligare i kyrkan.','Vad tyckte kyrkan om jojk på den tiden?']],
    ['Hur lär man sig en sång som inte är skriven i noter?','Tänk på vad som händer om de äldre blir tysta.'],
    'Barn lär sig genom att höra andra. När de vuxna tystnade försvann en del jojkar. Men andra fanns kvar, och i dag gör unga samiska artister nya jojkar.'),
  O('En gammal jojk får nytt liv. Ordna det som händer.', ['Risten jojkar den på en konsert.','En forskare spelar in en äldre släkting på 1950-talet.','Risten hittar inspelningen och övar på jojken.','Inspelningen ligger länge i ett arkiv.'], 'BDCA',
    ['Vad måste hända innan det finns något att hitta?','Ett arkiv är en plats där gamla papper och inspelningar sparas. Var fanns jojken innan Risten hittade den?'],
    'Forskaren spelar in (B), och inspelningen sparas i ett arkiv (D). Risten hittar den (C) och jojkar den för andra (A). En jojk som nästan har tystnat kan alltså höras igen.', 'Kan Risten öva på jojken innan inspelningen har hittats? Vad kommer då först?'),
  V('Lars Levi Laestadius var präst i norr på 1800-talet. Han predikade på samiska, finska och svenska. Bilderna i hans tal kom från samernas vardag. Många samer kom för att lyssna. Vad är det troligaste skälet?', 'De förstod orden och kände igen sig.',
    [['De ville lära sig att tala svenska.','Vilka språk predikade han på? Behövde de lära sig svenska först?'],['De var tvungna att komma till kyrkan.','Står det något om tvång? Vad var annorlunda i hans tal?']],
    ['Vad var särskilt med hans sätt att tala?','Tänk på hur det känns när någon talar ditt språk om din vardag.'],
    'Han talade så att många förstod. Rörelsen kallas laestadianismen och finns än i dag. Många samer är kristna, och för en del av dem är den viktig.'),
  V('En gammal bok kallar samernas religion ”vidskepelse”. Ordet betyder ungefär ”dum tro”. Nya böcker skriver ”den samiska religionen”. Varför är det bättre?', 'De nya orden beskriver utan att döma.',
    [['De nya orden är kortare att skriva.','Räkna orden. Är det längden som är viktig?'],['De nya orden säger att alla tror lika.','Säger ”den samiska religionen” något om hur var och en tror?']],
    ['Vad tycker den som använder ordet ”vidskepelse”?','Pröva orden på en annan religion. Hur skulle det låta?'],
    'Ordet ”vidskepelse” säger att tron är sämre. Ordet ”religion” säger vad det är. Då talar man om samisk religion på samma sätt som om andra religioner.'),
  V('En kommun vill bygga en grillplats vid en sjö. Kommunen får veta att sjön är helig för många samer i området. Vad bör kommunen göra först?', 'Fråga samerna i området vad de tycker.',
    [['Bygga först och sätta upp en skylt sedan.','Går det att ändra sig när allt är byggt?'],['Fråga turisterna om de vill ha en grillplats.','Turisterna får gärna tycka något. Men för vem är sjön helig?']],
    ['Vem vet mest om varför platsen är viktig?','Tänk på ordningen. Vad måste man veta innan man bygger?'],
    'Den som berörs ska få säga vad den tycker innan beslutet är taget. Förr bestämde andra utan att fråga. I dag säger lagen att samerna ska få påverka i frågor som rör dem.')
];
const K3 = [
  V('Vilken mening i reseboken säger mer än vad resenären kan veta?', '”Så tror alla samer, från havet till skogarna.”',
    [['”I dag bodde jag hos två samiska familjer.”','Var resenären med om det själv?'],['”Kvinnorna satt längre bort och lagade nät.”','Kunde resenären se det med egna ögon?']],
    ['Hur många familjer berättar resenären om?','Skilj på det resenären såg och det resenären trodde.'],
    'Resenären berättar om två familjer men skriver om alla samer. Tron var olika i olika områden. Resenären ville dessutom göra boken spännande. Orden ”som i en saga” säger mer om resenären än om familjerna. Därför måste man läsa den med försiktighet.', RESA),
  V('Varför blev familjerna troligen tysta?', 'De visste att deras religion var förbjuden.',
    [['De tyckte illa om resenären från början.','Hur tog de emot resenären, enligt texten?'],['De hade själva glömt varför fjället var viktigt.','Vad gjorde de med rösten när de talade om fjället?']],
    ['Vem kommer på söndag, och varför är det viktigt?','Kyrkan och staten straffade dem som höll fast vid religionen. Vad kunde hända om resenären berättade vidare?'],
    'Den som riskerar straff är försiktig. Därför kan det vara tomt i källan just där något var viktigt. I dag kan samer berätta själva, och det gör att vi vet mer.', RESA),
  V('Åskguden i den samiska religionen liknar guden Tor, som många trodde på i Sverige och Norge före kristendomen. Båda styrde åskan. Vilken förklaring passar bäst?', 'Grannfolk möttes och tog intryck av varandra.',
    [['Ett av folken måste ha skrivit av det andra i en bok.','Skrevs religionerna ner på den tiden av dem som trodde?'],['Samer och svenskar var egentligen samma folk.','Kan två folk ha något lika utan att vara samma folk?']],
    ['Hur kan idéer resa mellan människor?','Tänk på handel, vänskap och giftermål mellan grannar.'],
    'Samer och andra folk i Norden levde nära varandra och handlade med varandra. Då kan tankar gå åt båda hållen. Religioner påverkar varandra också i dag.'),
  V('År 2021 bad Svenska kyrkan det samiska folket om ursäkt. Kyrkan la också undan pengar till arbete tillsammans med samer under tio år. Vad lägger pengarna till, som ursäkten ensam inte har?', 'En möjlighet att förändra något i dag',
    [['Ett bevis för att allt nu är glömt','Kan pengar få människor att glömma? Vad kan de användas till?'],['En förklaring av vad kyrkan gjorde','Får man veta det av pengarna eller av orden?']],
    ['Vad kan man göra med pengar som man inte kan göra med ord?','Orden handlar mest om det som har hänt. Vilken tid handlar arbetet om?'],
    'Ursäkten säger att det som hände var fel. Arbetet kan till exempel ge mer plats åt samiska språk i kyrkan. Människor tycker olika om det räcker.'),
  V('Sommaren 2022 diskuterades om jojk skulle få höras på en gudstjänst i Luleå. Kyrkans samiska råd sa först nej. En del kristna samer tycker nämligen att jojk inte hör hemma i kyrkan. Andra samer protesterade. Då ändrade rådet sig och sa ja. Vad visar det?', 'Också samer kan tycka olika om samma sak.',
    [['Samer är överens om hur jojk ska användas.','Vilka sa nej, och vilka protesterade?'],['Samer får inte bestämma något i kyrkan.','Vilka satt i rådet som bestämde?']],
    ['Vilka två åsikter finns i texten, och vem har dem?','Kontrollera om det finns samer på båda sidor.'],
    'Det fanns samer på båda sidor. Precis som i andra grupper är alla inte överens. Därför är ”en del samer” ofta bättre än ”samerna tycker”.'),
  O('Ordna från äldst till nyast. Tänk på vem som bestämmer över religionen.', ['Svenska kyrkan ber det samiska folket om ursäkt.','Kyrkan och staten förbjuder den samiska religionen.','En ny lag ger alla i Sverige religionsfrihet.','Prästen Laestadius håller tal på samiska och finska på 1840-talet.'], 'BDCA',
    ['Vad är det kyrkan ber om ursäkt för?','Förbudet hör till 1600- och 1700-talen. Religionsfriheten kom på 1900-talet.'],
    'Förbudet kom på 1600-talet (B). Laestadius levde på 1800-talet (D). Religionsfrihetslagen kom 1951 (C). Ursäkten kom 2021 (A). Makten över tron flyttade från kyrkan till människan själv.', 'Vilken händelse måste ha hänt långt före ursäkten?'),
  V('Nästan alla som skrev om den samiska religionen på 1600- och 1700-talen var män. De talade mest med andra män. Vad kan det ha gjort med bilden vi har i dag?', 'Kvinnornas del kan verka mindre än den var.',
    [['Kvinnorna hade inget med religionen att göra.','Vet vi det, eller vet vi bara att ingen frågade?'],['Männens berättelser måste vara påhittade.','Blir det man säger falskt för att någon annan saknas?']],
    ['Vem fick inte frågan?','Skilj på det som inte hände och det som ingen skrev om.'],
    'Att något saknas i en källa betyder inte att det saknades i livet. Forskare letar därför i andra källor, till exempel berättelser som har gått i arv.'),
  N('Ett samiskt museum har 240 besökare en lördag. En tredjedel av dem är barn. En fjärdedel av barnen är där med sin idrottsklubb. Hur många barn är där med klubben?', 20,
    [[80,'Det är alla barn. Hur stor del av dem är där med klubben?'],[60,'Du har tagit en fjärdedel av alla besökare. Vad är det en fjärdedel av?'],[140,'Du har dragit bort båda delarna från alla besökare. Vad är en tredjedel av 240?']],
    ['Hur många av besökarna är barn?','Räkna ut barnen först. Ta sedan en fjärdedel av dem.'],
    '240 / 3 = 80 barn. 80 / 4 = 20 barn. På samiska museer berättar samer själva om sin historia och om livet i dag.'),
  V('En webbplats vill visa på en karta exakt var gamla samiska heliga platser ligger. Många samer säger nej. Vilket är det starkaste skälet för att lyssna på dem?', 'Platserna kan skadas om många kommer dit.',
    [['Platserna betyder inget för någon längre.','Varför skulle då någon säga nej?'],['Platserna är inte skyddade i någon lag.','Gamla heliga platser är skyddade. Men räcker en lag om ingen vaktar platsen?']],
    ['Vad kan hända när en plats blir känd på nätet?','Tänk på två saker: vad som händer med marken och vem platsen är viktig för.'],
    'Lagen skyddar platserna, men ingen kan vakta dem alla. Slitage och stölder går inte att göra ogjorda. Därför berättar man ofta om platserna utan att säga var de är.')
];

/* ---------- Hur visas religion i film och nyheter? (religion-ak6-religion-i-medier). Alla filmer, nyheter och personer är påhittade. ---------- */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const MD1 = [
  V('Vad är medier?', 'Till exempel nyheter, film och spel',
    [['Bara tidningar som är tryckta på papper','Var ser människor nyheter och filmer i dag?'],['Alla som har samma religion','Handlar ordet om människor eller om sätt att berätta för många?']],
    ['Var får du veta vad som händer i världen?','Ordet passar på allt som når många: tv, webben, bio.'],
    'Medier når många människor. Nyheter, filmer, serier, spel, reklam och sociala medier är medier.'),
  V('En tv-kamera filmar två personer som grälar. Bakom kameran dansar 200 glada personer. Vad visar inslaget?', 'En liten bit av det som hände',
    [['Allt som hände på platsen','Får de 200 personerna vara med i bilden?'],['Något som aldrig har hänt','Grälade de två, eller hittade någon på det?']],
    ['Vad finns utanför bilden?','Grälet är sant. Är det också allt?'],
    'Grälet hände, men det mesta syntes inte. En bild kan vara sann och ändå visa bara en bit.'),
  T('Överst i en nyhet står en kort text med stora bokstäver. Den ska få dig att läsa vidare. Vad kallas den?', 'rubrik', ['rubriken','en rubrik','rubriker'],
    [['ingress','Ingressen är den korta texten under. Vad heter den allra största texten?'],['titel','En bok har en titel. Vad säger man om en nyhet?']],
    ['Ordet börjar på r.','r u b …'],
    'Den kallas rubrik. En rubrik är kort, så den kan inte berätta allt.', 'Tänk på den största texten i en tidning. Vad kallas den?'),
  V('Vad är en stereotyp?', 'En förenklad bild av en grupp',
    [['En maskin som spelar upp gamla skivor','Du tänker på ordet stereo. Vad handlar det om när man beskriver människor?'],['En känd skådespelare','Handlar ordet om en enda person eller om hur man beskriver flera?']],
    ['Tänk på meningen ”alla i den gruppen är likadana”.','Är en sådan bild noggrann eller förenklad?'],
    'En stereotyp gör som om alla i en grupp vore likadana. I verkligheten är människor olika.'),
  V('I filmen Bergets väktare är den buddhistiska munken alltid lugn och kan trolla. Vad kan man tro om man bara ser den filmen?', 'Att alla munkar är så',
    [['Att munkar kan vara olika','Visar filmen flera olika munkar eller bara en sort?'],['Att filmen är sann','Kan munkar trolla på riktigt? Vad tror man då om andra munkar?']],
    ['Hur många munkar har den som tittar sett?','Om man bara har sett en sort, vad tror man då om de andra?'],
    'Den som bara har sett en sorts munk kan tro att alla är likadana. Riktiga munkar är olika, precis som andra människor.'),
  V('Vilken mening är försiktig och rättvis?', 'Många hinduer firar diwali.',
    [['Alla hinduer firar diwali på samma sätt.','Vet vi hur varje hindu gör? Vilket ord är för stort?'],['Hinduer gillar bara fest.','Vad annat kan vara viktigt för en människa?']],
    ['Leta efter ord som alla och bara.','Vilket ord lämnar plats för att människor är olika?'],
    'Ordet många lämnar plats för olikheter. Orden alla och bara gör ofta en mening orättvis.'),
  O('Ett tv-inslag om en högtid blir till. Ordna det som händer.', ['Tittarna ser inslaget på kvällen.','Reportern väljer vad kameran ska filma.','Någon klipper bort det mesta av filmen.','Redaktionen bestämmer att högtiden ska bli en nyhet.'], 'DBCA',
    ['Vad måste man bestämma innan någon åker dit?','Man kan inte klippa innan man har filmat.'],
    'Först väljer redaktionen nyheten (D), sedan väljer reportern vad som filmas (B), mycket klipps bort (C) och till sist ser vi resultatet (A). Någon väljer i varje steg.', 'Vem väljer först? Vem ser det sist?'),
  V('En nyhet har rubriken ”Moskén bjöd på soppa när strömmen gick”. Vad visar nyheten?', 'Människor som hjälper andra',
    [['Att moskén tjänade pengar på soppa','Vad betyder det att bjuda på något?'],['Att soppa är billigt','Handlar nyheten om priset eller om vad människorna gjorde?']],
    ['Vad gjorde människorna i moskén?','Vad behöver man när strömmen är borta?'],
    'Nyheten visar hur människor i en moské hjälper till. Den säger inget om vilka som är troende.'),
  V('Vilka två frågor är bra att ställa till en bild i en nyhet?', 'Vad visas? Vad saknas?',
    [['Vad kostar kameran? Vem har den?','Hjälper det dig att förstå vad som hände?'],['Är bilden fin? Är den i färg?','Kan en ful bild vara sann?']],
    ['En fråga handlar om det som syns.','Den andra frågan handlar om det som är utanför bilden.'],
    'Fråga först vad som visas. Fråga sedan vad som saknas. Då kommer du närmare helheten.')
];

const MD2 = [
  V('Läs om marknaden. Vilken rubrik visar mest av det som hände?', 'Hundratals kom till kyrkans marknad',
    [['Ilskan växer efter kyrkans marknad i lördags','Hur många var arga, och hur många var där?'],['Kaos: lampa sönder i kyrkan','Vad hände med marknaden när lampan gick sönder?']],
    ['Vad gjorde de flesta på marknaden?','Jämför hur många som handlade med hur många som klagade.'],
    'De flesta kom, handlade och hade trevligt. Klagomålet och lampan är sanna men små delar.', TEXT('Lördag i Lund (skriven för övningen)', 'Kyrkan ordnade marknad. 400 personer kom. Barnen sålde bullar och en kör sjöng.', 'En person klagade på att det var trångt. En lampa gick sönder och byttes efter tio minuter.')),
  V('Diagrammet visar vad 20 påhittade nyheter om religion handlade om. Vad visar det?', 'Vardag syns minst.',
    [['Vardag syns mest.','Vilken stapel är kortast?'],['Bråk och högtider syns lika ofta.','Jämför de två staplarna. Är de lika långa?']],
    ['Vilken stapel är längst? Vilken är kortast?','Hitta stapeln för vardag och läs talet.'],
    'Bara 2 av 20 nyheter handlade om vardag. Det är inte konstigt att vi då vet lite om människors vanliga liv.', STAPLAR('20 nyheter (skrivet för övningen)', 'antal nyheter', 15, 5, [['bråk',12],['högtider',6],['vardag',2]])),
  N('En tidning skrev 40 nyheter om religion på ett år. En fjärdedel handlade om människors vardag. Hur många nyheter var det?', 10, [[4,'Du har tänkt på en tiondel. Hur många delar är det i fjärdedelar?'],[36,'Du tog bort 4. Vad ska du göra med 4 i stället?'],[30,'Det är de andra tre fjärdedelarna. Vad är en fjärdedel?']],
    ['Dela 40 i fyra lika delar.','Hälften av 40 är 20. Vad är hälften av det?'],
    '40 delat i 4 är 10. De andra 30 handlade om något annat, så vardagen fick liten plats.'),
  V('Varför blir bråk oftare en nyhet än en vanlig fredagskväll i en familj?', 'Nyheter handlar ofta om det som är ovanligt.',
    [['Familjer får inte visas på tv.','Har du sett en familj i en nyhet någon gång?'],['Det händer mycket fler bråk än vanliga fredagskvällar.','Hur många familjer äter middag på en fredag, tror du?']],
    ['Skulle du läsa en nyhet som heter ”Allt var som vanligt”?','Vad har många nyheter gemensamt?'],
    'Det ovanliga blir nyhet. Därför kan vi glömma allt det vanliga, trots att det händer mycket oftare.'),
  V('Någon säger: ”Alla judar är så kloka.” Det låter snällt. Varför kan det ändå vara ett problem?', 'Det gör som om alla vore likadana.',
    [['Det är förbjudet att säga snälla saker om en religion.','Får man säga något vänligt? Vad är det i meningen som inte stämmer?'],['Det är aldrig bra att vara klok.','Är det klokheten som är problemet, eller ett annat ord i meningen?']],
    ['Titta på ordet alla.','Hur känns det för den som inte passar in i bilden?'],
    'Också en snäll stereotyp gör människor till kopior. Den som inte stämmer med bilden kan känna sig fel.'),
  T('Ali vill göra en egen nyhet om en högtid och väljer att bara filma maten. Att välja vad man visar har ett namn, samma ord som i matten när två linjer möts. Vilket?', 'vinkel', ['vinkeln','en vinkel','vinklar'],
    [['hörn','Två linjer möts i ett hörn. Vad mäter man där med gradskiva?'],['linje','Linjerna möts. Vad bildas mellan dem?']],
    ['Man mäter den i grader.','Den kan vara rät, spetsig eller trubbig.'],
    'Det kallas vinkel. Alis vinkel är maten. Någon annan kunde ha valt musiken eller bönen.', 'Tänk på matten. Vad bildas där två linjer möts?'),
  V('Elsa ser många filmer där skurken alltid har samma religion som Elsa. Vad är mest troligt?', 'Elsa kan känna sig ledsen eller missförstådd.',
    [['Elsa blir en skurk, eftersom filmer alltid bestämmer hur vi blir.','Bestämmer en film vem du är? Vad kan den göra i stället?'],['Elsa märker ingenting alls.','Har du blivit glad eller ledsen av en film?']],
    ['Hur är det att alltid se sin grupp som den onda?','Filmer kan påverka känslor. Vilken känsla passar här?'],
    'Filmer bestämmer inte vilka vi är, men de påverkar hur vi känner. De kan också påverka vad andra tror om oss.'),
  O('Du ser en bild i en nyhet: arga människor utanför ett tempel. Ordna det du gör för att förstå mer.', ['Berätta för en kompis vad du har kommit fram till.','Läs texten och leta efter det som saknas i bilden.','Titta på bilden och tänk: Vad visas?','Jämför med en annan nyhet om samma sak.'], 'CBDA',
    ['Vad är det allra första du ser?','Berätta först när du har läst och jämfört.'],
    'Titta (C), läs och leta efter det som saknas (B), jämför med en annan nyhet (D) och berätta sedan (A). Vänta med att berätta tills du vet mer.', 'Börja med bilden. Vad behöver du veta innan du berättar för andra?'),
  V('En serie visar en sikhisk familj. Pappan är brandman, dottern hatar läxor och farmor spelar kort. Vad är bra med serien?', 'Personerna är olika och har ett vanligt liv.',
    [['Alla sikher är brandmän.','Hur många i familjen är brandmän?'],['Serien berättar allt som finns att veta om sikhismen.','Kan en enda serie visa allt om en religion?']],
    ['Vad har de tre i familjen gemensamt, och vad skiljer dem åt?','Är religionen det enda vi får veta om dem?'],
    'Serien visar människor med jobb, läxor och intressen. Då blir religionen en del av livet och inte det enda.')
];

const MD3 = [
  V('Läs de två texterna om samma kväll. Vad skiljer dem mest?', 'Vilka saker de har valt att ta med',
    [['Vilken stad de handlar om','Läs första meningen i båda. Är platsen samma?'],['Den ena är sann och den andra är helt påhittad','Kan båda sakerna ha hänt samma kväll?']],
    ['Vad nämner bara den första texten? Vad nämner bara den andra?','Båda kan vara sanna. Vad är det då som är olika?'],
    'Båda texterna kan vara sanna. De har olika vinkel: den ena väljer trafiken, den andra väljer festen.', TEXT('Två texter om samma kväll (skrivna för övningen)', 'Text 1: I går firades holi i Björkby. Bilar stod stilla i 20 minuter. ”Jag blev sen till jobbet”, säger en förare.', 'Text 2: I går firades holi i Björkby. 500 personer kastade färg och dansade. ”Jag skrattade hela kvällen”, säger en besökare.')),
  V('En klass ser bara Text 1, om bilarna som stod stilla. Vad kan hända med klassens bild av högtiden?', 'De tror att den mest är till besvär.',
    [['De förstår precis hur roligt alla på festen hade det.','Står det något om dansen eller skratten i Text 1?'],['De får veta varför holi firas och vad färgerna betyder.','Förklarar Text 1 varför man firar?']],
    ['Vilka ord och känslor finns i Text 1?','Vem får prata i texten, och hur mår den personen?'],
    'Den som bara får en vinkel fyller i resten själv. Därför är det bra att läsa mer än en text.', TEXT('Text 1 (skriven för övningen)', 'I går firades holi i Björkby. Bilar stod stilla i 20 minuter. ”Jag blev sen till jobbet”, säger en förare.')),
  V('I ett dataspel är alla tempel fulla av fällor. Spelskaparen säger: ”Det är ju bara ett spel.” Vilket svar är bäst?', 'Ett spel är påhittat, men det kan ändå påverka vad vi tror.',
    [['Då måste spelet förbjudas direkt.','Får man hitta på i spel och filmer? Vad är det egentligen som är problemet?'],['Det stämmer, för det som är påhittat kan aldrig påverka vad en människa tror.','Har en saga eller en film någon gång fått dig att tänka på ett nytt sätt?']],
    ['Vad vet en spelare som aldrig har varit i ett riktigt tempel?','Leta efter ett svar som håller med om en sak men lägger till något.'],
    'Spelet är tillåtet och påhittat. Men om det är det enda man har sett kan man tro att tempel är farliga. Riktiga tempel är platser för bön och gemenskap.'),
  T('Någon tror att en ny klasskompis är tråkig, bara för att klasskompisen är troende. De har aldrig pratat med varandra. Vad kallas det att döma någon innan man vet? Ordet slutar på -dom.', 'fördom', ['fördomar','en fördom','fördomen'],
    [['ungdom','En ungdom är en ung person. Vad kallas det att döma i förväg?'],['sjukdom','Det handlar inte om att vara sjuk. När dömer man här, före eller efter?']],
    ['Man dömer före.','Ordet börjar på för-.'],
    'Det är en fördom. Man dömer före, innan man vet. Att lära känna någon är ett bra sätt att bli av med fördomar.', 'Personen dömer före, innan de har pratat. Sätt ihop de två orden.'),
  N('En film har 12 personer med samma religion. 9 av dem är skurkar. Hur många av personerna är inte skurkar?', 3, [[21,'Du har lagt ihop talen. Vad händer om du tar bort skurkarna?'],[9,'Det är skurkarna. Hur många blir över?']],
    ['Börja med alla 12 och ta bort skurkarna.','Vad är 12 minus 9?'],
    '12 – 9 = 3. Bara 3 av 12 får vara något annat än skurk. Då är det en skev bild av gruppen.'),
  V('En reporter ska berätta om fastan i en buddhistisk grupp. Vem är viktigast att fråga?', 'Någon i gruppen som själv fastar',
    [['En granne som har hört om det','Vet grannen hur det är, eller har grannen bara hört om det?'],['En skådespelare som har varit munk i en äventyrsfilm','Är en roll i en film samma sak som att fasta på riktigt?']],
    ['Vem har egen erfarenhet?','Vem kan svara på frågan ”Varför gör du det?”'],
    'Den som själv fastar kan berätta varför och hur det är. Det är bra att fråga fler än en, för människor gör på olika sätt.'),
  V('Tidningen har skrivit bara om bråk i en församling. Läsare klagar. Vad gör bilden mer rättvis?', 'Att också skriva om det som händer andra dagar',
    [['Att sluta skriva om församlingen och låtsas att den inte finns','Får läsarna veta mer eller mindre då?'],['Att skriva att alla i församlingen alltid är snälla mot varandra','Är det mer sant, eller är det en ny stereotyp?']],
    ['Bråken hände. Vad saknades?','En snäll stereotyp är också en stereotyp.'],
    'Att byta en skev bild mot en annan hjälper inte. Det rättvisa är att visa mer av helheten: både problem och vardag.'),
  O('En filmskapare vill göra en rättvis film om en familj som firar påsk. Ordna arbetet.', ['Filma scenerna med familjen.','Fråga flera familjer hur de firar.','Låt en familj som firar påsk se filmen och säga vad som känns fel.','Skriv en berättelse där personerna är olika.'], 'BDAC',
    ['Vad behöver man veta innan man skriver?','Man kan inte visa en film som inte är filmad.'],
    'Fråga först (B), skriv sedan (D), filma (A) och låt någon som vet titta och tycka till (C).', 'Vad måste filmskaparen veta innan berättelsen skrivs?'),
  V('Läs dialogen. Vem har det bästa argumentet?', 'Sana, för ett exempel kan inte visa hur alla är.',
    [['Vidar, för en nyhet med en bild är alltid bevis för hur alla är.','Hur många personer syns på bilden, och hur många finns det i gruppen?'],['Ingen, för allt är bara åsikter.','Kan man läsa mer, fråga eller hälsa på?']],
    ['Vad bygger Vidar sin åsikt på?','Hur många exempel behövs för att säga något om alla?'],
    'Ett exempel visar att något har hänt, inte hur alla är. Sana föreslår dessutom hur man kan få veta mer.', TEXT('På rasten (skriven för övningen)', '– Jag såg en nyhet om en präst som stal pengar. Präster går inte att lita på, säger Vidar.', '– Den prästen stal. Men det finns tusentals präster, säger Sana. Vi kan väl läsa om fler innan vi bestämmer oss.'))
];

omrade({ arskurs:6, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak6-samernas-religion', spar:1, uppgift:K1[0] },
    { del:'religion-ak6-samernas-religion', spar:1, uppgift:K1[2] },
    { del:'religion-ak6-religion-i-medier', spar:1, uppgift:MD1[1] },
    { del:'religion-ak6-samernas-religion', spar:2, uppgift:K2[4] },
    { del:'religion-ak6-religion-i-medier', spar:2, uppgift:MD2[1] },
    { del:'religion-ak6-samernas-religion', spar:2, uppgift:K2[7] },
    { del:'religion-ak6-samernas-religion', spar:3, uppgift:K3[2] },
    { del:'religion-ak6-religion-i-medier', spar:3, uppgift:MD3[0] }
  ],
  delar:{
    'religion-ak6-samernas-religion': {
      titel:'Samisk religion förr och nu',
      forklaring:[
        'Samerna är ett [[urfolk]]. Deras område heter [[Sápmi|sápmi]] och ligger i Sverige, Norge, Finland och Ryssland. Före kristendomen hade samerna en egen religion. Den såg olika ut på olika platser. Många såg naturen som [[besjälad]]. En helig plats, ofta en sten, kallas [[sieidi]].',
        'På 1600- och 1700-talen ville kyrkan och staten att samerna skulle bli kristna. Det kallas [[kristnande]]. Kyrkan och staten förbjöd religionen, tog heliga trummor och straffade människor. Mycket kunskap gick förlorad. Men en del levde kvar i berättelser, ortnamn och [[jojk]].',
        'Det mesta som skrevs ner kom från präster och [[missionärer|missionär]]. De ville få bort religionen. Fråga därför alltid vem som skrev.',
        'I dag tror samer på olika sätt. Många är kristna, en del tar vara på äldre traditioner och många är inte religiösa. Alla har [[religionsfrihet]]. År 2021 bad Svenska kyrkan det samiska folket om ursäkt.'
      ],
      exempel:{ titel:'Exempel: Ett ortnamn kan vara en källa', steg:[
        'Ett berg har ett samiskt namn som betyder ungefär ”det heliga berget”.',
        'Fråga först: Vem gav namnet? Samer som levde i området.',
        'Fråga sedan: Vad berättar det? Att berget har varit viktigt för dem.',
        'Fråga till sist: Vad berättar det inte? När det var, och vad man tänkte om berget. Därför behövs fler källor.'] },
      ord:{ 'urfolk':'Ett folk som levde i ett område långt innan dagens gränser drogs.', 'sápmi':'Samernas område i Norge, Sverige, Finland och Ryssland.', 'besjälad':'Att ha en själ eller en kraft.', 'sieidi':'En helig plats där man lämnade gåvor. Ofta är det en sten.',
        'offra':'Att ge en gåva till en gud eller en makt.', 'kristnande':'När ett folk blir kristet. För många samer skedde det med tvång.', 'jojk':'Samisk sång. Den kan handla om en person, ett djur eller en plats.', 'missionär':'En person som vill få andra att byta till en viss religion.',
        'religionsfrihet':'Rätten att ha vilken tro man vill, eller ingen alls.', 'tradition':'Något man gör på samma sätt länge och för vidare.', 'laestadianismen':'En kristen rörelse som började i norra Sverige på 1800-talet.', 'kyrkbok':'En bok där prästen skrev upp vilka som föddes, döptes och dog.',
        'gudstjänst':'När människor samlas i kyrkan för att be, sjunga och lyssna.', 'böter':'Pengar som man måste betala som straff.', 'arkiv':'En plats där gamla papper och inspelningar sparas.', 'källa':'Något som ger kunskap, till exempel en bok, ett föremål eller en berättelse.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Hur påverkade kristnandet den samiska religionen, och hur kan samer tro i dag? Förklara. Berätta också om något som levde kvar. Skriv 6–10 meningar.',
        checklista:['Jag skriver vad kyrkan och staten gjorde.','Jag ger exempel på något som levde kvar.','Jag använder ”många” eller ”en del” när jag skriver om i dag.','Jag har skrivit 6–10 meningar.'],
        exempel:'På 1600-talet ville kyrkan och staten … Men en del …',
        modell:{
          1:'På 1600-talet ville kyrkan och staten att samerna skulle bli kristna. De förbjöd samernas religion. Då försvann mycket kunskap. Men jojken levde kvar. Många berättelser fördes också vidare. I dag är många samer kristna, och en del har ingen religion.',
          2:'Före kristendomen hade samerna en egen religion. På 1600- och 1700-talen förbjöd kyrkan och staten den. De tog också heliga trummor. Därför gick mycket kunskap förlorad. En del familjer höll ändå fast vid sina traditioner hemma. Berättelser och ortnamn finns kvar än i dag. Nu tror samer på olika sätt, och alla har religionsfrihet.',
          3:'Den samiska religionen såg olika ut i olika delar av Sápmi. På 1600- och 1700-talen tvingade kyrkan och staten samer att bli kristna. Följden blev att mycket kunskap försvann. Det vi vet kommer ofta från präster, som ville få bort religionen. Därför måste vi läsa deras texter med försiktighet. Annat har samer själva fört vidare, till exempel jojk och berättelser. I dag är många samer kristna, medan en del tar vara på äldre traditioner. Svenska kyrkan bad om ursäkt år 2021, men för en del räcker inte bara ord.'
        }
      }
    },
    'religion-ak6-religion-i-medier': {
      titel:'Hur visas religion i film och nyheter?',
      forklaring:[
        '[[Medier]] är till exempel nyheter, filmer, serier, spel och sociala medier. De visar alltid en bit av verkligheten. Ingen kan visa allt.',
        'Den som gör en film eller en nyhet väljer vad som ska vara med. Valet kallas [[vinkel]]. Nyheter handlar ofta om något ovanligt, till exempel ett bråk. Det vanliga livet syns mindre.',
        'Om vi ser samma sorts bild många gånger kan vi tro att alla i en religion är likadana. En sådan förenklad bild kallas [[stereotyp]]. Den kan leda till [[fördomar|fördom]].',
        'Bilder påverkar också den som själv har religionen. Man kan bli stolt av en rättvis bild och ledsen av en skev bild. Fråga därför alltid: Vad visas? Vad saknas?'
      ],
      exempel:{ titel:'Exempel: Vad finns utanför bilden?', steg:[
        'En nyhet har rubriken ”Kaos vid synagogan”. På bilden syns en lång kö.',
        'Vad visas? Många människor som väntar utanför en dörr.',
        'Vad saknas? I texten står det att synagogan hade öppet hus och att 300 personer ville se den. Alla fick komma in.',
        'Slutsats: kön var sann, men ordet kaos gav fel känsla. ”300 kom till öppet hus” visar mer av helheten.'] },
      ord:{ 'medier':'Nyheter, filmer, serier, spel och annat som når många människor.', 'vinkel':'Det man väljer att visa.', 'stereotyp':'En förenklad bild av en grupp, som om alla vore likadana.', 'fördom':'Att döma någon innan man vet.', 'rubrik':'Den stora texten överst i en nyhet.', 'helhet':'Allt, inte bara en bit.', 'redaktion':'De som arbetar med en tidning eller ett nyhetsprogram.', 'reporter':'En person som tar reda på saker och gör nyheter.', 'församling':'En grupp människor som har samma religion och möts ofta.', 'holi':'En hinduisk högtid på våren då många kastar färg.', 'diwali':'En hinduisk högtid med många ljus.', 'sikhisk':'Som hör till religionen sikhism.', 'synagoga':'En judisk plats för bön och möten.', 'skev':'Sned. En skev bild visar inte helheten.' },
      antal:8, spar:{ 1:MD1, 2:MD2, 3:MD3 },
      skriv:{
        uppgift:'Ge ett påhittat exempel på en film eller en nyhet som visar en religion. Berätta vad som visas och vad som saknas. Förklara hur det kan påverka vad människor tror om andra. Skriv 6–10 meningar.',
        checklista:['Jag berättar vad filmen eller nyheten visar.','Jag skriver vad som saknas.','Jag förklarar vad någon kan tro.','Jag skriver ”många” eller ”en del” i stället för ”alla”.','Jag har skrivit 6–10 meningar.'],
        exempel:'I en påhittad film visas … Det som saknas är … Då kan någon tro att …',
        modell:{
          1:'I en påhittad film bor en munk på ett berg. Munken är alltid tyst. Det som saknas är andra munkar. En del munkar skrattar och pratar mycket. Den som bara ser filmen kan tro att alla munkar är tysta. Filmen borde visa fler personer.',
          2:'En påhittad nyhet har rubriken ”Bråk vid kyrkan”. På bilden syns två arga personer. I texten står det att 100 personer var där och sjöng. De syns inte på bilden. Någon som bara läser rubriken kan tro att det ofta är bråk i kyrkan. Den som brukar gå dit kan bli ledsen. En bättre rubrik är ”100 sjöng i kyrkan”.',
          3:'I en påhittad serie är skurken alltid från samma religion. Skurken får aldrig ha en familj eller ett vanligt jobb. Det gör att tittarna bara ser en enda sida. Den som aldrig har träffat någon med religionen kan börja tro att många är farliga. Det är en fördom, för serien är påhittad. Den som själv har religionen kan känna sig missförstådd. En del kanske vill dölja vad de tror på. Serien skulle bli mer rättvis med flera personer som är olika. Då blir religionen en del av dem och inte det enda.'
        }
      }
    }
  }
});

})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 6: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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

const HALL = TEXT('Vid hållplatsen (skriven för övningen)', 'Bussen är sen. Ruben tittar på molnen.', '– Vad är meningen med allt? frågar Ruben.',
  '– Att hjälpa andra, säger Sahar direkt. Jag blir aldrig så glad som då.', '– Jag tror att det är att vara nyfiken, säger Ruben. Det finns så mycket att upptäcka.', '– Kan båda vara rätt? undrar Sahar.', '– Och hur många minuter försenad är bussen? säger Ruben och skrattar.', 'De tittar på tavlan. Åtta minuter.');
const ROBOT = TEXT('Roboten på biblioteket (skriven för övningen)', 'Biblioteket har fått en robot. Den svarar på frågor och kan skämta. Idun och Faisal har ställt frågor i en halvtimme.',
  '– Den pratar precis som en människa, säger Idun. Är det inte att kunna prata som gör oss till människor?', 'Faisal tänker.', '– Min lillebror är tre månader. Han kan inte säga ett ord. Men han är en människa.', 'Idun nickar långsamt.', '– Då måste det vara något annat. Kanske att vi känner saker?',
  '– En hund kan också bli rädd eller glad, säger Faisal.', 'Bibliotekarien Mona har lyssnat.', '– Ni låter som filosofer, säger Mona. En filosof är en person som undersöker stora frågor. Den frågan har människor funderat på i över två tusen år.', '– Och vad kom de fram till? frågar Idun.',
  '– Till många olika svar, säger Mona. Och till bättre frågor. Nu ska biblioteket stänga.', 'Roboten önskar dem en trevlig kväll.');
const HJALM = TEXT('Hjälmen (skriven för övningen)', 'Tänk dig en hjälm. Den som tar på sig den känner sig glad hela tiden. Man tror att man har vänner, vinner matcher och reser till havet. Men inget av det händer på riktigt. Man sitter i en stol i ett rum. Hjälmen går inte att ta av igen.',
  'Tre personer får frågan om de vill ha den.', 'Tyra svarar ja. Tyra menar att en känsla är lika bra vad den än kommer ifrån.', 'Isak svarar nej. Isak vill ha vänner som finns på riktigt, även om de ibland blir osams.', 'Mehmet svarar också nej. Mehmet vill kunna göra något för andra. I stolen kan man inte hjälpa någon.',
  'Hjälmen finns inte. Ingen tänker bygga den. Ändå har filosofer länge använt sådana påhittade situationer. De kallas tankeexperiment. Man ändrar en enda sak i världen och ser vad man då tycker är viktigt.');
const SVAR = STAPLAR('Vad är viktigast? (skrivet för övningen)', 'svar', 20, 5, [['relationer',20],['hälsa',15],['frihet',10],['kunskap',5]]);

const K1 = [
  V('En livsfråga är en stor fråga om livet. Människor svarar olika på den, och svaret går inte att slå upp. Vilken av frågorna är en livsfråga?', 'Vad är viktigast att använda sin tid till?',
    [['Hur många timmar sover en elev varje natt?','Går det att räkna eller mäta svaret?'],['Vilket år kom den första mobiltelefonen?','Går det att slå upp svaret i en bok?']],
    ['Vilken fråga kan människor svara olika på utan att någon har räknat fel?','Pröva: Kan du slå upp eller mäta svaret? Då är det en faktafråga.'],
    'Människor tycker olika om vad som är viktigast. De andra två är faktafrågor. Där går svaret att kontrollera.'),
  V('En faktafråga har ett svar som går att kontrollera. Vilken av frågorna är en faktafråga?', 'Hur många länder finns det i Afrika?',
    [['Är det viktigare att vara fri än att vara trygg?','Kan man mäta vad som är viktigast? Skulle alla svara lika?'],['Kan en människa bli helt nöjd med sitt liv?','Vad betyder ”helt nöjd”? Skulle alla svara lika?']],
    ['Vilket svar går att slå upp?','Tänk på var du skulle leta. Vilken fråga har svaret i en kartbok?'],
    'Länder går att räkna, och svaret står i en kartbok. De andra frågorna är livsfrågor. Där svarar människor olika.'),
  V('Vad är olika mellan Ruben och Sahar?', 'Vad de tycker är meningen med livet',
    [['Hur viktigt de tycker att det är att fråga','Är någon av dem ointresserad av samtalet?'],['Vad de tror om hur sen bussen är','Hur får de veta när bussen kommer? Är de oense om det?']],
    ['Vad svarar var och en på den stora frågan?','Jämför det Sahar säger med det Ruben säger direkt efteråt.'],
    'Sahar tycker att meningen är att hjälpa andra. Ruben tycker att den är att vara nyfiken. De svarar olika på samma livsfråga.', HALL),
  V('Hur vet man att Rubens första fråga är en livsfråga?', 'De svarar olika, och ingen tavla kan avgöra det.',
    [['Den är lång och tar tid att säga högt.','Är frågan lång? Vad händer när de försöker svara?'],['Den ställs medan de väntar på en buss.','Spelar platsen någon roll? Jämför med frågan om förseningen.']],
    ['Vilken fråga i texten får ett säkert svar?','Jämför de två frågorna som Ruben ställer. Hur får de svar på var och en?'],
    'Bussens försening står på tavlan. Men ingen tavla kan visa meningen med livet. Det är skillnaden mellan en faktafråga och en livsfråga.', HALL),
  T('Kristendom, islam och humanism är tre exempel på samma sak. Alla tre är sätt att se på livet och på vad som är viktigt. Vad kallas det med ett ord? Ordet börjar på livs…', 'livsåskådning', ['livssyn','en livssyn','livssynen','livsåskådningar','en livsåskådning','livsåskådningen','livsåskåning','livsåskodning','livsaskadning','livsåskådningarna'],
    [['livsfråga','Det är själva frågan. Vad kallas hela sättet att se på livet?'],['livsstil','Livsstil är hur man lever i vardagen. Vad kallas det när man har svar på stora frågor?'],['religion','Humanism är ingen religion. Vilket ord passar alla tre?']],
    ['Vilket ord passar både en religion och ett sätt att tänka utan Gud?','Den andra delen av ordet är släkt med ”skåda”, som betyder att se.'],
    'Ordet är livsåskådning. En livsåskådning kan vara religiös, men den måste inte vara det.', 'Leta efter ett ord som börjar på livs och betyder ett sätt att se på livet. Vilket är det?'),
  V('Signe tror inte att det finns någon gud. Signe tycker att människor själva ger livet mening, till exempel genom att lära sig saker och hjälpa varandra. Vilken livsåskådning passar det med?', 'Humanism',
    [['Kristendom','Många kristna tror på Gud. Gör Signe det?'],['Buddhism','Många buddhister följer det Buddha lärde ut. Nämner Signe det?']],
    ['Vad säger Signe om Gud?','Leta efter ordet som liknar ordet ”människa” på engelska.'],
    'Humanismen är en livsåskådning utan gud. Många humanister menar att vi själva skapar mening och har ansvar för varandra.'),
  V('Många buddhister vill öva sig i medkänsla. Det är att märka när någon har det jobbigt och vilja hjälpa. Vem gör det?', 'Linh ser att en ny elev letar och visar vägen.',
    [['Linh går en omväg för att få vara i fred en stund.','Det kan behövas ibland. Men vem får hjälp av det?'],['Linh berättar för alla om sitt eget fina betyg.','Vem tänker Linh på då?']],
    ['Vem märker hur någon annan har det?','Leta efter två steg: att se och att göra något.'],
    'Linh ser att någon behöver hjälp och gör något åt det. Tanken om medkänsla finns i många religioner och livsåskådningar.'),
  O('Så kan man undersöka en livsfråga. Ordna stegen.', ['Jämför svaren. Vad är lika och vad är olika?','Välj en fråga, till exempel: Vad är frihet?','Ta reda på hur olika människor svarar på frågan.'], 'BCA',
    ['Vad behöver du ha innan du kan samla svar?','Du kan inte jämföra svar som du inte har. Vilket steg kommer då sist?'],
    'Först väljer man en fråga (B). Sedan samlar man svar (C) och jämför dem (A). Man behöver inte bestämma vilket svar som är rätt.', 'Kan man jämföra svaren innan man har samlat dem?'),
  V('Många kristna ser livet som en gåva från Gud. Hur kan en person som tänker så vilja leva?', 'Ta vara på livet och dela med sig',
    [['Bara tänka på sig själv och sitt','Vad kan tacksamhet få en att göra för andra?'],['Jämföra sitt liv med alla andras','Är man nöjd med gåvan då? Hur visar man tacksamhet?']],
    ['Vad gör man med en gåva som man tycker om?','Tänk på vad tacksamhet kan få människor att göra.'],
    'Den som ser livet som en gåva vill ofta ta hand om det och om andra. Också många som inte tror på Gud vill leva så, men de har andra skäl.')
];
const K2 = [
  V('Idun säger att det är att kunna prata som gör oss till människor. Hur svarar Faisal?', 'Med ett exempel där tanken inte stämmer',
    [['Med ett bevis för att roboten har känslor','Vem är det Faisal berättar om, en robot eller en lillebror?'],['Med en regel för hur ett barn lär sig prata','Säger Faisal något om hur man lär sig? Vad kan lillebror inte göra?']],
    ['Vad är viktigt med att lillebror är tre månader?','Idun har en regel. Passar lillebror in i den?'],
    'Lillebror pratar inte men är ändå en människa. Då räcker inte Iduns regel. Ett enda bra exempel kan visa att en regel behöver ändras.', ROBOT),
  V('Vilken fråga om roboten är en livsfråga?', 'Kan en robot ha samma värde som en människa?',
    [['Hur många språk har roboten på biblioteket lärt sig?','Kan Mona ta reda på svaret? Hur?'],['Hur länge räcker robotens batteri när den pratar?','Kan man mäta det med en klocka?']],
    ['Vilket svar går inte att räkna fram?','Ordet ”värde” kan betyda olika saker. Handlar det om pengar eller om något annat?'],
    'Språk och batteri går att kontrollera. Vad som har värde är en livsfråga. Där har människor olika svar och olika skäl.', ROBOT),
  V('Tabellen visar tre svar på frågan ”Varför finns vi?”. Vad finns i de två översta svaren men inte i det sista?', 'En Gud som vill något med livet',
    [['Tankar om hur man bör leva','Säger tabellen något om hur man ska leva på de översta raderna?'],['Ett intresse för naturen','På vilken rad nämns naturen?']],
    ['Vilket ord finns på två av raderna men inte på den tredje?','Jämför raderna ord för ord. Vem är det som gör något?'],
    'Många kristna och muslimer ser Gud som skaparen. Många humanister ser livet som en del av naturen. Många som tror på Gud tänker också att livet har utvecklats i naturen. Alla tre kan tycka att livet är värdefullt.',
    TABELL('Varför finns vi?', ['Vilka?','Ett vanligt svar'], [['Många kristna','Gud ville att vi skulle finnas.'],['Många muslimer','Gud har skapat oss för att tjäna honom.'],['Många humanister','Livet har utvecklats i naturen.']])),
  V('Många hinduer och buddhister tror att man föds på nytt efter detta liv. Det man gör nu kan påverka nästa liv. Vad blir då viktigt i vardagen?', 'Att tänka på hur man behandlar andra',
    [['Att få så många saker som möjligt','Säger tanken något om saker eller om det man gör?'],['Att veta allt om sina tidigare liv','Vilken tid kan man påverka, den som har varit eller den som är nu?']],
    ['Vad är det som påverkar nästa liv, enligt tanken?','Leta efter orden ”det man gör nu”.'],
    'Tanken att handlingar får följder kallas karma. Den kan få människor att tänka på vad de gör redan i dag. Hinduer och buddhister tolkar tanken på olika sätt.'),
  V('Många humanister tror inte på något liv efter döden. Vilken slutsats drar många av dem?', 'Att livet nu är värt att ta vara på',
    [['Att det inte spelar någon roll hur man lever','Vad blir viktigare om man bara har ett liv?'],['Att man bör vänta på något som kommer sedan','Tror de att något kommer sedan?']],
    ['Vad händer med värdet av något som man bara har en gång?','Tänk på en dag som inte kommer tillbaka. Vill man slösa bort den?'],
    'Om livet är här och nu blir det viktigt att göra något bra av det. Också många religiösa människor tycker så, men av andra skäl.'),
  N('Femtio personer svarade på frågan ”Vad är viktigast i livet?”. Hur många procent av dem svarade relationer?', 40,
    [[20,'Det är antalet personer. Hur många personer är 100 procent här?'],[25,'Du har räknat 100 delat med 4. Är alla staplar lika långa?'],[10,'Tio procent av 50 är 5 personer. Hur många fem ryms i stapeln?'],[50,'Femtio är alla som svarade. Hur många av dem valde relationer?']],
    ['Hur många personer svarade relationer?','Skriv det som en del av 50. Vad blir det om 50 görs om till 100?'],
    '20 av 50 är lika mycket som 40 av 100. Det är 40 procent. Relationer är till exempel familj och vänner.', SVAR),
  O('Här är ett resonemang om naturen. Ordna meningarna så att det går att följa.', ['Därför menar en del att blomman har ett värde i sig själv.','Den har färg och doft även när ingen ser den.','Andra svarar att det är människor som bestämmer vad som har värde.','En blomma växer långt inne i skogen.'], 'DBAC',
    ['Vilken mening berättar vad resonemanget handlar om?','Ordet ”den” måste syfta på något som redan är nämnt. ”Andra” säger emot något som kommer före.'],
    'Först kommer blomman (D), sedan det vi vet om den (B). Därefter kommer en slutsats (A). Sist kommer ett svar från dem som tycker annorlunda (C).', 'Vad syftar ”den” och ”därför” på? Vad måste då stå före?'),
  V('Siv säger: ”Livsfrågor har inget säkert svar. Då är det onödigt att tänka på dem.” Vad har Siv missat?', 'Att tankarna kan hjälpa en att välja hur man vill leva',
    [['Att det finns ett säkert svar i en uppslagsbok','Vad är skillnaden mellan en faktafråga och en livsfråga?'],['Att bara filosofer får tänka på stora frågor','Vem kan fråga sig vad som är viktigt i livet?']],
    ['Vad kan man använda en tanke till, fast den inte är säker?','Tänk på någon som ska välja vad fritiden ska gå till. Vilken fråga hjälper?'],
    'Den som tänker på vad som är viktigt kan göra klokare val. Människor har alltid ställt livsfrågor. De kan också göra det enklare att förstå varandra.'),
  V('Hana är jude och tänker så här: ”Världen är inte färdig. Vi ska hjälpa till att laga den.” Vilket exempel visar tanken bäst?', 'Hana är med och städar stranden med grannarna.',
    [['Hana väntar på att någon ska städa stranden.','Vem ska hjälpa till, enligt tanken?'],['Hana lagar sin egen cykel inför sommaren.','Det är bra gjort. Men vem är det som blir hjälpt?']],
    ['Vilka menas med ”vi”?','Leta efter något som gör världen lite bättre för fler än en själv.'],
    'Tanken kallas på hebreiska tikkun olam, att laga världen. Många judar ser den som viktig. Att städa en strand är ett litet steg för allas bästa.')
];
const K3 = [
  V('Vilken fråga prövar tankeexperimentet med hjälmen?', 'Är det enda viktiga att man känner sig glad?',
    [['Är det farligt att ha hjälm på sig för länge?','Handlar texten om hjälmens säkerhet?'],['Är det möjligt att bygga en sådan hjälm?','Vad säger texten om att bygga den? Varför använder man den ändå?']],
    ['Vad får man av hjälmen, och vad får man inte?','Bara en sak är kvar i stolen. Räcker den, enligt de tre?'],
    'Hjälmen ger glädje men inget annat. Den som säger nej tycker att något mer är viktigt. Så hjälper en påhittad situation oss att se vad vi värdesätter.', HJALM),
  V('Vad har Isak och Mehmet gemensamt, fast deras skäl är olika?', 'Båda vill att det som händer är på riktigt.',
    [['Båda tycker att känslor är helt oviktiga.','Säger någon av dem att känslor inte betyder något?'],['Båda är rädda för att bli osams med någon.','Vad säger Isak om att bli osams?']],
    ['Vad saknas i stolen för var och en av dem?','Isak nämner vänner och Mehmet nämner hjälp. Vad kräver båda sakerna?'],
    'Isak vill ha riktiga vänner. Mehmet vill hjälpa riktiga människor. Tyra tycker annorlunda, och också Tyra har ett skäl.', HJALM),
  V('Diagrammet visar vad 50 personer svarade. Loa säger: ”Då är relationer det viktigaste i livet. Frågan är löst!” Vad har Loa blandat ihop?', 'Vad många svarade och vad som är rätt svar',
    [['Vilken stapel som är längst och kortast','Läser Loa av diagrammet fel?'],['Hur många som svarade och hur många som finns','Skulle frågan vara löst om alla människor svarade?']],
    ['Vad kan ett diagram visa, och vad kan det inte visa?','Tänk på de fem som svarade kunskap. Har de räknat fel?'],
    'Diagrammet svarar på en faktafråga: Vad svarade de 50? Livsfrågan är kvar. De som svarade något annat kan ha lika goda skäl.', SVAR),
  V('Två svar på samma fråga kan ibland vara riktiga för olika människor. För vilken fråga passar det bäst?', 'Vad gör en dag värd att minnas?',
    [['Hur många månar har Mars?','Kan två olika antal vara riktiga?'],['När gick solen upp i dag i Kiruna?','Kan två olika klockslag vara riktiga på samma plats?']],
    ['Vilken fråga beror på vem som svarar?','Pröva: Två personer säger olika. Måste en av dem ha fel?'],
    'Månar och soluppgångar är lika för alla. Men vad som är värt att minnas beror på personen. Därför kan båda svaren vara bra.'),
  V('Greta är kristen och Omid är humanist. Greta säger: ”Livet är en gåva från Gud, så ta vara på varje dag.” Omid säger: ”Vi har ett enda liv, så ta vara på varje dag.” Vad visar det?', 'Olika skäl kan leda till samma råd.',
    [['Samma skäl kan leda till olika råd.','Jämför slutet av meningarna. Är råden olika?'],['Alla livsåskådningar tror på samma sak.','Vad säger Omid om Gud? Och vad säger Greta?']],
    ['Vad är lika i de två meningarna, och vad är olika?','Dela varje mening vid ordet ”så”. Jämför delarna.'],
    'Första delen av meningarna är olika, den andra är lika. Människor med olika tro kan alltså vara överens om hur man bör leva.'),
  V('Två kristna talar om paradiset. Den ena ser det som en verklig plats efter döden. Den andra ser det som en bild för att vara nära Gud. Vad är den bästa slutsatsen?', 'Man kan tolka samma tro på olika sätt.',
    [['En av dem är egentligen inte kristen.','Vem kan bestämma vad en annan människa tror?'],['Kristna har inga tankar om paradiset.','Vad är det de två talar om?']],
    ['Vad har de gemensamt, och vad skiljer dem åt?','Tänk på hur ofta människor i samma grupp tycker lika om allt.'],
    'Båda är kristna, men de läser orden på olika sätt. Så är det i alla religioner och livsåskådningar. Därför skriver man ”många kristna” i stället för ”alla”.'),
  O('Alva och Bo pratar om vad frihet är. Ordna samtalet.', ['Alva svarar: ”Får man då göra vad som helst mot andra?”','Bo säger: ”Frihet är att göra precis vad man vill.”','Bo ändrar sig: ”Då menar jag att välja själv, utan att skada någon.”','Alva frågar: ”Vad är frihet, tycker du?”'], 'DBAC',
    ['Vilken replik kan komma allra först?','Leta efter orden som svarar på något. Vad svarar ”då” på i två av replikerna?'],
    'Alva frågar (D) och Bo svarar (B). Alva prövar svaret (A), och Bo gör det bättre (C). Att ändra sig när man har hört ett bra skäl är inte att förlora.', 'Vad är det Bo ändrar på, och varför? Vad måste Alva ha sagt innan?'),
  V('Någon säger: ”Meningen med livet är att bli ihågkommen av många.” Vilken fråga prövar den tanken bäst?', '”Är ett liv som få känner till utan mening?”',
    [['”Hur många måste minnas en för att det ska räknas?”','Säg att svaret är hundra. Vet du då om tanken är bra?'],['”Vem är den mest kända personen i hela världen?”','Är det en livsfråga eller en faktafråga?']],
    ['Vad skulle tanken betyda för de flesta människor?','Leta efter frågan som visar en följd av tanken. Går följden att godta?'],
    'De flesta människor blir inte kända. Om tanken stämmer skulle deras liv sakna mening. Få vill säga det. Därför behöver tanken ändras eller få bättre skäl.'),
  V('Dina säger: ”Den som inte tror på någon gud har ingen anledning att vara snäll.” Vilket svar bemöter tanken bäst?', 'Man kan bry sig om andra av flera olika skäl.',
    [['Man måste vara snäll för att få tro på Gud.','Handlar Dinas tanke om dem som tror eller om dem som inte tror?'],['Man kan inte veta om någon är snäll på riktigt.','Visar det svaret vad som är fel i Dinas tanke?']],
    ['Vilka skäl kan man ha för att hjälpa någon?','Tänk på skäl som inte nämner Gud, till exempel hur den andra har det.'],
    'En del är snälla för att de tror att Gud vill det. Andra tänker på hur den andra människan mår. Både religiösa och humanister har tankar om rätt och fel.')
];

omrade({ arskurs:6, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak6-stora-livsfragor', spar:1, uppgift:K1[0] }, { del:'religion-ak6-stora-livsfragor', spar:1, uppgift:K1[5] },
    { del:'religion-ak6-stora-livsfragor', spar:2, uppgift:K2[2] }, { del:'religion-ak6-stora-livsfragor', spar:2, uppgift:K2[7] },
    { del:'religion-ak6-stora-livsfragor', spar:3, uppgift:K3[4] }, { del:'religion-ak6-stora-livsfragor', spar:3, uppgift:K3[2] }
  ],
  delar:{
    'religion-ak6-stora-livsfragor': {
      titel:'Stora frågor om livet',
      forklaring:[
        'En [[livsfråga]] är en stor fråga om livet. Varför finns vi? Vad är viktigt? Människor svarar olika, och ingen kan slå upp svaret. En [[faktafråga]] är annorlunda. Där går svaret att kontrollera.',
        'En [[livsåskådning]] är ett sätt att se på livet och världen. Den kan vara en religion. Den kan också vara utan gud, till exempel [[humanism]].',
        'Livsåskådningar ger olika svar. Många kristna, muslimer och judar tänker att Gud har en mening med livet. Många hinduer och buddhister tror att man föds på nytt. Många humanister menar att människor själva skapar [[mening]]. Inom varje grupp tänker man också olika.',
        'Du behöver inte berätta vad du själv tror. Om en stor fråga gör dig orolig kan du prata med en vuxen som du litar på.'
      ],
      exempel:{ titel:'Exempel: Två frågor om samma sak', steg:[
        'Ämnet är musik.',
        'Faktafråga: Hur många strängar har en fiol? Svaret går att räkna. Det är fyra.',
        'Livsfråga: Varför behöver människor musik? Svaret går inte att räkna.',
        'En person svarar: För att vi känner oss mindre ensamma. En annan svarar: För att musik är vackert. Båda har skäl.'] },
      ord:{ 'livsfråga':'En stor fråga om livet som människor svarar olika på.', 'faktafråga':'En fråga där svaret går att kontrollera.', 'livsåskådning':'Ett sätt att se på livet och världen, med eller utan gud.', 'humanism':'En livsåskådning utan gud. Människan, förnuftet och omtanken är viktiga.',
        'mening':'Det som gör att något känns viktigt och värt att göra.', 'medkänsla':'Att förstå att någon har det jobbigt och vilja hjälpa.', 'karma':'Tanken att det man gör får följder, också i nästa liv. Den är vanlig i hinduismen och buddhismen.',
        'filosof':'En person som undersöker stora frågor med hjälp av tankar och skäl.', 'tankeexperiment':'En påhittad situation som hjälper en att pröva en idé.', 'skäl':'Varför man tycker eller tror något.', 'värde':'Hur viktigt något är. Det behöver inte handla om pengar.', 'relationer':'Band mellan människor, till exempel i en familj eller mellan vänner.', 'tolka':'Att förstå något på ett visst sätt.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Två påhittade personer får frågan ”Vad är viktigast i livet?”. Den ena är religiös, och den andra är humanist. Skriv vad de kan svara och jämför svaren. Du behöver inte skriva vad du själv tycker. Skriv 6–10 meningar.',
        checklista:['Jag skriver ett svar från varje person.','Jag ger ett skäl till varje svar.','Jag skriver något som är lika eller olika.','Jag har skrivit 6–10 meningar.'],
        exempel:'Den första personen är … och svarar att … eftersom …',
        modell:{
          1:'Maryam är muslim. Maryam svarar att det viktigaste är att följa Gud och hjälpa andra. Gösta är humanist. Gösta svarar att det viktigaste är vänner, för människor behöver varandra. Båda tycker att andra människor är viktiga. Men bara Maryam talar om Gud.',
          2:'Maryam är muslim och svarar att det viktigaste är att tjäna Gud. Maryam tänker att Gud har skapat människan. Därför vill Maryam vara god mot andra. Gösta är humanist och tror inte på någon gud. Gösta svarar att människor själva ger livet mening, till exempel genom att lära sig saker. En skillnad är att bara Maryam talar om Gud. En likhet är att båda vill göra något bra.',
          3:'Jonatan är kristen och svarar att det viktigaste är kärlek. Jonatan ser livet som en gåva från Gud och vill därför dela med sig. Vera är humanist och svarar också att kärlek är viktigast. Men Vera har ett annat skäl, för Vera tror att vi bara har varandra. Svaren är alltså lika, men skälen är olika. En annan kristen kunde ha svarat något helt annat. Frågan går inte att kontrollera, så ingen av dem kan bevisa att den har rätt. Ändå kan de förstå varandra bättre när de har hört skälen.'
        }
      }
    }
  }
});

})();
/* === SLUT: etik-och-livsfragor === */
