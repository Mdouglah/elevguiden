/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 5: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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

/* Ljusstake till chanukka: åtta ljus och ett hjälpljus i mitten. n = så många av de åtta som brinner, räknat från höger. */
const LJUS = n => { let s = '';
  for (let i = 0; i < 9; i++) { const mitt = i === 4, x = 22 + i * 32, y = mitt ? 48 : 66, nr = i > 4 ? 9 - i : 8 - i, brinner = mitt || nr <= n;
    s += `<rect x="${x - 6}" y="${y}" width="12" height="${104 - y}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    if (brinner) s += `<path d="M${x} ${y - 24} q10 13 0 21 q-10 -8 0 -21 z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
    else s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 6}" stroke="currentColor" stroke-width="2"/>`; }
  return { figure:`<svg viewBox="0 0 300 160" role="img" aria-label="En ljusstake med nio ljus. Hjälpljuset i mitten är högre än de andra och brinner. Räknat från höger brinner de här av de åtta andra ljusen: ${Array.from({ length:n }, (_, i) => 'ljus ' + (i + 1)).join(', ')}."><text x="150" y="14" text-anchor="middle">hjälpljus</text>${s}<line x1="10" y1="104" x2="290" y2="104" stroke="currentColor" stroke-width="3"/><line x1="150" y1="104" x2="150" y2="138" stroke="currentColor" stroke-width="4"/><line x1="110" y1="140" x2="190" y2="140" stroke="currentColor" stroke-width="4"/></svg>` }; };

const FREDAG = TEXT('Noas fredag', 'Solen går ner. Noas familj tänder två ljus och äter tillsammans. De sitter länge och sjunger.', 'Telefonerna ligger i en låda. Där får de ligga till lördag kväll. ”Nu är det sabbat”, säger Noa.');
const HYDDAN = TEXT('Hyddan på gården', 'En höstdag bygger familjen Berman en hydda på gården. Väggarna är av tyg. Taket är av grenar, och mellan grenarna syns himlen.',
  'Grannen Selma stannar och tittar.', '– Ska ni inte ha ett riktigt tak? frågar Selma.', '– Nej, det här är vår sukka, säger Aron. Vi firar sukkot. I Toran berättas att vårt folk vandrade i öknen i fyrtio år. Då bodde de enkelt.',
  'Hela veckan äter familjen i hyddan. En kväll blåser det kallt. Farfar drar filten över knäna.', '– När jag sitter här tänker jag på mitt varma kök, säger farfar. Det är inget man ska ta för givet.', 'Nästa kväll sitter Selma också vid bordet.');
const TRE = TEXT('Tre fredagskvällar', 'Leah är ortodox jude. All mat är färdig innan solen går ner. Bilen står stilla till lördag kväll. Leah går till synagogan med sina barn.',
  'Jakob är med i en liberal församling. Jakob tar bussen till synagogan. Där sitter män och kvinnor tillsammans, och någon spelar gitarr. Efteråt lagar Jakob mat hemma.',
  'Ester är också jude, men tror inte på Gud. Ester går sällan till synagogan. Men varje fredag tänder Ester ljus i farmors gamla ljusstakar. Vännerna kommer på middag, och ingen har bråttom hem.');

const K1 = [
  V('Varför ligger telefonerna i en låda hos Noa?', 'Familjen vilar från vardagen.',
    [['Familjen väntar på ett samtal.','Går det att ringa om telefonen ligger i en låda hela kvällen?'],['Familjen gör så alla dagar.','Hur länge ska telefonerna ligga där, enligt texten?']],
    ['Vilken dag är det som börjar i texten?','Sabbaten är en vilodag varje vecka. Fundera på vad man kan vilja slippa då.'],
    'Sabbaten är judendomens vilodag. Den börjar på fredag kväll och slutar på lördag kväll. Många judar låter då arbete och telefoner vänta. Andra judar gör på andra sätt.', FREDAG),
  V('I synagogan läser man Toran ur en rulle. Den är skriven för hand. Den som läser följer orden med en liten pekare. Vad är det troligaste skälet till pekaren?', 'Rullen ska inte bli smutsig eller sliten.',
    [['Läsaren ska hinna läsa mycket fortare.','Måste man ha bråttom när man läser en viktig text?'],['Rullen ska synas bättre för alla som tittar.','Hjälper en liten pekare den som sitter långt bort?']],
    ['Vad kan hända om många fingrar rör vid samma text?','Tänk på hur lång tid det tar att skriva en hel rulle för hand.'],
    'Fingrar lämnar fett och smuts efter sig. Med pekaren rör man inte vid rullen. Det visar också att Toran är viktig.'),
  V('David har fyllt 13 år. I synagogan läser David ur Toran för första gången. Nu räknas David som vuxen i religionen. Vad firar familjen?', 'Bar mitsva',
    [['Rosh hashana','Rosh hashana är nyår och firas av alla samtidigt. Är det nyår i texten?'],['Chanukka','Chanukka är en högtid med ljus. Vad är det som är nytt för David?']],
    ['Vad är det som är viktigt med att David har fyllt 13?','Två av svaren är högtider för alla varje år. Vilket är en fest för en enda person?'],
    'Bar mitsva firas när en pojke fyller 13 år. För flickor heter det bat mitsva. Den firas vid 12 eller 13 år.'),
  V('Rosh hashana är det judiska nyåret. Då doppar många judar en bit äpple i honung. Vad kan det betyda?', 'En önskan om ett gott år',
    [['Ett minne av en lång vandring','Vad smakar honung? Vad brukar man önska varandra vid nyår?'],['En regel om att äta frukt varje dag','Gör man det här varje dag eller vid ett särskilt tillfälle?']],
    ['Hur smakar honung?','Tänk på vad människor brukar säga till varandra när ett nytt år börjar.'],
    'Honungen är söt. Man önskar varandra ett gott och sött nytt år.'),
  O('Pesach är högtiden när många judar minns en berättelse i Toran. Ordna det som händer i berättelsen.', ['Mose leder folket ut ur Egypten.','Folket vandrar i öknen i många år.','Folket är slavar i Egypten.'], 'CAB',
    ['Hur har folket det innan de blir fria?','Leta först efter meningen där folket ännu inte är fritt.'],
    'Först är folket slavar (C). Sedan leder Mose dem ut (A). Efter det vandrar de i öknen (B). Vid pesach firar många judar friheten.', 'Var är folket när berättelsen börjar?'),
  T('Judar kan mötas i ett särskilt hus för att be, läsa Toran och vara tillsammans. Vad kallas huset?', 'synagoga', ['en synagoga','synagogan','synagogor','synogoga','shul','schul'],
    [['kyrka','I en kyrka möts kristna. Vad heter judarnas hus?'],['moské','I en moské möts muslimer. Vad heter judarnas hus?'],['tempel','Det fanns ett tempel i Jerusalem för länge sedan. Vad heter huset i dag?']],
    ['Vad heter husen där människor i olika religioner möts?','Ordet börjar på syn.'],
    'Huset heter synagoga. Där finns ett skåp med Torans rullar.', 'Tänk på religionens egna hus. Vilket ord börjar på syn?'),
  N('Vid chanukka tänds ett nytt ljus varje kväll. Första kvällen tänds ett ljus, andra kvällen två, och så vidare. Hjälpljuset i mitten räknas inte. Det används för att tända de andra. Vilken kväll är det på bilden? Svara med en siffra.', 4,
    [[5,'Du har räknat med ett ljus som inte ska räknas. Vilket är det?'],[8,'Så många kvällar firar man i allt. Hur många av ljusen brinner på bilden?'],[9,'Så många ljus finns det i staken. Hur många brinner, utan hjälpljuset?']],
    ['Vilket ljus ska du inte räkna?','Räkna bara lågorna på de låga ljusen.'],
    'Fyra ljus brinner, och dessutom hjälpljuset. Då är det den fjärde kvällen. Chanukka firas i åtta dagar.', LJUS(4)),
  V('Kosher betyder att maten följer reglerna i judendomen. Hanna äter bara kosher. Hannas kusin Mikael äter vad som helst. Båda är judar. Vad visar det?', 'Judar följer matreglerna på olika sätt.',
    [['Mikael kan inte vara jude längre.','Vad står det om Mikael i texten? Måste alla judar leva likadant?'],['Matreglerna gäller bara dem som är vuxna.','Står det något om hur gamla de är?']],
    ['Vad är lika hos Hanna och Mikael, och vad är olika?','Läs meningen om båda två igen.'],
    'En del judar följer alla matregler. Andra följer några eller inga. Alla kan ändå vara judar.'),
  V('Ruben lånar en bok på jiddisch. Språket är ett av Sveriges nationella minoritetsspråk. Vad betyder det?', 'Språket har skydd i svensk lag.',
    [['Alla elever måste lära sig språket.','Vilka behöver ett skydd, de som är många eller de som är få?'],['Bara de som är troende får tala språket.','Får en lag bestämma vem som pratar ett språk?']],
    ['Vad är en minoritet?','En minoritet är en mindre grupp. Vad kan ett litet språk behöva för att leva vidare?'],
    'Judar är en av Sveriges fem nationella minoriteter. Jiddisch är ett språk som många judar har talat. Lagen skyddar språket så att det kan leva vidare.')
];
const K2 = [
  V('Selma undrar varför hyddan inte har ett riktigt tak. Vad vill familjen med sin enkla hydda?', 'Minnas hur folket bodde på vandringen',
    [['Öva på att bygga ett stadigt hus','Vill Aron att hyddan ska bli stadigare? Vad berättar Aron om öknen?'],['Visa grannarna hur man bygger snabbt','Vad är det Aron berättar om när Selma frågar?']],
    ['Vad berättar Aron om öknen?','Jämför hyddan på gården med hur man kan bo när man flyttar runt.'],
    'I berättelsen vandrar folket i öknen och bor enkelt. Den enkla hyddan gör att man kan tänka sig in i det.', HYDDAN),
  V('Farfar tänker på sitt varma kök. Vad kan högtiden få farfar att känna?', 'Tacksamhet för det som finns',
    [['Oro för att hyddan ska rasa','Säger farfar något om att hyddan är farlig?'],['Längtan efter att få resa bort','Vart går farfars tankar, bortåt eller hemåt?']],
    ['Vad menar farfar med att inte ta något för givet?','Tänk på hur ett varmt kök känns efter en kall kväll ute.'],
    'I hyddan är det kallt och enkelt. Då märker farfar hur bra det är att ha ett varmt hem. Att inte ta något för givet är att vara tacksam.', HYDDAN),
  V('Jom kippur är försoningsdagen. Dagen före ringer Adam till en vän och säger förlåt för ett bråk i somras. Vilken tanke i judendomen passar samtalet med?', 'Man ska göra det bra igen mellan människor.',
    [['Man ska börja det nya året med en fest.','Den tanken hör till nyåret. Vad betyder ordet försoning?'],['Man ska vila från allt arbete varje vecka.','Den tanken hör till sabbaten. Vad vill Adam med sitt samtal?']],
    ['Vad vill Adam ändra på?','Försoning betyder att bli vänner igen efter något som gått fel.'],
    'Under jom kippur ber många judar Gud om förlåtelse. Men först försöker de bli sams med dem de har gjort illa. Därför ringer Adam.'),
  V('Vid dörren hos många judar sitter en liten kapsel. Den heter mezuza. I den ligger ord ur Toran. En del rör vid den när de går in. Vad kan den påminna dem om?', 'Att tron finns med hemma i vardagen',
    [['Att dörren måste låsas när man går ut','Vad ligger det i kapseln? Har det med lås att göra?'],['Att gäster ska knacka innan de går in','Vem är det som rör vid kapseln, och vad finns i den?']],
    ['Vad ligger inuti kapseln?','Fundera på hur ofta man går genom en dörr varje dag.'],
    'Orden ur Toran sitter vid dörren, som man går igenom varje dag. Så blir de en del av vardagen, inte bara av högtiderna.'),
  V('I en bok står det: ”I synagogan sitter män och kvinnor var för sig.” Jämför med tabellen. Hur bör meningen börja?', '”I en del synagogor …”',
    [['”I alla synagogor …”','Läs den mittersta raden. Gör båda synagogorna likadant?'],['”I inga synagogor …”','Läs om synagoga 1 igen. Hur sitter man där?']],
    ['Stämmer meningen med båda synagogorna i tabellen?','Läs raden som börjar med ”Platser”.'],
    'Det stämmer bara med synagoga 1. I ortodoxa synagogor sitter man ofta var för sig. I liberala sitter man tillsammans.',
    TABELL('Två synagogor (skrivet för övningen)', ['','Synagoga 1','Synagoga 2'], [['Riktning','ortodox','liberal'],['Platser','var för sig','tillsammans'],['Rabbin','en man','en kvinna']])),
  N('Ett vanligt år i den judiska kalendern har ofta 354 dagar. Ett vanligt år i almanackan har 365 dagar. Hur många dagar kortare är året i den judiska kalendern?', 11,
    [[719,'Du har lagt ihop talen. Vad frågar uppgiften efter?'],[111,'Titta på hundratalen. Är de olika?'],[9,'Räkna uppåt från 354. Hur långt är det till 360, och hur långt är det kvar sedan?'],[1,'Titta på tiotalen också. Är de lika?']],
    ['Vilket räknesätt visar skillnaden mellan två tal?','Räkna uppåt från det mindre talet till det större.'],
    '365 − 354 = 11. Året är 11 dagar kortare. Därför hamnar de judiska högtiderna på olika datum i almanackan.'),
  O('Liv ska ha sin bat mitsva. Ordna det som händer.', ['Liv läser ur Toran inför alla.','Rullen med Toran lyfts ut ur sitt skåp.','Rullen läggs tillbaka i skåpet.','Liv övar på texten hela vintern.'], 'DBAC',
    ['Vad måste Liv göra långt före den stora dagen?','Tänk sedan på rullen. Var finns den innan någon läser, och var hamnar den efteråt?'],
    'Först övar Liv (D). På dagen lyfts rullen ut (B). Liv läser (A). Till sist läggs rullen tillbaka (C).', 'Kan Liv läsa innan rullen är framme?'),
  V('Ett läger ska bjuda på middag. Miriam äter kosher. Då äter man inte gris eller skaldjur. Kött och mjölk får inte blandas. Fisk med fjäll går bra. Vilken rätt passar?', 'Lax med potatis och sallad',
    [['Kycklinggryta med grädde','Kycklingen i sig kan vara kosher. Vad är det mer i grytan?'],['Räkor med ris och ärtor','Vad är räkor för slags mat? Läs den andra regeln.']],
    ['Vilka regler måste rätten klara?','Pröva en rätt i taget mot varje regel.'],
    'Lax är en fisk med fjäll. Räkor är skaldjur. I grytan blandas kött och grädde, som är gjord av mjölk.'),
  V('Judar är både en religiös grupp och ett folk. Vilket exempel visar bäst att det också är ett folk?', 'Samuel är jude men tror inte på Gud.',
    [['Karin är kristen och läser ur Toran.','Karin läser en text. Hör Karin till folket genom det?'],['Olle bor i huset bredvid en synagoga.','Blir man en del av ett folk för att man bor nära ett hus?']],
    ['Vem av de tre är jude utan att vara religiös?','Om allt handlade om tro, vem skulle då inte passa in?'],
    'Samuel hör till det judiska folket fast Samuel inte är troende. En del judar som inte är troende firar ändå högtider, för släkten, maten och historien.')
];
const K3 = [
  V('Leah, Jakob och Ester lever på olika sätt. Vad gör de alla tre på fredagskvällen?', 'De gör kvällen till något särskilt.',
    [['De går till synagogan för att be.','Läs om Ester en gång till. Vart går Ester på fredagar?'],['De låter bli att åka bil och buss.','Hur tar sig Jakob till synagogan?']],
    ['Vad gör var och en av dem på fredagen?','Pröva varje svar mot alla tre personerna. Det räcker att en inte passar.'],
    'Leah ber och låter bilen stå. Jakob åker buss till synagogan. Ester bjuder på middag. Ingen gör likadant, men för alla är kvällen annorlunda än andra kvällar.', TRE),
  V('Varför är Leahs mat färdig innan solen går ner, men inte Jakobs?', 'De ser olika på vad som är arbete under sabbaten.',
    [['De firar sabbaten på helt olika dagar i veckan.','Vad är rubriken? Vilken dag handlar alla tre styckena om?'],['De har olika många barn som ska äta middag hemma.','Nämner texten barn som skäl för något av det de gör?']],
    ['När börjar sabbaten?','Leah låter både spisen och bilen vila. Vad kan de ha gemensamt för Leah?'],
    'Sabbaten börjar när solen går ner. För Leah räknas matlagning och bilkörning som arbete. Jakob följer reglerna på ett friare sätt.', TRE),
  V('I Toran berättas att Gud skapade världen på sex dagar och vilade den sjunde. Vilket skäl för en vilodag fungerar både för den som tror på Gud och för den som inte gör det?', '”Människor orkar mer om de får vila.”',
    [['”Gud vilade ju själv på den sjunde dagen.”','Vem håller med om det skälet? Vem gör det inte?'],['”Toran säger att man ska vila en dag.”','Räcker det skälet för den som inte följer Toran?']],
    ['Vilka av skälen bygger på en religiös tro?','Leta efter skälet som inte nämner Gud eller en helig text.'],
    'Två av skälen bygger på tron. Att människor behöver vila kan alla hålla med om. Därför kan också en jude som inte är troende tycka om sabbaten.'),
  V('Högtiden rosh hashana flyttar sig i almanackan. För det mesta kommer den tidigare än året före. Men ibland lägger man till en hel månad i den judiska kalendern. När gjorde man det, enligt tabellen?', 'Mellan 2026 och 2027',
    [['Mellan 2024 och 2025','Kom högtiden tidigare eller senare 2025 än 2024?'],['Mellan 2025 och 2026','Kom högtiden tidigare eller senare 2026 än 2025?']],
    ['Vad händer med datumet om man lägger till en månad?','Jämför ett år i taget. Leta efter stället där datumet hoppar åt andra hållet.'],
    'De första åren kommer högtiden tidigare och tidigare. Men 2027 kommer den senare igen. Då har man lagt till en månad. Så stannar högtiden på hösten.',
    TABELL('Första dagen av rosh hashana', ['År','Datum'], [['2024','3 oktober'],['2025','23 september'],['2026','12 september'],['2027','2 oktober']])),
  V('Nils skriver: ”Chanukka är judarnas jul. Båda har ju ljus och är ofta i december.” Vad har Nils missat?', 'Högtiderna bygger på olika berättelser.',
    [['Högtiderna firas i helt olika årstider.','Vad skriver Nils om månaden? Stämmer det?'],['Högtiderna har inget alls som liknar varandra.','Vad nämner Nils som båda har?']],
    ['Räcker det att två fester liknar varandra för att de ska vara samma sak?','Fundera på vad man minns under varje högtid.'],
    'Ljusen och tiden är lika. Men chanukka firar ett tempel i Jerusalem som togs i bruk igen. Julen firar att Jesus föddes. Det är olika berättelser.'),
  V('Du vill jämföra hur pesach firas i en ortodox familj och i en liberal familj. Vilken källa hjälper dig mest?', 'Intervjuer med en av varje familj',
    [['Berättelsen om Mose i Toran','Vad får du veta där, om förr eller om hur familjer firar i dag?'],['En bild på ett dukat bord vid pesach','Hur många familjer visar bilden? Kan du jämföra då?']],
    ['Hur många familjer behöver du veta något om?','Pröva varje källa: Säger den något om båda familjerna i dag?'],
    'Du ska jämföra två familjer i dag. Då behöver du höra båda. Toran förklarar varför pesach firas, men inte hur familjerna gör.'),
  V('Vid pesach brukar det yngsta barnet vid bordet fråga: ”Varför är den här kvällen annorlunda?” De vuxna svarar med berättelsen om hur folket blev fritt. Vilken nytta har seden för gruppen?', 'Berättelsen förs vidare till de yngre.',
    [['Barnen övar på att sitta stilla länge.','Vad får barnen höra när de har frågat?'],['De vuxna får veta vad barnen vill äta.','Vad handlar barnets fråga om? Är det maten?']],
    ['Vem får höra något, och av vem?','Tänk på vad som händer om ingen berättar i femtio år.'],
    'Barnen frågar och de vuxna berättar. Varje år hör någon berättelsen för första gången. Så glöms den inte bort.'),
  V('Judar är en nationell minoritet. Det betyder att samhället ska hjälpa till att bevara språket och kulturen. Vilket exempel visar det bäst?', 'Kommunens bibliotek köper in böcker på jiddisch.',
    [['Några vänner sjunger på jiddisch hemma hos Ada.','Det är bra för språket. Men vilka är det som gör det?'],['En affär i staden säljer böcker på jiddisch.','Det är bra för språket. Men är det samhället som driver affären?']],
    ['Vem menas med ”samhället”?','Leta efter det som sköts för allas räkning, till exempel av en kommun.'],
    'Biblioteket drivs av kommunen för allas räkning. Då är det samhället som tar sitt ansvar. Vännerna och affären hjälper också språket, men av egen vilja.'),
  V('Många judar vänder sig mot staden Jerusalem när de ber. Många muslimer vänder sig mot staden Mecka. Vad har vanorna gemensamt?', 'Alla riktar sig mot en viktig plats.',
    [['Alla riktar sig mot samma stad.','Läs namnen på städerna. Är de samma?'],['Alla riktar sig dit solen går upp.','Vad är det som bestämmer riktningen, solen eller något annat?']],
    ['Vad är det som bestämmer åt vilket håll man vänder sig?','Jämför: Vad är lika i de två meningarna, och vad är olika?'],
    'Städerna är olika, men tanken är lik. En plats som är viktig i religionen binder ihop människor som bor långt från varandra.')
];

omrade({ arskurs:5, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak5-judendomen', spar:1, uppgift:K1[3] }, { del:'religion-ak5-judendomen', spar:1, uppgift:K1[5] },
    { del:'religion-ak5-judendomen', spar:2, uppgift:K2[2] }, { del:'religion-ak5-judendomen', spar:2, uppgift:K2[7] },
    { del:'religion-ak5-judendomen', spar:3, uppgift:K3[4] }, { del:'religion-ak5-judendomen', spar:3, uppgift:K3[6] }
  ],
  delar:{
    'religion-ak5-judendomen': {
      titel:'Judendomen',
      forklaring:[
        'Judendomen är en mycket gammal religion. Den lär att det finns en enda Gud. Den viktigaste texten heter [[Toran]]. Den läses i [[synagogan|synagoga]], ofta tillsammans med en [[rabbin]].',
        'Varje vecka firas [[sabbaten|sabbat]], från fredag kväll till lördag kväll. Året har också många högtider. Vid [[pesach]] minns man hur folket blev fritt från Egypten. [[Rosh hashana]] är nyår, och [[jom kippur]] handlar om förlåtelse. Vid [[sukkot]] bygger en del en hydda. Vid [[chanukka]] tänds ljus i åtta dagar.',
        'Judar lever på olika sätt. [[Ortodoxa]] judar följer reglerna noga, till exempel att maten är [[kosher]]. [[Liberala]] judar tycker att reglerna kan ändras med tiden. En del judar är inte troende alls.',
        'Judar är nämligen både en religiös grupp och ett folk. I Sverige är judar en [[nationell minoritet]] sedan år 2000. Jiddisch är ett av landets minoritetsspråk.'
      ],
      exempel:{ titel:'Exempel: Så kan du förstå en sed', steg:[
        'Vid rosh hashana blåser någon i ett horn från en bagge i synagogan. Hornet heter shofar.',
        'Fråga först: Vad händer? Ett starkt ljud hörs, och alla blir tysta och lyssnar.',
        'Fråga sedan: När händer det? När ett nytt år börjar.',
        'Fråga till sist: Vad kan det betyda? Många judar tänker att ljudet väcker en, ungefär som en väckarklocka. Nu är det dags att tänka på hur man vill leva.'] },
      ord:{ 'toran':'Judendomens viktigaste text. Den består av de fem Moseböckerna.', 'synagoga':'Ett hus där judar möts, ber och läser Toran.', 'rabbin':'En lärare och ledare i en judisk församling.',
        'sabbat':'Judendomens vilodag, från fredag kväll till lördag kväll.', 'pesach':'Högtiden när många judar minns att folket blev fritt från slaveriet i Egypten.', 'rosh hashana':'Det judiska nyåret. Det firas på hösten.',
        'jom kippur':'Försoningsdagen. Många judar ber om förlåtelse och fastar.', 'försoning':'Att bli vänner igen efter något som har gått fel.', 'sukkot':'En högtid på hösten. En del bygger en hydda och äter i den.', 'chanukka':'En högtid i åtta dagar, ofta i december. Man tänder ett nytt ljus varje kväll.',
        'bar mitsva':'Fest när en pojke fyller 13 år och räknas som vuxen i religionen. För flickor heter det bat mitsva.', 'kosher':'Mat som följer judendomens regler.', 'ortodoxa':'Judar som följer de gamla reglerna noga.',
        'liberala':'Judar som tycker att reglerna kan ändras med tiden. De kallas också reformjudar.', 'nationell minoritet':'En grupp som har funnits länge i Sverige och har skydd för sitt språk och sin kultur.', 'jiddisch':'Ett språk som många judar har talat, ofta i Europa.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Kim säger: ”Alla judar lever på samma sätt.” Förklara för Kim varför det inte stämmer. Ge två exempel. Skriv 4–7 meningar.',
        checklista:['Jag säger vad som inte stämmer.','Jag ger två exempel.','Jag använder ”många”, ”andra” eller ”en del”.','Jag har skrivit 4–7 meningar.'],
        exempel:'Det stämmer inte, för judar kan … Till exempel …',
        modell:{
          1:'Det stämmer inte att alla judar lever på samma sätt. En del äter bara mat som är kosher. Andra äter vad som helst. En del går till synagogan varje vecka. Andra går dit bara vid högtider.',
          2:'Det stämmer inte, för judar lever på olika sätt. Ortodoxa judar följer reglerna noga. Många av dem kör inte bil under sabbaten. Liberala judar tycker att reglerna kan ändras. Därför kan en del av dem ta bussen till synagogan. Båda firar samma dag, men de gör det olika.',
          3:'Kim har fel, för judar är både en religiös grupp och ett folk. En del judar är troende, och andra är det inte. En person kan tända ljus på fredagen för att be. En annan gör det för att minnas sin farmor. Också de som är troende gör olika. I en del synagogor sitter män och kvinnor var för sig, och i andra sitter de tillsammans. Därför är det bättre att säga ”många judar” än ”alla judar”.'
        }
      }
    }
  }
});

})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 5: Religion och samhälle. Fakta kontrollerade 2026-12-25. */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };

const ALMBY = TEXT('En promenad genom Almby (skriven för övningen)', 'Mira och farbror Teo går till biblioteket i Almby. Först följer de Prästgatan. Där har ingen präst bott på hundra år.',
  'Vid torget ligger en stor sten i gräset. På skylten står det att stenen är från ett kloster. Klostret revs på 1500-talet. Klockorna i kyrkan slår tolv.',
  'På bibliotekets dörr sitter en ny affisch: ”Välkommen till id-festen i parken på lördag! Vi firar att fastan är slut. Mat från många länder. Alla får komma.”',
  '– Religion finns ju överallt i stan, säger Mira.', '– Ja, säger Teo. Men en del av det är gammalt, och en del är nytt. Man får titta två gånger.');
const BYTA = TEXT('Får man byta en röd dag? (skriven för övningen)', 'På ett företag är alla lediga på annandag påsk. Nu har personalen fått ett förslag. Den som vill ska få arbeta den dagen. I stället kan man vara ledig på en högtid som man själv firar.',
  'Farah tycker om förslaget. ”I dag får den som firar jul ledigt utan att be om det. Vi andra måste ta en semesterdag. Reglerna borde vara lika bra för alla.”',
  'Göran är tveksam. ”När alla är lediga samma dag kan vi träffas. Det finns inte så många sådana dagar.”',
  'Chefen Li säger: ”Vi måste också veta om det finns någon att öppna dörren för på annandagen. Våra kunder är ju lediga då.”');

const K1 = [
  V('Tre röda dagar i almanackan kommer nära varandra. Vilken av dem har inte kommit från en religion?', 'Nationaldagen',
    [['Kristi himmelsfärdsdag','Läs dagens namn. Vem handlar den om?'],['Pingstdagen','Pingsten är en av kyrkans högtider. Vad firas på de andra dagarna?']],
    ['Vad firas på varje dag?','Två av dagarna hör till kyrkans år. En handlar om landet.'],
    'Nationaldagen den 6 juni handlar om Sverige. De två andra dagarna är kristna högtider. Många är lediga alla tre dagarna.'),
  V('Sveriges flagga är blå och gul. Mönstret kommer från en symbol i kristendomen. Vilken?', 'Ett kors',
    [['En stjärna','Hur går de gula ränderna i flaggan?'],['En fisk','Fisken är också en kristen symbol. Men vad ser du i flaggan?']],
    ['Hur ligger de två gula ränderna?','Tänk på vad som ofta sitter på ett kyrktorn.'],
    'De gula ränderna bildar ett kors. Danmark, Norge, Finland och Island har också ett kors i sina flaggor. Flaggan är ändå till för alla, oavsett tro.'),
  V('Fyra elever har spillt färg på golvet. Tre av dem säger att allt är Elins fel. Elin blir deras syndabock. Ordet kommer från en berättelse i Toran och Bibeln. Vad betyder det?', 'Någon som får skulden för andras fel',
    [['Någon som har gjort ett fel helt själv','Hur många spillde färgen?'],['Någon som berättar vem som har gjort fel','Är det Elin som berättar, eller är det de andra som pekar ut Elin?']],
    ['Hur många var med och spillde?','Jämför vad som hände med vem som får skulden.'],
    'Alla fyra spillde, men bara Elin får skulden. I berättelsen skickades en bock ut i öknen. Den bar bort folkets synder, alltså det de hade gjort fel.'),
  V('I ett spel väljer Selma en figur med blått hår. Figuren kallas avatar. Ordet kommer från hinduismen. Där är en avatar en gud som visar sig på jorden i en annan gestalt, alltså en annan form. Vad är lika i de två betydelserna?', 'Någon visar sig i en annan gestalt.',
    [['Någon vinner över en stark fiende.','Behöver Selma vinna för att ha en avatar?'],['Någon är med på flera ställen samtidigt.','Vad är det Selma väljer i spelet?']],
    ['Hur ser Selma ut i spelet?','Läs meningen om guden igen. Vad händer när guden kommer till jorden?'],
    'Selma syns som en figur i spelet. I hinduismen syns guden som till exempel ett djur eller en människa. I båda fallen tar någon en ny gestalt.'),
  V('Viggo målar ägg med sina kusiner varje påsk. Det har de gjort i alla år. Viggo tror inte på Gud. Vad är äggen för Viggo?', 'En tradition',
    [['En bön','Vänder sig Viggo till någon gud när äggen målas?'],['En tro','Vad står det i texten om vad Viggo tror?']],
    ['Vad kallas något man gör år efter år?','Skilj på det Viggo gör och det Viggo tror.'],
    'En tradition är något man gör om och om igen. Tro är vad man tänker om till exempel Gud. Viggo har traditionen utan tron.'),
  V('Biblioteket pyntar vid flera högtider. Vad visar tabellen om Sverige i dag?', 'Flera religioner syns under året.',
    [['Alla religioner firar i samma månad.','Läs kolumnen med månader. Är de lika?'],['Bara en religion syns där.','Läs kolumnen längst till höger. Hur många olika ord står där?']],
    ['Hur många religioner nämns i tabellen?','Läs en rad i taget och jämför den sista kolumnen.'],
    'Tabellen har tre högtider från tre religioner. Biblioteket visar dem för alla, också för dem som inte firar.',
    TABELL('Bibliotekets pynt 2026 (skrivet för övningen)', ['Månad','Högtid','Religion'], [['Mars','id al-fitr','islam'],['November','diwali','hinduism'],['December','chanukka','judendom']])),
  O('Namnsdagar har en lång historia. Ordna det som hände.', ['Nu har många vanliga namn en dag i almanackan, och en del firar sin dag.','I kyrkans gamla kalender hade varje helgon en egen dag.','Vanliga namn började läggas till i kalendern.'], 'BCA',
    ['Vad fanns i kalendern från början?','Ett helgon är en person som kyrkan minns. Börja med helgonen och sluta i nutid.'],
    'Först hade helgonen egna dagar (B). Sedan lades vanliga namn till (C). I dag är namnsdagen en tradition för många (A).', 'Vilken mening handlar om den äldsta tiden?'),
  N('Pingsten är en kristen högtid. Pingstdagen kommer alltid 7 veckor efter påskdagen. Hur många dagar är det?', 49,
    [[14,'Du har lagt ihop 7 och 7. Hur många dagar är två veckor?'],[7,'Det är antalet veckor. Hur många dagar har en vecka?'],[42,'Räkna en gång till. Hur många veckor har du tagit med?'],[35,'Har du räknat med alla dagar i veckan, även lördag och söndag?']],
    ['Hur många dagar är en vecka?','Räkna veckorna gånger dagarna i varje vecka.'],
    '7 · 7 = 49. Påsken har inget fast datum. När påsken flyttar sig följer pingsten med.'),
  V('Tre barn heter Elias, Ilyas och Eliyahu. Namnen kommer från samma person i gamla berättelser. Berättelserna finns i judendomen, kristendomen och islam. Vad visar namnen?', 'Religioner kan dela berättelser.',
    [['Barnen måste vara släkt.','Får två personer ha liknande namn utan att känna varandra?'],['Namnen betyder olika saker.','Kommer namnen från olika personer eller från samma?']],
    ['Hur många personer handlar namnen om?','Jämför namnen. Vad är lika, och varför?'],
    'Samma person är med i berättelser i tre religioner. Namnet låter lite olika på olika språk.')
];
const K2 = [
  V('Vad i texten visar religion som människor lever med i dag, och inte bara minnen från förr?', 'Affischen om festen i parken',
    [['Namnet på gatan de går på','Vem har inte bott där på hundra år?'],['Stenen i gräset vid torget','Vad hände med klostret som stenen kommer från?']],
    ['Vilka saker i texten handlar om något som är slut?','Leta efter något som ska hända snart.'],
    'Gatunamnet och stenen berättar om förr. Affischen bjuder in till en högtid som firas nu. Id-festen, eller id al-fitr, firas när fastemånaden ramadan är slut.', ALMBY),
  V('Ingen präst har bott på Prästgatan på hundra år. Varför kan gatan ändå ha kvar sitt namn?', 'Namn kan leva kvar när livet ändras.',
    [['Kommunen har glömt byta skylt.','Finns det andra gator med gamla namn? Har alla glömts bort?'],['En präst ska snart flytta dit igen.','Står det något om det i texten?']],
    ['Måste ett namn beskriva hur det är i dag?','Tänk på efternamn som Smed. Är alla som heter så smeder?'],
    'Människor vänjer sig vid ett namn och fortsätter att använda det. Därför kan namn berätta om hur det var förr.', ALMBY),
  V('Ture lämnar in sin teckning tio minuter innan tävlingen stänger. ”Du kom i elfte timmen!” säger Bo. Uttrycket kommer från en berättelse i Bibeln, där arbetsdagen är tolv timmar lång. Vad menar Bo?', 'Ture hann precis i tid.',
    [['Ture kom klockan elva.','Säger Bo något om vad klockan är? Hur lång är dagen i berättelsen?'],['Ture kom för sent.','Hade tävlingen stängt när Ture lämnade in?']],
    ['Hur mycket är kvar av dagen i den elfte av tolv timmar?','Jämför med tävlingen. Hur mycket tid var kvar?'],
    'När elva av tolv timmar nästan har gått är det bara en liten stund kvar. Att komma i elfte timmen är att hinna i sista stund.'),
  V('På skärtorsdagen minns många kristna hur Jesus tvättade sina vänners fötter. Ordet ”skär” har flera betydelser. Vilken passar bäst i dagens namn?', 'Ren',
    [['Rosa','Skär kan betyda rosa i dag. Men har en färg med berättelsen att göra?'],['Vass','En kniv kan skära. Men finns det någon kniv i berättelsen?']],
    ['Vad händer med fötterna i berättelsen?','Pröva varje ord: Passar det ihop med vatten?'],
    'Skär är ett gammalt ord för ren. Namnet passar med att fötterna blev rena. Förr städade och tvättade sig många också inför påsken.'),
  V('Alva och Dani sitter bredvid varandra på julkonserten i kyrkan. Alva tycker om musiken. Dani tackar Gud när psalmen sjungs. Vad är det som skiljer dem åt?', 'Vad stunden betyder för dem',
    [['Vilka sånger de får höra','Var sitter Alva och Dani?'],['Hur länge de är i kyrkan','Säger texten att någon går hem tidigare?']],
    ['Kan man se utifrån vad en person tänker?','Läs vad Alva gör och vad Dani gör under samma sång.'],
    'De gör samma sak på samma plats. Men för Dani är det en del av tron, och för Alva är det musik. Ingen av dem gör fel.'),
  V('Tjugo personer fick frågan: ”Varför tänder du ljus i advent?” Vad visar diagrammet?', 'Samma sed kan ha olika skäl.',
    [['De flesta gör det för sin tro.','Vilken stapel är längst? Vad står det vid den?'],['Ingen gör det för sin tro.','Hur lång är stapeln för tro? Är den tom?']],
    ['Hur många olika skäl finns i diagrammet?','Jämför staplarna. Pröva sedan varje svar mot dem.'],
    'Alla tjugo tänder ljus. Tio gör det för att det är mysigt, fem av vana och fem för sin tro. Man kan alltså inte se på ljusen vad någon tror.',
    STAPLAR('Varför ljus? (skrivet för övningen)', 'personer', 10, 5, [['mysigt',10],['vana',5],['tro',5]])),
  V('Rut arbetar som forskare. I år är Rut ledig för att skriva en bok. Rut har ett sabbatsår. Vilken religiös tanke har gett ordet?', 'Vilodagen i judendomen',
    [['Fastan i islam','Under fastan avstår man från mat på dagen. Vad avstår Rut från?'],['Dopet i kristendomen','Dopet är en ceremoni med vatten. Vilket ord hör du i början av sabbatsår?']],
    ['Vilket ord börjar ”sabbatsår” med?','Vad gör många judar från fredag kväll till lördag kväll?'],
    'Sabbat är den judiska vilodagen. I Toran står det också att åkrarna ska få vila vart sjunde år. Därifrån kommer ordet sabbatsår.'),
  O('En bäck i Almby heter Munkbäcken. Ordna så att det blir begripligt varför.', ['Klostret rivs och munkarna försvinner.','Munkar bygger ett kloster vid en bäck.','Folk i Almby säger fortfarande Munkbäcken.','Folk börjar kalla bäcken för Munkbäcken.'], 'BDAC',
    ['Vad måste hända innan bäcken kan få sitt namn?','Ordet ”fortfarande” visar att något annat har tagit slut.'],
    'Munkarna kommer (B). Bäcken får sitt namn (D). Klostret rivs (A). Namnet lever kvar (C). Munkar är män som lever tillsammans i ett kloster.', 'Varför skulle någon säga Munkbäcken om det aldrig hade funnits munkar?'),
  V('Staten i Sverige har ingen egen religion. Ändå är juldagen en röd dag för alla. Vad är det troligaste skälet?', 'Dagen har varit helgdag i hundratals år.',
    [['Alla som bor i landet är kristna.','Stämmer det för alla du kan tänka dig?'],['Staten vill att alla ska gå till kyrkan.','Måste man gå till kyrkan när man är ledig?']],
    ['Hur var det i Sverige för länge sedan?','Tänk på hur gamla vanor kan bli kvar när andra saker ändras.'],
    'Förr hörde kyrkan och staten ihop, och helgdagarna följde kyrkans år. Sedan år 2000 är de skilda åt. Men helgdagarna har blivit kvar.')
];
const K3 = [
  V('Vems skäl handlar mest om att reglerna ska vara rättvisa?', 'Farahs skäl',
    [['Görans skäl','Göran vill att människor ska kunna göra något. Vad är det?'],['Lis skäl','Vad tänker Li på, personalen eller arbetet på dagen?']],
    ['Vad betyder det att en regel är rättvis?','Leta efter den som jämför hur det är för olika personer.'],
    'Farah jämför två grupper. Den ena får ledigt vid sin högtid, den andra måste använda en semesterdag. Göran tänker på gemenskap och Li på arbetet.', BYTA),
  V('Göran och Farah tycker olika. Vilket förslag tar mest hänsyn till båda två?', 'Den som vill får byta en dag, men de flesta röda dagar är kvar för alla.',
    [['Ingen får byta, och den som vill vara ledig tar en semesterdag.','Vad tycker Farah om det förslaget?'],['Alla får välja sina lediga dagar själva, och inga dagar är gemensamma.','Vad tycker Göran är viktigt med röda dagar?']],
    ['Vad är viktigast för Farah, och vad är viktigast för Göran?','Pröva förslagen: Får båda något av det de vill?'],
    'Farah vill kunna vara ledig på en egen högtid. Göran vill ha dagar när alla är lediga. I förslaget får båda en del av det. Det är en kompromiss.', BYTA),
  V('Lo skriver om midsommarstången: ”Vikingarna dansade runt den för tusen år sedan.” Men forskare har inte hittat några källor som visar det. Vad bör Lo skriva i stället?', '”Man vet inte säkert hur gammal seden är.”',
    [['”Stången har alltid varit en kristen symbol.”','Har Lo någon källa som visar det?'],['”Alla vet att seden är från vikingatiden.”','Blir något sant för att man skriver att alla vet det?']],
    ['Vad har forskarna hittat, och vad har de inte hittat?','Vad är ärligt att skriva när källor saknas?'],
    'Utan källor kan man inte säga att något är sant. Då är det bättre att skriva att man inte vet säkert. Midsommar är ett exempel på en fest där ursprunget är osäkert.'),
  V('Vad visar tabellen om lucia?', 'Seden har ändrats flera gånger.',
    [['Seden har sett ut som i dag hela tiden.','Jämför den första raden med den sista. Är de lika?'],['Kyrkan har bestämt hur dagens luciatåg ska se ut.','Vem var det som ordnade tävlingen år 1928?']],
    ['Vad är nytt på varje rad?','Jämför vem eller vad Lucia är i början och i slutet av tabellen.'],
    'Namnet kommer från ett kristet helgon. Men dagens lucia med vita kläder och tåg har vuxit fram långt senare. Ett namn kan vara gammalt fast seden är ny.',
    TABELL('Lucia genom tiderna', ['När?','Vad?'], [['1400-talet','Lucia är ett helgon i kyrkans kalender.'],['1764','Den äldsta vitklädda lucia som vi känner till, på en gård.'],['1928','En tidning ordnar en tävling. Fler vill ha luciatåg.']])),
  V('En guru är en lärare i religioner från Indien, till exempel hinduismen. I en tidning står det: ”Matgurun visar hur du bakar.” Vad har hänt med ordet?', 'Det används nu även utanför religionen.',
    [['Det har helt förlorat sin gamla betydelse.','Läs den första meningen. Används ordet fortfarande om lärare i religioner?'],['Det betyder nu samma sak som ordet kock.','Skulle man kunna säga datorguru också?']],
    ['Vad har en lärare i en religion och matgurun gemensamt?','Tänk på om den gamla betydelsen finns kvar.'],
    'Båda är någon som andra lyssnar på och lär sig av. Ordet har fått en ny, bredare betydelse. Den gamla finns kvar.'),
  V('Tage letar i en tidning efter ord som kommer från religioner. Tage hittar tolv ord från kristendomen och ett från islam. Tage säger: ”Då är islam inte viktig för någon i Sverige.” Vad är fel?', 'Ord visar inte vad människor tror på.',
    [['Tage borde ha räknat orden en gång till.','Hur skulle en ny räkning visa vad människor tror?'],['Islam har inga ord i svenskan.','Vad hittade Tage i tidningen?']],
    ['Vad räknade Tage, och vad säger Tage något om?','Kan man vara muslim och skriva vanliga svenska ord?'],
    'Tage har räknat ord, inte människor. Många ord från kristendomen är gamla i svenskan. Det säger inget om hur viktig islam är för en muslim i dag.'),
  V('Fakta 1: Kyrkan hade stor makt i Sverige i flera hundra år. Fakta 2: Många har flyttat till Sverige från andra länder de senaste hundra åren. Vad förklarar de två tillsammans?', 'Att många tecken är kristna och att nya har kommit från andra religioner',
    [['Att alla tecken på religion har blivit färre och snart är borta från landet','Vad kan människor som flyttar hit ta med sig?'],['Att kyrkan i dag bestämmer vilka högtider som får firas i landet','Läs fakta 1 igen. Handlar den om i dag?']],
    ['Vad förklarar fakta 1, och vad förklarar fakta 2?','Svaret ska behöva båda fakta. Pröva att ta bort den ena.'],
    'Kyrkans långa tid förklarar kors, helgdagar och gatunamn. Att människor har flyttat hit förklarar varför också moskéer, id-fester och diwali syns i dag.'),
  V('En forskare vill veta om människor firar påsk av tradition eller för sin tro. Vilken fråga ger bäst svar?', '”Vad betyder påsken för dig?”',
    [['”Hur många ägg äter du på påsken?”','Kan både en troende och en som inte tror äta tre ägg?'],['”Vem träffar du på påsken?”','Säger gästerna något om varför personen firar?']],
    ['Vad är skillnaden mellan tradition och tro?','Leta efter frågan som handlar om tankar och inte om vad man gör.'],
    'Traditionen syns i vad man gör. Tron finns i vad man tänker. Därför måste forskaren fråga vad högtiden betyder.'),
  V('Hampus vill veta hur många i Almby som är troende i dag. Vilken uppgift hjälper Hampus minst?', 'Kyrkan mitt i Almby är 700 år gammal.',
    [['Varje söndag går 90 personer till kyrkan.','Säger uppgiften något om människor i dag?'],['Moskén har plats för 200 och är ofta full.','Vad säger det om hur många som kommer?']],
    ['Vilken uppgift handlar inte om människor som lever nu?','Fråga vid varje uppgift: Får Hampus veta något om hur många?'],
    'Ett gammalt hus berättar om förr. Det säger inte hur många som går dit nu. De andra uppgifterna säger lite, men inte allt. Man kan ju tro utan att gå till en kyrka eller moské.')
];

omrade({ arskurs:5, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak5-traditioner-i-vardagen', spar:1, uppgift:K1[2] }, { del:'religion-ak5-traditioner-i-vardagen', spar:1, uppgift:K1[4] },
    { del:'religion-ak5-traditioner-i-vardagen', spar:2, uppgift:K2[2] }, { del:'religion-ak5-traditioner-i-vardagen', spar:2, uppgift:K2[5] },
    { del:'religion-ak5-traditioner-i-vardagen', spar:3, uppgift:K3[3] }, { del:'religion-ak5-traditioner-i-vardagen', spar:3, uppgift:K3[7] }
  ],
  delar:{
    'religion-ak5-traditioner-i-vardagen': {
      titel:'Religion i vår vardag',
      forklaring:[
        'Religion finns inte bara i kyrkor, moskéer och synagogor. Den syns också i almanackan, i namn, på platser och i ord som vi använder. Många tecken i Sverige kommer från [[kristendomen]] och från den äldre [[fornnordiska religionen]]. Andra kommer från judendom, islam och hinduism.',
        'Flera röda dagar är kristna [[helgdagar|helgdag]], till exempel juldagen. Andra röda dagar, som nationaldagen, har inte med religion att göra.',
        'En [[tradition]] är något man gör år efter år. [[Tro]] är vad man tänker om till exempel Gud. Man kan ha en tradition utan att tro. Man kan också ha båda.',
        'Gamla [[uttryck]] och namn kan leva kvar länge. Ibland får de en ny betydelse. Och ibland vet forskare inte säkert varifrån en sed kommer. Då är det bäst att säga det.'
      ],
      exempel:{ titel:'Exempel: Varifrån kommer uttrycket?', steg:[
        'En liten fotbollsklubb ska möta landets bästa lag. Någon säger: ”Vi möter en Goliat.”',
        'Fråga först: Vad betyder det här? Motståndaren är stor och stark.',
        'Fråga sedan: Varifrån kommer det? I Bibeln berättas om den unge David som möter jätten Goliat och vinner. Den finns också i judendomens heliga texter.',
        'Fråga till sist: Måste man vara troende för att säga så? Nej. Uttrycket har blivit en del av språket.'] },
      ord:{ 'kristendomen':'Religionen där Jesus är viktigast. Den har präglat Sverige i ungefär tusen år.', 'fornnordiska religionen':'Religionen som fanns i Norden före kristendomen, med gudar som Oden och Tor.', 'helgdag':'En röd dag i almanackan, när många är lediga.',
        'tradition':'Något man gör år efter år.', 'tro':'Det en person tänker och litar på, till exempel om Gud.', 'uttryck':'Några ord som tillsammans betyder något särskilt.', 'sed':'En vana som många har, ofta sedan länge.',
        'syndabock':'Någon som får skulden för andras fel.', 'avatar':'En figur som visar dig i ett spel. I hinduismen: en gud som visar sig på jorden i en annan gestalt.', 'sabbatsår':'Ett år när man är ledig från sitt vanliga arbete.',
        'helgon':'En person som kyrkan minns som en särskild förebild.', 'kloster':'Ett hus där munkar eller nunnor bor och ber tillsammans.', 'id al-fitr':'Högtiden när många muslimer firar att fastemånaden ramadan är slut.', 'diwali':'En ljushögtid på hösten som många hinduer firar.', 'kompromiss':'En lösning där båda får en del av det de vill.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Välj ett av orden syndabock, avatar eller sabbatsår. Förklara varifrån det kommer och hur det används i dag. Berätta också om man måste vara troende för att använda det. Skriv 4–7 meningar.',
        checklista:['Jag skriver vilken religion ordet kommer från.','Jag ger ett exempel på hur ordet används i dag.','Jag skriver om man måste vara troende för att använda ordet.','Jag har skrivit 4–7 meningar.'],
        exempel:'Ordet avatar kommer från … I dag …',
        modell:{
          1:'Ordet sabbatsår kommer från judendomen. Sabbat är den judiska vilodagen. I dag säger man sabbatsår när någon är ledig länge. Min granne tog ett sabbatsår för att resa. Man behöver inte vara troende för att säga så.',
          2:'Ordet avatar kommer från hinduismen. Där är en avatar en gud som visar sig på jorden i en annan gestalt. I dag använder många ordet om sin figur i ett spel. Någon kan till exempel ha en drake som avatar. Man måste inte vara hindu för att säga så. Ordet har fått en ny betydelse, men den gamla finns kvar.',
          3:'Ordet syndabock finns i en berättelse i Toran och Bibeln. Därför hör det till både judendomen och kristendomen. I berättelsen skickas en bock ut i öknen med folkets synder. I dag säger man syndabock om en person som får skulden för andras fel. Om ett lag förlorar kan alla skylla på målvakten, fast hela laget spelade dåligt. Man behöver inte vara troende för att använda ordet. Det visar att gamla berättelser kan leva kvar i språket, även när människor inte vet varifrån de kommer.'
        }
      }
    }
  }
});

})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 5: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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

const RUM = TEXT('En timme i musikrummet', 'Tova, Rami och Siv delar på ett musikrum. De har en timme varje torsdag. Varje person spelar sitt eget instrument, en i taget.',
  '– Tjugo minuter var, säger Tova. Då får alla samma tid. Det är väl självklart?', '– Men jag ska spela inför hela skolan på fredag, säger Rami. Jag behöver öva mer just den här veckan.',
  'Tova suckar. Tova har längtat hela dagen efter att få spela.', 'Siv tittar på klockan. Sedan säger Siv:', '– I dag kan Rami få halva timmen. Tova och jag delar på resten. Nästa vecka delar vi lika igen.',
  'Det blir tyst en stund.', '– Okej, säger Tova. Men då vill jag börja nästa gång!');
const LAGER = TEXT('En plats kvar', 'Teaterlägret har en plats kvar. Tre barn vill ha den.', 'Nils skrev sitt namn på listan först, redan i januari.', 'Aisha har aldrig varit på något läger. Aisha har önskat sig det i flera år.',
  'Kevin har hjälpt teatern i två år. Kevin har målat kulisser nästan varje lördag.', 'Ledarna är oense.', '– Först på listan ska gå först, säger Bodil. Annars är listan inte värd något.',
  '– Men Aisha har störst behov av platsen, säger Omar.', '– Och Kevin har gjort mest för teatern, säger Freja.', 'Till slut föreslår Bodil att de ska dra lott. Då blir de andra två ledarna tysta och funderar.');

const K1 = [
  V('På ett bibliotek får varje barn låna fem filmer åt gången. Det gäller alla barn. Vilken sorts rättvisa är det?', 'Lika för alla',
    [['Efter behov','Får någon fler filmer för att hen behöver det?'],['Mest till den snabbaste','Får den som kommer tidigt låna fler än de andra?']],
    ['Är regeln olika för olika barn?','Jämför två barn som kommer till biblioteket. Hur många filmer får var och en?'],
    'Alla får låna lika många. Då är det lika för alla.'),
  V('Ett läger delar ut sovsäckar. Ebba är lång och får en längre sovsäck än de andra. Vilken sorts rättvisa är det?', 'Efter behov',
    [['Lika för alla','Fick alla en likadan sovsäck?'],['Efter arbete','Har Ebba gjort något för att få sovsäcken?']],
    ['Varför fick Ebba en annan sovsäck?','Tänk på hur det blir om Ebba får en kort sovsäck.'],
    'Ebba får det som behövs för att sova varmt. De andra behöver inte en så lång sovsäck.'),
  V('Milo har skrivit en låt. Juni tycker att början är fin men att slutet är rörigt. Milo frågar vad Juni tycker. Vilket svar är både ärligt och vänligt?', '”Början är fin. Slutet kan bli tydligare.”',
    [['”Den är perfekt! Ändra ingenting alls.”','Är det så Juni tycker? Vad händer om Milo får reda på det?'],['”Den är rörig. Du får göra om den.”','Berättar Juni om allt som Juni tycker? Hur känns det för Milo?']],
    ['Vilka två saker tycker Juni om låten?','Ett ärligt svar säger det man tycker. Ett vänligt svar tänker också på den andra.'],
    'Juni säger som det är, både det som är bra och det som kan ändras. Milo får hjälp och blir inte ledsen i onödan.'),
  V('Att vara lojal är att stå på sin väns sida. Några skämtar om hur Ida pratar när Ida inte är där. Vem är mest lojal mot Ida?', 'Nour säger: ”Sluta, det är inte schyst mot Ida.”',
    [['Otto skrattar men berättar inget för Ida.','Vad tror de andra att Otto tycker om skämtet?'],['Lina går därifrån och låtsas inte ha hört.','Lina är inte med och skrattar. Men får Ida någon hjälp?']],
    ['Vem gör något för Ida, fast Ida inte är där?','Tänk på vad Ida skulle bli gladast över att få höra.'],
    'Nour säger ifrån. Man kan vara en lojal vän också när vännen inte ser det. Fortsätter det ska en vuxen få veta.'),
  V('Tillit är att kunna lita på någon. Alex lovar att komma klockan tre men dyker inte upp. Det är fjärde gången. Vad händer troligen med tilliten?', 'Vännen litar mindre på Alex.',
    [['Vännen litar mer på Alex.','Vad brukar hända när någon lovar och inte kommer?'],['Tilliten är som förut.','Skulle det kännas likadant den fjärde gången som den första?']],
    ['Hur många gånger har det hänt?','Tänk på vad vännen tror nästa gång Alex lovar något.'],
    'Tillit byggs av att man gör som man har sagt. När löften bryts gång på gång blir tilliten mindre. Den kan byggas upp igen, men det tar tid.'),
  N('Tre kompisar har 45 minuter vid en dator. De vill dela lika. Hur många minuter får var och en?', 15,
    [[42,'Du har tagit bort tre. Ska tiden minskas eller delas?'],[48,'Du har lagt till tre. Blir det mer tid för att de är tre?'],[135,'Du har räknat gånger. Kan en person få mer tid än de har tillsammans?'],[45,'Så lång tid har de tillsammans. Hur många ska dela på den?']],
    ['Vad betyder det att dela lika?','Dela alla minuterna i tre lika stora delar.'],
    '45 / 3 = 15. Alla får 15 minuter. Det är rättvist på det sättet att alla får lika.'),
  O('En grupp ska dela på ett bord i verkstaden. Ordna så att alla får vara med och påverka.', ['Gruppen väljer en lösning som passar de flesta.','Gruppen provar och ändrar om det inte fungerar.','Var och en berättar vad hen behöver.'], 'CAB',
    ['Vad måste gruppen veta innan den kan välja?','Man kan inte prova en lösning som inte är vald.'],
    'Först får alla berätta (C). Sedan väljer gruppen (A). Till sist provar de (B). Den som får berätta först kan påverka valet.', 'Kan man välja något bra innan man vet vad alla behöver?'),
  V('En simhall säger: ”Barn med en viss religion får inte bada här.” Vad är det exempel på?', 'Diskriminering',
    [['Lojalitet','Lojalitet är att stå på någons sida. Vem får hjälp av regeln?'],['Rättvisa efter behov','Får någon det hen behöver genom regeln?']],
    ['Varför får barnen inte bada?','Vad kallas det när någon behandlas sämre för sin religion?'],
    'Att behandla någon sämre för till exempel religion är diskriminering. Det är förbjudet i lag. En vuxen kan hjälpa till att anmäla det.'),
  V('Klassen ska välja namn på sin båt av papper. Alla får rösta en gång. Vilket är det bästa skälet för den regeln?', '”Alla i klassen är lika viktiga.”',
    [['”Den som ropar högst vill mest.”','Får den som ropar fler röster med regeln?'],['”Den som är bäst på att bygga vet mest.”','Får den som bygger bra fler röster med regeln?']],
    ['Hur många röster får var och en?','Vad säger det om hur viktiga personerna är, jämfört med varandra?'],
    'En röst var visar att allas åsikt är värd lika mycket. Här är lika för alla en bra sorts rättvisa.')
];
const K2 = [
  V('Vilken sorts rättvisa bygger Sivs förslag på den här veckan?', 'Efter behov',
    [['Lika för alla','Får alla lika många minuter i Sivs förslag i dag?'],['Efter tur','Säger Siv att de ska dra lott eller turas om att bestämma?']],
    ['Hur många minuter får Rami i förslaget, och varför?','Halva timmen är trettio minuter. Hur mycket får de andra två?'],
    'Rami får 30 minuter, och de andra får 15 var. Skälet är att Rami behöver öva mer just nu. Nästa vecka delar de lika igen.', RUM),
  V('Tova säger att lika tid är självklart. Vad har Tova inte tänkt på?', 'Att behoven kan vara olika en viss vecka',
    [['Att en timme inte räcker till tre personer','Tova har delat upp timmen. Räcker den till tjugo minuter var?'],['Att Siv också vill spela sitt instrument','Hur många personer räknar Tova med när Tova säger tjugo minuter?']],
    ['Vad är annorlunda för Rami just den här veckan?','Lika är ofta rättvist. När kan det finnas skäl att göra på ett annat sätt?'],
    'Tova har en poäng: lika är ofta rättvist. Men Rami ska spela på fredag. Då är behovet större den veckan.', RUM),
  V('Lika för alla passar bäst när alla behöver samma sak. När passar det bäst?', 'När alla i laget ska få en medalj',
    [['När alla i laget ska få en tröja','Kan alla ha samma storlek?'],['När alla i laget ska få hjälp att träna','Behöver alla hjälp med samma sak?']],
    ['I vilken av situationerna är personernas behov olika?','Tänk dig att alla får exakt samma sak. När blir det problem?'],
    'Medaljen betyder lika mycket för alla. Tröjor måste ha olika storlek, och alla behöver inte träna på samma sak.'),
  V('Kian är domare i en match. Kians bästa vän spelar i det ena laget. Hur gör Kian om Kian är rättvis?', 'Dömer på exakt samma sätt för båda lagen',
    [['Dömer lite snällare när vännen gör fel','Vad tycker det andra laget om det?'],['Dömer lite hårdare när vännen gör fel','Är det rättvist mot vännen?']],
    ['Vad ska en domare titta på: vem det är eller vad som händer?','Pröva: Skulle Kian döma likadant om vännen inte var med?'],
    'En rättvis domare följer reglerna för alla. Att vara hårdare mot sin vän är lika orättvist som att vara snällare.'),
  V('I sikhernas tempel lagar frivilliga mat till alla som kommer. Det kostar inget. Alla sitter tillsammans på golvet när de äter. Vilken tanke visar det?', 'Alla människor har samma värde.',
    [['Den hungrigaste ska få mest.','Står det något om att någon får mer än andra?'],['Den som lagar maten är viktigast.','Vad händer med skillnader mellan människor när alla sitter på golvet?']],
    ['Varför är det viktigt att ingen har en finare plats?','Tänk på hur det kan vara vid ett bord där några sitter på tronstolar.'],
    'Alla äter samma mat och sitter på samma golv. Ingen är finare än någon annan. Sikhismen är en religion som började i Indien.'),
  V('Ruth säger: ”Jag bjöd Emil på bio. Då måste Emil låna ut sin cykel till mig.” Vad saknas i Ruths tanke om vänskap?', 'En gåva är inte samma sak som ett byte.',
    [['En cykel kostar mer än en biobiljett.','Skulle tanken bli bättre om sakerna kostade lika mycket?'],['Emil tyckte kanske inte om filmen.','Skulle Emil vara skyldig Ruth cykeln om filmen var bra?']],
    ['Nämnde Ruth cykeln när Emil blev bjuden?','Vad är skillnaden mellan att ge och att byta?'],
    'Den som bjuder ger något utan att kräva något tillbaka. Ruth kan fråga om cykeln, men Emil får säga nej.'),
  N('Fem personer ska dela 18 smörgåsar. Först får alla två var. De smörgåsar som är kvar delas lika mellan de två som ska gå den långa vandringen. Hur många smörgåsar får en av dem sammanlagt?', 6,
    [[4,'Det är vad en av dem får i den andra omgången. Vad fick alla först?'],[2,'Det är vad alla får först. Vad händer med de smörgåsar som är kvar?'],[8,'Så många är kvar efter den första omgången. Hur många ska dela på dem?'],[9,'Har du delat alla 18 på två? Vad fick de andra tre då?'],[10,'Så många går åt i den första omgången. Hur många är kvar sedan?']],
    ['Hur många smörgåsar är kvar när alla har fått två var?','Dela resten på två. Glöm inte de smörgåsar som delades ut först.'],
    '5 · 2 = 10 och 18 − 10 = 8. 8 / 2 = 4. 2 + 4 = 6. Här används båda sorterna: först lika, sedan efter behov.'),
  O('Ett missförstånd kan redas ut. Ordna det som händer.', ['Vidar tror att Sol är arg.','Sol har sovit dåligt och svarar kort.','Sol berättar att natten var jobbig.','Vidar frågar hur Sol mår.'], 'BADC',
    ['Vad är det som gör att Vidar börjar undra?','Sol berättar inte förrän någon har frågat.'],
    'Sol svarar kort (B). Vidar tror att Sol är arg (A). Vidar frågar (D), och Sol berättar (C). En fråga är ofta bättre än en gissning.', 'Vad måste hända innan Vidar kan tro något om Sol?'),
  V('”Jag är så nervös för uppspelningen”, säger Lin. Vilket svar visar bäst att vännen lyssnar?', '”Vad är det som känns värst med det?”',
    [['”Jag var mycket mer nervös i fjol.”','Vem handlar svaret om?'],['”Det är väl inget att oroa sig för.”','Får Lin berätta mer efter det svaret?']],
    ['Efter vilket svar kan Lin fortsätta berätta?','Leta efter svaret som handlar om Lin och inte om något annat.'],
    'En fråga visar att man vill veta mer. De andra svaren är inte elaka, men de avslutar samtalet.')
];
const K3 = [
  V('Vilken ledare tänker mest på vad någon har gjort tidigare?', 'Freja, som talar för Kevin',
    [['Omar, som talar för Aisha','Vilket ord använder Omar? Handlar det om arbete eller behov?'],['Bodil, som talar för listan','Vad är det som bestämmer på en lista, arbete eller tid?']],
    ['Vilket skäl ger varje ledare?','Leta efter skälet som handlar om arbete.'],
    'Freja tycker att den som har hjälpt till mest ska få platsen. Omar tänker på behov. Bodil tänker på vem som kom först. Alla tre är sorters rättvisa.', LAGER),
  V('Om ledarna drar lott får alla tre samma chans. Vad är nackdelen med det?', 'Inget av de tre skälen räknas.',
    [['Nils får större chans än de andra.','Hur stor chans har var och en när man drar lott?'],['Ingen av de tre kan få platsen.','Vad händer när en lott har dragits?']],
    ['Vad bestämmer när man drar lott?','Tänk på Kevins arbete och Aishas önskan. Spelar de någon roll då?'],
    'Slumpen bestämmer. Det är lika för alla, men varken behov, arbete eller listan får betydelse. Därför funderar de andra ledarna.', LAGER),
  V('Max skriver elaka saker om en elev i en chatt. Lea är Max bästa vän och tänker: ”Jag är lojal, så jag säger inget.” Vad har Lea missat?', 'En lojal vän kan också säga ifrån.',
    [['En lojal vän måste alltid hålla med.','Hur går det för Max och för eleven om alla håller med?'],['En lojal vän struntar i vad andra känner.','Vem blir ledsen av det Max skriver?']],
    ['Är det bra för Max att få fortsätta?','Fundera på vad som händer om ingen vågar säga något.'],
    'Lea kan bry sig om Max och ändå säga att det är fel. Eleven som blir utsatt behöver också hjälp. Därför ska en vuxen få veta.'),
  V('En hall har tre grupper. Alla får lika lång tid på lördagen. Vem har bäst skäl att säga att tiden är orättvist delad?', 'Barnen, för de är fyra gånger så många',
    [['Ungdomarna, för de får minst tid av alla','Läs kolumnen med timmar. Får någon grupp mindre?'],['De vuxna, för de måste komma sist på dagen','Står det något i tabellen om vem som kommer först?']],
    ['Vad är lika för grupperna, och vad är olika?','Tänk på hur trångt det blir i hallen under varje pass.'],
    'Alla grupper får två timmar. Men barnen är 40 och de andra är 10. Barnen får dela på samma tid med många fler. Lika för grupperna blir inte lika för personerna.',
    TABELL('Lördag i hallen (skrivet för övningen)', ['Grupp','Antal','Tid'], [['Barn','40','2 timmar'],['Ungdomar','10','2 timmar'],['Vuxna','10','2 timmar']])),
  V('Några ska göra regler för ett nytt spel. De bestämmer reglerna innan någon vet vem som ska börja. Varför kan reglerna bli mer rättvisa då?', 'Ingen vet vilka regler som blir bäst för en själv.',
    [['Ingen behöver bry sig om vad de andra tycker.','Bestämmer de reglerna var för sig eller tillsammans?'],['Den som skriver reglerna får alltid börja spelet.','Vad är det de inte vet när de skriver reglerna?']],
    ['Vad skulle du vilja ha för regel om du visste att du började?','Jämför med hur du tänker om du inte vet din plats.'],
    'Den som vet att den börjar kan vilja ha en regel som gynnar den första. Den som inte vet tänker på hur det blir för alla.'),
  V('Tabellen handlar om två vänskaper. Vad visar den?', 'Vänner kan vara nära fast de sällan ses.',
    [['De som ses varje dag är alltid närmast.','Vad gör Edit och Jon när något är jobbigt? Gör Ali och Bea också så?'],['De som ses sällan slutar att bry sig.','Vad händer när Edit har det jobbigt, enligt tabellen?']],
    ['Vad mer än antalet dagar står i tabellen?','Jämför den sista raden för de två vänskaperna.'],
    'Edit och Jon ses sällan men berättar viktiga saker för varandra. Ali och Bea har kul varje dag. Vänskap kan se ut på olika sätt.',
    TABELL('Två vänskaper (skrivet för övningen)', ['','Ali och Bea','Edit och Jon'], [['Ses','varje dag','två gånger om året'],['Gör','spelar spel','promenerar'],['När något är jobbigt','säger inget','ringer varandra']])),
  V('Klassen har vunnit ett pris. Tuva säger: ”Alla ska dela på det, för alla har kämpat.” Vilket svar säger emot just Tuvas skäl?', '”Alla kämpade inte lika mycket.”',
    [['”Priset är en bok om rymden.”','Handlar det om vem som ska få priset?'],['”Vi vann ett pris i fjol också.”','Har det med vem som har kämpat att göra?']],
    ['Vilket skäl ger Tuva?','Ett motargument svarar på skälet. Vilket svar handlar om samma sak som Tuvas skäl?'],
    'Tuvas skäl är att alla har kämpat. Den som vill säga emot måste visa att skälet inte håller. De andra svaren handlar om något annat. Vem som har rätt kan man tycka olika om.'),
  N('Tre kompisar säljer saft och får in 150 kronor. Två av dem arbetar 1 timme var. Den tredje arbetar 3 timmar. De delar pengarna efter hur länge de har arbetat. Hur många kronor får den som arbetade längst?', 90,
    [[50,'Du har delat lika på tre. Hur ska pengarna delas i uppgiften?'],[30,'Det är vad en timme ger. Hur många timmar arbetade den tredje?'],[75,'Har du delat på två? Hur många timmar arbetade alla tillsammans?'],[450,'Kan en person få mer än de har tillsammans?']],
    ['Hur många timmar har alla arbetat tillsammans?','Räkna först ut hur mycket pengar en timme ger.'],
    '1 + 1 + 3 = 5 timmar. 150 / 5 = 30 kronor per timme. 3 · 30 = 90 kronor. Att dela efter arbete är en tredje sorts rättvisa.'),
  V('Klassen ska på museum. Leo behöver en vuxen med sig för att våga gå in. Hedda säger: ”Det är orättvist att Leo får en egen vuxen.” Vilket svar prövar bäst om det är orättvist?', '”Vad händer för Leo och för oss andra om Leo inte får det?”',
    [['”Vad kostar det för skolan att ha en vuxen till med oss dit?”','Det kan vara bra att veta. Men säger priset om det är rättvist mot Hedda?'],['”Vem i klassen håller med Hedda, och vilka håller inte med?”','Blir något rättvist för att många tycker det?']],
    ['Vad är det Hedda jämför?','Rättvisa handlar om hur det blir för dem det gäller. Vilket svar frågar om det?'],
    'Frågan jämför följderna. Utan en vuxen kan Leo inte vara med. Hedda kan tänka på om något blir sämre för de andra. Sedan kan man diskutera om det är orättvist eller efter behov.')
];

omrade({ arskurs:5, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak5-vanskap-och-rattvisa', spar:1, uppgift:K1[1] }, { del:'religion-ak5-vanskap-och-rattvisa', spar:1, uppgift:K1[3] },
    { del:'religion-ak5-vanskap-och-rattvisa', spar:2, uppgift:K2[3] }, { del:'religion-ak5-vanskap-och-rattvisa', spar:2, uppgift:K2[2] },
    { del:'religion-ak5-vanskap-och-rattvisa', spar:3, uppgift:K3[2] }, { del:'religion-ak5-vanskap-och-rattvisa', spar:3, uppgift:K3[4] }
  ],
  delar:{
    'religion-ak5-vanskap-och-rattvisa': {
      titel:'Vänskap och rättvisa',
      forklaring:[
        '[[Rättvisa]] kan betyda olika saker. Ibland är det rättvist att alla får [[lika]]. Ibland är det rättvist att var och en får [[efter behov]]. Man kan också dela efter hur mycket någon har arbetat. Därför räcker det inte att säga ”det är rättvist”. Man behöver ett [[skäl]].',
        'I en [[vänskap]] vill man varandra väl. En god vän är ofta ärlig, lyssnar och är [[lojal]]. Då växer [[tilliten|tillit]].',
        'Att vara lojal är inte att alltid hålla med. En god vän kan säga ifrån när något är fel. Om någon far illa ska en vuxen få veta. Då räcker det inte att vara en bra kompis.',
        'Många religioner och livsåskådningar lär att alla människor har lika värde. Men människor kan ändå tycka olika om vad som är rättvist i en viss situation.'
      ],
      exempel:{ titel:'Exempel: Lika eller efter behov?', steg:[
        'I klassrummet står en kaktus och en tomatplanta. Agnes ger dem lika mycket vatten varje dag.',
        'Fråga: Vad får var och en? Exakt samma sak. Det är lika.',
        'Fråga: Vad behöver var och en? Kaktusen vill ha lite vatten. Tomaten vill ha mycket.',
        'Fråga: Vad blir följden? Kaktusen kan ruttna. Här är det bättre att ge efter behov.'] },
      ord:{ 'rättvisa':'Att människor blir behandlade på ett sätt som går att försvara med bra skäl.', 'lika':'Samma för alla.', 'efter behov':'Var och en får det hen behöver.', 'skäl':'Varför man tycker eller gör något.', 'vänskap':'När människor tycker om varandra och vill varandra väl.',
        'lojal':'Att stå på någons sida och gå att lita på.', 'tillit':'Att kunna lita på någon.', 'diskriminering':'När någon behandlas sämre för till exempel religion, kön eller hudfärg.', 'motargument':'Ett skäl som säger emot det någon annan har sagt.', 'sikhism':'En religion som började i Indien för ungefär 500 år sedan. Den som följer den kallas sikh.', 'livsåskådning':'Ett sätt att se på livet och på vad som är viktigt. Det kan vara en religion, men måste inte vara det.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Fem barn vill öva på en skateboardramp. Bara en får åka i taget, och de har 60 minuter. Två av barnen ska tävla på lördag. Förklara hur de kan dela tiden. Skriv vad någon annan kan tycka om ditt förslag. Skriv 4–7 meningar.',
        checklista:['Jag säger om jag delar lika eller efter behov.','Jag ger ett skäl.','Jag skriver vad någon annan kan tycka.','Jag har skrivit 4–7 meningar.'],
        exempel:'Jag tycker att de ska dela tiden … Skälet är att …',
        modell:{
          1:'Jag tycker att de ska dela tiden lika. Då får alla åka lika länge. Skälet är att alla vill åka. De som ska tävla kan tycka att de får för lite tid.',
          2:'Jag vill dela tiden efter behov. De två som ska tävla får 15 minuter var. De andra tre delar på 30 minuter. Skälet är att tävlingen är redan på lördag. De andra kan tycka att det är orättvist, för de har också väntat. Därför kan de få börja nästa gång.',
          3:'Jag tycker att de ska blanda lika och efter behov. Först åker alla fem lika länge, 10 minuter var. Då är 10 minuter kvar, och dem får de två som ska tävla. Skälet är att alla vill vara med, men att två behöver öva mer. Någon kan säga att det är orättvist att tävla och dessutom få mer tid. Mitt svar är att det bara gäller den här veckan. Nästa vecka delar de lika igen.'
        }
      }
    }
  }
});

})();
/* === SLUT: etik-och-livsfragor === */
