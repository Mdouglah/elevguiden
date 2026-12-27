/* ==========================================================
   ELEVGUIDEN – SPANSKA ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall (spanska åk 6) === */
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
/* Lästext, numrerade meningar och tabell. Lägg som sista argument: V(…, TEXT('Rubrik', 'stycke 1', 'stycke 2')).
   Text och tabell tillsammans: { figure: TEXT(…).figure + TABELL(…).figure } */
const TEXT = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken) });
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });

const DEL = 'spanska-ak6-presentera';

const A1 = [
  V('En ny elev kommer fram till Hugo och säger: ”¡Hola! ¿Cómo te llamas?” Vad vill eleven veta?', 'Vad Hugo heter',
    [['Hur Hugo mår','”Cómo” betyder ofta ”hur”. Men vad handlar ”te llamas” om?'],['Var Hugo bor','Då frågar man med ”¿Dónde …?”. Vilket ord börjar frågan med här?']],
    ['Vad brukar man fråga när man träffar någon ny?','Jämför ”te llamas” med ”me llamo”. Vad berättar man när man säger ”me llamo”?'],
    '”¿Cómo te llamas?” betyder ”Vad heter du?”. Ordagrant är det ungefär ”Hur kallar du dig?”.'),
  E('Vad passar i luckan?', 'Me llamo',
    [['Soy de','”Soy de” betyder ”jag kommer från”. Är Noa ett land eller ett namn?'],['Tengo','”Tengo” betyder ”jag har”. Vad är det frågan gäller?']],
    ['Vad gäller frågan: ett namn, en ålder eller en plats?','”Llamas” i frågan och ordet i svaret hör ihop. De liknar varandra.'],
    '”Me llamo Noa” betyder ”Jag heter Noa”.', ESP(null, '—¿Cómo te llamas?', '—___ Noa.')),
  V('Hur gammal är Iker?', '10 år',
    [['2 år','2 heter ”dos”. Vilket tal hör du före ”años”?'],['12 år','12 heter ”doce”. Hur slutar talet som du hör?']],
    ['Vilket tal kommer före ordet ”años”?','”Años” betyder år. Räkna på spanska: … ocho, nueve. Vad kommer sedan?'],
    '”Tengo diez años” betyder ”Jag är tio år”.', HOR('¡Hola! Me llamo Iker. Tengo diez años.')),
  E('Träningen är slut och du går hem. Vad säger du till laget?', '¡Hasta luego!',
    [['¡Buenos días!','Så hälsar man på morgonen. Kommer du eller går du?'],['¡Encantado!','Så säger en pojke när han träffar någon för första gången. Är laget nytt för dig?']],
    ['Ska du hälsa eller säga hejdå?','Ett av svaren betyder ungefär ”vi ses”.'],
    '”¡Hasta luego!” betyder ”vi ses” och säger man när man går.'),
  S('Rosa bor i Lima. Vilket ord saknas? Det betyder ”jag bor”.', 'Vivo', ['yo vivo'],
    [['vive','Så säger man om någon annan: ”Rosa vive en Lima.” Vem är det som berättar här?'],['vives','Så säger man till en kompis: du bor. Vem är det som berättar här?'],['vivir','Det betyder ”att bo”. Vilken ändelse visar att det är ”jag”?'],['soy','Det betyder ”jag är”. Vad heter ”jag bor”?']],
    ['Vem är det som talar i texten?','Ordet börjar på v. När man berättar om sig själv slutar många verb på -o, till exempel ”me llamo”.'],
    '”Vivo en Lima” betyder ”Jag bor i Lima”. Lima är huvudstad i Peru.', 'Ordet börjar på v och slutar på -o. Vad heter ”jag bor”?',
    ESP(null, '¡Hola! Me llamo Rosa.', '___ en Lima.')),
  V('Vad vill Carmen att du ska berätta?', 'Vad du heter',
    [['Hur du mår','Då hade Carmen frågat ”¿Qué tal?”. Vad har Carmen precis berättat om sig själv?'],['Var du bor','Säger Carmen något om en plats? Vad handlar meningen före frågan om?']],
    ['Vad berättar Carmen om sig själv?','”¿Y tú?” betyder ”Och du?”. Då ska du svara på samma sak.'],
    'Carmen säger sitt namn och frågar ”¿Y tú?”, alltså ”Och du?”. Då säger du vad du heter.', HOR('¡Buenos días! Me llamo Carmen. ¿Y tú?')),
  S('Marta går hem från skolan. Vilket ord saknas? Det betyder ”hejdå” och börjar på a.', 'Adiós', [],
    [['hola','Så säger man när man träffas. Kommer Marta eller går Marta?'],['adio','Du är nära! Vilken bokstav slutar ordet på?'],['a dios','Du är nära! Ska det vara ett ord eller två?']],
    ['Vad säger man när man går?','Ordet har fem bokstäver och slutar på s.'],
    '”¡Adiós!” betyder ”hejdå”. ”Voy a casa” betyder ”jag går hem”.', 'Ordet har fem bokstäver och börjar på a. Vad säger man när man går?',
    ESP(null, 'Marta: Voy a casa. ¡___, Hugo!')),
  L('Ordna samtalet.', ['—Me llamo Samuel. ¿Y tú?', '—¡Hola! ¿Cómo te llamas?', '—Yo me llamo Julia.'], 'BAC',
    ['Hur börjar ett samtal?','”¿Y tú?” betyder ”och du?”. Vilken replik svarar på det?'],
    'Först hälsar någon och frågar (B). Samuel svarar och frågar tillbaka (A). Sist svarar Julia (C).', 'Vilken replik har en hälsning? Vilken replik svarar på ”¿Y tú?”'),
  E('Vilken fråga är rätt skriven?', '¿Y tú?',
    [['Y tú?','Slutet stämmer. Vad skriver man också i början av en spansk fråga?'],['¡Y tú!','De tecknen används när man ropar eller blir förvånad. Vilka tecken har en fråga?']],
    ['Hur ser man i början av en spansk mening att det är en fråga?','En fråga har ett tecken först och ett sist. Det första är upp och ner.'],
    'På spanska börjar en fråga med ¿ och slutar med ?.')
];

const A2 = [
  E('Diego får frågan ”¿De dónde eres?”. Vilket svar passar?', 'Soy de Guatemala.',
    [['Me llamo Diego.','Det svarar på vad man heter. Vad betyder ”dónde”?'],['Estoy bien, gracias.','Det svarar på hur man mår. Gäller frågan en plats eller hur någon mår?']],
    ['Vad betyder ”dónde”?','”¿Dónde?” betyder var. ”¿De dónde?” betyder varifrån.'],
    '”¿De dónde eres?” betyder ”Varifrån kommer du?”. ”Soy de …” betyder ”Jag kommer från …”.'),
  S('Vilket ord saknas? Ordagrant betyder det ”jag har”.', 'Tengo', ['yo tengo'],
    [['soy','”Soy” betyder ”jag är”, och så säger man på svenska. Men på spanska har man sina år. Vad heter ”jag har”?'],['estoy','”Estoy” betyder också ”jag är”. På spanska har man sina år. Vad heter ”jag har”?'],['tienes','Det betyder ”du har”. Vem är det som svarar?'],['tiene','Så säger man om någon annan. Vem är det som svarar?'],['tenir','Du är nära! Ordet slutar på -o när det är ”jag”. Hur blir det då?']],
    ['Vilket verb finns i frågan?','”Tienes” betyder ”du har”. Formen för ”jag” börjar också på t men slutar på -o.'],
    '”Tengo trece años” betyder ”Jag är tretton år”. På spanska har man sina år.', 'Titta på verbet i frågan. Vilken form av det hör ihop med ”jag”?',
    ESP(null, '—¿Cuántos años tienes?', '—___ trece años.')),
  V('Var bor Nerea nu?', 'I Madrid',
    [['I Bolivia','Nerea säger ”soy de Bolivia”. Betyder det att Nerea bor där, eller kommer därifrån?'],['I Lima','Nämns den staden? Vad säger Nerea efter ”vivo en”?']],
    ['Vilket ord betyder ”jag bor”?','”Pero” betyder ”men”. Lyssna på det som kommer efter.'],
    '”Soy de Bolivia, pero vivo en Madrid” betyder ”Jag kommer från Bolivia, men jag bor i Madrid”.', HOR('¡Hola! Soy Nerea. Soy de Bolivia, pero vivo en Madrid.')),
  V('I Spanien och många andra länder väljer man ord efter vem man pratar med. Till vem passar ”¿Cómo está usted?” bäst?', 'En okänd vuxen',
    [['En klasskompis','Till en kompis säger många ”¿Cómo estás?”. Vad visar ordet ”usted”?'],['En yngre kusin','Till någon man känner väl säger många ”¿Cómo estás?”. Vad visar ordet ”usted”?']],
    ['Låter ”usted” vardagligt eller artigt?','”Tú” och ”usted” betyder båda ”du”. ”Usted” visar artighet.'],
    '”Usted” är ett artigt ”du”. Många använder det till vuxna som de inte känner. I några länder, till exempel Colombia, säger en del ”usted” också till vänner.'),
  E('Víctor och Lola träffas för första gången. Víctor är en pojke och säger ”Encantado”. Lola är en flicka. Vad svarar Lola?', 'Encantada.',
    [['Encantado.','Ordet följer den som talar, inte den man talar med. Vem är det som talar här?'],['Hasta luego.','Så säger man när man går. Har de inte precis träffats?']],
    ['Vem är det som talar, Lola eller Víctor?','Ändelsen följer den som säger ordet: -o eller -a.'],
    'Lola talar om sig själv och är en flicka. Därför slutar ordet på -a.'),
  E('Carlos berättar vad han heter. Vilken mening är rätt?', 'Me llamo Carlos.',
    [['Yo llamo Carlos.','”Yo” betyder ”jag”. Men vilket litet ord behövs före ”llamo” när man säger sitt namn?'],['Me llama Carlos.','Det betyder att någon som heter Carlos ringer. Vilken ändelse har verbet när man talar om sig själv?']],
    ['Vilken ändelse har verbet när det är ”jag”?','Två saker ska stämma: det lilla ordet först och ändelsen på verbet.'],
    'Man säger ”me llamo”. ”Me” behövs, och -o visar att det är ”jag”.'),
  E('Vad passar att svara?', 'Bien, gracias.',
    [['Soy Martín.','Det svarar på vad man heter. Gäller ”¿Qué tal?” ditt namn?'],['Hasta mañana.','Det betyder ”vi ses i morgon”. Är samtalet slut?']],
    ['Vad vill personen veta med ”¿Qué tal?”','”¿Qué tal?” betyder ungefär ”hur är läget?”.'],
    '”¿Qué tal?” betyder ”hur är läget?”. ”Bien, gracias” betyder ”bra, tack”.', HOR('¡Buenas tardes! ¿Qué tal?')),
  S('Vilken fråga saknas? Skriv tre ord. Det första är ”Cómo”.', '¿Cómo te llamas?', ['¿Cómo te llamás?', '¿Cómo se llama?', '¿Cómo te llamas tú?'],
    [['cómo me llamo','Då frågar man vad man själv heter. Vilka ord hör ihop med ”du”?'],['cómo te llamo','Du är nära! Vilken ändelse har verbet när det är ”du”?'],['cómo te llama','Du är nära! Vilken bokstav saknas i slutet när det är ”du”?'],['cómo estás','Då frågar man hur någon mår. Vad berättar Andrea i svaret?'],['cómo estás tú','Då frågar man hur någon mår. Vad berättar Andrea i svaret?']],
    ['Vad berättar Andrea i svaret?','I svaret står ”me llamo”. När man pratar med ”du” byts både ”me” och ändelsen på verbet.'],
    '”Me llamo …” svarar på ”¿Cómo te llamas?”. ”Me” hör ihop med ”jag” och ”te” med ”du”.', 'Titta på svaret ”me llamo”. Hur ändras de två orden när man säger det till ”du”?',
    ESP(null, '—¡Hola! ¿___?', '—Me llamo Andrea. ¿Y tú?')),
  V('Vad vill Elena veta om den som läser?', 'Varifrån läsaren kommer',
    [['Vad läsaren heter','Då hade Elena frågat med ”te llamas”. Vad betyder ”¿De dónde …?”'],['Hur gammal läsaren är','Då hade ordet ”años” funnits med. Vad betyder ”¿De dónde …?”']],
    ['Var i texten finns det en fråga?','”Soy de …” och ”¿De dónde …?” hör ihop. Vad berättar Elena med ”soy de”?'],
    'Elena frågar ”¿De dónde eres?”, alltså ”Varifrån kommer du?”. I Ekvatorialguinea i Afrika är spanska ett av de officiella språken.',
    ESP('Un mensaje', '¡Hola! Me llamo Elena Nsue. Soy de Malabo, en Guinea Ecuatorial. Vivo en Zaragoza con mi abuela. ¿Y tú? ¿De dónde eres?'))
];

const A3 = [
  E('En klass i Spanien får en ny vikarie, en äldre person. En elev vill vara artig och fråga vad vikarien heter. Vilken fråga passar bäst?', '¿Cómo se llama usted?',
    [['¿Cómo te llamas, amigo?','Frågan handlar om namnet. Men passar ”te” och ”amigo” till en vuxen man inte känner?'],['¿Cómo está usted?','Tonen är artig. Men handlar ”está” om namnet eller om hur man mår?']],
    ['Två saker ska stämma: vad man frågar om och tonen. Vilket ord är artigt?','”Te llamas” hör ihop med ”tú”. Hur slutar verbet när man säger ”usted”?'],
    'Med ”usted” blir det ”¿Cómo se llama usted?”. Till en kompis säger man ”¿Cómo te llamas?”.'),
  S('Någon har frågat en vuxen: ”¿Dónde vive usted?” Ställ samma fråga till en kompis. Skriv två ord.', '¿Dónde vives?', ['¿Dónde vives tú?', '¿Dónde vivís?', '¿Tú dónde vives?'],
    [['dónde vive','Så säger man till ”usted”. Vilken bokstav slutar verbet på när det är ”tú”?'],['dónde vivo','Då frågar man var man själv bor. Vilken ändelse hör ihop med ”tú”?'],['dónde vive tú','Du är nära! Vilken bokstav slutar verbet på när det är ”tú”?']],
    ['Vilket ord visar att den första frågan är artig?','Jämför: ”¿Cómo está usted?” och ”¿Cómo estás tú?”. Vad händer med verbet?'],
    'Med ”tú” slutar verbet på -s: ”¿Dónde vives?”. I till exempel Argentina säger många ”¿Dónde vivís?”.', 'Behåll ”¿Dónde …?”. Vilken ändelse får verbet när man pratar med ”tú”?'),
  V('Vem är det som talar?', 'Irene',
    [['Mario','Åldern stämmer. Men vilket land kommer efter ”soy de”?'],['Olga','Landet och staden stämmer. Vilket tal kommer före ”años”?']],
    ['Vilka tre saker berättar personen?','”Soy de” säger varifrån man kommer och ”vivo en” var man bor. Jämför med korten.'],
    'Personen är 11 år (”once”), kommer från Chile och bor i Barcelona. Det är bara Irene som stämmer på allt.',
    { ...TEXT('Tre elever', 'Irene: 11 år, från Chile, bor i Barcelona', 'Mario: 11 år, från Spanien, bor i Santiago de Chile', 'Olga: 12 år, från Chile, bor i Barcelona'), ...HOR('¡Hola! Tengo once años. Soy de Chile, pero vivo en Barcelona.') }),
  V('Rubén har skrivit ett meddelande. Något är fel. Vad behöver ändras?', 'Verbet före namnet',
    [['Verbet före åldern','På spanska har man sina år. Stämmer inte ”tengo” där?'],['Ordet före staden','”En” betyder ”i”. Passar det inte före en stad?']],
    ['Vad betyder varje mening, ord för ord?','”Tengo” betyder ”jag har”. I vilken mening blir det konstigt?'],
    '”Tengo Rubén” betyder ”Jag har Rubén”. Det ska vara ”Me llamo Rubén” eller ”Soy Rubén”.', ESP(null, '¡Hola! Tengo Rubén. Tengo doce años. Vivo en Murcia.')),
  E('Vilket meddelande har rätt tecken?', '¡Hola, Abril! ¿Qué tal?',
    [['¿Hola, Abril? ¡Qué tal!','Vilken del är en hälsning och vilken del är en fråga? Vilka tecken hör till en fråga?'],['Hola, Abril! Qué tal?','Tecknen i slutet stämmer. Vad behövs också i början på spanska?']],
    ['Vilken del är ett utrop och vilken är en fråga?','Tecknet först är samma som tecknet sist, men upp och ner.'],
    'Utropet har ¡ … ! och frågan har ¿ … ?. På spanska skrivs tecknet både först och sist.'),
  E('I Argentina och flera andra länder säger många ”vos” i stället för ”tú”. Någon frågar dig: ”¿Cómo te llamás?” Vad passar att svara?', 'Me llamo Tomás.',
    [['Te llamás Tomás.','Då säger du vad den andra personen heter. Vilket litet ord hör ihop med ”jag”?'],['Me llamás Tomás.','Början stämmer. Men vilken ändelse har verbet när det är ”jag”?']],
    ['Vad betyder frågan, även om den låter lite annorlunda?','Frågan har en annan form av ”du”, men ”jag” säger man på samma sätt som i Spanien.'],
    '”¿Cómo te llamás?” och ”¿Cómo te llamas?” betyder samma sak. Svaret är ”Me llamo …” i alla länder.'),
  L('Ordna samtalet.', ['—Once. ¿Y tú?', '—¡Buenos días! Me llamo Gael.', '—Yo tengo doce.', '—Hola, Gael. Soy Inma. ¿Cuántos años tienes?'], 'BDAC',
    ['Vem talar först? Vem kan ett namn redan i sin hälsning?','Inma säger ”Hola, Gael”. Då måste Gael ha sagt sitt namn innan. Vilka repliker handlar om ålder?'],
    'Gael hälsar (B). Inma hälsar tillbaka och frågar om åldern (D). Gael svarar ”once” och frågar tillbaka (A). Inma svarar (C).', 'Inma använder namnet Gael. Vad måste ha hänt innan? Vilken replik svarar på ”¿Y tú?”'),
  E('Vilket svar håller samma artiga ton?', 'Muy bien, gracias. ¿Y usted?',
    [['Muy bien, gracias, ¿y tú qué tal?','Orden är vänliga. Men vilket ord för ”du” använder señora Vidal?'],['Buenas tardes. Me llamo Omar.','Det är artigt. Men svarar det på hur du mår?']],
    ['Vilket ord för ”du” hör du i frågan?','Svara på hur du mår och ställ samma fråga tillbaka med samma ord för ”du”.'],
    'Señora Vidal säger ”usted”. Då är det artigt att svara med ”¿Y usted?”.', HOR('Buenas tardes, soy la señora Vidal. ¿Cómo está usted?')),
  E('Mönstret är ”me llamo – te llamas – se llama”. Vera berättar om sin kusin. Vad passar i luckan?', 'se llama',
    [['me llamo','Då berättar Vera om sig själv. Vem handlar meningen om?'],['te llamas','Så säger man till den man pratar med. Pratar Vera med kusinen eller om kusinen?']],
    ['Vem handlar meningen om: jag, du eller någon annan?','”Me” hör ihop med ”jag” och ”te” med ”du”. Vilket ord är kvar?'],
    '”Mi prima se llama Alma” betyder ”Min kusin heter Alma”. ”Se llama” används om någon annan.', ESP(null, 'Mi prima ___ Alma. Vive en Santo Domingo.'))
];

omrade({
  arskurs:6, amne:'spanska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[4] },
    { del:DEL, spar:3, uppgift:A3[2] },
    { del:DEL, spar:3, uppgift:A3[0] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: ¡Hola! Me llamo …',
  forklaring:[
    'På spanska hälsar man med ”¡Hola!”. Sitt namn säger man med [[me llamo]]: ”Me llamo Inés.” Vill man veta vad någon heter frågar man ”¿Cómo te llamas?”.',
    'Åldern säger man med [[tengo]] och [[años]]: ”Tengo nueve años.” Ordagrant betyder det ”jag har nio år”. ”[[Vivo en|vivo en]] Quito” betyder ”jag bor i Quito”, och ”[[soy de]] Cuba” betyder ”jag kommer från Kuba”.',
    'Det finns två ord för ”du”. Till en kompis säger man oftast [[tú]]. Till en vuxen man inte känner säger många [[usted]]. När man går säger man ”¡Adiós!” eller [[hasta luego]].',
    'Frågor börjar med ¿ och utrop med ¡. Tecknen i slutet är desamma som på svenska.'
  ],
  exempel:{ titel:'Exempel: Så presenterar sig en påhittad person', steg:[
    'Hälsa: ”¡Hola!”',
    'Säg namnet: ”Me llamo Elvira.”',
    'Säg åldern med verbet ”har”: ”Tengo ocho años.”',
    'Säg var personen bor: ”Vivo en Bogotá.”',
    'Fråga tillbaka: ”¿Y tú?” Det betyder ”och du?”.'
  ] },
  ord:{
    'me llamo':'jag heter',
    'tengo':'jag har. Används också när man säger sin ålder.',
    'años':'år. Ett år heter ”un año”.',
    'vivo en':'jag bor i',
    'soy de':'jag kommer från',
    'tú':'du, till en kompis eller någon man känner',
    'usted':'du, på ett artigt sätt',
    'hasta luego':'vi ses, hejdå',
    'encantado, encantada':'trevligt att träffas. En pojke säger ”encantado” och en flicka ”encantada”.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'es',
    uppgift:'Hitta på en person som vill lära känna någon i ett annat land. Skriv personens hälsning på spanska med 3–5 meningar. Allt ska vara påhittat: namn, ålder och stad.',
    checklista:['Har du skrivit 3–5 meningar?','Börjar texten med en hälsning?','Står det vad personen heter och hur gammal personen är?','Slutar texten med en fråga eller ett hejdå?'],
    exempel:'¡Hola! Me llamo Nube. Tengo …',
    modell:{
      1:'¡Hola! Me llamo Leire. Tengo diez años. Vivo en Cuenca. ¡Adiós!',
      2:'¡Buenos días! Me llamo Ramiro. Tengo doce años y vivo en Asunción. ¿Y tú? ¡Hasta luego!',
      3:'Buenas tardes, señora Luna. Encantada. Me llamo Jimena y tengo once años. Soy de Panamá, pero vivo en Gijón. ¿De dónde es usted?'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception (spanska åk 6) === */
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
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });

const DEL = 'spanska-ak6-siffror';

const A1 = [
  V('Vilket nummer har tröjan?', '7',
    [['6','6 heter ”seis”. Vilka bokstäver finns i mitten av ordet du hör?'],['17','17 är ett längre ord som börjar på ”dieci”. Hör du den början?']],
    ['Vilket ord kommer efter ”número”?','Räkna på spanska från fem: cinco, seis … Vad kommer sedan?'],
    '”Siete” är 7. ”La camiseta” betyder tröjan.', HOR('Mi camiseta es la número siete.')),
  S('Vilket tal kommer sedan? Skriv det med ett spanskt ord.', 'nueve', [],
    [['nuevo','Du är nära! ”Nuevo” betyder ”ny”. Vilken bokstav slutar talet på?'],['9','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['nove','Du är nära! På spanska har ordet ”ue” i mitten, som i ”bueno”. Hur blir det då?'],['diez','Ett tal kommer emellan. Hur många är ett mer än ”ocho”?']],
    ['Med hur mycket ökar talen varje gång?','Ordet har fem bokstäver och börjar på nu-.'],
    'Talen är 6, 7, 8 och 9. 9 heter ”nueve”.', 'Räkna med siffror först: 6, 7, 8 … Vad heter nästa tal på spanska?', ESP(null, 'seis, siete, ocho, ___')),
  V('Vera är i en simhall i Santiago de Chile. På nyckeln står det ”casillero once”. Vilket skåp har Vera?', '11',
    [['1','1 heter ”uno”. Hur slutar ordet på nyckeln?'],['12','12 heter ”doce”. Vilken bokstav börjar ordet på nyckeln med?']],
    ['Är talet större eller mindre än tio?','Ordet slutar på -ce. Det gör flera tal som kommer direkt efter ”diez”.'],
    '”Once” är 11. Från 11 till 15 slutar talen på -ce.'),
  E('Någon bokstaverar sitt namn. Vad heter personen?', 'Hugo',
    [['Jugo','J heter ”jota”. Vad heter den första bokstaven som du hör?'],['Ugo','Det låter likadant. Men vilken bokstav säger personen före ”u”?']],
    ['Vad heter den första bokstaven?','”Hache” är namnet på en bokstav som inte hörs när man läser ordet.'],
    '”Hache” är h. Bokstaven hörs inte när man säger namnet, men den ska skrivas.', HOR('Se escribe así: hache, u, ge, o.')),
  N('Vad blir det tillsammans? Skriv svaret med siffror.', 14,
    [[15,'”Cinco” är 5. Vilket tal står efter plustecknet?'],[13,'”Tres” är 3. Vilket tal står efter plustecknet?'],[40,'”Diez” är 10. Vad blir 10 och lite till?']],
    ['Vilka två tal ska du lägga ihop?','Skriv först de två orden med siffror. ”Diez” är 10.'],
    '”Diez” är 10 och ”cuatro” är 4. 10 + 4 = 14, som heter ”catorce”.', ESP(null, 'diez + cuatro')),
  E('Någon säger ett namn och du vill skriva det rätt. Vad frågar du?', '¿Cómo se escribe?',
    [['¿Cómo te llamas?','Då får du höra namnet en gång till. Men vad vill du veta om bokstäverna?'],['¿Cuántos años tienes?','Då får du veta personens ålder. Vilket svar handlar om att skriva?']],
    ['Vilket spanskt ord liknar ordet ”skriva”?','”Escribir” betyder ”skriva”. Leta efter ett ord som börjar likadant.'],
    '”¿Cómo se escribe?” betyder ”Hur skrivs det?”.'),
  S('Rymdraketen startar när nedräkningen är klar. Vilket tal är det sista? Skriv det med ett spanskt ord.', 'cero', [],
    [['0','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['zero','Du är nära! På spanska börjar ordet med en annan bokstav. Vilken?'],['sero','Du är nära! Ljudet stämmer. Vilken annan bokstav kan låta så på spanska?'],['nada','Det betyder ”ingenting”. Vad heter talet efter ”uno” när man räknar neråt?']],
    ['Åt vilket håll räknar man här?','Talet är ett mindre än ”uno”. Ordet börjar på c.'],
    'Nedräkningen är 3, 2, 1, 0. 0 heter ”cero”.', 'Man räknar neråt. Vad heter talet som är ett mindre än ”uno”?', ESP(null, 'tres, dos, uno, ___')),
  E('Bokstaven ”eñe” är en egen bokstav på spanska. Vilket ord har den?', 'mañana',
    [['semana','Där finns ett vanligt n, som heter ”ene”. Vad skiljer de två bokstäverna åt?'],['enero','Där finns ett vanligt n, som heter ”ene”. Vad skiljer de två bokstäverna åt?']],
    ['Hur ser bokstaven ut?','Den liknar ett n, men har ett litet tecken ovanför.'],
    'Ñ heter ”eñe”. ”Mañana” betyder ”i morgon” eller ”morgon”.'),
  V('Du får koden till en dörr. Vad trycker du?', '1 4 8',
    [['1 5 8','5 heter ”cinco”. Vilket tal hör du i mitten?'],['1 4 7','7 heter ”siete”. Vilket tal hör du sist?']],
    ['Hur många siffror hör du?','Ta en siffra i taget. Den första är ”uno”.'],
    '”Uno, cuatro, ocho” är 1, 4, 8. ”La clave” betyder koden.', HOR('La clave de la puerta es: uno, cuatro, ocho.'))
];

const A2 = [
  V('Vilken buss går till museet?', '17',
    [['7','”Siete” är bara sista delen. Vad hör du före ”siete”?'],['16','Början stämmer. Vilket tal hör du efter ”dieci”?']],
    ['Vilket ord kommer efter ”número”?','Dela talet i två delar: ”dieci” och ett tal till.'],
    '”Diecisiete” är ”dieci” (10) och ”siete” (7). Det blir 17.', HOR('El autobús número diecisiete va al museo.')),
  S('Vilket tal kommer sedan? Skriv det med ett spanskt ord.', 'dieciséis', [],
    [['diez y seis','Så skrev man förr. I dag skrivs talet i ett enda ord. Hur ändras ”diez” då?'],['16','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['seis','Det är 6. Vad ska stå framför för att det ska bli tio mer?'],['diezseis','Du är nära! Hur ändras ”diez” när det sitter ihop med ett annat tal?'],['diecisiete','Det är ett för mycket. Vilket tal kommer direkt efter ”quince”?'],['diecisies','Du är nära! I vilken ordning står bokstäverna i ordet för 6?']],
    ['Vilket tal är ”quince” med siffror?','Nästa tal byggs av ”dieci” och ordet för 6, i ett enda ord.'],
    'Talen är 13, 14, 15 och 16. 16 heter ”dieciséis”, alltså 10 + 6.', 'Skriv talen med siffror. Hur bygger man talet efter 15 på spanska?', ESP(null, 'trece, catorce, quince, ___')),
  V('När någon säger sitt namn frågar man ibland ”¿Con be o con uve?”. Varför behövs frågan?', 'B och v låter likadant',
    [['B och v ser likadana ut','Man lyssnar på namnet, man läser det inte. Vad är det då som är likadant?'],['V finns inte på spanska','V heter ”uve”. Skulle bokstaven ha ett namn om den inte fanns?']],
    ['Hör man eller ser man namnet när man frågar?','”Con be” betyder ”med b” och ”con uve” betyder ”med v”.'],
    'B och v uttalas likadant på spanska. Därför måste man fråga vilken bokstav det är.'),
  E('Vilket efternamn bokstaverar personen?', 'Vega',
    [['Bega','B heter ”be”. Vad heter den första bokstaven som du hör?'],['Veja','J heter ”jota”. Vad heter den tredje bokstaven som du hör?']],
    ['Vad heter den första bokstaven: ”be” eller något annat?','”Uve” och ”ge” är två bokstäver som man ofta blandar ihop med andra.'],
    '”Uve, e, ge, a” är V, E, G, A.', HOR('Mi apellido se escribe así: uve, e, ge, a.')),
  N('Hur många saker ligger på bordet? Skriv svaret med siffror.', 13,
    [[14,'”Cinco” är 5. Räknade du med 6?'],[12,'Titta på det första talet igen. Är ”ocho” 7 eller 8?'],[3,'Ska talen läggas ihop, eller ska det ena dras bort?']],
    ['Vilka två tal finns i meningen?','”Y” betyder ”och”. Då ska talen läggas ihop.'],
    '”Ocho” är 8 och ”cinco” är 5. 8 + 5 = 13. ”Lápices” är blyertspennor och ”bolígrafos” är bläckpennor.', ESP(null, 'En la mesa hay ocho lápices y cinco bolígrafos.')),
  E('Bokstaven ”hache” syns men hörs inte när man läser ett ord. I vilket ord finns den?', 'ahora',
    [['agua','Titta på varje bokstav. Vad heter bokstaven efter a?'],['jamón','Den första bokstaven heter ”jota”, och den hörs. Vilken bokstav är tyst?']],
    ['Vilken bokstav är tyst på spanska?','Samma bokstav står först i ”hola”.'],
    '”Hache” är h. ”Ahora” betyder ”nu” och låter ungefär som ”aåra”.'),
  S('Hur många månader har ett år? Skriv talet med ett spanskt ord.', 'doce', [],
    [['12','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['dos','Det är 2. Vilken ändelse har talen strax efter tio?'],['dose','Du är nära! Vilken bokstav står före det sista e:et?'],['once','Det är 11. Vad heter nästa tal?']],
    ['Hur många månader är det från januari till december?','Ordet börjar på d och har samma ändelse som ”once” och ”trece”.'],
    'Ett år har 12 månader: ”Un año tiene doce meses.”', 'Skriv talet med siffror först. Vad heter det på spanska?', ESP(null, 'Un año tiene ___ meses.')),
  N('På en lapp står tal med ord och siffror. En rad är fel. Vilken?', 3,
    [[1,'”Cinco” är 5. Stämmer inte raden?'],[2,'”Quince” är 15. Stämmer inte raden?'],[4,'”Veinte” är 20. Stämmer inte raden?']],
    ['Vilket ord börjar med ”dieci”?','”Dieci” betyder att det är tio och något mer. Har varje sådant ord två siffror på lappen?'],
    '”Diecinueve” är 19, inte 9. ”Dieci” visar att det är tio mer.', { instr:'Skriv radens nummer.', ...ESP(null, '1. cinco = 5', '2. quince = 15', '3. diecinueve = 9', '4. veinte = 20') }),
  V('Vilket skåp har personen?', '13',
    [['3','Personen säger ”no el tres”. Vad betyder ”no” här?'],['10','Hör du ”diez”? Vilket tal kommer efter ”es el”?']],
    ['Personen säger två tal. Vilket av dem är rätt skåp?','”No el …” betyder ”inte …”. Vilket tal kommer före det?'],
    '”Es el trece, no el tres” betyder ”Det är nummer 13, inte nummer 3”.', HOR('¿Mi casillero? Es el trece, no el tres.'))
];

const A3 = [
  E('”Diecisiete” är byggt av två tal. Vilket av talen är byggt på samma sätt?', 'diecinueve',
    [['once','Går det att se två tal i ordet? Vilken början har ”diecisiete”?'],['trece','Går det att se två tal i ordet? Vilken början har ”diecisiete”?'],['veinte','20 är ett helt nytt ord. Vilken början har ”diecisiete”?']],
    ['Vilka två delar finns i ”diecisiete”?','Leta efter samma början. Den betyder ”tio och …”.'],
    'Talen 16–19 byggs av ”dieci” och ett tal. ”Diecinueve” är 10 + 9.'),
  S('Räkna ut och skriv svaret med ett spanskt ord.', 'dieciocho', [],
    [['diez y ocho','Så skrev man förr. I dag skrivs talet i ett enda ord. Hur ändras ”diez” då?'],['18','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['diezocho','Du är nära! Hur ändras ”diez” när det sitter ihop med ett annat tal?'],['diecinueve','Det är 19. Vad blir 9 + 9?'],['ocho','Det är bara 8. Vad ska stå framför så att det blir tio mer?']],
    ['Vad blir summan med siffror?','Dela svaret i 10 och resten. Båda delarna ska finnas med i ordet.'],
    '9 + 9 = 18. 10 + 8 skrivs ihop: ”dieciocho”.', 'Räkna ut summan med siffror först. Vilket tal är det mer än tio?', ESP(null, 'nueve + nueve = ___')),
  V('Du ska skriva ner en kod med bokstäver och siffror. Vilken är rätt?', 'J 12 V 6',
    [['G 12 B 6','G heter ”ge” och b heter ”be”. Vilka namn hör du i koden?'],['J 2 V 6','Bokstäverna stämmer. Hör du ”dos” eller ett tal som slutar på -ce?'],['J 12 V 7','Början stämmer. 7 heter ”siete”. Vilket tal hör du sist?']],
    ['Vilka delar är bokstäver och vilka är tal?','”Jota” och ”uve” är namn på bokstäver. Ta en del i taget.'],
    '”Jota” är J, ”doce” är 12, ”uve” är V och ”seis” är 6.', HOR('El código es: jota, doce, uve, seis.')),
  E('Du hör tre efternamn. Vilket kan stavas på två sätt om man bara hör det?', 'Rivas',
    [['Moreno','Går det att byta ut någon bokstav utan att ljudet ändras?'],['Luna','Går det att byta ut någon bokstav utan att ljudet ändras?']],
    ['Vilka två bokstäver låter likadant på spanska?','Leta efter ett namn med b eller v.'],
    'B och v låter likadant, så namnet kan skrivas både Rivas och Ribas. Då frågar man ”¿Con be o con uve?”.'),
  N('Hur många av tröjorna är blå? Skriv svaret med siffror.', 9,
    [[11,'Så många är ”rojas”, alltså röda. Hur många är kvar?'],[31,'Ska talen läggas ihop? ”El resto” betyder ”resten”.'],[8,'”Once” är 11, inte 12. Hur många är då kvar?']],
    ['Vilket tal är alla tröjor, och vilket är bara en del av dem?','”El resto” betyder ”resten”. Hur många är kvar när de röda är borträknade?'],
    'Laget har 20 tröjor (”veinte”) och 11 är röda (”once”). 20 − 11 = 9 är blå.', ESP(null, 'El equipo tiene veinte camisetas. Once son rojas y el resto son azules.')),
  E('Omar hör ”catorce” men skriver 4. Vilken del av ordet visar att talet är större än tio?', '-ce',
    [['ca-','”Cuatro” börjar också på c. Vilken del har ”catorce” gemensamt med ”once” och ”doce”?'],['-tor-','Finns den delen i andra tal, till exempel ”once” och ”doce”?']],
    ['Vilka andra tal mellan tio och tjugo kan du?','Jämför ”once”, ”doce”, ”trece” och ”catorce”. Vad har de gemensamt?'],
    'Talen från 11 till 15 slutar på -ce. ”Cuatro” är 4 och ”catorce” är 14.'),
  E('Personen kommer från Colombia. Vilket efternamn bokstaverar personen?', 'Cuevas',
    [['Cuebas','I länder där man säger ”ve corta” säger man ofta ”be larga” om b. Vilken av dem hör du?'],['Cuewas','W har ett annat namn, till exempel ”doble u”. Vilken bokstav kan ”ve corta” vara?']],
    ['Vilken bokstav har ett annat namn än i Spanien?','”Corta” betyder ”kort”. ”Ve corta” är samma bokstav som ”uve”.'],
    '”Ve corta” och ”uve” är två namn på bokstaven v. I flera länder i Latinamerika säger man ”ve corta” och ”be larga”.', HOR('Se escribe así: ce, u, e, ve corta, a, ese.')),
  S('Hur gammal är Bertas bror? Skriv talet med ett spanskt ord.', 'quince', [],
    [['15','Talet stämmer. Hur skriver man det med ett ord på spanska?'],['cinco','Så många år äldre är brodern. Hur gammal är Berta?'],['quinze','Du är nära! Vilken bokstav har de andra talen före sista e:et, till exempel ”once”?'],['diez','Så gammal är Berta. Vad betyder ”cinco años más”?'],['diecicinco','Smart tänkt! Men mönstret med ”dieci” börjar först vid 16. Vilket ord finns för 10 + 5?']],
    ['Hur gammal är Berta, och vad betyder ”más”?','”Más” betyder ”mer”. Räkna 10 + 5. Ordet börjar på q.'],
    'Berta är 10 år och brodern är 5 år äldre. 10 + 5 = 15, ”quince”.', 'Räkna ut åldern med siffror först. Vad heter talet på spanska?', ESP(null, 'Berta tiene diez años. Su hermano tiene cinco años más.')),
  L('Ordna talen från det minsta till det största.', ['diecisiete', 'siete', 'doce', 'dos'], 'DBCA',
    ['Vilka av talen är mindre än tio?','Skriv siffran bredvid varje ord. Se upp med två ord som börjar på do-.'],
    'Talen är 2 (D), 7 (B), 12 (C) och 17 (A).', 'Skriv varje tal med siffror. Vilka ord visar att talet är större än tio?')
];

omrade({
  arskurs:6, amne:'spanska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[3] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:3, uppgift:A3[2] },
    { del:DEL, spar:3, uppgift:A3[7] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: Los números',
  forklaring:[
    'Talen från 0 till 15 är egna ord: ”cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince”.',
    'Från 16 till 19 finns ett mönster. Man säger ”dieci” och ett tal: ”diecisiete” är 10 + 7. 20 heter ”veinte”.',
    'Att [[bokstavera|deletrear]] är att säga bokstävernas namn: h heter [[hache]], j ”jota”, ñ ”eñe” och v [[uve]]. B och v låter likadant, så ibland frågar man ”¿Con be o con uve?”. Vill du veta hur ett namn skrivs frågar du [[¿cómo se escribe?]]',
    'Du behöver inte förstå varje ord. Lyssna efter talet eller bokstaven. Efter ordet [[número|el número]] kommer ofta ett tal.'
  ],
  exempel:{ titel:'Exempel: Lyssna efter ett tal', steg:[
    'Du hör: ”Mi casa es la número veinte.” Du vill veta vilket hus det är.',
    'Lyssna efter ordet ”número”. Talet kommer direkt efter: ”veinte”.',
    '”Veinte” är 20. Det är hus nummer 20.',
    'Är du osäker? Upprepa talet som en fråga: ”¿Veinte?” Då får du höra det igen.'
  ] },
  ord:{
    'el número':'talet, numret',
    'la letra':'bokstaven',
    'deletrear':'bokstavera, säga bokstäverna en i taget',
    '¿cómo se escribe?':'hur skrivs det? hur stavas det?',
    'hache':'namnet på bokstaven h. Den hörs inte när man läser ett ord, utom i ”ch” som i ”ocho”.',
    'uve':'namnet på bokstaven v. I flera länder i Latinamerika säger man ”ve corta” eller ”ve”.',
    'el casillero':'skåpet, till exempel i en skola eller simhall. I Spanien säger många ”la taquilla”.',
    'la camiseta':'tröjan, t-shirten'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion (spanska åk 6) === */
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
/* ---- Språk (spanska). E och S är V och T för spanska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på spanska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'es', ...mer });
/* S(…som T…): eleven skriver på spanska. Svar utan accent, ñ eller ¿ ¡ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'es', instr:'Skriv på spanska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('¡Hola! Me llamo Omar.')). Texten visas om enheten saknar spansk röst */
const HOR = text => ({ audio:text, audioLang:'es' });
/* Spansk lästext: rubriken också på spanska (eller null). Luckor skrivs ___ */
const ESP = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'es') });
/* L(…som O…): ordna spanska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'es'), ...mer });

const DEL = 'spanska-ak6-vad-jag-tycker-om';

const A1 = [
  V('Du gör en smörgås till Adrián. Vad ska du lägga på den?', 'Ost',
    [['Skinka','Vilket litet ord står före ”me gusta el jamón”? Vad betyder det?'],['Ost och skinka','Säger Adrián samma sak om båda? Titta på början av varje mening.']],
    ['Vilken mening börjar med ”No”?','”No me gusta” betyder ”jag tycker inte om”. Vad säger Adrián om det andra?'],
    '”El queso” är ost och ”el jamón” är skinka. Adrián tycker om ost men inte skinka.', ESP(null, 'Adrián: No me gusta el jamón. Me gusta el queso.')),
  E('Vad passar i luckan?', 'gustan',
    [['gusta','Den formen hör ihop med en enda sak. Är det en häst eller flera?'],['gusto','Verbet följer inte ”jag” här. Vad är det som styr: ”me” eller ”los caballos”?']],
    ['Är det en häst eller flera?','”Los” och -s visar hur många det är. Verbet ska passa till det.'],
    '”Los caballos” är flera hästar. Då säger man ”me gustan”.', ESP(null, 'Me ___ los caballos.')),
  V('Vad tycker personen om att göra?', 'Sjunga',
    [['Dansa','Vilket litet ord hör du före ”me gusta bailar”?'],['Sjunga och dansa','”Pero” betyder ”men”. Gäller samma sak för båda?']],
    ['Vilken del av meningen har ”no”?','”Bailar” är dansa. Vad säger personen om det?'],
    '”Me gusta cantar” betyder ”jag tycker om att sjunga”. ”Bailar” (dansa) tycker personen inte om.', HOR('Me gusta cantar, pero no me gusta bailar.')),
  E('Vilken mening är rätt?', 'Me gusta la lluvia.',
    [['Me gusta lluvia.','På svenska säger man ”jag gillar regn”. Vilket litet ord behövs före saken på spanska?'],['Me gusta el lluvia.','Det finns ett litet ord före saken. Men är ”lluvia” ett el-ord eller ett la-ord?']],
    ['Vad skiljer meningarna åt?','På spanska står ”el” eller ”la” före det man tycker om. Många ord på -a är la-ord.'],
    '”La lluvia” betyder ”regnet”. På spanska säger man ”Me gusta la lluvia”, även när man menar regn i allmänhet.'),
  S('Noelia älskar pizza. Vilket ord saknas? Det är starkare än ”gusta” och börjar på e.', 'encanta', [],
    [['encantan','Du är nära! Så blir det när det är flera saker. Är ”la pizza” en eller flera?'],['encanto','Du är nära! Verbet följer pizzan, inte ”jag”. Vilken ändelse har ”gusta”?'],['encantada','Så säger en flicka när hon träffar någon ny. Vilken form liknar ”gusta”?']],
    ['Hur säger man att man tycker väldigt mycket om något?','Ordet har samma ändelse som ”gusta” och liknar ett ord som man säger när man träffar någon ny.'],
    '”Me encanta la pizza” betyder ”Jag älskar pizza”.', 'Ordet börjar på en-. Vilken ändelse har ”gusta”?', ESP(null, '¡Me ___ la pizza!')),
  E('En kompis frågar om hundar. Du tycker om hundar. Vad svarar du?', 'Sí, me gustan.',
    [['Sí, te gustan.','Då säger du att kompisen tycker om dem. Vilket ord hör ihop med ”jag”?'],['No, no me gustan.','Då svarar du nej. Tycker du om hundar i den här uppgiften?']],
    ['Vem ska du berätta om i svaret: ”jag” eller ”du”?','”Te” hör ihop med ”du” och ”me” med ”jag”.'],
    'Frågan har ”te” (du) och svaret har ”me” (jag): ”Sí, me gustan.”', ESP(null, '—¿Te gustan los perros?')),
  V('Hur mycket tycker Raúl om vintern?', 'Inte alls',
    [['Lite','Vilket ord hör du efter ”gusta”? Betyder det lite eller ingenting?'],['Mycket','Vilket litet ord hör du först i meningen?']],
    ['Tycker Raúl om vintern eller inte?','”Nada” betyder ”ingenting”. Vad händer med meningen när det ordet är med?'],
    '”No me gusta nada” betyder ”jag tycker inte alls om”. ”El invierno” är vintern.', HOR('Soy Raúl. No me gusta nada el invierno.')),
  L('Gör en mening som betyder ”Jag tycker inte om spindlar.” Börja med ordet som betyder ”inte”.', ['gustan', 'las', 'me', 'arañas', 'no'], 'ECABD',
    ['Vilket av orden betyder ”inte”? Det ska stå först.','”Me” står precis före verbet. Vilket ord hör ihop med ”arañas”?'],
    'Meningen blir ”No me gustan las arañas.” ”Arañas” är spindlar.', 'Var ska ”no” stå? Vilket ord hör ihop med ”arañas”?'),
  S('Eva tycker om att simma. Vilket ord saknas? Det betyder ”simma” och börjar på n.', 'nadar', [],
    [['nado','Det betyder ”jag simmar”. Vilken ändelse har verbet i ”me gusta cantar”?'],['nada','Det betyder ”ingenting” eller ”simmar”. Vilken ändelse har verbet i ”me gusta cantar”?'],['natar','Du är nära! Vilken bokstav ska stå i mitten?'],['natación','Det betyder ”simning” och är en sak. Vad heter verbet ”simma”?']],
    ['Hur slutar verbet i ”me gusta cantar”?','Efter ”me gusta” står verbet i sin hela form, som på svenska efter ”att”. Ordet slutar på -ar.'],
    '”Me gusta nadar en el mar” betyder ”Jag tycker om att simma i havet”.', 'Ordet börjar på n och slutar på -ar. Vad heter ”simma”?', ESP(null, 'Me gusta ___ en el mar.'))
];

const A2 = [
  E('Du tycker också om glass. Vad svarar du?', 'A mí también.',
    [['A mí tampoco.','Det betyder ”inte jag heller”. Är personens mening positiv eller negativ?'],['Yo también.','Det passar till exempel efter ”Soy de Cuba”. Men vilket ord hör ihop med ”me encanta”: ”yo” eller ”a mí”?']],
    ['Säger personen något positivt eller negativt?','Med ”me gusta” och ”me encanta” svarar man med ”a mí”, inte med ”yo”.'],
    '”¡Me encanta el helado!” är positivt. ”A mí también” betyder ”jag med”.', HOR('¡Me encanta el helado!')),
  E('Vad passar i luckan?', 'gusta',
    [['gustan','Den formen hör ihop med flera saker. Är ”patinar” flera saker eller något man gör?'],['gustas','Verbet följer inte ”du” här. Vad är det man frågar om?']],
    ['Vad står efter luckan: en sak, flera saker eller något man gör?','”Patinar” betyder ”åka skridskor”. Ett verb räknas som en sak.'],
    '”¿Te gusta patinar?” betyder ”Tycker du om att åka skridskor?”. Med ett verb säger man alltid ”gusta”.', ESP(null, '—¿Te ___ patinar?', '—Sí, mucho.')),
  S('Vilket ord saknas? Det betyder ”men”.', 'pero', [],
    [['perro','Du är nära! ”Perro” betyder ”hund”. Hur många r ska det vara?'],['y','Det betyder ”och”. Vad heter ordet som visar att något är tvärtom?'],['por','Det betyder ofta ”för” eller ”genom”. Vad heter ”men”?']],
    ['Är de två delarna av meningen lika eller tvärtom?','Ordet har fyra bokstäver och liknar det spanska ordet för hund.'],
    '”Me gusta el té, pero no me gusta el café” betyder ”Jag tycker om te, men jag tycker inte om kaffe”.', 'Ordet har fyra bokstäver och börjar på p. Vad heter ”men”?', ESP(null, 'Me gusta el té, ___ no me gusta el café.')),
  V('Vart vill personen helst åka?', 'Till bergen',
    [['Till havet','Det är frågan till dig. Vad säger personen om sig själv?'],['Till en stad','Nämns någon stad? Lyssna efter ”me gusta más”.']],
    ['Vilken mening handlar om personen själv?','”Más” betyder ”mer”. Vilket ord kommer efter det?'],
    '”A mí me gusta más la montaña” betyder ”Jag tycker mer om bergen”. ”El mar” är havet.', HOR('¿Te gusta el mar? A mí me gusta más la montaña.')),
  E('Vilken mening är rätt?', 'Me gustan las manzanas.',
    [['Me gusta las manzanas.','Är det ett äpple eller flera? Vilken form av verbet passar då?'],['Me gustan los manzanas.','Verbet stämmer. Men är ”manzana” ett el-ord eller ett la-ord?']],
    ['Två saker ska stämma: verbet och ordet före ”manzanas”. Är det en eller flera?','Ett äpple heter ”la manzana”. Vad blir ”la” när det är flera?'],
    '”Las manzanas” är flera, så verbet blir ”gustan”. ”La” blir ”las” i plural.'),
  V('Yadira fyller år. Vilken present passar bäst?', 'En kokbok',
    [['En fotboll','Vad skriver Yadira om fotboll? Titta på början av meningen.'],['En simbassäng','Skriver Yadira något om att simma? Vilka saker nämns i texten?']],
    ['Vilka saker tycker Yadira om, och vilken tycker Yadira inte om?','”Cocinar” är något man gör i ett kök. Vad skriver Yadira om det?'],
    'Yadira skriver ”Me gusta mucho cocinar”, alltså att laga mat. Fotboll tycker Yadira inte om.',
    ESP('Soy Yadira', 'Vivo en La Habana. Me encantan las películas del espacio. No me gusta el fútbol. Me gusta mucho cocinar con mi tío.')),
  S('Unai tycker om att läsa. Vilket ord saknas? Det betyder ”läsa”.', 'leer', ['leer libros'],
    [['leo','Det betyder ”jag läser”. Vilken form står efter ”me gusta”?'],['ler','Du är nära! En bokstav är dubbel. Vilken?'],['lee','Det betyder ”läser”. Vilken bokstav slutar ett verb på i sin hela form?'],['libro','Det betyder ”bok”. Vad heter det man gör med en bok?']],
    ['Vilken form av verbet står efter ”me gusta”?','Verbets hela form slutar på -ar, -er eller -ir. Det här ordet har fyra bokstäver och börjar på l.'],
    '”Me gusta leer por la noche” betyder ”Jag tycker om att läsa på kvällen”.', 'Ordet börjar på l och slutar på -er. Vad heter ”läsa”?', ESP(null, 'Me gusta ___ por la noche.')),
  V('Varför står det ”gustan” och inte ”gusta” i ”Me gustan los viernes”?', 'Det handlar om flera fredagar',
    [['Det är flera som tycker så','”Me” visar vem som tycker. Är det en eller flera personer?'],['Det handlar om en dag i veckan','”Me gusta el viernes” handlar också om en dag. Vad är annorlunda i ”los viernes”?']],
    ['Vad ändras i meningen om man byter ”los viernes” mot ”el viernes”?','Verbet följer det man tycker om, inte personen.'],
    '”Los viernes” betyder ”fredagarna”, alltså flera. Därför blir det ”gustan”.'),
  E('Du ska laga mat och vill veta om Ismael tycker om ris. Vad frågar du Ismael?', '¿Te gusta el arroz?',
    [['¿Me gusta el arroz?','Då frågar du om dig själv. Vilket ord hör ihop med ”du”?'],['¿Te gustan el arroz?','Början stämmer. Men är ”el arroz” en sak eller flera?']],
    ['Vem handlar frågan om?','”El arroz” är en sak. Vilken form av verbet passar?'],
    '”Te” betyder att du frågar någon annan, och ”gusta” passar till en sak: ”¿Te gusta el arroz?”')
];

const A3 = [
  S('Två personer tycker likadant. Vilket ord saknas i svaret?', 'tampoco', [],
    [['también','Det passar när den första meningen är positiv. Vilket ord står först i meningen här?'],['tanpoco','Du är nära! Vilken bokstav brukar stå före p?'],['no','Då behövs ett annat ord som betyder ”heller”. Vad säger man om båda tycker illa om samma sak?'],['sí','Då tycker personen tvärtom. Vad säger man när båda tycker likadant?']],
    ['Är den första meningen positiv eller negativ?','Det finns ett ord för ”också” och ett för ”inte heller”. Båda börjar på ta-.'],
    '”No me gusta nada el ruido” är negativt. Då svarar man ”A mí tampoco”, inte jag heller. ”El ruido” är oljud.', 'Meningen börjar med ”No”. Vilket ord betyder ”inte heller”?', ESP(null, '—No me gusta nada el ruido.', '—A mí ___.')),
  V('Personen är i en stad och kan bara hinna med en sak. Vad väljer personen nog?', 'Ett museum',
    [['En park','Parker är också bra. Men vilket verb är starkast: ”gustan” eller ”encantan”?'],['En affär','Vad hör du precis före ”las tiendas”?']],
    ['Personen nämner tre platser. Vilken får det starkaste verbet?','”Me encanta” är starkare än ”me gusta”. ”No … nada” betyder ”inte alls”.'],
    '”Me encantan los museos” betyder ”Jag älskar museer”. Parker tycker personen om, men affärer inte alls om.', HOR('Me gustan los parques y me encantan los museos. No me gustan nada las tiendas.')),
  E('Personen tycker om två saker att göra. Vilken mening är rätt?', 'Me gusta bailar y cantar.',
    [['Me gustan bailar y cantar.','Det är två verb, men räknas saker man gör som flera saker?'],['Me gusta bailo y canto.','Verbet ”gusta” stämmer. Men vilken form har verben efter ”me gusta”?']],
    ['Vad står efter ”me gusta”: saker eller något man gör?','Regeln är att ett verb alltid får ”gusta”. Det gäller också när det är två verb.'],
    'Efter ”me gusta” står verben i sin hela form, och det blir ”gusta” även om det är två: ”Me gusta bailar y cantar.”'),
  V('Celia och Iván ska hitta på något tillsammans. Vad passar båda?', 'Åka till stranden',
    [['Se på teater','Celia blir glad. Men vad skriver Iván om ”el teatro”?'],['Spela tennis','Iván blir glad. Men vad skriver Celia om ”los deportes”?']],
    ['Vad skriver båda att de tycker om?','Stryk det som någon av dem skriver ”no me gusta” om. Vad är kvar?'],
    'Celia tycker inte om sport och Iván tycker inte om teater. Båda tycker om ”la playa”, stranden.',
    ESP('Dos amigos', 'Celia: Me encanta el teatro. No me gustan los deportes. Me gusta la playa.', 'Iván: Me gustan mucho los deportes. El teatro no me gusta nada. ¡La playa sí!')),
  E('Vilken mening säger att personen tycker om katter i allmänhet?', 'Me gustan los gatos.',
    [['Me gusta el gato negro.','Handlar meningen om alla katter eller om en viss katt?'],['Me gustan mis dos gatos.','”Mis” betyder ”mina”. Handlar meningen om alla katter?']],
    ['Handlar varje mening om alla katter eller om några särskilda?','På spanska står det en artikel i plural när man menar alla.'],
    '”Me gustan los gatos” kan betyda ”Jag tycker om katter”. På svenska säger man det utan artikel, på spanska med ”los”.'),
  S('Du säger: ”Me gusta correr.” Fråga en kompis om samma sak. Skriv tre ord.', '¿Te gusta correr?', ['¿A ti te gusta correr?', '¿Y a ti te gusta correr?', '¿A vos te gusta correr?'],
    [['tú gusta correr','På spanska säger man inte ”tú” här. Vilket ord hör ihop med ”du” på samma sätt som ”me” med ”jag”?'],['me gusta correr','Då frågar du om dig själv. Vilket ord byter du ut för att fråga kompisen?'],['te gustas correr','Du är nära! Följer verbet kompisen eller det man gör?'],['te gustan correr','Du är nära! Är ”correr” en sak eller flera?'],['te gusta corres','Du är nära! Vilken form har verbet efter ”gusta”?']],
    ['Vilket av de tre orden handlar om ”jag”?','Bara ett ord behöver bytas. Det nya ordet hör ihop med ”du”.'],
    '”Me” byts mot ”te”. ”Gusta” ändras inte, för det följer ”correr” (springa) och inte personen.', 'Byt bara ordet som handlar om ”jag”. Vad blir det när det är ”du”?'),
  L('Ordna meningarna. Börja med den som är mest positiv.', ['Me gusta mucho el té.', 'No me gusta el té.', 'Me encanta el té.', 'No me gusta nada el té.'], 'CABD',
    ['Vilka två meningar är positiva?','”Mucho” gör det starkare. Vad gör ”nada” med en negativ mening?'],
    '”Me encanta” (C) är starkast. Sedan kommer ”me gusta mucho” (A), ”no me gusta” (B) och sist ”no me gusta nada” (D), inte alls.', 'Dela upp meningarna i positiva och negativa. Vilken är starkast i varje grupp?'),
  E('Du tycker om motorcyklar. Vad svarar du?', 'A mí sí.',
    [['A mí también.','Då säger du att ni tycker likadant. Vad säger personen om sig själv sist?'],['Sí, me gusta.','Början stämmer. Men är ”las motos” en eller flera?']],
    ['Vad tycker personen själv om motorcyklar?','Ni tycker olika. ”A mí no” betyder ”inte jag”. Vad blir motsatsen?'],
    'Personen säger ”A mí no”. Du tycker tvärtom och säger ”A mí sí”. Man kan också svara ”Sí, me gustan”.', HOR('¿Te gustan las motos? A mí no.')),
  V('Titta på meningen ”A mí me gustan los trenes”. Vilken del bestämmer att det blir ”gustan”?', 'los trenes',
    [['me','”Me” visar vem som tycker. Ändras verbet om man byter ”me” mot ”te”?'],['a mí','”A mí” visar vem som tycker. Är det en eller flera personer?']],
    ['Vilken del kan du byta ut så att verbet ändras?','Pröva att byta ”a mí me” mot ”a ti te”. Ändras verbet då?'],
    'Tågen är flera och verbet följer dem: ”me gustan los trenes”, men ”me gusta el tren”. Vem som tycker spelar ingen roll för verbet.', { optLang:'es' })
];

omrade({
  arskurs:6, amne:'spanska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:2, uppgift:A2[4] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:3, uppgift:A3[2] },
    { del:DEL, spar:3, uppgift:A3[3] }
  ],
  delar:{
[DEL]: {
  titel:'Spanska: Me gusta …',
  forklaring:[
    '[[Me gusta|me gusta]] säger man om en sak eller något man gör: ”Me gusta el mar.” ”Me gusta viajar.” [[Me gustan|me gustan]] säger man om flera saker: ”Me gustan los libros.”',
    'På spanska står ”el”, ”la”, ”los” eller ”las” framför saken: ”Me gusta la nieve” betyder ”Jag gillar snö”.',
    '[[No me gusta|no me gusta]] betyder ”jag tycker inte om”. Tycker man väldigt mycket om något säger man [[me encanta]]. En kompis frågar man ”¿Te gusta …?”.',
    'Tycker du likadant? Efter något positivt säger man [[a mí también]]. Efter något negativt säger man [[a mí tampoco]].'
  ],
  exempel:{ titel:'Exempel: ”gusta” eller ”gustan”?', steg:[
    'Du vill säga att du tycker om jordgubbar. En jordgubbe heter ”la fresa”.',
    'Är det en eller flera? Du menar jordgubbar, alltså flera: ”las fresas”.',
    'Flera saker ger -n på verbet: ”gustan”.',
    'Hela meningen: ”Me gustan las fresas.”'
  ] },
  ord:{
    'me gusta':'jag tycker om (en sak eller något man gör)',
    'me gustan':'jag tycker om (flera saker)',
    'no me gusta':'jag tycker inte om',
    'me encanta':'jag älskar, jag tycker väldigt mycket om. Flera saker: ”me encantan”.',
    'a mí también':'jag med',
    'a mí tampoco':'inte jag heller',
    'mucho':'mycket',
    'nada':'ingenting. ”No me gusta nada” betyder ”jag tycker inte alls om”.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'es',
    uppgift:'Hitta på någon, till exempel en robot, en sångare eller en astronaut. Skriv på spanska vad den tycker om och inte tycker om, 3–5 meningar. Skriv som om den själv berättar.',
    checklista:['Har du skrivit 3–5 meningar?','Har du använt både ”me gusta” och ”me gustan”?','Står ”el”, ”la”, ”los” eller ”las” framför sakerna?','Finns det något som den inte tycker om?'],
    exempel:'Soy un robot. Me gusta la …',
    modell:{
      1:'Soy un robot. Me gusta la música. Me gustan los números. No me gusta la lluvia.',
      2:'Me llamo Zoe y soy astronauta. Me encanta el espacio. Me gustan mucho las estrellas, pero no me gusta el ruido. ¿Y a ti?',
      3:'Soy Tadeo y canto en un grupo de La Paz. Me encanta cantar y me gustan las canciones tristes. No me gusta nada ensayar por la mañana. Me gusta más la noche. ¿Te gusta la música?'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
