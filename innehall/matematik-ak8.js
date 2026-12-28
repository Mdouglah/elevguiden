/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* === OMRÅDE: taluppfattning-och-tals-anvandning (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const pot = (b, e) => `${b}${supStr(e)}`;
const times = (b, e) => Array(e).fill(b).join(' · ');
const avr = v => Math.round(v * 1e6) / 1e6;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
const tvaNamn = () => { const a = pick(NAMN); let b = pick(NAMN); while (b === a) b = pick(NAMN); return [a, b]; };
const lcm = (a, b) => a * b / gcd(a, b);
const fr = (n, d) => { const g = gcd(n, d); return { n: n / g, d: d / g }; };
const BRAK_INSTR = 'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.';
/* Skriver a = b = c men hoppar över steg som är likadana som steget före */
const ekv = (...d) => d.filter((x, i) => i === 0 || x !== d[i - 1]).join(' = ');

/* ---------- Del 1: Potenser och tiopotenser (matematik-ak8-potenser) ---------- */
const P = {
  /* Spår 1 */
  /* Från gamla Elevguiden (POT8.g1) */
  raknaUt(){ const b = rnd(2,5), e = b === 2 ? rnd(3,6) : rnd(2,4), ans = b ** e;
    return numQ({ prompt:`Räkna ut ${pot(b, e)}.`, answer:ans,
      hints:[`Vad betyder den lilla siffran ${e}? Hur många ${b}:or ska gångras med varandra?`, `Skriv ut det: ${times(b, e)}. Räkna två tal i taget.`],
      solution:`${pot(b, e)} = ${times(b, e)} = ${ans}. Basen är ${b} och exponenten är ${e}.`,
      wrongs:[[b * e, `Du räknade ${b} · ${e}. Vad betyder exponenten ${e}?`],[e ** b, 'Du bytte plats på basen och exponenten. Vilket tal ska gångras med sig självt?']] }); },
  /* Från gamla Elevguiden (POT8.g2) */
  skrivSomPotens(){ const b = rnd(2,9); let e = rnd(3,6); while (e === b) e = rnd(3,6);
    return choiceQ({ instr:'Välj rätt potens.', prompt:`Skriv ${times(b, e)} som en potens.`,
      options:[pot(b, e), pot(e, b), `${b} · ${e}`, `${b * e}`], answer:pot(b, e),
      hints:['Vilket tal gångras med sig självt? Det är basen.', `Räkna hur många ${b}:or det är. Det antalet blir exponenten.`],
      solution:`Det är ${e} stycken ${b}:or som gångras. Basen är ${b} och exponenten är ${e}: ${pot(b, e)}.`,
      diagnose: () => 'Basen är talet som gångras. Exponenten, den lilla siffran uppe till höger, visar hur många gånger. Vilket är vilket här?' }); },
  /* Från gamla Elevguiden (POT8.g3) */
  tiopotens(){ const e = rnd(2,7), ans = 10 ** e;
    if (Math.random() < 0.5) return numQ({ prompt:`Skriv 10${supStr(e)} som ett vanligt tal.`, answer:ans,
      hints:['10² = 10 · 10 = 100. Hur många nollor blev det?', `Exponenten visar antalet nollor. 10${supStr(e)} är en etta följd av ${e} nollor.`],
      solution:`10${supStr(e)} = ${times(10, e)} = ${numSp(ans)}`,
      wrongs:[[10 * e, `Du räknade 10 · ${e}. Hur många tior ska gångras med varandra?`],[10 ** (e - 1), 'Räkna nollorna en gång till. Hur många nollor ger exponenten?'],[10 ** (e + 1), 'Räkna nollorna en gång till. Hur många nollor ger exponenten?']] });
    return choiceQ({ instr:'Välj rätt tiopotens.', prompt:`Skriv ${numSp(ans)} som en tiopotens.`,
      options:[`10${supStr(e)}`, `10${supStr(e + 1)}`, `10${supStr(e - 1)}`, `${e}${supStr(10)}`], answer:`10${supStr(e)}`,
      hints:['Hur många nollor har talet?', `${numSp(ans)} har ${e} nollor. Exponenten är lika med antalet nollor.`],
      solution:`${numSp(ans)} har ${e} nollor, så ${numSp(ans)} = 10${supStr(e)}.`,
      diagnose: v => v === `${e}${supStr(10)}` ? 'Här har basen och exponenten bytt plats. I en tiopotens är basen 10. Vilket tal ska stå uppe till höger?' : 'Räkna bara nollorna, inte ettan. Hur många är de?' }); },
  vika(){ const n = rnd(3,7), ans = 2 ** n;
    return numQ({ prompt:`Ett papper viks på mitten ${n} gånger. Varje vikning gör antalet lager dubbelt så stort. Hur många lager blir det?`, answer:ans,
      hints:['1 vikning ger 2 lager och 2 vikningar ger 4 lager. Vad händer med antalet lager vid varje ny vikning?', `Antalet lager är 2 gånger sig självt lika många gånger som du viker: 2${supStr(n)} = ${times(2, n)}.`],
      solution:`2${supStr(n)} = ${times(2, n)} = ${ans} lager.`,
      wrongs:[...(2 * n !== 2 ** (n - 1) ? [[2 * n, `Du räknade 2 · ${n}. Antalet lager blir dubbelt så stort varje gång. Vad blir 2 · 2 · 2 …?`]] : []),[2 ** (n - 1), 'Kontrollera: 1 vikning ger 2 lager. Hur många tvåor ska gångras?']] }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (POT8.f1), med varianterna från lektionen */
  ordning(){ const t = rnd(0,3); let expr, ans, w, h, losn;
    if (t === 0) { const a = rnd(2,6), b = rnd(2,5); expr = `${a} · ${pot(b, 2)}`; ans = a * b * b; h = `Börja med ${pot(b, 2)} = ${b * b}.`; losn = `${pot(b, 2)} = ${b * b}. ${a} · ${b * b} = ${ans}.`;
      w = [[(a * b) ** 2, `Du räknade ${a} · ${b} först. Vad räknas först, potensen eller gånger?`],[a * b * 2, `${pot(b, 2)} betyder ${b} · ${b}. Vad blir det?`]]; }
    else if (t === 1) { const a = rnd(2,9), b = rnd(2,3); expr = `${a} + ${pot(b, 3)}`; ans = a + b ** 3; h = `Börja med ${pot(b, 3)} = ${times(b, 3)} = ${b ** 3}.`; losn = `${pot(b, 3)} = ${b ** 3}. ${a} + ${b ** 3} = ${ans}.`;
      w = [[(a + b) ** 3, `Du räknade ${a} + ${b} först. Vad räknas först, potensen eller plus?`],[a + 3 * b, `${pot(b, 3)} betyder ${times(b, 3)}. Vad blir det?`]]; }
    else if (t === 2) { const a = rnd(2,5), b = rnd(1,5); expr = `(${a} + ${b})${supStr(2)}`; ans = (a + b) ** 2; h = `Börja med parentesen: ${a} + ${b} = ${a + b}.`; losn = `${a} + ${b} = ${a + b}. ${pot(a + b, 2)} = ${a + b} · ${a + b} = ${ans}.`;
      w = [[a * a + b * b, `Du upphöjde talen var för sig. Vad räknas först när det finns en parentes?`],[a + b * b, 'Vad räknas först när det finns en parentes?']]; }
    else { const b = rnd(2,4), c = b * b + rnd(1,12); expr = `${c} − ${pot(b, 2)}`; ans = c - b * b; h = `Börja med ${pot(b, 2)} = ${b * b}.`; losn = `${pot(b, 2)} = ${b * b}. ${c} − ${b * b} = ${ans}.`;
      w = [[c - 2 * b, `${pot(b, 2)} betyder ${b} · ${b}. Vad blir det?`]]; if (c - b >= 0) w.push([(c - b) ** 2, `Du räknade ${c} − ${b} först. Vad räknas först, potensen eller minus?`]); }
    return numQ({ prompt:`Räkna ut ${expr}.`, answer:ans,
      hints:['Ordningen är: parenteser, potenser, gånger och delat, plus och minus. Vad står först i den listan här?', h],
      solution:losn, wrongs:w }); },
  talGanger(){ const t = rnd(0,2);
    if (t === 0) { const m = rnd(2,9), e = rnd(2,5), ans = m * 10 ** e;
      return numQ({ prompt:`Skriv ${m} · 10${supStr(e)} som ett vanligt tal.`, answer:ans,
        hints:[`Hur mycket är 10${supStr(e)}?`, `10${supStr(e)} = ${numSp(10 ** e)}. Räkna ${m} · ${numSp(10 ** e)}.`],
        solution:`10${supStr(e)} = ${numSp(10 ** e)}. ${m} · ${numSp(10 ** e)} = ${numSp(ans)}.`,
        wrongs:[[m * 10 * e, `Du räknade ${m} · 10 · ${e}. Hur mycket är 10${supStr(e)}?`],[m * 10 ** (e - 1), 'Räkna nollorna i tiopotensen igen. Hur många ska det bli?']] }); }
    if (t === 1) { const m = pick([1.5,2.5,3.5,4.2,6.5,7.5,1.2,8.4]), e = rnd(2,4), ans = Math.round(m * 10 ** e);
      return numQ({ prompt:`Skriv ${fmt(m)} · 10${supStr(e)} som ett vanligt tal.`, answer:ans,
        hints:[`Hur mycket är 10${supStr(e)}? Åt vilket håll flyttas kommat när du gångrar med det?`, `Gånger 10${supStr(e)} flyttar kommat ${e} steg åt höger: ${fmt(m)} · ${numSp(10 ** e)}.`],
        solution:`${fmt(m)} · ${numSp(10 ** e)} = ${numSp(ans)}. Kommat flyttas ${e} steg åt höger.`,
        wrongs:[[Math.round(m * 10 ** (e - 1)), `Kommat ska flyttas ${e} steg. Hur många steg flyttade du det?`],[Math.round(m * 10 ** (e + 1)), `Kommat ska flyttas ${e} steg. Hur många steg flyttade du det?`]] }); }
    const m = rnd(2,9), e = rnd(3,6), v = m * 10 ** e;
    return numQ({ instr:'Skriv exponenten som ett tal.', prompt:`${numSp(v)} = ${m} · 10ˣ. Vilket tal är x?`, answer:e,
      hints:[`Hur många nollor har ${numSp(v)}?`, `${numSp(v)} = ${m} · ${numSp(10 ** e)}. Hur skriver du ${numSp(10 ** e)} som en tiopotens?`],
      solution:`${numSp(v)} = ${m} · ${numSp(10 ** e)} = ${m} · 10${supStr(e)}. Alltså är x = ${e}.`,
      wrongs:[[e + 1, `Räkna bara nollorna, inte siffran ${m}. Hur många nollor är det?`]] }); },
  decimalPotens(){ const [b, e] = pick([[0.5,2],[0.5,3],[0.2,2],[0.3,2],[0.1,3],[1.5,2],[1.2,2],[0.2,3],[0.4,2],[2.5,2],[1, rnd(5,12)]]), ans = avr(b ** e);
    const w = [[avr(b * e), `Du räknade ${fmt(b)} · ${e}. Vad betyder exponenten ${e}?`]];
    if (b < 1) w.push([avr(ans * 10 ** e), 'Räkna decimalerna i alla tal du gångrar. Hur många decimaler ska svaret ha?']);
    return numQ({ prompt:`Räkna ut ${fmt(b)}${supStr(e)}.`, answer:ans,
      hints:[b === 1 ? `Vad blir 1 · 1? Och 1 · 1 · 1?` : `Skriv ut det som gånger: ${times(fmt(b), e)}. Blir svaret större eller mindre än ${fmt(b)}?`,
        b === 1 ? 'Hur många ettor du än gångrar blir det samma tal.' : `Räkna utan komma först och sätt sedan in kommat. Svaret ska ha lika många decimaler som talen tillsammans.`],
      solution: b === 1 ? `1${supStr(e)} = ${times(1, e)} = 1. Ettor gånger varandra blir alltid 1.` : `${fmt(b)}${supStr(e)} = ${times(fmt(b), e)} = ${fmt(ans)}.${b < 1 ? ` Ett tal mindre än 1 blir mindre när det gångras med sig självt.` : ''}`,
      wrongs:w }); },
  jamfor(){ const [a, b] = pick([[2,5],[2,6],[3,4],[2,3],[3,5],[2,7]]);
    /* Oftast är det tredje talet mindre, så att det är jämförelsen mellan de två första som avgör */
    const mindre = Math.random() < 0.7, hog = Math.max(a ** b, b ** a);
    let c, d; do { c = rnd(2,9); d = rnd(2,3); } while ([a ** b, b ** a].includes(c ** d) || (c === a && d === b) || (c === b && d === a) || (mindre ? c ** d > hog : c ** d < hog));
    const t = [[pot(a, b), a ** b], [pot(b, a), b ** a], [pot(c, d), c ** d]], max = t.reduce((m, x) => x[1] > m[1] ? x : m);
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket tal är störst: ${t.map(x => x[0]).join(', ').replace(/, ([^,]*)$/, ' eller $1')}?`,
      options:t.map(x => x[0]), answer:max[0],
      hints:['Räkna ut varje potens. Vad betyder exponenten?', `Till exempel är ${pot(a, b)} = ${times(a, b)} = ${a ** b}. Räkna ut de andra på samma sätt.`],
      solution:t.map(x => `${x[0]} = ${x[1]}`).join(', ') + `. Störst är ${max[0]}.`,
      diagnose: () => 'Ett stort tal i exponenten ger inte alltid störst värde. Har du räknat ut alla tre?' }); },

  /* Spår 3 */
  /* Från gamla Elevguiden (POT8.f3) */
  multLag(){ const b = pick([2,3,5,7,10]), m = rnd(2,6); let n = rnd(2,6); while (m === 2 && n === 2) n = rnd(2,6);
    return choiceQ({ instr:'Välj rätt potens.', prompt:`Skriv ${pot(b, m)} · ${pot(b, n)} som en enda potens.`,
      options:alt(pot(b, m + n), [pot(b, m * n), pot(b * b, m + n), pot(b * b, m * n)]), answer:pot(b, m + n),
      hints:[`Skriv ut faktorerna. Hur många ${b}:or gångras totalt?`, `${m} stycken och ${n} stycken ${b}:or blir ${m + n} stycken. Basen är kvar.`],
      solution:`${pot(b, m)} · ${pot(b, n)} = ${pot(b, m + n)}, eftersom ${m} + ${n} = ${m + n}. När basen är samma läggs exponenterna ihop.`,
      diagnose: () => 'Ändras basen när du gångrar potenserna? Och ska exponenterna läggas ihop eller gångras?' }); },
  /* Från gamla Elevguiden (POT8.u1), här med : som i lektionen */
  delaLag(){ const b = pick([2,3,5,10]), m = rnd(5,10), n = rnd(2,m - 2);
    return choiceQ({ instr:'Välj rätt potens.', prompt:`Skriv ${pot(b, m)} : ${pot(b, n)} som en enda potens.`,
      options:alt(pot(b, m - n), [pot(b, m + n), pot(b, m * n), pot(1, m - n)]), answer:pot(b, m - n),
      hints:[`Tänk dig ${m} stycken ${b}:or ovanför ett bråkstreck och ${n} under. Hur många kan du stryka?`, `Det blir ${m} − ${n} stycken ${b}:or kvar. Basen är kvar.`],
      solution:`${pot(b, m)} : ${pot(b, n)} = ${pot(b, m - n)}, eftersom ${m} − ${n} = ${m - n}. När du delar potenser med samma bas drar du bort exponenterna.`,
      diagnose: () => 'Basen ändras inte. Vad gör du med exponenterna när du delar?' }); },
  vilketSant(){
    const SANT = [['10⁰ = 1','Mönstret 10³ = 1 000, 10² = 100, 10¹ = 10 delas med 10 varje steg. Nästa steg blir 10⁰ = 1.'],['2⁴ = 4²','2⁴ = 16 och 4² = 16.'],['(−2)³ = −2³','(−2)³ = (−2) · (−2) · (−2) = −8, och −2³ = −8.'],['10³ · 10² = 10⁵','Exponenterna läggs ihop: 3 + 2 = 5.'],['0,5² = 0,25','0,5 · 0,5 = 0,25.'],['1⁸ = 1','Ettor gånger varandra blir 1.'],['10⁶ : 10² = 10⁴','Exponenterna dras bort: 6 − 2 = 4.'],['(−3)² = 9','(−3) · (−3) = 9.']];
    const FALSKT = [['2³ = 3²','2³ = 8, men 3² = 9.'],['(−3)² = −3²','(−3)² = 9, men −3² betyder −(3 · 3) = −9.'],['5⁰ = 0','Alla tal utom 0 upphöjt till 0 blir 1. 5⁰ = 1.'],['2³ · 2² = 4⁵','Basen ändras inte. 2³ · 2² = 2⁵ = 32, men 4⁵ = 1 024.'],['10⁶ : 10² = 10³','Exponenterna dras bort: 6 − 2 = 4, inte 3.'],['1¹⁰⁰ = 100','Ettor gånger varandra blir 1.'],['0,5² = 1','0,5 · 0,5 = 0,25, inte 0,5 · 2.'],['3² · 3³ = 3⁶','Exponenterna läggs ihop: 2 + 3 = 5, inte 6.'],['10⁴ = 40','10⁴ = 10 000. Exponenten är inte en faktor.'],['2⁵ = 10','2⁵ = 32. Det är inte 2 · 5.']];
    const s = pick(SANT), f = shuffle(FALSKT).slice(0, 2), alla = [s, ...f];
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:'Bara ett av påståendena stämmer. Vilket?', options:alla.map(x => x[0]), answer:s[0],
      hints:['Räkna ut båda sidor i varje påstående. Blir de lika?', 'Tänk på reglerna: samma bas vid gånger ger plus i exponenten, och vid delat minus. Ett tal upphöjt till 0 är 1.'],
      solution:`${s[0]} stämmer. ${s[1]} De andra stämmer inte: ${f.map(x => x[1]).join(' ')}`,
      diagnose: raw => { const x = f.find(y => y[0] === raw); return x ? `Kontrollera: ${x[1]} Vilket av de andra påståendena stämmer?` : null; } }); },
  vikaTjock(){
    if (Math.random() < 0.5) { const n = rnd(6,10), ans = avr(0.1 * 2 ** n);
      return numQ({ instr:'Svara i millimeter, bara talet.', prompt:`Ett papper är 0,1 mm tjockt. Anta att det gick att vika det på mitten ${n} gånger. Hur tjock skulle bunten bli?`, answer:ans,
        hints:['Hur många lager blir det efter alla vikningar?', `Det blir 2${supStr(n)} = ${numSp(2 ** n)} lager. Varje lager är 0,1 mm.`],
        solution:`2${supStr(n)} = ${numSp(2 ** n)} lager. ${numSp(2 ** n)} · 0,1 = ${fmt(ans)} mm.`,
        wrongs:[[2 ** n, 'Det är antalet lager. Hur tjockt är varje lager?'],[avr(0.1 * 2 * n), `Du räknade 2 · ${n}. Vad blir 2${supStr(n)}?`]] }); }
    const [mm, txt] = pick([[10,'1 cm'],[20,'2 cm'],[50,'5 cm'],[100,'1 dm']]); let n = 0; while (0.1 * 2 ** n <= mm) n++;
    return numQ({ instr:'Skriv antalet vikningar som ett tal.', prompt:`Ett papper är 0,1 mm tjockt. Anta att det går att vika det på mitten hur många gånger som helst. Efter hur många vikningar blir bunten tjockare än ${txt}?`, answer:n,
      hints:[`Hur många lager behövs för att bunten ska bli tjockare än ${txt} = ${mm} mm?`, `Det behövs fler än ${mm} : 0,1 = ${numSp(mm * 10)} lager. Vilken potens av 2 är den första som är större än ${numSp(mm * 10)}?`],
      solution:`Fler än ${numSp(mm * 10)} lager behövs. 2${supStr(n - 1)} = ${numSp(2 ** (n - 1))} räcker inte, men 2${supStr(n)} = ${numSp(2 ** n)} räcker. Efter ${n} vikningar är bunten ${fmt(avr(0.1 * 2 ** n))} mm.`,
      wrongs:[[n - 1, `Kontrollera: 2${supStr(n - 1)} = ${numSp(2 ** (n - 1))} lager ger ${fmt(avr(0.1 * 2 ** (n - 1)))} mm. Är det tjockare än ${txt}?`]] }); }
};

/* ---------- Del 2: Räkna med bråk (matematik-ak8-rakna-med-brak) ---------- */
/* Två bråk mindre än 1 med givna nämnare, som ger ett svar mellan 0 och 1 som inte är ett heltal */
function tvaBrak(d1, d2, plus){
  for (let t = 0; t < 200; t++) {
    const a = rnd(1, d1 - 1), b = rnd(1, d2 - 1), L = lcm(d1, d2), n = plus ? a * L / d1 + b * L / d2 : a * L / d1 - b * L / d2;
    if (n > 0 && n < L && fr(a, d1).d === d1 && fr(b, d2).d === d2) return { a, b, L, n, svar: fr(n, L) };
  }
  return null;
}
const B = {
  /* Spår 1 */
  sammaNamnare(){ const plus = Math.random() < 0.5; let d, a, b;
    do { d = pick([5,7,8,9,10,12]); a = rnd(1, d - 1); b = rnd(1, d - 1); } while (plus ? a + b >= d : a <= b);
    const n = plus ? a + b : a - b, s = fr(n, d), op = plus ? '+' : '−';
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${a}/${d} ${op} ${b}/${d}.`, answer:s,
      hints:['Nämnarna är lika. Vad gör du med täljarna, och vad händer med nämnaren?', `Räkna med täljarna: ${a} ${op} ${b} = ${n}. Nämnaren ${d} är kvar.`],
      solution:`${a}/${d} ${op} ${b}/${d} = ${n}/${d}${s.d !== d ? ` = ${s.n}/${s.d}` : ''}. Bara täljarna räknas, nämnaren är kvar.` }); },
  dubbelNamnare(){ let r; do { const [d1, d2] = pick([[2,4],[2,6],[3,6],[2,8],[4,8],[3,9],[5,10],[4,12],[3,12],[6,12],[2,10]]); r = { d1, d2, plus: Math.random() < 0.5 }; r.x = tvaBrak(d1, d2, r.plus); } while (!r.x);
    const { d1, d2, plus } = r, { a, b, L, n, svar } = r.x, op = plus ? '+' : '−', k = L / d1;
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${a}/${d1} ${op} ${b}/${d2}.`, answer:svar,
      hints:[`Bitarna är olika stora. Vilken nämnare kan ${a}/${d1} få, så att det blir samma som i ${b}/${d2}?`, `Förläng ${a}/${d1} med ${k}: ${a}/${d1} = ${a * k}/${L}. Räkna sedan ${a * k}/${L} ${op} ${b}/${d2}.`],
      solution:`${a}/${d1} = ${a * k}/${L}. ${a * k}/${L} ${op} ${b}/${L} = ${n}/${L}${svar.d !== L ? ` = ${svar.n}/${svar.d}` : ''}.` }); },
  stambrak(){ const t = rnd(0,2);
    if (t === 0) { const a = rnd(2,6), b = rnd(2,6);
      return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut 1/${a} · 1/${b}.`, answer:{ n:1, d:a * b },
        hints:['Hur multiplicerar man två bråk? Vad gör du med täljarna och med nämnarna?', `Täljare gånger täljare: 1 · 1 = 1. Nämnare gånger nämnare: ${a} · ${b} = ${a * b}.`],
        solution:`1/${a} · 1/${b} = (1 · 1)/(${a} · ${b}) = 1/${a * b}. Det är 1/${a} av 1/${b}, så det blir mindre än båda.` }); }
    if (t === 1) { let a, b; do { b = rnd(3,8); a = rnd(1, b - 1); } while (gcd(a, b) !== 1); const s = fr(a, 2 * b);
      return fracQ({ instr:BRAK_INSTR, prompt:`Vad är hälften av ${a}/${b}?`, answer:s,
        hints:['”Hälften av” betyder 1/2 gånger. Hur skriver du det som en multiplikation?', `1/2 · ${a}/${b}: täljare gånger täljare och nämnare gånger nämnare.`],
        solution:`1/2 · ${a}/${b} = ${a}/${2 * b}${s.d !== 2 * b ? ` = ${s.n}/${s.d}` : ''}.` }); }
    let n, d; do { d = rnd(4,12); n = rnd(2, d - 1); } while (fr(n, d).d === 1); const s = fr(n, d);
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${n} · 1/${d}.`, answer:s,
      hints:[`${n} · 1/${d} är ${n} stycken ${d}-delar. Hur skriver du det som ett bråk?`, `Skriv ${n} som ${n}/1. Då blir det ${n}/1 · 1/${d}.`],
      solution:`${n} · 1/${d} = ${n}/1 · 1/${d} = ${n}/${d}${s.d !== d ? ` = ${s.n}/${s.d}` : ''}.` }); },
  annasFel(){ const [d1, d2] = pick([[2,4],[3,6],[2,6],[2,8],[4,8],[2,10],[3,9],[4,12]]); let a, b;
    do { a = rnd(1, d1 - 1); b = rnd(1, d2 - 1); } while (gcd(a, d1) !== 1 || gcd(b, d2) !== 1 || a * d2 / d1 + b >= d2);
    const k = d2 / d1, n = a * k + b, ratt = fracStr(n, d2), fel1 = fracStr(a + b, d1 + d2), fel2 = fracStr(a + b, d2), namn = pick(NAMN);
    return choiceQ({ instr:'Välj det rätta svaret.', prompt:`${namn} räknar ${a}/${d1} + ${b}/${d2} = ${a + b}/${d1 + d2}. Vad är rätt svar?`,
      options:alt(ratt, [fel1, fel2, fracStr(a * b, d1 * d2)]), answer:ratt,
      hints:[`${namn} lade ihop nämnarna. Är ${d1}-delar och ${d2}-delar lika stora bitar?`, `Gör nämnarna lika: ${a}/${d1} = ${a * k}/${d2}. Lägg sedan ihop täljarna.`],
      solution:`${a}/${d1} = ${a * k}/${d2}. ${a * k}/${d2} + ${b}/${d2} = ${n}/${d2}${ratt !== `${n}/${d2}` ? ` = ${ratt}` : ''}. Man får inte lägga ihop nämnarna, för då ändras storleken på bitarna.`,
      diagnose: raw => raw === fel1 ? `Det är ${namn}s svar. Kan ${a}/${d1} + ${b}/${d2} bli mindre än ${a}/${d1}?` : raw === fel2 ? `Har du förlängt ${a}/${d1} innan du lade ihop täljarna?` : 'Gör nämnarna lika först. Vilken gemensam nämnare passar båda bråken?' }); },

  /* Spår 2 */
  gemensamNamnare(){
    if (Math.random() < 0.25) { let b, a, c, d; do { b = pick([2,3,4]); a = rnd(1, b - 1); d = pick([4,6,8,12].filter(x => x !== b)); c = rnd(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a / b + 1 - c / d) <= 0 || (a / b + 1 - c / d) >= 1);
      const L = lcm(b, d), n = (b + a) * L / b - c * L / d, s = fr(n, L);
      return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut 1 ${a}/${b} − ${c}/${d}.`, answer:s,
        hints:[`Skriv 1 ${a}/${b} som ett bråk först. Hur många ${b}-delar är 1 hel?`, `1 ${a}/${b} = ${b + a}/${b}. Gör sedan nämnarna lika: ${L} passar båda.`],
        solution:`${ekv(`1 ${a}/${b}`, `${b + a}/${b}`, `${(b + a) * L / b}/${L}`)}. ${d !== L ? `${c}/${d} = ${c * L / d}/${L}. ` : ''}${(b + a) * L / b}/${L} − ${c * L / d}/${L} = ${n}/${L}${s.d !== L ? ` = ${s.n}/${s.d}` : ''}.` }); }
    let r; do { const [d1, d2] = pick([[3,4],[2,3],[2,5],[3,5],[4,6],[6,8],[4,10],[6,9],[3,8],[5,6],[4,5]]); r = { d1, d2, plus: Math.random() < 0.5 }; r.x = tvaBrak(d1, d2, r.plus); } while (!r.x);
    const { d1, d2, plus } = r, { a, b, L, n, svar } = r.x, op = plus ? '+' : '−';
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${a}/${d1} ${op} ${b}/${d2}.`, answer:svar,
      hints:[`Vilket tal går att dela med både ${d1} och ${d2}? Det blir den gemensamma nämnaren.`, `${L} passar båda. ${a}/${d1} = ${a * L / d1}/${L} och ${b}/${d2} = ${b * L / d2}/${L}.`],
      solution:`${a}/${d1} = ${a * L / d1}/${L} och ${b}/${d2} = ${b * L / d2}/${L}. ${a * L / d1}/${L} ${op} ${b * L / d2}/${L} = ${n}/${L}${svar.d !== L ? ` = ${svar.n}/${svar.d}` : ''}.` }); },
  gangerBrak(){ let a, b, c, d; do { b = rnd(3,10); a = rnd(1, b - 1); d = rnd(3,10); c = rnd(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a === 1 && c === 1));
    const s = fr(a * c, b * d);
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${a}/${b} · ${c}/${d}.`, answer:s,
      hints:['Behöver nämnarna vara lika när du multiplicerar? Vad gångrar du med vad?', `Täljare gånger täljare: ${a} · ${c} = ${a * c}. Nämnare gånger nämnare: ${b} · ${d} = ${b * d}. Förkorta sedan.`],
      solution:`${a}/${b} · ${c}/${d} = ${a * c}/${b * d}${s.d !== b * d ? ` = ${s.n}/${s.d}` : ''}.` }); },
  avTal(){ const sak = pick([['elever i en klass', 20, 32],['kr', 20, 200],['sidor i en bok', 60, 240],['minuter', 10, 60]]);
    let n, d, k, N; do { d = pick([3,4,5,6,8,10]); n = rnd(2, d - 1); k = rnd(2,40); N = d * k; } while (gcd(n, d) !== 1 || N < sak[1] || N > sak[2]);
    const ans = n * k;
    const fraga = sak[0] === 'kr' ? `Hur många kronor är ${n}/${d} av ${N} kr?` : sak[0] === 'minuter' ? `Hur många minuter är ${n}/${d} av ${N} minuter?` : `Hur många är ${n}/${d} av ${N} ${sak[0]}?`;
    return numQ({ prompt:fraga, answer:ans,
      hints:[`Vad betyder ”av”? Börja med att räkna ut 1/${d} av ${N}.`, `1/${d} av ${N} är ${N} : ${d} = ${k}. Hur mycket är då ${n}/${d}?`],
      solution:`1/${d} av ${N} är ${N} : ${d} = ${k}. ${n}/${d} är ${n} · ${k} = ${ans}.`,
      wrongs:[[k, `Det är 1/${d}. Hur många ${d}-delar ska du ha?`],[N * n, `Du räknade ${N} · ${n}. Vad är 1/${d} av ${N} först?`]] }); },
  pizza(){
    if (Math.random() < 0.35) { let a, b; do { b = pick([3,4,5]); a = rnd(1, b - 1); } while (gcd(a, b) !== 1); const k = pick([2,3]), s = fr(a, b * k), del = k === 2 ? 'en halv' : 'en tredjedels';
      const ing = pick(['socker','mjöl','havregryn','mjölk']);
      return fracQ({ instr:BRAK_INSTR + ' Svara i dl.', prompt:`Ett recept behöver ${a}/${b} dl ${ing}. Hur mycket ${ing} behövs till ${del} sats?`, answer:s,
        hints:[`${cap(del)} sats är 1/${k} av receptet. Vilken multiplikation blir det?`, `Räkna 1/${k} · ${a}/${b}.`],
        solution:`1/${k} · ${a}/${b} = ${a}/${b * k}${s.d !== b * k ? ` = ${s.n}/${s.d}` : ''} dl.` }); }
    let r; do { const [d1, d2] = pick([[8,4],[6,3],[10,5],[12,4],[8,2],[6,4],[12,3]]); r = { d1, d2, x: tvaBrak(d1, d2, true) }; } while (!r.x || r.x.svar.n === r.x.svar.d);
    const { d1, d2 } = r, { a, b, L, n } = r.x, kvar = fr(L - n, L), [p, q] = tvaNamn(), sak = pick(['pizza','tårta','långpannekaka']);
    return fracQ({ instr:BRAK_INSTR, prompt:`${p} äter ${a}/${d1} av en ${sak} och ${q} äter ${b}/${d2}. Hur stor del av ${sak}n är kvar?`, answer:kvar,
      hints:['Hur stor del har de ätit tillsammans? Hur stor del är hela?', `Gör nämnarna lika: ${a}/${d1} + ${b}/${d2} = ${n}/${L}. Hela ${sak}n är ${L}/${L}.`],
      solution:`${a}/${d1} + ${b}/${d2} = ${a * L / d1}/${L} + ${b * L / d2}/${L} = ${n}/${L}. Kvar: ${L}/${L} − ${n}/${L} = ${L - n}/${L}${kvar.d !== L ? ` = ${kvar.n}/${kvar.d}` : ''}.` }); },

  /* Spår 3 */
  saknat(){ const t = rnd(0,2);
    if (t === 2) { let a, b, p, q, s; do { b = rnd(2,6); a = rnd(1, b - 1); q = rnd(2,6); p = rnd(1, q - 1); s = fr(a * p, b * q); } while (gcd(a, b) !== 1 || gcd(p, q) !== 1);
      return fracQ({ instr:BRAK_INSTR, prompt:`Vilket bråk fattas? ${a}/${b} · ___ = ${s.n}/${s.d}`, answer:{ n:p, d:q },
        hints:['Vilket bråk gånger det första ger svaret? Tänk på hur täljare och nämnare gångras.', s.d === b * q ? `Vad ska ${a} gångras med för att bli ${s.n}? Och vad ska ${b} gångras med för att bli ${s.d}?` : `Skriv ${s.n}/${s.d} så att nämnaren går att dela med ${b}: ${a * p}/${b * q}. Vad ska ${a} och ${b} gångras med?`],
        solution:`${s.d === b * q ? '' : `${s.n}/${s.d} = ${a * p}/${b * q}. `}${a} · ${p} = ${a * p} och ${b} · ${q} = ${b * q}. Bråket som fattas är ${p}/${q}. Kontroll: ${a}/${b} · ${p}/${q} = ${s.n}/${s.d}.` }); }
    let r; do { const [d1, d2] = pick([[3,6],[4,6],[3,4],[2,5],[4,12],[6,8],[5,10],[3,9]]); r = { d1, d2, x: tvaBrak(d1, d2, true) }; } while (!r.x || r.x.svar.n === r.x.svar.d);
    const { d1, d2 } = r, { a, b, L, n, svar } = r.x, x = fr(b, d2);
    if (t === 0) return fracQ({ instr:BRAK_INSTR, prompt:`Vilket bråk fattas? ${a}/${d1} + ___ = ${svar.n}/${svar.d}`, answer:x,
      hints:['Hur kan du räkna baklänges? Vilket räknesätt tar bort det du lade till?', `Räkna ${svar.n}/${svar.d} − ${a}/${d1}. Gör nämnarna lika: ${L} passar.`],
      solution:`${ekv(`${svar.n}/${svar.d} − ${a}/${d1}`, `${n}/${L} − ${a * L / d1}/${L}`, `${b * L / d2}/${L}`)}${x.d !== L ? ` = ${x.n}/${x.d}` : ''}. Kontroll: ${a}/${d1} + ${x.n}/${x.d} = ${svar.n}/${svar.d}.` });
    /* a/d1 + b/d2 = svar, alltså svar − b/d2 = a/d1 */
    const y = fr(a, d1);
    return fracQ({ instr:BRAK_INSTR, prompt:`Vilket bråk fattas? ${svar.n}/${svar.d} − ___ = ${x.n}/${x.d}`, answer:y,
      hints:[`Hur mycket ska dras bort från ${svar.n}/${svar.d} för att det ska bli ${x.n}/${x.d}?`, `Räkna ${svar.n}/${svar.d} − ${x.n}/${x.d}. Gör nämnarna lika: ${L} passar.`],
      solution:`${ekv(`${svar.n}/${svar.d} − ${x.n}/${x.d}`, `${n}/${L} − ${b * L / d2}/${L}`, `${a * L / d1}/${L}`)}${y.d !== L ? ` = ${y.n}/${y.d}` : ''}. Kontroll: ${svar.n}/${svar.d} − ${y.n}/${y.d} = ${x.n}/${x.d}.` }); },
  storreMindre(){ let a, b; do { b = rnd(3,9); a = rnd(1, b - 1); } while (gcd(a, b) !== 1);
    const t = Math.random(); let x, typ;
    if (t < 0.42) { let p, q; do { q = rnd(2,9); p = rnd(1, q - 1); } while (gcd(p, q) !== 1); x = `${p}/${q}`; typ = 'Mindre'; }
    else if (t < 0.84) { const [p, q] = pick([[3,2],[5,4],[4,3],[7,4],[5,3],[7,5]]); x = `${p}/${q}`; typ = 'Större'; }
    else { const k = rnd(2,6); x = `${k}/${k}`; typ = 'Lika'; }
    const opts = [`Större än ${a}/${b}`, `Mindre än ${a}/${b}`, `Lika med ${a}/${b}`], ratt = typ === 'Lika' ? opts[2] : typ === 'Större' ? opts[0] : opts[1];
    const varfor = typ === 'Mindre' ? `${x} är mindre än 1. Att ta ${x} av något ger mindre än det man hade.` : typ === 'Större' ? `${x} är större än 1. Gånger ett tal större än 1 ger mer än det man hade.` : `${x} är lika med 1. Gånger 1 ändrar inte talet.`;
    return choiceQ({ instr:'Välj det som stämmer. Du behöver inte räkna ut svaret.', prompt:`Blir ${a}/${b} · ${x} större än, mindre än eller lika med ${a}/${b}?`, options:opts, answer:ratt,
      hints:[`Är ${x} större än, mindre än eller lika med 1?`, 'Gånger ett tal mindre än 1 ger mindre. Gånger ett tal större än 1 ger mer. Gånger 1 ändrar ingenting.'],
      solution:varfor,
      diagnose: () => `Jämför ${x} med 1. Är täljaren större eller mindre än nämnaren?` }); },
  klassen(){ const ORD = { 2:'hälften', 3:'en tredjedel', 4:'en fjärdedel', 5:'en femtedel', 6:'en sjättedel' };
    const [a, b, ks] = pick([[2,3,[4,5]],[2,4,[6,7,8]],[2,5,[6,9]],[3,4,[10]],[3,6,[12,13,14,15]],[4,6,[14]]]), k = pick(ks);
    const L = lcm(a, b), rest = L - L / a - L / b, s = fr(rest, L), tot = k * L / rest;
    return numQ({ prompt:`${cap(ORD[a])} av eleverna i en klass åker buss till skolan, ${ORD[b]} cyklar och resten går. ${k} elever går. Hur många elever finns i klassen?`, answer:tot,
      hints:['Hur stor del av klassen går? Börja med att räkna ut hur stor del som åker buss eller cyklar.', `1/${a} + 1/${b} = ${L / a}/${L} + ${L / b}/${L} = ${L - rest}/${L}. Då går ${s.n}/${s.d} av klassen. ${s.n === 1 ? `Om 1/${s.d} av klassen är ${k} elever, hur många är hela klassen?` : `Om ${s.n}/${s.d} är ${k} elever, hur många är 1/${s.d}?`}`],
      solution:`1/${a} + 1/${b} = ${L - rest}/${L}. Resten är ${s.n}/${s.d}. ${s.n === 1 ? `1/${s.d} är ${k} elever, så hela klassen är ${s.d} · ${k} = ${tot}.` : `${s.n}/${s.d} är ${k} elever, så 1/${s.d} är ${k} : ${s.n} = ${k / s.n}, och hela klassen är ${s.d} · ${k / s.n} = ${tot}.`} Kontroll: ${tot / a} åker buss, ${tot / b} cyklar och ${k} går. ${tot / a} + ${tot / b} + ${k} = ${tot}.`,
      wrongs:[[k, 'Det är bara de som går. Hur stor del av klassen är de?'],[k * a, `Det skulle stämma om de som går var 1/${a} av klassen. Hur stor del är de egentligen?`]] }); },
  tvaSteg(){ let a, b, c, d; do { b = pick([2,3,4,5]); a = rnd(1, b - 1); d = pick([2,3,4,5]); c = rnd(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || b === d);
    const s = fr(a * (d - c), b * d), namn = pick(NAMN), sak = pick([['saft','saften','häller upp'],['färg','färgen','använder'],['soppa','soppan','äter upp'],['mjölk','mjölken','dricker']]);
    return fracQ({ instr:BRAK_INSTR + ' Svara i liter.', prompt:`${namn} har ${a}/${b} liter ${sak[0]} och ${sak[2]} ${c}/${d} av den. Hur många liter ${sak[0]} är kvar?`, answer:s,
      hints:[`Hur stor del av ${sak[1]} är kvar? Och vad betyder ”av”?`, `${d - c}/${d} av ${sak[1]} är kvar. Räkna ${d - c}/${d} · ${a}/${b}.`],
      solution:`Kvar är 1 − ${c}/${d} = ${d - c}/${d} av ${sak[1]}. ${d - c}/${d} · ${a}/${b} = ${a * (d - c)}/${b * d}${s.d !== b * d ? ` = ${s.n}/${s.d}` : ''} liter. Du kan också räkna ${c}/${d} · ${a}/${b} och dra bort det från ${a}/${b}.` }); }
};

/* ---------- Ny del: Dividera bråk (matematik-ak8-dividera-brak) ---------- */
/* Svaret kan bli större än 1. Eleven skriver då ett enda bråk, till exempel 5/4. */
const DIV_INSTR = 'Skriv svaret som ett enda bråk, till exempel 2/3 eller 5/4. Förkorta så långt det går.';
/* Ett bråk mellan 0 och 1 som inte går att förkorta */
const akta = (d1, d2) => { let n, d; do { d = rnd(d1, d2); n = rnd(1, d - 1); } while (gcd(n, d) !== 1); return { n, d }; };
const vis = x => x.d === 1 ? `${x.n}` : `${x.n}/${x.d}`;
/* Uträkningen a/b · d/c med förkortning */
const invSteg = (a, c) => { const s = fr(a.n * c.d, a.d * c.n), ra = `${a.n * c.d}/${a.d * c.n}`; return `${vis(a)} : ${vis(c)} = ${vis(a)} · ${c.d}/${c.n} = ${ra}${vis(s) !== ra ? ` = ${vis(s)}` : ''}`; };
const DB = {
  /* Spår 1 */
  rymsStam(){ const N = rnd(2,6), d = pick([2,3,4,5,6,8].filter(x => x !== N)), DEL = { 2:'halvor', 3:'tredjedelar', 4:'fjärdedelar', 5:'femtedelar', 6:'sjättedelar', 8:'åttondelar' }[d];
    return numQ({ prompt:pick([`Räkna ut ${N} : 1/${d}.`, `Hur många ${DEL} ryms i ${N} hela?`]), answer:N * d,
      hints:[`Hur många ${DEL} ryms i 1 hel?`, `I 1 hel ryms ${d}. Hur många blir det i ${N} hela?`],
      solution:`I 1 hel ryms ${d} ${DEL}. I ${N} hela ryms ${N} · ${d} = ${N * d}. Alltså är ${N} : 1/${d} = ${N * d}.`,
      wrongs:[[N / d, `Det är ${N} gånger 1/${d}. Här är frågan hur många ${DEL} som ryms. Hur många ryms i 1 hel?`],[d, `Så många ryms i 1 hel. Hur många hela är det?`]] }); },
  sammaDel(){ let d, k, b; do { d = pick([5,6,7,8,9,10,12]); b = rnd(1,4); k = rnd(2,5); } while (b * k >= d || gcd(b, d) !== 1 || gcd(b * k, d) !== 1);
    return numQ({ prompt:`Räkna ut ${b * k}/${d} : ${b}/${d}.`, answer:k,
      hints:['Bitarna är lika stora i båda bråken. Behöver du då bry dig om nämnaren?', `Hur många gånger ryms ${st(b, 'bit', 'bitar')} i ${b * k} bitar?`],
      solution:`Nämnarna är lika, så det räcker att dela täljarna: ${b * k} : ${b} = ${k}. Det ryms ${k} gånger.`,
      wrongs:[[k / d, `Du har räknat rätt med täljarna. Ska nämnaren vara kvar när frågan är hur många gånger det ryms?`]] }); },
  delaHeltal(){ const a = akta(3,8), n = rnd(2,5), s = fr(a.n, a.d * n);
    return fracQ({ instr:BRAK_INSTR, prompt:`Räkna ut ${vis(a)} : ${n}.`, answer:s,
      hints:[`Att dela med ${n} är att ta 1/${n} av talet. Hur skriver du det med gånger?`, `Räkna ${vis(a)} · 1/${n}.`],
      solution:`${vis(a)} : ${n} = ${vis(a)} · 1/${n} = ${a.n}/${a.d * n}${s.d !== a.d * n ? ` = ${vis(s)}` : ''}. Varje bit delas i ${n} lika delar.` }); },
  vandRatt(){ let a, c; do { a = akta(3,9); c = akta(3,9); } while (vis(a) === vis(c) || c.n === 1 || a.n === 1);
    const m = (x, y) => `${x} · ${y}`, inv = x => `${x.d}/${x.n}`, ratt = m(vis(a), inv(c)), f1 = m(inv(a), vis(c)), f2 = m(inv(a), inv(c)), f3 = m(vis(a), vis(c));
    return choiceQ({ instr:'Välj rätt multiplikation. Du behöver inte räkna ut svaret.', prompt:`Vilken multiplikation ger samma svar som ${vis(a)} : ${vis(c)}?`, options:[ratt, f1, f2, f3], answer:ratt,
      hints:['Vilket av bråken delar du med? Det är det som ska inverteras.', 'Det första bråket ändras inte. I det andra byter täljaren och nämnaren plats.'],
      solution:`Du delar med ${vis(c)}. Inverterat blir det ${inv(c)}. Alltså ${vis(a)} : ${vis(c)} = ${ratt}.`,
      diagnose: raw => raw === f1 ? 'Här är det första bråket inverterat. Vilket bråk är det du delar med?' : raw === f2 ? 'Här är båda bråken inverterade. Vilket av dem ska vara som det är?' : raw === f3 ? 'Här är inget bråk inverterat. Vad händer med bråket du delar med?' : null }); },

  /* Spår 2 */
  brakBrak(){ let a, c, s; do { a = akta(2,9); c = akta(2,9); s = fr(a.n * c.d, a.d * c.n); } while (s.d === 1 || s.d > 40 || c.n === 1 || a.d === c.d);
    return fracQ({ instr:DIV_INSTR, prompt:`Räkna ut ${vis(a)} : ${vis(c)}.`, answer:s,
      hints:['Vilket räknesätt kan du byta till, och vad händer då med det andra bråket?', `Räkna ${vis(a)} · ${c.d}/${c.n}. Förkorta sedan.`],
      solution:`${invSteg(a, c)}.` }); },
  heltalBrak(){ let c, k; do { c = akta(3,8); k = rnd(1,4); } while (c.n === 1 || c.n * k > 12); const N = c.n * k, ans = c.d * k;
    return numQ({ prompt:`Räkna ut ${N} : ${vis(c)}.`, answer:ans,
      hints:[`Blir svaret större eller mindre än ${N}? Jämför ${vis(c)} med 1.`, `Räkna ${N} · ${c.d}/${c.n}.`],
      solution:`${N} : ${vis(c)} = ${N} · ${c.d}/${c.n} = ${N * c.d}/${c.n} = ${ans}.`,
      wrongs:[[N * c.n / c.d, `Du har räknat ${N} gånger ${vis(c)}. Vad händer med bråket när du delar?`],[N * c.d, `Du har gångrat med ${c.d}. Vad ska du göra med ${c.n}?`]] }); },
  problemRyms(){ const [c, sorter] = pick([[{ n:2, d:7 }, ['balja lera','skål','kg','kräver']], [{ n:2, d:5 }, ['kastrull soppa','skål','liter','rymmer']], [{ n:3, d:8 }, ['rulle band','rosett','meter','behöver']], [{ n:3, d:4 }, ['rulle tyg','kudde','meter','behöver']], [{ n:2, d:3 }, ['påse jord','kruka','liter','rymmer']]]), k = rnd(1,3), N = c.n * k, ans = c.d * k;
    const [hel, del, enh, verb] = sorter, plural = { 'glas':'glas', 'skål':'skålar', 'rosett':'rosetter', 'kudde':'kuddar', 'kruka':'krukor' }[del], art = del === 'glas' ? 'Ett' : 'En';
    return numQ({ prompt:`En ${hel} är på ${N} ${enh}. ${art} ${del} ${verb} ${vis(c)} ${enh}. Hur många ${plural} räcker det till?`, answer:ans,
      hints:[`Hur många gånger ryms ${vis(c)} i ${N}? Vilket räknesätt svarar på det?`, `Räkna ${N} : ${vis(c)}, alltså ${N} · ${c.d}/${c.n}.`],
      solution:`${N} : ${vis(c)} = ${N} · ${c.d}/${c.n} = ${N * c.d}/${c.n} = ${ans}. Det räcker till ${ans} ${plural}.`,
      wrongs:[[N * c.n / c.d, `Du har räknat gånger. Det räcker till fler än ${N}, för varje del är mindre än 1 ${enh}. Vilket räknesätt passar?`]] }); },
  storreMindre(){ const a = akta(3,9), t = rnd(0,2), x = t === 0 ? vis(akta(3,9)) : t === 1 ? vis(pick([{ n:3, d:2 },{ n:5, d:4 },{ n:4, d:3 },{ n:7, d:5 },{ n:2, d:1 },{ n:3, d:1 }])) : (k => `${k}/${k}`)(rnd(2,6));
    const o = [`Större än ${vis(a)}`, `Mindre än ${vis(a)}`, `Lika med ${vis(a)}`], ratt = o[t];
    return choiceQ({ instr:'Välj det som stämmer. Du behöver inte räkna ut svaret.', prompt:`Blir ${vis(a)} : ${x} större än, mindre än eller lika med ${vis(a)}?`, options:o, answer:ratt,
      hints:[`Är ${x} större än, mindre än eller lika med 1?`, 'Tänk på 6 : 2, 6 : 1 och 6 : 1/2. Vad händer med svaret när talet du delar med blir mindre?'],
      solution:t === 0 ? `${x} är mindre än 1. Då ryms det fler gånger, och svaret blir större än ${vis(a)}.` : t === 1 ? `${x} är större än 1. Då blir svaret mindre än ${vis(a)}.` : `${x} är lika med 1. Att dela med 1 ändrar inte talet.`,
      diagnose: () => `Jämför ${x} med 1. Ryms ett sådant tal fler eller färre gånger än en hel?` }); },

  /* Spår 3 */
  saknat(){ if (Math.random() < 0.5) { let c, k; do { c = akta(3,8); k = rnd(1,3); } while (c.n === 1); const x = c.n * k, s = c.d * k;
      return numQ({ prompt:`Vilket tal fattas? ___ : ${vis(c)} = ${s}`, answer:x,
        hints:[`Om något delat med ${vis(c)} blir ${s}, hur räknar du baklänges?`, `Räkna ${s} · ${vis(c)}.`],
        solution:`Räkna baklänges: ${s} · ${vis(c)} = ${s * c.n}/${c.d} = ${x}. Kontroll: ${x} : ${vis(c)} = ${x} · ${c.d}/${c.n} = ${s}.`,
        wrongs:[[s * c.d / c.n, `Du har delat ${s} med ${vis(c)}. Vilket räknesätt är motsatsen till delat?`]] }); }
    const N = rnd(2,6); let c; do { c = akta(3,8); } while (N * c.d % c.n === 0 && c.n !== 1); const s = fr(N * c.d, c.n);
    return fracQ({ instr:BRAK_INSTR, prompt:`Vilket bråk fattas? ${N} : ___ = ${vis(s)}`, answer:c,
      hints:[`Tänk på 6 : ___ = 3. Hur räknar du ut talet som fattas där?`, `Räkna ${N} : ${vis(s)}.`],
      solution:`${ekv(`${N} : ${vis(s)}`, `${N} · ${s.d}/${s.n}`, `${N * s.d}/${s.n}`, vis(c))}. Kontroll: ${N} : ${vis(c)} = ${N} · ${c.d}/${c.n} = ${vis(s)}.` }); },
  helaFranDel(){ let c, k; do { c = akta(3,8); k = rnd(2,6); } while (c.n === 1); const x = c.n * k, hel = c.d * k, [sak, det, enh] = pick([['En regntunna','regntunnan','liter'],['En hink','hinken','liter'],['Ett akvarium','akvariet','liter']].filter((_, i) => i !== 1 || hel <= 12));
    return numQ({ prompt:`${sak} är fylld till ${vis(c)} när det är ${x} ${enh} vatten i. Hur många ${enh} rymmer hela ${det}?`.replace('Ett akvarium är fylld', 'Ett akvarium är fyllt'), answer:hel,
      hints:[`${x} ${enh} är ${vis(c)} av det hela. Blir svaret större eller mindre än ${x}?`, `Räkna ${x} : ${vis(c)}, eller ta först reda på hur mycket 1/${c.d} är.`],
      solution:`${x} : ${vis(c)} = ${x} · ${c.d}/${c.n} = ${x * c.d}/${c.n} = ${hel} ${enh}. Du kan också tänka: 1/${c.d} är ${x} : ${c.n} = ${k}, och ${c.d} · ${k} = ${hel}.`,
      wrongs:[[x * c.n / c.d, `Du har räknat ${vis(c)} av ${x}. Men ${x} ${enh} är redan delen. Hur mycket är det hela?`],[k, `Det är 1/${c.d}. Hur många sådana delar är hela ${det}?`]] }); },
  hittaFelet(){ const typ = rnd(0,3), namn = pick(NAMN); let a, c, s; do { a = akta(3,8); c = akta(3,8); s = fr(a.n * c.d, a.d * c.n); } while (a.n === 1 || c.n === 1 || vis(a) === vis(c) || s.d === 1);
    const O = ['Fel bråk är inverterat','Inget bråk är inverterat','Multiplikationen är felräknad','Allt stämmer'], inv = x => `${x.d}/${x.n}`;
    const rad = typ === 0 ? `${inv(a)} · ${vis(c)} = ${a.d * c.n}/${a.n * c.d}` : typ === 1 ? `${vis(a)} · ${vis(c)} = ${a.n * c.n}/${a.d * c.d}` : typ === 2 ? `${vis(a)} · ${inv(c)} = ${a.n * c.d}/${a.d + c.n}` : `${vis(a)} · ${inv(c)} = ${a.n * c.d}/${a.d * c.n}`;
    return choiceQ({ instr:'Välj det som stämmer om uträkningen. Svaret behöver inte vara förkortat.', prompt:`${namn} räknar ${vis(a)} : ${vis(c)} så här: ${rad}. Vad stämmer?`, options:O, answer:O[typ],
      hints:['Kontrollera ett steg i taget. Vilket bråk delar man med?', 'Titta först på om rätt bråk är inverterat. Räkna sedan om täljare gånger täljare och nämnare gånger nämnare.'],
      solution:`${O[typ]}. ${typ === 3 ? 'Uträkningen är' : 'Så här ska det vara:'} ${vis(a)} : ${vis(c)} = ${vis(a)} · ${inv(c)} = ${a.n * c.d}/${a.d * c.n}.`,
      diagnose: raw => raw === O[3] ? 'Räkna om varje steg. Är rätt bråk inverterat, och stämmer multiplikationen?' : raw === O[2] ? 'Räkna täljare gånger täljare och nämnare gånger nämnare en gång till. Blir det inte så som det står?' : 'Jämför bråken i uppgiften med bråken i multiplikationen. Vilket har ändrats?' }); },
  blandad(){ let c, h, a, t, k; do { c = pick([{ n:3, d:8 },{ n:3, d:4 },{ n:2, d:3 },{ n:1, d:4 },{ n:3, d:5 },{ n:5, d:6 },{ n:1, d:6 },{ n:5, d:8 },{ n:2, d:5 }]); k = rnd(2,9); t = fr(c.n * k, c.d); h = Math.floor(t.n / t.d); a = t.n - h * t.d; } while (t.d === 1 || h < 1 || h > 4 || (c.d === 8 && k === 6));
    const lang = `${h} ${a}/${t.d}`, sak = pick([['Ett snöre','det','Det klipps'],['Ett rep','det','Det klipps'],['En list','den','Den sågas']]);
    return numQ({ prompt:`${sak[0]} är ${lang} m. ${sak[2]} i bitar som är ${vis(c)} m. Hur många bitar blir det?`, answer:k,
      hints:[`Hur skriver du ${lang} som ett enda bråk?`, `${lang} = ${t.n}/${t.d}. Räkna ${t.n}/${t.d} : ${vis(c)}.`],
      solution:`${lang} = ${t.n}/${t.d}. ${t.n}/${t.d} : ${vis(c)} = ${t.n}/${t.d} · ${c.d}/${c.n} = ${t.n * c.d}/${t.d * c.n} = ${k} bitar.`,
      wrongs:[[a * c.d / (t.d * c.n), `Du har bara räknat med ${a}/${t.d}. Vad gör du med ${h} hela?`]] }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak8-potenser', spar:1, uppgift:P.raknaUt },
    { del:'matematik-ak8-rakna-med-brak', spar:1, uppgift:B.sammaNamnare },
    { del:'matematik-ak8-dividera-brak', spar:1, uppgift:DB.rymsStam },
    { del:'matematik-ak8-potenser', spar:2, uppgift:P.ordning },
    { del:'matematik-ak8-rakna-med-brak', spar:2, uppgift:B.gemensamNamnare },
    { del:'matematik-ak8-dividera-brak', spar:2, uppgift:DB.brakBrak },
    { del:'matematik-ak8-potenser', spar:3, uppgift:P.multLag },
    { del:'matematik-ak8-rakna-med-brak', spar:3, uppgift:B.saknat }
  ],
  delar:{
    'matematik-ak8-potenser':{
      titel:'Potenser och tiopotenser',
      forklaring:[
        'En [[potens]] är ett kort sätt att skriva samma tal gånger sig självt: 2 · 2 · 2 · 2 · 2 = 2⁵. Talet 2 är [[basen]] och 5 är [[exponenten]]. 2⁵ uttalas ”två upphöjt till fem”.',
        'En [[tiopotens]] har basen 10. Exponenten visar antalet nollor: 10³ = 1 000. Gånger en tiopotens flyttar kommat åt höger: 3,5 · 10² = 350.',
        'I [[räkneordningen]] räknas potenser efter parenteser men före gånger och delat: 5 · 2³ = 5 · 8 = 40.',
        'Gångrar du potenser med samma bas lägger du ihop exponenterna: 2³ · 2⁴ = 2⁷. Delar du drar du bort dem: 10⁷ : 10² = 10⁵.'
      ],
      exempel:{ titel:'Exempel: 2 · 3² och 4 · 10³', steg:['3² = 3 · 3 = 9. Potensen räknas först.','2 · 9 = 18. Svaret är 18, inte 36.','10³ = 1 000, alltså tre nollor.','4 · 10³ = 4 · 1 000 = 4 000.'] },
      ord:{
        'potens':'Ett tal gånger sig självt, skrivet kort. 5³ betyder 5 · 5 · 5.',
        'basen':'Talet som gångras med sig självt. I 7² är basen 7.',
        'exponenten':'Den lilla siffran uppe till höger. Den visar hur många gånger basen gångras. I 7² är exponenten 2.',
        'tiopotens':'En potens med basen 10, till exempel 10⁴ = 10 000.',
        'räkneordningen':'Reglerna för i vilken ordning du räknar: parenteser, potenser, gånger och delat, plus och minus.'
      },
      antal:8,
      spar:{
        1:[P.raknaUt, P.skrivSomPotens, P.tiopotens, P.vika],
        2:[P.ordning, P.talGanger, P.decimalPotens, P.jamfor],
        3:[P.multLag, P.delaLag, P.vilketSant, P.vikaTjock]
      }
    },
    'matematik-ak8-rakna-med-brak':{
      titel:'Räkna med bråk',
      forklaring:[
        'Ett [[bråk]] har en [[täljare]] ovanför strecket och en [[nämnare]] under. Nämnaren visar hur stora bitarna är. Täljaren visar hur många bitar det är.',
        'Bråk kan bara läggas ihop eller dras ifrån när nämnarna är lika, alltså när bitarna är lika stora. Då räknar du med täljarna och nämnaren är kvar. Är nämnarna olika [[förlänger]] du först, så att bråken får en [[gemensam nämnare]]: 1/4 + 1/6 = 3/12 + 2/12 = 5/12.',
        'När du multiplicerar bråk gångrar du täljare med täljare och nämnare med nämnare: 2/3 · 3/4 = 6/12. Ordet ”av” betyder gånger: hälften av 3/4 är 1/2 · 3/4 = 3/8.',
        'Till sist [[förkortar]] du svaret så långt det går: 6/12 = 1/2.'
      ],
      exempel:{ titel:'Exempel: 1/2 + 1/4 och 2/3 · 3/4', steg:['1/2 och 1/4 har olika nämnare. Förläng 1/2 med 2: 1/2 = 2/4.','2/4 + 1/4 = 3/4. Svaret är inte 2/6, för nämnarna läggs inte ihop.','2/3 · 3/4 = (2 · 3)/(3 · 4) = 6/12.','Förkorta: 6/12 = 1/2.'] },
      ord:{
        'bråk':'Ett tal som visar en del av något, till exempel 3/4.',
        'täljare':'Talet ovanför strecket. Det visar hur många delar.',
        'nämnare':'Talet under strecket. Det visar hur stora delarna är.',
        'förlänger':'Gångrar täljare och nämnare med samma tal. Värdet är samma: 1/2 = 2/4.',
        'gemensam nämnare':'En nämnare som båda bråken kan få, till exempel 12 för 1/4 och 1/6.',
        'förkortar':'Delar täljare och nämnare med samma tal. Värdet är samma: 6/12 = 1/2.'
      },
      antal:8,
      spar:{
        1:[B.sammaNamnare, B.dubbelNamnare, B.stambrak, B.annasFel],
        2:[B.gemensamNamnare, B.gangerBrak, B.avTal, B.pizza],
        3:[B.saknat, B.storreMindre, B.klassen, B.tvaSteg]
      },
      skriv:{
        uppgift:'Anna har räknat 1/2 + 1/4 = 2/6. Skriv till Anna och förklara varför det inte stämmer och vad det rätta svaret är.',
        checklista:['Har du skrivit vad Anna gör för fel?','Har du förklarat varför nämnarna måste vara lika?','Har du visat uträkningen med rätt svar?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Anna! Du har lagt ihop både täljarna och nämnarna. Men …”',
        modell:{
          1:'Hej Anna! Du har lagt ihop nämnarna, och det får man inte göra. Bitarna måste vara lika stora. 1/2 är samma som 2/4. Då blir det 2/4 + 1/4 = 3/4.',
          2:'Hej Anna! Du lade ihop både täljarna och nämnarna. Men nämnaren visar hur stora bitarna är, och halvor och fjärdedelar är olika stora. Därför gör man först nämnarna lika: 1/2 = 2/4. Sedan lägger man ihop täljarna: 2/4 + 1/4 = 3/4. Ditt svar 2/6 är dessutom mindre än 1/2, och det kan inte stämma när man lägger till något.',
          3:'Hej Anna! Ditt svar 2/6 är lika med 1/3, och det är mindre än 1/2 som du började med. Det kan inte stämma när man lägger till 1/4. Felet är att du lade ihop nämnarna. Nämnaren visar storleken på bitarna, och man kan bara räkna ihop bitar av samma storlek. Förläng 1/2 till 2/4. Då blir det 2/4 + 1/4 = 3/4. På bråkväggen syns det också: en halv och en fjärdedel täcker tre fjärdedelar.'
        }
      }
    },
    'matematik-ak8-dividera-brak':{
      titel:'Dividera bråk',
      forklaring:[
        'Att [[dividera]] kan betyda ”hur många gånger ryms det?”. I 4 hela ryms 8 halvor, så 4 : 1/2 = 8. [[Kvoten]] blir större än 4, eftersom varje bit är mindre än 1 hel.',
        'Du räknar ut det genom att gånga med det [[inverterade bråket]]. Då har täljaren och nämnaren bytt plats: 4 : 4/5 = 4 · 5/4 = 20/4 = 5. Bara bråket du delar med ska inverteras.',
        'Ett [[heltal]] går också att invertera. 4 blir 1/4, så 2/3 : 4 = 2/3 · 1/4 = 2/12 = 1/6.',
        'Kontrollera om svaret är rimligt. Delar du med ett tal mellan 0 och 1 blir svaret större än talet du började med. Delar du med ett tal större än 1 blir det mindre.'
      ],
      exempel:{ titel:'Exempel: 3/5 : 2/7', steg:['Du delar med 2/7. Det är mindre än 1, så svaret ska bli större än 3/5.','Invertera 2/7. Det blir 7/2.','3/5 · 7/2 = 21/10.','21/10 är 2 1/10. Det är större än 3/5, så svaret är rimligt.'] },
      ord:{
        'dividera':'Dela, eller ta reda på hur många gånger ett tal ryms i ett annat.',
        'kvoten':'Svaret i en division. I 12 : 3 = 4 är kvoten 4.',
        'inverterade bråket':'Bråket där täljaren och nämnaren har bytt plats. 2/3 blir 3/2.',
        'heltal':'Ett tal utan bråkdel, till exempel 1, 2 och 3.'
      },
      antal:8,
      spar:{
        1:[DB.rymsStam, DB.sammaDel, DB.delaHeltal, DB.vandRatt],
        2:[DB.brakBrak, DB.heltalBrak, DB.problemRyms, DB.storreMindre],
        3:[DB.saknat, DB.helaFranDel, DB.hittaFelet, DB.blandad]
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning === */

/* === OMRÅDE: algebra === */
/* === OMRÅDE: algebra (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
const avr = v => Math.round(v * 1000) / 1000;
const lcm = (a, b) => a * b / gcd(a, b);

/* Pinnmönster: figur 1, 2 och 3 med rutor i en rad som delar pinnar */
function pinnFig(){
  let t = '', x = 10;
  for (let n = 1; n <= 3; n++) {
    const s = 26, y = 22;
    for (let i = 0; i <= n; i++) t += `<line x1="${x + i * s}" y1="${y}" x2="${x + i * s}" y2="${y + s}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) t += `<line x1="${x + i * s}" y1="${y}" x2="${x + (i + 1) * s}" y2="${y}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="${x + i * s}" y1="${y + s}" x2="${x + (i + 1) * s}" y2="${y + s}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    t += `<text x="${x + n * s / 2}" y="${y + s + 24}" text-anchor="middle" style="font-size:13px">Figur ${n}</text>`;
    x += n * s + 34;
  }
  return `<svg viewBox="0 0 ${x - 14} 78" role="img" aria-label="Ett pinnmönster. Figur 1 är en ruta av pinnar. Figur 2 är två rutor bredvid varandra och figur 3 är tre rutor i en rad. Rutorna delar pinnarna emellan sig.">${t}</svg>`;
}

/* Program skrivs som kodkorten i lektionen. Indrag med hårda mellanslag. */
const IN = '\u00a0\u00a0\u00a0\u00a0';
const prog = rader => FIG.lastext('Program', rader.map(r => r.replace(/^(>+)/, m => IN.repeat(m.length))));

/* ---------- Del 1: Formler i vardagen (matematik-ak8-formler) ---------- */
const F = {
  /* Spår 1 */
  /* Från gamla Elevguiden (AL.u3) */
  taxi(){ const p = pick([12,15,18,20]), f = pick([40,45,50,60]), s = rnd(2,15), ans = p * s + f;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`En taxiresa kostar K = ${p} · s + ${f} kronor, där s är antalet kilometer. Vad kostar en resa på ${s} km?`, answer:ans,
      hints:['Vilken bokstav ska talet sättas in i?', `Sätt in s = ${s}: K = ${p} · ${s} + ${f}. Gånger först, sedan plus.`],
      solution:`K = ${p} · ${s} + ${f} = ${p * s} + ${f} = ${ans} kr. ${f} kr betalar man en gång, och ${p} kr för varje kilometer.`,
      wrongs:[[p * s, `Du glömde ${f} kr. Vad betyder + ${f} i formeln?`],[(p + f) * s, `${f} kr betalas bara en gång. Vad räknas först, gånger eller plus?`]] }); },
  /* Två varianter med två variabler kommer från gamla Elevguiden (AL.f2) */
  satIn(){ const t = rnd(0,3);
    if (t === 0) { const s = rnd(3,15), ans = 4 * s;
      return numQ({ instr:'Skriv svaret i cm, bara talet.', prompt:`Omkretsen av en kvadrat är O = 4 · s, där s är sidan. Hur stor är omkretsen när sidan är ${s} cm?`, answer:ans,
        hints:['Vilken bokstav står för sidan?', `Sätt in s = ${s}: O = 4 · ${s}.`],
        solution:`O = 4 · ${s} = ${ans} cm`, wrongs:[[4 + s, `4 · s betyder 4 gånger s. Vad blir 4 · ${s}?`],[s * s, 'Det är arean. Vad säger formeln för omkretsen?']] }); }
    if (t === 1) { const b = rnd(4,15), h = rnd(2,9), ans = b * h;
      return numQ({ instr:'Skriv svaret i cm², bara talet.', prompt:`Arean av en rektangel är A = b · h, där b är basen och h är höjden. Hur stor är arean när b = ${b} cm och h = ${h} cm?`, answer:ans,
        hints:['Vilka tal ska sättas in i stället för b och h?', `A = ${b} · ${h}.`],
        solution:`A = ${b} · ${h} = ${ans} cm²`, wrongs:[[2 * b + 2 * h, 'Det är omkretsen. Vad säger formeln för arean?'],[b + h, `b · h betyder b gånger h. Vad blir ${b} · ${h}?`]] }); }
    if (t === 2) { const v = pick([40,50,60,70,80,90]), tid = rnd(2,4), ans = v * tid;
      return numQ({ instr:'Skriv svaret i km, bara talet.', prompt:`Formeln s = v · t ger sträckan s när hastigheten är v och tiden t. En buss kör ${v} km/h i ${tid} timmar. Hur långt kör den?`, answer:ans,
        hints:['Vilket tal är v och vilket är t?', `v = ${v} och t = ${tid}. Räkna ${v} · ${tid}.`],
        solution:`s = ${v} · ${tid} = ${ans} km`, wrongs:[[v + tid, `v · t betyder v gånger t. Vad blir ${v} · ${tid}?`]] }); }
    const v = rnd(2,10), o = rnd(1,5), ans = 3 * v + o;
    return numQ({ instr:'Skriv antalet poäng som ett tal.', prompt:`I en fotbollsserie räknas poängen med formeln P = 3 · v + o, där v är antalet vinster och o antalet oavgjorda matcher. Ett lag har ${st(v, 'vinst', 'vinster')} och ${st(o, 'oavgjord match', 'oavgjorda matcher')}. Hur många poäng har laget?`, answer:ans,
      hints:['Formeln har två bokstäver. Vilket tal ska in i stället för v, och vilket i stället för o?', `P = 3 · ${v} + ${o}. Gånger först.`],
      solution:`P = 3 · ${v} + ${o} = ${3 * v} + ${o} = ${ans} poäng.`, wrongs:[[3 * (v + o), 'Vad räknas först, gånger eller plus?'],[v + o, `3 · v betyder 3 gånger antalet vinster. Vad blir 3 · ${v}?`]] }); },
  pinnar(){ const n = rnd(4,12), ans = 3 * n + 1;
    return numQ({ prompt:`Formeln S = 3 · n + 1 ger antalet pinnar S när mönstret har n rutor. Hur många pinnar behövs för ${n} rutor?`, answer:ans, figure:pinnFig(),
      hints:['Vilken bokstav står för antalet rutor?', `Sätt in n = ${n}: S = 3 · ${n} + 1. Gånger först.`],
      solution:`S = 3 · ${n} + 1 = ${3 * n} + 1 = ${ans} pinnar. Varje ny ruta behöver 3 pinnar, och den första rutan behöver 1 pinne till.`,
      wrongs:[[4 * n, 'Rutorna delar pinnar. Vad säger formeln?'],[3 * n, 'Du glömde + 1. Vad betyder det i mönstret?'],[3 * (n + 1), 'Vad räknas först, gånger eller plus?']] }); },
  valjFormel(){
    if (Math.random() < 0.5) { const p = pick([85,90,95,100,110,120]), [sak, v] = pick([['En biobiljett','b'],['En konsertbiljett','b'],['En pizza','p'],['En badbiljett','b']]), ratt = `K = ${p} · ${v}`;
      return choiceQ({ instr:'Välj den formel som stämmer.', prompt:`${sak} kostar ${p} kr. Vilken formel visar vad ${v} stycken kostar i kronor?`,
        options:[ratt, `K = ${p} + ${v}`, `K = ${v} : ${p}`, `${v} = ${p} · K`], answer:ratt,
        hints:[`Vad kostar 2 stycken? Och 3 stycken? Vad gör du med ${p} varje gång?`, `Antalet gångras med ${p}. Kostnaden K står ensam på ena sidan.`],
        solution:`${v} stycken kostar ${p} · ${v} kr, alltså K = ${p} · ${v}. Kontroll: 2 stycken kostar ${p} · 2 = ${2 * p} kr.`,
        diagnose: () => `Sätt in ${v} = 2 i formeln du valde. Blir det vad 2 stycken kostar?` }); }
    const [txt, v] = pick([['Bowling kostar F kr för att hyra skor och P kr per spelad serie. Vilken formel visar kostnaden K för n serier?','n'],['En hyrcykel kostar F kr för att låsa upp och P kr per minut. Vilken formel visar kostnaden K för m minuter?','m'],['En hantverkare tar F kr för att komma och P kr per timme. Vilken formel visar kostnaden K för t timmar?','t']]);
    const [f, p] = txt.startsWith('Bowling') ? [pick([20,25,30]), pick([50,60,70])] : txt.startsWith('En hyrcykel') ? [pick([10,15,20,25]), pick([2,3,4])] : [pick([300,400,500]), pick([450,500,600])];
    const ratt = `K = ${p} · ${v} + ${f}`;
    return choiceQ({ instr:'Välj den formel som stämmer.', prompt:txt.replace('F kr', `${f} kr`).replace('P kr', `${p} kr`),
      options:alt(ratt, [`K = ${f} · ${v} + ${p}`, `K = (${p} + ${f}) · ${v}`, `K = ${p} + ${f} + ${v}`]), answer:ratt,
      hints:['Vilket belopp betalar man bara en gång, och vilket betalar man för varje?', `Det som betalas för varje gångras med ${v}. Det som betalas en gång läggs till: K = ${p} · ${v} + ${f}.`],
      solution:`${p} kr betalas för varje, alltså ${p} · ${v}. ${f} kr betalas en gång. K = ${p} · ${v} + ${f}. Kontroll med ${v} = 2: ${p} · 2 + ${f} = ${numSp(2 * p + f)} kr.`,
      diagnose: () => `Sätt in ${v} = 2 i formeln du valde. Blir det rätt kostnad?` }); },

  /* Spår 2 */
  celsius(){ const C = pick([-20,-15,-10,-5,5,10,15,20,25,30,35,40]), Fh = avr(1.8 * C + 32);
    if (Math.random() < 0.5) return numQ({ instr:NEG_INSTR, prompt:`Formeln F = 1,8 · C + 32 räknar om grader Celsius (C) till grader Fahrenheit (F). Hur många °F är ${negStr(C)} °C?`, answer:Fh,
      hints:['Vilken bokstav ska talet sättas in i?', `Sätt in C = ${negStr(C)}: F = 1,8 · ${negPar(C)} + 32. Gånger först.`],
      solution:`F = 1,8 · ${negPar(C)} + 32 = ${negStr(avr(1.8 * C))} + 32 = ${negStr(Fh)} °F`,
      wrongs:[[avr(1.8 * (C + 32)), 'Vad räknas först, gånger eller plus?'],[avr(1.8 * C), 'Du glömde + 32. Vad betyder det i formeln?'],...(C + 32 !== avr(1.8 * C) ? [[C + 32, `Du glömde att gångra med 1,8. Vad blir 1,8 · ${negPar(C)}?`]] : [])] });
    return numQ({ instr:NEG_INSTR, prompt:`Formeln C = (F − 32) : 1,8 räknar om grader Fahrenheit (F) till grader Celsius (C). Hur många °C är ${negStr(Fh)} °F?`, answer:C,
      hints:['Vad räknar du först när det finns en parentes?', `Parentesen först: ${negStr(Fh)} − 32 = ${negStr(avr(Fh - 32))}. Dela sedan med 1,8.`],
      solution:`C = (${negStr(Fh)} − 32) : 1,8 = ${negStr(avr(Fh - 32))} : 1,8 = ${negStr(C)} °C`,
      wrongs:[[avr(Fh - 32), 'Det är parentesen. Vad ska den delas med?'],[avr((Fh - 32) * 1.8), 'Formeln säger delat med 1,8, inte gånger. Vad blir parentesen delat med 1,8?']] }); },
  baklanges(){
    const [txt, enh, p, f] = pick([['En hyrcykel kostar K = P · m + F kronor, där m är antalet minuter.', 'minuter', pick([2,3,4,5]), pick([10,15,20,25])],['En taxiresa kostar K = P · s + F kronor, där s är antalet kilometer.', 'km', pick([12,15,20]), pick([40,50,60])],['En hantverkare tar K = P · t + F kronor, där t är antalet timmar.', 'timmar', pick([400,450,500]), pick([300,400,500])]]);
    const x = enh === 'minuter' ? rnd(10,40) : enh === 'km' ? rnd(3,20) : rnd(2,8), T = p * x + f;
    const fraga = enh === 'minuter' ? `Hur många minuter kan man cykla för ${numSp(T)} kr?` : enh === 'km' ? `En resa kostade ${numSp(T)} kr. Hur många kilometer var resan?` : `Ett jobb kostade ${numSp(T)} kr. Hur många timmar tog jobbet?`;
    return numQ({ prompt:`${txt.replace('P', p).replace('F kronor', `${f} kronor`)} ${fraga}`, answer:x,
      hints:[`Sätt in kostnaden: ${numSp(T)} = ${p} · x + ${f}. Hur mycket av kostnaden betalas för varje ${enh === 'km' ? 'kilometer' : enh === 'minuter' ? 'minut' : 'timme'}?`, `Dra bort ${f} kr först: ${numSp(T)} − ${f} = ${numSp(T - f)}. Dela sedan med ${p}.`],
      solution:`${numSp(T)} − ${f} = ${numSp(T - f)}. ${numSp(T - f)} : ${p} = ${x}. Kontroll: ${p} · ${x} + ${f} = ${numSp(T)} kr.`,
      wrongs:[[avr(T / p), `Du delade hela kostnaden. Vilken del av kostnaden betalas bara en gång?`],[avr((T + f) / p), `Ska ${f} kr läggas till eller dras bort?`]] }); },
  monsterFormel(){ let k, m; do { k = rnd(2,5); m = rnd(1,4); } while (k === m);
    const kn = c => c === 1 ? 'n' : `${c} · n`, ratt = `S = ${kn(k)} + ${m}`, v = [1,2,3].map(n => k * n + m);
    return choiceQ({ instr:'Välj den formel som stämmer.', prompt:`Figur 1 i ett mönster består av ${v[0]} pinnar, figur 2 av ${v[1]} pinnar och figur 3 av ${v[2]} pinnar. Vilken formel ger antalet pinnar S i figur n?`,
      options:alt(ratt, [`S = ${kn(m)} + ${k}`, `S = ${kn(k + m)}`, `S = ${kn(k)}`]), answer:ratt,
      hints:['Hur många pinnar kommer till för varje ny figur? Det är talet som gångras med n.', `Det kommer till ${k} pinnar varje gång. ${k} · 1 = ${k}, men figur 1 har ${v[0]}. Hur många fattas?`],
      solution:`Det kommer till ${k} pinnar för varje figur, alltså ${k} · n. Figur 1 har ${v[0]} = ${k} + ${m} pinnar, så det fasta talet är ${m}. S = ${k} · n + ${m}. Kontroll med figur 3: ${k} · 3 + ${m} = ${v[2]}.`,
      diagnose: () => 'Sätt in n = 1, 2 och 3 i formeln du valde. Stämmer den med alla tre figurerna?' }); },
  stracka(){ const t = rnd(0,2), v = pick([40,50,60,80,90,100,120]), tid = pick([0.5,1.5,2,2.5,3,3.5,4]), s = v * tid;
    const tm = h => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh && mm ? `${st(hh, 'timme', 'timmar')} och ${mm} minuter` : hh ? st(hh, 'timme', 'timmar') : `${mm} minuter`; };
    if (t === 0) return numQ({ instr:'Skriv svaret i km, bara talet.', prompt:`Formeln s = v · t ger sträckan s när hastigheten är v och tiden t. Ett tåg kör ${v} km/h i ${fmt(tid)} timmar. Hur långt kör det?`, answer:s,
      hints:['Vilket tal är v och vilket är t?', `s = ${v} · ${fmt(tid)}.`],
      solution:`s = ${v} · ${fmt(tid)} = ${s} km`, wrongs:[[v + tid, `v · t betyder v gånger t. Vad blir ${v} · ${fmt(tid)}?`],[avr(v / tid), 'Formeln säger gånger. Vad blir v · t?']] });
    if (t === 1) return numQ({ instr:'Svara i timmar, bara talet. Använd decimaltal, till exempel 2,5.', prompt:`Formeln s = v · t kan skrivas om till t = s : v. Hur lång tid tar det att köra ${s} km i ${v} km/h?`, answer:tid,
      hints:['Vilket tal är s och vilket är v?', `t = ${s} : ${v}.`],
      solution:`t = ${s} : ${v} = ${fmt(tid)} timmar${Number.isInteger(tid) ? '' : `, alltså ${tm(tid)}`}.`, wrongs:[[avr(v / s), 'Det är v delat med s. Vad säger formeln?'],[s * v, 'Formeln säger delat. Vad blir s : v?']] });
    return numQ({ instr:'Skriv svaret i km/h, bara talet.', prompt:`Formeln s = v · t kan skrivas om till v = s : t. En bil kör ${s} km på ${tm(tid)}. Vilken är medelhastigheten?`, answer:v,
      hints: Number.isInteger(tid) ? ['Vilket tal är s och vilket är t?', `s = ${s} och t = ${tid}. v = ${s} : ${tid}.`] : [`Hur skriver du ${tm(tid)} i timmar som ett decimaltal?`, `${tm(tid)} = ${fmt(tid)} h. v = ${s} : ${fmt(tid)}.`],
      solution:`${Number.isInteger(tid) ? '' : `${tm(tid)} = ${fmt(tid)} h. `}v = ${s} : ${fmt(tid)} = ${v} km/h`, wrongs:[[s * tid, 'Formeln säger delat. Vad blir s : t?']] }); },

  /* Spår 3 */
  ljuset(){ let H, r, rt; do { H = pick([12,15,16,18,20,24,30]); r = pick([0.5,1,1.5,2,2.5,3]); } while (!Number.isInteger(H / r) || H / r > 40 || H / r < 4);
    const T = H / r; rt = r === 1 ? 't' : `${fmt(r)} · t`;
    if (Math.random() < 0.5) return numQ({ instr:'Svara i timmar, bara talet.', prompt:`Ett ljus är ${H} cm högt och brinner ner ${fmt(r)} cm per timme. Ställ upp en formel för ljusets höjd h efter t timmar. Efter hur många timmar har ljuset brunnit ut?`, answer:T,
      hints:['Vad är fast i formeln, och vad ändras för varje timme?', `h = ${H} − ${rt}. Ljuset har brunnit ut när h = 0, alltså när ${fmt(r)} · t = ${H}.`],
      solution:`h = ${H} − ${rt}. Ljuset är slut när ${fmt(r)} · t = ${H}. t = ${H} : ${fmt(r)} = ${T} timmar.`,
      wrongs:[[avr(H * r), `Du gångrade. Hur många gånger får ${fmt(r)} plats i ${H}?`],[H, 'Ljuset brinner inte ner 1 cm per timme. Hur mycket brinner det per timme?']] });
    const t = rnd(2, T - 1), ans = avr(H - r * t);
    return numQ({ instr:'Svara i cm, bara talet.', prompt:`Ett ljus är ${H} cm högt och brinner ner ${fmt(r)} cm per timme. Ställ upp en formel för ljusets höjd h efter t timmar. Hur högt är ljuset efter ${t} timmar?`, answer:ans,
      hints:['Vad är fast i formeln, och vad ändras för varje timme?', `h = ${H} − ${rt}. Sätt in t = ${t}.`],
      solution:`h = ${H} − ${fmt(r)} · ${t} = ${H} − ${fmt(avr(r * t))} = ${fmt(ans)} cm`,
      wrongs:[[avr(r * t), 'Det är hur mycket som har brunnit ner. Hur mycket är kvar?'],[avr(H + r * t), 'Blir ljuset högre eller lägre när det brinner?'],[avr(H - r), 'Ljuset brinner flera timmar. Hur mycket brinner det på alla timmarna?']] }); },
  skrivOm(){ const [f, x, ratt, fel] = pick([
      ['s = v · t','t','t = s : v',['t = v : s','t = s · v','t = s − v']],
      ['A = b · h','h','h = A : b',['h = b : A','h = A · b','h = A − b']],
      ['K = 15 · s + 40','s','s = (K − 40) : 15',['s = K : 15 − 40','s = (K + 40) : 15','s = (K − 15) : 40']],
      ['F = 1,8 · C + 32','C','C = (F − 32) : 1,8',['C = F : 1,8 − 32','C = (F + 32) : 1,8','C = (F − 1,8) : 32']],
      ['O = 4 · s','s','s = O : 4',['s = 4 : O','s = O − 4','s = 4 · O']],
      ['V = l · b · h','h','h = V : (l · b)',['h = V − l · b','h = (l · b) : V','h = V · l · b']],
      ['S = 3 · n + 1','n','n = (S − 1) : 3',['n = S : 3 − 1','n = (S + 1) : 3','n = (S − 3) : 1']]
    ]);
    return choiceQ({ instr:'Välj den omskrivna formeln.', prompt:`Skriv om formeln ${f} så att ${x} står ensamt.`, options:[ratt, ...fel], answer:ratt,
      hints:[`Vad har hänt med ${x} i formeln? Gör det motsatta, i omvänd ordning.`, f.includes('+') ? `Ta först bort det som läggs till, och dela sedan med talet som ${x} gångras med.` : `Dela båda sidor med det som ${x} gångras med.`],
      solution:`${ratt}. Du gör samma sak på båda sidor av likhetstecknet, tills ${x} står ensamt. Kontrollera genom att sätta in några tal i båda formlerna.`,
      diagnose: () => `Pröva med tal. Välj ett tal för ${x}, räkna ut den andra sidan med ${f} och sätt in i formeln du valde. Får du tillbaka samma tal?` }); },
  tvaPlaner(){ const x = rnd(4,12), [d, pA] = pick([[10,20],[10,30],[20,40],[5,15],[15,30]]), f = x * d, pB = pA + d;
    const [txt, enh] = pick([['Simhallen har två kort. Med kort A betalar man %F kr för kortet och sedan %A kr per besök. Med kort B betalar man %B kr per besök.', 'besök'],['Ett gym har två sätt att betala. Med det första betalar man %F kr i avgift och sedan %A kr per pass. Med det andra betalar man %B kr per pass.', 'pass']]);
    return numQ({ prompt:`${txt.replace('%F', f).replace('%A', pA).replace('%B', pB)} Efter hur många ${enh} kostar båda sätten lika mycket?`, answer:x,
      hints:[`Ställ upp en formel för varje sätt, med x ${enh}. Hur stor är skillnaden i pris för varje ${enh === 'besök' ? 'besök' : 'pass'}?`, `K = ${pA} · x + ${f} och K = ${pB} · x. Det andra blir ${d} kr dyrare för varje ${enh === 'besök' ? 'besök' : 'pass'}. När har skillnaden blivit ${f} kr?`],
      solution:`${pA} · x + ${f} = ${pB} · x. Ta bort ${pA} · x på båda sidor: ${f} = ${d} · x. x = ${f} : ${d} = ${x}. Kontroll: ${pA} · ${x} + ${f} = ${pA * x + f} och ${pB} · ${x} = ${pB * x}.`,
      wrongs:[[avr(f / pB), `Ta med båda kostnaderna. Hur mycket dyrare blir det andra sättet för varje ${enh === 'besök' ? 'besök' : 'pass'}?`],[avr(f / pA), `Hur mycket dyrare blir det andra sättet för varje ${enh === 'besök' ? 'besök' : 'pass'}?`]] }); },
  forstoring(){ const k = pick([2,3,4,5]);
    const [f, vad, del, pot] = pick([['A = π · r · r','arean av en cirkel','radien',2],['A = s · s','arean av en kvadrat','sidan',2],['V = s · s · s','volymen av en kub','sidan',3],['O = π · d','omkretsen av en cirkel','diametern',1],['V = π · r · r · h','volymen av en cylinder','höjden',1],['V = π · r · r · h','volymen av en cylinder','radien',2]]);
    const g = n => `${n} gånger så stor`, ratt = g(k ** pot), bokstav = del === 'radien' ? 'r' : del === 'sidan' ? 's' : del === 'diametern' ? 'd' : 'h';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Formeln för ${vad} är ${f}. Vad händer med ${vad.split(' ')[0]} om ${del} blir ${k} gånger så stor?`,
      options:alt(ratt, [g(k), g(k * k), g(k * k * k), g(2 * k)]), answer:ratt,
      hints:[`Hur många gånger står ${bokstav} i formeln?`, `Varje ${bokstav} blir ${k} gånger så stor. ${pot === 1 ? `${bokstav} står en gång, så det blir ${k} gånger.` : `${bokstav} står ${pot} gånger, så det blir ${Array(pot).fill(k).join(' · ')}.`}`],
      solution:`${bokstav} står ${pot === 1 ? 'en gång' : `${pot} gånger`} i formeln. Då blir ${vad.split(' ')[0]} ${pot === 1 ? `${k}` : `${Array(pot).fill(k).join(' · ')} = ${k ** pot}`} gånger så stor. Pröva med ${bokstav} = 1 och ${bokstav} = ${k} om du vill kontrollera.`,
      diagnose: () => `Pröva med ett tal: räkna ut formeln med ${bokstav} = 1 och med ${bokstav} = ${k}. Hur många gånger större blev svaret?` }); }
};

/* ---------- Del 2: Programmera med variabler och villkor (matematik-ak8-programmera-villkor) ---------- */
const K = {
  /* Spår 1 */
  vadSager(){ const [v, lo, hi, G, tecken, ja, nej] = pick([
      ['temperatur', -10, 8, 0, '<', '”Ta på mössa”', '”Ingen mössa behövs”'],
      ['poäng', 5, 22, 12, '>', '”Du vann”', '”Försök igen”'],
      ['ålder', 8, 22, 16, '<', '”Ungdomsbiljett”', '”Vuxenbiljett”'],
      ['antal', 20, 40, 30, '>', '”Bussen är full”', '”Det finns plats”']]);
    let x = Math.random() < 0.25 ? G : rnd(lo, hi);
    const sant = tecken === '<' ? x < G : x > G, ratt = sant ? ja : nej;
    return choiceQ({ instr:'Välj det programmet säger.', prompt:'Spela datorn. Vad säger programmet?',
      figure:prog([`sätt ${v} till ${negStr(x)}`, `om ${v} ${tecken} ${negStr(G)}:`, `>säg ${ja}`, 'annars:', `>säg ${nej}`]),
      options:[ja, nej, 'Programmet säger båda'], answer:ratt,
      hints:[`Vilket värde har ${v}? Är villkoret ${v} ${tecken} ${negStr(G)} sant eller falskt?`, `Tecknet ${tecken} betyder ${tecken === '<' ? 'mindre än' : 'större än'}. Är ${negStr(x)} ${tecken === '<' ? 'mindre än' : 'större än'} ${negStr(G)}?`],
      solution:`${v} är ${negStr(x)}. ${negStr(x)} ${tecken} ${negStr(G)} är ${sant ? 'sant' : 'falskt'}${x === G ? `, eftersom ${negStr(x)} är lika med ${negStr(G)}` : ''}. Därför säger programmet ${ratt}. Det säger aldrig båda, för det går bara en av vägarna.`,
      diagnose: raw => raw === 'Programmet säger båda' ? 'Med om … annars väljer programmet bara en väg. Vilken?' : `Kontrollera villkoret. Är ${negStr(x)} ${tecken === '<' ? 'mindre än' : 'större än'} ${negStr(G)}?` }); },
  variabel(){ const t = rnd(0,1);
    if (t === 0) { const a = rnd(2,9), b = rnd(2,9), c = rnd(2,4), ans = (a + b) * c;
      return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:ans, figure:prog([`sätt x till ${a}`, `ändra x med ${b}`, `sätt x till x · ${c}`, 'säg x']),
        hints:['Följ programmet rad för rad. Vilket värde har x efter de två första raderna?', `Efter rad 2 är x = ${a} + ${b} = ${a + b}. ”sätt x till x · ${c}” tar det gamla värdet och gångrar med ${c}.`],
        solution:`x = ${a}. Sedan ${a} + ${b} = ${a + b}. Sedan ${a + b} · ${c} = ${ans}. Programmet säger ${ans}.`,
        wrongs:[[a + b * c, `Datorn läser en rad i taget. Vilket värde har x när rad 3 körs?`],[a + b, 'Det är värdet efter rad 2. Vad gör rad 3?'],[a * c, `Har du tagit med raden ”ändra x med ${b}”?`]] }); }
    const p = pick([50,80,100,120]), u = rnd(1,4) * 10, in_ = rnd(1,5) * 10, ans = p - u + in_;
    return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:ans, figure:prog([`sätt pengar till ${p}`, `ändra pengar med −${u}`, `ändra pengar med ${in_}`, 'säg pengar']),
      hints:['Vad betyder ”ändra med −”? Blir värdet större eller mindre?', `${p} − ${u} = ${p - u}. Lägg sedan till ${in_}.`],
      solution:`pengar = ${p}. Sedan ${p} − ${u} = ${p - u}. Sedan ${p - u} + ${in_} = ${ans}.`,
      wrongs:[[p + u + in_, `”ändra med −${u}” betyder att ${u} dras bort. Blir värdet större eller mindre?`],[p - u - in_, `Den sista raden ändrar med ${in_}, utan minus. Blir värdet större eller mindre?`]] }); },
  summa(){ const n0 = rnd(1,3), d = rnd(1,2), k = rnd(3,5), termer = Array.from({ length:k }, (_, i) => n0 + i * d), ans = termer.reduce((s, x) => s + x, 0);
    return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:ans,
      figure:prog(['sätt summa till 0', `sätt n till ${n0}`, `upprepa ${k} gånger:`, '>ändra summa med n', `>ändra n med ${d}`, 'säg summa']),
      hints:['Skriv en tabell med summa och n. Vad händer med summa och n under det första varvet?', `Varv 1: summa = 0 + ${n0} = ${n0}, och n blir ${n0 + d}. Fortsätt så i ${k} varv.`],
      solution:`summa blir ${termer.join(' + ')} = ${ans}. ${termer.map((x, i) => `Varv ${i + 1}: summa = ${termer.slice(0, i + 1).reduce((s, y) => s + y, 0)}.`).join(' ')}`,
      wrongs:[[ans - termer[k - 1], `Blocket upprepas ${k} gånger. Hur många varv räknade du?`],[ans + n0 + k * d, `Blocket upprepas ${k} gånger. Hur många varv räknade du?`],[n0 + k * d, 'Det är värdet på n. Vad säger programmet?']] }); },
  pris(){ const p1 = pick([30,40,50]), p2 = pick([60,70,80]), A = pick([rnd(2,6), rnd(2,6), 7, rnd(8,17), 18, rnd(19,70)]);
    const ratt = A < 7 ? '0 kr' : A < 18 ? `${p1} kr` : `${p2} kr`;
    return choiceQ({ instr:'Välj det programmet säger.', prompt:'Spela datorn. Vad säger programmet?',
      figure:prog([`sätt ålder till ${A}`, 'om ålder < 7:', '>säg ”0 kr”', 'annars om ålder < 18:', `>säg ”${p1} kr”`, 'annars:', `>säg ”${p2} kr”`]),
      options:['0 kr', `${p1} kr`, `${p2} kr`], answer:ratt,
      hints:['Datorn prövar villkoren uppifrån och ner. Vilket är det första villkoret som är sant?', `Är ${A} < 7? Om inte: är ${A} < 18?`],
      solution:A < 7 ? `${A} < 7 är sant, så programmet säger 0 kr.` : A < 18 ? `${A} < 7 är falskt. ${A} < 18 är sant, så programmet säger ${p1} kr.` : `${A} < 7 och ${A} < 18 är båda falska${A === 18 ? ', eftersom 18 inte är mindre än 18' : ''}. Programmet går till annars och säger ${p2} kr.`,
      diagnose: () => `Pröva villkoren i ordning med ${A}. Tecknet < betyder mindre än. Är ett tal mindre än sig självt?` }); },

  /* Spår 2 */
  fler(){ let s, f, r, G, vals, n;
    do { s = rnd(1,3); f = rnd(2,3); r = rnd(4,5); vals = []; let x = s; for (let i = 0; i < r; i++) { x *= f; vals.push(x); } G = pick([10,20,30,50,100]); n = vals.filter(v => v > G).length; } while (n === 0 || n === r);
    return numQ({ prompt:'Spela datorn. Hur många gånger säger programmet ”stort”?', answer:n,
      figure:prog([`sätt x till ${s}`, `upprepa ${r} gånger:`, `>sätt x till x · ${f}`, `>om x > ${G}:`, '>>säg ”stort”', '>annars:', '>>säg ”litet”']),
      hints:['Skriv en tabell med varv och x. Vilket värde har x efter det första varvet?', `Varv 1: x = ${s} · ${f} = ${vals[0]}. Är ${vals[0]} > ${G}? Fortsätt med nästa varv.`],
      solution:`x blir ${vals.join(', ')}. ${st(n, 'värde är', 'värden är')} större än ${G}, så programmet säger ”stort” ${st(n, 'gång', 'gånger')} och ”litet” ${st(r - n, 'gång', 'gånger')}.`,
      wrongs:[[r - n, 'Det är antalet gånger programmet säger ”litet”. Hur många gånger säger det ”stort”?'],[r, 'Pröva villkoret för varje värde på x. Säger programmet ”stort” varje varv?']] }); },
  tills(){
    if (Math.random() < 0.6) { const N = pick([40,64,80,100,160,200,300,500,1000]); let x = N, n = 0; const v = []; while (!(x < 10)) { x /= 2; n++; v.push(String(x).replace('.', ',')); }
      return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:n,
        figure:prog([`sätt tal till ${N}`, 'sätt steg till 0', 'upprepa tills tal < 10:', '>sätt tal till tal : 2', '>ändra steg med 1', 'säg steg']),
        hints:['Programmet kontrollerar villkoret före varje varv. Vad händer med tal under ett varv?', `tal halveras varje varv: ${numSp(N)}, ${v.slice(0, 2).join(', ')} … Räkna varven tills tal är mindre än 10.`],
        solution:`tal blir ${v.join(', ')}. Efter ${n} varv är tal = ${v[n - 1]}, och det är mindre än 10. Då slutar upprepningen och programmet säger ${n}.`,
        wrongs:[[n - 1, 'Räkna varven igen. Slutar upprepningen innan tal har blivit mindre än 10?'],[n + 1, `Efter ${n} varv är tal = ${v[n - 1]}. Är villkoret tal < 10 sant då?`],[x, 'Det är värdet på tal. Vilken variabel säger programmet?']] }); }
    const s = rnd(1,4), f = pick([2,3]), G = pick([50,100,200]); let x = s, n = 0; const v = []; while (!(x > G)) { x *= f; n++; v.push(x); }
    return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:n,
      figure:prog([`sätt tal till ${s}`, 'sätt steg till 0', `upprepa tills tal > ${G}:`, `>sätt tal till tal · ${f}`, '>ändra steg med 1', 'säg steg']),
      hints:['Programmet kontrollerar villkoret före varje varv. Vad händer med tal under ett varv?', `tal gångras med ${f} varje varv: ${s}, ${v.slice(0, 2).join(', ')} … Räkna varven tills tal är större än ${G}.`],
      solution:`tal blir ${v.join(', ')}. Efter ${n} varv är tal = ${v[n - 1]}, och det är större än ${G}. Då slutar upprepningen och programmet säger ${n}.`,
      wrongs:[[n - 1, `Räkna varven igen. Slutar upprepningen innan tal har blivit större än ${G}?`],[n + 1, `Efter ${n} varv är tal = ${v[n - 1]}. Är villkoret sant då?`],[v[n - 1], 'Det är värdet på tal. Vilken variabel säger programmet?']] }); },
  rest(){ const k = rnd(2,5), N = rnd(10,30), ans = Math.floor(N / k);
    const tal = Array.from({ length:ans }, (_, i) => (i + 1) * k);
    return numQ({ prompt:'Spela datorn. Vilket tal säger programmet?', answer:ans,
      figure:prog(['sätt antal till 0', 'sätt tal till 1', `upprepa ${N} gånger:`, `>om resten av tal : ${k} = 0:`, '>>ändra antal med 1', '>ändra tal med 1', 'säg antal']),
      hints:[`Vilka tal går programmet igenom? När blir resten 0 vid delat med ${k}?`, `Resten blir 0 när tal är delbart med ${k}: ${k}, ${2 * k}, ${3 * k} … Hur många sådana tal finns från 1 till ${N}?`],
      solution:`Programmet går igenom talen 1 till ${N}. Resten blir 0 för ${andList(tal)}. Det är ${ans} tal, så programmet säger ${ans}.`,
      wrongs:[[N, `antal ändras bara när villkoret är sant. Är det sant för alla tal?`],[N - ans, `Det är antalet tal där resten inte är 0. När ändras antal?`],[ans + 1, `Räkna igen. Är ${(ans + 1) * k} med bland talen 1 till ${N}?`]] }); },
  vilketVillkor(){ const [mening, v, G, tecken] = pick([
      ['säga ”Fryser” när temperaturen är under 0 grader', 'temperatur', 0, '<'],
      ['säga ”Gratis” till barn under 7 år', 'ålder', 7, '<'],
      ['säga ”Varmt” när temperaturen är över 25 grader', 'temperatur', 25, '>'],
      ['säga ”Godkänt” när poängen är över 15', 'poäng', 15, '>'],
      ['säga ”Full” när fler än 30 personer sitter på bussen', 'antal', 30, '>'],
      ['säga ”Ladda” när batteriet har mindre än 20 procent kvar', 'batteri', 20, '<']]);
    const ratt = `${v} ${tecken} ${G}`, mot = tecken === '<' ? '>' : '<';
    return choiceQ({ instr:'Välj villkoret som ska stå i luckan.', prompt:`Programmet ska ${mening}. Vilket villkor ska stå i luckan?`,
      figure:prog([`om ___:`, `>säg ${mening.match(/”[^”]+”/)[0]}`]),
      options:[ratt, `${v} ${mot} ${G}`, `${v} = ${G}`], answer:ratt,
      hints:[`Ska ${v} vara mindre eller större än ${G} för att programmet ska säga det?`, 'Tecknet < betyder mindre än och > betyder större än. Den spetsiga sidan pekar mot det mindre talet.'],
      solution:`”${mening.split(' när ').pop().split(' till ').pop()}” betyder att ${v} ska vara ${tecken === '<' ? 'mindre' : 'större'} än ${G}. Villkoret är ${ratt}.`,
      diagnose: raw => raw === `${v} = ${G}` ? `Det villkoret är sant bara när ${v} är exakt ${G}. Ska det gälla fler värden?` : `Pröva med ett värde. Vad säger programmet med ditt villkor när ${v} är ${negStr(tecken === '<' ? G - 5 : G + 5)}?` }); },

  /* Spår 3 */
  ordning(){ const p1 = pick([30,40,50]), p2 = pick([60,70,80]), felOrdning = Math.random() < 0.5, A = Math.random() < 0.8 ? rnd(2,6) : rnd(19,60);
    const rader = felOrdning ? [`sätt ålder till ${A}`, 'om ålder < 18:', `>säg ”${p1} kr”`, 'annars om ålder < 7:', '>säg ”0 kr”', 'annars:', `>säg ”${p2} kr”`]
      : [`sätt ålder till ${A}`, 'om ålder < 7:', '>säg ”0 kr”', 'annars om ålder < 18:', `>säg ”${p1} kr”`, 'annars:', `>säg ”${p2} kr”`];
    const ratt = A >= 18 ? `${p2} kr` : felOrdning ? `${p1} kr` : '0 kr';
    const losn = A >= 18 ? `Båda villkoren är falska för ${A}, så programmet säger ${p2} kr.`
      : felOrdning ? `Det första villkoret är ålder < 18. ${A} < 18 är sant, så programmet säger ${p1} kr och prövar aldrig ålder < 7. Det är en bugg: villkoret som gäller färre åldrar måste stå först.`
      : `Det första villkoret är ålder < 7. ${A} < 7 är sant, så programmet säger 0 kr.`;
    return choiceQ({ instr:'Välj det programmet säger.', prompt:'Spela datorn noga. Vad säger programmet?', figure:prog(rader),
      options:['0 kr', `${p1} kr`, `${p2} kr`], answer:ratt,
      hints:['Vilket villkor står först? Datorn väljer den första vägen där villkoret är sant.', `Pröva det första villkoret med ålder = ${A}. Är det sant?`],
      solution:losn,
      diagnose: () => 'Läs villkoren i den ordning de står. Programmet slutar pröva när det hittar ett villkor som är sant. Vilket villkor är sant först?' }); },
  plingPlong(){ const [a, b] = pick([[3,5],[2,5],[3,4],[2,3]]), N = rnd(12,30), L = lcm(a, b), ans = Math.floor(N / a) - Math.floor(N / L);
    const bara = Array.from({ length:N }, (_, i) => i + 1).filter(n => n % a === 0 && n % b !== 0);
    return numQ({ prompt:`Spela datorn. Hur många gånger säger programmet bara ”Pling”?`, answer:ans,
      figure:prog(['sätt n till 1', `upprepa ${N} gånger:`, `>om resten av n : ${a} = 0 och resten av n : ${b} = 0:`, '>>säg ”PlingPlong”', `>annars om resten av n : ${a} = 0:`, '>>säg ”Pling”', `>annars om resten av n : ${b} = 0:`, '>>säg ”Plong”', '>ändra n med 1']),
      hints:[`Vilka tal från 1 till ${N} är delbara med ${a}? Vilka av dem är också delbara med ${b}?`, (() => { const bada = Array.from({ length:Math.floor(N / L) }, (_, i) => (i + 1) * L);
        return bada.length ? `Från 1 till ${N} är ${andList(bada)} delbara med både ${a} och ${b}. De ger ”PlingPlong”, inte bara ”Pling”.` : `Inget tal från 1 till ${N} är delbart med både ${a} och ${b}. Så alla tal som är delbara med ${a} ger bara ”Pling”.`; })()],
      solution:`Tal som är delbara med ${a}: ${Math.floor(N / a)} stycken. Av dem är ${Math.floor(N / L)} också delbara med ${b} och ger ”PlingPlong”. Bara ”Pling” blir det för ${andList(bara)}, alltså ${ans} gånger.`,
      wrongs:[[Math.floor(N / a), `Några av talen är delbara med både ${a} och ${b}. Vad säger programmet för dem?`],[N - ans, 'Det är antalet varv där programmet inte säger bara ”Pling”. På vilka varv säger det bara ”Pling”?']] }); },
  gissa(){ const N = pick([20,30,50,60,100,200,500,1000]); let r = N, g = 0; const v = []; while (r > 0) { g++; r = Math.floor(r / 2); v.push(r); }
    return numQ({ prompt:`Ett program har ett hemligt tal mellan 1 och ${numSp(N)}. Efter varje gissning säger det ”för högt”, ”för lågt” eller ”rätt”. Hur många gissningar behövs som mest, om man alltid gissar mitt i det som är kvar?`, answer:g,
      hints:['Hur många tal kan det hemliga talet vara efter den första gissningen, om den inte var rätt?', `Varje gissning tar bort ungefär hälften. Efter den första gissningen finns högst ${v[0]} tal kvar. Fortsätt halvera tills inget är kvar.`],
      solution:`Högst så här många tal finns kvar efter varje gissning: ${v.slice(0, -1).map(numSp).join(', ')}. När det bara finns ett tal kvar är nästa gissning rätt. Det blir ${g} gissningar som mest.`,
      wrongs:[[N / 2, 'Man gissar mitt i det som är kvar varje gång. Hur många är kvar efter två gissningar?'],[g - 1, 'Räkna också den sista gissningen, när bara ett tal är kvar. Hur många blir det då?']] }); },
  grans(){ const [mening, v, G, bugg, fel] = pick([
      ['säga ”Gratis” till alla som är under %G år', 'ålder', pick([7,12,16]), '<', 1],
      ['säga ”Fryser” när temperaturen är under %G grader', 'temperatur', 0, '<', 1],
      ['säga ”Godkänt” när poängen är över %G', 'poäng', pick([10,15,20]), '>', -1],
      ['säga ”Full” när fler än %G personer sitter på bussen', 'antal', pick([30,40]), '>', -1]]);
    const Gb = G + fel, villkor = `${v} ${bugg} ${negStr(Gb)}`, test = [G, ...pick([[-1,1],[1,2],[-2,-1],[-5,4],[3,7],[-6,-3],[2,5],[-4,-2]]).map(o => G + o)].filter(x => x >= 0 || v === 'temperatur');
    return choiceQ({ instr:'Välj det värde som visar buggen.', prompt:`Programmet ska ${mening.replace('%G', negStr(G))}. Med vilket värde visar ett test att programmet har en bugg?`,
      figure:prog([`om ${villkor}:`, `>säg ${mening.match(/”[^”]+”/)[0]}`]),
      options:test.map(negStr), answer:negStr(G),
      hints:['Pröva varje värde i programmet. Vad borde programmet göra, och vad gör det?', `Titta särskilt på gränsen. Ska ${v} = ${negStr(G)} ge ${mening.match(/”[^”]+”/)[0]}?`],
      solution:`Med ${v} = ${negStr(G)} är villkoret ${villkor} sant, så programmet säger ${mening.match(/”[^”]+”/)[0]}. Men ${negStr(G)} är inte ${bugg === '<' ? 'under' : 'över'} ${negStr(G)}. Villkoret borde vara ${v} ${bugg} ${negStr(G)}. De andra värdena ger rätt svar, så de visar inte buggen. Därför är det bra att testa just gränsen.`,
      diagnose: raw => `Pröva ${raw} i programmet och tänk på vad det borde göra. Blir det rätt? Vilket värde ligger precis på gränsen?` }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak8-formler', spar:1, uppgift:F.taxi },
    { del:'matematik-ak8-programmera-villkor', spar:1, uppgift:K.vadSager },
    { del:'matematik-ak8-formler', spar:2, uppgift:F.celsius },
    { del:'matematik-ak8-programmera-villkor', spar:2, uppgift:K.tills },
    { del:'matematik-ak8-formler', spar:3, uppgift:F.skrivOm },
    { del:'matematik-ak8-programmera-villkor', spar:3, uppgift:K.ordning }
  ],
  delar:{
    'matematik-ak8-formler':{
      titel:'Formler i vardagen',
      forklaring:[
        'En [[formel]] är en regel med bokstäver som visar hur något räknas ut. Bokstäverna är [[variabler]]. Formeln F = 1,8 · C + 32 räknar om grader [[Celsius]] till grader [[Fahrenheit]].',
        'Du använder en formel genom att [[sätta in]] tal i stället för bokstäverna. Räkna sedan i rätt ordning: parenteser, gånger och delat, plus och minus.',
        'Du ställer upp en formel genom att leta efter det som är fast och det som ökar för varje steg. I ett [[mönster]] där varje ny ruta behöver 3 pinnar och den första 1 pinne till blir formeln S = 3 · n + 1.',
        'En formel kan skrivas om, så att en annan bokstav står ensam. s = v · t kan skrivas t = s : v.'
      ],
      exempel:{ titel:'Exempel: en taxiresa kostar K = 15 · s + 40 kr', steg:['s är antalet kilometer. 40 kr betalas en gång, 15 kr för varje kilometer.','En resa på 6 km: K = 15 · 6 + 40.','Gånger först: 15 · 6 = 90.','90 + 40 = 130. Resan kostar 130 kr.'] },
      ord:{
        'formel':'En regel med bokstäver som visar hur man räknar ut något.',
        'variabler':'Bokstäver som står för tal som kan ändras.',
        'celsius':'Temperaturskalan vi använder i Sverige. Vatten fryser vid 0 °C.',
        'fahrenheit':'En annan temperaturskala, som används i bland annat USA. Vatten fryser vid 32 °F.',
        'sätta in':'Skriva ett tal i stället för en bokstav.',
        'mönster':'Figurer som växer på samma sätt varje gång.'
      },
      antal:8,
      spar:{
        1:[F.taxi, F.satIn, F.pinnar, F.valjFormel],
        2:[F.celsius, F.baklanges, F.monsterFormel, F.stracka],
        3:[F.ljuset, F.skrivOm, F.tvaPlaner, F.forstoring]
      },
      skriv:{
        uppgift:'I pinnmönstret blir formeln S = 3 · n + 1, där n är antalet rutor. Förklara med hjälp av pinnarna varför formeln ser ut så. Visa också att formeln stämmer för en figur.',
        checklista:['Har du förklarat vad 3 · n betyder i mönstret?','Har du förklarat varför det står + 1?','Har du satt in ett tal och kontrollerat formeln?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”När man bygger en ny ruta behöver man …”',
        modell:{
          1:'För varje ny ruta behöver man 3 pinnar. Därför står det 3 · n. Den första rutan behöver en pinne till på vänster sida. Därför står det + 1. Med 2 rutor blir det 3 · 2 + 1 = 7 pinnar, och det stämmer med figuren.',
          2:'Varje ruta får tre egna pinnar: en uppe, en nere och en till höger. Det blir 3 · n pinnar för n rutor. Men längst till vänster behövs en pinne till, och den finns bara en gång. Därför blir formeln S = 3 · n + 1. Kontroll med figur 3: 3 · 3 + 1 = 10 pinnar, och i figuren finns 10 pinnar.',
          3:'Man kan se mönstret som en första pinne längst till vänster, och sedan tre pinnar för varje ruta: en uppe, en nere och en till höger. Det ger S = 1 + 3 · n. En annan förklaring är att varje ruta har 4 pinnar, men rutorna delar n − 1 pinnar, så S = 4n − (n − 1) = 3n + 1. Båda sätten ger samma formel. Kontroll med 3 rutor: 3 · 3 + 1 = 10, och det stämmer med figur 3.'
        }
      }
    },
    'matematik-ak8-programmera-villkor':{
      titel:'Programmera med variabler och villkor',
      forklaring:[
        'Ett program är en [[algoritm]] som en dator följer rad för rad. En [[variabel]] är ett namn på ett värde som kan ändras medan programmet körs. ”sätt x till x · 3” tar det gamla värdet, gångrar med 3 och sparar det nya.',
        'Ett [[villkor]] är något som är sant eller falskt, till exempel x > 20. Med ”om … annars om … annars” väljer programmet den första vägen där villkoret är sant. Därför spelar ordningen roll.',
        '[[Upprepning]]: ”upprepa 4 gånger” kör blocken ett bestämt antal varv. ”upprepa tills tal < 10” kör tills villkoret blir sant.',
        'Du tar reda på vad ett program gör genom att spela datorn: följ raderna och skriv variablernas värden i en tabell. Ett fel i ett program kallas en [[bugg]]. [[Resten]] av ett tal delat med 2 är 0 för jämna tal och 1 för udda.'
      ],
      exempel:{ titel:'Exempel: spela datorn', steg:['Programmet: sätt x till 1. Upprepa 3 gånger: sätt x till x · 3. Säg x.','Varv 1: x = 1 · 3 = 3.','Varv 2: x = 3 · 3 = 9.','Varv 3: x = 9 · 3 = 27. Programmet säger 27.'] },
      ord:{
        'algoritm':'En instruktion steg för steg som alltid ger samma resultat.',
        'variabel':'Ett namn på ett värde som kan ändras, till exempel pris eller x.',
        'villkor':'Något som är sant eller falskt, till exempel ålder < 7.',
        'upprepning':'När programmet gör samma sak flera gånger.',
        'bugg':'Ett fel i ett program.',
        'resten':'Det som blir över när man delar. 7 : 2 = 3 och resten är 1.'
      },
      antal:8,
      spar:{
        1:[K.vadSager, K.variabel, K.summa, K.pris],
        2:[K.fler, K.tills, K.rest, K.vilketVillkor],
        3:[K.ordning, K.plingPlong, K.gissa, K.grans]
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* === OMRÅDE: geometri (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const PI_INSTR = enh => `Använd π ≈ 3,14. Du får avrunda till en decimal. Svara i ${enh}, bara talet.`;
const AVR_INSTR = 'Svara i cm, bara talet. Avrunda till en decimal.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const avr = v => Math.round(v * 1000) / 1000;
const r1 = v => Math.round(v * 10) / 10;
const r2 = v => Math.round(v * 100) / 100;
const pi = v => avr(3.14 * v);
const kv = x => `${fmt(x)} · ${fmt(x)}`;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
/* Pythagoreiska tripplar: a² + b² = c² */
const TRIP_SMA = [[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[15,20,25],[7,24,25]];
const TRIP = [...TRIP_SMA, [20,21,29],[10,24,26],[12,35,37],[9,40,41],[18,24,30],[16,30,34]];

/* Stora tal i texten får mellanrum: 10000 -> 10 000 (inte decimalerna) */
const sp = t => typeof t === 'string' ? t.replace(/(?<![\d,])\d{4,}/g, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) : t;
const fix = o => ({ ...o, prompt:sp(o.prompt), hints:o.hints.map(sp), solution:sp(o.solution), wrongs:(o.wrongs || []).map(w => [w[0], sp(w[1])]) });
const nQ = o => numQ(fix(o)), cQ = o => choiceQ(fix(o));

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const txt = (x, y, s, anchor='middle', size=14) => `<text x="${Math.round(x)}" y="${Math.round(y)}" text-anchor="${anchor}" style="font-size:${size}px">${s}</text>`;
const lin = (p, q, w=2.5, streckad=false) => `<line x1="${Math.round(p[0])}" y1="${Math.round(p[1])}" x2="${Math.round(q[0])}" y2="${Math.round(q[1])}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"${streckad ? ' stroke-dasharray="6 4"' : ''}/>`;
const INTE_SKALA = 'Inte ritad i rätt storlek';

/* Rätvinklig triangel. s = { lodrat, vagrat, hyp } är texterna vid sidorna. orient 0–2 vänder triangeln. */
function rtFig(s, beskr, orient=0){
  const [P, Q, R] = [[[55,140],[255,140],[55,30]], [[245,140],[45,140],[245,30]], [[60,28],[255,28],[60,140]]][orient];
  const ux = Math.sign(Q[0] - P[0]), uy = Math.sign(R[1] - P[1]), k = 12;
  let t = `<polygon points="${[P, Q, R].map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  t += `<polyline points="${P[0] + ux * k},${P[1]} ${P[0] + ux * k},${P[1] + uy * k} ${P[0]},${P[1] + uy * k}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  if (s.lodrat) t += txt(P[0] - ux * 8, (P[1] + R[1]) / 2 + 5, s.lodrat, ux > 0 ? 'end' : 'start');
  if (s.vagrat) t += txt((P[0] + Q[0]) / 2, P[1] + (uy > 0 ? -9 : 22), s.vagrat);
  if (s.hyp) { const mx = (Q[0] + R[0]) / 2, my = (Q[1] + R[1]) / 2, dx = R[0] - Q[0], dy = R[1] - Q[1], L = Math.hypot(dx, dy); let nx = -dy / L, ny = dx / L;
    if (nx * (mx - P[0]) + ny * (my - P[1]) < 0) { nx = -nx; ny = -ny; }
    t += txt(mx + nx * 16, my + ny * 16 + 5, s.hyp, nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle'); }
  t += orient === 2 ? txt(296, 166, INTE_SKALA, 'end', 11) : txt(296, 12, INTE_SKALA, 'end', 11);
  return svg(300, 170, `En rätvinklig triangel där den räta vinkeln är markerad. ${beskr} Figuren är inte ritad i rätt storlek.`, t);
}
/* Cylinder med radie eller diameter och höjd */
function cylFig(mattText, hText, typ='r'){
  const cx = 130, rx = 70, ry = 15, y1 = 42, y2 = 140;
  let t = `<ellipse cx="${cx}" cy="${y1}" rx="${rx}" ry="${ry}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  t += `<path d="M${cx - rx},${y2} A${rx},${ry} 0 0 0 ${cx + rx},${y2}" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M${cx - rx},${y2} A${rx},${ry} 0 0 1 ${cx + rx},${y2}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  t += lin([cx - rx, y1], [cx - rx, y2]) + lin([cx + rx, y1], [cx + rx, y2]);
  t += typ === 'r' ? lin([cx, y1], [cx + rx, y1], 2) + `<circle cx="${cx}" cy="${y1}" r="3" fill="currentColor"/>` + txt(cx + rx / 2, y1 - ry - 7, mattText, 'middle', 13)
    : lin([cx - rx, y1], [cx + rx, y1], 2) + txt(cx, y1 - ry - 7, mattText, 'middle', 13);
  t += lin([cx + rx + 14, y1], [cx + rx + 14, y2], 1.5) + txt(cx + rx + 22, (y1 + y2) / 2 + 5, hText, 'start');
  return svg(300, 172, `En cylinder. ${typ === 'r' ? `Radien i bottenytan är utritad, ${mattText.replace('r = ', '')}.` : `Diametern i bottenytan är utritad, ${mattText.replace('d = ', '')}.`} Höjden är ${hText.replace('h = ', '')}.`, t);
}
/* Triangelprisma: basytan är en triangel framtill */
function triPrismaFig(bText, hText, lText){
  const A = [30,140], B = [140,140], C = [70,62], d = [120,-40], A2 = [A[0] + d[0], A[1] + d[1]], B2 = [B[0] + d[0], B[1] + d[1]], C2 = [C[0] + d[0], C[1] + d[1]];
  let t = lin(A2, B2, 1.5, true) + lin(A, A2, 1.5, true) + lin(C2, A2, 1.5, true);
  t += `<polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  t += lin(B, B2) + lin(C, C2) + lin(B2, C2);
  t += lin(C, [C[0], A[1]], 1.5, true) + txt((A[0] + B[0]) / 2, A[1] + 20, bText) + txt(C[0] + 6, 112, hText, 'start', 13) + txt((B[0] + B2[0]) / 2 + 10, (B[1] + B2[1]) / 2 + 18, lText, 'start');
  t += txt(296, 166, INTE_SKALA, 'end', 11);
  return svg(300, 170, `Ett prisma där basytan är en triangel. Triangelns bas är ${bText} och höjden är ${hText}. Prismat är ${lText} långt. Figuren är inte ritad i rätt storlek.`, t);
}
/* Hus: ett rätblock med ett tak som är ett triangelprisma */
function husFig(w, hv, tt, L){
  const A = [60,150], B = [180,150], C = [180,95], D = [120,55], E = [60,95], dd = [100,-35];
  const o = p => [p[0] + dd[0], p[1] + dd[1]];
  let t = `<polygon points="${[A, B, C, D, E].map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  t += lin(B, o(B)) + lin(C, o(C)) + lin(D, o(D)) + lin(o(B), o(C)) + lin(o(C), o(D));
  t += lin(E, C, 1.5, true) + lin(D, [D[0], C[1]], 1.5, true);
  t += txt((A[0] + B[0]) / 2, A[1] + 18, `${fmt(w)} m`) + txt(A[0] - 6, (A[1] + E[1]) / 2 + 5, `${fmt(hv)} m`, 'end') + txt(D[0] + 5, 91, `${fmt(tt)} m`, 'start', 13) + txt((B[0] + o(B)[0]) / 2 + 12, (B[1] + o(B)[1]) / 2 + 14, `${fmt(L)} m`, 'start');
  t += txt(296, 174, INTE_SKALA, 'end', 11);
  return svg(300, 178, `Ett hus. Nedre delen är ett rätblock som är ${fmt(w)} m brett, ${fmt(L)} m långt och ${fmt(hv)} m högt. Taket är ett triangelprisma. Takets höjd från väggarnas överkant till toppen är ${fmt(tt)} m. Figuren är inte ritad i rätt storlek.`, t);
}

/* ---------- Del 1: Pythagoras sats (matematik-ak8-pythagoras) ---------- */
const Y = {
  /* Spår 1 */
  vilkenHyp(){ const bok = pick([['a','b','c'],['x','y','z'],['p','q','r'],['d','e','f']]), [lod, vag, hyp] = shuffle(bok), o = rnd(0,2);
    return cQ({ instr:'Välj den sida som är hypotenusan.', prompt:'Vilken sida är hypotenusan i den rätvinkliga triangeln?',
      figure:rtFig({ lodrat:lod, vagrat:vag, hyp }, `Sidorna heter ${lod}, ${vag} och ${hyp}. Sidan ${hyp} ligger mittemot den räta vinkeln.`, o),
      options:bok, answer:hyp,
      hints:['Var är den räta vinkeln? Hypotenusan ligger mittemot den.', 'Hypotenusan är den längsta sidan. De två sidorna som bildar den räta vinkeln är kateterna.'],
      solution:`${hyp} ligger mittemot den räta vinkeln, så ${hyp} är hypotenusan. ${lod} och ${vag} är kateter.`,
      diagnose: () => 'Den sidan går till den räta vinkeln. Vilken sida rör inte den räta vinkeln alls?' }); },
  kvadratSumma(){ const a = rnd(2,12), b = rnd(2,12), ans = a * a + b * b;
    return nQ({ prompt:`I en rätvinklig triangel är kateterna ${a} cm och ${b} cm. Hur stort är c², alltså hypotenusan i kvadrat?`, answer:ans,
      figure:rtFig({ lodrat:`${a} cm`, vagrat:`${b} cm`, hyp:'c' }, `Kateterna är ${a} cm och ${b} cm. Hypotenusan heter c.`),
      hints:['Pythagoras sats är a² + b² = c². Vad betyder a²?', `a² = ${a} · ${a} = ${a * a} och b² = ${b} · ${b} = ${b * b}. Lägg ihop dem.`],
      solution:`c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${ans}.`,
      wrongs:[[2 * a + 2 * b, `${a}² betyder ${a} · ${a}, inte ${a} · 2. Vad blir ${a} · ${a}?`],[(a + b) ** 2, 'Du lade ihop sidorna först. Varje sida ska upphöjas till 2 för sig. Vad blir a² och b²?'],[a + b, 'Varje sida ska först upphöjas till 2. Vad blir a²?']] }); },
  hypotenusa(){ const [a, b, c] = pick(TRIP_SMA), [x, y] = shuffle([a, b]);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`I en rätvinklig triangel är kateterna ${x} cm och ${y} cm. Hur lång är hypotenusan?`, answer:c,
      figure:rtFig({ lodrat:`${x} cm`, vagrat:`${y} cm`, hyp:'c' }, `Kateterna är ${x} cm och ${y} cm. Hypotenusan heter c.`),
      hints:['Pythagoras sats: a² + b² = c². Vad blir c²?', `c² = ${x * x} + ${y * y} = ${c * c}. Vilket tal gånger sig självt blir ${c * c}?`],
      solution:`c² = ${x}² + ${y}² = ${x * x} + ${y * y} = ${c * c}. c = √${c * c} = ${c} cm.`,
      wrongs:[[c * c, `Det är c². Vad är sista steget för att få c?`],[x + y, 'Hypotenusan är inte summan av kateterna. Vad blir a² + b²?']] }); },
  roten(){ const c = pick([5,6,7,8,9,10,12,13,15,17,20,25]);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`I en rätvinklig triangel har man räknat ut att c² = ${c * c}. Hur lång är hypotenusan c?`, answer:c,
      hints:[`Vilket tal gånger sig självt blir ${c * c}?`, `Ta kvadratroten: c = √${c * c}. Pröva till exempel ${c - 1} · ${c - 1} = ${(c - 1) ** 2} och ${c} · ${c} = ${c * c}.`],
      solution:`c = √${c * c} = ${c} cm, eftersom ${c} · ${c} = ${c * c}.`,
      wrongs:[[c * c / 2, `Kvadratroten är inte hälften. Vilket tal gånger sig självt blir ${c * c}?`]] }); },

  /* Spår 2 */
  katet(){ const [a, b, c] = pick(TRIP), [kand, okand] = shuffle([a, b]);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`I en rätvinklig triangel är hypotenusan ${c} cm och den ena kateten ${kand} cm. Hur lång är den andra kateten?`, answer:okand,
      figure:rtFig({ lodrat:`${kand} cm`, vagrat:'b', hyp:`${c} cm` }, `Den ena kateten är ${kand} cm och hypotenusan är ${c} cm. Den andra kateten heter b.`, rnd(0,2)),
      hints:['Vilken sida är längst? När du söker en katet drar du bort i stället för att lägga ihop.', `b² = ${c}² − ${kand}² = ${c * c} − ${kand * kand}. Ta sedan kvadratroten.`],
      solution:`b² = ${c}² − ${kand}² = ${c * c} − ${kand * kand} = ${okand * okand}. b = √${okand * okand} = ${okand} cm.`,
      wrongs:[[r1(Math.sqrt(c * c + kand * kand)), 'Du lade ihop. Hypotenusan är längst. Ska kateten bli längre eller kortare än den?'],[c - kand, 'Sidorna dras inte bort direkt. Vad blir c² − a²?'],[okand * okand, 'Det är b². Vad är sista steget?']] }); },
  avrunda(){ let a, b, c; do { a = rnd(2,15); b = rnd(2,15); c = Math.sqrt(a * a + b * b); } while (Number.isInteger(c) || Math.abs((c * 10) % 1 - 0.5) < 0.08);
    const ans = r1(c), w = [[a * a + b * b, 'Det är c². Vad är sista steget?'],[a + b, 'Hypotenusan är inte summan av kateterna. Vad blir a² + b²?']];
    if (r2(c) !== ans) w.push([r2(c), 'Du har avrundat till två decimaler. Hur många decimaler ska svaret ha?']);
    if (Math.floor(c * 10) / 10 !== ans) w.push([Math.floor(c * 10) / 10, `Titta på den andra decimalen i ${fmt(r2(c))}. Ska du avrunda uppåt eller nedåt?`]);
    return nQ({ instr:AVR_INSTR, prompt:`I en rätvinklig triangel är kateterna ${a} cm och ${b} cm. Hur lång är hypotenusan? Använd miniräknare för kvadratroten.`, answer:ans,
      figure:rtFig({ lodrat:`${a} cm`, vagrat:`${b} cm`, hyp:'c' }, `Kateterna är ${a} cm och ${b} cm. Hypotenusan heter c.`),
      hints:['Vad blir c² först?', `c² = ${a * a} + ${b * b} = ${a * a + b * b}. Räkna √${a * a + b * b} på miniräknaren och avrunda till en decimal.`],
      solution:`c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}. c = √${a * a + b * b} ≈ ${fmt(avr(c))} ≈ ${ans.toFixed(1).replace('.', ',')} cm.`,
      wrongs:w }); },
  stegen(){ const [fot, hojd, steg] = pick([[0.7,2.4,2.5],[1,2.4,2.6],[0.8,1.5,1.7],[0.9,4,4.1],[1.2,3.5,3.7],[1.5,3.6,3.9],[1.6,6.3,6.5]]);
    const sq = x => avr(x * x);
    if (Math.random() < 0.6) return nQ({ instr:'Svara i meter, bara talet.', prompt:`En stege som är ${fmt(steg)} m lång står lutad mot en vägg. Stegens fot står ${fmt(fot)} m från väggen. Hur högt upp på väggen når stegen?`, answer:hojd,
      figure:rtFig({ lodrat:'?', vagrat:`${fmt(fot)} m`, hyp:`${fmt(steg)} m` }, `Väggen är den lodräta kateten. Avståndet från väggen är ${fmt(fot)} m och stegen är hypotenusan, ${fmt(steg)} m.`),
      hints:['Vilken sida i triangeln är stegen? Är den en katet eller hypotenusan?', `Stegen är hypotenusan. Höjden² = ${fmt(steg)}² − ${fmt(fot)}² = ${fmt(sq(steg))} − ${fmt(sq(fot))}.`],
      solution:`Höjden² = ${kv(steg)} − ${kv(fot)} = ${fmt(sq(steg))} − ${fmt(sq(fot))} = ${fmt(sq(hojd))}. Höjden = √${fmt(sq(hojd))} = ${fmt(hojd)} m.`,
      wrongs:[[r1(Math.sqrt(steg * steg + fot * fot)), 'Du lade ihop. Stegen är längst. Ska höjden bli längre eller kortare än stegen?'],[sq(hojd), 'Det är höjden i kvadrat. Vad är sista steget?']] });
    return nQ({ instr:'Svara i meter, bara talet.', prompt:`En stege som är ${fmt(steg)} m lång står lutad mot en vägg och når ${fmt(hojd)} m upp. Hur långt från väggen står stegens fot?`, answer:fot,
      figure:rtFig({ lodrat:`${fmt(hojd)} m`, vagrat:'?', hyp:`${fmt(steg)} m` }, `Väggen är den lodräta kateten, ${fmt(hojd)} m. Stegen är hypotenusan, ${fmt(steg)} m. Avståndet från väggen är okänt.`),
      hints:['Vilken sida i triangeln är stegen? Är den en katet eller hypotenusan?', `Stegen är hypotenusan. Avståndet² = ${fmt(steg)}² − ${fmt(hojd)}² = ${fmt(sq(steg))} − ${fmt(sq(hojd))}.`],
      solution:`Avståndet² = ${kv(steg)} − ${kv(hojd)} = ${fmt(sq(steg))} − ${fmt(sq(hojd))} = ${fmt(sq(fot))}. Avståndet = √${fmt(sq(fot))} = ${fmt(fot)} m.`,
      wrongs:[[r1(Math.sqrt(steg * steg + hojd * hojd)), 'Du lade ihop. Stegen är längst. Ska avståndet bli längre eller kortare än stegen?'],[sq(fot), 'Det är avståndet i kvadrat. Vad är sista steget?']] }); },
  genvag(){ const [a, b, c] = pick([[30,40,50],[24,32,40],[60,80,100],[50,120,130],[16,30,34],[20,48,52],[36,48,60],[40,42,58]]), [L, W] = Math.random() < 0.5 ? [b, a] : [a, b].sort((x, y) => y - x), ans = L + W - c;
    return nQ({ instr:'Svara i meter, bara talet.', prompt:`En gräsmatta är en rektangel som är ${L} m lång och ${W} m bred. Hur många meter kortare är det att gå diagonalt över gräsmattan än längs två sidor?`, answer:ans,
      hints:['Diagonalen delar rektangeln i två rätvinkliga trianglar. Vilken sida i triangeln är diagonalen?', `Diagonalen² = ${L}² + ${W}² = ${L * L} + ${W * W} = ${c * c}. Diagonalen är √${c * c}. Jämför sedan med ${L} + ${W}.`],
      solution:`Diagonalen² = ${L * L} + ${W * W} = ${c * c}, så diagonalen är ${c} m. Längs två sidor: ${L} + ${W} = ${L + W} m. Skillnaden är ${L + W} − ${c} = ${ans} m.`,
      wrongs:[[c, 'Det är diagonalens längd. Hur mycket kortare är den än vägen längs två sidor?'],[L + W, 'Det är vägen längs två sidor. Hur lång är diagonalen?']] }); },

  /* Spår 3 */
  arRatvinklig(){ const k = pick([1,1,2,3]), [a, b, c] = pick(TRIP).map(x => x * k);
    const fel = []; while (fel.length < 2) { const [p, q, r] = pick(TRIP), d = pick([-2,-1,1,2]), t = [p, q, r + d]; if (t[0] * t[0] + t[1] * t[1] !== t[2] * t[2] && t[2] > t[1] && !fel.some(f => f[2] === t[2] && f[0] === t[0])) fel.push(t); }
    if (Math.random() < 0.5) { let t; do { t = pick([[7,8,11],[10,11,15],[6,8,11],[5,11,12],[9,12,16]]); } while (t.join() === fel[0].join()); fel[1] = t; }
    const s = t => `${t[0]} cm, ${t[1]} cm och ${t[2]} cm`, ratt = s([a, b, c]);
    return cQ({ instr:'Välj den triangel som är rätvinklig.', prompt:'Bara en av trianglarna är rätvinklig. Vilken?', options:alt(ratt, fel.map(s)), answer:ratt,
      hints:['En triangel är rätvinklig om de två kortaste sidorna i kvadrat blir lika mycket som den längsta i kvadrat. Hur kontrollerar du det?', 'Räkna a² + b² med de två kortaste sidorna och jämför med c² för den längsta sidan.'],
      solution:`${a}² + ${b}² = ${numSp(a * a)} + ${numSp(b * b)} = ${numSp(a * a + b * b)}, och ${c}² = ${numSp(c * c)}. Det är lika, så triangeln med sidorna ${s([a, b, c])} är rätvinklig. För de andra blir a² + b² och c² olika.`,
      diagnose: raw => { const t = raw.match(/\d+/g).map(Number); return `Kontrollera: ${t[0]}² + ${t[1]}² = ${numSp(t[0] * t[0] + t[1] * t[1])}, men ${t[2]}² = ${numSp(t[2] * t[2])}. Är det lika?`; } }); },
  lada(){ const [l, w, h, d] = pick([[2,3,6,7],[1,4,8,9],[2,6,9,11],[6,6,7,11],[4,4,7,9],[3,4,12,13],[2,10,11,15],[8,9,12,17]]), k = pick([2,3,4,5,10].filter(x => x * Math.max(l, w, h) <= 90 && x * Math.min(l, w, h) >= 5));
    const [L, W, H, D] = [l, w, h, d].map(x => x * k);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`En låda är ${L} cm lång, ${W} cm bred och ${H} cm hög. Hur lång pinne får som längst plats i lådan, från ett nedre hörn till det motsatta övre hörnet?`, answer:D,
      hints:['Räkna i två steg. Hur lång är diagonalen i lådans botten? Du behöver bara dess kvadrat.', `Bottens diagonal² = ${L}² + ${W}² = ${L * L + W * W}. Pinnen är hypotenusa i en ny rätvinklig triangel med den diagonalen och höjden ${H} cm.`],
      solution:`Bottens diagonal² = ${L * L} + ${W * W} = ${L * L + W * W}. Pinnen² = ${L * L + W * W} + ${H}² = ${L * L + W * W} + ${H * H} = ${D * D}. Pinnen = √${D * D} = ${D} cm.`,
      wrongs:[[r1(Math.sqrt(L * L + W * W)), 'Det är diagonalen i botten. Pinnen går också uppåt. Vad blir nästa steg?'],[D * D, 'Det är pinnens längd i kvadrat. Vad är sista steget?'],[L + W + H, 'Sidorna läggs inte ihop. Hur kan du använda Pythagoras sats två gånger?']] }); },
  hittaFelet(){ const [a, b, c] = pick(TRIP), [kand, okand] = shuffle([a, b]), namn = pick(NAMN), fel = r1(Math.sqrt(c * c + kand * kand));
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`${namn} ska räkna ut en katet. Hypotenusan är ${c} cm och den andra kateten är ${kand} cm. ${namn} räknar √(${c}² + ${kand}²) ≈ ${fmt(fel)} cm. Vad är rätt svar?`, answer:okand,
      hints:[`Kan en katet vara längre än hypotenusan? Vad har ${namn} gjort?`, `Kateten² = ${c}² − ${kand}² = ${c * c} − ${kand * kand}.`],
      solution:`${namn} lade ihop kvadraterna, men det gör man bara när man söker hypotenusan. Kateten² = ${c * c} − ${kand * kand} = ${okand * okand}. Kateten = √${okand * okand} = ${okand} cm. ${namn}s svar kan inte stämma, eftersom en katet alltid är kortare än hypotenusan.`,
      wrongs:[[fel, `Det är ${namn}s svar. Kan en katet vara längre än hypotenusan?`],[okand * okand, 'Det är kateten i kvadrat. Vad är sista steget?']] }); },
  avstand(){ const [p, q, r] = pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]), [dx, dy] = shuffle([p, q]), x1 = rnd(0,5), y1 = rnd(0,5);
    return nQ({ instr:'Svara med ett tal. Varje ruta i koordinatsystemet är 1 längdenhet.', prompt:`I ett koordinatsystem finns punkterna (${x1}, ${y1}) och (${x1 + dx}, ${y1 + dy}). Hur långt är det mellan punkterna, fågelvägen?`, answer:r,
      hints:['Rita en rätvinklig triangel med sträckan mellan punkterna som hypotenusa. Hur långa är kateterna?', `Kateterna är ${x1 + dx} − ${x1} = ${dx} i x-led och ${y1 + dy} − ${y1} = ${dy} i y-led.`],
      solution:`Kateterna är ${dx} och ${dy}. Avståndet² = ${dx}² + ${dy}² = ${dx * dx} + ${dy * dy} = ${r * r}. Avståndet = √${r * r} = ${r}.`,
      wrongs:[[dx + dy, 'Det är vägen längs rutorna. Fågelvägen är hypotenusan. Vad säger Pythagoras sats?'],[r * r, 'Det är avståndet i kvadrat. Vad är sista steget?']] }); }
};

/* ---------- Del 2: Volym av prisma och cylinder (matematik-ak8-volym-prisma-cylinder) ---------- */
const V = {
  /* Spår 1 */
  prismaBV(){ const B = rnd(8,40), h = rnd(3,12), ans = B * h, form = pick(['en sexhörning','en triangel','en femhörning','en rektangel']);
    return nQ({ instr:'Svara i cm³, bara talet.', prompt:`Ett prisma har en basyta som är ${form}. Basytan är ${B} cm² och höjden är ${h} cm. Hur stor är volymen?`, answer:ans,
      hints:['Tänk dig att prismat är lika stora lager staplade på varandra. Vilken formel ger volymen?', `V = B · h = ${B} · ${h}.`],
      solution:`V = B · h = ${B} · ${h} = ${ans} cm³. Formen på basytan spelar ingen roll när du vet dess area.`,
      wrongs:[[B + h, 'Volym räknas med gånger. Vad blir B · h?']] }); },
  /* Från gamla Elevguiden (VOL8.g3 och VOL8.f1) */
  ratblock(){
    if (Math.random() < 0.35) { const s = rnd(2,10);
      return nQ({ instr:'Svara i cm³, bara talet.', prompt:`En kub har sidan ${s} cm. En kub är ett prisma med en kvadrat som basyta. Hur stor är volymen?`, answer:s ** 3,
        hints:['Hur stor är basytan? Och hur hög är kuben?', `Basytan är ${s} · ${s} = ${s * s} cm². Gångra med höjden ${s} cm.`],
        solution:`B = ${s} · ${s} = ${s * s} cm². V = ${s * s} · ${s} = ${s ** 3} cm³`,
        wrongs:[[3 * s, `${s}³ betyder ${s} · ${s} · ${s}, inte ${s} · 3. Vad blir det?`],[s * s, 'Det är basytans area. Vad ska den gångras med?'],[6 * s * s, 'Det är arean av alla sex sidorna. Volymen är basytan gånger höjden. Vad blir det?']] }); }
    const l = rnd(3,12), b = rnd(2,8), h = rnd(2,8);
    return nQ({ instr:'Svara i cm³, bara talet.', prompt:`En låda har formen av ett rätblock. Den är ${l} cm lång, ${b} cm bred och ${h} cm hög. Ett rätblock är ett prisma med en rektangel som basyta. Hur stor är volymen?`, answer:l * b * h,
      hints:['Hur stor är basytan i botten?', `Basytan är ${l} · ${b} = ${l * b} cm². Gångra med höjden ${h} cm.`],
      solution:`B = ${l} · ${b} = ${l * b} cm². V = ${l * b} · ${h} = ${l * b * h} cm³`,
      wrongs:[[l + b + h, 'Volym räknas med gånger. Vad blir l · b · h?'],[l * b, 'Det är basytans area. Vad ska den gångras med?']] }); },
  /* Från gamla Elevguiden (VOL8.u1) */
  cylinderR(){ const r = rnd(1,5), h = rnd(2,12), B = pi(r * r), ans = pi(r * r * h);
    return nQ({ instr:PI_INSTR('cm³'), prompt:`En burk har formen av en cylinder. Radien är ${r} cm och höjden är ${h} cm. Hur stor är volymen?`, answer:ans,
      figure:cylFig(`r = ${r} cm`, `h = ${h} cm`),
      hints:['Basytan är en cirkel. Hur räknar du ut arean av en cirkel?', `B = 3,14 · ${r} · ${r} = ${fmt(B)} cm². Gångra sedan med höjden.`],
      solution:`B = 3,14 · ${r} · ${r} = ${fmt(B)} cm². V = ${fmt(B)} · ${h} = ${fmt(ans)} cm³`,
      wrongs:[[pi(2 * r * h), 'Du räknade med omkretsen. Basytan är π · r · r. Vad blir den?'],[pi(r * h), 'Radien ska gångras med sig själv: π · r · r. Vad blir basytan då?'],[r * r * h, 'Du glömde π. Vad blir 3,14 · r · r?']] }); },
  /* Från gamla Elevguiden (VOL8.f2) */
  akvarium(){ const l = 10 * rnd(3,8), b = 10 * rnd(2,5), h = 10 * rnd(2,5), v = l * b * h, ans = v / 1000;
    return nQ({ instr:'Svara i liter, bara talet.', prompt:`Ett akvarium är ett rätblock som är ${l} cm långt, ${b} cm brett och ${h} cm högt. Hur många liter rymmer det?`, answer:ans,
      hints:['1 liter är lika mycket som 1 dm³. Kan du göra om måtten till dm först?', `${l} cm = ${l / 10} dm, ${b} cm = ${b / 10} dm och ${h} cm = ${h / 10} dm.`],
      solution:`${l / 10} · ${b / 10} · ${h / 10} = ${fmt(ans)} dm³ = ${fmt(ans)} liter. Du kan också räkna ${numSp(v)} cm³ : 1 000 = ${fmt(ans)} liter.`,
      wrongs:[[v, 'Det är i cm³. Hur många cm³ är 1 liter?'],[v / 100, '1 liter är 1 000 cm³, inte 100. Vad ska du dela med?']] }); },

  /* Spår 2 */
  triangelPrisma(){
    if (Math.random() < 0.5) { let b, h; do { b = rnd(3,12); h = rnd(3,10); } while ((b * h) % 2); const L = rnd(5,20), B = b * h / 2, ans = B * L;
      return nQ({ instr:'Svara i cm³, bara talet.', prompt:`Ett prisma har en triangel som basyta. Triangelns bas är ${b} cm och höjd ${h} cm. Prismat är ${L} cm långt. Hur stor är volymen?`, answer:ans,
        figure:triPrismaFig(`${b} cm`, `${h} cm`, `${L} cm`),
        hints:['Hur räknar du ut arean av triangeln först?', `B = ${b} · ${h} : 2 = ${B} cm². Gångra sedan med prismats längd.`],
        solution:`B = ${b} · ${h} : 2 = ${B} cm². V = ${B} · ${L} = ${ans} cm³`,
        wrongs:[[b * h * L, 'Triangelns area är bas · höjd delat med 2. Har du delat med 2?'],[B + L, 'Volym räknas med gånger. Vad blir basytan gånger längden?']] }); }
    const b = pick([2,2.4,3]), h = pick([1.2,1.5,1.8]), L = pick([2,2.5,3]), B = avr(b * h / 2), ans = avr(B * L);
    return nQ({ instr:'Svara i m³, bara talet.', prompt:`Ett tält har formen av ett triangelprisma. Öppningen är en triangel med basen ${fmt(b)} m och höjden ${fmt(h)} m. Tältet är ${fmt(L)} m långt. Hur stor är tältets volym?`, answer:ans,
      figure:triPrismaFig(`${fmt(b)} m`, `${fmt(h)} m`, `${fmt(L)} m`),
      hints:['Vilken yta är basytan? Hur räknar du ut dess area?', `B = ${fmt(b)} · ${fmt(h)} : 2 = ${fmt(B)} m². Gångra med tältets längd.`],
      solution:`B = ${fmt(b)} · ${fmt(h)} : 2 = ${fmt(B)} m². V = ${fmt(B)} · ${fmt(L)} = ${fmt(ans)} m³`,
      wrongs:[[avr(b * h * L), 'Triangelns area är bas · höjd delat med 2. Har du delat med 2?']] }); },
  cylinderD(){ const d = 2 * rnd(2,10), r = d / 2, h = rnd(5,20), B = pi(r * r), ans = pi(r * r * h);
    return nQ({ instr:PI_INSTR('cm³'), prompt:`En cylinder har diametern ${d} cm och höjden ${h} cm. Hur stor är volymen?`, answer:ans,
      figure:cylFig(`d = ${d} cm`, `h = ${h} cm`, 'd'),
      hints:['Formeln för basytan använder radien. Hur lång är radien?', `r = ${d} : 2 = ${r} cm. B = 3,14 · ${r} · ${r} = ${fmt(B)} cm².`],
      solution:`r = ${d} : 2 = ${r} cm. B = 3,14 · ${r} · ${r} = ${fmt(B)} cm². V = ${fmt(B)} · ${h} = ${fmt(ans)} cm³`,
      wrongs:[[pi(d * d * h), 'Du räknade med diametern. Basytan är π · r · r. Hur lång är radien?'],[pi(d * h), 'Basytan är π · r · r. Vad är r, och har du gångrat den med sig själv?']] }); },
  tunna(){ const d = pick([4,5,6,8]), h = pick([6,8,9,10]), r = d / 2, ans = pi(r * r * h);
    return nQ({ instr:PI_INSTR('liter'), prompt:`En vattentunna har formen av en cylinder med diametern ${d * 10} cm och höjden ${h * 10} cm. Hur många liter ryms i tunnan?`, answer:ans,
      figure:cylFig(`d = ${d * 10} cm`, `h = ${h * 10} cm`, 'd'),
      hints:['1 liter = 1 dm³. Kan du göra om måtten till dm först?', `Diametern är ${d} dm, så radien är ${fmt(r)} dm. Höjden är ${h} dm. V = 3,14 · ${fmt(r)} · ${fmt(r)} · ${h}.`],
      solution:`r = ${fmt(r)} dm och h = ${h} dm. V = 3,14 · ${fmt(r)} · ${fmt(r)} · ${h} = ${fmt(ans)} dm³ = ${fmt(ans)} liter.`,
      wrongs:[[pi(r * r * h * 1000), 'Det är i cm³. Hur många cm³ är 1 liter?'],[pi(d * d * h), 'Du räknade med diametern. Hur lång är radien?']] }); },
  vilkenBurk(){ let A, B;
    if (Math.random() < 0.25) { const [r1_, h1, r2_, h2] = pick([[2,9,3,4],[4,9,6,4],[3,16,4,9],[2,16,4,4],[3,4,2,9],[6,4,4,9]]); [A, B] = Math.random() < 0.5 ? [[r1_, h1], [r2_, h2]] : [[r2_, h2], [r1_, h1]]; }
    else do { A = [rnd(2,6), rnd(4,15)]; B = [rnd(2,6), rnd(4,15)]; } while (A[0] === B[0] || A[1] === B[1] || A[0] * A[0] * A[1] === B[0] * B[0] * B[1] || (A[0] > B[0]) === (A[1] > B[1]));
    const vA = A[0] * A[0] * A[1], vB = B[0] * B[0] * B[1], ratt = vA > vB ? 'Burk A' : vB > vA ? 'Burk B' : 'De rymmer lika mycket';
    return cQ({ instr:'Välj det svar som stämmer.', prompt:`Burk A har radien ${A[0]} cm och höjden ${A[1]} cm. Burk B har radien ${B[0]} cm och höjden ${B[1]} cm. Vilken burk rymmer mest?`,
      options:['Burk A','Burk B','De rymmer lika mycket'], answer:ratt,
      hints:['Räkna ut båda volymerna, eller jämför r · r · h. Varför räcker det att jämföra r · r · h?', `Burk A: ${A[0]} · ${A[0]} · ${A[1]} = ${vA}. Burk B: ${B[0]} · ${B[0]} · ${B[1]} = ${vB}. Båda ska gångras med 3,14.`],
      solution:`Burk A: 3,14 · ${A[0]} · ${A[0]} · ${A[1]} = ${fmt(pi(vA))} cm³. Burk B: 3,14 · ${B[0]} · ${B[0]} · ${B[1]} = ${fmt(pi(vB))} cm³. ${ratt === 'De rymmer lika mycket' ? 'De rymmer lika mycket.' : `${ratt} rymmer mest.`} Radien räknas två gånger, så den påverkar volymen mer än höjden.`,
      diagnose: () => 'Den högsta burken rymmer inte alltid mest. Har du räknat med radien två gånger?' }); },

  /* Spår 3 */
  /* Från gamla Elevguiden (VOL8.u2), här också med en cylinder */
  hojd(){
    if (Math.random() < 0.5) { const r = rnd(2,6), h = rnd(4,15), B = pi(r * r), V_ = pi(r * r * h);
      return nQ({ instr:'Använd π ≈ 3,14. Svara i cm, bara talet.', prompt:`En cylinder har volymen ${fmt(V_)} cm³ och radien ${r} cm. Hur hög är cylindern?`, answer:h,
        hints:['V = B · h. Om du vet V och B, hur får du fram h?', `B = 3,14 · ${r} · ${r} = ${fmt(B)} cm². h = ${fmt(V_)} : ${fmt(B)}.`],
        solution:`B = 3,14 · ${r} · ${r} = ${fmt(B)} cm². h = V : B = ${fmt(V_)} : ${fmt(B)} = ${h} cm. Kontroll: ${fmt(B)} · ${h} = ${fmt(V_)}.`,
        wrongs:[[avr(V_ / (3.14 * r)), 'Radien ska gångras med sig själv i basytan. Vad blir B?'],[avr(V_ / (r * r)), 'Du glömde π i basytan. Vad blir B med π?']] }); }
    const l = rnd(3,10), b = rnd(2,8), h = rnd(2,10), v = l * b * h;
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`Ett rätblock har volymen ${v} cm³. Det är ${l} cm långt och ${b} cm brett. Hur högt är det?`, answer:h,
      hints:['V = B · h. Hur stor är basytan B?', `B = ${l} · ${b} = ${l * b} cm². Vilket tal gånger ${l * b} blir ${v}?`],
      solution:`B = ${l} · ${b} = ${l * b} cm². h = ${v} : ${l * b} = ${h} cm.`,
      wrongs:[[v - l - b, 'Volym räknas med gånger. Vad blir det om du delar i stället för att dra bort?'],[avr(v / l), 'Du delade bara med längden. Hur stor är hela basytan?']] }); },
  dubbla(){ const [vad, k, ans, why] = pick([
      ['radien blir dubbelt så stor', 2, 4, 'r står två gånger i V = π · r · r · h, så volymen blir 2 · 2 = 4 gånger så stor.'],
      ['höjden blir dubbelt så stor', 2, 2, 'h står en gång i V = π · r · r · h, så volymen blir 2 gånger så stor.'],
      ['både radien och höjden blir dubbelt så stora', 2, 8, 'r står två gånger och h en gång, så volymen blir 2 · 2 · 2 = 8 gånger så stor.'],
      ['radien blir tre gånger så stor', 3, 9, 'r står två gånger i formeln, så volymen blir 3 · 3 = 9 gånger så stor.'],
      ['höjden blir tre gånger så stor', 3, 3, 'h står en gång i formeln, så volymen blir 3 gånger så stor.']]);
    const g = n => `${n} gånger så stor`;
    return cQ({ instr:'Välj det som stämmer.', prompt:`Vad händer med volymen av en cylinder om ${vad}?`, options:alt(g(ans), [g(k), g(k * k), g(k * k * k), g(2 * k)]), answer:g(ans),
      hints:['Skriv formeln V = π · r · r · h. Hur många gånger står r, och hur många gånger står h?', `Varje bokstav som ändras gångras med ${k}. Pröva till exempel med r = 1 och h = 1 först.`],
      solution:why,
      diagnose: () => `Pröva med tal: räkna r · r · h med r = 1 och h = 1, och sedan med de nya måtten. Hur många gånger större blev det?` }); },
  hus(){ const w = pick([6,8,10]), hv = pick([2.5,3]), tt = pick([1.5,2,2.5,3]), L = rnd(8,14), V1 = avr(w * hv * L), V2 = avr(w * tt / 2 * L), ans = avr(V1 + V2);
    return nQ({ instr:'Svara i m³, bara talet.', prompt:`Ett hus består av ett rätblock med ett tak som har formen av ett triangelprisma. Huset är ${w} m brett och ${L} m långt. Väggarna är ${fmt(hv)} m höga och taket är ${fmt(tt)} m högt. Hur stor är husets volym?`, answer:ans,
      figure:husFig(w, hv, tt, L),
      hints:['Dela huset i två delar. Hur räknar du volymen av var och en?', `Rätblocket: ${w} · ${fmt(hv)} · ${L}. Taket: basytan är en triangel, ${w} · ${fmt(tt)} : 2, gånger längden ${L}.`],
      solution:`Rätblocket: ${w} · ${fmt(hv)} · ${L} = ${fmt(V1)} m³. Taket: B = ${w} · ${fmt(tt)} : 2 = ${fmt(avr(w * tt / 2))} m², V = ${fmt(avr(w * tt / 2))} · ${L} = ${fmt(V2)} m³. Totalt: ${fmt(V1)} + ${fmt(V2)} = ${fmt(ans)} m³.`,
      wrongs:[[V1, 'Det är bara rätblocket. Hur stor är takets volym?'],[avr(V1 + w * tt * L), 'Takets basyta är en triangel. Har du delat med 2?'],[avr(w * (hv + tt) * L), 'Taket är inte ett rätblock. Vilken form har takets basyta?']] }); },
  glas(){ let r, h, V_, dl, g, n;
    do { r = rnd(4,6); h = rnd(14,24); g = pick([2,2.5]); V_ = pi(r * r * h); dl = Math.round(V_ * 100) / 10000; n = Math.floor(dl / g + 1e-9); } while (Math.abs(dl / g - Math.round(dl / g)) < 0.1);
    return nQ({ instr:'Använd π ≈ 3,14. Svara med antalet hela glas.', prompt:`En kanna har formen av en cylinder med radien ${r} cm och höjden ${h} cm. Den är full med saft. Hur många hela glas på ${fmt(g)} dl kan man fylla?`, answer:n,
      hints:['Räkna ut kannans volym i cm³. Hur många cm³ är 1 dl?', `V = 3,14 · ${r} · ${r} · ${h} = ${numSp(V_)} cm³. 1 dl = 100 cm³, så kannan rymmer ${String(dl).replace('.', ',')} dl.`],
      solution:`V = 3,14 · ${r} · ${r} · ${h} = ${numSp(V_)} cm³ = ${String(dl).replace('.', ',')} dl. ${String(dl).replace(".", ",")} : ${fmt(g)} ${near(dl / g, avr(dl / g)) ? "=" : "≈"} ${fmt(avr(dl / g))}. Man kan fylla ${n} hela glas.`,
      wrongs:[[Math.round(dl / g), `Kontrollera: räcker saften till ${Math.round(dl / g)} hela glas?`],[dl, `Det är kannans volym i dl. Hur många glas på ${fmt(g)} dl blir det?`]] }); }
};

/* ---------- Ny del: Kongruens och konstruktion (matematik-ak8-kongruens-konstruktion) ---------- */
/* Triangel med sidorna a = PQ, b = PR, c = QR (cm), vriden v grader, eventuellt spegelvänd. Tyngdpunkten hamnar i (x, y). */
const kTri = (a, b, c, x, y, v, sp, sk) => { const X = (a * a + b * b - c * c) / (2 * a), Y = Math.sqrt(b * b - X * X), P = [[0,0],[a,0],[X,-Y]].map(([p, q]) => [(sp ? -p : p) * sk, q * sk]);
  const gx = (P[0][0] + P[1][0] + P[2][0]) / 3, gy = (P[0][1] + P[1][1] + P[2][1]) / 3, w = v * Math.PI / 180;
  return P.map(([p, q]) => [x + (p - gx) * Math.cos(w) - (q - gy) * Math.sin(w), y + (p - gx) * Math.sin(w) + (q - gy) * Math.cos(w)]); };
const kPoly = (P, fyll) => `<polygon points="${P.map(p => p.map(r1).join(',')).join(' ')}" ${fyll ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
const KFORM = [[7,6,4],[9,8,4],[10,9,6],[9,7,5],[9,8,5],[10,8,6],[10,7,6],[9,6,5]];
/* Två trianglar bredvid varandra med namn på hörnen. Den andra är vriden. */
function kPar(s, namn1, namn2, vrid){
  const sk = 88 / s[0], A = kTri(...s, 78, 80, 0, false, sk), B = kTri(...s, 222, 84, vrid, false, sk);
  const lab = (P, n) => { const gx = (P[0][0] + P[1][0] + P[2][0]) / 3, gy = (P[0][1] + P[1][1] + P[2][1]) / 3; return P.map((p, i) => { const L = Math.hypot(p[0] - gx, p[1] - gy); return txt(p[0] + (p[0] - gx) / L * 13, p[1] + (p[1] - gy) / L * 13 + 5, n[i]); }).join(''); };
  return svg(300, 170, `Två kongruenta trianglar, ${namn1.join('')} och ${namn2.join('')}. Den andra är vriden. Hörnet ${namn1[0]} motsvarar ${namn2[0]}, ${namn1[1]} motsvarar ${namn2[1]} och ${namn1[2]} motsvarar ${namn2[2]}.`, kPoly(A, true) + kPoly(B) + lab(A, namn1) + lab(B, namn2));
}
const VRID = [35,-30,150,180,-150];
const KNAMN = [[['A','B','C'],['D','E','F']],[['K','L','M'],['P','Q','R']],[['A','B','C'],['P','Q','R']]];
const KO = {
  /* Spår 1 */
  vilken(){ const s = pick(KFORM), ratt = rnd(0,2), sp = Math.random() < .5, stor = s.map(x => x * 1.5), annan = [s[0], s[1], s[2] === s[1] - 1 ? s[2] - 1.5 : s[2] + (s[2] + 2 < s[0] ? 2 : -1.5)];
    const w = shuffle([stor, annan]), T = [0,1,2].map(i => i === ratt ? s : w.pop()), sk = 58 / s[0];
    const cm = t => t.map(x => fmt(x)).join(', '), rad = i => `${i + 1}`, kx = [48,150,252];
    const f = kPoly(kTri(...s, 150, 40, 0, false, sk), true) + txt(150, 76, `A: ${cm(s)} cm`, 'middle', 13) + T.map((t, i) => kPoly(kTri(...t, kx[i], 135, [70,-40,160][i], i === ratt && sp, sk * .85)) + txt(kx[i], 196, rad(i)) + txt(kx[i], 214, cm(t), 'middle', 12)).join('');
    return cQ({ instr:'Välj den triangel som är kongruent med A.', prompt:'Under varje triangel står sidornas längder i cm. Vilken triangel är kongruent med triangel A?',
      figure:svg(300, 220, `Triangel A har sidorna ${cm(s)} cm. ${T.map((t, i) => `Triangel ${i + 1} har sidorna ${cm(t)} cm`).join('. ')}. Trianglarna 1, 2 och 3 är vridna.`, f),
      options:['Triangel 1','Triangel 2','Triangel 3'], answer:`Triangel ${ratt + 1}`,
      hints:['Kongruent betyder samma form och samma storlek. Spelar det någon roll om triangeln är vriden?', 'Jämför sidorna. Alla tre ska vara lika långa som i A.'],
      solution:`Triangel ${ratt + 1} har sidorna ${cm(s)} cm, precis som A. Den är bara vriden${sp ? ' och vänd' : ''}.`,
      diagnose: raw => { const t = T[+raw.slice(-1) - 1]; return t === stor ? 'Den har samma form som A. Men är den lika stor?' : 'Jämför alla tre sidorna med A. Är alla lika långa?'; } }); },
  motsvarande(){ const s = pick(KFORM), [n1, n2] = pick(KNAMN), i = rnd(0,2), sida = [[0,1,s[0]],[0,2,s[1]],[1,2,s[2]]], [a, b, ans] = sida[i];
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`Trianglarna ${n1.join('')} och ${n2.join('')} är kongruenta. ${sida.map(([p, q, L]) => `${n1[p]}${n1[q]} = ${L} cm`).join(', ')}. ${n1[0]} motsvarar ${n2[0]}, ${n1[1]} motsvarar ${n2[1]} och ${n1[2]} motsvarar ${n2[2]}. Hur lång är sidan ${n2[a]}${n2[b]}?`, answer:ans,
      figure:kPar(s, n1, n2, pick(VRID)),
      hints:[`Vilka hörn i den första triangeln motsvarar ${n2[a]} och ${n2[b]}?`, `${n2[a]} motsvarar ${n1[a]} och ${n2[b]} motsvarar ${n1[b]}. Vilken sida går mellan dem?`],
      solution:`${n2[a]}${n2[b]} motsvarar ${n1[a]}${n1[b]}. I kongruenta trianglar är motsvarande sidor lika långa, så ${n2[a]}${n2[b]} = ${ans} cm.`,
      wrongs:sida.filter((_, j) => j !== i).map(([p, q, L]) => [L, `Så lång är ${n1[p]}${n1[q]}. Vilka hörn motsvarar ${n2[a]} och ${n2[b]}?`]) }); },
  nastaSteg(){ const [a, b, c] = pick(KFORM), f = pick([
      [`Du har ritat sidan AB, ${a} cm. Vad gör du sedan?`, `Öppnar passaren ${b} cm och ritar en båge från A`, [`Ritar en ${b} cm lång linje från A åt vilket håll som helst`, `Mäter en vinkel på ${b} grader i A`, `Ritar en cirkel med radien ${a} cm mitt på AB`], `Bågen visar alla punkter som ligger ${b} cm från A.`],
      [`Du har ritat sidan AB, ${a} cm, och en båge från A med radien ${b} cm. Vad gör du sedan?`, `Öppnar passaren ${c} cm och ritar en båge från B`, [`Öppnar passaren ${c} cm och ritar en båge från A`, `Drar en linje från B till bågens mitt`, `Öppnar passaren ${b} cm och ritar en båge från B`], `Det tredje hörnet ska ligga ${c} cm från B. Därför ska passaren stå i B.`],
      [`Du har ritat AB, en båge från A med radien ${b} cm och en båge från B med radien ${c} cm. Var är det tredje hörnet?`, 'Där bågarna korsar varandra', ['Högst upp på bågen från A','Mitt emellan A och B','Där bågen från B möter sidan AB'], `Bara i korsningen är avståndet ${b} cm till A och ${c} cm till B på samma gång.`]]);
    return cQ({ instr:'Välj det som stämmer.', prompt:`Du ska konstruera en triangel med sidorna ${a} cm, ${b} cm och ${c} cm. ${f[0]}`, options:[f[1], ...f[2]], answer:f[1],
      hints:['Vad vet du om avståndet från det tredje hörnet till A och till B?', 'En båge med passaren visar alla punkter som ligger lika långt från passarens spets.'],
      solution:`${f[1]}. ${f[3]}`, diagnose: () => 'Då är det inte säkert att alla tre sidorna får rätt längd. Hur visar du alla punkter som ligger på rätt avstånd?' }); },
  lika(){ const a = rnd(3,9), b = a + rnd(1,4), JA = 'Ja, de är kongruenta', NEJ = 'Nej, de är inte kongruenta', f = pick([
      [`Två kvadrater har båda sidan ${a} cm.`, JA, 'Samma form och lika långa sidor ger samma storlek.'],
      [`En cirkel har radien ${a} cm. En annan cirkel har diametern ${2 * a} cm.`, JA, `Diametern ${2 * a} cm ger radien ${a} cm, så cirklarna är lika stora.`],
      [`En cirkel har radien ${a} cm. En annan cirkel har diametern ${a} cm.`, NEJ, `Diametern ${a} cm ger radien ${fmt(a / 2)} cm. Cirklarna är olika stora.`],
      [`En kvadrat har sidan ${a} cm och en annan har sidan ${b} cm.`, NEJ, 'Formen är samma, men storleken är olika.'],
      [`En rektangel är ${a} cm bred och ${b} cm hög. En annan är ${b} cm bred och ${a} cm hög.`, JA, 'Vrider man den ena ett kvarts varv täcker den precis den andra.'],
      [`En rektangel har sidorna ${a} cm och ${b} cm. En annan har sidorna ${2 * a} cm och ${2 * b} cm.`, NEJ, 'Den andra är en förstoring. Formen är samma, men inte storleken.']]);
    return cQ({ instr:'Välj det svar som stämmer.', prompt:`${f[0]} Är figurerna kongruenta?`, options:[JA, NEJ], answer:f[1],
      hints:['Tänk dig att du klipper ut den ena figuren. Kan den precis täcka den andra?', 'Kongruent betyder samma form och samma storlek. Man får vrida och vända.'],
      solution:`${f[1]}. ${f[2]}`, diagnose: () => 'Inte riktigt. Jämför både formen och storleken. Vilka mått har figurerna?' }); },

  /* Spår 2 */
  garDet(){ const ok = () => { for (;;) { const t = [rnd(3,12), rnd(3,12), rnd(3,12)].sort((x, y) => x - y); if (t[0] + t[1] > t[2] + 0 && t[0] !== t[2]) return t; } }, ej = lika => { for (;;) { const x = rnd(2,6), y = rnd(x,8); const z = x + y + (lika ? 0 : rnd(1,4)); if (z <= 14) return [x, y, z]; } };
    const r = ok(), sk = t => shuffle(t).map(x => `${x} cm`).join(', '), R = sk(r), W = [ej(true), ej(false), ej(false)], ws = []; W.forEach(t => { let q = sk(t); while (ws.includes(q)) q = sk(ej(false)); ws.push(q); });
    return cQ({ instr:'Välj de sidor som kan bilda en triangel.', prompt:'Vilka tre sidor går att bygga en triangel av?', options:[R, ...ws], answer:R,
      hints:['Tänk att den längsta sidan ligger ner. Når de två andra sidorna ihop ovanför den?', 'De två kortaste sidorna måste tillsammans vara längre än den längsta.'],
      solution:`${R}. ${r[0]} + ${r[1]} = ${r[0] + r[1]}, och det är mer än ${r[2]}.`,
      diagnose: raw => { const t = raw.split(', ').map(x => parseInt(x)).sort((x, y) => x - y); return `De två kortaste är ${t[0]} cm och ${t[1]} cm. Räcker de tillsammans över ${t[2]} cm så att det blir en triangel?`; } }); },
  vinkel(){ let a, b, c; do { a = rnd(30,85); b = rnd(30,85); c = 180 - a - b; } while (a === b || c === a || c === b || c < 25 || c > 110); const [n1, n2] = pick(KNAMN);
    return nQ({ instr:'Svara i grader, bara talet.', prompt:`Trianglarna ${n1.join('')} och ${n2.join('')} är kongruenta. ${n1[0]} motsvarar ${n2[0]}, ${n1[1]} motsvarar ${n2[1]} och ${n1[2]} motsvarar ${n2[2]}. Vinkeln ${n1[0]} är ${a}° och vinkeln ${n2[1]} är ${b}°. Hur stor är vinkeln ${n2[2]}?`, answer:c,
      hints:[`Vinkeln ${n1[0]} finns i den ena triangeln och ${n2[1]} i den andra. Vilken vinkel motsvarar ${n1[0]}?`, `Vinkeln ${n2[0]} är också ${a}°. Vinkelsumman är 180°.`],
      solution:`Vinkeln ${n2[0]} motsvarar ${n1[0]} och är ${a}°. 180° − ${a}° − ${b}° = ${c}°.`,
      wrongs:[[a, `Så stor är vinkeln ${n2[0]}. Vad är vinkelsumman i en triangel?`], [b, `Så stor är vinkeln ${n2[1]}. Hur mycket är kvar till 180°?`], [180 - a, `Du har dragit bort en vinkel. Vilken vinkel i samma triangel känner du också till?`], [a + b, 'Det är de två vinklarna tillsammans. Hur mycket är kvar till 180°?']] }); },
  omkrets(){ const s = shuffle(pick(KFORM)), [n1, n2] = pick(KNAMN), P = s[0] + s[1] + s[2];
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`Trianglarna ${n1.join('')} och ${n2.join('')} är kongruenta. ${n1[0]} motsvarar ${n2[0]}, ${n1[1]} motsvarar ${n2[1]} och ${n1[2]} motsvarar ${n2[2]}. ${n1[0]}${n1[1]} = ${s[0]} cm och ${n2[1]}${n2[2]} = ${s[1]} cm. Omkretsen av triangeln ${n1.join('')} är ${P} cm. Hur lång är sidan ${n2[0]}${n2[2]}?`, answer:s[2],
      hints:['Vad vet du om omkretsen av två kongruenta trianglar?', `Den andra triangeln har också omkretsen ${P} cm, och ${n2[0]}${n2[1]} är ${s[0]} cm.`],
      solution:`${n2[0]}${n2[1]} = ${s[0]} cm och omkretsen är ${P} cm i båda. ${P} − ${s[0]} − ${s[1]} = ${s[2]} cm.`,
      wrongs:[[P - s[0], `Du har dragit bort en sida. Vilken sida känner du till mer?`], [P - s[1], `Du har dragit bort en sida. Vilken sida känner du till mer?`], [s[0] + s[1], 'Det är två av sidorna tillsammans. Hur mycket är kvar av omkretsen?']] }); },
  racker(){ const a = rnd(5,9), b = a + rnd(1,2), v = pick([40,50,70]), R = pick([[`Alla tre sidorna är lika långa i båda: ${a}, ${b} och ${b + 2} cm`, 'Tre lika långa sidor ger alltid samma triangel.'], [`Två sidor är ${a} cm och ${b} cm i båda, och vinkeln mellan dem är ${v}°`, 'Vinkeln mellan sidorna bestämmer var den tredje sidan hamnar.'], [`En sida är ${b} cm i båda, och vinklarna i dess ändar är ${v}° och 60°`, 'Sidan och de två vinklarna bestämmer var linjerna möts.']]);
    const w = shuffle([[`Alla vinklar är lika i båda: ${v}°, 60° och ${120 - v}°`, 'Lika vinklar ger samma form. Kan den ena ändå vara större?'], [`Båda har omkretsen ${3 * b} cm`, 'Kan två trianglar ha samma omkrets men olika sidor?'], [`Båda har arean ${2 * b} cm²`, 'Kan två trianglar ha samma area men olika form?'], [`Båda har en sida som är ${a} cm`, 'En sida är lika. Vad vet du om de två andra?']]).slice(0,3);
    return cQ({ instr:'Välj det som räcker.', prompt:'Vad räcker för att vara säker på att två trianglar är kongruenta?', options:[R[0], ...w.map(x => x[0])], answer:R[0],
      hints:['Pröva varje alternativ. Kan du tänka dig två olika trianglar som båda stämmer?', 'Måtten måste bestämma både formen och storleken.'],
      solution:`${R[0]}. ${R[1]}`, diagnose: raw => (w.find(x => x[0] === raw) || [0, null])[1] }); },

  /* Spår 3 */
  tredjeSidan(){ let a, b; do { a = rnd(4,14); b = rnd(4,14); } while (a <= b + 1); const storst = Math.random() < .5, ans = storst ? a + b - 1 : a - b + 1;
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`Två sidor i en triangel är ${a} cm och ${b} cm. Den tredje sidan är ett helt antal centimeter. Vilken är den ${storst ? 'längsta' : 'kortaste'} längd den kan ha?`, answer:ans,
      hints:[storst ? 'Vad händer om den tredje sidan är lika lång som de två andra tillsammans?' : `Sidan ${a} cm är längre än ${b} cm. Hur mycket måste den tredje sidan minst hjälpa till med?`, storst ? `Den tredje sidan måste vara kortare än ${a} + ${b}.` : `${b} plus den tredje sidan måste vara mer än ${a}.`],
      solution:storst ? `Sidan måste vara kortare än ${a} + ${b} = ${a + b} cm. Det längsta hela antalet är ${ans} cm.` : `Sidan måste vara längre än ${a} − ${b} = ${a - b} cm. Det kortaste hela antalet är ${ans} cm.`,
      wrongs:[[storst ? a + b : a - b, 'Då ligger alla tre sidorna på en rak linje. Blir det en triangel?'], [storst ? a - 1 : 1, storst ? 'Den tredje sidan får vara den längsta. Vad begränsar den då?' : `Pröva: når ${b} cm och 1 cm tillsammans över ${a} cm?`]] }); },
  hurManga(){ const a = rnd(5,9), b = a + rnd(1,3), v = pick([35,50,65]), f = pick([
      [`Sidorna är ${a} cm, ${b} cm och ${b + 1} cm`, 'Exakt en', 'Tre sidor som går ihop ger alltid samma triangel, vriden eller vänd.'],
      [`Vinklarna är ${v}°, 60° och ${120 - v}°`, 'Många olika', 'Vinklarna bestämmer formen, men triangeln kan vara hur stor som helst.'],
      [`Sidorna är ${a} cm, ${b} cm och ${a + b + 2} cm`, 'Ingen', `${a} + ${b} = ${a + b} cm är kortare än ${a + b + 2} cm, så sidorna når inte ihop.`],
      [`Vinklarna är ${v}°, 90° och 90°`, 'Ingen', `${v}° + 90° + 90° = ${v + 180}°, men vinkelsumman i en triangel är 180°.`],
      [`Två sidor är ${a} cm och ${b} cm, och vinkeln mellan dem är ${v}°`, 'Exakt en', 'Sidorna och vinkeln mellan dem bestämmer var den tredje sidan hamnar.'],
      [`Två sidor är ${a} cm och ${b} cm`, 'Många olika', 'Vinkeln mellan sidorna är inte bestämd, så den tredje sidan kan bli olika lång.']]);
    return cQ({ instr:'Välj det svar som stämmer. Trianglar som är kongruenta räknas som samma.', prompt:`${f[0]}. Hur många olika trianglar finns det med de måtten?`, options:['Ingen','Exakt en','Många olika'], answer:f[1],
      hints:['Tänk dig att du konstruerar triangeln. Kan du välja något själv på vägen?', 'Kontrollera först att den går att bygga: sidorna ska nå ihop, och vinkelsumman ska vara 180°.'],
      solution:`${f[1]}. ${f[2]}`, diagnose: () => 'Inte riktigt. Går den att bygga? Och är både formen och storleken bestämda?' }); },
  ekvation(){ let k, m, x, L; do { k = rnd(2,5); m = rnd(1,9); x = rnd(2,9); L = k * x + m; } while (L > 40); const [n1, n2] = pick(KNAMN), [p, q] = pick([[0,1],[0,2],[1,2]]);
    return nQ({ prompt:`Trianglarna ${n1.join('')} och ${n2.join('')} är kongruenta. ${n1[0]} motsvarar ${n2[0]}, ${n1[1]} motsvarar ${n2[1]} och ${n1[2]} motsvarar ${n2[2]}. ${n1[p]}${n1[q]} = ${k}x + ${m} cm och ${n2[p]}${n2[q]} = ${L} cm. Vad är x?`, answer:x,
      hints:['Vilka två sidor motsvarar varandra? Vad vet du om deras längder?', `Lös ekvationen ${k}x + ${m} = ${L}.`],
      solution:`Motsvarande sidor är lika långa: ${k}x + ${m} = ${L}. ${k}x = ${L - m}, så x = ${x}.`,
      wrongs:[[L - m, `Så mycket är ${k}x. Vad är då x?`], [L, 'Det är sidans längd. Vad ska x vara för att uttrycket ska bli så stort?'], [(L + m) / k, `Du lade till ${m}. Vad behöver du göra för att få bort ${m} från vänstra sidan?`]] }); },
  felsok(){ const f = pick([
      ['Liam konstruerar en triangel med sidorna 9, 7 och 6 cm. Liam ritar AB = 9 cm och sedan två bågar från A, med radierna 7 cm och 6 cm. Bågarna korsar aldrig varandra. Vad är felet?', 'Den ena bågen ska ritas från B', ['Bågarna ska ha samma radie','AB ska vara den kortaste sidan','En triangel kan inte ha de sidorna'], 'Två bågar från samma punkt med olika radie möts aldrig. En båge ska ritas från A och en från B.'],
      ['Hiba säger: ”De här trianglarna är inte kongruenta, för den ena är spegelvänd.” Alla sidor är lika långa. Vad stämmer?', 'De är kongruenta, för man får vända på figuren', ['Hiba har rätt, en spegelvänd figur är aldrig kongruent','De är kongruenta bara om vinklarna är 60°','Det går inte att veta utan gradskiva'], 'Kongruent betyder samma form och samma storlek. Att figuren är vänd spelar ingen roll.'],
      ['Omar säger: ”Alla rektanglar med omkretsen 20 cm är kongruenta.” Vilket exempel visar att det inte stämmer?', '4 cm · 6 cm och 3 cm · 7 cm', ['5 cm · 5 cm och 5 cm · 5 cm','4 cm · 6 cm och 6 cm · 4 cm','2 cm · 5 cm och 4 cm · 6 cm'], 'Båda har omkretsen 20 cm, men sidorna är olika långa.'],
      ['Maja säger: ”En diagonal delar en rektangel i två kongruenta trianglar.” Varför stämmer det?', 'Trianglarna har tre lika långa sidor: längden, bredden och diagonalen', ['Alla trianglar med en rät vinkel är kongruenta','Diagonalen är alltid lika lång som längden','Trianglarna har samma omkrets, och det räcker alltid'], 'Rektangelns motsatta sidor är lika långa och diagonalen är gemensam. Tre lika sidor räcker.']]);
    return cQ({ instr:'Välj det svar som stämmer.', prompt:f[0], options:[f[1], ...f[2]], answer:f[1],
      hints:['Gör en liten skiss. Vad vet du säkert om sidorna?', 'Kongruent betyder samma form och samma storlek, och tre lika långa sidor räcker för att en triangel ska vara bestämd.'],
      solution:`${f[1]}. ${f[3]}`, diagnose: () => 'Inte riktigt. Gör en skiss och kontrollera med måtten i uppgiften. Stämmer påståendet då?' }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak8-pythagoras', spar:1, uppgift:Y.hypotenusa },
    { del:'matematik-ak8-volym-prisma-cylinder', spar:1, uppgift:V.prismaBV },
    { del:'matematik-ak8-kongruens-konstruktion', spar:1, uppgift:KO.vilken },
    { del:'matematik-ak8-pythagoras', spar:2, uppgift:Y.katet },
    { del:'matematik-ak8-volym-prisma-cylinder', spar:2, uppgift:V.cylinderD },
    { del:'matematik-ak8-kongruens-konstruktion', spar:2, uppgift:KO.vinkel },
    { del:'matematik-ak8-pythagoras', spar:3, uppgift:Y.arRatvinklig },
    { del:'matematik-ak8-volym-prisma-cylinder', spar:3, uppgift:V.dubbla }
  ],
  delar:{
    'matematik-ak8-pythagoras':{
      titel:'Pythagoras sats',
      forklaring:[
        'En [[rätvinklig triangel]] har en vinkel som är 90°. De två sidorna vid den räta vinkeln heter [[kateter]]. Den längsta sidan, mittemot den räta vinkeln, heter [[hypotenusa]].',
        '[[Pythagoras sats]] säger att a² + b² = c², där a och b är kateterna och c är hypotenusan. Med satsen kan du räkna ut den tredje sidan när du vet två.',
        'Söker du hypotenusan lägger du ihop: c² = a² + b². Söker du en katet drar du bort: b² = c² − a². Sista steget är att ta [[kvadratroten]].',
        'Satsen fungerar också baklänges: om a² + b² = c² för en triangels sidor, då är triangeln rätvinklig.'
      ],
      exempel:{ titel:'Exempel: kateterna är 6 cm och 8 cm', steg:['c² = 6² + 8²','c² = 36 + 64 = 100','c = √100 = 10, eftersom 10 · 10 = 100.','Hypotenusan är 10 cm.'] },
      ord:{
        'rätvinklig triangel':'En triangel med en rät vinkel, alltså 90°.',
        'kateter':'De två sidorna som bildar den räta vinkeln.',
        'hypotenusa':'Den längsta sidan i en rätvinklig triangel. Den ligger mittemot den räta vinkeln.',
        'pythagoras sats':'Regeln a² + b² = c² för rätvinkliga trianglar.',
        'kvadratroten':'Talet som gånger sig självt blir det tal du har. √25 = 5, eftersom 5 · 5 = 25.'
      },
      antal:8,
      spar:{
        1:[Y.vilkenHyp, Y.kvadratSumma, Y.hypotenusa, Y.roten],
        2:[Y.katet, Y.avrunda, Y.stegen, Y.genvag],
        3:[Y.arRatvinklig, Y.lada, Y.hittaFelet, Y.avstand]
      },
      skriv:{
        uppgift:'Är en triangel med sidorna 7 cm, 8 cm och 11 cm rätvinklig? Förklara hur du tar reda på det och vad svaret blir.',
        checklista:['Har du skrivit vilken sida som skulle vara hypotenusan?','Har du räknat a² + b² och c²?','Har du jämfört och skrivit ett tydligt svar?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Om triangeln är rätvinklig måste den längsta sidan vara …”',
        modell:{
          1:'Den längsta sidan är 11 cm. Den skulle vara hypotenusan. 7 · 7 + 8 · 8 = 49 + 64 = 113. 11 · 11 = 121. 113 är inte lika med 121. Triangeln är inte rätvinklig.',
          2:'Om triangeln är rätvinklig måste den längsta sidan, 11 cm, vara hypotenusan. Då ska 7² + 8² vara lika med 11². 7² + 8² = 49 + 64 = 113, men 11² = 121. Eftersom 113 inte är lika med 121 gäller inte Pythagoras sats, så triangeln är inte rätvinklig.',
          3:'Pythagoras sats gäller åt båda hållen: en triangel är rätvinklig precis när de två kortaste sidorna i kvadrat blir lika mycket som den längsta i kvadrat. Här är 7² + 8² = 113 och 11² = 121. Summan är mindre än 121, så triangeln är inte rätvinklig. Den största vinkeln är faktiskt större än 90°, alltså trubbig, eftersom den längsta sidan är för lång för att vinkeln ska vara rät.'
        }
      }
    },
    'matematik-ak8-volym-prisma-cylinder':{
      titel:'Volym av prisma och cylinder',
      forklaring:[
        'Ett [[prisma]] och en [[cylinder]] har en [[basyta]] i botten som är likadan i andra änden. De kan ses som lika stora lager staplade på varandra.',
        'Därför är [[volymen]] basytans area gånger [[höjden]]: V = B · h. För ett liggande prisma, som ett tält, är h prismats längd.',
        'För en cylinder är basytan en cirkel: B = π · r · r. Då blir V = π · r · r · h. Använd π ≈ 3,14.',
        '1 cm³ är 1 ml, och 1 dm³ är 1 [[liter]]. 1 liter är 1 000 cm³.'
      ],
      exempel:{ titel:'Exempel: en cylinder med radien 2 cm och höjden 10 cm', steg:['Basytan är en cirkel: B = 3,14 · 2 · 2 = 12,56 cm².','Volymen: V = B · h = 12,56 · 10 = 125,6 cm³.','125,6 cm³ är 125,6 ml, alltså ungefär 1,3 dl.'] },
      ord:{
        'prisma':'En kropp med två likadana, parallella basytor och raka sidor emellan, till exempel ett rätblock.',
        'cylinder':'En kropp med en cirkel som basyta, som en burk.',
        'basyta':'Ytan i botten, som är likadan i andra änden.',
        'volymen':'Hur mycket något rymmer, till exempel i cm³ eller liter.',
        'höjden':'Avståndet mellan de två basytorna.',
        'liter':'En enhet för volym. 1 liter = 1 dm³ = 1 000 cm³.'
      },
      antal:8,
      spar:{
        1:[V.prismaBV, V.ratblock, V.cylinderR, V.akvarium],
        2:[V.triangelPrisma, V.cylinderD, V.tunna, V.vilkenBurk],
        3:[V.hojd, V.dubbla, V.hus, V.glas]
      }
    },
    'matematik-ak8-kongruens-konstruktion':{
      titel:'Kongruens och konstruktion',
      forklaring:[
        'Två figurer är [[kongruenta]] om de har samma form och samma storlek. Man får vrida och vända den ena så att den precis täcker den andra.',
        'I kongruenta figurer är [[motsvarande sidor]] lika långa och motsvarande vinklar lika stora.',
        'Att [[konstruera]] är att rita noggrant med linjal, passare och gradskiva. Passarens båge visar alla punkter som ligger lika långt från spetsen.',
        'Tre sidor räcker för att bestämma en triangel, om de två kortaste tillsammans är längre än den längsta. Tre vinklar räcker inte: de ger samma form, men storleken kan vara olika.'
      ],
      exempel:{ titel:'Exempel: konstruera en triangel med sidorna 10 cm, 9 cm och 4 cm', steg:['Kontrollera att det går: 9 + 4 = 13, och det är mer än 10.','Rita sidan AB, 10 cm, med linjal.','Öppna passaren 9 cm. Sätt spetsen i A och rita en båge.','Öppna passaren 4 cm. Sätt spetsen i B och rita en båge som korsar den första.','Dra linjer från A och B till korsningen. Alla som gör likadant får en kongruent triangel.'] },
      ord:{
        'kongruenta':'Med samma form och samma storlek.',
        'motsvarande sidor':'Sidor som sitter på samma plats i två figurer.',
        'konstruera':'Rita noggrant med passare, linjal och gradskiva.'
      },
      antal:8,
      spar:{
        1:[KO.vilken, KO.motsvarande, KO.nastaSteg, KO.lika],
        2:[KO.garDet, KO.vinkel, KO.omkrets, KO.racker],
        3:[KO.tredjeSidan, KO.hurManga, KO.ekvation, KO.felsok]
      }
    }
  }
});

})();
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* === OMRÅDE: sannolikhet-och-statistik (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali'];
const st = (n, en, fler) => `${numSp(n)} ${n === 1 ? en : fler}`;
const fakultet = n => n <= 1 ? 1 : n * fakultet(n - 1);
const kedja = (n, k) => Array.from({ length:k }, (_, i) => n - i);
const ORDTAL = ['noll','en','två','tre','fyra','fem','sex','sju','åtta','nio','tio'];

/* Stapeldiagram. ticks: talen på y-axeln, med lika långt mellan (de behöver inte ha lika stora steg).
   staplar: [[namn, värde]], där värdet finns bland ticks eller mellan två ticks med lika steg. */
function stapelFig({ rubrik, staplar, ticks, aria }){
  const L = 52, R = 290, T = rubrik ? 34 : 14, B = 178, n = ticks.length - 1;
  const Y = v => { for (let i = 0; i < n; i++) if (v >= ticks[i] - 1e-9 && v <= ticks[i + 1] + 1e-9) return B - (B - T) * (i + (v - ticks[i]) / (ticks[i + 1] - ticks[i])) / n; return B; };
  let t = rubrik ? `<text x="${(L + R) / 2}" y="18" text-anchor="middle" style="font-weight:600">${rubrik}</text>` : '';
  ticks.forEach(v => { t += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-width="1" opacity=".8"/><text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${numSp(v)}</text>`; });
  const w = 56, gap = (R - L - staplar.length * w) / (staplar.length + 1);
  staplar.forEach(([namn, v], i) => {
    const x = L + gap + i * (w + gap);
    t += `<rect x="${x}" y="${Y(v)}" width="${w}" height="${B - Y(v)}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>`;
    t += `<text x="${x + w / 2}" y="${B + 20}" text-anchor="middle">${namn}</text>`;
  });
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="${T - 6}" stroke="currentColor" stroke-width="2"/>`;
  return `<svg viewBox="0 0 300 205" role="img" aria-label="${aria}">${t}</svg>`;
}

/* Linjediagram över år. Y-axeln börjar på 0. */
function linjeFig({ ar, varden, rubrik, aria }){
  const L = 40, R = 290, T = 34, B = 180, ymax = Math.ceil(Math.max(...varden) / 10) * 10 + 10;
  const X = i => L + (R - L) * i / (ar.length - 1), Y = v => B - (B - T) * v / ymax;
  let t = `<text x="${(L + R) / 2}" y="18" text-anchor="middle" style="font-weight:600">${rubrik}</text>`;
  for (let v = 0; v <= ymax; v += 10) t += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-width="1" opacity=".8"/><text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  ar.forEach((a, i) => { if (i % 2 === 0) t += `<text x="${X(i)}" y="${B + 18}" text-anchor="middle" style="font-size:12px">${a}</text>`; t += `<line x1="${X(i)}" y1="${B}" x2="${X(i)}" y2="${B + 5}" stroke="currentColor" stroke-width="1.5"/>`; });
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="${T - 6}" stroke="currentColor" stroke-width="2"/>`;
  t += `<polyline points="${varden.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  varden.forEach((v, i) => { t += `<circle cx="${X(i)}" cy="${Y(v)}" r="4" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return `<svg viewBox="0 0 308 205" role="img" aria-label="${aria}">${t}</svg>`;
}

/* En liten och en stor biljett. Den stora är k gånger så bred och k gånger så hög. */
function bildFig(k, a, b){
  const w = 34, h = 22, bx = 150;
  const bilj = (x, y, s) => `<rect x="${x}" y="${y}" width="${w * s}" height="${h * s}" rx="${3 * s}" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><line x1="${x + w * s * .7}" y1="${y + 3}" x2="${x + w * s * .7}" y2="${y + h * s - 3}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  const yb = 150;
  return `<svg viewBox="0 0 300 190" role="img" aria-label="Två bilder av en biljett. Den vänstra visar ${numSp(a)} biljetter. Den högra visar ${numSp(b)} biljetter och är ${k} gånger så bred och ${k} gånger så hög som den vänstra.">${bilj(40, yb - h, 1)}${bilj(bx, yb - h * k, k)}<text x="${40 + w / 2}" y="${yb + 22}" text-anchor="middle">${numSp(a)} st</text><text x="${bx + w * k / 2}" y="${yb + 22}" text-anchor="middle">${numSp(b)} st</text></svg>`;
}

/* ---------- Del 1: Diagram som vilseleder (matematik-ak8-diagram-som-vilseleder) ---------- */
const STAPEL = [
  { rub:'Lånade böcker', a:'Mars', b:'April', fler:'fler böcker lånades i april än i mars', sak:'lånade böcker i skolbiblioteket', ent:['bok','böcker'], lo:300, hi:600 },
  { rub:'Sålda glassar', a:'Juni', b:'Juli', fler:'fler glassar såldes i juli än i juni', sak:'sålda glassar i kiosken vid badet', ent:['glass','glassar'], lo:200, hi:500 },
  { rub:'Besökare på simhallen', a:'Vecka 1', b:'Vecka 2', fler:'fler besökare kom vecka 2 än vecka 1', sak:'besökare på simhallen', ent:['besökare','besökare'], lo:400, hi:900 },
  { rub:'Portioner i matsalen', a:'Måndag', b:'Tisdag', fler:'fler portioner serverades på tisdagen än på måndagen', sak:'serverade portioner i matsalen', ent:['portion','portioner'], lo:300, hi:500 }
];
const stapelAria = (c, s, top, a, b) => `Ett stapeldiagram: ${c.sak}. Y-axeln börjar på ${numSp(s)} och slutar på ${numSp(top)}. ${c.a}: ${numSp(a)}. ${c.b}: ${numSp(b)}.`;
const AKTIV = [['går till skolan','gå'],['cyklar till skolan','cykla'],['äter frukost i skolan','äta frukost i skolan'],['är med i en idrottsförening','vara med i en idrottsförening']];

const KNEP = {
  Y:'Y-axeln börjar inte på 0',
  B:'Bilden växer både på bredden och på höjden',
  A:'Diagrammet visar antal, men andel vore rättvisare',
  T:'Bara en utvald tidsperiod visas'
};
const KNEP_FALL = {
  Y(){ const c = pick(STAPEL), u = pick([5, 10]), s = 50 * rnd(Math.ceil(c.lo / 50), Math.floor(c.hi / 50)), i = rnd(1, 2), g = pick([2, 3]);
    return [`Ett stapeldiagram visar ${c.sak}: ${numSp(s + u * i)} och ${numSp(s + u * i * g)}. Den högra stapeln ser ${g} gånger så hög ut som den vänstra.`, `Y-axeln börjar på ${numSp(s)}. Skillnaden är bara ${u * i * (g - 1)}, men staplarna ser väldigt olika ut.`]; },
  B(){ const n = 10 * rnd(8, 30), k = pick([2, 3]), ord = k === 2 ? 'dubbelt' : 'tre gånger';
    return [`Antalet sålda biljetter till skolans konsert ${k === 2 ? 'fördubblades' : 'tredubblades'}, från ${n} till ${k * n}. I diagrammet är den nya biljetten ritad ${ord} så bred och ${ord} så hög som den gamla.`, `Bilden ska visa ${k} gånger så mycket, men ytan blir ${k} · ${k} = ${k * k} gånger så stor.`]; },
  A(){ let TA, TB, pA, pB; do { TA = 100 * rnd(4, 8); TB = 100 * rnd(2, 4); pA = 5 * rnd(2, 8); pB = 5 * rnd(3, 12); } while (pB <= pA || TA * pA <= TB * pB);
    const [akt] = pick(AKTIV);
    return [`Ett stapeldiagram visar hur många elever som ${akt} på två skolor. Skola A: ${TA * pA / 100} elever. Skola B: ${TB * pB / 100} elever. Rubriken säger: ”Skola A är bäst.” Skola A har ${TA} elever och skola B har ${TB}.`, `Skola A är större. Räknat i andel är det ${pA} % på skola A och ${pB} % på skola B.`]; },
  T(){ const v0 = rnd(48, 56), vm = rnd(30, 36), v2 = vm + rnd(6, 10);
    return [`En reklam för badet visar ett diagram med besökarna 2023–2025: de ökade från ${vm} 000 till ${v2} 000. År 2015 hade badet ${v0} 000 besökare.`, `Över hela tiden har besöken minskat från ${v0} 000 till ${v2} 000. Reklamen visar bara de år som passar.`]; }
};

const D = {
  /* Spår 1 */
  lasAvSkillnad(){ const c = pick(STAPEL), u = pick([5, 10]), s = 50 * rnd(Math.ceil(c.lo / 50), Math.floor(c.hi / 50)), i = rnd(1, 2), j = rnd(i + 2, 5), a = s + u * i, b = s + u * j, ans = b - a;
    const ticks = Array.from({ length:6 }, (_, k) => s + u * k);
    return numQ({ prompt:`Diagrammet visar ${c.sak}. Hur många ${c.fler}?`, answer:ans,
      figure:stapelFig({ rubrik:c.rub, staplar:[[c.a, a], [c.b, b]], ticks, aria:stapelAria(c, s, s + 5 * u, a, b) }),
      hints:['Läs av talet vid toppen av varje stapel. Var börjar y-axeln?', `${c.a}: ${numSp(a)}. ${c.b}: ${numSp(b)}. Räkna skillnaden.`],
      solution:`${c.a}: ${numSp(a)}, ${c.b}: ${numSp(b)}. ${numSp(b)} − ${numSp(a)} = ${ans}. Stapeln för ${c.b.toLowerCase()} ser ${fmt(j / i)} gånger så hög ut, eftersom y-axeln börjar på ${numSp(s)} och inte på 0.`,
      wrongs:[[j / i, `Det är hur många gånger högre stapeln ser ut. Vilka tal står vid staplarnas toppar?`], [b, `Det är värdet för ${c.b.toLowerCase()}. Hur många fler är det än för ${c.a.toLowerCase()}?`]] }); },
  andelProcent(){ const T = 100 * rnd(2, 6), p = 5 * rnd(2, 12), k = T * p / 100, [akt] = pick(AKTIV);
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Skolan har ${T} elever. ${k} av dem ${akt}. Hur stor andel av eleverna är det, i procent?`, answer:p,
      hints:['Andel är hur stor del av alla. Vilket tal ska delas med vilket?', `Räkna ${k} : ${T} och skriv svaret i procent.`],
      solution:`${k} : ${T} = ${fmt(p / 100)} = ${p} %.`,
      wrongs:[[k, `${k} är antalet elever. Hur stor del av alla ${T} är det?`], [p / 100, `${fmt(p / 100)} är rätt andel som decimaltal. Hur skriver du det i procent?`]] }); },
  vilketKnep(){ const typ = pick(Object.keys(KNEP)), [text, forkl] = KNEP_FALL[typ](), andra = shuffle(Object.keys(KNEP).filter(k => k !== typ)).slice(0, 2);
    return choiceQ({ instr:'Välj det knep som gör diagrammet vilseledande.', prompt:text, options:[KNEP[typ], ...andra.map(k => KNEP[k])], answer:KNEP[typ],
      hints:['Gå igenom granskningslistan: Var börjar y-axeln? Antal eller andel? Vilken tidsperiod visas?', 'Vad i beskrivningen gör att det ser större, mindre eller bättre ut än det är?'],
      solution:`${KNEP[typ]}. ${forkl}`,
      diagnose: () => 'Inte riktigt. Läs beskrivningen igen. Vad är det som ger fel intryck?' }); },
  bildYta(){ const k = pick([2, 3]), a = 10 * rnd(8, 30), b = k * a, ord = k === 2 ? 'dubbelt' : 'tre gånger';
    return numQ({ prompt:`Förra året såldes ${a} biljetter till skolans konsert. I år såldes ${b}. I diagrammet ritas årets biljett ${ord} så bred och ${ord} så hög. Hur många gånger större blir ytan på årets bild?`, answer:k * k,
      figure:bildFig(k, a, b),
      hints:['Tänk dig att du lägger små biljetter i den stora. Hur många får plats på bredden, och hur många rader blir det?', `${k} på bredden och ${k} rader: ${k} · ${k}.`],
      solution:`Bilden är ${k} gånger så bred och ${k} gånger så hög, så ytan blir ${k} · ${k} = ${k * k} gånger så stor. Antalet biljetter är bara ${b} : ${a} = ${k} gånger så stort. Bilden överdriver.`,
      wrongs:[[k, `Antalet är ${k} gånger så stort. Men bilden växer både på bredden och på höjden. Hur många små biljetter ryms i den stora?`], [2 * k, `Du lade ihop ${k} + ${k}. Ytan räknas som bredd gånger höjd. Vad blir ${k} · ${k}?`]] }); },

  /* Spår 2 */
  procentVerklig(){ let a, p; do { a = pick([200, 250, 300, 400, 500]); p = pick([2, 4, 5, 10]); } while ((a * p) % 500);
    const c = pick(STAPEL), d = a * p / 100, b = a + d, m = pick([1, 2]), s = a - m * d, ticks = Array.from({ length:m + 3 }, (_, k) => s + d * k), syns = Math.round(((m + 1) / m - 1) * 100);
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Diagrammet visar ${c.sak}. Stapeln för ${c.b.toLowerCase()} ser ${m === 1 ? 'dubbelt' : 'en och en halv gång'} så hög ut. Med hur många procent ökade antalet egentligen?`, answer:p,
      figure:stapelFig({ rubrik:c.rub, staplar:[[c.a, a], [c.b, b]], ticks, aria:stapelAria(c, s, ticks[ticks.length - 1], a, b) }),
      hints:['Läs av staplarna. Hur stor är ökningen, och vilket värde jämför du med?', `Ökningen är ${numSp(b)} − ${numSp(a)} = ${d}. Räkna ${d} : ${numSp(a)} och skriv svaret i procent.`],
      solution:`${numSp(b)} − ${numSp(a)} = ${d}. ${d} : ${numSp(a)} = ${fmt(p / 100)} = ${p} %. Det ser ut som ${syns} % eftersom y-axeln börjar på ${numSp(s)}.`,
      wrongs:[[syns, `Så mycket ser ökningen ut att vara. Var börjar y-axeln? Vad blir ökningen med de verkliga talen?`], [d, `${d} är ökningen i antal. Hur många procent av ${numSp(a)} är det?`]] }); },
  andelJamfor(){ const mal = pick(['A', 'B', 'lika']); let TA, TB, pA, pB, kA, kB;
    do { TA = 100 * rnd(2, 8); TB = 100 * rnd(2, 8); pA = 5 * rnd(2, 12); pB = mal === 'lika' ? pA : 5 * rnd(2, 12); kA = TA * pA / 100; kB = TB * pB / 100; }
    while (TA === TB || kA === kB || (mal === 'A' && !(pA > pB && kA < kB)) || (mal === 'B' && !(pB > pA && kB < kA)));
    const [akt] = pick(AKTIV), ans = mal === 'lika' ? 'Lika stor andel' : `Skola ${mal}`, top = 20 * Math.ceil(Math.max(kA, kB) / 20 + 1);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Diagrammet visar hur många elever som ${akt}. Skola A har ${TA} elever och skola B har ${TB} elever. Vilken skola har störst andel elever som ${akt}?`,
      options:['Skola A', 'Skola B', 'Lika stor andel'], answer:ans,
      figure:stapelFig({ rubrik:`Elever som ${akt}`, staplar:[['Skola A', kA], ['Skola B', kB]], ticks:Array.from({ length:6 }, (_, k) => top / 5 * k), aria:`Ett stapeldiagram över elever som ${akt}. Y-axeln börjar på 0. Skola A: ${kA}. Skola B: ${kB}.` }),
      hints:['Stapeln visar antal. Andel är hur stor del av alla elever på skolan. Hur räknar du ut den?', `Skola A: ${kA} : ${TA}. Skola B: ${kB} : ${TB}. Jämför.`],
      solution:`Skola A: ${kA} : ${TA} = ${fmt(pA / 100)} = ${pA} %. Skola B: ${kB} : ${TB} = ${fmt(pB / 100)} = ${pB} %. ${mal === 'lika' ? 'Andelen är lika stor, fast antalet är olika.' : `Skola ${mal} har störst andel, fast den har färre elever som ${akt}.`}`,
      diagnose: () => 'Inte riktigt. Den högsta stapeln visar flest elever, inte störst andel. Hur stor del av skolans elever är det?' }); },
  periodProcent(){ const { ar, varden, v0, vN, p, rek } = badData(true);
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Badets reklam säger: ”Besöken har ökat med ungefär ${rek} % på två år.” Med hur många procent minskade besöken från ${ar[0]} till ${ar[ar.length - 1]}?`, answer:p,
      figure:linjeFig({ ar, varden, rubrik:'Besökare på badet (tusental)', aria:badAria(ar, varden) }),
      hints:['Läs av första och sista året. Vilket värde är det gamla värdet?', `Minskningen är ${v0} − ${vN} = ${v0 - vN} tusen. Räkna ${v0 - vN} : ${v0}.`],
      solution:`${ar[0]}: ${v0} 000. ${ar[ar.length - 1]}: ${vN} 000. ${v0 - vN} : ${v0} = ${fmt(p / 100)} = ${p} %. Besöken minskade med ${p} %. Reklamen väljer bara de två sista åren.`,
      wrongs:[[rek, 'Det är reklamens siffra för de två sista åren. Vilka år frågar uppgiften om?'], [v0 - vN, `${v0 - vN} är minskningen i tusental. Hur många procent av ${v0} är det?`]] }); },
  stegOlika(){ const [ticks, i, j] = pick(STEGPAR), c = pick(FORENING), a = ticks[i], b = ticks[j];
    const syns = Number.isInteger(j / i) ? `${j / i}` : `ungefär ${fmt(Math.round(j / i * 10) / 10)}`;
    return numQ({ prompt:`Diagrammet visar antalet medlemmar i två föreningar. Titta noga på y-axeln. Hur många gånger fler medlemmar har ${c[1][1]} än ${c[0][1]}?`, answer:b / a,
      figure:stapelFig({ rubrik:'Medlemmar', staplar:[[c[0][0], a], [c[1][0], b]], ticks, aria:`Ett stapeldiagram över medlemmar. Y-axeln har talen ${andList(ticks.map(numSp))} med lika långt mellan. ${c[0][0]}: ${a}. ${c[1][0]}: ${b}.` }),
      hints:['Är stegen mellan talen på y-axeln lika stora?', `${cap(c[0][1])} har ${a} och ${c[1][1]} har ${b}. Räkna ${b} : ${a}.`],
      solution:`${b} : ${a} = ${b / a}. Stapeln för ${c[1][1]} ser bara ${syns} gånger så hög ut, eftersom stegen på y-axeln är olika stora.`,
      wrongs:[[j / i, 'Så många gånger högre ser stapeln ut. Är stegen på y-axeln lika stora? Vad säger talen?'], [b - a, `${b - a} är skillnaden. Hur många gånger fler är det?`]] }); },

  /* Spår 3 */
  axelStart(){ const u = pick([5, 10]), s = 50 * rnd(4, 12), r = rnd(1, 3), g = pick([2, 3, 4]), a = s + u * r, b = s + g * u * r, c = pick(STAPEL);
    return numQ({ prompt:`Ett diagram ska visa ${c.sak}: ${numSp(a)} och ${numSp(b)}. Var ska y-axeln börja för att den högra stapeln ska se exakt ${g} gånger så hög ut som den vänstra?`, answer:s,
      hints:['Stapelns höjd i bilden är värdet minus talet där y-axeln börjar. Vad ska gälla för de två höjderna?', `Skillnaden ${numSp(b)} − ${numSp(a)} = ${b - a} ska vara ${g - 1} gånger så stor som den vänstra stapelns höjd. Hur hög ska den vänstra stapeln vara?`],
      solution:`Den högra stapeln ska vara ${g} gånger så hög, så skillnaden ${b - a} är ${g - 1} gånger den vänstra stapelns höjd. Höjden blir ${b - a} : ${g - 1} = ${u * r}. Y-axeln ska börja på ${numSp(a)} − ${u * r} = ${numSp(s)}. Kontroll: ${numSp(b)} − ${numSp(s)} = ${g * u * r}, och det är ${g} · ${u * r}.`,
      wrongs:[[0, 'Om y-axeln börjar på 0 ser staplarna nästan lika höga ut. Var måste den börja för att skillnaden ska se stor ut?'], [a - (b - a), `Pröva: om axeln börjar där är den högra stapeln ${2 * (b - a)} hög och den vänstra ${b - a}. Är det ${g} gånger så högt?`]] }); },
  andelLika(){ let TA, TB, p; do { TA = 100 * rnd(3, 8); TB = 100 * rnd(2, 7); p = 5 * rnd(2, 12); } while (TA === TB);
    const [akt, inf] = pick(AKTIV), kA = TA * p / 100, ans = TB * p / 100;
    return numQ({ prompt:`På skola A är det ${kA} av ${TA} elever som ${akt}. Skola B har ${TB} elever. Hur många elever på skola B måste ${inf} för att andelen ska bli lika stor som på skola A?`, answer:ans,
      hints:['Räkna först ut andelen på skola A. Hur mycket är samma andel av skola B?', `${kA} : ${TA} = ${fmt(p / 100)} = ${p} %. Hur många är ${p} % av ${TB}?`],
      solution:`Andelen på skola A: ${kA} : ${TA} = ${fmt(p / 100)} = ${p} %. ${p} % av ${TB} = ${fmt(p / 100)} · ${TB} = ${ans} elever.`,
      wrongs:[[kA, 'Då är antalet lika, men skolorna är olika stora. Blir andelen lika då?'], [p, `${p} % är andelen. Hur många elever är det på skola B?`]] }); },
  periodVal(){ const { ar, varden, iMin } = badData(false), forst = ar[0];
    return numQ({ instr:'Skriv årtalet.', prompt:`Badet vill visa en så stor ökning som möjligt fram till ${ar[ar.length - 1]} i sin reklam. Från vilket år ska reklamen börja räkna för att ökningen i procent ska bli störst?`, answer:ar[iMin],
      figure:linjeFig({ ar, varden, rubrik:'Besökare på badet (tusental)', aria:badAria(ar, varden) }),
      hints:['Ökningen i procent blir störst om startvärdet är så litet som möjligt. Var är kurvan lägst?', 'Leta upp den lägsta punkten före det sista året.'],
      solution:`Lägst var det ${ar[iMin]}, med ${varden[iMin]} 000 besökare. Från det året blir ökningen till ${varden[varden.length - 1]} 000 störst i procent. Det är ett exempel på en utvald tidsperiod: hela perioden visar något annat.`,
      wrongs:[[forst, `Från ${forst} har besöken ${varden[varden.length - 1] < varden[0] ? 'minskat' : 'ökat lite'}. Var är kurvan som lägst?`]] }); },
  bildYtaVolym(){ const typ = rnd(0, 2);
    if (typ === 0) { const k = pick([3, 4, 5]);
      return numQ({ prompt:`Ett diagram ska visa att antalet har blivit ${k} gånger så stort. Någon ritar den nya bilden ${k} gånger så bred och ${k} gånger så hög. Hur många gånger större blir ytan?`, answer:k * k,
        hints:['Ytan räknas som bredd gånger höjd. Vad händer när båda växer?', `${k} gånger bredden och ${k} gånger höjden: ${k} · ${k}.`],
        solution:`Ytan blir ${k} · ${k} = ${k * k} gånger så stor, fast antalet bara är ${k} gånger så stort. En ärlig bild växer bara åt ett håll, som en stapel.`,
        wrongs:[[k, 'Antalet är så många gånger större. Men bilden växer åt två håll. Vad blir bredd gånger höjd?']] }); }
    if (typ === 1) { const k = pick([2, 3]);
      return numQ({ prompt:`Ett diagram visar en burk ritad i 3D. Antalet har blivit ${k} gånger så stort, och den nya burken är ${k} gånger så bred, ${k} gånger så hög och ${k} gånger så djup. Hur många gånger större ser volymen ut?`, answer:k ** 3,
        hints:['Volymen räknas med tre mått. Vad händer när alla tre växer?', `${k} · ${k} · ${k}.`],
        solution:`Volymen blir ${k} · ${k} · ${k} = ${k ** 3} gånger så stor, fast antalet bara är ${k} gånger så stort. Bilden överdriver mycket.`,
        wrongs:[[k, 'Antalet är så många gånger större. Men burken växer åt tre håll. Vad blir det?'], [k * k, `Det är ytan. Burken växer också på djupet. Vad blir ${k} · ${k} · ${k}?`]] }); }
    const k = pick([2, 3, 4, 5]), n = k * k;
    return numQ({ prompt:`I ett diagram ska ytan på en bild visa antalet ärligt. Antalet har blivit ${n} gånger så stort. Bilden ska vara lika många gånger bredare som högre. Hur många gånger så bred ska den nya bilden vara?`, answer:k,
      hints:['Ytan ska bli exakt så många gånger större som antalet. Ytan är bredd gånger höjd.', `Vilket tal gånger sig självt blir ${n}?`],
      solution:`${k} · ${k} = ${n}. Bilden ska vara ${k} gånger så bred och ${k} gånger så hög. Då blir ytan ${n} gånger så stor.`,
      wrongs:[[n, `Om bilden blir ${n} gånger så bred och ${n} gånger så hög, hur många gånger större blir ytan då?`], [n / 2, `Bredd gånger höjd ska bli ${n}. Vad blir ${fmt(n / 2)} · ${fmt(n / 2)}?`]] }); }
};

/* Två föreningar. Ticks med olika stora steg, och par (i, j) där kvoten är ett heltal som inte är j : i. */
const FORENING = [[['Schack','schackklubben'], ['Fotboll','fotbollsklubben']], [['Teater','teatergruppen'], ['Simning','simklubben']], [['Kör','kören'], ['Innebandy','innebandyklubben']], [['Robotar','robotklubben'], ['Friidrott','friidrottsklubben']]];
const STEGPAR = [];
for (const t of [[0,10,20,50,100],[0,5,10,20,50],[0,20,40,100,200],[0,25,50,100,200],[0,10,20,40,100],[0,10,30,60,120]])
  for (let i = 1; i < t.length; i++) for (let j = i + 1; j < t.length; j++) if (t[j] % t[i] === 0 && t[j] / t[i] !== j / i) STEGPAR.push([t, i, j]);

/* Besökare på badet 2015–2025, i tusental. Sjunker från början till slutet, men ökar de två sista åren från det lägsta värdet.
   Med medDropp = true ligger minimum två år före slutet. Annars på ett slumpat år. */
function badData(medDropp){
  const ar = Array.from({ length:11 }, (_, i) => 2015 + i);
  for (;;) {
    let v0, p; do { v0 = pick([40, 50, 60, 80]); p = pick([10, 20, 25]); } while ((v0 * p) % 100);
    const vN = v0 * (100 - p) / 100, iMin = medDropp ? 8 : rnd(2, 8), vm = vN - rnd(4, 9);
    if (vm < 10) continue;
    /* Mjuk kurva: från v0 mot vN med små svängningar, en dipp vid iMin */
    const varden = ar.map((_, i) => i === 0 ? v0 : i === 10 ? vN : i === iMin ? vm : Math.max(vm + 2, Math.round(v0 + (vN - v0) * i / 10 + rnd(-3, 3))));
    if (iMin === 8) varden[9] = Math.round((vm + vN) / 2);
    if (varden.filter(v => v === vm).length !== 1) continue;
    const rek = Math.round((vN - vm) / vm * 100);
    if (rek === p) continue;
    return { ar, varden, v0, vN, p, rek, iMin };
  }
}
const badAria = (ar, v) => `Ett linjediagram över besökare på badet i tusental, år ${ar[0]} till ${ar[ar.length - 1]}. Y-axeln börjar på 0. Värden: ${v.join(', ')}.`;

/* ---------- Del 2: Hur många kombinationer? (matematik-ak8-kombinationer) ---------- */
const FARGER = ['blå','grön','gul','röd','lila'];
/* Träddiagram där bara den första grenen är utritad till slut */
function tradFig(rot, forsta, andra){
  const a = forsta.length, H = Math.max(140, 34 * a + 20), ry = H / 2;
  let t = `<text x="8" y="${ry + 5}">${rot}</text>`;
  forsta.forEach((f, i) => {
    const y = 20 + i * (H - 40) / Math.max(1, a - 1);
    t += `<line x1="58" y1="${ry}" x2="112" y2="${y}" stroke="currentColor" stroke-width="2"/><text x="118" y="${y + 5}">${f}</text>`;
    if (i === 0) andra.forEach((g, j) => { const y2 = y - 12 + j * 22; t += `<line x1="160" y1="${y}" x2="200" y2="${y2 + 6}" stroke="currentColor" stroke-width="1.5"/><text x="206" y="${y2 + 11}" style="font-size:13px">${g}</text>`; });
    else t += `<line x1="160" y1="${y}" x2="190" y2="${y}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4"/><text x="198" y="${y + 5}">…</text>`;
  });
  return `<svg viewBox="0 0 300 ${H + 10}" role="img" aria-label="Ett träddiagram. ${rot} delar sig i ${andList(forsta)}. Från ${forsta[0]} går grenar till ${andList(andra)}. De andra grenarna är inte utritade.">${t}</svg>`;
}
const SIFFERFARG = [['vit siffra','svart siffra'],['vit siffra','svart siffra','gul siffra']];
const NAMN5 = ['Ali','Bea','Cleo','Dani','Eli','Filip','Greta','Hugo'];

const K = {
  /* Spår 1 */
  tvaVal(){ const a = rnd(3, 5), sf = pick(SIFFERFARG), b = sf.length, f = FARGER.slice(0, a), ans = a * b;
    return numQ({ prompt:`Ett skollag ska välja tröja. Tröjan finns i ${a} färger: ${andList(f)}. Siffran kan vara ${andList(sf.map(s => s.split(' ')[0])).replace(/ och /, ' eller ')}. Hur många olika tröjor finns det?`, answer:ans,
      figure:tradFig('Tröja', f, sf),
      hints:['Hur många tröjor finns det med färgen blå? Gäller det för varje färg?', `Varje färg kan ha ${b} sorters siffror. Räkna ${a} · ${b}.`],
      solution:`${a} färger och ${b} sorters siffror för varje färg: ${a} · ${b} = ${ans} tröjor.`,
      wrongs:[[a + b, `Du lade ihop. För varje färg finns ${b} sorters siffror. Hur många blir det för alla ${a} färger?`]] }); },
  koderMed(){ const n = rnd(3, 5), s = Array.from({ length:n }, (_, i) => i + 1), ans = n * n;
    return numQ({ prompt:`En kod har 2 siffror. Du får använda siffrorna ${andList(s)}. Samma siffra får komma två gånger, till exempel 11. Hur många koder finns det?`, answer:ans,
      hints:['Hur många koder börjar på 1? Skriv dem i ordning: 11, 12 …', `${n} koder börjar på 1, och lika många på varje annan siffra. Räkna ${n} · ${n}.`],
      solution:`Första siffran kan väljas på ${n} sätt och andra också på ${n} sätt: ${n} · ${n} = ${ans} koder.`,
      wrongs:[[n * (n - 1), 'Då har du tagit bort koder som 11 och 22. Får samma siffra komma två gånger här?'], [2 * n, `Du lade ihop. För varje första siffra finns ${n} andra siffror. Hur många blir det?`]] }); },
  koderUtan(){ const n = rnd(3, 6), s = Array.from({ length:n }, (_, i) => i + 1), ans = n * (n - 1);
    return numQ({ prompt:`En kod har 2 siffror. Du får använda siffrorna ${andList(s)}. Samma siffra får inte komma två gånger. Hur många koder finns det?`, answer:ans,
      hints:['Hur många val finns för den första siffran? Hur många finns kvar till den andra?', `Första siffran: ${n} val. Andra siffran: ${n - 1} val, eftersom en siffra redan är använd. Räkna ${n} · ${n - 1}.`],
      solution:`${n} val för den första siffran och ${n - 1} för den andra: ${n} · ${n - 1} = ${ans} koder.`,
      wrongs:[[n * n, `Då har du räknat med koder som 11 och 22. Får samma siffra komma två gånger?`]] }); },
  ko(){ const n = pick([3, 4, 5]), ans = fakultet(n), sak = pick(['kon', 'hyllan', 'bilden']);
    const prompt = sak === 'kon' ? `${andList(shuffle(NAMN5).slice(0, n))} ställer sig i kö till kaféet. På hur många olika sätt kan de stå i kön?`
      : sak === 'hyllan' ? `${n} olika böcker ska stå i en rad på en hylla. På hur många olika sätt kan de ställas?`
      : `${andList(shuffle(NAMN5).slice(0, n))} ställer sig på en rad för en klassbild. På hur många olika sätt kan de stå?`;
    return numQ({ prompt, answer:ans,
      hints:['Hur många val finns för den första platsen? Hur många är kvar till plats två?', `Först: ${n} val. Sedan ${kedja(n - 1, n - 2).join(', sedan ')} och sist 1. Räkna ${kedja(n, n).join(' · ')}.`],
      solution:`${kedja(n, n).join(' · ')} = ${ans} sätt.`,
      wrongs:[[n, `Det är antalet ${sak === 'hyllan' ? 'böcker' : 'personer'}. Hur många ordningar kan de stå i?`], [n * n, `${sak === 'hyllan' ? 'En bok' : 'En person'} kan bara stå på en plats. Blir det färre val för varje plats?`]] }); },

  /* Spår 2 */
  treSteg(){ const fall = pick([
      { t:(a, b, c) => `I skolans kafé väljer du ett bröd, ett pålägg och en dryck. Det finns ${a} sorters bröd, ${b} sorters pålägg och ${c} drycker. Hur många olika frukostar kan du välja?`, en:'frukostar' },
      { t:(a, b, c) => `Ett lag väljer dräkt: tröjan finns i ${a} färger, siffrorna i ${b} färger och shortsen i ${c} färger. Hur många olika dräkter blir det?`, en:'dräkter' },
      { t:(a, b, c) => `En pizzeria har ${a} sorters botten, ${b} sorters sås och ${c} sorters ost. Du väljer en av varje. Hur många olika pizzor kan du välja?`, en:'pizzor' }]);
    const a = rnd(2, 5), b = rnd(2, 4), c = rnd(2, 4), ans = a * b * c;
    return numQ({ prompt:fall.t(a, b, c), answer:ans,
      hints:['Multiplikationsprincipen: hur många val finns i varje steg?', `Räkna ${a} · ${b} · ${c}.`],
      solution:`${a} · ${b} · ${c} = ${ans} ${fall.en}.`,
      wrongs:[[a + b + c, 'Du lade ihop. Varje val kan kombineras med alla de andra. Vilket räknesätt ger det?'], [a * b, 'Du räknade två av stegen. Har du med det tredje?']] }); },
  kodLang(){ const n = pick([3, 4]), med = Math.random() < .5, ans = med ? 10 ** n : kedja(10, n).reduce((x, y) => x * y, 1);
    return numQ({ prompt:`En kod till ett skåp har ${n} siffror. Varje siffra kan vara 0–9. ${med ? 'Samma siffra får komma flera gånger.' : 'Alla siffrorna ska vara olika.'} Hur många koder finns det?`, answer:ans,
      hints:['Hur många val finns för varje siffra? Får en siffra användas igen?', med ? `10 val för varje siffra: ${Array(n).fill(10).join(' · ')}.` : `10 val för den första, 9 för den andra och så vidare: ${kedja(10, n).join(' · ')}.`],
      solution:med ? `${Array(n).fill(10).join(' · ')} = ${numSp(ans)} koder.` : `${kedja(10, n).join(' · ')} = ${numSp(ans)} koder.`,
      wrongs:med ? [[kedja(10, n).reduce((x, y) => x * y, 1), 'Då har du tagit bort koder där en siffra kommer igen. Får den det här?'], [10 * n, `Du räknade 10 · ${n}. Varje siffra har 10 val. Hur blir det med ${n} siffror?`]]
        : [[10 ** n, 'Då har du räknat med koder där samma siffra kommer igen. Hur många val finns kvar för den andra siffran?']] }); },
  vilkenUtrakning(){ const n = rnd(5, 8), typ = pick(['ordning', 'utan', 'med']), pers = NAMN5.slice(0, n);
    const opt = { ordning:`${n} · ${n - 1}`, utan:`${n} · ${n - 1} : 2`, med:`${n} · ${n}` };
    const text = { ordning:`${n} elever vill vara med i elevrådet. En ska bli ordförande och en sekreterare.`,
      utan:`${n} elever vill vara med i elevrådet. Två ska väljas, utan olika uppdrag.`,
      med:`En kod har 2 siffror. Du får använda siffrorna 1–${n}, och samma siffra får komma två gånger.` }[typ];
    const fraga = typ === 'med' ? 'Vilken uträkning ger antalet koder?' : 'Vilken uträkning ger antalet sätt att välja?';
    const why = { ordning:`Ordningen spelar roll: ${pers[0]} som ordförande och ${pers[1]} som sekreterare är inte samma sak som tvärtom. Ingen kan få båda uppdragen. Därför ${n} · ${n - 1} = ${n * (n - 1)}.`,
      utan:`Ordningen spelar ingen roll: ${pers[0]} och ${pers[1]} är samma par som ${pers[1]} och ${pers[0]}. ${n} · ${n - 1} räknar varje par två gånger, så du delar med 2: ${n * (n - 1) / 2}.`,
      med:`Samma siffra får komma igen, så andra siffran har också ${n} val: ${n} · ${n} = ${n * n}.` }[typ];
    return choiceQ({ instr:'Välj den uträkning som passar.', prompt:`${text} ${fraga}`, options:[opt.ordning, opt.utan, opt.med], answer:opt[typ],
      hints:['Ställ två frågor: Får samma komma igen? Spelar ordningen roll?', typ === 'med' ? 'Kan samma siffra väljas två gånger?' : `Är ${pers[0]} och ${pers[1]} samma val som ${pers[1]} och ${pers[0]}?`],
      solution:why,
      diagnose: () => 'Inte riktigt. Får samma väljas igen? Och blir det samma val om du byter plats på två?' }); },
  parUtanOrdning(){ const n = rnd(5, 9), ans = n * (n - 1) / 2, sak = pick(['ska ta hand om klassens växter en vecka', 'ska hämta frukten till klassen', 'ska vara värdar på skolans öppna hus']);
    return numQ({ prompt:`I en grupp finns ${n} elever. Två av dem ${sak}. Det spelar ingen roll vem som väljs först. Hur många olika par kan väljas?`, answer:ans,
      hints:[`Räkna först som om ordningen spelade roll: ${n} · ${n - 1}. Hur många gånger har du då räknat varje par?`, `Varje par är räknat två gånger, till exempel AB och BA. Dela ${n * (n - 1)} med 2.`],
      solution:`${n} · ${n - 1} = ${n * (n - 1)} om ordningen spelade roll. Varje par är då räknat två gånger. ${n * (n - 1)} : 2 = ${ans} par.`,
      wrongs:[[n * (n - 1), 'Då räknas samma par två gånger, till exempel AB och BA. Vad gör du då?'], [n * n, 'En elev kan inte bilda par med sig själv, och ordningen spelar ingen roll. Hur många val finns för den andra eleven?']] }); },

  /* Spår 3 */
  baklanges(){ const b = rnd(2, 4), a = rnd(4, 9), T = a * b, sf = ['vita','svarta','gula','röda'].slice(0, b);
    return numQ({ prompt:`En tröja kan ha siffror i ${b} färger: ${andList(sf)}. Hur många färger på tröjan behövs för att det ska bli ${T} olika tröjor?`, answer:a,
      hints:['Antalet tröjor = antalet tröjfärger · antalet sifferfärger. Vilket tal saknas?', `? · ${b} = ${T}. Räkna ${T} : ${b}.`],
      solution:`Tröjfärger · ${b} = ${T}. ${T} : ${b} = ${a} färger. Kontroll: ${a} · ${b} = ${T}.`,
      wrongs:[[T - b, `Antalet tröjor är färger gånger sifferfärger. Vilket räknesätt ger färgerna?`], [T * b, 'Du ska hitta ett tal som gånger antalet sifferfärger blir antalet tröjor. Vilket räknesätt ger det talet?']] }); },
  siffrorBehovs(){ const fall = pick([{ n:29, k:2, txt:'29 bokstäver (a–ö)' }, { n:29, k:3, txt:'29 bokstäver (a–ö)' }, { n:6, k:3, txt:'6 bokstäver (a–f)' }, { n:6, k:4, txt:'6 bokstäver (a–f)' }, { n:26, k:2, txt:'26 bokstäver (a–z)' }, { n:26, k:3, txt:'26 bokstäver (a–z)' }, { n:8, k:4, txt:'8 bokstäver (a–h)' }, { n:5, k:5, txt:'5 bokstäver (a–e)' }, { n:29, k:4, txt:'29 bokstäver (a–ö)' }]);
    const antal = fall.n ** fall.k; let s = 1; while (10 ** s <= antal) s++;
    return numQ({ prompt:`Kod A har ${fall.k} bokstäver. Varje bokstav kan vara en av ${fall.txt}, och samma bokstav får komma flera gånger. Hur många siffror behöver en sifferkod ha (siffrorna 0–9, samma får komma igen) för att få fler koder än kod A?`, answer:s,
      hints:[`Hur många koder har kod A? Räkna ${Array(fall.k).fill(fall.n).join(' · ')}.`, `Kod A har ${numSp(antal)} koder. En sifferkod med 3 siffror har 1 000 koder, med 4 siffror 10 000. Hur många siffror behövs?`],
      solution:`Kod A: ${Array(fall.k).fill(fall.n).join(' · ')} = ${numSp(antal)} koder. ${s - 1} siffror ger ${numSp(10 ** (s - 1))} koder, vilket är för lite. ${s} siffror ger ${numSp(10 ** s)} koder. Det behövs ${s} siffror.`,
      wrongs:[...(fall.k < s - 1 ? [[fall.k, 'Med lika många siffror som bokstäver blir det färre koder, eftersom det bara finns 10 siffror. Hur många koder har kod A?']] : []), [s - 1, `${s - 1} siffror ger ${numSp(10 ** (s - 1))} koder. Är det fler än kod A?`]] }); },
  grupper(){ const n = rnd(5, 8), ord = n * (n - 1) * (n - 2), ans = ord / 6;
    return numQ({ prompt:`${n} elever ska välja 3 som bildar en grupp. Ordningen i gruppen spelar ingen roll. Hur många olika grupper kan bildas?`, answer:ans,
      hints:[`Räkna först som om ordningen spelade roll: ${n} · ${n - 1} · ${n - 2}. Hur många gånger har du då räknat varje grupp?`, `Tre elever kan ordnas på 3 · 2 · 1 = 6 sätt. Dela ${ord} med 6.`],
      solution:`Med ordning: ${n} · ${n - 1} · ${n - 2} = ${ord}. Varje grupp på tre kan ordnas på 3 · 2 · 1 = 6 sätt, så den är räknad 6 gånger. ${ord} : 6 = ${ans} grupper.`,
      wrongs:[[ord, 'Då räknas samma grupp flera gånger, till exempel ABC och BAC. Hur många gånger?'], [ord / 3, 'Tre elever kan ordnas på fler än 3 sätt. Vad blir 3 · 2 · 1?'], [ord / 2, 'Tre elever kan ordnas på fler än 2 sätt. Vad blir 3 · 2 · 1?']] }); },
  turnering(){ const n = rnd(5, 12), M = n * (n - 1) / 2;
    if (Math.random() < .5) return numQ({ prompt:`I en turnering möter alla lag varandra en gång. Det är ${n} lag. Hur många matcher blir det?`, answer:M,
      hints:['Hur många matcher spelar varje lag? Räknas en match mellan A och B två gånger om du räknar så för alla lag?', `Varje lag möter ${n - 1} andra: ${n} · ${n - 1} = ${n * (n - 1)}. Varje match är då räknad två gånger.`],
      solution:`${n} · ${n - 1} = ${n * (n - 1)}. Matchen A mot B är samma som B mot A, så dela med 2: ${M} matcher.`,
      wrongs:[[n * (n - 1), 'Matchen mellan A och B är samma match som mellan B och A. Har du räknat den två gånger?'], [n * n, 'Ett lag möter inte sig självt. Hur många andra lag möter varje lag?']] });
    return numQ({ prompt:`I en turnering möter alla lag varandra en gång. Det blev ${M} matcher. Hur många lag var med?`, answer:n,
      hints:['Med n lag blir det n · (n − 1) : 2 matcher. Pröva med några tal.', `Matcherna gånger 2 blir ${2 * M}. Vilka två tal som följer på varandra har produkten ${2 * M}?`],
      solution:`${n} · ${n - 1} : 2 = ${n * (n - 1)} : 2 = ${M}. Det var ${n} lag.`,
      wrongs:[[n - 1, `Pröva: ${n - 1} · ${n - 2} : 2 = ${(n - 1) * (n - 2) / 2}. Blir det ${M}?`], [n + 1, `Pröva: ${n + 1} · ${n} : 2 = ${(n + 1) * n / 2}. Blir det ${M}?`]] }); }
};

/* ---------- Ny del: Gör en egen undersökning (matematik-ak8-egen-undersokning) ---------- */
const EPLATS = [
  { plats:'Biblioteket', best:'biblioteket', vem:'besökare', fraga:'Vilken ny aktivitet vill besökarna ha?', val:['spelkväll','skrivarkurs','filmvisning'] },
  { plats:'Simhallen', best:'simhallen', vem:'medlemmar', fraga:'Vilken öppettid passar medlemmarna bäst?', val:['morgon','eftermiddag','kväll'] },
  { plats:'Musikskolan', best:'musikskolan', vem:'elever', fraga:'Vilket instrument vill eleverna prova?', val:['trummor','piano','gitarr'] },
  { plats:'Fritidsgården', best:'fritidsgården', vem:'medlemmar', fraga:'Vad ska fritidsgården köpa in?', val:['brädspel','målarfärg','en högtalare'] }
];
const EU = {
  /* Spår 1 */
  begrepp(){ const p = pick(EPLATS), n = 10 * rnd(3,9), b = rnd(3,12), s = n - b, N = 100 * rnd(3,9), vad = pick(['populationen','urvalet','bortfallet']);
    const o = { populationen:`Alla ${N} ${p.vem}`, urvalet:`De ${n} som lottas fram`, bortfallet:`De ${b} som inte svarar` };
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${p.plats} har ${N} ${p.vem}. ${n} av dem lottas fram och får en enkät. ${s} svarar. Vad är ${vad}?`, options:[...Object.values(o), `De ${s} som svarar`], answer:o[vad],
      hints:['Vilka vill man veta något om? Vilka får frågan? Vilka hör man aldrig något från?', { populationen:'Populationen är hela gruppen som undersökningen handlar om.', urvalet:'Urvalet är den del av gruppen som väljs ut för att få frågan.', bortfallet:'Bortfallet är de som är utvalda men som man inte får något svar från.' }[vad]],
      solution:`${cap(vad)} är ${o[vad].charAt(0).toLowerCase() + o[vad].slice(1)}. ${vad === 'bortfallet' ? `${n} − ${s} = ${b}.` : ''}`.trim(),
      diagnose: () => 'Inte riktigt. Dela upp det i tre grupper: alla, de som får enkäten och de som svarar. Vilken grupp frågar uppgiften om?' }); },
  bortfallAntal(){ const p = pick(EPLATS), n = 5 * rnd(6,30), b = rnd(3, Math.floor(n * .4)), s = n - b;
    return numQ({ prompt:`${p.plats} lottar fram ${n} ${p.vem} som får en enkät. ${s} svarar. Hur stort är bortfallet?`, answer:b,
      hints:['Vilka räknas som bortfall: de som svarar eller de som inte svarar?', `Räkna ${n} − ${s}.`],
      solution:`${n} − ${s} = ${b}. Bortfallet är ${b} ${p.vem}.`, wrongs:[[s, 'Så många svarade. Hur många svarade inte?'], [n, 'Så många fick enkäten. Hur många av dem svarade inte?']] }); },
  andelSvar(){ const p = pick(EPLATS); let s, pr; do { s = pick([20,40,50,60,80,120,150,200]); pr = 5 * rnd(2,13); } while ((s * pr) % 100); const k = s * pr / 100, n = s + 10 * rnd(1,4), val = pick(p.val);
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`${p.plats} frågar: ”${p.fraga}” ${n} får enkäten och ${s} svarar. ${k} av dem väljer ${val}. Hur stor andel av svaren är det, i procent?`, answer:pr,
      hints:['Andelen räknas av svaren. Vilket tal är alla svar?', `Räkna ${k} : ${s} och gör om till procent.`],
      solution:`${k} : ${s} = ${fmt(pr / 100)} = ${pr} %.`,
      wrongs:[[k, `${k} är antalet. Hur stor del av de ${s} svaren är det?`], [k / n * 100, `Du delade med ${n}. Så många fick enkäten, men hur många svarade?`], [Math.round(k / n * 100), `Delade du med ${n}? Så många fick enkäten, men hur många svarade?`], [pr / 100, `${fmt(pr / 100)} är rätt som decimaltal. Hur skriver du det i procent?`]] }); },
  rattvistUrval(){ const f = pick([
      { m:'en stad vill veta vad alla som bor där tycker om bussarna', r:['Lotta fram 500 personer ur en lista över alla som bor i staden','Dra 500 namn på måfå ur en lista över alla invånare'], w:['Fråga 500 personer som väntar vid en busshållplats','Fråga 500 personer som tar bilen till jobbet','Låta den som vill svara på stadens webbsida','Fråga alla som jobbar på bussbolaget'] },
      { m:'en idrottsförening vill veta vilken tid medlemmarna helst vill träna', r:['Lotta fram 50 namn ur listan över alla medlemmar','Lotta lika stor del av medlemmarna ur varje lag'], w:['Fråga dem som är på träningen på måndag morgon','Fråga alla i det äldsta laget','Fråga tränarnas egna vänner','Fråga de 50 som svarar först på ett meddelande'] },
      { m:'en matbutik vill veta vad kunderna tycker om sortimentet', r:['Fråga var tjugonde kund som går ut, under hela veckan','Lotta fram kunder ur listan över alla som handlar där'], w:['Fråga alla som handlar på måndag klockan nio','Fråga dem som just har köpt fisk','Fråga dem som har skrivit klagomål','Fråga dem som jobbar i butiken'] }]);
    const ans = pick(f.r);
    return choiceQ({ instr:'Välj det sätt som ger det mest rättvisa urvalet.', prompt:`${cap(f.m)}. Hur ska de välja vilka som får svara?`, options:[ans, ...shuffle(f.w).slice(0,3)], answer:ans,
      hints:['Vem kan aldrig komma med på varje sätt?', 'I ett rättvist urval har alla i gruppen ungefär samma chans att komma med.'],
      solution:`${ans}. Då har alla ungefär samma chans att komma med. På de andra sätten blir några alltid utan.`,
      diagnose: () => 'Då är det många som aldrig kan komma med. På vilket sätt har alla ungefär samma chans?' }); },

  /* Spår 2 */
  bortfallProcent(){ const p = pick(EPLATS); let n, pr; do { n = pick([20,40,50,60,80,120,150,200,250,300]); pr = pick([5,10,15,20,25,30,35,40,45]); } while ((n * pr) % 100); const b = n * pr / 100, s = n - b;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`${p.plats} skickar en enkät till ${n} ${p.vem}. ${s} svarar. Hur stort är bortfallet i procent?`, answer:pr,
      hints:['Hur många svarade inte? Vilket tal är det hela när du räknar procent av dem som fick enkäten?', `${n} − ${s} = ${b}. Räkna ${b} : ${n}.`],
      solution:`${n} − ${s} = ${b}. ${b} : ${n} = ${fmt(pr / 100)} = ${pr} %.`,
      wrongs:[[b, `${b} är antalet som inte svarade. Hur många procent av ${n} är det?`], [100 - pr, 'Så stor andel svarade. Hur stor andel svarade inte?'], [Math.round(b / s * 1000) / 10, `Du delade med ${s}. Hur många fick enkäten?`], [Math.round(b / s * 100), `Delade du med ${s}? Hur många fick enkäten?`]] }); },
  uppskatta(){ const p = pick(EPLATS); let s, pr, N; do { s = pick([40,50,60,80,100]); pr = 5 * rnd(3,13); N = 100 * rnd(4,15); } while ((s * pr) % 100 || (N * pr) % 100); const k = s * pr / 100, ans = N * pr / 100, val = pick(p.val);
    return numQ({ prompt:`${p.plats} har ${numSp(N)} ${p.vem}. ${s} lottas fram, och alla svarar. ${k} av dem väljer ${val}. Ungefär hur många av alla ${numSp(N)} skulle välja ${val}, om urvalet liknar hela gruppen?`, answer:ans,
      hints:[`Hur stor andel av de ${s} valde ${val}?`, `${k} : ${s} = ${fmt(pr / 100)}. Ta samma andel av ${numSp(N)}.`],
      solution:`${k} : ${s} = ${fmt(pr / 100)} = ${pr} %. ${fmt(pr / 100)} · ${numSp(N)} = ${numSp(ans)} ${p.vem}. Det är en uppskattning.`,
      wrongs:[[k, `Så många var det i urvalet. Hur många blir det om hela gruppen på ${numSp(N)} svarar likadant?`], [pr, `${pr} % är andelen. Hur många ${p.vem} är det av ${numSp(N)}?`], [N - s + k, 'Räkna med andelen i stället. Hur stor del av urvalet valde det?']] }); },
  neutral(){ const f = pick([
      ['Vilken dag passar dig bäst för träning?', ['Är inte lördagar den bästa dagen att träna på?','Visst vill du slippa träna på söndagar?','Hur trött är du på de dåliga tiderna?']],
      ['Vad tycker du om bibliotekets öppettider?', ['Håller du med om att biblioteket stänger alldeles för tidigt?','Visst borde biblioteket ha öppet längre?','Hur mycket stör det dig att biblioteket stänger så tidigt?']],
      ['Vilken musik ska spelas på festen?', ['Ska vi spela bra musik eller gamla låtar på festen?','Du vill väl också ha popmusik på festen?','Varför är popmusik bäst på en fest?']],
      ['Hur nöjd är du med simhallens omklädningsrum?', ['Hur smutsigt tycker du att det är i omklädningsrummet?','Visst behöver omklädningsrummet byggas om?','Tycker du som alla andra att omklädningsrummet är för litet?']]]);
    return choiceQ({ instr:'Välj den fråga som är neutral.', prompt:'Vilken fråga passar bäst i en rättvis undersökning?', options:[f[0], ...f[1]], answer:f[0],
      hints:['Läs varje fråga. Hör man vilket svar den som frågar hoppas på?', 'En neutral fråga nämner inget svar som bättre än ett annat.'],
      solution:`”${f[0]}” är neutral. De andra är ledande: de puffar mot ett visst svar.`,
      diagnose: () => 'Den frågan är ledande. Vilket ord i den visar vad den som frågar själv tycker?' }); },
  alternativ(){ const a = rnd(1,3), v = pick([['Hur många böcker läste du i somras?','böcker'],['Hur många gånger var du på simhallen förra året?','gånger'],['Hur många konserter gick du på förra året?','konserter']]);
    const ratt = `0 / 1–${a + 1} / ${a + 2}–${2 * a + 4} / fler än ${2 * a + 4}`, krock = `0 / 1–${a + 2} / ${a + 2}–${2 * a + 4} / fler än ${2 * a + 4}`, utan0 = `1–${a + 1} / ${a + 2}–${2 * a + 4} / fler än ${2 * a + 4}`, lucka = `0 / 1–${a + 1} / ${a + 4}–${2 * a + 5} / fler än ${2 * a + 5}`;
    return choiceQ({ instr:'Välj de svarsalternativ som fungerar för alla.', prompt:`Frågan är: ”${v[0]}” Vilka svarsalternativ passar bäst?`, options:[ratt, krock, utan0, lucka], answer:ratt,
      hints:['Prova med några tal, till exempel 0 och talen vid gränserna. Finns det exakt ett alternativ för varje?', 'Alternativen ska täcka alla svar och inte gå in i varandra.'],
      solution:`${ratt}. Varje antal hör till exakt ett alternativ.`,
      diagnose: raw => raw === krock ? `Var ska den som svarar ${a + 2} sätta sitt kryss?` : raw === utan0 ? 'Var ska den som svarar 0 sätta sitt kryss?' : `Var ska den som svarar ${a + 2} sätta sitt kryss?` }); },

  /* Spår 3 */
  bortfallGrans(){ const p = pick(EPLATS); let n, s, k, mn, mx; do { n = pick([50,100,200]); s = n - n / 50 * rnd(5,20); k = Math.round(s * rnd(45,75) / 100); mn = k / n * 100; mx = (k + n - s) / n * 100; } while (!Number.isInteger(mn) || !Number.isInteger(mx)); const hog = Math.random() < .5, b = n - s, ans = hog ? mx : mn;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`${p.plats} frågar ${n} ${p.vem} om avgiften ska höjas för att få längre öppettider. ${s} svarar, och ${k} av dem säger ja. Tänk dig att alla i bortfallet också hade svarat, och att alla de hade sagt ${hog ? 'ja' : 'nej'}. Hur stor andel av de ${n} hade då sagt ja?`, answer:ans,
      hints:['Hur stort är bortfallet? Vad händer med antalet ja, och vad är det hela nu?', `Bortfallet är ${n} − ${s} = ${b}. Antalet ja blir ${hog ? `${k} + ${b} = ${k + b}` : `fortfarande ${k}`}. Dela med ${n}.`],
      solution:`Bortfallet är ${n} − ${s} = ${b}. ${hog ? `${k} + ${b} = ${k + b} ja.` : `Antalet ja är kvar, ${k}.`} ${hog ? k + b : k} : ${n} = ${fmt(ans / 100)} = ${ans} %. Bland dem som svarade var andelen ungefär ${Math.round(k / s * 100)} %, så bortfallet kan ändra resultatet.`,
      wrongs:[[Math.round(k / s * 100), `Det är andelen bland de ${s} som svarade. Vad är det hela om alla ${n} svarar?`], [hog ? mn : mx, `Vad svarar bortfallet i uppgiften, ja eller nej?`], [hog ? k + b : k, `Det är antalet ja. Hur många procent av ${n} är det?`]] }); },
  fordela(){ const [A, B, vad] = pick([['barn','vuxna','En simklubb'],['nybörjare','vana spelare','En schackförening'],['sångare','dansare','En teaterskola']]); let T, pA, u; do { T = 20 * rnd(10,40); pA = 5 * rnd(3,8); u = pick([20,40,60,80]); } while ((T * pA) % 100 || (u * pA) % 100); const nA = T * pA / 100, nB = T - nA, ans = u * pA / 100;
    return numQ({ prompt:`${vad} har ${nA} ${A} och ${nB} ${B}. ${u} personer ska lottas fram, och urvalet ska ha samma fördelning som föreningen. Hur många ${A} ska lottas fram?`, answer:ans,
      hints:[`Hur många är de tillsammans? Hur stor andel är ${A}?`, `${nA} av ${T} är ${pA} %. Hur många är ${pA} % av ${u}?`],
      solution:`Tillsammans: ${nA} + ${nB} = ${T}. Andelen ${A}: ${nA} : ${T} = ${fmt(pA / 100)}. ${fmt(pA / 100)} · ${u} = ${ans} ${A}.`,
      wrongs:[[u / 2, 'Då blir grupperna lika stora i urvalet. Är de lika stora i föreningen?'], [u - ans, `Så många ${B} ska lottas fram. Hur många blir ${A}?`], [pA, `${pA} % är andelen. Hur många personer är det av ${u}?`]] }); },
  delaUt(){ const p = pick(EPLATS); let s, pr, n; do { pr = pick([10,20,25,40]); n = 20 * rnd(3,20); s = n * (100 - pr) / 100; } while (!Number.isInteger(s) || s % 5); const fel = s * (100 + pr) / 100;
    return numQ({ prompt:`${p.plats} vill få in ${s} svar på en enkät. Bortfallet brukar vara ${pr} %. Hur många måste få enkäten?`, answer:n,
      hints:['Hur stor andel brukar svara? Vad är det hela som du söker?', `${100 - pr} % av dem som får enkäten ska vara ${s}. Räkna ${s} : ${fmt((100 - pr) / 100)}.`],
      solution:`${100 - pr} % svarar. ${s} : ${fmt((100 - pr) / 100)} = ${n}. Kontroll: ${fmt((100 - pr) / 100)} · ${n} = ${s}.`,
      wrongs:[[fel, `Du lade till ${pr} % av ${s}. Men bortfallet räknas av dem som får enkäten. Prova: blir det ${s} svar kvar?`], [s * (100 - pr) / 100, `Då är det färre än ${s} som får enkäten. Kan du få in ${s} svar då?`], [s, 'Alla svarar inte. Hur många svar får du då in?']] }); },
  slutsats(){ const f = pick([
      ['80 lottade medlemmar i en simklubb fick en enkät. 76 svarade, och 57 av dem ville ha fler kvällstider.', 'De flesta i simklubben vill troligen ha fler kvällstider', ['De flesta som bor i staden vill ha fler kvällstider','Exakt 57 personer i hela simklubben vill ha fler kvällstider','Alla som simmar vill träna på kvällen'], 'Urvalet är lottat bland klubbens medlemmar och bortfallet är litet. Resultatet säger något om klubben, men inget säkert om andra.'],
      ['En radiokanal bad lyssnarna rösta på sommarens bästa låt. 4 000 lyssnare valde själva att rösta, och 3 200 röstade på samma låt.', 'De flesta av dem som röstade valde den låten', ['80 % av alla i landet tycker bäst om den låten','De flesta som lyssnar på kanalen tycker säkert bäst om den låten','Resultatet gäller alla, eftersom så många röstade'], 'De som röstade har själva valt att göra det. Då vet vi bara något om just dem, hur många de än är.'],
      ['200 lottade besökare på ett museum fick en enkät. 60 svarade, och 48 av dem var nöjda.', 'Bortfallet är så stort att vi inte vet vad de flesta av de 200 tyckte', ['80 % av alla besökare var nöjda','De 140 som inte svarade var missnöjda','Ingen av de 200 var missnöjd'], '140 av 200 svarade inte, det är 70 %. Vi vet inte vad de tyckte, varken att de var nöjda eller missnöjda.'],
      ['Åtta kompisar i ett innebandylag frågade varandra om den bästa sporten. Sju svarade innebandy.', 'Innebandy är populärt bland de åtta kompisarna', ['Innebandy är den populäraste sporten i skolan','Sju av åtta ungdomar gillar innebandy bäst','Undersökningen visar att fotboll är på väg bort'], 'De åtta är inte lottade och spelar i samma lag. Vi vet bara något om just dem.']]);
    return choiceQ({ instr:'Välj den slutsats som undersökningen räcker till.', prompt:f[0] + ' Vilken slutsats kan man dra?', options:[f[1], ...f[2]], answer:f[1],
      hints:['Vilka fick frågan, och hur valdes de ut? Hur många svarade inte?', 'En slutsats får bara gälla den grupp som urvalet verkligen liknar.'],
      solution:`${f[1]}. ${f[3]}`,
      diagnose: () => 'Den slutsatsen säger mer än undersökningen visar. Vilka vet vi egentligen något om?' }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  vadKanDu:[
    { del:'matematik-ak8-diagram-som-vilseleder', spar:1, uppgift:D.lasAvSkillnad },
    { del:'matematik-ak8-kombinationer', spar:1, uppgift:K.koderUtan },
    { del:'matematik-ak8-egen-undersokning', spar:1, uppgift:EU.andelSvar },
    { del:'matematik-ak8-diagram-som-vilseleder', spar:2, uppgift:D.andelJamfor },
    { del:'matematik-ak8-kombinationer', spar:2, uppgift:K.treSteg },
    { del:'matematik-ak8-egen-undersokning', spar:2, uppgift:EU.bortfallProcent },
    { del:'matematik-ak8-diagram-som-vilseleder', spar:3, uppgift:D.axelStart },
    { del:'matematik-ak8-kombinationer', spar:3, uppgift:K.grupper }
  ],
  delar:{
    'matematik-ak8-diagram-som-vilseleder':{
      titel:'Diagram som vilseleder',
      forklaring:[
        'Ett [[diagram]] kan visa sanna siffror men ändå ge fel intryck. Då är det [[vilseledande]].',
        'Vanliga knep: [[y-axeln]] börjar inte på noll, stegen på axeln är olika stora, en bild växer både på bredden och på höjden, diagrammet visar antal när [[andel]] är rättvisare, eller bara en utvald [[tidsperiod]].',
        'Granska därför innan du drar en slutsats: Var börjar y-axeln? Är stegen lika stora? Antal eller andel? Vilken tidsperiod visas? Vem har gjort diagrammet? Det kallas [[källkritik]].'
      ],
      exempel:{ titel:'Exempel: 410 och 420 lånade böcker', steg:['Y-axeln börjar på 400. Aprilstapeln är 20 hög och marsstapeln 10, så aprilstapeln ser dubbelt så hög ut.','Egentligen ökade lånen med 420 − 410 = 10 böcker.','10 : 410 ≈ 0,024, alltså ungefär 2 %. Ett ärligt diagram har y-axeln från 0.'] },
      ord:{
        'diagram':'En bild som visar siffror, till exempel staplar eller en linje.',
        'vilseledande':'Något som ger fel intryck, fast siffrorna kan vara sanna.',
        'y-axeln':'Den lodräta axeln med talen.',
        'andel':'Hur stor del av alla, till exempel 20 %.',
        'tidsperiod':'Vilka år eller månader diagrammet visar.',
        'källkritik':'Att granska vem som har gjort något och varför, innan man litar på det.'
      },
      antal:8,
      spar:{
        1:[D.lasAvSkillnad, D.andelProcent, D.vilketKnep, D.bildYta],
        2:[D.procentVerklig, D.andelJamfor, D.periodProcent, D.stegOlika],
        3:[D.axelStart, D.andelLika, D.periodVal, D.bildYtaVolym]
      },
      skriv:{
        uppgift:'Skolbiblioteket lånade ut 410 böcker i mars och 420 i april. I ett diagram börjar y-axeln på 400, och rubriken är ”Lånen exploderar!”. Förklara varför diagrammet vilseleder, räkna ut den verkliga ökningen i procent och skriv en ärligare rubrik.',
        checklista:['Har du skrivit var y-axeln börjar och vad det gör med staplarna?','Har du räknat ut ökningen i antal och i procent?','Har du skrivit en rubrik som stämmer med siffrorna?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Y-axeln börjar på 400. Därför ser aprilstapeln …”',
        modell:{
          1:'Y-axeln börjar på 400 och inte på 0. Därför ser aprilstapeln dubbelt så hög ut. Men lånen ökade bara med 10 böcker. 10 : 410 är ungefär 2 %. En ärligare rubrik är: ”Lånen ökade lite i april.”',
          2:'Diagrammet vilseleder eftersom y-axeln börjar på 400. Aprilstapeln blir 20 hög och marsstapeln 10, så det ser ut som en fördubbling. Egentligen ökade lånen med 420 − 410 = 10 böcker, och 10 : 410 ≈ 0,024, alltså ungefär 2 %. En ärligare rubrik är: ”Lånen ökade med ungefär 2 % i april.” Ritar man y-axeln från 0 ser staplarna nästan lika höga ut.',
          3:'Siffrorna är sanna, men bilden överdriver. Eftersom y-axeln börjar på 400 jämför ögat höjderna 10 och 20, inte 410 och 420. Det ser ut som en ökning med 100 %, men den verkliga ökningen är 10 : 410 ≈ 2 %. Rubriken ”Lånen exploderar” förstärker det felaktiga intrycket. En ärligare rubrik är ”Lånen ökade något i april”. Det kan ibland vara rimligt att börja axeln ovanför 0, till exempel för temperatur, men då ska det synas tydligt och rubriken ska inte överdriva.'
        }
      }
    },
    'matematik-ak8-egen-undersokning':{
      titel:'Gör en egen undersökning',
      forklaring:[
        'Alla man vill veta något om kallas [[population]]. Ofta hinner man bara fråga en del av dem. Den delen kallas [[urval]].',
        'Urvalet blir rättvist när alla har ungefär samma chans att komma med. Därför är det bra att lotta. Frågar man bara dem som står närmast blir resultatet ofta snett.',
        'De som är utvalda men inte svarar kallas [[bortfall]]. Är bortfallet stort vet man mindre om vad alla tycker.',
        'Frågan ska vara neutral. En [[ledande fråga]] puffar mot ett visst svar. Svarsalternativen ska täcka alla svar och inte gå in i varandra. Samla in svaren utan namn.'
      ],
      exempel:{ titel:'Exempel: en cykelklubb med 300 medlemmar', steg:['Klubben lottar fram 70 medlemmar. De är urvalet. Alla 300 är populationen.','63 svarar. Bortfallet är 70 − 63 = 7 medlemmar. 7 : 70 = 0,1 = 10 %.','36 av de 63 vill ha en vårtur. 36 : 63 ≈ 0,57, alltså ungefär 57 % av svaren.','Klubben skriver: ”Av 70 lottade svarade 63. Ungefär 57 % av dem vill ha en vårtur.” Då ser alla hur undersökningen gjordes.'] },
      ord:{
        'population':'Alla som man vill veta något om.',
        'urval':'Den del av populationen som får frågan.',
        'bortfall':'De som är utvalda men inte svarar.',
        'ledande fråga':'En fråga som puffar mot ett visst svar.'
      },
      antal:8,
      spar:{
        1:[EU.begrepp, EU.bortfallAntal, EU.andelSvar, EU.rattvistUrval],
        2:[EU.bortfallProcent, EU.uppskatta, EU.neutral, EU.alternativ],
        3:[EU.bortfallGrans, EU.fordela, EU.delaUt, EU.slutsats]
      }
    },
    'matematik-ak8-kombinationer':{
      titel:'Hur många kombinationer?',
      forklaring:[
        'En [[kombination]] är ett sätt att välja, till exempel en blå tröja med vit siffra. För att hitta alla kan du arbeta [[systematiskt]], med en lista i ordning eller ett [[träddiagram]].',
        'Om ett val kan göras på a sätt och nästa på b sätt blir det a · b kombinationer. Det kallas [[multiplikationsprincipen]].',
        'När samma sak inte får väljas igen blir det ett val mindre för varje steg, till exempel 4 · 3. När [[ordning]]en inte spelar roll har du räknat varje grupp flera gånger, och då delar du med det antalet.'
      ],
      exempel:{ titel:'Exempel: guld och silver bland 4 lag', steg:['Guld kan gå till 4 lag.','Silver kan sedan gå till 3 lag, eftersom ett lag inte kan få båda.','4 · 3 = 12 sätt. Här spelar ordningen roll.','Om två lag i stället bara ska gå vidare spelar ordningen ingen roll: 12 : 2 = 6 sätt.'] },
      ord:{
        'kombination':'Ett sätt att välja, till exempel blå tröja med vit siffra.',
        'systematiskt':'I en bestämd ordning, så att inget saknas och inget räknas två gånger.',
        'träddiagram':'En bild med grenar som visar alla val, steg för steg.',
        'multiplikationsprincipen':'Om du först kan välja på a sätt och sedan på b sätt, blir det a · b kombinationer.',
        'ordning':'Vem eller vad som kommer först, sedan och sist.'
      },
      antal:8,
      spar:{
        1:[K.tvaVal, K.koderMed, K.koderUtan, K.ko],
        2:[K.treSteg, K.kodLang, K.vilkenUtrakning, K.parUtanOrdning],
        3:[K.baklanges, K.siffrorBehovs, K.grupper, K.turnering]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* === OMRÅDE: samband-och-forandring (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const st = (n, en, fler) => `${numSp(n)} ${n === 1 ? en : fler}`;
const BARA = 'Skriv svaret som ett tal.';
const FAKTOR_INSTR = 'Skriv förändringsfaktorn som ett decimaltal, till exempel 1,08.';
const r4 = x => Math.round(x * 10000) / 10000;
/* y = kx + m med riktigt minustecken och utan "+ 0" */
const formel = (k, m) => `y = ${k === 1 ? '' : fmt(k)}x${m > 0 ? ` + ${fmt(m)}` : m < 0 ? ` − ${fmt(-m)}` : ''}`;

/* Tabell med rader: [['x', 1, 2, '?'], ['y', 4, 8, '?']] */
function tabell(rader, aria){
  const kol = rader[0].length - 1, L = 70, W = 300, cw = (W - L - 4) / kol, h = 34;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * h;
    t += `<rect x="2" y="${y}" width="${L - 2}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="10" y="${y + 22}">${r[0]}</text>`;
    for (let k = 1; k <= kol; k++) {
      const x = L + (k - 1) * cw, v = typeof r[k] === 'number' ? numSp(r[k]) : String(r[k]);
      t += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      if (v === '?') t += `<circle cx="${x + cw / 2}" cy="${y + h / 2}" r="11" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>`;
      t += `<text x="${x + cw / 2}" y="${y + 22}" text-anchor="middle">${v}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${rader.length * h + 8}" role="img" aria-label="${aria}">${t}</svg>`;
}
const tabellAria = (xs, ys) => `En tabell med x och y. ${xs.map((x, i) => `x = ${x}: y = ${numSp(ys[i])}`).join(', ')}.`;

/* Graf. linjer: [{pts:[[x,y],…], namn, streckad}]. punkter: [[x,y],…] ritas som prickar. */
function graf({ linjer = [], punkter = [], xmax, ymax, xstep, ystep, xlabStep, ylabStep, xlab, ylab, aria }){
  xlabStep = xlabStep || xstep; ylabStep = ylabStep || ystep;
  const W = 300, H = 230, L = 40, R = 286, T = 30, B = 190;
  const X = v => L + (R - L) * v / xmax, Y = v => B - (B - T) * v / ymax;
  let t = '';
  for (let v = 0; v <= xmax + 1e-9; v += xstep) {
    t += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${B}" stroke="currentColor" stroke-width="1" opacity=".8"/>`;
    if (Math.round(v / xlabStep * 1000) % 1000 === 0) t += `<text x="${X(v)}" y="${B + 17}" text-anchor="middle">${fmt(v)}</text>`;
  }
  for (let v = 0; v <= ymax + 1e-9; v += ystep) {
    t += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-width="1" opacity=".8"/>`;
    if (Math.round(v / ylabStep * 1000) % 1000 === 0) t += `<text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${fmt(v)}</text>`;
  }
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="${T - 6}" stroke="currentColor" stroke-width="2"/>`;
  t += `<text x="${(L + R) / 2}" y="${H - 4}" text-anchor="middle">${xlab}</text><text x="4" y="16">${ylab}</text>`;
  for (const ln of linjer) {
    t += `<polyline points="${ln.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"${ln.streckad ? ' stroke-dasharray="7 5"' : ''}/>`;
    if (ln.namn) { const p = ln.pts[ln.pts.length - 1]; t += `<text x="${X(p[0]) - 4}" y="${Y(p[1]) + (ln.under ? 20 : -8)}" text-anchor="end">${ln.namn}</text>`; }
  }
  for (const p of punkter) t += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}

/* ---------- Del 1: Vad är en funktion? (matematik-ak8-funktioner) ---------- */
/* Uthyrning med startavgift och pris per enhet. nmax: högsta rimliga antal. */
const HYRA = [
  { sak:'Att hyra en kajak', kort:'kajaken', per:'timme', perPl:'timmar', x:'Tid (h)', ms:[30, 40, 50, 60], ks:[15, 20, 25, 30], nmax:8 },
  { sak:'Att hyra en cykel', kort:'cykeln', per:'timme', perPl:'timmar', x:'Tid (h)', ms:[20, 30, 40, 50], ks:[10, 15, 20, 25], nmax:8 },
  { sak:'En taxiresa', kort:'taxiresan', per:'km', perPl:'km', x:'Sträcka (km)', ms:[40, 45, 50, 60], ks:[12, 14, 15, 16], nmax:20 },
  { sak:'Att spela bowling', kort:'bowlingen', per:'runda', perPl:'rundor', x:'Rundor', ms:[20, 25, 30, 40], ks:[40, 50, 60], nmax:4 }
];
const hyrText = (c, k, m) => `${c.sak} kostar ${m} kr i startavgift och ${k} kr per ${c.per}.`;

const FUNK_JA = ['elev → elevens födelsedag', 'klockslag → temperaturen ute just då', 'antal timmar → vad kajaken kostar', 'sidan i en kvadrat → kvadratens area', 'dag → antal sålda glassar den dagen'];
const FUNK_NEJ = ['skostorlek → elev med den skostorleken', 'födelseår → elev som är född det året', 'temperatur → klockslag då det var så varmt', 'förnamn → elev på skolan med det förnamnet'];
const FUNK_ALT = ['Ja, varje x ger exakt ett y', 'Nej, ett x kan ge flera y', 'Nej, eftersom flera x kan ge samma y'];

const INTE_F = [
  ['En cirkel med mittpunkt i origo', 'Ett x-värde inne i cirkeln ger två punkter, en ovanför och en under x-axeln.'],
  ['Den lodräta linjen x = 4', 'x = 4 ger alla y-värden på linjen, inte bara ett.'],
  ['En tabell där x = 2 ger både y = 5 och y = 7', 'x = 2 ger två olika y-värden.'],
  ['skostorlek → elev med den skostorleken', 'Flera elever kan ha samma skostorlek, så ett x ger flera y.']
];
const AR_F = ['y = x²', 'y = 3x + 2', 'Den vågräta linjen y = 4', 'En tabell där både x = 1 och x = 2 ger y = 5', 'elev → elevens födelsedag'];

const F = {
  /* Spår 1 */
  vilkenFormel(){ const prop = Math.random() < .3; let k, m, opts, ratt;
    if (prop) { k = rnd(2, 9); m = 0; ratt = formel(k, 0); opts = [ratt, `y = x + ${k}`, formel(k, k), `y = ${k}`]; }
    else { do { k = rnd(2, 9); m = rnd(2, 15); } while (m === k); ratt = formel(k, m); opts = [ratt, formel(m, k), formel(k + m, 0), formel(k, 0)]; }
    const xs = [0, 1, 2, 3], ys = xs.map(x => k * x + m);
    return choiceQ({ instr:'Välj den formel som passar tabellen.', prompt:`Tabellen visar ett samband mellan x och y. Vilken formel passar?`, options:opts, answer:ratt,
      figure:tabell([['x', ...xs], ['y', ...ys]], tabellAria(xs, ys)),
      hints:['Vad är y när x = 0? Och hur mycket ökar y när x ökar med 1?', `När x = 0 är y = ${m}. För varje steg ökar y med ${k}.`],
      solution:`Startvärdet (y när x = 0) är ${m}, och y ökar med ${k} för varje steg. Formeln är ${ratt}. Kontroll: x = 3 ger ${k} · 3${m ? ` + ${m}` : ''} = ${ys[3]}.`,
      diagnose: () => `Pröva formeln du valde med x = 0 och x = 2. Blir det ${ys[0]} och ${ys[2]}?` }); },
  kostnad(){ const c = pick(HYRA), m = pick(c.ms), k = pick(c.ks), n = rnd(2, c.nmax), ans = k * n + m;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${hyrText(c, k, m)} Vad kostar ${st(n, c.per, c.perPl)}?`, answer:ans,
      hints:['Startavgiften betalar du en gång. Vad betalar du för varje ' + c.per + '?', `${k} · ${n} = ${k * n}. Lägg till startavgiften.`],
      solution:`${k} · ${n} + ${m} = ${k * n} + ${m} = ${ans} kr. Formeln är y = ${k}x + ${m}.`,
      wrongs:[[k * n, 'Du glömde startavgiften. Hur mycket är den?'], [(k + m) * n, 'Startavgiften betalar du bara en gång, inte för varje ' + c.per + '. Vad räknas först, gånger eller plus?']] }); },
  lasGraf(){ const c = pick(HYRA.slice(0, 2)), k = pick([10, 20, 25, 50]), m = k * rnd(1, 3), ymax = m + 6 * k, fraga = pick(['m', 'k']);
    const fig = graf({ linjer:[{ pts:[[0, m], [6, ymax]] }], punkter:[0, 1, 2, 3, 4, 5, 6].map(x => [x, k * x + m]), xmax:6, ymax, xstep:1, ystep:k, ylabStep:ymax / k > 8 ? 2 * k : k, xlab:c.x, ylab:'Kostnad (kr)',
      aria:`En graf som visar vad det kostar att hyra. Linjen är rak och börjar vid ${m} kr på y-axeln. Prickar vid 0 till 6 timmar. Vid 1 timme är kostnaden ${m + k} kr och vid 2 timmar ${m + 2 * k} kr.` });
    if (fraga === 'm') return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Grafen visar vad det kostar att hyra ${c.kort}. Hur stor är startavgiften?`, answer:m, figure:fig,
      hints:['Startavgiften betalar du även om du hyr 0 timmar. Var på grafen är det?', 'Titta där linjen börjar, på y-axeln.'],
      solution:`Linjen börjar vid ${m} kr på y-axeln. Det är startvärdet, alltså startavgiften.`,
      wrongs:[[m + k, 'Det är vad 1 timme kostar. Vad kostar det vid 0 timmar?'], [k, `Det är vad varje timme kostar. Var börjar linjen?`]] });
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Grafen visar vad det kostar att hyra ${c.kort}. Hur mycket ökar kostnaden för varje timme?`, answer:k, figure:fig,
      hints:['Läs av kostnaden vid 1 timme och vid 2 timmar. Hur mycket skiljer det?', `Vid 1 timme: ${m + k} kr. Vid 2 timmar: ${m + 2 * k} kr.`],
      solution:`${m + 2 * k} − ${m + k} = ${k}. Kostnaden ökar med ${k} kr för varje timme.`,
      wrongs:[[m + k, 'Det är vad 1 timme kostar, med startavgiften. Hur mycket ökar det från en timme till nästa?'], [m, 'Det är startavgiften. Hur mycket ökar kostnaden för varje timme?']] }); },
  tolkaTal(){ const c = pick(HYRA), m = pick(c.ms), k = pick(c.ks.filter(x => x !== m)), fraga = pick(['m', 'k']);
    const alt = { m:'Startavgiften i kronor', k:`Kostnaden per ${c.per} i kronor`, x:`Antalet ${c.perPl}` };
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${c.sak} kostar y kronor, där y = ${k}x + ${m} och x är antalet ${c.perPl}. Vad betyder talet ${fraga === 'm' ? m : k}?`,
      options:[alt.m, alt.k, alt.x], answer:alt[fraga],
      hints:['Vilket tal i formeln står ensamt, och vilket står ihop med x?', fraga === 'm' ? `${m} står ensamt. Det betalar du även när x = 0.` : `${k} står framför x. Det betalar du en gång för varje ${c.per}.`],
      solution:fraga === 'm' ? `${m} är startvärdet: det du betalar från början, startavgiften.` : `${k}x betyder ${k} gånger antalet ${c.perPl}. ${k} är kostnaden per ${c.per}.`,
      diagnose: () => 'Inte riktigt. Talet framför x gångras med antalet. Talet som står ensamt betalar du en gång. Vilket tal är vilket här?' }); },

  /* Spår 2 */
  jamforTva(){ const kA = pick([15, 20, 25]), d = pick([5, 10, 15]), xs = rnd(2, 6), mA = d * xs, kB = kA + d, mal = pick(['A', 'B', 'lika']);
    const n = mal === 'A' ? rnd(xs + 1, 8) : mal === 'B' ? rnd(1, xs - 1) : xs, ans = { A:'Kajak A är billigast', B:'Kajak B är billigast', lika:'De kostar lika mycket' }[mal];
    const ymax = Math.ceil(8 * Math.max(kB, kA + mA / 8) / 50) * 50;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kajak A: y = ${kA}x + ${mA}. Kajak B: y = ${kB}x. x är antalet timmar och y kostnaden i kronor. Vilken är billigast om du hyr en kajak i ${st(n, 'timme', 'timmar')}?`,
      options:['Kajak A är billigast', 'Kajak B är billigast', 'De kostar lika mycket'], answer:ans,
      figure:graf({ linjer:[{ pts:[[0, mA], [8, 8 * kA + mA]], namn:'A', under:true }, { pts:[[0, 0], [8, 8 * kB]], namn:'B', streckad:true }], xmax:8, ymax, xstep:1, ystep:25, ylabStep:ymax > 250 ? 100 : 50, xlab:'Tid (h)', ylab:'Kostnad (kr)',
        aria:`En graf med två raka linjer. Kajak A börjar vid ${mA} kr och Kajak B, streckad, börjar vid 0 kr och är brantare.` }),
      hints:['Räkna ut vad båda kostar för just det antalet timmar.', `A: ${kA} · ${n} + ${mA}. B: ${kB} · ${n}.`],
      solution:`A: ${kA} · ${n} + ${mA} = ${kA * n + mA} kr. B: ${kB} · ${n} = ${kB * n} kr. ${{ A:'A är billigast', B:'B är billigast', lika:'De kostar lika mycket, och där korsas linjerna' }[mal]}.`,
      diagnose: () => 'Inte riktigt. Sätt in antalet timmar i båda formlerna. Vilken blir billigast?' }); },
  korsning(){ const kA = pick([15, 20, 25]), d = pick([5, 10, 15]), xs = rnd(2, 6), mA = d * xs, kB = kA + d, c = pick([['Kajak', 'timmar', 'timme'], ['Cykel', 'timmar', 'timme']]);
    return numQ({ prompt:`${c[0]} A kostar y = ${kA}x + ${mA} och ${c[0].toLowerCase()} B kostar y = ${kB}x, där x är antalet ${c[1]} och y kostnaden i kronor. Efter hur många ${c[1]} kostar de lika mycket?`, answer:xs,
      hints:['B saknar startavgift men kostar mer per ' + c[2] + '. Hur mycket mer?', `B kostar ${d} kr mer per ${c[2]}. Hur många ${c[1]} tar det innan B har kommit ikapp startavgiften ${mA} kr?`],
      solution:`B kostar ${kB} − ${kA} = ${d} kr mer per ${c[2]}. ${mA} : ${d} = ${xs}. Kontroll: A ${kA} · ${xs} + ${mA} = ${kA * xs + mA} kr och B ${kB} · ${xs} = ${kB * xs} kr. Där korsas linjerna.`,
      wrongs:[[mA, 'Det är startavgiften för A. Hur många ' + c[1] + ' tar det innan B har kostat lika mycket?']] }); },
  arFunktion(){ const ja = Math.random() < .5, s = pick(ja ? FUNK_JA : FUNK_NEJ), ans = ja ? FUNK_ALT[0] : FUNK_ALT[1];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`En funktion ger exakt ett y för varje x. Är sambandet ”${s}” en funktion?`, options:FUNK_ALT, answer:ans,
      hints:['Välj ett x, till exempel en viss elev eller ett visst klockslag. Kan det ge mer än ett y?', 'Det gör inget om flera x ger samma y. Det som inte får hända är att ett x ger flera y.'],
      solution:ja ? `Ja. Varje x ger exakt ett y. Flera x kan ge samma y, men det gör inget.` : `Nej. Ett x kan ge flera y, och då är det ingen funktion.`,
      diagnose: raw => raw === FUNK_ALT[2] ? 'Det får hända i en funktion att flera x ger samma y. Kan ett x ge flera y?' : 'Inte riktigt. Tänk på ett enda x. Hur många y kan det ge?' }); },
  startFranTabell(){ const k = rnd(2, 9), m = rnd(3, 20), a = rnd(2, 5), xs = [a, a + 1, a + 2, a + 3], ys = xs.map(x => k * x + m);
    return numQ({ prompt:`Tabellen visar ett samband där y = kx + m. Vad är startvärdet, alltså y när x = 0?`, answer:m,
      figure:tabell([['x', ...xs], ['y', ...ys]], tabellAria(xs, ys)),
      hints:['Hur mycket ökar y när x ökar med 1? Gå sedan baklänges till x = 0.', `y ökar med ${k} för varje steg. Från x = ${a} till x = 0 är det ${a} steg bakåt: ${ys[0]} − ${a} · ${k}.`],
      solution:`y ökar med ${k}, så k = ${k}. ${ys[0]} − ${a} · ${k} = ${ys[0]} − ${a * k} = ${m}. Formeln är y = ${k}x + ${m}.`,
      wrongs:[[ys[0], `Det är y när x = ${a}. Vad är y när x = 0?`], [k, 'Det är hur mycket y ökar för varje steg. Vad är y när x = 0?'], [ys[0] - k, `Då har du bara gått ett steg bakåt. Hur många steg är det från x = ${a} till x = 0?`]] }); },

  /* Spår 3 */
  storaVarden(){ let k, m; do { k = rnd(2, 9); m = rnd(2, 15); } while (m === k);
    const X = pick([40, 50, 75, 100, 120]), xs = [0, 1, 2, 3], ys = xs.map(x => k * x + m), ans = k * X + m;
    return numQ({ prompt:`Tabellen visar ett samband mellan x och y. Skriv en formel för sambandet. Vad blir y när x = ${X}?`, answer:ans,
      figure:tabell([['x', ...xs], ['y', ...ys]], tabellAria(xs, ys)),
      hints:['Vad är startvärdet, och hur mycket ökar y för varje steg?', `Formeln är y = ${k}x + ${m}. Sätt in x = ${X}.`],
      solution:`Startvärdet är ${m} och y ökar med ${k}: y = ${k}x + ${m}. y = ${k} · ${X} + ${m} = ${k * X} + ${m} = ${numSp(ans)}.`,
      wrongs:[[k * X, 'Du glömde startvärdet. Vad är y när x = 0?'], [(k + m) * X, `Talet ${k + m} är y när x = 1. Hur ser formeln ut med startvärde och ökning?`]] }); },
  likaKostnad(){ let kA, mA, kB, mB, xs; do { kA = pick([10, 12, 14, 15]); kB = kA + pick([2, 3, 4, 5]); xs = rnd(4, 15); mB = pick([20, 25, 30, 35]); mA = mB + (kB - kA) * xs; } while (mA > 120);
    return numQ({ instr:'Skriv svaret i km, bara talet.', prompt:`Taxi A kostar y = ${kA}x + ${mA}, där x är antalet km. Taxi B har ${mB} kr i startavgift och tar ${kB} kr per km. Vid hur många km kostar de lika mycket?`, answer:xs,
      hints:[`Skriv formeln för taxi B. Ställ sedan upp en ekvation där A och B kostar lika.`, `${kA}x + ${mA} = ${kB}x + ${mB}. Samla x på ena sidan.`],
      solution:`B: y = ${kB}x + ${mB}. ${kA}x + ${mA} = ${kB}x + ${mB} ger ${mA} − ${mB} = ${kB}x − ${kA}x, alltså ${mA - mB} = ${kB - kA}x. x = ${mA - mB} : ${kB - kA} = ${xs} km. Kontroll: båda kostar ${kA * xs + mA} kr.`,
      wrongs:[[mA - mB, `${mA - mB} är skillnaden i startavgift. Hur mycket mer per km kostar B?`]] }); },
  inteFunktion(){ const [fel, why] = pick(INTE_F), ok = shuffle(AR_F.filter(x => x !== fel)).slice(0, 2);
    return choiceQ({ instr:'Välj det som inte är en funktion.', prompt:'En funktion ger exakt ett y för varje x. Vilket av sambanden är inte en funktion?', options:[fel, ...ok], answer:fel,
      hints:['Gå igenom alternativen ett i taget. Finns det ett x som ger flera y?', 'Det gör inget att flera x ger samma y. Leta efter ett x med flera y.'],
      solution:`${fel} är ingen funktion. ${why} De andra ger exakt ett y för varje x.`,
      diagnose: raw => /x = 1 och x = 2/.test(raw) ? 'Två x-värden ger samma y. Det är tillåtet i en funktion. Vilket alternativ har ett x som ger flera y?' : /vågräta/.test(raw) ? 'Den vågräta linjen ger y = 4 för alla x, alltså exakt ett y för varje x. Vilket alternativ har ett x med flera y?' : 'Det sambandet ger exakt ett y för varje x. Vilket alternativ har ett x med flera y?' }); },
  baklanges(){ const c = pick(HYRA.slice(0, 3)), m = pick(c.ms), k = pick(c.ks), n = rnd(3, c.nmax), P = k * n + m;
    if (Math.random() < .5) return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${c.sak} kostar ${k} kr per ${c.per} och en startavgift. ${cap(st(n, c.per, c.perPl))} kostade ${P} kr. Hur stor är startavgiften?`, answer:m,
      hints:[`Hur mycket kostar ${st(n, c.per, c.perPl)} utan startavgift?`, `${k} · ${n} = ${k * n}. Resten är startavgiften.`],
      solution:`${k} · ${n} = ${k * n} kr. ${P} − ${k * n} = ${m} kr. Formeln är y = ${k}x + ${m}.`,
      wrongs:[[Math.round(P / n * 100) / 100, `Du delade priset med antalet. Men startavgiften betalas bara en gång. Vad blir kvar när du har dragit bort den?`], [P - k, `Du drog bort ${k} en gång. Hur mycket kostar alla ${c.perPl}?`]] });
    return numQ({ instr:`Skriv svaret som ett tal (antalet ${c.perPl}).`, prompt:`${c.sak} kostar y kronor, där y = ${k}x + ${m} och x är antalet ${c.perPl}. Du betalar ${P} kr. Hur många ${c.perPl} är det?`, answer:n,
      hints:[`Ställ upp en ekvation: ${k}x + ${m} = ${P}. Vad gör du först?`, `Dra bort ${m}: ${k}x = ${P - m}. Dela sedan med ${k}.`],
      solution:`${k}x + ${m} = ${P}. ${k}x = ${P - m}. x = ${P - m} : ${k} = ${n}.`,
      wrongs:[[Math.round(P / k * 100) / 100, `Du glömde startavgiften. Vad blir kvar om du drar bort ${m} först?`]] }); }
};

/* ---------- Del 2: Förändringsfaktor (matematik-ak8-forandringsfaktor) ---------- */
const FF = {
  /* Spår 1 */
  skrivFaktor(){ const up = Math.random() < .5, p = pick([3, 5, 7, 10, 15, 20, 25, 30, 40]), f = r4(up ? 1 + p / 100 : 1 - p / 100);
    const w = [[r4(p / 100), `${fmt(p / 100)} är förändringen. Hur många procent av det gamla har du efter ${up ? 'ökningen' : 'minskningen'}?`],
      [r4(up ? 1 - p / 100 : 1 + p / 100), `Är det en ökning eller en minskning? Ska faktorn vara större eller mindre än 1?`], [up ? 100 + p : 100 - p, `Det är procenten. Hur skriver du ${up ? 100 + p : 100 - p} % som decimaltal?`]];
    if (up && p < 10) w.push([r4(1 + p / 10), `${p} % är ${fmt(p / 100)}, inte ${fmt(p / 10)}. Vad blir 1 + ${fmt(p / 100)}?`]);
    return numQ({ instr:FAKTOR_INSTR, prompt:`Ett värde ${up ? 'ökar' : 'minskar'} med ${p} %. Vilken är förändringsfaktorn?`, answer:f,
      hints:[up ? 'Hur många procent av det gamla värdet har du efter ökningen?' : 'Hur många procent av det gamla värdet finns kvar efter minskningen?', `100 % ${up ? '+' : '−'} ${p} % = ${up ? 100 + p : 100 - p} %. Skriv det som decimaltal.`],
      solution:`100 % ${up ? '+' : '−'} ${p} % = ${up ? 100 + p : 100 - p} % = ${fmt(f)}. ${up ? 'Större' : 'Mindre'} än 1 betyder ${up ? 'ökning' : 'minskning'}.`,
      wrongs:w }); },
  nyttVarde(){ const up = Math.random() < .5; let V, p, txt;
    if (up) { const c = pick([['En biljett till simhallen kostar', 'kr', 'Priset höjs med', 'Vad kostar den nu?', 80, 200], ['Ett busskort kostar', 'kr', 'Priset höjs med', 'Vad kostar det nu?', 300, 600], ['Biblioteket har', 'böcker', 'Antalet ökar med', 'Hur många böcker blir det?', 1000, 4000]]);
      do { V = 20 * rnd(c[4] / 20, c[5] / 20); p = pick([5, 10, 15, 20, 25]); } while ((V * p) % 100);
      txt = `${c[0]} ${numSp(V)} ${c[1]}. ${c[2]} ${p} %. ${c[3]}`; }
    else { const c = pick([['En ny cykel kostar', 'Efter ett år är den värd', 'mindre. Vad är den värd då?', 3000, 9000], ['En jacka kostar', 'På rean kostar den', 'mindre. Vad kostar den på rean?', 400, 1200]]);
      do { V = 100 * rnd(c[3] / 100, c[4] / 100); p = pick([10, 20, 25, 30, 40]); } while ((V * p) % 100);
      txt = `${c[0]} ${numSp(V)} kr. ${c[1]} ${p} % ${c[2]}`; }
    const f = up ? 1 + p / 100 : 1 - p / 100, ans = Math.round(V * f);
    return numQ({ prompt:txt, answer:ans,
      hints:['Vilken förändringsfaktor hör till förändringen?', `Faktorn är ${fmt(f)}. Räkna ${numSp(V)} · ${fmt(f)}.`],
      solution:`100 % ${up ? '+' : '−'} ${p} % = ${up ? 100 + p : 100 - p} % = ${fmt(f)}. ${numSp(V)} · ${fmt(f)} = ${numSp(ans)}.`,
      wrongs:[[V * p / 100, `${numSp(V * p / 100)} är förändringen. Vad blir det nya värdet?`], [Math.round(V * (up ? 1 - p / 100 : 1 + p / 100)), `Är det en ökning eller en minskning? Ska det nya värdet bli större eller mindre?`], [up ? V + p : V - p, `Du ${up ? 'lade till' : 'drog bort'} ${p}. Men förändringen är ${p} procent. Vilken förändringsfaktor passar?`]] }); },
  tolka(){ const up = Math.random() < .5, p = pick([4, 5, 8, 12, 15, 20, 25, 30, 40, 60]), f = up ? 1 + p / 100 : 1 - p / 100;
    const opts = up ? [`Ökat med ${p} %`, `Minskat med ${p} %`, `Ökat med ${100 + p} %`] : [`Minskat med ${p} %`, `Ökat med ${p} %`, `Minskat med ${100 - p} %`];
    return choiceQ({ instr:'Välj det som har hänt.', prompt:`Ett pris multipliceras med förändringsfaktorn ${fmt(f)}. Hur har priset förändrats?`, options:opts, answer:opts[0],
      hints:['Är faktorn större eller mindre än 1? Vad betyder det?', `${fmt(f)} = ${Math.round(f * 100)} % av det gamla priset. Hur långt är det från 100 %?`],
      solution:`${fmt(f)} = ${Math.round(f * 100)} %. Det är ${p} procentenheter ${up ? 'mer' : 'mindre'} än 100 %, så priset har ${up ? 'ökat' : 'minskat'} med ${p} %.`,
      diagnose: raw => /1\d\d|[2-9]\d %/.test(raw) && raw !== opts[0] ? `Det nya priset är ${Math.round(f * 100)} % av det gamla. Hur stor är skillnaden mot 100 %?` : `Är ${fmt(f)} större eller mindre än 1? Har priset blivit högre eller lägre?` }); },
  vilkenUtrakning(){ const up = Math.random() < .5, p = pick([5, 10, 15, 20, 25, 30, 40]), V = 20 * rnd(4, 30);
    const opt = [`${numSp(V)} · ${fmt(1 + p / 100)}`, `${numSp(V)} · ${fmt(1 - p / 100)}`, `${numSp(V)} · ${fmt(p / 100)}`], ratt = up ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj den uträkning som ger det nya priset direkt.', prompt:`En vara kostar ${numSp(V)} kr. Priset ${up ? 'höjs' : 'sänks'} med ${p} %. Vilken uträkning ger det nya priset på en gång?`, options:opt, answer:ratt,
      hints:[`Hur många procent av det gamla priset är det nya priset?`, `100 % ${up ? '+' : '−'} ${p} % = ${up ? 100 + p : 100 - p} %. Skriv det som decimaltal.`],
      solution:`Det nya priset är ${up ? 100 + p : 100 - p} % av det gamla. Förändringsfaktorn är ${fmt(up ? 1 + p / 100 : 1 - p / 100)}, så ${ratt} = ${numSp(Math.round(V * (up ? 1 + p / 100 : 1 - p / 100) * 100) / 100)} kr.`,
      diagnose: raw => raw === opt[2] ? `${numSp(V)} · ${fmt(p / 100)} ger förändringen i kronor, inte det nya priset. Vilken faktor ger det nya priset direkt?` : `Ska priset bli högre eller lägre? Ska faktorn då vara större eller mindre än 1?` }); },

  /* Spår 2 */
  flerAr(){ for (;;) {
      const up = Math.random() < .5, p = up ? pick([5, 10, 20]) : pick([10, 20, 25]), n = pick([2, 3]), f = up ? 1 + p / 100 : 1 - p / 100;
      const V = up ? 100 * rnd(20, 150) : 100 * rnd(20, 120), ans = V * f ** n;
      if (Math.abs(ans - Math.round(ans)) > 1e-6) continue;
      const lin = Math.round(V * (1 + (up ? 1 : -1) * n * p / 100)), ett = Math.round(V * f);
      if (lin === Math.round(ans)) continue;
      const prompt = up ? `En ort har ${numSp(V)} invånare. Antalet växer med ${p} % per år. Hur många invånare finns det efter ${n} år?` : `En ny cykel kostar ${numSp(V)} kr. Den tappar ${p} % i värde varje år. Vad är den värd efter ${n} år?`;
      const steg = []; let v = V; for (let i = 1; i <= n; i++) { const nv = Math.round(v * f * 1e6) / 1e6; steg.push(`År ${i}: ${numSp(v)} · ${fmt(f)} = ${numSp(nv)}`); v = nv; }
      return numQ({ prompt, answer:Math.round(ans),
        hints:['Vilket värde är det gamla värdet år två? Multiplicera med förändringsfaktorn en gång för varje år.', `Faktorn är ${fmt(f)}. Räkna ${numSp(V)} · ${Array(n).fill(fmt(f)).join(' · ')}.`],
        solution:`Förändringsfaktorn är ${fmt(f)}. ${cap(steg.join('. '))}.`,
        wrongs:[[lin, `Du räknade ${n} · ${p} % på det första värdet. Men varje år räknas procenten på det nya värdet. Hur många gånger ska du gångra med faktorn?`], [ett, 'Det är värdet efter ett år. Hur många år frågar uppgiften om?']] }); } },
  hittaFaktor(){ let a, p, up; do { a = 50 * rnd(2, 12); p = rnd(2, 40); up = Math.random() < .5; } while ((a * p) % 100);
    const d = a * p / 100, ny = up ? a + d : a - d, ff = r4(ny / a);
    const c = pick([[`Ett pris går från ${a} kr till ${ny} kr.`], [`En klubb går från ${a} till ${ny} medlemmar.`]]);
    return numQ({ instr:FAKTOR_INSTR, prompt:`${c[0]} Vilken är förändringsfaktorn?`, answer:ff,
      hints:['Förändringsfaktorn är det nya värdet delat med det gamla.', `Räkna ${ny} : ${a}.`],
      solution:`${ny} : ${a} = ${fmt(ff)}. Det är en ${up ? 'ökning' : 'minskning'} med ${p} %.`,
      wrongs:[[r4(Math.round(a / ny * 100) / 100), 'Du delade det gamla med det nya. Vilket värde ska stå först?'], [r4(a / ny), 'Du delade det gamla med det nya. Vilket värde ska stå först?'], [r4(d / a), `${fmt(r4(d / a))} är förändringen som decimaltal. Vad blir det nya värdet delat med det gamla?`]] }); },
  tvaGanger(){ const up = Math.random() < .5, p = pick([10, 20, 30, 50]), f = up ? 1 + p / 100 : 1 - p / 100, tot = Math.round(Math.abs(f * f - 1) * 100);
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett pris ${up ? 'höjs' : 'sänks'} med ${p} % två år i rad. Med hur många procent har priset ${up ? 'höjts' : 'sänkts'} totalt?`, answer:tot,
      hints:['Förändringsfaktorn för ett år, gånger förändringsfaktorn för nästa år. Vad blir det?', `${fmt(f)} · ${fmt(f)} = ${fmt(r4(f * f))}.`],
      solution:`${fmt(f)} · ${fmt(f)} = ${fmt(r4(f * f))} = ${Math.round(f * f * 100)} %. Priset har ${up ? 'höjts' : 'sänkts'} med ${tot} %, inte ${2 * p} %, eftersom det andra året räknas på ett nytt värde.`,
      wrongs:[[2 * p, `Det andra året räknas procenten på det nya priset, inte det första. Vad blir ${fmt(f)} · ${fmt(f)}?`]] }); },
  helaFaktor(){ let p, q; do { p = pick([10, 20, 25, 30, 50]); q = pick([10, 20, 25, 30, 50]); } while (p === q);
    const hojForst = Math.random() < .5, f1 = 1 + p / 100, f2 = 1 - q / 100, ans = r4(f1 * f2);
    const txt = hojForst ? `höjs först med ${p} % och sänks sedan med ${q} %` : `sänks först med ${q} % och höjs sedan med ${p} %`;
    return numQ({ instr:FAKTOR_INSTR, prompt:`Ett pris ${txt}. Vilken förändringsfaktor gäller för hela förändringen?`, answer:ans,
      hints:['Vilken faktor har varje förändring? Vad gör du med dem?', `Faktorerna är ${fmt(f1)} och ${fmt(f2)}. Multiplicera dem.`],
      solution:`${fmt(f1)} · ${fmt(f2)} = ${fmt(ans)}. ${ans > 1 ? `Priset har ökat med ${Math.round((ans - 1) * 10000) / 100} %` : ans < 1 ? `Priset har minskat med ${Math.round((1 - ans) * 10000) / 100} %` : 'Priset är som från början'}.`.replace(/(\d)\.(\d)/g, '$1,$2'),
      wrongs:[[r4(1 + (p - q) / 100), `Du räknade ${p} % − ${q} %. Men den andra förändringen räknas på ett nytt värde. Vad blir faktorerna gånger varandra?`], [r4(f1 + f2), 'Faktorerna ska multipliceras, inte adderas. Vad blir de gånger varandra?']] }); },

  /* Spår 3 */
  narPasserar(){ for (;;) {
      const N = pick([4000, 5000, 8000, 10000, 20000]), p = pick([2, 3, 4, 5]), r = pick([1.2, 1.25, 1.5]), M = N * r, f = 1 + p / 100;
      let n = 0; while (N * f ** n <= M) n++;
      const fore = N * f ** (n - 1), efter = N * f ** n;
      if (efter / M < 1.003 || M / fore < 1.003) continue;
      const lin = Math.ceil((r - 1) * 100 / p);
      return numQ({ instr:'Skriv antalet hela år.', prompt:`En ort har ${numSp(N)} invånare. Antalet växer med ${p} % per år. Efter hur många år har orten för första gången fler än ${numSp(M)} invånare?`, answer:n,
        hints:[`Förändringsfaktorn är ${fmt(f)}. Pröva: hur många invånare finns efter till exempel 5 år? Räkna ${numSp(N)} · ${fmt(f)}⁵.`, `Pröva fler år tills antalet blir större än ${numSp(M)}. Kontrollera också året före.`],
        solution:`${numSp(N)} · ${fmt(f)}${supStr(n - 1)} ≈ ${numSp(Math.round(fore))}, vilket inte räcker. ${numSp(N)} · ${fmt(f)}${supStr(n)} ≈ ${numSp(Math.round(efter))}, vilket är fler än ${numSp(M)}. Svaret är ${n} år.`,
        wrongs:lin !== n ? [[lin, `Du räknade som om orten växer med lika många invånare varje år. Men ${p} % räknas på ett större tal varje år. Vad blir det om du gångrar med förändringsfaktorn ett år i taget?`]] : [] }); } },
  baklanges(){ for (;;) {
      const p = pick([10, 20, 25]), V0 = 100 * rnd(30, 120), f = 1 - p / 100, V2 = V0 * f * f;
      if (Math.abs(V2 - Math.round(V2)) > 1e-6) continue;
      const fel = Math.round(V2 * (1 + p / 100) ** 2);
      return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`En cykel tappar ${p} % i värde varje år. Efter två år är den värd ${numSp(V2)} kr. Vad kostade den ny?`, answer:V0,
        hints:[`Nytt värde = det gamla · ${fmt(f)} · ${fmt(f)}. Hur kommer du tillbaka?`, `Dela ${numSp(V2)} med ${fmt(f)} två gånger, eller med ${fmt(r4(f * f))}.`],
        solution:`Värdet efter två år = ny · ${fmt(f)} · ${fmt(f)} = ny · ${fmt(r4(f * f))}. ${numSp(V2)} : ${fmt(r4(f * f))} = ${numSp(V0)} kr. Kontroll: ${numSp(V0)} · ${fmt(f)} · ${fmt(f)} = ${numSp(V2)}.`,
        wrongs:[[fel, `Du lade till ${p} % två gånger. Men procenten räknas på det högre, gamla värdet. Vad blir det om du delar med förändringsfaktorn i stället?`], [Math.round(V2 / f), 'Det är värdet efter ett år. Hur gick det året innan?']] }); } },
  tillbaka(){ const fall = pick([[false, 20, 25], [false, 50, 100], [false, 60, 150], [false, 75, 300], [false, 80, 400], [true, 25, 20], [true, 100, 50], [true, 60, 37.5], [true, 150, 60], [true, 300, 75]]);
    const [upForst, p, q] = fall, f = upForst ? 1 + p / 100 : 1 - p / 100, ord1 = upForst ? 'höjs' : 'sänks', ord2 = upForst ? 'sänkas' : 'höjas';
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett pris ${ord1} med ${p} %. Med hur många procent måste det nya priset ${ord2} för att bli som förut?`, answer:q,
      hints:[`Förändringsfaktorn är ${fmt(f)}. Vilket tal ska du multiplicera med för att komma tillbaka till 1?`, `Räkna 1 : ${fmt(f)} och jämför med 1.`],
      solution:`1 : ${fmt(f)} = ${fmt(r4(1 / f))}. Det är en ${upForst ? 'sänkning' : 'höjning'} med ${fmt(q)} %. Det blir inte ${p} %, eftersom ${upForst ? 'sänkningen' : 'höjningen'} räknas på det nya priset.`,
      wrongs:[[p, `Den andra förändringen räknas på det nya priset, som är ${upForst ? 'högre' : 'lägre'}. Vad blir 1 : ${fmt(f)}?`]] }); },
  hojSank(){ const p = pick([10, 20, 30, 40, 50]), hojForst = Math.random() < .5, ans = p * p / 100, f = r4((1 + p / 100) * (1 - p / 100));
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett pris ${hojForst ? `höjs först med ${p} % och sänks sedan med ${p} %` : `sänks först med ${p} % och höjs sedan med ${p} %`}. Med hur många procent har priset minskat totalt?`, answer:ans,
      hints:['Skriv förändringsfaktorerna och multiplicera dem.', `${fmt(1 + p / 100)} · ${fmt(1 - p / 100)} = ?`],
      solution:`${fmt(1 + p / 100)} · ${fmt(1 - p / 100)} = ${fmt(f)} = ${fmt(f * 100)} %. Priset har minskat med ${fmt(ans)} %. Ordningen spelar ingen roll, eftersom faktorerna multipliceras.`,
      wrongs:[[0, 'Den andra förändringen räknas på ett annat värde än den första. Vad blir faktorerna gånger varandra?']] }); }
};

/* ---------- Ny del: Fart, kilopris och andra jämförelser (matematik-ak8-harledda-enheter) ---------- */
const NAMNE = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira'];
const r2e = x => Math.round(x * 100) / 100;
const kr = x => numSp(x);
/* Varor med rimliga kilopriser i kr/kg */
const VAROR = [['äpplen',20,40],['potatis',10,20],['ris',20,40],['morötter',12,24],['bananer',20,32],['pasta',18,36]];
const tim = x => x === 1 ? '1 timme' : `${fmt(x)} timmar`;
const HE = {
  /* Spår 1 */
  kilopris(){ const [v, a, b] = pick(VAROR), p = rnd(a, b), n = rnd(2,6), T = p * n;
    return numQ({ instr:'Svara i kr/kg, bara talet.', prompt:`${n} kg ${v} kostar ${kr(T)} kr. Vad är priset per kilo?`, answer:p,
      hints:['Vad ska du ha ett av, enligt enheten kr/kg?', `Dela priset med antalet kilo: ${kr(T)} : ${n}.`],
      solution:`${kr(T)} : ${n} = ${p}. Priset är ${p} kr/kg.`, wrongs:[[T * n, `Du har gångrat. Ska 1 kg kosta mer eller mindre än ${n} kg?`]] }); },
  fartHel(){ const [vem, lo, hi] = pick([['En cyklist cyklar',12,24],['En bil kör',50,90],['Ett tåg kör',90,180],['En båt kör',10,30]]), v = rnd(lo, hi), h = rnd(2,5), s = v * h;
    return numQ({ instr:'Svara i km/h, bara talet.', prompt:`${vem} ${s} km på ${h} timmar. Vad är medelfarten?`, answer:v,
      hints:['Vad betyder km/h? Hur långt kommer man på en timme?', `Dela sträckan med tiden: ${s} : ${h}.`],
      solution:`${s} : ${h} = ${v}. Medelfarten är ${v} km/h.`, wrongs:[[s * h, `Kommer man längre på 1 timme än på ${h} timmar? Vilket räknesätt passar?`]] }); },
  msTillKmh(){ const m = pick([2,3,4,5,6,8,10,15,20,25,30]), ans = r2e(m * 3.6);
    return numQ({ instr:'Svara i km/h, bara talet.', prompt:`Hur många km/h är ${m} m/s?`, answer:ans,
      hints:['Blir talet större eller mindre när du går från m/s till km/h?', `1 m/s är 3,6 km/h. Räkna ${m} · 3,6.`],
      solution:`1 m/s = 3,6 km/h. ${m} · 3,6 = ${fmt(ans)} km/h.`, wrongs:[[r2e(m / 3.6), 'Du har delat med 3,6. Ska talet i km/h bli större eller mindre än talet i m/s?']] }); },
  billigast(){ const [v, a, b] = pick(VAROR); let p, q, n, m; const lika = Math.random() < 0.15; do { p = rnd(a, b); q = lika ? p : rnd(a, b); n = rnd(2,3); m = rnd(4,6); } while (!lika && p === q);
    const O = ['Påse A','Påse B','Lika'], ratt = p < q ? O[0] : q < p ? O[1] : O[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Påse A har ${n} kg ${v} och kostar ${p * n} kr. Påse B har ${m} kg ${v} och kostar ${q * m} kr. Vilken har lägst jämförpris?`, options:O, answer:ratt,
      hints:['Vad behöver du veta om båda påsarna innan du kan jämföra dem?', `Räkna ut vad 1 kg kostar i varje påse: ${p * n} : ${n} och ${q * m} : ${m}.`],
      solution:`Påse A: ${p * n} : ${n} = ${p} kr/kg. Påse B: ${q * m} : ${m} = ${q} kr/kg. ${ratt === 'Lika' ? 'Jämförpriset är lika.' : `${ratt} har lägst jämförpris.`}`,
      diagnose: () => `Räkna ut vad 1 kg kostar i varje påse. Vad blir ${p * n} : ${n} och ${q * m} : ${m}?` }); },

  /* Spår 2 */
  kmhTillMs(){ const m = pick([5,10,15,20,25,30,35,12.5,7.5]), k = r2e(m * 3.6);
    return numQ({ instr:'Svara i m/s, bara talet.', prompt:`Hur många m/s är ${fmt(k)} km/h?`, answer:m,
      hints:['Är talet i m/s större eller mindre än talet i km/h för samma fart?', `Dela med 3,6: ${fmt(k)} : 3,6.`],
      solution:`${fmt(k)} : 3,6 = ${fmt(m)} m/s. Kontroll: ${fmt(m)} · 3,6 = ${fmt(k)}.`, wrongs:[[r2e(k * 3.6), 'Du har gångrat med 3,6. Vilket tal ska vara störst, det i km/h eller det i m/s?']] }); },
  minuter(){ const [min, tim] = pick([[15,0.25],[30,0.5],[45,0.75],[20,null],[10,null],[90,1.5]]), g = 60 / min; const v = pick([12,15,18,24,30,36,48,60].filter(x => Number.isInteger(x / g) || (tim && Number.isInteger(x * tim * 2)))), s = r2e(v / g), vem = v <= 24 ? pick(['En cyklist cyklar','En cykelgrupp cyklar','En elev cyklar']) : pick(['En buss kör','En bil kör']);
    return numQ({ instr:'Svara i km/h, bara talet.', prompt:`${vem} ${fmt(s)} km på ${min} minuter. Vad är medelfarten?`, answer:v,
      hints:[`Enheten är km per timme. Hur många minuter är en timme, och hur lång del av den är ${min} minuter?`, Number.isInteger(g) ? `På en timme ryms ${min} minuter ${g} gånger. Räkna ${g} · ${fmt(s)}.` : `${min} minuter är ${fmt(tim)} timmar. Räkna ${fmt(s)} : ${fmt(tim)}.`],
      solution:Number.isInteger(g) ? `På en timme ryms ${min} minuter ${g} gånger. ${g} · ${fmt(s)} = ${v} km/h.` : `${min} minuter är ${fmt(tim)} timmar. ${fmt(s)} : ${fmt(tim)} = ${v} km/h.`,
      wrongs:[[r2e(s / min), 'Det är km per minut. Hur långt blir det på en hel timme?'],[r2e(s / (min / 100)), `${min} minuter är inte 0,${min} timmar. Hur stor del av 60 minuter är det?`],[s, 'Så långt är sträckan. Hur långt blir det på en hel timme?']] }); },
  gram(){ const [v, a, b] = pick([['nötter',100,200],['ost',100,160],['kex',50,100],['russin',60,120],['te',300,500]]), g = v === 'te' ? pick([50,100,200]) : pick([200,250,400,500]); let p; do { p = 5 * rnd(a / 5, b / 5); } while (!Number.isInteger(p * g / 1000)); const T = p * g / 1000;
    return numQ({ instr:'Svara i kr/kg, bara talet.', prompt:`${g} g ${v} kostar ${T} kr. Vad är jämförpriset?`, answer:p,
      hints:[`Hur många gram är 1 kg? Hur många gånger ryms ${g} g i det?`, `${g} g ryms ${fmt(1000 / g)} gånger i 1 000 g. Räkna ${fmt(1000 / g)} · ${T}.`],
      solution:`${g} g = ${fmt(g / 1000)} kg. ${T} : ${fmt(g / 1000)} = ${p} kr/kg. Du kan också räkna ${fmt(1000 / g)} · ${T} = ${p}.`,
      wrongs:[[r2e(T * g / 1000), `Du har gångrat med ${fmt(g / 1000)}. Ska ett helt kilo kosta mer eller mindre än ${T} kr?`]] }); },
  snabbast(){ let m, k, d; do { m = rnd(4,20); k = 2 * rnd(8,36); d = r2e(m * 3.6) - k; } while (Math.abs(d) < 2 || Math.abs(d) > 14);
    const A = `${m} m/s`, B = `${k} km/h`, L = 'De är lika snabba', ratt = d > 0 ? A : B;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vilken fart är högst: ${A} eller ${B}?`, options:[A, B, L], answer:ratt,
      hints:['Går det att jämföra talen direkt? Vad måste vara lika?', `Räkna om ${m} m/s till km/h: ${m} · 3,6.`],
      solution:`${m} · 3,6 = ${fmt(r2e(m * 3.6))} km/h. Det är ${d > 0 ? 'mer' : 'mindre'} än ${k} km/h, så ${ratt} är högst.`,
      diagnose: () => `Räkna om till samma enhet först. Vad är ${m} m/s i km/h?` }); },

  /* Spår 3 */
  medelfart(){ const [v1, v2, s] = pick([[30,15,15],[20,30,30],[60,40,60],[60,120,60],[12,6,6],[15,10,15],[20,5,10],[60,90,90],[80,120,120]]), t = s / v1 + s / v2, ans = r2e(2 * s / t), N = pick(NAMNE), vem = Math.max(v1, v2) <= 30 ? `${N} cyklar` : 'En buss kör', bil = Math.max(v1, v2) > 90 ? 'Ett tåg kör' : vem;
    return numQ({ instr:'Svara i km/h, bara talet.', prompt:`${bil} ${s} km i farten ${v1} km/h och sedan samma väg tillbaka i ${v2} km/h. Vad är medelfarten för hela resan?`, answer:ans,
      hints:['Medelfart är hela sträckan delad med hela tiden. Hur lång tid tar resan dit, och hur lång tid tar resan tillbaka?', `Dit: ${s} : ${v1} = ${tim(s / v1)}. Tillbaka: ${s} : ${v2} = ${tim(s / v2)}. Hur lång är hela sträckan?`],
      solution:`Dit tar det ${tim(s / v1)} och tillbaka ${tim(s / v2)}. Hela resan är ${2 * s} km på ${tim(t)}. ${2 * s} : ${fmt(t)} = ${fmt(ans)} km/h. Det är lägre än ${fmt((v1 + v2) / 2)}, eftersom resan i den lägre farten tar längre tid.`,
      wrongs:[[(v1 + v2) / 2, 'Det är medelvärdet av farterna. Tar resan dit och resan tillbaka lika lång tid?'],[r2e(s / t), 'Du har bara räknat med en väg. Hur lång är hela sträckan?']] }); },
  sekunder(){ const m = pick([5,10,15,20,25]), k = m * 3.6, t = rnd(4,20), s = m * t, vem = m <= 5 ? 'En cyklist cyklar' : m <= 10 ? 'En moped kör' : 'En bil kör';
    return numQ({ instr:'Svara i sekunder, bara talet.', prompt:`${vem} ${fmt(k)} km/h. Hur många sekunder tar det att komma ${s} m?`, answer:t,
      hints:['Sträckan är i meter och svaret ska vara i sekunder. Vilken enhet för farten passar då?', `${fmt(k)} km/h är ${fmt(k)} : 3,6 = ${m} m/s. Hur många sekunder tar ${s} m?`],
      solution:`${fmt(k)} : 3,6 = ${m} m/s. ${s} : ${m} = ${t} sekunder.`, wrongs:[[r2e(s / k), 'Du har delat meter med km/h. Vad blir farten i m/s?']] }); },
  kampanj(){ const v = pick([['juice','liter','flaska',2,'flaskor'],['yoghurt','kg','burk',1,'burkar'],['müsli','kg','påse',1,'påsar'],['flytande tvål','liter','flaska',1,'flaskor']]); let p, n, x, A, B; do { p = rnd(20,45); n = 3; x = 5 * rnd(10,24); A = r2e(x / n / v[3]); B = p; } while (x % (n * v[3]) !== 0 || Math.abs(A - B) < 2 || Math.abs(A - B) > 9 || x >= 3 * v[3] * 60);
    const O = ['Erbjudandet','Storpacket','Lika'], ratt = A < B ? O[0] : O[1], stor = pick([4,5]);
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Erbjudandet är 3 ${v[4]} ${v[0]} för ${x} kr. Varje ${v[2]} är på ${v[3]} ${v[1]}. Storpacket är på ${stor} ${v[1]} och kostar ${stor * p} kr. Vilket köp har lägst jämförpris?`, options:O, answer:ratt,
      hints:[`Hur mycket får du i varje köp, räknat i ${v[1]}?`, `Erbjudandet är ${3 * v[3]} ${v[1]} för ${x} kr. Storpacket är ${stor} ${v[1]} för ${stor * p} kr. Vad kostar 1 ${v[1]}?`],
      solution:`Erbjudandet: ${x} : ${3 * v[3]} = ${fmt(A)} kr/${v[1]}. Storpacket: ${stor * p} : ${stor} = ${p} kr/${v[1]}. ${ratt} har lägst jämförpris.`,
      diagnose: () => `Räkna ut vad 1 ${v[1]} kostar i varje köp. Hur många ${v[1]} får du för ${x} kr?` }); },
  granska(){ const t = rnd(0,3), N = pick(NAMNE), m = pick([5,10,15,20,25]), k = m * 3.6, km = pick([12,15,18,24]);
    const O = ['Räknesättet är fel','Tiden är fel omräknad','Talen är delade åt fel håll','Allt stämmer'];
    const F = [[`${N} räknar om ${k} km/h till m/s: ${k} · 3,6 = ${fmt(r2e(k * 3.6))} m/s.`, `Från km/h till m/s ska man dela: ${k} : 3,6 = ${m} m/s.`],
      [`${N} cyklar ${fmt(km / 4)} km på 15 minuter och räknar: ${fmt(km / 4)} : 0,15 = ${fmt(r2e(km / 4 / 0.15))} km/h.`, `15 minuter är 0,25 timmar. ${fmt(km / 4)} : 0,25 = ${km} km/h.`],
      [`${N} köper 4 kg äpplen för ${4 * (km + 8)} kr och räknar: 4 : ${4 * (km + 8)}. ${N} säger att svaret är priset i kr/kg.`, `Priset ska delas med vikten: ${4 * (km + 8)} : 4 = ${km + 8} kr/kg.`],
      pick([[`${N} räknar om ${m} m/s till km/h: ${m} · 3,6 = ${k} km/h.`, `Från m/s till km/h gångrar man med 3,6. ${m} · 3,6 = ${k}.`],[`${N} cyklar ${km / 2} km på 30 minuter och räknar: ${km / 2} : 0,5 = ${km} km/h.`, `30 minuter är 0,5 timmar, och ${km / 2} : 0,5 = ${km}.`]])][t];
    return choiceQ({ instr:'Granska uträkningen. Välj det som stämmer.', prompt:F[0], options:O, answer:O[t],
      hints:['Läs enheten i svaret högt. Vad ska delas med vad?', 'Kontrollera i tur och ordning: är rätt sak delad, är tiden rätt omräknad och passar räknesättet?'],
      solution:`${O[t]}. ${F[1]}`, diagnose: () => 'Räkna om uppgiften själv. Får du samma sak i varje steg?' }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  vadKanDu:[
    { del:'matematik-ak8-funktioner', spar:1, uppgift:F.kostnad },
    { del:'matematik-ak8-forandringsfaktor', spar:1, uppgift:FF.skrivFaktor },
    { del:'matematik-ak8-harledda-enheter', spar:1, uppgift:HE.fartHel },
    { del:'matematik-ak8-funktioner', spar:2, uppgift:F.startFranTabell },
    { del:'matematik-ak8-forandringsfaktor', spar:2, uppgift:FF.flerAr },
    { del:'matematik-ak8-harledda-enheter', spar:2, uppgift:HE.kmhTillMs },
    { del:'matematik-ak8-funktioner', spar:3, uppgift:F.likaKostnad },
    { del:'matematik-ak8-forandringsfaktor', spar:3, uppgift:FF.tillbaka }
  ],
  delar:{
    'matematik-ak8-funktioner':{
      titel:'Vad är en funktion?',
      forklaring:[
        'En [[funktion]] är ett samband där varje x-värde ger exakt ett y-värde.',
        'Samma samband kan visas på tre sätt: i en [[tabell]], som en [[graf]] och som en [[formel]]. Att hyra en kajak för 50 kr plus 25 kr per timme blir formeln y = 25x + 50.',
        'Talet som står ensamt, 50, är [[startvärdet]]. Där börjar grafen på y-axeln. Talet framför x, 25, är [[förändringen]]: hur mycket y ökar när x ökar med 1.'
      ],
      exempel:{ titel:'Exempel: y = 25x + 50', steg:['Tabell: 0 timmar 50 kr, 1 timme 75 kr, 2 timmar 100 kr.','Graf: en rak linje som börjar vid 50 på y-axeln och går upp 25 för varje timme.','6 timmar: y = 25 · 6 + 50 = 150 + 50 = 200 kr.'] },
      ord:{
        'funktion':'Ett samband där varje x ger exakt ett y.',
        'tabell':'Rader och kolumner som visar x och y bredvid varandra.',
        'graf':'En bild av sambandet i ett koordinatsystem.',
        'formel':'En regel med bokstäver, till exempel y = 25x + 50.',
        'startvärdet':'Värdet på y när x = 0. Där börjar grafen på y-axeln.',
        'förändringen':'Hur mycket y ökar (eller minskar) när x ökar med 1.'
      },
      antal:8,
      spar:{
        1:[F.vilkenFormel, F.kostnad, F.lasGraf, F.tolkaTal],
        2:[F.jamforTva, F.korsning, F.arFunktion, F.startFranTabell],
        3:[F.storaVarden, F.likaKostnad, F.inteFunktion, F.baklanges]
      },
      skriv:{
        uppgift:'Kajak A kostar y = 25x + 50 och kajak B kostar y = 35x, där x är antalet timmar. Du ska hyra en kajak en eftermiddag. Välj kajak och motivera med en tabell eller en uträkning. Förklara också vad talen i formlerna betyder.',
        checklista:['Har du räknat ut vad båda kajakerna kostar för några olika tider?','Har du skrivit när de kostar lika mycket?','Har du förklarat vad 25, 50 och 35 betyder?','Har du skrivit vilken kajak du väljer och varför?'],
        exempel:'Du kan börja så här: ”En eftermiddag är ungefär … timmar. Då kostar kajak A …”',
        modell:{
          1:'En eftermiddag är ungefär 4 timmar. Kajak A kostar 25 · 4 + 50 = 150 kr. Kajak B kostar 35 · 4 = 140 kr. Jag väljer kajak B. 50 är startavgiften för A, 25 och 35 är priset per timme.',
          2:'I formeln för A är 50 startavgiften och 25 priset per timme. B har ingen startavgift men kostar 35 kr per timme. Efter 5 timmar kostar båda 175 kr. Om eftermiddagen är 4 timmar kostar A 150 kr och B 140 kr, så B är billigast. Om jag paddlar längre än 5 timmar blir A billigast.',
          3:'B kostar 10 kr mer per timme men har ingen startavgift på 50 kr. Därför tar det 50 : 10 = 5 timmar innan B har kostat lika mycket som A: 175 kr. Där korsas graferna. Kortare än 5 timmar är B billigast, längre är A billigast. En eftermiddag på 3–4 timmar gör att jag väljer B. Men om det är osäkert hur länge vi paddlar kan A vara tryggare, eftersom A blir billigare ju längre vi är ute.'
        }
      }
    },
    'matematik-ak8-forandringsfaktor':{
      titel:'Förändringsfaktor',
      forklaring:[
        '[[Förändringsfaktorn]] är det nya värdet i [[procent]] av det gamla, skrivet som decimaltal.',
        'En [[ökning]] med 5 % ger 105 % = 1,05. En [[minskning]] med 30 % ger 70 % = 0,70. Större än 1 betyder ökning, mindre än 1 minskning.',
        'Nytt värde = gammalt värde · förändringsfaktor. Vid [[upprepad förändring]] multiplicerar du med faktorn en gång för varje gång.'
      ],
      exempel:{ titel:'Exempel: en cykel för 5 000 kr tappar 20 % i värde varje år', steg:['100 % − 20 % = 80 % = 0,80.','Efter ett år: 5 000 · 0,80 = 4 000 kr.','Efter två år: 4 000 · 0,80 = 3 200 kr, eller direkt 5 000 · 0,80 · 0,80 = 3 200 kr.'] },
      ord:{
        'förändringsfaktorn':'Talet du multiplicerar med för att få det nya värdet direkt.',
        'procent':'Hundradelar. 100 % är hela det gamla värdet, alltså 1.',
        'ökning':'När något blir mer. Faktorn är större än 1.',
        'minskning':'När något blir mindre. Faktorn är mindre än 1.',
        'upprepad förändring':'Samma förändring flera gånger efter varandra, till exempel varje år.'
      },
      antal:8,
      spar:{
        1:[FF.skrivFaktor, FF.nyttVarde, FF.tolka, FF.vilkenUtrakning],
        2:[FF.flerAr, FF.hittaFaktor, FF.tvaGanger, FF.helaFaktor],
        3:[FF.narPasserar, FF.baklanges, FF.tillbaka, FF.hojSank]
      }
    },
    'matematik-ak8-harledda-enheter':{
      titel:'Fart, kilopris och andra jämförelser',
      forklaring:[
        'En [[härledd enhet]] är två enheter som hör ihop genom en division. Strecket läses ”[[per]]”: 80 km/h är 80 km per timme och 30 kr/kg är 30 kr per kilo.',
        'Enheten visar hur du räknar. [[Fart]] i km/h är sträckan i km delad med tiden i timmar. [[Jämförpris]] i kr/kg är priset i kr delat med vikten i kg.',
        'För att jämföra måste enheterna vara lika. 1 m/s är 3,6 km/h. Gånga med 3,6 från m/s till km/h och dela med 3,6 från km/h till m/s.',
        '[[Medelfart]] är hela sträckan delad med hela tiden. Tänk på att 30 minuter är 0,5 timmar, inte 0,30.'
      ],
      exempel:{ titel:'Exempel: vad är snabbast, 7 m/s eller 24 km/h?', steg:['Enheterna är olika. Räkna om 7 m/s till km/h.','7 · 3,6 = 25,2 km/h.','25,2 km/h är mer än 24 km/h.','7 m/s är snabbast.'] },
      ord:{
        'härledd enhet':'En enhet som är bildad av andra enheter, till exempel km/h.',
        'per':'För varje. 20 kr per kilo är 20 kr för varje kilo.',
        'fart':'Hur långt något kommer på en viss tid.',
        'jämförpris':'Vad 1 kg eller 1 liter av en vara kostar.',
        'medelfart':'Hela sträckan delad med hela tiden.'
      },
      antal:8,
      spar:{
        1:[HE.kilopris, HE.fartHel, HE.msTillKmh, HE.billigast],
        2:[HE.kmhTillMs, HE.minuter, HE.gram, HE.snabbast],
        3:[HE.medelfart, HE.sekunder, HE.kampanj, HE.granska]
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* === OMRÅDE: problemlosning (matematik åk 8) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
/* Namn som inte slutar på s, så att genitiv blir rätt (Hibas, Omars) */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali','Kim','Bo','Cleo','Dani','Eli'];
const namn = () => pick(NAMN);
const tvaNamn = () => { const s = shuffle(NAMN); return [s[0], s[1]]; };
const BARA = 'Skriv svaret som ett tal.';
const st = (n, en, fler) => `${fmt(n)} ${n === 1 ? en : fler}`;
const r2 = x => Math.round(x * 100) / 100;
const ar10 = x => Math.round(x / 10) * 10;
/* Kvot med "≈" när den inte går jämnt ut */
const kvot = (a, b) => near(r2(a / b), a / b) ? `${numSp(a)} : ${fmt(b)} = ${fmt(a / b)}` : `${numSp(a)} : ${fmt(b)} ≈ ${fmt(r2(a / b))}`;
/* Tal avrundat till en värdesiffra: 360 000 -> 400 000 */
const enSiffra = x => { const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; };

/* ---------- Del 1: Granska en lösning (matematik-ak8-granska-losning) ---------- */
const FELTYP = { M:'Fel räknesätt eller formel', E:'Fel enhet', R:'Räknefel', T:'Svaret passar inte frågan' };

/* Lösningar med ett fel. Varje fall ger [text, feltyp, förklaring]. */
const FEL1 = [
  () => { let a, b; do { a = rnd(3, 6); b = rnd(3, 6); } while (a * b === 2 * (a + b)); const N = namn();
    return [`Ett rum är ${a} m långt och ${b} m brett. Golvlist ska sättas runt hela rummet. ${N} räknar ${a} · ${b} = ${a * b} och svarar: ”Det behövs ${a * b} m list.”`, 'M', `${a} · ${b} är arean, men listen går runt kanten. Rätt är omkretsen: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} m.`]; },
  () => { const n = rnd(6, 9), p = 5 * rnd(7, 13), d = pick([-10, 10, 20]), N = namn();
    return [`${n} biljetter kostar ${p} kr styck. ${N} räknar ${n} · ${p} = ${n * p + d} och svarar: ”Biljetterna kostar ${n * p + d} kr.”`, 'R', `Metoden är rätt, men ${n} · ${p} = ${n * p}.`]; },
  () => { const L = rnd(2, 4), c = pick([20, 25, 50]), N = namn();
    return [`Ett rep är ${L} m långt. Det ska klippas i bitar som är ${c} cm. ${N} räknar ${L} : ${c} = ${fmt(L / c)} och svarar: ”Det blir ${fmt(L / c)} bitar.”`, 'E', `${L} m och ${c} cm är olika enheter. ${L} m = ${100 * L} cm, och ${100 * L} : ${c} = ${100 * L / c} bitar.`]; },
  () => { const a = 5 * rnd(8, 20), b = 5 * rnd(4, 12), N = namn();
    return [`${N} köper en bok för ${a} kr och ett block för ${b} kr och betalar med 200 kr. Frågan är hur mycket ${N} får tillbaka. ${N} räknar ${a} + ${b} = ${a + b} och svarar: ”${a + b} kr.”`, 'T', `${a + b} kr är vad sakerna kostar, men frågan gäller växeln: 200 − ${a + b} = ${200 - a - b} kr.`]; }
];
const FEL2 = [
  () => { const p1 = pick([2, 4]), p2 = pick([6, 8, 10]), q = 10 * rnd(5, 15), N = namn(), ing = pick(['mjöl', 'ris', 'pasta']);
    return [`Ett recept för ${p1} personer behöver ${p1 * q} g ${ing}. ${N} ska laga mat till ${p2} personer och räknar ${p1 * q} + ${p2 - p1} = ${p1 * q + p2 - p1} g.`, 'M', `Mängden ska vara proportionell mot antalet personer. ${p1 * q} : ${p1} = ${q} g per person, och ${p2} · ${q} = ${p2 * q} g.`]; },
  () => { const m = 40 * rnd(3, 8), a = 4 * m, b = 5 * m, N = namn();
    return [`Ett pris går från ${a} kr till ${b} kr. ${N} räknar ${b - a} : ${b} = 0,2 och svarar: ”Priset har ökat med 20 %.”`, 'M', `Ökningen ska delas med det gamla priset: ${b - a} : ${a} = 0,25 = 25 %.`]; },
  () => { const h = rnd(13, 15), m1 = pick([40, 45, 50]), m2 = pick([10, 15, 20]), N = namn(), diff = 60 - m1 + m2, dec = 100 + m2 - m1;
    return [`Bussen går ${h}.${m1} och kommer fram ${h + 1}.${m2}. ${N} räknar ${h + 1},${m2} − ${h},${m1} = 0,${dec} och svarar: ”Resan tar ${dec} minuter.”`, 'E', `En timme har 60 minuter, inte 100. Från ${h}.${m1} till ${h + 1}.00 är det ${60 - m1} minuter, och sedan ${m2} till: ${diff} minuter.`]; },
  () => { const a = pick([300, 400, 500]), b = rnd(3, 6), N = namn();
    return [`Ett golv är ${a} cm långt och ${b} m brett. ${N} räknar ${a} · ${b} = ${numSp(a * b)} och svarar: ”Arean är ${numSp(a * b)} m².”`, 'E', `Båda måtten måste ha samma enhet. ${a} cm = ${a / 100} m, och ${a / 100} · ${b} = ${a / 100 * b} m².`]; },
  () => { const n = rnd(3, 6), L = pick([2.5, 1.5, 3.5]), N = namn(), fel = r2(n * L + pick([-1, 1]));
    return [`${N} ska köpa ${n} brädor som är ${fmt(L)} m långa. ${N} räknar ${n} · ${fmt(L)} = ${fmt(fel)} och svarar: ”Det blir ${fmt(fel)} m.”`, 'R', `Metoden är rätt, men ${n} · ${fmt(L)} = ${fmt(n * L)} m.`]; },
  () => { let N2, c; do { c = pick([40, 45, 50]); N2 = rnd(70, 230); } while (N2 % c === 0); const N = namn();
    return [`${N2} elever ska åka buss. Varje buss har ${c} platser. ${N} räknar ${kvot(N2, c)} och svarar: ”Det behövs ${fmt(r2(N2 / c))} bussar.”`, 'T', `Det går inte att beställa en del av en buss. Svaret ska avrundas uppåt: ${Math.ceil(N2 / c)} bussar.`]; }
];
function felQ(lista){ const typer = lista.map(fn => fn()[1]), valdTyp = pick([...new Set(typer)]), [text, typ, why] = pick(lista.filter((_, i) => typer[i] === valdTyp))(), andra = shuffle(Object.keys(FELTYP).filter(k => k !== typ)).slice(0, 2);
  return choiceQ({ instr:'Välj vilket slags fel det är.', prompt:text, options:[FELTYP[typ], ...andra.map(k => FELTYP[k])], answer:FELTYP[typ],
    hints:['Granska med tre frågor: Svarar lösningen på frågan? Stämmer varje steg, räkning, metod och enhet? Är svaret rimligt?', 'Räkna efter själv. Är det själva räkningen, metoden, enheten eller frågan som inte stämmer?'],
    solution:`${FELTYP[typ]}. ${why}`,
    diagnose: () => 'Inte riktigt. Räkna efter steget själv. Om räkningen stämmer, är det då metoden, enheten eller frågan?' }); }

const G = {
  /* Spår 1 */
  rimligt(){ const n1 = rnd(2, 4), p1 = rnd(85, 125), n2 = rnd(2, 4), p2 = rnd(25, 45), T = n1 * p1 + n2 * p2, typ = pick(['ratt', 'stor', 'liten']), N = namn();
    const svar = { ratt:T, stor:(n1 + n2) * (p1 + p2), liten:p1 + p2 }[typ], ov = n1 * ar10(p1) + n2 * ar10(p2);
    const opts = { ratt:'Ja, svaret är rimligt', stor:'Nej, svaret är för stort', liten:'Nej, svaret är för litet' };
    return choiceQ({ instr:'Gör ett överslag och välj.', prompt:`${N} köper ${n1} fotbollar för ${p1} kr styck och ${n2} västar för ${p2} kr styck. ${N} räknar ut att allt kostar ${svar} kr. Är svaret rimligt?`,
      options:Object.values(opts), answer:opts[typ],
      hints:['Avrunda priserna till runda tal. Ungefär hur mycket kostar allt?', `Överslag: ${n1} · ${ar10(p1)} + ${n2} · ${ar10(p2)} = ${ov} kr. Ligger ${svar} kr nära det?`],
      solution:`Överslag: ${n1} · ${ar10(p1)} + ${n2} · ${ar10(p2)} = ${ov} kr. Rätt uträkning: ${n1} · ${p1} + ${n2} · ${p2} = ${n1 * p1} + ${n2 * p2} = ${T} kr. ${typ === 'ratt' ? `${N}s svar stämmer.` : `${N}s svar, ${svar} kr, är ${typ === 'stor' ? 'för stort' : 'för litet'}.`}`,
      diagnose: () => `Inte riktigt. Överslaget blir ungefär ${ov} kr. Vilket svar ligger nära det?` }); },
  listen(){ let a, b, k; do { a = pick([3, 3.5, 4, 4.5, 5, 6]); b = pick([2.5, 3, 3.5, 4, 4.5]); k = pick([20, 25, 30, 40]); } while (a === b || !near(r2(a * b * k), Math.round(a * b * k)) || near(a * b, 2 * (a + b)));
    const N = namn(), fel = a * b * k, ans = 2 * (a + b) * k;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Ett rum är ${fmt(a)} m långt och ${fmt(b)} m brett. Golvlist ska sättas runt hela rummet och kostar ${k} kr per meter. ${N} räknar ${fmt(a)} · ${fmt(b)} = ${fmt(a * b)} och ${fmt(a * b)} · ${k} = ${numSp(fel)}. Svar: ${numSp(fel)} kr. Vad kostar listen egentligen?`, answer:ans,
      figure:FIG.rect(fmt(a), fmt(b), 'm'),
      hints:[`Vad mäter ${fmt(a)} · ${fmt(b)}, kanten eller golvet? Var ska listen sitta?`, `Listen går runt kanten: ${fmt(a)} + ${fmt(b)} + ${fmt(a)} + ${fmt(b)} = ${fmt(2 * (a + b))} m. Gånger ${k} kr.`],
      solution:`${N} räknade arean (m²), men listen behöver omkretsen (m). ${fmt(a)} + ${fmt(b)} + ${fmt(a)} + ${fmt(b)} = ${fmt(2 * (a + b))} m. ${fmt(2 * (a + b))} · ${k} = ${numSp(ans)} kr.`,
      wrongs:[[fel, `Det är ${N}s svar. Vad mäter ${fmt(a)} · ${fmt(b)}?`], [(a + b) * k, 'Du har bara räknat två av väggarna. Hur många väggar har rummet?']] }); },
  delar(){ let L, d; do { L = rnd(10, 30); d = pick([1.5, 2, 2.5, 3]); } while (near(L / d, Math.round(L / d)));
    const N = namn(), ner = Math.floor(L / d), ans = ner + 1;
    return numQ({ prompt:`Ett staket ska vara ${L} m långt. Det säljs i delar som är ${fmt(d)} m långa. ${N} räknar ${kvot(L, d)} och svarar: ”Det behövs ${ner} delar.” Hur många delar behövs?`, answer:ans,
      hints:[`Räcker ${ner} delar? Hur långt blir staketet då?`, `${ner} · ${fmt(d)} = ${fmt(ner * d)} m. Det är kortare än ${L} m.`],
      solution:`${ner} · ${fmt(d)} = ${fmt(ner * d)} m räcker inte. Det behövs en del till: ${ans} delar, som räcker till ${fmt(ans * d)} m. ${N} avrundade nedåt, men här ska man avrunda uppåt.`,
      wrongs:[[ner, `Det är ${N}s svar. Hur långt blir staketet med ${ner} delar?`], [r2(L / d), 'Det är svaret i matematiken. Kan man köpa en del av en del?']] }); },
  vilketFel(){ return felQ(FEL1); },

  /* Spår 2 */
  vilketFel2(){ return felQ(FEL2); },
  /* Från gamla Elevguiden (PROP8.u1), nu som en lösning att granska */
  recept(){ const p1 = pick([2, 4, 6]), p2 = pick([3, 5, 8, 10].filter(x => x !== p1)), q = 10 * rnd(4, 15), amt = p1 * q, ing = pick(['mjöl', 'socker', 'pasta', 'ris']), N = namn(), fel = amt + (p2 - p1);
    return numQ({ instr:'Skriv svaret i gram, bara talet.', prompt:`Ett recept för ${p1} personer behöver ${amt} g ${ing}. ${N} ska laga till ${p2} personer och räknar ${amt} ${p2 > p1 ? '+' : '−'} ${Math.abs(p2 - p1)} = ${fel} g. Hur mycket ${ing} behövs egentligen?`, answer:p2 * q,
      hints:['Är det rimligt att bara lägga till eller dra bort skillnaden i antal personer? Hur mycket behövs till en person?', `${amt} : ${p1} = ${q} g per person. Gånger ${p2}.`],
      solution:`${N} ${p2 > p1 ? 'lade till' : 'drog bort'} skillnaden i antal personer, men mängden ska vara proportionell. ${amt} : ${p1} = ${q} g per person. ${p2} · ${q} = ${p2 * q} g.`,
      wrongs:[[fel, `Det är ${N}s svar. Hur mycket behövs till en person?`], [amt * p2, 'Du räknade receptet gånger antalet personer. Hur mycket behövs till en person först?']] }); },
  /* Från gamla Elevguiden (PROP8.u2), nu som en lösning att granska */
  omvand(){ let p1, t, p2; for (;;) { p1 = rnd(2, 4); t = rnd(3, 12); const tot = p1 * t, ds = []; for (let d = 2; d <= 8; d++) if (tot % d === 0 && d !== p1) ds.push(d); if (ds.length) { p2 = pick(ds); break; } }
    const N = namn(), fel = r2(t * p2 / p1), ans = p1 * t / p2;
    return numQ({ instr:'Skriv svaret i timmar, bara talet.', prompt:`${p1} personer målar ett staket på ${t} timmar. ${N} räknar ut hur lång tid det tar för ${p2} personer: ${t} · ${p2} : ${p1} ${near(fel, t * p2 / p1) ? '=' : '≈'} ${fmt(fel)} timmar. Alla jobbar lika snabbt. Hur lång tid tar det egentligen?`, answer:ans,
      hints:[`Är svaret rimligt? Går det fortare eller långsammare med ${p2 > p1 ? 'fler' : 'färre'} personer?`, `En person ensam skulle behöva ${p1} · ${t} = ${p1 * t} timmar. Dela med ${p2}.`],
      solution:`${p2 > p1 ? "Fler" : "Färre"} personer gör det ${p2 > p1 ? "snabbare" : "långsammare"}, så sambandet är omvänt proportionellt. En person: ${p1} · ${t} = ${p1 * t} timmar. ${p2} personer: ${p1 * t} : ${p2} = ${st(ans, "timme", "timmar")}.`,
      wrongs:[[fel, `Det är ${N}s svar. Ska det gå fortare eller långsammare med ${p2 > p1 ? 'fler' : 'färre'} personer?`], [t, `Antalet personer påverkar hur lång tid det tar. Hur lång tid skulle en person ensam behöva?`]] }); },
  fart(){ const fall = pick([[1, 30, 1.5, '1,30'], [2, 15, 2.25, '2,15'], [0, 45, 0.75, '0,45'], [1, 12, 1.2, '1,12'], [2, 30, 2.5, '2,30']]), [h, m, t, felT] = fall;
    let v, s; do { v = rnd(8, 20); s = v * t; } while (!Number.isInteger(s));
    const N = namn(), felV = r2(s / parseFloat(felT.replace(',', '.'))), tid = h ? `${h} h ${m} min` : `${m} min`;
    return numQ({ instr:'Skriv svaret i km/h, bara talet.', prompt:`${N} cyklade ${s} km på ${tid}. ${N} räknar medelfarten som ${s} : ${felT} ≈ ${fmt(felV)} km/h. Vad är den rätta medelfarten?`, answer:v,
      hints:[`Är ${tid} samma sak som ${felT} timmar? Hur många minuter har en timme?`, `${m} min = ${m} : 60 = ${fmt(m / 60)} h. Tiden är ${fmt(t)} h. Räkna ${s} : ${fmt(t)}.`],
      solution:`${N} skrev tiden som ${felT} h, men ${m} minuter är ${fmt(m / 60)} timme. Tiden är ${fmt(t)} h. ${s} : ${fmt(t)} = ${v} km/h.`,
      wrongs:[[felV, `Det är ${N}s svar. Hur många timmar är ${tid}?`], [Math.round(felV), `Det är ungefär ${N}s svar. Hur många timmar är ${tid}?`]] }); },

  /* Spår 3 */
  bedom(){ const typ = pick(['ratt', 'skriv', 'fel']), n1 = rnd(2, 5), n2 = rnd(2, 5), c = 5 * rnd(6, 20), T = (n1 + n2) * c, N = namn();
    const los = { ratt:`${n1} + ${n2} = ${n1 + n2}. ${n1 + n2} · ${c} = ${T}. Svar: ${T} kr.`, skriv:`${n1} + ${n2} = ${n1 + n2} · ${c} = ${T}. Svar: ${T} kr.`, fel:`${n1} + ${n2} · ${c} = ${n1 + n2 * c}. Svar: ${n1 + n2 * c} kr.` }[typ];
    const opts = { ratt:'Lösningen är rätt och går att följa', skriv:'Svaret är rätt, men likhetstecknet används fel', fel:'Svaret är fel' };
    return choiceQ({ instr:'Bedöm lösningen.', prompt:`Klass 8A behöver ${n1} biljetter och klass 8B behöver ${n2} biljetter till en teater. En biljett kostar ${c} kr. Vad kostar alla biljetter? ${N}s lösning: ”${los}”`, options:Object.values(opts), answer:opts[typ],
      hints:['Räkna själv först. Sedan: står det samma värde på båda sidor om varje likhetstecken?', `${n1 + n2} biljetter · ${c} kr = ${T} kr. Läs ${N}s lösning tecken för tecken.`],
      solution:{ ratt:`Varje likhetstecken stämmer och svaret ${T} kr är rätt.`, skriv:`Svaret ${T} kr är rätt, men ${n1} + ${n2} är inte lika med ${T}. Likhetstecknet betyder ”har samma värde som”. Skriv två steg: ${n1} + ${n2} = ${n1 + n2} och ${n1 + n2} · ${c} = ${T}.`, fel:`Gånger räknas före plus, så ${n1} + ${n2} · ${c} = ${n1 + n2 * c}. Det behövs en parentes: (${n1} + ${n2}) · ${c} = ${T} kr.` }[typ],
      diagnose: () => 'Inte riktigt. Kontrollera svaret först. Har sedan varje likhetstecken samma värde på båda sidor?' }); },
  /* Från gamla Elevguiden (PROP8.u3), nu som en lösning att granska */
  areaSkala(){ const a = 2 * rnd(2, 8), b = 2 * rnd(2, 6), ans = a * b / 4, N = namn(), fel = a * b * 50;
    return numQ({ instr:'Skriv svaret i m², bara talet.', prompt:`En ritning har skalan 1:50. Ett rum är ${a} cm · ${b} cm på ritningen. ${N} räknar ${a} · ${b} = ${a * b} och ${a * b} · 50 = ${numSp(fel)} cm². Hur stor är rummets area i verkligheten, i m²?`, answer:ans,
      hints:['Skalan gäller längder. Vad händer med arean när båda sidorna blir 50 gånger så långa?', `Gör om sidorna först: ${a} cm blir ${a * 50} cm = ${fmt(a / 2)} m, och ${b} cm blir ${fmt(b / 2)} m.`],
      solution:`${N} gångrade arean med 50, men båda sidorna ska gångras med 50. ${fmt(a / 2)} m · ${fmt(b / 2)} m = ${fmt(ans)} m².`,
      wrongs:[[r2(fel / 10000), `${N} gångrade arean med 50. Men både längden och bredden blir 50 gånger så långa. Hur många gånger större blir arean?`], [a * b, 'Det är arean på ritningen. Hur långa är sidorna i verkligheten?']] }); },
  hittaSteget(){ const E = pick([20, 24, 25, 28, 30]), c = 5 * rnd(6, 16), B = 50 * rnd(30, 70), per0 = (E * c + B) / E;
    if (!Number.isInteger(per0)) return G.hittaSteget();
    const ste = rnd(1, 3), N = namn(), [plats, art] = pick([['naturum', 'ett'], ['museum', 'ett'], ['djurpark', 'en'], ['science center', 'ett'], ['friluftsgård', 'en']]);
    let I = E * c, T = I + B, per = T / E;
    const visI = ste === 1 ? I + E : I, visT = ste === 2 ? visI + B + 2 * E : visI + B, visPer = ste === 3 ? visT / E + 2 : visT / E;
    const fmtPer = x => Number.isInteger(x) ? fmt(x) : `ungefär ${fmt(r2(x))}`;
    const rad = [`Steg 1: ${E} · ${c} = ${numSp(visI)} kr i inträde.`, `Steg 2: ${numSp(visI)} + ${numSp(B)} = ${numSp(visT)} kr totalt.`, `Steg 3: ${numSp(visT)} : ${E} = ${fmtPer(visPer)} kr per elev.`];
    const ratt = [`${E} · ${c} = ${numSp(I)}`, `${numSp(visI)} + ${numSp(B)} = ${numSp(visI + B)}`, `${numSp(visT)} : ${E} = ${fmtPer(visT / E)}`][ste - 1];
    return choiceQ({ instr:'Välj det steg där felet finns.', prompt:`En klass med ${E} elever ska åka till ${art} ${plats}. Bussen kostar ${numSp(B)} kr och inträdet ${c} kr per elev. Hur mycket blir det per elev? ${N}s lösning: ${rad.join(' ')}`,
      options:['Steg 1', 'Steg 2', 'Steg 3'], answer:`Steg ${ste}`,
      hints:['Räkna efter varje steg för sig, med de tal som står i steget.', 'Ett fel i ett tidigt steg gör att de senare talen blir fel, men själva räkningen i dem kan ändå stämma.'],
      solution:`Felet finns i steg ${ste}: ${ratt}. Rätt svar på uppgiften är ${E} · ${c} + ${numSp(B)} = ${numSp(T)} kr och ${numSp(T)} : ${E} = ${per} kr per elev.`,
      diagnose: () => 'Inte riktigt. Räkna om det steget med talen som står där. Stämmer det?' }); },
  prisFore(){ const p = pick([20, 25, 40, 50]), gammalt = 40 * rnd(5, 25), nytt = gammalt * (100 - p) / 100, N = namn(), fel = r2(nytt * (1 + p / 100));
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Efter en sänkning med ${p} % kostar en jacka ${numSp(nytt)} kr. ${N} räknar priset före sänkningen: ${numSp(nytt)} · ${fmt(1 + p / 100)} = ${numSp(fel)} kr. Vad kostade jackan egentligen före sänkningen?`, answer:gammalt,
      hints:[`Kontrollera ${N}s svar: vad blir ${numSp(fel)} kr sänkt med ${p} %?`, `${numSp(nytt)} kr är ${100 - p} % av det gamla priset. Räkna ${numSp(nytt)} : ${fmt((100 - p) / 100)}.`],
      solution:`Kontroll av ${N}s svar: ${numSp(fel)} · ${fmt((100 - p) / 100)} = ${numSp(r2(fel * (100 - p) / 100))}, inte ${numSp(nytt)}. ${p} % räknas på det gamla priset. ${numSp(nytt)} : ${fmt((100 - p) / 100)} = ${numSp(gammalt)} kr.`,
      wrongs:[[fel, `Det är ${N}s svar. Vilket pris räknas de ${p} procenten på?`]] }); }
};

/* ---------- Del 2: Ungefär hur många? (matematik-ak8-ungefar-hur-manga) ---------- */
/* Fermifrågor och ett rimligt svar, avrundat. Används för storleksordning. */
const FERMI = [
  { q:'Ungefär hur många tandborstar köps i Sverige på ett år?', svar:30000000, why:'Ungefär 10 miljoner invånare som köper ungefär 3 tandborstar var per år: 10 000 000 · 3 = 30 000 000.' },
  { q:'Ungefär hur många pappersark använder en skola med 400 elever på ett år?', svar:400000, why:'400 elever · 5 ark per dag · 180 skoldagar = 360 000, alltså ungefär 400 000.' },
  { q:'Ungefär hur många pennor finns det i en skola med 400 elever?', svar:2000, why:'400 elever · ungefär 5 pennor var = 2 000.' },
  { q:'Ungefär hur många timmar har ett år?', svar:9000, why:'365 dagar · 24 timmar = 8 760, alltså ungefär 9 000.' },
  { q:'Ungefär hur många mjölkpaket på en liter dricker 400 elever i skolan på ett läsår, om varje elev dricker ett glas om dagen?', svar:10000, why:'Ett glas är ungefär 2 dl, så 5 glas per liter. 400 · 180 = 72 000 glas, och 72 000 : 5 ≈ 14 000, alltså ungefär 10 000.' },
  { q:'Ungefär hur många skoldagar har en elev under hela grundskolan, från åk 1 till åk 9?', svar:2000, why:'9 år · 180 dagar = 1 620, alltså ungefär 2 000.' },
  { q:'Ungefär hur många liter vatten ryms i en simbassäng som är 25 m lång, 10 m bred och 2 m djup?', svar:500000, why:'25 · 10 · 2 = 500 m³. 1 m³ är 1 000 liter, så det blir 500 000 liter.' }
];
/* Antaganden med tre svarsalternativ. Rätt svar ligger ibland lägst, ibland i mitten och ibland högst. */
const ANTAG = [
  ['Hur många skoldagar har ett läsår ungefär?', ['18', '180', '1 800'], '180', 'Ett läsår har minst 178 skoldagar.'],
  ['Hur tjockt är ett pappersark ungefär?', ['0,1 mm', '1 mm', '1 cm'], '0,1 mm', 'Ett paket med 500 ark är ungefär 5 cm. 50 mm : 500 = 0,1 mm.'],
  ['Hur högt är ett vanligt klassrum ungefär?', ['30 cm', '3 m', '30 m'], '3 m', 'Det är ungefär en och en halv dörrhöjd.'],
  ['Hur många elever går i en vanlig klass ungefär?', ['25', '250', '2 500'], '25', 'En klass brukar ha 20–30 elever.'],
  ['Hur många invånare har Sverige ungefär?', ['100 000', '1 000 000', '10 000 000'], '10 000 000', 'Sverige har ungefär 10,6 miljoner invånare.'],
  ['Hur många ark finns det i ett paket kopieringspapper?', ['5', '50', '500'], '500', 'Ett vanligt paket har 500 ark.'],
  ['Hur stor är en fotbolls diameter ungefär?', ['2 cm', '22 cm', '2 m'], '22 cm', 'En fotboll är ungefär 22 cm tvärs över.'],
  ['Hur lång är en vanlig buss i stan ungefär?', ['1 m', '12 m', '120 m'], '12 m', 'En vanlig buss är ungefär 12 m lång.'],
  ['Hur många skoltimmar har ett läsår ungefär?', ['10', '100', '1 000'], '1 000', '180 dagar · 6 timmar = 1 080, alltså ungefär 1 000.'],
  ['Hur många sidor har en vanlig roman ungefär?', ['30', '300', '3 000'], '300', 'De flesta romaner har några hundra sidor.'],
  ['Hur många timmar per dag är en elev i skolan ungefär?', ['6', '16', '60'], '6', 'En skoldag är ungefär från åtta till två.']
];
/* Från gamla Elevguiden (8-matte-skoltimme): skoltimmens värde i pengar */
const SKT_LON = () => rnd(25, 45) * 1000;
const SKT_RESONERA = [
  ['Två elever har räknat ut vad deras skoltimme är värd i pengar. Den ena fick 900 kr och den andra 1 300 kr. Vad stämmer bäst?', ['Siffran visar bara pengar. Skolan ger också kunskap, fler val och chansen till ett jobb man trivs med', 'Den första elevens skoltid är mindre värd', 'Den första eleven borde byta drömyrke'],
    'Är pengar det enda som en utbildning ger?', 'Läs alternativen noga. Vilket handlar om vad uträkningen faktiskt visar?', 'Uträkningen visar bara pengar. Skolan ger också kunskap, valmöjligheter och chansen att få ett jobb man trivs med.'],
  ['Varför är det rättvisare att räkna med skillnaden mellan lönen med och utan en utbildning?', ['Man hade tjänat en del även utan utbildningen, så det är bara skillnaden som utbildningen ger', 'Då blir svaret alltid större', 'Då behöver man inte räkna med skatt'],
    'Skulle man tjäna pengar även utan utbildningen?', 'Läs alternativen noga. Vilket handlar om vad uträkningen faktiskt visar?', 'Man hade tjänat en del även utan utbildningen. Det är skillnaden mellan lönerna som utbildningen ger.'],
  ['Vilken uppgift behöver du inte för att räkna ut vad en skoltimme är värd i pengar?', ['Hur långt det är till skolan', 'Månadslönen', 'Antalet skoltimmar'],
    'Vilka tal ingår i uträkningen?', 'Uträkningen är lön · 12 · antal år i arbete, delat med antalet skoltimmar. Vilket alternativ finns inte med där?', 'Du behöver lön, antal år i arbete och antal skoltimmar. Avståndet till skolan påverkar inte uträkningen.']
];

const U = {
  /* Spår 1 */
  antaganden(){ const fall = pick([
      () => { const e = 100 * rnd(3, 6), a = rnd(3, 5); return [`Ungefär hur många pappersark använder en skola på ett år? Räkna med ${e} elever, ${a} ark per elev och dag och 180 skoldagar.`, [e, a, 180], 'ark']; },
      () => { const e = 100 * rnd(2, 6), s = rnd(1, 2); return [`Ungefär hur många smörgåsar äter eleverna i skolan på ett läsår? Räkna med ${e} elever, ${s === 1 ? 'en smörgås' : 'två smörgåsar'} per elev och dag och 180 skoldagar.`, [e, s, 180], 'smörgåsar']; },
      () => { const k = pick([15, 20, 25, 30]), e = 25, p = rnd(3, 6); return [`Ungefär hur många pennor finns det i skolans klassrum? Räkna med ${k} klassrum, ${e} elever i varje och ${p} pennor per elev.`, [k, e, p], 'pennor']; },
      () => { const n = rnd(2, 4); return [`Ungefär hur många tandborstar köps i Sverige på ett år? Räkna med 10 000 000 invånare och ${n} tandborstar per person och år.`, [10000000, n], 'tandborstar']; }]);
    const [text, f, enh] = fall(), ans = f.reduce((x, y) => x * y, 1);
    return numQ({ instr:'Skriv svaret som ett tal. Räkna med antagandena.', prompt:text, answer:ans,
      hints:['Antagandena är redan gjorda. Vilket räknesätt kopplar ihop dem?', `Multiplicera: ${f.map(numSp).join(' · ')}.`],
      solution:`${f.map(numSp).join(' · ')} = ${numSp(ans)} ${enh}. Svaret visar storleken, ungefär ${numSp(enSiffra(ans))} ${enh}.`,
      wrongs:f.length === 3 ? [[f[0] * f[1], 'Har du räknat med alla antagandena?'], [f[0] * f[2], 'Har du räknat med alla antagandena?'], [f[0] + f[1] + f[2], 'Du lade ihop. Varje elev använder några varje dag. Vilket räknesätt passar?']] : [[f[0] + f[1], 'Du lade ihop. Varje person köper några. Vilket räknesätt passar?']] }); },
  storleksordning(){ const F = pick(FERMI), mojliga = [[-2, -1, 0], [-1, 0, 1], [0, 1, 2]].filter(s => Number.isInteger(F.svar * 100 ** s[0]) && F.svar * 100 ** s[0] >= 1);
    const set = pick(mojliga), opts = set.map(o => numSp(F.svar * 100 ** o)), ratt = numSp(F.svar);
    return choiceQ({ instr:'Välj det svar som har rätt storlek.', prompt:F.q, options:opts, answer:ratt,
      hints:['Dela upp frågan i mindre frågor. Vilka tal behöver du gissa?', 'Gör rimliga antaganden med runda tal och multiplicera.'],
      solution:`${F.why} Rätt storlek är ungefär ${ratt}.`,
      diagnose: () => 'Inte riktigt. De andra svaren är ungefär hundra gånger för stora eller för små. Vad får du om du gör en egen uppskattning med runda tal?' }); },
  bollar(){ const L = rnd(7, 10), B = rnd(6, 8), H = 3, V = L * B * H, ans = V * 64;
    return numQ({ instr:'Skriv svaret som ett tal. Räkna med antagandena.', prompt:`Ungefär hur många fotbollar skulle få plats i ett klassrum som är ${L} m långt, ${B} m brett och ${H} m högt? Räkna med att en boll med lite luft runt sig tar 0,25 m åt varje håll.`, answer:ans,
      hints:['Hur många bollar ryms längs en meter? Och hur många i en hel kubikmeter?', `4 bollar per meter, så 4 · 4 · 4 = 64 bollar i en kubikmeter. Rummet är ${L} · ${B} · ${H} = ${V} m³.`],
      solution:`1 : 0,25 = 4 bollar per meter. I en kubikmeter: 4 · 4 · 4 = 64 bollar. Rummet: ${L} · ${B} · ${H} = ${V} m³. ${V} · 64 = ${numSp(ans)}, alltså ungefär ${numSp(enSiffra(ans))} bollar.`,
      wrongs:[[V * 4, 'En kubikmeter har tre håll: längd, bredd och höjd. Hur många bollar ryms i en hel kubikmeter?'], [V * 16, 'Du har räknat ett lager. En kubikmeter är också 4 bollar hög. Hur många blir det?'], [V * 12, 'Du lade ihop 4 + 4 + 4. Bollarna fyller hela kubiken. Vilket räknesätt ger det?']] }); },
  vilketAntagande(){ const [q, opts, ratt, why] = pick(ANTAG);
    return choiceQ({ instr:'Välj det antagande som är rimligast.', prompt:q, options:opts, answer:ratt,
      hints:['Jämför med något du känner till, till exempel en dörr, ett paket papper eller din egen skola.', 'Pröva svaren ett i taget. Kan det verkligen vara så litet som det minsta svaret, eller så stort som det största?'],
      solution:`${ratt}. ${why}`,
      diagnose: () => 'Inte riktigt. Jämför med något du har sett. Är det svaret för stort eller för litet?' }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (SKT.g1 och SKT.g2) */
  skoltimmar(){ const d = pick([178, 180]), h = pick([5, 6, 7]), y = pick([9, 12, 15]), ans = d * h * y;
    return numQ({ instr:BARA, prompt:`Anta att ett läsår har ${d} skoldagar och att du är i skolan ungefär ${h} timmar per dag. Hur många skoltimmar blir det på ${y} läsår?`, answer:ans,
      hints:['Börja med ett läsår. Hur många timmar blir det?', `Ett läsår: ${d} · ${h} = ${numSp(d * h)} timmar. Gånger ${y}.`],
      solution:`${d} · ${h} = ${numSp(d * h)} timmar per läsår. ${numSp(d * h)} · ${y} = ${numSp(ans)} timmar, alltså ungefär ${numSp(enSiffra(ans))}.`,
      wrongs:[[d * h, `Det är ett läsår. Hur många läsår frågar uppgiften om?`], [d * y, 'Du glömde timmarna per dag. Hur många timmar är du i skolan varje dag?']] }); },
  pappershog(){ const H = pick([8, 10, 12, 15]), t = pick([4, 5]), ans = H * 100 * 500 / t;
    return numQ({ instr:'Skriv svaret som ett tal. Räkna med antagandena.', prompt:`Ungefär hur många pappersark behövs för en hög som är lika hög som skolan? Räkna med att skolan är ${H} m hög och att ett paket med 500 ark är ${t} cm tjockt.`, answer:ans,
      hints:['Hur många ark går det på en centimeter? Och hur många centimeter är skolan?', `500 : ${t} = ${500 / t} ark per cm. ${H} m = ${numSp(H * 100)} cm.`],
      solution:`500 : ${t} = ${500 / t} ark per cm. ${H} m = ${numSp(H * 100)} cm. ${numSp(H * 100)} · ${500 / t} = ${numSp(ans)} ark.`,
      wrongs:[[H * 500 / t, `Skolan är ${H} meter, men paketet mäts i centimeter. Hur många centimeter är ${H} m?`], [H * 100 * t, 'Du gångrade med tjockleken. Hur många ark går det på en centimeter?']] }); },
  /* Från gamla Elevguiden (SKT.f3) */
  skoltimmeVarde(){ let m, w, y, hpy, v; do { m = SKT_LON(); w = pick([35, 40, 45]); y = pick([12, 13, 15, 16]); hpy = pick([1000, 1100, 1200]); v = m * 12 * w / (y * hpy); } while (Math.abs(v - Math.round(v) - 0.5) < 0.05 || Math.abs(v - Math.round(v)) > 0.45 && Math.abs(v - Math.round(v)) < 0.55);
    const tot = m * 12 * w, hrs = y * hpy, ans = Math.round(v);
    return numQ({ instr:'Skriv svaret i kronor. Avrunda till hela kronor.', prompt:`Anta att du tjänar ${numSp(m)} kr i månaden i ${w} år. Du har gått i skolan i ${y} år med ${numSp(hpy)} timmar per år. Hur mycket är en skoltimme värd i pengar?`, answer:ans,
      hints:['Räkna först ut hela lönen under arbetslivet: månadslön · 12 · antal år.', `Lönen blir ${numSp(tot)} kr och skoltimmarna ${y} · ${numSp(hpy)} = ${numSp(hrs)}. Dela lönen med timmarna.`],
      solution:`${numSp(m)} · 12 · ${w} = ${numSp(tot)} kr. ${y} · ${numSp(hpy)} = ${numSp(hrs)} timmar. ${numSp(tot)} : ${numSp(hrs)} ${near(v, ans) ? '=' : '≈'} ${numSp(ans)} kr. Siffran visar bara pengar, inte allt annat som skolan ger.`,
      wrongs:[[Math.round(m * w / hrs), 'Du glömde att gångra månadslönen med 12. Hur många månader har ett år?'], [Math.round(m * 12 / hrs), 'Du räknade bara med ett års lön. Hur många år arbetar du?']] }); },
  vemRimlig(){ const [A, B] = tvaNamn(), F = pick(FERMI.filter(f => f.svar >= 2000)), faktor = pick([1 / 1000, 1000]), fel = F.svar * faktor;
    const ratt = Math.random() < .5 ? A : B, annan = ratt === A ? B : A, svar = { [ratt]:F.svar, [annan]:fel };
    const opts = [`${A}s svar`, `${B}s svar`, 'Båda är lika rimliga'];
    return choiceQ({ instr:'Välj det svar som är rimligast.', prompt:`${F.q} ${A} svarar ${numSp(svar[A])}. ${B} svarar ${numSp(svar[B])}.`, options:opts, answer:`${ratt}s svar`,
      hints:['Gör en egen grov uppskattning med runda tal. Vilket svar ligger närmast?', 'Svaren skiljer sig ungefär tusen gånger. Bara ett av dem kan ha rätt storlek.'],
      solution:`${F.why} ${ratt}s svar har rätt storlek. ${annan}s svar är ungefär tusen gånger för ${faktor > 1 ? 'stort' : 'litet'}.`,
      diagnose: () => 'Inte riktigt. Gör en egen uppskattning med runda tal. Vilket svar ligger närmast?' }); },

  /* Spår 3 */
  stortSkillnad(){ const E = pick([[380, 420], [300, 600], [200, 800]]), A = pick([[4, 5], [3, 6], [2, 8]]), D = pick([[178, 182], [175, 185]]);
    const kv = { e:E[1] / E[0], a:A[1] / A[0], d:D[1] / D[0] };
    if (Math.abs(kv.e - kv.a) < 0.01) return U.stortSkillnad();
    const opts = { e:'Antalet elever', a:'Antalet ark per elev och dag', d:'Antalet skoldagar' }, ratt = kv.e > kv.a ? 'e' : 'a';
    return choiceQ({ instr:'Välj det antagande som gör störst skillnad.', prompt:`Någon uppskattar hur många pappersark en skola använder på ett år. Antagandena är osäkra: mellan ${E[0]} och ${E[1]} elever, mellan ${A[0]} och ${A[1]} ark per elev och dag och mellan ${D[0]} och ${D[1]} skoldagar. Vilket antagande gör störst skillnad för svaret?`, options:Object.values(opts), answer:opts[ratt],
      hints:["Svaret är en multiplikation. Hur många gånger större är det högsta värdet än det lägsta i varje antagande?", `Elever: ${E[1]} : ${E[0]} ${near(kv.e, r2(kv.e)) ? "=" : "≈"} ${fmt(r2(kv.e))}. Ark: ${A[1]} : ${A[0]} = ${fmt(r2(kv.a))}. Skoldagar: ${D[1]} : ${D[0]} ≈ ${fmt(r2(kv.d))}.`],
      solution:`När man multiplicerar gör det antagande störst skillnad som kan bli flest gånger större. Elever: ${fmt(r2(kv.e))} gånger, ark: ${fmt(r2(kv.a))} gånger, skoldagar: ${fmt(r2(kv.d))} gånger. ${opts[ratt]} gör störst skillnad.`,
      diagnose: raw => raw === opts.d ? 'Antalet skoldagar ändras bara lite. Hur många gånger större är högsta än lägsta värdet i de andra?' : 'Jämför inte skillnaden i antal. Hur många gånger större är det högsta värdet än det lägsta?' }); },
  lagstHogst(){ const e = [100 * rnd(2, 4), 0], a = [rnd(2, 4), 0]; e[1] = e[0] + 100 * rnd(1, 3); a[1] = a[0] + rnd(1, 4);
    const hog = Math.random() < .5, ans = hog ? e[1] * a[1] * 180 : e[0] * a[0] * 180;
    return numQ({ instr:BARA, prompt:`En skola har mellan ${e[0]} och ${e[1]} elever. Varje elev använder mellan ${a[0]} och ${a[1]} ark per dag, och läsåret har 180 skoldagar. Vad är den ${hog ? 'högsta' : 'lägsta'} uppskattningen av antalet ark på ett läsår?`, answer:ans,
      hints:[`För den ${hog ? 'högsta' : 'lägsta'} uppskattningen: vilka värden väljer du för varje antagande?`, `Räkna ${hog ? e[1] : e[0]} · ${hog ? a[1] : a[0]} · 180.`],
      solution:`${hog ? 'Högsta' : 'Lägsta'}: ${hog ? e[1] : e[0]} · ${hog ? a[1] : a[0]} · 180 = ${numSp(ans)} ark. Intervallet är ${numSp(e[0] * a[0] * 180)}–${numSp(e[1] * a[1] * 180)} ark.`,
      wrongs:[[hog ? e[1] * a[0] * 180 : e[0] * a[1] * 180, `Vilket värde ger den ${hog ? 'högsta' : 'lägsta'} uppskattningen i varje antagande?`], [hog ? e[0] * a[1] * 180 : e[1] * a[0] * 180, `Vilket värde ger den ${hog ? 'högsta' : 'lägsta'} uppskattningen i varje antagande?`]] }); },
  reparatorer(){ const inv = pick([100000, 200000]), andel = inv === 100000 ? [1, 2, 'Varannan'] : pick([[1, 2, 'Varannan'], [1, 4, 'Var fjärde']]), r = pick([5, 8, 10]), D = pick([200, 250]);
    const cyk = inv * andel[0] / andel[1], ans = cyk / (r * D);
    if (!Number.isInteger(ans)) return U.reparatorer();
    return numQ({ instr:BARA, prompt:`En stad har ${numSp(inv)} invånare. Ungefär hur många cykelreparatörer behöver staden? Räkna med: ${andel[2].toLowerCase()} invånare har en cykel, varje cykel behöver lagas en gång per år, och en reparatör hinner laga ${r} cyklar per dag under ${D} arbetsdagar per år.`, answer:ans,
      hints:['Dela upp: hur många lagningar behövs per år? Hur många hinner en reparatör per år?', `${numSp(inv)} : ${andel[1]} = ${numSp(cyk)} lagningar. En reparatör: ${r} · ${D} = ${numSp(r * D)} per år.`],
      solution:`Cyklar: ${numSp(inv)} : ${andel[1]} = ${numSp(cyk)}, alltså ${numSp(cyk)} lagningar per år. En reparatör hinner ${r} · ${D} = ${numSp(r * D)} lagningar per år. ${numSp(cyk)} : ${numSp(r * D)} = ${ans} reparatörer. Mest osäkert är nog hur ofta en cykel lagas.`,
      wrongs:[[cyk / r, 'Du räknade bara med en dag. Hur många lagningar hinner en reparatör på ett år?'], [inv / (r * D), 'Alla invånare har inte en cykel. Hur många cyklar finns det?']] }); },
  /* Från gamla Elevguiden (SKT.u1 och SKT_CONC) */
  extraLon(){ if (Math.random() < .3) { const [p, o, h, h2, s] = pick(SKT_RESONERA);
      return choiceQ({ instr:'Välj det svar som stämmer bäst.', prompt:p, options:o, answer:o[0], hints:[h, h2], solution:s, diagnose: () => h }); }
    let m0, m1, ey, hpy, d, v; do { m0 = rnd(22, 26) * 1000; m1 = m0 + rnd(5, 15) * 1000; ey = pick([3, 4, 5, 6]); hpy = pick([1000, 1100, 1200]); d = m1 - m0; v = d * 12 * 40 / (ey * hpy); } while (Math.abs(Math.abs(v - Math.floor(v)) - 0.5) < 0.05);
    const eh = ey * hpy, ans = Math.round(v);
    return numQ({ instr:'Skriv svaret i kronor. Avrunda till hela kronor.', prompt:`Anta att du tjänar ${numSp(m1)} kr i månaden med en utbildning och ${numSp(m0)} kr utan den. Skillnaden får du under 40 år. Utbildningen tar ${numSp(eh)} skoltimmar. Hur mycket är varje skoltimme i utbildningen värd i pengar?`, answer:ans,
      hints:['Det är bara skillnaden i lön som utbildningen ger. Hur stor är den varje månad?', `Skillnaden är ${numSp(d)} kr i månaden. Räkna ${numSp(d)} · 12 · 40 och dela med ${numSp(eh)}.`],
      solution:`${numSp(m1)} − ${numSp(m0)} = ${numSp(d)} kr. ${numSp(d)} · 12 · 40 = ${numSp(d * 480)} kr. ${numSp(d * 480)} : ${numSp(eh)} ${near(v, ans) ? '=' : '≈'} ${numSp(ans)} kr.`,
      wrongs:[[Math.round(m1 * 480 / eh), 'Du räknade med hela lönen. Hur mycket mer tjänar du med utbildningen varje månad?'], [Math.round(d * 40 / eh), 'Du glömde att gångra skillnaden med 12. Hur många månader har ett år?']] }); }
};

omrade({
  arskurs:8, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  vadKanDu:[
    { del:'matematik-ak8-granska-losning', spar:1, uppgift:G.listen },
    { del:'matematik-ak8-ungefar-hur-manga', spar:1, uppgift:U.antaganden },
    { del:'matematik-ak8-granska-losning', spar:2, uppgift:G.recept },
    { del:'matematik-ak8-ungefar-hur-manga', spar:2, uppgift:U.pappershog },
    { del:'matematik-ak8-granska-losning', spar:3, uppgift:G.hittaSteget },
    { del:'matematik-ak8-ungefar-hur-manga', spar:3, uppgift:U.reparatorer }
  ],
  delar:{
    'matematik-ak8-granska-losning':{
      titel:'Granska en lösning',
      forklaring:[
        'Att [[granska]] en [[lösning]] betyder att titta noga på om den stämmer. Använd tre frågor: Svarar lösningen på frågan? Stämmer varje steg, både räkning, metod och [[enhet]]? Är svaret rimligt?',
        'Om svaret är rimligt kan du kontrollera med ett [[överslag]], alltså en räkning med runda tal. Det kallas att pröva [[rimlighet]]en.',
        'Hittar du ett fel rättar du det. Skriv sedan lösningen så att någon annan kan följa den. Det kallas [[redovisning]].'
      ],
      exempel:{ titel:'Exempel: golvlist runt ett rum som är 4 m · 3,5 m, 30 kr per meter', steg:['Kim räknar 4 · 3,5 = 14 och 14 · 30 = 420 kr.','Granska: 4 · 3,5 är arean i m², men listen går runt kanten.','Rätt: omkretsen är 4 + 3,5 + 4 + 3,5 = 15 m. 15 · 30 = 450 kr.'] },
      ord:{
        'granska':'Titta noga för att se om något stämmer.',
        'lösning':'Uträkningen och svaret på en uppgift.',
        'enhet':'Till exempel m, km, kr eller cm².',
        'överslag':'En räkning med runda tal, för att se ungefär vad svaret blir.',
        'rimlighet':'Om svaret kan stämma i verkligheten.',
        'redovisning':'Att skriva lösningen så att någon annan kan följa hur du tänkt.'
      },
      antal:8,
      spar:{
        1:[G.rimligt, G.listen, G.delar, G.vilketFel],
        2:[G.vilketFel2, G.recept, G.omvand, G.fart],
        3:[G.bedom, G.areaSkala, G.hittaSteget, G.prisFore]
      },
      skriv:{
        uppgift:'Bo köper 3 fotbollar för 95 kr styck och 2 västar för 35 kr styck. Bo skriver: ”3 + 2 = 5. 95 + 35 = 130. 5 · 130 = 650 kr.” Skriv återkoppling till Bo: en sak som är bra, vad som ska ändras, och en fråga som hjälper Bo att hitta felet själv.',
        checklista:['Har du skrivit något som är bra i Bos lösning?','Har du förklarat vad som är fel?','Har du skrivit en fråga som hjälper Bo, utan att säga svaret?','Har du kontrollerat det rätta svaret med ett överslag?'],
        exempel:'Du kan börja så här: ”Bra att du skriver varje steg. Men …”',
        modell:{
          1:'Bra att du skriver varje steg. Men du har räknat som om alla fem sakerna kostar 130 kr. Fråga: Vad kostar tre fotbollar? Rätt svar är 3 · 95 + 2 · 35 = 285 + 70 = 355 kr.',
          2:'Bra att du skriver varje steg, så att det går att följa. Felet är att du lägger ihop priserna och gångrar med alla fem sakerna, fast fotbollarna och västarna kostar olika. Fråga: Vad kostar ungefär tre fotbollar, och kan allt kosta 650 kr? Överslag: 3 · 100 + 2 · 40 = 380 kr. Rätt: 3 · 95 + 2 · 35 = 355 kr.',
          3:'Det är bra att du delar upp lösningen i steg och skriver enheten i svaret. Men metoden fungerar bara om alla saker kostar lika mycket. Här betalar du 95 kr för tre saker och 35 kr för två, så 5 · 130 räknar varje sak som om den kostade båda priserna. Fråga: Om du köper bara en fotboll och en väst, vad ger din metod då, och stämmer det? Ett överslag (3 · 100 + 2 · 40 = 380 kr) visar att 650 kr är för mycket. Rätt svar är 3 · 95 + 2 · 35 = 355 kr.'
        }
      }
    },
    'matematik-ak8-ungefar-hur-manga':{
      titel:'Ungefär hur många?',
      forklaring:[
        'Ibland går det inte att räkna exakt, men man kan [[uppskatta]] svaret. En sådan fråga kallas ett [[Fermiproblem|fermiproblem]].',
        'Dela upp den stora frågan i mindre frågor. Gör rimliga [[antagande]]n med runda tal, räkna och skriv antagandena i svaret.',
        'Svaret visar [[storleksordning]]en, till exempel ungefär 400 000, inte ett exakt antal. Gör gärna ett [[överslag]] och fundera på vilket antagande som är mest osäkert.'
      ],
      exempel:{ titel:'Exempel: pappersark i skolan på ett år', steg:['Mindre frågor: hur många elever, hur många ark per elev och dag, hur många skoldagar?','Antaganden: ungefär 400 elever, 5 ark per dag och 180 skoldagar.','400 · 5 · 180 = 360 000, alltså ungefär 400 000 ark.'] },
      ord:{
        'uppskatta':'Räkna ut ungefär hur mycket.',
        'fermiproblem':'En stor fråga som man löser ungefär, genom att dela upp den och gissa rimligt.',
        'antagande':'Ett tal du bestämmer att räkna med, till exempel ”ungefär 400 elever”.',
        'storleksordning':'Ungefär hur stort talet är: tiotal, hundratal, tusental och så vidare.',
        'överslag':'En räkning med runda tal, för att se ungefär vad svaret blir.'
      },
      antal:8,
      spar:{
        1:[U.antaganden, U.storleksordning, U.bollar, U.vilketAntagande],
        2:[U.skoltimmar, U.pappershog, U.skoltimmeVarde, U.vemRimlig],
        3:[U.stortSkillnad, U.lagstHogst, U.reparatorer, U.extraLon]
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
