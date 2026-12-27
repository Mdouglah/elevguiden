/* ==========================================================
   ELEVGUIDEN – KEMI ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */
/* Kemi åk 9: Kemin i naturen, i samhället och i människokroppen */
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


/* ---------- Reaktionsformler (kemi-ak9-reaktionsformler) ---------- */
const O_ = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle">O</text>`;
const OZON = { figure:`<svg viewBox="0 0 300 156" role="img" aria-label="Till vänster om en pil finns tre grupper med två syreatomer i varje. Till höger om pilen finns två grupper med tre syreatomer i varje.">${[34,78,122].map(y => O_(40, y) + O_(68, y)).join('')}<path d="M108 78 H158 M150 70 L158 78 L150 86" fill="none" stroke="currentColor" stroke-width="2"/>${[56,110].map(y => O_(200, y) + O_(226, y - 10) + O_(252, y)).join('')}</svg>` };

const R1 = [
  N('Ammoniak, NH₃, används för att tillverka konstgödsel. Hur många väteatomer finns det i 4 NH₃?', 12,
    [[3,'Så många finns i en molekyl. Hur många molekyler är det?'],[4,'Så många är molekylerna. Hur många väteatomer har var och en?'],[7,'Ska talen läggas ihop, eller har varje molekyl lika många väteatomer?'],[16,'Så många är alla atomer tillsammans. Hur många av dem är väte?']],
    ['Vad räknar den stora siffran, och vad räknar den lilla?','Tänk dig molekylerna en i taget. Räkna bara H.'],
    'Koefficienten 4 betyder fyra molekyler. Index 3 betyder tre väteatomer i varje. 4 · 3 = 12.'),
  V('I vulkaniska områden kan svavel brinna: S + O₂ → SO₂. Vilka ämnen är reaktanter?', 'Svavel och syre',
    [['Bara svaveldioxid','Står svaveldioxid före eller efter pilen?'],['Alla tre ämnena i formeln','Vilka av ämnena finns innan reaktionen har börjat?']],
    ['Vad betyder pilen i formeln?','Reaktanterna är det som reagerar. På vilken sida om pilen står de?'],
    'Reaktanterna står före pilen: S och O₂. SO₂ står efter pilen och är produkten.'),
  V('Högt upp i luften bildas ozon av syrgas. Figuren visar atomerna före och efter. Vilken formel passar?', '3 O₂ → 2 O₃',
    [['2 O₃ → 3 O₂','Vad visar figuren före pilen, grupper med två eller med tre atomer?'],['O₆ → 2 O₃','Sitter alla atomerna till vänster ihop i en enda molekyl?'],['2 O₃ → 2 O₃','Har något ändrats i den formeln? Vad har ändrats i figuren?']],
    ['Hur många molekyler finns på varje sida om pilen?','Räkna först grupperna. Det blir koefficienten. Räkna sedan atomerna i en grupp.'],
    'Före finns tre molekyler med två atomer: 3 O₂. Efter finns två molekyler med tre atomer: 2 O₃. Det är 6 syreatomer på båda sidor.', OZON),
  V('I en fabrik tillverkas svavelsyra. I en formel står det 3 H₂SO₄. Vilken siffra är en koefficient?', 'Trean',
    [['Tvåan','Står tvåan före hela formeln eller efter en viss atom?'],['Fyran','Vad räknar fyran, molekyler eller syreatomer i en molekyl?']],
    ['Vad heter siffran som räknar hela molekyler?','Den ena sortens siffra är stor och den andra liten. Vilken sort får man ändra när man balanserar?'],
    'Koefficienten är den stora siffran före formeln: tre molekyler. Tvåan och fyran är index och räknar atomer i varje molekyl.'),
  N('I en blixt blir luften så het att kväve och syre reagerar. Då bildas kväveoxid, NO. Vilket tal ska stå på strecket?\n\nN₂ + O₂ → ___ NO', 2,
    [[1,'Räkna kväveatomerna före och efter pilen då. Är de lika många?'],[4,'Räkna kväveatomerna efter pilen då. Hur många fanns från början?'],[3,'Hur många kväveatomer blir det efter pilen då?']],
    ['Hur många kväveatomer finns det före pilen?','Varje NO har en kväveatom. Pröva ett tal och kontrollera sedan syret.'],
    'Före pilen finns två N och två O. Då räcker atomerna till 2 NO: N₂ + O₂ → 2 NO.'),
  N('När kalksten hettas upp till cement bildas CaO och CO₂. Hur många syreatomer finns det i en CaO och en CO₂ tillsammans?', 3,
    [[2,'Så många finns i CO₂. Har CaO också syre?'],[1,'Så många finns i CaO. Hur många finns i CO₂?'],[5,'Så många är alla atomer. Hur många av dem är syre?']],
    ['Vad betyder det när det inte står något index efter O?','Räkna O i den första formeln och sedan i den andra.'],
    'CaO har en syreatom, eftersom index 1 inte skrivs ut. CO₂ har två. 1 + 2 = 3.'),
  O('Ordna stegen när man ska balansera en reaktionsformel.', ['Kontrollera att varje atomslag stämmer.','Skriv formlerna för alla ämnen som är med.','Räkna atomerna av varje sort före och efter pilen.','Sätt koefficienter där atomerna inte räcker.'], 'BCDA',
    ['Vad måste stå på papperet innan man kan räkna atomer?','Man räknar en gång för att hitta felet och en gång för att kontrollera.'],
    'Först skrivs formlerna (B). Sedan räknas atomerna (C). Koefficienter sätts in (D). Sist kontrolleras allt (A).', 'Vad behöver man veta innan man kan sätta en koefficient?'),
  V('Koldioxid i luften kan reagera med vatten i regndroppar. Då bildas kolsyra, H₂CO₃. Vilken formel beskriver det?', 'CO₂ + H₂O → H₂CO₃',
    [['H₂CO₃ → CO₂ + H₂O','Vilket ämne bildas enligt texten? På vilken sida om pilen ska det stå?'],['CO₂ → H₂O + H₂CO₃','Finns vattnet före reaktionen, eller bildas det?'],['H₂O + H₂CO₃ → CO₂','Vilka två ämnen reagerar med varandra enligt texten?']],
    ['Vilka ämnen finns före reaktionen enligt texten?','Det som reagerar står före pilen. Det som bildas står efter.'],
    'Koldioxid och vatten är reaktanter. Kolsyra är produkt. Det finns 2 H, 1 C och 3 O på båda sidor.'),
  T('I en stor ugn på ett järnverk reagerar järnoxid med kolmonoxid. Efter pilen i formeln står järn och koldioxid. Vad kallas ämnen som bildas i en reaktion? (Ordet börjar på p.)', 'produkter', ['produkt','produkterna','en produkt','reaktionsprodukter'],
    [['partiklar','Partiklar är till exempel atomer. Vad kallas de nya ämnena som en reaktion ger?']],
    ['Vad heter ämnena på andra sidan pilen jämfört med reaktanterna?','Ordet används också om sådant som en fabrik tillverkar.'],
    'Det som bildas kallas produkter. Det som reagerar kallas reaktanter.', 'Vilket ord används om det som blir resultatet av en tillverkning?')
];

const R2 = [
  N('Etanol, C₂H₆O, kan användas som bränsle i bussar. En etanolmolekyl brinner helt till koldioxid och vatten.\n\nC₂H₆O + ___ O₂ → ___ CO₂ + ___ H₂O\n\nHur många syremolekyler, O₂, behövs?', 3,
    [[7,'Så många syreatomer finns efter pilen. Hur många av dem kommer från O₂, och hur många får plats i varje O₂?'],[3.5,'Etanolen har själv en syreatom. Har du räknat med den?'],[6,'Så många syreatomer behövs från luften. Hur många finns i varje O₂?'],[2,'Räkna alla syreatomer i både koldioxiden och vattnet. Räcker det?']],
    ['Hur många CO₂ och H₂O bildas av kolet och vätet i en etanolmolekyl?','Räkna syreatomerna efter pilen. Dra bort den som redan finns i etanolen.'],
    '2 C ger 2 CO₂ och 6 H ger 3 H₂O. Då finns 4 + 3 = 7 syreatomer efter pilen. En finns i etanolen, så 6 kommer från luften: 6 : 2 = 3 O₂.'),
  V('När svavelsyra tillverkas får svaveldioxid, SO₂, reagera med syre till svaveltrioxid, SO₃. Vilken formel är rätt?', '2 SO₂ + O₂ → 2 SO₃',
    [['SO₂ + O₂ → SO₃','Räkna syreatomerna på båda sidor. Är de lika många?'],['SO₂ + O₂ → SO₄','Atomerna är lika många, men är det svaveltrioxid som bildas?'],['2 SO₂ + O₂ → SO₃','Räkna svavelatomerna på båda sidor. Är de lika många?']],
    ['Vilka ämnen får stå i formeln enligt texten?','Räkna S och O i varje förslag, men kontrollera också att inget index har ändrats.'],
    'I 2 SO₂ + O₂ → 2 SO₃ finns 2 S och 6 O på båda sidor. SO₄ är inte svaveltrioxid. Ändrar man index byter man ämne.'),
  V('Järn kan tillverkas av järnoxid, Fe₂O₃, med vätgas i stället för kol. Då bildas järn och vatten. Vilken formel är rätt?', 'Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O',
    [['Fe₂O₃ + H₂ → 2 Fe + H₂O','Vart tog alla tre syreatomerna i järnoxiden vägen?'],['Fe₂O₃ + 3 H₂ → Fe + 3 H₂O','Räkna järnatomerna före och efter pilen. Är de lika många?'],['2 Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O','Hur många järnatomer finns i 2 Fe₂O₃?']],
    ['Hur många vattenmolekyler räcker järnoxidens syre till?','Räkna Fe, O och H i varje förslag. Ett enda atomslag som inte stämmer räcker för att stryka det.'],
    'Före finns 2 Fe, 3 O och 6 H. Efter finns 2 Fe, 3 O och 6 H. I de andra förslagen är järnet eller syret olika många.'),
  V('När jäst lever av druvsocker, C₆H₁₂O₆, bildas etanol, C₂H₆O, och koldioxid. Vilka två tal ska stå på strecken?\n\nC₆H₁₂O₆ → ___ C₂H₆O + ___ CO₂', 'Först 2, sedan 2',
    [['Först 1, sedan 4','Kolet stämmer då. Hur många väteatomer finns efter pilen?'],['Först 3, sedan 3','Räkna kolatomerna efter pilen. Blir de sex?'],['Först 2, sedan 4','Vätet stämmer då. Hur många kolatomer finns efter pilen?']],
    ['Vilket atomslag finns bara i ett av ämnena efter pilen?','Allt väte hamnar i etanolen. Börja där och räkna sedan kolet.'],
    '12 H räcker till 2 etanolmolekyler med 6 H i varje. De innehåller 4 C. Då är 2 C kvar till 2 CO₂. Syret stämmer också: 2 + 4 = 6.'),
  N('Natrium och klorgas tillverkas genom att ström leds genom smält salt. Balansera formeln med de minsta hela talen.\n\n___ NaCl → ___ Na + ___ Cl₂\n\nVad blir de tre koefficienterna sammanlagt? En koefficient som är 1 skrivs inte ut, men den ska räknas med.', 5,
    [[4,'Har du räknat med koefficienten 1?'],[3,'Räkna kloratomerna. Är de lika många på båda sidor om alla koefficienter är 1?'],[10,'Är det de minsta hela talen? Går alla att dela med samma tal?']],
    ['Vilket atomslag är inte lika många på båda sidor från början?','Börja med kloret. Rätta sedan natriumet. Lägg till sist ihop talen.'],
    '2 NaCl → 2 Na + Cl₂. Koefficienterna är 2, 2 och 1. 2 + 2 + 1 = 5.'),
  V('Maja ska balansera NH₃ + O₂ → NO + H₂O och har räknat atomerna i en tabell. Vad ska Maja göra nu?', 'Ändra koefficienter så att vätet stämmer',
    [['Ändra H₂O till H₃O så att vätet stämmer','Är H₃O samma ämne som vatten?'],['Ta bort en väteatom ur NH₃ så att vätet stämmer','Vad händer med ämnet om dess formel ändras?'],['Låta formeln vara, för de flesta atomslag stämmer','Räcker det att två av tre atomslag är lika många?']],
    ['Vad får man ändra när man balanserar, och vad får man inte ändra?','Leta efter raden där talen är olika. Fundera sedan på vilken sorts siffra som kan rätta det.'],
    'Väteatomerna är 3 före och 2 efter. Då ändras koefficienterna framför NH₃ och H₂O. Sedan räknas allt igen. Index får inte ändras, för då blir det andra ämnen.',
    TABELL('Majas räkning', ['Atom','Före','Efter'], [['N','1','1'],['H','3','2'],['O','2','2']])),
  O('Vid en vulkan bildas svavelsyra i fyra steg. Produkten i ett steg är reaktant i nästa. Ordna stegen.', ['Svaveldioxid reagerar med mer syre och blir svaveltrioxid.','Svavelsyran löser sig i molnets droppar och faller som surt regn.','Svavel från vulkanen reagerar med syre och blir svaveldioxid.','Svaveltrioxid reagerar med vatten och blir svavelsyra.'], 'CADB',
    ['Vilket steg börjar med ett ämne som inget annat steg bildar?','Leta efter ämnet som bildas i ett steg. I vilket annat steg används det?'],
    'Svavel blir svaveldioxid (C), som blir svaveltrioxid (A), som blir svavelsyra (D). Syran följer med regnet (B).', 'Vilket ämne bildas i steget du satte först, och var används det sedan?'),
  N('En del mikroorganismer utan syre får energi av reaktionen CO₂ + 4 H₂ → CH₄ + 2 H₂O. Hur många metanmolekyler, CH₄, bildas när 20 vätgasmolekyler används?', 5,
    [[80,'Går det åt fler eller färre vätgasmolekyler än det bildas metan?'],[10,'Så många är vattenmolekylerna. Vad står det framför CH₄?'],[20,'Bildas det lika många metanmolekyler som det används vätgas?'],[4,'Så många vätgasmolekyler går åt till en metan. Hur många gånger räcker 20?']],
    ['Hur många H₂ går åt för varje CH₄?','Dela upp de 20 vätgasmolekylerna i grupper som räcker till en metanmolekyl.'],
    'Till en CH₄ går det åt 4 H₂. 20 : 4 = 5 metanmolekyler.'),
  V('Förr tillverkades koppar genom att kopparoxid, CuO, hettades upp med kol. Då bildades koppar och koldioxid. Vilken formel är rätt?', '2 CuO + C → 2 Cu + CO₂',
    [['CuO + C → Cu + CO₂','Räkna syreatomerna före och efter pilen. Är de lika många?'],['2 CuO + C → Cu₂ + CO₂','Atomerna är lika många. Men hur skrivs två lösa kopparatomer?'],['2 Cu + CO₂ → 2 CuO + C','Vilka ämnen ska stå före pilen enligt texten?']],
    ['Vad är reaktanter och vad är produkter enligt texten?','Stryk först det som har fel ämnen eller fel riktning. Räkna sedan atomerna i resten.'],
    'Före finns 2 Cu, 2 O och 1 C, och lika många finns efter. Metaller skrivs som enskilda atomer: 2 Cu, inte Cu₂.')
];

const R3 = [
  N('Butan, C₄H₁₀, är ett bränsle. När det brinner helt bildas koldioxid och vatten. Balansera formeln med de minsta hela talen. Vilket tal står framför O₂?\n\n___ C₄H₁₀ + ___ O₂ → ___ CO₂ + ___ H₂O', 13,
    [[6.5,'Så många går åt till en butanmolekyl. Hur får man hela tal i alla koefficienter?'],[26,'Så många är syreatomerna. Hur många finns i varje O₂?'],[9,'Har du räknat syret i både koldioxiden och vattnet?'],[7,'Räkna syreatomerna igen. Går det jämnt ut med en butanmolekyl?']],
    ['Hur många syreatomer behövs till en butanmolekyl? Är det ett jämnt antal?','Blir det ett halvt tal framför O₂ kan alla koefficienter multipliceras med samma tal.'],
    'En C₄H₁₀ ger 4 CO₂ och 5 H₂O: 8 + 5 = 13 syreatomer, alltså 6,5 O₂. Alla tal gånger 2: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.'),
  V('Kisel till solceller tillverkas av kvartssand. Liam har skrivit: 2 SiO₂ + 4 C → 2 Si + 4 CO. Formeln är balanserad, men talen är inte de minsta möjliga. Vad ska Liam göra?', 'Dela alla koefficienter med 2',
    [['Dela alla koefficienter och index med 2','Är SiO samma ämne som SiO₂?'],['Dela koefficienterna före pilen med 2','Är atomerna lika många på båda sidor om bara den ena sidan ändras?'],['Dela alla koefficienter med 4','Vilket tal skulle stå framför SiO₂ då? Är det ett helt tal?']],
    ['Vilket är det största tal som alla koefficienter går att dela med?','Pröva ändringen och räkna atomerna igen. Kontrollera också att alla ämnen är desamma.'],
    'Alla koefficienter går att dela med 2: SiO₂ + 2 C → Si + 2 CO. Index räknar atomer i ämnet och får inte ändras.'),
  N('När salpetersyra, HNO₃, tillverkas reagerar kvävedioxid med vatten. Balansera med de minsta hela talen.\n\n___ NO₂ + ___ H₂O → ___ HNO₃ + ___ NO\n\nVad blir de fyra koefficienterna sammanlagt? En koefficient som är 1 ska räknas med.', 7,
    [[4,'Räkna väteatomerna om alla koefficienter är 1. Är de lika många?'],[5,'Har du räknat med koefficienterna som är 1?'],[14,'Är det de minsta hela talen? Går alla att dela med samma tal?'],[6,'Räkna kväveatomerna en gång till. Stämmer de?']],
    ['Vilket atomslag finns bara i ett ämne på varje sida?','Börja med vätet. Räkna sedan kvävet och kontrollera syret sist.'],
    '2 H i vattnet ger 2 HNO₃. Med 1 NO blir det 3 N efter pilen, så det behövs 3 NO₂. Syre: 6 + 1 = 7 före och 6 + 1 = 7 efter. 3 + 1 + 2 + 1 = 7.'),
  V('Vid vulkaner kan gult svavel bildas: H₂S + SO₂ → S + H₂O. Elias sätter en tvåa framför H₂O, så att syret stämmer. Vilka atomslag stämmer inte då?', 'Både väte och svavel',
    [['Väte men inte svavel','Räkna svavelatomerna i de två reaktanterna. Hur många finns efter pilen?'],['Svavel men inte väte','Hur många väteatomer finns i 2 H₂O? Hur många finns i H₂S?'],['Inget, formeln är balanserad','Räkna varje atomslag för sig. Är alla lika många?']],
    ['Vad händer med de andra atomslagen när man ändrar en koefficient?','Skriv formeln med tvåan. Räkna H före och efter, och sedan S.'],
    'H₂S + SO₂ → S + 2 H₂O har 2 H före men 4 efter, och 2 S före men 1 efter. Elias behöver fortsätta: 2 H₂S + SO₂ → 3 S + 2 H₂O.'),
  V('Zink tillverkas av zinksulfid, ZnS. I första steget hettas malmen upp i luft. Formeln är balanserad, men ett ämne är utbytt mot X. Vilket ämne är X?\n\n2 ZnS + 3 O₂ → 2 ZnO + 2 X', 'SO₂',
    [['SO₃','Hur många syreatomer finns före pilen? Hur många blir det efter med SO₃?'],['SO','Räkna syreatomerna efter pilen då. Är de sex?'],['S₂','Hur många svavelatomer finns före pilen? Vart tog resten av syret vägen?']],
    ['Vilka atomer före pilen finns inte i ZnO?','Räkna ut hur många S och O som blir över. De ska delas på två X.'],
    'Före finns 2 S och 6 O. 2 ZnO tar 2 O. Kvar är 2 S och 4 O till två X, alltså SO₂. Gasen tas om hand och kan bli svavelsyra.'),
  N('I en masugn tillverkas järn ur järnmalmen magnetit: Fe₃O₄ + 4 CO → 3 Fe + 4 CO₂. Hur många koldioxidmolekyler bildas för varje 24 järnatomer?', 32,
    [[96,'Hur många järnatomer ger formeln i ett svep? Räcker det med ett svep per järnatom?'],[18,'Jämför koefficienterna. Bildas det fler eller färre CO₂ än Fe?'],[24,'Står det samma koefficient framför Fe och CO₂?'],[8,'Så många gånger sker reaktionen. Hur många CO₂ bildas varje gång?']],
    ['Hur många gånger måste reaktionen ske för att ge 24 järnatomer?','Läs av hur många Fe och hur många CO₂ som bildas varje gång.'],
    'Varje gång bildas 3 Fe. 24 : 3 = 8 gånger. Varje gång bildas 4 CO₂. 8 · 4 = 32.'),
  V('Vätgas kan tillverkas på två sätt:\n\nSätt 1: CH₄ + 2 H₂O → CO₂ + 4 H₂\nSätt 2: 2 H₂O → 2 H₂ + O₂ (med el)\n\nVilken slutsats går att dra av bara formlerna?', 'Själva reaktionen i sätt 2 ger ingen koldioxid.',
    [['Sätt 2 ger ingen koldioxid alls, oavsett hur elen görs.','Visar formeln var elen kommer ifrån?'],['Båda sätten är lika för klimatet, för vätgas saknar kol.','Titta på alla produkter i sätt 1. Finns det kol i någon av dem?'],['Sätt 1 är bättre, för det ger fler molekyler vätgas.','Vad mer bildas i sätt 1? Räcker antalet vätgasmolekyler för att avgöra det?']],
    ['Vad visar en reaktionsformel, och vad visar den inte?','Läs produkterna i båda formlerna. Fråga sedan om slutsatsen bygger på något som inte står där.'],
    'I sätt 1 är koldioxid en produkt, men inte i sätt 2. Formeln säger inget om hur elen har gjorts. Det måste man ta reda på för att jämföra hela utsläppet.'),
  V('Tre elever har balanserat hur eten, C₂H₄, brinner till koldioxid och vatten. Vem har skrivit rätt ämnen och de minsta hela talen?', 'Sara',
    [['Noah','Går alla koefficienter i Noahs formel att dela med samma tal?'],['Hiba','Atomerna är lika många, men är C₂O₄ koldioxid?']],
    ['Vilka två saker ska du kontrollera i varje formel?','Kontrollera först att ämnena är rätt. Titta sedan på om talen kan bli mindre.'],
    'Sara har rätt ämnen och talen 1, 3, 2 och 2. Noahs formel är balanserad, men alla tal går att dela med 2. Hiba har ändrat index och fått ett annat ämne än koldioxid.',
    TEXT(null, 'Sara: C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O', 'Noah: 2 C₂H₄ + 6 O₂ → 4 CO₂ + 4 H₂O', 'Hiba: C₂H₄ + 3 O₂ → C₂O₄ + 2 H₂O')),
  O('Omar balanserar hur heptan, C₇H₁₆, brinner till koldioxid och vatten. Ordna Omars tankar. Börja med kolet.', ['Nu finns 22 syreatomer efter pilen, så det behövs 11 O₂.','Heptan har 7 kolatomer, så det bildas 7 CO₂.','Till sist räknar jag alla atomer på båda sidor en gång till.','Heptan har också 16 väteatomer, så det bildas 8 H₂O.'], 'BDAC',
    ['Varför är det praktiskt att vänta med syret?','Syret finns i båda produkterna. Vad måste vara bestämt innan syreatomerna kan räknas?'],
    'Kolet ger 7 CO₂ (B). Vätet ger 8 H₂O (D). Då är syreatomerna 14 + 8 = 22, alltså 11 O₂ (A). Sist kontrolleras allt (C).', 'Vilka två tal måste vara kända innan syreatomerna efter pilen kan räknas?')
];

/* ---------- Kolets kretslopp och klimatet (kemi-ak9-kolets-kretslopp-klimat) ---------- */
/* Flöden: Global Carbon Project, Global Carbon Budget 2026, år 2025. Förråd: Global Carbon Budget 2023. Räknat som kol, inte koldioxid. */
const K1 = [
  V('Kol finns i flera stora förråd. Var finns det allra mesta av jordens kol?', 'I berggrunden',
    [['I luften','Koldioxid är en mycket liten del av luften. Var kan kol ha samlats under miljontals år?'],['I levande växter','Växterna finns i ett tunt lager på jordens yta. Vilket förråd är mycket tjockare?'],['I haven','I haven finns mycket löst kol. Men vad blir kvar när skal samlas på botten år efter år?']],
    ['Vilket förråd har fyllts på under längst tid?','Tänk på vad kalksten är gjord av, och hur tjocka lager den kan bilda.'],
    'Det mesta finns bundet i bergarter, till exempel kalksten. Det rör sig mycket långsamt. En liten del är fossila bränslen, och det är den delen som människor flyttar snabbt.'),
  V('Ett marsvin andas ut koldioxid. Varifrån kommer kolet i den?', 'Från växterna som marsvinet har ätit',
    [['Från syret som marsvinet har andats in','Innehåller syrgas några kolatomer?'],['Från fossila förråd djupt ner i marken','Hur skulle det kolet ha hamnat i marsvinet? Vad äter det?']],
    ['Vad använder kroppen när den får energi i cellandningen?','Följ kolet bakåt: från luften marsvinet andas ut till det som fanns i dess celler.'],
    'Marsvinet äter gräs och hö. Växterna har tagit kolet ur luften i fotosyntesen. I cellandningen går det tillbaka till luften.'),
  N('År 2025 flyttades 10,5 miljarder ton kol till luften från fossila bränslen och cement. Ändrad markanvändning, mest avskogning, gav 1,2 miljarder ton. Hur många miljarder ton större var den första mängden? (Källa: Global Carbon Project, 2026)', 9.3,
    [[11.7,'Så mycket blir mängderna tillsammans. Vad frågas det efter?'],[9.7,'Kontrollera tiondelarna. Vad är 5 tiondelar minus 2 tiondelar?'],[8.3,'Räkna heltalen en gång till. Vad är 10 minus 1?']],
    ['Ska mängderna läggas ihop eller jämföras?','Räkna heltalen för sig och tiondelarna för sig.'],
    '10,5 − 1,2 = 9,3 miljarder ton kol. Det mesta av kolet som människor flyttar till luften kommer alltså från berggrunden.'),
  V('Kol flyttas olika snabbt mellan förråden. Vilken av händelserna tar miljontals år?', 'Döda växter omvandlas till stenkol',
    [['Döda löv bryts ner i en lövskog','Hur ser fjolårets löv ut nästa höst?'],['Ett område där gräset har brunnit blir grönt igen','Hur snart växer det nytt gräs på marken?'],['Koldioxid löser sig i havets yta','Luft och vattenyta möts hela tiden. Behövs det lång tid för att en gas ska lösa sig?']],
    ['I vilken händelse måste lager på lager pressas ihop?','Fundera på om en människa skulle hinna se händelsen ske.'],
    'Stenkol bildas när växtrester pressas ihop under jord i miljontals år. De andra händelserna är en del av det snabba kretsloppet.'),
  T('En skog växer och tar upp mer koldioxid än den släpper ut. Vad kallas något som tar upp mer koldioxid än det släpper ut? (Ordet börjar på kol.)', 'kolsänka', ['en kolsänka','kolsänkan','koldioxidsänka','en koldioxidsänka','kolsänkor','sänka'],
    [['kolförråd','Ett förråd är platsen där kolet finns. Vad kallas det när förrådet tar emot mer än det lämnar?'],['kolkälla','En källa släpper ut mer än den tar upp. Vad är motsatsen?']],
    ['Vad händer med mängden koldioxid i luften när skogen tar upp mer än den släpper ut?','Ordet har två delar. Den andra delen har att göra med att något blir lägre.'],
    'En kolsänka tar upp mer koldioxid än den släpper ut. Växande skog och haven är exempel.', 'Vad blir luftens mängd när något tar upp mer än det släpper ut, högre eller lägre?'),
  V('En skola vill att mindre kol ska flyttas från fossila förråd till luften. Vilken ändring gör det direkt?', 'Byta oljepannan mot bergvärme',
    [['Plantera ett par äppelträd på gården','Träden tar upp koldioxid ur luften. Men ändras hur mycket olja skolan eldar?'],['Låta löven ligga kvar i rabatterna','Är kolet i löven fossilt?']],
    ['Vad är ett fossilt förråd, och när tas kol därifrån?','Leta efter ändringen som gör att mindre olja, stenkol eller naturgas behövs.'],
    'Utan oljepanna eldas ingen olja i skolan, och det kolet stannar i berggrunden. Träd tar upp kol som redan finns i luften.'),
  O('Kolet i cement har gjort en lång resa. Ordna det som händer.', ['Skalen samlas på havsbotten och blir till kalksten.','Musslor bygger skal av kol som är löst i havet.','Koldioxid från kalkstenen går ut i luften.','Kalkstenen hettas upp i en cementfabrik.'], 'BADC',
    ['Var finns kolet innan det sitter i kalkstenen?','Skalen måste finnas innan de kan bli berg. Vad gör sedan människor med berget?'],
    'Kolet byggs in i skal (B), blir kalksten under mycket lång tid (A), hettas upp i fabriken (D) och går ut som koldioxid (C).', 'Vad måste finnas innan kalkstenen kan bildas?'),
  N('Luften kan liknas vid ett badkar. Från kranen kommer 10 liter i minuten, och 6 liter i minuten rinner ut. Hur många liter mer finns i karet efter 5 minuter?', 20,
    [[4,'Så mycket mer blir det på en minut. Hur många minuter går det?'],[50,'Så mycket kommer från kranen. Hur mycket rinner ut under tiden?'],[30,'Så mycket rinner ut. Hur mycket kommer in under tiden?'],[80,'Ska det som rinner ut läggas till eller dras bort?']],
    ['Hur mycket mer kommer in än som går ut varje minut?','Räkna ut ändringen på en minut. Ta den sedan gånger tiden.'],
    '10 − 6 = 4 liter mer varje minut. 4 · 5 = 20 liter. På samma sätt ökar kolet i luften när mer släpps ut än som tas upp.'),
  V('Haven tar upp en del av koldioxiden som människor släpper ut. Vad händer med havsvattnet när mer koldioxid löser sig i det?', 'Dess pH sjunker lite.',
    [['Dess pH stiger lite.','Löst koldioxid bildar kolsyra. Åt vilket håll ändrar en syra pH?'],['Det blir mycket saltare.','Är koldioxid ett salt? Vad bildas när den löser sig i vatten?'],['Inget, för gasen bubblar ut.','En del av gasen stannar i vattnet. Vilket ämne kan den bilda där?']],
    ['Vad bildas när koldioxid reagerar med vatten?','Tänk på kolsyrat vatten. Är det surare eller mer basiskt än vanligt vatten?'],
    'Koldioxid och vatten bildar kolsyra. Då blir havet lite surare, alltså sjunker pH. Det kallas havsförsurning. Vattnet är fortfarande svagt basiskt.')
];

const KOL25 = STAPLAR('Hit gick kolet år 2025', 'miljarder ton kol', 5, 1, [['Luften', 4.4], ['Mark, växter', 3.6], ['Haven', 3.2]]);
const FORRAD = TABELL('Kolförråd, i miljarder ton kol (Global Carbon Project, 2023)', ['Förråd','Mängd'], [['Luften','885'],['Levande växter','450'],['Mark som inte är frusen','1 700'],['Löst i haven','37 000']]);
const K2 = [
  V('Diagrammet visar vart kolet från människors utsläpp tog vägen år 2025. Vad visar det? (Källa: Global Carbon Project, 2026)', 'Haven och marken tog tillsammans emot mer än luften.',
    [['Luften tog emot mer än hälften av kolet.','Lägg ihop de två andra staplarna. Är summan större eller mindre än luftens stapel?'],['Haven tog emot mer kol än mark och växter.','Jämför de två staplarnas längd. Vilken är längst?'],['Mark och växter tog emot dubbelt så mycket som haven.','Hur stor är skillnaden mellan de två staplarna?']],
    ['Vad behöver man lägga ihop för att pröva varje påstående?','Uppskatta staplarna till närmaste halva miljard ton. Det räcker för att jämföra.'],
    'Mark och växter tog emot ungefär 3,6 och haven 3,2, tillsammans 6,8. Luften tog emot 4,4. Kolsänkorna bromsar alltså ökningen, men hindrar den inte.', KOL25),
  V('I ett stängt växthus med tomatplantor mäts koldioxiden i luften. Klockan 6, när det nyss har varit natt, är halten 900 miljondelar. Klockan 12, när solen skiner, är den 400 miljondelar. Varför har halten sjunkit?', 'Fotosyntesen tar upp mer än cellandningen ger.',
    [['Cellandningen stannar när det blir ljust.','Behöver plantornas celler energi också på dagen?'],['Solljuset delar upp koldioxiden i luften.','Räcker det med ljus för att koldioxid ska bli till socker, eller behövs något mer?'],['Värmen gör att kolatomerna försvinner.','Kan atomer försvinna? Vart kan kolet ha tagit vägen?']],
    ['Vilka två processer flyttar kol mellan plantorna och luften?','Den ena processen pågår hela dygnet. Den andra behöver ljus. Vad händer när båda pågår samtidigt?'],
    'På natten pågår bara cellandning, så koldioxiden ökar i det stängda växthuset. När det blir ljust börjar fotosyntesen och tar upp mer koldioxid än cellandningen lämnar. Kolet försvinner inte, utan hamnar i plantorna.'),
  N('År 2025 släppte människor ut 11,7 miljarder ton kol. Luften fick 4,4 miljarder ton mer kol. Hur många procent av utsläppen motsvarar det? Avrunda till hela procent. (Källa: Global Carbon Project, 2026)', 38,
    [[62,'Så stor del motsvarar resten. Vilken del frågas det efter?'],[266,'Vilket tal är det hela? Det ska stå under i divisionen.'],[37,'Vad blir decimalen? Ska talet avrundas uppåt eller nedåt?'],[7,'Du har räknat ut skillnaden. Hur räknar man ut en andel i procent?']],
    ['Vilket tal är delen, och vilket är det hela?','Andelen är delen delad med det hela. Gör sedan om till procent.'],
    '4,4 : 11,7 ≈ 0,376. Det är ungefär 38 %. Resten har tagits upp av haven, marken och växterna.'),
  V('En cementfabrik slutar elda stenkol och hettar upp ugnen med el från vattenkraft. Ändå kommer det mycket koldioxid ur skorstenen. Vad är orsaken?', 'Kalkstenen delas upp och avger koldioxid.',
    [['Elen i ugnen omvandlas till koldioxid.','Finns det kolatomer i elektrisk ström?'],['Luften i ugnen blir koldioxid av värmen.','Var skulle så många kolatomer komma ifrån? Vad mer finns i ugnen?']],
    ['Vilket ämne i ugnen innehåller kol?','Kalksten är kalciumkarbonat, CaCO₃. Vad händer när den hettas upp?'],
    'När kalksten hettas upp bildas kalciumoxid och koldioxid. Kolet kommer från stenen, inte från bränslet. Därför arbetar cementindustrin med att fånga in koldioxiden och med nya sorters cement.'),
  V('Ett värmeverk eldar grenar från skogen. Koldioxiden fångas in och lagras djupt i berggrunden, och nya träd får växa upp. Vad händer med mängden kol i luften över tid, om allt fungerar?', 'Den minskar, för kol lagras undan.',
    [['Den är oförändrad, för träden växer igen.','Det gäller om koldioxiden släpps ut. Var hamnar den här?'],['Den ökar, för all förbränning ökar mängden.','Varifrån kom trädens kol? Går det ut i luften igen?']],
    ['Var fanns kolet före träden, och var finns det efteråt?','Följ en kolatom från luften genom hela kedjan. Kommer den tillbaka?'],
    'Träden tar kol ur luften, och kolet hamnar i berggrunden i stället för att gå tillbaka. Det kallas bio-CCS. Tekniken kräver energi och pengar och ersätter inte att utsläppen minskar.'),
  V('Olja och stenkol bildas också i dag. Varför räknas de ändå som bränslen som tar slut?', 'De används mycket fortare än de bildas.',
    [['De är redan slut på de flesta platser.','Eldas det olja och stenkol i dag? Hur snabbt bildas det nytt?'],['De förstörs i berget om de inte används.','Hur länge har de redan legat i berggrunden?']],
    ['Vilka två hastigheter behöver man jämföra?','Hur lång tid tar det att bilda stenkol, och hur länge har människor eldat stora mängder?'],
    'De bildas under miljontals år, men stora mängder har eldats på ett par hundra år. Därför hinner förråden inte fyllas på.'),
  O('En stad vill minska utsläppen från trafiken. Ordna från orsak till det som händer sist.', ['Bilarna i staden förbrukar mindre bensin.','Staden bygger cykelbanor och låter bussarna gå oftare.','Mindre fossilt kol flyttas till luften.','Fler tar cykeln eller bussen en del dagar.'], 'BDAC',
    ['Vad är det staden själv bestämmer?','Vad får människor att byta färdsätt, och vad leder det till?'],
    'Staden bygger (B), fler väljer cykel och buss (D), bilarna förbrukar mindre bensin (A), och mindre fossilt kol flyttas (C).', 'Vad måste ändras i staden innan människor kan resa på ett nytt sätt?'),
  V('Tabellen visar fyra kolförråd. Tänk dig att samma mängd kol flyttas till luften och till haven. Varför märks det mest i luften?', 'Luftens förråd är litet från början.',
    [['Kolet i luften väger mer än i haven.','Ändras en kolatoms massa när den byter förråd?'],['Haven kan inte ta emot något kol.','Titta på tabellen. Hur har det kolet hamnat där?'],['Luften är redan helt full av kol.','Koldioxid är mindre än en tusendel av luften. Finns det en gräns där den blir full?']],
    ['Hur stort är varje förråd i förhållande till det som läggs till?','Tänk dig att 10 miljarder ton läggs till i båda. Hur stor del av förrådet blir det?'],
    '10 miljarder ton är ungefär 1 procent av luftens förråd men mindre än en promille av havens. Därför ändras luftens halt snabbt, och det påverkar klimatet.', FORRAD),
  V('Hur hänger förbränning av fossila bränslen ihop med ett varmare klimat? Välj kedjan som stämmer.', 'Mer koldioxid → mer värme hålls kvar → varmare luft',
    [['Mer koldioxid → hål i ozonlagret → mer solljus','Ozonlagret skadas av andra gaser. Vad gör koldioxid med värmen från marken?'],['Mer rök → mörkare himmel → varmare luft','Vad skulle hända med solljuset om himlen blev mörkare?'],['Mer eld → elden värmer upp hela luften','Värmen från själva lågorna är mycket liten jämfört med solens. Vad finns kvar i luften när elden har slocknat?']],
    ['Vad kallas det när gaser i luften håller kvar värme?','Jorden skickar ut värme mot rymden. Vilken gas från förbränning påverkar det?'],
    'Förbränning ger koldioxid, som är en växthusgas. Den håller kvar en del av värmen från jorden. Mer koldioxid förstärker växthuseffekten. Skadan på ozonlagret är ett annat miljöproblem med andra orsaker.')
];

const K3 = [
  N('År 2025 släppte människor ut 11,7 miljarder ton kol. Forskarna räknade fram att luften tog emot 4,4, haven 3,2 och mark och växter 3,6 miljarder ton. Hur många miljarder ton kol är inte förklarade? (Källa: Global Carbon Project, 2026)', 0.5,
    [[11.2,'Så mycket är förklarat. Hur mycket är kvar av utsläppen?'],[4.1,'Har du räknat med alla tre förråden?'],[3.7,'Har du räknat med alla tre förråden?'],[7.3,'Så mycket gick inte till luften. Vart gick det?']],
    ['Hur mycket har de tre förråden tagit emot tillsammans?','Lägg ihop de tre mängderna. Jämför med utsläppen.'],
    '4,4 + 3,2 + 3,6 = 11,2. 11,7 − 11,2 = 0,5 miljarder ton. Skillnaden visar att siffrorna är uppskattningar med viss osäkerhet.'),
  V('När forskare räknar ihop allt kol som släpps ut och allt som tas upp under ett år blir summorna nästan lika, men inte exakt. Vad är den bästa förklaringen?', 'Mängderna är uppskattade och har osäkerhet.',
    [['En del kolatomer förstörs när bränslen brinner.','Vad händer med atomerna i en kemisk reaktion?'],['En del av koldioxiden lämnar jorden och far ut i rymden.','Vad håller kvar luften runt jorden?'],['Forskarna har glömt att räkna med haven.','Haven är ett stort förråd. Är det troligt att de saknas i räkningen?']],
    ['Går det att väga allt kol som en skog eller ett hav tar upp?','Atomerna finns kvar någonstans. Vad kan då vara orsaken till att siffrorna skiljer sig?'],
    'Upptaget i hav och skog mäts på många platser och räknas fram med modeller. Då finns alltid en osäkerhet. En liten skillnad betyder inte att hela resultatet är fel.'),
  N('En kolatom väger 12 u och en syreatom 16 u. En industri släpper ut 22 ton koldioxid, CO₂. Hur många ton av det är kol?', 6,
    [[11,'Är kolet hälften av koldioxidens massa? Räkna ut vad hela molekylen väger.'],[9.4,'Hur många syreatomer finns det i CO₂?'],[16,'Så mycket är syret. Vad är resten?'],[7.3,'Kolet är en av tre atomer. Men väger alla atomerna lika mycket?']],
    ['Hur mycket väger en hel koldioxidmolekyl, och hur mycket av det är kol?','Räkna ut molekylens massa i u. Jämför den med 22: hur många gånger mindre är 22?'],
    'CO₂ väger 12 + 2 · 16 = 44 u. Kolets del är 12 : 44. 22 · 12 : 44 = 6 ton. Därför måste man alltid se om en siffra gäller kol eller koldioxid.'),
  V('Tabellen visar en modell av luftens kol under tre år. Vad händer med mängden kol i luften?', 'Den ökar varje år, men allt mindre.',
    [['Den minskar varje år, för utsläppen minskar.','Jämför utsläpp och upptag samma år. Vilket är störst?'],['Den är lika stor, för upptaget är oförändrat.','Vad händer om mer kommer in än som går ut?'],['Den ökar lika mycket varje år.','Räkna ut skillnaden för varje år. Är den samma?']],
    ['Vad avgör om mängden ökar, utsläppen eller skillnaden mellan utsläpp och upptag?','Räkna ut utsläpp minus upptag för varje år.'],
    'Skillnaden är 5, 4 och 3. Luften får alltså mer kol varje år, men ökningen blir mindre. När utsläpp och upptag är lika stora slutar mängden att öka.',
    TABELL('Modell, i miljarder ton kol', ['År','Utsläpp','Upptag'], [['1','10','5'],['2','9','5'],['3','8','5']])),
  N('En stad jämför två åtgärder. A: plantera skog, som i den här modellen tar upp 500 ton koldioxid per år från och med år 21. B: byta oljepannor mot fjärrvärme utan fossila bränslen, som minskar utsläppen med 500 ton per år från och med år 1. Hur många ton mer har B gett än A när år 30 är slut?', 10000,
    [[5000,'Så mycket har skogen tagit upp. Vad har B gett under alla åren?'],[15000,'Så mycket har B gett. Vad har skogen tagit upp under tiden?'],[20000,'Ska resultaten läggas ihop eller jämföras?'],[0,'Åtgärderna är lika stora varje år. Men har de verkat lika länge?']],
    ['Hur många år har var och en av åtgärderna verkat?','Räkna ut hela mängden för A och för B. Jämför sedan.'],
    'A verkar i 10 år: 10 · 500 = 5 000 ton. B verkar i 30 år: 30 · 500 = 15 000 ton. Skillnaden är 10 000 ton. Skogen fortsätter att ta upp koldioxid så länge den växer, så åtgärderna kompletterar varandra.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Koldioxid löser sig i kallt vatten. Kan den också lämna vattnet?'],['Mening 2','Tänk på ett badkar där både kranen och avloppet är öppna. Kan vattnet ändå stiga?'],['Mening 4','Vulkanerna släpper ut mindre än en halv miljard ton koldioxid om året. Hur mycket är det jämfört med tiotals miljarder ton?']],
    ['Vilken mening säger att något aldrig påverkas?','Vad händer med träd när det är mycket torrt? Tar de upp lika mycket koldioxid då?'],
    'Torka, bränder och värme kan göra att en skog tar upp mindre. Då blir kolsänkan svagare. De andra meningarna stämmer. Uppgiften om vulkaner kommer från NASA.',
    RADER('Haven tar upp koldioxid ur luften men släpper också ut en del.','Ett kolförråd kan växa fast det hela tiden lämnar ifrån sig kol.','En kolsänka tar upp lika mycket kol, hur varmt och torrt det än blir.','Vulkaner släpper ut mycket mindre koldioxid än fossila bränslen gör.')),
  V('Omar säger: ”En skogsbrand och en brinnande oljekälla är samma sak för klimatet, eftersom båda släpper ut koldioxid.” Vad har Omar missat?', 'Skogens kol kan bindas igen när skogen växer tillbaka.',
    [['Kolet i skogen är en annan sorts kol, som inte påverkar klimatet.','Finns det någon skillnad mellan två koldioxidmolekyler i luften?'],['En skogsbrand släpper bara ut rök och aska, inte någon koldioxid.','Vad bildas när ved reagerar med syre?']],
    ['Från vilket förråd kommer kolet i de två bränderna?','Tänk hundra år framåt. Vad har hänt på de två platserna?'],
    'Båda bränderna släpper ut koldioxid, och den påverkar klimatet lika mycket medan den är i luften. Men en ny skog kan ta upp kolet igen på decennier. Oljans kol kommer inte tillbaka till berggrunden på miljontals år.'),
  O('I norr finns växtrester i mark som är frusen året om. Ordna händelserna från orsak till det som händer sist.', ['Små organismer börjar bryta ner växtresterna.','Den frusna marken börjar tina.','Medeltemperaturen stiger.','Koldioxid och metan från marken förstärker växthuseffekten.'], 'CBAD',
    ['Varför bryts växtresterna inte ner så länge marken är frusen?','Leta efter det som startar kedjan och det som bildas sist.'],
    'Det blir varmare (C), marken tinar (B), nedbrytningen startar (A), och växthusgaser bildas (D). Kedjan förstärker sig själv. Därför gör varje minskning av utsläppen nytta, för då tinar mindre mark.', 'Vad måste hända med marken innan organismerna kan bryta ner något?'),
  V('En klass liknar luftens kol vid vattnet i ett badkar. Kranen är utsläppen, och avloppet är det som haven och växterna tar upp. Vad visar modellen inte?', 'Att kol som tagits upp kan komma tillbaka',
    [['Att mängden kan öka fast en del rinner ut','Vad händer i karet när kranen ger mer än avloppet tar?'],['Att mängden slutar öka när in och ut är lika','Vad händer med vattnet när lika mycket rinner in som ut?'],['Att mindre utsläpp gör att ökningen bromsas','Vad händer i karet om man vrider ner kranen lite?']],
    ['Vad gäller för vatten som har runnit ner i ett avlopp?','Pröva varje påstående i badkaret. Vilket går inte att visa där?'],
    'Vatten i avloppet är borta från karet. Men kol i växter och hav kan gå tillbaka till luften genom nedbrytning, bränder och gasutbyte. En modell är användbar även om den förenklar, så länge man vet vad den inte visar.')
];

/* ---------- Material och återvinning (kemi-ak9-material-atervinning) ---------- */
/* GLAS_(x, volym, sten): mätglas 0–100 ml, ett streck per 10 ml */
const GLAS_ = (x, v, sten, namn) => { const Y = m => 176 - m * 1.4; return `<text x="${x + 25}" y="16" text-anchor="middle">${namn}</text><rect x="${x}" y="${Y(v)}" width="50" height="${v * 1.4}" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/><path d="M${x} 26 V176 H${x + 50} V26" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x}" y1="${Y(v)}" x2="${x + 50}" y2="${Y(v)}" stroke="currentColor" stroke-width="2"/>${Array.from({ length:10 }, (_, i) => (i + 1) * 10).map(m => `<line x1="${x}" y1="${Y(m)}" x2="${x + (m % 20 ? 8 : 14)}" y2="${Y(m)}" stroke="currentColor" stroke-width="1"/>${m % 20 ? '' : `<text x="${x - 6}" y="${Y(m) + 5}" text-anchor="end">${m}</text>`}`).join('')}${sten ? `<rect x="${x + 18}" y="152" width="24" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>` : ''}`; };
const MATGLAS = { figure:`<svg viewBox="0 0 300 198" role="img" aria-label="Två mätglas med skala i milliliter och ett streck för varje 10 milliliter. Före: vattenytan står mitt emellan 40 och 60. Efter: en metallbit ligger på botten och vattenytan står mitt emellan 60 och 80.">${GLAS_(60, 50, false, 'Före')}${GLAS_(190, 70, true, 'Efter')}<text x="150" y="194" text-anchor="middle">milliliter (ml)</text></svg>` };

const A1 = [
  N('En nyckel av mässing väger 17 g och har volymen 2 cm³. Vilken densitet har mässingen, i g/cm³?', 8.5,
    [[34,'Densitet är massa för varje kubikcentimeter. Ska talen multipliceras?'],[15,'Du har räknat ut skillnaden. Hur mycket väger en kubikcentimeter?'],[0.12,'Vilket tal ska delas, massan eller volymen?'],[19,'Du har lagt ihop talen. Vad betyder det lilla strecket i g/cm³?']],
    ['Vad berättar densiteten om ett material?','Enheten g/cm³ visar vad som ska delas med vad.'],
    'Densitet = massa : volym. 17 g : 2 cm³ = 8,5 g/cm³.'),
  V('Två cykelramar är exakt lika stora och har lika mycket material i sig, räknat i volym. Den ena är av stål och den andra av aluminium. Vilken egenskap avgör vilken som väger mest?', 'Materialets densitet',
    [['Materialets smältpunkt','Smältpunkten visar vid vilken temperatur det blir flytande. Påverkar det massan?'],['Materialets hårdhet','Ett hårt material kan väga lite. Vad beskriver massan för en viss volym?'],['Materialets ledningsförmåga','Den visar hur bra ström eller värme leds. Vad beskriver massan för en viss volym?']],
    ['Volymen är lika. Vad är det då som skiljer?','Leta efter egenskapen som har enheten g/cm³.'],
    'Densiteten är massan för en viss volym. Stål har nästan tre gånger så hög densitet som aluminium, så stålramen väger mest.'),
  V('Ett kafé serverar i porslinsmuggar i stället för i engångsmuggar. Vilket steg i avfallstrappan är det för engångsmuggarna som aldrig behövs?', 'Förebygga avfall',
    [['Materialåtervinna','Har några muggar smälts eller malts till nytt material?'],['Energiutvinna','Har några muggar eldats för att ge värme?']],
    ['Uppstår det något avfall av engångsmuggar?','Trappan börjar med det som gör att avfallet inte blir till.'],
    'Avfall som aldrig uppstår behöver inte tas om hand. Därför är det högsta steget att förebygga.'),
  O('En förening ska byta stolar i sin lokal. Ordna förslagen efter avfallstrappan, från det bästa för miljön till det minst bra.', ['De gamla trästolarna eldas i ett värmeverk.','De gamla stolarna lagas och används vidare i samma lokal.','De gamla metallstolarna smälts om till nytt stål.','Allt läggs på en soptipp, och inget tas till vara.'], 'BCAD',
    ['I vilket förslag behövs inga nya stolar?','Jämför sedan: Används saken, materialet, bara energin eller ingenting?'],
    'Laga och använda vidare (B) är bäst. Sedan kommer materialåtervinning (C), energiutvinning (A) och sist deponi (D).', 'I vilket förslag tas mest av stolens värde till vara?'),
  V('En trasig blinkande leksak har ett inbyggt batteri som inte går att ta ut. Hur ska leksaken lämnas?', 'Hel, i insamlingen för elavfall',
    [['Hel, i restavfallet hemma','Batterier kan börja brinna om de kläms sönder i en sopbil. Var tas de om hand?'],['I delar, efter att höljet har brutits upp','Vad kan hända om ett batteri skadas?'],['Hel, bland plastförpackningarna','Är leksaken en förpackning? Vad finns inuti den?']],
    ['Vad finns i leksaken förutom plast?','Tänk på två saker: vad batteriet innehåller och vad som händer om det skadas.'],
    'Saker med sladd eller batteri är elavfall och lämnas hela på återvinningscentralen eller i insamlingen i en butik. Öppna aldrig batterier och elda dem aldrig. De kan börja brinna och innehåller ämnen som ska tas om hand.'),
  V('Ett dricksglas har gått sönder. Varför ska det inte läggas i insamlingen för glasförpackningar?', 'Det är en annan sorts glas än i burkar.',
    [['Trasigt glas går inte att smälta om.','Vad händer med hela glasburkar innan de smälts?'],['Genomskinligt glas går inte att återvinna.','Finns det genomskinliga glasburkar i insamlingen?']],
    ['Är ett dricksglas en förpackning?','Tänk på ordet förpackning och på att glas kan ha olika sammansättning och smältpunkt.'],
    'Dricksglas och porslin har annan sammansättning och smälter vid andra temperaturer än glasburkar. De kan förstöra det nya glaset. Kommunen berättar var de ska lämnas.'),
  T('Det sista steget i avfallstrappan är att lägga avfall för gott på en särskild plats. Vad heter platsen? (Ordet börjar på d.)', 'deponi', ['en deponi','deponin','deponering','deponera'],
    [['dumpning','Att dumpa skräp är förbjudet. Vad heter en plats som är byggd för att förvara avfall?']],
    ['Vad kallas en byggd plats där avfall förvaras för gott?','Ordet är släkt med deposition, att lämna något i förvar.'],
    'Platsen heter deponi. Den används för avfall som inte kan återanvändas, återvinnas eller eldas.', 'Vilket ord på d har med förvaring att göra?'),
  V('Tabellen visar densiteten hos torrt trä. Vatten har densiteten 1,0 g/cm³. Vad händer om bitarna läggs i vatten?', 'Ebenholtsen sjunker, men inte de andra.',
    [['Alla flyter, för allt trä flyter.','Jämför varje tal med vattnets densitet. Är alla lägre?'],['Balsan sjunker, för den väger minst.','Vad händer med något som har lägre densitet än vatten?'],['Alla sjunker, för trä är fast och vatten flytande.','Tänk på en stock i en sjö. Vad avgör om något flyter?']],
    ['Vad gäller för densiteten hos något som flyter i vatten?','Jämför varje tal i tabellen med 1,0.'],
    'Ebenholts har högre densitet än vatten och sjunker. Björk och balsa har lägre densitet och flyter. Materialets densitet avgör, inte att det är trä.',
    TABELL('Torrt trä', ['Träslag','g/cm³'], [['Balsa','0,2'],['Björk','0,6'],['Ebenholts','1,1']])),
  V('I Sverige betalar man pant på många burkar och flaskor och får tillbaka den när de lämnas in. Vad är nyttan för återvinningen?', 'Samma material samlas in för sig.',
    [['Materialet behöver inte smältas om.','Vad händer med en tom aluminiumburk när den blir en ny burk?'],['Burkarna får högre densitet.','Ändras materialet av att någon betalar pant?'],['Burkarna kan användas till bränsle.','Vilket steg i avfallstrappan är det? Är det målet med pant?']],
    ['Vad händer med en burk som lämnas i en pantautomat?','Tänk på skillnaden mellan en hög med blandat skräp och en hög med bara aluminium.'],
    'Panten gör att många lämnar in, och att aluminium och PET-plast hamnar var för sig. Då kan de bli nya burkar och flaskor.')
];

const A2 = [
  N('En elkabel kan göras av koppar (9,0 g/cm³) eller aluminium (2,7 g/cm³). Hur många gram mer väger 20 cm³ koppar än 20 cm³ aluminium?', 126,
    [[180,'Så mycket väger kopparn. Vad väger aluminiumet?'],[54,'Så mycket väger aluminiumet. Vad väger kopparn?'],[6.3,'Så stor är skillnaden för en kubikcentimeter. Hur stor är volymen?'],[234,'Ska massorna läggas ihop eller jämföras?']],
    ['Hur räknar man ut massan när densiteten och volymen är kända?','Räkna ut massan för varje metall. Jämför sedan.'],
    'Massa = densitet · volym. Koppar: 9,0 · 20 = 180 g. Aluminium: 2,7 · 20 = 54 g. 180 − 54 = 126 g.'),
  V('Tabellen visar hur många procent av förpackningarna i Sverige som materialåtervanns 2025. Vad kan bäst förklara att plasten ligger så lågt? (Källa: Naturvårdsverket, 2026)', 'Plast är många sorter som måste skiljas åt.',
    [['Plast går inte att smälta och forma om.','Hur tillverkas plastsaker? Vad händer med plast när den blir varm?'],['Plast har högre densitet än glas.','Vad väger mest, en plastflaska eller en lika stor glasflaska?'],['Plast används nästan inte till förpackningar.','Vad är yoghurtburkar och påsar gjorda av? Och påverkar det andelen?']],
    ['Vad är annorlunda med plast jämfört med glas och papper?','Tänk på PET, polyeten och polypropen. Kan de smältas ihop till ett bra material?'],
    'Olika plaster har olika egenskaper och blir ett sämre material om de blandas. Förpackningar kan dessutom ha flera lager och färger. Andelen kan öka om förpackningar görs av en enda plastsort och fler sorterar.',
    TABELL('Materialåtervinning 2025', ['Material','Andel'], [['Papper','98 %'],['Glas','92 %'],['Plast','34 %']])),
  V('Hushåll ska sortera ut textilier från restavfallet. Men sedan oktober 2025 får textilier som är mögliga eller mycket smutsiga läggas där. Varför är det rimligt? (Källa: Naturvårdsverket, 2025)', 'De kan förstöra andra textilier i insamlingen.',
    [['Tyg kan inte bli något nytt.','Varför skulle hela textilier samlas in då?'],['Möglet gör att tyget brinner bättre.','Vad händer om en möglig handduk ligger ihop med torra kläder?']],
    ['Vad används de insamlade textilierna till?','Tänk på vad som händer i en säck där en fuktig, möglig sak ligger bland hela kläder.'],
    'Fukt, mögel och smuts sprider sig till textilier som annars kunde användas igen eller bli ny fiber. Hela och rena textilier lämnas i textilinsamlingen eller till second hand. Kommunen berättar var.'),
  V('Det går åt mycket mindre energi att göra aluminium av gamla burkar än av malm. Vad är den kemiska förklaringen?', 'I malmen sitter aluminium ihop med syre.',
    [['I malmen är aluminiumet ett annat grundämne.','Kan ett grundämne bli ett annat när det smälts?'],['I burkarna har metallen blivit magnetisk.','Fastnar en aluminiumburk på en magnet?'],['I burkarna är atomerna mindre.','Kan aluminiumatomer ändra storlek när de används?']],
    ['I vilken form finns aluminium i naturen?','Jämför: Den ena metoden kräver en kemisk reaktion. Den andra kräver bara att något smälter.'],
    'Malmen innehåller aluminiumoxid. Det krävs mycket energi för att skilja aluminium från syre. Burkarna är redan metall och behöver bara smältas om.'),
  V('En chipspåse är gjord av plast med ett mycket tunt lager aluminium. Varför är påsen besvärlig att materialåtervinna?', 'Materialen sitter ihop och är knepiga att skilja åt.',
    [['Aluminium kan smältas om en enda gång.','Vad gäller för metaller som smälts om?'],['Påsen har för låg densitet för att kunna samlas in.','Plastpåsar väger lite. Hindrar det att de samlas in?'],['Plasten har reagerat med aluminiumet och blivit ett nytt grundämne.','Kan ett grundämne bildas när två material läggs på varandra?']],
    ['Vad vill en återvinningsanläggning ha: ett material eller en blandning?','Fundera på hur man skulle få isär två tunna lager.'],
    'Lagren skyddar chipsen, men de gör att varken plasten eller metallen blir ren. Därför arbetar tillverkare med förpackningar av ett enda material.'),
  N('En returflaska av glas väger 500 g och diskas och fylls 20 gånger innan den smälts om. Hur många gram glas går åt för varje fyllning?', 25,
    [[10000,'Så mycket glas skulle det bli med en ny flaska varje gång. Hur många flaskor behövs här?'],[480,'Du har räknat ut skillnaden. På hur många fyllningar ska glaset delas?'],[0.04,'Vilket tal ska delas, massan eller antalet fyllningar?'],[250,'Pröva: 250 · 20. Blir det massan på en flaska?']],
    ['Hur många fyllningar ska dela på flaskans glas?','Tänk vad det hade blivit om flaskan bara fylldes två gånger. Fortsätt på samma sätt.'],
    '500 g : 20 = 25 g glas per fyllning. En flaska som bara används en gång kostar hela sin massa varje gång. Därför är återanvändning högre upp i trappan.'),
  O('En tom syltburk av glas blir en ny burk. Ordna stegen.', ['Glaskrosset smälts i en ugn.','Porslin, lock och annat som inte är förpackningsglas tas bort.','Burken lämnas i insamlingen för glasförpackningar.','Det flytande glaset formas till en ny burk.'], 'CBAD',
    ['Vad måste göras innan glaset smälts?','Fel material i ugnen förstör det nya glaset. När måste det bort?'],
    'Burken samlas in (C). Fel material tas bort (B). Glaset smälts (A) och formas (D).', 'Vad händer om porslin följer med in i ugnen? När ska det alltså bort?'),
  V('Ett företag har räknat ut att en tygkasse kräver lika mycket resurser att tillverka som 50 papperskassar. När är tygkassen det bästa valet för miljön?', 'När den används varje vecka i flera år',
    [['Redan när den köps','Vad har den kostat i resurser innan den har använts en enda gång?'],['När den används en gång i månaden i ett år','Hur många papperskassar ersätter den då?'],['Aldrig, för den kräver mer resurser','Hur många gånger kan en tygkasse användas?']],
    ['Hur många papperskassar måste tygkassen ersätta?','Räkna ut ungefär hur många gånger den används i varje alternativ.'],
    'Tygkassen måste ersätta mer än 50 papperskassar för att löna sig. Används den varje vecka är den bäst efter ungefär ett år. Att använda saker länge är att förebygga avfall.'),
  V('En metallbit väger 90 g. Klassen mäter dess volym med vatten i ett mätglas. 1 ml är lika mycket som 1 cm³. Vilken metall är biten troligen?', 'Titan, 4,5 g/cm³',
    [['Magnesium, 1,7 g/cm³','Har du delat massan med hela vattenvolymen? Hur mycket steg vattnet?'],['Stål, 7,9 g/cm³','Räkna ut hur mycket vattnet har stigit. Vad blir massan delad med det?'],['Aluminium, 2,7 g/cm³','Vad skulle 20 cm³ aluminium väga?']],
    ['Hur mycket har vattenytan stigit?','Skillnaden mellan de två avläsningarna är metallbitens volym. Dela sedan massan med volymen.'],
    'Vattnet steg från 50 ml till 70 ml, så volymen är 20 cm³. 90 g : 20 cm³ = 4,5 g/cm³. Det stämmer med titan.', MATGLAS)
];

const A3 = [
  N('En maskindel av stål (7,9 g/cm³) har volymen 200 cm³. En del av aluminium (2,7 g/cm³) måste ha dubbelt så stor volym för att hålla lika bra. Hur många gram mindre väger aluminiumdelen?', 500,
    [[1040,'Har du räknat med att aluminiumdelen måste vara större?'],[1080,'Så mycket väger aluminiumdelen. Vad väger ståldelen?'],[1580,'Så mycket väger ståldelen. Vad väger aluminiumdelen?'],[2080,'Vilken del ska ha dubbel volym?']],
    ['Vilken volym har aluminiumdelen?','Räkna ut massan för varje del för sig med rätt volym. Jämför sedan.'],
    'Stål: 7,9 · 200 = 1 580 g. Aluminium: 2,7 · 400 = 1 080 g. 1 580 − 1 080 = 500 g. Det sparar bränsle i till exempel ett tåg eller en bil.'),
  V('På en förpackning står det: ”100 % återvinningsbar!” Vilken fråga är viktigast för att veta om materialet verkligen blir något nytt?', 'Hur stor del samlas in och återvinns?',
    [['Hur många färger har förpackningen?','Färger kan spela roll vid sorteringen. Men vad händer om förpackningen aldrig lämnas in?'],['Hur länge har företaget funnits?','Säger företagets ålder något om vad som händer med förpackningen?'],['Kan materialet teoretiskt smältas om?','Det är nästan det förpackningen redan säger. Vad måste också hända i verkligheten?']],
    ['Vad är skillnaden mellan att något kan återvinnas och att det blir återvunnet?','Följ förpackningen efter användningen. Vilka steg måste fungera?'],
    'Ordet återvinningsbar beskriver en möjlighet. Det säger inget om hur mycket som lämnas in, sorteras rätt och faktiskt blir nytt material.'),
  N('Att tillverka en termosmugg kräver lika mycket energi som 40 pappersmuggar i den här modellen. Varje diskning av termosmuggen kräver lika mycket som 0,2 pappersmugg. Efter hur många användningar har de två valen krävt lika mycket energi? (En ny pappersmugg används varje gång.)', 50,
    [[40,'Har du räknat med diskningen?'],[48,'Du har räknat med diskning 40 gånger. Vad har termosmuggen sammanlagt krävt efter 48 gånger?'],[200,'Hur mycket tjänar man varje gång, 0,2 eller resten av en pappersmugg?'],[32,'Diskningen gör att det tar längre tid, inte kortare. Vad tjänar man per gång?']],
    ['Hur mycket energi sparar termosmuggen varje gång den används, räknat i pappersmuggar?','Skillnaden per gång är en hel pappersmugg minus diskningen. Hur många gånger krävs för att täcka tillverkningen?'],
    'Varje gång sparas 1 − 0,2 = 0,8 pappersmugg. 40 : 0,8 = 50 användningar. Kontroll: termosmuggen 40 + 50 · 0,2 = 50.'),
  V('Ett företag ska göra cykelkorgar. Korgen ska tåla regn utan att målas, väga lite och kunna smältas om många gånger utan att bli sämre. Vilket material passar bäst?', 'Aluminium',
    [['Omålat stål','Vad händer med järnet i stål när det möter vatten och syre?'],['Polypropen','Titta på raden om omsmältning. Klarar plasten det kravet?'],['Koppar','Jämför densiteterna. Vilket krav klarar kopparn sämst?']],
    ['Vilka tre krav ska vara uppfyllda samtidigt?','Stryk ett material så snart det missar ett krav. Vilket blir kvar?'],
    'Omålat stål rostar. Polypropen blir sämre när det smälts om. Koppar har hög densitet, så korgen skulle väga mycket. Aluminium klarar alla tre kraven.',
    TABELL('Fyra material', ['Material','g/cm³','Smälts om'], [['Stål','7,9','många ggr'],['Polypropen','0,9','blir sämre'],['Koppar','9,0','många ggr'],['Aluminium','2,7','många ggr']])),
  V('En grupp ska mäta densiteten hos en träbit. De släpper den i ett mätglas med vatten och läser av hur mycket vattnet stiger, men biten flyter. Hur påverkas resultatet?', 'Densiteten blir för hög.',
    [['Densiteten blir för låg.','Volymen de läser av är för liten. Vad händer med massa : volym då?'],['Densiteten blir rätt.','Är hela biten under vattnet? Vilken volym mäter de då?']],
    ['Vilken del av träbiten tränger undan vatten?','Bestäm först om volymen blir för stor eller för liten. Fundera sedan på vad det gör med divisionen.'],
    'Bara delen under ytan tränger undan vatten, så volymen blir för liten. När massan delas med ett för litet tal blir densiteten för hög. Biten måste hållas helt under ytan med något tunt.'),
  N('En stad samlar in 200 kg plastförpackningar. 60 % av massan går att sortera ut till återvinning. Av den plasten blir 70 % nytt material. Hur många kilogram nytt material blir det?', 84,
    [[140,'Så mycket är 70 % av allt. Hur mycket plast är kvar efter sorteringen?'],[120,'Så mycket sorteras ut. Hur mycket av det blir nytt material?'],[260,'Procenten gäller i två steg. Vad är 70 % av det som är kvar efter det första?'],[36,'Så mycket försvinner i det andra steget. Hur mycket blir nytt material?']],
    ['Vad är de 70 procenten en del av?','Ta ett steg i taget. Hur många kilogram finns kvar efter sorteringen?'],
    '60 % av 200 kg är 120 kg. 70 % av 120 kg är 84 kg. En del försvinner i varje steg. Därför är det bra att också använda mindre plast från början.'),
  O('Fyra föremål har vägts och mätts. Ordna dem från lägst till högst densitet.', ['30 g och 20 cm³','24 g och 30 cm³','45 g och 10 cm³','60 g och 50 cm³'], 'BDAC',
    ['Räcker det att jämföra massorna?','Räkna ut massan för en kubikcentimeter för varje föremål.'],
    'B: 24 : 30 = 0,8. D: 60 : 50 = 1,2. A: 30 : 20 = 1,5. C: 45 : 10 = 4,5 g/cm³. Det som väger mest (D) har alltså inte högst densitet.', 'Har du räknat massa delat med volym för varje föremål?'),
  V('Amira har köpt en ny mobil. Den gamla fungerar men ligger i en låda. Vad är bäst enligt avfallstrappan?', 'Sälja den, så att någon annan använder den',
    [['Lämna den som elavfall direkt, så att metallerna återvinns','Mobilen fungerar. Finns det ett högre steg i trappan än materialåtervinning?'],['Spara den i lådan, så att den aldrig blir avfall','Gör mobilen någon nytta där? Behöver någon annan då köpa en ny?'],['Ta ut batteriet och slänga resten i restavfallet','Är det säkert att öppna en mobil? Vad finns i resten av den?']],
    ['Vilket steg i trappan passar en sak som fungerar?','Tänk på vilket val som gör att färre nya mobiler behöver tillverkas.'],
    'En fungerande mobil bör användas vidare. Då behövs färre nya, och mindre malm måste brytas. När den inte längre fungerar lämnas den hel som elavfall. Innan man säljer raderar man det som är privat.'),
  V('Naturvårdsverket skriver att ordningen i avfallstrappan ibland kan frångås. Vilket är det bästa skälet att inte materialåtervinna något?', 'Materialet innehåller ett farligt ämne som annars sprids.',
    [['Materialet har redan återvunnits en gång tidigare.','Kan till exempel metall smältas om flera gånger?'],['Materialet är vardagligt och finns överallt.','Blir ett vanligt material mindre värt att återvinna? Vad krävs för att göra nytt?'],['Materialet måste sorteras innan det kan användas.','Är det ett undantag, eller gäller det nästan all återvinning?']],
    ['När kan återvinning göra mer skada än nytta?','Tänk på vad som följer med materialet in i nästa sak som tillverkas.'],
    'Vissa ämnen som är förbjudna i dag finns i äldre saker. Då är det bättre att materialet tas bort ur kretsloppet, så att ämnet inte hamnar i nya produkter.')
];

omrade({ arskurs:'9', amne:'kemi', omrade:'kemin-i-naturen-i-samhallet-och-i-manniskokroppen', namn:'Kemin i naturen, i samhället och i människokroppen',
  vadKanDu:[
    { del:'kemi-ak9-reaktionsformler', spar:1, uppgift:R1[0] },
    { del:'kemi-ak9-kolets-kretslopp-klimat', spar:1, uppgift:K1[3] },
    { del:'kemi-ak9-material-atervinning', spar:1, uppgift:A1[2] },
    { del:'kemi-ak9-reaktionsformler', spar:2, uppgift:R2[1] },
    { del:'kemi-ak9-kolets-kretslopp-klimat', spar:2, uppgift:K2[1] },
    { del:'kemi-ak9-material-atervinning', spar:2, uppgift:A2[0] },
    { del:'kemi-ak9-reaktionsformler', spar:3, uppgift:R3[4] },
    { del:'kemi-ak9-kolets-kretslopp-klimat', spar:3, uppgift:K3[3] }
  ],
  delar:{
'kemi-ak9-reaktionsformler': {
  titel:'Reaktionsformler',
  forklaring:[
    'En [[reaktionsformel]] visar vad som händer i en kemisk reaktion. [[Reaktanterna|reaktant]] står före pilen och reagerar. [[Produkterna|produkt]] står efter pilen och bildas. Pilen betyder ”bildar”.',
    '[[Koefficienten|koefficient]] är den stora siffran före ett ämne. Den räknar hela molekyler. [[Index|index]] är den lilla siffran efter en atom. Den räknar atomer i en molekyl. En etta skrivs inte ut, varken som koefficient eller index.',
    'Atomer försvinner inte och nybildas inte. Därför ska varje [[atomslag]] vara lika många på båda sidor. Att [[balansera]] är att sätta rätt koefficienter. Index får inte ändras, för då blir det ett annat ämne: CO₂ är koldioxid, men CO är kolmonoxid.',
    'Ett bra arbetssätt är att vänta med det atomslag som finns i flest ämnen, ofta syre. Skriv till sist de minsta hela talen och räkna alla atomer en gång till.'
  ],
  exempel:{ titel:'Exempel: Metanol brinner', steg:[
    'Metanol, CH₄O, är ett bränsle i en del fartyg. Obalanserat: CH₄O + O₂ → CO₂ + H₂O.',
    'Kol: 1 före och 1 efter. Väte: 4 före, så det behövs 2 H₂O.',
    'Syre efter pilen: 2 + 2 = 4. En finns i metanolen, så 3 kommer från O₂. Det blir 1,5 O₂.',
    'Alla koefficienter multipliceras med 2, så att det blir hela tal: 2 CH₄O + 3 O₂ → 2 CO₂ + 4 H₂O.',
    'Kontroll: 2 C, 8 H och 8 O på båda sidor.'] },
  ord:{
    'reaktionsformel':'Visar med kemiska tecken vad som reagerar och vad som bildas.',
    'reaktant':'Ett ämne som reagerar. Det står före pilen.',
    'produkt':'Ett ämne som bildas. Det står efter pilen.',
    'koefficient':'Den stora siffran före ett ämne. Den visar antalet molekyler.',
    'index':'Den lilla siffran efter en atom. Den visar antalet atomer i molekylen.',
    'balansera':'Att sätta koefficienter så att varje atomslag är lika många på båda sidor.',
    'atomslag':'En sorts atom, till exempel kol eller syre.',
    'oxid':'Ett ämne där ett annat grundämne sitter ihop med syre, till exempel järnoxid.'
  },
  antal:8,
  spar:{ 1:R1, 2:R2, 3:R3 },
  skriv:{
    uppgift:'Järn kan reagera med klorgas till järnklorid, FeCl₃. En kompis har skrivit Fe + Cl₂ → FeCl₃ och säger att formeln är klar.\n\nSkriv en förklaring till kompisen på 6–8 meningar. Visa varför formeln inte är balanserad och hur man rättar den.',
    checklista:['Jag har räknat atomerna före och efter pilen.','Jag har använt orden koefficient och index.','Jag har förklarat varför index inte får ändras.','Jag har skrivit 6–8 meningar.'],
    exempel:'Ämnena i formeln är rätt, men räkna kloratomerna. Före pilen …',
    modell:{
      1:'Ämnena i formeln är rätt, men den är inte balanserad. Före pilen finns 2 kloratomer. Efter pilen finns 3 kloratomer. Man får inte ändra index, för då blir det ett annat ämne. Man ändrar koefficienterna i stället. Rätt formel är 2 Fe + 3 Cl₂ → 2 FeCl₃. Nu finns 2 järnatomer och 6 kloratomer på båda sidor.',
      2:'Du har valt rätt ämnen, men atomerna stämmer inte. Järnet är en atom på varje sida, men kloret är 2 atomer före och 3 efter. En atom kan inte bara dyka upp, så formeln måste balanseras. Du kan inte ändra index i FeCl₃, för då beskriver formeln ett annat ämne. I stället letar vi efter ett tal som både 2 och 3 går jämnt upp i, och det är 6. Koefficienten 3 framför Cl₂ ger 6 kloratomer, och koefficienten 2 framför FeCl₃ ger också 6. Då behövs 2 Fe, och formeln blir 2 Fe + 3 Cl₂ → 2 FeCl₃.',
      3:'Formeln visar rätt reaktanter och rätt produkt, men den bryter mot regeln att atomer varken försvinner eller nybildas. Kloret är 2 atomer före pilen och 3 efter. Det kan verka praktiskt att skriva FeCl₂ så att siffrorna stämmer, men index beskriver hur ämnet är uppbyggt, och FeCl₂ är ett annat ämne med andra egenskaper. Koefficienterna däremot säger bara hur många av varje som deltar, så dem får vi ändra. Eftersom 6 är det minsta tal som både 2 och 3 går upp i tar vi 3 Cl₂ och 2 FeCl₃. Då finns 2 järnatomer efter pilen, och därför behövs 2 Fe före. Formeln 2 Fe + 3 Cl₂ → 2 FeCl₃ har 2 Fe och 6 Cl på båda sidor. Dubbla tal skulle också stämma, men man väljer de minsta hela talen.'
    }
  }
},
'kemi-ak9-kolets-kretslopp-klimat': {
  titel:'Kolets kretslopp och klimatet',
  forklaring:[
    'Kol finns i stora [[kolförråd]]: luften, haven, marken och växterna samt berggrunden. Kolet flyttas hela tiden mellan dem. Det kallas [[kolets kretslopp]]. I luften finns kolet mest som koldioxid.',
    'En del går snabbt. [[Fotosyntesen|fotosyntes]] tar kol ur luften, och [[cellandning]] och nedbrytning lämnar tillbaka det inom dagar till några hundra år. Annat går mycket långsamt. [[Fossila bränslen]] och kalksten har bildats under miljontals år.',
    'När fossila bränslen brinner flyttas gammalt kol till luften på kort tid. [[Kolsänkor|kolsänka]], till exempel haven och växande skog, tar upp en del men inte allt. Mer koldioxid förstärker [[växthuseffekten|växthuseffekt]], och jorden blir varmare.',
    'Mycket går att göra, och mycket görs redan: el och värme utan fossila bränslen, nya sätt att resa och tillverka saker, och att skydda skog och våtmarker. Se upp med enheter: mängder kan räknas som kol eller som koldioxid. 1 ton kol blir ungefär 3,7 ton koldioxid.'
  ],
  exempel:{ titel:'Exempel: Var tar kolet vägen?', steg:[
    'En modell av en sjö: 30 ton kol per år kommer in med löv och växter från land.',
    '18 ton går ut i luften som koldioxid, och 5 ton följer med vattnet ut i en å.',
    'Resten hamnar på botten: 30 − 18 − 5 = 7 ton per år.',
    'Bottnen är ett kolförråd som växer. Slutsats: samma kol kan ta snabba eller långsamma vägar.'] },
  ord:{
    'kolförråd':'En plats där mycket kol finns, till exempel luften, haven eller berggrunden.',
    'kolets kretslopp':'Hur kol flyttas mellan luft, hav, mark, växter, djur och berggrund.',
    'fotosyntes':'Växter tar in koldioxid och vatten och bygger socker med hjälp av ljus.',
    'cellandning':'Celler använder socker och syre för att få energi. Då bildas koldioxid och vatten.',
    'fossila bränslen':'Olja, stenkol och naturgas. De har bildats av döda organismer under miljontals år.',
    'kolsänka':'Något som tar upp mer koldioxid än det släpper ut.',
    'växthuseffekt':'Gaser i luften håller kvar en del av värmen från jorden.',
    'växthusgas':'En gas som håller kvar värme i luften, till exempel koldioxid och metan.',
    'förbränning':'När ett ämne reagerar med syre och det brinner.',
    'kalksten':'En bergart av kalciumkarbonat, CaCO₃. Den innehåller kol.',
    'koldioxidlagring':'Att fånga in koldioxid från förbränning av växter och lagra den djupt i berggrunden.',
    'u':'Enhet för en atoms massa.'
  },
  antal:8,
  spar:{ 1:K1, 2:K2, 3:K3 },
  skriv:{
    uppgift:'I en insändare står det: ”Vi kan fortsätta elda olja och stenkol som förut, bara vi planterar träd.”\n\nSkriv ett svar på 6–8 meningar. Förklara med kolets kretslopp vad som stämmer och vad som inte räcker.',
    checklista:['Jag har skrivit vad som stämmer i insändaren.','Jag har använt orden kolförråd och fossila bränslen.','Jag har gett minst ett förslag på något samhället kan göra.','Jag har skrivit 6–8 meningar.'],
    exempel:'Det stämmer att träd tar upp koldioxid. Men …',
    modell:{
      1:'Det stämmer att träd tar upp koldioxid ur luften. En skog som växer är därför bra för klimatet. Men olja och stenkol är fossila bränslen. Deras kol har legat i berggrunden i miljontals år. När de brinner flyttas kolet till luften, som är ett mycket mindre kolförråd. Träden hinner inte ta upp allt. Därför behöver samhället också byta till el och värme utan fossila bränslen.',
      2:'Insändaren har rätt i att växande skog är en kolsänka. Träden tar koldioxid ur luften och lagrar kolet i stammar, rötter och mark. Men skogen är ett kolförråd som kan lämna ifrån sig kolet igen, till exempel om den brinner eller bryts ner. Kolet i fossila bränslen har däremot legat i berggrunden i miljontals år. Eldar vi upp dem kommer nytt kol in i det snabba kretsloppet varje år, och det finns inte mark till hur många träd som helst. Träd är alltså ett bra komplement men räcker inte ensamma. Samhället kan till exempel bygga ut fjärrvärme och tåg som drivs utan fossila bränslen.',
      3:'Insändaren bygger på något riktigt: haven och växande skog tar i dag upp ungefär hälften av människors utsläpp av koldioxid. Men resonemanget blandar ihop två sorters flyttar av kol. Skogen byter kol med luften inom det snabba kretsloppet, medan fossila bränslen för in kol från ett kolförråd som annars är avskilt i miljontals år. En fullvuxen skog tar upp allt mindre, och torka eller bränder kan göra att kolet går tillbaka till luften. Fortsätter utsläppen måste alltså ny skog planteras hela tiden, och det finns inte hur mycket mark som helst. Därför måste flödet från berggrunden minska, till exempel genom stål som görs med vätgas och uppvärmning utan olja. Att skydda och plantera skog är ändå värdefullt, eftersom det tar upp en del av det som redan har släppts ut. De två åtgärderna gör olika nytta och behövs tillsammans.'
    }
  }
},
'kemi-ak9-material-atervinning': {
  titel:'Material och återvinning',
  forklaring:[
    'Material har olika [[egenskaper|egenskap]], och de avgör vad materialet passar till. [[Densitet]] är massan för en viss volym: densitet = massa : volym. Enheten är ofta g/cm³. Något flyter i vatten om det har lägre densitet än vatten, som har 1,0 g/cm³.',
    '[[Metaller|metall]] och glas kan smältas om många gånger utan att bli sämre. Pappersfibrer blir kortare varje gång. [[Plast]] är många olika sorter, som måste skiljas åt. Textil kan bli nya kläder eller ny fiber om den är hel och ren.',
    '[[Avfallstrappan|avfallstrappan]] visar vad som är bäst för miljön: förebygga, [[återanvända]], [[materialåtervinna]], [[energiutvinna]] och sist [[deponera]]. Ordningen kan frångås, till exempel när ett material innehåller farliga ämnen.',
    'Batterier och [[elavfall]] lämnas i särskild insamling, i butik eller på återvinningscentralen. Öppna dem aldrig och elda dem aldrig. Kommunen berättar vad som gäller där du bor.'
  ],
  exempel:{ titel:'Exempel: Vad är skeden gjord av?', steg:[
    'En gammal sked väger 63 g. När den sänks ner i vatten stiger vattnet med 6 cm³.',
    'Densitet = massa : volym = 63 g : 6 cm³ = 10,5 g/cm³.',
    'I en tabell står det att silver har densiteten 10,5 g/cm³ och stål 7,9 g/cm³.',
    'Skeden är alltså troligen av silver. Den bör användas vidare eller säljas. Det är högre upp i avfallstrappan än att smälta om den.'] },
  ord:{
    'egenskap':'Hur ett material är, till exempel hårt, magnetiskt eller genomskinligt.',
    'densitet':'Massan för en viss volym, till exempel gram per kubikcentimeter (g/cm³).',
    'metall':'Material som järn, aluminium och koppar. Leder ström och kan smältas om.',
    'plast':'Material som oftast tillverkas av olja eller naturgas. Det finns många sorter, till exempel PET och polypropen.',
    'avfallstrappan':'Fem steg som visar i vilken ordning vi bör ta hand om saker och avfall.',
    'återanvända':'Att använda samma sak igen, till exempel laga den eller sälja den.',
    'materialåtervinna':'Att göra nytt material av det gamla, till exempel smälta om metall.',
    'energiutvinna':'Att elda avfall och ta vara på värmen.',
    'deponera':'Att lägga avfall för gott på en särskild plats, en deponi.',
    'elavfall':'Trasiga saker som har sladd eller batteri.',
    'restavfall':'Det som blir kvar när allt som kan återvinnas är bortsorterat.',
    'malm':'Berg som innehåller så mycket metall att det lönar sig att bryta det.',
    'pant':'En avgift som man får tillbaka när flaskan eller burken lämnas in.'
  },
  antal:8,
  spar:{ 1:A1, 2:A2, 3:A3 },
  skriv:{
    uppgift:'Ett elevkafé ska välja muggar. Förslag A är engångsmuggar av papper med ett tunt lager plast. Förslag B är muggar av hårdplast som diskas och kan användas i flera år.\n\nSkriv 6–8 meningar där du jämför förslagen och rekommenderar ett av dem.',
    checklista:['Jag har skrivit om materialens egenskaper.','Jag har använt avfallstrappan.','Jag har skrivit en fördel med det förslag jag inte väljer.','Jag har skrivit 6–8 meningar.'],
    exempel:'Jag rekommenderar förslag B. Hårdplast håller …',
    modell:{
      1:'Jag rekommenderar förslag B. Hårdplast går inte sönder så ofta och tål att diskas. Samma mugg kan användas i flera år. Då blir det mindre avfall, och det är det högsta steget i avfallstrappan. Engångsmuggarna blir avfall efter en enda gång. De har också plast på insidan, så papperet är knepigt att återvinna. En fördel med pappersmuggarna är att ingen behöver diska.',
      2:'Jag rekommenderar muggarna av hårdplast. Materialet är tåligt, tätt och väger lite, så muggarna kan diskas och användas många gånger. Enligt avfallstrappan är det bäst att förebygga avfall, och varje diskad mugg ersätter en engångsmugg. Pappersmuggen består av två material som sitter ihop, och därför är den besvärlig att materialåtervinna. Fördelen med papper är att kaféet slipper disk och att papper kommer från träd, inte från olja. Diskningen kräver förstås både vatten och energi. Därför bör kaféet köra full diskmaskin och använda muggarna så länge det går.',
      3:'Valet beror på hur länge muggarna används, så det räcker inte att jämföra en mugg med en annan. En hårdplastmugg kräver mer material att tillverka än en pappersmugg, men den är tålig och kan diskas hundratals gånger. Om kaféet är öppet varje vecka ersätter den snabbt många engångsmuggar, och då förebyggs avfall, vilket är högst upp i avfallstrappan. Pappersmuggen har ett plastlager som gör den vattentät, men lagret gör den också knepig att materialåtervinna, så den eldas ofta i stället. Till dess fördel talar att den inte kräver disk och att risken att den tappas bort inte spelar någon roll. Skulle hälften av hårdplastmuggarna försvinna varje termin kan resultatet bli det omvända. Jag rekommenderar ändå förslag B, om kaféet har en plats där muggarna lämnas tillbaka. När de till slut går sönder är de av ett enda material, och det gör dem mer användbara i återvinningen.'
    }
  }
}
  }
});
})();
/* === SLUT: kemin-i-naturen-i-samhallet-och-i-manniskokroppen === */

/* === OMRÅDE: systematiska-undersokningar-och-granskning-av-information === */
/* Kemi åk 9: Systematiska undersökningar och granskning av information. Alla annonser, varor och företag är skrivna för övningen. */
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
const RADER = (...r) => TEXT(null, ...r.map((x, i) => `${i + 1}. ${x}`));

/* ---------- ”Fritt från kemikalier”? (kemi-ak9-kemikaliefritt) ---------- */
const GOLV = TEXT('Annons (skriven för övningen)', 'Golvfin – helt fri från kemikalier!', 'Innehåller vatten, såpa av rapsolja och doftämnet limonen.', 'Vår limonen kommer från apelsinskal. Därför är den mildare än samma ämne från en fabrik.', 'Den färdiga blandningen har pH 9.', 'Ger ditt hem en härlig känsla.');

const F1 = [
  V('Vilken av sakerna är helt utan kemiska ämnen?', 'Ingen av dem',
    [['Ett nyplockat blåbär','Vad är bäret byggt av? Finns det vatten och socker i det?'],['Vatten från en källa i fjällen','Vad har vatten för kemisk formel?'],['Ren luft i en skog','Vilka gaser består luften av?']],
    ['Vad är allt omkring oss byggt av?','Försök skriva ett ämne som finns i varje sak. Går det för alla?'],
    'Bäret innehåller bland annat vatten, socker och färgämnen. Källvatten är H₂O med lösta mineraler. Luften är mest kväve och syre. Allt består av kemiska ämnen.'),
  V('I en annons (skriven för övningen) står det: ”Schampot Skumla – fritt från kemikalier!” På flaskan står det: vatten, tvättämnen, koksalt, parfym. Vad är fel med rubriken?', 'Allt i flaskan är kemiska ämnen.',
    [['Bara parfymen är en kemikalie.','Vatten är H₂O och koksalt är NaCl. Vad är de för något?'],['Schampo måste ha konstgjorda ämnen.','Handlar ordet kemiskt ämne om var något kommer ifrån?']],
    ['Vad är ett kemiskt ämne?','Ta ingredienserna en i taget. Vilka är byggda av atomer?'],
    'Vatten, koksalt, tvättämnen och parfymämnen är alla kemiska ämnen. Ingen vara kan vara fri från det. Företaget menar kanske något annat, men då borde det stå vad.'),
  T('Om ett ämne är farligt beror på vilket ämne det är och på hur mycket av det man får i sig. Vad kallas mängden? (Ordet börjar på d.)', 'dos', ['dosen','en dos','doser'],
    [['densitet','Densitet är massan för en viss volym. Vad kallas mängden som kommer in i kroppen?']],
    ['Vilket ord används om mängden av något som kommer in i kroppen?','Ordet är mycket kort. Det används också om vaccin.'],
    'Mängden kallas dos. Både ämnet och dosen avgör om det finns en risk.', 'Vilket kort ord beskriver en bestämd mängd av ett ämne?'),
  V('Många tror att det som kommer från naturen alltid är ofarligt. Vilket exempel visar tydligast att det inte stämmer?', 'Bolmört bildar själv ett starkt gift.',
    [['Målarfärg kan innehålla farliga ämnen.','Är målarfärg ett exempel på något som växer i naturen?'],['Regnvatten kan bli surt av utsläpp.','Varifrån kommer utsläppen? Visar det något om naturens egna ämnen?'],['Bomull kan ge mjuka och sköna tyger.','Säger exemplet något om fara?']],
    ['Vad måste exemplet handla om för att motbevisa påståendet?','Leta efter något som både kommer från naturen och är farligt.'],
    'Bolmört är en vild växt som är mycket giftig. Giftet är helt naturligt. Smaka aldrig på växter som en vuxen inte har godkänt.'),
  O('Hiba ser en annons som verkar vilseledande. Ordna det som händer.', ['Hiba anmäler annonsen till Konsumentverket.','Hiba jämför annonsens påstående med ingredienslistan.','Företaget måste ändra annonsen, om den bryter mot lagen.','Konsumentverket granskar företagets reklam.'], 'BADC',
    ['Vad bör Hiba göra innan en anmälan skickas in?','Myndigheten måste få veta något och sedan undersöka det. Vad kan det leda till?'],
    'Hiba kontrollerar påståendet (B) och anmäler (A). Konsumentverket kan granska reklamen (D), och företaget kan bli tvunget att ändra den (C). Alla anmälningar leder inte till en granskning, men de visar vad myndigheten bör titta på.', 'Vad måste ha hänt innan myndigheten känner till annonsen?'),
  V('Vilket påstående på en hudkräm går bäst att kontrollera mot ingredienslistan?', '”Utan parfym”',
    [['”Fri från kemikalier”','Vad skulle ingredienslistan innehålla om det var sant?'],['”Ren som naturen”','Vilket ämne ska man leta efter för att pröva det?'],['”Känns ljuvlig mot huden”','Är en känsla något som står i en ingredienslista?']],
    ['Vilket påstående handlar om en bestämd ingrediens?','Fråga vid varje påstående: vad skulle jag leta efter i listan?'],
    '”Utan parfym” säger att en viss sorts ingrediens saknas, och det går att kontrollera. De andra är för allmänna eller kan inte stämma.'),
  V('Vanillin ger smak åt glass. Ämnet finns i vaniljstänger och kan också framställas i en fabrik. Vad gäller för rent vanillin från de två källorna?', 'Molekylerna är likadana.',
    [['Det från fabriken har andra atomer.','Kan ett ämne heta vanillin om det har en annan formel?'],['Det från växten saknar kemisk formel.','Finns det något ämne som saknar formel?'],['Det från växten är alltid mildare.','Vad bestämmer ett ämnes egenskaper, molekylen eller var den är gjord?']],
    ['Vad är det som gör att ett ämne har sina egenskaper?','Båda har formeln C₈H₈O₃ och är uppbyggda på samma sätt. Vad betyder det?'],
    'Samma ämne har samma molekyler och samma egenskaper, oavsett var det kommer ifrån. Däremot innehåller en vaniljstång även många andra smakämnen, så smaken på glassen kan skilja sig.'),
  V('På en flaska avkalkningsmedel står det ”Med naturens egen kraft”. På baksidan finns farosymbolen för frätande. Vad ska man rätta sig efter?', 'Farosymbolen och texten vid den',
    [['Orden på framsidan, för de är störst','Vem har valt orden på framsidan, och varför?'],['Bara lukten, för farliga ämnen luktar starkt','Kan ett ämne vara farligt utan att det luktar?']],
    ['Vilken del av flaskan är reklam, och vilken del är en varning?','Fundera på vilken text företaget måste ha med enligt lag.'],
    'Farosymbolen måste finnas när ett medel är farligt på det sättet. Den visar hur medlet ska användas och förvaras säkert. Också naturliga syror kan vara frätande.'),
  V('I en annons (skriven för övningen) står det: ”Experter är överens: Tvättmedlet Blink är bäst!” Vad behöver man veta först för att kunna bedöma påståendet?', 'Vilka experterna är och vad de har testat',
    [['Hur länge tvättmedlet Blink har sålts i affärer','Visar tiden i affären att medlet tvättar bäst?'],['Hur många som har sett annonsen den här veckan','Blir ett påstående mer sant av att många ser det?']],
    ['Vem är det som säger att medlet är bäst?','”Experter” är ett allmänt ord. Vad saknas för att man ska kunna kontrollera det?'],
    'Utan namn och utan test går påståendet inte att kontrollera. Det kan också vara företaget självt som har valt experterna.')
];

const F2 = [
  V('Koksalt, NaCl, finns i blodet och i mat. Ändå går det inte att leva på havsvatten, som innehåller mycket av samma salt. Vad visar det?', 'Samma ämne kan både behövas och skada.',
    [['Saltet i havet är ett annat ämne än saltet i mat.','Båda är mest NaCl. Vad är det då som skiljer?'],['Naturligt salt är farligare än salt från en fabrik.','Varifrån kommer mycket av saltet som säljs i affären?'],['Salt är ofarligt så länge det är löst i vatten.','Är saltet i havet löst? Vad händer ändå?']],
    ['Vad är lika och vad är olika i de två fallen?','Ämnet är detsamma. Tänk på hur mycket av det som kommer in i kroppen.'],
    'Kroppen behöver lite salt, men mycket salt skadar den. Det är dosen som skiljer. Därför räcker det inte att veta vilket ämne det är.'),
  N('En handtvål på 300 g innehöll förut 2 % parfym. Nu står det: ”50 % mindre parfym!” Hur många gram parfym finns det i den nya tvålen, om påståendet stämmer?', 3,
    [[6,'Så mycket var det förut. Vad betyder 50 % mindre?'],[150,'Vad är 50 procent en del av här, tvålen eller parfymen?'],[1,'Det är den nya halten i procent. Hur många gram blir det?']],
    ['Hur mycket parfym fanns det i tvålen förut?','Räkna ut 2 % av 300 g. Vad händer sedan med den mängden?'],
    'Förut: 2 % av 300 g = 6 g. 50 % mindre är hälften: 3 g. Den som är allergisk mot parfym behöver ändå veta vilka ämnen som är kvar.'),
  V('En potatis har odlats i en trädgård utan bekämpningsmedel. Den har legat ljust och blivit grön. Vad stämmer om den?', 'Potatisen har själv bildat giftiga ämnen.',
    [['Den är ofarlig, för inget har sprutats på den.','Kan en växt bilda egna ämnen för att skydda sig?'],['Den gröna färgen har kommit från jorden.','Vilket ämne i växter är grönt? Var bildas det?']],
    ['Kan växter försvara sig mot djur som vill äta dem?','Fundera på vad som händer i en potatis som får ljus. Behövs en människa för det?'],
    'Potatis bildar ämnen som kallas glykoalkaloider, och de skyddar växten. Gröna, skadade och groende potatisar kan innehålla mer av dem. Det gröna är klorofyll och är en varningssignal. Ät inte de gröna delarna.'),
  V('En myndighet i Sverige prövar om ett bekämpningsmedel, till exempel ett myggmedel, får säljas. Vilken?', 'Kemikalieinspektionen',
    [['Konsumentverket','Den granskar bland annat reklam. Men vem prövar själva medlet innan det säljs?'],['Naturvårdsverket','Den arbetar med miljön. Men vilken myndighet har kemiska produkter som sitt område?'],['Livsmedelsverket','Äter man myggmedel? Vad har den myndigheten hand om?']],
    ['Vad är myggmedel för sorts vara?','Myndighetens namn berättar vad den arbetar med.'],
    'Kemikalieinspektionen prövar bekämpningsmedel och kontrollerar regler för kemiska produkter. Medel som inte är godkända får inte säljas här, även om reklamen kallar dem naturliga.'),
  V('En dagkräm misstänks innehålla ett ämne som är förbjudet i kosmetika. Vilken myndighet har tillsyn över kosmetiska produkter i Sverige?', 'Läkemedelsverket',
    [['Konsumentverket','Den granskar bland annat reklam. Men vem kontrollerar vad krämen innehåller?'],['Livsmedelsverket','Är en kräm mat? Vilken myndighet arbetar med sådant som används på kroppen?'],['Folkhälsomyndigheten','Den arbetar med hela befolkningens hälsa. Vilken myndighet kontrollerar enskilda produkter för kroppen?']],
    ['Vilken myndighet kontrollerar produkter som används på eller i kroppen?','Stryk myndigheten för mat och myndigheten för reklam. Vilken av de två som är kvar kontrollerar enskilda produkter?'],
    'Läkemedelsverket har tillsyn över kosmetiska produkter, till exempel krämer, schampo och smink. Kommunerna gör också en del av kontrollerna.'),
  V('Ett litet barn har tuggat på ett blad från en okänd krukväxt. Barnet verkar må bra. Någon säger: ”Det är ju bara natur.” Vad är klokast att göra?', 'En vuxen ringer och frågar Giftinformationscentralen.',
    [['Vänta och se om barnet börjar må dåligt.','Kan ett gift verka först efter en stund? Vem vet om växten är giftig?'],['Få barnet att kräkas så fort som möjligt.','Kan kräkning göra skadan värre? Vem bör man fråga först?']],
    ['Betyder naturligt att något är ofarligt?','Tänk på vem som har kunskap om växter och gifter, dygnet runt.'],
    'Giftinformationscentralen svarar på 010-456 67 00 när det inte är akut. Är det bråttom ringer man 112 och begär Giftinformationscentralen. Vänta inte på symtom, och framkalla inte kräkning utan att ha frågat.'),
  V('På en kräm står det stort: ”Fri från parabener!” Parabener är konserveringsmedel. En del av dem är tillåtna i kosmetika i bestämda mängder. Vad kan texten få köpare att tro, utan att det är visat?', 'Att andra krämer är farliga',
    [['Att krämen innehåller parfym','Säger texten något om parfym?'],['Att krämen håller längre','Vad gör ett konserveringsmedel? Skulle krämen hålla längre utan det?']],
    ['Vad tänker man om ett ämne som någon skryter med att inte använda?','Texten beskriver den egna krämen. Men vad antyder den om krämerna bredvid på hyllan?'],
    'En svensk tillsynsmyndighet kritiserade sådana påståenden år 2020, eftersom de kan få människor att tro att ett tillåtet ämne är hälsofarligt. Ett påstående kan alltså vara sant men ändå ge fel bild.'),
  V('På en burk honung står det: ”Helt utan kemikalier!” Vilken text är sann och går att kontrollera?', '”Bara honung, inget tillsatt”',
    [['”Honung utan kemiska ämnen”','Vad består honung av? Är socker och vatten kemiska ämnen?'],['”Naturlig och därför ofarlig för alla”','Kan man dra den slutsatsen av att något är naturligt?'],['”Renare än all annan honung”','Hur skulle man kunna kontrollera det mot all annan honung?']],
    ['Vad menade företaget troligen med sin text?','Pröva varje förslag: Stämmer det med kemin? Går det att undersöka?'],
    'Honung är mest socker och vatten, alltså kemiska ämnen. Att inget är tillsatt går att kontrollera. Att det är naturligt räcker inte som löfte: barn under ett år ska till exempel inte äta honung, eftersom den kan innehålla en skadlig bakterie.'),
  V('Omar är allergisk mot ett visst parfymämne och vet vad det heter. Hur kan Omar bäst välja en tvål?', 'Leta efter ämnets namn i ingredienslistan',
    [['Välja en tvål som det står ”naturlig” på','Kan ett parfymämne komma från en växt?'],['Välja den tvål som har svagast doft','Kan ämnet finnas i liten mängd utan att det luktar mycket?'],['Välja en tvål som är ”kemikaliefri”','Vad säger det ordet om just det ämne som Omar ska undvika?']],
    ['Vilken upplysning på tvålen handlar om bestämda ämnen?','Omar behöver veta om ett visst ämne finns med. Var står det?'],
    'Vissa parfymämnen som ofta ger allergi måste skrivas ut i ingredienslistan när halten är över en viss gräns. Att undvika ett bestämt ämne som man inte tål är klokt. Då behöver man namnet, inte ordet naturlig.')
];

const F3 = [
  V('Läs annonsen. Vilket av påståendena går att pröva med en mätning i ett labb?', 'Att blandningen har pH 9',
    [['Att hemmet får en härlig känsla','Vad skulle man mäta? Känner alla likadant?'],['Att den är fri från kemikalier','Behövs det en mätning, eller räcker ingredienslistan för att avgöra det?']],
    ['Vad måste ett påstående ha för att gå att mäta?','Leta efter en storhet som har ett värde och ett mätinstrument.'],
    'pH kan mätas med pH-meter. ”Härlig känsla” är en åsikt. ”Fri från kemikalier” behöver inte mätas, eftersom annonsen själv räknar upp kemiska ämnen.', GOLV),
  V('Läs annonsen. Vilka två påståenden strider mot kemin?', 'Kemikaliefri, och mildare limonen från skal',
    [['Kemikaliefri, och såpa gjord av rapsolja','Vad är såpa gjord av? Kan en växtolja användas till det?'],['Mildare limonen från skal, och pH 9','Såpa är basisk. Är pH 9 en rimlig siffra då?'],['Såpa gjord av rapsolja, och pH 9','Vilka ingredienser finns i flaskan? Stämmer rubriken med dem?']],
    ['Vad är ett kemiskt ämne, och vad bestämmer ett ämnes egenskaper?','Pröva påståendena ett i taget. Vad vet du om samma ämne från två källor?'],
    'Vatten, såpa och limonen är kemiska ämnen, så varan är inte kemikaliefri. Limonen har samma molekyler oavsett om den kommer från skal eller fabrik. Såpa kan göras av rapsolja och är basisk, så de två uppgifterna är rimliga.', GOLV),
  N('Ett koncentrerat golvmedel innehåller 40 g tvättämne per liter. Enligt anvisningen blandas 0,5 dl av medlet i en hink vatten. Hur många gram tvättämne hamnar i hinken?', 2,
    [[20,'0,5 dl är inte 0,5 liter. Hur många deciliter är det på en liter?'],[4,'Så mycket finns i en hel deciliter. Hur mycket togs det?'],[80,'Ska det bli mer eller mindre än i en hel liter?'],[0.2,'Kontrollera omvandlingen från deciliter till liter. Hur många deciliter är en liter?']],
    ['Hur många deciliter är en liter?','Räkna först ut hur mycket tvättämne det finns i 1 dl.'],
    '1 liter = 10 dl. I 1 dl finns 40 : 10 = 4 g. I 0,5 dl finns 2 g. I hinken är ämnet utspätt. Därför gäller varningstexten på flaskan främst det koncentrerade medlet, och anvisningen ska följas.'),
  V('Tabellen visar tre vattenlösningar i ett labb. Natriumhydroxid är en stark bas, och citronsyra är en svag syra. Vilken slutsats stämmer?', 'Q är mest frätande, för ämne och halt räknas.',
    [['P och Q är lika frätande, för halten är lika.','Spelar det någon roll vilket ämne det är?'],['Q och R är lika frätande, för ämnet är detsamma.','Hur många gånger högre är halten i den ena lösningen?'],['P är minst farlig, för citronsyra är naturlig.','Är det ursprunget som avgör hur frätande en lösning är?']],
    ['Vilka två saker avgör hur farlig en lösning är?','Jämför först två lösningar med samma halt. Jämför sedan två med samma ämne.'],
    'P och Q har samma halt men olika ämnen, och den starka basen fräter mer. Q och R har samma ämne, men Q har mycket högre halt. Både ämnet och dosen avgör. Skyddsglasögon används i labbet för alla tre.',
    TABELL('Tre lösningar', ['Lösning','Ämne','Halt'], [['P','citronsyra','5 %'],['Q','natriumhydroxid','5 %'],['R','natriumhydroxid','0,01 %']])),
  V('Amira säger: ”Alla kemikalier är farliga.” Liam svarar: ”Allt är kemikalier, så man behöver inte bry sig om varningar.” Vilken bedömning är bäst?', 'Båda har fel: man måste veta vilket ämne och hur mycket.',
    [['Amira har rätt: det säkraste är att undvika alla kemikalier.','Går det att undvika vatten och syre?'],['Liam har rätt: eftersom allt är kemikalier är varningar onödiga.','Är diskmedel och propplösare lika farliga? Vad är varningstexten till för?'],['Båda har rätt: det beror på hur man ser på saken.','Kan alla ämnen vara farliga samtidigt som inga varningar behövs?']],
    ['Vad stämmer i det Liam säger, och var går resonemanget fel?','Pröva båda påståendena på två ämnen: vatten och ett frätande medel.'],
    'Liam har rätt i att allt består av kemiska ämnen, men slutsatsen följer inte. En del ämnen är farliga redan i liten mängd och ska undvikas eller hanteras med skydd. Därför läser man märkningen.'),
  V('På en flaska vatten står det: ”Utan gluten och utan fett!” Varför kan texten vilseleda, fast den är sann?', 'Den antyder att annat vatten innehåller det.',
    [['Den döljer att vattnet är ett kemiskt ämne.','Säger texten något om kemiska ämnen?'],['Den visar att företaget har tillsatt något.','Säger texten att något har lagts till eller att något saknas?'],['Den är omöjlig att kontrollera i ett labb.','Går det att undersöka om det finns fett i vatten?']],
    ['Vilket vatten innehåller gluten eller fett?','Fundera på varför företaget lyfter fram något som gäller för alla liknande varor.'],
    'Inget vanligt vatten innehåller gluten eller fett. Texten får varan att verka bättre än andra fast den är likadan. När man granskar räcker det alltså inte att fråga om det är sant. Fråga också vad det antyder.'),
  O('Ordna meningarna så att resonemanget hänger ihop. Börja med det som annonsen säger.', ['Därför behöver jag veta vilka ämnen oljan innehåller och hur mycket.','I annonsen står det att oljan är ofarlig, eftersom den kommer från en växt.','Alltså räcker inte växten som bevis för att oljan är ofarlig.','Men växter kan bilda både ofarliga och giftiga ämnen.'], 'BDCA',
    ['Vilken mening invänder mot annonsen?','Invändningen kommer före slutsatsen. Vad behöver man sedan ta reda på?'],
    'Först kommer påståendet (B) och sedan kunskapen som talar emot (D). Slutsatsen är att beviset inte räcker (C). Då vet man vad som saknas (A).', 'Vad är påståendet, vad talar emot det och vad blir slutsatsen?'),
  V('Tre sorters målarfärg har olika text på burken. Vilken text ger köparen bäst hjälp att göra ett säkert val?', '”Kan irritera ögonen. Använd skyddsglasögon.”',
    [['”Giftfri färg som är snäll mot hela familjen.”','Vilket ämne handlar det om, och vad kan man kontrollera?'],['”Gjord med omtanke. Miljövänlig i alla led.”','Står det vad som har mätts eller jämförts?']],
    ['Vad behöver man veta för att skydda sig?','Jämför: Vilken text är bestämd, och vilka är allmänna löften?'],
    'En varning kan låta som en nackdel, men den säger vad risken är och vad man ska göra. Ord som giftfri, snäll och miljövänlig är vaga om det inte står vad de bygger på.'),
  V('Tre av meningarna stämmer. Vilken stämmer inte?', 'Mening 3',
    [['Mening 1','Tänk på vanillin som görs i en fabrik och används i glass. Vad visar det?'],['Mening 2','Tänk på växter som man absolut inte ska smaka på. Vad innehåller de?'],['Mening 4','Vad bestämmer ett ämnes egenskaper? Ändras molekylen av var den är gjord?']],
    ['Vilken mening glömmer bort dosen?','Pröva med koksalt. Är det tillåtet? Är det ofarligt i hur stor mängd som helst?'],
    'Att ett ämne är tillåtet betyder att det får användas på ett visst sätt och ofta upp till en viss gräns. I stor mängd kan det ändå skada. De andra meningarna stämmer.',
    RADER('Ett framställt ämne kan vara ofarligt i den mängd som används.','Ett ämne från naturen kan vara giftigt i liten mängd.','Ett ämne som är tillåtet är ofarligt i alla mängder.','Samma ämne har samma egenskaper, oavsett var det kommer ifrån.'))
];

omrade({ arskurs:'9', amne:'kemi', omrade:'systematiska-undersokningar-och-granskning-av-information', namn:'Systematiska undersökningar och granskning av information',
  vadKanDu:[
    { del:'kemi-ak9-kemikaliefritt', spar:1, uppgift:F1[1] },
    { del:'kemi-ak9-kemikaliefritt', spar:1, uppgift:F1[6] },
    { del:'kemi-ak9-kemikaliefritt', spar:2, uppgift:F2[0] },
    { del:'kemi-ak9-kemikaliefritt', spar:2, uppgift:F2[8] },
    { del:'kemi-ak9-kemikaliefritt', spar:3, uppgift:F3[3] },
    { del:'kemi-ak9-kemikaliefritt', spar:3, uppgift:F3[4] }
  ],
  delar:{
'kemi-ak9-kemikaliefritt': {
  titel:'”Fritt från kemikalier”?',
  forklaring:[
    'Allt omkring oss består av [[kemiska ämnen|kemiskt ämne]], också vatten, luft och mat. Därför kan ingen produkt vara fri från kemiska ämnen. I vardagen säger många [[kemikalie]] om ämnen som har tillverkats, men det säger inget om ifall de är farliga.',
    'Om något är farligt beror på vilket ämne det är och på [[dosen|dos]]. Det beror inte på om ämnet är [[naturligt]] eller [[framställt]]. Samma ämne har samma egenskaper oavsett var det kommer ifrån. En del växter är mycket giftiga.',
    'Det betyder inte att alla kemikalier är ofarliga. En del ämnen är klokt att undvika eller hantera med skydd. Läs därför märkningen: farosymboler, varningstext och [[ingredienslista]]. Smaka eller prova aldrig ett ämne för att ta reda på om det är farligt.',
    'Granska ett [[påstående]] med frågor: Vad påstås? Stämmer det med kemin? Vad saknas? Vem säger det, och varför? Hur kan det kontrolleras? Flera myndigheter kontrollerar varor och reklam. Annonserna här är skrivna för övningen.'
  ],
  exempel:{ titel:'Exempel: Granska ett ljus', steg:[
    'En annons, skriven för övningen: ”Ljuset Kvällsro av bivax – naturligt och därför helt utan utsläpp!”',
    'Vad påstås? Att ljuset inte ger några utsläpp, eftersom bivax är naturligt.',
    'Stämmer det med kemin? Nej. Bivax innehåller kol och väte. När det brinner bildas koldioxid och vatten, och lite sot.',
    'Vad saknas? Annonsen säger inte vad som har mätts.',
    'En ärligare text: ”Ljus av bivax, utan tillsatt parfym.” Det går att kontrollera.'] },
  ord:{
    'kemiskt ämne':'Det som allt består av, till exempel vatten, syre och socker.',
    'kemikalie':'Ett kemiskt ämne eller en blandning. Ordet används ofta om sådant som har tillverkats.',
    'dos':'Hur mycket av ett ämne man får i sig.',
    'halt':'Hur stor del av en blandning som är ett visst ämne, till exempel i procent.',
    'naturligt':'Kommer från naturen. Det betyder inte ofarligt.',
    'framställt':'Tillverkat i en fabrik eller ett labb.',
    'påstående':'Något som någon säger är sant.',
    'vilseledande':'Får någon att tro något som inte stämmer.',
    'ingredienslista':'En lista på förpackningen över ämnena i varan.',
    'frätande':'Kan skada hud, ögon och material.',
    'kosmetika':'Produkter för kroppen, till exempel tvål, schampo, hudkräm och smink.',
    'myndighet':'En del av staten eller kommunen som ser till att lagar följs.',
    'tillsyn':'Att kontrollera att regler följs.',
    'koncentrerat':'Med mycket av ämnet i lite vätska. Motsatsen är utspätt.'
  },
  antal:8,
  spar:{ 1:F1, 2:F2, 3:F3 },
  skriv:{
    uppgift:'Här är en annons, skriven för övningen:\n\n”Handkrämen Mossmjuk. 100 % naturlig, helt utan kemikalier. Därför passar den alla!”\n\nGranska annonsen i 6–8 meningar. Avsluta med en mening som skulle kunna stå i en ärlig annons.',
    checklista:['Jag har förklarat vad som är fel med ”utan kemikalier”.','Jag har förklarat att naturligt inte är samma sak som ofarligt.','Jag har skrivit vad som saknas i annonsen.','Jag har skrivit 6–8 meningar.'],
    exempel:'Annonsen påstår att krämen är helt utan kemikalier. Det kan inte stämma, eftersom …',
    modell:{
      1:'Annonsen påstår att krämen är helt utan kemikalier. Det kan inte stämma, eftersom allt består av kemiska ämnen. Vatten och oljor är också kemiska ämnen. Naturligt betyder inte ofarligt. En del växter innehåller ämnen som ger allergi eller är giftiga. Det saknas en ingredienslista i annonsen. En ärlig text kan vara: ”Handkräm med rapsolja och bivax, utan parfym.”',
      2:'Annonsen försöker få krämen att verka säker genom två ord: naturlig och kemikaliefri. Men en kräm består av kemiska ämnen, till exempel vatten, fetter och konserveringsmedel. Att något är naturligt säger bara var det kommer ifrån. Om krämen passar en person beror på vilka ämnen den innehåller och hur mycket. Den som är allergisk mot ett växtämne kan få utslag, även om ämnet är naturligt. Därför är det ett problem att annonsen inte berättar vad som finns i krämen. En ärligare text är: ”Handkräm med havreolja, utan parfym – läs hela ingredienslistan på burken.”',
      3:'Annonsen bygger på en slutsats som inte håller: krämen är naturlig, alltså passar den alla. För det första är påståendet om kemikalier omöjligt, eftersom även vatten och växtoljor är kemiska ämnen. För det andra avgör inte ursprunget om ett ämne är ofarligt, utan ämnets egenskaper och dosen. Samma doftämne kan ge allergi vare sig det kommer från en blomma eller en fabrik. Företaget vill sälja och har därför skäl att välja ord som låter trygga, men det visar varken ingredienser eller tester. Det betyder inte att krämen är dålig, bara att annonsen inte hjälper oss att veta. Den som vill kontrollera kan läsa ingredienslistan och anmäla vilseledande reklam till Konsumentverket. En ärlig mening vore: ”Mossmjuk innehåller sex ingredienser, och alla står på burken.”'
    }
  }
}
  }
});
})();
/* === SLUT: systematiska-undersokningar-och-granskning-av-information === */
