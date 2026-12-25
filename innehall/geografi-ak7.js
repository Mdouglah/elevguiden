/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 7: Geografiska förhållanden, mönster och processer. Invånare: FN World Population Prospects 2024 (år 2025), avrundat. Stad och landsbygd: FN World Urbanization Prospects 2025. Övriga platser och personer är påhittade. */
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

/* Tre lika stora rutor. Varje prick är 10 invånare. */
const RUTOR = (() => { const P = [['A', 5, 7], ['B', 105, 12], ['C', 205, 3]], plats = [[15,15],[45,20],[75,14],[28,40],[62,42],[16,66],[46,64],[76,68],[80,40],[30,82],[60,83],[12,42]];
  return { figure:`<svg viewBox="0 0 300 125" role="img" aria-label="Tre lika stora rutor. Varje ruta är en kvadratkilometer. Varje prick är 10 invånare. Ruta A har 7 prickar, ruta B har 12 prickar och ruta C har 3 prickar.">${P.map(([n, x, k]) => `<rect x="${x}" y="3" width="90" height="94" fill="none" stroke="currentColor" stroke-width="2"/>${plats.slice(0, k).map(([a, b]) => `<circle cx="${x + a}" cy="${b + 3}" r="4.5" fill="currentColor"/>`).join('')}<text x="${x + 45}" y="116" text-anchor="middle">Ruta ${n}</text>`).join('')}</svg>` }; })();
const HAMNVIK = TEXT('Hamnvik växer (skriven för övningen)',
  'För hundra år sedan bodde det bara några familjer i Hamnvik. Viken är djup och skyddad mot stora vågor. Därför kan båtar ligga säkert där även när det stormar.',
  'År 1930 byggde kommunen en väg till viken. Några år senare öppnade en fabrik som gör konserver av fisk. Fler människor flyttade dit för att arbeta. I dag har orten 4 000 invånare, en skola och två affärer.');
const LINH = TEXT('Två röster om en flytt (skriven för övningen)',
  'Linh är 24 år och kommer från en liten by i Vietnam. Familjen odlar ris. Maskinerna gör i dag mycket av arbetet, så det finns inte jobb till alla syskon. Linh har flyttat till en stor stad och arbetar i en fabrik som gör elektronik. På kvällarna läser Linh en kurs i ekonomi. ”Här kan jag både arbeta och studera”, säger Linh. ”Men hyran är hög, och jag bor trångt.”',
  'Linhs farbror Tuan bor kvar i byn. ”De unga skickar hem pengar, och vi har kunnat laga taket”, säger Tuan. ”Men bussen går inte lika ofta längre, för vi är färre som åker. Skolan har också fått färre klasser. Jag saknar ljudet av alla som spelade boll på kvällarna.”');
const STAD = TABELL('Var människor bor, av 100 i världen', ['Plats','1950','2025'], [['Städer med minst 50 000','20','45'],['Mindre orter','40','36'],['Landsbygd','40','19']]);

const S1 = [
  N('Varje ruta på bilden är 1 kvadratkilometer. Varje prick är 10 invånare. Hur många invånare bor i den ruta där det bor tätast?', 120,
    [[12,'Du har räknat prickarna. Hur många invånare är varje prick?'],[70,'Du har räknat i ruta A. Finns det någon ruta med fler prickar?'],[220,'Så många är det i alla rutor ihop. Hur många bor i bara en av dem?']],
    ['I vilken ruta ligger prickarna tätast?','Räkna prickarna i den rutan. Varje prick räknas som tio personer.'],
    'I ruta B finns 12 prickar. 12 · 10 = 120 invånare. Rutan är 1 kvadratkilometer, så befolkningstätheten är 120 invånare per km².', RUTOR),
  V('Addis Abeba är huvudstad i Etiopien. Staden ligger nära ekvatorn, ungefär 2 400 meter över havet. Nere i låglandet är det mycket hett. Vad är en trolig orsak till att många bor på höglandet?', 'Där är det svalare, och jorden går bra att odla.',
    [['Där är det varmare, och snön smälter tidigt på våren.','Blir det varmare eller kallare när man kommer högre upp?'],['Där är luften torrare, och ingen behöver mycket vatten.','Behöver människor vatten överallt? Vad händer med värmen på hög höjd?']],
    ['Hur ändras temperaturen när man kommer högre upp?','Nära ekvatorn kan det vara skönt att det är några grader kallare. Vad behöver växterna mer?'],
    'Högt uppe är det svalare än i det heta låglandet. På Etiopiens högland regnar det också mer, och jorden är bördig. Bördig betyder att det växer bra där. Höga platser är alltså inte alltid glesbefolkade.'),
  V('Kiruna ligger långt norrut. Vintern är lång, och det går knappt att odla där. Ändå växte en stad fram omkring år 1900. Vad är den viktigaste orsaken?', 'Man började bryta järnmalm där.',
    [['Man hittade bördig jord vid berget.','Går det att odla mycket så långt norrut? Vad finns i berget?'],['Man fick kortare vintrar där.','Har vintern försvunnit? Vad kan ge människor lön utan att de odlar?']],
    ['Vad kan få människor att flytta till en plats med lång vinter?','Tänk på vad som finns i marken under staden.'],
    'Gruvan gav arbete. Järnvägen gjorde att malmen kunde fraktas bort. Jobb kan alltså vara en starkare orsak än klimatet.'),
  T('År 1950 bodde en av fem människor i en större stad. I dag är det nästan varannan. Vad kallas det när en allt större del av befolkningen bor i städer?', 'urbanisering', ['urbaniseringen','urbanisation','en urbanisering'],
    [['migration','Migration är alla sorters flyttningar, även mellan länder. Vilket ord gäller just städer?'],['befolkningstäthet','Det ordet säger hur tätt människor bor. Vilket ord beskriver förändringen från land till stad?']],
    ['Vilket ord liknar engelskans urban, som betyder att något hör till staden?','Ordet börjar på u och slutar på ering.'],
    'Det heter urbanisering. Städer växer när människor flyttar dit, men också när det föds fler där än det dör.', 'Ordet börjar på u. Vad heter det när fler och fler bor i städer?'),
  O('Talen visar ungefär hur många som bodde på varje kvadratkilometer år 2025. Ordna länderna från glesast till tätast.', ['Vietnam: 300','Mongoliet: 2','Kenya: 100','Namibia: 4'], 'BDCA',
    ['Betyder ett litet tal att det bor tätt eller glest?','Börja med det land som har minst antal på varje kvadratkilometer.'],
    'Mongoliet (B) är glesast, sedan Namibia (D), Kenya (C) och Vietnam (A). Mongoliet och Namibia har stora torra områden.', 'Glest betyder att det bor få på varje kvadratkilometer. Vilket tal ska då stå först?'),
  V('Läs texten. Vilken orsak till att människor bor i Hamnvik har naturen skapat?', 'Att viken är djup och skyddad',
    [['Att det går en väg till viken','Vem gjorde vägen: naturen eller människor?'],['Att det finns en fabrik vid viken','Vem byggde fabriken: naturen eller människor?']],
    ['Vad fanns där redan innan någon byggde något?','Leta i det första stycket. Vad är det som gör att båtar kan ligga säkert?'],
    'Viken var djup och skyddad redan från början. Vägen och fabriken har människor byggt. Ofta samverkar naturens och människans orsaker.', HAMNVIK),
  V('Ett område kallas glesbefolkat. Vad vet du då säkert?', 'Få bor där jämfört med hur stort det är.',
    [['Ingen bor där, för marken är inte till nytta.','Betyder glest samma sak som tomt? Hur är det i norra Sverige?'],['Alla som bor där har långt till närmaste stad.','Kan det finnas en stad mitt i ett område med få invånare?']],
    ['Vilka två saker jämför man när man säger att det är glest?','Tänk på en biosal med 200 stolar och tio personer.'],
    'Glesbefolkat betyder att få människor bor på en stor yta. Det säger inget om hur viktigt området är eller hur alla där lever.'),
  V('Dubai ligger i en öken vid havet. Det regnar nästan aldrig. Ändå bor det över 3 miljoner människor där. Hur kan det fungera?', 'Handeln ger jobb, och maten köps till stor del från andra länder.',
    [['Regnet har ökat, och invånarna odlar i dag själva nästan all sin mat.','Frågan säger hur mycket det regnar. Kan alla odla sin mat i sand?'],['Öknen är svalare nära havet, och folk behöver mindre mat där.','Behöver man mindre mat vid havet? Vad kan en rik hamnstad köpa?']],
    ['Måste maten växa på samma plats som människorna bor?','Tänk på vad en stor hamn och en stor flygplats kan föra med sig.'],
    'En stad behöver inte ligga bland åkrar. Med arbete, handel och transporter kan mat komma från andra platser. Dricksvattnet gör man till stor del av havsvatten.'),
  V('Tusen personer flyttar in i en kommun. Kommunens gränser är desamma. Vad händer med befolkningstätheten, alltså hur många som bor på varje kvadratkilometer?', 'Den ökar, för fler delar på samma yta.',
    [['Den är oförändrad, för ytan är densamma.','Ytan är densamma. Men är antalet människor detsamma?'],['Den minskar, för var och en får mindre yta.','Var och en får mindre yta. Bor man då tätare eller glesare?']],
    ['Vad är det som ändras: människorna eller ytan?','Tänk dig ett klassrum där det kommer in fem elever till.'],
    'Befolkningstäthet är antalet invånare delat med ytan. När fler delar på samma yta blir talet större.')
];
const S2 = [
  N('År 2025 bodde det ungefär 40 miljoner människor i Kanada. Landet är ungefär 10 miljoner km² stort. Hur många invånare per km² är det i genomsnitt?', 4,
    [[0.25,'Du har delat ytan med människorna. Vad ska delas ut på vad?'],[400,'Du har räknat gånger. Vilket räknesätt passar när människor ska delas ut på en yta?'],[30,'Du har dragit bort. Hur många människor hamnar på varje kvadratkilometer?']],
    ['Ska människorna delas ut på ytan eller ytan på människorna?','Båda talen är i miljoner. Då kan du räkna med 40 och 10.'],
    '40 miljoner / 10 miljoner = 4 invånare per km². Kanada är glesbefolkat om man räknar på hela landet.'),
  V('Tabellen visar tre sorters platser. Siffrorna kommer från FN. Vad har hänt mellan 1950 och 2025?', 'De större städernas andel har mer än fördubblats.',
    [['De mindre orternas andel har vuxit snabbast av alla.','Jämför talen på den raden. Går de upp eller ner?'],['Landsbygdens andel är fortfarande den största av de tre.','Vilket tal är störst i kolumnen för 2025?']],
    ['På vilken rad ökar talet?','Räkna ut dubbelt så mycket som 1950 års tal. Jämför med 2025.'],
    'Andelen i städer med minst 50 000 invånare gick från 20 till 45 av 100. Det dubbla av 20 är 40, så andelen har mer än fördubblats. Den här förändringen kallas urbanisering.', STAD),
  V('Singapore är ett litet land med mycket hög befolkningstäthet. Vilken av orsakerna har människor skapat?', 'En hamn där fartyg från hela världen lastar om varor',
    [['Ett läge vid ett smalt sund som binder ihop två stora hav','Har människor gjort sundet? Eller fanns det redan?'],['Ett klimat som är varmt och ger regn hela året om','Kan människor bestämma hur mycket det regnar där?']],
    ['Vad skulle finnas kvar om inga människor hade varit där?','Dela in orsakerna i två högar: naturens och människans.'],
    'Läget och klimatet kommer från naturen. Hamnen har människor byggt. Men hamnen hade knappast blivit så stor utan läget. Orsakerna hör ihop.'),
  O('En ort växer fram i ett glesbefolkat bergsområde. Ordna från orsak till följd.', ['Gruvan anställer 300 personer.','Affärer och en större skola öppnar.','Man hittar koppar och öppnar en gruva.','Familjer flyttar till orten.'], 'CADB',
    ['Vad måste finnas innan någon kan få jobb där?','Skolan behöver bli större först när det finns fler barn. Vad händer då före det?'],
    'Gruvan öppnar (C) och anställer (A). Då flyttar familjer dit (D). När fler bor där behövs affärer och en större skola (B). De ger i sin tur ännu fler arbeten.', 'Varför skulle en familj flytta till bergen? Vad måste ha hänt före det?'),
  V('Floden Po i norra Italien kan svämma över. Ändå är slätten runt floden ett av de tätast befolkade områdena i landet. Vad är den bästa förklaringen?', 'Skördarna blir stora, och det finns gott om arbete.',
    [['Vattnet är varmt, och ingen behöver värme på vintern.','Vintern vid Po kan vara ganska kall. Vad ger en flodslätt i stället?'],['Marken är billig, och ingen annan vill bo där.','Området är ett av de tätaste. Verkar det som att ingen vill bo där?']],
    ['Vad kan en flod ge som är värt en viss risk?','Tänk på vad som händer med jorden på en slätt när floden lämnar kvar slam.'],
    'Floden har lagt jord med mycket näring på slätten. Där finns också industrier, vägar och stora städer. Människor väger fördelar mot risker och bygger till exempel vallar mot vattnet.'),
  V('De flesta i Kanada bor längst i söder, nära gränsen mot USA. Vilka två orsaker förklarar det bäst tillsammans?', 'Klimatet är mildare där, och handeln med grannlandet ger jobb.',
    [['Vattnet tar slut längre norrut, och alla floder rinner i söder.','Norra Kanada har väldigt många sjöar. Är det vatten som fattas där?'],['Lagen förbjuder städer i norr, och marken i söder är gratis.','Finns det städer i norr? Vad gör det krångligare att odla där?']],
    ['Hur ändras klimatet ju längre norrut man kommer i Kanada?','Leta efter ett svar där den ena orsaken är naturens och den andra är människans.'],
    'I söder är växtsäsongen längre. Där går det också många vägar och järnvägar till USA. En orsak från naturen och en från människan förstärker varandra.'),
  V('Läs texten. Vad visar den om urbanisering?', 'Samma flytt kan ge både vinster och förluster.',
    [['De som flyttar till en stad får det bättre på alla sätt.','Vad säger Linh om hyran och om bostaden?'],['De som bor kvar vill att alla ska flytta.','Vad är det farbror Tuan saknar i byn?']],
    ['Vad är bra för Linh, och vad är mindre bra?','Gör en lista med plus och minus för byn också.'],
    'Linh får arbete och kan studera, men bor trångt och dyrt. Byn får hjälp med pengar, men bussarna och klasserna blir färre. Följderna är olika för olika personer.', LINH),
  T('Runt floder och vulkaner finns ofta jord där skördarna blir stora. Vad kallas sådan jord? Skriv ordet som fattas: ___ jord.', 'bördig', ['bördig jord','bördigt','bördiga','fruktbar','fruktbar jord'],
    [['bra','Det stämmer, men geografer har ett särskilt ord. Vilket börjar på b och har fem bokstäver till?'],['odlad','Odlad jord kan också ge små skördar. Vilket ord säger att det växer bra?']],
    ['Vilket ord använder man om jord med mycket näring?','Ordet börjar på bö och slutar på ig.'],
    'Jorden är bördig. Floder lämnar slam med näring, och gammal vulkanaska blir ofta näringsrik jord. Därför har många slagit sig ner på sådana platser.', 'Vilket ord betyder att det växer mycket bra i jorden?'),
  V('Norrön är 50 km² och Sydön är 200 km² (skrivet för övningen). Det bor lika många på båda öarna. Vad stämmer?', 'Det är fyra gånger så tätt befolkat på Norrön.',
    [['Det är fyra gånger så tätt befolkat på Sydön.','Sydön är större. Får varje person då mer eller mindre plats?'],['Det är precis lika tätt befolkat på båda öarna.','Antalet är lika. Men delar de på lika stor yta?']],
    ['På vilken ö får varje person minst yta?','Pröva med ett tal. Tänk att det bor 1 000 personer på varje ö och räkna ut tätheten.'],
    'Med 1 000 personer blir det 20 per km² på Norrön och 5 per km² på Sydön. 20 är fyra gånger så mycket som 5. Mindre yta ger högre täthet när antalet är lika.')
];
const S3 = [
  V('Tabellen visar tre regioner. Vilken region talar tydligast emot att det är naturen som bestämmer var människor bor?', 'Region B, för där bor det tätt fast marken är torr.',
    [['Region A, för där bor det glest fast jorden är bördig.','Bra tanke. Men 60 per km² är inte så glest. Var är motsatsen mellan natur och täthet störst?'],['Region C, för där bor det tätt och det regnar ofta.','Stämmer inte det med att naturen spelar roll? Var går det emot?']],
    ['I vilken region skulle man vänta sig få invånare om bara naturen räknades?','Titta på regn och jord först. Gissa tätheten. Jämför sedan med den sista kolumnen.'],
    'I region B är det torrt och stenigt. Ändå bor det 350 per km². Där är oljehamnen den troliga orsaken. Naturen spelar roll, men den räcker inte som förklaring.',
    TABELL('Tre regioner (skrivet för övningen)', ['Region','Natur','Arbete','Per km²'], [['A','regn, bördig jord','små gårdar','60'],['B','torrt, sten','oljehamn','350'],['C','regn, bördig jord','fabriker','400']])),
  N('En kommun är 800 km² och har 40 000 invånare. Tio år senare bor där 48 000. Hur många fler invånare per km² är det då?', 10,
    [[60,'Det är tätheten efter tio år. Hur mycket har den ökat?'],[50,'Det är tätheten från början. Vad är den efter tio år?'],[8000,'Så många fler bor det i hela kommunen. Hur många blir det på varje kvadratkilometer?']],
    ['Vilka två tätheter behöver du jämföra?','Dela varje antal invånare med ytan. Du kan också dela ökningen direkt.'],
    '40 000 / 800 = 50 och 48 000 / 800 = 60. Skillnaden är 10 invånare per km². Du kan också räkna 8 000 / 800 = 10.'),
  V('Idris säger: ”Städer växer bara för att folk flyttar in från landet.” Vad har Idris missat?', 'Städer växer också när det föds fler än det dör där.',
    [['Städer växer också när folk flyttar ut till landet.','Blir det fler eller färre i staden om folk flyttar ut?'],['Städer växer bara om befolkningen i hela landet växer.','Kan en stad bli större fast landet har lika många invånare?']],
    ['På vilka två sätt kan antalet invånare öka i en stad?','Tänk på vad som kan hända på ett sjukhus i staden.'],
    'En stad växer när människor flyttar in. Den växer också när det föds fler än det dör. I många länder är det andra en stor del av ökningen. Ordet bara gör påståendet fel.'),
  V('Mongoliet har ungefär 2 invånare per km². Nästan hälften av alla i landet bor i huvudstaden Ulaanbaatar. Vilken slutsats passar bäst?', 'Landet är glest i genomsnitt, men huvudstaden är tätbefolkad.',
    [['Landet är så glest att alla har långt till närmaste granne.','Nästan hälften bor i samma stad. Har de långt till sina grannar?'],['Landet kan inte vara glest om så många bor i en stad.','Vad händer med genomsnittet när resten av landet är mycket stort?']],
    ['Kan två platser i samma land ha helt olika täthet?','Rita landet som ett stort papper. Sätt hälften av prickarna på en liten fläck.'],
    'Genomsnittet räknas på hela landet. Det döljer att så många bor på en liten yta. På den stora stäppen, alltså gräsmarken, bor det däremot få.'),
  V('En kommun ska bygga en vårdcentral så att så många som möjligt får nära dit. Vilket underlag är till störst hjälp?', 'En karta som visar antalet invånare i varje ruta på 1 km²',
    [['Ett tal som visar hela kommunens invånare per km²','Säger det talet var i kommunen folk bor?'],['En karta som visar kommunens sjöar, skogar och höjder','Den visar naturen. Vad behöver man veta om människorna?']],
    ['Vad måste kommunen veta om olika delar av kommunen?','Tänk dig att de flesta bor i norra delen. Vilket underlag kan visa det?'],
    'Kommunen behöver se var människor bor. Ett enda genomsnitt visar inte det. En karta med rutor visar mönstret inom kommunen. Sådana kartor kallas rutnätskartor.'),
  O('Så kan förändringar i jordbruket påverka en stad. Ordna från orsak till följd.', ['Fler söker arbete i staden.','Staden bygger nya bostäder och busslinjer.','Det behövs färre som arbetar på åkrarna.','En ny skördemaskin gör samma jobb som många personer.'], 'DCAB',
    ['Vad är det som förändras först: maskinerna eller staden?','Fråga vid varje rad: varför hände det? Svaret ska stå på raden före.'],
    'Maskinen (D) gör att det behövs färre på åkrarna (C). Då söker fler arbete i staden (A), och staden måste bygga (B). En förändring på landet kan alltså märkas långt bort.', 'Varför skulle fler vilja ha arbete i staden? Börja där förändringen startar.'),
  V('Land A har 500 invånare per km². Land B har 5. Kan man av talen veta i vilket land människor lever bäst?', 'Nej, talen visar bara hur tätt människor bor.',
    [['Ja, där färre bor får alla mer av landets pengar.','Finns det något om pengar i talen? Vad är det de mäter?'],['Ja, där fler bor finns det alltid bättre skolor.','Räcker det att många bor på en plats för att skolan ska bli bra?']],
    ['Vad mäter befolkningstäthet?','Tänk på vad du skulle behöva veta för att säga något om skolor, hälsa och arbete.'],
    'Befolkningstäthet säger hur många som delar på ytan. Det finns rika och fattiga länder både bland de täta och bland de glesa. För att jämföra hur människor lever behövs andra mått.'),
  V('Två områden har samma klimat, höjd och jord. Ändå bor det tio gånger så många i det ena. Vad bör man undersöka för att hitta orsaken?', 'Hur vägar, arbeten och historia skiljer sig åt',
    [['Hur mycket det brukar regna under ett helt år','Klimatet är lika i båda. Kan regnet då förklara skillnaden?'],['Hur bra olika växter växer i jorden','Jorden är lika i båda. Vad kan i stället vara olika?']],
    ['Vad vet du redan är lika i de två områdena?','Stryk naturens orsaker. Vilka orsaker finns kvar?'],
    'Naturen är lika och kan inte förklara skillnaden. Då måste man leta bland det människor har gjort: byggt vägar, startat företag, flyttat eller slagit sig ner tidigt på platsen.'),
  V('En planerare säger: ”Att bygga tätt kan spara jordbruksmark.” Vilket argument stöder det bäst?', 'I höga hus får många bostäder plats på liten yta.',
    [['I städer går det ofta fler bussar än på landet.','Det kan vara en fördel med städer. Men handlar det om mark att odla på?'],['I städer är marken ofta dyrare än på landet.','Priset säger något om läget. Men visar det att mer jord blir kvar?']],
    ['Vad är det som ska sparas enligt planeraren?','Pröva varje argument: leder det till att en åker kan vara kvar?'],
    'Om många bostäder ryms på en liten yta behöver man inte bygga på lika många åkrar. De andra argumenten kan vara sanna, men de handlar om något annat. Det finns också argument mot, till exempel att det blir mindre plats för parker.')
];

omrade({ arskurs:'7', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak7-var-bor-manniskor', spar:1, uppgift:S1[5] },
    { del:'geografi-ak7-var-bor-manniskor', spar:1, uppgift:S1[8] },
    { del:'geografi-ak7-var-bor-manniskor', spar:2, uppgift:S2[0] },
    { del:'geografi-ak7-var-bor-manniskor', spar:2, uppgift:S2[1] },
    { del:'geografi-ak7-var-bor-manniskor', spar:3, uppgift:S3[3] },
    { del:'geografi-ak7-var-bor-manniskor', spar:3, uppgift:S3[7] }
  ],
  delar:{
    'geografi-ak7-var-bor-manniskor':{
      titel:'Var bor människor?',
      forklaring:[
        'År 2025 bor det ungefär 8,2 miljarder människor på jorden. De bor inte jämnt utspridda. En del områden är [[tätbefolkade|tätbefolkat]], andra är [[glesbefolkade|glesbefolkat]].',
        '[[Befolkningstäthet]] visar hur många som bor på varje kvadratkilometer (km²). Man delar antalet invånare med ytan. Talet är ett [[genomsnitt]], så det kan dölja stora skillnader inom ett land.',
        'Naturen är en del av förklaringen: vatten, [[bördig jord]], klimat och höjd över havet. Människor har skapat andra orsaker: arbete, handel, hamnar, vägar och historia. Oftast samverkar flera orsaker.',
        '[[Urbanisering]] betyder att en allt större del av befolkningen bor i städer. Städer växer när människor flyttar dit och när det föds fler än det dör där.'
      ],
      exempel:{ titel:'Exempel: varför bor så många på ön Java?', steg:[
        'Java är en ö i Indonesien. Den är ungefär 7 procent av landets yta. Ändå bodde mer än hälften av alla invånare där år 2020.',
        'Naturens orsaker: jorden är bördig, bland annat tack vare gammal vulkanaska. Det regnar mycket.',
        'Människans orsaker: Java har stora städer, hamnar, fabriker och universitet.',
        'Slutsats: Java är tätbefolkat, och både naturen och människor har bidragit till det.'
      ] },
      ord:{
        'befolkningstäthet':'Hur många människor som bor på varje kvadratkilometer.',
        'tätbefolkat':'Många människor bor på en liten yta.',
        'glesbefolkat':'Få människor bor på en stor yta.',
        'bördig jord':'Jord med mycket näring, där det växer bra.',
        'urbanisering':'Att en allt större del av befolkningen bor i städer.',
        'genomsnitt':'Hur det skulle vara om allt var jämnt fördelat.',
        'landsbygd':'Områden utanför städerna, med åkrar, skog och små byar.',
        'höjd':'Hur högt över havet en plats ligger.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'På ön Miravo finns tre områden (skrivet för övningen). Kusten: mild vinter, hamn och fabriker. Dalen: bördig jord och en flod. Berget: kallt, brant och inga vägar. Förklara var på ön det troligen bor flest och var det bor minst. Ta med minst en av naturens orsaker och minst en av människans orsaker. Skriv 6–8 meningar.',
        checklista:['Jag skriver var det bor flest och var det bor minst.','Jag har med minst en av naturens orsaker.','Jag har med minst en av människans orsaker.','Jag har skrivit 6–8 meningar.'],
        exempel:'Jag tror att det bor flest människor vid … En orsak från naturen är att …',
        modell:{
          1:'Jag tror att det bor flest människor vid kusten. Vintern är mild där. Det är en orsak från naturen. Där finns också en hamn och fabriker som ger jobb. De är byggda av människor. Färst människor bor det troligen på berget, för där är det kallt och brant.',
          2:'Jag tror att kusten är den mest tätbefolkade delen av Miravo. En orsak från naturen är att vintern är mild. En orsak från människan är att hamnen och fabrikerna ger arbete. I dalen bor det troligen också ganska många, för jorden är bördig och floden ger vatten. Berget är säkert glesbefolkat. Det är kallt och brant, och därför går det knappt att odla. Dessutom finns inga vägar, så varor och människor har långt till resten av ön.',
          3:'Miravo har troligen flest invånare vid kusten och minst på berget. Först kan dalen ha varit viktigast. Där fanns bördig jord och vatten till åkrarna. När hamnen och fabrikerna byggdes fick kusten något som dalen saknade, nämligen många arbeten. Den milda vintern är en orsak från naturen, men den förklarar inte allt. Berget är kallt och brant, och ingen har byggt vägar dit. Naturens och människans orsaker förstärker varandra, för det kostar mycket att bygga väg där få bor. Därför tycker jag att man alltid måste titta på både natur och arbete.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 7: Geografins metoder och verktyg. Kartprojektioner. Förstoringen på Mercatorkartan är 1/cos(breddgraden). Ytor: FN:s och CIA World Factbooks uppgifter, avrundat. Personerna är påhittade. */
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

/* Rutnät för norra halvklotet. Cirklarna är lika stora på jordklotet. x = kartans vänsterkant, R = pixlar per radian.
   Mercator: höjden är R·ln tan(45°+b/2), och allt dras ut 1/cos b åt båda håll.
   Ytriktig (cylindrisk): höjden är R·sin b, bredden dras ut 1/cos b och höjden trycks ihop lika mycket. */
const NAT = (x, bredd, R, grader, mercator, namn) => { const rad = g => g * Math.PI / 180, bas = 128, t = n => Math.round(n * 10) / 10,
  Y = g => bas - R * (mercator ? Math.log(Math.tan(Math.PI / 4 + rad(g) / 2)) : Math.sin(rad(g))), k = g => 1 / Math.cos(rad(g)); let s = '';
  for (let i = 0; i <= 4; i++) s += `<line x1="${t(x + bredd * i / 4)}" y1="8" x2="${t(x + bredd * i / 4)}" y2="144" stroke="currentColor" stroke-width="0.7"/>`;
  grader.forEach(g => { s += `<line x1="${x}" y1="${t(Y(g))}" x2="${x + bredd}" y2="${t(Y(g))}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 3"/><ellipse cx="${x + bredd * 0.625}" cy="${t(Y(g))}" rx="${t(10 * k(g))}" ry="${t(mercator ? 10 * k(g) : 10 / k(g))}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>`; });
  return s + `<rect x="${x}" y="8" width="${bredd}" height="136" fill="none" stroke="currentColor" stroke-width="1.5"/>` + grader.map(g => `<text x="${x + 4}" y="${t(Y(g) - 5)}">${g}°</text>`).join('') + `<text x="${x + bredd / 2}" y="162" text-anchor="middle">${namn}</text>`; };
const TRE = { figure:`<svg viewBox="0 0 300 168" role="img" aria-label="Rutnät från en Mercatorkarta. Tre cirklar är ritade: vid ekvatorn (0 grader), vid 40 grader nord och vid 60 grader nord. De har bredderna 20, 26 och 40 på bilden.">${NAT(40, 220, 60, [0, 40, 60], true, 'Rutnät på en Mercatorkarta')}</svg>` };
const TVA = { figure:`<svg viewBox="0 0 300 168" role="img" aria-label="Två rutnät med cirklar vid ekvatorn (0 grader) och vid 60 grader nord. Karta A: cirkeln vid ekvatorn är 20 bred och 20 hög. Den vid 60 grader är 40 bred och 40 hög. Karta B: cirkeln vid ekvatorn är 20 bred och 20 hög. Den vid 60 grader är 40 bred och 10 hög.">${NAT(4, 136, 60, [0, 60], true, 'Karta A')}${NAT(160, 136, 60, [0, 60], false, 'Karta B')}</svg>` };

const S1 = [
  V('I verkligheten är de tre cirklarna precis lika stora på jorden. Vad händer med dem på Mercatorkartan?', 'De ritas större ju längre norrut de ligger.',
    [['De ritas mindre ju längre norrut de ligger.','Jämför cirkeln vid 0 grader med den vid 60 grader. Vilken är störst?'],['De ritas lika stora vart de än flyttas.','Mät cirklarna med ögonen. Är de lika breda på bilden?']],
    ['Vilken av cirklarna är ritad störst?','Linjen vid 0 grader är ekvatorn. Gå sedan uppåt i bilden och jämför.'],
    'Vid 60 grader är cirkeln dubbelt så bred och dubbelt så hög som vid ekvatorn. Mercatorkartan drar ut allt mer ju närmare polerna man kommer.', TRE),
  T('Alla platta kartor förvränger jorden. Vilken modell av jorden visar både form och storlek rätt på samma gång?', 'jordglob', ['jordgloben','en jordglob','glob','globen','en glob','jordklot'],
    [['atlas','En atlas är en bok med platta kartor. Vilken modell är inte platt?'],['satellitbild','En bild är också platt. Vilken modell har samma form som jorden?']],
    ['Vilken form har jorden?','Tänk på en modell som man kan snurra på.'],
    'En jordglob är rund som jorden. Därför behöver inget dras ut eller tryckas ihop. Nackdelen är att man bara ser halva jorden åt gången.', 'Modellen är rund, precis som jorden. Vad heter den?'),
  V('På en Mercatorkarta ser Sverige större ut än Madagaskar, en ö utanför södra Afrika. I verkligheten är Madagaskar större. Vad beror det på?', 'Sverige ligger närmare en pol och förstoras mer.',
    [['Sverige ligger närmare ekvatorn och förstoras mer.','Vilket av länderna ligger längst från ekvatorn?'],['Sverige är ett land, men öar ritas alltid för små.','Spelar det någon roll om det är en ö? Vad avgör hur mycket något förstoras?']],
    ['Var på jorden ligger de två länderna?','Tänk på hur storleken ändras på en Mercatorkarta när man går från ekvatorn mot norr.'],
    'Madagaskar är ungefär 587 000 km² och Sverige ungefär 450 000 km². Sverige ligger långt från ekvatorn. Där förstorar Mercatorkartan ytan flera gånger.'),
  O('Fyra lika stora sjöar ligger på olika breddgrader. Breddgraden visar hur långt från ekvatorn en plats ligger. Ordna sjöarna efter hur stora de ser ut på en Mercatorkarta. Börja med den minsta.', ['Sjön vid 49° nord','Sjön vid 5° nord','Sjön vid 68° nord','Sjön vid 30° nord'], 'BDAC',
    ['Vilken sjö ligger närmast ekvatorn, alltså 0 grader?','Ett större tal betyder längre från ekvatorn. Vad händer med storleken då?'],
    'Ju större breddgrad, desto mer förstorar kartan. Ordningen blir 5° (B), 30° (D), 49° (A) och 68° (C).', 'Växer eller krymper det som ritas när breddgraden blir större?'),
  V('Under en världskarta står det: ”Ytriktig projektion.” Vad kan du då lita på?', 'Att det går att jämföra hur stora länderna är',
    [['Att det går att se exakt vilken form länderna har','Vad måste en platt karta ge upp om ytan ska bli rätt?'],['Att det går att mäta alla avstånd med en linjal','Ordet säger vad som är riktigt. Är det avstånd eller yta?']],
    ['Vilka två ord ser du i ordet ytriktig?','Vad är ytan på ett land? Är det formen, storleken eller avståndet?'],
    'På en ytriktig karta har alla ytor rätt storlek jämfört med varandra. Formerna blir däremot utdragna eller hoptryckta på en del platser.'),
  N('Vid 60 grader nord ritar Mercatorkartan allt dubbelt så brett som vid ekvatorn. En ö där är 6 cm bred på kartan. Hur många centimeter bred skulle ön vara om den låg vid ekvatorn?', 3,
    [[12,'Du har gjort ön bredare. Ritas den större eller mindre vid ekvatorn?'],[4,'Du har dragit bort 2. Vad betyder dubbelt så brett?'],[6,'Så bred är den vid 60 grader. Vad händer med bredden närmare ekvatorn?']],
    ['Ritas ön bredare eller smalare vid ekvatorn?','Vad är hälften av bredden på kartan?'],
    'Kartan har dragit ut ön till det dubbla. 6 / 2 = 3 cm. Så bred hade samma ö ritats vid ekvatorn.'),
  V('Vad är en kartprojektion?', 'Ett sätt att överföra jordens runda yta till en platt karta',
    [['Ett foto av jorden som är taget rakt ovanifrån av en satellit','En satellit ser bara en sida av jorden. Vad gör den som ritar hela jorden på papper?'],['Ett tal som visar hur många gånger kartan är förminskad','Det talet heter skala. Vad handlar ordet projektion om?']],
    ['Vilket problem har den som vill rita hela jorden på ett papper?','Jorden är rund och pappret är platt. Vad behövs däremellan?'],
    'En projektion är ett bestämt sätt att göra det runda platt. Det finns många projektioner. Alla förvränger något, men olika saker.'),
  V('Du har en ytriktig världskarta. Vilken fråga hjälper den dig bäst att svara på?', 'Vilken av två öknar är störst?',
    [['Vilken form har Islands kust?','Vad förvränger en ytriktig karta ofta? Räcker den när formen är viktig?'],['Vilken kurs ska flygplanet styra?','För det behövs rätt riktningar. Vad är det som är rätt på en ytriktig karta?']],
    ['Vad är riktigt på en ytriktig karta?','Pröva varje fråga: handlar den om storlek, form eller riktning?'],
    'Frågan om öknarna handlar om storlek. Den kan en ytriktig karta svara på. För form eller riktning är andra kartor bättre.'),
  V('På en Mercatorkarta ser Grönland mycket större ut än Algeriet i norra Afrika. Vad visar tabellen?', 'Algeriet är lite större än Grönland.',
    [['Grönland är lite större än Algeriet.','Jämför talen i tabellen. Vilket är störst?'],['Grönland är mycket större än Algeriet.','Det är så det ser ut på kartan. Vad säger talen?']],
    ['Vilket av talen är störst?','Lita på tabellen och inte på hur kartan ser ut.'],
    'Algeriet är ungefär 2,4 miljoner km² och Grönland ungefär 2,2 miljoner. Grönland ligger nära Nordpolen och förstoras därför mycket på Mercatorkartan.',
    TABELL('Yta, avrundat', ['Område','Yta'], [['Algeriet','2 400 000 km²'],['Grönland','2 200 000 km²']]))
];
const S2 = [
  V('Alla fyra cirklarna är lika stora på jorden. Vilken karta är ytriktig, alltså visar rätt storlek?', 'Karta B, för ytan blir densamma fast formen ändras.',
    [['Karta A, för alla cirklar är fortfarande helt runda.','Rund handlar om formen. Är cirklarna lika stora på karta A?'],['Karta B, för alla cirklar är lika breda och lika höga.','Titta på den övre figuren på karta B. Är den lika bred som den undre?']],
    ['På vilken karta tar de två figurerna lika mycket plats?','På karta B är den övre dubbelt så bred men hälften så hög. Vad blir det för yta?'],
    'På karta B är den övre figuren dubbelt så bred men hälften så hög. Då är ytan densamma. På karta A har formen blivit rätt, men ytan är fyra gånger så stor.', TVA),
  N('Vid ungefär 70 grader nord drar Mercatorkartan ut allt 3 gånger på både bredden och höjden. En ö skulle ta upp 2 cm² om den låg vid ekvatorn. Hur många cm² tar den upp vid 70 grader?', 18,
    [[6,'Du har räknat med bredden. Vad händer med höjden samtidigt?'],[5,'Du har lagt ihop talen. Vad betyder det att något dras ut 3 gånger?'],[36,'Räkna en gång till. Hur många gånger större blir ytan om båda hållen blir 3 gånger så långa?']],
    ['Vad händer med en kvadrats yta när båda sidorna blir tre gånger så långa?','Rita en ruta. Rita sedan en som är tre gånger så bred och tre gånger så hög. Hur många små rutor får plats?'],
    'Bredden blir 3 gånger och höjden 3 gånger så stor. Ytan blir 3 · 3 = 9 gånger så stor. 9 · 2 = 18 cm².'),
  V('På en del världskartor är Antarktis ett brett band längs hela nederkanten. På en glob är Antarktis nästan rund. Vad har hänt?', 'Sydpolen är en punkt men har dragits ut till en linje.',
    [['Isen har ritats med på kartan men finns inte på globen.','Isen finns på båda. Vad har hänt med själva formen?'],['Kartan visar hur stort Antarktis var för länge sedan.','Kartan visar jorden i dag. Vad måste ändras när något runt blir platt?']],
    ['Hur stor är själva Sydpolen på en glob?','Tänk på kartans nederkant. Hur lång är den jämfört med en punkt?'],
    'På en glob möts alla linjer från norr till söder i en enda punkt vid polen. På en rektangulär karta blir punkten lika bred som hela kartan. Därför dras Antarktis ut till ett band.'),
  V('Många kartor på nätet bygger på Mercators projektion. Du zoomar in på några kvarter i en stad. Vilken fördel har projektionen då?', 'Gatornas vinklar och kvarterens form blir rätt.',
    [['Städernas storlek går att jämföra över hela jorden.','Förstoras en stad i norr lika mycket som en vid ekvatorn?'],['Avstånden mellan världsdelarna blir exakt rätta.','Ser man världsdelar när man har zoomat in på några kvarter?']],
    ['Vad gör Mercatorkartan rätt: vinklar eller ytor?','Tänk på vad du behöver när du ska svänga i en korsning.'],
    'Mercatorkartan har rätt vinklar. På ett litet område blir därför formen rätt, och ett gathörn ser ut som i verkligheten. Problemet med ytor märks först när man jämför platser långt från varandra.'),
  O('En redaktion ska göra en karta till en artikel. Ordna arbetet så att kartan passar syftet.', ['De tar reda på vad olika projektioner visar rätt.','De skriver under kartan vad som är förvrängt.','De bestämmer vad läsaren ska kunna jämföra.','De väljer den projektion som passar bäst.'], 'CADB',
    ['Kan man välja karta innan man vet vad den ska visa?','En av raderna handlar om en karta som redan är vald. Var hör den hemma?'],
    'Först bestäms syftet (C). Sedan jämför de projektioner (A) och väljer en (D). Till sist berättar de för läsaren vad som är förvrängt (B).', 'Vad måste redaktionen veta innan den kan välja?'),
  V('En skolatlas använder en karta där både form och yta blir lite fel. Varför kan det vara ett bra val?', 'Inget blir helt rätt, men inget blir heller mycket fel.',
    [['Allt blir helt rätt, eftersom de två felen tar ut varandra.','Kan två fel göra att både form och yta stämmer på en platt karta?'],['Ytan blir helt rätt, och då spelar formen ingen roll.','Läs frågan igen. Är det bara formen som blir lite fel?']],
    ['Vad måste man välja mellan när man gör jorden platt?','Tänk på en läsare som vill se hela världen utan att räkna på något.'],
    'En sådan karta kallas en kompromiss. Den passar när man vill ha en överblick över hela jorden. För att mäta ytor eller hålla en kurs är andra kartor bättre.'),
  N('Mercatorkartan drar ut länder mer och mer mot norr och söder. Vid en enda breddgrad blir storleken rätt. Vilken breddgrad är det? Skriv talet.', 0,
    [[90,'Breddgrad 90 är vid polerna. Drar kartan ut mycket eller lite där?'],[45,'Breddgrad 45 ligger halvvägs till polen. Drar kartan ut något där?']],
    ['Var på jorden drar kartan inte ut något alls?','Breddgraderna räknas från linjen mitt emellan polerna. Vilket tal börjar man på?'],
    'Det är breddgrad 0, alltså ekvatorn. Där blir storleken rätt. Ju längre bort från den man kommer, desto mer förstoras allt på Mercatorkartan.'),
  V('En ytriktig karta är uppklippt i haven, ungefär som ett apelsinskal. Då behöver länderna inte dras ut så mycket. Vad passar kartan sämst till?', 'Att följa en båtresa över Atlanten',
    [['Att visa var det finns regnskog','Finns regnskogen på land eller i havet? Vad är det som är uppklippt?'],['Att jämföra två länders storlek','Kartan är ytriktig. Vad betyder det för storleken?']],
    ['Vad är det som blir avbrutet på kartan?','Pröva varje uppgift: behöver man se ett helt hav?'],
    'Kartan är bra för allt som finns på land. Men haven är uppdelade i flikar, så en resa över Atlanten blir avbruten. Varje karta har något den är bra på och något den är mindre bra på.'),
  V('Tundra är mark i det kalla norr där inga stora träd växer. En tidning visar all tundra och all öken på en Mercatorkarta. Vad kan läsaren få för fel bild?', 'Att tundran tar större plats på jorden än den gör',
    [['Att öknen ligger längre norrut på jorden än den gör','Flyttar Mercatorkartan länder till en annan breddgrad? Vad ändrar den?'],['Att tundran är varmare och torrare än en öken är','Visar en karta med ytor hur varmt det är?']],
    ['Vilket av områdena ligger närmast polen?','Vad gör Mercatorkartan med ytor som ligger långt från ekvatorn?'],
    'Tundran ligger långt norrut och förstoras mycket. De största öknarna ligger närmare ekvatorn och förstoras mindre. En ytriktig karta hade varit rättvisare.')
];
const S3 = [
  N('Vid ungefär 75 grader nord drar Mercatorkartan ut allt 4 gånger på både bredden och höjden. En ö där tar upp 32 cm² på kartan. Hur många cm² skulle den ta upp om den låg vid ekvatorn?', 2,
    [[8,'Du har räknat med ett håll. Vad händer med det andra hållet?'],[4,'Du har delat med 8. Hur många gånger större blir ytan om båda hållen blir 4 gånger så långa?'],[512,'Du har gjort ön större. Ritas den större eller mindre vid ekvatorn?']],
    ['Hur många gånger större blir ytan när både bredd och höjd dras ut?','Räkna först 4 · 4. Dela sedan ytan på kartan med det talet.'],
    'Ytan har blivit 4 · 4 = 16 gånger så stor. 32 / 16 = 2 cm². Så lite plats hade ön tagit vid ekvatorn.'),
  O('Fyra öar är ritade på samma Mercatorkarta. Du vet hur mycket kartan förstorar ytan där varje ö ligger. Ordna öarna efter verklig storlek. Börja med den största.', ['12 cm² på kartan, ytan är förstorad 4 gånger','6 cm² på kartan, ytan är inte förstorad','10 cm² på kartan, ytan är förstorad 2 gånger','16 cm² på kartan, ytan är förstorad 16 gånger'], 'BCAD',
    ['Räcker det att titta på hur stor ön är på kartan?','Dela ytan på kartan med hur många gånger den är förstorad.'],
    'Utan förstoring blir öarna 3 cm² (A), 6 cm² (B), 5 cm² (C) och 1 cm² (D). Ordningen är B, C, A, D. Den ö som ser störst ut är alltså minst.', 'Vad måste du räkna bort innan du kan jämföra öarna?'),
  V('Ida spänner ett snöre mellan Stockholm och Tokyo på en glob. Snöret går långt norrut, över norra Ryssland. På en Mercatorkarta ser samma väg ut som en lång båge. Vad är sant om vägen?', 'Den är kortast i verkligheten, men kartan gör den böjd.',
    [['Den är en omväg, för ett rakt streck på kartan är kortast.','Jorden är rund. Vilken modell visar avstånden rätt?'],['Den är lika lång som ett rakt streck på samma karta.','Kartan drar ut det som ligger i norr. Kan man då mäta längden på kartan?']],
    ['Var visas avstånd rätt: på globen eller på den platta kartan?','Ett spänt snöre tar alltid den kortaste vägen. Vad har kartan gjort med området i norr?'],
    'Globen har jordens form, så snöret visar den kortaste vägen. Mercatorkartan drar ut områdena i norr. Därför ser vägen lång och böjd ut där.'),
  V('År 2025 ställde sig Afrikanska unionen bakom en kampanj för världskartor med rätta ytor. Unionen är ett samarbete mellan Afrikas länder. Vilket argument handlar om hur kartor påverkar vårt sätt att tänka?', 'Det som ritas litet kan också uppfattas som mindre viktigt.',
    [['Det som ritas litet har för få städer för att synas på kartan.','Påverkar antalet städer hur stort ett land ritas? Vad gör kartan med läsaren?'],['Det som ritas litet får fel kompassriktning mot alla andra länder.','Mercatorkartan har rätt vinklar. Vilket argument handlar om tankar och känslor?']],
    ['Vilket argument handlar om läsaren och inte om hur kartan räknas ut?','Tänk på hur man känner inför något som alltid visas stort.'],
    'Kampanjen menar att kartan påverkar hur vi ser på världen. Afrika är ungefär 30 miljoner km² men ser mycket mindre ut på en Mercatorkarta. Andra påpekar att även en ytriktig karta förvränger något, nämligen formen.'),
  V('Samir säger: ”Mercatorkartan är dålig. Den borde ingen använda.” Vad har Samir missat?', 'Den gjordes för att hålla en kurs, och det klarar den bra.',
    [['Den gjordes för att jämföra länder, och det klarar den bra.','Kan man lita på storleken på en Mercatorkarta?'],['Den gjordes för länge sedan, och då var länderna större.','Har länderna krympt? Vad använde sjömän kartan till?']],
    ['Vad är Mercatorkartan bra på?','En karta kan passa till en uppgift och passa sämre till en annan. Vilken är dess uppgift?'],
    'Mercatorkartan kom 1569 och har rätt vinklar. Ett rakt streck på kartan är en fast kompassriktning. Den är användbar till sjöss, men den passar inte för att jämföra storlek.'),
  V('På en ytriktig karta har en ö vid 60 grader blivit dubbelt så bred som vid ekvatorn. Vad måste kartan göra med öns höjd för att ytan ska stämma?', 'Göra den hälften så stor',
    [['Göra den dubbelt så stor','Då blir både bredd och höjd större. Vad händer med ytan?'],['Låta den vara oförändrad','Då är ön dubbelt så bred och lika hög. Är ytan då rätt?']],
    ['Hur räknar man ut ytan på en rektangel?','Pröva med en ruta som är 4 bred och 4 hög. Gör den 8 bred. Vilken höjd ger samma yta?'],
    'En ruta på 4 · 4 har ytan 16. Om bredden blir 8 måste höjden bli 2, för 8 · 2 = 16. Priset för rätt yta är alltså att formen ändras.'),
  V('En klass ska göra en världskarta med prickar som visar hur tätt människor bor. Vilken karta passar bäst?', 'Karta B, för täthet kräver att ytorna går att jämföra.',
    [['Karta A, för täthet kräver att alla länder har rätt form.','Täthet är antal per yta. Vad måste då vara rätt på kartan?'],['Karta C, för täthet kräver att alla fel är lika små.','Karta C är en möjlig kompromiss. Men vilken karta har inget fel alls i det som räknas här?']],
    ['Vad delar man med när man räknar ut hur tätt människor bor?','Leta efter den karta där just det är rätt.'],
    'Hur tätt prickarna ligger beror på hur stor yta landet får på kartan. Därför måste ytorna vara rätt. På karta A skulle länder i norr se glesare ut än de är.',
    TABELL('Tre kartor', ['Karta','Form','Yta'], [['A','rätt på små områden','mycket fel i norr'],['B','fel på många ställen','rätt'],['C','lite fel','lite fel']])),
  V('På en Mercatorkarta ser Kanada mer än dubbelt så stort ut som Kina. Vilken slutsats kan du dra med hjälp av tabellen?', 'Kartan överdriver Kanada, för en stor del ligger långt norrut.',
    [['Kartan stämmer för Kanada, för det talet är störst i tabellen.','Kanada är störst. Men är det dubbelt så stort som Kina?'],['Kartan överdriver båda lika mycket, för de är nästan lika stora.','Om båda överdrevs lika mycket, hur skulle de då se ut bredvid varandra?']],
    ['Hur stor är skillnaden mellan länderna enligt tabellen?','Jämför skillnaden i tabellen med skillnaden på kartan. Vilket land ligger närmast Nordpolen?'],
    'Skillnaden är bara några procent i verkligheten. Att den ser mycket större ut beror på läget. Stora delar av Kanada ligger norr om 60 grader, och där förstoras ytan minst fyra gånger.',
    TABELL('Yta, avrundat', ['Land','Yta'], [['Kanada','10,0 miljoner km²'],['Kina','9,6 miljoner km²']])),
  V('Kan någon göra en platt världskarta där både ytor och former är helt rätt överallt?', 'Nej, ytan på ett klot kan inte bli platt utan att något ändras.',
    [['Ja, men bara om en dator räknar ut var varje punkt ska ligga.','En dator räknar snabbt. Men kan den ändra att jorden är rund och pappret platt?'],['Ja, men bara om kartan är så stor att alla detaljer får plats.','Hjälper det att pappret är stort om det ändå är platt?']],
    ['Vad är själva problemet: för lite plats, för få uträkningar eller jordens form?','Tänk på alla projektioner du känner till. Vad har de gemensamt?'],
    'Matematiker har visat att det inte går. Därför finns det många projektioner i stället för en enda bästa. Man väljer karta efter vad den ska användas till.')
];

omrade({ arskurs:'7', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak7-varlden-pa-en-karta', spar:1, uppgift:S1[0] },
    { del:'geografi-ak7-varlden-pa-en-karta', spar:1, uppgift:S1[7] },
    { del:'geografi-ak7-varlden-pa-en-karta', spar:2, uppgift:S2[0] },
    { del:'geografi-ak7-varlden-pa-en-karta', spar:2, uppgift:S2[3] },
    { del:'geografi-ak7-varlden-pa-en-karta', spar:3, uppgift:S3[0] },
    { del:'geografi-ak7-varlden-pa-en-karta', spar:3, uppgift:S3[6] }
  ],
  delar:{
    'geografi-ak7-varlden-pa-en-karta':{
      titel:'Världen på en karta',
      forklaring:[
        'Jorden är rund, men en karta är platt. En [[kartprojektion]] är ett sätt att överföra det runda till det platta. Då måste något [[förvrängas|förvränga]]: form, yta, avstånd eller riktning.',
        '[[Mercatorkartan|mercator]] har rätt vinklar. Därför passar den när man ska hålla en kurs. Men den förstorar mer och mer ju längre från [[ekvatorn]] man kommer. Hur långt det är från ekvatorn visas med [[breddgrader|breddgrad]].',
        'En [[ytriktig]] karta visar rätt storlek på länder, men formerna blir utdragna eller hoptryckta. En kompromiss gör lite fel på både form och yta.',
        'Ingen platt karta är rätt i allt. Den som väljer karta börjar därför med frågan: Vad ska kartan användas till?'
      ],
      exempel:{ titel:'Exempel: vilken karta passar när man vill jämföra hur mycket skog olika länder har?', steg:[
        'Jag frågar först vad läsaren ska jämföra. Det är hur stora skogarna är, alltså ytor.',
        'På en Mercatorkarta skulle skogen i norra Kanada se mycket större ut än den är.',
        'På en ytriktig karta har alla ytor rätt storlek jämfört med varandra.',
        'Slutsats: Jag väljer en ytriktig karta. Länderna får lite ändrad form, men det gör inget här.'
      ] },
      ord:{
        'kartprojektion':'Ett sätt att överföra jordens runda yta till en platt karta.',
        'förvränga':'Dra ut eller trycka ihop så att något blir fel.',
        'mercator':'En kartprojektion från 1569 med rätt vinklar men för stora ytor nära polerna.',
        'ytriktig':'Alla ytor har rätt storlek jämfört med varandra.',
        'ekvatorn':'En tänkt linje runt jordens mitt, lika långt från båda polerna.',
        'breddgrad':'Visar i grader hur långt norr eller söder om ekvatorn en plats ligger. Ekvatorn är 0 och polerna är 90.',
        'pol':'Jordens nordligaste eller sydligaste punkt.',
        'kurs':'Den riktning som en båt eller ett flygplan styr åt.',
        'glob':'En rund modell av jorden.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Finland ser större ut än Kongo-Brazzaville på en Mercatorkarta. I verkligheten är de nästan lika stora. Kongo-Brazzaville ligger vid ekvatorn, och Finland ligger mellan 60 och 70 grader nord. Förklara för en kompis varför kartan ger fel bild. Berätta också vilken sorts karta som visar storleken rätt, och vad den kartan gör fel. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför Finland ser för stort ut.','Jag använder ordet ekvatorn eller breddgrad.','Jag skriver vad en ytriktig karta gör rätt och vad den gör fel.','Jag har skrivit 6–8 meningar.'],
        exempel:'Jorden är rund, men kartan är platt. Därför måste kartan …',
        modell:{
          1:'Jorden är rund, men kartan är platt. Därför måste något bli fel på kartan. Mercatorkartan gör länder större ju längre från ekvatorn de ligger. Finland ligger långt norrut och ser därför för stort ut. En ytriktig karta visar rätt storlek. Men på den kartan blir formen fel.',
          2:'Alla platta kartor förvränger jorden, för jorden är rund. Mercatorkartan drar ut länder mer och mer mot polerna. Finland ligger mellan 60 och 70 grader nord. Där blir ytan mer än fyra gånger för stor på kartan. Kongo-Brazzaville ligger vid ekvatorn och ritas nästan i rätt storlek. Därför ser Finland mycket större ut, fast länderna är nästan lika stora. En ytriktig karta visar rätt storlek, men formerna blir utdragna eller hoptryckta.',
          3:'När man gör den runda jorden platt måste man välja vad som ska bli rätt. Mercatorkartan har valt rätta vinklar, och det är bra för den som ska hålla en kurs. Priset är att ytorna växer med breddgraden. Vid 60 grader dras allt ut 2 gånger åt båda håll. Då blir ytan 4 gånger så stor. Därför ser Finland mycket större ut än Kongo-Brazzaville. En ytriktig karta visar storleken rätt, men då förvrängs formerna i stället. Man måste fråga vad kartan ska användas till innan man litar på den.'
        }
      }
    }
  }
});

})();
/* === SLUT: geografins-metoder-och-verktyg === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 7: Hållbar utveckling. Källor: WHO/UNICEF JMP 2025 (siffror för 2024), FAO, Världsbanken (Phnom Penh), OMVS (Senegalfloden). Personer och platser märkta (skrivet för övningen) är påhittade. */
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
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const PENH = TABELL('Vatten i Phnom Penh, Kambodjas huvudstad', ['Mått','1993','2006'], [['Vatten som försvann på vägen','72 %','6 %'],['Del av staden med ledningar','25 %','90 %'],['Timmar med vatten per dygn','10','24']]);

const S1 = [
  V('På en liten ö i havet regnar det nästan aldrig. Ön har vatten runt om på alla sidor. Varför kan de som bor där ändå ha brist på dricksvatten?', 'Havsvattnet är för salt att dricka.',
    [['Havsvattnet räcker inte till alla på ön.','Hur mycket vatten finns det i ett hav? Vad är det för sorts vatten?'],['Havsvattnet rinner bort under ön.','Försvinner havet? Vad är problemet med att dricka det?']],
    ['Vilken sorts vatten behöver människor dricka?','Tänk på hur det smakar om man får en kallsup i havet.'],
    'Havet är saltvatten. Människor behöver sötvatten, alltså vatten utan salt. Därför räcker det inte att det finns mycket vatten nära. Det måste vara rätt sorts vatten.'),
  V('I Silverdal regnar det mycket, och floden är full av vatten (skrivet för övningen). Ändå kommer det inget vatten ur kranarna. Vad är den troligaste orsaken?', 'Rören är trasiga, och det fattas pengar till nya.',
    [['Det regnar för sällan, och floden har torkat ut.','Vad står det i texten om regnet och floden?'],['Invånarna är för många, och floden räcker inte.','Hur mycket vatten finns det i floden, enligt texten?']],
    ['Vad måste finnas mellan floden och kranen?','Det finns gott om vatten i texten. Vad är det då som saknas?'],
    'Vattnet finns, men det når inte fram. Det kallas ekonomisk vattenbrist. Då behövs rör, pumpar och rening, inte mer regn.'),
  N('Asha hämtar vatten två gånger varje dag tillsammans med en vuxen. Varje tur tar 40 minuter. Sedan får byn en ny brunn, och varje tur tar 10 minuter. Hur många minuter sparar de varje dag?', 60,
    [[30,'Så mycket sparar de på en tur. Hur många turer går de varje dag?'],[80,'Så lång tid tog två turer förut. Hur lång tid tar de nu?'],[50,'Du har lagt ihop talen. Vill du veta summan eller skillnaden?']],
    ['Hur mycket kortare är en tur med den nya brunnen?','Räkna ut skillnaden för en tur. Tänk sedan på båda turerna.'],
    'En tur blir 40 − 10 = 30 minuter kortare. Två turer ger 2 · 30 = 60 minuter. Tiden kan användas till skola, arbete eller vila.'),
  T('En bonde leder vatten från en flod till sina åkrar. Då växer det även när det inte regnar. Vad kallas det?', 'bevattning', ['bevattningen','bevattna','konstbevattning','bevattnas','att bevattna'],
    [['vattning','Nära! Ordet för åkrar har två bokstäver till i början. Vilka?'],['avrinning','Det är när vatten rinner bort. Vad heter det när man ger åkern vatten?']],
    ['Vad gör bonden med åkern?','Ordet börjar på be och handlar om vatten.'],
    'Det kallas bevattning. Av allt sötvatten som människor använder går ungefär 70 procent till jordbruket.', 'Bonden ger åkern vatten. Vilket ord som börjar på be passar?'),
  V('År 2018 var det torka i Kapstaden i Sydafrika. Invånarna fick höra att kranarna kunde stängas av. Vad visar diagrammet?', 'De använde mindre än hälften så mycket vatten år 2018.',
    [['De använde mer än dubbelt så mycket vatten år 2018.','Vilken stapel är längst: den för 2015 eller den för 2018?'],['De använde nästan lika mycket vatten båda de här åren.','Jämför längden på staplarna. Är de nästan lika långa?']],
    ['Vilken stapel är kortast?','Hälften av 1 200 är 600. Var ligger 600 på axeln?'],
    'Förbrukningen gick från omkring 1 200 till omkring 500 miljoner liter per dag. Invånare, företag och bönder sparade tillsammans. Kranarna behövde aldrig stängas av.',
    STAPLAR('Vatten per dag i Kapstaden', 'miljoner liter', 1200, 400, [['2015', 1200],['2018', 500]])),
  O('I torra delar av Kenya bygger många byar sanddammar. Ordna det som händer.', ['Floden för med sig sand, som fastnar bakom muren.','Byborna bygger en låg mur tvärs över en flod som är torr.','I torrtiden hämtar byborna vatten ur sanden.','Vatten från regnet samlas mellan sandkornen.'], 'BADC',
    ['Vad måste finnas på plats innan sanden kan fastna?','Vattnet göms mellan sandkornen. Vad måste då ha kommit dit först?'],
    'Byborna bygger muren (B). När det regnar för floden med sig sand (A), och vatten samlas i sanden (D). I torrtiden finns vattnet kvar där, skyddat från solen (C).', 'Vad behövs först: muren, sanden eller vattnet?'),
  V('I ett torrt område pumpar bönderna upp mer grundvatten än vad regnet fyller på. Grundvatten är vatten nere i marken. Vad händer om det fortsätter i många år?', 'Brunnarna måste göras djupare och djupare.',
    [['Regnet måste öka mer och mer för varje år.','Kan regnet öka för att bönderna pumpar? Vad händer med vattnet i marken?'],['Åkrarna måste bli våtare och våtare.','De får vatten så länge det finns. Vad händer med vattnet nere i marken?']],
    ['Vad händer med ett sparkonto om man tar ut mer än man sätter in?','Tänk på hur högt vattnet står nere i marken. Åt vilket håll går det?'],
    'När man tar ut mer än som fylls på sjunker grundvattnet. Brunnar som inte är djupa nog blir torra. Till slut kan det ta slut eller bli för dyrt att pumpa.'),
  V('Några av Asiens stora floder börjar i bergen i Himalaya. Där finns snö och glaciärer, alltså stora ismassor. Varför rinner det vatten i floderna även när det inte regnar?', 'Snö och is smälter och fyller på floderna.',
    [['Havet rinner uppåt och fyller på floderna.','Åt vilket håll rinner en flod? Vad finns där floden börjar?'],['Marken blir varm och trycker upp vattnet.','Var finns det mycket fruset vatten? Vad händer med det i värmen?']],
    ['Vad händer med snö och is när det blir varmare?','Leta efter det som kan fungera som ett förråd av vatten högt uppe.'],
    'Snö och is är som ett förråd. När de smälter får floderna vatten, även under torra perioder. Därför är många oroliga när glaciärerna blir mindre av klimatförändringen.'),
  V('År 2024 drack ungefär 106 miljoner människor vatten direkt från sjöar, floder och liknande. Varför kan det vara farligt även om vattnet ser klart ut?', 'Bakterier är för små för att synas.',
    [['Vattnet blir farligt först när det luktar.','Luktar bakterier alltid? Vad kan man inte se?'],['Vatten från en sjö är alltid salt.','Är en sjö samma sak som ett hav? Vad kan finnas i vattnet?']],
    ['Kan man se allt som finns i ett glas vatten?','Tänk på vad ett vattenverk tar bort ur vattnet.'],
    'Bakterier och andra smittämnen syns inte utan mikroskop. Därför behöver vatten kontrolleras och renas. Klart betyder inte alltid säkert.')
];
const S2 = [
  N('En av fyra människor i världen saknade säkert dricksvatten hemma år 2024. Tänk dig en grupp på 800 personer som är som världen i miniatyr. Hur många i gruppen hade säkert dricksvatten?', 600,
    [[200,'Så många saknade det. Vilka frågar uppgiften om?'],[400,'Du har räknat med hälften. Hur stor del är en av fyra?'],[796,'Du har dragit bort 4. Vad betyder en av fyra i en grupp på 800?']],
    ['Frågar uppgiften om dem som har eller dem som saknar?','Dela gruppen i fyra lika stora delar. Hur många av delarna har säkert vatten?'],
    '800 / 4 = 200 personer saknade det. 800 − 200 = 600 hade säkert dricksvatten. I hela världen saknade 2,1 miljarder människor det, enligt WHO och UNICEF.'),
  V('Phnom Penh ligger vid stora floder. Titta på tabellen. Vad var det egentliga problemet år 1993?', 'Rören läckte, och de nådde bara en liten del av staden.',
    [['Floderna torkade ut, och de började rinna igen år 2006.','Staden ligger vid stora floder. Vad säger första raden om vart vattnet tog vägen?'],['Regnet minskade, och invånarna flyttade till andra städer.','Står det något om regn i tabellen? Vad mäter raderna?']],
    ['Saknades det vatten, eller nådde vattnet inte fram?','Läs första raden. Vad betyder det att 72 procent försvann på vägen?'],
    'Vattnet fanns, men mycket försvann genom läckor och stölder. Personalen lagade rören, satte upp mätare och byggde ut nätet. Problemet var alltså ekonomisk vattenbrist, och den gick att lösa. Stadens eget vattenverk ledde arbetet.', PENH),
  V('Windhoek är huvudstad i Namibia, ett mycket torrt land. Sedan 1968 renar staden en del av sitt avloppsvatten så noga att det går att dricka. Vad är den största vinsten?', 'Samma vatten kan användas flera gånger om.',
    [['Avloppsvattnet kan släppas ut i havet.','Windhoek ligger långt inne i landet. Vart går vattnet i stället efter reningen?'],['Regnvattnet behöver inte längre samlas in.','Renat vatten är bara en del av stadens vatten. Vad händer med det efter reningen?']],
    ['Vad händer med vattnet efter att det har renats?','I ett torrt land finns det lite nytt vatten. Hur kan man få det att räcka längre?'],
    'Staden gör dricksvatten av vatten som redan har använts. Då behövs mindre nytt vatten från dammar och brunnar. Vattnet kontrolleras noga innan det når kranarna.'),
  O('Aralsjön i Centralasien var en av världens största sjöar. Ordna händelserna från orsak till följd.', ['Stranden hamnar långt från fiskebyarna.','Vattnet från två floder leds ut till bomullsfält.','De som levde på fisket förlorar sitt arbete.','Mindre vatten når sjön, och den börjar krympa.'], 'BDAC',
    ['Vad gjorde människor med floderna?','En sjö krymper om mindre vatten rinner in. Vad händer sedan med stranden?'],
    'Från 1960-talet leddes mycket flodvatten till bomullsfälten (B). Då krympte sjön (D), och stranden flyttade sig bort från byarna (A). Fisket upphörde, och många blev utan arbete (C).', 'Varför krympte sjön? Börja med det människor ändrade.'),
  V('En t-shirt säljs i Sverige. Bomullen har odlats med bevattning i ett torrt land. Vad betyder det för vattnet?', 'Den som köper tröjan använder vatten från ett annat land.',
    [['Den som köper tröjan använder bara det vatten den tvättas i.','Var har bomullen vuxit? Vad behövde den för att växa?'],['Den som köper tröjan ger mer vatten till ett annat land.','Går vattnet till bomullslandet eller därifrån?']],
    ['Var gick det åt mest vatten: i affären eller på fältet?','Tänk på allt som har hänt med tröjan innan den hamnade i affären.'],
    'Vattnet som har gått åt för att odla och tillverka något kallas ibland virtuellt vatten. Det syns inte i tröjan. När vi köper varor påverkar vi vattnet på andra platser.'),
  V('På 1980-talet byggde Mali, Mauretanien och Senegal två dammar tillsammans i Senegalflodens område. De delar på elen och på kostnaderna. Varför kan det minska risken för konflikt?', 'Alla tre tjänar på att dammarna sköts väl.',
    [['Alla tre slipper bry sig om vattnet i floden.','Om de äger dammarna ihop, måste de då bry sig mer eller mindre?'],['Alla tre får exakt lika mycket regn varje år.','Kan ett avtal ändra regnet? Vad är det länderna delar på?']],
    ['Vad skulle hända med länderna om dammen gick sönder?','Tänk på ett lag där alla äger bollen. Vem vill att den ska hålla?'],
    'När man äger något ihop förlorar alla på bråk. Länderna måste mötas och komma överens. Samarbetet började 1972, och Guinea gick med 2006. Dammarna har också nackdelar, till exempel för fisket.'),
  T('Ett ökenland har nya rör, pumpar och rening. Men där finns inga floder, och grundvattnet är nästan slut. Är vattenbristen fysisk eller ekonomisk? Skriv ett av orden.', 'fysisk', ['fysiskt','fysiska','fysisk vattenbrist'],
    [['ekonomisk','Ekonomisk betyder att vattnet finns men inte når fram. Vad är det som saknas i det här landet?']],
    ['Finns det vatten i naturen i landet?','Det ena ordet betyder att vattnet inte räcker. Det andra betyder att det inte når fram.'],
    'Rören finns, men det finns för lite vatten i naturen. Det kallas fysisk vattenbrist. Vid ekonomisk vattenbrist finns vattnet, men rör, pumpar eller rening saknas.', 'Välj ett av de två orden i frågan. Vad saknas: vatten eller rör?'),
  V('I en by är det mest flickor och kvinnor som hämtar vatten. Det tar över en halvtimme om dagen. Byn får en kran på torget. Vilken följd handlar om något mer än själva vattnet?', 'Fler får tid till skola och arbete.',
    [['Fler får renare vatten att dricka.','Det är en viktig följd. Men handlar den om vattnet eller om något annat i livet?'],['Fler får närmare till en vattenkran.','Det är så förändringen börjar. Vad kan den leda till sedan?']],
    ['Vad kan man göra med en halvtimme som blir över varje dag?','Stryk de svar där ordet vatten är det viktigaste. Vad blir kvar?'],
    'Vatten nära hemmet ger tid. Då kan fler flickor gå i skolan och fler vuxna arbeta med något annat. Därför räknar FN vatten som en viktig del av hållbar utveckling.'),
  V('En stad vill att vattnet ska räcka när befolkningen växer. Vilken åtgärd gör att det går åt mindre vatten utan att någon får mindre?', 'Laga rör som läcker under gatorna',
    [['Bygga en ny och större damm uppe i bergen','Ger den staden mer vatten eller gör den att mindre går åt?'],['Stänga av kranarna varje natt','Får alla lika mycket som förut om kranarna stängs?']],
    ['Vilket vatten kommer aldrig någon till nytta?','Pröva varje förslag mot båda kraven i frågan.'],
    'Vatten som läcker ut under gatan kommer aldrig fram. När rören lagas går det åt mindre, men alla kan använda lika mycket som förut.')
];
const S3 = [
  V('I ett torrt område fyller regnet på grundvattnet med 3 500 m³ per hektar varje år. En hektar är en ruta på 100 gånger 100 meter. Vilken gröda kan bönderna odla år efter år utan att grundvattnet sjunker?', 'Hirs, för den behöver mindre än det som fylls på.',
    [['Ris, för det ger högst inkomst på varje hektar.','Hur mycket vatten kräver ris? Jämför med det regnet fyller på.'],['Grönsaker, för de ger mycket pengar för lite vatten.','Det är sant att de ger mycket per liter. Men ryms de inom 3 500 m³?']],
    ['Vilket tal i tabellen ska du jämföra med 3 500?','Stryk de grödor som kräver mer än det som fylls på.'],
    'Bara hirs håller sig under 3 500 m³. Grönsakerna ligger nära gränsen men går över. Bönderna kan också blanda grödor eller hitta sätt att spara vatten, så att grönsakerna ryms.',
    TABELL('Per hektar och år (skrivet för övningen)', ['Gröda','Vatten','Inkomst'], [['Ris','12 000 m³','900 dollar'],['Hirs','3 000 m³','400 dollar'],['Grönsaker','4 000 m³','700 dollar']])),
  N('En stad pumpar ut 200 miljoner liter vatten varje dag (skrivet för övningen). 30 procent läcker ut på vägen. Staden lagar rören, så att bara 10 procent läcker. Hur många miljoner liter mer når fram varje dag?', 40,
    [[20,'Skillnaden är 20 procent. Hur många miljoner liter är det av 200?'],[180,'Så mycket når fram efteråt. Hur mycket nådde fram förut?'],[60,'Så mycket läckte ut förut. Hur mycket läcker fortfarande?']],
    ['Hur mycket läckte ut före och efter lagningen?','Räkna ut 30 procent av 200 och 10 procent av 200. Jämför sedan.'],
    'Förut läckte 60 miljoner liter. Nu läcker 20 miljoner liter. 60 − 20 = 40 miljoner liter mer når fram, utan att staden pumpar mer.'),
  V('Etiopien har byggt en stor damm i Blå Nilen för att få el. Sudan och Egypten ligger längre ner längs vattnet. Dammen invigdes i september 2025, utan något bindande avtal mellan länderna. Vilken mening är neutral, alltså tar inte ställning?', 'Länderna har olika behov och är inte överens om reglerna.',
    [['Etiopien har rätt, eftersom floden börjar i landets berg.','Är det en beskrivning eller en åsikt? Vad skulle Egypten säga?'],['Egypten har rätt, eftersom landet har använt floden längst.','Är det en beskrivning eller en åsikt? Vad skulle Etiopien säga?']],
    ['Vilken mening skulle alla tre länderna kunna hålla med om?','Leta efter ord som visar att någon tar parti för ett land.'],
    'Etiopien behöver el. Egypten får nästan allt sitt vatten från Nilen. Sudan vill veta när vatten släpps ut. En neutral text beskriver behoven utan att säga vem som har rätt.'),
  V('År 2005 blev en damm klar i Kazakstan, mellan norra och södra Aralsjön. Den norra delen har sedan vuxit, och fisken har kommit tillbaka. Den södra delen har fortsatt att krympa. Vilken slutsats passar bäst?', 'En skadad sjö kan räddas till en del, men inte alltid helt.',
    [['En skadad sjö blir alltid precis som förut om man bara väntar.','Var det väntan som hjälpte den norra delen? Hur gick det för den södra?'],['En skadad sjö går aldrig att hjälpa, vad man än gör.','Vad hände i den norra delen efter 2005?']],
    ['Vad gick bra, och vad gick inte bra?','Slutsatsen måste stämma för båda delarna av sjön.'],
    'Dammen höll kvar vattnet i norr. Där kunde människor börja fiska igen. Men i söder räckte inte vattnet. Det visar att åtgärder kan hjälpa, och att det är bättre att förebygga skadan.'),
  V('Forskare har räknat händelser mellan länder som delar floder. Samarbete är vanligare än konflikt. Ändå tror många tvärtom. Vad kan vara en förklaring?', 'Bråk blir oftare nyheter än möten som går bra.',
    [['Bråk om vatten slutar nästan alltid med krig.','Vad säger forskarna är vanligast? Kan det då stämma?'],['Bråk om floder är något helt nytt i historien.','Människor har delat floder länge. Vad avgör vad vi får höra om?']],
    ['Varifrån får de flesta sin bild av andra länder?','Jämför två rubriker: ”Länder bråkar om flod” och ”Länder hade möte om flod”. Vilken skulle du klicka på?'],
    'Nyheter handlar ofta om problem. Det gör att vi kan överskatta hur vanliga konflikter är. Därför är det bra att fråga vad som händer när det inte står i tidningen.'),
  V('Många i en by saknar vatten hemma. Du vill veta om bristen är fysisk eller ekonomisk. Vilken uppgift behöver du mest?', 'Hur mycket vatten det finns i naturen runt byn',
    [['Hur många i byn som saknar en egen kran hemma','Den uppgiften visar att det är brist. Men visar den varför?'],['Hur mycket vatten en person dricker på en dag','Det visar hur mycket som behövs. Men finns vattnet eller inte?']],
    ['Vad är det som skiljer de två sorternas vattenbrist åt?','Vid den ena finns det vatten som inte når fram. Vad måste man då mäta?'],
    'Om det finns gott om vatten nära byn är bristen ekonomisk. Då behövs rör och rening. Om det finns för lite är den fysisk, och då behövs andra lösningar. Man måste veta orsaken innan man väljer lösning.'),
  O('Tre länder delar en flod och litar inte på varandra. Ordna stegen mot ett avtal som fungerar.', ['De kontrollerar varje år att avtalet följs.','De får siffror som alla tre litar på.','De mäter flodens vatten tillsammans.','De skriver ett avtal som bygger på siffrorna.'], 'CBDA',
    ['Kan man komma överens om hur vattnet ska delas innan man vet hur mycket det är?','Ett steg handlar om att följa upp. Var i ordningen hör det hemma?'],
    'Först mäter de tillsammans (C). Då får de siffror som alla litar på (B). Avtalet kan bygga på dem (D). Till sist måste någon kontrollera att det följs (A).', 'Vad behöver länderna veta innan de kan skriva ett avtal?'),
  V('I ett land ökar andelen med säkert dricksvatten från 50 till 60 procent. Samtidigt växer befolkningen från 10 till 15 miljoner (skrivet för övningen). Vad har hänt?', 'Andelen har blivit bättre, men fler människor saknar säkert vatten.',
    [['Andelen har blivit bättre, och därför är det färre som saknar säkert vatten.','Räkna ut hur många som saknar vatten före och efter. Blir det färre?'],['Andelen har blivit sämre, för befolkningen har vuxit så snabbt.','Gick procenten upp eller ner? Vad är det befolkningen påverkar?']],
    ['Hur många miljoner är 50 procent av 10? Hur många är 40 procent av 15?','Andelen som saknar är det som är kvar upp till 100 procent.'],
    'Förut saknade 50 procent av 10 miljoner det, alltså 5 miljoner. Nu saknar 40 procent av 15 miljoner det, alltså 6 miljoner. Man behöver titta på både andel och antal.'),
  V('En by väljer mellan en lång vattenledning och en sanddamm. Vilket argument för sanddammen handlar om att den ska fungera under lång tid?', 'Byborna kan själva sköta och laga den.',
    [['Byborna kan ha den klar före nästa regn.','Det handlar om hur snabbt det går. Vilket argument handlar om åren efteråt?'],['Byborna betalar mindre än för en ledning.','Det handlar om kostnaden i början. Vad behövs när något går sönder?']],
    ['Vad brukar hända med saker som ingen kan laga?','Pröva varje argument: gäller det början eller många år framåt?'],
    'Alla tre är argument för dammen, men de handlar om olika saker: tid, pengar och skötsel. En lösning håller längre om de som använder den kan sköta den.')
];

omrade({ arskurs:'7', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak7-vatten-globalt', spar:1, uppgift:S1[1] },
    { del:'geografi-ak7-vatten-globalt', spar:1, uppgift:S1[6] },
    { del:'geografi-ak7-vatten-globalt', spar:2, uppgift:S2[1] },
    { del:'geografi-ak7-vatten-globalt', spar:2, uppgift:S2[5] },
    { del:'geografi-ak7-vatten-globalt', spar:3, uppgift:S3[5] },
    { del:'geografi-ak7-vatten-globalt', spar:3, uppgift:S3[7] }
  ],
  delar:{
    'geografi-ak7-vatten-globalt':{
      titel:'Vatten – en global resurs',
      forklaring:[
        'Nästan allt vatten på jorden är saltvatten. Bara en liten del är [[sötvatten]], och det mesta av det är is eller [[grundvatten]]. Jordbruket använder mest sötvatten, till [[bevattning]].',
        'År 2024 saknade 2,1 miljarder människor säkert dricksvatten hemma. Vid [[fysisk vattenbrist]] finns det för lite vatten i naturen. Vid [[ekonomisk vattenbrist]] finns vattnet, men rör, pumpar eller rening saknas.',
        'Många floder rinner genom flera länder. Då kan det ena landets [[damm]] påverka det andra. Det kan leda till [[konflikt]], men länder som delar floder samarbetar oftare än de bråkar.',
        'Det finns många lösningar. Vilken som passar beror på vad som är orsaken till bristen.'
      ],
      exempel:{ titel:'Exempel: vilken sorts vattenbrist har byn?', steg:[
        'En by i bergen får mycket regn, och bäcken rinner året runt (skrivet för övningen).',
        'Vattnet är smutsigt, och byn har ingen rening.',
        'Jag frågar: Finns det vatten i naturen? Ja. Når det fram rent till husen? Nej.',
        'Slutsats: Det är ekonomisk vattenbrist. Byn behöver rening och rör, inte mer regn.'
      ] },
      ord:{
        'sötvatten':'Vatten utan salt, som vi kan dricka och odla med.',
        'grundvatten':'Vatten som finns nere i marken.',
        'bevattning':'Att leda vatten till åkrar så att det växer.',
        'fysisk vattenbrist':'Det finns för lite vatten i naturen.',
        'ekonomisk vattenbrist':'Vattnet finns, men rör, pumpar eller rening saknas.',
        'damm':'En vägg som håller kvar vattnet i en flod, ofta för att göra el.',
        'konflikt':'När två eller flera vill olika saker och inte kommer överens.',
        'avtal':'Något som flera har kommit överens om, ofta på papper.',
        'glaciär':'En stor ismassa på land.',
        'gröda':'En växt som man odlar, till exempel ris eller vete.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Två städer hade problem med vattnet. Phnom Penh i Kambodja ligger vid stora floder, men rören läckte. Staden lagade och byggde ut dem. Windhoek i Namibia ligger i ett mycket torrt område. Staden renar avloppsvatten så att det går att dricka. Jämför städerna. Förklara vilken sorts vattenbrist varje stad hade och varför lösningarna blev olika. Skriv 6–8 meningar.',
        checklista:['Jag använder orden fysisk vattenbrist och ekonomisk vattenbrist.','Jag förklarar varför varje lösning passade just den staden.','Jag skriver minst en likhet eller skillnad mellan städerna.','Jag har skrivit 6–8 meningar.'],
        exempel:'I Phnom Penh fanns det vatten i floderna, men … Därför …',
        modell:{
          1:'I Phnom Penh fanns det gott om vatten. Men rören läckte, så staden hade ekonomisk vattenbrist. Därför hjälpte det att laga rören. I Windhoek är det torrt, och där är det fysisk vattenbrist. Därför renar staden vatten som redan är använt. En likhet är att båda städerna hittade en lösning.',
          2:'De två städerna hade olika sorters vattenbrist. Phnom Penh ligger vid stora floder, så vattnet fanns. Problemet var att rören läckte, och det är ekonomisk vattenbrist. När staden lagade och byggde ut rören nådde vattnet fram till fler. Windhoek ligger i ett torrt område och har fysisk vattenbrist. Där hade det inte räckt att laga rör, för det finns för lite vatten från början. Därför renar staden avloppsvatten och använder det igen.',
          3:'Phnom Penh och Windhoek visar att vattenbrist kan ha olika orsaker. I Phnom Penh rann det stora floder förbi staden, men mycket vatten försvann ur läckande rör. Det var ekonomisk vattenbrist, och lösningen var att laga och bygga ut rören. I Windhoek finns det för lite vatten i naturen, alltså fysisk vattenbrist. Där får staden vattnet att räcka längre genom att rena det och använda det igen. Om städerna hade bytt lösning med varandra hade det fungerat sämre. En likhet är att båda lösningarna krävde kunskap, pengar och noggrann skötsel. Därför behöver man ta reda på orsaken innan man väljer lösning.'
        }
      }
    }
  }
});

})();
/* === SLUT: hallbar-utveckling === */
