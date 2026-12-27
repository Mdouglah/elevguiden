/* ==========================================================
   ELEVGUIDEN – TYSKA ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kommunikationens-innehall === */
/* === OMRÅDE: kommunikationens-innehall === */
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
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak6-presentera';

const A1 = [
  V('Theo presenterar sig. Vad får du veta om Theo?', 'Namn och stad',
    [['Namn och ålder','Säger Theo något tal? Vad kommer efter ”ich wohne in”?'],['Ålder och stad','Staden stämmer. Men säger Theo ett tal eller ett namn i början?']],
    ['Vilka två saker berättar Theo?','”Ich heiße …” och ”ich wohne in …” är två fasta fraser. Vad säger man med dem?'],
    '”Ich heiße Theo” betyder ”Jag heter Theo” och ”ich wohne in Luzern” betyder ”jag bor i Luzern”. Luzern är en stad i Schweiz.', HOR('Guten Morgen! Ich heiße Theo. Ich wohne in Luzern.')),
  E('Vilket frågeord passar i luckan?', 'Wie',
    [['Wo','”Wo” betyder ”var”. Frågar man efter en plats här?'],['Wer','”Wer” betyder ”vem”. Vilket ord hör ihop med ”heißt du”?']],
    ['Vad får personen veta i svaret?','På tyska frågar man ordagrant ”Hur heter du?”. Vilket av orden betyder ”hur”?'],
    '”Wie” betyder ”hur”. ”Wie heißt du?” betyder ”Vad heter du?”. ”Wer” är ”vem” och ”wo” är ”var”.', TYS(null, '—___ heißt du?', '—Ich heiße Mert.')),
  E('Frieda är tio år. Vad säger Frieda?', 'Ich bin zehn.',
    [['Ich habe zehn.','”Ich habe” betyder ”jag har”. Har man sina år på tyska, eller är man dem?'],['Ich heiße zehn.','”Ich heiße” hör ihop med ett namn. Är ”zehn” ett namn?']],
    ['Vad berättar Frieda: ett namn, en ålder eller en sak?','Man säger ”jag är” på tyska när man talar om sin ålder.'],
    'På tyska är man sina år: ”Ich bin zehn.” I några andra språk säger man att man har dem.'),
  S('Elias bor i Linz och åker tåg till en kompis i Basel. Vilket ord saknas i lappen till kompisen? Det betyder ”kommer”.', 'komme', ['ich komme'],
    [['kommen','Det betyder ”att komma”. Vilken ändelse hör ihop med ”ich”?'],['kommst','Den formen hör ihop med ”du”. Vem är det som skriver?'],['kommt','Så säger man om någon annan. Vem är det som skriver?'],['kommer','Så skriver man på svenska. Vilken ändelse hör ihop med ”ich”?'],['kom','Du är nära! Ordet är längre. Hur slutar ”ich wohne” och ”ich heiße”?']],
    ['Vem är det som skriver: ”jag”, ”du” eller någon annan?','Jämför med ”ich wohne” och ”ich heiße”. De har samma ändelse.'],
    '”Ich komme um drei Uhr” betyder ”Jag kommer klockan tre”. Med ”ich” slutar de flesta verb på -e.', 'Ordet börjar på k. Vilken ändelse har ”ich wohne” och ”ich heiße”?',
    TYS(null, 'Hallo! Ich ___ um drei Uhr. Bis bald! Elias')),
  V('Körövningen är slut. Någon ropar ”Bis bald!” när du går. Vad menar personen?', 'Vi ses snart',
    [['Skynda dig','Är det något du ska göra, eller är det ett sätt att säga hejdå?'],['Vänta lite','Du är redan på väg. Vad brukar man ropa då?']],
    ['Vad brukar man säga när någon går?','”Bald” betyder ”snart”. Vad händer snart?'],
    '”Bis bald!” betyder ordagrant ungefär ”till snart”. Man säger det när man ska träffas igen.'),
  V('Vad vill personen veta?', 'Hur du mår',
    [['Vart du går','”Geht” liknar ”går”. Men frågan börjar med ”Wie”, alltså ”hur”. Vad frågar man om då?'],['Vad du heter','Då hör man ”heißt”. Finns det ordet i frågan?']],
    ['Vad brukar man fråga direkt efter en hälsning?','Orden betyder ordagrant ungefär ”Hur går det?”.'],
    '”Wie geht’s?” betyder ”Hur är det?”. Man kan svara ”Gut, danke”. ”Guten Abend” säger man på kvällen.', HOR('Guten Abend! Wie geht’s?')),
  S('Luisas bror är elva. Vilket ord saknas? Det betyder ”år”.', 'Jahre', [],
    [['Jahr','Du är nära! Så säger man om ett enda år. Hur många är det här?'],['år','Så skriver man på svenska. Det tyska ordet börjar på J. Vilket är det?'],['Jahren','Du är nära! Vilken bokstav är för mycket här?'],['alt','Det ordet finns redan i meningen. Vad kommer före det?']],
    ['Är det ett år eller flera?','Ett enda år heter ”ein Jahr”. När det är flera får ordet en vokal till.'],
    '”Mein Bruder ist elf Jahre alt” betyder ”Min bror är elva år gammal”. Man kan också säga kort: ”Mein Bruder ist elf.”', 'Ordet börjar på J. Ett år heter ”ein Jahr”. Vad händer när det är elva?',
    TYS(null, 'Mein Bruder ist elf ___ alt.')),
  E('En mening har stora och små bokstäver på rätt plats. Vilken?', 'Meine Lehrerin heißt Frau Aydin.',
    [['Meine lehrerin heißt Frau Aydin.','Namnet stämmer. Men hur skriver man ett substantiv, som ”lärare”, på tyska?'],['meine Lehrerin heißt frau Aydin.','Hur börjar en mening? Och hur skriver man ”Frau” framför ett namn?']],
    ['Vilka ord är substantiv, alltså namn på personer och saker?','På tyska har alla substantiv stor bokstav, inte bara namn.'],
    'Alla substantiv har stor bokstav på tyska: ”die Lehrerin” (läraren), ”die Stadt” (staden). Meningen betyder ”Min lärare heter fru Aydin”.'),
  L('Ordna samtalet.', ['—Auch gut, danke!', '—Hallo, Yara! Wie geht es dir?', '—Gut, danke. Und dir?'], 'BCA',
    ['Vilken replik har en hälsning?','”Und dir?” är en fråga tillbaka. Vilken replik svarar på den?'],
    'Först hälsar någon och frågar hur Yara mår (B). Yara svarar och frågar tillbaka (C). Sist kommer svaret ”Auch gut”, också bra (A).', 'Vilken replik är först? ”Auch” betyder ”också”. Vad måste någon ha sagt före den repliken?')
];

const A2 = [
  E('Vilket svar passar?', 'Nein, aus Österreich.',
    [['Nein, in Österreich.','”In” säger var man är. Vilket ord i frågan säger varifrån man kommer?'],['Nein, nach Österreich.','”Nach” säger vart man ska. Vilket ord i frågan säger varifrån man kommer?']],
    ['Gäller frågan var man bor, vart man ska eller varifrån man kommer?','Ett litet ord i frågan kommer tillbaka i svaret.'],
    '”Aus” betyder ”från”: ”Ich komme aus Österreich.” ”In” säger var man är och ”nach” vart man ska.', TYS(null, '—Kommst du aus Deutschland?', '—___')),
  V('Luisa pratar med dig. Vad ska du svara på?', 'Vad du heter',
    [['Var du bor','Luisa berättar var Luisa själv bor. Vad kommer i själva frågan?'],['Hur gammal du är','Luisa säger sin egen ålder. Vad kommer i själva frågan?']],
    ['Vilken del är en fråga, och vad berättar Luisa om sig själv?','Lyssna på det sista Luisa säger. Vilket verb hör du?'],
    'Luisa berättar sin ålder och stad, men frågar ”Und wie heißt du?”. ”Servus!” är en hälsning i Österrike och södra Tyskland.', HOR('Servus! Ich bin Luisa. Ich bin dreizehn und wohne in Linz. Und wie heißt du?')),
  S('Vilken fråga saknas? Skriv tre ord. Det första är ”Wo”.', 'Wo wohnst du?', ['Wo lebst du?', 'Wo wohnt ihr?', 'Wo wohnen Sie?', 'Und wo wohnst du?'],
    [['wo wohne du','Du är nära! Ändelsen -e hör ihop med ”ich”. Vilken ändelse har verbet med ”du”?'],['wo wohnen du','Du är nära! Vilken ändelse har verbet med ”du”? Tänk på ”du heißt” och ”du kommst”.'],['wo wohnt du','Du är nära! En bokstav saknas i ändelsen. Vilken?'],['wo du wohnst','Alla ord stämmer. Men var står verbet i en tysk fråga?'],['wo kommst du','Då frågar man varifrån. Vad berättar personen i svaret?'],['wo bist du','Då frågar man var någon är just nu. Vilket verb finns i svaret?']],
    ['Vad berättar personen i svaret?','Verbet i svaret finns också i frågan, men med en annan ändelse. Det står på plats två.'],
    '”Wo wohnst du?” betyder ”Var bor du?”. Med ”ich” slutar verbet på -e och med ”du” på -st. Verbet kommer direkt efter frågeordet.', 'Använd samma verb som i svaret. Vilken ändelse får det med ”du”?',
    TYS(null, '—___', '—Ich wohne in Innsbruck.')),
  E('Du kommer in i ett bageri i Österrike en förmiddag. Personen bakom disken säger ”Grüß Gott!”. Vad passar att svara?', 'Guten Tag!',
    [['Gute Nacht!','Så säger man när någon ska sova. Vilken tid på dagen är det?'],['Bis bald!','Så säger man när man går. Kommer du eller går du?']],
    ['Vad gör personen: hälsar, frågar eller säger hejdå?','Svara med en hälsning som passar på dagen.'],
    '”Grüß Gott!” är en vanlig hälsning i Österrike och södra Tyskland. Man kan svara ”Grüß Gott!” eller ”Guten Tag!”.'),
  E('Selma visar en bild på sin hund. Vad passar i luckan?', 'heißt',
    [['heiße','Den formen hör ihop med ”ich”. Vem handlar meningen om?'],['heißen','Så säger man om flera, eller till någon artigt. Är det en hund eller flera?']],
    ['Vem handlar meningen om: jag, du eller någon annan?','”Er” betyder ”han” eller ”den”. Med ”er” och ”sie” slutar många verb på -t.'],
    '”Er heißt Krümel” betyder ”Den heter Krümel”. ”Ich heiße”, men ”er heißt”. ”Der Hund” blir ”er”.', TYS(null, 'Das ist mein Hund. Er ___ Krümel.')),
  V('Vilket land kommer Jannik från?', 'Belgien',
    [['Tyskland','Där ligger staden Köln. Vad skriver Jannik om Köln: ”komme aus” eller ”wohne in”?'],['Schweiz','Nämns det landet? Vilket land står det direkt efter ”eine Stadt in”?']],
    ['Vilken stad kommer efter ”ich komme aus”?','Leta upp den staden en gång till. Vad står det om den?'],
    'Jannik kommer från Eupen, ”eine Stadt in Belgien”. I östra Belgien talar många tyska, och tyska är ett av landets tre officiella språk.',
    TYS('Neu im Chor', 'Hallo! Ich heiße Jannik. Ich komme aus Eupen. Das ist eine Stadt in Belgien. Jetzt wohne ich in Köln.')),
  E('En ny granne hälsar på dig. Vad passar att svara?', 'Freut mich auch!',
    [['Danke, gut!','Det svarar man på frågan ”Wie geht’s?”. Ställer grannen en fråga?'],['Bis morgen!','Det betyder ”vi ses i morgon”. Har ni inte precis träffats?']],
    ['Vad säger man när man träffar någon för första gången?','”Freut mich!” betyder ”trevligt att träffas”. Hur säger man att man tycker detsamma?'],
    '”Freut mich!” betyder ordagrant ”det gläder mig”. ”Auch” betyder ”också”.', HOR('Guten Tag! Ich bin der neue Nachbar. Freut mich!')),
  E('Samir har skrivit ett meddelande. Vilket ord behöver bytas ut?', 'habe',
    [['heiße','Det ordet står före ett namn. Passar det inte där?'],['alt','”Alt” betyder ”gammal”. Passar det inte efter en ålder?']],
    ['Vad betyder varje mening, ord för ord?','Samir berättar tre saker. Hur säger man på tyska att man är en viss ålder?'],
    '”Ich habe” betyder ”jag har”. Det ska vara ”Ich bin zwölf Jahre alt”, jag är tolv år gammal.', TYS(null, 'Hallo! Ich heiße Samir. Ich habe zwölf Jahre alt. Ich wohne in Ulm.')),
  S('Vilket ord saknas? Det betyder ”namn”.', 'Name', ['Vorname'],
    [['namn','Så skriver man på svenska. Det tyska ordet slutar på en vokal. Vilken?'],['nam','Du är nära! Vilken bokstav saknas på slutet?'],['namen','Du är nära! Så säger man ofta om flera. Hur många är det här?'],['nahme','Du är nära! En bokstav i mitten är för mycket. Vilken?'],['heiße','Det betyder ”heter”. Vad ska stå efter ”mein”?']],
    ['Är det ett verb eller en sak som ska stå efter ”mein”?','Det tyska ordet har fyra bokstäver och liknar engelskan.'],
    '”Mein Name ist Kaya” betyder ”Mitt namn är Kaya”. Så kan man säga i stället för ”Ich heiße Kaya”. Det låter lite mer formellt.', 'Ordet har fyra bokstäver och börjar på N. Vilket ord passar efter ”mein”?', TYS(null, 'Guten Tag! Mein ___ ist Kaya.'))
];

const A3 = [
  S('Till en kompis säger du: ”Wie heißt du?” Ställ samma fråga artigt till en okänd vuxen. Skriv tre ord.', 'Wie heißen Sie?', ['Wie heissen Sie bitte?', 'Wie heißen Sie, bitte?'],
    [['wie heißt sie','Du är nära! Med artigt ”Sie” får verbet en annan ändelse. Vilken?'],['wie heiße sie','Du är nära! Ändelsen -e hör ihop med ”ich”. Vilken hör ihop med artigt ”Sie”?'],['wie heißen du','Verbet har rätt ändelse. Men vilket ord för ”du” är artigt?'],['wie heißen ihr','Verbet har rätt ändelse. Men ”ihr” säger man till flera kompisar. Vilket ord är artigt?'],['wo heißen sie','Slutet stämmer. Men vilket frågeord betyder ”hur”?']],
    ['Vilka två saker ändras när man blir artig?','”Du” byts mot ett annat ord, och verbet får samma ändelse som i sin hela form.'],
    'Med artigt ”Sie” slutar verbet på -en: ”Wie heißen Sie?” Man kan också fråga ”Wie ist Ihr Name?”.', 'Byt ”du” mot det artiga ordet. Vad händer då med verbets ändelse?'),
  V('Karim är på besök hos sin mammas familj, i landet som mamman kommer från. Vilket land är Karim i?', 'Schweiz',
    [['Luxemburg','Vem kommer därifrån? Lyssna på ordet före ”kommt aus Luxemburg”.'],['Italien','Där ligger Bozen, där Karim bor. Varifrån kommer mamman?']],
    ['Vilka personer pratar Karim om, och vilket land hör till vem?','”Meine Mutter” och ”mein Vater” hör till var sitt land. Vilket kommer efter ”meine Mutter”?'],
    '”Meine Mutter kommt aus der Schweiz” betyder ”Min mamma kommer från Schweiz”. Bozen ligger i Sydtyrolen i norra Italien, där många talar tyska.', HOR('Ich heiße Karim und wohne in Bozen. Meine Mutter kommt aus der Schweiz. Mein Vater kommt aus Luxemburg.')),
  E('En nybörjare skriver till en vuxen tränare. En av meningarna har fel ton. Vilken?', 'Kommst du aus Bern?',
    [['Guten Tag!','Det är en hälsning. Är den för vardaglig för en vuxen?'],['Sind Sie die neue Trainerin?','Vilket ord för ”du” står här? Är det artigt eller vardagligt?']],
    ['Vilka ord betyder ”du” i de olika meningarna?','När man har börjat med ”Sie” fortsätter man med det hela vägen.'],
    'Artigt blir det ”Kommen Sie aus Bern?”. Man blandar inte ”du” och ”Sie” till samma person.', TYS('Eine Nachricht', 'Guten Tag! Sind Sie die neue Trainerin? Kommst du aus Bern?')),
  V('I ett brev står det: ”Wo wohnen Sie jetzt?” Ordet har stort S mitt i meningen. Vem gäller frågan?', 'Den som läser brevet',
    [['Några andra personer','Då skrivs ordet med litet s mitt i en mening. Vad betyder det stora S:et?'],['En annan kvinna','Då skrivs det med litet s, och verbet är ”wohnt”. Vad betyder det stora S:et?']],
    ['Vad är skillnaden mellan ”Sie” och ”sie”?','Med stor bokstav är ordet en form av ”du”. Vem vänder man sig till då?'],
    '”Sie” med stor bokstav är det artiga ”du”. ”Sie” med liten bokstav betyder ”hon” eller ”de”: ”sie wohnt” (hon bor), ”sie wohnen” (de bor).'),
  S('”Schreiben” betyder ”skriva”. Titta på mönstret och skriv ordet som saknas.', 'Schreibst', ['Schreibst du'],
    [['schreibe','Den formen hör ihop med ”ich”. Vad händer med ändelsen i ”du wohnst”?'],['schreibt','Du är nära! Så säger man om någon annan. Vilken bokstav saknas före t?'],['schreiben','Det betyder ”att skriva”. Vilken ändelse hör ihop med ”du”?'],['schreibs','Du är nära! Vilken bokstav saknas på slutet?']],
    ['Vilken ändelse har verbet med ”du” i första raden?','Ta bort -e från ”schreibe” och sätt dit samma ändelse som i ”wohnst”.'],
    'Med ”du” slutar de flesta verb på -st: ”du wohnst, du schreibst”. ”Schreibst du auch gern?” betyder ”Skriver du också gärna?”.', 'Jämför ”wohne” och ”wohnst”. Gör samma sak med ”schreibe”.', TYS(null, 'ich wohne – du wohnst', '—Ich schreibe gern. ___ du auch gern?')),
  V('Finn bor i norra Tyskland och träffar Nele. När på dagen är det?', 'På kvällen',
    [['På morgonen','”Moin” liknar ”morgon”. Men vad säger Finn om tiden i nästa mening?'],['Mitt på dagen','Vilket ord för en del av dagen säger Finn?']],
    ['Vilket ord säger något om tiden på dagen?','Det räcker inte att lyssna på det första ordet. Vad kommer efter ”schön heute”?'],
    '”Heute Abend” betyder ”i kväll”. ”Moin!” liknar ”morgon”, men i norra Tyskland säger många det hela dagen.', HOR('Moin, Nele! Es ist schön heute Abend. Wie geht’s?')),
  L('Ordna samtalet.', ['—Aus Vaduz. Das ist in Liechtenstein.', '—Ja. Ich heiße Mert.', '—Hallo! Bist du neu hier?', '—Hallo, Mert! Woher kommst du?'], 'CBDA',
    ['Vilken replik kan man säga till någon man inte känner?','Namnet Mert används i en av hälsningarna. Vad måste ha hänt innan dess?'],
    'Någon frågar om Mert är ny (C). Mert svarar och säger sitt namn (B). Den andra använder namnet och frågar varifrån Mert kommer (D). Mert svarar (A).', 'När kan den andra personen använda namnet Mert? ”Woher” betyder ”varifrån”. Vilken replik svarar på det?'),
  V('Vilken mening stämmer med de två profilerna?', 'Yara bor i staden som Theo kommer från',
    [['Theo är yngre än Yara','Yara är ”elf”. Vilket tal står hos Theo, och är det mer eller mindre?'],['Yara och Theo bor i samma stad','Vad står efter ”wohne in” hos var och en?']],
    ['Vilka städer står hos Yara, och vilka står hos Theo?','Skilj på ”wohne in” och ”komme aus”. Vilken stad finns i båda texterna?'],
    'Yara bor i Graz, och Theo ”kommt aus Graz”. Theo är tolv och Yara elva. Graz ligger i Österrike och Basel i Schweiz.',
    TYS('Zwei Profile', 'Yara: Ich bin elf. Ich wohne in Graz.', 'Theo: Ich bin zwölf. Ich wohne in Basel, aber ich komme aus Graz.')),
  E('Du undrar om Frieda är tolv år. Vilken fråga är rätt byggd?', 'Ist Frieda zwölf?',
    [['Hat Frieda zwölf?','Ordföljden stämmer. Men har eller är man sina år på tyska?'],['Ist zwölf Frieda?','Verbet står rätt. Men vad brukar komma direkt efter verbet: personen eller åldern?']],
    ['Vad står först i en fråga som man kan svara ja eller nej på?','Två saker ska stämma: verbet ”är” ska stå först, och sedan kommer personen.'],
    'I en ja- och nejfråga står verbet först och personen sedan: ”Ist Frieda zwölf?” Åldern säger man med ”sein”: ich bin, du bist, sie ist.')
];

omrade({
  arskurs:6, amne:'tyska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[1] },
    { del:DEL, spar:1, uppgift:A1[4] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[7] },
    { del:DEL, spar:3, uppgift:A3[1] },
    { del:DEL, spar:3, uppgift:A3[2] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Hallo! Ich heiße …',
  forklaring:[
    'På tyska hälsar man med ”Hallo!” eller ”Guten Tag!”. Sitt namn säger man med [[ich heiße]]: ”Ich heiße Ida.” Vill man veta vad en kompis heter frågar man [[wie heißt du?]]',
    'Åldern säger man med ”ich bin”: ”Ich bin neun” eller ”Ich bin neun [[Jahre alt|jahre alt]]”. ”[[Ich wohne in|ich wohne in]] Bremen” betyder ”jag bor i Bremen”, och ”[[ich komme aus]] Polen” betyder ”jag kommer från Polen”.',
    'Det finns två ord för ”du”. Till kompisar och familj säger man [[du]]. Till vuxna man inte känner säger man [[Sie|sie]], med stor bokstav. När man går säger man [[Tschüss|tschüss]] eller ”Bis bald!”.',
    'Alla substantiv skrivs med stor bokstav: ”der Name, die Stadt, das Jahr”.'
  ],
  exempel:{ titel:'Exempel: Så presenterar sig en påhittad person', steg:[
    'Hälsa: ”Guten Tag!”',
    'Säg namnet: ”Ich heiße Oskar.”',
    'Säg åldern med ”jag är”: ”Ich bin acht Jahre alt.”',
    'Säg var personen bor: ”Ich wohne in Salzburg.”',
    'Säg hejdå: ”Tschüss!”'
  ] },
  ord:{
    'ich heiße':'jag heter',
    'wie heißt du?':'vad heter du? Ordagrant: hur heter du?',
    'jahre alt':'år gammal. Ett år heter ”das Jahr”.',
    'ich wohne in':'jag bor i',
    'ich komme aus':'jag kommer från',
    'du':'du, till en kompis eller någon i familjen',
    'sie':'Med stor bokstav, ”Sie”: ett artigt ”du”. Med liten bokstav: hon eller de.',
    'tschüss':'hejdå',
    'freut mich':'trevligt att träffas',
    'die stadt':'staden'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'de',
    uppgift:'En påhittad person ska bo på ett sommarläger. Skriv lappen som personen sätter på sin dörr, så att de andra på lägret får veta vem som bor där. Skriv på tyska, 3–5 meningar. Hitta på allt: namn, ålder och stad.',
    checklista:['Har du skrivit 3–5 meningar?','Börjar lappen med en hälsning?','Står det vad personen heter och hur gammal personen är?','Står det var personen bor eller varifrån personen kommer?'],
    exempel:'Hallo! Ich heiße Wolke. Ich bin …',
    modell:{
      1:'Hallo! Ich heiße Ole. Ich bin elf. Ich wohne in Kiel.',
      2:'Guten Tag! Mein Name ist Zoe. Ich bin zwölf Jahre alt. Ich komme aus Österreich. Bis bald!',
      3:'Servus! Ich heiße Valentin und bin elf Jahre alt. Ich komme aus Liechtenstein, aber ich wohne in Bern. Mein Hund heißt Socke. Und wie heißt du?'
    }
  }
}
  }
});

})();
/* === SLUT: kommunikationens-innehall === */

/* === OMRÅDE: lyssna-och-lasa-reception === */
/* === OMRÅDE: lyssna-och-lasa-reception === */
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
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak6-siffror';

const A1 = [
  V('Du har tagit en kölapp i ett bageri. Vilket nummer ropas upp?', '42',
    [['24','Du hör båda siffrorna. Men vilken hör ihop med ”zig”, alltså tiotalet?'],['52','Entalet stämmer. 50 heter ”fünfzig”. Vilket tiotal hör du sist?']],
    ['Vilken del av talet kommer först på tyska: entalet eller tiotalet?','”Zwei-und-vierzig”: dela talet vid ”und”. Vad är varje del?'],
    '”Zweiundvierzig” är ”zwei” (2) och ”vierzig” (40). Det blir 42. Man säger entalet först, men skriver tiotalet först med siffror.', HOR('Nummer zweiundvierzig, bitte!')),
  S('Vilket tal saknas? Skriv det med ett tyskt ord.', 'acht', [],
    [['8','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['åtta','Så skriver man på svenska. Vad heter talet efter ”sieben”?'],['ach','Du är nära! Vilken bokstav saknas på slutet?'],['atch','Du är nära! I vilken ordning står bokstäverna i mitten?'],['achtzehn','Det är 18. Hur många ben har en spindel?'],['sechs','Så många ben har en myra. Har en spindel fler eller färre?']],
    ['Vad är det som räknas i meningen?','”Eine Spinne” är en spindel och ”Beine” är ben. En spindel har två ben fler än en myra.'],
    '”Eine Spinne hat acht Beine” betyder ”En spindel har åtta ben”.', 'Hur många ben har en spindel? Räkna upp till det talet på tyska.', TYS(null, 'Eine Spinne hat ___ Beine.')),
  V('Du ska till en övning på ett museum. På biljetten står det: ”Raum sechsundfünfzig”. Vilken dörr går du till?', '56',
    [['65','65 är ”fünfundsechzig”. Vilken del slutar på -zig här?'],['16','16 är ”sechzehn”. Hör ”fünfzig” till ett tal under eller över tjugo?']],
    ['Vilken del av ordet är tiotalet?','Tiotalen slutar på -zig. Leta upp den delen i ordet.'],
    '”Sechsundfünfzig” är 6 och 50, alltså 56. ”Der Raum” betyder rummet.'),
  E('Någon bokstaverar ett namn. Vad heter personen?', 'Juna',
    [['Guna','G heter ”ge”. Vad heter den första bokstaven som du hör?'],['Yuna','Y heter ”Ypsilon” på tyska. Vad heter den första bokstaven som du hör?']],
    ['Vad heter den första bokstaven?','”Jot” är namnet på en bokstav som kommer efter i i alfabetet.'],
    '”Jot” är j. Sedan kommer u, n och a. ”Man schreibt das so” betyder ”Man skriver det så”.', HOR('Man schreibt das so: Jot, u, en, a.')),
  N('Hur många frukter ligger i korgen? Skriv svaret med siffror.', 18,
    [[17,'”Sechs” är 6 och ”zwölf” är 12. Vad blir de tillsammans?'],[8,'”Zwölf” är 12, inte 2. Vad blir det då?'],[72,'Ska talen multipliceras eller läggas ihop?']],
    ['Vilka två tal står i texten?','Skriv talen med siffror först. ”Zwölf” är två mer än tio.'],
    '”Zwölf” är 12 och ”sechs” är 6. 12 + 6 = 18, som heter ”achtzehn”. ”Der Korb” är korgen.', TYS(null, 'Im Korb sind zwölf Äpfel und sechs Birnen.')),
  V('Du säger ett ovanligt namn. Någon frågar: ”Wie schreibt man das?” Vad gör du?', 'Säger en bokstav i taget',
    [['Säger namnet en gång till','Då hör personen samma sak igen. Vad betyder ”schreibt”?'],['Säger vad namnet betyder','Frågan handlar inte om betydelsen. Vad betyder ”schreibt”?']],
    ['Vilket ord i frågan liknar ”skriver”?','Personen vill kunna skriva namnet rätt. Vad behöver personen höra då?'],
    '”Wie schreibt man das?” betyder ”Hur skriver man det?”. Då bokstaverar man. Det heter ”buchstabieren”.'),
  S('Räkna tio i taget. Vilket tal saknas? Skriv det med ett tyskt ord.', 'dreißig', [],
    [['30','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['dreizehn','Det är 13. Vilken ändelse har tiotalen?'],['dreizig','Du är nära! Det här tiotalet slutar inte på -zig som de andra. Vilket ljud har det i stället?'],['drei','Det är 3. Vad ska läggas till för att det ska bli ett tiotal?'],['dreisig','Du är nära! Ljudet är skarpare. Vilken bokstav, eller vilka två, brukar man skriva då?']],
    ['Med hur mycket ökar talen varje gång?','Talet börjar som 3 men får en ändelse på fyra bokstäver.'],
    'Talen är 10, 20, 30 och 40. De flesta tiotal slutar på -zig, men 30 heter ”dreißig”.', 'Talen ökar med tio. Hur börjar 3 på tyska, och vilken ändelse får tiotalet?', TYS(null, 'zehn, zwanzig, ___, vierzig')),
  V('Du skriver ordet ”Straße”. Någon säger: ”Mit Eszett!” Vilken bokstav menar personen?', 'ß',
    [['s','S heter ”es”. Vad kommer efter ”es” i namnet?'],['z','Z heter ”Zett”. Vad kommer före ”zett” i namnet?']],
    ['Vilken bokstav finns i ”Straße” men inte i det svenska alfabetet?','Namnet är hopsatt av två bokstäver: ”es” och ”zett”.'],
    'ß heter ”Eszett” och låter som ett skarpt s. I Schweiz skriver man ss i stället: ”Strasse”.'),
  V('Du är på bio. Vilka platser har du?', '14 och 15',
    [['4 och 5','4 är ”vier” och 5 är ”fünf”. Vilken ändelse hör du efter dem?'],['40 och 50','40 är ”vierzig” och 50 är ”fünfzig”. Slutar talen du hör på -zig eller -zehn?']],
    ['Vilken ändelse har de två sista talen?','”Zehn” är tio. ”Vierzehn” är alltså fyra och tio.'],
    '”Vierzehn und fünfzehn” är 14 och 15. ”Saal neun” är salong 9. ”Die Plätze” är platserna.', HOR('Der Film ist in Saal neun. Ihre Plätze sind vierzehn und fünfzehn.'))
];

const A2 = [
  V('Du sitter på tåget till Innsbruck. Hur många minuter tar resan?', '73',
    [['37','37 är ”siebenunddreißig”. Vilket av talen slutar på -zig i det du hör?'],['63','Entalet stämmer. 60 är ”sechzig”. Vilket tiotal hör du?']],
    ['Vilken del hör du först, och är det ental eller tiotal?','Skriv entalet längst till höger när du hör det. Vänta sedan på tiotalet.'],
    '”Dreiundsiebzig” är 3 och 70, alltså 73. ”Die Fahrt dauert …” betyder ”Resan tar …”.', HOR('Die Fahrt nach Innsbruck dauert dreiundsiebzig Minuten.')),
  S('Vad blir talet? Skriv det med ett enda tyskt ord.', 'einundzwanzig', [],
    [['einsundzwanzig','Du är nära! ”Eins” tappar en bokstav när det sitter ihop med ett tiotal. Vilken?'],['21','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['zwanzigundein','Delarna stämmer. Men vilken del säger man först på tyska?'],['zwanzigeins','Så byggs talet på svenska. Vilken del säger man först på tyska, och vilket litet ord står emellan?'],['einzwanzig','Du är nära! Vilket litet ord står mellan entalet och tiotalet?'],['ein und zwanzig','Delarna och ordningen stämmer. Ska det vara tre ord eller ett?']],
    ['Vad blir summan med siffror?','Börja med entalet, sätt dit ”und” och sist tiotalet. Allt skrivs ihop.'],
    '20 + 1 = 21, ”einundzwanzig”: ein + und + zwanzig. ”Eins” blir ”ein” när det sitter ihop med ett tiotal.', 'Räkna ut summan först. I vilken ordning kommer entalet, ”und” och tiotalet?', TYS(null, 'zwanzig + eins = ___')),
  V('Omar hör ”achtundsechzig” och skriver 86. Vad har Omar glömt?', 'Att entalet sägs först',
    [['Att ”sechzig” är 80','Vilket tal börjar ”sechzig” på: 6 eller 8?'],['Att ”und” betyder minus','”Und” betyder ”och”. Vad händer med de två delarna?']],
    ['Vilket tal menar personen som säger ”achtundsechzig”?','”Acht” är 8 och ”sechzig” är 60. Vilken siffra ska stå till vänster?'],
    '”Achtundsechzig” är 8 och 60, alltså 68. Tyskan säger entalet först, men med siffror skriver man tiotalet först.'),
  E('Vilket efternamn bokstaverar personen?', 'Wolf',
    [['Volf','V heter ”Vau” och låter som ”fau”. Vilken bokstav heter ”We”?'],['Wolff','Början stämmer. Hur många gånger hör du ”ef”?']],
    ['Vad heter den första bokstaven?','”We” låter ungefär som det svenska namnet på v. Men vilken bokstav är det på tyska?'],
    '”We” är namnet på w. Bokstaven v heter ”Vau”. ”Der Wolf” betyder också ”vargen”.', HOR('Mein Name ist kurz: We, o, el, ef.')),
  V('Tre kompisar spelar ett sällskapsspel. Vem har flest poäng?', 'Selma',
    [['Nick','”Siebenunddreißig” har en sjua. Men är den ental eller tiotal?'],['Ida','”Siebenundsechzig” är nära. Vilket tiotal har Ida, och vilket har Selma?']],
    ['Vilket tiotal har var och en?','Titta på slutet av varje tal. Det bestämmer mest.'],
    'Nick har 37, Selma har 73 och Ida har 67. Selma har flest. ”Die Punkte” betyder poängen.', TYS('Die Punkte', 'Nick: siebenunddreißig', 'Selma: dreiundsiebzig', 'Ida: siebenundsechzig')),
  E('Du skriver ordet ”Vater” (pappa). En kompis frågar: ”Mit Ef oder mit Vau?” Titta på ordet. Vad svarar du?', 'Mit Vau.',
    [['Mit Ef.','Så låter ordet. Men vilken bokstav står först när du ser det?'],['Mit We.','”We” är namnet på w. Vilken bokstav står först i ordet?']],
    ['Vilken bokstav står först i ordet?','Man hör ett f-ljud i ordet. Därför frågar kompisen. Vad heter bokstaven du ser?'],
    '”Vater” skrivs med v, som heter ”Vau”. V låter ofta som f på tyska, till exempel i ”Vater” och ”vier”.'),
  N('Hur många sidor har personen kvar att läsa? Skriv svaret med siffror.', 48,
    [[39,'Boken har 98 sidor, inte 89. Vilken siffra är tiotalet i ”achtundneunzig”?'],[58,'Räkna från 50 till 98. Hur många tiotal är det?'],[50,'Det är sidan personen är på nu. Hur många är kvar?']],
    ['Vilket tal är hela boken, och vilket är sidan nu?','Skriv talen med siffror. ”Achtundneunzig” är 8 och 90.'],
    'Boken har 98 sidor och personen är på sidan 50. 98 − 50 = 48. ”Die Seite” betyder sidan.', HOR('Das Buch hat achtundneunzig Seiten. Ich bin jetzt auf Seite fünfzig.')),
  S('Vilket tal saknas? Skriv det med ett tyskt ord.', 'siebzehn', [],
    [['siebenzehn','Du är nära! 7 tappar en bit när det sitter ihop med ”zehn”. Vilken bit?'],['17','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['siebzig','Det är 70. Vilken ändelse har talen mellan 13 och 19?'],['zehnsieben','Delarna stämmer nästan. Vilken del kommer först på tyska?'],['sieben','Det är 7. Vad ska läggas till så att det blir tio mer?']],
    ['Vilket tal ligger mitt emellan 16 och 18?','Jämför med 16: ”sechs” blir ”sech-” före ”zehn”. Något liknande händer här.'],
    'Talen är 15, 16, 17 och 18. ”Sieben” tappar -en framför ”zehn”: ”siebzehn”.', 'Talen ökar med ett. Hur blir 7 när det sitter ihop med ”zehn”?', TYS(null, 'fünfzehn, sechzehn, ___, achtzehn')),
  E('Du bokstaverar ordet ”Jazz” för någon som talar tyska. Vad säger du?', 'Jot, a, Zett, Zett',
    [['Ge, a, Zett, Zett','Slutet stämmer. Men ”Ge” är namnet på g. Vad heter j?'],['Jot, a, Es, Es','Början stämmer. Men ”Es” är namnet på s. Vad heter z?']],
    ['Vilka bokstäver finns i ordet?','J och z har namn som låter annorlunda än på svenska. Kontrollera dem en i taget.'],
    'J heter ”Jot”, a heter ”a” och z heter ”Zett”.')
];

const A3 = [
  N('Hur många platser på tåget är upptagna? Skriv svaret med siffror.', 15,
    [[37,'Så många platser är ”frei”, lediga. Hur många är då upptagna?'],[25,'Räkna från 37 till 52 en gång till. Hur långt är det till 40, och sedan till 52?'],[89,'Ska talen läggas ihop? Vad betyder ”frei”?']],
    ['Vilket tal är alla platser, och vilket är de lediga?','Skriv talen med siffror. ”Frei” betyder ledig. Vad är kvar när de lediga är borta?'],
    'Vagnen har 52 platser och 37 är lediga. 52 − 37 = 15 är upptagna.', HOR('Der Wagen hat zweiundfünfzig Plätze. Siebenunddreißig Plätze sind frei.')),
  V('Du ringer till ett vandrarhem. Vilket rum får du?', '523',
    [['533','Hör du samma siffra två gånger på slutet?'],['503','Noll heter ”null”. Vad kan det andra ordet vara?']],
    ['Vilka siffror är du säker på?','Personen säger ett ord för en siffra så att den inte ska låta som ”drei”. Vilken siffra liknar ”drei” när man hör den?'],
    '”Zwo” är samma sak som ”zwei”. Många säger så i telefon, för att ”zwei” och ”drei” låter ungefär lika.', HOR('Hallo, hier ist die Jugendherberge. Ihr Zimmer hat die Nummer fünf, zwo, drei.')),
  S('Byt plats på siffrorna i talet. Vilket tal får du? Skriv det med ett tyskt ord.', 'dreiundachtzig', [],
    [['achtunddreißig','Det är talet du började med. Vilken siffra är tiotalet när de har bytt plats?'],['83','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['achtzigunddrei','Delarna stämmer. Vilken del säger man först på tyska?'],['achtundreißig','Skriv talet med siffror först. Vad blir det när siffrorna byter plats?'],['dreizehnundachtzig','Du är nära! Hur heter 3 utan ”zehn”?'],['achtzigdrei','Så byggs talet på svenska. Vilken del säger man först på tyska?']],
    ['Vilket tal är ”achtunddreißig” med siffror?','Byt plats på siffrorna. Säg sedan det nya entalet först, ”und” och sist tiotalet.'],
    '”Achtunddreißig” är 38. Med siffrorna i omvänd ordning blir det 83: ”dreiundachtzig”.', 'Skriv talet med siffror och byt plats på dem. Vilken siffra säger man nu först?', TYS(null, 'achtunddreißig')),
  E('Adam har skrivit tre tal med ord. Bara ett är rätt skrivet. Vilket?', 'sechsundsiebzig',
    [['sechszehn','”Sechs” tappar en bokstav framför ”zehn”. Vilken?'],['siebenzig','”Sieben” tappar en bit framför ”zig”. Vilken?']],
    ['När blir ”sechs” och ”sieben” kortare?','De blir kortare framför ”zehn” och ”zig”. Vad händer framför ”und”?'],
    'Det heter ”sechzehn” (16) och ”siebzig” (70). Framför ”und” är ”sechs” helt: ”sechsundsiebzig” (76).'),
  E('En person heter Wieland. Den som skriver listan skriver ”Vieland”. Vad kan personen säga för att hjälpa till?', 'Mit We, nicht mit Vau.',
    [['Mit Vau, nicht mit We.','Då byter bokstäverna plats. Vad heter den bokstav som är rätt?'],['Mit We, nicht mit Ef.','Början stämmer. Men vilken bokstav står på listan?']],
    ['Vilken bokstav är rätt, och vilken bokstav har personen skrivit?','”Nicht” betyder ”inte”. Först säger man den rätta bokstaven, sedan den som blev fel.'],
    'W heter ”We” och v heter ”Vau”. ”Mit We, nicht mit Vau” betyder ”Med w, inte med v”.'),
  L('Ordna talen från det minsta till det största.', ['einundneunzig', 'neunzehn', 'neunundvierzig', 'vierundneunzig'], 'BCAD',
    ['Vilket av talen är mindre än tjugo?','Skriv talen med siffror. Nian är entalet i några av dem och tiotalet i andra.'],
    'Talen är 19 (B), 49 (C), 91 (A) och 94 (D).', 'Skriv varje tal med siffror. Vilken del slutar på -zig?'),
  S('Vilket tal är det? ”Größer als” betyder ”större än” och ”kleiner als” betyder ”mindre än”. Skriv talet med ett tyskt ord.', 'sechsunddreißig', [],
    [['dreiundsechzig','Du har rätt siffror. Men vilken av dem är tiotalet, om talet är under 40?'],['36','Talet stämmer. Hur skriver man det med ett ord på tyska?'],['sechsundvierzig','Är 46 mindre än 40?'],['dreißigsechs','Så byggs talet på svenska. Vilken del säger man först på tyska?'],['sechunddreißig','Du är nära! Framför ”und” tappar 6 ingenting. Hur skrivs det då?']],
    ['Mellan vilka två tal ligger talet?','Tiotalet får du av de två första meningarna och entalet av den sista. Säg entalet först.'],
    'Talet ligger mellan 30 och 40 och slutar på 6. Det är 36, ”sechsunddreißig”.', 'Skriv talet med siffror först. Vilket tiotal och vilket ental är det?', TYS('Ein Rätsel', 'Ich bin größer als dreißig.', 'Ich bin kleiner als vierzig.', 'Am Ende habe ich eine Sechs.')),
  N('Vilket trappsteg står personen på? Skriv svaret med siffror.', 31,
    [[62,'Det är alla steg i trappan. Var i trappan står personen?'],[13,'”Zweiundsechzig” är inte 26. Vilken del är tiotalet?'],[26,'Vilken del av ”zweiundsechzig” är tiotalet? Och var i trappan står personen?']],
    ['Hur många steg har hela trappan?','”Genau in der Mitte” betyder ”precis i mitten”. Hur stor del av stegen är det?'],
    '”Zweiundsechzig” är 62. Hälften är 31, ”einunddreißig”. ”Die Stufe” är trappsteget.', TYS(null, 'Die Treppe hat zweiundsechzig Stufen. Ich stehe genau in der Mitte.')),
  V('Någon läser upp ett tal långsamt. Du hör först ”vier” och skriver 4. Sedan hör du ”undsechzig”. Var ska sexan stå?', 'Till vänster om fyran',
    [['Till höger om fyran','Då blir det 46. Är ”sechzig” ental eller tiotal?'],['Ingenstans, talet är bara 4','Vad betyder ”und”? Är talet slut efter ”vier”?']],
    ['Vilken siffra är tiotalet i talet?','”Sechzig” är 60. Var skriver man tiotalet i ett tal med två siffror?'],
    '”Vierundsechzig” är 64. Ett bra knep är att lämna plats till vänster när man hör entalet.')
];

omrade({
  arskurs:6, amne:'tyska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[3] },
    { del:DEL, spar:2, uppgift:A2[4] },
    { del:DEL, spar:2, uppgift:A2[3] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[3] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Die Zahlen',
  forklaring:[
    'Talen från 0 till 12 är egna ord: ”null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf”. Från 13 till 19 slutar talen på ”zehn”, och 16 och 17 blir lite kortare: ”sechzehn, siebzehn”.',
    'De flesta tiotal slutar på -zig: ”zwanzig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig”. 30 heter ”dreißig”.',
    'Från 21 säger man entalet först: 25 är ”[[fünfundzwanzig]]”, fem och tjugo. Allt skrivs som ett ord.',
    'Att [[bokstavera|buchstabieren]] är att säga bokstävernas namn. Några låter annorlunda än på svenska, till exempel: j heter [[Jot|jot]], v heter [[Vau|vau]], w heter [[We|we]] och z heter [[Zett|zett]]. Vill du veta hur något skrivs frågar du ”Wie schreibt man das?”.'
  ],
  exempel:{ titel:'Exempel: Skriv ner ett tal du hör', steg:[
    'Du hör: ”Das Haus hat die Nummer siebenundachtzig.”',
    'Dela talet vid ”und”: ”sieben” och ”achtzig”.',
    'Entalet är 7 och tiotalet är 80.',
    'Skriv tiotalet först med siffror: 87.'
  ] },
  ord:{
    'die zahl':'talet, siffran',
    'die nummer':'numret, till exempel på ett hus eller en lapp',
    'der buchstabe':'bokstaven',
    'buchstabieren':'bokstavera, säga bokstäverna en i taget',
    'fünfundzwanzig':'25. ”Fünf” är 5, ”und” är och, ”zwanzig” är 20.',
    'jot':'namnet på bokstaven j',
    'vau':'namnet på bokstaven v. Det låter som ”fau”.',
    'we':'namnet på bokstaven w. Det låter som det svenska namnet på v.',
    'zett':'namnet på bokstaven z',
    'eszett':'namnet på bokstaven ß, ett skarpt s'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 }
}
  }
});

})();
/* === SLUT: lyssna-och-lasa-reception === */

/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
/* === OMRÅDE: tala-skriva-och-samtala-produktion-och-interaktion === */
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
/* ---- Språk (tyska). E och S är V och T för tyska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på tyska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'de', ...mer });
/* S(…som T…): eleven skriver på tyska. Svar utan omljud eller ß (och med ae, oe, ue, ss) och med liten bokstav godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'de', instr:'Skriv på tyska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Hallo! Ich heiße Omar.')). Texten visas om enheten saknar tysk röst */
const HOR = text => ({ audio:text, audioLang:'de' });
/* Tysk lästext: rubriken också på tyska (eller null). Luckor skrivs ___ */
const TYS = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'de') });
/* L(…som O…): ordna tyska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'de'), ...mer });

const DEL = 'tyska-ak6-vad-jag-tycker-om';

const A1 = [
  V('Du bjuder på te. Emre säger: ”Nein, danke. Ich mag Tee nicht.” Vad gör du?', 'Bjuder på något annat',
    [['Häller upp en kopp te till','Vilket ord sist i meningen ändrar betydelsen?'],['Väntar tills teet har svalnat','Säger Emre något om att teet är varmt? Vad betyder ”nicht”?']],
    ['Tycker Emre om te eller inte?','”Nicht” betyder ”inte”. Vad är det Emre inte tycker om?'],
    '”Ich mag Tee nicht” betyder ”Jag tycker inte om te”. På tyska står ”nicht” efter saken här.'),
  E('Vad passar i luckan?', 'mag',
    [['mage','Många verb har -e med ”ich”, till exempel ”ich spiele”. Men det här verbet är kortare. Hur blir det?'],['magst','Den formen hör ihop med ”du”. Vem är det som talar?']],
    ['Vem är det som talar: ”jag” eller ”du”?','Verbet ”mögen” (tycka om) är speciellt: med ”ich” har det ingen ändelse.'],
    '”Ich mag Schnee” betyder ”Jag tycker om snö”. Det heter ”ich mag” och ”du magst”.', TYS(null, 'Ich ___ Schnee.')),
  V('Vad gör personen gärna?', 'Lagar mat och målar',
    [['Bara lagar mat','Hur många saker säger personen? Vad betyder ”auch”?'],['Lagar mat men målar inte','Hör du ordet ”nicht” någonstans? Vad betyder ”auch”?']],
    ['Vilka två verb hör du?','”Auch” betyder ”också”. Vad säger det om den andra saken?'],
    '”Ich koche gern” betyder ”Jag lagar gärna mat” och ”Ich male auch gern” betyder ”Jag målar också gärna”.', HOR('Ich koche gern. Ich male auch gern.')),
  S('Vilket ord saknas? Det betyder ”spelar”.', 'spiele', ['ich spiele'],
    [['spielen','Det betyder ”att spela”. Vilken ändelse hör ihop med ”ich”?'],['spielst','Den formen hör ihop med ”du”. Vem är det som berättar?'],['spielt','Så säger man om någon annan. Vem är det som berättar?'],['spelar','Så skriver man på svenska. Det tyska ordet har ”ie” i mitten. Hur slutar det med ”ich”?'],['spiel','Du är nära! Vilken vokal slutar de flesta verb på med ”ich”?'],['speile','Du är nära! I vilken ordning står de två vokalerna i mitten?']],
    ['Vem är det som berättar i meningen?','Ordet börjar på sp- och har samma ändelse som ”ich wohne”.'],
    '”Ich spiele gern Schach” betyder ”Jag spelar gärna schack”. ”Gern” kommer efter verbet.', 'Ordet börjar på sp-. Vilken ändelse har verbet när det är ”ich”?', TYS(null, 'Ich ___ gern Schach mit Oma.')),
  E('En kompis säger: ”Ich bade gern!” Du badar också gärna. Vad svarar du?', 'Ich auch!',
    [['Du auch!','Då säger du att kompisen också gör det. Vem vill du berätta om?'],['Ich nicht!','Då säger du att du inte gör det. Badar du gärna i den här uppgiften?']],
    ['Vem ska svaret handla om, och är det ja eller nej?','Det ena ordet betyder ”jag” och det andra ”också”.'],
    '”Ich auch!” betyder ”Jag också!”. Tycker man tvärtom säger man ”Ich nicht”.'),
  V('Du är på besök och får en sked. Vad vill personen veta?', 'Om du tycker om soppan',
    [['Om du kan laga soppa','Då hade personen sagt ”kannst du”. Vad betyder ”ich mag”?'],['Om du har gjort soppan','Vilket verb hör du i frågan? Vad betyder ”ich mag”?']],
    ['Vilken del av det du hör är en fråga?','”Magst du …?” hör ihop med ”ich mag”. Vad betyder det?'],
    '”Magst du Kartoffelsuppe?” betyder ”Tycker du om potatissoppa?”. ”Probier mal!” betyder ”Smaka!”.', HOR('Hier, probier mal! Magst du Kartoffelsuppe?')),
  E('Theo tycker inte om att springa. Vilken mening passar?', 'Ich laufe nicht gern.',
    [['Ich laufe gern nicht.','Orden stämmer. Men vilket av dem ska komma först: ”nicht” eller ”gern”?'],['Ich nicht gern laufe.','Orden stämmer. Men på vilken plats i meningen står verbet på tyska?']],
    ['Var i en vanlig mening står verbet på tyska?','Verbet är nummer två i meningen. Sedan kommer ”inte gärna”, i samma ordning som på svenska.'],
    '”Ich laufe nicht gern” betyder ”Jag springer inte gärna”. Verbet står på plats två och ”nicht” före ”gern”.'),
  V('Nele ska besöka en djurpark. Vilka djur vill Nele troligen gå förbi snabbt?', 'Ormarna',
    [['Ugglorna','Står det ”mag” eller ”mag keine” före ”Eulen”?'],['Vargarna','Nämner Nele vargar? Vilka djur står i texten?']],
    ['Vilket litet ord visar att Nele inte tycker om något?','”Keine” betyder ungefär ”inga”. Vilket djur kommer efter det?'],
    '”Ich mag keine Schlangen” betyder ”Jag tycker inte om ormar”. Man kan också säga ”Ich mag Schlangen nicht”. ”Eulen” är ugglor.', TYS(null, 'Nele: Ich mag Eulen. Aber ich mag keine Schlangen.')),
  L('Gör en mening som betyder ”Jag cyklar gärna.” Börja med ”Ich”. ”Rad fahren” betyder ”cykla”.', ['gern', 'Ich', 'Rad', 'fahre'], 'BDAC',
    ['Vilket av orden är ett verb? Det ska stå på plats två.','”Gern” kommer direkt efter verbet här. Vilket ord blir då sist?'],
    'Meningen blir ”Ich fahre gern Rad.” Verbet ”fahre” står på plats två och ”gern” efter det.', 'Börja med ”Ich”. Vilket ord är verbet, och var ska det stå?')
];

const A2 = [
  E('Du tycker inte heller om dimma. Vad svarar du?', 'Ich auch nicht.',
    [['Ich auch.','Det betyder ”jag också”. Är personens mening positiv eller negativ?'],['Ich schon.','Så säger man när man tycker tvärtom, ungefär ”det gör jag”. Tycker ni olika?']],
    ['Säger personen något positivt eller negativt?','Du ska säga ”inte jag heller”. Vilka två saker behöver vara med: ”också” och …?'],
    '”Ich mag Nebel nicht” är negativt. Då säger man ”Ich auch nicht”, inte jag heller. ”Der Nebel” är dimma.', HOR('Ich mag Nebel nicht. Und du?')),
  S('Vilket ord saknas i frågan? Det betyder ”tycker om”.', 'Magst', ['Magst du'],
    [['mag','Du är nära! Den formen hör ihop med ”ich”. Vad läggs till när det är ”du”?'],['mögen','Det är verbets hela form. Hur blir det med ”du”? Vokalen ändras också.'],['magt','Du är nära! En bokstav saknas i ändelsen. Tänk på ”du heißt” och ”du kommst”. Vilken?'],['mags','Du är nära! Vilken bokstav saknas på slutet?'],['mögst','Ändelsen stämmer. Men vilken vokal har verbet i ”ich mag”?']],
    ['Vem riktar sig frågan till?','Ta formen som hör ihop med ”ich” och lägg till ändelsen för ”du”.'],
    'Med ”ich” heter det ”mag” och med ”du” får verbet -st på slutet. Frågan betyder ”Tycker du om serier?”.', 'Verbet börjar på M. Vilken ändelse hör ihop med ”du”?', TYS(null, '—___ du Comics?', '—Ja, sehr!')),
  V('Du och Emre ska dela rum på en klassresa. Vad ska du undvika?', 'Att ha lampan tänd på natten',
    [['Att spela musik på kvällen','Vad står det före ”Musik”? Vad betyder det?'],['Att låta Emre sova länge','”Ich schlafe gern lang” handlar om det. Betyder ”gern” något positivt eller negativt?']],
    ['Vilken mening har ordet ”nicht”?','”Die Nacht” är natten. Vad är det Emre inte tycker om då?'],
    '”Licht in der Nacht mag ich nicht” betyder ”Ljus på natten tycker jag inte om”. Musik på kvällen och att sova länge tycker Emre om.', TYS('Das bin ich', 'Ich bin Emre. Ich schlafe gern lang. Ich mag Musik am Abend. Licht in der Nacht mag ich nicht.')),
  E('Frieda åker gärna skridskor. Vad säger Frieda?', 'Ich laufe gern Schlittschuh.',
    [['Ich gern laufe Schlittschuh.','Orden stämmer. Men på vilken plats i meningen står verbet på tyska?'],['Ich mag laufe Schlittschuh.','”Ich mag” passar före en sak. Vilket ord passar ihop med ett verb som ”laufe”?']],
    ['Är det en sak eller något man gör?','När man gör något använder man verbet och ”gern”. Verbet står på plats två.'],
    '”Ich laufe gern Schlittschuh” betyder ”Jag åker gärna skridskor”. ”Schlittschuh laufen” är att åka skridskor.'),
  E('Vad passar i luckan?', 'mag',
    [['magt','Många verb slutar på -t med ”sie”, till exempel ”sie spielt”. Men det här verbet är speciellt. Hur blir det?'],['mögen','Så säger man om flera personer. Är det en syster eller flera?']],
    ['Handlar meningen om en person eller flera?','Verbet ”mögen” har samma form med ”ich” som med ”er” och ”sie”.'],
    '”Meine Schwester mag Erdbeeren” betyder ”Min syster tycker om jordgubbar”. ”Ich mag” och ”sie mag” är lika, utan ändelse.', TYS(null, 'Meine Schwester ___ Erdbeeren.')),
  V('Vilket ämne tycker personen mest om?', 'Historia',
    [['Fysik','Det nämns före ”aber”. Vilket ämne kommer efter ”mein Lieblingsfach ist”?'],['Idrott','”Sport” är idrott. Säger personen att det är ”Lieblingsfach”?']],
    ['Vilket ord betyder ”favoritämne”?','”Aber” betyder ”men”. Lyssna på det som kommer efter det ordet.'],
    '”Mein Lieblingsfach ist Geschichte” betyder ”Mitt favoritämne är historia”. ”Geschichte” kan också betyda ”berättelse”.', HOR('Ich mag Sport und Physik, aber mein Lieblingsfach ist Geschichte.')),
  S('Personen vill helst ha saft av de två. Vilket ord saknas? Det betyder ”hellre”.', 'lieber', [],
    [['liebe','Du är nära! Det betyder ”älskar”. Vilken bokstav saknas på slutet?'],['gern','Det betyder ”gärna” och finns redan i meningen. Vad heter ”hellre”?'],['am liebsten','Det betyder ”helst” och används när man väljer bland alla. Vilket ord jämför två saker?'],['mehr','Det betyder ”mer”. Vilket ord hör ihop med ”gern” som ”hellre” med ”gärna”?'],['leiber','Du är nära! I vilken ordning står de två vokalerna i mitten?'],['besser','Det betyder ”bättre”. Vilket ord hör ihop med ”gern” som ”hellre” med ”gärna”?']],
    ['Hur många drycker jämför personen?','Ordet börjar på l och är släkt med ”Liebe”, som betyder ”kärlek”.'],
    '”Gern – lieber – am liebsten” betyder ”gärna – hellre – helst”.', 'Ordet börjar på l och slutar på -er. Vad heter ”hellre”?', TYS(null, 'Ich trinke gern Tee, aber noch ___ trinke ich Saft.')),
  V('Jämför ”Ich singe gern” och ”Ich mag Lieder”. När passar ”gern”?', 'När man gör något',
    [['När det är flera saker','”Lieder” är flera sånger. Står ”gern” i den meningen?'],['När man pratar om sig själv','Båda meningarna börjar med ”Ich”. Vad är det då som skiljer dem åt?']],
    ['Vad är ”singe”, och vad är ”Lieder”?','Det ena är ett verb och det andra är ett substantiv. Vilket av dem står ”gern” efter?'],
    '”Gern” hör ihop med ett verb: ”Ich singe gern”, jag sjunger gärna. ”Mag” hör ihop med en sak: ”Ich mag Lieder”, jag tycker om sånger.'),
  V('Det regnar och ni är inne. Vad passar båda?', 'Att lösa gåtor',
    [['Att spela kort','Vilket svar får frågan om ”Karten”?'],['Att rita en karta','”Karten” liknar ett svenskt ord. Men vad gör man när man ”spielt Karten”?']],
    ['Vad säger den andra personen efter ”aber”?','”Nicht so gern” betyder ”inte så gärna”. Vilken sak nämns i stället?'],
    '”Ich mag Rätsel” betyder ”Jag tycker om gåtor”. ”Karten spielen” är att spela kort. Den som frågar svarar ”Ich auch!”.', TYS(null, '—Spielst du gern Karten?', '—Nein, nicht so gern. Aber ich mag Rätsel.', '—Oh, ich auch!'))
];

const A3 = [
  V('Vem tycker precis tvärtom mot Jannik?', 'Nele',
    [['Karim','Vad skriver Karim om ”Hitze”? Är det samma sak som Jannik skriver?'],['Ingen av dem','Skriv upp vad Jannik tycker om och inte tycker om. Finns det någon som har bytt plats på dem?']],
    ['Vad tycker Jannik om ”Winter” och om ”Hitze”?','”Die Hitze” är hetta. Tvärtom betyder att båda sakerna ska vara omvända.'],
    'Jannik tycker om vinter men inte hetta. Nele tycker om hetta men inte vinter. Karim tycker likadant som Jannik.',
    TYS('Sommer oder Winter?', 'Jannik: Ich mag den Winter. Ich mag Hitze nicht.', 'Nele: Ich mag Hitze. Den Winter mag ich nicht.', 'Karim: Hitze mag ich nicht. Der Winter ist super!')),
  V('Du vill ge personen en burk som blir uppskattad. Vilken väljer du helst?', 'Marmelad',
    [['Honung','Den kommer på andra plats. Vilka ord visar vad personen tycker allra mest om?'],['Nötkräm','Den kommer efter ”gern”. Finns det något som personen tycker ännu mer om?']],
    ['I vilken ordning kommer orden ”gern”, ”lieber” och ”am liebsten”?','De betyder ”gärna, hellre, helst”. Vad hör ihop med det starkaste ordet?'],
    '”Am liebsten Marmelade” betyder ”helst marmelad”. ”Honig” är honung.', HOR('Ich esse gern Nusscreme, lieber Honig und am liebsten Marmelade.')),
  S('Vilken fråga har kompisen ställt? Skriv tre ord. Använd samma verb som i svaret och ”gern”.', 'Tanzt du gern?', ['Tanzt du auch gern?', 'Tanzt du gerne?', 'Tanzt du auch gerne?'],
    [['tanze du gern','Du är nära! Ändelsen -e hör ihop med ”ich”. Vilken hör ihop med ”du”?'],['tanzst du gern','Du är nära! Verbets stam slutar på z. Då behövs inget s till. Hur blir det?'],['tanzest du gern','Så kunde man skriva förr. I dag är ordet kortare. Hur blir det?'],['du tanzt gern','Orden stämmer. Men vad står först i en fråga med svaret ja eller nej?'],['tanzen du gern','Det är verbets hela form. Vilken ändelse hör ihop med ”du”?'],['magst du tanzen','Så kan man också fråga, men här ska du använda ”gern”. Vilken form får verbet ”tanzen” med ”du”?']],
    ['Kompisen får ett svar som börjar med nej. Vad står först i en sådan fråga?','Verbet får -t med ”du” när stammen slutar på z, precis som i ”du heißt”.'],
    '”Tanzt du gern?” betyder ”Dansar du gärna?”. Verbet står först och ”gern” sist.', 'Börja med verbet. Vilken ändelse får ”tanze” när det är ”du”?', TYS(null, '—___', '—Nein, ich tanze nicht gern. Und du?')),
  E('Vilken mening säger samma sak som ”Ich mag Rosinen nicht”?', 'Ich mag keine Rosinen.',
    [['Ich mag nur Rosinen.','”Nur” betyder ”bara”. Tycker personen om russin då?'],['Ich mag auch Rosinen.','”Auch” betyder ”också”. Tycker personen om russin då?']],
    ['Tycker personen om russin eller inte?','På tyska kan man neka på två sätt: med ”nicht” efter saken eller med ett annat ord före saken.'],
    '”Ich mag keine Rosinen” och ”Ich mag Rosinen nicht” betyder båda ”Jag tycker inte om russin”. ”Keine” står här före substantivet.'),
  E('En av meningarna i texten är inte rätt. Vilken?', 'Ich mag klettere gern.',
    [['Ich mag Berge.','”Berge” är en sak, alltså berg. Passar ”mag” med en sak?'],['Ich lese auch gern Comics.','Var står verbet, och var står ”gern”? Är det något som stör?']],
    ['Hur många verb har varje mening?','Man väljer ett sätt: ”mag” och en sak, eller ett verb och ”gern”.'],
    'Det ska vara ”Ich klettere gern”, jag klättrar gärna. ”Mag” och ”klettere” är två böjda verb, och då blir det ett för mycket.', TYS(null, 'Ich mag Berge. Ich mag klettere gern. Ich lese auch gern Comics.')),
  E('En kompis har bakat en kaka med nötter. Du tycker inte så mycket om nötter men vill svara vänligt. Vad säger du?', 'Danke, aber ich esse Nüsse nicht so gern.',
    [['Nein, ich mag deinen Kuchen überhaupt nicht!','”Überhaupt nicht” betyder ”inte alls”. Hur känns det för den som har bakat?'],['Danke, ich esse Nüsse sehr gern. Lecker!','Tonen är vänlig. Men stämmer det med vad du tycker?']],
    ['Två saker ska stämma: vad du tycker och hur det låter. Vilket svar klarar båda?','”Nicht so gern” är mjukare än ”nicht”. Vilket ord kan man börja med för att vara vänlig?'],
    '”Danke, aber …” betyder ”Tack, men …”. ”Nicht so gern” betyder ”inte så gärna” och låter vänligare än bara ”nicht”.'),
  V('Det är januari och det ligger snö. Vad gör personen helst nu?', 'Åker skidor',
    [['Cyklar','Vilken årstid hör ihop med ”Rad”?'],['Går på bio','Nämner personen bio? Vilka två saker hör du?']],
    ['Vilken årstid är det när det ligger snö, och vad säger personen om den?','Personen säger en sak om ”Sommer” och en sak om ”Winter”.'],
    '”Im Winter fahre ich lieber Ski” betyder ”På vintern åker jag hellre skidor”. ”Fahren” används både för cykel och skidor.', HOR('Im Sommer fahre ich gern Rad. Aber im Winter fahre ich lieber Ski.')),
  E('Regeln är: ”das Essen – mein Lieblingsessen”, ”die Farbe – meine Lieblingsfarbe”. Staden heter ”die Stadt”. Vad passar i luckan?', 'Meine Lieblingsstadt',
    [['Mein Lieblingsstadt','Vilken artikel har ”Stadt”, och vad händer då med ”mein”?'],['Meine Stadtliebling','Orden har bytt plats. Vilken del kommer först i ”Lieblingsessen”?']],
    ['Är det ett der-, die- eller das-ord?','Den sista delen av ordet bestämmer artikeln. Med ”die” får ”mein” en ändelse.'],
    '”Die Stadt” ger ”meine Lieblingsstadt”. Med ”der” och ”das” heter det ”mein”: ”mein Lieblingstier”. Luzern ligger i Schweiz.', TYS(null, '___ ist Luzern.')),
  L('Ordna samtalet. Den som frågar först heter Mila.', ['—Echt? Was spielst du lieber?', '—Spielst du gern Geige?', '—Ich auch! Komm, wir spielen zusammen!', '—Nein, gar nicht gern.', '—Klavier! Klavier spiele ich sehr gern.'], 'BDAEC',
    ['Vilken replik är en fråga som man kan börja med?','”Echt?” betyder ”verkligen?”. Vad måste någon ha sagt före det? Och vad svarar man på ”was”?'],
    'Mila frågar om fiol (B) och får ett nej (D). Mila undrar vad kompisen hellre spelar (A). Svaret är piano (E), och det spelar Mila också gärna (C).', 'Två av replikerna är frågor. Vilket svar hör ihop med ”gern”, och vilket hör ihop med ”was”?')
];

omrade({
  arskurs:6, amne:'tyska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[3] },
    { del:DEL, spar:3, uppgift:A3[1] },
    { del:DEL, spar:3, uppgift:A3[7] }
  ],
  delar:{
[DEL]: {
  titel:'Tyska: Ich mag …',
  forklaring:[
    'Om en sak säger man [[ich mag]]: ”Ich mag Kakao.” Tycker man inte om saken säger man ”Ich mag Kakao nicht”. En kompis frågar man ”Magst du …?”.',
    'Om något man gör använder man verbet och [[gern]]: ”Ich schwimme gern” betyder ”Jag simmar gärna”. Verbet står på plats två och ”gern” kommer efter. Med ”inte” blir det ”Ich schwimme nicht gern”.',
    'Tycker du likadant säger du [[Ich auch|ich auch]]. Tycker du inte om det säger du [[Ich nicht|ich nicht]]. Du kan också visa att du blir förvånad: [[Echt?|echt]]',
    'Med ordet [[Lieblings-|lieblings-]] visar du vad som är din favorit: ”mein Lieblingstier”.'
  ],
  exempel:{ titel:'Exempel: ”mag” eller ”gern”?', steg:[
    'Du vill säga att du tycker om bönor och att du gärna bakar.',
    'Bönor är en sak: ”die Bohnen”. Då passar ”mag”: ”Ich mag Bohnen.”',
    'Baka är något man gör: ”backen”. Då passar ”gern”: ”Ich backe gern.”',
    'Sätt ihop dem med ”und”: ”Ich mag Bohnen und ich backe gern.”'
  ] },
  ord:{
    'ich mag':'jag tycker om (en sak, ett djur eller en person)',
    'gern':'gärna. Man säger också ”gerne”.',
    'lieber':'hellre',
    'am liebsten':'helst',
    'ich auch':'jag också',
    'ich nicht':'inte jag',
    'echt':'verkligen? på riktigt?',
    'lieblings-':'favorit-. ”Das Lieblingsessen” är favoritmaten.',
    'der nebel':'dimman',
    'das rätsel':'gåtan'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'de',
    uppgift:'Ett påhittat husdjur ska bo hos en ny familj i en vecka. Skriv djurets meddelande till familjen på tyska, 3–5 meningar. Skriv som om djuret själv berättar vad det tycker om och inte tycker om.',
    checklista:['Har du skrivit 3–5 meningar?','Finns det en mening med ”ich mag”?','Finns det en mening med ett verb och ”gern”?','Finns det något som djuret inte tycker om?'],
    exempel:'Hallo! Ich bin eine Katze. Ich mag …',
    modell:{
      1:'Ich bin eine Katze. Ich mag Fisch. Ich schlafe gern. Ich mag Wasser nicht.',
      2:'Hallo! Ich heiße Pip und bin ein Papagei. Ich mag Äpfel, aber ich mag keine Bananen. Ich singe gern am Morgen. Magst du Musik?',
      3:'Guten Tag, liebe Familie! Ich bin Bruno, der Hund. Ich spiele gern im Garten, aber am liebsten schlafe ich auf dem Sofa. Ich mag Katzen nicht so sehr. Mein Lieblingsessen ist Käse!'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
