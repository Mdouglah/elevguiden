/* ==========================================================
   ELEVGUIDEN – BIOLOGI ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: natur-och-miljo === */
/* Biologi åk 6: Natur och miljö. */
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

/* ---------- Del 1: Biologisk mångfald ---------- */
const VATTEN = STAPLAR('Sorters smådjur i håven', 'sorter', 16, 2, [['damm',16],['dike',10],['fontän',2]]);
const ANG = TEXT('Ängen som måste slås',
  'Utanför en by ligger en gammal äng. Varje år i slutet av sommaren kommer byborna dit med liar och räfsor. De slår gräset och blommorna och kör bort höet.',
  'Det låter konstigt att klippa ner blommor för att hjälpa dem. Men då har de flesta redan släppt sina frön. När höet körs bort följer mycket näring med. Jorden blir mager, alltså får lite näring, och då kan inte några få höga växter ta all plats. I gamla ängar kan det finnas nästan 50 sorters växter på en enda kvadratmeter.',
  'För några år sedan slutade byborna att slå en del av ängen. Där står nu högt gräs, nässlor och små björkar. Blommorna i skuggan har blivit få, och fjärilarna som behövde dem syns sällan.',
  'I år ska byborna börja slå den delen igen. De hoppas att blommorna kommer tillbaka.');

const M1 = [
  V('Omar letar bland snäckorna på en mur. Alla är av arten parksnäcka. En del skal är gula och andra är bruna. Några har mörka ränder. Vilken sorts mångfald ser Omar?', 'Variation inom en art',
    [['Många olika arter','Titta på namnet. Hur många arter hör snäckorna till?'],['Många olika naturtyper','Alla snäckor sitter på samma mur. Hur många slags platser är det?']],
    ['Är snäckorna olika arter eller samma art?','Mångfald kan finnas på tre sätt: i en art, mellan arter och mellan platser. Pröva ett sätt i taget.'],
    'Alla är parksnäckor, alltså samma art. Men de ser olika ut. Det är variation inom en art.'),
  V('Hiba står i ett utsiktstorn. Vilken utsikt visar flest naturtyper?', 'En sjö, en mosse, en barrskog och en sandstrand',
    [['En barrskog med gran, tall, en och mossa på marken','Här räknas flera arter upp. Hur många slags platser är det?'],['En sjö med gäddor, abborrar, svanar och näckrosor','Alla de här lever på samma slags plats. Hur många naturtyper är det?']],
    ['Vad är skillnaden mellan en art och en naturtyp?','En naturtyp är ett slags plats. Räkna platserna i varje utsikt, inte växterna och djuren.'],
    'Sjö, mosse, barrskog och sandstrand är fyra naturtyper. De andra utsikterna har flera arter, men bara en naturtyp.'),
  N('En klass har letat smådjur med håv tillsammans med läraren. Hur många fler sorter hittade de i dammen än i diket?', 6,
    [[14,'Det är skillnaden mellan dammen och en annan stapel. Vilken stapel hör till diket?'],[26,'Du har lagt ihop dammen och diket. Hur får man reda på hur många fler?'],[16,'Det är alla sorter i dammen. Hur många sorter fanns i diket?']],
    ['Vilka två staplar ska du jämföra?','Läs av de två staplarna och räkna ut skillnaden.'],
    '16 − 10 = 6. De hittade 6 fler sorter i dammen än i diket.', VATTEN),
  T('En humla letar mat i en blomma. Sedan flyger den till nästa och har pollen på sig. Tack vare det kan växten få frön. Vad kallas det som humlan hjälper till med?', 'pollinering', ['pollineringen','pollinera','pollinerar','att pollinera'],
    [['pollen','Det är det gula pulvret som humlan har på sig. Vad kallas det när pulvret flyttas?'],['nektar','Nektar är det söta som humlan äter. Vad kallas det när pollen flyttas mellan blommor?']],
    ['Vad är det humlan flyttar mellan blommorna?','Ordet liknar namnet på det gula pulvret i blomman.'],
    'När pollen flyttas mellan blommor kallas det pollinering. Sedan kan växten få frukter och frön.', 'Vad kallas det när pollen flyttas från en blomma till en annan?'),
  V('En ek i en park har dött. Den står säkert, långt från gångvägen. Kommunen låter den stå kvar. Varför är det bra för mångfalden?', 'Insekter och svampar kan leva i den.',
    [['Den fortsätter att göra ekollon.','Eken är död. Kan ett dött träd få nya frukter?'],['Den ger de andra träden mer ljus.','En stam som står kvar ger inget ljus. Vem kan använda den döda veden?']],
    ['Vem kan bo i eller äta av gammal ved?','Tänk på små varelser som kryper in i sprickor eller växer på bark.'],
    'Tusentals arter i Sverige behöver död ved, till exempel skalbaggar, mossor och svampar. Den döda eken är deras livsmiljö.'),
  O('Uttern var på väg att försvinna från Sverige. Sedan vände det. Ordna det som hände.', ['Uttrarna får fler ungar som överlever.','Människor förbjuder farliga gifter.','Fiskarna som uttern äter får mindre gift i sig.'], 'BCA',
    ['Vad måste människor göra först?','Giftet finns i vattnet och sedan i fisken. Följ vägen fram till uttern.'],
    'Först förbjuds gifterna (B). Sedan blir det mindre gift i fisken (C). Då mår uttrarna bättre och fler ungar överlever (A). I dag är uttern mycket vanligare igen.', 'Vad är orsaken, och vad är det som händer sist?'),
  V('En liten damm fylls igen för att bli parkeringsplats. Där brukade grodor lägga sina ägg. Vad händer för grodorna?', 'De förlorar sin livsmiljö.',
    [['De lägger sina ägg på land i stället.','Grodors ägg måste ligga i vatten. Vad finns inte kvar?'],['De blir en ny art som klarar sig på land.','En art ändras inte på några år. Vad har grodorna blivit av med?']],
    ['Vad behöver grodor när de ska få ungar?','Jämför platsen före och efter bygget.'],
    'Grodorna behöver vatten för sina ägg. När dammen är borta har de förlorat sin livsmiljö. Man kan hjälpa dem genom att gräva en ny damm i närheten.'),
  V('Signalkräftan kommer från Nordamerika. Människor satte ut den i svenska sjöar. Den sprider en sjukdom som den svenska flodkräftan dör av. Vad kallas signalkräftan i Sverige?', 'En invasiv art',
    [['En rödlistad art','Rödlistan visar arter som riskerar att försvinna. Vilken av de två kräftorna är det?'],['En pollinerande art','Pollinerare flyttar pollen mellan blommor. Vad gör signalkräftan?']],
    ['Hur kom signalkräftan till Sverige, och vad gör den med andra arter?','Pröva orden ett i taget: Vad betyder det, och stämmer det på signalkräftan?'],
    'Signalkräftan har förts hit av människor och skadar en art som fanns här förut. Då kallas den invasiv. Därför är det förbjudet att sätta ut den.'),
  V('I vilken trädgård är mångfalden av växter störst?', 'Trädgård 2',
    [['Trädgård 1','Där finns flest plantor. Men hur många sorter är det?'],['Trädgård 3','Hur många sorter finns där? Jämför med de andra raderna.']],
    ['Ska du räkna plantor eller sorter?','Titta i kolumnen med sorter.'],
    'Trädgård 2 har 15 sorter. Trädgård 1 har många fler plantor, men de är av bara 3 sorter. Mångfald betyder många olika.',
    TABELL('Växter i tre trädgårdar', ['Trädgård','Plantor','Sorter'], [['Trädgård 1','200','3'],['Trädgård 2','60','15'],['Trädgård 3','90','8']]))
];
const M2 = [
  V('Varför finns det fler sorters blommor där byborna slår ängen?', 'De höga växterna tar inte över.',
    [['Höet ger blommorna mer näring.','Vad gör byborna med höet när de har slagit? Vad händer då med näringen?'],['Byborna sår nya blommor varje år.','Läs vad byborna gör på ängen. Står det något om att så?']],
    ['Hur ser det ut på den del som ingen har slagit?','Jämför de två delarna. Vad växer i skuggan, och vad skuggar?'],
    'När ängen slås och höet körs bort blir jorden mager. Då kan inte några få höga växter ta all plats och allt ljus. Många små arter får rum.', ANG),
  V('Tänk dig att byborna i stället slår hela ängen tidigt i juni, varje år. Vad är risken för blommorna?', 'Många hinner inte släppa sina frön.',
    [['Jorden får för mycket näring.','Näringen följer med höet. Blir det mer eller mindre av den då?'],['Björkarna tar över ängen.','Vad händer med små björkar som slås varje år? Vad behöver blommorna hinna med?']],
    ['Varför väntar byborna till slutet av sommaren?','Läs andra stycket. Vad har de flesta blommor redan gjort när ängen slås?'],
    'Byborna väntar tills de flesta blommor har släppt sina frön. Slås ängen i juni får många växter inga frön, och efter några år blir de färre.', ANG),
  V('En sjukdom har dödat många askar i Sverige. Men några få askar håller sig friska. Forskare samlar kvistar från dem för att få fram nya träd. Vilken sorts mångfald är det som hjälper asken?', 'Variationen inom arten',
    [['Antalet arter i skogen','Alla träden i berättelsen är askar. Var finns olikheten?'],['Antalet naturtyper i landet','Naturtyper är slags platser. Vad är det som skiljer de friska askarna från de sjuka?']],
    ['Vad är olika mellan de friska askarna och de andra?','Fundera på om forskarna jämför olika arter, olika platser eller träd av samma art.'],
    'Askarna är samma art, men de är inte helt lika. Några har egenskaper som gör att de klarar sjukdomen. Därför är variation inom en art viktig.'),
  N('Maja och Liam letar blommor på två ställen. Hur många olika arter har de hittat tillsammans?', 5,
    [[7,'Du har räknat alla namn. Finns någon art på båda ställena?'],[4,'Så många hittade Liam. Hade Maja någon art som Liam inte hade?'],[2,'Så många arter fanns på båda ställena. Vilka andra arter hittade de?']],
    ['Ska en art räknas två gånger om den finns på båda ställena?','Skriv en lista och lägg bara till namn som inte redan står där.'],
    'Vitsippa, gullviva, blåsippa, liljekonvalj och ekorrbär är 5 arter. Vitsippa och gullviva fanns på båda ställena, men varje art räknas en gång.',
    TABELL('Blommor vi hittade', ['Plats','Arter'], [['Majas backe','vitsippa, gullviva, blåsippa'],['Liams dunge','vitsippa, gullviva, liljekonvalj, ekorrbär']])),
  V('En bonde har grävt en ny våtmark. Varje sommar räknar någon sorterna av trollsländor. Vad visar tabellen?', 'Fler arter har hittat till våtmarken.',
    [['Varje trollslända har fått fler ungar.','Tabellen visar sorter. Säger den något om hur många djur det finns av varje?'],['Våtmarken har blivit större för varje år.','Läs rubrikerna i tabellen. Vad är det man har räknat?']],
    ['Vad står det i den högra kolumnen: djur eller sorter?','Följ talen uppifrån och ner. Vad händer med dem?'],
    'Antalet sorter ökar från 3 till 14. En ny våtmark blir livsmiljö för fler och fler arter. Så kan människor hjälpa mångfalden.',
    TABELL('Trollsländor vid våtmarken', ['Våtmarkens ålder','Sorter'], [['1 år','3'],['3 år','8'],['6 år','14']])),
  V('Flodkräftan har blivit sällsynt. Signalkräftan sprider en sjukdom som flodkräftan dör av, men själv klarar den sig oftast. Någon föreslår: ”Sluta fiska flodkräftor, så är problemet löst.” Varför räcker inte det?', 'Sjukdomen finns kvar i sjön.',
    [['Flodkräftan behöver fiskas för att växa.','Djur behöver inte fångas för att växa. Vad är det som flodkräftan dör av?'],['Signalkräftan äter bara växter.','Maten är inte det viktiga här. Vad bär signalkräftan på?']],
    ['Vad är den viktigaste orsaken till att flodkräftan har minskat?','Pröva förslaget: Vad ändras, och vad är precis som förut?'],
    'Signalkräftan bär på sjukdomen utan att själv dö. Därför hjälper det inte att bara sluta fiska. Man måste hindra att signalkräftor och smitta kommer till fler sjöar.'),
  V('Humlor kan flyga när det är svalt och mulet. Honungsbin flyger mest när det är varmt. Varför är det bra för en äppelodlare att ha båda i närheten?', 'Blommorna får besök i olika väder.',
    [['Humlorna visar bina till blommorna.','Humlor och honungsbin letar mat var för sig. När flyger var och en av dem?'],['Då blir det mer honung att sälja.','Frågan gäller äpplena. Vad behöver äppelblommorna?']],
    ['Vad händer om det är kallt hela veckan när äppelträden blommar?','Tänk på vilka som är ute och flyger en sval dag och en varm dag.'],
    'Är det svalt kan humlorna pollinera, och är det varmt hjälper bina till. Med flera arter finns det nästan alltid någon som gör jobbet.'),
  V('Vad betyder det att en art är rödlistad?', 'Den riskerar att försvinna, eller kan snart komma att göra det.',
    [['Den är farlig, så man ska hålla sig undan från den.','Listan handlar inte om vad som är farligt för människor. Vem är det som är i fara?'],['Den är förbjuden att plocka, jaga och fånga.','En art som är skyddad i lag kallas fridlyst. Vad berättar rödlistan?']],
    ['Vad vill forskarna visa med listan?','Tänk på vad färgen röd brukar betyda på skyltar och i trafiken. Vem gäller varningen här?'],
    'Rödlistan visar hur det går för arterna i Sverige. En rödlistad art riskerar att försvinna eller snart kan komma att göra det. En art som är skyddad i lag kallas fridlyst.'),
  O('En våtmark torkas ut för att marken ska användas till annat. Ordna det som händer.', ['Insekter som lever i vattnet försvinner.','Fåglar som äter insekterna får mindre mat.','Vattnet leds bort i diken.'], 'CAB',
    ['Vad är det människorna gör först?','Fråga vid varje rad: Vad måste ha hänt innan det här kan hända?'],
    'Vattnet leds bort (C). Då försvinner insekterna som lever i vattnet (A). Sedan får fåglarna mindre att äta (B). En förändring kan påverka flera arter.', 'Vilken händelse är orsak till de andra två?')
];
const M3 = [
  V('I en skog har människor planterat 10 000 granar samma år. Liam säger: ”Så många träd! Här är mångfalden stor.” Vad har Liam missat?', 'Många träd är inte många arter.',
    [['Granar räknas inte som växter.','Granen är en växt. Vad är det Liam har räknat?'],['Mångfald gäller bara djur.','Mångfald gäller allt levande. Vad är det Liam har räknat?']],
    ['Vad räknar man när man vill veta hur stor mångfalden är?','Jämför antalet träd med antalet sorter i skogen.'],
    'Liam har räknat träd, inte arter. Nästan alla träd är av samma art och lika gamla. Mångfald handlar om hur många olika sorter det finns.'),
  V('En kommun kan bara skydda ett av två områden. Vilket är det bästa skälet att välja område B?', 'Några arter kan annars försvinna helt från kommunen.',
    [['Område B har fler arter än område A har.','Läs kolumnen med arter en gång till. Vilket område har flest?'],['Arterna i område A är inte viktiga för naturen.','Alla arter har betydelse. Vad är speciellt med arterna i B?']],
    ['Vad visar den sista kolumnen?','Fundera på vart arterna i område A kan ta vägen, och om det är likadant för alla arter i B.'],
    'Område A har fler arter, men de finns på andra ställen också. I B finns 12 arter som inte lever någon annanstans i kommunen. Därför räcker det inte att bara räkna antalet arter.',
    TABELL('Två områden', ['Område','Arter','Arter som bara finns där'], [['A','90','0'],['B','70','12']])),
  V('En klass räknade växter vid en strand i april och hittade 9 arter. I augusti räknade de igen och hittade 22. De skrev: ”Mångfalden vid stranden har mer än fördubblats.” Varför är slutsatsen osäker?', 'De räknade vid olika tid på året.',
    [['De räknade på samma strand båda gångerna.','Att platsen är lika är bra när man jämför. Vad var inte lika?'],['De räknade arter i stället för plantor.','Det är arterna man ska räkna när det gäller mångfald. Vad var olika mellan gångerna?']],
    ['Hur ser en strand ut i april jämfört med i augusti?','När man jämför ska så mycket som möjligt vara lika. Kontrollera plats, tid och sätt att räkna.'],
    'I april har många växter inte kommit upp än. De kan ha funnits där hela tiden, som rötter och frön. Klassen borde jämföra augusti ett år med augusti ett annat år.'),
  N('Sara räknar arter i tre rutor på en strandäng. I ruta 1 finns 8 arter. I ruta 2 finns 7 arter, och 3 av dem fanns inte i ruta 1. I ruta 3 finns 9 arter, och bara 1 av dem är ny för Sara. Hur många arter har Sara hittat?', 12,
    [[24,'Du har lagt ihop alla rutor. Vilka arter har då räknats flera gånger?'],[9,'Så många fanns i ruta 3. Finns det arter i de andra rutorna som inte fanns där?'],[4,'Det är de nya arterna i ruta 2 och 3. Hur många hade Sara redan i ruta 1?']],
    ['Vilka arter i ruta 2 har Sara inte sett förut?','Börja med arterna i ruta 1. Lägg bara till det som är nytt.'],
    '8 + 3 + 1 = 12. Bara de nya arterna ska läggas till. Annars räknas samma art flera gånger.'),
  V('På 1960-talet slutade man jaga uttern i Sverige. På 1970-talet förbjöds flera gifter. Uttern fortsatte att vara sällsynt länge, men sedan ökade den. Vilken slutsats passar bäst?', 'Skydd kan hjälpa, men det tar tid.',
    [['Arter ökar igen utan hjälp.','Vad gjorde människor på 1960- och 1970-talet?'],['Förbuden hade ingen verkan.','Uttern ökade inte direkt. Men hur gick det till slut?']],
    ['Vad gjorde människor, och när märktes det?','Gifter finns kvar länge i naturen. Vad betyder det för hur snabbt uttern kan öka?'],
    'Två åtgärder hjälpte uttern: jakten slutade och gifterna förbjöds. Men gifterna fanns kvar i naturen länge, så det tog många år innan uttern blev vanligare.'),
  V('Väddnätfjärilen är sällsynt. Dess larver äter nästan bara en växt, ängsvädd. På en äng har buskar börjat skugga ängsvädden. Vilken åtgärd hjälper fjärilen mest?', 'Ta bort buskarna från ängen',
    [['Sätta upp holkar på ängen','Holkar hjälper vissa fåglar. Vad behöver larverna?'],['Plantera tulpaner på ängen','Kan larverna äta vilken växt som helst? Läs meningen om larverna.']],
    ['Vad är det larverna inte klarar sig utan?','Leta efter det som gör att den växten har det sämre nu.'],
    'Larverna behöver ängsvädd, och den behöver ljus. När buskarna tas bort kan växten breda ut sig igen. För att hjälpa en art måste man veta vad just den behöver.'),
  V('I en park finns både damm, äng och skogsdunge. Där lever 140 arter. Alla parkens lindar är kopior av samma träd. Vilken sorts mångfald är liten i parken?', 'Variationen inom arten lind',
    [['Antalet arter i hela parken','Hur många arter lever i parken? Är det få?'],['Antalet naturtyper i parken','Räkna naturtyperna i den första meningen. Är de få?']],
    ['Vad betyder det att träden är kopior?','Kontrollera de tre sorternas mångfald en i taget: arter, naturtyper och variation i en art.'],
    'Parken har många arter och flera naturtyper. Men lindarna är helt lika. Om en sjukdom kommer kan alla lindar drabbas på samma sätt.'),
  V('Noah säger: ”Det finns många humlearter. Det gör inget om några försvinner.” Vilket svar är bäst?', 'För varje art som försvinner blir det färre som kan ta över.',
    [['Om en enda humleart försvinner dör alla blommor samma år.','Det är överdrivet. Kan andra arter hjälpa till en tid? Vad händer sedan?'],['Det stämmer, för alla humlor besöker precis samma sorts blommor.','Humlor har olika långa tungor. Vad betyder det för vilka blommor de besöker?']],
    ['Vad händer om det kommer en ovanlig sommar som några arter inte klarar?','Ett bra svar är varken överdrivet eller för lugnt. Pröva om det stämmer både i dag och efter flera år.'],
    'När en art försvinner kan andra ofta göra en del av jobbet. Men med färre arter finns det färre som kan hjälpa till när något ändras. Dessutom passar olika humlor till olika blommor.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Tänk på en sjö och en skog. Kan båda ha 50 arter?'],[2,'Tänk på en damm som grävs i en park. Vilka kan flytta in?'],[4,'Tänk på hundar. Är de lika, fast de är samma art?']],
    ['Vad är skillnaden mellan fler djur och fler arter?','Hitta på ett exempel till varje mening och se om det stämmer.'],
    'Mening 3 stämmer inte. Om det föds fler rådjur blir det fler djur, men fortfarande bara en art.', { ...RADER('Två platser kan ha lika många arter fast arterna är olika.','En ny naturtyp kan ge plats åt fler arter.','När djuren av en art blir fler ökar antalet arter.','Djur av samma art kan vara olika varandra.'), instr:'Skriv meningens nummer.' })
];

/* ---------- Del 2: Naturens kretslopp ---------- */
/* Fyra rutor i en ring med pilar: gräs → ko → nedbrytare → ? → gräs. Solen lyser på gräset. */
const HAGE = (() => { const ruta = (x, y, t) => `<rect x="${x}" y="${y}" width="104" height="44" rx="8" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>${t.map((r, i) => `<text x="${x + 52}" y="${y + (t.length > 1 ? 19 + i * 16 : 27)}" text-anchor="middle">${r}</text>`).join('')}`;
  const pil = (x1, y1, x2, y2) => { const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1), bx = x2 - dx * 9, by = y2 - dy * 9; return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="currentColor" stroke-width="2"/><path d="M${bx - dy * 5} ${by - dx * 5} L${x2} ${y2} L${bx + dy * 5} ${by + dx * 5} Z" fill="currentColor"/>`; };
  return { figure:`<svg viewBox="0 0 300 232" role="img" aria-label="Fyra rutor i en ring med pilar mellan. Från gräs går en pil till ko. Från ko går en pil till maskar och bakterier. Därifrån går en pil till en ruta med ett frågetecken. Från frågetecknet går en pil tillbaka till gräs. Från solen går en egen pil till gräset."><circle cx="58" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="80" y="25">solen</text>${pil(58, 36, 58, 66)}${ruta(6, 68, ['gräs'])}${ruta(190, 68, ['ko'])}${ruta(190, 180, ['maskar och','bakterier'])}${ruta(6, 180, ['?'])}${pil(112, 90, 188, 90)}${pil(242, 114, 242, 178)}${pil(188, 202, 112, 202)}${pil(58, 178, 58, 114)}</svg>` }; })();
const KOMOCKA = STAPLAR('Så mycket fanns kvar (torkat)', 'gram', 300, 50, [['dag 1',300],['vecka 4',200],['vecka 8',150]]);
const KOENERGI = STAPLAR('Energin i gräset som kon äter', 'delar av 100', 80, 20, [['bajs',60],['värme',35],['kons kropp',5]]);
const LAX = TEXT('Laxen som gödslar skogen',
  'I Alaska, i norra Amerika, finns floder dit laxen vandrar från havet varje sommar och höst. Laxarna har levt flera år i havet och ätit sig stora. Nu ska de lägga sina ägg i floden. Efter det dör de.',
  'Björnar väntar vid stranden. De fångar laxar och bär dem in i skogen. Ofta äter de bara en del och lämnar resten på marken. Där tar insekter och bakterier hand om det som är kvar.',
  'Forskare har undersökt träden vid floderna. I blad och barr hittade de kväve, ett näringsämne, som kom från havet. Det hade alltså rest med laxen, och sedan hade rötterna tagit upp det.',
  'Träden ger skugga åt vattnet, så att det håller sig svalt. Löv och barr som faller i floden blir mat åt smådjur. Och smådjuren blir mat åt de nya, små laxarna innan de simmar ut i havet.');

const K1 = [
  V('Figuren visar en kohage. Vad ska stå vid frågetecknet?', 'Näringsämnen i jorden',
    [['Energi från solen','Solen har en egen pil i figuren. Vad blir kvar när maskar och bakterier har gjort sitt jobb?'],['Nya frön från kon','Kon gör inga frön. Vad gör maskarna och bakterierna med bajset?']],
    ['Vad gör nedbrytarna av bajs och döda växter?','Följ pilen från frågetecknet. Vad tar gräset upp med rötterna?'],
    'Maskar och bakterier bryter ner bajs och döda växter. Då kommer näringsämnen ut i jorden. Gräset tar upp dem med rötterna.', HAGE),
  T('Vem i figuren är producent? Skriv ordet som står i rutan.', 'gräs', ['gräset','ett gräs'],
    [['ko','Kon äter någon annan. Vem gör sin egen näring?'],['solen','Solen ger ljus, men den lever inte. Vem använder ljuset?'],['bakterier','De lever av dött material. Vem gör sin egen näring?'],['maskar','De lever av dött material. Vem gör sin egen näring?']],
    ['Vad kan en producent göra som ingen annan i figuren kan?','Leta efter den ruta som får en pil från solen.'],
    'Gräset är producent. Det gör sin egen näring med hjälp av solljuset.', 'Vilken av rutorna gör sin egen näring med solljus?', HAGE),
  V('En liten svamp växer på en hög med hästgödsel. Den lever av det döda materialet. Vad är svampen?', 'En nedbrytare',
    [['En producent','Den växer upp ur marken som en växt. Men använder den solljus för att göra näring?'],['Ett näringsämne','Näringsämnen är till exempel kväve. De lever inte. Vad gör svampen med gödseln?']],
    ['Varifrån får svampen sin näring?','En svamp har inga gröna blad. Tänk på vad som händer med gödseln.'],
    'Svampen bryter ner gödseln och lever av den. Då är den en nedbrytare. En svamp gör ingen egen näring med solljus.'),
  V('I juni ligger en komocka i hagen. I september syns den inte längre. Vart har materian i den tagit vägen?', 'Ner i jorden och ut i luften',
    [['Ingenstans, den har slutat finnas','Kan materia försvinna helt? Vem har varit framme i hagen under sommaren?'],['Upp till solen, som ny energi','Energi kommer från solen, inte tvärtom. Vem har brutit ner komockan?']],
    ['Vilka smådjur lever av komockor, och vad gör de med dem?','Nedbrytare andas också. En del blir gas och en del blir kvar i marken.'],
    'Skalbaggar, maskar, svampar och bakterier har brutit ner komockan. En del blev näringsämnen i jorden och en del blev koldioxid i luften. Materian finns kvar, men på nya platser.'),
  O('Följ en bit materia genom naturen. Börja med producenten.', ['En koltrast äter larven.','Björken bygger ett nytt blad.','Bakterier bryter ner koltrastens bajs.','En larv äter av bladet.'], 'BDAC',
    ['Vem gör sin egen näring?','Fråga vid varje rad: Vem äter vem? Nedbrytarna kommer när något är dött eller har blivit bajs.'],
    'Björken är producent (B). Larven äter bladet (D) och koltrasten äter larven (A). Till sist bryter bakterier ner bajset (C). Sedan kan näringsämnena tas upp av en växt igen.', 'Vad måste finnas innan larven kan äta?'),
  N('En klass på en gård har vägt torkade prover av en komocka. Hur många gram mindre var det efter fyra veckor än dag 1?', 100,
    [[200,'Så mycket var kvar efter fyra veckor. Hur mycket var det från början?'],[150,'Det har med vecka 8 att göra. Vilken stapel är vecka 4?']],
    ['Hur mycket fanns det dag 1?','Läs av stapeln för dag 1 och stapeln för vecka 4. Räkna ut skillnaden.'],
    '300 − 200 = 100. Nedbrytarna har tagit hand om 100 gram på fyra veckor.', KOMOCKA),
  V('Titta på figuren. Vad är det som hela tiden måste komma in utifrån?', 'Energin från solen',
    [['Maten till maskarna','Maskarna får sin mat inne i ringen. Vilken pil börjar utanför?'],['Näringen till gräset','Näringsämnena går runt i ringen. Vilken pil börjar utanför?']],
    ['Vilken pil hör inte till själva ringen?','Följ ringen ett varv med fingret. Vad är kvar?'],
    'Materian går runt i ringen: gräs, ko, nedbrytare och jord. Men energin går inte runt. Den måste hela tiden komma från solen.', HAGE),
  V('Igelkotten äter mest insekter, maskar och larver. Är den en konsument?', 'Ja, för den äter andra djur.',
    [['Nej, för konsumenter äter bara växter.','En ko äter växter och är konsument. Kan den som äter djur också vara det?'],['Nej, för den är en nedbrytare.','Nedbrytare lever av döda rester. Vad äter igelkotten?']],
    ['Kan igelkotten göra sin egen näring?','En konsument är den som måste äta andra levande varelser. Pröva det på igelkotten.'],
    'Alla djur som äter växter eller andra djur är konsumenter. Igelkotten kan inte göra sin egen näring, så den måste äta.'),
  V('Materia är allt som saker är byggda av. Vilket av de här är inte materia?', 'Solljus',
    [['Luft','Man kan pumpa in luft i en boll. Tar luften plats där inne?'],['Vatten','Fyll ett glas med vatten. Tar det plats och väger det något?']],
    ['Vad av detta tar plats och går att väga?','Fråga om man kan samla det i en burk med lock.'],
    'Vatten och luft är materia. De tar plats och väger något. Solljus är energi. Det går inte att samla i en burk.')
];
const K2 = [
  V('En halväten lax ligger kvar på marken i skogen. Vad måste hända innan ett träd kan använda kvävet i den?', 'Nedbrytare måste göra om laxen till näring.',
    [['Björnen måste bära tillbaka laxen till floden.','Då hamnar kvävet i vattnet igen. Vilka tar hand om det som ligger på marken?'],['Solen måste göra om laxen till energi.','Kväve är materia, inte energi. Vilka tar hand om det som ligger på marken?']],
    ['Kan rötterna suga upp en bit fisk?','Läs andra stycket. Vad händer med det björnarna lämnar?'],
    'Ett träd kan inte äta fisk. Insekter och bakterier bryter ner laxen. Då kommer näringsämnen, till exempel kväve, ut i jorden. Där kan rötterna ta upp dem.', LAX),
  O('Kväve är ett näringsämne. Ordna hur kväve från havet kan hamna i ett träd.', ['Trädets rötter tar upp kvävet.','En lax äter sig stor i havet.','Bakterier bryter ner resterna av laxen.','En björn fångar laxen i floden och bär in den i skogen.'], 'BDCA',
    ['Var finns kvävet i början?','Följ laxen först. Kom ihåg att rötter bara kan ta upp näring som finns löst i jorden.'],
    'Laxen får i sig kväve i havet (B). Björnen bär in den i skogen (D). Bakterier bryter ner resterna (C). Till sist tar rötterna upp kvävet (A).', 'Var är laxen innan den hamnar i skogen?'),
  V('Tänk dig att ett kraftverk byggs i floden så att laxen inte kommer upp. Vad händer troligen med skogen efter många år?', 'Träden får mindre kväve.',
    [['Träden får mindre solljus.','Hur kommer ljuset till träden? Vad är det laxen har med sig?'],['Träden får mer näring än förut.','Varifrån kom en del av näringen? Vad händer när ingen lax kommer?']],
    ['Vad har laxen med sig från havet?','Läs tredje stycket. Tänk bort laxen och fundera på vad som då saknas.'],
    'En del av trädens kväve kom från havet med laxen. Utan lax kommer mindre kväve dit. Därför bygger man ofta fiskvägar, så att laxen kan ta sig förbi.', LAX),
  V('På en åker skördas vetet varje höst och körs bort. I skogen bredvid får allt ligga kvar. Varför behöver åkern gödsel men inte skogen?', 'Näringsämnen följer med skörden bort.',
    [['Solens energi når inte ner i åkern.','Vetet får minst lika mycket sol som skogen. Vad är det som körs bort på hösten?'],['Vete har inga rötter som tar upp näring.','Vete har rötter, precis som träden. Vad händer med näringen som de har tagit upp?']],
    ['Vad blir kvar för nedbrytarna på åkern, och vad blir kvar i skogen?','Näring som vetet har tagit upp finns i kornen. Vart tar kornen vägen?'],
    'I skogen bryts löv och döda växter ner på plats, så näringen kommer tillbaka. På åkern körs en stor del bort med vetet. Därför måste bonden ge jorden ny näring.'),
  V('Amira ritar ett kretslopp: gräs → gräshoppa → groda → bajs och döda djur. Där slutar teckningen. Vad behöver Amira rita till för att det ska bli ett kretslopp?', 'Nedbrytare, och en pil tillbaka till gräset',
    [['Ett större djur, och en pil dit från grodan','Då blir kedjan längre. Men kommer materian tillbaka till början?'],['En sol, och en pil dit från de döda djuren','Solen tar inte emot någon materia. Vem tar hand om döda djur?']],
    ['Vad betyder det att något går i en ring?','Vad händer med bajset och de döda djuren, och vem har nytta av det?'],
    'Nedbrytarna gör om bajs och döda djur till näringsämnen. Gräset tar upp dem. Först då går materian runt.'),
  T('Kväve och fosfor är ämnen som växter tar upp ur jorden med rötterna. Vad kallas sådana ämnen med ett gemensamt ord?', 'näringsämnen', ['näringsämne','näring','näringen','näringsämnena','mineraler','mineralämnen','mineral','växtnäring','växtnäringsämnen'],
    [['gödsel','Gödsel är något man sprider på åkern. Vad kallas ämnena som finns i den?'],['energi','Energi kommer från solen. Vad kallas ämnena som rötterna tar upp?'],['materia','De är materia, men det är allt annat också. Vad kallas just de ämnen som växten behöver ur jorden?']],
    ['Vad gör nedbrytarna av döda växter och djur?','Ordet är sammansatt och slutar på ”ämnen”.'],
    'Kväve och fosfor är näringsämnen. Nedbrytarna gör att de kommer tillbaka till jorden, så att växter kan använda dem igen.', 'Vad kallas ämnena som växten behöver och som finns i jorden?'),
  V('En häst springer runt i hagen och håller sig varm. Den använder energi från gräset. Var hamnar den energin till slut?', 'I luften, som värme',
    [['I gräset, som ny energi','Gräs får sin energi från solen. Hur känns luften nära en häst som har sprungit?'],['I jorden, som näringsämnen','Näringsämnen är materia, inte energi. Hur känns hästens kropp när den har sprungit?']],
    ['Hur känns det om man står nära en häst som har sprungit?','Energin lämnar hästen på ett sätt som gräset inte kan använda.'],
    'När hästen rör sig och håller sig varm blir energin till värme, som sprids i luften. Gräset kan inte använda den. Därför behövs ny energi från solen.'),
  V('Djupt i en våt mosse kan trädstammar ligga i tusentals år utan att ruttna. Där finns nästan inget syre. Varför bryts stammarna inte ner?', 'De flesta nedbrytare behöver syre.',
    [['Döda träd innehåller ingen näring.','Det finns näring i dem. Varför kommer nedbrytarna inte åt att arbeta?'],['Materian i stammarna har tagit slut.','Stammarna finns ju kvar. Vad är det som saknas nere i mossen?']],
    ['Vad saknas nere i mossen?','Nedbrytare är levande. Vad behöver nästan allt levande?'],
    'Svampar och många bakterier behöver syre. Utan syre går nedbrytningen mycket långsamt. Då stannar materian i stammarna i stället för att gå runt.'),
  V('I ett akvarium bajsar fiskarna. Bakterier bryter ner bajset, och vattenväxter tar upp näringen. Någon tar bort alla växter. Vad händer med näringsämnena?', 'De samlas i vattnet.',
    [['De försvinner av sig själva.','Kan materia försvinna? Vem tog hand om näringen förut?'],['De blir till energi åt fiskarna.','Näringsämnen är materia. Vem tog hand om dem förut?']],
    ['Vad gjorde växterna med näringen?','Bakterierna fortsätter att arbeta. Vad saknas i nästa steg?'],
    'Bakterierna fortsätter att göra näringsämnen, men ingen tar upp dem. Då samlas de i vattnet. Därför måste man byta vatten oftare i ett akvarium utan växter.')
];
const K3 = [
  V('Diagrammet är förenklat. Det visar vart energin tar vägen när en ko äter gräs. Vad visar det om varför energin inte går runt?', 'En stor del blir värme, och den kan gräset inte använda.',
    [['Det mesta stannar i kons kropp, så inget blir kvar åt gräset.','Läs av stapeln för kons kropp. Är den störst?'],['Energin i bajset är borta, så ingen kan använda den mer.','Vilka lever av bajs? Får de någon energi av det?']],
    ['Vilken av staplarna är energi som ingen levande varelse kan använda igen?','Bajset har energi kvar som nedbrytare använder. Men vad händer med energin när kroppen håller sig varm?'],
    'Ungefär 35 delar av 100 blir värme direkt. Nedbrytarna använder energin i bajset, och då blir också den värme till slut. Växter kan inte göra näring av värme. De behöver nytt ljus.', KOENERGI),
  V('Vilken mening jämför materia och energi på rätt sätt?', 'Kväve kan användas många gånger, men solen måste fylla på energin.',
    [['Energi kan användas många gånger, men solen måste fylla på kvävet.','Vad är det solen skickar till jorden? Är det ämnen eller ljus?'],['Både kväve och energi går runt, så naturen klarar sig utan sol.','Vad skulle hända med växterna om solen slocknade?']],
    ['Vad av detta kan komma tillbaka till samma växt?','Pröva meningen på en skog: Vad finns kvar där, och vad måste komma utifrån varje dag?'],
    'Kväve är materia. Det går från jord till växt till djur och tillbaka. Energin blir värme till slut och måste komma från solen hela tiden.'),
  V('En lantbruksskola odlade korn på två likadana åkrar i tio år. Allt var lika utom vad de gjorde med halmen. Halm är stjälkarna som blir kvar när kornen är skördade. Vilken förklaring passar bäst till tabellen?', 'Halm som bryts ner ger näring till jorden.',
    [['Halm som ligger kvar ger åkern mer sol.','Halm släpper inte fram mer ljus. Vad gör nedbrytarna med halmen?'],['Halm som körs bort tar med sig regnet.','Det regnade lika mycket på båda åkrarna. Vad finns i halmen?']],
    ['Vad var olika mellan åkrarna, och när märktes det?','Skörden var lika första året. Vad kan ha blivit mindre och mindre på åker 2?'],
    'På åker 1 bröts halmen ner, och näringsämnena kom tillbaka. På åker 2 kördes de bort varje år. Efter tio år märktes skillnaden i skörden.',
    TABELL('Skörd av korn (ton per åker)', ['Åker','År 1','År 10'], [['1: halmen fick ligga','6,0','5,8'],['2: halmen kördes bort','6,0','4,9']])),
  V('Sara säger: ”Maskarna gör ny materia. Därför blir det mer och mer jord.” Vad stämmer bättre?', 'Maskarna gör om materia som redan finns.',
    [['Maskarna gör materia av solens energi.','Maskar lever nere i mörkret. Vad äter de?'],['Maskarna får materia att försvinna.','Löven syns inte mer, men var finns det som de var byggda av?']],
    ['Vad stoppar masken i sig, och vad kommer ut?','Materia blir varken mer eller mindre i naturen. Vad är det då masken gör med den?'],
    'Masken äter döda löv och lämnar jord efter sig. Den bygger om materia som redan fanns i löven. Ingen ny materia skapas.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 4,
    [[1,'Räven äter sorkar. Vad äter sorkarna?'],[2,'Varför sprider bönder gödsel på sina åkrar?'],[3,'Bakterier är levande. Vad behöver allt levande för att klara sig?']],
    ['Varifrån kommer energin i allt som växer?','Läs varje mening och fråga: Gäller det materia eller energi? Var kommer den ifrån?'],
    'Mening 4 stämmer inte. Energin i trädet kommer från solljuset som bladen fångade. Ur jorden kommer vatten och näringsämnen.', { ...RADER('En räv är beroende av producenter, fast den äter sorkar.','Bajs innehåller näringsämnen som växter kan använda.','Bakterier i jorden behöver energi för att leva.','Energin i ett dött träd kom från jorden där det växte.'), instr:'Skriv meningens nummer.' }),
  V('Forskarna säger att kväve i träden kommer från laxen. Vilken upptäckt är det starkaste stödet för det?', 'Träd vid floder med lax har mer havskväve än träd vid floder utan lax.',
    [['Björnarna vid floden äter mycket lax varje år.','Det visar vad björnarna äter. Säger det något om vad som finns i träden?'],['Träden vid floden är gröna och har många barr.','Träd kan vara gröna av många orsaker. Hur kan man se att just laxen spelar roll?']],
    ['Vad måste man jämföra för att se att laxen är orsaken?','Leta efter en upptäckt som handlar om både lax och träd.'],
    'När man jämför floder med och utan lax ser man vad just laxen betyder. Att björnar äter lax eller att träden är gröna visar inte var kvävet kommer ifrån.', LAX),
  V('Vete odlas på en åker. Brödet äts i en stad. Näringsämnena i brödet hamnar i toaletten och sedan i reningsverket. Åkern får köpt gödsel i stället. Vad skulle göra detta mer likt ett kretslopp?', 'Att näring från reningsverket kommer tillbaka till åkern',
    [['Att staden köper bröd från många olika åkrar','Då lämnar näringen fler åkrar. Kommer den tillbaka till någon av dem?'],['Att åkern sås med vete två gånger varje år','Då tar vetet upp ännu mer näring. Hur kommer den tillbaka?']],
    ['Var tar näringens resa slut?','Rita resan som en rad: åker, bröd, stad, reningsverk. Vilken pil saknas?'],
    'Resan är en rak linje: näringen lämnar åkern och kommer inte tillbaka. Förs den tillbaka blir det en ring. En del näring från reningsverk används så, men först måste man kontrollera att den är ren.'),
  V('Plommon faller från ett träd och blir liggande. Vilken förklaring av vad som händer är mest fullständig?', 'Nedbrytare gör näring av plommonen, och trädets rötter tar upp den.',
    [['Plommonen ruttnar på marken, och efter en tid är de helt borta.','De syns inte mer. Men vart tog materian vägen?'],['Plommonen ger sin energi till jorden, och trädet använder den igen.','Trädet får sin energi från solen. Vad är det rötterna tar upp?']],
    ['Vilken förklaring berättar både vem som gör något och vart materian tar vägen?','Kontrollera varje förklaring: Finns nedbrytarna med? Kommer materian tillbaka?'],
    'En fullständig förklaring har med nedbrytarna, näringsämnena och rötterna. Att något ruttnar är början, men materian försvinner inte. Och energin får trädet från solen.'),
  V('När kor kom till Australien kunde landets dyngbaggar, skalbaggar som lever av bajs, inte ta hand om så stora och blöta komockor. De torkade och blev liggande länge. Hur påverkades gräset?', 'Mindre näring kom tillbaka, och det täcktes av komockor.',
    [['Det växte bättre, för all näring samlades på ett ställe.','Näringen satt fast i de torra komockorna. Kom den ner till rötterna?'],['Det påverkades inte, för gräs behöver bara sol och regn.','Gräset behöver mer än ljus och vatten. Vad tar rötterna upp?']],
    ['Vilket steg i kretsloppet gick för långsamt?','Tänk på två saker: vad gräset får från jorden, och vad som händer under en stor, torr komocka.'],
    'Utan rätt nedbrytare blev näringen kvar i komockorna, och gräset under dem fick inget ljus. Senare tog forskare dit dyngbaggar som var vana vid kor. De hade först undersökt noga att baggarna inte skulle skada naturen.')
];

const MF = 'biologi-ak6-biologisk-mangfald', KR = 'biologi-ak6-naturens-kretslopp';
/* ---------- Ny del: Livets utveckling. Fakta: Naturhistoriska riksmuseet, Understanding Evolution (Berkeley), Natural History Museum ---------- */
const LV = 'biologi-ak6-livets-utveckling';
const L1 = [
  V('Vilket av fynden är ett fossil?', 'Ett avtryck av ett blad i en mycket gammal sten',
    [['Ett blad som ligger och flyter i en damm i skogen','Hur länge sedan levde bladet?'],['En blank sten som havet har slipat rund','Finns det något i stenen som har levt?']],
    ['Ett fossil kommer från något som har levt.','Det ska också vara mycket länge sedan.'],
    'Avtrycket visar hur bladet såg ut när det levde. Själva bladet är borta, men formen finns kvar i stenen.'),
  T('Vissa bakterier började för mycket länge sedan släppa ut en gas i vattnet. Den är samma gas som du behöver när du andas in. Vad heter gasen?', 'syre', ['syret','syrgas','syrgasen','oxygen'],
    [['syra','Nästan! Syra är ett surt ämne. Vilken bokstav ska ordet sluta på när det är en gas?'],['koldioxid','Koldioxid andas vi ut. Vilken gas behöver kroppen när vi andas in?'],['luft','Luft är en blandning av flera gaser. Vilken av dem behöver kroppen?']],
    ['Växter släpper också ut den gasen när solen skiner.','Ordet har fyra bokstäver och börjar på s.'],
    'Gasen heter syre. Efter mycket lång tid fanns det så mycket syre att större djur kunde leva.', 'Vilken gas i luften behöver kroppen? Den börjar på s.'),
  V('Vilket av djuren härstammar från små dinosaurier med fjädrar?', 'Duvan',
    [['Krokodilen','Har krokodilen fjädrar?'],['Fladdermusen','Fladdermusen kan flyga, men vad har den på kroppen?']],
    ['Vilket av djuren har fjädrar i dag?','Tänk på vilken grupp av djur som lägger ägg och har näbb.'],
    'Alla fåglar härstammar från en grupp små dinosaurier. När de andra dinosaurierna dog ut levde fåglarna vidare.'),
  N('Lova gör en tidslinje där 1 centimeter är 10 miljoner år. Ett fossil av en svanödla från Skåne är 80 miljoner år gammalt. Hur många centimeter från i dag ska det sitta?', 8,
    [[80,'Så många miljoner år är det. Hur många tiotal miljoner är det?'],[800,'Du har gångrat. Ska talet bli större eller mindre än 80?'],[70,'Du har dragit bort 10. Hur många gånger går 10 i 80?']],
    ['Hur många centimeter blir 20 miljoner år?','20 miljoner år blir 2 centimeter. Hur många blir då 80 miljoner år?'],
    '80 delat med 10 är 8. Fossilet ska sitta 8 centimeter från i dag. Svanödlor levde i havet, och när de fanns låg delar av Skåne under vatten.'),
  V('En räv dör vid en sjö och täcks av lera. Vilken del av räven har störst chans att bli ett fossil?', 'En tand',
    [['Tungan','Är tungan hård eller mjuk?'],['Pälsen','Vad händer med hår som ligger i jorden länge?']],
    ['Vilken del är hårdast?','Mjuka delar ruttnar eller blir uppätna.'],
    'Tänder, ben och skal är hårda och finns kvar längre. Därför är många fossil av just sådana delar.'),
  O('Ordna hur ett fossil av en fisk kan bli till.', ['Lera och sand lägger sig över fisken i många lager.','Vatten och vind nöter ner stenen, så att fossilet syns.','En fisk dör och sjunker till bottnen.','Lagren pressas ihop och blir sten under mycket lång tid.'], 'CADB',
    ['Vad måste hända allra först?','Vad måste hända med leran innan fossilet kan sitta i en sten?'],
    'Fisken dör (C), täcks av lera (A) och lagren blir sten (D). Långt senare nöts stenen ner och fossilet syns (B). De flesta fiskar blir aldrig fossil, för de äts upp eller ruttnar.', 'Börja med fisken när den nyss har dött. Vad händer med den på bottnen?'),
  V('I Skåne har man hittat fotavtryck av dinosaurier i sten. Vad kan ett sådant avtryck visa?', 'Hur stor foten var',
    [['Vilken färg huden hade','Syns färgen i ett avtryck i lera?'],['Hur djuret lät','Kan man höra något i en sten?']],
    ['Tänk på när du själv går i blöt sand. Vad syns efteråt?','Avtrycket har en form. Vad kan man mäta?'],
    'Foten satte en form i leran. Man kan mäta den och se hur stort djuret var. Flera avtryck i rad kan också visa hur långa steg det tog.'),
  V('I en brant sluttning syns fyra lager. Inget har blandat om dem. Vilket lager är äldst?', 'Lager 4',
    [['Lager 1','Lager 1 ligger överst. Kom det dit först eller sist?'],['Lager 2','Vad låg redan där när lager 2 kom?']],
    ['Tänk på en hög med tidningar. Var ligger den som lades dit först?','Varje nytt lager hamnar ovanpå de andra.'],
    'Det understa lagret kom dit först. Därför är fossil långt ner oftast äldre än fossil högre upp.',
    TEXT('Lagren uppifrån och ner', 'Lager 1: sand med snäckor', 'Lager 2: lera med musslor', 'Lager 3: kalksten med fiskar', 'Lager 4: sandsten med gångar efter maskar')),
  V('En katts framben och en hunds framben har samma ben på samma platser. Vad är den bästa förklaringen?', 'Katten och hunden är släkt långt tillbaka i tiden.',
    [['Katten och hunden har lärt sig att gå på samma sätt.','Kan man få nya ben i kroppen av att lära sig något?'],['Katten och hunden bor båda hemma hos människor.','Skulle benen i kroppen ändras om djuren bodde i skogen?']],
    ['Varför liknar syskon ofta varandra?','Tänk på vad djuren har fått från dem som levde före.'],
    'Båda har fått grunddragen i skelettet från samma djur, som levde för många miljoner år sedan. Sedan har benen ändrats lite på olika sätt.')
];
const L2 = [
  V('På Svalbard, långt norrut, är det kallt och där växer inga höga träd. Ändå har forskare hittat fossil av en hel skog där. Vad berättar fossilen?', 'Platsen var mycket varmare när träden levde.',
    [['Träden var gjorda för att växa i snö och is.','Finns det några höga träd på de kallaste platserna i dag?'],['Någon har fraktat dit träden med båt.','Hur gammalt är något som har blivit till sten?']],
    ['Vad behöver höga träd för att växa?','Jämför platsen i dag med hur den måste ha varit då.'],
    'Skogen växte där för omkring 380 miljoner år sedan. Då var klimatet varmt. Jordens kontinenter flyttar sig också långsamt, så platsen låg mycket längre söderut.'),
  V('En fjärils vinge har inga ben inuti. En fågels vinge har ett ben, sedan två ben och sedan små fingerben. Vem är fågeln närmast släkt med?', 'Människan',
    [['Fjärilen','Båda kan flyga. Men är vingarna byggda på samma sätt?'],['Lika nära båda','Jämför med en människas arm. Vem har samma ben som fågeln?']],
    ['Jämför hur delarna är byggda, inte vad de används till.','Tänk på en människas arm. Hur många ben finns i underarmen?'],
    'Fågelns vinge är byggd som människans arm. Fjärilens vinge har samma uppgift men är byggd helt annorlunda. Hur något är byggt säger mer om släktskap än vad det används till.'),
  T('Djuren i den här gruppen har päls eller hår, och ungarna dricker mjölk från sin mamma. När de stora dinosaurierna var borta blev gruppen mycket vanligare. Vad kallas gruppen?', 'däggdjur', ['däggdjuren','däggdjurna','däggdjuret','deggdjur','däggjur'],
    [['fåglar','Fåglar har fjädrar och lägger ägg. Vilken grupp har päls och dricker mjölk?'],['reptiler','Reptiler har fjäll. Vilken grupp har päls och dricker mjölk?']],
    ['Människan hör till gruppen.','Ordet börjar på dägg- och slutar på ett ord för levande varelser som katter och hästar.'],
    'De kallas däggdjur. De fanns redan när dinosaurierna levde, men de flesta var små. Senare blev de både större och fler.', 'Vilken grupp hör människan, hunden och valen till? Den slutar på -djur.'),
  N('De första dinosaurierna levde för 230 miljoner år sedan. Asteroiden slog ner för 66 miljoner år sedan. Hur många miljoner år gick det emellan?', 164,
    [[296,'Du har lagt ihop talen. Hur räknar man ut tiden mellan två händelser?'],[174,'Kontrollera växlingen. Vad är 230 − 60?'],[236,'Vilket tal ska du dra bort från vilket? Pröva 230 − 66.']],
    ['Räkna 230 − 66.','230 − 60 är 170. Hur mycket är kvar att dra bort?'],
    '230 − 66 = 164 miljoner år. Människan har bara funnits i 0,3 miljoner år. Dinosaurierna fanns alltså mycket länge.'),
  O('Så kan en art förändras. Ordna från början till slut.', ['Rävar och ugglor hittar oftast de mörka hararna i snön.','Efter många generationer blir de flesta harar vita på vintern.','I en skog blir några harar vita på vintern och andra är mörka.','Fler vita harar överlever och får ungar.'], 'CADB',
    ['Börja med att hararna är olika.','Vem överlever när rovdjuren har jagat?'],
    'Hararna är olika från början (C). Rovdjuren hittar de mörka (A), så fler vita får ungar (D). Efter många generationer är de flesta vita (B). Ingen hare bestämde sig för att byta färg.', 'Vad måste finnas redan från början för att en färg ska kunna bli vanligare?'),
  V('En giraff sträcker på halsen varje dag för att nå höga löv. Vad händer med halsen hos giraffens ungar?', 'Den blir inte längre av det.',
    [['Den blir lite längre för varje löv.','Om du tränar dina armar, föds då dina barn med starkare armar?'],['Den blir längre bara hos hanarna.','Kan sådant som man har tränat upp gå i arv?']],
    ['Kan sådant som man tränar upp gå i arv?','Tänk på en person som har färgat håret. Vilken hårfärg får barnen?'],
    'Det som händer med kroppen under livet går inte i arv på det sättet. En vanlig förklaring till den långa halsen är att giraffer som redan hade lite längre hals klarade sig bättre och fick fler ungar.'),
  V('I en brant syns tre lager med fossil. Vad har hänt med platsen?', 'Havet försvann, och det blev land.',
    [['Landet sjönk, och det blev hav.','Vilket lager är äldst: det översta eller det understa?'],['Platsen var land hela tiden.','Var lever fiskar och sjöborrar?']],
    ['Vilket lager kom dit först?','Läs tabellen nerifrån och upp. Var lever de olika arterna?'],
    'Man läser lagren nerifrån och upp. Först fanns fiskar i djupt vatten, sedan musslor nära stranden och till sist ormbunkar på land.',
    TABELL('Fossil i en brant (skriven för övningen)', ['Lager','Fossil'], [['Överst','ormbunkar'],['I mitten','musslor som lever nära stranden'],['Underst','fiskar och sjöborrar']])),
  V('Tänk dig att en människa kunde resa till jorden för 3 000 miljoner år sedan. Varför skulle personen inte klara sig utan utrustning?', 'Det fanns nästan inget syre i luften.',
    [['Det fanns för många dinosaurier på land.','När kom dinosaurierna: tidigt eller sent?'],['Det fanns giftiga växter överallt på land.','Hade växterna kommit upp på land då?']],
    ['Vad behöver du varje minut för att leva?','Vilka levande varelser fanns på jorden då, och hur stora var de?'],
    'Då fanns bara mycket små organismer. Luften fick syre långt senare, när bakterier hade släppt ut det under mycket lång tid.'),
  V('Pytonormar har inga ben att gå på. Men inuti kroppen har de små rester av höftben och bakben. Vad tyder det på?', 'Att ormarna härstammar från djur med ben',
    [['Att ormarna håller på att få ben nästa år','Hur lång tid tar det för en art att förändras?'],['Att ormarna har ätit djur med ben','Sitter resterna i magen eller i skelettet?']],
    ['Ormen kan inte gå med resterna. Var kan de komma ifrån?','Tänk på hur ormens släktingar längre bak i tiden kan ha sett ut.'],
    'Ormarnas förfäder hade ben. Benen blev mindre under många generationer, men små rester finns kvar. Sådana rester är ett tecken på hur en art har förändrats.')
];
const L3 = [
  V('Forskare hittar en käke av ett okänt djur. Tänderna är vassa och spetsiga. Vilken slutsats har mest stöd?', 'Djuret åt troligen kött eller fisk.',
    [['Djuret hade säkert grön hud med prickar.','Vad i käken visar hudens färg?'],['Djuret åt bara gräs och löv.','Vilken form har tänderna hos en ko eller en häst?']],
    ['Vilken slutsats går att koppla till tänderna?','Jämför med en katts tänder och en hästs tänder.'],
    'Tändernas form visar vad djuret kunde äta. Ordet troligen är viktigt. Forskaren skiljer på vad fossilet visar och vad som är en gissning.'),
  V('Tabellen visar fyra djur. Vilka två är närmast släkt med varandra?', 'Ekorren och bävern',
    [['Grodan och bävern','Hur många saker har de två gemensamt? Jämför med de andra paren.'],['Abborren och grodan','Hur många saker har de två gemensamt? Jämför med de andra paren.']],
    ['Välj två djur i taget. I hur många kolumner har båda ja?','Vilken egenskap har bara några av djuren?'],
    'Ekorren och bävern delar flest egenskaper: ryggrad, fyra ben och päls. Forskare jämför många fler egenskaper och även djurens DNA.',
    TABELL('Vad har djuren?', ['Djur','Ryggrad','Fyra ben','Päls'], [['Abborre','ja','nej','nej'],['Groda','ja','ja','nej'],['Ekorre','ja','ja','ja'],['Bäver','ja','ja','ja']])),
  N('I en korridor är varje steg 100 miljoner år. Det första livet fanns för 3 500 miljoner år sedan. Djuren kom för omkring 600 miljoner år sedan. Hur många steg går man från det första livet till de första djuren?', 29,
    [[2900,'Så många miljoner år är det. Hur många steg blir det?'],[41,'Du har lagt ihop. Vad ska man göra för att få tiden emellan?'],[35,'Så många steg är det från det första livet till i dag. Var kommer djuren?']],
    ['Hur många miljoner år är det mellan händelserna?','3 500 − 600 = 2 900. Hur många hundra är det?'],
    '3 500 − 600 = 2 900 miljoner år, alltså 29 steg. Från djuren till i dag är det bara 6 steg. Under den längsta tiden fanns bara mycket små organismer.'),
  O('På en ö lever en ödleart som inte finns någon annanstans. Ordna hur det kan ha gått till.', ['Ödlorna på ön har blivit så olika att de är en egen art.','Miljön på ön gör att andra egenskaper blir vanliga där än på fastlandet.','Några ödlor följer med ett träd som driver ut till havs.','De får ungar på ön och möter aldrig ödlorna på fastlandet.'], 'CDBA',
    ['Hur kom de första ödlorna till ön?','Vad händer när två grupper lever åtskilda mycket länge?'],
    'Några ödlor hamnar på ön (C). De lever skilda från de andra (D). Under många generationer blir andra egenskaper vanliga (B), och till sist är de en egen art (A).', 'Hur kom ödlorna till ön? Och vad måste hända länge innan de kan bli en egen art?'),
  V('Milo säger: ”Evolutionen är bara en teori, alltså en gissning.” Vad är det bästa svaret?', 'I naturvetenskap är en teori en förklaring som har prövats många gånger.',
    [['Milo har rätt, för ingen har kunnat undersöka hur arter förändras.','Vad kan forskare undersöka? Tänk på fossil och på skelett.'],['En teori är ett bevisat svar som aldrig någonsin kan ändras.','Vad gör forskare om de hittar något nytt som inte stämmer?']],
    ['Ordet teori betyder olika saker i vardagen och i naturvetenskapen.','Vad händer med en förklaring som testas gång på gång och fortfarande stämmer?'],
    'I vardagen kan teori betyda gissning. I naturvetenskapen är det en förklaring med mycket stöd. Den kan förbättras när man lär sig mer, men den är inte ett löst påstående.'),
  V('En rubrik lyder: ”Dinosaurie sedd vid fågelbord i Umeå!” Bilden visar en talgoxe. Vad är mest korrekt att säga?', 'Rubriken är skojig men stämmer på ett sätt, för fåglar är en gren av dinosaurierna.',
    [['Rubriken är helt fel, för alla dinosaurier dog ut och har inga släktingar kvar.','Vilken grupp levde vidare efter asteroiden?'],['Rubriken är helt rätt, för talgoxar såg likadana ut för 230 miljoner år sedan.','Hade fåglarna funnits lika länge som de första dinosaurierna?']],
    ['Vilka djur härstammar från dinosaurierna?','Fanns just talgoxar när de första dinosaurierna levde?'],
    'Forskare räknar fåglarna som en gren av dinosaurierna. Men själva arten talgoxe är mycket yngre. Rubriken använder det för att väcka intresse.'),
  T('Människan och schimpansen är släkt. Ingen av dem kommer från den andra. I stället kommer båda från en art som levde för flera miljoner år sedan. Vad kallas en sådan art? Skriv ordet som saknas: en gemensam …', 'förfader', ['förfadern','förfäder','anfader','förfar','förfadder','stamfader'],
    [['släkting','Människan och schimpansen är släktingar i dag. Vad kallas den som levde långt före dem båda?'],['kusin','Kusiner lever samtidigt. Vad kallas den som levde långt före?']],
    ['Ordet används också om släktingar som levde långt före en människas mormor och farfar.','Ordet börjar på för- och slutar på ett gammalt ord för pappa.'],
    'Den kallas en gemensam förfader. Därför finns både människor och schimpanser i dag. De är två grenar från samma stam.', 'Vad kallas en släkting som levde mycket långt före dig? Ordet börjar på för-.'),
  V('När asteroiden slog ner blev det mörkt och kallt. Många växter dog. En vanlig förklaring är att små djur därför klarade sig bättre än de största. Varför kan det vara så?', 'Små djur behöver mindre mat.',
    [['Små djur tycker om mörker och kyla.','Vad blev det brist på när växterna dog?'],['Små djur träffades inte av asteroiden.','Dog de flesta djuren av själva smällen eller av det som hände sedan?']],
    ['Vad händer med djuren när växterna dör?','Jämför hur mycket en mus och en elefant äter på en dag.'],
    'När det fanns lite mat räckte den längre för ett litet djur. Små djur kunde också gömma sig. Det betyder inte att alla små djur överlevde.'),
  V('Tiktaalik är en utdöd fisk med hals och kraftiga ben inuti fenorna. Forskarna som hittade den letade med flit i sten som var omkring 375 miljoner år gammal. Varför valde de just den åldern?', 'De trodde att djur började gå upp på land ungefär då.',
    [['De visste redan att Tiktaalik låg just i den stenen.','Kan man veta exakt var ett fossil ligger innan någon har hittat det?'],['De tyckte att den stenen var mjukast att gräva i.','Valde de efter ålder eller efter hur stenen kändes?']],
    ['Vad visste forskarna redan om äldre och yngre fossil?','I äldre sten fanns bara fiskar. I yngre sten fanns djur med fyra ben.'],
    'Forskarna använde det de redan visste för att gissa var ett sådant djur kunde finnas. När de letade på rätt plats hittade de det. Att en förutsägelse stämmer ger stöd åt förklaringen.')
];

omrade({ arskurs:'6', amne:'biologi', omrade:'natur-och-miljo', namn:'Natur och miljö',
  vadKanDu:[
    { del:MF, spar:1, uppgift:M1[0] },
    { del:KR, spar:1, uppgift:K1[2] },
    { del:LV, spar:1, uppgift:L1[4] },
    { del:MF, spar:2, uppgift:M2[3] },
    { del:KR, spar:2, uppgift:K2[3] },
    { del:LV, spar:2, uppgift:L2[0] },
    { del:LV, spar:2, uppgift:L2[5] },
    { del:KR, spar:3, uppgift:K3[1] }
  ],
  delar:{
    'biologi-ak6-biologisk-mangfald':{
      titel:'Biologisk mångfald',
      forklaring:[
        '[[Biologisk mångfald|biologisk mångfald]] betyder att livet i naturen är varierat. Den finns på tre sätt: många olika [[arter|art]], [[variation]] inom varje art och många olika [[naturtyper|naturtyp]].',
        'Mångfald är viktig. Insekter hjälper till med [[pollinering]], så att vi får frukt och bär. Våtmarker renar vatten. Om något ändras, till exempel vädret, är det bra att det finns många arter. Då kan några klara sig bättre än andra.',
        'Mångfalden minskar när en [[livsmiljö]] försvinner, när människor tar för mycket, när klimatet ändras, när gifter sprids eller när en [[invasiv art]] tränger undan andra. [[Rödlistan|rödlista]] visar vilka arter i Sverige som riskerar att försvinna eller snart kan komma att göra det.',
        'Det går att hjälpa till. Människor slår ängar, gräver våtmarker, lämnar döda träd och förbjuder farliga gifter. Flera arter har blivit vanligare igen.'
      ],
      exempel:{ titel:'Exempel: mångfald i en hage', steg:[
        'Jag tittar på en hage på tre sätt.',
        'Arter: Här finns prästkragar, enar, fjärilar, får och flera sorters skalbaggar. Det är många arter.',
        'Variation inom en art: Prästkragarna är inte helt lika. En del är höga och en del blommar tidigare.',
        'Naturtyper: Bredvid den torra backen finns en bäck och en liten skog.',
        'Hagen har alltså mångfald på alla tre sätten.',
        'Fåren äter gräs och små buskar. Därför växer hagen inte igen.'
      ] },
      ord:{
        'biologisk mångfald':'Variationen av liv: många arter, olikheter inom arterna och många naturtyper.',
        'art':'En sorts växt, djur eller svamp. Alla blåmesar är samma art.',
        'variation':'Att det finns olikheter, till exempel mellan djur av samma art.',
        'naturtyp':'Ett slags plats i naturen, till exempel äng, sjö, mosse eller barrskog.',
        'pollinering':'När pollen flyttas mellan blommor, ofta av insekter. Då kan växten få frukter och frön.',
        'livsmiljö':'Platsen där en art lever, med det den behöver.',
        'invasiv art':'En art som människor har flyttat till ett nytt område och som skadar naturen där.',
        'rödlista':'En lista som visar vilka arter som riskerar att försvinna eller snart kan komma att göra det.'
      },
      antal:8,
      spar:{ 1:M1, 2:M2, 3:M3 },
      skriv:{
        uppgift:'I en park finns en liten damm, högt gräs med blommor och en död ek som står säkert. Någon föreslår: ”Fyll igen dammen, ta bort eken och klipp allt gräs kort varje vecka.” Förklara hur förslaget skulle påverka den biologiska mångfalden, och föreslå något annat. Skriv 6–10 meningar.',
        checklista:['Jag förklarar vad biologisk mångfald är.','Jag skriver om minst en art eller grupp som skulle förlora sin livsmiljö.','Jag ger ett eget förslag och säger varför det är bra.','Jag har skrivit 6–10 meningar.'],
        exempel:'I dammen lever kanske trollsländor och grodor. Om den fylls igen …',
        modell:{
          1:'Biologisk mångfald är att det finns många olika arter. I dammen lever grodor. Om den fylls igen förlorar de sin livsmiljö. I det höga gräset finns blommor som humlor behöver. Jag tycker att dammen och eken ska vara kvar. Då kan både grodor och insekter leva i parken.',
          2:'Biologisk mångfald betyder att det finns många arter och många slags platser. Parken har i dag en damm, högt gräs och död ved. Om dammen försvinner har grodor och trollsländor ingenstans att lägga ägg. I den döda eken lever insekter och svampar som behöver gammal ved. När gräset klipps varje vecka hinner blommorna inte slå ut, och då får humlorna mindre mat. Mitt förslag är att bara klippa där man vill sitta eller leka. Resten kan slås en gång, i slutet av sommaren. Då får människor plats, men blommorna hinner släppa sina frön.',
          3:'Biologisk mångfald finns på tre sätt: många arter, variation inom arterna och många naturtyper. Förslaget skulle minska minst två av dem. Dammen, det höga gräset och den döda eken är tre olika livsmiljöer. Blir allt kort gräs finns bara en kvar, och då försvinner också arterna som behövde de andra. Grodor och trollsländor behöver vatten, och många skalbaggar behöver död ved. Humlorna skulle få färre blommor, och det kan märkas på fruktträden i närheten, eftersom de behöver pollinering. Samtidigt förstår jag att människor vill kunna spela boll i parken. Därför föreslår jag en klippt plan i mitten och högt gräs runt om, som slås i slutet av sommaren. En skylt vid eken kan berätta vilka som bor där.'
        }
      }
    },
    'biologi-ak6-naturens-kretslopp':{
      titel:'Naturens kretslopp',
      forklaring:[
        '[[Materia|materia]] är allt som saker är byggda av. I naturen försvinner den inte. Den går runt i ett [[kretslopp]] och används om och om igen.',
        'En [[producent]], till exempel gräs, gör sin egen näring av koldioxid och vatten med hjälp av solljus. En [[konsument]] äter växter eller andra djur. [[Nedbrytare|nedbrytare]], till exempel svampar, bakterier och maskar, lever av döda växter, döda djur och bajs.',
        'När nedbrytarna arbetar kommer [[näringsämnen|näringsämne]] ut i jorden och koldioxid ut i luften. Växter tar upp dem och bygger nya delar. Så börjar det om.',
        'Med [[energin|energi]] är det annorlunda. Den kommer från solen, används av allt levande och blir till slut värme. Den går inte runt. Därför måste solen lysa hela tiden.'
      ],
      exempel:{ titel:'Exempel: en tussilago i diket', steg:[
        'Tussilagon är en producent. Den bygger blad av koldioxid och vatten och tar upp kväve ur jorden.',
        'En snigel äter av bladen. Snigeln är en konsument. En del av bladet blir snigelns kropp och en del blir bajs.',
        'På hösten vissnar resten av bladen.',
        'Svampar och bakterier bryter ner bajset och de vissna bladen. De är nedbrytare.',
        'Kvävet kommer ut i jorden igen. Nästa vår tar en ny växt upp det.',
        'Kvävet har gått runt. Men ljuset som bladen använde kommer inte tillbaka. Den nya växten behöver nytt solljus.'
      ] },
      ord:{
        'materia':'Det som allt är byggt av. Materia tar plats och väger något.',
        'kretslopp':'När något går runt och kommer tillbaka till början.',
        'producent':'En växt eller alg som gör sin egen näring med solljus.',
        'konsument':'Ett djur som äter växter eller andra djur.',
        'nedbrytare':'Svampar, bakterier och smådjur som lever av döda växter, döda djur och bajs.',
        'näringsämne':'Ett ämne som växter behöver ur jorden, till exempel kväve eller fosfor.',
        'energi':'Det som behövs för att något ska hända, till exempel för att växa, röra sig och hålla värmen.'
      },
      antal:8,
      spar:{ 1:K1, 2:K2, 3:K3 },
      skriv:{
        uppgift:'En maskros växer i en hage med får. Förklara hur materian i maskrosen till slut kan bli en del av en ny växt. Förklara också varför solen behövs hela tiden. Skriv 6–10 meningar.',
        checklista:['Jag använder orden producent, konsument och nedbrytare.','Jag skriver vad som händer med näringsämnena.','Jag förklarar varför energin måste komma från solen hela tiden.','Jag har skrivit 6–10 meningar.'],
        exempel:'Maskrosen är en producent. En dag kommer ett får och …',
        modell:{
          1:'Maskrosen är en producent. Ett får äter upp den. Fåret är en konsument. Sedan bajsar fåret i hagen. Maskar och bakterier är nedbrytare, och de bryter ner bajset. Då kommer näringsämnen ut i jorden. En ny växt tar upp dem med rötterna. Solen måste lysa hela tiden, för energin går inte runt.',
          2:'Maskrosen är en producent, för den gör sin egen näring med solljus. När ett får äter maskrosen hamnar materian i fåret, som är en konsument. En del blir fårets kropp och en del blir bajs. Nedbrytare, till exempel skalbaggar och bakterier, bryter ner bajset. Då kommer näringsämnen ut i jorden igen. En ny växt kan ta upp dem med sina rötter. Materian går alltså runt. Energin gör inte det, för fåret använder den för att röra sig och hålla värmen. Därför måste solen ge växterna ny energi varje dag.',
          3:'Materian i maskrosen försvinner inte, men den byter plats många gånger. Maskrosen är en producent och har byggt sina blad av koldioxid, vatten och näringsämnen. Ett får äter den och är då konsument. En del av materian andas fåret ut som koldioxid, en del blir kropp och resten blir bajs. Nedbrytare i jorden lever av bajset. De släpper ut koldioxid i luften och lämnar näringsämnen, till exempel kväve, i marken. En klöver i närheten kan ta in koldioxiden med bladen och näringen med rötterna. Då har materia från maskrosen blivit klöver. Energin går en annan väg, eftersom både fåret och nedbrytarna gör om den till värme. Växter kan inte använda värmen till att göra ny näring, så utan sol skulle kretsloppet stanna.'
        }
      }
    },
    [LV]: {
      titel:'Livets utveckling',
      forklaring:[
        'Jorden är ungefär 4 600 miljoner år gammal. Livet började i vatten för minst 3 500 miljoner år sedan. Under mycket lång tid fanns bara små organismer, till exempel [[bakterier|bakterie]]. Djur, växter på land, dinosaurier och människor kom mycket senare.',
        'Arter förändras långsamt. Det kallas [[evolution]]. I en [[art]] är alla lite olika. De som passar bäst i sin miljö överlever oftare och får fler ungar. Ungarna ärver [[egenskaperna|egenskap]]. Efter många [[generationer|generation]] kan arten se annorlunda ut.',
        'Ett [[fossil]] är rester eller avtryck av något som levde för mycket länge sedan. Fossil visar hur djur och växter såg ut och var de levde. Men de visar inte allt. Mjuka djur blir sällan fossil.',
        'Likheter kan visa att arter är släkt. En människas arm, en vals fena och en fladdermus vinge har samma ben på samma platser. Det beror på att de har en gemensam [[förfader]]. Många arter som fanns förr är [[utdöda|utdöd]].'
      ],
      exempel:{ titel:'Exempel: Vad kan en gammal sten berätta?', steg:[
        'Fynd: I en sten finns ett avtryck av en ormbunke.',
        'Det jag ser: Bladets form syns tydligt. Stenen ligger på ett kalt berg.',
        'Det jag kan förstå: Ormbunkar växer på land och trivs där det är fuktigt.',
        'Slutsats: Platsen var troligen fuktig och grön när ormbunken levde.',
        'Det jag inte kan veta: Vilken färg bladet hade och vilka djur som åt av det.'
      ] },
      ord:{
        'bakterie':'En mycket liten organism som består av en enda cell.',
        'evolution':'Att arter förändras under många generationer.',
        'art':'En sorts djur, växt eller annan levande varelse.',
        'generation':'Alla som föds ungefär samtidigt. Barn, föräldrar och mor- och farföräldrar är tre generationer.',
        'fossil':'Rester eller avtryck av något som levde för mycket länge sedan.',
        'förfader':'En släkting som levde långt före oss.',
        'utdöd':'Finns inte kvar någonstans på jorden.',
        'asteroid':'En stor sten från rymden.',
        'skelett':'Alla ben i kroppen.',
        'organism':'En levande varelse, till exempel en växt, ett djur eller en bakterie.',
        'egenskap':'Något som kännetecknar en levande varelse, till exempel pälsens färg.',
        'härstamma':'Att komma från någon eller något som levde tidigare.'
      },
      antal:8,
      spar:{ 1:L1, 2:L2, 3:L3 },
      skriv:{
        uppgift:'Ett museum har fått en sten med ett fossil av en fisk. Stenen hittades högt uppe på ett berg. Skriv texten till skylten. Förklara vad ett fossil är, hur fisken kan ha blivit ett fossil och vad fyndet visar om platsen förr. Skriv 5–7 meningar.',
        checklista:['Jag förklarar vad ett fossil är.','Jag berättar hur fisken kan ha blivit ett fossil.','Jag skriver vad fyndet visar om platsen.','Jag har skrivit 5–7 meningar.'],
        exempel:'Den här fisken levde för … Ett fossil är … Fisken täcktes av …',
        modell:{
          1:'Den här fisken levde för många miljoner år sedan. Ett fossil är rester av något som levde förr. Fisken dog och sjönk till bottnen. Den täcktes av lera. Leran blev sten. Fyndet visar att berget en gång låg under vatten.',
          2:'Den här fisken levde för många miljoner år sedan. Ett fossil är rester eller avtryck av något som har levt för mycket länge sedan. När fisken dog täcktes den av lera på havets botten. Fler lager lade sig ovanpå, och till slut blev de sten. Fisken hittades högt uppe på ett berg. Därför vet vi att platsen låg under havet när fisken levde.',
          3:'Titta noga på fenorna och ryggraden, för de är många miljoner år gamla. Ett fossil är rester eller avtryck av något som levde för mycket länge sedan. Fisken dog och täcktes snabbt av lera, så att inget djur hann äta upp den. Lagren ovanpå tryckte ihop leran, och efter mycket lång tid blev den sten. Stenen hittades på ett berg, men fiskar lever i vatten. Därför måste platsen ha legat under vatten innan marken pressades uppåt. Vilken färg fisken hade kan fossilet däremot inte berätta.'
        }
      }
    }
  } });
})();
/* === SLUT: natur-och-miljo === */

/* === OMRÅDE: kropp-och-halsa === */
/* Biologi åk 6: Kropp och hälsa. */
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

/* Delen "Kroppen förändras": bara fakta. Inga frågor om elevens egen kropp, inga bilder av kroppar. */
const SPALT = TEXT('Skolsköterskans frågespalt',
  'I varje nummer av skolans tidning svarar skolsköterskan på frågor. Den här gången handlar de om puberteten.',
  'Varför spricker rösten? Struphuvudet växer och stämbanden blir längre. Det tar en tid för kroppen att vänja sig. Då kan rösten hoppa mellan ljust och mörkt. Efter ett tag blir den stadigare.',
  'Varför svettas man mer? Hormoner gör att kroppen svettas mer, och svetten kan börja lukta. Det är vanligt i alla kroppar. Många tvättar sig varje dag och använder deodorant.',
  'Varför kan humöret svänga? Hormoner kan påverka humöret, och det gäller alla. Men känslor kan också bero på annat, till exempel för lite sömn, ett bråk eller oro. Känns det jobbigt ofta är det bra att prata med en vuxen.',
  'Alla frågor är okej att ställa. Dörren till mitt rum är öppen varje dag efter lunch.');

const P1 = [
  V('Vad är det som startar puberteten?', 'Signaler från hjärnan',
    [['En viss födelsedag','Puberteten börjar vid olika ålder för olika personer. Var i kroppen börjar det?'],['Mer svett och finnar','Det är saker som kan hända under puberteten. Vad är det som sätter i gång dem?']],
    ['Vilken del av kroppen styr mycket av det som händer i de andra delarna?','Tänk på början av kedjan, innan det syns något på utsidan.'],
    'Hjärnan skickar signaler till äggstockarna eller testiklarna. Då börjar de göra könshormoner, och kroppen börjar förändras.'),
  V('Ett faktablad har rubriken ”Händer i alla kroppar”. Vilken rad passar där?', 'Hår börjar växa under armarna.',
    [['Den första mensen kommer.','Finns det en livmoder i alla kroppar?'],['Testiklarna börjar göra spermier.','Finns det testiklar i alla kroppar?']],
    ['Vilken av förändringarna behöver inte en livmoder eller testiklar?','Läs rubriken igen. Raden ska stämma för alla sorters kroppar.'],
    'Hår under armarna växer i alla kroppar under puberteten. Mens hör till en kropp med livmoder, och spermier görs i testiklar.'),
  T('Rösten blir mörkare under puberteten. Ibland hoppar den mellan ljust och mörkt en tid. Vad kallas det?', 'målbrott', ['målbrottet','ett målbrott','målbrotten','i målbrottet'],
    [['heshet','Hes kan man bli av till exempel en förkylning. Vad heter det när rösten förändras under puberteten?'],['pubertet','Puberteten är hela tiden då kroppen förändras. Vad heter just det som händer med rösten?']],
    ['Vad gör stämbanden när de blir längre?','Den första delen av ordet är ett gammalt ord för röst eller språk. Den andra delen liknar ordet ”bryta”.'],
    'Det kallas målbrott. Rösten blir mörkare i alla kroppar, men mest i en killkropp.', 'Vad heter det när rösten förändras under puberteten?'),
  V('Varifrån kommer blodet vid mens?', 'Från livmodern',
    [['Från urinblåsan','Där samlas urinen, och den har en egen väg ut. Vilket organ bygger upp en slemhinna och stöter ut den igen?'],['Från ett sår','Mens kommer inte av att något har skadats. Vilket organ bygger upp en slemhinna och stöter ut den igen?']],
    ['Var byggs den mjuka slemhinnan upp?','Mensen kommer ut genom slidan. Men var i kroppen börjar den?'],
    'I livmodern byggs en mjuk slemhinna upp. När den inte behövs stöts den ut med lite blod genom slidan. Inget har gått sönder.'),
  V('Någon har hört att mens är farligt, eftersom det kommer blod. Vad säger fakta?', 'Mens är vanligt och ofarligt.',
    [['Mens är en sjukdom som går över.','En sjukdom är något man blir frisk från. Vad är mens för något?'],['Mens betyder att något har skadats.','Blod kommer ofta från sår. Men vad är det livmodern gör vid mens?']],
    ['Vad gör livmodern när slemhinnan inte behövs?','Tänk på hur många människor i världen som har mens. Är det något ovanligt?'],
    'Mens är en vanlig del av livet i en kropp med livmoder. Det kommer ganska lite blod. Om mensen gör mycket ont eller varar länge kan man prata med skolsköterskan och få hjälp.'),
  V('En elev undrar om man kan vara med på idrotten och bada när man har mens. Vad stämmer?', 'Ja, om man vill.',
    [['Nej, inte så länge mensen varar.','Mens är ingen sjukdom. Vad finns det för saker som tar hand om blodet?'],['Nej, för man måste vila.','En del vill vila om det gör ont. Men måste alla göra det?']],
    ['Vad finns det för olika mensskydd?','Skilj på vad man måste och vad man får välja själv.'],
    'Man kan röra på sig och idrotta med alla sorters mensskydd. Man kan bada med tampong eller menskopp. Har man ont eller undrar över mensskydd kan man fråga skolsköterskan.'),
  V('Varför är det vanligt att få finnar under puberteten?', 'Huden gör mer fett än förut.',
    [['Huden blir smutsigare än förut.','Finnar är inget tecken på att någon är smutsig. Vad gör hormonerna med huden?'],['Huden blir torrare än förut.','Det är nästan tvärtom. Vad gör hormonerna med huden?']],
    ['Vad är det som ändras i huden när hormonerna kommer?','Finnar börjar i små gångar i huden som täpps till. Vad kan täppa till dem?'],
    'Hormoner gör att huden bildar mer fett. Då kan små gångar i huden täppas till, och det blir finnar. Det kan hända i alla kroppar.'),
  V('En elev i en berättelse undrar över puberteten och vill fråga någon i skolan som kan mycket om kroppen. Vem är bäst att gå till?', 'Skolsköterskan',
    [['En äldre elev i åk 9','En äldre elev kan vara snäll att prata med. Men vem har utbildning om kroppen?'],['Någon i en okänd chatt','I en okänd chatt vet man inte vem som svarar. Vem i skolan har utbildning om kroppen?']],
    ['Vem i skolan har utbildning om kropp och hälsa?','Den personen brukar ha ett eget rum där man kan prata ostört.'],
    'Skolsköterskan kan mycket om kroppen och är van vid alla sorters frågor. Man kan också prata med kuratorn eller en annan vuxen som man litar på.'),
  O('Vad händer i livmodern före och under en mens? Ordna händelserna.', ['Slemhinnan stöts ut med lite blod.','En mjuk slemhinna byggs upp.','Ägget har inte blivit befruktat, och slemhinnan behövs inte.'], 'BCA',
    ['Vad måste finnas innan något kan stötas ut?','Fråga vid varje rad: Vad har hänt precis innan?'],
    'Först byggs slemhinnan upp (B). Ägget blir inte befruktat, så slemhinnan behövs inte (C). Då stöts den ut med lite blod (A). Det är mens. Sedan börjar det om.', 'Vad måste livmodern ha gjort allra först?')
];
const P2 = [
  V('Vad är orsaken till att rösten kan hoppa mellan ljust och mörkt en tid?', 'Stämbanden har blivit längre.',
    [['Rösten har använts för mycket.','Då kan man bli hes. Vad skriver skolsköterskan om struphuvudet?'],['Humöret har börjat svänga.','Det är en annan fråga i spalten. Vad händer i halsen?']],
    ['Vilken del av kroppen gör ljudet när man talar?','Leta i svaret om rösten. Vad är det som växer?'],
    'När struphuvudet växer blir stämbanden längre. Då blir rösten mörkare. Medan kroppen vänjer sig kan rösten hoppa.', SPALT),
  V('Ett barn i en bok har varit ledset nästan varje dag i flera veckor. Vilket råd stämmer med frågespalten?', 'Prata med en vuxen om det.',
    [['Vänta, för det är säkert hormonerna.','Hormoner kan påverka. Men vad mer kan känslor bero på, enligt spalten?'],['Låt ingen märka hur det känns.','Vad säger spalten att man kan göra när det känns jobbigt ofta?']],
    ['Vad skriver skolsköterskan om känslor som är jobbiga ofta?','Läs hela svaret om humöret, även de sista meningarna.'],
    'Humöret kan svänga under puberteten, men känslor kan också bero på annat. När det känns jobbigt ofta är det bra att prata med en vuxen, till exempel kuratorn eller skolsköterskan.', SPALT),
  N('I en faktabok finns ett exempel på tiden mellan två mens. Den ena börjar den 3 maj och nästa börjar den 1 juni. Maj har 31 dagar. Hur många dagar är det från den 3 maj till den 1 juni?', 29,
    [[28,'Då kommer man till den 31 maj. Vilken dag är det frågan gäller?'],[30,'Prova att räkna dagarna från den 3 maj till den 4 maj. Hur många blir det?'],[31,'Så många dagar har hela maj. Från vilket datum ska man räkna?']],
    ['Hur många dagar är det från den 3 maj till den 31 maj?','Räkna först till slutet av maj. Lägg sedan till det som är kvar till den 1 juni.'],
    'Från den 3 maj till den 31 maj är det 28 dagar. Sedan är det en dag till den 1 juni, alltså 29 dagar. Oftast är det 21–35 dagar mellan två mens. De första åren kan det variera mycket.'),
  V('Vad har äggstockar och testiklar gemensamt?', 'De gör könshormoner.',
    [['De finns i alla kroppar.','En del kroppar har äggstockar och en del har testiklar. Vad gör båda när hjärnan skickar signaler?'],['De gör spermier.','Det gäller bara testiklarna. Vad gör båda när hjärnan skickar signaler?']],
    ['Vad händer i båda när puberteten startar?','Tänk på ämnena som följer med blodet och får kroppen att förändras.'],
    'Både äggstockar och testiklar börjar göra könshormoner när hjärnan skickar signaler. Hormonerna gör att kroppen förändras.'),
  V('I en faktabok står det: ”Sädesuttömning kan hända när man sover. Man behöver inte vara orolig för det.” Varför kan boken skriva så?', 'Det är vanligt och ofarligt.',
    [['Det händer bara en gång i livet.','En sådan gräns finns inte. Vad är det för något som kommer ut, och är det farligt?'],['Det visar att puberteten är slut.','Testiklarna börjar göra spermier under puberteten. Betyder det att den är slut?']],
    ['Vad är det som kommer ut genom penisen vid en sädesuttömning?','Boken vill lugna den som läser. Vad kan läsaren behöva veta?'],
    'Vid sädesuttömning kommer sperma ut genom penisen. Under puberteten är det vanligt att det händer under sömnen. För en del händer det bara någon enstaka gång, eller inte alls. För andra händer det under flera år. Allt det är okej.'),
  V('På ett faktablad står det: ”Puberteten börjar oftast någon gång mellan 8 och 14 år.” Vad betyder ”oftast” här?', 'För en del börjar den tidigare eller senare.',
    [['Alla har börjat senast den dag de fyller 14.','Då hade det stått ”alltid”. Vad säger ordet ”oftast”?'],['De flesta börjar samma år som sina klasskamrater.','Mellan 8 och 14 är det sex år. Vad säger det om när olika personer börjar?']],
    ['Vad är skillnaden mellan ”oftast” och ”alltid”?','Tänk på vad som gäller för dem som inte räknas in i ”oftast”.'],
    '”Oftast” betyder att det gäller de flesta, men inte alla. Alla kroppar har sin egen takt. Den som undrar över en tidig eller sen pubertet kan prata med skolsköterskan.'),
  V('Ett barn i en berättelse är 11 år och vill prata med en vuxen i telefon en kväll. Barnet vill inte säga sitt namn. Vart passar det bäst att ringa?', 'BRIS, 116 111',
    [['Larmnumret 112','Dit ringer man när det är akut fara. Vart ringer barn som vill prata?'],['Skolans växel','På kvällen är skolan ofta stängd. Vart kan barn ringa även då?']],
    ['Finns det ett telefonnummer som är till just för barn och unga?','Barnet är inte i fara men vill prata med en vuxen som lyssnar.'],
    'BRIS 116 111 är till för alla under 18 år. Man behöver inte säga vad man heter. Man kan prata om stort och smått, även om kroppen.'),
  V('Puberteten börjar i en tjejkropp. Vilken av förändringarna brukar komma först?', 'Brösten börjar växa.',
    [['Den första mensen kommer.','Mensen brukar komma ungefär två år efter något annat. Vad är det?'],['Kroppen har vuxit klart på längden.','Det händer mot slutet av puberteten. Vad brukar komma i början?']],
    ['Vad brukar hända ungefär två år före den första mensen?','Tänk på en förändring som sker långsamt, under flera år.'],
    'I en tjejkropp är det oftast brösten som börjar växa först. Den första mensen kommer ungefär två år senare. Ordningen kan vara lite olika för olika personer.'),
  V('Vårdguiden 1177 använder orden tjejkropp och killkropp. Vad berättar de orden?', 'Något om hur kroppen fungerar',
    [['Vem personen är','Orden slutar på ”kropp”. Kan de säga hur någon känner sig eller ser på sig själv?'],['Vad personen är bra på','Kan man veta det genom att veta vilken kropp någon har? Vad handlar orden om?']],
    ['Vilket ord finns i slutet av båda orden?','Skilj på kroppen och på hur en person känner och ser på sig själv.'],
    'Orden handlar bara om kroppen, till exempel om den har livmoder eller testiklar. En del kroppar passar inte in i något av orden. Vem man är vet bara personen själv.')
];
const P3 = [
  N('En klass ska rätta ett faktablad. Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Vilken del av kroppen skickar signaler till äggstockarna eller testiklarna?'],[2,'Vad gör hormonerna med huden? Gäller det bara en del kroppar?'],[4,'Stämband blir längre i alla kroppar. Var ändras rösten mest?']],
    ['Vilka ord i meningarna lovar för mycket, till exempel ”alltid” eller ”exakt”?','Pröva varje mening mot det som är vanligt de första åren.'],
    'Mening 3 stämmer inte. Oftast är det 21–35 dagar mellan två mens, och i början kan det variera mycket. Det är vanligt.', { ...RADER('Puberteten startar med signaler från hjärnan.','Finnar kan komma i alla kroppar.','Mensen kommer med exakt lika många dagar emellan från början.','Rösten blir mörkare i alla kroppar, men mest i en killkropp.'), instr:'Skriv meningens nummer.' }),
  V('I en gammal bok står det: ”Vid mens förlorar kroppen mycket blod.” 1177 skriver att det är ungefär en halv deciliter under hela mensen. En vuxen kropp har flera liter blod. Vad är bäst att ändra i boken?', 'Skriv att kroppen klarar det bra, för det är en liten del.',
    [['Skriv att det inte kommer något blod, så att ingen blir rädd.','En text kan vara lugn och ändå stämma. Hur mycket blod är det egentligen?'],['Låt meningen stå kvar, för en halv deciliter är nästan allt blod.','Jämför en halv deciliter med flera liter. Hur stor del är det?']],
    ['Är en halv deciliter mycket eller lite jämfört med flera liter?','Den nya meningen ska både stämma och hjälpa den som läser.'],
    'En halv deciliter är lite jämfört med allt blod i kroppen. Meningen i boken kan göra någon rädd i onödan. Den som blöder mycket mer än så kan få hjälp av skolsköterskan eller vården.'),
  V('Jämför mens och sädesuttömning. Vad stämmer om båda?', 'De är vanliga delar av puberteten.',
    [['De kommer från livmodern.','Det gäller den ena. Varifrån kommer spermierna i den andra?'],['De har en ungefärlig tid mellan gångerna.','Mens kommer oftast med 21–35 dagar emellan. Finns det en sådan tid för sädesuttömning?']],
    ['Vilka kroppar gäller det, och vad är det som kommer ut?','Pröva varje svar på mens först och på sädesuttömning sedan. Det måste stämma båda gångerna.'],
    'Mens kommer från livmodern, och sädesuttömning är när sperma kommer ut genom penisen. De är olika saker, men båda är vanliga, ofarliga delar av puberteten.'),
  V('En skoltidning ska ha en rubrik till en artikel om puberteten. Vilken rubrik stämmer med fakta?', 'Alla kroppar har sin egen takt',
    [['Så ser en tolvårig kropp ut','Ser alla kroppar likadana ut vid samma ålder? Vad säger fakta?'],['Klar med puberteten vid fjorton','Puberteten pågår ofta i fyra till sex år. Hur gamla kan de vara som är mitt i den vid fjorton?']],
    ['Vad är olika mellan människor när det gäller puberteten?','Pröva rubrikerna: Stämmer den för alla som läser tidningen?'],
    'Puberteten börjar vid olika ålder och pågår ofta i fyra till sex år. Därför finns det inget rätt sätt att se ut vid en viss ålder.'),
  V('En elev har gjort en tabell till klassrummets vägg. En rad måste rättas. Vilken?', 'Raden om UMO.se',
    [['Raden om skolsköterskan','Skolsköterskan har utbildning om kropp och hälsa. Vilken ålder står det i de andra raderna?'],['Raden om BRIS','BRIS är till för alla under 18 år. Vilken ålder står det i de andra raderna?'],['Raden om 1177','1177 har fakta om kropp och hälsa för alla. Vilken ålder står det i de andra raderna?']],
    ['Vilka åldrar är de olika ställena till för?','Tänk på vem som brukar ha frågor om puberteten och ungdomstiden. Stämmer åldrarna med det?'],
    'UMO.se är en webbplats för unga från 13 till 25 år. Den som är yngre kan prata med skolsköterskan, kuratorn, en annan vuxen eller BRIS.',
    TABELL('Vart kan man vända sig?', ['Vart?','Vad?'], [['Skolsköterskan','svarar på frågor om kroppen'],['BRIS 116 111','lyssnar på alla under 18 år'],['UMO.se','fakta för barn under 10 år'],['1177','fakta och råd om hälsa']])),
  O('Hur får hormoner kroppen att förändras? Ordna stegen.', ['Hormonerna följer med blodet runt i kroppen.','Äggstockarna eller testiklarna börjar göra könshormoner.','Kroppen börjar förändras på flera ställen.','Hjärnan skickar signaler.'], 'DBAC',
    ['Varifrån kommer den allra första signalen?','Något måste göras innan det kan följa med blodet. Vad är det?'],
    'Hjärnan skickar signaler (D). Äggstockarna eller testiklarna gör könshormoner (B). Hormonerna följer med blodet (A). Därför kan både hud, hår och röst förändras (C).', 'Vad måste hända innan hormonerna kan följa med blodet?'),
  V('Ett faktablad berättar om två påhittade personer. För den ena började puberteten vid 9 år och för den andra vid 13 år. Vilken slutsats är rimlig?', 'Båda är inom det som är vanligt.',
    [['Den som började vid 13 har missat något.','Puberteten börjar oftast någon gång mellan 8 och 14 år. Var ligger 13?'],['Båda blir färdiga samma år.','Hur länge brukar puberteten pågå? Vad betyder det när starten är olika?']],
    ['Mellan vilka åldrar brukar puberteten börja?','Jämför båda åldrarna med det som brukar gälla.'],
    'Puberteten börjar oftast någon gång mellan 8 och 14 år. Både 9 och 13 är vanliga åldrar. Ingen start är bättre än någon annan. En del börjar tidigare eller senare än så. Den som undrar kan prata med skolsköterskan.'),
  V('I en film säger någon: ”Man kan bestämma själv när puberteten ska börja.” Vad är bäst att svara?', 'Det går inte, för det mesta har man ärvt.',
    [['Det går inte, för alla börjar samma år.','Börjar alla vid samma ålder? Vad säger fakta om 8 till 14 år?'],['Det går, om ens kompisar redan har börjat.','Kompisar kan påverka vad man gör. Kan de påverka hjärnans signaler?']],
    ['Vad startar puberteten, och kan man styra det med viljan?','Tänk på vad man får med sig från födseln.'],
    'När puberteten börjar beror till stor del på det man har ärvt. Man kan inte bestämma det själv. Därför är det heller ingens fel eller förtjänst.'),
  V('Ett faktablad om puberteten slutar så här: ”Fler frågor? Sök på nätet.” Hur kan slutet bli bättre?', 'Lägg till en vuxen att prata med, till exempel skolsköterskan.',
    [['Skriv att man får svar på alla sina frågor när man blir vuxen.','Många undrar nu. Vem kan svara redan i dag?'],['Skriv att det är bäst att hålla frågor om kroppen för sig själv.','Alla frågor om kroppen är okej. Vem är van att svara på dem?']],
    ['Vad kan en person ge som en sökning på nätet inte kan?','På nätet finns både sant och osant. Vem i skolan kan hjälpa till att reda ut det?'],
    'På nätet är det inte alltid så att uppgifterna stämmer. En vuxen man litar på, skolsköterskan eller kuratorn kan både svara och lyssna. Ett bra slut visar också att alla frågor är okej.')
];

const PU = 'biologi-ak6-puberteten';
omrade({ arskurs:'6', amne:'biologi', omrade:'kropp-och-halsa', namn:'Kropp och hälsa',
  vadKanDu:[
    { del:PU, spar:1, uppgift:P1[0] },
    { del:PU, spar:1, uppgift:P1[3] },
    { del:PU, spar:2, uppgift:P2[3] },
    { del:PU, spar:2, uppgift:P2[5] },
    { del:PU, spar:3, uppgift:P3[2] },
    { del:PU, spar:3, uppgift:P3[5] }
  ],
  delar:{
    'biologi-ak6-puberteten':{
      titel:'Kroppen förändras',
      forklaring:[
        '[[Puberteten|pubertet]] är åren när kroppen förändras från barn till vuxen. Hjärnan skickar signaler till [[äggstockarna|äggstock]] eller [[testiklarna|testikel]], som börjar göra [[könshormoner|hormon]]. Puberteten börjar oftast någon gång mellan 8 och 14 år och pågår ofta i 4–6 år. Alla utvecklas i sin egen takt, och det finns inget rätt sätt att se ut.',
        'Mycket är lika i alla kroppar: man växer snabbare, svettas mer och kan få finnar. Hår växer under armarna och vid [[könsorganen|könsorgan]]. Rösten blir mörkare, och det kallas [[målbrott]]. Humöret kan svänga. Orden tjejkropp och killkropp handlar bara om kroppen. De säger inte vem man är. Alla kroppar passar inte in i något av orden, och det är också okej.',
        'I en tjejkropp växer brösten, och efter ungefär två år kommer den första [[mensen|mens]]. Den varar oftast 3–6 dagar, och det är oftast 21–35 dagar mellan två mens. I en killkropp växer penis och testiklar. Testiklarna börjar göra [[spermier|spermie]], och man kan få [[sädesuttömning]], ofta när man sover. Allt detta är vanligt och ofarligt.',
        'Alla frågor om kroppen är okej. Man kan prata med en vuxen man litar på, skolsköterskan eller kuratorn. Fakta finns på 1177.se. BRIS har telefon 116 111 för alla under 18 år. UMO.se är till för unga från 13 år.'
      ],
      exempel:{ titel:'Exempel: från hormon till svett', steg:[
        'Frågan: Varför svettas man mer under puberteten?',
        'Hjärnan skickar signaler, och kroppen börjar göra mer hormoner.',
        'Hormonerna följer med blodet till huden.',
        'Där finns svettkörtlar, små organ som gör svett. De börjar arbeta mer, och svetten kan börja lukta.',
        'Gäller det bara en del? Nej, det är vanligt i alla kroppar.',
        'Svaret: Man svettas mer eftersom hormoner påverkar svettkörtlarna. Det är en vanlig del av puberteten.'
      ] },
      ord:{
        'pubertet':'Åren när kroppen förändras från barn till vuxen.',
        'hormon':'Ett ämne som följer med blodet och ger signaler till kroppen. Könshormoner gör att kroppen förändras i puberteten.',
        'äggstock':'Ett organ där ägg mognar. Där görs också könshormoner. En tjejkropp har oftast två.',
        'testikel':'Ett organ där spermier och könshormoner görs. En killkropp har oftast två. De ligger i pungen.',
        'könsorgan':'Organ i underlivet, till exempel penis, testiklar, slida och livmoder.',
        'stämband':'Två band i struphuvudet, i halsen. De gör ljud när man talar.',
        'mensskydd':'Saker som tar hand om blodet vid mens, till exempel binda, menstrosa, tampong eller menskopp.',
        'målbrott':'När rösten förändras och blir mörkare.',
        'livmoder':'Ett organ i magen på en tjejkropp. Där kan ett barn växa. Från livmodern kommer mensen.',
        'slemhinna':'En mjuk, fuktig hinna inne i kroppen. I livmodern byggs den upp och stöts ut vid mens.',
        'mens':'När livmoderns slemhinna kommer ut med lite blod genom slidan. Det händer när ägget inte har blivit befruktat.',
        'befruktat':'Ett ägg är befruktat när en spermie har kommit in i det. Då kan det bli ett barn.',
        'slida':'Den mjuka gången från livmodern och ut.',
        'spermie':'En mycket liten cell som görs i testiklarna. Spermierna finns i en vätska som heter sperma.',
        'sädesuttömning':'När sperma kommer ut genom penisen. Det kallas också utlösning.'
      },
      antal:8,
      spar:{ 1:P1, 2:P2, 3:P3 },
      skriv:{
        uppgift:'Skolan ska göra ett faktablad om puberteten för elever i åk 5. Skriv texten. Berätta vad som startar puberteten, några saker som förändras i kroppen och vart man kan vända sig med frågor. Skriv om kroppar i allmänhet, inte om någon särskild person. Skriv 6–10 meningar.',
        checklista:['Jag skriver vad som startar puberteten.','Jag skriver om minst två förändringar.','Jag skriver att alla har sin egen takt och vem man kan prata med.','Jag har skrivit 6–10 meningar.'],
        exempel:'Puberteten är åren när kroppen förändras från barn till vuxen. Den startar när …',
        modell:{
          1:'I puberteten förändras kroppen från barn till vuxen. Den startar när hjärnan skickar signaler. Då gör kroppen hormoner. Man kan svettas mer och få finnar. Det är vanligt i alla kroppar. Alla har sin egen takt. Den som undrar kan fråga skolsköterskan.',
          2:'Puberteten är åren när kroppen förändras från barn till vuxen. Den startar när hjärnan skickar signaler till äggstockarna eller testiklarna. De börjar göra könshormoner. I alla kroppar växer man snabbare, svettas mer och får hår under armarna. I en tjejkropp kommer mens, och i en killkropp börjar testiklarna göra spermier. Puberteten börjar oftast någon gång mellan 8 och 14 år. Alla har sin egen takt, och ingen takt är bättre än någon annan. Den som har frågor kan prata med skolsköterskan, kuratorn eller en annan vuxen.',
          3:'Under puberteten förändras kroppen från barn till vuxen. Allt börjar i hjärnan, som skickar signaler till äggstockarna eller testiklarna. Där görs könshormoner, som följer med blodet runt i kroppen. Därför kan så olika saker som hud, hår och röst förändras under samma tid. En del händer i alla kroppar, till exempel att man svettas mer och att rösten blir mörkare. Annat beror på vilka organ kroppen har: mens kommer från livmodern, och spermier görs i testiklarna. När puberteten börjar är till stor del ärftligt, så två lika gamla personer kan ha kommit olika långt. Det finns alltså ingen rätt tid. Alla frågor är okej, och skolsköterskan och kuratorn är vana att svara på dem. Man kan också ringa BRIS på 116 111.'
        }
      }
    }
  } });
})();
/* === SLUT: kropp-och-halsa === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Biologi åk 6: Systematiska undersökningar och granskning av information. */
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

const FRYSA = TEXT('Blir man förkyld av att frysa?',
  'Många har hört att man blir förkyld av att gå ut utan mössa. Men stämmer det?',
  'Vårdguiden 1177 skriver att en förkylning nästan alltid beror på ett virus. Det sprids när någon hostar eller nyser, eller via händerna.',
  'Ändå är fler förkylda på vintern. En orsak kan vara att många är inomhus, nära varandra. Då sprids virus snabbare.',
  'Forskare har undersökt om kyla ändå spelar någon roll. I en undersökning fick 90 personer sitta med fötterna i kallt vatten. 90 andra satt med fötterna i en tom balja. Dagarna efter kände sig 13 i den första gruppen förkylda, och 5 i den andra.',
  'Forskarna tror att en del redan hade virus i kroppen utan att märka det. Äldre undersökningar, där forskarna gav människor virus och sedan kylde ner dem, hittade inget samband. Därför behövs fler undersökningar.');
const HANDER = TABELL('Förkylda elever under en vinter', ['Klass','Tvättade händerna','Förkylda'], [['6A','före varje måltid','14'],['6B','som vanligt','22']]);

const H1 = [
  V('Elias glömde mössan och frös på väg till skolan. Två dagar senare var Elias förkyld. Någon säger att det berodde på mössan. Vad måste finnas för att man ska bli förkyld?', 'Ett virus',
    [['En kall vind','Kan en vind göra någon förkyld helt själv? Vad är det som sprids när någon nyser?'],['Snö på marken','Man kan bli förkyld på sommaren också. Vad är det som sprids när någon nyser?']],
    ['Vad är det som smittar från en person till en annan?','Fundera på varför man ska hosta i armvecket.'],
    'En förkylning beror nästan alltid på ett virus. Elias kan ha fått det av någon annan flera dagar före den kalla morgonen. Två saker hände efter varandra, men den ena behöver inte vara orsak till den andra.'),
  V('Ett påstående är: ”Fler tvättade händer ger färre förkylningar.” Vad av det här är ett belägg?', 'Forskare räknade förkylda i skolor med mer och mindre handtvätt.',
    [['De flesta i klassen säger att de redan visste att det var så.','Att många tror något visar inte att det stämmer. Vem har undersökt saken?'],['Det står med stora bokstäver på en affisch i skolans trapphus.','En affisch kan påstå vad som helst. Vem har undersökt saken?']],
    ['Vad är skillnaden mellan att säga något och att visa det?','Leta efter det svar där någon har tagit reda på hur det blev.'],
    'Ett belägg är något som visar att påståendet stämmer, till exempel en undersökning. Att många tror något, eller att det står på en affisch, är inget belägg.'),
  V('Maja har fått ett lyckoarmband som sägs ge god sömn. Första natten sover Maja gott. Vad behöver man veta för att kunna säga något om armbandet?', 'Hur Maja sover utan armbandet',
    [['Hur armbandet ser ut','Utseendet säger inget om sömnen. Vad kan man jämföra den goda natten med?'],['Hur Maja fick armbandet','Det säger inget om sömnen. Vad kan man jämföra den goda natten med?']],
    ['Kan Maja ha sovit gott ändå?','Tänk på vad som var annorlunda den här natten och vad man kan jämföra med.'],
    'Maja kanske sover gott de flesta nätter. Utan något att jämföra med vet man inte om armbandet gjorde någon skillnad. En enda natt är också för lite.'),
  V('I en film berättar en person att en viss örtdryck är bra mot trötthet. Personen får betalt av företaget som säljer drycken. Varför är det viktigt att veta?', 'Personen kan ha andra skäl än fakta.',
    [['Personen måste ha provat drycken noga.','Kan man få betalt för en film utan att ha undersökt något? Vad vill företaget?'],['Då är allt i filmen påhittat.','Något kan stämma även om någon får betalt. Vad är det man ska vara försiktig med?']],
    ['Vad vill företaget att de som ser filmen ska göra?','Det behöver inte vara osant. Men tänk på varför personen säger det.'],
    'Den som får betalt vill gärna att det låter bra. Påståendet kan ändå stämma, men man behöver belägg från någon som inte tjänar på det.'),
  V('En tidning skriver: ”De flesta barn blir pigga av morgonbad.” Den hade frågat 20 barn i en simklubb. Varför säger det inte så mycket om alla barn?', 'Bara barn som simmar blev tillfrågade.',
    [['Barn kan inte svara på frågor om bad.','Barn kan berätta vad de tycker. Vilka barn var det som fick frågan?'],['Tidningen borde ha frågat om kvällsbad.','Påståendet handlar om morgonbad. Vilka barn var det som fick frågan?']],
    ['Vilka barn fick frågan?','Tänk på barn som inte tycker om att bada. Fanns de med?'],
    'Barn i en simklubb tycker troligen om att bada. Därför kan man inte veta vad andra barn hade svarat. Det spelar roll vilka som blir tillfrågade.'),
  V('Noah läste i svagt ljus en kväll. Ögonen kändes trötta. Nästa morgon kändes de som vanligt. Vad passar bäst med det som hände?', 'Ögonen blev trötta en stund.',
    [['Ögonen blev skadade för alltid.','Hur kändes ögonen nästa morgon? Vad säger det?'],['Ögonen påverkades inte alls.','Hur kändes ögonen på kvällen? Vad säger det?']],
    ['Hur kändes ögonen på kvällen, och hur kändes de på morgonen?','Välj det svar som stämmer med båda tiderna.'],
    'Svagt ljus kan göra ögonen trötta, men det går över när de får vila. Ögonläkare säger att det inte finns belägg för att ögonen tar skada av det.'),
  T('Amira undrar var en uppgift om sömn kommer ifrån. Det kan vara en person, en bok eller en webbsida. Vad kallas det med ett ord?', 'källa', ['källan','en källa','källor','källorna'],
    [['belägg','Belägg är det som visar att uppgiften stämmer. Vad kallas stället den kommer ifrån?'],['påstående','Det är själva uppgiften. Vad kallas stället den kommer ifrån?'],['författare','En författare har skrivit texten. Vilket ord passar även för en webbsida eller en person?']],
    ['Vad kan man skriva sist i ett arbete, så att andra ser var man har läst?','Samma ord används om en plats där vatten kommer upp ur marken.'],
    'Var en uppgift kommer ifrån kallas källa. När man vet källan kan man fråga hur den vet det.', 'Vad kallas stället som en uppgift kommer ifrån?'),
  N('Klasserna har lika många elever. Hur många färre var förkylda i 6A än i 6B?', 8,
    [[14,'Så många var förkylda i 6A. Hur många var det i 6B?'],[22,'Så många var förkylda i 6B. Hur många var det i 6A?'],[36,'Du har lagt ihop klasserna. Hur får man reda på hur många färre?']],
    ['Vilken kolumn visar antalet förkylda?','Läs av talet för varje klass. Räkna ut skillnaden.'],
    '22 − 14 = 8. Det var 8 färre förkylda i 6A. Men två klasser är inte så många. Därför behövs fler undersökningar för att vara säker.', HANDER),
  O('Hur granskar man ett påstående? Ordna stegen.', ['Jämföra vad flera källor säger.','Läsa eller höra ett påstående.','Bestämma vad man tror, och hur säker man är.','Fråga vem som säger det och hur de vet det.'], 'BDAC',
    ['Vad måste finnas innan man kan granska något?','Man börjar nära påståendet och söker sig sedan utåt. Vad gör man när man har all fakta?'],
    'Först möter man påståendet (B). Sedan frågar man vem som säger det och hur de vet det (D). Därefter jämför man flera källor (A). Till sist bestämmer man vad man tror (C).', 'Kan man bestämma sig innan man har letat efter belägg?')
];
const H2 = [
  V('Vad är en möjlig förklaring till att fler är förkylda på vintern, enligt texten?', 'Folk är närmare varandra inomhus.',
    [['Virus bildas i den kalla luften.','Hur sprids virus, enligt texten? Vad gör människor annorlunda på vintern?'],['Folk glömmer mössan oftare.','Det är det som många har hört. Vad skriver 1177 att en förkylning beror på?']],
    ['Hur sprids ett virus från en person till en annan?','Läs tredje stycket. Vad gör människor annorlunda på vintern?'],
    'Virus sprids snabbare när många är nära varandra i samma rum. Kyla och förkylning kommer alltså ofta samtidigt, men det betyder inte att kylan är hela orsaken.', FRYSA),
  V('Varför lät forskarna 90 personer sitta med fötterna i en tom balja?', 'För att se hur många som blir förkylda ändå.',
    [['För att de skulle slippa bli förkylda.','Ingen visste i förväg vilka som skulle bli förkylda. Vad kan man jämföra med den gruppen?'],['För att vattnet inte räckte till alla.','Forskarna delade upp personerna med flit. Vad kan man jämföra med den gruppen?']],
    ['Vad hade man vetat om det bara fanns en grupp?','I den gruppen blev 5 förkylda. Vad säger det talet?'],
    'Gruppen med tom balja är en jämförelsegrupp. Där blev 5 förkylda, fast de inte hade kalla fötter. Utan den hade man kunnat tro att alla 13 blev förkylda av kylan.', FRYSA),
  V('Dagar när det säljs mycket glass är det också fler som bränner sig i solen. Vad är den troligaste förklaringen?', 'Soligt väder ger mer av båda.',
    [['Glass gör huden känsligare för sol.','Då skulle den som äter glass inomhus få känsligare hud. Vad har dagarna gemensamt?'],['Det är en slump varje sommar.','Om det händer år efter år är det knappast en slump. Vad har dagarna gemensamt?']],
    ['Vad har de dagarna gemensamt?','När köper många glass, och när är många ute länge? Leta efter något som påverkar båda.'],
    'När solen skiner köper fler glass, och fler är ute så att de kan bränna sig. Glassen orsakar inte solbrännan. En tredje sak, vädret, ligger bakom båda.'),
  V('Ett företag skickade frågor till 200 personer som köpt en kudde. 30 svarade, och 24 av dem sov bättre. Företaget skriver: ”8 av 10 sover bättre med vår kudde.” Vad vet man inte?', 'Hur de andra 170 sov',
    [['Hur många som svarade','Läs talen i texten en gång till. Vilka personer saknas det svar från?'],['Vem det är som säljer','Det står vem som har skrivit påståendet. Vilka personer saknas det svar från?']],
    ['Hur många fick frågan, och hur många svarade?','Tänk på vilka som tycker att det är värt att svara: de nöjda, eller alla?'],
    '200 − 30 = 170 personer svarade inte. De kanske inte sov bättre. Det saknas också en jämförelsegrupp som sov på sin gamla kudde.'),
  N('Tre webbsidor skriver samma sak: ”Man blir piggare av att gäspa högt.” Alla tre har kopierat meningen från samma blogg. Hur många olika källor har påståendet egentligen?', 1,
    [[3,'Tre sidor skriver det. Men var har de fått det ifrån?'],[4,'Du har räknat bloggen och de tre sidorna. Har de tre sidorna undersökt något själva?'],[2,'Har någon av de tre sidorna egna fakta? Var kommer meningen från början?']],
    ['Vem skrev meningen först?','Den som bara kopierar lägger inte till något nytt. Räkna bara dem som inte har kopierat.'],
    'Alla tre sidorna bygger på bloggen, så det är bara 1 källa. Att samma mening finns på många ställen gör den inte säkrare.'),
  V('Omar hade ont i halsen och drack te med honung varje kväll. Efter en vecka var halsen bra. Omar tror att honungen botade halsen. Vad borde Omar också tänka på?', 'Halsen kan ha blivit bra ändå.',
    [['Te smakar godare utan honung.','Smaken säger inget om halsen. Vad brukar hända med en förkylning efter en vecka?'],['En vecka är alltid för kort tid.','Halsen blev ju bra på en vecka. Vad brukar hända med en vanlig förkylning?']],
    ['Vad brukar hända med en vanlig förkylning om man bara väntar?','Honungen och tiden kom samtidigt. Går det att veta vilken av dem som hjälpte?'],
    'En vanlig förkylning går oftast över av sig själv på ungefär en vecka. Därför vet Omar inte om honungen gjorde skillnad. Den kan ha känts skön, men det är inte samma sak som att den botade halsen.'),
  V('Många säger att man får dåliga ögon av att läsa i svagt ljus. Ögonläkare säger att det inte finns belägg för det. Varför tror ändå så många på det?', 'Ögonen kan kännas trötta efteråt.',
    [['Ögonläkare har ändrat sig flera gånger.','Står det något om det i frågan? Vad märker folk själva när de har läst?'],['Man ser skadan i spegeln.','Finns det belägg för någon skada? Vad är det folk själva märker när de har läst?']],
    ['Vad känner många när de har läst länge i svagt ljus?','Något man har känt själv kan göra att man tror på en förklaring som inte stämmer.'],
    'Ögonen får anstränga sig och kan kännas trötta en stund. Då är det nära till hands att tro att de har tagit skada. Men känslan går över.'),
  O('Forskare vill undersöka om en ny kudde ger bättre sömn. Ordna stegen.', ['Jämföra hur de två grupperna har sovit.','Hitta 100 personer som vill vara med.','Låta alla sova på sin kudde i två veckor.','Lotta vilka som får den nya kudden och vilka som får en vanlig.'], 'BDCA',
    ['Vad måste forskarna ha innan de kan lotta?','Vad gör man först, medan försöket pågår och när det är klart?'],
    'Först behövs personer (B). Sedan lottar man (D), så att grupperna blir så lika som möjligt. Alla sover på sin kudde (C). Till sist jämför man (A).', 'Går det att jämföra något innan personerna har sovit på kuddarna?'),
  V('Påståendet är: ”Ett glas vatten före lektionen gör att man räknar snabbare.” En klass vill undersöka det. Vad ska klassen mäta?', 'Hur många tal varje elev hinner räkna',
    [['Hur gott varje elev tycker att vattnet är','Säger smaken något om hur snabbt någon räknar? Vad handlar påståendet om?'],['Hur många elever som tror på påståendet','Säger det något om hur snabbt någon räknar? Vad handlar påståendet om?']],
    ['Vilket ord i påståendet är det som ska bli annorlunda?','Det man mäter måste handla om samma sak som påståendet.'],
    'Påståendet handlar om att räkna snabbare. Då måste klassen mäta hur snabbt eleverna räknar, både med och utan vatten före.')
];
const H3 = [
  V('Vilken slutsats passar bäst med allt som står i texten?', 'Virus behövs, men kyla kan kanske påverka lite.',
    [['Kyla är orsaken, och virus spelar ingen roll.','Vad skriver 1177 att förkylningar nästan alltid beror på?'],['Kyla har ingen betydelse, det är helt säkert.','Vad hände i undersökningen med de kalla fötterna? Är forskarna helt säkra?']],
    ['Säger alla undersökningar samma sak?','En bra slutsats har med både det som är säkert och det som är osäkert.'],
    'Det är säkert att virus behövs. En undersökning tyder på att kyla kan påverka lite om viruset redan finns i kroppen, men andra har inte hittat något samband. Då är ”kanske” ett ärligt ord.', FRYSA),
  V('En rubrik lyder: ”Nu är det bevisat: Kalla fötter ger förkylning!” Vad i texten visar att rubriken lovar för mycket?', 'Andra undersökningar hittade inget samband.',
    [['Ingen blev förkyld av kalla fötter.','Läs talen i fjärde stycket. Hur många i den första gruppen kände sig förkylda?'],['Forskarna hade ingen jämförelsegrupp.','Vad gjorde de andra 90 personerna?']],
    ['Räcker en undersökning för att något ska vara bevisat?','Läs sista stycket. Vad säger det om säkerheten?'],
    'En enda undersökning räcker inte som bevis, särskilt när andra har kommit fram till något annat. En bättre rubrik är: ”Kalla fötter kan kanske påverka förkylningar.”', FRYSA),
  V('Tre undersökningar handlar om påståendet: ”Man somnar fortare med varma strumpor.” Vilken ger det starkaste belägget?', 'Undersökning B',
    [['Undersökning A','Vad hade man att jämföra med i A? Hur många var med?'],['Undersökning C','Många svarade i C. Men hade man något att jämföra med?']],
    ['Vad behövs mer än många personer?','Kontrollera två saker i varje rad: hur många som var med, och om det fanns en jämförelsegrupp.'],
    'B har både många personer och en jämförelsegrupp. C har flest svar, men man vet inte hur fort de hade somnat utan strumpor. A har få personer och inget att jämföra med.',
    TABELL('Tre undersökningar', ['Namn','Personer','Så gjorde de'], [['A','12','alla fick strumpor'],['B','400','lottades till strumpor eller inga strumpor'],['C','5 000','svarade på en fråga på nätet']])),
  V('Tre undersökningar har prövat om regnljud ger bättre sömn. Den första hade 20 personer och hittade en skillnad. De två andra hade 500 och 600 personer och hittade ingen. Vad är rimligast att tro?', 'Skillnaden i den första kan vara en slump.',
    [['Den första har rätt, eftersom den gjordes först.','Spelar det någon roll vilken som kom först? Hur många var med i var och en?'],['Man kan inte tro någon, eftersom de är oense.','Alla tre väger inte lika mycket. Vilka hade flest personer?']],
    ['Vilka av undersökningarna är säkrast, och varför?','Med få personer kan några som råkar sova gott ändra hela resultatet.'],
    'Med bara 20 personer betyder slumpen mycket. Två stora undersökningar som säger samma sak väger tyngre än en liten. Därför hjälper regnljud troligen inte så mycket.'),
  V('I Norra skolan tvättar eleverna händerna oftare än i Södra skolan. Norra skolan vädrar också oftare. Där är färre elever förkylda. Rektorn säger: ”Det beror på handtvätten.” Varför är det osäkert?', 'Två saker var olika mellan skolorna.',
    [['Man räknade förkylda i båda skolorna.','Det är bra, för då går det att jämföra. Vad mer än handtvätten var olika?'],['Handtvätt kan inte påverka förkylningar.','Virus kan spridas via händerna. Vad mer än handtvätten var olika?']],
    ['Vad gör Norra skolan som Södra skolan inte gör lika ofta?','Tänk dig att båda skolorna tvättade händerna lika ofta. Skulle då lika många vara förkylda?'],
    'Både handtvätten och vädringen kan ha hjälpt. Man vet inte vilken som betydde mest. Andra undersökningar visar att handtvätt kan minska förkylningar, men den här jämförelsen räcker inte för att visa det.'),
  V('100 personer får likadana armband. I hälften av dem finns en ”lugnande” sten inuti, men ingen vet vem som har den. Efteråt känner sig båda grupperna lite lugnare, och lika mycket. Vad är den bästa slutsatsen?', 'Stenen verkar inte vara orsaken.',
    [['Stenen gjorde båda grupperna lugnare.','Den ena gruppen hade ingen sten. Vad kan då ha påverkat dem?'],['Stenen fungerar om man tror på den.','Alla kunde tro att de hade stenen. Blev det någon skillnad mellan med och utan?']],
    ['Vad skilde grupperna åt, och vad skilde resultaten åt?','Om stenen hade gjort nytta borde den ena gruppen ha blivit lugnare än den andra.'],
    'Grupperna blev lika lugna, med och utan sten. Därför är stenen troligen inte orsaken. Att man väntar sig att bli lugn, eller att tiden går, kan räcka för att det ska kännas så.'),
  V('En undersökning visar att elever som ofta dricker varmt te oftare är hesa. Någon skriver: ”Te gör rösten hes.” Vilken annan förklaring är möjlig?', 'De dricker te för att de är hesa.',
    [['Te är sämre för rösten än mjölk.','Det är samma förklaring en gång till, att teet är orsaken. Kan det vara tvärtom?'],['De hesa eleverna räknades inte.','De räknades, annars hade man inte sett något. Kan det vara tvärtom?']],
    ['Vad gör många när halsen känns raspig?','Vänd på påståendet. Vilken av de två sakerna kom först?'],
    'Många dricker varmt när halsen känns raspig. Då är heshet orsaken till teet, inte tvärtom. När två saker hänger ihop måste man fråga vilken som kom först.'),
  N('Tre av meningarna stämmer. Vilken stämmer inte?', 3,
    [[1,'Kan ett företag tala sanning om det de säljer? Vad behövs för att vi ska veta?'],[2,'Tänk på det många säger om att läsa i svagt ljus. Finns det belägg?'],[4,'Vad kan hända när forskare gör nya undersökningar?']],
    ['Vad gör ett belägg starkt?','Pröva varje mening med ett eget exempel. Stämmer den även då?'],
    'Mening 3 stämmer inte. En person kan ha blivit bättre av många orsaker. Ett starkt belägg behöver många personer och något att jämföra med.', { ...RADER('Ett påstående kan stämma även om den som säger det vill sälja något.','Många kan tro på något som inte stämmer.','Ett starkt belägg är att en person har blivit bättre.','En bra källa kan ändra sina råd när det kommer ny forskning.'), instr:'Skriv meningens nummer.' }),
  V('I en undersökning fick 150 vuxna vara ute i dagsljus varje morgon. 150 andra levde som vanligt. De som var ute somnade ungefär 10 minuter tidigare på kvällen. Vilken rubrik stämmer bäst?', 'Vuxna somnade lite tidigare med morgonljus',
    [['Morgonljus löser barns sömnproblem','Vilka var med i undersökningen? Handlade den om sömnproblem?'],['Alla blir piggare av att gå ut på morgonen','Vad var det man mätte? Och gäller det alla?']],
    ['Vilka var med, vad mätte man och hur stor var skillnaden?','En ärlig rubrik säger varken mer eller mindre än undersökningen visar.'],
    'Undersökningen gällde vuxna, mätte när de somnade och visade en liten skillnad. Rubriken ska inte lova något om barn, om pigghet eller om alla.')
];

const SD = 'biologi-ak6-stammer-det';
omrade({ arskurs:'6', amne:'biologi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:SD, spar:1, uppgift:H1[1] },
    { del:SD, spar:1, uppgift:H1[4] },
    { del:SD, spar:2, uppgift:H2[2] },
    { del:SD, spar:2, uppgift:H2[4] },
    { del:SD, spar:3, uppgift:H3[2] },
    { del:SD, spar:3, uppgift:H3[6] }
  ],
  delar:{
    'biologi-ak6-stammer-det':{
      titel:'Stämmer det?',
      forklaring:[
        'Ett [[påstående]] är när någon säger att något är på ett visst sätt. Det blir inte sant bara för att någon säger det, eller för att många tror på det. Man behöver [[belägg]], något som visar att det stämmer.',
        'Fråga först om [[källan|källa]]: Vem säger det, och hur vet de det? Tjänar någon på att man tror på det? Vad säger andra källor?',
        'Fråga sedan om undersökningen: Hur många var med, och vilka var de? Fanns det en [[jämförelsegrupp]]? Ett belägg är starkare om många var med och om flera undersökningar visar samma sak. Med få personer kan resultatet vara en [[slump]].',
        'Två saker kan hända samtidigt utan att den ena är [[orsak]] till den andra. Ibland påverkar en tredje sak båda. Ibland är det tvärtom mot vad man tror. Då är det ärligt att svara ”kanske” eller ”vi vet inte än”.'
      ],
      exempel:{ titel:'Exempel: ”Man får slitna leder av att knäcka fingrarna”', steg:[
        'Vem säger det? Många har hört det av andra. Ingen säger varifrån det kommer.',
        'Finns det belägg? Ja, forskare har undersökt saken.',
        'Hur gjorde de? De jämförde äldre personer som brukade knäcka fingrarna med personer som inte gjorde det.',
        'Vad blev resultatet? Slitna leder var ungefär lika vanligt i båda grupperna.',
        'Säger fler samma sak? Ja, några andra undersökningar har kommit fram till ungefär samma sak.',
        'Slutsats: Det finns inga belägg för påståendet. Men undersökningarna är ganska få, så forskare kan lära sig mer.'
      ] },
      ord:{
        'påstående':'När någon säger att något är på ett visst sätt.',
        'belägg':'Det som visar att ett påstående stämmer, till exempel resultat från en undersökning.',
        'källa':'Var en uppgift kommer ifrån: en person, en bok, en webbsida.',
        'jämförelsegrupp':'En grupp som inte får det man vill undersöka. Man jämför med den.',
        'slump':'Något som bara råkar bli så.',
        'orsak':'Det som gör att något händer.',
        'samband':'När två saker hänger ihop, till exempel att de ofta händer samtidigt.',
        'lotta':'Att låta slumpen bestämma vem som hamnar i vilken grupp.'
      },
      antal:8,
      spar:{ 1:H1, 2:H2, 3:H3 },
      skriv:{
        uppgift:'Granska påståendet på affischen. Förklara varför det inte räcker som belägg, och hur man skulle kunna undersöka saken bättre. Skriv 6–10 meningar.\n\nPå affischen står det: ”Bär en slät sten i fickan och bli lugnare! 40 av våra kunder är nöjda. Köp din sten här.”',
        checklista:['Jag skriver vem som säger det och varför det spelar roll.','Jag skriver vad som saknas i affischens belägg.','Jag föreslår en undersökning med en jämförelsegrupp.','Jag har skrivit 6–10 meningar.'],
        exempel:'Affischen är gjord av dem som säljer stenarna. Därför …',
        modell:{
          1:'De som säljer stenarna har gjort affischen. De vill att folk ska köpa. Därför kan man inte bara lita på dem. Affischen säger att 40 kunder är nöjda. Men man vet inte om de blev lugnare av stenen. Man kan ge 50 personer en sten och 50 personer ingen sten. Sedan jämför man vilka som känner sig lugnast.',
          2:'Affischen kommer från dem som säljer stenarna, och de tjänar på att man tror på den. Det betyder inte att den är osann, men man behöver bättre belägg. Det står att 40 kunder är nöjda. Vi vet inte hur många som köpte en sten och inte var nöjda. Att vara nöjd är inte heller samma sak som att bli lugnare. Dessutom finns ingen jämförelsegrupp. Jag skulle lotta 100 personer till två grupper. Den ena får en sten i fickan och den andra får ingen. Efter en vecka svarar alla på samma frågor om hur lugna de har känt sig.',
          3:'Påståendet kommer från säljaren, som tjänar pengar på att stenen verkar fungera. Det gör inte påståendet falskt, men det räcker inte som belägg. Siffran 40 säger inte så mycket, eftersom vi inte vet hur många kunder som inte var nöjda. Det saknas också en jämförelsegrupp. Kunderna kan ha blivit lugnare av något annat, till exempel för att de väntade sig det eller för att en stressig vecka tog slut. Jag skulle lotta 200 personer till två grupper. Alla får en liten tygpåse att ha i fickan, men bara hälften av påsarna innehåller stenen från affischen. I de andra ligger en vanlig sten, och ingen vet vem som har vad. Sedan svarar alla på samma frågor före och efter. Blir grupperna lika lugna är det troligen inte stenen som hjälper, men för att vara säker behövs fler undersökningar.'
        }
      }
    }
  } });
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
