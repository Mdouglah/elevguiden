/* ==========================================================
   ELEVGUIDEN – FRANSKA ÅRSKURS 6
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak6-presentera';

const A1 = [
  E('Du kliver in i en hiss. Där står en äldre person som du inte känner. Vad passar att säga?', 'Bonjour !',
    [['Salut !','Så säger man till kompisar och familj. Känner du personen i hissen?'],['Au revoir !','Kommer du eller går du? När säger man det här?']],
    ['Ska du hälsa eller säga hejdå, och känner du personen?','Det finns en vardaglig hälsning och en som passar till alla. Vilken väljer du här?'],
    '”Bonjour !” betyder ”god dag” och passar till alla. ”Salut !” är vardagligt, och ”Au revoir !” säger man när man går.'),
  V('En programledare i radio hälsar på lyssnarna. I vilken stad bor Nadia?', 'Dakar',
    [['Genève','Nadia hälsar på lyssnarna där. Vilken stad kommer efter ”j’habite à”?'],['Det säger Nadia inte','Lyssna på den sista meningen. Vad betyder ”j’habite à”?']],
    ['Vilka ord betyder ”jag bor i”?','Du hör två städer. Den ena hälsar Nadia på. Vad säger Nadia om den andra?'],
    '”J’habite à Dakar” betyder ”Jag bor i Dakar”. Dakar är huvudstad i Senegal. Nadia hälsar på lyssnarna i Genève i Schweiz.', HOR('Bonjour, Genève ! Ici Nadia. J’habite à Dakar.')),
  E('Adèle säger sitt namn. Vad passar i luckan?', 'Je m’appelle',
    [['Je me appelle','Orden stämmer. Men vad händer med ”me” när nästa ord börjar på en vokal?'],['Je appelle','Det betyder att man ringer eller ropar på någon. Vilket litet ord saknas?']],
    ['Vad skiljer de tre svaren åt?','Två vokaler möts mellan ”me” och ”appelle”. Då försvinner den ena och ett tecken kommer i stället.'],
    '”Je m’appelle Adèle” betyder ”Jag heter Adèle”. ”Me” blir ”m’” före en vokal.', FRA(null, '— Bonjour ! ___ Adèle.')),
  V('Ett litet barn har en tröja med text. Vad berättar tröjan?', 'Barnet är sex år',
    [['Barnet har sex syskon','”J’ai” betyder ”jag har”. Men vad betyder ”ans”?'],['Barnet har nummer sex i laget','Vilket ord står efter talet? Vad betyder det?']],
    ['Vad betyder ordet efter talet?','”Ans” betyder ”år”. På franska har man sina år.'],
    '”J’ai six ans” betyder ordagrant ”jag har sex år”. På svenska säger man ”jag är sex år”.', FRA(null, 'J’ai six ans !')),
  S('Vilket ord saknas i svaret? Det betyder ”tack”.', 'merci', ['merci beaucoup'],
    [['mercy','Du är nära! Vilken vokal slutar det franska ordet på?'],['merce','Du är nära! Vilken vokal slutar det franska ordet på?'],['tack','Så säger man på svenska. Det franska ordet börjar på m. Vilket är det?'],['bien','Det ordet finns redan i svaret. Vad säger man för att vara artig?'],['pardon','Det betyder ”förlåt” eller ”ursäkta”. Vilket ord betyder ”tack”?']],
    ['Vad säger man gärna när någon frågar hur man mår?','Ordet har fem bokstäver, och den första är m.'],
    '”Ça va bien, merci” betyder ”Det är bra, tack”. ”Et toi ?” betyder ”Och du?”.', 'Ordet har fem bokstäver och börjar på m. Vad säger man när någon har varit vänlig?',
    FRA(null, '— Salut, Noé ! Ça va ?', '— Ça va bien, ___. Et toi ?')),
  V('Bilal har lämnat ett röstmeddelande. När ses ni igen?', 'I morgon',
    [['I kväll','Då säger man ”à ce soir”. Vilket ord kommer efter ”à” här?'],['Nästa vecka','Då säger man ”à la semaine prochaine”. Vad betyder ”demain”?']],
    ['Vilken del av meddelandet är ett hejdå?','”À” och ett ord för tiden betyder ”vi ses …”. Ordet ”demain” är dagen efter i dag.'],
    '”À demain !” betyder ”Vi ses i morgon!”. ”À bientôt !” betyder ”Vi ses snart!”.', HOR('Salut, c’est Bilal ! J’ai ton livre. À demain !')),
  E('Du letar efter en present till en kompis lillasyster och vill veta hur gammal hon är. Vad frågar du henne?', 'Tu as quel âge ?',
    [['Tu habites où ?','”Où” betyder ”var”. Är det en plats du vill veta?'],['Tu t’appelles comment ?','Då svarar hon med sitt namn. Vad är det du vill veta?']],
    ['Vad är det du vill veta: ett namn, en plats eller en ålder?','På franska har man sina år. Vilken fråga har verbet ”har”?'],
    '”Tu as quel âge ?” betyder ordagrant ”Du har vilken ålder?”. Hon kan svara med ”J’ai … ans”.'),
  E('Zélie frågar en kompis: ”Tu habites où ?” Vilket svar passar inte?', 'J’ai neuf ans.',
    [['À Nantes, et toi ?','Man kan svara kort med bara platsen. Är det en plats som nämns här?'],['J’habite à Nantes.','Verbet är samma som i frågan. Passar det inte då?']],
    ['Vad vill Zélie veta?','”Où” betyder ”var”. Vilket svar säger inget om en plats?'],
    '”Tu habites où ?” betyder ”Var bor du?”. ”J’ai neuf ans” svarar på en annan fråga, den om ålder.'),
  L('Ordna telefonsamtalet.', ['— Salut, Malo ! C’est Inès.', '— Ah, Inès ! Ça va ?', '— Allô ?'], 'CAB',
    ['Vad säger man först när telefonen ringer?','Hur kan Malo veta vem som ringer? Vilken replik måste då komma före?'],
    'Den som svarar säger ”Allô ?” (C). Inès hälsar och säger vem det är (A). Då kan Malo använda namnet (B). ”Allô” säger man bara i telefon.', 'Vilken replik säger man bara i telefon? När får Malo veta att det är Inès?')
];

const A2 = [
  V('En person frågar ”Tu t’appelles comment ?” och en annan frågar ”Comment tu t’appelles ?”. Vad är skillnaden?', 'Bara ordföljden är olika',
    [['Den andra frågar hur du mår','”Comment” betyder ofta ”hur”. Men vad betyder ”tu t’appelles” i båda frågorna?'],['Den andra är mer artig','Vilket ord visar artighet på franska? Finns det i någon av frågorna?']],
    ['Vilka ord finns i de båda frågorna?','Jämför orden ett och ett. Har något bytts ut, eller har det bara flyttats?'],
    'Båda betyder ”Vad heter du?”. Frågeordet kan stå först eller sist. Det finns också ”Comment t’appelles-tu ?”, som man mest ser i skrift.'),
  S('Två personer chattar. Skriv verbet som saknas. Det är samma verb som i första meningen, men med ”tu”.', 'habites', ['tu habites'],
    [['habite','Den formen hör ihop med ”je”. Vilken bokstav får verbet på slutet med ”tu”?'],['habitez','Den formen hör ihop med ”vous”. Vilken ändelse har verbet med ”tu”?'],['habiter','Det betyder ”att bo”. Vilken ändelse har verbet med ”tu”?'],['habits','Du är nära! Det betyder ”kläder”. Vilken vokal saknas?'],['habitent','Så skriver man om flera andra. Vilken ändelse hör ihop med ”tu”?']],
    ['Vem handlar frågan om: den som skriver eller den som läser?','Titta på ”tu t’appelles”. Vilken bokstav slutar verbet på där?'],
    '”Et toi, tu habites où ?” betyder ”Och du, var bor du?”. Med ”tu” slutar verbet på -s. Det syns i skrift men hörs inte.', 'Verbet är samma som i ”j’habite”. Vilken bokstav lägger man till med ”tu”?',
    FRA(null, 'Moi, j’habite à Lausanne.', 'Et toi, tu ___ où ?')),
  E('Marius kommer från Namur men har flyttat till Lille. Vad passar i luckorna?', 'de … à',
    [['à … de','Orden är rätt, men i vilken ordning? Vad hör ihop med ”viens”?'],['de … de','Början stämmer. Men vad säger man före staden man bor i?'],['à … à','Slutet stämmer. Men vilket ord betyder ”från”?']],
    ['Vilken stad kommer Marius från, och var bor Marius nu?','”Je viens” hör ihop med ordet för ”från”. ”J’habite” hör ihop med ordet för ”i” före en stad.'],
    '”Je viens de Namur, mais j’habite à Lille” betyder ”Jag kommer från Namur, men jag bor i Lille”. Namur ligger i Belgien och Lille i Frankrike.', FRA(null, 'Je viens ___ Namur, mais j’habite ___ Lille.')),
  E('Yann ställer två frågor. Vilket svar passar till båda?', 'Ça va, merci. J’ai treize ans.',
    [['Ça va, merci. Je m’appelle Lou.','Början svarar på den första frågan. Vad vill Yann veta sedan?'],['J’ai treize ans et j’habite à Brest.','Åldern stämmer. Men frågar Yann var du bor?']],
    ['Vilka två frågor hör du?','Den ena gäller hur du mår. Lyssna på ordet ”âge” i den andra.'],
    '”Ça va ?” betyder ”Hur är det?” och ”Tu as quel âge ?” betyder ”Hur gammal är du?”. ”Moi, c’est Yann” är ett vardagligt sätt att säga sitt namn.', HOR('Salut ! Moi, c’est Yann. Ça va ? Tu as quel âge ?')),
  V('Du hjälper till på en turnering och hittar ett borttappat deltagarkort. Vilket förnamn ropar du?', 'Awa',
    [['Kouassi','”Nom” liknar ”namn”. Men vilket ord på kortet har ”pré-” som betyder ”före”?'],['Abidjan','Vad betyder ordet ”ville”? Är det en person eller en plats?']],
    ['Vilken rad på kortet visar förnamnet?','”Nom” är efternamnet här. Vilket ord ser ut som ”för-namn”?'],
    '”Le prénom” är förnamnet och ”le nom” är efternamnet. ”La ville” är staden. Abidjan är den största staden i Elfenbenskusten.', FRA('Carte de joueuse', 'Nom : Kouassi', 'Prénom : Awa', 'Âge : 12 ans', 'Ville : Abidjan')),
  S('Elliot fyller tolv år i dag. En granne frågar: ”Tu as quel âge maintenant ?” Skriv Elliots svar med tre ord.', 'J’ai douze ans', ['J’ai 12 ans', 'Moi, j’ai douze ans', 'douze ans', '12 ans', 'Maintenant, j’ai douze ans', 'J’ai douze ans maintenant'],
    [['je suis douze ans','”Je suis” betyder ”jag är”. Vilket verb finns i grannens fråga?'],['je suis douze','”Je suis” betyder ”jag är”. Vilket verb finns i grannens fråga?'],['j’ai douze','Nästan hela svaret är klart! Vilket ord för ”år” behövs också på franska?'],['je ai douze ans','Du är nära! Vad händer med ”je” före en vokal?'],['j’ai douze an','Du är nära! Är det ett år eller flera?'],['j’ai deux ans','”Deux” är 2. Vilket ord är 12?'],['tu as douze ans','Så säger grannen till Elliot. Hur börjar Elliot när svaret handlar om ”jag”?']],
    ['Vilket verb använder grannen i frågan?','Säg ”jag har”, sedan talet och sist ordet för ”år”.'],
    'På franska har man sina år: ”J’ai douze ans.” Ordet ”ans” måste vara med.', 'Använd samma verb som i frågan, fast med ”je”. Vilka två ord kommer sedan?'),
  V('Du och två kompisar står vid en busshållplats. En elev i er ålder frågar er: ”Vous habitez ici ?” Varför säger eleven ”vous”?', 'Ni är flera personer',
    [['Ni är vuxna','Vad står det om åldern i frågan? Kan ”vous” betyda något mer än ett artigt ”du”?'],['Eleven talar om några andra','Vem ska svara på frågan? Är det ni eller några andra?']],
    ['Hur många är det som får frågan?','”Vous” har två användningar. Den ena är ett artigt ”du”. Vilken är den andra?'],
    '”Vous” betyder ”ni”, när man talar till flera, eller ett artigt ”du” till en vuxen. Till en enda kompis säger man ”tu”.'),
  V('”Ça va” står två gånger i dialogen. Vad betyder det varje gång?', 'Först en fråga, sedan ett svar',
    [['Först hej, sedan hejdå','Går någon av dem därifrån? Vilket tecken står efter ”Ça va” i början?'],['Samma fråga båda gångerna','Titta på tecknen i slutet. Är båda frågetecken?']],
    ['Vilket tecken står efter ”Ça va” i varje replik?','Samma två ord kan både fråga hur det är och berätta att det är bra.'],
    '”Ça va ?” betyder ”Hur är det?” och ”Ça va” betyder ”Det är bra”. I tal hörs frågan på att rösten går upp.', FRA(null, '— Bonsoir, Tom. Ça va ?', '— Oui, ça va. Et vous, madame ?')),
  E('Du har köpt ett vykort i en affär och ska gå. Vad passar att svara?', 'Merci, à vous aussi !',
    [['Bonjour, ça va ?','Så börjar man ett samtal. Är du på väg in eller ut?'],['Enchanté, madame !','Så säger man när någon har presenterat sig. Har personen sagt sitt namn?']],
    ['Vad önskar personen dig?','”Bonne journée” hör man när någon går, ungefär ”ha en bra dag”. Hur önskar du samma sak tillbaka?'],
    '”Bonne journée !” betyder ”Ha en bra dag!”. ”La journée” är dagen, inte en resa. ”À vous aussi” betyder ”detsamma”, med artigt ”vous”.', HOR('Voilà votre carte. Au revoir et bonne journée !'))
];

const A3 = [
  V('Hur många år äldre är Lina än Sami?', '3 år',
    [['4 år','”Quatorze” liknar ”quatre”. Men vilket tal är ”quatorze”?'],['14 år','Så gammal är Lina. Hur gammal är Sami, och vad blir skillnaden?']],
    ['Vilka två åldrar hör du, och vem hör till vilken?','”J’ai” handlar om Sami. ”Elle a” handlar om systern. Räkna ut skillnaden.'],
    'Sami är elva (”onze”) och Lina är fjorton (”quatorze”). 14 − 11 = 3. ”Ma sœur” betyder ”min syster”.', HOR('Je m’appelle Sami. J’ai onze ans. Voici ma sœur Lina. Elle a quatorze ans.')),
  V('Nina säger ”Salut” i slutet av samtalet. Vad menar Nina?', 'Hejdå',
    [['Hej','Så betyder ordet i den första repliken. Kommer Nina eller går Nina i slutet?'],['Tack','Det heter ”merci”. Vad händer precis innan Nina säger ”Salut”?']],
    ['Vad händer i samtalet precis före det sista ordet?','Ninas buss kommer. Vad säger man då?'],
    '”Salut” kan betyda både ”hej” och ”hejdå”. ”Mon bus arrive” betyder ”min buss kommer”. Sammanhanget visar vad som menas.', FRA(null, '— Salut, Nina ! Ça va ?', '— Oui, mais mon bus arrive. Salut !')),
  E('En ledare på ett läger behöver tre uppgifter om varje deltagare. Läs listan och Kims meddelande. Vilken fråga ska ledaren skicka till Kim?', 'Tu as quel âge ?',
    [['Tu habites où ?','Leta efter ”j’habite à” i meddelandet. Finns svaret redan där?'],['Tu t’appelles comment ?','Leta efter ”je m’appelle” i meddelandet. Finns svaret redan där?']],
    ['Vilka tre saker står i listan?','Stryk det som Kim redan har skrivit. Vilket ord i listan är kvar?'],
    'Listan har namn, ålder och stad. Kim skriver sitt namn och sin stad men inte sin ålder. Moncton ligger i östra Kanada, där många talar franska.', FRA('La liste : nom, âge, ville', 'Bonjour ! Je m’appelle Kim Roy. J’habite à Moncton. À bientôt !')),
  E('Vilken form av verbet passar i luckan?', 'a',
    [['as','Den formen hör ihop med ”tu”. Vem handlar meningen om?'],['est','Det betyder ”är”. Säger man så om ålder på franska?'],['ai','Den formen hör ihop med ”je”. Vem handlar meningen om?']],
    ['Handlar meningen om jag, du eller någon annan?','Två saker ska stämma: verbet ”har” och formen som hör ihop med ”il” och ”elle”.'],
    '”Il a seize ans” betyder ”Han är sexton år”. Verbet ”avoir” (ha) heter ”j’ai, tu as, il a, elle a”.', FRA(null, 'Voici Idriss, le frère de Jade. Il ___ seize ans.')),
  S('Skriv kompisens fråga på franska. Den betyder ”Varifrån kommer du?”.', 'Tu viens d’où ?', ['Tu viens d’où', 'D’où viens-tu ?', 'D’où viens tu ?', 'D’où tu viens ?', 'Tu es d’où ?', 'D’où es-tu ?', 'D’où es tu ?', 'D’où est-ce que tu viens ?', 'Et toi, tu viens d’où ?', 'Toi, tu viens d’où ?'],
    [['tu viens où','Du är nära! Så frågar man vart någon vill följa med. Vilket litet ord för ”från” saknas?'],['tu habites où','Då frågar man var någon bor. Vilket verb finns i svaret?'],['tu viens de où','Du är nära! Vad händer med ”de” före en vokal?'],['tu vient d’où','Du är nära! Vilken ändelse har verbet med ”tu”?'],['je viens d’où','Då frågar man om sig själv. Vilket ord betyder ”du”?'],['où tu viens','Du har verbet och frågeordet. Vilket litet ord för ”från” saknas?']],
    ['Vilket verb finns i svaret, och hur slutar det med ”tu”?','”Från” och ”var” skrivs ihop med en apostrof. De kan stå sist i frågan.'],
    '”Tu viens d’où ?” betyder ”Varifrån kommer du?”. Verbet slutar på -s med både ”je” och ”tu”. ”D’où viens-tu ?” går också bra. Rabat är huvudstad i Marocko.', 'Använd verbet från svaret och ordet ”où”. Vad behöver stå före ”où” för att det ska betyda ”varifrån”?',
    FRA(null, '— ___', '— Moi, je viens de Rabat.')),
  E('Karine är ny ledare i teatergruppen. Vilken fråga passar att ställa till Karine sedan?', 'Tu habites où, Karine ?',
    [['Vous habitez où, madame ?','Så är man artig mot en okänd vuxen. Men vad föreslår Karine att ni ska säga?'],['Elle habite où, Karine ?','Då frågar man någon annan om en person. Vem ska få frågan?']],
    ['Vilket litet ord vill Karine att ni använder?','”On se dit …” betyder ”vi säger … till varandra”. Vilket ord för ”du” hör du sedan?'],
    '”On se dit « tu », d’accord ?” betyder ”Vi säger du till varandra, okej?”. Många vuxna får ”vous” först, men de kan själva föreslå ”tu”.', HOR('Bonjour ! Moi, c’est Karine. On se dit « tu », d’accord ?')),
  L('Någon letar efter Gaspard på en fest. Ordna samtalet.', ['— De rien. Bonne soirée !', '— Pardon, tu es Gaspard ?', '— Ah, merci, Basile !', '— Non, moi, c’est Basile. Gaspard est là-bas.'], 'BDCA',
    ['Vilken replik är en fråga?','”De rien” betyder ”varsågod” eller ”ingen orsak”. Vad måste någon ha sagt före det?'],
    'Någon frågar om det är Gaspard (B). Basile säger sitt namn och visar var Gaspard är (D). Personen tackar Basile (C), och Basile svarar ”De rien” (A).', 'Hur börjar man när man letar efter någon? När får personen veta namnet Basile?'),
  V('Flora har skrivit tre meningar. En behöver ändras. Vilken, och varför?', 'Den tredje, för före en stad står ”à”',
    [['Den andra, för ålder säger man med ”je suis”','”J’ai” betyder ”jag har”. Vad säger man att man har på franska?'],['Den första, för ”m’appelle” ska vara två hela ord','Vad händer med ”me” före en vokal?']],
    ['Vad berättar Flora i varje mening?','Pröva meningarna en i taget: namn, ålder, stad. Vilka små ord brukar stå före en stad?'],
    'Det ska vara ”J’habite à Toulouse”. ”En” står före många länder, till exempel ”en Suisse”, men före en stad står ”à”.', FRA(null, '1. Je m’appelle Flora.', '2. J’ai dix ans.', '3. J’habite en Toulouse.')),
  E('Ett av meddelandena går till en kompis och det andra till en okänd vuxen. Vilket av orden passar i båda?', 'où',
    [['vous','Till vem är meddelandet med ”vous”? Vilket ord står i stället i det andra?'],['tu','Till vem är meddelandet med ”tu”? Vilket ord står i stället i det andra?'],['salut','Vilken hälsning använder den som skriver till en vuxen?']],
    ['Vilka ord ändras när man skriver till en vuxen i stället för en kompis?','Jämför de två frågorna ord för ord. Vad är precis lika?'],
    '”Où” betyder ”var” och är samma ord till alla. ”Salut” och ”tu” passar till en kompis, ”bonjour” och ”vous” till en okänd vuxen.', FRA(null, 'Salut, Léon ! Tu habites où ?', 'Bonjour, monsieur. Vous habitez où ?'))
];

omrade({
  arskurs:6, amne:'franska', omrade:'kommunikationens-innehall', namn:'Kommunikationens innehåll',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[2] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:2, uppgift:A2[6] },
    { del:DEL, spar:3, uppgift:A3[1] },
    { del:DEL, spar:3, uppgift:A3[3] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: Salut ! Je m\'appelle …',
  forklaring:[
    'På franska hälsar man med [[Salut !|salut]] till en kompis och [[Bonjour !|bonjour]] till vem som helst. Sitt namn säger man med [[je m’appelle]]: ”Je m’appelle Colette.” Vill man veta vad en kompis heter frågar man ”Tu t’appelles comment ?”.',
    'Åldern säger man med ”jag har”: ”[[J’ai|j’ai … ans]] huit ans.” Var man bor säger man med [[j’habite à]]: ”J’habite à Rouen.” Varifrån man kommer säger man med [[je viens de]]: ”Je viens de Tunis.”',
    '”Du” heter [[tu]] till kompisar och familj. Till en vuxen man inte känner säger man [[vous]]. ”Vous” betyder också ”ni”. När man går säger man [[Au revoir !|au revoir]]',
    'Före en vokal försvinner ofta ett e, och en apostrof kommer i stället: ”je” + ”ai” blir ”j’ai”. Det gäller också före h i ”habite”. Före ?, ! och : har franskan ett mellanrum.'
  ],
  exempel:{ titel:'Exempel: Så presenterar sig en påhittad person', steg:[
    'Hälsa: ”Bonjour !”',
    'Säg namnet: ”Je m’appelle Octave.”',
    'Säg åldern med verbet ”har”: ”J’ai huit ans.”',
    'Säg var personen bor: ”J’habite à Bastia.”',
    'Säg hejdå: ”Au revoir !”'
  ] },
  ord:{
    'salut':'hej, till någon man känner. Kan också betyda hejdå.',
    'bonjour':'god dag, hej. Passar till alla.',
    'je m’appelle':'jag heter',
    'j’ai … ans':'jag är … år. Ordagrant: jag har … år.',
    'j’habite à':'jag bor i (en stad)',
    'je viens de':'jag kommer från',
    'tu':'du, till en kompis eller någon i familjen',
    'vous':'ett artigt ”du” till en vuxen, eller ”ni” till flera',
    'au revoir':'hejdå',
    'enchanté, enchantée':'trevligt att träffas. En pojke skriver ”enchanté” och en flicka ”enchantée”. De låter lika.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'fr',
    uppgift:'En figur i ett nytt datorspel ska hälsa på den som startar spelet. Skriv på franska vad figuren säger, 3–5 meningar. Hitta på allt: namn, ålder och stad.',
    checklista:['Har du skrivit 3–5 meningar?','Börjar figuren med en hälsning?','Säger figuren sitt namn och sin ålder?','Säger figuren var den bor eller varifrån den kommer?'],
    exempel:'Salut ! Je m’appelle Pixel. J’ai …',
    modell:{
      1:'Salut ! Je m’appelle Nox. J’ai cent ans. J’habite à Paris.',
      2:'Bonjour ! Je m’appelle Tempête. J’ai quinze ans et j’habite à Québec. Et toi, tu t’appelles comment ? À bientôt !',
      3:'Salut ! Ça va ? Moi, c’est Comète et j’ai treize ans. Je viens de Kinshasa, mais j’habite à Monaco avec mon robot. Il s’appelle Boulon. Et toi, tu viens d’où ?'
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak6-siffror';

const A1 = [
  V('Du lyssnar på slutet av en basketmatch. Hur slutade matchen?', '20–13',
    [['20–3','3 heter ”trois”. Det andra talet börjar på samma sätt, men hur slutar det?'],['20–16','16 heter ”seize”. Hur börjar det andra talet som du hör?']],
    ['Vilka två tal hör du?','Talen från 11 till 16 slutar alla på -ze. Vilket av dem börjar som ”trois”?'],
    '”Vingt à treize” är 20–13. ”Treize” är 13, ”trois” är 3 och ”seize” är 16.', HOR('Le match est fini. Le score : vingt à treize !')),
  S('Bokstäverna i ett tal har blandats. Talet är mindre än tio. Skriv det med ett franskt ord.', 'huit', [],
    [['uhit','Du är nära! Vilken bokstav brukar vara tyst i början av franska ord?'],['hiut','Du är nära! De två vokalerna i mitten ska byta plats. Hur blir det då?'],['hui','Du är nära! Vilken av bokstäverna i rutan är inte med?'],['8','Talet stämmer. Hur skriver man det med bokstäver?'],['sept','Det är 7. Finns bokstäverna s och p i rutan?']],
    ['Vilka franska tal under tio har fyra bokstäver?','Räkna tyst på franska från fem till nio. Vilket av talen har både h och i?'],
    '”Huit” är 8. H är tyst, som i ”habiter”.', 'Räkna på franska från ett till nio. Vilket tal har precis de fyra bokstäverna i rutan?', FRA(null, 't – h – i – u')),
  V('Camille är elva år och vill åka berg-och-dalbana. Läs skylten. Vad gäller?', 'Camille får vänta ett år',
    [['Camille får åka nu','Vilket tal står på skylten? Är Camille så gammal?'],['Camille får vänta två år','13 heter ”treize”. Vilket tal står på skylten?']],
    ['Vilken ålder står på skylten?','”À partir de” betyder ”från och med”. Talet på skylten är släkt med ”deux”, som är 2.'],
    '”Douze ans” är tolv år. Camille är elva, så det är ett år kvar.', FRA('Montagnes russes', 'À partir de douze ans')),
  N('Du spelar ett brädspel. Din pjäs står på ruta 10 och du drar ett kort. Vilken ruta hamnar pjäsen på? Skriv svaret med siffror.', 16,
    [[6,'Så många steg ska pjäsen gå. Var stod pjäsen från början?'],[17,'7 heter ”sept”. Vilket tal står på kortet?'],[4,'Går pjäsen framåt eller bakåt? Vad betyder ”avance”?'],[20,'Vilket tal står på kortet: ”six” eller ”dix”?']],
    ['Hur många steg ska pjäsen gå, och åt vilket håll?','”Avance” betyder ”gå framåt”. Lägg ihop stegen med rutan där pjäsen står.'],
    '”Avance de six cases” betyder ”Gå sex rutor framåt”. 10 + 6 = 16.', FRA('Carte', 'Avance de six cases !')),
  V('Någon bokstaverar namnet på sin katt. Vad heter katten?', 'Gigi',
    [['Jiji','J heter ”ji” på franska. Vilket bokstavsnamn hör du två gånger före ”i”?'],['Gege','Det franska ”e” låter nästan som ett svenskt ö. Vilken vokal hör du?']],
    ['Vilka två bokstäver kommer om och om igen?','”Gé” är namnet på en bokstav och ”ji” på en annan. Det är tvärtom mot vad många tror.'],
    '”Gé” är bokstaven g och ”ji” är bokstaven j. Vokalen ”i” låter som på svenska. Katten heter Gigi.', HOR('Mon chat a un nom facile : gé, i, gé, i.')),
  E('”Accent aigu” är ett streck som lutar uppåt åt höger, som i ”é”. Vilket ord har ”accent aigu”?', 'école',
    [['mère','Här finns ett streck över e. Men åt vilket håll lutar det?'],['forêt','Här finns ett tak över e. Är det ett enda streck?']],
    ['Hur ser tecknet över e ut i varje ord?','Tecknen heter ”accent aigu”, ”accent grave” och ”accent circonflexe”. Jämför dem med é i frågan.'],
    '”École” (skola) har accent aigu: é. ”Mère” (mamma) har accent grave: è. ”Forêt” (skog) har accent circonflexe: ê.'),
  E('Personen i kassan säger ett pris, men du hann inte höra talet. Vad säger du?', 'Pardon, vous pouvez répéter ?',
    [['Pardon, ça s’écrit comment ?','Då får du veta hur något stavas. Är det stavningen du vill höra?'],['Merci, au revoir et à demain !','Då går du därifrån. Vet du vad du ska betala?']],
    ['Vad vill du att personen ska göra?','Ett av svaren har ett verb som liknar svenskans ”repetera”.'],
    '”Vous pouvez répéter ?” betyder ”Kan du säga det en gång till?”. Till en kompis säger man ”Tu peux répéter ?”.'),
  S('Hur mycket pengar har personen? Skriv talet med ett franskt ord.', 'trente', ['trente euros'],
    [['treize','Det är 13. Hur mycket är tre stycken tior?'],['trois','Så många sedlar är det. Hur mycket är de värda tillsammans?'],['trent','Du är nära! Vilken vokal saknas på slutet?'],['30','Uträkningen stämmer. Hur skriver man talet med bokstäver?'],['vingt','Det är två tior. Hur många sedlar har personen?']],
    ['Hur många sedlar är det, och vad är varje sedel värd?','Räkna tior: ”dix, vingt, …”. Nästa ord börjar på tr-.'],
    '”Trois billets de dix euros” är tre tiosedlar, alltså 30 euro: ”trente euros”.', 'Räkna tio i taget på franska: ”dix, vingt, …”. Vad kommer sedan?', FRA(null, 'J’ai trois billets de dix euros. J’ai ___ euros.')),
  V('Du har tre lotter. Vilken lott vinner?', '59',
    [['49','Slutet är rätt. Men 40 heter ”quarante”. Vilket tiotal hör du?'],['19','19 heter ”dix-neuf”. Vilket ord hör du före ”neuf”?']],
    ['Vilket tiotal hör du först?','Två av tiotalen är ”quarante” (40) och ”cinquante” (50). Vilket liknar ”cinq”?'],
    '”Cinquante-neuf” är 50 och 9, alltså 59. Tiotalet kommer först på franska, som på svenska.', HOR('Attention ! Le numéro gagnant est le cinquante-neuf.'))
];

const A2 = [
  E('Hur skriver man 31 med ord?', 'trente et un',
    [['trente-un','Så gör man med 32, 33 och de andra. Vad är speciellt när talet slutar på ett?'],['un et trente','Orden stämmer. Men vad kommer först på franska: tiotalet eller entalet?']],
    ['Vad händer på franska när ett tal slutar på 1?','Tänk på 21. Där står ett litet ord som betyder ”och” mellan tiotalet och ”un”.'],
    '21, 31, 41, 51 och 61 har ”et”: ”trente et un”. De andra får bindestreck: ”trente-deux”. I en nyare stavning skrivs också ”trente-et-un”.'),
  S('Hur många skor blir det? Skriv talet med ett franskt ord.', 'seize', ['seize chaussures'],
    [['huit','Så många par är det. Hur många skor är det i ett par?'],['six','Det är 6. Hur många skor blir åtta par?'],['dix-six','Så skulle det bli om 16 fungerade som 17. Men 11 till 16 har egna ord. Vilket är det?'],['treize','Det är 13. Hur många skor blir åtta par?'],['seise','Du är nära! Vilken bokstav har ”douze” och ”treize” före sista e?'],['16','Uträkningen stämmer. Hur skriver man talet med bokstäver?']],
    ['Hur många skor är det i ett par?','Räkna ut 8 gånger 2. Talet har ett eget ord som slutar på -ze.'],
    '”Une paire” är ett par. Åtta par är 16 skor: ”seize”. 17, 18 och 19 byggs av två delar, till exempel ”dix-neuf”.', 'Räkna ut hur många skor det är. Hur heter det talet på franska? Det slutar på -ze.', FRA(null, 'huit paires de chaussures = ___ chaussures')),
  V('Du är på ett museum med en ljudguide i örat. Vad ska du trycka på för att höra om statyn?', '43',
    [['34','Du hör en trea. Men vilket är tiotalet: ”trente” eller ”quarante”?'],['53','50 heter ”cinquante”. Vilket tiotal hör du?'],['40','Tiotalet stämmer. Kommer det något mer efter det?']],
    ['Vilket ord kommer efter ”tapez”?','Talet har två delar. Den första är tiotalet och liknar ”quatre”.'],
    '”Quarante-trois” är 40 och 3. ”Tapez” betyder ”tryck in”.', HOR('Voici une grande statue. Pour écouter son histoire, tapez quarante-trois.')),
  V('En spelfestival i Saint-Denis på ön Réunion har satt upp en affisch. Vilken dag kommer man för sent?', '30 juni',
    [['29 juni','Det är den sista dagen. Är det för sent då?'],['21 juni','Vilket av de två datumen är början och vilket är slutet?']],
    ['Vilket är det sista datumet på affischen?','”Du … au …” betyder ”från … till …”. Läs talet efter ”au”. Vad kommer efter det?'],
    '”Du vingt et un au vingt-neuf juin” betyder ”från den 21 till den 29 juni”. Den 30 juni är festivalen slut.', FRA('Festival du jeu', 'Saint-Denis, La Réunion', 'Du vingt et un au vingt-neuf juin')),
  V('Du får lösenordet till ett spel. Vad skriver du?', 'MOUTON',
    [['MUTON','Vokalen u finns med. Men vilken bokstav hör du före den?'],['MOTON','Hur många bokstäver hör du mellan ”emme” och ”té”?']],
    ['Hur många bokstäver säger personen?','Skriv en bokstav för varje namn du hör: ”emme” är m, ”té” är t och ”enne” är n.'],
    'Bokstäverna är m, o, u, t, o, n. ”Un mouton” är ett får. ”U” låter som ett svenskt y när man bokstaverar.', HOR('Le mot de passe, c’est : emme, o, u, té, o, enne.')),
  S('Talet är 47. Vilken del saknas? Skriv ett franskt ord.', 'sept', [],
    [['quatre','Det är 4. Tiotalet finns redan. Vilket är entalet i 47?'],['set','Du är nära! Vilken tyst bokstav saknas?'],['7','Siffran stämmer. Hur skriver man den med bokstäver?'],['six','Det är 6. Vilket är entalet i 47?'],['dix-sept','Det är 17. Hur mycket ska läggas till 40?']],
    ['Vilken del av talet finns redan?','40 är klart. Räkna från ”cinq” och framåt: två steg till.'],
    '47 är 40 + 7: ”quarante-sept”. Bokstaven p i ”sept” hörs inte.', 'Tiotalet är 40. Hur mycket är kvar till 47, och vad heter det på franska?', FRA(null, 'quarante-___')),
  V('Tre kompisar ska till samma bord på en spelkväll. Läs lappen. Vem går rätt?', 'Tom, som går till bord 14',
    [['Noor, som går till bord 4','4 heter ”quatre”. Hur slutar talet på lappen?'],['Ida, som går till bord 15','15 heter ”quinze” och är släkt med ”cinq”. Vilket tal är ordet på lappen släkt med?']],
    ['Vilket tal står på lappen?','Ordet slutar på -ze, så talet är större än tio. Vilket av talen 11 till 16 liknar ”quatre”?'],
    '”La table quatorze” är bord 14. ”Quatre” är 4 och ”quinze” är 15. ”Rendez-vous” betyder att man ska träffas.', FRA(null, 'Rendez-vous à la table quatorze !')),
  E('Hur bokstaverar du det franska ordet ”pomme” (äpple) för någon?', 'pé, o, deux emme, e',
    [['pé, o, double vé, e','”Double vé” är namnet på en enda bokstav. Vilken bokstav ser ut som två v?'],['pé, o, deux enne, e','Orden är nästan rätt. Men är det m eller n som är dubbelt?']],
    ['Vilken bokstav finns två gånger i ordet?','Säg talet två och sedan bokstavens namn. M heter ”emme” och n heter ”enne”.'],
    'Två likadana bokstäver säger man med ”deux”: ”deux emme”. ”Double vé” är bokstaven w.'),
  L('En person ringer till en biograf för att boka. Ordna samtalet.', ['— Ça s’écrit comment ?', '— Erre, o, i grec.', '— Bonjour ! C’est à quel nom ?', '— Merci, c’est noté !', '— Au nom de Roy.'], 'CEABD',
    ['Vilken replik kan man börja med?','”C’est à quel nom ?” betyder ”I vilket namn?”. När vill man veta stavningen: före eller efter att man har hört namnet?'],
    'Först frågar biografen efter ett namn (C) och får svaret Roy (E). Sedan kommer frågan om stavning (A) och svaret r, o, y (B). Sist säger biografen att det är antecknat (D). Y heter ”i grec”.', 'Vilken replik svarar på ”à quel nom” och vilken svarar på ”comment”?')
];

const A3 = [
  V('Du är på ett museum i Liège i Belgien. Hur många tavlor finns det?', '74',
    [['64','60 heter ”soixante”. Vilket tiotal hör du?'],['84','Tiotalet liknar ett tal under tio. Vilket?'],['47','Du hör en sjua och en fyra. Men vilket av talen är tiotalet?']],
    ['Vilket tal under tio hör du inuti tiotalet?','Jämför med ”cinq – cinquante”. Vad blir ”sept” med samma ändelse?'],
    '70 heter ”septante” i Belgien och Schweiz och ”soixante-dix” i Frankrike. ”Septante-quatre” är 74. ”Un tableau” är en tavla.', HOR('Bienvenue au musée ! Ici, il y a septante-quatre tableaux.')),
  S('I Schweiz säger någon ”nonante-trois”. Hur säger man samma tal i Frankrike? Skriv det med franska ord.', 'quatre-vingt-treize', ['quatre vingt treize', 'quatre-vingt treize', 'quatre vingt-treize'],
    [['quatre-vingt-trois','Du är nära! Det är 83. Vad lägger man till 80 för att få det här talet?'],['quatre-vingt-dix-trois','Du är nära! 10 och 3 blir ett eget ord på franska. Vilket?'],['quatre-vingts-treize','Du är nära! ”Vingts” har bara s när inget tal kommer efter. Hur blir det här?'],['93','Talet stämmer. Hur skriver man det med ord på franskt sätt?'],['soixante-treize','Det är 73. Vad bygger man 90-talen på i Frankrike?']],
    ['Vilket tal är ”nonante-trois” med siffror?','I Frankrike börjar man från 80, alltså 4 gånger 20. Hur mycket ska man lägga till?'],
    '”Nonante-trois” är 93. I Frankrike säger man 4 · 20 + 13: ”quatre-vingt-treize”. Båda sätten är riktig franska.', '”Neuf” är 9 och ”nonante” är 90. Hur bygger man talet från 80 på det sätt som används i Frankrike?'),
  V('I en högtalare i Lyon hör du bara början av ett tal: ”soixante-…”. Sedan brusar det. Vilket tal kan det inte vara?', '82',
    [['64','60 heter ”soixante”. Passar inte 60 + 4?'],['78','I Frankrike finns inget eget ord för 70 i det här talet. Hur bygger man det?']],
    ['Vilka tiotal börjar på ”soixante” i Frankrike?','Både 60-talen och 70-talen byggs från 60. Vad byggs 80-talen från?'],
    '64 är ”soixante-quatre” och 78 är ”soixante-dix-huit” (60 + 18). 82 börjar på ”quatre-vingt”. Därför är det bra att vänta på hela talet.'),
  V('Det ligger 75 kulor i en burk. Tre personer gissar. Vem är närmast?', 'Rose',
    [['Ali','Ali gissar 72. Hur långt är det till 75, och är någon närmare?'],['Luc','Luc säger ”quatre-vingt-cinq”. Vad blir 4 · 20 + 5?']],
    ['Vilka tre tal hör du?','Räkna ut varje tal: ”soixante-douze” är 60 + 12. Hur långt är det från varje gissning till 75?'],
    'Ali gissar 72 (3 ifrån), Rose 77 (2 ifrån) och Luc 85 (10 ifrån). ”Soixante-dix-sept” är 60 + 17.', HOR('Ali dit soixante-douze. Rose dit soixante-dix-sept. Luc dit quatre-vingt-cinq.')),
  S('”Cent” är 100 och ”moins” betyder minus. Räkna ut och skriv svaret med franska ord.', 'soixante et onze', ['soixante-et-onze', 'septante et un', 'septante-et-un'],
    [['soixante-onze','Du är nära! Tänk på hur 21 och 31 skrivs. Vilket litet ord saknas?'],['soixante et un','Du är nära! Det är 61. Hur mycket är kvar till svaret?'],['soixante-dix-un','Du är nära! 10 och 1 blir ett eget ord. Och vilket litet ord brukar komma med vid ett-tal?'],['71','Uträkningen stämmer. Hur skriver man talet med ord?'],['septante-un','Du är nära! Vilket litet ord har 21 och 31 mellan tiotalet och entalet?']],
    ['Vad är 100 − 29?','Börja på 60 och lägg till det som är kvar. Det här talet har samma lilla ord som 21 och 31.'],
    '100 − 29 = 71. I Frankrike säger man 60 och 11: ”soixante et onze”. I Belgien och Schweiz säger man ”septante et un”.', 'Räkna ut talet med siffror först. Hur bygger man det från 60? Tänk också på det lilla ordet i 21.', FRA(null, 'cent moins vingt-neuf = ___')),
  E('En person bokstaverar sitt förnamn med alla tecken. Vilken stavning är rätt?', 'Hélène',
    [['Hèléne','Båda tecknen finns med. Men vilket av dem hör du först: ”aigu” eller ”grave”?'],['Hélene','Det första tecknet stämmer. Säger personen något om det andra e:et också?']],
    ['Hur många e har namnet, och vad säger personen om vart och ett?','”Accent aigu” är é och ”accent grave” är è. Skriv en bokstav i taget.'],
    'Först kommer é (accent aigu), sedan è (accent grave) och sist ett e utan tecken. ”Hache” är bokstaven h.', HOR('Mon prénom, c’est : hache, e accent aigu, elle, e accent grave, enne, e.')),
  V('Många tal som slutar på 1 har ordet ”et”, till exempel ”vingt et un”. Ett av talen har det inte i Frankrike. Vilket?', '81',
    [['41','Det är ”quarante” och ”un”. Fungerar det inte som ”vingt et un”?'],['61','Det är ”soixante” och ”un”. Fungerar det inte som ”vingt et un”?']],
    ['Hur börjar vart och ett av talen på franska?','Två av talen har ett vanligt tiotal före ”un”. Det tredje byggs med gånger. Vilket?'],
    'Man säger ”quarante et un” och ”soixante et un”, men ”quatre-vingt-un” utan ”et”. Mönstret gäller alltså inte för 81.'),
  V('En nybörjare hör ”quatre-vingt-seize” och skriver 4, 20 och 16. Hur får man fram rätt tal?', 'Man räknar 4 · 20 + 16',
    [['Man räknar 4 + 20 + 16','Då blir det 40. Räcker det att lägga ihop, när ”quatre-vingts” är 80?'],['Man skriver bara det sista talet','Då försvinner början. Vad är ”quatre-vingts” ensamt?']],
    ['Vad är ”quatre-vingts” ensamt?','”Quatre-vingts” är fyra tjugor. Vad gör man sedan med det som är kvar?'],
    'Fyra tjugor är 80, och 80 + 16 = 96. I Schweiz och Belgien kan man i stället höra ”nonante-six”.'),
  N('Hur gammal blir personens farfar i morgon? Skriv svaret med siffror.', 80,
    [[79,'Så gammal är farfar i dag. Vad händer i morgon?'],[70,'Tiotalet är 60 + 10. Vad kommer efter ”dix” i texten?'],[69,'Du har räknat 60 + 9. Vilket ord står mellan dem?'],[78,'Fyller man år blir man äldre. Åt vilket håll ändras talet?']],
    ['Hur gammal är ”papi” i dag?','Räkna 60 + 19. ”Son anniversaire” betyder ”hans födelsedag”. När är den?'],
    '”Soixante-dix-neuf” är 60 + 10 + 9 = 79. I morgon fyller farfar år och blir 80, ”quatre-vingts”. ”Papi” betyder farfar eller morfar.', FRA(null, 'Papi a soixante-dix-neuf ans. Demain, c’est son anniversaire !'))
];

omrade({
  arskurs:6, amne:'franska', omrade:'lyssna-och-lasa-reception', namn:'Lyssna och läsa – reception',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:1, uppgift:A1[5] },
    { del:DEL, spar:2, uppgift:A2[2] },
    { del:DEL, spar:2, uppgift:A2[7] },
    { del:DEL, spar:3, uppgift:A3[2] },
    { del:DEL, spar:3, uppgift:A3[7] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: Les nombres',
  forklaring:[
    'Talen från 0 till 16 är egna ord: ”zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize”. Sedan bygger man: ”dix-sept” är 10 + 7. Tiotalen heter ”vingt, trente, quarante, cinquante, soixante”.',
    'Efter tiotalet kommer entalet: ”vingt-deux”. Är entalet ett säger man ”et” emellan: ”[[vingt et un]]”.',
    'Från 70 räknar man i Frankrike vidare från 60 och 80. 70 är 60 + 10: ”soixante-dix”. 80 är 4 · 20: ”quatre-vingts”. 90 är 80 + 10: ”quatre-vingt-dix”. I Belgien och Schweiz säger man [[septante]] och [[nonante]], och i delar av Schweiz ”huitante” för 80.',
    'Att [[bokstavera|épeler]] är att säga bokstävernas namn. G heter [[gé]], j heter [[ji]], y heter [[i grec]] och w heter ”double vé”. Vill du veta hur något skrivs frågar du ”[[Ça s’écrit comment ?|ça s’écrit comment]]”.'
  ],
  exempel:{ titel:'Exempel: Räkna ut ett tal du hör', steg:[
    'Du hör: ”J’ai quatre-vingt-six timbres.” Hur många frimärken är det?',
    'Börja med ”quatre-vingt”. Det är 4 · 20 = 80.',
    'Sedan kommer ”six”. Lägg till 6.',
    '80 + 6 = 86. Det är 86 frimärken.'
  ] },
  ord:{
    'vingt et un':'21. ”Et” betyder ”och”.',
    'septante':'70 i Belgien och Schweiz. I Frankrike säger man ”soixante-dix”.',
    'nonante':'90 i Belgien och Schweiz. I Frankrike säger man ”quatre-vingt-dix”.',
    'le numéro':'numret, till exempel på en lott eller ett hus',
    'épeler':'bokstavera, säga bokstäverna en i taget',
    'ça s’écrit comment':'hur skrivs det? hur stavas det?',
    'gé':'namnet på bokstaven g. Det låter ungefär ”sje” med mjukt, tonande ljud.',
    'ji':'namnet på bokstaven j. Det slutar på i.',
    'i grec':'namnet på bokstaven y',
    'l’accent aigu':'strecket i é. Ordet är maskulinum. ”L’accent grave” är strecket i è.'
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

/* ---- Språk (franska). E och S är V och T för franska svar ---- */
/* E(fråga, rätt, fel, ledtrådar, lösning, tillägg): flerval där alternativen är på franska */
const E = (prompt, ratt, fel, hints, solution, mer = {}) => V(prompt, ratt, fel, hints, solution, { optLang:'fr', ...mer });
/* S(…som T…): eleven skriver på franska. Svar utan accenter, ç och œ godkänns av appen, och rätt stavning visas */
const S = (prompt, answer, accept, fel, hints, solution, annars, mer = {}) => T(prompt, answer, accept, fel, hints, solution, annars, { svarLang:'fr', instr:'Skriv på franska.', ...mer });
/* Hörövning, sist i uppgiften: V('…', …, HOR('Salut ! Je m’appelle Omar.')). Texten visas om enheten saknar fransk röst */
const HOR = text => ({ audio:text, audioLang:'fr' });
/* Fransk lästext: rubriken också på franska (eller null). Luckor skrivs ___ */
const FRA = (rubrik, ...stycken) => ({ figure: FIG.lastext(rubrik, stycken, 'fr') });
/* L(…som O…): ordna franska rader */
const L = (prompt, rader, ratt, hints, solution, fel, mer = {}) => O(prompt, rader, ratt, hints, solution, fel, { figure: FIG.lastext(null, rader.map((r, i) => `${'ABCDE'[i]}. ${r}`), 'fr'), ...mer });

const DEL = 'franska-ak6-vad-jag-tycker-om';

const A1 = [
  V('Du ska hälsa på en granne. På dörren sitter en lapp. Vad gör du?', 'Pratar med låg röst',
    [['Ringer på många gånger','”J’aime” betyder ”jag tycker om”. Vad är det grannen tycker om?'],['Spelar musik i trappan','Vad är ”le silence”? Passar musik ihop med det?']],
    ['Vilket ord kommer efter ”j’aime”?','”Le silence” är tystnaden. Vad är då snällt att göra?'],
    '”J’aime le silence” betyder ”Jag tycker om tystnad”. Då passar det att prata med låg röst.', FRA(null, 'J’aime le silence. Merci !')),
  V('Du vill ta en promenad med personen. Vilken tid föreslår du?', 'På morgonen',
    [['På kvällen','Vilka små ord hör du runt ”aime” i den meningen?'],['Mitt på dagen','Vilka två tider på dagen nämner personen?']],
    ['Vilken del av dagen är personen glad åt?','”J’adore” är starkare än ”j’aime”. ”Je n’aime pas” betyder ”jag tycker inte om”.'],
    '”J’adore le matin” betyder ”Jag älskar morgonen”. ”Le soir” är kvällen, och den tycker personen inte om.', HOR('J’adore le matin ! Je n’aime pas le soir.')),
  S('Skriv ordet som saknas i frågan. Använd samma verb som i svaret.', 'aimes', ['tu aimes'],
    [['aime','Den formen hör ihop med ”je”. Vilken bokstav får verbet på slutet med ”tu”?'],['aimer','Det betyder ”att tycka om”. Hur slutar verbet med ”tu”?'],['adores','Ändelsen stämmer. Men vilket verb finns i svaret?'],['aims','Du är nära! Vilken vokal saknas före s?'],['aimez','Den formen hör ihop med ”vous”. Vilket ord för ”du” står i frågan?']],
    ['Vem handlar frågan om: ”jag” eller ”du”?','Med ”je” slutar verbet på -e. Med ”tu” får det en bokstav till, som i ”tu habites”.'],
    '”Tu aimes la montagne ?” betyder ”Tycker du om bergen?”. Verbet slutar på -e med ”je” och på -es med ”tu”, men det låter lika.', 'Titta på verbet i svaret. Vilken bokstav lägger du till när du går från ”jag” till ”du”?',
    FRA(null, '— Tu ___ la montagne ?', '— Oui, j’aime la montagne !')),
  V('Du och Marin ska till en ö. Man kan gå över en bro eller åka båt. Läs Marins meddelande. Vad väljer ni?', 'Bron',
    [['Båten','Vad betyder de två små orden runt ”aime”?'],['Det spelar ingen roll','Skriver Marin något om ett av sätten?']],
    ['Tycker Marin om det som står i meddelandet?','”Ne … pas” betyder ”inte” och står runt verbet.'],
    '”Je n’aime pas le bateau” betyder ”Jag tycker inte om att åka båt”. Då är bron bättre.', FRA(null, 'Marin : Je n’aime pas le bateau.')),
  V('Du har spelat upp en låt som du har gjort. Vad tycker personen?', 'Den är väldigt bra',
    [['Den är ganska tråkig','Vilket verb hör du? Är det positivt eller negativt?'],['Den borde vara längre','Säger personen något om hur lång låten är?']],
    ['Vilket verb hör du före ”ta chanson”?','”J’adore” är ett starkt ord. ”Ta chanson” betyder ”din låt”.'],
    '”J’adore ta chanson” betyder ”Jag älskar din låt”. ”Bravo !” säger man som beröm.', HOR('Bravo ! J’adore ta chanson !')),
  E('Vad passar i luckan? ”Un nuage” är ett moln.', 'les',
    [['le','Så säger man om ett enda moln. Hur slutar ordet efter luckan?'],['la','Så säger man om ett enda la-ord. Hur många moln är det?']],
    ['Är det ett moln eller flera?','Titta på sista bokstaven i ”nuages”. Vilket litet ord hör ihop med flera?'],
    '”Les nuages” är molnen. Både ”le” och ”la” blir ”les” när det är flera. Efter ”j’aime” står ett sådant litet ord före saken.', FRA(null, 'J’aime ___ nuages.')),
  V('Tre personer pratar om tåg. Hur många av dem tycker om att åka tåg?', 'Två',
    [['En','Vad betyder ”moi aussi”?'],['Alla tre','Vad säger den sista personen? Vad betyder ”pas”?']],
    ['Vad säger var och en: ja eller nej?','”Moi aussi” betyder ”jag också”. ”Pas moi” betyder ”inte jag”.'],
    'Den första tycker om tåg, och den andra säger ”Moi aussi !”, jag också. Den tredje säger ”Pas moi”, inte jag. Det blir två.', FRA(null, '— J’aime le train.', '— Moi aussi !', '— Pas moi.')),
  E('Du vill skriva att du inte tycker om blåst. Vilken mening är rätt skriven?', 'Je n’aime pas le vent.',
    [['Je ne aime pas le vent.','Orden är rätt. Men vad händer med ”ne” före en vokal?'],['J’aime ne pas le vent.','Orden finns där. Men var ska ”ne” och ”pas” stå om verbet är ”aime”?']],
    ['Var står ”ne” och ”pas” i meningen?','De två orden står på var sin sida om verbet. Och ”ne” tappar sin vokal före en annan vokal.'],
    '”Ne” och ”pas” står runt verbet, och ”ne” blir ”n’” före en vokal: ”Je n’aime pas le vent.” ”Le vent” är vinden.'),
  L('Två kompisar tittar på ett spel. Ordna samtalet.', ['— Alors, on joue ?', '— Il est bien, ce jeu ?', '— Oui, j’adore !'], 'BCA',
    ['Vilken replik är en fråga om själva spelet?','”Alors, on joue ?” betyder ”Ska vi spela då?”. När passar det att säga det?'],
    'Först kommer frågan om spelet (B). Sedan svaret ”Ja, jag älskar det!” (C). Då kan man föreslå att spela (A).', '”Oui” är ett svar. Vilken av de två frågorna svarar det på?')
];

const A2 = [
  E('Du vill säga att du tycker om att resa. Vilken mening är rätt?', 'J’aime voyager.',
    [['J’aime le voyager.','Verbet har rätt form. Men behövs det en artikel före något man gör?'],['J’aime je voyage.','Hur många gånger behöver man säga ”jag”? Vilken form har det andra verbet?']],
    ['Är resa här en sak eller något man gör?','Efter ”j’aime” står det andra verbet i sin hela form, direkt efter.'],
    'Efter ”j’aime” står ett verb i hela formen utan artikel: ”J’aime voyager.” En sak får artikel: ”J’aime la mer.”'),
  V('Du har sagt att du inte tycker om läxor på söndagar. Vad tycker personen?', 'Likadant som du',
    [['Tvärtemot dig','”Moi” betyder ”jag”. Vad betyder ”non plus”?'],['Det säger personen inte','Lyssna på det som kommer efter frågan. Vem handlar det om?']],
    ['Vad säger personen om sig själv, sist?','”Moi aussi” säger man efter något positivt. Vad säger man efter en mening med ”inte”?'],
    '”Moi non plus” betyder ”inte jag heller”. Personen tycker alltså likadant. ”Les devoirs” är läxorna.', HOR('Ah bon, tu n’aimes pas les devoirs le dimanche ? Moi non plus !')),
  S('Personen avskyr att åka tunnelbana när det är mycket folk. Vilket verb saknas? Det betyder ”avskyr” och börjar på d.', 'déteste', ['je déteste'],
    [['détester','Det betyder ”att avsky”. Hur slutar verbet med ”je”?'],['détestes','Den formen hör ihop med ”tu”. Vem är det som skriver?'],['détest','Du är nära! Vilken vokal slutar verbet på med ”je”?'],['dislike','Så säger man på engelska. Det franska ordet börjar också på d. Vilket är det?']],
    ['Vem berättar: ”jag” eller ”du”?','Verbet slutar på samma sätt som i ”j’adore”, men betyder motsatsen.'],
    '”Je déteste le métro à huit heures” betyder ”Jag avskyr tunnelbanan klockan åtta”. Det är starkare än ”je n’aime pas”.', 'Ordet är motsatsen till ”adore” och börjar på dé-. Hur slutar det med ”je”?', FRA(null, 'Il y a trop de monde ! Je ___ le métro à huit heures.')),
  E('Vad passar i luckan? ”Un automne” är en höst.', 'l’',
    [['le','”Automne” är ett le-ord. Men vad händer när nästa ord börjar på en vokal?'],['les','Så säger man om flera. Är det flera höstar här?']],
    ['Vilken bokstav börjar ordet efter luckan på?','Två vokaler efter varandra undviker man, precis som i ”j’aime”.'],
    '”Le” och ”la” blir ”l’” före en vokal: ”l’automne”. Likadant blir det med många ord på h: ”l’hiver”.', FRA(null, 'J’aime ___ automne.')),
  V('Loïc bor på Martinique och ska välja en utflykt. Vilken passar bäst?', 'En fågelvandring vid havet',
    [['En simtur ut till en ö','Vad skriver Loïc om ”nager”? Titta på orden runt verbet.'],['En ridtur i skogen','Skriver Loïc något om hästar eller skog? Vilka saker nämns i texten?']],
    ['Vilka två saker tycker Loïc om?','”Les oiseaux” är fåglarna och ”nager” är att simma. Vilken av dem har ”ne … pas”?'],
    'Loïc tycker om havet och älskar fåglar, men tycker inte om att simma. Fort-de-France är den största staden på Martinique, en fransk ö i Karibien.', FRA('Moi, Loïc', 'J’habite à Fort-de-France. J’aime la mer, mais je n’aime pas nager. J’adore les oiseaux !')),
  S('Personen använder samma verb två gånger, men i två former. Vilket ord saknas?', 'chanter', [],
    [['chante','Den formen hör ihop med ”je”. Vilken form har verbet efter ”j’adore”?'],['chantez','Du är nära! Den formen hör ihop med ”vous”. Vilken bokstav slutar verbets hela form på?'],['le chant','Det betyder ”sången”. Frågan gäller samma verb. Vilken är dess hela form?'],['chants','Det betyder ”sånger”. Vilken är verbets hela form?'],['chanson','Det betyder ”låt”. Vilken är verbets hela form?']],
    ['Vilket verb finns i den första meningen?','Efter ”j’adore” står verbet som i en ordbok. Verb av den här sorten slutar på -er då.'],
    '”J’adore chanter” betyder ”Jag älskar att sjunga”. Man skriver ”je chante”, men ”j’adore chanter”.', 'Ta verbet i första meningen. Vilken ändelse har det i en ordbok?', FRA(null, 'Je chante tous les jours. J’adore ___ !')),
  V('Naïm säger: ”J’aime bien ma voisine.” ”Ma voisine” är en granne. Vad menar Naïm troligen?', 'Att grannen är trevlig',
    [['Att grannen är Naïms stora kärlek','Ordet ”bien” gör ”j’aime” lite svagare när man talar om en person. Vad blir det då?'],['Att grannen mår bra','”Bien” betyder ofta ”bra”. Men vem gör något i meningen: Naïm eller grannen?']],
    ['Blir ”j’aime” starkare eller svagare med ”bien”?','Om en person kan ”j’aime” betyda ”jag älskar”. Med ”bien” blir det mer vardagligt.'],
    '”J’aime bien” betyder ”jag gillar”. Om en person är det svagare än bara ”j’aime”, som då ofta betyder ”jag älskar”.'),
  E('Någon har glömt en artikel i meningen. Framför vilket ord?', 'café',
    [['trains','Vad står precis före ”trains”?'],['mer','Vad står precis före ”mer”?']],
    ['Vilka tre saker tycker personen om?','Efter ”j’adore” har varje sak ett eget litet ord framför sig. Titta på dem en i taget.'],
    'Det ska vara ”J’adore les trains, la mer et le café”. Varje sak får sin egen artikel, också efter ”et”.', FRA(null, 'J’adore les trains, la mer et café.')),
  V('Två syskon är på en karaokekväll. Vem sjunger troligen?', 'Brodern',
    [['Personen som talar','Vad säger personen om sig själv efter ”moi”?'],['Båda två','”Je préfère” betyder ”jag föredrar”. Vad är det personen hellre gör?']],
    ['Vem handlar varje mening om?','”Mon frère” är ”min bror”. ”Écouter” betyder ”lyssna”.'],
    'Brodern älskar karaoke. ”Moi, je préfère écouter” betyder ”Jag lyssnar hellre”.', HOR('Mon frère adore le karaoké. Moi, je préfère écouter.'))
];

const A3 = [
  V('Vad betyder svaret i dialogen?', 'Jo, personen älskar rock',
    [['Nej, personen tycker inte heller om rock','Vilket verb kommer efter ”si”? Är det positivt eller negativt?'],['Ja, om det är bra musik','”Si” kan betyda ”om”. Men vad betyder det ensamt som svar på en fråga med ”inte”?']],
    ['Vad tror den som frågar, och vad säger svaret?','Efter en fråga med ”inte” svarar man inte ”oui” när man tycker tvärtom. Vilket ord används i stället?'],
    '”Si” betyder ”jo”. Man svarar så på en fråga med ”ne … pas” när man inte håller med: ”Jo, jag älskar det!”', FRA(null, '— Tu n’aimes pas le rock ?', '— Si, j’adore !')),
  V('Du bokar en tågplats till personen. Vilken plats väljer du?', 'Vid fönstret i en tyst vagn',
    [['Vid gången i en tyst vagn','Tystnaden stämmer. Vad säger personen om ”la fenêtre”?'],['Vid fönstret i en vagn med lekplats','Fönstret stämmer. Vad säger personen om ”le bruit”?']],
    ['Vilka två saker säger personen något om?','Den ena är positiv och den andra negativ. ”Le bruit” är buller.'],
    '”J’adore la fenêtre” betyder att personen vill sitta vid fönstret. ”Je n’aime pas le bruit” betyder ”jag tycker inte om buller”.', HOR('Dans le train, j’adore la fenêtre. Mais je n’aime pas le bruit.')),
  S('Skriv om meningen så att den betyder ”Jag tycker inte om att vänta”. Skriv fyra ord.', 'Je n’aime pas attendre', ['J’aime pas attendre', 'Moi, je n’aime pas attendre'],
    [['je ne aime pas attendre','Du är nära! Vad händer med ”ne” före en vokal?'],['je n’aime attendre pas','Alla ord är med. Men vilket verb ska ”ne” och ”pas” stå runt?'],['je n’aime attendre','Du är nära! ”Inte” har två delar på franska. Vilken saknas?'],['j’aime ne pas attendre','Då betyder det att man tycker om att slippa vänta. Var ska ”ne” och ”pas” stå?'],['je n’aime pas attends','Början stämmer. Vilken form har det andra verbet i meningen ovanför?']],
    ['Vilket av de två verben ska bli nekande?','Sätt de två delarna av ”inte” runt ”aime”. Det andra verbet ändras inte.'],
    '”Ne … pas” står runt det böjda verbet: ”Je n’aime pas attendre.” ”Attendre” (vänta) står kvar i sin hela form.', '”Inte” har två delar. Sätt dem på var sin sida om ”aime”. Vad händer med ”ne” före en vokal?', FRA(null, 'J’aime attendre.')),
  E('Två personer tycker likadant om allt. Vad passar i luckorna?', 'aussi … non plus',
    [['non plus … aussi','Orden är rätt. Men vilken av meningarna är nekande?'],['aussi … aussi','Det första stämmer. Vad ändras när meningen har ”ne … pas”?']],
    ['Är den första meningen positiv eller negativ? Och den andra?','Ett av orden betyder ”också” och det andra ”inte heller”.'],
    'Efter ”J’adore la plage” säger man ”Moi aussi”. Efter ”Je n’aime pas les méduses” säger man ”Moi non plus”. ”Les méduses” är maneter.', FRA(null, '— J’adore la plage.', '— Moi ___ !', '— Mais je n’aime pas les méduses.', '— Moi ___ !')),
  E('Théo säger: ”Je n’aime pas la foule.” Du berättar det för någon annan. Vad passar i luckan? ”La foule” är folkmassan.', 'n’aime pas',
    [['n’aimes pas','Så säger man till Théo. Talar du till Théo eller om Théo?'],['n’aiment pas','Så skriver man om flera personer. Hur många är Théo?']],
    ['Handlar meningen om jag, du eller en annan person?','Verb på -er har samma form med ”je” som med ”il” och ”elle”.'],
    'Med en person skriver man ”aime”: ”j’aime, il aime, elle aime”. Med ”tu” blir det ”aimes” och med flera andra ”aiment”. De formerna låter lika.', FRA(null, 'Théo ___ la foule.')),
  V('Personen får välja ett instrument att spela. Vilket instrument väljer personen nog inte?', 'Trummorna',
    [['Gitarren','Vad säger personen först om ”la guitare”?'],['Pianot','Vad betyder ”je préfère”?']],
    ['Vad säger personen om vart och ett av de tre instrumenten?','Ett omdöme låter negativt, fast ordet ”pas” inte är med. ”Trop fort” betyder ”för högt”.'],
    'Personen tycker om gitarr och föredrar piano. ”La batterie” är trummorna. ”Ah non, c’est trop fort !” visar att de inte är något för personen.', HOR('J’aime la guitare, mais je préfère le piano. Et la batterie ? Ah non, c’est trop fort !')),
  L('Två personer pratar om vad de ska göra. Ordna samtalet.', ['— Moi non plus. On va au parc, alors ?', '— Tu aimes les musées ?', '— Bonne idée, j’adore les parcs !', '— Non, pas trop. Et toi ?'], 'BDAC',
    ['Vilken fråga har inget före sig?','”Moi non plus” svarar på ”Et toi ?” och kommer efter något negativt. Vem föreslår parken?'],
    'Frågan om museer kommer först (B). Svaret är ”inte så mycket, och du?” (D). Den andra tycker likadant och föreslår parken (A). Det är en bra idé (C).', 'Vad måste någon ha sagt före ”Moi non plus” och före ”Bonne idée”?'),
  V('Océane bor i Gaspé i Kanada. Det har snöat hela natten. Vad händer nog? ”Pelleter” betyder ”skotta”.', 'Pappan skottar och Océane tittar på',
    [['Océane skottar och pappan tittar på','Vem av dem älskar att skotta? Vad syftar ”ça” på?'],['Båda skottar tillsammans','Vad skriver Océane om att skotta, och vad gör Océane hellre?']],
    ['Vad skriver Océane om snö, och vad om att skotta?','Att tycka om vintern är inte samma sak som att tycka om att skotta. Vem gör vad gärna?'],
    'Océane tycker om vintern men inte om att skotta. ”Mon père adore ça” betyder ”Min pappa älskar det”. Océane tittar hellre ut genom fönstret.', FRA('L’hiver à Gaspé', 'J’aime l’hiver, mais je n’aime pas pelleter la neige. Mon père adore ça ! Moi, je préfère regarder par la fenêtre.')),
  V('Inès skriver ”le poisson” och Tom skriver ”les poissons”. Vad är skillnaden i deras meningar?', 'Den ena menar maten, den andra djuren',
    [['Den ena menar en liten fisk, den andra en stor','Säger ”le” och ”les” något om hur stor fisken är? Vad står det efter orden?'],['Den ena har skrivit fel, för det ska alltid vara ”les”','Kan man inte tycka om något som en sorts mat? Titta på ”avec du citron”.']],
    ['Var finns fisken i varje mening?','”Avec du citron” är ”med citron”. ”Dans la mer” är ”i havet”.'],
    '”J’aime le poisson” handlar om fisk som mat, något man inte räknar. ”J’aime les poissons” handlar om djuren, som är flera.', FRA(null, 'Inès : J’aime le poisson avec du citron.', 'Tom : J’aime les poissons dans la mer.'))
];

omrade({
  arskurs:6, amne:'franska', omrade:'tala-skriva-och-samtala-produktion-och-interaktion', namn:'Tala, skriva och samtala – produktion och interaktion',
  vadKanDu:[
    { del:DEL, spar:1, uppgift:A1[5] },
    { del:DEL, spar:1, uppgift:A1[0] },
    { del:DEL, spar:2, uppgift:A2[0] },
    { del:DEL, spar:2, uppgift:A2[1] },
    { del:DEL, spar:3, uppgift:A3[0] },
    { del:DEL, spar:3, uppgift:A3[4] }
  ],
  delar:{
[DEL]: {
  titel:'Franska: J\'aime …',
  forklaring:[
    '[[J’aime|j’aime]] betyder ”jag tycker om”. Före saken står ”le”, ”la”, ”l’” eller ”les”: ”J’aime la soupe.” Också när man menar soppa i allmänhet.',
    'Om något man gör står verbet i sin hela form, utan artikel: ”J’aime courir” betyder ”Jag tycker om att springa”.',
    '”Inte” har två delar som står runt verbet: [[Je n’aime pas|je n’aime pas]]. ”Ne” blir ”n’” före en vokal. Tycker man väldigt mycket om något säger man [[j’adore]]. Tycker man väldigt illa om det säger man [[je déteste]].',
    'En kompis frågar man ”Tu aimes … ?”. Tycker du likadant säger du [[Moi aussi|moi aussi]] efter något positivt och [[moi non plus]] efter något med ”inte”.'
  ],
  exempel:{ titel:'Exempel: Säg att du inte tycker om dimma', steg:[
    'Dimma heter ”le brouillard”. Det är en sak, så artikeln ”le” ska vara med.',
    'Börja med ”J’aime le brouillard.”',
    'Sätt ”ne” och ”pas” runt ”aime”. ”Ne” blir ”n’” före en vokal.',
    'Hela meningen: ”Je n’aime pas le brouillard.”'
  ] },
  ord:{
    'j’aime':'jag tycker om, jag gillar',
    'j’adore':'jag älskar, jag tycker väldigt mycket om',
    'je n’aime pas':'jag tycker inte om',
    'je déteste':'jag avskyr',
    'je préfère':'jag föredrar, jag tycker mer om',
    'moi aussi':'jag också',
    'moi non plus':'inte jag heller',
    'pas moi':'inte jag',
    'le bruit':'bullret, oljudet',
    'la chanson':'låten, sången'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{ lang:'fr',
    uppgift:'En påhittad person ska resa till en stad och bli visad runt av en guide. Skriv personens meddelande till guiden på franska, 3–5 meningar. Berätta vad personen tycker om och inte tycker om, så att guiden kan planera dagen.',
    checklista:['Har du skrivit 3–5 meningar?','Finns det något som personen tycker om?','Finns det en mening med ”ne … pas”?','Står ”le”, ”la”, ”l’” eller ”les” framför sakerna?'],
    exempel:'Bonjour ! J’aime les ponts et …',
    modell:{
      1:'Bonjour ! J’aime les parcs. J’adore les glaces. Je n’aime pas les musées.',
      2:'Bonjour ! Je m’appelle Capucine. J’aime les marchés et j’adore les vieux ponts. Je n’aime pas marcher sous la pluie. Merci !',
      3:'Bonjour, madame ! Je m’appelle Achille et j’adore la ville de Québec. J’aime les petites rues, mais je n’aime pas les grands magasins. Je préfère regarder les bateaux. Et vous, vous aimez le port ?'
    }
  }
}
  }
});

})();
/* === SLUT: tala-skriva-och-samtala-produktion-och-interaktion === */
