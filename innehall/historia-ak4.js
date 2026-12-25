/* ==========================================================
   ELEVGUIDEN – HISTORIA ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kulturmoten-och-statsbildning-i-norden-cirka-800-1500 === */
/* Historia åk 4: Kulturmöten och statsbildning i Norden, cirka 800–1500. Fakta kontrollerade 2026-12-25. Alla källtexter är skrivna för övningen. */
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

/* Stående tidslinje i rätt skala: TID(rubrik, första år, sista år, steg, [[år, text], …]) */
const TID = (titel, fran, till, steg, h) => { const y0 = 44, b = 190, Y = v => y0 + (v - fran) / (till - fran) * b; let s = `<path d="M70 ${y0}V${y0 + b}" stroke="currentColor" stroke-width="2.5"/>`;
  for (let v = fran; v <= till; v += steg) s += `<path d="M64 ${Y(v)}H76" stroke="currentColor" stroke-width="1.8"/><text x="56" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  h.forEach(([v, t]) => { s += `<circle cx="70" cy="${Y(v).toFixed(1)}" r="5.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.8"/><path d="M76 ${Y(v).toFixed(1)}H92" stroke="currentColor" stroke-width="1.3"/><text x="97" y="${(Y(v) + 5).toFixed(1)}">${esc(t)}</text>`; });
  return { figure:`<svg viewBox="0 0 300 ${y0 + b + 14}" role="img" aria-label="Tidslinje: ${esc(titel)}. ${h.map(([v, t]) => `${esc(t)}, omkring år ${v}`).join('. ')}."><text x="4" y="16" style="font-weight:700">${esc(titel)}</text>${s}</svg>` }; };

/* ---------- Del 1: Vikingarna – handel och resor ---------- */
const GARDEN = TEXT('En vår på gården (skriven för övningen)', 'Det är omkring år 900. På gården vid sjön bor elva människor. De sår korn och mjölkar kor och får. De spinner ull och lagar redskap.', 'En av dem ska resa i sommar för att byta till sig salt. De andra blir kvar och sköter gården.');
const SOMRAR = TEXT('Två somrar (skriven för övningen)', 'Omkring år 880 seglade Orm och nitton andra till en handelsplats i väster. Där låg många skepp, och vakter höll ordning. Orms grupp bytte skinn mot tyg och for hem.', 'Nästa sommar kom samma grupp till ett kloster vid kusten. Där fanns inga vakter. Den här gången betalade de inte. De tog silver och mat och seglade därifrån.', 'Hemma på gården berättade de om båda resorna.');
const VASTER = TID('Resor och nya hem i väster', 850, 1050, 50, [[870, 'människor flyttar till Island'],[985, 'några flyttar till Grönland'],[1000, 'några når Nordamerika']]);

const A1 = [
  V('Läs texten. Vad gör de flesta på gården?', 'Odlar jorden och sköter djur',
    [['Reser långt med skepp','Hur många ska resa i sommar? Vad gör de andra?'],['Strider mot andra gårdar','Står det något om strid i texten? Vad gör de på våren?']],
    ['Vad gör människorna på gården på våren?','Räkna: Hur många ska resa, och hur många blir kvar?'],
    'En person ska resa. De andra sår, mjölkar, spinner och lagar. De flesta människor på vikingatiden var bönder, som här.', GARDEN),
  V('En familj seglar till Island med får och redskap. De bygger ett hus och stannar där. Vad har familjen gjort?', 'Bosatt sig',
    [['Handlat','Den som handlar byter eller köper varor. Vad gör familjen när den kommer fram?'],['Plundrat','Den som plundrar tar saker med våld. Vad gör familjen när den kommer fram?']],
    ['Reser familjen hem igen?','Vad betyder det att bygga ett hus och stanna?'],
    'Att flytta till en plats och stanna där kallas att bosätta sig. Många från Norden gjorde så på Island.'),
  V('Vilken av sakerna är en källa från vikingatiden?', 'En pärla från en grav från 900-talet',
    [['En ny film om en vikingahövding','När är filmen gjord? Fanns den på vikingatiden?'],['En teckning av ett skepp i en ny bok','När är teckningen gjord? Har den som ritade sett skeppet då?']],
    ['Vilken av sakerna fanns redan på vikingatiden?','Fråga om varje sak: När gjordes den?'],
    'Pärlan gjordes och användes på vikingatiden. Därför är den en källa därifrån. Filmen och teckningen är gjorda i vår tid.'),
  O('En handelsman reser österut från sin gård. Ordna resan.', ['Byter skinn mot silver på en marknad.','Ror och seglar längs en flod.','Lastar skeppet hemma vid stranden.','Seglar över Östersjön.'], 'CDBA',
    ['Vad måste vara klart innan skeppet kan segla?','Havet ligger närmast hemmet. Floden finns på andra sidan. Vad kommer sist?'],
    'Skeppet lastas (C). Sedan går resan över havet (D) och längs floden (B). På marknaden byts varorna (A).', 'Var är handelsmannen när resan börjar?'),
  T('Resvägen västerut kallades västerled. Vad kallades resvägen över Östersjön och längs floderna i öster?', 'österled', ['österleden','öster led','i österled'],
    [['västerled','Så hette vägen mot väster. Vilket väderstreck går resan åt nu?'],['öster','Det är väderstrecket. Hur gör du ordet på samma sätt som västerled?']],
    ['Vilket väderstreck finns i ordet västerled?','Byt väderstrecket och behåll slutet av ordet.'],
    'Vägen österut kallades österled. Ordet led betyder väg.', 'Titta på ordet västerled. Vad ska bytas ut?'),
  V('De första handelsplatserna i Norden låg nästan alltid vid vatten. Varför?', 'Varorna kom med båt.',
    [['Vattnet var gränsen till andra länder.','En del vatten var gräns, men många platser låg mitt i ett rike. Hur kom varorna dit?'],['Husen behövde stå på fuktig mark.','Hus mår bäst på torr mark. Hur kom varorna dit?']],
    ['Hur reste man med tunga saker när det fanns få vägar?','Tänk på vad man lastade varorna i.'],
    'Det fanns få vägar, och skogarna var stora. Det gick fortare att resa på vatten. Därför möttes man där skeppen kunde lägga till.'),
  V('En grupp män kommer med skepp till ett kloster. De tar silver utan att betala och seglar bort. Vad har de gjort?', 'Plundrat',
    [['Handlat','När man handlar får båda något. Vad fick de som bodde i klostret?'],['Bosatt sig','Stannade männen kvar där? Vad gjorde de med silvret?']],
    ['Fick människorna i klostret något tillbaka?','Vad kallas det när någon tar saker med våld eller hot?'],
    'Att ta saker med våld eller hot kallas att plundra. En del vikingar gjorde det, men långt ifrån alla.'),
  V('En träl ägdes av en annan människa. Trälar kunde säljas. Vad fick en träl därför inte göra?', 'Bestämma själv var man skulle bo',
    [['Arbeta på åkern hos en bonde','Många trälar måste arbeta på åkern. Vad är det en ofri människa saknar?'],['Prata med andra på gården','Trälar levde nära andra människor. Vad är det en ofri människa saknar?']],
    ['Vem bestämde över en träl?','Vad kan en fri människa göra som en ofri inte kan?'],
    'En träl var inte fri. Ägaren bestämde var trälen skulle bo och arbeta. Trälar fanns på många håll i världen då.'),
  N('Vikingatiden varade från ungefär år 800 till ungefär år 1050. Hur många år är det?', 250,
    [[1850,'Du har lagt ihop årtalen. Vad gör man för att få veta hur långt det är mellan dem?'],[150,'Räkna från 800 till 1000 först. Hur många år är det?'],[350,'Räkna från 800 till 1000 först. Hur många år är det?']],
    ['Hur långt är det från 800 till 1000?','Räkna sedan från 1000 till 1050. Lägg ihop de två delarna.'],
    'Från 800 till 1000 är det 200 år. Från 1000 till 1050 är det 50 år. 200 + 50 = 250 år.')
];
const A2 = [
  V('I en grav i Sverige hittar arkeologer en bit siden. Siden är ett tyg som inte gjordes i Norden då. Vad kan man säga säkert?', 'Tyget har kommit hit från en annan plats.',
    [['Den döda personen hade rest till Asien.','Personen kan ha rest. Men kan tyget ha kommit hit på något annat sätt?'],['Personen i graven var född i ett annat land.','Kan en person som är född här äga ett tyg från ett annat land?']],
    ['Vad visar tyget, och vad gissar man bara?','Tänk dig alla sätt som ett tyg kan byta ägare på.'],
    'Siden gjordes inte här, så det måste ha kommit utifrån. Men personen kan ha köpt det eller fått det. Vi vet inte vem som reste.'),
  V('Handelsmän från Norden sålde ofta skinn i söder. Varför ville människor där köpa dem?', 'Där fanns det färre djur med tjock päls.',
    [['Där var skinn det enda man fick betala med.','Man betalade ofta med silver eller andra varor. Vad är vanligt i Norden men ovanligt i söder?'],['Där hade ingen lärt sig att jaga.','Människor jagade i söder också. Vilka djur fanns det gott om i norr?']],
    ['Vad fanns det gott om i Norden?','Tänk på klimatet. Var behöver djur en tjock päls?'],
    'I Norden är vintern kall, och djuren får tjock päls. Handel uppstår ofta när platser har olika saker.'),
  V('Arkeologer hittar silvermynt som är klippta i små bitar. De hittar också en liten våg. Vad är den troligaste förklaringen?', 'Man vägde upp rätt mängd silver som betalning.',
    [['Man klippte sönder mynten för att gömma dem.','Små bitar går att gömma. Men varför låg det en våg där?'],['Man tyckte att mynten var falska och slängde dem.','Skulle någon spara och väga något värdelöst?']],
    ['Varför låg vågen bredvid silvret?','Tänk dig att något kostar mindre än ett helt mynt.'],
    'Silver var värdefullt efter hur mycket det vägde. Behövdes lite silver klippte man av en bit och lade den på vågen.'),
  O('Hur blir ull till ett segel? Ordna arbetet.', ['Tråden vävs till långa tygbitar.','Ullen klipps av fåren.','Tygbitarna sys ihop till ett segel.','Ullen spinns till tråd.'], 'BDAC',
    ['Var kommer ullen ifrån?','Vad behöver man ha innan man kan väva?'],
    'Ullen klipps (B) och spinns till tråd (D). Tråden vävs till tyg (A). Tygbitarna sys ihop (C). Arbetet tog mycket lång tid.', 'Vad måste finnas innan någon kan göra tråd?'),
  V('Läs texten. Vad vill den visa?', 'Resan byggde på arbete av många hemma.',
    [['Bara de som seglade gjorde något viktigt.','Vem gjorde seglet och maten? Kunde skeppet ha seglat utan dem?'],['De som var hemma väntade och vilade.','Vilka arbeten står det om i texten? Vem gjorde dem?']],
    ['Vad behövde skeppet innan det kunde lämna stranden?','Räkna upp alla arbeten i texten. Vem utförde dem?'],
    'Utan segel, mat och en gård som sköts blir det ingen resa. Många kvinnor spann och vävde. Barn hjälpte till med djuren.',
    TEXT('Innan skeppet for (skriven för övningen)', 'Hela vintern satt Gunnvor och fyra andra kvinnor vid vävstolen. Tyget skulle bli ett segel.', 'Barnen vaktade fåren och samlade ved. De gamla torkade fisk till resan. En smed på gården gjorde nya nitar till skeppet.', 'På våren bar de ner allt till stranden. Åtta män klev ombord. De andra vände tillbaka till åkern, för nu skulle kornet sås.')),
  V('En orsak är varför något händer. En följd är vad som händer efteråt. Vilken mening är en orsak till resorna?', 'Människor ville få tag i silver och salt.',
    [['Silver från andra länder grävdes ner på Gotland.','Hände det före eller efter resorna? Vad fick folk att resa från början?'],['Nya ord från Norden började användas i England.','Hände det före eller efter resorna? Vad fick folk att resa från början?']],
    ['Vad fanns före resorna, och vad kom efter?','Pröva att börja så här: De reste för att …'],
    'Människor ville ha saker som var ovanliga hemma. Det är en orsak. Det nedgrävda silvret och de nya orden kom efter resorna.'),
  V('De engelska orden egg och window kommer från språket som talades i Norden på vikingatiden. Hur kom orden troligen till England?', 'Folk från Norden bodde där och pratade med andra.',
    [['Engelsmän läste nordiska böcker och lärde sig orden.','Böcker var mycket ovanliga i Norden då. Hur lär man sig ord utan böcker?'],['Några sjömän gick i land en enda dag.','Räcker en dag för att ändra ett språk? Vad behöver människor göra tillsammans?']],
    ['Hur lär sig människor ord av varandra?','Måste man träffas ofta eller bara en gång?'],
    'Många från Norden bosatte sig i England. Människor levde nära varandra i många år. Då blandades språken.'),
  V('Arkeologer hittar ett skepp i en gravhög. Vilken fråga kan skeppet inte svara på?', 'Vad personen i graven tyckte om resor',
    [['Hur stort skeppet var och hur det byggdes','Går det att mäta skeppet och titta på hur plankorna sitter?'],['Vilket sorts träd plankorna kom från','Går det att undersöka träet? Vad går inte att se i ett föremål?']],
    ['Vad kan man mäta och se på ett skepp?','Vad finns bara inne i en människas huvud?'],
    'Man kan mäta skeppet och undersöka träet. Men vad någon tänkte syns inte i ett föremål. Då behövs en berättelse eller en text.'),
  V('Titta på tidslinjen. Vad visar den?', 'De nådde platser allt längre västerut.',
    [['Alla reste till Nordamerika samma år.','Hur många händelser finns på linjen? Vilken kom först?'],['De flyttade till Island sist av allt.','Tiden går neråt på linjen. Vad står högst upp?']],
    ['Vilken händelse kom först, och vilken kom sist?','Vilken plats ligger närmast Norden, och vilken ligger längst bort?'],
    'Först kom Island, sedan Grönland och sist Nordamerika. Varje plats ligger längre västerut än den förra.', VASTER)
];
const A3 = [
  V('Nina säger: ”Alla på vikingatiden var krigare med horn på hjälmen.” Vad stämmer bättre?', 'De flesta var bönder, och inga hjälmar med horn är hittade.',
    [['De flesta var krigare, men hjälmarna hade inte några horn alls.','Hjälmen stämmer. Men vem skötte åkrar och djur om alla var krigare?'],['De flesta var handelsmän, och de hade horn på hjälmen i strid.','En del handlade. Men vad har arkeologer hittat när det gäller hjälmar?']],
    ['Vad behövde människor ha varje dag för att leva?','Pröva två saker: Vad arbetade folk med? Vad har arkeologer hittat?'],
    'Nästan alla levde av jord och djur. Ingen hjälm som man har hittat från vikingatiden har horn. Den bilden blev vanlig på 1800-talet, i teater och konst.'),
  V('I en grav ligger en våg, några silverbitar och ett svärd. Vilken slutsats är försiktig och passar bäst?', 'Personen kan ha handlat, men vi vet inte säkert.',
    [['Personen var krigare, för det ligger ett svärd där.','Svärdet är ett fynd av tre. Vad kan vågen och silvret betyda?'],['Personen var handelsman, och det är säkert.','Vågen passar. Men kan någon annan ha lagt sakerna i graven?']],
    ['Pekar alla tre fynden åt samma håll?','Vem lade sakerna i graven? Vad vet man, och vad tror man?'],
    'Vågen och silvret passar med handel. Men andra lade sakerna i graven. Därför skriver forskare ofta kan, troligen eller kanske.'),
  V('Vad visar texten om handel och plundring?', 'Samma människor kunde göra båda delarna.',
    [['Handelsmän och plundrare var alltid olika människor.','Vilka reste första sommaren? Vilka reste nästa sommar?'],['Gruppen handlade när platsen saknade vakter.','Var fanns det vakter? Vad gjorde gruppen där?']],
    ['Vilka var med på de två resorna?','Jämför platserna: Var fanns det vakter? Vad gjorde gruppen på varje plats?'],
    'Det var samma grupp båda somrarna. Där det fanns vakter bytte de varor. Där det inte fanns några tog de med våld.', SOMRAR),
  V('Handelsmän sålde också människor som trälar. Vilken slutsats är rimlig?', 'Handeln gav rikedom åt några men tog friheten från andra.',
    [['Handeln var bra för alla som var med på resorna.','Vilka var med på skeppet utan att själva ha valt det?'],['Handeln med människor märktes inte av någon alls.','Vad förlorade den som blev såld? Vad förlorade familjen?']],
    ['Vem tjänade på handeln? Vem förlorade?','Tänk på två personer: den som sålde och den som blev såld.'],
    'Den som sålde fick silver. Den som såldes förlorade sin frihet och sitt hem. Samma händelse kan betyda olika saker för olika människor.'),
  V('Forskare vet mycket mindre om trälarna än om rika hövdingar. Vilken är en viktig orsak?', 'Trälarna lämnade få egna saker och texter efter sig.',
    [['Det fanns nästan inga trälar i Norden.','Trälar nämns i flera gamla lagar. Vad brukar forskare använda för att få veta något?'],['Trälarna arbetade bara på hemliga platser.','Trälar arbetade på vanliga gårdar. Vad brukar forskare använda för att få veta något?']],
    ['Vad behöver forskare för att få veta något om en människa?','Jämför gravar, runstenar och ägodelar. Vem hade råd med dem?'],
    'En hövding kunde få en stor grav och en runsten. En träl ägde nästan ingenting. Då blir det färre källor kvar.'),
  O('Hur kan en handelsplats växa fram? Ordna händelserna.', ['Fler skepp kommer till stranden varje sommar.','Hantverkare bygger hus och bor där hela året.','Två skepp möts vid stranden och byter varor.'], 'CAB',
    ['Vad är den minsta händelsen, som allt kan börja med?','När lönar det sig för en hantverkare att flytta dit?'],
    'Först möts några få (C). Andra hör om platsen och kommer dit (A). När det finns många kunder flyttar hantverkare dit (B).', 'Skulle en hantverkare flytta till en strand där ingen handlar?'),
  V('Jämför handeln då och nu. Vad är lika?', 'Man hämtar varor som saknas hemma.',
    [['Man betalar med silver efter vikt.','Läs raden om betalning. Står det samma sak i båda kolumnerna?'],['Man vet priset innan man reser.','Hur fick man veta priset då, enligt tabellen?']],
    ['Vilken rad handlar om varför man handlar?','Jämför en rad i taget. Leta efter det som inte har ändrats.'],
    'Sättet att betala och resa har ändrats. Men skälet är detsamma: Människor vill ha sådant som inte finns hemma.',
    TABELL('Handel då och nu', ['Fråga','Omkring år 900','I dag'], [['Varför?','salt och glas saknas','kaffe och bananer saknas'],['Betalning','silver på en våg','kort eller mobil'],['Pris','man förhandlar på plats','syns på nätet']])),
  N('På en marknad är en häst värd 3 kor. Astrid har 4 hästar och byter alla mot kor. Sedan säljer Astrid 2 av korna. Hur många kor har Astrid kvar?', 10,
    [[12,'Så många kor fick Astrid först. Vad hände sedan?'],[5,'Du har lagt ihop 4 och 3. Hur många kor blir det för varje häst?'],[14,'Astrid säljer korna. Blir de fler eller färre då?']],
    ['Hur många kor får Astrid för en häst? Och för fyra?','Räkna först ut hur många kor det blir. Ta sedan bort dem som säljs.'],
    '4 · 3 = 12 kor. Astrid säljer 2. 12 − 2 = 10 kor kvar.'),
  V('I en text står det: ”Omkring år 1000 upptäckte vikingar det tomma Nordamerika.” Vad behöver rättas?', 'Där bodde redan människor.',
    [['Vikingar kom aldrig fram dit.','Arkeologer har hittat rester av deras hus där. Vilket ord i meningen är det som inte stämmer?'],['Resan gjordes på 1800-talet.','Årtalet stämmer ungefär. Vilket ord i meningen är det som inte stämmer?']],
    ['Vad betyder ordet tomma här?','Fundera på vilka som levde i Nordamerika långt före skeppen.'],
    'Det hade bott människor i Nordamerika i många tusen år. Platsen var ny för dem som kom från Norden, men inte tom.')
];

/* ---------- Del 2: När Norden blev kristet ---------- */
const FORMEN = TEXT('Smedens form', 'I Danmark har man hittat en form av sten från vikingatiden. En smed hällde smält metall i den.', 'Formen har plats för tre smycken. Två blir kors, som är kristendomens tecken. Ett blir Tors hammare, som är ett tecken från asatron.');
const ISLAND = TEXT('Beslutet på Island', 'Omkring år 1000 samlades hövdingarna på Island till ting. En del var kristna. Andra följde asatron. De var rädda att landet skulle delas i två.', 'De lät en klok man fundera. Till slut bestämdes det att alla skulle ha samma lag och döpas. Men i början fick man följa den gamla tron hemma.', 'En präst skrev ner berättelsen mer än hundra år senare.');

const B1 = [
  V('Vad visar formen som smeden använde?', 'Smeden hade kunder med olika tro.',
    [['Alla smedens kunder var kristna.','Två av smyckena är kors. Men vad är det tredje?'],['Ingen bar smycken på den tiden.','Vad skulle formen användas till?']],
    ['Vilka två sorters smycken kunde smeden göra?','Vem ville köpa ett kors? Vem ville köpa en hammare?'],
    'Smeden kunde göra både kors och Tors hammare. Då fanns det människor med olika tro på samma plats.', FORMEN),
  T('En person reser till andra platser för att berätta om sin tro. Personen vill att fler ska få samma tro. Vad kallas personen?', 'missionär', ['en missionär','missionären','missionärer','misionär','missionar'],
    [['präst','En präst arbetar ofta i en kyrka på en plats. Vad kallas den som reser för att sprida sin tro?'],['munk','En munk lever i ett kloster. En del munkar reste. Vad kallades de då?']],
    ['Vad är personens uppdrag på resan?','Ordet börjar som mission. Det betyder uppdrag.'],
    'En sådan person kallas missionär. Flera missionärer kom till Norden från kristna länder i söder och väster.', 'Tänk på ordet mission. Vad kan den som har en mission kallas?'),
  V('En familj på 800-talet firar flera gudar. En av dem är Tor. De har alltid gjort så. Vilken tro har familjen troligen?', 'Asatro',
    [['Kristendom','I kristendomen finns en enda Gud. Hur många gudar firar familjen?'],['Samma tro som alla i världen','Det fanns många religioner då, precis som nu. Vilken tro har guden Tor?']],
    ['Hör guden Tor till en religion med en eller flera gudar?','Tor, Oden och Freja är gudar i samma tro.'],
    'Tor är en av gudarna i asatron. Den tron var vanlig i Norden före kristendomen.'),
  V('Hur kunde en ny tro komma till en by med hjälp av handel?', 'Människor möttes och berättade för varandra.',
    [['Handelsmän sålde tron för silver på torget.','En tro är ingen vara. Vad gör människor när de träffas?'],['Varor från andra länder ändrade vad folk trodde.','En kryddpåse kan inte berätta något. Vem kan det?']],
    ['Vad gör människor medan de äter och handlar tillsammans?','Tänk på hur du får veta saker om andra platser.'],
    'Handelsmän mötte kristna i andra länder. De såg kyrkor och hörde berättelser. Sedan berättade de hemma.'),
  V('En mäktig kung låter döpa sig. Vad händer troligen med människorna som bor nära kungen?', 'Fler av dem låter också döpa sig.',
    [['Alla i hela Norden byter tro samma dag.','Hur snabbt kunde en nyhet resa då? Kunde kungen bestämma över alla?'],['Ingen av dem märker någon skillnad alls.','Vilka ville vara vänner med kungen? Vad kunde de göra då?']],
    ['Vem ville hålla sig väl med kungen?','Tänk på hur människor påverkas av den som har makt.'],
    'Många i kungens närhet följde efter. Men längre bort kunde det dröja länge.'),
  O('Hur ändrades tron i en bygd? Ordna från först till sist.', ['Kristna och asatroende bor grannar.','De flesta är kristna och går till en kyrka.','Nästan alla följer asatron.'], 'CAB',
    ['Vilken tro fanns först i bygden?','Vad måste komma mellan ”nästan ingen är kristen” och ”de flesta är kristna”?'],
    'Asatron fanns först (C). Under en tid fanns båda sida vid sida (A). Efter lång tid var de flesta kristna (B).', 'Kan alla byta tro på en gång, eller sker det lite i taget?'),
  V('Torsdag har fått sitt namn efter guden Tor. Vi säger fortfarande torsdag. Vad visar det?', 'Gamla ord kan leva kvar i en ny tid.',
    [['Alla som säger torsdag följer asatron.','Tänk på alla som säger torsdag i dag. Har de samma tro?'],['Ordet hittades på för några år sedan.','Var kommer guden Tor ifrån? Är han ny eller gammal?']],
    ['När levde människor som firade Tor?','Tron ändrades. Vad ändrades inte?'],
    'De flesta slutade fira Tor för länge sedan. Men namnet på dagen blev kvar. Allt ändras inte på en gång.'),
  V('I en by skriver man med runor. En präst flyttar dit och läser ur en bok på latin, kyrkans språk. Vad är nytt för byn?', 'Böcker och ett nytt sätt att skriva',
    [['Att människor kan berätta något','Berättelser fanns långt före prästen. Vad har prästen i handen?'],['Att man skriver för första gången','Vad skrev man med i byn innan prästen kom?']],
    ['Vad hade prästen med sig som ingen i byn hade?','I Norden skrev man runor, ofta i sten och trä. Vad skrev prästen i?'],
    'Med kyrkan kom böcker skrivna på latin med latinska bokstäver. Det är nästan samma bokstäver som vi har i dag.'),
  V('Asatron var vanlig i stora delar av Norden. Samerna i norr hade en egen religion. Vad kan man då säga om tiden före kristendomen?', 'Det fanns mer än en religion i Norden.',
    [['Alla i Norden hade samma religion.','Läs om samerna igen. Hade de asatro?'],['Det fanns ingen religion i norr.','Vad står det om samerna? Bodde de i norr eller söder?']],
    ['Hur många religioner nämns i frågan?','Jämför vad som står om samerna med vad som står om andra delar av Norden.'],
    'Frågan nämner två religioner: asatron och samernas religion. Människor i Norden hade alltså inte samma tro överallt.')
];
const B2 = [
  V('Varför valde hövdingarna på Island en enda lag och tro för alla?', 'De ville undvika att landet delades.',
    [['De ville hindra folk från att handla.','Står det något om handel i texten? Vad var de rädda för?'],['De ville att ingen skulle få ha kvar sin tro.','Läs vad som gällde hemma i början. Var allt förbjudet?']],
    ['Vad var hövdingarna rädda för?','Leta i det första stycket. Vad kunde hända om de inte kom överens?'],
    'Hövdingarna var rädda att landet skulle delas i två. Därför gjorde de en överenskommelse där båda sidor fick något.', ISLAND),
  V('I en orörd grav från 900-talet låg ett kors av silver. På kistan satt små hammare, ett tecken för guden Tor. Vad är en rimlig tolkning?', 'Den gamla och den nya tron möttes där.',
    [['Personen hade ingen tro alls.','Hur många tecken för tro finns i graven?'],['Någon har lagt dit korset i vår tid.','Graven var orörd när den hittades. Vad kan två olika tecken betyda?']],
    ['Vad står korset för? Vad står hammaren för?','Kan två olika sorters tecken vara viktiga för samma familj?'],
    'Korset hör till kristendomen och hammaren till asatron. Kanske ville man vara säker. Kanske trodde familjemedlemmar olika. Vi vet inte.'),
  V('En orsak kommer före. En följd kommer efter. Vad är en följd av att kyrkan fick makt i Norden?', 'Bönder började betala tionde till kyrkan.',
    [['Missionärer reste hit från andra länder.','Kom missionärerna före eller efter att kyrkan fick makt här?'],['Handelsmän såg kyrkor i andra länder.','Hände det före eller efter att kyrkan fick makt här?']],
    ['Vilken av händelserna kunde inte ske innan kyrkan fanns här?','Tionde är en tiondel av skörden. Vem fick den?'],
    'Missionärer och handelsmän var med och förde hit tron. Tiondet kom när kyrkan redan hade blivit stark.'),
  V('På en stor gård i Varnhem i Västergötland finns kristna gravar från 900-talets första hälft. Olof Skötkonung blev kristen omkring år 1000. Han brukar kallas Sveriges första kristna kung. Vad visar det?', 'En del människor var kristna före kungen.',
    [['Kungen bestämde att gården skulle bli kristen.','Vilket kom först, gravarna eller kungen?'],['Gravarna hör till människor med asatro.','Läs vad det står om gravarna. Vilken tro hade de?']],
    ['Vilket är äldst, gravarna eller kungen?','Rita en tidslinje. Sätt ut 900-talets början och år 1000.'],
    'Gravarna är äldre än den kristna kungen. Tron kom alltså inte bara uppifrån. På en del gårdar valde människor den tidigare.'),
  V('På många runstenar från 1000-talet står det att någon har byggt en bro. Där finns ofta också ett kors. Många forskare tror att brobygget var en god gärning. Vem hade nytta av bron?', 'Alla som skulle ta sig fram på vägen',
    [['Bara den som lät bygga bron och hugga stenen','Kan en bro användas av en enda person? Vilka gick på vägen?'],['Bara främmande handelsmän som kom med skepp','Skepp seglar på vatten. Vilka behöver en bro?']],
    ['Vad är en bro till för?','Tänk på alla som går, rider eller kör en vagn över en blöt mark.'],
    'En bro hjälper alla på vägen. Att hjälpa andra sågs som en god gärning. Därför kunde man vilja berätta om bron på en sten.'),
  O('Så kan en kyrka ha kommit till en gård. Ordna händelserna.', ['Kyrkan av trä blir för liten.','En stor kyrka av sten byggs.','En rik bonde på gården blir kristen.','Bonden låter bygga en liten kyrka av trä.'], 'CDAB',
    ['Vem behövde vilja ha en kyrka först?','Vilken kyrka byggdes först, den lilla eller den stora?'],
    'Bonden blir kristen (C) och bygger en liten träkyrka (D). När den blir för liten (A) byggs en större av sten (B).', 'Varför skulle någon bygga en kyrka innan någon där är kristen?'),
  V('Du vill veta något om asatron från människor som själva levde med den. Vilken källa passar bäst?', 'Hammaren, för den användes på 900-talet.',
    [['Munkens text, för den är längst.','En lång text kan berätta mycket. Men hade munken den tron?'],['Boken, för den är skriven sist.','Den som skriver sent vet mycket. Men levde författaren på 900-talet?']],
    ['Vem gjorde eller använde varje källa?','Läs kolumnerna Vem och När. Vilken källa är från människor med asatro?'],
    'Munken och bokens författare var kristna. Hammaren bars av någon som levde med asatron. Men den kan inte berätta med ord.',
    TABELL('Tre källor', ['Källa','Vem?','När?'], [['En munks text','kristen munk','800-talet'],['En bok om gudarna','kristen författare','1200-talet'],['Tors hammare, ett smycke','någon med asatro','900-talet']])),
  V('I Uppland byggdes många kyrkor under 1100- och 1200-talen. Längst i norr, i Sápmi, kom de flesta kyrkor först på 1600-talet eller senare. Vad visar det?', 'Förändringen kom vid olika tid på olika platser.',
    [['Samerna hade ingen religion före kyrkorna.','Samerna hade en egen religion. Vad jämför uppgiften, tro eller tid?'],['Alla delar av Norden blev kristna på 1100-talet.','Läs vad som står om norr. Vilket århundrade är det?']],
    ['Vilka två tider jämförs?','Hur många hundra år skiljer det mellan platserna?'],
    'Det skiljer ungefär 400 år eller mer. Samerna hade en egen religion långt efter att andra blivit kristna. Därför finns inget enda årtal för hela Norden.'),
  N('Tionde betyder att en tiondel av skörden går till kyrkan. En tunna var ett mått för säd. En bonde skördar 60 tunnor korn. Hur många tunnor går till kyrkan?', 6,
    [[10,'En tiondel betyder inte tio tunnor. Hur många delar ska skörden delas i?'],[54,'Så många tunnor har bonden kvar. Hur många går till kyrkan?'],[50,'Du har tagit bort tio. Hur stor är en del om 60 delas i tio lika delar?']],
    ['I hur många lika delar ska skörden delas?','Dela tunnorna i tio högar. Hur många hamnar i varje hög?'],
    'En tiondel är en av tio lika delar. 60 / 10 = 6. Kyrkan får 6 tunnor.')
];
const B3 = [
  V('Olle säger: ”Alla i riket blev kristna samma dag som kungen döptes.” Vilket fynd talar tydligast emot det?', 'Gravar med asatrons tecken, 50 år efter kungens dop',
    [['Ett kors av silver som är lika gammalt som kungens dop','Korset passar med att någon var kristen då. Men vilket fynd visar att andra inte var det?'],['En kyrka som byggdes året efter kungens dop','Kyrkan visar att det fanns kristna. Vilket fynd visar något annat?']],
    ['Vad måste ett fynd visa för att Olle ska ha fel?','Leta efter fyndet där någon fortfarande har en annan tro senare.'],
    'Om människor begravdes på det gamla sättet 50 år senare hade inte alla bytt tro. Förändringen tog alltså tid.'),
  V('Läs de två källorna. Vilken slutsats passar bäst?', 'Munken berättar kanske bara det som gick bra.',
    [['Arkeologen måste ha räknat fel på åren.','Kan båda källorna ha rätt om olika saker? Vad ville munken visa?'],['Munkens brev är säkrast, för munken var där.','Munken var på plats. Men vem skrev munken till, och varför?']],
    ['Vem läste munkens brev? Vad ville den personen höra?','Jämför: Vad säger brevet om alla? Vad säger gravarna?'],
    'Munken skrev till sin chef och ville nog visa ett bra resultat. Gravarna visar att en del behöll sina gamla seder. Två källor ger en bättre bild än en.',
    TEXT('Två källor (skrivna för övningen)', 'En munks brev till sin biskop, 850-talet: Jag har talat med alla i byn. De blev glada och lät döpa sig samma dag. Skicka gärna mer pengar till kyrkan.', 'En arkeologs rapport, 2010-talet: Vi har undersökt 40 gravar i byn. Under hela 900-talet begravdes många på det gamla sättet, med mat och redskap. Bara några få gravar har kors.')),
  V('Berättelsen om Islands beslut skrevs ner mer än hundra år efteråt. Hur ska man se på den?', 'Som viktig, men inte säker i varje detalj',
    [['Som helt säker, för den som skrev var präst','Kunde prästen själv ha varit med? Hur fick prästen veta vad som hände?'],['Som värdelös, för allt i den måste vara fel','Kan en berättelse minnas det viktiga och glömma smådelar?']],
    ['Hur minns människor något som hände för hundra år sedan?','Tänk på en historia som har berättats av många. Vad stannar kvar, och vad ändras?'],
    'Berättelsen är den bästa källa vi har om mötet. Men den som skrev var inte där. Därför kan delar ha ändrats på vägen.'),
  V('Läs tabellen. Vilken slutsats passar bäst?', 'Människor kunde ha olika skäl att byta tro.',
    [['Alla bytte tro av samma skäl.','Jämför skälen i de tre raderna. Är de lika?'],['Bara kungar hade något skäl.','Hur många personer i tabellen har ett skäl?']],
    ['Vad skiljer de tre skälen åt?','Säg varje skäl med egna ord. Handlar det om makt, handel eller något annat?'],
    'Kungen tänkte på makt, handelsmannen på affärer och bonden på hopp om livet efter döden. Samma förändring kan ha flera orsaker.',
    TABELL('Tre personer (skrivet för övningen)', ['Vem?','Skäl att döpas'], [['En kung','få vänner bland andra kristna kungar'],['En handelsman','bli litad på av kristna köpare'],['En bonde','hopp om ett liv efter döden']])),
  V('Ordet jul fanns i Norden före kristendomen. Det var namnet på en fest mitt i vintern. Senare fick kristnas fest om Jesu födelse samma namn. Vad visar det?', 'Något gammalt kan få ett nytt innehåll.',
    [['Allt gammalt försvann när den nya tron kom.','Vad hände med ordet jul? Finns det kvar?'],['Den kristna festen fanns i Norden först av alla.','Vilken fest hade namnet jul från början?']],
    ['Vad blev kvar, och vad blev nytt?','Skilj på namnet och på vad man firade.'],
    'Namnet och tiden på året blev kvar. Men det många firade blev något annat. Förändring betyder inte alltid att allt byts ut.'),
  V('I en gammal lärobok står det: ”När kristendomen kom blev allt i Norden bättre.” Vad är problemet med meningen?', 'Det är en åsikt, inte ett faktum.',
    [['Det är fel tid, för det hände på 1700-talet.','Kristendomen kom långt före 1700-talet. Vilket ord i meningen är en åsikt?'],['Det är för kort, så det går inte att förstå.','Meningen går att förstå. Men går det att bevisa att allt blev bättre?']],
    ['Går det att mäta om allt blev bättre?','Vem tyckte att det blev bättre? Kan någon ha tyckt annorlunda?'],
    'Ordet bättre är ett omdöme. Den som älskade den gamla tron tyckte nog något annat. En historiker skriver hellre vad som ändrades och för vem.'),
  O('Hur kunde kyrkan bli stark i ett rike? Ordna händelserna.', ['Kyrkan får egna biskopar och mycket mark.','Kungen låter döpa sig.','Kyrkan är så stark att den kan säga emot kungen.','Kungen skyddar präster och ger dem mark.'], 'BDAC',
    ['Varför skulle en kung skydda präster? Vad måste ha hänt innan?','Vad behöver kyrkan ha för att våga säga emot en kung?'],
    'Kungen döps (B) och hjälper sedan prästerna (D). Kyrkan växer och får biskopar och mark (A). Till slut är den en egen makt (C).', 'Vem hade mest makt i början, kungen eller kyrkan?'),
  V('En del runstenar från 1000-talet restes av kvinnor. Det kostade mycket att låta hugga en sten. Vad kan det berätta?', 'En del kvinnor kunde bestämma över egendom.',
    [['Alla kvinnor på den tiden var rika.','Står det att alla reste stenar? Vad kostade en sten?'],['Kvinnorna högg själva alla runstenar.','Den som reser en sten kan låta någon annan hugga den. Vad behövdes för att betala?']],
    ['Vad måste en person ha för att kunna betala för en sten?','Gäller det alla kvinnor eller en del av dem?'],
    'Den som betalade för en sten måste ha haft något att betala med. Stenarna visar att en del kvinnor hade både råd och rätt att bestämma.'),
  V('En del kyrkor byggdes nära platser där människor redan brukade samlas. Vad kan vara ett klokt skäl till det?', 'Människor var vana att komma dit.',
    [['Människor hade glömt bort platsen.','Läs frågan igen. Brukade folk samlas där?'],['Människor fick inte gå dit längre.','Vem skulle då komma till kyrkan? Vad ville man med kyrkan?']],
    ['Vad behöver en kyrka för att fungera?','Tänk dig att du ska öppna en samlingsplats. Var vill du att den ligger?'],
    'Dit gick redan vägar, och folk kände till platsen. En ny sed blir vanligare om den får plats i något man redan gör.')
];

/* ---------- Del 3: Livet på medeltiden ---------- */
const BARN = TABELL('Två barn på 1300-talet (skrivet för övningen)', ['Fråga','Botilda','Henning'], [['Bor','på en gård','i en stad'],['Familjen','odlar korn','gör skor'],['Lär sig','valla får, baka','sy läder, räkna'],['Leker med','djur av trä','kulor av lera']]);
const TIONDE = TABELL('Så delades tiondet ofta', ['Del','Gick till'], [['En tredjedel','prästen i socknen'],['Resten, i tre lika delar','kyrkans hus, biskopen och de fattiga']]);

const C1 = [
  V('Mikael bor i Visby på 1300-talet. Mikael gör skor i sin verkstad och säljer dem i staden. Vilken grupp hör Mikael till?', 'Borgarna',
    [['Bönderna','En bonde lever av att odla och ha djur. Vad lever Mikael av?'],['Prästerna','En präst arbetar i kyrkan. Var arbetar Mikael?']],
    ['Var bor Mikael, och vad arbetar Mikael med?','Hantverkare och köpmän i städerna hade ett eget namn.'],
    'Hantverkare och köpmän som bodde i en stad kallades borgare.'),
  V('En bonde lämnar smör och korn till kungens man. Allt går till kungen. Vad kallas det bonden betalar?', 'Skatt',
    [['Tionde','Tionde gick till kyrkan. Vem får smöret här?'],['Lön','Lön får man för ett arbete. Får bonden något, eller lämnar bonden något?']],
    ['Vem får varorna till slut?','Man betalade till två olika. Den ena var kyrkan. Vad kallas det som gick till den andra?'],
    'Det som gick till kungen var skatt. Det som gick till kyrkan kallades tionde.'),
  O('Hur blev säd till bröd på medeltiden? Ordna arbetet.', ['Mjölet blir deg och bakas till bröd.','Säden skärs av på åkern.','Kornen mals till mjöl.','Kornen slås loss från stråna.'], 'BDCA',
    ['Var är säden från början?','Kan man mala korn som sitter kvar på strået?'],
    'Säden skärs av (B). Kornen slås loss (D) och mals till mjöl (C). Sedan bakas brödet (A). Allt gjordes med händer och enkla redskap.', 'Vad måste hända innan kornen kan malas?'),
  V('Tänk dig en resa genom Sverige på 1300-talet. Vilka skulle du möta flest av?', 'Bönder som arbetar på sina åkrar',
    [['Riddare som rider till en borg','Riddare syns ofta i sagor. Men vem odlade maten till alla?'],['Köpmän som bor i stora städer','Städerna var få och små. Var bodde de flesta?']],
    ['Var bodde de flesta, i städer eller på landet?','Tänk på hur mycket arbete det var att odla mat till alla.'],
    'De allra flesta bodde på landet och var bönder. Riddare och köpmän var få.'),
  V('Vid ett gammalt kloster har man hittat en liten häst av trä från medeltiden. Vad berättar den troligen?', 'Att barn lekte på medeltiden',
    [['Att hästar var små på medeltiden','Är hästen ett riktigt djur? Vem kan ha haft den?'],['Att nunnor red på trähästar','Hästen är liten nog att hålla i handen. Vem kan ha haft den?']],
    ['Hur stor är hästen, och vad är den gjord av?','Vem brukar ha små djur av trä?'],
    'Hästen är troligen en leksak. Barn på medeltiden fick arbeta tidigt, men de lekte också.'),
  T('Nunnor och munkar levde tillsammans på en särskild plats. Där bad de, arbetade och skrev böcker. Vad kallas platsen?', 'kloster', ['ett kloster','klostret','klostren'],
    [['kyrka','En kyrka besöker man. Vad kallas platsen där nunnor och munkar också bor?'],['borg','På en borg bodde kungens folk. Var bodde nunnor och munkar?']],
    ['Var bor en munk?','Ordet börjar på kl.'],
    'Platsen kallas kloster. Nunnor bodde i ett kloster och munkar i ett annat.', 'Vad kallas ett hus där munkar eller nunnor bor och ber?'),
  V('Runt en del städer byggdes en hög mur med portar. Vad var portarna bra för?', 'Man kunde se vilka som kom med varor.',
    [['Man slapp ha vägar in till staden.','Vägarna gick genom portarna. Vad kunde vakterna göra där?'],['Man kunde odla säd på insidan.','Säden odlades mest utanför. Vad kunde vakterna göra vid porten?']],
    ['Vad händer om alla måste gå in på samma ställe?','Den som sålde varor fick ofta betala en avgift. Var var det enklast att ta emot den?'],
    'Muren skyddade staden. Vid porten kunde vakter se vem som kom och ta betalt för varor.'),
  V('Hur lärde sig barnen på gården sitt arbete?', 'De var med och hjälpte de vuxna.',
    [['De gick i skolan varje dag.','Står det något om skola i texten? Vad gjorde Sigge och Ragna?'],['De läste om det i böcker.','Böcker var dyra och ovanliga. Vem visade barnen hur man gör?']],
    ['Vem var barnen tillsammans med under dagen?','Läs vad Sigge och Ragna gjorde. Vem visade dem?'],
    'Barnen följde med och gjorde som de vuxna. Få barn på landet gick i skola.',
    TEXT('En dag i augusti (skriven för övningen)', 'Sigge är sju år och bär vatten till åkern. Ragna är elva, har fått en egen skära och går bredvid sin moster.', 'Mostern visar hur man håller. På kvällen leker de i höet tills det blir mörkt.')),
  V('En rik familj slipper skatt till kungen. De hör till frälset. Vad måste de göra i stället?', 'Hjälpa kungen i krig med häst och vapen',
    [['Lämna en tiondel av skörden till kungen','En tiondel av skörden gick till kyrkan. Vad behövde kungen när det blev krig?'],['Arbeta på kungens åker varje sommar','Frälset lät andra arbeta på åkern. Vad behövde kungen när det blev krig?']],
    ['Vad behövde kungen som var dyrt att ha?','Tänk på hur man stred på medeltiden.'],
    'Frälset skickade en ryttare med häst och vapen. Det var dyrt. I utbyte slapp familjen skatt.')
];
const C2 = [
  V('Jämför barnen i tabellen. Vad är lika för båda?', 'De lär sig det som familjen arbetar med.',
    [['De hjälper till att sköta gårdens djur.','Vem av dem bor på en gård? Vad gör den andras familj?'],['De får lära sig att räkna.','Titta på raden Lär sig. Gäller räkning båda?']],
    ['Vad gör varje familj? Vad lär sig barnet i den familjen?','Jämför raden Familjen med raden Lär sig.'],
    'Botilda lär sig gårdens arbete och Henning lär sig arbetet med skor. Arbetet är olika, men båda lär sig av sin familj.', BARN),
  V('Vad visar texten om kvinnor i staden?', 'En änka kunde leda en verkstad.',
    [['Kvinnor fick inte arbeta i en verkstad.','Vem bestämmer i verkstaden i texten? Vem säljer skålarna?'],['Alla kvinnor i staden ägde en verkstad.','Texten handlar om en person. Kan man säga något om alla?']],
    ['Vad gör Kristina efter det att mannen är borta?','Leta efter det Kristina bestämmer om i texten.'],
    'Kristina leder arbetet, köper metall och bestämmer priset. En gift kvinna hade ofta mindre att säga till om enligt lagen. En änka fick bestämma mer själv.',
    TEXT('Verkstaden vid torget (skriven för övningen)', 'På 1400-talet bor Kristina i en stad vid kusten. Hennes man gjorde skålar av tenn. När han dog tog Kristina över verkstaden. En kvinna vars man har dött kallas änka.', 'Nu är det Kristina som köper metall och bestämmer priset. Två unga män arbetar åt henne. På lördagar säljer de skålarna på torget.', 'Stadens råd vet om det. Kristina betalar skatt som de andra.')),
  V('Bönder kom ofta till torget med smör, ägg och säd. Tänk dig att de slutade komma. Vad skulle hända i staden?', 'Det skulle bli brist på mat.',
    [['Staden skulle få fler bönder.','Bönderna bor på landet. Vad hade de med sig till torget?'],['Borgarna skulle slippa arbeta.','Borgarna behöver äta. Var kom maten ifrån?']],
    ['Vad sålde bönderna på torget?','Kunde de som bodde i staden odla allt de behövde?'],
    'De flesta i staden odlade för lite för att klara sig. Staden behövde landet för maten. Bönderna behövde staden för salt och redskap.'),
  O('En lärling är en ung person som lär sig ett yrke. En mästare får ha en egen verkstad. Ordna Jörans väg.', ['Jöran får betalt och arbetar hos flera mästare.','Jöran öppnar en egen verkstad.','Jöran flyttar hem till en mästare som lärling.','Jöran visar ett arbete för att bli godkänd.'], 'CADB',
    ['Vad kan Jöran allra först, mycket eller lite?','Vad måste man visa innan man får bli sin egen chef?'],
    'Jöran börjar som lärling (C). Sedan arbetar Jöran mot betalning (A). Ett provarbete visar vad Jöran kan (D). Då får Jöran ha en egen verkstad (B).', 'Får någon betalt innan den har lärt sig yrket?'),
  N('En bondfamilj skördar 50 tunnor säd. 5 tunnor går till kyrkan och 7 till kungen. 12 tunnor sparas för att sås nästa år. Hur många tunnor har familjen kvar att äta?', 26,
    [[24,'Så många tunnor försvinner. Hur många blir kvar av 50?'],[38,'Du har dragit bort det till kyrkan och kungen. Vad mer får familjen inte äta upp?'],[45,'Du har bara dragit bort en sak. Vilka fler ska bort?']],
    ['Vilka tunnor får familjen inte äta?','Lägg ihop alla tunnor som ska bort. Dra sedan bort dem från 50.'],
    '5 + 7 + 12 = 24 tunnor ska bort. 50 − 24 = 26 tunnor är kvar. De ska räcka hela året.'),
  V('Kungen ville gärna ha städer i sitt rike. Vad tjänade kungen på dem?', 'Handeln gav pengar i avgifter och skatt.',
    [['Städerna odlade mer säd än landet.','Var fanns åkrarna? Vad gjorde man mest i en stad?'],['I städerna behövde ingen betala något.','Borgare betalade skatt. Vart gick en del av pengarna?']],
    ['Vad hände i städerna varje marknadsdag?','Vem kunde ta betalt när varor såldes?'],
    'I städerna samlades handeln på ett ställe. Där kunde kungen ta ut avgifter och skatt. Därför gav kungen städerna särskilda rättigheter.'),
  V('I klostren kunde fler läsa än i byarna. Vad är en viktig orsak?', 'Där fanns böcker, och arbetet krävde läsning.',
    [['Där bodde bara människor som var smartare.','Man lär sig läsa om någon visar. Vad fanns i klostren som saknades i byarna?'],['Där slapp alla att arbeta med händerna.','Nunnor och munkar arbetade också i kök och trädgård. Vad använde de när de bad?']],
    ['Vad behöver man för att lära sig läsa?','Tänk på vad nunnor och munkar gjorde varje dag.'],
    'Nunnor och munkar läste böner och skrev av böcker. Därför fick de lära sig läsa. En bonde hade sällan en bok.'),
  V('Arkeologer undersöker en grop från medeltiden. Där slängde man sopor. Där ligger fiskben, trasiga krukor och en sko. Vad kan gropen berätta som ett brev från kungen inte kan?', 'Vad vanliga människor åt och använde',
    [['Vilka lagar som gällde i riket','Skriver man lagar i en sopgrop? Var brukar de stå?'],['Vem som blev kung efter den förra','Det kan stå i ett brev. Vad berättar ben och krukor?']],
    ['Vem slängde sakerna i gropen?','Tänk på din egen papperskorg. Vad skulle den berätta om din dag?'],
    'Soporna visar mat, kläder och saker från vardagen. Det brydde sig den som skrev kungens brev sällan om.'),
  V('Tabellen visar hur tiondet kunde delas. Vad kan man läsa ut?', 'En del av tiondet hjälpte de fattiga.',
    [['Allt tionde gick till biskopen.','Vilka fler står i tabellen?'],['Kungen fick den allra största delen av tiondet.','Finns kungen med i tabellen? Vad betalade man till kungen?']],
    ['Vilka får del av tiondet?','Läs en rad i taget. Pröva sedan varje svar.'],
    'Prästen fick en tredjedel. Resten delades mellan kyrkans hus, biskopen och de fattiga. Kungen finns inte med, för tiondet gick till kyrkan.', TIONDE)
];
const C3 = [
  V('Många tror att medeltiden mest handlade om riddare och borgar. Vad är en rimlig förklaring?', 'Sagor och filmer berättar oftast om dem.',
    [['De flesta människor bodde på en borg.','Hur många kunde bo på en borg? Var bodde de som odlade maten?'],['Det finns inga källor om andra människor.','Arkeologer hittar krukor, skor och redskap. Vems saker är det?']],
    ['Var har de flesta sett en riddare?','Vad är mest spännande att göra film om? Är det också det vanligaste?'],
    'Riddare var få men passar bra i spännande berättelser. Därför får vi en bild som inte visar hur de flesta levde.'),
  V('Klassen talar om vem som hade det bäst. Ordet bäst kan betyda olika saker. Vilket skäl handlar om frihet att bestämma själv?', '”Bonden ägde sin gård och valde vad som skulle odlas.”',
    [['”Nunnan fick mat varje dag och hade tak över huvudet.”','Det handlar om trygghet. Vem av personerna väljer något själv?'],['”Den rika familjen hade fina kläder och åt ofta kött.”','Det handlar om rikedom. Vem av personerna väljer något själv?']],
    ['Vad betyder det att bestämma själv?','Säg vad varje skäl handlar om med ett ord: mat, rikedom eller frihet?'],
    'Bonden väljer själv vad som ska odlas. De andra skälen handlar om trygghet och rikedom. Svaret på frågan beror på vad man tycker är viktigt.'),
  V('I en stad gäller en regel: Bara den som är borgare i staden får ha en verkstad där. Vem har mest nytta av regeln?', 'De som redan har en verkstad i staden',
    [['De som nyss har flyttat till staden','Får en nyinflyttad öppna en verkstad direkt?'],['De som vill köpa så billigt som möjligt','Vad händer ofta med priset när få säljer samma sak?']],
    ['Vem stängs ute av regeln?','Tänk på en skomakare i staden. Vad händer om ingen ny får komma?'],
    'Regeln håller borta nya som vill sälja samma sak. Då får de som redan finns där fler kunder. Regler kan gynna en grupp mer än en annan.'),
  V('Två personer skrev om samma marknad. Varför är berättelserna så olika?', 'De hade olika roller och ville olika saker.',
    [['En av dem måste ha varit på fel marknad.','Jämför platsen och dagen. Är de samma?'],['Man kunde inte skriva ordentligt på medeltiden.','Båda texterna går att förstå. Vad ville den som skrev få läsaren att tro?']],
    ['Vem skrev varje text? Vem skulle läsa den?','Vad vill rådmannen visa? Vad vill bonden ändra på?'],
    'Rådmannen ville visa kungen att staden sköttes bra. Bonden ville slippa avgiften. Båda kan ha rätt om sin del. Därför jämför man källor.',
    TEXT('Marknaden i juni (skriven för övningen)', 'En rådman var med och styrde staden. Rådmannen skrev till kungen: Marknaden var lugn och välskött. Alla som sålde betalade sin avgift med glädje, och ingen klagade.', 'En präst skrev ner vad en bonde sade: Jag gick en hel dag med mina ägg. Vid porten tog de en stor avgift. När jag klagade fick jag vänta till kvällen. Då var nästan alla kunder borta.')),
  V('Någon påstår: ”På medeltiden fick kvinnor aldrig bestämma något.” Vilket exempel talar emot påståendet?', 'En nunna ledde ett helt kloster med mark och folk.',
    [['En bondflicka lärde sig att mjölka kor av sin mor.','Flickan arbetar. Men bestämmer hon över något?'],['En ung flicka i en rik familj fick en man som fadern valt.','Vem bestämde där? Vilket exempel visar en kvinna med makt?']],
    ['I vilket exempel är det en kvinna som har makt?','Vad fick en ledare göra som andra inte fick?'],
    'Nunnan som ledde klostret kallades abbedissa. Hon bestämde över nunnor, mark och arbete. Lagen gav ofta män mer makt, men ordet aldrig stämmer inte.'),
  O('En dålig skörd kan märkas i hela riket. Ordna händelserna.', ['Bonden har lite säd kvar att sälja.','Det regnar hela hösten och säden ruttnar.','Brödet i staden blir dyrare.','Bonden sparar säd till sin familj och till skatten.'], 'BDAC',
    ['Var börjar det, på åkern eller i staden?','Vad gör bonden först med den säd som finns?'],
    'Regnet förstör skörden (B). Bonden måste först spara till familjen och skatten (D). Då finns lite kvar att sälja (A), och priset på bröd stiger (C).', 'Vad måste hända på åkern innan priset i staden ändras?'),
  N('Vikingatiden varade ungefär från år 800 till år 1050. Medeltiden i Sverige varade ungefär från år 1050 till år 1520. Hur många år längre var medeltiden?', 220,
    [[470,'Så lång var medeltiden. Hur lång var vikingatiden?'],[250,'Så lång var vikingatiden. Hur lång var medeltiden?'],[720,'Så långa är de två tiderna tillsammans. Vad är skillnaden mellan dem?']],
    ['Hur lång var varje tid?','Räkna ut de två tiderna var för sig. Jämför dem sedan.'],
    'Medeltiden: 1520 − 1050 = 470 år. Vikingatiden: 1050 − 800 = 250 år. 470 − 250 = 220 år längre.'),
  V('Jämför skatten då och nu. Vad är en viktig skillnad?', 'I dag bestäms skatten av valda politiker.',
    [['I dag betalar man skatt med smör.','När betalade man med smör, enligt tabellen?'],['I dag går skatten till kungens borgar.','Läs raden Används till. Vad står det i kolumnen för i dag?']],
    ['Vem bestämmer över skatten i varje kolumn?','Läs en rad i taget. Pröva om svaret passar i rätt kolumn.'],
    'Förr var det mest kungen och rika män som bestämde. I dag väljer folket politiker som bestämmer. Skatt finns kvar, men mycket är annorlunda.',
    TABELL('Skatt då och nu', ['Fråga','Medeltiden','I dag'], [['Betalas med','smör, säd, pengar','pengar'],['Bestäms av','kungen och rika män','valda politiker'],['Används till','borgar, krig','skola, vård, vägar']])),
  V('Ett museum har 40 bägare av silver och 3 skålar av trä från medeltiden. Någon säger: ”Då använde de flesta silver.” Vad är fel i slutsatsen?', 'Trä ruttnar och slängs, men silver sparas.',
    [['Museet har räknat sina bägare och skålar fel.','Räkningen kan stämma. Vad har hänt med alla skålar under 600 år?'],['Silver var så billigt att alla hade råd med det.','Silver var dyrt. Vilka föremål blir kvar i många hundra år?']],
    ['Vad händer med trä som ligger i jorden i 600 år?','Vilka saker brukar människor vara rädda om? Vilka slängs?'],
    'De flesta åt ur trä eller lera. Men sådant går sönder och ruttnar. Det som finns på museum är det som har bevarats, inte det som var vanligast.')
];

omrade({ arskurs:'4', amne:'historia', omrade:'kulturmoten-och-statsbildning-i-norden-cirka-800-1500', namn:'Kulturmöten och statsbildning i Norden, cirka 800–1500',
  vadKanDu:[
    { del:'historia-ak4-vikingarna', spar:1, uppgift:A1[2] },
    { del:'historia-ak4-norden-blir-kristet', spar:1, uppgift:B1[0] },
    { del:'historia-ak4-livet-pa-medeltiden', spar:1, uppgift:C1[1] },
    { del:'historia-ak4-vikingarna', spar:2, uppgift:A2[2] },
    { del:'historia-ak4-norden-blir-kristet', spar:2, uppgift:B2[1] },
    { del:'historia-ak4-livet-pa-medeltiden', spar:2, uppgift:C2[0] },
    { del:'historia-ak4-vikingarna', spar:3, uppgift:A3[1] },
    { del:'historia-ak4-livet-pa-medeltiden', spar:3, uppgift:C3[8] }
  ],
  delar:{
    'historia-ak4-vikingarna':{
      titel:'Vikingarna – handel och resor',
      forklaring:[
        '[[Vikingatiden|vikingatid]] var ungefär åren 800–1050. De flesta i Norden var bönder. En del av dem reste långt med skepp.',
        'Resorna västerut kallas [[västerled]]. De gick till exempel till England och Island. Resorna österut kallas [[österled]]. De gick över Östersjön och längs floder.',
        'På resorna bedrev människor [[handel]]. En del [[plundrade|plundra]]. Andra [[bosatte sig|bosätta sig]] på nya platser. Det såldes också människor som var [[trälar|träl]].',
        'Vi vet det tack vare [[källor|källa]]. Det kan vara fynd i jorden, runstenar och gamla texter. En källa berättar en del men aldrig allt.'
      ],
      exempel:{ titel:'Exempel: en kam berättar', steg:[
        'En arkeolog hittar en kam av ben vid en gammal strand.',
        'Jag frågar: Vad är det? När gjordes den? Kammen är från 900-talet, så den är en källa från vikingatiden.',
        'Jag frågar: Vad kan den berätta? Den visar att någon brydde sig om sitt hår och kunde göra fina saker av ben.',
        'Jag frågar: Vad kan den inte berätta? Jag får inte veta vem som ägde den.',
        'Jag säger därför: Kammen visar en del av vardagen, men jag behöver fler källor.'
      ] },
      ord:{
        'vikingatid':'Tiden från ungefär år 800 till år 1050 i Norden.',
        'västerled':'Resvägen västerut över havet.',
        'österled':'Resvägen österut över Östersjön och längs floder.',
        'handel':'Att köpa, sälja eller byta varor.',
        'plundra':'Att ta saker med våld eller hot.',
        'bosätta sig':'Att flytta till en plats och stanna där.',
        'träl':'En människa som ägdes av någon annan och inte var fri.',
        'källa':'Något som ger kunskap om hur det var förr.',
        'arkeolog':'En forskare som undersöker saker som finns kvar i jorden.',
        'kloster':'En plats där munkar eller nunnor bor, ber och arbetar.',
        'hövding':'En ledare för en grupp eller ett område.',
        'slutsats':'Det du kommer fram till när du har tänkt på vad du vet.'
      },
      antal:8,
      spar:{ 1:A1, 2:A2, 3:A3 },
      skriv:{
        uppgift:'En arkeolog hittar en våg, små silverbitar och en glaspärla från ett annat land. Fynden är från 900-talet. Förklara vad de kan berätta och vad vi inte vet. Skriv 3–5 meningar.',
        checklista:['Jag skriver vad minst två av fynden kan berätta.','Jag använder ordet handel eller källa.','Jag skriver en sak som vi inte vet.','Jag har skrivit 3–5 meningar.'],
        exempel:'Vågen kan berätta att någon …',
        modell:{
          1:'Vågen kan berätta att någon vägde silver. Silvret kan ha varit betalning vid handel. Glaspärlan kom från ett annat land. Vi vet inte vem som ägde sakerna.',
          2:'Fynden är en källa från vikingatiden. Vågen och silvret tyder på handel, för man betalade med silver efter vikt. Glaspärlan visar att varor kom hit från andra länder. Vi vet inte om ägaren själv reste dit eller köpte pärlan här hemma.',
          3:'De tre fynden passar ihop och tyder på handel. Med vågen kunde någon väga upp rätt mängd silver som betalning. Glaspärlan visar att platsen hade kontakt med ett annat land. Men en källa berättar aldrig allt. Vi vet inte vem ägaren var, och kanske låg sakerna där därför att någon tappade eller gömde dem.'
        }
      }
    },
    'historia-ak4-norden-blir-kristet':{
      titel:'När Norden blev kristet',
      forklaring:[
        'Före [[kristendomen|kristendom]] var [[asatro]] vanlig i stora delar av Norden. Där fanns flera gudar, till exempel Oden, Tor och Freja. Samerna i norr hade en egen religion.',
        'Kristendomen kom hit på flera sätt. [[Missionärer|missionär]] reste hit. Handelsmän mötte kristna i andra länder. Kungar lät döpa sig, bland annat för att få vänner och makt.',
        'Det gick långsamt och olika fort på olika platser. Under lång tid levde människor med olika tro bredvid varandra.',
        'Mycket blev nytt: kyrkor, präster, böcker på [[latin]] och [[tionde]] till kyrkan. Annat levde kvar, till exempel en del ord och [[seder|sed]].'
      ],
      exempel:{ titel:'Exempel: orsak och följd', steg:[
        'Jag vill förstå varför en hövding lät bygga en kyrka på sin gård.',
        'Jag letar efter vad som hände före. Hövdingen hade träffat kristna i ett annat land. Det är en orsak.',
        'Jag letar efter vad som hände efter. En präst flyttade till gården. Det är en följd.',
        'Jag undrar vad som inte ändrades. Människorna sådde och skördade som förut.',
        'Så kan jag beskriva både det nya och det som levde kvar.'
      ] },
      ord:{
        'kristendom':'En religion med en Gud, där Jesus är viktig.',
        'asatro':'En religion i Norden före kristendomen, med flera gudar.',
        'missionär':'En person som reser för att sprida sin religion.',
        'döpas':'Att bli kristen genom en ceremoni med vatten.',
        'latin':'Kyrkans språk på den tiden.',
        'tionde':'En tiondel av skörden, som gick till kyrkan.',
        'sed':'Något som människor brukar göra, till exempel vid en fest.',
        'ting':'Ett möte där man bestämde om lagar och dömde.',
        'biskop':'En ledare för många präster och kyrkor.',
        'runsten':'En sten med text i runor, ofta till minne av någon.',
        'orsak':'Varför något händer.',
        'följd':'Vad som händer efteråt.'
      },
      antal:8,
      spar:{ 1:B1, 2:B2, 3:B3 },
      skriv:{
        uppgift:'Vad blev nytt när kristendomen kom till Norden, och vad levde kvar? Ge exempel och förklara. Skriv 3–5 meningar.',
        checklista:['Jag skriver en sak som blev ny.','Jag skriver en sak som levde kvar.','Jag skriver om det gick snabbt eller långsamt.','Jag har skrivit 3–5 meningar.'],
        exempel:'En sak som blev ny var …',
        modell:{
          1:'En sak som blev ny var kyrkorna. Det kom också präster. Ordet torsdag levde kvar från asatron. Förändringen gick långsamt.',
          2:'När kristendomen kom byggdes det kyrkor, och präster läste ur böcker på latin. Bönderna började också betala tionde. Men allt ändrades inte. Vi säger fortfarande torsdag efter guden Tor. Förändringen gick långsamt och tog flera hundra år.',
          3:'Kristendomen förde med sig kyrkor, böcker på latin och en ny avgift som kallades tionde. Kyrkan blev också en egen makt bredvid kungen. Samtidigt levde gamla ord kvar, till exempel jul och torsdag. Förändringen gick långsamt, för människor bytte tro vid olika tid och av olika skäl. Därför går det inte att säga ett enda år då hela Norden blev kristet.'
        }
      }
    },
    'historia-ak4-livet-pa-medeltiden':{
      titel:'Livet på medeltiden',
      forklaring:[
        '[[Medeltiden|medeltid]] i Sverige var ungefär åren 1050–1520. Hur man levde berodde mycket på vilken grupp man hörde till.',
        'De flesta var [[bönder|bonde]]. De odlade säd och hade djur. De betalade [[skatt]] till kungen och [[tionde]] till kyrkan.',
        'I städerna bodde [[borgare]], som var köpmän och hantverkare. [[Präster|präst]], munkar och nunnor arbetade för kyrkan. [[Frälset|frälse]] var rika familjer som slapp skatt mot att de hjälpte kungen i krig.',
        'Barn fick tidigt hjälpa till, men de lekte också. Lagen gav ofta män mer makt än kvinnor. Men en [[änka]] kunde leda en gård eller en verkstad. Alla grupper behövde varandra.'
      ],
      exempel:{ titel:'Exempel: jämföra två personer', steg:[
        'Jag vill jämföra en smed i en by och en köpman i en stad.',
        'Jag väljer samma frågor till båda: Var bor de? Vad arbetar de med?',
        'Smeden bor på landet och gör redskap. Köpmannen bor i staden och säljer tyg.',
        'Det är en skillnad. En likhet är att båda säljer något till andra.',
        'Jag skriver: Båda säljer saker, men smeden bor på landet medan köpmannen bor i staden.'
      ] },
      ord:{
        'medeltid':'Tiden från ungefär år 1050 till år 1520 i Sverige.',
        'bonde':'En person som odlar jorden och har djur.',
        'skatt':'Varor eller pengar som man måste betala till kungen.',
        'tionde':'En tiondel av skörden, som gick till kyrkan.',
        'borgare':'En köpman eller hantverkare i en stad.',
        'präst':'En person som leder gudstjänster i kyrkan.',
        'frälse':'Rika familjer som slapp skatt och hjälpte kungen i krig.',
        'änka':'En kvinna vars man eller fru har dött.',
        'kloster':'En plats där munkar eller nunnor bor, ber och arbetar.',
        'socken':'En kyrka och alla gårdar som hör till den.',
        'tunna':'Ett mått för säd på den tiden.'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{
        uppgift:'Jämför ett barn på en gård och ett barn i en stad på medeltiden. Vad är lika och vad är olika? Skriv 3–5 meningar.',
        checklista:['Jag skriver vad barnet på gården gör.','Jag skriver vad barnet i staden gör.','Jag skriver en likhet.','Jag har skrivit 3–5 meningar.'],
        exempel:'Barnet på gården vaktar djur, men barnet i staden …',
        modell:{
          1:'Barnet på gården vaktar får. Barnet i staden hjälper till i en verkstad. Båda arbetar med vuxna. Båda leker också.',
          2:'Barnet på gården vaktar får och hjälper till med skörden. Barnet i staden bor i en verkstad och lär sig att sy skor. En likhet är att båda lär sig av vuxna i stället för i en skola. Båda hinner också leka när arbetet är klart.',
          3:'På gården lär sig barnet att så, skörda och sköta djur. I staden kan barnet i stället lära sig ett hantverk och hur man räknar pengar. Arbetet är olika därför att familjerna lever av olika saker. En likhet är att båda lär sig genom att hjälpa vuxna. Leksaker som arkeologer har hittat visar att barn också lekte.'
        }
      }
    }
  } });
})();
/* === SLUT: kulturmoten-och-statsbildning-i-norden-cirka-800-1500 === */
