/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */
/* === OMRÅDE: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* LAND: fjäll, moln, sjö och mark med bokstäverna A–D */
const LAND = { figure:`<svg viewBox="0 0 300 210" role="img" aria-label="Ett landskap med fyra bokstäver. A står i en sjö. B står i ett moln på himlen. C pekar på snö på en fjälltopp. D står nere i marken, under en streckad linje."><path d="M0 130L62 40L122 140H185Q230 188 300 180" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M62 40L80 70L71 63L62 73L52 63L41 70Z" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><line x1="74" y1="55" x2="94" y2="47" stroke="currentColor" stroke-width="1"/><text x="98" y="50">C</text><path d="M170 62H230A15 15 0 0 0 228 32A20 20 0 0 0 192 27A18 18 0 0 0 170 62Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="203" y="52" text-anchor="middle">B</text><line x1="185" y1="140" x2="300" y2="140" stroke="currentColor" stroke-width="1.8"/><text x="262" y="165" text-anchor="middle">A</text><path d="M0 165Q100 162 184 143" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3"/><text x="90" y="192" text-anchor="middle">D</text></svg>` };

/* ---------- Del 1: Vattnets kretslopp (kemi-ak5-vattnets-kretslopp) ---------- */
const BJORK = TEXT('Björken som pumpar vatten', 'En stor björk står på en äng. Under marken breder rötterna ut sig åt alla håll. De suger upp vatten ur jorden.', 'Vattnet stiger genom stammen, ut i grenarna och ända till bladen. En del av vattnet använder björken när den växer. Men det mesta stannar inte i trädet.', 'På bladens undersida finns pyttesmå öppningar. Där lämnar vattnet björken som vattenånga. Det syns inte, men en varm sommardag kan det bli många hinkar vatten.', 'På vintern har björken inga blad. Då går nästan inget vatten den vägen. När de nya bladen kommer på våren börjar det om igen.');

const K1 = [
  V('En blöt tröja hänger på tork. På kvällen är den torr. Var är vattnet nu?', 'I luften, som vattenånga',
    [['Ingenstans, det är borta','Kan vatten bli till ingenting? Vart kan det ha tagit vägen när tröjan torkade?'],['Kvar långt inne i tyget','Hur känns tyget när tröjan är torr? Vart kan vattnet ha tagit vägen?']],
    ['Vad blir vatten när det avdunstar?','Vattnet har bytt form. I den nya formen syns det inte.'],
    'Vattnet har avdunstat. Det har blivit vattenånga i luften. Det syns inte, men det finns kvar.'),
  V('Vilken bokstav visar grundvattnet?', 'D',
    [['A','A är en sjö. Var finns grundvatten?'],['C','C är snö på ett fjäll. Var finns grundvatten?']],
    ['Var har vattnet hamnat när det kallas grundvatten?','Tänk på regn som sjunker neråt genom jord och sand.'],
    'Grundvatten finns nere i marken, i mellanrum mellan korn och i sprickor i berget. Det är vid D.', LAND),
  V('Vad är ett moln gjort av?', 'Små droppar eller små iskristaller',
    [['Vattenånga som har blivit vit','Går det att se vattenånga? Vad blir ångan till när den kyls av?'],['Rök som stiger från marken','Vad kommer ner ur molnet när det regnar?']],
    ['Kan man se vattenånga?','Molnet syns. Då har ångan blivit något annat.'],
    'Vattenånga syns inte. Högt upp kyls ångan av och blir små droppar eller iskristaller. Det är dem vi ser som moln.'),
  T('Regn, snö och hagel faller från molnen. De har ett gemensamt namn. Vilket? (Ordet börjar på n.)', 'nederbörd', ['nederbörden','nederbörder'],
    [['väder','Sol och vind är också väder. Vad kallas bara det som faller ner?'],['vatten','Allt är vatten, men vad kallas det när det faller från molnen?'],['moln','Molnet är där det kommer ifrån. Vad kallas det som faller?']],
    ['Vad gör regn, snö och hagel som är lika?','Första delen av ordet betyder att något är på väg neråt.'],
    'Allt vatten som faller från molnen kallas nederbörd.', 'Vilket ord passar för allt vatten som faller från molnen?'),
  O('Ordna det som händer. Börja vid sjön.', ['Dropparna växer och faller som regn.','Solen värmer vattnet i sjön.','Högt upp blir ångan till droppar i ett moln.','Vattnet blir vattenånga och stiger.'], 'BDCA',
    ['Vad får vattnet att lämna sjön?','Fråga vid varje mening: Är vattnet på väg upp eller ner?'],
    'Solen värmer (B). Vattnet blir ånga (D). Ångan blir droppar i ett moln (C). Till sist regnar det (A).', 'Vad måste hända innan det kan finnas ett moln?'),
  V('Omar kommer in från kylan. Glasögonen blir vita av pyttesmå droppar. Vad kallas det som händer?', 'Kondensation',
    [['Avdunstning','Då blir vatten till ånga. Vad har ångan i rummet blivit här?'],['Nederbörd','Har det regnat inomhus? Vad har ångan i rummet blivit?']],
    ['Vad finns i luften inne som kan bli till droppar?','Glasen är kalla. Vad händer med vattenånga när den kyls av?'],
    'I luften inne finns vattenånga. Den kyls av mot de kalla glasen och blir små droppar. Det är kondensation.'),
  V('Havsvatten är salt. Regn är inte salt, fast mycket av vattnet kommer från havet. Varför?', 'Saltet blir kvar i havet.',
    [['Molnen tvättar bort saltet.','Kom saltet någonsin upp till molnen? Vad är det som avdunstar?'],['Saltet stannar uppe i luften.','Kom saltet någonsin upp i luften? Vad är det som avdunstar?']],
    ['Vad är det som blir vattenånga: vattnet, saltet eller båda?','Tänk på vad som finns kvar när saltvatten har torkat.'],
    'Bara vattnet avdunstar. Saltet blir kvar i havet. Därför är regnet inte salt.'),
  N('Hur många av meningarna handlar om vatten i fast form?', 3,
    [[2,'Du är nära. Vilka fler saker är hårda och har en egen form?'],[4,'En av dem du räknat rinner. Vilken?'],[5,'Rinner något av det här vattnet?']],
    ['Vad är vatten när det är fast: hårt eller rinnande?','Pröva en mening i taget. Kan vattnet rinna?'],
    'Istappen, frosten och snön är fasta. Kranvattnet och regnet är flytande.',
    RADER('En istapp hänger från taket.','Ett glas är fullt av kranvatten.','Det är frost på gräset.','Snö ligger i skidbacken.','Regn rinner i rännan.')),
  V('I vilket exempel avdunstar vatten?', 'Håret torkar efter badet.',
    [['Isen på dammen smälter.','Vad blir isen till: gas eller flytande vatten?'],['Dimman ligger över ängen.','Dimma är små droppar. I vilket exempel blir vatten till gas?']],
    ['Vad blir vattnet till när det avdunstar?','Leta efter exemplet där vattnet lämnar något och går ut i luften.'],
    'När håret torkar blir vattnet i håret till vattenånga i luften. När is smälter blir den flytande.')
];

const K2 = [
  V('Vatten från sjön vid A blir en del av molnet vid B. Vad händer på vägen?', 'Först avdunstar det, sedan kondenserar det.',
    [['Först kondenserar det, sedan avdunstar det.','I vilken form är vattnet i sjön? Vad måste det bli för att stiga?'],['Först smälter det, sedan fryser det till moln.','Är vattnet i sjön fruset från början? Vad måste det bli för att stiga?']],
    ['Vilken form har vattnet i sjön, på väg upp och i molnet?','Det handlar om två byten av form. Det första sker vid sjöns yta.'],
    'Vid ytan blir vattnet till vattenånga. Det är avdunstning. Högt upp blir ångan till droppar. Det är kondensation.', LAND),
  V('Ovanför en tallrik het soppa syns något vitt som ringlar. Vad är det man ser?', 'Små droppar av vatten',
    [['Vattenånga, en vit gas','Vilken färg har vattenånga? Vad händer när den möter kallare luft?'],['Rök från den heta soppan','Brinner det i soppan? Vad finns det mest av i soppa?']],
    ['Syns vattenånga?','Ångan lämnar soppan och möter luft som är kallare.'],
    'Vattenånga syns inte. När den möter kallare luft kondenserar den till små droppar. Det är dem man ser.'),
  V('Det regnar en morgon. Elias undrar var vattnet i regnet kommer ifrån. Vilket svar är bäst?', 'Det har avdunstat någonstans tidigare.',
    [['Det är nytt vatten som molnet har gjort.','Blir det mer och mer vatten på jorden? Var var vattnet innan det kom till molnet?'],['Det har runnit upp till molnet i en bäck.','Åt vilket håll rinner en bäck? I vilken form stiger vatten?']],
    ['Var var vattnet innan det fanns i molnet?','Ordet kretslopp betyder att något går runt.'],
    'Regnet är inte nytt vatten. Det har avdunstat från hav, sjöar, mark eller växter och sedan blivit moln.'),
  V('En klass hängde upp tre likadana och lika blöta handdukar. Vad visar diagrammet?', 'Vatten avdunstar snabbare i värme.',
    [['Vatten avdunstar bara i starkt solsken.','Blev handdukarna i skuggan och i källaren torra till slut?'],['Vatten avdunstar snabbast i kyla.','Vad betyder en lång stapel här: snabbt eller långsamt?']],
    ['Vad betyder en kort stapel: att det gick fort eller långsamt?','Jämför den varmaste platsen med den kallaste.'],
    'I solen tog det 2 timmar och i den kalla källaren 8. Alla blev torra, men det gick snabbast där det var varmt.',
    STAPLAR('Tid tills handduken var torr', 'timmar', 8, 2, [['i solen', 2], ['i skuggan', 4], ['kall källare', 8]])),
  T('Det blir en kall natt. På morgonen är gräset fullt av små droppar, fast det inte har regnat. Vattenångan i luften har ___. (Ordet börjar på k.)', 'kondenserat', ['kondenserats','kondenserad','kondensation','kondenserat till droppar'],
    [['kylts','Det stämmer att ångan blev kall. Vad heter det när den blir till droppar?'],['kallnat','Det stämmer att ångan blev kall. Vad heter det när den blir till droppar?'],['avdunstat','Då blir vatten till ånga. Här är det tvärtom. Vad heter det?']],
    ['Vad blev ångan till när luften blev kall?','Samma sak händer när ett moln bildas.'],
    'Ångan kyldes av mot det kalla gräset och blev till droppar. Den har kondenserat. Dropparna kallas dagg.', 'Vad heter det när vattenånga blir till droppar?'),
  O('Följ vattnet från fjället. Ordna det som händer.', ['Vattnet rinner fram ur marken i en källa.','Snön smälter på våren.','Vattnet sjunker och blir grundvatten.','Det snöar på fjället.'], 'DBCA',
    ['Vad måste falla innan något kan smälta?','Grundvattnet måste finnas innan det kan rinna fram.'],
    'Det snöar (D). Snön smälter (B). Vattnet sjunker ner och blir grundvatten (C). Sedan kommer det fram i en källa (A).', 'Var är vattnet i varje mening: ovanpå marken eller nere i den?'),
  V('Vad gör björken med vattnet?', 'Den flyttar det från marken till luften.',
    [['Den flyttar det från luften till marken.','Var tar rötterna upp vattnet? Var lämnar det trädet?'],['Den samlar allt i stammen till vintern.','Läs om bladen. Vad händer med det mesta av vattnet?']],
    ['Var kommer vattnet in i björken, och var kommer det ut?','Läs om rötterna och sedan om bladens undersida.'],
    'Rötterna tar upp vatten ur marken. Bladen släpper ut det som vattenånga. Därför är växter en del av kretsloppet.', BJORK),
  V('Tänk dig att alla björkar på en stor äng tas bort. Vad händer troligen med vattnet i marken där den sommaren?', 'Mer vatten blir kvar i marken.',
    [['Mindre vatten blir kvar i marken.','Vem tog upp vatten ur marken förut? Vad händer när de är borta?'],['Allt vatten i marken blir till is.','Fryser vatten på sommaren? Vem tog upp vatten förut?']],
    ['Vad gjorde björkarnas rötter med vattnet?','Läs hur mycket vatten som kan lämna bladen en varm dag.'],
    'Björkarna tog upp mycket vatten och släppte ut det i luften. Utan dem blir mer vatten kvar i marken.', BJORK),
  V('En riktigt kall dag syns din andedräkt som ett litet moln. Varför?', 'Ångan i den blir små droppar.',
    [['Koldioxiden i den blir vit.','Vilken färg har koldioxid? Vilken annan gas finns i det du andas ut?'],['Kylan får luften att koka.','Kokar något när det blir kallt? Vad finns i luften du andas ut?']],
    ['Vilken gas i andedräkten kan bli till vatten?','Luften du andas ut är varm och fuktig. Vad händer när den kyls av?'],
    'Du andas ut vattenånga. I kylan kondenserar den till små droppar. Det är som ett litet moln.')
];

const K3 = [
  V('Det regnade lika mycket i juli som i november. Varför sjönk vattnet i brunnen i juli men steg i november?', 'I juli avdunstar mer, och växterna tar upp mer.',
    [['I november väger regnet mer, så det sjunker djupare.','Väger en liter vatten olika mycket olika månader? Vart kan regnet i juli ta vägen?'],['I juli faller regnet bara över havet och inte på land.','Titta i tabellen. Regnade det vid brunnen i juli?']],
    ['Vart kan regnet ta vägen, om det inte når brunnen?','Jämför en varm sommarmånad med en kall höstmånad. Vad gör värmen och växterna?'],
    'På sommaren avdunstar mycket av regnet, och växterna tar upp mycket. Lite når grundvattnet. På hösten är det tvärtom.',
    TABELL('En brunn med grundvatten', ['Månad','Regn','Vattnet i brunnen'], [['juli','70 mm','sjunker'],['november','70 mm','stiger']])),
  V('Sara ritar: hav → vattenånga → moln → regn → hav. Sara säger: ”Alla droppar går precis den vägen.” Vad har Sara missat?', 'Regn kan också bli grundvatten.',
    [['Vatten kan inte lämna havet.','Vad visar den första pilen? Vart kan regn ta vägen när det faller på land?'],['Moln bildas före vattenångan.','Vad blir molnets droppar till av? Vart kan regn ta vägen på land?']],
    ['Vad händer med regn som faller på en skog?','Saras väg finns. Men finns det fler vägar?'],
    'Saras väg stämmer för en del droppar. Andra faller på land, sjunker ner och blir grundvatten. Några fryser till is och stannar länge.'),
  V('Vågor stänker upp på en klippa vid havet. När solen har skinit är klippan torr, men den har vita fläckar. Vad visar det?', 'Bara vattnet blev till ånga.',
    [['Både vattnet och saltet blev till ånga.','Vad är de vita fläckarna? Har allt lämnat klippan?'],['Bara saltet blev till ånga.','Vad är borta från klippan, och vad är kvar?']],
    ['Vad kan de vita fläckarna vara?','Jämför vad som fanns i stänket med vad som finns kvar.'],
    'Fläckarna är salt. Vattnet avdunstade men saltet blev kvar. Så är det också när vatten avdunstar från havet.'),
  N('Under ett dygn avdunstar 30 liter vatten ur en damm. 20 liter regnar ner i den, och 15 liter rinner in från en bäck. Hur många liter mer finns i dammen efteråt?', 5,
    [[35,'Så mycket kom till. Hur mycket lämnade dammen?'],[65,'Du har lagt ihop allt. Vilket vatten lämnade dammen?'],[10,'Har du räknat med både regnet och bäcken?'],[25,'Kommer regnet till dammen eller lämnar det den?']],
    ['Vad fyller på dammen, och vad tar bort vatten?','Räkna först ut hur mycket som kommer till.'],
    'Till dammen kommer 20 + 15 = 35 liter. 30 liter avdunstar. 35 − 30 = 5 liter mer.'),
  V('Två likadana skålar med vatten stod en vecka i samma rum. Bara den ena hade lock. Efteråt var lockets insida blöt. Vad hände under locket?', 'Vattnet avdunstade och kondenserade igen.',
    [['Vattnet kunde inte avdunsta alls.','Hur kom det då droppar på lockets insida?'],['Locket gjorde nytt vatten av luften.','Har skålen fått mer vatten än från början? Var kommer dropparna ifrån?']],
    ['Hur kom vattnet upp till locket?','Mängden är samma, men lockets insida är blöt. Vilka två saker måste ha hänt?'],
    'Vattnet avdunstade, men ångan kom inte ut. Den kondenserade på locket och droppade ner igen. Det är som ett litet kretslopp.',
    TABELL('Vatten i skålarna', ['Skål','Från början','Efter en vecka'], [['utan lock','5 dl','4 dl'],['med lock','5 dl','5 dl']])),
  O('Sätt ihop vattnets väg från luften till en kran.', ['Regnet sjunker genom jord och sand.','Grundvatten pumpas upp ur en brunn.','Vattenånga kyls av och blir ett moln.','Dropparna faller över en skog.'], 'CDAB',
    ['I vilken mening är vattnet fortfarande en gas?','Följ vattnet neråt, från himlen till marken och vidare ner.'],
    'Ångan blir ett moln (C). Det regnar över skogen (D). Vattnet sjunker ner och blir grundvatten (A). Sedan pumpas det upp (B).', 'Var är vattnet högst upp, och var är det längst ner?'),
  V('Hiba säger: ”Moln är vattenånga. Därför syns de.” Vilken upplysning visar tydligast att något är fel?', 'Vattenånga är osynlig.',
    [['Moln kan röra sig i vinden.','Det stämmer, men en gas kan också röra sig. Vad säger Hiba om att moln syns?'],['Vattenånga kommer från havet.','Det stämmer ofta, men vad säger det om att moln syns?']],
    ['Vilka två saker säger Hiba om moln?','Leta efter det som inte kan stämma samtidigt som att moln syns.'],
    'Vi kan inte se vattenånga. Eftersom moln syns måste de vara något annat: små droppar eller iskristaller.'),
  V('Tre elever förklarar vad dimma är. Vem har den bästa förklaringen?', 'Maja',
    [['Omar','Omar säger att ångan syns. Går det att se vattenånga?'],['Liam','Kan ett moln ramla för att det väger mycket? Vad händer med ångan när luften blir kall?']],
    ['Vad är det man ser i dimma: gas eller droppar?','Pröva varje förklaring. Säger den hur dropparna har bildats?'],
    'Dimma är små droppar, precis som moln, fast nära marken. De bildas när vattenånga i luften kyls av och kondenserar.',
    TEXT('Vad är dimma?', 'Omar: ”Det är vattenånga som är så tjock att den syns.”', 'Maja: ”Luften nära marken har blivit kall. Då har ångan blivit små droppar.”', 'Liam: ”Det är ett moln som blev för tungt och föll ner.”')),
  V('En dinosaurie drack ur en sjö för mycket länge sedan. Noah säger: ”En del av det vattnet kan finnas i mitt glas i dag.” Vad stämmer?', 'Det kan stämma, för vattnet går runt.',
    [['Det är fel, för vattnet tog slut då.','Tar vatten slut när ett djur dricker? Vart tar det vägen sedan?'],['Det är fel, för regn är alltid nytt vatten.','Var var vattnet innan det blev till regn?']],
    ['Tar vatten slut när ett djur dricker det?','Djur andas och kissar ut vatten. Vart kan det ta vägen sedan?'],
    'Vattnet lämnade djuret igen och fortsatte i kretsloppet. Vatten byter form och plats, men samma vatten går runt.')
];

/* TRI('syre','värme','?'): brandtriangeln. Sidan med ? ritas streckad */
const TRI = (v, h, u) => { const s = t => t === '?' ? ' stroke-dasharray="6 4"' : ''; const n = t => t === '?' ? 'ett frågetecken' : t;
  return { figure:`<svg viewBox="0 0 300 180" role="img" aria-label="Brandtriangeln, en triangel med ett ord vid varje sida. Vänster sida: ${n(v)}. Höger sida: ${n(h)}. Undre sidan: ${n(u)}."><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="146" y1="24" x2="74" y2="141"${s(v)}/><line x1="154" y1="24" x2="226" y2="141"${s(h)}/><line x1="80" y1="148" x2="220" y2="148"${s(u)}/></g><text x="98" y="82" text-anchor="end">${v}</text><text x="202" y="82">${h}</text><text x="150" y="170" text-anchor="middle">${u}</text></svg>` }; };

/* ---------- Fast, flytande och gas (kemi-ak5-fast-flytande-gas) ---------- */
/* FORMER(['fast', 'gas', …], ['A', 'B', …]): rutor med partiklar */
const FORMER = (sorter, namn) => { const w = 84, x0 = (300 - sorter.length * w - (sorter.length - 1) * 14) / 2;
  const P = { fast:[0,1,2].flatMap(j => [0,1,2,3,4].map(i => [14 + i * 14, 48 + j * 14])), 'flytande':[[10,77],[24,75],[38,78],[52,75],[66,77],[76,66],[17,63],[31,62],[45,64],[60,62],[9,51],[24,49],[38,50],[53,48],[70,51]], gas:[[16,18],[62,12],[40,42],[72,56],[14,68]] };
  const TXT = { fast:'partiklar tätt ihop i raka rader', 'flytande':'partiklar tätt ihop utan ordning', gas:'några få partiklar långt från varandra' };
  return { figure:`<svg viewBox="0 0 300 114" role="img" aria-label="${sorter.map((s, i) => `Ruta ${namn[i]}: ${TXT[s]}`).join('. ')}." style="font-size:14px">${sorter.map((s, i) => { const x = x0 + i * (w + 14); return `<text x="${x + w / 2}" y="16" text-anchor="middle" style="font-weight:700">${namn[i]}</text><rect x="${x}" y="24" width="${w}" height="86" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>${P[s].map(([a, b]) => `<circle cx="${x + a}" cy="${24 + b}" r="6" fill="currentColor"/>`).join('')}`; }).join('')}</svg>` }; };

const P1 = [
  V('Rutan visar partiklarna i ett ämne. Vilket ämne kan det vara?', 'Heliumet i en ballong',
    [['Locket på en burk','Hur sitter partiklarna i ett lock av metall: tätt eller långt isär?'],['Saften i en kanna','Partiklarna i en vätska är nära varandra. Är de det i rutan?']],
    ['Är partiklarna i rutan nära varandra eller långt isär?','Bestäm först om rutan visar fast, flytande eller gas. Leta sedan efter en sak som har den formen.'],
    'Partiklarna är få och långt isär. Så är det i en gas, till exempel helium.', FORMER(['gas'],['A'])),
  V('En tegelsten ligger på marken. Hur rör sig partiklarna inuti den?', 'De skakar på sina platser',
    [['De står helt stilla','Stenen är stilla. Men är partiklarna inuti det?'],['De glider runt varandra','Skulle stenen behålla sin form om partiklarna bytte plats hela tiden?']],
    ['Kan partiklarna i ett fast ämne byta plats med varandra?','Partiklar rör sig alltid lite, även när saken ligger stilla.'],
    'I ett fast ämne har partiklarna bestämda platser. Där skakar de hela tiden, fast det inte syns.'),
  T('Partiklarna i ett fast ämne skakar fram och tillbaka på samma plats. Vad gör de? Skriv ett annat ord för det. (Ordet börjar på v.)', 'vibrerar', ['vibrera','de vibrerar'],
    [['vaggar','Det är nästan samma rörelse. Vilket ord används om en mobil med ljudet av?']],
    ['Vad gör en mobil som ligger på ett bord när ljudet är av och någon ringer?','Mobilen surrar och skakar. Vilket ord använder man i mobilens inställningar?'],
    'De vibrerar. Ju varmare det blir, desto mer vibrerar de.', 'Tänk på en mobil med ljudet av. Vad gör den när någon ringer?'),
  V('Honung tar samma form som burken den hälls i. Vad säger det om partiklarna i honung?', 'De kan byta plats med varandra',
    [['De sitter fast på sina platser','Skulle honungen då kunna rinna ut i hela burken?'],['De är långt från varandra','Så är det i en gas. Är honung en gas?']],
    ['Är honung fast, flytande eller gas?','Tänk på vad partiklarna måste kunna göra för att honungen ska rinna.'],
    'Honung är flytande. Partiklarna är tätt ihop, men de kan glida runt varandra. Därför kan honung rinna.'),
  V('En klick smör smälter i en varm stekpanna. Vad händer med partiklarna i smöret?', 'De lossnar från sina platser',
    [['De blir mjuka, precis som smöret','Smöret blir mjukt. Men ändras själva partiklarna?'],['De försvinner, en efter en','Finns smöret kvar i pannan när det har smält?']],
    ['Vad skiljer partiklarna i ett fast ämne från dem i ett flytande?','När det blir varmt rör sig partiklarna mer. Vad kan de göra då som de inte kunde förut?'],
    'Partiklarna är likadana hela tiden. I värmen rör de sig mer, lossnar från sina platser och glider runt varandra.'),
  N('Hur många av sakerna är gaser?', 2,
    [[3,'Titta på varje rad igen. Är någon av dem flytande eller fast?'],[1,'Det finns en till. Vad är det i bubblor?']],
    ['Vad är det som finns i en bubbla?','Fråga vid varje sak: Kan den spridas i hela rummet?'],
    'Luften i cykeldäcket och bubblorna i läsken är gaser. Mjölk och regnvatten är flytande. Ett suddgummi är fast.', RADER('Luften i ett cykeldäck','Mjölken i ett paket','Bubblorna i läsk','Ett suddgummi','Regnvattnet i en hink')),
  V('Var är partiklarna tätast ihop?', 'I en spik av järn',
    [['I luften i en fotboll','Bollen är hårt pumpad. Men vilken form har luften?'],['I vattenånga från en kopp te','Vattenånga är en gas. Hur långt är det mellan partiklarna i en gas?']],
    ['Vilken av sakerna är fast?','Jämför formerna: I vilken form är partiklarna långt isär?'],
    'Spiken är fast, och där sitter partiklarna tätt. Luft och vattenånga är gaser. Där är det långt mellan partiklarna.'),
  O('En isglass tas ut ur frysen och läggs sedan tillbaka. Ordna det som händer. Börja i frysen.',
    ['Partiklarna lossnar och glider runt varandra.','I frysen sitter partiklarna på bestämda platser.','I solen rör sig partiklarna mer och mer på sina platser.','Det blir kallt igen, och partiklarna får nya bestämda platser.'], 'BCAD',
    ['Vad händer med partiklarnas rörelse när glassen blir varm?','Glassen är först fast, sedan flytande och till sist fast igen.'],
    'Glassen är fast (B). Solen värmer, och partiklarna rör sig mer (C). Glassen smälter när de lossnar (A). I kylan stelnar den igen (D).', 'Vad måste hända i solen innan partiklarna kan lossna?'),
  V('I kemin används ofta en modell. Vad är en modell?', 'En förenklad bild av något',
    [['En exakt kopia av något','Är partiklarna i en bild exakt som i verkligheten?'],['Ett foto genom ett mikroskop','Är prickarna i rutorna fotograferade eller ritade?']],
    ['Ser riktiga partiklar ut som ritade prickar?','Tänk på en karta. Den visar det viktiga, men inte allt.'],
    'En modell är en förenklad bild. Den visar det som är viktigt, så att vi kan förstå något som är för litet att se.')
];
const P2 = [
  V('Ett cykeldäck är redan fullt av luft. Ändå går det att pumpa in mer luft. Varför?', 'Det är långt mellan partiklarna i luften',
    [['Partiklarna i luften blir mindre','Ändrar partiklar storlek när de kommer närmare varandra?'],['Luften består inte av några partiklar','Vad är det som pumpen trycker in i däcket?']],
    ['Vad finns det plats för mellan partiklarna i en gas?','Jämför med ett glas som är fullt av vatten. Går det att hälla i mer där?'],
    'I en gas är det långt mellan partiklarna. Därför kan fler få plats, och alla kommer lite närmare varandra.'),
  V('Elias ritar partiklarna i en gas som röda prickar. Sedan målar Elias blått mellan prickarna och säger att det är luft. Vad borde Elias ändra?', 'Mellan prickarna finns ingenting',
    [['Mellan prickarna finns vatten','Är gasen blöt? Vad är det egentligen prickarna visar?'],['Mellan prickarna finns fler gaser','Då hade det också varit partiklar. Vad finns mellan dem?']],
    ['Luft är en gas. Vad består den själv av?','Om allt är byggt av partiklar, vad finns då där det inte är några partiklar?'],
    'Luft är också partiklar. Mellan partiklarna i en gas är det tomt.'),
  V('Rutorna visar samma ämne vid tre temperaturer. Ruta 1 är kallast. Vad har hänt mellan ruta 1 och ruta 2?', 'Ämnet har smält',
    [['Ämnet har frusit','Blev det varmare eller kallare?'],['Ämnet har avdunstat','Då blir ämnet en gas. Är partiklarna i ruta 2 långt isär?']],
    ['Vilken form visar ruta 1, och vilken visar ruta 2?','Titta på ordningen. Är partiklarna kvar i raka rader?'],
    'Ruta 1 är fast och ruta 2 är flytande. När något går från fast till flytande smälter det.', FORMER(['fast','flytande','gas'],['1','2','3'])),
  V('Torr sand går att hälla ur en hink. Är sand flytande?', 'Nej, varje sandkorn behåller sin form',
    [['Ja, allt som går att hälla är flytande','Titta på ett enda korn. Rinner det ut på bordet?'],['Ja, partiklarna i kornen glider runt varandra','Vad hade då hänt med formen på ett korn?']],
    ['Vad händer med ett enda sandkorn om du lägger det på ett bord?','Skilj på kornet, som du kan se, och partiklarna, som är mycket mindre.'],
    'Varje sandkorn är fast och har en egen form. Hinken innehåller många små fasta bitar som kan rulla över varandra.'),
  T('En chokladbit har smält i solen. I kylen blir den hård igen. Vad gör chokladen när den går från flytande till fast? (Ordet börjar på s.)', 'stelnar', ['stelna','stelnat','stelning','den stelnar'],
    [['smälter','Då går den från fast till flytande. Nu är det tvärtom. Vad heter det?']],
    ['Vad händer med stearin som har runnit ner på en ljusstake?','Ordet liknar ”stel”.'],
    'Chokladen stelnar. Partiklarna får bestämda platser igen.', 'Vilket ord betyder att något blir stelt?'),
  V('En droppe färg läggs försiktigt i ett glas med stilla vatten. Ingen rör om. Efter en stund är allt vatten färgat. Varför?', 'Partiklarna i vattnet rör sig hela tiden',
    [['Partiklarna i färgen växer i vattnet','Ändrar partiklar storlek?'],['Partiklarna i vattnet står still och suger åt sig färgen','Hur skulle färgen då komma till andra sidan av glaset?']],
    ['Vattnet ser stilla ut. Är partiklarna det?','I en vätska glider partiklarna runt varandra. Vad händer då med färgens partiklar?'],
    'Vattnets partiklar rör sig hela tiden och knuffar på färgens partiklar. Till slut finns färgen överallt.'),
  V('En klass flyttade tre ämnen från en liten till en stor burk med lock. I vilket ämne far partiklarna omkring fritt?', 'Ämne C',
    [['Ämne A','Kan partiklar som far omkring fritt behålla en form?'],['Ämne B','Partiklarna i B kan byta plats. Men sprider de sig i hela burken?']],
    ['Vilket ämne använder all plats som finns?','Bestäm om varje ämne är fast, flytande eller gas.'],
    'Ämne C fyller hela den stora burken. Det gör bara en gas. Ämne A är fast och ämne B är flytande.', TABELL('I den stora burken', ['Ämne','Så blev det'], [['A','samma form som förut'],['B','täcker botten på burken'],['C','fyller hela burken']])),
  V('En snöboll smälter i en burk med tätt lock. Burken vägs före och efter. Vad visar vågen efteråt?', 'Lika mycket, för partiklarna är lika många',
    [['Mindre, för vatten är tunnare än snö','Har några partiklar lämnat burken?'],['Mer, för partiklarna har svällt i värmen','Blir partiklarna större när något smälter?']],
    ['Kan något komma in i burken eller ut ur den?','Räkna partiklarna i tanken: hur många fanns det före och efter?'],
    'Locket är tätt, så alla partiklar är kvar. De är lika många och väger lika mycket. Det är bara formen som har ändrats.'),
  V('En nyckel behåller sin form i alla fickor. Saft gör inte det. Vilken förklaring är bäst?', 'Nyckelns partiklar har bestämda platser',
    [['Nyckelns partiklar är hårdare än saftens','Är det partiklarna som är hårda, eller hur de sitter ihop?'],['Nyckelns partiklar rör sig inte alls','Partiklar vibrerar alltid. Vad är det nyckelns partiklar inte kan göra?']],
    ['Vad kan partiklarna i saft göra som partiklarna i nyckeln inte kan?','Tänk på hur partiklarna sitter, inte på hur de känns.'],
    'I nyckeln vibrerar partiklarna på bestämda platser. I saften kan de byta plats, så saften får samma form som glaset.')
];
const P3 = [
  V('Vatten i en gryta kokar och blir vattenånga. Vem har den bästa förklaringen?', 'Omar',
    [['Hiba','Ångan tar större plats. Men beror det på partiklarnas storlek?'],['Maja','Vart tog vattnet vägen? Finns vattenånga till, fast den inte syns?']],
    ['Vad ändras, och vad är likadant, när ett ämne blir en gas?','Pröva varje mening: Säger den något om partiklarnas storlek, antal eller avstånd?'],
    'Omar har rätt. Partiklarna är lika stora och lika många, men de är mycket längre isär i ångan.', TEXT('Tre förklaringar', 'Hiba: Partiklarna blir större. Därför tar ångan så stor plats.', 'Omar: Partiklarna är lika stora som förut, men de kommer längre isär.', 'Maja: Partiklarna försvinner. Därför syns inte ångan.')),
  V('En tepåse färgar varmt vatten snabbare än kallt vatten. Hur kan det förklaras?', 'Partiklarna rör sig snabbare när det är varmt',
    [['Partiklarna är fler när det är varmt','Kommer det till nytt vatten när det blir varmare?'],['Partiklarna är mindre när det är varmt','Ändrar partiklar storlek med temperaturen?']],
    ['Vad händer med partiklarnas rörelse när något värms?','Färgen sprids för att partiklar knuffar på varandra. När går det fort?'],
    'I varmt vatten rör sig partiklarna snabbare. Då sprids färgen och smaken från teet snabbare.'),
  V('En lång järnräls är några millimeter längre en het sommardag än en kall vinterdag. Hur kan det förklaras?', 'Partiklarna vibrerar mer och kommer lite längre isär',
    [['Partiklarna sväller i värmen och blir lite större än förut','Är det partiklarna eller avståndet mellan dem som ändras?'],['Partiklarna blir fler i värmen, så att rälsen växer','Varifrån skulle de nya partiklarna komma?']],
    ['Vad gör partiklarna i ett fast ämne mer av när det blir varmt?','Tänk dig personer som står i rad och gungar mer och mer. Hur mycket plats behöver raden då?'],
    'I värmen vibrerar partiklarna mer. Då behöver de lite mer plats, och hela rälsen blir lite längre.'),
  V('En klass visar en gas med kulor som rullar på en bricka. Vad visar den modellen dåligt?', 'Att partiklar rör sig åt alla håll, även uppåt',
    [['Att partiklar i en gas kan krocka och byta håll','Vad händer när två kulor rullar mot varandra?'],['Att det finns tomma mellanrum mellan partiklarna','Titta mellan kulorna på brickan. Vad finns där?']],
    ['Vart kan kulorna på brickan inte ta vägen?','Jämför brickan med ett helt rum.'],
    'Kulorna rullar bara längs brickan. I en riktig gas far partiklarna åt alla håll, också uppåt. Krockar och mellanrum visar modellen bra.'),
  N('Sara ritar 24 partiklar i en behållare med gas. Behållaren trycks ihop till halva storleken utan att något läcker. Sedan släpps 6 partiklar ut. Hur många partiklar ska Sara rita nu?', 18,
    [[6,'Blir partiklarna färre av att behållaren trycks ihop?'],[12,'Halva platsen betyder inte halva antalet. Vad hände när inget läckte?'],[30,'Kom partiklar in eller ut?']],
    ['Vad händer med antalet partiklar när en tät behållare trycks ihop?','Räkna bara de partiklar som lämnar behållaren.'],
    'När behållaren trycks ihop kommer partiklarna närmare varandra, men de är fortfarande 24. Sedan släpps 6 ut: 24 − 6 = 18.'),
  V('Tandkräm ligger kvar på borsten men går att klämma ur tuben. Sara undrar om den är fast eller flytande. Vilket svar är bäst?', 'Modellen är förenklad, så allt passar inte in',
    [['Den är fast, eftersom den inte rinner av borsten','Hur kan den då komma ut genom det lilla hålet?'],['Den är flytande, eftersom den går att klämma ut','Vad borde då hända när den ligger på borsten?']],
    ['Vilka egenskaper har tandkräm från fast form, och vilka från flytande?','Fundera på vad en modell är. Visar den allt som finns?'],
    'Tandkräm är en blandning av små fasta korn och vätska. Den beter sig lite som båda. En enkel modell med tre former räcker inte till allt.'),
  V('Två likadana flaskor med kork är fulla. Den ena är full av vatten, den andra av luft. Vilken väger mest, och varför?', 'Den med vatten, för där finns fler partiklar',
    [['Den med luft, för luften fyller hela flaskan','Båda är fulla. I vilken är det långt mellan partiklarna?'],['De väger lika, för flaskorna är lika stora','Lika stora flaskor kan innehålla olika många partiklar. Var är det trängst?']],
    ['I vilken av flaskorna är partiklarna tätt ihop?','Jämför hur många partiklar som får plats när de är nära varandra och när de är långt isär.'],
    'I vattnet är partiklarna tätt ihop. Därför får det plats väldigt många fler än i luften, och flaskan med vatten väger mest.'),
  V('I ett rum är det 30 grader. I vilka av ämnena sitter partiklarna på bestämda platser?', 'Choklad och bivax',
    [['Is och kokosfett','De smälter vid 0 och 25 grader. Vilken form har de när det är 30 grader?'],['Bara is','Vad händer med is i ett varmt rum?']],
    ['Vilken form har ett ämne när det är varmare än den temperatur där det smälter?','Jämför varje tal i tabellen med 30.'],
    'Choklad och bivax smälter först när det är varmare än 30 grader. De är fasta, så partiklarna har bestämda platser. Is och kokosfett har redan smält.', TABELL('Här smälter ämnena (ungefär)', ['Ämne','Grader'], [['is','0'],['kokosfett','25'],['choklad','34'],['bivax','62']])),
  V('Liam säger: ”Luften i rummet är stilla, så partiklarna i den står still.” Vad visar tydligast att det inte stämmer?', 'Doften från en blomma sprids i hela rummet',
    [['Luften går inte att se mot en vit vägg','Säger det något om hur partiklarna rör sig?'],['Rummet är lika varmt på kvällen som på morgonen','Vad är det Liam påstår? Handlar det om temperatur?']],
    ['Vad skulle hända med en doft om partiklarna stod still?','Leta efter något som har flyttat sig utan att någon hjälpte till.'],
    'Doften är partiklar från blomman. Att de når hela rummet visar att partiklar rör sig, även när luften känns stilla.')
];

/* ---------- Del 2: Vad behövs för att det ska brinna? (kemi-ak5-forbranning) ---------- */
const FORBUD = TEXT('Utflykten till sjön', 'Det är juli, och det har inte regnat på flera veckor. Gräset är gult och torrt. Fritidsgården ska åka på utflykt till en sjö. Ledaren Amira brukar grilla korv med gruppen.', 'På morgonen läser Amira på kommunens webbplats. Där står det: ”Skärpt eldningsförbud. Det är förbjudet att elda och grilla i naturen, också på färdiga grillplatser. Även en liten gnista kan starta en brand i det torra gräset.”', 'Amira berättar för gruppen. ”Ingen korv i dag”, säger Noah och suckar. ”Inte grillad i alla fall”, svarar Amira. ”Vi får hitta på något annat som är gott.”', 'Gruppen gör en ny plan. En timme senare sitter alla på bussen.');

const F1 = [
  V('Brandtriangeln visar de tre saker som behövs för att det ska brinna. Vad ska stå vid frågetecknet?', 'bränsle',
    [['rök','Rök kommer när det redan brinner. Vad är det som brinner?'],['aska','Aska blir kvar efteråt. Vad är det som brinner?']],
    ['Vad måste finnas för att elden ska ha något att brinna i?','Två delar står redan där. Den tredje är själva saken som brinner.'],
    'Det behövs bränsle, syre och värme. Rök och aska kommer av elden. De behövs inte för att det ska brinna.', TRI('syre','värme','?')),
  V('En vuxen eldar i en kamin. Där finns en skorsten av tegel, luft och ved. Vad är bränslet?', 'Veden',
    [['Luften','I luften finns syre. Vad är det som brinner upp i kaminen?'],['Skorstenen','Finns skorstenen kvar efter elden? Vad är det som brinner upp?']],
    ['Vad blir det mindre och mindre av när det brinner?','Bränsle är det som brinner.'],
    'Veden brinner, så den är bränslet. Luften ger syre. Skorstenen leder ut röken.'),
  V('Brandvarnaren piper på natten. Du känner röklukt i huset. Vad gör du?', 'Jag väcker alla och går ut.',
    [['Jag letar efter branden.','Vad kan hända om du går mot röken? Vad är viktigast?'],['Jag packar mina saker.','Hur lång tid tar det? Vad är viktigast?']],
    ['Vad är viktigast: sakerna, branden eller människorna?','Tänk på att röken är farlig att andas in.'],
    'Varna de andra och gå ut direkt. Ring 112 när ni är ute. Saker går att ersätta.'),
  N('Det brinner. Vilket nummer ringer man för att få hjälp av räddningstjänsten?', 112,
    [[11414,'Dit ringer man till polisen när det inte är bråttom. Vilket nummer är för akut hjälp?'],[1177,'Dit ringer man för råd om sjukvård. Vilket nummer är för akut hjälp?']],
    ['Vilket nummer är till för när det är akut?','Numret har tre siffror.'],
    'Numret är 112. Det gäller vid brand, olyckor och annan akut fara. Du får ringa även om du är barn.', { instr:'Skriv numret.' }),
  V('Alla har gått ut ur ett rum där det brinner. Varför är det bra att den sista stänger dörren?', 'Rök och eld sprids långsammare.',
    [['Branden slocknar på en gång.','Finns det luft kvar i rummet? Vad hindrar dörren?'],['Brandvarnaren slutar pipa då.','Är det pipet som är problemet? Vad hindrar dörren?']],
    ['Vad kan komma ut genom en öppen dörr?','Tänk på vad som finns i rummet och som inte ska nå resten av huset.'],
    'En stängd dörr håller kvar rök och eld längre. Då hinner fler komma ut. Men branden slocknar inte direkt.'),
  T('En vuxen lägger en brandfilt över en liten eld. Syret stängs ute, och elden slocknar. Vad kallas det sättet att släcka? Att ___ elden. (Ordet börjar på kv.)', 'kväva', ['kväv','kväver','att kväva'],
    [['släcka','Ja, elden släcks. Men vad heter det när man gör det genom att stänga ute syret?'],['kyla','Vatten kyler. Vad gör brandfilten med syret?']],
    ['Vad händer med luften runt elden när filten ligger på?','Ordet rimmar på väva.'],
    'Det heter att kväva elden. Brandfilten stänger ute syret, och då fattas en del av brandtriangeln.', 'Vilket ord betyder att släcka genom att stänga ute syret?'),
  O('Brandlarmet går i skolan. Ordna det som händer.', ['Läraren räknar att alla är med.','Larmet börjar ringa.','Klassen går ut med läraren.','Klassen stannar på samlingsplatsen.'], 'BCDA',
    ['Vad är tecknet på att alla ska gå ut?','Läraren kan räkna först när klassen har stannat.'],
    'Larmet ringer (B). Klassen går ut (C) och stannar på samlingsplatsen (D). Där räknar läraren (A).', 'Var är klassen när läraren kan räkna alla?'),
  V('Du ser att det brinner lite i en buske vid skolgården. Vad gör du?', 'Jag går undan och hämtar en vuxen.',
    [['Jag försöker släcka elden på egen hand.','Vad kan hända om elden växer? Vem kan hjälpa till?'],['Jag väntar för att se om den slocknar.','Vad kan hända medan du väntar? Vem kan hjälpa till?']],
    ['Vad är viktigast för dig: att vara säker eller att släcka?','Även en liten eld kan växa fort.'],
    'Gå undan först, så att du är säker. Hämta en vuxen direkt. Finns ingen vuxen nära ringer du 112.'),
  V('Ett ljus brinner på bordet. Den vuxna i rummet ska gå ut en stund. Vad är säkrast?', 'Att den vuxna släcker ljuset först',
    [['Att ett barn får passa ljuset','Vem ska ha ansvar för eld? Vad är säkrast när den vuxna går?'],['Att ljuset ställs vid gardinen','Vad är en gardin i brandtriangeln? Vad är säkrast?']],
    ['Vad kan hända om ingen ser ljuset?','Det säkraste är att det inte finns någon låga alls.'],
    'Ett ljus ska aldrig brinna utan en vuxen i rummet. Därför släcks det först.')
];

const F2 = [
  V('Vid en skogsbrand tar brandmännen bort träd och ris i en bred remsa framför elden. När elden når remsan slutar den att sprida sig. Vad saknas där?', 'bränsle',
    [['syre','Finns det luft i remsan? Vad har brandmännen tagit bort?'],['värme','Elden är nära och varm. Vad har brandmännen tagit bort?']],
    ['Vad är träd och ris i brandtriangeln?','Tänk på vad som finns i remsan före och efter brandmännens arbete.'],
    'Träd och ris är bränsle. Utan bränsle kan det inte brinna i remsan.'),
  V('Det brinner i matfett i en stekpanna. En vuxen ska släcka elden. Vad fungerar, och varför?', 'Ett lock, för det stänger ute syret',
    [['Vatten, för det kyler ner matfettet','Vatten får det brinnande fettet att spridas. Vilken annan del av brandtriangeln går att ta bort?'],['Fläkten, för den suger bort all rök','Är det röken som får det att brinna? Vilken del av brandtriangeln går att ta bort?']],
    ['Vilken del av brandtriangeln kan man ta bort på ett säkert sätt?','Kom ihåg: vatten får aldrig hällas på brinnande fett.'],
    'Locket stänger ute syret och kväver elden. Den vuxna stänger också av plattan. Vatten får aldrig hällas på brinnande fett. Går det inte att släcka: gå ut, stäng dörren och ring 112.'),
  V('En skola övar på att gå ut när brandlarmet ringer. Vad visar diagrammet?', 'Alla kom ut snabbare för varje övning.',
    [['Alla stannade inne längre för varje övning.','Vad visar en stapel: hur lång tid eller hur snabbt? Vilken är kortast?'],['Det brann mindre i skolan för varje övning.','Brinner det på en övning? Vad är det som mäts?']],
    ['Vad mäter staplarna?','Jämför övning 1 med övning 3. Är tiden längre eller kortare?'],
    'Tiden blev kortare: 6, 4 och 3 minuter. När man har övat vet man vad man ska göra.',
    STAPLAR('Tid tills alla var ute', 'minuter', 6, 1, [['övning 1', 6], ['övning 2', 4], ['övning 3', 3]])),
  V('Brandmän sprutar vatten på en hög med brinnande bräder. Vilken del av brandtriangeln tar vattnet mest bort?', 'värmen',
    [['bränslet','Ligger bräderna kvar? Vad händer med dem när de blir blöta?'],['syret','Finns det fortfarande luft runt högen? Hur känns kallt vatten mot något hett?']],
    ['Vad händer med något hett när det får kallt vatten på sig?','Gå igenom delarna en i taget. Vilken ändras mest?'],
    'Vattnet kyler ner bräderna. Då blir det för lite värme för att det ska brinna. Men på brinnande fett får man aldrig hälla vatten.'),
  V('Vad vill kommunen hålla borta från det torra gräset?', 'Värme från lågor och gnistor',
    [['Syre från luften runt gräset','Går det att ta bort luften utomhus? Vad är förbjudet i texten?'],['Vatten från sjön och regnet','Skulle vatten vara farligt för gräset? Vad är förbjudet i texten?']],
    ['Vilken del av brandtriangeln kommer en gnista med?','Bränsle och syre finns redan på platsen. Vad är det enda som fattas?'],
    'Torrt gräs är bränsle, och syre finns i luften. Fattas bara värme. Därför får ingen elda när det är så torrt.', FORBUD),
  V('Gruppen gör en ny plan. Vilken plan följer eldningsförbudet?', 'De tar med smörgåsar och frukt.',
    [['De grillar, men bara en liten stund.','Vad står det om grillning? Hur lång tid behöver en gnista?'],['De grillar, men alldeles intill sjön.','Vad står det om grillning? Finns det torrt gräs vid sjön också?']],
    ['Vad är det som är förbjudet?','Läs det som står på kommunens webbplats en gång till.'],
    'Det är förbjudet att elda och grilla i naturen. Det gäller även en kort stund och nära vatten.', FORBUD),
  T('När något brinner reagerar bränslet med syre. Då blir det värme och ljus. Vad kallas den kemiska reaktionen? (Ordet börjar på för.)', 'förbränning', ['förbränningen','en förbränning'],
    [['brand','En brand är en eld som ingen har kontroll över. Vad kallas själva reaktionen?'],['eld','Eld är det vi ser. Vad kallas själva reaktionen?'],['brandtriangeln','Den visar vad som behövs. Vad kallas det som händer när det brinner?']],
    ['Vilket ord hör ihop med att något bränns?','Ordet slutar på -ning.'],
    'Det kallas förbränning. Bränslet och syret blir till nya ämnen, till exempel koldioxid och vattenånga.', 'Vilket ord passar för det som händer när bränsle reagerar med syre?'),
  O('Det brinner i köket hos Maja. En vuxen är hemma. Ordna det som händer.', ['Den vuxna ringer 112 från gården.','Maja ropar: ”Det brinner!”','Räddningstjänsten kommer fram.','Alla går ut och stänger dörren efter sig.'], 'BDAC',
    ['Hur får de andra veta att det brinner?','Se efter var den vuxna är när samtalet görs.'],
    'Maja varnar (B). Alla går ut och stänger dörren (D). Den vuxna ringer från gården (A). Sedan kommer hjälpen (C).', 'Vad måste ha hänt innan någon kan ringa från gården?'),
  V('Du ringer 112 om en brand. Vad är viktigast att berätta så att hjälpen hittar rätt?', 'Vilken plats det gäller',
    [['Vem som bor närmast','Hittar brandbilen fram av det? Vad behöver den som kör veta?'],['Hur branden började','Det kan man ta reda på senare. Vad behöver den som kör veta?']],
    ['Vad måste den som kör brandbilen veta?','Tänk på adress, skola eller något stort som syns i närheten.'],
    'Berätta var det brinner, helst med adressen. Svara sedan på frågorna och lägg inte på för tidigt.')
];

const F3 = [
  V('I en vedbod ligger torr ved hela sommaren. Luft kommer in överallt. Ändå brinner det inte. Vad visar det?', 'Det räcker inte med bränsle och syre.',
    [['Ved är egentligen inte något bränsle.','Vad används ved till i en kamin? Vilken del fattas i boden?'],['Det finns inget syre inne i en vedbod.','Det kommer in luft i boden. Vad finns i luft? Vilken del fattas?']],
    ['Vilka delar av brandtriangeln finns i vedboden?','Räkna upp de tre delarna. Vilken har ingen talat om?'],
    'Ved är bränsle och luften ger syre. Men värmen fattas. Alla tre delar måste finnas samtidigt.'),
  V('Tabellen visar vad som finns på fyra platser. På en plats brinner det inte nu, men en enda gnista räcker för att det ska börja. Vilken?', 'Plats 1',
    [['Plats 2','En gnista ger värme. Men vad saknas på plats 2?'],['Plats 3','Där finns redan alla tre delarna. Vilken plats saknar bara värme?'],['Plats 4','En gnista ger värme. Vad finns det som kan brinna på plats 4?']],
    ['Vilken del av brandtriangeln kommer en gnista med?','Leta efter platsen där bara den delen fattas.'],
    'En gnista ger värme. På plats 1 finns redan bränsle och syre, så där fattas bara värmen. Plats 2 saknar syre och plats 4 saknar bränsle. På plats 3 finns redan alla tre delarna.',
    TABELL('Fyra platser', ['Plats','Bränsle?','Syre?','Värme?'], [['1','ja','ja','nej'],['2','ja','nej','ja'],['3','ja','ja','ja'],['4','nej','ja','ja']])),
  V('På månen finns ingen luft. Tänk dig att en astronaut har med sig en bit ved dit. Kan veden brinna ute på månen?', 'Nej, för det finns inget syre där.',
    [['Nej, för det är alltid för kallt där.','I solen blir det mycket varmt på månen. Vad finns i luft som elden behöver?'],['Ja, för veden är ju ett bra bränsle.','Räcker det med bränsle? Vad mer behövs?']],
    ['Vad finns i luften som elden behöver?','Gå igenom brandtriangeln. Vilken del följer inte med till månen?'],
    'Utan luft finns inget syre. Då fattas en del av brandtriangeln, och veden kan inte brinna.'),
  V('Två råd sitter på en anslagstavla. Varför är råd 2 bättre än råd 1?', 'Rök och eld kan bli farliga på kort tid.',
    [['Bränder slocknar för det mesta av sig själva.','Skulle det då behövas något larm? Vad händer om man stannar för länge?'],['Räddningstjänsten vill släcka alla små ljus.','Handlar råden om små ljus? Vad händer om man stannar för länge?']],
    ['Vad kan hända medan någon försöker släcka?','Jämför vad som kommer först i råden: människan eller branden?'],
    'En brand kan växa snabbt, och rök är farlig att andas in. Därför är det viktigast att alla kommer ut och att 112 får veta.',
    TEXT('Om det börjar brinna', 'Råd 1: ”Försök alltid släcka först. Ring efter hjälp om det inte går.”', 'Råd 2: ”Gå ut och varna andra. Ring sedan 112.”')),
  V('Det brinner i en annan lägenhet i Saras hus. Hemma hos Sara brinner det inte, men trapphuset är fullt av rök. Vad är säkrast för Sara och den vuxna där hemma?', 'Stanna inne, stänga dörren och ringa 112',
    [['Gå snabbt genom röken och ut på gården','Rök är farlig att andas in. Var finns det luft utan rök?'],['Ta hissen, så att de slipper gå i röken','Hissen kan stanna och fyllas av rök. Var finns det luft utan rök?']],
    ['Var är det ingen rök just nu?','Man brukar gå ut när det brinner hemma. Vad är annorlunda här?'],
    'Gå aldrig ut i ett trapphus med rök. Lägenhetens dörr skyddar en god stund. Ring 112 och berätta var ni är, så får ni hjälp.'),
  N('En vuxen testar brandvarnarna i ett hus. De ska pipa vid test och sitta i taket. Hur många behöver den vuxna göra något åt?', 3,
    [[2,'Räcker det att varnaren piper, eller ska något mer stämma?'],[4,'Räkna en rad i taget. Har du räknat samma varnare två gånger?'],[5,'Finns det någon rad där allt stämmer?'],[1,'Det räcker att en av de två sakerna är fel. Vilka rader gäller det?']],
    ['Vilka två saker ska stämma?','Titta på en rad i taget. Finns det minst ett ”nej”?'],
    'Köket, sovrummet och källaren har minst ett ”nej”. Hallen och vinden är som de ska. Alltså 3.',
    TABELL('Brandvarnare', ['Plats','Piper?','Sitter i taket?'], [['hall','ja','ja'],['kök','nej','ja'],['sovrum','ja','nej'],['vind','ja','ja'],['källare','nej','nej']])),
  O('Kedjan visar hur en glömd gryta kan ge ett larm. Ordna från orsak till det som händer sist.', ['Vattnet i grytan kokar bort.','Brandvarnaren känner av röken.','En vuxen glömmer grytan på plattan.','Maten i den torra grytan börjar ryka.'], 'CADB',
    ['Vad är det allra första som går fel?','Fråga vid varje mening: Vad måste ha hänt precis innan?'],
    'Grytan glöms (C). Vattnet kokar bort (A). Maten blir för varm och ryker (D). Då piper brandvarnaren (B). Den som lagar mat stannar därför i köket.', 'Vad måste hända i grytan innan det kan bli rök?'),
  V('Ett lock kan kväva en liten eld i en gryta. Varför går det inte att stoppa en skogsbrand på samma sätt?', 'Syret finns i luften runt hela skogen.',
    [['En skogsbrand behöver inget syre alls.','Vilka tre delar behöver all eld? Var finns syret i en skog?'],['Träden i skogen är inte något bränsle.','Vad är det som brinner i skogen? Vad gör locket i grytan?']],
    ['Vad är det locket stänger ute?','Jämför hur stor plats luften har i en gryta och i en skog.'],
    'Locket stänger ute syret från en liten eld. En skog är för stor att täcka. Där tar man i stället bort bränsle eller kyler med vatten.'),
  V('Det brinner i en gryta. En vuxen lägger på ett lock och stänger av plattan. Varför är det bättre att göra båda sakerna än bara en?', 'De tar bort två olika delar.',
    [['De tar bort samma del två gånger.','Vad tar locket bort? Vad ger en platta som är på?'],['De tar bort allt bränsle ur grytan.','Finns maten och fettet kvar? Vad tar locket bort?']],
    ['Vad gör locket, och vad gör plattan?','Skriv upp de tre delarna. Vilka två ändras?'],
    'Locket tar bort syret. När plattan stängs av kommer det ingen ny värme. Locket ska ligga kvar en stund, så att det inte tar eld igen.')
];

/* SYM(['A','laga'], ['B','utrop'], ['C','gas']): förenklade farosymboler. Ramen är röd i verkligheten, här tecknad i figurens färg */
const SYM = (...s) => { const bild = { laga:['en låga','<path d="M0 -24C4 -13 15 -7 15 6C15 15 8 19 0 19C-8 19 -15 15 -15 6C-15 0 -11 -4 -9 -10C-7 -5 -5 -4 -3 -5C-6 -13 -3 -19 0 -24Z" fill="currentColor"/><line x1="-14" y1="25" x2="14" y2="25" stroke="currentColor" stroke-width="3"/>'],
    utrop:['ett utropstecken','<path d="M-6 -26H6L3.5 8H-3.5Z" fill="currentColor"/><circle cx="0" cy="19" r="5.5" fill="currentColor"/>'],
    gas:['en gasflaska som ligger på sned','<g transform="rotate(-35)"><rect x="-25" y="-8" width="40" height="16" rx="7" fill="currentColor"/><rect x="14" y="-3.5" width="9" height="7" fill="currentColor"/></g>'] };
  return { figure:`<svg viewBox="0 0 300 ${s[0][0] ? 130 : 110}" role="img" aria-label="${s.length === 1 ? 'En farosymbol' : s.length + ' farosymboler'}. Varje symbol är en ruta som står på ett hörn. ${s.map(([n, t]) => `${n ? n + ': b' : 'B'}ilden visar ${bild[t][0]}`).join('. ')}.">${s.map(([n, t], i) => { const x = 150 + (i - (s.length - 1) / 2) * 98; return `<g transform="translate(${x} 53)"><path d="M0 -44L44 0L0 44L-44 0Z" fill="none" stroke="currentColor" stroke-width="4"/>${bild[t][1]}</g>${n ? `<text x="${x}" y="122" text-anchor="middle">${n}</text>` : ''}`; }).join('')}</svg>` }; };

/* ---------- Del 3: Farosymboler hemma (kemi-ak5-farosymboler) ---------- */
const STAD = TEXT('Städdag på fritidsgården', 'Ledaren Elias ska göra rent ugnen på fritidsgården. Barnen spelar spel i ett annat rum.', 'Elias tar fram en flaska ur det låsta skåpet. På etiketten finns symbolen frätande och ordet Fara. Elias läser hela texten på baksidan. Där står det att man ska ha handskar och skyddsglasögon.', 'Elias tar på sig båda sakerna och öppnar fönstret. Sedan använder Elias medlet precis som det står.', 'När ugnen är halvklar är det dags för fika. Elias ställer flaskan på golvet i köket, utan kork, och går till barnen. Efter fikat gör Elias klart ugnen och låser in flaskan.');

const S1 = [
  V('Vad varnar symbolen för?', 'Produkten kan börja brinna.',
    [['Produkten är varm att ta i.','Blir en flaska varm av att stå i en hylla? Vad är det bilden visar?'],['Produkten ska värmas före användning.','Skulle det vara säkert? Vad är det bilden visar?']],
    ['Vad föreställer bilden?','Symbolen berättar vad som kan hända om produkten kommer nära eld.'],
    'Lågan betyder brandfarlig. Produkten kan börja brinna och ska stå långt från eld och värme.', SYM([null,'laga'])),
  V('Flytande diskmedel har ofta symbolen skadlig. Den kan betyda att medlet irriterar hud och ögon. Vilken symbol är det?', 'B',
    [['A','Lågan varnar för eld. Vilken bild betyder mer allmänt ”se upp”?'],['C','C är en gasflaska. Finns diskmedel i en sådan?']],
    ['Vad skriver man i slutet av en mening för att visa att något är viktigt?','A handlar om eld och C om gas. Vilken är kvar?'],
    'Utropstecknet betyder skadlig. A betyder brandfarlig och C betyder gas under tryck.', SYM(['A','laga'], ['B','utrop'], ['C','gas'])),
  V('En symbol visar vätska som droppar på en hand och på en bit metall. Både handen och metallen skadas. Vad heter symbolen?', 'Frätande',
    [['Miljöfarlig','Den visar ett träd och en fisk. Vad händer med handen här?'],['Brandfarlig','Den visar en låga. Vad händer med handen här?']],
    ['Vad gör vätskan med det den droppar på?','Ordet beskriver något som skadar både hud och metall.'],
    'Symbolen heter frätande. Produkten kan ge allvarliga skador på hud, ögon och mun.'),
  V('I ett förråd har en dunk ramlat. Något rinner ut på golvet. Vad gör Noah?', 'Går därifrån och hämtar en vuxen',
    [['Torkar upp det med lite papper','Vet Noah vad det är? Vad kan hända med händerna?'],['Luktar för att ta reda på vad det är','Vad kan hända om Noah andas in ett okänt ämne?']],
    ['Vet Noah vad som finns i dunken?','Ett okänt ämne ska man inte röra, lukta på eller smaka på.'],
    'Noah vet inte vad ämnet är. Då är det säkrast att gå undan och hämta en vuxen.'),
  V('Hur ser en farosymbol ut på nya förpackningar?', 'Svart bild på vitt, med röd ram',
    [['Röd bild på gult, med svart ram','Vilken färg har ramen på en farosymbol?'],['Vit bild på blått, helt utan ram','Vilken färg har ramen på en farosymbol?']],
    ['Vilken färg brukar varna?','Rutan står på ett hörn. Tänk på ramen runt om.'],
    'Alla nio farosymboler har en svart bild på vit botten och en röd ram. Rutan står på ett hörn.'),
  T('En symbol visar ett kalt träd och en död fisk. Produkten kan skada djur och växter. Vad heter symbolen? (Ordet slutar på -farlig.)', 'miljöfarlig', ['miljöfarligt','miljö farlig','miljöfarliga','miljö-farlig'],
    [['brandfarlig','Den visar en låga. Vad handlar träd och fiskar om?'],['livsfarlig','Det är inte symbolens namn. Vad kallas allt runt omkring oss, som natur, luft och vatten?'],['naturfarlig','Du tänker åt rätt håll. Vilket annat ord för naturen omkring oss används här?']],
    ['Var lever träd och fiskar?','Första delen av ordet betyder allt omkring oss: natur, luft och vatten.'],
    'Symbolen heter miljöfarlig. Sådana rester får aldrig hällas i avloppet.', 'Vilket ord för naturen omkring oss kan stå före ”farlig”?'),
  O('En vuxen ska använda ett rengöringsmedel. Ordna så att det blir säkert.', ['Skruva på korken och låsa in flaskan.','Läsa etiketten.','Använda medlet så som det står.'], 'BCA',
    ['Vad behöver den vuxna veta innan flaskan öppnas?','Flaskan låses in när den inte behövs längre.'],
    'Först läser den vuxna etiketten (B). Sedan används medlet på rätt sätt (C). Sist ställs flaskan undan (A).', 'När har man mest nytta av att läsa etiketten: före eller efter?'),
  N('På vilken plats är det säkrast att förvara ett medel för ugnsrengöring?', 2,
    [[1,'Kan ett litet barn öppna den luckan?'],[3,'Kan ett litet barn nå badkarskanten?'],[4,'Kan någon råka ta flaskan i stället för saft?']],
    ['Var kan ett litet barn inte komma åt flaskan?','Pröva en plats i taget. Kan ett litet barn nå eller öppna?'],
    'Ett högt skåp med lås är säkrast. Dit når inte små barn, och ingen tar fel på flaskan.',
    { ...RADER('I ett lågt skåp utan lås.','I ett högt skåp med lås.','På kanten av badkaret.','Bredvid saften i köket.'), instr:'Skriv platsens nummer.' }),
  V('Ett barn har fått i sig en farlig kemikalie. En vuxen ringer 112. Vad ska den vuxna be om?', 'Giftinformation',
    [['Miljöstationen','Dit lämnar man rester. Vem vet mest om gifter?'],['Brandstationen','Brinner det? Vem vet mest om gifter?']],
    ['Vem kan ge råd om farliga ämnen?','Ordet hör ihop med ”gift”.'],
    'Vid akut fara ringer man 112 och begär Giftinformation. Där får man råd direkt.')
];

const S2 = [
  V('Kapslar med tvättmedel är små, blanka och har starka färger. Varför är det viktigt att små barn inte når dem?', 'Barnet kan tro att de är godis.',
    [['Kapslarna kan tappa sin färg.','Är det färgen som är farlig? Vad gör små barn ofta med blanka saker?'],['Barnet kan starta tvättmaskinen.','Behövs kapslar för det? Vad gör små barn ofta med blanka saker?']],
    ['Vad liknar kapslarna?','Små barn undersöker ofta saker med munnen.'],
    'Kapslarna liknar godis. Tvättmedlet kan skada munnen och ögonen. Därför ska de stå högt upp eller inlåsta.'),
  V('Tre produkter står i ett garage. Vilken kan börja brinna om den står nära något hett?', 'Burk C',
    [['Flaska A','Bilden på A handlar om hud och metall. Vilken bild handlar om eld?'],['Dunk B','Bilden på B handlar om naturen. Vilken bild handlar om eld?']],
    ['Vilken bild varnar för eld?','Säg först vad varje symbol heter.'],
    'Lågan betyder brandfarlig. A är frätande och B är miljöfarlig.',
    TABELL('I garaget', ['Produkt','Bilden visar'], [['Flaska A','droppar på en hand och metall'],['Dunk B','ett träd och en fisk'],['Burk C','en låga']])),
  V('Symbolen betyder gas under tryck. Den finns på flaskor till gasspisar. Vad är farligt för en sådan flaska?', 'Att den blir mycket varm',
    [['Att den står ute i skuggan','Är skugga varm eller sval? Vad gör gasen när den blir het?'],['Att den har en etikett på sig','Etiketten hjälper oss. Vad gör gasen när den blir het?']],
    ['Gasen är hårt ihoptryckt. Vad skulle få den att trycka ännu mer?','Gas tar större plats när den värms.'],
    'När gasen värms trycker den hårdare. Då kan flaskan explodera. Den ska hållas borta från eld och stark värme.', SYM([null,'gas'])),
  V('Det finns insektsmedel kvar i en flaska. Den har symbolen miljöfarlig. Varför ska resten till miljöstationen och inte i avloppet?', 'Ämnena kan skada djur i sjöar och hav.',
    [['Ämnena kan göra vattnet i kranen salt.','Kommer kranvattnet ur avloppet? Vad visar symbolens bild?'],['Ämnena kan få avloppsröret att brinna.','Vilken symbol varnar för eld? Vad visar den här bilden?']],
    ['Vart rinner vattnet från avloppet till slut?','Tänk på vad symbolen visar: ett träd och en fisk.'],
    'Avloppsvatten renas, men alla ämnen försvinner inte. De kan nå sjöar och hav och skada det som lever där.'),
  V('På en gammal burk finns en svart bild i en orange fyrkant. Vad betyder det troligen?', 'Det är en äldre sorts varning.',
    [['Burken har slutat vara farlig.','Blir innehållet ofarligt för att märket är gammalt? Vad ville märket säga?'],['Innehållet har orange färg.','Berättar en varningsbild om färgen på innehållet, eller om något annat?']],
    ['Vad säger färgen och bilden: välkommen eller se upp?','Farosymbolerna såg inte likadana ut förr.'],
    'Förr var symbolerna svarta på orange botten. Innehållet kan vara lika farligt ändå. Fråga en vuxen.'),
  T('Diskmedel, målarfärg och tvättmedel är exempel på samma sak. Vad kallas sådana produkter med ett ord? (Ordet börjar på kem.)', 'kemikalier', ['kemikalie','kemikalierna','kemikaler','kemiska produkter'],
    [['kemi','Det är ämnet i skolan. Vad kallas själva produkterna?'],['kemiska','Du är nära. Vilket ensamt ord kan stå för alla produkterna?']],
    ['Vilket skolämne handlar om ämnen och vad de gör?','Ordet liknar skolämnet, men är längre.'],
    'De kallas kemikalier. Alla är inte farliga, men märket och etiketten berättar om man ska vara försiktig.', 'Vilket ord hör ihop med skolämnet kemi?'),
  O('Ett litet barn har fått maskindiskmedel i munnen. Hiba, 11 år, ser det. Ordna det som händer.', ['Giftinformation berättar vad de ska göra.','Den vuxna ringer 112 och begär Giftinformation.','Hiba ropar på en vuxen direkt.','Den vuxna följer råden.'], 'CBAD',
    ['Vad gör Hiba allra först?','Råden måste komma innan någon kan följa dem.'],
    'Hiba hämtar en vuxen (C). Den vuxna ringer (B), får råd (A) och följer dem (D). Ha gärna förpackningen framme.', 'Vem behöver få veta först, och vem ger råden?'),
  V('Varför läser Elias etiketten innan arbetet börjar?', 'Den visar hur man skyddar sig.',
    [['Den visar vem som köpte medlet.','Vad fick Elias veta på baksidan?'],['Den visar att medlet är ofarligt.','Vilket ord stod på etiketten? Vad fick Elias veta på baksidan?']],
    ['Vad gjorde Elias direkt efter att ha läst?','Leta efter två saker som Elias tar på sig.'],
    'På etiketten stod det att man ska ha handskar och skyddsglasögon. Då visste Elias hur man skyddar sig.', STAD),
  V('En sak som Elias gör är inte säker. Vilken?', 'Flaskan får stå på golvet under fikat.',
    [['Fönstret är öppet medan Elias arbetar.','Är frisk luft bra eller dåligt här? Leta efter något ett barn kan nå.'],['Barnen är i ett annat rum under städningen.','Är det bra eller dåligt att barnen är en bit bort? Leta vidare.']],
    ['När kan ett barn komma åt medlet?','Läs om vad som händer när det är dags för fika.'],
    'Flaskan stod på golvet utan kork, och ingen vuxen såg den. Elias borde ha satt på korken och låst in den före fikat.', STAD)
];

const S3 = [
  V('Två olika flaskor har utropstecknet. Vad kan man säga om dem?', 'De kan vara farliga på olika sätt.',
    [['De är farliga på exakt samma sätt.','Symbolen kan gälla hud, ögon eller luftvägar. Vet man då vilket det är?'],['De innehåller precis samma ämne.','Många olika produkter har symbolen. Säger den vad som finns i flaskan?']],
    ['Vad kan symbolen skadlig betyda?','Den kan gälla hud, ögon eller luftvägar. Var får man veta mer?'],
    'Skadlig kan betyda att produkten irriterar huden, ger allergi eller gör en yr. På etiketten står vad som gäller för just den flaskan.', SYM([null,'utrop'])),
  V('Vilken produkt ska både hållas långt från eld och lämnas på miljöstationen när den blir över? Använd symbolerna.', 'Produkt B',
    [['Produkt A','Vilken bild varnar för eld? Finns den på A?'],['Produkt D','D har en låga. Visar den också att naturen kan skadas?']],
    ['Vilka två symboler behöver produkten ha?','Stryk först de produkter som inte har någon låga.'],
    'B har både lågan (brandfarlig) och trädet och fisken (miljöfarlig). Läs alltid på etiketten också. Även andra farliga rester kan höra hemma på miljöstationen.',
    TABELL('Fyra produkter', ['Produkt','Bilderna visar'], [['A','träd och fisk'],['B','låga, träd och fisk'],['C','droppar på hand och metall'],['D','låga']])),
  N('En kemikalie ska stå i sin egen förpackning, och små barn ska inte nå den. Hur många av produkterna förvaras säkert?', 2,
    [[3,'Räcker det att en av sakerna stämmer?'],[4,'Räcker det att en av sakerna stämmer?'],[1,'Leta en gång till. Finns det fler rader där båda sakerna stämmer?'],[5,'Finns det någon rad där något är fel?']],
    ['Vilka två saker ska stämma på samma rad?','I den första kolumnen ska det stå ja. Vad ska det stå i den andra?'],
    'Tvättmedlet och färgen står i egen förpackning där små barn inte når. Alltså 2.',
    TABELL('Så förvaras de', ['Produkt','Egen förpackning?','Når små barn den?'], [['tvättmedel','ja','nej'],['lampolja','nej','nej'],['handsprit','ja','ja'],['färg','ja','nej'],['myggmedel','nej','ja']])),
  V('Symbolen oxiderande visar en låga ovanför en ring. Maja säger: ”Det är samma sak som brandfarlig.” Vad är skillnaden?', 'En oxiderande produkt kan göra en brand kraftigare.',
    [['En oxiderande produkt kan användas för att släcka en brand.','Varför finns det då en låga i bilden? Hjälper produkten elden eller stoppar den?'],['En oxiderande produkt är bara farlig för fiskar.','Vilken symbol har en fisk? Vad har den här bilden?']],
    ['Vad kan ett ämne göra med en eld, mer än att själv brinna?','Brandfarlig betyder att produkten själv kan börja brinna.'],
    'En brandfarlig produkt kan själv börja brinna. En oxiderande kan göra en brand snabbare och kraftigare. De ska stå långt ifrån varandra.'),
  V('På en etikett finns både en symbol och text. Varför räcker det inte med bara symbolen?', 'Texten berättar vad man ska göra.',
    [['Symbolen gäller bara för små barn.','Vem behöver bli varnad? Vad står i texten som bilden inte visar?'],['Texten säger alltid emot symbolen.','Skulle det hjälpa någon? Vad står i texten som bilden inte visar?']],
    ['Vad får man veta av bilden, och vad får man inte veta?','Tänk på råd om handskar, förvaring och olyckor.'],
    'Symbolen varnar snabbt. Texten ger råden: hur man skyddar sig, hur man förvarar produkten och vad man gör vid en olycka.'),
  V('Någon har råkat dricka ett farligt medel men mår bra just nu. Omar säger: ”Vi väntar och ser.” Vad är fel med det rådet?', 'Skadan kan märkas först senare.',
    [['Man blir alltid sjuk på en gång.','Stämmer det med hur personen mår nu? Vad kan hända senare?'],['Man får bara ringa på dagen.','112 svarar dygnet runt. Vad kan hända medan de väntar?']],
    ['Betyder ”mår bra just nu” att ingen fara finns?','Tänk på vad som kan hända i kroppen en stund efteråt.'],
    'Vänta aldrig på att någon ska bli sjuk. Säg till en vuxen direkt. Ring 112 och begär Giftinformation.'),
  O('Följ en flaska ugnsrengöring från affären till slutet. Ordna så att det blir säkert hela vägen.', ['Flaskan tas fram ur skåpet och används.','Det som blir över lämnas på miljöstationen.','Flaskan låses in så fort den kommer hem.','En vuxen läser etiketten i affären.'], 'DCAB',
    ['Var är flaskan i varje mening?','Om flaskan tas fram ur skåpet, vad måste ha hänt före det?'],
    'Den vuxna läser i affären (D). Hemma låses flaskan in direkt (C). Den tas fram när den behövs (A). Resten lämnas på miljöstationen (B).', 'Vad måste ha hänt innan flaskan kan tas fram ur skåpet?'),
  V('En flaska har en barnskyddande kork, som små barn har problem att öppna. Elias säger: ”Då kan den stå framme.” Vilket svar är bäst?', 'Korken ger bara lite mer tid.',
    [['Korken gör innehållet ofarligt.','Ändras det som finns i flaskan? Vad händer om barnet får av korken?'],['Korken går aldrig att öppna.','Hur gör den som ska använda medlet? Kan ett barn lyckas till slut?']],
    ['Kan ett barn lyckas öppna korken till slut?','Vad skyddar bäst: korken eller att barnet inte når flaskan?'],
    'Ett barn kan lyckas öppna korken om det får hålla på. Därför ska flaskan ändå stå högt upp eller inlåst.'),
  V('Vid akut fara ringer man 112. Är det inte bråttom kan en vuxen ringa Giftinformationscentralen på 010-456 67 00. När passar det numret?', 'En vuxen undrar om en sorts tvål är farlig att ha hemma.',
    [['Ett barn har svalt ett frätande medel och har ont i munnen.','Är det bråttom? Vilket nummer är till för akut fara?'],['Någon har andats in ett okänt ämne och har ont i bröstet.','Är det bråttom? Vilket nummer är till för akut fara?']],
    ['I vilket exempel mår ingen dåligt?','Fråga dig: Behöver någon hjälp just nu?'],
    'Frågan om tvålen är inte bråttom. I de andra exemplen behöver någon hjälp genast. Då ringer man 112. Är du osäker, välj 112.')
];

omrade({ arskurs:'5', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak5-vattnets-kretslopp', spar:1, uppgift:K1[0] },
    { del:'kemi-ak5-fast-flytande-gas', spar:1, uppgift:P1[3] },
    { del:'kemi-ak5-forbranning', spar:1, uppgift:F1[0] },
    { del:'kemi-ak5-farosymboler', spar:1, uppgift:S1[1] },
    { del:'kemi-ak5-fast-flytande-gas', spar:2, uppgift:P2[6] },
    { del:'kemi-ak5-farosymboler', spar:2, uppgift:S2[3] },
    { del:'kemi-ak5-vattnets-kretslopp', spar:3, uppgift:K3[2] },
    { del:'kemi-ak5-forbranning', spar:3, uppgift:F3[1] }
  ],
  delar:{
'kemi-ak5-vattnets-kretslopp': {
  titel:'Vattnets kretslopp',
  forklaring:[
    'Vatten kan ha tre former: [[fast]] som is och snö, [[flytande]] som i en sjö, och [[gas]]. Vatten som är gas kallas [[vattenånga]]. Den syns inte.',
    'Solen värmer vatten i hav, sjöar, mark och växter. Då blir en del av vattnet till vattenånga. Det kallas [[avdunstning]]. Saltet i havet följer inte med.',
    'Högt upp är luften kall. Där blir ångan till små droppar eller iskristaller. Det kallas [[kondensation]]. Tillsammans bildar de ett moln.',
    'När dropparna har blivit stora faller de som [[nederbörd]]. Vattnet rinner till sjöar och hav, eller sjunker ner och blir [[grundvatten]]. Sedan börjar det om. Därför heter det [[kretslopp]].'
  ],
  exempel:{ titel:'Exempel: Ett hagelkorn på gatan', steg:[
    'Ett hagelkorn faller på gatan. Det är nederbörd, och vattnet är fast.',
    'Solen kommer fram och kornet smälter. Nu är vattnet flytande.',
    'Efter en stund är gatan torr. Vattnet har avdunstat och är nu en gas i luften.',
    'Samma vatten har haft tre former. Det har bytt plats och form, men det finns kvar.'] },
  ord:{
    'fast':'Hårt och med en egen form, som is.',
    'flytande':'Något som rinner, som vatten i ett glas.',
    'gas':'Något som sprider ut sig i luften. Ofta syns det inte.',
    'vattenånga':'Vatten som är gas. Det syns inte.',
    'avdunstning':'När vatten blir till vattenånga. Vattnet avdunstar.',
    'kondensation':'När vattenånga kyls av och blir till små droppar. Ångan kondenserar.',
    'nederbörd':'Vatten som faller från molnen: regn, snö eller hagel.',
    'grundvatten':'Vatten som finns nere i marken, mellan korn och i sprickor i berget.',
    'kretslopp':'När något går runt och börjar om, gång på gång.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{
    uppgift:'I går regnade det, och skolgården var full av vatten. I dag är den torr. Ett yngre barn frågar: ”Var är vattnet nu? Kan det komma tillbaka?”\n\nSkriv 4–7 meningar och förklara för barnet.',
    checklista:['Jag har skrivit vart vattnet på skolgården tog vägen.','Jag har skrivit hur ett moln blir till.','Jag har svarat på om vattnet kan komma tillbaka.','Jag har skrivit 4–7 meningar.'],
    exempel:'Vattnet är inte borta. När solen skiner …',
    modell:{
      1:'Vattnet är inte borta. Det har blivit vattenånga i luften. Högt upp är det kallt, och då blir ångan till små droppar i ett moln. När dropparna är stora faller de som regn. Så kan vattnet komma tillbaka.',
      2:'Solen värmde vattnet på skolgården, så att det avdunstade. Nu är det vattenånga, en gas som inte syns. En del av vattnet kan också ha sjunkit ner i marken. Högt upp i luften kyls ångan av och kondenserar till små droppar. Då bildas ett moln. När det regnar kommer vattnet ner igen, men kanske på en annan plats.',
      3:'Vattnet finns kvar, men det har bytt form och plats. En del har avdunstat och blivit osynlig vattenånga. En annan del har sjunkit ner i marken och blivit grundvatten. Ångan stiger, kyls av och kondenserar till droppar eller iskristaller, och det är dem vi ser som moln. När dropparna har blivit stora faller de som nederbörd. Vattnet kan alltså komma tillbaka, men det kan ta lång tid och det kan regna någon helt annanstans. Det kallas ett kretslopp, eftersom samma vatten går runt.'
    }
  }
},
'kemi-ak5-fast-flytande-gas': {
  titel:'Fast, flytande och gas',
  forklaring:[
    'Allt är byggt av mycket små [[partiklar|partikel]]. De är så små att vi inte kan se dem. Därför använder vi en [[modell]], till exempel prickar i en ruta.',
    'I ett [[fast]] ämne är partiklarna tätt ihop på bestämda platser. De [[vibrerar|vibrera]] hela tiden. Därför behåller en sten sin form.',
    'I ett [[flytande]] ämne är partiklarna också tätt ihop, men de glider runt varandra. Därför rinner vatten.',
    'I en [[gas]] är partiklarna långt isär. De far omkring åt alla håll, och mellan dem finns ingenting. När ett ämne byter form är partiklarna likadana. Det är avståndet och rörelsen som ändras.'
  ],
  exempel:{ titel:'Exempel: Vattenpölen som fryser', steg:[
    'En pöl på skolgården är flytande. Partiklarna är tätt ihop och glider runt varandra.',
    'På kvällen blir det kallt. Partiklarna rör sig långsammare.',
    'När det är 0 grader eller kallare får partiklarna bestämda platser. Pölen stelnar till is.',
    'Partiklarna vibrerar fortfarande. De är samma sort som förut.'] },
  ord:{
    'partikel':'En av de mycket små delar som allt är byggt av.',
    'modell':'En förenklad bild som hjälper oss att förstå något.',
    'fast':'Har en egen form, som is och sten.',
    'flytande':'Rinner och får samma form som glaset, som vatten.',
    'gas':'Sprider sig i hela rummet, som luft.',
    'vibrera':'Skaka fram och tillbaka på samma plats.'
  },
  antal:8,
  spar:{ 1:P1, 2:P2, 3:P3 },
  skriv:{
    uppgift:'Du häller saft i en glassform och ställer den i frysen. Nästa dag har du en isglass.\n\nFörklara med ordet partiklar vad som har hänt. Skriv 4–7 meningar.',
    checklista:['Jag har skrivit hur partiklarna rör sig i saften.','Jag har skrivit hur partiklarna rör sig i glassen.','Jag har skrivit något som är likadant före och efter.','Jag har skrivit 4–7 meningar.'],
    exempel:'Saften är flytande. Partiklarna i den …',
    modell:{
      1:'Saften är flytande. Partiklarna är tätt ihop och glider runt varandra. I frysen blir det kallt. Då får partiklarna bestämda platser. De är samma partiklar som förut.',
      2:'När saften är flytande är partiklarna tätt ihop, men de kan glida runt varandra. Därför får saften samma form som glassformen. I frysen blir det kallt, och partiklarna rör sig långsammare. Till slut får de bestämda platser. Då har saften stelnat till is. Partiklarna är lika många och lika stora som förut.',
      3:'Saft och isglass består av samma partiklar, men partiklarna rör sig på olika sätt. I saften är de tätt ihop och glider runt varandra, så saften rinner. I frysen rör de sig långsammare och långsammare. När de får bestämda platser har saften stelnat. Partiklarna står inte still i glassen, för de vibrerar fortfarande. De har inte heller blivit hårdare. Det är sättet de sitter ihop på som gör glassen hård.'
    }
  }
},
'kemi-ak5-forbranning': {
  titel:'Vad behövs för att det ska brinna?',
  forklaring:[
    'När något brinner sker en [[kemisk reaktion]] med [[syre]]. Då blir det värme och ljus. Det kallas [[förbränning]].',
    'Tre saker måste finnas samtidigt: [[bränsle]], syre och värme. Det brukar kallas [[brandtriangeln]]. Tar man bort en av dem slocknar elden. Därför kan en vuxen [[kväva]] en liten eld med ett lock eller en brandfilt. Vatten kyler, men får aldrig hällas på brinnande fett.',
    'Om det brinner hemma: varna andra, gå ut och stäng dörren. Ring 112. Brinner det inte hos dig, men är det rök i trapphuset: stanna inne med dörren stängd och ring 112. Det är viktigare att du är säker än att elden släcks.',
    'De flesta bränder går att förebygga. En vuxen har ansvar för eld, spis och ljus. [[Brandvarnaren|brandvarnare]] ska fungera. Är det torrt ute kan det vara [[eldningsförbud]].'
  ],
  exempel:{ titel:'Exempel: När lägerelden tar slut', steg:[
    'En lärare har gjort upp en lägereld på en utflykt. Den brinner, så alla tre delar finns.',
    'Läraren lägger inte på mer ved. Lågorna blir mindre och mindre.',
    'Luften är kvar, så syre finns. Men veden har blivit aska.',
    'Bränslet är slut. Då slocknar elden.',
    'Läraren stannar tills askan är helt kall. Det kan finnas glöd kvar.'] },
  ord:{
    'syre':'En gas i luften. Elden behöver den, och vi behöver den när vi andas.',
    'förbränning':'När bränsle och syre blir till nya ämnen. Då blir det värme och ljus.',
    'kemisk reaktion':'När ämnen blir till nya ämnen.',
    'bränsle':'Något som kan brinna, till exempel ved.',
    'brandtriangeln':'De tre saker som behövs för att det ska brinna: bränsle, syre och värme.',
    'kväva':'Att släcka en eld genom att stänga ute syret.',
    'brandvarnare':'En apparat i taket som piper när det blir rök.',
    'eldningsförbud':'Ett beslut om att man inte får elda i naturen, för att det är så torrt.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{
    uppgift:'Din klass ska göra en affisch för yngre elever. Den ska heta ”Det här behöver elden, och så gör du om det brinner”.\n\nSkriv texten till affischen, 4–7 meningar.',
    checklista:['Jag har skrivit de tre saker som en eld behöver.','Jag har förklarat vad som händer om en av dem saknas.','Jag har skrivit vad man gör om det brinner.','Jag har skrivit 4–7 meningar.'],
    exempel:'En eld behöver tre saker för att …',
    modell:{
      1:'En eld behöver bränsle, syre och värme. Om en av dem saknas slocknar elden. Om det brinner ska du gå ut och varna andra. Stäng dörren och ring 112.',
      2:'En eld behöver tre saker: bränsle, syre och värme. Ved är ett bränsle, och syret finns i luften. Om en av de tre sakerna tas bort slocknar elden. Försök inte släcka själv om det brinner. Gå ut, varna andra och stäng dörren. Säg till en vuxen och ring 112.',
      3:'Bränsle, syre och värme måste finnas samtidigt för att det ska brinna. Det kallas brandtriangeln. Tar man bort en av delarna slocknar elden, och därför kan en vuxen kväva en liten eld med ett lock som stänger ute syret. Men eld och rök kan snabbt bli farliga. Därför ska du som är barn alltid gå ut och varna andra i stället för att släcka. Stäng dörren, så att röken sprids långsammare. Ring 112 när du är ute och berätta var det brinner.'
    }
  }
},
'kemi-ak5-farosymboler': {
  titel:'Farosymboler hemma',
  forklaring:[
    'Hemma finns många [[kemikalier|kemikalie]], till exempel diskmedel och målarfärg. En del kan skada. Då finns en [[farosymbol]] på [[etiketten|etikett]]: en svart bild på vit botten med röd ram. Rutan står på ett hörn. I figurerna här är symbolerna förenklade och utan färg.',
    'Det finns nio farosymboler. Här är några: En låga betyder [[brandfarlig]]. Droppar på en hand och en metallbit betyder [[frätande]]. Ett utropstecken betyder [[skadlig]]. En gasflaska betyder [[gas under tryck]]. Ett kalt träd och en död fisk betyder [[miljöfarlig]]. En låga över en ring betyder [[oxiderande]].',
    'Kemikalier ska stå i sin egen förpackning, där små barn inte når. Blanda aldrig olika produkter. Rester av farliga kemikalier lämnas på [[miljöstationen|miljöstation]].',
    'Hittar du något okänt: rör inte, lukta inte och smaka aldrig. Hämta en vuxen. Vid en olycka ringer man 112 och begär [[Giftinformation|giftinformation]].'
  ],
  exempel:{ titel:'Exempel: En flaska lampolja', steg:[
    'På flaskan finns en bild av en människa med en vit stjärna på bröstet.',
    'Symbolen heter allvarlig hälsofara. Produkten kan skada kroppen allvarligt.',
    'En vuxen läser etiketten och låser in flaskan, så att inga barn når den.',
    'Om någon ändå dricker av den: hämta en vuxen direkt. Den vuxna ringer 112 och begär Giftinformation.',
    'Ha flaskan framme under samtalet. Etiketten visar vad som finns i den.'] },
  ord:{
    'kemikalie':'Ett ämne eller en produkt, till exempel diskmedel eller målarfärg.',
    'farosymbol':'En bild som varnar för att en produkt kan vara farlig.',
    'etikett':'Lappen med text och bilder på en förpackning.',
    'brandfarlig':'Kan börja brinna. Ska stå långt från eld och värme.',
    'frätande':'Kan ge allvarliga skador på hud, ögon och mun. Kan också skada metall.',
    'skadlig':'Kan irritera hud, ögon eller luftvägar, ge allergi eller göra en yr.',
    'gas under tryck':'Gas som är hårt ihoptryckt i en behållare. Behållaren kan explodera om den blir het.',
    'miljöfarlig':'Giftig för djur och växter i naturen.',
    'oxiderande':'Kan göra en brand snabbare och kraftigare.',
    'miljöstation':'En plats där man lämnar farligt avfall, till exempel gammal färg.',
    'giftinformation':'De som ger råd när någon har fått i sig något farligt. Man når dem genom 112 när det är akut.'
  },
  antal:8,
  spar:{ 1:S1, 2:S2, 3:S3 },
  skriv:{
    uppgift:'Två skolor har var sitt städskåp.\n\nSkåp A: Det är lågt och saknar lås. Några medel har hällts över i läskflaskor.\nSkåp B: Det är högt och har lås. Alla medel står i sina egna flaskor med etikett.\n\nVilket skåp är säkrast? Förklara varför. Skriv 4–7 meningar.',
    checklista:['Jag har skrivit vilket skåp som är säkrast.','Jag har gett minst två skäl.','Jag har skrivit vad som kan hända med det andra skåpet.','Jag har skrivit 4–7 meningar.'],
    exempel:'Skåp B är säkrast, eftersom …',
    modell:{
      1:'Skåp B är säkrast. Det har lås, så små barn kommer inte in. Flaskorna har etiketter, så man vet vad som finns i dem. I skåp A kan någon tro att medlet är läsk.',
      2:'Skåp B är säkrast. Det är högt och låst, så små barn kan inte nå kemikalierna. Alla medel står i sina egna flaskor. Då kan man läsa etiketten och se farosymbolerna. I skåp A finns medel i läskflaskor. Någon kan ta fel och dricka det.',
      3:'Skåp B är säkrast av två skäl. Det första är att ett högt skåp med lås stoppar små barn. Det andra är att etiketterna finns kvar, så att alla ser farosymbolerna och råden. I skåp A kan någon tro att en flaska innehåller läsk och dricka ur den. Om det händer är det också ett problem att etiketten saknas, för då vet ingen vad som fanns i flaskan. Giftinformation behöver veta det för att kunna ge rätt råd.'
    }
  }
}
  }
});
})();
/* === SLUT: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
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
/* Lästext och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
const TABELL = (titel, kolumner, rader) => { const c = 'style="border-bottom:1px solid currentColor;padding:6px 8px 6px 0;text-align:left;vertical-align:top"', p = x => `<p style="margin:0">${esc(x)}</p>`;
  return { figure:`<div class="lastext"><h3>${esc(titel)}</h3><table style="width:100%;border-collapse:collapse"><thead><tr>${kolumner.map(k => `<th scope="col" ${c}>${p(k)}</th>`).join('')}</tr></thead><tbody>${rader.map(r => `<tr>${r.map((x, i) => i ? `<td ${c}>${p(x)}</td>` : `<th scope="row" ${c}>${p(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };
/* FILTER('grus','sand','papper'): flaska upp och ner med tre lager, A överst. Ett glas står under */
const FILTER = (...l) => { const namn = { grus:'grus', sand:'sand', papper:'filterpapper' };
  const rita = (t, y) => { let r = ''; if (t === 'grus') for (let k = 0; k < 11; k++) r += `<circle cx="${k < 6 ? 98 + k * 14.8 : 105 + (k - 6) * 15}" cy="${k < 6 ? y + 8 : y + 22}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1"/>`;
    if (t === 'sand') for (let a = 0; a < 5; a++) for (let b = 0; b < 14; b++) r += `<circle cx="${94 + b * 6 + (a % 2) * 3}" cy="${y + 4 + a * 5.5}" r="1.5" fill="currentColor"/>`;
    if (t === 'papper') r += `<rect x="91" y="${y + 11}" width="88" height="8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 2"/>`; return r; };
  return { figure:`<svg viewBox="0 0 300 220" role="img" aria-label="En flaska utan botten står upp och ner över ett glas. Vatten hälls i uppifrån. I flaskan ligger tre lager. ${l.map((t, i) => `Lager ${'ABC'[i]}${i === 0 ? ', överst' : i === 2 ? ', underst' : ', i mitten'}: ${namn[t]}`).join('. ')}."><path d="M90 8V120L125 140V152M180 8V120L145 140V152" fill="none" stroke="currentColor" stroke-width="2.5"/>${l.map((t, i) => rita(t, 28 + i * 30) + `<line x1="90" y1="${58 + i * 30}" x2="180" y2="${58 + i * 30}" stroke="currentColor" stroke-width="0.8"/><text x="192" y="${48 + i * 30}">${'ABC'[i]}: ${namn[t]}</text>`).join('')}<path d="M100 160V212H170V160" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="182" y="192">glas</text></svg>` }; };

/* ---------- Rena smutsigt vatten (kemi-ak5-rena-vatten) ---------- */
const VERK = TEXT('Från sjö till kran', 'I många städer kommer dricksvattnet från en sjö. Vattnet pumpas till ett vattenverk. Där renas det i flera steg.', 'Först stoppar ett galler sådant som är stort, till exempel löv och fiskar. Sedan blandar man i ett ämne som får små partiklar att klumpa ihop sig. Klumparna sjunker till botten.', 'Efter det rinner vattnet genom ett tjockt lager sand. Nu ser vattnet klart ut. Men det är inte färdigt.', 'I nästa steg lyser man på vattnet med UV-ljus. Det gör bakterier ofarliga. Ofta tillsätter man också lite klor.', 'Vattnet kontrolleras också. Man tar prover ofta, även när vattnet ser klart ut. Är något fel kan man stoppa vattnet eller säga till alla att koka det.');

const R1 = [
  V('En klass ska beskriva smutsigt vatten innan det filtreras. Vilken mening berättar vad man kan se?', 'Vattnet är brunt, och korn ligger på botten.',
    [['Vattnet blir nog klart när vi har filtrerat det.','Har det hänt än? Vad kan man se just nu?'],['Vattnet kommer säkert från ett dike i närheten.','Går det att se i glaset? Vad kan man se just nu?']],
    ['Vad kan ögonen berätta om vattnet?','Välj bort det som någon bara tror.'],
    'Färg och korn går att se. De andra meningarna är sådant som någon tror.'),
  V('Vatten med stora barkbitar hälls i flaskan uppifrån. Var fastnar de flesta barkbitarna?', 'I lager A',
    [['I lager B','Vilket lager möter vattnet först? Kommer stora bitar förbi det?'],['I lager C','Hur många lager måste barken ta sig igenom för att komma dit?']],
    ['Vilket lager möter vattnet först?','Jämför barkbitarna med mellanrummen mellan stenarna i gruset.'],
    'Vattnet möter gruset först. Stora barkbitar kommer inte ner mellan stenarna, så de stannar där.', FILTER('grus','sand','papper')),
  V('Klassen har filtrerat vatten med jord. Nu ser det klart ut. Vad gör de med vattnet efteråt?', 'De häller ut det.',
    [['De smakar lite på det.','Kan man se allt som finns i vattnet? Vad kan finnas kvar?'],['De ger det till en hund.','Kan djur också bli sjuka av bakterier? Vad kan finnas kvar i vattnet?']],
    ['Vad kan finnas kvar fast vattnet är klart?','Man smakar aldrig på det man har undersökt i kemi.'],
    'Det kan finnas bakterier och lösta ämnen kvar som inte syns. Därför dricker ingen vattnet, varken människor eller djur.'),
  T('Små bitar av jord och sand i vatten har ett gemensamt namn. Vad kallas de? (Ordet börjar på p.)', 'partiklar', ['partikel','partiklarna'],
    [['prickar','De kan se ut som prickar. Vilket ord använder man i kemi?'],['pulver','Pulver är många torra korn. Vad kallas en enda liten bit i kemi?']],
    ['Vilket ord betyder ”pyttesmå bitar”?','Ordet liknar det engelska ordet ”part”, som betyder del.'],
    'De kallas partiklar. Ett filter stoppar partiklar som är större än hålen.', 'Vilket kemiord betyder en liten bit av något fast?'),
  N('En grupp häller 100 milliliter vatten i ett torrt filter. 80 milliliter rinner ner i glaset. Hur många milliliter vatten finns kvar i filtret?', 20,
    [[180,'Blir det mer vatten av att rinna genom ett filter? Hur mycket saknas i glaset?'],[80,'Så mycket kom ner i glaset. Hur mycket saknas?'],[100,'Så mycket hällde de i. Hur mycket av det kom ner?']],
    ['Vart tog resten av vattnet vägen?','Jämför hur mycket de hällde i med hur mycket som kom ut.'],
    '100 − 80 = 20. Det är 20 milliliter kvar, för sanden och pappret har blivit blöta.'),
  O('En grupp ska filtrera vatten tillsammans med sin lärare. Ordna stegen.', ['Gruppen jämför vattnet före och efter.','Gruppen lägger lagren i flaskan.','Vattnet droppar ner i glaset.','Smutsigt vatten hälls i flaskan.'], 'BDCA',
    ['Vad måste vara färdigt innan man kan hälla i vatten?','Man kan jämföra först när det finns vatten i glaset.'],
    'Först lagren (B), sedan vattnet (D). Det droppar ner (C), och då kan gruppen jämföra (A).', 'Vad måste finnas i flaskan, och vad måste finnas i glaset?'),
  V('Vatten rinner igenom sand, men små stenar i vattnet stannar ovanpå. Varför?', 'Stenarna är större än mellanrummen.',
    [['Stenarna väger mindre än vattnet.','Flyter stenar? Vad finns mellan sandkornen?'],['Stenarna löser sig i sanden.','Finns stenarna kvar? Vad finns mellan sandkornen?']],
    ['Hur stora är hålen mellan sandkornen?','Jämför stenarna med de små hålen som vattnet rinner igenom.'],
    'Mellan sandkornen finns små mellanrum. Vattnet får plats där, men inte stenarna.'),
  V('Tabellen visar vatten före och efter ett filter. Vad har filtret stoppat?', 'Bitarna i vattnet',
    [['All färg i vattnet','Vad står det om färgen efter filtret?'],['Lukten av jord','Vad står det om lukten efter filtret?']],
    ['På vilken rad är något helt borta?','Jämför de två kolumnerna, en rad i taget.'],
    'Före syntes många bitar, efter syns inga. Vattnet är fortfarande lite gult och luktar jord.',
    TABELL('Före och efter filtret', ['Iakttagelse','Före','Efter'], [['Färg','brunt','lite gult'],['Bitar','många','inga'],['Lukt','jord','jord']])),
  V('Det kan finnas bakterier i vatten som är helt klart. Varför ser vi dem inte?', 'De är för små för våra ögon.',
    [['De finns bara i brunt vatten.','Vad står det i frågan om klart vatten?'],['De ligger alltid på botten.','Skulle vi då se dem på botten? Hur stora är bakterier?']],
    ['Vad behöver man för att kunna titta på en bakterie?','Tänk på hur stora bakterier är.'],
    'Bakterier är så små att det behövs ett mikroskop. Därför kan klart vatten ändå göra någon sjuk.')
];

const R2 = [
  V('Efter försöket tittar en grupp i sitt filter. Löven ligger överst i gruset. Jordkornen sitter längre ner, i sanden. Vad visar det?', 'Lagren stoppar olika stora bitar.',
    [['Lagren stoppar precis samma bitar.','Var ligger löven, och var ligger jordkornen? Är det samma ställe?'],['Löven är mindre än jordkornen.','Hur stort är ett löv? Vilka bitar kom förbi gruset?']],
    ['Vilka bitar kom igenom gruset, och vilka gjorde det inte?','Jämför mellanrummen i grus och i sand.'],
    'Gruset har stora mellanrum och stoppar bara det som är stort. Jordkornen kom igenom gruset men fastnade i sanden, där mellanrummen är mindre.'),
  V('En grupp bygger filtret så här. Vattnet är fullt av löv och jord. Vad händer troligen?', 'Pappret täpps snart till.',
    [['Löven fastnar i gruset.','Vilket lager möter löven först? Hur ska de komma till gruset?'],['Vattnet rinner fortare.','Vad ligger överst efter en stund? Hur går det då för vattnet?']],
    ['Vad möter vattnet först i det här filtret?','Hålen i pappret är mycket små. Vad händer när alla bitar hamnar där?'],
    'Alla bitar hamnar på pappret överst. Då täpps hålen till, och vattnet rinner mycket långsamt.', FILTER('papper','sand','grus')),
  V('Läraren blandar jord och röd karamellfärg i vatten. Efter ett filterpapper är jorden borta, men vattnet är fortfarande rött. Vad visar det?', 'Färgen är löst och går igenom.',
    [['Färgen är partiklar som fastnar.','Var är färgen nu: i pappret eller i glaset?'],['Pappret har släppt igenom jorden.','Vad står det om jorden? Vad är det som kom igenom?']],
    ['Vad stannade i pappret, och vad kom igenom?','Tänk på skillnaden mellan partiklar och ämnen som har löst sig.'],
    'Jorden är partiklar och stannar. Färgen har löst sig i vattnet. Lösta ämnen följer med genom pappret.'),
  V('Tre grupper filtrerade lika mycket av samma smutsiga vatten, men med var sitt lager. Vilket lager stoppade flest korn?', 'Filterpapper',
    [['Grus','Vad visar stapeln: korn som stoppades eller korn som kom igenom?'],['Sand','Sanden stoppade många. Finns det ett lager som släppte igenom ännu färre?']],
    ['Vad betyder en lång stapel här?','Diagrammet visar korn som kom igenom. Vill man ha många eller få sådana?'],
    'Diagrammet visar korn som kom igenom. Filterpappret släppte igenom bara 5, så det stoppade flest.',
    STAPLAR('Korn som kom ner i glaset', 'antal korn', 40, 10, [['grus', 40], ['sand', 15], ['filterpapper', 5]])),
  O('Raderna visar ungefär hur stora mellanrummen är i olika lager. Ordna från störst till minst.', ['Sand: 0,2 mm','Små stenar: 8 mm','Filterpapper: 0,02 mm','Grus: 2 mm'], 'BDAC',
    ['Vilket lager släpper igenom de största bitarna?','Jämför 0,2 och 0,02. Vilket tal är störst?'],
    'Stenarna har 8 mm (B), gruset 2 mm (D), sanden 0,2 mm (A) och pappret 0,02 mm (C). Ju mindre mellanrum, desto mindre partiklar stoppas.', 'Titta på talen. Vilket är störst, och hur jämför du 0,2 med 0,02?'),
  V('En grupp vill veta om sand eller bomull ger klarast vatten. De bygger två filter. Vad måste vara lika i båda försöken?', 'Hur smutsigt vattnet är från början',
    [['Vilket ämne som ligger i filtret','Vad är det gruppen vill jämföra? Kan det då vara lika?'],['Hur klart vattnet är efteråt','Det är resultatet. Kan man bestämma det i förväg?']],
    ['Vad är det enda som gruppen vill ändra?','Fundera på vad som annars skulle kunna ge klarare vatten.'],
    'Är det ena vattnet smutsigare från början blir jämförelsen inte rättvis. Bara lagret ska vara olika.'),
  V('Vad gör UV-ljuset som sandlagret inte klarar säkert?', 'Det gör bakterier ofarliga.',
    [['Det stoppar löv och fiskar.','Vilket steg stoppar stora saker? Läs om vad ljuset gör.'],['Det gör vattnet klart.','När ser vattnet klart ut i texten: före eller efter ljuset?']],
    ['Hur ser vattnet ut redan efter sanden?','Leta efter meningen om UV-ljus. Handlar den om något som syns?'],
    'Efter sanden är vattnet klart, men det kan finnas bakterier kvar. UV-ljuset gör dem ofarliga.', VERK),
  V('Varför tar vattenverket prover, fast vattnet redan ser klart ut?', 'Något farligt kan finnas utan att synas.',
    [['Proverna gör vattnet klarare.','Ändrar ett prov vattnet? Vad kan man få veta av det?'],['Klart vatten är alltid farligt.','Är vattnet i kranen klart? Vad kan man få veta av ett prov?']],
    ['Vad kan finnas i vatten utan att vi ser det?','Tänk på vad ett prov kan visa som ögonen missar.'],
    'Bakterier och lösta ämnen syns inte. Ett prov visar om vattnet verkligen går att dricka.', VERK),
  V('En grupp skriver: ”Vattnet blev bra.” Vilken beskrivning säger mer om vad som hände?', 'Det var brunt och blev ljusgult.',
    [['Det blev mycket bättre än förut.','På vilket sätt blev det bättre? Vad kan en läsare se framför sig?'],['Det blev så som vi hade tänkt.','Vet en läsare vad gruppen hade tänkt? Vad såg de?']],
    ['Vad behöver någon som inte var där få veta?','Leta efter ord som beskriver hur något ser ut.'],
    'Färgen före och efter går att se och jämföra. ”Bra” och ”bättre” kan betyda olika för olika personer.')
];

const R3 = [
  V('Läs reklamen. Vad är fel i den?', 'Klart vatten kan ändå göra någon sjuk.',
    [['Ett filter kan aldrig göra vatten klarare.','Vad gör ett filter med partiklar? Vilken mening i reklamen går för långt?'],['Vatten i sjöar är alltid brunt och grumligt.','Finns det klara sjöar? Vilken mening i reklamen går för långt?']],
    ['Vilket ord i reklamen binder ihop de två påståendena?','Pröva påståendena var för sig. Följer det andra av det första?'],
    'Ett filter kan göra vatten klarare. Men bakterier och lösta ämnen syns inte. Därför räcker det inte att vattnet är klart.',
    TEXT('Reklam för en flaska med filter', '”Vårt filter stoppar smuts, så att vattnet blir alldeles klart. Därför kan du dricka ur vilken sjö som helst!”')),
  V('En klass filtrerar vatten med jord och tittar på det före och efter. Vilken fråga kan deras försök inte svara på?', 'Finns det bakterier i vattnet?',
    [['Blev vattnet klarare av filtret?','Går det att se skillnad på före och efter?'],['Fastnade det jord i filtret?','Kan man titta i filtret efteråt?']],
    ['Vad använder klassen för att undersöka vattnet?','Pröva varje fråga: Går svaret att se med bara ögonen?'],
    'Klassen tittar bara. Då ser de om vattnet är klarare och om jord har fastnat. Bakterier är för små för att synas.'),
  V('En grupp häller samma vatten genom sitt filter flera gånger. Vilken slutsats passar bäst till tabellen?', 'Den fjärde gången gjorde ingen skillnad.',
    [['Varje gång gjorde lika stor skillnad.','Hur mycket ändrades klarheten mellan varje rad?'],['Efter fyra gånger går vattnet att dricka.','Vad mäter tabellen? Säger den något om bakterier?']],
    ['Hur mycket ändras talet från en rad till nästa?','Jämför de två sista raderna. Fundera också på vad tabellen inte visar.'],
    'Klarheten gick från 4 till 6 till 7 och stannade på 7. Tabellen visar inte om vattnet går att dricka.',
    TABELL('Klarhet från 0 till 10, där 10 är helt klart', ['Gång','Klarhet'], [['1','4'],['2','6'],['3','7'],['4','7']])),
  N('Ett torrt filter väger 250 gram. Efter filtreringen väger det 290 gram. 25 gram av ökningen är vatten som sitter kvar. Resten är smuts. Hur många gram smuts har fastnat?', 15,
    [[40,'Så mycket ökade vikten. Hur mycket av det är vatten?'],[25,'Så mycket är vatten. Hur mycket är resten?'],[65,'Har du lagt ihop där du skulle ta bort?'],[265,'Vad har du räknat ut? Frågan gäller bara smutsen.']],
    ['Vad är det som gör att filtret väger mer efteråt?','Räkna först ut hur mycket tyngre filtret blev.'],
    '290 − 250 = 40 gram mer. Av det är 25 gram vatten. 40 − 25 = 15 gram smuts.'),
  V('Vattnet blev grumligare av ett filter med sand. Då häller gruppen rent kranvatten genom filtret, och även det blir brunt. Vad är den troligaste orsaken?', 'Sanden i filtret var smutsig.',
    [['Kranvattnet var smutsigt.','Hur såg kranvattnet ut före filtret? Vad mötte det på vägen?'],['Sand gör alltid vatten brunt.','Används sand i vattenverk? Vad kan ha funnits i just den här sanden?']],
    ['Var kommer det bruna ifrån, om vattnet var rent före?','Vad är det enda som kranvattnet har rört vid på vägen?'],
    'Kranvattnet var rent före filtret. Alltså kom det bruna från filtret. Sanden behövde sköljas först.'),
  V('En grupp har provat tre filter. Vattnet ska bli så klart som möjligt, men det får ta högst 10 minuter. Vilket filter passar bäst?', 'Sand',
    [['Grus','Det går fort. Finns det ett annat filter som också hinner men ger klarare vatten?'],['Sand och filterpapper','Det ger klarast vatten. Hur lång tid tar det?']],
    ['Vilka två krav ska filtret klara?','Stryk först det filter som tar för lång tid. Jämför sedan klarheten hos de andra.'],
    'Sand och filterpapper tar 25 minuter, och det är för länge. Av de två som hinner ger sanden klarast vatten, 6 mot 3.',
    TABELL('Tre filter. Klarhet 10 är helt klart vatten.', ['Filter','Klarhet','Tid'], [['grus','3','1 minut'],['sand','6','8 minuter'],['sand och filterpapper','9','25 minuter']])),
  O('Ordna meningarna så att resonemanget hänger ihop.', ['Men bakterier och lösta ämnen syns inte.','Därför vet vi inte om vattnet går att dricka.','Vi filtrerade brunt vatten genom sand.','Efteråt såg vattnet alldeles klart ut.'], 'CDAB',
    ['Vad gjorde gruppen, och vad såg de sedan?','Orden ”men” och ”därför” binder ihop. Vad måste stå före dem?'],
    'Först vad de gjorde (C) och såg (D). Sedan det som ögonen missar (A). Sist slutsatsen (B).', 'Vad syftar ”efteråt”, ”men” och ”därför” på?'),
  V('En grupp säger: ”Vårt filter kan rena allt vatten.” De har bara testat det med jord. Vad är problemet?', 'De vet inget om annan smuts.',
    [['Jord går inte att filtrera bort.','Är jord partiklar eller löst? Vad har gruppen inte testat?'],['Filter fungerar bara en enda gång.','Har gruppen undersökt det? Vad har de inte testat?']],
    ['Vad är det för skillnad på ”jord” och ”allt”?','Ge exempel på något annat som kan finnas i vatten.'],
    'Filtret klarade jord. Salt, bakterier och annat har de inte testat. En slutsats får inte säga mer än försöket visar.'),
  V('UV-ljus är ett ljus som vi inte ser. Det används i vattenverk. I ett vatten finns löv, jord och bakterier. Vilka två steg tar tillsammans hand om alla tre?', 'Fint filter och UV-ljus',
    [['Grovt galler och fint filter','Titta på raden för bakterier. Vilket steg klarar dem?'],['Grovt galler och UV-ljus','Titta på raden för jord. Klarar något av de två stegen den?']],
    ['Vilket steg är det enda som klarar bakterier?','Välj det steget först. Vad är kvar att ta hand om?'],
    'UV-ljuset gör bakterierna ofarliga. Det fina filtret stoppar både löv och jord. Ett vattenverk har ändå fler steg, för det kan också finnas lösta ämnen.',
    TABELL('Vad klarar stegen?', ['I vattnet','Grovt galler','Fint filter','UV-ljus'], [['löv','ja','ja','nej'],['jord','nej','ja','nej'],['bakterier','nej','nej','ja']]))
];

omrade({ arskurs:'5', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak5-rena-vatten', spar:1, uppgift:R1[1] },
    { del:'kemi-ak5-rena-vatten', spar:1, uppgift:R1[7] },
    { del:'kemi-ak5-rena-vatten', spar:2, uppgift:R2[3] },
    { del:'kemi-ak5-rena-vatten', spar:2, uppgift:R2[2] },
    { del:'kemi-ak5-rena-vatten', spar:3, uppgift:R3[1] },
    { del:'kemi-ak5-rena-vatten', spar:3, uppgift:R3[0] }
  ],
  delar:{
'kemi-ak5-rena-vatten': {
  titel:'Rena smutsigt vatten',
  forklaring:[
    'Att [[filtrera]] är att hälla vatten genom något med små hål. [[Partiklar|partikel]] som är större än hålen fastnar. Vattnet rinner igenom och blir klarare.',
    'Ett filter kan ha flera [[lager]], till exempel grus, sand och [[filterpapper]]. Ju mindre mellanrum ett lager har, desto mindre partiklar stoppar det.',
    'Man beskriver vattnet före och efter: färg, bitar och hur klart det är. Det kallas att [[iaktta]]. I en rättvis jämförelse är bara en sak olika. Försöket gör ni i klassrummet med läraren.',
    'Klart vatten är inte samma sak som [[drickbart]] vatten. [[Lösta ämnen|löst ämne]] och [[bakterier|bakterie]] kan finnas kvar, fast de inte syns. Smaka därför aldrig på vattnet. I ett [[vattenverk]] renas och kontrolleras vattnet i flera steg.'
  ],
  exempel:{ titel:'Exempel: Filtret i ett akvarium', steg:[
    'Vattnet i ett akvarium är grumligt. Små bitar av fiskmat svävar omkring.',
    'En pump trycker vattnet genom en tvättsvamp. Den är filtret.',
    'Bitarna är större än hålen i svampen, så de fastnar.',
    'Efteråt är vattnet klarare. Svampen har blivit brun.',
    'Svampen sköljs ibland. Annars täpps hålen till, och vattnet rinner sämre.'] },
  ord:{
    'filtrera':'Att hälla något genom ett filter, så att partiklar fastnar.',
    'partikel':'En liten bit av något fast, till exempel jord eller sand.',
    'lager':'Något som ligger ovanpå något annat, som pålägg på en smörgås.',
    'filterpapper':'Papper med mycket små hål, som ett kaffefilter.',
    'iaktta':'Att titta noga och beskriva det man ser. Det man ser kallas en iakttagelse.',
    'drickbart':'Går att dricka utan att man blir sjuk.',
    'löst ämne':'Ett ämne som har blandat sig så fint med vattnet att det går igenom ett filter, till exempel salt.',
    'bakterie':'En mycket liten levande varelse. Några sorter kan göra oss sjuka.',
    'vattenverk':'En plats där vatten renas och kontrolleras, så att det går att dricka.'
  },
  antal:8,
  spar:{ 1:R1, 2:R2, 3:R3 },
  skriv:{
    uppgift:'En klass har filtrerat brunt vatten genom grus, sand och filterpapper. Efteråt ser vattnet klart ut. Liam säger: ”Nu är det rent, så nu kan man dricka det.”\n\nSkriv 4–7 meningar till Liam. Förklara vad filtret har gjort, och varför man ändå inte ska dricka vattnet.',
    checklista:['Jag har skrivit vad som fastnade i filtret.','Jag har skrivit minst en sak som kan finnas kvar i vattnet.','Jag har förklarat varför det inte räcker att vattnet är klart.','Jag har skrivit 4–7 meningar.'],
    exempel:'Filtret har stoppat …',
    modell:{
      1:'Filtret har stoppat jord och sand. Därför ser vattnet klart ut. Men det kan finnas bakterier kvar. De är så små att vi inte ser dem. Drick inte vattnet, för du kan bli sjuk.',
      2:'Filtret har stoppat partiklarna, till exempel jord och sand. De var större än hålen i filtret. Därför blev vattnet klarare. Men bakterier och lösta ämnen är mycket mindre, så de kan ha följt med igenom. Vi kan inte se dem. Därför räcker det inte att vattnet är klart, för man kan bli sjuk av att dricka det.',
      3:'Du har rätt i att vattnet har blivit klarare. Partiklarna fastnade, eftersom de var större än mellanrummen i gruset, sanden och pappret. Men försöket visar bara det vi kan se. Bakterier och lösta ämnen är så små att de kan följa med vattnet igenom. I ett vattenverk gör man bakterierna ofarliga och kontrollerar vattnet med prover. Det har vi inte gjort. Därför kan vi säga att vattnet är klart, men inte att det är drickbart.'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
