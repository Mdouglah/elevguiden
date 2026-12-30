/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 9: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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

const BIB = TEXT('Kvällens fråga (skriven för övningen)', 'Ett bibliotek har bjudit in tre personer till ett samtal om tro.',
  '– Jag tror inte att det finns någon gud, säger Kenji. Mer än så betyder inte ordet ateist för mig.',
  '– Jag vet inte, säger Tuva. Och jag tvivlar på att någon människa kan ta reda på det.',
  '– Jag tror inte heller på någon gud, säger Radu. Men jag är också humanist. Vi ska tänka själva, värna allas lika värde och ta hand om världen tillsammans.',
  'En person i publiken undrar vem av dem som har rätt.',
  '– Det får var och en fundera på, säger bibliotekarien. I kväll försöker vi förstå.');
const KURS = TEXT('En vecka i juni (skriven för övningen)', 'Femton unga är på läger för humanistisk konfirmation. Första kvällen räcker Ismet upp handen.',
  '– Måste man vara ateist för att vara med?',
  '– Nej, säger ledaren Maud. Konfirmera betyder bekräfta. Här bekräftar ni inte en tro, utan att ni är på väg att bli vuxna.',
  '– Vad ska vi tycka, då? undrar Lova.',
  '– Det säger jag inte. Jag frågar hur ni vet det ni tror er veta. Och vad som händer med andra om ni har fel.',
  'På onsdagen diskuterar gruppen om man alltid måste hålla ett löfte. Ismet säger ja och Lova säger nej. När det är dags för mat är de fortfarande oense. Men Lova har strukit ett av sina skäl, för det höll inte.',
  'På lördagen kommer familjerna. Var och en håller ett kort tal om något viktigt. Ismet talar om sin farfar, Lova om havet.');
const BREV = TEXT('Två grannar skriver till varandra (skriven för övningen)', 'Abena är präst i en kristen kyrka. Holger är sekulär humanist.',
  '”Hej Holger! Du säger att livet inte har någon mening från början. Varför bryr du dig då så mycket om allt? Abena”',
  '”Hej Abena! En sång betyder inget förrän någon sjunger den. Så är det med livet också. Vi ger det mening genom det vi gör. Holger”',
  '”Men en sång har en kompositör! Någon ville att den skulle finnas, långt innan du sjöng. Så ser jag på livet. Abena”',
  '”Där skiljer vi oss åt. Men du bar mina flyttlådor hela lördagen, och jag vattnar dina tomater. Vi sjunger ganska lika. Holger”',
  '”Sant. Fast du sjunger falskt. Kaffe på söndag, efter gudstjänsten? Abena”');

const S1 = [
  V('En agnostiker menar att man inte vet, eller inte kan veta, om det finns någon gud. Vem i texten är agnostiker?', 'Tuva',
    [['Kenji','Är Kenji osäker, eller har Kenji ett svar på frågan?'],['Radu','Vad säger Radu att Radu tror om gud?']],
    ['Vem säger att frågan kanske inte går att besvara?','Jämför hur de tre börjar sina repliker.'],
    'Tuva vet inte och tvivlar på att någon kan veta. Kenji och Radu säger att de inte tror på någon gud. Det är ett annat svar.', BIB),
  V('Både Kenji och Radu säger att de inte tror på någon gud. Vad berättar Radu mer om?', 'Hur människor bör leva tillsammans',
    [['Varför andra människor tror på en gud','Säger Radu något om dem som tror?'],['Hur världen en gång har blivit till','Handlar Radus ord om början, eller om hur vi ska göra nu?']],
    ['Vad kommer efter ordet ”men” hos Radu?','Kenji svarar på en fråga. Vilken fråga till svarar Radu på?'],
    'Kenji berättar bara vad Kenji inte tror på. Radu säger också vad som är viktigt: tänka själv, lika värde och ansvar. Det gör humanismen till en livsåskådning.', BIB),
  T('Människan kan tänka logiskt, väga skäl och lära av fakta. Sekulära humanister litar mycket på den förmågan. Vad kallas den? Ordet börjar på för-.', 'förnuft', ['förnuftet','ett förnuft','förnunft','förnyft'],
    [['förstånd','Förstånd ligger nära. Vilket ord finns också i ”använd ditt sunda …”?'],['fördom','En fördom är att döma innan man vet. Vad kallas förmågan att tänka efter?']],
    ['Vad använder man när man prövar om ett skäl håller?','Ordet passar i uttrycket ”sunt …”.'],
    'Ordet är förnuft. I sekulär humanism är förnuft och vetenskap viktiga vägar till kunskap. Många troende använder också förnuftet, tillsammans med sin tro.', 'Tänk på förmågan att tänka logiskt. Hur slutar uttrycket ”sunt för…”?'),
  O('Föräldrarna till lilla Nala vill ha en namngivning hos humanisterna. En officiant är den som leder ceremonin. Ordna det som händer.', ['Officianten hälsar alla välkomna och säger Nalas namn högt.','Föräldrarna mejlar föreningen och får en officiant.','Föräldrarna och officianten väljer musik och en dikt.'], 'BCA',
    ['Vad måste finnas innan man kan planera tillsammans med officianten?','Vilken rad händer på själva festdagen?'],
    'Först får familjen en officiant (B). Sedan planerar de (C), och till sist hålls ceremonin (A). Innehållet väljer familjen till stor del själv.', 'Vem behövs för att planera? Och vad sker när gästerna är på plats?'),
  V('En livsåskådning är en helhetssyn på livet, människan och världen. Vem beskriver en livsåskådning?', 'Moa, som har tankar om rätt, fel och livets mening',
    [['Idris, som vet mycket om planeter, stjärnor och galaxer','Säger kunskap om stjärnor något om hur man bör leva?'],['Selma, som spelar schack varje dag och älskar det','Räcker ett intresse för att svara på vad som är rätt och fel?']],
    ['Vem svarar på flera stora frågor på en gång?','Pröva varje person: Säger det här något om hur man bör leva?'],
    'Moas tankar gäller hela livet. Kunskap och intressen kan vara en del av en livsåskådning, men de är inte en helhetssyn. Livsåskådningen kan vara religiös eller sekulär.'),
  V('Ett par gifter sig i en park. En vigselförrättare från föreningen Humanisterna leder vigseln. Ingen ber någon bön. Vad gäller?', 'Paret är gift enligt svensk lag.',
    [['Paret måste också gifta sig i kyrkan.','Vad är det som gör en vigsel giltig, platsen eller lagen?'],['Paret har haft en fest men är inte gift.','Vad får en vigselförrättare göra?']],
    ['Vad betyder det att någon är vigselförrättare?','Tänk på dem som gifter sig i kommunens stadshus. Behöver de också en kyrka?'],
    'Vigseln gäller, för en vigselförrättare har rätt att viga. I Sverige kan man gifta sig religiöst, borgerligt eller hos Humanisterna.'),
  N('Två sommarläger har humanistisk konfirmation. Det ena har 18 platser och det andra 15. 45 unga anmäler sig. Hur många får ingen plats?', 12,
    [[33,'Det är platserna tillsammans. Hur många fler är de som har anmält sig?'],[27,'Du har räknat med ett av lägren. Hur många platser finns det i det andra?'],[78,'Du har lagt ihop allt. Vad ska du jämföra med antalet platser?']],
    ['Hur många platser finns det sammanlagt?','Jämför platserna med dem som har anmält sig.'],
    '18 + 15 = 33 och 45 − 33 = 12. Konfirmera betyder bekräfta. Hos humanisterna bekräftar man inte en tro, utan att man är på väg att bli vuxen.'),
  V('Ebba är religiöst obunden. Det betyder att Ebba inte hör till någon religion. Vad vet vi säkert om Ebba?', 'Ebba är inte medlem i någon religiös grupp.',
    [['Ebba är helt säker på att gud inte finns.','Säger ordet obunden något om vad Ebba tror?'],['Ebba är med i en humanistisk förening.','Måste man gå med i något annat för att vara obunden?']],
    ['Vad handlar ordet obunden om: tankar eller medlemskap?','Man kan vara obunden och ändå undra, tro eller tvivla. Vad är då säkert?'],
    'Obunden säger att Ebba inte hör till en religion. Ebba kan vara ateist eller agnostiker, eller tro på något på sitt eget sätt. Vill man veta får man fråga.'),
  V('Ett badhus släpper bara in den som talar svenska. En sekulär humanist protesterar. Vilket skäl passar bäst med humanismen?', 'Alla människor är lika mycket värda.',
    [['Badet får in mer pengar med fler gäster.','Handlar skälet om människor eller om pengar?'],['Gud har skapat alla och älskar alla.','Vilken sorts livsåskådning bygger på det skälet?']],
    ['Vad är viktigast för en humanist: människan, pengarna eller en gud?','Tänk på FN:s förklaring om mänskliga rättigheter.'],
    'Många humanister stöder sig på FN:s förklaring från 1948 om allas lika värde. En kristen kan också protestera, men med Gud som skäl.')
];
const S2 = [
  V('Lova undrar vad gruppen ska tycka. Varför vill Maud inte svara på det?', 'De unga ska pröva sina egna skäl.',
    [['Maud har själv inga åsikter i frågorna.','Säger Maud något om vad Maud själv tycker?'],['Alla skäl är lika bra, vad man än säger.','Vad hände med ett av Lovas skäl på onsdagen?']],
    ['Vilka två frågor ställer Maud i stället?','Vad måste man göra för att kunna svara på Mauds frågor?'],
    'Maud frågar hur de vet och vad som händer med andra. Då måste var och en tänka efter. Det egna, kritiska tänkandet är viktigt i sekulär humanism.', KURS),
  V('Ismet och Lova är oense hela onsdagen. Vad visar ändå att samtalet gav något?', 'Lova upptäckte att ett skäl inte höll.',
    [['Ismet fick till slut med sig hela gruppen.','Står det att gruppen valde sida?'],['Lova gick med på att löften alltid gäller.','Är de överens när det är dags för mat?']],
    ['Vad har ändrats mellan början och slutet av samtalet?','Man kan byta ut ett skäl utan att byta åsikt. Vem gör det?'],
    'Lova tycker fortfarande nej men har strukit ett svagt skäl. Ett samtal kan göra tankarna bättre även om ingen vinner.', KURS),
  V('Dragan säger: ”Ingen kan veta säkert om det finns en gud. Men jag tror inte att det gör det.” Dragan kallar sig både agnostiker och ateist. Hur går det ihop?', 'Orden svarar på två olika frågor.',
    [['Orden betyder egentligen samma sak.','Vilket av orden handlar om vad man kan veta?'],['Dragan har ännu inte bestämt sig för ett ord.','Låter Dragan osäker på vad Dragan själv tror?']],
    ['Vilken mening handlar om att veta, och vilken handlar om att tro?','Sätt ett av orden på varje mening som Dragan säger.'],
    'Agnostiker handlar om vad man kan veta. Ateist handlar om vad man tror. Därför kan en person vara båda. En troende kan också säga att tro inte är att veta.'),
  V('Tabellen visar var många söker vägledning om rätt och fel. En ruta är tom. Vad passar bäst där?', 'fakta, samtal och omtanke',
    [['heliga texter och bön','Vilka av raderna i tabellen har redan det svaret?'],['order från en ledare','Hur går det ihop med att tänka själv och pröva skäl?']],
    ['Vad litar en sekulär humanist på när en gud inte är med?','Humanister lyfter fram förnuft och ansvar för andra. Vilket svar har båda delarna?'],
    'Sekulära humanister prövar sig fram med fakta, samtal och hänsyn till andra. Många troende gör också det, tillsammans med sina heliga texter.',
    TABELL('Vägledning om rätt och fel', ['Synsätt','Många söker i'], [['kristendom','Bibeln, bön'],['islam','Koranen, bön'],['sekulär humanism','?']])),
  V('För över 2 000 år sedan fanns i Indien en riktning som kallas charvaka. Dess tänkare litade på sina sinnen och trodde inte på gudar. Vilken uppfattning talar det emot?', 'Att tankar utan gud är nya och kommer från Europa',
    [['Att religioner har varit viktiga länge i Indien','Kan det finnas troende och icke-troende i samma land?'],['Att människor i samma land kan tänka helt olika','Är exemplet ett stöd för det, eller talar det emot?']],
    ['När och var fanns charvaka?','Leta efter en uppfattning som blir fel om uppgifterna i frågan stämmer.'],
    'Charvaka är gammal och kommer från Asien. Tankar utan gudar har alltså funnits på flera håll. Samtidigt levde många religiösa riktningar i samma område.'),
  O('En grupp vill pröva påståendet ”en helg utan skärm gör alla gladare” med hjälp av förnuftet. Ordna stegen.', ['De ändrar sin slutsats när en ny studie visar något annat.','De letar efter fakta om det de har bestämt att ”gladare” betyder.','De bestämmer vad ordet ”gladare” ska betyda.','De drar en första slutsats av sina fakta.'], 'CBDA',
    ['Vad behöver man veta innan man letar fakta?','En slutsats kan inte ändras innan den finns.'],
    'De bestämmer vad ordet betyder (C), letar fakta (B), drar en slutsats (D) och ändrar den (A). I sekulär humanism är det en styrka att byta åsikt när nya fakta kommer.', 'Vad måste vara klart före varje steg? Kan man ändra något som inte finns än?'),
  N('En stad hade 150 vigslar på ett år (skrivet för övningen). 40 procent var i kyrkan och 48 procent var borgerliga. Resten hade en humanistisk vigselförrättare. Hur många vigslar var det?', 18,
    [[12,'Det är procenten som är kvar. Hur många vigslar är 12 procent av 150?'],[60,'Det är vigslarna i kyrkan. Vilka frågas det efter?'],[132,'Det är vigslarna i kyrkan och de borgerliga. Hur många är kvar?']],
    ['Hur många procent är kvar när kyrkan och de borgerliga är borta?','Räkna ut 1 procent av 150 först.'],
    '100 − 40 − 48 = 12 procent. 1 procent av 150 är 1,5, och 12 · 1,5 = 18. En vigsel kan alltså vara religiös, borgerlig eller humanistisk.'),
  V('En kritiker säger till en sekulär humanist: ”Om människor själva avgör vad som är rätt kan de ju välja något grymt.” Vilket svar passar en humanist?', '”Därför behövs rättigheter som skyddar alla.”',
    [['”Det som de flesta väljer är alltid rätt.”','Vad händer med en liten grupp om de flesta vill göra den illa?'],['”Därför behövs bud från en högre makt.”','Vem skulle ge ett sådant svar, en humanist eller en troende?']],
    ['Vad kan hindra en grupp från att bestämma något grymt?','Svaret ska möta kritiken och samtidigt gå ihop med tanken om allas lika värde.'],
    'Humanister kan hänvisa till mänskliga rättigheter, som gäller även när många vill annat. Kritiken är viktig, och frågan om vad moral bygger på diskuteras än i dag.'),
  V('En sekulär stat håller inte på någon religion. Vad betyder det för den som är troende?', 'Man får utöva sin tro, men staten väljer ingen sida.',
    [['Man får be hemma, men inte tillsammans med andra.','Är det staten eller människorna som ska vara utan religion?'],['Man får arbeta för staten om man lämnar sin religion.','Kan staten vara neutral fast de anställda tror på olika saker?']],
    ['Vem är det som är sekulär: staten eller invånarna?','Tänk på hur staten behandlar två olika religioner, och dem utan religion.'],
    'Ordet sekulär beskriver här staten, inte människorna. En sekulär stat är inte emot religion. Den ska behandla troende och icke-troende lika.')
];
const S3 = [
  V('Vad är Abena och Holger egentligen oense om?', 'Om meningen finns före oss eller skapas av oss',
    [['Om livet över huvud taget kan ha någon mening','Säger någon av dem att livet är utan mening?'],['Om det är viktigt att hjälpa sina grannar','Vad gör de för varandra?']],
    ['Var kommer meningen ifrån, enligt var och en?','Stryk det som de är överens om. Vad blir kvar?'],
    'Holger menar att människor ger livet mening. Abena menar att någon har velat det från början. Båda ser livet som meningsfullt, men källan är olika.', BREV),
  V('Holger jämför livet med en sång. Vad gör Abena med den bilden?', 'Vänder den så att den talar för en skapare',
    [['Säger att sånger och liv inte går att jämföra','Fortsätter Abena att tala om sången?'],['Håller med om att sången saknar upphovsman','Vem lägger till en kompositör?']],
    ['Vad lägger Abena till i bilden?','En kompositör gör en sång. Vem motsvarar kompositören när bilden handlar om livet?'],
    'Abena godtar jämförelsen men pekar på kompositören. En och samma bild kan alltså stödja två synsätt. En bild förklarar en tanke men bevisar den inte.', BREV),
  V('En elev har skrivit: ”Humanister tror att vetenskapen har svar på allt.” Vilken ändring gör meningen mest rättvis?', '”Många humanister litar på vetenskapen men behöver också samtal om rätt och fel.”',
    [['”Många humanister litar på vetenskapen, och därför behöver de aldrig ändra sig i någon fråga.”','Vad gör forskare när nya fakta kommer?'],['”Många humanister litar bara på sådant som de själva har mätt och räknat.”','Kan man mäta att alla har lika värde?']],
    ['Vilka frågor kan vetenskapen svara på, och vilka kan den inte avgöra ensam?','Skulle en humanist känna igen sig i meningen? Pröva varje svar.'],
    'Vetenskapen kan visa hur världen fungerar. Men frågan om vad som är rätt kräver också värderingar och samtal. En rättvis beskrivning ska gå att känna igen sig i. Ordet ”många” visar att humanister tänker olika.'),
  V('Tabellen jämför kristendom och sekulär humanism. Vilken rad är det vanligaste skälet till att humanism inte brukar kallas religion?', 'raden om högre makt',
    [['raden om ceremonier','Är svaren på den raden olika?'],['raden om värderingar','Skiljer sig de två åt på den raden?']],
    ['På vilken rad är svaren olika?','Det som är lika kan inte förklara skillnaden.'],
    'Båda har värderingar och ceremonier, men humanismen har ingen gud. Gränsen är ändå inte självklar. En del buddhister talar inte heller om någon gud, och buddhism brukar kallas religion.',
    TABELL('Vad finns med?', ['','Kristendom','Humanism'], [['värderingar','ja','ja'],['ceremonier','ja','ja'],['högre makt','ja','nej']])),
  V('Två sekulära humanister är med i samma förening. Petra vill att föreningen debatterar religiösa idéer. Olu vill att den samarbetar med kyrkor och moskéer om läxhjälp. Vad visar det?', 'Samma värderingar kan leda till olika sätt att arbeta.',
    [['Den som samarbetar med en kyrka är inte humanist.','Måste man dela någons tro för att hjälpas åt med läxor?'],['De två är oense om att alla är lika mycket värda.','Handlar deras olika förslag om människors värde?']],
    ['Är de oense om målet eller om vägen dit?','Tänk på troende i samma församling. Vill de alltid göra samma saker?'],
    'Debatt och samarbete är två vägar, och båda går ihop med humanismen. Det finns variation inom sekulära livsåskådningar, precis som inom religioner.'),
  N('En förening höll 30 humanistiska ceremonier år 2023 och 48 år 2026 (skrivet för övningen). Med hur många procent ökade antalet?', 60,
    [[18,'Det är ökningen i antal. Hur stor del är den av 30?'],[160,'Det är hela antalet 2026 jämfört med 2023. Hur stor är bara ökningen?'],[37.5,'Du har jämfört med 48. Vilket år ska man utgå från?'],[38,'Du har nog jämfört med 48. Vilket år ska man utgå från?']],
    ['Hur många fler ceremonier blev det?','Jämför ökningen med antalet från början, alltså 2023.'],
    '48 − 30 = 18, och 18 / 30 = 0,6 = 60 procent. Men talet säger inte att det finns fler humanister. Också den som inte är med i föreningen kan beställa en ceremoni.'),
  O('Fyra repliker ur ett samtal om förnuftet har blandats. Ordna dem så att varje replik svarar på den förra.', ['– Men varför är kloka människor då så ofta oense?','– Så det räcker inte att tänka ensam. Man behöver andra också.','– Vi kan använda vårt förnuft för att komma fram till vad som är rätt.','– För att de har varit med om olika saker och ser olika delar av en fråga.'], 'CADB',
    ['Vilken replik kan stå först, utan att någon har sagt något före?','En replik börjar med ”för att”. Vilken fråga svarar den på?'],
    'Först kommer påståendet (C), sedan en invändning (A), ett svar (D) och en slutsats (B). Invändningen gör tanken bättre: förnuftet behöver samtal.', 'Vilken replik är en fråga? Vad måste ha sagts innan man säger ”men”?'),
  V('En vän säger till agnostikern Samira: ”Du vågar bara inte bestämma dig.” Vilket svar visar bäst att agnosticism är en egen uppfattning?', '”Jag har bestämt mig: det går inte att veta.”',
    [['”Jag väntar tills någon övertygar mig.”','Är det en uppfattning, eller ett sätt att skjuta upp svaret?'],['”Jag tror på Gud men säger inte det högt.”','Är den som tror men är tyst en agnostiker?']],
    ['Vilket svar säger emot att Samira inte har tagit ställning?','En agnostiker har en tanke om vad människor kan veta. Var finns den tanken?'],
    'Samira har ett tydligt svar på frågan om vad vi kan veta. En del agnostiker är osäkra och söker vidare. Det är också ett sätt att vara agnostiker.'),
  V('FN:s förklaring från 1948 säger att alla har lika värde. Den nämner ingen gud. De som skrev den hade olika tro eller ingen. Vad vann man troligen på att inte nämna någon gud?', 'Fler kunde stå bakom texten, var och en av sina egna skäl.',
    [['Länderna slapp följa det som stod i texten.','Hur skulle orden om en gud påverka om ett land följer texten?'],['Texten visade att religioner har fel om människovärdet.','Säger texten något alls om religioner som har fel?']],
    ['Vilka skulle kanske säga nej till en text om en viss gud?','En troende och en humanist kan vara överens om vad som är rätt men inte om varför. Hur löser man det?'],
    'En kristen, en muslim och en humanist kan alla försvara människovärdet men med olika skäl. Texten håller sig till det gemensamma. Den ger också rätt till tanke-, samvets- och religionsfrihet.')
];

omrade({ arskurs:9, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak9-sekulara-livsaskadningar', spar:1, uppgift:S1[0] }, { del:'religion-ak9-sekulara-livsaskadningar', spar:1, uppgift:S1[7] },
    { del:'religion-ak9-sekulara-livsaskadningar', spar:2, uppgift:S2[2] }, { del:'religion-ak9-sekulara-livsaskadningar', spar:2, uppgift:S2[8] },
    { del:'religion-ak9-sekulara-livsaskadningar', spar:3, uppgift:S3[2] }, { del:'religion-ak9-sekulara-livsaskadningar', spar:3, uppgift:S3[4] }
  ],
  delar:{
    'religion-ak9-sekulara-livsaskadningar': {
      titel:'Sekulära livsåskådningar',
      forklaring:[
        'En [[livsåskådning]] är en helhetssyn på livet, människan och världen. Den svarar på frågor om vad som är viktigt, rätt och meningsfullt. Religioner är livsåskådningar. Det finns också [[sekulära|sekulär]] livsåskådningar, alltså sådana utan religion.',
        'En [[ateist]] tror inte att det finns någon gud. En [[agnostiker]] menar att man inte vet, eller inte kan veta. Orden svarar bara på frågan om gud. De säger inte hur personen vill leva. Den som är [[religiöst obunden]] hör inte till någon religion, men kan tro, tvivla eller undra.',
        '[[Sekulär humanism]] är en hel livsåskådning. Människan står i centrum. [[Förnuft]] och vetenskap hjälper oss att förstå världen. Vi har ansvar för varandra, och alla har lika värde. Många humanister hänvisar till FN och de [[mänskliga rättigheterna|mänskliga rättigheter]].',
        'Humanister kan ha en [[ceremoni]] vid viktiga händelser, till exempel namngivning, konfirmation och vigsel. Humanister tycker olika om mycket, precis som troende. Vill du veta vad en person tänker är det bäst att fråga.'
      ],
      exempel:{ titel:'Exempel: Jämför två ceremonier', steg:[
        'Alba döps i en kyrka. Bruno får sitt namn på en humanistisk fest i en trädgård.',
        'Vad är lika? Familj och vänner samlas, och barnet hälsas välkommet.',
        'Vad är olika? Prästen ber och döper i Guds namn. Hos Bruno läser en vän en dikt om att växa upp.',
        'Varför? I dopet är relationen till Gud viktig. På namnfesten är det människorna runt barnet som står i centrum.',
        'Slutsats: Ceremonierna fyller delvis samma behov, men de bygger på olika livsåskådningar.'] },
      ord:{ 'livsåskådning':'En helhetssyn på livet, människan och världen.', 'sekulär':'Icke-religiös.', 'ateist':'En person som inte tror att det finns någon gud.', 'ateism':'Att inte tro att det finns någon gud.', 'agnostiker':'En person som menar att man inte vet, eller inte kan veta, om det finns någon gud.', 'agnosticism':'Tanken att man inte vet, eller inte kan veta, om det finns någon gud.',
        'religiöst obunden':'Den som inte hör till någon religion.', 'sekulär humanism':'En livsåskådning utan gud där människan, förnuftet och ansvaret för andra står i centrum.', 'humanist':'Här: en person som har sekulär humanism som livsåskådning.', 'förnuft':'Förmågan att tänka logiskt och väga skäl.', 'mänskliga rättigheter':'Rättigheter som gäller alla människor.',
        'ceremoni':'En högtidlig handling, till exempel en vigsel.', 'officiant':'Den som leder en ceremoni.', 'vigselförrättare':'Den som har rätt att viga ett par.', 'borgerlig':'Här: utan religion, ofta ordnad av kommunen.', 'trossamfund':'En grupp med gemensam tro, till exempel en kyrka.', 'värdering':'En tanke om vad som är viktigt eller rätt.', 'konfirmation':'Betyder bekräftelse. En kurs med avslutning som finns i kyrkor och hos humanister.' },
      antal:8, spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'En insändare i en påhittad tidning säger: ”Den som inte är religiös saknar livsåskådning.” Skriv ett svar som förklarar varför det inte stämmer. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad en livsåskådning är.','Jag förklarar skillnaden mellan att vara ateist och att vara sekulär humanist.','Jag skriver sakligt och respektfullt om både troende och icke-troende.','Jag har skrivit 6–8 meningar.'],
        exempel:'En livsåskådning är … Den kan vara religiös, men den kan också …',
        modell:{
          1:'Det stämmer inte att alla utan religion saknar livsåskådning. En livsåskådning är en helhetssyn på livet. Den handlar om vad som är viktigt och rätt. En ateist tror inte på någon gud. En sekulär humanist har fler tankar, till exempel att alla är lika mycket värda. Därför är sekulär humanism en livsåskådning.',
          2:'Insändaren blandar ihop religion och livsåskådning. En livsåskådning är en helhetssyn på livet, människan och världen. Religioner är livsåskådningar, men det finns sekulära också. Ordet ateist säger bara att en person inte tror på någon gud. Sekulär humanism säger mer: vi ska använda förnuftet och ta ansvar för varandra. En humanist kan alltså svara på frågor om rätt, fel och mening. Det kan en kristen eller en buddhist också göra, men med andra skäl.',
          3:'Insändaren har en poäng, för alla som är religiöst obundna har inte en färdig livsåskådning. Men påståendet gäller långt ifrån alla. En livsåskådning är en helhetssyn på vad som är sant, rätt och meningsfullt. Ateism räcker inte, för den svarar bara på frågan om det finns en gud. Sekulär humanism bygger vidare med förnuft, lika värde och ansvar för andra. Den har dessutom ceremonier, till exempel för namngivning och vigsel. Skillnaden mot en religion är alltså inte att något fattas. Skillnaden är att svaren söks hos människor i stället för hos en gud.' } }
    }
  }
});
})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 9: Religion och samhälle. Fakta och lagtext kontrollerade 2026-12-25. */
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

const VECKA = TEXT('En vecka i Näset (skriven för övningen)', 'Harpreet är uppvuxen som sikh men känner sig nu som kristen. På måndagen går Harpreet med i en församling.',
  'På onsdagen ber Mariam tillsammans med några grannar i parken. De ber i tio minuter och går sedan hem.',
  'Nils tror inte på någon gud. På fredagen är Nils på ett bröllop i en kyrka. När de andra ber sitter Nils tyst och tittar på fönstren.',
  'Ingen av dem behöver förklara sig för kommunen eller polisen.');
const POP = TEXT('Tre inlägg om samma regel (skriven för övningen)', 'En påhittad religiös förening säger att medlemmarna inte bör lyssna på popmusik. Tre personer skriver till lokaltidningen.',
  'Vidar: ”Regeln är märklig. Musik ger glädje och skadar ingen. Jag vill att ledarna förklarar hur de tänker.”',
  'Rebecka: ”Jag är medlem sedan tjugo år, och min tro betyder mycket för mig. Men jag tycker också att regeln ska bort. Vi har diskuterat den på våra möten i två år. Vidar verkar tro att alla hos oss tycker lika.”',
  'Det tredje inlägget hotar alla som går till föreningen. Tidningen tar bort det efter några minuter och kontaktar polisen.',
  'De andra två inläggen står kvar. Veckan efter svarar föreningens ledare. De behåller regeln men bjuder in Vidar till ett öppet möte.');
const TALVIA = TEXT('Omröstning i Talvia (skriven för övningen)', 'I det påhittade landet Talvia finns ett förslag till en ny lag. Den ska förbjuda att man hånar det som är heligt för någon. Tre invånare debatterar.',
  'Josef, präst: ”Jag säger ja. När någon hånar det jag ber till träffar det mig som människa. Respekt gör det möjligt att leva nära varandra.”',
  'Zeynep, muslim och författare: ”Jag säger nej. Vem ska avgöra vad som är hån? I dag är det en elak bild. I morgon är det kanske min roman.”',
  'Ingrid, ateist: ”Jag säger också nej. Men Josef har rätt i en sak. Att något är tillåtet betyder inte att det är klokt. Jag kan låta bli att håna, utan att en lag tvingar mig.”',
  'Omröstningen är på torsdag.');

const R1 = [
  V('Religionsfrihet är också frihet från religion. Det kallas negativ religionsfrihet. Vem i texten använder den?', 'Nils',
    [['Mariam','Avstår Mariam från religion, eller utövar Mariam sin tro?'],['Harpreet','Lämnar Harpreet all religion, eller byter Harpreet till en annan?']],
    ['Vem låter bli att vara med på något religiöst?','Se vad var och en gör när det är dags att be.'],
    'Nils är gäst men ber inte. Det är frihet från religion. Harpreet använder rätten att byta, och Mariam använder rätten att utöva sin tro.', VECKA),
  V('Någon säger till Mariam: ”Man får väl inte be här?” Vad gäller om bönen i parken?', 'Man får utöva sin tro ute och med andra.',
    [['Man får bara utöva sin tro i eget hem.','Var ber Mariam, och hur slutar det?'],['Man får be ute om kommunen delar ens tro.','Får en kommun hålla på en viss religion?']],
    ['Gäller religionsfriheten bara tankar, eller också det man gör?','Religionsfriheten gäller ensam eller tillsammans med andra. Vad säger det om parken?'],
    'Man har rätt att utöva sin tro ensam eller tillsammans med andra, privat eller offentligt. Vanliga regler om buller och trafik gäller förstås för alla.', VECKA),
  V('Religionskritik riktas mot idéer, regler och makt. Vad är religionskritik?', 'En artikel säger att en helig text har en orättvis regel om arv.',
    [['Ett inlägg hotar alla i staden som hör till en viss religion.','Är det en idé eller är det människor som drabbas?'],['En affisch uppmanar till våld mot dem som går i ett tempel.','Granskar affischen en regel, eller vill den skada någon?']],
    ['Vad riktas varje exempel mot: en regel eller människor?','Leta efter det exempel där ingen människa hotas.'],
    'Artikeln granskar en regel. Det får man göra, även om någon blir ledsen. Hot och uppmaningar till våld mot en religiös grupp kan däremot vara brott.'),
  T('En hyresvärd säger nej till Arvid, bara för att Arvid är ateist. Det är förbjudet i lag att behandla någon sämre av ett sådant skäl. Vad kallas det? Ordet börjar på dis-.', 'diskriminering', ['diskriminera','diskriminerad','diskriminering av ateister','diskreminering','diskrimenering','diskriminerring'],
    [['diskussion','En diskussion är ett samtal. Vad kallas det att behandla någon sämre?'],['kritik','Kritik är att granska och säga emot. Vad kallas det när någon blir nekad en bostad?']],
    ['Får Arvid samma chans som andra?','Ordet används också när någon behandlas sämre för sitt kön eller sin ålder.'],
    'Det är diskriminering. Lagen skyddar den som har en religion och den som inte tror på någon gud. Arvid kan få hjälp av Diskrimineringsombudsmannen eller en antidiskrimineringsbyrå.', 'Arvid behandlas sämre än andra. Vilket ord på dis- beskriver det?'),
  V('En kommun lånar ut en lokal. På blanketten måste alla skriva vilken religion de har. Regeringsformen är en av Sveriges grundlagar. Vad säger den om en sådan fråga?', 'Kommunen får inte tvinga någon att svara på den.',
    [['Kommunen får kräva svar om alla får samma fråga.','Blir ett tvång tillåtet för att det gäller alla?'],['Kommunen får kräva svar av den som är troende.','Varför skulle en troende ha mindre skydd än andra?']],
    ['Behöver kommunen veta detta för att låna ut lokalen?','Grundlagen skyddar mot tvång från staten och kommunerna. Vad tvingas man till här?'],
    'Enligt regeringsformen får det allmänna, alltså stat och kommun, inte tvinga någon att berätta om sin religion. Man får berätta om man själv vill.'),
  O('Någon har spridit ett hatiskt inlägg om en religiös grupp. Ordna det som händer.', ['Domstolen avgör om inlägget är ett brott.','Noomi ser inlägget och visar det för en vuxen.','Åklagaren läser polisens utredning och bestämmer att det blir rättegång.','Tillsammans gör de en anmälan, och polisen utreder.'], 'BDCA',
    ['Vad måste hända innan polisen vet om inlägget?','Vem kommer sist: polisen, åklagaren eller domstolen?'],
    'Noomi berättar (B), de anmäler (D), åklagaren beslutar om rättegång (C) och domstolen dömer (A). Man behöver inte veta säkert att det är ett brott för att anmäla.', 'Vem gör vad efter en anmälan? Kan en domstol döma innan någon har utrett?'),
  V('En församling vill gå i tåg längs en trafikerad gata. Polisen kräver tillstånd, precis som för ett karnevalståg. Bryter det mot religionsfriheten?', 'Nej, trafikreglerna är lika för alla tåg.',
    [['Ja, religiösa tåg får aldrig begränsas.','Vad kan hända i trafiken om inga regler gällde?'],['Nej, tro får bara utövas inomhus.','Säger polisen nej till tåget, eller vill polisen planera det?']],
    ['Behandlas församlingen annorlunda än karnevalen?','Vad är syftet med regeln: att stoppa en religion eller att skydda människor?'],
    'Polisen frågar inte efter tron utan efter säkerheten. Man får utöva sin religion ute, men vanliga regler gäller. Hade bara en religion nekats tillstånd vore det en annan sak.'),
  N('Europakonventionen skyddar bland annat religionsfriheten. Den skrevs 1950 och blev svensk lag den 1 januari 1995. Hur många år senare var det?', 45,
    [[55,'Pröva: 1950 plus 55. Vilket år blir det?'],[35,'Pröva: 1950 plus 35. Räcker det till 1995?'],[95,'Du har tagit de två sista siffrorna. Vilket år ska du räkna från?']],
    ['Hur många år är det från 1950 till 1990?','Räkna först till 1990 och sedan till 1995.'],
    '1995 − 1950 = 45. Sverige hade lovat att följa konventionen redan på 1950-talet. När den blev lag kunde svenska domstolar använda den direkt.'),
  V('En komiker skämtar om himlen. Frida är kristen och blir sårad. Vad kan Frida göra?', 'Säga emot och förklara varför skämtet var dåligt.',
    [['Kräva att komikern straffas för att skämtet sårade.','Är det ett brott att driva med en religiös idé?'],['Låta bli att klaga, eftersom skämtet är tillåtet.','Vem har yttrandefrihet, bara komikern?']],
    ['Vilka har rätt att säga vad de tycker?','Skämtet är tillåtet. Vad är också tillåtet?'],
    'Yttrandefriheten gäller åt båda hållen. Komikern får skämta om en idé, och Frida får kritisera skämtet. Hade komikern hotat kristna vore det en annan sak.')
];
const R2 = [
  V('Läs texten. Hur svarar föreningens ledare på kritiken?', 'De behåller sin regel men bjuder in till samtal.',
    [['De tar bort regeln, för två personer är emot den.','Vad står det att ledarna gör med regeln?'],['De ber tidningen att ta bort det som Vidar skrev.','Vilka inlägg står kvar? Vem tog bort det tredje?']],
    ['Vad händer veckan efter?','Läs den sista meningen. Vilka två saker gör ledarna?'],
    'Ledarna har också yttrandefrihet. De behöver inte hålla med Vidar. Men de möter kritiken med ett samtal. Det tredje inlägget var ett hot, och därför kontaktade tidningen polisen.', POP),
  V('Vad visar Rebeckas inlägg om religionskritik?', 'Den kan komma från någon som själv är troende.',
    [['Den gör att en person slutar att tro.','Vad skriver Rebecka om sin egen tro?'],['Den är viktigast för den som står utanför.','Hur länge har medlemmarna själva diskuterat regeln?']],
    ['Vem är Rebecka i förhållande till föreningen?','Jämför Rebeckas åsikt om regeln med Rebeckas känsla för sin tro.'],
    'Rebecka är troende och vill ändra en regel. Inom alla religioner finns människor som diskuterar hur traditionen ska förstås. Kritik är alltså inte samma sak som att vara emot religion.', POP),
  V('Positiv religionsfrihet är frihet till religion. Negativ religionsfrihet är frihet från religion. Ett sjukhus har ett stilla rum. Vilken regel ger både och?', 'Alla får be eller vila där, och ingen måste gå dit.',
    [['Alla i personalen samlas där till en bön på morgonen.','Vad händer med den som inte vill be?'],['Ingen får be där, för då kan någon annan känna sig störd.','Vad händer med den som vill be?']],
    ['Vad händer med den som vill be, och med den som inte vill?','Pröva varje regel på båda två. Vilken fungerar?'],
    'Den troende kan utöva sin tro, och den andra slipper. Friheterna går ofta att förena om något är öppet men frivilligt.'),
  T('Att håna Gud eller det som är heligt har varit ett brott i Sverige. Så är det i en del länder än i dag. Vad kallas sådant hån? Ordet börjar på hä-.', 'hädelse', ['hädelser','häda','hädandet','hedelse','hädels'],
    [['hets','Hets riktas mot människor. Vad kallas det när hånet riktas mot det heliga?'],['häxeri','Häxeri handlade om påstådd trolldom. Vad kallas det att håna Gud?']],
    ['Är det en människa eller något heligt som hånas?','Verbet är ”att häda”. Hur slutar substantivet?'],
    'Ordet är hädelse. Riksdagen beslutade 1970 att ta bort det sista svenska förbudet av det slaget. I dag skyddar lagen människor mot hot, inte heliga ting mot hån.', 'Ordet handlar om att håna det heliga. Vad blir verbet ”häda” som substantiv?'),
  N('En tidning fick 360 kommentarer om religion på en månad (skrivet för övningen). 5 procent togs bort för att de hotade människor. Hur många kommentarer fick vara kvar?', 342,
    [[18,'Det är de som togs bort. Hur många blev kvar?'],[355,'Du har dragit bort 5 kommentarer. Hur många är 5 procent av 360?'],[324,'Du har dragit bort 10 procent. Hur mycket är hälften av det?']],
    ['Hur många kommentarer är 10 procent av 360?','Hälften av 10 procent är 5 procent. Vad ska du sedan göra med det talet?'],
    '10 procent är 36, så 5 procent är 18. 360 − 18 = 342. Kommentarerna kan ha varit arga eller kritiska och ändå tillåtna.'),
  V('Ett inlägg säger att en religions tankar om livet efter detta är ologiska. Många troende blir arga och anmäler. Vad ska en domstol titta på?', 'Om inlägget hotar människor eller visar förakt för dem',
    [['Om många läsare har blivit ledsna av inlägget','Vad skulle hända med all kritik om det räckte att någon blev ledsen?'],['Om det som står om religionens tankar är sant','Kan en domstol avgöra vad som händer efter döden?']],
    ['Vad är det som gör hets mot folkgrupp till ett brott?','Skilj på idén i inlägget och de människor som delar den.'],
    'Lagen handlar om att sprida hot, uppmaningar till våld eller missaktning, alltså förakt, mot en grupp. Att kalla en tanke ologisk är kritik av en idé.'),
  O('Religionsfriheten i Sverige har vuxit fram i flera steg. Ordna från minst frihet till störst.', ['Man får lämna statens kyrka, men måste gå med i ett annat godkänt samfund.','Man får stå utanför alla religioner, och staten har inte längre någon egen kyrka.','Staten straffar den som ordnar egna gudstjänster hemma.','Man får lämna statens kyrka utan att gå med i något annat, men kyrkan är fortfarande statens.'], 'CADB',
    ['I vilken rad får man minst bestämma själv?','Jämför raderna om att lämna kyrkan. Vilket villkor försvinner?'],
    'Först kom straff (C) och sedan byte med villkor, från 1860 (A). Efter lagen från 1951 fick man lämna fritt (D). År 2000 skildes kyrkan från staten (B). Friheten till religion och från religion växte tillsammans.', 'Vem bestämmer i varje rad: staten eller personen? Vilket villkor finns kvar?'),
  V('En kyrka söker en präst och kräver att personen är kristen. En simhall söker en badvakt och kräver samma sak. Varför bedöms kraven olika?', 'Tron behövs i prästens arbete men inte i badvaktens.',
    [['Kyrkan är äldre än simhallen och får därför fler rättigheter.','Beror lagen på hur gammal arbetsgivaren är?'],['Simhallen får välja, men kyrkan måste anställa vem som helst.','Vad gör en präst en vanlig söndag?']],
    ['Vad ska de två göra på jobbet?','Fråga dig för varje jobb: Går arbetet att göra utan just den tron?'],
    'Ett krav på tro kan vara tillåtet när det verkligen behövs för arbetet. För badvakten är det simkunnighet som räknas. Där är kravet diskriminering.'),
  V('Kritik av en religion kan såra. Ändå är den tillåten i Sverige. Vilket är det starkaste argumentet för det?', 'Idéer och makt behöver kunna granskas, även religiösa.',
    [['Den som kritiserar en religion vet oftast mer än de troende.','Är det kunskapen som avgör om man får säga något?'],['Den som är troende bryr sig sällan om vad andra säger.','Stämmer det med att kritiken kan såra?']],
    ['Vad skulle hända i en demokrati om vissa idéer aldrig fick ifrågasättas?','Välj ett skäl som gäller för både religiösa och politiska idéer.'],
    'I en demokrati ska alla idéer kunna prövas. Den som är emot vissa sorters kritik kan svara att hån skapar avstånd mellan människor. Båda skälen finns i debatten.')
];
const R3 = [
  V('Vad är Zeyneps viktigaste invändning mot lagen?', 'Det är oklart vem som bestämmer vad hån är.',
    [['Det finns inget som är heligt för människor.','Säger Zeynep något om vad som är heligt eller inte?'],['Det är bara präster som har nytta av lagen.','Talar Zeynep om vem som tjänar på lagen, eller om hur den tolkas?']],
    ['Vilken fråga ställer Zeynep?','Jämför exemplet i dag med exemplet i morgon. Vad är det Zeynep oroar sig för?'],
    'Ordet hån kan tolkas mycket brett. En lag som ska skydda troende kan då också stoppa en roman. Zeynep är själv troende och kan ändå drabbas.', TALVIA),
  V('Läs texten. Ingrid röstar nej men ger Josef rätt i en sak. Vad är de överens om?', 'Att det är bra att visa hänsyn till andra',
    [['Att det behövs en lag för att stoppa hån','Hur röstar Ingrid?'],['Att hån inte kan såra den som är troende','Vad säger Josef om hur hån känns?']],
    ['Vad vill både Josef och Ingrid att människor ska göra?','Skilj på målet och vägen dit. Vad är de oense om?'],
    'Båda tycker att hänsyn är viktigt. Josef vill att en lag skyddar det som är heligt. Ingrid vill att var och en väljer själv. Man kan alltså dela ett mål och ändå rösta olika.', TALVIA),
  V('Ett kök kräver att allt hår är täckt, för hygienens skull. Kocken Gurdeep är sikh och bär turban. En regel får begränsa religionsfriheten bara så mycket som behövs. Vilken lösning följer den tanken?', 'En ren turban godtas som skydd för håret.',
    [['Turban förbjuds i köket, för regler är regler.','Vad är regelns syfte? Uppfyller turbanen det?'],['Gurdeep slipper täcka håret, för tron går först.','Vad händer med hygienen då?']],
    ['Varför finns regeln om hår?','Leta efter en lösning som klarar både syftet och friheten.'],
    'Syftet är att hår inte ska hamna i maten, och det klarar en ren turban. När två intressen möts letar man efter den lösning som begränsar minst.'),
  V('Hets mot folkgrupp gäller uttalanden som sprids och som hotar eller visar förakt för en grupp. Titta på tabellen. Vilket fall kan vara det brottet?', 'fall B',
    [['fall A','Vad riktas fall A mot?'],['fall C','Har någon annan kunnat läsa fall C?']],
    ['Vilka två villkor nämns i frågan?','Pröva båda villkoren på varje rad.'],
    'Fall B hotar människor och sprids. Fall A handlar om en regel. Fall C är obehagligt men har inte spridits. En domstol avgör till sist och ser på hela sammanhanget.',
    TABELL('Tre fall (skrivet för övningen)', ['Fall','Innehåll','Vem ser?'], [['A','kritik av en regel','2 000 läsare'],['B','hot mot en grupp','2 000 läsare'],['C','hot mot en grupp','ingen, låst dagbok']])),
  V('Tage säger: ”Vi har religionsfrihet. Alltså får ingen kritisera min religion.” Vad är fel i slutsatsen?', 'Friheten skyddar människor, inte idéer mot kritik.',
    [['Friheten gäller bara den som inte har någon religion.','Vilka har rätt att utöva en tro?'],['Friheten tar slut så fort någon annan säger emot.','Hindrar kritiken Tage från att tro?']],
    ['Vad får Tage göra tack vare religionsfriheten?','Kan Tage fortsätta att tro och be även om någon säger emot?'],
    'Tage får tro, be och byta religion. Någon annan får tycka att idéerna är fel. Båda friheterna kan finnas samtidigt, så länge ingen hotar eller tvingar någon.'),
  N('Polisen i en påhittad region fick 250 anmälningar om hatiska inlägg. En femtedel ledde till rättegång. I 80 procent av rättegångarna blev någon dömd. Hur många procent av alla anmälningar ledde till en dom?', 16,
    [[80,'Det gäller rättegångarna. Hur stor del av alla anmälningar är det?'],[40,'Det är antalet domar. Hur stor del är 40 av 250?'],[20,'Det är delen som ledde till rättegång. Blev alla dömda?']],
    ['Hur många rättegångar blev det?','Räkna ut antalet domar. Jämför sedan med alla 250 anmälningar.'],
    '250 / 5 = 50 rättegångar. 80 procent av 50 är 40 domar, och 40 / 250 = 16 procent. Resten kan sakna bevis eller en känd avsändare. Det betyder inte att anmälan var onödig.'),
  V('Rune tycker att skämt om andras tro är yttrandefrihet. Men ett likadant skämt om Runes egen tro vill Rune förbjuda. Vilken princip bryter Rune mot?', 'Samma regel ska gälla för alla religioner.',
    [['Skämt om religion ska alltid vara förbjudna.','Följer Rune den principen när det gäller andras tro?'],['Den som är troende ska inte tala om andras tro.','Vore det rättvist att bara troende måste vara tysta?']],
    ['Vad är lika i de två fallen, och vad är olika?','Byt plats på de två religionerna. Tycker Rune likadant då?'],
    'Bara religionen är utbytt, inte skämtet. En rättvis regel ska ge samma svar oavsett vem den gäller. Det är ett bra sätt att pröva sina egna åsikter.'),
  O('Ordna meningarna till ett resonemang. Börja med den allmänna regeln om makt.', ['Därför får man granska också hur religiösa ledare använder sin makt.','I en demokrati ska alla som har makt kunna granskas.','Men granskningen gäller ledaren, inte alla som har samma tro.','En religiös ledare kan ha stort inflytande över många människor.'], 'BDAC',
    ['Vilken mening gäller all sorts makt?','”Därför” bygger på det som har sagts före. ”Men” sätter en gräns för slutsatsen.'],
    'Regeln (B) och uppgiften om ledare (D) ger slutsatsen (A). Sist kommer gränsen (C). Den som skyller en ledares handling på alla troende har gått från kritik till fördom.', 'Vad måste sägas innan man kan säga ”därför”? Och vad begränsar ”men”?'),
  V('I ett påhittat land säger lagen: ”Alla får tro vad de vill.” Men den som byter religion förlorar sitt arbete. Har landet religionsfrihet?', 'Nej, för rätten att byta finns inte på riktigt.',
    [['Ja, för lagen säger att alla får tro vad de vill.','Vad händer med den som gör ett nytt val?'],['Nej, för ett land måste ha en egen religion.','Blir friheten större om staten väljer en religion?']],
    ['Vilka delar har religionsfriheten? Finns alla här?','Jämför det som står i lagen med det som händer i verkligheten.'],
    'Religionsfrihet är att ha, utöva, byta eller låta bli religion. När ett byte straffas är friheten bara ord. Därför räcker det inte att läsa lagen, man måste också se vad som händer.')
];

/* ---------- Från en kyrka till många (religion-ak9-fran-enhetskyrka). Personer och brev är påhittade. Fakta kontrollerade 2026-12-30. ---------- */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const EK1 = [
  V('På 1600-talet hade Sverige en enhetskyrka. Vad betyder det?', 'Alla i landet skulle tillhöra samma kyrka.',
    [['Det fanns bara en enda kyrkobyggnad i hela Sverige.','Handlar ordet om en byggnad eller om vad alla skulle tro?'],['Alla kyrkor i landet skulle se likadana ut utanpå.','Är det husen eller människorna som ska vara eniga?']],
    ['Ordet enhet betyder att något hör ihop som ett.','Vad hände med den som ville tillhöra något annat?'],
    'I en enhetskyrka har alla samma tro och samma kyrka. I Sverige var det den lutherska kyrkan.'),
  V('År 1726 förbjöds religiösa möten utanför kyrkan. Vad kunde man bli straffad för?', 'Att ordna ett bönemöte i sitt hem',
    [['Att be en bön tillsammans med sin egen familj','Familjen hade ett undantag i lagen. Vilka fick man inte bjuda in?'],['Att gå till kyrkan på en vanlig söndag','Var det kyrkan eller mötena på andra ställen som staten ville stoppa?']],
    ['Var fick man inte samlas?','Lagen gällde möten som prästen inte ledde.'],
    'Lagen heter konventikelplakatet. Den som ordnade möten kunde få böter, fängelse och till sist förvisas från landet.'),
  O('Hur gick det till när Sverige fick religionsfrihet? Ordna från äldst till yngst.', ['Man får lämna kyrkan utan att gå med i något annat.','Bara den lutherska läran är tillåten.','Svenska kyrkan skiljs från staten.','Man får byta till ett annat godkänt kristet samfund.'], 'BDAC',
    ['Börja med den tid då det fanns minst frihet.','Först fick man byta, sedan fick man välja att inte vara med alls.'],
    '1593 (B), 1860 (D), 1952 (A) och 2000 (C). Friheten kom i små steg under fyrahundra år.', 'När fanns minst frihet? Vad kom först: att byta eller att slippa helt?'),
  T('När religion får mindre betydelse i samhället kallas det med ett långt ord som börjar på seku-. Vilket?', 'sekularisering', ['sekulariseringen','sekularisera','sekulariserat'],
    [['sekund','En sekund är en tid. Ordet är längre och slutar på -isering.'],['mångfald','Mångfald betyder att det finns många olika. Vad heter det när religion styr mindre?']],
    ['Ordet slutar på -isering.','seku + lar + isering'],
    'Det kallas sekularisering. Det betyder inte att religion är förbjuden, utan att den styr mindre över samhället och vardagen.', 'Sätt ihop början seku- med slutet -larisering.'),
  V('Religionsfrihetslagen började gälla 1952. Vad var det nya för den som inte trodde på någon gud?', 'Man fick stå utanför alla trossamfund.',
    [['Man måste gå med i en frikyrka.','Så liknade det tidigare. Vad slapp man från 1952?'],['Man fick bestämma vad grannarna skulle tro på.','Gäller friheten en själv eller andra?']],
    ['Före 1952 måste den som lämnade gå med i något annat.','Vad kunde man välja nu, som inte gick förut?'],
    'Från 1952 kunde man lämna Svenska kyrkan utan att gå med i något annat. Friheten gäller alltså både att tro och att låta bli.'),
  V('Vad hände med Svenska kyrkan år 2000?', 'Den slutade att vara en statskyrka.',
    [['Den blev förbjuden i hela landet.','Finns Svenska kyrkan kvar i dag?'],['Den gick ihop med katolska kyrkan.','Är Svenska kyrkan luthersk eller katolsk i dag?']],
    ['Vilka två delades på?','Tänk på banden mellan kyrkan och staten.'],
    'Banden mellan staten och kyrkan löstes till stor del upp. Svenska kyrkan blev ett eget trossamfund, men en särskild lag om den finns kvar.'),
  N('År 1972 var 95 procent av befolkningen medlemmar i Svenska kyrkan. År 2025 var det 51 procent. Hur många procentenheter har andelen sjunkit?', 44, [[146,'Du har lagt ihop talen. Hur stor är skillnaden mellan dem?'],[54,'Kontrollera tiotalen: 95 – 51. Vad är 90 – 50?'],[46,'Räkna entalen igen: 5 – 1.']],
    ['Skillnaden får du med subtraktion.','Räkna 95 – 51.'],
    '95 – 51 = 44 procentenheter. Diagram över medlemskap visar vilka som är med, inte vad de tror.'),
  V('Vilken mening beskriver religiös mångfald?', 'I samma stad finns en kyrka, en moské och ett tempel.',
    [['Alla i staden går till samma kyrka på söndagen.','Hur många olika religioner finns med i den meningen?'],['Det finns många präster i den enda kyrkan i staden.','Är det många präster eller många religioner som ordet handlar om?']],
    ['Mång- betyder många.','Hitta meningen med flera olika religioner.'],
    'Mångfald betyder att det finns många olika samtidigt. I Sverige finns i dag många religioner, och många människor har ingen religion.'),
  V('Varför ville staten på 1600-talet att alla skulle ha samma tro?', 'Man trodde att det höll ihop landet.',
    [['Man ville spara pengar på att trycka färre böcker.','Handlade det om böcker eller om makt och ordning?'],['Folket hade röstat för det.','Fanns det fria val för alla på den tiden?']],
    ['Vad är staten rädd för om människor är oense?','Tänk på ordet enhet.'],
    'En gemensam tro skulle skapa ordning och lojalitet mot kungen. Den som tänkte annorlunda sågs som ett hot.')
];

const EK2 = [
  V('År 1781 fick kristna som flyttade till Sverige behålla sin tro. Vad fick en svensk bonde i statskyrkan för ny frihet det året?', 'Ingen alls, lagen gällde inte svenskar.',
    [['Rätten att ordna egna bönemöten hemma i stugan.','När togs förbudet mot sådana möten bort: 1781 eller 1858?'],['Rätten att byta till katolska kyrkan.','Vilka gällde lagen för: de som flyttade hit eller alla?']],
    ['Läs frågan igen: vem gällde lagen?','Svenskar fick vänta till 1800-talet.'],
    'Friheten kom inte till alla på en gång. Staten ville locka hit människor med kunskaper och pengar, och därför fick de frihet först.'),
  V('Diagrammet visar andelen medlemmar i Svenska kyrkan. Mellan vilka år sjönk den mest?', 'Mellan 2010 och 2025',
    [['Mellan 1972 och 1990','Räkna skillnaden: 95 – 89. Är den störst?'],['Mellan 1990 och 2000','Räkna skillnaden: 89 – 83. Finns det en större?']],
    ['Räkna skillnaden mellan två staplar i taget.','Jämför 95–89, 89–83 och 70–51.'],
    'Mellan 2010 och 2025 sjönk andelen från 70 till 51 procent, alltså 19 procentenheter. Tidigare gick det långsammare.', STAPLAR('Medlemmar i Svenska kyrkan', 'procent', 100, 25, [['1972',95],['1990',89],['2000',83],['2010',70],['2025',51]])),
  V('Maj är medlem i Svenska kyrkan men tror inte på Gud. Ibrahim tror på Gud men är inte med i något samfund. Vad visar exemplet?', 'Medlemskap och tro är två olika saker.',
    [['Maj måste enligt lagen lämna kyrkan.','Finns det någon lag om vad en medlem ska tro?'],['Ibrahim räknas inte som troende förrän samfundet har godkänt det.','Vem bestämmer vad Ibrahim tror på?']],
    ['Vad har Maj som Ibrahim saknar? Och tvärtom?','Kan man se i en medlemslista vad någon tror?'],
    'En del är medlemmar av tradition. Andra tror utan att vara med någonstans. Därför säger statistik om medlemmar inte allt om tro.'),
  T('På 1800-talet växte kristna samfund som var fria från staten, till exempel baptister och metodister. Vad kallas en sådan kyrka?', 'frikyrka', ['frikyrkan','frikyrkor','en frikyrka'],
    [['statskyrka','Statskyrkan hörde ihop med staten. Vad heter den som är fri?'],['domkyrka','Domkyrkan är biskopens kyrka. Vilket ord visar att kyrkan är fri från staten?']],
    ['Kyrkan är fri från staten.','Sätt ihop orden fri och kyrka.'],
    'Den kallas frikyrka. Frikyrkorna växte när förbudet mot egna möten hade tagits bort 1858.', 'Kyrkan var inte statens. Vad var den i stället? Sätt ihop två korta ord.'),
  O('Läs vad fyra påhittade personer säger. Ordna dem från äldst tid till yngst.', ['Karl: ”Jag lämnade kyrkan i våras. Jag är inte med i något annat.” Lagen är helt ny.','Brita: ”Länsmannen kom. Vi får böta för att vi bad i vårt kök.”','Noor: ”Vår moské och kyrkan har samma sorts ställning: vi är båda trossamfund.”','Alfred: ”Nu får jag bli baptist. Men jag måste visa att de tar emot mig.”'], 'BDAC',
    ['Vem lever när bönemöten är förbjudna?','Noor lever när kyrkan inte längre är statens.'],
    'Brita (B) lever före 1858, Alfred (D) efter 1860, Karl (A) kring 1952 och Noor (C) efter 2000.', 'Koppla varje person till en lag: 1726, 1860, 1951 och 2000. Vem passar var?'),
  V('Vilken händelse ledde mest till att islam och buddhism växte i Sverige från 1960-talet och framåt?', 'Människor flyttade hit från andra länder.',
    [['Staten bestämde att skolorna skulle byta religion.','Får staten bestämma vad någon ska tro?'],['Kyrkor gjordes om till tempel.','Finns Svenska kyrkan kvar?']],
    ['I folkräkningen 1930 uppgav 15 personer att de var muslimer. Vad har ändrats sedan dess?','Hur kan en religion komma till ett nytt land?'],
    'Människor som flyttade hit tog med sig sin religion. Religionsfriheten gjorde att de kunde utöva den öppet.'),
  V('Läs korten om två länder. Vad har Norge och Sverige gemensamt?', 'Båda hade en luthersk statskyrka som skildes från staten.',
    [['Båda skilde kyrkan från staten på samma dag.','Jämför årtalen. Är de lika?'],['Båda har förbjudit andra religioner i dag.','Vilken frihet finns i båda länderna nu?']],
    ['Vilken sorts kyrka fanns i båda länderna?','Vad hände 2000 och 2017?'],
    'Länderna liknar varandra, men Sverige skilde kyrkan från staten tidigare. Norge gjorde det i flera steg, och det sista kom 2017.', TABELL('Två grannländer', ['','Sverige','Norge'], [['Statskyrka','luthersk','luthersk'],['Andra kristna samfund tillåts','1860','1845'],['Skild från staten','2000','2017']])),
  V('Frankrike skilde kyrkorna från staten 1905. Vad betyder det att staten ska vara neutral?', 'Den ska inte gynna någon religion.',
    [['Den ska förbjuda all religion.','Är det neutralt att vara emot alla religioner?'],['Den ska betala lika mycket till alla präster.','Ska staten styra och betala religionen, eller hålla sig utanför?']],
    ['Neutral betyder att inte ta ställning.','Tänk på en domare i en match.'],
    'En neutral stat tar inte ställning för eller emot någon religion. Människor får själva välja vad de tror.'),
  V('Varför säger man att friheten 1860 var begränsad?', 'Man var tvungen att gå med i ett annat godkänt samfund.',
    [['Man fick lämna kyrkan bara om man flyttade till Norge.','Handlade kravet om var man bodde eller vad man gick med i?'],['Man fick byta, men bara på julafton och bara en enda gång.','Vad krävde staten av den som ville lämna?']],
    ['Kunde man lämna och stå helt utanför?','Vem bestämde vilka samfund som var tillåtna?'],
    'Man fick byta men inte stå utanför. Staten bestämde dessutom vilka samfund som var godkända. Först 1952 försvann kravet.')
];

const EK3 = [
  V('En person säger: ”Sverige blir mindre religiöst.” En annan säger: ”Sverige har fler religioner än någonsin.” Vad är mest rätt?', 'Båda kan ha rätt, för de talar om olika saker.',
    [['Bara den första, för fler religioner gör alltid ett land mer religiöst.','Kan antalet religioner öka samtidigt som många slutar att vara med?'],['Ingen av dem, för allt är som förr.','Jämför med 1600-talet, då alla skulle tillhöra samma kyrka. Har inget ändrats?']],
    ['Den ena talar om hur viktig religion är. Vad talar den andra om?','Kan två förändringar pågå samtidigt?'],
    'Sekularisering och mångfald är två olika förändringar. Religion styr mindre i samhället, men de religioner som finns är fler.'),
  V('Konventikelplakatet skulle skapa enighet, men en del av dem som drabbades flyttade till Amerika. Vilken slutsats har mest stöd?', 'Tvång kan driva bort människor i stället för att ena dem.',
    [['Alla utvandrade för sin tros skull.','Vad mer kan få någon att flytta, till exempel om skörden är dålig?'],['Förbudet fungerade precis så som staten hade tänkt sig från början.','Vad ville staten uppnå, och vad hände med dem som gav sig av?']],
    ['Vad var målet, och vad blev följden?','Akta dig för ordet alla.'],
    'Förbudet skulle hålla ihop landet, men en del valde att lämna det. Tron var ett av flera skäl att utvandra. Fattigdom var ett annat.'),
  N('En stad har 20 000 invånare. 51 procent är medlemmar i Svenska kyrkan. Hur många invånare är inte medlemmar?', 9800, [[10200,'Det är medlemmarna. Hur många är det som inte är med?'],[980,'Kontrollera antalet nollor. Vad är 1 procent av 20 000?'],[4900,'Vad är 1 procent av 20 000: 100 eller 200?']],
    ['Hur många procent är inte medlemmar?','1 procent av 20 000 är 200. Räkna 49 · 200.'],
    '100 – 51 = 49 procent. 49 · 200 = 9 800 invånare. En del av dem har en annan religion, och en del har ingen.'),
  V('Läs källan. Vad är det viktigaste att tänka på när man använder den?', 'Prästen ville försvara kyrkans regler och beskriver inte mötet neutralt.',
    [['Källan är för gammal för att användas.','Kan en gammal källa berätta om hur man tänkte då?'],['Prästen var på plats, och därför måste allt som står i brevet vara helt sant.','Kan man vara på plats och ändå beskriva något på sitt eget sätt?']],
    ['Vem skriver, och vad vill personen uppnå?','Hur skulle Brita ha beskrivit samma kväll?'],
    'Källan visar hur en präst kunde se på mötena. Ord som villfarelse är värderande. För att förstå mer behövs också deltagarnas berättelser.', TEXT('Ur ett brev från 1740 (skrivet för övningen)', 'Till biskopen. I Britas stuga samlades i går elva personer för att be och sjunga utan präst.', 'Sådan villfarelse sprider sig som eld. Om var och en får tolka Bibeln själv faller all ordning. Jag ber att de straffas.')),
  T('Religionsfrihet har två sidor. Den ena är friheten att ha en religion. Den andra är friheten att slippa. Vilken av dem saknades helt för svenskar före 1952: att ha eller att slippa?', 'att slippa', ['slippa','friheten att slippa','slippa religion'],
    [['att ha','Den som var luthersk kunde utöva sin tro. Vad kunde man inte göra?'],['ha','Vad måste man gå med i om man lämnade Svenska kyrkan 1900?']],
    ['Vad krävdes av den som lämnade kyrkan år 1900?','Kunde någon stå helt utanför?'],
    'Friheten att slippa saknades. Den kallas också negativ religionsfrihet. Före 1952 måste alla tillhöra något samfund.', 'Tänk på en person år 1900 som inte tror på någon gud. Vad kunde den personen inte göra?'),
  V('Jämför Indonesien med Frankrike i tabellen. Vad skiljer statens roll?', 'Indonesiens stat erkänner vissa religioner, Frankrikes stat håller sig utanför.',
    [['Indonesien har en statskyrka, Frankrike har däremot en statlig moské.','Står det i tabellen att något av länderna har en statsreligion?'],['Indonesiens stat förbjuder religion, Frankrikes stat kräver att alla har en.','Läs raden om statens roll igen. Vilket land godkänner religioner?']],
    ['Läs en rad i taget och jämför länderna.','Vilket land har en lista över religioner?'],
    'Länder kan ordna religionens plats på olika sätt. Inget av de två länderna har en statsreligion, men Indonesiens stat är mer inblandad.', TABELL('Två länder', ['','Indonesien','Frankrike'], [['Statsreligion','nej','nej'],['Statens roll','godkänner sex religioner','ska vara neutral'],['Vanligast','islam','kristendom']])),
  V('Någon påstår: ”År 2025 trodde 51 procent av svenskarna på Gud, för så många var med i Svenska kyrkan.” Vad är fel?', 'Siffran mäter medlemskap, inte tro.',
    [['Siffran är för låg, för 95 procent är medlemmar.','Vilket år gällde 95 procent?'],['Siffran är hemlig och får inte användas.','Är statistiken öppen? Vad är det i så fall som är fel?']],
    ['Vad har man räknat?','Kan en medlem låta bli att tro? Kan någon annan tro?'],
    'Man har räknat medlemmar. En del medlemmar tror inte, och många som tror tillhör andra religioner eller inget samfund.'),
  O('Du ska undersöka frågan: Varför sjönk antalet medlemmar i Svenska kyrkan? Ordna arbetet.', ['Dra en slutsats och skriv vad som är osäkert.','Formulera möjliga förklaringar: fler lämnar, färre döps.','Hitta statistik som kan pröva förklaringarna.','Jämför statistiken med dina förklaringar.'], 'BCDA',
    ['Vad behöver du ha innan du vet vilken statistik du ska leta efter?','Slutsatsen kommer när du har jämfört.'],
    'Förklaringar (B), statistik (C), jämförelse (D) och slutsats (A). En förändring har ofta flera orsaker samtidigt.', 'Börja med dina idéer. Hur kan du pröva dem?'),
  V('Vilket påstående går att pröva med fakta och är inte en åsikt?', 'Från 1952 behövde ingen i Sverige tillhöra ett trossamfund.',
    [['Det var bättre förr, när alla i Sverige hade samma tro och samma kyrka.','Går det att mäta om något är bättre? För vem i så fall?'],['Staten borde ha skilts från kyrkan redan under Gustav Vasas tid.','Vilket ord visar att någon tycker något?']],
    ['Leta efter värdeord som bättre och borde.','Vilken mening kan du kontrollera i en lagtext?'],
    'Lagen från 1951 går att läsa och kontrollera. Orden bättre och borde visar att någon värderar. Åsikter får man ha, men de behöver skäl.')
];

omrade({ arskurs:9, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak9-religionsfrihet', spar:1, uppgift:R1[0] },
    { del:'religion-ak9-religionsfrihet', spar:1, uppgift:R1[2] },
    { del:'religion-ak9-fran-enhetskyrka', spar:1, uppgift:EK1[0] },
    { del:'religion-ak9-religionsfrihet', spar:2, uppgift:R2[2] },
    { del:'religion-ak9-fran-enhetskyrka', spar:2, uppgift:EK2[1] },
    { del:'religion-ak9-religionsfrihet', spar:2, uppgift:R2[5] },
    { del:'religion-ak9-religionsfrihet', spar:3, uppgift:R3[3] },
    { del:'religion-ak9-fran-enhetskyrka', spar:3, uppgift:EK3[0] }
  ],
  delar:{
    'religion-ak9-religionsfrihet': {
      titel:'Religionsfrihet och religionskritik',
      forklaring:[
        '[[Religionsfrihet]] är rätten att ha en religion, utöva den, byta den eller inte ha någon. Frihet till religion kallas [[positiv religionsfrihet]]. Frihet från religion kallas [[negativ religionsfrihet]].',
        'Friheten skyddas i [[regeringsformen]] och i [[Europakonventionen|europakonventionen]]. Staten får aldrig bestämma vad du tror. Men det man gör kan begränsas i lag om det verkligen behövs, till exempel för andras säkerhet.',
        '[[Religionskritik]] är att granska religiösa idéer, regler och makt. Den är tillåten genom [[yttrandefrihet]]en, även när den sårar. Troende och icke-troende kan båda kritisera, och båda kan bli kritiserade.',
        'Gränsen går vid människor. Det är ett brott att sprida hot, uppmaning till våld eller [[missaktning]] mot en grupp för dess tro. Brottet heter [[hets mot folkgrupp]]. Du som ser eller drabbas av något sådant kan alltid berätta för en vuxen. Ni kan anmäla tillsammans.'
      ],
      exempel:{ titel:'Exempel: Är det kritik eller något annat?', steg:[
        'En buddhistisk förening skriver att dess meditation botar alla sömnproblem. En journalist ber om bevis.',
        'Fråga 1: Vad riktas det mot? Ett påstående, inte de människor som är buddhister.',
        'Fråga 2: Finns det hot eller förakt mot en grupp? Nej, journalisten ställer en fråga.',
        'Slutsats: Det är religionskritik och tillåtet. Föreningen får svara, och läsarna kan jämföra.',
        'Samma två frågor fungerar för alla religioner, och för livsåskådningar utan gud.'] },
      ord:{ 'religionsfrihet':'Rätten att ha, utöva, byta eller inte ha en religion.', 'positiv religionsfrihet':'Frihet till religion: att få ha och utöva en tro.', 'negativ religionsfrihet':'Frihet från religion: att slippa vara med.', 'regeringsformen':'En av Sveriges grundlagar. Andra kapitlet handlar om fri- och rättigheter.', 'grundlag':'En av de viktigaste lagarna. Andra lagar får inte säga emot den.',
        'europakonventionen':'En överenskommelse om rättigheter mellan länder i Europa. Svensk lag sedan 1995. Artikel 9 handlar om religionsfrihet.', 'religionskritik':'Att granska och kritisera religiösa idéer, regler och makt.', 'yttrandefrihet':'Rätten att säga, skriva och visa vad man tycker, inom lagens gränser.', 'missaktning':'Förakt: att visa att man ser ner på någon.', 'hets mot folkgrupp':'Brottet att sprida hot, uppmaning till våld eller förakt mot en grupp, till exempel för dess tro.',
        'diskriminering':'Att någon behandlas sämre, till exempel för sin religion.', 'hädelse':'Att håna Gud eller det som är heligt.', 'hån':'Att driva med någon eller något för att såra.', 'samfund':'En religiös organisation.', 'det allmänna':'Stat, regioner och kommuner.', 'åklagare':'Den som bestämmer om någon ska ställas inför rätta.' },
      antal:8, spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{
        uppgift:'Förklara skillnaden mellan religionskritik och hets mot folkgrupp. Ge ett eget, påhittat exempel på kritik som är tillåten. Skriv också varför båda reglerna behövs. Återge inga hatiska ord. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad kritik riktas mot och vad hets riktas mot.','Jag ger ett påhittat exempel på tillåten kritik.','Jag ger ett skäl till att kritik ska vara fri och ett skäl till att människor ska skyddas.','Jag har skrivit 6–8 meningar.'],
        exempel:'Religionskritik riktas mot … Ett exempel är en person som skriver att … Hets mot folkgrupp är däremot …',
        modell:{
          1:'Religionskritik riktas mot idéer och regler. Ett exempel är en person som skriver att en regel om fasta är för sträng. Det är tillåtet, även om någon blir ledsen. Hets mot folkgrupp riktas mot människor. Det är ett brott att sprida hot mot en grupp för dess tro. Kritiken behövs så att alla får tänka fritt, och skyddet behövs så att alla är trygga.',
          2:'Religionskritik är att granska religiösa idéer, regler och makt. Till exempel kan någon skriva att ett tempel borde berätta hur ledarna väljs. Det skyddas av yttrandefriheten. Hets mot folkgrupp är att sprida hot eller förakt mot en grupp människor för deras tro. Det är ett brott, oavsett vilken religion det gäller. Kritiken måste vara fri, för annars kan den som har makt slippa frågor. Skyddet måste finnas, för annars vågar en del människor inte visa sin tro.',
          3:'Skillnaden handlar om vad orden riktas mot. Religionskritik riktas mot en idé, en regel eller någons makt. En humanist kan till exempel skriva att en berättelse om skapelsen inte stämmer med vetenskapen. En troende kan svara att berättelsen har en annan sorts sanning. Båda använder sin yttrandefrihet. Hets mot folkgrupp är i stället att sprida hot eller förakt mot människor för deras tro. Utan fri kritik kan orättvisa regler leva kvar, men utan skydd kan hela grupper skrämmas till tystnad. Därför behövs båda reglerna, och en domstol får avgöra de fall som ligger nära gränsen.' } }
    },
    'religion-ak9-fran-enhetskyrka': {
      titel:'Från en kyrka till många',
      forklaring:[
        'På 1600-talet var Sverige en [[enhetskyrka]]. Alla skulle tillhöra den lutherska kyrkan, som hörde ihop med staten. En gemensam tro skulle hålla ihop landet. År 1726 förbjöds till och med bönemöten i hemmet.',
        'Friheten kom i steg. 1781 fick kristna invandrare behålla sin tro, och 1782 fick judar bosätta sig här, men med många begränsningar. 1860 fick svenskar byta till ett annat godkänt kristet [[samfund]]. Först 1952 fick man stå helt utanför.',
        'År 2000 slutade Svenska kyrkan att vara [[statskyrka]]. Andelen medlemmar har sjunkit från 95 procent 1972 till 51 procent 2025. Religion får mindre betydelse i samhället. Det kallas [[sekularisering]].',
        'Samtidigt har Sverige fått fler religioner, främst genom invandring. Det kallas religiös [[mångfald]]. De två förändringarna sker på samma gång.',
        'Andra länder har gjort på andra sätt. I Frankrike skildes kyrkorna från staten redan 1905. I Norge blev kyrkan självständig 2017. I Indonesien finns ingen statsreligion, men staten godkänner sex religioner.'
      ],
      exempel:{ titel:'Exempel: Vad kunde en person göra?', steg:[
        'Johanna vill lämna Svenska kyrkan och inte vara med i något annat. Går det?',
        'År 1800: Nej. Den som lämnade den lutherska läran kunde förvisas ur landet.',
        'År 1900: Inte så som Johanna vill. Det gick att byta till ett annat godkänt samfund, men inte att stå utanför.',
        'År 1960: Ja. Religionsfrihetslagen gäller, och ingen måste tillhöra ett samfund.',
        'Slutsats: fråga alltid vad en lag gjorde möjligt, och för vem.'] },
      ord:{ 'enhetskyrka':'När alla i ett land ska tillhöra samma kyrka.', 'statskyrka':'En kyrka som hör ihop med staten.', 'samfund':'En organisation för människor med samma tro.', 'sekularisering':'När religion får mindre betydelse i samhället.', 'mångfald':'Att det finns många olika samtidigt.', 'konventikelplakatet':'Lagen från 1726 som förbjöd religiösa möten utanför kyrkan.', 'luthersk':'Kristen inriktning som följer Martin Luthers lära.', 'förvisa':'Att tvinga någon att lämna landet.', 'frikyrka':'En kristen kyrka som är fri från staten.', 'baptist':'En kristen som tillhör en frikyrka där man döps när man själv kan välja.', 'procentenhet':'Skillnaden mellan två procenttal.', 'neutral':'Som inte tar ställning.', 'länsman':'En person som såg till att lagen följdes på landet förr.', 'villfarelse':'Ett gammalt ord för en felaktig tro. Ordet är värderande.', 'folkräkning':'När staten räknar alla som bor i landet.' },
      antal:8, spar:{ 1:EK1, 2:EK2, 3:EK3 },
      skriv:{
        uppgift:'Beskriv hur Sverige gick från en enda tillåten kyrka till många religioner och livsåskådningar. Ta med minst tre årtal och förklara vad de betydde för människor. Använd orden sekularisering och mångfald. Skriv 7–10 meningar.',
        checklista:['Jag börjar med tiden då alla skulle ha samma tro.','Jag tar med minst tre årtal och förklarar vad som ändrades.','Jag förklarar sekularisering och mångfald.','Jag skiljer på medlemskap och tro.','Jag har skrivit 7–10 meningar.'],
        exempel:'På 1600-talet skulle alla i Sverige … År … ändrades det så att … I dag …',
        modell:{
          1:'På 1600-talet skulle alla i Sverige tillhöra samma kyrka. År 1726 blev det förbjudet att ha bönemöten hemma. År 1860 fick man byta till ett annat kristet samfund. Från 1952 fick man lämna kyrkan och stå utanför. I dag är ungefär hälften medlemmar i Svenska kyrkan. Religion får mindre betydelse, och det kallas sekularisering. Det finns också fler religioner än förr, och det kallas mångfald. Att vara medlem är inte samma sak som att tro.',
          2:'Från 1593 var bara den lutherska läran tillåten i Sverige. Staten trodde att en gemensam tro höll ihop landet. Den som ordnade egna bönemöten efter 1726 kunde få böter eller fängelse. År 1860 fick svenskar lämna Svenska kyrkan, men bara om de gick med i ett annat godkänt samfund. Religionsfrihetslagen från 1952 betydde att man också fick låta bli. Sedan dess har andelen medlemmar i kyrkan sjunkit, och religion styr mindre i samhället. Det är sekularisering. Samtidigt har invandring gett landet fler religioner, alltså mångfald. Medlemskap säger ändå inte allt, för en del tror utan att vara med någonstans.',
          3:'Sveriges väg till religionsfrihet var lång och gällde inte alla samtidigt. Från 1593 skulle alla vara lutheraner, och enheten i tron sågs som ett skydd för riket. När staten 1781 gav frihet åt kristna invandrare fick svenskarna i statskyrkan ingen ny rätt. De fick vänta till 1860, och då bara byta till ett godkänt samfund. Först 1952 fanns friheten att slippa religion helt. År 2000 skildes kyrkan från staten, ungefär som Norge gjorde 2017 och Frankrike redan 1905. I dag pågår två förändringar på en gång. Sekularisering betyder att religion får mindre plats i samhället, och mångfald betyder att de religioner som finns är fler. Statistik över medlemmar visar en del av detta, men den mäter inte vad människor tror.'
        }
      }
    }
  }
});
})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 9: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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

const BROD = TEXT('I församlingshemmet (skriven för övningen)', 'Johannas farfar Anselm blev 91 år. Efter gudstjänsten i kyrkan samlas släkt och vänner för att minnas.',
  'Prästen har talat om hoppet att Anselm nu är hos Gud.',
  '– Det tror jag på, säger farmor Berit.',
  '– Jag vet inte vad jag tror, säger Johanna. Men det känns bra att alla är här.',
  'En granne berättar hur Anselm lärde halva gatan att baka bröd. Några skrattar, några gråter, och farbror Erik är mest tyst.',
  'Någon ställer fram en limpa, bakad efter Anselms recept. Farmor lägger en hand på Johannas axel.');
const LUNCH = TEXT('Lunch på byrån (skriven för övningen)', 'Malik, Dao och Ellinor arbetar på en begravningsbyrå. Där hjälper de familjer att ordna begravningar. En ny kollega, Teo, undrar hur de tänker om livet.',
  '– Jag är muslim, säger Malik. Livet är ett lån från Gud. En dag ska jag svara för hur jag har använt det. Det gör mig noga.',
  '– Jag är buddhist, säger Dao. Allt förändras. När jag påminner mig om det blir jag mindre arg på småsaker.',
  '– Jag är humanist, säger Ellinor. Jag tror att vi har ett enda liv. Därför ska varje familj få den stund den behöver.',
  '– Så ni gör samma arbete av tre olika skäl, säger Teo.',
  '– Ja, säger Dao. Och ibland av samma skäl. I går satt vi alla tre kvar hos en farmor som ville berätta om sin man. De hade varit gifta i sextio år.');
const EK = TEXT('Äpplet och ekarna (skriven för övningen)', 'I en saga äter trädgårdsmästaren Ilse ett äpple och slutar att åldras. Först är allt som vanligt.',
  'Men snart märker Ilse något. ”Jag kan plantera i morgon”, tänker Ilse varje dag, för det finns alltid en morgondag. Åren går, och jorden ligger tom.',
  'Grannen Bashir är gammal. Varje höst sätter Bashir ekollon längs vägen.',
  '– Varför gör du det? frågar Ilse. En ek behöver hundra år för att bli stor.',
  '– Någon annan får sitta i skuggan, säger Bashir. Jag har själv suttit under träd som andra har planterat.',
  'Ilse går hem och ser på sin tomma jord. Nästa morgon knackar Ilse på hos Bashir och frågar om det finns en spade att låna.');

const D1 = [
  V('Farmor Berit och Johanna tänker olika om vad som händer efter döden. Vad betyder ändå något för dem båda?', 'Att andra människor är där',
    [['Att de båda tror på samma sak','Vad säger Johanna om sin tro?'],['Att prästen har svar på allting','Säger Johanna att prästen har svarat på allt?']],
    ['Vad säger Johanna efter ordet ”men”?','Se också vad farmor gör i sista meningen.'],
    'Berit har ett hopp om ett liv hos Gud. Johanna vet inte. Men båda finner stöd i att vara tillsammans. Samma stund kan alltså hjälpa människor som tror olika.', BROD),
  V('Några skrattar, några gråter, och Erik är tyst. Vad visar det om sorg?', 'Den kan se olika ut hos olika människor.',
    [['Den är störst hos den som gråter mest.','Kan man veta vad Erik känner av att Erik är tyst?'],['Den är över när man börjar skratta igen.','Kan man skratta åt ett minne och ändå sakna någon?']],
    ['Reagerar alla i rummet på samma sätt?','Alla är där för att de tyckte om Anselm. Vad säger det om deras olika reaktioner?'],
    'Det finns inget rätt sätt att sörja. En del gråter, en del blir tysta eller arga, och många skrattar åt fina minnen. Det kan också växla från dag till dag.', BROD),
  T('Många kristna tror att Jesus levde igen efter sin död. De hoppas att också de ska få leva hos Gud. Vad kallas det att leva igen efter döden? Ordet börjar på upp-.', 'uppståndelse', ['uppståndelsen','uppstå','uppståndelser','uppstondelse','uppståelse'],
    [['uppvaknande','Uppvaknande används i buddhismen. Vilket ord hör till verbet ”uppstå”?'],['uppväckelse','Det ligger nära. Vilket ord kommer av verbet ”uppstå”?']],
    ['Vilken kristen högtid handlar om att Jesus lever?','Verbet är ”uppstå”. Hur blir det som substantiv?'],
    'Ordet är uppståndelse. Påsken firas till minne av den. Kristna tänker olika om hur ett liv hos Gud ser ut.', 'Ordet hör ihop med påsken. Vad blir verbet ”uppstå” som substantiv?'),
  V('Tabellen visar vad som ger tre personer tröst. Många sekulära humanister tror att livet har ett slut. Vem tänker mest så?', 'Arne',
    [['Priti','Vad tror Priti att själen gör?'],['Fatima','Vem hoppas Fatima på?']],
    ['Vem talar inte om något som kommer efter döden?','Läs varje rad. Handlar trösten om en gud, ett nytt liv eller något annat?'],
    'Arne finner tröst i minnen och i det en människa har gjort. Så tänker många humanister. Troende kan också finna tröst i minnen, tillsammans med sitt hopp.',
    TABELL('Det som tröstar (skrivet för övningen)', ['Namn','Tanke'], [['Fatima','Gud är barmhärtig'],['Arne','minnena finns kvar'],['Priti','själen lever vidare']])),
  V('Många judar lägger en liten sten på graven när de besöker den. En sten vissnar inte. Vad kan den visa?', 'Att någon har varit där och minns',
    [['Att graven nu är helt färdig','Lägger man stenen en gång, eller när man kommer på besök?'],['Att graven hör till en viss släkt','Är det bara släkten som lägger stenar, eller alla som besöker graven?']],
    ['Vad ser nästa person som kommer till graven?','Jämför med en blomma. Vad är det som är annorlunda med en sten?'],
    'Stenen blir ett litet tecken på att den som har dött inte är glömd. Seden är gammal, och man är inte säker på hur den började. Därför kan den förklaras på flera sätt.'),
  O('Yusufs gammelfarmor Khadija blev 94 år. Familjen är muslimsk. Ordna det som händer.', ['Khadija begravs, vänd mot Mecka.','Dagarna efter begravningen kommer grannar med mat och sitter en stund.','Familjen tvättar Khadija varsamt och sveper kroppen i vitt tyg.','Släkt och vänner ber en gemensam bön för Khadija.'], 'CDAB',
    ['Vad gör familjen för att förbereda begravningen?','Bönen kommer före själva begravningen. Vad kommer allra sist?'],
    'Familjen gör i ordning (C), alla ber (D) och Khadija begravs (A). Sedan kommer grannarna (B). Ritualen visar omsorg om den som har dött och om dem som sörjer.', 'Vad görs före bönen? Och vilken rad handlar om dagarna efteråt?'),
  N('I en minneslund tänder människor ljus för någon de saknar. På fredagen tändes 120 ljus. På lördagen tändes dubbelt så många. Hur många ljus tändes under de två dagarna tillsammans?', 360,
    [[240,'Det är lördagens ljus. Vad är det mer som ska räknas?'],[180,'Du har lagt till hälften. Vad betyder dubbelt så många?'],[122,'Du har lagt till 2. Vad betyder dubbelt?']],
    ['Hur många ljus tändes på lördagen?','Lägg ihop de båda dagarna när du vet lördagens antal.'],
    '2 · 120 = 240, och 120 + 240 = 360. Många tänder ljus vid allhelgona. En del gör det för sin tro och andra för att minnas.'),
  V('Samuels vän har nyss mist sin gamla morfar. Samuel vet inte vad man ska säga. Vad kan fungera bra?', '”Jag tänker på dig. Vill du prata, eller göra något ihop?”',
    [['”Försök att inte tänka på det, så går det över fortare.”','Får vännen visa sin sorg då?'],['”Din morfar är hos Gud nu, så du behöver inte vara ledsen.”','Vet Samuel vad vännen tror och känner?']],
    ['Vilket svar låter vännen själv välja?','Pröva varje svar: Bestämmer det åt vännen vad som är rätt att känna eller tro?'],
    'Det viktiga är att visa att man finns där. Samuel behöver inte ha några svar. En vuxen, till exempel på elevhälsan, kan hjälpa både vännen och Samuel.'),
  V('Filosofen Aristoteles levde i Grekland för över 2 300 år sedan. Han skrev att en enda svala inte gör någon vår. På samma sätt gör inte en enda god dag ett gott liv. Vad menade han?', 'Ett gott liv byggs av det man gör under lång tid.',
    [['Ett gott liv kräver att varje dag är en lycklig dag.','Räcker en svala? Måste då varje fågel vara en svala?'],['Ett gott liv är något som man bara kan få av ren tur.','Talar Aristoteles om tur eller om många dagar tillsammans?']],
    ['Hur vet man att våren har kommit: av ett tecken eller av många?','Byt ut svalan mot en god dag. Vad behövs det fler av?'],
    'Aristoteles såg det goda livet som en helhet med goda vanor och vänskap. En tung dag förstör det inte. Tankar om ett gott liv finns både i filosofi och i religion.')
];
const D2 = [
  V('Hur påverkar Maliks syn på döden hur Malik vill leva?', 'Malik vill använda sin tid med omsorg.',
    [['Malik vill bli klar med arbetet så fort som möjligt.','Vad säger Malik om att vara noga?'],['Malik ser livet som något Malik äger själv.','Vilket ord använder Malik om livet?']],
    ['Vad betyder det att ha fått låna något?','Malik säger att man en dag ska svara för något. Vad leder den tanken till?'],
    'Den som lånar vill vara rädd om det lånade. Många muslimer tror att Gud en dag dömer rättvist och barmhärtigt. Tanken på det som kommer sedan påverkar alltså det som görs nu.', LUNCH),
  V('Dao säger att de ibland gör sitt arbete ”av samma skäl”. Vad menar Dao troligen?', 'Alla tre bryr sig om dem som de möter.',
    [['Alla tre tror egentligen på samma sak.','Hur beskriver de sina livsåskådningar?'],['Alla tre gör bara som chefen säger.','Nämner Dao någon chef?']],
    ['Vad gjorde de tre dagen före samtalet?','Exemplet med farmodern ska visa skälet. Vad var viktigt där?'],
    'De stannade för att någon ville berätta. Medkänsla finns i islam, buddhism och humanism, fast de förklarar livet och döden på olika sätt.', LUNCH),
  V('I judisk tradition är kistan ofta enkel och lika för alla, oavsett vem personen var. Vilken tanke kan ligga bakom?', 'I döden är alla människor lika mycket värda.',
    [['I döden ska varje person minnas på sitt eget sätt.','Är kistorna olika eller lika? Vad säger det?'],['I döden är det viktigt att visa personens yrke.','Kan man se vad någon har arbetat med på en enkel kista?']],
    ['Vad kan man inte se när alla kistor är enkla?','Tänk på skillnader mellan människor i livet. Vad händer med dem här?'],
    'Den enkla kistan gör ingen skillnad på människor. Ritualen visar alltså en värdering. Liknande tankar finns i islam, där alla sveps i ett enkelt vitt tyg.'),
  V('En elev har skrivit: ”Judar tror inte på något liv efter döden.” Vilken ändring blir mest riktig?', '”Många judar betonar livet här, och en del tror på en kommande värld.”',
    [['”Alla judar tror på en kommande värld, och få bryr sig om livet här.”','Stämmer ordet ”alla” för någon religion?'],['”Judar tror exakt som kristna, men de använder andra ord för det.”','Är två religioner lika bara för att de har samma rötter?']],
    ['Finns det en enda åsikt som alla i en religion delar?','Leta efter ord som ger plats för olikheter, till exempel ”många” och ”en del”.'],
    'Inom judendomen finns flera svar. Många lägger vikten vid hur man lever nu. En del hoppas på en kommande värld. Eleven behöver visa variationen.'),
  T('Efter en begravning samlas ofta släkt och vänner. De äter något och berättar om den som har dött. Vad kallas samlingen? Ordet börjar på minnes-.', 'minnesstund', ['minnesstunden','en minnesstund','minnestund','minnesstunder','minnes stund'],
    [['minnessten','En minnessten står på en plats. Vad kallas tiden man har tillsammans?'],['minnestal','Talet är en del av samlingen. Vad kallas hela samlingen?']],
    ['Vad gör man där: minns eller planerar?','Andra delen av ordet betyder en kort tid.'],
    'Det är en minnesstund. Den finns ofta både efter religiösa och humanistiska begravningar. Berättelserna hjälper dem som sörjer att känna att de inte är ensamma.', 'Första delen är ”minnes-”. Vilket ord betyder en kort tid?'),
  O('En judisk familj har mist sin farfar, som blev 89 år. Ordna det som händer, från början till slut.', ['Efter några veckor är de tillbaka i arbetet men går inte på fester än.','De tänder ett ljus på årsdagen, och det gör de sedan varje år.','Släkt och vänner följer farfar till graven.','Veckan efter begravningen är de hemma, och vänner kommer med mat.'], 'CDAB',
    ['Vilka ord i raderna säger när något händer?','Ordna tiderna från kortast till längst efter begravningen.'],
    'Först kommer begravningen (C), sedan en vecka hemma (D). Därefter återvänder de steg för steg (A), och minnet får en egen dag varje år (B). Traditionen ger sorgen tid. Familjer gör på olika sätt.', 'Hur lång tid har gått i varje rad? Vad händer först?'),
  N('En tidning frågade 150 personer hur de helst minns en äldre släkting (skrivet för övningen). 48 procent besöker graven och 22 procent ser på foton. Resten lagar släktingens recept. Hur många lagar receptet?', 45,
    [[30,'Det är procenten som är kvar. Hur många personer är 30 procent av 150?'],[72,'Det är de som besöker graven. Vilka frågas det efter?'],[105,'Det är de andra två grupperna. Hur många är kvar?']],
    ['Hur många procent är resten?','Räkna ut 10 procent av 150 och använd det.'],
    '100 − 48 − 22 = 30 procent. 10 procent av 150 är 15, så 30 procent är 45. En plats, en bild eller en smak kan alltså fylla samma behov av att minnas.'),
  V('På en humanistisk begravning berättar officianten länge om Gretas långa liv. Vänner spelar Gretas favoritmusik. Varför får det så stor plats?', 'För att livet som Greta har levt är det viktiga',
    [['För att talet ska hjälpa Greta till nästa liv','Vad tror många humanister händer efter döden?'],['För att man inte ska tala om att Greta har dött','Vad är en begravning till för?']],
    ['Vad är det man samlas kring om man inte talar om en gud?','Jämför med en kristen begravning, där hoppet om Gud har en egen plats.'],
    'Många humanister tror att man lever vidare i minnen och i det man har gjort. Därför står berättelsen om personen i centrum. Synen på döden syns i ceremonin.'),
  V('Filosofer skiljer på meningen med livet och mening i livet. Det första gäller varför allt finns. Det andra gäller det som känns viktigt i vardagen. Vilken fråga gäller mening i livet?', 'Vad gör en människas dagar värdefulla?',
    [['Varför finns det människor och djur på jorden?','Gäller frågan vardagen eller varför allt finns?'],['Finns det en plan bakom hela världen?','Kan en vanlig dag ge svaret på den frågan?']],
    ['Vilken fråga handlar om hur en dag kan kännas?','Ordet ”i” pekar på något inne i livet. Orden ”med livet” gäller helheten.'],
    'Frågan om värdefulla dagar kan besvaras utan att man vet varför allt finns. Därför kan en troende och en ateist ofta vara överens om vad som ger mening i livet.')
];
const D3 = [
  V('Varför blir Ilses jord liggande tom?', 'Ilse känner att det alltid finns mer tid.',
    [['Ilse har glömt hur man odlar.','Står det något om att Ilse har glömt sitt yrke?'],['Ilse vill att grannen ska göra arbetet.','Ber Ilse om hjälp under de första åren?']],
    ['Vad tänker Ilse varje dag?','Vad händer med ett beslut som alltid kan vänta?'],
    'När tiden inte tar slut finns ingen anledning att börja i dag. En del filosofer menar att tiden blir värdefull just för att den är begränsad. Andra håller inte med. Sagan prövar tanken.', EK),
  V('Bashir planterar träd som Bashir aldrig får se som stora. Vilken tanke om vad som finns kvar efter en människa passar bäst?', 'Det man gör för andra kan leva vidare.',
    [['Man finns kvar så länge någon minns ens namn.','Säger Bashir att någon ska veta vem som planterade?'],['Man föds på nytt som en del av naturen.','Talar Bashir om vad som händer med Bashir själv?']],
    ['Vem får nytta av skuggan?','Bashir har själv suttit under andras träd. Vet Bashir vilka som planterade dem?'],
    'Bashir tänker på dem som kommer sedan, inte på sitt eget namn. Många humanister tänker så. I islam ses ett planterat träd som en god gåva också till andra. Tanken går alltså att dela.', EK),
  V('En läsare säger: ”Sagan visar att ett evigt liv vore tomt. Då kan himlen inte vara något att hoppas på.” Vilken invändning kan en kristen eller muslim göra?', '”Ett liv hos Gud är något annat än samma vardag utan slut.”',
    [['”Ilse borde ha frågat Bashir om råd mycket tidigare.”','Handlar läsarens slutsats om vad Ilse gjorde eller om himlen?'],['”Sagan är påhittad, och därför kan den inte jämföras med något.”','Går det att lära sig något av en påhittad berättelse? Vilket sorts evigt liv handlar den om?']],
    ['Vilket sorts evigt liv handlar sagan om?','Läsaren drar en slutsats om en sak av något som gäller en annan. Vad skiljer dem åt?'],
    'I sagan fortsätter Ilses vanliga liv. Många troende tänker sig att livet hos Gud är av ett helt annat slag. Då träffar sagans kritik inte det hoppet.', EK),
  V('Vilken slutsats stöds av tabellen?', 'Olika syn på döden kan leda till liknande sätt att leva.',
    [['Synen på döden är i stort sett densamma i alla tre.','Vad står det i mittenkolumnen?'],['Synen på döden hör inte alls ihop med hur man vill leva.','Vad skulle någon på varje rad säga om sina skäl?']],
    ['Jämför kolumnerna en i taget. Vilken är mest olika?','Vad har de tre sista rutorna gemensamt?'],
    'Mittenkolumnen skiljer sig mycket, men i sista kolumnen handlar allt om att göra gott. Skälen är olika. Tabellen visar några vanliga tankar, inte vad alla tänker.',
    TABELL('Vanliga tankar', ['Synsätt','Efter döden','Viktigt nu'], [['islam','Gud dömer','hjälpa andra'],['hinduism','själen föds igen','handla rätt'],['humanism','livet är slut','göra gott']])),
  V('Kajsa säger: ”En begravning måste göras exakt som förr. Annars är det ingen riktig tradition.” Vilket exempel talar emot Kajsa?', 'Många familjer väljer egen musik, men bönerna är kvar.',
    [['Många familjer sjunger samma psalmer som för länge sedan.','Har något ändrats i exemplet? Stöder det Kajsa, eller talar det emot?'],['Många familjer har sin grav på en gammal kyrkogård.','Säger platsens ålder något om hur ceremonin går till?']],
    ['Behöver du ett exempel där allt är likadant, eller ett där något har ändrats?','Leta efter det exempel där en del är ny och en del är kvar.'],
    'Musiken är ny, men bönerna finns kvar. En tradition kan alltså ändras och ändå kännas igen. Så är det i många religioner och livsåskådningar. En del vill ha allt som förr, och andra vill ändra lite.'),
  N('En minneslund har plats för 480 ljus. På lördagen var 75 procent av platserna fyllda. På söndagen hade en tredjedel av ljusen brunnit ut och togs bort. Besökare tände 50 nya. Hur många ljus fanns där då?', 290,
    [[360,'Det är lördagens ljus. Vad hände på söndagen?'],[240,'Du har tagit bort ljusen. Vad gjorde besökarna sedan?'],[170,'Du har kvar den tredjedel som togs bort. Hur många ljus stod kvar?'],[410,'Du har lagt till de nya. Vad togs bort först?']],
    ['Hur många ljus stod där på lördagen?','Ta ett steg i taget: tre fjärdedelar av 480, bort med en tredjedel, och sedan de nya.'],
    '75 procent av 480 är 360. En tredjedel är 120, så 240 stod kvar. 240 + 50 = 290. Seden att tända ljus delas av människor med olika tro och utan tro.'),
  V('Ravi säger: ”Tanken att min farmors själ lever vidare ger mig tröst.” Någon svarar: ”Då är den bara påhittad.” Vad är fel i svaret?', 'Att något tröstar säger inte om det är sant eller falskt.',
    [['Att något tröstar visar tvärtom att det måste vara sant.','Kan också en felaktig uppgift kännas skön att tro på?'],['Att något tröstar gör det onödigt att tänka på om det är sant.','Bryr sig många människor om båda sakerna?']],
    ['Hänger tröst och sanning alltid ihop?','Pröva med något annat: ”Det tröstar mig att solen går upp i morgon.” Blir det falskt av att trösta?'],
    'Svaret blandar ihop två frågor: hur en tanke känns och om den stämmer. Frågan om själen går inte att avgöra med mätningar. Man kan tänka olika och ändå visa respekt.'),
  O('Ordna meningarna till ett resonemang om varför ritualer kan hjälpa den som sörjer.', ['Då kan det vara skönt att någon annan redan har bestämt hur man gör.','Den som sörjer kan följa dem ett i taget, tillsammans med andra.','När någon har dött är det ofta tungt att tänka och planera.','En ritual är just det: steg som många har gått före en.'], 'CADB',
    ['Vilken mening beskriver problemet?','”Då” bygger på meningen före. Vad syftar ordet ”dem” på?'],
    'Problemet (C) leder till ett behov (A). Ritualen svarar på behovet (D), och så hjälper den i praktiken (B). Resonemanget gäller både religiösa ritualer och andra.', 'Vad är det som gör att hjälp behövs? Vilken mening måste stå före ordet ”dem”?'),
  V('Rosa var kristen och blev 92 år. Sonen Tomas är humanist. Familjen planerar begravningen. Vilken lösning visar respekt för båda?', 'Prästen leder gudstjänsten, och Tomas håller ett eget tal.',
    [['Tomas väljer allt, för det är de levande som är där.','Vad var viktigt för Rosa?'],['Alla måste be högt, eftersom Rosa själv var kristen.','Vad händer med den som inte tror?']],
    ['Vad var viktigt för Rosa, och vad är viktigt för Tomas?','Pröva varje lösning på båda. Får båda plats?'],
    'Rosas tro får styra gudstjänsten, och Tomas kan minnas med egna ord. I många familjer finns flera synsätt. Man kan stå bredvid en ritual utan att dela tron bakom den.')
];

omrade({ arskurs:9, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak9-livet-och-doden', spar:1, uppgift:D1[3] }, { del:'religion-ak9-livet-och-doden', spar:1, uppgift:D1[4] },
    { del:'religion-ak9-livet-och-doden', spar:2, uppgift:D2[2] }, { del:'religion-ak9-livet-och-doden', spar:2, uppgift:D2[7] },
    { del:'religion-ak9-livet-och-doden', spar:3, uppgift:D3[3] }, { del:'religion-ak9-livet-och-doden', spar:3, uppgift:D3[4] }
  ],
  delar:{
    'religion-ak9-livet-och-doden': {
      titel:'Livet och döden',
      forklaring:[
        'Vad gör livet värdefullt, och vad händer när det tar slut? Det är [[livsfrågor|livsfråga]]. De har inget svar som går att slå upp. Religioner och livsåskådningar ger olika svar, och människor inom samma tradition tänker också olika.',
        'Många kristna och muslimer hoppas på ett liv hos Gud. Kristna talar ofta om [[uppståndelse]]. Många judar betonar livet här och nu, och en del tror på en kommande värld. Många hinduer och buddhister tror på [[återfödelse]]. Många humanister menar att livet tar slut men att man lever vidare i minnen.',
        'Synen på döden märks i [[ritual]]er. De hjälper också de levande att ta farväl, få stöd och minnas. [[Sorg]] kan se ut på många sätt, och inget av dem är fel.',
        'De här frågorna kan kännas tunga. Du behöver inte bära dem själv. Prata med en vuxen hemma eller med elevhälsan på skolan. Du kan också ringa BRIS på 116 111.'
      ],
      exempel:{ titel:'Exempel: Förstå en ritual', steg:[
        'I Japan firar många buddhister obon på sommaren. Då minns man släktingar som har levt före en.',
        'Vad gör man? Familjer städar gravarna, tänder lyktor och äter tillsammans.',
        'Vad kan det uttrycka? En del ser lyktorna som en hälsning som visar vägen för släktens andar. Andra ser dem som en vacker tradition.',
        'Vad betyder det för de levande? Släkten träffas, och barnen får höra om äldre generationer.',
        'Slutsats: Tre frågor hjälper dig att förstå en ritual. Vad gör man, vad uttrycker det, och vad ger det dem som är med?'] },
      ord:{ 'livsfråga':'En stor fråga om livet som inte har ett säkert svar.', 'uppståndelse':'Att leva igen efter döden, hos Gud.', 'återfödelse':'Tanken att något förs vidare till ett nytt liv efter döden.', 'ritual':'En handling som görs på ett bestämt sätt vid viktiga tillfällen.', 'sorg':'Det man kan känna när man har mist någon eller något viktigt.',
        'begravning':'En ceremoni där man tar farväl av någon som har dött.', 'minnesstund':'En samling efter begravningen där man äter och berättar minnen.', 'minneslund':'En plats på en kyrkogård där många minns tillsammans, utan egna gravstenar.', 'själ':'Det i människan som många tror finns kvar när kroppen dör.', 'barmhärtig':'Som förlåter och visar godhet.', 'svepa':'Här: att varsamt linda in i tyg.',
        'officiant':'Den som leder en ceremoni.', 'humanist':'Här: en person med en livsåskådning utan gud, där människan och ansvaret för andra är viktigast.', 'medkänsla':'Att märka när någon har det tungt och vilja hjälpa.', 'tradition':'Något som har gjorts på liknande sätt länge.', 'tröst':'Något som gör att det känns lite bättre när man är ledsen.' },
      antal:8, spar:{ 1:D1, 2:D2, 3:D3 },
      skriv:{
        uppgift:'Förklara varför ritualer kan vara viktiga när en gammal människa har dött, vad man än tror. Använd två livsåskådningar som exempel och jämför dem. Skriv sakligt, inte om dig själv. Skriv 6–8 meningar.',
        checklista:['Jag beskriver en ritual från två olika livsåskådningar.','Jag skriver minst en likhet och en skillnad.','Jag förklarar vad ritualerna kan ge dem som lever.','Jag har skrivit 6–8 meningar.'],
        exempel:'En ritual är … I judendomen är det vanligt att … Många humanister …',
        modell:{
          1:'En ritual är en handling som man gör på ett bestämt sätt. I islam ber släkt och vänner en gemensam bön före begravningen. På en humanistisk begravning håller någon ofta ett tal om personens liv. En skillnad är att bönen riktas till Gud, men det gör inte talet. En likhet är att människor samlas. Då får den som sörjer stöd av andra.',
          2:'Människor har ritualer när någon har dött, både med och utan religion. Många hinduer samlas vid en ceremoni ungefär två veckor efter kremeringen. De tänker att själen är på väg till ett nytt liv. På en kristen begravning talar prästen ofta om hoppet om ett liv hos Gud. Synen på vad som händer är alltså olika. Ändå gör ritualerna något liknande för familjen. De ger en bestämd tid att ta farväl, och ingen behöver vara ensam.',
          3:'En ritual kan ha två uppgifter på samma gång. Den uttrycker vad man tror, och den hjälper dem som lever. I judendomen är de närmaste ofta hemma i en vecka medan vänner kommer på besök. Traditionen säger därmed att sorg får ta tid. Humanister har inga lika bestämda regler, så familjen får forma ceremonin själv. Det ger frihet, men det kan också bli mer att bestämma. Båda sätten samlar människor runt minnet av en person. Därför kan ritualer vara viktiga också för den som inte tror på ett liv efter döden.' } }
    }
  }
});
})();
/* === SLUT: etik-och-livsfragor === */
