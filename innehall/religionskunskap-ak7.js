/* ==========================================================
   ELEVGUIDEN – RELIGIONSKUNSKAP ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: religioner-och-andra-livsaskadningar === */
/* Religionskunskap åk 7: Religioner och andra livsåskådningar. Fakta kontrollerade 2026-12-25. */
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

const KAV = TEXT('Lampan i fönstret (skriven för övningen)', 'Kavita bor i Göteborg. På en hylla i köket står en bild av guden Ganesha.',
  'Varje morgon tänder Kavita en liten oljelampa. Kavita lägger en färsk blomma framför bilden och ber en kort stund. Sedan är det dags att cykla till jobbet.',
  'Kavitas bror Nikhil bor i samma hus. Nikhil har ingen hylla med gudabilder. Ett par gånger om året går Nikhil till templet, mest för att träffa andra.',
  '– Jag är hindu, precis som du, säger Nikhil. Jag visar det på mitt sätt.');
const KUS = TEXT('Tre svar vid samma bord (skriven för övningen)', 'Det är middag i Malmö. Tyra frågar sin vän Dev och Devs släktingar: ”Hur många gudar finns det?”',
  '– Många, säger mormor Asha. Jag ber till Lakshmi, och min syster ber till Shiva. Men jag brukar säga att de är som strålar från samma sol.',
  '– För mig finns det en enda Gud, säger Dev. Hon heter Durga. De andra namnen är andra sätt att tala om henne.',
  'Morbror Prakash tar god tid på sig.', '– Jag tänker inte på Gud som en person, säger Prakash till slut. Jag kallar det Brahman. Det är en kraft som finns i allt. Den finns i dig, i mig och i trädet där ute.',
  'Tyra ser förvånad ut.', '– Vem av er har rätt då?', 'Mormor Asha skrattar.', '– Vi har ätit vid samma bord i trettio år, säger Asha. Den frågan har vi aldrig behövt avgöra.');
const KAR = TEXT('Tre röster om karma (skriven för övningen)', 'Karma är tanken att det man gör får följder, nu eller i ett nästa liv. En skoltidning har frågat tre hinduer vad karma betyder för dem.',
  'Lata, busschaufför: ”Karma påminner mig om att jag väljer. Om jag är hård mot någon i dag blir jag själv lite hårdare. Därför försöker jag börja om varje morgon.”',
  'Ravi, läkare: ”En del säger om en sjuk människa att det är karma. Det säger jag aldrig. Karma är till för att granska mina egna handlingar. När någon annan har det tungt är min uppgift att hjälpa.”',
  'Sunita, student: ”Jag vet inte om jag tror på ett nästa liv. Men jag tycker om tanken att inget man gör är helt utan betydelse. När jag diskar åt en trött vän spelar det roll. Det räcker för mig.”');

const K1 = [
  V('Puja är en stund då man ber och ger en gåva till en gud. Vad i texten är en puja?', 'Kavitas stund med lampan',
    [['Kavitas bild på hyllan','Bilden står där hela dagen. Vad gör Kavita framför den?'],['Kavitas cykeltur till jobbet','Vad gör Kavita precis före cykelturen?']],
    ['Var i texten vänder sig någon till en gud?','En puja har två delar: en bön och en gåva. Leta efter båda.'],
    'Kavita tänder en lampa, lägger fram en blomma och ber. Blomman och ljuset är gåvor. Många hinduer gör puja hemma, och en del gör den i templet.', KAV),
  V('Vad visar syskonen i texten om att vara hindu?', 'Man kan vara hindu på flera sätt.',
    [['Man måste be till en gud varje dag.','Vem i texten gör inte det? Vad kallar Nikhil sig själv?'],['Man blir hindu först i ett tempel.','Hur ofta går Nikhil dit? Och vad gör Kavita hemma?']],
    ['Vad är olika i hur Kavita och Nikhil lever?','Läs det Nikhil säger sist. Hur stämmer det med det han gör?'],
    'Kavita ber varje morgon, och Nikhil går till templet ibland. Båda är hinduer. Det finns ingen vana som alla hinduer måste ha gemensam.', KAV),
  V('Karma är tanken att det man gör får följder, nu eller i ett nästa liv. Vem tänker på karma?', 'Meera, som vill handla väl och tror att det formar framtiden',
    [['Jon, som kastar en tärning och hoppas att få tur i spelet','Kan Jon påverka tärningen med det han gör mot andra?'],['Elsa, som tror att allt redan är bestämt och inte går att ändra','Kan Elsa då påverka något med det Elsa gör?']],
    ['Vem tänker på sina egna handlingar?','Skilj på tur, på sådant som är bestämt och på det man själv gör.'],
    'Karma handlar om de egna handlingarna och vad de leder till. Karma betyder alltså inte tur, och inte att allt är bestämt. Tanken finns i flera religioner från Indien.'),
  O('En familj gör puja, alltså ber och ger en gåva till en gud. Ordna det som händer.', ['Familjen äter frukten tillsammans.','Farmor sköljer frukten och lägger den på ett fat.','Fatet ställs framför gudabilden, och alla ber.'], 'BCA',
    ['Vad måste göras innan fatet kan ställas fram?','Frukten är först en gåva till guden. När kan familjen äta den?'],
    'Frukten görs i ordning (B), ges som gåva (C) och delas sedan (A). Mat som har getts till en gud kallas prasad. Många ser den som välsignad.', 'Vad händer med frukten innan någon äter av den?'),
  T('Många hinduer tror att något inom varje levande varelse finns kvar när kroppen dör. På svenska säger man ofta själen. Vilket ord används i hinduismen?', 'atman', ['ātman','atma','en atman','atmán'],
    [['brahman','Brahman är den gudomliga kraften i allt. Vilket ord gäller det inre hos en enda varelse?'],['karma','Karma handlar om handlingar och följder. Vad kallas det som finns inom varje varelse?'],['samsara','Samsara är kretsloppet av liv. Vad är det som föds på nytt i kretsloppet?']],
    ['Vilket av ämnesorden handlar om den enskilda människans inre?','Ordet har fem bokstäver och börjar på A.'],
    'Ordet är atman. Många hinduer tror att atman föds på nytt i en ny kropp. En del menar att atman och Brahman är samma sak, andra att de är två.', 'Tänk på ordet för det inre som lever vidare. Vilket ord på A är det?'),
  V('Tabellen visar tre hinduer. Vem visar sin tro mest genom att göra något för andra människor?', 'Suresh',
    [['Anita','Vad gör Anita, enligt tabellen? Vem är det riktat till?'],['Gopal','Vad gör Gopal, enligt tabellen? Behövs det någon annan för det?']],
    ['Vilken rad handlar om att hjälpa någon?','Läs den högra kolumnen. Skilj på bön, eget lugn och hjälp.'],
    'Suresh lagar mat åt andra. Anita ber, och Gopal sitter stilla och samlar tankarna. Alla tre är vanliga sätt att leva som hindu.',
    TABELL('Tre hinduer (skrivet för övningen)', ['Namn','En vanlig vecka'], [['Anita','sjunger böner i templet'],['Gopal','mediterar ensam på morgonen'],['Suresh','lagar mat åt dem som behöver']])),
  N('Navaratri är en högtid som en del hinduer firar i nio nätter. Ett tempel tänder 12 nya lampor varje natt. Hur många lampor tänds sammanlagt?', 108,
    [[21,'Du har lagt ihop talen. Hur många lampor blir det om det är 12 varje natt?'],[96,'Du har räknat med åtta nätter. Hur många nätter varar högtiden?'],[120,'Du har räknat med tio nätter. Hur många nätter varar högtiden?']],
    ['Hur många gånger tänds 12 lampor?','Räkna 12 lampor för varje natt.'],
    '12 · 9 = 108 lampor. Högtiden firas på många sätt. I en del områden dansar man, och i andra fastar man.'),
  V('Dharma är att göra det som är rätt i den roll man har. Arjun är lärare. Vad kan vara Arjuns dharma på arbetet?', 'Att behandla alla elever rättvist',
    [['Att få högre lön än de andra','Är det en plikt mot någon, eller något Arjun själv vill ha?'],['Att bara ta upp det som Arjun gillar','Är det något som eleverna kan förvänta sig?']],
    ['Vad har en lärare ansvar för?','Leta efter det som andra kan förvänta sig av Arjun som lärare.'],
    'Dharma beror på vem man är och vilken uppgift man har. En förälder, en domare och en lärare har olika plikter. Därför finns ingen lista som passar alla.'),
  V('Hugo letar efter namnet på den som startade hinduismen. Hugo hittar inget namn. Vad är den bästa förklaringen?', 'Den växte fram ur många traditioner.',
    [['Den startades av en präst vars namn är bortglömt.','Måste en religion ha börjat med en enda person?'],['Den bestämdes av ledare på ett gemensamt möte.','Har hinduismen någon ledning för alla?']],
    ['Måste alla religioner börja med en enda person?','Jämför med ett språk. Vem hittade på svenskan?'],
    'Hinduismen har ingen gemensam grundare. Den har vuxit fram i Indien under tusentals år. Det är ett skäl till att den ser så olika ut.')
];
const K2 = [
  V('Vad menar mormor Asha med ”strålar från samma sol”?', 'Gudarna är olika uttryck för något gemensamt.',
    [['Gudarna har skapat solen och strålarna.','Asha använder en bild. Vad har strålarna gemensamt?'],['En av gudarna är viktigare än de andra.','Säger Asha att någon stråle är starkare än de andra?']],
    ['Vad är lika för alla strålar, och vad är olika?','Byt ut ordet ”strålar” mot ”gudar”. Vad skulle solen då vara?'],
    'Strålarna är många, men de kommer från samma källa. Så tänker många hinduer om gudarna. De har olika namn men hör ihop.', KUS),
  V('Dev och Prakash tror båda på något gudomligt. Vad är den största skillnaden mellan dem?', 'Dev ser en person, men Prakash ser en kraft.',
    [['Dev tror på flera gudar, men Prakash på en.','Hur många gudar säger Dev att det finns?'],['Dev ber hemma, men Prakash ber i ett tempel.','Står det i texten var någon av dem ber?']],
    ['Vilket namn använder Dev, och vilket ord använder Prakash?','Leta efter hur Prakash beskriver Gud. Vad säger han att Gud inte är?'],
    'Dev talar om Gud som en person med ett namn, Durga. Prakash talar om Brahman, en kraft i allt. Båda sätten finns inom hinduismen.', KUS),
  V('En gammal hinduisk text berättar om salt som löses i vatten. Saltet syns inte, men det smakar salt i varje droppe. Bilden ska förklara Brahman, den gudomliga kraften. Vad säger den?', 'Kraften finns överallt fast den inte syns.',
    [['Kraften försvinner när man letar efter den.','Är saltet borta när det har lösts i vattnet? Hur märks det?'],['Kraften finns bara på vissa heliga platser.','Hur smakar en droppe från ytan och en från botten?']],
    ['Var i glaset finns saltet?','Byt ut vattnet mot världen och saltet mot Brahman.'],
    'Varje droppe är salt fast ögat inte ser det. På samma sätt menar många hinduer att Brahman finns i allt som finns.'),
  V('Samsara är kretsloppet där själen föds, lever, dör och föds igen. Moksha är att bli fri från det. Vilken bild passar bäst för moksha?', 'En flod når havet och blir en del av det.',
    [['Ett hjul rullar vidare utan att stanna.','Kommer hjulet någonsin ut ur sin rörelse?'],['Ett träd får nya blad varje vår.','Slutar bladen att komma tillbaka?']],
    ['Vilken bild beskriver något som upprepas, och vilken beskriver ett mål?','Moksha är slutet på en upprepning. Var hittar du ett slut?'],
    'Floden slutar vara skild från havet. Bilden används i gamla hinduiska texter. Hjulet och bladen passar i stället för samsara, som upprepas.'),
  O('Så beskriver många hinduer vägen genom samsara, livets kretslopp, fram till friheten moksha. Börja med ett liv som pågår.', ['Själen lämnar kroppen när den dör.','Efter många liv blir själen fri.','En människa lever, och handlingarna får följder.','Själen föds i en ny kropp.'], 'CADB',
    ['Vad händer med kroppen till sist i varje liv?','Moksha kommer efter många varv. Vilken rad hör till slutet?'],
    'Först ett liv med handlingar (C), sedan död (A) och ny födelse (D). Efter många varv kan själen bli fri (B). Handlingarna kallas karma.', 'Vilken rad beskriver livet, vilken beskriver döden och vilken beskriver det som kommer efteråt?'),
  V('Tabellen visar tre vägar till moksha, att bli fri från livets kretslopp. Nila sjunger varje kväll kärlekssånger till guden Krishna. Vilken väg passar det med?', 'Hängivenhet',
    [['Kunskap','Vad ägnar sig den åt som väljer den vägen, enligt tabellen? Gör Nila det?'],['Handling','Vem riktar man sig till på den vägen, enligt tabellen? Vem riktar sig Nila till?']],
    ['Vad är det för känsla i det Nila gör?','Jämför Nilas kvällar med varje rad i den högra kolumnen.'],
    'Hängivenhet kallas bhakti. Det är att älska en gud, till exempel med sång. Många hinduer följer den vägen, och en del blandar flera.',
    TABELL('Tre vägar', ['Väg','Vad man gör'], [['Kunskap','studerar och tänker för att förstå'],['Handling','gör sin plikt utan att vilja ha något för det'],['Hängivenhet','visar en gud sin kärlek']])),
  N('En stor undersökning från 2021 handlade om religion i Indien. 44 av 100 hinduer sade att de var vegetarianer. En by har 250 hinduer. Hur många är vegetarianer om det är lika vanligt där?', 110,
    [[44,'Det är antalet av 100 personer. Hur många är det av 250?'],[140,'Det är de som inte är vegetarianer. Vad frågas det efter?'],[88,'Det är antalet av 200 personer. Vad gör du med de sista 50?']],
    ['Hur många är det av 200? Och av 50?','250 är två och ett halvt hundra. Räkna för varje hundra.'],
    '44 + 44 + 22 = 110. Mer än hälften är alltså inte vegetarianer. En del av dem låter ändå bli vissa sorters kött.'),
  V('Ahimsa betyder att inte skada levande varelser. Priya äter därför inte kött. Sanjay äter fisk, men försöker att aldrig såra någon med ord. Vad visar de två?', 'Samma tanke kan leda till olika val.',
    [['Bara en av dem har förstått tanken.','Försöker båda att undvika att skada? På vilket sätt?'],['Tanken gäller mat men inte människor.','Vem försöker Sanjay att inte såra?']],
    ['Vad försöker båda att undvika?','Skriv en mening om vad som är lika och en om vad som är olika.'],
    'Båda vill låta bli att skada, men de gör det på olika områden. Hinduer tolkar ahimsa på många sätt. Tanken finns också i buddhism och jainism.'),
  V('Olle säger: ”Hinduer har så många gudar. Då kan ingen hindu tro på en enda Gud.” Vad har Olle missat?', 'Flera gudar kan vara sidor av en och samma Gud.',
    [['De flesta hinduer har slutat att tro på gudar.','Handlar Olles misstag om hur många som tror, eller om hur man ser på gudarna?'],['Alla hinduer ber till samma gud med samma namn.','Finns det ett enda namn som alla använder?']],
    ['Kan en person ha flera namn och roller?','Tänk på någon som är både syster, chef och målvakt. Hur många personer är det?'],
    'I undersökningar i Indien säger många hinduer just så: en Gud som visar sig på många sätt. Andra ser gudarna som skilda. Båda svaren finns.')
];
const K3 = [
  V('Vad vill Ravi att karma inte ska användas till?', 'Att förklara varför någon annan har det tungt',
    [['Att fundera över sina egna misstag en kväll','Vad säger Ravi att karma är till för?'],['Att välja hur man ska handla mot andra','Skulle Ravi vara emot det? Vad gör Ravi själv när någon behöver hjälp?']],
    ['Vilka handlingar vill Ravi granska?','Skilj på att titta på sig själv och att döma någon annan.'],
    'Ravi använder karma som en spegel för de egna handlingarna. En sjukdom är aldrig ett bevis för att någon har gjort fel, och ingen har förtjänat den. Många hinduer säger som Ravi.', KAR),
  V('Lata, Ravi och Sunita är olika säkra på sin tro. Vad har de ändå gemensamt?', 'De ser karma som en tanke om ansvar.',
    [['De ser karma som ett löfte om lycka.','Säger någon av dem att det kommer att gå bra för en?'],['De ser karma som ett bevis för nästa liv.','Vad säger Sunita om ett nästa liv?']],
    ['Vad säger var och en att karma får dem att göra eller tänka?','Pröva varje svar mot alla tre rösterna. Det räcker att en av dem säger emot.'],
    'Lata talar om sina val och Ravi om sina handlingar. Sunita säger att allt man gör har betydelse. Sunita är osäker på nästa liv men har ändå nytta av tanken.', KAR),
  V('En elev skriver: ”Buddhism är en sorts hinduism, för båda talar om karma och återfödelse.” Vilken rad i tabellen talar mest emot det?', 'Raden om själen',
    [['Raden om livet','Är de två rutorna på den raden olika?'],['Raden om karma','Är de två rutorna på den raden olika?']],
    ['På vilken rad säger religionerna emot varandra?','Rader som är lika stöder eleven. Leta efter en rad som gör tvärtom.'],
    'Många hinduer tror på en själ som består. Buddhismen lär att inget jag är evigt. Religionerna har vuxit fram i samma del av världen men är två olika religioner.',
    TABELL('Två religioner från Indien', ['','Hinduism','Buddhism'], [['Livet','återfödelse','återfödelse'],['Karma','viktig','viktig'],['Själen','lever kvar','ingen evig']])),
  V('Kast är grupper som människor föds in i, och de har gett olika rättigheter. Sedan 1950 får staten i Indien inte diskriminera någon för kast. Ändå blir en del illa behandlade för sin kast i dag. Vad visar det?', 'En lag ändrar inte alla vanor direkt.',
    [['Lagen har inte betytt något för människor.','Vad kan den som blir orättvist behandlad göra i dag, som inte gick förut?'],['Diskriminering är tillåten om många gör den.','Vad säger lagen? Ändras den av hur många som bryter mot den?']],
    ['Vad ändras snabbt, och vad tar lång tid?','Skilj på vad lagen säger och vad människor gör.'],
    'Lagen ger skydd och rätt att klaga. Men vanor lever kvar längre. Många hinduer arbetar mot orättvisor som bygger på kast, och det gör andra i Indien också.'),
  V('Några har försvarat kast, alltså indelningen i grupper från födseln, med hjälp av hinduiska texter. Andra hinduer har stöttat sig på hinduiska texter i kampen mot kast. Vad kan man lära sig av det?', 'Vad en religion betyder beror också på hur den tolkas.',
    [['Gamla texter saknar betydelse för hur människor lever nu.','Varför skulle båda sidor använda texterna om de inte betydde något?'],['Den som läser texterna noga kommer alltid till samma svar.','Hur många olika svar finns i frågan?']],
    ['Vad använder båda sidorna?','Samma texter men motsatta slutsatser. Var uppstår skillnaden?'],
    'Texterna är många och gamla. Människor väljer vilka delar de lyfter fram och hur de förstår dem. Så är det i alla religioner med heliga texter.'),
  V('En klass frågar hinduer i Sverige: ”Hur ofta går du till templet?” Åtta av tio svarar ”nästan aldrig”. Klassen skriver att de flesta inte bryr sig om sin religion. Vad har klassen missat?', 'Att många ber vid ett altare hemma',
    [['Att tempel bara är öppna för präster','Vem svarade i så fall på frågan? Finns det besökare i templen?'],['Att tio svar är för många att räkna på','Är problemet att klassen har för många svar eller att frågan är för smal?']],
    ['Mäter frågan hur viktig religionen är, eller något annat?','Tänk på var man kan be. Vilka platser frågade klassen inte om?'],
    'Frågan mäter tempelbesök, inte tro. Många hinduer har sin plats för bön hemma, och på många orter saknas tempel. En bättre fråga är: ”På vilka sätt är religionen viktig för dig?”'),
  N('En förening frågade 50 hinduer. 28 av dem ber hemma varje dag. 15 går till templet varje månad. 9 av dem gör båda sakerna. Hur många gör varken det ena eller det andra?', 16,
    [[7,'Du har räknat de nio två gånger. Hur många personer gör minst en av sakerna?'],[22,'Det är alla som inte ber hemma varje dag. Hur många av dem går till templet varje månad?'],[34,'Det är de som gör minst en av sakerna. Vad frågas det efter?']],
    ['Hur många går till templet varje månad utan att be hemma varje dag?','Räkna först ut hur många som gör minst en av sakerna. De nio ska bara räknas en gång.'],
    '15 − 9 = 6 går bara till templet. 28 + 6 = 34 gör minst en av sakerna. 50 − 34 = 16. De kan ändå vara hinduer på andra sätt.'),
  V('Tabellen visar vad många minns under ljusfesten diwali i två områden i Indien. Vilken förklaring är rimligast?', 'Samma högtid har knutits till berättelser som är viktiga på platsen.',
    [['Ett av områdena har glömt bort vad högtiden egentligen handlar om.','Finns det en enda rätt berättelse för alla? Vad vet vi om hinduismens början?'],['Högtiden handlar bara om ljus, och därför spelar berättelsen ingen roll.','Varför skulle människor då berätta om Rama och Kali just den kvällen?']],
    ['Vad är lika, och vad är olika i de två områdena?','Hinduismen har ingen gemensam ledning. Hur kan en högtid då utvecklas på olika platser?'],
    'Ljusen är gemensamma, men berättelserna skiljer sig. Också jainer och sikher firar vid samma tid av egna skäl. En högtid kan bära flera berättelser.',
    TABELL('Diwali på två platser', ['Område','Vad många minns'], [['Norra Indien','Rama kommer hem efter lång tid'],['Bengalen','gudinnan Kali är stark och skyddar']])),
  V('Ordet dharma har översatts på många sätt: plikt, lag, ordning, religion och rätt sätt att leva. Många forskare skriver därför bara dharma. Vad är det bästa skälet?', 'Inget svenskt ord täcker hela betydelsen.',
    [['Ordet är för heligt för att översättas.','Det har ju översatts flera gånger. Vad är problemet med översättningarna?'],['Ingen vet längre vad ordet betyder.','Är fem ungefärliga ord ett tecken på att ingen vet, eller på något annat?']],
    ['Varför har samma ord fått fem översättningar?','Pröva att byta ut dharma mot bara ”lag”. Vad försvinner?'],
    'Varje svenskt ord fångar en del. Därför behåller man ordet och förklarar det. Så gör man ofta med viktiga ord från andra språk.')
];

omrade({ arskurs:7, amne:'religionskunskap', omrade:'religioner-och-andra-livsaskadningar', namn:'Religioner och andra livsåskådningar',
  vadKanDu:[
    { del:'religion-ak7-hinduismen', spar:1, uppgift:K1[2] }, { del:'religion-ak7-hinduismen', spar:1, uppgift:K1[5] },
    { del:'religion-ak7-hinduismen', spar:2, uppgift:K2[2] }, { del:'religion-ak7-hinduismen', spar:2, uppgift:K2[5] },
    { del:'religion-ak7-hinduismen', spar:3, uppgift:K3[2] }, { del:'religion-ak7-hinduismen', spar:3, uppgift:K3[5] }
  ],
  delar:{
    'religion-ak7-hinduismen': {
      titel:'Hinduismen',
      forklaring:[
        'Hinduismen har vuxit fram i Indien under tusentals år. Den har ingen gemensam grundare och ingen ledare för alla. Därför lever och tror hinduer på många olika sätt.',
        'Många hinduer tror på [[Brahman]], en gudomlig kraft som finns i allt. Kraften kan visa sig som många gudar, till exempel Shiva, Lakshmi och Krishna. En del ber till flera gudar. Andra ber till en enda Gud. Man ber ofta hemma, i en stund som kallas [[puja]].',
        'Inom varje levande varelse finns [[atman]], själen. Många hinduer tror att själen föds på nytt efter döden. Det kretsloppet kallas [[samsara]]. Det man gör får följder, och det kallas [[karma]]. Karma handlar om de egna handlingarna. Det är inte ett sätt att döma andra.',
        '[[Dharma]] är att göra det som är rätt i den roll man har. Målet för många är [[moksha]], att själen till slut blir fri från kretsloppet.'
      ],
      exempel:{ titel:'Exempel: Så använder du ämnesorden', steg:[
        'Deepa plockar upp skräp i parken utan att någon ser det.',
        'Fråga först: Vad gör Deepa? En god handling. Många hinduer menar att den får följder. Det är karma.',
        'Fråga sedan: Varför gör Deepa det? Kanske därför att det är rätt för den som bor där. Det är dharma.',
        'Skriv försiktigt: ”En hindu kan se handlingen som en del av sin dharma.” Då säger du inte att alla tänker så.'] },
      ord:{ 'brahman':'Den gudomliga kraften i allt, enligt många hinduer.', 'puja':'En stund då man ber och ger en gåva till en gud, hemma eller i ett tempel.', 'atman':'Själen, det inre i varje levande varelse.', 'samsara':'Kretsloppet där själen föds, lever, dör och föds på nytt.',
        'karma':'Tanken att det man gör får följder, i det här livet eller i ett nästa.', 'dharma':'Att göra det som är rätt i den roll man har. Ordet kan också betyda ordning och lag.', 'moksha':'Att bli fri från kretsloppet samsara.', 'ahimsa':'Att inte skada levande varelser.',
        'prasad':'Mat som har getts till en gud och sedan delas.', 'bhakti':'Hängivenhet, att visa en gud sin kärlek.', 'hängivenhet':'Stark kärlek och trohet.', 'kast':'Grupper som människor föds in i. Indelningen har gett olika rättigheter. Staten i Indien får inte diskriminera någon för kast.',
        'diskriminera':'Att behandla någon sämre, till exempel för religion eller ursprung.', 'diwali':'En ljusfest på hösten.', 'navaratri':'En högtid som varar i nio nätter.', 'altare':'En plats för bön och gåvor.', 'meditera':'Att sitta stilla och samla tankarna.', 'jainism':'En religion från Indien där ahimsa är mycket viktigt.', 'vegetarian':'En person som inte äter kött eller fisk.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En text på nätet börjar så här: ”Hinduer tror på samma sak och lever på samma sätt.” Skriv ett svar som förklarar varför det inte stämmer. Använd minst två av orden Brahman, puja, karma, dharma och moksha. Skriv 6–8 meningar.',
        checklista:['Jag ger minst två exempel på hur hinduer kan tro eller leva olika.','Jag använder och förklarar minst två ämnesord.','Jag skriver ”många” eller ”en del”, inte ”alla”.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det stämmer inte, för hinduismen har ingen gemensam … Många hinduer …, men en del …',
        modell:{
          1:'Det stämmer inte att hinduer tror på samma sak. Hinduismen har ingen gemensam ledare. Många hinduer ber till flera gudar. En del ber till en enda Gud. Många gör puja, alltså ber och ger en gåva till en gud. En del gör det hemma varje dag, och andra går till ett tempel ibland. Många tänker på karma, att det man gör får följder.',
          2:'Texten stämmer inte, för hinduer kan tro och leva på olika sätt. Ett skäl är att hinduismen inte har någon gemensam grundare eller ledare. Många hinduer tror på Brahman, en gudomlig kraft som finns i allt. För en del visar sig kraften i många gudar, men andra ber till en enda Gud. Vardagen ser också olika ut. En del gör puja varje morgon. Då ber de och ger en gåva till en gud. Andra gör det bara vid högtider.',
          3:'Påståendet är för enkelt, för hinduismen har vuxit fram på många platser under lång tid. Ingen ledare bestämmer vad alla ska tro. Många hinduer talar om Brahman, en gudomlig kraft i allt. Andra ser sin gud som en person. Också samma ämnesord kan leda till olika liv. Dharma betyder att göra det som är rätt i sin roll. En förälder och en domare har därför olika plikter. Den som skriver om hinduer bör alltså skriva ”många” eller ”en del”.'
        }
      }
    }
  }
});

})();
/* === SLUT: religioner-och-andra-livsaskadningar === */

/* === OMRÅDE: religion-och-samhalle === */
/* Religionskunskap åk 7: Religion och samhälle. Fakta kontrollerade 2026-12-25. */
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

const KLO = TEXT('”Kyrkklockan i Björkby tystnar” (skriven för övningen)', 'Från björkbynytt.example, 3 maj.',
  'I hundra år har klockan ringt mitt på dagen varje lördag. Nu blir det tyst. En bult har spruckit, och klockan måste lagas.',
  '– Arbetet tar tre veckor, säger vaktmästaren Rakel Lund. Sedan ringer den som vanligt igen.', 'Grannen Idris Omar brukar ställa in sin köksklocka efter den.',
  '– Jag får väl titta på mobilen så länge, säger Idris och skrattar.', 'I slutet av maj ska klockan ringa på nytt.');
const TVA = { figure: TEXT('Kvarnbyposten (skriven för övningen)', '”Efter åtta år öppnar templet”', 'På lördag öppnar det nya buddhistiska templet på Ängsgatan. Föreningen har samlat pengar i åtta år.',
  '– Jag bar själv takpannor, säger medlemmen Linh Tran. Nu får vi en plats där både unga och gamla kan mötas.', 'Alla som är nyfikna får komma in och dricka te. En grupp ungdomar visar runt och svarar på frågor.').figure
  + TEXT('Snabbt Kvarnby (skriven för övningen)', '”Grannar trötta på byggbuller”', 'I åtta månader har Ängsgatan varit full av lastbilar. På lördag öppnar det buddhistiska templet, och då är bygget slut.',
  '– Det har bullrat från klockan sju varje morgon, säger grannen Sven Ek.', 'Kommunen säger att bygget har följt reglerna. Två andra grannar säger att de inte har störts. En av dem ska gå på öppningen.').figure };
const RED = TEXT('Redaktören räknar (skriven för övningen)', 'Nadia Holm är redaktör på en lokaltidning. En redaktör bestämmer vad som ska skrivas. En dag räknade Nadia alla texter om religion från det senaste året.',
  '– Vi hade 30 texter, berättar Nadia. 24 av dem handlade om högtider. Jag blev förvånad. Människor lever ju hela året.',
  'Nadia frågade sina reportrar varför. En svarade att en högtid har ett datum. Då är den enkel att planera. En annan sade att nästan ingen hör av sig om vanliga dagar.',
  'Nu provar tidningen något nytt. När den skriver om bussar, bibliotek eller fotboll intervjuar den fler sorters människor. En av dem var Yaron, som är jude och snickare. Yaron fick svara på frågor om dyrare virke.',
  '– Ingen frågade om sabbaten, säger Yaron. Det var skönt. Jag kan faktiskt mer om virke.',
  'Nadia tänker räkna igen nästa år.');

const K1 = [
  V('Rubriken i texten är ”Kyrkklockan i Björkby tystnar”. Vad kan den som bara läser rubriken tro?', 'Att klockan inte ska ringa mer',
    [['Att klockan har ringt i hundra år','Står det om hundra år i rubriken eller i texten?'],['Att klockan lagas i tre veckor','Hur får man veta det? Räcker rubriken?']],
    ['Vad får du veta först när du läser hela texten?','Täck över texten och läs bara rubriken. Hur länge låter det som att tystnaden varar?'],
    'Rubriken säger inte att tystnaden är kort. Först i texten står det att klockan lagas och ringer igen. Därför behöver man läsa mer än rubriken.', KLO),
  V('Tidningen valde rubriken ”Kyrkklockan i Björkby tystnar”. En annan rubrik hade varit ”Klockan lagas i tre veckor”. Vad är det troligaste skälet till valet?', 'Den första gör läsaren nyfiken.',
    [['Den första är mer noggrann.','Vilken av rubrikerna säger vad som har hänt och hur länge?'],['Den första är kortare att läsa.','Räkna orden i de två rubrikerna. Är skillnaden stor?']],
    ['Vad vill en tidning att du gör när du har sett rubriken?','Vilken av rubrikerna får dig att undra vad som har hänt?'],
    'En rubrik ska få någon att läsa vidare. ”Tystnar” väcker frågor. Rubriken är inte falsk, men den utelämnar det viktigaste.', KLO),
  T('Ett inlägg visar tre sikher på cykel. Under bilden står: ”Sikher älskar att cykla!” Skribenten har sett tre personer men uttalar sig om alla. Vad kallas det? Ordet börjar på general…', 'generalisering', ['en generalisering','generalisera','generaliserar','att generalisera','generaliseringen','generalisering.'],
    [['general','En general är en officer. Vad kallas det när man säger något om alla i en grupp?'],['fördom','En fördom är en åsikt som man har i förväg. Vilket ord på general… beskriver steget från några till alla?']],
    ['Hur många har skribenten sett, och hur många handlar meningen om?','Samma början finns i ordet generell, som betyder allmän. Lägg till ett slut som passar för en handling.'],
    'Det kallas generalisering. Tre personer kan inte visa hur alla är. ”Tre glada cyklister” hade stämt bättre.', 'Vilket ord betyder att man säger något om alla efter att ha sett några få?'),
  V('Tre avsändare skriver om samma hinduiska tempel. En avsändare är den som står bakom en text. Vem av dem vill troligen mest att du ska köpa något?', 'Resebyrån',
    [['Föreningen','Vad vill föreningen att du ska göra, enligt tabellen? Kostar det något?'],['Lokaltidningen','Vad berättar lokaltidningen? Säljer den något med just den meningen?']],
    ['Vad tjänar varje avsändare på att du läser?','Läs den högra kolumnen. Vilken mening liknar reklam?'],
    'Resebyrån säljer resor och väljer därför de vackraste orden. Det betyder inte att den ljuger. Men man behöver veta vem som skriver och varför.',
    TABELL('Tre texter om ett tempel (skrivet för övningen)', ['Avsändare','Text'], [['Föreningen','Välkommen på gratis guidning!'],['Lokaltidningen','Templet får nytt tak i höst.'],['Resebyrån','Boka årets vackraste tempelresa!']])),
  V('Tre saker händer hos en buddhistisk förening samma vecka. Vilken av dem blir troligen en nyhet i lokaltidningen?', 'En klocka på två ton lyfts på plats med en kran.',
    [['På tisdagen mediterar tio medlemmar, som varje vecka.','Vad är nytt med en tisdag som är som alla andra?'],['På onsdagen dricker medlemmarna te efter städningen.','Vad skulle en läsare utanför föreningen vilja veta om det?']],
    ['Vad händer nästan aldrig?','Redaktioner letar efter det som är nytt och ovanligt. Vilken händelse passar in på det?'],
    'Att välja vad som blir en nyhet kallas nyhetsvärdering. Det ovanliga vinner ofta. De andra två händelserna är vanligare men syns inte.'),
  O('En uppgift ändras lite varje gång den sprids. Ordna från det som sades först till det som ligger längst från sanningen.', ['Ett konto skriver: ”Moskén har slutat med språkkurser!”','Imamen säger: ”Kvällens språkkurs är inställd, för läraren är sjuk.”','En sajt skriver: ”Ingen språkkurs i moskén.”'], 'BCA',
    ['Vem var med och vet vad som hände?','Leta efter vilka upplysningar som försvinner för varje steg: kvällen, läraren, ordet inställd.'],
    'Imamen talar om en enda kväll (B). Sajten tappar bort orsaken (C). Kontot gör en kväll till för alltid (A). Kursen finns alltså kvar.', 'Vilken mening har flest upplysningar kvar, och vilken påstår mest?'),
  V('En nyhet handlar om en judisk sommarfestival i en svensk park i juni. Bilden till är en svartvit gata från 1920-talet. Vad kan läsaren få för felaktig bild?', 'Att judiskt liv bara hör till det förflutna',
    [['Att festivalen ska vara inomhus i år','Visar en gata något om inne eller ute? Vad är det som är gammalt i bilden?'],['Att festivalen är dyrare än förra året','Säger bilden något om priset? Vilken tid visar den?']],
    ['Från vilken tid är bilden, och från vilken tid är nyheten?','En bild säger också något. Vad säger en gammal bild om när något händer?'],
    'Festivalen händer nu, men bilden visar något som var för hundra år sedan. En bild från parken hade passat bättre. Bilder ska stämma med innehållet.'),
  N('Diagrammet visar vad en tidnings texter om religion handlade om under ett år. Hur många av texterna handlade om något annat än vardagen?', 20,
    [[4,'Det är texterna om vardagen. Vad frågas det efter?'],[24,'Det är alla texter. Vilka ska inte räknas med?'],[12,'Det är bara högtiderna. Vilken stapel till hör till ”annat än vardagen”?']],
    ['Vilka staplar ska räknas med?','Läs av de två staplar som inte gäller vardagen. Lägg ihop dem.'],
    '12 + 8 = 20 texter. Bara 4 handlade om vardagen. Den som läser tidningen kan tro att religion mest är fester och byggen.',
    STAPLAR('Texter (skrivet för övningen)', 'antal', 12, 4, [['högtider',12],['byggen',8],['vardag',4]])),
  V('En tidning skriver om humanisternas sommarläger för unga. Den har intervjuat två grannar och en busschaufför. Vems röst saknas mest?', 'Någon som var med på lägret',
    [['En granne till som bor nära vägen','Hur många grannar har redan svarat? Vad vet de om lägret?'],['Någon som arbetar på tidningen','Vet tidningen mer om lägret än de som var där?']],
    ['Vilka handlar texten om?','Titta på vilka som har svarat. Vad kan de inte berätta om?'],
    'Grannarna kan berätta om ljud och bilar. Bara de unga och ledarna vet hur lägret var. Den som en text handlar om ska få komma till tals.')
];
const K2 = [
  V('Tidningarna skriver om samma tempel men har olika vinkel. En vinkel är det håll man ser en händelse från. Vad är det som skiljer texterna mest?', 'Vad som får mest plats: glädjen eller bullret',
    [['Vad som är sant: den ena texten ljuger om bygget','Säger texterna emot varandra någonstans? Kan båda stämma?'],['Vad som händer: den ena handlar om ett annat tempel','Jämför gatan och dagen i de två texterna. Är de olika?']],
    ['Vem får prata först i var och en av texterna?','Jämför de två rubrikerna. Vilken känsla ger de?'],
    'Den ena börjar hos Linh, som är glad. Den andra börjar hos Sven, som är trött på ljudet. Båda kan stämma, men läsaren får olika bilder av templet.', TVA),
  V('Du vill veta vad som säkert är sant om templet. Vilken uppgift har starkast stöd i de två texterna?', 'Att templet öppnar på lördag',
    [['Att grannarna är trötta på templet','Hur många grannar säger det, och vad säger de andra två? Är det templet de talar om?'],['Att medlemmarna har burit takpannor','I hur många av texterna står det? Hur många medlemmar säger det?']],
    ['Vilken uppgift står i båda texterna?','Pröva varje svar mot båda. Räkna hur många källor som säger samma sak.'],
    'Två texter med olika vinkel säger samma sak om lördagen. Då är uppgiften säkrare. Bara en granne av tre klagade, och det gällde ljudet från bygget.', TVA),
  V('En tidning har rubriken ”Judisk bagare vann pris för stadens bästa bulle”. Journalister ska inte lyfta fram någons religion när den saknar betydelse. Vilken fråga hjälper redaktionen mest?', '”Har religionen något med priset att göra?”',
    [['”Hur många läsare kommer att klicka på rubriken?”','Säger antalet klick något om hur bagaren behandlas?'],['”Tror de andra som tävlade också på någon gud?”','Behöver man veta det för att skriva om en bulle?']],
    ['Vad handlar nyheten egentligen om?','Stryk ordet ”judisk” ur rubriken. Saknar läsaren något viktigt då?'],
    'Priset gäller bullen. Då räcker det att skriva ”bagare”. Om bullen hade bakats till en judisk högtid kunde religionen ha hört till nyheten.'),
  V('Elin klickar på en video med julsånger i en kyrka. Nästa dag är Elins flöde fullt av kyrkor. Elin börjar tro att nästan alla i Sverige går i kyrkan före jul. Vad har skapat den bilden?', 'Flödet visar mer av det Elin har klickat på.',
    [['Flödet visar vad som är vanligast i landet.','Skulle en person som aldrig klickar på kyrkor få se samma flöde?'],['Flödet visar vad Elins lärare har valt ut.','Vem eller vad väljer ut nästa video i ett flöde?']],
    ['Varför kom kyrkorna just dagen efter klicket?','Tänk på hur ett flöde gissar vad du vill se härnäst.'],
    'Flödet väljer efter vad man brukar titta på. Därför visar det inte hur det är i hela landet. Vill Elin veta det behövs statistik eller flera källor.'),
  V('Vilken rubrik passar bäst till texten?', '”Förening och basketlag delar på hallen”',
    [['”Basketlaget förlorar sin idrottshall”','Tränar laget inte längre, enligt texten? Vad har ändrats?'],['”Föreningen får hallen varje helg i år”','Vilka dagar gäller det, och hur många är de?']],
    ['Vad har de två grupperna kommit fram till?','Pröva varje rubrik mot texten, ord för ord. Vilken lägger inte till något?'],
    'De har kommit överens, och båda får plats. De andra rubrikerna säger mer än vad som står i texten. En av dem får det också att låta som en konflikt.',
    TEXT('Ur en lokaltidning (skriven för övningen)', 'Hinduiska föreningen i Lunda får hyra skolans idrottshall. Det gäller två lördagar i oktober. Där ska föreningen fira en högtid med dans och mat. Basketlaget tränar på söndagarna de veckorna.', '– Vi fick en bra lösning, säger lagets tränare Mira Berg.')),
  O('En rubrik som överdriver kan få långa följder. Ordna det som händer.', ['Många delar rubriken utan att läsa texten.','Redaktionen väljer en rubrik som överdriver.','Sajten rättar rubriken, men få ser rättelsen.','De som ser delningarna tror att rubriken är hela sanningen.'], 'BADC',
    ['Vad måste finnas innan något kan delas?','En rättelse kommer efter felet. Vad hinner hända däremellan?'],
    'Först väljs rubriken (B). Den delas (A), och andra tror på den (D). Sedan kommer rättelsen (C), men då har felet redan nått många.', 'Vad är orsaken till allt det andra? Vad måste ha hänt innan någon kan tro på en delad rubrik?'),
  N('En klass undersökte 40 bilder till texter om religion. 26 av bilderna visade byggnader eller kläder. Resten visade människor i vardagen, till exempel vid ett köksbord. Hur många procent visade vardagen?', 35,
    [[14,'Det är antalet bilder. Hur stor del är det av 40?'],[65,'Det är andelen med byggnader eller kläder. Vad frågas det efter?'],[26,'Det är antalet med byggnader eller kläder. Hur många bilder är kvar?']],
    ['Hur många bilder visade vardagen?','Dela det antalet med 40. Gör sedan om till procent.'],
    '40 − 26 = 14 bilder. 14 / 40 = 0,35, alltså 35 procent. Bilderna visade oftare det som syns utifrån än hur människor lever.'),
  V('En rubrik säger: ”Trots protester byggs kyrkan ut”. I texten står det att en granne av tvåhundra har mejlat en fråga om byggtiden. Vad gör ordet ”protester”?', 'Det gör en fråga till ett stort motstånd.',
    [['Det visar att grannarna har bestämt sig.','Hur många grannar har hört av sig? Vad skrev grannen?'],['Det förklarar varför huset behöver byggas ut.','Säger ordet något om orsaken till bygget?']],
    ['Är en fråga och en protest samma sak?','Jämför rubriken med vad grannen gjorde. Räkna också hur många det var.'],
    'En person har ställt en fråga. ”Protester” betyder att flera är emot. Ett enda ord kan alltså ändra hela bilden av vad som händer.'),
  V('En moské har öppet hus och får 200 besökare. En sajt visar bara en bild på tre tomma stolar vid dörren. Vera säger: ”Bilden är äkta, så den kan inte vara vinklad.” Vad har Vera missat?', 'Att den som tar bilden väljer vad som syns',
    [['Att en äkta bild inte kan tas med en mobil','Spelar kameran någon roll för om bilden är äkta?'],['Att stolarna måste ha ställts dit för bildens skull','Kan bilden vara missvisande även om stolarna alltid står där?']],
    ['Vad finns utanför bildens kant?','Bilden är sann, men vad får läsaren inte veta?'],
    'Bilden visar en liten del av dagen. Den som bara ser stolarna kan tro att ingen kom. En bild kan vara äkta och ändå ge fel intryck.')
];
const K3 = [
  V('Vad är tanken med att låta Yaron svara på frågor om virke?', 'Att visa troende som mer än sin religion',
    [['Att få fler läsare som är snickare','Säger Nadia att tidningen saknar läsare? Vad var det Nadia räknade?'],['Att visa att snickare ofta är troende','Säger texten något om alla snickare? Vad var det Nadia räknade?']],
    ['I vilka texter fick troende vara med förut?','Yaron är expert på något. Vad händer med bilden av en grupp när den syns i alla sorters texter?'],
    'De flesta texterna handlade om högtider. Då syns människor bara som troende. Nu får de också vara snickare, resenärer och fotbollstränare.', RED),
  V('Nadia räknade texterna och såg att 24 av 30 handlade om högtider. Vad får Nadia inte veta med den metoden?', 'Hur texterna beskrev människorna',
    [['Hur ofta tidningen skrev om religion','Hur många texter hittade Nadia på ett år? Svarar det på frågan?'],['Vilket ämne som var det vanligaste','Vad visar talet 24 av 30?']],
    ['Vad kan man räkna, och vad måste man läsa för att förstå?','Två texter om samma högtid kan vara mycket olika. På vilket sätt?'],
    'Att räkna visar hur många och vilka ämnen. Men en text kan vara rättvis eller överdriven, och det syns inte i siffrorna. Nadia behöver läsa också.', RED),
  V('En felaktig uppgift om en församling har spridits. Tre personer talar om ansvar. Vilket argument lägger ansvaret på den som delar?', '”Den som skickar vidare kan läsa hela texten först.”',
    [['”Den som skriver ska kontrollera sina uppgifter.”','Vem är det som skriver? Är det samma person som den som delar?'],['”Den som äger appen kan bromsa det som är falskt.”','Vem äger appen? Är det den som trycker på dela?']],
    ['Vem är det som gör något i varje mening?','Byt ut ”den som” mot en person: en journalist, ett företag eller en användare.'],
    'Alla tre argumenten kan vara rimliga samtidigt. Skribenten, företaget och användaren har var sin del av ansvaret. Frågan om vem som har mest har inget facit.'),
  V('Tabellen visar hur ofta två sajter har intervjuat troende i sina texter om religion. Vilken sajt låter oftast troende komma till tals, och varför?', 'Sajt B, för där är andelen större.',
    [['Sajt A, för den har fler texter.','Hur många av de tjugo texterna har en intervju?'],['Ingen av dem, för antalen är nästan lika.','5 och 6 är nära varandra. Men av hur många texter?']],
    ['Hur stor del av texterna har en intervju hos varje sajt?','Jämför 5 av 20 med 6 av 8. Vilken är störst?'],
    'Sajt A har intervjuer i en fjärdedel av texterna och sajt B i tre fjärdedelar. När grupperna är olika stora måste man jämföra andelar.',
    TABELL('Två sajter (skrivet för övningen)', ['Sajt','Texter','Med intervju'], [['A','20','5'],['B','8','6']])),
  V('Ett reseprogram visar ett hinduiskt tempel. Rösten säger: ”I detta mystiska och uråldriga hus har tiden stått still.” I bild syns familjer som fotar med mobilen och köper glass. Vad gör orden?', 'De får något vanligt att verka främmande.',
    [['De berättar noggrant hur gammalt templet är.','Säger ”uråldriga” något årtal? Hur skulle man säga det noggrant?'],['De visar att programmet är gjort av hinduer.','Kan man veta vem som har gjort programmet av de orden?']],
    ['Stämmer orden med det som syns i bild?','Pröva att använda samma ord om ett bibliotek med mobiler och glass. Vad händer?'],
    'Bilden visar en vanlig dag i nutid. Orden gör platsen till något gåtfullt. Det låter fint, men besökarna framstår som annorlunda än tittaren.'),
  N('En sajt publicerade 80 texter om religion på ett år. Tre fjärdedelar handlade om högtider. I en tredjedel av de texterna fick någon som firar berätta. I hur många texter om högtider fick ingen som firar berätta?', 40,
    [[60,'Det är alla texter om högtider. I hur många av dem fick någon berätta?'],[20,'Det är texterna där någon fick berätta. Vad frågas det efter?'],[53,'Räkna först ut hur många av de 80 texterna som handlade om högtider. Vad är en tredjedel av det?']],
    ['Hur många av de 80 texterna handlade om högtider?','Räkna ut en tredjedel av högtidstexterna. Hur många blir då kvar?'],
    '80 / 4 · 3 = 60 texter om högtider. 60 / 3 = 20 hade en röst från någon som firar. 60 − 20 = 40 hade ingen sådan röst.'),
  V('En kyrka och en förening för humanister lagar soppa tillsammans varje torsdag. En tidning skriver: ”Kyrkan bjuder på soppa”. Allt i texten är sant, men humanisterna nämns inte. Vad blir följden av att de inte är med?', 'Läsaren tror att en grupp gör allt arbete.',
    [['Läsaren tror att soppan är till för troende.','Säger rubriken något om vem som får äta?'],['Läsaren får veta mer än vad som behövs.','Är det något för mycket i texten, eller fattas det något?']],
    ['Vad får läsaren inte veta?','En text kan ge fel bild utan att innehålla ett enda fel. Hur då?'],
    'Det som utelämnas påverkar bilden lika mycket som det som skrivs. En bättre rubrik är: ”Kyrkan och humanisterna lagar soppa ihop”.'),
  V('En text lyder: ”Sikherna i Backa firar högtiden vaisakhi. De sjunger och äter. Det är deras viktigaste dag.” Vilken ändring gör texten mer allsidig, alltså visar fler sidor?', 'Låta två medlemmar berätta hur de firar',
    [['Lägga till en större bild med starka färger','Vad får läsaren veta om människorna av en större bild?'],['Byta ut ordet ”firar” mot ”högtidlighåller”','Ändrar ett finare ord vilka som får berätta?']],
    ['Vems ord är det i texten nu?','Texten säger samma sak om alla. Hur kan läsaren få se att det finns skillnader?'],
    'Nu talar bara skribenten, och alla låter likadana. Med två röster syns det att människor i samma grupp kan göra olika.'),
  V('En forskare jämför inlägg om religion. Av de tio mest delade väckte nio ilska eller förvåning. Av tio inlägg som valdes med lottning gjorde två det. Vilken slutsats passar bäst?', 'Inlägg med starka känslor delas oftare än andra.',
    [['De flesta inlägg om religion är fulla av starka känslor.','Vilka tio inlägg visar hur det brukar vara, de mest delade eller de lottade?'],['Människor som är religiösa blir ofta arga på nätet.','Vet forskaren vem som har skrivit eller delat inläggen?']],
    ['Vad är skillnaden mellan de två grupperna av inlägg?','De lottade visar hur inlägg brukar vara. Vad är annorlunda hos dem som sprids mest?'],
    'Bland alla inlägg är starka känslor ovanliga. Bland de mest delade är de vanliga. Därför visar det som syns mest inte hur det brukar vara.')
];

omrade({ arskurs:7, amne:'religionskunskap', omrade:'religion-och-samhalle', namn:'Religion och samhälle',
  vadKanDu:[
    { del:'religion-ak7-religion-i-medier', spar:1, uppgift:K1[3] }, { del:'religion-ak7-religion-i-medier', spar:1, uppgift:K1[8] },
    { del:'religion-ak7-religion-i-medier', spar:2, uppgift:K2[4] }, { del:'religion-ak7-religion-i-medier', spar:2, uppgift:K2[7] },
    { del:'religion-ak7-religion-i-medier', spar:3, uppgift:K3[3] }, { del:'religion-ak7-religion-i-medier', spar:3, uppgift:K3[6] }
  ],
  delar:{
    'religion-ak7-religion-i-medier': {
      titel:'Religion i medierna',
      forklaring:[
        '[[Medier]] är till exempel tidningar, tv och sociala medier. De kan inte visa allt. Någon väljer vad som ska vara med. Att välja vad som blir en nyhet kallas [[nyhetsvärdering]]. Det ovanliga syns oftare än vardagen.',
        'Någon väljer också [[vinkel]], alltså från vilket håll händelsen visas. Rubrik, bild och ord påverkar vad läsaren tror. En text kan vara sann och ändå ge en skev bild.',
        'Fråga dig fyra saker. Vem är [[avsändare]]? Stämmer rubriken och bilden med texten? Finns en [[generalisering]], alltså något som sägs om alla i en grupp? Vem får berätta, och vem saknas?',
        'Att granska så kallas [[källkritik]]. Det betyder inte att man misstror alla journalister. De har regler. En regel gäller att nämna någons religion. Det ska man låta bli när den saknar betydelse och kan såra.'
      ],
      exempel:{ titel:'Exempel: Så granskar du en rubrik', steg:[
        'Rubriken är: ”Alla i Vik spelar trumma i kyrkan”. Texten handlar om en kurs med åtta personer.',
        'Stämmer rubriken med texten? Nej. Åtta personer är inte alla i Vik.',
        'Vem får berätta? Bara kursledaren. Ingen som går kursen är med.',
        'En rubrik som stämmer bättre är: ”Åtta lär sig trumma i kyrkan”.'] },
      ord:{ 'medier':'Sätt att nå många, till exempel tidningar, tv och sociala medier.', 'nyhetsvärdering':'När en redaktion väljer vad som ska bli en nyhet.', 'vinkel':'Det håll som en händelse visas från.', 'avsändare':'Den som står bakom en text, en bild eller ett inlägg.',
        'generalisering':'Att säga något om alla i en grupp efter att ha sett några få.', 'källkritik':'Att granska om en uppgift går att lita på.', 'rubrik':'Den stora texten överst.', 'saklig':'Som håller sig till det som går att visa.', 'allsidig':'Som visar flera sidor.', 'komma till tals':'Att få berätta själv i en text eller ett program.',
        'redaktion':'Gruppen som väljer och gör nyheter.', 'redaktör':'En person som bestämmer vad som ska skrivas.', 'rättelse':'När en tidning berättar att något blev fel och skriver det rätta.', 'flöde':'Raden av inlägg och videor i en app.', 'andel':'Hur stor del något är av det hela.', 'humanist':'En person med en livsåskådning som utgår från människan och inte från en gud.', 'uråldrig':'Mycket gammal.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En sajt har rubriken ”Dramatik när templet flyttade”. I texten står det att en buddhistisk förening bytte lokal. Flyttbilen fick punktering, och föreningen blev två timmar sen. Grannar hjälpte till att bära. Ingen från föreningen har fått svara. Granska nyheten. Skriv 6–8 meningar.',
        checklista:['Jag förklarar hur rubriken och texten skiljer sig åt.','Jag skriver en egen, saklig rubrik.','Jag skriver vem som saknas och varför det spelar roll.','Jag har skrivit 6–8 meningar.'],
        exempel:'Rubriken får mig att tro att …, men i texten står det att …',
        modell:{
          1:'Rubriken säger att det var dramatiskt. I texten står det att bilen fick punktering. Föreningen blev två timmar sen. Det är inte så dramatiskt. En bättre rubrik är ”Grannar hjälpte templet att flytta”. Ingen från föreningen har fått berätta. Därför vet vi inte vad de tyckte om dagen.',
          2:'Rubriken använder ordet ”dramatik”, och då tror läsaren att något allvarligt har hänt. I texten står det bara att flyttbilen fick punktering och att det blev två timmar sent. Rubriken överdriver alltså. En saklig rubrik är ”Punktering försenade templets flytt”. Det viktiga i texten är kanske att grannarna hjälpte till. Men ingen från föreningen har fått komma till tals. Det spelar roll, eftersom dagen handlade om dem. De hade kunnat berätta varför de flyttade.',
          3:'Rubriken och texten ger två olika bilder av samma dag. ”Dramatik” får läsaren att vänta sig fara eller bråk, men det som hände var en punktering. Troligen valdes ordet därför att det lockar fler att klicka. En saklig rubrik är ”Grannar bar när templets flyttbil stod still”. Den största bristen är att ingen från föreningen får berätta. Då beskrivs buddhisterna av andra i stället för av sig själva. Den som bara ser rubriken kan tro att det var bråk. Texten visar tvärtom att grannarna hjälptes åt.'
        }
      }
    }
  }
});

})();
/* === SLUT: religion-och-samhalle === */

/* === OMRÅDE: etik-och-livsfragor === */
/* Religionskunskap åk 7: Etik och livsfrågor. Fakta kontrollerade 2026-12-25. */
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

const NOR = TEXT('Samma lördag (skriven för övningen)',
  'Adam har lovat att sjunga i kören på lördag. Kören har övat i åtta veckor. På torsdagen ringer Nora, Adams bästa vän.',
  '– Jag har fått två biljetter till matchen på lördag, säger Nora. Ingen annan kan följa med.',
  'Går Adam på matchen blir Nora glad. Men då är det bara en kvar som sjunger Adams stämma, och sången låter tunnare. Sjunger Adam får Nora stanna hemma, för Nora får inte åka ensam.',
  'Adam tänker på löftet. Vad ska Adam göra?');
const GRU = TEXT('Fyra namn på framsidan (skriven för övningen)', 'En grupp har gjort en affisch om vulkaner. I gruppen är Lina, Omar, Samir och Freja. Samir skulle rita kartan men glömde bort det. De andra ritade den kvällen före.',
  'Nu ska gruppen visa affischen. Läraren frågar: ”Har alla gjort sin del?”', 'Det blir tyst. Omar viskar till Lina:', '– Om vi säger som det är blir Samir ledsen, och stämningen blir dålig. Om vi säger ja blir ingen upprörd.',
  'Lina skakar på huvudet.', '– Man ska svara ärligt på en fråga, viskar Lina. Men man ska ställa upp för sina vänner också. Jag tycker att båda är viktiga.',
  'Då räcker Samir upp handen.', '– Jag missade min del, säger Samir. De andra räddade mig.', 'Läraren nickar.', '– Tack för att du säger det. Du kan göra en förklaring till kartan i morgon.');
const BOL = TEXT('Sista minuten (skriven för övningen)', 'Det är en minut kvar i handbollsmatchen. Bollen går över linjen. Domaren pekar: Milas lag får bollen. Men Mila vet att den tog i Milas hand sist. Ingen annan såg det.',
  'Efteråt pratar tre i laget om vad Mila borde ha gjort.', '– Mila skulle ha sagt det, säger Aisha. Man ska vara ärlig, även när det kostar något.',
  '– Mila gjorde rätt som var tyst, säger Boris. Vi ledde redan med fem mål. Det hade inte ändrat resultatet, bara tagit tid.',
  '– Jag håller inte med, säger Chen. Om motståndarna får veta det litar de aldrig på oss igen. Då blir varje match tråkigare. Mila borde ha sagt det, för alla vinner på det till slut.',
  'Mila lyssnar och säger ingenting. Nästa vecka möts lagen igen.');

const K1 = [
  V('Vad är det som gör Adams situation till ett dilemma?', 'Båda valen har en nackdel.',
    [['Adam känner inte Nora så väl.','Vad säger texten om Adam och Nora? Är det därför det är knepigt?'],['Ett av valen är förbjudet.','Finns det en lag om körer och matcher? Vad händer om Adam väljer det ena eller det andra?']],
    ['Vad händer om Adam går på matchen, och vad händer om Adam sjunger?','Leta efter något tråkigt som följer på vart och ett av valen.'],
    'Går Adam på matchen får kören det sämre. Sjunger Adam får Nora stanna hemma. När alla val har en nackdel kallas det ett dilemma.', NOR),
  V('Pliktetik handlar om vad man är skyldig att göra, till exempel enligt en regel. Vilken av Adams tankar passar bäst med pliktetiken?', '”Jag har lovat kören att sjunga på lördag.”',
    [['”Nora blir glad om jag följer med på matchen.”','Handlar tanken om en skyldighet, eller om vad som händer sedan?'],['”Sången låter bättre om jag är där.”','Handlar tanken om en skyldighet, eller om hur sången låter?']],
    ['Vad har Adam bundit sig att göra?','Två av tankarna handlar om vad som händer senare. Vilken gör inte det?'],
    'Ett löfte är något man är skyldig att hålla. De andra två tankarna handlar om följder, och sådana tankar hör till konsekvensetiken.', NOR),
  V('Kasper har råkat spräcka en ruta. Kasper säger: ”Jag berättar det, för man ska tala sanning.” Vilken modell ligger närmast?', 'Pliktetik',
    [['Konsekvensetik','Säger Kasper något om vad som händer efteråt?'],['Båda två lika mycket','Vad är Kaspers enda skäl? Handlar det om en regel eller om följder?']],
    ['Vilket ord i det Kasper säger visar ett ”måste”?','Titta efter ”för”. Det som står efter det är skälet.'],
    'Kasper stöder sig på en regel: man ska tala sanning. Hade Kasper sagt ”då kan rutan lagas snabbt” hade det varit konsekvensetik.'),
  V('Ines ska föreslå en tid för lagets träning. Ines säger: ”Välj tisdag, så kan flest vara med.” Vilken fråga har Ines ställt sig?', 'Vad blir bäst för så många som möjligt?',
    [['Vilken regel har laget om sina träningstider?','Nämner Ines någon regel? Vad är skälet till tisdagen?'],['Vad har laget lovat andra lag om hallen?','Nämner Ines något löfte? Vad är skälet till tisdagen?']],
    ['Vad händer om laget väljer tisdag, enligt Ines?','Leta efter ordet ”så”. Efter det kommer följden.'],
    'Ines tänker på följderna för alla i laget. Det är konsekvensetik: det val är rätt som ger bäst följder för dem som påverkas.'),
  V('Milo funderar på att släppa sin hund lös på en äng i juni. Vilket skäl emot det är en följd?', 'Fåglar på sina bon kan bli skrämda.',
    [['Det är förbjudet att låta hunden springa lös.','Är ett förbud något som händer efteråt, eller en regel?'],['Milo har lovat att hålla hunden kopplad.','Är ett löfte något som händer efteråt, eller en skyldighet?']],
    ['Vad kan hända på ängen när hunden springer?','Skilj på regler, löften och sådant som händer efteråt.'],
    'Att fåglar skräms är något som händer därför att hunden är lös. Förbudet och löftet är plikter. Alla tre är skäl att ha hunden i koppel.'),
  V('I ett dilemma har varje val en nackdel. Vilket är ett dilemma?', 'Samira har lovat att hjälpa två vänner på samma tid.',
    [['Samira får välja mellan två böcker som verkar lika bra.','Vad förlorar Samira på det ena eller det andra?'],['Samira kan lämna tillbaka en boll eller slänga den.','Finns det ett val här som inte har någon riktig nackdel?']],
    ['Vad blir dåligt i vart och ett av valen?','Pröva båda valen i varje exempel. Leta efter det exempel där något går förlorat hur man än gör.'],
    'Hur Samira än gör blir en vän utan hjälp. I de andra exemplen finns ett val utan riktig nackdel.'),
  O('Så kan man använda konsekvensetiken, alltså tänka på följderna. Ordna stegen.', ['Jag väljer det som blir bäst sammanlagt.','Jag skriver upp vad jag kan välja mellan.','Jag tänker ut följder för alla som påverkas.'], 'BCA',
    ['Vad måste man veta innan man kan tänka på följder?','Själva valet kommer när man har jämfört. Vad behöver man jämföra?'],
    'Först listar man valen (B), sedan följderna (C), och till sist väljer man (A). Glöm inte dem som påverkas utan att vara med och bestämma.', 'Kan man välja innan man har tänkt på följderna? Vad behöver finnas allra först?'),
  N('En klubb ska välja en ny hall. Hall A gör 18 medlemmar nöjda och 4 missnöjda. Hall B gör 15 nöjda och ingen missnöjd. Hur många fler nöjda än missnöjda ger hall A?', 14,
    [[22,'Du har lagt ihop talen. Vad betyder ”fler än”?'],[18,'Det är de nöjda. Hur många är missnöjda?'],[15,'Det är de nöjda i hall B. Vilken hall gäller frågan?']],
    ['Vilka två tal gäller hall A?','Dra bort de missnöjda från de nöjda.'],
    '18 − 4 = 14. För hall B är skillnaden 15. En konsekvensetiker kan därför välja B, fast A har flest nöjda. Den som bara räknar nöjda missar något.'),
  V('Selma har bråttom och funderar på att tränga sig i kön. Filosofen Kant menade att en regel är bra om man kan vilja att alla följer den. Vilken fråga passar med Kants tanke?', '”Kan jag vilja att alla tränger sig när de har bråttom?”',
    [['”Hur många minuter tjänar jag på att gå förbi de andra?”','Handlar frågan om en regel för alla, eller om vad Selma kan få?'],['”Hur arga blir de som har stått i kön längre än jag?”','Det är en viktig fråga. Men handlar den om en regel eller om en följd?']],
    ['Vilken fråga gäller alla människor och inte bara den här gången?','Leta efter ett ord som visar att regeln ska gälla fler än Selma.'],
    'Kant bad oss att pröva regeln, inte bara det enskilda fallet. Om alla tränger sig finns det ingen kö längre. Frågan om hur arga de andra blir hör till konsekvensetiken.')
];
const K2 = [
  V('Omar vill svara ja på lärarens fråga. Vilken modell använder Omar, och hur märks det?', 'Konsekvensetik, för Omar jämför vad som händer efteråt',
    [['Pliktetik, för Omar vill följa gruppens regler','Nämner Omar någon regel? Vad händer enligt Omar om de säger ja?'],['Pliktetik, för Omar bryr sig om sin vän','Kan man bry sig om en vän i båda modellerna? Vad bygger Omars skäl på?']],
    ['Vilket litet ord börjar båda Omars meningar med?','”Om … blir …” är ett mönster. Vad beskriver det?'],
    'Omar tänker: om vi säger så blir det så. Det är följder. En annan konsekvensetiker kunde ha räknat med att läraren slutar lita på dem.', GRU),
  V('Lina tycker att det är knepigt fast Lina tänker på plikter. Varför räcker inte pliktetiken för att ge Lina ett svar?', 'Två av Linas plikter går emot varandra.',
    [['Lina har glömt vad gruppen hade bestämt.','Vad är det Lina säger att man ska göra? Hur många saker är det?'],['Lina vet inte vad läraren kommer att säga.','Handlar det om en plikt eller om en följd?']],
    ['Hur många gånger säger Lina ”man ska”?','Pröva att göra båda sakerna samtidigt. Går det?'],
    'Lina vill både vara ärlig och ställa upp för sin vän. När två plikter krockar måste man avgöra vilken som väger tyngst. Samir löste det genom att berätta själv.', GRU),
  V('Rut och Alex bär in ved åt en granne. Rut gör det för att grannen ska bli glad. Alex gör det för att de har lovat. Men grannen blir inte glad, för veden skulle ligga ute. Vems skäl håller inte längre?', 'Ruts, för ingen blev glad av hjälpen',
    [['Alex, för nu gäller inget löfte längre','Beror ett löfte på hur glad någon blir?'],['Båda, för då spelar skälen ingen roll alls','Vilket av skälen byggde på en känsla hos grannen?']],
    ['Vad byggde Ruts skäl på, och vad byggde Alex skäl på?','Grannen blir inte glad. Vilket av de två skälen behövde det?'],
    'Ruts skäl var en följd, och den uteblev. Alex skäl var ett löfte, och det gällde ändå. Så kan det bli när man bygger på följder: man vet inte alltid hur det går.'),
  V('Ett lag flyttade sin match utomhus så att fler skulle kunna titta. Den dagen blåste det storm, och ingen kom. Vilken svaghet hos konsekvensetiken visar det?', 'Man vet inte alltid hur det kommer att gå.',
    [['Man glömmer att det finns andra människor.','Vilka tänkte laget på när det valde?'],['Man får inte ändra sig när man har valt.','Säger konsekvensetiken något om det? Vad var det som laget inte kunde veta?']],
    ['Var tanken bakom beslutet dålig?','Jämför vad laget trodde skulle hända med det som hände.'],
    'Laget hade ett gott skäl men kunde inte se in i framtiden. Därför säger en del att man ska bedöma de följder som man rimligen kunde vänta sig.'),
  V('I en grupp är regeln att aldrig avbryta den som talar. Eddie ser att det ryker från projektorn men väntar tills talaren är klar. Vilken svaghet kan det visa hos pliktetiken?', 'En regel kan passa dåligt när något ovanligt händer.',
    [['En regel slutar att gälla när ingen tycker om den.','Handlar exemplet om vad gruppen tycker om regeln?'],['En regel är alltid sämre än att göra som man känner.','Fungerar regeln bra en vanlig dag? Vad var speciellt nu?']],
    ['När fungerar regeln bra, och när gör den inte det?','Vad hade regelns skapare inte tänkt på?'],
    'Regeln är bra vid ett vanligt möte. När det ryker behöver alla få veta det direkt. Många som följer pliktetiken säger att plikten att skydda andra väger tyngre här.'),
  O('Filosofen Kant skrev om falska löften. Ordna tankarna så att de blir ett resonemang.', ['Då skulle ingen tro på löften längre.','Jag vill låna en cykel. Jag lovar att lämna den i kväll, fast jag inte tänker göra det.','Jag kan inte vilja att det blir så. Därför låter jag bli.','Tänk om alla gav falska löften när det passade.'], 'BDAC',
    ['Vad är det som ska prövas?','Efter ”tänk om alla” kommer vad det skulle leda till. Beslutet kommer sist.'],
    'Först kommer handlingen (B). Sedan gör man den till en regel för alla (D). Då faller själva idén med löften (A), och handlingen är fel (C).', 'Vilken rad beskriver ett enda fall, och vilken rad gör det till en regel för alla?'),
  N('En skolbuss får ny tid. Då slipper 12 elever vänta 10 minuter var. Men 3 elever måste vänta 15 minuter längre än förut. Hur många minuter mindre blir väntan sammanlagt?', 75,
    [[165,'Du har lagt ihop talen. Är de 15 minuterna en vinst eller en förlust?'],[120,'Det är vad de tolv eleverna vinner. Vad händer med de tre andra?'],[45,'Det är vad de tre eleverna förlorar. Vad vinner de andra?']],
    ['Hur mycket tid vinner de tolv eleverna tillsammans?','Räkna vinsten och förlusten var för sig. Dra sedan bort.'],
    '12 · 10 = 120 minuter vinst. 3 · 15 = 45 minuter förlust. 120 − 45 = 75. Sammanlagt är tiden bättre. Men en del frågar om det är rättvist mot de tre.'),
  V('Kant menade att man aldrig får använda en människa bara som ett verktyg för egna mål. När gör Leo det?', 'Leo låtsas vara Samis vän för att få låna Samis spel.',
    [['Leo ber en bussförare om hjälp att hitta rätt hållplats.','Blir föraren lurad? Är det något som föraren kan säga ja till?'],['Leo betalar en frisör för att klippa håret till en fest.','Har frisören gått med på det? Vad får frisören?']],
    ['I vilket fall vet den andra personen inte vad som pågår?','Vi behöver ofta varandras hjälp. Det avgörande är om den andra kan säga ja till det som händer.'],
    'Sami tror att det är vänskap men används för spelets skull. Föraren och frisören vet vad de säger ja till. Att ta emot hjälp är alltså inte att använda någon bara som ett verktyg.'),
  V('Nova säger: ”Konsekvensetik är att välja det som blir bäst för mig.” Vad har Nova missat?', 'Alla som påverkas ska räknas.',
    [['Man får inte räkna med sig själv.','Påverkas inte Nova också? Räknas Nova då?'],['Man ska följa reglerna först.','Vilken av modellerna börjar med regler?']],
    ['Vilka kan märka av det Nova väljer?','Jämför ”bäst för mig” med ”bäst för dem som påverkas”.'],
    'I konsekvensetiken väger ens egen glädje lika mycket som andras. Den som bara tänker på sig själv följer inte modellen.')
];
const K3 = [
  V('Boris och Chen tänker båda på följder. Ändå tycker de olika om vad Mila borde ha gjort. Varför?', 'De räknar med olika långt fram i tiden.',
    [['Den ena av dem följer egentligen en regel.','Nämner Boris eller Chen något som man alltid ska göra?'],['Den ena av dem har missuppfattat domaren.','Är de oense om vad som hände i hallen?']],
    ['Vilka följder nämner Boris, och vilka nämner Chen?','När inträffar det som var och en talar om?'],
    'Boris tänker på den här matchen. Chen tänker på alla matcher som kommer. Samma modell kan alltså ge olika svar, beroende på vilka följder man tar med.', BOL),
  V('Aisha, Boris och Chen ger skäl. Vems sida har ingen av dem tänkt på?', 'Domarens',
    [['Motståndarnas','Vad säger Chen om hur det andra laget kan reagera?'],['Det egna lagets','Vad säger Boris om målen och tiden? Vilket lag gäller det?']],
    ['Vilka personer finns i hallen men inte i samtalet efteråt?','Stryk dem som nämns av någon av de tre. Vem fattade beslutet om bollen?'],
    'Domaren gjorde ett misstag utan att få veta det. En domare vill döma rätt och är beroende av spelarnas ärlighet. Att leta efter den som saknas gör ett resonemang bättre.', BOL),
  V('Elsa berättar att någon skriver elaka saker till Elsa varje kväll. Amir har lovat att inte säga något. Amir berättar ändå för skolkuratorn, och Elsa får hjälp. Vilket skäl för Amirs val bygger på plikt?', '”Man måste skydda den som far illa.”',
    [['”Elsa mår bättre om någon får veta.”','Handlar skälet om en skyldighet, eller om hur det blir för Elsa?'],['”De elaka orden slutar nog komma nu.”','Handlar skälet om en skyldighet, eller om vad som händer sedan?']],
    ['Alla tre skälen talar för samma val. Vilket handlar inte om framtiden?','Leta efter ett ord som visar vad man är skyldig att göra.'],
    'Amir har två plikter: att hålla löftet och att skydda. Den andra väger tyngre här. När någon far illa ska en vuxen få veta. Man kan också ringa BRIS på 116 111.'),
  V('Ella säger: ”Vi ska ha regeln att alltid hålla löften, för då mår alla bättre.” Vilken modell stöder sig Ella på?', 'Konsekvensetik, för regeln motiveras med följder',
    [['Pliktetik, för allt som handlar om regler är det','Varför vill Ella ha regeln? Läs det som står efter ”för”.'],['Pliktetik, för det är alltid en plikt att hålla löften','Säger Ella att löftet är viktigt i sig, eller för vad det leder till?']],
    ['Vad är Ellas skäl till regeln?','Skilj på regeln och skälet till regeln. Vilken sort är skälet?'],
    'Ella vill ha en regel, men skälet är att alla mår bättre. En pliktetiker skulle säga att man håller löftet även om ingen mår bättre av det.'),
  V('En stad vill flytta gäss från en park till en annan sjö. En del konsekvensetiker räknar med alla som kan känna obehag, också djur. Vad ändras då i resonemanget?', 'Gässens stress blir ett skäl emot flytten.',
    [['Flytten blir fel, för djur har alltid rätt till en park.','Är ”alltid rätt till” en följd eller en regel?'],['Människornas skäl får inte räknas med längre.','Räknar man med fler, eller byter man ut vilka man räknar?']],
    ['Vad händer med gässen när de fångas och flyttas?','Lägg till gässen bland dem som påverkas. Vad ska vägas mot vad?'],
    'Nu vägs människornas renare gräs mot gässens stress. Svaret är inte givet. Men listan över följder blir längre när fler får räknas.'),
  N('En klass poängsätter två utflykter. Bad ger 14 elever +3 poäng var och 6 elever −4 poäng var. Museum ger alla 20 elever +2 poäng var. Hur många poäng mer får museet sammanlagt?', 22,
    [[18,'Det är badets poäng. Hur mycket mer får museet?'],[40,'Det är museets poäng. Vad får badet?'],[2,'Du har glömt de sex elever som får minuspoäng. Vad blir badets summa med dem?']],
    ['Vad blir badets poäng när minuspoängen är med?','Räkna 14 gånger 3. Dra bort 6 gånger 4. Jämför sedan med museet.'],
    '14 · 3 = 42 och 6 · 4 = 24. Badet får 42 − 24 = 18. Museet får 20 · 2 = 40. 40 − 18 = 22. Fler älskar badet, men museet ger bäst följder sammanlagt.'),
  V('Tabellen jämför två modeller. En ruta är tom. Vilken mening passar där?', 'Två regler kan kräva olika saker.',
    [['Man kan ha fel om vad som händer.','Vilken modell bygger på att förutse vad som händer?'],['En liten grupp kan få det sämre.','Vilken modell räknar ihop vad som är bäst för flest? Står det redan i tabellen?']],
    ['Vad börjar pliktetiken med?','Tänk på någon som både har lovat att vara tyst och måste vara ärlig.'],
    'Pliktetiken bygger på regler, och de kan krocka. De andra två meningarna är svagheter hos konsekvensetiken, som bygger på följder för många.',
    TABELL('Styrkor och svagheter', ['Modell','Styrka','Svaghet'], [['Följder','tänker på alla','oklart vad som händer'],['Plikt','man vet vad som gäller','?']])),
  V('En affär tar alltid rätt betalt, men bara för att inte förlora kunder. Kant menade att skälet till en handling är viktigt. Vad skulle Kant troligen säga?', 'Handlingen är rätt, men den görs inte av plikt.',
    [['Handlingen är fel, eftersom affären tjänar på den.','Gör affären något som man inte får göra? Vad är det Kant undrar över?'],['Handlingen är bra, eftersom kunderna blir nöjda.','Vilken modell bryr sig mest om hur nöjda kunderna blir?']],
    ['Vad gör affären, och varför gör den det?','Tänk dig att affären kunde lura någon utan att det märktes. Skulle skälet räcka då?'],
    'Affären gör det rätta men av ett annat skäl än att det är rätt. En konsekvensetiker bryr sig mindre om skälet, eftersom följden är densamma.'),
  V('En elev har filmat Ture när Ture snubblar. 23 av 24 i klassen vill se filmen. Ture säger nej, och läraren stoppar det. Vilket argument emot filmen kommer från pliktetiken?', '”Man får inte skämta på någons bekostnad, hur många som än skrattar.”',
    [['”Filmen är nog inte så rolig att den är värd besväret för klassen.”','Handlar argumentet om vad som är tillåtet, eller om hur roligt det blir?'],['”Ture blir mer ledsen än vad de andra blir glada, om man räknar ihop.”','Vad är det som vägs mot varandra här? Vilken modell räknar ihop?']],
    ['Vilket argument håller även om alla utom en vill se filmen?','Leta efter det argument där antalet inte spelar någon roll.'],
    'Pliktetiken säger att vissa saker är fel oavsett hur många som vill. Argumentet om hur ledsen Ture blir är också viktigt, men det väger följder. Här ger båda samma svar.')
];

omrade({ arskurs:7, amne:'religionskunskap', omrade:'etik-och-livsfragor', namn:'Etik och livsfrågor',
  vadKanDu:[
    { del:'religion-ak7-etiska-modeller', spar:1, uppgift:K1[2] }, { del:'religion-ak7-etiska-modeller', spar:1, uppgift:K1[4] },
    { del:'religion-ak7-etiska-modeller', spar:2, uppgift:K2[3] }, { del:'religion-ak7-etiska-modeller', spar:2, uppgift:K2[7] },
    { del:'religion-ak7-etiska-modeller', spar:3, uppgift:K3[3] }, { del:'religion-ak7-etiska-modeller', spar:3, uppgift:K3[6] }
  ],
  delar:{
    'religion-ak7-etiska-modeller': {
      titel:'Konsekvens eller plikt?',
      forklaring:[
        '[[Moral]] är hur vi handlar mot varandra. [[Etik]] är att tänka över vad som är rätt och fel. Ibland har alla val en nackdel. Då står man i ett [[dilemma]].',
        '[[Konsekvensetiken|konsekvensetik]] frågar: Vilket val ger bäst följder för dem som påverkas? Alla räknas, inte bara jag själv. Styrkan är att man tänker på hur det går för andra. Svagheten är att man inte alltid vet vad som händer.',
        '[[Pliktetiken|pliktetik]] frågar: Vilken regel eller skyldighet gäller? En del handlingar är rätt eller fel i sig. Filosofen [[Kant]] menade att man ska följa regler som man kan vilja att alla följer. Styrkan är att man vet vad som gäller. Svagheten är att två plikter kan krocka.',
        'Modellerna är verktyg för att tänka. De kan ge samma svar eller olika. Därför är skälen lika viktiga som svaret.'
      ],
      exempel:{ titel:'Exempel: Samma val, två sätt att tänka', steg:[
        'Zoe har lånat en bok av en vän och spillt te på den.',
        'Konsekvensetiken frågar: Vad händer om Zoe berättar? Vännen blir kanske besviken men kan få en ny bok.',
        'Pliktetiken frågar: Vad är Zoe skyldig att göra? Den som lånar något har ansvar för det.',
        'Här ger båda samma svar: Zoe berättar. Men skälen är olika.'] },
      ord:{ 'etik':'Att tänka över vad som är rätt och fel, och varför.', 'moral':'Hur man handlar mot andra i vardagen.', 'dilemma':'Ett val där varje alternativ har en nackdel.', 'konsekvensetik':'En modell där det val är rätt som ger bäst följder för dem som påverkas.',
        'pliktetik':'En modell där man följer regler och skyldigheter, oavsett vad det leder till.', 'kant':'Immanuel Kant, en tysk filosof som levde på 1700-talet. Tankarna om plikt kommer mycket från Kant.', 'konsekvens':'En följd, det som händer efteråt.', 'plikt':'Något man är skyldig att göra.',
        'filosof':'En person som tänker och skriver om stora frågor.', 'modell':'Här: ett sätt att tänka, steg för steg.', 'argument':'Ett skäl för eller emot något.', 'resonemang':'Tankar som bygger på varandra och leder till ett svar.', 'väga':'Här: att jämföra hur viktiga olika skäl är.', 'skolkurator':'En vuxen på skolan som man kan prata med om problem.' },
      antal:8, spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'Maja hittar ett ovanligt spelkort på golvet i fritidsgården. Det har inget namn. Maja har letat efter just det kortet i ett år. Förklara hur en konsekvensetiker och hur en pliktetiker kan tänka om vad Maja ska göra. Du behöver inte skriva vad du själv tycker. Skriv 6–8 meningar.',
        checklista:['Jag skriver minst en följd av ett val.','Jag skriver minst en plikt eller regel.','Jag förklarar hur de två modellerna skiljer sig åt.','Jag har skrivit 6–8 meningar.'],
        exempel:'En konsekvensetiker frågar vad som händer om Maja … En pliktetiker frågar …',
        modell:{
          1:'Maja kan behålla kortet eller lämna in det. En konsekvensetiker tänker på följderna. Om Maja behåller kortet blir Maja glad, men ägaren blir ledsen. En pliktetiker tänker på en regel. Man ska inte ta det som är någon annans. Skillnaden är att den ena ser på vad som händer sedan. Den andra ser på vad man är skyldig att göra.',
          2:'En konsekvensetiker jämför följderna av Majas val. Behåller Maja kortet blir Maja glad, men den som har tappat det blir ledsen. Dessutom kan andra på fritidsgården börja vakta sina saker. Därför talar följderna troligen för att lämna in kortet. En pliktetiker börjar i stället med regeln att man inte tar andras saker. Den gäller även om ingen får veta något. Modellerna ger här samma svar. Men den första bygger på följder och den andra på skyldigheter.',
          3:'En konsekvensetiker vill veta hur det går för alla som påverkas. Majas glädje räknas, men ägarens sorg räknas lika mycket. Kanske har ägaren glömt kortet. Då kan följderna till slut tala för att Maja behåller det. En pliktetiker, till exempel Kant, frågar om man kan vilja att alla behåller det de hittar. Det kan man knappast, för då vågar ingen ta med sig sina saker. Skillnaden är att den första modellen kan byta svar när fakta ändras. Den andra håller fast vid regeln.'
        }
      }
    }
  }
});

})();
/* === SLUT: etik-och-livsfragor === */
