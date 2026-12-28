/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: samhallsomvandlingar-framvaxten-av-civilisationer-och-industrisamhallen === */
/* Historia åk 7: Samhällsomvandlingar. Källtexterna och de påhittade personerna är skrivna för övningen. Fakta: Järnvägsmuseet, National Archives (lagen 1833), Sundsvalls museum, Museo Egizio (strejkpapyrusen), harappa.com. */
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

/* ---------- Del 1: Den industriella revolutionen ---------- */
const REGLER = TEXT('Regler på en fabrik 1865 (skrivna för övningen)',
  'Klockan ringer kl. 6. Då ska alla stå vid sin maskin. Den som kommer mer än tio minuter för sent förlorar lönen för en halv dag.',
  'Ingen får lämna sin maskin utan lov. Ingen får sjunga eller prata med andra under arbetet. Middag äts mellan kl. 12 och kl. 13. Arbetet slutar kl. 19.');
const VAVARE = TEXT('Två röster om de nya vävmaskinerna (skrivna för övningen)',
  'Thomas, vävare: ”Jag har vävt hemma i tjugo år. Jag började när jag ville och tog paus när barnen behövde mig. Nu väver maskinerna i fabriken på en dag det som tar mig en hel vecka. Köparen betalar mig bara hälften så mycket som förut. Mina grannar har redan sålt sin vävstol.”',
  'Mr Hall, fabriksägare: ”Förr räckte tyget inte till alla. Mina maskiner väver många gånger fortare än en vävare vid en vävstol. Nu kan också vanliga familjer köpa två skjortor i stället för en. Jag har lånat mycket pengar till byggnaden. Om maskinerna står stilla en dag förlorar jag pengar.”');

const I1 = [
  V('De första stora garnfabrikerna låg vid forsar, där vattnet drev maskinerna. Sedan kom ångmaskinen, som eldades med kol. Vad blev möjligt då?', 'Att bygga fabriker långt från forsande vatten',
    [['Att bygga fabriker utan några maskiner i dem','Vad skulle ångmaskinen driva om det inte fanns maskiner?'],['Att låta vattnet rinna fortare i alla forsar','Ändrar en ångmaskin en fors? Vad ändrade den för den som byggde?']],
    ['Varför måste de första fabrikerna ligga vid en fors?','Tänk på vad som gav kraft före och efter ångmaskinen.'],
    'Med ångmaskinen behövdes ingen fors. Fabriken kunde ligga i en stad, nära arbetare, kol och hamnar. Det är en orsak till att en del städer växte så snabbt.'),
  N('Vid en spinnrock kunde en person spinna en tråd i taget. En tidig spinnmaskin kunde spinna 8 trådar samtidigt. Hur många trådar kan 5 sådana maskiner spinna samtidigt?', 40,
    [[13,'Du har lagt ihop talen. Hur många trådar ger varje maskin?'],[8,'Så många ger en maskin. Hur många maskiner är det?'],[5,'Så många är maskinerna. Hur många trådar ger varje maskin?']],
    ['Hur många trådar ger två maskiner?','Varje maskin ger 8 trådar. Räkna 8 en gång för varje maskin.'],
    '5 · 8 = 40 trådar. Med spinnrock hade det behövts 40 personer. Därför blev garn billigare, men många som spann hemma förlorade sin inkomst.'),
  T('Arbetarna på ett sågverk går ihop i en förening. Tillsammans ska de förhandla om lön och arbetstid. Vad kallas en sådan förening?', 'fackförening', ['fackföreningen','en fackförening','fack','facket','fackförbund','ett fackförbund'],
    [['strejk','Strejk är när arbetare slutar arbeta för en tid. Vad heter själva föreningen?'],['idrottsförening','I den tränar man. Vad heter en förening för dem som har samma sorts arbete?']],
    ['Vad gör föreningen för dem som arbetar?','Ordet börjar på fack.'],
    'Det kallas fackförening. En ensam arbetare hade ofta lite att säga till om. Som grupp kunde de förhandla med ägaren.', 'Ordet är sammansatt. Första delen betyder yrke eller sorts arbete. Vilken är den?'),
  V('Läs reglerna. Vad var viktigast för den som skrev dem?', 'Att alla arbetade samtidigt efter klockan',
    [['Att alla kunde hjälpa varandra','Vad säger reglerna om att prata och om att lämna sin maskin?'],['Att alla fick välja sin arbetstid','Vad händer med den som kommer för sent?']],
    ['Vad får den betala som inte kommer i tid?','Räkna hur många klockslag som finns i texten. Vad säger det?'],
    'En maskin i gång behöver någon som sköter den hela tiden. Därför blev klockan viktig. På landet hade arbetet mer styrts av väder, årstid och djur.', REGLER),
  O('Så blev bomull till en skjorta på 1800-talet. Ordna stegen.', ['Garnet vävs till tyg i en vävmaskin.','Tyget säljs och sys till en skjorta.','Bomull kommer med fartyg från ett varmt land.','En spinnmaskin gör garn av bomullen.'], 'CDAB',
    ['Vad finns först: garnet eller bomullen?','Man kan inte väva utan garn, och man kan inte sy utan tyg.'],
    'Bomullen kommer med fartyg (C), spinns till garn (D), vävs till tyg (A) och säljs (B). Mycket av bomullen odlades av förslavade människor i Amerika. Det billiga tyget i Europa byggde alltså delvis på slaveri.', 'Vad behövs för att göra tyg? Och vad behövs för att göra garn?'),
  V('När järnvägen kom kunde en stad få färsk mjölk från gårdar som låg många mil bort. Vad hade ändrats?', 'Resan tog timmar i stället för dagar.',
    [['Mjölken blev dyrare att köpa i staden.','Frågan gäller hur mjölken kunde vara färsk. Vad gick fortare?'],['Mjölken blev inte längre sur av värme.','Blir mjölk fortfarande sur efter några dagar? Vad är det som går fortare?']],
    ['Vad händer med mjölk som är på väg för länge?','Jämför en häst med vagn och ett tåg.'],
    'Tåget gick mycket fortare än häst och vagn. Då hann mjölken fram innan den blev dålig. Staden fick mer mat, och bönderna fick fler köpare.'),
  V('På 1800-talet klagade många på luften i fabriksstäderna. Husen blev svarta av sot. Vad var den viktigaste orsaken?', 'Maskiner och spisar eldades med kol.',
    [['Vägarna var fulla av bilar och bussar.','Fanns det bilar i mitten av 1800-talet? Vad gav värme och kraft då?'],['Havet förde med sig damm och sand.','Låg alla fabriksstäder vid havet? Vad kommer ut ur en skorsten?']],
    ['Vad kommer ut ur skorstenen på en fabrik med ångmaskin?','Tänk på vilket bränsle som användes både i fabriker och hemma.'],
    'Kol gav mycket kraft men också rök och sot. I trånga städer med många skorstenar blev luften ohälsosam. Det var en nackdel som drabbade alla, men mest dem som bodde nära fabrikerna.'),
  V('År 1833 kom en lag i Storbritannien. Barn under 9 år fick inte längre arbeta i de flesta textilfabriker. Vad berättar lagen om tiden före?', 'Så små barn hade arbetat i fabrikerna.',
    [['Så små barn hade fått lika hög lön som vuxna.','Handlar lagen om lön? Vad är det den förbjuder?'],['Så små barn hade gått i skolan varje dag.','Vad skulle lagen då ha varit till för?']],
    ['Varför förbjuder man något i en lag?','Man förbjuder sällan något som ingen gör. Vad måste ha hänt?'],
    'En lag är också en historisk källa. Att den behövdes visar att små barn faktiskt arbetade. Äldre barn fick fortsätta, men med kortare arbetsdag.'),
  V('Göran gör hela stolar för hand i en verkstad. Sedan byter Göran till en fabrik. Där är arbetet att borra samma hål i samma sorts bräda hela dagen. Vad är en fördel för fabriken?', 'Var och en blir snabb på en liten uppgift.',
    [['Var och en får bestämma hur stolen ska se ut.','Göran borrar samma hål hela dagen. Hur mycket går det då att bestämma?'],['Var och en lär sig alla delar av hantverket.','Vad lär man sig om man bara gör en sak?']],
    ['Vad händer med farten när man gör samma sak hundra gånger?','Frågan gäller fabriken. Vad vill den som äger fabriken få fram mycket av?'],
    'När arbetet delas upp i små delar går det fortare. Det kallas arbetsdelning. För Göran kunde det bli enformigt. Kunskapen om att bygga hela stolar behövdes inte längre.'),
T('Ett land har allt fler fabriker. År för år flyttar människor från byarna, och en allt större del av befolkningen bor i städer. Vad kallas det?', 'urbanisering', ['urbaniseringen','urbanisation','en urbanisering'],
    [['industrialisering','Det handlar om fabrikerna. Vad kallas det när städerna växer?'],['emigration','Då flyttar man till ett annat land. Vart flyttar människorna här?'],['inflyttning','Ja, till städerna. Men vilket ämnesord börjar på u?']],
    ['Vilken förändring handlar frågan om: var man arbetar eller var man bor?','Ordet börjar på urban, som betyder att något hör till en stad.'],
    'Det heter urbanisering. Industrialisering och urbanisering hör ofta ihop: fabrikerna behövde arbetare, och arbetarna behövde bo i närheten.', 'Ordet handlar om städer. På vilken bokstav börjar det?')
];
const I2 = [
  V('Läs texten. Vad är Thomas och Mr Hall överens om?', 'Att maskinerna väver mycket fortare än en människa',
    [['Att maskinerna har gjort livet bättre för alla vävare','Vad har hänt med betalningen till Thomas?'],['Att maskinerna borde stå stilla minst en dag i veckan','Vad förlorar Mr Hall om de står stilla?']],
    ['Vad säger båda om hur snabbt arbetet går?','Stryk under det som finns i båda rösterna. Hoppa över det som bara en säger.'],
    'Båda beskriver samma fakta: maskinerna är snabbare. Men följderna är olika för dem. Thomas får sämre betalt, och Mr Hall kan sälja mer. Samma förändring kan alltså vara både bra och dålig.', VAVARE),
  V('År 1862 blev järnvägen mellan Stockholm och Göteborg klar. Varje stad hade då sin egen tid efter solen. Klockorna i städerna skilde 24 minuter. Varför infördes en särskild järnvägstid?', 'Tidtabellen måste betyda samma sak på alla stationer.',
    [['Solen gick upp samtidigt på alla stationer längs järnvägen.','Om solen gick upp samtidigt, varför skilde det då 24 minuter?'],['Tågen gick fortare när klockan var densamma i hela landet.','Drivs ett tåg av en klocka? Vad behöver den som ska passa tåget?']],
    ['Vad händer om två stationer på samma linje har olika tid?','Tänk på två tåg som ska mötas på samma räls.'],
    'Med olika tider blir en tidtabell omöjlig att förstå, och tåg kan krocka. Järnvägen visar hur en uppfinning kan ändra något så vardagligt som klockan. År 1879 fick hela Sverige samma tid.'),
  N('Läs reglerna. Arbetsdagen börjar kl. 6 och slutar kl. 19. Middagen är en timme och räknas inte som arbete. Man arbetar sex dagar i veckan. Hur många timmar i veckan blir det?', 72,
    [[78,'Du har glömt att dra bort middagen. Hur lång är den?'],[12,'Så många timmar blir det på en dag. Hur många dagar är det?'],[60,'Du har räknat med fem dagar. Hur många står det i frågan?'],[84,'Du har räknat med sju dagar. Hur många står det i frågan?']],
    ['Hur många timmar är det mellan kl. 6 och kl. 19?','Dra bort middagen från en dag. Räkna sedan ut hela veckan.'],
    'Från kl. 6 till kl. 19 är det 13 timmar. 13 − 1 = 12 timmars arbete per dag. 6 · 12 = 72 timmar. I dag är en vanlig arbetsvecka i Sverige ungefär 40 timmar.', REGLER),
  V('Den industriella revolutionen började i Storbritannien i slutet av 1700-talet. Vilka orsaker passar bäst tillsammans?', 'Där fanns bränsle, pengar att satsa och handel med många länder.',
    [['Där fanns inga bönder, så alla måste arbeta i en fabrik.','De flesta britter hade tidigare arbetat på landet. Vad behövs för att bygga och driva en fabrik?'],['Där fanns inga hantverkare, så allt måste göras av maskiner.','Det fanns många skickliga hantverkare. Vad behövs för att driva en ångmaskin?']],
    ['Vad behöver man för att bygga en fabrik och hålla den i gång?','Tänk på tre saker: kraft, pengar och någon som köper.'],
    'Flera orsaker samverkade. Bränslet gav kraft. Rika personer kunde låna ut och satsa pengar. En del av pengarna kom från slavhandel och kolonier. Genom handeln kom råvaror in, och varorna kunde säljas i många länder.'),
  O('Arbetarna i en fabrik vill ha högre lön (skrivet för övningen). Ordna det som händer.', ['Alla på fabriken bildar en fackförening.','Ägaren och föreningen skriver ett avtal om lönen.','En arbetare ber ensam om högre lön men får nej.','Föreningen och ägaren möts och förhandlar.'], 'CADB',
    ['Varför bildar arbetarna en förening? Vad har hänt före det?','Ett avtal skrivs när två parter har kommit överens. Vad gör de innan?'],
    'En ensam arbetare får nej (C). Då går arbetarna ihop (A). Föreningen förhandlar (D), och till sist skrivs ett avtal (B). I verkligheten kunde det ta många år, och ibland gav förhandlingarna inget.', 'Vad gör att arbetarna vill gå ihop? Börja där.'),
  V('År 1879 sänkte sågverken i Sundsvall lönerna. Tusentals arbetare slutade arbeta. Landshövdingen, statens högsta chef i länet, kallade in soldater. De flesta arbetare fick gå tillbaka utan högre lön. Varför ses strejken ändå som viktig?', 'Den visade att många arbetare kunde agera tillsammans.',
    [['Den gjorde att lönerna höjdes direkt i hela landet.','Vad fick arbetarna när de gick tillbaka?'],['Den gjorde att alla sågverken i Sundsvall lades ner.','Vart gick arbetarna när strejken var slut?']],
    ['Kan en händelse vara viktig även om den misslyckas?','Vad var nytt med att så många gjorde samma sak på samma gång?'],
    'Strejken var en av de största i Sverige under 1800-talet. Den kom innan det fanns stora fackföreningar. Senare bildades många, och 1898 gick flera av dem ihop i LO.'),
  V('När tyg vävdes med maskiner blev det billigare. Vilken följd var en fördel för dem som köpte tyget?', 'Fler familjer hade råd med ett ombyte kläder.',
    [['Fler familjer kunde sälja tyg som de vävde hemma.','Vad hände med priset på tyg som man vävde för hand?'],['Fler familjer slapp arbeta för att få pengar.','Räcker billigare tyg för att man ska slippa arbeta?']],
    ['Vad gör människor när en vara blir billigare?','Frågan gäller köparen, inte den som väver.'],
    'Lägre pris gjorde att fler kunde köpa kläder. Samtidigt fick de som vävde hemma mindre betalt. En följd kan vara bra för en grupp och dålig för en annan.'),
  V('I slutet av 1800-talet började många städer bygga rör för rent vatten och avlopp. Vad var en viktig orsak?', 'Sjukdomar spreds med smutsigt vatten när många bodde tätt.',
    [['Brunnarna på landet hade slutat att ge vatten till städerna.','Handlar det om hur mycket vatten som fanns eller om hur rent det var?'],['Fabrikerna behövde få vatten av samma sort som hemmen.','En fabrik kan ta vatten ur en å. Vad var farligt för människorna?']],
    ['Vad händer med avfall när tusentals människor bor nära varandra?','Tänk på sjukdomen kolera. Hur kan den spridas i en trång stad?'],
    'När städerna växte snabbt blev vattnet smutsigt. Kolera och andra sjukdomar spreds. Rent vatten och avlopp räddade många liv. Det var ett sätt att lösa ett problem som industristaden hade skapat.'),
  T('Ångmaskiner behövde ett bränsle som fanns i stora mängder i brittiska gruvor. Det är svart och brinner länge. Vad heter det?', 'kol', ['stenkol','kolet','stenkolet'],
    [['olja','Olja blev viktig senare. Vad bröt man i gruvorna på 1700- och 1800-talet?'],['ved','Ved kommer från träd. Vad bryter man i en gruva?'],['järn','Järn brinner inte som bränsle. Vad eldade man med för att smälta järnet?'],['träkol','Träkol gör man av ved. Vilket bränsle bröts i gruvor?']],
    ['Vad eldade man med i de första ångloken?','Bränslet har bildats av växter under miljoner år.'],
    'Det är kol, ofta kallat stenkol. Det gav mycket mer kraft än vindkraft och vattenhjul kunde ge på samma plats. Men gruvarbetet var farligt, och röken var skadlig.', 'Tänk på vad som bröts i gruvor och eldades i ånglok. Vad är det?'),
V('Tabellen visar varför tre personer flyttade till en fabriksstad på 1800-talet. Vem tvingades bort från landet i stället för att lockas av staden?', 'Karl',
    [['Hedda','Var det något i byn eller något i staden som avgjorde för Hedda?'],['Nils','Vad hoppades Nils på? Finns det i byn eller i staden?']],
    ['Vilket skäl handlar om byn, och vilka handlar om staden?','Skilj på det som får någon att lämna en plats och det som lockar någon till en ny.'],
    'Karl hade varken jord eller arbete. Sådant drev bort människor från landet. Hedda och Nils lockades av något i staden. De flesta som flyttade hade nog skäl av båda sorterna.',
    TABELL('Tre som flyttade (skrivet för övningen)', ['Person','Skäl'], [['Hedda','fabriken betalar lön varje vecka'],['Karl','storebror fick gården, och ingen i byn behöver en dräng'],['Nils','vännerna i staden berättar om kvällsskola']]))
];
const I3 = [
  V('Läs texten. Du vill veta hur det var att arbeta i Mr Halls fabrik. Vilken röst behöver du mest till?', 'En person som sköter en av hans maskiner varje dag',
    [['En annan vävare som arbetar hemma precis som Thomas','Vad vet den som arbetar hemma om livet i fabriken?'],['En annan fabriksägare som har lika många maskiner','Ser ägaren arbetet på samma sätt som den som utför det?']],
    ['Vilka är med i texten, och vem är inte med?','Leta efter den som skulle ha egna upplevelser av just det frågan gäller.'],
    'Thomas arbetar hemma, och Mr Hall äger fabriken. Ingen av dem står själv vid maskinen. Historiker frågar alltid vilka röster som finns i källorna och vilka som saknas.', VAVARE),
  V('Ordet revolution betyder en snabb och stor förändring. En del historiker tycker att ordet passar dåligt för industrialiseringen. Vilket argument har de?', 'Den tog många årtionden och kom vid olika tid i olika länder.',
    [['Den ändrade nästan ingenting i hur människor arbetade och bodde.','Hur stor var förändringen från gård till fabrik? Vad är det ordet snabb handlar om?'],['Den gick fredligt till, och inga var emot de nya maskinerna.','En del arbetare slog faktiskt sönder maskiner. Vilken del av ordets betydelse kan man ifrågasätta?']],
    ['Vilka två saker betyder ordet revolution?','Ingen tvivlar på att förändringen var stor. Vad återstår att diskutera?'],
    'Förändringen var stor, men den tog lång tid. I Sverige kom den igång på allvar först omkring 1870. Andra historiker behåller ordet, för att följderna blev så stora. Båda sidorna har skäl.'),
  N('En handvävare väver 4 meter tyg på en dag. En vävmaskin väver 40 meter. En arbetare i fabriken sköter 2 maskiner (skrivet för övningen). Hur många handvävare behövs för att väva lika mycket som en arbetare i fabriken?', 20,
    [[10,'Så många motsvarar en maskin. Hur många maskiner sköter arbetaren?'],[80,'Så många meter väver arbetaren på en dag. Hur många handvävare behövs till det?'],[5,'Du har delat med maskinerna. Blir det mer eller mindre tyg med två maskiner?']],
    ['Hur många meter tyg kommer från de två maskinerna tillsammans?','Dela sedan det talet med hur många meter en handvävare hinner.'],
    '2 · 40 = 80 meter per dag. 80 / 4 = 20 handvävare. Talen är påhittade, men de visar varför handvävarna inte kunde sälja lika billigt.'),
  V('Lagen från 1833 begränsade barnens arbete i brittiska textilfabriker. Staten anställde bara fyra inspektörer för att kontrollera den. Vilken slutsats är rimlig?', 'Lagen var ett viktigt steg, men många kunde bryta mot den.',
    [['Lagen var meningslös, för den gällde inte några fabriker.','Vilka fabriker gällde den? Vad var det som brast?'],['Lagen löste problemet, för ingen vågade bryta mot den.','Hur många fabriker hinner fyra personer besöka?']],
    ['Vad behövs mer än en lag för att något ska ändras på riktigt?','Fyra personer skulle kontrollera tusentals fabriker. Vad blir följden?'],
    'Lagen visade att staten tog ansvar. Men med få inspektörer kunde ägare bryta mot reglerna utan att bli upptäckta. Barnarbetet minskade först steg för steg, med fler lagar, kontroll och skolgång.'),
  V('Jämför arbetarens vecka 1850 och 1880 i tabellen. Vad har hänt?', 'Mer pengar blev över när hyra och mat var betalda.',
    [['Hyran tog en större del av lönen än den gjorde förut.','Räkna: 4 av 10 och 5 av 15. Vilken är den största delen?'],['Maten tog lika stor del av lönen som den gjorde förut.','Priset är lika. Men är lönen lika? Hur stor del blir det då?']],
    ['Vad är kvar av lönen när hyran och maten är betalda?','Räkna ut det för båda åren. Jämför sedan.'],
    'År 1850 blev det 10 − 4 − 5 = 1 krona över. År 1880 blev det 15 − 5 − 5 = 5 kronor. Lönerna steg ofta först efter lång tid. Därför beror svaret på om livet blev bättre också på vilket år man tittar på.',
    TABELL('En arbetares vecka (skrivet för övningen)', ['Kronor','1850','1880'], [['Lön','10','15'],['Hyra','4','5'],['Mat','5','5']])),
  O('Fabriker i ett land kan förändra arbetet i ett annat. Ordna från orsak till följd.', ['Färre köper tyg av vävarna i Indien.','Brittiska maskiner gör stora mängder billigt tyg.','Många indiska vävare måste hitta ett annat arbete.','Det brittiska tyget säljs i Indien.'], 'BDAC',
    ['Var börjar kedjan: i Indien eller i Storbritannien?','Fråga vid varje rad: varför hände det? Leta efter svaret i en annan rad.'],
    'Maskinerna gjorde tyget billigt (B). Det såldes i Indien (D), och då fick de indiska vävarna färre kunder (A). Många måste byta arbete (C). Indien hade länge varit känt för sina fina tyger. Industrialiseringen band ihop platser långt från varandra.', 'Varför skulle vävarna i Indien förlora kunder? Vad måste ha hänt före det?'),
  V('På 1890-talet diskuterade man om arbetsdagen skulle bli kortare. Vilket argument kommer troligen från en fabriksägare?', 'Om maskinerna står stilla blir varje meter tyg dyrare.',
    [['Om vi är utvilade gör vi färre misstag vid maskinerna.','Vem är vi i den meningen?'],['Om vi slutar tidigare hinner vi gå på kurser på kvällen.','Vem är det som vill hinna gå på kurs?']],
    ['Vem betalar för maskinerna?','Läs ordet vi i varje argument. Vilka syftar det på?'],
    'Ägaren hade kostnader för maskiner och lån. Arbetarna tänkte på hälsa, säkerhet och fritid. Båda hade skäl som var viktiga för dem. I Sverige infördes åtta timmars arbetsdag för de flesta omkring 1920.'),
  V('Industrialiseringen gav många följder. Vilken av dem kunde människor på 1800-talet inte se själva?', 'Att koldioxid från kolet skulle göra jorden varmare',
    [['Att röken från skorstenarna gjorde husen svarta av sot','Syns sot på en vägg? Vilken följd kom långt senare?'],['Att vattnet i ån bytte färg nedanför fabriken som färgade tyg','Syns det om vattnet byter färg? Vilken följd märks först efter lång tid?']],
    ['Vilka följder märks direkt där man bor?','Leta efter något som varken syns eller luktar och som tar lång tid.'],
    'Sot och smutsigt vatten syntes direkt. Koldioxid syns inte, och uppvärmningen har kommit långsamt. En händelse kan alltså ha följder som märks först många generationer senare.'),
  V('Moa säger: ”Alla fick det sämre när fabrikerna kom.” Vilket faktum talar tydligast emot Moa?', 'Tyg, tidningar och resor blev billigare för många.',
    [['Arbetsdagen i en fabrik var ofta tolv timmar.','Stöder det Moa, eller talar det emot?'],['Bostäderna nära fabrikerna var ofta trånga.','Är det något som blev bättre eller sämre?']],
    ['Vad behöver du visa för att gå emot ordet alla?','Dela in de tre uppgifterna i för och emot. Vilken hamnar ensam?'],
    'Moa har rätt i att mycket var hårt. Men ordet alla stämmer inte, för en del följder var bra för många. Historiker brukar därför fråga: bättre eller sämre för vem, och när?'),
V('Greta och Emil flyttar till samma fabriksstad år 1870. Greta får arbete i ett tryckeri och ett eget rum. Emil delar rum med sju andra och blir sjuk av det smutsiga vattnet. Vad kan man säga om flytten till städerna?', 'Den gav möjligheter, men följderna blev olika för olika människor.',
    [['Den var bra för alla, eftersom det fanns arbete i staden.','Hade Emil det bra där?'],['Den var dålig för alla, eftersom städerna var trånga och smutsiga.','Vad fick Greta genom att flytta?']],
    ['Vad är lika för Greta och Emil, och vad är olika?','Pröva varje slutsats på båda två. Stämmer den för både Greta och Emil?'],
    'Samma flytt kunde leda till olika liv. Lön, bostad och hälsa avgjorde mycket. Städerna växte ofta fortare än man hann bygga hus, avlopp och vattenledningar. Två exempel räcker inte för att säga hur de flesta hade det.')
];

/* ---------- Del 2: De första civilisationerna ---------- */
/* Lertavla ritad efter principen i de tidigaste tavlorna från Uruk: runt märke = 10, smalt märke = 1. */
const TAVLA = { figure:`<svg viewBox="0 0 300 130" role="img" aria-label="Skiss av en lertavla, ritad för övningen. Till vänster finns en bild av en kruka. Till höger finns 3 runda märken på en rad och 4 smala märken på raden under."><rect x="20" y="6" width="260" height="118" rx="22" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M54 34H86M60 34V48C38 60 40 94 58 106H82C100 94 102 60 80 48V34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="112" y1="16" x2="112" y2="114" stroke="currentColor" stroke-width="1.5"/>${[142, 182, 222].map(x => `<circle cx="${x}" cy="42" r="12" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>`).join('')}${[138, 168, 198, 228].map(x => `<path d="M${x - 7} 78H${x + 7}L${x} 104Z" fill="none" stroke="currentColor" stroke-width="2"/>`).join('')}</svg>` };
const KANAL = TEXT('En kung berättar (skriven för övningen)',
  'Jag är kungen, den store, den som sörjer för sitt folk. Marken var torr, och folket var hungrigt. Jag lät gräva en kanal från floden till åkrarna. Den är längre än någon kanal före den.',
  'Nu växer kornet högt. Förråden är fulla, och alla prisar mitt namn. Guden vid min sida är nöjd med mig. Den som skadar kanalen ska straffas.');

const C1 = [
  N('De första rikena växte fram omkring 3000 f.Kr., alltså 3 000 år före vår tideräknings början. Ungefär hur många år gick det från dess till år 2000 e.Kr.?', 5000,
    [[1000,'Du har dragit bort. Ligger åren på samma sida om tideräkningens början?'],[3000,'Så lång tid är det fram till tideräkningens början. Hur långt är det sedan till år 2000?'],[2000,'Så lång tid är det efter tideräkningens början. Hur lång tid gick det före?']],
    ['Hur lång tid går det först, fram till att vår tideräkning börjar?','Rita en tidslinje. Lägg ihop tiden före och tiden efter tideräkningens början.'],
    'Först går 3 000 år och sedan 2 000 år till. 3 000 + 2 000 = 5 000 år. När man räknar från f.Kr. till e.Kr. lägger man ihop talen.'),
  O('Årtal med f.Kr. räknas baklänges, så ett större tal är äldre. Ordna händelserna från äldst till yngst.', ['Farao Tutankhamun blir kung, omkring 1330 f.Kr.','Den stora pyramiden i Giza byggs, omkring 2560 f.Kr.','Romarna har ett stort rike runt Medelhavet, 100 e.Kr.','Egypten blir ett enda rike, omkring 3100 f.Kr.'], 'DBAC',
    ['Vilket av talen med f.Kr. är störst?','Den händelse som har e.Kr. kommer efter alla med f.Kr.'],
    'Störst tal före Kristus är äldst: 3100 (D), 2560 (B) och 1330 (A). Sist kommer 100 e.Kr. (C). Pyramiden var över tusen år gammal när Tutankhamun levde.', 'Är 3100 f.Kr. före eller efter 1330 f.Kr.? Tänk på tidslinjen.'),
  V('En familj behöver 100 korgar korn på ett år. I år får den 130 korgar. Vad kan familjen göra tack vare de 30 korgarna, alltså överskottet?', 'Byta dem mot redskap som någon annan har gjort',
    [['Sluta att odla korn under hela nästa år','Hur länge räcker 30 korgar? Vad kan man använda det som blir över till?'],['Lämna alla de 130 korgarna som skatt','Hur mycket behöver familjen själv? Vad är det som blir över?']],
    ['Vad gör man med något som man har för mycket av?','Tänk på en krukmakare som inte odlar egen mat.'],
    'Överskottet kan sparas, bytas eller lämnas som skatt. När bönder har mat att byta bort kan andra arbeta med något annat än att odla.'),
  T('Ett område styrs av en ledare. Där finns lagar, och människorna betalar skatt. Vad kallas ett sådant område? Ordet har fyra bokstäver.', 'stat', ['en stat','staten','stater'],
    [['stad','Nära! En stad är en stor ort. Vilken bokstav ska bytas för att det ska bli hela landet?'],['land','Det ordet säger mest var det ligger. Vilket ord med fyra bokstäver handlar om styre och lagar?'],['rike','Ett rike liknar det mycket. Vilket ord som börjar på s använder historiker om styre, lagar och skatt?']],
    ['Vad är det som har en regering, lagar och skatter i dag?','Ordet börjar på st och liknar ordet för en stor ort.'],
    'Det kallas stat. De första staterna behövde ledare, skrivare och skatter för att sköta förråd, kanaler och byggen.', 'Ordet börjar på st. Vad kallas ett område med eget styre och egna lagar?'),
  V('Arkeologer gräver ut ett hus i en gammal stad. I huset finns två ugnar, lera och hundratals krukor som ser likadana ut. Vad är den troligaste förklaringen?', 'Någon där hade som yrke att göra krukor.',
    [['Någon där var bonde och odlade allt själv.','Behöver en familj hundratals krukor? Vad tyder ugnarna på?'],['Någon där samlade på krukor från andra länder.','Skulle de då se likadana ut? Och varför finns det ugnar och lera?']],
    ['Hur många krukor behöver en vanlig familj?','Titta på alla fynd tillsammans: ugnar, lera och många likadana krukor.'],
    'Så många krukor gjordes för att bytas eller säljas. Det visar att alla i staden inte odlade sin egen mat. En del kunde arbeta som hantverkare.'),
  V('En kanal leder vatten från floden förbi tio byar, den ena efter den andra. Varför behövde byarna gemensamma regler?', 'Den första byn kunde ta så mycket att den sista blev utan.',
    [['Den sista byn kunde ta så mycket att floden blev helt tom.','Når vattnet den sista byn först eller sist?'],['Den första byn låg så nära floden att den inte behövde vatten.','Behöver åkrarna vatten även nära floden? Vem får vattnet först?']],
    ['I vilken ordning når vattnet byarna?','Tänk på en lång kö där den som står först kan ta hur mycket som helst.'],
    'Vattnet måste delas rättvist, och kanalen måste rensas. Då behövs regler och någon som ser till att de följs. Så kunde behovet av samarbete bidra till att ledare och lagar växte fram.'),
  V('I Indusdalens städer, i dagens Pakistan och Indien, har man hittat små vikter av sten. De följer samma system även i städer långt från varandra. Vad hade köpmännen för nytta av det?', 'De kunde lita på att varorna vägdes lika överallt.',
    [['De kunde ta olika betalt av alla som de mötte.','Blir det enklare att lura någon om vikterna är lika överallt?'],['De kunde bära med sig färre varor när de reste runt.','Påverkar vikterna hur mycket man bär? Vad använder man en vikt till?']],
    ['Vad använder man vikter till på en marknad?','Tänk dig att ett kilo var olika mycket i två städer. Vad skulle hända när man köpte något?'],
    'Samma vikter gjorde handeln rättvis och enkel. Det visar också att städerna hade mycket kontakt. Vem som bestämde systemet vet vi inte.'),
  N('Skissen visar en lertavla. På de äldsta tavlorna från Uruk kunde ett runt märke betyda 10 och ett smalt 1, när man räknade föremål. Bilden till vänster betyder kruka. Hur många krukor har skrivaren räknat?', 34,
    [[7,'Så många märken är det. Men är alla värda lika mycket?'],[43,'Du har bytt plats på dem. Vilket märke är värt 10?'],[70,'Du har räknat alla märken som 10. Vad är de smala värda?']],
    ['Hur mycket är de runda märkena värda tillsammans?','Räkna de runda för sig och de smala för sig. Lägg sedan ihop.'],
    '3 runda märken är 3 · 10 = 30. 4 smala märken är 4. Tillsammans blir det 34. En av de första uppgifterna för skriften var just att hålla reda på varor.', TAVLA),
  V('Långt efter att de första städerna hade byggts levde många människor som jägare och samlare. De flyttade med årstiderna. Vilken kunskap var viktigast för dem?', 'Var det fanns mat vid olika tider på året',
    [['Hur man räknar ut skatt på en skörd','Hade de skördar att betala skatt på?'],['Hur man gräver kanaler till åkrar','Odlade de på åkrar? Vad levde de av?']],
    ['Vad måste man veta om man jagar, fiskar och samlar?','Tänk på varför de flyttade just när årstiden ändrades.'],
    'De behövde veta mycket om djur, växter och väder. Människor som inte bodde i städer var inte sämre eller mindre kunniga. De hade ett annat sätt att leva, som passade platsen.')
];
const C2 = [
  V('I Mesopotamien, i dagens Irak, växte mycket korn. Men där fanns nästan ingen metall, hård sten eller bra virke. Ändå har man hittat verktyg av koppar där. Hur kan det förklaras?', 'De bytte korn och tyg mot metall från andra områden.',
    [['De gjorde koppar själva av lera och korn från åkrarna.','Kan metall göras av lera? Var finns koppar från början?'],['De fick koppar när floderna svämmade över varje år.','Floderna förde med sig slam. Vad kunde de ge i utbyte mot metall?']],
    ['Vad hade de för mycket av, och vad saknade de?','Tänk på vad någon i ett bergsområde kan ha behövt.'],
    'Överskottet av korn och tyg gick att byta mot metall, sten och virke. Handeln band ihop områden långt från varandra. Bristen på något kan alltså vara en orsak till handel.'),
  V('Nilen steg vid ungefär samma tid varje år. Egyptierna gjorde en kalender med 365 dagar. Vilken nytta hade bönderna av att räkna dagar?', 'De kunde vara redo att så när vattnet drog sig tillbaka.',
    [['De kunde bestämma vilken dag som vattnet skulle stiga.','Kan en kalender styra en flod? Vad kan man göra när man vet ungefär när?'],['De kunde slippa att arbeta på åkern under större delen av året.','Försvinner arbetet för att man räknar dagar? Vad kan man planera?']],
    ['Vad måste göras på åkern vid rätt tid?','Skilj på att styra något och att förbereda sig för det.'],
    'Med en kalender kunde man förbereda redskap, utsäde och arbete. Staten hade också nytta av den, till exempel när skatten skulle samlas in.'),
  O('Så kunde ett nytt yrke växa fram. Ordna från orsak till följd.', ['Någon måste hålla reda på allt som finns i förrådet.','Skörden räcker till mer än byn äter upp.','Byn gräver kanaler så att åkrarna får vatten.','En person får som yrke att räkna och skriva.'], 'CBAD',
    ['Vad måste hända innan det finns något att lägga i ett förråd?','Fråga vid varje rad: varför blev det så? Leta svaret i en annan rad.'],
    'Kanalerna (C) ger större skördar (B). Då behöver förrådet räknas (A), och någon kan bli skrivare (D). Skrivaren får mat ur förrådet i stället för att odla själv.', 'Varför skulle någon behöva räkna korn? Vad måste ha hänt före det?'),
  V('Omkring 1157 f.Kr. slutade hantverkarna som byggde kungagravar i Egypten att arbeta. De satte sig ner vid ett tempel, för de hade inte fått sitt korn. En skrivare antecknade det. Vad visar källan?', 'Hantverkarna behövde att staten delade ut mat till dem.',
    [['Hantverkarna odlade det mesta av sin mat bredvid gravarna.','Varför skulle de då sluta arbeta när kornet inte kom?'],['Hantverkarna hade fått så mycket mat att de ville vila.','Vad var det som inte hade kommit?']],
    ['Vad fick de i lön, och vad hände när den inte kom?','Tänk på vilka som odlade och vilka som gjorde annat.'],
    'De som inte odlade var beroende av att överskottet delades ut. När det inte fungerade protesterade de. Papyrusen finns på ett museum i Turin. Den berättar om en av världens äldsta kända strejker.'),
  V('I Caral i Peru byggde människor stora pyramider omkring 2600 f.Kr. De hade ingen kontakt med Egypten. Folk i dalen odlade bomull till nät, och folk vid kusten fångade fisk. Vad kan vi lära oss av Caral?', 'Städer kunde växa fram på flera sätt och på flera håll.',
    [['Städer kunde bara växa fram där man odlade mycket korn.','Vad levde människorna i och runt Caral av?'],['Städer kunde bara växa fram om man kopierade Egypten.','Vad står det om kontakten med Egypten?']],
    ['Vad liknar Egypten, och vad är annorlunda?','Leta efter ordet bara i svaren. Stämmer det med texten?'],
    'Forskare tror att man i Caral bytte bomull och nät mot fisk. Arkeologer har inte hittat någon keramik därifrån. Det finns alltså inte en enda väg till en stad. Världen hade flera tidiga centrum.'),
  N('En bonde i en tidig stat skördar 250 krukor korn. Skatten är en tiondel av skörden (skrivet för övningen). Hur många krukor har bonden kvar?', 225,
    [[25,'Så mycket är skatten. Hur mycket är kvar?'],[240,'Du har dragit bort 10. Vad är en tiondel av 250?'],[275,'Du har lagt till skatten. Får bonden mer eller mindre kvar?']],
    ['Hur mycket är en tiondel av 250?','Dela 250 med 10. Dra sedan bort det från skörden.'],
    'En tiondel är 250 / 10 = 25 krukor. 250 − 25 = 225 krukor är kvar. Skatten kunde gå till soldater, byggen och ledarnas lyx, men också till förråd för dåliga år.'),
  V('I ett hett område har bönder lett flodvatten till samma åkrar i flera hundra år. Lite salt finns i allt flodvatten. När vattnet dunstar blir saltet kvar. Vilket problem kan komma till slut?', 'Skördarna blir mindre, för jorden har blivit för salt.',
    [['Skördarna blir större, för salt är näring för alla växter.','Växer det bra i mycket salt jord? Hur ser det ut på en strand?'],['Skördarna blir desamma, för saltet följer med ångan upp.','Läs igen: vad händer med saltet när vattnet dunstar?']],
    ['Vart tar saltet vägen när vattnet försvinner upp i luften?','Lite salt varje år blir mycket på flera hundra år. Vad tål växterna?'],
    'Forskare har hittat tecken på att det hände i södra Mesopotamien. De diskuterar hur stort problemet var. Bevattningen gav rika skördar men kunde också skada jorden på lång sikt. En lösning kan alltså skapa ett nytt problem.'),
  T('I Mesopotamien tryckte skrivarna in märken i mjuk lera med en pinne av vass. Märkena såg ut som små kilar. Vad kallas skriften?', 'kilskrift', ['kilskriften','kil-skrift'],
    [['hieroglyfer','De användes i Egypten. Vad heter skriften med märken som ser ut som kilar?'],['hieroglyf','De användes i Egypten. Vad heter skriften med märken som ser ut som kilar?'],['skrift','Ja, men vad för slags skrift? Titta på vad märkena liknar.']],
    ['Vad liknade märkena?','Sätt ihop namnet på formen med ordet för tecken som man läser.'],
    'Den kallas kilskrift. Den användes i ungefär 3 000 år och för flera olika språk. Bränd eller torkad lera håller länge, så många tavlor finns kvar.', 'Ordet är sammansatt av märkenas form och ordet skrift. Vilket blir det?'),
  V('Du vill veta vad vanliga arbetare åt i en stad för 4 000 år sedan. Vilken skriftlig källa hjälper dig mest?', 'En lista över hur mycket bröd och öl arbetarna fick',
    [['En sång som hyllar kungen och hans stora segrar i krig','Vem handlar sången om? Säger den något om arbetarnas mat?'],['En lag om hur man straffar den som stjäl från templet','Vad säger lagen om? Handlar den om vad folk åt?']],
    ['Vilken av källorna handlar om vanlig mat?','Tänk på varför någon skrev ner texten. Vad behövde den personen hålla reda på?'],
    'Listor skrevs för att hålla ordning, inte för att imponera. Därför berättar de ofta mer om vardagen än kungarnas egna texter. Man väljer källa efter vilken fråga man har.')
];
const C3 = [
  V('I Indusdalens städer har arkeologer hittat brunnar, avlopp och raka gator. Men de har inte hittat något säkert palats eller någon kungagrav. Skriften kan ingen läsa. Vad är den bästa slutsatsen om hur städerna styrdes?', 'Vi vet inte säkert, men någon form av planering fanns.',
    [['Vi vet säkert att en kung bestämde, som i Egypten.','Vilket fynd skulle visa det? Har man hittat något sådant?'],['Vi vet säkert att ingen bestämde något alls i städerna.','Vad tyder raka gator och avlopp på?']],
    ['Vad kan fynden visa, och vad kan de inte visa?','Leta efter det svar som varken säger för mycket eller för lite.'],
    'Gator och avlopp kräver att många samarbetar efter en plan. Men vem som ledde arbetet är okänt. Historiker skiljer på det som källorna visar och det som är en gissning.'),
  N('En stad fanns från 2600 f.Kr. till 1900 f.Kr. En annan stad fanns från 300 f.Kr. till 500 e.Kr. (skrivet för övningen). Hur många år längre fanns den andra staden?', 100,
    [[500,'Den andra staden finns på båda sidor om tideräkningens början. Ska talen läggas ihop eller dras ifrån?'],[800,'Så länge fanns den andra staden. Hur länge fanns den första?'],[700,'Så länge fanns den första staden. Hur länge fanns den andra?']],
    ['Vilken av städerna finns både före och efter tideräkningens början?','För den första staden drar du talen ifrån varandra. För den andra lägger du ihop dem.'],
    'Den första staden: 2 600 − 1 900 = 700 år. Den andra: 300 + 500 = 800 år. 800 − 700 = 100 år längre.'),
  V('Egypten och Kina hade ingen direkt kontakt för 4 000 år sedan. Ändå fick båda med tiden skrift, skatter och kungar. Vilken förklaring är rimligast?', 'De löste liknande problem på var sitt håll.',
    [['De lärde av varandra under långa resor med båt.','Vad står det om kontakten mellan dem?'],['De hade haft samma kung från början.','Hur långt är det mellan Egypten och Kina? Finns det något i texten om en gemensam kung?']],
    ['Vad behöver man när tusentals människor ska dela på mat, vatten och arbete?','Om ingen kontakt fanns måste orsaken finnas på varje plats. Vilken kan den vara?'],
    'Båda hade överskott att räkna, vatten att styra och många människor att samordna. Liknande behov kan ge liknande lösningar. Tecknen och samhällena blev ändå olika.'),
  V('Läs kungens text. Vilken fråga är viktigast att ställa om man vill veta hela sanningen om kanalen?', 'Vilka grävde kanalen, och hur hade de det?',
    [['Hur lång var kanalen jämfört med själva floden?','Det går att undersöka. Men vad är det som kungen inte berättar om människorna?'],['Vilken gud stod vid sidan av kungen?','Det säger något om religion. Men vem är det som saknas i berättelsen om arbetet?']],
    ['Vem är huvudperson i texten, och vilka nämns knappt?','Läs meningen ”Jag lät gräva en kanal”. Vem höll i spaden?'],
    'Kungen skriver om sig själv och vill framstå som god. De som grävde kan ha varit bönder som måste arbeta för staten, eller slavar. Deras röster saknas. Kanalen kan ändå ha varit till nytta för många.', KANAL),
  V('Vid Göbekli Tepe i dagens Turkiet reste människor stora stenpelare omkring 9500 f.Kr. De levde mest av jakt och av att samla växter. Vilken äldre tanke fick forskarna då ändra på?', 'Att stora byggen kräver städer och en stat',
    [['Att jägare och samlare åt både kött och växter','Var det något nytt? Vad är det som är ovanligt med platsen?'],['Att stenpelare kan stå kvar i tusentals år','Det visste man redan. Vilka var det som reste dem?']],
    ['Hur levde de som reste pelarna?','Vad trodde man tidigare måste finnas innan människor kunde bygga stort?'],
    'Platsen är flera tusen år äldre än de första städerna. Den visar att människor kunde samarbeta om stora byggen utan stad och stat. Forskare diskuterar fortfarande hur de levde och vad platsen användes till.'),
  O('Ordna händelserna från äldst till yngst. Räkna om så att alla går att jämföra. Vi lever ungefär 2 000 år efter vår tideräknings början.', ['500 e.Kr.','1200 f.Kr.','för 5 500 år sedan','för 4 000 år sedan'], 'CDBA',
    ['Vilket år f.Kr. är ungefär 4 000 år sedan?','Dra bort 2 000 år från ”för … år sedan”. Då får du ungefärligt årtal f.Kr.'],
    '5 500 år sedan är ungefär 3500 f.Kr. (C). 4 000 år sedan är ungefär 2000 f.Kr. (D). Sedan kommer 1200 f.Kr. (B) och sist 500 e.Kr. (A).', 'Räkna om alla till årtal med f.Kr. eller e.Kr. Vilket blir då äldst?'),
  V('Vid en tidig stad är några få gravar fulla av guld. De flesta är nästan tomma. Vad tyder det på?', 'Att en liten grupp hade mycket mer än andra',
    [['Att alla fick det bättre när staten växte fram','Hur såg de flesta gravarna ut?'],['Att gravarna med guld är mycket äldre än de andra','Står det något om ålder? Vad är det som skiljer gravarna åt?']],
    ['Vad är olika mellan gravarna?','Tänk på vem som kan få med sig guld i sin grav.'],
    'Skillnaden mellan gravarna tyder på att en liten grupp hade mycket mer än andra. Samtidigt kunde staten bygga förråd och kanaler som hjälpte många. Staten gav alltså både fördelar och ojämlikhet.'),
  V('På en lertavla står det: ”40 vävare fick korn. 12 av dem är krigsfångar” (skriven för övningen). Krigsfångar gjordes ofta till slavar. Vad kan tavlan inte berätta?', 'Vad fångarna själva tänkte om sitt liv',
    [['Vad vävarna fick för sitt arbete','Läs första meningen igen. Vad fick de?'],['Hur många som vävde på platsen','Läs talen på tavlan. Går det att räkna ut?']],
    ['Vem har skrivit tavlan, och varför?','Pröva varje svar: kan du peka på det ord på tavlan som ger upplysningen?'],
    'Skrivaren räknade arbetare och korn. Fångarnas egna röster finns inte med. Slaveri fanns i många tidiga stater, och det betydde att människor blev ägda av andra. Källorna visar det, men sällan hur det kändes.'),
  V('Omkring 1900 f.Kr. blev Indusdalens stora städer mindre och övergavs. Forskare ser att regnen blev svagare. Samtidigt blev det fler små byar längre österut. Vilken slutsats passar bäst?', 'Många lämnade städerna och fortsatte sitt liv på nya platser.',
    [['Alla människor försvann, för ingen kan leva utan en stor stad.','Vad hände samtidigt längre österut?'],['Städerna fortsatte som förut, men de fick bara färre brunnar.','Läs vad som hände med städerna. Blev de kvar?']],
    ['Vad hände samtidigt på två olika platser?','Lägg ihop två uppgifter: städerna tömdes, och byarna blev fler.'],
    'När städer överges betyder det inte att folket är borta. Mycket av kunskapen levde vidare i byarna. Forskare diskuterar fortfarande hur mycket klimatet betydde jämfört med andra orsaker.')
];

/* ---------- Del 3: Kolonisation och slavhandel. Fakta: Forum för levande historia, SlaveVoyages, Royal Museums Greenwich ---------- */
const SL = 'historia-ak7-kolonisation-slavhandel';
const S1 = [
  V('En handelsman säger år 1750: ”Socker är som guld.” Vad menar handelsmannen?', 'Att socker går att sälja dyrt',
    [['Att socker är gult och glänser i solen','Vad är det handelsmannen bryr sig om: färgen eller priset?'],['Att socker finns i gruvor precis som guld','Växer socker, eller gräver man fram det?']],
    ['Varför vill en handelsman ha guld?','Vad händer med priset på något som många vill ha?'],
    'Många i Europa ville ha socker, och därför var priset högt. Drömmen om vinst drev fram fler och större odlingar.'),
  T('En stor odling i Karibien har bara en enda växt: sockerrör. Vad kallas en sådan stor odling?', 'plantage', ['ett plantage','en plantage','plantagen','plantaget','plantager','sockerplantage'],
    [['trädgård','En trädgård är oftast liten och har många växter. Vad heter den stora odlingen där allt ska säljas?'],['åker','Det är nära. Vad heter en mycket stor odling i ett varmt land, där en enda växt odlas för att säljas?']],
    ['Ordet börjar som ordet planta.','Ordet slutar på -age.'],
    'Det kallas plantage. Sockerrör, kaffe, bomull och tobak odlades på plantager. Arbetet var hårt, och de som arbetade där var oftast förslavade.', 'Ordet har med ordet planta att göra. Vad heter en stor odling av till exempel kaffe eller bomull?'),
  V('Varför säger många historiker ”förslavad” i stället för ”slav”?', 'Ordet visar att någon har gjort det mot personen.',
    [['Ordet är äldre och låter mer som på 1700-talet.','Tänk på början av ordet. Vad betyder det att förslava någon?'],['Ordet används bara om dem som blev fria.','Var personen fri medan den tvingades arbeta?']],
    ['Vem är det som gör något när en människa blir förslavad?','Jämför med orden rånad och lurad.'],
    'Ingen är slav från början. Ordet förslavad påminner om att det var en människa med namn och familj, och att andra tog friheten ifrån den.'),
  V('Läs texten. Varför åt familjen sin gröt utan socker?', 'De ville inte stödja slaveriet.',
    [['De hade inte råd med socker längre.','Säger pappan något om vad sockret kostar?'],['De hade hört att socker är dåligt för tänderna.','Vad säger pappan om vilka som har odlat sockret?']],
    ['Vad säger pappan om sockret?','Vem hade arbetat för att sockret skulle finnas?'],
    'I Storbritannien slutade många köpa socker från Karibien. De ville visa att de var emot slaveriet. Att många låter bli att köpa en vara kallas bojkott.',
    TEXT('Frukost i London 1791 (skriven för övningen)', '– Var är sockret? frågade Mary.', '– Vi köper inte socker mer, sa pappa. Det är odlat av människor som andra tvingar att arbeta. Om många gör som vi kanske det blir en ändring.')),
  O('Ordna händelserna från äldst till yngst.', ['Storbritannien förbjuder slavhandeln.','Columbus kommer till Amerika.','Den siste förslavade på svenska S:t Barthélemy blir fri.','Sverige tar över ön S:t Barthélemy.'], 'BDAC',
    ['Vilken händelse var redan på 1400-talet?','Sverige tog över ön 1784. Storbritannien förbjöd handeln 1807.'],
    'Columbus kom 1492 (B). Sverige tog över ön 1784 (D). Storbritannien förbjöd handeln 1807 (A). På S:t Barthélemy blev den siste fri 1847 (C). Det gick alltså mer än 350 år från den första händelsen till den sista.', 'Vad måste hända innan Sverige kan ha en ö i Karibien? Och vad måste finnas innan det kan förbjudas?'),
  V('På 1650-talet byggde ett svenskt handelskompani ett fort vid Cabo Corso i dagens Ghana. Där köpte och sålde man bland annat guld och människor. Vad visar det?', 'Att Sverige deltog tidigt i handeln',
    [['Att Sverige bara handlade med varor','Vad mer än guld såldes där?'],['Att Sverige hade kolonier i hela Afrika','Hur många platser berättar texten om?']],
    ['Hur långt före S:t Barthélemy är 1650-talet?','Vad såldes vid fortet?'],
    'Sverige var ett litet land i slavhandeln men deltog ändå. Fortet togs snart över av andra länder. I dag är Cape Coast Castle ett museum på samma plats.'),
  N('Storbritannien förbjöd slavhandeln 1807. Först 1838 blev de förslavade i de brittiska kolonierna i Karibien helt fria. Hur många år tog det däremellan?', 31,
    [[41,'Räkna från 1807 till 1837 först. Hur många år är det?'],[30,'Du är nära. Räkna från 1807 till 1837 och sedan ett steg till.'],[3645,'Du har lagt ihop årtalen. Hur räknar man ut tiden mellan två år?']],
    ['Vilket år är det trettio år efter 1807?','Trettio år efter 1807 är 1837. Hur mycket är kvar till 1838?'],
    '1838 − 1807 = 31 år. Först förbjöds handeln över havet. Själva slaveriet fortsatte i flera årtionden till.'),
  V('I Brasilien och på öarna i Karibien finns musik, danser och maträtter med rötter i Västafrika. Vad visar det?', 'Människor höll fast vid sin kultur.',
    [['Köpmännen bjöd in musiker från Afrika.','Hade de som fördes över havet valt att resa?'],['Ägarna lärde ut sina egna sånger.','Var har musiken sina rötter, enligt texten?']],
    ['Vilka förde med sig musiken?','Vad kan man inte ta ifrån en människa, fast man tar friheten?'],
    'Att sjunga, laga mat och berätta som hemma var ett sätt att hålla ihop och göra motstånd. Olika kulturer blandades, och något nytt växte fram.'),
  V('En kapten betalar för en människa vid Afrikas kust och får fyra gånger så mycket i Amerika (exemplet är skrivet för övningen). Vad drev kaptenen?', 'Vinsten',
    [['Nyfikenheten','Vad fick kaptenen mer av i Amerika?'],['Hungern','Berättar texten något om mat? Vad är det som blir fyra gånger större?']],
    ['Vad fick kaptenen mer av efter resan?','Vad är det som blir över när man säljer dyrare än man köper?'],
    'Vinst är det som blir över när kostnaderna är betalda. Människor behandlades som varor för att andra skulle tjäna pengar.')
];
const S2 = [
  V('Tabellen visar protestlistor mot slavhandeln som lämnades till parlamentet i Storbritannien. Vad visar siffrorna?', 'Motståndet blev mycket större på fyra år.',
    [['Slavhandeln tog slut år 1792.','Står det något i tabellen om att handeln tog slut?'],['Alla i landet var emot slavhandeln.','Kan listorna visa vad de tyckte som inte skrev på?']],
    ['Jämför talen. Hur många gånger större är det andra?','Skilj på vad tabellen visar och vad du gissar.'],
    'Antalet listor blev ungefär fem gånger större. Många som skrev på fick inte rösta, så det här var deras sätt att påverka. Handeln förbjöds ändå först 1807.',
    TABELL('Protestlistor mot slavhandeln', ['År','Antal listor'], [['1788','drygt 100'],['1792','519']])),
  O('Så kunde människorov påverka en by i Västafrika. Ordna från orsak till följd.', ['Byn blir svagare och har ännu mindre skydd mot nästa grupp.','En grupp med vapen rövar bort unga människor ur byn.','Det blir för lite mat i byn.','Det saknas folk som kan så och skörda.'], 'BDCA',
    ['Vad hände först, innan något saknades?','Vilka brukade göra det tunga arbetet på åkrarna?'],
    'De unga rövas bort (B). Då saknas folk till åkrarna (D), maten tar slut (C) och byn blir svagare (A). Handeln skadade alltså också dem som blev kvar.', 'Vad är det som sätter i gång allt? Och vad behövs för att det ska finnas mat?'),
  V('S:t Barthélemy är liten och torr, och socker gick inte att odla där. Hur kunde Sverige ändå tjäna pengar på ön?', 'Hamnen hade låga tullar, så handelsmän från många länder kom dit.',
    [['Sverige sålde öns dricksvatten till de andra öarna i närheten.','Vad står det om ön: var den torr eller hade den gott om vatten?'],['Sverige lät bara svenska skepp lägga till i hamnen.','Skulle det ge fler eller färre kunder i hamnen?']],
    ['Vad lockar en handelsman till just en viss hamn?','Vad har en ö som ligger mellan många andra öar?'],
    'Hamnen Gustavia blev en plats där varor och människor såldes vidare. Staten tog betalt i tull. Man kunde alltså tjäna på slaveriet utan att ha några plantager.'),
  T('Under 1800-talet beslutade land efter land att slaveriet inte skulle få finnas längre. Vilket ord passar i meningen? ”Slaveriet ___ på den svenska ön S:t Barthélemy 1847.” Ordet börjar på av-.', 'avskaffades', ['avskaffas','avskaffade','avskaffats','upphörde','förbjöds','avslutades'],
    [['började','Slaveriet fanns före 1847. Vad hände med det det året?'],['ökade','Efter 1847 fanns det inget slaveri på den svenska ön. Vilket ord passar då?']],
    ['Vad gör man när man bestämmer att något ska bort?','Det betyder ungefär samma sak som att ta bort.'],
    'Slaveriet avskaffades. Staten betalade ägarna för att de skulle släppa människorna fria. De som hade varit förslavade fick ingen ersättning.', 'Slaveriet tog slut 1847. Vilket ord som börjar på av- betyder att man tar bort något för alltid?'),
  V('När slaveriet förbjöds i brittiska kolonier fick plantageägarna 20 miljoner pund av staten. De som hade varit förslavade fick inget. Vad visar det?', 'Vilka som hade makt i samhället',
    [['Vilka som hade arbetat hårdast på plantagerna','Vilka hade gjort arbetet, och vad fick de?'],['Vilka som hade kämpat för att slaveriet skulle förbjudas','Var det plantageägarna som ville förbjuda det?']],
    ['Vilka beslutade om pengarna? Vilka fick inte vara med?','Vems förlust räknades, och vems räknades inte?'],
    'Ägarna hade vänner i parlamentet, och staten räknade bara vad ägarna förlorade. De som hade blivit av med sin frihet fick börja om utan pengar. Det påverkade deras barn och barnbarn.'),
  N('Upproret på Saint-Domingue började 1791. År 1804 blev ön det fria landet Haiti. Hur många år tog kampen?', 13,
    [[14,'Räkna från 1791 till 1801 först. Gick du ett steg för långt?'],[23,'Hur långt är det från 1791 till 1801? Hur mycket är sedan kvar?'],[3595,'Du har lagt ihop årtalen. Hur räknar man ut tiden mellan två år?']],
    ['Hur långt är det från 1791 till 1801?','Tio år efter 1791 är 1801. Hur mycket är kvar till 1804?'],
    '1804 − 1791 = 13 år. Människor som hade varit förslavade kämpade sig fria och bildade ett eget land.'),
  V('En lag på S:t Barthélemy från 1787 delade in människor i vita, fria svarta och förslavade. Grupperna hade olika rättigheter. Vad ledde lagen till?', 'Hudfärgen avgjorde vad man fick göra.',
    [['Alla på ön fick samma rättigheter som i Sverige.','Vad står det om gruppernas rättigheter?'],['De som arbetade mest fick bestämma mest.','Vilka gjorde det hårdaste arbetet, och vilken grupp hörde de till?']],
    ['Vad delade man in människorna efter?','Hade grupperna samma rättigheter?'],
    'Lagen gjorde rasismen till en regel. Det är ett exempel på att lagar kan vara orättvisa. Lagen gällde på en svensk ö, men i Sverige var det inte tillåtet att äga en annan människa.'),
  V('Läs texten. Vad behövde Clarissa för att få behålla sin frihet?', 'Vittnen som domstolen trodde på',
    [['Pengar till en ny resa över havet','Berättar texten att någon tog betalt?'],['En svensk släkting på ön','Vad var det som gjorde att domstolen trodde på det Clarissa sa?']],
    ['Vad hade Clarissa som många andra saknade?','Vad gör en domstol när två personer säger olika saker?'],
    'Clarissa var fri men måste ändå bevisa det. Många andra kunde inte det och sattes i fängelse. En vit person på ön behövde aldrig bevisa sin frihet.',
    TEXT('Clarissa, S:t Barthélemy 1836', 'Clarissa var fri men arbetade i många år hos en familj på ön, nästan som en förslavad. Sedan ville släktingar till familjen sälja henne, fast hon var fri. Då gick hon till domstolen. En fri man hjälpte henne att skriva ner allt.', 'Flera personer berättade att det var sant. Clarissa fick rätt.', 'Fakta: Forum för levande historia')),
  V('På en plantage gick verktygen ofta sönder. Arbetet gick långsamt, och många sa att de var sjuka. Ägaren kallade dem lata. Vad är en troligare förklaring?', 'De gjorde motstånd i det tysta.',
    [['Verktygen var gjorda av för mjukt trä.','Varför skulle då så många också arbeta långsamt?'],['Det fanns för lite att göra på plantagen.','Brukade ägarna låta människor vila? Vad ville de som arbetade kanske uppnå?']],
    ['Vad hände med den som sa nej öppet?','Vem förlorar pengar när arbetet går långsamt?'],
    'Att vägra öppet gav hårda straff. Därför gjorde många motstånd i smyg. Ägarens ord är också en källa, men den säger mest om vad ägaren tyckte.')
];
const S3 = [
  V('Två källor berättar om samma plantage (skrivna för övningen). Vad är det viktigaste som skiljer dem åt?', 'Vad de som skrev hade att vinna eller förlora',
    [['Vilket år de skrevs och vilket papper som användes','Vilket år står det vid källorna? Skiljer det sig åt?'],['Hur många plantager var och en av dem hade besökt','Berättar källorna något om fler plantager?']],
    ['Vem är det som skriver i varje källa?','Vad händer med ägarens vinst om läsaren tror på besökaren?'],
    'Ägaren ville att allt skulle fortsätta. Besökaren ville få slut på slaveriet. Båda hade ett syfte. Därför behöver man jämföra med fler källor, till exempel listor över hur många som dog.',
    TEXT('Två röster från 1790', 'Plantageägaren: ”Mina arbetare har det bra. De får mat och tak över huvudet.”', 'En besökare som vill förbjuda slaveriet: ”De arbetade från gryning till mörker. Jag såg ärr på deras ryggar.”')),
  V('Slavhandeln förbjöds i Storbritannien 1807. Ändå fördes omkring en fjärdedel av alla förslavade över Atlanten efter det året. Hur är det möjligt?', 'Andra länder fortsatte, och många skepp smugglade.',
    [['Lagen började inte gälla förrän hundra år senare.','Står det något om att lagen väntade? Vilka andra kunde fortsätta?'],['Lagen gällde bara skepp som seglade under vintern.','Står det något om årstider? Vilka länder gällde lagen inte för?']],
    ['Vilka gällde den brittiska lagen för?','Vad kan hända när något är förbjudet men ger stor vinst?'],
    'En lag i ett land gäller inte i andra länder. Brasilien och Kuba fortsatte att köpa människor länge. Det visar att förbud behöver kontrolleras och att flera länder måste vara med.'),
  V('Omkring 80 procent av dem som kom fram fördes till områden där man odlade socker. Mindre än 4 procent kom till Nordamerika. Vilken slutsats är bäst?', 'Efterfrågan på socker styrde mycket av handeln.',
    [['Det fanns ingen slavhandel till Nordamerika.','Är 4 procent samma sak som ingen?'],['Allt socker som såldes i världen odlades i Nordamerika.','Vart fördes de flesta: dit där sockret odlades eller till Nordamerika?']],
    ['Vad fanns på de platser dit de flesta fördes?','Vad ville köparna i Europa ha?'],
    'Filmer handlar ofta om USA, men de flesta fördes till Brasilien och Karibien. Där var sockret viktigast och arbetet så hårt att många dog.'),
  N('Omkring år 1810 bodde ungefär 5 000 människor på svenska S:t Barthélemy. Omkring 70 procent av dem var svarta, och de flesta av dem var förslavade. Hur många av invånarna var svarta?', 3500,
    [[1500,'Så många var de andra. Hur mycket är 70 procent?'],[70,'Det är procenten. Hur många människor är 70 procent av 5 000?'],[350,'Kontrollera nollorna. Hur mycket är 10 procent av 5 000?']],
    ['Hur mycket är 10 procent av 5 000?','10 procent är 500. Hur mycket är sju gånger så mycket?'],
    '10 procent av 5 000 är 500, och 7 · 500 = 3 500. De flesta på ön hade alltså minst att säga till om. Lagen gav makten till de vita, som var färre.'),
  T('Många kunder slutar köpa kläder från ett företag, för de som syr kläderna har det dåligt. Samma metod användes mot socker på 1790-talet. Vad kallas den?', 'bojkott', ['bojkotta','en bojkott','bojkotten','boykott','bojkot','köpstopp'],
    [['strejk','Vid en strejk slutar man arbeta. Vad heter det när man slutar köpa?'],['demonstration','Då går man ut och visar vad man tycker. Vad heter det när man låter bli att köpa?']],
    ['Man använder sin makt som kund.','Ordet börjar på boj-.'],
    'Det kallas bojkott. När många slutar köpa förlorar säljaren pengar. Den som inte fick rösta på 1790-talet kunde ändå påverka på det här sättet.', 'Vad heter det när många låter bli att köpa en vara för att protestera? Det börjar på boj-.'),
  V('En stad har en staty av en köpman som gav pengar till sjukhus och skolor. En del av pengarna kom från slavhandeln (exemplet är skrivet för övningen). Vilket förslag ger flest människor en hel bild?', 'En skylt som berättar om båda sakerna',
    [['En skylt som berättar om alla sjukhus och skolor','Vad får den som läser skylten inte veta?'],['Ingen skylt, så att alla får gissa själva','Hur ska den som går förbi få veta var pengarna kom ifrån?']],
    ['Vilka två saker behöver man känna till om köpmannen?','Vilket förslag döljer ingenting?'],
    'I flera länder diskuterar man sådana statyer. En del vill ta bort dem, andra vill ha kvar dem med en förklaring. Hur man än gör behöver man berätta allt för att andra ska kunna tänka själva.'),
  O('Ordna så att varje steg förklarar nästa. Det handlar om hur rasistiska idéer växte.', ['Idéerna lever kvar långt efter att slaveriet är förbjudet.','Köpmän tjänar mycket på att äga och sälja människor.','Lagar och böcker sprider påståendet till hela samhället.','De påstår att vissa människor är mindre värda, för att försvara det de gör.'], 'BDCA',
    ['Varför skulle någon behöva försvara det den gör?','Vad måste finnas först: vinsten eller ursäkten?'],
    'Fördomar fanns redan tidigare, men vinsten (B) gjorde att många behövde en ursäkt (D). Den spreds i lagar och böcker (C). Därför finns idéerna kvar i dag (A). De var fel då och är fel nu.', 'Vad är det som ska försvaras? Och hur sprids en idé till många?'),
  V('Vad vet vi minst om när vi bara har skeppens och ägarnas papper?', 'Vad de förslavade tänkte, hoppades på och kallade sig själva',
    [['Hur många personer som togs ombord i olika hamnar','Vad brukade en kapten räkna och skriva upp?'],['Hur mycket pengar som en resa kunde ge','Vad var viktigast för ägaren att veta?']],
    ['Vad behövde en ägare skriva upp, och vad brydde ägaren sig inte om?','Vems röst saknas?'],
    'Papperen är fulla av tal, för de skrevs av dem som tjänade pengar. De räknar inte ens dem som dog i Afrika före resan. Därför letar forskare också i sånger, domstolspapper och böcker som skrevs av människor som hade varit förslavade.'),
  V('Sigge säger: ”Slavhandeln tog slut för att politiker i Storbritannien blev snälla.” Vilket faktum visar bäst att det finns fler orsaker?', 'De förslavade gjorde många uppror, till exempel på Saint-Domingue.',
    [['Parlamentet i London röstade om lagen år 1807.','Talar det emot Sigge, eller handlar det också om politiker?'],['Storbritannien hade många skepp och stora hamnar.','Förklarar det varför handeln tog slut?']],
    ['Vilka mer än politiker kämpade mot slaveriet?','Leta efter ett svar som handlar om några andra än dem i parlamentet.'],
    'Uppror gjorde slaveriet farligt och dyrt. Böcker, protestlistor och kunder som vägrade köpa socker påverkade också. Stora förändringar har nästan alltid flera orsaker.')
];

/* ---------- Del 4: Revolutioner och nya idéer. Fakta: Château de Versailles, Conseil constitutionnel, Office of the Historian (USA) ---------- */
const RL = 'historia-ak7-revolutioner';
const R1 = [
  V('År 1765 bestämde Storbritannien att papper i kolonierna i Amerika måste ha ett stämpelmärke som kostade pengar. Det gällde till exempel avtal och tidningar. Vad var stämpeln egentligen?', 'En skatt',
    [['Ett frimärke','Skulle man skicka papperen med posten? Vart gick pengarna?'],['En belöning','Fick man något för pengarna, eller måste man betala?']],
    ['Vart gick pengarna?','Fick man välja om man ville betala?'],
    'Stämpeln var ett sätt för staten att få in pengar. Protesterna blev så stora att lagen togs bort året efter. Men ilskan fanns kvar.'),
  T('En stor grupp tar makten från dem som har styrt landet, och på kort tid ändras nästan allt. Vad kallas en sådan förändring?', 'revolution', ['en revolution','revolutionen','revulution','revolition','revolutioner','statskupp'],
    [['krig','Ett krig är en strid mellan grupper eller länder. Vad heter en snabb och stor förändring av makten?'],['val','I ett val byter man ledare enligt regler. Vad heter det när allt ändras snabbt på ett annat sätt?']],
    ['Ordet används också om fabriker och maskiner på 1800-talet: den industriella …','Ordet börjar på rev-.'],
    'Det kallas revolution. Ordet kan också användas om andra stora förändringar, till exempel den industriella revolutionen.', 'Vad heter en snabb och stor förändring av vem som har makten? Ordet börjar på rev-.'),
  V('Läs artikeln. Vad får man göra enligt den?', 'Skriva och säga vad man tycker',
    [['Slippa betala skatt till staten','Står det något om pengar i artikeln?'],['Ta det man behöver från andra','Handlar artikeln om saker eller om tankar?']],
    ['Vilka tre saker får man göra fritt?','Vad har man nytta av den rätten till?'],
    'Artikeln handlar om yttrandefrihet och tryckfrihet. Före 1789 kunde staten stoppa böcker som den inte gillade. I dag finns liknande regler i Sveriges grundlagar.',
    TEXT('Ur artikel 11 i den franska rättighetsförklaringen 1789', '”Varje medborgare får därför tala, skriva och trycka fritt.”', 'Förkortad och översatt för övningen. Man kan bli straffad om man använder friheten till något som lagen förbjuder.')),
  O('Ordna händelserna från äldst till yngst.', ['Folket stormar fängelset Bastiljen i Paris.','Kolonierna i Amerika förklarar sig självständiga.','Napoleon tar makten i Frankrike.','Te kastas i havet i Bostons hamn.'], 'DBAC',
    ['Vilka två hände i Amerika? De kom först.','Man protesterade innan man förklarade sig fri. Bastiljen stormades 1789.'],
    'Teet kastades 1773 (D). Självständigheten kom 1776 (B). Bastiljen stormades 1789 (A), och Napoleon tog makten 1799 (C). Det som hände i Amerika inspirerade många i Frankrike.', 'Vilket kommer först: protesten i Boston eller självständigheten? Och i vilket land började det?'),
  V('I oktober 1789 gick tusentals kvinnor från Paris till kungens slott i Versailles. De var arga och hungriga. Vad krävde de först av allt?', 'Bröd',
    [['Smycken','Vad behöver en hungrig familj mest?'],['Vapen','Vad står det om hur kvinnorna mådde?']],
    ['Vad står det om hur kvinnorna mådde?','Vad hade blivit mycket dyrare efter de dåliga skördarna?'],
    'Kungen lovade bröd och följde med till Paris. Folket ropade att de hade hämtat bagaren, alltså kungen. Vanliga människor kunde tvinga en kung att ändra sig.'),
  V('Den 20 juni 1789 var dörren till möteslokalen låst. Det tredje ståndets ombud gick då till en hall för bollspel. Där lovade de att inte skiljas åt förrän Frankrike hade en grundlag. Vad visar det?', 'Att de tänkte fortsätta fast kungen var emot det',
    [['Att de hellre spelade boll än arbetade','Vad lovade de varandra i hallen?'],['Att de gav upp och ville åka hem till sina familjer','Skulle de skiljas åt eller hålla ihop?']],
    ['Vad lovade de varandra?','Vem hade låst dörren, tror du?'],
    'Löftet kallas eden i bollhuset. Ombuden sa att de talade för folket, och att kungen inte ensam fick bestämma.'),
  N('Förklaringen om människans rättigheter antogs 1789. Hur många år var det till 1948, då FN antog sin förklaring om mänskliga rättigheter?', 159,
    [[169,'Räkna från 1789 till 1939 först. Det är 150 år. Hur mycket är kvar?'],[3737,'Du har lagt ihop årtalen. Hur räknar man ut tiden mellan två år?'],[59,'Du har glömt hundra år. Hur långt är det från 1789 till 1889?']],
    ['Hur långt är det från 1789 till 1889?','Hundra år efter 1789 är 1889. Hur långt är det från 1889 till 1948?'],
    '1948 − 1789 = 159 år. Idéerna från 1700-talet kom tillbaka i FN:s förklaring. Då gällde de alla människor, också kvinnor och människor i kolonier.'),
  V('Filosofen Voltaire och andra under upplysningen ville att människor skulle tänka själva. Vad passar bäst med den idén?', 'Ställ frågor, också till dem som har makt.',
    [['Lyd kungen, för han vet alltid bäst.','Tänker man själv om man alltid lyder?'],['Lita på det som alla andra säger.','Hur kan man ta reda på om det stämmer?']],
    ['Vad gör en person som tänker själv?','Vilket svar handlar om att undersöka och inte bara lyda?'],
    'Upplysningens tänkare ville att kunskap och förnuft skulle styra. Det var farligt för kungar som sa att de hade fått makten av Gud.'),
  V('Vad menas med att makten delas i ett land?', 'Olika grupper bestämmer över olika saker.',
    [['Alla i landet får lika mycket pengar.','Handlar det om pengar eller om att bestämma?'],['Kungen byts ut mot en ny kung varje år.','Har den nya kungen då mindre makt?']],
    ['Vem gör lagar? Vem dömer den som bryter mot dem?','Varför är det farligt om samma person gör allt?'],
    'Om en grupp gör lagarna och en annan dömer kan ingen bestämma allt. Idén kom från upplysningen och används i många länder i dag.')
];
const R2 = [
  V('Vid mötet i maj 1789 hade varje stånd en röst. Vad blev problemet för det tredje ståndet?', 'De två andra kunde alltid vinna med två röster mot en.',
    [['De hade inga ombud på plats och kunde därför inte rösta.','Vilket stånd hade flest ombud vid mötet?'],['De fick fler röster än de andra och ville inte dela med sig.','Hur många röster hade varje stånd?']],
    ['Hur många röster finns det sammanlagt?','Vad händer om präster och adel tycker lika?'],
    'Det tredje ståndet var omkring 98 procent av folket men hade en röst av tre. Därför krävde ombuden att varje person skulle ha en röst. När de fick nej bildade de en egen församling.'),
  V('Läs texten. Vilken orsak till revolutionen är Baptiste ett exempel på?', 'Orättvisa skatter',
    [['Nya idéer från böcker','Berättar Baptiste att någon har läst något?'],['Krig mot andra länder','Vilka är det som tar kornet?']],
    ['Vilka får en del av kornet?','Jämför det bonden betalar med det herren på slottet betalar.'],
    'Bönder betalade till staten, kyrkan och den som ägde jorden. När skörden var dålig blev det nästan inget kvar. Före mötet 1789 skrev folk ner sina klagomål, och skatterna stod ofta överst.',
    TEXT('Bonden Baptiste, Frankrike 1788 (skriven för övningen)', '”Av tio säckar korn tar kyrkan en, kungen två och herren på slottet en. Hagelstormen tog två. Herren på slottet betalar nästan ingen skatt alls, fast slottet har femtio rum.”')),
  N('Läs om Baptiste. Hur många av de tio säckarna finns kvar till familjen?', 4,
    [[6,'Så många är borta. Hur många finns kvar?'],[5,'Räkna hagelstormen också. Hur många säckar tog den?'],[7,'Du har kanske glömt någon som tar korn. Vilka är de?']],
    ['Skriv upp alla som tar korn, och glöm inte vädret.','1 + 2 + 1 + 2 säckar är borta. Hur många är kvar av 10?'],
    '10 − 1 − 2 − 1 − 2 = 4 säckar. En dålig skörd räckte för att en familj skulle bli hungrig.',
    TEXT('Bonden Baptiste, Frankrike 1788 (skriven för övningen)', '”Av tio säckar korn tar kyrkan en, kungen två och herren på slottet en. Hagelstormen tog två.”')),
  T('På 1700-talet började allt fler tänka att staten får sin makt av folket och inte av Gud. I dag väljer folket vilka som ska styra. Vad kallas det sättet att styra?', 'demokrati', ['en demokrati','demokratin','demokratiskt','demokrat','folkstyre'],
    [['diktatur','I en diktatur bestämmer en person eller en liten grupp. Vad heter det när folket bestämmer?'],['monarki','Monarki betyder att landet har en kung eller drottning. Vad heter det när folket väljer vilka som styr?']],
    ['Ordet kommer från grekiska och betyder folkstyre.','Ordet börjar på demo-.'],
    'Det kallas demokrati. Varken USA eller Frankrike var en demokrati som i dag, för många fick inte rösta. Men idén om folkets makt spreds.', 'Vilket ord som börjar på demo- betyder att folket styr?'),
  V('Frankrike hjälpte kolonierna i Amerika med soldater, skepp och pengar. Vilken följd fick det i Frankrike?', 'Statens skulder växte, och nya idéer kom hem med soldaterna.',
    [['Kungen blev omtyckt av alla, eftersom han stödde frihet.','Vad hände med kungen några år senare?'],['Det tredje ståndet slapp betala skatt i tio år.','Vad behöver en stat med stora skulder: mer eller mindre skatt?']],
    ['Vad kostar ett krig?','Vad fick soldaterna se och höra i Amerika?'],
    'En kung hjälpte alltså till med en revolution mot en annan kung. Det visar att en handling kan få följder som ingen räknade med.'),
  O('Ordna från orsak till följd.', ['Kungen kallar de tre stånden till möte.','Det tredje ståndets ombud bildar en nationalförsamling.','Staten har lånat så mycket att pengarna tar slut.','Ombuden blir oense om hur man ska rösta.'], 'CADB',
    ['Varför behövde kungen kalla till ett möte?','Vad gjorde att det tredje ståndet gick sin egen väg?'],
    'Pengarna är slut (C), kungen kallar till möte (A), ombuden blir oense (D) och det tredje ståndet bildar en egen församling (B). Kungen ville bara lösa pengaproblemet men satte i gång något mycket större.', 'Vad var kungens problem från början? Och vad bråkade ombuden om innan de bildade något eget?'),
  V('Den amerikanska förklaringen från 1776 säger att alla är skapade lika. Thomas Jefferson skrev den. Han ägde själv förslavade människor. Vad visar det?', 'Att man kan skriva fina ord utan att följa dem',
    [['Att ordet alla betydde precis samma sak som i dag','Räknade Jefferson med dem som han ägde?'],['Att slaveriet tog slut samma år som förklaringen skrevs','Ägde Jefferson människor när texten skrevs?']],
    ['Vad skrev Jefferson, och vad gjorde Jefferson?','Vilka räknades inte med i ordet alla?'],
    'Slaveriet i USA fanns kvar till 1865. Men orden blev viktiga ändå. De som kämpade mot slaveriet kunde säga: det här har ni själva skrivit.'),
  V('I nationalförsamlingen i Paris satt de som ville ändra mycket till vänster. De som ville bevara mer satt till höger. Var märks det i dag?', 'I orden höger och vänster i politiken',
    [['I hur bilar kör på vägen i Frankrike','Handlar det om trafik eller om åsikter?'],['I att vänsterhänta får rösta först','Vad var det som skilde dem åt som satt till höger och vänster?']],
    ['När hör du orden höger och vänster om människor och inte om riktningar?','Tänk på hur man pratar om partier.'],
    'Så började man tala om höger och vänster. I dag är partiernas åsikter mer blandade, men orden finns kvar.'),
  V('Under 1793 och 1794 dömdes tusentals människor till döden i Frankrike, ofta utan rättvis rättegång. Ledarna sa att revolutionen måste skyddas. Vad är problemet med det?', 'De tog bort de rättigheter som de sa att de kämpade för.',
    [['De skrev för få lagar om hur man bygger fängelser.','Är det byggnaderna som är problemet, eller hur människor behandlas?'],['De lyssnade för mycket på vad deras motståndare tyckte.','Vad hände med motståndarna?']],
    ['Vad stod det i rättighetsförklaringen från 1789?','Kan man skydda friheten genom att ta ifrån människor rätten till en rättvis rättegång?'],
    'Förklaringen sa att ingen får straffas utan lag och att man är oskyldig tills man har dömts. Under skräckväldet gällde det inte längre. Därför behöver rättigheter gälla också när ledare är rädda.')
];
const R3 = [
  V('Två historiker förklarar revolutionen i Frankrike (skrivet för övningen). Vad är de oense om?', 'Vilken orsak som var viktigast',
    [['Om det blev en revolution 1789','Säger någon av dem att det inte blev revolution?'],['Om brödet var dyrt eller billigt','Säger någon att brödet var billigt?']],
    ['Vad skriver båda är sant?','Titta på orden ”främst” och ”utan”. Vad handlar de om?'],
    'Båda vet att brödet var dyrt och att idéerna fanns. De väger orsakerna olika. Så arbetar historiker: de är ofta överens om fakta men inte om vad som betydde mest.',
    TEXT('Två historiker', 'A: ”Det var främst hungern. Brödpriset var högt, och folk gick ut på gatorna.”', 'B: ”Folk hade varit hungriga förr. Utan idéerna om rättigheter hade det bara blivit ett upplopp till.”')),
  V('Vilken källa hjälper dig mest om du vill veta vad bönder i Frankrike klagade på 1789?', 'Listor med klagomål som byarna skrev till kungens möte',
    [['Ett porträtt av kungen som hängde i slottet i Versailles','Vad kan ett porträtt av kungen berätta om bönderna?'],['En roman om revolutionen som skrevs hundra år senare','Var författaren med 1789?']],
    ['Vilken källa kommer från bönderna själva?','Vilken källa är från rätt tid och handlar om rätt sak?'],
    'Listorna skrevs av dem som levde då. Men också de har brister. Ofta var det en präst eller en skrivare som höll i pennan, och de fattigaste var kanske inte med.'),
  O('Så kan orden om rättigheter ha använts på Saint-Domingue, en fransk ö där de flesta var förslavade. Ordna från orsak till följd.', ['Förslavade säger att orden också måste gälla dem.','Skepp för med sig nyheter om förklaringen från 1789.','Efter många års strid blir ön ett eget land.','Plantageägarna vägrar, och ett uppror börjar 1791.'], 'BADC',
    ['Hur fick folk på ön veta vad som hade hänt i Paris?','Vad händer när någon kräver sin rätt och får nej?'],
    'Nyheterna kommer med skepp (B). Förslavade kräver samma rättigheter (A), ägarna vägrar och upproret börjar (D). År 1804 blir ön landet Haiti (C). Upproret hade fler orsaker, framför allt att livet på plantagerna var så hårt.', 'Vad måste man få veta innan man kan kräva det? Och vad kom före friheten?'),
  V('Två artiklar i den franska förklaringen från 1789 kan krocka med varandra. Hur användes de av plantageägare i kolonierna?', 'De sa att rätten till egendom gällde också människor de ägde.',
    [['De sa att friheten gällde alla och släppte sina arbetare.','Vad tjänade ägarna på: slaveri eller frihet?'],['De sa att ingen av artiklarna gällde i Frankrike.','Var antogs förklaringen?']],
    ['Vad kallade ägarna de människor som de hade köpt?','Vilken av artiklarna passade ägarna?'],
    'Ägarna använde artikel 17 för att försvara slaveriet. Men en människa kan aldrig vara någons egendom. De förslavade kunde i stället peka på artikel 1. I dag är det förbjudet att äga människor.',
    TEXT('Ur förklaringen 1789 (förkortad och översatt för övningen)', 'Artikel 1: ”Människorna föds och förblir fria och lika i rättigheter.”', 'Artikel 17: ”Rätten till egendom är helig. Ingen får bli av med den, om det inte är nödvändigt för alla och ägaren får ersättning.”')),
  N('Till mötet 1789 kom omkring 1 200 ombud. Säg att det tredje ståndet hade 600 av dem, prästerna 300 och adeln 300 (runda tal för övningen). Hur många procent av rösterna hade det tredje ståndet haft om varje person hade fått rösta?', 50,
    [[33,'Så blev det när varje stånd hade en röst. Vad blir det om varje person har en?'],[98,'Så stor del av folket var det tredje ståndet. Hur stor del av ombuden var det?'],[60,'Jämför 600 med hela antalet. Hur stor del är det?']],
    ['Hur många ombud fanns det sammanlagt?','Vilken del är 600 av 1 200?'],
    '600 av 1 200 är hälften, alltså 50 procent. Några präster och adelsmän höll med det tredje ståndet. Därför spelade sättet att rösta så stor roll.'),
  T('En person på 1800-talet tycker så här: ”Staten ska inte styra så mycket. Varje människa ska vara fri att tycka, handla och tro.” Vad kallas den ideologin? Ordet kommer från det latinska ordet för fri, liber.', 'liberalism', ['liberalismen','liberal','liberalisme','liberalist','liberala','librealism'],
    [['konservatism','En konservativ vill bevara det gamla och ändra försiktigt. Vilken ideologi sätter friheten först?'],['socialism','En socialist vill minska skillnaderna mellan klasserna. Vilken ideologi sätter friheten först?']],
    ['Början av ordet är det latinska ordet i frågan.','Ordet slutar på -ism.'],
    'Den kallas liberalism. Den som ville bevara kungens och kyrkans makt kallades konservativ. Senare växte socialismen fram bland arbetarna. Ideologierna var olika svar på revolutionernas frågor.', 'Börja med liber, som betyder fri. Vilken ideologi heter nästan så och slutar på -ism?'),
  V('År 1804 blev Haiti självständigt efter ett uppror bland förslavade. USA godkände inte landet förrän 1862. Vad är den troligaste orsaken?', 'Slaveägare i USA var rädda att upproret skulle spridas.',
    [['Ingen i USA hade hört talas om Haiti på nästan sextio år.','USA handlade med ön redan före 1804. Kunde de då inte känna till den?'],['Haiti låg så långt bort att det inte gick att segla dit.','Var ligger Haiti på kartan jämfört med USA?']],
    ['Vad fanns kvar i USA ända till 1865?','Vad kunde förslavade i USA tänka när de hörde om Haiti?'],
    'USA hade själv blivit fritt genom en revolution men ville inte erkänna den här. Det visar att många tyckte att frihet bara var till för vissa.'),
  V('Hur kan man bäst beskriva resultatet av revolutionen i Frankrike omkring år 1800?', 'Mycket hade ändrats, men folket styrde inte.',
    [['Allt hade blivit precis som före 1789.','Fanns ståndens gamla förmåner kvar?'],['Alla vuxna hade fått rösträtt och bestämde.','Vem tog makten 1799? Fick kvinnor rösta?']],
    ['Vem hade makten år 1800?','Tänk på både det som försvann och det som inte blev av.'],
    'Adelns gamla förmåner var borta, och lagarna gjordes mer lika. Men Napoleon styrde nästan ensam. En förändring kan gå framåt i en sak och bakåt i en annan.'),
  V('Den 14 juli är Frankrikes nationaldag. Då firar man med parader och fyrverkerier. Dagen påminner om stormningen av Bastiljen, inte om skräckväldet. Vad är detta ett exempel på?', 'Att man väljer vad man vill minnas ur historien',
    [['Att historiker inte vet vad som hände efter 1789','Saknas det kunskap, eller är det något man inte tar upp?'],['Att dagen bara är till för dem som levde då','Vilka är det som firar i dag?']],
    ['Vad lyfter man fram, och vad hoppar man över?','Varför vill ett land ha en dag som alla kan samlas kring?'],
    'Ett land använder historien för att skapa en känsla av att höra ihop. Då väljer man ofta det man är stolt över. Det är inte fel att fira, men man bör känna till hela historien.')
];

omrade({ arskurs:'7', amne:'historia', omrade:'samhallsomvandlingar-framvaxten-av-civilisationer-och-industrisamhallen', namn:'Samhällsomvandlingar: framväxten av civilisationer och industrisamhällen',
  vadKanDu:[
    { del:'historia-ak7-de-forsta-civilisationerna', spar:1, uppgift:C1[2] }, { del:SL, spar:1, uppgift:S1[2] },
    { del:RL, spar:1, uppgift:R1[4] }, { del:'historia-ak7-industriella-revolutionen', spar:1, uppgift:I1[0] },
    { del:'historia-ak7-de-forsta-civilisationerna', spar:2, uppgift:C2[0] }, { del:SL, spar:2, uppgift:S2[2] },
    { del:RL, spar:2, uppgift:R2[0] }, { del:'historia-ak7-industriella-revolutionen', spar:3, uppgift:I3[8] }
  ],
  delar:{
    'historia-ak7-industriella-revolutionen':{
      titel:'Den industriella revolutionen',
      forklaring:[
        '[[Industrialiseringen|industrialisering]] började i Storbritannien i slutet av 1700-talet. Maskiner började göra det som människor hade gjort för hand. [[Ångmaskinen|ångmaskin]] eldades med kol och drev [[fabriker|fabrik]], pumpar och tåg. I Sverige kom förändringen igång på allvar omkring 1870.',
        'Varor blev billigare, och resor gick fortare. Det fanns nya jobb, och städerna växte. Men arbetsdagarna var långa, bostäderna trånga och luften full av rök. Många barn arbetade.',
        'Arbetare gick ihop i [[fackföreningar|fackförening]] för att [[förhandla]] om lön och arbetstid. Ägarna hade också kostnader och risker. Staten började så småningom stifta lagar om arbete.',
        'Varför flyttade så många till städerna? På landet blev människorna fler, och alla kunde inte få egen jord eller arbete. I städerna fanns fabriker som behövde arbetare och betalade lön. När en allt större del av befolkningen bor i städer kallas det [[urbanisering]].',
        'När du läser om den här tiden kan du alltid fråga: Blev det bättre eller sämre, och för vem?'
      ],
      exempel:{ titel:'Exempel: vad ändrade telegrafen?', steg:[
        'Telegrafen skickade meddelanden med elektriska signaler genom en ledning.',
        'Före: ett brev mellan två städer kunde ta flera dagar.',
        'Efter: ett kort meddelande kom fram på några minuter.',
        'Följd: Köpmän fick snabbt veta priser i andra städer. De som bar brev på hästryggen fick mindre att göra.',
        'Slutsats: Samma uppfinning gav fördelar för några och nackdelar för andra.'
      ] },
      ord:{
        'industrialisering':'När maskiner och fabriker tar över arbete som förut gjordes för hand.',
        'ångmaskin':'En maskin som drivs av ånga från kokande vatten.',
        'fabrik':'En byggnad där man tillverkar varor med maskiner.',
        'urbanisering':'Att en allt större del av befolkningen bor i städer.',
        'dräng':'En man som var anställd för att arbeta på en gård.',
        'fackförening':'En förening för arbetare som vill förhandla om lön och villkor.',
        'förhandla':'Att diskutera för att komma överens.',
        'barnarbete':'När barn arbetar i stället för att gå i skolan.',
        'strejk':'När arbetare slutar arbeta för en tid för att få igenom krav.',
        'inspektör':'En person som kontrollerar att regler följs.',
        'vävstol':'Ett redskap som man väver tyg i för hand.',
        'råvara':'Något från naturen som man tillverkar varor av, till exempel bomull.'
      },
      antal:8,
      spar:{ 1:I1, 2:I2, 3:I3 },
      skriv:{
        uppgift:'En järnväg byggs genom en by på 1860-talet (skrivet för övningen). Bonden Kerstin säljer mjölk och smör. Kusken Matti kör resande med häst och vagn. Förklara hur järnvägen kan förändra livet för dem. Ta med minst en fördel och minst en nackdel. Skriv också varför följderna blir olika. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad som händer för både Kerstin och Matti.','Jag har med minst en fördel och minst en nackdel.','Jag förklarar varför följderna blir olika.','Jag har skrivit 6–8 meningar.'],
        exempel:'När järnvägen är klar kan Kerstin … Men för Matti …',
        modell:{
          1:'Järnvägen ger Kerstin en fördel. Tåget går fort, så mjölken hinner fram till staden innan den blir sur. Då kan Kerstin sälja mer. För Matti är järnvägen en nackdel. De som reser väljer tåget, och Matti får färre kunder. Följderna blir olika för att de har olika arbete.',
          2:'När järnvägen är klar går det fort att resa och att skicka varor. För Kerstin är det en fördel. Mjölk och smör kan säljas i staden medan de är färska. För Matti är det en nackdel. Förut betalade resande för att åka med häst och vagn, men nu tar de tåget. Följderna blir olika, eftersom tåget hjälper Kerstins arbete men tar över Mattis. Matti kan få nya kunder om vagnen kör folk till stationen.',
          3:'Järnvägen förändrar hela byn, men inte på samma sätt för alla. Kerstin har något att sälja som blir dåligt om resan tar lång tid. När tåget kommer kan smöret och mjölken nå en stor stad samma dag. Det är en tydlig fördel. Matti säljer själva resan, och där är tåget en konkurrent som är snabbare. På kort sikt förlorar Matti därför pengar. På längre sikt kan det ändra sig, för någon måste köra varor och resande till stationen. Om järnvägen är bra beror alltså på vad man arbetar med och på tiden.'
        }
      }
    },
    'historia-ak7-de-forsta-civilisationerna':{
      titel:'De första civilisationerna',
      forklaring:[
        'Omkring 3500–1500 f.Kr. växte stora städer och [[stater|stat]] fram på flera håll i världen. Fyra av dem låg vid floder: i Mesopotamien, Egypten, Indusdalen och Kina. Historiker kallar dem ofta [[flodkulturer|flodkultur]].',
        'Floderna gav vatten och bördig jord. Med [[bevattning]] kunde skörden bli större än vad bönderna själva åt. Det kallas [[överskott]]. Då kunde en del arbeta som hantverkare, köpmän, präster eller skrivare. Floden räckte inte ensam. Det behövdes också samarbete, ledare och regler.',
        'Ordet [[civilisation]] används om samhällen med städer, [[skrift]] och en stat. Det betyder inte att de var bättre än andra. Många människor levde på andra sätt, till exempel som jägare eller herdar. De hade också stor kunskap.',
        'År före vår tideräkning skrivs [[f.Kr.]] och räknas baklänges. 3000 f.Kr. är alltså tidigare än 1000 f.Kr.'
      ],
      exempel:{ titel:'Exempel: hur länge sedan var det?', steg:[
        'En lertavla är från omkring 2400 f.Kr. Hur gammal var den år 1900 e.Kr.?',
        'Först går det 2 400 år till vår tideräknings början.',
        'Sedan går det 1 900 år till.',
        '2 400 + 1 900 = 4 300 år. Tavlan var alltså ungefär 4 300 år gammal.'
      ] },
      ord:{
        'civilisation':'Ett samhälle med städer, skrift och en stat. Ordet säger inte att det är bättre än andra samhällen.',
        'flodkultur':'Ett samhälle som växte fram vid en stor flod.',
        'överskott':'Mer mat än man själv behöver, som kan sparas eller bytas.',
        'bevattning':'Att leda vatten till åkrarna.',
        'skrift':'Tecken som visar ord eller tal.',
        'stat':'Ett område som styrs av en ledare, med lagar och skatter.',
        'skatt':'Något man måste lämna till staten, till exempel korn eller pengar.',
        'f.kr.':'Före Kristus, alltså före vår tideräknings början. Åren räknas baklänges.',
        'e.kr.':'Efter Kristus, alltså efter vår tideräknings början.',
        'skrivare':'En person som hade som yrke att skriva och räkna.',
        'arkeolog':'En forskare som gräver fram och undersöker saker från förr.',
        'slav':'En människa som ägs av någon annan och tvingas arbeta.'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{
        uppgift:'En by har vuxit till en stat med kung, skrivare och skatt (skrivet för övningen). Förklara vad som kan ha blivit bättre och vad som kan ha blivit sämre för bönderna. Ge minst ett exempel på varje. Använd ordet överskott. Skriv 6–8 meningar.',
        checklista:['Jag har med något som blev bättre för bönderna.','Jag har med något som blev sämre för bönderna.','Jag använder ordet överskott och visar vad det betyder.','Jag har skrivit 6–8 meningar.'],
        exempel:'En fördel för bönderna kunde vara att staten … Men samtidigt …',
        modell:{
          1:'När byn blev en stat fick bönderna hjälp med kanaler. Då fick åkrarna mer vatten. Skörden blev större än de behövde, och det kallas överskott. En del av överskottet kunde sparas till dåliga år. Men bönderna måste också lämna skatt till kungen. De kunde dessutom tvingas att arbeta på stora byggen.',
          2:'Staten kunde ge bönderna flera fördelar. Den kunde organisera arbetet med kanaler, så att fler åkrar fick vatten. Då blev det ofta ett överskott, alltså mer mat än bönderna själva behövde. Överskottet kunde sparas i förråd eller bytas mot redskap. Samtidigt fick bönderna mindre att bestämma om. Skrivarna räknade skörden, och en del togs som skatt. En del bönder måste också bygga åt kungen i stället för att sköta sina egna åkrar.',
          3:'Svaret beror på vad man jämför. Med gemensamma kanaler blev skördarna större, och det gav ett överskott som kunde sparas. Under ett torrt år kunde fulla förråd rädda många från hunger. Lagar kunde också göra att byar slapp bråka om vattnet. Men överskottet stannade inte alltid hos dem som hade odlat det. Kungen, prästerna och skrivarna levde av den skatt som bönderna lämnade. Bönderna fick alltså mer trygghet men mindre frihet. Vad de själva tyckte vet vi inte säkert, för det var kungens skrivare som skrev.'
        }
      }
    },
    [SL]: {
      titel:'Kolonisation och slavhandel',
      forklaring:[
        'Från 1500-talet tog stater i Europa land i Amerika och gjorde det till [[kolonier|koloni]]. Många av folken som redan bodde där dog av sjukdomar, krig och tvångsarbete. På stora [[plantager|plantage]] odlades socker, tobak och bomull som såldes i Europa.',
        'För att få arbetare [[förslavade|förslavad]] man människor från Afrika. Omkring 12,5 miljoner tvingades ombord på skepp, och ungefär 10,7 miljoner kom fram. De flesta fördes till Brasilien och Karibien.',
        'Handeln fortsatte för att många tjänade pengar på den. Skepp förde varor till Afrika, människor till Amerika och socker till Europa. Vid Afrikas kust köpte de fångar av härskare och köpmän. När de ville köpa fler blev krigen fler, och fler människor rövades bort. Också Sverige var med, först vid kusten i Västafrika och senare på ön S:t Barthélemy.',
        'De som förslavades gjorde motstånd. De rymde, gjorde [[uppror]] och höll fast vid sitt språk och sin musik. Tillsammans med andra som protesterade fick de till slut slaveriet förbjudet. Men den falska idén att vissa är mer värda försvann inte. [[Rasism]] finns kvar i dag.',
        'Det kan kännas tungt att läsa om det här. Du får ta en paus. Vill du prata med någon kan du gå till en vuxen på skolan eller hemma, eller ringa Bris på 116 111.'
      ],
      exempel:{ titel:'Exempel: från en kopp kaffe till ett skepp', steg:[
        'På 1700-talet öppnade många kaféer i Europas städer.',
        'Orsak: Fler ville dricka kaffe med socker i.',
        'Följd 1: Plantageägare i Karibien odlade mer kaffe och socker.',
        'Följd 2: Ägarna köpte fler förslavade människor till arbetet.',
        'Slutsats: Den som drack kaffet såg inte vad det hade kostat andra. Handeln band ihop människor som aldrig möttes.'
      ] },
      ord:{
        'koloni':'Ett område som styrs av ett annat land.',
        'plantage':'En mycket stor odling av en enda sak, till exempel socker.',
        'förslavad':'En människa som andra har tagit friheten ifrån och behandlar som något de äger.',
        'uppror':'När många tillsammans kämpar mot dem som har makten.',
        'rasism':'Att tro att människor är olika mycket värda och att behandla dem sämre för till exempel deras hudfärg.',
        'vinst':'Pengarna som blir över när man har betalat allt.',
        'bojkott':'Att låta bli att köpa något för att protestera.',
        'tull':'En avgift för varor som förs in till en plats.',
        'parlament':'De som är valda att besluta om lagar i ett land.',
        'ersättning':'Pengar som man får för något man har förlorat.',
        'efterfrågan':'Hur mycket människor vill köpa av något.',
        'vittne':'En person som berättar vad den har sett eller vet.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Ett museum vid en hamn ska sätta upp en skylt om slavhandeln över Atlanten. Skriv texten till skylten. Förklara varför handeln växte, vad den ledde till för människorna och en följd som finns kvar i dag. Skriv 6–8 meningar.',
        checklista:['Jag förklarar minst en orsak till att handeln växte.','Jag berättar vad som hände med människorna.','Jag skriver om en följd som finns kvar i dag.','Jag har skrivit 6–8 meningar.'],
        exempel:'Från 1500-talet till 1800-talet … Handeln växte eftersom … För människorna betydde det …',
        modell:{
          1:'Från 1500-talet till 1800-talet fördes miljoner människor från Afrika till Amerika. Handeln växte eftersom många i Europa ville köpa socker. Plantageägarna ville ha arbetare utan att betala dem. Människorna rycktes bort från sina familjer, och många dog på havet. De gjorde motstånd genom att rymma och göra uppror. En följd som finns kvar är rasismen.',
          2:'Här gick skepp ut i en handel där människor blev varor. Handeln växte eftersom socker och bomull gav stor vinst i Europa. Omkring 12,5 miljoner människor från Afrika tvingades ombord. Ungefär 1,8 miljoner av dem dog under resan. De som kom fram fick arbeta hårt utan lön. Många höll ändå fast vid sin musik och sitt språk. Därför hör man rötter från Västafrika i mycket av dagens musik.',
          3:'Stå här en stund och tänk på dem som aldrig valde att resa. I mer än 300 år köpte och sålde europeiska köpmän människor från Afrika. Orsaken var vinsten på socker, tobak och bomull, och de som köpte varorna frågade sällan hur de hade odlats. Familjer splittrades, och miljontals människor miste sin frihet eller sitt liv. De förslavade kämpade emot, och på Saint-Domingue vann de och bildade landet Haiti. För att försvara handeln spred man idén att vita var mer värda. Den idén var fel, men den lever kvar som rasism. Därför behöver vi berätta vad som hände.'
        }
      }
    },
    [RL]: {
      titel:'Revolutioner och nya idéer',
      forklaring:[
        'En [[revolution]] är en snabb och stor förändring av vem som har makten. I slutet av 1700-talet blev det revolution både i Amerika och i Frankrike.',
        'Det fanns flera orsaker. Staterna hade haft dyra krig och ville ha mer [[skatt]]. Många tyckte att skatterna var orättvisa. Samtidigt spreds nya idéer från [[upplysningen]]: människor föds med rättigheter, och folket ska vara med och bestämma.',
        'Tretton brittiska [[kolonier|koloni]] i Amerika förklarade sig självständiga 1776 och blev USA. I Frankrike var folket indelat i tre [[stånd]]. Det tredje ståndet var nästan alla, men det hade minst makt. År 1789 tog dess ombud saken i egna händer.',
        'Förändringen blev också våldsam. Kungen i Frankrike avrättades 1793, och tusentals andra dödades. År 1799 tog Napoleon makten.',
        'Rättigheterna gällde inte alla. Nästan inga kvinnor fick rösta, och i USA fanns slaveriet kvar. Men idéerna gick att använda igen av dem som hade blivit utan. Därför talar vi fortfarande om 1776 och 1789.'
      ],
      exempel:{ titel:'Exempel: många orsaker till samma händelse', steg:[
        'Händelse: I april 1789 blev det upplopp i Paris vid en tapetfabrik.',
        'Orsak på lång sikt: Arbetare hade låga löner och inget att säga till om.',
        'Orsak på kort sikt: Brödet hade blivit mycket dyrt efter vintern.',
        'Det som satte i gång allt: Ett rykte om att ägaren ville sänka lönerna.',
        'Slutsats: Ryktet räckte inte ensamt. Det behövdes en lång ilska och ett dyrt bröd för att så många skulle gå ut.'
      ] },
      ord:{
        'revolution':'En snabb och stor förändring av vem som har makten.',
        'skatt':'Pengar som man måste betala till staten.',
        'upplysningen':'En tid på 1700-talet då många skrev att människor ska tänka själva.',
        'koloni':'Ett område som styrs av ett annat land.',
        'stånd':'En grupp i samhället som man oftast föddes in i.',
        'ombud':'En person som är vald att tala för andra.',
        'nationalförsamling':'En grupp valda personer som beslutar för hela landet.',
        'grundlag':'De viktigaste lagarna i ett land.',
        'adel':'En grupp med hög rang och särskilda förmåner.',
        'ideologi':'Ett sätt att tänka om hur samhället ska vara.',
        'egendom':'Det som någon äger.',
        'artikel':'En numrerad del av en lag eller förklaring.'
      },
      antal:8,
      spar:{ 1:R1, 2:R2, 3:R3 },
      skriv:{
        uppgift:'Du är ombud för det tredje ståndet i Frankrike våren 1789. Skriv ett brev hem till din by. Ge minst två orsaker till att folk är arga. Berätta också vilken ny idé du har hört och vad du vill ändra. Skriv 6–8 meningar.',
        checklista:['Jag förklarar minst två orsaker till att folk är arga.','Jag beskriver en ny idé.','Jag skriver vad jag vill ändra och varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'Kära vänner i byn! Här i Versailles … Folk är arga eftersom … Jag har hört en ny idé …',
        modell:{
          1:'Kära vänner i byn! Här i Versailles talar alla om skatterna. Folk är arga eftersom vi betalar nästan allt och adeln nästan inget. De är också arga för att brödet är så dyrt. Jag har hört en ny idé: alla människor föds med samma rättigheter. Därför vill jag att adeln också ska betala skatt. Jag skriver snart igen.',
          2:'Kära vänner i byn! Mötet har börjat, men vi får knappt säga något. Varje stånd har en röst, så präster och adel kan alltid vinna över oss. Folk är arga över det och över att brödet kostar nästan en hel dagslön. Många läser nu böcker där det står att makten kommer från folket. Den idén gillar jag. Jag vill att varje ombud ska ha en egen röst. Då räknas vi som arbetar och betalar.',
          3:'Kära vänner i byn! Jag har läst upp era klagomål för de andra ombuden, och de har likadana med sig från hela landet. Vi är arga för att vi bär nästan alla skatter medan slottens herrar slipper. Den dåliga skörden har gjort ilskan större, för nu räcker lönen inte till bröd. En ung advokat berättade om Amerika, där folket har skrivit att en stat får sin makt av dem som bor i landet. Kan det gälla där borde det gälla här. Jag vill att vi får en grundlag som också kungen måste följa. Då kan ingen höja skatten bara för att han har lust.'
        }
      }
    }
  }
});

})();
/* === SLUT: samhallsomvandlingar-framvaxten-av-civilisationer-och-industrisamhallen === */

/* === OMRÅDE: imperialism-och-varldskrig-cirka-1850-1950 === */
/* Historia åk 7: Imperialism och världskrig, del Imperialismen. Källtexter, tabell och karta är skrivna för övningen. Fakta: Store norske leksikon, Global Nonviolent Action Database, countrystudies.us, The Art Newspaper, Uppsala universitet, Wikipedia (Asantes vägar, Gyllene stolen, kvinnornas krig, Afrikas år, swadeshi, Chulalongkorn). */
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

/* Påhittad karta: järnvägen går från gruvan till hamnen, inte mellan städerna. */
const KARTA = { figure:`<svg viewBox="0 0 300 190" role="img" aria-label="Påhittad karta över en koloni, ritad för övningen. Havet ligger längst ner. En järnväg går från en gruva i inlandet till en hamn vid havet. Två städer, A och B, ligger på var sin sida om järnvägen. De har ingen järnväg."><path d="M0 150Q75 138 150 150T300 150V190H0Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="none"/><path d="M0 150Q75 138 150 150T300 150" fill="none" stroke="currentColor" stroke-width="2"/><line x1="150" y1="40" x2="150" y2="142" stroke="currentColor" stroke-width="3"/>${[54, 70, 86, 102, 118, 132].map(y => `<line x1="143" y1="${y}" x2="157" y2="${y}" stroke="currentColor" stroke-width="2"/>`).join('')}<path d="M138 40L150 22L162 40Z" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="143" y="141" width="14" height="14" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/><circle cx="52" cy="82" r="6" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="248" cy="82" r="6" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="172" y="38" font-size="14">Gruva</text><text x="166" y="136" font-size="14">Hamn</text><text x="52" y="108" text-anchor="middle" font-size="14">Stad A</text><text x="248" y="108" text-anchor="middle" font-size="14">Stad B</text><text x="60" y="176" text-anchor="middle" font-size="14">Hav</text></svg>` };
const KVINNA = TEXT('En handlare i sydöstra Nigeria 1929 (skriven för övningen)',
  'Först räknade de männen i byn. Då sade de att det bara var för att veta hur många vi var. Året efter kom skatten. Nu går en man runt och räknar oss kvinnor, våra getter och våra får.',
  'Jag säljer palmolja på marknaden, och priset har sjunkit hela året. Vi har skickat bud till kvinnorna i de andra byarna. I morgon går vi tillsammans till hans hus. Vi ska sjunga utanför tills han svarar.');
const VAGEN = TEXT('Två röster om samma väg (skrivna för övningen)',
  'En tjänsteman i kolonialstyret skriver: ”Vägen till kusten är klar. Den är tolv mil lång. Lastbilar kan nu hämta bomull i alla byar. Arbetet har gått fort, och befolkningen har deltagit.”',
  'En byledare berättar: ”Vägen är klar. Varje familj måste skicka en person som byggde i flera veckor. Ingen fick betalt, och den som stannade hemma straffades. Åkrarna blev inte rensade i tid. Vägen går förbi vår marknad, men den är byggd för bomullen.”');

const S1 = [
  V('På 1800-talet låg Asanteriket i dagens Ghana. Från huvudstaden Kumasi gick åtta stora vägar. Vakter såg till att vägarna var säkra, och köpmän betalade tull. Vad visar det om Asante före kolonialtiden?', 'Asante var en stat med ordnat styre.',
    [['Asante var ett rike utan någon handel.','Vilka betalade tull på vägarna?'],['Asante var en del av Storbritannien.','Texten handlar om tiden före kolonialtiden. Vem styrde då från Kumasi?']],
    ['Vad krävs för att ha vakter och tull på många vägar?','Tänk på vem som måste bestämma, betala och planera.'],
    'Vägar, vakter och tull kräver ledare och regler. Guld och kolanötter fraktades längs vägarna. Det fanns alltså stater med egen handel och politik långt innan europeiska länder tog makten.'),
  V('Vad betyder det att ett land är en koloni?', 'Att ett annat land styr över det',
    [['Att det handlar mycket med ett annat land','Kan två fria länder handla med varandra? Vem bestämmer i en koloni?'],['Att det har samma språk som ett annat land','Kan två fria länder ha samma språk? Vem bestämmer lagarna i en koloni?']],
    ['Vem bestämmer lagarna i en koloni?','Tänk på vad invånarna inte får bestämma själva.'],
    'En koloni styrs av ett annat land. Landet som styr kallas kolonialmakt. Omkring 1914 styrdes nästan hela Afrika och stora delar av Asien från Europa.'),
  V('Människor i en koloni måste bygga en väg åt kolonialstyret. Vad gör att det kallas tvångsarbete?', 'De straffades om de lät bli att komma.',
    [['De arbetade utomhus i flera veckor.','Kan man arbeta utomhus frivilligt? Vad är det som avgör?'],['De byggde något som andra också använde.','Gör det att arbetet är tvång? Vad händer med den som säger nej?']],
    ['Vad skiljer ett vanligt arbete från ett arbete med tvång?','Tänk på om man kan säga nej.'],
    'Tvång betyder att man inte kan säga nej utan att straffas. Ofta fick människorna ingen eller mycket låg lön. Flera kolonialmakter använde tvångsarbete, bland andra Frankrike och Storbritannien.'),
  N('Storbritannien gjorde Guldkusten till koloni 1874. Landet blev självständigt 1957 och tog namnet Ghana. Hur många år var det en koloni?', 83,
    [[93,'Du är nära. Hur långt är det från 1874 till 1954? Fortsätt därifrån.'],[73,'Du är nära. Hur långt är det från 1874 till 1954? Fortsätt därifrån.'],[57,'Så långt är det från 1900 till 1957. Vad har du glömt att räkna med?'],[26,'Så långt är det från 1874 till 1900. Hur lång tid är kvar till 1957?']],
    ['Hur många år är det från 1874 till 1900?','Lägg sedan till åren från 1900 till 1957.'],
    'Från 1874 till 1900 är det 26 år, och sedan 57 år till. 26 + 57 = 83 år. Asante i inlandet blev en del av kolonin senare, först 1902.'),
  O('Berättelsen om Asantes gyllene stol, folkets viktigaste symbol. Ordna händelserna.', ['Drottningmodern Yaa Asantewaa samlar folket till motstånd.','Britterna vinner kriget men får aldrig stolen.','Asante har en egen kung och en egen huvudstad.','En brittisk guvernör kräver att få stolen.'], 'CDAB',
    ['Hur var det innan britterna krävde något?','Motstånd brukar komma efter ett krav eller ett hot. Vilken rad är kravet?'],
    'Asante styrde sig självt (C). År 1896 förde britterna bort kungen, och år 1900 krävde guvernören stolen (D). Yaa Asantewaa ledde motståndet (A). Britterna vann men fick aldrig stolen (B). Asante hade gömt den.', 'Vad gör människor motstånd mot? Leta upp det och lägg det före motståndet.'),
  V('År 1905 bestämde många i Bengalen i Indien att inte köpa tyg från Storbritannien. De köpte och vävde indiskt tyg i stället. Vem förlorade mest pengar på det?', 'Företagen som sålde brittiskt tyg',
    [['Vävarna som gjorde indiskt tyg','Får de fler eller färre kunder när folk köper indiskt?'],['Skräddarna i Indien som sydde kläder','Kan de sy av indiskt tyg? Vem får färre kunder?']],
    ['Vilket tyg slutade folk att köpa?','Följ pengarna: vem fick dem förut, och vem får dem nu?'],
    'När många slutar köpa samtidigt märks det hos säljaren. De indiska vävarna fick i stället fler kunder. Att låta bli att köpa kan alltså vara ett sätt att göra motstånd utan vapen.'),
  V('En europeisk bok från 1890 säger att dagens Zimbabwe ”saknade historia” innan européerna kom (skrivet för övningen). Vilket fynd visar att boken har fel?', 'En stad med stenmurar från 1300-talet',
    [['En karta över området ritad i London 1895','Är kartan äldre eller yngre än européernas ankomst?'],['En järnväg till kusten från 1910-talet','När byggdes den? Visar den något om tiden före?']],
    ['Från vilken tid måste fyndet vara?','Titta på årtalen. Vilket är från långt före 1890?'],
    'Staden finns på riktigt och heter Stora Zimbabwe. Den visar att människor planerade, byggde och handlade långt tidigare. Påståendet att folken saknade historia var fel. Det användes för att försvara att andra tog makten.'),
  V('Från en koloni skickades bomull till Europa. Tyget vävdes i en fabrik där. Sedan såldes en del av tyget tillbaka till kolonin. Vad var råvaran?', 'Bomullen',
    [['Tyget','Tyget är färdigt. Vad gjordes det av?'],['Fabriken','I fabriken gör man varan. Vad är det man gör den av?']],
    ['Vad kommer direkt från naturen?','En råvara är det man börjar med. Vad fanns först?'],
    'Bomull är en råvara, och tyg är en färdig vara. En färdig vara säljs ofta för mer pengar. Därför tjänade fabriker i Europa bra på att köpa billiga råvaror från kolonier.'),
  V('Sverige styrde ön Saint-Barthélemy i Västindien från 1784 till 1878. De som styrde tillät att människor hölls som slavar där fram till 1847. Vad visar det om Sverige?', 'Att också Sverige var en kolonialmakt',
    [['Att Sverige aldrig styrde andra områden','Vem styrde ön i nästan hundra år?'],['Att Sverige bara handlade med andra områden','Vem bestämde på ön? Är det samma sak som att handla?']],
    ['Vad kallas ett land som styr ett område långt bort?','Läs första meningen igen. Vem styrde, och var låg ön?'],
    'Sverige hade en koloni, och de som styrde där lät människor ägas av andra. Ön var liten, men det gjorde ingen skillnad för dem som hölls som slavar. Det hör till Sveriges historia. År 1878 blev ön fransk igen.')
];
const S2 = [
  V('Kartan visar en påhittad koloni. Vad byggdes järnvägen troligen för?', 'För att få malm från inlandet till fartygen',
    [['För att folk i stad A skulle kunna besöka stad B','Går rälsen till någon av städerna? Vilka två platser binder den ihop?'],['För att fiskarna skulle kunna sälja fisk i stad A','Var slutar rälsen i inlandet? Finns det en stad där?']],
    ['Vilka två platser går järnvägen mellan?','Vad finns i en gruva, och vad finns vid en hamn?'],
    'Järnvägen går raka vägen från gruvan till hamnen. Så såg det ut i flera kolonier. Rälsen kunde vara till nytta även för andra, men den planerades efter vad kolonialmakten ville föra ut.', KARTA),
  V('Läs texten. Varför litar kvinnorna inte på den som räknar dem?', 'Förra gången följdes räkningen av en skatt.',
    [['Förra gången räknade mannen fel på djuren.','Vilka räknades förra gången? Vad hände året efter?'],['Förra gången höjdes priset på deras palmolja.','Vad står det om priset? Vad är det som kom efter räkningen?']],
    ['Vad hände efter att männen hade räknats?','Jämför första stycket med det som händer nu. Vad tror kvinnorna ska upprepas?'],
    'Kvinnorna hade sett vad som hände med männen. År 1929 protesterade tusentals kvinnor i sydöstra Nigeria, bland annat igbo och ibibio. Planen på att beskatta kvinnor stoppades, och styret i området ändrades.', KVINNA),
  V('Siam, dagens Thailand, låg mellan brittiska och franska kolonier. Kung Chulalongkorn byggde ut skolor, järnvägar och domstolar. Han förhandlade och lämnade ifrån sig några områden. Vad ville han troligen uppnå?', 'Att resten av landet skulle få styra sig självt',
    [['Att hela landet skulle bli en del av Frankrike','Varför skulle han då förhandla och bygga upp en egen stat?'],['Att grannländerna skulle bli kolonier under Siam','Lämnade han ifrån sig områden, eller tog han över nya?']],
    ['Vad kan man vinna på att ge upp en del?','Tänk på vilka som fanns på båda sidor om landet.'],
    'Siam blev aldrig en europeisk koloni. Reformerna gjorde staten starkare, och förhandlingarna gav landet mer tid. Priset var områden som gick till Frankrike och Storbritannien. Förhandling var alltså ett sätt att möta imperialismen.'),
  O('En skatt kan ändra vad människor odlar. Ordna från orsak till följd.', ['Bönderna byter en del av matjorden mot bomull.','Familjerna måste köpa mat som de förut odlade.','Bönderna behöver något som går att sälja för pengar.','Kolonialstyret bestämmer att skatten ska betalas i pengar.'], 'DCAB',
    ['Vem är det som bestämmer något nytt? Börja där.','Fråga vid varje rad: varför hände det? Leta svaret i en annan rad.'],
    'Skatten krävs i pengar (D), så bönderna måste sälja något (C). De odlar bomull på en del av jorden (A). Då räcker inte den egna maten (B). Familjen blir beroende av priset på bomull.', 'Varför skulle en bonde byta mat mot bomull? Vad måste ha hänt före det?'),
  N('En bonde i en koloni får 3 kronor för ett kilo bomull. Ett färdigt tyg från en fabrik i Europa kostar 12 kronor (skrivet för övningen). Hur många kilo bomull måste bonden sälja för att köpa 2 tyger?', 8,
    [[4,'Så mycket behövs för ett tyg. Hur många ska bonden köpa?'],[24,'Så mycket kostar tygerna i kronor. Hur många kilo motsvarar det?'],[72,'Du har räknat gånger 3. Hur många gånger ryms 3 kronor i priset?']],
    ['Vad kostar två tyger tillsammans?','Dela den summan med vad bonden får för ett kilo.'],
    '2 · 12 = 24 kronor. 24 / 3 = 8 kilo. Den färdiga varan kostar mycket mer än råvaran. Den som bara säljer råvaror får därför ofta en liten del av pengarna.'),
  V('År 1937 hade 13 företag i Guldkusten, dagens Ghana, kommit överens om att hålla nere priset på kakao. Då vägrade bönderna att sälja. Varför kunde det påverka företagen?', 'Bönderna var många och höll ihop.',
    [['Bönderna ägde företagen i Europa.','Varför skulle de i så fall behöva vägra?'],['Bönderna kunde sälja till vem de ville.','Hur många av köparna hade kommit överens om priset?']],
    ['Vad händer med ett företag som inte får någon kakao?','Tänk dig att bara en enda bonde hade vägrat. Hade det märkts?'],
    'Företagen behövde kakaon, och nästan alla bönder höll emot i flera månader. Företagens avtal stoppades för en tid, och en kommission från Storbritannien undersökte handeln. Bönderna visade att de kunde påverka trots att de levde i en koloni.'),
  V('I Ghana talar man många språk, bland annat twi, ewe och dagbani. Efter självständigheten 1957 behöll staten engelska som officiellt språk, alltså det språk som används i lagar och på myndigheter. Vilket skäl är troligast?', 'Engelska gav inget av folken en fördel framför de andra.',
    [['Engelska var det språk som de flesta barn talade hemma.','Vilka språk talade man i Ghana enligt texten?'],['Engelska var det enda språk i landet som gick att skriva.','Går det att skriva på twi och ewe? Vad kunde bli orättvist om man valde bara ett av dem?']],
    ['Vad kan hända om staten väljer ett av folkens språk?','Tänk på skolor, domstolar och myndigheter som ska fungera för alla.'],
    'Ett gemensamt språk kunde minska konflikter, och det användes redan i skolor och på myndigheter. Samtidigt var det kolonialmaktens språk. I dag används både engelska och Ghanas egna språk.'),
  T('Många människor kommer överens om att inte köpa en viss vara eller handla med ett visst företag. De vill protestera. Vad kallas det?', 'bojkott', ['en bojkott','bojkotten','bojkotta','bojkottar','köpbojkott'],
    [['strejk','Vid en strejk slutar man arbeta. Vad heter det när man slutar köpa?'],['demonstration','Då samlas man på en plats för att visa vad man tycker. Vad heter det när man låter bli att köpa?']],
    ['Vad är det man slutar göra?','Ordet börjar på boj.'],
    'Det kallas bojkott. Metoden användes i flera kolonier, för den krävde inga vapen. Den används fortfarande i dag.', 'Skilj på att sluta arbeta och att sluta köpa. Vad heter det andra?'),
  V('Félix Houphouët-Boigny från Elfenbenskusten blev vald till Frankrikes parlament. År 1946 fick han igenom en lag som förbjöd tvångsarbete i de franska kolonierna. Vad visar det om motståndet?', 'Att det också kunde ske genom politik och lagar',
    [['Att det bara kunde lyckas om man använde vapen','Vad använde Houphouët-Boigny för att ändra något?'],['Att det behövdes först när kolonierna var självständiga','Var Elfenbenskusten en koloni eller självständigt år 1946?']],
    ['Vilket sätt att förändra beskrivs i texten?','Jämför med krig och med protester på gatan. Vad gjorde han i stället?'],
    'Han använde sin plats i parlamentet för att ändra lagen. Motstånd kunde alltså se ut på många sätt. Elfenbenskusten blev självständigt 1960, och han blev landets första president.')
];
const S3 = [
  V('Läs båda rösterna. Vilken viktig uppgift har tjänstemannen utelämnat?', 'Att människorna tvingades arbeta utan lön',
    [['Att vägen används för att hämta bomull','Vad skriver tjänstemannen om lastbilarna?'],['Att vägen är färdig hela sträckan till kusten','Läs tjänstemannens första mening. Är det utelämnat?']],
    ['Vad betyder egentligen ”befolkningen har deltagit”?','Jämför med byledarens ord om familjerna.'],
    'Ordet deltagit låter frivilligt, men byledaren berättar om tvång och straff. Rapporten säger inget om det. Kolonialstyrets egna källor finns ofta sparade i arkiv, medan andra röster är färre. Därför måste man läsa dem noga.', VAGEN),
  V('Kolonialmakter sade ofta att de styrde för att hjälpa folket i kolonin. Tabellen visar vad ett kolonialstyre lade pengar på. Vad tyder den på?', 'Att det viktigaste var att styra och föra ut varor',
    [['Att det viktigaste var att fler barn skulle gå i skola','Hur stor del av pengarna gick till skolor?'],['Att det viktigaste var att alla skulle få bra sjukvård','Jämför sjukvården med järnvägen. Vad är störst?']],
    ['Vilka två rader är störst?','Lägg ihop dem. Jämför sedan med skolor och sjukvård.'],
    'Järnvägen till gruvan och soldater tog 85 av 100 kronor. Skolor och sjukvård fick 15 tillsammans. Man bör alltid jämföra vad någon säger med vad de gör.',
    TABELL('Av 100 kronor (skrivet för övningen)', ['Utgift','Kronor'], [['Järnväg till gruvan','50'],['Soldater och tjänstemän','35'],['Sjukvård','9'],['Skolor','6']])),
  N('När 1960 började fanns 10 självständiga länder i Afrika. När året var slut fanns 27. Nigeria blev självständigt den 1 oktober, och efter det bara ett land till samma år. Hur många länder blev självständiga under 1960 före Nigeria?', 15,
    [[17,'Så många blev det under hela året. Vilka ska räknas bort?'],[16,'Du har bara räknat bort ett land. Ska Nigeria vara med?'],[25,'Du har räknat med länder som redan var självständiga. Hur många var de?']],
    ['Hur många länder blev självständiga under hela året?','Räkna bort Nigeria och landet som kom efter.'],
    '27 − 10 = 17 länder under året. Räkna bort Nigeria och Mauretanien, som kom sist: 17 − 2 = 15. År 1960 brukar kallas Afrikas år.'),
  O('Beninbronserna kommer från kungariket Benin i dagens Nigeria. Ordna deras historia.', ['Museer i Europa köper bronserna och ställer ut dem.','Hantverkare i Benin gjuter plattor till kungens palats.','Nigeria får tillbaka en del av bronserna.','Brittiska soldater intar staden och tar bronserna.'], 'BDAC',
    ['Var fanns bronserna från början?','Hur kunde museer i Europa köpa dem? Vad måste ha hänt före det?'],
    'Bronserna gjordes i Benin under flera hundra år (B). År 1897 tog brittiska soldater dem (D). De såldes till museer (A). På senare år har flera länder lämnat tillbaka bronser (C), bland annat Nederländerna 2025.', 'Något kan inte lämnas tillbaka innan det har tagits. Vad hände däremellan?'),
  V('Ska ett museum lämna tillbaka föremål från en tidigare koloni? Vilket argument bygger på hur föremålen kom till museet?', 'De togs med våld och såldes utan ägarnas tillåtelse.',
    [['De är ömtåliga och kan skadas av en lång resa med flyg.','Handlar det om hur de kom dit eller om vad som kan hända nu?'],['De är viktiga för unga som bor där de en gång gjordes.','Det är ett skäl att lämna tillbaka. Men handlar det om då eller om nu?']],
    ['Vilket argument handlar om det som hände då?','Dela in argumenten: dåtid, nutid och framtid. Vilket är dåtid?'],
    'Argumentet handlar om vem som hade rätt till föremålen. De två andra handlar om nutiden och framtiden. I en diskussion är det bra att se vad varje argument bygger på innan man tar ställning.'),
  V('Många kolonier blev självständiga mellan 1945 och 1960. Vilken förklaring har med flest viktiga orsaker?', 'Motståndet hade vuxit, och kriget hade gjort Europas stater svagare.',
    [['Kolonialmakterna lämnade länderna av sig själva, utan att någon krävde det.','Vad hade människorna i kolonierna själva gjort under lång tid?'],['Råvarorna i kolonierna hade tagit slut, och handeln var inte längre viktig.','Tog råvarorna slut? Vad hade hänt i Europa 1939–1945?']],
    ['Vad hände i världen 1939–1945?','Leta efter en förklaring som tar med både kolonierna och Europa.'],
    'Rörelser för självständighet hade arbetat i årtionden. Efter andra världskriget hade Storbritannien och Frankrike ont om pengar. Många från kolonierna hade också krigat för andras frihet och krävde nu sin egen. Stora händelser har nästan alltid flera orsaker.'),
  V('Elias säger: ”Kolonierna är fria nu, så kolonialtiden påverkar ingenting längre.” Vilket faktum talar tydligast emot Elias?', 'I flera länder går järnvägarna fortfarande mest till hamnar.',
    [['I flera länder firar man varje år dagen då landet blev fritt.','Det visar att man minns. Men vilket faktum visar något som fortfarande styr vardagen?'],['I flera länder har man bytt namn på gator och städer.','Är det något som är kvar från kolonialtiden eller något som har ändrats?']],
    ['Vad byggdes under kolonialtiden och finns kvar?','Sök efter något som ännu påverkar handel och resor.'],
    'Järnvägar som byggdes för export påverkar fortfarande vart varor och människor kan resa. Språk och gränser är andra exempel. Samtidigt har länderna förändrat mycket själva sedan självständigheten.'),
  V('Britterna vann kriget mot Asante år 1900. Men de fick aldrig den gyllene stolen. Kungen kom tillbaka från sin landsflykt 1924. Vilken bedömning av motståndet är bäst?', 'Asante förlorade makten men räddade något som höll ihop folket.',
    [['Asante förlorade allt, så motståndet hade ingen betydelse alls.','Vad hade Asante kvar efter kriget?'],['Asante vann kriget, så landet blev aldrig en del av kolonin.','Läs första meningen. Vem vann?']],
    ['Vad förlorade Asante, och vad behöll folket?','Den bästa bedömningen tar med båda sidorna.'],
    'Asante blev en del av kolonin, men stolen och kungen levde vidare som symboler. Yaa Asantewaa är i dag en känd person i Ghana. Motstånd kan ha betydelse även när det inte vinner direkt.'),
  V('I äldre böcker står det att en europé ”upptäckte” Victoriafallen 1855. Kololo, ett av folken i området, kallade redan fallen Mosi-oa-Tunya, röken som dånar. Varför är ordet ”upptäckte” missvisande?', 'Det låter som om ingen kände till platsen förut.',
    [['Det låter som om fallen är mindre än de är.','Säger ordet något om storlek? Vad säger namnet Mosi-oa-Tunya?'],['Det låter som om resan dit var kort och enkel.','Handlar ordet om resan? Vems kunskap är det som glöms bort?']],
    ['För vem var platsen ny?','Tänk på vad det betyder att fallen redan hade ett namn.'],
    'Platsen var ny för européer men inte för dem som bodde där. Ord kan göra människor osynliga. Man kan i stället skriva att han var en av de första européerna som såg fallen.')
];

omrade({ arskurs:'7', amne:'historia', omrade:'imperialism-och-varldskrig-cirka-1850-1950', namn:'Imperialism och världskrig, cirka 1850–1950',
  vadKanDu:[S1[2],S1[3],S2[0],S2[3],S3[1],S3[7]].map((uppgift, i) => ({ del:'historia-ak7-imperialismen', spar:[1,1,2,2,3,3][i], uppgift })),
  delar:{
    'historia-ak7-imperialismen':{
      titel:'Imperialismen',
      forklaring:[
        '[[Imperialism]] är när en stat tar makten över andra länder och områden. Under 1800-talet tog bland andra Storbritannien och Frankrike makten över stora delar av Afrika och Asien. Områdena blev [[kolonier|koloni]]. Där fanns redan stater, städer, handel och många olika folk.',
        'Kolonialmakterna ville ha [[råvaror|råvara]], nya kunder och mer makt än sina rivaler. Många européer påstod också att de var mer värda än andra. Den idén är fel. Den användes för att försvara att man tog makten.',
        'Kolonialmakterna tog mark och krävde skatt. I många kolonier tvingade de människor till [[tvångsarbete]]. Människorna gjorde [[motstånd]] på många sätt: med förhandling, protester, bojkotter, politik och vapen.',
        'Under 1900-talet kämpade sig allt fler länder till [[självständighet]]. Gränser, språk och järnvägar från kolonialtiden påverkar fortfarande många länder.'
      ],
      exempel:{ titel:'Exempel: vem saknas i källan?', steg:[
        'Ett foto från 1905 visar en ny bro i en koloni. Under står det: ”Bron byggdes av ingenjör Smith” (skrivet för övningen).',
        'Vem har skrivit texten? Troligen någon som arbetade för kolonialmakten.',
        'Vilka saknas? Arbetarna som bar sten och byggde bron.',
        'Vad behöver jag veta mer? Vilka arbetarna var, om de fick lön och om de kunde säga nej.',
        'Slutsats: Källan visar att bron finns, men den berättar bara en del av historien.'
      ] },
      ord:{
        'imperialism':'När en stat tar makten över andra länder och områden.',
        'koloni':'Ett område som styrs av ett annat land.',
        'kolonialmakt':'Ett land som styr över kolonier.',
        'råvara':'Något från naturen som man tillverkar varor av.',
        'tvångsarbete':'Arbete som man inte kan säga nej till utan att straffas.',
        'motstånd':'Att kämpa emot något på olika sätt.',
        'självständighet':'När ett land styr sig självt.',
        'tull':'En avgift på varor som förs förbi en gräns eller en plats.',
        'guvernör':'En person som styr ett område åt en stat.',
        'drottningmoder':'En kvinna med hög ställning och politisk makt i Asante.',
        'landsflykt':'När någon tvingas leva utanför sitt land.',
        'symbol':'Något som står för en idé eller en grupp.',
        'export':'Att sälja varor till andra länder.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Människor i koloniserade länder gjorde motstånd på olika sätt. Välj två exempel från två olika länder. Du kan till exempel välja Asante i dagens Ghana, kvinnorna i Nigeria 1929 eller bojkotten i Bengalen i Indien 1905. Förklara vad människorna ville och vad de gjorde. Skriv också vad som blev följden. Jämför sedan exemplen. Skriv 6–8 meningar.',
        checklista:['Jag har med två exempel och namnger länderna eller folken.','Jag förklarar vad människorna ville och vad de gjorde.','Jag skriver om följderna och jämför exemplen.','Jag har skrivit 6–8 meningar.'],
        exempel:'I … ville människorna … Därför … I … gjorde man på ett annat sätt …',
        modell:{
          1:'I Asante, i dagens Ghana, ville folket behålla sin gyllene stol. Yaa Asantewaa ledde motståndet mot britterna. Britterna vann kriget, men de fick aldrig stolen. I Indien ville många protestera mot det brittiska styret. De slutade köpa brittiskt tyg, och då förlorade brittiska företag kunder. Asante använde vapen, men i Indien använde man en bojkott.',
          2:'I sydöstra Nigeria ville kvinnorna slippa en ny skatt år 1929. De samlades från många byar, sjöng och protesterade utanför ledarnas hus. Följden blev att planen på skatten stoppades. I Guldkusten, dagens Ghana, ville bönderna ha ett rättvist pris på sin kakao. De vägrade att sälja till företagen i flera månader. Då stoppades företagens avtal för en tid, och handeln undersöktes. I båda exemplen var styrkan att många gjorde samma sak samtidigt.',
          3:'Motstånd kunde se mycket olika ut, beroende på vilka möjligheter människor hade. I Asante krävde en brittisk guvernör folkets gyllene stol år 1900. Yaa Asantewaa samlade då folket till strid. Britterna vann och gjorde Asante till en del av kolonin, men stolen förblev gömd. I Elfenbenskusten använde Félix Houphouët-Boigny i stället politiken. Som ledamot i Frankrikes parlament fick han 1946 igenom en lag mot tvångsarbete. Den vägen gav en tydlig förändring, men den var inte möjlig för Asante år 1900. Båda exemplen visar att människorna i kolonierna själva påverkade sin historia.'
        }
      }
    }
  }
});

})();
/* === SLUT: imperialism-och-varldskrig-cirka-1850-1950 === */
