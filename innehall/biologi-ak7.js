/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 7: Kropp och hälsa. */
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

/* ---------- Cellen ---------- */
/* Celler: kantig med vägg (växt) eller rund utan vägg (djur). klor = med kloroplaster, nr = siffror 1–4 vid delar. */
const mito = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M${x - 6} ${y} l3 -2.5 l3 5 l3 -5 l3 2.5" fill="none" stroke="currentColor" stroke-width="1"/>`;
const kloro = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/><path d="M${x - 7} ${y - 2} h14 M${x - 7} ${y + 2} h14" stroke="currentColor" stroke-width="1"/>`;
const VAXT = ({ klor = false, nr = false }) => { const s = (n, tx, ty, x1, x2, y) => `<text x="${tx}" y="${ty}" text-anchor="middle" font-weight="700">${n}</text><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;
  return { figure:`<svg viewBox="0 0 300 166" role="img" aria-label="En kantig cell med en tjock yttre kant och en tunn linje innanför. Inuti finns en rund del med en prick, en stor blåsa som tar mest plats${klor ? ', fem ovaler med raka streck i' : ''} och fyra små ovaler med en sicksacklinje i.${nr ? ' Siffran 1 pekar på den tjocka yttre kanten, 2 på den stora blåsan, 3 på den runda delen med en prick och 4 på en oval med raka streck.' : ''}"><rect x="40" y="12" width="220" height="140" rx="9" fill="none" stroke="currentColor" stroke-width="5"/><rect x="47" y="19" width="206" height="126" rx="6" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="100" y="46" width="110" height="70" rx="24" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="74" cy="58" r="17" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="77" cy="55" r="4" fill="currentColor"/>${mito(108, 32)}${mito(200, 32)}${mito(214, 131)}${mito(66, 96)}${klor ? kloro(154, 32) + kloro(236, 58) + kloro(236, 96) + kloro(84, 130) + kloro(150, 131) : ''}${nr ? s(1, 14, 35, 22, 38, 30) + s(2, 288, 84, 280, 190, 79) + s(3, 14, 63, 22, 57, 58) + s(4, 288, 63, 280, 249, 58) : ''}</svg>` }; };
const BLAD = VAXT({ klor:true, nr:true }), ROT = VAXT({});

const C1 = [
  N('Figuren visar en cell från ett grönt blad. Vilken siffra pekar på en del där fotosyntesen sker?', 4,
    [[1,'Den delen är ett stadigt skal runt cellen. Var finns de gröna delarna?'],[2,'Det är den stora blåsan med cellsaft. Vilken del fångar ljuset?'],[3,'Den runda delen innehåller DNA. Vilken del finns det flera av och är grön i verkligheten?']],
    ['Vad heter den del av cellen som gör fotosyntes?','Delen finns bara i växtens gröna celler, och det finns flera i varje cell. Jämför vad de fyra siffrorna pekar på.'],
    'Siffran 4 pekar på en kloroplast. I kloroplasterna sker fotosyntesen.', { ...BLAD, instr:'Skriv siffran.' }),
  V('Papper görs av växter och består mest av cellulosa. Vilken del av växtcellerna kommer cellulosan från?', 'Cellväggen',
    [['Cellplasman','Cellplasman är geléaktig. Vilken del är fast och stadig?'],['Cellmembranet','Membranet är en tunn hinna. Vilken del ger cellen stadga?']],
    ['Vilken del av växtcellen är hård nog att bli kvar i ett papper?','Tänk på vad som skiljer en växtcell från en djurcell längst ut.'],
    'Cellväggen är ett stadigt skal av cellulosa. När man gör papper använder man cellväggarna från till exempel gran och tall.'),
  V('Ett salladsblad har legat framme en hel dag och slokar. Efter en stund i kallt vatten är det styvt igen. Vilken del av cellerna har fyllts på mest?', 'Vakuolen',
    [['Cellkärnan','Cellkärnan innehåller DNA. Vilken del innehåller cellsaft?'],['Kloroplasten','Kloroplasten gör fotosyntes. Vilken del kan rymma mycket vatten?']],
    ['Vilken del av en växtcell tar mest plats?','Leta efter den del som är en blåsa och som gör cellen spänd.'],
    'Vakuolen är en stor blåsa med cellsaft, som mest är vatten. När den fylls blir cellen spänd och bladet styvt.'),
  T('Nästan allt DNA i en djurcell ligger samlat i en och samma del. Vad heter den delen?', 'cellkärnan', ['cellkärna','kärnan','kärna','cellkärnor'],
    [['mitokondrien','Mitokondrien har bara lite eget DNA. Vilken del styr cellen?'],['cellplasman','Cellplasman är vätskan runt delarna. Vilken del styr cellen?'],['kromosom','Kromosomerna är själva DNA:t. I vilken del av cellen ligger de?'],['kromosomer','Kromosomerna är själva DNA:t. I vilken del av cellen ligger de?']],
    ['Vilken del styr vad cellen gör?','Delen är ofta rund och syns som en större prick i cellen.'],
    'Cellkärnan innehåller DNA med arvsanlagen och styr cellen.', 'Vilken del av cellen har arvsanlagen?'),
  V('Vilken rad innehåller bara sådant som är byggt av celler?', 'Mask, gräs och svamp',
    [['Katt, hund och sten','Katten och hunden lever. Hur är det med stenen?'],['Fisk, alg och vatten','Fisken och algen lever. Hur är det med vattnet?']],
    ['Vad har allt levande gemensamt?','Gå igenom orden ett i taget och fråga: Lever det?'],
    'Djur, växter och svampar är byggda av celler. Sten och vatten lever inte och har inga celler.'),
  V('Cellerna i en fågels hjärta arbetar dag och natt. I vilken del av cellerna omvandlas energin i socker så att den går att använda?', 'I mitokondrierna',
    [['I kloroplasterna','De finns i växtceller. Vad har en fågelcell i stället?'],['I cellmembranet','Membranet släpper in sockret i cellen. Var tas energin till vara?']],
    ['Vilken del hör ihop med energi i alla djurceller?','Delen är liten och avlång, och den behöver både socker och syre.'],
    'I mitokondrierna bryts socker ner med hjälp av syre. Då kan cellen använda energin.'),
  V('Tabellen visar tre celler. En är från ett blad, en är från en rot och en är från en ko. Vilken är från kon?', 'Cell 2',
    [['Cell 1','Titta på cellväggen. Har djurceller någon sådan?'],['Cell 3','Den saknar kloroplaster, men vad visar den andra kolumnen?']],
    ['Vilken del finns i växtceller men aldrig i djurceller?','Börja med kolumnen för cellvägg.'],
    'Cell 2 har ingen cellvägg och inga kloroplaster. Det passar med en djurcell. Cell 1 är från bladet och cell 3 från roten.',
    TABELL('Tre celler', ['Cell','Cellvägg','Kloroplast'], [['Cell 1','ja','ja'],['Cell 2','nej','nej'],['Cell 3','ja','nej']])),
  V('Syre ska in i en djurcell och koldioxid ska ut. Vilken del av cellen måste de passera?', 'Cellmembranet',
    [['Cellväggen','Har djurceller någon cellvägg?'],['Cellkärnan','Kärnan ligger inne i cellen. Vad finns runt hela cellen?']],
    ['Vad skiljer cellens insida från utsidan?','Delen finns runt alla celler, både hos djur och växter.'],
    'Cellmembranet är en tunn hinna runt cellen. Den bestämmer vad som går in och ut.'),
  O('Ordna från störst till minst.', ['En cellkärna i bladet','Ett blad på en björk','En cell i bladet','En björk'], 'DBCA',
    ['Vad är hela växten, och vad är delar av den?','Fråga vid varje rad: Finns det här inuti något av de andra?'],
    'Björken (D) har blad (B). Bladet är byggt av celler (C). I cellen finns cellkärnan (A).', 'Vilken sak rymmer alla de andra?')
];
const C2 = [
  V('Figuren visar en cell. Var kan den komma från?', 'En rot under jorden',
    [['Ett blad i solen','Celler i ett blad gör fotosyntes. Vilken del borde då synas i figuren?'],['En hästs muskel','Titta på cellens yttre kant. Har djurceller en sådan?']],
    ['Vad finns i cellen, och vad saknas?','Avgör först om det är en växtcell eller en djurcell. Titta sedan efter kloroplaster.'],
    'Cellen har cellvägg och stor vakuol, så den är från en växt. Den saknar kloroplaster. Det passar med en rot, för dit kommer inget ljus.', ROT),
  V('Cellerna i en eks rötter har inga kloroplaster. Varifrån får de sitt socker?', 'Från bladen, genom trädets ledningar',
    [['Från jorden, genom rötternas yta','Rötterna tar upp vatten och näringsämnen. Var i trädet byggs sockret?'],['Från kärnan, som gör socker av DNA','Kärnan har arvsanlagen. I vilken process byggs socker?']],
    ['I vilka celler kan trädet bygga socker?','Socker kan flyttas i trädet, precis som vatten.'],
    'Sockret byggs i de gröna bladen. Sedan leds det ner till rötterna, där mitokondrierna använder det.'),
  V('En bit gurka läggs i mycket salt vatten. Då går vatten ut ur cellernas vakuoler. Vad händer med gurkbiten?', 'Den blir mjuk och böjlig.',
    [['Den blir hård och spänd.','När är en cell spänd: när vakuolen är full eller när den har tömts?'],['Den blir av med sina cellväggar.','Cellväggarna är av cellulosa och finns kvar. Vad är det som minskar?']],
    ['Vad gör en full vakuol med cellen?','Tänk på skillnaden mellan en full och en halvfull vattenballong.'],
    'En full vakuol trycker mot cellväggen och håller cellen spänd. När vakuolen förlorar vatten blir gurkan mjuk.'),
  V('Ett träd kan bli 30 meter högt utan skelett. Vilken del av cellerna hjälper mest till att hålla det upprätt?', 'Cellväggarna',
    [['Cellmembranen','Membranet är tunt och mjukt. Vilken del är stadig?'],['Mitokondrierna','De hör ihop med energi. Vilken del ger stadga?']],
    ['Vilken del av växtcellen liknar mest ett hårt skal?','Tänk på vad trä och papper består mycket av.'],
    'Cellväggarna av cellulosa ger stadga. Många celler med stadiga väggar kan tillsammans bära ett högt träd.'),
  N('En cell delar sig och blir två. Sedan delar sig båda, och så vidare. Hur många celler finns det efter fem delningar?', 32,
    [[10,'Du har räknat 2 · 5. Vad händer med alla celler vid varje delning?'],[16,'Så många är det efter fyra delningar. Hur många blir det efter en till?'],[25,'Du har räknat 5 · 5. Hur många gånger fler blir cellerna vid varje delning?']],
    ['Vad händer med antalet varje gång alla celler delar sig?','Gör en lista med en rad för varje delning. Börja med 1 cell.'],
    'Antalet fördubblas varje gång: 1, 2, 4, 8, 16, 32. Efter fem delningar är det 32 celler.'),
  V('En klass liknar cellen vid ett restaurangkök. Vilken del av cellen passar bäst ihop med kokboken, där alla recept står?', 'Cellkärnan',
    [['Cellplasman','Den är vätskan där delarna finns. Var i cellen finns instruktionerna?'],['Vakuolen','Den lagrar cellsaft, ungefär som ett förråd. Var finns instruktionerna?']],
    ['Vad använder man en kokbok till?','Vilken del av cellen innehåller beskrivningar av hur cellen ska byggas och arbeta?'],
    'I cellkärnan finns DNA med arvsanlagen. De är som recept för det cellen ska göra.'),
  V('Vissa nervceller har en tråd som är mer än en halv meter lång. Vad är den formen bra för?', 'Att skicka signaler långt',
    [['Att lagra mycket cellsaft','En stor blåsa med cellsaft finns i växtceller. Vad är nervernas uppgift?'],['Att bygga socker av ljus','Det gör växtceller med kloroplaster. Vad är nervernas uppgift?']],
    ['Vad gör nerver i kroppen?','Tänk på avståndet mellan ryggen och foten.'],
    'Nervceller skickar signaler. En lång tråd gör att signalen kan gå från till exempel ryggen till foten. Cellens form passar dess uppgift.'),
  V('Hiba tittar på en bild av en cell. Hiba ser cellkärna, cellmembran och cellplasma och undrar om cellen är från ett djur. Räcker det Hiba ser för att veta?', 'Nej, växtceller har också de delarna.',
    [['Ja, växtceller saknar cellmembran.','Cellväggen ligger utanför membranet. Betyder det att membranet saknas?'],['Ja, växtceller saknar cellkärna.','Var skulle växtcellen ha sina arvsanlag då?']],
    ['Vilka delar finns i båda sorternas celler?','Fundera på vilken del Hiba borde leta efter för att kunna avgöra saken.'],
    'Cellkärna, cellmembran och cellplasma finns i både djurceller och växtceller. Hiba behöver se om det finns en cellvägg.'),
  T('Mitokondrierna och de andra delarna ligger inte i ett tomrum. De omges av en geléaktig vätska som fyller cellen. Vad heter den?', 'cellplasma', ['cellplasman','cytoplasma','cytoplasman'],
    [['cellsaft','Cellsaften finns inuti vakuolen. Vad heter vätskan runt delarna?'],['vatten','Den består mest av vatten, men vad kallas den i en cell?'],['blodplasma','Den finns i blodet. Vad heter vätskan inne i en cell?']],
    ['Vad heter det som finns mellan cellmembranet och cellkärnan?','Ordet är sammansatt, och den första delen är ”cell”.'],
    'Vätskan heter cellplasma. Den kallas också cytoplasma.', 'Vad heter vätskan som cellens delar ligger i?')
];
const C3 = [
  V('Omar undersöker celler från växter och djur. Omar skriver två regler: ”1. Har cellen kloroplaster är den från en växt. 2. Saknar cellen kloroplaster är den från ett djur.” Vad är rätt om reglerna?', 'Bara regel 1 håller.',
    [['Bara regel 2 håller.','Pröva regel 2 på en cell från en rot. Vad blir svaret?'],['Båda reglerna håller.','Finns det växtceller som aldrig får ljus? Vad säger regel 2 om dem?']],
    ['Kan du hitta en cell som reglerna ger fel svar om?','Pröva reglerna på tre celler: en från ett blad, en från en rot och en från en muskel.'],
    'Djurceller har inga kloroplaster, så regel 1 håller. Men rotceller saknar också kloroplaster, fast de är från en växt. Därför håller inte regel 2. Att titta efter en cellvägg är säkrare.'),
  V('Någon säger att mitokondrien är cellens batteri. Varför stämmer liknelsen inte helt?', 'Ett batteri lagrar energi, mitokondrien omvandlar den.',
    [['Ett batteri finns i saker, mitokondrien bara i växter.','Vilka celler behöver få energi ur socker?'],['Ett batteri laddas ur, mitokondrien lagrar energi för alltid.','Är mitokondriens uppgift att lagra energi?']],
    ['Vad gör ett batteri, och vad gör en mitokondrie?','Ett batteri är laddat från början. Vad måste hela tiden komma in i mitokondrien?'],
    'Ett batteri lagrar energi. En mitokondrie omvandlar hela tiden energin i socker, med hjälp av syre, så att cellen kan använda den. Liknelser hjälper oss att förstå, men de stämmer aldrig helt.'),
  V('Det finns medel mot ogräs som hindrar cellulosa från att bildas. Varför påverkas växternas celler men inte djurens på samma sätt?', 'Djurceller har ingen cellvägg.',
    [['Djurceller har inget cellmembran.','Cellmembranet finns runt alla celler. Vilken del är byggd av cellulosa?'],['Djurceller delar sig aldrig.','Hur kan ett sår läka om celler inte delar sig? Vilken del är byggd av cellulosa?']],
    ['Vilken del av cellen är byggd av cellulosa?','Jämför delarna i en växtcell och en djurcell. Vad finns bara i den ena?'],
    'Cellulosa behövs till cellväggen. När växtens celler ska växa och dela sig behöver de bygga nya cellväggar. Djurceller har ingen cellvägg och behöver ingen cellulosa.'),
  N('En kub är en modell av en stor cell. Sidan är 2 cm. Kuben delas i åtta små kuber med sidan 1 cm. Hur många kvadratcentimeter är de små kubernas yta sammanlagt?', 48,
    [[24,'Det är den stora kubens yta. Hur stor yta har alla de små tillsammans?'],[6,'Det är ytan på en enda liten kub. Hur många är de?'],[8,'Så många är kuberna. Hur stor yta har var och en?']],
    ['Hur många sidoytor har en kub?','Räkna först ut ytan på en enda liten kub.'],
    'En liten kub: 6 · 1 · 1 = 6 cm². Åtta små kuber: 8 · 6 = 48 cm². Den stora kuben hade ytan 6 · 2 · 2 = 24 cm². Ytan blev alltså dubbelt så stor.'),
  V('Om man delar en stor cell i flera små blir innehållet lika mycket, men den sammanlagda ytan blir större. Vilken fördel ger det?', 'Syre och näring kommer in snabbare.',
    [['Cellerna får mer cellplasma tillsammans.','Innehållet är lika mycket som förut. Vad är det som har ökat?'],['Cellerna klarar sig utan mitokondrier.','Små celler behöver också energi. Vad går genom cellens yta?']],
    ['Vad passerar genom cellens yta?','Jämför hur långt det är från ytan till mitten i en stor och en liten cell.'],
    'Syre och näring går in genom cellmembranet. Med större yta och kortare väg till mitten får varje del av cellen snabbare det den behöver.'),
  V('En klass lade morotsbitar i två skålar. Tabellen visar vikten före och efter. Vilken förklaring passar?', 'Vatten har gått genom cellmembranen.',
    [['Cellerna i kranvattnet har delat sig.','Skulle det förklara att den andra biten vägde mindre?'],['Saltet har löst upp cellväggarna.','Skulle det förklara att biten i kranvattnet blev tyngre?']],
    ['Vad hände med vikten i varje skål? Ändrades den åt samma håll?','En förklaring ska passa båda raderna. Pröva varje alternativ på både kranvatten och saltvatten.'],
    'I kranvatten gick vatten in i cellerna, så biten blev tyngre. I saltvatten gick vatten ut, så biten vägde mindre. Vattnet passerade cellmembranen. Vatten går oftast mot den sida där det är saltast.',
    TABELL('Morotsbitar efter en timme', ['Skål','Före','Efter'], [['Kranvatten','20 g','22 g'],['Saltvatten','20 g','17 g']])),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Växter behöver också energi. Vad använder deras celler?'],[3,'Jämför en rotcell och en bladcell. Är de likadana?'],[4,'Hur ser en växtcell ut inuti? Vilken del är störst?']],
    ['Vilka delar ligger längst ut i en växtcell?','Pröva varje mening på en cell från ett blad.'],
    'Mening 2 stämmer inte. En växtcell har både cellvägg och cellmembran. Cellväggen ger stadga, och membranet innanför bestämmer vad som går in och ut.',
    { ...RADER('Både växtceller och djurceller har mitokondrier.','I växtceller finns en cellvägg i stället för ett cellmembran.','Celler i samma växt kan se olika ut.','Vakuolen kan ta störst plats i en växtcell.'), instr:'Skriv meningens nummer.' }),
  V('Forskare kan ta bort cellväggen från en växtcell utan att cellen dör. Hur blir cellen då?', 'Rund, med cellmembranet kvar',
    [['Kantig, precis som den var förut','Vad var det som gav cellen dess kantiga form?'],['Utspridd, för inget håller ihop den','Cellväggen är borta. Vilken hinna finns innanför den?']],
    ['Vilken uppgift har cellväggen, och vilken har cellmembranet?','Jämför med en djurcell, som aldrig har haft någon cellvägg.'],
    'Cellväggen gav cellen form. Utan den blir cellen rund. Cellmembranet finns kvar och håller ihop innehållet. Cellen är fortfarande en växtcell.'),
  V('Ett toffeldjur lever i dammar och består av en enda cell. Det äter, växer och delar sig. Vilken tanke måste man ändra när man får veta det?', 'Allt som lever har många celler.',
    [['En cell är den minsta delen som lever.','Säger toffeldjuret emot den tanken, eller stöder det den?'],['Celler behöver energi för att leva.','Toffeldjuret äter. Passar det med den tanken?']],
    ['Hur många celler har toffeldjuret, och lever det?','Pröva tankarna en i taget. Leta efter den som toffeldjuret visar är fel.'],
    'Toffeldjuret lever trots att det bara har en cell. En levande varelse behöver alltså inte ha många celler.')
];

const CD = 'biologi-ak7-cellen';
omrade({ arskurs:'7', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:CD, spar:1, uppgift:C1[5] },
    { del:CD, spar:1, uppgift:C1[6] },
    { del:CD, spar:2, uppgift:C2[0] },
    { del:CD, spar:2, uppgift:C2[7] },
    { del:CD, spar:3, uppgift:C3[0] },
    { del:CD, spar:3, uppgift:C3[5] }
  ],
  delar:{
    'biologi-ak7-cellen':{
      titel:'Cellen',
      forklaring:[
        'Allt levande är byggt av [[celler|cell]]. Cellen är den minsta delen som kan leva. En del varelser är en enda cell. Din kropp består av ungefär 30 biljoner.',
        'Djurceller och växtceller har mycket gemensamt. [[Cellkärnan|cellkärna]] har [[DNA|dna]] och styr cellen. [[Cellmembranet|cellmembran]] bestämmer vad som går in och ut. [[Cellplasman|cellplasma]] fyller cellen. I [[mitokondrierna|mitokondrie]] omvandlas energin i socker, med hjälp av syre, så att cellen kan använda den.',
        'Växtceller har också en [[cellvägg]] som ger stadga och ofta en stor [[vakuol]]. I växtens gröna delar har cellerna [[kloroplaster|kloroplast]]. Rotceller lever i mörker och har inga kloroplaster.',
        'Celler ser olika ut beroende på vad de gör. Celler kan också dela sig, så att en cell blir två. När man förklarar cellen använder man ofta en [[liknelse]]. Den hjälper, men den stämmer aldrig helt.'
      ],
      exempel:{ titel:'Exempel: Varför har en muskelcell många mitokondrier?', steg:[
        'Börja med uppgiften: En muskelcell drar ihop sig, om och om igen.',
        'Vad kräver det? Mycket energi.',
        'Vilken del av cellen gör energin användbar? Mitokondrierna.',
        'Slutsats: Muskelcellen behöver många mitokondrier för att klara sin uppgift. Det cellen gör hänger ihop med hur den är byggd.'
      ] },
      ord:{
        'cell':'Den minsta delen som kan leva.',
        'cellkärna':'Den del som innehåller DNA med arvsanlagen och styr cellen.',
        'dna':'Ämnet som innehåller arvsanlagen, alltså instruktioner för hur cellen byggs och arbetar.',
        'cellmembran':'En tunn hinna runt cellen som bestämmer vad som går in och ut.',
        'cellplasma':'Den geléaktiga vätskan där cellens delar finns.',
        'mitokondrie':'Den del där energin i socker görs användbar för cellen med hjälp av syre.',
        'cellvägg':'Ett stadigt skal av cellulosa runt växtceller. Det ligger utanför cellmembranet.',
        'cellulosa':'Ämnet som växternas cellväggar är byggda av.',
        'kloroplast':'En grön del i växtceller där fotosyntesen sker.',
        'vakuol':'En blåsa med cellsaft. I växtceller är den ofta stor och håller cellen spänd.',
        'liknelse':'När man förklarar något genom att jämföra det med något man redan känner till.'
      },
      antal:8,
      spar:{ 1:C1, 2:C2, 3:C3 },
      skriv:{
        uppgift:'Jämför en cell i ett björkblad med en cell i en hästs muskel. Vad är lika, vad är olika och varför? Skriv 6–8 meningar.',
        checklista:['Jag skriver minst två delar som båda cellerna har.','Jag skriver minst två delar som bara bladcellen har och vad de gör.','Jag förklarar varför hästens cell inte behöver kloroplaster.','Jag har skrivit 6–8 meningar.'],
        exempel:'Båda cellerna har en cellkärna som …',
        modell:{
          1:'Båda cellerna har en cellkärna som styr cellen. Båda har också mitokondrier. Bladcellen har en cellvägg som ger stadga. Den har också kloroplaster där fotosyntesen sker. Hästens cell har ingen cellvägg och inga kloroplaster. Den behöver inga kloroplaster, för hästen får socker från maten.',
          2:'En bladcell och en muskelcell har flera delar gemensamt. Båda har cellkärna, cellmembran och mitokondrier. Bladcellen har dessutom en cellvägg av cellulosa som gör den stadig. Den har också kloroplaster, där växten bygger socker med hjälp av ljus. Muskelcellen saknar båda de delarna. Hästen äter gräs och får sitt socker från maten, så den behöver inte göra fotosyntes. I båda cellerna använder mitokondrierna sockret.',
          3:'Cellerna är lika på insidan, för båda behöver styras och få energi. Därför har båda cellkärna och mitokondrier, och båda har ett cellmembran som bestämmer vad som går in och ut. Skillnaderna beror på hur en växt och ett djur lever. Björken står still och bygger sitt eget socker, så bladcellen har kloroplaster. Den har också en cellvägg som ger stadga, eftersom ett träd inte har något skelett. Hästen får sitt socker genom att äta och behöver därför inga kloroplaster. En muskelcell måste dessutom kunna dra ihop sig, och då skulle en hård cellvägg vara i vägen. Muskelcellen har i stället många mitokondrier, eftersom rörelse kräver mycket energi.'
        }
      }
    }
  } });
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 7: Natur och miljö. */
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

/* ---------- Del 1: Fotosyntes och cellandning ---------- */
const FORMEL = 'Fotosyntesens formel är 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.';
const DYGN = TABELL('Socker i en gren under ett dygn', ['Tid','Byggt','Använt'], [['Dagen','60 mg','10 mg'],['Natten','0 mg','8 mg']]);
const LJUS = TABELL('Koldioxid per timme för en växt', ['Ljus','Mätningen visar'], [['mörkt','släpper ut 4 mg'],['svagt ljus','varken tar upp eller släpper ut'],['starkt ljus','tar upp 12 mg']]);

const F1 = [
  V('Vilka ämnen använder en växt när den bygger socker i fotosyntesen?', 'Koldioxid och vatten',
    [['Syre och vatten','Vilken gas kommer ut ur bladet när sockret byggs?'],['Koldioxid och jord','Vad är det rötterna tar upp ur jorden?']],
    ['Vad tar bladen in från luften, och vad tar rötterna upp?','Växten behöver en gas och en vätska.'],
    'Växten bygger socker av koldioxid och vatten. Energin kommer från solljuset, och syre bildas.'),
  V('En lönn står i en park en kolsvart natt i juli. Vad pågår i cellerna i lönnens blad?', 'Bara cellandning',
    [['Bara fotosyntes','Vad behöver fotosyntesen som saknas på natten?'],['Ingen av processerna','Lönnens celler lever. Vad behöver levande celler hela tiden?']],
    ['Vilken av processerna behöver ljus?','Fråga om en process i taget: Kan den pågå i mörker?'],
    'Fotosyntesen behöver ljus och står stilla på natten. Cellandningen pågår dygnet runt, för levande celler behöver alltid energi.'),
  T('En hund springer efter en boll. Musklernas celler gör mer cellandning än förut. Vilken gas bildas då, som hunden sedan andas ut?', 'koldioxid', ['koldioxiden','co2','co₂'],
    [['syre','Syre används i cellandningen. Vilken gas bildas?'],['kväve','Kväve finns i luften men används inte här. Vilken gas bildas när socker bryts ner?'],['vattenånga','Vatten bildas också, men vilken annan gas kommer från sockrets kolatomer?']],
    ['Vad blir det av sockret när det bryts ner?','Det är samma gas som växterna tar in genom bladen.'],
    'I cellandningen blir socker och syre till koldioxid och vatten. Hunden andas ut koldioxiden.', 'Vilken gas bildas i cellandningen?'),
  V('En daggmask har inga lungor. Den tar in syre genom huden. Har den cellandning?', 'Ja, syret används inne i cellerna.',
    [['Nej, cellandning kräver lungor.','Lungor hämtar syre. Var används syret?'],['Nej, bara växter har cellandning.','Vad behöver alla levande celler för att arbeta?']],
    ['Var i kroppen sker cellandningen?','Skilj på att hämta syre och att använda syre.'],
    'Cellandningen sker inne i cellerna. Det spelar ingen roll om syret kommer in genom lungor, gälar eller hud.'),
  V('Tabellen visar vad som finns i cellerna hos tre organismer. Vilken av dem kan bygga eget socker?', 'Blåstången',
    [['Strandkrabban','Vad har krabban i sina celler, och vad saknas?'],['Champinjonen','Titta i kolumnen för kloroplast. Vad står det för svampen?']],
    ['I vilken del av cellen byggs socker?','Titta i den kolumn som har med fotosyntes att göra.'],
    'Fotosyntesen sker i kloroplasterna. Bara blåstången har sådana. Alla tre har mitokondrier och gör cellandning.',
    TABELL('Delar i cellerna', ['Organism','Kloroplast','Mitokondrie'], [['Blåstång','ja','ja'],['Strandkrabba','nej','ja'],['Champinjon','nej','ja']])),
  V('En pumpaplanta väger nästan ingenting i maj. I september är den stor och tung, och också torkad väger den mycket mer än i maj. Vad är det mesta av den torra vikten byggd av?', 'Koldioxid och vatten',
    [['Näringsämnen i jorden','Växten behöver bara lite av dem. Vad bygger den socker av?'],['Energin i solljuset','Energi väger inget. Vilka ämnen sätter växten ihop?']],
    ['Vad är växtens socker byggt av?','Växten använder socker som byggmaterial. Tänk på vad som går in i fotosyntesen.'],
    'Växten bygger socker av koldioxid och vatten och använder det som byggmaterial. Från jorden kommer bara en liten del av vikten.'),
  O('Följ energin. Ordna händelserna.', ['En larv äter av kålbladet.','Sockret bryts ner i larvens mitokondrier.','Kålen bygger socker med energi från solen.'], 'CAB',
    ['Var kommer energin ifrån från början?','Socker måste byggas innan någon kan äta det.'],
    'Kålen bygger socker (C). Larven äter bladet (A). Sedan bryter larvens celler ner sockret och kan använda energin (B).', 'Vem fångar energin från solen, och vem använder den sist?'),
  V('Var i en abborre sker cellandningen?', 'I nästan alla celler',
    [['Bara i gälarna','Gälarna tar in syre ur vattnet. Vart tar syret vägen sedan?'],['Bara i magsäcken','Där bryts mat ner till mindre delar. Var används sockret?']],
    ['Vilka delar av fisken behöver energi?','Mitokondrier finns i muskler, hjärna, hjärta och många andra ställen.'],
    'Alla levande celler behöver energi. Därför sker cellandning i nästan alla fiskens celler, inte bara i gälarna.'),
  N('En koldioxidmolekyl skrivs CO₂. Den har en kolatom och två syreatomer. Hur många syreatomer finns det i fyra koldioxidmolekyler?', 8,
    [[4,'Så många kolatomer finns det. Vad betyder den lilla tvåan i CO₂?'],[12,'Du har räknat alla atomer. Hur många av dem är syre?'],[2,'Så många finns i en molekyl. Hur många är det i fyra?']],
    ['Vad visar den lilla siffran i CO₂?','Rita fyra molekyler och räkna bara syreatomerna.'],
    'Varje molekyl har 2 syreatomer. 4 · 2 = 8 syreatomer.')
];
const F2 = [
  N('Tabellen visar hur mycket socker en gren på ett äppelträd bygger och använder under ett dygn. Hur många milligram mer socker har grenen byggt än använt på ett dygn?', 42,
    [[50,'Du har räknat med dagen. Vad händer på natten?'],[60,'Det är allt som byggs. Hur mycket används?'],[52,'Du har bara tagit bort det som används på natten. Används det socker på dagen också?']],
    ['Vad måste du dra bort från det som byggs?','Lägg först ihop det som används på dagen och på natten.'],
    'Använt: 10 + 8 = 18 mg. Skillnaden: 60 − 18 = 42 mg.', DYGN),
  V('Tabellen visar en gren på ett äppelträd. Vad visar den om fotosyntesen och cellandningen?', 'Cellandningen pågår hela dygnet.',
    [['Fotosyntesen pågår hela dygnet.','Hur mycket socker byggs på natten?'],['Cellandningen börjar på natten.','Hur mycket socker används på dagen?']],
    ['Vilken kolumn hör till cellandningen?','Jämför dag och natt i en kolumn i taget.'],
    'Socker används både på dagen och på natten. Alltså pågår cellandningen hela dygnet. Socker byggs bara på dagen, när det är ljust.', DYGN),
  V('Tallört är en blek växt i skuggiga skogar. Den kan inte göra fotosyntes. I stället får den socker från en svamp i jorden. Vad gör tallörtens celler med sockret?', 'De gör cellandning och får energi.',
    [['De gör om det till solljus.','Kan energi i socker bli ljus i en växtcell? Vad behöver cellerna?'],['Inget, för växter andas inte.','Tallörten lever. Vad behöver dess celler?']],
    ['Vad är socker bra för i en levande cell?','Växter och djur använder socker i samma process.'],
    'Tallörten kan inte bygga socker, men den gör cellandning som andra växter. Den använder också socker som byggmaterial.'),
  V('Ärtor får gro på vått papper i mörker. Efter en vecka torkas de och vägs. De väger mindre än de torra ärtorna gjorde från början. Vart har atomerna tagit vägen?', 'Ut i luften som koldioxid',
    [['Ingenstans, de har förbrukats','Kan atomer försvinna? Vad blir det av sockret i cellandningen?'],['Ner i papperet som näring','Vilken gas bildas när ärtorna använder sitt lager av socker?']],
    ['Kan ärtorna göra fotosyntes i mörkret? Vad gör de då?','Skriv upp vad som bildas i cellandningen. Vad av det kan lämna ärtan?'],
    'Ärtorna använder socker som finns lagrat. I cellandningen blir det koldioxid och vatten. Koldioxiden går ut i luften, och vattnet försvinner när ärtorna torkas. Inga atomer har försvunnit.'),
  V('En stor komposthög ryker av värme en kall dag i november. Vad värmer högen?', 'Cellandning hos nedbrytarna',
    [['Fotosyntes i växtresterna','Vad behöver fotosyntesen, och är växtresterna levande?'],['Solvärme från i somras','Kan en komposthög behålla sommarens värme ända till november? Vad lever inne i högen?']],
    ['Vilka lever i en kompost, och vad gör de?','Tänk på vad som till slut händer med energin i maten som levande varelser äter.'],
    'Bakterier och svampar bryter ner växtresterna. När de gör cellandning blir en stor del av energin till värme.'),
  V('I en tidning står det: ”Mitokondrierna skapar energi ur ingenting.” Vilken rättelse är bäst?', 'De frigör energi som finns i socker.',
    [['De fångar energi från solens ljus.','Vilken del av växtcellen gör det? Vad får mitokondrierna in?'],['De gör om syreatomer till energi.','Vad händer med syreatomerna i cellandningen? Finns de kvar?']],
    ['Vad går in i cellandningen?','Energi kan inte skapas, bara omvandlas. Var fanns den innan?'],
    'Energi kan inte skapas ur ingenting. Den finns lagrad i sockret och kommer från solen från början. Mitokondrierna gör den användbar för cellen.'),
  V('Omar cyklar uppför en lång backe och andas allt snabbare. Vad är den bästa förklaringen?', 'Musklernas celler behöver mer syre.',
    [['Lungorna gör mer cellandning åt benen.','Kan en kroppsdel göra cellandning åt en annan? Var används energin?'],['Kroppen behöver ta in mer koldioxid.','Är koldioxid något cellerna använder eller något som bildas?']],
    ['Vilka celler arbetar hårdast i backen?','Tänk på vad som går in i cellandningen och vad som måste ut.'],
    'Benens muskelceller gör mer cellandning. De behöver mer syre och bildar mer koldioxid. Snabbare andning tar in syre och för ut koldioxid.'),
  T('En humla i luften använder mycket energi. Flygmusklernas celler är fulla av en viss sorts delar där socker bryts ner med syre. Vad heter delarna?', 'mitokondrier', ['mitokondrie','mitokondrien','mitokondrierna'],
    [['kloroplaster','I dem byggs socker, och de finns inte i djur. Var bryts socker ner?'],['cellkärnor','Kärnan styr cellen. Var bryts socker ner?'],['cellkärna','Kärnan styr cellen. Var bryts socker ner?']],
    ['Vilken process beskrivs, och var i cellen sker den?','Delarna finns i både djurceller och växtceller.'],
    'Cellandningen sker i mitokondrierna. Celler som arbetar mycket har ofta många mitokondrier.', 'I vilken del av cellen sker cellandningen?'),
  V('Elias har skrivit fotosyntesen så här: koldioxid + syre → socker + vatten. Vad måste ändras?', 'Syre och vatten ska byta plats.',
    [['Koldioxid och socker ska byta plats.','Vad är det växten bygger i fotosyntesen? Var ska det stå?'],['Ordet energi ska stå i stället för socker.','Vad bygger växten? Skapas energi i fotosyntesen?']],
    ['Vad går in i fotosyntesen, och vad bildas?','Kontrollera ett ämne i taget. Till vänster står det som används.'],
    'Koldioxid och vatten används. Socker och syre bildas. Rätt: koldioxid + vatten → socker + syre.')
];
const F3 = [
  N(`${FORMEL} En växt använder 18 koldioxidmolekyler. Hur många sockermolekyler, C₆H₁₂O₆, kan den bygga?`, 3,
    [[18,'Varje sockermolekyl behöver mer än en kolatom. Hur många visar formeln?'],[108,'Du har räknat 18 · 6. Ska det bli fler eller färre sockermolekyler än koldioxidmolekyler?'],[1,'Till en sockermolekyl räcker 6 koldioxidmolekyler. Hur många har växten?']],
    ['Hur många koldioxidmolekyler går det åt till en sockermolekyl?','Se efter hur många kolatomer det finns i C₆H₁₂O₆.'],
    'Det går åt 6 koldioxidmolekyler till en sockermolekyl. 18 : 6 = 3 sockermolekyler.'),
  V(`${FORMEL} Varför måste det vara just sex koldioxidmolekyler för varje sockermolekyl?`, 'Sockret har sex kolatomer.',
    [['Bladet har sex kloroplaster.','Ett blad har väldigt många kloroplaster. Vad räknar formeln?'],['Luften har sex gånger mer koldioxid.','Handlar formeln om hela luften eller om enstaka molekyler?']],
    ['Vad består en koldioxidmolekyl av?','Räkna kolatomerna till vänster och till höger om pilen.'],
    'En sockermolekyl har sex kolatomer, och varje koldioxidmolekyl har en. Inga atomer kommer till eller försvinner, så det måste vara sex.'),
  V('Forskare kan märka atomer så att de går att följa. När de märkte syreatomerna i vattnet hamnade märket i syrgasen som växten släppte ut. När de i stället märkte syreatomerna i koldioxiden var syrgasen omärkt. Vad visar det?', 'Syrgasen kommer från vattnet.',
    [['Syrgasen kommer från koldioxiden.','Vad hände med syrgasen när koldioxiden var märkt?'],['Växten gör helt nya syreatomer.','Hur skulle syrgasen då ha kunnat bli märkt?']],
    ['I vilket av försöken blev syrgasen märkt?','Jämför försöken: Vad var märkt, och var hittade forskarna märket?'],
    'Bara när vattnet var märkt blev syrgasen märkt. Alltså kommer syreatomerna i syrgasen från vattnet, inte från koldioxiden. I verkligheten använder växten fler vattenmolekyler än formeln visar, och nya bildas. Formeln visar bara skillnaden.'),
  V('En forskargrupp planerar en stängd rymdbas med människor, växter och lampor. Avfall bryts ner och används igen. Vad måste hela tiden tillföras utifrån?', 'Energi till lamporna',
    [['Nya kolatomer till sockret','Vart tar kolatomerna vägen när människorna andas ut?'],['Nytt syre till människorna','Vad gör växterna i basen när det är ljust?']],
    ['Vad kan användas om och om igen, och vad kan det inte?','Följ först atomerna och sedan energin. Vad blir energin till slut?'],
    'Atomerna går runt mellan människor, nedbrytare och växter. Energin blir till slut värme, och den kan växterna inte använda. Därför behövs ny energi hela tiden.'),
  V('Tabellen visar en växt i tre sorters ljus. Vad händer i växten i det svaga ljuset?', 'Processerna går lika fort.',
    [['Båda processerna har stannat.','Växten lever. Kan cellandningen stå still?'],['Bara cellandningen pågår.','Vad visar tabellen när bara cellandning pågår?']],
    ['Vilken process tar upp koldioxid, och vilken släpper ut?','Jämför med raden för mörker, där bara en av processerna pågår.'],
    'Cellandningen släpper ut koldioxid och fotosyntesen tar upp lika mycket. Därför märks ingen skillnad utifrån, fast båda pågår.', LJUS),
  N('Tabellen visar vad man mäter utanför en växt. Cellandningen släpper ut lika mycket koldioxid per timme i alla tre fallen. Hur många milligram koldioxid per timme använder fotosyntesen i starkt ljus?', 16,
    [[12,'Så mycket tar växten från luften. Finns det mer koldioxid att använda inne i växten?'],[8,'Du har räknat 12 − 4. Kommer koldioxiden från cellandningen till eller försvinner den?'],[4,'Så mycket bildas i cellandningen. Vad tar växten dessutom från luften?']],
    ['Varifrån får fotosyntesen sin koldioxid när cellandningen också pågår?','Räkna med koldioxiden från luften och den som växten själv bildar.'],
    'Fotosyntesen använder 12 mg från luften och de 4 mg som cellandningen bildar. 12 + 4 = 16 mg.', LJUS),
  V('I en gammal skog växer det upp ungefär lika mycket nytt som det bryts ner. På en affisch står det: ”Den här skogen fyller på luften med mer syre varje år.” Varför är det tveksamt?', 'Nedbrytarna använder ungefär lika mycket syre.',
    [['Gamla träd slutar att göra fotosyntes och syre.','Gamla träd har gröna blad. Vad mer lever i skogen och gör cellandning?'],['Syret som bildas stannar kvar i träden för alltid.','Vart går syret från bladen? Vem använder det sedan?']],
    ['Vilka i skogen använder syre?','Jämför hur mycket som byggs med hur mycket som bryts ner.'],
    'När ved och löv bryts ner används ungefär lika mycket syre som skogen bildar. Skogen är viktig på många andra sätt, till exempel som livsmiljö och för att den lagrar kol.'),
  V('Växter lagrar socker som stärkelse. En klass vill visa att blad behöver ljus för att bygga stärkelse. De täcker halva bladet med folie och ställer växten i ljus. Före försöket stod växten två dygn i mörker. Varför?', 'Gammal stärkelse skulle ta slut.',
    [['Alla kloroplaster skulle försvinna.','Hur skulle fotosyntesen då gå till när växten kommer i ljuset?'],['Bladet skulle börja med fotosyntes.','Vad saknas i mörkret? Vad gör cellerna med sitt lager under tiden?']],
    ['Vad gör cellerna med lagrat socker i mörker?','Tänk dig att växten inte hade stått mörkt. Vad skulle klassen då hitta under folien?'],
    'I mörker använder växten sitt lager. Hittar klassen sedan stärkelse vet de att den är ny. Annars kunde den ha funnits där från början.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Växtens celler behöver energi när det är ljust också. Vad gör mitokondrierna då?'],[2,'Växtens cellväggar är byggda av sockerdelar. Passar det med meningen?'],[4,'Lungorna hämtar syre. Var används det?']],
    ['Vad är skillnaden mellan atomer och energi?','Pröva varje mening: Handlar den om ämnen, om energi eller om båda?'],
    'Mening 3 stämmer inte. Energi blir inte till atomer i kroppen. Atomerna i maten bygger kroppen eller lämnar den, och energin blir till slut värme.',
    { ...RADER('Mitokondrierna i ett blad arbetar också på dagen.','Växten använder socker både för energi och som byggmaterial.','Energin i maten blir till nya atomer i kroppen.','Syret som vi andas in används inne i cellerna.'), instr:'Skriv meningens nummer.' })
];

/* ---------- Del 2: När något försvinner ---------- */
/* Näringsväv i Östersjön, förenklad. Pilen går från den som blir äten till den som äter. */
const HAV = (() => { const B = 28, ruta = (x, y, w, t) => `<rect x="${x}" y="${y}" width="${w}" height="${B}" rx="7" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 19}" text-anchor="middle">${t}</text>`;
  const upp = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 + 8}" stroke="currentColor" stroke-width="2"/><path d="M${x - 5} ${y2 + 8} L${x} ${y2} L${x + 5} ${y2 + 8} Z" fill="currentColor"/>`;
  return { figure:`<svg viewBox="0 0 300 250" role="img" aria-label="En näringsväv med åtta rutor och pilar. Pilar går från växtplankton till djurplankton och blåmussla. Från djurplankton går en pil till skarpsill. Från skarpsill går pilar till torsk och gråsäl. Från torsk går en pil till gråsäl. Från blåmussla går en pil till ejder, och från ejder går en pil till havsörn.">${ruta(34, 2, 112, 'gråsäl')}${ruta(174, 2, 112, 'havsörn')}${ruta(34, 56, 112, 'torsk')}${ruta(174, 56, 112, 'ejder')}${ruta(34, 110, 112, 'skarpsill')}${ruta(174, 110, 112, 'blåmussla')}${ruta(34, 164, 112, 'djurplankton')}${ruta(34, 218, 252, 'växtplankton')}${upp(90, 218, 192)}${upp(230, 218, 138)}${upp(90, 164, 138)}${upp(90, 110, 84)}${upp(90, 56, 30)}${upp(230, 110, 84)}${upp(230, 56, 30)}<path d="M34 124 H14 V16 H26" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 11 L34 16 L26 21 Z" fill="currentColor"/></svg>` }; })();
const ALG = TEXT('Ängarna under vattnet',
  'Längs västkusten växer ålgräs på mjuka havsbottnar. Det är ingen alg, utan en växt med rötter och blommor. Mellan bladen gömmer sig små torskar, krabbor och räkor.',
  'Sedan 1980-talet har stora ängar försvunnit, framför allt i Bohuslän. Forskare ser flera orsaker. En är övergödning. När mycket näring rinner ut i havet växer trådalger snabbt och lägger sig som en matta över bladen.',
  'En annan orsak kan vara att stora rovfiskar, som torsk, har blivit få. Då har mindre rovfiskar och krabbor blivit fler. De äter små kräftdjur, och kräftdjuren äter trådalger. Med färre kräftdjur får algerna växa i fred.',
  'I dag planterar forskare och dykare nytt ålgräs för hand. På flera platser har skotten blivit många fler. Men planteringen lyckas bara där vattnet är tillräckligt klart.');
const HO = TABELL('Hö per ruta', ['Äng','Vanligt år','Torrt år'], [['4 arter','50 kg','15 kg'],['20 arter','50 kg','40 kg']]);

const E1 = [
  T('Titta på näringsväven från Östersjön. Vilket djur äter både skarpsill och torsk?', 'gråsäl', ['gråsälen','säl','sälen','gråsälar'],
    [['torsk','Torsken äter skarpsill. Men vem äter torsken?'],['havsörn','Följ pilen till havsörnen bakåt. Vad äter den i figuren?'],['ejder','Följ pilen till ejdern bakåt. Vad äter den i figuren?']],
    ['Vilken ruta har två pilar in?','Pilen går från den som blir äten till den som äter. Börja vid skarpsill och följ båda pilarna.'],
    'Från både skarpsill och torsk går det pilar till gråsäl. Pilen visar vem som äter.', 'Vart leder pilarna från skarpsill och torsk?', HAV),
  V('Tänk dig att torsken blir mycket färre. Vad kan hända med skarpsillen först?', 'Den blir fler, för färre äter den.',
    [['Den blir färre, för den äter torsk.','Åt vilket håll går pilen mellan dem? Vem äter vem?'],['Den påverkas inte alls av torsken.','Går det en pil mellan skarpsill och torsk?']],
    ['Vem äter vem av torsk och skarpsill?','Leta upp rutan för torsk. Vilken pil slutar där?'],
    'Torsken äter skarpsill. När torskarna är färre blir färre skarpsillar uppätna, så de kan bli fler.', HAV),
  N('Hur många av rutorna i näringsväven visar djur som äter växtplankton direkt?', 2,
    [[1,'Du har hittat en av dem. Går det fler pilar från växtplankton?'],[7,'Alla beror på växtplankton, men vilka äter det direkt?'],[3,'Följ bara pilar som börjar i rutan växtplankton. Hur många är de?']],
    ['Vilka pilar börjar vid växtplankton?','Lägg fingret på den nedersta rutan och räkna pilarna som går ut från den.'],
    'Det går pilar från växtplankton till djurplankton och till blåmussla. Det är 2 rutor.', HAV),
  V('En bäver bygger en damm i en bäck. Vattnet breder ut sig och blir stilla. Vilket djur får en ny livsmiljö?', 'Grodan, som lägger ägg i vatten',
    [['Ekorren, som bygger bo i höga granar','Vad händer med granar som står länge i vatten?'],['Skogsmyran, som bygger stack på land','Vad händer med marken där vattnet breder ut sig?']],
    ['Hur ändras platsen när dammen är klar?','Tänk på vad varje djur behöver. Vem har nytta av stilla vatten?'],
    'I det stilla vattnet kan grodor lägga ägg. Skogen som blir blöt passar sämre för ekorren och skogsmyran.'),
  V('Blomsterlupinen är en invasiv växt som tränger undan ängsblommor vid vägkanter. Vad kan den som sköter vägkanten göra?', 'Slå lupinerna innan de får frön',
    [['Slå lupinerna när fröna har fallit','Vad händer med fröna som redan ligger på marken?'],['Gödsla så att ängsblommorna växer','Ängsblommor trivs i mager jord. Vem gynnas av mer näring?']],
    ['Hur sprider sig lupinen?','Tänk på när på sommaren man måste vara ute för att stoppa nästa års plantor.'],
    'Lupinen sprider sig mest med frön. Slås den innan fröna är klara blir det färre nya plantor. Det måste göras flera år i rad.'),
  O('Mårdhunden är en invasiv art som äter bland annat grodor. Ordna vad som kan hända i en våtmark.', ['Grodorna blir färre.','Mårdhundar kommer till våtmarken.','Insekter som grodorna brukar äta blir fler.'], 'BAC',
    ['Vad är det som är nytt i våtmarken?','Fråga vem som äter vem. Börja med mårdhunden och gå ett steg i taget.'],
    'Mårdhundarna kommer (B). De äter grodor, som blir färre (A). Då blir färre insekter uppätna, och de kan bli fler (C).', 'Vilken händelse startar de andra?'),
  V('Skogsägare har satt ett högt stängsel runt en bit skog. Innanför växer många små rönnar. Utanför finns nästan inga. Älgar och rådjur äter gärna rönn. Vad är den troligaste förklaringen?', 'Rönnarna utanför blir uppätna.',
    [['Stängslet ger jorden mer näring.','Kan ett stängsel göda jorden? Vad stoppar det i stället?'],['Rönnar gror bara innanför stängsel.','Hur kunde rönnar växa i skogen innan stängslet fanns?']],
    ['Vem kan inte komma in genom stängslet?','Jämför de två platserna. Vad är det enda stängslet ändrar?'],
    'Älgar och rådjur kommer inte in. Där får rönnarna växa. Utanför blir de små rönnarna uppätna.'),
  V('Svartmunnad smörbult är en främmande fisk i Östersjön. Den äter mest musslor. Vilket djur kan få mindre mat när den kommer?', 'Ejdern, som också äter musslor',
    [['Gäddan, som kan äta smörbulten','Får gäddan mer eller mindre att äta när en ny bytesfisk kommer?'],['Skarpsillen, som äter djurplankton','Äter smörbulten och skarpsillen samma sak?']],
    ['Vilket djur äter samma sak som smörbulten?','Jämför maten för varje djur med smörbultens mat.'],
    'Ejdern och smörbulten äter båda musslor. Om smörbulten äter många blir det mindre kvar till ejdern.'),
  V('Balans i ett ekosystem betyder att antalet av en art håller sig ungefär lika från år till år. I vilken damm är grodorna i balans?', 'Damm 1',
    [['Damm 2','Följ talen från år till år. Håller de sig ungefär lika?'],['Damm 3','Det blir fler grodor. Är det samma sak som att antalet håller sig lika?']],
    ['I vilken rad är talen ungefär lika?','Räkna ut hur mycket antalet ändras från första till sista året.'],
    'I damm 1 är det 40, 43 och 39 grodor. Antalet ändras lite, men är ungefär lika. Det är balans.',
    TABELL('Antal grodor', ['Damm','År 1','År 2','År 3'], [['Damm 1','40','43','39'],['Damm 2','40','21','6'],['Damm 3','10','28','70']]))
];
const E2 = [
  O('I Östersjön äter torsk skarpsill, skarpsill äter djurplankton och djurplankton äter växtplankton. Ordna vad som kan hända under några år.', ['Djurplankton blir färre.','Skarpsillen blir fler.','Växtplankton blir mer.','Torsken blir färre.'], 'DBAC',
    ['Vilken art står överst i kedjan?','Gå neråt ett steg i taget. Blir den som äts fler eller färre när jägaren minskar?'],
    'Torsken blir färre (D). Då kan skarpsillen bli fler (B). Den äter mer djurplankton, som minskar (A). Då kan växtplankton bli mer (C). Forskare har sett ett sådant mönster i Östersjön.', 'Vem äter vem? Vad händer med bytet när jägaren blir färre?'),
  V('Tänk dig att det blir mycket mer växtplankton i näringsväven. Hur kan det påverka ejdern?', 'Musslorna växer bättre och ger mer mat.',
    [['Ejdern börjar äta växtplankton i stället.','Vad äter ejdern enligt figuren?'],['Ejdern påverkas inte, den äter ju musslor.','Vad äter musslorna? Kan det spela roll för ejdern?']],
    ['Vilken väg i figuren leder från växtplankton till ejder?','En förändring kan gå flera steg. Vad händer i rutan mellan dem?'],
    'Blåmusslor äter växtplankton. Får de mer mat kan de växa bättre, och då kan ejdern få mer att äta. I verkligheten spelar mycket annat in, till exempel syrebrist.', HAV),
  V('Vilken nytta har ålgräset av små kräftdjur, enligt texten?', 'De äter alger som täcker bladen.',
    [['De äter fiskar som skadar rötterna.','Vem äter vem i tredje stycket?'],['De gör vattnet mindre övergött.','Vad är det kräftdjuren äter? Vad händer med bladen då?']],
    ['Vad är det som lägger sig över ålgräsets blad?','Leta efter vad kräftdjuren äter i tredje stycket. Fundera sedan på vad bladen behöver.'],
    'Kräftdjuren äter trådalger. Då täcks inte bladen, och ålgräset får ljus till sin fotosyntes.', ALG),
  V('Texten nämner två orsaker: övergödning och färre stora rovfiskar. Vilken följd kan båda ha?', 'Mer trådalger på ålgräset',
    [['Fler små kräftdjur i ängarna','Vad händer med kräftdjuren när de små rovfiskarna blir fler?'],['Fler unga torskar mellan bladen','Vad händer med torskens gömställen när ängarna försvinner?']],
    ['Vad gör näringen, och vad gör det att kräftdjuren blir färre?','Rita två kedjor, en för varje orsak. Var möts de?'],
    'Näringen får trådalgerna att växa. När rovfiskarna är få blir kräftdjuren färre, och då äts algerna inte upp. Båda orsakerna kan alltså ge mer trådalger.', ALG),
  V('Blomsterlupinen gör att det samlas mer kväve, ett näringsämne, i jorden. Varför kan ängsblommor försvinna fast de får mer näring?', 'Höga växter tar över ljuset.',
    [['Blommorna får för lite kväve.','Vad gör lupinen med mängden kväve i jorden?'],['Jorden blir mager och torr.','Mager betyder näringsfattig. Vad händer med näringen när lupiner växer där?']],
    ['Vilka sorters växter gynnas av mycket näring?','Ängsblommor är ofta låga och klarar mager jord. Vad händer om grannarna blir höga?'],
    'I mager jord klarar sig många små arter. Med mer kväve växer höga växter snabbt och skuggar dem. Därför är mer näring inte alltid bra.'),
  V('En nyckelart påverkar ekosystemet mycket mer än man kan tro av hur många djuren är. Vad visar bäst att bävern är en nyckelart?', 'Dammen ger plats åt många arter.',
    [['Bävern äter bark hela vintern.','Det säger vad bävern gör. Hur påverkas andra arter?'],['Bävern bor i samma hydda länge.','Det gäller bäverns eget liv. Vad händer med andra arter?']],
    ['Vad är det som gör en art till en nyckelart?','Leta efter det alternativ som handlar om andra arter än bävern själv.'],
    'Ett enda bäverpar kan dämma upp en bäck. Det ger vatten åt grodor och insekter och död ved åt skalbaggar och hackspettar. Få djur påverkar många arter.'),
  N('Energin i näringsväven går längs pilarna. Hur många pilar är den kortaste vägen från växtplankton till gråsäl?', 3,
    [[4,'Du har gått genom torsken. Finns det en kortare väg?'],[2,'Räkna pilarna en gång till. Vilka rutor passerar du?'],[5,'Räknade du rutor i stället för pilar?']],
    ['Vilka djur äter gråsälen?','Börja vid gråsälen och följ pilarna bakåt. Pröva båda vägarna.'],
    'Växtplankton → djurplankton → skarpsill → gråsäl. Det är 3 pilar. Vägen genom torsken har 4.', HAV),
  V('Bävern jagades tills den försvann från Sverige på 1800-talet. År 1922 släppte människor ut bävrar från Norge. Varför kallas bävern ändå inte för en invasiv art här?', 'Den har hört hemma här förut.',
    [['Den kom från ett land nära oss.','Räcker det att en art kommer från ett grannland? Vad är viktigast?'],['Den lever av växter och inte kött.','Det finns invasiva arter som själva är växter. Vad avgör då om en art är invasiv?']],
    ['Vad betyder invasiv?','Tänk på vad som fanns i Sverige innan jakten.'],
    'En invasiv art har förts till ett nytt område och skadar där. Bävern var en naturlig del av svensk natur. Att föra tillbaka en art kallas att återinföra den.'),
  V('Mink är en främmande art som äter sjöfåglar och deras ägg. Forskare i Finland tog bort minkarna på vissa öar men inte på andra. Flera fågelarter ökade på öarna utan mink. Varför behövdes öarna där minken var kvar?', 'De behövdes för att kunna jämföra.',
    [['Minkarna behövde någonstans att bo.','Vad ville forskarna ta reda på? Hur hjälper de andra öarna till med det?'],['Fåglarna behövde fler öar att välja på.','Hur kan forskarna veta att fåglarna ökade just för att minken var borta?']],
    ['Vad skulle forskarna inte ha vetat utan de öarna?','Tänk dig att fåglarna ökade på alla öar ett år med fint väder.'],
    'Om fåglarna hade ökat på alla öar kunde det ha berott på vädret. När de ökade där minken var borta, men inte på samma sätt på de andra öarna, är det troligt att minken var orsaken.')
];
const E3 = [
  V('Svartmunnad smörbult sprider sig i Östersjön. Gädda, abborre och torsk äter den. Någon föreslår: ”Skydda rovfiskarna, så löser det sig.” Vilket svar är bäst?', 'Det kan minska den, men knappast helt.',
    [['Det hjälper inte, rovfiskar äter bara arter som alltid har funnits här.','Vad står det om gädda, abborre och torsk?'],['Det räcker, rovfiskarna äter upp alla.','Brukar en jägare äta upp alla sina byten? Vad händer när bytena blir få?']],
    ['Vad talar för förslaget, och vad är osäkert?','Jämför med andra jägare och byten. Brukar bytet försvinna?'],
    'Starka bestånd av rovfisk kan hålla nere antalet smörbultar. Men rovfiskar äter sällan upp ett byte helt. Förslaget är bra men behöver andra åtgärder, till exempel fiske.'),
  V('Två ängar är lika stora och har samma jord och väder. Den ena har 4 arter och den andra har 20. Vad kan förklara skillnaden under det torra året?', 'Några av de 20 arterna tålde torkan.',
    [['De 4 arterna gav mindre hö redan före torkan.','Hur mycket hö gav de två ängarna under det vanliga året?'],['Fler arter ger alltid mycket mer hö.','Titta på det vanliga året. Stämmer det då?']],
    ['Var är ängarna lika, och var skiljer de sig?','Tänk på varför det är bra att ha flera arter när något ändras.'],
    'Med 20 arter är chansen större att några klarar torka. De växer när andra vissnar. Ett ekosystem med många arter klarar ofta förändringar bättre.', HO),
  V('Torsken i östra Östersjön minskade kraftigt på 1980-talet. Då var fisket stort. Samtidigt klarade sig färre av torskens ägg, för det kom in mindre av det salta och syrerika vatten som äggen behöver. En elev skriver: ”Bara fisket var orsaken.” Vad är problemet?', 'Flera saker ändrades samtidigt.',
    [['Fiske påverkar inte antalet fiskar.','Vad händer med antalet när många torskar fångas?'],['Vattnet var den enda orsaken.','Då pekar man också ut en enda orsak. Vad berättar texten om fisket?']],
    ['Hur många förändringar beskrivs i texten?','Vilket ord i elevens mening gör den för säker?'],
    'Både fisket och det sämre vattnet kan ha bidragit. Därför går det inte att säga att bara fisket var orsaken.'),
  V('En grupp ska plantera ålgräs i en vik. Trådalger täcker botten och vattnet är grumligt. Vad bör gruppen göra först?', 'Få ner näringen som rinner ut i viken',
    [['Plantera dubbelt så många skott i viken','Vad saknar skotten i grumligt vatten? Ändras det av att de är fler?'],['Fånga bort de små kräftdjuren i viken','Vad äter kräftdjuren? Vem har nytta av det?']],
    ['Varför försvinner ålgräs?','Skilj på att ta bort orsaken och att bara byta ut det som har försvunnit.'],
    'Ålgräs behöver ljus. Så länge viken är övergödd får de nya skotten samma problem som de gamla. Först måste orsaken bli mindre.'),
  V('Älgen väljer gärna sälg, rönn och asp framför tall. Sälgen blommar tidigt och ger mat åt vildbin på våren. Vilken kedja är rimlig om älgarna blir många fler?', 'Färre sälgar → mindre mat åt vildbin',
    [['Fler rönnar → mer bär åt fåglarna','Vad händer med rönnarna när fler älgar letar mat?'],['Färre vildbin → fler sälgar i skogen','Vilka äter älgen: bin eller sälg? Var börjar kedjan?']],
    ['Vad äter fler älgar mer av?','Börja med älgens mat. Fråga sedan vem mer som behöver den växten.'],
    'Fler älgar äter fler sälgar. Då blir det färre blommor tidigt på våren, och vildbina kan få mindre mat. Älgen påverkar alltså bin, fast den aldrig äter dem.'),
  N('En blåmussla silar vatten när den äter växtplankton. Räkna med att en mussla silar 2 liter i timmen. Svartmunnade smörbultar äter upp 50 musslor. Hur många liter mindre vatten silas då på ett dygn?', 2400,
    [[100,'Så mycket är det på en timme. Hur många timmar har ett dygn?'],[48,'Så mycket silar en mussla på ett dygn. Hur många musslor åts upp?'],[1200,'Du har räknat 50 · 24. Hur många liter silar varje mussla i timmen?']],
    ['Hur mycket silar alla 50 musslorna på en timme?','Räkna först ut en timme och sedan ett dygn.'],
    '50 · 2 = 100 liter i timmen. 100 · 24 = 2 400 liter på ett dygn. Färre musslor kan alltså göra att vattnet blir grumligare.'),
  V('I norra Sverige började man fånga mårdhundar när arten var ny. De var som mest några hundra, och nu är de mycket få. I Finland hann arten sprida sig i många år, och där är de nu så många att de inte går att få bort. Vilken lärdom kan man dra?', 'Det är bäst att agera tidigt.',
    [['Invasiva arter försvinner av sig själva.','Vad hände i Finland, där arten fick sprida sig?'],['Arter ska stoppas först när de är många.','Var gick det bäst: där djuren var få eller där de hann bli många?']],
    ['Vad är skillnaden mellan länderna?','Jämför när man började och hur det gick.'],
    'När djuren är få går de att hitta. Har arten hunnit bli vanlig är det ofta omöjligt att få bort den. Därför ber myndigheter folk att rapportera nya arter.'),
  V('En bäverdamm gör att vattnet stiger över en skogsväg. I dammen har många grodor flyttat in. Vilken lösning tar mest hänsyn till både vägen och grodorna?', 'Lägga ett rör så att vattnet sänks lite',
    [['Riva dammen och låta bäcken rinna fritt','Vad händer med grodorna då?'],['Låta vattnet stå kvar och stänga vägen','Vad händer med dem som behöver vägen?']],
    ['Vad behöver vägen, och vad behöver grodorna?','Pröva varje lösning två gånger: en gång för vägen och en gång för grodorna.'],
    'Med ett rör genom dammen kan vattnet sjunka så att vägen blir torr, men dammen finns kvar. Så gör man på en del platser. Bäverdammar får man inte riva hur som helst, det finns regler.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Tänk på torsk och djurplankton. Äter torsken plankton? Kan den ändå påverka dem?'],[3,'Många trädgårdsväxter kommer från andra länder. Skadar alla naturen?'],[4,'Tänk på ålgräset. Fanns det bara en orsak?']],
    ['Kan någon art ha nytta av att en annan försvinner?','Pröva varje mening på ett exempel med en jägare och ett byte.'],
    'Mening 2 stämmer inte. När en art försvinner kan en del arter bli färre och andra fler, till exempel de som den brukade äta.',
    { ...RADER('En art kan påverka en annan art som den aldrig äter.','När en art försvinner blir alla andra arter färre.','En art från ett annat land är inte alltid invasiv.','En förändring i naturen kan ha flera orsaker.'), instr:'Skriv meningens nummer.' })
];

const FD = 'biologi-ak7-fotosyntes-cellandning', ED = 'biologi-ak7-ekosystemets-balans';
omrade({ arskurs:'7', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:FD, spar:1, uppgift:F1[1] },
    { del:ED, spar:1, uppgift:E1[1] },
    { del:FD, spar:1, uppgift:F1[3] },
    { del:FD, spar:2, uppgift:F2[8] },
    { del:ED, spar:2, uppgift:E2[0] },
    { del:ED, spar:2, uppgift:E2[4] },
    { del:FD, spar:3, uppgift:F3[4] },
    { del:ED, spar:3, uppgift:E3[1] }
  ],
  delar:{
    'biologi-ak7-fotosyntes-cellandning':{
      titel:'Fotosyntes och cellandning',
      forklaring:[
        'I [[fotosyntesen|fotosyntes]] bygger växten [[socker]] av [[koldioxid]] och vatten. Energin kommer från solljuset, och syre bildas. Det sker i [[kloroplasterna|kloroplast]]. Koldioxid + vatten → socker + syre.',
        'I [[cellandningen|cellandning]] bryts socker ner med hjälp av syre, så att cellen kan använda energin. Koldioxid och vatten bildas. Det sker i [[mitokondrierna|mitokondrie]] hos både växter och djur, dag och natt. Socker + syre → koldioxid + vatten. Att andas med lungor är något annat: då hämtar kroppen syret.',
        'I starkt ljus går fotosyntesen fortare än cellandningen. Då tar växten upp mer koldioxid än den släpper ut. I mörker pågår bara cellandningen.',
        '[[Atomerna|atom]] försvinner aldrig, de byter bara plats. Det syns i formeln 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Cellandningens formel är samma åt andra hållet. [[Energin|energi]] går däremot inte runt. Den kommer från solen och blir till slut värme.'
      ],
      exempel:{ titel:'Exempel: En snigel i salladslandet', steg:[
        'Salladen bygger socker av koldioxid och vatten. Solens energi lagras i sockret.',
        'Snigeln äter av bladet och får i sig sockret.',
        'I snigelns mitokondrier bryts sockret ner med hjälp av syre.',
        'Kolatomerna lämnar snigeln som koldioxid. En annan växt kan använda dem igen.',
        'Energin har snigeln använt för att krypa och växa. Den blir till slut värme och kan inte användas av växterna.'
      ] },
      ord:{
        'fotosyntes':'När växten bygger socker av koldioxid och vatten med energi från solljus. Syre bildas.',
        'cellandning':'När en cell bryter ner socker med hjälp av syre och kan använda energin.',
        'kloroplast':'Den gröna del i cellen där fotosyntesen sker.',
        'mitokondrie':'Den del i cellen där cellandningen sker.',
        'koldioxid':'En gas i luften, CO₂. Växter tar in den, och den bildas i cellandningen.',
        'socker':'Ett ämne som lagrar energi. Växter använder det också som byggmaterial.',
        'stärkelse':'Många sockerdelar som sitter ihop. Så lagrar växter socker.',
        'atom':'De små delar som alla ämnen är byggda av, till exempel kol (C) och syre (O).',
        'molekyl':'Atomer som sitter ihop, till exempel CO₂.',
        'energi':'Det som behövs för att något ska hända. Energi kan omvandlas men inte skapas.',
        'nedbrytare':'Levande varelser som bryter ner döda växter och djur, till exempel svampar och bakterier.',
        'organism':'Något som lever, till exempel en växt, ett djur eller en svamp.'
      },
      antal:8,
      spar:{ 1:F1, 2:F2, 3:F3 },
      skriv:{
        uppgift:'En krukväxt står i ett rum som är mörkt dygnet runt. Den får vatten. Förklara varför växten klarar sig en tid men inte hur länge som helst. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför fotosyntesen stannar.','Jag förklarar att cellandningen fortsätter.','Jag skriver vad som händer med sockret som växten har lagrat.','Jag har skrivit 6–8 meningar.'],
        exempel:'I ett mörkt rum saknas ljus, och därför …',
        modell:{
          1:'I rummet finns inget ljus. Då stannar fotosyntesen, och växten bygger inget nytt socker. Men cellerna lever och behöver energi. Därför fortsätter cellandningen dag och natt. Växten använder socker som den har lagrat. När lagret är slut får cellerna ingen energi. Då kan växten inte leva längre.',
          2:'Fotosyntesen behöver energi från ljus. I det mörka rummet stannar den, fast växten har både vatten och koldioxid. Växten bygger alltså inget nytt socker. Cellandningen behöver inget ljus, så den fortsätter i mitokondrierna hela tiden. Där bryts lagrat socker ner till koldioxid och vatten, och cellerna får energi. En växt med ett stort lager klarar sig längre än en med ett litet. Till slut är sockret förbrukat, och då får cellerna ingen energi.',
          3:'En växt behöver både kunna bygga socker och använda det. I mörkret stannar fotosyntesen, eftersom den behöver energi från ljus. Vatten räcker inte, för vatten är ett av ämnena som sockret byggs av men ger ingen energi. Cellandningen fortsätter däremot dygnet runt, för varje levande cell behöver energi. Växten lever därför på socker som den byggde när den stod i ljus. Kolatomerna i sockret lämnar växten som koldioxid, så växten förlorar lite material varje dag. När lagret är slut kan cellerna inte arbeta. Flyttas växten till ett fönster i tid kan den börja bygga socker igen.'
        }
      }
    },
    'biologi-ak7-ekosystemets-balans':{
      titel:'När något försvinner',
      forklaring:[
        'I ett [[ekosystem]] hänger arterna ihop i en [[näringsväv]]. Pilen går från den som blir äten till den som äter. När antalet av varje art håller sig ungefär lika från år till år är systemet i [[balans]].',
        'När en art försvinner eller blir färre kan förändringen gå flera steg. Den som arten åt kan bli fler. Den som åt arten får mindre mat. En [[nyckelart]] påverkar fler arter än andra.',
        'Människor flyttar ibland arter till nya platser. En del av dem gör ingen skada. En art som skadar naturen på den nya platsen kallas [[invasiv|invasiv art]]. [[Övergödning|övergödning]] kan också rubba balansen.',
        'Ett ekosystem med många arter klarar ofta förändringar bättre. Vi skriver ”kan”, för i naturen händer många saker samtidigt. Människor kan hjälpa till: skydda arter, [[återinföra]] arter som har försvunnit, stoppa invasiva arter tidigt och släppa ut mindre näring.'
      ],
      exempel:{ titel:'Exempel: Om större hackspetten försvinner', steg:[
        'Vad gör arten? Den hackar ut ett nytt bohål nästan varje vår.',
        'Vilka hänger ihop med den? Starar och andra småfåglar flyttar in i gamla hål. Skalbaggslarver i döda träd blir uppätna.',
        'Vad kan hända? Småfåglarna kan få ont om bohål. Larverna kan bli fler.',
        'Är det säkert? Nej, hål kan också bildas när en gren faller av, och andra fåglar äter larver.',
        'Vad kan människor göra? Lämna döda träd i skogen och sätta upp holkar.'
      ] },
      ord:{
        'ekosystem':'Allt levande på en plats och miljön de lever i.',
        'näringsväv':'Flera näringskedjor som hänger ihop. Visar vem som äter vem.',
        'balans':'När antalet av varje art håller sig ungefär lika från år till år.',
        'växtplankton':'Mycket små alger som svävar i vattnet och gör fotosyntes.',
        'djurplankton':'Mycket små djur som svävar i vattnet. Många äter växtplankton.',
        'rovfisk':'En fisk som äter andra fiskar, till exempel torsk och gädda.',
        'skarpsill':'En liten fisk som lever i stora stim och äter djurplankton.',
        'trådalger':'Tunna alger som ser ut som trådar och växer snabbt när det finns mycket näring.',
        'nyckelart':'En art som påverkar ekosystemet mycket mer än man kan tro av hur många de är.',
        'främmande art':'En art som människor har fört till ett nytt område.',
        'invasiv art':'En främmande art som skadar naturen på den nya platsen.',
        'övergödning':'När det kommer för mycket näring i vatten eller mark, så att några få arter växer för mycket.',
        'livsmiljö':'Platsen där en art lever och har det den behöver.',
        'återinföra':'Att föra tillbaka en art till en plats där den har funnits förut.'
      },
      antal:8,
      spar:{ 1:E1, 2:E2, 3:E3 },
      skriv:{
        uppgift:'Blomsterlupiner har börjat växa på en gammal äng. Förklara vad som kan hända med ängen och vad människor kan göra. Skriv 6–8 meningar.\n\nFakta: Lupinen kommer från Nordamerika och såldes förr som trädgårdsväxt. Sedan 2026 är det förbjudet att sälja och odla den. Den ökar mängden kväve i jorden. Ängsblommor trivs i mager jord. En del fjärilar har larver som bara kan äta vissa ängsblommor.',
        checklista:['Jag beskriver minst tre steg som hänger ihop.','Jag använder ordet ”kan” när något är osäkert.','Jag föreslår minst en sak som människor kan göra.','Jag har skrivit 6–8 meningar.'],
        exempel:'När lupinerna sprider sig får jorden mer kväve. Då kan …',
        modell:{
          1:'Lupinerna ger jorden mer kväve. Då kan höga växter växa snabbt. De skuggar ängsblommorna, som kan bli färre. Fjärilar som behöver blommorna kan då försvinna från ängen. Människor kan slå lupinerna innan de får frön. De måste göra det flera år i rad.',
          2:'Blomsterlupinen är en invasiv art i Sverige. Den ökar mängden kväve i jorden, och då passar ängen inte lika bra för växter som trivs i mager jord. Höga växter kan ta över och skugga ängsblommorna. Om blommorna blir färre får vissa fjärilslarver ingen mat. Då kan också fjärilarna försvinna, trots att de aldrig har haft med lupinen att göra. Markägaren kan slå ängen innan lupinerna får frön och samla växterna i slutna säckar som lämnas till förbränning. Är plantorna få går det också att gräva upp dem.',
          3:'En enda ny växt kan påverka en hel äng, även om den inte äter något. Lupinen ökar mängden kväve i jorden, och det ändrar villkoren för alla andra växter. Höga arter kan växa snabbare och ta ljuset från låga ängsblommor. När blommorna försvinner kan fjärilar vars larver bara äter vissa arter också försvinna, och fåglar som äter larver kan få mindre mat. Hur snabbt det går beror på hur många lupinerna är och hur ängen sköts. Det bästa är att börja tidigt, medan plantorna är få, och gräva upp dem eller slå dem innan de får frön. Växterna bör samlas i slutna säckar och lämnas till förbränning, för annars kan de spridas vidare och näringen stannar kvar. Eftersom frön kan ligga kvar i jorden behöver man komma tillbaka flera år.'
        }
      }
    }
  } });
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 7: Systematiska undersökningar och granskning av information. */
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

/* ---------- Titta i mikroskop ---------- */
/* Mikroskopet från sidan. A okular, B objektiv, C objektbord, D grovinställning, E fininställning. */
const MIK = (() => { const s = (t, tx, ty, x1, x2, y) => `<text x="${tx}" y="${ty}" text-anchor="middle" font-weight="700">${t}</text><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="currentColor" stroke-width="1.3"/>`, st = 'stroke="currentColor" stroke-width="2"', f = `style="fill:var(--n-terracotta-soft);fill-opacity:.35" ${st}`;
  return { figure:`<svg viewBox="0 0 300 232" role="img" aria-label="Ett mikroskop från sidan med fem bokstäver. A pekar på röret högst upp som man tittar i. B pekar på en kort linsdel som sitter strax ovanför ett glas. C pekar på den platta skivan där glaset ligger. D pekar på en stor skruv på sidan och E på en liten skruv under den. Under skivan sitter en lampa."><path d="M138 44 H176 Q212 44 212 82 V206 H192 V84 Q192 66 174 66 H138 Z" ${f}/><rect x="76" y="206" width="156" height="16" rx="5" ${f}/><rect x="106" y="34" width="32" height="62" fill="none" ${st}/><rect x="111" y="12" width="22" height="22" fill="none" ${st}/><path d="M98 96 H146 L138 110 H106 Z" fill="none" ${st}/><rect x="114" y="110" width="16" height="26" fill="none" ${st}/><path d="M138 110 L146 98 L160 108 L151 121 Z" fill="none" ${st}/><rect x="78" y="150" width="114" height="8" ${f}/><rect x="94" y="145" width="56" height="5" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="106" y="184" width="32" height="22" rx="4" fill="none" ${st}/><path d="M115 180 V166 M122 180 V166 M129 180 V166" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3"/><circle cx="202" cy="140" r="15" fill="none" ${st}/><circle cx="202" cy="178" r="8" fill="none" ${st}/>${s('A', 24, 27, 34, 111, 22)}${s('B', 24, 129, 34, 114, 124)}${s('C', 24, 159, 34, 78, 154)}${s('D', 272, 145, 217, 261, 140)}${s('E', 272, 183, 210, 261, 178)}</svg>` }; })();
/* Synfältet med en genomskinlig linjal: 60 enheter = 1 mm. Djuret är 90 enheter = 1,5 mm. */
const FALT = (() => { let m = ''; for (let i = 0; i <= 6; i++) { const x = 60 + i * 30, h = i % 2 ? 7 : 14; m += `<line x1="${x}" y1="104" x2="${x}" y2="${104 - h}" stroke="currentColor" stroke-width="1.5"/>`; if (i === 1 || i === 3 || i === 5) continue; if (i > 0 && i < 6) m += `<text x="${x}" y="121" text-anchor="middle">${i / 2}</text>`; }
  return { figure:`<svg viewBox="0 0 300 208" role="img" aria-label="Det runda synfältet i ett mikroskop. En genomskinlig linjal går tvärs över från vänster kant, 0 millimeter, till höger kant, 3 millimeter. Det finns ett streck för varje halv millimeter. En oval vattenloppa ligger mellan det andra strecket och det femte strecket, räknat från kanten med 0."><circle cx="150" cy="104" r="90" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="60" y1="104" x2="240" y2="104" stroke="currentColor" stroke-width="1.5"/>${m}<text x="48" y="109" text-anchor="middle">0</text><text x="252" y="109" text-anchor="middle">3</text><text x="150" y="146" text-anchor="middle">mm</text><line x1="90" y1="62" x2="90" y2="96" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3"/><line x1="180" y1="62" x2="180" y2="90" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3"/><ellipse cx="135" cy="62" rx="45" ry="20" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><circle cx="104" cy="58" r="4" fill="currentColor"/></svg>` }; })();

const M1 = [
  T('En klass ska titta på en liten bit av en fjäder. Vilken bokstav visar platsen där man lägger glaset med fjädern?', 'C', [],
    [['A','Där tittar man. Var ligger det man tittar på?'],['B','Den delen förstorar. Vad finns under den?'],['D','Det är en skruv som gör bilden skarp. Var ligger glaset?'],['E','Det är en skruv som gör bilden skarp. Var ligger glaset?']],
    ['Vad måste sitta mellan lampan och linserna?','Leta efter en platt yta.'],
    'C är objektbordet. Där ligger objektglaset med preparatet, mitt under objektivet.', 'Vilken av bokstäverna A till E visar en platt yta?', { ...MIK, instr:'Skriv bokstaven.' }),
  N('Ett okular förstorar 8 gånger och ett objektiv förstorar 10 gånger. Hur många gånger förstorar de tillsammans?', 80,
    [[18,'Du har lagt ihop talen. Objektivet förstorar 10 gånger, och okularet förstorar den bilden igen. Hur räknar man då?'],[10,'Det är bara objektivet. Vad gör okularet med bilden?'],[8,'Det är bara okularet. Vad gör objektivet med bilden?']],
    ['Ska man lägga ihop eller multiplicera?','Förstoring = okular · objektiv.'],
    'Förstoring = okular · objektiv = 8 · 10 = 80 gånger.'),
  V('Maja börjar med det största objektivet. Allt är suddigt, och Maja vet inte om preparatet ligger rätt. Vad bör Maja göra först?', 'Byta till det minsta objektivet',
    [['Vrida grovinställningen så långt det går','Det största objektivet är nära glaset. Vad kan hända då?'],['Byta till ett okular som förstorar mer','Visar en större förstoring mer eller mindre av preparatet?']],
    ['Med vilket objektiv ser man störst del av preparatet?','Tänk på i vilken ordning man brukar använda objektiven.'],
    'Med det minsta objektivet ser man störst del av preparatet, och det är längre avstånd till glaset. Då går det fortare att hitta rätt.'),
  V('Elias lägger en tjock gurkskiva under mikroskopet. Bilden blir nästan svart, fast lampan lyser. Varför?', 'Ljuset kommer inte igenom.',
    [['Gurkan saknar celler.','Gurkan är en del av en växt. Vad är växter byggda av?'],['Förstoringen är för liten.','Skulle bilden bli ljusare av att förstoras mer?']],
    ['Vilken väg går ljuset från lampan till ögat?','Jämför med att hålla en bok och ett silkespapper mot en lampa.'],
    'Ljuset måste gå genom preparatet för att nå ögat. Därför ska preparatet vara mycket tunt.'),
  V('Hiba ser celler med raka kanter. Mellan dem ligger helt runda ringar med tjock svart kant. Ringarna är olika stora och flyttar sig när Hiba trycker försiktigt på täckglaset. Vad är de?', 'Luftbubblor',
    [['Cellkärnor','Var brukar kärnan ligga: inne i cellen eller mellan cellerna?'],['Kloroplaster','Vilken färg har kloroplaster, och var finns de?']],
    ['Vad kan fastna under täckglaset?','Titta på formen, kanten och platsen. Passar det med en del av en cell?'],
    'Luft under täckglaset blir runda bubblor med mörk kant. De förväxlas ofta med celler.'),
  O('Preparatet är klart. Ordna stegen.', ['Vrid på grovinställningen tills något syns.','Rita det du ser.','Gör bilden skarp med fininställningen.','Lägg glaset på objektbordet med det minsta objektivet framme.'], 'DACB',
    ['Vad måste vara på plats innan du kan ställa in bilden?','Den stora skruven flyttar mycket och den lilla flyttar lite. Vilken är bra att börja med?'],
    'Glaset läggs på plats (D). Grovinställningen tar fram bilden (A) och fininställningen gör den skarp (C). Sedan kan du rita (B).', 'Vad gör man först, och vad kan man göra först när bilden är skarp?'),
  V('Ett äldre mikroskop har en spegel i stället för en lampa. Spegeln skickar ljus genom preparatet till ögat. Vart ska man rikta den?', 'Mot en ljus vägg i rummet',
    [['Mot solen, för den är starkast','Vart tar solljuset vägen efter linserna? Vad händer med ögat?'],['Mot ett fönster där solen speglas','En solreflex är också mycket stark. Vad händer med ögat?']],
    ['Vad finns i andra änden av mikroskopet?','Linserna samlar ljuset. Hur starkt får det vara?'],
    'Solljus kan skada ögat för alltid, och linserna gör ljuset ännu starkare. Rikta aldrig ett mikroskop mot solen eller mot en solreflex.'),
  N('Figuren visar synfältet, alltså den runda bilden man ser. Tvärs över ligger en genomskinlig linjal. Hur många millimeter lång är vattenloppan?', 1.5,
    [[3,'Så brett är hela synfältet. Var börjar och slutar vattenloppan?'],[2,'Det är nära högerkanten av vattenloppan. Var börjar den?'],[0.5,'Där börjar vattenloppan. Var slutar den?'],[1,'Räkna de halva millimetrarna mellan de streckade linjerna. Hur många är de?'],[15,'Glömde du decimalkommat? Hur bred är hela bilden?']],
    ['Vid vilka streck börjar och slutar vattenloppan?','Varje litet steg på linjalen är en halv millimeter. Räkna stegen mellan de streckade linjerna.'],
    'Vattenloppan börjar vid 0,5 mm och slutar vid 2 mm. 2 − 0,5 = 1,5 mm.', FALT),
  V('Liam tittar på en bit löv och ser avlånga celler. Inga cellkärnor syns. Vad ska Liam rita?', 'Bara det som syns i mikroskopet',
    [['Celler som de ser ut i läroboken','Är läroboken och Liams preparat samma sak?'],['Det som syns och kärnor där de borde vara','Vad visar teckningen om Liam ritar något som inte syntes?']],
    ['Vad är meningen med teckningen?','Tänk dig att någon annan ska använda teckningen för att veta vad Liam såg.'],
    'Teckningen är ett resultat. Den ska visa vad som syntes, inte vad man tror borde finnas. Liam kan skriva bredvid att inga kärnor syntes.')
];
const M2 = [
  N('Ett mikroskop är inställt på 240 gångers förstoring. Okularet förstorar 12 gånger. Hur många gånger förstorar objektivet?', 20,
    [[228,'Du har räknat 240 − 12. Hur hänger okular, objektiv och förstoring ihop?'],[2880,'Du har multiplicerat. Vilket tal i formeln är det som saknas?'],[252,'Du har räknat 240 + 12. Hur hänger okular, objektiv och förstoring ihop?']],
    ['Vilken del av formeln är okänd?','12 · ? = 240.'],
    'Förstoring = okular · objektiv. 12 · objektiv = 240, så objektivet är 240 : 12 = 20 gånger.'),
  V('Tabellen visar tre mikroskop. Vilket är inställt på störst förstoring?', 'Mikroskop B',
    [['Mikroskop A','Det har det starkaste okularet. Men vad blir okular · objektiv?'],['Mikroskop C','Räkna ut förstoringen för alla tre. Vilket tal är störst?']],
    ['Räcker det att titta på okularet?','Räkna okular · objektiv för varje rad.'],
    'A: 20 · 10 = 200. B: 8 · 40 = 320. C: 12 · 20 = 240. Mikroskop B förstorar mest.',
    TABELL('Tre mikroskop', ['Mikroskop','Okular','Objektiv'], [['A','20','10'],['B','8','40'],['C','12','20']])),
  N('Synfältet är 1,8 mm brett. Sex lika långa celler ligger på rad och når precis från kant till kant. Hur många millimeter lång är en cell?', 0.3,
    [[10.8,'Du har multiplicerat. Kan en cell vara längre än hela synfältet?'],[3.3,'Du har delat 6 med 1,8. Vad är det som ska delas upp?'],[3,'Siffran stämmer nästan. Var ska decimalkommat stå om hela synfältet är 1,8 mm?']],
    ['Hur mycket plats har alla sex cellerna tillsammans?','Dela bredden på synfältet med antalet celler.'],
    '1,8 : 6 = 0,3. En cell är 0,3 mm lång.'),
  N('En cell är 0,06 mm bred. 1 mm = 1 000 mikrometer. Hur många mikrometer bred är cellen?', 60,
    [[6,'Kontrollera antalet nollor. Vad är 0,06 · 1 000?'],[600,'Kontrollera antalet nollor. Vad är 0,06 · 1 000?'],[0.00006,'Du har delat med 1 000. Ska talet bli större eller mindre när enheten är mindre?']],
    ['Ska du multiplicera eller dela?','En hel millimeter är 1 000 mikrometer. Hur många är 0,06 av den?'],
    '0,06 · 1 000 = 60. Cellen är 60 mikrometer bred.'),
  V('Sara lägger en genomskinlig bit plast med ett litet tryckt p under mikroskopet. När Sara tittar i okularet ser bokstaven ut som ett d. Vad är förklaringen?', 'Linserna vänder på bilden.',
    [['Täckglaset ligger åt fel håll.','Täckglaset är platt och lika på båda sidor. Vad mer passerar ljuset?'],['Förstoringen är för stor.','Skulle en bokstav bli en annan av att bli större?']],
    ['Vad händer med ett p om du vrider papperet ett halvt varv?','Tänk på ljusets väg. Vilka delar kan böja ljuset?'],
    'I många mikroskop vänder linserna bilden upp och ner och höger blir vänster. Därför blir ett p ett d. Flyttar man glaset åt vänster går bilden åt höger.'),
  V('Omar ser en hel vattenloppa i bilden. Sedan byter Omar till ett objektiv som förstorar mer. Nu syns bara ett öga och lite av kroppen. Vad har hänt?', 'Synfältet visar en mindre del.',
    [['Vattenloppan har krympt av ljuset.','Ögat ser större ut än förut. Passar det med att djuret har krympt?'],['Preparatet har hamnat för långt bort.','Bilden är skarp. Vad ändras när förstoringen ökar?']],
    ['Ser ögat större eller mindre ut än förut?','Tänk på när man zoomar in på en karta. Vad händer med det som låg vid kanten?'],
    'När förstoringen ökar ser man en mindre del av preparatet, men den delen ser större ut. Därför är det bra att först hitta rätt plats med det minsta objektivet.'),
  V('Noah ser en svart prick mitt i bilden. Pricken står still när Noah flyttar glaset. Men när Noah vrider på okularet följer pricken med runt. Var sitter smutsen?', 'På okularet',
    [['På täckglaset','Vad hade hänt med pricken när Noah flyttade glaset?'],['På objektivet','Vad var det Noah vred på när pricken rörde sig?']],
    ['Vilken del rörde sig samtidigt som pricken?','Gå igenom delarna en i taget: Rör sig pricken när den delen rör sig?'],
    'Pricken följer med okularet och inget annat. Alltså sitter smutsen där. Den tas bort med ett mjukt linspapper.'),
  V('Under Amiras teckning står det: ”Blad från vattenpest, 14 oktober”. Linjerna är tunna, och cellvägg och kloroplast har fått namn. Vad saknas för att andra ska förstå storleken?', 'Hur stor förstoringen var',
    [['Hur stort papperet är','Säger papperet något om cellerna i mikroskopet?'],['Hur lång tid det tog att rita','Hjälper tiden någon att förstå hur små cellerna är?']],
    ['Hur kan man veta om det är en bit av en cell eller tusen celler?','Vad ställde Amira in på mikroskopet?'],
    'Förstoringen ska alltid stå vid teckningen, till exempel ”200 gånger”. Annars vet ingen hur små cellerna är.'),
  V('Klassen tittar på ett blad från vattenpest. De ser gröna korn i cellerna men inga mitokondrier. Vad är den bästa förklaringen?', 'De är för små för att synas tydligt.',
    [['De finns bara i celler hos djur.','Växter behöver också energi. Vad gör deras celler på natten?'],['De har omvandlats till kloroplaster.','Mitokondrier och kloroplaster är olika delar. Vad skiljer dem åt i storlek?']],
    ['Betyder ”syns inte” samma sak som ”finns inte”?','Jämför hur stora cellens delar är. Skolans mikroskop visar bara det som är tillräckligt stort.'],
    'Växtceller har mitokondrier, men de är så små att de inte syns tydligt i ett skolmikroskop. Kloroplasterna är större och gröna, så de syns.')
];
const M3 = [
  N('Sara har ritat en cell som är 45 mm lång på papperet. I verkligheten är cellen 0,15 mm lång. Hur många gånger så stor är teckningen?', 300,
    [[6.75,'Du har multiplicerat. Hur tar man reda på hur många gånger 0,15 ryms i 45?'],[30,'Kontrollera decimalerna. Vad är 0,15 · 30?'],[3,'Kontrollera decimalerna. Vad är 0,15 · 3?']],
    ['Hur många verkliga celler på rad blir lika långt som teckningen?','Dela teckningens längd med cellens verkliga längd.'],
    '45 : 0,15 = 300. Teckningen är 300 gånger så stor som cellen. Det talet behöver inte vara samma som mikroskopets förstoring.'),
  N('Vid 50 gångers förstoring är synfältet 4 mm brett. När förstoringen blir dubbelt så stor blir synfältet hälften så brett. Hur många millimeter brett är det vid 200 gånger?', 1,
    [[16,'Då har synfältet blivit bredare. Ser man mer eller mindre av preparatet när förstoringen ökar?'],[2,'Så brett är det vid 100 gånger. Hur blir det vid 200?'],[0.5,'Då har du halverat tre gånger. Hur många gånger fördubblas 50 till 200?']],
    ['Hur många gånger måste du fördubbla 50 för att komma till 200?','Gör en tabell med förstoringen 50, 100 och 200 och fyll i bredden.'],
    '50 → 100 → 200 är två fördubblingar. 4 → 2 → 1. Synfältet är 1 mm brett.'),
  V('Två grupper ska ta reda på hur långa cellerna i samma blad är. Grupp A mäter 1 cell. Grupp B mäter 20 celler på rad och delar längden med 20. Vilken grupps svar är säkrast?', 'B, för ett litet mätfel delas på 20',
    [['A, för en cell är enklare att mäta rätt','Hur mycket betyder ett litet fel när det man mäter är så kort?'],['Lika säkra, för det är samma blad','Bladet är detsamma. Vad är olika i hur de mäter?']],
    ['Vad händer om linjalen läses av lite fel?','Tänk dig att båda grupperna mäter 0,1 mm fel. Hur stort blir felet för en cell?'],
    'Ett fel på 0,1 mm blir stort om man mäter en enda cell. Mäter man 20 celler delas felet på 20. Dessutom kan just den cell som grupp A valde vara ovanligt lång eller kort.'),
  V('Noah vill räkna hur många celler det finns tvärs över ett smalt blad från en vattenväxt. Vilken förstoring ska Noah välja?', 'Den minsta där cellerna syns tydligt',
    [['Den största, för då syns allting bäst','Får hela bladets bredd plats i synfältet då?'],['Vilken som helst, för antalet är lika','Vad händer om bara en del av bladet syns, eller om cellerna inte går att skilja åt?']],
    ['Vad måste synas samtidigt för att Noah ska kunna räkna?','Förstoringen måste vara stor nog och samtidigt inte för stor. Pröva alternativen mot båda kraven.'],
    'Noah behöver se hela bredden och ändå kunna skilja cellerna åt. En större förstoring än så visar bara en bit av bladet. Störst är inte alltid bäst.'),
  V('En klass tittar på en droppe vatten från en damm. Ingenting rör sig. Klassen skriver: ”Det finns inga smådjur i dammen.” Varför är slutsatsen osäker?', 'De har bara undersökt en droppe.',
    [['Smådjur syns inte i ett mikroskop.','Vattenloppor och toffeldjur syns bra. Vad mer kan vara skälet?'],['Dammar har alltid många smådjur.','Vet vi det om just den här dammen? Vad behöver klassen göra?']],
    ['Hur stor del av dammen har klassen sett?','Skilj på det klassen såg i droppen och det klassen påstår om dammen.'],
    'En droppe är en mycket liten del av dammen. Klassen kan säga att de inte såg några smådjur i droppen. För att säga något om dammen behövs många droppar från olika ställen.'),
  V('Tre elever har ritat samma preparat från vattenpest. Vilken teckning går bäst att använda som resultat?', 'Teckning 2',
    [['Teckning 1','Kan man se mitokondrier tydligt i skolans mikroskop? Vad säger det om teckningen?'],['Teckning 3','Går det att veta hur små cellerna är?']],
    ['Vad ska en teckning från mikroskopet visa, och vad ska stå bredvid?','Pröva varje teckning med två frågor: Är bara det som syntes med? Finns förstoringen?'],
    'Teckning 2 visar det som syntes och har förstoringen. I teckning 1 finns delar som inte syns tydligt i ett skolmikroskop. I teckning 3 saknas förstoringen.',
    RADER('Cellvägg, kloroplaster, mitokondrier och DNA är ritade. Förstoring 400 gånger.','Fyra celler med cellvägg och kloroplaster är ritade med tunna linjer. Förstoring 400 gånger.','Många celler med cellvägg och kloroplaster är ritade och skuggade. Bredvid står ”stor förstoring”.')),
  N('En cell i ett blad är 0,1 mm lång. En kloroplast är ungefär 5 mikrometer lång. 1 mm = 1 000 mikrometer. Hur många kloroplaster får plats på rad längs cellen?', 20,
    [[0.02,'Talen har olika enheter. Hur många mikrometer är 0,1 mm?'],[200,'Kontrollera omvandlingen. Är 0,1 mm verkligen 1 000 mikrometer?'],[500,'Du har multiplicerat. Hur tar man reda på hur många som får plats?'],[2,'Kontrollera omvandlingen. Hur många mikrometer är 0,1 mm?']],
    ['Vilken enhet ska du räkna i?','Gör först om 0,1 mm till mikrometer.'],
    '0,1 mm = 100 mikrometer. 100 : 5 = 20 kloroplaster.'),
  V('Läraren droppar färg på ett preparat. Efteråt syns cellkärnorna. Klassen vill visa att det är färgen som gör skillnaden och inte något annat. Vad ska de jämföra med?', 'En likadan bit utan färg',
    [['En annan växt med samma färg','Då är det två olika växter. Vet man då att det är färgen som spelar roll?'],['Samma bit med större objektiv','Då ändras förstoringen. Vad är det klassen vill pröva?']],
    ['Vad är det enda som ska vara olika?','Håll allt lika: växten, tjockleken och förstoringen. Vad är kvar att ändra?'],
    'Med en likadan bit utan färg är färgen det enda som skiljer. Syns kärnorna bara i den färgade biten är det färgen som gör dem synliga.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 2,
    [[1,'Kan man ställa in skärpan på fel sak, till exempel på smuts?'],[3,'Tänk på en tunn och en tjock skiva. Genom vilken kommer mest ljus?'],[4,'Mitokondrierna syns ofta inte. Ska de vara med i teckningen?']],
    ['Vad händer med synfältet när man byter objektiv?','Pröva varje mening på ett preparat med en vattenloppa.'],
    'Mening 2 stämmer inte. En större förstoring visar en mindre del av preparatet, men den delen ser större ut.',
    { ...RADER('En skarp bild kan visa fel sak, till exempel en luftbubbla.','Ju större förstoring, desto större del av preparatet syns.','Ett tunt preparat släpper igenom mer ljus än ett tjockt.','En bra teckning kan sakna delar som cellen har i verkligheten.'), instr:'Skriv meningens nummer.' })
];

const MD = 'biologi-ak7-mikroskopet';
omrade({ arskurs:'7', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:MD, spar:1, uppgift:M1[1] },
    { del:MD, spar:1, uppgift:M1[3] },
    { del:MD, spar:2, uppgift:M2[0] },
    { del:MD, spar:2, uppgift:M2[5] },
    { del:MD, spar:3, uppgift:M3[4] },
    { del:MD, spar:3, uppgift:M3[6] }
  ],
  delar:{
    'biologi-ak7-mikroskopet':{
      titel:'Titta i mikroskop',
      forklaring:[
        'Ett mikroskop förstorar med två linser: [[okularet|okular]] som du tittar i och [[objektivet|objektiv]] som sitter nära glaset. [[Förstoringen|förstoring]] är okular · objektiv.',
        'Ljuset från lampan går genom [[preparatet|preparat]] och upp till ögat. Därför måste preparatet vara tunt. Rikta aldrig ett mikroskop mot solen, för ögat kan skadas.',
        'Lägg glaset på [[objektbordet|objektbord]] och börja med det minsta objektivet. Då ser du störst del av preparatet. Vrid på [[grovinställningen|grovinställning]] tills något syns och gör bilden skarp med [[fininställningen|fininställning]]. Med större objektiv använder du bara fininställningen, för de är nära glaset.',
        'Rita bara det du ser, med tunna linjer, och skriv förstoringen. Vet du hur brett [[synfältet|synfält]] är kan du räkna ut hur stort något är på riktigt. Små saker mäts i [[mikrometer]]: 1 mm = 1 000 mikrometer. Ju mer du förstorar, desto mindre del av preparatet syns.'
      ],
      exempel:{ titel:'Exempel: Hur lång är en cell i vattenpest?', steg:[
        'Synfältet är 0,6 mm brett.',
        'Räkna cellerna på en rad från kant till kant: 12 celler.',
        'Dela bredden med antalet: 0,6 : 12 = 0,05 mm.',
        'Gör om till mikrometer: 0,05 · 1 000 = 50 mikrometer.',
        'Är svaret rimligt? Ja, många växtceller är mellan 10 och 100 mikrometer.'
      ] },
      ord:{
        'okular':'Linsen högst upp, som du tittar i.',
        'objektiv':'Linsen nära glaset. Det finns flera som förstorar olika mycket.',
        'förstoring':'Hur många gånger så stort något ser ut. Räknas ut med okular · objektiv.',
        'objektbord':'Den platta delen där glaset med preparatet ligger.',
        'objektglas':'Det avlånga glaset som preparatet ligger på.',
        'täckglas':'Det lilla, tunna glaset som läggs ovanpå preparatet.',
        'preparat':'Det man tittar på, till exempel en bit av ett blad i en droppe vatten.',
        'grovinställning':'Den stora skruven. Den flyttar mycket och används med det minsta objektivet.',
        'fininställning':'Den lilla skruven. Den flyttar lite och gör bilden skarp.',
        'synfält':'Den runda bilden som du ser i mikroskopet.',
        'mikrometer':'En tusendels millimeter.',
        'vattenpest':'En växt som lever under vatten och har mycket tunna blad.',
        'vattenloppa':'Ett litet kräftdjur, någon millimeter långt, som lever i sjöar och dammar.',
        'kloroplast':'En grön del i växtceller där fotosyntesen sker.',
        'mitokondrie':'En mycket liten del i cellen där energin i socker görs användbar.'
      },
      antal:8,
      spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{
        uppgift:'Omar har ritat celler från vattenpest. Förklara för Omar vad som är bra och vad som behöver ändras för att teckningen ska gå att använda som resultat. Skriv 6–8 meningar.\n\nSå ser teckningen ut: Omar har ritat fem celler med cellvägg och gröna kloroplaster, som syntes tydligt. Omar har också ritat mitokondrier, fast de inte syntes. Cellerna är skuggade med breda streck. Bredvid står det ”vattenpest, stor förstoring”. Okularet var 10 och objektivet 20.',
        checklista:['Jag skriver minst en sak som är bra.','Jag förklarar varför mitokondrierna inte ska vara med.','Jag räknar ut förstoringen som ska stå vid teckningen.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det är bra att du har ritat cellväggen, för den syntes tydligt. Däremot …',
        modell:{
          1:'Det är bra att du har ritat cellväggar och kloroplaster. De syntes i mikroskopet. Du ska ta bort mitokondrierna, för de syntes inte. Rita med tunna linjer i stället för att skugga. Du ska också skriva förstoringen. Den är 10 · 20 = 200 gånger.',
          2:'Du har ritat fem celler med cellväggar och kloroplaster, och det är bra eftersom de syntes tydligt. Du har också skrivit vilken växt det är. Mitokondrierna ska du ta bort. De finns i cellerna, men du såg dem inte, och teckningen ska visa vad du såg. Använd tunna linjer utan skuggor, så syns formen bättre. ”Stor förstoring” säger inte hur stor den var. Skriv i stället 200 gånger, för 10 · 20 = 200.',
          3:'Teckningen har en bra början, för den visar flera celler och vilken växt de kommer från. Cellväggar och kloroplaster ska vara med, eftersom du såg dem tydligt. Mitokondrierna vet du om från läroboken, men de syntes inte i ditt preparat. Om de är med tror den som läser att de gick att se med ditt mikroskop. Skuggorna kan också lura läsaren, för breda streck kan se ut som delar av cellen. Byt därför till tunna linjer. Skriv ”200 gånger” i stället för ”stor förstoring”, eftersom 10 · 20 = 200. Då kan någon annan ställa in samma förstoring och jämföra med din teckning.'
        }
      }
    }
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
