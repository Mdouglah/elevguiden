/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: stormaktstiden === */
/* Historia åk 6: Stormaktstiden. Fakta om Vasa: Vasamuseet, läst 2026-12-25. */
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

const SOMMAR = TEXT('Sommaren 1628 (skriven för övningen efter Vasamuseets uppgifter)',
  'Kungen Gustav II Adolf är i krig på andra sidan Östersjön. I sina brev till Stockholm skriver han att det nya skeppet ska vara klart snart. Ett brev kan ta flera veckor fram.',
  'Kaptenen Söfring Hansson är orolig. Han vill visa att skeppet är ostadigt. Trettio män får springa från sida till sida på däck. Skeppet lutar så mycket att provet måste avbrytas.',
  'Viceamiralen Klas Fleming ser provet. Han är en av flottans högsta chefer. Det berättas att han önskade att kungen hade varit hemma. Men han skriver inget till kungen om provet. Skeppet är redan försenat, och kungen väntar.',
  'Omkring en månad senare lämnar Vasa kajen. Ingen har stoppat resan, fast flera vet att skeppet är ostadigt.');

const S1 = [
  V('En hylla med många tunga böcker faller ner när någon ställer dit en liten vas. Vad är den bakomliggande orsaken, alltså det som var fel redan innan?', 'Skruvarna var för korta för all vikt.',
    [['Någon ställde en vas på hyllan.','När hände det: just då eller långt innan?'],['Vasen och böckerna hamnade på golvet.','Är det en orsak eller något som hände efteråt?']],
    ['Vad hade varit fel även utan vasen?','Dela upp det i tre: innan, just då och efteråt.'],
    'Vasen var den direkta orsaken, alltså det som hände just då. Men hyllan satt dåligt redan innan. Det är den bakomliggande orsaken. Så kan man tänka om händelser i historien också.'),
  V('Längst ner i ett segelskepp låg barlast, till exempel tunga stenar. Vad var stenarna bra för?', 'De gjorde skeppet tungt längst ner.',
    [['De gjorde skeppet snabbare i vinden.','Går en båt fortare när den blir tyngre? Var i skeppet låg stenarna?'],['De skyddade skeppet mot kanonkulor.','Kulorna träffade ofta sidorna. Var låg stenarna?']],
    ['Vad händer med ett föremål som är tungt i botten när man knuffar på det?','Jämför en flaska med vatten i botten och en flaska med tyngden högst upp. Vilken välter?'],
    'Med tyngd längst ner reser sig skeppet igen när det lutar. Med för lite tyngd i botten kan det välta.'),
  V('Kanonerna på Vasa stack ut genom luckor i skeppets sidor. Den dagen skeppet sjönk stod luckorna öppna. Vilken följd fick det?', 'Vatten kunde rinna in när skeppet lutade.',
    [['Kanonerna kunde ramla ut när skeppet lutade.','Vad kom in genom luckorna när de hamnade nära vattnet?'],['Vinden kunde trycka upp skeppet när det lutade.','Vad finns precis under luckorna när ett skepp lutar mycket?']],
    ['Vad hamnar närmast vattnet när ett skepp lutar åt sidan?','Tänk dig ett öppet fönster långt ner på sidan av en båt.'],
    'När skeppet lutade kom de nedre luckorna under vattenytan. Då forsade vattnet in, och skeppet sjönk.'),
  O('Vasa sjönk i Stockholm den 10 augusti 1628. Ordna det som hände.', ['Vatten rinner in genom de öppna luckorna.','Skeppet sjunker till botten.','Besättningen sätter fyra av seglen.','En vindby får skeppet att luta mycket.'], 'CDAB',
    ['Vad gjorde besättningen innan vinden kunde ta tag i skeppet?','Tänk på vad som måste hända före att vattnet når luckorna.'],
    'Först sattes seglen (C). Vindbyn fick skeppet att luta (D). Då rann vatten in (A), och skeppet sjönk (B).', 'Kan vattnet nå luckorna innan skeppet lutar?'),
  V('På Vasa hittade man nålar, tråd och brädspel. Vad berättar sakerna om dem som arbetade på skeppet?', 'De lagade kläder och spelade spel.',
    [['De sydde segel till kungens slott.','Kan man veta vad som syddes bara av nål och tråd? Vad är det enklaste svaret?'],['De var barn som lekte hela dagarna.','Spelar bara barn spel?']],
    ['Vad använder man varje sak till?','Tänk på vad en sjöman kan göra när arbetspasset är slut.'],
    'Sakerna visar vad människorna gjorde när de var lediga. Sådant står sällan i kungens papper. Därför är fynden viktiga källor.'),
  N('På ett skepp som Vasa åt man tillsammans i lag och delade på en skål. Tänk dig 400 personer ombord och 8 personer i varje lag. Hur många skålar behövdes?', 50,
    [[3200,'Du har räknat gånger. Ska det bli fler eller färre skålar än personer?'],[392,'Du har dragit bort 8. Hur många grupper med 8 finns det i 400?'],[40,'Hur många personer blir det i 40 lag?'],[5,'Räkna nollorna en gång till. Hur många räcker 5 skålar till?']],
    ['Hur många personer räcker 10 skålar till?','Dela 400 personer i grupper med 8 i varje.'],
    '400 / 8 = 50 skålar. På Vasa skulle det bo över 400 personer när alla soldater hade kommit ombord.'),
  T('Dagen efter att Vasa hade sjunkit fick kaptenen svara på frågor om vad som hade hänt. Senare fick fler göra det. Vad kallas det när någon måste svara på sådana frågor?', 'förhör', ['ett förhör','förhöret','förhören','förhörd','förhörs','förhöras','utfrågning'],
    [['intervju','I en intervju svarar man frivilligt. Vad heter det när staten vill veta vem som har gjort fel?'],['rättegång','En rättegång kommer senare och slutar med en dom. Vad gör man först för att ta reda på vad som har hänt?'],['utredning','Hela arbetet är en utredning. Vad heter delen där en person svarar på frågor?']],
    ['Vad gör polisen med den som har sett något?','Ordet börjar på för. Resten har att göra med att lyssna på svar.'],
    'Det kallas förhör. Papper från förhören finns kvar. De är viktiga källor till varför Vasa sjönk.', 'Tänk på en polis som ställer frågor. Vad kallas det?'),
  V('Man vet inte exakt hur många som dog när Vasa sjönk. Vad är den bästa förklaringen?', 'Det finns ingen lista kvar över vilka som var ombord.',
    [['Det var förbjudet att skriva om olyckan på den tiden.','Flera personer skrev brev om den. Vad skulle man behöva för att räkna alla?'],['Det finns ingen som har letat i skeppet efteråt.','Arkeologer har gått igenom hela skeppet. Vad fattas ändå?']],
    ['Vad behöver man veta för att räkna ut vilka som saknas?','Tänk på en lärare på utflykt. Vad har läraren i handen när alla ska räknas?'],
    'Ingen lista över besättningen finns kvar. De som skrev brev om olyckan nämnde olika tal. Därför kan man bara säga ungefär hur många det var.'),
  V('Skeppsmasken är ett djur som äter trä. Den lever i salta hav men trivs inte i Östersjön, där vattnet bara är lite salt. Vad betydde det för Vasa?', 'Mycket av träet fanns kvar efter flera hundra år.',
    [['Mycket av träet blev till salt efter flera hundra år.','Kan trä bli till salt? Vad gör skeppsmasken i andra hav?'],['Skeppet flöt upp av sig själv efter flera hundra år.','Hur kom skeppet upp? Vad handlar texten om?']],
    ['Vad händer med ett träskepp i ett hav med många skeppsmaskar?','Jämför med Östersjön. Vad hände inte där?'],
    'I saltare hav hade skeppsmasken ätit upp det mesta. I Östersjön låg skeppet nästan helt i över 300 år. Därför kan man se det på museum i dag.')
];
const S2 = [
  V('Läs texten. Vilket är det troligaste skälet till att ingen stoppade resan?', 'Kungen hade bråttom, och ingen ville säga emot.',
    [['Kungen hade sett provet och tyckte att det gick bra.','Var var kungen när provet gjordes? Fick han veta något?'],['Provet hade visat att skeppet låg stadigt i vattnet.','Varför måste provet avbrytas?']],
    ['Vad ville kungen, och var var han?','Läs vad Klas Fleming önskade och vad han inte gjorde.'],
    'Kungen väntade på skeppet och var långt borta. Fleming såg att skeppet var ostadigt men skrev inget om det. Det betyder inte att de var dumma. Det kunde vara farligt att säga emot en kung.', SOMMAR),
  V('Kungen ville ha tunga kanoner på två däck, alltså våningar, ovanför varandra. Vilken följd fick det för skeppet?', 'Mer av vikten hamnade högt upp.',
    [['Mer av vikten hamnade i botten.','Var stod kanonerna: under vattnet eller högre upp?'],['Skeppet blev lägre och bredare.','Vad behövs när en våning till ska få plats?']],
    ['Var i skeppet stod kanonerna?','Tänk på en ryggsäck där allt tungt ligger högst upp. Hur känns det att luta sig?'],
    'Kanonerna var mycket tunga. Med två däck hamnade mycket av vikten högt över vattnet. Då blev skeppet ostadigt.'),
  V('På 1620-talet fanns inget sätt att räkna ut i förväg om ett skepp låg stadigt. Byggmästaren använde mått från skepp som han kände till. När blev det ett problem?', 'När skeppet skulle bli större än de han var van vid',
    [['När skeppet skulle bli precis som de han var van vid','Fungerar gamla mått om man bygger samma sak igen?'],['När skeppet skulle byggas av trä och inte av järn','Var de tidigare skeppen också av trä?']],
    ['I vilket läge hjälper gammal erfarenhet mest? Och minst?','Tänk dig ett recept på fyra bullar. Vad händer om du ska baka något du aldrig har gjort?'],
    'Erfarenhet fungerar bra när man bygger något man känner till. Vasa var högre och hade fler tunga kanoner än skeppen före. Då räckte inte de gamla måtten.'),
  V('Länge trodde forskare att ett av skeletten på Vasa var en man. År 2023 visade en DNA-undersökning att det var en kvinna. DNA är ett ämne i kroppens celler. Vad visar det om historia?', 'Ny teknik kan ändra det vi trodde att vi visste.',
    [['Ny teknik visar att gamla fynd inte går att lita på.','Fyndet är detsamma. Vad är det som har ändrats?'],['Ny teknik behövs inte om forskarna är noggranna.','Forskarna var noggranna även förr. Vad kunde de inte undersöka då?']],
    ['Vad är nytt: skelettet eller sättet att undersöka det?','Tänk på vad forskarna visste före och efter 2023.'],
    'Skelettet är samma som förut. Men med DNA kan man få svar som inte gick att få tidigare. Historien kan alltså behöva skrivas om.'),
  V('I tunnor på Vasa låg ben från kor, grisar och fiskar. Vilken fråga kan benen hjälpa oss att svara på?', 'Vad man tänkte äta ombord',
    [['Hur man tyckte att maten smakade','Kan ett ben berätta vad någon tyckte?'],['Vem som lagade maten ombord','Kan ett ben berätta vem som stod i köket? Vad visar det i stället?']],
    ['Varför ligger det djurben i en tunna på ett skepp?','Skilj på vad man kan se och vad man bara kan gissa.'],
    'Benen visar vilken mat som fanns med. Vad människorna tyckte om den kan benen inte berätta. En källa svarar bara på vissa frågor.'),
  O('Vasa låg på 32 meters djup. Ordna det som hände när skeppet hittades och bärgades, alltså togs upp.', ['Kablar dras under skeppet.','Skeppet lyfts över vattenytan.','En bit svart trä följer med upp från botten.','Dykare gräver tunnlar i leran.'], 'CDAB',
    ['Hur kunde man veta att det låg ett skepp där?','Vad behövs innan man kan dra kablar under något som ligger i lera?'],
    'År 1956 fick Anders Franzén upp en bit svart ek (C). Sedan grävde dykare tunnlar (D) och drog kablar genom dem (A). Den 24 april 1961 kom skeppet upp (B).', 'Hur får man en kabel under ett skepp som ligger i lera?'),
  V('På 1660-talet lyckades dykare ta upp de flesta av Vasas kanoner. Resten av skeppet fick ligga kvar. Vilket är det troligaste skälet?', 'Kanonerna var dyra och kunde användas igen.',
    [['Kanonerna var det enda som hade ruttnat.','Kan metall ruttna? Vad kan man göra med en kanon som är hel?'],['Kanonerna gjorde vattnet i hamnen giftigt.','Tänkte man så på 1600-talet? Vad var kanonerna av brons värda?']],
    ['Vad hade man mest nytta av på 1600-talet?','Jämför ett trasigt träskepp med kanoner av brons, en dyr metall.'],
    'Kanonerna var gjorda av brons och kostade mycket. De gick att använda eller sälja. Dykarna satt i en klocka av metall med luft i. Det var ett farligt arbete.'),
  N('Vasa låg först på 32 meters djup. År 1959 flyttades skeppet i flera små lyft till en plats där det var 17 meter djupt. Hur många meter högre upp låg skeppet då?', 15,
    [[49,'Du har lagt ihop talen. Kom skeppet högre upp eller längre ner?'],[17,'Så djupt låg skeppet efteråt. Hur mycket är det från 32?']],
    ['Var det mer eller mindre djupt på den nya platsen?','Hur stor är skillnaden mellan de två djupen?'],
    '32 − 17 = 15 meter. På den nya platsen var det enklare för dykarna att laga skeppet före det sista lyftet.'),
  V('Vilken mening binder ihop orsak och följd på rätt sätt?', 'Skeppet var tungt högt upp. Därför reste det sig inte igen.',
    [['Skeppet reste sig inte igen. Därför var det tungt högt upp.','Vad kom först: vikten eller att skeppet välte?'],['Skeppet var tungt högt upp. Trots det reste det sig inte igen.','Ordet trots används när något går emot det man väntar sig. Är det så här?']],
    ['Vad fanns redan när skeppet lämnade kajen?','Ordet därför kommer efter orsaken och före följden. Pröva det på varje mening.'],
    'Orsaken var att skeppet var tungt högt upp. Följden var att det inte reste sig. Ordet därför visar åt vilket håll det går.')
];
const S3 = [
  V('Två skepp möter samma vindby. Det ena lutar men reser sig igen. Det andra välter och sjunker. Vad visar det?', 'Vinden räcker inte ensam som förklaring.',
    [['Vinden spelade ingen roll för något av skeppen.','Hade det andra skeppet sjunkit just då utan vind?'],['Vinden är alltid den viktigaste orsaken.','Båda fick samma vind. Varför gick det olika?']],
    ['Vad var lika för de två skeppen, och vad måste ha varit olika?','Om samma vind ger olika resultat, var ska man då leta efter mer av svaret?'],
    'Vinden var lika. Då måste skillnaden finnas i skeppen, till exempel hur stadiga de var. Så är det med Vasa också: vindbyn var en orsak, men inte den enda.'),
  V('Läs texten. Tänk dig att kungen hade varit i Stockholm och sett provet. Vilken orsak hade då kanske försvunnit?', 'Att ingen vågade stoppa resan',
    [['Att skeppet var tungt högt upp','Skeppet var redan byggt. Vad kunde kungen ändra på den dagen?'],['Att det kom en vindby i augusti','Kan en kung bestämma över vinden? Vad kan han bestämma över?']],
    ['Vad kan en person ändra genom ett beslut?','Pröva varje orsak: hade den funnits kvar även om kungen hade sett provet?'],
    'Skeppet hade varit lika ostadigt, och vinden hade blåst ändå. Men kungen kunde ha bestämt att resan skulle vänta. Vi kan inte veta säkert, men frågan hjälper oss att se vad varje orsak betydde.', SOMMAR),
  V('Efter olyckan skrevs tre brev. Enligt dem dog ungefär 30, 40 eller 50 människor. Hur bör en lärobok skriva?', 'Troligen omkring 30, men källorna säger olika.',
    [['Exakt 40, för det ligger mitt emellan de andra.','Blir en gissning säkrare för att den ligger i mitten?'],['Inget alls, för osäkra tal får man inte skriva om.','Kan man skriva om något osäkert på ett ärligt sätt? Hur?']],
    ['Hur visar man läsaren att ett tal är osäkert?','Leta efter ord som visar att man inte vet säkert.'],
    'Vasamuseet skriver att omkring 30 dog. Eftersom källorna säger olika bör man visa att talet är osäkert. Ord som troligen och omkring gör det.'),
  V('Många forskare menar att skeppets kropp var fel byggd. En annan forskare menar att barlasten var för liten. Alla har undersökt samma skepp. Hur kan de komma fram till olika svar?', 'De tolkar samma fynd på olika sätt.',
    [['En av dem måste ha hittat på sina svar.','Kan två noggranna personer tycka olika om vad som var viktigast?'],['De har aldrig läst vad de andra skriver.','Forskare brukar läsa varandra. Vad är det de är oense om: fakta eller betydelse?']],
    ['Är de oense om vad som finns på skeppet eller om vad det betyder?','Tänk på en händelse med flera orsaker. Kan man tycka olika om vilken som var viktigast?'],
    'Fynden är desamma. Men man kan väga orsakerna olika. Så arbetar historiker: de jämför förklaringar och ändrar sig när det kommer nya bevis.'),
  V('Nils säger: ”De som byggde Vasa kunde inte bygga skepp.” Vilken uppgift talar tydligast emot det?', 'Samma varv byggde andra skepp som seglade i många år.',
    [['Samma varv hade ungefär trehundra personer som arbetade där.','Visar antalet arbetare att de var skickliga?'],['Samma varv låg nära slottet mitt i Stockholm vid vattnet.','Visar platsen något om hur bra de byggde?']],
    ['Vad behöver man visa för att gå emot Nils?','Leta efter en uppgift om hur det gick för något annat som de byggde.'],
    'Att andra skepp från varvet fungerade visar att de var skickliga. Vasa var något nytt och ovanligt högt. Det är orättvist att kalla dem okunniga för det vi vet i dag.'),
  O('Ordna orsakerna från den som ligger längst bakåt i tiden till den som kom sist.', ['Kanoner ställs på två däck ovanför varandra.','Sverige är i krig, och kungen vill ha starka skepp.','En vindby får skeppet att luta.','Skeppet blir tungt högt upp.'], 'BADC',
    ['Varför ville kungen ha ett så starkt skepp?','Börja med det som gäller hela landet. Sluta med det som hände på några sekunder.'],
    'Kriget gjorde att kungen ville ha starka skepp (B). Därför fick skeppet kanoner på två däck (A). Då blev det tungt högt upp (D). Till sist kom vindbyn (C).', 'Vad måste ha hänt innan någon bestämde hur många kanoner skeppet skulle ha?'),
  V('Förhören om Vasa leddes av män som arbetade för kungen. Kungen hade själv godkänt skeppets mått. Vad bör man tänka på när man läser papperen från förhören?', 'Det kan ha varit farligt att säga att kungen hade gjort fel.',
    [['Det var säkert kungen själv som svarade på alla frågor.','Var kungen i Stockholm då? Vilka fick svara?'],['Det som står i gamla papper är alltid skrivet långt senare.','Papperen skrevs när förhören hölls. Vad kan ändå göra att någon inte berättar allt?']],
    ['Vem bestämde över dem som ställde frågorna?','Tänk dig att du måste svara inför någon som arbetar för den du vill klaga på.'],
    'Ingen dömdes. En förklaring kan vara att skulden kunde ha hamnat hos kungen. Papperen är viktiga källor, men de visar kanske inte allt som folk tänkte.'),
  N('Hela Vasa vägde ungefär 1 200 ton den dagen det seglade. Barlasten i botten vägde ungefär 120 ton. Hur många procent av vikten var barlast?', 10,
    [[1080,'Du har dragit bort. Hur stor del av 1 200 är 120?'],[12,'Hur mycket är 1 procent av 1 200? Hur många sådana delar går det på 120?'],[1,'En procent av 1 200 är 12. Hur många sådana delar behövs för 120?'],[100,'Hundra procent är hela skeppet. Hur stor del är barlasten?']],
    ['Hur mycket är en tiondel av 1 200?','Hur skriver man en tiondel i procent?'],
    '120 är en tiondel av 1 200. En tiondel är 10 procent. Det räckte inte för ett skepp som var så tungt högt upp.'),
  V('Många skepp seglade i trettio år och höggs sedan upp till ved. Vasa sjönk på sin första resa. Ändå vet vi mer om vardagen på Vasa. Hur kan det komma sig?', 'Sakerna blev kvar ombord när skeppet sjönk.',
    [['Sakerna ombord på Vasa var gjorda av guld.','Vad hittade man: nålar, spel och träskedar. Är det guld?'],['Skeppet hade fler resor att berätta om än andra.','Hur många resor gjorde Vasa?']],
    ['Vad gör man med sakerna när ett gammalt skepp ska huggas upp?','Tänk dig ett rum som låses en dag och öppnas efter 300 år. Vad finns där?'],
    'När ett gammalt skepp höggs upp tog man med sig sakerna. På Vasa blev kläder, spel och skedar kvar från en enda dag. Olyckan blev alltså en viktig källa.')
];

/* ---------- Östersjöväldet (historia-ak6-ostersjovaldet) ---------- */
const JAAN = TEXT('Ett brev från en by i Estland (skrivet för övningen)',
  'Käre bror! I höstas gick krigets soldater genom vår by. Först kom de ryska och sedan de svenska. Alla var hungriga, och alla tog säd. Nu har vi inget att så i vår. Kon är borta, och mor är sjuk. Prästen säger att det snart blir fred, men det sa han förra året också. /Jaan');

const H1 = [
  V('Vad menas med att Sverige var en stormakt på 1600-talet?', 'Landet hade stor makt vid Östersjön',
    [['Landet hade flest invånare i hela Europa','Hur många bodde i Sverige jämfört med större länder?'],['Landet hade aldrig några krig','Hur fick Sverige land på andra sidan havet?']],
    ['Vilka två ord är stormakt byggt av?','Dela ordet: stor och makt. Tänk på vilka områden Sverige styrde över.'],
    'En stormakt är ett land med stor makt över andra länder och områden. Sverige styrde över stora delar av kusten runt Östersjön.'),
  V('Varför ville svenska kungar ha hamnstäder på andra sidan Östersjön?', 'Skeppen där gav tullpengar',
    [['Det var varmare där','Var det vädret som gjorde en kung mäktig?'],['Städerna saknade egna invånare','Kan en stad utan människor ha handel?']],
    ['Vad fick staten när köpmän förde varor genom en hamn?','Köpmännen betalade en avgift. Fundera på vad kungen kunde använda den till.'],
    'I hamnarna betalade köpmän tull. Pengarna kunde kungen använda till armén.'),
  T('År 1645 blev en stor ö i Östersjön svensk. Där ligger staden Visby. Vad heter ön?', 'Gotland', ['gotland','ön gotland'],
    [['Öland','Den ligger nära fastlandet och var redan svensk. På vilken ö ligger Visby?'],['Bornholm','Den ön är dansk i dag. På vilken ö ligger Visby?']],
    ['Vilken av Sveriges öar är störst?','Visby har en gammal ringmur. Ön ligger öster om Öland.'],
    'Ön heter Gotland. Den hörde till Danmark före freden 1645.', 'Titta på en karta över Östersjön. På vilken ö ligger Visby?'),
  O('Ordna händelserna. Börja med det som hände först.', ['Sverige har land på nästan alla sidor av Östersjön','Flera grannländer anfaller tillsammans','Sverige tar över norra Estland','Sverige lämnar ifrån sig områdena i öster'], 'CABD',
    ['Vad måste hända innan Sverige kan ha land på andra sidan havet?','Tänk så här: riket börjar växa, är som störst, blir anfallet och krymper.'],
    'Först tar Sverige över norra Estland (C). Sedan växer riket runt Östersjön (A). Grannländerna anfaller tillsammans (B), och till slut förlorar Sverige områdena i öster (D).', 'Fundera på när riket var litet, när det var stort och när det blev mindre igen.'),
  V('Skåne blev svenskt år 1658. Vilket land hörde Skåne till före det?', 'Danmark',
    [['Polen','Polen ligger söder om havet. Vilket land ligger bara några kilometer från Skåne?'],['Ryssland','Ryssland ligger långt i öster. Vilket land ligger närmast Skåne?']],
    ['Vilket land kan man se från Helsingborg?','Tänk på vilket land som ligger på andra sidan Öresund.'],
    'Skåne hörde till Danmark. Vid freden i Roskilde 1658 blev det svenskt.'),
  V('Staten skrev ut soldater i byarna. Vad betydde det?', 'Män togs ut till armén',
    [['Soldater fick lära sig skriva','Var det staten eller soldaterna som gjorde något här?'],['Soldater fick åka hem','Behövde kungen fler eller färre soldater till krigen?']],
    ['Vad behövde kungen många av när det var krig?','”Skriva ut” är ett gammalt uttryck. Det betyder att någon sätts upp på en lista och måste åka.'],
    'Staten bestämde vilka män i byn som måste bli soldater. De kunde oftast inte säga nej.'),
  V('En hungrig armé går genom en by i Halland. Vad händer troligast?', 'Byborna blir av med mat',
    [['Byborna får guld av soldaterna','Hade vanliga soldater mycket guld?'],['Byborna får en ny skola','Var arméer ute för att bygga skolor?']],
    ['Varifrån fick en armé sin mat på den tiden?','Ingen kunde bära med sig mat till tusentals soldater. Vem fick lämna ifrån sig sin?'],
    'Arméer tog ofta mat och djur från dem som bodde där de gick fram. Därför drabbades byar även när inget slag stod där.'),
  V('Vilket problem hade Sverige när hela det stora riket skulle försvaras?', 'Det bodde få människor där',
    [['Det saknade kust','Vilket hav låg mitt i riket?'],['Det saknades skog till skepp','Var Sverige ett land med mycket eller lite skog?']],
    ['Vad behövs det många av för att vakta långa gränser?','Jämför hur stort riket var med hur många soldater ett litet folk kan skicka.'],
    'Riket var stort, men Sverige och Finland hade ganska få invånare. Därför var det ont om soldater när flera fiender kom.'),
  N('Stormaktstiden brukar räknas från år 1611 till år 1721. Hur många år är det?', 110, [[90,'Räkna i steg. Hur långt är det från 1611 till 1711?'],[100,'Då kommer du till år 1711. Hur många år är det kvar till 1721?']],
    ['Hur många år är det från 1611 till 1711?','Räkna först till 1711. Lägg sedan till åren fram till 1721.'],
    'Från 1611 till 1711 är det 100 år. Från 1711 till 1721 är det 10 år till. Det blir 110 år.')
];

const H2 = [
  V('En bonde i Blekinge hade dansk kung år 1657 och svensk kung år 1659. Bonden bodde kvar på samma gård. Vad hade hänt?', 'Gränsen hade flyttats',
    [['Bonden hade bytt land','Bonden bodde kvar på gården. Vem bestämde vilket land den hörde till?'],['Kungen hade köpt bondens gård','Räcker det att köpa en gård för att byta land?']],
    ['Vad kan ändras på en karta efter ett krig?','Tänk på vad kungarna bestämde i ett fredsavtal.'],
    'I freden 1658 lämnade Danmark ifrån sig bland annat Blekinge. Bonden bodde kvar, men gränsen hade flyttats.'),
  V('År 1648 fick Sverige hamnar vid den tyska kusten. En köpman i en av städerna fortsatte att sälja säd. Vad blev annorlunda?', 'Tullen gick till Sverige',
    [['All handel blev förbjuden','Skulle kungen tjäna på att stoppa handeln?'],['Alla bytte språk','Kan en hel stad byta språk på en gång?']],
    ['Vad tjänade Sverige på att ha en hamn?','Handeln fortsatte. Fundera på vem som fick avgiften.'],
    'Handeln fortsatte, men nu fick den svenska staten avgifterna från hamnen.'),
  V('Före 1645 ägde Danmark land på båda sidor om Öresund. Varför oroade det den svenska kungen?', 'Danmark kunde stoppa skepp',
    [['Danmark kunde torka ut sundet','Går det att ta bort vattnet i ett sund?'],['Danmark kunde sälja mer fisk','Var det fisken eller vägen ut till Nordsjön som var viktigast?']],
    ['Vilken väg måste skepp från Stockholm ta för att nå Nordsjön?','Sundet är smalt. Tänk på vad den som har kanoner på båda sidor kan göra.'],
    'Genom Öresund gick vägen till Nordsjön. Danmark kunde ta betalt eller stoppa skepp där. Därför ville Sverige försvaga Danmark.'),
  V('Läs brevet. Vad vill Jaan framför allt berätta?', 'Båda arméerna skadade byn',
    [['De svenska soldaterna räddade byn','Vad gjorde de svenska soldaterna med säden?'],['Kriget är äntligen slut','Litar Jaan på det prästen säger om freden?']],
    ['Vilka tog säden enligt brevet?','Läs meningarna om soldaterna en gång till. Är det skillnad på vad de gör?'],
    'Både de ryska och de svenska soldaterna tog säd. För byn spelade det ingen roll vilken armé som kom.', JAAN),
  T('Efter 1658 slogs en del bönder i Skåne mot de svenska soldaterna. De gömde sig ofta i skogen. Vad kallades de?', 'snapphanar', ['snapphane','snapphanarna','snapphannar'],
    [['karoliner','Det var Karl XI:s och Karl XII:s egna soldater. Vad kallades de som slogs mot dem?'],['vikingar','De levde flera hundra år tidigare. Vad kallades bönderna i skogen?']],
    ['Vilket ord i förklaringen handlar om människor i Skåne?','Ordet börjar på snapp.'],
    'De kallades snapphanar. Svenskarna såg dem som rövare, men en del skåningar såg dem som hjälpare.', 'Leta i förklaringen efter ordet för bönder som slogs mot svenskarna.'),
  V('Vilken mening beskriver en följd av krigen och inte en orsak till dem?', 'Många gårdar saknade män.',
    [['Kungen ville ha fler hamnar.','Kom den önskan före eller efter krigen?'],['Danmark sågs som ett hot.','Var det något som startade krig, eller något som blev kvar efteråt?']],
    ['Vad kom före krigen, och vad kom efter?','Pröva med orden ”därför blev det så att …” framför varje mening.'],
    'Att gårdar saknade män är något som blev så när krigen pågick. De andra två är skäl till att krigen började.'),
  O('Krigen kunde ge pengar till nya krig. Ordna stegen.', ['Armén får lön och vapen','Sverige tar en hamnstad','Köpmännen betalar tull till Sverige','Armén tar ännu ett område'], 'BCAD',
    ['Vad måste Sverige ha innan tullen kan komma in?','Börja med hamnstaden. Följ sedan pengarna.'],
    'Sverige tar en hamnstad (B). Köpmännen betalar tull (C). Pengarna går till armén (A), som tar ännu ett område (D).', 'Följ pengarna. Var kommer de ifrån, och vart går de?'),
  V('I Falun bröts mycket koppar på 1600-talet. Hur hjälpte det Sverige att bli en stormakt?', 'Kopparn såldes utomlands',
    [['Kopparn lockade hit fler turister','Reste vanligt folk som turister på 1600-talet?'],['Kopparn blev mat','Går det att äta metall? Vad kan man få i utbyte för den?']],
    ['Vad behövde kungen för att betala krigen?','Andra länder ville ha koppar till kanoner, mynt och tak. Vad fick Sverige i utbyte?'],
    'Koppar var värdefullt. Sverige sålde den till andra länder, och inkomsterna hjälpte till att betala krigen.'),
  V('År 1700 vann den svenska armén vid Narva mot en större rysk armé. Ändå förlorade Sverige kriget 21 år senare. Vad visar det?', 'Ett vunnet slag räcker inte',
    [['Slaget vid Narva har aldrig ägt rum','Kan ett land vinna ett slag och ändå förlora kriget?'],['Ryssland gav upp direkt','Vem vann kriget till slut?']],
    ['Vad kan hända under 21 år av krig?','Tänk på pengar, soldater och hur många fiender Sverige hade.'],
    'Ryssland byggde upp en ny armé, och Sverige hade flera fiender samtidigt. Ett långt krig avgörs inte av ett enda slag.')
];

const H3 = [
  V('En bok kallar 1600-talet ”Sveriges stolta tid”. En annan kallar det ”krigens och hungerns tid”. Hur kan båda handla om samma sak?', 'De ser det från olika håll',
    [['En av dem måste ljuga','Kan två personer beskriva samma händelse olika utan att ljuga?'],['De handlar om två olika länder','Står det att böckerna handlar om olika länder?']],
    ['Vems liv tror du att varje bok berättar om?','Jämför hur en adelsman och en soldats familj kunde ha beskrivit tiden.'],
    'Den ena boken tänker på rikets makt och den andra på vanliga människors liv. Författare väljer perspektiv, och det syns i orden.'),
  V('Du vill veta hur livegna bönder i Estland hade det omkring 1680. Vilken källa ger bäst hjälp?', 'Ett klagobrev från bönder',
    [['En målning av kungen i Stockholm','Visar målningen något om livet i en estnisk by?'],['En lista över skepp','Säger en sådan lista något om bönder i Estland?']],
    ['Vem har varit med om det du vill veta något om?','Pröva varje källa: vem har gjort den, och vad handlar den om?'],
    'Ett klagobrev berättar om det bönderna själva tyckte var fel. Men också det måste granskas: de som klagar tar mest upp det som är dåligt.'),
  V('År 1658 fick Sverige Trondheims län. Två år senare lämnades det tillbaka. Vilken slutsats kan du dra?', 'Riket var störst en kort tid',
    [['Freden 1658 har aldrig funnits','Kan ett avtal finnas även om det ändras senare?'],['Norge hörde då till Finland','Vilket land hörde Norge ihop med på 1600-talet?']],
    ['Hur länge hade Sverige kvar området?','Tänk på hur kartan såg ut 1658 och hur den såg ut 1660.'],
    'Sverige hade som mest land 1658, men bara i två år. Gränserna på en karta gäller alltid en viss tid.'),
  V('År 1721 fick bönderna i Estland en ny härskare. Godsherrarna behöll sin makt och sina gamla lagar. Vad betydde det för de livegna bönderna?', 'Deras vardag var nästan lika',
    [['De blev fria direkt','Vem bestämde över böndernas arbete, både före och efter?'],['De fick flytta dit de ville','Fick livegna flytta vart de ville?']],
    ['Vem bestämde mest över en livegen bondes dag?','Jämför före och efter: vad är nytt, och vad är kvar?'],
    'De livegna lydde under godsherren, och godsherren hade kvar sin makt. En ny härskare långt borta ändrade därför inte så mycket i vardagen.'),
  V('Tullen från hamnarna gjorde Sverige rikare. Samtidigt ville grannländerna ha tillbaka hamnarna. Vad visar det?', 'En fördel kan ge fiender',
    [['Tullen var bra för alla länder','Var grannländerna nöjda med att Sverige fick pengarna?'],['Hamnarna var utan värde','Skulle någon vilja ha tillbaka något utan värde?']],
    ['Vem tjänade på hamnarna, och vem förlorade?','Samma sak kan vara en orsak till att riket växte och till att det föll. Hur?'],
    'Hamnarna gav Sverige pengar och makt, men de gav också grannarna ett skäl att gå ihop mot Sverige.'),
  O('Ordna händelserna utan att titta på årtal. Börja med den första.', ['Sverige förlorar slaget vid Poltava','Skåne blir svenskt','Freden i Nystad','Tre länder anfaller Sverige samtidigt'], 'BDAC',
    ['Vilken händelse hör till tiden när riket växte?','Tre av händelserna hör till det sista stora kriget. Hur börjar och slutar ett krig?'],
    'Skåne blir svenskt 1658 (B). År 1700 anfaller tre länder (D). Slaget vid Poltava förloras 1709 (A), och freden i Nystad kommer 1721 (C).', 'Leta först upp händelsen där Sverige vinner land. De andra hör till samma krig.'),
  T('Efter freden 1721 var Sverige inte längre den starkaste makten vid Östersjön. Tsar Peter hade byggt en ny huvudstad vid kusten: Sankt Petersburg. Vilket land hade blivit den nya stormakten?', 'Ryssland', ['ryssland','det var ryssland','kejsardömet ryssland'],
    [['Polen','Var hade man en tsar?'],['Danmark','I vilket land ligger Sankt Petersburg?'],['Tyskland','I vilket land ligger Sankt Petersburg?']],
    ['I vilket land ligger Sankt Petersburg?','Tsar var titeln på härskaren i det landet.'],
    'Ryssland tog över Estland, Livland och Ingermanland och blev den nya stormakten vid Östersjön.', 'Två ledtrådar finns i frågan: titeln tsar och staden Sankt Petersburg.'),
  V('Hugo säger: ”Under stormaktstiden fick alla i Sverige det bättre.” Vilket exempel visar tydligast att det inte stämmer?', 'Bönder fick höjd skatt',
    [['Adeln lät bygga stora slott','Hade de som byggde slott fått det bättre eller sämre?'],['Köpmän sålde mer järn','Är det ett exempel på någon som fick det sämre?']],
    ['Vilket exempel handlar om någon som fick det sämre?','Leta efter en grupp som betalade för krigen utan att tjäna på dem.'],
    'Krigen kostade mycket, och bönderna fick betala med skatt och med sina söner. Adel och en del köpmän kunde däremot bli rikare.'),
  V('Tänk dig att Danmark, Polen och Ryssland hade gått ihop mot Sverige redan på 1620-talet. Vad är rimligast att tro?', 'Riket hade nog vuxit mindre',
    [['Riket hade vuxit precis lika mycket','Vad hände år 1700, när flera länder verkligen gick ihop?'],['Riket hade blivit störst','Blir det enklare att vinna land med fler fiender?']],
    ['Vad hjälpte Sverige under första halvan av 1600-talet?','Grannarna hade andra krig att tänka på då. Fundera på vad som hade hänt om de inte haft det.'],
    'Sverige kunde ofta möta en fiende i taget. När flera länder gick ihop år 1700 slutade det med förlust. Ingen kan veta säkert, men det är en rimlig slutsats.')
];

omrade({ arskurs:'6', amne:'historia', omrade:'stormaktstiden', namn:'Stormaktstiden',
  vadKanDu:[
    { del:'historia-ak6-vasa', spar:1, uppgift:S1[0] },
    { del:'historia-ak6-vasa', spar:1, uppgift:S1[4] },
    { del:'historia-ak6-ostersjovaldet', spar:1, uppgift:H1[1] },
    { del:'historia-ak6-vasa', spar:2, uppgift:S2[1] },
    { del:'historia-ak6-vasa', spar:2, uppgift:S2[3] },
    { del:'historia-ak6-ostersjovaldet', spar:2, uppgift:H2[5] },
    { del:'historia-ak6-vasa', spar:3, uppgift:S3[0] },
    { del:'historia-ak6-ostersjovaldet', spar:3, uppgift:H3[3] }
  ],
  delar:{
    'historia-ak6-vasa':{
      titel:'Varför sjönk Vasa?',
      forklaring:[
        'På 1600-talet var Sverige ett mäktigt land som ofta var i krig. Tiden kallas [[stormaktstiden]]. Kung Gustav II Adolf lät bygga stora krigsskepp. Ett av dem hette Vasa. Det sjönk i Stockholm den 10 augusti 1628, på sin första resa.',
        'En händelse har nästan alltid flera orsaker. En [[direkt orsak]] är det som hände just då, till exempel en [[vindby]]. En [[bakomliggande orsak]] fanns redan innan, till exempel att skeppet var tungt högt upp och hade för lite [[barlast]]. En [[konsekvens]] är det som händer efteråt.',
        'Vi vet mycket om Vasa från två sorters [[källor|källa]]: papper från [[förhören|förhör]] och själva skeppet. [[Källkritik]] betyder att man frågar vem som har berättat, när och varför.',
        'Flera av dem som var ombord dog. Ingen vet säkert hur många. År 1961 [[bärgades|bärga]] skeppet. Kläder, spel och skedar berättar i dag om vanliga människors liv.'
      ],
      exempel:{ titel:'Exempel: varför stängdes Sandras dator av mitt i filmen?', steg:[
        'Direkt orsak, det som hände just då: Någon drog ut sladden.',
        'Bakomliggande orsak, det som fanns redan innan: Batteriet var gammalt och höll ingen ström.',
        'Jag prövar: Hade filmen fortsatt med ett bra batteri? Ja, troligen.',
        'Slutsats: Sladden räcker inte som förklaring. Båda orsakerna behövs.'
      ] },
      ord:{
        'stormaktstiden':'Tiden 1611–1721, när Sverige var ett av de mäktigaste länderna i norra Europa.',
        'direkt orsak':'Det som hände just då och satte i gång händelsen.',
        'bakomliggande orsak':'Något som fanns redan innan och gjorde att händelsen kunde ske.',
        'konsekvens':'En följd, alltså något som händer efteråt.',
        'barlast':'Tung last längst ner i ett skepp. Den håller skeppet stadigt.',
        'vindby':'En plötslig och stark vind.',
        'däck':'En våning på ett skepp.',
        'källa':'Något som ger oss kunskap om det som har hänt, till exempel ett brev eller ett föremål.',
        'källkritik':'Att fundera på om man kan lita på en källa.',
        'förhör':'När någon måste svara på frågor om vad som har hänt.',
        'bärga':'Att ta upp ett skepp eller något annat från botten.',
        'fynd':'Något som någon har hittat, till exempel en arkeolog.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Förklara varför Vasa sjönk. Ta med minst en direkt orsak och minst två bakomliggande orsaker. Skriv också vilken orsak du tycker förklarar mest och varför. Skriv 6–10 meningar.',
        checklista:['Jag har med en direkt orsak.','Jag har med minst två bakomliggande orsaker.','Jag förklarar vilken orsak som betyder mest och varför.','Jag har skrivit 6–10 meningar.'],
        exempel:'När Vasa seglade ut kom en vindby. Men skeppet hade problem redan innan, för …',
        modell:{
          1:'Vasa sjönk när en vindby fick skeppet att luta. Vatten rann in genom luckorna. Men skeppet var ostadigt redan innan. Det var tungt högt upp, och det hade för lite barlast. Jag tycker att vikten högt upp förklarar mest. Andra skepp klarade ju vinden.',
          2:'Den direkta orsaken var en vindby som fick Vasa att luta. Då rann vatten in genom de öppna luckorna. Men det fanns också bakomliggande orsaker. Skeppet hade tunga kanoner på två däck och för lite barlast i botten. Dessutom hade kungen bråttom, så ingen stoppade resan. Jag tycker att tyngden högt upp förklarar mest. Ett stadigt skepp hade rest sig igen.',
          3:'När Vasa sjönk 1628 var den direkta orsaken en vindby. Skeppet lutade, och vattnet forsade in genom de öppna luckorna. Men en vindby räcker inte som förklaring, för andra skepp klarade sådan vind. En bakomliggande orsak var att kanonerna på två däck gjorde skeppet tungt högt upp. En annan var att ingen kunde räkna ut i förväg om ett skepp var stadigt. En tredje var att kungen hade bråttom och att ingen vågade stoppa resan efter provet. Jag tycker att skeppets vikt förklarar mest, för utan den hade vinden inte räckt. Men om någon hade lyssnat på provet hade olyckan kanske ändå inte hänt.'
        }
      }
    },
    'historia-ak6-ostersjovaldet':{
      titel:'Östersjöväldet',
      forklaring:[
        'På 1600-talet var Sverige en [[stormakt]]. Finland hörde redan till riket. Mellan 1561 och 1658 [[erövrade|erövra]] Sverige bland annat Estland, Livland, Ingermanland, Jämtland, Gotland och Skåne.',
        'Det fanns flera orsaker. Kungarna ville ha [[tull]] från rika hamnar, och de var rädda för att bli omringade av Danmark. De [[skrev ut|skriva ut]] bönder till soldater och sålde koppar och järn. Grannländerna var ofta upptagna av andra krig.',
        'År 1700 anföll Danmark, Sachsen-Polen och Ryssland samtidigt. Sverige hade få invånare och ont om pengar. Armén förlorade vid Poltava 1709, och i [[fredsavtalet|fredsavtal]] 1721 fick Ryssland områdena i öster.',
        'Människor runt havet fick betala för krigen. Söner dog, arméer tog mat och skatterna höjdes. Många bönder i Estland och Livland var [[livegna|livegen]]. I Skåne slogs en del bönder mot svenskarna. De kallades [[snapphanar|snapphane]].'
      ],
      exempel:{ titel:'Exempel: orsak och följd', steg:[
        'Händelse: År 1645 lämnade Danmark ifrån sig Jämtland till Sverige.',
        'Orsak: Sverige hade anfallit Danmark och vunnit kriget.',
        'Följd: Jämtarna fick en svensk kung och svenska präster, fast de bodde kvar i samma byar.',
        'Pröva med orden: ”Sverige vann kriget. Därför blev Jämtland svenskt.” Då hör du vad som är orsak och vad som är följd.'
      ] },
      ord:{
        'stormakt':'Ett land med stor makt över andra länder.',
        'erövra':'Ta land från någon annan med våld.',
        'tull':'En avgift som staten tar när varor förs in eller ut.',
        'skriva ut':'När staten bestämmer vilka män som måste bli soldater.',
        'fredsavtal':'Ett papper där länder skriver hur kriget ska sluta.',
        'livegen':'En bonde som inte får flytta och måste arbeta åt en godsherre.',
        'snapphane':'En bonde i Skåne som slogs mot svenskarna på 1600-talet.',
        'godsherre':'En adelsman som äger mycket jord och bestämmer över bönderna där.',
        'tsar':'Titeln på härskaren i Ryssland förr i tiden.'
      },
      antal:8,
      spar:{ 1:H1, 2:H2, 3:H3 },
      skriv:{
        uppgift:'Klassen ska göra en utställning som heter ”Makt och människor runt Östersjön”. Du skriver texten till den första skylten.\n\nBerätta varför Sverige blev en stormakt, varför det tog slut och hur människor påverkades. Skriv 6–10 meningar.',
        checklista:['Jag har skrivit minst en orsak till att Sverige blev en stormakt.','Jag har skrivit minst en orsak till att det tog slut.','Jag har skrivit hur människor påverkades.','Jag har använt ordet därför eller orden för att.','Jag har skrivit 6–10 meningar.'],
        exempel:'På 1600-talet var Sverige en stormakt. Kungen ville …',
        modell:{
          1:'På 1600-talet var Sverige en stormakt. Kungen ville ha hamnar för att få pengar från tullen. Därför krigade Sverige mot grannländerna. År 1700 anföll flera länder samtidigt. Sverige förlorade kriget och många områden. Människor blev hungriga, för soldaterna tog deras mat.',
          2:'På 1600-talet styrde Sverige över stora delar av kusten runt Östersjön. Kungarna ville ha tull från hamnarna, och de var rädda för Danmark. Därför tog Sverige land från grannarna. År 1700 gick Danmark, Polen och Ryssland ihop. Sverige hade för få soldater och för lite pengar för att klara ett så långt krig. År 1721 förlorade Sverige områdena i öster. Krigen drabbade vanliga människor. Bönder i Sverige förlorade sina söner, och byar i Estland blev av med maten.',
          3:'Sverige blev en stormakt av flera skäl. Hamnarna gav tull, gruvorna gav koppar och järn, och grannländerna var upptagna av andra krig. Men det som gjorde riket stort gjorde det också sårbart. Grannarna ville ha tillbaka sina områden, och därför gick de ihop år 1700. Efter förlusten vid Poltava 1709 hade Sverige inte tillräckligt med soldater kvar. I freden 1721 tog Ryssland över Estland och Livland. För kungarna handlade det om makt, men för bönderna handlade det om att överleva. En livegen bonde i Estland fick arbeta åt samma godsherre vem som än styrde. En familj i Småland kunde förlora både far och son. Därför ska en skylt om stormaktstiden berätta om båda sidorna.'
        }
      }
    }
  }
});

})();
/* === SLUT: stormaktstiden === */

/* === OMRÅDE: folkokning-andrade-maktforhallanden-och-emigration-cirka-1800-1900 === */
/* Historia åk 6: Folkökning, ändrade maktförhållanden och emigration, cirka 1800–1900. Siffror: SCB och SO-rummet, lästa 2026-12-25, avrundade. Personer, avtal och brev är skrivna för övningen. */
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

/* Byns jord före och efter laga skifte. A, B och C är tre gårdar. */
const SKIFTE = (() => { const H = (x, y, t) => `<path d="M${x - 11} ${y}v-14l11 -10l11 10v14z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y - 2}" text-anchor="middle">${t}</text>`;
  const F = 'fill="none" stroke="currentColor" stroke-width="1.5"'; let s = '<text x="70" y="14" text-anchor="middle">Före</text><text x="230" y="14" text-anchor="middle">Efter</text>';
  ['A', 'B', 'C'].forEach((t, i) => { s += H(42 + i * 28, 48, t); });
  for (let i = 0; i < 9; i++) s += `<rect x="${7 + i * 14}" y="60" width="14" height="95" ${F}/><text x="${14 + i * 14}" y="112" text-anchor="middle">${'ABC'[i % 3]}</text>`;
  ['A', 'B', 'C'].forEach((t, i) => { s += `<rect x="${167 + i * 42}" y="60" width="42" height="95" ${F}/><text x="${188 + i * 42}" y="82" text-anchor="middle">${t}</text>${H(188 + i * 42, 145, t)}`; });
  return { figure:`<svg viewBox="0 0 300 162" role="img" aria-label="Två skisser av samma by. Före: tre hus, A, B och C, står tätt ihop. Jorden är delad i nio smala remsor i ordningen A, B, C, A, B, C, A, B, C. Efter: jorden är delad i tre breda bitar, A, B och C. På varje bit står ett hus.">${s}</svg>` }; })();
const BRITA = TEXT('Brita berättar för sitt barnbarn (skrivet för övningen)',
  'När jag var barn låg sju gårdar tätt ihop runt en gårdsplan. Vi hörde varandras tuppar. Alla sådde och skördade samma vecka, för åkerbitarna låg blandade. Den som ville prova något nytt fick vänta på de andra.',
  'Sedan kom lantmätaren, som mätte och delade om all jord. Fyra av gårdarna måste flytta. Husen togs ner stock för stock och byggdes upp långt bort. Far var nöjd. Nu hade vi en enda stor åker, och han kunde gräva diken och odla klöver till korna.',
  'Mor saknade grannarna. Förut gick hon bara över gårdsplanen när hon behövde hjälp. Värst blev det för gamla Stina i backstugan. Hon ägde ingen jord. Hennes ko hade betat på byns gemensamma mark. Nu ägde någon varje bit.');
const GBG = STAPLAR('Göteborg på 1800-talet', 'tusen invånare', 150, 50, [['år 1800', 13], ['år 1870', 56], ['år 1900', 131]]);

const BS1 = [
  V('Skisserna visar en by före och efter laga skifte. Då delades byns jord om. Vad blev annorlunda för gården A?', 'Jorden låg samlad på ett enda ställe.',
    [['Jorden låg utspridd på fler ställen än förut.','Räkna hur många bitar med A det finns före och efter. Blev de fler eller färre?'],['Huset låg närmare grannarnas hus än förut.','Titta på husen före och efter. Kom de närmare varandra?']],
    ['Hur många bitar jord har A före, och hur många efter?','Leta upp alla bitar med bokstaven A. Titta sedan var huset står.'],
    'Före skiftet hade A tre smala remsor på olika ställen. Efter skiftet hade A en enda bred bit. Huset flyttades dit.', SKIFTE),
  N('En smal remsa åker kallas teg. En bonde hade 12 tegar utspridda runt byn. Efter laga skifte hade bonden 3 större åkrar. Hur många färre bitar blev det att sköta?', 9,
    [[4,'Du har delat talen. Vad räknar man ut när man frågar hur många färre?'],[15,'Du har lagt ihop talen. Blev det fler eller färre bitar?']],
    ['Vill du veta skillnaden eller summan?','Börja med antalet före. Dra bort antalet efter.'],
    '12 − 3 = 9 färre. Bonden slapp gå mellan många små bitar och kunde arbeta längre på samma ställe.'),
  T('På 1800-talet fanns det många torpare, statare, pigor och drängar. De ägde ingen egen jord. Vilket ord används för en person som inte äger jord? Ordet börjar på obe.', 'obesutten', ['obesuttna','en obesutten','de obesuttna','obesuten','obesuttne'],
    [['jordlös','Det betyder nästan samma sak. Men vilket ord börjar på obe?'],['obetald','En piga fick ofta mat och lite lön. Vilket ord handlar om att inte äga jord?'],['fattig','Många var fattiga. Men vilket ord handlar just om jorden?']],
    ['Vad betyder o- i början av ett ord, som i olycklig?','En bonde som ägde sin gård kallades besutten. Vad blir det motsatta?'],
    'Den som inte ägde jord var obesutten. Den som ägde en gård att leva på kallades besutten.', 'Ordet är motsatsen till besutten. Hur gör man om ett ord till sin motsats?'),
  V('I början av 1800-talet dog färre små barn än förut. Fler blev vuxna. Vad blev en följd av det på landet?', 'Fler behövde jord och arbete.',
    [['Fler gårdar stod tomma.','Behövs det fler eller färre gårdar när fler blir vuxna?'],['Färre behövde mat och kläder.','Äter tio personer mer eller mindre än sex?']],
    ['Vad behöver en vuxen för att klara sig på landet?','Tänk på en gård med sex vuxna syskon. Kan alla ta över gården?'],
    'När fler blev vuxna behövde fler ett sätt att försörja sig. Jorden räckte inte till alla. En följd är det som händer efteråt.'),
  V('Smittkoppor var en farlig sjukdom. I början av 1800-talet började man vaccinera barn mot den. Hur påverkade det befolkningen, alltså alla som bodde i landet?', 'Den ökade, för fler barn överlevde.',
    [['Den ökade, för fler barn föddes i städerna.','Skyddar ett vaccin mot sjukdom, eller gör det att fler föds?'],['Den minskade, för fler barn blev sjuka.','Vad är ett vaccin till för?']],
    ['Vad gör ett vaccin?','Tänk på hur många som blir vuxna om en farlig sjukdom blir ovanlig.'],
    'Vaccinet skyddade mot smittkoppor. Då dog färre barn, och fler blev vuxna och fick egna barn. Så ökade befolkningen.'),
  O('Karl växer upp på en gård på 1850-talet. Ordna det som händer.', ['Karl blir dräng, alltså anställd på en annan gård.','Föräldrarna orkar inte längre sköta gården.','Efter flera år som dräng söker Karl arbete i en fabrik.','Äldsta syskonet tar över gården.'], 'BDAC',
    ['Varför byter gården ägare?','Tänk på vad som måste hända innan Karl behöver söka arbete någon annanstans.'],
    'Föräldrarna orkar inte mer (B). Ett syskon tar över gården (D). Karl blir dräng (A) och söker senare arbete i en fabrik (C).', 'Vad händer först: att gården byter ägare eller att Karl söker annat arbete?'),
  V('Diagrammet visar hur många som bodde i Göteborg. När växte staden mest?', 'Mellan 1870 och 1900',
    [['Mellan 1800 och 1870','Räkna ut ungefär hur mycket stapeln växer. Jämför med nästa steg. Vilket är störst?'],['Lika mycket hela tiden','Då skulle staplarna växa lika mycket varje gång. Gör de det?']],
    ['Hur mycket längre blir stapeln i varje steg?','Från 13 till 56 är ett steg. Från 56 till 131 är nästa. Vilket är störst?'],
    'Mellan 1800 och 1870 ökade staden med ungefär 43 000 invånare. Mellan 1870 och 1900 ökade den med ungefär 75 000. Det gick dessutom på kortare tid.', GBG),
  V('Läs avtalet. Vad betalar Olof med för att få bo på torpet?', 'Med sitt arbete',
    [['Med pengar varje månad','Leta efter ordet kronor. Finns det i avtalet?'],['Med hälften av skörden','Vem får behålla det som växer på torpets jord?']],
    ['Vad måste Olof göra varje vecka?','Läs den andra meningen i avtalet en gång till.'],
    'Olof arbetar tre dagar i veckan åt bonden. Sådana dagar kallades dagsverken. En torpare betalade ofta på det sättet.',
    TEXT('Avtal om ett torp (skrivet för övningen)', 'Olof får bo på torpet och odla den jord som hör till. För det ska Olof arbeta tre dagar i veckan på bondens åkrar. Det som växer på torpets jord är Olofs. Avtalet gäller ett år i taget.')),
  V('Prästen skrev upp alla som bodde i socknen, alltså området kring en kyrka. Han skrev också när någon flyttade. Hur kan böckerna hjälpa den som vill veta mer om 1800-talet?', 'De visar hur människor flyttade mellan gårdar.',
    [['De visar vad människor tyckte om sitt arbete.','Vad skrev prästen upp? Kunde han veta det?'],['De visar hur gårdarna såg ut på insidan.','Vad skrev prästen upp: människor eller rum?']],
    ['Vad skrev prästen upp?','Tänk dig en piga som byter gård varje år. Vad kan man se i böckerna?'],
    'I böckerna kan man följa en person från gård till gård. De finns kvar i arkiv, alltså på platser där gamla papper sparas.')
];
const BS2 = [
  V('Läs vad Brita berättar. Vad förlorade familjen på skiftet, fast det också gav fördelar?', 'Den nära kontakten med grannarna',
    [['Möjligheten att själva välja vad de odlar','Läs om klövern. Fick de mer eller mindre att bestämma?'],['Den stora åkern där allt låg samlat','Var det före eller efter skiftet som de hade en stor åker?']],
    ['Vad säger texten om mor?','Jämför hur husen låg före och efter.'],
    'Far fick en samlad åker och kunde bestämma själv. Men när gårdarna flyttades blev det långt till grannarna. En förändring kan vara bra på ett sätt och sämre på ett annat.', BRITA),
  V('Efter laga skifte blev skördarna ofta större. Vad är en viktig orsak?', 'Bonden kunde prova nya sätt utan att vänta på andra.',
    [['Bonden fick en större gård eftersom byn fick mer jord.','Växte byns jord, eller delades den om?'],['Bonden behövde inte längre så och skörda själv.','Vem gjorde arbetet på åkern efter skiftet?']],
    ['Vad måste bönderna göra samtidigt när allas remsor låg blandade?','Tänk dig att alla i en grupp måste göra samma sak samtidigt. Hur går det för den som har en ny idé?'],
    'När jorden låg samlad kunde varje bonde bestämma själv. Man kunde gräva diken, odla nya växter och använda bättre redskap.'),
  N('I Göteborg bodde ungefär 13 000 människor år 1800. År 1900 bodde där ungefär 130 000. Hur många gånger så många var det?', 10,
    [[100,'Räkna nollorna en gång till. Vad blir 13 000 · 100?'],[117000,'Så många fler var det. Men hur många gånger ryms 13 000 i 130 000?'],[117,'Du har räknat skillnaden i tusental. Hur många gånger ryms 13 000 i 130 000?']],
    ['Vad blir 13 000 · 2? Räcker det?','Dela det större talet med det mindre.'],
    '130 000 / 13 000 = 10. Staden blev alltså ungefär tio gånger så stor på hundra år.'),
  V('Statare arbetade på stora gårdar. De fick bostad och mat som en del av lönen. Arbetet gällde ett år i taget. Vad blev följden om de inte fick fortsätta nästa år?', 'De förlorade både sitt arbete och sitt hem.',
    [['De förlorade sitt arbete men fick bo kvar i huset.','Vem ägde bostaden? Vad var den en del av?'],['De förlorade sitt hem men fick behålla lönen.','Varifrån kom lönen, om man inte längre arbetade där?']],
    ['Vad fick statarna som lön, förutom pengar?','Stryk allt som hörde till arbetet. Vad finns kvar?'],
    'Bostaden hörde till arbetet. Därför måste familjen flytta när arbetet tog slut. Så levde många familjer. Statarna försvann som grupp först 1945.'),
  V('I tabellen ser du en socken, alltså ett område kring en kyrka. Varför växte den snabbare år 1850 än år 1800?', 'Färre dog, fast lika många föddes.',
    [['Fler föddes, fast lika många dog.','Jämför talen för födda på de två raderna. Är de olika?'],['Fler föddes, och dessutom dog färre.','Den ena delen stämmer. Kontrollera talen för födda. Är de olika?']],
    ['Vilken kolumn har ändrats?','Räkna ut födda minus döda för varje år.'],
    'Lika många föddes båda åren. Men 1850 dog bara 20. Då ökade socknen med 10 det året. År 1800 ökade den bara med 2. Så var det i stora delar av Sverige.',
    TABELL('En socken (skrivet för övningen)', ['År','Födda','Döda'], [['1800','30','28'],['1850','30','20']])),
  O('Varför blev det fler utan egen jord? Ordna från orsak till följd.', ['Gården räcker bara till ett av barnen.','Fler barn i familjen blir vuxna.','De andra syskonen blir pigor, drängar eller torpare.','Maten räcker bättre, och färre blir sjuka.'], 'DBAC',
    ['Varför blev fler barn vuxna?','Börja med det som gjorde livet säkrare. Sluta med hur syskonen fick försörja sig.'],
    'Maten räckte bättre och färre blev sjuka (D). Då blev fler vuxna (B). Gården räckte bara till en (A), så de andra fick arbeta åt någon annan (C).', 'Vad behöver ha hänt innan det blir trångt på gården?'),
  V('En piga bodde på gården där hon arbetade och kunde behövas när som helst. År 1885 får en piga plats i en fabrik i staden. Vad är troligen den största skillnaden?', 'Tiden efter arbetspasset är hennes egen.',
    [['Arbetet är över efter några få timmar.','Arbetsdagarna i fabriker var ofta elva eller tolv timmar. Vad skilde ändå?'],['Hon får en bit egen jord vid fabriken.','Fick fabriksarbetare jord? Vad fick de i stället som lön?']],
    ['Vem bestämde över pigans kvällar på gården?','Arbetsdagen i fabriken var också lång. Men vad hände när den var slut?'],
    'Fabriksarbetet var långt och hårt. Men när passet var slut var man ledig, och lönen kom i pengar. För många var det en stor skillnad mot att vara piga.'),
  V('I en by fanns gemensam mark där alla djur fick beta. Vid skiftet delades marken mellan bönderna. Vad blev följden för den som hade en ko men ingen egen jord?', 'Kon hade ingenstans att äta gräs.',
    [['Kon fick mer gräs än den hade haft.','Vem ägde gräset efter skiftet?'],['Kon delades mellan bönderna i byn.','Vad var det som delades: djuren eller marken?']],
    ['Vem fick bestämma över marken efter skiftet?','Tänk på vad en ko behöver varje dag på sommaren.'],
    'Skiftet hjälpte många bönder. Men de som inte ägde jord förlorade ofta rätten att använda den gemensamma marken. Samma beslut fick alltså olika följder.'),
  V('I mitten av 1800-talet byggdes många stora sågverk längs Norrlands kust. Andra länder i Europa ville köpa trä. Varför flyttade många dit?', 'Sågverken behövde arbetare och betalade lön.',
    [['Sågverken delade ut egen jord till alla.','Vad behöver ett sågverk: jord eller händer?'],['Sågverken gjorde det förbjudet att vara bonde.','Fanns det kvar bönder? Vad lockade människor att flytta?']],
    ['Vad behövs när många stockar ska bli brädor?','Tänk på den som inte äger jord. Vad söker den personen?'],
    'När Europa köpte mer trä behövde sågverken många arbetare. Den som inte hade jord kunde få lön där. En orsak i ett land kan alltså få följder i ett annat.')
];
const BS3 = [
  V('Siffrorna är ungefärliga. Hur ändrades antalet människor på landet mellan 1800 och 1900?', 'Det ökade, fast andelen blev mindre.',
    [['Det minskade, för andelen blev mindre.','90 av 100 av hur många? Räkna ut ungefär hur många det är varje år.'],['Det var lika, för de flesta bodde kvar.','Räkna ut 90 procent av 2,3 miljoner och 80 procent av 5,1 miljoner. Blir det lika?']],
    ['Är andel och antal samma sak?','Räkna ut ungefär 90 procent av 2 miljoner. Räkna sedan ut 80 procent av 5 miljoner.'],
    'År 1800 bodde ungefär 2 miljoner på landet. År 1900 var det ungefär 4 miljoner. Städerna växte snabbare, men det blev fler även på landet. Därför blev det ont om jord.',
    TABELL('Sverige på 1800-talet', ['År','Invånare','På landet'], [['1800','2,3 miljoner','90 av 100'],['1900','5,1 miljoner','80 av 100']])),
  V('Läs vad Brita berättar. Hur skulle du sammanfatta följderna av skiftet i byn?', 'De blev olika beroende på om man ägde jord.',
    [['De blev bra för alla i den gamla byn.','Läs om mor och om Stina. Var allt bra för dem?'],['De blev dåliga för alla i den gamla byn.','Läs om far. Vad tyckte han?']],
    ['Hur gick det för far? Hur gick det för Stina?','Jämför dem. Vad hade den ena som den andra saknade?'],
    'Far ägde jord och fick det bättre. Stina ägde ingen jord och förlorade betet till sin ko. Historiker frågar därför alltid: För vem var det bra?', BRITA),
  V('Astrid säger: ”Befolkningen ökade bara för att folk började äta potatis.” Vilken uppgift i tabellen talar tydligast emot det?', 'Näsby växte mycket med lite potatis.',
    [['Lunda växte mycket med mycket potatis.','Passar det med det Astrid säger, eller går det emot?'],['Torpa växte lite med lite potatis.','Passar det med det Astrid säger, eller går det emot?']],
    ['Vad borde hända i en by med lite potatis om Astrid har rätt?','Leta efter en by som inte följer Astrids regel.'],
    'I Näsby odlade man lite potatis, men befolkningen ökade ändå mycket. Då måste det finnas fler orsaker, till exempel vaccin, fred och bättre skördar av säd.',
    TABELL('Tre byar på 1800-talet (skrivet för övningen)', ['By','Potatis','Befolkning'], [['Lunda','mycket','ökade mycket'],['Näsby','lite','ökade mycket'],['Torpa','lite','ökade lite']])),
  V('Jämför torparen och stataren. Vem kunde bestämma mest över sin egen vardag?', 'Torparen, som hade en bit jord att odla själv',
    [['Stataren, som fick bostad och mat av gården','Vem bestämde vilken mat och vilket hus stataren fick?'],['Stataren, som arbetade på gården alla dagar','Ger det mer eller mindre tid att bestämma över själv?']],
    ['Vad gjorde varje person de dagar som var deras egna?','Leta i tabellen efter något som en person själv kunde välja.'],
    'Ingen av dem ägde sin jord. Men torparen hade dagar över till den egna odlingen. Stataren arbetade åt gården hela veckan och fick sin mat därifrån.',
    TABELL('Två obesuttna familjer (skrivet för övningen)', ['','Torpare','Statare'], [['Bostad','ett torp','ett rum i en länga'],['Arbete åt andra','3 dagar i veckan','6 dagar i veckan'],['Mat','odlar mest själv','får av gården']])),
  N('I en socken bor 1 000 människor. Varje år föds 30, och 20 dör. Ingen flyttar in eller ut. Hur många bor där efter 10 år? (Skrivet för övningen.)', 1100,
    [[1010,'Så många är det efter ett år. Hur många år har gått?'],[1300,'Du har räknat med alla som föds. Vad mer händer varje år?'],[1500,'Du har lagt ihop födda och döda. Ska de som dör läggas till eller dras bort?'],[100,'Så många fler blir det. Hur många var det från början?']],
    ['Hur mycket ändras antalet på ett enda år?','Räkna ut födda minus döda. Hur mycket blir det på 10 år?'],
    'Varje år ökar socknen med 30 − 20 = 10. På 10 år blir det 100. 1 000 + 100 = 1 100.'),
  O('Så kunde en stad växa i slutet av 1800-talet. Ordna från orsak till följd.', ['Människor från landet flyttar in.','En järnväg gör det enkelt att frakta varor.','Nya bostadshus byggs runt fabrikerna.','Fabriker öppnar och söker arbetare.'], 'BDAC',
    ['Vad behöver en fabrik för att få dit material?','Börja med det som gör att en fabrik vill ligga i staden. Sluta med vad de inflyttade behöver.'],
    'Järnvägen gör det enkelt att frakta (B). Då öppnar fabriker (D). Människor flyttar in för att få arbete (A), och de behöver någonstans att bo (C).', 'Flyttar människor dit innan det finns arbete?'),
  V('År 1880 flyttar en dräng till en stad med fabriker. År 2026 flyttar en ingenjör till en stad med ett nytt batteriföretag. Vad är lika?', 'Arbetet påverkar var människor bosätter sig.',
    [['Arbetet kräver att man har gått många år i skolan.','Gäller det drängen år 1880?'],['Arbetet gör att man måste lämna landet Sverige.','Vart flyttar de? Är det till ett annat land?']],
    ['Varför flyttar var och en av dem?','Stryk det som bara stämmer för den ena. Vad finns kvar?'],
    'Utbildning och yrken har ändrats mycket. Men både då och nu flyttar en del människor dit det finns arbete.'),
  V('År 1750 fanns det många fler bönder än obesuttna, alltså människor utan egen jord. Hundra år senare var grupperna ungefär lika stora. Vad är den rimligaste förklaringen?', 'Det blev fler människor men inte lika många nya gårdar.',
    [['Det blev färre människor och därför många tomma gårdar.','Ökade eller minskade befolkningen på 1800-talet?'],['Det blev förbjudet för unga människor att äga en gård.','Fanns det en sådan lag? Vad räckte inte till alla?']],
    ['Vad hände med befolkningen under den tiden?','En gård går inte att dela hur många gånger som helst. Vad händer då med alla nya vuxna?'],
    'Befolkningen ökade, men jorden räckte inte till lika många nya gårdar. Därför växte gruppen utan egen jord mest.'),
  V('Mellan 1800 och 1850 ökade befolkningen från 2,3 till 3,5 miljoner. Liam säger: ”Då måste 1,2 miljoner ha flyttat hit.” Vad har Liam missat?', 'Befolkningen ökar också när fler föds än dör.',
    [['Befolkningen ökar bara när människor flyttar in.','Det är så Liam tänker. Vad händer med antalet när ett barn föds?'],['Befolkningen räknades inte på 1800-talet.','Sverige har räknat sin befolkning sedan 1749. Vad kan mer få antalet att öka?']],
    ['På vilka sätt kan det bli fler människor i ett land?','Tänk på en by där ingen flyttar in. Kan det ändå bli fler där?'],
    'En befolkning ändras på två sätt: genom födda och döda, och genom flyttning. På 1800-talet berodde ökningen mest på att färre dog.')
];

const ALMA = TEXT('Ett brev från Alma år 1889 (skrivet för övningen)',
  'Kära syster! Nu har jag bott ett år i Rockford. Jag syr handskar i en fabrik. På vår gata bor fyra familjer från Småland. Den första veckan visade de mig var man köper bröd. De lärde mig också att fråga om vägen på engelska.',
  'Lönen är bättre än hemma, men här kostar rummet också mer. I vintras stängde fabriken i två månader. Då fick jag låna pengar av grannen. Nu är allt betalt igen.',
  'Jag saknar dig och sjön. På söndagarna sjunger vi svenska psalmer i kyrkan, och efteråt dricker vi kaffe hos varandra. Du frågar om du ska komma. Det måste du bestämma själv. Kommer du, så kan du dela mitt rum.');
const LAN = STAPLAR('Utvandrare 1851–1910', 'tusen människor', 100, 25, [['Värmland', 97], ['Kalmar', 75], ['Gävleborg', 39], ['Uppsala', 6]]);

const ES1 = [
  V('En dragkraft är något på en ny plats som lockar människor dit. Vilken mening beskriver en dragkraft i Amerika?', 'I Chicago behövdes det fler snickare.',
    [['Hemma i byn fanns det för många snickare.','Var finns problemet: hemma eller i Amerika?'],['Hemma i byn gick det dåligt för sågverket.','Lockar det någon till en ny plats, eller får det någon att vilja resa bort?']],
    ['I vilket land finns det som meningen handlar om?','Leta efter något bra på den nya platsen.'],
    'Att det behövdes snickare i Amerika lockade människor dit. Det är en dragkraft. De andra meningarna är drivkrafter, alltså sådant hemma som får någon att vilja resa.'),
  V('Läs om Gustaf. Vad är drivkraften, alltså det i Sverige som får Gustaf att vilja resa?', 'Kunderna blir färre i skrädderiet.',
    [['Kusinen har en egen verkstad.','Var finns verkstaden: i Sverige eller i Amerika?'],['Kusinen lovar att hjälpa till.','Är det ett problem hemma eller något som lockar?']],
    ['Vad är det som inte fungerar hemma i Kalmar?','Dela upp texten: vad händer i Sverige, och vad finns i Amerika?'],
    'I Kalmar säljer Gustaf färre kläder. Det är en drivkraft. Kusinens verkstad och hjälp finns i Boston. Det är dragkrafter.',
    TEXT('Skräddaren Gustaf, 1881 (skrivet för övningen)', 'Gustaf syr kläder i Kalmar. Nu säljer en butik färdiga rockar billigt, och färre kunder kommer. En kusin har en verkstad i Boston i Amerika. Kusinen skriver att det finns arbete och lovar att hjälpa till den första tiden.')),
  O('På 1880-talet reste många från Göteborg till New York genom England. Ordna resan.', ['Tåget går tvärs över England.','Ett stort ångfartyg går över Atlanten.','En mindre båt går över Nordsjön.','Familjen packar en kista och åker till Göteborg.'], 'DCAB',
    ['Vilket hav ligger mellan Sverige och England?','Börja hemma. Följ sedan resan västerut.'],
    'Först åkte man till Göteborg (D). Sedan gick en båt över Nordsjön (C). Man åkte tåg genom England (A) och till sist fartyg över Atlanten (B).', 'Kan man åka tåg i England innan man har kommit över Nordsjön?'),
  N('Tänk dig 100 av dem som lämnade Sverige mellan 1851 och 1910. Ungefär 81 av dem flyttade till USA. Hur många av de 100 flyttade till andra länder?', 19,
    [[81,'Så många flyttade till USA. Hur många är kvar av de 100?'],[181,'Du har lagt ihop talen. Kan det bli fler än 100?'],[29,'Räkna en gång till. Vad blir 81 + 29?']],
    ['Hur många är alla tillsammans?','Börja på 81. Hur långt är det till 100?'],
    '100 − 81 = 19. De flesta flyttade till USA, men en del flyttade till exempel till Danmark, Tyskland och Norge.'),
  T('Att flytta ut från sitt land för att bo i ett annat land har ett namn. Det börjar på bokstäverna em. Vad heter det?', 'emigration', ['emigrera','emigrerar','emigrationen','att emigrera','emigrerade','emigation'],
    [['immigration','Det betyder att flytta in till ett land. Vilket ord börjar på em?'],['migration','Det betyder att flytta, åt vilket håll som helst. Vad ska stå först när man flyttar ut?'],['utvandring','Det betyder samma sak. Men vilket ord börjar på em?']],
    ['Vad heter ordet för att flytta mellan länder i allmänhet?','Migration betyder flyttning. Lägg till en bokstav i början.'],
    'Emigration betyder utvandring. Personen som flyttar kallas emigrant. Immigration är att flytta in till ett land.', 'Ordet liknar migration. Vad börjar det på när man flyttar ut?'),
  V('Många fick en biljett som någon i Amerika redan hade betalat. Vad betydde det?', 'Även den som inte hade sparat pengar kunde resa.',
    [['Bara den som hade sparat mycket pengar kunde resa.','Vem hade betalat biljetten?'],['Ingen som redan bodde i Amerika fick arbeta där.','Hur kunde de ha råd att skicka en biljett?']],
    ['Vad hindrade många från att resa?','Tänk på vad en resa kostar. Vad händer om någon annan betalar?'],
    'Biljetten var dyr för en piga eller dräng. När en släkting eller vän betalade blev det möjligt att resa.'),
  V('I städer i Amerika där många svenskar bodde fanns svenska tidningar och kyrkor. Vad är den troligaste förklaringen?', 'De ville använda sitt språk medan de lärde sig ett nytt.',
    [['Det fanns inga tidningar på engelska där de bodde.','Vilket språk talade de flesta i Amerika? Varför vill man ändå läsa på sitt eget?'],['Det fanns en lag om att alla skulle läsa på svenska.','Skulle USA ha en sådan lag? Vad är skönt med ett språk man redan kan?']],
    ['Vad är enklast att läsa när man är ny i ett land?','Tänk på vad en tidning och en kyrka ger, förutom nyheter och gudstjänst.'],
    'På det egna språket kunde man läsa nyheter, få råd och träffa andra. Samtidigt lärde sig många engelska på arbetet och i skolan.'),
  V('Frans arbetar åtta år i en gruva i Amerika och sparar pengar. Sedan åker Frans hem till Värmland och köper en gård. Vad visar det?', 'En del ville tjäna pengar och sedan flytta tillbaka.',
    [['En del fick inte bo kvar om de arbetade i en gruva.','Står det att någon tvingade Frans att åka? Vad gör Frans med pengarna?'],['En del ångrade sig så fort de kom fram till Amerika.','Hur länge stannade Frans?']],
    ['Vad använder Frans pengarna till?','Tänk på hur länge Frans stannade och vad som hände sedan.'],
    'Ungefär en av fem flyttade tillbaka till Sverige. En del hade sparat pengar. Andra längtade hem eller trivdes inte. Att flytta behöver inte vara för alltid.'),
  V('Diagrammet visar hur många som utvandrade från fyra län. Vad kan man säga?', 'Det var stor skillnad mellan länen.',
    [['Det var ungefär lika många från varje län.','Jämför den längsta och den kortaste stapeln. Är de nästan lika?'],['Det var flest från länet där Uppsala ligger.','Hur lång är stapeln för Uppsala jämfört med de andra?']],
    ['Är staplarna lika långa?','Jämför den översta och den nedersta stapeln.'],
    'Från Värmland utvandrade ungefär 97 000 och från Uppsala län ungefär 6 000. Utvandringen var alltså mycket olika i olika delar av Sverige.', LAN)
];
const ES2 = [
  V('Läs Almas brev. Vad i brevet kan locka systern att resa?', 'Att det finns arbete, hjälp och ett rum att dela',
    [['Att fabriken stänger i två månader på vintern','Lockar det någon, eller gör det att man tvekar?'],['Att rummet kostar mer än ett rum i Sverige','Är det en fördel eller en nackdel?']],
    ['Vad skulle göra den första tiden enklare för systern?','Leta efter det som är bra på den nya platsen.'],
    'Arbete, grannar som hjälper till och en plats att bo är dragkrafter. Att fabriken stänger och att rummet är dyrt talar emot.', ALMA),
  V('Läs Almas brev. Vad tyder mest på att Alma försöker vara ärlig?', 'Alma berättar också om det som var jobbigt.',
    [['Alma skriver bara om sådant som är bra.','Leta efter vad som hände på vintern. Är det bra?'],['Alma säger åt systern att genast resa dit.','Läs slutet. Vem ska bestämma?']],
    ['Vad skriver den som bara vill locka någon?','Leta efter något i brevet som inte är en fördel.'],
    'Alma skriver om den dyra hyran, om fabriken som stängde och om lånet av grannen. Den som bara vill övertala någon brukar hoppa över sådant.', ALMA),
  V('Många från samma socken i Sverige hamnade i samma stad i Amerika. Vad är den bästa förklaringen?', 'De som redan bodde där kunde hjälpa nya till rätta.',
    [['De amerikanska lagarna bestämde det efter namnet.','Vem valde platsen: staten eller de som reste?'],['De svenska prästerna bestämde vart alla skulle resa.','Prästen skrev upp vilka som flyttade. Men varför reser man dit där man känner någon?']],
    ['Vad behöver man de första veckorna på en ny plats?','Tänk på någon som redan kan språket och vet var det finns arbete.'],
    'Den som kom först skrev hem och berättade. Nästa person fick hjälp med bostad och arbete. Så följde den ena efter den andra.'),
  N('År 1887 lämnade ungefär 50 000 människor Sverige. Tänk dig att alla reste med fartyg som tog 1 000 personer. Hur många fulla fartyg blev det?', 50,
    [[500,'Räkna nollorna en gång till. Hur många personer ryms i 500 fartyg?'],[5,'Räkna nollorna en gång till. Hur många personer ryms i 5 fartyg?'],[49000,'Du har dragit bort. Hur många gånger ryms 1 000 i 50 000?']],
    ['Hur många personer får plats i 10 fartyg?','Dela 50 000 i grupper med 1 000 i varje.'],
    '50 000 / 1 000 = 50 fulla fartyg. Det är ungefär ett i veckan hela året. Inget år utvandrade fler från Sverige på 1800-talet.'),
  V('På en affisch från 1880-talet står det: ”God jord väntar på alla!” Den som satte upp affischen fick betalt för varje såld biljett. (Skrivet för övningen.) Vad bör man tänka på?', 'Säljaren tjänar på att lova för mycket.',
    [['Säljaren vet säkert hur jorden är överallt.','Har säljaren sett all jord? Vad tjänar säljaren pengar på?'],['Säljaren vill att så få som möjligt ska resa.','När får säljaren betalt?']],
    ['Vem har skrivit affischen, och varför?','Vad händer med säljarens pengar om fler reser?'],
    'Den som säljer biljetter vill att många ska resa. Därför kan affischen överdriva. Man behöver jämföra med andra källor, till exempel brev från dem som redan har rest.'),
  V('När många unga lämnade en bygd blev det ont om drängar och pigor. Vad blev en trolig följd för dem som stannade?', 'Lönerna höjdes, för bönderna behövde dem mer.',
    [['Lönerna sänktes, för bönderna behövde dem mindre.','Fanns det fler eller färre som kunde arbeta? Vad gör en bonde som inte hittar någon?'],['Lönerna var lika, för antalet arbetare var lika.','Var det lika många som ville ha arbete efter att de unga hade rest?']],
    ['Vad händer när många bönder söker samma person?','Tänk dig att det finns tre jobb men bara en som söker.'],
    'När arbetare är få måste den som anställer erbjuda mer. Utvandringen kunde alltså göra det bättre för dem som stannade. Samtidigt förlorade landet många unga.'),
  O('I Minnesota levde dakota, ett av Amerikas ursprungsfolk. Ordna det som hände där på 1800-talet.', ['Nybyggare från Europa får söka mark av staten.','USA:s stat tvingar bort de flesta dakota från området.','Dakota lever och jagar på marken.','Nya städer byggs av dem som har flyttat dit.'], 'CBAD',
    ['Vilka fanns på platsen först?','Vad gjorde staten innan den kunde ge marken till andra?'],
    'Dakota levde där först (C). Staten tvingade bort de flesta av dem (B). Sedan fick nybyggare mark där (A), och städer växte fram (D). Dakota finns i dag i flera delar av USA och Kanada.', 'Var marken tom när nybyggarna kom? Vilka levde där?'),
  V('Signe är lärare i Uppsala och har lön och bostad. År 1893 reser Signe till en stor utställning i Chicago och stannar kvar. Vad visar det?', 'Även den som hade arbete kunde vilja flytta.',
    [['Bara den som var utan arbete ville flytta.','Hade Signe arbete i Uppsala?'],['Bara den som var bonde kunde flytta dit.','Vilket yrke hade Signe?']],
    ['Vilka drivkrafter saknas i Signes berättelse?','Tänk på vad som kan locka förutom jord och mat.'],
    'Signe var inte fattig. Nyfikenhet, äventyr och nya möjligheter kunde också locka. Människor hade olika skäl, och ofta flera samtidigt.'),
  V('SCB, som räknar Sveriges befolkning, skriver att siffrorna över utvandrare före 1884 är för låga. Vad är den troligaste förklaringen?', 'En del reste utan att det skrevs upp.',
    [['En del räknades två gånger av misstag.','Skulle siffran bli för hög eller för låg då?'],['En del flyttade tillbaka till Sverige senare.','De hade ändå rest ut. Varför finns de inte med i siffran?']],
    ['Vad måste göras för att någon ska komma med i statistiken?','Blir siffran för hög eller för låg om någon glöms bort?'],
    'Om någon reste utan att anmäla det kom personen inte med. Då blir siffran för låg. Även siffror är källor som man behöver granska.')
];
const ES3 = [
  V('På 1880-talet flyttade många fler från Sverige till USA än tillbaka. På 1930-talet var det tvärtom. Då var det dåliga tider i USA, och många blev utan arbete. Vad visar det?', 'När dragkraften försvinner ändras flyttningen.',
    [['När en drivkraft försvinner reser alla genast hem.','Reste alla? Var det något i Sverige eller i USA som ändrades?'],['När tiderna är dåliga flyttar ingen någonstans.','Flyttade människor på 1930-talet? Åt vilket håll?']],
    ['Vad hade lockat människor till USA tidigare?','Vad händer med en dragkraft när det inte längre finns arbete?'],
    'Arbetet i USA var en viktig dragkraft. När det tog slut reste färre dit, och en del flyttade tillbaka. Drivkrafter och dragkrafter ändras med tiden.'),
  V('Alma och Oskar skriver från samma stad år 1889. Vad kan man säga säkrast om livet där? (Breven är skrivna för övningen.)', 'Det kunde bli olika för olika personer.',
    [['Det var alltid bättre än livet i Sverige.','Stämmer det för Oskar? Läs vad han skriver.'],['Det var alltid sämre än livet i Sverige.','Stämmer det för Alma? Läs vad hon skriver.']],
    ['Säger de två källorna samma sak?','Kan båda ha rätt fast de skriver olika? Vad beror det på?'],
    'Alma har arbete och grannar. Oskar är sjuk och ensam. Båda kan ha rätt. Ett enda brev räcker inte för att veta hur livet var för alla.',
    TEXT('Två brev till Sverige', 'Alma: ”Lönen är bättre än hemma. Grannarna hjälpte mig den första tiden, och på söndagarna träffas vi alla.”', 'Oskar: ”Jag blev sjuk i höstas och förlorade mitt arbete. Ingen här talar svenska. Till våren reser jag hem om jag har råd.”')),
  V('Du ska visa att släkt och vänner i Amerika påverkade vilka som reste. Vilken uppgift är det starkaste beviset?', 'Omkring hälften reste på biljetter som någon där hade betalat.',
    [['Omkring 50 000 människor lämnade Sverige under rekordåret 1887.','Det visar att många reste. Visar det varför?'],['Omkring tio dagar tog resan över Atlanten med ett ångfartyg.','Det visar att resan gick ganska fort. Vad säger det om släkt och vänner?']],
    ['Vilken uppgift handlar om släkt och vänner?','Pröva varje uppgift: visar den att någon i Amerika gjorde något för den som reste?'],
    'Om omkring hälften fick sin biljett betald betydde släkt och vänner mycket. Siffran gäller 1880-talet, då flest reste. De andra uppgifterna kan stämma, men de bevisar något annat.'),
  N('Från en bygd utvandrar 4 000 människor. Var femte flyttar senare tillbaka. Hur många flyttar inte tillbaka? (Skrivet för övningen.)', 3200,
    [[800,'Så många flyttar tillbaka. Vad frågas det efter?'],[3995,'Du har dragit bort 5. Var femte betyder en av fem. Hur många blir det av 4 000?'],[2000,'Har du räknat med hälften? Hur stor del är var femte?'],[20000,'Du har räknat gånger 5. Kan det bli fler än de som utvandrade?']],
    ['Vad betyder var femte?','Dela 4 000 i fem lika stora grupper. Hur många av grupperna flyttar inte tillbaka?'],
    'En femtedel av 4 000 är 4 000 / 5 = 800. De flyttar tillbaka. 4 000 − 800 = 3 200 stannar.'),
  V('Rut säger: ”Låg lön i Sverige var en drivkraft.” Edvin säger: ”Hög lön i Amerika var en dragkraft.” Vem har rätt?', 'Båda, för de ser samma skillnad från två håll.',
    [['Bara Rut, för en lön kan aldrig vara en dragkraft.','Kan en hög lön på en ny plats locka någon?'],['Bara Edvin, för skälen fanns alltid i Amerika.','Kan en låg lön hemma få någon att vilja resa?']],
    ['Vilket land talar var och en om?','Skulle lönen i Amerika locka lika mycket om lönen i Sverige var lika hög?'],
    'Det var skillnaden mellan lönerna som betydde något. Sedd från Sverige är den en drivkraft. Sedd från Amerika är den en dragkraft. De hör ofta ihop.'),
  V('På en skylt i USA står det: ”Här började dalens historia år 1868, när de första svenskarna kom.” (Skrivet för övningen.) Vad är det största problemet med texten?', 'Den glömmer att människor levde där tidigare.',
    [['Den glömmer att skriva vad svenskarna hette.','Namnen kan vara roliga att veta. Men stämmer det att historien började då?'],['Den använder ett årtal som ligger för långt bort.','Är det fel att använda gamla årtal? Vad säger ordet började?']],
    ['Vad betyder det att historien började 1868?','Vilka hade levt på marken i Amerika innan människor från Europa kom?'],
    'Ursprungsfolk hade levt i Amerika i tusentals år. USA:s stat tog mycket av deras mark och lät nybyggare flytta dit. Skylten visar bara en del av historien.'),
  V('I början av 1900-talet ville riksdagen att färre skulle utvandra. Vilket förslag minskar en drivkraft, alltså något i Sverige som får människor att vilja resa?', 'Att hjälpa fler att köpa en egen gård',
    [['Att stoppa alla brev från Amerika','Vad finns i breven: problem i Sverige eller sådant som lockar?'],['Att göra biljetterna mycket dyrare','Blir livet i Sverige bättre då? Eller blir det bara dyrare att resa?']],
    ['Vad i Sverige gjorde att människor ville resa?','Pröva varje förslag: gör det livet bättre för den som bor kvar?'],
    'Brist på egen jord var en drivkraft. Staten började låna ut pengar till små gårdar och hus. De andra förslagen hindrar resan men löser inte problemet.'),
  O('Så kunde en resa leda till nästa. Ordna händelserna.', ['Elna arbetar som kokerska i Boston och sparar.','En moster i Boston skickar en biljett till Elna.','Elna betalar en biljett åt sin bror.','Elna reser från Halland.'], 'BDAC',
    ['Hur får Elna råd att resa?','Vad måste Elna göra innan det finns pengar till en biljett åt någon annan?'],
    'Mostern skickar en biljett (B). Elna reser (D), arbetar och sparar (A) och kan sedan hjälpa sin bror (C). Därför fortsatte resorna år efter år.', 'Kan Elna betala en biljett innan det finns någon lön att spara av?'),
  V('Liv tittar på diagrammet och säger: ”De i Värmland var modigare än de i Uppsala.” Vad är fel i slutsatsen?', 'Diagrammet visar hur många som reste, inte varför.',
    [['Diagrammet visar bara dem som flyttade tillbaka.','Läs rubriken. Vilka är räknade?'],['Diagrammet visar att fler reste från Uppsala.','Jämför staplarna. Vilken är längst?']],
    ['Vad mäter staplarna?','Kan man se i ett diagram hur människor kände sig? Vad mer kan skilja länen åt?'],
    'Diagrammet visar antal, inte skäl. Skillnaden kan bero på om det fanns jord och arbete. Den kan också bero på hur många som bodde i länet och om de hade släkt i Amerika.', LAN)
];

omrade({ arskurs:'6', amne:'historia', omrade:'folkokning-andrade-maktforhallanden-och-emigration-cirka-1800-1900', namn:'Folkökning, ändrade maktförhållanden och emigration, cirka 1800–1900',
  vadKanDu:[
    { del:'historia-ak6-fran-bondesamhalle', spar:1, uppgift:BS1[0] },
    { del:'historia-ak6-emigrationen', spar:1, uppgift:ES1[0] },
    { del:'historia-ak6-fran-bondesamhalle', spar:1, uppgift:BS1[3] },
    { del:'historia-ak6-emigrationen', spar:2, uppgift:ES2[5] },
    { del:'historia-ak6-fran-bondesamhalle', spar:2, uppgift:BS2[4] },
    { del:'historia-ak6-emigrationen', spar:2, uppgift:ES2[2] },
    { del:'historia-ak6-fran-bondesamhalle', spar:3, uppgift:BS3[2] },
    { del:'historia-ak6-emigrationen', spar:3, uppgift:ES3[4] }
  ],
  delar:{
    'historia-ak6-fran-bondesamhalle':{
      titel:'Fler människor, nya villkor',
      forklaring:[
        'År 1800 bodde ungefär 2,3 miljoner människor i Sverige. År 1900 var det 5,1 miljoner. [[Befolkningen|befolkning]] ökade mest för att färre dog. Viktiga orsaker var fred, [[vaccin]] mot smittkoppor, potatis och större skördar.',
        'Jordbruket ändrades. Förut låg byns jord i smala remsor som kallades [[tegar|teg]]. Från 1827 kunde byns jord delas om med [[laga skifte]]. Då fick varje bonde sin jord mer samlad. Många gårdar flyttades ut från byn.',
        'Jorden räckte inte till alla. Fler blev [[obesuttna|obesutten]], alltså utan egen jord. En del blev [[torpare]], [[statare]], pigor eller drängar. Många flyttade till städer och fabriker mot slutet av 1800-talet.',
        'En orsak kommer före, och en [[följd]] kommer efter. Samma förändring kunde vara bra för en grupp och dålig för en annan. Fråga därför: För vem?'
      ],
      exempel:{ titel:'Exempel: vad betydde järnvägen för en by?', steg:[
        'Orsak: På 1870-talet byggs en järnväg förbi byn.',
        'Följd 1: Bönderna kan sälja mjölk till staden, för den hinner fram innan den blir sur.',
        'Följd 2: Den som körde varor med häst och vagn får färre kunder.',
        'Slutsats: Järnvägen var bra för bönderna men sämre för den som körde med häst.'
      ] },
      ord:{
        'befolkning':'Alla människor som bor i ett land eller ett område.',
        'vaccin':'Ett skydd mot en sjukdom, till exempel smittkoppor.',
        'teg':'En smal remsa åker. Förr hade en bonde många tegar på olika ställen.',
        'laga skifte':'När byns jord delades om så att varje bonde fick sin jord mer samlad. Började 1827.',
        'obesutten':'En person som inte äger någon jord.',
        'torpare':'En person som bodde på ett torp, ett litet hus med lite jord, och betalade med arbete.',
        'statare':'En person som arbetade på en stor gård och fick bostad och mat som en del av lönen.',
        'backstuga':'Ett litet och enkelt hus på någon annans mark, utan egen jord.',
        'dräng':'En man som var anställd och bodde på en gård.',
        'piga':'En kvinna som var anställd och bodde på en gård.',
        'följd':'Det som händer efteråt, som ett resultat av något.',
        'andel':'Hur stor del av alla det är, till exempel 90 av 100.'
      },
      antal:8,
      spar:{ 1:BS1, 2:BS2, 3:BS3 },
      skriv:{
        uppgift:'Vid laga skifte delades byns jord om. Förklara vad som ändrades i byn. Skriv om minst en fördel och minst en nackdel. Berätta också för vem det var bra och för vem det var sämre. Skriv 6–10 meningar.',
        checklista:['Jag förklarar vad laga skifte var.','Jag skriver om minst en fördel och en nackdel.','Jag berättar för vem det var bra och för vem det var sämre.','Jag har skrivit 6–10 meningar.'],
        exempel:'Före laga skifte låg varje bondes jord på många ställen. Efter skiftet …',
        modell:{
          1:'Vid laga skifte delades byns jord om. Före skiftet låg en bondes jord på många ställen. Nu fick varje bonde sin jord samlad. Det var bra för bonden, för arbetet gick fortare. Men många hus flyttades långt från grannarna. Det var sämre för den som inte ägde jord och hade djur på byns mark.',
          2:'Före laga skifte hade varje bonde många smala remsor jord. Efter skiftet låg jorden samlad på ett eller några få ställen. Det var en fördel för bönderna, för de kunde bestämma själva vad de skulle odla. En nackdel var att många gårdar flyttades. Då blev det långt till grannarna. För den som inte ägde jord kunde det bli sämre. Den gemensamma marken där deras djur hade betat delades upp.',
          3:'Laga skifte började 1827 och betydde att byns jord delades om. Förut låg allas remsor blandade, så bönderna måste arbeta på samma sätt samtidigt. Efter skiftet kunde varje bonde gräva diken och prova nya växter. Skördarna blev ofta större, och det var bra för hela landet när befolkningen ökade. Men förändringen hade ett pris. Många hus flyttades ut, och den gamla gemenskapen i byn blev svagare. Sämst gick det ofta för de obesuttna, som förlorade den gemensamma marken. Om skiftet var bra beror alltså på vem man frågar.'
        }
      }
    },
    'historia-ak6-emigrationen':{
      titel:'Varför for de till Amerika?',
      forklaring:[
        'Mellan 1851 och 1910 lämnade ungefär 1,2 miljoner människor Sverige. De flesta flyttade till USA. Att flytta ut från sitt land heter [[emigration]]. Människor har flyttat mellan länder i alla tider.',
        'En [[drivkraft]] är något hemma som får någon att vilja resa. En [[dragkraft]] är något på den nya platsen som lockar. Ofta fanns det flera skäl samtidigt, och de var olika för olika personer.',
        'Resan blev kortare med [[ångfartyg]]. Brev, pengar och betalda biljetter från släkt och vänner gjorde att fler kunde resa. Ungefär en av fem flyttade tillbaka till Sverige.',
        'Emigrationen fick följder på båda sidor av havet. I Sverige blev det färre unga som kunde arbeta. I Amerika hade [[ursprungsfolk]] levt i tusentals år. USA:s stat tog mycket av deras mark och lät [[nybyggare]] flytta dit.'
      ],
      exempel:{ titel:'Exempel: varför flyttade fiskaren Nore till Norge?', steg:[
        'Jag läser: Nore bor i Bohuslän. Sillen har försvunnit från kusten. I Norge finns gott om fisk, och en vän har en båt där.',
        'Vad är fel hemma? Sillen är borta. Det är en drivkraft.',
        'Vad lockar på den nya platsen? Fisken och vännens båt. Det är två dragkrafter.',
        'Slutsats: Skälen finns på båda platserna. Jag frågar alltid: Var finns det som texten talar om?'
      ] },
      ord:{
        'emigration':'Att flytta ut från sitt land för att bo i ett annat land. Kallas också utvandring.',
        'emigrant':'En person som flyttar ut från sitt land.',
        'drivkraft':'Något där man bor som får en att vilja resa bort.',
        'dragkraft':'Något på den nya platsen som lockar en att komma dit.',
        'ångfartyg':'Ett fartyg som drivs av en ångmaskin.',
        'ursprungsfolk':'De folk som levde i ett område innan andra kom dit och tog över. Dakota är ett av många i Amerika.',
        'nybyggare':'En person som bygger en ny gård på en ny plats.',
        'socken':'Området kring en kyrka. Förr hörde alla som bodde där ihop.',
        'län':'En del av Sverige, till exempel Värmlands län.',
        'statistik':'Siffror som man har samlat in och ordnat.'
      },
      antal:8,
      spar:{ 1:ES1, 2:ES2, 3:ES3 },
      skriv:{
        uppgift:'Förklara varför många människor flyttade från Sverige till Amerika på 1800-talet. Ta med minst en drivkraft och minst en dragkraft. Skriv också om en följd av emigrationen, i Sverige eller i Amerika. Skriv 6–10 meningar.',
        checklista:['Jag har med minst en drivkraft i Sverige.','Jag har med minst en dragkraft i Amerika.','Jag skriver om en följd av emigrationen.','Jag har skrivit 6–10 meningar.'],
        exempel:'En drivkraft var att jorden inte räckte till alla i Sverige. Samtidigt …',
        modell:{
          1:'Många flyttade till Amerika på 1800-talet. En drivkraft var att det var ont om jord i Sverige. En dragkraft var att det fanns arbete i Amerika. En del fick en biljett av en släkting. En följd var att det blev färre unga som kunde arbeta i Sverige. Därför kunde lönerna höjas där.',
          2:'På 1800-talet flyttade över en miljon människor från Sverige, de flesta till USA. En drivkraft var att jorden inte räckte till alla. En annan var att lönerna var låga. I Amerika fanns arbete i växande städer, och det var en dragkraft. Många fick också brev och biljetter från släkt som redan bodde där. En följd var att det blev ont om drängar och pigor i Sverige. Därför kunde lönerna höjas för dem som stannade.',
          3:'Det fanns flera skäl till att så många flyttade från Sverige till Amerika. Befolkningen hade ökat, och jorden räckte inte till alla. Det var en viktig drivkraft. Samtidigt lockade Amerika med arbete, högre löner och mark, och det var dragkrafter. Brev och betalda biljetter gjorde att den ena resan ledde till nästa. En del stannade inte, för ungefär en av fem flyttade tillbaka. En följd i Amerika var att nybyggare fick mark som staten hade tagit från ursprungsfolk. Samma flyttning kunde alltså ge möjligheter åt en grupp och förluster för en annan.'
        }
      }
    }
  }
});

})();
/* === SLUT: folkokning-andrade-maktforhallanden-och-emigration-cirka-1800-1900 === */
