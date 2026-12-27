/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 6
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

/* ---------- Del 1: Kemiska reaktioner i vardagen (kemi-ak6-kemiska-reaktioner) ---------- */
const STATY = TEXT('Statyn som bytte färg', 'I hamnen i New York står Frihetsgudinnan, en av världens mest kända statyer. Utsidan är gjord av tunn koppar. När statyn invigdes 1886 var den brun och glänsande, ungefär som ett nytt mynt av koppar.', 'Under åren därefter hände något. Kopparen reagerade med syre, vatten och andra ämnen i luften. Statyn blev först mörkbrun och sedan ljusgrön. Det gröna kallas ärg. Ärgen sitter fast som ett tunt skal och skyddar kopparen under.', 'Inne i statyn satt stänger av järn som höll kopparen på plats. Där gick det annorlunda. Regn och fukt tog sig in, och järnet rostade. Rosten tog större plats än järnet och flagnade. Därför blev stängerna svagare.', 'På 1980-talet lagades statyn. Nästan alla stänger byttes mot nya av rostfritt stål. Men det gröna skalet på utsidan fick vara kvar.');

const A1 = [
  V('Vilken händelse är en kemisk reaktion?', 'En skottkärra rostar.',
    [['En glass smälter i solen.','Vad består glassen av när den har smält? Har ett nytt ämne bildats?'],['En torr gren bryts av.','Vad är de två bitarna gjorda av? Har ett nytt ämne bildats?']],
    ['I vilken händelse finns det efteråt ett ämne som inte fanns förut?','Tänk på hur saken ser ut och vad den är gjord av, före och efter.'],
    'Järnet i skottkärran blir rost, som är ett nytt ämne. Glassen och grenen är samma ämnen som förut, fast i en annan form.'),
  V('Läraren lägger en brustablett i vatten. Det bildas en gas som inte fanns förut. Vad är det som händer?', 'En kemisk reaktion',
    [['Vattnet börjar koka','Hur varmt måste vatten vara för att koka? Var kommer gasen ifrån här?'],['Tabletten smälter','När något smälter är det samma ämne. Vad har bildats här?']],
    ['Har det kommit något nytt?','Läs den andra meningen en gång till. Vad säger den om gasen?'],
    'En gas som inte fanns förut är ett nytt ämne. Därför är det en kemisk reaktion.'),
  V('Smör ligger framme en varm dag och smälter. Varför är det inte en kemisk reaktion?', 'Det är fortfarande smör.',
    [['Smöret har försvunnit.','Vad finns i skålen när smöret har smält?'],['Det gick för långsamt.','Rost bildas också långsamt. Vad är det som avgör om det är en kemisk reaktion?']],
    ['Vad är det som ligger i skålen efteråt?','Tänk dig att skålen ställs i kylen igen. Vad får man då?'],
    'Smöret har gått från fast till flytande. Inget nytt ämne har bildats. I kylen blir det fast igen.'),
  T('En järnspade har stått ute i regnet länge. Den har blivit brun och flagnar. Vad heter det bruna ämnet?', 'rost', ['rosten','järnrost','järnoxid','järnoxiden'],
    [['järn','Järn var ämnet från början. Vad heter det bruna som har bildats?'],['ärg','Ärg bildas på koppar och är grön. Vad heter det bruna på järn?'],['smuts','Smuts går att tvätta bort. Vad heter det nya ämnet som järnet blir till?']],
    ['Vad blir järn till när det reagerar med syre och vatten?','Ordet har fyra bokstäver.'],
    'Järn reagerar med syre och vatten. Då bildas rost.', 'Vad kallas det bruna ämnet som bildas på järn?'),
  O('En grind av järn är målad. Ordna det som händer när den börjar rosta.', ['Järnet reagerar med vattnet och med syre i luften.','Färgen på grinden får en djup repa.','En brun fläck syns i repan.','Regnet når järnet under färgen.'], 'BDAC',
    ['Vad måste hända för att vattnet ska komma åt järnet?','Fläcken är det man ser när reaktionen redan har börjat.'],
    'Först kommer repan (B). Då når regnet järnet (D). Järnet reagerar (A), och till sist syns rosten (C).', 'Kan järnet reagera med vattnet innan vattnet har kommit fram?'),
  V('Tre saker händer i ett kök. När bildas nya ämnen?', 'När brödet blir brunt i brödrosten',
    [['När osten rivs till tunna strimlor','Vad är strimlorna gjorda av? Är det något annat än ost?'],['När juicen i frysen blir till isglass','Vad får man om isglassen smälter igen?']],
    ['Vilken av sakerna går inte att få tillbaka som den var?','Leta efter ny färg och ny lukt.'],
    'På brödets yta bildas nya ämnen med brun färg och ny lukt. Osten är fortfarande ost, och isglassen blir juice igen om den smälter.'),
  N('Hur många av händelserna är kemiska reaktioner?', 3,
    [[2,'Du är nära. I vilka händelser finns ett nytt ämne efteråt?'],[4,'En av dem du räknat är samma ämne efteråt. Vilken?'],[5,'Bildas det nya ämnen när papper klipps?']],
    ['Vad måste bildas för att det ska vara en kemisk reaktion?','Gå igenom en händelse i taget. Är det samma ämne före och efter?'],
    'Mjölken surnar, kedjan rostar och veden brinner. Då bildas nya ämnen. Papperet och pölen är samma ämnen som förut.',
    RADER('Ett papper klipps i bitar.','Mjölk surnar i ett gammalt paket.','En vattenpöl fryser till is.','En kedja av järn rostar.','Ved brinner i en kamin.')),
  V('Gröt har bränts fast i en kastrull. Omar står i ett annat rum och märker det direkt. Vilket tecken på en kemisk reaktion märker Omar?', 'En ny lukt',
    [['En ny färg','Kan Omar se kastrullen från det andra rummet?'],['Mycket värme','Känns värmen från en kastrull ända till ett annat rum?']],
    ['Vilket sinne kan Omar använda i ett annat rum?','Tänk på hur tecknet kan ta sig från ett rum till ett annat.'],
    'När gröten bränns bildas nya ämnen. Några av dem sprider sig i luften, och därför känner Omar en ny lukt.'),
  V('Läraren har blandat tre pulver med vatten. I vilken burk har det troligen skett en kemisk reaktion?', 'Burk 2',
    [['Burk 1','Vad hände med saltet? Blev det varmt eller hårt i burken?'],['Burk 3','Sanden ligger på botten. Har något nytt bildats?']],
    ['Vilka tecken på en kemisk reaktion känner du till?','Jämför vad som hände i burkarna. I vilken burk hände mest?'],
    'Gipset blev varmt och hårt. Det är tecken på att ett nytt ämne har bildats. Saltet har löst sig, och sanden är bara blöt.',
    TABELL('Pulver i vatten', ['Burk','Pulver','Det här hände'], [['1','salt','saltet syns inte längre'],['2','gips','blev varmt och sedan hårt'],['3','sand','sanden sjönk till botten']]))
];

const A2 = [
  V('När en flaska kolsyrat vatten öppnas bubblar det. När en brustablett läggs i vatten bubblar det också. Vad är skillnaden?', 'Bara brustabletten bildar en ny gas.',
    [['Bara flaskan bildar en ny gas.','Var fanns gasen i flaskan innan korken öppnades?'],['Ingen, bubblor är alltid en kemisk reaktion.','Var fanns gasen i flaskan innan korken öppnades? Är den ny?']],
    ['Var fanns gasen innan det började bubbla?','På fabriken pressas koldioxid in i vattnet i flaskan. Vad fanns i tabletten?'],
    'I flaskan fanns koldioxiden redan, löst i vattnet. Av brustabletten bildas en gas som inte fanns förut. Bubblor räcker alltså inte som bevis.'),
  V('Noah droppar röd karamellfärg i vatten och säger: ”Vattnet fick ny färg, så det är en kemisk reaktion.” Vad har Noah missat?', 'Det röda ämnet fanns redan i droppen.',
    [['Ny färg är aldrig ett tecken på en reaktion.','Järn som rostar byter färg. Vad är annorlunda med karamellfärgen?'],['Vattnet har blivit ett nytt, rött ämne.','Var fanns det röda innan det kom i vattnet?']],
    ['Varifrån kommer den röda färgen?','Jämför med en spade som rostar. Fanns det bruna där från början?'],
    'Karamellfärgen har spritt ut sig i vattnet. Inget nytt ämne har bildats. En ny färg är ett tecken, men man måste också fråga om ämnet är nytt.'),
  V('Vad hände med kopparen på statyns utsida?', 'Den reagerade och fick en ny yta.',
    [['Den målades om med grön färg.','Vad säger texten om syre och vatten i luften?'],['Den smälte lite i solen.','Vad i texten berättar hur det gröna bildades?']],
    ['Vilka ämnen kom kopparen i kontakt med?','Läs stycket om åren efter invigningen.'],
    'Kopparen reagerade med ämnen i luften. Då bildades ärg, ett nytt grönt ämne som ligger som ett skal på ytan.', STATY),
  T('Tre likadana skruvar av järn låg på olika platser i två veckor. Rost behöver vatten och en gas i luften. Vilken gas?', 'syre', ['syret','syrgas','o2'],
    [['luft','Luft är en blandning av gaser. Vilken av dem reagerar med järn?'],['koldioxid','Den finns det mycket lite av i luften. Vilken gas behövs också när något brinner?'],['kväve','Kväve finns det mest av, men det reagerar inte med järnet här. Vilken gas gör det?']],
    ['Vad saknades för skruv 3?','Samma gas behöver vi när vi andas.'],
    'Skruv 1 saknade vatten och skruv 3 saknade luft. Bara skruv 2 hade både vatten och syre, och den rostade.', 'Vilken gas i luften reagerar med järn?',
    TABELL('Skruvar efter två veckor', ['Skruv','Så låg den','Resultat'], [['1','i torr luft','blank'],['2','i vatten med luft i','rostig'],['3','i vatten utan luft','blank']])),
  V('En klass la likadana järnspikar på tre ställen och väntade på rost. Vad visar diagrammet?', 'Järn rostar snabbast i saltvatten.',
    [['Järn rostar långsammast i saltvatten.','Vad betyder en kort stapel här, att det gick fort eller långsamt?'],['Järn måste ligga i vatten för att rosta.','Titta på spiken i fuktig luft. Blev den rostig till slut?']],
    ['Vad visar en stapel: hur mycket rost det blev, eller hur länge det dröjde?','Jämför den kortaste stapeln med den längsta.'],
    'I saltvatten syntes rosten redan efter 1 dag. I fuktig luft tog det 8 dagar, men även där rostade spiken.',
    STAPLAR('Tid tills rosten syntes', 'dagar', 8, 2, [['saltvatten', 1], ['kranvatten', 3], ['fuktig luft', 8]])),
  V('I en handvärmare ligger järnpulver i en påse som släpper in luft. När förpackningen öppnas blir påsen varm. Varför?', 'Järnet reagerar med syre.',
    [['Luften utanför är varm.','Blir påsen varm även ute i kylan? Vad har kommit in till järnet?'],['Järnet i påsen smälter.','Järn smälter först när det är över 1 500 grader. Vad möter järnet när luften kommer in?']],
    ['Vad kommer in till järnpulvret när förpackningen öppnas?','Samma sak händer när en spik rostar, men här går det mycket fortare.'],
    'Järnpulvret rostar snabbt när det möter luften. Då blir det varmt. Värme är ett tecken på en kemisk reaktion.'),
  O('En klass vill veta om ett pulver reagerar med vatten. Läraren hjälper till. Ordna det de gör.', ['Klassen jämför hur det ser ut nu med hur det såg ut före.','Klassen skriver hur pulvret och vattnet ser ut var för sig.','Läraren blandar pulvret och vattnet.','Klassen avgör om ett nytt ämne har bildats.'], 'BCAD',
    ['Vad måste klassen veta innan något blandas?','Slutsatsen kommer när allt annat är klart.'],
    'Först beskriver klassen ämnena (B). Läraren blandar (C). Klassen jämför före och efter (A) och drar sedan en slutsats (D).', 'Går det att jämföra med hur det såg ut förut, om ingen har skrivit upp det?'),
  V('Varför byttes stängerna av järn inne i statyn, men inte kopparen utanpå?', 'Rosten skadade järnet, men ärgen skyddade kopparen.',
    [['Kopparen hade inte reagerat med något alls.','Vad är det gröna på utsidan? Hur bildades det?'],['Järnet hade fått ärg och blivit svagt av den.','Vilket ämne bildas på järn, och vilket bildas på koppar?']],
    ['Vad gör det gröna skalet, och vad gör rosten?','Båda metallerna har reagerat. Jämför vad som hände med dem efteråt.'],
    'Båda metallerna har reagerat. Ärgen sitter fast och skyddar. Rosten flagnar, så att järnet blir svagare.', STATY),
  V('Smet till våfflor gräddas i ett järn. Vad visar bäst att nya ämnen har bildats?', 'Den har fått brun färg och ny lukt.',
    [['Den har fått ett rutigt mönster på ytan.','Mönstret är en form. Går det att ge något en ny form utan att ämnet blir nytt?'],['Den har blivit varm av järnet.','Värmen kommer från våffeljärnet. Vad har ändrats i själva smeten?']],
    ['Vilket av svaren handlar om ämnet och inte om formen?','Fundera på var värmen kommer ifrån, och vad som finns kvar när våfflan är kall.'],
    'Ny färg och ny lukt är tecken på nya ämnen. Mönstret är bara en form, och värmen kommer från järnet.')
];

const A3 = [
  V('En tuss järntråd fick rosta. Sedan torkades den och vägdes igen. Varför väger den mer nu?', 'Syre har blivit en del av rosten.',
    [['Järnet har växt och blivit mer järn.','Kan det bli mer järn av sig självt? Vad reagerar järnet med när det rostar?'],['Rosten är smuts som har fastnat på järnet.','Kommer rost utifrån, eller bildas den av järnet självt? Vad mer behövs för att den ska bildas?']],
    ['Vad reagerar järn med när det rostar?','Något har kommit till, utan att någon har lagt dit det. Var fanns det förut?'],
    'När järn rostar binds syre från luften, och lite vatten, i det nya ämnet. Därför väger rosten mer än järnet gjorde.',
    TABELL('Järntråden på vågen', ['När?','Vikt'], [['före','20 g'],['efter, torr','24 g']])),
  V('En stor korg ved har brunnit i en kamin. Kvar finns bara en liten skål aska. Vart tog resten vägen?', 'Det blev gaser som gick ut genom skorstenen.',
    [['Det försvann och finns inte längre.','Ämnen kan bli andra ämnen. Vad kan ha gått ut genom skorstenen?'],['Det blev till värme, och värme väger inget.','Elden ger värme, men vad blir själva veden till? Vad kommer ut genom skorstenen?']],
    ['Vad lämnar kaminen medan veden brinner?','Alla nya ämnen går inte att se. Tänk på luften ovanför skorstenen.'],
    'Veden reagerar med syre. Då bildas mest koldioxid och vattenånga, som är gaser. Ämnena har inte försvunnit, de har blivit andra ämnen.'),
  V('Omar har skrivit en tabell om fyra händelser. På vilken rad är slutsatsen fel?', 'Rad 2',
    [['Rad 1','Vad bildas när järn rostar? Är det ett nytt ämne?'],['Rad 3','Vad är vattnet i handen, om inte smält snö? Är det ett nytt ämne?'],['Rad 4','Hur luktar och ser gammal mjölk ut? Är det samma ämnen som förut?']],
    ['På vilken rad fanns ämnet redan från början?','Fråga vid varje rad: Är det något nytt, eller har något bara flyttat sig eller bytt form?'],
    'Gasen i läsken fanns redan, löst i vätskan. När burken öppnas kommer den ut. Inget nytt ämne bildas, så rad 2 är fel.',
    TABELL('Kemisk reaktion?', ['Rad','Händelse','Omars slutsats'], [['1','en hink av järn rostar','ja'],['2','läsk bubblar när burken öppnas','ja'],['3','snö blir vatten i handen','nej'],['4','mjölk blir sur och klumpig','ja']])),
  V('En lampa lyser när ström går genom den. En lysstav lyser när två vätskor i den blandas och blir nya ämnen. Var sker det en kemisk reaktion?', 'Bara i lysstaven',
    [['Bara i lampan','Vad händer med lampan när den släcks? Har den blivit något annat?'],['I båda, för ljus är alltid ett bevis','Ljus är ett tecken, men vad måste mer ha hänt? I vilken av sakerna har det hänt?']],
    ['Vad betyder kemisk reaktion?','Leta i texten efter var nya ämnen bildas.'],
    'I lysstaven bildas nya ämnen, och då blir det ljus. Lampan får energi från strömmen och är likadan när den släcks.'),
  N('Läraren lägger en brustablett i en öppen bägare med vatten. När det har bubblat klart vägs allt igen. Hur många gram gas har gått ut i luften?', 1,
    [[4,'Så mycket vägde tabletten. Har hela tabletten blivit gas?'],[104,'Så mycket vägde allt från början. Vad vägde det efteråt?'],[3,'Jämför vikten av allt före med vikten av allt efter. Vad är skillnaden?'],[103,'Så mycket väger det som är kvar. Hur mycket fattas?']],
    ['Hur mycket vägde vattnet och tabletten tillsammans?','Bägaren är öppen, så gasen kan lämna den. Jämför vikten före och efter.'],
    'Före: 100 + 4 = 104 gram. Efter: 103 gram. 104 − 103 = 1 gram har gått ut i luften som gas.',
    TABELL('På vågen (utan bägaren)', ['Vad?','Vikt'], [['vattnet före','100 g'],['tabletten före','4 g'],['allt efter','103 g']])),
  V('Två vita pulver har rörts ner i var sitt glas vatten. Vad visar säkrast att pulver B har blivit ett nytt ämne?', 'Pulvret som blev kvar var ett annat.',
    [['Vätskan i glaset var genomskinlig.','Såg det annorlunda ut i glas A? Vad hände där?'],['Vattnet blev lite kallare.','Det hände i båda glasen. Var det en reaktion i båda?']],
    ['Vilken iakttagelse skiljer B från A?','Jämför raderna i tabellen, en i taget. Vad hade du fått tillbaka om pulvret bara hade löst sig?'],
    'I glas A kom samma pulver tillbaka, så det hade bara löst sig. I glas B låg ett annat ämne kvar. Då har en kemisk reaktion skett.',
    TABELL('Pulver A och B', ['Vad?','A','B'], [['vätskan','klar','klar'],['vattnet','lite kallare','lite kallare'],['kvar när vattnet avdunstat','samma pulver','ett annat pulver']])),
  O('Någon har skrivit om en silversked, men meningarna har hamnat i fel ordning. Ordna dem från början till slutsats.', ['Därför har det skett en kemisk reaktion.','En sked av silver är ny och blank.','Det svarta är inte silver utan ett nytt ämne.','Efter ett år i en låda har skeden blivit svart.'], 'BDCA',
    ['Vilken mening berättar hur det såg ut från början?','Slutsatsen bygger på det man vet om det svarta.'],
    'Först är skeden blank (B). Sedan har den blivit svart (D). Det svarta är ett nytt ämne (C). Alltså har det skett en kemisk reaktion (A).', 'Vilken mening börjar med ett ord som visar att det är en slutsats?'),
  V('En klass undrar om salt i vattnet gör att järn rostar snabbare. Vilka två glas ska de jämföra?', 'Likadana spikar i kranvatten och i saltvatten',
    [['En spik av järn i kranvatten och en av koppar i saltvatten','Hur många saker är olika mellan glasen? Kan koppar rosta?'],['En ny spik i kranvatten och en gammal, rostig i saltvatten','Hur många saker är olika mellan glasen? Hur vet man vad som är ny rost?']],
    ['Vilken enda sak vill klassen veta något om?','Om två saker är olika vet man inte vilken som gjorde skillnad.'],
    'Bara saltet ska vara olika. Då beror en skillnad i resultatet på saltet och inte på spiken.'),
  V('Tre elever förklarar skillnaden mellan att smälta och att reagera. Vem har den bästa förklaringen?', 'Hiba',
    [['Elias','Rost kan ta flera veckor. Är det ändå en kemisk reaktion?'],['Liam','Går en glass som smälter att få tillbaka? Vad händer i frysen?']],
    ['Vad är det som bildas i en kemisk reaktion?','Pröva varje förklaring på glass som smälter och på järn som rostar.'],
    'Det avgörande är om det bildas andra ämnen. Tiden avgör inte. Det som har smält kan bli fast igen.',
    TEXT('Smälta eller reagera?', 'Elias: ”En reaktion går fort, men att smälta tar tid.”', 'Hiba: ”Vid en reaktion finns andra ämnen efteråt. Smält smör är fortfarande smör.”', 'Liam: ”Det som har smält går aldrig att få tillbaka, men det som har reagerat går att ändra igen.”'))
];

/* KOLVAG: luft → klöver (A), klöver → ko (B), ko → luft (C) */
const PIL = (x1, y1, x2, y2) => { const l = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / l, w = (y2 - y1) / l, r = v => Math.round(v * 10) / 10;
  return `<line x1="${x1}" y1="${y1}" x2="${r(x2 - 8 * u)}" y2="${r(y2 - 8 * w)}" stroke="currentColor" stroke-width="2"/><path d="M${x2} ${y2}L${r(x2 - 10 * u - 5 * w)} ${r(y2 - 10 * w + 5 * u)}L${r(x2 - 10 * u + 5 * w)} ${r(y2 - 10 * w - 5 * u)}Z" fill="currentColor"/>`; };
const KOLVAG = { figure:`<svg viewBox="0 0 300 180" role="img" aria-label="Tre rutor med pilar emellan: luften överst, klövern nere till vänster och kon nere till höger. Pil A går från luften till klövern. Pil B går från klövern till kon. Pil C går från kon till luften."><g style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"><rect x="100" y="10" width="100" height="36" rx="8"/><rect x="10" y="130" width="90" height="36" rx="8"/><rect x="200" y="130" width="90" height="36" rx="8"/></g><g text-anchor="middle"><text x="150" y="33">luften</text><text x="55" y="153">klövern</text><text x="245" y="153">kon</text><text x="78" y="86">A</text><text x="150" y="138">B</text><text x="222" y="86">C</text></g>${PIL(122, 50, 66, 126)}${PIL(105, 148, 195, 148)}${PIL(234, 126, 178, 50)}</svg>` };
const MOSSE = TEXT('Mossen som sparar kol', 'Långt inne i skogen ligger en mosse. Marken är blöt och gungar när man går på den. Här växer vitmossa, år efter år.', 'I en vanlig skog bryts döda växter ner ganska fort. Nedbrytarna behöver syre för att arbeta snabbt. I mossen är det så blött att nästan inget syre kommer ner. Därför bryts de döda växterna ner mycket långsamt. De blir till torv, ett brunt lager som är fullt av kol. Lagret kan vara flera meter djupt och tusentals år gammalt.', 'Förr grävdes diken i många mossar för att få torr mark. Då kom luft ner i torven. Nedbrytarna satte fart, och kolet gick ut i luften som koldioxid.', 'I dag läggs diken igen på en del platser i Sverige. Vattnet stiger, och marken blir blöt igen. Fåglar och grodor kan också komma tillbaka.');

/* ---------- Del 2: Kol i naturen (kemi-ak6-kol-i-naturen) ---------- */
const B1 = [
  V('Vilken sak innehåller kol?', 'En bräda av ek',
    [['En ring av rent guld','Guld är ett eget grundämne. Vilken av sakerna kommer från något levande?'],['Ett fönster av glas','Glas görs mest av sand. Vilken av sakerna kommer från något levande?']],
    ['Vilken av sakerna har varit en del av något levande?','Fråga vad varje sak är gjord av, och var det kommer ifrån.'],
    'Eken har levt, och allt levande innehåller kol. Guld är ett annat grundämne, och glas görs mest av sand.'),
  T('Kol består bara av en enda sorts atomer. Det gör syre och järn också. Vad kallas sådana ämnen? (Ordet slutar på -ämnen.)', 'grundämnen', ['grundämne','grund ämnen'],
    [['näringsämnen','Näringsämnen finns i mat. Vad kallas ämnen med bara en sorts atomer?'],['kolämnen','Syre och järn är inget kol. Vad kallas alla tre med ett ord?'],['bränslen','Järn är inget bränsle. Vad kallas alla tre med ett ord?']],
    ['Vad har kol, syre och järn gemensamt?','Allt annat är byggt av de här ämnena. Första delen av ordet betyder ungefär botten.'],
    'Ett ämne med bara en sorts atomer kallas grundämne. Kol är ett grundämne. Koldioxid är det inte, för där sitter kol ihop med syre.', 'Vad kallas ett ämne som bara har en sorts atomer?'),
  V('Tre ord innehåller kol: träkol, stenkol och koldioxid. Vilket av dem är en gas?', 'Koldioxid',
    [['Träkol','Träkol är svarta bitar som görs av ved. Vilket av ämnena finns i luften?'],['Stenkol','Stenkol är en svart bergart som bryts ur marken. Vilket av ämnena finns i luften?']],
    ['Vilket av ämnena kan man inte ta i?','Två av dem är svarta och fasta.'],
    'Koldioxid är en gas i luften. Träkol görs av ved. Stenkol bryts ur marken och bildades för miljontals år sedan.'),
  V('Bilden visar hur kol byter plats. Vilken pil visar fotosyntesen?', 'Pil A',
    [['Pil B','Där äter kon av klövern. Var tar en växt in koldioxid?'],['Pil C','Där andas kon ut. Vem gör fotosyntes, växten eller kon?']],
    ['Vem gör fotosyntes, och vad behöver den från luften?','Hitta växten i bilden. Vilken pil kommer till den?'],
    'I fotosyntesen tar växten in koldioxid från luften. Det är pilen från luften till klövern, pil A.', KOLVAG),
  O('Följ kolet i havet. Ordna det som händer.', ['En torsk äter räkan.','En liten alg i havet tar in koldioxid.','Torsken släpper ut koldioxid när den andas.','En räka äter algen.'], 'BDAC',
    ['Vem kan ta in koldioxid och göra socker av den?','Fråga vid varje mening: Var är kolet nu?'],
    'Algen tar in koldioxid (B). Räkan äter algen (D). Torsken äter räkan (A). Torsken släpper ut kolet som koldioxid (C).', 'Vem måste ha kolet innan räkan kan få det?'),
  V('Vad bildades stenkol av?', 'Växter som levde för mycket länge sedan',
    [['Ved som någon har värmt nästan utan luft','Så gör man träkol. Hur lång tid tar det att bilda stenkol?'],['Vanliga stenar som har blivit svarta','Namnet kan lura en. Vad har levt och innehåller mycket kol?']],
    ['Var kommer allt kol i stenkolet ifrån?','Stenkol är ett fossilt bränsle. Vad betyder det?'],
    'Stenkol bildades av döda växter i sumpiga skogar. De täcktes av lera och pressades ihop under miljontals år.'),
  N('Hur många av bränslena är fossila?', 3,
    [[2,'Du är nära. Vilka bränslen har legat i marken i miljontals år?'],[4,'Ett av dem du räknat kommer från träd som växte nyss. Vilket?'],[5,'Ved kommer från träd som har växt i vår tid. Vilka andra bränslen är gamla?']],
    ['Vad betyder det att ett bränsle är fossilt?','Fråga vid varje bränsle: Kommer det från träd i vår tid eller från marken?'],
    'Råolja, stenkol och naturgas är fossila. Ved och träpellets kommer från träd som har växt i vår tid.',
    RADER('Ved från en björk','Råolja','Stenkol','Pellets av sågspån','Naturgas')),
  V('Bensin innehåller kol. Bilen kör tills tanken är tom. Var är kolet då?', 'I luften, i en gas',
    [['Ingenstans, det är slut','Bensinen är slut, men kan atomer försvinna? Vad kommer ut ur avgasröret?'],['Kvar inne i motorn','Då skulle motorn bli full av kol. Vad kommer ut ur avgasröret?']],
    ['Vad bildas när ett bränsle brinner?','Kolet försvinner inte, det byter plats.'],
    'När bensinen brinner reagerar kolet med syre. Då bildas koldioxid, som går ut genom avgasröret till luften.'),
  V('Fjädrarna på en blåmes innehåller kol. Var har blåmesen fått kolet ifrån?', 'Från maten',
    [['Från solljuset','Ljus är energi och innehåller inga atomer. Vad kommer in i fågelns kropp?'],['Från luften den andas in','En växt tar kol från luften. Kan en fågel göra det?']],
    ['Kan ett djur göra fotosyntes?','Tänk på frön och insekter. Vad är de byggda av?'],
    'Djur får kol när de äter. Frön och insekter innehåller kol, och fågeln bygger sin kropp av det.')
];

const B2 = [
  V('I vilken form är kolet när det följer pil C?', 'Som koldioxid',
    [['Som socker','Socker finns i klövern. Vad andas kon ut?'],['Som syre','Syre är ett eget grundämne utan kol. Vilken gas med kol andas kon ut?']],
    ['Vad gör kon så att kolet hamnar i luften?','Pilen går från ett djur till luften. Vilken gas andas djur ut?'],
    'Kon äter klöver och får kol. En del av kolet andas kon ut som koldioxid. Det är pil C.', KOLVAG),
  V('Ett timmerhus är 300 år gammalt. Var är kolet som träden en gång tog in?', 'Kvar i husets väggar',
    [['Uppe i luften igen','När går kolet i trä ut i luften? Har det hänt med huset?'],['Nere i marken i skogen','Tänk på vad stockarna är byggda av. Var är de nu?']],
    ['Vad är stockarna byggda av?','Trä släpper ut sitt kol när det ruttnar eller brinner. Har huset gjort det?'],
    'Träden byggde ved av kolet. Så länge trävirket varken ruttnar eller brinner stannar kolet där.'),
  V('En fleecetröja är gjord av plast, och plasten är gjord av råolja. Varför innehåller tröjan kol?', 'Oljan bildades av sådant som har levt.',
    [['Tyget har färgats med svart färg.','Finns det kol i en vit fleecetröja också? Vad är plasten gjord av?'],['Plast tar upp koldioxid ur luften.','Det är växter som gör det. Vad är plasten gjord av från början?']],
    ['Var kommer råolja ifrån?','Följ tröjan bakåt, steg för steg: tröja, plast, råolja. Vad fanns före oljan?'],
    'Råolja bildades av små växter och djur som levde i havet för miljontals år sedan. Kolet i dem finns kvar i oljan, i plasten och i tröjan.'),
  V('Diagrammet visar hur många av en miljon delar luft som var koldioxid. Talen är avrundade. Vad visar det?', 'Mängden ökade mest efter 1960.',
    [['Mängden ökade lika mycket varje år.','Hur stor var ökningen mellan 1750 och 1960? Och mellan 1960 och 2025?'],['Luften består mest av koldioxid.','430 av hur många delar? Läs frågan en gång till.']],
    ['Hur mycket ökade det före 1960, och hur mycket efter?','Räkna ut två skillnader och jämför dem. Titta också på hur många år det gäller.'],
    'Från 1750 till 1960 ökade mängden med 40, på 210 år. Från 1960 till 2025 ökade den med 110, på 65 år. Koldioxid är ändå bara en liten del av luften.',
    STAPLAR('Koldioxid i luften', 'delar av en miljon', 500, 100, [['år 1750', 280], ['år 1960', 320], ['år 2000', 370], ['år 2025', 430]])),
  V('Varför finns det så mycket kol i en mosse?', 'Det är för blött för nedbrytarna.',
    [['Vitmossan får sitt kol från vattnet.','Varifrån får växter på land sitt kol? Vad händer med mossan när den dör?'],['Någon har grävt ner kol i den.','Hur bildas torven enligt texten? Vad är den gjord av?']],
    ['Vad händer med de döda växterna i mossen?','Läs vad nedbrytarna behöver, och vad som saknas i den våta marken.'],
    'Nedbrytarna behöver syre för att arbeta snabbt. I den blöta torven finns nästan inget. Därför blir kolet i de döda växterna kvar.', MOSSE),
  T('Ved, bensin och naturgas kan alla brinna och ge värme. Vad kallas de med ett ord?', 'bränslen', ['bränsle','bränslet','bränslena'],
    [['fossila','Ved är inte fossil. Vilket ord passar för alla tre?'],['fossila bränslen','Ved är inte fossil. Vilket ord passar för alla tre?'],['kol','Alla innehåller kol, men det gör en banan också. Vad kallas saker som används för att ge värme?']],
    ['Vad använder man de tre sakerna till?','Ordet är släkt med brinna och bränna.'],
    'Ett bränsle är något som kan brinna och ge värme. Ved är inte fossilt, men bensin och naturgas är det.', 'Vad kallas något som används för att brinna och ge värme?'),
  O('Kolet i olja har gjort en lång resa. Ordna det som händer.', ['Råoljan pumpas upp ur marken.','Kolet går ut i luften som koldioxid.','Små alger och djur i havet dör och täcks av lera.','Bränsle av oljan brinner i en motor.','Resterna blir till olja under miljontals år.'], 'CEADB',
    ['Var fanns kolet innan det fanns någon olja?','Koldioxiden bildas först när bränslet används.'],
    'Alger och djur dör och täcks (C). De blir till olja (E). Oljan pumpas upp (A). Bränslet brinner (D). Kolet går ut i luften (B).', 'Vad måste finnas innan oljan kan pumpas upp?'),
  V('Maja säger: ”Kol är svart. Luften är genomskinlig. Alltså finns det inget kol i luften.” Vad har Maja missat?', 'I koldioxid sitter kolet ihop med syre.',
    [['Luften är svart om man tittar noga.','Ren luft har ingen färg. I vilket ämne i luften finns kolet?'],['Kol i luften finns bara som svart sot.','Sot är kol, men det finns en gas också. Vilken?']],
    ['Vilket ämne i luften innehåller kol?','När atomer sitter ihop på ett nytt sätt blir det ett ämne med andra egenskaper.'],
    'Koldioxid består av kol och syre. Den är en gas utan färg, fast rent kol ofta är svart. Kolet finns där, men i ett annat ämne.'),
  V('En kommun vill släppa ut mindre koldioxid från fossila bränslen. Vilken ändring hjälper?', 'Bussarna byter diesel mot el från vindkraft.',
    [['Bussarna byter diesel mot bensin från råolja.','Vad är bensin gjord av? Vad bildas när den brinner?'],['Bussarna får större tankar och tankas mer sällan.','Går det åt mindre diesel för samma resa då?']],
    ['Vilket av förslagen gör att mindre olja brinner?','Fråga vid varje förslag: Vad driver bussen, och vad bildas då?'],
    'Diesel och bensin görs oftast av råolja och ger koldioxid när de brinner. El från vindkraft görs utan att något bränsle brinner. Många kommuner i Sverige har redan bytt till elbussar.')
];

const B3 = [
  V('På en del platser i Sverige läggs diken i mossar igen. Vad händer då med koldioxiden från torven?', 'Den minskar, för torven blir blöt igen.',
    [['Den ökar, för vattnet löser upp torven.','Vad hände när marken var torr? Vad kan nedbrytarna inte göra när det är blött?'],['Den är samma, för växterna i torven är döda.','Det stämmer att de är döda. Men vad gör nedbrytarna med döda växter?']],
    ['Vad gjorde dikena med torven från början?','Jämför torr och blöt torv. När kommer syret ner till nedbrytarna?'],
    'När dikena läggs igen stiger vattnet. Då kommer mindre syre ner, och nedbrytarna arbetar långsamt. Mer av kolet stannar i torven. Blöta mossar släpper också ut en annan växthusgas, metan. Därför väljer man platserna noga.', MOSSE),
  V('Noah säger: ”Träkol och stenkol är båda svart kol. Då påverkar de mängden koldioxid i luften på samma sätt.” Vad har Noah missat?', 'Kolet i stenkol har varit borta från luften mycket längre.',
    [['Träkol innehåller kol men ger ingen koldioxid när det brinner.','Allt kol som brinner kan bli koldioxid. Vad är olika i tabellen?'],['Stenkol är en sorts sten, så det finns inget kol som kan brinna.','Stenkol är ett bränsle. Vad är olika i tabellen?']],
    ['När fanns kolet i luften senast?','Båda ger koldioxid när de brinner. Jämför hur gammalt kolet är.'],
    'Kolet i träkol var i luften för några tiotal år sedan, och nya träd kan ta in det igen. Kolet i stenkol har legat i marken i miljontals år. När det brinner blir det mer koldioxid i luften än förut.',
    TABELL('Två svarta bränslen', ['Bränsle','Görs av','Kolet togs ur luften'], [['träkol','träd','för ungefär 50 år sedan'],['stenkol','urgamla växter','för omkring 300 miljoner år sedan']])),
  N('Tabellen visar koldioxid i en skog under ett år. Hur många ton mer tar skogen in än den släpper ut?', 10,
    [[45,'Så blir det om man bara räknar med växterna. Vem mer släpper ut koldioxid?'],[55,'Så blir det om man glömmer att växterna också andas. Vad är hela utsläppet?'],[80,'Så mycket släpps ut sammanlagt. Hur mycket togs in?'],[170,'Du har lagt ihop allt. Vad går in i skogen, och vad går ut?']],
    ['Vad går in i skogen, och vad går ut ur den?','Lägg först ihop allt som släpps ut.'],
    'Ut går 45 + 35 = 80 ton. In går 90 ton. 90 − 80 = 10 ton mer in. Det kolet finns nu i stammar, rötter och jord.',
    TABELL('Koldioxid i skogen', ['Vad händer?','Ton'], [['växterna tar in','90'],['växterna släpper ut när de andas','45'],['djur och nedbrytare släpper ut','35']])),
  V('Tabellen visar två saker som verkar säga emot varandra. Hur kan båda stämma?', 'Hela världen släpper ut, inte bara Sverige.',
    [['En av raderna måste vara fel mätt.','Vad handlar den första raden om, och vad handlar den andra om?'],['Sverige har egen luft som inte blandas.','Stannar luft vid en gräns? Vad blåser omkring på hela jorden?']],
    ['Vilken rad gäller hela jorden, och vilken gäller ett land?','Så länge det släpps ut mer än växter och hav tar upp ökar mängden i luften.'],
    'Luften delas av hela jorden. Sveriges utsläpp har minskat, men världen släpper fortfarande ut mer än växter och hav tar upp. Därför arbetar många länder tillsammans för att minska utsläppen.',
    TABELL('Två mätningar (avrundade tal)', ['Vad?','1990','2025'], [['koldioxid i jordens luft, delar av en miljon','350','430'],['utsläpp av växthusgaser i Sverige, miljoner ton','71','47']])),
  O('Följ en kolatom. Börja när den sitter i luften ovanför en skog.', ['Stolen har gått sönder och brinner i ett värmeverk.','En tall tar in koldioxiden genom barren.','En maskros på en äng tar in koldioxiden.','Veden i tallen blir en stol.','Kolatomen är i luften igen, i koldioxid.'], 'BDAEC',
    ['Vad måste hända med tallen innan stolen finns?','Två växter tar in koldioxid. Den ena gör det i början, den andra i slutet.'],
    'Tallen tar in kolet (B). Veden blir en stol (D). Stolen brinner (A). Kolet är i luften igen (E). Sedan tar en maskros in det (C).', 'Var är kolatomen i varje mening? Kan den hamna där direkt från platsen före?'),
  V('Omar har skrivit om kolets väg. En av meningarna är fel. Vad borde det stå i stället?', 'Trädet tar in kolet genom bladen.',
    [['Larven får sitt kol från luften.','Vad äter larven? Kan djur göra fotosyntes?'],['Fågeln andas ut kolet som syre.','Vilken gas med kol andas djur ut? Är den meningen verkligen fel?']],
    ['Var i växten kommer koldioxiden in?','Pröva en mening i taget. Vad vet du om fotosyntesen?'],
    'Mening 1 är fel. Rötterna tar upp vatten och mineraler. Kolet kommer in genom bladen, som koldioxid från luften.',
    RADER('Trädet tar upp kol ur jorden med rötterna.','En larv äter av bladen och får kol.','En fågel äter larven.','Fågeln andas ut kolet som koldioxid.')),
  V('I en reklam står det: ”Vår påse är gjord av sockerrör i stället för olja. Därför är den helt fri från kol!” Vad är fel?', 'Sockerrör är växter, och växter innehåller kol.',
    [['Påsar går bara att göra av råolja.','Plast kan göras av växter också. Vad består växter av?'],['Det finns inget kol i råolja heller.','Råolja bildades av sådant som har levt. Vad finns i allt levande?']],
    ['Vad är allt levande byggt av?','Att en påse inte är av olja säger bara vad den inte är gjord av. Vad är sockerrör?'],
    'Påsen innehåller kol, för sockerrör är en växt. Skillnaden är att det kolet nyss togs ur luften. Det har inte legat i marken i miljontals år.'),
  V('Att plantera träd är ett sätt att ta in koldioxid. Varför behöver man också elda mindre olja och stenkol?', 'Träd växer långsamt och hinner inte ta in allt.',
    [['Träd gör ingen fotosyntes förrän de är fullvuxna.','Små träd har också gröna blad. Hur lång tid tar det för ett träd att bli stort?'],['Träd kan bara ta in koldioxid som djur har andats ut.','Finns det någon skillnad på koldioxid från djur och från motorer?']],
    ['Hur fort växer ett träd, och hur fort brinner olja?','Jämför mängden: Kolet i marken samlades under miljontals år.'],
    'Olja och stenkol samlades under miljontals år men brinner på en kort stund. Träden hinner inte ta in allt. Därför behövs båda sakerna, och på många håll byts olja och stenkol mot sol, vind och vatten.'),
  V('Hiba har gjort fyra kort till ett spel. På vilket kort står det något som inte stämmer?', 'Träkol',
    [['Kol','Vad är ett grundämne? Finns det kol i allt levande?'],['Stenkol','Var hittar man stenkol, och hur gammalt är det?'],['Koldioxid','Vad betyder de två delarna av ordet? Är det en gas?']],
    ['Vilka bränslen är fossila?','Kontrollera två saker på varje kort. Den ena kan stämma fast den andra är fel.'],
    'Träkol görs av ved från träd i vår tid. Det är alltså inte fossilt. Stenkol är ett fossilt bränsle.',
    TABELL('Hibas kort', ['Kort','Text på kortet'], [['Kol','grundämne som finns i allt levande'],['Stenkol','fossilt bränsle som bryts ur marken'],['Träkol','fossilt bränsle som görs av ved'],['Koldioxid','gas där kol sitter ihop med syre']]))
];

/* ---------- Del 3: Vad innehåller maten? (kemi-ak6-vad-innehaller-maten) ---------- */
/* Tal per 100 g: Livsmedelsverkets livsmedelsdatabas, avrundade */
const GRYTA = TEXT('En gryta som alla kan äta', 'Matlagningsgruppen på fritids ska bjuda på middag. Ledaren Sara skriver upp vad gästerna äter. Någon äter vegetariskt, någon äter halal och någon är allergisk mot mjölk.', '”Då gör vi en rätt som passar alla”, säger Liam. Gruppen bestämmer sig för en gryta med kikärtor, morötter, tomater och spenat. Till den blir det bulgur.', 'Först får löken mjukna i rapsolja. Sedan åker allt annat ner i grytan. Det doftar spiskummin och vitlök i hela köket.', 'Medan grytan puttrar pratar gruppen om vad som finns i den. Kikärtorna ger protein, och bulgurn ger stärkelse. Oljan ger fett. I morötterna finns ämnen som kroppen gör A-vitamin av. Spenaten innehåller järn.', 'När gästerna kommer står en stor gryta på bordet. Alla kan ta av samma mat.');

const D1 = [
  V('Linser, fisk och ägg innehåller mycket protein. Vad använder kroppen protein till?', 'Att bygga och laga sig',
    [['Att ta upp vissa vitaminer','Det hjälper fett till med. Vad är muskler och hud byggda av?'],['Att göra blodet flytande','Det gör vatten. Vad är muskler och hud byggda av?']],
    ['Vad är muskler, hud och hår byggda av?','Tänk på vad kroppen behöver när ett skrubbsår ska läka.'],
    'Kroppen bygger och lagar till exempel muskler, hud och hår med protein.'),
  V('I vilken mat finns det mest stärkelse?', 'I kokt ris',
    [['I rapsolja','Olja är nästan bara fett. I vilken mat finns kolhydrater?'],['I stekt lax','Lax innehåller mest protein, fett och vatten. I vilken mat finns kolhydrater?']],
    ['Vilken sorts näringsämne är stärkelse?','Stärkelse kommer från växter. De sparar den i korn, frön och rötter.'],
    'Stärkelse är en kolhydrat. Den finns i till exempel ris, bröd, pasta och potatis.'),
  T('Rapsolja, smör och avokado innehåller mycket av ett näringsämne. Det ger energi och hjälper kroppen att ta upp vissa vitaminer. Vilket?', 'fett', ['fettet','fetter'],
    [['protein','Protein bygger kroppen. Vad är det mest av i olja?'],['kolhydrater','De ger också energi, men finns inte i olja. Vad är det mest av där?'],['olja','Olja är maten. Vad heter näringsämnet i den?']],
    ['Vilket näringsämne består olja nästan bara av?','Det kan göra en fläck på papper som inte torkar bort.'],
    'Olja består nästan bara av fett. Kroppen behöver fett för energi och för att ta upp vissa vitaminer.', 'Vilket näringsämne finns det mest av i olja?'),
  V('Ett näringsämne använder kroppen mest till att bygga och laga sig. I vilken mat i tabellen finns mest av det, per 100 gram?', 'I kokta linser',
    [['I kokt ris','I ris finns det mest kolhydrater. Vilken kolumn visar ämnet som kroppen bygger med?'],['I rå morot','Vilket näringsämne bygger kroppen med? Titta i den kolumnen.']],
    ['Vad heter näringsämnet som kroppen bygger med?','Välj först rätt kolumn. Jämför sedan talen i den.'],
    'Kroppen bygger med protein. I linserna finns 11 gram, i riset 3 gram och i moroten 1 gram per 100 gram.',
    TABELL('Gram per 100 gram', ['Mat','Kolhydrater','Protein'], [['kokta linser','15','11'],['kokt ris','25','3'],['rå morot','7','1']])),
  V('Kalcium är en mineral. Vad behöver kroppen kalcium till?', 'Skelett och tänder',
    [['Hår och naglar','De är mest byggda av protein. Vad i kroppen är riktigt hårt och starkt?'],['Energi till musklerna','Den kommer från kolhydrater och fett. Vad i kroppen är riktigt hårt och starkt?']],
    ['Vad i kroppen är hårt?','Kalcium finns också i snäckskal och krita.'],
    'Kalcium gör skelettet och tänderna hårda och starka. Kalcium finns till exempel i mjölk, bönor och sesamfrön.'),
  N('Hur många av orden är namn på näringsämnen?', 3,
    [[2,'Du är nära. Mineraler och vitaminer är också näringsämnen. Vilka ord är det?'],[4,'Ett av orden du räknat är en måltid eller en maträtt. Vilket?'],[5,'Är frukost ett ämne i maten?']],
    ['Vad betyder näringsämne?','Skilj på mat, måltider och ämnen som finns inne i maten.'],
    'Protein, järn och C-vitamin är näringsämnen. Järn är en mineral. Frukost är en måltid och soppa är en maträtt.',
    RADER('Protein','Frukost','Järn','C-vitamin','Soppa')),
  V('En klass gnider avokado och morot mot var sin ruta på ett papper. När papperet har torkat finns bara avokadons fläck kvar. Vad visar det?', 'Avokado innehåller fett.',
    [['Avokado innehåller mest vatten.','Vad händer med vatten när papperet torkar?'],['Morot saknar näringsämnen.','Provet letar efter ett enda näringsämne. Vilket?']],
    ['Vad torkar bort från papperet, och vad stannar kvar?','Tänk på vad som händer om man spiller matolja på en tröja.'],
    'Vatten avdunstar, men fett stannar kvar i papperet. Fläcken visar att avokado innehåller fett. Morot innehåller andra näringsämnen, till exempel kolhydrater.'),
  O('Raderna visar kolhydrater per 100 gram. Ordna från mest till minst.', ['Rå morot: 7 gram','Havregryn: 64 gram','Tofu: 1 gram','Kokt ris: 25 gram'], 'BDAC',
    ['Vilket tal är störst?','Kontrollera att du börjar med mest och slutar med minst.'],
    'Havregryn 64 (B), kokt ris 25 (D), morot 7 (A) och tofu 1 (C). Torra gryn har mycket stärkelse.', 'Vilken mat har det största talet?'),
  V('En maträtt består av couscous, kikärtor och röd paprika. Vad i rätten ger mest C-vitamin?', 'Paprikan',
    [['Kikärtorna','Kikärtor ger mycket protein och fibrer. I vilken sorts mat finns det mycket C-vitamin?'],['Couscousen','Couscous ger mycket stärkelse. I vilken sorts mat finns det mycket C-vitamin?']],
    ['I vilken sorts mat finns C-vitamin?','Tänk på apelsin, tomat och broccoli. Vad i rätten liknar dem mest?'],
    'C-vitamin finns i frukt, bär och grönsaker. Röd paprika innehåller mycket. Kikärtorna och couscousen ger andra näringsämnen.')
];

const D2 = [
  V('Vilket ämne i tabellen finns i linserna men inte i laxen eller ägget?', 'Fibrer',
    [['Protein','Titta på laxens rad. Vad står det under protein?'],['Fett','Titta på laxens rad. Vad står det under fett?']],
    ['Vad betyder en nolla i tabellen?','Linser är frön från en växt. Lax och ägg kommer från djur. Vad finns bara i växter?'],
    'Fibrer finns i växter. De hjälper magen och tarmen att fungera. Protein finns i alla tre.',
    TABELL('Gram per 100 gram', ['Mat','Protein','Fett','Fibrer'], [['kokta linser','11','1','9'],['rå lax','20','14','0'],['kokt ägg','12','10','0']])),
  V('I morötter finns ämnen som kroppen gör A-vitamin av. Varför tar kroppen upp mer av dem om det finns lite olja i maten?', 'Ämnena löser sig i fett.',
    [['Oljan är full av C-vitamin.','Olja består nästan bara av ett näringsämne. Vilket?'],['Oljan blir till protein i magen.','Ett näringsämne blir inte ett annat i magen. Vad gör olja med ämnen som inte löser sig i vatten?']],
    ['Vad består olja av?','En del ämnen löser sig i vatten. Andra gör det inte. Vad kan de lösa sig i?'],
    'A-vitamin och ämnena i moroten löser sig i fett, inte i vatten. Därför hjälper fettet kroppen att ta upp dem.'),
  V('Järn är en mineral som blodet behöver. Vad hjälper järnet blodet att göra?', 'Föra runt syre i kroppen',
    [['Hålla skelettet hårt','Det gör en annan mineral. Vad hämtar blodet i lungorna?'],['Ge energi till hjärnan','Energin kommer från till exempel kolhydrater. Vad hämtar blodet i lungorna?']],
    ['Vad hämtar blodet i lungorna?','Alla delar av kroppen behöver en viss gas, hela tiden.'],
    'I blodet finns ett rött ämne som innehåller järn. Det binder syre i lungorna och lämnar det i resten av kroppen.'),
  V('Vilken slutsats stämmer med diagrammet?', 'Protein finns i mat från både växter och djur.',
    [['Protein finns bara i mat som kommer från djur.','Vilka av staplarna visar mat från växter? Är de noll?'],['Det finns inget protein alls i kokt ris.','Riset har en kort stapel. Är den noll?']],
    ['Vilken mat i diagrammet kommer från växter?','Pröva varje slutsats mot varje stapel. Det räcker att en stapel säger emot.'],
    'Linser, bönor, tofu och ris kommer från växter, och alla innehåller protein. Ägg kommer från djur. Därför kan man äta på många olika sätt och ändå få protein.',
    STAPLAR('Protein i 100 gram', 'gram', 15, 5, [['kokt ägg', 12], ['kokta linser', 11], ['röda bönor', 9], ['tofu', 7], ['kokt ris', 3]])),
  V('Vilka två saker i måltiden ger mest kolhydrater?', 'Bulgurn och kikärtorna',
    [['Tomaterna och spenaten','De består mest av vatten. I vilken sorts mat finns stärkelse?'],['Rapsoljan och spenaten','Oljan är nästan bara fett. I vilken sorts mat finns stärkelse?']],
    ['Vilka delar av måltiden är frön eller korn från växter?','En av sakerna står rakt ut i texten. Den andra är en baljväxt, som linser och bönor.'],
    'Bulgur görs av vete och har mycket stärkelse. Kikärtor har både stärkelse och protein. En mat kan ge flera näringsämnen samtidigt.', GRYTA),
  T('Kalcium, järn och jod är ämnen som kroppen behöver små mängder av. De finns från början i berg, jord och vatten. Vad kallas de med ett ord?', 'mineraler', ['mineral','mineralerna','mineralämnen'],
    [['vitaminer','Vitaminer behövs också i små mängder, men de bildas i levande saker. Vad kallas ämnen från berg och jord?'],['metaller','Jod är ingen metall. Vad kallas alla tre när de finns i mat?'],['näringsämnen','Det stämmer, men det är protein och fett också. Vilken sorts näringsämnen är de här?']],
    ['Vilka näringsämnen kommer från berg och jord?','Det finns två grupper som behövs i små mängder. Den ena heter vitaminer.'],
    'Mineraler finns i jord och vatten. Växterna tar upp dem, och vi får dem genom maten.', 'Vad kallas gruppen av näringsämnen som kommer från berg och jord?'),
  V('Stärkelsen i en potatis delas till socker i kroppen. Vad använder kroppen mest sockret till?', 'Energi till muskler och hjärna',
    [['Hårda ben i skelettet','Vilken mineral behövs till det? Vad ger kolhydrater kroppen?'],['Ny hud när ett sår läker','Vilket näringsämne bygger kroppen med? Vad ger kolhydrater?']],
    ['Vad ger kolhydrater kroppen?','Tänk på vad som krävs för att röra sig och tänka.'],
    'Kolhydrater ger energi. Blodet för sockret till bland annat musklerna och hjärnan.'),
  O('Vad händer med proteinet i en bönsallad? Ordna händelserna.', ['Blodet tar med sig de små delarna runt i kroppen.','Magen och tarmen delar proteinet i små delar.','Kroppen bygger till exempel muskler av delarna.','Någon äter bönsalladen.'], 'DBAC',
    ['Var i kroppen hamnar maten först?','Proteinet är för stort för att gå in i blodet som det är.'],
    'Någon äter (D). Magen och tarmen delar proteinet (B). Blodet för delarna vidare (A). Kroppen bygger med dem (C).', 'Vad måste hända innan delarna kan komma in i blodet?'),
  N('På en burk röda bönor står det: protein 9 gram per 100 gram. I burken finns 300 gram bönor. Hur många gram protein finns i hela burken?', 27,
    [[9,'Så mycket finns i 100 gram. Hur många hundra gram finns i burken?'],[309,'Du har lagt ihop två tal som betyder olika saker. Hur många hundra gram finns i burken?'],[12,'Har du lagt ihop 9 och 3? Vad händer med proteinet om man har tre gånger så mycket bönor?']],
    ['Hur många gånger får 100 gram plats i 300 gram?','Varje 100 gram bönor innehåller lika mycket protein.'],
    '300 gram är 3 gånger 100 gram. 3 · 9 = 27 gram protein.')
];

const D3 = [
  V('Tabellen visar 100 gram torra linser och 100 gram kokta linser. Varför är det mindre protein i 100 gram av de kokta?', 'De har tagit upp vatten.',
    [['Proteinet har blivit fett.','Titta på kolumnen för vatten i stället. Vad har hänt med linserna i kastrullen?'],['Proteinet försvinner av värmen.','Protein ändrar sig av värme men finns kvar. Vad har kommit till i linserna?']],
    ['Vilket tal i tabellen har ökat mest?','Linser sväller när de kokas. Vad är det de fylls med?'],
    'Linserna suger upp vatten när de kokas. Av 100 gram kokta linser är mer än hälften vatten. Då får det plats mindre av allt annat, men proteinet har inte försvunnit.',
    TABELL('Gram per 100 gram linser', ['Linser','Vatten','Protein'], [['torra','10','24'],['kokta','64','11']])),
  V('Tabellen visar tomat, avokado och kokt bulgur, men namnen saknas. Vilken rad är avokado?', 'Mat 2',
    [['Mat 1','Den består nästan bara av vatten. Vad vet du om näringen i avokado?'],['Mat 3','Där är det mest kolhydrater. Vad gör en avokado så krämig?']],
    ['Vilket näringsämne finns det mycket av i avokado?','Börja med den du är säkrast på. Bulgur görs av vete. Vad finns det mycket av i vete?'],
    'Avokado har mycket fett för att vara en frukt: 20 gram. Mat 1 är tomat, som mest är vatten. Mat 3 är bulgur, som har mycket stärkelse.',
    TABELL('Gram per 100 gram', ['Mat','Fett','Kolhydrater','Vatten'], [['1','0','3','95'],['2','20','2','70'],['3','1','23','67']])),
  N('100 gram kokta linser innehåller 11 gram protein, 15 gram kolhydrater, 9 gram fibrer och 1 gram fett. Resten är nästan bara vatten. Hur många gram är resten?', 64,
    [[36,'Så mycket väger näringsämnena tillsammans. Hur mycket är kvar upp till 100?'],[73,'Har du räknat med fibrerna?'],[65,'Har du räknat med fettet?'],[136,'Blir det mer än 100 gram? Vad ska dras bort från 100?']],
    ['Hur mycket väger alla uppräknade ämnen tillsammans?','Allt tillsammans ska bli 100 gram.'],
    '11 + 15 + 9 + 1 = 36 gram. 100 − 36 = 64 gram. Mer än hälften av en kokt lins är alltså vatten.'),
  V('Kikärtorna är slut. Gruppen vill ha något annat som ger mycket protein, och alla gäster ska kunna äta. Vad passar?', 'Röda linser',
    [['Riven ost','Ost ger protein. Men vad är ost gjord av, och vad står det om gästerna?'],['Kyckling','Kyckling ger protein. Men passar den alla gäster i texten?'],['Mer rapsolja','Oljan passar alla. Men vilket näringsämne ger den?']],
    ['Vilka två krav ska maten klara?','Läs första stycket en gång till. Pröva varje förslag mot varje gäst.'],
    'Röda linser ger protein och kommer från en växt. De innehåller ingen mjölk. Ost, kyckling och olja klarar bara ett av kraven.', GRYTA),
  V('Omar gnider en tomat mot ett papper. Efter en minut syns en fläck, och Omar skriver: ”Tomat innehåller mycket fett.” Vad är problemet?', 'Fläcken kan vara vatten som inte har torkat.',
    [['Provet fungerar bara på mat som kommer från djur.','Fett finns i växter också, till exempel i oliver. Vad finns det mest av i tomat?'],['Tomat har så mycket protein att papperet blir blött.','Protein gör inte papper blött. Vad finns det mest av i tomat?']],
    ['Vad består en tomat mest av?','Omar tittade redan efter en minut. Vad händer med fläcken om papperet får ligga längre?'],
    'En tomat är mest vatten. En vattenfläck torkar bort, men en fettfläck blir kvar. Omar måste vänta tills papperet är torrt.'),
  V('I en skål finns 200 gram kokta linser och 10 gram sesampasta. Var finns det mest järn?', 'I linserna',
    [['I sesampastan','Den har mest per 100 gram. Men hur mycket sesampasta finns i skålen?'],['Lika mycket i båda','Räkna ut hur mycket järn 200 gram linser ger. Hur mycket ger 10 gram sesampasta?']],
    ['Hur många gram finns det av varje sak?','200 gram är två gånger 100 gram. Hur stor del av 100 gram är 10 gram?'],
    'Linserna ger 2 · 3 = 6 milligram järn. 10 gram sesampasta är en tiondel av 100 gram och ger ungefär 0,8 milligram. Mängden mat spelar roll, inte bara talet per 100 gram.',
    TABELL('Järn per 100 gram', ['Mat','Järn'], [['kokta linser','3 mg'],['sesampasta','8 mg']])),
  V('Socker, fett och protein har något gemensamt som vatten och salt saknar. Vad?', 'De innehåller kol.',
    [['De löser sig i vatten.','Löser sig olja i vatten? Vad är de tre ämnena byggda av?'],['De är alla vita.','Är rapsolja vit? Vad är de tre ämnena byggda av?']],
    ['Varifrån kommer socker, fett och protein från början?','De tre bildas i växter och djur. Vilket grundämne finns i allt levande?'],
    'Socker, fett och protein bildas i levande varelser och är byggda med kolatomer. Vatten och salt innehåller inget kol. Därför får kroppen sitt kol från maten.'),
  O('Fyra skålar har olika mycket mat i. Ordna från mest till minst protein i skålen.', ['200 gram kokt ris (3 gram protein per 100 gram)','100 gram kokta linser (11 gram protein per 100 gram)','300 gram yoghurt (3 gram protein per 100 gram)','200 gram tofu (7 gram protein per 100 gram)'], 'DBCA',
    ['Räcker det att titta på talet per 100 gram?','Räkna ut proteinet i varje skål först. 200 gram är två gånger 100 gram.'],
    'Tofu 2 · 7 = 14 (D). Linser 11 (B). Yoghurt 3 · 3 = 9 (C). Ris 2 · 3 = 6 (A).', 'Hur många hundra gram finns i varje skål? Vad blir proteinet då?'),
  V('Sara säger: ”Kalcium finns bara i vit mat, för skelettet är vitt.” Vilken rad i tabellen visar att det inte stämmer?', 'Raden om röda bönor',
    [['Raden om mjölk','Mjölk är vit och har mycket kalcium. Säger den emot Sara?'],['Raden om yoghurt','Yoghurt är vit och har mycket kalcium. Säger den emot Sara?'],['Raden om kokt ris','Riset är vitt och har nästan inget kalcium. Men säger Sara att all vit mat har kalcium?']],
    ['Vad måste en mat vara för att säga emot ordet bara?','Leta efter en mat som inte är vit. Hur mycket kalcium har den?'],
    'Röda bönor är inte vita men innehåller ändå kalcium. Färgen på maten säger inte vilka mineraler som finns i den.',
    TABELL('Kalcium per 100 gram', ['Mat','Kalcium'], [['mjölk','120 mg'],['yoghurt','120 mg'],['röda bönor','80 mg'],['kokt ris','1 mg']]))
];

omrade({ arskurs:'6', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak6-kemiska-reaktioner', spar:1, uppgift:A1[0] },
    { del:'kemi-ak6-kol-i-naturen', spar:1, uppgift:B1[0] },
    { del:'kemi-ak6-vad-innehaller-maten', spar:1, uppgift:D1[0] },
    { del:'kemi-ak6-kemiska-reaktioner', spar:2, uppgift:A2[0] },
    { del:'kemi-ak6-kol-i-naturen', spar:2, uppgift:B2[2] },
    { del:'kemi-ak6-vad-innehaller-maten', spar:2, uppgift:D2[3] },
    { del:'kemi-ak6-kemiska-reaktioner', spar:3, uppgift:A3[1] },
    { del:'kemi-ak6-kol-i-naturen', spar:3, uppgift:B3[1] }
  ],
  delar:{
'kemi-ak6-kemiska-reaktioner': {
  titel:'Kemiska reaktioner i vardagen',
  forklaring:[
    'I en [[kemisk reaktion]] bildas ett eller flera [[nya ämnen|nytt ämne]]. Järn som rostar är ett exempel. [[Rost]] är ett annat ämne än järn, med andra egenskaper.',
    'Det finns [[tecken]] att leta efter: en gas bildas, färgen ändras, det blir varmt eller lyser, eller så kommer en ny lukt. Ett tecken är en ledtråd, inte ett bevis. Läsk bubblar till exempel utan att någon ny gas bildas.',
    'När något smälter, fryser, löser sig eller går sönder är det samma ämne som förut. Det är ingen kemisk reaktion. Fråga därför alltid: Finns det ett nytt ämne nu?',
    'Ämnen försvinner inte i en kemisk reaktion. De blir andra ämnen. En del av dem kan vara gaser, som [[koldioxid]], och dem ser man inte.'
  ],
  exempel:{ titel:'Exempel: Två gamla tidningar', steg:[
    'En tidning rivs i små bitar. Bitarna är fortfarande papper. Det är ingen kemisk reaktion.',
    'En annan tidning ligger i ett soligt fönster hela sommaren. Den blir gul och skör.',
    'Färgen har ändrats, och det är ett tecken.',
    'Finns det ett nytt ämne? Ja, papperet har reagerat med syre i ljuset. Gula ämnen har bildats.',
    'Alltså har det skett en kemisk reaktion i den gula tidningen.'] },
  ord:{
    'kemisk reaktion':'När ett eller flera ämnen blir till nya ämnen. Man säger också att ämnena reagerar.',
    'nytt ämne':'Ett ämne som inte fanns förut och som har andra egenskaper.',
    'rost':'Ett brunt ämne som bildas när järn reagerar med syre och vatten.',
    'tecken':'Något man kan se, känna eller lukta och som tyder på en kemisk reaktion.',
    'koldioxid':'En gas utan färg och lukt. Den bildas till exempel när ved brinner.',
    'ärg':'Ett grönt ämne som bildas på koppar utomhus.',
    'lösa sig':'När ett ämne sprider ut sig så fint i en vätska att det inte syns. Ämnet finns kvar.',
    'rostfritt stål':'En metall av järn och andra metaller som är gjord för att inte rosta så snabbt.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{
    uppgift:'Ett yngre barn säger: ”När en isglass smälter och när en järnhink blir rostig är det samma sorts förändring.”\n\nSkriv 6–10 meningar till barnet. Förklara vad som är olika.',
    checklista:['Jag har förklarat vad som händer med isglassen.','Jag har förklarat vad som händer med hinken.','Jag har använt orden nytt ämne och kemisk reaktion.','Jag har skrivit 6–10 meningar.'],
    exempel:'Båda sakerna förändras, men på olika sätt. När isglassen …',
    modell:{
      1:'Båda sakerna förändras, men på olika sätt. Isglassen blir flytande när den smälter. Den är fortfarande samma ämne. I frysen kan den bli fast igen. Hinken är av järn. Järnet blir till rost, som är ett nytt ämne. Därför är det en kemisk reaktion.',
      2:'Det är sant att båda sakerna förändras, men bara den ena är en kemisk reaktion. Isglassen blir varmare och går från fast till flytande. Det är samma vatten, socker och smak som förut. Därför går den att frysa igen. Med hinken är det annorlunda. Järnet reagerar med syre i luften och med vatten från regnet. Då bildas rost, som är ett nytt ämne. Rosten är brun och flagnar, och den blir inte järn igen om man torkar hinken.',
      3:'Jag förstår att det kan se ut som samma sak, för både isglassen och hinken ser annorlunda ut efteråt. För att veta skillnaden måste man fråga om det har bildats ett nytt ämne. När isglassen smälter byter den bara form. Allt som fanns i den finns kvar, och den kan bli fast igen i frysen. Hinken är av järn, och järn reagerar med syre och vatten. Då bildas rost. Rosten har andra egenskaper än järnet: den är brun, den flagnar och den är inte lika stark. Att något byter färg är ett tecken, men det räcker inte som bevis. Det som gör rosten till en kemisk reaktion är att den är ett nytt ämne.'
    }
  }
},
'kemi-ak6-kol-i-naturen': {
  titel:'Kol i naturen',
  forklaring:[
    '[[Kol]] är ett [[grundämne]]. Det finns i allt som lever eller har levt. I luften finns kol i gasen [[koldioxid]], där det sitter ihop med syre. Kol, [[träkol]], [[stenkol]] och koldioxid är alltså olika saker.',
    'Kolet byter plats i ett [[kretslopp]]. Växter tar in koldioxid och bygger socker i [[fotosyntesen|fotosyntes]]. Djur får kol när de äter. Växter, djur och [[nedbrytare]] släpper ut koldioxid när de andas.',
    'Många [[bränslen|bränsle]] innehåller kol. När de brinner bildas koldioxid. Råolja, stenkol och naturgas är [[fossila bränslen|fossilt bränsle]]. Kolet i dem har legat i marken i miljontals år. När de brinner blir det mer koldioxid i luften än förut.',
    'Koldioxid är en [[växthusgas]] som håller kvar värme vid jorden. När den ökar blir klimatet varmare. Därför byter många länder, städer och företag till sol, vind och vatten, och många åker mer buss, tåg och cykel.'
  ],
  exempel:{ titel:'Exempel: Kolet i en fjäril', steg:[
    'En nässla tar in koldioxid ur luften och bygger sina blad.',
    'En larv äter av bladen. Nu finns en del av kolet i larven.',
    'Larven blir en fjäril. Kolet finns kvar i kroppen och vingarna.',
    'Fjärilen andas ut koldioxid. En del av kolet är då i luften igen.',
    'Samma kolatomer har alltså funnits i luften, i en växt och i ett djur.'] },
  ord:{
    'kol':'Ett grundämne som finns i allt levande. Tecknet är C.',
    'grundämne':'Ett ämne som bara består av en sorts atomer.',
    'atom':'En mycket liten byggsten. Allt omkring oss är byggt av atomer.',
    'koldioxid':'En gas i luften där kol sitter ihop med syre.',
    'fotosyntes':'När växter gör socker av koldioxid och vatten med hjälp av ljus.',
    'kretslopp':'När något går runt och kommer tillbaka, gång på gång.',
    'nedbrytare':'Svampar, bakterier och smådjur som bryter ner döda växter och djur.',
    'bränsle':'Något som kan brinna och ge värme, till exempel ved eller bensin.',
    'fossilt bränsle':'Bränsle som bildades av växter och djur för miljontals år sedan: råolja, stenkol och naturgas.',
    'träkol':'Svarta bitar som görs när ved värms nästan utan luft.',
    'stenkol':'En svart bergart som brinner. Den bildades av växter för miljontals år sedan.',
    'växthusgas':'En gas i luften som håller kvar värme vid jorden, till exempel koldioxid.',
    'utsläpp':'Det som kommer ut i luften eller vattnet, till exempel från motorer.',
    'torv':'Brun jord av gamla växter som inte har brutits ner. Den finns i mossar.'
  },
  antal:8,
  spar:{ 1:B1, 2:B2, 3:B3 },
  skriv:{
    uppgift:'En skola har fått en ny bänk av lärkträ. Bredvid den ska det stå en skylt med rubriken ”I den här bänken finns kol från luften”.\n\nSkriv texten till skylten, 6–10 meningar. Förklara hur kolet kom till bänken och vart det kan ta vägen sedan.',
    checklista:['Jag har skrivit hur trädet fick sitt kol och använt ordet fotosyntes.','Jag har skrivit var kolet är nu.','Jag har skrivit vad som händer med kolet om bänken ruttnar eller brinner.','Jag har skrivit 6–10 meningar.'],
    exempel:'Den här bänken var en gång ett träd. Trädet tog in …',
    modell:{
      1:'Den här bänken var en gång ett träd. Trädet tog in koldioxid från luften. I koldioxid finns kol. Trädet använde kolet i fotosyntesen och byggde ved. Nu sitter kolet i bänken. Om bänken ruttnar går kolet ut i luften igen.',
      2:'Den här bänken var en gång ett lärkträd. Trädet hade barr som tog in koldioxid från luften. I fotosyntesen gjorde trädet socker av koldioxiden och vatten. Sockret använde trädet när det byggde sin ved. Därför finns det kol i brädorna som du sitter på. Kolet stannar här så länge bänken är hel. En dag blir bänken gammal och ruttnar. Då bryter svampar och bakterier ner träet, och kolet går ut i luften som koldioxid.',
      3:'Kolet i den här bänken har varit ute och rest. För några tiotal år sedan fanns det i luften, i gasen koldioxid. Ett lärkträd tog in gasen genom sina barr. I fotosyntesen byggde trädet socker av koldioxiden och vatten, och av sockret blev det ved. Nu är kolet lagrat i brädorna, och det stannar där så länge bänken är hel. Om bänken ruttnar bryter nedbrytare ner träet. Om den brinner går det mycket fortare, men resultatet liknar det förra: kolet blir koldioxid i luften. Då kan ett nytt träd ta in det. Så går kolet runt i ett kretslopp, och just nu gör det en paus här.'
    }
  }
},
'kemi-ak6-vad-innehaller-maten': {
  titel:'Vad innehåller maten?',
  forklaring:[
    'I mat finns [[näringsämnen|näringsämne]]. Det är ämnen som kroppen behöver. Kroppen använder dem till olika saker och behöver alla.',
    '[[Kolhydrater]] och [[fett]] ger kroppen [[energi]]. [[Stärkelse]] är en kolhydrat som finns i ris, bröd och potatis. [[Fibrer]] är också kolhydrater. De finns i växter och hjälper magen och tarmen. Fett behövs dessutom för att ta upp vissa vitaminer. [[Protein]] använder kroppen för att bygga och laga sig.',
    '[[Vitaminer]] och [[mineraler]] behövs i små mängder. Kalcium behövs till skelett och tänder, och järn behövs till blodet. Kroppen behöver också vatten. Socker, stärkelse, fett och protein är byggda med kol. Vatten och mineraler är det inte.',
    'På förpackningar finns en [[näringsdeklaration]]. Den visar hur mycket som finns i 100 gram. Fett kan man också hitta med ett papper: vatten torkar bort, men en fettfläck blir kvar. Försöket gör ni i klassrummet med läraren.'
  ],
  exempel:{ titel:'Exempel: Läsa på ett paket fullkornspasta', steg:[
    'På paketet står det: kolhydrater 67 gram, protein 11 gram, fibrer 9 gram och fett 2 gram per 100 gram.',
    'Störst är talet för kolhydrater. Kroppen använder dem till energi.',
    'Pastan ger också protein, som kroppen bygger och lagar sig med.',
    'Fibrerna hjälper magen och tarmen.',
    'Paketet ger alltså flera näringsämnen på samma gång. Så är det med de flesta sorters mat.'] },
  ord:{
    'näringsämne':'Ett ämne i maten som kroppen behöver.',
    'kolhydrater':'Socker, stärkelse och fibrer. Socker och stärkelse ger kroppen energi.',
    'stärkelse':'En kolhydrat som finns i till exempel ris, bröd, pasta och potatis.',
    'fibrer':'Kolhydrater i växter. De hjälper magen och tarmen att fungera.',
    'fett':'Ett näringsämne som ger energi och hjälper kroppen att ta upp vissa vitaminer.',
    'protein':'Ett näringsämne som kroppen bygger och lagar sig med. Det finns i bönor, linser, ägg, fisk och kött.',
    'vitaminer':'Ämnen som kroppen behöver lite av, till exempel C-vitamin.',
    'mineraler':'Ämnen från berg och jord som kroppen behöver lite av, till exempel järn och kalcium.',
    'energi':'Det kroppen behöver för att röra sig, tänka och hålla värmen.',
    'näringsdeklaration':'Rutan på förpackningen som visar vad maten innehåller per 100 gram.',
    'milligram':'En tusendels gram. Det förkortas mg.',
    'halal':'Mat som följer reglerna i islam. Många muslimer äter halal.'
  },
  antal:8,
  spar:{ 1:D1, 2:D2, 3:D3 },
  skriv:{
    uppgift:'En klass gör en utställning om mat och kemi. På ett bord står en skål med ris, röda bönor, paprika och lite olivolja.\n\nSkriv texten som ska ligga bredvid skålen, 6–10 meningar. Förklara vilka näringsämnen som finns i maten och vad kroppen använder dem till.',
    checklista:['Jag har skrivit om minst tre näringsämnen.','Jag har skrivit vilken mat i skålen de finns i.','Jag har förklarat vad kroppen använder dem till.','Jag har skrivit 6–10 meningar.'],
    exempel:'I skålen finns flera näringsämnen. Riset innehåller …',
    modell:{
      1:'I skålen finns flera näringsämnen. Riset innehåller kolhydrater. De ger kroppen energi. Bönorna innehåller protein. Protein använder kroppen för att bygga och laga sig. Paprikan innehåller C-vitamin. Oljan innehåller fett, som också ger energi.',
      2:'I den här skålen finns många olika näringsämnen. Riset innehåller mycket stärkelse, som är en kolhydrat. Den ger kroppen energi till att röra sig och tänka. De röda bönorna innehåller protein, som kroppen bygger och lagar sig med. I bönorna finns också fibrer, som hjälper magen och tarmen. Paprikan innehåller C-vitamin, och det räcker med en liten mängd. Olivoljan består av fett. Fettet ger energi och hjälper kroppen att ta upp vissa vitaminer.',
      3:'En skål mat är också en skål kemiska ämnen. Riset består mest av vatten och stärkelse, och stärkelsen ger energi till bland annat muskler och hjärna. Bönorna visar att en mat kan innehålla flera näringsämnen samtidigt. De har protein, som kroppen bygger och lagar sig med, men också stärkelse, fibrer och mineralen järn. Järnet behövs för att blodet ska kunna föra runt syre. Paprikan är mest vatten men har mycket C-vitamin. Olivoljan är fett, som ger energi och gör att kroppen kan ta upp vitaminer som löser sig i fett. Inget av ämnena kan göra allt själv. Därför behöver kroppen alla näringsämnen.'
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
/* SKALA: fem muggar i en rad med färgens namn, från mycket surt till mer basiskt */
const SKALA = (() => { const m = [['röd','mycket','surt'],['rosa','surt',''],['lila','neutralt',''],['blå','basiskt',''],['grön','mer','basiskt']];
  return { figure:`<svg viewBox="0 0 300 116" role="img" aria-label="Färgskala för rödkålssaft med fem muggar i rad. Röd: mycket surt. Rosa: surt. Lila: neutralt. Blå: basiskt. Grön: mer basiskt."><text x="150" y="16" text-anchor="middle">Färgskala för rödkålssaft</text>${m.map(([f, a, b], i) => { const x = 30 + i * 60; return `<path d="M${x - 23} 24L${x - 18} 72H${x + 18}L${x + 23} 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M${x - 21} 40H${x + 21}" stroke="currentColor" stroke-width="1.2"/><text x="${x}" y="60" text-anchor="middle">${f}</text><text x="${x}" y="90" text-anchor="middle">${a}</text>${b ? `<text x="${x}" y="106" text-anchor="middle">${b}</text>` : ''}`; }).join('')}</svg>` }; })();
const MED = f => ({ figure: SKALA.figure + f.figure });
const BLABAR = TEXT('Skålen som bytte färg', 'Amira har ätit blåbärssoppa. På botten av skålen finns lite soppa kvar, och den är rödlila. Amira ställer skålen i diskhon och häller på vatten med såpa.', 'Då händer något konstigt. Det rödlila blir blågrönt på bara någon sekund. ”Titta, soppan har bytt färg!” ropar Amira.', 'Mormor kommer och tittar. Mormor har arbetat som kemist och blir genast intresserad. ”Blåbär innehåller ett färgämne som liknar det i rödkål”, säger mormor. ”Såpan har gjort något med det.”', 'Amira funderar. Kan blåbär användas för att ta reda på om en vätska är sur eller basisk? Eller var det bara så att soppan blandades med vatten?', 'Nästa dag berättar Amira för sin lärare, och klassen bestämmer sig för att undersöka saken. Läraren köper frysta blåbär, och eleverna börjar skriva en plan.');

/* ---------- Surt eller basiskt? (kemi-ak6-rodkalsindikator) ---------- */
const I1 = [
  V('Klassen droppar apelsinjuice i rödkålssaft. Saften går från lila till rosa. Vad är juicen?', 'Sur',
    [['Basisk','Vilka färger står vid basiskt på skalan?'],['Neutral','Hade saften bytt färg då? Var på skalan står rosa?']],
    ['Var på färgskalan finns färgen som saften fick?','Läs ordet under den muggen.'],
    'Rosa står vid surt på färgskalan. Apelsinjuicen är sur.', SKALA),
  T('Rödkålssaft är lila. Klassen häller i sockervatten, och saften är fortfarande lila. Sockervattnet är varken surt eller basiskt. Vad kallas det? (Ordet börjar på n.)', 'neutralt', ['neutral','neutrala'],
    [['vatten','Det är vatten med socker i. Men vad kallas något som varken är surt eller basiskt?'],['normalt','Nära. Vilket ord används i kemin för något mitt emellan surt och basiskt?']],
    ['Vad kallas det som ligger mitt emellan surt och basiskt?','Samma ord används om en domare som inte håller på något av lagen.'],
    'Det som varken är surt eller basiskt kallas neutralt. Rödkålssaften är lila i neutrala vätskor.', 'Vilket ord finns mitt på färgskalan?'),
  V('Hiba har fått en genomskinlig vätska av läraren och vill veta om den är sur. Vad är rätt sätt?', 'Droppa den i rödkålssaft',
    [['Smaka på en enda droppe','En droppe kan också skada. Hur kan man få svar utan att ha något i munnen?'],['Lukta tätt intill muggen','Det kan svida i näsan, och alla sura ämnen luktar inte. Hur kan man få ett svar man ser?']],
    ['Hur kan man se om något är surt?','I kemi smakar man aldrig på ämnen. Vilket av sätten är säkert och ger ett tydligt svar?'],
    'Rödkålssaft är en indikator. Den visar med färg om vätskan är sur, neutral eller basisk. Man smakar aldrig.'),
  V('Saften i en mugg är lila. Omar häller i en sked av något, och saften blir blå. Vad har Omar hällt i?', 'Något basiskt',
    [['Något surt','Åt vilket håll på skalan går man från lila till rosa? Och från lila till blå?'],['Något neutralt','Då är saften lila även efteråt. Vad hände med färgen här?']],
    ['Åt vilket håll på färgskalan har saften gått?','Börja vid den lila muggen. På vilken sida om den finns den blå?'],
    'Från lila till blå går man mot den basiska sidan. Omar har hällt i något basiskt.', SKALA),
  N('En grupp har testat fem vätskor. Hur många av dem är sura?', 3,
    [[2,'Du är nära. Vilka färger på skalan hör till surt?'],[1,'Både röd och rosa visar surt. Hur många rader har någon av de färgerna?'],[4,'Lila betyder inte surt. Vad betyder det?'],[5,'Titta på raderna med lila och grön. Var finns de på skalan?']],
    ['Vilka färger betyder surt?','Leta upp varje rads färg på skalan.'],
    'Yoghurt, ananasjuice och äppeljuice gav rosa. De är sura. Saltvattnet är neutralt, och såpvattnet är basiskt.',
    MED(RADER('Yoghurt: rosa','Såpvatten: grön','Ananasjuice: rosa','Saltvatten: lila','Äppeljuice: rosa'))),
  O('Klassen ska testa yoghurt tillsammans med läraren. Ordna stegen.', ['De letar upp färgen på färgskalan.','De tar på sig skyddsglasögon.','De rör ner lite yoghurt i en mugg med rödkålssaft.','De skriver om yoghurten är sur, neutral eller basisk.'], 'BCAD',
    ['Vad ska vara klart innan någon öppnar något?','Svaret går att skriva först när färgen är avläst.'],
    'Först skyddsglasögon (B). Sedan blandar de (C), läser av färgen (A) och skriver vad den betyder (D).', 'Vad behöver man veta innan man kan skriva svaret?'),
  V('En grupp har fyllt i ett protokoll. På vilken rad är svaret fel?', 'Sockervatten',
    [['Äppeljuice','Rosa finns på skalan. Vad står det under den muggen?'],['Havsvatten','Blå finns på skalan. Vad står det under den muggen?']],
    ['Stämmer varje färg med ordet på samma rad?','Kontrollera en rad i taget mot färgskalan.'],
    'Sockervattnet gav lila, och lila betyder neutralt. Gruppen har skrivit surt.',
    MED(TABELL('Gruppens protokoll', ['Vätska','Färg','Svar'], [['äppeljuice','rosa','surt'],['havsvatten','blå','basiskt'],['sockervatten','lila','surt']]))),
  V('Medel som löser upp stopp i avlopp är starkt basiska. Varför använder klassen aldrig sådana i sina försök?', 'De kan skada hud och ögon.',
    [['De ger ingen färg i rödkålssaft.','Rödkålssaft ändrar färg i basiska ämnen. Vad kan starka ämnen göra med kroppen?'],['Basiska ämnen går inte att testa.','Såpvatten är basiskt och går bra att testa. Vad är annorlunda med medel som löser upp stopp?']],
    ['Vad betyder det att ett ämne är frätande?','Tänk på varför bara vuxna ska använda sådana medel.'],
    'Starkt basiska och starkt sura ämnen är frätande. De kan skada hud och ögon. Klassen använder bara ämnen som läraren har valt.'),
  V('En av vätskorna gör rödkålssaft rosa. Vilken är det?', 'Ananasjuice',
    [['Såpvatten','Såpa är basisk. Vilken färg ger det? Vilken av vätskorna är sur?'],['Saltvatten','Salt i vatten är neutralt. Vilken av vätskorna är sur?']],
    ['Vilken av vätskorna är sur?','Tänk på maten du känner till. Vilken av vätskorna är gjord av något syrligt?'],
    'Ananas är sur, precis som många andra frukter och bär. Därför blir saften rosa.')
];

const I2 = [
  V('Vätska X gör rödkålssaft blå. Klassen har testat tre kända vätskor. Vilken av dem kan X vara?', 'Havsvatten',
    [['Yoghurt','Vilken färg gav yoghurten? Är det samma som för X?'],['Sockervatten','Vilken färg gav sockervattnet? Är det samma som för X?']],
    ['Vilken känd vätska betedde sig som X?','Jämför färgen som X gav med färgerna i tabellen.'],
    'X och havsvatten gav samma färg. X kan alltså vara havsvatten. Det kan också vara något annat basiskt, som inte är med i tabellen.',
    TABELL('Kända vätskor i rödkålssaft', ['Vätska','Färg'], [['yoghurt','rosa'],['havsvatten','blå'],['sockervatten','lila']])),
  O('I en mugg finns rödkålssaft med såpvatten. Läraren droppar i citronsaft, lite i taget. I vilken ordning kommer färgerna?', ['lila','grön','rosa','blå'], 'BDAC',
    ['Vilken färg har saften innan den första droppen citronsaft?','Såpvatten är basiskt. Citronsaften flyttar färgen åt ett håll på skalan, ett steg i taget.'],
    'Saften är grön från början, för såpvattnet är basiskt (B). Sedan blir den blå (D), lila (A) och till sist rosa (C), när det sura har tagit över.', 'Var på skalan börjar muggen, och åt vilket håll går den när något surt kommer till?', { figure: SKALA.figure + FIG.lastext(null, ['A. lila','B. grön','C. rosa','D. blå']) }),
  V('Mjölk ger lila rödkålssaft. När bakterier har gjort om samma mjölk till filmjölk blir saften rosa. Vad har hänt med mjölken?', 'Det har bildats något surt i den.',
    [['Det har bildats något basiskt i den.','Vilken färg hade saften fått då?'],['Den har blivit tjock och ändrat saftens färg.','Rödkålssaft visar inte hur tjockt något är. Vad betyder rosa?']],
    ['Vad betyder det att färgen gick från lila till rosa?','Jämför före och efter på färgskalan. Något i mjölken är nytt.'],
    'Bakterierna gör om mjölkens socker till en syra. Därför går saften från neutralt mot surt.', SKALA),
  V('Varför ändrades färgen i Amiras skål?', 'Såpvattnet är basiskt.',
    [['Såpvattnet är surt.','Vad visar en blågrön färg i rödkål? Vad sa mormor om färgämnena?'],['Såpan innehåller grön färg.','Såpan kan vara gulaktig, men gör den allt den rör grönt? Vad finns i blåbär?']],
    ['Vad gör färgämnet i rödkål när det möter något som såpa?','Mormor jämför blåbär med rödkål. Använd det du vet om rödkålssaft.'],
    'Färgämnet i blåbär liknar det i rödkål. Det blir blått eller grönt när det möter något basiskt, som såpvatten.', BLABAR),
  V('En grupp har rört ner saltvatten i rödkålssaft. De är osäkra på om färgen har ändrats. Vad hjälper mest?', 'Att jämföra med en mugg saft och vanligt vatten',
    [['Att hälla i mycket mer saltvatten och titta igen','Då blir saften blekare. Hur ska de veta vilken färg den hade från början?'],['Att fråga vad en annan grupp tror att det ska bli','Då får de en gissning. Vad kan de titta på själva?']],
    ['Vad behöver man ha bredvid sig för att se en liten skillnad?','Bara en sak ska skilja mellan det man jämför.'],
    'Muggen med bara vatten visar färgen när inget surt eller basiskt har kommit i. Ställda bredvid varandra syns även en liten skillnad.'),
  T('Såpvatten, havsvatten och bikarbonat i vatten gör alla rödkålssaft blå eller grön. Vad är de alltså? Alla tre är ___.', 'basiska', ['basiskt','basisk','baser'],
    [['sura','Vilka färger ger sura ämnen? Vad visar blå och grön?'],['neutrala','Då hade saften varit lila. Vad visar blå och grön?'],['frätande','De här tre är inte frätande. Vilket ord på färgskalan hör till blå och grön?'],['blå','Saften blir blå. Men vad är det färgen visar?']],
    ['Vad visar blå och grön på färgskalan?','Ordet är motsatsen till sura.'],
    'Blå och grön visar att något är basiskt. Basiskt är motsatsen till surt.', 'Vilket ord är motsatsen till sura?'),
  V('Läraren räknade hur många lika stora droppar som behövdes för att göra lika mycket rödkålssaft rosa. Vad visar diagrammet?', 'Citronsaften är surast.',
    [['Äppeljuicen är surast.','Det behövdes många droppar äppeljuice. Tyder det på att den är mer eller mindre sur?'],['Alla är lika sura.','Alla blev rosa till slut. Men behövdes det lika mycket av varje?']],
    ['Behövs det mycket eller lite av något som är väldigt surt?','Jämför staplarna. Vad betyder det att en stapel är kort?'],
    'Det räckte med 2 droppar citronsaft men behövdes 14 droppar äppeljuice. Ju färre droppar som behövs, desto surare är vätskan.',
    STAPLAR('Så många droppar behövdes', 'droppar', 16, 4, [['citronsaft', 2], ['apelsinjuice', 10], ['äppeljuice', 14]])),
  V('Grupperna tar en ren sked för varje ämne. Varför är det viktigt?', 'Rester på skeden kan ändra färgen.',
    [['Rester på skeden kan göra saften varm.','Vad finns på skeden om den nyss var i citronsaft? Vad gör det med rödkålssaft?'],['En ren sked rymmer mer än en smutsig.','Vad finns på skeden om den nyss var i citronsaft? Vad gör det med rödkålssaft?']],
    ['Vad händer om lite citronsaft följer med till nästa mugg?','Tänk på vad det är man vill att färgen ska visa.'],
    'Om lite citronsaft följer med kan nästa mugg bli surare än den borde. Då visar färgen inte bara det ämne man ville testa.'),
  N('En grupp ska testa 4 ämnen. Varje ämne ska testas i 2 muggar. Dessutom behövs 1 mugg med bara rödkålssaft och vatten att jämföra med. Hur många muggar behöver gruppen?', 9,
    [[8,'Har du räknat med muggen att jämföra med?'],[5,'Hur många muggar behövs till varje ämne?'],[6,'Ska talen läggas ihop, eller är det 2 muggar för varje ämne?'],[7,'Hur många muggar blir det för 4 ämnen om varje ämne ska ha 2?']],
    ['Hur många muggar går åt till själva ämnena?','Räkna ämnena först. Sedan kommer en mugg till.'],
    '4 · 2 = 8 muggar till ämnena. 8 + 1 = 9 muggar.')
];

const I3 = [
  V('Två genomskinliga vätskor ger båda lila rödkålssaft. Noah säger: ”Då är det vatten i båda muggarna, inget annat.” Vad har Noah missat?', 'Även andra vätskor kan vara neutrala.',
    [['Lila visar att båda vätskorna är sura.','Var på skalan står lila? Vad säger färgen om vätskorna?'],['Vatten ger blå färg i rödkålssaft.','Var på skalan står neutralt? Finns det fler vätskor där?']],
    ['Vad visar rödkålssaften, och vad visar den inte?','Tänk på saltvatten och sockervatten. Vilken färg ger de?'],
    'Rödkålssaften visar bara att vätskorna är neutrala. Den säger inte vilka ämnen de innehåller. Det kan vara till exempel saltvatten.'),
  V('Hiba blandar röd lingondricka med rödkålssaft. Det blir rött. Hiba skriver: ”Lingondricka är surt, för färgen blev röd.” Varför är beviset svagt?', 'Drickan var röd redan från början.',
    [['Rödkålssaft kan aldrig bli röd.','Vad står det längst till vänster på färgskalan? Varifrån kan den röda färgen komma här?'],['Lingon är basiska, inte sura.','Lingon är sura. Men hur vet Hiba vad det röda kommer ifrån?']],
    ['Vilka två saker kan ha gjort blandningen röd?','Vilken färg skulle blandningen ha fått om drickan inte var sur?'],
    'Lingon är sura, så svaret är rätt. Men försöket visar det inte, för den röda färgen kan komma från drickan själv. Rödkålssaft fungerar bäst med vätskor som har lite egen färg.'),
  V('Det finns andra indikatorer än rödkål. En av dem ger gul färg i både sura och neutrala vätskor, och blå färg i basiska. En okänd vätska gör den gul. Vad vet man om vätskan?', 'Den är inte basisk.',
    [['Den är sur.','Gul kan betyda två saker. Vilken är den andra?'],['Den är neutral.','Gul kan betyda två saker. Vilken är den andra?']],
    ['Vad kan gul färg betyda?','Stryk det som inte passar. Vad finns kvar, och vad kan man då vara säker på?'],
    'Gul betyder surt eller neutralt. Man vet inte vilket, men basisk kan vätskan inte vara. Rödkålssaft skulle kunna visa vilket av de två det är.'),
  V('Klassen vill veta om blåbärssaft fungerar som indikator. Vilket försök ger bäst svar?', 'Testa den med kända sura och basiska vätskor',
    [['Testa den med en vätska som ingen känner till','Om färgen ändras, hur vet klassen vad den nya färgen betyder?'],['Blanda den med vatten tills färgen nästan försvinner','Då ser man hur vatten gör färgen blekare. Vad är det en indikator ska visa?']],
    ['Vad måste klassen veta om vätskorna för att förstå färgerna?','Amira undrade om det bara berodde på att soppan blandades med vatten. Vad behövs för att visa något annat?'],
    'Med vätskor som man redan vet är sura eller basiska kan klassen se vilken färg som hör till vad. Sedan kan de göra en egen färgskala för blåbär.', BLABAR),
  V('Tre muggar har tappat sina lappar. Där finns citronsaft, sockervatten och bikarbonat i vatten, en i varje mugg. Vilken förklaring stämmer med tabellen?', '1 socker, 2 bikarbonat, 3 citron',
    [['1 socker, 2 citron, 3 bikarbonat','Vad betyder blå på färgskalan? Är citronsaft det?'],['1 bikarbonat, 2 socker, 3 citron','Vad betyder lila på färgskalan? Är bikarbonat det?'],['1 citron, 2 bikarbonat, 3 socker','Vad betyder lila på färgskalan? Är citronsaft det?']],
    ['Vilken av vätskorna är sur, vilken är neutral och vilken är basisk?','Börja med den vätska du är säkrast på och hitta dess färg.'],
    'Sockervatten är neutralt och ger lila. Bikarbonat är basiskt och ger blå. Citronsaft är sur och ger röd. Det går för att klassen redan vet vilka tre vätskor det handlar om.',
    TABELL('Muggar utan lapp', ['Mugg','Färg i rödkålssaft'], [['1','lila'],['2','blå'],['3','röd']])),
  N('Vätska Q har testats, men färgen skrevs aldrig upp. Gruppen minns bara att saften varken blev röd, rosa eller lila. Hur många av vätskorna i tabellen kan Q vara?', 3,
    [[2,'Både blå och grön är möjliga. Har du räknat med båda?'],[1,'Både blå och grön är möjliga. Hur många rader har någon av dem?'],[4,'En av dem du räknat ger rosa eller lila. Vilken?'],[6,'Vilka vätskor kan strykas, om saften inte blev rosa eller lila?']],
    ['Vilka färger på skalan är kvar?','Stryk alla rader med färger som gruppen är säker på att det inte var.'],
    'Kvar är blå och grön, alltså basiskt. Äggvita, såpvatten och havsvatten passar. Q kan vara vilken som helst av de tre.',
    TABELL('Testade vätskor', ['Vätska','Färg'], [['äggvita','blå'],['yoghurt','rosa'],['såpvatten','grön'],['saltvatten','lila'],['havsvatten','blå'],['ananasjuice','rosa']])),
  O('En grupp har testat vätska X. Ordna meningarna så att resonemanget hänger ihop. Börja med försöket.', ['Alltså är vätska X sur.','Gruppen häller lite av X i lila rödkålssaft.','Den färgen står vid surt på färgskalan.','Saften blir rosa.'], 'BDCA',
    ['Vad måste göras innan det finns något att se?','”Den färgen” syftar på något. I vilken mening finns en färg?'],
    'Gruppen gör försöket (B). De ser en färg (D). De läser vad färgen betyder (C). Sedan drar de en slutsats (A).', 'Vilken mening är slutsatsen, och vilka meningar behöver komma före den?'),
  V('Rödkålssaft med citronsaft är rosa. Läraren rör ner lite bikarbonat i taget tills saften blir lila. Vad visar den lila färgen?', 'Det sura och det basiska har tagit ut varandra.',
    [['Indikatorn är slut och kan inte visa fler färger.','Vad skulle hända om läraren hällde i mer bikarbonat? Vad betyder lila på skalan?'],['Citronsaften har sjunkit till botten av muggen.','Läraren rörde om. Vad betyder lila på skalan, och vad har kommit till?']],
    ['Vad betyder lila på färgskalan?','Citronsaft är sur och bikarbonat är basiskt. Vad händer med blandningen när båda finns där?'],
    'Bikarbonatet är basiskt och tar bort det sura, lite i taget. När saften är lila är blandningen ungefär neutral.'),
  V('I en reklam står det: ”Vår tvål är helt neutral.” En grupp testar tvålen i vatten tre gånger, och rödkålssaften blir blå varje gång. Vad kan gruppen säga?', 'Resultatet stämmer inte med reklamen.',
    [['Resultatet visar att tvålen är farlig.','Vad visar en indikator? Är allt som är basiskt farligt?'],['Resultatet visar att tvålen är sur.','Vad betyder blå på färgskalan?']],
    ['Vilken färg borde saften ha fått om reklamen stämde?','Säg inte mer än vad färgen visar.'],
    'En neutral tvål skulle ge lila saft. Blå betyder basiskt. Många fasta tvålar är basiska, och färgen säger inget om att de skulle vara farliga.')
];

omrade({ arskurs:'6', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak6-rodkalsindikator', spar:1, uppgift:I1[0] },
    { del:'kemi-ak6-rodkalsindikator', spar:1, uppgift:I1[2] },
    { del:'kemi-ak6-rodkalsindikator', spar:2, uppgift:I2[0] },
    { del:'kemi-ak6-rodkalsindikator', spar:2, uppgift:I2[6] },
    { del:'kemi-ak6-rodkalsindikator', spar:3, uppgift:I3[0] },
    { del:'kemi-ak6-rodkalsindikator', spar:3, uppgift:I3[2] }
  ],
  delar:{
'kemi-ak6-rodkalsindikator': {
  titel:'Surt eller basiskt?',
  forklaring:[
    'Vätskor kan vara [[sura|surt]], [[neutrala|neutralt]] eller [[basiska|basiskt]]. Citronsaft är sur, sockervatten är neutralt och såpvatten är basiskt.',
    'En [[indikator]] visar vilket det är genom att byta färg. Saft av rödkål är en indikator. Den blir röd eller rosa i sura vätskor, lila i neutrala och blå eller grön i basiska. Man läser av färgen på en [[färgskala]]. Surt och basiskt kan ta ut varandra.',
    'För att se om färgen har ändrats behövs en [[jämförelse]]: en mugg med bara rödkålssaft och vatten. Ta en ren sked till varje ämne. Försöket gör ni i klassrummet med läraren och med skyddsglasögon.',
    'Smaka aldrig på ett ämne i kemin. Starkt sura och starkt basiska ämnen är [[frätande]] och ska bara hanteras av vuxna. Och kom ihåg: indikatorn säger inte vilket ämne det är eller om det är farligt.'
  ],
  exempel:{ titel:'Exempel: Klar druvjuice', steg:[
    'En klass vill veta om ljus druvjuice är sur, neutral eller basisk.',
    'De ställer fram två muggar med lika mycket lila rödkålssaft. I den ena häller de en sked vatten, i den andra en sked juice.',
    'Muggen med vatten är lila. Muggen med juice blir rosa.',
    'På färgskalan står rosa vid surt. Alltså är druvjuicen sur.',
    'Rosa visar bara att något är surt. En annan sur vätska hade gett samma färg.'] },
  ord:{
    'indikator':'Något som byter färg och visar om ett ämne är surt, neutralt eller basiskt.',
    'surt':'Så är till exempel citronsaft, yoghurt och ättika.',
    'neutralt':'Varken surt eller basiskt, som sockervatten.',
    'basiskt':'Motsatsen till surt. Så är till exempel såpvatten och bikarbonat i vatten.',
    'färgskala':'En rad med färger som visar vad varje färg betyder.',
    'jämförelse':'En mugg där inget har ändrats. De andra muggarna jämförs med den.',
    'frätande':'Något som kan skada hud, ögon och material.',
    'bikarbonat':'Ett vitt pulver som används när man bakar. Det är basiskt i vatten.',
    'syra':'Ett ämne som gör en vätska sur.',
    'protokoll':'Papper där man skriver upp det man ser i ett försök.'
  },
  antal:8,
  spar:{ 1:I1, 2:I2, 3:I3 },
  skriv:{
    uppgift:'I NO-salen står en mugg med en genomskinlig vätska utan lapp. En klasskamrat säger: ”Vi smakar på en droppe, så vet vi om det är surt.”\n\nSkriv 6–10 meningar till klasskamraten. Förklara varför ni inte ska smaka och hur ni kan ta reda på svaret tillsammans med läraren.',
    checklista:['Jag har förklarat varför man inte smakar.','Jag har skrivit hur en indikator visar surt, neutralt och basiskt.','Jag har skrivit något som indikatorn inte kan visa.','Jag har skrivit 6–10 meningar.'],
    exempel:'Vi ska inte smaka, för vi vet inte vad det är. I stället …',
    modell:{
      1:'Vi ska inte smaka, för vi vet inte vad det är. Det kan vara farligt. Vi berättar för läraren om muggen. Sedan kan vi testa med rödkålssaft. Blir den rosa är vätskan sur. Blir den blå är den basisk. Är den lila är vätskan neutral. Men vi får inte veta vilket ämne det är.',
      2:'Jag förstår att du är nyfiken, men vi ska inte smaka. En vätska som ser ut som vatten kan vara frätande, och då räcker en droppe för att skada munnen. Vi säger till läraren först. Om läraren tycker att det är säkert kan vi använda rödkålssaft, som är en indikator. Den blir röd eller rosa om vätskan är sur och blå eller grön om den är basisk. Är vätskan neutral är saften fortfarande lila. Då får vi veta om den är sur. Men färgen berättar inte vad vätskan heter.',
      3:'Det vore snabbt att smaka, men det är inte säkert. Många ämnen är genomskinliga, och vi kan inte se om det här är vatten eller något frätande. Därför ska läraren få veta att muggen saknar lapp. Vill vi undersöka den gör vi det tillsammans med läraren, med skyddsglasögon och en indikator av rödkål. Vi behöver två muggar med lika mycket saft: en där vi häller vatten och en där vi häller den okända vätskan. Då ser vi om färgen verkligen ändras. Rosa eller röd betyder surt, lila neutralt och blå eller grön basiskt. Men även om vi får ett tydligt svar vet vi inte allt. Citronsaft och ättika ger till exempel samma sorts färg, så indikatorn visar inte vilket ämne det är. Därför ska muggen inte användas till något efteråt, även om saften är lila.'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
